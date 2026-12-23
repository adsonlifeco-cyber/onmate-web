import {spawn,spawnSync} from 'node:child_process';import path from 'node:path';import fs from 'node:fs';
const root=path.resolve(import.meta.dirname,'..');
let building=false,pending=false;
function build(){if(building){pending=true;return;}building=true;const p=spawn(process.execPath,['tools/build.mjs','--local','--drafts'],{cwd:root,stdio:'inherit'});p.on('exit',()=>{building=false;if(pending){pending=false;build();}});}
const initial=spawnSync(process.execPath,['tools/build.mjs','--local','--drafts'],{cwd:root,stdio:'inherit'});if(initial.status)process.exit(initial.status);
const preview=spawn(process.execPath,['tools/serve.mjs'],{cwd:root,stdio:'inherit'});
const proxy=spawn(process.execPath,['node_modules/decap-server/dist/index.js'],{cwd:root,stdio:'inherit',env:{...process.env,PORT:'8081'}});
let debounce;
for (const folder of ['content','site','scripts','admin','studio','tools','phân sửa rust/src','phân sửa rust/templates','phân sửa rust/Cargo.toml','phân sửa rust/Cargo.lock']) {
  fs.watch(path.join(root,folder),{recursive:fs.statSync(path.join(root,folder)).isDirectory()},()=>{
    clearTimeout(debounce);
    debounce=setTimeout(build,400);
  });
}
console.log('CMS local: http://127.0.0.1:4187/admin/ — chỉ sửa nội dung trên máy.');
const close=()=>{preview.kill();proxy.kill();process.exit(0);};process.on('SIGINT',close);process.on('SIGTERM',close);
