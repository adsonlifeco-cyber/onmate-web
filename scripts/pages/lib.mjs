// Shared building blocks for the corporate pages (Giới thiệu, Phần mềm, Hành trình khách hàng, Dự án, Blog, Liên hệ).
// Markup mirrors the service-page (Google Ads) design language implemented in dist/pages.css.
import { serviceGroups, serviceBySlug } from './data-services.mjs';
import { THEME_HEAD } from '../theme/head.mjs';
import { brandLink } from '../brand/logo.mjs';
import { siteFooter } from '../footer/footer.mjs';
import { services } from '../../site/navigation-data.js';

export const esc = value => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const pad = n => String(n).padStart(2, '0');

/* ---------- icons ---------- */
const paths = {
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="m12 12 7-7M15 5h4v4"/>',
  flow: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="12" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8.5 6h4a3 3 0 0 1 3 3v.5M8.5 18h4a3 3 0 0 0 3-3v-.5"/>',
  browser: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  chat: '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/>',
  bot: '<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V4.5M9 13h.01M15 13h.01M9.5 16h5"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16v4M17 18h4"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  grad: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5M22 9v6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  alert: '<path d="M12 3 2.5 20h19z"/><path d="M12 10v4M12 17.5h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14.5c2.5 0 4.5 1.5 4.5 4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  db: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  mega: '<path d="M4 10v4h3l7 4V6L7 10z"/><path d="M18 9a4 4 0 0 1 0 6"/>',
  box: '<path d="m12 3 8.5 4.5v9L12 21l-8.5-4.5v-9z"/><path d="M12 12 3.5 7.5M12 12l8.5-4.5M12 12v9"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  hand: '<path d="M8 12V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v8c0 4-2.5 7-6 7-2.5 0-4-1.5-5.5-4l-2-3.5a1.5 1.5 0 0 1 2.5-1.5L8 14"/>',
  eye: '<path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
};
export const ico = (name, cls = '') => `<svg class="ico${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name] || paths.spark}</svg>`;

/* ---------- service-group presentation ---------- */
export const groupMeta = {
  'quang-cao-da-kenh': { accent: 'ads', icon: 'target', art: 'ads' },
  'thuong-mai-dien-tu': { accent: 'commerce', icon: 'bag', art: 'shop' },
  'website-landing-page': { accent: 'web', icon: 'browser', art: 'web' },
  'social-media': { accent: 'social', icon: 'mega', art: 'social' },
  'ai-tu-dong-hoa': { accent: 'ai', icon: 'bot', art: 'ai' },
  'du-lieu-phan-tich': { accent: 'data', icon: 'chart', art: 'data' },
  'seo': { accent: 'seo', icon: 'search', art: 'seo' },
  'tu-van-chien-luoc': { accent: 'strategy', icon: 'compass', art: 'strategy' },
  'dao-tao-digital-marketing': { accent: 'training', icon: 'grad', art: 'training' },
  'crm-quan-ly-khach-hang': { accent: 'crm', icon: 'users', art: 'crm' }
};
export const navGroup = slug => services.find(group => group.slug === slug);
export const groupTitle = slug => navGroup(slug)?.title ?? slug;
export const groupHref = slug => navGroup(slug)?.href ?? '/dich-vu/';
export const featuredLinks = group => (group.featured || []).map(slug => navGroup(group.slug).children.find(child => child.slug === slug)).filter(Boolean);
export { serviceGroups, serviceBySlug };

