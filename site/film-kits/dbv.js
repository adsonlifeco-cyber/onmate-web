// Film kit "dbv": the screens of the Dashboard video: a board with two numbers for the same thing, the dictionary of the five numbers, the weekly board, the order of reading, who keeps each number and the
// form that asks about a number that differs, the note under the board, one page for every role, the board against its source, when every source was updated, a source that is late, the rules of the alerts
// and the custom insight of GA4. Sample data from DA_SAMPLE.db of film-universe.js ("Nhà Thơm" is a made-up shop; the figures are illustrations, the real screens of Google may differ). Prefix db-.
// The Looker Studio window comes from the library "lwin", the sheet and the document from "gdocs".
import {h, callout} from '../film-kit.js';
import {wrap, chrome, ico} from './core.js';
import {ai, ICONS} from './atoms.js';
import {lwWin, lwSide, lwRow, lwQ, lwCh, lwScores, lwCols, lwTable, lwBtn, lwTag, lwNote, lwDlg} from './lwin.js';
import {gwalk, gdoc, gchip} from './gdocs.js';
import {DA_SAMPLE} from '../film-universe.js';

export const deps = ['lwin', 'gdocs', 'atoms'];

const S = DA_SAMPLE.db, CALL = {right: '24px', bottom: '22px'};
const ic = (k, cls = '') => ICONS.includes(k) ? ai(k, cls) : ico(k, cls);
const out = (win, sc, tl, at = 6.4) => wrap([win, callout(sc.callout, tl, sc.callAt ?? at, CALL)]);
const DAYS = ['29/09', '30/09', '01/10', '02/10', '03/10', '04/10', '05/10'];
const PAGES = ['Bảng tuần', 'Theo kênh', 'Chủ shop', 'Quảng cáo', 'Kế toán', 'Người giữ số'];
const kp = n => S.kpi.find(k => k[0] === n);
// the cursor goes to a row, a card or a field, which is lit for a moment and then goes back
const pick = (tl, n, go, off, cls = 'cur') => { tl.go(n, go, {px: .3}); tl.on(n, go + .1, cls); if (off) tl.on(n, off, 'off'); };
const press = (tl, b, t) => { tl.go(b, t, {click: true}); tl.on(b, t + .25, 'press'); };
const win = o => { const w = lwWin({name: S.name, ...o}); w.classList.add('db-w'); return w; };
const note = (text, tl, t, tone = '') => tl.at(lwNote(text, tone), t);
// the fields of a form that are typed one after another: rows = [label, value], starts = the second each one starts, the last takes `last` seconds
const fields = (rows, tl, starts, durs) => {
  const spans = rows.map(() => h('span', 'db-ty'));
  rows.forEach(([, v], i) => tl.type(spans[i], v, starts[i], durs[i]));
  return {spans, node: h('div', 'db-fds', rows.map(([l], i) => h('div', 'db-fd', [h('em', 0, l), spans[i]])))};
};

/* ---------- the situation: eight numbers on one board, two of them called "Đơn hàng", two "Lead", and the note of the owner ---------- */
export function dbSit(sc, tl) {
  const tiles = S.crowd.map(([l, v]) => lwCh(l, h('b', 'db-num', v)));
  tiles.forEach((n, i) => tl.at(n, .4 + i * .13));
  [1, 2].forEach((i, k) => pick(tl, tiles[i], 2.0 + k * .8, 0, 'warn'));
  [4, 5].forEach((i, k) => pick(tl, tiles[i], 3.6 + k * .8, 0, 'warn'));
  const sticky = tl.at(h('div', 'db-sticky', [h('b', 0, 'Ghi chú của chủ shop (mẫu)'), S.ask.map(q => h('span', 0, q))]), 5.2);
  const w = win({mode: 'view', body: [h('div', 'db-hd', [h('b', 0, 'Bảng tuần'), h('small', 0, S.week + '/2026')]), h('div', 'db-g', tiles), sticky]});
  return out(w, sc, tl, 6.2);
}

