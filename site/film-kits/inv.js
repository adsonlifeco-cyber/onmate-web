// Film kit "inv": the screens of the system-integration video (one week of the made-up shop "Nhà Thơm (mẫu)", followed from the sheet where the numbers are checked by hand to the screen that watches the five
// connections): the weekly reconciliation, the form builder of the site and the form on the page, the request in DevTools, the mapping and the duplicate rule of the CRM, the Tag Manager tag and the GA4
// DebugView, the webhook page of a payment gateway and the order note it leaves, the log of the retries of one order and the monitoring screen. Sample data from WEB_SAMPLE.ig of film-universe.js (every figure
// is a placeholder, every key is hidden; the real tools may look different). Prefix wn-.
import {h, html, jar} from '../film-kit.js';
import {chrome} from './core.js';
import {wfApp, wfWin, wfForm, wfIc, wfOut, wfPick, wfPress, wfToast} from './wsite.js';
import {wpWin, wpNote, wpBox, wpTag, wpTable} from './wpadm.js';
import {WEB_SAMPLE} from '../film-universe.js';

export const deps = ['wsite', 'wpadm', 'atoms'];

const G = WEB_SAMPLE.ig, W = G.wk;

const fl = () => h('span', 'wn-fl');
// an app window of the group, with its own accent (k-sit green, k-crm blue, k-pay violet, k-mon teal)
const app = (o, k) => { const w = wfApp(o); w.page.classList.add('wn-ap', k); return w; };
const win = (url, body, title) => chrome(url, body, 'wn-win', title);
// text that grows letter by letter: parts = [[text, start, step]], each part goes on from the one before
const typed = (tl, n, parts) => { let s = ''; const list = [{t: -1, text: ''}]; for (const [add, t0, st = .09] of parts) [...add].forEach((c, i) => { s += c; list.push({t: t0 + i * st, text: s}); }); tl.swap(n, list); };
// a number that counts up to v
const count = (tl, n, v, t) => tl.swap(n, [{t: -1, text: '0'}, ...[.55, .8, .92, .98, 1].map((f, i) => ({t: t + (i + 1) * .14, text: String(Math.round(v * f))}))]);
const kp = (label, v, t, tl, tone = '') => { const b = h('b', 0, '0'); count(tl, b, v, t); return tl.at(h('div', 'wn-kp ' + tone, [h('small', 0, label), b]), t - .1); };
const pl = (text, tone = '') => h('span', 'wn-pl ' + tone, text);
const tabs = (list, on = 0, extra) => h('div', 'wn-tabs', [...list.map((t, i) => h('span', i === on ? 'on' : '', t)), fl(), extra || null]);
// a dark block of code; lines = array of strings, the result has .ls (the line nodes)
const code = (lines, cls = '') => { const ls = lines.map(l => h('div', 'wn-cl', l || ' ')); const n = h('div', 'wn-cb ' + cls, ls); n.ls = ls; return n; };

/* ---------- the situation: the sheet where the five connections are checked by hand every Monday ---------- */
export function wnSit(sc, tl) {
  const S = G.sit;
  const head = h('div', 'wn-rr hd', ['Kết nối', 'Bên gửi', 'Bên nhận', 'Kết quả'].map((x, i) => h('span', i === 1 || i === 2 ? 'n' : '', x)));
  const rows = S.rows.map(([n, a, b, note, tone], i) => tl.at(h('div', 'wn-rr' + (tone === 'warn' ? ' warn' : ''), [h('span', 'nm', [h('b', 0, n), h('small', 0, note)]), h('span', 'n', String(a)), h('span', 'n' + (a !== b ? ' bad' : ''), String(b)), pl(a === b ? 'Khớp' : 'Lệch ' + (a - b), tone === 'warn' ? 'warn' : 'ok')]), .6 + i * .45));
  const note = tl.at(h('p', 'wn-sn', [wfIc('info'), S.note]), 3.4);
  const w = app({url: S.url, brand: S.brand, logo: S.logo, prop: S.prop, nav: S.nav, active: S.active, title: S.h, sub: S.sub, tools: h('span', 'wn-bt', 'Tuần trước'), body: [h('div', 'wn-rec', [head, rows]), note]}, 'k-sit');
  wfPick(tl, rows[S.pick[0]], 2.7, 3.7); wfPick(tl, rows[S.pick[1]], 4.2, 0);
  return wfOut(w, sc, tl, 6.4);
}

