// Film kit "ecwv": the screens of the video "Website bán hàng" (Thương mại điện tử): ONE shop on THREE channels. The admin (shared products, link of each SKU, one stock, one list of orders, parcel, money, funnel, week),
// the customer side (Google results, product page, checkout) and the sheet used before. Builds on the library "mkwin" (skin "ec"). Sample data only (MK_SAMPLE.chan, .stock, .sku, .cart, .funnel); prefix ec-.
import {h, jar, nf} from '../film-kit.js';
import {chrome} from './core.js';
import {gHead, gOrg} from './google.js';
import {mwApp, mwIc, mwLogo, ecp, shp, ttp, mwBtn, mwTag, mwCard, mwNote, mwPic, mwTabs, mwTable, mwStats, mwField, mwPick, mwPress, mwToast, mwOut} from './mkwin.js';
import {MK_SAMPLE} from '../film-universe.js';

export const deps = ['mkwin', 'atoms', 'google'];

const M = MK_SAMPLE, ic = mwIc, C = M.chan, S = M.stock;
const HUES = [34, 34, 0, 150];
const app = o => mwApp('ec', {tab: 'Quản trị cửa hàng', who: 'Nhà Thơm (mẫu)', ...o});
const page = (cls, kids) => h('div', 'at mw mw-app skin-ec ' + cls, kids);
const chn = i => h('span', 'ec-ch c' + i, [h('i', 0), C.names[i]]);
const rate = (a, b) => (b ? a / b * 100 : 0).toFixed(1).replace('.', ',') + '%';
const tone = {warn: 'o', bad: 'r', ok: 'g', info: 'b'};
// two nodes in one place: the first until t, the second from t on (nothing moves when they swap)
const flip = (a, b, tl, t) => { tl.on(a, t, 'gone'); return h('span', 'ec-pr', [a, tl.at(b, t)]); };

// the situation
export function ecSit(sc, tl) {
  const rows = [S.rows[1], ...S.off];
  const cell = (n, ref) => h('span', 'ec-n' + (n !== ref ? ' bad' : ''), String(n));
  const tb = mwTable([{h: 'Mã SKU', w: '1.15fr'}, {h: 'Sản phẩm', w: '1.9fr'}, {h: 'Website', w: '.8fr', r: true}, {h: 'Shopee', w: '.8fr', r: true}, {h: 'TikTok Shop', w: '.95fr', r: true}],
    rows.map(([sku, nm, w, s, t]) => [h('b', 0, sku), nm, cell(w, w), cell(s, w), cell(t, w)]), {tl, t0: .6, step: .25, cls: 'ec-sheet'});
  [1, 2, 3].forEach((r, j) => mwPick(tl, tb.rows[r], 2.4 + j * .8, 2.4 + j * .8 + .75, 'cur', .3));
  const sheet = mwCard('Tồn kho tuần 05–11/10', tb, {sub: 'mỗi kênh một con số', cls: 'grow'});
  const wait = [0, 1, 2].map(i => tl.at(h('div', 'ec-wt', [chn(i), h('b', 0, String(C.inbox.filter(r => r[1] === i).length)), h('small', 0, 'đơn chờ')]), 1.6 + i * .35));
  const side = mwCard('Đơn chờ xử lý', h('div', 'ec-wts', wait), {sub: 'mở từng nơi để xem'});
  const note = tl.at(mwNote('Mỗi nơi tự đếm, bảng này nhập tay nên dễ lệch.', 'warn', 'warn'), 5.4);
  const head = h('div', 'ec-dh', [mwLogo('ec', 18), h('b', 0, 'Tồn kho ba kênh'), h('small', 0, 'Nhà Thơm (mẫu) · bảng tính'), h('span', 'mw-fl'), mwTag('Cập nhật tay', 'o')]);
  const pg = page('ec-doc', [head, h('div', 'ec-dg', [h('div', 'mw-col', [sheet, note]), side])]);
  return mwOut(chrome('docs.nhathom.example/ton-kho-tuan', pg, 'mw-win', 'Tồn kho ba kênh'), sc, tl, 6.2);
}

