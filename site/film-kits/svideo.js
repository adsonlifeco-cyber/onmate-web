// Film kit "svideo": the working side of Short Video, re-created in code for the video of that name: the same clip posted unchanged in three places, one shooting
// month that fills a scene library, three cuts of one video (TikTok, Reels, YouTube Shorts), subtitles and descriptions, the three upload screens, a four-week trial
// and one week of figures per place. All data is sample data ("Nhà Thơm" is a made-up brand): clips, texts and figures come from SM_SAMPLE.short of
// film-universe.js and every window or phone carries a "dựng lại · dữ liệu mẫu" badge. These are illustrations of the work, not of the platforms' own screens:
// TikTok, Instagram and YouTube change their screens, sizes and rules often, so the video points to their current help pages and never claims a ranking effect.
import {h, callout, jar} from '../film-kit.js';
import {chrome, wrap} from './core.js';
import {ai, pill, kpis, lineChart, button} from './atoms.js';
import {SM_SAMPLE} from '../film-universe.js';

export const deps = ['atoms'];

const V = SM_SAMPLE.short, PL = V.places, CL = V.clips;
const win = (url, body, tab) => chrome(url, h('div', 'at vs-pg', body), 'vs-win', tab);
const hd = (title, sub, right) => h('div', 'vs-hd', [h('b', 0, title), sub ? h('span', 'vs-sub', sub) : null, h('span', 'vs-fl'), right || null]);
const tip = (kids, cls = '') => h('div', 'vs-tip ' + cls, kids);
const SHORT = {tt: 'TikTok', rl: 'Reels', ys: 'Shorts'};
const pn = id => PL.find(p => p.id === id);
const n1 = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const thumb = (hue, cls = '') => h('i', 'vs-th vs-sm ' + cls, [jar(hue)]);

/* ---------- a small phone playing the clip, with the name of the place on top; o: {wm (another place's mark), sub, subc, cap} ---------- */
const mini = (id, o = {}) => {
  const p = pn(id);
  const wm = o.wm ? h('div', 'vs-wm', [h('i', 0, '♪'), h('b', 0, 'TikTok'), h('small', 0, '@nhathom')]) : null;
  const sub = o.sub ? h('div', 'vs-ms ' + (o.subc || ''), [h('span', 0, o.sub)]) : null;
  const rail = h('div', 'vs-mr', [h('i'), h('i'), h('i')]);
  const root = h('div', 'vs-mp ' + id, [
    h('div', 'vs-mt', [h('b', 0, p.name), h('span', 0, p.len)]),
    h('div', 'vs-mv', [h('div', 'vs-bg', [jar(24)]), wm, sub, rail, h('div', 'vs-mb', [h('b', 0, '@nhathom'), h('small', 0, o.cap || '')])])
  ]);
  root.wm = wm; root.sub = sub;
  return root;
};

/* ---------- the situation: one clip posted unchanged in three places ---------- */
export function vsCopy(sc, tl) {
  const cap = 'Đốt nến lần đầu #nenthom';
  const a = mini('tt', {cap, sub: 'Cắt bấc còn 5 mm'});
  const b = mini('rl', {wm: 1, cap, sub: 'Cắt bấc còn 5 mm', subc: 'low'});
  const c = mini('ys', {wm: 1, cap, sub: 'Cắt bấc còn 5 mm'});
  [a, b, c].forEach((m, i) => tl.at(m, .4 + i * .4));
  tl.on(b.wm, 3.2, 'hit'); tl.on(c.wm, 3.7, 'hit'); tl.on(b.sub, 4.4, 'bad');
  const rows = [['Dấu của nơi khác nằm trên video', 4], ['Chữ nằm sát nút bấm', 4.6], ['Một mô tả cho cả ba nơi', 5.2]].map(([t, at]) => tl.at(h('div', 'vs-ln', [ai('warn'), h('span', 0, t)]), at));
  const bad = h('div', 'vs-cd bad', [h('div', 'vs-mh', [h('b', 'vs-ct', 'Đăng nguyên bản ở mọi nơi'), pill('Dễ lệch', 'warn')]), rows]);
  const oks = [['Một bản riêng cho từng nơi', 6.6], ['Bỏ dấu, chữ nằm trong vùng an toàn', 7]].map(([t, at]) => tl.at(h('div', 'vs-ln ok', [ai('ok'), h('span', 0, t)]), at));
  const good = tl.at(h('div', 'vs-cd good', [h('div', 'vs-mh', [h('b', 'vs-ct', 'Cắt riêng cho từng nơi'), pill('Gọn hơn', 'ok')]), oks]), 6.3);
  tl.go(b.wm, 3.5, {px: .5, py: .5}); tl.go(rows[1], 4.9, {px: .5}); tl.go(good, 6.6, {px: .5});
  return wrap([h('div', 'vs-row', [a, b, c]), h('div', 'at vs-cmp', [bad, good]), callout(sc.callout, tl, sc.callAt ?? 7.4, {right: '24px', bottom: '22px'})]);
}

