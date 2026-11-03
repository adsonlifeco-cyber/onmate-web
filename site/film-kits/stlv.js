// Film kit "stlv": the screens of the video "Thiết lập gian hàng" (Thương mại điện tử): opening a shop on an orange marketplace, from the setup list to the first order. The registration, the papers, the category, the pickup address,
// the bank account, the shop page and its rules, the greeting of the chat, the first listing, the preview on a phone, the check before the opening. Builds on the library "mkwin" (skin "sp"). Sample data only (MK_SAMPLE.setup, .pdp); prefix sk-.
import {h, jar} from '../film-kit.js';
import {mwApp, mwPhone, mwIc, shp, mwBtn, mwTag, mwCard, mwNote, mwPic, mwItem, mwTabs, mwTable, mwField, mwSteps, mwRing, mwTodo, mwBuyBar, mwOut, mwPick, mwPress, mwToast, mwMsg, mwSide, mwLit, mwSideOut} from './mkwin.js';
import {MK_SAMPLE} from '../film-universe.js';

export const deps = ['mkwin', 'atoms'];

const M = MK_SAMPLE, ic = mwIc, U = M.setup, P = M.pdp;
const app = o => mwApp('sp', {tab: 'Kênh Người Bán', active: 'Thiết Lập Shop', ...o});
// two nodes in one place: the first until t, the second from t on (nothing moves when they swap)
const flip = (a, b, tl, t) => { tl.on(a, t, 'gone'); return h('span', 'sk-pr', [a, tl.at(b, t)]); };
// a row of the setup list with its state on the right
const job = (i, done, wait) => {
  const n = mwTodo(U.todo[i][0], done, U.todo[i][1]);
  n.append(done ? mwTag('Đã xong', 'g') : wait ? mwTag('Chờ duyệt', 'b') : mwTag('Chưa xong', 'o'));
  return n;
};
const steps = k => h('div', 'sk-stp', [mwSteps(['Thông tin shop', 'Xác minh', 'Mở bán'].map((t, i) => ({t, done: i < k, on: i === k})))]);

// the situation
export function skSit(sc, tl) {
  const rows = U.todo.map((_, i) => tl.at(job(i, i === 0), .6 + i * .2));
  [1, 3, 4].forEach((r, j) => mwPick(tl, rows[r], 2.6 + j * .8, 2.6 + j * .8 + .75, 'hl'));
  const ring = tl.at(mwRing(17, '1/6', 'đã xong', 84), .3);
  const left = mwCard('Hoàn tất thiết lập', h('div', 'sk-rg', [ring, h('b', 0, 'Shop chưa mở bán được'), h('small', 0, 'Cần xong đủ 6 mục')]));
  const right = mwCard('Việc cần làm', h('div', 'sk-tds', rows), {sub: '5 mục chưa xong'});
  const note = tl.at(mwNote('Thiếu một mục là sản phẩm chưa hiện với khách.', 'warn', 'warn'), 5.4);
  const w = app({url: 'banhang.shopee.vn/portal/home', title: 'Bắt đầu bán hàng', sub: 'Shop mới', body: [h('div', 'sk-g2', [left, right]), note]});
  return mwOut(w, sc, tl, 6.2);
}

// the registration
export function skReg(sc, tl) {
  const R = U.reg;
  const f1 = mwField('Tên shop', {req: true, hint: 'Hiện trên mọi trang sản phẩm'}), f2 = mwField('Email', {req: true}), f3 = mwField('Số điện thoại', {req: true, hint: 'Nhận mã xác nhận'});
  tl.type(f1.v, R.name, .8, .9); tl.type(f2.v, R.email, 2, 1.1); tl.type(f3.v, R.phone, 3.4, .8);
  mwPick(tl, f1.box, .7, 1.9, 'cur', .2); mwPick(tl, f2.box, 1.9, 3.3, 'cur', .2); mwPick(tl, f3.box, 3.3, 4.4, 'cur', .2);
  const kinds = R.kinds.map(t => h('span', 'sk-kd', t));
  tl.go(kinds[R.pick], 4.7, {click: true, px: .4}); tl.on(kinds[R.pick], 4.85, 'on');
  const next = mwBtn('Tiếp theo', 'p');
  mwPress(tl, next, 5.6);
  const kd = h('label', 'mw-f sk-wide', [h('span', 'mw-fl2', [h('i', 0, '* '), 'Loại hình kinh doanh']), h('div', 'sk-kds', kinds)]);
  const form = mwCard('Thông tin người bán', h('div', 'sk-fm', [f1, f3, h('div', 'sk-wide', [f2]), kd]));
  const note = tl.at(mwNote('Dùng số điện thoại và email thật của chủ shop.', 'info'), 5.1);
  const w = app({url: 'banhang.shopee.vn/registration', title: 'Đăng ký bán hàng', sub: 'Bước 1', active: '', tools: next, body: [steps(0), form, note]});
  w.bd.append(mwToast('Đã lưu thông tin shop', tl, 5.9));
  return mwOut(w, sc, tl, 6.4);
}

