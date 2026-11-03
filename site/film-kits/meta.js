// Film kit "meta": Facebook, Messenger, the instant form and Meta Ads Manager (and Instagram, below) re-created in code. All data is sample data
// ("Nhà Thơm" is a made-up brand) and every window carries a "dữ liệu mẫu" badge. Numbers come from film-universe.js. The names and look-alike
// marks belong to their owners; this is an illustration, not the real product.
import {h, html, jar, vnd, callout} from '../film-kit.js';
import {ico, chrome, handset, initials, wrap, P} from './core.js';
import {BRAND, product, channel, PERIOD, channelTotals, rowsByChannel, split, funnelOf, rangeTotals, fmt, customer} from '../film-universe.js';

export const deps = [];

/* ---------- icons that the shared set does not have ---------- */
const M = {
  like: 'M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z',
  comment: 'M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18z',
  fwd2: 'M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z',
  globe: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z',
  heart: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
  bookmark: 'M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z',
  bell: 'M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z',
  people: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
  store: 'M20 4H4v2h16V4zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6h1zm-9 4H6v-4h6v4z',
  playc: 'M10 16.5l6-4.5-6-4.5v9zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z',
  cart: 'M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0020 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z',
  chart: 'M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z',
  eye: 'M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z',
  cursor: 'M13.64 21.97c-.35 0-.67-.19-.83-.51L10.3 16.4l-3.9 3.62c-.29.27-.7.34-1.06.18-.36-.16-.6-.5-.6-.9V4.1c0-.39.23-.74.6-.9.35-.16.77-.09 1.06.18l12.3 11.4c.3.28.4.7.26 1.08-.14.38-.5.64-.9.64h-4.6l2.4 4.78c.25.5.04 1.1-.46 1.34l-.9.44c-.15.07-.3.1-.46.1z',
  edit: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 000-1.41l-2.34-2.34a.996.996 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
  down: 'M7 10l5 5 5-5z',
  info: 'M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z',
  verified: 'M23 12l-2.44-2.78.34-3.68-3.61-.82-1.89-3.18L12 3 8.6 1.54 6.71 4.72l-3.61.81.34 3.68L1 12l2.44 2.78-.34 3.69 3.61.82 1.89 3.18L12 21l3.4 1.46 1.89-3.18 3.61-.82-.34-3.68L23 12zm-12.91 4.72l-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48-7.33 7.35z'
};
const mi = (k, cls = '') => html(`<svg class="pf-i ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${M[k]}"/></svg>`);
const ic = (k, cls = '') => P[k] ? ico(k, cls) : mi(k, cls);
// the Messenger lightning-bubble (a look-alike drawn in code)
const msgLogo = cls => html(`<svg class="pf-i ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.2 5.42 3.15 7.16.16.14.26.35.27.57l.05 1.78a.8.8 0 001.12.71l1.98-.87c.17-.07.35-.09.53-.04.9.25 1.86.38 2.9.38 5.64 0 10-4.13 10-9.7S17.64 2 12 2zm5.8 7.5l-2.95 4.67a1.5 1.5 0 01-2.17.4l-2.34-1.75a.6.6 0 00-.7 0l-3.16 2.4c-.42.32-.97-.19-.69-.64l2.95-4.67a1.5 1.5 0 012.17-.4l2.34 1.75c.21.16.5.16.7 0l3.16-2.4c.42-.32.97.19.69.64z" fill="currentColor" fill-rule="evenodd"/></svg>`);
const metaLogo = () => html('<svg class="fb-ml" viewBox="0 0 64 32" aria-hidden="true"><path d="M9 26c-4.5 0-6.5-4.4-6.5-9.6S5.2 6 9.7 6c4 0 7 3.6 10.3 9.2l4.1 6.9C27 26.9 29 28 31.4 28" fill="none" stroke="#0866ff" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" transform="translate(1 -2)"/><path d="M55 26c4.5 0 6.5-4.4 6.5-9.6S58.8 6 54.3 6c-4 0-7 3.6-10.3 9.2l-4.1 6.9C37 26.9 35 28 32.6 28" fill="none" stroke="#0866ff" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" transform="translate(1 -2)"/></svg>');
const fbWord = () => h('span', 'fb-word', 'facebook');

const pageAv = cls => h('i', 'fb-av ' + (cls || ''), BRAND.ini);
const globe = () => mi('globe', 'fb-gl');
const money = n => vnd(n);

/* ---------- the shared pieces of a Facebook post ---------- */
const actions = () => h('div', 'fb-act', [h('span', 0, [mi('like'), 'Thích']), h('span', 0, [mi('comment'), 'Bình luận']), h('span', 0, [mi('fwd2'), 'Chia sẻ'])]);
const media = p => h('div', 'fb-media', [jar(p.hue), h('span', 'fb-ovl', [h('b', 0, p.name), h('small', 0, money(p.price))])]);
// the sponsored post. Returns the pieces a screen may type into or point at.
export const adPost = (a, tl) => {
  const p = product(a.product || 'nhai'), text = h('p', 'fb-pt', a.text), title = h('b', 0, a.title || p.name), cta = h('span', 'fb-cta', a.cta || 'Mua ngay');
  const n = h('div', 'fb-post ad', [
    h('div', 'fb-ph', [pageAv(), h('div', 'fb-pn', [h('b', 0, BRAND.name), h('small', 0, ['Được tài trợ · ', globe()])]), ico('more', 'fb-pm'), ico('close', 'fb-pm')]),
    text, media(p),
    h('div', 'fb-link', [h('div', 'fb-lt', [h('small', 0, BRAND.domain.toUpperCase()), title]), cta]),
    actions()
  ]);
  return {n, text, title, cta, media: n.querySelector('.fb-media')};
};
// the same ad as a carousel: cards slide sideways
const carouselAd = (a, tl) => {
  const ids = a.cards || ['nhai', 'dan-huong', 'tra-trang', 'qua-tang'];
  const cards = ids.map(id => { const p = product(id); return h('div', 'fb-cc', [h('div', 'fb-cm', [jar(p.hue)]), h('div', 'fb-cf', [h('div', 0, [h('b', 0, p.name), h('small', 0, money(p.price))]), h('span', 0, 'Mua ngay')])]); });
  const track = h('div', 'fb-track', cards);
  tl.on(track, 2.6, 'p1'); tl.on(track, 4.4, 'p2'); tl.on(track, 6.2, 'p3');
  const n = h('div', 'fb-post ad car', [
    h('div', 'fb-ph', [pageAv(), h('div', 'fb-pn', [h('b', 0, BRAND.name), h('small', 0, ['Được tài trợ · ', globe()])]), ico('more', 'fb-pm'), ico('close', 'fb-pm')]),
    h('p', 'fb-pt', a.text), h('div', 'fb-carw', [track]), actions()
  ]);
  return {n, cta: cards[1].querySelector('.fb-cf span'), track};
};

