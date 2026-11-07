import {api,getSession,rememberSession,logout,showError} from './account-api.js';
import {accountsEnabled} from './features.js';
import {registerPassword,changePassword} from './password-client.js';
const $=selector=>document.querySelector(selector),message=$('#message');let session,users=[];
const notify=text=>{message.className='notice success';message.textContent=text;message.hidden=false;};
const error=problem=>{message.className='notice error';showError(message,problem);};
function element(tag,text,className){const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(className)node.className=className;return node;}
function renderUsers(){
 const query=$('#search').value.trim().toLocaleLowerCase('vi');$('#users').replaceChildren();
 for(const user of users.filter(user=>(user.name+' '+user.username).toLocaleLowerCase('vi').includes(query))){
  const row=element('tr'),name=element('td',user.name);name.append(element('small',user.username));row.append(name);
  const role=element('td');role.append(element('span',user.role==='admin'?'Quản trị viên':'Biên tập viên','pill '+user.role));row.append(role);
  const status=element('td');status.append(element('span',user.disabled?'Đã khoá':'Hoạt động','pill '+(user.disabled?'locked':'active')));if(user.mustChangePassword)status.append(element('small','Cần đổi mật khẩu tạm'));row.append(status);
  const actions=element('td'),wrap=element('div',undefined,'table-actions');
  if(user.provider==='github')wrap.append(element('small','GitHub quản trị dự phòng'));
  else if(user.id===session.user.id)wrap.append(element('small','Tài khoản của bạn'));
  else{
   const edit=element('button','Chỉnh quyền / khoá','secondary');edit.type='button';edit.addEventListener('click',()=>{const f=$('#edit-form');f.elements.id.value=user.id;f.elements.name.value=user.name;f.elements.role.value=user.role;f.elements.disabled.checked=user.disabled;$('#edit-error').hidden=true;$('#edit-dialog').showModal();});
   const reset=element('button','Đặt lại mật khẩu','secondary');reset.type='button';reset.addEventListener('click',()=>{$('#reset-form').reset();$('#reset-form').elements.id.value=user.id;$('#reset-name').textContent=user.name+' · '+user.username;$('#reset-error').hidden=true;$('#reset-dialog').showModal();});wrap.append(edit,reset);
  }
  actions.append(wrap);row.append(actions);$('#users').append(row);
 }
}
async function refreshUsers(){users=(await api('users')).users;renderUsers();}
async function checkConnection(){
 const status=$('#connection-status');status.textContent='Đang kiểm tra kết nối GitHub…';
 try{await api('connection');status.textContent='Đã kiểm tra: kết nối GitHub hoạt động và có quyền cập nhật nội dung.';}
 catch(problem){status.textContent=problem.message;}
}
async function boot(){
 if(!accountsEnabled){$('#identity').textContent='Quản lý tài khoản bằng mật khẩu đang tạm tắt.';$('#signin').hidden=false;$('#signin h2').textContent='Đăng nhập bằng GitHub';$('#signin p').textContent='Tiếp tục quản lý bài viết và cấu hình website bằng tài khoản GitHub đã được cấp quyền.';$('#signin a[href="/admin/login.html"]').hidden=true;$('#signin a[href="/auth?mode=accounts"]').href='/admin/?github=1';return;}
 try{session=await getSession();}catch(problem){$('#identity').textContent='Đăng nhập để quản lý tài khoản.';$('#signin').hidden=false;if(problem.status!==401)error(problem);return;}
 $('#identity').textContent=session.user.name+' · '+(session.user.role==='admin'?'Quản trị viên':'Biên tập viên');$('#logout').hidden=false;
 $('#password-area').hidden=session.user.provider!=='password';
 if(session.user.mustChangePassword){$('#page-title').textContent='Đổi mật khẩu lần đầu';message.className='notice';message.textContent='Hãy đặt mật khẩu riêng để bắt đầu sử dụng tài khoản.';message.hidden=false;return;}
 if(session.user.role==='admin'){$('#admin-area').hidden=false;await checkConnection();try{await refreshUsers();}catch(problem){error(problem);}}
 else $('#page-title').textContent='Tài khoản của bạn';
}
$('#logout').addEventListener('click',()=>logout());$('#search').addEventListener('input',renderUsers);
document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>{const dialog=button.closest('dialog');dialog.querySelector('form').reset();dialog.close();}));
async function submit(form,action,onSuccess,errorBox){const button=form.querySelector('[type=submit]');button.disabled=true;try{await action();await onSuccess();}catch(problem){if(errorBox)showError(errorBox,problem);else error(problem);}finally{button.disabled=false;}}
$('#create-form').addEventListener('submit',event=>{event.preventDefault();const f=event.currentTarget;submit(f,()=>registerPassword('create',{name:f.elements.name.value,username:f.elements.username.value,role:f.elements.role.value},f.elements.password.value),async()=>{f.reset();await refreshUsers();notify('Đã tạo tài khoản. Người dùng cần đổi mật khẩu tạm khi đăng nhập lần đầu.');});});
$('#edit-form').addEventListener('submit',event=>{event.preventDefault();const f=event.currentTarget;submit(f,()=>api('users/'+encodeURIComponent(f.elements.id.value),{method:'PATCH',body:{name:f.elements.name.value,role:f.elements.role.value,disabled:f.elements.disabled.checked}}),async()=>{$('#edit-dialog').close();await refreshUsers();notify('Đã cập nhật quyền và thu hồi các phiên đăng nhập cũ.');},$('#edit-error'));});
$('#reset-form').addEventListener('submit',event=>{event.preventDefault();const f=event.currentTarget;submit(f,()=>registerPassword('reset',{id:f.elements.id.value},f.elements.password.value),async()=>{f.reset();$('#reset-dialog').close();await refreshUsers();notify('Đã đặt lại mật khẩu. Người dùng phải đăng nhập lại.');},$('#reset-error'));});
$('#password-form').addEventListener('submit',event=>{event.preventDefault();const f=event.currentTarget;if(f.elements.password.value!==f.elements.confirmPassword.value){error(new Error('Hai mật khẩu mới chưa trùng nhau.'));return;}submit(f,async()=>{session=rememberSession(await changePassword(session.user.username,f.elements.currentPassword.value,f.elements.password.value));},async()=>{f.reset();location.assign('/admin/');});});
boot();
