// Film kit "lpv": the screens of the Landing Page video: the ad and the home page a customer lands on, the sheet that matches each ad group with a page, the sketch of one page, the top of the page
// with the headline and the one main button, the proof (reviews with their source, photos, terms), the short form with its error, the same page on a phone with a fixed bar, the thank-you page,
// Tag Assistant with the lead event, the list of new customers, the funnel of the campaign and the test of two headlines. Sample data from WEB_SAMPLE.lp of film-universe.js ("Nhà Thơm" is a
// made-up shop; the figures are illustrations, the real screens of Google may differ). Prefix lq-.
import {h, callout, jar} from '../film-kit.js';
import {wrap} from './core.js';
import {gdoc, gwalk, gword} from './gdocs.js';
import {wfWin, wfPhone, wfHead, wfHero, wfSec, wfCards, wfTiles, wfForm, wfAd, wfApp, wfIc, wfOut, wfPick, wfPress, wfTip, wfComment} from './wsite.js';
import {dwWin, dwTa, dwTaPane, dwTaSec, dwTaTag, dwTable, dwStats, dwCard, dwChips, dwTag, dwBtn, dwNote, mono} from './dwin.js';
import {WEB_SAMPLE, DA_SAMPLE, pc1, dot3} from '../film-universe.js';

export const deps = ['wsite', 'dwin', 'gdocs', 'atoms'];

const L = WEB_SAMPLE.lp, GTM = DA_SAMPLE.gtm, CALL = {right: '24px', bottom: '22px'};
const PHONE = '0900 000 000 (số mẫu)';
const DOC = 'docs.google.com/document/d/1AbC…/edit';
const swapText = (tl, n, a, t, b) => tl.swap(n, [{t: -1, text: a}, {t, text: b}]);

/* ---------- the situation: the ad promises a gift wrap, the click opens a home page where nothing says so ---------- */
export function lqSit(sc, tl) {
  const ad = wfAd(L.ad);
  const serp = h('div', 'lq-serp', [h('div', 'lq-sb', [gword('sm'), h('div', 'lq-box', [h('span', 0, 'nến thơm quà tân gia'), wfIc('search')])]), h('div', 'lq-sl', 'Khách đang tìm quà cho nhà mới'), ad,
    [['quatang.example › y-tuong', 'Gợi ý quà tân gia thiết thực cho mọi ngân sách', 'Tổng hợp những món quà gia đình mới thường dùng đến: đồ bếp, nến thơm, cây cảnh…'], ['blog.example › qua-tang', 'Quà tân gia nên tặng gì để không bị trùng', 'Cách chọn quà theo sở thích của gia chủ, kèm lưu ý về bao bì và thiệp.']].map(([u, t, d]) => h('div', 'lq-org', [h('small', 0, u), h('b', 0, t), h('span', 0, d)]))]);
  const head = wfHead({nav: L.menu, cta: null});
  const slide = h('div', 'lq-slide', [h('div', 0, [h('small', 0, 'Mới về'), h('b', 0, L.slide), h('span', 'wf-bt alt', 'Xem bộ sưu tập')]), jar(18)]);
  const tip = wfTip('Không thấy gói quà miễn phí', tl, 5.2, 'left:330px;top:128px');
  const home = tl.at(h('div', 'lq-home', [head, slide, wfTiles([[34, 'Nến nắp gỗ'], [18, 'Nến oải hương'], [52, 'Tinh dầu'], [84, 'Khuếch tán'], [8, 'Hộp quà'], [120, 'Phụ kiện']]), tip]), 2.2);
  const win = wfWin('google.com/search?q=nến+thơm+quà+tân+gia', [serp, home], {bare: true, tab: 'nến thơm quà tân gia - Google'});
  swapText(tl, win.querySelector('.pf-addr span'), 'google.com/search?q=nến+thơm+quà+tân+gia', 2.1, 'nhathom.example');
  swapText(tl, win.querySelector('.pf-tab span'), 'nến thơm quà tân gia - Google', 2.1, 'Nhà Thơm (mẫu)');
  tl.at(ad, .3);
  tl.go(ad.hd, 1.3, {px: .3, click: true}); tl.on(ad.hd, 1.5, 'cur');
  const items = [...head.querySelectorAll('.wf-nv span')];
  wfPick(tl, items[0], 3, 3.6); wfPick(tl, items[3], 3.7, 4.3); wfPick(tl, items[4], 4.4, 5);
  tl.go(slide, 5.3, {px: .5});
  return wfOut(win, sc, tl, 6.2);
}

