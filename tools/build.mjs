import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {parse,stringify} from 'yaml';
import {projectRoot as root,loadContent} from './content.mjs';
import {checkSite} from './check.mjs';
import {loadTracking,trackingMode,injectTracking} from './tracking.mjs';
import {filterHomepagePosts} from './homepage-posts.mjs';
import {buildFunctions} from './build-functions.mjs';
import {preparePublicPage} from './seo.mjs';
const local=process.argv.includes('--local');
const mode=trackingMode({local,preview:process.argv.includes('--preview')});
const includeDrafts=process.argv.includes('--drafts')||process.env.CMS_INCLUDE_DRAFTS==='1';
const stage=path.join(root,'.build-staging'),out=path.join(root,'build'),previous=path.join(root,'.build-previous');
const safeRemove=p=>{const absolute=path.resolve(p);if(![stage,out,previous,path.join(stage,'blog')].includes(absolute))throw new Error('Unsafe build cleanup');fs.rmSync(absolute,{recursive:true,force:true});};
const walk=(dir,base=dir)=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{if(e.isSymbolicLink())throw new Error('Symlink in source: '+e.name);return e.isDirectory()?walk(path.join(dir,e.name),base):[path.relative(base,path.join(dir,e.name)).replaceAll('\\','/')];});
const digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const source=path.join(root,'site');
const sourceFiles=walk(source);
for(const file of sourceFiles)if(fs.lstatSync(path.join(source,file)).isSymbolicLink())throw new Error('Symlink in source');
const before=new Map(sourceFiles.map(file=>[file,digest(fs.readFileSync(path.join(source,file)))]));
loadContent(root,{includeDrafts}); // validate before touching output
const tracking=loadTracking(root);
safeRemove(stage);fs.cpSync(source,stage,{recursive:true});safeRemove(path.join(stage,'blog'));
for(const theme of ['ice','aurora','ocean'])fs.copyFileSync(path.join(source,'cms-content.css'),path.join(stage,'themes',theme,'cms-content.css'));
process.env.ONMATE_OUTPUT_DIR=stage;
process.env.CMS_INCLUDE_DRAFTS=includeDrafts?'1':'0';
const {articles}=await import('../scripts/pages/data-articles.mjs');
const homepage=path.join(stage,'index.html');
fs.writeFileSync(homepage,filterHomepagePosts(fs.readFileSync(homepage,'utf8'),articles));
const {blogIndexPage,articlePage}=await import('../scripts/pages/blog.mjs');
const {styleInnerPage}=await import('../scripts/onmate-inner-skin.mjs');
const routes=[['/blog/',blogIndexPage()],...articles.map((a,i)=>[`/blog/${a.slug}/`,articlePage(a,i)])];
for(const [route,html] of routes){
 const dest=path.join(stage,route,'index.html');fs.mkdirSync(path.dirname(dest),{recursive:true});
 const prepared=html.replace('</head>','<link rel="stylesheet" href="/cms-content.css?v=1"></head>');
 fs.writeFileSync(dest,styleInnerPage(prepared,route));
}
fs.cpSync(path.join(root,'admin'),path.join(stage,'admin'),{recursive:true});
const deploymentConfig=JSON.parse(fs.readFileSync(path.join(root,'wrangler.jsonc'),'utf8'));
fs.writeFileSync(path.join(stage,'admin/features.js'),'export const accountsEnabled='+String(deploymentConfig.vars.CMS_ACCOUNTS_ENABLED==='1')+';\nexport const opaqueServerPublicKey='+JSON.stringify(deploymentConfig.vars.CMS_OPAQUE_PUBLIC_KEY||'')+';\n');
const cmsDist=path.join(root,'node_modules/decap-cms/dist');
for(const file of fs.readdirSync(cmsDist).filter(f=>f.endsWith('.js')||f.endsWith('.css')||f.endsWith('.LICENSE.txt')))fs.copyFileSync(path.join(cmsDist,file),path.join(stage,'admin',file));
const config=parse(fs.readFileSync(path.join(root,'admin/config.yml'),'utf8'));
if(local){config.local_backend={url:'http://127.0.0.1:8081/api/v1'};config.publish_mode='simple';config.site_url='http://127.0.0.1:4187';config.display_url=config.site_url;}
fs.writeFileSync(path.join(stage,'admin/config.yml'),stringify(config));
// Parse YAML during the build so authenticated requests stay inexpensive.
fs.writeFileSync(path.join(stage,'admin/config.json'),JSON.stringify(config));
fs.writeFileSync(path.join(stage,'_routes.json'),JSON.stringify({version:1,include:['/auth','/auth/*','/admin','/admin/*','/api/cms','/api/cms/*'],exclude:[]},null,2));
fs.appendFileSync(path.join(stage,'_headers'),'\n/admin/*\n  X-Robots-Tag: noindex, nofollow\n  Cache-Control: no-store\n  Referrer-Policy: no-referrer\n');
const pages=walk(stage).filter(f=>f.endsWith('.html')&&f!=='404.html'&&!f.startsWith('admin/'));
const relatedByService = Map.groupBy(articles, article => article.service);
function preparePage(file, html) {
 const route = file === 'index.html' ? '/' : '/' + file.replace(/\/index\.html$/, '/');
 return preparePublicPage(html, route, relatedByService.get(route));
}
const urls=[];
for (const file of pages) {
 const dest=path.join(stage,file);
 const {html,sitemapUrl}=preparePage(file,fs.readFileSync(dest,'utf8'));
 fs.writeFileSync(dest,html);
 if (sitemapUrl) urls.push(sitemapUrl);
}
fs.writeFileSync(path.join(stage,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(url=>`<url><loc>${url}</loc></url>`).join('')+'</urlset>\n');
fs.writeFileSync(path.join(stage,'robots.txt'),'User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /auth\nSitemap: https://onmate.vn/sitemap.xml\n');
let trackingPages=0;
for(const file of walk(stage).filter(f=>f.endsWith('.html'))){
 const dest=path.join(stage,file),original=fs.readFileSync(dest,'utf8');
 const injected=injectTracking(original,tracking,{file,mode});
 if(injected!==original){fs.writeFileSync(dest,injected);trackingPages++;}
}
buildFunctions(root,stage);
const verification=checkSite(stage);
const changedSource=sourceFiles.filter(f=>digest(fs.readFileSync(path.join(source,f)))!==before.get(f));
if(changedSource.length)throw new Error('Build changed source: '+changedSource.join(','));
// Compare public pages to the allowed build transforms, including CMS-aware SEO.
const expectedHtml=file=>{
 let html=fs.readFileSync(path.join(source,file),'utf8');
 if(file==='index.html')html=filterHomepagePosts(html,articles);
 if(pages.includes(file))html=preparePage(file,html).html;
 return injectTracking(html,tracking,{file,mode});
};
const changedOutsideBlog=sourceFiles.filter(f=>f.endsWith('.html')&&!f.startsWith('blog/')&&fs.existsSync(path.join(stage,f))&&digest(fs.readFileSync(path.join(stage,f)))!==digest(expectedHtml(f)));
if(changedOutsideBlog.length)throw new Error('Unexpected changes outside Blog: '+changedOutsideBlog.join(','));
safeRemove(previous);if(fs.existsSync(out))fs.renameSync(out,previous);
try{fs.renameSync(stage,out);}catch(error){if(fs.existsSync(previous)&&!fs.existsSync(out))fs.renameSync(previous,out);throw error;}
fs.mkdirSync(path.join(root,'reports'),{recursive:true});
const report={builtAt:new Date().toISOString(),local,includeDrafts,articles:articles.length,contentPages:pages.length,tracking:{enabled:tracking.enabled,mode,pages:trackingPages},changedOutsideBlog,changedSource,...verification};
fs.writeFileSync(path.join(root,'reports/build.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
