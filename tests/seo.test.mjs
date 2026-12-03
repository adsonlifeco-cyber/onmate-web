import test from 'node:test';
import assert from 'node:assert/strict';
import {articleMetadata, preparePublicPage} from '../tools/seo.mjs';

const page = head => '<html><head><title>A &amp; B</title>' + head + '</head><body><main></main></body></html>';
test('Canonical preserves an alias destination and omits noindex pages from the sitemap', () => {
  const {html, sitemapUrl} = preparePublicPage(page('<link href="/hanh-trinh/" rel="canonical"><meta name="robots" content="NOINDEX, follow">'), '/ve-pow/');
  assert.equal(sitemapUrl, null);
  assert.match(html, /href="https:\/\/onmate.vn\/hanh-trinh\/"/);
  assert.doesNotMatch(html, /og:url/);
  assert.equal(preparePublicPage(page('<link rel="canonical" href="/blog/">'), '/archive/').sitemapUrl, null);
});
test('Build adds one primary URL, escapes social tags and links to the matching service article', () => {
  const {html, sitemapUrl} = preparePublicPage(page(''), '/dich-vu/seo/', [{slug:'kiem-tra',title:'Kiểm tra & đo'}]);
  assert.equal(sitemapUrl, 'https://onmate.vn/dich-vu/seo/');
  assert.equal(html.match(/rel="canonical"/g)?.length, 1);
  assert.match(html, /og:title" content="A &amp; B"/);
  assert.match(html, /href="\/blog\/kiem-tra\/">Kiểm tra &amp; đo/);
  assert.doesNotMatch(preparePublicPage(page(''), '/dich-vu/seo/').html, /onmate-reading/);
});
test('Structured data uses the CMS image and preserves literal editorial text', () => {
  const post = {slug:'tin-moi', title:'A </script> & B', cover:'seo', coverAlt:'Ảnh bìa', image:'/uploads/my cover.jpg', date:'2026-11-20'};
  const head = articleMetadata(post);
  const [article, crumbs] = JSON.parse(head.match(/<script[^>]*>(.*?)<\/script>/s)[1])['@graph'];
  assert.equal(article.headline, post.title);
  assert.equal(article.image, 'https://onmate.vn/uploads/my%20cover.jpg');
  assert.equal(crumbs.itemListElement.at(-1).item, article.mainEntityOfPage);
  assert.equal(head.match(/<\/script>/g).length, 1);
  assert.match(articleMetadata({...post, image:''}), /\/assets\/journal\/seo.jpg/);
});
