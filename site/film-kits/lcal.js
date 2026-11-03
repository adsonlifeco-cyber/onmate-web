// Film kit "lcal": the working side of Lịch đăng nội dung, re-created in code for the video of that name: a month where posts come in bursts, the weekly rhythm, the hours
// the Page's followers are online, the queue with its owners, the month calendar (December 2026), the checks before a post is scheduled, a spare post taking the place of a
// post that was not approved in time, and the monthly report of the calendar. All data is sample data ("Nhà Thơm" is a made-up brand): the posts, hours and figures come from
// SM_SAMPLE.sched of film-universe.js and every window carries a "dựng lại · dữ liệu mẫu" badge. These are illustrations of the work, not of the current Meta Business Suite:
// Meta changes its screens often, so the video says so. Nothing here promises a result: the hours are things to try and adjust, the report numbers are sample numbers.
import {h, callout, jar} from '../film-kit.js';
import {chrome, wrap} from './core.js';
import {ai, pill, kpis, barChart, button, check, select} from './atoms.js';
import {SM_SAMPLE} from '../film-universe.js';

export const deps = ['atoms'];

const S = SM_SAMPLE, D = S.sched, M = D.month, H = D.hours;
const win = (url, body, tab) => chrome(url, h('div', 'at ld-pg', body), 'ld-win', tab);
const hd = (title, sub, right) => h('div', 'ld-hd', [h('b', 0, title), sub ? h('span', 'ld-sub', sub) : null, h('span', 'ld-fl'), right || null]);
const tip = kids => h('div', 'ld-tip', kids);
const NAME = {h: 'Chị Hạnh', l: 'Anh Long'}, HUE = {h: 168, l: 215};
const av = (id, s = 22) => h('i', 'ld-av', NAME[id][NAME[id].indexOf(' ') + 1], {style: `--h:${HUE[id]};--s:${s}px`});
// the four kinds of content; the icon is the one of the Page's tool
const KIND = {post: ['Bài trên Trang', 'list'], vid: ['Video dọc', 'eye'], story: ['Stories', 'star'], zalo: ['Tin Zalo', 'chat']};
const legend = drafts => h('div', 'ld-lg', [Object.entries(KIND).map(([k, [l]]) => h('span', k, l)), drafts ? h('span', 'dr', 'Bản nháp') : null]);
const TONE = {'Đã hẹn giờ': 'ok', 'Chờ duyệt': 'warn', 'Bản nháp': 'muted'};

/* ---------- the month grid of December 2026: it starts on Tuesday, so the first row begins on Monday 30/11 ---------- */
const cal = (posts, chip) => {
  const by = {}, out = {cell: {}, chip: []};
  posts.forEach((p, k) => (by[p[0]] = by[p[0]] || []).push(k));
  const cells = Array.from({length: 35}, (_, i) => {
    const inM = i >= 1 && i <= 31, label = inM ? i : i < 1 ? 30 : i - 31;
    const chips = inM ? (by[i] || []).map(k => (out.chip[k] = chip(posts[k], k))) : [];
    const n = h('div', 'ld-dy' + (inM ? '' : ' o'), [h('small', 'ld-dn', String(label)), chips]);
    if (inM) out.cell[i] = n;
    return n;
  });
  out.by = by;
  out.el = h('div', 'ld-cal', [H.days.map(d => h('span', 'ld-dh', d)), cells]);
  return out;
};
const chipEl = p => h('div', 'ld-ch ' + p[3] + (p[4] === 'd' ? ' dr' : ''), [h('b', 0, p[1]), h('span', 0, p[2])]);

