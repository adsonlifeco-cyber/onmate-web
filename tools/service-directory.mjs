import {readFileSync} from 'node:fs';
import {DomUtils} from 'htmlparser2';
import {serviceMap} from './engraved-map.mjs';
import {offeredServices} from '../site/navigation-data.js';

const hasClass = (node, name) => node.attribs?.class?.split(/\s+/).includes(name);
const escape = text => String(text).replace(/[&<>"']/g, ch => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[ch]));
const searchIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 5 5"/></svg>';
const playIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="m10 8 6 4-6 4Z" fill="currentColor" stroke="none"/></svg>';

function searchResult(item, group) {
  const {href, 'data-title':title, 'data-focus':focus} = item.attribs;
  return `<li data-focus="${escape(focus || '')}"><a href="${escape(href)}">${escape(title)} <small>${escape(group)}</small></a></li>`;
}

export function serviceDirectoryEdits(main) {
  const hero = main.children.find(n => hasClass(n, 'film-hero'));
  const groups = DomUtils.findAll(node => hasClass(node, 'fn-group'), main.children);
  if (!hero || !groups.length) return [];

  const edits = [];
  const replace = (node, html) => edits.push([node.startIndex, node.endIndex + 1, html]);
  const results = [];
  let groupCount = 0;
  for (const group of groups) {
    if (!offeredServices.some(service => service.slug === group.attribs['data-group'])) {
      replace(group, '');
      continue;
    }
    const items = DomUtils.findAll(node => hasClass(node, 'fn-item'), group.children);
    const title = DomUtils.getText(DomUtils.findOne(node => hasClass(node, 'fn-name'), group.children));
    for (const item of items) {
      if (!item.attribs['data-film'].endsWith('/tong-quan')) results.push(searchResult(item, title));
    }

    // A group without an overview still contributes its services to search.
    const overview = items.find(item => item.attribs['data-film'].endsWith('/tong-quan'));
    if (!overview) {
      replace(group, '');
      continue;
    }

    const key = overview.attribs['data-film'];
    const film = JSON.parse(readFileSync(new URL('../site/film/' + key + '.json', import.meta.url), 'utf8'));
    const duration = film.scenes.reduce((seconds, scene) => seconds + scene.d, 0);
    const time = Math.floor(duration / 60) + ':' + String(duration % 60).padStart(2, '0');
    const label = group.attribs['data-group'] === 'crm-quan-ly-khach-hang' ? 'CRM' : film.title;
    groupCount++;
    replace(group, `<a class="fn-item" href="${escape(overview.attribs.href)}" data-film="${escape(key)}"
      data-title="${escape(title)}" data-contact="/lien-he/?service=${escape(group.attribs['data-group'])}#bieu-mau"
      data-focus="${escape(film.summary)}" data-d="${duration}">
      <span class="fn-no" aria-hidden="true">${String(groupCount).padStart(2, '0')}</span>
      <span class="fn-t">${escape(label)}</span><time class="fn-dur" datetime="PT${duration}S">${time}</time>
    </a>`);
  }

  const library = `<section class="service-library" id="svc-library" aria-labelledby="library-heading">
    <header class="library-head"><div class="library-intro">
      <h1 id="library-heading">Dịch vụ <em>ONMATE.</em></h1>
      <p>${results.length} dịch vụ <i aria-hidden="true">/</i> ${offeredServices.length} nhóm chuyên môn</p>
      <div class="library-search svc-search" hidden>
        ${searchIcon}<input type="search" id="library-query" aria-label="Tìm dịch vụ" aria-controls="service-matches" placeholder="Tìm theo tên hoặc nhu cầu…" autocomplete="off" spellcheck="false">
        <button type="button" aria-label="Xóa tìm kiếm" hidden>×</button>
        <div class="library-matches" id="service-matches" hidden>
          <p role="status"></p><ul>${results.join('')}</ul>
        </div>
      </div>
      <div class="library-quick-links">
        <a class="library-video-link" href="#library-films">${playIcon} Thư viện video</a>
        <a href="/tron-goi/">Gói dịch vụ và chi phí <span aria-hidden="true">↗</span></a>
      </div>
    </div>${serviceMap(true)}</header>
    <div class="library-frame library-film-intro" id="library-films">
      <h2>Thư viện <em>video</em></h2><p>${groupCount} video tổng quan · Phụ đề tiếng Việt</p>
    </div>
  </section>`;
  replace(hero, library);
  const ticker = main.children.find(n => hasClass(n, 'film-marquee'));
  if (ticker) replace(ticker, '');
  const bar = DomUtils.findOne(node => hasClass(node, 'fn-bar'), main.children);
  const heading = bar.children.find(n => n.name === 'h2');
  replace(heading, `<h2>Chọn dịch vụ</h2>`);
  return edits;
}
