// Film kit "lov": the screens of the Looker Studio video: a report with twelve charts and no question, the list of data sources and who keeps them, adding a source, the credentials of a source, choosing
// the kind of chart for a question, a scorecard, a table by channel, the control of the dates, a drop-down filter, the pages of a report, sharing and blending two sources. Sample data from
// DA_SAMPLE.ls of film-universe.js ("Nhà Thơm" is a made-up shop; the figures are illustrations, the real screens of Google may differ). Prefix lo-. The window comes from the library "lwin".
import {h, callout, nf} from '../film-kit.js';
import {wrap, ico} from './core.js';
import {ai, ICONS} from './atoms.js';
import {lwWin, lwSide, lwRow, lwQ, lwCh, lwScores, lwCols, lwBars, lwLine, lwTable, lwCtl, lwPop, lwOpt, lwCn, lwBtn, lwTag, lwNote, lwDlg} from './lwin.js';
import {DA_SAMPLE} from '../film-universe.js';

export const deps = ['lwin', 'atoms'];

const S = DA_SAMPLE.ls, G = DA_SAMPLE.ga, CALL = {right: '24px', bottom: '22px'};
const ic = (k, cls = '') => ICONS.includes(k) ? ai(k, cls) : ico(k, cls);
const out = (win, sc, tl, at = 6.4) => wrap([win, callout(sc.callout, tl, sc.callAt ?? at, CALL)]);
const DAYS = ['29/09', '30/09', '01/10', '02/10', '03/10', '04/10', '05/10'];
// the 28 days before the week: the orders of every day, the last seven are the week (47 orders)
const D28 = [5, 6, 7, 6, 8, 7, 5, 6, 7, 8, 6, 7, 9, 6, 5, 7, 8, 7, 6, 8, 7, 5, 7, 6, 8, 9, 7, 5];
const R28 = '08/09/2026 – 05/10/2026';
// the cursor goes to a row, a card or a field, which is lit for a moment and then goes back
const pick = (tl, n, go, off, cls = 'cur') => { tl.go(n, go, {px: .3}); tl.on(n, go + .1, cls); if (off) tl.on(n, off, 'off'); };
const press = (tl, b, t) => { tl.go(b, t, {click: true}); tl.on(b, t + .25, 'press'); };
const win = o => { const w = lwWin(o); w.classList.add('lo-w'); return w; };
const note = (text, tl, t, tone = '') => tl.at(lwNote(text, tone), t);
const mc = vals => h('div', 'lo-mc', vals.map(v => h('u', 0, null, {style: `height:${v * 10}%`})));
const mh = ws => h('div', 'lo-mh', ws.map(w => h('u', 0, null, {style: `width:${w}%`})));
const radio = (title, sub, sel, tg) => h('div', 'lo-rad' + (sel ? ' sel' : ''), [h('i'), h('span', 0, [h('b', 0, title), h('em', 0, sub)]), tg ? lwTag(...tg) : null]);
const slot = kids => h('div', 'lo-slot', kids);

