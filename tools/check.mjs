import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
export function checkSite(root){
 const files=[];
 const walk=dir=>{for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,entry.name);if(entry.isSymbolicLink())throw new Error('Symlink: '+p);if(entry.isDirectory())walk(p);else files.push(path.relative(root,p).replaceAll('\\','/'));}};walk(root);
 const errors=[];if(!files.includes('index.html'))errors.push('Missing index.html');if(files.length>20000)errors.push('More than 20000 files');
 for(const file of files){if(fs.statSync(path.join(root,file)).size>25*1024*1024)errors.push('Oversized: '+file);if(/(^|\/)(\.git|\.env[^/]*|\.dev.vars[^/]*|node_modules|reports|content)(\/|$)/.test(file))errors.push('Private source in upload: '+file);}
 let checkedLinks=0;
 const exists=url=>{let pathname;try{pathname=decodeURIComponent(new URL(url,'https://onmate.vn').pathname);}catch{return false;}const resolved=path.resolve(root,'.'+pathname);if(resolved!==root&&!resolved.startsWith(root+path.sep))return false;return fs.existsSync(resolved)||fs.existsSync(resolved+'.html')||fs.existsSync(path.join(resolved,'index.html'));};
 for(const file of files.filter(f=>f.endsWith('.html'))){const text=fs.readFileSync(path.join(root,file),'utf8').replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi,'$1</script>');for(const match of text.matchAll(/(?:src|href)=["'](\/[^"'#?]*)(?:[?#][^"']*)?["']/g)){const url=match[1];if(url.startsWith('//')||url.startsWith('/auth'))continue;checkedLinks++;if(!exists(url))errors.push(file+' -> '+url);}}
 if(errors.length)throw new Error(errors.slice(0,40).join('\n'));
 return {files:files.length,bytes:files.reduce((n,f)=>n+fs.statSync(path.join(root,f)).size,0),checkedLinks,passed:true};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))console.log(JSON.stringify(checkSite(process.env.ONMATE_OUTPUT_DIR || path.resolve(import.meta.dirname,'../build')),null,2));
