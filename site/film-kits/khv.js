// Film kit "khv": the screens of the CRM video: the same customer in three places, the fields kept in the record, the field "Nguồn khách" with its list, the five stages of the board, the rules to move a customer on, who takes which customer,
// the record of one customer with its timeline, the tasks of the day and the late ones, the customers found twice, the merge of two records, the ways in and the report of the week.
// Sample data from DA_SAMPLE.cm of film-universe.js ("Nhà Thơm" is a made-up shop; the figures are illustrations, the real screens may differ). Prefix kh-.
// The sheets and the documents come from the library "gdocs"; the window of the CRM and the desk of the first scene are drawn here.
import {h, callout} from '../film-kit.js';
import {wrap, chrome, ico} from './core.js';
import {ai, ICONS} from './atoms.js';
import {gwalk, gdoc, gchip} from './gdocs.js';
import {DA_SAMPLE} from '../film-universe.js';

export const deps = ['gdocs', 'atoms'];

const S = DA_SAMPLE.cm, CALL = {right: '24px', bottom: '22px'};
const ic = (k, cls = '') => ICONS.includes(k) ? ai(k, cls) : ico(k, cls);
const out = (win, sc, tl, at = 6.4) => wrap([win, callout(sc.callout, tl, sc.callAt ?? at, CALL)]);
// the cursor goes to a row, a card or a field, which is lit for a moment and then goes back
const pick = (tl, n, go, off, cls = 'cur', at = {px: .3}) => { tl.go(n, go, at); tl.on(n, go + .1, cls); if (off) tl.on(n, off, 'off'); };
const sheetUrl = 'docs.google.com/spreadsheets/d/1AbC…/edit';
const docUrl = 'docs.google.com/document/d/1QrS…/edit';
// gwalk keeps the cell it leaves selected while the cursor moves along the same row; the real sheet has one selected cell, so the cell that is left is cleared at once
const walk = (o, tl, steps) => { const s = gwalk(o, tl, steps); steps.forEach((x, i) => { const p = steps[i - 1]; if (p && p.r === x.r && p.c !== x.c) tl.on(s.rows[p.r].children[p.c + 1], x.t - .2, 'gone'); }); return s; };
// a stage keeps the colour of its column on the board
const TONE = Object.fromEntries(S.stages.map(([n, , t]) => [n, t]));
const stageChip = n => gchip(n, TONE[n] || 'muted');

/* ---------- the window of the CRM: the top bar, the side menu (one item lit) and the main part ---------- */
const NAV = [['home', 'Tổng quan'], ['people', 'Khách hàng'], ['target', 'Giai đoạn'], ['list', 'Công việc'], ['chart', 'Báo cáo'], ['gear', 'Cài đặt']];
const crm = (url, title, main, cur) => {
  const top = h('div', 'kh-ct', [h('i', 'kh-cl', 'N'), h('b', 0, S.name), h('span', 'kh-cs', [ic('search'), 'Tìm khách hàng']), h('span', 'kh-sp'), ic('bell'), h('i', 'kh-av', 'N')]);
  const nav = h('div', 'kh-cn', NAV.map(([k, t], i) => h('div', 'kh-ni' + (i === cur ? ' cur' : ''), [ic(k), h('span', 0, t)])));
  return chrome(url, h('div', 'at kh-pg', [top, h('div', 'kh-row', [nav, main])]), 'kh-win', title);
};
const head = (title, sub, right) => h('div', 'kh-hd', [sub ? h('div', 'kh-tt', [h('b', 0, title), h('small', 0, sub)]) : h('b', 0, title), h('span', 'kh-sp'), right]);
const btn = (t, p, icon) => h('span', 'kh-bt' + (p ? ' p' : ''), [icon ? ic(icon) : null, t]);
// a row of bars: the label, the bar and the number (the longest value fills the bar)
const bars = (list, tl, t0, tone, max = Math.max(...list.map(x => x[1]))) => list.map(([l, n], i) => tl.at(h('div', 'kh-br', [h('span', 0, l), h('i', 'kh-bar ' + (typeof tone === 'function' ? tone(l) : tone), h('u', 0, null, {style: `width:${n / max * 100}%`})), h('b', 0, String(n))]), t0 + i * .2));

