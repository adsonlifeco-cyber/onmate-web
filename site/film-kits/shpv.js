// Film kit "shpv": the screens of the Shopee video, re-created in code: the seller centre of the made-up shop "Nhà Thơm" (to-do board, chat queue, voucher, orders, pick-up, income, shop health) and the
// customer app on a phone (search, shop page, product page with the variant sheet, checkout, tracking) that the same shop is seen through. Orange skin of the library "mkwin". Sample data from
// MK_SAMPLE of film-universe.js (the identities are checked); they are drawings to explain the screens, the real Shopee may differ. Prefix sh-.
import {h, jar} from '../film-kit.js';
import {avatar} from './atoms.js';
import {mwApp, mwPhone, mwIc, shp, mwBtn, mwTag, mwCard, mwNote, mwItem, mwTabs, mwTable, mwStats, mwField, mwBar, mwTodo, mwCardP, mwSpTop, mwBuyBar, mwOut, mwPick, mwPress, mwToast, mwMsg, mwSide, mwLit, mwSideOut} from './mkwin.js';
import {MK_SAMPLE} from '../film-universe.js';

export const deps = ['mkwin', 'atoms'];

const M = MK_SAMPLE, ic = mwIc;
const S = M.sp, P = M.pdp, V = S.voucher, K = S.checkout;
const HUES = [34, 150, 265, 340];
const k = n => '₫' + Math.round(n / 1000) + 'k';
const app = o => mwApp('sp', {tab: 'Kênh Người Bán', ...o});

/* ---------- the situation: the board of the seller centre with three things lying in three places ---------- */
export function shSit(sc, tl) {
  const C = M.counts.orders;
  const todo = [['Chờ Xác Nhận', C.wait], ['Chờ Lấy Hàng', C.pack], ['Đã Xử Lý', C.sent], ['Đơn Hủy', C.back]].map(([l, n], i) => tl.at(h('div', 'sh-td', [h('b', 0, String(n)), h('small', 0, l)]), .5 + i * .2));
  const tips = S.tips.map(([i, t, s], j) => tl.at(h('div', 'sh-tp', [h('i', 0, [ic(i)]), h('span', 'mw-fl', [h('b', 0, t), h('small', 0, s)]), mwBtn('Xem', 'o')]), 1.5 + j * .45));
  tips.forEach((t, j) => mwPick(tl, t, 3 + j * .85, 3.8 + j * .85));
  const note = tl.at(mwNote('Ba việc này nằm ở ba màn hình khác nhau, nên rất dễ bị bỏ sót.', 'warn', 'warn'), 5.5);
  const w = app({url: 'banhang.shopee.vn/portal/home', title: 'Danh sách việc cần làm', sub: 'Những việc bạn sẽ phải làm', body: [mwCard(null, h('div', 'sh-tds', todo)), mwCard('Cần chú ý hôm nay', h('div', 'sh-tps', tips)), note]});
  return mwOut(w, sc, tl, 6.4);
}

/* ---------- the customer searches: the cover, the name, the price ---------- */
export function shSearch(sc, tl) {
  const q = M.search, top = mwSpTop('', {back: true, cart: 2});
  tl.type(top.v, q.query, .4, 1.3);
  const cards = q.rows.map((r, i) => tl.at(mwCardP('sp', {hue: HUES[i], name: r[0], now: r[1], was: r[2], rate: r[3], sold: r[4], mall: i === 0 ? 'Yêu thích' : '', ship: i < 2 ? 'Giao nhanh' : ''}), 2 + i * .3));
  const ftb = tl.at(h('div', 'mw-ftb', ['Liên quan', 'Mới nhất', 'Bán chạy', 'Giá'].map((t, i) => h('span', i === 0 ? 'on' : '', t))), 1.8);
  const ph = mwPhone('sp', [ftb, h('div', 'mw-gd', cards)], {top});
  mwPick(tl, cards[0], 4.4, 0, 'cur', .5);
  const side = mwSide([['image', 'Ảnh bìa', 'Thấy đúng món trong một giây'], ['tag', 'Tên sản phẩm', 'Nói đúng loại, dung tích và mùi'], ['wallet', 'Giá và số đã bán', 'Giá cũ gạch ngang, đánh giá sao']], tl, 2.2, 1);
  mwLit(side, 0, 4.4);
  return mwSideOut(ph, side, sc, tl, 6.4);
}