/* ---------- one shooting month: week board on top, eight clips and the three places each clip is cut for ---------- */
export function vsLot(sc, tl) {
  const steps = V.month.map(([w, t], i) => tl.at(h('div', 'vs-st' + (i === 1 ? ' cur' : ''), [h('small', 0, w), h('b', 0, t)]), .4 + i * .3));
  tl.on(steps[1], 1.8, 'now');
  const rows = CL.map(([n, tag, q, sec, hue], i) => {
    const dots = PL.map((p, j) => tl.at(h('i', 'vs-dt ' + p.id, null, {title: p.name}), 3 + i * .3 + j * .08 + .12));
    return tl.at(h('div', 'vs-rw', [thumb(hue), h('div', 'vs-rn', [h('b', 0, n), h('small', 0, tag + ' · ' + sec + ' giây')]), h('div', 'vs-ds', dots)]), 2.7 + i * .3);
  });
  const cnt = tl.at(pill(CL.length * PL.length + ' bản', 'info'), 6.4);
  const head = h('div', 'vs-gh', [h('b', 0, 'Một buổi quay'), cnt, h('span', 'vs-fl'), PL.map(p => h('small', 'vs-pl2 ' + p.id, SHORT[p.id]))]);
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Một buổi quay, tám clip. '), 'Mỗi clip được cắt cho ba nơi đăng.'])]), 7.2);
  tl.go(steps[1], 2, {px: .5, py: .5}); tl.go(rows[0], 3.3, {px: .3, py: .5}); tl.go(cnt, 6.6, {px: .5, py: .5}); tl.go(t1, 8.6, {px: .5});
  return wrap([win('quantri.nhathom.example › video-ngan › lo-quay', [
    hd('Lô quay tháng này', '8 clip · 3 nơi đăng', tl.at(pill('Số mẫu', 'warn'), .3)),
    h('div', 'vs-sts', steps), h('div', 'vs-cd vs-gr', [head, h('div', 'vs-rws', rows)]), t1
  ], 'Lô quay'), callout(sc.callout, tl, sc.callAt ?? 8, {right: '30px', bottom: '16px'})]);
}

/* ---------- the scene library: tabs with counts, tagged clips, three picked for a new video ---------- */
export function vsLib(sc, tl) {
  const tabs = V.tabs.map(([n, c], i) => h('span', 'vs-tb' + (i === 0 ? ' sel' : ''), [n, h('em', 0, String(c))]));
  const order = [5, 7, 1];
  const cards = CL.map(([n, tag, q, sec, hue], i) => tl.at(h('div', 'vs-cl', [thumb(hue, 'big'), h('div', 'vs-ci', [h('b', 0, n), h('small', 0, tag + ' · ' + sec + ' giây')]), pill(q, q === '4K' ? 'info' : 'muted'), h('i', 'vs-pk', order.indexOf(i) >= 0 ? String(order.indexOf(i) + 1) : '')]), .5 + i * .22));
  const slots = order.map((ci, i) => {
    const s = h('div', 'vs-sl', [h('small', 0, String(i + 1)), thumb(CL[ci][4], 'sm2'), h('b', 0, CL[ci][0])]);
    return tl.at(s, 4.2 + i * 1.2);
  });
  order.forEach((ci, i) => tl.on(cards[ci], 3.8 + i * 1.2, 'pick'));
  const total = tl.at(pill('3 cảnh · 0:14', 'ok'), 7.6);
  const strip = h('div', 'vs-cd vs-nw', [h('div', 'vs-mh', [h('b', 'vs-ct', 'Video mới · Đốt nến lần đầu'), total]), h('div', 'vs-sls', slots)]);
  const search = h('div', 'vs-sr', [ai('search'), h('span', 0, 'Tìm cảnh quay…')]);
  tl.go(tabs[0], 1.8, {px: .4, py: .5}); tl.go(cards[5], 3.9, {px: .5, py: .4}); tl.go(cards[7], 5.1, {px: .5, py: .4}); tl.go(cards[1], 6.3, {px: .5, py: .4}); tl.go(strip, 8, {px: .5, py: .5});
  return wrap([win('quantri.nhathom.example › video-ngan › thu-vien', [
    hd('Thư viện cảnh quay', null, tl.at(pill('Số mẫu', 'warn'), .3)),
    h('div', 'vs-bar2', [search, h('div', 'vs-tbs', tabs)]), h('div', 'vs-cls', cards), strip
  ], 'Thư viện'), callout(sc.callout, tl, sc.callAt ?? 8, {right: '30px', bottom: '16px'})]);
}

