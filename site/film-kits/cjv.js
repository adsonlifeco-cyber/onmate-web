// Film kit "cjv": the screens of the conversion tracking video (Google Ads): the actions of the account and the three numbers that do not match, primary and secondary actions, a new action,
// the tag settings, the tag in Tag Manager, the thank-you page of an order, Tag Assistant, the way of counting, the value of a lead, importing from GA4, the same purchase from two sources and
// the gap between the days. Sample data from DA_SAMPLE.cv of film-universe.js ("Nhà Thơm" is a made-up shop; the figures are illustrations, the real screens of Google may differ). Prefix cj-.
import {h, html, callout, nf, vnd} from '../film-kit.js';
import {wrap} from './core.js';
import {dwWin, dwTa, dwTaPane, dwTaSec, dwTaTag, dwSite, dwThanks, dwTable, dwCard, dwBtn, dwTag, dwNote, dwKv, dwSwRow, dwStats, dwField, mono, dic} from './dwin.js';
import {gwin, cbx, sel, toast} from './gtmv.js';
import {DA_SAMPLE} from '../film-universe.js';

export const deps = ['gtmv', 'dwin', 'atoms'];

const S = DA_SAMPLE, C = S.cv, CALL = {right: '24px', bottom: '22px'};
const out = (win, sc, tl, at = 6.4) => wrap([win, callout(sc.callout, tl, sc.callAt ?? at, CALL)]);
const cvn = n => n.toFixed(2).replace('.', ',');
const kind = k => dwTag(k, k === 'Chính' ? 'g' : '');
const gad = o => dwWin('gad', o);
const total = C.thanks.items.reduce((a, i) => a + i[1], 0);
// the sign for "copy" is not in the icons of the consoles
const cpi = () => html('<svg class="at-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>');
const copy = () => h('span', 'cj-cp', [cpi(), 'Sao chép']);
// a row of a choice of one (a radio button); the states look / pick / off come from the dialog of the types of trigger of gtmv.css
const op = (title, sub, on) => h('div', 'gm-ty cj-op' + (on ? ' pick' : ''), [h('i'), h('span', 0, [title, h('small', 0, sub)])]);
const ops = list => h('div', 'cj-ops', list);
// the cursor goes to a field, the field is outlined, and the outline goes away
const fx = (tl, f, go, off, click) => { tl.go(f, go, {px: .3, click}); tl.on(f, go + (click ? .25 : .1), 'cur'); tl.on(f, off, 'off'); };
const press = (tl, b, t) => { tl.go(b, t, {click: true}); tl.on(b, t + .25, 'press'); };

/* ---------- the situation: the actions of the account, and three numbers for the same week that do not match ---------- */
export function cjSit(sc, tl) {
  const rows = C.acts.map(([n, s, , st, v]) => [n, s, dwTag(st, st === 'Đang ghi nhận' ? 'g' : 'o'), cvn(v)]);
  const t = dwTable([{t: 'Hành động chuyển đổi'}, {t: 'Nguồn', w: '66px'}, {t: 'Trạng thái', w: '150px'}, {t: 'Tất cả chuyển đổi', r: 1, w: '104px'}], rows, tl, {t0: .4, step: .15});
  const [a, g, b] = C.srcs, week = 'Tuần ' + S.week;
  const st = dwStats([{l: 'Google Ads · Mua hàng', v: String(a[1]), s: week}, {l: 'GA4 · Mua hàng', v: String(g[1]), s: week}, {l: b[0], v: String(b[1]), s: week}], tl, 2.3, .35);
  const ask = tl.at(h('div', 'gm-sticky', [h('b', 0, 'Ghi chú của chủ shop (mẫu)'), C.ask.map(q => h('span', 0, q))]), 5.4);
  tl.go(t.rows[0], 1.6, {px: .3}); tl.on(t.rows[0], 1.7, 'cur'); tl.on(t.rows[0], 2.6, 'off');
  tl.go(st.tiles[0], 3.2, {px: .3}); tl.on(st.tiles[0], 3.3, 'sel'); tl.on(st.tiles[0], 4, 'off');
  tl.go(st.tiles[1], 4.1, {px: .3}); tl.on(st.tiles[1], 4.2, 'sel'); tl.on(st.tiles[1], 4.8, 'off');
  tl.go(st.tiles[2], 4.9, {px: .3}); tl.on(st.tiles[2], 5, 'sel');
  return out(gad({active: 'Hành động chuyển đổi', title: 'Hành động chuyển đổi', sub: 'Nhà Thơm (mẫu) · ' + S.week, body: [t, st, ask]}), sc, tl, 6.2);
}

