// Film kit "ttsv": the screens of the video "TikTok Shop" in the group Thương mại điện tử, drawn in code (the made-up shop "Nhà Thơm (mẫu)"): the seller centre in a browser window (home with the orders by
// hour after a video, the script of the clip, the product tied to each video, the SKU table, the questions under a video, the orders to hand over, the settlement, the score of the shop) and the customer
// phone (the video feed with the cart bubble, the product page, the shop page, a LIVE room). It builds on the library "mkwin" (skin "tt": pink-red, black dark mode, straight corners). Nothing is downloaded:
// the logo and the icons are drawn approximations. Sample data only (MK_SAMPLE.tt, .surge, .script, .attach, .askVideo, .sku, .stock); every window and phone carries the "dựng lại · dữ liệu mẫu" badge. Prefix ts-.
import {h, jar, nf} from '../film-kit.js';
import {chrome} from './core.js';
import {avatar} from './atoms.js';
import {mwApp, mwPhone, mwIc, ttp, mwBtn, mwTag, mwCard, mwNote, mwPic, mwTabs, mwTable, mwStats, mwField, mwTodo, mwRing, mwPick, mwPress, mwToast, mwSide, mwLit, mwSideOut, mwOut} from './mkwin.js';
import {MK_SAMPLE} from '../film-universe.js';

export const deps = ['mkwin', 'atoms'];

const M = MK_SAMPLE, ic = mwIc;
const T = M.tt, P = M.pdp;
const HUES = [34, 150, 265, 340];
const app = o => mwApp('tt', {tab: 'Seller Center', ...o});
const NAME = 'Nến nắp gỗ 200g';

/* ---------- the situation: orders come in waves after a video, and three things slip through ---------- */
export function tsSit(sc, tl) {
  const U = M.surge, F = M.funnel.video, mx = Math.max(...U.orders);
  const st = tl.at(mwCard('Video “' + M.script.title + '”', mwStats([['Lượt xem', nf(F.view)], ['Bấm vào giỏ', nf(F.tap)], ['Đơn đặt', nf(F.order), 'k'], ['Hoàn thành', nf(F.done), 'g']]), {sub: '7 ngày gần nhất'}), .3);
  const bars = U.orders.map((n, i) => tl.at(h('div', 'ts-bar' + (i > U.at ? ' up' : '') + (i === U.at ? ' vid' : ''), [h('em', 0, String(n)), h('i', 0, null, {style: `--hh:${Math.round(n / mx * 100)}%`}), h('small', 0, U.hours[i])]), .7 + i * .2));
  const pin = tl.at(h('span', 'ts-pin', [ic('video'), 'Video lên 13:00']), 2.2);
  bars[U.at].append(pin);
  const chart = mwCard('Đơn theo giờ', h('div', 'ts-ch', bars), {sub: 'hôm nay', cls: 'grow'});
  const tips = [['video', 'Một video gắn sai sản phẩm', '“Quà tân gia” đang gắn khuếch tán'], ['chat', 'Một câu hỏi lặp lại ba lần', 'Nến này đốt được bao lâu?'], ['box', 'Một mẫu đã hết hàng', 'Nến trắng 200g vẫn hiện trong giỏ']]
    .map(([i, t, s], j) => tl.at(h('div', 'ts-tp', [h('i', 0, [ic(i)]), h('span', 'mw-fl', [h('b', 0, t), h('small', 0, s)]), mwBtn('Xem', 'o')]), 3 + j * .4));
  tips.forEach((t, j) => mwPick(tl, t, 4 + j * .7, 4.6 + j * .7, 'cur', .4));
  const side = mwCard('Cần chú ý', h('div', 'ts-tps', tips), {cls: 'grow'});
  const note = tl.at(mwNote('Đơn tăng ngay sau video, nên ba việc nhỏ này dễ bị trôi.', 'warn', 'warn'), 5.5);
  const w = app({url: 'seller-vn.tiktok.com/homepage', title: 'Trang chủ', sub: 'Tổng quan hôm nay', active: 'Trang chủ', body: [st, h('div', 'ts-r2', [chart, side]), note]});
  return mwOut(w, sc, tl, 6.2);
}

