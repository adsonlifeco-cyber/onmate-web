// Film kit "retarget": what Remarketing looks like from both sides, re-created in code: the shop page that records a visit and an abandoned cart,
// the audience builder of the ads console (website, cart, video, customer list), the reminder in a social feed and on a news site, the time windows,
// the frequency report and the "what did the ad add" reading. All data is sample data ("Nhà Thơm" is a made-up brand) and every window carries
// a "dữ liệu mẫu" badge. Audience sizes and the funnel come from film-universe.js (RT_SAMPLE). The names and look-alike marks belong to their
// owners; real screens are decided by the platforms and change often, so this is an illustration.
import {h, html, jar, callout} from '../film-kit.js';
import {ico, chrome, handset, wrap} from './core.js';
import {adsPage} from './google.js';
import {ai, table, funnel, button, kpis} from './atoms.js';
import {BRAND, product, RT_SAMPLE, fmt} from '../film-universe.js';

export const deps = ['google', 'atoms'];
const R = RT_SAMPLE;

const kf = n => n >= 1000 ? (n / 1000).toFixed(1).replace('.', ',') + 'k' : String(n);
const cs = (title, kids, cls = '') => h('div', 'rt-cs ' + cls, [h('div', 'pf-gat', [h('b', 0, title), h('span', 'pf-dm', 'Dữ liệu mẫu')]), kids]);
const consolePage = (url, title, kids, nav = 'Công cụ') => adsPage(url, cs(title, kids), nav);
const pick = product('dan-huong');

/* ---------- the shop: a visit and a cart are recorded, then the visitor leaves ---------- */
export function rtShop(sc, tl) {
  const a0 = R.audiences[0], a1 = R.audiences[1];
  const cn = h('b', 'rt-cn', '1'); tl.on(cn, 2.5);
  const add = h('span', 'rt-add', [ai('cart'), 'Thêm vào giỏ']); tl.on(add, 2, 'press');
  const toast = h('div', 'rt-tst', [ai('ok'), 'Đã thêm vào giỏ hàng']); tl.on(toast, 2.3); tl.on(toast, 4, 'gone');
  const hd = h('div', 'rt-sh', [h('b', 'rt-lg', [h('i', 'rt-bi', BRAND.ini), BRAND.short]), ...['Nến thơm', 'Quà tặng', 'Tinh dầu'].map(t => h('span', 'rt-nv', t)), h('span', 'sp'), h('span', 'rt-ct', [ai('cart'), cn])]);
  const body = h('div', 'rt-sb', [
    h('div', 'rt-pic', [jar(pick.hue)]),
    h('div', 'rt-pi', [h('small', 0, 'Trang chủ › Nến thơm'), h('b', 'rt-pn', pick.name), h('span', 'rt-pr', fmt.vnd(pick.price)),
      h('p', 0, `Hương ${pick.scent.toLowerCase()}, đốt khoảng ${pick.burn}.`), h('div', 'rt-qt', [h('span', 0, '−'), h('b', 0, '1'), h('span', 0, '+')]), add])
  ]);
  const lv = h('div', 'rt-lv', 'Khách rời trang · chưa thanh toán'); tl.at(lv, 4.3);
  const shop = h('div', 'rt-shop', [hd, body, toast, lv]); tl.on(shop, 4.3, 'lv');
  const ev = (name, val, t) => tl.at(h('div', 'rt-ev', [h('i'), h('code', 0, name), h('span', 0, val)]), t);
  const evs = [ev('page_view', '/nen-go-dan-huong', .6), ev('view_item', pick.name, 1.2), ev('add_to_cart', fmt.vnd(pick.price), 2.4)];
  const chips = [a0, a1].map((a, i) => tl.at(h('span', 'rt-chp', [ai('plus'), a.name]), 5.5 + i * .55));
  const tray = h('div', 'rt-tray', [h('div', 'rt-th', [h('b', 0, 'Thẻ website ghi lại'), h('span', 0, 'Google tag · Meta Pixel')]), h('div', 'rt-evs', evs), h('div', 'rt-chs', [h('small', 0, 'Khách vào tệp'), chips])]);
  const win = chrome(BRAND.page('nen-go-dan-huong'), h('div', 'rt-pgw', [shop, tray]), 'rt-win', BRAND.short);
  tl.go(add, 1.4, {}); tl.go(add, 2, {click: true});
  const tab = win.querySelector('.pf-tab');
  tl.go(tab, 3.6, {}); tl.go(tab, 4.1, {click: true});
  tl.go(chips[0], 6.2, {px: .5});
  return wrap([win, callout(sc.callout, tl, sc.callAt ?? 5.6, {right: '40px', bottom: '168px'})]);
}

