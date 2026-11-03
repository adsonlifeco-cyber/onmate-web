// Film kit "itv": the screens of the Data Integration video: the CRM filled by hand, the mapping of the columns, the new customer in the CRM, the key to join on, the phones written one way, the orders joined with GA4,
// the rows that share a phone, the rule that removes the duplicates, the flow drawn on a slide, the columns that changed in the source and the flow that stops, the log of the week and the rows that did not go.
// Sample data from DA_SAMPLE.it of film-universe.js ("Nhà Thơm" is a made-up shop; the figures are illustrations, the real screens may differ). Prefix it-.
// The sheets and the documents come from the library "gdocs"; the windows of the CRM and of the slides are drawn here.
import {h, callout} from '../film-kit.js';
import {wrap, chrome, ico} from './core.js';
import {ai, ICONS} from './atoms.js';
import {gwalk, gdoc, gchip} from './gdocs.js';
import {DA_SAMPLE} from '../film-universe.js';

export const deps = ['gdocs', 'atoms'];

const S = DA_SAMPLE.it, CALL = {right: '24px', bottom: '22px'};
const ic = (k, cls = '') => ICONS.includes(k) ? ai(k, cls) : ico(k, cls);
const out = (win, sc, tl, at = 6.4) => wrap([win, callout(sc.callout, tl, sc.callAt ?? at, CALL)]);
// the cursor goes to a row, a card or a field, which is lit for a moment and then goes back
const pick = (tl, n, go, off, cls = 'cur', at = {px: .3}) => { tl.go(n, go, at); tl.on(n, go + .1, cls); if (off) tl.on(n, off, 'off'); };
const sheetUrl = 'docs.google.com/spreadsheets/d/1AbC…/edit';
const docUrl = 'docs.google.com/document/d/1QrS…/edit';
// the numbers on the left of a sheet show the rows of the sheet that are listed (a filtered view): after the first nos the next numbers follow
const gutter = (s, nos) => [...s.grid.querySelectorAll('.gd-n')].slice(2).forEach((n, i) => { n.textContent = i < nos.length ? nos[i] : nos[nos.length - 1] + 1 + i - nos.length; });

// gwalk keeps the cell it leaves selected while the cursor moves along the same row; the real sheet has one selected cell, so the cell that is left is cleared at once
const walk = (o, tl, steps) => { const s = gwalk(o, tl, steps); steps.forEach((x, i) => { const p = steps[i - 1]; if (p && p.r === x.r && p.c !== x.c) tl.on(s.rows[p.r].children[p.c + 1], x.t - .2, 'gone'); }); return s; };

/* ---------- the window of the CRM: the top bar, the side menu and the main part ---------- */
const crm = (url, title, main) => {
  const top = h('div', 'it-ct', [h('i', 'it-cl', 'N'), h('b', 0, 'CRM Nhà Thơm (mẫu)'), h('span', 'it-cs', [ic('search'), 'Tìm khách hàng']), h('span', 'it-sp'), ic('bell'), h('i', 'it-av', 'N')]);
  const nav = h('div', 'it-cn', [['home', 'Tổng quan'], ['people', 'Khách hàng'], ['target', 'Cơ hội'], ['list', 'Công việc'], ['chart', 'Báo cáo']].map(([k, t], i) => h('div', 'it-ni' + (i === 1 ? ' cur' : ''), [ic(k), h('span', 0, t)])));
  return chrome(url, h('div', 'at it-pg it-c', [top, h('div', 'it-row', [nav, main])]), 'it-win', title);
};

/* ---------- the situation: the rows of the sheet are copied into the CRM by hand; one customer is there twice, one has no phone ---------- */
export function itSit(sc, tl) {
  const tpl = '1.5fr 1.2fr 1fr .8fr', row = (cells, cls) => h('div', 'it-tr' + (cls ? ' ' + cls : ''), cells.map(v => h('span', 0, v)), {style: `--cols:${tpl}`});
  const rows = S.hand.map(([n, p, s, how], i) => tl.at(row([n, p === '—' ? h('em', 'it-no', 'Chưa có số') : p, s, h('span', 'it-how', how)]), .5 + i * .2));
  pick(tl, rows[0], 2.0, 0, 'warn', {px: .97}); pick(tl, rows[1], 2.8, 0, 'warn', {px: .97}); pick(tl, rows[3], 3.8, 0, 'warn', {px: .97});
  const sticky = tl.at(h('div', 'it-sticky', [h('b', 0, 'Ghi chú của chủ shop (mẫu)'), S.ask.map(q => h('span', 0, q))]), 5.0);
  const main = h('div', 'it-m', [h('div', 'it-hd', [h('b', 0, `Khách hàng (${S.hand.length})`), h('span', 'it-sp'), h('span', 'it-bt', [ic('plus'), 'Thêm khách hàng'])]),
    h('div', 'it-tb', [row(['Họ tên', 'Số điện thoại', 'Nguồn khách', 'Nhập'], 'it-th'), rows]), sticky]);
  return out(crm('crm.nhathom.example/khach-hang', 'Khách hàng - CRM Nhà Thơm (mẫu)', main), sc, tl, 6.2);
}

