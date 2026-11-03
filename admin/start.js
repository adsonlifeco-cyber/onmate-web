import {api,getSession,logout} from './account-api.js';
import {registerAccountBackend} from './account-backend.js';
import {accountsEnabled} from './features.js';

function dock(session){
 const bar=document.createElement('nav');bar.className='cms-account-dock';bar.setAttribute('aria-label','Tài khoản quản trị');
 if(session){const profile=document.createElement('span');profile.textContent=session.user.name+' · '+(session.user.role==='admin'?'Quản trị':'Biên tập');bar.append(profile);}
 const accounts=document.createElement('a');accounts.href='/admin/accounts.html';accounts.textContent=session?.user.role==='editor'?'Tài khoản của tôi':'Quản lý tài khoản';bar.append(accounts);
 if(session){const button=document.createElement('button');button.type='button';button.textContent='Đăng xuất';button.addEventListener('click',()=>logout());bar.append(button);}
 else {const login=document.createElement('a');login.href='/admin/login.html';login.textContent='Đăng nhập bằng tài khoản';bar.append(login);}
 document.body.append(bar);
}
async function start(){
 const config=await fetch('/admin/config.yml',{cache:'no-store'}).then(response=>response.text());
 if(/\blocal_backend:/.test(config)&&['localhost','127.0.0.1'].includes(location.hostname)){CMS.init();return;}
 if(!accountsEnabled){
  try{if(JSON.parse(localStorage.getItem('decap-cms-user')||'null')?.backendName!=='github')localStorage.removeItem('decap-cms-user');}catch{}
  CMS.init();return;
 }
 if(new URL(location.href).searchParams.get('github')==='1'){
  try{const existing=await getSession({bridge:false});await api('logout',{method:'POST',body:{},csrf:existing.csrf});}catch{}
  try{if(JSON.parse(localStorage.getItem('decap-cms-user')||'null')?.backendName!=='github')localStorage.removeItem('decap-cms-user');}catch{}
  CMS.init();dock(null);return;
 }
 let session;try{session=await getSession();}catch(error){if(error.status===401){location.replace('/admin/login.html');return;}throw error;}
 if(session.user.mustChangePassword){location.replace('/admin/accounts.html');return;}
 let cached;try{cached=JSON.parse(localStorage.getItem('decap-cms-user')||'null');}catch{}
 if(session.user.provider==='github'&&cached?.backendName==='github'){CMS.init();dock(session);return;}
 const accountConfig=await api('config');registerAccountBackend(session);CMS.init({config:accountConfig});dock(session);
}
start().catch(error=>{const box=document.createElement('div');box.style.cssText='max-width:620px;margin:90px auto;padding:30px;font:16px/1.6 system-ui;background:white;border-radius:14px';const text=document.createElement('p');text.textContent=error.message;const retry=document.createElement('a');retry.href='/admin/login.html';retry.textContent='Về trang đăng nhập';const github=document.createElement('a');github.href='/admin/?github=1';github.textContent='Tiếp tục bằng GitHub';github.style.marginLeft='24px';box.append(text,retry,github);document.body.append(box);});
