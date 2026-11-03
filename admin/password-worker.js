import {client,ready} from './opaque-client.js';
const operations={startLogin:client.startLogin,finishLogin:client.finishLogin,startRegistration:client.startRegistration,finishRegistration:client.finishRegistration};
self.onmessage=async({data})=>{
 try{await ready;if(!Object.hasOwn(operations,data.operation))throw new Error('Unknown operation');const result=operations[data.operation](data.params);self.postMessage({id:data.id,result});}
 catch{self.postMessage({id:data.id,error:'Không thể xác thực mật khẩu. Vui lòng thử lại.'});}
};