/* ---------- one video, three cuts: the source timeline on top, a card per place with its changes and its subtitle status ---------- */
export function vsCut(sc, tl) {
  const SEG = [['Mở', 0, 3], ['Bước 1', 3, 12], ['Bước 2', 12, 24], ['Kết', 24, 28]];
  const src = tl.at(h('div', 'vs-cd vs-src', [h('div', 'vs-mh', [h('b', 'vs-ct', 'Video gốc · Đốt nến lần đầu'), h('span', 'vs-nt', '0:28 · 1080 × 1920')]),
    h('div', 'vs-seg', SEG.map(([n, s, e]) => h('span', 'vs-sg', [n], {style: `width:${((e - s) / 28 * 100).toFixed(2)}%`})))]), .4);
  const cards = PL.map((p, i) => {
    const wm = h('div', 'vs-wm sm', [h('i', 0, '♪'), h('b', 0, 'TikTok')]);
    const pv = h('div', 'vs-pv ' + p.id, [jar(24), p.id === 'tt' ? null : wm, h('span', 'vs-pr', p.len)]);
    const bar = h('div', 'vs-bar', [h('i', 0, null, {style: `width:${p.id === 'ys' ? 53.6 : 100}%`})]);
    const rows = p.cuts.map((t, j) => tl.at(h('div', 'vs-ln ok', [ai('ok'), h('span', 0, t)]), 2.6 + i * .4 + j * .9));
    const wait = h('span', 'vs-pl', [pill('Chờ phụ đề', 'warn')]), done = tl.at(h('span', 'vs-pl', [pill('Đủ phụ đề', 'ok')]), 7.2 + i * .35);
    tl.on(wait, 7.2 + i * .35, 'gone');
    if (p.id !== 'tt') tl.on(wm, 3 + i * .4, 'gone');
    const card = tl.at(h('div', 'vs-cd vs-cut', [h('div', 'vs-mh', [h('b', 'vs-ct', p.name), h('span', 'vs-nt', p.len)]), pv, bar, rows, h('div', 'vs-mh', [wait, done, button('Xuất', {pressAt: 9.2 + i * .3}, tl)])]), 1.2 + i * .3);
    card.rows = rows; card.wm = wm;
    return card;
  });
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Mỗi nơi một bản. '), 'Bỏ dấu của nơi khác, chữ trong vùng an toàn, độ dài và mô tả riêng.'])]), 8.2);
  tl.go(src, 1.8, {px: .5, py: .5}); tl.go(cards[0].rows[0], 3, {px: .5}); tl.go(cards[1].rows[0], 4.6, {px: .5}); tl.go(cards[2].rows[1], 6.4, {px: .5}); tl.go(t1, 9.4, {px: .5});
  return wrap([win('quantri.nhathom.example › video-ngan › ban-cat', [
    hd('Cắt cho từng nơi', 'Đốt nến lần đầu', tl.at(pill('Số mẫu', 'warn'), .3)), src, h('div', 'vs-cuts', cards), t1
  ], 'Bản cắt'), callout(sc.callout, tl, sc.callAt ?? 8.6, {right: '30px', bottom: '14px'})]);
}

