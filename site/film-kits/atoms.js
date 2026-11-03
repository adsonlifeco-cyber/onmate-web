// Film kit "atoms": the small interface pieces every simulated screen is put together from (tables, figure cards, line / bar / funnel /
// donut charts, form fields, buttons, a dialog, a side rail, tabs, a toast). A platform kit lists it in `deps` and imports what it needs, so a
// new screen is data + layout. Pieces take an optional Timeline `tl` and a start time `t`: with them they appear and animate when the video
// reaches that moment, without them they are drawn finished. Colours come from the CSS variables of atoms.css (--a accent, --tx, --mu, --bd...).
import {h, html, nf, clamp} from '../film-kit.js';
import {initials} from './core.js';

export const deps = [];
export const library = true; // no screens of its own

/* ---------- a few more 24px icons (the core has the ones every platform needs) ---------- */
const P = {
  chart: 'M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z',
  people: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
  person: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
  mail: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
  list: 'M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z',
  bell: 'M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z',
  filter: 'M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z',
  download: 'M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z',
  calendar: 'M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z',
  cart: 'M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z',
  box: 'M20.54 5.23l-1.39-1.68C18.88 3.21 18.47 3 18 3H6c-.47 0-.88.21-1.16.55L3.46 5.23C3.17 5.57 3 6.02 3 6.5V19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6.5c0-.48-.17-.93-.46-1.27zM12 17.5L6.5 12H10v-2h4v2h3.5L12 17.5zM5.12 5l.81-1h12l.94 1H5.12z',
  star: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
  link: 'M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z',
  eye: 'M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z',
  edit: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
  trash: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
  trend: 'M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z',
  chat: 'M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z',
  dash: 'M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z',
  code: 'M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z',
  tag: 'M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z',
  info: 'M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z',
  warn: 'M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z',
  sync: 'M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z',
  down: 'M7 10l5 5 5-5z',
  right: 'M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
  ok: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
  x: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  search: 'M15.5 14h-.79l-.28-.27A6.47 6.47 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
  home: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
  gear: 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65A.488.488 0 0014 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z'
};
export const ai = (k, cls = '') => html(`<svg class="at-i ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[k]}"/></svg>`);
export const ICONS = Object.keys(P);

const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const NS = 'http://www.w3.org/2000/svg';
let UID = 0;
const when = (n, tl, t, cls) => { if (tl && t != null) tl.on(n, t, cls); else if (cls) n.classList.add(cls); return n; }; // timed class, or set now
const show = (n, tl, t) => { if (tl && t != null) tl.at(n, t); return n; }; // fade the piece in at t (class "t")
const cell = v => (v != null && v.nodeType ? v : document.createTextNode(v == null ? '' : String(v)));

/* ---------- small things ---------- */
export const pill = (text, tone = 'muted') => h('span', 'at-pill ' + tone, text);
export const avatar = (name, hue = 210, size = 28) => h('i', 'at-av', initials(name), {style: `--h:${hue};--s:${size}px`});
export const spark = (vals, color = 'var(--a)', w = 64, hh = 22) => {
  const max = Math.max(...vals), min = Math.min(...vals), span = max - min || 1;
  const pts = vals.map((v, i) => `${(i / (vals.length - 1) * (w - 2) + 1).toFixed(1)},${(hh - 2 - (v - min) / span * (hh - 4)).toFixed(1)}`).join(' ');
  return html(`<svg class="at-spark" viewBox="0 0 ${w} ${hh}" width="${w}" height="${hh}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>`);
};
export const progress = (p, tl, t, tone = '') => { const n = h('div', 'at-prog ' + tone, [h('i', 0, null, {style: `--p:${clamp(p) * 100}%`})]); return when(n, tl, t, 'on'); };

