// Film kit "rreels": the working side of Reels, re-created in code for the video of that name: a Reels that opens with a logo and a long greeting, an idea board
// grouped by kind, a 30-second script on a timeline, one shooting session that gives eight videos, the 9:16 frame with its safe zones, the check before posting,
// the covers on a profile grid and the share of viewers still watching every 3 seconds. All data is sample data ("Nhà Thơm" is a made-up brand): ideas, script,
// curve and figures come from SM_SAMPLE.reels of film-universe.js and every window or phone carries a "dựng lại · dữ liệu mẫu" badge. These are illustrations of
// the work, not of Instagram's own screens: Instagram changes its screens, sizes and rules often, so the video points to its current help pages.
import {h, html, callout, jar} from '../film-kit.js';
import {chrome, wrap, handset} from './core.js';
import {ai, pill, kpis, lineChart, button} from './atoms.js';
import {SM_SAMPLE} from '../film-universe.js';

export const deps = ['atoms'];

const R = SM_SAMPLE.reels, SC = R.script;
const win = (url, body, tab) => chrome(url, h('div', 'at rr-pg', body), 'rr-win', tab);
const hd = (title, sub, right) => h('div', 'rr-hd', [h('b', 0, title), sub ? h('span', 'rr-sub', sub) : null, h('span', 'rr-fl'), right || null]);
const tip = (kids, cls = '') => h('div', 'rr-tip ' + cls, kids);
const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

/* ---------- a Reels on a phone: dark video, rail of buttons, name and caption, progress line, tab bar ---------- */
const RI = {
  heart: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
  comment: 'M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z',
  send: 'M2.01 21L23 12 2.01 3 2 10l15 2-15 2z',
  more: 'M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
  music: 'M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z',
  cam: 'M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z',
  reel: 'M4 3h16a2 2 0 012 2v14a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2zm5 5v8l7-4-7-4z'
};
const ri = (k, cls = '') => html(`<svg class="at-i rr-ic ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${RI[k]}"/></svg>`);

// o: {body (inside the video), cls (video background), art (jar picture), hue, sub (subtitle text or node), cap (caption under the name)}
const reel = (o = {}) => {
  const {body = null, cls = '', art = true, hue = 24, sub = null, cap = SC.title} = o;
  const bar = h('i', 'rr-pgi');
  const nx = h('div', 'rr-nx', [jar(150)]);
  const vd = h('div', 'rr-vd ' + cls, [art ? h('div', 'rr-bg', [jar(hue)]) : null, body]);
  const sb = sub ? h('div', 'rr-sb', [typeof sub === 'string' ? h('span', 0, sub) : sub]) : null;
  const root = h('div', 'rr-rl', [
    nx, vd, sb,
    h('div', 'rr-st', [h('b', 0, '9:41'), h('i', 'rr-bt')]),
    h('div', 'rr-top', [h('b', 0, 'Reels'), ri('cam')]),
    h('div', 'rr-rail', [[['heart', '318'], ['comment', '96'], ['send', '']].map(([k, c]) => h('div', 'rr-rb', [ri(k), c ? h('small', 0, c) : null])), ri('more')]),
    h('div', 'rr-bot', [h('div', 'rr-who', [h('i', 'rr-av', 'N'), h('b', 0, 'nhathom'), h('span', 'rr-fo', 'Theo dõi')]), h('p', 'rr-cp', cap), h('div', 'rr-au', [ri('music'), h('span', 0, 'Âm thanh gốc · nhathom')])]),
    h('div', 'rr-pb', [bar]),
    h('div', 'rr-nav', [ai('home'), ai('search'), ai('plus'), ri('reel', 'on'), h('i', 'rr-nv', 'N')])
  ]);
  root.vd = vd; root.sb = sb; root.bar = bar; root.nx = nx;
  return root;
};
const phone = r => handset(r, 'left');
const panel = kids => h('div', 'at rr-sp', kids);