/* ---------- the situation: posts when someone remembered, bunched on a few days, long empty stretches ---------- */
export function ldGap(sc, tl) {
  const B = D.before;
  const g = cal(B, (p, k) => tl.at(h('div', 'ld-ch s ' + p[2], [h('span', 0, p[1])]), .4 + k * .28));
  const used = new Set(B.map(p => p[0])), runs = [];
  let from = 0;
  for (let d = 1; d <= 32; d++) { if (d <= 31 && !used.has(d)) { if (!from) from = d; } else if (from) { runs.push([from, d - 1]); from = 0; } }
  const long = runs.filter(r => r[1] - r[0] >= 5), longest = Math.max(...runs.map(r => r[1] - r[0] + 1));
  const two = Object.keys(g.by).filter(d => g.by[d].length > 1).map(Number);
  long.forEach(([a, b], j) => { for (let d = a; d <= b; d++) tl.on(g.cell[d], 3.4 + j, 'gap'); });
  two.forEach(d => tl.on(g.cell[d], 5.4, 'dup'));
  const sm = h('div', 'ld-sm', [tl.at(pill(B.length + ' bài trong tháng', 'muted'), 3), tl.at(pill('Dài nhất: ' + longest + ' ngày không đăng', 'bad'), 3.4), tl.at(pill(two.length + ' ngày đăng dồn 2 bài', 'warn'), 5.4)]);
  tl.go(g.cell[13], 3.6, {px: .5, py: .5}); tl.go(g.cell[22], 4.6, {px: .5, py: .5}); tl.go(g.cell[5], 5.6, {px: .5, py: .6});
  return wrap([win('quantri.nhathom.example › lich-dang › thang-12', [hd('Lịch đăng · Tháng 12', 'Trước khi có lịch'), sm, g.el, legend()], 'Lịch đăng'), callout(sc.callout, tl, sc.callAt ?? 7.2, {right: '24px', bottom: '22px'})]);
}

/* ---------- the rhythm: how many of each kind a week, on which days, with what the team can keep up ---------- */
export function ldRhythm(sc, tl) {
  const KS = ['post', 'vid', 'story', 'zalo'], DAYS = [[1, 3, 5], [0, 2], [], [4]]; // Tue + Thu + Sat (the hours to try), Mon + Wed, no fixed day for Stories, Fri
  const rows = D.rhythm.map(([name, rate, note], i) => {
    const t = 2.4 + i * .75;
    const dots = !DAYS[i].length ? h('small', 'ld-nd', 'Không cố định ngày') : h('div', 'ld-wd', H.days.map((d, j) => { const n = h('span', 'ld-dd', [h('i'), h('small', 0, d)]); if (DAYS[i].includes(j)) tl.on(n, t + .5, 'on'); return n; }));
    return tl.at(h('div', 'ld-rr ' + KS[i], [h('i', 'ld-ic', [ai(KIND[KS[i]][1])]), h('div', 'ld-rn', [h('b', 0, name), h('small', 0, note)]), h('b', 'ld-rt', rate), dots]), t);
  });
  const total = tl.at(pill(DAYS.flat().length + ' mục cố định mỗi tuần', 'info'), 5.4);
  const left = h('div', 'ld-cd ld-rh', [h('div', 'ld-mh', [h('b', 'ld-ct', 'Nhịp mỗi tuần'), total]), rows]);
  const inputs = [['Số người làm', '2 người', [av('h', 18), av('l', 18)]], ['Dịp, ưu đãi', 'Cuối năm, Giáng sinh', null], ['Bài đã duyệt', D.spare.length + ' bài dự phòng', null]].map(([l, v, a], i) =>
    tl.at(h('div', 'ld-in', [h('div', 'ld-ix', [h('small', 0, l), h('b', 0, v)]), a ? h('span', 'ld-avs', a) : null, ai('ok')]), .4 + i * .45));
  const right = h('div', 'ld-cd ld-ip', [h('b', 'ld-ct', 'Bạn đưa vào'), inputs]);
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Đăng đều quan trọng hơn đăng nhiều. '), 'Bắt đầu theo số người làm; tăng khi duy trì đều ba tuần.'])]), 6.4);
  tl.go(inputs[0], 1, {px: .5}); tl.go(rows[0], 2.8, {px: .55}); tl.go(rows[2], 4.3, {px: .55}); tl.go(total, 5.5, {px: .5}); tl.go(t1, 6.8, {px: .5});
  return wrap([win('quantri.nhathom.example › lich-dang › nhip-dang', [hd('Nhịp đăng', 'Nhịp để bắt đầu · Nhà Thơm (mẫu)'), h('div', 'ld-g2 g-rh', [left, right]), t1], 'Nhịp đăng'), callout(sc.callout, tl, sc.callAt ?? 7.2, {right: '24px', bottom: '22px'})]);
}

