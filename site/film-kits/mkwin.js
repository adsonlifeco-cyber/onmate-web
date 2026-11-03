// Film kit "mkwin": the marketplace screens of the made-up shop "Nhà Thơm (mẫu)" for the videos of the group Thương mại điện tử, drawn in code: the seller centre of a marketplace in a browser window (top
// bar, left menu, heading, cards, tabs, tables, figures, fields, stepper, rings), the customer app on a phone (search bar, bottom bar, product card, price), and the small helpers the families share
// (cursor stop, press, toast, label). One library, three skins ("ec" is the admin of the shop's own website, deep green): "sp" (an orange marketplace in the style of Shopee) and "tt" (a pink-red and black short-video shop in the style of TikTok Shop); the skin
// changes only the colours, the corners and the menu. A library kit like "atoms": no screens of its own; the families shpv, ttsv, ecwv, stlv, lsv ... build theirs from it. Nothing is downloaded: the
// logos are drawn approximations. Sample data only; every window and phone carries the "dựng lại · dữ liệu mẫu" badge. Prefix mw-.
import {h, html, callout, jar} from '../film-kit.js';
import {chrome, handset, ico, wrap} from './core.js';
import {ai, ICONS} from './atoms.js';
import {dot3} from '../film-universe.js';

export const deps = ['atoms'];
export const library = true;

// icons the two libraries do not have
const X = {
  truck: 'M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
  heart: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
  store: 'M20 4H4v2h16V4zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6h1zm-9 4H6v-4h6v4z',
  ticket: 'M22 10V6c0-1.1-.9-2-2-2H4c-1.1 0-1.99.9-1.99 2v4c1.1 0 1.99.9 1.99 2s-.89 2-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-4c-1.1 0-2-.9-2-2s.9-2 2-2zm-9 7.5h-2v-2h2v2zm0-4.5h-2v-2h2v2zm0-4.5h-2v-2h2v2z',
  wallet: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
  pin: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z',
  print: 'M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z',
  shield: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z',
  thumb: 'M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z',
  note: 'M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z'
};
const ic = k => X[k] ? html(`<svg class="at-i" viewBox="0 0 24 24" aria-hidden="true"><path d="${X[k]}"/></svg>`) : ICONS.includes(k) ? ai(k) : ico(k);
export const mwIc = ic;
export const shp = n => '₫' + dot3(n);        // the way the orange marketplace writes a price
export const ttp = n => dot3(n) + '₫';        // the way the short-video shop writes it
export const ecp = n => dot3(n) + ' ₫';       // the way the shop's own website writes it
export const mwMoney = (skin, n) => (skin === 'tt' ? ttp : skin === 'ec' ? ecp : shp)(n);

/* ---------- the drawn logos: a rounded square with a letter (orange), a black square with a note and two offset colours ---------- */
export const mwLogo = (skin, size = 18) => skin === 'ec'
  ? h('i', 'mw-lg skin-ec', [h('b', 0, 'N')], {style: `--z:${size}px`})
  : skin === 'tt'
  ? h('i', 'mw-lg skin-tt', [h('b', 0, '♪')], {style: `--z:${size}px`})
  : h('i', 'mw-lg skin-sp', [h('b', 0, 'S')], {style: `--z:${size}px`});