// the shared products
export function ecSku(sc, tl) {
  const K = M.counts.sku;
  const rows = M.sku.map(([sku, nm, v, p, s], i) => [mwItemEc(HUES[i], nm, v), h('span', 'ec-mu', sku), ecp(p), s ? String(s) : mwTag('Hết hàng', 'r'), h('span', 'ec-dots', [0, 1, 2].map(k => h('i', 'ec-dot c' + k)))]);
  const tb = mwTable([{h: 'Sản phẩm', w: '2fr'}, {h: 'Mã SKU', w: '1.05fr'}, {h: 'Giá', w: '.95fr', r: true}, {h: 'Tồn', w: '.65fr', r: true}, {h: 'Kênh', w: '.55fr'}], rows, {tl, t0: .6, step: .22, cls: 'ec-sku'});
  mwPick(tl, tb.rows[1], 2.4, 0, 'cur', .3);
  const P = M.sku[1][3];
  const three = [[0, ecp(P)], [1, shp(P)], [2, ttp(P)]].map(([i, t], k) => tl.at(h('div', 'ec-px', [chn(i), h('b', 0, t), h('small', 0, 'Tồn ' + M.sku[1][4]), mwTag('Đã đồng bộ', 'g')]), 3.5 + k * .45));
  const det = mwCard('NT-NG-200 · mỗi kênh ghi giá một kiểu', h('div', 'ec-3', three), {sub: 'cùng một số'});
  const note = tl.at(mwNote('Sửa một lần ở đây, cả ba kênh nhận cùng số.', 'info'), 5.5);
  const tabs = mwTabs([['Tất cả', K.all], ['Đang bán', K.sell], ['Hết hàng', K.out], ['Chờ duyệt', K.wait], ['Ẩn', K.hide]], 0);
  const w = app({url: 'admin.nhathom.example/san-pham', title: 'Sản phẩm', sub: K.all + ' mã SKU', active: 'Sản phẩm', tools: mwBtn('Thêm sản phẩm', 'p', 'plus'), body: [tabs, mwCard(null, tb), det, note]});
  return mwOut(w, sc, tl, 6.3);
}
const mwItemEc = (hue, nm, v) => h('span', 'ec-it', [mwPic(hue, 26), h('div', 0, [h('b', 0, nm), h('small', 0, v)])]);

// the link of each SKU to the three channels
export function ecMap(sc, tl) {
  const last = C.map.length - 1, L = C.link;
  const pair = (id, t) => flip(mwTag('Chưa nối', 'r'), h('span', 'ec-id', id), tl, t);
  const rows = C.map.map(([sku, nm, path, sh, tt], i) => [h('span', 'ec-it', [h('div', 0, [h('b', 0, sku), h('small', 0, nm.replace('Nến nắp gỗ 200g · ', ''))])]), h('span', 'ec-id', path),
    i === last ? pair(L[0], 5.1) : h('span', 'ec-id', sh), i === last ? pair(L[1], 5.1) : h('span', 'ec-id', tt)]);
  const tb = mwTable([{h: 'Mã SKU', w: '1.35fr'}, {h: 'Website', w: '1.3fr'}, {h: 'Shopee', w: '1.1fr'}, {h: 'TikTok Shop', w: '1.2fr'}], rows, {tl, t0: .5, step: .22, cls: 'ec-map'});
  mwPick(tl, tb.rows[last], 2, 0, 'cur', .3);
  const f1 = mwField('Mã mặt hàng Shopee', {ph: 'Dán mã mặt hàng'}), f2 = mwField('Mã sản phẩm TikTok Shop', {ph: 'Dán mã sản phẩm'}), go = mwBtn('Nối hai kênh', 'p', 'link');
  tl.type(f1.v, L[0], 2.8, .9); tl.type(f2.v, L[1], 3.8, 1);
  mwPick(tl, f1.box, 2.7, 3.7, 'cur', .2); mwPick(tl, f2.box, 3.7, 4.8, 'cur', .2);
  mwPress(tl, go, 4.8);
  const form = tl.at(mwCard('Nối mã NT-NG-400', h('div', 'ec-fm', [f1, f2, go]), {sub: 'Shopee và TikTok Shop đang hiện 0 vì chưa nối'}), 1.6);
  const w = app({url: 'admin.nhathom.example/kenh-ban', title: 'Kênh bán', sub: 'Mã SKU nối với từng kênh', active: 'Kênh bán', body: [mwCard(null, tb), form]});
  w.bd.append(mwToast('Đã nối NT-NG-400 với Shopee và TikTok Shop', tl, 5.5));
  return mwOut(w, sc, tl, 6.3);
}