/* ---------- the feed: a clip, the cart bubble under it ---------- */
export function tsFeed(sc, tl) {
  const C = T.clip;
  const vid = h('div', 'mw-hero ts-vid', [jar(34)]);
  const rail = h('div', 'ts-rail', [h('i', 'ts-av', [h('b', 0, 'N'), h('u', 0, '+')]), ...[['heart', C.likes], ['chat', C.talks], ['star', C.saves], ['share', C.shares]].map(([i, t]) => h('span', 0, [ic(i), h('small', 0, t)]))]);
  const top = h('div', 'ts-top', [h('span', 0, 'Đang theo dõi'), h('b', 0, 'Đề xuất'), ic('search')]);
  const bub = tl.at(h('div', 'ts-bub', [mwPic(34, 26), h('div', 'mw-fl', [h('b', 0, NAME), h('small', 0, ttp(P.price))]), h('span', 'ts-bx', 'Mua')]), 2.4);
  const info = h('div', 'ts-inf', [h('b', 0, '@nhathom_official'), h('span', 0, M.script.title + ' ' + C.tag), h('small', 0, [ic('note'), 'Âm thanh gốc · nhathom_official'])]);
  const bar = h('div', 'ts-tabs', ['Trang chủ', 'Cửa hàng', '+', 'Hộp thư', 'Hồ sơ'].map((t, i) => h('span', i === 0 ? 'on' : (i === 2 ? 'pl' : ''), t)));
  const ph = mwPhone('tt', [vid, top, rail, h('div', 'ts-bt', [info, bub])], {dark: true, bar});
  tl.go(bub, 4.4, {click: true, px: .45}); tl.on(bub, 4.6, 'press');
  const side = mwSide([['video', 'Video là cửa vào', 'Khách thấy món đang được dùng'], ['cart', 'Giỏ gắn dưới video', 'Tên và giá hiện ngay, chạm để mua'], ['heart', 'Thích, bình luận, lưu', 'Dấu hiệu khách quan tâm']], tl, 1.6, 1);
  mwLit(side, 0, 1.8, 2.8); mwLit(side, 1, 4.4);
  return mwSideOut(ph, side, sc, tl, 6.4);
}

/* ---------- the product page: the price, a voucher to save, the clips about the product ---------- */
export function tsProduct(sc, tl) {
  const hero = h('div', 'mw-hero ts-hero', [jar(34), h('span', 'ts-cn', '1/6'), h('span', 'ts-pl', [ic('play')])]);
  const bar = h('div', 'ts-hb', [ic('back'), h('span', 'mw-fl'), ic('share'), ic('cart')]);
  const save = h('span', 'ts-sv', '');
  tl.swap(save, [{t: 0, text: 'Lưu'}, {t: 3.6, text: 'Đã lưu'}]);
  const vc = tl.at(h('div', 'ts-vc', [ic('ticket'), h('span', 'mw-fl', 'Giảm 20k cho đơn từ 300k'), save]), 1);
  const info = h('div', 'ts-pi', [h('div', 'mw-pr ts-pp', [h('b', 0, ttp(P.price)), h('s', 0, ttp(P.was)), h('em', 0, '-' + P.off + '%')]), vc,
    h('div', 'ts-nm', P.name), h('div', 'ts-rt', [h('span', 0, [ic('star'), P.rating + ' (' + P.reviews + ')']), h('span', 0, 'Đã bán ' + P.sold)]),
    h('div', 'ts-rw', [ic('truck'), h('span', 0, P.ship)])]);
  const clips = tl.at(h('div', 'ts-cl', [h('b', 0, 'Video về sản phẩm'), h('div', 0, [34, 150, 265].map((hue, i) => h('i', 'mw-hero', [jar(hue), h('em', 0, ['24k', '9,6k', '3,2k'][i])])))]), 1.8);
  const buy = h('span', 'mw-bbi p', 'Mua ngay');
  const bb = h('div', 'mw-bb', [h('span', 'mw-bbi i', [ic('store'), 'Cửa hàng']), h('span', 'mw-bbi i', [ic('chat'), 'Chat']), h('span', 'mw-bbi o', 'Thêm vào giỏ'), buy]);
  const ph = mwPhone('tt', [hero, bar, info, clips], {bar: bb});
  tl.go(save, 3.2, {click: true, px: .5});
  mwPick(tl, clips, 4.4, 5.3, 'cur', .3);
  tl.go(buy, 5.6, {click: true}); tl.on(buy, 5.8, 'press');
  const side = mwSide([['image', 'Ảnh và video sản phẩm', 'Xem mẫu thật trước khi mua'], ['ticket', 'Voucher của shop', 'Lưu ngay trên trang sản phẩm'], ['play', 'Video về sản phẩm', 'Xem lại clip đã dẫn khách tới đây']], tl, 1.8, 1);
  mwLit(side, 1, 3.2, 4.3); mwLit(side, 2, 4.4, 5.5);
  return mwSideOut(ph, side, sc, tl, 6.5);
}

