// Film kit "wov": the two screens of the overview video of the group Website & Landing Page, re-created in code: the three situations (an advertisement that lands on the home page, many visitors and few
// taps on the button, small jobs nobody looks at) as three small illustrations, and the map of the ten services in three groups of work. All data is sample data ("Nhà Thơm" is a made-up brand) and comes
// from WEB_SAMPLE.ov of film-universe.js. They are drawings to explain the scope, not results. Prefix wo-.
import {h, callout} from '../film-kit.js';
import {ai, pill} from './atoms.js';
import {WEB_SAMPLE} from '../film-universe.js';

export const deps = ['atoms'];

const G = WEB_SAMPLE.ov;
const ICON = {'01': 'tag', '02': 'home', '03': 'cart', '04': 'edit', '05': 'code', '06': 'eye', '07': 'filter', '08': 'sync', '09': 'trend', '10': 'link'};
const HICON = ['download', 'sync', 'eye', 'link'];
const foot = ([t, s]) => h('div', 'wo-ft', [h('b', 0, t), h('small', 0, 'Ưu tiên: ' + s)]);
// two pills in one place: the first fades out when the second comes
const swapPills = (tl, [a, ta, tone1], [b, tb, tone2], out) => {
  const x = tl.at(h('span', 'wo-cx', [pill(a, tone1)]), ta), y = tl.at(h('span', 'wo-cx', [pill(b, tone2)]), tb);
  tl.on(x, out, 'wo-out');
  return h('div', 'wo-st1', [x, y]);
};

/* ---------- the three situations ---------- */
export function woSit(sc, tl) {
  // 1. an advertisement says one thing, the home page it lands on says another
  const A = G.ad;
  const ad = tl.at(h('div', 'wo-ad', [h('small', 0, 'Quảng cáo'), h('b', 0, A.name), h('span', 'wo-cta', A.cta)]), .8);
  const way = tl.at(h('div', 'wo-way', [h('i', 0, [ai('down')]), h('span', 0, 'khách bấm vào')]), 1.4);
  const hero = h('div', 'wo-hero', [h('b', 0, A.page), h('span', 'wo-ln'), h('span', 'wo-ln wo-s')]);
  tl.on(hero, 3, 'wo-mix');
  const page = tl.at(h('div', 'wo-pg', [h('div', 'wo-nav', A.menu.map(m => h('i', 0, m))), hero, h('div', 'wo-cats', [h('i'), h('i'), h('i')])]), 1.9);
  const t1 = h('div', 'at wo-il', [h('div', 'wo-ih', [h('b', 0, 'Chiến dịch quà tặng (mẫu)')]), ad, way, page,
    swapPills(tl, ['Quảng cáo nói một đằng, trang nói một nẻo', 3.2, 'warn'], ['Cần một trang riêng cho chiến dịch', 4.6, 'ok'], 4.5)]);
  // 2. where the visitors tap: many on the picture, few on the button
  const [tImg, tMenu, tBtn] = G.taps;
  const dots = G.dots.map(([x, y], i) => tl.at(h('i', 'wo-dot', null, {style: `left:calc(${x}% - 6px);top:calc(${y}% - 6px)`}), 1 + i * .22));
  const badge = (n, t) => tl.at(h('em', 'wo-bd', n + ' lần bấm'), t);
  const btn = h('div', 'wo-wbtn', [h('b', 0, 'Nhận tư vấn'), badge(tBtn[1], 3)]);
  tl.on(btn, 3.3, 'wo-lw');
  const wf = h('div', 'wo-wf', [
    h('div', 'wo-wnav', [h('small', 0, tMenu[0]), h('i'), badge(tMenu[1], 2.7)]),
    h('div', 'wo-wimg', [h('span', 'wo-wcap', tImg[0]), ...dots, badge(tImg[1], 2.4)]),
    h('div', 'wo-wtx', [h('span', 'wo-ln'), h('span', 'wo-ln wo-s')]), btn]);
  const t2 = h('div', 'at wo-il', [h('div', 'wo-ih', [h('b', 0, 'Khách bấm ở đâu · 7 ngày')]), wf,
    swapPills(tl, ['Bấm nhiều vào ảnh, ít vào nút', 3.4, 'warn'], ['Chọn một chỗ để thử trước', 4.8, 'ok'], 4.7)]);
  // 3. small jobs of a website that nobody looks at
  const rows = G.health.map(([name, st, tone], i) => {
    const r = tl.at(h('div', 'wo-hr', [h('i', 'wo-hi', [ai(HICON[i])]), h('div', 'wo-hn', [h('b', 0, name), h('small', 0, st)])]), .8 + i * .35);
    tl.on(r, 3 + i * .12, 'wo-mix');
    return r;
  });
  const t3 = h('div', 'at wo-il', [h('div', 'wo-ih', [h('b', 0, 'Việc nhỏ của website (mẫu)')]), h('div', 'wo-hl', rows),
    swapPills(tl, ['Nhiều việc nhỏ, chưa ai nhìn', 3.4, 'warn'], ['Cần người giữ theo nhịp', 4.8, 'ok'], 4.7)]);
  const tiles = [t1, t2, t3].map((ill, i) => tl.at(h('div', 'wo-tile', [h('div', 'wo-tp', [ill]), foot(G.sit[i])]), .4 + i * .5));
  tl.go(tiles[0], 1.4, {px: .5, py: .5}); tl.go(tiles[1], 3, {px: .5, py: .5}); tl.go(tiles[2], 4.7, {px: .5, py: .5});
  return h('div', 'mk-fill', [h('div', 'wo-tiles', tiles), callout(sc.callout, tl, sc.callAt ?? 6.2, {left: 0, right: 0, bottom: '20px', margin: '0 auto', width: 'max-content'})]);
}