// one stock
export function ecStock(sc, tl) {
  const rows = [S.rows[1], ...S.off], cnt = [S.rows[1][2], ...C.counted.map(r => r[1])];
  const sync = (n, was, t) => { const c = h('span', 'ec-n' + (n !== was ? ' bad' : ''), ''); tl.swap(c, [{t: 0, text: String(was)}, {t: t, text: String(n)}]); if (n !== was) tl.on(c, t, 'fix'); return c; };
  const kh = h('span', 0, ''), lech = h('span', 0, '');
  tl.swap(kh, [{t: 0, text: String(S.all - 3)}, {t: 5, text: String(S.all)}]); tl.swap(lech, [{t: 0, text: '3'}, {t: 5, text: '0'}]);
  const st = tl.at(mwStats([['Mã SKU', String(S.all)], ['Khớp ở cả ba kênh', kh, 'g'], ['Đang lệch', lech, 'r']]), .3);
  const tb = mwTable([{h: 'Sản phẩm', w: '2fr'}, {h: 'Website', w: '.65fr', r: true}, {h: 'Shopee', w: '.65fr', r: true}, {h: 'TikTok Shop', w: '.8fr', r: true}, {h: 'Đếm thực tế', w: '.8fr', r: true}],
    rows.map(([sku, nm, wb, sp, tt], i) => [h('span', 'ec-it', [h('div', 0, [h('b', 0, sku), h('small', 0, nm.replace('Nến nắp gỗ 200g · ', ''))])]), String(wb), sync(cnt[i], sp, 5), sync(cnt[i], tt, 5), h('b', 'ec-cn', String(cnt[i]))]), {tl, t0: 1, step: .25, cls: 'ec-stk'});
  [1, 2, 3].forEach((r, j) => mwPick(tl, tb.rows[r], 2.4 + j * .55, 0, 'cur', .3));
  const go = mwBtn('Đồng bộ theo số đếm', 'p', 'sync'), note = tl.at(mwNote('Số đếm ở kho là số gốc; ba kênh nhận lại đúng số đó.', 'info'), 5.7);
  const w = app({url: 'admin.nhathom.example/kho-hang', title: 'Kho hàng', sub: 'Một kho cho ba kênh', active: 'Kho hàng', tools: go, body: [st, mwCard('Mã đang lệch', tb), note]});
  mwPress(tl, go, 4.2);
  w.bd.append(mwToast('Đã đồng bộ 3 mã sang Shopee và TikTok Shop', tl, 5.3));
  return mwOut(w, sc, tl, 6.4);
}