/* ---------- the situation: twelve small charts and a note from the owner with three questions nobody can answer ---------- */
export function lsSit(sc, tl) {
  const LINE = [[3, 5, 4, 7, 6, 8, 7], [6, 4, 5, 3, 6, 7, 5], [4, 6, 5, 7, 5, 8, 9]];
  // kind of picture of every tile, in the order of S.crowd: n = a number, l = a line, c = columns, h = bars
  const KIND = ['n', 'l', 'n', 'c', 'h', 'h', 'h', 'h', 'l', 'c', 'l', 'c'];
  const COLS = [[4, 6, 5, 8, 9, 6, 4], [6, 5, 7, 4, 8, 6, 5], [3, 5, 6, 8, 7, 9, 6]], BARS = [[78, 52, 30], [64, 40, 22], [70, 36, 18], [58, 44, 26]];
  const tiles = S.crowd.map((t, i) => {
    const k = KIND[i];
    return lwCh(t, k === 'n' ? h('b', 'lo-num', i === 0 ? nf(S.week.sessions) : String(S.week.orders)) : k === 'l' ? lwLine(LINE[i % 3], 110, 34) : k === 'c' ? mc(COLS[i % 3]) : mh(BARS[i % 4]));
  });
  tiles.forEach((n, i) => tl.at(n, .4 + i * .13));
  [1, 5, 9].forEach((i, k) => pick(tl, tiles[i], 2.0 + k * .9, 2.9 + k * .9));
  const sticky = tl.at(h('div', 'lo-sticky', [h('b', 0, 'Ghi chú của chủ shop (mẫu)'), S.ask.map(q => h('span', 0, q))]), 5.2);
  const w = win({name: S.name, mode: 'view', body: [h('div', 'lo-hd', [h('b', 0, 'Báo cáo tuần'), h('small', 0, 'Tuần 29/09 – 05/10/2026')]), h('div', 'lo-g', tiles), sticky]});
  return out(w, sc, tl, 6.2);
}

/* ---------- the list of data sources: the name, the connector and the person who keeps each one ---------- */
export function lsSrc(sc, tl) {
  const t = lwTable([{t: 'Tên nguồn', w: '1.6fr'}, {t: 'Trình kết nối'}, {t: 'Chủ sở hữu'}], S.src, tl, {t0: .5, step: .25});
  const used = lwTable([{t: 'Báo cáo', w: '1.6fr'}, {t: 'Số nguồn', r: 1, w: '70px'}], [[S.name, String(S.src.length)], ['Báo cáo quảng cáo (mẫu)', '1']], tl, {t0: 1.6, step: .25});
  pick(tl, t.cell(0, 2), 2.4, 3.2);
  pick(tl, t.cell(1, 2), 3.2, 4.0);
  pick(tl, t.cell(2, 2), 4.0, 5.0);
  const w = win({mode: 'home', tab: 'Looker Studio', url: 'lookerstudio.google.com/navigation/datasources', pages: ['Báo cáo', 'Nguồn dữ liệu', 'Khám phá'], cur: 1, lt: 'Tài nguyên', body: [
    h('div', 'lo-ttl', [h('b', 0, 'Nguồn dữ liệu'), h('span', 'lw-fl'), lwBtn('Tạo', 'p')]),
    lwCh('', t), lwCh('Báo cáo đang dùng các nguồn này', used), note('Ghi tên người giữ từng nguồn, để số lệch thì biết hỏi ai.', tl, 4.8)]});
  return out(w, sc, tl, 6.2);
}

/* ---------- adding a source: the tool, the dialog with the connectors, the one picked ---------- */
export function lsAdd(sc, tl) {
  const cards = S.conn.map(([i, t, s]) => lwCn(i, t, s)), add = lwBtn('Thêm vào báo cáo', 'p');
  const dlg = tl.at(lwDlg('Thêm dữ liệu vào báo cáo', [h('div', 'lo-search', [ic('search'), 'Tìm trình kết nối']), h('p', 'lo-lb', 'Trình kết nối của Google'), cards], [lwBtn('Hủy'), add], 380), 1.5);
  const got = tl.at(lwCh('Nguồn dữ liệu của báo cáo này', lwCn('chart', S.src[0][0], 'Google Analytics')), 5.9), nxt = note('Bước tiếp theo: chọn loại biểu đồ cho câu hỏi ở trên.', tl, 6.1);
  const w = win({name: S.name, mode: 'edit', over: dlg, body: [lwQ(S.q), slot([h('div', 'lo-empty', 'Trang chưa có dữ liệu'), h('div', 'lo-stack', [got, nxt])])]});
  tl.go(w.tools[1], .8, {px: .4, click: true}); tl.on(w.tools[1], 1, 'cur');
  pick(tl, cards[1], 2.1, 2.9);
  pick(tl, cards[0], 3.2);
  press(tl, add, 4.9); tl.on(dlg, 5.5, 'off'); tl.on(w.pg.querySelector('.lo-empty'), 5.8, 'off');
  return out(w, sc, tl, 6.4);
}

