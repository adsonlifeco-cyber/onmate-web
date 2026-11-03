// Film kit "lwin": the shared parts of the Looker Studio screens of the Dữ liệu & Phân tích videos (Looker Studio and Dashboard): the report editor and the report as a viewer sees it, the toolbar, the
// pages list, the settings panel, scorecards, day columns, bars, tables, controls, pop-up menus, dialogs and connector cards. A library without screens of its own; the data comes from the videos that
// use it (sample data, "Nhà Thơm" is a made-up shop). Prefix lw-.
import {h, html} from '../film-kit.js';
import {chrome, ico} from './core.js';
import {ai, ICONS} from './atoms.js';

export const deps = ['atoms'];
export const library = true;

const ic = (k, cls = '') => ICONS.includes(k) ? ai(k, cls) : ico(k, cls);
const TOOLS = [['plus', 'Thêm trang'], ['box', 'Thêm dữ liệu'], ['chart', 'Thêm biểu đồ'], ['filter', 'Thêm điều khiển'], ['edit', 'Giao diện']];
export const LW_URL = 'lookerstudio.google.com/reporting/1AbC…/page/p_1';

/* ---------- the window: o = {name, mode ('edit' | 'view'), tool (the button lit in the toolbar), pages (titles), cur, body (nodes of the page), side (a panel), over (a dialog or a menu on top), url, tab, bar} ---------- */
export function lwWin(o) {
  const edit = o.mode !== 'view' && o.mode !== 'home';
  const home = o.mode === 'home', mk = [h('i', 'lw-mk', [h('u'), h('u'), h('u')]), h('span', 'lw-br', 'Looker Studio')];
  const top = h('div', 'lw-top', home ? [...mk, h('span', 'lw-sr', [ic('search'), 'Tìm kiếm']), h('span', 'lw-fl'), h('i', 'lw-av', 'N')]
    : [...mk, h('span', 'lw-nm', o.name), h('span', 'lw-fl'), h('span', 'lw-bt', [ic(edit ? 'eye' : 'edit'), edit ? 'Xem' : 'Chỉnh sửa']), h('span', 'lw-bt p', [ic('people'), 'Chia sẻ']), h('i', 'lw-av', 'N')]);
  const tools = edit ? TOOLS.map(([k, t]) => h('span', 'lw-ti' + (t === o.tool ? ' cur' : ''), [ic(k), t])) : [];
  const bar = edit ? h('div', 'lw-tool', tools) : o.bar || null;
  const left = o.pages ? h('div', 'lw-lf', [h('h6', 0, o.lt || 'Trang'), o.pages.map((t, i) => h('div', 'lw-pgi' + (i === (o.cur || 0) ? ' cur' : ''), [ic('list'), h('span', 0, t)]))]) : null;
  const sheet = h('div', 'lw-sheet', o.body);
  const cv = h('div', 'lw-cv', [sheet]);
  const pg = h('div', 'at lw-pg', [top, bar, h('div', 'lw-row', [left, cv, o.side || null]), o.over || null]);
  const win = chrome(o.url || LW_URL, pg, 'lw-win', o.tab || (o.name || 'Looker Studio') + ' - Looker Studio');
  Object.assign(win, {pg, sheet, cv, tools, left, pageItems: left ? [...left.querySelectorAll('.lw-pgi')] : []});
  return win;
}

/* ---------- the panel on the right: tabs and the rows below them ---------- */
export const lwSide = (title, rows, tab = 0) => h('div', 'lw-rt', [h('div', 'lw-tabs', ['Thiết lập', 'Kiểu'].map((t, i) => h('span', i === tab ? 'cur' : '', t))), title ? h('h5', 0, title) : null, rows]);
export const lwRow = (label, value) => { const n = h('div', 'lw-rw', [h('em', 0, label), h('b', 0, value)]); n.v = n.lastChild; return n; };

