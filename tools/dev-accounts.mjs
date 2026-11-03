import fs from 'node:fs';
import path from 'node:path';
import {randomBytes} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {parseEnv} from 'node:util';
import {server,ready} from '@serenity-kit/opaque';
const root=path.resolve(import.meta.dirname,'..');
const file=path.join(root,'.dev.vars');
if(!fs.existsSync(file))fs.writeFileSync(file,`CMS_AUTH_SECRET=${randomBytes(48).toString('base64url')}\nCMS_PUBLIC_ORIGIN=http://127.0.0.1:8788\nCMS_LOCAL_DEV=1\n`,{flag:'wx'});
await ready;
const variables=parseEnv(fs.readFileSync(file,'utf8'));
if(!variables.CMS_OPAQUE_SETUP){variables.CMS_OPAQUE_SETUP=server.createSetup();fs.appendFileSync(file,'\nCMS_OPAQUE_SETUP='+variables.CMS_OPAQUE_SETUP+'\n');}
if(variables.CMS_ACCOUNTS_ENABLED!=='1')fs.appendFileSync(file,'\nCMS_ACCOUNTS_ENABLED=1\n');
const wrangler=path.join(root,'node_modules/wrangler/bin/wrangler.js');
if(process.argv.includes('--migrate')){
 for(const migration of fs.readdirSync(path.join(root,'migrations')).filter(f=>f.endsWith('.sql')).sort()){
  const result=spawnSync(process.execPath,[wrangler,'d1','execute','onmate-cms-auth','--local','--file','migrations/'+migration],{cwd:root,stdio:'inherit'});if(result.status!==0)process.exit(result.status??1);
 }process.exit(0);
}
fs.writeFileSync(path.join(root,'build/admin/features.js'),'export const accountsEnabled=true;\nexport const opaqueServerPublicKey='+JSON.stringify(server.getPublicKey(variables.CMS_OPAQUE_SETUP))+';\n');
const result=spawnSync(process.execPath,[wrangler,'pages','dev','build','--port','8788'],{cwd:root,stdio:'inherit'});process.exit(result.status??1);
