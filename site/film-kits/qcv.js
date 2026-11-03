// Film kit "qcv": the screens of the video "Quảng cáo sàn" (Thương mại điện tử): advertising on an orange marketplace, from the choice of the products to the decision of the next month:
// the situation, the products worth advertising, the ceiling of the cost of an order, the new ad, the keywords, the results the customer meets, the places (search and discovery),
// the daily budget, the report, the orders placed against the orders completed, the profit left after the ads and the decision. Builds on the library "mkwin" (skin "sp"). Sample data only (MK_SAMPLE.ads); prefix ek-.
import {h} from '../film-kit.js';
import {mwApp, mwPhone, mwIc, shp, mwBtn, mwTag, mwCard, mwNote, mwPic, mwItem, mwTable, mwStats, mwField, mwPrice, mwSpTop, mwOut, mwPick, mwPress, mwToast, mwSide, mwLit, mwSideOut} from './mkwin.js';
import {MK_SAMPLE, dot3} from '../film-universe.js';

export const deps = ['mkwin', 'atoms'];

const M = MK_SAMPLE, ic = mwIc, A = M.ads, LN = A.lines, num = dot3;
const app = o => mwApp('sp', {tab: 'Kênh Người Bán', active: 'Kênh Marketing', ...o});
// two nodes in one place: the first until t, the second from t on (nothing moves when they swap)
const flip = (a, b, tl, t) => { tl.on(a, t, 'gone'); return h('span', 'ek-pr', [a, tl.at(b, t)]); };
const sum = i => LN.reduce((a, r) => a + r[i], 0);
const margin = r => r[2] - r[3] - r[4] - r[5];
const money = n => (n < 0 ? '−' : '') + shp(Math.abs(n));
const dec = x => x.toFixed(2).replace('.', ',');
const pct = (a, b) => (a / b * 100).toFixed(1).replace('.', ',') + '%';
const spend = sum(10), clicks = sum(7), impr = sum(6), placed = sum(8), done = sum(9);
const revP = LN.reduce((a, r) => a + r[8] * r[2], 0), revD = LN.reduce((a, r) => a + r[9] * r[2], 0);
const gross = LN.reduce((a, r) => a + r[9] * margin(r), 0);

// the situation: the dashboard looks fine, nobody knows which product pays
export function ekSit(sc, tl) {
  const st = tl.at(mwStats([['Chi phí', shp(spend)], ['Lượt nhấp', num(clicks)], ['Đơn đặt', String(placed)], ['Doanh số', shp(revP)], ['ROAS', dec(revP / spend), 'g', 'theo đơn đặt']]), .3);
  const rows = LN.map((r, i) => tl.at(h('div', 'ek-ln', [mwItem(r[1], r[0], 'Chi phí ' + shp(r[10]) + ' · ' + r[8] + ' đơn đặt', 30), h('i', 'ek-q', '?'), mwTag('Lãi chưa rõ', 'o')]), .9 + i * .3));
  rows.forEach((r, i) => mwPick(tl, r, 2.4 + i * .9, 3.2 + i * .9, 'hl', .5));
  const note = tl.at(mwNote('Doanh số và ROAS chưa trừ giá vốn, phí sàn, mã giảm giá: chưa nói được món nào còn lãi.', 'warn', 'warn'), 5.4);
  const w = app({url: 'banhang.shopee.vn/portal/marketing/pas/index', title: 'Quảng cáo Shopee', sub: 'Tháng 10/2026', body: [st, mwCard('Ba sản phẩm đang chạy quảng cáo', h('div', 'ek-lns', rows)), note]});
  return mwOut(w, sc, tl, 6.3);
}

