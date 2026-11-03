// Film kit "rpv": the screens of the Ads Reporting video: a report with two names for the same thing, the dictionary of the three numbers, the campaign lists of Google Ads and Meta, the two platforms side by side
// with the conditions that must be the same, the sum against the report, the line that opens the report, cost beside the results, the cost of every day, the week against the weeks before, the calendar of
// the reports and the change log. Sample data from DA_SAMPLE.rp of film-universe.js ("Nhà Thơm" is a made-up shop; the figures are illustrations, the real screens of Google and Meta may differ). Prefix rp-.
// The Looker Studio window comes from the library "lwin", the sheets and the document from "gdocs"; the windows of Google Ads and Meta are drawn here.
import {h, callout, nf} from '../film-kit.js';
import {wrap, chrome, ico} from './core.js';
import {ai, ICONS} from './atoms.js';
import {lwWin, lwQ, lwCh, lwScores, lwCols, lwBars, lwTable, lwNote} from './lwin.js';
import {gwalk, gdoc, gchip} from './gdocs.js';
import {DA_SAMPLE} from '../film-universe.js';

export const deps = ['lwin', 'gdocs', 'atoms'];

const S = DA_SAMPLE.rp, CALL = {right: '24px', bottom: '22px'};
const ic = (k, cls = '') => ICONS.includes(k) ? ai(k, cls) : ico(k, cls);
const money = n => nf(n) + '₫';
const sum = (t, j) => t.rows.reduce((a, r) => a + r[j], 0);
const out = (win, sc, tl, at = 6.4) => wrap([win, callout(sc.callout, tl, sc.callAt ?? at, CALL)]);
const DAYS = ['29/09', '30/09', '01/10', '02/10', '03/10', '04/10', '05/10'];
const PAGES = ['Tuần này', 'Nền tảng', 'Theo ngày', 'Nhịp xem', 'Ghi chú'];
// the cursor goes to a row, a card or a field, which is lit for a moment and then goes back
const pick = (tl, n, go, off, cls = 'cur') => { tl.go(n, go, {px: .3}); tl.on(n, go + .1, cls); if (off) tl.on(n, off, 'off'); };
const win = o => { const w = lwWin({name: S.name, ...o}); w.classList.add('rp-w'); return w; };
const note = (text, tl, t, tone = '') => tl.at(lwNote(text, tone), t);

/* ---------- the situation: six numbers on one report, each platform with its own words, and the note of the owner ---------- */
export function rpSit(sc, tl) {
  const tiles = S.crowd.map(([l, v, p]) => lwCh(l, [h('b', 'rp-num', v), h('small', 0, p)]));
  tiles.forEach((n, i) => tl.at(n, .4 + i * .13));
  [2, 3].forEach((i, k) => pick(tl, tiles[i], 2.0 + k * .8, 0, 'warn'));
  [4, 5].forEach((i, k) => pick(tl, tiles[i], 3.6 + k * .8, 0, 'warn'));
  const sticky = tl.at(h('div', 'rp-sticky', [h('b', 0, 'Ghi chú của chủ shop (mẫu)'), S.ask.map(q => h('span', 0, q))]), 5.2);
  const w = win({mode: 'view', body: [h('div', 'rp-hd0', [h('b', 0, 'Quảng cáo'), h('small', 0, S.week + '/2026')]), h('div', 'rp-g', tiles), sticky]});
  return out(w, sc, tl, 6.2);
}

/* ---------- the dictionary: the name in the report, what each platform calls it, where the conversion comes from, who keeps it ---------- */
export function rpDict(sc, tl) {
  const rows = [...S.dict, ['Lấy từ', S.dictMore[0][1], S.dictMore[1][1]], [S.dictMore[2][0], S.dictMore[2][1], S.dictMore[2][1]]];
  const s = gwalk({name: 'Từ điển số liệu quảng cáo', tabs: ['Từ điển', 'Ghi chú'], head: ['Tên trong báo cáo', 'Google Ads gọi là', 'Meta gọi là'], rows, w: ['160px', '1fr', '1fr'], total: 10, url: 'docs.google.com/spreadsheets/d/1AbC…/edit'}, tl, [
    {t: 2.0, r: 0, c: 0, ref: 'A2', fx: rows[0][0]}, {t: 3.0, r: 2, c: 0, ref: 'A4', fx: rows[2][0]}, {t: 3.8, r: 2, c: 1, ref: 'B4', fx: rows[2][1]},
    {t: 4.6, r: 2, c: 2, ref: 'C4', fx: rows[2][2]}, {t: 5.6, r: 3, c: 1, ref: 'B5', fx: rows[3][1]}, {t: 6.4, r: 3, c: 2, ref: 'C5', fx: rows[3][2]}]);
  return out(s.win, sc, tl, 6.6);
}

