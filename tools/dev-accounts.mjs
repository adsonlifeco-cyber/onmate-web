import fs from 'node:fs';
import path from 'node:path';
import {randomBytes} from 'node:crypto';
import {spawnSync} from 'node:child_process';
const root=path.resolve(import.meta.dirname,'..');
const file=path.join(root,'.dev.vars');
if(!fs.existsSync(file))fs.writeFileSync(file,`CMS_AUTH_SECRET=${randomBytes(48).toString('base64url')}\nCMS_PUBLIC_ORIGIN=http://127.0.0.1:8788\nCMS_LOCAL_DEV=1\n`,{flag:'wx'});
const wrangler=path.join(root,'node_modules/wrangler/bin/wrangler.js');
if(process.argv.includes('--migrate')){
 const result=spawnSync(process.execPath,[wrangler,'d1','execute','onmate-cms-auth','--local','--file','migrations/0001_cms_accounts.sql'],{cwd:root,stdio:'inherit'});process.exit(result.status??1);
}
const result=spawnSync(process.execPath,[wrangler,'pages','dev','build','--port','8788'],{cwd:root,stdio:'inherit'});process.exit(result.status??1);
