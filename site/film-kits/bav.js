// Film kit "bav": the screens of the Automatic Reports video: the mails sent by hand, the schedule of the reports, the dialog of Looker Studio that sets the schedule, the fixed frame of the weekly board, the mail the receiver sees,
// the checks before the send, the run of the functions in Apps Script, the sources that have numbers to a different day, the held report, the people who get the reports, the archive folder in Drive and the send log.
// Sample data from DA_SAMPLE.au of film-universe.js ("Nhà Thơm" is a made-up shop; the figures are illustrations, the real screens of Google may differ). Prefix ba-.
// The Looker Studio window comes from the library "lwin", the sheets and the document from "gdocs"; the windows of Gmail, Apps Script and Drive are drawn here.
import {h, callout} from '../film-kit.js';
import {wrap, chrome, ico} from './core.js';
import {ai, ICONS} from './atoms.js';
import {lwWin, lwQ, lwCh, lwScores, lwRow, lwNote, lwBtn, lwDlg} from './lwin.js';
import {gwalk, gdoc, gchip} from './gdocs.js';
import {DA_SAMPLE} from '../film-universe.js';

export const deps = ['lwin', 'gdocs', 'atoms'];

const S = DA_SAMPLE.au, CALL = {right: '24px', bottom: '22px'};
const ic = (k, cls = '') => ICONS.includes(k) ? ai(k, cls) : ico(k, cls);
const out = (win, sc, tl, at = 6.4) => wrap([win, callout(sc.callout, tl, sc.callAt ?? at, CALL)]);
// the cursor goes to a row, a card or a field, which is lit for a moment and then goes back
const pick = (tl, n, go, off, cls = 'cur', at = {px: .3}) => { tl.go(n, go, at); tl.on(n, go + .1, cls); if (off) tl.on(n, off, 'off'); };
const press = (tl, b, t) => { tl.go(b, t, {click: true}); tl.on(b, t + .25, 'press'); };
const win = o => { const w = lwWin({name: S.name, ...o}); w.classList.add('ba-w'); return w; };
const sheetUrl = 'docs.google.com/spreadsheets/d/1AbC…/edit';

/* ---------- the window of Gmail: the top bar, the side menu and the main part (a list of mails or one mail) ---------- */
const gmail = (url, title, q, main) => {
  const top = h('div', 'ba-gt', [ic('menu'), h('i', 'ba-gl', 'M'), h('b', 0, 'Gmail'), h('span', 'ba-gs', [ic('search'), h('span', q ? 'ba-q' : '', q || 'Tìm trong thư'), q ? ic('close') : null]), h('span', 'ba-sp'), h('i', 'ba-av', 'N')]);
  const nav = h('div', 'ba-gn', [h('span', 'ba-cp', [ic('edit'), 'Soạn thư']), ...[['mail', 'Hộp thư đến'], ['star', 'Có gắn dấu sao'], ['send', 'Đã gửi'], ['list', 'Thư nháp']].map(([k, t], i) => h('div', 'ba-ni' + (i ? '' : ' cur'), [ic(k), h('span', 0, t)]))]);
  return chrome(url, h('div', 'at lw-pg ba-ad ba-g', [top, h('div', 'lw-row', [nav, main])]), 'ba-win', title);
};

/* ---------- the situation: the weekly board is sent by hand, at any hour, sometimes with the old numbers ---------- */
export function baSit(sc, tl) {
  const rows = S.hand.map(([from, subj, time], i) => tl.at(h('div', 'ba-mr' + (i ? '' : ' ba-un'), [h('i', 'ba-cb'), ic('star'), h('b', 'ba-sn', from), h('span', 'ba-sj', subj), h('em', 'ba-tm', time)]), .5 + i * .2));
  [0, 1, 2].forEach((i, k) => pick(tl, rows[i], 2.0 + k * .9, 0, 'warn', {px: .72}));
  const sticky = tl.at(h('div', 'ba-sticky', [h('b', 0, 'Ghi chú của chủ shop (mẫu)'), S.ask.map(q => h('span', 0, q))]), 5.0);
  const main = h('div', 'ba-gm', [h('div', 'ba-tl', [h('i', 'ba-cb'), ic('reload'), ic('dots')]), h('div', 'ba-ml', rows), sticky]);
  return out(gmail('mail.google.com/mail/u/0/#search/bang+tuan', 'Bảng tuần - Gmail', 'Bảng tuần', main), sc, tl, 6.2);
}

