import {establishGithubSession,saveGithubConnection,sessionCookie} from './accounts.js';
const COOKIE='__Host-onmate-oauth';
const encoder=new TextEncoder();
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
const unb64=s=>Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
const random=()=>b64(crypto.getRandomValues(new Uint8Array(32)));
const htmlEscape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const cookie=(value,age=600)=>`${COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${age}`;
const headers=()=>({'Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY'});
function failure(message,status=400){return new Response(message,{status,headers:{...headers(),'Content-Type':'text/plain; charset=utf-8','Set-Cookie':cookie('',0)}});}
async function key(secret){return crypto.subtle.importKey('raw',encoder.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign','verify']);}
async function sign(data,secret){const payload=b64(encoder.encode(JSON.stringify(data)));return payload+'.'+b64(await crypto.subtle.sign('HMAC',await key(secret),encoder.encode(payload)));}
async function verify(value,secret){try{const [payload,sig,...extra]=value.split('.');if(extra.length||!await crypto.subtle.verify('HMAC',await key(secret),unb64(sig),encoder.encode(payload)))return null;return JSON.parse(new TextDecoder().decode(unb64(payload)));}catch{return null;}}
function settings(env){
 if(!env.GITHUB_CLIENT_ID||!env.GITHUB_CLIENT_SECRET)throw new Error('CMS chưa được kết nối GitHub. Quản trị viên cần hoàn tất cấu hình OAuth.');
 const origin=new URL(env.CMS_PUBLIC_ORIGIN).origin;
 if(!origin.startsWith('https://')||!/^[\w.-]+\/[\w.-]+$/.test(env.CMS_GITHUB_REPO||''))throw new Error('Cấu hình CMS chưa hợp lệ.');
 return {origin,repo:env.CMS_GITHUB_REPO,allowed:new Set((env.CMS_ALLOWED_USERS||'').split(',').map(s=>s.trim().toLowerCase()).filter(Boolean))};
}
export async function authorize(request,env){
 let config;try{config=settings(env);}catch(e){return failure(e.message,503);}
 const url=new URL(request.url);
 if(url.searchParams.get('mode')==='accounts'&&env.CMS_ACCOUNTS_ENABLED==='0')return new Response(null,{status:302,headers:{...headers(),Location:config.origin+'/admin/?github=1'}});
 if(url.origin!==config.origin)return failure('Hãy mở trang quản trị tại '+config.origin+'/admin/.',403);
 const siteId=url.searchParams.get('site_id');
 if(siteId&&siteId!==new URL(config.origin).host&&siteId!==config.origin)return failure('Nguồn đăng nhập không được phép.',403);
 const provider=url.searchParams.get('provider');if(provider&&provider!=='github')return failure('Nhà cung cấp không được hỗ trợ.');
 const state=random(),verifier=random();
 const challenge=b64(await crypto.subtle.digest('SHA-256',encoder.encode(verifier)));
 const target=new URL('https://github.com/login/oauth/authorize');
 for(const [k,v] of Object.entries({client_id:env.GITHUB_CLIENT_ID,redirect_uri:config.origin+'/auth/callback',scope:'repo',state,code_challenge:challenge,code_challenge_method:'S256',allow_signup:'false'}))target.searchParams.set(k,v);
 const session=await sign({state,verifier,origin:config.origin,expires:Date.now()+600000,mode:url.searchParams.get('mode')==='accounts'?'accounts':'cms'},env.GITHUB_CLIENT_SECRET);
 return new Response(null,{status:302,headers:{...headers(),Location:target.href,'Set-Cookie':cookie(session)}});
}
export async function callback(request,env,fetcher=fetch){
 let config;try{config=settings(env);}catch(e){return failure(e.message,503);}
 const url=new URL(request.url);
 if(url.origin!==config.origin)return failure('Nguồn đăng nhập không được phép.',403);
 const raw=(request.headers.get('cookie')||'').split(';').map(v=>v.trim()).find(v=>v.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);
 const session=raw?await verify(raw,env.GITHUB_CLIENT_SECRET):null;
 if(!session||session.expires<Date.now()||session.state!==url.searchParams.get('state')||session.origin!==config.origin)return failure('Phiên đăng nhập đã hết hạn hoặc không hợp lệ. Hãy đăng nhập lại.',403);
 if(url.searchParams.get('error'))return failure('Đăng nhập đã bị hủy.');
 const code=url.searchParams.get('code');if(!code)return failure('Thiếu mã xác thực.');
 try{
  const response=await fetcher('https://github.com/login/oauth/access_token',{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({client_id:env.GITHUB_CLIENT_ID,client_secret:env.GITHUB_CLIENT_SECRET,code,redirect_uri:config.origin+'/auth/callback',code_verifier:session.verifier})});
  const data=await response.json();if(!response.ok||!data.access_token)return failure('GitHub chưa cấp quyền đăng nhập.',403);
  const apiHeaders={Authorization:'Bearer '+data.access_token,Accept:'application/vnd.github+json','User-Agent':'ONMATE-CMS','X-GitHub-Api-Version':'2022-11-28'};
  const userResponse=await fetcher('https://api.github.com/user',{headers:apiHeaders});const user=await userResponse.json();
  if(!userResponse.ok||!config.allowed.has(String(user.login||'').toLowerCase()))return failure('Tài khoản này chưa được cấp quyền biên tập ONMATE.',403);
  const repoResponse=await fetcher('https://api.github.com/repos/'+config.repo,{headers:apiHeaders});const repo=await repoResponse.json();
  if(!repoResponse.ok||repo.permissions?.push!==true)return failure('Tài khoản không có quyền cập nhật kho nội dung.',403);
  if(session.mode==='accounts'){
   if(env.CMS_ACCOUNTS_ENABLED==='0')return failure('Chức năng tài khoản đang tạm tắt. Vui lòng đăng nhập GitHub tại /admin/.',503);
   const account=await establishGithubSession(env,data,user);
   const responseHeaders=new Headers({...headers(),Location:config.origin+'/admin/accounts.html'});
   responseHeaders.append('Set-Cookie',cookie('',0));responseHeaders.append('Set-Cookie',sessionCookie(account.token,env));
   return new Response(null,{status:302,headers:responseHeaders});
  }
  // Decap's popup login must also refresh the connection used by password accounts.
  if(env.CMS_ACCOUNTS_ENABLED!=='0'&&env.CMS_DB)await saveGithubConnection(env,data);
  const nonce=random();
  const message='authorization:github:success:'+JSON.stringify({token:data.access_token,provider:'github'});
  const jsValue=v=>JSON.stringify(v).replaceAll('<','\\u003c').replaceAll('\u2028','\\u2028').replaceAll('\u2029','\\u2029');
  const script=`const origin=${jsValue(config.origin)};const message=${jsValue(message)};if(window.opener){const reply=e=>{if(e.origin!==origin||e.source!==window.opener||e.data!=='authorizing:github')return;window.removeEventListener('message',reply);window.opener.postMessage(message,origin);window.close();};window.addEventListener('message',reply);window.opener.postMessage('authorizing:github',origin);}`;
  return new Response(`<!doctype html><html lang="vi"><meta charset="utf-8"><title>Đăng nhập ONMATE</title><p>Đăng nhập thành công. Bạn có thể quay lại trang quản trị ${htmlEscape(config.origin)}.</p><script nonce="${nonce}">${script}</script></html>`,{headers:{...headers(),'Content-Type':'text/html; charset=utf-8','Set-Cookie':cookie('',0),'Content-Security-Policy':`default-src 'none'; script-src 'nonce-${nonce}'; frame-ancestors 'none'; base-uri 'none'`}});
 }catch{return failure('Không thể kết nối GitHub lúc này. Vui lòng đăng nhập lại.',502);}
}