/* ---------- the situation: the same customer in the chat, in the sheet of the form and in a notebook; the owner's notes ---------- */
export function khSit(sc, tl) {
  const [z, f, n] = S.scatter, [ph, need] = f[2].split(' · ');
  const nm = [z[1], f[1], n[1]].map(t => h('b', 'kh-nm', t));
  const app = (cls, icon, name, side, body) => h('div', 'kh-ap', [h('div', 'kh-ah ' + cls, [icon, h('b', 0, name), h('span', 'kh-sp'), side ? h('small', 0, side) : null]), h('div', 'kh-ab', body)]);
  const zalo = tl.at(app('z', h('i', 'kh-lg', 'Z'), z[0], 'Tin nhắn mới', [h('i', 'kh-pic', 'L'), h('div', 'kh-bub', [nm[0], h('span', 0, z[2])])]), .5);
  const sheet = tl.at(app('g', ic('list'), f[0], 'Một dòng mới', h('div', 'kh-mt', [h('div', 'kh-mr hd', ['Họ tên', 'Số điện thoại', 'Nhu cầu'].map(t => h('span', 0, t))), h('div', 'kh-mr', [nm[1], h('span', 0, ph), h('span', 0, need)])])), 1.2);
  const note = tl.at(app('n', ic('edit'), n[0], null, h('div', 'kh-pap', [nm[2], h('span', 0, n[2])])), 1.9);
  pick(tl, nm[0], 2.8, 0, 'warn', {px: .5}); pick(tl, nm[1], 3.7, 0, 'warn', {px: .5}); pick(tl, nm[2], 4.6, 0, 'warn', {px: .5});
  const sticky = tl.at(h('div', 'kh-sticky', [h('b', 0, 'Ghi chú của chủ shop (mẫu)'), S.ask.map(q => h('span', 0, q))]), 5.2);
  const desk = h('div', 'pf pf-win kh-win', [h('div', 'pf-tabs', [h('b', 'kh-dt', 'Bàn làm việc của chủ shop (mẫu)'), h('span', 'pf-sample', 'Dựng lại · dữ liệu mẫu')]), h('div', 'pf-page', h('div', 'kh-pg kh-dk', [h('div', 'kh-col', [zalo, sheet, note]), sticky]))]);
  return out(desk, sc, tl, 6.2);
}

/* ---------- the fields: fifteen on the first day, seven kept; the others are switched off and the required ones are marked ---------- */
export function khFields(sc, tl) {
  const kept = S.fields.filter(f => f[3]).length, cnt = h('span', 'kh-cnt');
  const rows = S.fields.map(([n, t, req, keep], i) => {
    const sw = h('i', 'kh-sw'), row = tl.at(h('div', 'kh-fr', [h('span', 'kh-fn', n), h('span', 'kh-ft', t), h('span', 'kh-fq', req ? h('em', 'kh-rq', 'Bắt buộc') : null), h('span', 'kh-fh', sw)]), .4 + i * .06);
    if (!keep) { const t0 = 3.0 + (i - kept) * .36; tl.go(sw, t0, {px: .5, click: true}); tl.on(sw, t0 + .08, 'off'); tl.on(row, t0 + .2, 'dim'); }
    return row;
  });
  tl.swap(cnt, [{t: -1, text: S.fields.length + ' trường'}, {t: 6.1, text: 'Hiện ' + kept + ' trường'}]);
  pick(tl, rows[1], 1.9, 2.6, 'cur', {px: .8});
  const table = h('div', 'kh-ftb', [h('div', 'kh-fr kh-f0', ['Tên trường', 'Kiểu', 'Bắt buộc', 'Hiện'].map(t => h('span', 0, t))), rows]);
  const main = h('div', 'kh-m', [head('Trường khách hàng', 'Cài đặt · chọn trường hiện trên hồ sơ', [cnt, btn('Thêm trường', 0, 'plus')]), table]);
  return out(crm('crm.nhathom.example/cai-dat/truong', 'Trường khách hàng - CRM Nhà Thơm (mẫu)', main, 5), sc, tl, 6.6);
}

