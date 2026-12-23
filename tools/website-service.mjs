import {DomUtils} from 'htmlparser2';
import {escapeText, escapeAttribute} from 'entities';
import {services} from '../site/navigation-data.js';
import {overview, webServices} from './website-copy.mjs';
import {topicPhoto} from './work-photos.mjs';

const group = services.find(service => service.slug === 'website-landing-page');
const primary = new Map([
  ['website-doanh-nghiep', 'work/villa'],
  ['landing-page', 'work/furniture'],
  ['website-ban-hang', 'work/store']
]);
const hasClass = (node, name) => node.attribs?.class?.split(/\s+/).includes(name);
const part = (node, name) => DomUtils.findOne(el => hasClass(el, name), node.children);
const elements = (node, tag) => DomUtils.getElementsByTagName(tag, node.children);
const byId = (node, id) => DomUtils.getElementById(id, node.children);
const arrow = '<span class="web-arrow" aria-hidden="true">↗</span>';

// Match the fictional gift campaign in the four sample screens.
export function landingPreview() {
  return `<label class="web-preview" for="landing-example">
    <span class="preview-page" aria-hidden="true">
      <span class="preview-bar">nhathom.example / qua-tet</span>
      <span class="preview-offer">
        <span class="preview-copy">
          <span>Nhà Thơm</span>
          <b>Hộp quà Tết<br><i>in logo riêng</i></b>
          <span>Duyệt mẫu trước khi in</span>
          <span class="preview-button">Nhận báo giá ↗</span>
        </span>
        <img src="/studio/scenes/gift.webp" alt="" width="980" height="653" fetchpriority="high">
      </span>
    </span>
  </label>`;
}

function directory(featured) {
  const entries = group.children.filter(entry => primary.has(entry.slug) === featured);
  const cards = entries.map(({title, slug, href}) => {
    const offer = webServices[slug];
    const image = featured ? `<img src="/studio/${primary.get(slug)}.webp" width="756" height="500" loading="lazy" alt="">` : '';
    return `<a href="${href}">${image}<strong>${escapeText(title)} ${arrow}</strong>
      <span>${escapeText(offer.need)}</span></a>`;
  });
  return `<section class="chap web-choice" id="${featured ? 'bat-dau' : 'dich-vu'}">
    <h2>${featured ? 'Bạn cần <em>loại trang nào?</em>' : 'Thiết kế riêng và <em>nâng cấp website</em>'}</h2>
    <div class="${featured ? 'web-primary' : 'web-secondary'}">${cards.join('')}</div>
  </section>`;
}

function terms(offer) {
  return `<section class="web-terms" id="chi-phi">
    <div><h2>Kiểm tra khi bàn giao</h2><p>${escapeText(offer.check)}</p>
      <a href="/chinh-sach/bao-hanh-ho-tro-ky-thuat/">Chính sách bảo hành ${arrow}</a></div>
    <div><h2>Chi phí tính thế nào?</h2><p>${escapeText(offer.cost)}</p>
      <a href="#lien-he">Trao đổi về chi phí <span aria-hidden="true">↓</span></a></div>
  </section>`;
}

function picker(items, file) {
  const buttons = Object.entries(items).map(([key, [title, detail]]) =>
    `<button class="pick" type="button" data-pick="${key}" data-campaign="${key}" id="tab-${key}"
        aria-expanded="false" aria-controls="panel-${key}">
      ${topicPhoto(file, key)}
      <span class="pick-body">
        <strong>${escapeText(title)}<span class="pick-arrow" aria-hidden="true">↘</span></strong>
        <span class="web-item-text">${escapeText(detail)}</span>
      </span>
    </button>`);
  return `<div class="picker web-items" role="group" aria-label="Xem ví dụ từng hạng mục">${buttons.join('')}</div>`;
}