/* ---------- the audience builder: source -> conditions -> size, and the list of audiences it adds to ---------- */
const SRC = ['Website', 'Video', 'Danh sách', 'Tương tác'];
const AUD = {
  web: {i: 0, src: 0, est: 1, rows: [['Bao gồm', 'Người truy cập trang chứa /san-pham'], ['Trong', null], ['Loại trừ', 'Đã mua · 180 ngày']]},
  cart: {i: 1, src: 0, est: 0, rows: [['Bao gồm', 'Người thêm vào giỏ · sự kiện add_to_cart'], ['Trong', null], ['Loại trừ', 'Người đã mua · sự kiện purchase']]},
  video: {i: 2, src: 1, est: 1, rows: [['Bao gồm', 'Xem ít nhất 50% video “Mở hộp quà”'], ['Trong', null], ['Loại trừ', 'Đã mua · 180 ngày']]},
  upload: {i: 3, src: 2, est: 0, rows: [['Tệp tải lên', `${R.upload.file} · ${fmt.num(R.upload.rows)} dòng`], ['Khớp theo', 'Email, số điện thoại (mã hóa trước khi tải)'], ['Tỷ lệ khớp', `${Math.round(R.upload.match * 100)}% (số mẫu)`]]}
};
export function rtAudiences(sc, tl) {
  const v = AUD[sc.variant] ? sc.variant : 'web', c = AUD[v], a = R.audiences[c.i], up = v === 'upload';
  const tabs = SRC.map(t => h('span', 'rt-sc', t)), tab = tabs[c.src];
  tl.go(tab, .5, {}); tl.go(tab, .9, {click: true}); tl.on(tab, .95, 'on');
  const rows = c.rows.map(([k, val], i) => {
    const sp = h('span', 'rt-v'), box = h('div', 'rt-bx', [sp]), t0 = 1.2 + i * 1.05, txt = val ?? `${a.days} ngày gần nhất`;
    tl.type(sp, txt, t0 + .2, Math.min(1.2, txt.length * .035 + .3));
    return tl.at(h('div', 'rt-cr', [h('small', 0, k), box]), t0);
  });
  if (up) { // the file goes up first, then it is hashed and matched
    const bar = h('div', 'rt-up', [h('i', 0, null, {style: '--p:100%'})]); tl.on(bar, 1.7);
    rows[0].append(bar);
    tl.on(rows[1], 3.4, 'hot');
  }
  const tEst = 1.2 + rows.length * 1.05 + .3, size = up ? Math.round(R.upload.rows * R.upload.match) : a.size;
  const mk = h('i', 'rt-mk'), est = tl.at(h('div', 'rt-es', [
    h('div', 'rt-gg', [h('i'), h('i'), h('i'), mk]), h('div', 'rt-gl', ['Nhỏ', 'Vừa', 'Rộng'].map(t => h('span', 0, t))),
    h('b', 'rt-en', `${kf(size)} người${up ? ' khớp' : ''} · số mẫu`),
    h('small', 0, up ? 'Chỉ dùng dữ liệu khách đã đồng ý; nền tảng mã hóa khi đối sánh.' : 'Google: tối thiểu 100 người hoạt động trong 30 ngày để chạy.')
  ], {style: `--x:${[16, 50, 84][c.est]}%`}), tEst);
  tl.on(est, tEst + .35, 'go');
  const tCreate = tEst + 1.6, create = button('Tạo tệp', {pressAt: tCreate + .1}, tl);
  tl.go(create, tCreate - .7, {}); tl.go(create, tCreate, {click: true});
  const ls = R.audiences.slice(0, c.i + 1).map((x, i) => {
    const row = h('div', 'rt-lr' + (x.exclude ? ' ex' : ''), [h('i', 'rt-ld'), h('div', 0, [h('b', 0, x.name), h('small', 0, `${x.src} · ${kf(x.size)} · ${x.exclude ? 'Loại trừ' : 'Sẵn sàng'}`)])]);
    if (i === c.i) { tl.at(row, tCreate + .45); tl.on(row, tCreate + .5, 'new'); }
    return row;
  });
  const toast = h('div', 'rt-toast', [ico('check'), 'Đã tạo tệp đối tượng']); tl.on(toast, tCreate + .4);
  const build = h('div', 'rt-card rt-bd', [h('b', 'rt-st', '1 · Chọn nguồn'), h('div', 'rt-src', tabs), h('b', 'rt-st', '2 · Điều kiện'), rows, h('b', 'rt-st', '3 · Ước tính quy mô'), est, h('div', 'rt-ac', [button('Hủy', {kind: 'ghost'}), create])]);
  const list = h('div', 'rt-card rt-ls', [h('b', 'rt-st', `Tệp đối tượng · ${R.audiences.length}`), h('div', 'rt-lrs', ls)]);
  const page = consolePage('ads.google.com/aw/audiences/new', 'Trình quản lý đối tượng', [h('div', 'rt-two', [build, list]), toast]);
  return wrap([page, callout(sc.callout, tl, sc.callAt ?? 5, {right: '30px', bottom: '110px'})]);
}