// the products worth advertising: in stock, a good page, a margin
export function ekSku(sc, tl) {
  const mn = A.min;
  const rule = [`Kho từ ${mn.stock} trở lên`, `Điểm trang từ ${mn.score}`, 'Lãi mỗi đơn dương'].map((t, i) => { const c = h('span', 'ek-ru', [ic('ok'), t]); tl.on(c, .8 + i * .5, 'on'); return c; });
  const mark = (ok, v) => h('span', 'ek-mk ' + (ok ? 'ok' : 'no'), [ic(ok ? 'ok' : 'warn'), v]);
  const rows = A.pool.map(([nm, hue, m, stock, score], i) => {
    const pass = stock >= mn.stock && score >= mn.score && m > 0;
    const res = pass ? mwTag('Chạy quảng cáo', 'g') : stock ? mwTag('Kho còn ' + stock, 'o') : mwTag('Hết hàng', 'r');
    return [mwItem(hue, nm, null, 26), shp(m), mark(stock >= mn.stock, String(stock)), mark(score >= mn.score, String(score)), flip(mwTag('Đang xét'), res, tl, 3 + i * .45)];
  });
  const tb = mwTable([{h: 'Sản phẩm', w: '2.2fr'}, {h: 'Lãi mỗi đơn', w: '1fr', r: true}, {h: 'Kho', w: '.7fr', r: true}, {h: 'Điểm trang', w: '.9fr', r: true}, {h: 'Kết luận', w: '1.3fr'}], rows, {tl, t0: .4, step: .2});
  tb.rows.forEach((r, i) => tl.go(r, 3 + i * .45 - .15, {px: .12}));
  const note = tl.at(mwNote('Món hết hàng thì không chạy: khách bấm vào mà không mua được.', 'info'), 5.5);
  const w = app({url: 'banhang.shopee.vn/portal/marketing/pas/products', title: 'Chọn sản phẩm quảng cáo', sub: A.pool.length + ' sản phẩm', body: [mwCard('Điều kiện để chạy', h('div', 'ek-rus', rule)), mwCard(null, tb), note]});
  return mwOut(w, sc, tl, 6.3);
}

// the ceiling: the margin of one order and half of it for the ad
export function ekMargin(sc, tl) {
  const r = LN[0], m = margin(r);
  const lines = [['Giá bán', shp(r[2])], ['− Giá vốn', shp(r[3])], ['− Phí sàn và thanh toán', shp(r[4])], ['− Mã giảm giá shop chịu', shp(r[5])]];
  const rows = lines.map(([a, b], i) => tl.at(h('div', 'ek-cl', [h('span', 0, a), h('b', 0, b)]), .5 + i * .5));
  const res = tl.at(h('div', 'ek-cl res', [h('span', 0, 'Lãi mỗi đơn'), h('b', 0, shp(m))]), 2.7);
  tl.go(res, 2.9, {px: .4});
  const left = mwCard('Lãi mỗi đơn', h('div', 'ek-cls', [mwItem(r[1], r[0], 'Phân loại 200g', 30), ...rows, res]));
  const big = h('b', 'ek-big', '—');
  tl.swap(big, [{t: 0, text: '—'}, {t: 3.7, text: shp(m / 2)}]);
  const split = tl.at(h('div', 'ek-split', [h('span', 'a', 'Quảng cáo ' + shp(m / 2)), h('span', 'b', 'Giữ lại ' + shp(m / 2))]), 4);
  const right = tl.at(mwCard('Mức trần quảng cáo', h('div', 'ek-ce', [h('small', 0, 'Chi phí quảng cáo tối đa cho mỗi đơn hoàn tất'), big, split])), 3.3);
  const tb = tl.at(mwCard(null, mwTable([{h: 'Sản phẩm', w: '2fr'}, {h: 'Lãi mỗi đơn', w: '1fr', r: true}, {h: 'Mức trần', w: '1fr', r: true}],
    LN.map(x => [x[0], shp(margin(x)), shp(margin(x) / 2)]))), 4.7);
  const note = tl.at(mwNote('Quy tắc khởi đầu, chỉnh lại theo từng shop.', 'info'), 5.7);
  const w = app({url: 'banhang.shopee.vn/portal/finance/margin', title: 'Tính lãi một đơn', sub: 'Trước khi chạy quảng cáo', body: [h('div', 'ek-g2', [left, h('div', 'ek-col', [right, tb])]), note]});
  return mwOut(w, sc, tl, 6.4);
}

