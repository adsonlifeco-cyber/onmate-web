// Film kit "gtmv": the screens of the Google Tag Manager video: the list of tags and what is missing, how a tag runs, a new tag, the types of trigger, a trigger for the event of the form, the built-in
// variables, a data layer variable, the thank-you page with the data layer in the console, Tag Assistant (connect, the tags that ran, why one did not) and the sending of the changes.
// Sample data from DA_SAMPLE.tm of film-universe.js ("Nhà Thơm" is a made-up shop; the figures are illustrations, the real screens of Google may differ). Prefix gm-.
import {h, callout} from '../film-kit.js';
import {wrap} from './core.js';
import {dwWin, dwTa, dwTaPane, dwTaSec, dwTaTag, dwSite, dwThanks, dwTable, dwCard, dwBtn, dwTag, dwNote, dwKv, dwDlg, dwField, dwCode, mono, dic} from './dwin.js';
import {DA_SAMPLE} from '../film-universe.js';

export const deps = ['dwin', 'atoms'];

const S = DA_SAMPLE, G = S.tm, CALL = {right: '24px', bottom: '22px'};
const out = (win, sc, tl, at = 6.4) => wrap([win, callout(sc.callout, tl, sc.callAt ?? at, CALL)]);
// the bar under the top line of Tag Manager: the three tabs, the workspace, "Xem trước" and "Gửi"
const gbar = send => h('div', 'dw-bar gm-bar', [h('span', 'gm-tb on', 'Không gian làm việc'), h('span', 'gm-tb', 'Phiên bản'), h('span', 'gm-tb', 'Quản trị'), h('span', 'dw-fl'), dwBtn('Xem trước'), send || dwBtn('Gửi', 'p')]);
// gwin, cbx, sel and toast are shared with the kit "cjv" (the conversion video)
export const gwin = o => dwWin('gtm', {bar: gbar(o.send), ...o});
export const cbx = (on, label) => h('span', 'gm-cb' + (on ? ' on' : ''), [h('i'), h('span', 0, label)]);
export const sel = field => h('span', 'gm-sel', [field, dic('down')]);
export const toast = (text, tl, t) => tl.at(h('div', 'gm-toast', [dic('ok'), h('span', 0, text)]), t);
const tagsTable = (tl, t0) => dwTable([{t: 'Tên'}, {t: 'Loại', w: '122px'}, {t: 'Trình kích hoạt', w: '122px'}, {t: 'Sửa lần cuối', r: 1, w: '70px'}], G.tags, tl, {t0, step: .15});

/* ---------- the situation: the tags the shop has, and nothing for the new form; the note of the owner ---------- */
export function gmSit(sc, tl) {
  const t = tagsTable(tl, .4);
  const empty = dwCard('Biểu mẫu "' + G.dl.form + '"', h('div', 'gm-empty', [dic('tag'), h('b', 0, 'Chưa có thẻ nào đo biểu mẫu này'), h('small', 0, 'Biểu mẫu mới thêm vào website.')]));
  const ask = tl.at(h('div', 'gm-sticky', [h('b', 0, 'Ghi chú của chủ shop (mẫu)'), G.ask.map(q => h('span', 0, q))]), 5);
  tl.go(t.rows[1], 1.7, {px: .3}); tl.on(t.rows[1], 1.8, 'cur'); tl.on(t.rows[1], 2.7, 'off');
  tl.go(t.rows[3], 2.9, {px: .3}); tl.on(t.rows[3], 3, 'cur'); tl.on(t.rows[3], 3.9, 'off');
  tl.go(empty, 4.1, {px: .3, py: .3}); tl.on(empty, 4.2, 'warn');
  return out(gwin({active: 'Thẻ', title: 'Thẻ', sub: G.ws, body: [t, h('div', 'gm-two', [empty, ask])]}), sc, tl, 6.2);
}