/* ---------- the situation: a video that opens with a logo and a long greeting, and viewers who swipe on ---------- */
export function rrOpen(sc, tl) {
  const gr = h('p', 'rr-gr', '');
  tl.type(gr, 'Xin chào các bạn! Hôm nay Nhà Thơm xin giới thiệu đến cả nhà bộ sưu tập nến thơm mới của cửa hàng.', .5, 3.6);
  const lg = h('div', 'rr-lg', [h('i', 'rr-lc', 'N'), h('b', 0, 'Nhà Thơm'), gr]);
  const r = reel({art: false, cls: 'splash', body: lg, cap: 'Giới thiệu bộ sưu tập nến mới'});
  tl.on(r.bar, .5, 'go');
  tl.on(r, 7, 'swipe');
  const vr = [0, 3, 6].map((s, i) => tl.at(h('div', 'rr-vr', [h('small', 0, 'Giây ' + s), h('span', 'rr-vb', [h('i')]), h('b', 0, R.retain[i] + '%')], {style: `--v:${R.retain[i]}%`}), 1.2 + i * 2.1));
  const fl = [['Mở bằng logo và lời chào dài', 4.4], ['Chưa nói khách được gì', 5.7], ['Người xem lướt sang video khác', 7.2]].map(([t, at]) => tl.at(h('div', 'rr-fg', [ai('warn'), h('span', 0, t)]), at));
  const sp = panel([h('small', 'rr-cap', 'Người xem còn lại'), h('div', 'rr-vrs', vr), h('div', 'rr-fgs', fl)]);
  tl.go(vr[1], 3.5, {px: .5, py: .5}); tl.go(fl[0], 4.7, {px: .5}); tl.go(fl[2], 7.4, {px: .5});
  return wrap([phone(r), sp, callout(sc.callout, tl, sc.callAt ?? 7.4, {right: '24px', bottom: '40px'})]);
}

/* ---------- the idea board: questions from customers on top, ideas grouped under four kinds ---------- */
export function rrIdeas(sc, tl) {
  const qs = ['Thắp nến lần đầu thế nào?', 'Cất nến sao cho đúng?', 'Bấc nến cắt bao nhiêu?'];
  const qn = qs.map((q, i) => tl.at(h('span', 'rr-qc', [ai('chat'), q]), .4 + i * .45));
  const cards = [];
  const groups = R.ideas.map(([g, list], gi) => tl.at(h('div', 'rr-gp', [
    h('div', 'rr-gh', [h('b', 0, g), h('em', 0, String(list.length))]),
    list.map(([n, tag, hue], i) => {
      const c = h('div', 'rr-id', [h('i', 'rr-th rr-sm', [jar(hue)]), h('div', 'rr-it', [h('b', 0, n), h('small', 0, tag)])]);
      cards.push(c);
      return tl.at(c, 2.4 + gi * .6 + i * .3);
    })
  ]), 2.1 + gi * .6));
  [0, 1, 2].forEach(i => { tl.on(qn[i], 5 + i * .4, 'hit'); tl.on(cards[i], 5 + i * .4, 'src'); });
  const cnt = tl.at(pill('8 ý tưởng', 'info'), 7);
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Luôn có sẵn ít nhất tám ý. '), 'Chia theo nhóm; mỗi ý một video.'])]), 7.6);
  tl.go(qn[0], 4.8, {px: .5, py: .5}); tl.go(cards[0], 5.4, {px: .3, py: .5}); tl.go(groups[2], 7, {px: .5, py: .3}); tl.go(t1, 8.4, {px: .5});
  return wrap([win('quantri.nhathom.example › reels › y-tuong', [
    hd('Bảng ý tưởng Reels', 'Tháng này', cnt),
    h('div', 'rr-qs', [h('small', 'rr-lb', 'Khách hỏi'), qn]),
    h('div', 'rr-gps', groups), t1
  ], 'Ý tưởng'), callout(sc.callout, tl, sc.callAt ?? 6.6, {right: '30px', bottom: '24px'})]);
}