/* ---------- the hours: when the Page's followers are online, the peaks, the hours to try ---------- */
export function ldHours(sc, tl) {
  const colOf = t => H.cols.filter(x => x <= +t.split(':')[0]).length - 1;
  const head = h('div', 'ld-hr h', [h('span', 'ld-hk'), H.cols.map(c => h('span', 'ld-hk', c + 'h'))]);
  const cells = H.days.map(() => []);
  const rows = H.days.map((d, r) => {
    cells[r] = H.heat[r].map(v => h('span', 'ld-hc', null, {style: `--v:${v / 100}`}));
    return tl.at(h('div', 'ld-hr', [h('span', 'ld-hk', d), cells[r]]), .4 + r * .2);
  });
  const lg = tl.at(h('div', 'ld-hl', [h('small', 0, 'Ít người trực tuyến'), h('i'), h('small', 0, 'Nhiều')]), 2.4);
  const grid = h('div', 'ld-cd ld-hm', [h('div', 'ld-mh', [h('b', 'ld-ct', 'Khi người theo dõi trực tuyến'), h('small', 'ld-nt', 'Thống kê của Trang · mẫu')]), head, rows, lg]);
  const T = [4.6, 6.2, 7.8];
  const sug = H.try.map(([d, t, why], i) => {
    const n = tl.at(h('div', 'ld-sg', [h('i', 'ld-sn', String(i + 1)), h('div', 'ld-sx', [h('b', 0, 'Thứ ' + (H.days.indexOf(d) + 2) + ' · ' + t), h('small', 0, why)])]), T[i] + .2);
    tl.on(cells[H.days.indexOf(d)][colOf(t)], T[i], 'pk');
    return n;
  });
  const right = h('div', 'ld-cd ld-sgs', [h('b', 'ld-ct', 'Giờ nên thử'), h('small', 'ld-nt', 'Thử vài tuần rồi chỉnh'), sug]);
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Mỗi Trang một giờ khác nhau. '), 'Đọc từ thống kê của chính Trang, không dùng giờ chung cho mọi nơi.'])]), 9);
  tl.go(cells[1][2], 4.5, {px: .5, py: .5}); tl.go(cells[3][4], 6.1, {px: .5, py: .5}); tl.go(cells[5][5], 7.7, {px: .5, py: .5}); tl.go(t1, 9.2, {px: .5});
  return wrap([win('quantri.nhathom.example › lich-dang › gio-dang', [hd('Giờ đăng', 'Nhà Thơm (mẫu)'), h('div', 'ld-g2 g-hr', [grid, right]), t1], 'Giờ đăng'), callout(sc.callout, tl, sc.callAt ?? 9.4, {right: '24px', bottom: '22px'})]);
}

/* ---------- the queue: every post has a day, an hour, a channel and an owner; a post waiting for approval is approved ---------- */
export function ldQueue(sc, tl) {
  const Q = D.queue, TB = D.queueTabs, ch2k = {'Fanpage': 'post', 'Video dọc': 'vid', 'Stories': 'story'};
  const tabs = h('div', 'ld-tb', TB.map(([t, n], i) => h('span', i ? '' : 'on', [t, h('small', 0, String(n))])));
  const head = h('div', 'ld-qr hd', ['Bài', 'Kênh', 'Giờ đăng', 'Người duyệt', 'Trạng thái', ''].map(t => h('span', 0, t)));
  const rows = Q.map(([title, fmt, ch, when, own, st], i) => {
    const k = ch2k[ch], pend = st === 'Chờ duyệt';
    const stat = [pill(st, TONE[st])];
    let btn = h('small', 'ld-mn', '⋯');
    if (pend) { const done = tl.at(pill('Đã hẹn giờ', 'ok'), 5.5); tl.on(stat[0], 5.5, 'out'); stat.push(done); btn = tl.at(button('Duyệt', {kind: 'soft', pressAt: 5.2}, tl), 3.8); }
    const row = h('div', 'ld-qr ' + k, [h('div', 'ld-qt', [h('i', 'ld-th', [ai(KIND[k][1])]), h('div', 'ld-qx', [h('b', 0, title), h('small', 0, fmt)])]), h('span', 'ld-qc', ch), h('span', 'ld-qw', when), h('span', 'ld-ow', [av(own, 20), h('small', 0, NAME[own])]), h('span', 'ld-c', stat), btn]);
    row.btn = btn;
    return tl.at(row, .5 + i * .3);
  });
  tl.on(rows[1], 3.4, 'hot'); tl.on(rows[1], 5.7, 'fine');
  const card = h('div', 'ld-cd ld-ql', [head, rows, h('small', 'ld-ft', '1–' + Q.length + ' trên ' + M.length + ' (mẫu)')]);
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Mỗi bài có ngày, giờ, kênh và người phụ trách. '), 'Bài chờ duyệt xong mới được hẹn giờ.'])]), 7);
  tl.go(rows[0], 1.4, {px: .5}); tl.go(rows[1], 3.5, {px: .5}); tl.go(rows[1].btn, 5, {px: .5, py: .5}); tl.go(rows[1].btn, 5.2, {px: .5, py: .5, click: true}); tl.go(t1, 7.2, {px: .5});
  return wrap([win('quantri.nhathom.example › lich-dang › hang-cho', [hd('Hàng chờ đăng', 'Tuần 1 – 5/12', null), tabs, card, t1], 'Hàng chờ'), callout(sc.callout, tl, sc.callAt ?? 7.8, {right: '24px', bottom: '22px'})]);
}