// Keep the existing example controls, chapter IDs, quote buttons and lead form.
export function websiteEdits(doc, main, file, html) {
  const slug = file.split('/')[2];
  const isGroup = slug === 'index.html';
  const offer = isGroup ? overview : webServices[slug];
  if (!offer) return [];

  const edits = [];
  const replace = (node, value) => edits.push([node.startIndex, node.endIndex + 1, value]);
  const insert = (at, value) => edits.push([at, at, value]);
  const raw = node => html.slice(node.startIndex, node.endIndex + 1);
  const hero = part(main, 'hero-copy');
  const title = offer.heading.replace(/<\/?em>/g, '').replaceAll('&amp;', '&') + ' | ONMATE';
  replace(elements(doc, 'title')[0], `<title>${escapeText(title)}</title>`);
  for (const meta of elements(doc, 'meta')) {
    const {name, property} = meta.attribs;
    if (name === 'description' || property === 'og:description' || property === 'og:title') {
      const kind = name === 'description' ? 'name="description"' : `property="${property}"`;
      replace(meta, `<meta ${kind} content="${escapeAttribute(property === 'og:title' ? title : offer.intro)}">`);
    }
  }
  replace(elements(hero, 'h1')[0], `<h1>${offer.heading}</h1>`);
  replace(part(hero, 'hero-sub'), `<p class="hero-sub">${escapeText(offer.intro)}</p>`);
  replace(part(hero, 'lead'), '');
  replace(part(hero, 'ctas'), `<div class="ctas">
    <a class="btn btn-cyan" href="${isGroup ? '#bat-dau' : '#campaigns'}">${isGroup ? 'Chọn dịch vụ' : 'Xem hạng mục'} <span aria-hidden="true">↓</span></a>
    <a class="btn btn-ghost" href="#lien-he">Tư vấn ngay <span aria-hidden="true">→</span></a>
  </div>`);
  if (isGroup) {
    replace(part(main, 'wa-hub-intro'), '');
    const start = byId(main, 'bat-dau');
    const directorySection = byId(main, 'dich-vu');
    const toc = part(byId(main, 'chuong'), 'panel-toc');
    replace(toc, `<nav class="panel-toc" aria-label="Dịch vụ website">
      <a href="#bat-dau">Chọn loại trang</a><a href="#dich-vu">Thiết kế và nâng cấp</a>
      <a href="#chi-phi">Chi phí</a><a href="#cach-lam">Quy trình</a>
      <a href="#faq">Hỏi đáp</a><a href="#lien-he">Liên hệ</a>
    </nav>`);
    replace(start, directory(true));
    replace(directorySection, directory(false) + terms(offer));
  } else {
    const campaigns = byId(main, 'campaigns');
    replace(part(campaigns, 'sec-head'), `<div class="web-items-head">
      <h2>${offer.scope || 'Bạn nhận được <em>gì?</em>'}</h2><a href="#chi-phi">Xem cách tính chi phí ↓</a></div>`);
    replace(part(campaigns, 'picker'), picker(offer.items, file));
    const recap = byId(main, 'recap');
    for (const button of elements(recap, 'button')) {
      const item = offer.items[button.attribs['data-pick']];
      if (item) replace(elements(button, 'b')[0], `<b>${escapeText(item[0])}</b>`);
    }
    for (const [key, [label, , example]] of Object.entries(offer.items)) {
      const panel = byId(campaigns, 'panel-' + key);
      const start = html.indexOf('>', panel.startIndex) + 1;
      const tag = html.slice(panel.startIndex, start).replace('role="tabpanel"', 'role="region"');
      edits.push([panel.startIndex, start, tag.replace(/(?: hidden)?>$/, ' hidden>')]);
      const banner = part(panel, 'panel-banner');
      const sources = part(banner, 'sources');
      replace(banner, `<div class="panel-banner">
        <h3>${escapeText(label)}</h3>
        <p class="guide-purpose">${example ? 'Ví dụ · ' + escapeText(example) : 'Ví dụ minh họa cho thương hiệu giả định Nhà Thơm.'}</p>
        ${sources ? '<details class="guide-references"><summary>Nguồn tham khảo</summary>' + raw(sources) + '</details>' : ''}
      </div>`);
    }
    insert(recap.endIndex + 1, `<div class="flow-frame">${terms(offer)}</div>`);
    const related = part(main, 'lp-recap');
    const links = elements(related, 'a').map(link => {
      const entry = group.children.find(child => child.href === link.attribs.href);
      if (!entry) return raw(link);
      return `<a href="${entry.href}"><strong>${escapeText(entry.title)} ${arrow}</strong><span>${escapeText(webServices[entry.slug].need)}</span></a>`;
    });
    replace(related, `<section class="web-related flow-frame"><h2>Dịch vụ liên quan</h2><div class="web-primary">${links.join('')}</div></section>`);
  }

  const faq = part(main, 'sc-faq-tabs');
  const tabs = elements(faq, 'button');
  const lists = DomUtils.findAll(el => hasClass(el, 'faq'), faq.children);
  offer.questions.forEach(([label, answers], index) => {
    replace(elements(tabs[index], 'span')[0], `<span>${escapeText(label)}</span>`);
    const items = answers.map(([question, answer]) =>
      `<details><summary>${escapeText(question)}</summary><p>${escapeText(answer)}</p></details>`);
    replace(lists[index], `<div class="faq">${items.join('')}</div>`);
  });
  const contact = byId(main, 'lien-he');
  replace(part(contact, 'chap-head'), `<div class="web-contact">
    <h2>Trao đổi về <em>${isGroup ? 'website của bạn' : escapeText(group.children.find(item => item.slug === slug).title)}</em></h2>
    <p>${escapeText(offer.brief)}</p>
    <a href="/chinh-sach/chinh-sach-thanh-toan/">Chính sách thanh toán ${arrow}</a>
  </div>`);
  const message = elements(contact, 'textarea').find(el => el.attribs.name === 'topic');
  if (message) replace(message, raw(message).replace(/placeholder="[^"]*"/, 'placeholder="Mô tả nhu cầu và thời điểm bạn muốn triển khai."'));
  return edits;
}