/* ---------- the form builder of the site: every field with its type and rule ---------- */
export function wnForm(sc, tl) {
  const F = G.form;
  const tb = wpTable([{h: 'Trường', w: '1.1fr'}, {h: 'Loại', w: '1fr'}, {h: 'Bắt buộc', w: '.7fr'}, {h: 'Quy tắc', w: '1.7fr'}], F.rows.map(([l, t, r, rule]) => [h('b', 0, l), t, wpTag(r, r === 'Có' ? 'b' : r === 'Tự điền' ? 'g' : ''), rule]), tl, {t0: .5, step: .3});
  const note = tl.at(wpNote(F.note, 'info', 'shield'), 4.6);
  const w = wpWin({url: F.url, active: 'Plugin', title: F.h, add: 'Thêm trường', body: [h('div', 'wn-vr', [h('div', 'wp-sub', F.tabs.map((t, i) => h('span', 'wp-su' + (i === 0 ? ' on' : ''), t))), h('small', 0, F.sub)]), tb, note]});
  wfPick(tl, tb.trs[F.pick[0]], 2.8, 3.8); wfPick(tl, tb.trs[F.pick[1]], 4.0, 0);
  return wfOut(w, sc, tl, 7.2);
}

/* ---------- the same form on the page: a wrong phone number first, then the thank-you ---------- */
export function wnSite(sc, tl) {
  const S = G.site;
  const f = wfForm({title: S.h, fields: [{label: 'Họ và tên'}, {label: 'Số điện thoại', err: S.err}, {label: 'Bạn cần gì?', kind: 'sel'}], btn: S.btn});
  const [nm, ph, nd] = f.fields;
  const ck = h('i', 'wn-ck'), cons = h('div', 'wn-cons', [ck, h('span', 0, S.consent)]);
  f.insertBefore(cons, f.btn);
  typed(tl, nm.v, [[S.name, .7, .07]]);
  typed(tl, ph.v, [[S.phone[0], 1.9, .09], [S.phone[1].slice(S.phone[0].length), 4.1, .08]]);
  tl.swap(nd.v, [{t: -1, text: ''}, {t: 5.1, text: S.need}]);
  const D = S.done, done = tl.at(h('div', 'wn-dn', [h('i', 'wn-ok', wfIc('ok')), h('b', 0, D.h), h('p', 0, D.t), h('div', 'wn-sm', [h('span', 0, S.name), h('span', 0, S.phone[1] + ' (số mẫu)'), h('span', 0, S.need)]), h('small', 0, 'Mã yêu cầu: ' + D.code)]), 6.7);
  const left = h('div', 'wn-sl', [h('small', 'wf-k', 'QUÀ TÂN GIA'), h('h3', 0, 'Quà cho căn nhà mới'), h('p', 0, 'Nến thơm, hộp quà và thiệp viết tay. Nhà Thơm gọi lại để tư vấn trong giờ làm việc.'), h('div', 'wf-hp', [jar(34)])]);
  const w = wfWin(S.url, h('div', 'wn-sp', [left, h('div', 'wn-card', [f, done])]), {on: 'Quà tặng', cta: 'Nhận tư vấn'});
  wfPick(tl, nm.box, .4, 1.7); wfPick(tl, ph.box, 1.7, 2.9);
  tl.go(f.btn, 3.0, {click: true});
  tl.at(ph.er, 3.4); tl.on(ph.box, 3.4, 'bad');
  tl.go(ph.box, 3.8, {px: .3}); tl.on(ph.box, 3.85, 'fc'); tl.on(ph.box, 4.8, 'fo'); tl.on(ph.er, 4.5, 'gone'); tl.on(ph.box, 4.5, 'fixed');
  wfPick(tl, nd.box, 4.9, 5.7);
  tl.go(ck, 5.8, {click: true}); tl.on(ck, 6.0, 'on');
  wfPress(tl, f.btn, 6.3);
  return wfOut(w, sc, tl, 7.2);
}

