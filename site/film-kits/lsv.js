// Film kit "lsv": the screens of the video "Tối ưu sản phẩm" (Thương mại điện tử): improving one listing of an orange marketplace, part by part: the quality score, the list of products, the title, the title in the results of the customer app,
// the photos, the gallery on a phone, the attributes, the variants, the combo, the description, the reviews and the score after. Builds on the library "mkwin" (skin "sp"). Sample data only (MK_SAMPLE.listing, .pdp, .setup); prefix ox-.
import {h, jar} from '../film-kit.js';
import {mwApp, mwPhone, mwIc, shp, mwBtn, mwTag, mwCard, mwNote, mwPic, mwItem, mwTabs, mwTable, mwField, mwRing, mwBar, mwTodo, mwPrice, mwSpTop, mwBuyBar, mwOut, mwPick, mwPress, mwToast, mwSide, mwLit, mwSideOut} from './mkwin.js';
import {MK_SAMPLE} from '../film-universe.js';

export const deps = ['mkwin', 'atoms'];

const M = MK_SAMPLE, ic = mwIc, L = M.listing, P = M.pdp, C = M.setup.cat;
const app = o => mwApp('sp', {tab: 'Kênh Người Bán', active: 'Quản Lý Sản Phẩm', ...o});
// two nodes in one place: the first until t, the second from t on (nothing moves when they swap)
const flip = (a, b, tl, t) => { tl.on(a, t, 'gone'); return h('span', 'ox-pr', [a, tl.at(b, t)]); };
const words = t => t.trim().split(/\s+/).length;
// the category of the candle, as a line
const path = () => h('div', 'ox-path', [ic('ok'), h('span', 0, [C.l1[C.pick[0]], ' › ', C.l2[C.pick[1]], ' › ', h('b', 0, C.l3[C.pick[2]])])]);

// the situation: the score of one listing and what is missing
export function oxSit(sc, tl) {
  const rows = [...L.issues.map(([t, s]) => ['bad', t, s]), ...L.ok.map(([t, s]) => ['good', t, s])].map(([k, t, s], i) =>
    tl.at(h('div', 'ox-is', [h('i', 'ox-ib ' + k, [ic(k === 'bad' ? 'warn' : 'ok')]), h('div', 'ox-tx', [h('b', 0, t), h('small', 0, s)]), k === 'bad' ? mwTag('Cần sửa', 'r') : mwTag('Đã có', 'g')]), .6 + i * .2));
  rows.slice(0, L.issues.length).forEach((r, i) => mwPick(tl, r, 2.4 + i * .8, 2.4 + i * .8 + .75, 'hl'));
  const ring = tl.at(mwRing(L.score[0], String(L.score[0]), '/100', 84), .3);
  const left = mwCard('Điểm chất lượng', h('div', 'ox-rg', [ring, h('b', 0, 'Cần cải thiện'), h('small', 0, L.issues.length + ' phần chưa đạt')]));
  const right = mwCard('Từng phần của trang sản phẩm', h('div', 'ox-iss', rows));
  const top = mwCard(null, mwItem(L.list[0][1], L.title[0], L.list[0][3] + ' lượt xem · ' + L.list[0][4] + ' đơn trong 30 ngày', 30));
  const note = tl.at(mwNote('Mỗi phần chưa đạt là một việc nhỏ cần sửa.', 'warn', 'warn'), 5.5);
  const w = app({url: 'banhang.shopee.vn/portal/product/quality', title: 'Chất lượng nội dung', sub: 'Một sản phẩm', body: [top, h('div', 'ox-g2', [left, right]), note]});
  return mwOut(w, sc, tl, 6.3);
}

