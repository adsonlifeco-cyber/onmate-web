import {randomBytes,createHash,createHmac} from 'node:crypto';
import {Buffer} from 'node:buffer';

export class CmsError extends Error { constructor(message,status=400,code){super(message);this.status=status;this.code=code;} }
export const now=()=>Math.floor(Date.now()/1000);
export const randomToken=()=>randomBytes(32).toString('base64url');
export const hash=value=>createHash('sha256').update(value).digest('hex');
export const publicUser=row=>({id:row.id,username:row.username,name:row.display_name,role:row.role,provider:row.provider,disabled:Boolean(row.disabled),mustChangePassword:Boolean(row.must_change_password),createdAt:row.created_at,lastLoginAt:row.last_login_at});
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
export async function seal(value,env,purpose='github'){const iv=randomBytes(12),key=await crypto.subtle.importKey('raw',secretKey(env,purpose),'AES-GCM',false,['encrypt']);const encrypted=Buffer.from(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(value))));return [iv,encrypted.subarray(-16),encrypted.subarray(0,-16)].map(v=>v.toString('base64url')).join('.');}
export async function unseal(value,env,purpose='github'){const [iv,tag,data]=value.split('.').map(v=>Buffer.from(v,'base64url'));const key=await crypto.subtle.importKey('raw',secretKey(env,purpose),'AES-GCM',false,['decrypt']);return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv},key,Buffer.concat([data,tag]))));}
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
async function githubConnectionStatement(env,tokenData,timestamp){
 const encrypted=await seal({access_token:tokenData.access_token,refresh_token:tokenData.refresh_token,expires_at:tokenData.expires_in?timestamp+tokenData.expires_in:null},env);
 return env.CMS_DB.prepare("INSERT INTO cms_integrations (name,encrypted_value,updated_at) VALUES ('github',?,?) ON CONFLICT(name) DO UPDATE SET encrypted_value=excluded.encrypted_value,updated_at=excluded.updated_at").bind(encrypted,timestamp);
}
// Call only after validating the GitHub owner and repository write permission.
export async function saveGithubConnection(env,tokenData){
 requireDatabase(env);
 await (await githubConnectionStatement(env,tokenData,now())).run();
}
export async function establishGithubSession(env,tokenData,user){
 requireDatabase(env);
 const id='github:'+String(user.id),username='github-'+String(user.login).toLowerCase(),timestamp=now();
 await env.CMS_DB.batch([
  env.CMS_DB.prepare("INSERT INTO cms_users (id,username,display_name,role,provider,created_at,updated_at) VALUES (?,?,?,'admin','github',?,?) ON CONFLICT(id) DO UPDATE SET display_name=excluded.display_name,updated_at=excluded.updated_at").bind(id,username,user.name||user.login,timestamp,timestamp),
  await githubConnectionStatement(env,tokenData,timestamp)
 ]);
 const row=await env.CMS_DB.prepare('SELECT * FROM cms_users WHERE id=?').bind(id).first();
 if(row.disabled)throw new CmsError('Tài khoản đã bị khoá.',403);
 return createSession(env,row);
}
export async function manageAccounts(env,session,method,id,body){
 requireAdmin(session);
 if(method==='GET')return {users:(await env.CMS_DB.prepare('SELECT * FROM cms_users ORDER BY created_at,username').all()).results.map(publicUser)};
 const timestamp=now();
 if(method==='POST')throw new CmsError('Hãy tải lại trang để dùng chức năng tài khoản mới.',410);
 const user=await env.CMS_DB.prepare('SELECT * FROM cms_users WHERE id=?').bind(id).first();
 if(!user)throw new CmsError('Không tìm thấy tài khoản.',404);
 if(user.provider==='github')throw new CmsError('Tài khoản GitHub quản trị dự phòng không được thay đổi tại đây.',403);
 if(id===session.user.id)throw new CmsError('Dùng mục Đổi mật khẩu để sửa tài khoản của bạn. Không thể tự khoá hoặc tự đổi quyền.',403);
 if(body.password!==undefined)throw new CmsError('Hãy tải lại trang để đặt mật khẩu mới.',410);
 {
  if(!['admin','editor'].includes(body.role)||typeof body.disabled!=='boolean'||typeof body.name!=='string'||!body.name.trim()||body.name.length>100)throw new CmsError('Thông tin tài khoản không hợp lệ.');
  await env.CMS_DB.prepare('UPDATE cms_users SET display_name=?,role=?,disabled=?,session_version=session_version+1,updated_at=? WHERE id=?').bind(body.name.trim(),body.role,Number(body.disabled),timestamp,id).run();
  await audit(env,session.user.id,'account.update',id);
 }
 await env.CMS_DB.prepare('DELETE FROM cms_sessions WHERE user_id=?').bind(id).run();
 return {ok:true};
}
