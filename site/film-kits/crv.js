// Film kit "crv": the screens of the CRO video (tuning the "Quà tặng doanh nghiệp" page of a made-up shop, one measured step at a time): the sheet of ideas, the funnel of the form and its split by device,
// DebugView on a phone, the click and scroll maps, the dashboard of behaviour signs and the recordings behind them, the hypothesis card and the ranking, the sample size and the set-up of the A/B test, its result
// and checks, the form analysed field by field, the cart that shows the delivery fee, the quality of the leads and the decision, and the weeks of leads with the rounds of work. Sample data from WEB_SAMPLE.cro of
// film-universe.js ("Nhà Thơm" is a made-up shop; every figure is a placeholder; the real tools may look different). Prefix wr-.
import {h, html, jar, nf, vnd} from '../film-kit.js';
import {chrome} from './core.js';
import {wfApp, wfIc, wfOut, wfPick, wfPress, wfToast} from './wsite.js';
import {dwWin, dwSite, dwTable, dwTag, dwStats, dwBar, dwBtn, dwNote, mono, dic} from './dwin.js';
import {WEB_SAMPLE} from '../film-universe.js';

export const deps = ['wsite', 'dwin', 'atoms'];

const C = WEB_SAMPLE.cro, T = C.tool, K = C.clr;

// the one icon the libraries do not have (a sheet of paper)
const X = {file: 'M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm-1 7V3.5L18.5 9H13z'};
const ic = k => X[k] ? html(`<svg class="at-i" viewBox="0 0 24 24" aria-hidden="true"><path d="${X[k]}"/></svg>`) : wfIc(k);
const stk = kids => h('div', 'wr-stk', kids);
const view = kids => h('div', 'wr-vw', kids);
const sh = (t, s) => h('div', 'wr-sh', [h('b', 0, t), s ? h('small', 0, s) : null]);
const lb = t => h('div', 'wr-lb', t);
const tabs = list => h('div', 'wr-tabs', list.map((x, i) => h('span', i ? '' : 'on', x)));
const mb = (w, tone = '') => h('span', 'wr-mb ' + tone, [h('i', 0, null, {style: `--w:${Math.max(w, 2).toFixed(1)}%`})]);
const pc = (a, b, d = 2) => (a / b * 100).toFixed(d).replace('.', ',');
// a tab is clicked: the cursor goes there, the first tab loses "on", the next one gets it, the first view goes away
const flip = (tl, t, tb, v1) => { tl.go(tb.children[1], t - .3, {px: .5, click: true}); tl.on(tb.children[0], t, 'un'); tl.on(tb.children[1], t, 'on'); tl.on(v1, t, 'gone'); };

// an app window without a menu on the left (the sheet)
function plain(o) {
  const top = h('div', 'wf-ap-top', [h('i', 'wf-ap-lg', o.logo), h('b', 0, o.brand), h('span', 'wf-fl'), h('i', 'wf-ap-av', 'N')]);
  const bd = h('div', 'wf-ap-bd', o.body);
  const page = h('div', 'at wf-app', [top, h('div', 'wf-ap-row', [bd])]);
  const win = chrome(o.url, page, 'wf-win', o.tab || o.brand);
  win.bd = bd; win.page = page;
  return win;
}
// the optimisation notebook and the behaviour tool, each with its own menu
const tool = (o, active) => wfApp({url: o.url, brand: T.brand, logo: T.logo, prop: T.prop, nav: T.nav, active, title: o.title, sub: o.sub, tools: o.tools, body: o.body, tab: o.tab});
const clr = (o, active) => wfApp({url: o.url, brand: K.brand, logo: K.logo, prop: K.prop, nav: K.nav, active, title: o.title, sub: o.sub, tools: o.tools, body: o.body, tab: o.tab});
// the nav item that is current can change during the scene
const swapNav = (win, tl, from, to, t, h4, sub) => {
  win.nav.classList.add('wr-nv');
  const nav = [...win.nav.children];
  tl.on(nav[from], t, 'un'); tl.on(nav[to], t, 'cur');
  tl.swap(win.bd.querySelector('.wf-ap-hd h4'), [{t: -1, text: h4[0]}, {t, text: h4[1]}]);
  tl.swap(win.bd.querySelector('.wf-ap-hd small'), [{t: -1, text: sub[0]}, {t, text: sub[1]}]);
  return nav;
};
// a little phone for the maps and the before/after screens
const phone = (kids, cls = '') => h('div', 'wr-ph ' + cls, [h('i', 'wr-nt'), h('div', 'wr-pb', kids)]);
const ln = (w, cls = '') => h('i', `wr-ln w${w} ${cls}`);

