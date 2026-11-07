import {CmsError,unseal,audit,requireAdmin,rateLimit} from './accounts.js';
import {Buffer} from 'node:buffer';

const postPath=/^content\/posts\/[a-z0-9]+(?:-[a-z0-9]+)*\.json$/;
const categoryPath=/^content\/categories\/[a-z0-9]+(?:-[a-z0-9]+)*\.json$/;
const mediaPath=/^site\/uploads\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_ .-]+\.(?:png|jpe?g|webp|gif|avif)$/i;
const settingsPath='content/settings/tracking.json';
const maxImage=8*1024*1024;
const reconnectError=()=>new CmsError('Kết nối GitHub không còn dùng được. Quản trị viên cần kết nối lại GitHub để tải và lưu nội dung.',503,'GITHUB_RECONNECT_REQUIRED');
export function checkPath(path,role,write=false){
 if(typeof path!=='string'||path.length>240||path.includes('..')||path.includes('\\')||path.includes('%'))throw new CmsError('Đường dẫn không được phép.',403);
 if(postPath.test(path)||mediaPath.test(path))return;
 if(categoryPath.test(path)&&(!write||role==='admin'))return;
 if(path===settingsPath&&role==='admin')return;
 throw new CmsError('Bạn không có quyền truy cập nội dung này.',403);
}
export function validateImage(asset){
 if(asset.encoding!=='base64'||typeof asset.content!=='string'||asset.content.length>Math.ceil(maxImage/3)*4||!/^[A-Za-z0-9+/]*={0,2}$/.test(asset.content)||asset.content.length%4!==0)throw new CmsError('Ảnh không hợp lệ hoặc vượt quá 8 MB.');
 const bytes=Buffer.from(asset.content,'base64');
 const ext=asset.path.split('.').at(-1).toLowerCase();
 const valid=ext==='png'?bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])):
 ['jpg','jpeg'].includes(ext)?bytes[0]===255&&bytes[1]===216&&bytes[2]===255:
 ext==='gif'?/^GIF8[79]a$/.test(bytes.subarray(0,6).toString()):
 ext==='webp'?bytes.subarray(0,4).toString()==='RIFF'&&bytes.subarray(8,12).toString()==='WEBP':
 ext==='avif'?bytes.subarray(4,8).toString()==='ftyp'&&/avif|avis/.test(bytes.subarray(8,32).toString()):false;
 if(!valid||!bytes.length||bytes.length>maxImage)throw new CmsError('Tập tin phải là ảnh PNG, JPG, WebP, GIF hoặc AVIF hợp lệ, tối đa 8 MB.');
 return bytes;
}
const text=(value,label,max)=>{if(typeof value!=='string'||!value.trim()||value.length>max)throw new CmsError(label+' chưa hợp lệ.');};
const service=value=>{if(value&&(!/^\/[a-z0-9/-]*\/$/.test(value)&&value!=='/'))throw new CmsError('Liên kết dịch vụ cần là đường dẫn trong website.');};
export function validateData(path,raw,categories,knownImages){
 if(typeof raw!=='string'||Buffer.byteLength(raw)>400*1024)throw new CmsError('Nội dung quá lớn hoặc không hợp lệ.');
 let value;try{value=JSON.parse(raw);}catch{throw new CmsError('Dữ liệu phải là JSON hợp lệ.');}
 if(!value||Array.isArray(value)||typeof value!=='object')throw new CmsError('Dữ liệu không hợp lệ.');
 if(postPath.test(path)){
  text(value.title,'Tiêu đề',300);text(value.excerpt,'Tóm tắt',3000);text(value.body,'Nội dung',300000);
  if(!categories.has(value.categoryId))throw new CmsError('Chuyên mục không tồn tại.');
  if(typeof value.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value.date)||!Number.isFinite(Date.parse(value.date))||new Date(value.date).toISOString().slice(0,10)!==value.date)throw new CmsError('Ngày đăng không hợp lệ.');
  if(value.draft!==undefined&&typeof value.draft!=='boolean')throw new CmsError('Trạng thái tạm ẩn không hợp lệ.');
  service(value.service);
  if(value.image){if(typeof value.image!=='string'||!value.image.startsWith('/uploads/'))throw new CmsError('Ảnh cần được tải lên thư viện.');const file='site'+value.image;checkPath(file,'editor');if(!knownImages.has(file))throw new CmsError('Không tìm thấy ảnh đã chọn.');}
 }else if(categoryPath.test(path)){text(value.title,'Tên chuyên mục',200);service(value.service);}
 else if(path===settingsPath){if(typeof value.enabled!=='boolean')throw new CmsError('Trạng thái theo dõi không hợp lệ.');for(const field of ['head','bodyStart','footer']){if(value[field]!=null&&(typeof value[field]!=='string'||Buffer.byteLength(value[field])>64*1024))throw new CmsError('Mỗi đoạn mã theo dõi tối đa 64 KiB.');}}
 return value;
}
export class GitStore {
 constructor(env,fetcher=fetch){this.env=env;this.fetcher=(...args)=>fetcher(...args);this.cache=new Map();}
 async token(){
  if(this.accessToken)return this.accessToken;
  const row=await this.env.CMS_DB.prepare("SELECT encrypted_value FROM cms_integrations WHERE name='github'").first();
  if(!row)throw reconnectError();
  let data;try{data=await unseal(row.encrypted_value,this.env);}catch{throw reconnectError();}
  if(!data||typeof data.access_token!=='string'||!data.access_token||(data.expires_at&&data.expires_at<Date.now()/1000+60))throw reconnectError();
  return this.accessToken=data.access_token;
 }
 async api(path,{method='GET',body}={}){
  if(!/^[\w.-]+\/[\w.-]+$/.test(this.env.CMS_GITHUB_REPO||''))throw new CmsError('Kho nội dung chưa được cấu hình.',503);
  const response=await this.fetcher('https://api.github.com/repos/'+this.env.CMS_GITHUB_REPO+path,{method,headers:{Authorization:'Bearer '+await this.token(),Accept:'application/vnd.github+json','Content-Type':'application/json','User-Agent':'ONMATE-CMS','X-GitHub-Api-Version':'2022-11-28'},body:body===undefined?undefined:JSON.stringify(body)});
  if(response.status===404){
   // GitHub also returns 404 when a private repository is no longer accessible.
   if(path&&!this.repositoryVerified)await this.connection();
   return null;
  }
  if(!response.ok){
   const detail=response.status===403?await response.json().catch(()=>null):null;
   if(response.status===429||(response.status===403&&(response.headers.get('x-ratelimit-remaining')==='0'||response.headers.has('retry-after')||/rate limit/i.test(String(detail?.message||'')))))throw new CmsError('GitHub đang giới hạn số yêu cầu. Vui lòng đợi ít phút rồi thử lại.',429,'GITHUB_RATE_LIMITED');
   if(response.status===401||response.status===403)throw reconnectError();
   if(response.status===409||response.status===422)throw new CmsError('Nội dung đã thay đổi ở phiên khác. Hãy tải lại bài trước khi lưu.',409);
   throw new CmsError('Không thể kết nối kho nội dung lúc này. Vui lòng thử lại sau.',502);
  }
  return response.status===204?{}:response.json();
 }
 async connection(){
  const repository=await this.api('');
  if(repository?.permissions?.push!==true)throw reconnectError();
  this.repositoryVerified=true;
  return {connected:true};
 }
 async file(path,ref='main'){
  const key=ref+':'+path;if(this.cache.has(key))return this.cache.get(key);
  const value=await this.api('/contents/'+path.split('/').map(encodeURIComponent).join('/')+'?ref='+encodeURIComponent(ref));
  this.cache.set(key,value);return value;
 }
 async read(path,ref='main'){
  const file=await this.file(path,ref);if(!file||file.type!=='file')throw new CmsError('Không tìm thấy nội dung.',404);
  let data=file;if(file.encoding!=='base64')data=await this.api('/git/blobs/'+file.sha);
  if(!data||data.encoding!=='base64')throw new CmsError('Không đọc được tập tin.',502);
  return {file,bytes:Buffer.from(data.content.replace(/\s/g,''),'base64')};
 }
 async entry(path){const {file,bytes}=await this.read(path);return {file:{path,id:file.sha,name:file.name},data:bytes.toString('utf8')};}
 async commit(changes,versions,actor,operation){
  if(this.env.CMS_LOCAL_DEV==='1')throw new CmsError('Bản kiểm thử tài khoản trên máy không công bố thay đổi lên website thật.',403);
  const ref=await this.api('/git/ref/heads/main');if(!ref)throw new CmsError('Không tìm thấy nhánh nội dung.',503);
  const parent=ref.object.sha,commit=await this.api('/git/commits/'+parent);
  for(const change of changes){const existing=await this.file(change.path,parent);const expected=versions?.[change.path]??null;if((existing?.sha??null)!==expected)throw new CmsError('Bài hoặc tập tin đã thay đổi ở phiên khác. Hãy tải lại trước khi lưu.',409);}
  const tree=[];
  for(const change of changes){if(change.remove){tree.push({path:change.path,mode:'100644',type:'blob',sha:null});continue;}
   const blob=await this.api('/git/blobs',{method:'POST',body:{content:change.content,encoding:change.encoding||'utf-8'}});tree.push({path:change.path,mode:'100644',type:'blob',sha:blob.sha});
  }
  const newTree=await this.api('/git/trees',{method:'POST',body:{base_tree:commit.tree.sha,tree}});
  const created=await this.api('/git/commits',{method:'POST',body:{message:`CMS ${operation} by ${actor.username}: ${changes.map(c=>c.path).join(', ')}`,tree:newTree.sha,parents:[parent]}});
  await this.api('/git/refs/heads/main',{method:'PATCH',body:{sha:created.sha,force:false}});
  this.cache.clear();return created.sha;
 }
}
const mediaInfo=(file)=>({id:file.sha,name:file.name,path:file.path,size:file.size,url:'/api/cms/media?path='+encodeURIComponent(file.path),displayURL:'/api/cms/media?path='+encodeURIComponent(file.path)});
export async function contentAction(env,session,payload,fetcher=fetch){
 const role=session.user.role,params=payload.params||{},action=payload.action;
 if((payload.branch&&payload.branch!=='main')||(params.branch&&params.branch!=='main'))throw new CmsError('Nhánh nội dung không được phép.',403);
 const git=new GitStore(env,fetcher);
 const allowedFolders=role==='admin'?['content/posts','content/categories']:['content/posts','content/categories'];
 if(action==='entriesByFolder'){
  if(!allowedFolders.includes(params.folder)||params.extension!=='json')throw new CmsError('Bộ sưu tập không được phép.',403);
  const files=await git.file(params.folder);if(!Array.isArray(files))return [];
  const entries=files.filter(f=>f.type==='file'&&f.name.endsWith('.json'));
  for(const file of entries)checkPath(file.path,role);
  return Promise.all(entries.map(file=>git.entry(file.path)));
 }
 if(action==='entriesByFiles'){
  if(!Array.isArray(params.files)||params.files.length>20)throw new CmsError('Danh sách tập tin không hợp lệ.');
  for(const file of params.files)checkPath(file.path,role);
  return Promise.all(params.files.map(file=>git.entry(file.path)));
 }
 if(action==='getEntry'){checkPath(params.path,role);return git.entry(params.path);}
 if(action==='getMedia'){
  if(params.mediaFolder!=='site/uploads')throw new CmsError('Thư viện không được phép.',403);
  const files=await git.file('site/uploads');return Array.isArray(files)?files.filter(f=>f.type==='file'&&mediaPath.test(f.path)).map(mediaInfo):[];
 }
 if(action==='getMediaFile'){checkPath(params.path,role);if(!mediaPath.test(params.path))throw new CmsError('Tập tin không phải ảnh.',403);const {file,bytes}=await git.read(params.path);return {id:file.sha,name:file.name,path:params.path,encoding:'base64',content:bytes.toString('base64')};}
 if(action==='getDeployPreview')return null;
 if(action==='unpublishedEntries')return [];
 if(action==='getNotes')return {notes:[]};
 if(action==='getPRMetadata')return {metadata:null};
 if(!['persistEntry','persistMedia','deleteFiles'].includes(action))throw new CmsError('Thao tác không được hỗ trợ.',403);
 await rateLimit(env,'content-write:'+session.user.id,60,900);
 const changes=[],versions=params.expectedVersions||{};
 if(action==='deleteFiles'){
  requireAdmin(session);if(!Array.isArray(params.paths)||!params.paths.length||params.paths.length>20)throw new CmsError('Danh sách xoá không hợp lệ.');
  for(const path of params.paths){checkPath(path,role,true);if(!postPath.test(path)&&!mediaPath.test(path))throw new CmsError('Không được xoá cấu hình hoặc chuyên mục tại đây.',403);changes.push({path,remove:true});}
 }else if(action==='persistMedia'){
  const asset=params.asset||{};checkPath(asset.path,role,true);if(!mediaPath.test(asset.path))throw new CmsError('Chỉ được tải ảnh vào thư viện.',403);validateImage(asset);changes.push({path:asset.path,content:asset.content,encoding:'base64'});
 }else{
  if(!Array.isArray(params.dataFiles)||params.dataFiles.length!==1||!Array.isArray(params.assets)||params.assets.length>12)throw new CmsError('Dữ liệu bài viết không hợp lệ.');
  for(const asset of params.assets){checkPath(asset.path,role,true);if(!mediaPath.test(asset.path))throw new CmsError('Chỉ được tải ảnh vào thư viện.',403);validateImage(asset);changes.push({path:asset.path,content:asset.content,encoding:'base64'});}
  const file=params.dataFiles[0];checkPath(file.path,role,true);
  if(mediaPath.test(file.path)||file.newPath&&file.newPath!==file.path)throw new CmsError('Không được đổi đường dẫn bài viết bằng thao tác này.',403);
  const categoryFiles=postPath.test(file.path)?await git.file('content/categories'):[];
  const categories=new Set((categoryFiles||[]).filter(f=>f.type==='file').map(f=>f.name.replace(/\.json$/,'')));
  let parsed;try{parsed=JSON.parse(file.raw);}catch{throw new CmsError('Dữ liệu bài viết không hợp lệ.');}
  const knownImages=new Set(changes.map(c=>c.path));
  if(parsed.image){const image='site'+parsed.image;checkPath(image,role);if(!knownImages.has(image)&&(await git.file(image))?.type==='file')knownImages.add(image);}
  validateData(file.path,file.raw,categories,knownImages);changes.push({path:file.path,content:file.raw});
 }
 if(new Set(changes.map(c=>c.path)).size!==changes.length)throw new CmsError('Đường dẫn tập tin bị trùng.');
 const commit=await git.commit(changes,versions,session.user,action);
 await audit(env,session.user.id,'content.'+action,changes.map(c=>c.path).join(','));
 if(action==='persistMedia'){const {file,bytes}=await git.read(params.asset.path);return {id:file.sha,name:file.name,path:file.path,encoding:'base64',content:bytes.toString('base64'),commit};}
 return {message:'Đã lưu nội dung. Website đang được cập nhật.',commit};
}