/* ---------- the shop page: numbers of the shop, a voucher to save, the shelves ---------- */
export function shShop(sc, tl) {
  const sh = S.shop, top = mwSpTop('Tìm trong Shop này', {back: true});
  top.v.classList.add('ph');
  const bn = tl.at(h('div', 'sh-bn', [h('i', 'mw-sa big', 'N'), h('div', 'sh-bi', [h('b', 0, 'nhathom_official'), h('small', 0, 'Đang hoạt động · tham gia ' + sh.joined)]), h('span', 'sh-fo', '+ Theo dõi')]), .4);
  const st = tl.at(h('div', 'sh-s4', [[sh.products, 'Sản phẩm'], [sh.rating + ' (' + sh.reviews + ')', 'Đánh giá'], [sh.reply + '%', 'Phản hồi chat'], [sh.follow, 'Theo dõi']].map(([a, b]) => h('div', 0, [h('b', 0, a), h('small', 0, b)]))), .8);
  const save = h('span', 'sh-vb', 'Lưu');
  tl.swap(save, [{t: 0, text: 'Lưu'}, {t: 3.7, text: 'Đã lưu'}]); tl.on(save, 3.7, 'on');
  const vc = tl.at(h('div', 'sh-vc', [ic('ticket'), h('div', 'sh-vl', [h('b', 0, 'Giảm ' + k(V.off)), h('small', 0, 'Đơn từ ' + k(V.min) + ' · HSD ' + V.to.slice(0, 5))]), save]), 1.3);
  const tabs = tl.at(h('div', 'mw-ftb', ['Cửa hàng', 'Sản phẩm', 'Danh mục'].map((t, i) => h('span', i === 0 ? 'on' : '', t))), 1.7);
  const chips = [];
  const shelves = M.shelves.map(([t, cs], i) => tl.at(h('div', 'sh-sf', [h('b', 0, t), h('div', 'sh-ch', cs.map(c => { const n = h('span', 0, c); chips.push(n); return n; }))]), 2 + i * .3));
  const ph = mwPhone('sp', [bn, st, vc, tabs, h('div', 'sh-sv', shelves)], {top});
  tl.go(save, 3.2, {click: true, px: .5}); tl.go(chips[0], 5, {click: true}); tl.on(chips[0], 5.1, 'on');
  const side = mwSide([['store', 'Trang của shop', 'Số theo dõi, đánh giá, tỉ lệ phản hồi'], ['ticket', 'Voucher của shop', 'Khách lưu trước khi chọn hàng'], ['list', 'Danh mục', 'Xếp theo nhu cầu, dịp, khoảng giá']], tl, 1.8, 1);
  mwLit(side, 1, 3.2, 4.4); mwLit(side, 2, 5);
  return mwSideOut(ph, side, sc, tl, 6.4);
}

