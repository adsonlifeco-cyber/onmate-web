// Film kit "dov": the two screens of the overview video of the group Dữ liệu & Phân tích, re-created in code: the three situations (two places report two order counts, the weekly report is made by hand and
// sent late, customers leave a number and nobody calls back) as three small illustrations, and the map of the twelve services in four groups of work. All data is sample data ("Nhà Thơm" is a made-up brand,
// phones are masked) and comes from DA_SAMPLE.ov of film-universe.js. They are drawings to explain the scope, not results. Prefix do-.
import {h, callout} from '../film-kit.js';
import {ai, pill, avatar} from './atoms.js';
import {DA_SAMPLE} from '../film-universe.js';

export const deps = ['atoms'];

const G = DA_SAMPLE.ov;
const ICON = {'01': 'chart', '02': 'tag', '03': 'link', '04': 'filter', '05': 'trend', '06': 'dash', '07': 'eye', '08': 'gear', '09': 'mail', '10': 'people', '11': 'sync', '12': 'search'};
const foot = ([t, s]) => h('div', 'do-ft', [h('b', 0, t), h('small', 0, 'Ưu tiên: ' + s)]);
// two pills in one place: the first fades out when the second comes
const swapPills = (tl, [a, ta, tone1], [b, tb, tone2], out) => {
  const x = tl.at(h('span', 'do-cx', [pill(a, tone1)]), ta), y = tl.at(h('span', 'do-cx', [pill(b, tone2)]), tb);
  tl.on(x, out, 'do-out');
  return h('div', 'do-st1', [x, y]);
};

/* ---------- the three situations ---------- */
export function doSit(sc, tl) {
  // 1. the same week, told by two places: the numbers do not match
  const top = Math.max(...G.two.map(x => x[1]));
  const srcs = G.two.map(([name, n], i) => {
    const bf = h('i', 'do-bf', null, {style: `width:${n / top * 100}%`});
    tl.on(bf, 1 + i * .4, 'do-gr');
    const r = tl.at(h('div', 'do-sr', [h('small', 0, name), h('b', 0, n + ' đơn'), h('div', 'do-ct', [bf])]), .8 + i * .35);
    tl.on(r, 3 + i * .12, 'do-mix');
    return r;
  });
  const gap = tl.at(h('span', 'do-df', 'Lệch ' + (G.two[0][1] - G.two[1][1]) + ' đơn'), 3);
  const t1 = h('div', 'at do-il', [h('div', 'do-ih', [h('b', 0, 'Đơn của cùng một tuần (mẫu)')]), h('div', 'do-sg', [...srcs, gap]),
    swapPills(tl, ['Hai nơi, hai con số', 3.2, 'warn'], ['Cần một cách đếm chung', 4.6, 'ok'], 4.5)]);
  // 2. the weekly report: made by hand, late, then nobody sends it
  const weeks = G.late.map(([wk, st, tone], i) => {
    const r = tl.at(h('div', 'do-wk', [h('b', 0, wk), pill(st, tone)]), .8 + i * .35);
    if (i > 0) tl.on(r, 3 + i * .12, 'do-mix');
    return r;
  });
  const t2 = h('div', 'at do-il', [h('div', 'do-ih', [h('b', 0, 'Báo cáo tuần (mẫu)')]), h('div', 'do-wl', weeks),
    swapPills(tl, ['Báo cáo tuần chưa đều', 3.4, 'warn'], ['Cần báo cáo tự gửi đúng hạn', 4.8, 'ok'], 4.7)]);
  // 3. customers who left a number and nobody has called back
  const rows = G.call.map(([name, phone], i) => {
    const r = tl.at(h('div', 'do-cl', [avatar(name, [210, 150, 330][i], 26), h('div', 'do-cn', [h('b', 0, name), h('span', 0, [h('code', 0, phone), h('em', 0, 'Chưa gọi')])])]), .8 + i * .35);
    tl.on(r, 3 + i * .12, 'do-mix');
    return r;
  });
  const t3 = h('div', 'at do-il', [h('div', 'do-ih', [h('b', 0, 'Khách để lại số (mẫu)')]), h('div', 'do-ll', rows),
    swapPills(tl, ['Để lại số, chưa ai gọi lại', 3.4, 'warn'], ['Cần người nhận từng khách', 4.8, 'ok'], 4.7)]);
  const tiles = [t1, t2, t3].map((ill, i) => tl.at(h('div', 'do-tile', [h('div', 'do-tp', [ill]), foot(G.sit[i])]), .4 + i * .5));
  tl.go(tiles[0], 1.4, {px: .5, py: .5}); tl.go(tiles[1], 3, {px: .5, py: .5}); tl.go(tiles[2], 4.7, {px: .5, py: .5});
  return h('div', 'mk-fill', [h('div', 'do-tiles', tiles), callout(sc.callout, tl, sc.callAt ?? 6.2, {left: 0, right: 0, bottom: '20px', margin: '0 auto', width: 'max-content'})]);
}

/* ---------- the map of the twelve services ---------- */
export function doMap(sc, tl) {
  const n = G.stages.reduce((a, s) => a + s[1].length, 0);
  const cols = G.stages.map(([name, list], ci) => {
    const t0 = .5 + ci * 1.3;
    const cards = list.map(([no, sv, one], i) => tl.at(h('div', 'do-sv', [h('div', 'do-nr', [h('span', 'do-no', 'DỮ LIỆU ' + no), h('i', 'do-ic', [ai(ICON[no])])]), h('b', 0, sv), h('small', 0, one), h('span', 'do-go', 'Khám phá dịch vụ →')]), t0 + .4 + i * .35));
    return h('div', 'do-gc', [tl.at(h('div', 'do-sh', [h('i', 0, String(ci + 1)), h('b', 0, name)]), t0), h('div', 'do-sl', cards)]);
  });
  const card = (ci, i) => cols[ci].querySelectorAll('.do-sv')[i];
  const pick = card(2, 2), last = card(3, 0);
  tl.go(card(0, 0), 1.1, {px: .5, py: .5}); tl.go(card(1, 0), 3, {px: .5, py: .5}); tl.go(pick, 4.3, {px: .82, py: .8, click: true}); tl.on(pick, 4.4, 'do-sel');
  tl.go(last, 5.7, {px: .82, py: .8, click: true}); tl.on(pick, 5.8, 'off'); tl.on(last, 5.8, 'do-sel');
  return h('div', 'mk-fill', [h('div', 'do-map', [
    h('div', 'do-top', [h('b', 0, 'Dữ liệu & Phân tích'), h('span', 0, n + ' dịch vụ · ' + G.stages.length + ' nhóm việc')]),
    h('div', 'do-cols', cols)]), callout(sc.callout, tl, sc.callAt ?? 6.4, {left: 0, right: 0, bottom: '20px', margin: '0 auto', width: 'max-content'})]);
}

export const mocks = {doSit, doMap};
