// Film kit "dwin": the windows and small parts the Dữ liệu & Phân tích videos are drawn from, re-created in code: the Analytics, Tag Manager, Google Ads and Cloud consoles (top bar, left menu,
// page head), tables, setting rows, switches, bars, number tiles, a code block, and the shop website seen by a customer (a product page, a thank-you page, a cookie banner). A library kit
// like "atoms": it has no screens of its own; the families ga4v, gtmv, convv, servv and adsv build theirs from it. Sample data only; every window carries the "dựng lại · dữ liệu mẫu" badge.
import {h, html, jar} from '../film-kit.js';
import {chrome, ico} from './core.js';
import {ai, ICONS, modal} from './atoms.js';

export const deps = ['atoms'];
export const library = true;

/* ---------- icons: the ones of atoms and core, plus a few for the consoles ---------- */
const X = {
  bolt: 'M7 2v11h3v9l7-12h-4l4-8z',
  folder: 'M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z',
  layers: 'M11.99 18.54l-7.37-5.73L3 14.07l9 7 9-7-1.63-1.27-7.38 5.74zM12 16l7.36-5.73L21 9l-9-7-9 7 1.63 1.27L12 16z',
  clock: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
  globe: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z',
  table: 'M10 10.02h5V21h-5zM17 21h3c1.1 0 2-.9 2-2v-9h-5v11zm3-18H5c-1.1 0-2 .9-2 2v3h19V5c0-1.1-.9-2-2-2zM3 19c0 1.1.9 2 2 2h3V10H3v9z'
};
export const dic = (k, cls = '') => X[k] ? html(`<svg class="at-i ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${X[k]}"/></svg>`) : ICONS.includes(k) ? ai(k, cls) : ico(k, cls);

/* ---------- small parts ---------- */
export const mono = t => h('code', 'dw-mono', t);
export const dwBtn = (text, tone = '', icon = '') => h('span', 'dw-bt' + (tone ? ' ' + tone : ''), [icon ? dic(icon) : null, text]);
export const dwTg = (on = false) => h('i', 'dw-tg' + (on ? ' on' : ''), [h('b')]);
export const dwTag = (text, tone = '') => h('span', 'dw-tag' + (tone ? ' ' + tone : ''), text);
export const dwChips = list => h('div', 'dw-chips', list.map(t => h('span', 'dw-chip', [t, dic('down')])));
export const dwNote = (text, tone = '', icon = 'info') => h('div', 'dw-nt ' + tone, [dic(icon), h('span', 0, text)]);
export const dwHead = (title, sub, tools) => h('div', 'dw-hd', [h('h4', 0, title), sub ? h('small', 0, sub) : null, h('span', 'dw-fl'), tools || null]);
export const dwBar = kids => h('div', 'dw-bar', kids);
// a card: a title line (small = text at the right) and a body; cls "fx" fills the rest of the page
export const dwCard = (title, body, o = {}) => h('div', 'dw-cd' + (o.cls ? ' ' + o.cls : ''), [title ? h('div', 'dw-ct', [title, o.small ? h('small', 0, o.small) : null]) : null, body]);
// a row of a settings card: label + value (text or nodes)
export const dwKv = (label, value) => h('div', 'dw-kv', [h('em', 0, label), h('span', 0, value)]);
// a row with a switch at the right: the switch is dwRow.sw
export const dwSwRow = (label, on, sub) => { const sw = dwTg(on), n = h('div', 'dw-kv tgl', [h('span', 0, [label, sub ? h('em', 0, sub) : null]), sw]); n.sw = sw; return n; };
// a field of a form; typed text arrives with tl.type on field.v
export const dwField = (text = '', cls = '') => { const v = h('span', 'dw-fd ' + cls, text); return v; };