/* ---------- the question above the charts, a chart card, scorecards, day columns, bars ---------- */
export const lwQ = text => h('div', 'lw-q', text);
export const lwCh = (title, body, cls = '') => h('div', 'lw-ch' + (cls ? ' ' + cls : ''), [title ? h('h6', 0, title) : null, body]);
export const lwScores = list => {
  const tiles = list.map(([l, v, s]) => h('div', 'lw-sc', [h('em', 0, l), h('b', 0, v), s ? h('small', 0, s) : null]));
  const n = h('div', 'lw-ks', tiles, {style: `--n:${list.length}`});
  n.tiles = tiles;
  return n;
};
export const lwCols = (vals, labels, hi = -1) => {
  const mx = Math.max(...vals), cols = vals.map((v, i) => h('span', 'lw-co' + (i === hi ? ' cur' : ''), [h('b', 0, String(v)), h('u', 0, null, {style: `height:${Math.max(6, Math.round(v / mx * 100))}%`}), h('em', 0, labels[i])]));
  const n = h('div', 'lw-cols', cols);
  n.cols = cols;
  return n;
};
// list: [label, width 0-100, value text]
export const lwBars = list => {
  const rows = list.map(([l, w, v]) => h('div', 'lw-hb', [h('span', 0, l), h('i', 0, [h('u', 0, null, {style: `width:${w}%`})]), h('b', 0, v)]));
  const n = h('div', 'lw-hbs', rows);
  n.rows = rows;
  return n;
};
export const lwLine = (vals, w = 200, hh = 54) => {
  const mx = Math.max(...vals), mn = Math.min(...vals), x = i => 4 + i * (w - 8) / (vals.length - 1), y = v => 4 + (hh - 8) * (1 - (v - mn) / (mx - mn || 1));
  const pts = vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return h('div', 'lw-ln', [html(`<svg viewBox="0 0 ${w} ${hh}" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="#1a73e8" stroke-width="2" stroke-linejoin="round"/></svg>`)]);
};

/* ---------- a table: cols [{t, r (right aligned), w}]; o.num puts "1." "2." in front of the rows (Looker Studio does), o.t0 brings the rows in one after another ---------- */
export function lwTable(cols, rows, tl, o = {}) {
  const all = o.num ? [{t: '', w: '22px'}, ...cols] : cols, tpl = all.map(c => c.w || '1fr').join(' ');
  const line = (vals, cls, i) => h('div', 'lw-tr ' + cls, [...(o.num ? [h('span', 'lw-no', cls ? '' : i + 1 + '.')] : []), ...vals.map((v, j) => h('span', cols[j].r ? 'r' : '', v))], {style: `--cols:${tpl}`});
  const hd = line(cols.map(c => c.t), 'hd'), rs = rows.map((r, i) => { const n = line(r, '', i); if (tl && o.t0 != null) tl.at(n, o.t0 + i * (o.step ?? .18)); return n; });
  const n = h('div', 'lw-tb', [hd, rs]);
  n.rows = rs;
  n.cell = (i, j) => rs[i].children[j + (o.num ? 1 : 0)];
  return n;
}

/* ---------- a control of the report (date range, drop-down), a pop-up menu, a row of the menu ---------- */
export const lwCtl = (label, value, cls = '') => { const n = h('span', 'lw-ctl' + (cls ? ' ' + cls : ''), [h('em', 0, label), h('b', 0, value), ic('down')]); n.v = n.querySelector('b'); return n; };
export const lwPop = (rows, cls = '') => h('div', 'lw-pop' + (cls ? ' ' + cls : ''), rows);
// a row of a menu: o.box puts a tick box in front (on = ticked), o.icon an icon
export const lwOpt = (text, o = {}) => h('p', 'lw-op' + (o.cur ? ' cur' : ''), [o.box ? h('i', 'lw-bx' + (o.on ? ' on' : ''), [ic('ok')]) : null, o.icon ? ic(o.icon) : null, h('span', 0, text)]);

/* ---------- a card for a connector or a page, buttons, tags, a note ---------- */
export const lwCn = (icon, title, sub) => h('div', 'lw-cn', [h('i', 0, [ic(icon)]), h('span', 0, [h('b', 0, title), h('em', 0, sub)])]);
export const lwBtn = (text, tone = '') => h('span', 'lw-bt' + (tone ? ' ' + tone : ''), text);
export const lwTag = (text, tone = '') => h('span', 'lw-tg' + (tone ? ' ' + tone : ''), text);
export const lwNote = (text, tone = '') => h('div', 'lw-nt' + (tone ? ' ' + tone : ''), [ic(tone === 'w' ? 'warn' : 'info'), h('span', 0, text)]);
export const lwSteps = list => h('div', 'lw-stp', list.map(([t, s]) => h('span', 0, [h('b', 0, t), s ? h('em', 0, s) : null])));

/* ---------- a dialog over the page: it covers the whole window and dims it ---------- */
export const lwDlg = (title, body, actions, w = 330) => h('div', 'lw-scrim', [h('div', 'lw-dlg', [h('h4', 0, title), h('div', 'lw-db', body), actions ? h('div', 'lw-da', actions) : null], {style: `width:${w}px`})]);

export const mocks = {};