/* ---------- the shop page: numbers, follow, tabs, the shelf ---------- */
export function tsShop(sc, tl) {
  const sh = T.shop;
  const follow = h('span', 'ts-fo', '');
  tl.swap(follow, [{t: 0, text: 'Theo dõi'}, {t: 3.5, text: 'Đang theo dõi'}]); tl.on(follow, 3.5, 'on');
  const head = tl.at(h('div', 'ts-sh', [h('div', 'ts-sb'), h('div', 'ts-sr', [h('i', 'ts-sa', [h('b', 0, 'N')]), h('div', 'mw-fl', [h('b', 0, 'nhathom_official'), h('small', 0, 'Nhà Thơm (mẫu) · nến thơm thủ công')]), follow])]), .3);
  const nums = tl.at(h('div', 'ts-s3', [[sh.follow, 'Người theo dõi'], [sh.rating + ' ★', 'Đánh giá shop'], [sh.sold, 'Đã bán']].map(([a, b]) => h('div', 0, [h('b', 0, a), h('small', 0, b)]))), .8);
  const tabs = tl.at(h('div', 'mw-ftb', ['Cửa hàng', 'Video', 'LIVE'].map((t, i) => h('span', i === 0 ? 'on' : '', t))), 1.2);
  const cards = M.search.rows.map((r, i) => tl.at(mwCardPT(i, r), 1.6 + i * .3));
  const ph = mwPhone('tt', [head, nums, tabs, h('div', 'mw-gd', cards)], {});
  tl.go(follow, 3.1, {click: true, px: .5});
  mwPick(tl, cards[0], 4.6, 0, 'cur', .5);
  const side = mwSide([['store', 'Trang cửa hàng', 'Số theo dõi, đánh giá, đã bán'], ['video', 'Video và LIVE', 'Cùng một nơi với sản phẩm'], ['tag', 'Sản phẩm của shop', 'Chạm vào là xem trang sản phẩm']], tl, 1.8, 1);
  mwLit(side, 0, 3.1, 4.2); mwLit(side, 2, 4.6);
  return mwSideOut(ph, side, sc, tl, 6.4);
}
const mwCardPT = (i, r) => h('div', 'mw-pd', [h('div', 'mw-pi', [jar(HUES[i])]), h('div', 'mw-pn', r[0]), h('div', 'mw-pr', [h('b', 0, ttp(r[1])), r[2] ? h('s', 0, ttp(r[2])) : null]), h('div', 'mw-pm', [h('span', 0, [ic('star'), r[3]]), h('span', 0, 'Đã bán ' + r[4])])]);