/* ---------- the actions: primary ones teach the ads and fill "Chuyển đổi", secondary ones are only for watching ---------- */
export function cjActs(sc, tl) {
  const rows = C.acts.map(([n, s, k, , v]) => [n, s, kind(k), cvn(v)]);
  const t = dwTable([{t: 'Hành động chuyển đổi'}, {t: 'Nguồn', w: '66px'}, {t: 'Dùng để tối ưu', w: '92px'}, {t: 'Tất cả chuyển đổi', r: 1, w: '104px'}], rows, tl, {t0: .4, step: .15});
  const st = dwStats([{l: 'Chuyển đổi', v: cvn(C.kpi.primary), s: 'Chỉ hành động chính'}, {l: 'Tất cả chuyển đổi', v: cvn(C.kpi.all), s: 'Cả chính và phụ'}], tl, 4.6, .4);
  [0, 1, 2].forEach((i, k) => { tl.go(t.rows[i], 1.5 + k * .6, {px: .3}); tl.on(t.rows[i], 1.6 + k * .6, 'cur'); tl.on(t.rows[i], 5.1, 'off'); });
  [3, 4].forEach((i, k) => { tl.go(t.rows[i], 3.5 + k * .5, {px: .3}); tl.on(t.rows[i], 3.6 + k * .5, 'warn'); tl.on(t.rows[i], 5.1, 'off'); });
  tl.go(st.tiles[0], 5.3, {px: .3}); tl.on(st.tiles[0], 5.4, 'sel'); tl.on(st.tiles[0], 6.1, 'off');
  tl.go(st.tiles[1], 6.2, {px: .3}); tl.on(st.tiles[1], 6.3, 'sel');
  return out(gad({active: 'Hành động chuyển đổi', title: 'Hành động chuyển đổi', sub: 'Nhà Thơm (mẫu) · ' + S.week, tools: dwBtn('Hành động mới', 'p', 'plus'), body: [t, st]}), sc, tl, 6.6);
}

/* ---------- a new action: choose the goal that fits, then name it ---------- */
export function cjNew(sc, tl) {
  const list = C.goals.map(([a, b]) => op(a, b, false)), name = dwField('', 'f'), next = dwBtn('Tiếp tục', 'p');
  tl.go(list[3], 1.4, {px: .3}); tl.on(list[3], 1.5, 'look'); tl.on(list[3], 2.2, 'off');
  tl.go(list[0], 2.6, {px: .3, click: true}); tl.on(list[0], 2.85, 'pick');
  tl.type(name, C.newName, 4, 1.3); fx(tl, name, 3.8, 5.5);
  press(tl, next, 6);
  const body = [dwCard('Bạn muốn đo hành động nào?', ops(list)), dwCard('Đặt tên', dwKv('Tên hành động', name)), h('div', 'gm-act', [dwBtn('Hủy'), next])];
  return out(gad({url: 'ads.google.com/aw/conversions/new', active: 'Hành động chuyển đổi', title: 'Hành động chuyển đổi mới', sub: 'Chọn mục tiêu', body}), sc, tl, 6.9);
}