/* ---------- Facebook app: the feed with a sponsored post ---------- */
const FRIEND = {n: 'Ngọc Mai', x: 'Cuối tuần ở nhà, pha ấm trà và đọc nốt quyển sách dang dở.'};
export function fbFeed(sc, tl) {
  const car = sc.format === 'carousel', ad = car ? carouselAd(sc.ad, tl) : adPost(sc.ad, tl);
  const friend = h('div', 'fb-post friend', [
    h('div', 'fb-ph', [h('i', 'fb-av f1', initials(FRIEND.n)), h('div', 'fb-pn', [h('b', 0, FRIEND.n), h('small', 0, ['3 giờ · ', globe()])]), ico('more', 'fb-pm')]),
    h('p', 'fb-pt', FRIEND.x), h('div', 'fb-photo'),
    h('div', 'fb-rxr', [h('span', 'fb-rx', [h('i', 'l', [mi('like')]), h('i', 'h', [mi('heart')])]), h('span', 0, 'Bạn, Hạnh và 24 người khác'), h('em', 0, '6 bình luận')]),
    actions()
  ]);
  const comp = h('div', 'fb-comp', [pageAv('me'), h('span', 'fb-cin', 'Bạn đang nghĩ gì?'), ico('image', 'fb-ci')]);
  const scroll = h('div', 'fb-scroll', [comp, h('i', 'fb-gap'), friend, h('i', 'fb-gap'), ad.n]);
  tl.on(scroll, 1.1, 'scrolled');
  const tabs = ['home', 'people', 'playc', 'store', 'bell', 'menu'].map((k, i) => h('span', i ? '' : 'on', [ic(k)]));
  const screen = h('div', 'fb-app', [
    h('div', 'fb-top', [fbWord(), h('span', 'sp'), h('i', 'fb-rb', [ico('plus')]), h('i', 'fb-rb', [ico('search')]), h('i', 'fb-rb', [msgLogo()])]),
    h('div', 'fb-tabs', tabs), h('div', 'fb-vp', [scroll])
  ]);
  if (sc.tap ?? !car) { tl.go(ad.cta, sc.tapAt || 5.6, {click: true, dy: -360}); tl.on(ad.cta, (sc.tapAt || 5.6) + .3, 'hl'); }
  return wrap([handset(screen, 'center'), callout(sc.callout, tl, sc.callAt || 2.8, {left: '8px', top: '168px'})]);
}

/* ---------- Messenger: the chat that opens from a "Send message" ad ---------- */
const ICE = ['Giá nến hoa nhài?', 'Cách đặt hàng?', 'Giao hàng bao lâu?'];
// msgs: [{w:'me', x, typed?}, {w:'oa', x}, {w:'card', id, btn}, {w:'chips', list}]
export function messenger(sc, tl) {
  const flow = h('div', 'ms-flow'), dock = h('div', 'ms-dock'), input = h('span', 'ms-typed'), ph = h('span', 'ph', 'Aa'), send = h('i', 'ms-send', [ico('send')]);
  const comp = h('div', 'ms-comp', [h('i', 'ms-pl', [ico('plus')]), ico('lens', 'ms-ic'), ico('image', 'ms-ic'), h('div', 'ms-in', [ph, input]), h('span', 'ms-end', [mi('like', 'idle'), send])]);
  const show = (n, at) => { flow.append(n); tl.on(n, at); return n; };
  const bubble = (cls, kid) => h('div', 'ms-m ' + cls, [cls.startsWith('oa') ? pageAv('sm') : null, h('div', 'ms-b', kid)]);
  const ref = h('div', 'ms-ref', [h('div', 'ms-rm', [jar(product('nhai').hue)]), h('div', 0, [h('small', 0, 'Từ quảng cáo'), h('b', 0, sc.ref || product('nhai').name)])]);
  flow.append(h('div', 'ms-date', '10:41'), ref);
  let t = sc.start ?? .6; const pace = sc.pace || 1;
  (sc.msgs || []).forEach(m => {
    if (m.w === 'chips') {
      const row = h('div', 'ms-ice', m.list.map(x => h('span', 0, x)));
      dock.append(row); tl.on(row, t); if (m.pick != null) { tl.go(row.children[m.pick], t + 1, {click: true}); tl.on(row.children[m.pick], t + 1.2, 'hl'); tl.on(row, t + 1.5, 'gone'); t += 1.8; } else t += .9 * pace;
    } else if (m.w === 'me') {
      if (m.typed) {
        const d = Math.max(1, m.x.length * .042 * pace);
        tl.go(comp.querySelector('.ms-in'), t - .2, {px: .3}); tl.type(input, m.x, t, d); tl.on(comp, t, 'has');
        t += d + .35; tl.go(send, t - .15, {click: true}); tl.on(comp, t, 'sent');
      } else t += .5 * pace;
      show(bubble('me', m.x), t); t += .7 * pace;
    } else {
      const ty = bubble('oa typing', [h('i'), h('i'), h('i')]); flow.append(ty); tl.on(ty, t); tl.on(ty, t + .85 * pace, 'gone'); t += .9 * pace;
      if (m.w === 'card') { const p = product(m.id || 'nhai'); show(h('div', 'ms-m oa card', [pageAv('sm'), h('div', 'ms-b', [h('div', 'ms-cm', [jar(p.hue)]), h('b', 0, p.name), h('small', 0, money(p.price) + ' · ' + BRAND.domain), h('div', 'ms-cb', m.btn || 'Xem chi tiết'), h('div', 'ms-cb', m.btn2 || 'Đặt hàng')])]), t); }
      else show(bubble('oa', m.x), t);
      t += .6 * pace;
    }
  });
  const head = h('div', 'ms-h', [ico('back', 'ms-bk'), h('span', 'ms-hav', [pageAv('md'), h('i', 'ms-on')]), h('div', 'ms-nm', [h('b', 0, [BRAND.name, mi('verified', 'ms-vf')]), h('small', 0, 'Thường trả lời trong vài phút')]), ico('phone', 'ms-hi'), ico('video', 'ms-hi')]);
  const intro = h('div', 'ms-intro', [pageAv('xl'), h('b', 0, BRAND.name), h('small', 0, 'Trang · Nến thơm thiên nhiên')]);
  const body = h('div', 'ms-chat', [intro, flow]);
  return wrap([handset(h('div', 'ms', [head, body, dock, comp]), 'center ms-phone'), callout(sc.callout, tl, sc.callAt || 5.5, {left: '24px', top: '110px'})]);
}