/* ---------- the list of tags, and how one runs: what happens, the trigger that notices it, the tag that sends ---------- */
export function gmTags(sc, tl) {
  const t = tagsTable(tl, .4), mk = dwBtn('Mới', 'p');
  const steps = [['Việc xảy ra', 'Khách bấm Thêm vào giỏ'], ['Trình kích hoạt', 'CE – add_to_cart'], ['Thẻ chạy', 'GA4 – add_to_cart']];
  const fl = steps.map(([a, b], i) => tl.at(h('div', 'gm-fc', [h('small', 0, a), h('b', 0, b)]), 3.2 + i * .6));
  const flow = dwCard('Một thẻ chạy như thế nào', h('div', 'gm-flow', [fl[0], dic('right'), fl[1], dic('right'), fl[2]]));
  tl.go(t.cell(1, 2), 1.8, {px: .3}); tl.on(t.cell(1, 2), 1.9, 'cur'); tl.on(t.cell(1, 2), 2.9, 'off');
  tl.go(fl[0], 3.4, {px: .3}); tl.on(fl[0], 3.5, 'cur'); tl.go(fl[1], 4, {px: .3}); tl.on(fl[1], 4.1, 'cur'); tl.go(fl[2], 4.6, {px: .3}); tl.on(fl[2], 4.7, 'cur');
  tl.go(mk, 5.7, {click: true}); tl.on(mk, 5.95, 'press');
  return out(gwin({active: 'Thẻ', title: 'Thẻ', sub: G.ws, tools: mk, body: [t, flow]}), sc, tl, 6.4);
}

/* ---------- a new tag: the event of the form goes to Analytics when the trigger happens ---------- */
export function gmTagNew(sc, tl) {
  const T = G.tag, name = dwField('', 'f'), ev = dwField('', 'f'), trg = dwField('Chọn trình kích hoạt…', 'f'), save = dwBtn('Lưu', 'p');
  tl.type(name, T.name, 1.3, 1.3); tl.type(ev, T.event, 3.4, .9);
  tl.swap(trg, [{t: -1, text: 'Chọn trình kích hoạt…'}, {t: 5.1, text: T.trigger}]);
  tl.go(name, 1.1, {px: .3}); tl.on(name, 1.2, 'cur'); tl.go(ev, 3.2, {px: .3}); tl.on(name, 3.2, 'off'); tl.on(ev, 3.3, 'cur'); tl.go(trg, 4.9, {px: .3, click: true}); tl.on(ev, 4.9, 'off'); tl.on(trg, 5, 'cur');
  tl.go(save, 6.2, {click: true}); tl.on(save, 6.45, 'press');
  const body = [dwCard('Cấu hình thẻ', [dwKv('Tên thẻ', name), dwKv('Loại thẻ', dwField(T.type)), dwKv('Mã đo lường', dwField(T.mid)), dwKv('Tên sự kiện', ev)]),
    dwCard('Kích hoạt', dwKv('Trình kích hoạt', sel(trg))), h('div', 'gm-act', [dwBtn('Hủy'), save]), toast('Đã lưu thẻ ' + T.name, tl, 6.8)];
  return out(gwin({active: 'Thẻ', title: 'Thẻ chưa đặt tên', sub: G.ws, body}), sc, tl, 7.4);
}

/* ---------- the types of trigger: "Sự kiện tùy chỉnh" waits for the name the website sends ---------- */
export function gmTrigType(sc, tl) {
  const t = dwTable([{t: 'Tên'}, {t: 'Loại', w: '150px'}, {t: 'Số thẻ dùng', r: 1, w: '86px'}], G.trigs.map(([a, b, c]) => [a, b, String(c)]));
  const it = {};
  const groups = G.trigTypes.map(([g, list]) => h('div', 'gm-tyg', [h('b', 0, g), list.map(([n, hint]) => it[n] = h('div', 'gm-ty', [h('i'), h('span', 0, [n, hint ? h('small', 0, hint) : null])]))]));
  const dlg = dwDlg('Chọn loại trình kích hoạt', [h('div', 'gm-tys', groups), tl.at(dwNote('Website gửi sẵn sự kiện ' + G.trig.event + ', nên chọn Sự kiện tùy chỉnh.', 'b'), 5)], [{text: 'Hủy', kind: 'ghost'}], tl, .5, 520);
  const a = it['Gửi biểu mẫu'], b = it['Sự kiện tùy chỉnh'];
  tl.go(a, 1.8, {px: .2}); tl.on(a, 1.9, 'look'); tl.on(a, 3.2, 'off');
  tl.go(b, 3.5, {px: .2, click: true}); tl.on(b, 3.7, 'pick');
  return out(gwin({active: 'Trình kích hoạt', title: 'Trình kích hoạt', sub: G.ws, tools: dwBtn('Mới', 'p'), body: [t, dlg]}), sc, tl, 6.4);
}