/* ---------- a table: cols [{t, r (right aligned), w (css width)}]; rows are lists of cells (text or nodes); the rows come in one after another ---------- */
export function dwTable(cols, rows, tl, o = {}) {
  const tpl = cols.map(c => c.w || '1fr').join(' ');
  const line = (vals, cls) => h('div', 'dw-tr ' + cls, vals.map((v, j) => h('span', cols[j].r ? 'r' : '', v)), {style: `--cols:${tpl}`});
  const hd = line(cols.map(c => c.t), 'hd');
  const rs = rows.map((r, i) => { const n = line(r, ''); if (tl && o.t0 != null) tl.at(n, o.t0 + i * (o.step ?? .18)); return n; });
  const n = h('div', 'dw-tb' + (o.cls ? ' ' + o.cls : ''), [hd, rs]);
  n.rows = rs;
  n.cell = (i, j) => rs[i].children[j];
  return n;
}

/* ---------- bars: list of [label, width 0-100, value text, tone (g / o / r)] ---------- */
export const dwBars = (list, tl, t0 = 0, step = .18) => {
  const rows = list.map(([l, w, v, tone], i) => { const n = h('div', 'dw-br', [h('span', 'dw-bl', l), h('i', 'dw-bw', [h('u', tone || '', null, {style: `--w:${w}%`})]), h('b', 'dw-bv', v)]); return tl ? tl.at(n, t0 + i * step) : n; });
  const n = h('div', 'dw-bars', rows);
  n.rows = rows;
  return n;
};

/* ---------- number tiles: list of {l, v, s, sel} ---------- */
export const dwStats = (list, tl, t0 = 0, step = .2) => {
  const tiles = list.map((o, i) => { const n = h('div', 'dw-sc' + (o.sel ? ' sel' : ''), [h('span', 0, o.l), h('b', 0, o.v), o.s ? h('small', 0, o.s) : null]); return tl ? tl.at(n, t0 + i * step) : n; });
  const n = h('div', 'dw-st', tiles, {style: `--n:${list.length}`});
  n.tiles = tiles;
  return n;
};

/* ---------- a code block: lines are strings; strings, numbers, comments and a few words get a colour ---------- */
const tokens = line => {
  const out = []; let last = 0;
  line.replace(/("(?:[^"\\]|\\.)*"|'[^']*'|\/\/.*$|\b\d+(?:\.\d+)?\b|\b(?:dataLayer|push|window|function|var|const|true|false)\b)/g, (m, g, off) => {
    if (off > last) out.push(line.slice(last, off));
    out.push(h('span', m[0] === '"' || m[0] === "'" ? 's' : m.startsWith('//') ? 'c' : /^\d/.test(m) ? 'n' : 'k', m));
    last = off + m.length;
    return m;
  });
  if (last < line.length) out.push(line.slice(last));
  return out;
};
export function dwCode(lines, tl, t0 = 0, step = .12) {
  const rows = lines.map((s, i) => { const n = h('div', 'dw-ln', [h('i', 0, String(i + 1)), h('span', 0, tokens(s))]); if (tl) tl.at(n, t0 + i * step); return n; });
  const n = h('div', 'dw-code', rows);
  n.rows = rows;
  return n;
}

// a dialog over the page (atoms.modal); actions: [{text, kind, pressAt}]
export const dwDlg = (title, body, actions, tl, t, w = 360) => modal({title, body, actions, w}, tl, t);

