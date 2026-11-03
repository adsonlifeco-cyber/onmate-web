import fs from 'node:fs';
import path from 'node:path';
import {marked} from 'marked';
import sanitizeHtml from 'sanitize-html';
import {decodeHTML} from 'entities';
export const projectRoot=path.resolve(import.meta.dirname,'..');
export const slugPattern=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const safeImage=src=>{try{const decoded=decodeURIComponent(src);return typeof src==='string'&&/^\/uploads\/[a-zA-Z0-9/_ .%-]+\.(png|jpe?g|webp|gif|avif)$/i.test(src)&&!decoded.includes('..')&&!decoded.includes('\\')&&!decoded.includes('\0');}catch{return false;}};
export function renderMarkdown(markdown){
 return sanitizeHtml(marked.parse(markdown,{gfm:true,breaks:false}),{
  allowedTags:['p','br','strong','em','del','blockquote','ul','ol','li','a','img','h3','h4','pre','code','hr','table','thead','tbody','tr','th','td'],
  allowedAttributes:{a:['href','title','rel'],img:['src','alt','title','loading'],code:['class']},
  allowedSchemes:['https','http','mailto'],allowProtocolRelative:false,
  transformTags:{a:(tag,attrs)=>({tagName:tag,attribs:{...attrs,rel:'noopener noreferrer'}}),img:(tag,attrs)=>({tagName:tag,attribs:{...attrs,loading:'lazy'}})},
  exclusiveFilter:frame=>frame.tag==='img'&&!safeImage(frame.attribs.src)
 }).trim();
}
export function splitBody(body){
 const sections=[];let current=null;
 for(const token of marked.lexer(body)){
  if(token.type==='heading'&&token.depth===2){
   current={heading:decodeHTML(sanitizeHtml(marked.parseInline(token.text),{allowedTags:[],allowedAttributes:{}})),raw:''};sections.push(current);
  }else{if(!current){if(token.type==='space')continue;current={heading:'Nội dung',raw:''};sections.push(current);}current.raw+=token.raw;}
 }
 return sections.map(s=>({...s,html:renderMarkdown(s.raw)}));
}
function readFolder(folder){return fs.readdirSync(folder).filter(n=>n.endsWith('.json')).sort().map(name=>({slug:name.slice(0,-5),data:JSON.parse(fs.readFileSync(path.join(folder,name),'utf8'))}));}
const requireText=(v,name)=>{if(typeof v!=='string'||!v.trim())throw new Error(`Thiếu ${name}`);return v.trim();};
export function loadContent(root=projectRoot,{includeDrafts=false}={}){
 const categories=readFolder(path.join(root,'content/categories')).map(({slug,data})=>{
  if(!slugPattern.test(slug))throw new Error(`Slug chuyên mục không hợp lệ: ${slug}`);
  return {id:slug,...data,title:requireText(data.title,`tên chuyên mục ${slug}`)};
 });
 const categoryMap=new Map(categories.map(c=>[c.id,c]));
 const all=readFolder(path.join(root,'content/posts')).map(({slug,data})=>{
  if(!slugPattern.test(slug))throw new Error(`Slug bài viết không hợp lệ: ${slug}`);
  const category=categoryMap.get(data.categoryId);if(!category)throw new Error(`Chuyên mục không tồn tại: ${slug} / ${data.categoryId}`);
  const title=requireText(data.title,`tiêu đề ${slug}`),excerpt=requireText(data.excerpt,`tóm tắt ${slug}`),body=requireText(data.body,`nội dung ${slug}`);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(data.date)||Number.isNaN(Date.parse(data.date))||new Date(data.date).toISOString().slice(0,10)!==data.date)throw new Error(`Ngày không hợp lệ: ${slug}`);
  if(data.draft!==undefined&&typeof data.draft!=='boolean')throw new Error(`draft phải là boolean: ${slug}`);
  if(data.image&&!safeImage(data.image))throw new Error(`Ảnh phải nằm trong /uploads/ và có định dạng ảnh hỗ trợ: ${slug}`);
  if(data.image&&!fs.existsSync(path.join(root,'site',decodeURIComponent(data.image))))throw new Error(`Thiếu ảnh: ${data.image}`);
  const service=data.service||category.service||'/dich-vu/';
  if(service.startsWith('//')||(!/^\/[a-z0-9/-]*\/$/.test(service)&&service!=='/'))throw new Error(`Liên kết dịch vụ không hợp lệ: ${slug}`);
  const renderedSections=splitBody(body);if(!renderedSections.length)throw new Error(`Bài viết trống: ${slug}`);
  return {...data,slug,title,excerpt,body,category:category.title,service,serviceName:data.serviceName||category.serviceName||'dịch vụ',cover:data.cover||'content',coverAlt:data.coverAlt||title,renderedSections,sections:renderedSections.map(s=>[s.heading,sanitizeHtml(s.html,{allowedTags:[],allowedAttributes:{}})])};
 });
 const articles=all.filter(a=>includeDrafts||!a.draft).sort((a,b)=>b.date.localeCompare(a.date)||a.slug.localeCompare(b.slug));
 return {articles,all,categories};
}
