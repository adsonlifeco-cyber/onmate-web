// DOM, Markdown and CMS integrations are reused by the Rust generator.
import fs from 'node:fs';
import path from 'node:path';
import {parse,stringify} from 'yaml';
import {projectRoot as root} from './content.mjs';
import {applyIdentity} from './identity.mjs';
import {applyStudio} from './studio.mjs';
import {preparePublicPage} from './seo.mjs';
import {loadTracking, trackingMode, injectTracking} from './tracking.mjs';
import {filterHomepagePosts} from './homepage-posts.mjs';
import {articles} from '../scripts/pages/data-articles.mjs';
import {esc} from '../scripts/pages/lib.mjs';
import {styleInnerPage} from '../scripts/onmate-inner-skin.mjs';

const stage = process.env.ONMATE_OUTPUT_DIR;
process.stdin.setEncoding('utf8');
let input = '';
for await (const chunk of process.stdin) input += chunk;
const {local, preview, pages, sections, files} = JSON.parse(input);
const mode = trackingMode({local, preview});
const tracking = loadTracking(root);
const related = Map.groupBy(articles, article => article.service);
const postCovers = new Map(articles.map(article => [article.slug,
  `<span class="jr-art jr-art-photo"><img src="${esc(article.image)}" alt="${esc(article.coverAlt)}" loading="lazy" decoding="async"></span>`
]));

const deployment = JSON.parse(fs.readFileSync(path.join(root,'wrangler.jsonc'),'utf8'));
const admin = path.join(stage,'admin');
const features = [
  'export const accountsEnabled=' + String(deployment.vars.CMS_ACCOUNTS_ENABLED === '1') + ';',
  'export const opaqueServerPublicKey=' + JSON.stringify(deployment.vars.CMS_OPAQUE_PUBLIC_KEY || '') + ';'
];
fs.writeFileSync(path.join(admin,'features.js'), features.join('\n') + '\n');
const cmsDist = path.join(root,'node_modules/decap-cms/dist');
for (const name of fs.readdirSync(cmsDist)) {
  if (/\.(?:js|css|LICENSE\.txt)$/.test(name)) {
    fs.copyFileSync(path.join(cmsDist,name),path.join(admin,name));
  }
}
const config = parse(fs.readFileSync(path.join(root,'admin/config.yml'),'utf8'));
if (local) {
  config.local_backend = {url:'http://127.0.0.1:8081/api/v1'};
  config.publish_mode = 'simple';
  config.site_url = 'http://127.0.0.1:4187';
  config.display_url = config.site_url;
}
fs.writeFileSync(path.join(admin,'config.yml'),stringify(config));
fs.writeFileSync(path.join(admin,'config.json'),JSON.stringify(config));

const generated = new Map(pages.map(page => [page.route.slice(1) + 'index.html', page]));
const urls = [];
const rendered = Object.create(null);
let trackingPages = 0;
let contentPages = 0;
for (const file of files) {
  const dest = path.join(stage, file);
  const page = generated.get(file);
  let html = page ? styleInnerPage(page.html, page.route) : fs.readFileSync(dest,'utf8');
  if (file === 'index.html') html = filterHomepagePosts(html, articles);
  if (file !== '404.html' && !file.startsWith('admin/')) {
    const route = file === 'index.html' ? '/' : '/' + file.replace(/\/index\.html$/, '/');
    const prepared = preparePublicPage(html, route, related.get(route));
    html = prepared.html;
    if (prepared.sitemapUrl) urls.push(prepared.sitemapUrl);
    contentPages++;
  }
  const injected = injectTracking(html, tracking, {file, mode});
  if (injected !== html) trackingPages++;
  rendered[file] = applyStudio(applyIdentity(injected,file),file,postCovers,sections);
}
process.stdout.write(JSON.stringify({
  rendered, urls, contentPages, articles:articles.length, local, builtAt:new Date().toISOString(),
  tracking:{enabled:tracking.enabled, mode, pages:trackingPages}
}));