// Google
export function ecSearch(sc, tl) {
  const own = gOrg({n: 'Nhà Thơm (mẫu)', u: 'nhathom.example › nen-nap-go-200g', t: 'Nến thơm nắp gỗ 200g, 6 mùi hương | Nhà Thơm (mẫu)', s: 'Nến sáp đậu nành nắp gỗ, gói quà miễn phí. Giao nhanh 2 giờ nội thành.'}, tl, .6);
  own.append(h('div', 'ec-rich', [h('span', 0, [ic('star'), '4,8 · 126 đánh giá']), h('span', 0, ecp(M.sku[1][3])), h('span', 'g', 'Còn hàng')]));
  const sp = gOrg({n: 'Shopee', u: 'shopee.vn › Nhà Thơm Official', t: 'Nến thơm nắp gỗ 200g | Nhà Thơm Official | Shopee Việt Nam', s: 'Nến thơm quà tặng của Nhà Thơm (mẫu): xem đánh giá, voucher của shop và số lượng đã bán.'}, tl, 1.1);
  const tt = gOrg({n: 'TikTok', u: 'tiktok.com › @nhathom_official', t: 'Nhà Thơm (@nhathom_official) | TikTok', s: 'Video đốt thử nến thơm nắp gỗ. Bấm giỏ hàng dưới video để xem sản phẩm.'}, tl, 1.6);
  [[own, 'Website của shop', 0, 3.2], [sp, 'Gian hàng Shopee', 1, 4.1], [tt, 'TikTok Shop', 2, 4.9]].forEach(([n, t, i, at]) => n.append(tl.at(h('span', 'ec-hit c' + i, t), at)));
  tl.go(own, 2.4, {px: .42, py: .45}); tl.on(own, 2.6, 'ec-lit');
  const q = 'mua nến thơm quà tặng';
  const res = h('div', 'pf-res on', [gHead(q, 'Tất cả'), h('div', 'pf-gbody ec-gb', [h('div', 'pf-stat', 'Khoảng 860.000 kết quả (0,35 giây)'), own, sp, tt])]);
  return mwOut(chrome('google.com/search?q=' + q.replace(/ /g, '+'), res, 'g', q + ' - Google Tìm kiếm'), sc, tl, 6.3);
}

// the shop header of the website (product page and checkout)
const siteTop = (cart, min) => h('div', 'ec-sh', min
  ? [mwLogo('ec', 20), h('b', 0, 'Nhà Thơm (mẫu)'), h('span', 'mw-fl'), h('span', 'ec-lk', [ic('shield'), 'Thanh toán an toàn'])]
  : [mwLogo('ec', 20), h('b', 0, 'Nhà Thơm (mẫu)'), h('span', 'ec-mn', ['Sản phẩm', 'Quà tặng', 'Giới thiệu', 'Liên hệ'].map(t => h('span', 0, t))), h('span', 'mw-fl'), ic('search'), h('span', 'ec-cb', [ic('cart'), cart])]);

// the product page of the website
export function ecSite(sc, tl) {
  const V = [M.sku[0], M.sku[1], M.sku[2]];
  const price = h('b', 'ec-pb', ''), stock = h('span', 'ec-sl', '');
  tl.swap(price, [{t: 0, text: ecp(V[0][3])}, {t: 3.2, text: ecp(V[1][3])}]);
  tl.swap(stock, [{t: 0, text: 'Còn ' + V[0][4] + ' sản phẩm'}, {t: 3.2, text: 'Còn ' + V[1][4] + ' sản phẩm'}]);
  const chips = V.map(([, , v, , s], i) => h('span', 'ec-vc' + (i === 0 ? ' on' : '') + (s ? '' : ' no'), s ? v : v + ' · Hết hàng'));
  tl.on(chips[0], 3.2, 'x'); tl.on(chips[1], 3.2, 'on');
  tl.go(chips[1], 2.9, {px: .5, click: true});
  const cnt = h('span', 0, ''); tl.swap(cnt, [{t: 0, text: '0'}, {t: 5.2, text: '1'}]);
  const add = mwBtn('Thêm vào giỏ', 'p', 'cart');
  mwPress(tl, add, 4.9);
  const img = h('div', 'mw-hero ec-img', [jar(34)]), thumbs = h('div', 'ec-tm', [34, 150, 265].map((hu, i) => h('i', 'mw-hero' + (i === 0 ? ' on' : ''), [jar(hu)])));
  const info = h('div', 'ec-pi', [
    h('div', 'ec-bc', 'Trang chủ › Nến thơm › Nến thơm nắp gỗ 200g'),
    h('h3', 0, 'Nến thơm nắp gỗ 200g'),
    h('div', 'ec-rt', [h('span', 0, [ic('star'), '4,8']), h('small', 0, '126 đánh giá')]),
    h('div', 'ec-pp', [price, stock]),
    h('div', 'ec-vl', [h('small', 0, 'Phân loại'), h('div', 'ec-vcs', chips)]),
    h('div', 'ec-rw', [ic('truck'), h('span', 0, M.cart.ship[0][0] + ' nội thành · ' + ecp(M.cart.ship[0][1]))]),
    h('div', 'ec-bs', [add, h('span', 'mw-bt o', 'Mua ngay')])]);
  const pg = page('ec-site', [siteTop(cnt), h('div', 'ec-pg', [h('div', 'ec-gl', [img, thumbs]), info])]);
  pg.append(mwToast('Đã thêm vào giỏ hàng', tl, 5.5));
  return mwOut(chrome('nhathom.example/nen-nap-go-200g', pg, 'mw-win', 'Nến thơm nắp gỗ 200g | Nhà Thơm (mẫu)'), sc, tl, 6.4);
}

