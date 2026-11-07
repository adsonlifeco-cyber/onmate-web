import {Buffer} from 'node:buffer';
import {CmsError,originAllowed,requireDatabase,currentSession,sessionCookie,manageAccounts,establishGithubSession,rateLimit,requireAdmin} from './accounts.js';
import {startPasswordLogin,finishPasswordLogin,startPasswordRegistration,finishPasswordRegistration} from './password-auth.js';
import {contentAction,GitStore,checkPath} from './cms-content.js';

const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer'};
const json=(value,status=200,extra={})=>Response.json(value,{status,headers:{...headers,...extra}});
const sessionResponse=(session,env)=>json({user:session.user,csrf:session.csrf},200,{'Set-Cookie':sessionCookie(session.token,env)});
async function readBody(request,maximum=12*1024*1024){
 if(!request.headers.get('Content-Type')?.startsWith('application/json'))throw new CmsError('Yêu cầu cần dùng JSON.',415);
 if(Number(request.headers.get('Content-Length'))>maximum)throw new CmsError('Tập tin vượt quá giới hạn.',413);
 const raw=await request.text();if(Buffer.byteLength(raw)>maximum)throw new CmsError('Tập tin vượt quá giới hạn.',413);
 try{const body=JSON.parse(raw);if(!body||typeof body!=='object'||Array.isArray(body))throw new Error();return body;}catch{throw new CmsError('Dữ liệu yêu cầu không hợp lệ.');}
}
export async function githubSession(request,env,body,fetcher=fetch){
 await rateLimit(env,'github-connect:'+(request.headers.get('CF-Connecting-IP')||'local'),20,900);
 if(typeof body.token!=='string'||body.token.length>1000||body.token.length<20)throw new CmsError('Phiên GitHub không hợp lệ.',401);
 const ghHeaders={Authorization:'Bearer '+body.token,Accept:'application/vnd.github+json','User-Agent':'ONMATE-CMS','X-GitHub-Api-Version':'2022-11-28'};
 const userResponse=await fetcher('https://api.github.com/user',{headers:ghHeaders});const user=await userResponse.json();
 const allowed=new Set((env.CMS_ALLOWED_USERS||'').toLowerCase().split(',').map(v=>v.trim()));
 if(!userResponse.ok||!user.id||!allowed.has(String(user.login||'').toLowerCase()))throw new CmsError('Tài khoản GitHub này không có quyền quản trị.',403);
 if(!/^[\w.-]+\/[\w.-]+$/.test(env.CMS_GITHUB_REPO||''))throw new CmsError('Kho nội dung chưa được cấu hình.',503);
 const repoResponse=await fetcher('https://api.github.com/repos/'+env.CMS_GITHUB_REPO,{headers:ghHeaders});const repo=await repoResponse.json();
 if(!repoResponse.ok||repo.permissions?.push!==true)throw new CmsError('Tài khoản GitHub không có quyền ghi nội dung.',403);
 return establishGithubSession(env,{access_token:body.token},user);
}
export function accountConfig(config,user){
 const result=structuredClone(config);
 result.backend={name:'onmate',proxy_url:'/api/cms/content',branch:'main'};
 result.publish_mode='simple';delete result.local_backend;result.load_config_file=false;
 if(user.role==='editor')result.collections=result.collections.filter(c=>['posts','categories'].includes(c.name)).map(c=>c.name==='posts'?{...c,delete:false}:{...c,hide:true,create:false,delete:false});
 return result;
}
export async function handleCmsApi(context,fetcher=fetch){
 const {request,env}=context;
 try{
  originAllowed(request,env);requireDatabase(env);
  const url=new URL(request.url),route=url.pathname.replace(/^\/api\/cms\/?/,'').replace(/\/$/,'');
  const method=request.method;
  if(method==='POST'&&['login/start','login/finish','registration/start','registration/finish'].includes(route)){
   const body=await readBody(request,16384);
   const handler={'login/start':startPasswordLogin,'login/finish':finishPasswordLogin,'registration/start':startPasswordRegistration,'registration/finish':finishPasswordRegistration}[route];
   const result=await handler(request,env,body);return result.session?sessionResponse(result.session,env):json(result);
  }
  if(route==='login'&&method==='POST')throw new CmsError('Hãy tải lại trang để đăng nhập.',410);
  if(route==='github-session'&&method==='POST')return sessionResponse(await githubSession(request,env,await readBody(request),fetcher),env);
  const allowPasswordChange=['session','logout','password'].includes(route);
  const session=await currentSession(request,env,{csrf:method!=='GET'&&method!=='HEAD',allowPasswordChange});
  if(route==='session'&&method==='GET'){const connection=await env.CMS_DB.prepare("SELECT updated_at FROM cms_integrations WHERE name='github'").first();return json({user:session.user,csrf:session.csrf,githubConfigured:Boolean(connection)});}
  if(route==='connection'&&method==='GET'){requireAdmin(session);return json(await new GitStore(env,fetcher).connection());}
  if(route==='logout'&&method==='POST'){await env.CMS_DB.prepare('DELETE FROM cms_sessions WHERE token_hash=?').bind(session.tokenHash).run();return json({ok:true},200,{'Set-Cookie':sessionCookie('',env,0)});}
  if(route==='password'&&method==='POST')throw new CmsError('Hãy tải lại trang để đổi mật khẩu.',410);
  if(route==='users'&&(method==='GET'||method==='POST'))return json(await manageAccounts(env,session,method,null,method==='POST'?await readBody(request):{}));
  if(/^users\/[^/]+$/.test(route)&&method==='PATCH')return json(await manageAccounts(env,session,method,decodeURIComponent(route.slice(6)),await readBody(request)));
  if(route==='config'&&method==='GET'){
   const asset=await env.ASSETS.fetch(new Request(url.origin+'/admin/config.json'));if(!asset.ok)throw new CmsError('Không tải được cấu hình quản trị.',503);
   return json(accountConfig(await asset.json(),session.user));
  }
  if(route==='content'&&method==='POST')return json(await contentAction(env,session,await readBody(request),fetcher));
  if(route==='media'&&method==='GET'){
   const path=url.searchParams.get('path');checkPath(path,session.user.role);if(!path.startsWith('site/uploads/'))throw new CmsError('Tập tin không phải ảnh.',403);
   const {bytes}=await new GitStore(env,fetcher).read(path);
   const ext=path.split('.').at(-1).toLowerCase(),type={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',gif:'image/gif',avif:'image/avif'}[ext];
   if(!type)throw new CmsError('Định dạng ảnh không được hỗ trợ.',403);
   return new Response(bytes,{headers:{...headers,'Content-Type':type,'Content-Security-Policy':"default-src 'none'; sandbox"}});
  }
  throw new CmsError('Không tìm thấy chức năng.',404);
 }catch(error){
  if(!(error instanceof CmsError))console.error('CMS API failure:',env.CMS_LOCAL_DEV==='1'?error?.stack:String(error?.message||error?.name||'Error').replace(/(?:gh[pousr]_[A-Za-z0-9_]+|github_pat_[A-Za-z0-9_]+)/g,'[redacted]').slice(0,600));
  return json({error:error instanceof CmsError?error.message:'Không thể xử lý yêu cầu lúc này. Vui lòng thử lại.',...(error instanceof CmsError&&error.code?{code:error.code}:{})},error instanceof CmsError?error.status:500);
 }
}
