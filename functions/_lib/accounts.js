import {scrypt,randomBytes,createHash,createHmac,timingSafeEqual} from 'node:crypto';
import {Buffer} from 'node:buffer';

export class CmsError extends Error { constructor(message,status=400){super(message);this.status=status;} }
export const now=()=>Math.floor(Date.now()/1000);
export const randomToken=()=>randomBytes(32).toString('base64url');
export const hash=value=>createHash('sha256').update(value).digest('hex');
const publicUser=row=>({id:row.id,username:row.username,name:row.display_name,role:row.role,provider:row.provider,disabled:Boolean(row.disabled),mustChangePassword:Boolean(row.must_change_password),createdAt:row.created_at,lastLoginAt:row.last_login_at});
export function requireDatabase(env){if(env.CMS_ACCOUNTS_ENABLED==='0')throw new CmsError('Đăng nhập bằng tài khoản đang tạm tắt. Vui lòng dùng GitHub tại /admin/.',503);if(!env.CMS_DB||!env.CMS_AUTH_SECRET||env.CMS_AUTH_SECRET.length<32)throw new CmsError('Chức năng tài khoản chưa được cấu hình đầy đủ.',503);return env.CMS_DB;}
export function originAllowed(request,env){
 const url=new URL(request.url),canonical=new URL(env.CMS_PUBLIC_ORIGIN||'https://onmate.vn').origin;
 if(url.origin!==canonical)throw new CmsError('Hãy đăng nhập tại '+canonical+'/admin/.',403);
 if(request.method!=='GET'&&request.method!=='HEAD'&&request.headers.get('Origin')!==canonical)throw new CmsError('Nguồn yêu cầu không được phép.',403);
}
const local=env=>env.CMS_LOCAL_DEV==='1'&&/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(env.CMS_PUBLIC_ORIGIN||'');
const cookieName=env=>local(env)?'onmate-cms-local':'__Host-onmate-cms';
export const sessionCookie=(token,env,age=28800)=>`${cookieName(env)}=${token}; Path=/; HttpOnly; ${local(env)?'':'Secure; '}SameSite=Strict; Max-Age=${age}`;
function secretKey(env,purpose){return createHmac('sha256',env.CMS_AUTH_SECRET).update('onmate:'+purpose).digest();}
export async function seal(value,env){const iv=randomBytes(12),key=await crypto.subtle.importKey('raw',secretKey(env,'github'),'AES-GCM',false,['encrypt']);const encrypted=Buffer.from(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(value))));return [iv,encrypted.subarray(-16),encrypted.subarray(0,-16)].map(v=>v.toString('base64url')).join('.');}
export async function unseal(value,env){const [iv,tag,data]=value.split('.').map(v=>Buffer.from(v,'base64url'));const key=await crypto.subtle.importKey('raw',secretKey(env,'github'),'AES-GCM',false,['decrypt']);return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv},key,Buffer.concat([data,tag]))));}
export function validatePassword(password){if(typeof password!=='string'||password.length<12||password.length>256)throw new CmsError('Mật khẩu cần từ 12 đến 256 ký tự.');}
function derivePassword(password,salt,env){const peppered=createHmac('sha256',secretKey(env,'password')).update(password).digest();return new Promise((resolve,reject)=>scrypt(peppered,salt,32,{N:32768,r:8,p:3,maxmem:64*1024*1024},(error,key)=>error?reject(error):resolve(key)));}
export async function passwordHash(password,env){validatePassword(password);const salt=randomBytes(16).toString('hex');const key=await derivePassword(password,salt,env);return `scrypt-v1$${salt}$${key.toString('hex')}`;}
export async function passwordMatches(password,stored,env){
 const parts=typeof stored==='string'?stored.split('$'):[];
 const valid=parts.length===3&&parts[0]==='scrypt-v1'&&/^[a-f0-9]{32}$/.test(parts[1])&&/^[a-f0-9]{64}$/.test(parts[2]);
 const key=await derivePassword(password,valid?parts[1]:'00000000000000000000000000000000',env);
 return valid&&timingSafeEqual(key,Buffer.from(parts[2],'hex'));
}
export async function audit(env,actor,action,target){await env.CMS_DB.prepare('INSERT INTO cms_audit (id,actor_id,action,target,created_at) VALUES (?,?,?,?,?)').bind(crypto.randomUUID(),actor,action,target,now()).run();}
export async function rateLimit(env,key,limit,seconds){
 const timestamp=now(),cutoff=timestamp-seconds;
 const row=await env.CMS_DB.prepare('INSERT INTO cms_rate_limits (key,window_start,count) VALUES (?,?,1) ON CONFLICT(key) DO UPDATE SET count=CASE WHEN window_start<=? THEN 1 ELSE count+1 END, window_start=CASE WHEN window_start<=? THEN excluded.window_start ELSE window_start END RETURNING count').bind(hash(key),timestamp,cutoff,cutoff).first();
 if(row.count>limit)throw new CmsError('Bạn thử quá nhiều lần. Vui lòng thử lại sau ít phút.',429);
}
export async function createSession(env,user){const token=randomToken(),csrf=randomToken(),timestamp=now();await env.CMS_DB.batch([
 env.CMS_DB.prepare('INSERT INTO cms_sessions (token_hash,user_id,csrf_token,session_version,expires_at,created_at) VALUES (?,?,?,?,?,?)').bind(hash(token),user.id,csrf,user.session_version,timestamp+28800,timestamp),
 env.CMS_DB.prepare('UPDATE cms_users SET last_login_at=? WHERE id=?').bind(timestamp,user.id),
 env.CMS_DB.prepare('DELETE FROM cms_sessions WHERE expires_at<=?').bind(timestamp),
 env.CMS_DB.prepare('DELETE FROM cms_rate_limits WHERE window_start<?').bind(timestamp-86400)
]);return {user:publicUser(user),csrf,token};}
export async function currentSession(request,env,{csrf=false,allowPasswordChange=false}={}){
 requireDatabase(env);
 const raw=(request.headers.get('Cookie')||'').split(';').map(v=>v.trim()).find(v=>v.startsWith(cookieName(env)+'='))?.slice(cookieName(env).length+1);
 if(!raw||!/^[-_a-zA-Z0-9]{43}$/.test(raw))throw new CmsError('Vui lòng đăng nhập.',401);
 const row=await env.CMS_DB.prepare('SELECT u.*,s.csrf_token,s.token_hash FROM cms_sessions s JOIN cms_users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>? AND s.session_version=u.session_version AND u.disabled=0').bind(hash(raw),now()).first();
 if(!row)throw new CmsError('Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại.',401);
 if(csrf){const supplied=request.headers.get('X-CSRF-Token')||'';if(supplied!==row.csrf_token)throw new CmsError('Phiên xác nhận không hợp lệ. Hãy tải lại trang.',403);}
 if(row.must_change_password&&!allowPasswordChange)throw new CmsError('Bạn cần đổi mật khẩu tạm thời trước khi tiếp tục.',428);
 return {user:publicUser(row),csrf:row.csrf_token,tokenHash:row.token_hash,row};
}
export const requireAdmin=session=>{if(session.user.role!=='admin')throw new CmsError('Chỉ quản trị viên được thực hiện thao tác này.',403);};
export async function login(request,env,body){
 requireDatabase(env);const username=String(body.username||'').trim().toLowerCase(),password=body.password;
 if(typeof password!=='string'||password.length>256||username.length>64)throw new CmsError('Tên tài khoản hoặc mật khẩu chưa đúng.',401);
 await rateLimit(env,'login-ip:'+(request.headers.get('CF-Connecting-IP')||'local'),40,900);
 await rateLimit(env,'login-user:'+username,10,900);
 const row=await env.CMS_DB.prepare("SELECT * FROM cms_users WHERE username=? COLLATE NOCASE AND provider='password'").bind(username).first();
 const matches=await passwordMatches(password,row?.password_hash,env);
 if(!row||row.disabled||!matches)throw new CmsError('Tên tài khoản hoặc mật khẩu chưa đúng.',401);
 await env.CMS_DB.prepare('DELETE FROM cms_rate_limits WHERE key=?').bind(hash('login-user:'+username)).run();
 return createSession(env,row);
}
export async function establishGithubSession(env,tokenData,user){
 requireDatabase(env);
 const id='github:'+String(user.id),username='github-'+String(user.login).toLowerCase(),timestamp=now();
 await env.CMS_DB.batch([
  env.CMS_DB.prepare("INSERT INTO cms_users (id,username,display_name,role,provider,created_at,updated_at) VALUES (?,?,?,'admin','github',?,?) ON CONFLICT(id) DO UPDATE SET display_name=excluded.display_name,updated_at=excluded.updated_at").bind(id,username,user.name||user.login,timestamp,timestamp),
  env.CMS_DB.prepare("INSERT INTO cms_integrations (name,encrypted_value,updated_at) VALUES ('github',?,?) ON CONFLICT(name) DO UPDATE SET encrypted_value=excluded.encrypted_value,updated_at=excluded.updated_at").bind(await seal({access_token:tokenData.access_token,refresh_token:tokenData.refresh_token,expires_at:tokenData.expires_in?timestamp+tokenData.expires_in:null},env),timestamp)
 ]);
 const row=await env.CMS_DB.prepare('SELECT * FROM cms_users WHERE id=?').bind(id).first();
 if(row.disabled)throw new CmsError('Tài khoản đã bị khoá.',403);
 return createSession(env,row);
}
export async function manageAccounts(env,session,method,id,body){
 requireAdmin(session);
 if(method==='GET')return {users:(await env.CMS_DB.prepare('SELECT * FROM cms_users ORDER BY created_at,username').all()).results.map(publicUser)};
 const timestamp=now();
 if(method==='POST'){
  const username=String(body.username||'').trim().toLowerCase(),name=String(body.name||'').trim(),role=body.role;
  if(!/^[a-z0-9][a-z0-9._-]{2,31}$/.test(username)||username.startsWith('github-'))throw new CmsError('Tên tài khoản cần 3–32 ký tự: chữ không dấu, số, dấu chấm, gạch ngang hoặc gạch dưới.');
  if(!name||name.length>100||!['admin','editor'].includes(role))throw new CmsError('Tên hiển thị hoặc vai trò không hợp lệ.');
  if(await env.CMS_DB.prepare('SELECT id FROM cms_users WHERE username=? COLLATE NOCASE').bind(username).first())throw new CmsError('Tên tài khoản đã được sử dụng.',409);
  const password=await passwordHash(body.password,env),userId=crypto.randomUUID();
  await env.CMS_DB.prepare('INSERT INTO cms_users (id,username,display_name,role,password_hash,must_change_password,created_at,updated_at) VALUES (?,?,?,?,?,1,?,?)').bind(userId,username,name,role,password,timestamp,timestamp).run();
  await audit(env,session.user.id,'account.create',userId);
  return {user:publicUser(await env.CMS_DB.prepare('SELECT * FROM cms_users WHERE id=?').bind(userId).first())};
 }
 const user=await env.CMS_DB.prepare('SELECT * FROM cms_users WHERE id=?').bind(id).first();
 if(!user)throw new CmsError('Không tìm thấy tài khoản.',404);
 if(user.provider==='github')throw new CmsError('Tài khoản GitHub quản trị dự phòng không được thay đổi tại đây.',403);
 if(id===session.user.id)throw new CmsError('Dùng mục Đổi mật khẩu để sửa tài khoản của bạn. Không thể tự khoá hoặc tự đổi quyền.',403);
 if(body.password!==undefined){
  const password=await passwordHash(body.password,env);
  await env.CMS_DB.prepare('UPDATE cms_users SET password_hash=?,must_change_password=1,session_version=session_version+1,updated_at=? WHERE id=?').bind(password,timestamp,id).run();
  await audit(env,session.user.id,'account.reset_password',id);
 }else{
  if(!['admin','editor'].includes(body.role)||typeof body.disabled!=='boolean'||typeof body.name!=='string'||!body.name.trim()||body.name.length>100)throw new CmsError('Thông tin tài khoản không hợp lệ.');
  await env.CMS_DB.prepare('UPDATE cms_users SET display_name=?,role=?,disabled=?,session_version=session_version+1,updated_at=? WHERE id=?').bind(body.name.trim(),body.role,Number(body.disabled),timestamp,id).run();
  await audit(env,session.user.id,'account.update',id);
 }
 await env.CMS_DB.prepare('DELETE FROM cms_sessions WHERE user_id=?').bind(id).run();
 return {ok:true};
}
export async function changeOwnPassword(env,session,body){
 if(session.user.provider!=='password')throw new CmsError('Tài khoản này đăng nhập bằng GitHub. Hãy tạo tài khoản riêng nếu muốn dùng mật khẩu.');
 if(typeof body.currentPassword!=='string'||body.currentPassword.length>256)throw new CmsError('Mật khẩu hiện tại không đúng.',403);
 await rateLimit(env,'change-password:'+session.user.id,10,900);
 if(!await passwordMatches(body.currentPassword,session.row.password_hash,env))throw new CmsError('Mật khẩu hiện tại không đúng.',403);
 if(body.currentPassword===body.password)throw new CmsError('Hãy chọn mật khẩu mới khác mật khẩu hiện tại.');
 const password=await passwordHash(body.password,env);
 await env.CMS_DB.batch([
 env.CMS_DB.prepare('UPDATE cms_users SET password_hash=?,must_change_password=0,session_version=session_version+1,updated_at=? WHERE id=?').bind(password,now(),session.user.id),
 env.CMS_DB.prepare('DELETE FROM cms_sessions WHERE user_id=?').bind(session.user.id)
 ]);
 await audit(env,session.user.id,'account.change_password',session.user.id);
 return createSession(env,await env.CMS_DB.prepare('SELECT * FROM cms_users WHERE id=?').bind(session.user.id).first());
}
