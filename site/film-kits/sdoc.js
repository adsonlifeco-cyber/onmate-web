// Film kit "sdoc": the work surfaces the strategy videos are drawn in: a slide editor (filmstrip, 16:9 canvas, speaker notes), a whiteboard with sticky notes and frames, a Gantt plan,
// a task board, a 2x2 matrix, a radar, a lane diagram (who does which step), a month calendar, a GA4-like report window and the typography of a document page. A library kit like "atoms":
// it has no screens of its own; the strategy families (tmv, tgv, tdv, txv, tbv ...) build theirs from it. Sample data only; nothing here is a real Google screen, the windows say so. Prefix sy-.
import {h, html, callout} from '../film-kit.js';
import {chrome, wrap} from './core.js';
import {ai, avatar} from './atoms.js';

export const deps = ['atoms'];
export const library = true;

/* ---------- small helpers every strategy screen uses ---------- */
export const syWin = (url, body, title) => chrome(url, body, 'sy-win', title);
// the window and the callout pill, as one scene
export const syOut = (win, sc, tl, at = 7) => wrap([win, callout(sc.callout, tl, sc.callAt ?? at, {right: '24px', bottom: '22px'})]);
// the cursor goes to n at `go`, the row lights up (class cur) and, if `off` is given, goes dim again
export const syPick = (tl, n, go, off, cls = 'cur') => { tl.go(n, go, {px: .3}); tl.on(n, go + .1, cls); if (off) tl.on(n, off, 'off'); return n; };
// a click that lands at t
export const syClick = (tl, n, t, cls = 'cur') => { tl.go(n, t, {click: true, px: .5}); if (cls) tl.on(n, t + .1, cls); return n; };
// text that grows letter by letter: parts = [[text, start, step]], each part goes on from the one before
export const syType = (tl, n, parts) => { let s = ''; const list = [{t: -1, text: ''}]; for (const [add, t0, st = .06] of parts) [...add].forEach((c, i) => { s += c; list.push({t: t0 + i * st, text: s}); }); tl.swap(n, list); };
// a number that counts up to v
export const syCount = (tl, n, v, t, fmt = String) => tl.swap(n, [{t: -1, text: fmt(0)}, ...[.55, .8, .92, .98, 1].map((f, i) => ({t: t + (i + 1) * .14, text: fmt(Math.round(v * f))}))]);
export const syChip = (text, tone = '') => h('span', 'sy-ch ' + tone, text);
export const syKv = (k, v) => h('div', 'sy-kv', [h('small', 0, k), h('b', 0, v)]);

/* ---------- the typography of a document page (put inside gdoc's paper) ---------- */
export const syH = (t, lvl = 1) => h('div', 'sy-h' + lvl, t);
export const syP = (t, cls = '') => h('p', 'sy-p ' + cls, t);
export const syUl = (items, cls = '') => h('ul', 'sy-ul ' + cls, items.map(x => h('li', 0, x)));
export const syBox = (t, tone = 'info', icon = 'info') => h('div', 'sy-bx ' + tone, [ai(icon), h('span', 0, t)]);
// a table inside a document or a slide: head = column names, rows = lists of cells, w = css widths; the result has .trs
export function syTbl(head, rows, w, cls = '') {
  const tpl = w ? w.join(' ') : `repeat(${head.length},1fr)`;
  const line = (cells, c) => h('div', 'sy-tr ' + c, cells.map(x => h('span', 0, x)), {style: `--cols:${tpl}`});
  const trs = rows.map(r => line(r, ''));
  const n = h('div', 'sy-tb ' + cls, [line(head, 'hd'), trs]);
  n.trs = trs;
  return n;
}