/* ---------- the sheet that matches the promise of each ad group with the title of the page it opens ---------- */
export function lqMatch(sc, tl) {
  const M = L.match, st = (t, r, c, ref, fx, to) => ({t, r, c, ref, fx, to});
  const s = gwalk({name: 'nhathom-quang-cao-va-trang-dich', tabs: ['Khớp lời hứa', 'Nhóm quảng cáo'], head: ['Nhóm quảng cáo', 'Lời lẽ trong quảng cáo', 'Tiêu đề trang đích', 'Khớp'],
    w: ['138px', '150px', 'minmax(0,1fr)', '66px'], r: [], rows: M, total: 9}, tl, [
    st(1.9, 0, 3, 'D2', M[0][3]),
    st(3.1, 2, 2, 'C4', L.fixTitle, L.fixTitle),
    st(4.6, 2, 3, 'D4', 'Khớp', 'Khớp'),
    st(5.7, 3, 3, 'D5', M[3][3])]);
  s.page.appendChild(wfComment('Hà', 'Nhóm workshop tạm dừng tới khi có lịch.', tl, 6.3));
  return wfOut(s.win, sc, tl, 7.3);
}

/* ---------- the sketch of one page: five blocks, each with the one job it has ---------- */
export function lqWire(sc, tl) {
  const W = L.wire, n = k => h('i', 'lq-n', String(k));
  const ln = (c = '') => h('i', 'lq-ln ' + c);
  const blocks = [
    h('div', 'lq-sb1', [n(1), h('div', 0, [ln('w9 hi'), ln('w7 hi'), ln('w6'), h('i', 'lq-bt')]), h('i', 'lq-px')]),
    h('div', 'lq-sb2', [n(2), [0, 1, 2].map(() => h('div', 0, [h('i', 'lq-dot'), ln('w8'), ln('w6')]))]),
    h('div', 'lq-sb3', [n(3), h('div', 'lq-r1', [h('i', 'lq-stb'), ln('w6')]), h('div', 'lq-r2', [h('div', 0, [ln('w9'), ln('w7')]), h('div', 0, [ln('w9'), ln('w7')])]), h('div', 'lq-r3', [0, 1, 2].map(() => h('i', 'lq-px s')))]),
    h('div', 'lq-sb4', [n(4), ln('w5 hi'), h('i', 'lq-inp'), h('i', 'lq-inp'), h('i', 'lq-inp'), h('i', 'lq-bt')]),
    h('div', 'lq-sb5', [n(5), h('i', 'lq-bt'), ln('w7'), ln('w5')])];
  const sk = h('div', 'lq-sk', [h('div', 'lq-skt', [h('i', 'lq-lgb'), h('span', 'wf-fl'), h('i', 'lq-phb')]), blocks]);
  const rows = W.map(([t, s], i) => h('div', 'lq-wr', [h('i', 0, String(i + 1)), h('span', 0, [h('b', 0, t), s])]));
  blocks.forEach((b, i) => { const t = .6 + i * 1.1; tl.at(b, t); tl.at(rows[i], t + .1); wfPick(tl, rows[i], t + .55, i < 4 ? t + 1.3 : 0); tl.on(b, t + .6, 'cur'); if (i < 4) tl.on(b, t + 1.3, 'off'); });
  const win = gdoc({name: 'Bản phác trang quà tân gia', url: DOC, title: 'Bản phác trang quà tân gia - Google Tài liệu'}, [h('div', 'lq-dh', 'Bản phác trang /qua-tan-gia'), h('p', 'lq-dp', 'Nhà Thơm (mẫu) · một trang, một việc: để lại số điện thoại'),
    h('div', 'lq-wg', [sk, h('div', 'lq-wl', rows)])]);
  win.classList.add('lq-dc');
  return wfOut(win, sc, tl, 7.1);
}

