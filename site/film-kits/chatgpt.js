// Film kit "chatgpt": the ChatGPT app and website (an answer with a sponsored card under it, product cards, the user's own controls) and the
// ads manager (3-step set-up, report) re-created in code. All data is sample data ("Nhà Thơm" is a made-up brand) and every window carries a
// "dữ liệu mẫu" badge. Business numbers come from film-universe.js (GPT_SAMPLE). The names and look-alike marks belong to their owners; the
// real screens are decided by OpenAI and change often, so this is an illustration.
import {h, html, jar, vnd, callout} from '../film-kit.js';
import {ico, brand, chrome, handset, wrap, P} from './core.js';
import {BRAND, product, GPT_SAMPLE, fmt} from '../film-universe.js';

export const deps = [];

/* ---------- icons the shared set does not have ---------- */
const X = {
  edit: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
  info: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z',
  eyeoff: 'M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2z',
  down: 'M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z',
  up: 'M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z',
  chev: 'M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6-6-6z',
  trash: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z'
};
const xi = (k, cls = '') => P[k] ? ico(k, cls) : html(`<svg class="pf-i ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${X[k]}"/></svg>`);

/* ---------- the sample conversation and the sample ad ---------- */
const Q = 'Gợi ý quà tân gia dưới 500 nghìn cho người thích mùi gỗ';
const ANS = {intro: 'Với ngân sách dưới 500 nghìn, bạn có thể cân nhắc:', bullets: ['Nến thơm hương gỗ trong hộp quà', 'Khay gỗ nhỏ để chìa khóa ở cửa ra vào', 'Cây xanh mini để bàn làm việc'], end: 'Nếu chọn nến, hương gỗ dịu như gỗ đàn hương dễ đặt ở phòng khách và phòng làm việc.'};
const AD = {id: 'dan-huong', head: 'Nến thơm gỗ đàn hương, hộp quà sẵn', desc: 'Sáp thiên nhiên, hương dịu, đốt đến 40 giờ. Có hộp quà.'};
const CTX = ['Người dùng tìm quà tân gia giá vừa phải', 'Hỏi cách làm phòng ngủ thơm dịu, dễ ngủ', 'So sánh nến thơm và tinh dầu cho căn hộ nhỏ'];

// the sponsored card: label and menu on top, then the advertiser, headline, description and the square picture
function adCard(o = {}) {
  const p = product(AD.id);
  const lbl = h('span', 'cx-lbl', 'Được tài trợ'), more = h('span', 'cx-more', [xi('more')]);
  const card = h('div', 'cx-ad' + (o.big ? ' big' : ''), [
    h('div', 'cx-adh', [lbl, h('span', 'sp'), more]),
    h('div', 'cx-adb', [
      h('div', 'cx-adt', [h('div', 'cx-src', [h('i', 'cx-fav', BRAND.ini[0]), h('div', 'cx-sn', [h('b', 0, BRAND.short), h('small', 0, BRAND.domain)])]), h('b', 'cx-head', AD.head), h('p', 'cx-desc', AD.desc)]),
      h('div', 'cx-img', [jar(p.hue)])
    ])
  ]);
  return {card, lbl, more, src: card.querySelector('.cx-src'), head: card.querySelector('.cx-head'), desc: card.querySelector('.cx-desc'), img: card.querySelector('.cx-img')};
}

// the page the card opens: the shop's own product page, in the in-app browser
function landing(tl, t, desk) {
  const p = product(AD.id);
  const n = h('div', 'cx-land' + (desk ? ' desk' : ''), [
    h('div', 'cx-lt', [xi('close'), h('span', 'cx-lu', [ico('lock'), BRAND.domain]), xi('more')]),
    h('div', 'cx-lm', [jar(p.hue)]),
    h('div', 'cx-lb', [h('b', 0, p.name), h('span', 'cx-lp', vnd(p.price)), h('small', 0, 'Sáp thiên nhiên · hương ' + p.scent.toLowerCase() + ' · đốt đến ' + p.burn), h('b', 'cx-lbtn', 'Thêm vào giỏ')])
  ]);
  tl.on(n, t, 'show');
  return n;
}