/* ---------- the reminder in a social feed (a cart left behind) and its checkout ---------- */
export function rtFeed(sc, tl) {
  const cta = h('span', 'rt-cta', 'Mua ngay');
  const post = tl.at(h('div', 'rt-fp', [
    h('div', 'rt-fh', [h('i', 'rt-fa', BRAND.ini), h('div', 0, [h('b', 0, BRAND.name), h('small', 0, 'Được tài trợ')]), ico('more')]),
    h('p', 0, 'Bạn còn để quên món này trong giỏ. Chọn lại để hoàn tất đơn.'),
    h('div', 'rt-fm', [jar(pick.hue)]),
    h('div', 'rt-fl', [h('div', 0, [h('small', 0, BRAND.domain.toUpperCase()), h('b', 0, pick.name), h('small', 0, fmt.vnd(pick.price))]), cta]),
    h('div', 'rt-fr', ['Thích', 'Bình luận', 'Chia sẻ'].map(t => h('span', 0, t)))
  ]), .3);
  const ph = h('div', 'rt-fp ghost', [h('i', 'rt-fa'), h('i', 'rt-sk'), h('i', 'rt-sk s')]);
  const order = h('div', 'rt-ord', 'Đặt hàng'); tl.swap(order, [{t: 0, text: 'Đặt hàng'}, {t: 6.7, text: '✓ Đã gửi đơn'}]); tl.on(order, 6.5, 'ok');
  const sheet = h('div', 'rt-ck', [h('i', 'rt-hd'), h('b', 'rt-ct2', 'Giỏ hàng của bạn'), h('div', 'rt-cl', [h('div', 'rt-th2', [jar(pick.hue)]), h('div', 0, [h('b', 0, pick.name), h('small', 0, `1 × ${fmt.vnd(pick.price)}`)])]),
    h('div', 'rt-tt2', [h('span', 0, 'Tạm tính'), h('b', 0, fmt.vnd(pick.price))]), order]);
  tl.on(sheet, 4.9);
  const bar = h('div', 'rt-fb', [h('b', 'rt-fbl', 'facebook'), h('span', 'sp'), ico('search')]);
  tl.go(cta, 3.2, {}); tl.go(cta, 4.3, {click: true}); tl.on(cta, 4.4, 'press');
  tl.go(order, 5.8, {}); tl.go(order, 6.4, {click: true});
  return wrap([handset(h('div', 'rt-fd', [bar, post, ph, sheet]), 'center'), callout(sc.callout, tl, sc.callAt ?? 2.2, {left: '10px', top: '112px'})]);
}