/* ---------- mini "product" art used on cards and in the hero stage (decorative, aria-hidden by the parent) ---------- */
const bars = (heights, style = '') => `<div class="ui-bars" style="--bh:${style || 56}px">${heights.map(h => `<s style="--h:${h}%"></s>`).join('')}</div>`;
export const art = {
  ads: () => `<div class="pa pa-h"><div class="ui"><div class="ui-body"><div class="ui-search">${ico('search')}<span>giải pháp cho doanh nghiệp</span></div><div class="ui-ad"><span class="ui-tag">Được tài trợ</span><b>Thông điệp đúng người, đúng lúc</b><small>Tên doanh nghiệp của bạn</small></div><div class="ui-org"><b>Kết quả tìm kiếm tự nhiên</b><small>Mô tả ngắn giúp khách hiểu ngay bạn làm gì</small></div></div></div></div>`,
  shop: () => `<div class="pa pa-h pa-shelf"><div class="pa-prod"><i class="ph" style="--h:56px"></i><span class="ln" style="--w:80%"></span><span class="ln d" style="--w:50%"></span></div><div class="pa-prod is-on"><i class="ph a" style="--h:70px"></i><span class="ln" style="--w:90%"></span><span class="ln a" style="--w:55%"></span></div><div class="pa-prod"><i class="ph" style="--h:56px"></i><span class="ln" style="--w:70%"></span><span class="ln d" style="--w:45%"></span></div></div>`,
  web: () => `<div class="pa pa-h"><div class="ui"><div class="ui-bar"><i></i><i></i><i></i><span>doanh-nghiep-cua-ban</span></div><div class="ui-body"><i class="ph a" style="--h:54px"></i><div class="pa-lines" style="padding:10px 0 0"><span class="ln" style="--w:78%"></span><span class="ln d" style="--w:56%"></span><span class="ui-btn" style="width:max-content;margin-top:4px">Gửi yêu cầu</span></div></div></div></div>`,
  social: () => `<div class="pa pa-h"><div class="pa-phone"><div class="ui"><div class="ui-body"><div class="ui-row"><i class="ui-av"></i><div style="flex:1"><span class="ln" style="--w:60%"></span><span class="ln d" style="--w:35%"></span></div></div><i class="ph a" style="--h:72px;margin-top:10px"></i><div class="ui-row" style="margin-top:9px"><span class="ui-chip">Thích</span><span class="ui-chip g">Bình luận</span><span class="ui-chip o">Chia sẻ</span></div></div></div></div></div>`,
  ai: () => `<div class="pa pa-h pa-flow" style="align-self:center;margin:0 0 30px"><div class="pa-node">${ico('chat')}Câu hỏi khách</div><s></s><div class="pa-node is-core">${ico('bot')}AI trợ lý</div><s></s><div class="pa-node">${ico('shield')}Người duyệt</div></div>`,
  data: () => `<div class="pa pa-h"><div class="ui"><div class="ui-body"><div class="ui-row" style="justify-content:space-between"><b class="ui-tag">Tổng quan kênh</b><span class="ui-chip g">Đã kết nối</span></div><div style="margin-top:10px">${bars([38, 55, 44, 72, 60, 86, 70], 66)}</div></div></div></div>`,
  seo: () => `<div class="pa pa-h"><div class="ui"><div class="ui-body"><div class="ui-search">${ico('search')}<span>từ khóa khách hay tìm</span></div><div class="pa-res"><div><b>Kết quả khác</b><span class="ln d" style="--w:70%"></span></div><div class="is-on"><b>Trang của bạn</b><span class="ln a" style="--w:82%"></span></div><div><b>Kết quả khác</b><span class="ln d" style="--w:60%"></span></div></div></div></div></div>`,
  strategy: () => `<div class="pa pa-h"><div class="pa-board"><div class="pa-col"><b>Ưu tiên</b><div class="pa-card is-on"><span class="ln a" style="--w:80%"></span><span class="ln d" style="--w:55%"></span></div><div class="pa-card"><span class="ln" style="--w:70%"></span></div></div><div class="pa-col"><b>Thử nghiệm</b><div class="pa-card"><span class="ln" style="--w:85%"></span><span class="ln d" style="--w:40%"></span></div></div><div class="pa-col"><b>Mở rộng</b><div class="pa-card"><span class="ln d" style="--w:75%"></span></div></div></div></div>`,
  training: () => `<div class="pa pa-h"><div class="ui"><div class="ui-body pa-slide"><h5>Thư viện prompt cho phòng ban</h5><span class="ln" style="--w:92%"></span><span class="ln d" style="--w:70%"></span><span class="ln d" style="--w:82%"></span><div class="pa-prog"><s></s></div></div></div></div>`,
  crm: () => `<div class="pa pa-h"><div class="pa-board"><div class="pa-col"><b>Mới</b><div class="pa-card is-on"><span class="ln a" style="--w:80%"></span><span class="ln d" style="--w:50%"></span></div><div class="pa-card"><span class="ln" style="--w:65%"></span></div></div><div class="pa-col"><b>Đang chăm sóc</b><div class="pa-card"><span class="ln" style="--w:75%"></span><span class="ln d" style="--w:45%"></span></div></div><div class="pa-col"><b>Báo giá</b><div class="pa-card"><span class="ln d" style="--w:70%"></span></div></div></div></div>`
};
art.website = art.web; art.ecommerce = art.shop;

