// Film kit "smov": the two screens of the overview video of the group Chăm sóc Fanpage & Social Media, re-created in code: the three situations of the page (posting that
// stops and starts, posts that say little, the need for video) as three small illustrations, and the map of the ten services in four groups of work. All data is sample data
// ("Nhà Thơm" is a made-up brand) and comes from SM_SAMPLE.group of film-universe.js. They are drawings to explain the scope, not results.
import {h, callout, jar} from '../film-kit.js';
import {ai, pill} from './atoms.js';
import {SM_SAMPLE} from '../film-universe.js';

export const deps = ['atoms'];

const G = SM_SAMPLE.group;
const ICON = {'10': 'home', '04': 'list', '09': 'calendar', '02': 'edit', '03': 'trend', '05': 'eye', '06': 'star', '07': 'chat', '01': 'gear', '08': 'people'};
const DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const foot = ([t, s]) => h('div', 'ov-ft', [h('b', 0, t), h('small', 0, 'Ưu tiên: ' + s)]);

// the indexes of the days that belong to a run of at least four days without a post
const longGaps = gaps => {
  const out = new Set();
  let run = [];
  [...gaps, 1].forEach((v, i) => { if (v) { if (run.length >= 4) run.forEach(k => out.add(k)); run = []; } else run.push(i); });
  return out;
};

/* ---------- the three situations of the page ---------- */
export function ovSit(sc, tl) {
  const gap = longGaps(G.gaps), posts = G.gaps.filter(Boolean).length;
  // 1. posting that stops and starts: a month, the days with a post and the long runs without one
  const cells = G.gaps.map((v, i) => {
    const c = h('i', 'ov-d' + (v ? ' ov-pt' : ''), [h('em', 'ov-dn', String(i + 1)), v ? h('s', 'ov-pm') : null]);
    if (v) tl.at(c.querySelector('.ov-pm'), 1 + G.gaps.slice(0, i).filter(Boolean).length * .25);
    if (gap.has(i)) tl.on(c, 3.4, 'on');
    return c;
  });
  const cal = h('div', 'ov-cal', [h('div', 'ov-wd', DAYS.map(d => h('span', 0, d))), h('div', 'ov-gd', cells)]);
  const t1 = h('div', 'at ov-il', [h('div', 'ov-ih', [h('b', 0, 'Lịch đăng · 28 ngày')]), cal,
    h('div', 'ov-pl', [tl.at(pill(posts + ' bài trong 28 ngày', 'muted'), 3.2), tl.at(pill('Cách quãng dài nhất: ' + G.gapNote.longest + ' ngày', 'bad'), 3.7)])]);
  // 2. a post that says little, then the same post answering a question of customers
  const txt = h('p', 'ov-tx', 'Chào tuần mới! Nhà Thơm có nhiều mẫu nến mới.');
  tl.swap(txt, [{t: -1, text: 'Chào tuần mới! Nhà Thơm có nhiều mẫu nến mới.'}, {t: 4.3, text: 'Chọn nến cho phòng ngủ nhỏ: mùi, kích thước, cách đốt an toàn.'}]);
  const before = tl.at(h('span', 'ov-cx', [pill('Chưa trả lời câu hỏi nào của khách', 'warn')]), 2);
  const after = tl.at(h('span', 'ov-cx', [pill('Trả lời: “Chọn mùi nào cho phòng ngủ?”', 'ok')]), 4.5);
  tl.on(before, 4.4, 'out');
  const t2 = h('div', 'at ov-il', [h('div', 'ov-post', [
    h('div', 'ov-ph', [h('i', 'ov-av', 'NT'), h('div', 0, [h('b', 0, 'Nhà Thơm (mẫu)'), h('small', 0, 'Hôm qua')])]), txt,
    h('div', 'ov-im', [jar(34)]), h('div', 'ov-rx', [h('span', 0, 'Thích'), h('span', 0, 'Bình luận'), h('span', 0, 'Chia sẻ')])]),
  h('div', 'ov-st1', [before, after])]);
  // 3. a short vertical video: what is settled before it is made
  const sub = h('span', 'ov-sb', '');
  tl.type(sub, 'Đặt nến trên mặt phẳng', 2.6, 1.4);
  const vid = tl.at(h('div', 'ov-vd', [jar(28), h('div', 'ov-sw', [sub]), h('i', 'ov-vp', [h('s')])]), 1.8);
  const ticks = ['Cảnh demo', 'Lời thoại', 'Phụ đề', 'Quyền sử dụng âm thanh'].map((t, i) => {
    const r = tl.at(h('li', 'ov-ck', [h('i', 'ov-bx', [ai('ok')]), h('span', 0, t)]), 3.4 + i * .6);
    tl.on(r, 3.9 + i * .6, 'done');
    return r;
  });
  const t3 = h('div', 'at ov-il', [h('div', 'ov-vw', [vid]), h('ul', 'ov-cl', ticks)]);
  const tiles = [t1, t2, t3].map((ill, i) => tl.at(h('div', 'ov-tile', [h('div', 'ov-tp', [ill]), foot(G.sit[i])]), .4 + i * .5));
  tl.go(tiles[0], 1.4, {px: .5, py: .5}); tl.go(tiles[1], 3, {px: .5, py: .55}); tl.go(tiles[2], 4.7, {px: .5, py: .5});
  return h('div', 'mk-fill', [h('div', 'ov-tiles', tiles), callout(sc.callout, tl, sc.callAt ?? 6.2, {left: 0, right: 0, bottom: '20px', margin: '0 auto', width: 'max-content'})]);
}

/* ---------- the map of the ten services ---------- */
export function ovMap(sc, tl) {
  const n = G.stages.reduce((a, s) => a + s[1].length, 0);
  const cols = G.stages.map(([name, list], ci) => {
    const t0 = .5 + ci * 1.3;
    const cards = list.map(([no, nm, one], i) => tl.at(h('div', 'ov-sv', [h('div', 'ov-nr', [h('span', 'ov-no', 'SOCIAL' + no), h('i', 'ov-ic', [ai(ICON[no])])]), h('b', 0, nm), h('small', 0, one), h('span', 'ov-go', 'Khám phá dịch vụ →')]), t0 + .4 + i * .35));
    return h('div', 'ov-gc', [tl.at(h('div', 'ov-sh', [h('i', 0, String(ci + 1)), h('b', 0, name)]), t0), h('div', 'ov-sl', cards)]);
  });
  const card = (ci, i) => cols[ci].querySelectorAll('.ov-sv')[i];
  const pick = card(2, 0), last = card(3, 0);
  tl.go(card(0, 0), 1.1, {px: .5, py: .5}); tl.go(card(1, 1), 3, {px: .5, py: .5}); tl.go(pick, 4.3, {px: .5, py: .5, click: true}); tl.on(pick, 4.4, 'sel');
  tl.go(last, 5.7, {px: .5, py: .5, click: true}); tl.on(pick, 5.8, 'off'); tl.on(last, 5.8, 'sel');
  return h('div', 'mk-fill', [h('div', 'ov-map', [
    h('div', 'ov-top', [h('b', 0, 'Chăm sóc Fanpage & Social Media'), h('span', 0, n + ' dịch vụ · ' + G.stages.length + ' nhóm việc')]),
    h('div', 'ov-cols', cols)]), callout(sc.callout, tl, sc.callAt ?? 6.4, {left: 0, right: 0, bottom: '20px', margin: '0 auto', width: 'max-content'})]);
}

export const mocks = {ovSit, ovMap};