/* ---------- the console windows ---------- */
const GA_MAIN = [['home', 'Trang chủ'], ['chart', 'Báo cáo', ['Báo cáo snapshot', 'Theo thời gian thực', 'Thu nạp', 'Mức độ tương tác', 'Kiếm tiền', 'Giữ chân']], ['search', 'Khám phá'], ['target', 'Quảng cáo'], ['gear', 'Quản trị']];
const GA_ADMIN = [['home', 'Trang chủ'], ['chart', 'Báo cáo'], ['search', 'Khám phá'], ['target', 'Quảng cáo'], ['gear', 'Quản trị', ['Luồng dữ liệu', 'Sự kiện', 'Sự kiện chính', 'Đối tượng', 'Thứ nguyên tùy chỉnh', 'Nhóm kênh', 'DebugView']]];
const KINDS = {
  ga: {url: 'analytics.google.com/analytics/web/#/p348112345/reports', tab: 'Google Analytics', brand: 'Analytics', prop: 'Nhà Thơm (mẫu) – GA4', hint: 'Tìm kiếm báo cáo và thông tin', nav: GA_MAIN, open: 'Báo cáo'},
  gtm: {url: 'tagmanager.google.com/#/container/accounts/6012345/containers/12345/workspaces/12', tab: 'Google Tag Manager', brand: 'Tag Manager', prop: 'Nhà Thơm (mẫu) · GTM-XXXXXXX', hint: 'Tìm kiếm trong không gian làm việc',
    nav: [['layers', 'Tổng quan'], ['tag', 'Thẻ'], ['bolt', 'Trình kích hoạt'], ['code', 'Biến'], ['folder', 'Thư mục'], ['list', 'Phiên bản'], ['gear', 'Quản trị']]},
  gad: {url: 'ads.google.com/aw/conversions', tab: 'Google Ads', brand: 'Google Ads', prop: 'Nhà Thơm (mẫu) · 123-456-7890', hint: 'Tìm kiếm', open: 'Mục tiêu',
    nav: [['chart', 'Tổng quan'], ['flag', 'Chiến dịch'], ['target', 'Mục tiêu', ['Tóm tắt', 'Hành động chuyển đổi', 'Dữ liệu tải lên']], ['tool', 'Công cụ'], ['card', 'Thanh toán'], ['people', 'Quản trị']]},
  gcp: {url: 'console.cloud.google.com/run?project=nhathom-tracking', tab: 'Google Cloud', brand: 'Google Cloud', prop: 'nhathom-tracking', hint: 'Tìm kiếm tài nguyên và sản phẩm',
    nav: [['layers', 'Dịch vụ'], ['clock', 'Công việc'], ['globe', 'Ánh xạ miền'], ['list', 'Nhật ký'], ['gear', 'Cài đặt']]}
};
// o: {url, tab, nav ('admin' = the Admin menu of Analytics, or a list [icon, label, children]), open, active, bar, title, sub, tools, body, prop}
export function dwWin(kind, o) {
  const K = KINDS[kind], nav = o.nav === 'admin' ? GA_ADMIN : o.nav || K.nav, open = o.nav === 'admin' ? 'Quản trị' : o.open ?? K.open;
  const items = nav.flatMap(([icon, label, kids]) => [h('div', 'dw-ni' + (label === o.active ? ' cur' : ''), [dic(icon), h('span', 0, label)]),
    ...(label === open && kids ? kids.map(k => h('div', 'dw-ni sub' + (k === o.active ? ' cur' : ''), h('span', 0, k))) : [])]);
  const top = h('div', 'dw-top', [h('div', 'dw-lg', [h('i', 'dw-mk ' + kind, [h('u'), h('u'), h('u')]), h('span', 0, K.brand)]), h('div', 'dw-prop', [h('span', 0, o.prop || K.prop), dic('down')]),
    h('div', 'dw-sr', [dic('search'), h('span', 0, K.hint)]), h('span', 'dw-fl'), h('i', 'dw-av', 'N')]);
  const bd = h('div', 'dw-bd', [o.title ? dwHead(o.title, o.sub, o.tools) : null, o.body]);
  const page = h('div', 'at dw-pg dw-' + kind, [top, h('div', 'dw-row', [h('div', 'dw-nv', items), h('div', 'dw-mn', [o.bar || null, bd])])]);
  const win = chrome(o.url || K.url, page, 'dw-win', o.tab || K.tab);
  win.pg = page; win.bd = bd; win.items = items;
  return win;
}