/* ---------- the field "Nguồn khách": a list with five values, required, so every customer has one ---------- */
export function khNewField(sc, tl) {
  const V = S.source, shown = S.fields.filter(f => f[3]);
  const back = h('div', 'kh-ftb kh-bk', shown.map(([n, t]) => h('div', 'kh-fr', [h('span', 'kh-fn', n), h('span', 'kh-ft', t)])));
  const chips = V.values.map((v, i) => { const c = tl.at(h('span', 'kh-vc', v), 2.3 + i * .45); tl.go(c, 2.45 + i * .45, {px: .5}); return c; });
  const sw = h('i', 'kh-sw off');
  const save = btn('Lưu', 1);
  tl.on(sw, 5.2, 'yes'); tl.go(sw, 5.1, {px: .5, click: true}); tl.go(save, 6.1, {px: .5, click: true}); tl.on(save, 6.2, 'cur');
  const fld = (l, body, cls) => h('div', 'kh-df' + (cls ? ' ' + cls : ''), [h('em', 0, l), body]);
  const nameIn = h('b', 'kh-inp', V.name), typeIn = h('b', 'kh-inp kh-sel', [V.type, ic('down')]);
  pick(tl, nameIn, 1.5, 1.9, 'cur', {px: .6}); pick(tl, typeIn, 1.9, 2.2, 'cur', {px: .6});
  const dlg = tl.at(h('div', 'kh-dlg', [h('div', 'kh-dh', [h('b', 0, 'Trường ' + V.name), h('span', 'kh-sp'), ic('close')]),
    fld('Tên trường', nameIn), fld('Kiểu', typeIn), fld('Giá trị', h('div', 'kh-vals', chips), 'tall'), fld('Bắt buộc', h('span', 'kh-rqw', [sw, h('small', 0, 'Mỗi khách phải có nguồn')])), h('div', 'kh-dfoot', [btn('Hủy'), save])]), .9);
  const ov = tl.at(h('div', 'kh-ov', dlg), .6);
  const main = h('div', 'kh-m', [head('Trường khách hàng', 'Cài đặt', btn('Thêm trường', 0, 'plus')), back, ov]);
  return out(crm('crm.nhathom.example/cai-dat/truong/nguon-khach', 'Trường Nguồn khách - CRM Nhà Thơm (mẫu)', main, 5), sc, tl, 6.4);
}

/* ---------- the board: five stages from "Mới" to "Chốt" or "Mất", each customer in one column with the person who has it and the next date ---------- */
export function khPipe(sc, tl) {
  const total = S.stages.reduce((a, s) => a + s[1], 0), cols = S.board.map(([st, cards], i) => {
    const [, n, tone] = S.stages.find(s => s[0] === st);
    const cs = cards.map(([nm, , who, due], j) => tl.at(h('div', 'kh-kc', [h('b', 0, nm), h('small', 0, who), due !== '—' ? h('em', 0, [ic('calendar'), due]) : null]), 1.3 + i * .3 + j * .2));
    return {cs, col: tl.at(h('div', 'kh-kcol ' + tone, [h('div', 'kh-kh', [h('b', 0, st), h('i', 0, String(n))]), h('div', 'kh-kb', cs)]), .5 + i * .18)};
  });
  pick(tl, cols[0].cs[0], 3.2, 3.9, 'cur', {px: .5}); pick(tl, cols[2].cs[0], 4.5, 5.2, 'cur', {px: .5}); pick(tl, cols[3].cs[0], 5.7, 6.3, 'cur', {px: .5});
  tl.go(cols[4].cs[0], 6.7, {px: .8, py: .85});
  const main = h('div', 'kh-m', [head('Giai đoạn', `${total} khách · ${S.week}`, btn('Thêm khách', 1, 'plus')), h('div', 'kh-kn', cols.map(c => c.col))]);
  return out(crm('crm.nhathom.example/giai-doan', 'Giai đoạn - CRM Nhà Thơm (mẫu)', main, 2), sc, tl, 6.6);
}