// the composer: types the question, sends it
function composer(tl, o) {
  const ph = h('span', 'cx-ph', 'Hỏi bất kỳ điều gì'), typed = h('span', 'cx-typed'), ph2 = h('span', 'cx-ph cx-ph2', 'Hỏi bất kỳ điều gì');
  const send = h('i', 'cx-send', [xi('up')]);
  if (o.type) { tl.on(ph, o.type, 'gone'); tl.type(typed, Q, o.type, o.typeDur || 1.6); tl.on(typed, o.sendAt, 'gone'); tl.on(ph2, o.sendAt, 'show'); tl.on(send, o.type, 'ready'); tl.go(send, o.sendAt - .3, {click: true}); }
  return {n: h('div', 'cx-cmp', [xi('plus'), h('span', 'cx-ci', [ph, typed, ph2]), xi('mic'), send]), send};
}

// the thread: question, answer, card. o.type = the question is typed first (phone), otherwise the conversation is already there
function thread(tl, o) {
  const fresh = o.type != null, t0 = fresh ? o.sendAt : 0, ad = adCard({big: o.big});
  const u = h('div', 'cx-u', [h('span', 0, Q)]);
  const pieces = [h('p', 'cx-a', ANS.intro), h('ul', 'cx-ul', ANS.bullets.map(b => h('li', 0, b)))];
  if (o.end) pieces.push(h('p', 'cx-a', ANS.end));
  if (fresh) { tl.at(u, t0 + .2); pieces.forEach((n, i) => tl.at(n, t0 + .8 + i * .55)); }
  const answer = h('div', 'cx-ans', pieces);
  tl.at(ad.card, o.cardAt);
  return {nodes: [u, answer, ad.card], ad};
}

/* ---------- the chat ---------- */
// where the ad sits: under the answer, in the phone app and in the website. sc.device = phone | desktop
export function cxChat(sc, tl) {
  const desk = sc.device === 'desktop', cardAt = sc.cardAt || (desk ? .8 : 4.6);
  const cmp = composer(tl, desk ? {} : {type: .4, typeDur: 1.6, sendAt: 2.4});
  const th = thread(tl, desk ? {cardAt, end: true, big: true} : {type: .4, sendAt: 2.4, cardAt});
  const land = landing(tl, (sc.tapAt || 7.4) + .4, desk);
  const ad = th.ad;
  if (sc.labelAt) { tl.go(ad.lbl, sc.labelAt - .6, {px: .95, py: .85}); tl.on(ad.lbl, sc.labelAt, 'foc'); }
  if (sc.tapAt) { tl.go(ad.card, sc.tapAt - .3, {px: .55, py: .6}); tl.go(ad.card, sc.tapAt, {click: true, px: .55, py: .6}); }
  if (!desk) {
    const screen = h('div', 'cx cx-m', [h('div', 'cx-top', [xi('menu'), h('b', 0, 'ChatGPT'), h('span', 'sp'), xi('edit')]), h('div', 'cx-feed', th.nodes), cmp.n, land]);
    return wrap([handset(screen, 'center cxp'), callout(sc.callout, tl, sc.callAt || 5.4, {left: '14px', top: '330px'})]);
  }
  const hist = ['Gợi ý quà tân gia dưới 500 nghìn…', 'Cách chọn rèm cho phòng ngủ nhỏ', 'Lịch trình Đà Lạt 3 ngày', 'So sánh hai mẫu máy hút bụi'];
  const side = h('div', 'cx-side', [h('b', 'cx-new', [xi('edit'), 'Cuộc trò chuyện mới']), h('span', 'cx-sr', [xi('search'), 'Tìm kiếm']), h('small', 0, 'Gần đây'), ...hist.map((t, i) => h('span', 'cx-hi' + (i ? '' : ' on'), t))]);
  const main = h('div', 'cx-dm', [h('div', 'cx-dh', [h('b', 0, 'ChatGPT'), xi('down'), h('span', 'sp'), xi('share')]), h('div', 'cx-feed d', th.nodes), cmp.n, land]);
  return wrap([chrome('chatgpt.com/c/goi-y-qua-tan-gia', h('div', 'cx cx-d', [side, main]), 'cx-win', 'ChatGPT'), callout(sc.callout, tl, sc.callAt || 3, {left: '22px', bottom: '70px'})]);
}