/* ---------- figure cards ---------- */
// o: {label, value | to + fmt (counts up), delta: '+12%', up: true|false, sub, spark: [numbers], color}
export const kpi = (o, tl, t) => {
  const val = h('b', 'at-kv', o.value ?? (o.fmt || String)(o.to));
  if (tl && t != null && o.to != null) tl.swap(val, [0, .55, .8, .92, .98, 1].map((f, i) => ({t: i ? t + i * .16 : -1, text: (o.fmt || String)(o.to * f)})));
  const n = h('div', 'at-kpi' + (o.sel ? ' sel' : ''), [
    h('span', 'at-kl', o.label), val,
    o.delta ? h('span', 'at-kd ' + (o.up === false ? 'dn' : 'up'), (o.up === false ? '▼ ' : '▲ ') + o.delta) : null,
    o.sub ? h('span', 'at-ks', o.sub) : null,
    o.spark ? h('span', 'at-ksp', [spark(o.spark, o.color)]) : null
  ]);
  return show(n, tl, t);
};
export const kpis = (list, tl, t0 = 0, step = .22, cls = '') => h('div', 'at-kpis ' + cls, list.map((o, i) => kpi(o, tl, t0 + i * step)), {style: `--n:${list.length}`});

/* ---------- table ----------
   cols: [{k: 'key', t: 'Heading', r: true (right aligned), w: '1.4fr', f: (value, row) => text | node}]  rows: [{key: value}]
   total: a row for the bottom line · sel: index of a row to mark, selAt: time · the element has .rows (the row nodes) for cursor targets */
export const table = (o, tl) => {
  const cols = o.cols, tpl = cols.map(c => c.w || '1fr').join(' ');
  const line = (row, cls) => h('div', 'at-tr ' + cls, cols.map(c => h('span', (c.r ? 'r ' : '') + (c.k === cols[0].k ? 'k' : ''), cell(c.f && cls !== 'head' ? c.f(row[c.k], row) : row[c.k]))), {style: `--cols:${tpl}`});
  const head = line(Object.fromEntries(cols.map(c => [c.k, c.t])), 'head');
  const rows = o.rows.map((r, i) => show(line(r, o.sel === i ? 'sel' : ''), tl, tl ? (o.t0 ?? 0) + i * (o.step ?? .18) : null));
  const tot = o.total ? show(line(o.total, 'tot'), tl, tl ? (o.t0 ?? 0) + o.rows.length * (o.step ?? .18) : null) : null;
  if (tl && o.sel != null && o.selAt != null) tl.on(rows[o.sel], o.selAt, 'sel');
  const n = h('div', 'at-tbl ' + (o.cls || ''), [head, rows, tot]);
  n.rows = rows;
  return n;
};