/* ---------- the shop website, seen by a customer ---------- */
// body: the nodes of the page; o.cart: the number on the basket (swap it with win.cart)
export function dwSite(url, body, o = {}) {
  const cart = h('b', 'dw-cn', String(o.cart ?? 0));
  const bar = h('div', 'dw-sh', [h('div', 'dw-sl', [h('i', 'dw-sm'), 'Nhà Thơm', h('small', 0, '(mẫu)')]), h('div', 'dw-snv', ['Nến thơm', 'Tinh dầu', 'Quà tặng', 'Liên hệ'].map(t => h('span', 0, t))), h('span', 'dw-fl'), h('div', 'dw-sk', [ai('cart'), cart])]);
  const win = chrome(url, h('div', 'at dw-site', [bar, h('div', 'dw-sb', body)]), 'dw-win', o.tab || 'Nhà Thơm (mẫu)');
  win.cart = cart;
  return win;
}
// a product page: the picture and the details; add = the basket button, buy = the other button
export function dwProduct(o = {}) {
  const add = h('span', 'dw-sbt', [ai('cart'), 'Thêm vào giỏ']), buy = h('span', 'dw-sbt o', 'Mua ngay');
  const n = h('div', 'dw-pd', [jar(o.hue ?? 34), h('div', 'dw-pi', [h('small', 0, 'Nến thơm · mã NT-001'), h('h5', 0, 'Nến thơm Gỗ đàn hương 180 g'), h('div', 'dw-pr', ['189.000 ₫', h('small', 0, '(giá mẫu)')]),
    h('p', 0, 'Sáp đậu nành, bấc cotton, hũ thủy tinh. Mùi gỗ ấm, hợp phòng khách và phòng ngủ.'), h('div', 'dw-qt', [h('small', 0, 'Số lượng'), h('span', 0, '1')]), h('div', 'dw-sbs', [add, buy])])]);
  n.add = add; n.buy = buy;
  return n;
}
// the page a customer sees after the order or the form: the check mark, the headline, one line
export function dwThanks(title, text, extra) {
  return h('div', 'dw-sbx', [h('i', 'dw-ok', [ai('ok')]), h('h5', 0, title), h('p', 0, text), extra || null]);
}
// the banner that asks for the customer's consent: o = {title, text, buttons: [[text, 'y' (filled) | '']]}
export function dwBanner(o) {
  const btns = o.buttons.map(([t, k]) => h('span', k || '', t));
  const n = h('div', 'dw-ban', [h('div', 0, [h('b', 0, o.title), h('small', 0, o.text)]), h('div', 'dw-bb', btns)]);
  n.btns = btns;
  return n;
}

/* ---------- Tag Assistant (tagassistant.google.com): the page that connects a site, and the screen of a preview session ---------- */
// o: {url, id (the container), state (the chip at the right, win.st), body}
export function dwTa(o) {
  const st = o.state ? h('span', 'dw-ta-st', [dic('ok'), o.state]) : null;
  const top = h('div', 'dw-ta-top', [h('i', 'dw-mk ta', [h('u')]), h('b', 0, 'Tag Assistant'), o.id ? h('span', 'dw-ta-id', o.id) : null, h('span', 'dw-fl'), st]);
  const page = h('div', 'at dw-pg dw-ta', [top, h('div', 'dw-ta-bd', o.body)]);
  const win = chrome(o.url || 'tagassistant.google.com/', page, 'dw-win', 'Tag Assistant');
  win.st = st; win.pg = page;
  return win;
}
// the screen of a session: the messages at the left (o.msgs; o.cur = the index that is chosen at first), the tabs and the body at the right
export function dwTaPane(o) {
  const msgs = o.msgs.map((m, i) => h('div', 'dw-ta-ms' + (i === o.cur ? ' cur' : ''), h('span', 0, m)));
  const tabs = (o.tabs || ['Thẻ', 'Biến', 'Lớp dữ liệu', 'Đồng ý']).map(t => h('span', 'dw-ta-tb' + (t === (o.tab || 'Thẻ') ? ' on' : ''), t));
  const n = h('div', 'dw-ta-pn', [h('div', 'dw-ta-sd', [h('b', 0, 'Tóm tắt'), msgs]), h('div', 'dw-ta-mn', [h('div', 'dw-ta-tabs', tabs), h('div', 'dw-ta-ct', o.body)])]);
  n.msgs = msgs; n.tabs = tabs;
  return n;
}
// a heading of a list ("Thẻ đã kích hoạt" and how many) and a tag of that list (tone g / '' for the chip at the right)
export const dwTaSec = (title, n) => h('div', 'dw-ta-sec', [h('b', 0, title), h('span', 0, String(n))]);
export const dwTaTag = (name, sub, text, tone = '') => h('div', 'dw-ta-tag', [h('span', 0, [h('b', 0, name), h('small', 0, sub)]), dwTag(text, tone)]);

export const mocks = {};