/* ---------- the campaign list of Google Ads and of Meta: the date range, the three columns the report takes, and where each goes ---------- */
const ads = (kind, tl) => {
  const g = kind === 'g', T = g ? S.google : S.meta, tpl = '1.8fr 1.1fr 1.1fr 1fr';
  const conv = v => g ? String(v) : h('span', 'rp-cv', [h('b', 0, String(v)), h('small', 0, 'Lượt mua hàng')]);
  const name = n => h('span', 'rp-cp', [g ? h('i', 'rp-dot') : h('i', 'rp-sw', [h('u')]), h('span', 0, [h('b', 0, n), h('small', 0, g ? 'Tìm kiếm · Đã bật' : 'Doanh số · Đang chạy')])]);
  const row = (vals, cls) => h('div', 'rp-tr' + (cls ? ' ' + cls : ''), vals.map((v, j) => h('span', j ? 'rp-r' : '', v)), {style: `--cols:${tpl}`});
  const head = row(T.cols, 'rp-th'), body = T.rows.map(([n, c, k, v], i) => tl.at(row([name(n), money(c), nf(k), conv(v)]), .5 + i * .3));
  const total = tl.at(row([h('b', 0, g ? 'Tổng: tất cả chiến dịch' : 'Kết quả từ 2 chiến dịch'), money(sum(T, 1)), nf(sum(T, 2)), conv(sum(T, 3))], 'rp-sum'), 1.1);
  const dt = tl.at(h('span', 'rp-dt', [ic('calendar'), g ? '29 thg 9 – 5 thg 10, 2026' : 'Khoảng thời gian: 29 thg 9 – 5 thg 10, 2026', ic('down')]), .3);
  const to = g ? ['Chi phí', 'Lượt nhấp', 'Chuyển đổi (quảng cáo)'] : S.dict.map((d, i) => `${d[2]} → ${S.side[i][0]}`);
  const pills = to.map(t => h('span', 'rp-pl', t));
  const map = h('div', 'rp-map', [h('em', 0, 'Đưa vào báo cáo'), pills]);
  const sp = h('span', 'rp-sp');
  const top = g ? h('div', 'rp-gt', [ic('menu'), h('i', 'rp-gl', [h('u'), h('u'), h('u')]), h('b', 0, 'Google Ads'), sp, h('span', 'rp-acc', ['Nhà Thơm (mẫu)', h('small', 0, '123-456-7890')]), h('i', 'rp-av', 'N')])
    : h('div', 'rp-gt', [ic('menu'), h('i', 'rp-ml', '∞'), h('b', 0, 'Trình quản lý quảng cáo'), h('span', 'rp-acc', ['Nhà Thơm (mẫu)', ic('down')]), sp, h('span', 'rp-sr', [ic('search'), 'Tìm kiếm']), h('i', 'rp-av', 'N')]);
  const nav = g ? ['Tổng quan', 'Chiến dịch', 'Nhóm quảng cáo', 'Quảng cáo', 'Từ khóa', 'Báo cáo'].map((t, i) => h('div', 'rp-ni' + (i === 1 ? ' cur' : ''), [ic(['home', 'flag', 'list', 'image', 'search', 'chart'][i]), t]))
    : ['home', 'chart', 'flag', 'people', 'gear'].map((k, i) => h('i', 'rp-nv' + (i === 1 ? ' cur' : ''), [ic(k)]));
  const tabs = g ? null : h('div', 'rp-tabs', ['Chiến dịch', 'Bộ quảng cáo', 'Quảng cáo'].map((t, i) => h('span', i ? '' : 'cur', t)));
  const main = h('div', 'rp-mn', [h('div', 'rp-mh', g ? [h('b', 0, 'Chiến dịch'), sp.cloneNode(), dt] : [tabs, sp.cloneNode(), dt]), h('div', 'rp-card', [head, body, total]), tl.at(map, 2.4)]);
  const page = h('div', 'at lw-pg rp-ad' + (g ? '' : ' rp-m'), [top, h('div', 'lw-row', [h('div', g ? 'rp-nav' : 'rp-rail', nav), main])]);
  const win = chrome(g ? 'ads.google.com/aw/campaigns' : 'adsmanager.facebook.com/adsmanager/manage/campaigns', page, 'rp-win', g ? 'Chiến dịch - Google Ads' : 'Trình quản lý quảng cáo');
  return {win, dt, th: [...head.children], total, pills, map};
};
// the cursor visits the date range and the three columns; each column lights its pill below the table
const adsWalk = (a, tl) => {
  pick(tl, a.dt, 1.9, 2.8);
  [1, 2, 3].forEach((j, k) => { tl.go(a.th[j], 3.0 + k * .9, {px: .5}); tl.on(a.th[j], 3.1 + k * .9, 'cur'); tl.on(a.pills[j - 1], 3.2 + k * .9, 'cur'); });
  tl.go(a.total, 5.9, {px: .3}); tl.on(a.total, 6.0, 'cur');
};
export function rpGads(sc, tl) { const a = ads('g', tl); adsWalk(a, tl); return out(a.win, sc, tl, 6.6); }
export function rpMeta(sc, tl) { const a = ads('m', tl); adsWalk(a, tl); return out(a.win, sc, tl, 6.6); }