/* ---------- charts ---------- */
const niceMax = v => { const p = 10 ** Math.floor(Math.log10(Math.max(v, 1))); return ([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(x => x * p >= v) || 10) * p; };
const short = v => v >= 1e9 ? +(v / 1e9).toFixed(1) + ' tỷ' : v >= 1e6 ? +(v / 1e6).toFixed(1) + ' tr' : v >= 1e3 ? +(v / 1e3).toFixed(1) + 'k' : String(+v.toFixed(1));
export const shortNum = short;
// o: {series: [{name, vals, color, area}], labels: ['01/09', ...], w, h, yfmt, mark: {i, series, text, t}, t, dur}
export const lineChart = (o, tl, t) => {
  const W = o.w || 620, H = o.h || 210, L = 46, R = 12, T = 12, B = 26, pw = W - L - R, ph = H - T - B, n = Math.max(...o.series.map(s => s.vals.length));
  const max = niceMax(Math.max(...o.series.flatMap(s => s.vals))), yf = o.yfmt || short;
  const X = i => L + (n > 1 ? i / (n - 1) : .5) * pw, Y = v => T + ph - v / max * ph;
  const id = 'atg' + (++UID);
  const grid = [0, 1, 2, 3, 4].map(k => `<line x1="${L}" x2="${W - R}" y1="${(T + ph - ph * k / 4).toFixed(1)}" y2="${(T + ph - ph * k / 4).toFixed(1)}" class="at-gl"/><text x="${L - 7}" y="${(T + ph - ph * k / 4 + 3.5).toFixed(1)}" class="at-gt" text-anchor="end">${esc(yf(max * k / 4))}</text>`).join('');
  const lab = (o.labels || []).map((l, i, a) => i % Math.ceil(a.length / 6) === 0 ? `<text x="${X(i).toFixed(1)}" y="${H - 7}" class="at-gt" text-anchor="middle">${esc(l)}</text>` : '').join('');
  const defs = o.series.map((s, i) => s.area ? `<linearGradient id="${id}-${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.color}" stop-opacity=".28"/><stop offset="1" stop-color="${s.color}" stop-opacity="0"/></linearGradient>` : '').join('');
  const pts = s => s.vals.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`);
  const svg = html(`<svg class="at-ch" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(o.label || 'Biểu đồ đường')}"><defs>${defs}</defs>${grid}${lab}${o.series.map((s, i) => (s.area ? `<polygon class="at-ar" points="${L},${T + ph} ${pts(s).join(' ')} ${X(s.vals.length - 1).toFixed(1)},${T + ph}" fill="url(#${id}-${i})"/>` : '') + `<polyline class="at-ln" pathLength="1" points="${pts(s).join(' ')}" fill="none" stroke="${s.color}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`).join('')}</svg>`);
  const lines = [...svg.querySelectorAll('.at-ln')], areas = [...svg.querySelectorAll('.at-ar')];
  lines.forEach((p, i) => when(p, tl, t == null ? null : t + i * .25, 'on'));
  areas.forEach(a => when(a, tl, t == null ? null : t + .5, 'on'));
  if (o.mark) {
    const s = o.series[o.mark.series || 0], i = o.mark.i, cx = X(i), cy = Y(s.vals[i]), txt = o.mark.text, tw = Math.max(70, txt.length * 6.4 + 16), tx = clamp(cx - tw / 2, L, W - R - tw);
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'at-tip');
    g.innerHTML = `<line x1="${cx}" x2="${cx}" y1="${T}" y2="${T + ph}" class="at-gl dash"/><circle cx="${cx}" cy="${cy}" r="4.5" fill="#fff" stroke="${s.color}" stroke-width="2.2"/><rect x="${tx}" y="${Math.max(2, cy - 38)}" width="${tw}" height="24" rx="6" class="at-tipbg"/><text x="${tx + tw / 2}" y="${Math.max(2, cy - 38) + 16}" text-anchor="middle" class="at-tipt">${esc(txt)}</text>`;
    svg.append(g);
    when(g, tl, o.mark.t ?? (t == null ? null : t + 1.2), 'on');
  }
  const legend = o.series.length > 1 || o.legend ? h('div', 'at-leg', o.series.map(s => h('span', 0, [h('i', 0, null, {style: `background:${s.color}`}), s.name]))) : null;
  return h('div', 'at-chart', [svg, legend]);
};

// horizontal bars (dir 'h') or columns (dir 'v'): o: {bars: [{label, v, color, note}], vfmt, max, dir}
export const barChart = (o, tl, t0 = 0, step = .2) => {
  const max = o.max || niceMax(Math.max(...o.bars.map(b => b.v))), vf = o.vfmt || nf, v = o.dir === 'v';
  const items = o.bars.map((b, i) => {
    const bar = h('i', 'at-bar', null, {style: `--w:${(b.v / max * 100).toFixed(1)}%;background:${b.color || 'var(--a)'}`});
    const n = v
      ? h('div', 'at-col', [h('span', 'at-cv', vf(b.v)), h('div', 'at-cw', [bar]), h('span', 'at-cl', b.label)])
      : h('div', 'at-row', [h('span', 'at-rl', b.label), h('div', 'at-rw', [bar]), h('span', 'at-rv', vf(b.v)), b.note ? h('span', 'at-rn', b.note) : null]);
    return when(n, tl, tl ? t0 + i * step : null, 'on');
  });
  return h('div', 'at-bars ' + (v ? 'v' : 'h'), items);
};