/* ---------- Instant form (lead ad) ---------- */
export function leadForm(sc, tl) {
  const c = customer(sc.customer || 'c11'), email = (c.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/\s+/g, '.')) + '@mail.example';
  const rows = [['Họ và tên', c.name], ['Số điện thoại', c.phone], ['Email', email]];
  const fields = rows.map(([l, v], i) => { const val = h('span', 'fb-typed'); tl.type(val, v, 2.2 + i * 1.3, .9); const row = h('div', 'fb-lf', [h('small', 0, l), h('div', 'fb-lv', [val, h('em', 0, 'Điền sẵn')])]); tl.go(row, 1.9 + i * 1.3, {click: true, px: .45}); return row; });
  const next = h('b', 'fb-lbtn', 'Tiếp'), send = h('b', 'fb-lbtn', 'Gửi'), done = h('b', 'fb-lbtn', 'Truy cập trang web');
  const sheet = h('div', 'fb-form', [
    h('div', 'fb-fh', [ico('close'), h('b', 0, BRAND.name), h('span', 'sp')]),
    h('div', 'fb-fp p1', [h('div', 'fb-fbrand', [pageAv('md'), h('div', 0, [h('b', 0, sc.title || 'Nhận tư vấn chọn nến'), h('small', 0, 'Biểu mẫu của ' + BRAND.name)])]), h('p', 'fb-fi', sc.intro || 'Để lại thông tin, shop sẽ gọi tư vấn hương nến phù hợp.'), ...fields, h('p', 'fb-priv', ['Khi gửi, bạn đồng ý chia sẻ thông tin này với ', h('b', 0, BRAND.name), '. Xem ', h('u', 0, 'Chính sách quyền riêng tư'), '.']), next]),
    h('div', 'fb-fp p2', [h('b', 'fb-rv', 'Xem lại thông tin của bạn'), ...rows.map(([l, v]) => h('div', 'fb-rr', [h('small', 0, l), h('span', 0, l === 'Email' ? email : v)])), send]),
    h('div', 'fb-fp p3', [h('i', 'fb-ok', [ico('check')]), h('b', 'fb-th', 'Cảm ơn bạn!'), h('p', 'fb-fi', sc.thanks || 'Shop đã nhận thông tin và sẽ liên hệ với bạn.'), done])
  ]);
  tl.go(next, 6.2, {click: true}); tl.on(next, 6.5, 'hl'); tl.on(sheet, 6.8, 's2');
  tl.go(send, 8, {click: true}); tl.on(send, 8.3, 'hl'); tl.on(sheet, 8.6, 's3');
  const bg = adPost({text: sc.adText || 'Nhận tư vấn chọn hương nến phù hợp với căn phòng của bạn.', cta: 'Đăng ký', title: 'Để lại số điện thoại để được tư vấn', product: 'oai-huong'}, tl);
  tl.go(bg.cta, .6, {click: true, dy: -0}); tl.on(bg.cta, .9, 'hl'); tl.on(sheet, 1.1, 'on');
  const under = h('div', 'fb-under', [bg.n]);
  return wrap([handset(h('div', 'fb-app lf', [h('div', 'fb-top', [fbWord()]), under, sheet]), 'center'), callout(sc.callout, tl, sc.callAt || 3.6, {left: '24px', top: '150px'})]);
}

