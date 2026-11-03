// Film kit "tgov": the two screens of the overview video of the group Tư vấn chiến lược, re-created in code: the three situations (each channel says its own thing, many tables and nobody keeps them, many visitors
// and few buyers) as three small illustrations, and the map of the eleven services in four groups of work. All data is sample data ("Nhà Thơm" is a made-up brand) and comes from ST_SAMPLE.ov, ST_SAMPLE.te and ST_SAMPLE.gr
// of film-universe.js. They are drawings to explain the scope, not results. Prefix fz-.
import {h, callout, nf} from '../film-kit.js';
import {ai, pill} from './atoms.js';
import {ST_SAMPLE} from '../film-universe.js';

export const deps = ['atoms'];

const G = ST_SAMPLE.ov, T = ST_SAMPLE.te, W = ST_SAMPLE.who, F = ST_SAMPLE.gr.funnel.map(f => f[1]), S = ST_SAMPLE.fu.steps.map(s => s[0]);
const ICON = {'01': 'chart', '02': 'trend', '03': 'link', '04': 'sync', '05': 'gear', '06': 'dash', '07': 'star', '08': 'people', '09': 'filter', '10': 'list', '11': 'chat'};
const foot = ([t, s]) => h('div', 'fz-ft', [h('b', 0, t), h('small', 0, 'Ưu tiên: ' + s)]);
const nm = k => W[k].split(' ').pop();
// two pills in one place: the first fades out when the second comes
const swapPills = (tl, [a, ta, tone1], [b, tb, tone2], out) => {
  const x = tl.at(h('span', 'fz-cx', [pill(a, tone1)]), ta), y = tl.at(h('span', 'fz-cx', [pill(b, tone2)]), tb);
  tl.on(x, out, 'fz-out');
  return h('div', 'fz-st1', [x, y]);
};

/* ---------- the three situations ---------- */
export function fzSit(sc, tl) {
  // 1. four channels, four different messages
  const chans = G.say.map(([ch, msg], i) => tl.at(h('div', 'fz-ch', [h('small', 0, ch), h('p', 0, '“' + msg + '”')]), .8 + i * .35));
  chans.forEach((c, i) => tl.on(c, 3 + i * .12, 'fz-mix'));
  const t1 = h('div', 'at fz-il', [h('div', 'fz-ih', [h('b', 0, 'Nhà Thơm (mẫu) · bốn kênh')]), h('div', 'fz-cg', chans),
    swapPills(tl, ['Bốn kênh, bốn thông điệp', 3.2, 'warn'], ['Cần một hướng chung', 4.6, 'ok'], 4.5)]);
  // 2. a shared folder: two tables of the same month, nobody keeps them
  const files = T.files.slice(0, 4).map(([name, kind, when, k], i) => {
    const r = tl.at(h('div', 'fz-fr', [h('i', 'fz-fi', [ai(kind === 'folder' ? 'box' : 'list')]), h('b', 0, name), k ? h('span', 'fz-kp', nm(k)) : h('span', 'fz-nk', 'Chưa ai giữ')]), .8 + i * .35);
    if (i < 2) tl.on(r, 3 + i * .12, 'fz-mix');
    return r;
  });
  const t2 = h('div', 'at fz-il', [h('div', 'fz-ih', [h('b', 0, 'Thư mục chung')]), h('div', 'fz-fl', files),
    swapPills(tl, ['Hai bảng đơn, chưa rõ bảng đúng', 3.4, 'warn'], ['Cần người giữ và bảng đúng', 4.7, 'ok'], 4.6)]);
  // 3. a funnel of five steps: many come in, few buy; the lowest share kept stands out
  const bars = F.map((v, i) => {
    const bf = h('i', 'fz-bf', null, {style: `width:${Math.max(4, v / F[0] * 100)}%`});
    tl.on(bf, 1 + i * .3, 'fz-gr');
    const row = tl.at(h('div', 'fz-fq', [h('span', 'fz-fs', S[i]), h('div', 'fz-ct', [bf]), h('b', 0, nf(v))]), .8 + i * .3);
    if (i === 2) tl.on(row, 3.2, 'fz-lw');
    return row;
  });
  const t3 = h('div', 'at fz-il', [h('div', 'fz-ih', [h('b', 0, 'Phễu 28 ngày · dữ liệu mẫu')]), h('div', 'fz-fb', bars),
    swapPills(tl, ['Hụt nhiều nhất ở bước thêm vào giỏ', 3.4, 'warn'], ['Chọn một chỗ để thử trước', 4.8, 'ok'], 4.7)]);
  const tiles = [t1, t2, t3].map((ill, i) => tl.at(h('div', 'fz-tile', [h('div', 'fz-tp', [ill]), foot(G.sit[i])]), .4 + i * .5));
  tl.go(tiles[0], 1.4, {px: .5, py: .5}); tl.go(tiles[1], 3, {px: .5, py: .55}); tl.go(tiles[2], 4.7, {px: .5, py: .5});
  return h('div', 'mk-fill', [h('div', 'fz-tiles', tiles), callout(sc.callout, tl, sc.callAt ?? 6.2, {left: 0, right: 0, bottom: '20px', margin: '0 auto', width: 'max-content'})]);
}

/* ---------- the map of the eleven services ---------- */
export function fzMap(sc, tl) {
  const n = G.stages.reduce((a, s) => a + s[1].length, 0);
  const cols = G.stages.map(([name, list], ci) => {
    const t0 = .5 + ci * 1.3;
    const cards = list.map(([no, sv, one], i) => tl.at(h('div', 'fz-sv', [h('div', 'fz-nr', [h('span', 'fz-no', 'CHIẾN LƯỢC ' + no), h('i', 'fz-ic', [ai(ICON[no])])]), h('b', 0, sv), h('small', 0, one), h('span', 'fz-go', 'Khám phá dịch vụ →')]), t0 + .4 + i * .35));
    return h('div', 'fz-gc', [tl.at(h('div', 'fz-sh', [h('i', 0, String(ci + 1)), h('b', 0, name)]), t0), h('div', 'fz-sl', cards)]);
  });
  const card = (ci, i) => cols[ci].querySelectorAll('.fz-sv')[i];
  const pick = card(1, 2), last = card(3, 0);
  tl.go(card(0, 0), 1.1, {px: .5, py: .5}); tl.go(card(1, 1), 3, {px: .5, py: .5}); tl.go(pick, 4.3, {px: .5, py: .5, click: true}); tl.on(pick, 4.4, 'fz-sel');
  tl.go(last, 5.7, {px: .5, py: .5, click: true}); tl.on(pick, 5.8, 'off'); tl.on(last, 5.8, 'fz-sel');
  return h('div', 'mk-fill', [h('div', 'fz-map', [
    h('div', 'fz-top', [h('b', 0, 'Tư vấn chiến lược'), h('span', 0, n + ' dịch vụ · ' + G.stages.length + ' nhóm việc')]),
    h('div', 'fz-cols', cols)]), callout(sc.callout, tl, sc.callAt ?? 6.4, {left: 0, right: 0, bottom: '20px', margin: '0 auto', width: 'max-content'})]);
}

export const mocks = {fzSit, fzMap};