/* ---------- the schedule: each report has a day and an hour, a keeper and a stand-in ---------- */
export function baSched(sc, tl) {
  const rows = S.sched;
  const s = gwalk({name: 'Lịch gửi báo cáo', tabs: ['Lịch gửi', 'Ghi chú'], head: ['Báo cáo', 'Khi nào gửi', 'Người phụ trách', 'Người thay'], rows, w: ['1.2fr', '1fr', '1.3fr', '1.3fr'], total: 10, url: sheetUrl}, tl, [
    {t: 2.0, r: 0, c: 0, ref: 'A2', fx: rows[0][0]}, {t: 3.0, r: 0, c: 1, ref: 'B2', fx: rows[0][1]}, {t: 4.1, r: 0, c: 3, ref: 'D2', fx: rows[0][3]},
    {t: 5.3, r: 1, c: 1, ref: 'B3', fx: rows[1][1]}, {t: 6.2, r: 2, c: 1, ref: 'B4', fx: rows[2][1]}]);
  tl.go(s.rows[2].children[3], 6.7, {px: .85});
  return out(s.win, sc, tl, 6.6);
}

/* ---------- the dialog of Looker Studio: who gets it, which pages, the first send and the repeat ---------- */
export function baLooker(sc, tl) {
  const fields = S.dlg.map(([l, v]) => h('div', 'ba-fr', [h('em', 0, l), h('b', 0, v)])), save = lwBtn('Lên lịch', 'p');
  const dlg = tl.at(lwDlg('Lên lịch gửi email', [fields, lwNote(S.zone)], [lwBtn('Hủy'), save], 400), 1.2);
  const toast = tl.at(h('div', 'ba-toast', 'Đã lên lịch gửi email'), 6.5);
  const set = tl.at(lwCh('Lịch gửi đã đặt', [lwRow('Người nhận', S.dlg[1][1]), lwRow('Lần gửi đầu', S.dlg[3][1])]), 6.4);
  const w = win({mode: 'view', over: [dlg, toast], body: [lwQ('Tuần này ổn không?'), lwScores(S.mail.tiles), set]});
  press(tl, w.pg.querySelector('.lw-top .lw-bt.p'), .6);
  pick(tl, fields[1], 2.0, 2.9); pick(tl, fields[3], 3.1, 4.0); pick(tl, fields[4], 4.2, 5.1);
  press(tl, save, 5.8); tl.on(dlg, 6.4, 'off');
  return out(w, sc, tl, 6.6);
}

/* ---------- the fixed frame of the weekly board: three parts, each taken from somewhere ---------- */
export function baTpl(sc, tl) {
  const title = h('p', 'ba-dc'); tl.type(title, 'Khung cố định của bảng tuần', .8, 1.4);
  const sub = tl.at(h('p', 'ba-dp', 'Mọi tuần dùng cùng một khung; chỉ số liệu đổi theo kỳ.'), 2.2);
  const rows = S.tpl.map((r, i) => tl.at(h('div', 'ba-rr', r.map(t => h('span', 0, t))), 2.8 + i * .35));
  rows.forEach((r, i) => pick(tl, r, 3.9 + i * .75, 4.55 + i * .75, 'cur', {px: .94}));
  const rule = tl.at(h('p', 'ba-rule', 'Chỉ số đúng từ điển, cùng thứ tự kỳ trước, có dòng ghi nguồn.'), 6.0);
  tl.go(rule, 6.3, {px: .96}); tl.on(rule, 6.4, 'cur');
  const table = h('div', 'ba-rt', [h('div', 'ba-rr hd', ['Phần', 'Nội dung', 'Lấy từ'].map(t => h('span', 0, t))), rows]);
  return out(gdoc({name: 'Khung bảng tuần', url: 'docs.google.com/document/d/1QrS…/edit'}, [title, sub, table, rule]), sc, tl, 6.8);
}