// the papers
export function skVerify(sc, tl) {
  const D = U.docs;
  const rows = D.map(([nm, f, sz], i) => {
    const t = 1.4 + i * 1.3, btn = mwBtn(i < 2 ? 'Tải lên' : 'Gửi liên kết', 'o', i < 2 ? 'plus' : 'link');
    mwPress(tl, btn, t);
    const act = h('span', 'sk-ac', [flip(btn, mwTag(i < 2 ? 'Đã tải lên' : 'Đã xác thực', 'g'), tl, t + .5)]);
    return tl.at(h('div', 'sk-dc', [i < 2 ? h('i', 'sk-pp') : h('i', 'sk-fc', [ic('person')]), h('div', 'sk-dn', [h('b', 0, nm), h('small', 0, i < 2 ? f + ' · ' + sz : f)]), act]), .4 + i * .2);
  });
  const send = mwBtn('Gửi duyệt', 'p');
  mwPress(tl, send, 5);
  const note = tl.at(mwNote('Đã gửi duyệt. Thời gian duyệt tùy từng sàn.', 'info'), 5.4);
  const w = app({url: 'banhang.shopee.vn/registration/verify', title: 'Xác minh người bán', sub: 'Bước 2', active: '', tools: send, body: [steps(1), mwCard('Giấy tờ cần có', h('div', 'sk-dcs', rows), {sub: 'doanh nghiệp'}), note]});
  return mwOut(w, sc, tl, 6.4);
}

// the category
export function skCategory(sc, tl) {
  const C = U.cat, K = C.pick;
  const col = (list, pk, tPick, tShow, last) => {
    const rows = list.map(t => h('div', 'sk-li', [t, last ? null : ic('right')]));
    mwPick(tl, rows[pk], tPick, 0, 'on', .3);
    const c = h('div', 'sk-cl', rows);
    return tShow ? tl.at(c, tShow) : c;
  };
  const cols = h('div', 'sk-cols', [col(C.l1, K[0], 1.3, 0), col(C.l2, K[1], 2.9, 2.1), col(C.l3, K[2], 4.3, 3.6, true)]);
  const path = tl.at(h('div', 'sk-path', [ic('ok'), h('span', 0, [C.l1[K[0]], ' › ', C.l2[K[1]], ' › ', h('b', 0, C.l3[K[2]])])]), 4.7);
  const attrs = tl.at(mwCard('Thuộc tính cần điền', h('div', 'sk-chs', C.attrs.map(a => mwTag(a))), {sub: 'đổi theo ngành hàng'}), 5.1);
  const ok = mwBtn('Xác nhận', 'p');
  mwPress(tl, ok, 5.8);
  const w = app({url: 'banhang.shopee.vn/portal/product/category', title: 'Chọn ngành hàng', sub: 'Sản phẩm đầu tiên', tools: ok, body: [mwCard(null, cols), path, attrs]});
  w.bd.append(mwToast('Đã chọn ngành hàng', tl, 6.1));
  return mwOut(w, sc, tl, 6.5);
}

// the pickup address and the carriers
export function skWarehouse(sc, tl) {
  const W = U.wh;
  const f1 = mwField('Họ và tên', {value: W.who, req: true}), f2 = mwField('Số điện thoại', {value: W.phone, req: true});
  const f3 = mwField('Địa chỉ', {area: true, req: true}), f4 = mwField('Giờ lấy hàng', {sel: true, value: W.hours});
  tl.type(f3.v, W.addr, 1, 2); mwPick(tl, f3.box, .9, 3.2, 'cur', .2);
  const rows = W.carriers.map(([n, m, on], i) => {
    const s = h('i', 'sk-sw');
    if (on) { tl.go(s, 3.5 + i * .65, {click: true, px: .5}); tl.on(s, 3.65 + i * .65, 'on'); }
    return h('div', 'sk-cr', [h('div', 'sk-cn', [h('b', 0, n), h('small', 0, m)]), s]);
  });
  const left = mwCard('Địa chỉ lấy hàng', h('div', 'sk-fm1', [h('div', 'sk-r2', [f1, f2]), f3, f4]));
  const right = mwCard('Vận chuyển', h('div', 'sk-crs', rows), {sub: 'bật hãng lấy được'});
  const save = mwBtn('Lưu', 'p');
  mwPress(tl, save, 5.5);
  const w = app({url: 'banhang.shopee.vn/portal/settings/shop/address', title: 'Địa chỉ và vận chuyển', sub: W.name, tools: save, body: h('div', 'sk-g2 w', [left, right])});
  w.bd.append(mwToast('Đã lưu địa chỉ lấy hàng', tl, 5.9));
  return mwOut(w, sc, tl, 6.4);
}