/* ---------- the tag settings: use Tag Manager, and copy the id and the label into it ---------- */
export function cjSetup(sc, tl) {
  const gt = op('Dùng Google Tag Manager', 'Hợp khi website đã có container.', false), own = op('Tự thêm mã vào trang', 'Cần người sửa mã trang cảm ơn.', false);
  const c1 = copy(), c2 = copy();
  const k1 = dwKv('Mã chuyển đổi', [mono(C.setup.aw), dwTag('mẫu'), h('span', 'dw-fl'), c1]), k2 = dwKv('Nhãn chuyển đổi', [mono(C.setup.label), dwTag('mẫu'), h('span', 'dw-fl'), c2]);
  const fill = tl.at(dwCard('Điền vào Tag Manager', [k1, k2]), 2.7);
  const t1 = toast('Đã sao chép mã chuyển đổi', tl, 4.5), t2 = toast('Đã sao chép nhãn chuyển đổi', tl, 6.6);
  tl.on(t1, 5.9, 'off');
  tl.go(gt, 1.6, {px: .3, click: true}); tl.on(gt, 1.85, 'pick');
  tl.on(k1, 3.6, 'cur'); tl.on(k1, 5.4, 'off'); press(tl, c1, 4.2);
  tl.on(k2, 5.7, 'cur'); press(tl, c2, 6.2);
  const body = [dwCard('Cách cài thẻ', ops([gt, own])), fill, t1, t2];
  return out(gad({url: 'ads.google.com/aw/conversions/new/tag', active: 'Hành động chuyển đổi', title: 'Thiết lập thẻ', sub: C.newName, body}), sc, tl, 7.6);
}

/* ---------- the tag in Tag Manager: id, label, value, order number and the trigger of the thank-you page ---------- */
export function cjTag(sc, tl) {
  const T = C.tag, aw = dwField('', 'f'), lb = dwField('', 'f'), save = dwBtn('Lưu', 'p');
  const pick = () => dwField('Chọn biến…', 'f'), val = pick(), cur = pick(), tid = pick(), trg = dwField('Chọn trình kích hoạt…', 'f');
  tl.type(aw, C.setup.aw, 1.2, .8); fx(tl, aw, 1, 2.2);
  tl.type(lb, C.setup.label, 2.5, .8); fx(tl, lb, 2.3, 3.4);
  [[val, T.value, 3.5], [cur, T.currency, 4.2], [tid, T.tid, 4.9], [trg, T.trigger, 5.6]].forEach(([f, text, t]) => {
    tl.swap(f, [{t: -1, text: f.textContent}, {t: t + .22, text}]); fx(tl, f, t, t + .7, true);
  });
  press(tl, save, 6.6);
  const body = [dwCard('Cấu hình thẻ', [dwKv('Tên thẻ', dwField(T.name)), dwKv('Loại thẻ', dwField(T.type)), dwKv('Mã chuyển đổi', aw), dwKv('Nhãn chuyển đổi', lb),
    dwKv('Giá trị chuyển đổi', sel(val)), dwKv('Mã tiền tệ', sel(cur)), dwKv('Mã giao dịch', sel(tid))]),
  dwCard('Kích hoạt', dwKv('Trình kích hoạt', sel(trg))), h('div', 'gm-act', [dwBtn('Hủy'), save]), toast('Đã lưu thẻ ' + T.name, tl, 7)];
  return out(gwin({active: 'Thẻ', title: T.name, sub: S.tm.ws, body}), sc, tl, 7.6);
}

/* ---------- the thank-you page of an order, seen by a customer: the order number, the status and the address of the page ---------- */
export function cjThanks(sc, tl) {
  const T = C.thanks, row = (label, val, cls) => h('div', 'cj-ro ' + (cls || ''), [h('em', 0, label), val]);
  const id = row('Mã đơn', h('b', 0, T.order)), stt = row('Trạng thái', h('span', 'cj-st', [dic('ok'), T.status]));
  const lines = row('Sản phẩm', h('span', 'cj-lines', T.items.map(([n, p]) => h('span', 'cj-l', [h('span', 0, n), h('b', 0, vnd(p))]))));
  const sum = row('Tổng cộng', h('b', 0, [vnd(total), ' ', h('small', 0, '(giá mẫu)')]), 'cj-tt');
  const card = tl.at(h('div', 'cj-od', [id, stt, lines, sum]), .5);
  const url = tl.at(h('p', 'cj-url', ['Địa chỉ trang: ', mono(T.path)]), 4.6);
  tl.go(id, 1.6, {px: .4}); tl.on(id, 1.7, 'cur'); tl.on(id, 2.6, 'off');
  tl.go(stt, 2.8, {px: .4}); tl.on(stt, 2.9, 'cur'); tl.on(stt, 3.8, 'off');
  tl.go(lines, 4, {px: .4}); tl.on(lines, 4.1, 'cur'); tl.on(lines, 4.8, 'off');
  tl.go(url, 5, {px: .6}); tl.on(url, 5.1, 'cur');
  const win = dwSite(T.url, dwThanks(T.title, 'Nhà Thơm (mẫu) đã nhận đơn của bạn và sẽ giao trong 1–2 ngày làm việc.', [card, url]), {cart: 0});
  return out(win, sc, tl, 6.5);
}