/* ---------- the situation: a sheet of ideas to raise the number of forms sent, and three questions it cannot answer ---------- */
export function wrSit(sc, tl) {
  const S = C.sit;
  const top = h('div', 'wr-dh', [h('i', 'wr-df', [ic('file')]), h('div', 0, [h('b', 0, S.h), h('small', 0, S.meta)]), h('span', 'wf-fl'), h('i', 'wr-av', 'N')]);
  const fx = h('div', 'wr-fx', [h('em', 0, 'fx'), h('span', 0, `${nf(S.visits)} lượt vào · ${nf(S.leads)} lượt gửi form · ${pc(S.leads, S.visits)}%`)]);
  const row = (cells, cls) => h('div', 'wr-gr ' + cls, cells.map((c, j) => h('span', j ? '' : 'rn', c)));
  const rows = S.rows.map((r, i) => row([String(i + 2), ...r], ''));
  const grid = h('div', 'wr-sg', [row(['', 'A', 'B', 'C'], 'lt'), row(['1', 'Ý tưởng', 'Người đề xuất', 'Lý do'], 'hd'), rows, row([String(S.rows.length + 2), `+ ${S.total - S.rows.length} ý tưởng khác`, '', ''], 'mr')]);
  const asks = S.asks.map((q, i) => tl.at(h('div', 'wr-cq', [h('i', 0, '?'), h('span', 0, q)]), 2.2 + i * 1.5));
  const win = plain({url: S.url, brand: 'Bảng tính', logo: 'B', tab: S.h, body: [top, fx, h('div', 'wr-dg', [grid, h('div', 'wr-cc', asks)])]});
  S.pick.forEach((li, i) => wfPick(tl, rows[li], 1.2 + i * 1.7, 2.7 + i * 1.7));
  return wfOut(win, sc, tl, 6.4);
}