/* ---------- the two platforms side by side: the numbers, then the conditions that must be the same; the time zone of Meta differs ---------- */
export function rpSide(sc, tl) {
  const fmt = (n, i) => i ? nf(n) : money(n);
  const rows = [...S.side.map(([n, a, b], i) => [S.dict[i][1], fmt(a, i), fmt(b, i), n]), ...S.zone.map(([c, a, b, u]) => [c, a, b === 'GMT−8' ? gchip(b, 'warn') : b, u])];
  const s = gwalk({name: 'Hai nền tảng cạnh nhau', tabs: ['Tuần 29/09', 'Điều kiện'], head: ['Số liệu / điều kiện', 'Google Ads', 'Meta', 'Dùng trong báo cáo'], rows, w: ['1.1fr', '1fr', '1fr', '1.3fr'], r: [1, 2], total: 10, url: 'docs.google.com/spreadsheets/d/1AbC…/edit'}, tl, [
    {t: 2.0, r: 0, c: 1, ref: 'B2', fx: rows[0][1]}, {t: 3.0, r: 0, c: 2, ref: 'C2', fx: rows[0][2]}, {t: 4.0, r: 2, c: 3, ref: 'D4', fx: rows[2][3]},
    {t: 5.2, r: 3, c: 2, ref: 'C5', fx: 'GMT−8'}, {t: 6.2, r: 3, c: 3, ref: 'D5', fx: rows[3][3]}]);
  return out(s.win, sc, tl, 6.6);
}

/* ---------- the sum of the two platforms against the report: two rows match, the conversions differ by two ---------- */
export function rpCheck(sc, tl) {
  const rows = S.check.map(([m, a, b, r], i) => [m, a, b, gchip(r, r === 'Khớp' ? 'ok' : 'warn'), i === 2 ? 'Xem múi giờ của Meta' : '']);
  const s = gwalk({name: 'Đối chiếu tổng quảng cáo', tabs: ['Tuần 29/09', 'Lịch sử'], head: ['Chỉ số', 'Cộng hai nền tảng', 'Trong báo cáo', 'Kết quả', 'Việc tiếp theo'], rows, w: ['1fr', '1.1fr', '1.1fr', '90px', '1.5fr'], r: [1, 2], total: 9, url: 'docs.google.com/spreadsheets/d/1AbC…/edit'}, tl, [
    {t: 2.0, r: 0, c: 1, ref: 'B2', fx: rows[0][1]}, {t: 3.0, r: 0, c: 2, ref: 'C2', fx: rows[0][2]}, {t: 4.0, r: 1, c: 3, ref: 'D3', fx: 'Khớp'},
    {t: 5.1, r: 2, c: 2, ref: 'C4', fx: rows[2][2]}, {t: 6.1, r: 2, c: 4, ref: 'E4', fx: rows[2][4]}]);
  return out(s.win, sc, tl, 6.5);
}