/* ---------- the product page: the price of a range, the sheet of variants, the one that is out ---------- */
export function shPdp(sc, tl) {
  const hero = h('div', 'mw-hero sh-hero', [jar(34)]);
  const bar = [ic('back'), h('span', 'mw-fl'), ic('cart'), ic('dots')];
  const price = h('b', 0, '');
  tl.swap(price, [{t: 0, text: shp(P.variants[0][1]) + ' - ' + shp(P.variants[1][1])}, {t: 4.1, text: shp(P.price)}]);
  const was = tl.at(h('s', 0, shp(P.was)), 4.1), off = tl.at(h('em', 0, '-' + P.off + '%'), 4.1);
  const info = h('div', 'sh-pi', [h('div', 'mw-pr sh-pp', [price, was, off]), h('div', 'sh-nm', [h('span', 'mw-ml sh-yt', 'Yêu thích'), P.name]),
    h('div', 'sh-rt', [h('span', 0, [ic('star'), P.rating]), h('span', 0, P.reviews + ' Đánh giá'), h('span', 0, P.sold + ' Đã bán')]),
    h('div', 'sh-rw', [ic('truck'), h('span', 0, P.ship)]), h('div', 'sh-rw', [ic('ticket'), h('span', 0, 'Voucher của shop giảm ' + k(V.off))])]);
  const buy = h('span', 'mw-bbi p', 'Mua ngay');
  const bar2 = mwBuyBar([['chat', 'Chat', 'i'], ['cart', 'Thêm vào giỏ', 'o']]);
  bar2.append(buy);
  const ph = mwPhone('sp', [hero, h('div', 'sh-hb', bar), info], {bar: bar2});
  // the sheet of variants over the page
  const chips = P.variants.map(([v, p, st]) => h('span', 'sh-vr' + (st ? '' : ' dis'), [v, st ? null : h('small', 0, 'Hết hàng')]));
  const sp2 = h('b', 0, ''); tl.swap(sp2, [{t: 0, text: shp(P.variants[0][1]) + ' - ' + shp(P.variants[1][1])}, {t: 4.1, text: shp(P.price)}]);
  const stock = h('small', 0, ''); tl.swap(stock, [{t: 0, text: 'Chọn phân loại hàng'}, {t: 4.1, text: 'Kho: ' + P.variants[1][2]}]);
  const go = h('span', 'sh-go', 'Mua ngay');
  const sheet = tl.at(h('div', 'sh-sheet', [h('div', 'sh-sh1', [h('i', 'mw-hero sh-sp', [jar(34)]), h('div', 0, [sp2, stock])]), h('b', 'sh-sl', 'Phân loại'), h('div', 'sh-vs', chips), h('div', 'sh-qt', [h('b', 0, 'Số lượng'), h('span', 0, '− 1 +')]), go]), 2.7);
  const scrim = tl.at(h('div', 'sh-scrim'), 2.6);
  ph.app.append(scrim, sheet);
  tl.go(buy, 1.9, {click: true}); tl.on(buy, 2.1, 'press');
  tl.go(chips[1], 3.7, {click: true}); tl.on(chips[1], 3.85, 'on');
  tl.go(go, 5.5, {click: true}); tl.on(go, 5.7, 'press');
  const side = mwSide([['list', 'Phân loại', 'Mỗi mẫu một giá, một ảnh, một tồn kho'], ['star', 'Đánh giá và đã bán', 'Khách đọc trước khi quyết định'], ['warn', 'Mẫu đã hết', 'Báo rõ, không để khách đặt rồi hủy']], tl, 2.8, 1);
  mwLit(side, 0, 3.7, 5); mwLit(side, 2, 5.1);
  return mwSideOut(ph, side, sc, tl, 6.5);
}

/* ---------- the chat queue: six conversations, one with nobody to answer ---------- */
export function shChat(sc, tl) {
  const C = M.chat, HUE = [210, 24, 330, 150, 265, 34];
  const rows = C.rows.map(([n, ago, text, who], i) => {
    const mine = who ? h('span', 'sh-ow', [mwTag(who, 'k')]) : h('span', 'sh-ow', [mwTag('Chưa nhận', 'r'), tl.at(mwTag('Mai', 'k'), 3.9)]);
    if (!who) tl.on(mine.firstChild, 3.9, 'gone');
    return tl.at(h('div', 'sh-cl', [avatar(n, HUE[i], 26), h('div', 'sh-cm', [h('b', 0, [n, h('small', 0, ago)]), h('span', 0, text)]), mine]), .4 + i * .2);
  });
  const list = h('div', 'sh-cs', [mwTabs(C.tabs, 0), rows]);
  const who = C.rows[2], claim = mwBtn('Nhận tin này', 'p'), reply = h('span', 'mw-v', '');
  tl.type(reply, 'Dạ chị Hoa, nến trắng 200g đang hết, shop báo chị khi có hàng lại nhé.', 4.3, 1.4); tl.on(reply, 6, 'gone');
  const send = mwBtn('Gửi', 'p');
  const thread = tl.at(h('div', 'sh-th', [h('div', 'sh-tt', [avatar(who[0], 330, 24), h('b', 0, who[0]), h('span', 'mw-fl'), claim]),
    h('div', 'sh-tb', [mwMsg(who[2], false, tl, 2.5), mwMsg('Dạ chị Hoa, nến trắng 200g đang hết, shop báo chị khi có hàng lại nhé.', true, tl, 6)]), h('div', 'sh-cp', [h('div', 'mw-in', [reply]), send])]), 2.2);
  mwPick(tl, rows[2], 2, 3.2, 'cur', .4);
  mwPress(tl, claim, 3.4);
  tl.go(send, 5.7, {click: true}); tl.on(send, 5.9, 'press');
  const w = app({url: 'banhang.shopee.vn/portal/webchat', title: 'Tin nhắn', sub: 'Chat với khách', active: 'Chăm Sóc Khách Hàng', body: h('div', 'sh-g2', [list, thread])});
  return mwOut(w, sc, tl, 6.5);
}