/* ---------- the reminder on a news site: the catalogue puts back the product that was viewed ---------- */
export function rtBanner(sc, tl) {
  const items = [pick, product('tinh-dau'), product('qua-tang')];
  const tiles = items.map((p, i) => tl.at(h('div', 'rt-bt', [h('div', 'rt-bth', [jar(p.hue)]), h('b', 0, p.name.replace(/ \d+\w+$/, '')), h('small', 0, fmt.vnd(p.price)), i ? null : h('em', 0, 'Đã xem')]), 1.5 + i * .35));
  tl.on(tiles[0], 2.9, 'seen');
  const slot = tl.at(h('div', 'rt-ad', [h('div', 'rt-ah', [h('span', 0, 'Quảng cáo'), ai('info')]), h('b', 'rt-at', 'Nến bạn đã xem vẫn còn hàng'), h('small', 'rt-as', 'Chọn lại món vừa xem'), h('div', 'rt-bts', tiles), h('div', 'rt-af', [h('span', 0, BRAND.domain), h('i', 0, 'Mua ngay')])]), 1);
  const map = tl.at(h('div', 'rt-map', [h('div', 0, [h('small', 0, 'Sự kiện khách đã tạo'), h('code', 0, `view_item · id = ${pick.id}`)]), h('b', 0, '⇒'), h('div', 0, [h('small', 0, 'Danh mục sản phẩm'), h('code', 0, `${pick.id} · ${pick.name}`)]), h('i', 'rt-ok', [ai('ok')])]), 3.6);
  tl.on(map, 4.4, 'match');
  const art = h('div', 'rt-art', [h('small', 0, 'GÓC NHÀ · ĐỌC SÁCH'), h('b', 0, 'Dọn lại góc đọc sách trong một buổi chiều'), h('div', 'rt-hero', [jar(200)]), ...[100, 92, 96, 64].map(w => h('i', 'rt-ln', null, {style: `width:${w}%`}))]);
  const page = h('div', 'rt-news', [h('div', 'rt-nh', [h('b', 0, 'Góc Nhà'), h('span', 0, 'Nhà đẹp'), h('span', 0, 'Sống xanh'), h('span', 0, 'Mẹo vặt')]), h('div', 'rt-nb', [art, slot]), map]);
  tl.go(tiles[0], 5.1, {}); tl.go(tiles[0], 5.8, {click: true}); tl.on(tiles[0], 5.9, 'hit');
  return wrap([chrome('gocnha.example/goc-doc-sach', page, 'rt-win', 'Góc Nhà'), callout(sc.callout, tl, sc.callAt ?? 3.2, {left: '40px', bottom: '90px'})]);
}

/* ---------- time windows: the near audience is taken out of the far one, the buyers out of all ---------- */
export function rtWindows(sc, tl) {
  const W = R.windows, tot = 90, spans = [[1, 7], [8, 30], [31, 90]];
  const segs = spans.map(([a, b], i) => h('i', 'rt-sg s' + i, h('b', 0, W[i][0]), {style: `flex:${b - a + 1}`}));
  const buy = h('span', 'rt-bye', 'Khách mua → loại khỏi cả ba tệp, chuyển sang mua lại'); tl.at(buy, 6.7);
  const axis = tl.at(h('div', 'rt-ax', [h('div', 'rt-axs', segs), h('div', 'rt-axl', [h('span', 0, 'Hôm nay'), h('span', 0, '30 ngày'), h('span', 0, `${tot} ngày`)]), buy]), .4);
  const ex = [['Khách đã mua'], ['1–7 ngày', 'Khách đã mua'], ['1–30 ngày', 'Khách đã mua']];
  const rows = [...W.map(([win, say], i) => ({w: win, t: 'Xem sản phẩm', m: say, x: ex[i], n: i})), {w: 'Đã mua', t: 'Khách đã mua', m: 'Chuyển sang mua lại', x: ['Chạy riêng'], n: 3}];
  const tbl = table({cols: [{k: 'w', t: 'Khung', w: '64px'}, {k: 't', t: 'Tệp', w: '1.05fr'}, {k: 'm', t: 'Quảng cáo nói gì', w: '1.15fr'}, {k: 'x', t: 'Loại trừ', w: '1.4fr', f: v => h('span', 'rt-xs', v.map(s => h('em', 0, s)))}], rows, t0: 1.2, step: .45, cls: 'rt-wt'}, tl);
  tbl.rows.forEach((r, i) => { const t = 3.4 + i * 1.15; tl.on(r, t, 'sel'); tl.on(r, t + 1.15, 'past'); tl.go(r, t - .2, {px: .35}); if (i < 3) { tl.on(segs[i], t, 'cur'); tl.on(segs[i], t + 1.15, 'past'); } });
  const warn = tl.at(h('div', 'rt-wn', [ai('info'), 'Tệp 31–90 ngày còn nhỏ: gộp nếu thiếu người.']), 7.6);
  return wrap([consolePage('ads.google.com/aw/adgroups', 'Nhóm quảng cáo theo khung thời gian', [axis, tbl, warn], 'Chiến dịch'), callout(sc.callout, tl, sc.callAt ?? 4.6, {right: '34px', bottom: '40px'})]);
}