/* ---------- Tag Assistant on the thank-you page: both tags ran on purchase, and the tag of Ads sent the order number ---------- */
export function cjFired(sc, tl) {
  const P = C.prev, T = C.thanks;
  const ga = dwTaTag(P.fired[0][0], 'Kích hoạt bởi ' + P.fired[0][1], 'Thành công', 'g'), ads = dwTaTag(P.fired[1][0], 'Kích hoạt bởi ' + P.fired[1][1], 'Thành công', 'g');
  const sent = [['Giá trị chuyển đổi', String(total)], ['Mã tiền tệ', 'VND'], ['Mã giao dịch', T.order]].map(([a, b]) => h('span', 0, [h('em', 0, a), mono(b)]));
  const tv = tl.at(h('div', 'cj-tv', sent), 3.1), no = dwTaTag(P.not[0], 'Không có sự kiện add_to_cart ở bước này', 'Chưa kích hoạt');
  const body = [tl.at(dwTaSec('Thẻ đã kích hoạt', 2), .9), tl.at(ga, 1.1), tl.at(ads, 1.3), tv, tl.at(dwTaSec('Thẻ chưa kích hoạt', 1), 4.1), tl.at(no, 4.3)];
  const pane = dwTaPane({msgs: P.msgs, cur: 2, body});
  pane.msgs.forEach((m, i) => tl.at(m, .3 + i * .3));
  tl.go(ads, 2.6, {px: .3, click: true}); tl.on(ads, 2.85, 'cur');
  tl.go(sent[2], 3.9, {px: .55}); tl.on(sent[2], 4, 'cur');
  tl.go(no, 5.3, {px: .3}); tl.on(no, 5.4, 'warn'); tl.on(ads, 5.2, 'off');
  return out(dwTa({id: S.gtm, state: 'Đã kết nối', url: 'tagassistant.google.com/#/?source=TAG_MANAGER&id=' + S.gtm, body: pane}), sc, tl, 6.4);
}

/* ---------- the way of counting: every purchase counts, and the order number stops a reload from counting twice ---------- */
export function cjCount(sc, tl) {
  const [each, once] = C.count, a = op(each[0], each[1], false), b = op(once[0], once[1], true), save = dwBtn('Lưu', 'p');
  const col = dwSwRow('Vào cột Chuyển đổi', true), nt = tl.at(dwNote('Mã giao dịch giúp tránh đếm đôi khi khách tải lại trang cảm ơn.', 'b'), 4.4);
  tl.go(b, 1.4, {px: .3});
  tl.go(a, 2.9, {px: .3, click: true}); tl.on(a, 3.15, 'pick'); tl.on(b, 3.15, 'off');
  tl.go(col, 5.1, {px: .4}); tl.on(col, 5.2, 'cur'); tl.on(col, 6, 'off');
  press(tl, save, 6.3);
  const body = [dwCard('Số lượt đếm', ops([a, b])), nt, dwCard('Cột báo cáo', col), h('div', 'gm-act', [dwBtn('Hủy'), save]), toast('Đã lưu cài đặt', tl, 6.8)];
  return out(gad({url: 'ads.google.com/aw/conversions/settings', active: 'Hành động chuyển đổi', title: C.acts[0][0], sub: 'Cài đặt hành động chuyển đổi', body}), sc, tl, 7.2);
}