/* ---------- page shell ---------- */
const nav = [['/gioi-thieu/', 'Giới thiệu'], ['/dich-vu/', 'Dịch vụ'], ['/du-an/', 'Dự án'], ['/hanh-trinh/', 'Hành trình khách hàng'], ['/phan-mem/', 'Phần mềm'], ['/blog/', 'Blog'], ['/lien-he/', 'Liên hệ']];
export function shell({ title, description, canonical, current, main, scripts = [], mainLabel = 'Nội dung chính', extraBodyClass = '', topExtra = '', styles = [], headExtra = '', sky = true, brandHref = '/#gateway', afterMain = '', pagesScript = true }) {
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#02050c">
<link rel="icon" type="image/svg+xml" href="/onmate-favicon.svg?v=14">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canonical)}">
<script>document.documentElement.classList.add('pw-js');setTimeout(function(){if(!window.__pw)document.documentElement.classList.remove('pw-js')},4000)</script>
<link rel="stylesheet" href="/style.css?v=13"><link rel="stylesheet" href="/navigation.css"><link rel="stylesheet" href="/pages.css?v=9">${styles.map(href => `<link rel="stylesheet" href="${href}">`).join('')}${headExtra}${THEME_HEAD}
</head>
<body class="pw${extraBodyClass ? ' ' + extraBodyClass : ''}">
<a class="pw-skip" href="#main">Đến nội dung chính</a>
<header class="pow-header">
  ${brandLink(brandHref)}
  <div id="header-navigation"></div><a class="contact" href="/lien-he/">Nhận tư vấn <span>→</span></a>
  <button class="mobile-nav-toggle" type="button" aria-label="Mở menu" aria-expanded="false" aria-controls="pow-navigation"><span></span><span></span></button>
</header>
${topExtra}${sky ? '<div class="pw-sky" aria-hidden="true"><i></i><i></i></div>' : ''}
<main id="main" aria-label="${esc(mainLabel)}">
${main}
</main>
${afterMain}${siteFooter({ brandHref, current })}
<script type="module" src="/navigation.js?v=menu-8"></script>${pagesScript ? '<script type="module" src="/pages.js?v=4"></script>' : ''}${scripts.map(src => `<script type="module" src="${src}"></script>`).join('')}
</body>
</html>
`;
}

/* ---------- sections ---------- */
export const crumbs = items => `<nav class="crumbs" aria-label="Đường dẫn">${items.map(([label, href], i) => (i ? '<b aria-hidden="true">/</b>' : '') + (href ? `<a href="${href}">${esc(label)}</a>` : `<span aria-current="page">${esc(label)}</span>`)).join('')}</nav>`;

export function hero({ trail, kicker, title, sub, lead, ctas, stage, accent = 'ads', variant = '' }) {
  return `<section class="pw-hero${variant ? ' v-' + variant : ''}" data-accent="${accent}" aria-labelledby="page-title"><div class="wrap"><div class="hero-inner">