/* ---------- a LIVE room: the questions run past, one product is pinned ---------- */
export function tsLive(sc, tl) {
  const L = T.live;
  const vid = h('div', 'mw-hero ts-vid', [jar(34)]);
  const top = h('div', 'ts-lt', [h('i', 'ts-sa', [h('b', 0, 'N')]), h('div', 0, [h('b', 0, 'nhathom_official'), h('small', 0, L.likes + ' lượt thích')]), h('span', 'ts-fo on', 'Theo dõi'), h('span', 'mw-fl'), h('span', 'ts-vw', [ic('eye'), L.viewers]), ic('close')]);
  const cm = M.askVideo.map(([n, , t], i) => tl.at(h('div', 'ts-cm', [h('b', 0, n), h('span', 0, t)]), 1 + i * .65));
  const buy = h('span', 'ts-bx', 'Mua');
  const pin = tl.at(h('div', 'ts-pn', [h('i', 'ts-no', '1'), mwPic(34, 30), h('div', 'mw-fl', [h('b', 0, NAME), h('small', 0, ttp(P.price)), h('em', 0, 'Đang giới thiệu')]), buy]), 2.2);
  const inp = h('div', 'ts-in', [h('span', 'mw-fl', 'Nói gì đó…'), ic('cart'), ic('heart')]);
  const ph = mwPhone('tt', [vid, top, h('div', 'ts-lb', [h('div', 'ts-cms', cm), pin, inp])], {dark: true});
  const toast = mwToast('Đã thêm vào giỏ hàng', tl, 5.8);
  ph.app.append(toast);
  mwPick(tl, cm[0], 4, 0, 'cur', .4);
  tl.go(buy, 5.4, {click: true, px: .5}); tl.on(buy, 5.6, 'press');
  const side = mwSide([['chat', 'Bình luận chạy liên tục', 'Câu hỏi hiện ngay trên màn hình'], ['tag', 'Sản phẩm đang giới thiệu', 'Ghim đúng món đang nói tới'], ['eye', 'Người xem đang ở lại', 'Cho shop biết phòng còn đông không']], tl, 1.8, 1);
  mwLit(side, 0, 4, 5.2); mwLit(side, 1, 5.4);
  return mwSideOut(ph, side, sc, tl, 6.5);
}

/* ---------- the script of one clip: four parts over thirty seconds ---------- */
export function tsScript(sc, tl) {
  const S = M.script, DESC = [['Cận cảnh bấc nến', 'Hỏi: “Nến này đốt được bao lâu?”'], ['Đốt thử, hương lan ra', 'Chữ: “Mùi gỗ ấm”'], ['Khách thật nhận hàng', 'Chữ: ảnh đánh giá có ảnh'], ['Giỏ hàng gắn dưới video', 'Chữ: “Chạm giỏ để xem”']];
  const rule = tl.at(h('div', 'ts-rl', S.parts.map(([n, a, b], i) => h('div', 'ts-rb b' + i, [h('b', 0, n), h('small', 0, a + '–' + b + ' giây')], {style: `flex:${b - a}`}))), .5);
  const ticks = h('div', 'ts-tk', [...S.parts.map(([, a, b]) => h('span', 0, String(a), {style: `flex:${b - a}`})), h('span', 'ts-te', String(S.len))]);
  const cards = S.parts.map(([n, a, b, lab], i) => tl.at(h('div', 'ts-sc b' + i, [h('small', 0, a + '–' + b + ' GIÂY'), h('b', 0, n), h('span', 0, DESC[i][0]), h('em', 0, DESC[i][1]), mwTag(lab, i === 3 ? 'k' : '')]), 1.2 + i * .35));
  cards.forEach((c, i) => mwPick(tl, c, 2.9 + i * 1.05, 3.8 + i * 1.05, 'cur', .45));
  const left = mwCard('Kịch bản ' + S.len + ' giây', [h('div', 'ts-rw0', [rule, ticks]), h('div', 'ts-sg', cards)], {sub: S.title, cls: 'grow'});
  const todo = tl.at(mwCard('Trước khi quay', [mwTodo('Chọn một sản phẩm cho video', true), mwTodo('Viết câu hỏi mở đầu', true), mwTodo('Chuẩn bị ảnh khách thật', false), mwTodo('Gắn đúng sản phẩm dưới video', false, NAME)]), 5.4);
  const page = h('div', 'at mw mw-app skin-tt ts-doc', [h('div', 'ts-dh', [h('b', 0, 'Kịch bản video'), h('small', 0, 'Nhà Thơm (mẫu) · bản nháp'), h('span', 'mw-fl'), mwTag('Đang soạn', 'k')]), h('div', 'ts-dg', [left, todo])]);
  const w = chrome('docs.nhathom.example/kich-ban/dot-thu-10-giay', page, 'mw-win', 'Kịch bản video');
  return mwOut(w, sc, tl, 6.4);
}

