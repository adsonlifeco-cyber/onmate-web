// Film kit "ga4v": the screens of the Google Analytics 4 video: the snapshot report with nothing to answer the shop, the sheet that plans what to measure, the events report, the rule that creates an event
// from the thank-you page, a custom dimension, the list of key events and the way one is counted, the product page seen by a customer, DebugView, the funnel, the sources before and after the names of
// the campaigns were agreed. Sample data from DA_SAMPLE.ga4 of film-universe.js ("Nhà Thơm" is a made-up shop; the figures are illustrations, the real screen of Google may differ). Prefix g4-.
import {h, callout, nf} from '../film-kit.js';
import {wrap} from './core.js';
import {gwalk} from './gdocs.js';
import {dwWin, dwSite, dwProduct, dwTable, dwStats, dwCard, dwChips, dwBar, dwBtn, dwTg, dwTag, dwNote, dwKv, dwDlg, dwField, mono, dic} from './dwin.js';
import {DA_SAMPLE} from '../film-universe.js';

export const deps = ['dwin', 'gdocs', 'atoms'];

const S = DA_SAMPLE, G = S.ga4, CALL = {right: '24px', bottom: '22px'};
const ev = n => S.events.find(e => e[0] === n);
const vn = v => v >= 1e3 ? (v / 1e3).toFixed(1).replace('.', ',').replace(',0', '') + ' N' : String(v);
const rate = (a, b) => (a / b * 100).toFixed(1).replace('.', ',') + '%';
const range = () => dwBar([dwChips([S.range, 'Mọi người dùng']), h('span', 'dw-fl'), h('small', 0, 'Đã cập nhật 05/10/2026')]);
const out = (win, sc, tl, at = 6.4) => wrap([win, callout(sc.callout, tl, sc.callAt ?? at, CALL)]);

/* ---------- the situation: the snapshot report has many numbers, but not the two the shop asks for; the cursor reads the tiles, the events and the empty box of the key events ---------- */
export function gaSit(sc, tl) {
  const GA = S.ga;
  const tiles = dwStats([{l: 'Người dùng', v: vn(GA.users)}, {l: 'Người dùng mới', v: vn(GA.newUsers)}, {l: 'Phiên', v: vn(GA.sessions)}, {l: 'Phiên có tương tác', v: vn(GA.engaged)}], tl, .3, .15);
  const evt = dwTable([{t: 'Tên sự kiện'}, {t: 'Số sự kiện', r: 1, w: '74px'}], G.seen.map(n => [mono(n), nf(ev(n)[1])]), tl, {t0: .9, step: .15});
  const key = dwCard('Sự kiện chính', h('div', 'g4-empty', [dic('flag'), h('b', 0, 'Chưa có sự kiện chính nào'), h('small', 0, 'Đánh dấu sự kiện quan trọng để xem ở đây.')]));
  const ask = tl.at(h('div', 'g4-sticky', [h('b', 0, 'Ghi chú của chủ shop (mẫu)'), G.ask.map(q => h('span', 0, q))]), 4.8);
  tl.go(tiles.tiles[0], 1.3); tl.on(tiles.tiles[0], 1.4, 'sel'); tl.on(tiles.tiles[0], 2.3, 'off');
  tl.go(evt.rows[3], 2.5, {px: .3}); tl.on(evt.rows[3], 2.6, 'cur'); tl.on(evt.rows[3], 3.6, 'off');
  tl.go(key, 3.8, {px: .3, py: .3}); tl.on(key, 3.9, 'warn');
  const win = dwWin('ga', {active: 'Báo cáo snapshot', title: 'Báo cáo snapshot', sub: S.range, bar: range(), body: [tiles, h('div', 'g4-two', [h('div', 'g4-col', [h('b', 'g4-sh', 'Số sự kiện theo tên sự kiện'), evt]), key]), ask]});
  return out(win, sc, tl);
}

