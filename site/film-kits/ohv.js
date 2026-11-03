// Film kit "ohv": the screens of the video "Vận hành gian hàng" (Thương mại điện tử): the day of a shop that sells on three channels: the morning look at the three places, the orders that wait,
// one board for the three channels, the pick list, the packing of one parcel, the hand-over to the carriers, the chat shifts, one answer, one return request, the reasons of cancelled and returned orders,
// the count of the stock and the report of the week. Builds on the libraries "mkwin" (skins "sp", "tt", "ec") and "gdocs" (two sheets). Sample data only (MK_SAMPLE.ops); prefix oh-.
import {h, callout} from '../film-kit.js';
import {wrap} from './core.js';
import {mwApp, mwIc, shp, ecp, mwBtn, mwTag, mwCard, mwNote, mwPic, mwItem, mwTabs, mwTable, mwStats, mwBar, mwTodo, mwOut, mwPick, mwPress, mwToast, mwMsg} from './mkwin.js';
import {gwalk, gchip} from './gdocs.js';
import {MK_SAMPLE} from '../film-universe.js';

export const deps = ['mkwin', 'gdocs', 'atoms'];

const M = MK_SAMPLE, O = M.ops, ic = mwIc, CALL = {right: '24px', bottom: '22px'};
const sp = o => mwApp('sp', {tab: 'Kênh Người Bán', ...o});
const tk = o => mwApp('tt', {tab: 'Seller Center', ...o});
const ec = o => mwApp('ec', {tab: 'Quản trị cửa hàng', who: 'Nhà Thơm (mẫu)', ...o});
// two nodes in one place: the first until t, the second from t on
const flip = (a, b, tl, t) => { tl.on(a, t, 'gone'); return h('span', 'oh-pr', [a, tl.at(b, t)]); };
const sum = (rows, i) => rows.reduce((x, r) => x + r[i], 0);
const pc = (a, b) => (a / b * 100).toFixed(1).replace('.', ',') + '%';
const pc0 = (a, b) => Math.round(a / b * 100);
const HUE = {'Nến nắp gỗ 200g': 34, 'Nến trắng 200g': 44, 'Hộp quà 3 nến': 150, 'Khuếch tán 150ml': 200, 'Tinh dầu oải hương 30ml': 270, 'Nến nắp gỗ 100g': 34};
// a note under the grid of a sheet and the cursor walk that leaves the cell it has left
const sheetNote = (s, tl, text, t) => { const n = tl.at(h('div', 'oh-nt', [ic('info'), h('span', 0, text)]), t); s.page.insertBefore(n, s.page.lastChild); return n; };
const walk = (o, tl, steps) => { const s = gwalk(o, tl, steps); steps.forEach((x, i) => { const p = steps[i - 1]; if (p && p.r === x.r && p.c !== x.c) tl.on(s.rows[p.r].children[p.c + 1], x.t - .2, 'gone'); }); return s; };