/* ---------- the credentials of a source: whose rights the viewer sees the numbers with ---------- */
export function lsCreds(sc, tl) {
  const rad = S.creds.map(([t, s], i) => radio(t, s, i === 0)), save = lwBtn('Lưu', 'p');
  const dlg = tl.at(lwDlg('Thông tin xác thực của nguồn dữ liệu', [lwCn('chart', S.src[0][0], 'Google Analytics'), rad, lwNote('Chọn theo người sẽ mở báo cáo, rồi ghi lại vào bảng nguồn.')], [lwBtn('Hủy'), save], 380), .5);
  pick(tl, rad[1], 2.0, 3.4);
  pick(tl, rad[0], 3.6, 0);
  press(tl, save, 5.0);
  const w = win({name: S.name, mode: 'edit', over: dlg, body: [lwQ(S.q), slot([h('div', 'lo-empty', 'Nguồn dữ liệu đã nối vào báo cáo')])]});
  return out(w, sc, tl, 6.4);
}

/* ---------- choosing the kind of chart: the question comes first, the menu of kinds, the table is picked ---------- */
export function lsPick(sc, tl) {
  const pop = tl.at(lwPop(S.types.map(([i, t]) => lwOpt(t, {icon: i})), 'lo-tp'), 1.3);
  const ghost = tl.at(lwCh('Bảng', h('div', 'lo-gh', [92, 78, 84, 66, 72].map(w => h('i', 0, [h('u', 0, null, {style: `width:${w}%`})])))), 4.5);
  const w = win({name: S.name, mode: 'edit', over: pop, body: [h('div', 'lo-qn', [lwQ(S.pick.q)]), slot([h('div', 'lo-empty', 'Chưa có biểu đồ nào'), ghost]), note('Hỏi “kênh nào” cần so nhiều dòng với nhau, nên chọn bảng.', tl, 5.3)]});
  const tool = w.tools[2];
  tl.go(tool, .8, {px: .4, click: true}); tl.on(tool, 1, 'cur');
  const ops = pop.querySelectorAll('.lw-op');
  pick(tl, ops[1], 2.0, 2.8);
  pick(tl, ops[0], 3.0, 0);
  tl.on(pop, 4.2, 'off'); tl.on(tool, 4.2, 'off');
  tl.on(w.pg.querySelector('.lo-empty'), 4.3, 'off');
  return out(w, sc, tl, 6.4);
}

/* ---------- a scorecard: the settings on the right, three numbers of the week and the orders of every day ---------- */
export function lsScore(sc, tl) {
  const ks = lwScores([['Đơn hàng', String(S.week.orders), 'Giao dịch trong tuần'], ['Phiên', nf(S.week.sessions), 'Lượt truy cập'], ['Liên hệ', String(S.week.leads), 'Sự kiện chính']]);
  const cols = lwCols(S.perDay, DAYS, -1);
  const rows = [lwRow('Nguồn dữ liệu', S.src[0][0]), lwRow('Chỉ số', 'Giao dịch'), lwRow('Phạm vi ngày', 'Tuần này')];
  tl.at(ks, .4);
  const card = lwCh('Đơn hàng mỗi ngày', cols, 'gr');
  tl.at(card, .9);
  pick(tl, ks.tiles[0], 1.5, 0);
  rows.forEach((r, i) => pick(tl, r, 2.2 + i * .8, 2.9 + i * .8));
  pick(tl, cols.cols[4], 4.9, 0);
  const w = win({name: S.name, mode: 'edit', tool: 'Thêm biểu đồ', side: lwSide('Thẻ điểm', rows), body: [lwQ(S.q), ks, card]});
  return out(w, sc, tl, 6.4);
}

