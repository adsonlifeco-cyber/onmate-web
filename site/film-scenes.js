// Scene renderers for the film player (dist/film.js). Every scene is built from the JSON script of a service and registers its
// own timeline: things that appear, text that is typed, counters, a mouse cursor path. The engine then renders any moment
// t of the scene, so play, pause and seek all use the same code path. Screens are simulations (sample data, brand "Nhà Thơm");
// the ones that copy a platform (Google, YouTube, Zalo, Google Ads...) live in kits (dist/film-kits/<family>.js), loaded on demand by film-kit-loader.js.
import {W, H, h, html, Timeline, callout, tag} from './film-kit.js';
import {brand} from './film-kits/core.js';
import {mock, builtin} from './film-kit-loader.js';
import {serviceExample} from './film-examples.js';
export {W, H, h, Timeline};

/* ---------- title / end (full stage, not scaled) ---------- */
export function title(sc, tl, ctx) {
  const words = (sc.title || '').split(' ');
  const t = h('h2', 'ft-title', words.map((w, i) => { const s = h('span', 't', w + ' '); return tl.at(s, .5 + i * .22); }));
  return h('div', 'ft', [
    tl.at(h('span', 'ft-kick', sc.kicker || 'ONMATE · DỊCH VỤ'), .2),
    t,
    tl.at(h('p', 'ft-tag', sc.cap || ''), 1.4),
    tl.at(h('div', 'ft-bar', [h('i')]), 1.8)
  ]);
}
export function end(sc, tl, ctx) {
  const l = ctx.links;
  return h('div', 'ft ft-end', [
    tl.at(h('span', 'ft-kick', sc.kicker || 'BƯỚC TIẾP THEO'), .2),
    tl.at(h('h2', 'ft-title', sc.title || ctx.title), .5),
    tl.at(h('p', 'ft-tag', sc.cap || ''), 1.1),
    tl.at(h('div', 'ft-btns', [h('a', 'ft-btn main', sc.main?.t || `Xem trang ${ctx.title}`, {href: sc.main?.href || l.detail}), h('a', 'ft-btn', sc.sub?.t || 'Nhận tư vấn', {href: sc.sub?.href || l.contact})]), 1.7),
    tl.at(h('small', 'ft-note', 'Giao diện được dựng lại để minh hoạ, số liệu là mẫu. Tên nền tảng thuộc chủ sở hữu tương ứng.'), 2.2)
  ]);
}

/* ---------- situation ---------- */
export function situation(sc, tl, ctx) { return mock(sc.mock)(sc, tl, ctx); }

/* ---------- journey ---------- */
export function journey(sc, tl) {
  const n = sc.steps.length, gap = (sc.d - 3.4) / n;
  const rows = sc.steps.map((s, i) => {
    const st = typeof s === 'string' ? {t: s} : s;
    return tl.at(h('div', 'jr-row', [h('span', 'jr-n', String(i + 1)), h('div', 'jr-tx', [h('b', 0, st.t), st.s ? h('small', 0, st.s) : null])]), .5 + i * gap);
  });
  const line = h('i', 'jr-line');
  line.style.setProperty('--dur', (n * gap) + 's');
  tl.on(line, .5);
  return h('div', 'jr', [h('div', 'jr-rows', [line, ...rows]), sc.tag ? tl.at(h('div', 'jr-tag', sc.tag), sc.d - 2.6) : null]);
}

/* ---------- feature mocks ---------- */
function hub(sc, tl) {
  const cx = 350, cy = 300, nodes = sc.nodes || [], rx = 232, ry = 214;
  const pos = nodes.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / nodes.length; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
  const lines = html(`<svg class="hb-lines" viewBox="0 0 ${W} ${H}">${pos.map(([x, y], i) => `<path d="M${cx} ${cy}L${x.toFixed(0)} ${y.toFixed(0)}" pathLength="1"/>`).join('')}</svg>`);
  [...lines.querySelectorAll('path')].forEach((p, i) => tl.on(p, 1 + i * .9));
  const center = tl.at(h('div', 'hb-c', [h('b', 0, sc.center.t), h('small', 0, sc.center.s)]), .3);
  center.style.cssText += `;left:${cx}px;top:${cy}px`;
  const els = nodes.map((t, i) => { const n = h('div', 'hb-n', [brand(t), t]); n.style.cssText = `left:${pos[i][0].toFixed(0)}px;top:${pos[i][1].toFixed(0)}px`; tl.at(n, 1.2 + i * .9); return n; });
  tl.go(center, .9, {});
  els.forEach((n, i) => tl.go(n, 1.5 + i * .9, {}));
  return h('div', 'mk-fill hb', [lines, center, ...els, callout(sc.callout, tl, 1.2 + nodes.length * .9, {left: 0, right: 0, bottom: '26px', margin: '0 auto', width: 'max-content'})]);
}
builtin('core.hub', hub);
export function feature(sc, tl, ctx) { return mock(sc.mock)(sc, tl, ctx); }

