// Film kit "wpadm": the WordPress admin of the made-up site "Nhà Thơm (mẫu)" re-created in code for the WordPress video of the group Website & Landing Page: the browser window with the admin bar and the
// dark menu (or without them, like the block editor), the title with its button, the little tabs with counts, the list table, the notice with its coloured edge, the box, the buttons and the pills.
// A library kit like "wsite": no screens of its own; the family wpv builds them. Sample data only (WEB_SAMPLE.wp of film-universe.js); the real admin may look different. Prefix wp-.
import {h, html} from '../film-kit.js';
import {chrome} from './core.js';
import {wfIc} from './wsite.js';
import {WEB_SAMPLE} from '../film-universe.js';

export const deps = ['wsite', 'atoms'];
export const library = true;

const W = WEB_SAMPLE.wp;
const ICON = {'Bảng tin': 'dash', 'Bài viết': 'edit', Media: 'image', Trang: 'list', 'Giao diện': 'brush', Plugin: 'plug', 'Thành viên': 'people', 'Công cụ': 'tool', 'Cài đặt': 'gear'};
// a few icons the two libraries do not have
const X = {
  image: 'M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z',
  tool: 'M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z',
  brush: 'M7 14c-1.66 0-3 1.34-3 3 0 1.31-1.16 2-2 2 .92 1.22 2.49 2 4 2 2.21 0 4-1.79 4-4 0-1.66-1.34-3-3-3zm13.71-9.37l-1.34-1.34a.996.996 0 0 0-1.41 0L9 12.25 11.75 15l8.96-8.96a.996.996 0 0 0 0-1.41z',
  plug: 'M16 7V3h-2v4h-4V3H8v4H7c-1.1 0-2 .9-2 2v5.5L9.5 19v2h5v-2l4.5-4.5V9c0-1.1-.9-2-2-2h-1z'
};
export const wpIc = k => X[k] ? html(`<svg class="at-i" viewBox="0 0 24 24" aria-hidden="true"><path d="${X[k]}"/></svg>`) : wfIc(k);

/* ---------- the window: o = {url, active (item of the menu), title, add (button next to the title), bubbles {item: count}, bare (no bar, no menu: the block editor), body, tab}
   The result has .bd (the content), .page and .bub (the red counters by item: tl.on(win.bub.Plugin, t, 'gone')). ---------- */
export function wpWin(o) {
  const bub = {};
  const bar = h('div', 'wp-bar', [h('i', 'wp-w', 'W'), h('span', 0, [wpIc('home'), W.site]), h('span', 'wp-fl'), h('span', 0, ['Chào, ', W.me])]);
  const nav = h('div', 'wp-nv', W.nav.map(l => {
    const n = o.bubbles && o.bubbles[l] ? (bub[l] = h('b', 'wp-bub', String(o.bubbles[l]))) : null;
    return h('div', 'wp-ni' + (l === o.active ? ' here' : ''), [wpIc(ICON[l]), h('span', 0, l), n]);
  }));
  const head = o.title ? h('div', 'wp-hd', [h('h1', 0, o.title), o.add ? h('span', 'wp-b', o.add) : null]) : null;
  const bd = h('div', 'wp-bd', [head, o.body]);
  const page = h('div', 'at wp-site' + (o.bare ? ' bare' : ''), o.bare ? [bd] : [bar, h('div', 'wp-row', [nav, bd])]);
  const win = chrome(o.url, page, 'wp-win', o.tab || `${o.title || W.site} ‹ ${W.site} — WordPress`);
  win.bd = bd; win.page = page; win.bub = bub; win.nav = nav;
  return win;
}

/* ---------- the little tabs with counts: list = [[label, count]], on = the current one; the result has .cnt (the count nodes, for tl.swap) ---------- */
export function wpSub(list, on = 0) {
  const cnt = list.map(([, n]) => h('span', 'wp-sc', `(${n})`));
  const n = h('div', 'wp-sub', list.map(([l], i) => h('span', 'wp-su' + (i === on ? ' on' : ''), [l, ' ', cnt[i]])));
  n.cnt = cnt; n.tabs = [...n.children];
  return n;
}

/* ---------- parts ---------- */
// a button: kind '' (outline), 'p' (blue), 'dis' (grey; add 'ready' to make it blue)
export const wpBtn = (text, kind = '') => h('span', 'wp-b' + (kind ? ' ' + kind : ''), text);
// a notice with a coloured left edge: tone 'ok' | 'warn' | 'err' | 'info'
export const wpNote = (text, tone = 'info', icon = '') => h('div', 'wp-nt is-' + tone, [icon ? wpIc(icon) : null, h('span', 0, text)]);
// a box with a title bar
export const wpBox = (title, body, cls = '') => h('div', 'wp-box ' + cls, [title ? h('h2', 0, title) : null, h('div', 'wp-bx', body)]);
// a pill: tone 'g' (green) | 'o' (orange) | 'r' (red) | 'b' (blue) | '' (grey)
export const wpTag = (text, tone = '') => h('span', 'wp-tg ' + tone, text);
// a check box
export const wpCk = on => h('i', 'wp-ck' + (on ? ' on' : ''));
// a text field (cls 'cur' lights it; 'off' puts it out again). The same 'cur' lights a row, a button or a box: wfPick(tl, n, go, off)
export const wpIn = (text, cls = '') => h('span', 'wp-in ' + cls, text);

/* ---------- the list table: cols = [{h, w (a CSS width), r (right-aligned)}], rows = arrays of cells (text or nodes); the rows come one after the other from t0 every step seconds.
   The result has .trs (the row nodes) and .head (the header). ---------- */
export function wpTable(cols, rows, tl, o = {}) {
  const style = `--cols:${cols.map(c => c.w || '1fr').join(' ')}`;
  const cell = (c, i) => h('div', 'wp-td' + (cols[i] && cols[i].r ? ' r' : ''), c);
  const head = h('div', 'wp-th', cols.map((c, i) => h('div', 'wp-td' + (c.r ? ' r' : ''), c.h)), {style});
  const trs = rows.map((r, i) => {
    const tr = h('div', 'wp-tr' + (o.cls ? ' ' + o.cls : ''), r.map(cell), {style});
    if (o.t0 != null) tl.at(tr, o.t0 + i * (o.step ?? .3));
    return tr;
  });
  const n = h('div', 'wp-tb', [head, h('div', 'wp-rows', trs)]);
  n.trs = trs; n.head = head;
  return n;
}

export const mocks = {};
