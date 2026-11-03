// Film kit "wsv": the screens of the Website Bán hàng video: the old order page that asks for an account first, the category with its filters, the product page, the same page on a phone, the cart, the
// checkout whose phone field shows its error under the field, the payment that did not go through, the thanks page with the confirmation e-mail, the footer with the legal information and the
// return policy, the list of orders with one order opened, the stock list and the purchase funnel in Analytics. Sample data from WEB_SAMPLE.shop of film-universe.js ("Nhà Thơm" is a made-up shop that
// sells candles and scents; names, numbers, addresses and phones are placeholders; the figures are illustrations, the real screens may differ). Prefix wd-.
import {h, callout, jar} from '../film-kit.js';
import {wrap} from './core.js';
import {wfWin, wfPhone, wfForm, wfApp, wfIc, wfOut, wfPick, wfPress, wfTip, wfToast} from './wsite.js';
import {dwWin, dwTable, dwNote, dwCard, dwTag, mono} from './dwin.js';
import {WEB_SAMPLE, DA_SAMPLE, dot3, pc1} from '../film-universe.js';

export const deps = ['wsite', 'dwin', 'atoms'];

const S = WEB_SAMPLE.shop, PCALL = {right: '24px', bottom: '96px'};
const money = n => dot3(n) + '₫';
const quote = q => `“${q}”`;
const cartTxt = n => `Giỏ hàng (${n})`;
const crumb = list => h('div', 'wd-cr', list.map((t, i) => [i ? wfIc('right') : null, h('span', i === list.length - 1 ? 'on' : '', t)]));
const row = (a, b, cls = '') => h('div', 'wd-sr ' + cls, [h('span', 0, a), h('em', 0, b)]);
// the quantity of a cart line after the customer pressed + on the line S.cart.plus
const qtyOf = i => S.cart.lines[i][2] + (i === S.cart.plus ? 1 : 0);
const lines = S.cart.lines.map(([n, sz, , p, hue], i) => ({n, sz, p, hue, q: qtyOf(i)}));
const sub = lines.reduce((s, l) => s + l.p * l.q, 0), total = sub + S.fee;
const variants = (P, tl, t) => {
  const chips = P.vars.map(([sz, , st], i) => h('span', 'wd-vr' + (st ? '' : ' no') + (i === 0 ? ' is' : ''), st ? sz : [sz, h('small', 0, 'Hết hàng')]));
  tl.go(chips[1], t, {click: true}); tl.on(chips[0], t + .15, 'un'); tl.on(chips[1], t + .15, 'is');
  return chips;
};

/* ---------- the situation: the old order page wants an account first, shows the fee at the last step and does not say how to pay ---------- */
export function wsSit(sc, tl) {
  const O = S.old;
  const stp = h('div', 'wd-sp', O.steps.map((t, i) => h('span', i ? '' : 'on', [h('i', 0, String(i + 1)), t])));
  const form = h('div', 'wd-cd', [h('b', 0, O.h), O.fields.map(l => h('div', 'wd-fd', [h('small', 0, l), h('div', 'wd-fb')])), h('span', 'wf-bt wide', O.btn)]);
  const rows = O.sum.map(([a, b], i) => row(a, b, i ? 'dim' : ''));
  const sum = h('div', 'wd-cd wd-sm', [h('b', 0, 'Đơn hàng của bạn'), rows]);
  const win = wfWin(O.url, [h('div', 'wd-pg wd-old', [stp, h('div', 'wd-g2', [form, sum])])], {nav: S.nav, on: null, cta: cartTxt(1)});
  wfPick(tl, rows[1], .9, 2.2); win.bd.append(wfTip(quote(O.asks[0]), tl, 1.2, 'right:24px;top:186px'));
  wfPick(tl, form, 2.6, 4.4); win.bd.append(wfTip(quote(O.asks[1]), tl, 3, 'left:70px;top:338px'));
  wfPick(tl, rows[2], 4.8, 0); win.bd.append(wfTip(quote(O.asks[2]), tl, 5.1, 'right:24px;top:216px'));
  return wfOut(win, sc, tl, 6.4);
}

