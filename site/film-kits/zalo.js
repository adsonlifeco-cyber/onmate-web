// Film kit "zalo": Zalo (Nhật ký, trang OA, chat, biểu mẫu, bài viết, Mini Page) in a phone and the Zalo Ads manager in a browser window,
// re-created in code. Sample conversation and data, made-up brand ("Nhà Thơm" and its numbers come from film-universe.js). The names and
// look-alike marks belong to their owners; this is an illustration, not the real product.
import {h, html, jar, vnd, callout} from '../film-kit.js';
import {ico, brand, handset, chrome, initials, wrap, P} from './core.js';
import {BRAND, product, channel, channelTotals, split, customer, calc, fmt} from '../film-universe.js';

export const deps = [];

/* ---------- icons the shared set does not have ---------- */
const Z = {
  chat: 'M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z',
  people: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
  apps: 'M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z',
  clock: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
  person: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
  qr: 'M3 11h8V3H3v8zm2-6h4v4H5V5zM3 21h8v-8H3v8zm2-6h4v4H5v-4zM13 3v8h8V3h-8zm6 6h-4V5h4v4zM19 19h2v2h-2zM13 13h2v2h-2zM15 15h2v2h-2zM13 17h2v2h-2zM15 19h2v2h-2zM17 17h2v2h-2zM17 13h2v2h-2zM19 15h2v2h-2z',
  album: 'M22 16V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2zm-11-4l2.03 2.71L16 11l4 5H8l3-4zM2 6v14c0 1.1.9 2 2 2h14v-2H4V6H2z',
  cart: 'M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0020 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z',
  chart: 'M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z'
};
const zi = (k, cls = '') => P[k] ? ico(k, cls) : html(`<svg class="pf-i ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${Z[k]}"/></svg>`);
const vf = () => h('i', 'zn-vf', [ico('check')]);
const sa = (cls, txt) => h('i', 'zn-sa ' + (cls || ''), txt || BRAND.ini);
const nav = on => h('div', 'zn-nav', [['chat', 'Tin nhắn'], ['people', 'Danh bạ'], ['apps', 'Khám phá'], ['clock', 'Nhật ký'], ['person', 'Cá nhân']].map(([k, t], i) => h('span', i === on ? 'on' : '', [zi(k), h('em', 0, t)])));
const top = (txt = 'Tìm kiếm') => h('div', 'zn-top', [zi('search'), h('span', 0, txt), zi('qr'), zi('plus')]);