/* ---------- a table by channel: the dimension and the metrics on the right, six channels, the bars below ---------- */
export function lsTable(sc, tl) {
  const rows = [lwRow('Nguồn dữ liệu', S.src[0][0]), lwRow('Thứ nguyên', S.pick.dim), lwRow('Chỉ số', S.pick.metric), lwRow('Chỉ số thứ hai', 'Giao dịch')];
  const t = lwTable([{t: S.pick.dim, w: '1.5fr'}, {t: 'Phiên', r: 1, w: '64px'}, {t: 'Đơn', r: 1, w: '50px'}], S.chan.map(([c, s, o]) => [c, nf(s), String(o)]), tl, {t0: 3.3, step: .2, num: true});
  const mx = Math.max(...S.chan.map(c => c[1]));
  const bars = tl.at(lwCh('Phiên theo kênh', lwBars(S.chan.map(([c, s]) => [c, Math.round(s / mx * 100), nf(s)]))), 5.0);
  [1, 2, 3].forEach((i, k) => pick(tl, rows[i], 1.2 + k * .75, 1.95 + k * .75));
  pick(tl, t.rows[5], 4.6, 0);
  const w = win({name: S.name, mode: 'edit', tool: 'Thêm biểu đồ', side: lwSide('Bảng', rows), body: [lwQ(S.pick.q), lwCh('Đơn và phiên theo kênh · 28 ngày', t), bars]});
  return out(w, sc, tl, 6.5);
}

/* ---------- the control of the dates: the 28 days, the menu, the week is picked and the whole page follows ---------- */
export function lsDate(sc, tl) {
  const ctl = lwCtl(S.date.label, S.date.from), menu = tl.at(lwPop(S.date.menu.map(t => lwOpt(t)), 'lo-dp'), 1.7);
  const ks = lwScores([['Đơn hàng', String(G.orders), ''], ['Phiên', nf(G.sessions), ''], ['Liên hệ', String(G.leads), '']]);
  const line = lwCh('Đơn hàng mỗi ngày', lwLine(D28, 440, 70)), cols = tl.at(lwCh('Đơn hàng mỗi ngày', lwCols(S.perDay, DAYS, 4)), 4.5);
  const now = [String(S.week.orders), nf(S.week.sessions), String(S.week.leads)], was = [String(G.orders), nf(G.sessions), String(G.leads)];
  ks.tiles.forEach((n, i) => tl.swap(n.querySelector('b'), [{t: 0, text: was[i]}, {t: 4.1, text: now[i]}]));
  tl.swap(ctl.v, [{t: 0, text: S.date.from}, {t: 4, text: S.date.to}]);
  tl.on(line, 4.4, 'lo-gone');
  pick(tl, ctl, 1.2, 0);
  const ops = menu.querySelectorAll('.lw-op');
  pick(tl, ops[1], 2.3, 3.0);
  pick(tl, ops[2], 3.2, 0);
  tl.on(menu, 3.9, 'off'); tl.on(ctl, 4, 'off');
  const w = win({name: S.name, mode: 'view', over: menu, bar: h('div', 'lo-bar', [ctl, h('span', 'lw-fl'), h('small', 0, 'Cập nhật 05/10/2026')]),
    body: [lwQ(S.q), ks, slot([line, cols])]});
  return out(w, sc, tl, 6.4);
}

