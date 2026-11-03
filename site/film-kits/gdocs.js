// Film kit "gdocs": the Google-looking windows the SEO videos are drawn in: a spreadsheet (grid, row numbers, tabs, dropdown chips), a document page, the Google results page
// (search box, tabs, a result with its address, title, stars, price and description, a product row) and the "place" block with its small map. A library kit like "atoms": it has
// no screens of its own, the SEO families (seomap, kwsheet, techseo, onpage, local) build theirs from it. Sample data only; nothing here is a real Google screen, the windows say so.
import {h} from '../film-kit.js';
import {chrome, ico} from './core.js';
import {ai} from './atoms.js';

export const deps = ['atoms'];
export const library = true;

const G = [['G', '#4285f4'], ['o', '#ea4335'], ['o', '#fbbc05'], ['g', '#4285f4'], ['l', '#34a853'], ['e', '#ea4335']];
// the Google wordmark in plain letters (not the logo file)
export const gword = cls => h('span', 'gd-gw ' + (cls || ''), G.map(([c, col]) => h('i', 0, c, {style: `color:${col}`})));
export const stars = n => h('span', 'gd-st', '★★★★★', {title: n});

// a dropdown chip of a spreadsheet cell: tone = ok / warn / bad / info / muted
export const gchip = (text, tone = 'muted') => h('span', 'gd-chip ' + tone, text);

const MENU = ['Tệp', 'Chỉnh sửa', 'Xem', 'Chèn', 'Định dạng', 'Dữ liệu'];

/* ---------- a spreadsheet grid: o = {head, rows, w (css widths of the columns), r (indexes of right-aligned columns), total (rows shown, filler rows after the data)}
   rows[i] is a list of cells (text or nodes); the result gives the grid and its row elements so a screen can animate them ---------- */
export function ggrid(o) {
  const cols = o.head.map((_, i) => String.fromCharCode(65 + i)), right = o.r || [];
  const cell = (c, j) => h('span', 'gd-c' + (right.includes(j) ? ' r' : ''), c);
  const row = (cells, no, hd) => h('div', 'gd-r' + (hd ? ' hd' : ''), [h('span', 'gd-n', String(no)), cells.map(cell)]);
  const head = row(o.head, 1, true), rows = o.rows.map((r, i) => row(r, i + 2));
  const fill = Array.from({length: Math.max(0, (o.total || 8) - o.rows.length - 1)}, (_, i) => row(o.head.map(() => ''), o.rows.length + i + 2));
  const grid = h('div', 'gd-sh', [h('div', 'gd-r gd-lt', [h('span', 'gd-n'), cols.map(c => h('span', 'gd-c', c))]), head, rows, fill], {style: `--cols:${o.w.join(' ')}`});
  return {grid, rows, head};
}

/* ---------- a spreadsheet window: o = {name, tabs, active, ref, fx, url, title, grid (a ready-made grid, else ggrid(o))} ---------- */
export function gsheet(o) {
  const g = o.grid ? {grid: o.grid, rows: [], head: null} : ggrid(o);
  const tabs = h('div', 'gd-bt', [h('i', 'gd-pl', [ai('plus')]), (o.tabs || ['Trang tính 1']).map((t, i) => h('span', 'gd-tab' + (i === (o.active || 0) ? ' on' : ''), t))]);
  const page = h('div', 'at gd-pg gd-sp', [
    h('div', 'gd-tb', [h('i', 'gd-ic gs', [h('b')]), h('div', 'gd-tt', [h('b', 0, o.name), h('span', 'gd-mn', MENU.map(m => h('em', 0, m)))]), h('span', 'gd-sf'), h('span', 'gd-shr', 'Chia sẻ')]),
    h('div', 'gd-fx', [h('span', 'gd-ref', o.ref || 'A1'), h('i', 'gd-fi', 'fx'), h('span', 'gd-fq', o.fx || '')]),
    g.grid, tabs]);
  return {win: chrome(o.url || 'docs.google.com/spreadsheets', page, 'gd-win', o.title || 'Google Trang tính'), rows: g.rows, head: g.head, grid: g.grid, page, tabs: [...tabs.children].slice(1)};
}

/* ---------- a spreadsheet scene from a spec: the rows come in one by one, then the cursor walks the steps.
   o = the options of gsheet; steps = [{t, r, c, ref, fx, to}]: at t the cursor reaches rows[r], column c; ref and fx fill the cell reference and the formula bar;
   to = a new text for the cell (swapped 0.4 s later, the cell must hold plain text). A row is visited once, in one go. ---------- */