/* ---------- the top of the page: the headline of the ad again, one main button, the conditions in small print ---------- */
export function lqHero(sc, tl) {
  const hero = wfHero({k: L.kicker, h: L.h1, p: L.sub, btn: L.cta, btn2: L.cta2, hue: 34}), fine = h('small', 'lq-fine', L.fine);
  const win = wfWin(L.page, [hero, wfCards(L.benefits.map(([i, t, s]) => [i, t, s])), fine], {nav: [], cta: null, call: PHONE});
  wfPick(tl, hero.hd, 1.8, 3.3); wfPick(tl, hero.btn, 3.5, 5); wfPick(tl, fine, 5.2, 0);
  win.bd.append(wfTip('Cùng câu chữ với quảng cáo', tl, 2.3, 'right:20px;top:36px'), wfTip('Một nút chính cho cả trang', tl, 3.9, 'left:24px;top:158px'), wfTip('Điều kiện ghi ngay trên trang', tl, 5.6, 'right:20px;bottom:44px'));
  return wfOut(win, sc, tl, 6.8);
}

/* ---------- the proof: the score, two reviews with their source, photos and the terms ---------- */
export function lqProof(sc, tl) {
  const R = L.rating, stars = h('span', 'lq-stars', '★★★★★');
  const bars = [5, 4, 3, 2, 1].map((s, i) => h('div', 'lq-rb', [h('span', 0, s + '★'), h('i', 0, [h('u', 0, null, {style: `--w:${R.bars[i]}%`})]), h('em', 0, R.bars[i] + '%')]));
  const sum = h('div', 'lq-sum', [h('div', 'lq-avg', [h('b', 0, R.avg), stars, h('small', 0, R.n + ' đánh giá (mẫu)')]), bars]);
  const photos = h('div', 'lq-ph', [h('small', 0, 'Ảnh khách gửi (mẫu)'), h('div', 0, [34, 18, 52].map(x => jar(x)))]);
  const revs = L.reviews.map(([who, text, src]) => h('div', 'lq-rv', [h('div', 'lq-rh', [h('i', 'lq-av', who[0]), h('b', 0, who), h('span', 'lq-stars', '★★★★★')]), h('p', 0, text), h('small', 'lq-sr', src)]));
  const terms = L.terms.map(([i, t, s]) => h('div', 'lq-tm', [h('i', 0, [wfIc(i)]), h('span', 0, [h('b', 0, t), s])]));
  const src = h('small', 'lq-src', L.proofSrc);
  const win = wfWin(L.page, [wfSec('Bằng chứng', 'Khách đã nhận hộp quà nói gì'), h('div', 'lq-pf', [h('div', 'lq-pl', [sum, photos]), h('div', 'lq-pr', revs)]), h('div', 'lq-terms', terms), src], {nav: [], cta: null, call: PHONE});
  const tip1 = wfTip('Có tên, ngày và nguồn', tl, 2.9, 'right:22px;top:124px'), tip2 = wfTip('Đã xin phép khách trước khi đăng', tl, 4.9, 'right:22px;top:206px');
  win.bd.append(tip1, tip2);
  wfPick(tl, revs[0], 2.1, 3.7); wfPick(tl, revs[1], 4.1, 5.7); wfPick(tl, terms[1], 6.1, 0);
  tl.at(photos, 1.2); tl.at(sum, .5);
  return wfOut(win, sc, tl, 7);
}

/* ---------- the form: three fields, a number that is too short, the message under the field, then sent ---------- */
export function lqForm(sc, tl) {
  const F = L.form;
  const form = wfForm({title: F.title, fields: [{label: 'Họ và tên', ph: 'Ví dụ: Nguyễn Văn A'}, {label: 'Số điện thoại', ph: '09xx xxx xxx', err: F.err}, {label: 'Bạn cần tư vấn gì?', opt: true, ph: 'Ví dụ: quà tân gia, khoảng 3 hộp'}],
    btn: F.btn, note: 'Số điện thoại chỉ dùng để gọi tư vấn (mẫu).'});
  const [f0, f1] = form.fields, rest = h('span', 'wf-v', ''), done = h('div', 'lq-done', [h('i', 0, [wfIc('ok')]), h('b', 0, F.done), h('span', 0, 'Nhà Thơm sẽ gọi lại trong giờ làm việc (mẫu).')]);
  f1.v.after(rest);
  const left = h('div', 'lq-fl', [h('small', 'wf-k', L.kicker), h('h4', 0, 'Nhận tư vấn chọn hộp quà'), L.benefits.map(([i, t, s]) => h('div', 'lq-bn', [h('i', 0, [wfIc(i)]), h('span', 0, [h('b', 0, t), s])]))]);
  const win = wfWin(L.page, h('div', 'lq-fgrid', [left, h('div', 'lq-fw', [form, done])]), {nav: [], cta: null, call: PHONE});
  tl.go(f0.box, .8, {px: .3}); tl.on(f0.box, .9, 'cur'); tl.type(f0.v, F.name, 1, .9); tl.on(f0.box, 2.05, 'off');
  tl.go(f1.box, 2.1, {px: .3}); tl.on(f1.box, 2.2, 'cur'); tl.type(f1.v, F.partial, 2.3, .7);
  tl.go(form.btn, 3.2, {click: true});
  tl.on(f1.box, 3.5, 'bad'); tl.at(f1.er, 3.5);
  tl.go(f1.box, 4.4, {px: .8, click: true}); tl.on(f1.box, 4.6, 'off'); tl.on(f1.er, 4.6, 'gone');
  tl.type(rest, F.phone.slice(F.partial.length), 4.7, .55);
  wfPress(tl, form.btn, 5.5); tl.on(form.btn, 5.8, 'busy'); swapText(tl, form.btn, F.btn, 5.8, F.busy);
  tl.at(done, 6.5);
  return wfOut(win, sc, tl, 7.3);
}