/* ---------- the value of a lead: one amount for every lead, written by the shop, with the source of the number ---------- */
export function cjValue(sc, tl) {
  const V = C.value, subs = ['Cần thẻ gửi giá trị theo từng lượt.', 'Shop tự ước lượng một khách để lại liên hệ.', 'Chỉ đếm số lượt, không tính tiền.'];
  const list = V.modes.map((m, i) => op(m, subs[i], i === 2)), amt = dwField('', 'f'), save = dwBtn('Lưu', 'p');
  const kv = dwKv('Nguồn con số', dwField(V.note));
  const detail = tl.at(dwCard('Giá trị ước lượng (mẫu)', [dwKv('Giá trị', amt), dwKv('Đơn vị tiền tệ', dwField(V.cur)), kv]), 2.5);
  const st = dwStats([{l: 'Chuyển đổi', v: cvn(V.rows[1][1]), s: V.name}, {l: 'Giá trị chuyển đổi', v: vnd(V.rows[1][2]), s: V.rows[1][1] + ' × ' + vnd(V.amount) + ' (mẫu)'}], tl, 6.9, .35);
  tl.go(list[1], 1.4, {px: .3, click: true}); tl.on(list[1], 1.65, 'pick'); tl.on(list[2], 1.65, 'off');
  tl.type(amt, nf(V.amount), 3.4, .8); fx(tl, amt, 3.2, 4.2);
  tl.go(kv, 4.5, {px: .4}); tl.on(kv, 4.6, 'cur'); tl.on(kv, 5.4, 'off');
  press(tl, save, 5.7);
  const body = [dwCard('Giá trị', ops(list)), detail, st, h('div', 'gm-act', [dwBtn('Hủy'), save]), toast('Đã lưu giá trị', tl, 6.2)];
  return out(gad({url: 'ads.google.com/aw/conversions/settings', active: 'Hành động chuyển đổi', title: V.name, sub: 'Cài đặt hành động chuyển đổi', body}), sc, tl, 7.8);
}

/* ---------- importing from GA4: only the key events of the property can be chosen ---------- */
export function cjImport(sc, tl) {
  const I = C.imp, boxes = I.list.map(n => cbx(false, n)), go = dwBtn('Nhập và tiếp tục', 'p');
  const link = dwCard('Thuộc tính đã liên kết', dwKv('Thuộc tính GA4', [I.link, dwTag('Đã liên kết', 'g')]));
  const t = dwTable([{t: 'Sự kiện'}, {t: 'Loại', w: '120px'}, {t: 'Trạng thái', w: '110px'}], I.list.map((n, i) => [boxes[i], 'Sự kiện chính', dwTag('Có thể nhập', 'g')]), tl, {t0: 1.3, step: .2});
  const nt = tl.at(dwNote('Chỉ sự kiện đã đánh dấu là sự kiện chính trong GA4 mới có trong danh sách.', 'b'), 4.1);
  boxes.forEach((b, i) => { tl.go(b, 2.2 + i * .9, {px: .2, click: true}); tl.on(b, 2.45 + i * .9, 'on'); tl.on(b, 2.45 + i * .9, 'cur'); tl.on(b, 4.6, 'off'); });
  press(tl, go, 5.4);
  const body = [link, dwCard('Chọn sự kiện để nhập', t, {cls: 'gm-flat'}), nt, h('div', 'gm-act', [dwBtn('Hủy'), go]), toast('Đã nhập ' + I.list.length + ' sự kiện từ GA4', tl, 5.9)];
  return out(gad({url: 'ads.google.com/aw/conversions/import/ga4', active: 'Hành động chuyển đổi', title: 'Nhập từ Google Analytics (GA4)', sub: I.link, body}), sc, tl, 6.8);
}