// the card taken apart: what each part is and how long it may be
export function cxCard(sc, tl) {
  const ad = adCard({big: true}), t0 = 1, step = 1.2;
  const n = (k) => h('i', 'cx-n', String(k));
  const parts = [[ad.lbl, 'Nhãn “Được tài trợ”', 'Tách quảng cáo khỏi câu trả lời.', null], [ad.src, 'Favicon và tên', 'Favicon vuông, từ 256 × 256 px.', null], [ad.head, 'Tiêu đề', 'Tối đa 50 ký tự.', AD.head.length + '/50'], [ad.desc, 'Mô tả', 'Tối đa 100 ký tự.', AD.desc.length + '/100'], [ad.img, 'Ảnh vuông 1:1', 'Từ 640 × 640 đến 1200 × 1200 px.', null]];
  const rows = parts.map(([el, t, s, c], i) => {
    const tt = t0 + i * step;
    el.classList.add('cx-pc'); el.appendChild(tl.at(n(i + 1), tt)); tl.on(el, tt, 'foc'); tl.on(el, tt + step, 'past');
    const r = h('div', 'cx-sp', [n(i + 1), h('div', 0, [h('b', 0, t), h('small', 0, s)]), c ? h('em', 0, c) : null]);
    tl.at(r, tt); tl.on(r, tt, 'foc'); tl.on(r, tt + step, 'past');
    return r;
  });
  const tail = tl.at(h('div', 'cx-sp tail', [h('i', 'cx-n go', [xi('chev')]), h('div', 0, [h('b', 0, 'Bấm cả thẻ'), h('small', 0, 'Mở trang đích của shop.')])]), t0 + parts.length * step);
  tl.go(ad.card, t0 + parts.length * step + .2, {px: .5, py: .55}); tl.go(ad.card, t0 + parts.length * step + .6, {click: true, px: .5, py: .55});
  tl.on(ad.card, t0 + parts.length * step + .7, 'hit');
  return wrap([h('div', 'cx-anat', [h('div', 'cx-big', [h('small', 'cx-cap', 'Thẻ dưới câu trả lời · vẽ lại'), ad.card]), h('div', 'cx-specs', [...rows, tail])]), callout(sc.callout, tl, sc.callAt || 8, {left: '24px', bottom: '40px'})]);
}

// product cards from the shop's catalogue, side by side
export function cxProducts(sc, tl) {
  const ids = sc.cards || ['dan-huong', 'nhai', 'qua-tang', 'tinh-dau'], W = 142;
  const cards = ids.map(id => { const p = product(id); return h('div', 'cx-pr', [h('div', 'cx-pi', [jar(p.hue)]), h('b', 0, p.name), h('span', 'cx-pp', vnd(p.price)), h('small', 0, BRAND.short)]); });
  const track = h('div', 'cx-trk', cards), dots = ids.map(() => h('i'));
  tl.on(dots[0], 0, 'on');
  (sc.swipe || [3, 5]).forEach((t, i) => { tl.on(track, t, 's' + (i + 1)); tl.on(dots[i], t, 'past'); tl.on(dots[i + 1], t, 'on'); });
  tl.go(track, (sc.swipe || [3, 5])[0] - .5, {px: .8, py: .4}); tl.go(track, (sc.swipe || [3, 5])[0] - .1, {click: true, px: .6, py: .4});
  const u = h('div', 'cx-u', [h('span', 0, Q)]);
  const ans = tl.at(h('p', 'cx-a', 'Có vài lựa chọn hợp ngân sách, kèm giá từ danh mục của nhà bán:'), .5);
  const more = tl.at(h('p', 'cx-a', 'Bạn muốn mình so sánh từng mùi hương không?'), 6.6);
  const unit = tl.at(h('div', 'cx-pl', [h('span', 'cx-lbl', 'Được tài trợ'), h('small', 0, 'Từ danh mục sản phẩm')]), 1.2);
  const wrapT = tl.at(h('div', 'cx-tw', [track, h('div', 'cx-dots', dots)]), 1.6);
  const screen = h('div', 'cx cx-m', [h('div', 'cx-top', [xi('menu'), h('b', 0, 'ChatGPT'), h('span', 'sp'), xi('edit')]), h('div', 'cx-feed', [u, ans, unit, wrapT, more]), composer(tl, {}).n]);
  return wrap([handset(screen, 'center cxp'), callout(sc.callout, tl, sc.callAt || 4.2, {left: '14px', top: '300px'})]);
}

