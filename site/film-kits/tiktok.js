// Film kit "tiktok": the TikTok app (For You feed, Spark Ads, photo carousel, safe zone, partner apps) and TikTok Ads Manager (set-up, Pixel +
// Events API, report) re-created in code. All data is sample data ("Nhà Thơm" is a made-up brand) and every window carries a "dữ liệu mẫu"
// badge. Business numbers come from film-universe.js. The names and look-alike marks belong to their owners; this is an illustration.
import {h, html, jar, vnd, callout} from '../film-kit.js';
import {ico, brand, chrome, handset, initials, wrap, P} from './core.js';
import {BRAND, product, channel, channelTotals, split, funnelOf, rangeTotals, fmt} from '../film-universe.js';

export const deps = [];

/* ---------- icons the shared set does not have ---------- */
const T = {
  heart: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
  comment: 'M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z',
  bookmark: 'M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z',
  fwd2: 'M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z',
  music: 'M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z',
  people: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
  inbox: 'M19 3H4.99c-1.11 0-1.98.89-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.11-.9-2-2-2zm0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19v10z',
  person: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
  chart: 'M5 9.2h3V19H5V9.2zM10.6 5h2.8v14h-2.8V5zm5.6 8H19v6h-2.8v-6z'
};
const ti = (k, cls = '') => P[k] ? ico(k, cls) : html(`<svg class="pf-i ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${T[k]}"/></svg>`);

// the counters under a video are decoration of the sample post, not results
const ENG = {shop: ['12,4 N', '318', '1.206', '402'], creator: ['48,2 N', '1.204', '3.310', '860']};
const CREATOR = 'Thanh Vy';

/* ---------- the app ---------- */
const av = (txt, cls = '') => h('i', 'tk-av ' + cls, txt);
const nav = () => h('div', 'tk-nav', [['home', 'Trang chủ'], ['people', 'Bạn bè'], null, ['inbox', 'Hộp thư'], ['person', 'Hồ sơ']].map((x, i) => x ? h('span', i ? '' : 'on', [ti(x[0]), h('em', 0, x[1])]) : h('span', 'add', [h('b', 0, [ti('plus')])])));
const top = () => h('div', 'tk-top', [h('span', 'lv', 'LIVE'), h('span', 'tb', [h('b', 0, 'Đang follow'), h('b', 'on', 'Dành cho bạn')]), ti('search')]);
const rail = (spark, eng) => {
  const hearts = h('span', 'ct', [ti('heart'), h('small', 0, eng[0])]);
  const n = h('div', 'tk-rail', [h('span', 'av', [av(spark ? initials(CREATOR) : BRAND.ini, spark ? 'cr' : ''), h('b', 'fo', [ti('plus')])]), hearts, ...[['comment', eng[1]], ['bookmark', eng[2]], ['fwd2', eng[3]]].map(([k, c]) => h('span', 'ct', [ti(k), h('small', 0, c)])), h('i', 'disc', [h('b')])]);
  return {n, hearts};
};