/* ---------- the same page on a phone: the call and consult buttons stay at the bottom, the form opens with a number keypad ---------- */
export function lqPhone(sc, tl) {
  const F = L.form;
  const v1 = h('div', 'lq-v', [h('small', 'wf-k', L.kicker), h('h3', 0, L.h1), h('p', 0, L.sub), h('div', 'lq-pa', [jar(34)]),
    L.benefits.map(([i, t, s]) => h('div', 'lq-pb', [h('i', 0, [wfIc(i)]), h('span', 0, [h('b', 0, t), s])])), h('small', 'lq-fine', L.fine)]);
  const form = wfForm({title: F.title, fields: [{label: 'Họ và tên'}, {label: 'Số điện thoại'}], btn: F.btn});
  const v2 = tl.at(h('div', 'lq-v lq-v2', [h('div', 'lq-bk', [wfIc('back'), 'Quay lại']), form]), 4.5);
  const ph = wfPhone([v1, v2], {url: L.page, bar: [['phone', 'Gọi ngay'], ['', L.form.btn, true]]});
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '+', '0', '⌫'];
  const kp = tl.at(h('div', 'lq-kp', keys.map(k => h('i', 0, k))), 6);
  ph.querySelector('.pf-ps').appendChild(kp);
  const [fn, fp] = form.fields, bar = ph.bar.children[1];
  wfPick(tl, v1.querySelector('h3'), 1.3, 2.6);
  ph.pg.append(wfTip('Hai nút luôn nằm dưới ngón tay', tl, 2.8, 'left:16px;bottom:6px'));
  wfPress(tl, bar, 4.2);
  tl.go(fn.box, 4.8, {px: .3, click: true}); tl.on(fn.box, 4.9, 'cur'); tl.type(fn.v, F.name, 5, .8); tl.on(fn.box, 5.95, 'off');
  tl.go(fp.box, 6, {px: .4, click: true}); tl.on(fp.box, 6.1, 'cur'); tl.type(fp.v, F.phone, 6.2, .9);
  return wrap([ph, callout(sc.callout, tl, sc.callAt ?? 6.9, CALL)]);
}

/* ---------- the thank-you page: its own address, what happens next, a number for the urgent ---------- */
export function lqThanks(sc, tl) {
  const T = L.thanks;
  const steps = T.steps.map(([t, s], i) => h('div', 'lq-ts', [h('i', 0, String(i + 1)), h('span', 0, [h('b', 0, t), s])]));
  const call = h('div', 'lq-tc', [wfIc('phone'), T.call]);
  const body = h('div', 'lq-thx', [h('i', 'lq-ok', [wfIc('ok')]), h('h3', 0, T.h), h('p', 0, T.p), h('b', 'lq-nx', 'Điều gì xảy ra tiếp theo'), h('div', 'lq-tsl', steps), call]);
  const win = wfWin(L.thanksUrl, body, {nav: [], cta: null, call: PHONE, tab: 'Cảm ơn - Nhà Thơm (mẫu)'});
  tl.go(win.querySelector('.pf-addr'), 1, {px: .8}); win.bd.append(wfTip('Trang cảm ơn có địa chỉ riêng: /cam-on', tl, 1.6, 'left:24px;top:8px'));
  steps.forEach((s, i) => { const t = 2.8 + i * 1.2; tl.at(s, t - .5); wfPick(tl, s, t, t + 1); });
  wfPick(tl, call, 6.2, 0);
  return wfOut(win, sc, tl, 7);
}