/* ---------- the voucher of the shop: the form on the left, what the customer sees on the right ---------- */
export function shVoucher(sc, tl) {
  const f1 = mwField('Tên voucher', {req: true, hint: 'Khách không nhìn thấy tên này'}), f2 = mwField('Mã voucher', {req: true, hint: 'NHAT + tối đa 5 ký tự'});
  f2.box.insertBefore(h('b', 'sh-pf', 'NHAT'), f2.v);
  const f3 = mwField('Thời gian sử dụng', {value: V.from + '  →  ' + V.to}), f4 = mwField('Giảm', {sel: true, value: 'Theo số tiền'});
  const f5 = mwField('Số tiền giảm', {req: true}), f6 = mwField('Đơn tối thiểu', {req: true}), f7 = mwField('Lượt dùng tối đa', {value: String(V.qty)});
  tl.type(f1.v, V.name, .7, 1.2); tl.type(f2.v, V.code.slice(4), 2.1, .6); tl.type(f5.v, '₫' + (V.off / 1000) + '.000', 3.1, .5); tl.type(f6.v, '₫' + (V.min / 1000) + '.000', 3.8, .5);
  [[f1, .6, 2], [f2, 2, 2.8], [f5, 3, 3.7], [f6, 3.7, 4.4]].forEach(([f, a, b]) => mwPick(tl, f.box, a, b, 'cur', .2));
  const form = mwCard('Thông tin cơ bản', h('div', 'sh-fg', [f1, f2, f3, f4, f5, f6, f7]), {cls: 'grow'});
  const tk = tl.at(h('div', 'sh-vc big', [ic('ticket'), h('div', 'sh-vl', [h('b', 0, 'Giảm ' + k(V.off)), h('small', 0, 'Đơn từ ' + k(V.min) + ' · HSD ' + V.to.slice(0, 5)), h('small', 0, 'Mã: ' + V.code)]), h('span', 'sh-vb', 'Lưu')]), 4.4);
  const side = h('div', 'mw-col', [mwCard('Khách sẽ thấy', tk, {sub: 'trên trang shop và khi thanh toán'}),
    tl.at(mwCard('Combo khuyến mãi', h('div', 'sh-cb', [mwItem(34, 'Nến nắp gỗ 200g', 'Mua 2 sản phẩm bất kỳ của shop', 28), mwTag(S.combo.name, 'k')]), {sub: S.combo.note}), 5), tl.at(mwCard('Flash Sale', h('small', 'sh-mu', 'Chọn khung giờ và sản phẩm tham gia'), {}), 5.4)]);
  const ok = mwBtn('Xác nhận', 'p');
  mwPress(tl, ok, 5.9);
  const w = app({url: 'banhang.shopee.vn/portal/marketing/vouchers/new', title: 'Tạo voucher toàn shop', sub: 'Kênh Marketing', active: 'Kênh Marketing', tools: h('span', 'sh-bt', [mwBtn('Hủy'), ok]), body: h('div', 'sh-g2 v', [form, side])});
  const toast = mwToast('Đã tạo voucher ' + V.code, tl, 6.3);
  w.bd.append(toast);
  return mwOut(w, sc, tl, 6.5);
}

