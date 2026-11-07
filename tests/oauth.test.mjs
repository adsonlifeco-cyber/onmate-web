import test from 'node:test';import assert from 'node:assert/strict';import {authorize,callback} from '../functions/_lib/oauth.js';
import {database} from './helpers/cms-db.mjs';
import {currentSession,unseal} from '../functions/_lib/accounts.js';
const env={GITHUB_CLIENT_ID:'test-id',GITHUB_CLIENT_SECRET:'test-secret-not-real',CMS_PUBLIC_ORIGIN:'https://onmate.vn',CMS_GITHUB_REPO:'owner/repo',CMS_ALLOWED_USERS:'owner'};
test('GitHub CMS login remains available while password accounts are disabled',async()=>{
 const disabled={...env,CMS_ACCOUNTS_ENABLED:'0'};
 const github=await authorize(new Request('https://onmate.vn/auth?provider=github'),disabled);
 assert.equal(github.status,302);assert.equal(new URL(github.headers.get('Location')).hostname,'github.com');
 const accounts=await authorize(new Request('https://onmate.vn/auth?mode=accounts'),disabled);
 assert.equal(accounts.status,302);assert.equal(accounts.headers.get('Location'),'https://onmate.vn/admin/?github=1');assert.equal(accounts.headers.get('Set-Cookie'),null);
});
async function flow(){const start=await authorize(new Request('https://onmate.vn/auth?provider=github&site_id=onmate.vn'),env);const state=new URL(start.headers.get('location')).searchParams.get('state');const cookie=start.headers.get('set-cookie').split(';')[0];return {start,state,cookie};}
test('Authorization uses PKCE, secure cookie, and fixed origin',async()=>{const {start}=await flow();assert.equal(start.status,302);const url=new URL(start.headers.get('location'));assert.equal(url.searchParams.get('code_challenge_method'),'S256');assert.equal(url.searchParams.get('redirect_uri'),'https://onmate.vn/auth/callback');assert.match(start.headers.get('set-cookie'),/HttpOnly; Secure; SameSite=Lax/);assert.equal((await authorize(new Request('https://onmate.vn/auth?site_id=evil.test'),env)).status,403);});
test('Invalid state cannot reach token exchange',async()=>{let called=false;const result=await callback(new Request('https://onmate.vn/auth/callback?code=x&state=x'),env,()=>{called=true;});assert.equal(result.status,403);assert.equal(called,false);});
test('Cookie tampering is rejected',async()=>{const {cookie,state}=await flow();const result=await callback(new Request('https://onmate.vn/auth/callback?code=x&state='+state,{headers:{cookie:cookie+'x'}}),env,()=>{throw new Error('Must not call');});assert.equal(result.status,403);});
test('Login checks user and repository before sending token to exact opener origin',async()=>{const {cookie,state}=await flow();let call=0;const fake=async()=>Response.json([{access_token:'fake-test-token'}, {login:'owner'}, {permissions:{push:true}}][call++]);const result=await callback(new Request('https://onmate.vn/auth/callback?code=x&state='+state,{headers:{cookie}}),env,fake);assert.equal(result.status,200);const html=await result.text();assert.match(html,/e\.origin!==origin/);assert.match(html,/e\.source!==window\.opener/);assert.match(html,/authorization:github:success/);assert.doesNotMatch(html,/postMessage\([^)]*,\s*['"]\*['"]/);assert.equal(result.headers.get('cache-control'),'no-store');});
test('Unauthorized account never receives a usable CMS response',async()=>{const {cookie,state}=await flow();let call=0;const fake=async()=>Response.json([{access_token:'fake-test-token'}, {login:'stranger'}][call++]);const result=await callback(new Request('https://onmate.vn/auth/callback?code=x&state='+state,{headers:{cookie}}),env,fake);assert.equal(result.status,403);assert.doesNotMatch(await result.text(),/fake-test-token/);assert.equal(call,2);});

test('Accounts OAuth creates a protected owner session and stores the token only encrypted on the server',async()=>{
 const db=database(),accountEnv={...env,CMS_DB:db,CMS_AUTH_SECRET:'test-only-secret-for-account-mode-at-least-32'};
 try{
  const start=await authorize(new Request('https://onmate.vn/auth?mode=accounts'),accountEnv);
  const state=new URL(start.headers.get('location')).searchParams.get('state'),cookie=start.headers.get('set-cookie').split(';')[0];
  let call=0;const token='fake-account-mode-token';
  const fake=async()=>Response.json([{access_token:token},{id:123,login:'owner'},{permissions:{push:true}}][call++]);
  const result=await callback(new Request('https://onmate.vn/auth/callback?code=x&state='+state,{headers:{cookie}}),accountEnv,fake);
  assert.equal(result.status,302);assert.equal(result.headers.get('location'),'https://onmate.vn/admin/accounts.html');
  const sessionCookie=result.headers.getSetCookie().find(value=>value.startsWith('__Host-onmate-cms='));assert.match(sessionCookie,/HttpOnly; Secure; SameSite=Strict/);
  const session=await currentSession(new Request('https://onmate.vn/api/cms/session',{headers:{cookie:sessionCookie.split(';')[0]}}),accountEnv);
  assert.equal(session.user.role,'admin');assert.equal(session.user.provider,'github');assert.equal(call,3);
  const connection=await db.prepare("SELECT encrypted_value FROM cms_integrations WHERE name='github'").first();
  assert.ok(!connection.encrypted_value.includes(token));assert.equal((await unseal(connection.encrypted_value,accountEnv)).access_token,token);assert.ok(!(await result.text()).includes(token));
 }finally{db.close();}
});

test('Decap popup OAuth refreshes the shared GitHub connection without replacing a password session',async()=>{
 const db=database(),accountEnv={...env,CMS_DB:db,CMS_AUTH_SECRET:'test-only-secret-for-account-mode-at-least-32'};
 try{
  for(const token of ['old-popup-token','renewed-popup-token']){
   const {cookie,state}=await flow();let call=0;
   const fake=async()=>Response.json([{access_token:token},{id:123,login:'owner'},{permissions:{push:true}}][call++]);
   const result=await callback(new Request('https://onmate.vn/auth/callback?code=x&state='+state,{headers:{cookie}}),accountEnv,fake);
   assert.equal(result.status,200);assert.match(await result.text(),/authorization:github:success/);
   assert.ok(!result.headers.getSetCookie().some(value=>value.startsWith('__Host-onmate-cms=')));
   const connection=await db.prepare("SELECT encrypted_value FROM cms_integrations WHERE name='github'").first();
   assert.equal((await unseal(connection.encrypted_value,accountEnv)).access_token,token);
   assert.ok(!connection.encrypted_value.includes(token));
  }
  assert.equal((await db.prepare('SELECT * FROM cms_sessions').all()).results.length,0);
 }finally{db.close();}
});

test('Rejected popup OAuth cannot replace the shared GitHub connection',async()=>{
 const db=database(),accountEnv={...env,CMS_DB:db,CMS_AUTH_SECRET:'test-only-secret-for-account-mode-at-least-32'};
 try{
  for(const [user,repo] of [[{id:99,login:'stranger'},{permissions:{push:true}}],[{id:123,login:'owner'},{permissions:{push:false}}]]){
   const {cookie,state}=await flow();let call=0;
   const fake=async()=>Response.json([{access_token:'rejected-token'},user,repo][call++]);
   const result=await callback(new Request('https://onmate.vn/auth/callback?code=x&state='+state,{headers:{cookie}}),accountEnv,fake);
   assert.equal(result.status,403);
   assert.equal(await db.prepare("SELECT encrypted_value FROM cms_integrations WHERE name='github'").first(),null);
  }
 }finally{db.close();}
});

test('Disabled account mode keeps popup login independent of the account database',async()=>{
 const {cookie,state}=await flow();let call=0;
 const disabled={...env,CMS_ACCOUNTS_ENABLED:'0',get CMS_DB(){throw new Error('Do not access disabled database');}};
 const fake=async()=>Response.json([{access_token:'popup-token'},{id:123,login:'owner'},{permissions:{push:true}}][call++]);
 assert.equal((await callback(new Request('https://onmate.vn/auth/callback?code=x&state='+state,{headers:{cookie}}),disabled,fake)).status,200);
});