/* ---------- the product tied to each clip: one is wrong ---------- */
export function tsAttach(sc, tl) {
  const rows = M.attach.map(([vid, shown, tied, ok], i) => {
    const bad = h('span', 'ts-bd', [mwTag('Chưa khớp', 'r')]);
    const good = ok ? h('span', 0, [mwTag('Khớp', 'g')]) : tl.at(h('span', 0, [mwTag('Khớp', 'g')]), 5);
    if (!ok) tl.on(bad, 5, 'gone');
    const cell = h('span', 'ts-ti', '');
    tl.swap(cell, [{t: 0, text: tied}, ...(ok ? [] : [{t: 5, text: shown}])]);
    const act = ok ? h('span', 'ts-mu', 'Đổi sản phẩm') : mwBtn('Đổi sản phẩm', 'o');
    if (!ok) tl.on(act, 5, 'dim');
    return {ok, act, cell, cells: [h('span', 'ts-cv', [mwPic(HUES[i], 30), h('b', 0, vid)]), shown, cell, ok ? good : h('span', 0, [bad, good]), act]};
  });
  const tb = mwTable([{h: 'Video', w: '1.5fr'}, {h: 'Cảnh quay trong clip', w: '1.1fr'}, {h: 'Sản phẩm đang gắn', w: '1.2fr'}, {h: 'Trạng thái', w: '.8fr'}, {h: '', w: '.9fr', r: true}], rows.map(r => r.cells), {tl, t0: .5, step: .25, cls: 'ts-at'});
  const bad = rows.findIndex(r => !r.ok);
  tb.rows[bad].classList.add('ts-bad'); tl.on(tb.rows[bad], 5, 'fix');
  mwPick(tl, tb.rows[bad], 2.4, 0, 'cur', .3);
  mwPress(tl, rows[bad].act, 4.4);
  const note = tl.at(mwNote('Mỗi video nên gắn đúng món xuất hiện trong clip.', 'info'), 5.6);
  const w = app({url: 'seller-vn.tiktok.com/product/video-link', title: 'Video đã đăng', sub: '4 video', active: 'Video & LIVE', body: [mwCard(null, tb), note]});
  return mwOut(w, sc, tl, 6.4);
}

/* ---------- the SKU table: one price and one stock for each variant; the one that is out gets stock ---------- */
export function tsSku(sc, tl) {
  const stk = h('span', 'ts-sk', '');
  tl.swap(stk, [{t: 0, text: '0'}, {t: 4, text: '12'}]);
  const state = h('span', 0, [mwTag('Hết hàng', 'r')]);
  const ok = tl.at(h('span', 0, [mwTag('Đang bán', 'g')]), 4.3);
  tl.on(state, 4.3, 'gone');
  const rows = M.sku.map(([sku, , v, p, s], i) => i === 2 ? [v, sku, ttp(p), stk, h('span', 0, [state, ok])] : [v, sku, ttp(p), String(s), h('span', 0, [mwTag('Đang bán', 'g')])]);
  const tb = mwTable([{h: 'Phân loại', w: '1.1fr'}, {h: 'Mã SKU', w: '1.2fr'}, {h: 'Giá', w: '.9fr'}, {h: 'Tồn kho', w: '.7fr'}, {h: 'Trạng thái', w: '1fr'}], rows, {tl, t0: .8, step: .2, cls: 'ts-sku'});
  mwPick(tl, tb.rows[2], 2.8, 5.2, 'cur', .3);
  const head = tl.at(h('div', 'ts-ph', [mwPic(34, 34), h('div', 'mw-fl', [h('b', 0, P.name), h('small', 0, 'Mã sản phẩm NT-NG-200 · 4 phân loại')]), mwTag('Đang bán', 'g')]), .3);
  const save = mwBtn('Lưu', 'p');
  mwPress(tl, save, 5.4);
  const note = tl.at(mwNote('Tồn kho lấy từ bảng chung của shop, cập nhật đầu mỗi ca.', 'info'), 5);
  const w = app({url: 'seller-vn.tiktok.com/product/edit?id=NT-NG-200', title: 'Chỉnh sửa sản phẩm', sub: 'Giá và tồn kho theo phân loại', active: 'Sản phẩm', tools: save, body: [mwCard(null, head), mwCard('Phân loại', tb, {cls: 'grow'}), note]});
  w.bd.append(mwToast('Đã lưu 4 phân loại', tl, 5.9));
  return mwOut(w, sc, tl, 6.5);
}

