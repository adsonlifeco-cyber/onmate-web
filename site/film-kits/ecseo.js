// Film kit "ecseo": the screens of the SEO thương mại điện tử video: Search Console with copies of a category (the pages report and the inspection of one address), the sheets of the tree of
// categories, of the addresses and of the products that are out of stock, the page of a category, the filters, the page of a product, the data of the product in the code of the page and its
// tester, the results of Google with the price and the stars, and the page of a product that is out of stock. Sample data from SEO_SAMPLE.ec of film-universe.js ("Nhà Thơm" is a made-up shop;
// the figures are illustrations); nothing here promises a ranking or that Google shows a price. Prefix es-.
import {h, callout, nf} from '../film-kit.js';
import {chrome, wrap} from './core.js';
import {ai} from './atoms.js';
import {gwalk, gchip, gserp, gres, gproducts} from './gdocs.js';
import {SEO_SAMPLE} from '../film-universe.js';

export const deps = ['gdocs', 'atoms'];

const S = SEO_SAMPLE, K = S.ec, P = K.product, CALL = {right: '24px', bottom: '22px'};
const d = n => nf(n) + '₫';
const win = (url, body, tab, cls) => chrome(url, h('div', 'at es-pg ' + (cls || ''), body), 'es-win', tab);
const note = (tl, text, at, cls) => tl.at(h('div', 'es-nt ' + (cls || ''), [ai('info'), h('span', 0, text)]), at);
const toast = (tl, text, at) => tl.at(h('div', 'es-ntc sh', [ai('ok'), h('span', 0, text)]), at);
const addr = w => w.querySelector('.pf-addr > span');
const TONE = {'Đã có mô tả': 'ok', 'Thiếu mô tả': 'warn', 'Nên gộp': 'bad', 'Chuyển hướng 301': 'info', 'Cân nhắc đổi': 'warn', 'Giữ nguyên': 'ok', 'Giữ trang': 'ok', 'Trang báo không còn': 'muted',
  'Tạm hết hàng': 'warn', 'Ngừng bán': 'bad', 'Trỏ về danh mục': 'info', 'Giữ, tự trỏ': 'ok', 'Bỏ khỏi liên kết': 'warn', 'Làm trang riêng': 'ok'};

/* ---------- the shop: the candle drawn in code, the bar, the path of the page, the card of a product ---------- */
const KIND = {'Nến nắp gỗ 200 g': 'wood', 'Nến nắp gỗ 300 g': 'wood big', 'Nến hộp thiếc 100 g': 'tin', 'Hộp quà 3 nến': 'box'};
const candle = kind => h('i', 'es-cd ' + (kind || 'wood'), [h('b'), h('u')]);
const pcard = (name, price, cls) => h('div', 'es-pc ' + (cls || ''), [h('div', 'es-ph', [candle(KIND[name])]), h('b', 0, name), h('span', 0, d(price))]);
const bar = (cur, count) => h('div', 'es-bn', [h('b', 0, 'Nhà Thơm (mẫu)'), ['Sản phẩm', 'Quà tặng', 'Cửa hàng', 'Liên hệ'].map(t => h('span', t === cur ? 'on' : '', t)), h('span', 'es-sf'), h('span', 'es-ct', [ai('cart'), count])]);
const path = parts => { const cs = parts.map(t => h('span', 0, t)); return {cs, node: h('div', 'es-cr', cs.flatMap((s, i) => i ? [h('i', 0, '›'), s] : [s]))}; };

/* ---------- Search Console in a narrow window: the menu is folded, so only the top bar and the report are drawn ---------- */
const top = h2 => h('div', 'es-tp', [ai('list'), h('b', 'es-lg', 'Search Console'), h('span', 'es-pq', [h('i', 0, 'N'), h('span', 0, S.site), ai('down')]), h('span', 'es-sf'), h2, h('i', 'es-av', 'N')]);