/* ---------- the mapping: each column of the sheet goes to one field of the CRM, with the type ---------- */
export function itMap(sc, tl) {
  const rows = S.map.map(([a, b, t]) => [a, b, gchip(t, t === 'Danh sách chọn' ? 'info' : 'muted')]);
  const s = walk({name: 'Bảng ánh xạ trường', tabs: ['Ánh xạ', 'Ghi chú'], head: ['Cột trong bảng tính', 'Trường trong CRM', 'Kiểu'], rows, w: ['1.3fr', '1.3fr', '1.1fr'], total: 8, url: sheetUrl}, tl, [
    {t: 2.0, r: 0, c: 0, ref: 'A2', fx: rows[0][0]}, {t: 3.0, r: 0, c: 1, ref: 'B2', fx: rows[0][1]}, {t: 4.1, r: 1, c: 0, ref: 'A3', fx: rows[1][0]},
    {t: 5.2, r: 2, c: 1, ref: 'B4', fx: rows[2][1]}, {t: 6.2, r: 3, c: 1, ref: 'B5', fx: rows[3][1]}]);
  tl.go(s.rows[3].children[3], 6.7, {px: .9});
  return out(s.win, sc, tl, 6.6);
}

/* ---------- the new customer in the CRM: the row 4 of the sheet turns into a clean record, and the note says where it came from ---------- */
export function itCrm(sc, tl) {
  const R = S.row4, vals = R.map(([, from]) => h('b', 'it-v', from));
  const rows = R.map(([l], i) => tl.at(h('div', 'it-fd', [h('em', 0, l), vals[i]]), .6 + i * .3));
  const need = tl.at(h('div', 'it-fd', [h('em', 0, S.card[0][0]), h('b', 'it-v', S.card[0][1])]), 1.6);
  const memo = h('b', 'it-v'), memoRow = tl.at(h('div', 'it-fd', [h('em', 0, S.card[1][0]), memo]), 1.9);
  rows.forEach((row, i) => { const t = 2.3 + i * .9; tl.go(row, t, {px: .93}); tl.on(row, t + .1, 'cur'); tl.swap(vals[i], [{t: -1, text: R[i][1]}, {t: t + .5, text: R[i][2]}]); tl.on(row, t + .85, 'off'); });
  tl.type(memo, S.card[1][1], 5.2, 1.4); pick(tl, memoRow, 5.1, 0, 'cur', {px: .96});
  const card = h('div', 'it-cd it-in', [h('h4', 0, 'Thông tin khách'), rows, need, memoRow]);
  const main = h('div', 'it-m', [h('div', 'it-hd', [h('div', 'it-tt', [h('b', 0, 'Khách hàng mới'), h('small', 0, 'Tạo từ bảng tính ' + S.sheet)]), h('span', 'it-sp'), h('span', 'it-bt', 'Hủy'), h('span', 'it-bt p', 'Lưu')]), card]);
  return out(crm('crm.nhathom.example/khach-hang/moi', 'Khách hàng mới - CRM Nhà Thơm (mẫu)', main), sc, tl, 6.6);
}