// the new ad: name, product, dates, and where it shows
export function ekCreate(sc, tl) {
  const r = LN[0];
  const f1 = mwField('Tên chiến dịch', {req: true}), f2 = mwField('Bắt đầu', {req: true}), f3 = mwField('Kết thúc', {sel: true, value: 'Không giới hạn'});
  tl.type(f1.v, r[0] + ' · tháng 10', .9, 1.2); tl.type(f2.v, '05/10/2026', 2.3, .6);
  mwPick(tl, f1.box, .8, 2.2, 'cur', .2); mwPick(tl, f2.box, 2.3, 3, 'cur', .2);
  const prod = tl.at(h('div', 'ek-pd', [h('small', 0, 'Sản phẩm quảng cáo'), h('div', 'ek-pi', [mwItem(r[1], r[0], shp(r[2]) + ' · kho ' + A.pool[0][3], 30), mwTag('Đã chọn', 'g')])]), 3.1);
  const left = mwCard('Thông tin chiến dịch', h('div', 'ek-fm', [f1, h('div', 'ek-r2', [f2, f3]), prod]));
  const opt = (icon, t, s, on) => { const n = h('div', 'ek-op' + (on ? '' : ' dim'), [h('i', 'ek-rd'), h('div', 0, [h('b', 0, [ic(icon), t]), h('small', 0, s)])]); if (on) tl.on(n, 4.1, 'on'); return n; };
  const o1 = opt('search', 'Quảng cáo tìm kiếm', 'Hiện khi khách gõ từ khóa bạn chọn', true), o2 = opt('eye', 'Quảng cáo khám phá', 'Hiện ở trang của món tương tự; thêm sau', false);
  tl.go(o1, 3.9, {click: true, px: .5});
  const right = tl.at(mwCard('Hình thức hiển thị', h('div', 'ek-ops', [o1, o2])), 3.5);
  const go = mwBtn('Tiếp tục', 'p');
  mwPress(tl, go, 5.7);
  const w = app({url: 'banhang.shopee.vn/portal/marketing/pas/create', title: 'Tạo quảng cáo mới', sub: 'Bước 1 / 3', tools: go, body: h('div', 'ek-g2 e', [left, right])});
  w.bd.append(mwToast('Đã lưu, chọn từ khóa ở bước sau', tl, 6.1));
  return mwOut(w, sc, tl, 6.5);
}

// the keywords: specific ones are picked, the wide one is left out
export function ekKeyword(sc, tl) {
  const K = A.kw, T = [1.3, 1.9, 2.5, 3.1];
  const cbs = K.map(k => h('i', 'ek-cb'));
  let p = 0;
  K.forEach((k, i) => { if (k[4]) tl.on(cbs[i], T[p++], 'on'); });
  const rows = K.map((k, i) => [cbs[i], h('b', 'ek-kt', k[0]), k[1], k[2], shp(k[3]), h('span', 'ek-rk', k[5])]);
  const tb = mwTable([{h: '', w: '26px'}, {h: 'Từ khóa', w: '1.7fr'}, {h: 'Lượt tìm kiếm', w: '1fr'}, {h: 'Cạnh tranh', w: '1fr'}, {h: 'Giá thầu đề xuất', w: '1fr', r: true}, {h: 'Nhận xét', w: '2fr'}], rows, {tl, t0: .4, step: .2, cls: 'ek-kw'});
  const picked = K.map((k, i) => k[4] ? i : -1).filter(i => i >= 0), left = K.map((k, i) => k[4] ? -1 : i).filter(i => i >= 0);
  picked.forEach((i, j) => tl.go(tb.rows[i], T[j] - .15, {px: .05}));
  left.forEach((i, j) => { tl.go(tb.rows[i], 3.9 + j * .7, {px: .3}); tl.on(tb.rows[i], 4.1 + j * .7, 'dim'); });
  const card = mwCard('Từ khóa gợi ý cho ' + LN[0][0], tb, {sub: 'Đã chọn 0/' + K.length});
  tl.swap(card.querySelector('.mw-ct small'), [{t: 0, text: 'Đã chọn 0/' + K.length}, ...T.map((t, j) => ({t: t + .1, text: 'Đã chọn ' + (j + 1) + '/' + K.length}))]);
  const note = tl.at(mwNote('Từ khóa càng cụ thể, khách tìm càng đúng món.', 'info'), 5.5);
  const w = app({url: 'banhang.shopee.vn/portal/marketing/pas/keyword', title: 'Chọn từ khóa', sub: 'Bước 2 / 3', body: [card, note]});
  return mwOut(w, sc, tl, 6.3);
}

