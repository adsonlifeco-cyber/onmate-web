let current;
export async function api(path,{method='GET',body,csrf=current?.csrf}={}){
 const response=await fetch('/api/cms/'+path,{method,credentials:'same-origin',headers:{Accept:'application/json',...(body!==undefined?{'Content-Type':'application/json'}:{}),...(csrf?{'X-CSRF-Token':csrf}:{})},body:body===undefined?undefined:JSON.stringify(body)});
 let data;try{data=await response.json();}catch{throw new Error('Không kết nối được trang quản trị. Hãy tải lại trang.');}
 if(!response.ok){const error=new Error(data.error||'Không thể hoàn tất thao tác.');error.status=response.status;error.code=data.code;throw error;}
 return data;
}
export function rememberSession(value){current=value;return value;}
export async function getSession({bridge=true}={}){
 try{return rememberSession(await api('session'));}catch(error){
  if(error.status!==401||!bridge)throw error;
  let stored;try{stored=JSON.parse(localStorage.getItem('decap-cms-user')||'null');}catch{}
  if(stored?.backendName!=='github'||typeof stored.token!=='string')throw error;
  await api('github-session',{method:'POST',body:{token:stored.token}});
  return rememberSession(await api('session'));
 }
}
export async function logout(){try{await api('logout',{method:'POST',body:{}});}finally{localStorage.removeItem('decap-cms-user');location.assign('/admin/login.html');}}
export const showError=(element,error)=>{element.textContent=error.message||String(error);element.hidden=false;};