/* ---------- Zalo chat ---------- */
// msgs: [{w:'me', x, typed?}, {w:'oa', x, btns?, pick?}, {w:'card', id | t, s, btn}]; one typed message at most (the composer has a single typing state)
export function zaloPhone(msgs, tl, o = {}) {
  const pace = o.pace || 1, flow = h('div', 'zl-flow'), input = h('span', 'zl-typed'), inbox = h('div', 'zl-in', [h('span', 'ph', 'Tin nhắn'), input]);
  const send = h('span', 'send', [ico('send')]), comp = h('div', 'zl-comp', [ico('smile', 'zl-e'), inbox, h('span', 'zl-ics', [h('span', 'idle', [ico('more'), ico('mic'), ico('image')]), send])]);
  const bubble = (cls, kid, av = cls.startsWith('oa')) => h('div', 'zl-m ' + cls, [av ? h('i', 'zl-av', 'NT') : null, h('div', 'zl-b', kid)]);
  const show = (n, at) => { flow.append(n); tl.on(n, at); return n; };
  let t = o.start ?? .5, mine = null, k = 0;
  const clock = () => '10:' + (41 + (k++ >> 1)); // 10:41 10:41 10:42 10:42 ... (never goes back in time)
  flow.append(tl.on(h('div', 'zl-date', '10:41 Hôm nay'), 0));
  msgs.forEach(m => {
    if (m.w === 'me') {
      if (m.typed) {
        const d = Math.max(1, m.x.length * .042 * pace);
        tl.go(inbox, t - .2, {px: .3});
        tl.type(input, m.x, t, d); tl.on(comp, t, 'has');
        t += d + .35; tl.go(send, t - .15, {click: true}); tl.on(comp, t, 'sent');
      } else t += .7 * pace;
      mine = show(bubble('me', [h('span', 0, m.x), h('small', 0, clock())]), t);
      t += .7 * pace;
    } else {
      const ty = bubble('oa typing', [h('i'), h('i'), h('i')]);
      flow.append(ty); tl.on(ty, t); tl.on(ty, t + .85 * pace, 'gone');
      t += .9 * pace;
      if (m.w === 'card') {
        const q = m.id ? product(m.id) : null;
        show(bubble('oa card', [h('div', 'zl-ci', [jar(q ? q.hue : 34)]), h('b', 0, q ? q.name : m.t), h('small', 0, q ? vnd(q.price) : m.s), h('div', 'zl-cb', m.btn)]), t);
      } else show(bubble('oa', [h('span', 0, m.x), h('small', 0, clock())]), t);
      t += .6 * pace;
      if (m.btns) {
        const row = h('div', 'zl-m qr', [h('div', 'zl-qr', m.btns.map(x => h('span', 0, x)))]);
        show(row, t); t += .6;
        if (m.pick != null) {
          const b = row.querySelector('.zl-qr').children[m.pick];
          tl.on(b, t + .3, 'sel'); tl.on(row, t + 1.2, 'gone'); t += 1.5;
        }
      }
    }
  });
  if (mine) mine.querySelector('.zl-b').append(h('small', 'zl-seen', [ico('check'), ' Đã nhận']));
  const head = h('div', 'zl-h', [ico('back'), h('i', 'zl-av big', 'NT'), h('div', 'zl-nm', [h('b', 0, ['Nhà Thơm (mẫu)', h('i', 'zl-vf', [ico('check')])]), h('small', 0, 'Official Account')]), ico('phone'), ico('menu')]);
  return h('div', 'zl', [head, h('div', 'zl-chat', [flow]), comp]);
}
export function zalo(sc, tl) {
  const body = zaloPhone(sc.msgs, tl, {pace: sc.pace});
  if (sc.hour) { // optional: an evening chat ("21") instead of 10:41
    body.querySelectorAll('.zl-date').forEach(n => { n.textContent = sc.hour + ':30 Hôm nay'; });
    body.querySelectorAll('.zl-b > small:not(.zl-seen)').forEach((n, i) => { n.textContent = sc.hour + ':3' + (i >> 1); });
  }
  return wrap([handset(body, 'center zalo'), callout(sc.callout, tl, sc.callAt || 5.5, {left: '6px', top: '110px'})]);
}

/* ---------- Nhật ký with the sponsored card ---------- */
const adCard = (a, p) => {
  const label = h('small', 0, 'Quảng cáo');
  const head = h('div', 'zn-ph', [sa(), h('div', 'zn-pn', [h('b', 0, [BRAND.name, vf()]), label]), zi('more')]);
  const cta = h('span', 'zn-cta', a.cta || 'Quan tâm');
  const n = h('div', 'zn-post ad', [
    head, h('p', 'zn-pt', a.text),
    h('div', 'zn-img', [jar(p.hue), h('span', 'zn-ov', [h('b', 0, p.name), h('small', 0, vnd(p.price))])]),
    h('div', 'zn-lk', [h('div', 0, [h('b', 0, BRAND.name), h('small', 0, 'Official Account')]), cta])
  ]);
  return {n, head, cta, label};
};
const SCROLL = 230;
export function diary(sc, tl) {
  const a = sc.ad, p = product(a.product || 'nhai'), card = adCard(a, p);
  const stories = [['Bạn', 'me'], ['Hà My', 's1'], ['Bảo An', 's2'], ['Thu Hà', 's3'], ['Minh', 's4']].map(([n, c]) => h('div', 'zn-sty', [h('span', 'ring', [sa(c, initials(n))]), h('small', 0, n)]));
  const composer = h('div', 'zn-cmp', [sa('me', 'B'), h('span', 0, 'Hôm nay bạn thế nào?'), zi('image'), zi('video'), zi('album')]);
  const friend = h('div', 'zn-post', [h('div', 'zn-ph', [sa('s1', 'HM'), h('div', 'zn-pn', [h('b', 0, 'Hà My'), h('small', 0, '2 giờ trước')]), zi('more')]), h('p', 'zn-pt', 'Cuối tuần ở nhà, dọn lại góc làm việc.'), h('div', 'zn-img f')]);
  const feed = h('div', 'zn-feed', [composer, h('div', 'zn-stories', stories), friend, card.n]);
  tl.on(feed, 1.1, 'scrolled');
  const t = sc.callAt || 3.4; tl.go(card.label, t - .3, {px: .5, dy: -SCROLL}); tl.on(card.label, t, 'hl');
  const screen = h('div', 'zn', [top(), h('div', 'zn-vp', [feed]), nav(3)]);
  return wrap([handset(screen, 'center zalo'), callout(sc.callout, tl, sc.callAt || 3.4, {left: '6px', top: '140px'})]);
}