// what the person using ChatGPT can do about an ad, and the setting behind it
export function cxControls(sc, tl) {
  const ad = adCard(), pop = h('div', 'cx-pop', [['eyeoff', 'Ẩn quảng cáo'], ['flag', 'Báo cáo quảng cáo'], ['info', 'Vì sao tôi thấy quảng cáo này']].map(([k, t]) => h('span', 'cx-pi2', [xi(k), t])));
  const items = pop.children;
  tl.go(ad.more, .8, {click: true}); tl.on(pop, 1.1, 'show');
  tl.go(items[0], 2.1, {px: .4}); tl.on(items[0], 2.4, 'foc'); tl.on(items[0], 3.2, 'past'); tl.on(pop, 4.4, 'gone');
  tl.go(items[2], 3.4, {px: .4}); tl.on(items[2], 3.7, 'foc');
  const u = h('div', 'cx-u', [h('span', 0, Q)]), ans = h('p', 'cx-a', ANS.intro + ' nến thơm hương gỗ, khay gỗ nhỏ, cây xanh mini.');
  const left = h('div', 'cx cx-m', [h('div', 'cx-top', [xi('menu'), h('b', 0, 'ChatGPT'), h('span', 'sp'), xi('edit')]), h('div', 'cx-feed', [u, ans, h('div', 'cx-rel', [ad.card, pop])]), composer(tl, {}).n]);
  const tg = h('i', 'cx-tg', [h('b')]);
  const del = h('b', 'cx-del', [xi('trash'), 'Xóa dữ liệu dùng cho quảng cáo']);
  tl.on(tg, 5, 'off'); tl.go(tg, 4.6, {click: true, px: .5});
  tl.go(del, 6.4, {click: true, px: .93}); tl.on(del, 6.7, 'foc');
  const note = tl.at(h('small', 'cx-dn', 'Sau khi xóa, dữ liệu không còn dùng để chọn quảng cáo và được giữ tối đa 30 ngày trước khi xóa khỏi máy chủ.'), 6.8);
  const row = (t, s, kid) => h('div', 'cx-row', [h('div', 0, [h('b', 0, t), h('small', 0, s)]), kid]);
  const right = h('div', 'cx cx-m cx-st', [h('div', 'cx-top', [xi('back'), h('b', 0, 'Cài đặt'), h('span', 'sp')]), h('div', 'cx-sb', [h('b', 'cx-sh', 'Quảng cáo'), row('Cá nhân hóa quảng cáo', 'Dùng thông tin từ cuộc trò chuyện và tài khoản để chọn quảng cáo phù hợp hơn.', tg), row('Lịch sử quảng cáo', 'Quảng cáo đã ẩn và đã báo cáo.', xi('chev')), h('div', 'cx-row del', [del]), note])]);
  return wrap([handset(left, 'left cxp'), handset(right, 'cxr cxp'), callout(sc.callout, tl, sc.callAt || 7.4, {left: '370px', bottom: '66px'})]);
}