/* ---------- the category: filters at the left, the grid at the right; a filter changes the list and the count; a sold-out item says so and offers a notice ---------- */
export function wsCat(sc, tl) {
  const C = S.cat, under = C.facets[1][1][0], cheap = C.items.filter(i => i[1] < 200000);
  let opt = null;
  const fac = C.facets.map(([g, list]) => h('div', 'wd-fg', [h('small', 'wf-k', g), list.map(([n, c]) => { const o = h('div', 'wd-fo', [h('i', 'wd-cb'), h('span', 0, n), h('em', 0, String(c))]); if (n === under[0]) opt = o; return o; })]));
  const stk = h('div', 'wd-fo', [h('i', 'wd-sw', [h('b')]), h('span', 0, C.stockOnly)]);
  const card = ([n, p, hue, out]) => h('div', 'wd-pc' + (out ? ' out' : ''), [h('div', 'wd-im', [jar(hue), out ? h('span', 'wd-so', C.out) : null]), h('b', 0, n), h('span', 0, money(p)), out ? h('u', 0, C.notify) : null]);
  const A = h('div', 'wd-gr', C.items.map(card)), B = tl.at(h('div', 'wd-gr', cheap.map(card)), 1.35);
  const cnt = h('small', 0, ''), chip = tl.at(h('span', 'wd-ch', C.chip), 1.6), clr = tl.at(h('u', 'wd-cl', C.clear), 1.7);
  tl.swap(cnt, [{t: -1, text: `${C.total} sản phẩm`}, {t: 1.35, text: `${under[1]} sản phẩm`}]);
  tl.on(A, 1.3, 'gone');
  const head = h('div', 'wd-th', [h('h3', 0, C.h), cnt, h('span', 'wf-fl'), h('span', 'wd-so2', [C.sort, wfIc('down')])]);
  const win = wfWin(C.url, [h('div', 'wd-pg', [crumb(C.crumb), head, h('div', 'wd-chs', [chip, clr]), h('div', 'wd-cat', [h('div', 'wd-side', [fac, stk]), h('div', 'wd-gs', [A, B])])])], {nav: S.nav, on: 'Nến thơm', cta: cartTxt(0)});
  tl.go(opt, 1, {click: true, px: .25}); tl.on(opt, 1.15, 'is');
  win.bd.append(wfTip('Lọc theo mùi hương, giá', tl, 2.2, 'left:20px;top:340px'));
  const sold = B.querySelector('.out');
  wfPick(tl, sold, 3.6, 4.8); win.bd.append(wfTip('Hết hàng vẫn hiện, kèm nút báo khi có', tl, 3.9, 'left:262px;top:366px'));
  wfPick(tl, chip, 5.3, 0); win.bd.append(wfTip('Bỏ lọc chỉ một lần bấm', tl, 5.6, 'left:196px;top:62px'));
  return wfOut(win, sc, tl, 6.6);
}

