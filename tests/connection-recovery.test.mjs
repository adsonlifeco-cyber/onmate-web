import test from 'node:test';
import assert from 'node:assert/strict';
import {registerAccountBackend} from '../admin/account-backend.js';

function browserFixture(t,role,code='GITHUB_RECONNECT_REQUIRED'){
 class Element{
  constructor(tag){this.tagName=tag;this.children=[];this.events={};}
  append(...children){this.children.push(...children);}
  setAttribute(key,value){this[key]=value;}
  addEventListener(key,handler){this.events[key]=handler;}
 }
 const body=new Element('body'),navigations=[];let Backend,requests=0;
 const values={document:{body,createElement:tag=>new Element(tag),getElementById:id=>body.children.find(child=>child.id===id)},location:{assign:url=>navigations.push(url),reload:()=>navigations.push('reload')},localStorage:{setItem(){}},CMS:{registerBackend(name,klass){Backend=klass;}},fetch:async()=>{requests++;return Response.json({error:'GitHub connection failed',code},{status:code==='GITHUB_RATE_LIMITED'?429:503});}};
 for(const [key,value] of Object.entries(values)){const original=Object.getOwnPropertyDescriptor(globalThis,key);Object.defineProperty(globalThis,key,{configurable:true,writable:true,value});t.after(()=>{if(original)Object.defineProperty(globalThis,key,original);else delete globalThis[key];});}
 registerAccountBackend({user:{username:'test',name:'Test',role},csrf:'test-csrf'});
 return {body,navigations,backend:new Backend({media_folder:'site/uploads'}),requests:()=>requests};
}

test('A failed collection shows one admin reconnect action without redirecting or discarding the current editor',async t=>{
 const {body,navigations,backend,requests}=browserFixture(t,'admin');
 for(let attempt=0;attempt<2;attempt++)await assert.rejects(()=>backend.entriesByFolder('content/posts','json'),{code:'GITHUB_RECONNECT_REQUIRED'});
 assert.equal(body.children.length,1);assert.equal(body.children[0].role,'alert');assert.equal(requests(),2);assert.deepEqual(navigations,[]);
 const link=body.children[0].children.find(node=>node.tagName==='a');assert.equal(link.href,'/auth?mode=accounts');assert.equal(link.target,'_blank');assert.equal(link.rel,'noopener');
});

test('Editors are directed to their administrator and receive no GitHub owner action',async t=>{
 const {body,backend}=browserFixture(t,'editor');
 await assert.rejects(()=>backend.entriesByFolder('content/posts','json'));
 assert.ok(body.children[0].children.some(node=>node.textContent?.includes('nhờ quản trị viên')));
 assert.ok(!body.children[0].children.some(node=>node.tagName==='a'));
});

test('Rate limiting does not prompt the user to reconnect GitHub',async t=>{
 const {body,backend,navigations}=browserFixture(t,'admin','GITHUB_RATE_LIMITED');
 await assert.rejects(()=>backend.entriesByFolder('content/posts','json'),{code:'GITHUB_RATE_LIMITED'});
 assert.equal(body.children.length,0);assert.deepEqual(navigations,[]);
});