// the list of products: the weakest one first
export function oxPick(sc, tl) {
  const tabs = mwTabs([['Tất cả', L.list.length], ['Cần cải thiện', 1], ['Đang bán', L.list.length]], 0);
  const edit = mwBtn('Chỉnh sửa', 'o', 'edit');
  const cell = s => h('span', 'ox-sc', [mwBar(s, s < 50 ? 'r' : s < 80 ? 'y' : 'g'), h('b', 0, String(s))]);
  const tb = mwTable([{h: 'Sản phẩm', w: '2.2fr'}, {h: 'Điểm chất lượng', w: '1.3fr'}, {h: 'Xem (30 ngày)', w: '.9fr', r: true}, {h: 'Đơn', w: '.5fr', r: true}, {h: 'Thao tác', w: '.9fr'}],
    L.list.map(([nm, hue, s, v, o], i) => [mwItem(hue, nm, 'Đang bán', 28), cell(s), String(v), String(o), i === 0 ? edit : h('span', 'ox-lk', 'Chỉnh sửa')]), {tl, t0: .4, step: .2});
  mwPick(tl, tb.rows[0], 1.8, 0, 'cur', .5);
  mwPress(tl, edit, 4.4);
  const sort = tl.at(h('div', 'ox-sb', [ic('filter'), 'Sắp xếp: điểm thấp trước']), .3);
  const note = tl.at(mwNote('Bắt đầu từ món có điểm thấp nhất.', 'info'), 3);
  const w = app({url: 'banhang.shopee.vn/portal/product/list/all', title: 'Sản phẩm của tôi', sub: L.list.length + ' sản phẩm', body: [tabs, mwCard(null, [sort, tb]), note]});
  w.bd.append(mwToast('Mở trang chỉnh sửa sản phẩm', tl, 4.9));
  return mwOut(w, sc, tl, 6.3);
}

// the title: the old one is replaced by one that says what the product is
export function oxTitle(sc, tl) {
  const [a, b] = L.title, T0 = 1.9, D = 2.6;
  const f = mwField('Tên sản phẩm', {req: true}), old = h('span', 'ox-old', a);
  f.box.insertBefore(old, f.v);
  tl.on(old, 1.2, 'sel'); tl.on(old, 1.7, 'gone');
  tl.type(f.v, b, T0, D);
  mwPick(tl, f.box, 1, 5, 'cur', .3);
  const cnt = h('b', 0, a.length + '/120');
  tl.swap(cnt, [{t: 0, text: a.length + '/120'}, {t: T0 + D * .5, text: Math.round(b.length / 2) + '/120'}, {t: T0 + D, text: b.length + '/120'}]);
  const chips = L.parts.map(([p, s]) => { const c = h('span', 'ox-pt', [ic('ok'), p]); tl.on(c, T0 + D * (b.indexOf(s) + s.length) / b.length, 'on'); return c; });
  const save = mwBtn('Lưu và đăng', 'p');
  mwPress(tl, save, 5.6);
  const card = mwCard('Tên sản phẩm', h('div', 'ox-fm', [f, h('div', 'ox-cn', [h('span', 0, 'Một tên rõ nói được loại, chất liệu, mùi và khối lượng'), cnt])]));
  const w = app({url: 'banhang.shopee.vn/portal/product/123456', title: 'Chỉnh sửa sản phẩm', sub: 'Tên sản phẩm', tools: save, body: [card, mwCard('Một tên tốt có', h('div', 'ox-pts', chips)), mwCard('Ngành hàng', path())]});
  w.bd.append(mwToast('Đã lưu tên sản phẩm', tl, 6));
  return mwOut(w, sc, tl, 6.4);
}

// the title in the results of the customer app: the words the customer typed are in the name
export function oxSearch(sc, tl) {
  const qw = L.query.split(' '), top = mwSpTop('', {back: true, cam: true});
  tl.type(top.v, L.query, .4, 1.3);
  const mark = t => t.split(' ').map((w, i) => (i ? [' '] : []).concat(qw.includes(w.replace(',', '').toLowerCase()) ? [h('b', 'ox-mt', w)] : [w])).flat();
  const rows = L.serp.map(([t, now, was, sold, hue], i) => {
    const name = i === 2 ? flip(h('div', 'ox-rn', mark(L.title[0])), h('div', 'ox-rn', mark(t)), tl, 3.6) : h('div', 'ox-rn', mark(t));
    return tl.at(h('div', 'ox-rs', [mwPic(hue, 58), h('div', 'ox-rb', [name, mwPrice('sp', now, was), h('small', 0, 'Đã bán ' + sold)])]), 1.9 + i * .25);
  });
  mwPick(tl, rows[2], 2.9, 0, 'cur', .5);
  const head = tl.at(h('div', 'ox-rc', ['Kết quả cho ', h('b', 0, '“' + L.query + '”')]), 1.7);
  const ph = mwPhone('sp', [head, h('div', 'ox-rl', rows)], {top});
  const side = mwSide([['search', 'Từ khách gõ', 'Tên nên có đúng những từ này'], ['tag', 'Tên rõ món', 'Khách biết ngay đây là gì'], ['wallet', 'Giá và số đã bán', 'Khách so sánh cả danh sách']], tl, 2.4, 1);
  mwLit(side, 0, 3.7, 4.8); mwLit(side, 1, 4.9, 5.9); mwLit(side, 2, 6);
  return mwSideOut(ph, side, sc, tl, 6.5);
}