/* ---------- the dictionary: the five numbers, how each is counted, where it comes from, and what is left out ---------- */
export function dbDict(sc, tl) {
  const [excl, gaNote] = S.excl.split('. ');
  const rows = [...S.dict, ['Loại trừ', excl, S.dict[1][2]], ['Ghi chú', gaNote.replace(/\.$/, ''), 'GA4']];
  const s = gwalk({name: 'Từ điển chỉ số – bảng tuần', tabs: ['Từ điển', 'Ghi chú'], head: ['Chỉ số', 'Cách tính', 'Nguồn'], rows, w: ['120px', '1fr', '150px'], total: 11, url: 'docs.google.com/spreadsheets/d/1AbC…/edit'}, tl, [
    {t: 2.0, r: 0, c: 0, ref: 'A2', fx: rows[0][0]}, {t: 3.0, r: 1, c: 1, ref: 'B3', fx: rows[1][1]}, {t: 4.0, r: 2, c: 2, ref: 'C4', fx: rows[2][2]},
    {t: 5.2, r: 5, c: 1, ref: 'B7', fx: excl + '.'}, {t: 6.2, r: 6, c: 1, ref: 'B8', fx: gaNote}]);
  return out(s.win, sc, tl, 6.4);
}

/* ---------- the weekly board: five numbers on one page, each with a small line for the week before ---------- */
export function dbBoard(sc, tl) {
  const top = lwScores(S.kpi.slice(0, 3)), bot = lwScores(S.kpi.slice(3));
  const c1 = tl.at(lwCh(S.week + '/2026', top), .4), c2 = tl.at(lwCh('Khách và quảng cáo', bot), .9);
  pick(tl, top.tiles[0], 1.7, 2.7);
  pick(tl, top.tiles[1], 2.7, 3.7);
  pick(tl, bot.tiles[1], 3.7, 4.7);
  const nt = note('Dòng nhỏ là tuần trước, để biết số tăng hay giảm.', tl, 5.0); tl.go(nt, 5.3, {px: .9});
  const w = win({mode: 'edit', tool: 'Thêm biểu đồ', pages: PAGES, cur: 0, body: [lwQ('Tuần này ổn không?'), c1, c2, nt]});
  return out(w, sc, tl, 6.4);
}

/* ---------- the order of reading: line one is the numbers of the week, line two the orders of every day, the rest is on another page ---------- */
export function dbOrder(sc, tl) {
  const ks = lwScores(S.kpi.slice(0, 3).map(([l, v]) => [l, v, ''])), cols = lwCols(S.perDay, DAYS, -1);
  const a = tl.at(lwCh('Số tuần này', ks), .4), b = tl.at(lwCh('Đơn theo ngày', cols, 'gr'), .9);
  const rows = S.order.map(([l, v]) => lwRow(l, v));
  const w = win({mode: 'edit', tool: 'Thêm biểu đồ', pages: PAGES, cur: 0, side: lwSide('Thứ tự đọc', rows), body: [lwQ('Đọc từ trên xuống'), a, b]});
  w.classList.add('db-ord');
  const it = w.pageItems;
  pick(tl, rows[0], 1.7, 3.1); tl.on(a, 1.8, 'cur'); tl.on(a, 3.1, 'off');
  pick(tl, rows[1], 3.2, 4.6); tl.on(b, 3.3, 'cur'); tl.on(b, 4.6, 'off');
  tl.go(rows[2], 4.8, {px: .88}); tl.on(rows[2], 4.9, 'cur');
  tl.on(it[0], 5.1, 'off'); tl.on(it[1], 5.1, 'cur');
  return out(w, sc, tl, 6.4);
}

/* ---------- who keeps each number: the table, then the form that asks the keeper about a number that differs ---------- */
export function dbOwners(sc, tl) {
  const t = lwTable([{t: 'Chỉ số', w: '.9fr'}, {t: 'Người giữ', w: '1.3fr'}, {t: 'Người thay thế', w: '1.3fr'}], S.owners, tl, {t0: .5, step: .2});
  const f = fields(S.askForm, tl, [3.5, 4.1, 5.2, 5.9], [.5, 1.0, .8, .8]), send = lwBtn('Gửi', 'p');
  const dlg = tl.at(lwDlg('Hỏi người giữ số', [f.node], [lwBtn('Hủy'), send], 360), 3.0);
  pick(tl, t.rows[1], 1.9, 0, 'warn');
  press(tl, send, 7.0); tl.on(dlg, 7.7, 'off');
  const w = win({mode: 'view', pages: PAGES, cur: 5, over: dlg, body: [lwQ('Số này của ai?'), lwCh('Người giữ từng số', t)]});
  return out(w, sc, tl, 6.6);
}