/* ---------- compare ---------- */
export function compare(sc, tl) {
  if (sc.cols) {
    const cols = sc.cols.map((c, i) => {
      const items = c.items.map((x, j) => tl.at(h('li', 0, x), 1 + i * 3.4 + j * .7));
      const col = h('div', 'cp-col', [h('small', 0, c.sub), h('b', 'cp-h', c.h), h('ul', 0, items), h('div', 'cp-ch', (c.ch || []).map(x => tag(x)))]);
      tl.at(col, .4 + i * 3.4); tl.go(col, .8 + i * 3.4, {py: .3});
      return col;
    });
    return h('div', 'cp' + (cols.length > 2 ? ' c3' : ''), [...cols, tl.at(h('i', 'cp-vs', 'và'), 3)]);
  }
  const rows = sc.rows.map((r, i) => {
    const t = .8 + i * 2.1, ex = h('div', 'lg-ex', r.ex.map(x => h('span', 0, x)));
    const row = tl.at(h('div', 'lg-row', [h('b', 'lg-kw', r.kw), h('div', 0, [h('b', 0, r.name), h('small', 0, r.desc)]), ex]), t - .4);
    tl.go(row, t, {click: true, px: .3}); tl.on(row, t, 'sel'); tl.on(row, t + 1.9, 'dim');
    return row;
  });
  const neg = sc.neg, tN = .8 + sc.rows.length * 2.1;
  const q = tl.at(h('div', 'lg-q', ['Truy vấn: ', h('b', 0, neg.query)]), tN - .3), add = h('b', 'lg-add', `+ Từ phủ định “${neg.word}”`), chip = h('span', 'lg-chip', `− ${neg.word}`);
  tl.on(q, tN + 1.6, 'out'); tl.go(add, tN + .8, {click: true}); tl.on(chip, tN + 1.5, 'on'); tl.on(add, tN + .3, 'on');
  const scale = h('div', 'lg-scale', [h('small', 0, 'Rộng'), h('i', 0, [h('b', 'lg-mk')]), h('small', 0, 'Chính xác')]);
  const mk = scale.querySelector('.lg-mk');
  sc.rows.forEach((_, i) => tl.on(mk, .8 + i * 2.1, 'p' + i));
  return h('div', 'lg', [scale, h('div', 'lg-rows', rows), h('div', 'lg-neg', [h('small', 0, 'Từ phủ định'), q, add, h('div', 'lg-chips', [chip])])]);
}

/* ---------- flow ---------- */
export function flow(sc, tl) {
  const n = sc.nodes.length, step = (sc.d - 3) / n;
  const nodes = sc.nodes.map((x, i) => {
    const node = tl.at(h('div', 'fl-node', [h('span', 'fl-n', String(i + 1)), h('b', 0, x.t), h('small', 0, x.s), h('ul', 0, (x.out || []).map(o => h('li', 0, o)))]), .4 + i * step);
    tl.go(node, .7 + i * step, {py: .35});
    return node;
  });
  const arrows = nodes.slice(1).map((_, i) => tl.at(h('i', 'fl-arr', '→'), .4 + (i + 1) * step - .15));
  const out = [];
  nodes.forEach((nd, i) => { out.push(nd); if (arrows[i]) out.push(arrows[i]); });
  return h('div', 'fl', [h('div', 'fl-row', out), sc.tag ? tl.at(h('div', 'jr-tag', sc.tag), sc.d - 2.4) : null]);
}

/* ---------- metrics ---------- */
export function metrics(sc, tl) {
  const rows = (sc.rows || []).map((r, i) => tl.at(h('div', 'mt-row', [h('b', 0, r.a), h('span', 0, r.b), h('span', 0, r.c)]), .8 + i * .6));
  const kpis = (sc.kpis || []).map((k, i) => { const v = h('b', 'mt-v', '0'); tl.type(v, k.v, .6 + i * .5, 1.2); return tl.at(h('div', 'mt-kpi', [h('small', 0, k.l), v]), .5 + i * .5); });
  return h('div', 'mt', [kpis.length ? h('div', 'mt-kpis', kpis) : null, rows.length ? h('div', 'mt-tbl', [h('div', 'mt-row head', [h('b', 0, sc.cols[0]), h('b', 0, sc.cols[1]), h('b', 0, sc.cols[2])]), ...rows]) : null, tl.at(h('span', 'mt-sample', 'Số liệu minh hoạ'), 0.2)]);
}

/* ---------- checklist ---------- */
export function checklist(sc, tl) {
  const n = sc.items.length, gap = (sc.d - 2.4) / n;
  const items = sc.items.map((x, i) => {
    const li = tl.at(h('li', 'ck-i', [h('i', 'ck-box'), h('div', 0, [h('b', 0, x.t), x.s ? h('small', 0, x.s) : null])]), .3 + i * gap);
    tl.on(li, .9 + i * gap, 'done'); tl.go(li, .7 + i * gap, {px: .06, click: true});
    return li;
  });
  return h('div', 'ck', [h('small', 'ck-h', sc.head || 'Bạn chuẩn bị'), h('ul', 0, items)]);
}

function overview(sc, tl, ctx) {
  const list = h('ul', 'story-points');
  sc.points.forEach((point, i) => {
    const item = h('li', '', point.text);
    tl.on(item, point.at, 'highlight');
    const next = sc.points[i + 1];
    if (next) tl.on(item, next.at, 'past');
    list.append(item);
  });
  const heading = h('div', 'story-copy', [
    h('span', 'story-category', ctx.title),
    h('h3', '', sc.ch),
    list
  ]);
  const caption = h('p', 'story-caption');
  tl.swap(caption, sc.captions.map(c => ({t:c.at, text:c.text})));
  const frame = h('div', 'story-frame', [heading, serviceExample(sc, tl)]);
  if (sc.channels) frame.classList.add('story-channels');
  if (sc.contact) {
    const actions = h('div', 'story-actions', [
      h('a', '', 'Xem dịch vụ', {href:ctx.links.detail}),
      h('a', '', 'Nhận tư vấn', {href:ctx.links.contact})
    ]);
    heading.append(actions);
    tl.on(frame, sc.contact, 'closing');
  }
  return h('div', 'service-story', [frame, caption]);
}

export const SCENES = {overview, title, situation, journey, feature, compare, flow, metrics, checklist, end};
export const FULL = new Set(['title', 'end', 'overview']);