/* ---------- checkout: the voucher is applied and the total changes ---------- */
export function shCheckout(sc, tl) {
  const top = h('div', 'sh-ck', [ic('back'), h('b', 0, 'Thanh toán')]);
  const addr = tl.at(h('div', 'sh-ad', [ic('pin'), h('div', 0, [h('b', 0, K.buyer + ' · (+84) ••• ••• 412'), h('small', 0, K.addr)])]), .4);
  const line = tl.at(h('div', 'sh-ln', [h('i', 'mw-hero sh-sp', [jar(34)]), h('div', 'mw-fl', [h('span', 0, P.name), h('small', 0, 'Phân loại: Gỗ, 200g'), h('div', 'sh-lp', [h('s', 0, shp(P.was)), h('b', 0, shp(P.price)), h('span', 0, 'x1')])])]), .8);
  const code = h('span', 0, ''); tl.swap(code, [{t: 0, text: 'Chọn hoặc nhập mã'}, {t: 3.3, text: V.code + ' · −' + shp(V.off)}]); tl.on(code, 3.3, 'on');
  const vrow = tl.at(h('div', 'sh-rw2', [ic('ticket'), h('b', 0, 'Voucher của Shop'), h('span', 'mw-fl'), code, ic('right')]), 1.3);
  const ship = tl.at(h('div', 'sh-rw2', [ic('truck'), h('b', 0, 'Giao Hàng Nhanh'), h('span', 'mw-fl'), h('span', 0, shp(K.ship))]), 1.6);
  const pay = tl.at(h('div', 'sh-rw2', [ic('wallet'), h('b', 0, 'Thanh toán khi nhận hàng')]), 1.9);
  const sum = tl.at(h('div', 'sh-sm', [h('div', 0, [h('span', 0, 'Tổng tiền hàng'), h('span', 0, shp(P.price))]), h('div', 0, [h('span', 0, 'Phí vận chuyển'), h('span', 0, shp(K.ship))]), tl.at(h('div', 'sh-df', [h('span', 0, 'Giảm giá voucher'), h('span', 0, '−' + shp(V.off))]), 3.4)]), 2.2);
  const tot = h('b', 0, ''); tl.swap(tot, [{t: 0, text: shp(P.price + K.ship)}, {t: 3.4, text: shp(K.total)}]);
  const buy = h('span', 'mw-bbi p', 'Đặt hàng');
  const bar = h('div', 'mw-bb sh-tb2', [h('div', 'sh-tt2', [h('small', 0, 'Tổng thanh toán'), tot]), buy]);
  const ph = mwPhone('sp', [addr, line, vrow, ship, pay, sum], {top, bar});
  tl.go(vrow, 2.6, {click: true, px: .6}); tl.on(vrow, 2.7, 'cur'); tl.on(vrow, 4, 'off');
  tl.go(buy, 5.4, {click: true}); tl.on(buy, 5.6, 'press');
  const side = mwSide([['ticket', 'Voucher của shop', 'Áp ngay ở bước thanh toán'], ['truck', 'Phí vận chuyển', 'Hiện rõ trước khi khách bấm đặt'], ['wallet', 'Tổng thanh toán', 'Con số duy nhất khách phải trả']], tl, 2.4, 1);
  mwLit(side, 0, 3.3, 4.4); mwLit(side, 2, 4.6);
  return mwSideOut(ph, side, sc, tl, 6.4);
}

/* ---------- orders: who handles which one, the one short of stock stands out ---------- */
export function shOrders(sc, tl) {
  const C = M.counts.orders, TONE = {warn: 'o', bad: 'r', ok: 'g', info: 'b'};
  const tabs = mwTabs([['Tất cả', C.all], ['Chờ xác nhận', C.wait], ['Chờ lấy hàng', C.pack], ['Đang giao', C.sent], ['Đơn hủy', C.back]], 0);
  const rows = M.orders.map(([no, item, q, p, st, who, tone], i) => [h('span', 0, [h('b', 0, no), h('small', 0, S.buyers[no][1])]), mwItem(HUES[[0, 0, 3, 1][i]], item, 'x' + q), shp(q * p), mwTag(st, TONE[tone]), who]);
  const t = mwTable([{h: 'Đơn hàng', w: '70px'}, {h: 'Sản phẩm', w: '1.3fr'}, {h: 'Tổng tiền', w: '74px'}, {h: 'Trạng thái', w: '1.2fr'}, {h: 'Phụ trách', w: '52px'}], rows, {tl, t0: .6, step: .25});
  mwPick(tl, t.rows[0], 2.4, 3.4, 'cur', .5); mwPick(tl, t.rows[1], 3.6, 0, 'cur', .5);
  const note = tl.at(mwNote('Đơn thiếu hàng cần nhắn khách trong ngày: đổi mẫu hoặc hủy theo đúng quy định.', 'warn', 'warn'), 5);
  const w = app({url: 'banhang.shopee.vn/portal/sale/order', title: 'Đơn hàng', sub: 'Tất cả đơn của shop', active: 'Quản Lý Đơn Hàng', body: [tabs, t, note]});
  return mwOut(w, sc, tl, 6.4);
}

