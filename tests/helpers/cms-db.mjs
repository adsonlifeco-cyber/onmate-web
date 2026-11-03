import {DatabaseSync} from 'node:sqlite';
import fs from 'node:fs';
export function database(){
 const db=new DatabaseSync(':memory:');db.exec(fs.readFileSync(new URL('../../migrations/0001_cms_accounts.sql',import.meta.url),'utf8'));
 const prepare=sql=>({bind(...values){return bound(sql,values);},...bound(sql,[])});
 const bound=(sql,values)=>({first:async()=>db.prepare(sql).get(...values)||null,all:async()=>({results:db.prepare(sql).all(...values)}),run:async()=>({success:true,meta:db.prepare(sql).run(...values)})});
 return {prepare,async batch(statements){db.exec('BEGIN');try{const output=[];for(const statement of statements)output.push(await statement.run());db.exec('COMMIT');return output;}catch(error){db.exec('ROLLBACK');throw error;}},close:()=>db.close()};
}