/* ---------- the map of the ten services ---------- */
export function woMap(sc, tl) {
  const n = G.stages.reduce((a, s) => a + s[1].length, 0);
  const t0s = [.4, 1.9, 2.3];
  const blocks = G.stages.map(([name, list], ci) => {
    const t0 = t0s[ci];
    const cards = list.map(([no, sv, one], i) => tl.at(h('div', 'wo-sv', [h('div', 'wo-nr', [h('span', 'wo-no', 'WEBSITE ' + no), h('i', 'wo-ic', [ai(ICON[no])])]), h('b', 0, sv), h('small', 0, one), h('span', 'wo-go', 'Xem dịch vụ →')]), t0 + .4 + i * .3));
    return h('div', 'wo-gc wo-n' + list.length, [tl.at(h('div', 'wo-sh', [h('i', 0, String(ci + 1)), h('b', 0, name)]), t0), h('div', 'wo-sl', cards, {style: '--n:' + list.length})]);
  });
  const card = (ci, i) => blocks[ci].querySelectorAll('.wo-sv')[i];
  const pick = card(2, 0), last = card(2, 2);
  tl.go(card(0, 0), 1.1, {px: .5, py: .5}); tl.go(card(1, 1), 3.2, {px: .5, py: .5}); tl.go(pick, 4.5, {px: .5, py: .5, click: true}); tl.on(pick, 4.6, 'wo-sel');
  tl.go(last, 5.9, {px: .5, py: .5, click: true}); tl.on(pick, 6, 'off'); tl.on(last, 6, 'wo-sel');
  return h('div', 'mk-fill', [h('div', 'wo-map', [
    h('div', 'wo-top', [h('b', 0, 'Website & Landing Page'), h('span', 0, n + ' dịch vụ · ' + G.stages.length + ' nhóm việc')]),
    h('div', 'wo-rows', [h('div', 'wo-row', [blocks[0]]), h('div', 'wo-row', [blocks[1], blocks[2]])])]),
  callout(sc.callout, tl, sc.callAt ?? 6.6, {left: 0, right: 0, bottom: '20px', margin: '0 auto', width: 'max-content'})]);
}

export const mocks = {woSit, woMap};