/* ---------- the situation: the pages report; 177 addresses are not on Google, 38 of them copies where Google picked another page; the cursor opens that reason and reads the examples ---------- */
export function esIndex(sc, tl) {
  const I = K.index, R = I.rows[1], tot = I.rows.reduce((a, r) => a + r[1], 0);
  const tile = (l, v, cls, at) => tl.at(h('div', 'es-sx ' + cls, [h('span', 0, l), h('b', 0, nf(v))]), at);
  const tiles = h('div', 'es-sxs', [tile('Chưa được lập chỉ mục', tot, 'n', .3), tile('Đã lập chỉ mục', I.on, 'g', .5)]);
  const sbar = tl.at(h('div', 'es-sbar', [h('i', 'g', null, {style: 'flex:' + I.on}), h('i', 'n', null, {style: 'flex:' + tot})]), .7);
  const head = h('div', 'es-tr hd', [h('span', 'es-c1', 'Lý do'), h('span', 'es-c2', 'Xác thực'), h('span', 'es-c3', 'Trang')]);
  const rows = I.rows.map((r, i) => tl.at(h('div', 'es-tr', [h('span', 'es-c1', r[0]), h('span', 'es-c2', 'Không bắt đầu'), h('span', 'es-c3', nf(r[1]))]), .9 + i * .2));
  const DATES = ['03/10/2026', '02/10/2026', '30/09/2026', '28/09/2026'];
  const ex = I.urls.map((u, i) => h('div', 'es-tr', [h('span', 'es-c1 mono', u), h('span', 'es-c3 dt', DATES[i])]));
  const det = tl.at(h('div', 'es-dt', [h('div', 'es-dh', [h('i', 0, '‹'), h('b', 0, R[0])]), h('div', 'es-ds', [h('b', 0, nf(R[1])), h('span', 0, 'trang · các ví dụ đầu tiên')]),
    h('div', 'es-tr hd', [h('span', 'es-c1', 'Địa chỉ URL'), h('span', 'es-c3 dt', 'Thu thập gần nhất')]), ex]), 2.9);
  const nt = note(tl, 'Google tự chọn trang đại diện, có thể khác trang bạn muốn.', 5.9, 'sh');
  tl.go(rows[1], 1.5, {px: .3}); tl.mark(rows[1], 1.6); tl.go(rows[1], 2.4, {px: .3, click: true}); tl.on(rows[1], 3.4, 'off');
  tl.go(ex[0], 3.7, {px: .35}); tl.mark(ex[0], 3.8); tl.on(ex[0], 4.7, 'off');
  tl.go(ex[2], 4.9, {px: .35}); tl.mark(ex[2], 5);
  return wrap([win('search.google.com/search-console/index', [top(), h('div', 'es-bd', [h('div', 'es-hd', [h('b', 0, 'Lập chỉ mục trang'), h('span', 'es-sf'), h('span', 'es-xp', [ai('download'), 'Xuất'])]), tiles, sbar,
    h('b', 'es-sec', 'Lý do khiến trang không được lập chỉ mục'), h('div', 'es-tb', [head, rows]), det]), nt], 'Lập chỉ mục trang – Search Console', 'es-sc'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- the sheet of the tree of categories: the cursor reads the address, the category without words and the one to merge ---------- */
export function esTree(sc, tl) {
  const T = K.tree, rows = T.map(([n, c, a, st]) => [n, String(c), a, gchip(st, TONE[st])]);
  const st = (t, r, c) => ({t, r, c, ref: 'ABCD'[c] + (r + 2), fx: String(T[r][c])});
  const s = gwalk({name: 'Cấu trúc danh mục Nhà Thơm', tabs: ['Cây danh mục', 'Ghi chú'], head: ['Danh mục', 'Sản phẩm', 'Địa chỉ', 'Tình trạng'], w: ['150px', '62px', '150px', 'minmax(0,1fr)'], r: [1], rows, total: 9},
    tl, [st(1.9, 0, 2), st(3.2, 2, 3), st(4.5, 3, 3)]);
  s.grid.classList.add('es-wr');
  s.page.appendChild(tl.at(h('div', 'es-cm sh', [h('i', 'es-av', 'T'), h('div', 0, [h('b', 0, 'Thảo'), h('span', 0, 'Quà tặng có ' + T[2][1] + ' sản phẩm mà chưa có đoạn giới thiệu. Thêm vài câu cho khách chọn.')])]), 5.6));
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- the sheet of addresses: now, remark, proposed, what to do; then the three rules of a good address are ticked ---------- */
export function esUrl(sc, tl) {
  const U = K.urls, rows = U.map(([a, b, c, w]) => [a, b, c, gchip(w, TONE[w])]);
  const st = (t, r, c) => ({t, r, c, ref: 'ABCD'[c] + (r + 2), fx: U[r][c]});
  const s = gwalk({name: 'Kiểm tra địa chỉ trang', tabs: ['Địa chỉ', 'Đã chuyển'], head: ['Địa chỉ hiện tại', 'Nhận xét', 'Địa chỉ đề xuất', 'Việc cần làm'], w: ['152px', '112px', '152px', 'minmax(0,1fr)'], r: [], rows, total: 9},
    tl, [st(1.8, 0, 0), st(3, 1, 1), st(4.2, 3, 3)]);
  s.grid.classList.add('es-wr');
  const tips = ['Chữ thường, nối bằng dấu gạch ngang', 'Nói đúng nội dung của trang', 'Địa chỉ đã tốt thì giữ nguyên'].map((t, i) => tl.at(h('span', 'es-tp2', [ai('ok'), h('span', 0, t)]), 5.2 + i * .3));
  s.page.appendChild(tl.at(h('div', 'es-vs', [h('b', 0, 'Quy tắc cho địa chỉ'), h('div', 'es-tps', tips)]), 4.9));
  tl.go(tips[0], 5.8, {px: .3}); tl.mark(tips[0], 5.9); tl.on(tips[0], 6.7, 'off'); tl.go(tips[2], 6.9, {px: .3}); tl.mark(tips[2], 7);
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the page of a category, as a customer sees it: the path, the words that introduce it, three products, the pages around ---------- */
export function esCat(sc, tl) {
  const C = K.cat, pt = path(['Trang chủ', 'Sản phẩm', 'Nến thơm']);
  const crumb = tl.at(pt.node, .3), title = tl.at(h('h2', 'es-h1', 'Nến thơm'), .5);
  const intro = tl.at(h('div', 'es-in', [h('em', 0, 'Giới thiệu danh mục'), h('p', 0, C.intro)]), .8);
  const cards = C.products.map(([n, p], i) => tl.at(pcard(n, p), 1.4 + i * .25));
  const rel = C.related.map((t, i) => tl.at(h('span', 'es-rl', [ai('link'), t]), 2.4 + i * .2));
  tl.go(pt.cs[1], 1.2, {px: .5}); tl.mark(pt.cs[1], 1.3); tl.on(pt.cs[1], 2.2, 'off');
  tl.go(intro, 2.4, {px: .5}); tl.mark(intro, 2.5); tl.on(intro, 4, 'off');
  tl.go(cards[0], 4.2, {px: .5}); tl.mark(cards[0], 4.3); tl.on(cards[0], 5.3, 'off');
  tl.go(rel[2], 5.6, {px: .5, click: true}); tl.mark(rel[2], 5.7);
  return wrap([win(S.site + '/nen-thom', [bar('Sản phẩm'), crumb, title, intro, h('div', 'es-g3', cards), h('div', 'es-rw', [h('b', 0, 'Danh mục liên quan'), rel])], 'Nến thơm | Nhà Thơm (mẫu)'), callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the filters: a scent is ticked, the address in the bar follows, the price is sorted upward; the list changes twice ---------- */
export function esFilter(sc, tl) {
  const F = K.filtered, FA = K.facets, L = F.list, A = [K.cat.products[2], K.cat.products[0], K.cat.products[1]], B = [L[2], L[0], L[1]];
  const opt = (n, c) => h('div', 'es-ck', [h('i', 'es-bx'), h('span', 0, n), h('em', 0, String(c))]);
  const scents = FA.scent.slice(0, 4).map(([n, c]) => opt(n, c)), first = scents[0];
  tl.on(first, 1.8, 'chk');
  const side = tl.at(h('div', 'es-sd', [h('b', 0, 'Bộ lọc'), h('span', 'es-fg', 'Mùi hương'), scents, h('span', 'es-more', 'Xem thêm (' + (FA.scent.length - 4) + ')'), h('span', 'es-fg', 'Giá'), FA.price.map(([n, c]) => opt(n, c))]), .4);
  const cnt = h('span', 'es-cnt'); tl.swap(cnt, [{t: -1, text: '14 sản phẩm'}, {t: 2.1, text: '3 sản phẩm'}]);
  const chip = tl.at(h('span', 'es-fch', ['Gỗ tuyết tùng', h('i', 0, '✕')]), 2);
  const sortTxt = h('span'); tl.swap(sortTxt, [{t: -1, text: 'Sắp xếp: Mới nhất'}, {t: 4.5, text: 'Sắp xếp: Giá tăng dần'}]);
  const menu = tl.at(h('div', 'es-mn', ['Mới nhất', 'Giá tăng dần', 'Giá giảm dần'].map(t => h('span', t === 'Giá tăng dần' ? 'pk' : '', t))), 3.4); tl.on(menu, 4.6, 'gone');
  const sort = h('span', 'es-so', [sortTxt, ai('down'), menu]);
  const row = (list, cls) => h('div', 'es-g3 ' + (cls || ''), list.map(([n, p]) => pcard(n, p)));
  const rA = row(A), rB = tl.at(row(B, 'ab'), 2.1), rC = tl.at(row(L, 'ab'), 4.7);
  const pt = path(['Trang chủ', 'Sản phẩm', 'Nến thơm']);
  const w = win(F.url0, [bar('Sản phẩm'), tl.at(pt.node, .3), h('div', 'es-fb', [side, h('div', 'es-fm', [h('h2', 'es-h1', 'Nến thơm'), h('div', 'es-fr', [cnt, chip, h('span', 'es-sf'), sort]), h('div', 'es-gw', [rA, rB, rC])])])], 'Nến thơm | Nhà Thơm (mẫu)');
  tl.swap(addr(w), [{t: -1, text: F.url0}, {t: 2, text: F.url0 + '?mui=go'}, {t: 4.6, text: F.url1}]);
  tl.go(first, 1.1, {px: .3, click: true});
  tl.go(sort, 3, {px: .5, click: true});
  tl.go(menu.children[1], 4, {px: .4, click: true});
  tl.go(rC.children[1], 5.6, {px: .5}); tl.mark(rC.children[1], 5.7);
  return wrap([w, callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- the inspection of one address of the filter: it is not on Google, the page it points to is the one Google picked too; the rules for every kind of address wait on the right ---------- */
export function esCanon(sc, tl) {
  const U = 'https://' + K.filtered.url1, C0 = 'https://' + K.filtered.url0, f = h('span', 'es-f1');
  tl.type(f, U, .7, 1.7);
  const box = h('div', 'es-sb', [ai('search'), f]);
  const status = tl.at(h('div', 'es-rs', [h('i', 'es-ri', [ai('info')]), h('div', 0, [h('b', 0, 'URL không có trên Google'), h('span', 0, 'Trang thay thế có thẻ chuẩn thích hợp')])]), 2.5);
  const c1 = tl.at(h('div', 'es-cn', [h('span', 0, 'Trang chuẩn do người dùng khai báo'), h('code', 0, C0)]), 3);
  const c2 = tl.at(h('div', 'es-cn', [h('span', 0, 'Trang chuẩn do Google chọn'), h('code', 0, C0), h('em', 'ok', [ai('ok'), 'Giống trang đã khai báo'])]), 3.4);
  const rules = K.rules.map(([k, ex, , way], i) => tl.at(h('div', 'es-ru', [h('div', 0, [h('b', 0, k), h('code', 0, ex)]), gchip(way, TONE[way])]), 4.2 + i * .25));
  const panel = tl.at(h('div', 'es-rp', [h('b', 'es-h4', 'Cách xử lý từng loại địa chỉ'), rules]), 3.9);
  tl.go(box, .5, {px: .4, click: true});
  tl.go(c1, 3.2, {px: .5}); tl.mark(c1, 3.3); tl.on(c1, 4.2, 'off'); tl.go(c2, 4.4, {px: .5}); tl.mark(c2, 4.5); tl.on(c2, 5.4, 'off');
  tl.go(rules[0], 5.7, {px: .5}); tl.mark(rules[0], 5.8); tl.on(rules[0], 6.7, 'off'); tl.go(rules[3], 6.9, {px: .5}); tl.mark(rules[3], 7); tl.on(rules[3], 7.8, 'off'); tl.go(rules[4], 7.9, {px: .5}); tl.mark(rules[4], 8);
  return wrap([win('search.google.com/search-console/inspect', [top(), h('div', 'es-bd cn', [h('div', 'es-ml', [h('b', 'es-h4', 'Kiểm tra URL'), box, status, c1, c2]), panel])], 'Kiểm tra URL – Search Console', 'es-sc'), callout(sc.callout, tl, sc.callAt ?? 7.2, CALL)]);
}

/* ---------- the page of a product, as a customer sees it: name, price, stock, words, scent, the facts of delivery and return, a review; the product goes into the cart ---------- */
export function esProduct(sc, tl) {
  const pt = path(['Trang chủ', 'Nến thơm', P.short]), cartN = h('em'); tl.swap(cartN, [{t: -1, text: '0'}, {t: 6.6, text: '1'}]); tl.on(cartN, 6.6, 'hot');
  const crumb = tl.at(pt.node, .3), title = tl.at(h('h2', 'es-h2', P.name), .5);
  const price = tl.at(h('div', 'es-pr', [h('b', 0, d(P.price)), h('span', 'es-st ok', 'Còn hàng')]), .8);
  const desc = tl.at(h('p', 'es-dp', P.desc), 1.1);
  const chips = P.scents.map((t, i) => tl.at(h('span', 'es-sn' + (i ? '' : ' on'), t), 1.3 + i * .15));
  const add = h('span', 'es-ad', [ai('cart'), 'Thêm vào giỏ']);
  const info = P.info.map(([k, v], i) => tl.at(h('div', 'es-if', [h('span', 0, k), h('b', 0, v)]), 1.6 + i * .2));
  const rev = tl.at(h('div', 'es-rv', [h('div', 'es-rt', [h('b', 0, P.rating), h('span', 'es-sr', '★★★★★'), h('em', 0, P.reviews + ' đánh giá (mẫu)')]), h('p', 0, '“' + P.quote[0] + '” — ' + P.quote[1])]), 2.6);
  const tt = toast(tl, 'Đã thêm vào giỏ hàng.', 6.7);
  tl.go(title, 1.5, {px: .3}); tl.mark(title, 1.6); tl.on(title, 2.6, 'off');
  tl.go(price, 2.7, {px: .2}); tl.mark(price, 2.8); tl.on(price, 3.8, 'off');
  tl.go(info[2], 4, {px: .5}); tl.mark(info[2], 4.1); tl.on(info[2], 5, 'off');
  tl.go(rev, 5.2, {px: .5}); tl.mark(rev, 5.3); tl.on(rev, 6.1, 'off');
  tl.go(add, 6.3, {px: .5, click: true});
  return wrap([win(S.site + P.path, [bar('Sản phẩm', cartN), crumb, h('div', 'es-pm', [h('div', 'es-pl', [h('div', 'es-ph es-pbig', [candle('wood')]), h('div', 'es-ifs', info)]),
    h('div', 'es-pt', [title, price, desc, h('div', 'es-sns', chips), add, rev])]), tt], P.name + ' | Nhà Thơm (mẫu)'), callout(sc.callout, tl, sc.callAt ?? 7, CALL)]);
}

/* ---------- the code of the page: the data of the product has the old price; it is set to the price the page shows, the match turns green, the page is saved ---------- */
const kp = t => h('span', 'p', t), kk = t => h('span', 'k', '"' + t + '"'), ks = t => h('span', 's', '"' + t + '"');
export function esSchema(sc, tl) {
  const Z = K.schema, tok = h('span', 's', '"' + Z.was + '"');
  tl.swap(tok, [{t: -1, text: '"' + Z.was + '"'}, {t: 4.2, text: '"' + Z.price + '"'}]); tl.on(tok, 4.2, 'fix');
  const code = [
    [h('span', 'g', '<script type="application/ld+json">')], [kp('{')],
    [kp('  '), kk('@context'), kp(': '), ks('https://schema.org'), kp(',')], [kp('  '), kk('@type'), kp(': '), ks('Product'), kp(',')],
    [kp('  '), kk('name'), kp(': '), ks(Z.name), kp(',')], [kp('  '), kk('image'), kp(': '), ks(Z.image), kp(',')], [kp('  '), kk('description'), kp(': '), ks(Z.desc), kp(',')],
    [kp('  '), kk('aggregateRating'), kp(': {')], [kp('    '), kk('@type'), kp(': '), ks('AggregateRating'), kp(',')], [kp('    '), kk('ratingValue'), kp(': '), ks(Z.rating), kp(', '), kk('reviewCount'), kp(': '), ks(Z.count)], [kp('  },')],
    [kp('  '), kk('offers'), kp(': {')], [kp('    '), kk('@type'), kp(': '), ks('Offer'), kp(',')], [kp('    '), kk('price'), kp(': '), tok, kp(',')],
    [kp('    '), kk('priceCurrency'), kp(': '), ks('VND'), kp(',')], [kp('    '), kk('availability'), kp(': '), ks('https://schema.org/InStock')], [kp('  }')], [kp('}')], [h('span', 'g', '</script>')]
  ].map((kids, i) => h('div', 'es-ln', [h('i', 0, String(i + 1)), h('code', 0, kids)]));
  const line = code[13]; tl.on(line, 1, 'bad'); tl.on(line, 4.4, 'okl');
  const pp = h('b', 'es-pp', d(P.price));
  const dv = h('b'); tl.swap(dv, [{t: -1, text: Z.was + ' VND'}, {t: 4.4, text: Z.price + ' VND'}]);
  const mt = h('span', 'es-mt bad'); tl.swap(mt, [{t: -1, text: 'Chưa khớp'}, {t: 4.4, text: 'Khớp'}]); tl.on(mt, 4.4, 'okc');
  const cmp = [['Tên', Z.name, Z.name, 1], ['Giá', pp, dv, 0], ['Tình trạng', 'Còn hàng', 'InStock', 1]].map(([k, a, b, ok], i) => tl.at(h('div', 'es-cp', [h('span', 0, k), h('div', 0, [h('em', 0, 'Trang'), typeof a === 'string' ? h('b', 0, a) : a]), h('div', 0, [h('em', 0, 'Dữ liệu'), b && typeof b === 'string' ? h('b', 0, b) : b])]), .6 + i * .25));
  const save = h('span', 'es-sv', 'Lưu');
  const panel = h('div', 'es-sp', [h('b', 'es-h4', 'So với trang đang hiển thị'), h('div', 'es-pvc', [h('div', 'es-ph es-psm', [candle('wood')]), h('div', 0, [h('b', 0, P.name), h('span', 'es-st ok', 'Còn hàng')])]), cmp, mt]);
  const tt = toast(tl, 'Đã lưu mẫu trang sản phẩm.', 5.9);
  tl.go(line, 1.3, {px: .6}); tl.mark(line, 1.4); tl.on(line, 2.4, 'off');
  tl.go(pp, 2.6, {px: .5}); tl.mark(pp, 2.7); tl.on(pp, 3.6, 'off');
  tl.go(tok, 3.7, {px: .5, click: true});
  tl.go(save, 5.3, {px: .5, click: true});
  return wrap([win(S.site + '/quan-tri/giao-dien/san-pham.html', [h('div', 'es-et', [h('b', 0, 'Mẫu giao diện'), h('span', 'es-ft on', 'san-pham.html'), h('span', 'es-ft', 'danh-muc.html'), h('span', 'es-sf'), save]),
    h('div', 'es-eb', [h('div', 'es-cd2', code), panel]), tt], 'Sửa mã giao diện ‹ Quản trị website', 'es-dk'), callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- the tester of rich results: the address is typed and checked; the fields it read are listed, then the two it only suggests ---------- */
export function esRich(sc, tl) {
  const R = K.rich, url = 'https://' + S.site + P.path, f = h('span', 'es-f1');
  tl.type(f, url, .6, 1.5);
  const inp = h('div', 'es-fi', [ai('link'), f]), btn = h('span', 'es-bt', 'Kiểm tra URL');
  const stt = h('span', 'es-ss'); tl.swap(stt, [{t: -1, text: 'Sẵn sàng kiểm tra'}, {t: 2.4, text: 'Đang kiểm tra…'}, {t: 3.2, text: 'Đã kiểm tra xong'}]); tl.on(stt, 3.2, 'ok');
  const sum = tl.at(h('div', 'es-sm', [h('i', 'es-ok', [ai('ok')]), h('div', 0, [h('b', 0, 'Phát hiện 1 mục hợp lệ'), h('span', 0, 'Đoạn mã sản phẩm · ' + S.site + P.path)])]), 3.3);
  const fields = R.fields.map(([k, v], i) => tl.at(h('div', 'es-rf', [ai('ok'), h('span', 0, k), h('b', 0, v)]), 3.8 + i * .22));
  const hints = R.hints.map((t, i) => tl.at(h('div', 'es-rh', [ai('warn'), h('span', 0, t), h('em', 0, 'Không bắt buộc')]), 5.1 + i * .25));
  const nt = note(tl, 'Hợp lệ là đủ điều kiện; Google quyết định có hiển thị hay không.', 6.8, 'sh');
  tl.go(inp, .4, {px: .4, click: true}); tl.go(btn, 2.1, {px: .5, click: true});
  tl.go(fields[1], 4.7, {px: .5}); tl.mark(fields[1], 4.8); tl.on(fields[1], 5.7, 'off');
  tl.go(hints[0], 5.9, {px: .5}); tl.mark(hints[0], 6);
  return wrap([win('search.google.com/test/rich-results', [h('div', 'es-rt2', [h('b', 'es-gw2', 'Google'), h('span', 0, 'Kiểm tra kết quả nhiều định dạng'), h('span', 'es-sf'), h('i', 'es-av', 'N')]),
    h('div', 'es-rb', [h('div', 'es-tbs', [h('span', 'on', 'URL'), h('span', 0, 'Mã')]), h('div', 'es-rq', [inp, btn]), h('div', 'es-rsx', [h('span', 0, 'Trạng thái:'), stt]), sum, h('div', 'es-rfs', fields), h('b', 'es-h5', 'Gợi ý (' + R.hints.length + ')'), hints]), nt],
    'Kiểm tra kết quả nhiều định dạng', 'es-rr'), callout(sc.callout, tl, sc.callAt ?? 7.2, CALL)]);
}

/* ---------- the results of Google for the search: the block of products and the result of the shop with its price, stars and stock ---------- */
export function esSerp(sc, tl) {
  const E = K.serp;
  const ours = gres({name: 'Nhà Thơm (mẫu)', url: E.url, title: E.title, desc: E.desc, rate: P.rating, n: P.reviews, price: E.cards[0][1], stock: 'Còn hàng'}, '');
  const other = gres({name: 'Quà Tặng Xinh (mẫu)', url: 'https://quatang-xinh.example', title: 'Hộp quà nến thơm & tinh dầu theo dịp', desc: 'Hộp quà tân gia, sinh nhật, cảm ơn khách hàng. Có thiệp viết tay.', rate: '4,4', n: 53, price: 'từ 249.000 ₫', stock: 'Còn hàng'}, '');
  const shop = h('div', 'es-shb', [h('b', 0, 'Sản phẩm'), gproducts(E.cards)]);
  const s = gserp({query: '', tab: 0, count: E.count}, [tl.at(shop, 1.7), tl.at(ours.n, 2.2), tl.at(other.n, 2.5)]);
  tl.type(s.q, E.query, .3, 1.2);
  const nt = note(tl, 'Google quyết định có hiển thị giá và đánh giá hay không.', 6.3, 'sh');
  const c0 = shop.querySelectorAll('.gd-pc')[0];
  tl.go(c0, 3, {px: .5}); tl.mark(c0, 3.1); tl.on(c0, 4.2, 'off');
  tl.go(ours.info, 4.5, {px: .3}); tl.mark(ours.info, 4.6);
  s.page.appendChild(nt);
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- the page of a product that is out of stock: the price and the page stay; the email is left, the customer sees other candles ---------- */
export function esOos(sc, tl) {
  const O = K.oos, pt = path(['Trang chủ', 'Nến thơm', P.short]), f = h('span', 'es-f1');
  tl.type(f, O.email, 1.7, 1.4);
  const crumb = tl.at(pt.node, .3);
  const inp = h('div', 'es-in2', [f]), go = h('span', 'es-ad', 'Báo khi có hàng');
  const ok = tl.at(h('div', 'es-ook', [ai('ok'), h('span', 0, O.ok)]), 4);
  const cd = tl.at(h('code', 'es-av2', 'availability: OutOfStock'), 4.6);
  const like = O.like.map(([n, p], i) => tl.at(pcard(n, p), 5 + i * .2));
  tl.go(inp, 1.4, {px: .4, click: true}); tl.go(go, 3.5, {px: .5, click: true});
  tl.go(like[0], 5.6, {px: .5}); tl.mark(like[0], 5.7); tl.on(like[0], 6.6, 'off'); tl.go(like[2], 6.8, {px: .5}); tl.mark(like[2], 6.9);
  return wrap([win(S.site + P.path, [bar('Sản phẩm'), crumb, h('div', 'es-pm oos', [h('div', 'es-pl', [h('div', 'es-ph es-pdim es-pbig', [candle('wood')])]),
    h('div', 'es-pt', [tl.at(h('h2', 'es-h2', P.name), .5), tl.at(h('div', 'es-pr', [h('b', 0, d(P.price)), h('span', 'es-st bad', 'Tạm hết hàng')]), .8), tl.at(h('p', 'es-dp', O.msg), 1.1), tl.at(h('div', 'es-nf', [inp, go]), 1.3), ok, cd])]),
    h('b', 'es-h4 lk', 'Có thể bạn cũng thích'), h('div', 'es-g3', like)], P.name + ' | Nhà Thơm (mẫu)'), callout(sc.callout, tl, sc.callAt ?? 7.2, CALL)]);
}

/* ---------- the sheet of what is done with each product that is out of stock; the three ways are told in a card ---------- */
export function esGone(sc, tl) {
  const O = K.oos.cases, rows = O.map(([p, st, nt, w]) => [p, gchip(st, TONE[st]), nt, gchip(w, TONE[w])]);
  const st = (t, r, c) => ({t, r, c, ref: 'ABCD'[c] + (r + 2), fx: O[r][c]});
  const s = gwalk({name: 'Sản phẩm hết hàng và ngừng bán', tabs: ['Hết hàng', 'Đã xử lý'], head: ['Sản phẩm', 'Tình trạng', 'Ghi chú', 'Cách xử lý'], w: ['136px', '92px', '152px', 'minmax(0,1fr)'], r: [], rows, total: 9},
    tl, [st(1.8, 0, 3), st(3, 1, 3), st(4.2, 2, 3)]);
  s.grid.classList.add('es-wr');
  const ways = [['ok', 'Tạm hết hàng', 'Giữ trang, báo khi có hàng'], ['info', 'Ngừng bán, có mẫu thay', 'Chuyển hướng 301'], ['muted', 'Không còn gì phù hợp', 'Trang báo không còn']]
    .map(([k, a, b], i) => tl.at(h('div', 'es-wy ' + k, [h('i'), h('b', 0, a), ai('right'), h('span', 0, b)]), 5.1 + i * .3));
  s.page.appendChild(tl.at(h('div', 'es-vs nr', [h('b', 0, 'Ba cách xử lý'), ways]), 4.9));
  tl.go(ways[0], 5.8, {px: .3}); tl.mark(ways[0], 5.9); tl.on(ways[0], 6.7, 'off'); tl.go(ways[2], 6.9, {px: .3}); tl.mark(ways[2], 7);
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

export const mocks = {esIndex, esTree, esUrl, esCat, esFilter, esCanon, esProduct, esSchema, esRich, esSerp, esOos, esGone};
