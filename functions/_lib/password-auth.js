import {server,ready} from '@serenity-kit/opaque';
import {CmsError,requireDatabase,requireAdmin,currentSession,randomToken,hash,now,seal,unseal,rateLimit,createSession,publicUser,audit} from './accounts.js';

const failure=()=>new CmsError('Tên tài khoản hoặc mật khẩu chưa đúng. Vui lòng thử lại.',401);
const usernameOf=value=>String(value||'').trim().toLowerCase();
const identifiers=(env,username)=>({client:username,server:new URL(env.CMS_PUBLIC_ORIGIN).origin});
const userIdentifier=username=>'onmate:'+username;
const message=value=>{if(typeof value!=='string'||!/^[A-Za-z0-9_-]{32,2048}$/.test(value))throw failure();return value;};
async function setup(env){requireDatabase(env);if(typeof env.CMS_OPAQUE_SETUP!=='string'||!/^[A-Za-z0-9_-]{171}$/.test(env.CMS_OPAQUE_SETUP))throw new CmsError('Chức năng tài khoản chưa được cấu hình đầy đủ.',503);await ready;return env.CMS_OPAQUE_SETUP;}
async function putFlow(env,kind,payload,actorSession=null){
 const token=randomToken();await env.CMS_DB.batch([
  env.CMS_DB.prepare('INSERT INTO cms_auth_flows (token_hash,kind,actor_session,encrypted_payload,expires_at) VALUES (?,?,?,?,?)').bind(hash(token),kind,actorSession,await seal(payload,env,'auth-flow'),now()+180),
  env.CMS_DB.prepare('DELETE FROM cms_auth_flows WHERE expires_at<=?').bind(now())
 ]);return token;
}
async function takeFlow(env,kind,token,actorSession=null){
 if(typeof token!=='string'||!/^[-_A-Za-z0-9]{43}$/.test(token))throw failure();
 const row=await env.CMS_DB.prepare('DELETE FROM cms_auth_flows WHERE token_hash=? AND kind=? AND expires_at>? AND actor_session IS ? RETURNING encrypted_payload').bind(hash(token),kind,now(),actorSession).first();
 if(!row)throw failure();return unseal(row.encrypted_payload,env,'auth-flow');
}
export async function startPasswordLogin(request,env,body){
 const serverSetup=await setup(env);let username=usernameOf(body.username),session;
 const purpose=body.purpose===undefined?'login':body.purpose;
 if(!['login','reauth'].includes(purpose)||username.length>64)throw failure();
 if(purpose==='reauth'){
  session=await currentSession(request,env,{csrf:true,allowPasswordChange:true});
  if(session.user.provider!=='password'||username!==session.user.username)throw failure();
 }
 await rateLimit(env,'login-ip:'+(request.headers.get('CF-Connecting-IP')||'local'),40,900);
 await rateLimit(env,'login-user:'+username,10,900);
 const row=await env.CMS_DB.prepare("SELECT * FROM cms_users WHERE username=? COLLATE NOCASE AND provider='password'").bind(username).first();
 const record=!row?.disabled&&/^opaque-v1\$[A-Za-z0-9_-]{256}$/.test(row?.password_hash||'')?row.password_hash.slice(10):null;
 let result;try{result=server.startLogin({serverSetup,userIdentifier:userIdentifier(username),registrationRecord:record,startLoginRequest:message(body.startLoginRequest),identifiers:identifiers(env,username)});}catch{throw failure();}
 const flowToken=await putFlow(env,'login',{purpose,username,userId:record?row.id:null,version:row?.session_version,serverLoginState:result.serverLoginState,actorSession:session?.tokenHash});
 return {flowToken,loginResponse:result.loginResponse,identifiers:identifiers(env,username)};
}
export async function finishPasswordLogin(request,env,body){
 await setup(env);const flow=await takeFlow(env,'login',body.flowToken);
 try{server.finishLogin({serverLoginState:flow.serverLoginState,finishLoginRequest:message(body.finishLoginRequest)});}catch{throw failure();}
 const row=flow.userId?await env.CMS_DB.prepare("SELECT * FROM cms_users WHERE id=? AND provider='password' AND disabled=0 AND session_version=?").bind(flow.userId,flow.version).first():null;
 if(!row)throw failure();
 if(flow.purpose==='reauth'){
  const session=await currentSession(request,env,{csrf:true,allowPasswordChange:true});
  if(session.tokenHash!==flow.actorSession||session.user.id!==row.id)throw failure();
  return {passwordChangeToken:await putFlow(env,'password_grant',{userId:row.id,version:row.session_version},session.tokenHash)};
 }
 await env.CMS_DB.prepare('DELETE FROM cms_rate_limits WHERE key=?').bind(hash('login-user:'+row.username)).run();
 return {session:await createSession(env,row)};
}
export async function startPasswordRegistration(request,env,body){
 const serverSetup=await setup(env),session=await currentSession(request,env,{csrf:true,allowPasswordChange:true});
 const action=body.action;let target,username,name,role,id;
 if(action==='create'){
  requireAdmin(session);if(session.user.mustChangePassword)throw new CmsError('Hãy đổi mật khẩu tạm trước khi thêm tài khoản.',428);
  username=usernameOf(body.username);name=String(body.name||'').trim();role=body.role;id=crypto.randomUUID();
  if(!/^[a-z0-9][a-z0-9._-]{2,31}$/.test(username)||username.startsWith('github-')||!name||name.length>100||!['admin','editor'].includes(role))throw new CmsError('Tên tài khoản, tên hiển thị hoặc vai trò chưa hợp lệ.');
  if(await env.CMS_DB.prepare('SELECT id FROM cms_users WHERE username=? COLLATE NOCASE').bind(username).first())throw new CmsError('Tên tài khoản đã được sử dụng.',409);
 }else if(action==='reset'){
  requireAdmin(session);if(session.user.mustChangePassword)throw new CmsError('Hãy đổi mật khẩu tạm trước khi quản lý tài khoản.',428);
  target=await env.CMS_DB.prepare('SELECT * FROM cms_users WHERE id=?').bind(String(body.id||'')).first();
  if(!target)throw new CmsError('Không tìm thấy tài khoản.',404);
  if(target.provider!=='password'||target.id===session.user.id)throw new CmsError('Dùng mục Đổi mật khẩu cho tài khoản của bạn. Không thể sửa tài khoản GitHub.',403);
  ({id,username}=target);
 }else if(action==='change'){
  if(session.user.provider!=='password')throw new CmsError('Tài khoản này đăng nhập bằng GitHub.',403);
  const grant=await takeFlow(env,'password_grant',body.passwordChangeToken,session.tokenHash);
  if(grant.userId!==session.user.id||grant.version!==session.row.session_version)throw failure();
  target=session.row;({id,username}=target);
 }else throw new CmsError('Thao tác không hợp lệ.');
 await rateLimit(env,'registration:'+session.user.id,30,900);
 let response;try{response=server.createRegistrationResponse({serverSetup,userIdentifier:userIdentifier(username),registrationRequest:message(body.registrationRequest)});}catch{throw new CmsError('Yêu cầu mật khẩu không hợp lệ.');}
 const flowToken=await putFlow(env,'registration',{action,id,username,name,role,version:target?.session_version},session.tokenHash);
 return {flowToken,registrationResponse:response.registrationResponse,identifiers:identifiers(env,username)};
}
export async function finishPasswordRegistration(request,env,body){
 await setup(env);const session=await currentSession(request,env,{csrf:true,allowPasswordChange:true});
 const flow=await takeFlow(env,'registration',body.flowToken,session.tokenHash);
 if(typeof body.registrationRecord!=='string'||!/^[A-Za-z0-9_-]{256}$/.test(body.registrationRecord))throw new CmsError('Dữ liệu mật khẩu không hợp lệ.');
 const record='opaque-v1$'+body.registrationRecord,timestamp=now();let row;
 if(flow.action==='create'){
  requireAdmin(session);
  const result=await env.CMS_DB.prepare('INSERT INTO cms_users (id,username,display_name,role,password_hash,must_change_password,created_at,updated_at) VALUES (?,?,?,?,?,1,?,?) ON CONFLICT(username) DO NOTHING').bind(flow.id,flow.username,flow.name,flow.role,record,timestamp,timestamp).run();
  if(!result.meta.changes)throw new CmsError('Tên tài khoản đã được sử dụng.',409);
  row=await env.CMS_DB.prepare('SELECT * FROM cms_users WHERE id=?').bind(flow.id).first();
 }else{
  if(flow.action==='reset')requireAdmin(session);
  else if(flow.action!=='change'||flow.id!==session.user.id)throw new CmsError('Không có quyền đổi mật khẩu.',403);
  row=await env.CMS_DB.prepare("UPDATE cms_users SET password_hash=?,must_change_password=?,session_version=session_version+1,updated_at=? WHERE id=? AND session_version=? AND provider='password' RETURNING *").bind(record,flow.action==='reset'?1:0,timestamp,flow.id,flow.version).first();
  if(!row)throw new CmsError('Tài khoản đã thay đổi. Hãy tải lại và thử lại.',409);
  await env.CMS_DB.prepare('DELETE FROM cms_sessions WHERE user_id=?').bind(row.id).run();
 }
 await audit(env,session.user.id,'account.'+flow.action,row.id);
 if(flow.action==='change')return {session:await createSession(env,row)};
 return flow.action==='create'?{user:publicUser(row)}:{ok:true};
}