/* ---------- the trigger: it waits for lead_submitted, only on the website of the shop ---------- */
export function gmTrigEdit(sc, tl) {
  const T = G.trig, name = dwField('', 'f'), ev = dwField('', 'f'), save = dwBtn('Lưu', 'p');
  tl.type(name, T.name, 1.3, 1.2); tl.type(ev, T.event, 3.4, .9);
  tl.go(name, 1.1, {px: .3}); tl.on(name, 1.2, 'cur'); tl.go(ev, 3.2, {px: .3}); tl.on(name, 3.2, 'off'); tl.on(ev, 3.3, 'cur'); tl.go(save, 6, {click: true}); tl.on(ev, 5.9, 'off'); tl.on(save, 6.25, 'press');
  const cond = h('div', 'gm-cond', T.cond.map(c => dwField(c)));
  const body = [dwCard('Cấu hình trình kích hoạt', [dwKv('Tên', name), dwKv('Loại', dwField(T.type)), dwKv('Tên sự kiện', ev), dwKv('Biểu thức chính quy', cbx(false, 'Dùng biểu thức chính quy'))]),
    dwCard('Kích hoạt trên', [dwKv('Điều kiện', dwField('Một số sự kiện tùy chỉnh')), dwKv('Chỉ khi', cond)]),
    tl.at(dwNote('Tên sự kiện phải giống từng chữ với tên website gửi vào lớp dữ liệu.', 'b'), 4.7), h('div', 'gm-act', [dwBtn('Hủy'), save]), toast('Đã lưu trình kích hoạt ' + T.name, tl, 6.6)];
  return out(gwin({active: 'Trình kích hoạt', title: 'Trình kích hoạt chưa đặt tên', sub: G.ws, body}), sc, tl, 7.2);
}

/* ---------- the variables: Page Path is switched on, and the variables of the shop are listed ---------- */
export function gmVars(sc, tl) {
  const cbs = G.builtin.map(([n, on]) => cbx(!!on, n));
  const t = dwTable([{t: 'Tên'}, {t: 'Loại', w: '150px'}, {t: 'Sửa lần cuối', r: 1, w: '86px'}], G.vars, tl, {t0: .9, step: .17});
  const mk = dwBtn('Mới', 'p');
  tl.go(cbs[2], 2.7, {px: .3, click: true}); tl.on(cbs[2], 2.9, 'on'); tl.on(cbs[2], 2.9, 'cur');
  tl.go(t.rows[1], 4.2, {px: .3}); tl.on(t.rows[1], 4.3, 'cur'); tl.on(t.rows[1], 5.3, 'off'); tl.go(mk, 5.6, {click: true}); tl.on(mk, 5.85, 'press');
  const win = gwin({active: 'Biến', title: 'Biến', sub: G.ws, tools: mk, body: [dwCard('Biến có sẵn', h('div', 'gm-bi', cbs)), dwCard('Biến do người dùng xác định', t, {cls: 'gm-flat'})]});
  return out(win, sc, tl, 6.4);
}