// the photos: five slots, each with what it should show
export function oxPhoto(sc, tl) {
  const n = L.photos.length;
  const slots = L.photos.map(([lb, how, hue], i) => {
    const t = 1.2 + (i - 1) * .9, pic = mwPic(hue, 74), emp = h('i', 'ox-em', [ic('plus')]);
    if (i) tl.go(emp, t, {click: true, px: .4});
    return h('div', 'ox-ps', [i ? flip(emp, pic, tl, t + .45) : pic, h('b', 0, lb), h('small', 0, how)]);
  });
  const card = mwCard('Hình ảnh sản phẩm', h('div', 'ox-pg', slots), {sub: '1/' + n + ' ảnh'});
  tl.swap(card.querySelector('.mw-ct small'), Array.from({length: n}, (_, i) => ({t: i ? 1.65 + (i - 1) * .9 : 0, text: (i + 1) + '/' + n + ' ảnh'})));
  const guide = tl.at(mwCard('Gợi ý chụp ảnh', h('div', 'ox-gd', [['Vuông 1:1', 'Cắt đúng khung'], ['Nền sạch', 'Không đồ thừa'], ['Rõ nét', 'Đủ sáng']].map(([a, b]) => h('div', 0, [h('b', 0, [ic('ok'), a]), h('small', 0, b)])))), 5);
  const save = mwBtn('Lưu và đăng', 'p');
  mwPress(tl, save, 5.9);
  const w = app({url: 'banhang.shopee.vn/portal/product/123456', title: 'Chỉnh sửa sản phẩm', sub: 'Hình ảnh', tools: save, body: [card, guide]});
  w.bd.append(mwToast('Đã lưu hình ảnh', tl, 6.2));
  return mwOut(w, sc, tl, 6.5);
}

// the gallery on a phone: the five photos one after the other
export function oxGallery(sc, tl) {
  const T = [0, 1.6, 2.8, 4, 5.2], n = L.photos.length;
  const frames = L.photos.map(([lb, , hue], i) => { const f = h('div', 'mw-hero ox-fr', [jar(hue), h('span', 'ox-fl', lb)]); return i ? tl.at(f, T[i]) : f; });
  const cn = h('span', 'ox-gc', '1/' + n);
  tl.swap(cn, T.map((t, i) => ({t, text: (i + 1) + '/' + n})));
  const gl = h('div', 'ox-gl', [...frames, cn, h('div', 'ox-hb', [ic('back'), h('span', 'mw-fl'), ic('cart'), ic('dots')])]);
  const ths = L.photos.map(([, , hue], i) => {
    const b = h('i', 'ox-tb', [mwPic(hue, 42)]);
    if (i) tl.go(b, T[i] - .3, {click: true, px: .5});
    tl.on(b, T[i], 'on'); if (i < n - 1) tl.on(b, T[i + 1], 'off');
    return b;
  });
  const price = h('div', 'mw-pr ox-pc', [h('b', 0, shp(P.price)), h('s', 0, shp(P.was)), h('em', 0, '-' + P.off + '%')]);
  const info = h('div', 'ox-pi', [h('div', 'ox-tbs', ths), price, h('div', 'ox-nm', P.name), h('div', 'ox-rw', [ic('truck'), h('span', 0, P.ship)])]);
  const bar = mwBuyBar([['chat', 'Chat', 'i'], ['cart', 'Thêm vào giỏ', 'o']]);
  bar.append(h('span', 'mw-bbi p', 'Mua ngay'));
  const ph = mwPhone('sp', [gl, info], {bar});
  const side = mwSide([['image', 'Ảnh bìa', 'Món hiện rõ ngay ô đầu'], ['eye', 'Ảnh đang đốt', 'Thấy lửa, thấy cách dùng'], ['box', 'Ảnh đóng gói', 'Biết nhận hàng ra sao']], tl, .3, .5);
  mwLit(side, 0, .4, T[1]); mwLit(side, 1, T[1] + .1, T[2]); mwLit(side, 2, T[4] + .1);
  return mwSideOut(ph, side, sc, tl, 6.5);
}