/* ---------- the note under the board: the text box is picked and what is left out is typed ---------- */
export function dbFoot(sc, tl) {
  const ks = lwScores(S.kpi.slice(0, 3).map(([l, v]) => [l, v, ''])), cols = lwCols(S.perDay, DAYS, -1);
  const typed = h('span', 'db-ty'), tx = tl.at(h('div', 'db-tx', [typed, h('small', 0, 'Nguồn: ' + [...new Set(S.dict.map(d => d[2]))].join(' · '))]), 1.0);
  tl.type(typed, S.excl, 2.4, 3.0);
  const rows = [lwRow('Nội dung', 'Ghi chú dưới bảng'), lwRow('Cỡ chữ', '10 pt'), lwRow('Màu chữ', 'Xám')];
  tl.go(tx, 1.7, {px: .3, click: true}); tl.on(tx, 1.8, 'cur');
  tl.go(rows[0], 5.9, {px: .9}); tl.on(rows[0], 6.0, 'cur'); tl.on(rows[0], 6.7, 'off');
  const w = win({mode: 'edit', pages: PAGES, cur: 0, side: lwSide('Hộp văn bản', rows), body: [lwQ('Tuần này ổn không?'), tl.at(lwCh('', ks), .4), tl.at(lwCh('Đơn theo ngày', cols, 'gr'), .7), tx]});
  w.classList.add('db-ord');
  return out(w, sc, tl, 6.6);
}

/* ---------- one page for every role: the page list, the question, three numbers and the line under them change with the page ---------- */
export function dbView(sc, tl) {
  const V = S.views, q = lwQ(V[0][1]), ks = lwScores(V[0][2].map(([l, v]) => [l, v, ''])), line = h('p', 'db-line', V[0][3]);
  const T = [2.6, 5.6];
  const at = (f, i) => [{t: 0, text: f(V[0])}, {t: T[0], text: f(V[1])}, {t: T[1], text: f(V[2])}][i];
  const sw = (n, f) => tl.swap(n, [0, 1, 2].map(i => at(f, i)));
  const who = h('b', 'db-role', V[0][0]); sw(q, v => v[1]); sw(line, v => v[3]); sw(who, v => v[0]);
  ks.tiles.forEach((n, j) => { sw(n.querySelector('em'), v => v[2][j][0]); sw(n.querySelector('b'), v => v[2][j][1]); });
  const w = win({mode: 'view', pages: PAGES, cur: 2, body: [q, ks, lwCh('Người đọc chính', who), line]});
  const it = w.pageItems;
  [3, 4].forEach((i, k) => { tl.go(it[i], T[k] - .5, {px: .3, click: true}); tl.on(it[i - 1], T[k], 'off'); tl.on(it[i], T[k], 'cur'); });
  return out(w, sc, tl, 6.4);
}

/* ---------- the board against its source: every row is compared, the leads of the board are 5 more than the 59 of GA4 ---------- */
export function dbCheck(sc, tl) {
  const keeper = S.owners.find(o => o[0] === S.check[2][0])[1];
  const rows = S.check.map(([m, a, b, r], i) => [m, a, b, gchip(r, r === 'Khớp' ? 'ok' : 'warn'), i === 2 ? 'Hỏi ' + keeper : '']);
  const s = gwalk({name: 'Đối chiếu bảng tuần với nguồn', tabs: ['Tuần 29/09', 'Lịch sử'], head: ['Chỉ số', 'Trên bảng', 'Tại nguồn', 'Kết quả', 'Việc tiếp theo'], rows, w: ['1fr', '1fr', '1fr', '100px', '1.5fr'], r: [1, 2], total: 9, url: 'docs.google.com/spreadsheets/d/1XyZ…/edit'}, tl, [
    {t: 2.0, r: 0, c: 1, ref: 'B2', fx: S.check[0][1]}, {t: 3.0, r: 0, c: 2, ref: 'C2', fx: S.check[0][2]}, {t: 4.0, r: 1, c: 3, ref: 'D3', fx: S.check[1][3]},
    {t: 5.1, r: 2, c: 2, ref: 'C4', fx: S.check[2][2]}, {t: 6.1, r: 2, c: 4, ref: 'E4', fx: rows[2][4]}]);
  return out(s.win, sc, tl, 6.5);
}