/* ---------- the sheet that plans what to measure: one question of the shop, one event ---------- */
export function gaPlan(sc, tl) {
  const P = G.plan;
  const st = (t, r, c) => ({t, r, c, ref: 'ABCD'[c] + (r + 2), fx: P[r][c]});
  const s = gwalk({name: 'nhathom-ke-hoach-do-ga4', tabs: ['Kế hoạch đo', 'Ghi chú'], head: ['Câu hỏi của shop', 'Sự kiện', 'Khi nào ghi', 'Tham số kèm'], w: ['150px', '96px', '140px', 'minmax(0,1fr)'], r: [], rows: P, total: 8},
    tl, [st(1.9, 0, 1), st(3.2, 2, 1), st(4.5, 3, 3)]);
  s.page.appendChild(tl.at(h('div', 'g4-cm', [h('i', 'g4-av', 'H'), h('div', 0, [h('b', 0, 'Hà'), h('span', 0, 'Mỗi câu hỏi một sự kiện. Chưa cần đo hết mọi thứ.')])]), 5.6));
  return out(s.win, sc, tl);
}

/* ---------- the events report: nine events, two of them already marked as key events ---------- */
export function gaEvents(sc, tl) {
  const names = ['page_view', 'user_engagement', 'scroll', 'session_start', 'view_item', 'add_to_cart', 'begin_checkout', 'purchase', 'generate_lead'];
  const rows = names.map(n => ev(n)).map(([n, a, u, k]) => [mono(n), nf(a), nf(u), k ? dwTag('Sự kiện chính', 'g') : '—']);
  const t = dwTable([{t: 'Tên sự kiện'}, {t: 'Số sự kiện', r: 1, w: '78px'}, {t: 'Người dùng', r: 1, w: '78px'}, {t: 'Sự kiện chính', w: '96px'}], rows, tl, {t0: .5, step: .17});
  tl.go(t.rows[7], 2, {px: .3}); tl.on(t.rows[7], 2.1, 'cur'); tl.on(t.rows[7], 3.2, 'off');
  tl.go(t.rows[8], 3.4, {px: .3}); tl.on(t.rows[8], 3.5, 'cur'); tl.on(t.rows[8], 4.6, 'off');
  tl.go(t.rows[5], 4.8, {px: .3}); tl.on(t.rows[5], 4.9, 'warn');
  const win = dwWin('ga', {active: 'Mức độ tương tác', title: 'Sự kiện', sub: S.range, bar: range(), body: [dwCard('Số sự kiện theo tên sự kiện', t, {cls: 'g4-flat'})]});
  return out(win, sc, tl);
}

/* ---------- Admin > Events > Create event: a page counts as an event when its address holds /cam-on ---------- */
export function gaCreate(sc, tl) {
  const C = G.create, name = dwField('', 'f');
  const fields = C.conds.map(([a, b, c], i) => [dwField(a), dwField(b), dwField(i ? '' : c, 'f')]);
  tl.type(name, C.name, 1.5, 1.1); tl.type(fields[1][2], C.conds[1][2], 3.5, .6);
  const tg = dwTg(false), copy = h('div', 'g4-cp', [tg, h('span', 0, 'Sao chép tham số từ sự kiện nguồn')]), make = dwBtn('Tạo', 'p');
  tl.on(tg, 4.9, 'on'); tl.on(make, 5.9, 'press');
  tl.go(name, 1.3, {px: .3}); tl.on(name, 1.4, 'cur');
  tl.go(fields[0][2], 2.8, {px: .3}); tl.go(fields[1][2], 3.4, {px: .3}); tl.on(fields[1][2], 3.5, 'cur');
  tl.go(tg, 4.7, {click: true}); tl.go(make, 5.7, {click: true});
  const toast = tl.at(h('div', 'g4-toast', [dic('ok'), h('span', 0, 'Đã tạo quy tắc sự kiện ' + C.name)]), 6.3);
  const body = [dwCard('Cấu hình sự kiện tùy chỉnh', [dwKv('Tên sự kiện tùy chỉnh', name),
    dwKv('Điều kiện khớp', h('div', 'g4-conds', fields.map((f, i) => h('div', 'g4-cond', [h('i', 0, i ? 'Và' : 'Nếu'), f])))), dwKv('Tham số', copy)]), tl.at(dwNote('Quy tắc chỉ áp dụng cho dữ liệu từ lúc tạo.', 'b'), 5.3), h('div', 'g4-act', [dwBtn('Hủy'), make]), toast];
  return out(dwWin('ga', {nav: 'admin', active: 'Sự kiện', title: 'Tạo sự kiện tùy chỉnh', sub: 'Luồng web · nhathom.example', body}), sc, tl, 6.8);
}