// For You feed: In-Feed (one video, the call-to-action bar), Spark Ads (a real post of a creator) and the photo carousel
export function ttFeed(sc, tl) {
  const a = sc.ad || {}, kind = sc.surface || 'infeed', spark = kind === 'spark', car = kind === 'carousel';
  const p = product(a.product || 'dan-huong');
  const cta = h('div', 'tk-cta', [h('span', 0, a.cta || 'Mua ngay'), h('b', 0, '›')]);
  const rl = rail(spark, spark ? ENG.creator : ENG.shop);
  let media = jar(p.hue), extra = [];
  if (car) {
    const ids = a.cards || ['nhai', 'dan-huong', 'tra-trang', 'qua-tang', 'cam-ngot'], at = [1.8, 3.2, 4.6, 6];
    const slides = ids.map(id => { const q = product(id); return h('div', 'tk-sl', [jar(q.hue), h('span', 'tk-ovl', [h('b', 0, q.name), h('small', 0, vnd(q.price))])]); });
    const track = h('div', 'tk-track', slides), dots = ids.map(() => h('i')), count = h('span', 'tk-count', '1/' + ids.length);
    tl.on(dots[0], 0, 'on');
    at.slice(0, ids.length - 1).forEach((t, i) => { tl.on(track, t, 'p' + (i + 1)); tl.on(dots[i], t, 'past'); tl.on(dots[i + 1], t, 'on'); });
    tl.swap(count, ids.map((_, i) => ({t: i ? at[i - 1] : 0, text: (i + 1) + '/' + ids.length})));
    media = track; extra = [count, h('div', 'tk-dots', dots)];
  }
  const label = h('em', 0, spark ? 'Được tài trợ · hợp tác với ' + BRAND.short : 'Được tài trợ');
  const pg = h('i'); tl.on(pg, .3, 'run');
  const cap = h('div', 'tk-cap', [
    h('div', 'who', [h('b', 0, spark ? CREATOR : BRAND.short), spark ? h('span', 'tk-fol', 'Follow') : null, label]),
    h('p', 0, a.text || 'Góc thư giãn cuối ngày: nến sáp thiên nhiên, đốt đến 40 giờ.'),
    h('div', 'snd', [ti('music'), h('span', 0, car ? 'Nhạc thương mại · Chill buổi tối' : 'Âm thanh gốc · ' + (spark ? CREATOR : BRAND.short))])
  ]);
  const screen = h('div', 'tk' + (car ? ' car' : ''), [h('div', 'tk-bg', [media]), top(), ...extra, rl.n, cap, cta, h('div', 'tk-pg', [pg]), nav()]);
  if (sc.popAt) tl.on(cta, sc.popAt, 'pop');
  if (sc.tap !== false) { const t = sc.tapAt || 5.8; tl.go(cta, t, {click: true}); tl.on(cta, t + .3, 'pop'); }
  if (sc.labelAt) { tl.go(label, sc.labelAt - .5, {px: .5}); tl.mark(label, sc.labelAt); }
  if (spark && sc.likeAt) { tl.go(rl.hearts, sc.likeAt - .4, {click: true}); tl.on(rl.hearts, sc.likeAt, 'liked'); }
  return wrap([handset(screen, 'center tkp'), callout(sc.callout, tl, sc.callAt || 3, {left: '18px', top: '150px'})]);
}

// the part of the 9:16 frame the app covers: the button column and the text at the bottom
export function ttSafe(sc, tl) {
  const p = product(sc.product || 'nhai');
  const zr = tl.at(h('div', 'tk-zr', [h('b', 0, 'Cột nút')]), 1);
  const zb = tl.at(h('div', 'tk-zb', [h('b', 0, 'Chữ và nút'), h('small', 0, 'Tên, chú thích, nút kêu gọi')]), 1.8);
  const safe = tl.at(h('div', 'tk-zs', [h('span', 0, 'Vùng an toàn')]), 2.8);
  const ok = tl.at(h('div', 'tk-txt ok', [h('i', 0, [ico('check')]), h('div', 0, [h('b', 0, p.name), h('small', 0, 'Chữ chính nằm trong vùng an toàn')])]), 4.2);
  const no = tl.at(h('div', 'tk-txt no', [h('i', 0, [ico('close')]), h('div', 0, [h('b', 0, 'Giá ' + vnd(p.price)), h('small', 0, 'Sát cột nút: dễ bị che')])]), 6.2);
  tl.go(ok, 4.6, {px: .5}); tl.go(no, 6.6, {px: .88}); tl.mark(no, 6.8);
  const screen = h('div', 'tk safe', [h('div', 'tk-bg', [jar(p.hue)]), zr, zb, safe, ok, no, nav()]);
  return wrap([handset(screen, 'center tkp'), callout(sc.callout, tl, sc.callAt || 7.4, {left: '14px', bottom: '40px'})]);
}