/* ---------- a slide editor: o = {name, url, title, slides (labels of the filmstrip), active, notes}; body = the nodes of the open slide ---------- */
const SMENU = ['Tệp', 'Chỉnh sửa', 'Xem', 'Chèn', 'Định dạng', 'Trang chiếu', 'Sắp xếp'];
export function sySlides(o, body) {
  const thumbs = o.slides.map((s, i) => h('div', 'sy-th' + (i === (o.active || 0) ? ' on' : ''), [h('span', 'sy-tn', String(i + 1)), h('div', 'sy-tp', [h('b', 0, s), h('i'), h('i')])]));
  const canvas = h('div', 'sy-cv', body), notes = h('div', 'sy-sn', o.notes || 'Nhấp để thêm ghi chú trình bày');
  const page = h('div', 'at sy-sl', [
    h('div', 'sy-top', [h('i', 'sy-ic sl', [h('b')]), h('div', 'sy-tt', [h('b', 0, o.name), h('span', 'sy-mn', SMENU.map(m => h('em', 0, m)))]), h('span', 'sy-sf'), h('span', 'sy-bt ghost', [ai('eye'), 'Trình chiếu']), h('span', 'sy-bt', 'Chia sẻ')]),
    h('div', 'sy-tool', ['↶', '↷', '⎙', '⌕ Vừa ▾', '|', 'Nền', 'Bố cục ▾', 'Chủ đề', 'Chuyển tiếp'].map(x => h('span', x === '|' ? 'sy-vr' : '', x === '|' ? null : x))),
    h('div', 'sy-mid', [h('div', 'sy-rail', thumbs), h('div', 'sy-stg', [canvas])]),
    notes]);
  return {win: syWin(o.url || 'docs.google.com/presentation', page, o.title || 'Google Trang trình bày'), page, canvas, thumbs, notes};
}
// a few building blocks of a slide: kicker, title, a card with a head and lines
export const syS = (kicker, title, kids, cls = '') => h('div', 'sy-s ' + cls, [kicker ? h('small', 'sy-sk', kicker) : null, title ? h('div', 'sy-s1', title) : null, kids]);
export const syCard = (head, lines, cls = '', sub) => h('div', 'sy-cd ' + cls, [h('b', 0, head), sub ? h('small', 0, sub) : null, lines ? (Array.isArray(lines) ? lines.map(l => h('p', 0, l)) : h('p', 0, lines)) : null]);

/* ---------- a whiteboard: o = {name, url, title, who: [names for the avatars]}; kids = the notes and frames placed on the canvas ---------- */
export function syBoard(o, kids) {
  const cv = h('div', 'sy-bc', kids);
  const page = h('div', 'at sy-bd', [
    h('div', 'sy-top', [h('i', 'sy-ic bd', [h('b')]), h('div', 'sy-tt', [h('b', 0, o.name), h('span', 'sy-mn', [h('em', 0, o.sub || 'Buổi làm việc · 6 người đang xem')])]), h('span', 'sy-sf'),
      h('span', 'sy-av', (o.who || ['Hạnh', 'Long', 'Mai']).map((w, i) => avatar(w, [24, 200, 330, 150][i % 4], 24))), h('span', 'sy-bt', 'Chia sẻ')]),
    h('div', 'sy-bm', [h('div', 'sy-tools', ['↖', '▭', '◯', '╱', 'T', '✎'].map((x, i) => h('span', i === 1 ? 'on' : '', x))), cv, h('div', 'sy-zm', ['−', '100%', '+'].map(x => h('span', 0, x)))])]);
  return {win: syWin(o.url || 'bangtrang.example/ban-lam-viec', page, o.title || 'Bảng trắng'), page, cv};
}
// a sticky note placed at (x, y) of the canvas; color y p b g o v; who = a name for the little avatar
const hue = w => (w.charCodeAt(0) * 7) % 360;
export const syNote = (text, color, who, x, y, w = 116) => h('div', 'sy-nt ' + color, [h('p', 0, text), who ? avatar(who, hue(who), 18) : null], {style: `left:${x}px;top:${y}px;width:${w}px`});
export const syFrame = (label, x, y, w, hh, tone = '') => h('div', 'sy-fr ' + tone, [h('span', 0, label)], {style: `left:${x}px;top:${y}px;width:${w}px;height:${hh}px`});
// any block placed on the canvas at (x, y)
export const syAt = (n, x, y, w) => { n.style.cssText += `;position:absolute;left:${x}px;top:${y}px` + (w ? `;width:${w}px` : ''); return n; };