/* ---------- Instagram ---------- */
const igWord = () => h('span', 'ig-word', 'Instagram');
const igAv = (cls, name) => h('i', 'ig-av ' + (cls || ''), name || BRAND.ini);
const igBar = () => h('div', 'ig-nav', ['home', 'search', 'plus', 'playc', 'people'].map((k, i) => h('span', i ? '' : 'on', [ic(k)])));
// carousel: slides move sideways, the dots and the "1/4" counter follow
const igCarousel = (a, tl) => {
  const ids = a.cards || ['nhai', 'dan-huong', 'tra-trang', 'qua-tang'], at = [2.4, 4, 5.6];
  const slides = ids.map(id => { const q = product(id); return h('div', 'ig-cs', [jar(q.hue), h('span', 'fb-ovl', [h('b', 0, q.name), h('small', 0, money(q.price))])]); });
  const track = h('div', 'ig-track', slides), dots = ids.map(() => h('i')), count = h('span', 'ig-count', '1/' + ids.length);
  dots[0].classList.add('on');
  at.slice(0, ids.length - 1).forEach((t, i) => { tl.on(track, t, 'p' + (i + 1)); tl.on(dots[i], t, 'past'); tl.on(dots[i + 1], t, 'on'); });
  tl.swap(count, ids.map((_, i) => ({t: i ? at[i - 1] : 0, text: (i + 1) + '/' + ids.length})));
  return h('div', 'ig-media car', [track, count, h('div', 'ig-dots', dots)]);
};
export function igFeed(sc, tl) {
  const a = sc.ad, p = product(a.product || 'nhai'), car = sc.format === 'carousel', cta = h('div', 'ig-cta', [h('span', 0, a.cta || 'Mua sắm ngay'), ico('fwd')]);
  const stories = [['Bạn', 'me'], ['hoa.xinh', 's1'], ['bep_nha', 's2'], ['nho_sach', 's3'], ['an.an', 's4']].map(([n, c]) => h('div', 'ig-sty', [h('span', 'ring', [igAv(c, initials(n.replace(/[._]/g, ' ')))]), h('small', 0, n)]));
  const post = h('div', 'ig-post', [
    h('div', 'ig-ph', [igAv('', BRAND.ini), h('div', 'ig-pn', [h('b', 0, 'nhathom.mau'), h('small', 0, 'Được tài trợ')]), ico('more')]),
    car ? igCarousel(a, tl) : h('div', 'ig-media', [jar(p.hue), h('span', 'fb-ovl', [h('b', 0, p.name), h('small', 0, money(p.price))])]),
    cta,
    h('div', 'ig-ar', [mi('heart'), mi('comment'), ico('send'), h('span', 'sp'), mi('bookmark')]),
    h('div', 'ig-cap', [h('b', 0, 'nhathom.mau '), a.text, h('em', 0, ' xem thêm')])
  ]);
  const feed = h('div', 'ig-feed', [h('div', 'ig-stories', stories), post]);
  tl.on(feed, 1.1, 'scrolled');
  if (sc.tap ?? !car) { tl.go(cta, sc.tapAt || 5.6, {click: true, dy: -86}); tl.on(cta, (sc.tapAt || 5.6) + .3, 'hl'); }
  const screen = h('div', 'ig', [h('div', 'ig-top', [igWord(), h('span', 'sp'), mi('heart'), msgLogo('ig-m')]), h('div', 'ig-vp', [feed]), igBar()]);
  return wrap([handset(screen, 'center'), callout(sc.callout, tl, sc.callAt || 3, {left: '24px', top: '120px'})]);
}
// full-screen vertical formats: Stories (swipe up) and Reels (right rail)
export function igVertical(sc, tl) {
  const a = sc.ad, p = product(a.product || 'nhai'), reels = sc.surface === 'reels';
  const bars = reels ? null : h('div', 'ig-bars', [h('i', 'on'), h('i'), h('i')]);
  const cta = h('div', reels ? 'ig-rcta' : 'ig-scta', reels ? [h('span', 0, a.cta || 'Mua sắm ngay'), ico('fwd')] : [ico('fwd', 'up'), h('b', 0, a.cta || 'Xem thêm')]);
  const rail = reels ? h('div', 'ig-rail', [mi('heart'), mi('comment'), ico('send'), ico('more')].map(i => h('span', 0, [i]))) : null;
  const screen = h('div', 'ig-full ' + (reels ? 'reels' : 'story'), [
    h('div', 'ig-bg', [jar(p.hue)]), bars,
    h('div', 'ig-fh', [igAv('', BRAND.ini), h('div', 'ig-pn', [h('b', 0, 'nhathom.mau'), h('small', 0, 'Được tài trợ')]), ico('more'), reels ? null : ico('close')]),
    h('div', 'ig-big', [h('b', 0, a.title || p.name), h('small', 0, money(p.price))]),
    rail, reels ? h('div', 'ig-rcap', [h('b', 0, 'nhathom.mau '), a.text]) : null, cta
  ]);
  if (bars) tl.on(bars, .4, 'run');
  tl.go(cta, sc.tapAt || 5.4, {click: true}); tl.on(reels ? cta : cta.querySelector('b'), (sc.tapAt || 5.4) + .3, 'hl');
  return wrap([handset(screen, 'center'), callout(sc.callout, tl, sc.callAt || 2.6, {left: '24px', top: '150px'})]);
}

// Stories / Reels safe zone: the parts of the 9:16 frame that the app covers
export function igSafe(sc, tl) {
  const p = product(sc.product || 'nhai');
  const top = tl.at(h('div', 'ig-zt', [h('b', 0, 'Vùng giao diện'), h('small', 0, 'Tên tài khoản, nút đóng')]), 1);
  const bot = tl.at(h('div', 'ig-zb', [h('b', 0, 'Vùng giao diện'), h('small', 0, 'Nút kêu gọi hành động')]), 1.7);
  const safe = tl.at(h('div', 'ig-zs', [h('span', 0, 'Vùng an toàn')]), 2.5);
  const ok = tl.at(h('div', 'ig-txt ok', [h('div', 0, [h('b', 0, p.name), h('small', 0, 'Chữ chính đặt trong vùng an toàn')]), h('i', 0, [ico('check')])]), 4);
  const no = tl.at(h('div', 'ig-txt no', [h('div', 0, [h('b', 0, 'Giá ' + money(p.price)), h('small', 0, 'Sát mép dưới: dễ bị che')]), h('i', 0, [ico('close')])]), 6.2);
  tl.go(ok, 4.4, {px: .5}); tl.go(no, 6.6, {px: .5}); tl.mark(no, 6.8);
  const screen = h('div', 'ig-full story safe', [h('div', 'ig-bg', [jar(p.hue)]), top, bot, safe, ok, no]);
  return wrap([handset(screen, 'center'), callout(sc.callout, tl, sc.callAt || 7.4, {left: '8px', bottom: '34px'})]);
}
// one image, one size per placement
const RAT = [['Bảng tin', '1:1', '1080 × 1080', 1], ['Bảng tin', '4:5', '1080 × 1350', .8], ['Stories', '9:16', '1080 × 1920', .5625], ['Reels', '9:16', '1080 × 1920', .5625]];
export function igRatios(sc, tl) {
  const H = 170, hue = product(sc.product || 'nhai').hue;
  const cols = RAT.map(([pl, r, px, k], i) => {
    const col = h('div', 'ig-rc', [h('div', 'ig-rb', [jar(hue), h('span', 'ig-rl', r)], {style: 'width:' + Math.round(H * k) + 'px;height:' + H + 'px'}), h('b', 0, pl), h('small', 0, px)]);
    tl.at(col, .7 + i * .9); tl.go(col, 1.1 + i * .9, {px: .5, py: .4}); return col;
  });
  const note = tl.at(h('small', 'fb-dm2', 'Kích thước gợi ý; đối chiếu Ads Guide của Meta theo từng vị trí.'), 5);
  const main = h('div', 'fb-rt', [h('div', 'fb-amh', [h('b', 0, 'Hình ảnh theo vị trí'), h('span', 'fb-dm', 'Dữ liệu mẫu')]), card('Kích thước gợi ý theo vị trí', [h('div', 'ig-rs', cols), note])]);
  return wrap([bizPage('adsmanager.facebook.com/adsmanager/create', main, 'Chiến dịch')]);
}