/* ---------- subtitles: the preview with its line, the lines with times, and the checks before saving ---------- */
export function vsCaption(sc, tl) {
  const L = V.lines, T = [1, 2.8, 4.6, 6.4];
  const sbt = h('span', 0, '');
  tl.swap(sbt, L.map(([t], i) => ({t: i ? T[i] : -1, text: t})));
  const pv = h('div', 'vs-pvf', [h('div', 'vs-bg', [jar(24)]), h('div', 'vs-pvs', [sbt]), h('small', 'vs-clk', '0:00 / 0:28')]);
  const rows = L.map(([t, at], i) => {
    const r = h('div', 'vs-tr', [h('span', 'vs-tm', at), h('span', 0, t)]);
    tl.at(r, .5 + i * .3);
    tl.on(r, T[i], 'cur');
    if (i < 3) tl.on(r, T[i + 1], 'past');
    return r;
  });
  const fixed = tl.at(h('div', 'vs-ck fixed', [ai('ok'), h('span', 0, 'Mô tả có lời mời nhắn tin'), pill('Đã thêm', 'ok')]), 8.2);
  const miss = h('div', 'vs-ck warn', [ai('warn'), h('span', 0, 'Mô tả có lời mời nhắn tin'), pill('Thiếu', 'warn')]);
  tl.at(miss, 7); tl.on(miss, 8.2, 'gone');
  const checks = h('div', 'vs-cks', [
    tl.at(h('div', 'vs-ck ok', [ai('ok'), h('span', 0, 'Phụ đề đủ cho toàn bộ lời nói'), pill('Đạt', 'ok')]), 6.2),
    tl.at(h('div', 'vs-ck ok', [ai('ok'), h('span', 0, 'Chữ đủ lớn, đủ tương phản'), pill('Đạt', 'ok')]), 6.6), miss, fixed]);
  const t1 = tl.at(tip([ai('info'), h('span', 0, 'Phụ đề giúp xem khi tắt tiếng; mô tả cho từng nơi viết riêng.')]), 9);
  tl.go(rows[1], 3.1, {px: .5, py: .5}); tl.go(pv, 4.2, {px: .5, py: .5}); tl.go(miss, 7.4, {px: .5}); tl.go(fixed, 8.5, {px: .5});
  return wrap([win('quantri.nhathom.example › video-ngan › phu-de', [
    hd('Phụ đề và mô tả', 'Đốt nến lần đầu', tl.at(pill('Số mẫu', 'warn'), .3)),
    h('div', 'vs-g2', [pv, h('div', 'vs-col', [h('div', 'vs-cd', [h('b', 'vs-ct', 'Lời thoại'), rows]), h('div', 'vs-cd', [h('b', 'vs-ct', 'Kiểm tra'), checks])])]), t1
  ], 'Phụ đề'), callout(sc.callout, tl, sc.callAt ?? 8, {right: '30px', bottom: '14px'})]);
}

/* ---------- the three upload screens, each with its own field, text and button ---------- */
export function vsUpload(sc, tl) {
  const BTN = {tt: 'Đăng', rl: 'Chia sẻ', ys: 'Tải lên'}, EXTRA = {tt: ['Ai có thể xem', 'Mọi người'], rl: ['Thêm nhạc', 'Âm thanh gốc'], ys: ['Hiển thị', 'Công khai']};
  const phones = PL.map((p, i) => {
    const txt = h('span', 0, '');
    tl.type(txt, p.text, 1.2 + i * 1.6, 1.4);
    const field = h('div', 'vs-fd', [h('small', 0, p.field), h('p', 0, [txt])]);
    const bt = h('div', 'vs-ub', [BTN[p.id]]);
    tl.on(bt, 7.4 + i * .5, 'press');
    const ok = tl.at(h('div', 'vs-ok', [ai('ok'), h('span', 0, 'Đã đăng · mẫu')]), 8 + i * .5);
    const ph = h('div', 'vs-mp up ' + p.id, [
      h('div', 'vs-mt', [h('b', 0, p.name), h('span', 0, 'Đăng video')]),
      h('div', 'vs-up', [h('div', 'vs-cv', [jar(24), h('span', 0, p.cover)]), field, h('div', 'vs-ex', [h('span', 0, EXTRA[p.id][0]), h('b', 0, EXTRA[p.id][1])]), bt, ok])
    ]);
    ph.field = field;
    return tl.at(ph, .4 + i * .3);
  });
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Mỗi nơi một chữ riêng. '), 'Tên ô và nút bấm do từng nền tảng quyết định; giao diện có thể khác.'])]), 6.2);
  phones.forEach((p, i) => tl.go(p.field, 1.4 + i * 1.6, {px: .5, py: .5}));
  tl.go(t1, 7.6, {px: .5});
  return wrap([h('div', 'vs-row', phones), h('div', 'at vs-cmp one', [t1]), callout(sc.callout, tl, sc.callAt ?? 8.4, {right: '24px', bottom: '22px'})]);
}