// the checkout of the website
export function ecCheckout(sc, tl) {
  const B = C.buyer, L = M.cart.lines, sh = M.cart.ship, sub = L.reduce((a, l) => a + l[2], 0);
  const name = mwField('Họ và tên', {req: true}), phone = mwField('Số điện thoại', {req: true}), addr = mwField('Địa chỉ giao hàng', {req: true, area: true});
  tl.type(name.v, B.name, 1, .7); tl.type(phone.v, B.phone, 1.8, .9); tl.type(addr.v, B.addr, 2.8, 1.6);
  const opt = (t, s, on) => h('div', 'ec-op' + (on ? ' on' : ''), [h('i', 0), h('span', 'mw-fl', t), h('b', 0, s)]);
  const o0 = opt(sh[0][0], ecp(sh[0][1]), false), o1 = opt(sh[1][0], ecp(sh[1][1]), true);
  tl.go(o0, 4.4, {px: .5, click: true}); tl.on(o0, 4.6, 'on'); tl.on(o1, 4.6, 'x');
  const ship = h('span', 0, ''), tot = h('b', 0, ''), pay = ['Khi nhận hàng', 'Chuyển khoản, QR', 'Thẻ'].map((t, i) => h('span', 'ec-pm' + (i === 1 ? ' on' : ''), t));
  tl.swap(ship, [{t: 0, text: ecp(sh[1][1])}, {t: 4.6, text: ecp(sh[0][1])}]);
  tl.swap(tot, [{t: 0, text: ecp(sub + sh[1][1])}, {t: 4.6, text: ecp(sub + sh[0][1])}]);
  const left = h('div', 'ec-ck', [
    h('div', 'ec-g2', [name, phone]), addr,
    h('div', 'ec-hd', 'Vận chuyển'), h('div', 'ec-ops', [o0, o1]),
    h('div', 'ec-hd', 'Thanh toán'), h('div', 'ec-pms', pay)]);
  const buy = mwBtn('Đặt hàng', 'p');
  mwPress(tl, buy, 5.5);
  const sum = h('div', 'ec-sm', [h('b', 'ec-hd', 'Đơn hàng của bạn'),
    ...L.map(([n, s, p], i) => h('div', 'ec-sl2', [mwPic(HUES[i ? 3 : 0], 28), h('div', 'mw-fl', [h('b', 0, n), h('small', 0, s)]), h('span', 0, ecp(p))])),
    h('div', 'ec-ln', [h('span', 0, 'Tạm tính'), h('span', 0, ecp(sub))]), h('div', 'ec-ln', [h('span', 0, 'Vận chuyển'), ship]), h('div', 'ec-ln big', [h('span', 0, 'Tổng cộng'), tot]), buy]);
  const pg = page('ec-site', [siteTop(null, true), h('div', 'ec-ckg', [left, sum])]);
  pg.append(mwToast('Đặt hàng thành công · mã ' + B.no, tl, 6.1));
  return mwOut(chrome('nhathom.example/thanh-toan', pg, 'mw-win', 'Thanh toán | Nhà Thơm (mẫu)'), sc, tl, 6.5);
}

