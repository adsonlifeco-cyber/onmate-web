// Film kit "wcv": the screens of the Website Doanh nghiệp video: the old home page that does not say what the firm does, the sheet that lists the pages with the question each one answers, the tree
// of the pages, the new home page, the menu with its drop-down, a service page, the same page on a phone, a project with the quote of the customer, the page that shows the firm is real, the
// contact page with a short form, the report of the pages in Analytics and the editor in which the staff change a text and look at the old versions. Sample data from WEB_SAMPLE.corp of
// film-universe.js ("Nhà Thơm" is a made-up firm that sells candles and scents to businesses; names, numbers, addresses and phones are placeholders; the figures are illustrations, the real
// screens may differ). Prefix wc-.
import {h, callout, jar} from '../film-kit.js';
import {wrap} from './core.js';
import {gwalk} from './gdocs.js';
import {wfWin, wfPhone, wfHero, wfSec, wfCards, wfTiles, wfSteps, wfForm, wfApp, wfIc, wfOut, wfPick, wfPress, wfTip, wfToast, wfComment} from './wsite.js';
import {dwWin, dwStats, dwTable, dwNote, dwBtn, dwCard, mono} from './dwin.js';
import {WEB_SAMPLE, DA_SAMPLE, dot3} from '../film-universe.js';

export const deps = ['wsite', 'dwin', 'gdocs', 'atoms'];

const C = WEB_SAMPLE.corp, CALL = {right: '24px', bottom: '22px'}, PCALL = {right: '24px', bottom: '96px'};
const crumb = list => h('div', 'wc-cr', list.map((t, i) => [i ? wfIc('right') : null, h('span', i === list.length - 1 ? 'on' : '', t)]));
const bullets = list => h('ul', 'wc-li', list.map(t => h('li', 0, [wfIc('check'), t])));
const quote = q => `“${q}”`;

/* ---------- the situation: a visitor opens the old home page and cannot tell what the firm does, whether it is real or how to reach it ---------- */
export function wcSit(sc, tl) {
  const O = C.old;
  const slide = h('div', 'wc-slide', [h('div', 0, [h('small', 0, 'Xin chào'), h('b', 0, O.slide), h('span', 0, O.sub)]), jar(18)]);
  const tiles = wfTiles([[34, 'Nến nắp gỗ'], [18, 'Nến oải hương'], [52, 'Tinh dầu'], [84, 'Khuếch tán']]);
  const news = h('div', 'wc-news', [h('b', 0, 'Tin tức'), O.news.map(([d, t]) => h('div', 0, [h('em', 0, d), t]))]);
  const nofoot = h('div', 'wc-nofoot', '© Nhà Thơm (mẫu)');
  const win = wfWin(C.url, [slide, tiles, news, nofoot], {nav: O.menu, cta: null});
  win.classList.add('wc-old');
  const items = [...win.head.querySelectorAll('.wf-nv span')];
  wfPick(tl, items[0], .9, 1.5); wfPick(tl, slide, 1.7, 3.2);
  win.bd.append(wfTip(quote(O.asks[0]), tl, 2.1, 'left:300px;top:50px'));
  wfPick(tl, news, 3.7, 5); win.bd.append(wfTip(quote(O.asks[1]), tl, 4, 'left:340px;top:250px'));
  wfPick(tl, nofoot, 5.3, 0); win.bd.append(wfTip(quote(O.asks[2]), tl, 5.6, 'left:250px;top:376px'));
  return wfOut(win, sc, tl, 6.4);
}