// partner apps: Pangle (a news app) and the global app portfolio (a video-editing app)
export function ttPartner(sc, tl) {
  const p = product(sc.product || 'nhai'), a = sc.ad || {};
  const card = () => h('div', 'tk-pad', [h('span', 'tk-tg', 'Quảng cáo'), h('div', 'tk-pm', [jar(p.hue)]), h('div', 'tk-pb', [h('b', 0, BRAND.short), h('small', 0, a.text || 'Góc thư giãn cuối ngày: nến sáp thiên nhiên…'), h('b', 'tk-pbtn', a.cta || 'Mua ngay')])]);
  const line = (t, s) => h('div', 'tk-line', [h('b', 0, t), h('i'), h('i', 's')]);
  const news = h('div', 'tk-app', [h('div', 'tk-ah', [h('b', 0, 'Tin tức hôm nay'), h('small', 0, 'Ứng dụng đối tác')]), line('Giá xăng giảm nhẹ từ chiều nay'), card(), line('Dự báo mưa rào vào cuối tuần'), line('Lịch thi đấu cuối tuần này')]);
  const edit = h('div', 'tk-app ed', [h('div', 'tk-ah', [h('b', 0, 'Ứng dụng chỉnh video'), h('small', 0, 'Một ứng dụng trong gói ứng dụng')]), h('div', 'tk-exp', [h('span', 0, 'Đang xuất video…'), h('i', 0, [h('b')])]), card(), line('Thêm nhạc và chữ cho video')]);
  tl.on(edit, 4.6, 'show');
  const segs = [['Pangle', 'Mạng đối tác của TikTok, ngoài TikTok.', .8, 4.6], ['Gói ứng dụng toàn cầu', 'Một số ứng dụng khác của cùng hệ sinh thái.', 4.6, 99]].map(([t, s, on, off]) => { const n = h('div', 'tk-sg', [h('b', 0, t), h('small', 0, s)]); tl.at(n, on - .3); tl.on(n, on, 'on'); if (off < 99) tl.on(n, off, 'off'); return n; });
  const sq = tl.at(h('div', 'tk-sq', [h('b', 0, '1:1'), h('small', 0, 'Video vuông · từ 640 × 640 px')]), 2.4);
  const phone = handset(h('div', 'tk-appw', [news, edit]), 'center tkl');
  return wrap([h('div', 'tk-sgs', segs), sq, phone, callout(sc.callout, tl, sc.callAt || 6.4, {right: '14px', bottom: '40px'})]);
}

/* ---------- TikTok Ads Manager ---------- */
const NAV = [['home', 'Tổng quan'], ['flag', 'Chiến dịch'], ['target', 'Đối tượng'], ['image', 'Tài sản'], ['tool', 'Sự kiện']];
const adsPage = (url, main, navOn = 'Chiến dịch', mcls = '') => chrome(url, h('div', 'tk-am', [
  h('div', 'tk-amt', [ico('menu'), brand('TikTok'), h('b', 0, 'TikTok Ads Manager'), h('span', 'sp'), h('span', 'tk-acc', BRAND.name), h('i', 'tk-ua', 'B')]),
  h('div', 'tk-amb', [h('div', 'tk-rl', NAV.map(([k, t]) => h('span', t === navOn ? 'on' : '', [ti(k), h('em', 0, t)]))), h('div', 'tk-amm' + (mcls ? ' ' + mcls : ''), main)])
]), 'tk-win', 'TikTok Ads Manager');
const card = (title, kids, cls = '') => h('div', 'tk-card ' + cls, [title ? h('b', 'tk-ct', title) : null, kids]);
const fld = (label, kid, cls = '') => h('label', 'tk-f ' + cls, [h('span', 'tk-fl', label), h('div', 'tk-in', kid)]);
const wizard = (step, title, main) => {
  const tree = [['Chiến dịch', 'flag', channel('tiktok').campaign], ['Nhóm quảng cáo', 'people', 'Nhóm quảng cáo mới'], ['Quảng cáo', 'image', 'Quảng cáo mới']].map(([n, k, s], i) => h('div', 'tk-st' + (i === step ? ' on' : i < step ? ' done' : ''), [h('i', 0, [i < step ? ico('check') : ti(k)]), h('span', 0, [h('b', 0, n), h('small', 0, s)])]));
  const foot = h('div', 'tk-foot', [h('span', 'tk-fx', 'Đóng'), h('span', 'sp'), h('span', 'tk-fx', 'Quay lại'), h('b', 'tk-fnext', step === 2 ? 'Đăng' : 'Tiếp tục')]);
  return adsPage('ads.tiktok.com/trinh-quan-ly/chien-dich/moi', h('div', 'tk-set', [h('div', 'tk-tree', tree), h('div', 'tk-sm', [h('div', 'tk-sh', [h('b', 0, title)]), h('div', 'tk-sb', main), foot])]), 'Chiến dịch', 'flush');
};

