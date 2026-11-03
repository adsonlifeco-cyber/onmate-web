// Presentation-only enhancement. Every original byte of content remains recoverable.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const root=process.env.ONMATE_OUTPUT_DIR || path.resolve(import.meta.dirname,'..','site');
const hash=text=>crypto.createHash('sha256').update(text).digest('hex').slice(0,12);
const marker=/<!-- ONMATE INNER SKIN -->[\s\S]*?<!-- \/ONMATE INNER SKIN -->/g;
export const eligible=route=>route!=='/'&&!route.startsWith('/ve-pow/')&&!route.startsWith('/__');
export function stripInnerSkin(html){return html.replace(marker,'').replace(/<html data-om-inner(?: data-om-tone="[^"]*")?/,'<html').replace(/(<body\b[^>]*class=")([^"]*) om-inner(" data-om-family="[^"]*")/,(_,a,b)=>a+b+'"');}
function family(route){if(route==='/hanh-trinh/')return'journey';if(route.startsWith('/chinh-sach/'))return'policy';if(route.startsWith('/blog/'))return route==='/blog/'?'journal':'article';if(route.startsWith('/dich-vu/'))return'service';return({'/gioi-thieu/':'about','/du-an/':'projects','/phan-mem/':'software','/lien-he/':'contact'})[route]||'page';}
const generated=new Set();
export function styleInnerPage(input,route){
 if(!route.startsWith('/'))route='/'+route;
 if(!route.endsWith('/'))route+='/';
 if(!eligible(route))return input;
 const html=stripInnerSkin(input);
 const sheets=[...html.matchAll(/<link\b[^>]*href="([^"?]+\.css)(?:\?[^\"]*)?"[^>]*>/g)].map(m=>m[1]).filter(x=>!x.startsWith('/themes/')&&!x.startsWith('/orbital-interiors/')&&x!=='/onmate-interiors.css');
 const id=hash(sheets.join('|')),url='/orbital-interiors/'+id+'.css';
 if(!generated.has(id)){
  const prefix=':root:root[data-om-inner]';
  const css=sheets.map(file=>{const src=path.join(root,'themes/ocean',file);return fs.existsSync(src)?'/* '+file+' */\n'+fs.readFileSync(src,'utf8').replaceAll(':where(html[data-theme=ocean])',prefix).replaceAll('html[data-theme=ocean]',prefix):'';}).join('\n');
  const fixes=fs.readFileSync(path.join(root,'themes/ocean/_fix.css'),'utf8').replaceAll('html[data-theme=ocean]',prefix);
  fs.mkdirSync(path.join(root,'orbital-interiors'),{recursive:true});
  fs.writeFileSync(path.join(root,url),css+'\n'+fixes);
  // Match the baseline bundle's specificity, retaining the selected theme condition.
  // Each twin follows its baseline link, so the chosen palette wins the cascade.
  for(const theme of ['ice','aurora','ocean']){
   const themedPrefix=prefix+`:where([data-theme=${theme}])`;
   const scope=source=>source.replaceAll(`:where(html[data-theme=${theme}])`,themedPrefix).replaceAll(`html[data-theme=${theme}]`,themedPrefix);
   const themed=sheets.map(file=>{const src=path.join(root,'themes',theme,file);return fs.existsSync(src)?scope(fs.readFileSync(src,'utf8')):'';}).join('\n');
   const fixes=scope(fs.readFileSync(path.join(root,'themes',theme,'_fix.css'),'utf8'));
   const dir=path.join(root,'themes',theme,'orbital-interiors');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,id+'.css'),themed+'\n'+fixes);
  }
  generated.add(id);
 }
 const directory=route==='/dich-vu/'?'<link rel="stylesheet" href="/services-showroom.css?v=1"><script type="module" src="/services-showroom.js?v=1"></script>':'';
 const links=`<!-- ONMATE INNER SKIN --><link rel="stylesheet" href="${url}?v=3"><link rel="stylesheet" href="/onmate-interiors.css?v=3"><link rel="stylesheet" href="/onmate-depth.css?v=6"><script type="module" src="/onmate-interiors.js?v=1"></script>${directory}<!-- /ONMATE INNER SKIN -->`;
 return html.replace('<html','<html data-om-inner').replace('</head>',links+'</head>').replace(/(<body\b[^>]*class=")([^"]*)(")/,`$1$2 om-inner$3 data-om-family="${family(route)}"`);
}
