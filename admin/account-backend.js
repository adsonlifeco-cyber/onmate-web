import {api,logout} from './account-api.js';
import {showConnectionRecovery} from './connection-recovery.js';

function mediaFile(file){const raw=atob(file.content),bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));const ext=file.name.split('.').at(-1).toLowerCase(),type={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',gif:'image/gif',avif:'image/avif'}[ext]||'application/octet-stream';const blob=new File([bytes],file.name,{type});const url=URL.createObjectURL(blob);return {id:file.id,path:file.path,name:file.name,file:blob,size:blob.size,url,displayURL:url};}
export function registerAccountBackend(session){
 const user={login:session.user.username,name:session.user.name,email:'',role:session.user.role,avatar_url:'/onmate-favicon.svg'};
 class OnmateBackend {
  constructor(config){this.mediaFolder=config.media_folder;this.branch='main';this.versions={};}
  isGitBackend(){return false;}
  status(){return Promise.resolve({auth:{status:true},api:{status:true,statusPage:''}});}
  authComponent(){return createClass({componentDidMount(){this.props.onLogin({});},render(){return h('p',{},'Đang mở tài khoản…');}});}
  authenticate(){return Promise.resolve(user);}
  restoreUser(){return Promise.resolve(user);}
  getToken(){return Promise.resolve('');}
  logout(){return logout();}
  remember(result){if(Array.isArray(result))result.forEach(value=>this.remember(value));else if(result?.file?.path)this.versions[result.file.path]=result.file.id;else if(result?.path&&result.id)this.versions[result.path]=result.id;return result;}
  async request(action,params={}){
   const writes=['persistEntry','persistMedia','deleteFiles'];
   const payload={branch:'main',action,params:{branch:'main',...params,...(writes.includes(action)?{expectedVersions:{...this.versions}}:{})}};
   try{return this.remember(await api('content',{method:'POST',body:payload,csrf:session.csrf}));}catch(error){if(error.status===401)location.assign('/admin/login.html');if(error.status===428)location.assign('/admin/accounts.html');if(error.code==='GITHUB_RECONNECT_REQUIRED')showConnectionRecovery(session);throw error;}
  }
  entriesByFolder(folder,extension,depth){return this.request('entriesByFolder',{folder,extension,depth});}
  entriesByFiles(files){return this.request('entriesByFiles',{files});}
  getEntry(path){return this.request('getEntry',{path});}
  async persistEntry(entry,options){const assets=await Promise.all(entry.assets.map(async asset=>({path:asset.path,content:await asset.toBase64(),encoding:'base64'})));const result=await this.request('persistEntry',{dataFiles:entry.dataFiles,assets,options});await Promise.all(entry.dataFiles.map(file=>this.getEntry(file.path)));return result;}
  async getMedia(mediaFolder=this.mediaFolder){return this.request('getMedia',{mediaFolder});}
  async getMediaFile(path){return mediaFile(await this.request('getMediaFile',{path}));}
  async persistMedia(asset,options){return mediaFile(await this.request('persistMedia',{asset:{path:asset.path,content:await asset.toBase64(),encoding:'base64'},options}));}
  deleteFiles(paths,commitMessage){return this.request('deleteFiles',{paths,options:{commitMessage}});}
  getDeployPreview(){return Promise.resolve(null);}
  unpublishedEntries(){return Promise.resolve([]);}
  getNotes(){return Promise.resolve([]);}
  getPRMetadata(){return Promise.resolve(null);}
 }
 CMS.registerBackend('onmate',OnmateBackend);
 // Only public profile data is cached; credentials stay in the HttpOnly session cookie.
 localStorage.setItem('decap-cms-user',JSON.stringify({...user,backendName:'onmate'}));
}
