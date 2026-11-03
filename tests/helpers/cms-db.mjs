import {DatabaseSync} from 'node:sqlite';
import fs from 'node:fs';
export function database(){
 const db=new DatabaseSync(':memory:');
 const migrations=new URL('../../migrations/',import.meta.url);
 for(const file of fs.readdirSync(migrations).filter(f=>f.endsWith('.sql')).sort())db.exec(fs.readFileSync(new URL(file,migrations),'utf8'));
 const prepare=sql=>({bind(...values){return bound(sql,values);},...bound(sql,[])});
 const bound=(sql,values)=>({first:async()=>db.prepare(sql).get(...values)||null,all:async()=>({results:db.prepare(sql).all(...values)}),run:async()=>({success:true,meta:db.prepare(sql).run(...values)})});
 return {prepare,async batch(statements){db.exec('BEGIN');try{const output=[];for(const statement of statements)output.push(await statement.run());db.exec('COMMIT');return output;}catch(error){db.exec('ROLLBACK');throw error;}},close:()=>db.close()};
}