/* ---------- Admin > Custom definitions: a new dimension "Mã biểu mẫu" carried by the parameter form_id ---------- */
export function gaDimNew(sc, tl) {
  const D = G.dim, nm = dwField('', 'f'), ds = dwField(D.desc, 'f'), sp = dwField(D.scope), pr = dwField('', 'f');
  tl.type(nm, D.name, 1.4, .9); tl.type(pr, D.param, 3.7, .6);
  tl.go(nm, 1.2, {px: .3}); tl.on(nm, 1.3, 'cur'); tl.go(sp, 2.8, {px: .3}); tl.go(pr, 3.6, {px: .3}); tl.on(pr, 3.7, 'cur');
  const save = {text: 'Lưu', kind: 'primary', pressAt: 5.4};
  const back = dwTable([{t: 'Tên thứ nguyên'}, {t: 'Phạm vi', w: '70px'}, {t: 'Tham số sự kiện', w: '110px'}, {t: 'Mô tả'}], G.dims.map(([a, b, c, d]) => [a, b, mono(c), d]));
  const dlg = dwDlg('Thứ nguyên tùy chỉnh mới', [dwKv('Tên thứ nguyên', nm), dwKv('Phạm vi', h('span', 'g4-sel', [sp, dic('down')])), dwKv('Mô tả', ds), dwKv('Tham số sự kiện', pr)],
    [{text: 'Hủy', kind: 'ghost'}, save], tl, .6, 420);
  const win = dwWin('ga', {nav: 'admin', active: 'Thứ nguyên tùy chỉnh', title: 'Thứ nguyên tùy chỉnh', sub: 'Thuộc tính Nhà Thơm (mẫu)', tools: dwBtn('Tạo thứ nguyên tùy chỉnh', 'p'), body: [back, dlg]});
  tl.go(dlg.querySelector('.at-bt.primary'), 5.2, {click: true});
  return out(win, sc, tl, 6.6);
}

/* ---------- Admin > Key events: purchase and generate_lead are on; the cursor switches click_contact on ---------- */
export function gaKeyList(sc, tl) {
  const toggles = G.keys.map(([n, on]) => dwTg(!!on));
  const t = dwTable([{t: 'Tên sự kiện'}, {t: 'Số lượng', r: 1, w: '80px'}, {t: 'Đánh dấu là sự kiện chính', w: '170px'}], G.keys.map(([n], i) => [mono(n), nf(ev(n)[1]), toggles[i]]), tl, {t0: .5, step: .18});
  tl.go(t.rows[0], 1.8, {px: .3}); tl.on(t.rows[0], 1.9, 'cur'); tl.on(t.rows[0], 2.8, 'off');
  tl.go(toggles[2], 3.2, {click: true}); tl.on(toggles[2], 3.45, 'on'); tl.on(t.rows[2], 3.45, 'cur');
  tl.go(toggles[4], 5, {px: .5}); tl.on(t.rows[4], 5.1, 'warn');
  const note = tl.at(dwNote('Sự kiện chính nên là việc ra đơn hoặc liên hệ, không phải mọi lượt nhấp.', 'b'), 5.5);
  return out(dwWin('ga', {nav: 'admin', active: 'Sự kiện chính', title: 'Sự kiện chính', sub: 'Thuộc tính Nhà Thơm (mẫu)', tools: dwBtn('Sự kiện chính mới', 'p'), body: [t, note]}), sc, tl, 6.6);
}