/* ---------- the seller centre in a browser window ---------- */
const NAV = {
  sp: [['truck', 'Vận Chuyển'], ['list', 'Quản Lý Đơn Hàng'], ['box', 'Quản Lý Sản Phẩm'], ['tag', 'Kênh Marketing'], ['chat', 'Chăm Sóc Khách Hàng'], ['wallet', 'Tài Chính'], ['chart', 'Dữ Liệu'], ['gear', 'Thiết Lập Shop']],
  ec: [['home', 'Tổng quan'], ['list', 'Đơn hàng'], ['box', 'Sản phẩm'], ['store', 'Kho hàng'], ['link', 'Kênh bán'], ['wallet', 'Thanh toán'], ['chart', 'Báo cáo'], ['people', 'Khách hàng'], ['gear', 'Cài đặt']],
  tt: [['home', 'Trang chủ'], ['list', 'Đơn hàng'], ['truck', 'Vận chuyển'], ['box', 'Sản phẩm'], ['tag', 'Khuyến mãi'], ['video', 'Video & LIVE'], ['chat', 'Dịch vụ khách hàng'], ['wallet', 'Tài chính'], ['chart', 'Hiệu suất cửa hàng']]
};
export const MW_NAV = NAV;
// o: {url, tab, nav [[icon, label]], active, title, sub, tools, body}; the result has .bd (the body), .nav and .top
export function mwApp(skin, o) {
  const brand = skin === 'tt' ? 'Seller Center' : skin === 'ec' ? 'Nhà Thơm · Quản trị' : 'Kênh Người Bán';
  const nav = h('div', 'mw-nv', (o.nav || NAV[skin]).map(([i, l]) => h('div', 'mw-ni' + (l === o.active ? ' cur' : ''), [ic(i), h('span', 0, l)])));
  const top = h('div', 'mw-top', [mwLogo(skin, 18), h('b', 0, brand), h('span', 'mw-fl'), h('span', 'mw-shop', [h('i', 'mw-sa', 'N'), o.who || 'nhathom_official']), ic('bell')]);
  const bd = h('div', 'mw-bd', [o.title ? h('div', 'mw-hd', [h('h4', 0, o.title), o.sub ? h('small', 0, o.sub) : null, h('span', 'mw-fl'), o.tools || null]) : null, o.body]);
  const page = h('div', 'at mw mw-app skin-' + skin, [top, h('div', 'mw-row', [nav, bd])]);
  const win = chrome(o.url, page, 'mw-win', o.tab || brand);
  win.bd = bd; win.nav = nav; win.top = top;
  return win;
}

/* ---------- the customer app on a phone: o = {top (node), bar (node), cls} ---------- */
export function mwPhone(skin, body, o = {}) {
  const pg = h('div', 'mw-pg', body);
  const app = h('div', 'at mw mw-ph skin-' + skin + (o.dark ? ' dark' : ''), [o.top || null, pg, o.bar || null]);
  const ph = handset(app, o.cls || 'left');
  ph.pg = pg; ph.bar = o.bar; ph.top = o.top; ph.app = app;
  return ph;
}