/* ---------- when every source was updated: the table, the old one is marked ---------- */
export function dbFresh(sc, tl) {
  const tg = st => lwTag(st, st === 'Mới' ? 'g' : 'o');
  const t = lwTable([{t: 'Nguồn', w: '1.5fr'}, {t: 'Cập nhật lần cuối'}, {t: 'Tình trạng', w: '110px'}], S.fresh.map(([s, when, st]) => [s, when, tg(st)]), tl, {t0: .6, step: .25});
  const old = S.fresh.findIndex(f => /^Cũ/.test(f[2]));
  pick(tl, t.rows[0], 2.0, 2.9); pick(tl, t.rows[old], 3.4, 0, 'warn');
  const bar = h('div', 'db-bar', [h('small', 0, 'Hôm nay 05/10/2026'), h('span', 'lw-fl'), lwBtn('Làm mới dữ liệu')]);
  const w = win({mode: 'view', bar, body: [lwQ('Số liệu cập nhật lúc nào?'), lwCh('Lần cập nhật cuối của từng nguồn', t), note(`${S.late.source} cập nhật lần cuối ${S.late.since}, số từ nguồn này chưa phải số mới nhất.`, tl, 4.6, 'w')]});
  return out(w, sc, tl, 6.4);
}

/* ---------- a source that is late: the number says so on the board, the keeper is told, and the log of the week keeps it ---------- */
export function dbLate(sc, tl) {
  const cost = kp('Chi phí QC'), ks = lwScores([['Doanh thu', kp('Doanh thu')[1], ''], ['Đơn hàng', kp('Đơn hàng')[1], ''], ['Chi phí QC', S.late.cost, 'Đến ' + S.late.since]]);
  const tile = ks.tiles[2], sm = tile.querySelector('small'), b = tile.querySelector('b');
  sm.className = 'db-or'; tile.classList.add('dbw');
  const nt = tl.at(lwNote('', 'w'), .7), span = nt.lastChild;
  tl.swap(span, [{t: 0, text: `Chi phí QC dừng ở ${S.late.since} vì ${S.late.source} chưa cập nhật.`}, {t: 6.1, text: `${S.late.source} đã cập nhật, chi phí QC về đủ.`}]);
  tl.swap(b, [{t: 0, text: S.late.cost}, {t: 6.0, text: cost[1]}]);
  tl.swap(sm, [{t: 0, text: 'Đến ' + S.late.since}, {t: 6.0, text: 'Đã cập nhật 04/10'}]);
  tl.on(nt, 6.1, 'good'); tl.on(tile, 6.0, 'off');
  const log = lwTable([{t: 'Ngày', w: '70px'}, {t: 'Nguồn'}, {t: 'Việc đã làm', w: '1.4fr'}], S.late.log, tl, {t0: 2.6, step: .3});
  pick(tl, log.rows[0], 3.8, 4.8); pick(tl, log.rows[1], 5.0, 0);
  tl.go(tile, 1.6, {px: .3});
  const bar = h('div', 'db-bar', [h('small', 0, S.week + '/2026'), h('span', 'lw-fl'), lwBtn('Làm mới dữ liệu')]);
  const w = win({mode: 'view', bar, body: [lwQ('Chi phí quảng cáo tuần này là bao nhiêu?'), nt, ks, lwCh('Nhật ký tuần', log)]});
  return out(w, sc, tl, 6.6);
}