/* ---------- the key to join on: three keys tried, the phone is used, the email is the spare ---------- */
export function itKey(sc, tl) {
  const rows = S.keys.map(([k, r, d, tone], i) => tl.at(h('div', 'it-rr', [h('span', 0, k), h('span', 0, r), h('span', 0, gchip(d, tone))]), 1.4 + i * .35));
  rows.forEach((r, i) => pick(tl, r, 3.0 + i * 1.0, 3.8 + i * 1.0, 'cur', {px: .94}));
  const rule = tl.at(h('p', 'it-rule', 'Nối theo số điện thoại đã chuẩn hóa; email chỉ dùng khi thiếu số.'), 6.0);
  tl.go(rule, 6.3, {px: .96}); tl.on(rule, 6.4, 'cur');
  const table = h('div', 'it-rt', [h('div', 'it-rr hd', ['Khóa thử', 'Nhận xét', 'Quyết định'].map(t => h('span', 0, t))), rows]);
  return out(gdoc({name: 'Chọn khóa để nối', url: docUrl}, [h('p', 'it-dc', 'Chọn khóa để nối'), h('p', 'it-dp', 'Khóa là trường có ở cả bảng tính và CRM, gần như mỗi người một giá trị.'), table, rule]), sc, tl, 6.8);
}

/* ---------- the phones: three ways to type one number end in the same common form ---------- */
export function itPhone(sc, tl) {
  const rows = S.phone;
  const s = walk({name: 'Chuẩn hóa số điện thoại', tabs: ['Số điện thoại', 'Quy tắc'], head: ['Khách gõ', 'Dạng chung', 'Quy tắc'], rows, w: ['1.2fr', '1.2fr', '1.3fr'], total: 8, url: sheetUrl}, tl, [
    {t: 2.0, r: 0, c: 0, ref: 'A2', fx: rows[0][0]}, {t: 3.0, r: 0, c: 2, ref: 'C2', fx: rows[0][2]}, {t: 4.1, r: 1, c: 0, ref: 'A3', fx: rows[1][0]},
    {t: 5.1, r: 1, c: 2, ref: 'C3', fx: rows[1][2]}, {t: 6.1, r: 2, c: 1, ref: 'B4', fx: rows[2][1]}]);
  tl.go(s.rows[2].children[3], 6.6, {px: .9});
  return out(s.win, sc, tl, 6.5);
}

/* ---------- the orders joined with GA4 by the order code: 51 in the shop, 47 found in GA4, 4 not matched ---------- */
export function itJoin(sc, tl) {
  const J = S.join;
  const tiles = J.tiles.map(([l, v], i) => tl.at(h('div', 'it-kt', [h('em', 0, l), h('b', 0, String(v))]), .8 + i * .3));
  const rows = J.rows.map(([c, a, b], i) => tl.at(h('div', 'it-rr it-r3', [h('span', 'it-code', c), h('span', 0, a), h('span', 0, gchip(b, b === 'Có' ? 'ok' : 'warn'))]), 2.0 + i * .35));
  pick(tl, tiles[2], 3.4, 4.3, 'cur', {px: .9, py: .86}); pick(tl, rows[1], 4.6, 5.3, 'cur', {px: .94}); pick(tl, rows[2], 5.4, 0, 'cur', {px: .94});
  const rule = tl.at(h('p', 'it-rule', 'Đơn chưa khớp: xem lại mã đơn của từng đơn.'), 6.0);
  const table = h('div', 'it-rt', [h('div', 'it-rr it-r3 hd', ['Mã đơn', 'Cửa hàng', 'GA4'].map(t => h('span', 0, t))), rows]);
  return out(gdoc({name: 'Nối đơn hàng với GA4', url: docUrl}, [h('p', 'it-dc', 'Nối đơn hàng với GA4 theo mã đơn'), h('p', 'it-dp', S.week + ' · ba mã đơn mẫu'), h('div', 'it-kp', tiles), table, rule]), sc, tl, 6.6);
}

/* ---------- the rows that share a phone: the earlier one is kept, the later one is marked "Trùng"; the numbers on the left are the rows of the sheet ---------- */
export function itDup(sc, tl) {
  const rows = S.dup.map(([, n, p, when, st, tone]) => [n, p, when, gchip(st, tone)]), no = S.dup.map(r => r[0]);
  const s = walk({name: S.sheet, tabs: ['Form lead', 'Nhật ký'], head: ['Họ tên', 'Số điện thoại', 'Gửi lúc', 'Trạng thái'], rows, w: ['1.4fr', '1.1fr', '1.2fr', '110px'], total: 9, url: sheetUrl}, tl, [
    {t: 2.0, r: 0, c: 1, ref: 'B' + no[0], fx: S.dup[0][2]}, {t: 3.0, r: 0, c: 3, ref: 'D' + no[0], fx: S.dup[0][4]}, {t: 4.1, r: 1, c: 1, ref: 'B' + no[1], fx: S.dup[1][2]},
    {t: 5.1, r: 1, c: 3, ref: 'D' + no[1], fx: S.dup[1][4]}, {t: 6.1, r: 2, c: 3, ref: 'D' + no[2], fx: S.dup[2][4]}]);
  gutter(s, no);
  tl.go(s.rows[2].children[4], 6.6, {px: .93});
  return out(s.win, sc, tl, 6.5);
}