// the account that receives the money
export function skPay(sc, tl) {
  const B = U.pay;
  const f1 = mwField('Ngân hàng', {sel: true, value: B.bank, req: true}), f2 = mwField('Số tài khoản', {req: true});
  const f3 = mwField('Tên chủ tài khoản', {value: B.holder, hint: 'Phải trùng với giấy tờ đã xác minh'});
  tl.type(f2.v, B.acc, .8, 1); mwPick(tl, f2.box, .7, 2, 'cur', .2);
  const own = tl.at(f3, 2.2);
  const boxes = Array.from({length: B.code}, (_, i) => { const b = h('i', 'sk-ob', '•'); tl.on(b, 4.1 + i * .18, 'on'); return b; });
  tl.go(boxes[0], 3.9, {click: true, px: .5});
  const otp = tl.at(mwCard('Xác nhận số điện thoại', h('div', 'sk-ot', [h('small', 0, 'Mã gồm ' + B.code + ' chữ số đã gửi tới ' + U.reg.phone), h('div', 'sk-ob6', boxes)])), 3.4);
  const go = mwBtn('Liên kết', 'p');
  mwPress(tl, go, 5.6);
  const w = app({url: 'banhang.shopee.vn/portal/finance/bank', title: 'Tài khoản ngân hàng', sub: 'Nhận tiền bán hàng', active: 'Tài Chính', tools: go, body: [mwCard('Liên kết tài khoản', h('div', 'sk-fm1', [f1, f2, own])), otp]});
  w.bd.append(mwToast('Đã liên kết tài khoản •••• ' + B.acc.slice(-4), tl, 6));
  return mwOut(w, sc, tl, 6.5);
}

// the shop page and its rules
export function skPolicy(sc, tl) {
  const S = U.shop;
  const f1 = mwField('Mô tả shop', {area: true}), f2 = mwField('Giờ làm việc', {sel: true, value: 'Thứ Hai – Thứ Bảy · ' + U.reply.hours});
  tl.type(f1.v, S.bio, .8, 2); mwPick(tl, f1.box, .7, 3, 'cur', .2);
  const head = h('div', 'sk-sp', [h('i', 'mw-sa big', 'N'), h('div', 0, [h('b', 0, 'nhathom_official'), h('small', 0, 'Cửa hàng nến thơm')])]);
  const rules = S.rules.map(([t, s], i) => tl.at(h('div', 'sk-ru', [h('i', 0, [ic('ok')]), h('div', 0, [h('b', 0, t), h('small', 0, s)])]), 3.2 + i * .7));
  rules.forEach((r, i) => mwPick(tl, r, 3.4 + i * .7, 3.4 + i * .7 + .6, 'hl'));
  const left = mwCard('Hồ sơ shop', h('div', 'sk-fm1', [head, f1, f2]));
  const right = mwCard('Chính sách shop', h('div', 'sk-rus', rules), {sub: 'khách đọc trước'});
  const save = mwBtn('Lưu', 'p');
  mwPress(tl, save, 5.7);
  const w = app({url: 'banhang.shopee.vn/portal/settings/shop/profile', title: 'Hồ sơ và chính sách', sub: 'Trang shop', tools: save, body: h('div', 'sk-g2 e', [left, right])});
  w.bd.append(mwToast('Đã lưu hồ sơ shop', tl, 6));
  return mwOut(w, sc, tl, 6.5);
}

