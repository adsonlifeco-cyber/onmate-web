// Film kit "whyv": the three screens only the home-page video "Vì sao phải làm marketing online?" needs: one evening of a customer on the
// phone (video, Google, the shop's profile, Zalo), a Google results page the shop is missing from, and the goal picker of the home page.
// Sample data, made-up brand ("Nhà Thơm"). The names and look-alike marks belong to their owners; this is an illustration.
import {h, html, jar, callout} from '../film-kit.js';
import {ico, chrome, handset, initials, wrap, P} from './core.js';
import {gHead, gOrg} from './google.js';
import {zaloPhone} from './zalo.js';
import {BRAND} from '../film-universe.js';

export const deps = ['google', 'zalo'];

const WI = {
  heart: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
  comment: 'M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18z',
  dir: 'M21.71 11.29l-9-9a.996.996 0 00-1.41 0l-9 9a.996.996 0 000 1.41l9 9c.39.39 1.02.39 1.41 0l9-9a.996.996 0 000-1.41zM14 14.5V12h-4v3H8v-4c0-.55.45-1 1-1h5V7.5l3.5 3.5-3.5 3.5z',
  globe: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95a15.65 15.65 0 00-1.38-3.56A8.03 8.03 0 0118.92 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.987 7.987 0 015.08 16zm2.95-8H5.08a7.987 7.987 0 014.33-3.56A15.65 15.65 0 008.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 01-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z',
  chat: 'M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z',
  cart: 'M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0020 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z',
  chart: 'M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z'
};
const wi = (k, cls = '') => P[k] ? ico(k, cls) : html(`<svg class="pf-i ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${WI[k]}"/></svg>`);

/* ---------- one evening of a customer: four stops on the phone, the same four on a timeline ---------- */
const NIGHT = [
  {at: .3, time: '20:40', t: 'Xem video', s: 'Thấy một cây nến trên video ngắn'},
  {at: 2.6, time: '21:05', t: 'Tìm trên Google', s: 'Gõ "nến thơm cho phòng ngủ"'},
  {at: 5.3, time: '21:20', t: 'Xem cửa hàng', s: 'Giờ mở cửa, ảnh, cách liên hệ'},
  {at: 7.6, time: '21:30', t: 'Nhắn Zalo', s: 'Hỏi mẫu hương còn hàng không'}
];
const SEARCH = [
  ['Góc Nhà Xinh', 'gocnhaxinh.example › chon-nen-thom', 'Cách chọn nến thơm cho phòng ngủ', 'Gợi ý chọn hương và loại sáp cho giấc ngủ dễ chịu.'],
  [BRAND.name, 'nhathom.example › nen-thom', 'Nến thơm thiên nhiên | Nhà Thơm (mẫu)', 'Sáp thiên nhiên, hương dịu. Xem mẫu và nhắn tin tư vấn.'],
  ['Tư Vấn Sáp Nến', 'tuvan.example › sap-nen', 'So sánh các loại sáp nến', 'Mùi hương, thời gian cháy, cách bảo quản.']
];
export function night(sc, tl) {
  const S = NIGHT, page = (n, i) => { tl.on(n, S[i].at); if (S[i + 1]) tl.on(n, S[i + 1].at, 'gone'); return n; };

  // 20:40 a short video
  const vid = page(h('div', 'wy-pg wy-vid', [
    h('div', 'wy-vtop', [h('b', 0, 'Đề xuất'), h('span', 0, 'Đang theo dõi')]),
    jar(30),
    h('div', 'wy-vside', [wi('heart'), wi('comment'), ico('share')]),
    h('div', 'wy-vcap', [h('b', 0, '@gocnhaxinh'), h('span', 0, 'Thắp một cây nến, cả phòng dịu lại')]),
    h('div', 'wy-vbar', [h('i')])
  ]), 0);

  // 21:05 Google on the phone
  const input = h('span', 'wy-typed'), box = h('div', 'wy-sbox', [ico('search', 'wy-mag'), input, ico('mic', 'wy-mic')]);
  const rows = SEARCH.map(([n, u, t, s], i) => tl.at(h('div', 'wy-r', [
    h('div', 'wy-rs', [h('i', 'pf-gf' + (i === 1 ? '' : ' grey'), initials(n)), h('div', 0, [h('b', 0, n), h('small', 0, u)])]),
    h('div', 'wy-rt', t), h('p', 'wy-rd', s)
  ]), S[1].at + 1.9 + i * .25));
  const find = page(h('div', 'wy-pg wy-find', [h('div', 'wy-gtop', [h('span', 'pf-glogo m', [...'Google'].map((c, i) => h('i', 'c' + i, c)))]), box, h('div', 'wy-rl', rows)]), 1);
  tl.go(box, S[1].at + .1, {click: true, px: .3});
  tl.type(input, 'nến thơm cho phòng ngủ', S[1].at + .35, 1.3);
  tl.on(box, S[1].at + .35, 'focus');
  tl.go(rows[1], S[1].at + 2.55, {click: true, px: .55});
  tl.mark(rows[1], S[1].at + 2.6);

  // 21:20 the shop's profile
  const acts = [['phone', 'Gọi'], ['dir', 'Chỉ đường'], ['globe', 'Website'], ['chat', 'Nhắn tin']].map(([k, t], i) => tl.at(h('span', 'wy-ac', [h('i', 0, [wi(k)]), h('em', 0, t)]), S[2].at + .5 + i * .15));
  const shop = page(h('div', 'wy-pg wy-shop', [
    h('div', 'wy-photos', [jar(30), jar(58), jar(18)]),
    h('div', 'wy-sb', [h('b', 'wy-sn', BRAND.name), h('small', 0, 'Cửa hàng nến thơm · ' + BRAND.city), h('div', 'wy-open', [h('b', 0, 'Đang mở cửa'), ' · đến 22:00'])]),
    h('div', 'wy-acts', acts),
    tl.at(h('div', 'wy-sec', [h('b', 0, 'Giới thiệu'), h('p', 0, 'Sáp thiên nhiên, hương dịu. Giao nội thành, có gói quà.')]), S[2].at + 1.1)
  ]), 2);
  tl.go(acts[3], S[2].at + 1.9, {click: true});
  tl.mark(acts[3], S[2].at + 1.95);

  // 21:30 Zalo
  const zl = zaloPhone([{w: 'me', x: 'Mẫu hương nhài còn không shop?', typed: true}, {w: 'oa', x: 'Còn ạ! Bạn muốn xem thêm ảnh thật không?'}], tl, {start: S[3].at + .3, pace: .8});
  zl.querySelectorAll('.zl-date').forEach(n => { n.textContent = '21:30 Hôm nay'; });
  zl.querySelectorAll('.zl-b > small:not(.zl-seen)').forEach((n, i) => { n.textContent = '21:3' + i; });
  const chat = page(h('div', 'wy-pg wy-chat', zl), 3);

  const phone = handset(h('div', 'wy-stack', [vid, find, shop, chat]), 'left wy-dk');
  tl.on(phone, S[1].at - .05, 'lt');
  tl.on(phone, S[3].at, 'zalo');

  // the timeline next to the phone
  const items = S.map((x, i) => {
    const li = tl.at(h('li', 'wy-ti', [h('b', 'wy-tm', x.time), h('div', 0, [h('b', 0, x.t), h('small', 0, x.s)])]), x.at - .1);
    tl.on(li, x.at, 'act');
    if (S[i + 1]) tl.on(li, S[i + 1].at, 'past');
    return li;
  });
  const side = h('div', 'wy-side', [tl.at(h('div', 'wy-sh', [h('small', 0, 'MỘT BUỔI TỐI'), h('b', 0, 'Khách làm gì trước khi nhắn?')]), .1), h('ol', 'wy-tl', items)]);
  return wrap([phone, side, callout(sc.callout, tl, sc.callAt ?? 9.4, {right: '24px', bottom: '28px'})]);
}