/* ---------- the questions under a video: the same one three times ---------- */
export function tsComments(sc, tl) {
  const Q = M.askVideo, HUE = [330, 210, 150, 34, 265], rep = Q[0][2];
  const rows = Q.map(([n, ago, t], i) => {
    const dup = t === rep, done = dup ? tl.at(mwTag('Đã trả lời', 'g'), 5.6) : null;
    return tl.at(h('div', 'ts-cr' + (dup ? ' dup' : ''), [avatar(n, HUE[i], 24), h('div', 'ts-cx mw-fl', [h('b', 0, [n, h('small', 0, ago)]), h('span', 0, t)]), dup ? h('span', 'ts-rp', [mwTag('Hỏi lại', 'r'), done]) : null]), .4 + i * .22);
  });
  const list = mwCard('Bình luận dưới video', [mwTabs([['Tất cả', 5], ['Chưa trả lời', 5]], 0), h('div', 'ts-cl2', rows)], {sub: M.script.title, cls: 'grow'});
  const f = mwField('Trả lời nhanh', {}), send = mwBtn('Trả lời cả 3', 'p');
  tl.type(f.v, 'Nến 200g đốt được khoảng 40 giờ, cắt bấc còn 5 mm trước mỗi lần đốt.', 3.4, 1.8);
  mwPick(tl, f.box, 3.3, 5.2, 'cur', .2);
  mwPress(tl, send, 5.4);
  const tip = tl.at(h('div', 'ts-ad', [ic('info'), h('span', 0, 'Câu hỏi này lặp lại ba lần: thêm thời gian đốt vào mô tả sản phẩm.')]), 6.1);
  const side = h('div', 'mw-col', [mwCard('Trả lời nhanh', [f, send], {sub: 'cho ba câu giống nhau'}), tip]);
  [0, 2, 4].forEach((r, j) => mwPick(tl, rows[r], 1.6 + j * .5, 0, 'cur', .3));
  const w = app({url: 'seller-vn.tiktok.com/product/comments', title: 'Bình luận', sub: 'Video và LIVE', active: 'Dịch vụ khách hàng', body: h('div', 'ts-g2', [list, side])});
  w.bd.append(mwToast('Đã trả lời 3 bình luận', tl, 6.4));
  return mwOut(w, sc, tl, 6.6);
}

/* ---------- the orders: two wait for a hand-over, one has three hours left ---------- */
export function tsOrders(sc, tl) {
  const stat = h('span', 0, ''), due = h('span', 0, '');
  const tr = T.orders[0];
  tl.swap(stat, [{t: 0, text: tr[4]}, {t: 4.9, text: 'Đã hẹn lấy hàng'}]);
  tl.swap(due, [{t: 0, text: tr[6]}, {t: 4.9, text: '—'}]);
  const act = mwBtn('Hẹn lấy hàng', 'p');
  const tone = {warn: 'o', info: 'b', ok: 'g'};
  const rows = T.orders.map(([no, item, q, tot, s, t, d], i) => [h('b', 0, no), h('span', 0, [mwPic(HUES[i], 22), item + ' x' + q]), ttp(tot), i === 0 ? stat : mwTag(s, tone[t]), i === 0 ? due : (d || '—'), i === 0 ? act : i === 1 ? mwBtn('Hẹn lấy hàng', 'o') : h('span', 'ts-mu', 'Xem')]);
  const tb = mwTable([{h: 'Mã đơn', w: '.8fr'}, {h: 'Sản phẩm', w: '1.9fr'}, {h: 'Tổng tiền', w: '.9fr'}, {h: 'Trạng thái', w: '1.15fr'}, {h: 'Hạn bàn giao', w: '.85fr'}, {h: '', w: '.95fr', r: true}], rows, {tl, t0: .6, step: .22, cls: 'ts-or'});
  mwPick(tl, tb.rows[0], 2.6, 0, 'cur', .3);
  mwPress(tl, act, 4.5);
  const note = tl.at(mwNote('Đơn quá hạn bàn giao dễ bị hủy và ảnh hưởng điểm cửa hàng.', 'warn', 'warn'), 5.5);
  const w = app({url: 'seller-vn.tiktok.com/order', title: 'Quản lý đơn hàng', sub: 'Tất cả đơn của shop', active: 'Đơn hàng', body: [mwTabs([['Tất cả', 14], ['Cần vận chuyển', 2], ['Đã vận chuyển', 6], ['Đã hoàn thành', 5]], 1), mwCard(null, tb), note]});
  w.bd.append(mwToast('Đã hẹn lấy hàng cho đơn ' + tr[0], tl, 5.2));
  return mwOut(w, sc, tl, 6.3);
}