/* ---------- the mail the receiver sees: the three numbers with the week before, and the line that says where they come from ---------- */
export function baMail(sc, tl) {
  const M = S.mail, n = s => +String(s).replace(/\D/g, '');
  const tiles = M.tiles.map(([l, v, p], i) => tl.at(h('div', 'ba-kt', [h('em', 0, l), h('b', 0, v), h('small', 0, [h('i', n(v) > n(p) ? 'ba-upn' : '', n(v) > n(p) ? '▲' : n(v) < n(p) ? '▼' : '–'), p])]), .8 + i * .3));
  const foot = tl.at(h('p', 'ba-ft', M.foot), 1.9);
  const who = h('div', 'ba-who', [h('i', 'ba-pic', 'B'), h('span', 0, [h('b', 0, [M.from, ' ', h('small', 0, '<baocao@nhathom.example>')]), h('small', 0, 'đến tôi')]), h('em', 0, M.when)]);
  const subj = h('h3', 'ba-sb', [M.subject, h('span', 'ba-lb', 'Hộp thư đến')]);
  tl.go(subj, 2.4, {px: .5}); tl.on(subj, 2.5, 'cur'); tl.on(subj, 3.2, 'off');
  tiles.slice(0, 2).forEach((t, i) => pick(tl, t, 3.2 + i * 1.1, 4.0 + i * 1.1, 'cur', {px: .9, py: .86}));
  pick(tl, foot, 5.5, 0, 'cur', {px: .96});
  const main = h('div', 'ba-gm', [h('div', 'ba-tl', [ic('back'), ic('trash'), ic('mail'), ic('dots')]),
    h('div', 'ba-ms', [subj, who, h('p', 'ba-mb', 'Bảng tuần 29/09 – 05/10 của Nhà Thơm (mẫu):'), h('div', 'ba-kp', tiles), foot])]);
  return out(gmail('mail.google.com/mail/u/0/#inbox/FMfcgz…', M.subject + ' - Gmail', '', main), sc, tl, 6.6);
}

/* ---------- the three checks before the send: the sources, the period and the numbers against the real orders ---------- */
export function baChecks(sc, tl) {
  const rows = S.check.map(([c, r, f]) => [c, gchip(r, r === 'Đạt' ? 'ok' : 'warn'), f]);
  const s = gwalk({name: 'Kiểm trước khi gửi', tabs: ['Bảng tuần', 'Quy tắc'], head: ['Việc kiểm', 'Kết quả', 'Nếu lệch'], rows, w: ['1.7fr', '110px', '1.3fr'], total: 9, url: sheetUrl}, tl, [
    {t: 2.0, r: 0, c: 0, ref: 'A2', fx: rows[0][0]}, {t: 3.1, r: 0, c: 2, ref: 'C2', fx: rows[0][2]}, {t: 4.2, r: 1, c: 0, ref: 'A3', fx: rows[1][0]},
    {t: 5.3, r: 2, c: 1, ref: 'B4', fx: S.check[2][1]}, {t: 6.3, r: 2, c: 2, ref: 'C4', fx: rows[2][2]}]);
  tl.go(s.rows[2].children[3], 6.6, {px: .93});
  return out(s.win, sc, tl, 6.7);
}

/* ---------- the run of the functions in Apps Script: the check goes first, then the three sends; the last one did not succeed ---------- */
export function baRun(sc, tl) {
  const tpl = '1.5fr 1fr 1.1fr 1.3fr', row = (cells, cls) => h('div', 'ba-tr' + (cls ? ' ' + cls : ''), cells.map(v => h('span', 0, v)), {style: `--cols:${tpl}`});
  const rows = S.run.map(([f, t, st], i) => tl.at(row([h('code', 'ba-fn', f), 'Theo lịch', t, h('span', 'ba-st ' + (st === 'Đã hoàn tất' ? 'ba-ok' : 'ba-bad'), st)]), .5 + i * .3));
  pick(tl, rows[0], 2.0, 3.0, 'cur', {px: .62}); pick(tl, rows[1], 3.2, 4.2, 'cur', {px: .62}); pick(tl, rows[3], 4.6, 0, 'warn', {px: .97});
  const nt = tl.at(lwNote('Hàm kiểm chạy trước các hàm gửi; hàm nào lỗi thì mở dòng đó xem.'), 5.6);
  const top = h('div', 'ba-at', [ic('menu'), h('i', 'ba-sl', '{ }'), h('b', 0, 'Apps Script'), h('span', 'ba-pj', 'Báo cáo tự động – Nhà Thơm (mẫu)'), h('span', 'ba-sp'), h('i', 'ba-av', 'N')]);
  const rail = h('div', 'ba-rl', [['info', 'Tổng quan'], ['code', 'Trình chỉnh sửa'], ['calendar', 'Trình kích hoạt'], ['list', 'Thực thi'], ['gear', 'Cài đặt dự án']].map(([k, t], i) => h('div', 'ba-ni' + (i === 3 ? ' cur' : ''), [ic(k), h('span', 0, t)])));
  const main = h('div', 'ba-ex', [h('p', 'ba-eh', 'Thực thi'), h('div', 'ba-fs', ['Tất cả các hàm', 'Mọi trạng thái', '29/09 – 29/09'].map(t => h('span', 'ba-fp', [t, ic('down')]))),
    h('div', 'ba-tb', [row(['Hàm', 'Loại', 'Bắt đầu', 'Trạng thái'], 'ba-th'), rows]), nt]);
  return out(chrome('script.google.com/home/projects/1AbC…/executions', h('div', 'at lw-pg ba-ad ba-s', [top, h('div', 'lw-row', [rail, main])]), 'ba-win', 'Thực thi - Apps Script'), sc, tl, 6.6);
}