/* ---------- the rules of the alerts in a document: when, who receives, and the mail that goes out ---------- */
export function dbAlertDoc(sc, tl) {
  const rules = S.rules.map(r => tl.at(h('div', 'db-rr', r.map(c => h('span', 0, c))), 1.0 + S.rules.indexOf(r) * .3));
  const mail = tl.at(h('div', 'db-mail', S.mail.map(([l, v]) => h('p', 0, [h('em', 0, l), h('span', 0, v)]))), 4.6);
  const body = [h('h3', 'db-dt', 'Quy tắc cảnh báo – bảng tuần'), h('p', 'db-dp', 'Mỗi quy tắc có một người nhận, và người đó biết mình cần làm gì khi nhận thư.'),
    h('div', 'db-rt', [h('div', 'db-rr hd', ['Chỉ số', 'Khi nào', 'Người nhận'].map(c => h('span', 0, c))), rules]), h('h4', 'db-ds', 'Thư cảnh báo mẫu'), mail];
  pick(tl, rules[0], 2.2, 3.1); pick(tl, rules[1], 3.1, 4.0); pick(tl, rules[2], 4.0, 4.9);
  tl.go(mail.children[2], 6.0, {px: .3}); tl.on(mail.children[2], 6.1, 'cur');
  return out(gdoc({name: 'Quy tắc cảnh báo – bảng tuần', url: 'docs.google.com/document/d/1QrS…/edit'}, body), sc, tl, 6.6);
}

/* ---------- the custom insight of GA4: the name, the metric, the condition, how often, and who receives the mail ---------- */
export function dbAlertGa4(sc, tl) {
  const I = S.insight, f = fields([['Tên', I.name], ['Chỉ số', I.metric], ['Điều kiện', I.cond], ['Đánh giá', I.every], ['Gửi thư tới', I.to]], tl, [2.2, 3.1, 3.9, 4.6, 5.2], [.8, .8, .7, .5, 1.0]);
  const create = lwBtn('Tạo', 'p'), open = lwBtn('Tạo', 'p');
  const dlg = tl.at(lwDlg('Tạo thông tin chi tiết tùy chỉnh', [f.node], [lwBtn('Hủy'), create], 390), 1.6);
  const empty = h('div', 'db-em', 'Chưa có thông tin chi tiết tùy chỉnh nào'), row = tl.at(h('div', 'db-ir', [h('b', 0, I.name), h('span', 0, I.every), lwTag('Đang bật', 'g')]), 7.4);
  tl.on(empty, 7.3, 'off');
  const nav = ['home', 'chart', 'target', 'list'].map((k, i) => h('i', 'db-nv' + (i === 1 ? ' cur' : ''), [ic(k)]));
  const page = h('div', 'at lw-pg db-ga', [
    h('div', 'db-gt', [ic('menu'), h('b', 0, 'Analytics'), h('span', 'db-pr', 'Nhà Thơm (mẫu) · GA4'), h('span', 'lw-fl'), h('span', 'db-gs', [ic('search'), 'Tìm kiếm']), h('i', 'lw-av', 'N')]),
    h('div', 'lw-row', [h('div', 'db-rail', nav), h('div', 'db-gm', [h('div', 'db-gh', [h('b', 0, 'Thông tin chi tiết tùy chỉnh'), h('span', 'lw-fl'), open]), h('div', 'db-gc', [h('h6', 0, 'Thông tin chi tiết của bạn'), h('div', 'db-sl', [empty, row])])])]), dlg]);
  press(tl, open, .9); tl.on(dlg, 7.2, 'off');
  tl.go(f.spans[0], 2.0, {px: .85}); press(tl, create, 6.7); tl.go(row, 7.7, {px: .62});
  return out(chrome('analytics.google.com/analytics/web/#/p0000/reports/insights', page, 'db-win', 'Thông tin chi tiết tùy chỉnh - Google Analytics'), sc, tl, 6.8);
}

export const mocks = {dbSit, dbDict, dbBoard, dbOrder, dbOwners, dbFoot, dbView, dbCheck, dbFresh, dbLate, dbAlertDoc, dbAlertGa4};