/* ---------- the settlement: the money received is smaller than the revenue ---------- */
export function tsMoney(sc, tl) {
  const R = T.settle, sum = i => R.reduce((a, r) => a + r[i], 0), fee = sum(2) + sum(3), net = sum(1) - fee;
  const st = tl.at(mwStats([['Doanh thu', ttp(sum(1))], ['Phí hoa hồng và giao dịch', '−' + ttp(fee), 'r'], ['Tiền nhận', ttp(net), 'g', R.length + ' đơn đã hoàn thành']]), .3);
  const rows = R.map(([no, rev, c, p]) => [h('b', 0, no), ttp(rev), '−' + ttp(c), '−' + ttp(p), h('b', 'ts-nt', ttp(rev - c - p))]);
  const tb = mwTable([{h: 'Mã đơn', w: '.9fr'}, {h: 'Doanh thu', w: '1fr', r: true}, {h: 'Phí hoa hồng', w: '1fr', r: true}, {h: 'Phí giao dịch', w: '1fr', r: true}, {h: 'Tiền nhận', w: '1fr', r: true}], rows, {tl, t0: 1, step: .3, cls: 'ts-st'});
  const tot = tl.at(h('div', 'ts-tt', [h('b', 0, 'Tổng'), h('span', 0, ttp(sum(1))), h('span', 0, '−' + ttp(sum(2))), h('span', 0, '−' + ttp(sum(3))), h('b', 0, ttp(net))]), 2.6);
  mwPick(tl, tb.rows[3], 3.4, 4.3, 'cur', .3);
  mwPick(tl, tot, 4.6, 0, 'cur', .4);
  const note = tl.at(mwNote('Tiền nhận = doanh thu trừ phí hoa hồng và phí giao dịch của từng đơn.', 'info'), 5.4);
  const w = app({url: 'seller-vn.tiktok.com/finance/settlement', title: 'Thanh toán', sub: 'Các đơn đã đối soát', active: 'Tài chính', body: [st, mwCard('Chi tiết theo đơn', [tb, tot], {sub: 'dữ liệu mẫu', cls: 'grow'}), note]});
  return mwOut(w, sc, tl, 6.4);
}

/* ---------- the score of the shop: one number is under its target ---------- */
export function tsHealth(sc, tl) {
  const H = T.health, ring = tl.at(mwRing(94, H[0][1], 'Điểm cửa hàng', 92), .3);
  const lines = H.slice(1).map(([m, v, g, s], i) => tl.at(h('div', 'ts-hm' + (s === 'bad' ? ' bad' : ''), [h('span', 'mw-fl', [h('b', 0, m), h('small', 0, 'Mục tiêu ' + g)]), h('b', 'ts-hv', v), mwTag(s === 'bad' ? 'Cần cải thiện' : 'Đạt', s === 'bad' ? 'r' : 'g')]), 1 + i * .3));
  const left = mwCard('Hiệu suất cửa hàng', h('div', 'ts-hs', [ring, h('div', 'ts-hl', lines)]), {sub: '30 ngày gần nhất'});
  const todo = tl.at(mwCard('Việc nên làm trước', [mwTodo('Trả lời bình luận và tin nhắn trong ngày', false, 'Tỷ lệ trả lời đang dưới mục tiêu'), mwTodo('Gắn đúng sản phẩm cho từng video', true), mwTodo('Cập nhật tồn kho trước khi lên LIVE', false)]), 2.8);
  mwPick(tl, lines[0], 4, 5.4, 'cur', .4);
  const w = app({url: 'seller-vn.tiktok.com/shop-performance', title: 'Hiệu suất cửa hàng', sub: 'Điểm và các chỉ số', active: 'Hiệu suất cửa hàng', body: [left, todo]});
  return mwOut(w, sc, tl, 6.2);
}

export const mocks = {tsSit, tsFeed, tsProduct, tsShop, tsLive, tsScript, tsAttach, tsSku, tsComments, tsOrders, tsMoney, tsHealth};