/* ---------- the sources: which day each one has numbers to, against the end of the period; one is a day behind ---------- */
export function baFresh(sc, tl) {
  const F = S.fresh, behind = r => r[1] !== F.end;
  const rows = F.rows.map(r => tl.at(h('div', 'ba-rr', [h('span', 0, r[0]), h('span', 0, r[1]), h('span', 0, gchip(r[2], behind(r) ? 'warn' : 'ok'))]), 1.4 + F.rows.indexOf(r) * .35));
  rows.slice(0, 2).forEach((r, i) => pick(tl, r, 3.0 + i * .8, 3.6 + i * .8, 'cur', {px: .94}));
  pick(tl, rows[2], 4.8, 0, 'cur', {px: .94});
  const rule = tl.at(h('p', 'ba-rule', 'Nguồn thiếu một ngày thì hoãn gửi và ghi rõ vì sao.'), 5.9);
  const table = h('div', 'ba-rt', [h('div', 'ba-rr hd', ['Nguồn', 'Số tới ngày', 'So với cuối kỳ'].map(t => h('span', 0, t))), rows]);
  return out(gdoc({name: 'Nguồn có số tới ngày nào', url: 'docs.google.com/document/d/1QrS…/edit'}, [h('p', 'ba-dc', 'Nguồn có số tới ngày nào'), h('p', 'ba-dp', 'Kỳ cần gửi: ' + F.period), table, rule]), sc, tl, 6.4);
}

/* ---------- the report that is held: the numbers it has, the one it has not, and when it tries again ---------- */
export function baHold(sc, tl) {
  const H = S.hold, nt = tl.at(lwNote(H.note, 'w'), .5);
  const ks = lwScores(H.tiles.map(([l, v], i) => [l, v, i < 2 ? S.fresh.period : 'Google Ads về muộn']));
  const box = tl.at(lwCh('Tuần ' + S.fresh.period, ks), .9);
  const wait = tl.at(lwCh('Thư đang chờ', H.wait.map(([l, v]) => lwRow(l, v))), 3.6);
  ks.tiles[2].classList.add('ba-late');
  pick(tl, nt, 2.0, 0, 'cur', {px: .94});
  pick(tl, ks.tiles[2], 2.7, 3.6, 'cur', {px: .9, py: .86});
  pick(tl, wait, 4.6, 0, 'warn', {px: .9});
  const w = win({mode: 'view', body: [lwQ('Bảng tuần này gửi được chưa?'), nt, box, wait]});
  return out(w, sc, tl, 6.4);
}

/* ---------- the people who get the reports: which reports, which role; at the check of the quarter one person has changed ---------- */
export function baRec(sc, tl) {
  const rows = S.rec.map(([n, r, role, q]) => [n, r, role, gchip(q, q === 'Khớp' ? 'ok' : 'warn')]);
  const s = gwalk({name: 'Danh sách người nhận', tabs: ['Người nhận', 'Ghi chú'], head: ['Người nhận', 'Nhận báo cáo', 'Quyền', 'Rà mỗi quý'], rows, w: ['1.4fr', '1.5fr', '1fr', '104px'], total: 9, url: sheetUrl}, tl, [
    {t: 2.0, r: 0, c: 1, ref: 'B2', fx: rows[0][1]}, {t: 3.1, r: 1, c: 1, ref: 'B3', fx: rows[1][1]}, {t: 4.2, r: 3, c: 2, ref: 'C5', fx: rows[3][2]},
    {t: 5.3, r: 2, c: 0, ref: 'A4', fx: S.recNew, to: S.recNew}, {t: 6.4, r: 2, c: 3, ref: 'D4', fx: S.rec[2][3]}]);
  tl.go(s.rows[2].children[3], 6.9, {px: .92});
  return out(s.win, sc, tl, 6.8);
}