// the results the customer meets: our product carries the label "Quảng cáo"
export function ekSerp(sc, tl) {
  const S = A.serp, qw = S.query.split(' '), top = mwSpTop('', {back: true, cam: true});
  tl.type(top.v, S.query, .4, 1.1);
  const mark = t => t.split(' ').map((w, i) => (i ? [' '] : []).concat(qw.includes(w.replace(',', '').toLowerCase()) ? [h('b', 'ek-mt', w)] : [w])).flat();
  const rows = S.rows.map(([t, now, was, sold, hue, ad], i) => tl.at(h('div', 'ek-rs', [mwPic(hue, 58), h('div', 'ek-rb', [h('div', 'ek-rn', mark(t)), mwPrice('sp', now, was), h('div', 'ek-rm', [ad ? h('span', 'ek-ad', 'Quảng cáo') : null, h('small', 0, 'Đã bán ' + sold)])])]), 1.7 + i * .25));
  mwPick(tl, rows[0], 2.8, 0, 'cur', .5);
  const head = tl.at(h('div', 'ek-rc', ['Kết quả cho ', h('b', 0, '“' + S.query + '”')]), 1.5);
  const ph = mwPhone('sp', [head, h('div', 'ek-rl', rows)], {top});
  const side = mwSide([['search', 'Từ khóa khớp', 'Khách gõ đúng từ bạn đã chọn'], ['tag', 'Nhãn Quảng cáo', 'Hiện rõ trên ô sản phẩm'], ['wallet', 'Tính phí khi nhấp', 'Hiện mà không nhấp thì chưa tốn']], tl, 2.2, 1);
  mwLit(side, 0, 3.4, 4.5); mwLit(side, 1, 4.6, 5.6); mwLit(side, 2, 5.7);
  return mwSideOut(ph, side, sc, tl, 6.5);
}

// the places: search is on, discovery is switched on with its own bid
export function ekDiscover(sc, tl) {
  const P = A.place, r = LN[0];
  const sw = (on, t) => { const s = h('i', 'ek-sw' + (on ? ' on' : '')); if (!on) tl.on(s, t, 'on'); return s; };
  const bid = h('span', 'mw-v'); tl.type(bid, shp(P[1][5]), 2.4, .6);
  const bidBox = h('div', 'mw-in', [bid]);
  const pl = (icon, nm, sub, s, b) => h('div', 'ek-pl', [h('i', 'ek-pli', [ic(icon)]), h('div', 'ek-plt', [h('b', 0, nm), h('small', 0, sub)]), b, s]);
  const s2 = sw(false, 1.8), row2 = pl('eye', 'Khám phá', 'Trang của món tương tự', s2, bidBox);
  tl.go(s2, 1.6, {click: true, px: .5}); mwPick(tl, bidBox, 2.4, 3.2, 'cur', .3);
  const left = mwCard('Vị trí hiển thị', h('div', 'ek-pls', [pl('search', 'Tìm kiếm', 'Khi khách gõ từ khóa', sw(true), h('div', 'mw-in', [h('span', 'mw-v', shp(P[0][5]))])), row2]));
  const mini = ([hue, nm, ad]) => h('div', 'ek-mc' + (ad ? ' ad' : ''), [mwPic(hue, 50), h('span', 0, nm), ad ? h('em', 'ek-ad', 'Quảng cáo') : null]);
  const minis = [[150, 'Set quà 3 nến mini', false], [34, r[0], true], [200, 'Khuếch tán que gỗ 150ml', false]].map(mini);
  tl.on(minis[1], 3.5, 'cur'); tl.on(minis[1], 4.5, 'off');
  const right = tl.at(mwCard('Khách thấy ở đâu', h('div', 'ek-st', [h('small', 0, 'Trang chi tiết của một món tương tự'), h('b', 0, 'Có thể bạn cũng thích'), h('div', 'ek-sr', minis)])), 3);
  const tb = tl.at(mwCard('Kết quả tháng này theo vị trí', mwTable([{h: 'Vị trí', w: '1.1fr'}, {h: 'Lượt xem', w: '1fr', r: true}, {h: 'Nhấp', w: '.7fr', r: true}, {h: 'Đơn đặt', w: '.8fr', r: true}, {h: 'Chi phí', w: '1fr', r: true}, {h: 'Chi phí mỗi đơn đặt', w: '1.4fr', r: true}],
    P.map(x => [x[0], num(x[1]), String(x[2]), String(x[3]), shp(x[4]), shp(Math.round(x[4] / x[3]))]))), 4.4);
  const note = tl.at(mwNote('Theo dõi riêng từng vị trí rồi mới quyết định thêm tiền.', 'info'), 5.8);
  const w = app({url: 'banhang.shopee.vn/portal/marketing/pas/placement', title: 'Vị trí quảng cáo', sub: r[0], body: [h('div', 'ek-g2 w', [left, right]), tb, note]});
  return mwOut(w, sc, tl, 6.5);
}

