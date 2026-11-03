import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';

// Pages' hosted compiler can lag behind the project's Wrangler. Keep the
// compiled application in a separate module so Pages does not polyfill it again.
export function buildFunctions(root,output){
 const config=JSON.parse(fs.readFileSync(path.join(root,'wrangler.jsonc'),'utf8'));
 const directory=path.join(output,'_worker.js');
 const result=spawnSync(process.execPath,[path.join(root,'node_modules/wrangler/bin/wrangler.js'),'pages','functions','build','--outdir',directory,'--compatibility-date',config.compatibility_date,'--compatibility-flags',...config.compatibility_flags],{cwd:root,stdio:'inherit'});
 if(result.status!==0)throw new Error('Pages Functions compilation failed');
 const entry=path.join(directory,'index.js'),compiled=fs.readFileSync(entry,'utf8');
 if(!/from ["']node:crypto["']/.test(compiled)||/unenv[^\n]*crypto|scrypt-async/.test(compiled))throw new Error('The CMS must use native node:crypto');
 fs.renameSync(entry,path.join(directory,'cms.js'));
 fs.writeFileSync(entry,"export {default} from './cms.js';\n");
}