/* ---------- the script: four beats on a timeline with picture, subtitle, voice and music tracks ---------- */
export function rrScript(sc, tl) {
  const B = SC.beats, HUE = [24, 24, 58, 92];
  const pos = s => (s / SC.len * 100).toFixed(2);
  const sbt = h('span', 0, '');
  tl.swap(sbt, B.map((b, i) => ({t: i ? [0, 3.6, 5.6, 7.6][i] : -1, text: b[4]})));
  const pv = h('div', 'rr-pvf', [h('div', 'rr-pva', [jar(24)]), h('div', 'rr-pvs', [sbt])]);
  const clock = h('small', 'rr-clk', '');
  tl.swap(clock, [{t: -1, text: '0:00 / ' + mmss(SC.len)}, {t: 3.6, text: '0:03 / ' + mmss(SC.len)}, {t: 5.6, text: '0:12 / ' + mmss(SC.len)}, {t: 7.6, text: '0:24 / ' + mmss(SC.len)}, {t: 9.2, text: '0:30 / ' + mmss(SC.len)}]);
  const rows = B.map(([n, s, e, shot, line], i) => {
    const r = h('div', 'rr-br', [h('b', 0, n), h('span', 'rr-bt2', mmss(s) + ' – ' + mmss(e)), h('span', 0, shot), h('em', 0, '“' + line + '”')]);
    tl.at(r, .5 + i * .35);
    tl.on(r, [1.6, 3.6, 5.6, 7.6][i], 'cur');
    if (i < 3) tl.on(r, [3.6, 5.6, 7.6][i], 'past');
    return r;
  });
  const lane = (cls, blocks, t0) => h('div', 'rr-ln', blocks.map(([s, e, label, extra], i) => tl.at(h('div', 'rr-bk ' + cls + (extra || ''), [h('span', 0, label)], {style: `left:${pos(s)}%;width:${pos(e - s)}%`}), t0 + i * .25)));
  const ph = h('i', 'rr-ph');
  [[3.6, 'a'], [5.6, 'b'], [7.6, 'c'], [9.2, 'd']].forEach(([t, c]) => tl.on(ph, t, c));
  const tr = [
    ['Hình', lane('v', B.map(([n, s, e]) => [s, e, n]), 1.6)],
    ['Phụ đề', lane('s', [[0, 3, 'Phụ đề 1'], [3, 12, 'Phụ đề 2'], [12, 24, 'Phụ đề 3'], [24, 30, 'Lời mời']], 2.2)],
    ['Giọng', lane('a', [[0, SC.voice, 'Giọng đọc · ' + SC.voice + ' giây']], 2.8)],
    ['Nhạc', lane('m', [[0, SC.len, 'Nhạc nền nhỏ dần ở cuối']], 3.2)]
  ];
  const ruler = h('div', 'rr-rul', [0, 10, 20, 30].map(s => h('small', 0, mmss(s), {style: `left:${pos(s)}%`})));
  const t1 = tl.at(tip([ai('info'), h('span', 0, 'Lời thoại, chữ trên video và phụ đề nói cùng một thông điệp.')]), 8.2);
  const bar = h('div', 'rr-tbar', [h('b', 0, SC.title.split(':')[0] + ' · ' + SC.len + ' giây'), h('span', 'rr-fl'), clock, button('Thêm cảnh', {kind: 'ghost', icon: 'plus'}), button('Thu giọng', {kind: 'ghost'}), button('Xuất', {pressAt: 9.4}, tl)]);
  tl.go(rows[1], 3.9, {px: .5, py: .5}); tl.go(tr[1][1], 6, {px: .5, py: .5}); tl.go(t1, 8.4, {px: .5});
  return wrap([win('quantri.nhathom.example › video › dung-reels', [
    bar, h('div', 'rr-mid', [pv, h('div', 'rr-bts', [h('div', 'rr-bh', [h('span', 0, 'Nhịp'), h('span', 0, 'Thời gian'), h('span', 0, 'Cảnh'), h('span', 0, 'Câu')]), rows])]),
    h('div', 'rr-tls', [h('div', 'rr-trw', [h('span', 'rr-tn0'), ruler]), tr.map(([n, l]) => h('div', 'rr-trw', [h('span', 'rr-tn', n), l])), ph]), t1
  ], 'Dựng video dọc'), callout(sc.callout, tl, sc.callAt ?? 6.4, {right: '24px', bottom: '14px'})]);
}