/* ---------- Ads Manager and the campaign set-up: the Meta Business Suite look ---------- */
const toggle = on => h('i', 'fb-tg' + (on ? ' on' : ''), [h('b')]);
const NAV = [['home', 'Tổng quan'], ['flag', 'Chiến dịch'], ['people', 'Đối tượng'], ['tool', 'Sự kiện'], ['card', 'Thanh toán']];
const bizPage = (url, main, nav = 'Chiến dịch', title = 'Trình quản lý quảng cáo', mcls = '') => chrome(url, h('div', 'fb-am', [
  h('div', 'fb-amt', [ico('menu'), metaLogo(), h('b', 0, title), h('span', 'sp'), h('span', 'fb-acc', [BRAND.name, h('small', 0, ' · ' + BRAND.ads.id.replace(/-/g, ''))]), h('i', 'fb-ua', 'B')]),
  h('div', 'fb-amb', [h('div', 'fb-rail', NAV.map(([k, t]) => h('span', t === nav ? 'on' : '', [ic(k), h('em', 0, t)]))), h('div', 'fb-amm' + (mcls ? ' ' + mcls : ''), main)])
]), 'am', 'Meta Business');

const setup = (step, title, main) => {
  const tree = [['Chiến dịch', 'flag'], ['Nhóm quảng cáo', 'people'], ['Quảng cáo', 'image']].map(([n, k], i) => h('div', 'fb-st' + (i === step ? ' on' : i < step ? ' done' : ''), [h('i', 0, [i < step ? ico('check') : ic(k)]), h('span', 0, [h('b', 0, n), h('small', 0, i === 0 ? channel('meta').campaign : i === 1 ? 'Nhóm quảng cáo mới' : 'Quảng cáo mới')])]));
  const foot = h('div', 'fb-foot', [h('span', 'fb-fx', 'Đóng'), h('span', 'sp'), h('span', 'fb-fx', 'Quay lại'), h('b', 'fb-fnext', 'Tiếp')]);
  return bizPage('adsmanager.facebook.com/adsmanager/create', h('div', 'fb-set', [h('div', 'fb-tree', tree), h('div', 'fb-sm', [h('div', 'fb-sh', [h('b', 0, title)]), h('div', 'fb-sb', main), foot])]), 'Chiến dịch', 'Trình quản lý quảng cáo', 'flush');
};
const card = (title, kids, cls = '') => h('div', 'fb-card ' + cls, [title ? h('b', 'fb-ct', title) : null, kids]);
const fld = (label, kid, cls = '') => h('label', 'fb-f ' + cls, [h('span', 'fb-fl', label), h('div', 'fb-in', kid)]);
const chip = (txt, cls = '') => h('span', 'fb-chip ' + cls, [txt, ico('close')]);

// 1. objective
const OBJ = [['eye', 'Mức độ nhận biết', 'Tiếp cận nhiều người nhất có thể.'], ['cursor', 'Lưu lượng truy cập', 'Đưa người đến website hoặc ứng dụng.'], ['comment', 'Lượt tương tác', 'Nhận tin nhắn, lượt xem video, lượt thích.'], ['edit', 'Khách hàng tiềm năng', 'Thu thông tin liên hệ qua biểu mẫu hoặc cuộc gọi.'], ['phone', 'Quảng bá ứng dụng', 'Tăng lượt cài đặt hoặc hành động trong ứng dụng.'], ['cart', 'Doanh số', 'Tìm người có khả năng mua hàng.']];
export function objective(sc, tl) {
  const pick = sc.pick ?? 5, t0 = .5;
  const cards = OBJ.map(([k, t, d], i) => tl.at(h('div', 'fb-ob', [h('i', 'fb-oi', [ic(k)]), h('div', 0, [h('b', 0, t), h('small', 0, d)]), h('i', 'fb-rd')]), t0 + i * .25));
  tl.go(cards[pick], t0 + 6 * .25 + .7, {click: true}); tl.on(cards[pick], t0 + 6 * .25 + 1, 'sel');
  cards.forEach((c, i) => { if (i !== pick) tl.on(c, t0 + 6 * .25 + 1, 'dim'); });
  const det = tl.at(card(null, [h('b', 0, 'Bạn sẽ tối ưu cho'), h('p', 0, sc.detail || 'Người có khả năng mua hàng trên website hoặc nhắn tin.'), h('small', 0, 'Kết quả: ' + (sc.result || 'lượt mua hàng, giá trị đơn, ROAS'))], 'det'), t0 + 6 * .25 + 1.3);
  const main = [h('p', 'fb-sub', 'Chọn mục tiêu phù hợp với điều bạn muốn khách làm sau khi thấy quảng cáo.'), h('div', 'fb-obs', cards), det];
  return wrap([setup(0, 'Chọn mục tiêu chiến dịch', main)]);
}