/* ---------- a data layer variable: it reads the key form_id that the website sends ---------- */
export function gmVarEdit(sc, tl) {
  const V = G.varNew, name = dwField('', 'f'), par = dwField('', 'f'), save = dwBtn('Lưu', 'p');
  tl.type(name, V.name, 1.3, 1.1); tl.type(par, V.param, 3.4, .7);
  tl.go(name, 1.1, {px: .3}); tl.on(name, 1.2, 'cur'); tl.go(par, 3.2, {px: .3}); tl.on(name, 3.2, 'off'); tl.on(par, 3.3, 'cur'); tl.go(save, 6.1, {click: true}); tl.on(par, 6, 'off'); tl.on(save, 6.35, 'press');
  const body = [dwCard('Cấu hình biến', [dwKv('Tên biến', name), dwKv('Loại biến', sel(dwField(V.type, 'f'))), dwKv('Tên biến lớp dữ liệu', par), dwKv('Phiên bản', dwField(V.ver)),
    dwKv('Giá trị mặc định', h('div', 'gm-cp', [cbx(true, 'Đặt giá trị mặc định'), mono(V.def)]))]),
    tl.at(dwNote('Giá trị mặc định giúp nhận ra lúc website quên gửi.', 'b'), 4.9), h('div', 'gm-act', [dwBtn('Hủy'), save]), toast('Đã lưu biến ' + V.name, tl, 6.7)];
  return out(gwin({active: 'Biến', title: 'Biến chưa đặt tên', sub: G.ws, body}), sc, tl, 7.2);
}

/* ---------- the site seen by a customer: the form is sent, the thank-you page opens, and the page pushes the event into the data layer (console) ---------- */
export function gmDL(sc, tl) {
  const D = G.dl, name = h('span', 'gm-in'), phone = h('span', 'gm-in'), send = h('span', 'dw-sbt', 'Gửi thông tin');
  tl.type(name, D.name, 1.2, .8); tl.type(phone, D.phone, 2.3, .9);
  const form = h('div', 'gm-fm', [h('h5', 0, D.form), h('p', 0, 'Để lại tên và số điện thoại, Nhà Thơm (mẫu) gọi lại tư vấn.'), h('div', 'gm-lb', 'Họ tên'), name, h('div', 'gm-lb', 'Số điện thoại'), phone, send]);
  const thanks = tl.at(h('div', 'gm-th', dwThanks(D.thanks[0], D.thanks[1])), 4.1);
  const lines = ['// Trang gọi đoạn này sau khi máy chủ báo đã nhận biểu mẫu', 'dataLayer.push({', '  "event": "' + D.event + '",', '  "form_id": "' + D.formId + '",', '  "lead_source": "' + D.source + '"', '});'];
  const code = dwCode(lines, tl, 5, .15);
  const con = tl.at(h('div', 'gm-con', [h('div', 'gm-ct', ['Phần tử', 'Console', 'Mạng', 'Nguồn'].map((t, i) => h('span', i === 1 ? 'on' : '', t))), code]), 4.6);
  tl.go(name, 1, {px: .3}); tl.go(phone, 2.1, {px: .3}); tl.go(send, 3.3, {click: true}); tl.on(send, 3.55, 'press');
  tl.go(code.rows[2], 5.9, {px: .8}); tl.on(code.rows[2], 6, 'cur'); tl.go(code.rows[3], 6.8, {px: .8}); tl.on(code.rows[3], 6.9, 'cur');
  const win = dwSite(D.url, [form, thanks, con], {cart: 0});
  return out(win, sc, tl, 7.4);
}