export function gwalk(o, tl, steps, t0 = .3, gap = .22) {
  const s = gsheet({...o, ref: steps[0].ref, fx: steps[0].fx});
  s.rows.forEach((row, i) => tl.at(row, t0 + i * gap));
  const list = k => [{t: -1, text: steps[0][k]}, ...steps.slice(1).map(x => ({t: x.t, text: x[k]}))];
  tl.swap(s.page.querySelector('.gd-ref'), list('ref')); tl.swap(s.page.querySelector('.gd-fq'), list('fx'));
  steps.forEach((x, i) => {
    const row = s.rows[x.r], cl = row.children[x.c + 1], prev = steps[i - 1];
    tl.go(cl, x.t - .1, {px: .4, click: i > 0});
    if (prev && prev.r !== x.r) { tl.on(s.rows[prev.r], x.t - .2, 'gone'); tl.on(s.rows[prev.r].children[prev.c + 1], x.t - .2, 'gone'); }
    if (!prev || prev.r !== x.r) tl.on(row, x.t, 'cur');
    tl.on(cl, x.t, 'cur');
    if (x.to) tl.swap(cl, [{t: -1, text: cl.textContent}, {t: x.t + .4, text: x.to}]);
  });
  return s;
}

/* ---------- a document: o = {name, url, title}; body = the nodes of the page ---------- */
export function gdoc(o, body) {
  const page = h('div', 'at gd-pg gd-dc', [
    h('div', 'gd-tb', [h('i', 'gd-ic gd', [h('b')]), h('div', 'gd-tt', [h('b', 0, o.name), h('span', 'gd-mn', [...MENU.slice(0, 5).map(m => h('em', 0, m))])]), h('span', 'gd-sf'), h('span', 'gd-shr', 'Chia sẻ')]),
    h('div', 'gd-pp', [h('div', 'gd-paper', body)])]);
  return chrome(o.url || 'docs.google.com/document', page, 'gd-win', o.title || 'Google Tài liệu');
}

/* ---------- the Google results page: the search box and tabs, then the body (a list of results) ---------- */
const TABS = ['Tất cả', 'Hình ảnh', 'Mua sắm', 'Video', 'Tin tức', 'Bản đồ'];
export function gserp(o, body) {
  const q = h('span', 'gd-q', o.query);
  const page = h('div', 'at gd-pg gd-se', [
    h('div', 'gd-sb', [gword('sm'), h('div', 'gd-box', [q, h('span', 'gd-sf'), ico('mic'), ico('lens'), ico('search')])]),
    h('div', 'gd-ts', TABS.map((t, i) => h('span', 'gd-t' + (i === (o.tab || 0) ? ' on' : ''), t))),
    o.count ? h('div', 'gd-cn', o.count) : null,
    h('div', 'gd-bd', body)]);
  return {win: chrome('google.com/search', page, 'gd-win', 'Google'), q, page};
}

// one result: name and address on top, the blue title, the optional line of stars / price / stock, then the description
export function gres(r, cls = '') {
  const info = r.rate ? h('div', 'gd-rr', [h('b', 0, r.rate), stars(r.rate), h('span', 0, `(${r.n})`), r.price ? h('em', 0, r.price) : null, r.stock ? h('span', 'gd-sk', r.stock) : null]) : null;
  const t = h('div', 'gd-rt', r.title), d = h('div', 'gd-rd', r.desc);
  const n = h('div', 'gd-res ' + cls, [h('div', 'gd-rh', [h('i', 'gd-fv', r.name[0]), h('div', 'gd-ru', [h('b', 0, r.name), h('span', 0, r.url)]), h('i', 'gd-dt', [ico('dots')])]), t, info, d]);
  return {n, title: t, desc: d, info};
}

// a row of product cards (the shopping block above the results)
export const gproducts = list => h('div', 'gd-pr', list.map(([name, price, shop, rate, n]) => h('div', 'gd-pc', [
  h('i', 'gd-pi', [h('b'), h('em')]), h('b', 'gd-pn', name), h('span', 'gd-pp2', price), h('span', 'gd-ps', shop), h('span', 'gd-pq', [stars(rate), ` ${rate} (${n})`])])));

// the "places" block: a small map with numbered pins and a list of places [name, rating, reviews, kind, hours, open, ours]
export function gpack(places, cls = '') {
  const map = h('div', 'gd-mp', [h('i', 'rd a'), h('i', 'rd b'), h('i', 'rd c'), h('i', 'pk'), h('i', 'wt'), places.map((p, i) => h('i', 'pn n' + (i + 1) + (p[6] ? ' me' : ''), String(i + 1)))]);
  const items = places.map(p => h('div', 'gd-pl2' + (p[6] ? ' me' : ''), [
    h('b', 'gd-pt', p[0]), h('div', 'gd-pq2', [h('b', 0, p[1]), stars(p[1]), h('span', 0, `(${p[2]})`)]), h('div', 'gd-pk', p[3]), h('div', 'gd-ph' + (p[5] ? ' op' : ' cl'), p[4]),
    h('div', 'gd-pb', [h('span', 0, 'Trang web'), h('span', 0, 'Chỉ đường')])]));
  return {n: h('div', 'gd-pack ' + cls, [map, h('div', 'gd-pls', items)]), items, map};
}

export const mocks = {};