// the daily budget: start small, go up in steps
export function ekBudget(sc, tl) {
  const B = A.budget, n = B.ladder.length;
  const lad = B.ladder.map(([wk, amt, note], i) => {
    const t = .5 + i * .8, x = h('div', 'ek-ld', [h('i', 0, [ic('ok')]), h('div', 0, [h('b', 0, wk + ' · ' + shp(amt) + ' mỗi ngày'), h('small', 0, note)])]);
    tl.on(x, t + .1, 'on'); if (i < n - 1) tl.on(x, t + .8, 'done');
    return tl.at(x, t);
  });
  const f = mwField('Ngân sách hàng ngày', {req: true, hint: 'Tối đa ' + shp(LN[0][11] * B.days) + ' trong ' + B.days + ' ngày'});
  tl.type(f.v, shp(LN[0][11]), 3.1, .6); mwPick(tl, f.box, 3, 4, 'cur', .2);
  const left = mwCard('Tăng từng bước', h('div', 'ek-lds', [...lad, f]), {sub: LN[0][0]});
  const rows = LN.map(r => h('div', 'ek-bd', [mwItem(r[1], r[0], null, 26), h('b', 0, shp(r[11]) + ' / ngày')]));
  rows.forEach((x, i) => tl.at(x, 4.2 + i * .35));
  const total = tl.at(h('div', 'ek-bd tot', [h('span', 0, 'Cộng ba sản phẩm'), h('b', 0, shp(sum(11)) + ' / ngày')]), 5.3);
  const right = mwCard('Ba sản phẩm', h('div', 'ek-bds', [...rows, total]), {sub: '× ' + B.days + ' ngày = ' + shp(spend)});
  const save = mwBtn('Lưu', 'p');
  mwPress(tl, save, 5.9);
  const w = app({url: 'banhang.shopee.vn/portal/marketing/pas/budget', title: 'Ngân sách', sub: 'Bước 3 / 3', tools: save, body: h('div', 'ek-g2 w', [left, right])});
  w.bd.append(mwToast('Đã bật quảng cáo', tl, 6.2));
  return mwOut(w, sc, tl, 6.5);
}

