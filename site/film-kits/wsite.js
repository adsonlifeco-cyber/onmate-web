// Film kit "wsite": the website of the made-up shop "Nhà Thơm (mẫu)" re-created in code for the videos of the group Website & Landing Page: the browser window with the header of the site, the same
// site on a phone with its bottom bar, a hero with the jar, a section heading, cards, numbered steps, a form whose fields can be typed and show an error under the field, the footer, and the
// result of Google with one ad. A library kit like "atoms": no screens of its own; the families lpv, wcv, wsv, cuv ... build theirs from it. Sample data only; every window and phone carries
// the "dựng lại · dữ liệu mẫu" badge. Prefix wf-.
import {h, html, jar, callout} from '../film-kit.js';
import {chrome, handset, ico, wrap} from './core.js';
import {ai, ICONS} from './atoms.js';

export const deps = ['atoms'];
export const library = true;

// a few icons the two libraries do not have
const X = {
  truck: 'M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
  repeat: 'M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z',
  shield: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z',
  clock: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
  pin: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z'
};
const ic = k => X[k] ? html(`<svg class="at-i" viewBox="0 0 24 24" aria-hidden="true"><path d="${X[k]}"/></svg>`) : ICONS.includes(k) ? ai(k) : ico(k);
export const wfIc = ic;
const NAV = ['Trang chủ', 'Nến thơm', 'Quà tặng', 'Về chúng tôi', 'Liên hệ'];
export const wfLogo = () => h('div', 'wf-lg', [h('i', 'wf-sm'), 'Nhà Thơm', h('small', 0, '(mẫu)')]);

/* ---------- the header of the site: nav = the menu, on = the current item, cta = the button at the right, call = a phone number ---------- */
export function wfHead(o = {}) {
  const nav = o.nav || NAV, cta = o.cta === undefined ? 'Nhận tư vấn' : o.cta;
  const n = h('div', 'wf-hd', [wfLogo(), nav.length ? h('div', 'wf-nv', nav.map(t => h('span', t === o.on ? 'on' : '', t))) : null, h('span', 'wf-fl'),
    o.call ? h('span', 'wf-call', [ic('phone'), o.call]) : null, cta ? h('span', 'wf-cta', cta) : null]);
  n.cta = n.querySelector('.wf-cta');
  return n;
}
// the window of the browser around the site; body = the nodes of the page; the result has .bd (the body) and .cta (the button of the header)
export function wfWin(url, body, o = {}) {
  const head = o.bare ? null : wfHead(o), bd = h('div', 'wf-bd', body);
  const win = chrome(url, h('div', 'at wf-site', [head, bd]), 'wf-win', o.tab || 'Nhà Thơm (mẫu)');
  win.bd = bd; win.cta = head && head.cta; win.head = head;
  return win;
}

/* ---------- the site on a phone: the address bar, the top bar and a fixed bar of buttons [[icon, text, primary]] at the bottom ---------- */
export function wfPhone(body, o = {}) {
  const bar = o.bar ? h('div', 'wf-pb', o.bar.map(([ic0, t, p]) => h('span', p ? 'p' : '', [ic0 ? ic(ic0) : null, t]))) : null;
  const ph = handset(h('div', 'at wf-ph', [
    h('div', 'wf-pu', [ic('lock'), h('span', 0, o.url || 'nhathom.example')]),
    o.top === false ? null : h('div', 'wf-pt', [wfLogo(), h('span', 'wf-fl'), ic('menu')]),
    h('div', 'wf-pg', body), bar]), o.cls || 'center');
  ph.bar = bar; ph.pg = ph.querySelector('.wf-pg');
  return ph;
}

/* ---------- pieces of a page ---------- */
// hero: o = {k (small line above), h, p, btn, btn2 (a second, plain button), hue, note (small line under the button)}; the result has .btn, .btn2, .hd, .note and .pic
export function wfHero(o) {
  const btn = o.btn ? h('span', 'wf-bt', o.btn) : null, btn2 = o.btn2 ? h('span', 'wf-bt alt', o.btn2) : null, title = h('h3', 0, o.h), p = o.p ? h('p', 0, o.p) : null;
  const note = o.note ? h('small', 'wf-nt', o.note) : null, pic = h('div', 'wf-hp', [jar(o.hue ?? 34)]);
  const n = h('div', 'wf-hero', [h('div', 'wf-ht', [o.k ? h('small', 'wf-k', o.k) : null, title, p, btn2 ? h('div', 'wf-brow', [btn, btn2]) : btn, note]), pic]);
  n.btn = btn; n.btn2 = btn2; n.hd = title; n.p = p; n.note = note; n.pic = pic;
  return n;
}
export const wfSec = (k, title, lead) => h('div', 'wf-sx', [k ? h('small', 'wf-k', k) : null, h('h4', 0, title), lead ? h('p', 0, lead) : null]);
// cards: list of [icon, title, text]
export const wfCards = (list, cls = '') => h('div', 'wf-cards ' + cls, list.map(([ic0, t, s]) => h('div', 'wf-cd', [ic0 ? h('i', 'wf-ci', [ic(ic0)]) : null, h('b', 0, t), s ? h('span', 0, s) : null])), {style: `--n:${list.length}`});
// steps: list of [title, text]
export const wfSteps = list => h('div', 'wf-steps', list.map(([t, s], i) => h('div', 'wf-stp', [h('i', 0, String(i + 1)), h('span', 0, [h('b', 0, t), s || ''])])));
export const wfFoot = () => h('div', 'wf-ft', [h('span', 0, [h('b', 0, 'Nhà Thơm (mẫu)'), '123 Đường Mẫu, Quận 1, TP. HCM (địa chỉ mẫu)']), h('span', 0, ['0900 000 000 (số mẫu)', h('br'), 'xinchao@nhathom.example']), h('span', 0, 'Chính sách bảo mật · Điều khoản')]);
// a row of product tiles: ids are hues
export const wfTiles = (list, cls = '') => h('div', 'wf-tiles ' + cls, list.map(([hue, name, price]) => h('div', 'wf-tl', [jar(hue), h('b', 0, name), price ? h('span', 0, price) : null])), {style: `--n:${list.length}`});