// the attributes: three of the five were empty
export function oxAttr(sc, tl) {
  const n = L.attrs.length, fill = [{t: 0, text: L.attrs.filter(a => a[2]).length + '/' + n + ' mục'}];
  let have = L.attrs.filter(a => a[2]).length, t = 1.1;
  const fields = L.attrs.map(([nm, val, had], i) => {
    const f = mwField(nm, {sel: i === 1 || i === 3, value: had ? val : '', req: i < 3});
    if (had) return h('div', 'ox-af', [f, mwTag('Đủ', 'g')]);
    const D = .4 + val.length * .04, tag = flip(mwTag('Thiếu', 'r'), mwTag('Đủ', 'g'), tl, t + D + .1);
    tl.type(f.v, val, t, D); mwPick(tl, f.box, t - .1, t + D + .3, 'cur', .2);
    fill.push({t: t + D + .1, text: ++have + '/' + n + ' mục'});
    t += D + .45;
    return h('div', 'ox-af', [f, tag]);
  });
  const card = mwCard('Thông tin chi tiết', h('div', 'ox-fm2', fields), {sub: '2/' + n + ' mục'});
  tl.swap(card.querySelector('.mw-ct small'), fill);
  const note = tl.at(mwNote('Điền đủ để khách lọc theo mùi hương, khối lượng.', 'info'), t + .1);
  const save = mwBtn('Lưu và đăng', 'p');
  mwPress(tl, save, 5.8);
  const w = app({url: 'banhang.shopee.vn/portal/product/123456', title: 'Chỉnh sửa sản phẩm', sub: 'Thuộc tính', tools: save, body: [card, mwCard('Ngành hàng', path()), note]});
  w.bd.append(mwToast('Đã lưu thuộc tính', tl, 6.1));
  return mwOut(w, sc, tl, 6.5);
}

// the variants: a picture, a price and a stock for each size; what the customer sees
export function oxVariant(sc, tl) {
  const V = P.variants, hues = [44, 34, 20], pk = 1;
  const rows = V.map(([nm, price, stock], i) => [
    h('div', 'ox-vn', [flip(h('i', 'ox-em s', [ic('plus')]), mwPic(hues[i], 24), tl, 1.7 + i * .7), h('b', 0, nm)]),
    price ? shp(price) : '—', stock ? String(stock) : h('span', 'ox-zero', '0')]);
  const tb = mwTable([{h: 'Phân loại', w: '1.4fr'}, {h: 'Giá', w: '1fr', r: true}, {h: 'Kho', w: '.7fr', r: true}], rows, {tl, t0: .4, step: .2});
  [0, 1, 2].forEach(i => tl.go(tb.rows[i], 1.4 + i * .7, {px: .15}));
  const chips = V.map(([nm, price]) => h('span', 'ox-vc' + (price ? '' : ' dis'), nm));
  chips[0].classList.add('on'); tl.on(chips[0], 4, 'off'); tl.on(chips[pk], 4, 'on');
  tl.go(chips[pk], 3.7, {click: true, px: .5});
  const view = (i) => h('div', 'ox-vv', [mwPic(hues[i], 50), h('div', 0, [h('b', 0, shp(V[i][1])), h('small', 0, 'Còn ' + V[i][2] + ' sản phẩm')])]);
  const pv = mwCard('Khách thấy', h('div', 'ox-vp', [flip(view(0), view(pk), tl, 4), h('div', 'ox-vcs', chips)]));
  mwPick(tl, chips[2], 5, 0, 'cur', .5);
  const note = tl.at(mwNote('Phân loại hết hàng hiện mờ, khách không chọn được.', 'info'), 5.4);
  const save = mwBtn('Lưu và đăng', 'p');
  mwPress(tl, save, 6);
  const w = app({url: 'banhang.shopee.vn/portal/product/123456', title: 'Chỉnh sửa sản phẩm', sub: 'Phân loại hàng', tools: save, body: [h('div', 'ox-g2 w', [mwCard('Phân loại hàng', tb, {sub: 'ảnh riêng cho từng loại'}), pv]), note]});
  return mwOut(w, sc, tl, 6.5);
}