/* ---------- the archive folder in Drive: one file for each period, the name says which ---------- */
export function baArc(sc, tl) {
  const tpl = '2.5fr .9fr 1.3fr .8fr', row = (cells, cls) => h('div', 'ba-tr' + (cls ? ' ' + cls : ''), cells.map(v => h('span', 0, v)), {style: `--cols:${tpl}`});
  const rows = S.arc.map(([f, d, o, z], i) => tl.at(row([h('span', 'ba-fl', [h('i', 'ba-pdf', 'PDF'), f]), o, d, z]), .5 + i * .3));
  rows.forEach((r, i) => pick(tl, r, 2.0 + i * 1.0, 2.9 + i * 1.0, 'cur', {px: .5}));
  const nt = tl.at(lwNote('Tên tệp ghi kỳ báo cáo: ngày bắt đầu, ngày kết thúc.'), 5.4);
  const top = h('div', 'ba-gt', [ic('menu'), h('i', 'ba-dl'), h('b', 0, 'Drive'), h('span', 'ba-gs', [ic('search'), 'Tìm trong Drive']), h('span', 'ba-sp'), h('i', 'ba-av', 'N')]);
  const nav = h('div', 'ba-gn', [h('span', 'ba-cp ba-mw', [ic('plus'), 'Mới']), ...[['box', 'Drive của tôi'], ['people', 'Được chia sẻ với tôi'], ['calendar', 'Gần đây'], ['star', 'Có gắn dấu sao']].map(([k, t], i) => h('div', 'ba-ni' + (i ? '' : ' cur'), [ic(k), h('span', 0, t)]))]);
  const main = h('div', 'ba-gm', [h('div', 'ba-bc', ['Drive của tôi', ic('right'), 'Lưu trữ báo cáo', ic('right'), h('b', 0, 'Bảng tuần')]),
    h('div', 'ba-tb ba-dv', [row(['Tên', 'Chủ sở hữu', 'Đã sửa đổi lần cuối', 'Kích thước'], 'ba-th'), rows]), h('div', 'ba-pad', [nt])]);
  return out(chrome('drive.google.com/drive/folders/1AbC…', h('div', 'at lw-pg ba-ad ba-g', [top, h('div', 'lw-row', [nav, main])]), 'ba-win', 'Bảng tuần - Google Drive'), sc, tl, 6.4);
}

/* ---------- the send log: one line for each send; the four weeks add up from twelve to eleven to ten ---------- */
export function baLog(sc, tl) {
  const R = S.runs, rows = [...S.log.map(([a, st, n, tone]) => [a, gchip(st, tone), n]), ['', '', ''], [`${R.weeks} tuần`, `Cần gửi ${R.reports * R.weeks}`, `Qua kiểm ${R.passed} · đã gửi ${R.sent}`]];
  const s = gwalk({name: 'Nhật ký gửi', tabs: ['Nhật ký', 'Tổng kết'], head: ['Lần gửi', 'Trạng thái', 'Ghi chú'], rows, w: ['1.5fr', '120px', '1.6fr'], total: 10, url: sheetUrl}, tl, [
    {t: 2.0, r: 0, c: 1, ref: 'B2', fx: S.log[0][1]}, {t: 3.1, r: 1, c: 2, ref: 'C3', fx: rows[1][2]}, {t: 4.2, r: 2, c: 1, ref: 'B4', fx: S.log[2][1]},
    {t: 5.1, r: 2, c: 2, ref: 'C4', fx: rows[2][2]}, {t: 6.2, r: 4, c: 1, ref: 'B6', fx: rows[4][1]}]);
  tl.go(s.rows[4].children[3], 6.6, {px: .92});
  return out(s.win, sc, tl, 6.8);
}

export const mocks = {baSit, baSched, baLooker, baTpl, baMail, baChecks, baRun, baFresh, baHold, baRec, baArc, baLog};