/* ---------- DevTools, tab Network: what the browser sent when the form was submitted ---------- */
export function wnNet(sc, tl) {
  const N = G.net, DT = ['Phần tử', 'Bảng điều khiển', 'Nguồn', 'Mạng', 'Hiệu suất'], ST = ['Tiêu đề', 'Tải trọng', 'Xem trước', 'Phản hồi', 'Thời gian'];
  const reqs = N.reqs.map(([n, c], i) => tl.at(h('div', 'wn-rq', [h('span', 0, [wfIc('list'), n]), h('b', c[0] === '2' ? 'ok' : '', c)]), .4 + i * .35));
  const ls = N.payload.map((l, i) => h('div', 'wn-ln', [h('i', 0, String(i + 1)), html('<span>' + l.replace(/"([a-z_]+)":/, '<span class="k">"$1"</span>:') + '</span>')]));
  const kv = (k, v) => h('div', 'wn-gk', [h('small', 0, k), h('span', 0, v)]);
  const pane = tl.at(h('div', 'wn-pn', [h('div', 'wn-st', ST.map((x, i) => h('span', i === 1 ? 'on' : '', x))), h('div', 'wn-gn', [kv('URL yêu cầu', N.endpoint), kv('Phương thức', N.method), kv('Mã trạng thái', '● ' + N.status)]),
    h('div', 'wn-pt', 'Tải trọng yêu cầu · JSON'), h('div', 'wn-js', ls)]), 2.5);
  const note = tl.at(h('p', 'wn-nn2', [wfIc('shield'), N.note]), 5.7);
  const body = h('div', 'at wn-dv', [h('div', 'wn-dt2', [...DT.map(x => h('span', x === 'Mạng' ? 'on' : '', x)), fl(), wfIc('dots')]), h('div', 'wn-fb', ['Tất cả', 'Fetch/XHR', 'JS', 'CSS'].map((x, i) => h('span', i === 1 ? 'on' : '', x))),
    h('div', 'wn-mn', [h('div', 'wn-rl', [h('div', 'wn-rq hd', [h('span', 0, 'Tên'), h('b', 0, 'Mã')]), reqs, note]), pane]), h('div', 'wn-ft', `${N.reqs.length} yêu cầu · yêu cầu lead hoàn tất sau ${N.ms} ms`)]);
  tl.go(reqs[N.sel], 1.9, {click: true}); tl.on(reqs[N.sel], 2.1, 'sel');
  tl.go(ls[N.pick[1]], 4.3, {px: .4}); tl.mark(ls[N.mark], 4.5);
  return wfOut(win(N.url, body, 'DevTools — qua-tan-gia'), sc, tl, 7.2);
}

/* ---------- the CRM: which field of the website goes to which field of the CRM ---------- */
export function wnMap(sc, tl) {
  const M = G.map, ok = M.rows.filter(r => r[1]).length;
  const head = h('div', 'wn-mr hd', ['Trên website', '', 'Trong CRM', 'Cách xử lý'].map(x => h('span', 0, x)));
  const rows = M.rows.map(([a, b, r], i) => tl.at(h('div', 'wn-mr' + (b ? '' : ' warn'), [h('code', 0, a), wfIc('right'), b ? h('b', 0, b) : pl('Chưa ghép', 'warn'), h('span', 'nt', r)]), .5 + i * .22));
  const btn = h('span', 'wn-bt p', M.btn);
  const w = app({url: M.url, brand: M.brand, logo: M.logo, prop: M.prop, nav: M.nav, active: M.active, title: M.h, sub: M.sub, tools: btn, body: [tabs(M.tabs, 0, h('small', 0, `Đã ghép ${ok}/${M.rows.length} dòng`)), h('div', 'wn-mt', [head, rows])]}, 'k-crm');
  wfPick(tl, rows[M.pick[0]], 3.0, 4.0); wfPick(tl, rows[M.pick[1]], 4.4, 5.4);
  wfPress(tl, btn, 6.0);
  w.bd.append(wfToast('Đã tạo 1 khách thử trong CRM (mẫu)', tl, 6.5));
  return wfOut(w, sc, tl, 7.2);
}