/* ---------- the line that opens the report: the question is typed, then the date range, the sources and the time the numbers were taken ---------- */
export function rpHead(sc, tl) {
  const H = S.head, q = h('b', 'rp-q');
  tl.type(q, H.q, 1.0, 1.9);
  const lines = [['Khoảng ngày', H.range], ['Nguồn', H.src], ['Lấy số lúc', H.pulled], ['Người giữ', H.keeper]].map(([l, v], i) => tl.at(h('p', 'rp-ln', [h('em', 0, l), h('span', 0, v)]), 3.1 + i * .55));
  const box = h('div', 'rp-hb', [q, h('div', 'rp-lns', lines)]);
  const ks = tl.at(lwCh('', lwScores(H.tiles.map(([l, v]) => [l, v, '']))), 5.6);
  tl.go(box, 0.8, {px: .3, click: true}); tl.on(box, .9, 'cur');
  lines.forEach((n, i) => { if (i < 3) pick(tl, n, 3.4 + i * .55, 5.3); });
  tl.on(box, 5.5, 'off'); { const t0 = ks.lastChild.tiles[0]; tl.go(t0, 6.0, {px: .9, py: .8}); tl.on(t0, 6.1, 'cur'); }
  const w = win({mode: 'edit', tool: 'Thêm biểu đồ', pages: PAGES, cur: 0, body: [box, ks]});
  w.classList.add('rp-ord');
  return out(w, sc, tl, 6.6);
}

/* ---------- cost beside the results: bars of the cost of each platform, then the cost of one conversion ---------- */
export function rpCost(sc, tl) {
  const mx = Math.max(...S.cost.map(c => c[1])), bars = lwBars(S.cost.map(([n, c]) => [n, Math.round(c / mx * 100), money(c)]));
  const t = lwTable([{t: 'Nền tảng', w: '1fr'}, {t: 'Chi phí', r: 1}, {t: 'Chuyển đổi', r: 1}, {t: 'Chi phí / chuyển đổi', r: 1, w: '1.3fr'}], S.cost.map(([n, c, v]) => [n, money(c), String(v), money(Math.round(c / v))]), tl, {t0: 3.0, step: .35});
  const total = S.cost.reduce((a, c) => a + c[1], 0), nt = note(`Tổng ${money(total)}, bằng chi phí quảng cáo ở bảng tuần.`, tl, 5.4);
  const c1 = tl.at(lwCh(S.week + '/2026', bars), .5), c2 = tl.at(lwCh('Chi phí bên cạnh kết quả', t), 2.6);
  tl.go(bars.rows[0], 1.4, {px: .45}); tl.go(bars.rows[1], 2.0, {px: .45});
  pick(tl, t.rows[0], 3.9, 4.6); pick(tl, t.rows[1], 4.5, 0);
  tl.go(nt, 5.9, {px: .9});
  return out(win({mode: 'view', pages: PAGES, cur: 1, body: [lwQ('Tiền quảng cáo đã đi đâu?'), c1, c2, nt]}), sc, tl, 6.6);
}

/* ---------- the cost of every day: a column for each day of each platform, the tallest one is picked and asks what changed that day ---------- */
export function rpTrend(sc, tl) {
  const g = lwCols(S.gDay, DAYS, -1), m = lwCols(S.mDay, DAYS, -1);
  const c1 = tl.at(lwCh('Google Ads · chi phí mỗi ngày (nghìn ₫)', g), .5), c2 = tl.at(lwCh('Meta · chi phí mỗi ngày (nghìn ₫)', m), 1.0);
  const nt = note('Cột cao bất thường thì xem hôm đó có đổi gì không.', tl, 5.2);
  const hi = Math.max(...S.gDay), at = S.gDay.indexOf(hi);
  tl.go(g.cols[at], 2.4, {px: .5}); tl.on(g.cols[at], 2.5, 'cur'); tl.on(m.cols[at], 3.6, 'cur');
  tl.go(m.cols[at], 3.5, {px: .5});
  tl.go(nt, 5.5, {px: .9});
  return out(win({mode: 'view', pages: PAGES, cur: 2, body: [lwQ('Tiền đi nhiều hay ít vào ngày nào?'), c1, c2, nt]}), sc, tl, 6.4);
}