/* ---------- a Gantt plan: o = {weeks: ['T1' ...], now: week index, lw: width of the label column, rows: [{t, s, grp, bars: [[from, length, tone, text]]}]}; bars wipe in one after another ---------- */
export function syGantt(o, tl, t0 = .4, step = .22) {
  const n = o.weeks.length, st = `--n:${n};--lw:${o.lw || 150}px`;
  const bars = [];
  const rows = o.rows.map((r, i) => h('div', 'sy-gr' + (r.grp ? ' grp' : ''), [
    h('span', 'sy-gl', [h('b', 0, r.t), r.s ? h('small', 0, r.s) : null]),
    h('div', 'sy-gt', (r.bars || []).map(([f, l, tone, text]) => { const b = h('i', 'sy-gb ' + (tone || ''), text || '', {style: `left:${f / n * 100}%;width:${l / n * 100}%`}); if (tl) tl.on(b, t0 + i * step + .2); bars.push(b); return b; }))]));
  const now = o.now != null ? h('i', 'sy-now', null, {style: `left:${o.now / n * 100}%`}) : null;
  const g = h('div', 'sy-gn', [h('div', 'sy-gh', [h('span', 'sy-gl', o.head || 'Việc'), h('div', 'sy-gw', o.weeks.map(w => h('span', 0, w)))]), h('div', 'sy-gb2', [rows, now ? h('div', 'sy-gtr', [now]) : null])], {style: st});
  rows.forEach((r, i) => tl && tl.at(r, t0 + i * step));
  g.rows = rows; g.bars = bars;
  return g;
}

/* ---------- a task board: o = {cols: [{t, tone, cards: [{t, tags: [[text, tone]], who, due}]}]}; cards drop in column by column ---------- */
export function syKanban(o, tl, t0 = .4, step = .16) {
  let k = 0; const cards = [];
  const cols = o.cols.map(c => {
    const cs = c.cards.map(x => {
      const n = h('div', 'sy-kc', [x.tags ? h('div', 'sy-kt', x.tags.map(([t, tone]) => h('i', tone, t))) : null, h('b', 0, x.t), h('div', 'sy-kf', [x.due ? h('span', 'sy-kd', [ai('calendar'), x.due]) : x.note ? h('span', 'sy-kd', x.note) : null, h('span', 'sy-sf'), x.who ? avatar(x.who, hue(x.who), 20) : null])]);
      if (tl) tl.at(n, t0 + (k++) * step);
      cards.push(n); return n;
    });
    return h('div', 'sy-kl ' + (c.tone || ''), [h('div', 'sy-kh', [h('b', 0, c.t), h('em', 0, String(c.cards.length))]), h('div', 'sy-kb', cs)]);
  });
  const n = h('div', 'sy-kn', cols); n.cards = cards; n.cols = cols;
  return n;
}

/* ---------- a 2x2 matrix: o = {xl, yl, q: [top-left, top-right, bottom-left, bottom-right], pts: [{n, t, x, y (0..1, y up), tone}]} ---------- */
export function syMx(o, tl, t0 = .4, step = .3) {
  const pts = o.pts.map((p, i) => { const n = h('div', 'sy-mp ' + (p.tone || ''), [h('b', 0, String(p.n)), p.t ? h('span', 0, p.t) : null], {style: `left:${p.x * 100}%;top:${(1 - p.y) * 100}%`}); if (tl) tl.at(n, t0 + i * step); return n; });
  const n = h('div', 'sy-mx', [h('div', 'sy-mq', o.q.map((q, i) => h('div', 'sy-q' + i, [h('span', 0, q)]))), pts, h('span', 'sy-xl', o.xl), h('span', 'sy-yl', o.yl)]);
  n.pts = pts;
  return n;
}