// one list of orders for the three channels
export function ecOrders(sc, tl) {
  const btn = mwBtn('Nhận', 'o');
  const rows = C.inbox.map(([no, ch, cu, pr, tot, st, tn, ow]) => {
    const who = ow ? h('span', 'ec-ow', [h('i', 0, ow[0]), ow]) : flip(btn, h('span', 'ec-ow', [h('i', 0, 'M'), 'Mai']), tl, 5);
    return [h('span', 0, [h('b', 0, no), h('small', 0, [chn(ch)])]), h('span', 0, [h('b', 0, cu), h('small', 0, pr)]), ecp(tot), mwTag(st, tone[tn]), who];
  });
  const tb = mwTable([{h: 'Đơn', w: '1fr'}, {h: 'Khách, sản phẩm', w: '1.8fr'}, {h: 'Tổng', w: '.85fr', r: true}, {h: 'Trạng thái', w: '1.3fr'}, {h: 'Phụ trách', w: '.8fr'}], rows, {tl, t0: .6, step: .25, cls: 'ec-or'});
  const bad = C.inbox.findIndex(r => !r[7]);
  mwPick(tl, tb.rows[bad], 2.8, 0, 'cur', .3);
  mwPress(tl, btn, 4.5);
  const note = tl.at(mwNote('Đơn của ba kênh về một danh sách; mỗi đơn có người phụ trách.', 'info'), 5.6);
  const tabs = mwTabs([['Tất cả', C.inbox.length], ...C.names.map((n, i) => [n, C.inbox.filter(r => r[1] === i).length])], 0);
  const w = app({url: 'admin.nhathom.example/don-hang', title: 'Đơn hàng', sub: 'Website, Shopee, TikTok Shop', active: 'Đơn hàng', body: [tabs, mwCard(null, tb), note]});
  w.bd.append(mwToast('Đã giao đơn ' + C.inbox[bad][0] + ' cho Mai', tl, 5.1));
  return mwOut(w, sc, tl, 6.3);
}

