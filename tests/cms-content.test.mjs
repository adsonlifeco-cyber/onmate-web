import test from 'node:test';
import assert from 'node:assert/strict';
import {database} from './helpers/cms-db.mjs';
import {seal} from '../functions/_lib/accounts.js';
import {checkPath,validateImage,validateData,contentAction,GitStore} from '../functions/_lib/cms-content.js';

const post={title:'Bài viết',excerpt:'Nội dung thử',body:'## Mục một\n\nNội dung.',date:'2026-11-03',categoryId:'seo'};
const session=role=>({user:{id:'test-'+role,role,username:'test-'+role}});
async function fixture(){const env={CMS_DB:database(),CMS_AUTH_SECRET:'test-secret-long-enough-'.repeat(3),CMS_GITHUB_REPO:'owner/repo'};await env.CMS_DB.prepare('INSERT INTO cms_integrations VALUES (?,?,?)').bind('github',await seal({access_token:'private-test-service-token'},env),1).run();return env;}
function github(){
 const calls=[];
 const fetcher=async(url,options={})=>{
  const path=new URL(url).pathname.replace('/repos/owner/repo',''),body=options.body?JSON.parse(options.body):null;calls.push({path,method:options.method,body});
  if(path==='')return Response.json({permissions:{push:true}});
  if(path==='/contents/content/categories')return Response.json([{type:'file',name:'seo.json',path:'content/categories/seo.json',sha:'category-sha'}]);
  if(path==='/contents/content/posts/example.json')return Response.json({type:'file',name:'example.json',path:'content/posts/example.json',sha:'post-sha',encoding:'base64',content:Buffer.from(JSON.stringify(post)).toString('base64')});
  if(path==='/git/ref/heads/main')return Response.json({object:{sha:'parent-sha'}});
  if(path==='/git/commits/parent-sha')return Response.json({tree:{sha:'base-tree'}});
  if(path==='/git/blobs')return Response.json({sha:'new-blob'});
  if(path==='/git/trees')return Response.json({sha:'new-tree'});
  if(path==='/git/commits')return Response.json({sha:'new-commit'});
  if(path==='/git/refs/heads/main')return Response.json({object:{sha:'new-commit'}});
  return Response.json({message:'Not Found'},{status:404});
 };return {fetcher,calls};
}
test('Content authorization blocks traversal, settings, repository code and category edits for editors',()=>{
 for(const path of ['content/posts/../settings/tracking.json','content/posts/%2e%2e/settings/tracking.json','content\\posts\\x.json','.github/workflows/deploy.yml','site/index.html','content/settings/tracking.json'])assert.throws(()=>checkPath(path,'editor',true),{status:403});
 assert.doesNotThrow(()=>checkPath('content/posts/new-post.json','editor',true));assert.doesNotThrow(()=>checkPath('content/categories/seo.json','editor',false));assert.throws(()=>checkPath('content/categories/seo.json','editor',true),{status:403});assert.doesNotThrow(()=>checkPath('content/settings/tracking.json','admin',true));
});
test('Images reject executable disguises and invalid formats; JSON validation matches required build inputs',()=>{
 assert.throws(()=>validateImage({path:'site/uploads/test.png',content:Buffer.from('<script>alert(1)</script>').toString('base64'),encoding:'base64'}));
 assert.throws(()=>checkPath('site/uploads/evil.svg','admin',true));
 const png='iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a5WQAAAAASUVORK5CYII=';assert.ok(validateImage({path:'site/uploads/safe.png',content:png,encoding:'base64'}).length>8);
 const categories=new Set(['seo']);assert.doesNotThrow(()=>validateData('content/posts/new.json',JSON.stringify(post),categories,new Set()));assert.throws(()=>validateData('content/posts/new.json',JSON.stringify({...post,date:'2026-02-31'}),categories,new Set()));assert.throws(()=>validateData('content/posts/new.json',JSON.stringify({...post,categoryId:'missing'}),categories,new Set()));assert.throws(()=>validateData('content/posts/new.json',JSON.stringify({...post,image:'/uploads/missing.png'}),categories,new Set()));
});
test('An editor cannot bypass collection restrictions by calling content endpoints directly',async()=>{
 const env=await fixture(),{fetcher,calls}=github();try{for(const payload of [
  {action:'getEntry',params:{path:'content/settings/tracking.json'}},
  {action:'entriesByFiles',params:{files:[{path:'content/settings/tracking.json'}]}},
  {action:'entriesByFolder',params:{folder:'functions',extension:'js'}},
  {action:'persistEntry',params:{dataFiles:[{path:'content/settings/tracking.json',raw:'{}'}],assets:[]}},
  {action:'persistEntry',params:{dataFiles:[{path:'content/categories/seo.json',raw:'{}'}],assets:[]}},
  {action:'deleteFiles',params:{paths:['content/posts/example.json']}},
  {action:'persistMedia',params:{asset:{path:'site/app.js',encoding:'base64',content:'YWJj'}}},
  {action:'getEntry',branch:'other',params:{path:'content/posts/example.json'}}
 ])await assert.rejects(()=>contentAction(env,session('editor'),payload,fetcher),{status:403});assert.equal(calls.length,0);}finally{env.CMS_DB.close();}
});
test('An editor can update a post through a restricted atomic Git commit without receiving the service token',async()=>{
 const env=await fixture(),{fetcher,calls}=github();try{const result=await contentAction(env,session('editor'),{action:'persistEntry',params:{dataFiles:[{path:'content/posts/example.json',raw:JSON.stringify({...post,title:'Đã sửa'})}],assets:[],expectedVersions:{'content/posts/example.json':'post-sha'}}},fetcher);assert.equal(result.commit,'new-commit');assert.ok(!JSON.stringify(result).includes('private-test-service-token'));assert.deepEqual(calls.find(c=>c.path==='/git/trees').body.tree,[{path:'content/posts/example.json',mode:'100644',type:'blob',sha:'new-blob'}]);assert.equal(calls.find(c=>c.path==='/git/refs/heads/main').body.force,false);assert.match(calls.find(c=>c.path==='/git/commits').body.message,/test-editor/);}finally{env.CMS_DB.close();}
});
test('Stale versions cannot overwrite another edit, and missing versions cannot replace existing files',async()=>{
 for(const versions of [{}, {'content/posts/example.json':'old-sha'}]){const env=await fixture(),{fetcher,calls}=github();try{await assert.rejects(()=>contentAction(env,session('editor'),{action:'persistEntry',params:{dataFiles:[{path:'content/posts/example.json',raw:JSON.stringify(post)}],assets:[],expectedVersions:versions}},fetcher),{status:409});assert.ok(!calls.some(c=>c.method==='POST'||c.method==='PATCH'));}finally{env.CMS_DB.close();}}
});
test('Administrators may delete posts but cannot delete categories, settings, or write outside the CMS folders',async()=>{
 const env=await fixture(),{fetcher,calls}=github();try{const result=await contentAction(env,session('admin'),{action:'deleteFiles',params:{paths:['content/posts/example.json'],expectedVersions:{'content/posts/example.json':'post-sha'}}},fetcher);assert.equal(result.commit,'new-commit');assert.equal(calls.find(c=>c.path==='/git/trees').body.tree[0].sha,null);for(const path of ['content/settings/tracking.json','content/categories/seo.json','functions/auth/index.js'])await assert.rejects(()=>contentAction(env,session('admin'),{action:'deleteFiles',params:{paths:[path]}},fetcher),{status:403});}finally{env.CMS_DB.close();}
});