// the situation: three places to look at every morning, three ways of counting
export function ohSit(sc, tl) {
  const P = [[sp, 'banhang.shopee.vn/portal/sale/order', 'Kênh Người Bán', 'Quản Lý Đơn Hàng'], [tk, 'seller-vn.tiktok.com/homepage', 'Seller Center', 'Trang chủ'], [ec, 'admin.nhathom.example/tong-quan', 'Quản trị cửa hàng', 'Tổng quan']];
  const T = [0, 2.6, 4.6], tt = M.tt.orders;
  const lines = [M.sp.tips,
    [['truck', tt.filter(r => r[4] === 'Cần vận chuyển').length + ' đơn cần vận chuyển', 'Đơn gần nhất ' + tt[0][6].toLowerCase()], ['chat', 'Trả lời tin nhắn ' + M.tt.shop.reply + '%', 'Mục tiêu từ 90%']],
    [['list', M.admin.wait + ' đơn chờ xử lý', 'Đơn đặt trên website'], ['wallet', M.admin.payFail + ' đơn thanh toán lỗi', 'Cần gọi khách xác nhận lại']]];
  const pages = P.map(([mk, url, tab, active], i) => {
    const [c, list] = O.morning[i];
    const st = mwStats(list.map(([l, v, tone]) => [l, String(v), tone === 'bad' ? 'r' : '']));
    const ls = mwCard('Việc chờ', h('div', 'oh-lns', lines[i].map(([k, t, s]) => h('div', 'oh-ln', [h('i', 0, [ic(k)]), h('div', 0, [h('b', 0, t), h('small', 0, s)])]))));
    const body = [st, ls];
    if (i === 2) body.push(tl.at(mwNote('Ba nơi, ba cách đếm: chưa ai có một danh sách chung.', 'warn', 'warn'), 5.5));
    return {w: mk({url, tab, active, title: M.chan.names[c], sub: 'Sáng thứ Hai 12/10', body}), st, url, tab};
  });
  const w = pages[0].w, pg = w.querySelector('.pf-page');
  pages.slice(1).forEach((p, i) => pg.append(tl.at(p.w.querySelector('.mw-app'), T[i + 1])));
  tl.swap(w.querySelector('.pf-addr > span:last-child'), pages.map((p, i) => ({t: i ? T[i] : -1, text: p.url})));
  tl.swap(w.querySelector('.pf-tab > span'), pages.map((p, i) => ({t: i ? T[i] : -1, text: p.tab})));
  pages.forEach((p, i) => { tl.go(p.st.children[0], T[i] + .8, {px: .5}); tl.go(p.st.children[p.st.children.length - 1], T[i] + 1.7, {px: .5}); });
  return mwOut(w, sc, tl, 6.3);
}

// the orders that wait for the carrier on Shopee: four to pack, two packed
export function ohQueue(sc, tl) {
  const Q = O.queue, N = M.counts.orders;
  const tabs = mwTabs([['Tất cả', N.all], ['Chờ xác nhận', N.wait], ['Chờ lấy hàng', N.pack], ['Đang giao', N.sent], ['Đã hủy/Trả hàng', N.back]], 2);
  const rows = Q.map(r => [h('b', 0, r[0]), r[1], mwItem(HUE[r[2]], r[2], null, 24), String(r[3]), shp(r[3] * r[4]), mwTag(r[5], r[5] === 'Cần xử lý' ? 'o' : 'g'), r[5] === 'Cần xử lý' ? mwBtn('Chuẩn bị hàng', 'p') : h('small', 0, 'Chờ hãng lấy')]);
  const tb = mwTable([{h: 'Mã đơn', w: '.7fr'}, {h: 'Khách', w: '.9fr'}, {h: 'Sản phẩm', w: '2fr'}, {h: 'SL', w: '.4fr', r: true}, {h: 'Tổng tiền', w: '1fr', r: true}, {h: 'Trạng thái', w: '1fr'}, {h: 'Thao tác', w: '1.2fr'}], rows, {tl, t0: .5, step: .25});
  let k = 0;
  Q.forEach((r, i) => { if (r[5] === 'Cần xử lý') { const t = 2.6 + k++ * .6; mwPick(tl, tb.rows[i], t, t + .5, 'cur', .15); } });
  const todo = Q.filter(r => r[5] === 'Cần xử lý').length;
  const note = tl.at(mwNote(todo + ' đơn cần chuẩn bị hàng, ' + (Q.length - todo) + ' đơn đã gói và đang chờ hãng vận chuyển.', 'warn', 'warn'), 5.4);
  const w = sp({url: 'banhang.shopee.vn/portal/sale/order?type=toship', title: 'Đơn hàng', sub: 'Bàn giao trước ' + O.cutoff + ' hôm nay', active: 'Quản Lý Đơn Hàng', body: [tabs, mwCard(null, tb), note]});
  return mwOut(w, sc, tl, 6.3);
}