// the chat: the greeting that answers by itself and the saved replies
export function skReply(sc, tl) {
  const R = U.reply, q = R.quick[R.pick];
  const top = h('div', 'sk-ct', [ic('back'), h('i', 'mw-sa big', 'N'), h('div', 'sk-cw', [h('b', 0, 'nhathom_official'), h('small', 0, 'Đang hoạt động')]), ic('dots')]);
  const m1 = mwMsg(R.ask, false, tl, 1);
  const m2 = tl.at(h('div', 'mw-mg me sk-au', [h('small', 0, [ic('bell'), 'Tin chào tự động']), R.hello]), 2.1);
  const m3 = tl.at(h('div', 'mw-mg me', q[1]), 4.8);
  const chips = R.quick.map(([t]) => h('span', 'sk-qc', t));
  const qs = tl.at(h('div', 'sk-qs', chips), 3.2);
  tl.go(chips[R.pick], 4.3, {click: true, px: .5}); tl.on(chips[R.pick], 4.45, 'on');
  const bar = h('div', 'sk-cb', [qs, h('div', 'sk-ci', [ic('image'), h('div', 'mw-in', [h('em', 0, 'Nhập nội dung tin nhắn')]), ic('send')])]);
  const ph = mwPhone('sp', [h('div', 'sk-ch', [m1, m2, m3])], {top, bar});
  const side = mwSide([['bell', 'Tin chào tự động', 'Khách nhắn là nhận lời chào ngay'], ['chat', 'Tin trả lời mẫu', 'Câu hỏi hay gặp trả lời bằng một chạm'], ['calendar', 'Giờ làm việc', 'Lời chào báo giờ shop trả lời']], tl, 1.8, 1.1);
  mwLit(side, 0, 2.3, 3.6); mwLit(side, 1, 4.3, 5.6); mwLit(side, 2, 5.7);
  return mwSideOut(ph, side, sc, tl, 6.4);
}

// the first listing
export function skProduct(sc, tl) {
  const F = U.first, pr = '320.000';
  const slots = Array.from({length: F.photos}, (_, i) => i < 3 ? tl.at(mwPic([34, 34, 150][i], 42), 1 + i * .3) : h('i', 'sk-ph', [ic('plus')]));
  const f1 = mwField('Tên sản phẩm', {req: true}), f2 = mwField('Ngành hàng', {req: true, sel: true}), f3 = mwField('Giá', {req: true}), f4 = mwField('Kho hàng', {req: true}), f5 = mwField('Khối lượng', {value: F.weight});
  tl.type(f1.v, P.name, 1.9, 1.6); tl.type(f2.v, U.cat.l1[U.cat.pick[0]] + ' › ' + U.cat.l2[U.cat.pick[1]] + ' › ' + U.cat.l3[U.cat.pick[2]], 3.7, .8); tl.type(f3.v, pr, 4.5, .5); tl.type(f4.v, String(P.variants[1][2]), 5.1, .3);
  mwPick(tl, f1.box, 1.8, 3.6, 'cur', .2); mwPick(tl, f2.box, 3.6, 4.5, 'cur', .2); mwPick(tl, f3.box, 4.5, 5.1, 'cur', .2); mwPick(tl, f4.box, 5.1, 5.5, 'cur', .2);
  const draft = mwBtn('Lưu nháp'), pub = mwBtn('Lưu và đăng', 'p');
  mwPress(tl, pub, 5.8);
  const card = mwCard('Thông tin cơ bản', h('div', 'sk-fm1', [h('div', 'sk-phs', [h('small', 0, 'Hình ảnh sản phẩm'), h('div', 'sk-phr', slots)]), f1, f2, h('div', 'sk-r3', [f3, f4, f5])]));
  const w = app({url: 'banhang.shopee.vn/portal/product/new', title: 'Thêm 1 sản phẩm mới', sub: 'Nến thơm', active: 'Quản Lý Sản Phẩm', tools: h('span', 'sk-bts', [draft, pub]), body: card});
  w.bd.append(mwToast('Đã đăng sản phẩm đầu tiên', tl, 6.1));
  return mwOut(w, sc, tl, 6.5);
}

// the preview: the page as a customer sees it
export function skPreview(sc, tl) {
  const hero = h('div', 'mw-hero sk-hero', [jar(34)]);
  const bn = h('div', 'sk-vw', [ic('eye'), 'Xem trước · chưa hiện với khách']);
  const price = h('div', 'mw-pr sk-pc', [h('b', 0, shp(P.price)), h('s', 0, shp(P.was)), h('em', 0, '-' + P.off + '%')]);
  const name = h('div', 'sk-nm', P.name);
  const sh = h('div', 'sk-sh', [h('i', 'mw-sa big', 'N'), h('div', 0, [h('b', 0, 'nhathom_official'), h('small', 0, 'Giờ làm việc ' + U.reply.hours)]), h('span', 'sk-vs', 'Xem shop')]);
  const info = h('div', 'sk-pi', [price, name, h('div', 'sk-rw', [ic('truck'), h('span', 0, P.ship)]), h('div', 'sk-rw', [ic('star'), h('span', 0, 'Chưa có đánh giá')]), sh]);
  const bar = mwBuyBar([['chat', 'Chat', 'i'], ['cart', 'Thêm vào giỏ', 'o']]);
  bar.append(h('span', 'mw-bbi p', 'Mua ngay'));
  const ph = mwPhone('sp', [hero, h('div', 'sk-hb', [ic('back'), h('span', 'mw-fl'), ic('cart'), ic('dots')]), info], {top: bn, bar});
  const side = mwSide([['image', 'Ảnh và tên', 'Khách thấy gì khi lướt qua'], ['wallet', 'Giá và tồn kho', 'Khớp với trang quản lý'], ['store', 'Hồ sơ shop', 'Tên, mô tả, giờ làm việc']], tl, 1.4, 1);
  mwPick(tl, hero, 3, 4, 'cur', .5); mwLit(side, 0, 3.1, 4.1);
  mwPick(tl, price, 4.4, 5.3, 'cur', .5); mwLit(side, 1, 4.5, 5.4);
  mwPick(tl, sh, 5.6, 0, 'cur', .5); mwLit(side, 2, 5.7);
  return mwSideOut(ph, side, sc, tl, 6.4);
}