/* ---------- frequency: the more often one person sees the ad, the fewer orders come ---------- */
export function rtFreq(sc, tl) {
  const F = R.freq, C = R.conv, D = R.days, W = 262, H = 128, L = 26, B = 18, T = 8, pw = W - L - 6, ph = H - T - B, n = F.length;
  const x = i => L + (i + .5) / n * pw, fy = v => T + ph - v / 5 * ph, cy = v => T + ph - v / 16 * ph, over = F.findIndex(v => v > R.threshold);
  const axis = (ys, fmtY) => ys.map(v => `<line x1="${L}" x2="${W - 6}" y1="${v[1]}" y2="${v[1]}" class="rt-gl"/><text x="${L - 5}" y="${v[1] + 3}" text-anchor="end">${fmtY(v[0])}</text>`).join('') + D.map((d, i) => `<text x="${x(i)}" y="${H - 4}" text-anchor="middle">${d}</text>`).join('');
  const fgrid = axis([0, 1.5, 3, 4.5].map(v => [v, fy(v)]), v => String(v).replace('.', ',')), cgrid = axis([0, 4, 8, 12, 16].map(v => [v, cy(v)]), String);
  const pts = F.map((v, i) => `${x(i).toFixed(1)},${fy(v).toFixed(1)}`).join(' ');
  const dots = F.map((v, i) => `<circle class="rt-dt${i >= over ? ' hi' : ''}" cx="${x(i).toFixed(1)}" cy="${fy(v).toFixed(1)}" r="3.4"/>`).join('');
  const fsvg = html(`<svg class="rt-svg" viewBox="0 0 ${W} ${H}" aria-hidden="true"><g class="rt-gr">${fgrid}</g><line class="rt-th3" x1="${L}" x2="${W - 6}" y1="${fy(R.threshold)}" y2="${fy(R.threshold)}"/><text class="rt-thl" x="${L + 4}" y="${fy(R.threshold) - 4}">Ngưỡng xem lại: ${R.threshold}</text><polyline class="rt-pl" points="${pts}"/>${dots}</svg>`);
  const bars = C.map((v, i) => `<rect class="rt-br${i >= over - 1 ? ' lo' : ''}" x="${(x(i) - 11).toFixed(1)}" y="${cy(v).toFixed(1)}" width="22" height="${(T + ph - cy(v)).toFixed(1)}" rx="3"/><text class="rt-bv" x="${x(i).toFixed(1)}" y="${(cy(v) - 4).toFixed(1)}" text-anchor="middle">${v}</text>`).join('');
  const csvg = html(`<svg class="rt-svg" viewBox="0 0 ${W} ${H}" aria-hidden="true"><g class="rt-gr">${cgrid}</g>${bars}</svg>`);
  tl.on(fsvg.querySelector('.rt-pl'), 1.4);
  [...fsvg.querySelectorAll('.rt-dt')].forEach((d, i) => tl.on(d, 1.4 + i * .2));
  [...csvg.querySelectorAll('.rt-br, .rt-bv')].forEach((b, i) => tl.on(b, 2.2 + Math.floor(i / 2) * .2));
  const drop = Math.round(Math.abs(C[C.length - 1] / C[0] - 1) * 100);
  const k = kpis([{label: 'Tần suất · 7 ngày', value: String(F[n - 1]).replace('.', ','), sub: `Ngưỡng xem lại: ${R.threshold}`}, {label: 'Chuyển đổi mỗi ngày', value: String(C[n - 1]), delta: `${drop}% so với đầu tuần`, up: false}], tl, .3, .25);
  const tip = h('span', 'rt-bub', `${D[over]}: vượt ngưỡng`, {style: `left:${(x(over) / W * 100).toFixed(1)}%;top:${(fy(F[over]) / H * 100).toFixed(1)}%`}); tl.on(tip, 3.6);
  const c1 = tl.at(h('div', 'rt-card', [h('b', 'rt-st', 'Tần suất mỗi người'), h('div', 'rt-plot', [fsvg, tip]), h('small', 'rt-sm', 'Số mẫu')]), 1.2), c2 = tl.at(h('div', 'rt-card', [h('b', 'rt-st', 'Chuyển đổi mỗi ngày'), csvg, h('small', 'rt-sm', 'Số mẫu')]), 1.8);
  const note = tl.at(h('div', 'rt-wn', [ai('warn'), 'Tần suất cao: mở rộng tệp hoặc đổi thông điệp.']), 4.8);
  tl.go(c1, 3.4, {px: .88, py: .35}); tl.go(c2, 5.6, {px: .8, py: .5});
  return wrap([consolePage('ads.google.com/aw/reporting/frequency', 'Báo cáo tần suất · 7 ngày', [k, h('div', 'rt-two r', [c1, c2]), note], 'Chiến dịch'), callout(sc.callout, tl, sc.callAt ?? 3.8, {left: '90px', bottom: '34px'})]);
}