// 2. audience
export function audience(sc, tl) {
  const sets = [
    tl.at(h('div', 'fb-ar', [h('i', 'fb-ri on', [ico('check')]), h('span', 0, 'Khách truy cập website 30 ngày')]), .5),
    tl.at(h('div', 'fb-ar', [h('i', 'fb-ri on', [ico('check')]), h('span', 0, 'Tương tự khách đã mua (1%)')]), 1.1)
  ];
  const ex = tl.at(h('div', 'fb-ar ex', [h('i', 'fb-ri on', [ico('close')]), h('span', 0, 'Đã mua trong 30 ngày'), h('em', 0, 'Loại trừ')]), 1.8);
  const ints = (sc.interests || ['Trang trí nhà cửa', 'Quà tặng', 'Làm đẹp tại nhà']).map((x, i) => tl.at(chip(x), 3.8 + i * .55));
  tl.go(sets[0], .9, {px: .3}); tl.go(ex, 2.2, {px: .3}); tl.go(ints[0], 4, {px: .5});
  const needle = h('i', 'fb-nd'); tl.on(needle, 5.8);
  const gauge = h('div', 'fb-gauge', [h('div', 'fb-arc'), needle, h('div', 'fb-gl3', [h('span', 0, 'Cụ thể'), h('span', 0, 'Rộng')])]);
  const left = [
    card('Đối tượng tuỳ chỉnh', [h('div', 'fb-ars', [...sets, ex])]),
    tl.at(card('Địa điểm và độ tuổi', [h('div', 'fb-row2', [fld('Địa điểm', [h('span', 'fb-tokv', 'Việt Nam')]), fld('Độ tuổi', [h('span', 'fb-v', '25 – 45')]), fld('Giới tính', [h('span', 'fb-v', 'Tất cả')])])]), 3),
    card('Nhắm mục tiêu chi tiết', [h('div', 'fb-chips', ints)])
  ];
  const right = tl.at(card('Định nghĩa đối tượng', [gauge, h('p', 'fb-gt', 'Đối tượng khá rộng: đủ dữ liệu để Meta tìm người phù hợp.'), h('small', 'fb-dm2', 'Ước tính minh hoạ, không phải số thật')]), 5.4);
  return wrap([setup(1, 'Đối tượng', [h('div', 'fb-two', [h('div', 'fb-col', left), h('div', 'fb-col s', [right])])])]);
}

// 3. placements
const PL = [['Facebook', ['Bảng tin', 'Stories', 'Reels', 'Cột bên phải']], ['Instagram', ['Bảng tin', 'Khám phá', 'Stories', 'Reels']], ['Messenger', ['Hộp thư', 'Stories']], ['Audience Network', ['Ứng dụng đối tác']]];
export function placements(sc, tl) {
  const off = sc.off || ['Cột bên phải', 'Ứng dụng và trang web đối tác'];
  const man = h('div', 'fb-pr'), auto = h('div', 'fb-pr on', [h('i', 'fb-rd on'), h('div', 0, [h('b', 0, 'Vị trí Advantage+'), h('small', 0, 'Khuyến nghị: Meta tự chọn vị trí hiệu quả hơn.')])]);
  man.append(h('i', 'fb-rd'), h('div', 0, [h('b', 0, 'Vị trí thủ công'), h('small', 0, 'Tự chọn nơi quảng cáo xuất hiện.')]));
  tl.go(man, 1.4, {click: true, px: .1}); tl.on(auto, 1.7, 'off'); tl.on(man, 1.7, 'on');
  let n = 0;
  const groups = PL.map(([g, list]) => h('div', 'fb-pg', [h('b', 0, g), ...list.map(x => { const o = off.includes(g + '/' + x), c = h('div', 'fb-ck2' + ' on', [h('i', 'fb-cb', [ico('check')]), h('span', 0, x)]); tl.on(c, 2.4 + (n++) * .18, 'show'); if (o) { tl.go(c, 2.4 + n * .18 + .4, {click: true, px: .1}); tl.on(c, 2.4 + n * .18 + .7, 'off'); } return c; })]));
  const list = h('div', 'fb-pls', groups); tl.on(list, 1.9);
  const prev = ['Bảng tin', 'Stories', 'Reels'].map((k, i) => h('div', 'fb-pv v' + i, [h('b', 0, k), h('div', 'fb-pvs', [jar(product('nhai').hue)])]));
  const right = tl.at(card('Xem trước', [h('div', 'fb-pvr', prev)]), 3);
  return wrap([setup(1, 'Vị trí hiển thị', [h('div', 'fb-two', [h('div', 'fb-col', [card('Vị trí', [auto, man, list])]), h('div', 'fb-col s', [right])])])]);
}

// 4. budget and bidding
export function budget(sc, tl) {
  const day = channel('meta').budget, val = h('span', 'fb-typed'); tl.type(val, fmt.num(day), .9, 1.1);
  const amount = fld('Ngân sách hằng ngày', [val, h('em', 0, '₫')]);
  tl.go(amount, .5, {px: .4});
  const bid = fld('Chiến lược giá thầu', [h('span', 'fb-v', 'Khối lượng cao nhất'), mi('down')]); tl.at(bid, 3.2); tl.go(bid, 3.4, {px: .6}); tl.mark(bid, 3.6);
  const start = fld('Ngày bắt đầu', [h('span', 'fb-v', fmt.date(0))]), end = fld('Ngày kết thúc', [h('span', 'fb-v', 'Không kết thúc')]);
  const costs = rowsByChannel('meta').map(r => r.cost);
  const mx = Math.max(...costs, day) * 1.1;
  const bars = costs.map((c, i) => tl.at(h('i', 'fb-bar', null, {style: `--h:${(c / mx * 100).toFixed(1)}%`}), 4.6 + i * .06));
  const line = h('i', 'fb-bl', null, {style: `--h:${(day / mx * 100).toFixed(1)}%`}); tl.on(line, 4.4);
  const chart = tl.at(card('Chi tiêu từng ngày trong tháng', [h('div', 'fb-bars', [...bars, line]), h('div', 'fb-bleg', [h('i'), h('span', 0, 'Ngân sách hằng ngày ' + vnd(day))]), h('small', 'fb-dm2', 'Có ngày chi cao hơn, có ngày thấp hơn ngân sách.')]), 4.4);
  return wrap([setup(1, 'Ngân sách và lịch', [h('div', 'fb-two', [h('div', 'fb-col', [card('Ngân sách', [amount, h('div', 'fb-row2 c2', [start, end]), bid])]), h('div', 'fb-col s', [chart])])])]);
}