/* ---------- the rules to move a customer on: from where to where, on which condition, and what must be filled in first ---------- */
export function khRules(sc, tl) {
  const rows = S.moves.map(([a, b, c, d], i) => tl.at(h('div', 'kh-rr', [stageChip(a), stageChip(b), h('span', 0, c), h('span', 0, d)]), 1.2 + i * .4));
  rows.forEach((r, i) => pick(tl, r, 3.0 + i * 1.0, 3.8 + i * 1.0, 'cur', {px: .94}));
  const rule = tl.at(h('p', 'kh-rule', 'Chưa điền thông tin kèm theo thì khách chưa được chuyển sang giai đoạn sau.'), 6.9);
  const table = h('div', 'kh-rt', [h('div', 'kh-rr hd', ['Từ', 'Sang', 'Điều kiện', 'Phải điền'].map(t => h('span', 0, t))), rows]);
  return out(gdoc({name: 'Quy tắc chuyển giai đoạn', url: docUrl}, [h('p', 'kh-dc', 'Khi nào khách được sang giai đoạn tiếp'), h('p', 'kh-dp', 'Viết một lần, cả nhóm đọc cùng một quy tắc.'), table, rule]), sc, tl, 7.0);
}

/* ---------- who takes which customer: by the need of the customer, with a stand-in, and the line for a customer nobody took ---------- */
export function khOwner(sc, tl) {
  const [a, b] = S.remind.split(': '), rows = [...S.owners, [a, b.charAt(0).toUpperCase() + b.slice(1), '—']];
  const s = walk({name: 'Phân khách theo nhu cầu', tabs: ['Phân khách', 'Ghi chú'], head: ['Nhu cầu của khách', 'Người phụ trách', 'Người thay thế'], rows, w: ['1.5fr', '1.2fr', '1.2fr'], total: 8, url: sheetUrl}, tl, [
    {t: 2.0, r: 0, c: 0, ref: 'A2', fx: rows[0][0]}, {t: 3.0, r: 0, c: 1, ref: 'B2', fx: rows[0][1]}, {t: 4.0, r: 1, c: 2, ref: 'C3', fx: rows[1][2]},
    {t: 5.0, r: 3, c: 1, ref: 'B5', fx: rows[3][1]}, {t: 6.0, r: 4, c: 1, ref: 'B6', fx: rows[4][1]}]);
  tl.go(s.rows[4].children[3], 6.6, {px: .9});
  return out(s.win, sc, tl, 6.4);
}

/* ---------- the record of one customer: the fields on the left, the timeline on the right, the next step at the end ---------- */
export function khCard(sc, tl) {
  const C = S.card;
  const flds = C.fields.map(([l, v], i) => tl.at(h('div', 'kh-fd', [h('em', 0, l), l === 'Giai đoạn' ? stageChip(v) : h('b', 0, v)]), 1.1 + i * .25));
  const evs = C.line.map(([w, t], i) => tl.at(h('div', 'kh-ev', [h('i', 'kh-dot'), h('small', 0, w), h('span', 0, t)]), 2.4 + i * .55));
  pick(tl, evs[2], 4.6, 5.3, 'cur', {px: .9}); pick(tl, flds[4], 6.0, 0, 'cur', {px: .95});
  const prof = h('div', 'kh-pf', [h('i', 'kh-pa', 'NL'), h('b', 'kh-pnm', C.name), h('span', 'kh-pl', [ic('phone'), C.phone]), h('span', 'kh-pl muted', [ic('mail'), C.email]), h('div', 'kh-fls', flds)]);
  const line = h('div', 'kh-tlw', [h('b', 0, 'Lịch sử chăm sóc'), h('div', 'kh-evs', evs)]);
  const main = h('div', 'kh-m', [head('Hồ sơ khách', S.week, btn('Sửa', 0, 'edit')), h('div', 'kh-two', [prof, line])]);
  return out(crm('crm.nhathom.example/khach-hang/nguyen-thi-lan', 'Nguyễn Thị Lan - CRM Nhà Thơm (mẫu)', main, 1), sc, tl, 6.6);
}

