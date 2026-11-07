import test from 'node:test';
import assert from 'node:assert/strict';
import {createSession,currentSession,manageAccounts,originAllowed,rateLimit,seal,unseal,hash,now} from '../functions/_lib/accounts.js';
import {handleCmsApi,accountConfig,githubSession} from '../functions/_lib/cms-api.js';
import {environment,request,call,decoded,owner,register,registrationStart,login,loginStart,change,client,server} from './helpers/password-auth.mjs';
const account={username:'editor.one',name:'Biên tập viên',role:'editor'},password='Temporary-password-2026';
async function fixture(){const env=environment(),admin=await owner(env),created=await register(env,admin,'create',account,password);return {env,admin,created};}

test('Disabled account features reject all API requests before accessing the database',async()=>{
 const env={CMS_ACCOUNTS_ENABLED:'0',CMS_PUBLIC_ORIGIN:'https://onmate.vn',get CMS_DB(){throw new Error('Disabled accounts must not access D1');}};
 for(const [path,method,body] of [['login','POST',account],['login/start','POST',{}],['registration/start','POST',{}],['session','GET'],['users','GET'],['github-session','POST',{token:'unused'}],['content','POST',{}]]){
  const result=await handleCmsApi({request:request(path,method,body),env});assert.equal(result.status,503);assert.match((await result.json()).error,/GitHub/);
 }
});

test('Secrets and pending authentication states are encrypted with tamper detection and separate purposes',async()=>{
 const env=environment();try{const sealed=await seal({token:'secret-token'},env);assert.ok(!sealed.includes('secret-token'));assert.deepEqual(await unseal(sealed,env),{token:'secret-token'});await assert.rejects(()=>unseal(sealed.slice(0,-4)+'AAAA',env));await assert.rejects(()=>unseal(sealed,env,'auth-flow'));
 const started=client.startLogin({password});await decoded(await call(env,'login/start',{username:'unknown',startLoginRequest:started.startLoginRequest}));const flow=await env.CMS_DB.prepare('SELECT * FROM cms_auth_flows').first();assert.ok(!flow.encrypted_payload.includes('unknown'));assert.equal((await unseal(flow.encrypted_payload,env,'auth-flow')).username,'unknown');}finally{env.CMS_DB.close();}
});

test('OPAQUE username accounts need no email and enforce first-login change without sending a password to the server',async()=>{
 const {env,created}=await fixture();try{assert.equal(created.user.username,account.username);assert.equal(created.user.mustChangePassword,true);assert.ok(!JSON.stringify(created).includes('opaque-v1'));
 const stored=await env.CMS_DB.prepare('SELECT password_hash FROM cms_users WHERE id=?').bind(created.user.id).first();assert.ok(stored.password_hash.startsWith('opaque-v1$'));assert.ok(!stored.password_hash.includes(password));
 const proof=await loginStart(env,account.username.toUpperCase(),password);assert.equal(proof.publicKey,server.getPublicKey(env.CMS_OPAQUE_SETUP));assert.ok(!JSON.stringify(proof).includes(password));
 const response=await call(env,'login/finish',proof);assert.match(response.headers.get('Set-Cookie'),/HttpOnly; Secure; SameSite=Strict/);const session=await decoded(response);
 assert.equal((await call(env,'config',undefined,session,'GET')).status,428);const updated=await change(env,session,password,'Personal-password-2026');assert.equal(updated.user.mustChangePassword,false);assert.equal((await call(env,'session',undefined,session,'GET')).status,401);
 assert.equal((await login(env,account.username,'Personal-password-2026')).user.id,created.user.id);await assert.rejects(()=>login(env,account.username,password),{status:401});
 }finally{env.CMS_DB.close();}
});

test('Wrong, nonexistent, disabled and legacy-password users cannot authenticate',async()=>{
 const {env,created}=await fixture();try{await assert.rejects(()=>login(env,account.username,'Wrong-password-2026'),{status:401});await assert.rejects(()=>login(env,'notfound',password),{status:401});await env.CMS_DB.prepare('UPDATE cms_users SET disabled=1 WHERE id=?').bind(created.user.id).run();await assert.rejects(()=>login(env,account.username,password),{status:401});await env.CMS_DB.prepare('UPDATE cms_users SET disabled=0,password_hash=? WHERE id=?').bind('scrypt-v1$obsolete',created.user.id).run();await assert.rejects(()=>login(env,account.username,password),{status:401});}finally{env.CMS_DB.close();}
});