// 5. ad creative with the live preview
export function adCreate(sc, tl) {
  const a = sc.ad, d = sc.dur || 3.2;
  const live = adPost({text: '', title: '', cta: 'Tìm hiểu thêm', product: a.product}, tl);
  const mk = (txt, t, dd) => { const n = h('span', 'fb-typed'); tl.type(n, txt, t, dd); return n; };
  tl.type(live.text, a.text, .8, d); tl.type(live.title, a.title, 4.2, 1.4);
  tl.swap(live.cta, [{t: 0, text: 'Tìm hiểu thêm'}, {t: 6.6, text: a.cta || 'Mua ngay'}]);
  const cta = fld('Nút kêu gọi hành động', [h('span', 'fb-v', ''), mi('down')]); tl.swap(cta.querySelector('.fb-v'), [{t: 0, text: 'Tìm hiểu thêm'}, {t: 6.6, text: a.cta || 'Mua ngay'}]);
  tl.go(cta, 6.2, {click: true, px: .6}); tl.on(cta, 6.4, 'hl');
  const ch = channel('meta'), utm = `utm_source=${ch.utm[0]}&utm_medium=${ch.utm[1]}&utm_campaign=${ch.campaign}`;
  const left = h('div', 'fb-col', [
    card('Danh tính', [h('div', 'fb-idr', [pageAv('sm'), h('span', 0, BRAND.name), h('small', 0, 'Trang Facebook')]), h('div', 'fb-idr', [igAv('sm'), h('span', 0, 'nhathom.mau'), h('small', 0, 'Instagram')])]),
    card('Nội dung', [
      fld('Văn bản chính', [mk(a.text, .8, d)], 'tall'), fld('Tiêu đề', [mk(a.title, 4.2, 1.4)]), cta]),
    tl.at(card('Điểm đến', [fld('URL trang đích', [h('span', 'fb-v', BRAND.page(a.path || 'nen-thom'))]), fld('Tham số URL', [h('span', 'fb-v fb-utm', utm)])]), 7.2)
  ]);
  tl.on(left, 7, 'up'); tl.go(left.querySelector('.fb-utm'), 8.2, {px: .5, dy: -112}); tl.mark(left.querySelector('.fb-utm').parentNode, 8.4);
  const tabs = ['Bảng tin Facebook', 'Bảng tin Instagram', 'Stories'].map((t, i) => h('span', i ? '' : 'on', t));
  const right = h('div', 'fb-col s', [card('Xem trước quảng cáo', [h('div', 'fb-pt2', tabs), h('div', 'fb-pvw', [live.n])])]);
  const tree = ['Chiến dịch', 'Nhóm quảng cáo', 'Quảng cáo'].map((n, i) => h('div', 'fb-st' + (i === 2 ? ' on' : ' done'), [h('i', 0, [i < 2 ? ico('check') : ico('image')]), h('span', 0, [h('b', 0, n)])]));
  const main = h('div', 'fb-sm', [h('div', 'fb-sh', [h('b', 0, 'Tạo quảng cáo')]), h('div', 'fb-sb', [h('div', 'fb-two ad', [left, right])]), h('div', 'fb-foot', [h('span', 'sp'), h('b', 'fb-fnext', 'Xuất bản')])]);
  return wrap([bizPage('adsmanager.facebook.com/adsmanager/create', h('div', 'fb-set', [h('div', 'fb-tree min', tree), main]), 'Chiến dịch', 'Trình quản lý quảng cáo', 'flush')]);
}

// 6. Events Manager: Pixel + Conversions API
export function eventsMgr(sc, tl) {
  const f = funnelOf(rangeTotals(23, 29)), B = 'Trình duyệt', S = 'Máy chủ';
  const ev = [['PageView', [B], f.pageviews], ['ViewContent', [B], f.view], ['AddToCart', [B], f.cart], ['InitiateCheckout', [B, S], f.checkout], ['Purchase', [B, S], f.purchase]];
  const rows = ev.map(([n, src, c], i) => { return tl.at(h('div', 'fb-tr', [h('span', 'k', [h('i', 'fb-dot'), n]), h('span', 's', src.map(s => h('em', s === S ? 'srv' : '', s))), h('span', 'r', fmt.num(c)), h('span', 'r d', src.length > 1 ? 'Đã loại trùng' : '—')]), 1.2 + i * .7); });
  const last = rows[rows.length - 1]; tl.go(last, 1.2 + ev.length * .7 + .3, {px: .35}); tl.mark(last, 1.2 + ev.length * .7 + .5);
  const head = h('div', 'fb-tr head', [h('span', 'k', 'Sự kiện'), h('span', 's', 'Nguồn'), h('span', 'r', 'Số lần nhận (7 ngày)'), h('span', 'r d', 'Loại trùng')]);
  const src = tl.at(h('div', 'fb-src', [h('i', 'fb-px', [mi('chart')]), h('div', 0, [h('b', 0, BRAND.short + ' (mẫu) · Pixel'), h('small', 0, 'ID 000000000000000 · ' + BRAND.domain)]), h('span', 'fb-live', [h('i'), 'Đang hoạt động'])]), .3);
  const note = tl.at(h('div', 'fb-capi', [mi('info'), h('span', 0, [h('b', 0, 'Conversions API'), ' gửi sự kiện từ máy chủ của shop, bổ sung khi trình duyệt không gửi được.'])]), 1.2 + ev.length * .7 + 1.2);
  const main = h('div', 'fb-ev', [h('div', 'fb-amh', [h('b', 0, 'Trình quản lý sự kiện'), h('span', 'fb-dm', 'Dữ liệu mẫu')]), src, h('div', 'fb-evt', ['Tổng quan', 'Kiểm tra sự kiện', 'Chẩn đoán', 'Cài đặt'].map((t, i) => h('span', i ? '' : 'on', t))), h('div', 'fb-tbl', [head, ...rows]), note]);
  return wrap([bizPage('business.facebook.com/events_manager2', main, 'Sự kiện', 'Trình quản lý sự kiện')]);
}