<div class="hero-copy">${crumbs(trail)}<p class="kicker">${esc(kicker)}</p><h1 id="page-title">${title}</h1>${sub ? `<p class="hero-sub">${sub}</p>` : ''}<p class="lead">${lead}</p><div class="ctas">${ctas.map(c => `<a class="btn ${c.ghost ? 'btn-ghost' : 'btn-cyan'}" href="${c.href}">${c.label} <b aria-hidden="true">${c.icon || '→'}</b></a>`).join('')}</div></div>
<div class="hero-stage" aria-hidden="true"><div class="stack">${stage}</div></div>
</div></div></section>`;
}
export const card3d = (slot, tag, body) => `<div class="card3d ${slot}">${tag ? `<span class="c-tag">${esc(tag)}</span>` : ''}${body}</div>`;

export function chapHead({ num, kicker, title, lead, id }) {
  return `<div class="chap-head${num ? ' has-num' : ''} rv">${num ? `<span class="chap-num" aria-hidden="true">${num}</span>` : ''}<div class="chap-title"><p class="kicker">${esc(kicker)}</p><h2${id ? ` id="${id}"` : ''}>${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}</div></div>`;
}
export const secHead = ({ kicker, title, lead, center = false, id }) => `<div class="sec-head${center ? ' center' : ''} rv"><p class="kicker">${esc(kicker)}</p><h2${id ? ` id="${id}"` : ''}>${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;

export const list = (items, cls = 'checks') => `<ul class="${cls}">${items.map(text => `<li>${esc(text)}</li>`).join('')}</ul>`;
export const noteBox = (text, icon = 'alert', plain = false) => `<p class="note${plain ? ' is-plain' : ''}">${ico(icon)}<span>${text}</span></p>`;
export const faq = items => `<div class="faq rv">${items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('')}</div>`;
export const nextCta = ({ kicker = 'Bước tiếp theo', title, text, ctas, compact = false }) => `<div class="next rv${compact ? ' is-compact' : ''}" data-accent="ads"><div><p class="kicker">${esc(kicker)}</p><h3>${title}</h3><p>${text}</p></div><div class="ctas">${ctas.map(c => `<a class="btn ${c.ghost ? 'btn-ghost' : 'btn-cyan'}" href="${c.href}">${c.label} <b aria-hidden="true">${c.icon || '→'}</b></a>`).join('')}</div></div>`;

export const machine = ({ inLabel = 'Bạn đưa vào', outLabel = 'Bạn nhận lại', inputs, outputs, core, coreText, icon = 'spark' }) =>
  `<div class="machine"><div class="mach-col"><small>${esc(inLabel)}</small><ul class="mach-col-list" style="display:grid;gap:10px">${inputs.map(t => `<li>${ico('check')}<span>${esc(t)}</span></li>`).join('')}</ul></div><span class="mach-pipe" aria-hidden="true"></span><div class="mach-core">${ico(icon)}<b>${esc(core)}</b><span>${esc(coreText)}</span></div><span class="mach-pipe" aria-hidden="true"></span><div class="mach-col is-out"><small>${esc(outLabel)}</small><ul class="mach-col-list" style="display:grid;gap:10px">${outputs.map(t => `<li>${ico('check')}<span>${esc(t)}</span></li>`).join('')}</ul></div></div>`;

export const flowSteps = (steps, row = false, cols = 0) => `<ol class="flow${row ? ' is-row' : ''}${cols ? ' cols-' + cols : ''}">${steps.map(step => Array.isArray(step) ? `<li><b>${esc(step[0])}</b>${esc(step[1])}</li>` : `<li>${esc(step)}</li>`).join('')}</ol>`;
export const timeDl = rows => `<dl class="dp-time">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
export const block = (title, iconName, body) => `<section class="dp-block"><h4>${ico(iconName)}${esc(title)}</h4>${body}</section>`;

export const contactHref = (slug) => `/lien-he/?service=${slug}`;
export const dateVi = iso => new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date(iso + 'T00:00:00+07:00'));

/* Decorative moving band shared by Dự án, Blog and Liên hệ. `rows` is an array of arrays of tile HTML.
   pages.js duplicates each row and animates it; the band is aria-hidden and hidden entirely with reduced motion. */
export const splitRows = (items, count = 3) => Array.from({ length: count }, (_, row) => items.filter((_, index) => index % count === row));
export const marqueeBand = ({ rows, label, speeds = [46, 58, 40] }) => `<div class="wall-stage" data-band>
<div class="mq-rows" aria-hidden="true">${rows.map((tiles, row) => `<div class="mq-row${row === 1 ? ' is-rev' : ''}" data-speed="${speeds[row % speeds.length]}"><div class="mq-track">${tiles.join('')}</div></div>`).join('')}</div>
<button class="mq-toggle" type="button" aria-pressed="false" aria-label="Tạm dừng ${esc(label)}"><span class="mq-ico" aria-hidden="true"></span><span>Tạm dừng</span></button>
</div>`;