/* ---------- the sheet of the pages: each page is kept only if it answers one question of the visitor ---------- */
export function wcPages(sc, tl) {
  const P = C.pages.map(p => [p[0], p[1], p[2], p[4]]), st = (t, r, c, ref, fx, to) => ({t, r, c, ref, fx, to});
  const s = gwalk({name: 'nhathom-danh-sach-trang', tabs: ['Danh sách trang', 'Ghi chú'], head: ['Trang', 'Khách hỏi gì', 'Nội dung chính', 'Giữ?'],
    w: ['136px', '180px', 'minmax(0,1fr)', '110px'], r: [], rows: P, total: 9}, tl, [
    st(1.9, 0, 1, 'B2', P[0][1]),
    st(3.2, 3, 1, 'B5', P[3][1]),
    st(4.5, 3, 2, 'C5', P[3][2], C.legalAdd),
    st(5.9, 5, 3, 'D7', P[5][3], C.merge)]);
  const cm = wfComment('Hà', 'Trang nào không trả lời được câu hỏi thì gộp lại.', tl, 6.4);
  cm.style.cssText = 'left:150px;top:394px';
  s.page.appendChild(cm);
  return wfOut(s.win, sc, tl, 7.3);
}

/* ---------- the tree of the pages: four main entries, children by group, the policy pages only in the footer ---------- */
export function wcTree(sc, tl) {
  const T = C.tree;
  const root = h('div', 'wc-root', [h('b', 0, T.root[0]), h('em', 0, T.root[1])]);
  const cols = T.cols.map(([t, p, kids]) => h('div', 'wc-col', [h('div', 'wc-cb', [h('b', 0, t), h('em', 0, p)]), h('ul', 0, kids.map(k => h('li', 0, k)))]));
  const colsBox = h('div', 'wc-cols', cols);
  const foot = h('div', 'wc-tf', [h('span', 0, 'Chỉ ở chân trang'), T.foot.map(f => h('b', 0, f))]);
  const win = wfApp({url: 'bang.nhathom.example/so-do-trang', brand: 'Bảng sơ đồ', logo: 'S', prop: 'Nhà Thơm (mẫu)', nav: [['list', 'Sơ đồ trang'], ['chat', 'Góp ý'], ['gear', 'Cài đặt']], active: 'Sơ đồ trang',
    title: 'Sơ đồ trang của ' + C.url, sub: 'Bản nháp 2', tools: dwBtn('Chia sẻ'), body: h('div', 'wc-tree', [root, colsBox, foot])});
  tl.at(root, .4); tl.at(colsBox, .9); cols.forEach((c, i) => tl.at(c, 1 + i * .35)); tl.at(foot, 2.9);
  wfPick(tl, root, 3.3, 4.1); wfPick(tl, cols[0], 4.3, 5.1); wfPick(tl, cols[1], 5.2, 6); wfPick(tl, foot, 6.1, 0);
  win.bd.append(wfTip('Từ trang chủ, bốn mục chính', tl, 3.6, 'left:340px;top:50px'));
  return wfOut(win, sc, tl, 7);
}

/* ---------- the new home page: what the firm sells and to whom, one main button, three services, the customers ---------- */
export function wcHome(sc, tl) {
  const H = C.home;
  const hero = wfHero({k: H.k, h: H.h, p: H.p, btn: H.btn, btn2: H.btn2, hue: 34});
  const cards = wfCards(C.services), strip = h('div', 'wc-strip', [h('b', 0, H.strip), H.clients.map(n => h('span', 0, n))]);
  const win = wfWin(C.url, [hero, wfSec('Dịch vụ', 'Ba cách Nhà Thơm làm việc với doanh nghiệp'), cards, strip], {nav: C.nav, on: 'Trang chủ', cta: 'Nhận tư vấn'});
  wfPick(tl, hero.hd, 1.2, 2.7); wfPick(tl, hero.btn, 2.9, 4); wfPick(tl, cards, 4.2, 5.5); wfPick(tl, strip, 5.7, 0);
  win.bd.append(wfTip('Nói bán gì cho ai', tl, 1.6, 'right:24px;top:30px'), wfTip('Một việc cần làm', tl, 3.2, 'left:386px;top:176px'), wfTip('Mỗi thẻ mở một trang dịch vụ', tl, 4.6, 'right:24px;top:226px'), wfTip('Chỉ nêu khách đã đồng ý', tl, 6, 'right:24px;bottom:34px'));
  return wfOut(win, sc, tl, 6.8);
}