// 7. Ads Manager reporting: campaign -> ad sets -> placement
const SETS = [['Quan tâm: nhà cửa và quà tặng', .4, 1.3], ['Tương tự khách đã mua (1%)', .35, 1.05], ['Khách truy cập website 30 ngày', .25, 1.9]];
const ADS = [['Ảnh · Hương nhài 200g', .32, 1.2], ['Carousel · Bộ sưu tập', .28, 1.1], ['Video 15s · Thắp nến', .22, .8], ['Ảnh · Bộ quà tặng', .18, 1.1]];
const PLC = [['Bảng tin Facebook', .38, 1], ['Bảng tin Instagram', .22, 1.1], ['Reels Instagram', .14, .8], ['Stories Facebook và Instagram', .16, .9], ['Messenger', .1, 1.4]];
const reachOf = r => Math.round(r.impr / 2.1);
const COLS = [['Kết quả', 'res'], ['Chi phí / kết quả', 'cpa'], ['Đã chi tiêu', 'cost'], ['Hiển thị', 'impr'], ['ROAS', 'roas']];
const amRow = (r, o, tl, t) => {
  const on = !r.off, dash = '—';
  const cells = r.off ? COLS.map(([, k]) => h('span', 'r c-' + k, dash)) : [
    h('span', 'r c-res', [h('b', 0, fmt.num(r.orders)), h('small', 0, 'Lượt mua')]), h('span', 'r c-cpa', money(Math.round(r.cpa))), h('span', 'r c-cost', money(r.cost)), h('span', 'r c-impr', fmt.num(r.impr)), h('span', 'r c-roas', fmt.x(r.roas))];
  const n = h('div', 'fb-tr' + (r.off ? ' off' : ''), [o.toggle ? toggle(on) : h('span', 'tg0'), h('span', 'k', [h('b', 0, r.name), h('small', 0, r.off ? 'Đã tắt' : o.status || 'Đang hoạt động')]), ...cells]);
  return t == null ? n : tl.at(n, t);
};
const amTable = (rows, o, tl, t0, step = .45) => {
  const head = h('div', 'fb-tr head', [h('span', 'tg0'), h('span', 'k', o.first || 'Chiến dịch'), ...COLS.map(([t, k]) => h('span', 'r c-' + k, t))]);
  const trs = rows.map((r, i) => amRow(r, o, tl, t0 + i * step));
  const tot = rows.filter(r => !r.off), sum = k => tot.reduce((a, r) => a + r[k], 0);
  const T = {orders: sum('orders'), cost: sum('cost'), impr: sum('impr'), revenue: sum('revenue')};
  const foot = tl.at(h('div', 'fb-tr tot', [h('span', 'tg0'), h('span', 'k', [h('b', 0, 'Kết quả từ ' + rows.length + ' ' + (o.noun || 'chiến dịch')), h('small', 0, 'Tổng')]), h('span', 'r c-res', [h('b', 0, fmt.num(T.orders)), h('small', 0, 'Lượt mua')]), h('span', 'r c-cpa', money(Math.round(T.cost / T.orders))), h('span', 'r c-cost', money(T.cost)), h('span', 'r c-impr', fmt.num(T.impr)), h('span', 'r c-roas', fmt.x(T.revenue / T.cost))]), t0 + rows.length * step);
  return {box: h('div', 'fb-tbl', [head, ...trs, foot]), trs};
};
export function adsManager(sc, tl) {
  const views = sc.views || ['campaign', 'adset', 'placement'], T0 = .6;
  const camp = [{...channelTotals('meta'), name: channel('meta').campaign}, {name: 'NT_Meta_Thử nghiệm_Video', off: true}, {name: 'NT_Meta_Quảng cáo cũ_Tháng 8', off: true}];
  camp[0].roas = camp[0].revenue / camp[0].cost; camp[0].cpa = camp[0].cost / camp[0].orders;
  const data = {campaign: [camp, {toggle: true, first: 'Chiến dịch'}], adset: [split('meta', SETS), {toggle: true, first: 'Nhóm quảng cáo', noun: 'nhóm quảng cáo'}], ad: [split('meta', ADS), {toggle: true, first: 'Quảng cáo', noun: 'quảng cáo'}], placement: [split('meta', PLC), {first: 'Vị trí', noun: 'vị trí'}]};
  const step = sc.step || 3.6, panels = views.map((v, i) => { const [rows, o] = data[v], tb = amTable(rows, o, tl, T0 + .2 + i * step, .4); tb.box.classList.add('p' + (i + 1)); return tb; });
  const names = {campaign: ['Chiến dịch', 'flag'], adset: ['Nhóm quảng cáo', 'people'], ad: ['Quảng cáo', 'image']};
  const tabOf = v => ({campaign: 0, adset: 1, ad: 2, placement: 1})[v];
  const tabs = ['campaign', 'adset', 'ad'].map(k => h('span', k === views[0] ? 'on' : '', [ic(names[k][1]), names[k][0]]));
  const holder = h('div', 'fb-ps', panels.map(p => p.box));
  const main = h('div', 'fb-rep', [
    h('div', 'fb-amh', [h('b', 0, 'Chiến dịch'), h('span', 'fb-dm', 'Dữ liệu mẫu')]),
    h('div', 'fb-amtabs', tabs),
    h('div', 'fb-amtool', [h('b', 'fb-create', [ico('plus'), 'Tạo']), h('span', 'fb-sch', [ico('search'), 'Tìm kiếm và bộ lọc']), h('span', 'fb-dr', '1 thg 9 – 30 thg 9, 2026'), h('span', 'fb-bd', ['Phân tích: ', h('b', 0, 'Vị trí'), mi('down')])]),
    holder
  ]);
  // stage changes: select the campaign, open the ad sets, then break the report down by placement
  views.forEach((v, i) => {
    if (!i) return;
    const t = T0 + .2 + i * step - .5, dest = v === 'placement' ? main.querySelector('.fb-bd') : tabs[tabOf(v)];
    tl.go(dest, t - .2, {click: true}); tl.on(main, t, 's' + (i + 1));
    if (v === 'placement') tl.on(dest, t, 'hl'); else { tl.on(tabs[tabOf(views[i - 1])], t, 'off'); tl.on(dest, t, 'on'); }
  });
  if (sc.focus) { const t = T0 + views.length * step + .6; tl.on(main, t, 'foc-' + sc.focus); const c = holder.querySelector('.c-' + sc.focus); tl.go(c, t - .3, {px: .5}); }
  return wrap([bizPage('adsmanager.facebook.com/adsmanager/manage/campaigns', main, 'Chiến dịch')]);
}

export const mocks = {fbFeed, messenger, leadForm, igFeed, igVertical, igSafe, igRatios, objective, audience, placements, budget, adCreate, eventsMgr, adsManager};