test('Editor cannot list accounts, create administrators, reset another password, or change roles',async()=>{
 const {env,admin,created}=await fixture();try{await env.CMS_DB.prepare('UPDATE cms_users SET must_change_password=0 WHERE id=?').bind(created.user.id).run();const session=await login(env,account.username,password);for(const [path,method,body] of [['users','GET'],['users','POST',{...account,username:'evil',role:'admin'}],['users/'+admin.user.id,'PATCH',{role:'editor',disabled:true,name:'x'}],['registration/start','POST',{action:'create',...account,registrationRequest:'A'.repeat(43)}],['registration/start','POST',{action:'reset',id:admin.user.id,registrationRequest:'A'.repeat(43)}]])assert.equal((await call(env,path,body,session,method)).status,403);}finally{env.CMS_DB.close();}
});

test('Changing role, locking and resetting invalidate sessions and login proofs already in flight',async()=>{
 const {env,admin,created}=await fixture();try{await env.CMS_DB.prepare('UPDATE cms_users SET must_change_password=0 WHERE id=?').bind(created.user.id).run();const session=await login(env,account.username,password),proof=await loginStart(env,account.username,password);await manageAccounts(env,admin,'PATCH',created.user.id,{role:'admin',name:'Updated',disabled:false});assert.equal((await call(env,'session',undefined,session,'GET')).status,401);assert.equal((await call(env,'login/finish',proof)).status,401);
 const second=await login(env,account.username,password);await register(env,admin,'reset',{id:created.user.id},'Reset-password-2026');assert.equal((await call(env,'session',undefined,second,'GET')).status,401);assert.equal((await login(env,account.username,'Reset-password-2026')).user.mustChangePassword,true);
 await manageAccounts(env,admin,'PATCH',created.user.id,{role:'editor',name:'Updated',disabled:true});await assert.rejects(()=>login(env,account.username,'Reset-password-2026'),{status:401});
 }finally{env.CMS_DB.close();}
});

test('Authentication flows are single-use, expire, reject forged proofs, and reject changes after invalidation',async()=>{
 const {env,admin,created}=await fixture();try{const proof=await loginStart(env,account.username,password);await decoded(await call(env,'login/finish',proof));assert.equal((await call(env,'login/finish',proof)).status,401);
 const expired=await loginStart(env,account.username,password);await env.CMS_DB.prepare('UPDATE cms_auth_flows SET expires_at=?').bind(now()-1).run();assert.equal((await call(env,'login/finish',expired)).status,401);
 const forged=await loginStart(env,account.username,password);assert.equal((await call(env,'login/finish',{...forged,finishLoginRequest:'A'.repeat(86)})).status,401);assert.equal((await call(env,'login/finish',forged)).status,401);
 const pending=await registrationStart(env,admin,'reset',{id:created.user.id},'Reset-password-2026');await manageAccounts(env,admin,'PATCH',created.user.id,{role:'editor',name:'Changed',disabled:false});assert.equal((await call(env,'registration/finish',pending,admin)).status,409);
 }finally{env.CMS_DB.close();}
});

test('Changing a password requires current-password proof bound to the same session, once only',async()=>{
 const {env,admin,created}=await fixture();try{const first=await login(env,account.username,password),second=await login(env,account.username,password);await assert.rejects(()=>change(env,first,'wrong-password','Personal-password-2026'),{status:401});
 const grant=await login(env,account.username,password,first,'reauth');const started=client.startRegistration({password:'Personal-password-2026'}),body={action:'change',passwordChangeToken:grant.passwordChangeToken,registrationRequest:started.registrationRequest};assert.equal((await call(env,'registration/start',body,second)).status,401);assert.equal((await call(env,'registration/start',body,first)).status,200);assert.equal((await call(env,'registration/start',body,first)).status,401);
 const registration=await registrationStart(env,admin,'reset',{id:created.user.id},'Reset-password-2026');assert.equal((await call(env,'registration/finish',registration,first)).status,401);assert.equal((await call(env,'registration/finish',registration,admin)).status,200);
 }finally{env.CMS_DB.close();}
});

test('Registration duplicate races cannot overwrite an existing account and OPAQUE binds username and server identity',async()=>{
 const env=environment();try{const admin=await owner(env);const a=await registrationStart(env,admin,'create',account,password),b=await registrationStart(env,admin,'create',account,'Other-password-2026');assert.equal((await call(env,'registration/finish',a,admin)).status,200);assert.equal((await call(env,'registration/finish',b,admin)).status,409);await assert.rejects(()=>login(env,account.username,'Other-password-2026'),{status:401});
 const start=client.startLogin({password});const response=await decoded(await call(env,'login/start',{username:account.username,startLoginRequest:start.startLoginRequest}));assert.equal(client.finishLogin({password,clientLoginState:start.clientLoginState,loginResponse:response.loginResponse,identifiers:{client:account.username,server:'https://other.example'}}),undefined);
 }finally{env.CMS_DB.close();}
});

