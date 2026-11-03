import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {parse} from 'yaml';
import {validateTracking,loadTracking,trackingMode,injectTracking} from '../tools/tracking.mjs';

const html = '<!doctype html><html><head><meta charset="utf-8"><title>ONMATE</title></head><body class="site"><main>Xin chào</main></body></html>';
const snippets = {enabled:true,head:'<script>window.test = "$& </body> <body> Tiếng Việt";</script>',bodyStart:'<noscript><iframe src="https://example.com/tag"></iframe></noscript>',footer:'<script src="https://example.com/footer.js" async></script>'};

test('Tracking preserves snippets verbatim and places them in all three intended positions', () => {
  const output = injectTracking(html,snippets,{file:'dich-vu/index.html'});
  assert.ok(output.indexOf(snippets.head) > output.indexOf('<meta charset="utf-8">'));
  assert.ok(output.indexOf(snippets.head) < output.indexOf('</head>'));
  assert.ok(output.indexOf(snippets.bodyStart) > output.indexOf('<body class="site">'));
  assert.ok(output.indexOf(snippets.bodyStart) < output.indexOf('<main>'));
  assert.ok(output.indexOf(snippets.footer) > output.indexOf('</main>'));
  assert.ok(output.indexOf(snippets.footer) < output.lastIndexOf('</body>'));
  assert.equal(output.replace(/\n<!-- ONMATE tracking: (head|bodyStart|footer) -->\n[\s\S]*?\n<!-- \/ONMATE tracking: \1 -->\n/g,''),html);
});

test('Disabled or empty tracking keeps existing HTML byte-for-byte', () => {
  assert.equal(injectTracking(html,{...snippets,enabled:false}),html);
  assert.equal(injectTracking(html,validateTracking({enabled:true,head:'  '})),html);
});

test('Admin, OAuth, preview and local pages never receive configured snippets', () => {
  for(const file of ['admin/index.html','/admin/index.html','admin\\index.html','auth/index.html','auth/callback.html']) assert.equal(injectTracking(html,snippets,{file}),html);
  for(const mode of ['preview','local']) assert.equal(injectTracking(html,snippets,{file:'index.html',mode}),html);
  assert.notEqual(injectTracking(html,snippets,{file:'blog/index.html'}),html);
  assert.notEqual(injectTracking(html,snippets,{file:'404.html'}),html);
});

test('Build mode distinguishes Git branches, local and manual preview deployment', () => {
  assert.equal(trackingMode({env:{CF_PAGES_BRANCH:'main'}}),'production');
  assert.equal(trackingMode({env:{CF_PAGES_BRANCH:'cms/settings/tracking'}}),'preview');
  assert.equal(trackingMode({preview:true,env:{}}),'preview');
  assert.equal(trackingMode({local:true,env:{CF_PAGES_BRANCH:'main'}}),'local');
  assert.equal(trackingMode({env:{}}),'production');
});

test('Tracking rejects malformed types and oversized UTF-8 code, and accepts cleared optional fields', () => {
  assert.throws(()=>validateTracking({enabled:'false'}),/boolean/);
  assert.throws(()=>validateTracking({enabled:false,head:{code:'test'}}),/văn bản/);
  assert.throws(()=>validateTracking({enabled:true,footer:'ệ'.repeat(23000)}),/64 KiB/);
  assert.deepEqual(validateTracking({enabled:false,head:null}),{enabled:false,head:'',bodyStart:'',footer:''});
  assert.throws(()=>injectTracking('<html>broken</html>',snippets,{file:'broken.html'}),/broken.html/);
});

test('Settings load from the JSON file used by the actual CMS collection', () => {
  const config=parse(fs.readFileSync(new URL('../admin/config.yml',import.meta.url),'utf8'));
  const collection=config.collections.find(c=>c.name==='settings');
  const file=collection.files.find(f=>f.name==='tracking');
  assert.equal(file.file,'content/settings/tracking.json');
  assert.equal(collection.editor.preview,false);
  assert.deepEqual(file.fields.map(f=>f.name),['enabled','head','bodyStart','footer']);
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'onmate-tracking-'));
  try {
    fs.mkdirSync(path.join(root,'content/settings'),{recursive:true});
    fs.writeFileSync(path.join(root,file.file),JSON.stringify(snippets));
    assert.deepEqual(loadTracking(root),snippets);
    fs.writeFileSync(path.join(root,file.file),'{broken');
    assert.throws(()=>loadTracking(root),SyntaxError);
  } finally {
    if(path.dirname(root)===os.tmpdir()&&path.basename(root).startsWith('onmate-tracking-'))fs.rmSync(root,{recursive:true,force:true});
  }
});