// the report as the marketplace shows it: orders placed
export function ekReport(sc, tl) {
  const st = tl.at(mwStats([['Chi phí', shp(spend)], ['Lượt nhấp', num(clicks)], ['Tỷ lệ nhấp', pct(clicks, impr)], ['Đơn đặt', String(placed)], ['Doanh số', shp(revP)], ['ROAS', dec(revP / spend), 'g']]), .3);
  const rows = LN.map(r => [mwItem(r[1], r[0], null, 24), shp(r[10]), num(r[7]), pct(r[7], r[6]), String(r[8]), shp(r[8] * r[2]), h('b', 'ek-ro', dec(r[8] * r[2] / r[10]))]);
  const tot = ['Cả ba sản phẩm', shp(spend), num(clicks), pct(clicks, impr), String(placed), shp(revP), h('b', 'ek-ro', dec(revP / spend))];
  const tb = mwTable([{h: 'Sản phẩm', w: '2fr'}, {h: 'Chi phí', w: '1fr', r: true}, {h: 'Nhấp', w: '.6fr', r: true}, {h: 'Tỷ lệ nhấp', w: '.9fr', r: true}, {h: 'Đơn đặt', w: '.8fr', r: true}, {h: 'Doanh số', w: '1.1fr', r: true}, {h: 'ROAS', w: '.7fr', r: true}], [...rows, tot], {tl, t0: 1, step: .3});
  tb.rows[3].classList.add('ek-tot');
  tb.rows.forEach((r, i) => tl.go(r, 2.6 + i * .6, {px: .15}));
  const note = tl.at(mwNote('Đây là số theo đơn đặt, gồm cả đơn sau này bị hủy.', 'warn', 'warn'), 5.4);
  const w = app({url: 'banhang.shopee.vn/portal/marketing/pas/report', title: 'Báo cáo quảng cáo', sub: 'Tháng 10/2026', body: [st, mwCard(null, tb), note]});
  return mwOut(w, sc, tl, 6.3);
}

// the orders placed against the orders completed
export function ekNet(sc, tl) {
  const tile = (cls, label, rows) => h('div', 'ek-tile' + cls, [h('small', 0, label), ...rows.map(([a, b]) => h('div', 0, [h('span', 0, a), h('b', 0, b)]))]);
  const a = tl.at(tile('', 'Theo đơn đặt', [['Đơn', String(placed)], ['Doanh số', shp(revP)], ['ROAS', dec(revP / spend)]]), .4);
  const b = tl.at(tile(' k', 'Theo đơn hoàn tất', [['Đơn', String(done)], ['Doanh thu', shp(revD)], ['ROAS', dec(revD / spend)]]), 2.1);
  const cmp = h('div', 'ek-cmp', [a, tl.at(h('i', 'ek-ar', [ic('right')]), 1.8), b]);
  const op = A.open;
  const rows = LN.map((r, i) => [mwItem(r[1], r[0], null, 24), String(r[8]), String(r[9]), String(op.cancelled[i] + op.shipping[i]), shp(r[9] * r[2]), flip(mwTag('...'), h('b', 'ek-ro', shp(Math.round(r[10] / r[9]))), tl, 3.6 + i * .5)]);
  const tb = mwTable([{h: 'Sản phẩm', w: '2fr'}, {h: 'Đơn đặt', w: '.8fr', r: true}, {h: 'Hoàn tất', w: '.8fr', r: true}, {h: 'Chưa xong', w: '.8fr', r: true}, {h: 'Doanh thu hoàn tất', w: '1.3fr', r: true}, {h: 'Chi phí mỗi đơn hoàn tất', w: '1.5fr', r: true}], rows, {tl, t0: 2.7, step: .25});
  tb.rows.forEach((r, i) => tl.go(r, 3.5 + i * .5, {px: .15}));
  const oc = op.cancelled.reduce((x, y) => x + y, 0), os = op.shipping.reduce((x, y) => x + y, 0);
  const note = tl.at(mwNote(oc + ' đơn đã hủy, ' + os + ' đơn đang giao: chỉ đơn hoàn tất mới tính được lãi.', 'warn', 'warn'), 5.5);
  const w = app({url: 'banhang.shopee.vn/portal/order/completed', title: 'Đối chiếu đơn quảng cáo', sub: 'Tháng 10/2026', body: [cmp, tl.at(mwCard(null, tb), 2.7), note]});
  return mwOut(w, sc, tl, 6.4);
}