/* ---------- the small parts of a seller page ---------- */
export const mwBtn = (text, tone = '', icon) => h('span', 'mw-bt' + (tone ? ' ' + tone : ''), [icon ? ic(icon) : null, text]);
export const mwTag = (text, tone = '') => h('span', 'mw-tag' + (tone ? ' ' + tone : ''), text);
export const mwCard = (title, body, o = {}) => h('div', 'mw-cd' + (o.cls ? ' ' + o.cls : ''), [title ? h('div', 'mw-ct', [h('b', 0, title), o.sub ? h('small', 0, o.sub) : null, o.tools ? [h('span', 'mw-fl'), o.tools] : null]) : null, body]);
export const mwNote = (text, tone = '', icon = 'info') => h('div', 'mw-nt ' + tone, [ic(icon), h('span', 0, text)]);
export const mwPic = (hue = 34, size = 30) => h('i', 'mw-pic', [jar(hue)], {style: `--z:${size}px`});
// a product line: picture, name, a small grey line
export const mwItem = (hue, name, meta, size = 30) => h('div', 'mw-it', [mwPic(hue, size), h('div', 0, [h('b', 0, name), meta ? h('small', 0, meta) : null])]);
// tabs with a count: [['Tất cả', 14], ['Cần xử lý', 4]]; active = index
export const mwTabs = (list, active = 0) => {
  const n = h('div', 'mw-tabs', list.map((t, i) => h('span', i === active ? 'on' : '', Array.isArray(t) ? [t[0], t[1] != null ? h('em', 0, ' (' + t[1] + ')') : null] : t)));
  n.items = [...n.children];
  return n;
};
// cols: [{h, w, r}], rows: arrays of text/nodes; o: {tl, t0, step, cls}; the result has .rows
export const mwTable = (cols, rows, o = {}) => {
  const tpl = cols.map(c => c.w || '1fr').join(' ');
  const line = (cells, cls, i) => {
    const n = h('div', 'mw-tr ' + cls, cells.map((c, k) => h('span', cols[k].r ? 'r' : '', c)), {style: `--cols:${tpl}`});
    if (o.tl && i != null) o.tl.at(n, (o.t0 ?? 0) + i * (o.step ?? .18));
    return n;
  };
  const head = line(cols.map(c => c.h), 'head');
  const body = rows.map((r, i) => line(r, '', i));
  const n = h('div', 'mw-tb ' + (o.cls || ''), [head, body]);
  n.rows = body;
  return n;
};
// a row of numbers: list of [label, value, tone, sub]
export const mwStats = list => h('div', 'mw-sts', list.map(([l, v, tone, s]) => h('div', 'mw-st' + (tone ? ' ' + tone : ''), [h('small', 0, l), h('b', 0, v), s ? h('em', 0, s) : null])), {style: `--n:${list.length}`});
// a field: o = {value, ph, sel, area, hint, req, bad}; the result has .v (the typed text) and .box
export const mwField = (label, o = {}) => {
  const v = h('span', 'mw-v', o.value || ''), box = h('div', 'mw-in' + (o.sel ? ' sel' : '') + (o.area ? ' area' : '') + (o.bad ? ' bad' : ''), [v, o.ph ? h('em', 0, o.ph) : null, o.sel ? ai('down') : null]);
  const n = h('label', 'mw-f', [h('span', 'mw-fl2', [o.req ? h('i', 0, '* ') : null, label]), box, o.hint ? h('small', o.bad ? 'bad' : '', o.hint) : null]);
  n.v = v; n.box = box;
  return n;
};
// a horizontal stepper: [{t, s, done, on}]
export const mwSteps = list => h('div', 'mw-sp', list.map((x, i) => h('div', 'mw-s' + (x.done ? ' done' : '') + (x.on ? ' on' : ''), [h('i', 0, x.done ? [ai('ok')] : String(i + 1)), h('b', 0, x.t), x.s ? h('small', 0, x.s) : null])));
// a ring: pct 0..100 and the words in the middle
export const mwRing = (pct, big, small, size = 74) => h('div', 'mw-ring', [h('b', 0, big), small ? h('small', 0, small) : null], {style: `--p:${pct};--z:${size}px`});
export const mwBar = (pct, tone = '') => h('i', 'mw-br' + (tone ? ' ' + tone : ''), [h('u', 0, null, {style: `width:${pct}%`})]);
// a checklist row: done = ticked
export const mwTodo = (text, done, sub) => h('div', 'mw-td' + (done ? ' done' : ''), [h('i', 0, done ? [ai('ok')] : null), h('span', 0, [h('b', 0, text), sub ? h('small', 0, sub) : null])]);

/* ---------- the customer side ---------- */
// the price line of a card: now, before, discount
export const mwPrice = (skin, now, was) => h('div', 'mw-pr', [h('b', 0, mwMoney(skin, now)), was ? h('s', 0, mwMoney(skin, was)) : null, was ? h('em', 0, '-' + Math.round((1 - now / was) * 100) + '%') : null]);
// a product card of a two-column grid: o = {hue, name, now, was, rate, sold, mall, ship}
export const mwCardP = (skin, o) => h('div', 'mw-pd', [h('div', 'mw-pi', [jar(o.hue ?? 34), o.mall ? h('span', 'mw-ml', o.mall) : null]), h('div', 'mw-pn', o.name), mwPrice(skin, o.now, o.was),
  h('div', 'mw-pm', [o.rate ? h('span', 0, [ic('star'), o.rate]) : null, o.sold ? h('span', 0, 'Đã bán ' + o.sold) : null]), o.ship ? h('div', 'mw-pf', o.ship) : null]);