/* ---------- one shooting session: eight shots ticked off, eight vertical videos coming out ---------- */
export function rrBatch(sc, tl) {
  const IDEAS = R.ideas.flatMap(([g, l]) => l.map(([n, tag, hue]) => ({g, n, tag, hue})));
  const prep = [['Điện thoại, chân đỡ', 'cam'], ['Ánh sáng tự nhiên', 'star'], ['Người xuất hiện đã đồng ý', 'person']].map(([t, ic], i) => tl.at(h('span', 'rr-pc', [ic === 'cam' ? ri('cam') : ai(ic), t]), .4 + i * .4));
  const T = i => 2 + i * .55;
  const rows = IDEAS.map((d, i) => {
    const ck = h('i', 'rr-ck', [ai('ok')]);
    tl.on(ck, T(i), 'on');
    return tl.at(h('div', 'rr-sr', [ck, h('b', 0, d.n), h('small', 0, d.tag)]), 1.4 + i * .1);
  });
  const SHORT = ['Thắp nến', 'Cất nến', 'Cắt bấc', 'Rót sáp', 'Đóng hộp', 'Trước – sau', 'Cốc nến', 'Đậu nành'];
  const thumbs = IDEAS.map((d, i) => tl.at(h('div', 'rr-tbx', [h('div', 'rr-tbv rr-sm', [jar(d.hue)]), h('small', 0, SHORT[i])]), T(i) + .25));
  const done = h('b', 'rr-dn', '');
  tl.swap(done, [{t: -1, text: '0/8'}, ...IDEAS.map((d, i) => ({t: T(i) + .2, text: (i + 1) + '/8'}))]);
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Quay theo lô. '), 'Một buổi cố định cho tám video; ánh sáng và người quay giữ nguyên.'])]), 7.2);
  tl.go(rows[0], 2.1, {px: .2, py: .5}); tl.go(rows[7], 6.2, {px: .2, py: .5}); tl.go(thumbs[3], 6.9, {px: .5, py: .5}); tl.go(t1, 7.8, {px: .5});
  return wrap([win('quantri.nhathom.example › reels › buoi-quay', [
    hd('Buổi quay cố định', 'Một buổi, nhiều video'),
    h('div', 'rr-pcs', prep),
    h('div', 'rr-g2', [
      h('div', 'rr-cd', [h('div', 'rr-mh', [h('b', 'rr-ct', 'Danh sách cảnh quay'), done]), h('div', 'rr-srs', rows)]),
      h('div', 'rr-cd', [h('div', 'rr-mh', [h('b', 'rr-ct', 'Video ra từ buổi quay'), h('small', 'rr-nt', 'Tám Reels')]), h('div', 'rr-tbs', thumbs)])
    ]), t1
  ], 'Buổi quay'), callout(sc.callout, tl, sc.callAt ?? 6.4, {right: '30px', bottom: '24px'})]);
}

/* ---------- the vertical frame: three red zones where the buttons of the app cover the picture, and the subtitle moved out of them ---------- */
export function rrSafe(sc, tl) {
  const sbt = h('div', 'rr-sb', [h('span', 0, 'Bước 1: cắt bấc còn 5 mm')]);
  const z = (cls, kids) => h('div', 'rr-z ' + cls, kids);
  const zt = z('top', [h('b', 0, 'nhathom'), h('span', 'rr-fo', 'Theo dõi')]);
  const zb = z('bot', [h('i', 'rr-l1'), h('i', 'rr-l2'), h('i', 'rr-l3')]);
  const zr = z('rt', [ri('heart'), ri('comment'), ri('send')]);
  const fr = h('div', 'rr-fr', [h('div', 'rr-bg rr-frb', [jar(24)]), sbt, zt, zb, zr]);
  [[zt, 2.4], [zb, 3.4], [zr, 4.4]].forEach(([n, t]) => tl.on(n, t, 'on'));
  tl.on(sbt, 5.6, 'bad'); tl.on(sbt, 7.4, 'fix');
  const zones = R.zones.map(([t, k], i) => tl.at(h('div', 'rr-zl', [h('i', 'rr-zs'), h('span', 0, t)]), 2.4 + i));
  const spec = h('div', 'rr-spec', R.spec.map(([k, v]) => h('div', 0, [h('small', 0, k), h('b', 0, v)])));
  const mk = (t, st) => { const n = h('div', 'rr-cr ' + st, [h('i', 'rr-ci', [ai('ok', 'o'), ai('warn', 'w')]), h('span', 0, t)]); return n; };
  const c1 = tl.at(mk('Chữ nằm trong vùng an toàn', 'ok'), 5), c2 = tl.at(mk('Chữ lớn, đọc được khi tắt tiếng', 'ok'), 5.3);
  const c3 = tl.at(mk('', 'warn'), 5.6), c4 = tl.at(mk('Sản phẩm nằm giữa khung', 'ok'), 5.9);
  tl.swap(c3.querySelector('span'), [{t: -1, text: 'Nút bấm cuối video che chữ cuối'}, {t: 7.4, text: 'Chữ cuối đã lùi khỏi nút bấm'}]);
  tl.on(c3, 7.4, 'fixed');
  tl.go(zones[2], 4.6, {px: .4}); tl.go(sbt, 5.8, {px: .5, py: .5}); tl.go(c3, 7.6, {px: .4, py: .5});
  return wrap([win('quantri.nhathom.example › video › vung-an-toan', [
    hd('Khung dọc · vùng an toàn', 'Khung 9:16', tl.at(pill('Vùng đỏ dễ bị che', 'bad'), 2.2)),
    h('div', 'rr-sf', [fr, h('div', 'rr-col', [
      h('div', 'rr-cd', [h('b', 'rr-ct', 'Vùng dễ bị che'), zones]),
      h('div', 'rr-cd', [h('b', 'rr-ct', 'Kích thước'), spec]),
      h('div', 'rr-cd', [h('b', 'rr-ct', 'Kiểm tra khung'), c1, c2, c3, c4])
    ])])
  ], 'Vùng an toàn'), callout(sc.callout, tl, sc.callAt ?? 8, {right: '24px', bottom: '16px'})]);
}