// funnel: o: {steps: [{label, v}], vfmt}; each bar is relative to the first, the rate to the step before it is printed between
export const funnel = (o, tl, t0 = 0, step = .3) => {
  const vf = o.vfmt || nf, first = o.steps[0].v;
  return h('div', 'at-fun', o.steps.map((s, i) => {
    const rate = i ? (s.v / o.steps[i - 1].v * 100).toFixed(1).replace('.', ',') + '%' : '';
    const n = h('div', 'at-fs', [
      h('span', 'at-fl', s.label),
      h('div', 'at-fw', [h('i', 'at-fb', null, {style: `--w:${Math.max(4, s.v / first * 100).toFixed(1)}%;--k:${i}`}), h('b', 'at-fv' + (s.v / first > .55 ? ' in' : ''), vf(s.v))]),
      i ? h('span', 'at-fr', rate) : h('span', 'at-fr')
    ]);
    return when(n, tl, tl ? t0 + i * step : null, 'on');
  }));
};

// donut: o: {parts: [{label, v, color}], center: {t, s}, size}
export const donut = (o, tl, t0 = 0) => {
  const total = o.parts.reduce((a, p) => a + p.v, 0), size = o.size || 150;
  let acc = 0;
  const segs = o.parts.map(p => { const f = p.v / total * 100, s = `<circle class="at-seg" r="15.915" cx="21" cy="21" fill="none" stroke="${p.color}" stroke-width="6.5" stroke-dasharray="${f.toFixed(2)} ${(100 - f).toFixed(2)}" stroke-dashoffset="${(25 - acc).toFixed(2)}"/>`; acc += f; return s; }).join('');
  const svg = html(`<svg class="at-do" viewBox="0 0 42 42" width="${size}" height="${size}" role="img" aria-label="${esc(o.label || 'Biểu đồ tròn')}"><circle r="15.915" cx="21" cy="21" fill="none" stroke="var(--sf)" stroke-width="6.5"/>${segs}</svg>`);
  [...svg.querySelectorAll('.at-seg')].forEach((c, i) => when(c, tl, tl ? t0 + i * .18 : null, 'on'));
  const mid = o.center ? h('div', 'at-dc', [h('b', 0, o.center.t), h('span', 0, o.center.s)]) : null;
  const leg = h('div', 'at-leg v', o.parts.map(p => h('span', 0, [h('i', 0, null, {style: `background:${p.color}`}), h('em', 0, p.label), h('b', 0, (p.v / total * 100).toFixed(1).replace('.', ',') + '%')])));
  return h('div', 'at-donut', [h('div', 'at-dw', [svg, mid], {style: `width:${size}px;height:${size}px;--sz:${size}px`}), leg]);
};

