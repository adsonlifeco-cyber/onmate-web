import {api} from './account-api.js';
import {opaqueServerPublicKey} from './features.js';
let worker,sequence=0;const pending=new Map();
function stop(){worker?.terminate();worker=undefined;for(const item of pending.values()){clearTimeout(item.timer);item.reject(new Error('Không thể xử lý mật khẩu. Vui lòng thử lại.'));}pending.clear();}
function compute(operation,params){
 if(!worker){worker=new Worker('/admin/password-worker.js',{type:'module'});worker.onerror=stop;worker.onmessage=({data})=>{const item=pending.get(data.id);if(!item)return;clearTimeout(item.timer);pending.delete(data.id);data.error?item.reject(new Error(data.error)):item.resolve(data.result);};}
 return new Promise((resolve,reject)=>{const id=++sequence,timer=setTimeout(stop,60000);pending.set(id,{resolve,reject,timer});worker.postMessage({id,operation,params});});
}
function verify(result){if(!result||!opaqueServerPublicKey||result.serverStaticPublicKey!==opaqueServerPublicKey)throw new Error('Tên tài khoản hoặc mật khẩu chưa đúng. Vui lòng thử lại.');return result;}
function validate(password){if(typeof password!=='string'||password.length<12||password.length>256)throw new Error('Mật khẩu cần từ 12 đến 256 ký tự.');}
export async function passwordLogin(username,password,purpose='login'){
 username=username.trim().toLowerCase();if(!password||password.length>256)throw new Error('Tên tài khoản hoặc mật khẩu chưa đúng.');
 const started=await compute('startLogin',{password});
 const response=await api('login/start',{method:'POST',body:{username,purpose,startLoginRequest:started.startLoginRequest}});
 const finished=verify(await compute('finishLogin',{password,clientLoginState:started.clientLoginState,loginResponse:response.loginResponse,identifiers:{client:username,server:location.origin}}));
 return api('login/finish',{method:'POST',body:{flowToken:response.flowToken,finishLoginRequest:finished.finishLoginRequest}});
}
export async function registerPassword(action,fields,password){
 validate(password);const started=await compute('startRegistration',{password});
 const response=await api('registration/start',{method:'POST',body:{action,...fields,registrationRequest:started.registrationRequest}});
 if(response.identifiers?.server!==location.origin)throw new Error('Nguồn xác thực không hợp lệ.');
 const finished=verify(await compute('finishRegistration',{password,clientRegistrationState:started.clientRegistrationState,registrationResponse:response.registrationResponse,identifiers:response.identifiers}));
 return api('registration/finish',{method:'POST',body:{flowToken:response.flowToken,registrationRecord:finished.registrationRecord}});
}
export async function changePassword(username,currentPassword,password){
 validate(password);if(currentPassword===password)throw new Error('Hãy chọn mật khẩu mới khác mật khẩu hiện tại.');
 const grant=await passwordLogin(username,currentPassword,'reauth');
 return registerPassword('change',{passwordChangeToken:grant.passwordChangeToken},password);
}