/* ---------- the rule that decides: how a duplicate is known, which one is kept, what happens to the later one and who judges the doubtful ---------- */
export function itRule(sc, tl) {
  const rows = S.rule.map(([l, v], i) => tl.at(h('div', 'it-fd', [h('em', 0, l), h('b', 0, v)]), 1.0 + i * .3));
  rows.slice(0, 4).forEach((r, i) => pick(tl, r, 3.0 + i * .85, 3.7 + i * .85, 'cur', {px: .95}));
  const eg = tl.at(h('p', 'it-rule', `Ví dụ: dòng ${S.dup[1][0]} trùng dòng ${S.dup[0][0]}, nên được đánh dấu Trùng.`), 6.4);
  return out(gdoc({name: 'Quy tắc loại trùng', url: docUrl}, [h('p', 'it-dc', 'Quy tắc loại trùng'), h('p', 'it-dp', 'Áp dụng cho mọi dòng từ bảng tính ' + S.sheet + '.'), h('div', 'it-fl', rows), eg]), sc, tl, 6.8);
}

/* ---------- the flow drawn on a slide: the sheet, the step that fixes and removes duplicates, the CRM; the error line and the keeper under it ---------- */
export function itFlow(sc, tl) {
  const F = S.flow, icons = ['list', 'gear', 'people'];
  const jobs = F.jobs.map((j, i) => tl.at(h('span', 'it-jb', j), 3.3 + i * .4));
  const nodes = F.nodes.map(([t, s, w], i) => tl.at(h('div', 'it-nd' + (i === 1 ? ' it-mid' : ''), [h('i', 'it-ic', [ic(icons[i])]), h('b', 0, t), h('small', 0, s), h('em', 0, w), i === 1 ? h('p', 'it-jobs', jobs) : null]), 1.0 + i * .8));
  const arrows = [1.5, 2.3].map(t => tl.at(h('span', 'it-ar', [h('i')]), t));
  nodes.forEach((n, i) => pick(tl, n, 4.2 + i * .7, 4.85 + i * .7, 'cur', {px: .5, py: .84}));
  const err = tl.at(h('p', 'it-tx', F.onErr), 6.0), keeper = tl.at(h('p', 'it-tx', F.keeper), 6.4);
  const slide = h('div', 'it-slide', [h('p', 'it-sti', F.title), h('div', 'it-fr', [nodes[0], arrows[0], nodes[1], arrows[1], nodes[2]]), h('div', 'it-txs', [err, keeper])]);
  const top = h('div', 'it-sh', [h('i', 'it-sli'), h('div', 'it-stt', [h('b', 0, F.title), h('span', 'it-mn', ['Tệp', 'Chỉnh sửa', 'Xem', 'Chèn', 'Định dạng', 'Trang chiếu'].map(m => h('em', 0, m)))]), h('span', 'it-sp'), h('span', 'it-shr', 'Chia sẻ')]);
  const strip = h('div', 'it-sf', [1, 2, 3].map(n => h('div', 'it-tn' + (n === 1 ? ' cur' : ''), [h('b', 0, String(n)), h('i')])));
  const page = h('div', 'at it-pg it-sd', [top, h('div', 'it-row', [strip, h('div', 'it-cvw', [slide, h('p', 'it-sn', 'Nhấp để thêm ghi chú của người trình bày')])])]);
  return out(chrome('docs.google.com/presentation/d/1AbC…/edit', page, 'it-win', 'Luồng khách từ form tới CRM - Google Trang trình bày'), sc, tl, 6.8);
}