// one board for the three channels: each order has a channel, a state and a name
export function ohBoard(sc, tl) {
  const I = M.chan.inbox, A = M.admin, none = I.findIndex(r => !r[7]), tone = ['b', 'o', 'k'];
  const st = mwStats([['Đơn hôm nay', String(A.today)], ['Chờ xử lý', String(A.wait)], ['Thanh toán lỗi', String(A.payFail), 'r'], ['Chưa có người nhận', String(I.filter(r => !r[7]).length), 'r']]);
  const rows = I.map((r, i) => [h('b', 0, r[0]), mwTag(M.chan.names[r[1]], tone[r[1]]), r[2], r[3], ecp(r[4]), mwTag(r[5], r[6] === 'bad' ? 'r' : 'o'), r[7] || flip(mwTag('Chưa có người', 'r'), h('b', 0, 'Nam'), tl, 4.4)]);
  const tb = mwTable([{h: 'Mã đơn', w: '.8fr'}, {h: 'Kênh', w: '1fr'}, {h: 'Khách', w: '.9fr'}, {h: 'Sản phẩm', w: '2fr'}, {h: 'Tổng', w: '1fr', r: true}, {h: 'Trạng thái', w: '1.5fr'}, {h: 'Người nhận', w: '1fr'}], rows, {tl, t0: .8, step: .3});
  mwPick(tl, tb.rows[none], 3.4, 5.2, 'cur', .15);
  const note = tl.at(mwNote('Mỗi đơn một tên người nhận: đơn không có tên là đơn dễ bị quên.', 'info'), 5.5);
  const w = ec({url: 'admin.nhathom.example/don-hang', title: 'Đơn hàng', sub: 'Website, Shopee, TikTok Shop', active: 'Đơn hàng', body: [st, mwCard('Cần xem trước', tb), note]});
  return mwOut(w, sc, tl, 6.3);
}