test('Cookie forgery, expired sessions, missing CSRF, cross-origin and oversized requests are rejected',async()=>{
 const env=environment();try{const admin=await owner(env);const missing=request('registration/start','POST',{action:'create'},admin);missing.headers.delete('X-CSRF-Token');assert.equal((await handleCmsApi({request:missing,env})).status,403);const cross=request('login/start','POST',{});cross.headers.set('Origin','https://evil.example');assert.equal((await handleCmsApi({request:cross,env})).status,403);assert.throws(()=>originAllowed(new Request('https://preview.pages.dev/api/cms/session'),env),{status:403});assert.equal((await call(env,'session',undefined,{...admin,token:'x'.repeat(43)},'GET')).status,401);assert.equal((await call(env,'login/start',{username:'x'.repeat(17000)})).status,413);await env.CMS_DB.prepare('UPDATE cms_sessions SET expires_at=? WHERE token_hash=?').bind(now()-1,hash(admin.token)).run();assert.equal((await call(env,'session',undefined,admin,'GET')).status,401);}finally{env.CMS_DB.close();}
});

test('Old plaintext-password endpoints reject stale clients, and password registration needs authentication',async()=>{
 const env=environment();try{const admin=await owner(env);assert.equal((await call(env,'login',{username:'admin',password})).status,410);assert.equal((await call(env,'password',{currentPassword:password,password},admin)).status,410);assert.equal((await call(env,'users',{...account,password},admin)).status,410);assert.equal((await call(env,'registration/start',{action:'create',...account})).status,401);}finally{env.CMS_DB.close();}
});

test('Account rate limits use an atomic counter and recover after the time window',async()=>{
 const env=environment();try{await rateLimit(env,'test',2,900);await rateLimit(env,'test',2,900);await assert.rejects(()=>rateLimit(env,'test',2,900),{status:429});await env.CMS_DB.prepare('UPDATE cms_rate_limits SET window_start=0').run();await rateLimit(env,'test',2,900);}finally{env.CMS_DB.close();}
});

test('GitHub owner recovery is protected and a non-owner token cannot provision administrator access',async()=>{
 const env=environment();try{const admin=await owner(env);await assert.rejects(()=>manageAccounts(env,admin,'PATCH',admin.user.id,{role:'editor',disabled:true,name:'Changed'}),{status:403});await assert.rejects(()=>register(env,admin,'reset',{id:admin.user.id},password),{status:403});await assert.rejects(()=>githubSession(request('github-session','POST',{}),env,{token:'fake-token-with-sufficient-length'},async()=>Response.json({id:99,login:'stranger'})),{status:403});const stored=await env.CMS_DB.prepare("SELECT encrypted_value FROM cms_integrations WHERE name='github'").first();assert.ok(!stored.encrypted_value.includes('test-service-token'));assert.equal((await env.CMS_DB.prepare('SELECT * FROM cms_users').all()).results.length,1);}finally{env.CMS_DB.close();}
});

test('Role-specific config retains category lookups but hides settings and prevents editor deletion',()=>{
 const config={backend:{name:'github'},publish_mode:'editorial_workflow',collections:[{name:'posts',delete:true},{name:'categories',create:true},{name:'settings'}]};const editor=accountConfig(config,{role:'editor'});assert.equal(editor.backend.name,'onmate');assert.equal(editor.publish_mode,'simple');assert.deepEqual(editor.collections.map(c=>c.name),['posts','categories']);assert.equal(editor.collections[0].delete,false);assert.equal(editor.collections[1].hide,true);assert.equal(accountConfig(config,{role:'admin'}).collections.length,3);assert.equal(config.collections[0].delete,true);
});

test('Connection health is authenticated, admin-only, and returns actionable safe errors',async()=>{
 const env=environment();try{
  const admin=await owner(env);
  const status=await call(env,'session',undefined,admin,'GET');const info=await status.json();
  assert.equal(info.githubConfigured,true);assert.equal(info.githubConnected,undefined);
  let calls=0;const fetcher=async()=>{calls++;return Response.json({message:'secret upstream detail'},{status:401});};
  const check=session=>handleCmsApi({request:request('connection','GET',undefined,session),env},fetcher);
  assert.equal((await check()).status,401);assert.equal(calls,0);
  const response=await check(admin);assert.equal(response.status,503);const result=await response.json();
  assert.equal(result.code,'GITHUB_RECONNECT_REQUIRED');assert.ok(!JSON.stringify(result).includes('secret upstream detail'));assert.equal(calls,1);
  await env.CMS_DB.prepare("UPDATE cms_users SET role='editor' WHERE id=?").bind(admin.user.id).run();
  assert.equal((await check(admin)).status,403);assert.equal(calls,1);
 }finally{env.CMS_DB.close();}
});