/* ---------- the product: the size changes the price and the stock, the button fills the cart, delivery and return sit under the button ---------- */
export function wsProduct(sc, tl) {
  const P = S.product, [v0, v1] = P.vars;
  const price = h('b', 0, ''), stock = h('span', 0, '');
  tl.swap(price, [{t: -1, text: money(v0[1])}, {t: 2.5, text: money(v1[1])}]);
  tl.swap(stock, [{t: -1, text: `Còn ${v0[2]} sản phẩm`}, {t: 2.5, text: `Còn ${v1[2]} sản phẩm`}]);
  const chips = h('div', 'wd-vs', variants(P, tl, 2.3));
  const btn = h('span', 'wf-bt', [wfIc('cart'), ' ', P.btn]);
  const ship = h('div', 'wd-sh', [wfIc('truck'), P.ship]), ret = h('div', 'wd-sh', [wfIc('repeat'), P.ret]);
  const info = h('div', 'wd-pi', [h('h3', 0, P.h), h('small', 0, 'Mã ' + P.code), h('div', 'wd-pp', [price]), h('small', 'wf-k', 'Dung tích'), chips, h('div', 'wd-ok', [h('i'), stock]), btn, h('div', 'wd-shs', [ship, ret])]);
  const dsc = h('div', 'wd-dsc', [h('div', 'wd-dt', ['Mô tả', 'Thành phần', 'Cách dùng'].map((t, i) => h('span', i ? '' : 'on', t))), h('i', 'wd-gl'), h('i', 'wd-gl s')]);
  const win = wfWin(P.url, [h('div', 'wd-pg', [crumb(P.crumb), h('div', 'wd-pd', [h('div', 'wd-big', [jar(P.hue)]), info]), dsc])], {nav: S.nav, on: 'Nến thơm', cta: cartTxt(0)});
  tl.swap(win.cta, [{t: -1, text: cartTxt(0)}, {t: 4.6, text: cartTxt(1)}]);
  win.bd.append(wfTip('Giá và số còn đổi theo dung tích', tl, 2.7, 'right:24px;top:142px'));
  wfPress(tl, btn, 4.2); win.bd.append(wfToast(P.added, tl, 4.6));
  wfPick(tl, ship, 5.5, 6.3); wfPick(tl, ret, 6.4, 0);
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- the same product on a phone: price, size, stock and a bar that stays at the bottom with a question and the cart ---------- */
export function wsPhone(sc, tl) {
  const P = S.product, [v0, v1] = P.vars;
  const price = h('b', 0, ''), count = h('b', 0, '0');
  tl.swap(price, [{t: -1, text: money(v0[1])}, {t: 2.6, text: money(v1[1])}]);
  tl.swap(count, [{t: -1, text: '0'}, {t: 4.9, text: '1'}]);
  const chips = h('div', 'wd-vs', variants(P, tl, 2.4));
  const ok = h('div', 'wd-ok', [h('i'), P.phoneStock]), ship = h('div', 'wd-sh', [wfIc('truck'), P.ship]);
  const body = h('div', 'wd-pv', [crumb(P.crumb.slice(1)), h('div', 'wd-big', [jar(P.hue)]), h('h3', 0, P.h), h('div', 'wd-pp', [price, h('small', 0, 'Mã ' + P.code)]), h('small', 'wf-k', 'Dung tích'), chips, ok, ship]);
  const ph = wfPhone(body, {url: P.url, bar: [['chat', 'Hỏi shop'], ['', P.btn, true]]});
  ph.classList.add('wd-ph');
  const top = ph.querySelector('.wf-pt'), bag = h('span', 'wd-bg', [wfIc('cart'), count]);
  top.insertBefore(bag, top.lastElementChild);
  const ask = ph.bar.children[0], add = ph.bar.children[1];
  wfPick(tl, price.parentNode, 1.1, 2.2); wfPress(tl, add, 4.4); ph.pg.append(wfToast(P.added, tl, 4.9));
  wfPick(tl, ok, 5.6, 6.3); wfPick(tl, ask, 6.6, 0);
  return wrap([ph, callout(sc.callout, tl, sc.callAt ?? 7.3, PCALL)]);
}

/* ---------- the cart: a quantity changes the line, the total and the count; the delivery fee is already in; the customer may buy without an account ---------- */
export function wsCart(sc, tl) {
  const C = S.cart, p = C.plus;
  const rows = lines.map((l, i) => {
    const q = h('b', 0, ''), pr = h('b', 'wd-lp', ''), plus = h('span', 'wd-pl', '+');
    const first = S.cart.lines[i][2];
    tl.swap(q, [{t: -1, text: String(first)}, {t: 1.9, text: String(l.q)}]);
    tl.swap(pr, [{t: -1, text: money(l.p * first)}, {t: 1.9, text: money(l.p * l.q)}]);
    const n = h('div', 'wd-ln', [h('div', 'wd-lt', [jar(l.hue)]), h('div', 'wd-ld', [h('b', 0, l.n), h('small', 0, l.sz)]), h('div', 'wd-qt', [h('span', 'wd-mn', '−'), q, plus]), pr]);
    n.plus = plus;
    return n;
  });
  const subB = h('em', 0, ''), totB = h('b', 0, '');
  const was = S.cart.lines.reduce((s, l) => s + l[3] * l[2], 0);
  tl.swap(subB, [{t: -1, text: money(was)}, {t: 1.9, text: money(sub)}]);
  tl.swap(totB, [{t: -1, text: money(was + S.fee)}, {t: 1.9, text: money(total)}]);
  const fee = h('div', 'wd-sr', [h('span', 0, 'Phí giao hàng'), h('em', 0, money(S.fee))]);
  const guest = h('div', 'wd-gu', [wfIc('check'), C.guest]), go = h('span', 'wf-bt wide', 'Thanh toán');
  const sum = h('div', 'wd-cd wd-sm', [h('b', 0, 'Tóm tắt đơn'), h('div', 'wd-sr', [h('span', 0, 'Tạm tính'), subB]), fee, h('div', 'wd-sr wd-tt', [h('span', 0, 'Tổng cộng'), totB]),
    h('div', 'wd-cp', [wfIc('tag'), C.code]), go, guest]);
  const win = wfWin(C.url, [h('div', 'wd-pg', [crumb(C.crumb), h('h3', 'wd-h3', C.h), h('div', 'wd-cg', [h('div', 'wd-ls', rows), sum])])], {nav: S.nav, cta: cartTxt(C.count)});
  tl.swap(win.cta, [{t: -1, text: cartTxt(C.count)}, {t: 1.9, text: cartTxt(C.count + 1)}]);
  wfPress(tl, rows[p].plus, 1.5);
  wfPick(tl, subB.parentNode, 2.8, 0); wfPick(tl, fee, 3.3, 4.4); win.bd.append(wfTip('Tổng tiền đã gồm phí giao', tl, 3.6, 'right:24px;top:274px'));
  wfPick(tl, guest, 4.9, 5.9); wfPress(tl, go, 6.1);
  return wfOut(win, sc, tl, 6.8);
}

/* ---------- the checkout: only what the delivery needs; the phone number is one digit short, the message appears under the field and goes when the digit is added ---------- */
export function wsCheckout(sc, tl) {
  const K = S.checkout;
  const form = wfForm({title: K.h, fields: [{label: 'Họ và tên', ph: 'Ví dụ: Nguyễn Văn A'}, {label: 'Số điện thoại', ph: '09xx xxx xxx', err: K.phoneErr}, {label: 'Địa chỉ nhận hàng', ph: 'Số nhà, đường, quận'}], btn: 'x'});
  form.btn.remove();
  const [f0, f1, f2] = form.fields;
  const v2 = h('span', 'wf-v', ''); f1.v.after(v2);
  const pay = K.pay.map(([t, s]) => h('div', 'wd-po', [h('i', 'wd-rd'), h('span', 0, [h('b', 0, t), s])]));
  form.append(h('small', 'wf-k', K.payH), ...pay);
  const go = h('span', 'wf-bt wide', K.btn);
  const sum = h('div', 'wd-cd wd-sm', [h('b', 0, 'Đơn hàng'), lines.map(l => row(`${l.n} × ${l.q}`, money(l.p * l.q))), row('Phí giao hàng', money(S.fee)), h('div', 'wd-sr wd-tt', [h('span', 0, 'Tổng cộng'), h('b', 0, money(total))]), go, h('small', 'wd-nt2', K.note)]);
  const win = wfWin(K.url, [h('div', 'wd-pg wd-ck', [crumb(K.crumb), h('div', 'wd-g2', [form, sum])])], {nav: S.nav, cta: cartTxt(qtyOf(0) + qtyOf(1))});
  tl.go(f0.box, .5, {px: .3}); tl.on(f0.box, .6, 'cur'); tl.type(f0.v, K.name, .7, .6); tl.on(f0.box, 1.4, 'off');
  tl.go(f1.box, 1.5, {px: .3}); tl.on(f1.box, 1.6, 'cur'); tl.type(f1.v, K.phone, 1.7, .6);
  tl.on(f1.box, 2.5, 'bad'); tl.at(f1.er, 2.5);
  tl.go(f1.box, 3.1, {px: .9, click: true}); tl.type(v2, K.phoneFix, 3.3, .2); tl.on(f1.box, 3.7, 'off'); tl.on(f1.er, 3.7, 'gone');
  tl.go(f2.box, 4, {px: .3}); tl.on(f2.box, 4.1, 'cur'); tl.type(f2.v, K.address, 4.2, .8); tl.on(f2.box, 5.1, 'off');
  tl.go(pay[K.picked], 5.3, {px: .3, click: true}); tl.on(pay[K.picked], 5.45, 'is');
  wfPress(tl, go, 6.3);
  return wfOut(win, sc, tl, 6.9);
}

/* ---------- the payment that did not go through: what happened, that nothing was charged, how long the order is kept and another way to pay ---------- */
export function wsFail(sc, tl) {
  const F = S.fail, mth = h('em', 0, '');
  tl.swap(mth, [{t: -1, text: S.checkout.pay[S.checkout.picked][0]}, {t: 3.7, text: S.checkout.pay[0][0]}]);
  const warn = h('i', 'wd-ic wn', [wfIc('warn')]), okc = tl.at(h('i', 'wd-ic gn', [wfIc('ok')]), 3.8);
  tl.on(warn, 3.8, 'gone');
  const nothing = h('b', 0, F.p[1]);
  const text = h('p', 0, [F.p[0], nothing, F.p[2]]);
  const box = h('div', 'wd-ob', [row('Mã đơn', S.id), row('Tổng cộng', money(total)), h('div', 'wd-sr', [h('span', 0, 'Hình thức'), mth])]);
  const retry = h('span', 'wf-bt', F.btns[0]), alt = h('span', 'wf-bt alt', F.btns[1]);
  const done = tl.at(h('div', 'wd-nb', [wfIc('ok'), F.done]), 4.1);
  const card = h('div', 'wd-cd wd-fl', [h('div', 'wd-ics', [warn, okc]), h('h3', 0, F.h), text, box, h('div', 'wd-brs', [retry, alt]), done, h('small', 'wd-nt2', [wfIc('phone'), 'Cần hỗ trợ? Gọi ' + F.call])]);
  const win = wfWin(F.url, [h('div', 'wd-pg wd-ce', [card])], {nav: S.nav, cta: cartTxt(qtyOf(0) + qtyOf(1))});
  wfPick(tl, nothing, 1.2, 2.5); win.bd.append(wfTip('Nói rõ tiền chưa bị trừ', tl, 1.5, 'right:24px;top:100px'));
  wfPick(tl, box, 2.7, 3.3);
  wfPress(tl, alt, 3.5);
  return wfOut(win, sc, tl, 6);
}

/* ---------- the thanks page with the order number, then the e-mail that carries the same total ---------- */
export function wsDone(sc, tl) {
  const D = S.done, M = S.mail;
  const ls = lines.map(l => row(`${l.n} · ${l.sz} × ${l.q}`, money(l.p * l.q)));
  const info = h('div', 'wd-ob', [row('Mã đơn', S.id), row('Thanh toán', D.pay), row('Giao đến', D.addr), row('Dự kiến giao', D.eta.replace(/^Dự kiến giao /, ''))]);
  const mailTo = h('div', 'wd-nb g', [wfIc('mail'), `Đã gửi email xác nhận tới ${D.mail}`]);
  const card = h('div', 'wd-cd wd-fl wd-lft', [h('i', 'wd-ic gn', [wfIc('ok')]), h('h3', 0, D.h), info, mailTo, h('small', 'wd-nt2', [wfIc('pin'), D.track])]);
  const tot = h('div', 'wd-sr wd-tt', [h('span', 0, 'Tổng cộng'), h('b', 0, money(total))]);
  const help = h('p', 'wd-mh', M.help);
  const mail = tl.at(h('div', 'wd-mail', [h('div', 'wd-mt', [h('i', 'wd-ml', [wfIc('mail')]), h('span', 0, M.url.split('/')[0]), h('span', 'wf-fl'), M.box]),
    h('div', 'wd-mb', [h('b', 0, M.subject), h('small', 0, [M.from, ' · ', M.at]), h('p', 0, M.hello), ls, row('Phí giao hàng', money(S.fee)), tot, help])]), 3.8);
  const win = wfWin(D.url, [h('div', 'wd-pg wd-ce', [card, mail])], {nav: S.nav, cta: cartTxt(0)});
  wfPick(tl, card.querySelector('h3'), .9, 2.2); wfPick(tl, info, 2.4, 3.5); wfPick(tl, mailTo, 3.2, 3.9);
  wfPick(tl, tot, 5.3, 6.2); wfPick(tl, help, 6.4, 0);
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- the footer with the legal information, then the page of the return policy it links to ---------- */
export function wsLegal(sc, tl) {
  const L = S.legal, Y = S.policy;
  const cols = L.cols.map(([t, list]) => h('div', 'wd-fc', [h('b', 0, t), list.map(x => h('span', 0, x))]));
  const firm = h('div', 'wd-fc wd-firm', [h('b', 0, L.firm[0]), L.firm.slice(1).map(x => h('span', 0, x))]);
  const badge = h('div', 'wd-bdg', [h('i', 0, [wfIc('shield')]), h('span', 0, [h('b', 0, L.badge[0]), L.badge[1]])]);
  const link = cols[0].children[2];
  const foot = h('div', 'wd-ftr', [h('div', 'wd-fcs', [cols, firm]), badge]);
  const back = h('div', 'wd-gh', [h('i', 'w8'), h('i', 'w5'), h('div', 0, [h('i'), h('i'), h('i'), h('i')])]);
  const pol = tl.at(h('div', 'wd-pol', [crumb(Y.crumb), h('h3', 0, Y.h), h('small', 0, Y.upd), Y.secs.map(([t, b]) => h('div', 'wd-ps', [h('b', 0, t), Array.isArray(b) ? h('ul', 'wd-li', b.map(x => h('li', 0, [wfIc('check'), x]))) : h('p', 0, b)]))]), 5.3);
  const win = wfWin(L.url, [back, foot, pol], {nav: S.nav, cta: cartTxt(0)});
  const addr = win.querySelector('.pf-addr').lastElementChild;
  tl.swap(addr, [{t: -1, text: L.url}, {t: 5.3, text: Y.url}]);
  wfPick(tl, firm, .9, 2.2); foot.append(wfTip('Tên công ty, mã số thuế, địa chỉ', tl, 1.2, 'right:26px;bottom:calc(100% + 6px);z-index:1'));
  wfPick(tl, badge, 2.4, 3.5);
  tl.go(link, 4.3, {px: .3, click: true}); tl.on(link, 4.45, 'cur');
  wfPick(tl, pol.querySelector('.wd-li'), 6, 7); wfPick(tl, pol.querySelectorAll('.wd-ps')[2], 7.1, 0);
  return wfOut(win, sc, tl, 7.6);
}

const NAV = [['home', 'Bảng tin'], ['cart', 'Đơn hàng'], ['box', 'Kho hàng'], ['people', 'Khách hàng'], ['gear', 'Cài đặt']];

/* ---------- the orders: the tabs add up, one order is opened, its status changes, the customer gets an e-mail and the log gets a line ---------- */
export function wsOrders(sc, tl) {
  const A = S.admin, D = A.detail;
  const t = dwTable([{t: 'Mã đơn', w: '70px'}, {t: 'Khách'}, {t: 'Thanh toán', w: '96px'}, {t: 'Giao hàng', w: '90px'}, {t: 'Tổng', r: 1, w: '70px'}],
    A.orders.map(([id, c, p, pt, d, dt, tot]) => [mono(id), c, dwTag(p, pt), dwTag(d, dt), money(tot)]), tl, {t0: .5, step: .2});
  const tabs = h('div', 'wd-tabs', A.tabs.map(([n, c], i) => h('span', i ? '' : 'on', [n, h('em', 0, String(c))])));
  const stat = h('span', 0, ''); tl.swap(stat, [{t: -1, text: D.from}, {t: 5.2, text: D.to}]);
  const sel = h('div', 'wd-sl', [stat, wfIc('down')]), up = h('span', 'wf-bt wide', D.btn);
  const log0 = tl.at(h('div', 'wd-lg', [h('em', 0, D.log[0][0]), D.log[0][1]]), 6.2);
  const logs = h('div', 'wd-lgs', [log0, D.log.slice(1).map(([a, b]) => h('div', 'wd-lg', [h('em', 0, a), b]))]);
  const items = h('div', 'wd-cd', [h('b', 0, 'Sản phẩm'), lines.map(l => row(`${l.n} · ${l.sz} × ${l.q}`, money(l.p * l.q))), row('Phí giao hàng', money(S.fee)), h('div', 'wd-sr wd-tt', [h('span', 0, 'Tổng cộng'), h('b', 0, money(total))])]);
  const who = h('div', 'wd-cd', [h('b', 0, 'Khách hàng'), row('Họ tên', S.checkout.name), row('Điện thoại', D.phone), row('Địa chỉ', D.addr)]);
  const od = tl.at(h('div', 'wd-od', [h('div', 'wd-oh', [h('span', 'wd-bk', [wfIc('right')]), h('h4', 0, 'Đơn ' + S.id), dwTag(A.orders[0][2], A.orders[0][3])]),
    h('div', 'wd-og', [h('div', 'wd-oc', [who, items]), h('div', 'wd-oc', [h('div', 'wd-cd', [h('b', 0, 'Trạng thái giao hàng'), sel, up]), h('div', 'wd-cd', [h('b', 0, 'Nhật ký'), logs])])])]), 2.8);
  const win = wfApp({url: A.url, brand: 'Quản lý cửa hàng', logo: 'N', prop: 'Nhà Thơm (mẫu)', nav: NAV, active: 'Đơn hàng', title: 'Đơn hàng', sub: '28 ngày', body: [tabs, t, od]});
  wfPick(tl, t.rows[2], 1.2, 2); tl.go(t.rows[0], 2.4, {px: .2, click: true}); tl.on(t.rows[0], 2.5, 'cur');
  wfPick(tl, items, 3.4, 4.3);
  tl.go(sel, 4.6, {px: .5, click: true}); tl.on(sel, 4.7, 'cur');
  wfPress(tl, up, 5.6); win.bd.append(wfToast(D.sent, tl, 6));
  wfPick(tl, log0, 6.6, 0);
  return wfOut(win, sc, tl, 7.3);
}

/* ---------- the stock: what is out, what runs low, and the customers who asked to be told when it is back ---------- */
export function wsStock(sc, tl) {
  const A = S.admin, TH = A.threshold, out = A.stock.find(r => r[2] === 0);
  const st = n => n === 0 ? dwTag('Hết hàng', 'r') : n < TH ? dwTag('Sắp hết', 'o') : dwTag('Còn hàng', 'g');
  const t = dwTable([{t: 'Mã', w: '56px'}, {t: 'Sản phẩm'}, {t: 'Tồn kho', r: 1, w: '58px'}, {t: 'Khách chờ', r: 1, w: '66px'}, {t: 'Tình trạng', w: '84px'}],
    A.stock.map(([c, n, q, w]) => [mono(c), n, String(q), w ? String(w) : '–', st(q)]), tl, {t0: .5, step: .25});
  const n1 = tl.at(dwNote(`Tồn kho dưới ${TH} sản phẩm thì hiện “Sắp hết”, để kịp nhập thêm.`, 'b'), 4.6);
  const n2 = tl.at(dwNote(`${out[3]} khách đang chờ ${out[1].replace(' 180 g', '')}: nhập hàng xong thì gửi email báo cho họ.`, 'o', 'bell'), 5.8);
  const win = wfApp({url: A.stockUrl, brand: 'Quản lý cửa hàng', logo: 'N', prop: 'Nhà Thơm (mẫu)', nav: NAV, active: 'Kho hàng', title: 'Kho hàng', sub: 'Nến thơm', body: [dwCard('Tồn kho theo sản phẩm', t, {cls: 'wd-flat'}), n1, n2]});
  wfPick(tl, t.rows[2], 1.9, 2.9, 'warn'); wfPick(tl, t.rows[3], 3, 4, 'warn'); wfPick(tl, t.rows[0], 4, 4.5);
  return wfOut(win, sc, tl, 7);
}

/* ---------- Analytics: the purchase funnel from the product page to the order, and the step where phone users drop ---------- */
export function wsFunnel(sc, tl) {
  const G = S.ga, F = G.funnel, top = F[0][2];
  const hd = h('div', 'wd-fr hd', [h('span', 0, 'Bước'), h('span', 0, ''), h('b', 0, 'Số lượng'), h('em', 0, 'So với bước trước')]);
  const rs = F.map(([a, ev, n], i) => tl.at(h('div', 'wd-fr', [h('span', 'wd-fn', [h('b', 0, a), mono(ev)]), h('i', 'wd-fbar', [h('u', 0, null, {style: `--w:${Math.max(2.5, n / top * 100).toFixed(1)}%`})]), h('b', 0, dot3(n)), h('em', 0, i ? pc1(n, F[i - 1][2]) : '')]), .4 + i * .25));
  const fun = h('div', 'wd-fun', [hd, rs]);
  const dev = dwTable([{t: 'Thiết bị'}, {t: 'Bắt đầu thanh toán', r: 1, w: '104px'}, {t: 'Mua', r: 1, w: '36px'}, {t: 'Tỷ lệ', r: 1, w: '48px'}],
    G.dev.map(([n, a, b]) => [n, String(a), String(b), pc1(b, a)]), tl, {t0: 2.4, step: .3});
  const [ph] = G.dev;
  const nt = tl.at(dwNote(`Điện thoại: ${ph[1]} người bắt đầu thanh toán nhưng ${ph[2]} mua. Xem trang thanh toán trên điện thoại trước.`, 'o', 'warn'), 5.6);
  const win = dwWin('ga', {open: 'Khám phá', active: 'Khám phá', title: 'Phễu mua hàng', sub: DA_SAMPLE.range, body: [dwCard('Từ xem sản phẩm đến mua hàng', fun, {cls: 'wd-flat'}), h('div', 'wd-g3', [dwCard('Theo thiết bị', dev, {cls: 'wd-flat'}), nt])]});
  wfPick(tl, rs[3], 3.4, 4.3, 'warn'); wfPick(tl, dev.rows[0], 4.6, 0, 'warn');
  return wfOut(win, sc, tl, 7.2);
}

export const mocks = {wsSit, wsCat, wsProduct, wsPhone, wsCart, wsCheckout, wsFail, wsDone, wsLegal, wsOrders, wsStock, wsFunnel};