// the parcel of one order
export function ecPack(sc, tl) {
  const P = C.pack, B = C.buyer;
  const lines = P.lines.map(([sku, nm, shelf, q], i) => {
    const n = h('div', 'ec-pk', [h('i', 'ec-bx', [ic('ok')]), mwPic(HUES[i ? 3 : 1], 26), h('div', 'mw-fl', [h('b', 0, nm.replace('Nến nắp gỗ 200g · ', '')), h('small', 0, sku)]), h('em', 0, shelf), h('b', 0, '×' + q)]);
    tl.at(n, .6 + i * .3); tl.on(n, 2.6 + i * .8, 'done');
    return n;
  });
  const pick = mwCard('Lấy hàng theo kệ', h('div', 'ec-pks', lines), {sub: 'đơn ' + B.no});
  const kv = [['Đơn vị vận chuyển', P.carrier], ['Dịch vụ', P.service], ['Mã vận đơn', P.code], ['Khối lượng', P.weight]].map(([k, v]) => h('div', 'ec-kv', [h('small', 0, k), h('b', 0, v)]));
  const ship = tl.at(mwCard('Vận chuyển', h('div', 'ec-kvs', kv)), 1.4);
  const label = tl.at(h('div', 'ec-lb', [h('div', 'ec-lt', [h('b', 0, P.carrier), h('span', 0, P.service)]), h('div', 'ec-bar'), h('b', 'ec-lc', P.code),
    h('div', 'ec-ll', [h('small', 0, 'Người nhận'), h('b', 0, B.name + ' · ' + B.phone), h('span', 0, B.addr)]), h('div', 'ec-ll', [h('small', 0, 'Hàng'), h('span', 0, P.lines.map(l => l[1].replace('Nến nắp gỗ 200g · ', 'Nến nắp gỗ 200g ') + ' ×' + l[3]).join(', ') + ' · ' + P.weight)])]), 3.4);
  mwPick(tl, label, 3.5, 0, 'cur', .3);
  const print = mwBtn('In nhãn', 'p', 'print');
  mwPress(tl, print, 4.8);
  const st = flip(mwTag('Chờ đóng gói', 'o'), mwTag('Đã đóng gói', 'g'), tl, 5.2);
  const w = app({url: 'admin.nhathom.example/don-hang/' + B.no, title: 'Đơn ' + B.no, sub: 'Đóng gói và vận chuyển', active: 'Đơn hàng', tools: h('span', 'ec-bt2', [st, print]), body: [h('div', 'ec-g3', [pick, ship]), label]});
  w.bd.append(mwToast('Đã in nhãn ' + P.code, tl, 5.4));
  return mwOut(w, sc, tl, 6.3);
}

// the money of the week, channel by channel
export function ecPay(sc, tl) {
  const Y = C.pay, sum = i => Y.reduce((a, r) => a + r[i], 0);
  const st = tl.at(mwStats([['Doanh thu', ecp(sum(1))], ['Phí các kênh', '−' + ecp(sum(2)), 'r'], ['Tiền nhận', ecp(sum(3)), 'g', sum(0) + ' đơn']]), .3);
  const rows = Y.map(([n, rev, fee, got, s], i) => [chn(i), String(n), ecp(rev), '−' + ecp(fee), h('b', 'ec-nt', ecp(got)), mwTag(s, s === 'Đã khớp' ? 'g' : 'o')]);
  const tb = mwTable([{h: 'Kênh', w: '1.25fr'}, {h: 'Đơn', w: '.45fr', r: true}, {h: 'Doanh thu', w: '1.1fr', r: true}, {h: 'Phí', w: '.9fr', r: true}, {h: 'Tiền nhận', w: '1.1fr', r: true}, {h: 'Đối soát', w: '.85fr'}], rows, {tl, t0: 1, step: .3, cls: 'ec-pay'});
  const tot = tl.at(h('div', 'ec-tot', [h('b', 0, 'Tổng tuần'), h('span', 0, String(sum(0))), h('span', 0, ecp(sum(1))), h('span', 0, '−' + ecp(sum(2))), h('b', 0, ecp(sum(3))), h('span')]), 2.4);
  mwPick(tl, tb.rows[1], 3.2, 4.4, 'cur', .3); mwPick(tl, tot, 4.6, 0, 'cur', .4);
  const exp = mwBtn('Xuất đối soát', 'o', 'download');
  mwPress(tl, exp, 5.2);
  const note = tl.at(mwNote('Tiền nhận = doanh thu trừ phí của kênh đó.', 'info'), 5.6);
  const w = app({url: 'admin.nhathom.example/thanh-toan', title: 'Thanh toán', sub: 'Đối soát theo kênh', active: 'Thanh toán', tools: exp, body: [st, mwCard('Theo kênh', [tb, tot], {sub: 'dữ liệu mẫu'}), note]});
  w.bd.append(mwToast('Đã xuất bảng đối soát 05–11/10', tl, 5.5));
  return mwOut(w, sc, tl, 6.4);
}