/* ---------- Tag Assistant: connect the site of the shop; the draft runs in a new window, customers do not see it ---------- */
export function gmPrevConnect(sc, tl) {
  const P = G.prev, url = dwField('', 'f'), cb = cbx(true, 'Bao gồm tín hiệu gỡ lỗi trong URL'), go = dwBtn('Kết nối', 'p');
  tl.type(url, P.site, 1.3, 1.5);
  tl.go(url, 1.1, {px: .3}); tl.on(url, 1.2, 'cur'); tl.go(cb, 3.4, {px: .3}); tl.on(url, 3.4, 'off'); tl.go(go, 5.1, {click: true}); tl.on(go, 5.35, 'press');
  const card = dwCard('Kết nối Tag Assistant với website', [dwKv('URL website', url), dwKv('Tùy chọn', cb), tl.at(dwNote('Trang mở ở cửa sổ mới và chạy bản nháp của container; khách thật chưa thấy gì.', 'b'), 4.1),
    h('div', 'gm-act gm-pad', [dwBtn('Hủy'), go])]);
  const win = dwTa({url: 'tagassistant.google.com/', id: S.gtm, state: 'Đã kết nối', body: h('div', 'gm-st', [card, tl.at(dwNote('Đã mở ' + P.site + ' ở cửa sổ mới. Quay lại đây để xem thẻ nào chạy.', 'g', 'ok'), 6.1)])});
  tl.at(win.st, 5.8);
  return out(win, sc, tl, 6.9);
}

/* ---------- Tag Assistant: the message lead_submitted, one tag ran, one tag did not ---------- */
export function gmPrevSummary(sc, tl) {
  const P = G.prev, fired = dwTaTag(G.tag.name, 'Kích hoạt bởi ' + P.firedBy, 'Thành công', 'g'), no = dwTaTag(G.tags[5][0], P.notWhy, 'Chưa kích hoạt');
  const hint = h('div', 'gm-hint', 'Chọn một thông báo ở bên trái để xem thẻ đã chạy.');
  const body = [hint, tl.at(dwTaSec('Thẻ đã kích hoạt', 1), 2.5), tl.at(fired, 2.7), tl.at(dwTaSec('Thẻ chưa kích hoạt', 1), 3.3), tl.at(no, 3.5)];
  const pane = dwTaPane({msgs: P.msgs, body});
  pane.msgs.forEach((m, i) => tl.at(m, .3 + i * .3));
  tl.go(pane.msgs[2], 1.7, {px: .3, click: true}); tl.on(pane.msgs[2], 1.9, 'cur'); tl.on(hint, 2.1, 'off');
  tl.go(fired, 3.9, {px: .3}); tl.on(fired, 4, 'cur'); tl.go(no, 5.1, {px: .3}); tl.on(no, 5.2, 'warn');
  return out(dwTa({id: S.gtm, state: 'Đã kết nối', url: 'tagassistant.google.com/#/?source=TAG_MANAGER&id=' + S.gtm, body: pane}), sc, tl, 6.4);
}

/* ---------- Tag Assistant: why the tag of Ads did not run: the path of the page is not the one its trigger waits for ---------- */
export function gmPrevWhy(sc, tl) {
  const P = G.prev, tag = G.tags[5];
  const hd = h('div', 'gm-wy', [h('b', 0, tag[0]), dwTag('Chưa kích hoạt'), h('small', 0, 'Trình kích hoạt: ' + tag[2] + ' · Lượt xem trang')]);
  const t = dwTable([{t: 'Điều kiện của trình kích hoạt'}, {t: 'Giá trị lúc này', w: '128px'}, {t: 'Kết quả', w: '64px'}], P.why.map(([c, v, ok]) => [c, mono(v), dwTag(ok ? 'Đúng' : 'Sai', ok ? 'g' : 'r')]), tl, {t0: 1, step: .3});
  const nt = tl.at(dwNote('Trang cảm ơn thật có đường dẫn ' + G.dl.url.slice(G.dl.url.indexOf('/')) + ', không phải /cam-on. Sửa điều kiện rồi xem trước lại.', 'r', 'warn'), 5.3);
  tl.go(t.cell(0, 2), 2.5, {px: .4}); tl.on(t.cell(0, 2), 2.6, 'okc'); tl.on(t.cell(0, 2), 3.5, 'off');
  tl.go(t.cell(1, 1), 3.8, {px: .3}); tl.on(t.cell(1, 1), 3.9, 'cur'); tl.go(t.cell(1, 2), 4.7, {px: .4}); tl.on(t.cell(1, 2), 4.85, 'bad');
  const pane = dwTaPane({msgs: P.msgs, cur: 2, body: [h('div', 'dw-ta-sec', h('b', 0, 'Vì sao thẻ chưa chạy')), hd, t, nt]});
  return out(dwTa({id: S.gtm, state: 'Đã kết nối', url: 'tagassistant.google.com/#/?source=TAG_MANAGER&id=' + S.gtm, body: pane}), sc, tl, 6.6);
}