// the combo: buy two, buy three
export function oxBundle(sc, tl) {
  const K = L.combo, yr = '/2026';
  const f1 = mwField('Tên combo', {req: true, hint: 'Khách thấy tên này trên trang sản phẩm'}), f2 = mwField('Bắt đầu', {req: true}), f3 = mwField('Kết thúc', {req: true});
  tl.type(f1.v, K.name, 1, .7); tl.type(f2.v, K.from + yr, 1.9, .5); tl.type(f3.v, K.to + yr, 2.5, .5);
  mwPick(tl, f1.box, .9, 1.9, 'cur', .2); mwPick(tl, f2.box, 1.9, 2.5, 'cur', .2); mwPick(tl, f3.box, 2.5, 3.1, 'cur', .2);
  const item = tl.at(mwItem(34, P.name.split(',')[0], 'Giá ' + shp(P.price) + ' · còn ' + P.variants[1][2], 30), 3);
  const left = mwCard('Thông tin combo', h('div', 'ox-fm1', [f1, h('div', 'ox-r2', [f2, f3]), h('div', 'ox-pd', [h('small', 0, 'Sản phẩm trong combo'), item])]));
  const tiers = K.tiers.map(([lb, pc], i) => {
    const v = h('span', 'mw-v'), t = 3.6 + i * .9;
    tl.type(v, String(pc), t + .3, .3);
    return tl.at(h('div', 'ox-tr', [h('b', 0, lb), h('span', 0, 'giảm'), h('div', 'mw-in', [v]), h('span', 0, '%')]), t);
  });
  const sum = tl.at(mwNote('Khách thấy: ' + K.tiers.map(([lb, pc]) => lb.toLowerCase() + ' giảm ' + pc + '%').join(' · '), 'ok', 'ok'), 5.2);
  const right = mwCard('Mức giảm', h('div', 'ox-tre', [...tiers, sum]));
  const ok = mwBtn('Xác nhận', 'p');
  mwPress(tl, ok, 5.9);
  const w = app({url: 'banhang.shopee.vn/portal/marketing/bundle/new', title: 'Tạo combo khuyến mãi', sub: 'Mua nhiều giảm nhiều', active: 'Kênh Marketing', tools: ok, body: h('div', 'ox-g2 e', [left, right])});
  w.bd.append(mwToast('Đã tạo combo ' + K.name, tl, 6.2));
  return mwOut(w, sc, tl, 6.5);
}

// the description: the old line is replaced by three short blocks
export function oxDesc(sc, tl) {
  const old = h('p', 'ox-old', L.short);
  tl.on(old, .8, 'sel'); tl.on(old, 1.3, 'gone');
  const fill = [{t: 0, text: words(L.short) + ' từ'}, {t: 1.3, text: '0 từ'}];
  let sum = 0;
  const blocks = L.desc.map(([hd, body], i) => {
    const t = 1.4 + i * 1.45, bv = h('span', 'ox-bt');
    tl.type(bv, body, t + .1, 1.2);
    sum += words(body); fill.push({t: t + 1.3, text: sum + ' từ'});
    return tl.at(h('div', 'ox-bl', [h('b', 0, hd), bv]), t);
  });
  const tbar = h('div', 'ox-tbar', [h('b', 0, 'B'), h('i', 0, 'I'), ic('list'), ic('link'), ic('image')]);
  const card = mwCard('Mô tả sản phẩm', h('div', 'ox-ed', [tbar, old, ...blocks]), {sub: words(L.short) + ' từ'});
  tl.swap(card.querySelector('.mw-ct small'), fill);
  mwPick(tl, card.lastChild, 1.2, 5.7, 'cur', .15);
  const note = tl.at(mwNote('Mỗi ý một đoạn ngắn: đặc điểm, cách dùng, lưu ý.', 'info'), 5.8);
  const save = mwBtn('Lưu và đăng', 'p');
  mwPress(tl, save, 6.1);
  const w = app({url: 'banhang.shopee.vn/portal/product/123456', title: 'Chỉnh sửa sản phẩm', sub: 'Mô tả', tools: save, body: [card, note]});
  w.bd.append(mwToast('Đã lưu mô tả', tl, 6.4));
  return mwOut(w, sc, tl, 6.6);
}