const GOALS = [['fwd', 'Lưu lượng truy cập', 'Đưa người xem sang website của bạn.'], ['card', 'Doanh số', 'Tìm người có khả năng mua hàng.'], ['play', 'Lượt xem video', 'Để nhiều người xem video hơn.']];
const PLACES = [['TikTok', 'Dành cho bạn và nơi khác trong ứng dụng'], ['Pangle', 'Ứng dụng đối tác ngoài TikTok'], ['Gói ứng dụng toàn cầu', 'Ứng dụng khác của hệ sinh thái']];
const mini = (p, text, cta) => h('div', 'tk-mini', [h('div', 'tk-bg', [jar(p.hue)]), h('div', 'tk-mc', [h('b', 0, BRAND.short), h('small', 0, 'Được tài trợ'), h('p', 0, text)]), h('div', 'tk-mcta', [h('span', 0, cta), h('b', 0, '›')])]);

// the three steps of a new campaign, one per scene: goal, ad group, ad
export function ttSetup(sc, tl) {
  const step = sc.step || 'objective', ch = channel('tiktok');
  if (step === 'objective') {
    const pick = sc.pick ?? 1, t0 = .5;
    const cards = GOALS.map(([k, t, d], i) => tl.at(h('div', 'tk-ob', [h('i', 'tk-oi', [ti(k)]), h('div', 0, [h('b', 0, t), h('small', 0, d)]), h('i', 'tk-rd')]), t0 + i * .3));
    const tSel = t0 + GOALS.length * .3 + .6;
    tl.go(cards[pick], tSel, {click: true}); tl.on(cards[pick], tSel + .3, 'sel');
    cards.forEach((c, i) => { if (i !== pick) tl.on(c, tSel + .3, 'dim'); });
    const det = tl.at(card(null, [h('b', 0, 'TikTok sẽ tối ưu cho'), h('p', 0, 'Người có khả năng mua hàng trên website của bạn.'), h('small', 0, 'Đổi mục tiêu là đổi cách hệ thống chọn người xem.')], 'det'), tSel + .8);
    const name = tl.at(fld('Tên chiến dịch', [h('span', 'tk-v', ch.campaign)]), tSel + 1.4);
    return wrap([wizard(0, 'Chọn mục tiêu chiến dịch', [h('p', 'tk-sub', 'Chọn điều bạn muốn khách làm sau khi xem quảng cáo.'), h('div', 'tk-obs', cards), det, name])]);
  }
  if (step === 'group') {
    const rows = PLACES.map(([t, s], i) => tl.at(h('div', 'tk-ck', [h('i', 'tk-cb', [ico('check')]), h('div', 0, [h('b', 0, t), h('small', 0, s)])]), 1.6 + i * .5));
    const val = h('span', 'tk-typed'); tl.type(val, fmt.num(ch.budget), 3.2, 1);
    const budget = fld('Ngân sách hằng ngày', [val, h('em', 0, '₫')]);
    const bid = fld('Giá thầu', [h('span', 'tk-v', 'Số kết quả tối đa')]);
    tl.at(bid, 4.8);
    tl.go(rows[0], 1.9, {px: .4}); tl.go(budget, 3.1, {px: .4}); tl.go(bid, 5.2, {px: .5}); tl.mark(bid, 5.4);
    const note = tl.at(h('small', 'tk-nt', 'Chỉ đặt Chi phí mục tiêu khi đã có đủ đơn để biết mức hợp lý.'), 6.4);
    const left = h('div', 'tk-col', [
      tl.at(card('Điểm đến và tối ưu', [fld('Điểm đến', [h('span', 'tk-v', 'Website')]), fld('Tối ưu cho', [h('span', 'tk-v', 'Chuyển đổi · Mua hàng')])]), .4),
      card('Vị trí', [h('div', 'tk-cks', rows), tl.at(h('small', 'tk-nt', 'Chọn lúc tạo nhóm quảng cáo, không đổi được sau đó.'), 3.2)])
    ]);
    const right = h('div', 'tk-col', [tl.at(card('Ngân sách và giá thầu', [budget, bid, note]), 2.6)]);
    return wrap([wizard(1, 'Nhóm quảng cáo', [h('div', 'tk-two', [left, right])])]);
  }
  // creative: the video sizes, the text with its counter, the live preview
  const p = product(sc.product || 'dan-huong'), txt = sc.text || `Góc thư giãn cuối ngày: nến sáp thiên nhiên, hương ${p.scent.toLowerCase()} dịu nhẹ, đốt đến ${p.burn}.`;
  const field = h('span', 'tk-typed'), cnt = h('small', 'tk-cnt', '0/100');
  tl.type(field, txt, 1.4, 3, cnt, 100);
  const sizes = [['9:16', 'Video dọc', 'chính'], ['1:1', 'Video vuông', 'cho Pangle'], ['16:9', 'Video ngang', 'phụ']].map(([r, t, s], i) => tl.at(h('div', 'tk-sz' + (i ? '' : ' sel'), [h('b', 0, r), h('small', 0, t), h('em', 0, s)]), .4 + i * .25));
  const name = fld('Tên hiển thị', [h('span', 'tk-v', BRAND.name), h('small', 'tk-cnt', BRAND.name.length + '/20')]);
  const text = h('label', 'tk-f tall', [h('span', 'tk-fl', ['Văn bản quảng cáo', cnt]), h('div', 'tk-in', [field])]);
  const cta = fld('Nút kêu gọi hành động', [h('span', 'tk-v', ''), ti('more', 'dn')]); tl.swap(cta.querySelector('.tk-v'), [{t: 0, text: 'Tìm hiểu thêm'}, {t: 6.2, text: 'Mua ngay'}]);
  tl.go(cta, 6, {click: true, px: .6}); tl.on(cta, 6.2, 'hl');
  const utm = `utm_source=${ch.utm[0]}&utm_medium=${ch.utm[1]}`;
  const url = tl.at(fld('Trang đích', [h('span', 'tk-v tk-u', BRAND.page(p.slug) + '?' + utm)]), 7);
  tl.go(text, 1.5, {px: .5, py: .3});
  const left = h('div', 'tk-col', [card('Video và nội dung', [h('div', 'tk-szs', sizes), name, text, cta, url])]);
  const prev = tl.at(card('Xem trước', [h('div', 'tk-pvw', [mini(p, txt, 'Mua ngay')])]), 1);
  return wrap([wizard(2, 'Tạo quảng cáo', [h('div', 'tk-two ad', [left, h('div', 'tk-col s', [prev])])])]);
}