/* ---------- pick-up: the dialog "prepare the goods", then the waybill ---------- */
export function shShip(sc, tl) {
  const o = M.orders[0], rad = ['Đơn vị vận chuyển đến lấy hàng', 'Tôi tự mang hàng đến bưu cục'].map((t, i) => h('div', 'sh-rd',[h('i'), h('span', 0, [h('b', 0, t), i === 0 ? h('small', 0, S.ship.pick + ' · lấy ' + S.ship.by) : null])]));
  tl.on(rad[0], 2.2, 'on');
  const go = mwBtn('Xác nhận', 'p');
  const dlg = tl.at(h('div', 'sh-md', [h('div', 'sh-mh', [h('b', 0, 'Chuẩn bị hàng · ' + o[0]), h('small', 0, o[2] + ' sản phẩm · ' + shp(o[2] * o[3]))]), mwItem(34, o[1], 'x' + o[2], 30), h('b', 'sh-sl', 'Phương thức giao hàng'), rad, h('div', 'sh-mf', [mwBtn('Hủy'), go])]), .5);
  const wb = tl.at(h('div', 'sh-wb', [h('div', 'sh-wh', [h('b', 0, 'Phiếu gửi hàng'), h('span', 0, S.ship.carrier)]), h('div', 'sh-bc', null), h('code', 0, S.ship.code),
    h('div', 'sh-wr', [h('span', 0, 'Người nhận'), h('b', 0, K.buyer + ' · (+84) ••• ••• 412')]), h('div', 'sh-wr', [h('span', 0, 'Đơn hàng'), h('b', 0, o[0] + ' · ' + o[2] + ' sản phẩm')]), mwBtn('In phiếu gửi hàng', 'o', 'print')]), 4.2);
  const tabs = mwTabs([['Tất cả', M.counts.orders.all], ['Chờ lấy hàng', M.counts.orders.pack]], 1);
  const behind = mwTable([{h: 'Đơn hàng', w: '70px'}, {h: 'Sản phẩm', w: '1.3fr'}, {h: 'Trạng thái', w: '1.2fr'}], M.orders.slice(0, 3).map(r => [r[0], r[1], mwTag(r[4], 'o')]));
  const w = app({url: 'banhang.shopee.vn/portal/sale/order/' + o[0].slice(1), title: 'Đơn hàng', active: 'Quản Lý Đơn Hàng', body: [tabs, behind]});
  const shade = tl.at(h('div', 'sh-shade'), .4);
  w.bd.append(shade, dlg, wb);
  mwPick(tl, rad[0], 1.9, 0, 'cur', .4);
  tl.go(go, 3.3, {click: true}); tl.on(go, 3.5, 'press'); tl.on(dlg, 4, 'gone');
  const pr = wb.querySelector('.mw-bt'); tl.go(pr, 5.4, {click: true}); tl.on(pr, 5.6, 'press');
  w.bd.append(mwToast('Đã tạo phiếu gửi hàng', tl, 5.8));
  return mwOut(w, sc, tl, 6.5);
}

/* ---------- tracking: the customer follows the parcel ---------- */
export function shTrack(sc, tl) {
  const top = h('div', 'sh-ck', [ic('back'), h('b', 0, 'Thông tin vận chuyển')]);
  const head = tl.at(h('div', 'sh-tkh', [ic('truck'), h('div', 0, [h('b', 0, S.ship.carrier), h('small', 0, 'Mã vận đơn: ' + S.ship.code)])]), .4);
  const ev = S.track.map(([t, d], i) => tl.at(h('div', 'sh-ev' + (i === 0 ? ' now' : ''), [h('i'), h('div', 0, [h('b', 0, t), h('small', 0, d)])]), .9 + i * .35));
  const addr = tl.at(h('div', 'sh-ad', [ic('pin'), h('div', 0, [h('b', 0, K.buyer + ' · (+84) ••• ••• 412'), h('small', 0, K.addr)])]), 3);
  const ph = mwPhone('sp', [head, h('div', 'sh-evs', ev), addr], {top});
  mwPick(tl, ev[0], 3.8, 5, 'cur', .5);
  const side = mwSide([['truck', 'Mã vận đơn', 'Cả khách và shop tra cùng một mã'], ['pin', 'Mốc mới nhất', 'Nằm trên cùng, có giờ rõ ràng'], ['bell', 'Báo khách', 'Mỗi mốc đổi, khách nhận thông báo']], tl, 1.4, 1);
  mwLit(side, 1, 3.8, 5);
  return mwSideOut(ph, side, sc, tl, 6.4);
}