/* ---------- the CRM: the rule against duplicates and the six customers it merged this week ---------- */
export function wnDup(sc, tl) {
  const D = G.dup;
  const q = tl.at(h('div', 'wn-q', [wfIc('info'), h('b', 0, D.q)]), .4);
  const yes = tl.at(h('div', 'wn-br y', [h('b', 0, D.yes[0]), h('span', 0, D.yes[1])]), 1.1), no = tl.at(h('div', 'wn-br', [h('b', 0, D.no[0]), h('span', 0, D.no[1])]), 1.6);
  const kps = h('div', 'wn-kps', [kp('Form gửi vào', W.forms, 2.2, tl), kp('Tạo khách mới', W.fresh, 2.4, tl), kp('Gộp vào khách cũ', W.merged, 2.6, tl, 'warn')]);
  const head = h('div', 'wn-dr hd', ['Ngày', 'Khách', 'Đã có', 'Người phụ trách', 'Lần'].map(x => h('span', 0, x)));
  const rows = D.rows.map(([d, n, old, own, c], i) => tl.at(h('div', 'wn-dr', [h('span', 0, d), h('b', 0, n), h('span', 0, old), h('span', 0, own), pl(c, c === 'Lần 3' ? 'warn' : '')]), 3.2 + i * .28));
  const ow = tl.at(h('small', 'wn-ow', 'Người phụ trách hiện tại: ' + W.own.map(o => `${o[0]} ${o[1] + o[2]}`).join(' · ')), 5.2);
  const w = app({url: D.url, brand: G.map.brand, logo: G.map.logo, prop: G.map.prop, nav: G.map.nav, active: G.map.active, title: D.h, sub: D.sub, body: [h('div', 'wn-fw', [q, h('i', 'wn-ar', wfIc('right')), h('div', 'wn-bs', [yes, no])]), kps, h('div', 'wn-dt3', [head, rows]), ow]}, 'k-crm');
  wfPick(tl, rows[D.pick[0]], 5.4, 0);
  return wfOut(w, sc, tl, 6.8);
}

/* ---------- Tag Manager: the tag, its trigger and the line the page pushes ---------- */
export function wnGtm(sc, tl) {
  const T = G.gtm;
  const top = h('div', 'wn-gtop', [h('i', 'wn-gl'), h('b', 0, 'Tag Manager'), h('span', 'wn-chip', T.container), h('small', 0, T.sub), fl(), h('span', 'wn-bt', 'Xem trước'), h('span', 'wn-bt p', 'Gửi')]);
  const rail = h('div', 'wn-grail', ['Tổng quan', 'Thẻ', 'Trình kích hoạt', 'Biến', 'Thư mục'].map(x => h('span', x === 'Thẻ' ? 'on' : '', x)));
  const kv = (r, i, t0) => tl.at(h('div', 'wn-kv', [h('small', 0, r[0]), h('div', 0, r.slice(1).map(x => h('span', i === 3 ? 'pm' : '', x)))]), t0 + i * .3);
  const tag = T.tag.map((r, i) => kv(r, i, .5)), trg = T.trg.map((r, i) => kv(r, i, 1.2));
  const ls = T.push.map(l => h('div', 'wn-cl', l));
  const cd = tl.at(h('div', 'wn-cd', [h('small', 0, T.pushNote), h('div', 'wn-cb', ls)]), 2.3);
  const main = h('div', 'wn-gm', [h('h4', 0, T.h), h('div', 'wn-gcs', [h('div', 'wn-gc', [h('h5', 0, 'Cấu hình thẻ'), tag]), h('div', 'wn-gc', [h('h5', 0, 'Kích hoạt'), trg])]), cd]);
  const body = h('div', 'at wn-gt', [top, h('div', 'wn-gb', [rail, main])]);
  wfPick(tl, tag[T.pick[0]], 2.8, 3.8); wfPick(tl, trg[T.pick[1]], 4.0, 5.0);
  tl.go(ls[0], 5.3, {px: .5}); tl.mark(ls[0], 5.4);
  return wfOut(win('tagmanager.google.com/#/container/workspaces/12/tags/9', body, 'Tag Manager'), sc, tl, 7.2);
}