/* ---------- the check before posting: the list from the video, tested on a phone; the one item that fails is fixed ---------- */
export function rrCheck(sc, tl) {
  const r = reel({hue: 92, cap: 'Mời nhắn tin', sub: 'Nhắn để chọn mùi hợp phòng'});
  const sbt = r.sb;
  tl.on(sbt, 4.6, 'bad'); tl.on(sbt, 7, 'fix');
  const TICK = [1.8, 2.6, 3.4, 4.6, 7.8];
  const rows = R.before.map(([t, ok], i) => {
    const n = h('div', 'rr-cr', [h('i', 'rr-ci', [ai('ok', 'o'), ai('warn', 'w')]), h('span', 0, t)]);
    tl.at(n, .6 + i * .5);
    return tl.on(n, TICK[i], ok ? 'ok' : 'warn');
  });
  tl.swap(rows[3].querySelector('span'), [{t: -1, text: R.before[3][0]}, {t: 7, text: 'Chữ cuối đã lùi vào trong'}]);
  tl.on(rows[3], 7, 'fixed');
  const t1 = tl.at(h('div', 'rr-tip', [ai('info'), h('span', 0, 'Nhạc và hình: kiểm tra quyền theo hướng dẫn hiện hành của Instagram trước khi đăng.')]), 8.2);
  const ok = tl.at(pill('Sẵn sàng đăng', 'ok'), 9.2);
  const sp = panel([h('small', 'rr-cap', 'Xem thử trên điện thoại, rồi đối chiếu'), h('div', 'rr-crs', rows), t1, h('div', 'rr-okr', [ok])]);
  tl.go(rows[0], 1.6, {px: .6}); tl.go(rows[3], 4.8, {px: .6}); tl.go(sbt, 6.2, {px: .5, py: .5}); tl.go(rows[3], 7.2, {px: .6});
  return wrap([phone(r), sp, callout(sc.callout, tl, sc.callAt ?? 6.2, {right: '24px', bottom: '24px'})]);
}

