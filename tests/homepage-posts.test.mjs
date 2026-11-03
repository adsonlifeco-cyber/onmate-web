import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {filterHomepagePosts} from '../tools/homepage-posts.mjs';

const html=fs.readFileSync(new URL('../site/index.html',import.meta.url),'utf8');
// Use the source card slugs, not live content that administrators may delete later.
const articles=[...html.matchAll(/href="\/blog\/([a-z0-9-]+)\/"/g)].map(match=>({slug:match[1]}));
test('Homepage remains unchanged with all featured posts; deleting one removes its whole card',()=>{
  assert.equal(filterHomepagePosts(html,articles),html);
  const slug='website-dep-chua-du-7-diem-anh-huong-truc-tiep-den-chuyen-doi';
  const filtered=filterHomepagePosts(html,articles.filter(article=>article.slug!==slug));
  assert.ok(!filtered.includes(`/blog/${slug}/`));
  assert.equal((filtered.match(/class="pu-post"/g)||[]).length,2);
  assert.ok(filtered.includes('/blog/google-ads-2026-chi-so-thuc-su-can-theo-doi/'));
  assert.equal(filtered.split('<section id="kien-thuc"')[0],html.split('<section id="kien-thuc"')[0]);
});
test('Homepage supports deletion of every post and preserves unrelated service cards',()=>{
  const filtered=filterHomepagePosts(html,[]);
  assert.doesNotMatch(filtered,/href="\/blog\/[^"#]+\//);
  assert.ok(filtered.includes('Các bài viết mới đang được chuẩn bị.'));
  assert.equal((filtered.match(/class="pu-post"/g)||[]).length,0);
  assert.equal((filtered.match(/<article\b/g)||[]).length,(html.match(/<article\b/g)||[]).length-3);
});