/* ---------- the month: everything scheduled on one calendar, the drafts still to approve ---------- */
export function ldMonth(sc, tl) {
  const nS = M.filter(p => p[4] === 's').length, nD = M.length - nS;
  const g = cal(M, (p, k) => tl.at(chipEl(p), .6 + k * .17));
  const drafts = M.map((p, k) => p[4] === 'd' ? k : -1).filter(k => k >= 0), k24 = M.findIndex(p => p[0] === 24);
  drafts.forEach((k, j) => tl.on(g.chip[k], 5.6 + j * .25, 'hi'));
  const tabs = h('div', 'ld-tb r', ['Tháng', 'Tuần', 'Danh sách'].map((t, i) => h('span', i ? '' : 'on', t)));
  const sm = h('div', 'ld-sm', [tl.at(pill(nS + ' đã hẹn giờ', 'ok'), 4.6), tl.at(pill(nD + ' bản nháp', 'muted'), 5.4), h('span', 'ld-fl'), legend(true)]);
  const p24 = M[k24];
  const ds = tl.at(h('div', 'ld-ds', [ai('calendar'), h('span', 0, [h('b', 0, 'Thứ 5 · 24/12 · ' + p24[1]), ' · ' + p24[2] + ' · Fanpage · Chị Hạnh · ', pill('Đã hẹn giờ', 'ok')])]), 7.6);
  tl.go(g.chip[0], 1.2, {px: .5, py: .5}); tl.go(g.chip[6], 3.4, {px: .5, py: .5}); tl.go(g.chip[drafts[0]], 5.8, {px: .5, py: .5}); tl.go(g.chip[k24], 7.4, {px: .5, py: .5});
  return wrap([win('quantri.nhathom.example › lich-dang › thang-12', [hd('Lịch đăng · Tháng 12', '2026', tabs), sm, g.el, ds], 'Lịch đăng'), callout(sc.callout, tl, sc.callAt ?? 9, {right: '24px', bottom: '22px'})]);
}