/* ---------- forms ---------- */
// o: {label, value, ph, typed (text typed in at t over dur seconds), dur, area, hint, req, err, icon}
export const field = (o, tl, t) => {
  const v = h('span', 'at-v' + (!o.typed && !o.value ? ' ph' : ''), o.typed ? '' : (o.value || o.ph || ''));
  if (o.typed && tl && t != null) tl.type(v, o.typed, t, o.dur ?? Math.max(.8, o.typed.length * .06));
  else if (o.typed) v.textContent = o.typed;
  const box = h('div', 'at-in' + (o.area ? ' area' : '') + (o.err ? ' err' : ''), [o.icon ? ai(o.icon, 'at-ii') : null, v]);
  return h('label', 'at-f', [h('span', 'at-fl2', [o.label, o.req ? h('em', 0, ' *') : null]), box, o.hint || o.err ? h('small', o.err ? 'err' : '', o.err || o.hint) : null]);
};
export const select = (label, value, o = {}) => h('label', 'at-f', [h('span', 'at-fl2', label), h('div', 'at-in sel', [h('span', 'at-v', value), ai('down', 'at-ii r')])]);
export const check = (label, on = false, tl, t) => { const n = h('div', 'at-ck' + (on ? ' on' : ''), [h('i', 'at-cb', [ai('ok')]), h('span', 0, label)]); return tl && t != null ? when(n, tl, t, 'on') : n; };
export const toggle = (on = false, tl, t) => { const n = h('i', 'at-tg' + (on ? ' on' : ''), [h('b')]); return tl && t != null ? when(n, tl, t, 'on') : n; };
// kind: primary | ghost | danger | soft; pressAt: the time the click lands (the button dips)
export const button = (text, o = {}, tl) => { const n = h('span', 'at-bt ' + (o.kind || 'primary'), [o.icon ? ai(o.icon) : null, text]); if (tl && o.pressAt != null) tl.on(n, o.pressAt, 'press'); return n; };
export const form = (o, tl) => {
  const t0 = o.t0 ?? 0, step = o.step ?? .9;
  const fs = o.fields.map((f, i) => field(f, tl, t0 + i * step));
  return h('div', 'at-form', [o.title ? h('b', 'at-ft', o.title) : null, fs, h('div', 'at-fa', [button(o.submit || 'Gửi', {pressAt: o.pressAt}, tl), o.cancel ? button(o.cancel, {kind: 'ghost'}) : null])]);
};
export const search = (o, tl, t) => {
  const v = h('span', 'at-v' + (!o.q ? ' ph' : ''), o.q ? '' : o.ph || 'Tìm kiếm');
  if (o.q && tl && t != null) tl.type(v, o.q, t, o.dur ?? Math.max(.8, o.q.length * .07)); else if (o.q) v.textContent = o.q;
  return h('div', 'at-search', [ai('search'), v]);
};

/* ---------- frames ---------- */
// a dialog over a dim background; it fills the nearest positioned parent. o: {title, body (node | text), actions: [{text, kind, pressAt}], w}
export const modal = (o, tl, t) => {
  const dlg = h('div', 'at-dlg', [
    h('div', 'at-dh', [h('b', 0, o.title), ai('x', 'at-dx')]),
    h('div', 'at-db', o.body),
    o.actions ? h('div', 'at-da', o.actions.map(a => button(a.text, a, tl))) : null
  ], {style: o.w ? `width:${o.w}px` : ''});
  return when(h('div', 'at-modal', [h('div', 'at-scrim'), dlg]), tl, t, 'on');
};
export const toast = (text, tl, t, tone = 'ok') => when(h('div', 'at-toast ' + tone, [ai(tone === 'ok' ? 'ok' : tone === 'bad' ? 'warn' : 'info'), h('span', 0, text)]), tl, t, 'on');
// the rail on the left of a console: o: {brand: {t, ini, color}, items: [{ico, t, badge, on}], w}
export const sidebar = o => h('div', 'at-side', [
  o.brand ? h('div', 'at-sb', [h('i', 'at-sl', o.brand.ini, {style: o.brand.color ? `background:${o.brand.color}` : ''}), h('b', 0, o.brand.t)]) : null,
  o.items.map(it => h('div', 'at-si' + (it.on ? ' on' : ''), [ai(it.ico), h('span', 0, it.t), it.badge ? h('em', 0, it.badge) : null]))
], {style: o.w ? `width:${o.w}px` : ''});
export const topbar = o => h('div', 'at-top', [o.crumbs ? h('span', 'at-cr', o.crumbs.join('  ›  ')) : null, o.title ? h('b', 0, o.title) : null, h('span', 'sp'), o.right]);
// tabs: list of names, the active one by index (the underline can move at `to` -> `at` seconds)
export const tabs = (list, active = 0, tl, to, at) => {
  const items = list.map((s, i) => h('span', i === active ? 'on' : '', s));
  if (tl && to != null && at != null) { when(items[to], tl, at, 'on'); tl.on(items[active], at, 'off'); }
  return h('div', 'at-tabs', items);
};
// console shell: side rail + (top bar over main). Fill it with the pieces above.
export const shell = ({side, top, main, cls = ''}) => h('div', 'at-shell ' + cls, [side, h('div', 'at-colm', [top, h('div', 'at-main', main)])]);

export const mocks = {};