// Pixel and Events API: what reaches TikTok from the shop, and which signals are only signals
export function ttEvents(sc, tl) {
  const f = funnelOf(rangeTotals(23, 29, ['tiktok'])), B = 'Pixel', S = 'Events API';
  const ev = [['ViewContent', [B], f.view, 'Chỉ là tín hiệu'], ['AddToCart', [B], f.cart, 'Chưa trả tiền'], ['Purchase', [B, S], f.purchase, 'Khớp đơn thật']];
  const t0 = 2.6, rows = ev.map(([n, src, c, how], i) => tl.at(h('div', 'tk-tr', [h('span', 'k', [h('i', 'tk-dot'), n]), h('span', 's', src.map(s => h('em', s === S ? 'srv' : '', s))), h('span', 'r', fmt.num(c)), h('span', 'd', how)]), t0 + i * .7));
  const last = rows[rows.length - 1]; tl.go(last, t0 + ev.length * .7 + .3, {px: .4}); tl.on(last, t0 + ev.length * .7 + .5, 'foc');
  const src = (name, sub, t) => tl.at(h('div', 'tk-src', [h('i', 'tk-px', [ti('chart')]), h('div', 0, [h('b', 0, name), h('small', 0, sub)]), h('span', 'tk-live', [h('i'), 'Đang hoạt động'])]), t);
  const head = h('div', 'tk-tr head', [h('span', 'k', 'Sự kiện'), h('span', 's', 'Nguồn'), h('span', 'r', 'Số lần nhận (7 ngày)'), h('span', 'd', 'Cách đọc')]);
  const note = tl.at(h('div', 'tk-capi', [ti('more'), h('span', 0, [h('b', 0, 'event_id'), ' giống nhau giữa hai nguồn để TikTok khử trùng lặp một sự kiện.'])]), t0 + ev.length * .7 + 1.2);
  const main = h('div', 'tk-ev', [h('div', 'tk-amh', [h('b', 0, 'Sự kiện'), h('span', 'tk-dm', 'Dữ liệu mẫu')]), h('div', 'tk-srcs', [src('TikTok Pixel', BRAND.domain + ' · trình duyệt của khách', .4), src('Events API', 'Máy chủ của shop', 1.4)]), h('div', 'tk-tbl', [head, ...rows]), note]);
  return wrap([adsPage('ads.tiktok.com/trinh-quan-ly/su-kien', main, 'Sự kiện')]);
}