/* ---------- the checks before a post is scheduled; the scheduling itself is done with the platform's own tool ---------- */
export function ldCheck(sc, tl) {
  const P = M.find(p => p[0] === 10), CK = ['Nội dung đã được Chị Hạnh duyệt', 'Liên kết bấm được', 'Ảnh đúng khung 1:1', 'Có bài dự phòng cho khung này'];
  const im = h('div', 'ld-im', [jar(30), h('i', 'ld-fr')]); tl.on(im, 4.4, 'fit');
  const prev = h('div', 'ld-cd ld-pv', [h('div', 'ld-ph', [h('i', 'ld-nt2', 'NT'), h('div', 'ld-pn', [h('b', 0, S.page.name), h('small', 0, 'Bài trên Trang · Một ảnh · 1:1')])]), h('p', 'ld-tx', 'Lần đầu thắp nến, hãy để cháy đủ một giờ để mặt nến chảy đều. Bạn đã thử chưa? Nhắn tin để bên mình gợi ý mùi hợp phòng của bạn.'), im]);
  const cks = CK.map((t, i) => check(t, false, tl, 2.4 + i));
  const bw = h('div', 'ld-bw', [button('Hẹn giờ', {icon: 'calendar', pressAt: 6.6}, tl)]); tl.on(bw, 5.6, 'rdy');
  const ok = tl.at(h('div', 'ld-ok', [ai('ok'), h('div', 0, [h('b', 0, 'Đã hẹn giờ · Thứ 5 · 10/12 · ' + P[1]), h('small', 0, 'Dùng công cụ hẹn giờ của nền tảng; bài vẫn nằm trong lịch để xem lại')])]), 6.9);
  const form = h('div', 'ld-cd ld-fm', [h('b', 'ld-ct', 'Hẹn giờ đăng'), h('div', 'ld-ff', [select('Ngày', 'Thứ 5, 10/12/2026'), select('Giờ', P[1])]), h('div', 'ld-kn', [ai('people'), 'Kênh: ' + S.page.name + ' · Trang']), h('div', 'ld-ck', cks), h('div', 'ld-br', [bw]), ok]);
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Hẹn giờ trước, nhưng luôn có người xem lại. '), 'Lịch tuần được xem lại mỗi tuần.'])]), 7.8);
  tl.go(im, 2.2, {px: .5, py: .5}); tl.go(cks[0], 2.5, {px: .3}); tl.go(cks[2], 4.5, {px: .3}); tl.go(bw, 6.4, {px: .5}); tl.go(bw, 6.6, {px: .5, click: true}); tl.go(ok, 7.2, {px: .5});
  return wrap([win('quantri.nhathom.example › lich-dang › hen-gio', [hd('Hẹn giờ bài đăng', 'Thứ 5 · 10/12'), h('div', 'ld-g2 g-ck', [prev, form]), t1], 'Hẹn giờ'), callout(sc.callout, tl, sc.callAt ?? 8.2, {right: '24px', bottom: '22px'})]);
}

/* ---------- a spare post takes the place of a post that was not approved in time ---------- */
export function ldSpare(sc, tl) {
  const main = M.find(p => p[0] === 22), [t0, t1] = [main[2], D.spare[0][0]];
  const ttl = h('b', 'ld-st', ''); tl.swap(ttl, [{t: -1, text: t0}, {t: 5.4, text: t1}]);
  const bad = tl.at(pill('Chưa được duyệt', 'bad'), 1.6), good = tl.at(pill('Đã hẹn giờ', 'ok'), 5.6); tl.on(bad, 5.6, 'out');
  const from = tl.at(pill('Từ bài dự phòng', 'info'), 5.8);
  const slot = tl.at(h('div', 'ld-cd ld-sl', [h('i', 'ld-th', [ai('list')]), h('div', 'ld-qx', [h('small', 0, 'Khung đăng · Thứ 3 · 22/12 · ' + main[1]), ttl]), from, h('span', 'ld-c', [bad, good])]), .4);
  const spare = D.spare.map(([title, fmt], i) => tl.at(h('div', 'ld-sp', [h('i', 'ld-th', [ai(i === 1 ? 'eye' : 'list')]), h('div', 'ld-qx', [h('b', 0, title), h('small', 0, fmt)]), h('small', 'ld-us', 'Đã dùng')]), 2.4 + i * .3));
  tl.on(spare[0], 4.2, 'sel'); tl.on(spare[0], 5.4, 'used');
  const shelf = h('div', 'ld-cd ld-sv', [h('div', 'ld-mh', [h('b', 'ld-ct', 'Bài dự phòng'), h('small', 'ld-nt', 'Soạn sẵn, đã duyệt')]), spare]);
  const LOG = [['21/12 · 17:00', 'Bài «' + t0 + '» chưa được duyệt', 'warn', 1.8], ['21/12 · 17:10', 'Chọn bài dự phòng «' + t1 + '» cho khung này', 'info', 4.4], ['21/12 · 17:12', 'Đã hẹn giờ lại; «' + t0 + '» dời sang tuần sau', 'ok', 5.8]];
  const log = h('div', 'ld-cd ld-lgc', [h('b', 'ld-ct', 'Ghi lại'), LOG.map(([w, t, tn, at]) => tl.at(h('div', 'ld-le ' + tn, [h('small', 0, w), h('span', 0, t)]), at))]);
  const left = h('div', 'ld-col', [shelf]);
  const note = tl.at(h('div', 'ld-nb', [ai('info'), h('span', 0, 'Còn ' + (D.spare.length - 1) + ' bài dự phòng. Soạn thêm một bài để luôn có sẵn ' + D.spare.length + ' bài.')]), 6.8);
  const t2 = tip([ai('info'), h('span', 0, [h('b', 0, 'Luôn có vài bài sẵn. '), 'Dùng khi có việc đột xuất hoặc bài chính chưa duyệt kịp.'])]);
  tl.go(slot, 1.6, {px: .5}); tl.go(spare[0], 4.1, {px: .5, py: .5}); tl.go(spare[0], 4.3, {px: .5, py: .5, click: true}); tl.go(slot, 5.6, {px: .6}); tl.go(note, 7, {px: .5});
  return wrap([win('quantri.nhathom.example › lich-dang › bai-du-phong', [hd('Bài dự phòng', 'Tuần 21 – 27/12'), slot, h('div', 'ld-g2 g-sp', [left, log]), note, t2], 'Bài dự phòng'), callout(sc.callout, tl, sc.callAt ?? 7.4, {right: '24px', bottom: '22px'})]);
}