/* ---------- a radar: o = {axes: [{t, v}], max, ref: [values of a second shape], size}; the shape grows from the centre at t ---------- */
export function syRadar(o, tl, t = .4) {
  const n = o.axes.length, max = o.max || 5, R = 78, cx = 130, cy = 112, ang = i => -Math.PI / 2 + i * 2 * Math.PI / n;
  const P = (i, v) => `${(cx + R * v / max * Math.cos(ang(i))).toFixed(1)},${(cy + R * v / max * Math.sin(ang(i))).toFixed(1)}`;
  const rings = Array.from({length: max}, (_, k) => `<polygon class="sy-rg" points="${o.axes.map((_, i) => P(i, k + 1)).join(' ')}"/>`).join('');
  const spokes = o.axes.map((_, i) => `<line class="sy-rg" x1="${cx}" y1="${cy}" x2="${P(i, max).split(',')[0]}" y2="${P(i, max).split(',')[1]}"/>`).join('');
  const labels = o.axes.map((a, i) => { const x = cx + (R + 14) * Math.cos(ang(i)), y = cy + (R + 14) * Math.sin(ang(i)); return `<text class="sy-rt" x="${x.toFixed(1)}" y="${(y + 3).toFixed(1)}" text-anchor="${Math.abs(x - cx) < 6 ? 'middle' : x > cx ? 'start' : 'end'}">${a.t}</text>`; }).join('');
  const ref = o.ref ? `<polygon class="sy-rf" points="${o.axes.map((_, i) => P(i, o.ref[i])).join(' ')}"/>` : '';
  const dots = o.axes.map((a, i) => `<circle class="sy-rd" cx="${P(i, a.v).split(',')[0]}" cy="${P(i, a.v).split(',')[1]}" r="3.4"/>`).join('');
  const svg = html(`<svg class="sy-rdr" viewBox="0 0 260 224" width="${o.size || 260}" aria-hidden="true">${rings}${spokes}${ref}<polygon class="sy-rs" points="${o.axes.map((a, i) => P(i, a.v)).join(' ')}"/>${dots}${labels}</svg>`);
  const sp = h('span', 'sy-rw', [svg]);
  tl.on(svg.querySelector('.sy-rs'), t); svg.querySelectorAll('.sy-rd').forEach(d => tl.on(d, t + .5));
  if (ref) tl.on(svg.querySelector('.sy-rf'), t - .2);
  return sp;
}

/* ---------- a lane diagram: o = {lanes: [names], steps: [{l, c, t, s, tone: '' | man | wait | ok | bad}], links: [[from, to]] (default: in order), cw, lh, lw} ---------- */
export function syLanes(o, tl, t0 = .4, step = .28) {
  const cw = o.cw || 92, lh = o.lh || 74, lw = o.lw || 66, bw = cw - 16, bh = o.bh || 46, cols = Math.max(...o.steps.map(s => s.c)) + 1, wd = lw + cols * cw, ht = o.lanes.length * lh;
  const pos = s => ({x: lw + s.c * cw + 8, y: s.l * lh + (lh - bh) / 2});
  const links = o.links || o.steps.slice(1).map((_, i) => [i, i + 1]);
  const paths = links.map(([a, b]) => {
    const A = pos(o.steps[a]), B = pos(o.steps[b]), x1 = A.x + bw, y1 = A.y + bh / 2, x2 = B.x, y2 = B.y + bh / 2;
    if (o.steps[b].c === o.steps[a].c) return `<path d="M${A.x + bw / 2} ${A.y + (B.y > A.y ? bh : 0)}V${B.y + (B.y > A.y ? 0 : bh)}" marker-end="url(#syar)"/>`;
    const mx = x2 - (cw - bw) / 2;
    return `<path d="M${x1} ${y1}H${mx}V${y2}H${x2 - 1}" marker-end="url(#syar)"/>`;
  });
  const svg = html(`<svg class="sy-ls" viewBox="0 0 ${wd} ${ht}" width="${wd}" height="${ht}" aria-hidden="true"><defs><marker id="syar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#80868b"/></marker></defs>${paths.join('')}</svg>`);
  [...svg.querySelectorAll(':scope > path')].forEach((p, i) => tl.on(p, t0 + links[i][1] * step - .05));
  const boxes = o.steps.map((s, i) => { const p = pos(s); return tl.at(h('div', 'sy-lb ' + (s.tone || ''), [h('b', 0, s.t), s.s ? h('small', 0, s.s) : null], {style: `left:${p.x}px;top:${p.y}px;width:${bw}px;height:${bh}px`}), t0 + i * step); });
  const lanes = o.lanes.map((l, i) => h('div', 'sy-ln', [h('span', 0, l)], {style: `top:${i * lh}px;height:${lh}px;--lw:${lw}px`}));
  const n = h('div', 'sy-lw', [lanes, svg, boxes], {style: `width:${wd}px;height:${ht}px`});
  n.boxes = boxes;
  return n;
}