test('Invalid GitHub authentication is actionable without exposing the token or upstream response',async()=>{
 const env=await fixture();try{
  for(const status of [401,403]){
   await assert.rejects(()=>contentAction(env,session('admin'),{action:'entriesByFiles',params:{files:[{path:'content/settings/tracking.json'}]}},async()=>Response.json({message:'private-test-service-token'},{status})),error=>{
    assert.equal(error.status,503);assert.equal(error.code,'GITHUB_RECONNECT_REQUIRED');assert.ok(!error.message.includes('private-test-service-token'));return true;
   });
  }
 }finally{env.CMS_DB.close();}
});

test('GitHub rate limits are distinct from revoked credentials and are never retried automatically',async()=>{
 const env=await fixture();try{
  for(const [status,headers,message] of [[403,{'x-ratelimit-remaining':'0'}],[403,{'retry-after':'60'}],[429,{}],[403,{},'You have exceeded a secondary rate limit.']]){
   let calls=0;
   await assert.rejects(()=>new GitStore(env,async()=>{calls++;return Response.json({message}, {status,headers});}).connection(),{status:429,code:'GITHUB_RATE_LIMITED'});
   assert.equal(calls,1);
  }
 }finally{env.CMS_DB.close();}
});

test('A private repository access failure cannot appear as an empty collection',async()=>{
 const env=await fixture();try{
  await assert.rejects(()=>contentAction(env,session('admin'),{action:'entriesByFolder',params:{folder:'content/posts',extension:'json'}},async()=>Response.json({},{status:404})),{code:'GITHUB_RECONNECT_REQUIRED'});
  const {fetcher}=github();assert.deepEqual(await contentAction(env,session('admin'),{action:'getMedia',params:{mediaFolder:'site/uploads'}},fetcher),[]);
 }finally{env.CMS_DB.close();}
});

test('Connection health verifies repository write permission instead of merely finding a saved token',async()=>{
 const env=await fixture();try{
  assert.deepEqual(await new GitStore(env,async()=>Response.json({permissions:{push:true}})).connection(),{connected:true});
  for(const response of [()=>Response.json({permissions:{push:false}}),()=>Response.json({},{status:404})])await assert.rejects(()=>new GitStore(env,response).connection(),{code:'GITHUB_RECONNECT_REQUIRED'});
  for(const data of [{access_token:'expired',expires_at:1},{}]){
   await env.CMS_DB.prepare("UPDATE cms_integrations SET encrypted_value=? WHERE name='github'").bind(await seal(data,env)).run();
   await assert.rejects(()=>new GitStore(env,()=>{throw new Error('Invalid credentials must not be sent');}).connection(),{code:'GITHUB_RECONNECT_REQUIRED'});
  }
  await env.CMS_DB.prepare("DELETE FROM cms_integrations WHERE name='github'").run();
  await assert.rejects(()=>new GitStore(env).connection(),{code:'GITHUB_RECONNECT_REQUIRED'});
 }finally{env.CMS_DB.close();}
});