// the reviews: the three-star one gets an answer
export function oxReview(sc, tl) {
  const R = L.reviews, tabs = mwTabs([['Tất cả', R.length], ['Chưa trả lời', 1]], 0);
  const stars = k => h('span', 'ox-sr', [0, 1, 2, 3, 4].map(i => h('i', i < k ? 'on' : '', [ic('star')])));
  const card = ([who, k, text, ago], i) => h('div', 'ox-rv', [
    h('div', 'ox-rh', [h('i', 'mw-sa', who.split(' ').pop()[0]), h('div', 'ox-rw2', [h('b', 0, who), stars(k)]), h('small', 0, ago), i ? flip(mwTag('Chưa trả lời', 'o'), mwTag('Đã trả lời', 'g'), tl, 5.6) : mwTag('Đã trả lời', 'g')]),
    h('p', 0, text), h('small', 0, 'Nến thơm sáp đậu nành nắp gỗ 200g · phân loại 200g')]);
  const rv = R.map((r, i) => tl.at(card(r, i), .4 + i * .3));
  const v = h('span', 'mw-v'), area = h('div', 'mw-in area', [v]);
  tl.type(v, L.reply, 2.8, 2.4);
  mwPick(tl, rv[1], 1.2, 2.6, 'cur', .5); mwPick(tl, area, 2.7, 5.3, 'cur', .2);
  const send = mwBtn('Gửi', 'p');
  mwPress(tl, send, 5.4);
  const compose = h('div', 'ox-cmp', [h('small', 0, 'Trả lời ' + R[1][0]), area, h('div', 'ox-cb', [send])]);
  const posted = h('div', 'ox-pst', [h('b', 0, 'Phản hồi của người bán'), h('p', 0, L.reply)]);
  const reply = tl.at(h('div', 'ox-ry', [flip(compose, posted, tl, 5.7)]), 2.3);
  const w = app({url: 'banhang.shopee.vn/portal/customer-service/rating', title: 'Quản lý đánh giá', sub: 'Của sản phẩm', active: 'Chăm Sóc Khách Hàng', body: [tabs, rv[0], rv[1], reply]});
  w.bd.append(mwToast('Đã gửi phản hồi', tl, 6));
  return mwOut(w, sc, tl, 6.5);
}

// the score after: every part, before and after
export function oxScore(sc, tl) {
  const [a, b] = L.score;
  const ring = flip(mwRing(a, String(a), '/100', 84), mwRing(b, String(b), '/100', 84), tl, 2.4);
  const state = flip(mwTag('Cần cải thiện', 'o'), mwTag('Tốt', 'g'), tl, 2.4);
  const left = mwCard('Điểm chất lượng', h('div', 'ox-rg', [ring, state, h('small', 0, 'Nến thơm sáp đậu nành 200g')]));
  const tb = mwTable([{h: 'Phần', w: '1.3fr'}, {h: 'Trước', w: '1fr'}, {h: 'Sau', w: '1fr'}],
    L.checks.map(([nm, x, y], i) => [nm, mwTag(x, x === y ? '' : 'r'), tl.at(mwTag(y, x === y ? '' : 'g'), 2.4 + i * .3)]), {tl, t0: .4, step: .2});
  [0, 1, 2, 3].forEach(i => mwPick(tl, tb.rows[i], 2.4 + i * .3, 2.4 + i * .3 + .5, 'cur', .5));
  const todo = tl.at(mwCard('Việc còn lại', mwTodo(L.todo, false, 'Chưa có video cho món này')), 4.8);
  const w = app({url: 'banhang.shopee.vn/portal/product/quality', title: 'Chất lượng nội dung', sub: 'Sau khi sửa', body: [h('div', 'ox-g2', [left, mwCard('So sánh trước và sau', tb)]), todo]});
  w.bd.append(mwToast('Đã lưu thay đổi', tl, 5.7));
  return mwOut(w, sc, tl, 6.4);
}

export const mocks = {oxSit, oxPick, oxTitle, oxSearch, oxPhoto, oxGallery, oxAttr, oxVariant, oxBundle, oxDesc, oxReview, oxScore};