/* ---------- a month calendar: o = {title, first (weekday of the 1st, 0 = Monday), days, events: {day: [[text, tone]]}, today} ---------- */
export function syCal(o, tl, t0 = .4, step = .18) {
  const cells = []; let k = 0; const evs = [];
  for (let i = 0; i < 35; i++) {
    const d = i - o.first + 1, ok = d >= 1 && d <= o.days;
    const es = ok && o.events && o.events[d] ? o.events[d].map(([t, tone]) => { const e = h('i', 'sy-ev ' + tone, t); if (tl) tl.at(e, t0 + (k++) * step); evs.push(e); return e; }) : [];
    cells.push(h('div', 'sy-cc' + (ok ? '' : ' x') + (o.today === d ? ' td' : ''), [h('span', 0, ok ? String(d) : ''), es]));
  }
  const n = h('div', 'sy-cl', [h('div', 'sy-cth', [h('b', 0, o.title), h('span', 'sy-sf'), h('span', 'sy-bt ghost', 'Hôm nay'), h('span', 'sy-bt ghost', 'Tháng ▾')]), h('div', 'sy-cw', ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(x => h('span', 0, x))), h('div', 'sy-cg', cells)]);
  n.evs = evs;
  return n;
}

/* ---------- a GA4-like report window: o = {prop, title, range, active (rail), chips}; body = the cards of the report ---------- */
export function syGa(o, body) {
  const page = h('div', 'at sy-ga', [
    h('div', 'sy-gat', [h('i', 'sy-gl2', [h('b'), h('b'), h('b')]), h('b', 0, 'Analytics'), h('span', 'sy-gp', o.prop || 'Nhà Thơm (mẫu) › GA4'), h('span', 'sy-sf'), h('span', 'sy-gs', [ai('search'), 'Thử tìm “phiên theo kênh”']), avatar('Hạnh', 24, 24)]),
    h('div', 'sy-gm', [
      h('div', 'sy-gr2', ['home', 'chart', 'search', 'people', 'gear'].map((k, i) => h('i', i === (o.active ?? 1) ? 'on' : '', [ai(k)]))),
      h('div', 'sy-gc', [h('div', 'sy-gtt', [h('b', 0, o.title), h('span', 'sy-sf'), (o.chips || []).map(c => h('span', 'sy-gch', c)), h('span', 'sy-gch', [ai('calendar'), o.range || '08/09 – 05/10/2026'])]), body])])]);
  return {win: syWin('analytics.google.com/analytics/web', page, 'Google Analytics'), page};
}
// a white card of the report
export const syCardW = (title, kids, cls = '') => h('div', 'sy-gw2 ' + cls, [title ? h('b', 'sy-gwt', title) : null, kids]);

export const mocks = {};