/* ---------- covers: three frames to choose from, then every tile of the profile grid in the same cover style ---------- */
export function rrCover(sc, tl) {
  const TT = ['Bước 1', 'Cắt bấc', 'Thắp nến', 'Cất nến', 'Rót sáp', 'Đóng hộp', 'Trước – sau', 'Cốc nến', 'Đậu nành'];
  const HU = [24, 58, 92, 150, 340, 212, 34, 196, 60];
  const tiles = TT.map((t, i) => {
    const c = h('div', 'rr-tl m' + (i + 1), [
      h('div', 'rr-tm', [jar(HU[i])]),
      h('div', 'rr-tc', [h('b', 0, t), h('div', 'rr-tj rr-sm', [jar(HU[i])])]),
      ri('reel', 'rr-tp')
    ]);
    return tl.at(c, .4 + i * .15);
  });
  const ph = handset(h('div', 'rr-pf', [
    h('div', 'rr-pbr', [h('b', 0, 'nhàthơm'), ai('plus'), ai('gear')]),
    h('div', 'rr-ppf', [h('i', 'rr-pav', 'N'), h('div', 'rr-pst', [['128', 'bài viết'], ['12,4k', 'theo dõi'], ['86', 'đang theo dõi']].map(([n, l]) => h('div', 0, [h('b', 0, n), h('small', 0, l)])))]),
    h('div', 'rr-pbi', [h('b', 0, 'Nhà Thơm'), h('span', 0, 'Nến thơm thủ công · TP.HCM')]),
    h('div', 'rr-pbt', [h('span', 0, 'Theo dõi'), h('span', 0, 'Nhắn tin')]),
    h('div', 'rr-ptb', [ai('dash'), ri('reel', 'on')]),
    h('div', 'rr-pgd', tiles)
  ]), 'left');
  const cands = R.covers.map(([t, hue], i) => tl.at(h('div', 'rr-cn', [h('div', 'rr-cv', [h('i', 'rr-cvk', 'Nhà Thơm'), h('b', 0, t), h('div', 'rr-cvj rr-sm', [jar(hue)])]), h('small', 0, 'Khung ' + (i + 1))]), 2.2 + i * .45));
  tl.on(cands[0], 4.2, 'sel');
  tiles.forEach((n, i) => tl.on(n, i === 0 ? 4.8 : 5.8 + i * .3, 'cv'));
  const fl = tl.at(h('div', 'rr-fg', [ai('warn'), h('span', 0, 'Lưới lộn xộn: mỗi video một kiểu')]), 1.6);
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Ảnh bìa hiện trên lưới hồ sơ. '), 'Chọn khung rõ chữ, cùng phong cách.'])]), 8);
  const sp = panel([h('small', 'rr-cap', 'Chọn ảnh bìa cho từng Reels'), h('div', 'rr-cns', cands), fl, t1]);
  tl.go(fl, 1.8, {px: .5}); tl.go(cands[0], 4, {px: .5, py: .5}); tl.go(tiles[4], 6.8, {px: .5, py: .5}); tl.go(t1, 8.2, {px: .5});
  return wrap([ph, sp, callout(sc.callout, tl, sc.callAt ?? 7.2, {right: '24px', bottom: '40px'})]);
}

/* ---------- reading the numbers: share of viewers still watching, every 3 seconds, and what to change in the next video ---------- */
export function rrRetention(sc, tl) {
  const k = kpis([
    {label: 'Xem hết', value: R.finish + '%', delta: '+' + (R.finish - R.finishPrev) + '%', up: true},
    {label: 'Giây rời nhiều nhất', value: 'Giây ' + R.worst},
    {label: 'Thời gian xem TB', value: R.watchAvg + ' giây', delta: '+' + (R.watchAvg - R.watchAvgPrev), up: true}
  ], tl, .4, .3);
  const chart = lineChart({w: 372, h: 210, label: 'Người xem còn lại theo giây', series: [{name: 'Người xem còn lại', vals: R.retain, color: '#e8793b', area: true}], labels: R.retain.map((_, i) => i * 3 + 's'), yfmt: v => v + '%', mark: {i: 2, text: '6s · Còn lại ' + R.retain[2] + '%', t: 4.4}}, tl, 1.6);
  const hints = [['Giây ' + R.worst, 'Mở đầu chưa nói lợi ích'], ['Giây 9', 'Cảnh kéo dài, thêm chữ'], ['Cuối', 'Lời mời rõ']].map(([a, b], i) => tl.at(h('div', 'rr-hn', [h('i', 'rr-hk', String(i + 1)), h('div', 0, [h('b', 0, a), h('span', 0, b)])]), 5.6 + i * .7));
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Sửa ở video sau. '), 'Đo lại cùng chỉ số để thấy chỗ tụt đã khác chưa.'])]), 8.6);
  tl.go(k.children[1], 2.4, {px: .5, py: .5}); tl.go(chart, 4.6, {px: .25, py: .5}); tl.go(hints[0], 5.9, {px: .5}); tl.go(hints[2], 7.4, {px: .5}); tl.go(t1, 9, {px: .5});
  return wrap([win('quantri.nhathom.example › video › nguoi-xem', [
    hd('Người xem còn lại theo giây', 'Đốt nến lần đầu', tl.at(pill('Số mẫu', 'warn'), .3)), k,
    h('div', 'rr-g2 c', [h('div', 'rr-cd', [h('b', 'rr-ct', 'Người xem còn lại'), chart]), h('div', 'rr-cd', [h('b', 'rr-ct', 'Gợi ý sửa'), hints])]), t1
  ], 'Người xem'), callout(sc.callout, tl, sc.callAt ?? 8, {right: '30px', bottom: '16px'})]);
}

export const mocks = {rrOpen, rrIdeas, rrScript, rrBatch, rrSafe, rrCheck, rrCover, rrRetention};