// the profit left after the ads, product by product
export function ekProfit(sc, tl) {
  const box = (cls, label, v) => h('div', 'ek-bx' + cls, [h('small', 0, label), h('b', 0, v)]);
  const eq = h('div', 'ek-eq', [tl.at(box('', 'Lãi gộp của đơn hoàn tất', shp(gross)), .4), tl.at(h('i', 'ek-op2', '−'), .9), tl.at(box('', 'Chi phí quảng cáo', shp(spend)), 1.1), tl.at(h('i', 'ek-op2', '='), 1.6), tl.at(box(' g', 'Còn lại', shp(gross - spend)), 1.8)]);
  const rows = LN.map(r => { const m = margin(r), left = r[9] * m - r[10]; return [mwItem(r[1], r[0], null, 24), String(r[9]), shp(m), shp(r[9] * m), shp(r[10]), h('b', 'ek-ro ' + (left < 0 ? 'neg' : 'pos'), money(left))]; });
  const tb = mwTable([{h: 'Sản phẩm', w: '2fr'}, {h: 'Đơn hoàn tất', w: '.9fr', r: true}, {h: 'Lãi mỗi đơn', w: '1fr', r: true}, {h: 'Lãi gộp', w: '1fr', r: true}, {h: 'Chi phí QC', w: '1fr', r: true}, {h: 'Còn lại', w: '1fr', r: true}], rows, {tl, t0: 2.4, step: .4});
  tb.rows.forEach((r, i) => tl.go(r, 2.6 + i * .6, {px: .15}));
  const note = tl.at(mwNote('Món đang lỗ chưa cần bỏ ngay: giảm ngân sách và đổi từ khóa trước.', 'info'), 5.4);
  const w = app({url: 'banhang.shopee.vn/portal/finance/ads-profit', title: 'Lãi sau quảng cáo', sub: 'Tháng 10/2026', body: [eq, tl.at(mwCard(null, tb), 2.4), note]});
  return mwOut(w, sc, tl, 6.3);
}

// the decision: the cost of a completed order against the ceiling
export function ekDecide(sc, tl) {
  const D = A.decide, scale = 160000, tone = ['g', 'r', 'b'];
  const rows = LN.map((r, i) => {
    const cost = Math.round(r[10] / r[9]), ceil = margin(r) / 2, over = cost > ceil, t = .5 + i * .8;
    const fl = h('i', 'ek-fl ' + (over ? 'over' : 'ok'), null, {style: `width:${cost / scale * 100}%`});
    tl.on(fl, t + .2, 'on');
    const trk = h('div', 'ek-trk', [fl, h('u', 'ek-cm', [h('small', 0, 'Trần ' + shp(ceil))], {style: `left:${ceil / scale * 100}%`})]);
    const row = h('div', 'ek-db', [mwItem(r[1], r[0], null, 26), h('div', 'ek-dc', [h('div', 'ek-dt', [h('b', 0, shp(cost)), h('small', 0, ' mỗi đơn hoàn tất')]), trk]),
      h('div', 'ek-dd', [flip(mwTag('Đang xét'), mwTag(D[i][0], tone[i]), tl, 3.2 + i * .6), h('small', 0, D[i][1]), h('small', 'ek-nx', 'Ngân sách ' + shp(r[11]) + ' → ' + shp(A.next[i]) + ' mỗi ngày')])]);
    tl.at(row, t);
    tl.go(row, 3.1 + i * .6, {px: .5});
    return row;
  });
  const note = tl.at(mwNote('Ngân sách ngày: ' + shp(sum(11)) + ' → ' + shp(A.next.reduce((a, x) => a + x, 0)) + '. Xem lại sau một tháng.', 'info'), 5.6);
  const w = app({url: 'banhang.shopee.vn/portal/marketing/pas/plan', title: 'Quyết định cho tháng sau', sub: 'Chi phí so với mức trần', body: [mwCard(null, h('div', 'ek-dbs', rows)), note]});
  return mwOut(w, sc, tl, 6.4);
}

export const mocks = {ekSit, ekSku, ekMargin, ekCreate, ekKeyword, ekSerp, ekDiscover, ekBudget, ekReport, ekNet, ekProfit, ekDecide};