// the report by video: orders come from the CRM, not from the views
const ADS = [['Video 15s · Thắp nến buổi tối', .36, 1.15], ['Video 9s · Mở hộp quà', .3, .85], ['Spark · Bài của ' + CREATOR, .2, 1.2], ['Carousel · Năm mùi hương', .14, .75]];
export function ttReport(sc, tl) {
  const tot = channelTotals('tiktok'), rows = split('tiktok', ADS), T0 = .4;
  const kpis = [['Chi phí', fmt.vnd(tot.cost)], ['Hiển thị', fmt.num(tot.impr)], ['Lượt nhấp', fmt.num(tot.clicks)], ['Đơn (CRM)', fmt.num(tot.orders)]].map(([k, v], i) => tl.at(h('div', 'tk-kpi', [h('small', 0, k), h('b', 0, v)]), T0 + i * .25));
  const head = h('div', 'tk-tr head', [h('span', 'k', 'Quảng cáo'), h('span', 'r', 'Chi phí'), h('span', 'r', 'Hiển thị'), h('span', 'r', 'Lượt nhấp'), h('span', 'r', 'Đơn (CRM)'), h('span', 'r c-cpa', 'Chi phí / đơn')]);
  const trs = rows.map((r, i) => tl.at(h('div', 'tk-tr', [h('span', 'k', [h('b', 0, r.name), h('small', 0, 'Đang hoạt động')]), h('span', 'r', fmt.vnd(r.cost)), h('span', 'r', fmt.num(r.impr)), h('span', 'r', fmt.num(r.clicks)), h('span', 'r', fmt.num(r.orders)), h('span', 'r c-cpa', fmt.vnd(Math.round(r.cpa)))]), 1.6 + i * .5));
  const foot = tl.at(h('div', 'tk-tr tot', [h('span', 'k', h('b', 0, 'Tổng ' + rows.length + ' quảng cáo')), h('span', 'r', fmt.vnd(tot.cost)), h('span', 'r', fmt.num(tot.impr)), h('span', 'r', fmt.num(tot.clicks)), h('span', 'r', fmt.num(tot.orders)), h('span', 'r c-cpa', fmt.vnd(Math.round(tot.cpa)))]), 1.6 + rows.length * .5);
  const main = h('div', 'tk-rep', [h('div', 'tk-amh', [h('b', 0, 'Chiến dịch · ' + channel('tiktok').campaign), h('span', 'tk-dm', 'Dữ liệu mẫu')]), h('div', 'tk-amtool', [h('b', 'tk-create', [ico('plus'), 'Tạo']), h('span', 'tk-sch', [ico('search'), 'Tìm kiếm và bộ lọc']), h('span', 'tk-dr', '1 thg 9 – 30 thg 9, 2026')]), h('div', 'tk-kpis', kpis), h('div', 'tk-tbl', [head, ...trs, foot])]);
  const tF = 1.6 + rows.length * .5 + 1.2;
  tl.on(main, tF, 'foc'); tl.go(foot.querySelector('.c-cpa'), tF - .3, {px: .1});
  return wrap([adsPage('ads.tiktok.com/trinh-quan-ly/bao-cao', main, 'Chiến dịch')]);
}

export const mocks = {ttFeed, ttSafe, ttPartner, ttSetup, ttEvents, ttReport};