/* ---------- 1. the funnel of the form (24.000 → 5.520 → 3.280 → 1.208), then the same steps split by phone and computer ---------- */
export function wrFun(sc, tl) {
  const F = C.fun, S = F.steps, DV = F.dev, top = S[0][2];
  const seg = h('span', 0, F.chip[0]), chip = h('span', 'wr-cp', [seg, dic('down')]);
  tl.swap(seg, [{t: -1, text: F.chip[0]}, {t: 4.6, text: F.chip[1]}]);
  const bar = dwBar([chip, h('span', 'wf-fl'), h('small', 0, 'Phễu mở · bốn bước')]);
  const rows = [], steps = [];
  S.forEach(([name, ev, n], i) => {
    const prev = i ? S[i - 1][2] : 0;
    if (i) rows.push(tl.at(h('div', 'wr-dr', [h('i', 'wr-ard'), h('span', 0, `${pc(n, prev, 1)}% đi tiếp`), h('em', 0, `−${pc(prev - n, prev, 1)}% bỏ trang`)]), .2 + i * .6));
    const r = tl.at(h('div', 'wr-fr', [h('i', 'wr-fn', String(i + 1)), h('div', 'wr-fm', [h('b', 0, name), mono(ev)]), h('span', 'wr-ft', [h('u', 0, null, {style: `--w:${Math.max(n / top * 100, 3).toFixed(1)}%`})]), h('b', 'wr-fv', nf(n))]), .4 + i * .6);
    rows.push(r); steps.push(r);
  });
  const whole = tl.at(h('div', 'wr-wh', ['Cả phễu: ', h('b', 0, pc(S[3][2], top) + '%'), ' số lượt vào trang gửi được form']), 2.5);
  const v1 = view([sh('Phễu gửi form báo giá', 'Số người dùng ở mỗi bước'), rows, whole]);
  const st = dwStats([{l: 'Điện thoại: gửi / vào trang', v: pc(DV[3][1], DV[0][1]) + '%', s: `${nf(DV[3][1])} / ${nf(DV[0][1])}`}, {l: 'Máy tính: gửi / vào trang', v: pc(DV[3][2], DV[0][2]) + '%', s: `${nf(DV[3][2])} / ${nf(DV[0][2])}`}], tl, 4.9, .2);
  const tb = dwTable([{t: 'Bước'}, {t: 'Điện thoại', w: '70px', r: 1}, {t: 'Máy tính', w: '70px', r: 1}, {t: 'Điện thoại chiếm', w: '96px', r: 1}],
    DV.map(([l, p, d]) => [l, nf(p), nf(d), pc(p, p + d, 0) + '%']), tl, {t0: 5.2, step: .2});
  const v2 = tl.at(view([sh('Tách theo thiết bị', 'Điện thoại cộng máy tính ra số của mỗi bước'), st, tb]), 4.7);
  const win = dwWin('ga', {active: 'Khám phá', title: F.h, sub: F.sub, bar, body: stk([v1, v2])});
  wfPick(tl, steps[F.pick], 1.9, 3.2);
  tl.go(chip, 4.3, {px: .5, click: true}); tl.on(v1, 4.6, 'gone');
  F.devPick.forEach((i, k) => { wfPick(tl, tb.rows[i], 6.1 + k * .8, k ? 0 : 6.9); });
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 2. DebugView on a phone: the events of one try in order, and the parameters of three of them ---------- */
export function wrDbg(sc, tl) {
  const D = C.dbg, P = D.picks;
  const bar = dwBar([h('span', 'wr-cp', [dic('phone'), D.device, dic('down')]), h('span', 'wr-live', [h('i'), 'Đang nhận sự kiện']), h('span', 'wf-fl'), h('small', 0, 'Chế độ gỡ lỗi đang bật')]);
  const flag = () => h('span', 'wr-kf', [ic('flag'), 'Sự kiện chính']);
  const evs = D.stream.map(([t, n], i) => tl.at(h('div', 'wr-ev' + (n === 'form_error' ? ' er' : '') + (i === D.key ? ' ky' : ''), [h('em', 0, t), h('i', 'wr-dt'), mono(n), i === D.key ? flag() : null]), .4 + i * .4));
  const list = h('div', 'wr-evl', [h('div', 'wr-lh', ['Dòng thời gian', h('small', 0, 'Phiên thử gần nhất')]), evs]);
  const v0 = view([h('div', 'wr-emp', [dic('info'), h('b', 0, 'Chọn một sự kiện'), h('small', 0, 'để xem các thông số gửi kèm')])]);
  const t0 = i => 2.9 + i * 1.5;
  const pv = P.map((p, i) => tl.at(view([h('div', 'wr-pt', [mono(D.stream[p][1]), h('small', 0, `Giây ${D.stream[p][0]}`), p === D.key ? flag() : null]), D.params[i].map(([k, v]) => h('div', 'wr-kv', [h('em', 0, k), h('span', 0, v)]))]), t0(i) + .3));
  tl.on(v0, t0(0) + .3, 'gone'); pv.forEach((v, i) => { if (i) tl.on(pv[i - 1], t0(i) + .3, 'gone'); });
  const panel = h('div', 'wr-pn', [h('div', 'wr-lh', 'Thông số của sự kiện'), stk([v0, ...pv])]);
  const win = dwWin('ga', {nav: 'admin', active: 'DebugView', title: 'DebugView', sub: 'Thuộc tính Nhà Thơm (mẫu)', bar, body: h('div', 'wr-dbg', [list, panel])});
  P.forEach((p, i) => wfPick(tl, evs[p], t0(i), i < P.length - 1 ? t0(i) + 1.3 : 0));
  return wfOut(win, sc, tl, 7);
}

/* ---------- 3. the click map and the scroll map of the phone page (16.800 sessions) ---------- */
export function wrHeat(sc, tl) {
  const H = C.heat, tb = tabs(H.tabs);
  const sec = (cls, kids) => h('div', 'wr-ps ' + cls, kids);
  const blob = (cls, x, y, s) => h('i', 'wr-bl ' + cls, null, {style: `left:${x}%;top:${y}px;width:${s}px;height:${s}px`});
  const blobs = [blob('', 52, 14, 58), blob('', 50, 150, 62), blob('m', 50, 186, 46), blob('y', 90, 14, 36)];
  const marks = [[40, 0], [108, 1], [186, 2], [248, 3], [300, 4]].map(([y, i]) => tl.at(h('b', 'wr-mk ' + H.scroll[i][2], H.scroll[i][1] + '%', {style: `top:${y}px`}), 4.1));
  const scroll = tl.at(h('i', 'wr-sc'), 4);
  const page = h('div', 'wr-pg', [
    sec('hd', [h('b', 0, 'Nhà Thơm'), h('span', 'wr-tel', [dic('phone'), '0900 000 000']), h('i', 'wr-mn', [h('u'), h('u'), h('u')])]),
    sec('hr', [ln(80), ln(60), ln(90, 's'), ln(50, 's')]),
    sec('bn', [0, 1, 2].map(() => h('div', 'wr-bnf', [h('i'), h('u'), h('u')]))),
    sec('ct', [h('span', 'wr-btn', 'Nhận báo giá')]),
    sec('lg', [0, 1, 2].map(() => h('i', 'wr-lgo'))),
    sec('fm', [ln(40), h('i', 'wr-inp'), h('i', 'wr-inp'), h('i', 'wr-inp sh')]),
    sec('ft', [ln(50)]),
    h('div', 'wr-fold', [h('span', 0, 'Hết màn hình đầu')]), blobs, scroll, marks]);
  const hot = H.hot.map(([l, v, bad], i) => tl.at(h('div', 'wr-hr', [h('div', 'wr-hn', [h('b', 0, l), bad ? dwTag('Không có liên kết', 'o') : null, h('em', 0, v.toFixed(1).replace('.', ',') + '%')]), mb(v / 15 * 100, bad ? 'o' : '')]), .5 + i * .3));
  const sc2 = H.scroll.map(([l, v, tone], i) => tl.at(h('div', 'wr-hr', [h('div', 'wr-hn', [h('b', 0, l), h('em', 0, v + '%')]), mb(v, tone)]), 4.3 + i * .25));
  const l1 = view([lb('Phần tử được bấm nhiều nhất'), hot]);
  const l2 = tl.at(view([lb('Người xem cuộn tới đâu'), sc2]), 4);
  const body = [tb, h('div', 'wr-hm', [h('div', 'wr-pw', [page]), stk([l1, l2])])];
  const win = clr({url: 'clarity.microsoft.com/projects/view/nhathom/heatmaps', title: 'Bản đồ nhiệt', sub: H.sub, body}, 'Bản đồ nhiệt');
  wfPick(tl, hot[2], 1.8, 3.1); tl.on(blobs[2], 1.9, 'cur'); tl.on(blobs[2], 3.1, 'off');
  flip(tl, 3.9, tb, l1); blobs.forEach(b => tl.on(b, 3.9, 'gone'));
  wfPick(tl, sc2[3], 5.4, 0); tl.on(marks[3], 5.5, 'cur');
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 4. the dashboard of behaviour signs, then the recordings that follow from "rage clicks" ---------- */
export function wrRec(sc, tl) {
  const R = C.rec, D = R.dash;
  const stats = dwStats(D.kpi.map(([l, v]) => ({l, v})), tl, .3, .15);
  const sig = D.sig.map(([n, c, tone], i) => tl.at(h('div', 'wr-sig ' + tone, [h('i', 'wr-sd'), h('div', 0, [h('b', 0, n), h('small', 0, `${nf(c)} phiên · ${pc(c, D.sessions, 1)}% số phiên`)])]), 1 + i * .3));
  const v1 = view([stats, lb('Dấu hiệu hành vi'), h('div', 'wr-sgg', sig)]);
  const chips = h('div', 'wr-fb', [h('span', 'wr-cp', ['Bấm liên tục', dic('x')]), h('span', 'wr-cp', ['Điện thoại']), h('span', 'wr-cp', ['/qua-tang-doanh-nghiep'])]);
  const items = R.list.map(([d, n], i) => tl.at(h('div', 'wr-ri', [dic('phone'), h('b', 0, d), h('small', 0, `${n} lượt bấm`)]), 4.1 + i * .15));
  const dots = n => '•'.repeat(n);
  const f1 = tl.at(h('span', 'wr-pi', dots(10)), 4.5), f2 = tl.at(h('span', 'wr-pi bad', dots(13)), 5.2);
  const err = tl.at(h('small', 'wr-er', R.err), 5.9);
  const rings = [0, 1, 2].map(i => tl.at(h('i', 'wr-rg r' + i), 6.1 + i * .2));
  const prog = h('div', 'wr-pr', [h('i'), tl.at(h('u', 0, null, {style: `left:${R.at / R.len * 100}%`}), 5.9)]);
  const clock = h('small', 0, `0:00 / 0:${R.len}`);
  tl.swap(clock, [{t: -1, text: `0:00 / 0:${R.len}`}, {t: 5.9, text: `0:${R.at} / 0:${R.len}`}]);
  tl.on(prog, 4.3, 'run');
  const player = h('div', 'wr-pl', [h('div', 'wr-mk2', [dic('lock'), R.mask]), phone([h('b', 'wr-fh', 'Nhận báo giá'), h('div', 'wr-fd', [h('small', 0, R.form[0][0]), f1]), h('div', 'wr-fd', [h('small', 0, R.form[1][0]), f2, err]), h('span', 'wr-btn wr-bt2', ['Nhận báo giá', rings])], 'sm'), prog, clock]);
  const v2 = tl.at(view([chips, h('div', 'wr-rc', [h('div', 'wr-rl', items), player])]), 4);
  const win = clr({url: 'clarity.microsoft.com/projects/view/nhathom/dashboard', title: 'Bảng điều khiển', sub: D.sub, body: stk([v1, v2])}, 'Bảng điều khiển');
  const nav = swapNav(win, tl, 0, 1, 3.9, ['Bảng điều khiển', 'Bản ghi'], [D.sub, R.sub]);
  wfPick(tl, sig[0], 2.2, 3.2); tl.go(nav[1], 3.6, {px: .5, click: true}); tl.on(v1, 3.9, 'gone');
  tl.on(items[R.pick], 4.2, 'cur');
  return wfOut(win, sc, tl, 7.1);
}

/* ---------- 5. the hypothesis card of H1, then the ranking of six hypotheses by impact, ease and confidence ---------- */
export function wrIce(sc, tl) {
  const I = C.ice, tb = tabs(I.tabs), sc3 = x => ((x[1] + x[2] + x[3]) / 3);
  const rows = I.rows.map(([l, t]) => h('div', 'wr-hy', [h('em', 0, l), h('span', 0, t)]));
  const card = h('div', 'wr-hc', [h('div', 'wr-hh', [h('b', 0, I.h), dwTag('Đang xét', 'b')]), h('small', 0, I.sub), rows]);
  const v1 = view([card]);
  const bub = I.items.map(x => h('i', 'wr-bb', x[0], {style: `left:${8 + (x[2] - 5) / 5 * 84}%;bottom:${10 + (x[1] - 5) / 4 * 80}%;width:${14 + x[3] * 2.4}px;height:${14 + x[3] * 2.4}px`}));
  const plot = h('div', 'wr-pt2', [h('span', 'wr-ax y', 'Tác động ↑'), h('span', 'wr-ax x', 'Dễ làm →'), bub]);
  const tbl = dwTable([{t: '#', w: '26px'}, {t: 'Giả thuyết'}, {t: 'Tác động', w: '54px', r: 1}, {t: 'Dễ làm', w: '46px', r: 1}, {t: 'Tin cậy', w: '48px', r: 1}, {t: 'Điểm', w: '78px'}],
    I.items.map(x => [mono(x[0]), x[4], String(x[1]), String(x[2]), String(x[3]), h('span', 'wr-ag', [h('b', 0, sc3(x).toFixed(1).replace('.', ',')), mb(sc3(x) * 10)])]), tl, {t0: 5.6, step: .2});
  const v2 = tl.at(view([plot, tbl]), 5.1);
  const win = tool({url: 'sotoiuu.nhathom.example/gia-thuyet', body: [tb, stk([v1, v2])]}, 'Giả thuyết');
  I.pick.forEach((i, k) => wfPick(tl, rows[i], 1.2 + k * 1.4, 2.4 + k * 1.4));
  flip(tl, 5, tb, v1);
  wfPick(tl, tbl.rows[0], 6.7, 0); tl.on(bub[0], 6.8, 'cur');
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 6. the sample size (6.460 each, 12.920 together, 11 days at 1.200 a day), then the set-up of the A/B test ---------- */
export function wrAbs(sc, tl) {
  const A = C.abs, tb = tabs(A.tabs);
  const inp = A.calc.map(([l, v]) => h('div', 'wr-in', [h('small', 0, l), h('span', 0, v)]));
  const go = dwBtn('Tính cỡ mẫu', 'p');
  const big = tl.at(h('div', 'wr-big', [h('small', 0, 'Mỗi bản cần ít nhất'), h('b', 0, nf(A.per)), h('small', 0, 'lượt vào')]), 2.1);
  const tot = tl.at(h('div', 'wr-rw', [h('em', 0, 'Cả hai bản'), h('b', 0, nf(A.total) + ' lượt vào')]), 2.6);
  const day = tl.at(h('div', 'wr-rw', [h('em', 0, `Với ${nf(A.perDay)} lượt vào mỗi ngày`), h('b', 0, `ít nhất ${A.days} ngày`)]), 3.1);
  const plan = tl.at(h('div', 'wr-rw hi', [h('em', 0, 'Chạy trọn hai chu kỳ tuần'), h('b', 0, `${A.plan} ngày`)]), 3.6);
  const v1 = view([sh('Tính cỡ mẫu', 'Điện thoại · trang Quà tặng doanh nghiệp'), h('div', 'wr-two', [h('div', 'wr-cd', [lb('Giả định'), inp]), h('div', 'wr-cd', [h('div', 'wr-gb', [go]), big, tot, day, plan])])]);
  const split = h('div', 'wr-sp', [h('b', 0, 'A · 50'), h('b', 0, 'B · 50')]);
  const srows = A.setup.map(([l, v], i) => h('div', 'wr-sr', [h('em', 0, l), i === 3 ? split : h('span', 0, v)]));
  const mini = at => h('div', 'wr-mp', [h('i', 'wr-mh'), ln(80), ln(50), at === 'top' ? h('u', 'wr-mu') : null, h('div', 'wr-m3', [h('i'), h('i'), h('i')]), at === 'bot' ? h('u', 'wr-mu') : null, h('i', 'wr-mf')]);
  const vb = h('div', 'wr-vr', [mini('top'), h('small', 0, 'B · ' + A.b)]);
  const start = dwBtn(A.start, 'p');
  const v2 = tl.at(view([h('div', 'wr-sh mid', [h('b', 0, 'Thiết lập thử nghiệm'), h('small', 0, 'H1 · điện thoại'), h('span', 'wf-fl'), start]), h('div', 'wr-two s', [h('div', 'wr-cd', srows), h('div', 'wr-vs', [h('div', 'wr-vr', [mini('bot'), h('small', 0, 'A · ' + A.a)]), vb])])]), 4.3);
  const win = tool({url: 'sotoiuu.nhathom.example/thu-nghiem/h1', body: [tb, stk([v1, v2])]}, 'Thử nghiệm');
  wfPress(tl, go, 1.5);
  flip(tl, 4.2, tb, v1);
  A.pick.forEach((i, k) => wfPick(tl, srows[i], 4.8 + k * .9, 5.5 + k * .9));
  wfPress(tl, start, 6.3); win.bd.append(wfToast(A.toast, tl, 6.7));
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 7. the result: A 3,80 against B 4,79 with its interval, then the checks and the guard metrics ---------- */
export function wrRes(sc, tl) {
  const R = C.res, tb = tabs(R.tabs), a = R.a, b = R.b, [lo, mid, hi] = R.ci;
  const card = (ver, v, tone, extra) => tl.at(h('div', 'wr-vc ' + tone, [h('div', 'wr-vh', [h('i', 0, ver), h('small', 0, ver === 'A' ? 'Bản gốc' : 'Có nút dưới tiêu đề')]), h('b', 0, pc(v.leads, v.visits) + '%'), h('small', 0, 'gửi thành công trên lượt vào'), h('div', 'wr-vl', [h('span', 0, `Lượt vào ${nf(v.visits)}`), h('span', 0, `Lead ${nf(v.leads)}`), h('span', 0, `Phù hợp ${nf(v.fit)} · ${pc(v.fit, v.leads, 1)}%`)]), extra || null]), tone === 'a' ? .3 : .7);
  const ca = card('A', a, 'a'), cb = card('B', b, 'b', h('em', 'wr-up', '+' + mid.toFixed(2).replace('.', ',') + ' điểm'));
  const ax = [0, .5, 1, 1.5, 2].map(v => h('span', 0, String(v).replace('.', ','), {style: `left:${v / 2 * 100}%`}));
  const bx = tl.at(h('div', 'wr-ci', [h('div', 'wr-cx', [h('i', 'wr-z'), h('u', 0, null, {style: `left:${lo / 2 * 100}%;width:${(hi - lo) / 2 * 100}%`}), h('b', 0, null, {style: `left:${mid / 2 * 100}%`})]), h('div', 'wr-ca', ax), h('small', 0, `Chênh lệch tỷ lệ gửi (B trừ A), khoảng tin cậy 95%: +${String(lo).replace('.', ',')} đến +${hi.toFixed(2).replace('.', ',')} điểm`)]), 1.4);
  const v1 = view([sh('Thử nghiệm H1', 'Đã kết thúc 11/09/2026'), h('div', 'wr-vs2', [ca, cb]), bx]);
  const ck = R.checks.map((t, i) => tl.at(h('div', 'wr-ck', [dic('ok'), h('span', 0, t)]), 4.7 + i * .25));
  const gt = dwTable([{t: 'Chỉ số bảo vệ'}, {t: 'Bản A', w: '56px', r: 1}, {t: 'Bản B', w: '56px', r: 1}, {t: 'Nhận xét', w: '112px'}],
    R.guard.map(([l, x, y, n, tone]) => [l, x, y, dwTag(n, tone)]), tl, {t0: 5.5, step: .25});
  const wt = dwTable([{t: 'Tuần'}, {t: 'Bản A', w: '56px', r: 1}, {t: 'Bản B', w: '56px', r: 1}, {t: 'Chênh lệch', w: '70px', r: 1}], R.weeks, tl, {t0: 6.4, step: .25});
  const v2 = tl.at(view([sh('Kiểm tra trước khi tin kết quả'), ck, gt, wt]), 4.5);
  const win = tool({url: 'sotoiuu.nhathom.example/thu-nghiem/h1/ket-qua', body: [tb, stk([v1, v2])]}, 'Thử nghiệm');
  wfPick(tl, cb, 2.8, 3.8); flip(tl, 4.4, tb, v1);
  wfPick(tl, gt.rows[1], 6.1, 0);
  return wfOut(win, sc, tl, 7);
}

/* ---------- 8. the form field by field (who reaches a field, who stops there, who sees an error), then the phone field before and after ---------- */
export function wrForm(sc, tl) {
  const M = C.form, tb = tabs(M.tabs), F = M.fields, mx = Math.max(...F.map(f => f[2]));
  const st = dwStats([{l: 'Bắt đầu điền', v: nf(M.started)}, {l: 'Gửi thành công', v: nf(M.sent)}, {l: 'Dừng giữa chừng', v: nf(M.started - M.sent)}, {l: 'Lỗi hiện ra', v: nf(M.errors)}], tl, .3, .15);
  const t = dwTable([{t: 'Ô'}, {t: 'Tới ô', w: '52px', r: 1}, {t: 'Dừng ở ô', w: '124px'}, {t: 'Lỗi', w: '40px', r: 1}, {t: 'Thời gian', w: '58px', r: 1}],
    F.map(([n, r, s, e, m]) => [n, nf(r), h('span', 'wr-ag', [mb(s / mx * 100, s === mx ? 'r' : ''), h('b', 0, nf(s))]), nf(e), m]), tl, {t0: .9, step: .2});
  const f = F[M.pick];
  const note = tl.at(dwNote(`Ô ${f[0].toLowerCase()}: ${nf(f[3])} người gặp lỗi, ${pc(f[3], f[1], 1)}% số người tới ô.`, 'warn', 'warn'), 3.4);
  const v1 = view([st, t, note]);
  const before = phone([h('div', 'wr-bnr', M.bad), h('div', 'wr-fd', [h('small', 0, 'Họ và tên'), h('span', 0, M.name)]), h('div', 'wr-fd bad', [h('small', 0, 'Số điện thoại'), h('span', 0, M.phone)]), h('span', 'wr-btn', 'Gửi'), h('div', 'wr-kb', [h('i'), h('i'), h('i')])], 'sm');
  const after = phone([h('div', 'wr-fd', [h('small', 0, 'Họ và tên'), h('span', 0, M.name)]), h('div', 'wr-fd ok', [h('small', 0, 'Số điện thoại'), h('span', 0, M.phone), h('small', 'wr-ht', M.hint)]), h('span', 'wr-btn', 'Gửi'), h('div', 'wr-kb n', [h('i'), h('i'), h('i'), h('i')])], 'sm');
  const fx = M.fix, read = tl.at(h('div', 'wr-rd', [h('div', 0, [h('small', 0, 'Lỗi hiện ra'), h('b', 0, `${nf(fx.errs[0])} → ${nf(fx.errs[1])}`)]), h('div', 0, [h('small', 0, 'Lead'), h('b', 0, `${nf(fx.leads[0])} → ${nf(fx.leads[1])}`), h('em', 0, '+' + pc(fx.leads[1] - fx.leads[0], fx.leads[0], 1) + '%')]), h('div', 0, [h('small', 0, 'Lead phù hợp'), h('b', 0, `${nf(fx.fit[0])} → ${nf(fx.fit[1])}`)])]), 6.2);
  const v2 = tl.at(view([sh('Ô số điện thoại', `Hai lần 14 ngày: ${fx.days}`), h('div', 'wr-ba', [h('div', 'wr-bc', [h('em', 0, 'Trước'), before, h('small', 0, M.before)]), h('div', 'wr-bc', [h('em', 'g', 'Sau'), after, h('small', 0, M.after)])]), read]), 5.1);
  const win = tool({url: 'sotoiuu.nhathom.example/bieu-mau/bao-gia', body: [tb, stk([v1, v2])]}, 'Biểu mẫu');
  wfPick(tl, t.rows[M.pick], 2.7, 0); flip(tl, 4.9, tb, v1);
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 9. the cart before and after: the delivery fee and the total show at once (378.000 + 30.000 = 408.000) ---------- */
export function wrCart(sc, tl) {
  const B = C.cart, tb = tabs(['Bản cũ', 'Bản mới']);
  const ship = h('b', 0, B.before), tot = h('b', 'wr-tt', '—');
  tl.swap(ship, [{t: -1, text: B.before}, {t: 4.3, text: `${vnd(B.ship)} · giao ${B.days}`}]);
  tl.swap(tot, [{t: -1, text: '—'}, {t: 4.5, text: vnd(B.sub + B.ship)}]);
  const rows = [h('div', 'wr-cr', [h('span', 0, 'Tạm tính'), h('b', 0, vnd(B.sub))]), h('div', 'wr-cr', [h('span', 0, 'Phí giao hàng'), ship]), h('div', 'wr-cr big', [h('span', 0, 'Tổng cộng'), tot])];
  const item = h('div', 'wr-ci2', [h('div', 'wr-jr', [jar(34)]), h('div', 0, [h('b', 0, B.item), h('small', 0, 'Nến thơm Gỗ đàn hương · giá mẫu')]), h('span', 'wf-fl'), h('b', 0, vnd(B.sub))]);
  const cta = h('span', 'wr-btn wr-bt3', 'Tiếp tục đặt hàng');
  const note = tl.at(h('div', 'wr-cn', B.note), 5.2);
  const body = h('div', 'wr-cv', [h('div', 'wr-cb', [h('small', 0, 'Xem thử:'), tb]), h('h5', 0, 'Giỏ hàng'), h('div', 'wr-cg', [item, h('div', 'wr-sm', [h('b', 0, 'Tóm tắt đơn hàng'), rows, cta])]), note]);
  const win = dwSite(B.url, body, {cart: 2});
  wfPick(tl, rows[1], 1.6, 3);
  tl.go(tb.children[1], 3.8, {px: .5, click: true}); tl.on(tb.children[0], 4.1, 'un'); tl.on(tb.children[1], 4.1, 'on');
  tl.on(rows[1], 4.4, 'hi'); tl.on(rows[2], 4.6, 'hi'); tl.on(rows[1], 5.6, 'lo'); tl.on(rows[2], 5.6, 'lo');
  return wfOut(win, sc, tl, 7);
}

/* ---------- 10. the quality of the leads by version (from the CRM), then the decision that closes the test ---------- */
export function wrQual(sc, tl) {
  const Q = C.qual, R = C.res, tb = tabs(Q.tabs), a = R.a, b = R.b;
  const st = dwStats([{l: 'Bản A · lead', v: String(a.leads), s: `${a.fit} phù hợp · ${pc(a.fit, a.leads, 1)}%`}, {l: 'Bản B · lead', v: String(b.leads), s: `${b.fit} phù hợp · ${pc(b.fit, b.leads, 1)}%`}, {l: 'Phù hợp trên 100 lượt vào', v: `${pc(a.fit, a.visits)} → ${pc(b.fit, b.visits)}`, s: 'bản A → bản B', sel: 1}], tl, .3, .15);
  const t = dwTable([{t: 'Ngày', w: '42px'}, {t: 'Khách'}, {t: 'Bản', w: '34px'}, {t: 'Công ty'}, {t: 'Số hộp', w: '52px', r: 1}, {t: 'Đánh giá', w: '84px'}],
    Q.rows.map(([d, n, v, c, q, s]) => [d, n, dwTag(v, v === 'B' ? 'b' : ''), c, q, dwTag(s, s === 'Phù hợp' ? 'g' : 'o')]), tl, {t0: .9, step: .22});
  const v1 = view([sh('Khách để lại thông tin', Q.sub), st, t]);
  const dec = h('div', 'wr-dc', [dic('ok'), h('div', 0, [h('b', 0, Q.decision), h('small', 0, Q.dsub)])]);
  const why = Q.why.map(([l, tx, tone], i) => tl.at(h('div', 'wr-wy ' + tone, [h('i'), h('em', 0, l), h('span', 0, tx)]), 5.3 + i * .35));
  const v2 = tl.at(view([sh('Quyết định'), tl.at(dec, 4.9), why]), 4.7);
  const win = tool({url: 'sotoiuu.nhathom.example/thu-nghiem/h1/quyet-dinh', body: [tb, stk([v1, v2])]}, 'Kết quả');
  wfPick(tl, t.rows[Q.pick], 2.4, 3.6); flip(tl, 4.5, tb, v1);
  wfPick(tl, why[1], 6.5, 0);
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 11. eight weeks of leads with the dates of the changes, then the log of the three rounds ---------- */
export function wrTrend(sc, tl) {
  const Tr = C.trend, tb = tabs(Tr.tabs), W = Tr.weeks, mx = Math.max(...W.map(w => w[1]));
  const st = dwStats([{l: 'Hai tuần đầu', v: nf(Tr.first), s: '01–14/08'}, {l: 'Hai tuần cuối', v: nf(Tr.now), s: '12–25/09'}, {l: 'Thay đổi', v: Tr.change, sel: 1}], tl, .3, .15);
  const ph = ['p0', 'p0', 'p1', 'p1', 'p2', 'p2', 'p3', 'p3'];
  const cols = W.map(([l, v], i) => tl.at(h('div', 'wr-wc ' + ph[i], [h('b', 0, nf(v)), h('div', 'wr-bw', [h('i', 0, null, {style: `height:${(v / mx * 100).toFixed(1)}%`})]), h('small', 0, l)]), .8 + i * .22));
  const chart = h('div', 'wr-wk', cols);
  const mark = (c, span, text, row, t) => tl.at(h('span', 'wr-mc r' + row, text, {style: `grid-column:${c + 1} / span ${span};grid-row:${row}`}), t);
  const marks = h('div', 'wr-mg', [...Tr.marks.map(([c, s, tx], i) => mark(c, s, tx, 1, 3 + i * .3)), mark(Tr.mail[0], 1, Tr.mail[1], 2, 4)]);
  const note = tl.at(dwNote('Bản tin email ngày 09/09 cũng có thể làm lead tăng; không quy hết cho các thay đổi.', 'b', 'info'), 4.6);
  const v1 = view([st, chart, marks, note]);
  const rounds = Tr.rounds.map((r, i) => tl.at(h('div', 'wr-rd2', [h('b', 0, r[0]), h('div', 'wr-r4', ['Căn cứ', 'Thay đổi', 'Cách kiểm', 'Kết quả'].map((l, k) => h('div', k === 3 ? (r[4] === 'Chưa có' ? 'wr-no' : 'wr-yes') : '', [h('small', 0, l), h('span', 0, r[k + 1])])))]), 6.2 + i * .45));
  const v2 = tl.at(view([sh('Nhật ký các vòng tối ưu', 'Mỗi vòng một thay đổi, một cách kiểm'), rounds]), 6);
  const win = tool({url: 'sotoiuu.nhathom.example/ket-qua', body: [tb, stk([v1, v2])]}, 'Kết quả');
  tl.go(cols[5], 2.8, {px: .5}); tl.on(cols[5], 2.9, 'cur'); tl.on(cols[5], 3.9, 'off');
  flip(tl, 5.9, tb, v1);
  return wfOut(win, sc, tl, 7.2);
}

export const mocks = {wrSit, wrFun, wrDbg, wrHeat, wrRec, wrIce, wrAbs, wrRes, wrForm, wrCart, wrQual, wrTrend};