/* ---------- income: from the displayed revenue to the money received ---------- */
export function shMoney(sc, tl) {
  const Q = M.payout, vn = x => Math.round(x * 1e6);
  const st = tl.at(mwStats([['Doanh thu hiển thị', shp(vn(Q.gross))], ['Phí và khoản trừ', '−' + shp(vn(Q.gross - Q.net))], ['Tiền thực nhận', shp(vn(Q.net)), 'g', Q.share + '% doanh thu']]), .4);
  const rows = Q.steps.map(([n, x]) => [n, h('span', 'sh-bw', [mwBar(x / Q.gross * 100, 'y'), h('em', 0, Math.round(x / Q.gross * 100) + '%')]), '−' + shp(vn(x))]);
  const t = mwTable([{h: 'Khoản trừ', w: '1.4fr'}, {h: 'Tỉ lệ trên doanh thu', w: '1.2fr'}, {h: 'Số tiền', w: '90px', r: 1}], rows, {tl, t0: 1, step: .4});
  t.rows.forEach((r, i) => mwPick(tl, r, 2.9 + i * .5, 3.4 + i * .5, 'cur', .5));
  const own = tl.at(mwCard('Đối soát của shop', h('div', 'sh-os', [h('div', 0, [h('span', 0, 'Tiền thực nhận'), h('b', 0, shp(vn(Q.net)))]), h('div', 0, [h('span', 0, 'Giá vốn, đóng gói'), h('b', 0, '−' + shp(vn(Q.cost)))]), h('div', 'sum', [h('span', 0, 'Còn lại'), h('b', 0, shp(vn(Q.left)))])]), {sub: 'Tính trong bảng của shop, ngoài Kênh Người Bán'}), 5);
  const w = app({url: 'banhang.shopee.vn/portal/finance/income', title: 'Thu nhập của tôi', sub: 'Tháng này (số mẫu)', active: 'Tài Chính', body: [st, mwCard('Các khoản bị trừ', t), own]});
  return mwOut(w, sc, tl, 6.6);
}

/* ---------- shop health: four numbers, one of them to look at first ---------- */
export function shHealth(sc, tl) {
  const cards = S.health.map(([n, v, goal, shown, state], i) => tl.at(h('div', 'sh-hc ' + state, [h('small', 0, n), h('b', 0, shown), mwBar(state === 'bad' ? 74 : v > 5 ? v : v / 5 * 100, state === 'bad' ? 'r' : 'g'), h('span', 0, [h('em', 0, 'Mục tiêu ' + goal), mwTag(state === 'bad' ? 'Cần cải thiện' : 'Đạt', state === 'bad' ? 'r' : 'g')])]), .5 + i * .25));
  mwPick(tl, cards[0], 2.4, 0, 'cur', .5);
  const todo = tl.at(mwCard('Việc nên làm trước', [mwTodo('Xem các đơn hủy do shop, tách theo lý do', false, 'Thiếu hàng khi đóng gói là lý do lớn nhất của shop'), mwTodo('Cập nhật tồn kho đầu mỗi ca', false), mwTodo('Trả lời tin nhắn trong ngày', true)]), 3.6);
  const w = app({url: 'banhang.shopee.vn/portal/datacenter/shop-performance', title: 'Hiệu quả hoạt động', sub: 'Điểm của shop (số mẫu)', active: 'Dữ Liệu', body: [h('div', 'sh-hg', cards), todo]});
  return mwOut(w, sc, tl, 6.4);
}

export const mocks = {shSit, shSearch, shShop, shPdp, shChat, shVoucher, shCheckout, shOrders, shShip, shTrack, shMoney, shHealth};