/* ---------- the menu: five entries, the drop-down of Dịch vụ with a line under each service, the menu on a phone ---------- */
export function wcMenu(sc, tl) {
  const rows = C.sub.map(([i, t, s]) => h('div', 'wc-dr', [h('i', 0, [wfIc(i)]), h('span', 0, [h('b', 0, t), s])]));
  const drop = tl.at(h('div', 'wc-drop', rows), 1.5);
  const ghost = h('div', 'wc-gh', [h('i', 'w8'), h('i', 'w5'), h('i', 'w6'), h('div', 0, [h('i'), h('i'), h('i')])]);
  const call = h('span', 'wf-bt wide', [wfIc('phone'), 'Gọi']);
  const pm = tl.at(h('div', 'wc-pm', [h('small', 'wf-k', 'Trên điện thoại'), C.phoneMenu.map(t => h('div', 'wc-pi', [t, wfIc('right')])), call]), 5);
  const win = wfWin(C.url, [ghost, drop, pm], {nav: C.nav, on: 'Dịch vụ', cta: 'Nhận tư vấn'});
  const items = [...win.head.querySelectorAll('.wf-nv span')];
  wfPick(tl, items[1], 1, 4.9);
  rows.forEach((r, i) => wfPick(tl, r, 2.2 + i * .9, 3 + i * .9));
  wfPick(tl, call, 5.7, 0);
  return wfOut(win, sc, tl, 6.6);
}