/* ---------- the monthly report of the calendar: due, on time, replaced, late, and the asks by slot (the sample month is September) ---------- */
export function ldReport(sc, tl) {
  const R = D.report;
  const k = kpis([
    {label: 'Bài đến hạn', to: R.due, fmt: String, sub: 'Theo lịch tháng 9'},
    {label: 'Đăng đúng giờ', to: R.onTime, fmt: String, sub: R.onTime + ' / ' + R.due + ' bài'},
    {label: 'Thay bằng dự phòng', to: R.spare, fmt: String, sub: 'Bài chính chưa duyệt kịp'},
    {label: 'Đăng trễ', to: R.late, fmt: String, sub: 'Ghi lại lý do'}
  ], tl, .5, .22);
  const bars = tl.at(h('div', 'ld-cd', [h('div', 'ld-mh', [h('b', 'ld-ct', 'Tin nhắn hỏi mua theo khung giờ'), h('small', 'ld-nt', R.asks + ' tin trong tháng')]),
    barChart({bars: R.slots.map(([l, v], i) => ({label: l, v, color: i < R.good ? 'var(--a)' : '#9ab9f5'})), max: 16, vfmt: v => v + ' tin'}, tl, 2.8, .3)]), 2.6);
  const big = tl.at(h('div', 'ld-cd ld-bg', [h('b', 'ld-ct', 'Bài kéo theo tin nhắn'), h('div', 'ld-bn', [h('b', 0, String(R.askPosts)), h('small', 0, 'bài có tin nhắn hỏi mua')]), h('div', 'ld-bn', [h('b', 0, String(R.asks)), h('small', 0, 'tin nhắn hỏi mua trong tháng')])]), 4.4);
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Đọc lịch cùng nội dung. '), 'Giữ khung có tin nhắn hỏi mua, thử khung khác vài tuần rồi chỉnh.'])]), 8);
  tl.go(k.children[1], 2, {px: .5, py: .5}); tl.go(bars, 4.2, {px: .6, py: .5}); tl.go(big, 5.8, {px: .5, py: .5}); tl.go(t1, 8.2, {px: .5});
  return wrap([win('quantri.nhathom.example › bao-cao › lich-dang', [hd('Báo cáo lịch đăng', 'Tháng 9/2026', tl.at(pill('Số mẫu', 'warn'), .3)), k, h('div', 'ld-g2 g-rp', [bars, big]), t1], 'Báo cáo lịch'), callout(sc.callout, tl, sc.callAt ?? 8.6, {right: '24px', bottom: '22px'})]);
}

export const mocks = {ldGap, ldRhythm, ldHours, ldQueue, ldMonth, ldCheck, ldSpare, ldReport};
