// Film kit "seoov": the two screens of the overview video of the group SEO, re-created in code: the three situations of the page (a website that does not say where it is stuck, a result
// that says little, a shop that wants to be on the map) as three small illustrations, and the map of the thirteen services in five groups of work. All data is sample data ("Nhà Thơm" is a
// made-up brand) and comes from SEO_SAMPLE of film-universe.js (index, serp, local, group). They are drawings to explain the scope, not results, and promise no ranking.
import {h, callout} from '../film-kit.js';
import {ai, pill} from './atoms.js';
import {SEO_SAMPLE} from '../film-universe.js';

export const deps = ['atoms'];

const S = SEO_SAMPLE, G = S.group;
const ICON = {'01': 'list', '02': 'dash', '03': 'gear', '04': 'tag', '05': 'home', '06': 'search', '07': 'trend', '08': 'edit', '09': 'chat', '10': 'link', '11': 'people', '12': 'star', '13': 'cart'};
const foot = ([t, s]) => h('div', 'so-ft', [h('b', 0, t), h('small', 0, 'Ưu tiên: ' + s)]);
const CALL = {left: 0, right: 0, bottom: '20px', margin: '0 auto', width: 'max-content'};

/* ---------- the three situations of the page ---------- */
export function soSit(sc, tl) {
  // 1. the report of the pages Google keeps: how many are kept, how many are not, and the reasons
  const ix = S.index, top = Math.max(...ix.reasons.map(r => r[2]));
  const bad = h('i', 'n');
  tl.on(bad, 3.3, 'on');
  const reasons = ix.reasons.map(([why, who, n], i) => tl.at(h('div', 'so-rs', [h('span', 0, why), h('em', 0, String(n)), h('s', 0, [h('i', 0, null, {style: 'width:' + Math.round(n / top * 100) + '%'})])]), 1.3 + i * .32));
  const t1 = h('div', 'at so-il', [h('div', 'so-ih', [h('b', 0, 'Lập chỉ mục trang'), h('small', 0, 'Search Console · mẫu')]),
    h('div', 'so-bg', [h('b', 0, String(ix.ok)), h('span', 0, '/ ' + ix.total + ' trang đã lên Google')]),
    h('div', 'so-bar', [h('i', 'g', null, {style: 'width:' + (ix.ok / ix.total * 100).toFixed(1) + '%'}), bad]),
    h('div', 'so-pl', [tl.at(pill(ix.no + ' trang chưa lên', 'warn'), 3)]),
    h('div', 'so-sh', 'Vì sao chưa lên'), h('div', 'so-rl', reasons)]);
  // 2. the result of the site before and after the title and the description say what the page is
  const R = S.serp, ttl = h('b', 'so-rt', ''), dsc = h('p', 'so-rd', '');
  tl.swap(ttl, [{t: -1, text: R.before.title}, {t: 4.1, text: R.after.title}]);
  tl.swap(dsc, [{t: -1, text: R.before.desc}, {t: 4.3, text: R.after.desc}]);
  const lead = tl.at(pill('Chung chung, khó chọn', 'warn'), 1.9), done = tl.at(pill('Nói rõ trang là gì', 'ok'), 4.6);
  tl.on(lead, 4.2, 'out');
  const t2 = h('div', 'at so-il', [h('div', 'so-sb', [ai('search'), h('span', 0, R.query)]),
    h('div', 'so-res', [h('div', 'so-sn', [h('i', 'so-fv', 'N'), h('div', 0, [h('b', 0, R.before.name), h('small', 0, 'nhathom.example')])]), ttl, dsc]),
    h('div', 'so-st1', [lead, done]),
    tl.at(h('div', 'so-res so-rv', [h('div', 'so-sn', [h('i', 'so-fv q', 'Q'), h('div', 0, [h('b', 0, R.rival.name), h('small', 0, 'quatang-xinh.example')])]), h('b', 'so-rt', R.rival.title), h('p', 'so-rd', R.rival.desc)]), .9)]);
  // 3. the search of the shop in the area: the places and the one of the shop
  const L = S.local, typed = h('span', 'so-ty', '');
  tl.type(typed, L.query, .5, 1.6);
  const pins = [[22, 44], [54, 28], [76, 58]].map(([x, y], i) => tl.at(h('i', 'so-pin' + (i === 0 ? ' me' : ''), null, {style: `left:${x}%;top:${y}%`}), 2.2 + i * .25));
  const rows = L.places.map(([name, rate, n, kind, hours, open, ours], i) => {
    const r = tl.at(h('div', 'so-pr' + (ours ? ' me' : ''), [h('b', 0, name), h('span', 0, [h('em', 0, rate), ' ★ (' + n + ') · ' + kind]), h('small', open ? 'so-op' : 'so-cl', hours)]), 2.4 + i * .45);
    if (ours) tl.on(r, 4.6, 'on');
    return r;
  });
  const t3 = h('div', 'at so-il', [h('div', 'so-sb', [ai('search'), typed]), h('div', 'so-mp', pins), h('div', 'so-pls', rows),
    h('div', 'so-pl', [tl.at(pill('Có giờ mở cửa, đánh giá', 'ok'), 4.8)])]);
  const tiles = [t1, t2, t3].map((ill, i) => tl.at(h('div', 'so-tile', [h('div', 'so-tp', [ill]), foot(G.sit[i])]), .4 + i * .5));
  tl.go(tiles[0], 1.4, {px: .5, py: .5}); tl.go(tiles[1], 3.2, {px: .5, py: .45}); tl.go(tiles[2], 4.8, {px: .5, py: .55});
  return h('div', 'mk-fill', [h('div', 'so-tiles', tiles), callout(sc.callout, tl, sc.callAt ?? 6.2, CALL)]);
}

/* ---------- the map of the thirteen services ---------- */
export function soMap(sc, tl) {
  const n = G.stages.reduce((a, s) => a + s[1].length, 0);
  const rows = G.stages.map(([name, list], ci) => {
    const t0 = .4 + ci * .9;
    const cards = list.map(([no, nm, one], i) => tl.at(h('div', 'so-sv', [h('div', 'so-nr', [h('span', 'so-no', 'SEO ' + no), h('i', 'so-ic', [ai(ICON[no])])]), h('b', 0, nm), h('small', 0, one)]), t0 + .35 + i * .22));
    return h('div', 'so-gr', [tl.at(h('div', 'so-gh', [h('i', 0, String(ci + 1)), h('b', 0, name)]), t0), h('div', 'so-sl', cards)]);
  });
  const card = (ci, i) => rows[ci].querySelectorAll('.so-sv')[i];
  const a = card(0, 0), b = card(2, 1), c = card(4, 0);
  tl.go(a, 1.3, {px: .5, py: .5}); tl.go(card(1, 1), 3.2, {px: .5, py: .5}); tl.go(b, 4.8, {px: .5, py: .5, click: true}); tl.on(b, 4.9, 'sel');
  tl.go(c, 6.4, {px: .5, py: .5, click: true}); tl.on(b, 6.5, 'off'); tl.on(c, 6.5, 'sel');
  return h('div', 'mk-fill', [h('div', 'so-map', [
    h('div', 'so-top', [h('b', 0, 'SEO'), h('span', 0, n + ' dịch vụ · ' + G.stages.length + ' nhóm việc')]), h('div', 'so-rows', rows)]),
  callout(sc.callout, tl, sc.callAt ?? 7, CALL)]);
}

export const mocks = {soSit, soMap};