/* ---------- the same purchase from two sources: the second one is set to secondary so a purchase counts once ---------- */
export function cjDup(sc, tl) {
  const chips = C.dup.map(([, , k]) => kind(k)), bad = C.acts[0][4] + C.srcs[1][1];
  const t = dwTable([{t: 'Hành động chuyển đổi'}, {t: 'Nguồn', w: '150px'}, {t: 'Dùng để tối ưu', w: '92px'}], C.dup.map(([n, s], i) => [n, s, chips[i]]), tl, {t0: .4, step: .2});
  const st = dwStats([{l: 'Mua hàng được đếm', v: cvn(bad), s: 'Hai nguồn cùng là hành động chính'}, {l: C.acts[1][0], v: cvn(C.acts[1][4]), s: 'Một nguồn, đếm một lần'}], tl, 1.6, .3);
  const nt = tl.at(dwNote('Một lượt mua chỉ nên có một nguồn là hành động chính.', 'b'), 4.4);
  tl.go(t.rows[1], 2, {px: .3}); tl.on(t.rows[1], 2.1, 'warn');
  tl.go(chips[1], 3.4, {px: .5, click: true}); tl.swap(chips[1], [{t: -1, text: 'Chính'}, {t: 3.65, text: 'Phụ'}]); tl.on(chips[1], 3.65, 'sw'); tl.on(t.rows[1], 3.7, 'off');
  tl.swap(st.tiles[0].children[1], [{t: -1, text: cvn(bad)}, {t: 3.9, text: cvn(C.acts[0][4])}]);
  tl.swap(st.tiles[0].children[2], [{t: -1, text: 'Hai nguồn cùng là hành động chính'}, {t: 3.9, text: 'Chỉ Website là hành động chính'}]);
  return out(gad({active: 'Hành động chuyển đổi', title: 'Hành động chuyển đổi', sub: 'Nhà Thơm (mẫu) · ' + S.week, body: [t, st, nt]}), sc, tl, 6.2);
}

/* ---------- the same week by day: Google Ads counts the day of the click, the order book counts the day of the order ---------- */
export function cjGap(sc, tl) {
  const G2 = C.gap, [a, g, b] = C.srcs;
  const chart = vals => { const cols = vals.map((v, i) => h('div', 'cj-cl', [h('b', 0, String(v)), h('u', 0, null, {style: `--h:${v ? 18 + v * 34 : 3}px`}), h('em', 0, S.days[i])])); const n = h('div', 'cj-cc', cols); n.cols = cols; return n; };
  const ca = chart(G2.ads), cb = chart(G2.book);
  const st = dwStats([{l: 'Google Ads', v: String(a[1]), s: 'Theo ngày nhấp'}, {l: 'GA4', v: String(g[1]), s: 'Theo ngày ghi sự kiện'}, {l: b[0], v: String(b[1]), s: 'Theo ngày đặt'}], tl, .4, .3);
  const nt = tl.at(dwNote('Nhấp quảng cáo ' + G2.click + ', đặt hàng ' + G2.order + ': Google Ads thường ghi theo ngày nhấp, sổ đơn ghi theo ngày đặt.', 'b'), 5.2);
  tl.go(st.tiles[0], 1.6, {px: .3}); tl.on(st.tiles[0], 1.7, 'sel'); tl.on(st.tiles[0], 2.5, 'off');
  tl.go(ca.cols[3], 3, {px: .5, py: .5}); tl.on(ca.cols[3], 3.1, 'hi');
  tl.go(cb.cols[3], 4.2, {px: .5, py: .5}); tl.on(cb.cols[3], 4.3, 'hi');
  const body = [st, dwCard('Google Ads · theo ngày nhấp', ca, {small: a[1] + ' lượt'}), dwCard('Sổ đơn · theo ngày đặt', cb, {small: b[1] + ' đơn'}), nt];
  return out(gad({url: 'ads.google.com/aw/overview', open: 'Tổng quan', active: 'Tổng quan', title: 'So sánh theo ngày', sub: S.week, body}), sc, tl, 6.6);
}

export const mocks = {cjSit, cjActs, cjNew, cjSetup, cjTag, cjThanks, cjFired, cjCount, cjValue, cjImport, cjDup, cjGap};