// the check before the opening
export function skCheck(sc, tl) {
  const rows = U.todo.map((_, i) => i < 5 ? job(i, true) : flip(job(5, false, true), job(5, true), tl, 2.6));
  rows.forEach((r, i) => i < 5 && mwPick(tl, r, .6 + i * .35, .6 + i * .35 + .5, 'hl'));
  const ring = flip(mwRing(83, '5/6', 'đã xong', 84), mwRing(100, '6/6', 'đã xong', 84), tl, 2.6);
  const state = flip(mwTag('Đang chuẩn bị', 'o'), mwTag('Đang mở bán', 'g'), tl, 5.2);
  const left = mwCard('Hoàn tất thiết lập', h('div', 'sk-rg', [ring, h('b', 0, 'Sản phẩm đầu tiên đã duyệt'), state]));
  const right = mwCard('Việc cần làm', h('div', 'sk-tds', rows), {sub: 'đủ 6 mục là mở bán được'});
  const open = flip(mwBtn('Mở bán shop', 'dim', 'store'), mwBtn('Mở bán shop', 'p', 'store'), tl, 3);
  const live = open.lastChild;
  mwPress(tl, live, 4.8);
  const w = app({url: 'banhang.shopee.vn/portal/home', title: 'Bắt đầu bán hàng', sub: 'Kiểm tra lần cuối', tools: open, body: h('div', 'sk-g2', [left, right])});
  w.bd.append(mwToast('Shop đã mở bán', tl, 5.5));
  return mwOut(w, sc, tl, 6.4);
}

// the first order
export function skLaunch(sc, tl) {
  const [no, who, nm, qty, total] = U.first.order;
  const tabs = mwTabs(['Tất cả', 'Chờ xác nhận', 'Chờ lấy hàng', 'Đang giao', 'Hoàn thành'], 0);
  const empty = h('div', 'sk-em', [ic('box'), h('b', 0, 'Chưa có đơn hàng'), h('small', 0, 'Đơn mới sẽ hiện ở đây')]);
  const prep = mwBtn('Chuẩn bị hàng', 'o');
  const tb = mwTable([{h: 'Sản phẩm', w: '2.3fr'}, {h: 'Tổng tiền', w: '.9fr', r: true}, {h: 'Trạng thái', w: '1.1fr'}, {h: 'Thao tác', w: '1fr'}],
    [[mwItem(34, nm, no + ' · ' + who + ' · x' + qty, 28), shp(total), flip(mwTag('Chờ xác nhận', 'o'), mwTag('Chờ lấy hàng', 'b'), tl, 5), flip(prep, mwBtn('In phiếu giao', 'o', 'print'), tl, 5)]]);
  mwPress(tl, prep, 4.4);
  const box = h('div', 'sk-ob1', [flip(empty, tb, tl, 2.4)]);
  const week = tl.at(mwCard('Việc nên làm tuần đầu', h('div', 'sk-wk', U.week.map((t, i) => tl.at(mwTodo(t, false), 3.4 + i * .3)))), 3.2);
  const w = app({url: 'banhang.shopee.vn/portal/sale/order', title: 'Đơn hàng', sub: 'Quản lý đơn', active: 'Quản Lý Đơn Hàng', body: [tabs, mwCard(null, box), week]});
  w.bd.append(mwToast('Bạn có 1 đơn hàng mới', tl, 2.4));
  return mwOut(w, sc, tl, 6.4);
}

export const mocks = {skSit, skReg, skVerify, skCategory, skWarehouse, skPay, skPolicy, skReply, skProduct, skPreview, skCheck, skLaunch};