/* ---------- the same search, and the shop is not on the page ---------- */
export function miss(sc, tl) {
  const q = sc.query || 'nến thơm cho phòng ngủ';
  const org = (sc.organic || []).map((r, i) => gOrg(r, tl, .5 + i * .45));
  const ghost = tl.at(h('div', 'wy-ghost', [h('i', 'wy-gi', BRAND.ini), h('div', 0, [h('b', 0, BRAND.name), h('small', 0, 'Chưa có trong danh sách khách đang xem')]), h('span', 'wy-gx', 'Vắng mặt')]), 2.7);
  if (org[0]) tl.go(org[0], 1.7, {px: .5, py: .3});
  if (org[1]) tl.go(org[1], 2.4, {px: .5, py: .4});
  tl.go(ghost, 3.2, {px: .45});
  tl.mark(ghost, 3.3);
  return wrap([chrome('google.com/search?q=' + q.replace(/ /g, '+'), h('div', 'pf-res on', [gHead(q, 'Tất cả'), h('div', 'pf-gbody wy-body', [h('div', 'pf-stat', 'Khoảng 3.120.000 kết quả (0,38 giây)'), ...org, ghost])]), 'g', q + ' - Google Tìm kiếm'), callout(sc.callout, tl, sc.callAt ?? 4.6, {right: '40px', bottom: '34px'})]);
}

/* ---------- the goal picker of the home page, as the video's last stop ---------- */
const GOALS = [ // same six goals, same order as the planner in scripts/pages/home.mjs
  ['target', 'Thêm khách từ quảng cáo'], ['home', 'Website nhận yêu cầu'], ['cart', 'Bán hàng trên sàn'],
  ['gear', 'Giảm việc lặp bằng AI'], ['chart', 'Biết số liệu hiệu quả'], ['flag', 'Chưa rõ bắt đầu từ đâu']
];
export function goals(sc, tl) {
  const cards = GOALS.map(([k, t], i) => tl.at(h('div', 'wy-gc', [h('i', 'wy-go', [wi(k)]), h('b', 0, t), h('em', 0, '→')]), .5 + i * .25));
  const result = tl.at(h('div', 'wy-gr', [h('small', 0, 'GỢI Ý CHO BẠN'), h('b', 0, 'Quảng cáo đa kênh'), h('span', 0, 'Chạy quảng cáo theo mục tiêu và theo dõi khách đến từ đâu.')]), 4.2);
  tl.go(cards[0], 3.4, {click: true, px: .4});
  tl.on(cards[0], 3.6, 'sel');
  const panel = h('div', 'wy-gp', [
    h('small', 'wy-gk', 'CHỌN HƯỚNG ĐI'),
    h('b', 'wy-gt', ['Bạn muốn ', h('em', 0, 'điều gì trước?')]),
    h('div', 'wy-gg', cards), result,
    h('span', 'pf-sample wy-sam', 'Dựng lại giao diện trang chủ · dữ liệu mẫu')
  ]);
  return wrap([panel, callout(sc.callout, tl, sc.callAt ?? 5.2, {right: '40px', top: '30px'})]);
}

export const mocks = {night, miss, goals};