/* ---------- a form: fields = [{label, kind ('' | 'sel'), ph, err}]; the typed text arrives with tl.type(f.v, ...), the message with tl.at(f.er, t) ---------- */
export function wfForm(o) {
  const fields = o.fields.map(f => {
    const v = h('span', 'wf-v', ''), er = f.err ? h('small', 'wf-er', [ai('warn'), f.err]) : null;
    const box = h('div', 'wf-in' + (f.kind === 'sel' ? ' sel' : ''), [v, f.ph ? h('em', 0, f.ph) : null, f.kind === 'sel' ? ai('down') : null]);
    const row = h('label', 'wf-f', [h('span', 'wf-fl2', [f.label, f.opt ? h('small', 0, ' (không bắt buộc)') : null]), box, er]);
    return {row, box, v, er};
  });
  const btn = h('span', 'wf-bt wide', o.btn || 'Gửi');
  const n = h('div', 'wf-fm', [o.title ? h('b', 'wf-ftt', o.title) : null, fields.map(f => f.row), btn, o.note ? h('small', 'wf-nt', o.note) : null]);
  n.fields = fields; n.btn = btn;
  return n;
}

/* ---------- Google results page with one ad: o = {query, ad: {name, url, title, desc, lines}} (the ad is the first result) ---------- */
export function wfAd(ad) {
  const t = h('div', 'wf-at', ad.title), d = h('div', 'wf-ad', ad.desc);
  const n = h('div', 'wf-adc', [h('div', 'wf-ah', [h('b', 0, 'Được tài trợ'), h('div', 'wf-ar', [h('i', 'wf-fv', 'N'), h('div', 0, [h('b', 0, ad.name), h('span', 0, ad.url)])])]), t, d,
    ad.lines ? h('div', 'wf-al', ad.lines.map(x => h('span', 0, x))) : null]);
  n.hd = t; n.desc = d;
  return n;
}

/* ---------- an app of the shop in a browser window (the list of leads, the orders, the tests ...): o = {url, tab, brand, logo, prop, nav [[icon, label]], active, title, sub, tools, body}
   The parts of dwin (tables, tiles, tags, notes) can be put in the body: the variables they need are set on .wf-app. ---------- */
export function wfApp(o) {
  const nav = h('div', 'wf-ap-nv', o.nav.map(([i, l]) => h('div', 'wf-ap-ni' + (l === o.active ? ' cur' : ''), [ic(i), h('span', 0, l)])));
  const top = h('div', 'wf-ap-top', [h('i', 'wf-ap-lg', o.logo || 'N'), h('b', 0, o.brand), h('span', 'wf-fl'), o.prop ? h('span', 'wf-ap-pr', o.prop) : null, h('i', 'wf-ap-av', 'N')]);
  const bd = h('div', 'wf-ap-bd', [o.title ? h('div', 'wf-ap-hd', [h('h4', 0, o.title), o.sub ? h('small', 0, o.sub) : null, h('span', 'wf-fl'), o.tools || null]) : null, o.body]);
  const page = h('div', 'at wf-app', [top, h('div', 'wf-ap-row', [nav, bd])]);
  const win = chrome(o.url, page, 'wf-win', o.tab || o.brand);
  win.bd = bd; win.nav = nav; win.page = page;
  return win;
}

/* ---------- helpers the families of the group share ---------- */
const CALL = {right: '24px', bottom: '22px'};
// the window and the note that comes at the end of a scene
export const wfOut = (win, sc, tl, at = 6.4) => wrap([win, callout(sc.callout, tl, sc.callAt ?? at, CALL)]);
// the cursor goes to a row, a tile or a field, which is lit for a moment and then goes back
export const wfPick = (tl, n, go, off, cls = 'cur') => { tl.go(n, go, {px: .3}); tl.on(n, go + .1, cls); if (off) tl.on(n, off, 'off'); };
export const wfPress = (tl, b, t) => { tl.go(b, t, {click: true}); tl.on(b, t + .25, 'press'); };
// a toast at the bottom left of the page, a dark label on the page (style = where), a comment of a sheet
export const wfToast = (text, tl, t) => tl.at(h('div', 'wf-ts', [ic('ok'), h('span', 0, text)]), t);
export const wfTip = (text, tl, t, style) => tl.at(h('div', 'wf-tip', text, {style}), t);
export const wfComment = (who, text, tl, t, cls = '') => tl.at(h('div', 'wf-cm ' + cls, [h('i', 'wf-av', who[0]), h('div', 0, [h('b', 0, who), h('span', 0, text)])]), t);

export const mocks = {};