/* ---------- the Official Account page ---------- */
export function oaPage(sc, tl) {
  const p = product(sc.product || 'nhai');
  const follow = h('div', 'zn-bt pri', [h('span', 'zn-q1', [zi('plus'), 'Quan tâm']), h('span', 'zn-q2', [ico('check'), 'Đã quan tâm'])]);
  const msg = h('div', 'zn-bt', [zi('chat'), 'Nhắn tin']);
  const menu = (sc.menu || ['Sản phẩm', 'Đặt hàng', 'Liên hệ']).map(x => h('span', 0, x));
  const post = h('div', 'zn-post', [h('div', 'zn-ph', [sa(), h('div', 'zn-pn', [h('b', 0, BRAND.name), h('small', 0, 'Bài viết · Hôm qua')]), zi('more')]), h('p', 'zn-pt', sc.post || 'Chọn mùi nến cho từng căn phòng.'), h('div', 'zn-img s', [jar(product('tra-trang').hue)])]);
  tl.at(post, 1.2);
  tl.go(follow, 2, {click: true, px: .4}); tl.on(follow, 2.3, 'done');
  tl.go(menu[1], 3.8, {px: .5}); tl.on(menu[1], 4, 'sel');
  tl.go(msg, sc.msgAt || 5.8, {click: true, px: .5}); tl.on(msg, (sc.msgAt || 5.8) + .3, 'hl');
  const screen = h('div', 'zn', [
    h('div', 'zn-oc', [jar(p.hue), h('div', 'zn-ot', [ico('back'), h('span', 'zn-sp'), zi('search'), ico('more')])]),
    h('div', 'zn-oh', [h('i', 'zn-oav', BRAND.ini), h('h4', 0, [BRAND.name, vf()]), h('p', 0, sc.about || 'Official Account · Nến thơm và quà tặng')]),
    h('div', 'zn-ob', [follow, msg]), h('div', 'zn-om', menu), h('div', 'zn-op', [post])
  ]);
  return wrap([handset(screen, 'center zalo'), callout(sc.callout, tl, sc.callAt || 4.6, {left: '6px', top: '190px'})]);
}