// the header of the orange app: a search box with a cart and a chat; q = the words in the box
export const mwSpTop = (q, o = {}) => {
  const v = h('span', 'mw-v', q || '');
  const n = h('div', 'mw-sph', [o.back ? ic('back') : null, h('div', 'mw-sbx', [ic('search'), v, o.cam ? ic('lens') : null]), h('span', 'mw-ib', [ic('cart'), o.cart ? h('em', 0, String(o.cart)) : null]), h('span', 'mw-ib', [ic('chat'), h('em', 0, '3')])]);
  n.v = v; n.cartB = n.querySelectorAll('.mw-ib')[0];
  return n;
};
// the bottom bar of the orange app
export const mwSpTabs = (active = 0) => h('div', 'mw-spt', ['Trang chủ', 'Mall', 'Live & Video', 'Thông báo', 'Tôi'].map((t, i) => h('span', i === active ? 'on' : '', [ic(['home', 'store', 'video', 'bell', 'person'][i]), t])));
// a bar of buttons at the bottom of a page: [[icon, text, tone]]
export const mwBuyBar = list => h('div', 'mw-bb', list.map(([i, t, tone]) => h('span', 'mw-bbi' + (tone ? ' ' + tone : ''), [i ? ic(i) : null, t])));

/* ---------- helpers the families share ---------- */
const CALL = {right: '24px', bottom: '22px'};
export const MW_PCALL = {right: '24px', bottom: '96px'};
// the window (or the phone) and the note that comes at the end of a scene
export const mwOut = (win, sc, tl, at = 6.4, style) => wrap([win, callout(sc.callout, tl, sc.callAt ?? at, style || (win.classList.contains('pf-phone') ? MW_PCALL : CALL))]);
// the cursor goes to a row, a tile or a field, which is lit for a moment and then goes back
export const mwPick = (tl, n, go, off, cls = 'cur', px = .3) => { tl.go(n, go, {px}); tl.on(n, go + .1, cls); if (off) tl.on(n, off, 'off'); };
export const mwPress = (tl, b, t) => { tl.go(b, t, {click: true}); tl.on(b, t + .25, 'press'); };
// a dark toast at the bottom of the page, a dark label (style = where) and a message bubble
export const mwToast = (text, tl, t) => tl.at(h('div', 'mw-ts', [ic('ok'), h('span', 0, text)]), t);
export const mwTip = (text, tl, t, style) => tl.at(h('div', 'mw-tip', text, {style}), t);
// a chat bubble: me = the shop
export const mwMsg = (text, me, tl, t) => tl.at(h('div', 'mw-mg' + (me ? ' me' : ''), text), t);
// the notes beside a phone: [[icon, title, text]], each one comes in turn; mwLit lights one of them while the cursor is on the part it talks about
export const mwSide = (list, tl, t0 = 1.6, step = 1) => {
  const n = h('div', 'mw-sd', list.map(([i, t, s], k) => tl.at(h('div', 'mw-sc', [h('i', 0, [ic(i)]), h('div', 0, [h('b', 0, t), h('small', 0, s)])]), t0 + k * step)));
  n.tl = tl;
  return n;
};
export const mwLit = (side, k, t, off) => { const c = side.children[k]; side.tl.on(c, t, 'cur'); if (off) side.tl.on(c, off, 'off'); };
// the phone, the notes beside it and the note that comes at the end of the scene
export const mwSideOut = (ph, side, sc, tl, at = 6.4) => wrap([ph, side, callout(sc.callout, tl, sc.callAt ?? at, {right: '24px', bottom: '30px'})]);

export const mocks = {};