/* ---------- GA4 DebugView: the events of one test visit and the parameters of generate_lead ---------- */
export function wnGa(sc, tl) {
  const A = G.ga, n = A.ev.length;
  const top = h('div', 'wn-atop', [h('i', 'wn-al'), h('b', 0, 'Analytics'), h('span', 'wn-pu', A.prop), h('b', 'wn-pg', 'DebugView'), fl(), h('span', 'wn-dev', [wfIc('phone'), A.device])]);
  const evs = A.ev.map(([t, e], i) => tl.at(h('div', 'wn-ev' + (i === 0 ? ' hot' : ''), [h('small', 0, t), h('i', 'wn-ed'), h('b', 0, e)]), .5 + (n - 1 - i) * .45));
  const prs = A.params.map(([k, v], i) => tl.at(h('div', 'wn-pr', [h('small', 0, k), h('span', 0, v)]), 3.9 + i * .25));
  const pane = tl.at(h('div', 'wn-pp', [h('div', 'wn-ph', [h('b', 0, A.ev[0][1]), h('small', 0, A.ev[0][0])]), prs]), 3.7);
  const body = h('div', 'at wn-ga', [top, h('div', 'wn-gb', [h('div', 'wn-el', [h('div', 'wn-eh', 'Dòng sự kiện'), evs]), pane])]);
  tl.go(evs[A.pick[0]], 3.2, {click: true}); tl.on(evs[A.pick[0]], 3.45, 'sel');
  wfPick(tl, prs[A.pick[1]], 5.6, 6.6);
  return wfOut(win('analytics.google.com/analytics/web/#/debugview', body, 'DebugView'), sc, tl, 7.2);
}

/* ---------- the payment gateway: the address that receives its notices and the last deliveries ---------- */
export function wnHook(sc, tl) {
  const H = G.hook;
  const kv = (k, v, t) => tl.at(h('div', 'wn-hk', [h('small', 0, k), v]), t);
  const ep = h('div', 'wn-ep', [kv('Địa chỉ nhận', h('code', 0, H.endpoint), .4), kv('Sự kiện', h('div', 'wn-chips', H.events.map(e => h('span', 'wn-chip', e))), .8), kv('Khóa ký', h('code', 0, H.key), 1.2)]);
  const kps = h('div', 'wn-kps', H.stat.map(([l, v], i) => kp(l, v, 1.6 + i * .2, tl, i === 2 ? 'ok' : '')));
  const head = h('div', 'wn-dr hd hk', ['Thời gian', 'Sự kiện', 'Mã sự kiện', 'Phản hồi', 'Lần gửi'].map(x => h('span', 0, x)));
  const rows = H.rows.map(([t, e, id, c, k], i) => tl.at(h('div', 'wn-dr hk' + (i === 1 ? ' dup' : ''), [h('span', 0, t), h('span', 0, e), h('code', 0, id), pl(c, 'ok'), h('span', 0, i === 1 ? pl('Lần ' + k + ' · cùng mã', 'warn') : 'Lần ' + k)]), 2.6 + i * .35));
  const w = app({url: H.url, brand: H.brand, logo: H.logo, prop: H.prop, nav: [['dash', 'Tổng quan'], ['card', 'Giao dịch'], ['sync', 'Hoàn tiền'], ['code', 'Nhà phát triển'], ['gear', 'Cài đặt']], active: 'Nhà phát triển', title: H.h, sub: H.sub, body: [ep, kps, h('div', 'wn-dt3', [head, rows])]}, 'k-pay');
  wfPick(tl, rows[H.pick[0]], 4.4, 5.3); wfPick(tl, rows[H.pick[1]], 5.5, 0);
  return wfOut(w, sc, tl, 7.0);
}