/* ---------- the week against the weeks before: the small line under each number is last week, and the table has the four weeks ---------- */
export function rpPace(sc, tl) {
  const P = S.prev, [cost, clicks, conv] = [S.weeks[3][1], sum(S.google, 2) + sum(S.meta, 2), S.weeks[3][2]];
  const ks = lwScores([['Chi phí', money(cost), 'Tuần trước ' + money(P.cost)], ['Lượt nhấp', nf(clicks), 'Tuần trước ' + nf(P.clicks)], ['Chuyển đổi', String(conv), 'Tuần trước ' + P.conv]]);
  const t = lwTable([{t: 'Tuần'}, {t: 'Chi phí', r: 1}, {t: 'Chuyển đổi', r: 1}], S.weeks.map(([w, c, v]) => [w, money(c), String(v)]), tl, {t0: 3.0, step: .3});
  const c1 = tl.at(lwCh(S.week + '/2026', ks), .5), c2 = tl.at(lwCh('Quảng cáo theo tuần', t), 2.6);
  const nt = note('Dòng nhỏ là tuần trước, để thấy hướng đi.', tl, 5.6);
  pick(tl, ks.tiles[1], 1.6, 2.4); pick(tl, ks.tiles[2], 2.0, 2.5);
  pick(tl, t.rows[0], 4.2, 4.9); pick(tl, t.rows[3], 4.9, 0);
  tl.go(nt, 6.0, {px: .9});
  return out(win({mode: 'view', pages: PAGES, cur: 3, body: [lwQ('Tuần này tiêu và nhận được gì?'), c1, c2, nt]}), sc, tl, 6.6);
}

/* ---------- the calendar of the reports in a document: when each one is read and by whom, and the line asking for a decision ---------- */
export function rpCal(sc, tl) {
  const rows = S.cal.map((r, i) => tl.at(h('div', 'rp-rr', r.map(c => h('span', 0, c))), 1.0 + i * .3));
  const rule = tl.at(h('p', 'rp-rule', S.decide), 4.8);
  const body = [h('h3', 'rp-dc', 'Lịch xem báo cáo quảng cáo'), h('p', 'rp-dp', 'Mỗi báo cáo có ngày xem và người xem; xem xong thì ghi lại.'), h('div', 'rp-rt', [h('div', 'rp-rr hd', ['Báo cáo', 'Khi nào xem', 'Người xem'].map(c => h('span', 0, c))), rows]), rule];
  pick(tl, rows[0], 2.2, 3.1); pick(tl, rows[1], 3.1, 4.0); pick(tl, rows[2], 4.0, 4.9);
  tl.go(rule, 5.4, {px: .93}); tl.on(rule, 5.5, 'cur');
  return out(gdoc({name: 'Lịch xem báo cáo quảng cáo', url: 'docs.google.com/document/d/1QrS…/edit'}, body), sc, tl, 6.6);
}

/* ---------- the change log: two lines are there, the third is typed (the date, the change, the number it touches, who did it) ---------- */
export function rpLog(sc, tl) {
  const A = S.addLog, rows = [...S.log, ['', '', '', '']];
  const s = gwalk({name: 'Nhật ký thay đổi quảng cáo', tabs: ['Tuần 29/09', 'Cũ hơn'], head: ['Ngày', 'Thay đổi', 'Số bị ảnh hưởng', 'Người làm'], rows, w: ['70px', '1.5fr', '1.2fr', '1.2fr'], total: 9, url: 'docs.google.com/spreadsheets/d/1AbC…/edit'}, tl, [
    {t: 2.0, r: 0, c: 1, ref: 'B2', fx: rows[0][1]}, {t: 3.0, r: 1, c: 1, ref: 'B3', fx: rows[1][1]},
    {t: 4.0, r: 2, c: 0, ref: 'A4', fx: A[0], to: A[0]}, {t: 4.8, r: 2, c: 1, ref: 'B4', fx: A[1], to: A[1]}, {t: 5.6, r: 2, c: 2, ref: 'C4', fx: A[2], to: A[2]}, {t: 6.4, r: 2, c: 3, ref: 'D4', fx: A[3], to: A[3]}]);
  return out(s.win, sc, tl, 6.8);
}

export const mocks = {rpSit, rpDict, rpGads, rpMeta, rpSide, rpCheck, rpHead, rpCost, rpTrend, rpPace, rpCal, rpLog};