/* ---------- the instant form (Quảng cáo Form) ---------- */
const fieldRow = (label, ph, val, tl, at) => {
  const fi = h('div', 'zn-fi', [h('span', 'zn-ph2', ph), h('span', 'zn-fv', val), h('em', 'zn-pre', 'Điền sẵn')]);
  tl.on(fi, at, 'fill');
  return {fi, row: h('div', 'zn-ff', [h('small', 0, label), fi])};
};
export function form(sc, tl) {
  const c = customer(sc.customer || 'c11'), p = product(sc.product || 'oai-huong');
  const card = adCard({text: sc.adText || 'Để lại số điện thoại, Nhà Thơm (mẫu) gọi tư vấn chọn hương phù hợp.', cta: 'Đăng ký'}, p);
  const n1 = fieldRow('Họ và tên', 'Nhập họ và tên', c.name, tl, 2.4), n2 = fieldRow('Số điện thoại', 'Nhập số điện thoại', c.phone, tl, 3.2);
  const send = h('div', 'zn-sendb', 'Gửi');
  const sheet = h('div', 'zn-sheet', [
    h('div', 'zn-fm', [h('i', 'zn-grip'), h('b', 'zn-st', sc.title || 'Đăng ký nhận tư vấn'), h('small', 'zn-ss', BRAND.name + ' · Official Account'), n1.row, n2.row, h('small', 'zn-note', 'Thông tin được gửi tới ' + BRAND.name + ' khi bạn bấm Gửi.'), send]),
    h('div', 'zn-done', [h('i', 0, [ico('check')]), h('b', 0, 'Đã gửi thông tin'), h('small', 0, BRAND.name + ' sẽ liên hệ lại với bạn.')])
  ]);
  const shade = h('i', 'zn-shade');
  tl.go(card.cta, .6, {click: true}); tl.on(card.cta, .9, 'hl'); tl.on(shade, 1.1); tl.on(sheet, 1.1);
  tl.go(n1.fi, 2.2, {px: .4}); tl.go(n2.fi, 3, {px: .4}); tl.go(send, 5.6, {click: true}); tl.on(sheet, 6, 'sent');
  const screen = h('div', 'zn', [top(), h('div', 'zn-vp', [h('div', 'zn-feed', [card.n])]), nav(3), shade, sheet]);
  return wrap([handset(screen, 'center zalo'), callout(sc.callout, tl, sc.callAt || 7.4, {left: '6px', top: '170px'})]);
}

/* ---------- an OA article opened inside Zalo ---------- */
export function article(sc, tl) {
  const p = product(sc.product || 'tra-trang');
  const body = h('div', 'zn-art', [
    h('div', 'zn-img', [jar(p.hue)]), h('h4', 0, sc.title),
    h('div', 'zn-by', [sa('', BRAND.ini), h('span', 0, BRAND.name), h('span', 0, '· Bài viết')]),
    ...sc.paras.map(x => h('p', 0, x))
  ]);
  tl.on(body, 1.4, 'r1'); tl.on(body, 3.6, 'r2');
  const fab = h('div', 'zn-fab', [zi('plus'), sc.cta || 'Quan tâm ' + BRAND.name]);
  tl.at(fab, 5.2); tl.go(fab, 6.4, {click: true, px: .5}); tl.on(fab, 6.7, 'hl');
  const screen = h('div', 'zn', [h('div', 'zn-ah', [ico('back'), h('b', 0, BRAND.name), ico('more')]), h('div', 'zn-vp', [body, fab])]);
  return wrap([handset(screen, 'center zalo'), callout(sc.callout, tl, sc.callAt || 7.2, {left: '6px', top: '170px'})]);
}

/* ---------- Commerce: product Mini Page and the order form ---------- */
export function commerce(sc, tl) {
  const p = product(sc.product || 'dan-huong'), c = customer(sc.customer || 'c11');
  const opts = (sc.options || ['Hoa nhài', 'Gỗ đàn hương', 'Oải hương']).map((x, i) => h('span', 'zn-opt' + (i ? '' : ' on'), x));
  tl.go(opts[1], 1.4, {click: true}); tl.on(opts[0], 1.7, 'off'); tl.on(opts[1], 1.7, 'on');
  const buy = h('div', 'zn-buyb', 'Đặt mua');
  tl.go(buy, 3, {click: true}); tl.on(buy, 3.3, 'hl');
  const n1 = fieldRow('Họ và tên', 'Nhập họ và tên', c.name, tl, 4.2), n2 = fieldRow('Số điện thoại', 'Nhập số điện thoại', c.phone, tl, 4.8);
  const addr = h('span', 'zn-typed2'); tl.type(addr, sc.address || 'Quận 7, TP. Hồ Chí Minh', 5.4, 1.4);
  const addrFi = h('div', 'zn-fi', [addr]), addrRow = h('div', 'zn-ff', [h('small', 0, 'Địa chỉ nhận hàng'), addrFi]);
  const send = h('div', 'zn-sendb', 'Gửi đơn hàng');
  const sheet = h('div', 'zn-sheet', [
    h('div', 'zn-fm', [h('i', 'zn-grip'), h('b', 'zn-st', 'Thông tin đặt hàng'), h('small', 'zn-ss', p.name + ' · ' + vnd(p.price)), n1.row, n2.row, addrRow, send]),
    h('div', 'zn-done', [h('i', 0, [ico('check')]), h('b', 0, 'Đã gửi đơn hàng'), h('small', 0, 'Chờ ' + BRAND.name + ' xác nhận và giao hàng.')])
  ]);
  const shade = h('i', 'zn-shade'); tl.on(shade, 3.5); tl.on(sheet, 3.5);
  tl.go(n1.fi, 4, {px: .4}); tl.go(n2.fi, 4.6, {px: .4}); tl.go(addrFi, 5.2, {px: .4}); tl.go(send, 7, {click: true}); tl.on(sheet, 7.4, 'sent');
  const screen = h('div', 'zn', [
    h('div', 'zn-ah', [ico('back'), h('b', 0, [BRAND.name, vf()]), ico('more')]),
    h('div', 'zn-vp', [h('div', 'zn-mp', [h('div', 'zn-img big', [jar(p.hue)]), h('div', 'zn-pi', [h('b', 0, p.name), h('strong', 0, vnd(p.price)), h('small', 0, 'Chọn mùi hương'), h('div', 'zn-opts', opts)])])]),
    h('div', 'zn-bar', [h('span', 'zn-bi', [zi('chat')]), buy]), shade, sheet
  ]);
  return wrap([handset(screen, 'center zalo'), callout(sc.callout, tl, sc.callAt || 7.8, {left: '6px', top: '170px'})]);
}