/* ---------- ads manager ---------- */
const STEPS = ['Chiến dịch', 'Nhóm quảng cáo', 'Quảng cáo', 'Xem lại'];
const card = (title, kids, cls = '') => h('div', 'cx-card ' + cls, [title ? h('b', 'cx-ct', title) : null, kids]);
const fld = (label, kid, cls = '') => h('label', 'cx-f ' + cls, [h('span', 'cx-fl', label), h('div', 'cx-in', kid)]);
const mgr = (url, main, title = 'Trình quản lý quảng cáo') => chrome(url, h('div', 'cx-am', [
  h('div', 'cx-amt', [brand('ChatGPT'), h('b', 0, 'Quảng cáo'), h('span', 'sp'), h('span', 'cx-acc', BRAND.name), h('i', 'cx-ua', 'B')]),
  h('div', 'cx-amm', main)
]), 'cx-win', title);
const wizard = (step, title, main, cta) => mgr('ads-manager/tao-moi', [
  h('div', 'cx-steps', STEPS.map((s, i) => h('div', 'cx-stp' + (i === step ? ' on' : i < step ? ' done' : ''), [h('i', 0, i < step ? [ico('check')] : String(i + 1)), h('span', 0, s)]))),
  h('div', 'cx-sm', [h('div', 'cx-sh2', [h('b', 0, title)]), h('div', 'cx-sb2', main), h('div', 'cx-foot', [h('span', 'cx-fx', 'Lưu nháp'), h('span', 'sp'), h('span', 'cx-fx', 'Quay lại'), h('b', 'cx-fnext', cta || 'Tiếp tục')])])
]);
const GOALS = [['Views', 'CPM', 'Trả theo 1.000 lượt hiển thị.'], ['Clicks', 'CPC', 'Trả theo lượt nhấp hợp lệ.'], ['Conversions', 'oCPC / oCPM', 'Phân phối theo một sự kiện trên website.']];

// the steps of a new campaign, one per scene: goal, ad group, ad
export function cxSetup(sc, tl) {
  const step = sc.step || 'objective';
  if (step === 'objective') {
    const pick = sc.pick ?? 1, t0 = .5, tSel = t0 + GOALS.length * .35 + .6;
    const cards = GOALS.map(([t, m, d], i) => tl.at(h('div', 'cx-ob', [h('i', 'cx-rd'), h('div', 0, [h('b', 0, t + ' · ' + m), h('small', 0, d)])]), t0 + i * .35));
    tl.go(cards[pick], tSel, {click: true}); tl.on(cards[pick], tSel + .3, 'sel');
    cards.forEach((c, i) => { if (i !== pick) tl.on(c, tSel + .3, 'dim'); });
    const bud = h('span', 'cx-typed2'); tl.type(bud, fmt.num(GPT_SAMPLE.budget), tSel + 1, 1);
    const budget = tl.at(fld('Ngân sách ngày (mẫu)', [bud, h('em', 0, '₫ / ngày')]), tSel + .9);
    tl.go(budget, tSel + 1.1, {px: .3});
    const name = tl.at(fld('Tên chiến dịch', [h('span', 'cx-v', GPT_SAMPLE.campaign)]), tSel + 1.8);
    return wrap([wizard(0, 'Chọn mục tiêu và ngân sách', [h('p', 'cx-sub', 'Mục tiêu quyết định cách tính phí và cách hệ thống tối ưu phân phối.'), h('div', 'cx-obs', cards), budget, name])]);
  }
  if (step === 'group') {
    const lines = CTX.map((t, i) => { const v = h('span', 'cx-typed2'); tl.type(v, t, .9 + i * 1.25, 1.1); return tl.at(h('div', 'cx-cl', [h('i', 'cx-bul'), v]), .8 + i * 1.25); });
    const cnt = tl.at(h('small', 'cx-cnt', CTX.length + ' / 2.000 gợi ý'), 4.8);
    tl.go(lines[0], 1.3, {px: .5}); tl.go(lines[2], 4.2, {px: .5}); tl.on(cnt, 4.9, 'foc');
    const ctx = card('Gợi ý ngữ cảnh', [h('div', 'cx-cls', lines), cnt, h('small', 'cx-nt', 'Mô tả tình huống người dùng cần, không phải danh sách từ khóa.')]);
    const tgt = tl.at(card('Nhắm mục tiêu', [h('div', 'cx-chips', ['Việt Nam', 'iOS', 'Android', 'Web'].map(x => h('span', 'cx-chip', x)))]), 5.6);
    tl.go(tgt, 6, {px: .3});
    return wrap([wizard(1, 'Nhóm quảng cáo', [ctx, tgt])]);
  }
  // creative: headline and description with their counters, the picture, the landing URL, the preview
  const p = product(AD.id), hd = h('span', 'cx-typed2'), ds = h('span', 'cx-typed2'), c1 = h('small', 'cx-cnt', '0/50'), c2 = h('small', 'cx-cnt', '0/100'), dsBox = h('div', 'cx-in', [ds]);
  tl.type(hd, AD.head, .8, 1.5, c1, 50); tl.type(ds, AD.desc, 2.5, 2.2, c2, 100);
  const tiles = tl.at(h('div', 'cx-tiles', [h('div', 'cx-tile', [h('div', 'cx-tp', [jar(p.hue)]), h('small', 0, 'Ảnh 1:1')]), h('div', 'cx-tile', [h('i', 'cx-fav', BRAND.ini[0]), h('small', 0, 'Favicon')])]), 5);
  const url = tl.at(fld('Trang đích', [h('span', 'cx-v cx-u2', BRAND.page(p.slug) + '?utm_source=' + GPT_SAMPLE.utm[0] + '&utm_medium=' + GPT_SAMPLE.utm[1])]), 6.2);
  tl.go(hd, 1, {px: .5}); tl.go(dsBox, 3, {px: .5, py: .4}); tl.go(tiles, 5.2, {px: .5}); tl.go(url, 6.4, {px: .4});
  const left = h('div', 'cx-col', [card('Nội dung', [h('label', 'cx-f', [h('span', 'cx-fl', ['Tiêu đề', c1]), h('div', 'cx-in', [hd])]), h('label', 'cx-f tall', [h('span', 'cx-fl', ['Mô tả', c2]), dsBox]), tiles, url])]);
  const prev = h('div', 'cx-col s', [card('Xem trước', [h('div', 'cx-pv', [adCard().card]), h('small', 'cx-nt', 'Giao diện thật do OpenAI quyết định.')])]);
  tl.at(prev, 1);
  return wrap([wizard(2, 'Tạo quảng cáo', [h('div', 'cx-two', [left, prev])], 'Xem lại')]);
}