/* ---------- the tasks: the two of today and the four that are late, each with the customer, the person and the date ---------- */
export function khTask(sc, tl) {
  const late = S.tasks.filter(t => t[5] === 'bad').length;
  const tabs = [['Tất cả', S.tasks.length], ['Hôm nay', S.tasks.length - late], ['Quá hạn', late]].map(([t, n], i) => h('span', 'kh-tab' + (i === 0 ? ' cur' : ''), [t, h('i', 0, String(n))]));
  const rows = S.tasks.map(([due, who, what, owner, st, tone], i) => tl.at(h('div', 'kh-tk' + (tone === 'bad' ? ' late' : ''), [h('i', 'kh-ck'), h('span', 'kh-tw', [h('b', 0, what), h('small', 0, who)]), h('span', 'kh-to', owner), h('span', 'kh-td', due), gchip(st, tone)]), .7 + i * .25));
  pick(tl, tabs[2], 2.7, 0, 'pick', {px: .5}); pick(tl, rows[2], 3.6, 4.4, 'cur', {px: .94}); pick(tl, rows[4], 4.8, 5.6, 'cur', {px: .94}); pick(tl, rows[5], 5.9, 0, 'cur', {px: .94});
  const main = h('div', 'kh-m', [head('Công việc', S.week, btn('Thêm việc', 1, 'plus')), h('div', 'kh-tabs', tabs), h('div', 'kh-tks', rows)]);
  return out(crm('crm.nhathom.example/cong-viec', 'Công việc - CRM Nhà Thơm (mẫu)', main, 3), sc, tl, 6.4);
}

/* ---------- the customers found twice in the whole list: the same phone, the name written two ways, an old record and a new one ---------- */
export function khDup(sc, tl) {
  const groups = S.dup.map(([name, phone, recs], i) => {
    const rs = recs.map(([w, src, d], j) => h('div', 'kh-dr', [h('i', 'kh-dd'), h('b', 0, w), h('span', 'kh-dsrc', src), h('small', 0, 'Tạo ' + d), h('em', 'kh-old' + (j ? ' new' : ''), j ? 'Bản mới' : 'Bản cũ')]));
    const go = btn('Xem và gộp');
    return {go, g: tl.at(h('div', 'kh-dg', [h('div', 'kh-dgh', [h('b', 0, name), h('span', 'kh-dph', [ic('phone'), phone]), gchip('Trùng số điện thoại', 'warn'), h('span', 'kh-sp'), go]), rs]), 1.0 + i * .55)};
  });
  pick(tl, groups[0].g, 3.2, 4.0, 'cur', {px: .5, py: .3}); pick(tl, groups[0].go, 4.3, 0, 'cur', {px: .5}); pick(tl, groups[1].g, 5.1, 5.7, 'cur', {px: .5, py: .3}); pick(tl, groups[2].g, 6.0, 0, 'cur', {px: .92, py: .3});
  const main = h('div', 'kh-m', [head('Khách trùng', `Phát hiện ${S.dup.length} nhóm · quét cả danh sách theo số điện thoại`), h('div', 'kh-dgs', groups.map(g => g.g))]);
  return out(crm('crm.nhathom.example/khach-hang/trung', 'Khách trùng - CRM Nhà Thơm (mẫu)', main, 1), sc, tl, 6.6);
}

/* ---------- the merge of the first pair: each field of the old and the new record, what is kept, who approves and the history of both ---------- */
export function khMerge(sc, tl) {
  const M = S.merge, [a, b] = S.dup[0][2];
  const hd = h('div', 'kh-mg hd', [h('span', 0, 'Trường'), h('span', 0, [h('b', 0, 'Bản cũ'), h('small', 0, a[0])]), h('span', 0, [h('b', 0, 'Bản mới'), h('small', 0, b[0])]), h('span', 0, [h('b', 0, 'Giữ lại'), h('small', 0, 'Hồ sơ sau khi gộp')])]);
  const rows = M.rows.map(([f, o, n, k], i) => tl.at(h('div', 'kh-mg', [h('span', 0, f), h('span', 0, o), h('span', 0, n), h('span', 'kh-kp', k)]), 1.0 + i * .3));
  pick(tl, rows[2], 3.0, 3.9, 'cur', {px: .94}); pick(tl, rows[3], 4.1, 5.0, 'cur', {px: .94});
  const go = btn('Gộp hai hồ sơ', 1);
  tl.go(go, 6.1, {px: .5, click: true}); tl.on(go, 6.2, 'cur');
  const foot = tl.at(h('div', 'kh-mf', [h('div', 'kh-mfl', [h('span', 'kh-by', ['Người duyệt gộp ', gchip(M.by, 'info')]), h('span', 'kh-keep', [ic('check'), M.keep])]), h('div', 'kh-mfb', [h('span', 'kh-sp'), btn('Hủy'), go])]), 5.0);
  const main = h('div', 'kh-m', [head('Gộp khách trùng', `${S.dup[0][0]} · ${S.dup[0][1]}`), h('div', 'kh-mgs', [hd, rows]), foot]);
  return out(crm('crm.nhathom.example/khach-hang/gop', 'Gộp khách - CRM Nhà Thơm (mẫu)', main, 1), sc, tl, 6.6);
}