/* ---------- Zalo Ads manager (desktop) ---------- */
const NAVZ = [['home', 'Tổng quan'], ['flag', 'Quảng cáo'], ['people', 'Đối tượng'], ['card', 'Thanh toán']];
const zadsPage = (url, main, nav0 = 'Quảng cáo') => chrome(url, h('div', 'zn-am', [
  h('div', 'zn-amt', [h('span', 'zn-logo', [h('b', 0, 'Zalo'), ' Ads']), h('span', 'zn-sp'), h('span', 'zn-acc', [BRAND.name])]),
  h('div', 'zn-amb', [h('div', 'zn-rl', NAVZ.map(([k, t]) => h('span', t === nav0 ? 'on' : '', [zi(k), h('em', 0, t)]))), h('div', 'zn-amm', main)])
]), 'am', 'Zalo Ads');
const TYPES = [['Quan tâm OA', 'Official Account'], ['Website, Bài viết', 'Đưa khách về trang'], ['Form', 'Biểu mẫu trong Zalo'], ['Tin nhắn', 'Trò chuyện 1:1'], ['Commerce', 'Đặt mua trong Zalo'], ['Video, Display', 'Video và banner']];
export function setup(sc, tl) {
  const pick = sc.pick ?? 3, ch = channel('zads'), p = product(sc.product || 'nhai');
  const tiles = TYPES.map(([t, s], i) => tl.at(h('div', 'zn-tp', [h('i', 'zn-rd'), h('div', 0, [h('b', 0, t), h('small', 0, s)])]), .5 + i * .2));
  tl.go(tiles[pick], 2.2, {click: true}); tl.on(tiles[pick], 2.5, 'sel'); tiles.forEach((n, i) => { if (i !== pick) tl.on(n, 2.5, 'dim'); });
  const need = tl.at(h('small', 'zn-need', 'Tin nhắn cần OA đã xác thực.'), 2.9);
  const chips = (sc.audience || ['Nữ', '25–45 tuổi', 'TP.HCM']).map((x, i) => tl.at(h('span', 'zn-chip', x), 3.6 + i * .5));
  tl.go(chips[0], 3.8, {px: .5});
  const val = h('span', 'zn-typed2'); tl.type(val, fmt.num(ch.budget), 6.2, 1);
  const budget = h('div', 'zn-fi big', [val, h('em', 0, '₫ / ngày')]); tl.go(budget, 6, {px: .4});
  const seg = h('div', 'zn-seg', [h('span', 'on', 'CPC'), h('span', 0, 'CPA')]);
  const next = h('div', 'zn-next', 'Tiếp tục'); tl.go(next, 9.4, {click: true}); tl.on(next, 9.7, 'hl');
  const prev = adCard({text: sc.adText || 'Nến sáp thiên nhiên, hương dịu cho buổi tối. Nhắn tin để được tư vấn.', cta: 'Nhắn tin'}, p);
  const main = [
    h('div', 'zn-amh', [h('b', 0, 'Tạo quảng cáo'), h('span', 'zn-dm', 'Dữ liệu mẫu')]),
    h('div', 'zn-two', [
      h('div', 'zn-col', [
        h('div', 'zn-cd', [h('b', 'zn-ct', 'Loại quảng cáo'), h('div', 'zn-tps', tiles), need]),
        tl.at(h('div', 'zn-cd', [h('b', 'zn-ct', 'Đối tượng'), h('div', 'zn-chips', chips)]), 3.3),
        tl.at(h('div', 'zn-cd', [h('b', 'zn-ct', 'Tính phí và ngân sách'), h('div', 'zn-row2', [seg, budget])]), 5.6)
      ]),
      tl.at(h('div', 'zn-col s', [h('div', 'zn-cd', [h('b', 'zn-ct', 'Xem trước · Nhật ký'), h('div', 'zn-mini', [prev.n])]), next]), 7.4)
    ])
  ];
  return wrap([zadsPage('ads.zalo.me/quang-cao/tao-moi', main)]);
}
const GR = [['Nữ 25–35 · TP.HCM', .38, 1.2], ['Nữ 36–45 · TP.HCM', .3, 1], ['Sở thích nhà cửa', .2, .8], ['Đã quan tâm OA', .12, 1.5]];
export function adsMgr(sc, tl) {
  const t = channelTotals('zads'), rows = split('zads', GR), ch = channel('zads');
  const kp = [['Chi phí', fmt.vnd(t.cost)], ['Lượt nhấp', fmt.num(t.clicks)], ['Đơn (CRM)', fmt.num(t.orders)], ['Chi phí / đơn', fmt.vnd(Math.round(calc.cpa(t.cost, t.orders)))]];
  const kc = kp.map(([l, v], i) => tl.at(h('div', 'zn-kc', [h('small', 0, l), h('b', 0, v)]), .4 + i * .25));
  const row = (c, cls) => h('div', 'zn-tr ' + (cls || ''), [h('span', 0, c[0]), ...c.slice(1).map((x, i) => h('span', 0, x))]);
  const body = rows.map((r, i) => tl.at(row([r.name, fmt.num(r.impr), fmt.num(r.clicks), fmt.vnd(r.cost), fmt.num(r.orders), fmt.vnd(Math.round(r.cpa))]), 1.5 + i * .5));
  const tot = tl.at(row(['Tổng ' + rows.length + ' nhóm', fmt.num(t.impr), fmt.num(t.clicks), fmt.vnd(t.cost), fmt.num(t.orders), fmt.vnd(Math.round(calc.cpa(t.cost, t.orders)))], 'tot'), 3.8);
  const tb = h('div', 'zn-tb', [row(['Nhóm quảng cáo', 'Hiển thị', 'Lượt nhấp', 'Chi phí', 'Đơn (CRM)', 'Chi phí / đơn'], 'h'), ...body, tot]);
  tl.go(body[0], 1.9, {px: .3}); tl.go(tot, 4.2, {px: .5});
  const fT = sc.focusAt || 6; tl.on(tb, fT, 'foc'); tl.on(kc[3], fT, 'foc'); tl.go(kc[3], fT - .3, {px: .9});
  const main = [
    h('div', 'zn-amh', [h('b', 0, 'Quảng cáo'), h('span', 'zn-dm', 'Dữ liệu mẫu')]),
    h('div', 'zn-amtool', [h('span', 'zn-camp', [zi('flag'), ch.campaign]), h('span', 'zn-sp'), h('span', 'zn-dr', '1 thg 9 – 30 thg 9, 2026')]),
    h('div', 'zn-kp', kc), tb,
    tl.at(h('small', 'zn-dm2', 'Đơn (CRM) lấy từ đơn thật đã ghi, không phải số Zalo Ads tự báo.'), 5)
  ];
  return wrap([zadsPage('ads.zalo.me/quang-cao/bao-cao', main)]);
}

export const mocks = {chat: zalo, diary, oaPage, form, article, commerce, setup, adsMgr};