/* ---------- the order in WordPress and the notes the site wrote when the two notices came ---------- */
export function wnOrder(sc, tl) {
  const O = G.order, T = [4.5, 3.3, 2.0, 1.0];
  const items = O.items.map(([n, v], i) => tl.at(h('div', 'wn-it', [h('span', 0, n), h('b', 0, v)]), .5 + i * .3));
  const tot = tl.at(h('div', 'wn-it tot', [h('span', 0, 'Tổng cộng'), h('b', 0, O.total)]), 1.5);
  const pay = tl.at(h('div', 'wn-pay', [wpTag('Đã thanh toán', 'g'), h('span', 0, O.pay)]), 1.9);
  const notes = O.notes.map(([t, x, k], i) => tl.at(h('div', 'wn-nn ' + k, [h('span', 0, x), h('small', 0, '05/10/2026 lúc ' + t)]), T[i]));
  const w = wpWin({url: O.url, active: 'Công cụ', title: O.h, body: [h('small', 'wn-sb', O.sub), h('div', 'wn-oc', [h('div', 'wn-ol', [wpBox('Sản phẩm', [items, tot]), wpBox('Thanh toán', pay)]), wpBox('Ghi chú đơn hàng', h('div', 'wn-ns', notes))])]});
  wfPick(tl, notes[O.pick[1]], 5.3, 6.1); wfPick(tl, notes[O.pick[0]], 6.2, 0);
  return wfOut(w, sc, tl, 7.2);
}

/* ---------- the log of one order sent to the sales software during the outage: six tries, one key ---------- */
export function wnTry(sc, tl) {
  const R = G.try;
  const tb = wpTable([{h: 'Giờ', w: '.8fr'}, {h: 'Lần thử', w: '1.5fr'}, {h: 'Trả lời', w: '.6fr'}, {h: 'Điều gì xảy ra', w: '1.5fr'}], R.at.map(([t, a, c, x]) => [t, a, wpTag(c, c === '201' ? 'g' : 'r'), x]), tl, {t0: .5, step: .4});
  const cb = code(R.req), kn = tl.at(h('p', 'wn-kn', [wfIc('shield'), R.note]), 5.4), cw = tl.at(h('div', 'wn-tc', [cb, kn]), 3.8);
  const w = wpWin({url: R.url, active: 'Công cụ', title: R.h, body: [h('small', 'wn-sb', R.sub), tb, cw]});
  wfPick(tl, tb.trs[R.pick[0]], 3.0, 3.7);
  tl.go(cb.ls[1], 4.5, {px: .6}); tl.mark(cb.ls[1], 4.7);
  wfPick(tl, tb.trs[R.pick[1]], 6.0, 0);
  return wfOut(w, sc, tl, 7.2);
}

/* ---------- the monitoring screen: five connections, seven days each ---------- */
export function wnLog(sc, tl) {
  const L = G.log, mx = 26;
  const kps = h('div', 'wn-kps', L.kpi.map(([l, v, tn], i) => kp(l, v, .4 + i * .2, tl, tn)));
  const head = h('div', 'wn-lr hd', ['Kết nối', 'Số lượng', 'Ghi chú', '29/09 → 05/10', 'Tình trạng'].map(x => h('span', 0, x)));
  const rows = L.rows.map(([nm, what, c, note, bars, tone, lab, hi], i) => {
    const bs = bars.map((v, k) => h('i', 'wn-b' + (k === hi ? ' hi' : ''), '', {style: `height:${Math.max(3, Math.round(v * mx / 100))}px`}));
    const tip = hi >= 0 ? tl.at(h('em', 'wn-bt2', `02/10 · ${note}`), 4.3) : null;
    const r = tl.at(h('div', 'wn-lr', [h('span', 'nm', [h('b', 0, nm), h('small', 0, what)]), h('b', 'n', String(c)), h('span', 'nt', note), h('span', 'bars', [bs, tip]), pl(lab, tone)]), 1.2 + i * .4);
    return r;
  });
  const w = app({url: L.url, brand: L.brand, logo: L.logo, prop: L.prop, nav: L.nav, active: L.active, title: L.h, sub: L.sub, body: [kps, h('div', 'wn-lt', [head, rows])]}, 'k-mon');
  wfPick(tl, rows[L.pick[0]], 3.6, 5.2); wfPick(tl, rows[L.pick[1]], 5.6, 0);
  return wfOut(w, sc, tl, 7.2);
}

export const mocks = {wnSit, wnForm, wnSite, wnNet, wnMap, wnDup, wnGtm, wnGa, wnHook, wnOrder, wnTry, wnLog};