/* ---------- a drop-down filter: one channel is ticked and the numbers and the table keep only that channel ---------- */
export function lsDrop(sc, tl) {
  const ctl = lwCtl('Nhóm kênh mặc định', 'Tất cả');
  const opts = S.chan.map(([c]) => lwOpt(c, {box: true})), menu = tl.at(lwPop(opts, 'lo-fp'), 1.6);
  const ks = lwScores([['Phiên', nf(G.sessions), ''], ['Đơn hàng', String(G.orders), '']]);
  const t = lwTable([{t: 'Nhóm kênh mặc định', w: '1.5fr'}, {t: 'Phiên', r: 1, w: '70px'}, {t: 'Đơn', r: 1, w: '60px'}], S.chan.map(([c, s, o]) => [c, nf(s), String(o)]), tl, {});
  const paid = S.chan.findIndex(c => c[0] === 'Paid Search'), p = S.chan[paid];
  ks.tiles.forEach((n, i) => tl.swap(n.querySelector('b'), [{t: 0, text: i ? String(G.orders) : nf(G.sessions)}, {t: 4.3, text: i ? String(p[2]) : nf(p[1])}]));
  tl.swap(ctl.v, [{t: 0, text: 'Tất cả'}, {t: 4.1, text: 'Paid Search'}]);
  t.rows.forEach((r, i) => { if (i !== paid) tl.on(r, 4.5, 'lo-gone'); });
  pick(tl, ctl, 1.1, 0);
  pick(tl, opts[paid], 2.6, 0);
  tl.on(opts[paid].firstChild, 3.0, 'on');
  tl.on(menu, 4.0, 'off'); tl.on(ctl, 4.0, 'off');
  tl.go(t.rows[paid], 4.9, {px: .6});
  const w = win({name: S.name, mode: 'view', over: menu, bar: h('div', 'lo-bar', [ctl, h('span', 'lw-fl'), h('small', 0, R28)]),
    body: [lwQ(S.pick.q), ks, lwCh('Đơn và phiên theo kênh', t, 'lo-ft'), note('Bộ lọc áp dụng cho cả trang, nên đọc lại tên bộ lọc và ngày trước khi so.', tl, 5.2)]});
  return out(w, sc, tl, 6.5);
}

/* ---------- the pages of a report: four pages, every page has one question and one reader ---------- */
export function lsPages(sc, tl) {
  const thumbs = [
    h('div', 'lo-th', [h('div', 'lo-t3', [h('u'), h('u'), h('u')]), mc([4, 6, 5, 8, 9, 6, 4])]),
    h('div', 'lo-th', [mh([82, 64, 48, 30]), mh([70, 52, 38])]),
    h('div', 'lo-th', [h('div', 'lo-tr', [1, 2, 3, 4, 5].map(() => h('i')))]),
    h('div', 'lo-th', [mc([6, 8, 5, 7]), mh([60, 40])])];
  const cards = S.pages.map(([t, q], i) => tl.at(h('div', 'lo-pc', [thumbs[i], h('b', 0, t), h('em', 0, q)]), .5 + i * .22));
  const w = win({name: S.name, mode: 'edit', tool: 'Thêm trang', pages: S.pages.map(p => p[0]), cur: 0, body: [h('div', 'lo-hd', [h('b', 0, 'Các trang của báo cáo'), h('small', 0, 'Mỗi trang một câu hỏi')]), h('div', 'lo-pgs', cards)]});
  const it = w.pageItems;
  cards.forEach((c, i) => {
    const t = 1.6 + i * 1.15;
    pick(tl, c, t, i < 3 ? t + 1.1 : 0);
    if (i) { tl.on(it[i - 1], t, 'off'); tl.on(it[i], t, 'cur'); if (i < 3) tl.on(it[i], t + 1.1, 'off'); }
  });
  return out(w, sc, tl, 6.4);
}

