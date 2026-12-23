import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

// Preserve upstream cryptography byte-for-byte; Workers requires WASM to be
// imported as a deployment module instead of compiled from base64 at runtime.
export function prepareOpaque(root,directory,browserDirectory){
 const upstream=fs.readFileSync(path.join(root,'node_modules/@serenity-kit/opaque/esm/index.js'),'utf8');
 const loader=/function wasmData\(imports\)\{return _loadWasmModule\(0, null, '([A-Za-z0-9+/=]+)'\)\}/;
 const match=upstream.match(loader);if(!match)throw new Error('Unsupported OPAQUE package loader');
 fs.writeFileSync(path.join(directory,'opaque.wasm'),Buffer.from(match[1],'base64'));
 fs.writeFileSync(path.join(directory,'opaque.js'),"import compiledWasm from './opaque.wasm';\n"+upstream.replace(loader,'function wasmData(){return compiledWasm;}'));
 fs.writeFileSync(path.join(browserDirectory,'opaque-client.js'),upstream);
 fs.copyFileSync(path.join(root,'node_modules/@serenity-kit/opaque/LICENSE'),path.join(browserDirectory,'opaque-LICENSE.txt'));
}

// Pages' hosted compiler can lag behind the project's Wrangler. Keep the
// compiled application in a separate module so Pages does not polyfill it again.
export function buildFunctions(root,output){
 const config=JSON.parse(fs.readFileSync(path.join(root,'wrangler.jsonc'),'utf8'));
 const directory=path.join(output,'_worker.js');
 const result=spawnSync(process.execPath,[path.join(root,'node_modules/wrangler/bin/wrangler.js'),'pages','functions','build','--outdir',directory,'--external','@serenity-kit/opaque','--compatibility-date',config.compatibility_date,'--compatibility-flags',...config.compatibility_flags],{cwd:root,stdio:'inherit'});
 if(result.status!==0)throw new Error('Pages Functions compilation failed');
 const entry=path.join(directory,'index.js'),compiled=fs.readFileSync(entry,'utf8');
 if(!/from ["']node:crypto["']/.test(compiled)||/unenv[^\n]*crypto|scrypt-async/.test(compiled))throw new Error('The CMS must use native node:crypto');
 if(!compiled.includes('from "@serenity-kit/opaque"'))throw new Error('OPAQUE must remain an external module');
 fs.writeFileSync(path.join(directory,'cms.js'),compiled.replaceAll('from "@serenity-kit/opaque"','from "./opaque.js"'));
 prepareOpaque(root,directory,path.join(output,'admin'));
 fs.writeFileSync(entry,"export {default} from './cms.js';\n");
}

if (process.argv[2] === '--compile' && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  buildFunctions(path.resolve(import.meta.dirname,'..'), process.env.ONMATE_OUTPUT_DIR);
}