/* ---------- a four-week trial: views of two places, messages each week, and a decision that waits for more weeks ---------- */
export function vsTrial(sc, tl) {
  const T = V.trial, TT = T.tt, RL = T.rl;
  const chart = lineChart({w: 326, h: 236, label: 'Lượt xem mỗi tuần', series: [{name: 'TikTok', vals: TT.views, color: '#111827'}, {name: 'Reels', vals: RL.views, color: '#c13584'}], labels: T.weeks, yfmt: v => n1(v), mark: {i: 1, text: 'Tuần 2 · chưa kết luận', t: 3.8}}, tl, 1.2);
  const sum = a => a.reduce((x, y) => x + y, 0);
  const rows = [['TikTok', TT], ['Reels', RL]].map(([n, d], i) => tl.at(h('div', 'vs-tr2', [h('b', 0, n), h('span', 0, n1(sum(d.views)) + ' lượt xem'), h('span', 0, sum(d.msgs) + ' tin nhắn')]), 5 + i * .5));
  const dec = tl.at(h('div', 'vs-dec', [h('b', 0, 'Chưa chọn một nơi duy nhất'), h('span', 0, 'TikTok nhiều lượt xem hơn, Reels nhiều tin nhắn hơn. Thử thêm bốn tuần rồi chọn.')]), 7.2);
  const kn = h('div', 'vs-cd', [h('b', 'vs-ct', 'Tin nhắn mỗi tuần'), h('div', 'vs-ms2', [h('span'), T.weeks.map(w => h('small', 0, w)), h('b', 0, 'TikTok'), TT.msgs.map(v => h('span', 0, String(v))), h('b', 0, 'Reels'), RL.msgs.map(v => h('span', 0, String(v)))])]);
  tl.at(kn, 4.6);
  tl.go(chart, 3.9, {px: .3, py: .5}); tl.go(rows[0], 5.2, {px: .5}); tl.go(dec, 7.6, {px: .5, py: .5});
  return wrap([win('quantri.nhathom.example › video-ngan › thu-nghiem', [
    hd('Thử nghiệm bốn tuần', V.trial.videos + ' video mỗi tuần', tl.at(pill('Số mẫu', 'warn'), .3)),
    h('div', 'vs-g2 c', [h('div', 'vs-cd', [h('b', 'vs-ct', 'Lượt xem mỗi tuần'), chart]), h('div', 'vs-col', [h('div', 'vs-cd', [h('b', 'vs-ct', 'Cộng bốn tuần'), rows]), kn])]), dec
  ], 'Thử nghiệm'), callout(sc.callout, tl, sc.callAt ?? 8, {right: '30px', bottom: '14px'})]);
}

/* ---------- one week of figures per place: views, finished, saves, messages; each place counts views its own way ---------- */
export function vsStats(sc, tl) {
  const sum = k => PL.reduce((a, p) => a + p[k], 0);
  const finish = Math.round(PL.reduce((a, p) => a + p.views * p.finish, 0) / sum('views'));
  const k = kpis([
    {label: 'Lượt xem', to: sum('views'), fmt: n1}, {label: 'Xem hết', value: finish + '%', sub: 'tính theo lượt xem'},
    {label: 'Lưu', to: sum('saves')}, {label: 'Tin nhắn', to: sum('msgs')}
  ], tl, .4, .25);
  const topV = PL.reduce((a, p) => p.views > a.views ? p : a), topM = PL.reduce((a, p) => p.msgs > a.msgs ? p : a);
  const cols = PL.map((p, i) => {
    const bd = [];
    if (p === topV) bd.push(tl.at(pill('Nhiều lượt xem nhất', 'info'), 5.2));
    if (p === topM) bd.push(tl.at(pill('Nhiều tin nhắn nhất', 'ok'), 6));
    const tile = tl.at(h('div', 'vs-cd vs-pc ' + p.id, [h('div', 'vs-mh', [h('b', 'vs-ct', p.name), h('span', 'vs-nt', p.len)]),
      [['Lượt xem', n1(p.views)], ['Xem hết', p.finish + '%'], ['Lưu', String(p.saves)], ['Tin nhắn', String(p.msgs)]].map(([a, b]) => h('div', 'vs-kv', [h('small', 0, a), h('b', 0, b)])), h('div', 'vs-bd', bd)]), 2 + i * .4);
    return tile;
  });
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Mỗi nơi tính lượt xem một kiểu. '), 'So từng nơi với chính nó qua các tuần, đừng so con số giữa các nơi.'])]), 7.4);
  tl.go(k.children[0], 1.2, {px: .5, py: .5}); tl.go(cols[0], 4.6, {px: .5, py: .3}); tl.go(cols[1], 6.2, {px: .5, py: .3}); tl.go(t1, 8, {px: .5});
  return wrap([win('quantri.nhathom.example › video-ngan › so-lieu', [
    hd('Số liệu một tuần', 'Ba nơi đăng', tl.at(pill('Số mẫu', 'warn'), .3)), k, h('div', 'vs-pcs', cols), t1
  ], 'Số liệu'), callout(sc.callout, tl, sc.callAt ?? 8.4, {right: '30px', bottom: '14px'})]);
}

export const mocks = {vsCopy, vsLot, vsLib, vsCut, vsCaption, vsUpload, vsTrial, vsStats};