/* ---------- sharing: the dialog, the e-mail of the accountant typed, the new row and the general access kept restricted ---------- */
export function lsShare(sc, tl) {
  const [em, who, role] = S.share.add, field = h('span', 'lo-ty'), person = (n, r, tone) => h('div', 'lo-pp', [h('i', 0, n[0]), h('span', 0, [h('b', 0, n), h('em', 0, r)]), tone ? lwTag(...tone) : null]);
  const added = tl.at(person(who, role), 3.9);
  const ppl = h('div', 'lo-ppl', [...S.share.people.map(([n, r]) => person(n, r)), added]);
  const rad = S.share.access.map(([t, s], i) => radio(t, s, i === 0, i ? ['Cân nhắc kỹ', 'o'] : null));
  const save = lwBtn('Xong', 'p');
  const dlg = tl.at(lwDlg('Chia sẻ báo cáo', [h('div', 'lo-in', [ic('people'), field, h('span', 'lo-role', role)]), h('p', 'lo-lb', 'Những người có quyền truy cập'), ppl, h('p', 'lo-lb', 'Quyền truy cập chung'), rad], [save], 410), 1.3);
  tl.type(field, em, 2.0, 1.7);
  const w = win({name: S.name, mode: 'view', over: dlg, body: [lwQ(S.q), lwScores([['Đơn hàng', String(S.week.orders), ''], ['Phiên', nf(S.week.sessions), ''], ['Liên hệ', String(S.week.leads), '']])]});
  const sh = w.pg.querySelector('.lw-top .lw-bt.p');
  press(tl, sh, .6);
  pick(tl, rad[0], 5.0, 0);
  press(tl, save, 6.0);
  return out(w, sc, tl, 6.5);
}

/* ---------- blending two sources: the two sources, the key, the kind of join, the rows and the count that goes from 190 back to 188 ---------- */
export function lsBlend(sc, tl) {
  const B = S.blend, two = h('div', 'lo-two', [lwCn('chart', B.left[0], B.left[1]), h('i', 'lo-eq', '='), lwCn('list', B.right[0], B.right[1])]);
  const cond = h('div', 'lo-cd', [h('span', 0, [h('em', 0, 'Kiểu kết hợp'), h('b', 0, B.type)]), h('span', 0, [h('em', 0, 'Điều kiện'), h('b', 0, B.cond)])]);
  const t = lwTable([{t: 'Mã đơn', w: '1.5fr'}, {t: 'GA4'}, {t: 'Trang tính'}, {t: 'Kết quả', w: '1.2fr'}], B.rows, tl, {t0: 3.0, step: .25});
  const dup = tl.at(h('div', 'lo-sum', [h('span', 0, [h('em', 0, 'Đơn trong GA4'), h('b', 0, String(B.before[0]))]),
    h('span', 0, [h('em', 0, 'Số đơn sau khi kết hợp'), h('b', 0, String(B.before[1]))]), h('span', 0, [h('em', 0, 'Dòng lặp'), h('b', 0, String(B.before[1] - B.before[0]))])]), 4.2);
  const bs = dup.querySelectorAll('b'), mt = lwNote('Chỉ số: ' + B.metric);
  tl.swap(bs[1], [{t: 0, text: String(B.before[1])}, {t: 5.6, text: String(B.after[0])}]);
  tl.swap(bs[2], [{t: 0, text: String(B.before[1] - B.before[0])}, {t: 5.6, text: String(B.after[1])}]);
  tl.on(dup, 5.6, 'good');
  const save = lwBtn('Lưu', 'p');
  const dlg = tl.at(lwDlg('Chỉnh sửa kết hợp', [two, cond, t, dup, tl.at(mt, 5.0)], [lwBtn('Hủy'), save], 480), .4);
  pick(tl, t.rows[2], 3.9, 0, 'warn');
  tl.go(mt, 5.2, {px: .3});
  press(tl, save, 6.1);
  const w = win({name: S.name, mode: 'edit', over: dlg, body: [lwQ(S.q), slot([h('div', 'lo-empty', 'Biểu đồ dùng dữ liệu kết hợp')])]});
  return out(w, sc, tl, 6.6);
}

export const mocks = {lsSit, lsSrc, lsAdd, lsCreds, lsPick, lsScore, lsTable, lsDate, lsDrop, lsPages, lsShare, lsBlend};
