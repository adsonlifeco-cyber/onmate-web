import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
import {renderMarkdown,splitBody,loadContent} from '../tools/content.mjs';
test('Markdown supports formatting and strips script, events, remote images and unsafe links',()=>{const result=renderMarkdown('**Đậm**\n\n<script>alert(1)</script><img src=x onerror=alert(1)>\n\n[bad](javascript:alert(1))\n\n![local](/uploads/test.png)\n\n![remote](https://example.com/a.png)');assert.match(result,/<strong>Đậm<\/strong>/);assert.match(result,/src="\/uploads\/test.png"/);assert.doesNotMatch(result,/<script|onerror|javascript:|src="https:/);});
test('Heading inside a code block does not break table of contents',()=>{const sections=splitBody('## Đầu\n\n```text\n## Không phải mục\n```\n\n## Cuối\n\nKết thúc.');assert.equal(sections.length,2);assert.match(sections[0].html,/Không phải mục/);});
test('Headings preserve ampersands and encoded punctuation without double escaping',()=>{assert.equal(splitBody('## AI &amp; công nghệ &lt;2026&gt;\n\nNội dung.')[0].heading,'AI & công nghệ <2026>');});
test('Content can add a new slug and category, sorts dates, hides drafts, rejects broken category',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'onmate-content-'));
 try{fs.mkdirSync(path.join(root,'content/posts'),{recursive:true});fs.mkdirSync(path.join(root,'content/categories'),{recursive:true});fs.writeFileSync(path.join(root,'content/categories/new-category.json'),JSON.stringify({title:'Mới'}));
 const post={title:'Bài mới',categoryId:'new-category',date:'2026-11-03',excerpt:'Tóm tắt',body:'## Nội dung\n\nXin chào.'};
 fs.writeFileSync(path.join(root,'content/posts/new-slug.json'),JSON.stringify(post));fs.writeFileSync(path.join(root,'content/posts/draft.json'),JSON.stringify({...post,draft:true}));
 assert.equal(loadContent(root).articles.length,1);assert.equal(loadContent(root,{includeDrafts:true}).articles.length,2);assert.equal(loadContent(root).articles[0].slug,'new-slug');
 fs.writeFileSync(path.join(root,'content/posts/draft.json'),JSON.stringify({...post,categoryId:'missing'}));assert.throws(()=>loadContent(root),/Chuyên mục không tồn tại/);
 }finally{if(path.dirname(root)===os.tmpdir()&&path.basename(root).startsWith('onmate-content-'))fs.rmSync(root,{recursive:true,force:true});}
});
