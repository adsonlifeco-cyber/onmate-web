import {showError} from './account-api.js';
import {accountsEnabled} from './features.js';
import {passwordLogin} from './password-client.js';
const form=document.querySelector('#login-form'),message=document.querySelector('#message');
if(!accountsEnabled){form.hidden=true;document.querySelector('.divider').hidden=true;document.querySelector('.muted').textContent='Website hiện sử dụng đăng nhập GitHub.';}
form.addEventListener('submit',async event=>{event.preventDefault();message.hidden=true;const button=form.querySelector('button');button.disabled=true;button.textContent='Đang đăng nhập…';try{const data=await passwordLogin(form.elements.username.value,form.elements.password.value);localStorage.removeItem('decap-cms-user');form.elements.password.value='';location.assign(data.user.mustChangePassword?'/admin/accounts.html':'/admin/');}catch(error){showError(message,error);button.disabled=false;button.textContent='Đăng nhập';}});