/* ---------- how a key event is counted: once for each event, or once for each session ---------- */
export function gaKeyCount(sc, tl) {
  const opts = G.count.map(([a, b], i) => h('div', 'g4-opt' + (i ? '' : ' on'), [h('i'), h('span', 0, [h('b', 0, a), h('small', 0, b)])]));
  tl.go(opts[0], 1.6, {px: .1}); tl.go(opts[1], 3.2, {px: .1}); tl.on(opts[1], 3.3, 'look'); tl.on(opts[1], 4.5, 'off'); tl.go(opts[0], 4.6, {px: .1, click: true}); tl.on(opts[0], 4.7, 'pick');
  const t = dwTable([{t: 'Tên sự kiện'}, {t: 'Số lượng', r: 1, w: '80px'}, {t: 'Cách đếm', w: '170px'}], G.keys.slice(0, 2).map(([n]) => [mono(n), nf(ev(n)[1]), G.count[0][0]]));
  const dlg = dwDlg('Cách đếm: ' + G.keys[1][0], h('div', 'g4-opts', opts), [{text: 'Hủy', kind: 'ghost'}, {text: 'Lưu', kind: 'primary', pressAt: 5.7}], tl, .5, 410);
  tl.go(dlg.querySelector('.at-bt.primary'), 5.6, {click: true});
  return out(dwWin('ga', {nav: 'admin', active: 'Sự kiện chính', title: 'Sự kiện chính', sub: 'Thuộc tính Nhà Thơm (mẫu)', body: [t, dlg]}), sc, tl, 6.6);
}

/* ---------- the product page seen by a customer: one press on "Thêm vào giỏ" is one event ---------- */
export function gaSite(sc, tl) {
  const pd = dwProduct(), win = dwSite('nhathom.example/nen-thom/go-dan-huong', pd, {cart: 0}), sb = win.querySelector('.dw-sb');
  sb.appendChild(tl.at(h('div', 'dw-sto', [dic('ok'), h('span', 0, 'Đã thêm vào giỏ hàng (mẫu)')]), 2.9));
  sb.appendChild(tl.at(h('div', 'g4-ev', [dic('bolt'), h('span', 0, ['Gửi sự kiện ', mono('add_to_cart')])]), 3.6));
  tl.swap(win.cart, [{t: -1, text: '0'}, {t: 2.8, text: '1'}]);
  tl.go(pd.add, 2.4, {click: true}); tl.on(pd.add, 2.65, 'press'); tl.go(win.cart, 4.6);
  return out(win, sc, tl);
}

/* ---------- DebugView: the same press arrives with its price, id and name ---------- */
export function gaDebug(sc, tl) {
  const D = G.debug, stream = D.stream.map(([t, n]) => h('div', 'g4-es', [h('em', 0, t), h('b', 0, n)]));
  stream.forEach((r, i) => tl.at(r, i ? .4 + (4 - i) * .15 : 1.2));
  const pr = D.params.map(([k, v], i) => tl.at(h('div', 'g4-pr', [h('em', 0, k), h('span', 0, v)]), 2.2 + i * .25));
  tl.go(stream[0], 1.6, {px: .4, click: true}); tl.on(stream[0], 1.8, 'pick');
  tl.go(pr[1], 3.6, {px: .4}); tl.on(pr[1], 3.7, 'cur'); tl.go(pr[2], 4.8, {px: .4}); tl.on(pr[2], 4.9, 'cur');
  const win = dwWin('ga', {nav: 'admin', active: 'DebugView', title: 'DebugView', sub: 'Thiết bị gỡ lỗi: ' + D.device,
    body: [h('div', 'g4-dbg', [h('div', 'g4-st', stream), h('div', 'g4-pp', [h('div', 'g4-ph', [h('b', 0, 'add_to_cart'), h('span', 0, '09:12:33')]), pr])])]});
  return out(win, sc, tl);
}