/* ---------- a made-up change of the source: a column renamed and one added, so the flow stops and tells the keeper instead of writing a wrong field ---------- */
export function itSchema(sc, tl) {
  const Z = S.schema;
  const rows = Z.cols.map(([c, a, b, tone], i) => tl.at(h('div', 'it-rr', [h('span', 0, c), h('span', 0, a), h('span', 0, tone === 'ok' ? b : gchip(b, tone))]), 1.0 + i * .3));
  pick(tl, rows[0], 2.3, 3.2, 'cur', {px: .94}); pick(tl, rows[2], 3.3, 4.1, 'cur', {px: .94});
  const fields = Z.stop.map(([l, v], i) => tl.at(h('div', 'it-fd', [h('em', 0, l), h('b', 0, l === 'Trạng thái' ? gchip(v, 'bad') : v)]), 4.8 + i * .35));
  const head = tl.at(h('p', 'it-sth', 'Luồng Bảng tính → CRM · ' + Z.date), 4.4);
  pick(tl, fields[1], 6.2, 0, 'cur', {px: .96});
  const table = h('div', 'it-rt', [h('div', 'it-rr hd', ['Cột', 'Lần chạy trước', 'Lần chạy này'].map(t => h('span', 0, t))), rows]);
  const stop = tl.at(h('div', 'it-fl it-stop', [head, fields]), 4.2);
  return out(gdoc({name: 'So cấu trúc bảng tính', url: docUrl}, [h('p', 'it-dc', 'So cấu trúc bảng tính · ví dụ giả định'), h('p', 'it-dp', 'Cột của lần chạy này so với lần chạy trước.'), table, stop]), sc, tl, 6.8);
}

/* ---------- the log of the week: for each day the rows read, the rows sent to the CRM and the rows that did not go; the week adds up to 70, 64 and 6 ---------- */
export function itDays(sc, tl) {
  const D = S.days, T = S.total;
  const rows = [...D.map(([d, a, b, c]) => [d, String(a), String(b), gchip(String(c), c ? 'warn' : 'ok')]), ['Cả tuần', String(T.read), String(T.sent), gchip(String(T.read - T.sent), 'warn')]];
  const s = walk({name: 'Nhật ký chạy theo ngày', tabs: ['Theo ngày', 'Dòng không sang'], head: ['Ngày', 'Đã đọc', 'Sang CRM', 'Không sang'], rows, w: ['1.2fr', '1fr', '1fr', '1.2fr'], r: [1, 2], total: 11, url: sheetUrl}, tl, [
    {t: 2.0, r: 0, c: 1, ref: 'B2', fx: rows[0][1]}, {t: 3.0, r: 0, c: 2, ref: 'C2', fx: rows[0][2]}, {t: 4.0, r: 2, c: 3, ref: 'D4', fx: '=B4-C4'},
    {t: 5.1, r: 7, c: 1, ref: 'B9', fx: '=SUM(B2:B8)'}, {t: 6.1, r: 7, c: 2, ref: 'C9', fx: '=SUM(C2:C8)'}]);
  tl.go(s.rows[7].children[4], 6.6, {px: .9});
  return out(s.win, sc, tl, 6.6);
}

/* ---------- the rows that did not go to the CRM: the day, the row of the sheet, the reason and what was done ---------- */
export function itErr(sc, tl) {
  const tone = x => x === 'Đã gộp' ? 'ok' : x === 'Chờ người duyệt' ? 'warn' : x === 'Bỏ' ? 'muted' : 'info';
  const rows = S.err.map(([d, n, why, how]) => [d, String(n), why, gchip(how, tone(how))]);
  const s = walk({name: 'Dòng không sang CRM', tabs: ['Dòng không sang', 'Nhật ký'], head: ['Ngày', 'Dòng', 'Lý do', 'Cách xử lý'], rows, w: ['78px', '58px', '1.4fr', '1.5fr'], r: [1], total: 9, url: sheetUrl}, tl, [
    {t: 2.0, r: 0, c: 2, ref: 'C2', fx: rows[0][2]}, {t: 3.1, r: 1, c: 3, ref: 'D3', fx: S.err[1][3]}, {t: 4.2, r: 2, c: 2, ref: 'C4', fx: rows[2][2]},
    {t: 5.3, r: 4, c: 2, ref: 'C6', fx: rows[4][2]}, {t: 6.3, r: 5, c: 3, ref: 'D7', fx: S.err[5][3]}]);
  tl.go(s.rows[5].children[4], 6.7, {px: .93});
  return out(s.win, sc, tl, 6.7);
}

export const mocks = {itSit, itMap, itCrm, itKey, itPhone, itJoin, itDup, itRule, itFlow, itSchema, itDays, itErr};