/* ---------- a service page: who uses it, what they get, four steps and a quote request ---------- */
export function wcService(sc, tl) {
  const S = C.service;
  const head = h('div', 'wc-sh', [h('h3', 0, S.h), h('p', 0, S.p)]);
  const g2 = h('div', 'wc-g2', [h('div', 'wc-bx', [h('small', 'wf-k', 'Ai thường dùng'), bullets(S.who)]), h('div', 'wc-bx', [h('small', 'wf-k', 'Bạn nhận được'), bullets(S.get)])]);
  const steps = h('div', 'wc-sp', [h('small', 'wf-k', 'Quy trình bốn bước'), h('div', 'wc-st', S.steps.map(([t, s], i) => h('div', 0, [h('i', 0, String(i + 1)), h('b', 0, t), h('span', 0, s)])))]);
  const btn = h('span', 'wf-bt', S.btn), band = h('div', 'wc-qb', [h('span', 0, [h('b', 0, S.ask[0]), S.ask[1]]), btn]);
  const win = wfWin(S.path, [h('div', 'wc-pg', [crumb(S.crumb), head, g2, steps, band])], {nav: C.nav, on: 'Dịch vụ', cta: S.btn});
  wfPick(tl, head, 1.2, 2.4); wfPick(tl, g2.children[0], 2.6, 3.8); wfPick(tl, g2.children[1], 3.9, 5); wfPick(tl, steps, 5.2, 6.2); wfPress(tl, btn, 6.4);
  win.bd.append(wfTip('Khách biết mình có hợp không', tl, 2.9, 'right:24px;top:44px'), wfTip('Bốn bước, không có bất ngờ', tl, 5.5, 'right:24px;top:192px'));
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- the same service page on a phone: a short menu, two buttons that stay at the bottom ---------- */
export function wcPhone(sc, tl) {
  const S = C.service;
  const v1 = h('div', 'wc-pv', [crumb(S.crumb.slice(1)), h('h3', 0, S.h), h('p', 0, 'Hộp nến khắc tên công ty, giao theo lô.'), h('div', 'wc-pc', S.chips.map(t => h('span', 0, t))),
    h('small', 'wf-k', 'Quy trình bốn bước'), wfSteps(S.steps.slice(0, 3))]);
  const close = h('span', 'wc-cl', [wfIc('close')]);
  const menu = tl.at(h('div', 'wc-pmn', [h('div', 'wc-pmh', [h('b', 0, 'Menu'), close]), C.phoneMenu.map(t => h('div', 'wc-pmi', [t, wfIc('right')])), h('span', 'wf-bt wide', [wfIc('phone'), 'Gọi'])]), 4.4);
  const ph = wfPhone([v1, menu], {url: S.path, bar: [['phone', 'Gọi'], ['', S.btn, true]]});
  const bar = ph.bar.children[1], top = ph.querySelector('.wf-pt'), tip = wfTip('Hai nút luôn nằm dưới ngón tay', tl, 2.8, 'left:16px;bottom:6px');
  tip.classList.add('wc-x'); tl.on(tip, 3.9, 'gone');
  ph.pg.append(tip);
  wfPick(tl, v1.querySelector('h3'), 1.1, 2.4); wfPick(tl, v1.querySelector('.wc-pc'), 2.5, 3.5);
  tl.go(top, 3.8, {px: .95, click: true});
  wfPick(tl, menu.children[2], 5.1, 5.9); tl.go(close, 6.1, {click: true}); tl.on(menu, 6.3, 'gone');
  wfPress(tl, bar, 6.8);
  return wrap([ph, callout(sc.callout, tl, sc.callAt ?? 7.2, PCALL)]);
}

/* ---------- a project: who the customer is, what was done, photos from the workshop and a quote the customer agreed to publish ---------- */
export function wcProject(sc, tl) {
  const P = C.project;
  const meta = h('dl', 'wc-meta', P.meta.map(([k, v]) => h('div', 0, [h('dt', 0, k), h('dd', 0, v)])));
  const did = h('div', 'wc-bx', [h('small', 'wf-k', 'Việc đã làm'), bullets(P.did)]);
  const gal = h('div', 'wc-bx', [h('small', 'wf-k', 'Ảnh chụp tại xưởng (mẫu)'), h('div', 'wc-gal', [34, 18, 52].map(x => jar(x)))]);
  const q = h('div', 'wc-q', [h('p', 0, quote(P.quote)), h('small', 0, [wfIc('check'), P.who])]);
  const win = wfWin(P.path, [h('div', 'wc-pg', [crumb(P.crumb), h('div', 'wc-sh', [h('h3', 0, P.h)]), meta, h('div', 'wc-g2', [did, gal]), q])], {nav: C.nav, on: 'Dự án', cta: 'Nhận tư vấn'});
  wfPick(tl, meta.children[0], 1.1, 2.1); wfPick(tl, did, 2.4, 3.6); wfPick(tl, gal, 3.8, 5); wfPick(tl, q, 5.3, 0);
  win.bd.append(wfTip('Khách là ai, làm gì, bao nhiêu', tl, 1.5, 'right:24px;top:10px'), wfTip('Đã hỏi ý khách trước khi đăng', tl, 5.7, 'right:24px;top:312px'));
  return wfOut(win, sc, tl, 7.1);
}

/* ---------- the page that shows the firm is real: the story, the facts, the people and the legal name with the tax code ---------- */
export function wcAbout(sc, tl) {
  const A = C.about;
  const intro = h('div', 'wc-ab', [h('div', 0, [h('h3', 0, A.h), h('p', 0, A.p)]), h('div', 'wc-abj', [34, 18, 52].map(x => jar(x)))]);
  const facts = h('ul', 'wc-fa', A.facts.map(([v, l]) => h('li', 0, [h('b', 0, v), h('span', 0, l)])));
  const team = h('ul', 'wc-tm', A.team.map(([i, n, r]) => h('li', 0, [h('i', 0, i), h('span', 0, [h('b', 0, n), r])])));
  const legal = h('div', 'wc-lg', [wfIc('shield'), h('span', 0, [h('b', 0, A.legal[0]), A.legal[1]])]);
  const win = wfWin(A.path, [h('div', 'wc-pg', [crumb(A.crumb), intro, facts, h('small', 'wf-k', 'Đội ngũ'), team, legal])], {nav: C.nav, on: 'Về chúng tôi', cta: 'Liên hệ'});
  wfPick(tl, intro.firstChild, 1.1, 2.3); wfPick(tl, facts, 2.5, 3.5); wfPick(tl, team.children[1], 3.7, 4.8); wfPick(tl, legal, 5.1, 0);
  win.bd.append(wfTip('Có người thật, có số liệu', tl, 3, 'right:24px;top:186px'), wfTip('Tên pháp lý, mã số thuế, địa chỉ', tl, 5.5, 'right:24px;top:346px'));
  return wfOut(win, sc, tl, 7);
}

/* ---------- the contact page: a short form next to every way people already use to reach the firm ---------- */
export function wcContact(sc, tl) {
  const K = C.contact;
  const form = wfForm({title: K.h, fields: [{label: 'Họ và tên', ph: 'Ví dụ: Nguyễn Văn A'}, {label: 'Số điện thoại', ph: '09xx xxx xxx'}, {label: 'Công ty', opt: true, ph: 'Tên công ty'}, {label: 'Bạn quan tâm', kind: 'sel', ph: 'Chọn dịch vụ'}],
    btn: 'Gửi yêu cầu', note: 'Thông tin chỉ dùng để liên hệ lại (mẫu).'});
  const [f0, f1, , f3] = form.fields;
  const info = K.info.map(([i, t, s]) => h('li', 0, [h('i', 0, [wfIc(i)]), h('span', 0, [h('b', 0, t), s])]));
  const map = h('div', 'wc-map', [h('i')]);
  const win = wfWin(K.path, h('div', 'wc-pg wc-ct', [crumb(K.crumb), h('div', 'wc-cg', [form, h('div', 'wc-ci', [h('b', 0, 'Thông tin liên hệ'), h('ul', 0, info), map])])]), {nav: C.nav, on: 'Liên hệ', cta: null});
  tl.go(f0.box, .8, {px: .3}); tl.on(f0.box, .9, 'cur'); tl.type(f0.v, K.name, 1, .8); tl.on(f0.box, 1.95, 'off');
  tl.go(f1.box, 2, {px: .3}); tl.on(f1.box, 2.1, 'cur'); tl.type(f1.v, K.phone, 2.2, .8); tl.on(f1.box, 3.15, 'off');
  tl.go(f3.box, 3.4, {px: .3, click: true}); tl.on(f3.box, 3.5, 'cur'); tl.type(f3.v, K.interest, 3.7, .7); tl.on(f3.box, 4.7, 'off');
  wfPress(tl, form.btn, 5);
  win.bd.append(wfToast(K.done, tl, 5.7));
  wfPick(tl, info[0], 6.3, 7); wfPick(tl, info[1], 7.1, 0);
  return wfOut(win, sc, tl, 7.4);
}

/* ---------- Analytics: which pages are read and which ones bring contact requests ---------- */
export function wcGa(sc, tl) {
  const G = C.ga;
  const st = dwStats([{l: 'Lượt xem', v: dot3(G.total), s: '28 ngày'}, {l: 'Người dùng hoạt động', v: dot3(G.users)}, {l: 'Tương tác TB', v: G.time}, {l: 'Sự kiện chính', v: String(G.key), s: 'generate_lead'}], tl, .4, .3);
  const t = dwTable([{t: 'Đường dẫn trang'}, {t: 'Lượt xem', r: 1, w: '72px'}, {t: 'Thời gian TB', r: 1, w: '88px'}, {t: 'Sự kiện chính', r: 1, w: '92px'}],
    G.rows.map(([p, v, tm, k]) => [mono(p), dot3(v), tm, String(k)]), tl, {t0: 1.5, step: .25});
  const n1 = tl.at(dwNote('Trang dịch vụ có nhiều sự kiện chính hơn trang chủ: khách vào đây đã rõ nhu cầu.', 'b'), 5.6);
  const n2 = tl.at(dwNote('Về chúng tôi có người đọc nhưng chỉ hai sự kiện chính: thêm nút liên hệ cuối trang rồi theo dõi lại.', 'o', 'warn'), 6.6);
  wfPick(tl, t.rows[1], 2.9, 3.8); wfPick(tl, t.rows[3], 3.9, 4.8); wfPick(tl, t.rows[4], 4.9, 0, 'warn'); wfPick(tl, t.rows[5], 5.4, 0);
  const win = dwWin('ga', {open: 'Báo cáo', active: 'Mức độ tương tác', title: 'Trang và màn hình', sub: DA_SAMPLE.range, body: [st, dwCard('Đường dẫn trang', t, {cls: 'wc-flat'}), n1, n2]});
  return wfOut(win, sc, tl, 7.4);
}

/* ---------- the editor: the staff change a line of text and update the page, the layout is locked, the old versions can be restored ---------- */
export function wcEditor(sc, tl) {
  const E = C.editor, base = E.blocks[0][1], add = E.newTitle.slice(base.length);
  const typed = h('span', 'wf-v', ''), revN = h('b', 0, String(E.revs));
  tl.swap(revN, [{t: -1, text: String(E.revs)}, {t: 4.3, text: String(E.revs + 1)}]);
  const blocks = E.blocks.map(([k, t], i) => h('div', 'wc-eb', [h('em', 0, k), i ? h('span', 0, t) : h('span', 0, [base, typed])]));
  const lock = h('div', 'wc-lock', [wfIc('lock'), E.lock]), rev = h('div', 'wc-rev', [wfIc('repeat'), h('span', 0, ['Bản sửa: ', revN, ' · xem và khôi phục'])]), up = h('span', 'wf-bt wide', 'Cập nhật');
  const side = h('div', 'wc-es', [h('b', 0, 'Trang'), h('dl', 0, [h('div', 0, [h('dt', 0, 'Trạng thái'), h('dd', 0, E.status)]), h('div', 0, [h('dt', 0, 'Đường dẫn'), h('dd', 0, E.path)])]), lock, rev, up]);
  const pop = tl.at(h('div', 'wc-rp', [h('b', 0, 'Các bản sửa'), E.history.map(([d, w, n], i) => h('div', 'wc-rr', [h('span', 0, [h('b', 0, d + ' · ' + w), n]), h('em', 0, i ? 'Khôi phục' : 'Bản hiện tại')]))]), 6.1);
  const win = wfApp({url: E.url, brand: 'Bảng điều khiển', logo: 'W', prop: 'Nhà Thơm (mẫu)', nav: [['home', 'Bảng tin'], ['list', 'Trang'], ['image', 'Media'], ['people', 'Người dùng'], ['gear', 'Cài đặt']], active: 'Trang',
    title: 'Sửa trang', sub: C.service.crumb[2], body: h('div', 'wc-ed', [h('div', 'wc-cv', blocks), side, pop])});
  tl.go(blocks[0], 1, {px: .4, click: true}); tl.on(blocks[0], 1.1, 'cur'); tl.type(typed, add, 1.6, .9);
  wfPress(tl, up, 3.4); win.bd.append(wfToast('Đã cập nhật trang', tl, 4));
  wfPick(tl, lock, 4.6, 5.5, 'warn'); wfPick(tl, rev, 5.7, 0);
  wfPick(tl, pop.children[2], 6.7, 0);
  return wfOut(win, sc, tl, 7.4);
}

export const mocks = {wcSit, wcPages, wcTree, wcHome, wcMenu, wcService, wcPhone, wcProject, wcAbout, wcContact, wcGa, wcEditor};