/* ---------- reading the result: the funnel of the audience, and what the ad added to people who come back anyway ---------- */
export function rtUplift(sc, tl) {
  const f = R.funnel, steps = [{label: 'Người trong tệp', v: f.pool}, {label: 'Quay lại', v: f.back}, {label: 'Hoàn tất', v: f.done}, {label: 'Lead phù hợp (CRM)', v: f.fit}];
  const fun = funnel({steps}, tl, .6, .55);
  const fr = h('span', 'rt-fq', `Tần suất trung bình ${String(f.freq).replace('.', ',')}`); tl.at(fr, 1);
  const left = tl.at(h('div', 'rt-card', [h('b', 'rt-st', 'Từ tệp đến lead phù hợp'), fun, fr, h('small', 'rt-sm', 'Một tháng giả định, số mẫu')]), .3);
  const bar = (cls, kids, t) => { const n = h('div', 'rt-ub ' + cls, kids); tl.on(n, t); return n; };
  const baseA = h('i', 'rt-b0', 'Vẫn quay lại'), gain = h('i', 'rt-b1', 'Tăng thêm'), baseB = h('i', 'rt-b0', 'Vẫn quay lại');
  const row1 = h('div', 'rt-ur', [h('b', 0, 'Nhóm thấy quảng cáo'), bar('a', [baseA, gain], 5)]), row2 = h('div', 'rt-ur', [h('b', 0, 'Nhóm đối chứng'), bar('c', [baseB], 4.4)]);
  const right = tl.at(h('div', 'rt-card rt-ut', [h('b', 'rt-st', 'Phần tăng thêm nhờ quảng cáo'), row1, row2,
    h('p', 'rt-up2', [h('span', 0, [h('i', 'b0'), 'Vẫn quay lại dù không có quảng cáo']), h('span', 0, [h('i', 'b1'), 'Phần tăng thêm'])]), h('small', 'rt-sm', 'Minh họa cách đọc, không phải kết quả thật.')]), 4);
  const tiers = [...fun.querySelectorAll('.at-fs')];
  tiers.forEach((t, i) => { tl.go(t, 1.4 + i * .5, {px: .55}); });
  const note = tl.at(h('div', 'rt-wn', [ai('info'), 'Chỉ phần tăng thêm là việc quảng cáo làm được; còn lại khách vốn đã quay lại.']), 7.4);
  tl.go(row2, 6.6, {px: .35});
  return wrap([consolePage('ads.google.com/aw/reporting/audiences', 'Báo cáo tệp · tháng giả định', [h('div', 'rt-two r2', [left, right]), note], 'Chiến dịch'), callout(sc.callout, tl, sc.callAt ?? 6, {right: '30px', bottom: '34px'})]);
}

export const mocks = {rtShop, rtAudiences, rtFeed, rtBanner, rtWindows, rtFreq, rtUplift};