/* ---------- the ways in: the form, the sheet of the form, the Zalo account, the calls; and one test customer that is deleted after the try ---------- */
export function khConnect(sc, tl) {
  const icons = ['edit', 'list', 'chat', 'phone'];
  const rows = S.connect.map(([n, st, rem, tone], i) => tl.at(h('div', 'kh-cx', [h('i', 'kh-ci', ic(icons[i])), h('span', 'kh-cn2', [h('b', 0, n), h('small', 0, rem)]), gchip(st, tone)]), .8 + i * .35));
  rows.forEach((r, i) => pick(tl, r, 2.8 + i * .75, 3.4 + i * .75, 'cur', {px: .92}));
  const del = h('i', 'kh-tr', ic('trash'));
  const test = tl.at(h('div', 'kh-ts', [h('b', 0, 'Thử một khách'), h('div', 'kh-tr2', [h('i', 'kh-dd'), h('span', 0, S.test), gchip('Mới', 'info'), h('span', 'kh-sp'), del])]), 5.9);
  pick(tl, test, 6.3, 0, 'cur', {px: .6, py: .7});
  const main = h('div', 'kh-m', [head('Đường khách đi vào', 'Cài đặt · kết nối'), h('div', 'kh-cxs', rows), test]);
  return out(crm('crm.nhathom.example/cai-dat/ket-noi', 'Kết nối - CRM Nhà Thơm (mẫu)', main, 5), sc, tl, 6.4);
}

/* ---------- the report of the week: how many customers have a person and a next step, the tasks that are late, the stages, the load of each person and why customers were lost ---------- */
export function khReport(sc, tl) {
  const care = S.care.map(([l, a, b], i) => tl.at(h('div', 'kh-tl', [h('em', 0, l), h('b', 0, [String(a), h('small', 0, ' / ' + b)]), h('i', 'kh-bar ok', h('u', 0, null, {style: `width:${a / b * 100}%`}))]), .6 + i * .3));
  const late = tl.at(h('div', 'kh-tl late', [h('em', 0, 'Việc quá hạn'), h('b', 0, String(S.late)), h('small', 0, `trong ${S.tasks.length} việc đang mở`)]), 1.2);
  const panel = (title, kids, at, cls = '') => tl.at(h('div', 'kh-pn ' + cls, [h('b', 0, title), kids]), at);
  const st = bars(S.stages.map(s => [s[0], s[1]]), tl, 2.2, l => TONE[l]);
  const ld = bars(S.load, tl, 2.6, 'info'), ls = bars(S.lost, tl, 3.6, 'bad');
  pick(tl, care[1], 5.0, 5.8, 'cur', {px: .5, py: .7}); pick(tl, late, 6.1, 0, 'cur', {px: .92, py: .2});
  const main = h('div', 'kh-m', [head('Báo cáo tuần', S.week), h('div', 'kh-tls', [care, late]),
    h('div', 'kh-pns', [panel('Khách theo giai đoạn', st, 2.0), panel('Khách theo người phụ trách', ld, 2.4)]), panel('Lý do mất khách', ls, 3.4, 'wide')]);
  return out(crm('crm.nhathom.example/bao-cao', 'Báo cáo - CRM Nhà Thơm (mẫu)', main, 4), sc, tl, 6.8);
}

export const mocks = {khSit, khFields, khNewField, khPipe, khRules, khOwner, khCard, khTask, khDup, khMerge, khConnect, khReport};