// the funnel of the website (GA4 events)
export function ecFunnel(sc, tl) {
  const F = M.funnel.site, steps = [['Xem sản phẩm', 'view_item', F.view_item], ['Thêm vào giỏ', 'add_to_cart', F.add_to_cart], ['Bắt đầu thanh toán', 'begin_checkout', F.begin_checkout], ['Đặt hàng', 'purchase', F.purchase]];
  const rows = steps.map(([t, ev, n], i) => tl.at(h('div', 'ec-fr', [h('span', 'ec-fn', [h('b', 0, t), h('small', 0, ev)]), h('div', 'ec-fb', [h('u', 0, null, {style: `width:${Math.max(4, Math.round(n / F.view_item * 100))}%`})]),
    h('span', 'ec-fv', [h('b', 0, nf(n)), h('small', 0, i ? rate(n, steps[i - 1][2]) + ' của bước trước' : '30 ngày')])]), .6 + i * .5));
  mwPick(tl, rows[2], 3.4, 4.6, 'cur', .3);
  const chart = mwCard('Từ xem tới đặt hàng', h('div', 'ec-fs', rows), {sub: '30 ngày · GA4', cls: 'grow'});
  const fail = tl.at(mwCard('Thanh toán lỗi', mwStats([['Lượt lỗi', String(F.payFail), 'r'], ['Trên số lượt thanh toán', rate(F.payFail, F.begin_checkout)]])), 4.5);
  mwPick(tl, fail, 4.9, 0, 'cur', .3);
  const note = tl.at(mwNote('Bước rơi nhiều nhất thì xem trước.', 'warn', 'warn'), 5.8);
  const w = app({url: 'admin.nhathom.example/bao-cao/website', title: 'Báo cáo', sub: 'Website', active: 'Báo cáo', body: [chart, fail, note]});
  return mwOut(w, sc, tl, 6.4);
}

// the week on three channels
export function ecWeek(sc, tl) {
  const D = C.days, tots = D.map((d, j) => C.perDay.reduce((a, r) => a + r[j], 0)), mx = Math.max(...tots), peak = tots.indexOf(mx);
  const sum = r => r.reduce((a, n) => a + n, 0), Y = C.pay;
  const st = tl.at(mwStats([['Đơn trong tuần', String(sum(tots))], ['Doanh thu', ecp(Y.reduce((a, r) => a + r[1], 0))], ['Tiền nhận sau phí', ecp(Y.reduce((a, r) => a + r[3], 0)), 'g']]), .3);
  const cols = D.map((d, j) => {
    const n = h('div', 'ec-dy' + (j === peak ? ' pk' : ''), [h('em', 0, String(tots[j])), h('div', 'ec-stk2', [2, 1, 0].map(i => h('i', 'ec-sg c' + i, null, {style: `flex:${C.perDay[i][j]}`})), {style: `height:${Math.round(tots[j] / mx * 100)}%`}), h('small', 0, d)]);
    return tl.at(n, .8 + j * .3);
  });
  const pin = tl.at(h('span', 'ec-pin', [ic('video'), 'Video TikTok lên']), 3.2);
  cols[peak].append(pin);
  mwPick(tl, cols[peak], 3.6, 5.2, 'cur', .4);
  const lg = h('div', 'ec-lg', C.names.map((n, i) => h('span', 0, [chn(i), h('b', 0, String(sum(C.perDay[i])))])));
  const chart = mwCard('Đơn mỗi ngày theo kênh', [h('div', 'ec-bars', cols), lg], {sub: C.days[0] + '–' + C.days[6], cls: 'grow'});
  const note = tl.at(mwNote('Ngày sau video, riêng TikTok Shop tăng.', 'info'), 5.8);
  const w = app({url: 'admin.nhathom.example/bao-cao', title: 'Tổng quan', sub: 'Tuần 05–11/10', active: 'Tổng quan', body: [st, chart, note]});
  return mwOut(w, sc, tl, 6.4);
}

export const mocks = {ecSit, ecSku, ecMap, ecStock, ecSearch, ecSite, ecCheckout, ecOrders, ecPack, ecPay, ecFunnel, ecWeek};