/* ---------- Explore > Funnel: 7.420 people, 179 buy; the biggest drop is between the basket and the checkout ---------- */
export function gaFunnel(sc, tl) {
  const F = S.funnel, top = F[0][1];
  const rows = F.map(([n, v], i) => tl.at(h('div', 'g4-fr', [h('span', 'g4-fn', (i + 1) + '. ' + n), h('i', 'g4-fw', [h('u', i === 2 ? 'o' : i === 4 ? 'g' : '', null, {style: `--w:${v / top * 100}%`})]), h('b', 0, nf(v)), h('small', 0, i ? rate(v, F[i - 1][1]) : '')]), .5 + i * .3));
  const sum = dwStats([{l: 'Tỷ lệ hoàn tất', v: rate(F[4][1], top)}, {l: 'Rời đi sau khi bỏ vào giỏ', v: nf(F[2][1] - F[3][1])}], tl, 3.2, .3);
  tl.go(rows[2], 2.2, {px: .3}); tl.on(rows[2], 2.3, 'cur');
  tl.go(sum.tiles[1], 4.1, {px: .4}); tl.on(sum.tiles[1], 4.2, 'sel');
  const win = dwWin('ga', {active: 'Khám phá', nav: [['home', 'Trang chủ'], ['chart', 'Báo cáo'], ['search', 'Khám phá'], ['target', 'Quảng cáo'], ['gear', 'Quản trị']], title: 'Khám phá phễu: mua hàng', sub: S.range,
    bar: dwBar([dwChips(['Phễu đóng', 'Mọi người dùng'])]), body: [dwCard('Các bước của phễu', h('div', 'g4-fb', rows)), sum]});
  return out(win, sc, tl);
}

/* ---------- the sources of a week before the names were agreed: the same source in several spellings ---------- */
export function gaUtmBad(sc, tl) {
  const U = G.utmBad;
  const t = dwTable([{t: 'Nguồn / phương tiện của phiên'}, {t: 'Phiên', r: 1, w: '70px'}, {t: 'Mua hàng', r: 1, w: '78px'}], U.rows.map(([a, b, c]) => [a, nf(b), String(c)]), tl, {t0: .5, step: .2});
  tl.go(t.cell(0, 0), 1.8, {px: .3}); tl.on(t.cell(0, 0), 1.9, 'cur'); tl.go(t.cell(1, 0), 2.9, {px: .3}); tl.on(t.cell(1, 0), 3, 'cur');
  tl.go(t.cell(2, 0), 3.9, {px: .3}); tl.on(t.cell(2, 0), 4.1, 'bad'); tl.on(t.cell(3, 0), 4.35, 'bad'); tl.go(t.cell(4, 0), 4.6, {px: .3}); tl.on(t.cell(4, 0), 4.85, 'bad');
  const nt = tl.at(dwNote('Cùng một nguồn nhưng bị tách thành nhiều dòng, nên không cộng lại được.', 'r', 'warn'), 5.2);
  return out(dwWin('ga', {active: 'Thu nạp', title: 'Thu nạp lưu lượng truy cập', sub: U.range + ' · trước khi thống nhất tên (mẫu)', bar: dwBar([dwChips([U.range, 'Nguồn / phương tiện của phiên'])]), body: [t, nt]}), sc, tl);
}

/* ---------- the sources after the names were agreed: nine sources, and the conversion of each one ---------- */
export function gaAcq(sc, tl) {
  const t = dwTable([{t: 'Nguồn / phương tiện'}, {t: 'Phiên', r: 1, w: '66px'}, {t: 'Mua hàng', r: 1, w: '74px'}, {t: 'Tỷ lệ đơn', r: 1, w: '64px'}], S.sources.map(([n, , s, o]) => [n, nf(s), String(o), rate(o, s)]), tl, {t0: .5, step: .15});
  tl.go(t.cell(0, 0), 1.9, {px: .3}); tl.on(t.rows[0], 2, 'cur'); tl.on(t.rows[0], 3, 'off');
  tl.go(t.cell(8, 3), 3.4, {px: .5}); tl.on(t.cell(8, 3), 3.5, 'okc');
  tl.go(t.cell(2, 0), 4.8, {px: .3}); tl.on(t.rows[2], 4.9, 'cur');
  return out(dwWin('ga', {active: 'Thu nạp', title: 'Thu nạp lưu lượng truy cập', sub: S.range, bar: range(), body: [t]}), sc, tl);
}

export const mocks = {gaSit, gaPlan, gaEvents, gaCreate, gaDimNew, gaKeyList, gaKeyCount, gaSite, gaDebug, gaFunnel, gaUtmBad, gaAcq};