// report: only impressions and clicks come from ChatGPT; the sale and the lead come from the shop
export function cxReport(sc, tl) {
  const g = GPT_SAMPLE, ctr = g.clicks / g.impr, cost = g.clicks * g.cpc;
  const rows = [['Impressions', fmt.num(g.impr), 'Số lần thẻ hiện ra'], ['Clicks', fmt.num(g.clicks), 'Lượt nhấp vào thẻ'], ['CTR', fmt.pct(ctr), 'Cập nhật khoảng 15 phút một lần'], ['Avg. CPC', fmt.vnd(g.cpc), 'Chi phí trung bình mỗi nhấp'], ['Spend', fmt.vnd(cost), 'Có thể trễ ' + g.spendLag], ['Conversions · lead_created', fmt.num(g.leads), 'Ghi nhận sau ' + g.convLag]];
  const trs = rows.map(([k, v, n], i) => tl.at(h('div', 'cx-tr', [h('span', 'k', k), h('span', 'r', v), h('span', 'n', n)]), .8 + i * .55));
  const head = h('div', 'cx-tr head', [h('span', 'k', 'Chỉ số'), h('span', 'r', 'Giá trị mẫu'), h('span', 'n', 'Cách đọc')]);
  const tL = .8 + rows.length * .55 + .3;
  tl.go(trs[4], tL - 1, {px: .8}); tl.on(trs[4], tL - .6, 'foc'); tl.go(trs[5], tL + 1.2, {px: .8}); tl.on(trs[5], tL + 1.5, 'foc');
  const crm = tl.at(h('div', 'cx-crm', [xi('info'), h('span', 0, [h('b', 0, 'Đơn thật nằm trong CRM. '), 'Đối soát lead và đơn theo nguồn ', h('b', 'cx-utm', GPT_SAMPLE.utm[0]), ' thay vì chỉ tin số báo cáo.'])]), tL + 2.2);
  const main = h('div', 'cx-rep', [h('div', 'cx-amh', [h('b', 0, 'Chiến dịch · ' + g.campaign), h('span', 'cx-dm', 'Dữ liệu mẫu')]), h('div', 'cx-tbl', [head, ...trs]), crm]);
  return wrap([mgr('ads-manager/bao-cao', main)]);
}

export const mocks = {cxChat, cxCard, cxProducts, cxControls, cxSetup, cxReport};