/* ---------- sending the changes: name the version, read what changed, publish; version 14 is live ---------- */
export function gmSubmit(sc, tl) {
  const U = G.submit, vn = dwField('', 'f'), go = dwBtn('Xuất bản', 'p'), send = dwBtn('Gửi', 'p');
  const live = h('b', 0, 'Phiên bản ' + U.from), liveSub = h('small', 0, 'Xuất bản ' + U.was[0] + ' · ' + U.was[1]), pend = h('b', 0, U.changes.length + ' thay đổi chưa xuất bản');
  tl.type(vn, U.name, 2.1, 1.5);
  tl.swap(live, [{t: -1, text: 'Phiên bản ' + U.from}, {t: 6.3, text: 'Phiên bản ' + U.to}]);
  tl.swap(liveSub, [{t: -1, text: 'Xuất bản ' + U.was[0] + ' · ' + U.was[1]}, {t: 6.3, text: 'Xuất bản ' + U.when + ' · ' + U.name}]);
  tl.swap(pend, [{t: -1, text: U.changes.length + ' thay đổi chưa xuất bản'}, {t: 6.3, text: '0 thay đổi chưa xuất bản'}]);
  const ch = dwTable([{t: 'Tên'}, {t: 'Loại', w: '92px'}, {t: 'Thay đổi', w: '64px'}], U.changes.map(([a, b, c]) => [a, b, dwTag(c, c === 'Đã thêm' ? 'g' : 'b')]), tl, {t0: 3.3, step: .2});
  const dr = tl.at(h('aside', 'gm-dr', [h('div', 'gm-dh', [h('b', 0, 'Gửi thay đổi'), dic('x')]), dwKv('Hành động', 'Xuất bản và tạo phiên bản'), dwKv('Tên phiên bản', vn), dwKv('Mô tả', U.desc), dwKv('Môi trường', U.env),
    h('div', 'gm-dt', 'Thay đổi không gian làm việc (' + U.changes.length + ')'), ch, h('div', 'gm-act', [dwBtn('Tiếp tục chỉnh sửa'), go])]), 1.3);
  const liveCard = dwCard('Phiên bản đang chạy', h('div', 'gm-lv', [h('div', 'gm-lr', [live, dwTag('Đang hoạt động', 'g')]), liveSub]));
  const win = gwin({active: 'Tổng quan', title: 'Tổng quan', sub: G.ws, send, body: [liveCard, dwCard('Không gian làm việc', h('div', 'gm-lv', pend))]});
  win.pg.appendChild(dr);
  win.pg.appendChild(toast('Đã xuất bản phiên bản ' + U.to, tl, 5.9));
  tl.go(send, 1, {click: true}); tl.on(send, 1.25, 'press'); tl.go(vn, 2, {px: .3}); tl.on(vn, 2.1, 'cur');
  tl.go(ch.rows[3], 4.3, {px: .3}); tl.on(ch.rows[3], 4.4, 'cur'); tl.go(go, 5.3, {click: true}); tl.on(go, 5.55, 'press');
  tl.on(dr, 6.2, 'out'); tl.go(liveCard, 6.9, {px: .62, py: .55}); tl.on(liveCard, 6.5, 'gm-hot');
  return out(win, sc, tl, 7.3);
}

export const mocks = {gmSit, gmTags, gmTagNew, gmTrigType, gmTrigEdit, gmVars, gmVarEdit, gmDL, gmPrevConnect, gmPrevSummary, gmPrevWhy, gmSubmit};