/* ---------- Tag Assistant: the page is open in preview; the last message is the lead and one tag runs ---------- */
export function lqGtm(sc, tl) {
  const fired = dwTaTag(L.tags.fired[0][0], L.tags.fired[0][1], 'Thành công', 'g'), idle = L.tags.idle.map(([a, b]) => dwTaTag(a, b, 'Chưa kích hoạt'));
  const hint = h('div', 'lq-hint', 'Chọn một thông báo ở bên trái để xem thẻ đã chạy.');
  const nt = tl.at(dwNote('Mỗi thẻ có điều kiện riêng, nên không phải thẻ nào cũng chạy ở mọi sự kiện.', 'b'), 5.9);
  const body = [hint, tl.at(dwTaSec('Thẻ đã kích hoạt', 1), 2.4), tl.at(fired, 2.6), tl.at(dwTaSec('Thẻ chưa kích hoạt', idle.length), 3.2), idle.map((x, i) => tl.at(x, 3.4 + i * .2)), nt];
  const pane = dwTaPane({msgs: L.events, body});
  pane.msgs.forEach((m, i) => tl.at(m, .3 + i * .25));
  tl.go(pane.msgs[4], 1.2, {px: .3, click: true}); tl.on(pane.msgs[4], 1.3, 'cur');
  tl.go(pane.msgs[5], 1.9, {px: .3, click: true}); tl.on(pane.msgs[5], 2, 'cur'); tl.on(pane.msgs[4], 2, 'off'); tl.on(hint, 2.1, 'off');
  wfPick(tl, fired, 4.2, 5); wfPick(tl, idle[1], 5.2, 0);
  return wrap([dwTa({id: GTM, state: 'Đã kết nối', url: 'tagassistant.google.com/#/?source=TAG_MANAGER&id=' + GTM, body: pane}), callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the list of new customers: each one arrives with the source and the person in charge ---------- */
const TONE = {'Mới': 'b', 'Đã gọi': 'g', 'Đã gợi ý': 'g', 'Hẹn gọi lại': 'o', 'Không gọi được': 'r'};
export function lqCrm(sc, tl) {
  const t = dwTable([{t: 'Ngày', w: '50px'}, {t: 'Khách'}, {t: 'Nguồn', w: '96px'}, {t: 'Phụ trách', w: '78px'}, {t: 'Trạng thái', w: '104px'}], L.crm.map(([d, n, s, w, st]) => [d, n, mono(s), w, dwTag(st, TONE[st])]), tl, {t0: .5, step: .25});
  const N = L.notice, mail = tl.at(dwCard('Thư báo gửi tới nhóm tư vấn (mẫu)', h('div', 'lq-ml', [h('b', 0, N.subject), h('small', 0, 'Từ: ' + N.from), N.rows.map(([k, v]) => h('span', 0, [h('em', 0, k), v]))])), 5.4);
  const win = wfApp({url: 'khach.nhathom.example/danh-sach', brand: 'Khách hàng', prop: 'Nhà Thơm (mẫu)', active: 'Khách mới', nav: [['people', 'Khách mới'], ['chat', 'Tin nhắn'], ['list', 'Đơn hàng'], ['chart', 'Báo cáo'], ['gear', 'Cài đặt']],
    title: 'Khách mới từ form', sub: 'Tuần 29/09 – 05/10', tools: dwBtn('Xuất danh sách'), body: [dwChips(['Nguồn: tất cả', 'Chiến dịch: qua-tan-gia']), dwCard('', t, {cls: 'lq-flat'}), mail]});
  wfPick(tl, t.rows[0], 2.3, 3.4, 'cur'); wfPick(tl, t.cell(0, 2), 3.5, 4.5); wfPick(tl, t.rows[4], 4.7, 0, 'warn');
  return wfOut(win, sc, tl, 7);
}

/* ---------- the funnel of the campaign: from the visit to the order, each step with how it is counted ---------- */
export function lqFunnel(sc, tl) {
  const C = L.counts, st = dwStats([{l: 'Vào trang', v: dot3(C.visit), s: 'Phiên của chiến dịch'}, {l: 'Gửi thành công', v: String(C.lead), s: pc1(C.lead, C.visit) + ' số vào trang'}, {l: 'Ra đơn', v: String(C.order), s: pc1(C.order, C.lead) + ' số khách để lại số'}], tl, .4, .3);
  const t = dwTable([{t: 'Bước'}, {t: 'Số lượng', r: 1, w: '52px'}, {t: 'So với bước trước', r: 1, w: '92px'}, {t: 'Đo bằng', w: '192px'}], L.funnel.map(([a, n, r, how]) => [a, n, r, how]), tl, {t0: 1.6, step: .25});
  const nt = tl.at(dwNote('Bấm gửi 188 nhưng gửi thành công 126: mở form xem khách vướng ở đâu.', 'o'), 5.6), nt2 = tl.at(dwNote('Số đơn lấy từ cửa hàng, không lấy từ form.', 'b'), 6.6);
  wfPick(tl, t.rows[1], 3, 3.8); wfPick(tl, t.rows[3], 4, 4.9, 'warn'); wfPick(tl, t.rows[5], 5, 0);
  const win = dwWin('ga', {open: 'Khám phá', active: 'Khám phá', title: 'Phễu của chiến dịch qua-tan-gia', sub: DA_SAMPLE.week, body: [st, dwCard('Các bước từ vào trang tới ra đơn', t, {cls: 'lq-flat'}), nt, nt2]});
  return wfOut(win, sc, tl, 7.6);
}

/* ---------- the test of two headlines: both versions, the day it stands at, and why it is not read yet ---------- */
export function lqTest(sc, tl) {
  const A = L.ab, ver = (k, v, i) => {
    const n = h('div', 'lq-vr', [h('div', 'lq-vh', [h('b', 0, 'Phiên bản ' + k), dwTag('Chưa kết luận', 'o')]), h('p', 0, v.t),
      h('div', 'lq-vs', [h('span', 0, [h('em', 0, 'Phiên'), dot3(v.s)]), h('span', 0, [h('em', 0, 'Để lại số'), String(v.l)]), h('span', 0, [h('em', 0, 'Tỷ lệ'), pc1(v.l, v.s)])])]);
    return tl.at(n, .4 + i * .4);
  };
  const a = ver('A', A.a, 0), b = ver('B', A.b, 1);
  const prog = tl.at(h('div', 'lq-pg', [h('span', 0, 'Ngày ' + A.day + ' / ' + A.days), h('i', 0, [h('u', 0, null, {style: `--w:${Math.round(A.day / A.days * 100)}%`})]), h('em', 0, 'Chưa đến hạn đọc')]), 1.4);
  const t = dwTable([{t: 'Mốc', w: '62px'}, {t: 'A: số / phiên', r: 1, w: '92px'}, {t: 'B: số / phiên', r: 1, w: '92px'}, {t: 'Cách đọc'}], L.read.map(([d, al, as, bl, bs, how]) => [d, al + ' / ' + dot3(as), bl + ' / ' + dot3(bs), how]), tl, {t0: 2.2, step: .3});
  const nt = tl.at(dwNote('Chờ đủ ' + A.days + ' ngày rồi mới đọc, và mỗi lần chỉ đổi một thứ.', 'b'), 5.8);
  const win = wfApp({url: 'thu-nghiem.nhathom.example/qua-tan-gia', brand: 'Thử nghiệm', prop: 'Nhà Thơm (mẫu)', active: 'Thử nghiệm', nav: [['dash', 'Thử nghiệm'], ['list', 'Trang đích'], ['gear', 'Cài đặt']],
    title: A.name, sub: 'Đang chạy', body: [h('div', 'lq-vv', [a, b]), prog, dwCard('Số liệu theo ngày', t, {cls: 'lq-flat'}), nt]});
  wfPick(tl, a, 3, 3.8); wfPick(tl, b, 3.9, 4.8); wfPick(tl, prog, 5, 0);
  return wfOut(win, sc, tl, 7.5);
}

export const mocks = {lqSit, lqMatch, lqWire, lqHero, lqProof, lqForm, lqPhone, lqThanks, lqGtm, lqCrm, lqFunnel, lqTest};