// the pick list: one round of the shelves, one order left out
export function ohPick(sc, tl) {
  const P = O.pick, rows = [...P.lines.map(([k, sku, nm, q, no]) => [k, sku, nm, String(q), no, 'Chưa']), ...P.skip.map(([no, why]) => ['—', '—', why, '', no, gchip('Tạm giữ', 'warn')])];
  const st = (t, r, c, to) => ({t, r, c, ref: 'ABCDEF'[c] + (r + 2), fx: rows[r][c] === '—' ? '' : String(rows[r][c]), ...(to ? {to} : {})});
  const s = walk({name: 'Lấy hàng · thứ Hai 12/10', tabs: ['Lấy hàng 12/10', 'Đã gói'], head: ['Kệ', 'Mã hàng', 'Sản phẩm', 'SL', 'Đơn', 'Trạng thái'], w: ['44px', '96px', 'minmax(0,1fr)', '40px', '64px', '82px'], r: [3], rows, total: 8},
    tl, [st(1.8, 0, 0), st(2.3, 0, 5, 'Đã lấy'), st(3.1, 1, 0), st(3.6, 1, 5, 'Đã lấy'), st(4.4, 2, 0), st(4.9, 2, 5, 'Đã lấy'), st(5.6, 3, 2)]);
  sheetNote(s, tl, 'Một vòng theo kệ: A1, A2, C2. Đơn ' + P.skip[0][0] + ' giữ lại; ' + P.done.join(' và ') + ' đã gói từ trước.', 5.5);
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

// packing one parcel: the checks, the label of the carrier, the photo, then "packed"
export function ohPack(sc, tl) {
  const K = O.pack, S = M.sp, by = S.buyers[K.no], q = O.queue[0], T = [1.1, 2.1, 3.1, 4.1];
  const ck = K.checks.map(([t, s], i) => { const x = h('div', 'oh-ck', [h('i', 0, [ic('ok')]), h('span', 0, [h('b', 0, t), h('small', 0, s)]), i === 3 ? tl.at(mwPic(34, 26), T[3] + .3) : null]); tl.on(x, T[i], 'on'); return x; });
  const left = mwCard('Kiểm trước khi dán phiếu', h('div', 'oh-cks', [mwItem(HUE[q[2]], q[2] + ' × ' + q[3], by[0] + ' · ' + shp(q[3] * q[4]), 30), ...ck]), {sub: K.no});
  const lab = tl.at(mwCard('Phiếu giao hàng', h('div', 'oh-lb', [h('div', 'oh-lh', [h('b', 0, S.ship.carrier), h('small', 0, 'Giao nhanh')]), h('i', 'oh-bc'), h('b', 'oh-cd', S.ship.code),
    h('small', 0, 'Người nhận: ' + by[0] + ' · ' + S.checkout.addr), h('small', 0, 'Lấy hàng: ' + S.ship.pick), h('small', 'oh-by', 'Bàn giao trước ' + O.cutoff)])), 2.3);
  const note = tl.at(mwNote('Ảnh gói lưu cùng mã đơn: khi khách báo sai hàng, có ảnh để đối chiếu.', 'info'), 4.9);
  const done = mwBtn('Đã đóng gói', 'p');
  mwPress(tl, done, 5.3);
  const w = sp({url: 'banhang.shopee.vn/portal/sale/order/' + K.no.slice(1), title: 'Đơn ' + K.no, sub: 'Chuẩn bị hàng', active: 'Quản Lý Đơn Hàng', tools: h('span', 'oh-tl', [flip(mwTag('Cần xử lý', 'o'), mwTag('Đã xử lý', 'g'), tl, 5.6), done]), body: [h('div', 'oh-g2', [left, lab]), note]});
  w.bd.append(mwToast('Đã đóng gói · chờ hãng vận chuyển lấy', tl, 6));
  return mwOut(w, sc, tl, 6.5);
}

// the hand-over: the count by bin does not match the book, one parcel sat in the wrong bin
export function ohHand(sc, tl) {
  const H = O.hand, P = H.parcels, S = ['GHN', 'J&T'], bin = P.map((p, i) => i === H.misplaced ? 1 : p[2]);
  const c0 = [0, 1].map(k => bin.filter(b => b === k).length), c1 = [0, 1].map(k => P.filter(p => p[2] === k).length);
  const rows = P.map((p, i) => [p[0], p[1], S[p[2]], S[bin[i]]]);
  const m = H.misplaced, s = walk({name: 'Bàn giao · thứ Hai 12/10', tabs: ['Bàn giao 12/10'], head: ['Mã vận đơn', 'Đơn', 'Hãng', 'Thùng đếm'], w: ['150px', '84px', '70px', 'minmax(0,1fr)'], r: [], rows, total: 10},
    tl, [{t: 2.2, r: 0, c: 0, ref: 'A2', fx: P[0][0]}, {t: 3.8, r: m, c: 3, ref: 'D' + (m + 2), fx: S[1], to: S[0]}]);
  const tiles = H.carriers.map(([nm, at], k) => {
    const n = h('b', 0, String(c0[k])); tl.swap(n, [{t: -1, text: String(c0[k])}, {t: 4.9, text: String(c1[k])}]);
    const x = h('div', 'oh-sm bad', [h('b', 0, nm), h('small', 0, 'Hẹn ' + at), h('span', 0, ['Sổ ', h('b', 0, String(c1[k])), ' · đếm ', n])]);
    tl.on(x, 4.9, 'ok');
    return tl.at(x, 3 + k * .3);
  });
  const sg = tl.at(h('div', 'oh-sg', [ic('ok'), H.signer + ' ký nhận · ' + H.carriers[0][0] + ' ' + H.carriers[0][1]]), 5.8);
  s.page.insertBefore(h('div', 'oh-st', [...tiles, sg]), s.page.lastChild);
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

// the chat shifts: the message nobody has taken goes to the one on duty
export function ohChat(sc, tl) {
  const C = M.chat, CH = O.chat, duty = CH.shifts[CH.duty][2], take = C.rows[CH.take][0];
  const rows = C.rows.map(([nm, ago, tx, ow], i) => tl.at(h('div', 'oh-cr', [h('i', 'oh-av', nm.split(' ').pop()[0]), h('div', 'oh-cb', [h('div', 0, [h('b', 0, nm), h('small', 0, ago)]), h('span', 0, tx)]), ow ? mwTag(ow, 'b') : flip(mwTag('Chưa nhận', 'r'), mwTag(duty, 'g'), tl, 4.6)]), .4 + i * .2));
  mwPick(tl, rows[CH.take], 2.8, 5, 'hl', .5);
  const sf = CH.shifts.map(([s, hrs, on, by], i) => h('div', 'oh-sf' + (i === CH.duty ? ' on' : ''), [h('div', 0, [h('b', 0, s), h('small', 0, hrs)]), h('span', 0, ['Trực ', h('b', 0, on)]), h('span', 0, ['Thay ', h('b', 0, by)])]));
  tl.go(sf[CH.duty], 3.8, {px: .5});
  const right = tl.at(mwCard('Ca trực hôm nay', h('div', 'oh-sfs', sf), {sub: M.setup.reply.hours}), 1);
  const note = tl.at(mwNote('Mỗi ca có người trực và người thay; tin chưa có tên thì người trực nhận.', 'info'), 5.6);
  const w = sp({url: 'banhang.shopee.vn/webchat/conversations', title: 'Tin nhắn', sub: 'Chăm sóc khách hàng', active: 'Chăm Sóc Khách Hàng', body: [mwTabs(C.tabs.map(([t, n]) => [t, n]), 0), h('div', 'oh-g3', [mwCard(null, h('div', 'oh-crs', rows)), right]), note]});
  w.bd.append(mwToast(duty + ' nhận tin của ' + take.toLowerCase().replace('chị', 'chị'), tl, 5.1));
  return mwOut(w, sc, tl, 6.5);
}

// one answer: the saved reply is picked, made to fit the order, read again and sent
export function ohReply(sc, tl) {
  const R = O.reply, row = M.chat.rows[R.row], Q = M.setup.reply.quick, name = row[0];
  const msgs = h('div', 'oh-ms', [mwMsg(row[2], false, tl, .4), mwMsg(R.sent, true, tl, 5.8)]);
  const v = h('span', 'oh-v'), send = mwBtn('Gửi', 'p');
  tl.swap(v, [{t: -1, text: ''}, {t: 2.3, text: Q[R.pick][1]}, {t: 3.1, text: R.sent}, {t: 5.8, text: ''}]);
  mwPress(tl, send, 5.4);
  const conv = mwCard(name, h('div', 'oh-cv', [msgs, h('div', 'oh-cp', [v, send])]), {sub: 'Đơn ' + R.sent.match(/#\d+/)[0]});
  const qr = Q.map(([t, tx], i) => h('div', 'oh-qr', [h('b', 0, t), h('small', 0, tx)]));
  mwPick(tl, qr[R.pick], 1.5, 2.8, 'hl', .4);
  const cks = ['Đúng tên khách và mã đơn', 'Đúng trạng thái trong hệ thống', 'Thời gian giao ghi “tham khảo”'].map((t, i) => { const x = h('div', 'oh-ck s', [h('i', 0, [ic('ok')]), h('span', 0, t)]); tl.on(x, 3.8 + i * .5, 'on'); return x; });
  const right = h('div', 'oh-col', [mwCard('Câu trả lời nhanh', h('div', 'oh-qrs', qr)), tl.at(mwCard('Đọc lại trước khi gửi', h('div', 'oh-cks', cks)), 3.5)]);
  const w = sp({url: 'banhang.shopee.vn/webchat/conversations', title: 'Tin nhắn', sub: 'Chăm sóc khách hàng', active: 'Chăm Sóc Khách Hàng', body: h('div', 'oh-g4', [conv, right])});
  return mwOut(w, sc, tl, 6.5);
}

// one return request: what the customer says, what the shop packed, the answer
export function ohReturn(sc, tl) {
  const R = O.ret, [o1, h1] = R.ordered, [o2, h2] = R.packed;
  const claim = mwCard('Khách yêu cầu', h('div', 'oh-rq', [mwItem(h1, R.item, R.buyer + ' · @' + R.handle + ' · ' + R.no, 34), h('div', 'oh-qt', '“' + R.said + '”'), h('div', 'oh-rr', [h('small', 0, 'Lý do'), mwTag(R.reason, 'o')]), h('div', 'oh-rr', [h('small', 0, 'Số tiền'), h('b', 0, shp(R.total))])]), {sub: R.id});
  const side = (cap, hue, t, at) => tl.at(h('div', 'oh-cm', [mwPic(hue, 54), h('small', 0, cap), h('b', 0, t)]), at);
  const res = flip(mwTag('Đang đối chiếu'), mwTag('Không khớp: shop gói sai', 'r'), tl, 3.9);
  const ok = mwBtn('Chấp nhận trả hàng', 'p'), no = mwBtn('Từ chối');
  mwPress(tl, ok, 5.4);
  const cmp = mwCard('Shop đối chiếu', h('div', 'oh-cmp', [h('div', 'oh-cms', [side('Khách đặt', h1, o1, 1.2), h('i', 'oh-vs', 'so với'), side('Ảnh gói đã lưu', h2, o2, 2)]), tl.at(h('div', 'oh-rs', [res]), 3.4), tl.at(h('div', 'oh-act', [no, ok]), 4.4)]));
  tl.go(cmp.querySelector('.oh-cms'), 3.2, {px: .5});
  const note = tl.at(mwNote('Shop gói sai thì chấp nhận ngay, rồi ghi vào bảng lý do của tháng.', 'info'), 4.9);
  const w = sp({url: 'banhang.shopee.vn/portal/sale/return/' + R.id, title: 'Yêu cầu trả hàng', sub: R.id, active: 'Quản Lý Đơn Hàng', tools: mwTag('Hạn phản hồi · ' + R.due, 'o'), body: [h('div', 'oh-g2 e', [claim, cmp]), note]});
  w.bd.append(mwToast('Đã chấp nhận · hoàn ' + shp(R.total) + ' cho khách', tl, 6));
  return mwOut(w, sc, tl, 6.5);
}

// the reasons of the month: who is behind each one and the fix at the root
export function ohReasons(sc, tl) {
  const W = O.why, tot = W.cancel + W.back, top = Math.max(...W.rows.map(r => r[1])), shop = W.rows.filter(r => r[2] === 'shop').reduce((a, r) => a + r[1], 0);
  const st = mwStats([['Đơn hủy', String(W.cancel)], ['Đơn trả hàng', String(W.back)], ['Do shop', pc0(shop, tot) + '%', 'r', shop + ' đơn'], ['Do khách', pc0(tot - shop, tot) + '%', '', (tot - shop) + ' đơn']]);
  const rows = W.rows.map(([r, n, who, fix]) => [h('b', 0, r), String(n), h('span', 'oh-bar ' + who, [mwBar(n / top * 100), h('em', 0, pc0(n, tot) + '%')]), mwTag(who === 'shop' ? 'Của shop' : 'Của khách', who === 'shop' ? 'r' : 'b'), fix]);
  const tb = mwTable([{h: 'Lý do', w: '1.7fr'}, {h: 'Đơn', w: '.5fr', r: true}, {h: 'Tỷ lệ', w: '1.5fr'}, {h: 'Của ai', w: '.9fr'}, {h: 'Sửa ở gốc', w: '2.4fr'}], rows, {tl, t0: .9, step: .3});
  W.rows.forEach((r, i) => { if (r[2] === 'shop') { const t = 3.2 + (i ? 1.1 : 0); mwPick(tl, tb.rows[i], t, t + .9, 'cur', .15); } });
  const note = tl.at(mwNote('Hai lý do của shop chiếm ' + pc0(shop, tot) + '% số đơn: sửa ở quy trình, không đổ cho khách.', 'warn', 'warn'), 5.4);
  const w = ec({url: 'admin.nhathom.example/bao-cao/don-huy', title: 'Đơn hủy và trả hàng', sub: 'Tháng 10/2026 · ' + tot + ' đơn', active: 'Báo cáo', body: [tl.at(st, .3), mwCard(null, tb), note]});
  return mwOut(w, sc, tl, 6.3);
}

// the stock count: what is on the shelf is shared out to the channels, what is sold out is hidden everywhere
export function ohStock(sc, tl) {
  const S = O.stock, N = M.chan.names, tag = n => mwTag(n === 0 ? 'Hết hàng' : n <= S.min ? 'Đặt thêm' : 'Còn đủ', n === 0 ? 'r' : n <= S.min ? 'o' : 'g');
  const st = tl.at(mwStats([['Mức đặt thêm', String(S.min)], ['Mã cần xem', String(S.rows.length), 'r'], ['Đơn tuần trước · ' + N.join(' · '), S.shares.join(' · ')]]), .3);
  const rows = S.rows.map(([sku, nm, n, cut], i) => [h('b', 0, sku), nm, String(n), ...cut.map(String), flip(mwTag('Đang đếm'), tag(n), tl, 3.2 + i * .7)]);
  const tb = mwTable([{h: 'Mã hàng', w: '1.2fr'}, {h: 'Sản phẩm', w: '2.2fr'}, {h: 'Đếm trên kệ', w: '.9fr', r: true}, {h: N[0], w: '.7fr', r: true}, {h: N[1], w: '.7fr', r: true}, {h: N[2], w: '.9fr', r: true}, {h: 'Kết luận', w: '1.1fr'}], rows, {tl, t0: .8, step: .3});
  tb.rows.forEach((r, i) => mwPick(tl, r, 3 + i * .7, 3.6 + i * .7, 'cur', .15));
  const note = tl.at(mwNote('Đếm kho mỗi sáng, chia số cho từng kênh; hết hàng thì ẩn ở cả ba kênh.', 'info'), 5.5);
  const w = ec({url: 'admin.nhathom.example/kho-hang/dem-kho', title: 'Đếm kho', sub: 'Sáng thứ Hai 12/10', active: 'Kho hàng', body: [st, mwCard('Mã hàng cần xem', tb), note]});
  return mwOut(w, sc, tl, 6.3);
}

// the report of the week against the week before, and the two jobs the meeting leaves open
export function ohWeek(sc, tl) {
  const W = O.week, c = W.cur, p = W.prev, N = M.chan.names, ans = a => pc0(sum(a, 4), sum(a, 3));
  const st = tl.at(mwStats([['Đơn', String(sum(c, 0)), '', 'tuần trước ' + sum(p, 0)], ['Tỷ lệ hủy', pc(sum(c, 1), sum(c, 0)), 'g', 'tuần trước ' + pc(sum(p, 1), sum(p, 0))], ['Giao trễ', sum(c, 2) + ' đơn', 'g', 'tuần trước ' + sum(p, 2)], ['Trả lời tin nhắn', ans(c) + '%', 'g', 'tuần trước ' + ans(p) + '%']]), .3);
  const rows = [...c.map((r, i) => [N[i], ...r.map(String)]), ['Cả ba kênh', ...[0, 1, 2, 3, 4].map(i => String(sum(c, i)))]];
  const tb = mwTable([{h: 'Kênh', w: '1.3fr'}, {h: 'Đơn', w: '.6fr', r: true}, {h: 'Hủy', w: '.6fr', r: true}, {h: 'Giao trễ', w: '.8fr', r: true}, {h: 'Tin hỏi', w: '.7fr', r: true}, {h: 'Trả lời kịp', w: '.9fr', r: true}], rows, {tl, t0: 1, step: .3});
  tb.rows[3].classList.add('oh-tot');
  tb.rows.forEach((r, i) => tl.go(r, 2.6 + i * .5, {px: .15}));
  const jobs = tl.at(mwCard('Việc còn mở', h('div', 'oh-jbs', W.open.map(([j, who, by, fig]) => mwTodo(j, false, who + ' · hạn ' + by + ' · cho chỉ số “' + fig + '”')))), 4.4);
  const note = tl.at(mwNote('Số của từng sàn có thể tính khác; đây là số đếm của shop.', 'info'), 5.6);
  const w = ec({url: 'admin.nhathom.example/bao-cao/tuan', title: 'Báo cáo tuần', sub: '05–11/10 so với 28/09–04/10', active: 'Báo cáo', body: [st, h('div', 'oh-g5', [mwCard(null, tb), jobs]), note]});
  return mwOut(w, sc, tl, 6.4);
}

export const mocks = {ohSit, ohQueue, ohBoard, ohPick, ohPack, ohHand, ohChat, ohReply, ohReturn, ohReasons, ohStock, ohWeek};
