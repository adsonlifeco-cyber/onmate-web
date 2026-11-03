// Film kit "uxv": the screens of the UI/UX video (the order page of a made-up shop designed from what customers do, not from opinions): the shared document of opinions, the board of interview notes, the survey and the
// findings, the flow of the order with its error branch, the card sort and the tree test, the wireframes of the middle screens, the four states of a screen, the states of a field and of a button, the check of the contrast,
// the clickable prototype, the test with real users and the accessibility check. Sample data from WEB_SAMPLE.ux of film-universe.js ("Nhà Thơm" is a made-up shop; people, answers and numbers are placeholders;
// the real tools may look different). Prefix wx-.
import {h, html, vnd} from '../film-kit.js';
import {chrome} from './core.js';
import {wfApp, wfIc, wfOut, wfPick, wfPress} from './wsite.js';
import {dwTable, dwTag, dwNote, dwCard, dwStats, dwBars, dwBtn, mono} from './dwin.js';
import {WEB_SAMPLE} from '../film-universe.js';

export const deps = ['wsite', 'dwin', 'atoms'];

const U = WEB_SAMPLE.ux, T = U.tool;

// a few icons the libraries do not have
const X = {
  file: 'M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm-1 7V3.5L18.5 9H13z',
  bag: 'M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-8 4c0 .55-.45 1-1 1s-1-.45-1-1V8h2v2zm2-6c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2zm4 6c0 .55-.45 1-1 1s-1-.45-1-1V8h2v2z'
};
const ic = k => X[k] ? html(`<svg class="at-i" viewBox="0 0 24 24" aria-hidden="true"><path d="${X[k]}"/></svg>`) : wfIc(k);
const stk = kids => h('div', 'wx-stk', kids);
const view = kids => h('div', 'wx-vw', kids);
const sh = (t, s) => h('div', 'wx-sh', [h('b', 0, t), s ? h('small', 0, s) : null]);
const lb = t => h('div', 'wx-lb', t);
const tabs = list => h('div', 'wx-tabs', list.map((x, i) => h('span', i ? '' : 'on', x)));
const bar = (n, of, tone = '') => h('span', 'wx-mb ' + tone, [h('i', 0, null, {style: `--w:${Math.round(n / of * 100)}%`})]);
const ratio = (n, of, tone) => h('span', 'wx-ag', [bar(n, of, tone), h('b', 0, `${n}/${of}`)]);
// a tab is clicked: the tab loses "on", the next one gets it, the first view goes away
const flip = (tl, t, from, to) => { tl.on(from, t, 'un'); tl.on(to, t, 'on'); };

// an app window without a menu on the left (the tools of the design and of the checks)
function plain(o) {
  const top = h('div', 'wf-ap-top', [h('i', 'wf-ap-lg', o.logo || T.logo), h('b', 0, o.brand || T.brand), h('span', 'wf-fl'), o.prop === null ? null : h('span', 'wf-ap-pr', o.prop || T.prop), h('i', 'wf-ap-av', 'N')]);
  const hd = o.title ? h('div', 'wf-ap-hd', [h('h4', 0, o.title), o.sub ? h('small', 0, o.sub) : null, h('span', 'wf-fl'), o.tools || null]) : null;
  const bd = h('div', 'wf-ap-bd', [hd, o.body]);
  const page = h('div', 'at wf-app', [top, h('div', 'wf-ap-row', [bd])]);
  const win = chrome(o.url, page, 'wf-win', o.tab || o.brand || T.brand);
  win.bd = bd; win.page = page;
  return win;
}
// the research tool with its menu; the nav item that is current can change during the scene
const tool = (o, active) => wfApp({url: o.url, brand: T.brand, logo: T.logo, prop: T.prop, nav: T.nav, active, title: o.title, sub: o.sub, body: o.body, tab: o.tab});

/* ---------- the situation: opinions about the order page in one shared document, and three questions they cannot answer ---------- */
export function wxSit(sc, tl) {
  const S = U.sit, av = ['#e8710a', '#1a73e8', '#188038', '#a142f4', '#d93025', '#00897b'];
  const top = h('div', 'wx-dh', [h('i', 'wx-df', [ic('file')]), h('div', 0, [h('b', 0, S.h), h('small', 0, S.meta)]), h('span', 'wf-fl'), h('div', 'wx-avs', av.slice(0, 5).map((c, i) => h('i', 0, S.notes[i][0][0], {style: `background:${c}`})))]);
  const rows = S.notes.map(([n, t], i) => h('div', 'wx-op', [h('i', 'wx-oa', n[0], {style: `background:${av[i]}`}), h('div', 0, [h('b', 0, n), h('span', 0, t)])]));
  const paper = h('div', 'wx-pp', [h('h3', 0, 'Danh sách ý kiến'), h('small', 0, 'Chưa xếp thứ tự · chưa gắn với khách thật'), rows, h('div', 'wx-more', S.more)]);
  const asks = S.asks.map((q, i) => tl.at(h('div', 'wx-cq', [h('i', 0, '?'), h('span', 0, q)]), 1.9 + i * 1.6));
  const win = plain({url: S.url, brand: 'Tài liệu', logo: 'T', prop: null, tab: S.h, body: [top, h('div', 'wx-dg', [paper, h('div', 'wx-cc', asks)])]});
  S.pick.forEach((li, i) => wfPick(tl, rows[li], 1.1 + i * 1.7, 2.6 + i * 1.7));
  return wfOut(win, sc, tl, 6.4);
}

/* ---------- 1. the board of the interview notes: three groups, one loose note put where it belongs ---------- */
export function wxAff(sc, tl) {
  const A = U.aff;
  const sticky = ([t, p], tone) => h('div', 'wx-sn ' + tone, [h('span', 0, t), h('small', 0, p)]);
  const heads = [], mores = [];
  const cols = A.cols.map((c, k) => {
    const last = k === A.loosePick, cnt = h('small', 0, `${c.who} người`);
    if (last) tl.swap(cnt, [{t: -1, text: `${c.who - 1} người`}, {t: 4.9, text: `${c.who} người`}]);
    const hd = h('div', 'wx-ah ' + c.tone, [h('b', 0, c.t), cnt]); heads.push(hd);
    const ns = c.notes.map((n, i) => tl.at(sticky(n, c.tone), .4 + k * .5 + i * .3));
    const more = tl.at(h('div', 'wx-sm', `+ ${c.more} ghi chú khác`), .4 + k * .5 + c.notes.length * .3); mores.push(more);
    return h('div', 'wx-ac', [hd, ns, more]);
  });
  const loose = sticky(A.loose, 'n');
  const placed = tl.at(sticky(A.loose, A.cols[A.loosePick].tone), 4.8);
  mores[A.loosePick].before(placed);
  const strip = h('div', 'wx-lo', [h('small', 0, 'Chưa gom'), loose]);
  const win = tool({url: A.url, title: A.h, sub: A.sub, body: [h('div', 'wx-bd3', cols), strip]}, 'Phỏng vấn');
  wfPick(tl, heads[0], 2.4, 3.4); wfPick(tl, loose, 3.9, 4.7); tl.on(loose, 4.7, 'gone'); wfPick(tl, placed, 4.9, 6.4);
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 2. the survey (124 answers), then the findings it adds up to ---------- */
export function wxSurv(sc, tl) {
  const S = U.sv, F = U.fd, max = Math.max(...S.bars.map(b => b[1]));
  const stats = dwStats([{l: 'Phản hồi', v: String(S.total)}, {l: 'Trả lời trên điện thoại', v: String(S.phone), s: `${Math.round(S.phone / S.total * 100)}% số phản hồi`}], tl, .3, .2);
  const bars = dwBars(S.bars.map(([l, n], i) => [l, Math.round(n / max * 100), String(n), i === 0 ? 'o' : '']), tl, .9, .25);
  const qs = S.other.map((q, i) => h('div', 'wx-qt', [ic('chat'), q]));
  const other = tl.at(h('div', 'wx-ot', [lb('Trả lời ở mục “Khác”'), qs]), 3.4);
  const v1 = view([h('div', 'wx-q', S.q), stats, dwCard(null, bars, {cls: 'wx-flat'}), other]);
  const kp = dwStats(F.kpi.map(([l, v]) => ({l, v: String(v)})), tl, 5, .12);
  const lv = {Cao: 'r', Vừa: 'o', Thấp: 'b'};
  const t = dwTable([{t: F.cols[0], w: '30px'}, {t: F.cols[1]}, {t: F.cols[2], w: '54px', r: 1}, {t: F.cols[3], w: '46px'}, {t: F.cols[4]}],
    F.rows.map(([id, tx, n, lvl, , act]) => [mono(id), tx, String(n), dwTag(lvl, lv[lvl]), act]), tl, {t0: 5.3, step: .2});
  const v2 = tl.at(view([kp, t]), 4.7);
  const win = tool({url: S.url, title: S.h, sub: S.sub, body: stk([v1, v2])}, 'Khảo sát');
  win.nav.classList.add('wx-nv');
  tl.swap(win.bd.querySelector('.wf-ap-hd h4'), [{t: -1, text: S.h}, {t: 4.6, text: F.h}]);
  tl.swap(win.bd.querySelector('.wf-ap-hd small'), [{t: -1, text: S.sub}, {t: 4.6, text: F.sub}]);
  const nav = [...win.nav.children];
  wfPick(tl, bars.rows[0], 1.5, 2.5); wfPick(tl, bars.rows[3], 3, 4);
  tl.go(nav[2], 4.3, {px: .5, click: true}); tl.on(nav[1], 4.6, 'un'); tl.on(nav[2], 4.6, 'cur'); tl.on(v1, 4.6, 'gone');
  wfPick(tl, t.rows[F.pick], 5.9, 0);
  return wfOut(win, sc, tl, 7.1);
}

/* ---------- 3. the flow of the order on a phone: six screens, two questions, and a failed payment that goes back ---------- */
export function wxFlow(sc, tl) {
  const Fw = U.flow;
  const scr = text => { const [id, ...r] = text.split(' '); return h('div', 'wx-fn', [h('b', 0, id), h('span', 0, r.join(' '))]); };
  const dec = text => h('div', 'wx-dc', [h('span', 0, text)]);
  const br = (tag, tone, text) => h('div', 'wx-fb', [h('em', tone, tag), text]);
  const ar = cls => h('i', 'wx-ar ' + cls);
  const st = h('div', 'wx-fn st', Fw.row1[0]);
  const m = Fw.row1.slice(1).map(scr), m4 = scr(Fw.m04), m5 = scr(Fw.pay);
  const q1 = dec(Fw.q1), q2 = dec(Fw.q2);
  const y1 = br('Có', 'g', Fw.yes1), n1 = br('Không', 'r', Fw.no1), y2 = br('Có', 'g', Fw.yes2), n2 = br('Không', 'r', Fw.no2);
  const back = h('div', 'wx-fn bk', Fw.back);
  const s1 = h('div', 'wx-sb', [y1, n1]), s2 = h('div', 'wx-sb', [y2, n2, back]);
  const a = [0, 1, 2, 3].map(() => ar('rt'));
  const r1 = [st, m[0], m[1], m[2], m4], r2 = [s2, q2, m5, s1, q1];
  [...r1, ...r2.slice().reverse()].forEach((n, i) => tl.at(n, .3 + i * .36));
  const row1 = h('div', 'wx-fr', [st, tl.at(a[0], .66), m[0], tl.at(a[1], 1.02), m[1], tl.at(a[2], 1.38), m[2], tl.at(a[3], 1.74), m4]);
  const drop = tl.at(h('div', 'wx-drop', [ar('dn')]), 1.9);
  const lf = (t) => tl.at(ar('lf'), t);
  const row2 = h('div', 'wx-fr', [s2, lf(3.54), q2, lf(3.18), m5, lf(2.82), s1, lf(2.46), q1]);
  wfPick(tl, q1, 2.4, 3.2); wfPick(tl, q2, 4, 4.9); wfPick(tl, n2, 5.2, 0);
  tl.at(back, 5.9);
  const win = plain({url: Fw.url, title: Fw.h, sub: Fw.sub, body: [h('div', 'wx-flw', [row1, drop, row2])]});
  wfPick(tl, back, 6.2, 0);
  return wfOut(win, sc, tl, 7.3);
}

/* ---------- 4. the card sort (14 people, 6 of the 12 cards shown), then the tree test (36 people, 4 tasks) ---------- */
export function wxSort(sc, tl) {
  const C = U.sort, R = U.tree;
  const tb = tabs(['Phân nhóm thẻ', 'Thử cây thông tin']);
  const stats = dwStats(C.kpi.map(([l, v]) => ({l, v: String(v)})), tl, .3, .15);
  const t = dwTable([{t: C.cols[0]}, {t: C.cols[1], w: '118px'}, {t: C.cols[2], w: '112px'}],
    C.rows.map(([n, g, tn, c], i) => [n, dwTag(g, tn), ratio(c, C.people, i === C.weak ? 'r' : '')]), tl, {t0: .8, step: .22});
  const v1 = view([sh(C.h, C.sub), stats, t, h('div', 'wx-ft', C.shown)]);
  const kp = dwStats(R.kpi.map(([l, v, s]) => ({l, v: String(v), s})), tl, 4.1, .15);
  const tt = dwTable([{t: R.cols[0]}, {t: R.cols[1], w: '112px'}, {t: R.cols[2], w: '112px'}, {t: R.cols[3], w: '62px', r: 1}],
    R.rows.map(([n, f, d, md], i) => [n, ratio(f, R.people, i === R.weak ? 'r' : ''), ratio(d, R.people, i === R.weak ? 'r' : ''), md]), tl, {t0: 4.6, step: .22});
  const v2 = tl.at(view([sh(R.h, R.sub), kp, tt]), 3.9);
  const win = tool({url: C.url, body: [tb, stk([v1, v2])]}, 'Cấu trúc');
  wfPick(tl, t.rows[C.weak], 2.2, 3.1);
  tl.go(tb.children[1], 3.5, {px: .5, click: true}); flip(tl, 3.8, tb.children[0], tb.children[1]); tl.on(v1, 3.8, 'gone');
  wfPick(tl, tt.rows[R.weak], 6.1, 0);
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 5. wireframes of the three middle screens (cart, address, payment) on a 390 × 844 phone ---------- */
export function wxWire(sc, tl) {
  const W = U.wire, total = W.price + W.ship;
  const hd = t => h('div', 'wx-wh', [ic('back'), t]);
  const wb = t => h('div', 'wx-wb', t);
  const line = (a, b, cls = '') => h('div', 'wx-wr ' + cls, [h('span', 0, a), h('b', 0, b)]);
  const ship = line('Phí giao', vnd(W.ship)), addr = h('div', 'wx-wc on', [h('i', 'wx-rd on'), h('div', 0, [h('b', 0, 'Nguyễn Thu Mai'), h('span', 0, 'Số 1 đường Mẫu, quận Mẫu')]), dwTag('Đã lưu', 'g')]);
  const pay = wb('Đặt hàng');
  const m3 = [hd('Giỏ hàng'), h('div', 'wx-wi', [h('i', 'wx-wimg'), h('div', 0, [h('b', 0, W.item), h('span', 0, vnd(W.price))]), h('em', 'wx-wq', '1')]),
    h('div', 'wx-wm', [h('small', 0, 'Lời nhắn'), h('span', 0, `“${W.msg}”`)]), h('div', 'wx-ws', [line('Tạm tính', vnd(W.price)), ship, line('Tổng', vnd(total), 'tt')]), wb('Tiếp tục')];
  const m4 = [hd('Địa chỉ giao'), addr, h('div', 'wx-wc', [h('i', 'wx-rd'), h('div', 0, [h('b', 0, 'Nhập địa chỉ mới'), h('i', 'wx-ln'), h('i', 'wx-ln s')])]), wb('Tiếp tục')];
  const m5 = [hd('Thanh toán'), h('div', 'wx-wc on', [h('i', 'wx-rd on'), h('div', 0, [h('b', 0, 'Chuyển khoản'), h('span', 0, 'Quét mã sau khi đặt')])]), h('div', 'wx-wc', [h('i', 'wx-rd'), h('div', 0, [h('b', 0, 'Tiền mặt khi nhận')])]), h('div', 'wx-ws', [line('Tổng cộng', vnd(total), 'tt')]), pay];
  const phone = (id, name, kids, k) => tl.at(h('div', 'wx-ph', [h('div', 'wx-pl2', [h('b', 0, id), name]), h('div', 'wx-pf2', kids)]), .4 + k * .4);
  const ps = h('div', 'wx-pw', [phone('M03', 'Giỏ hàng', m3, 0), phone('M04', 'Địa chỉ giao', m4, 1), phone('M05', 'Thanh toán', m5, 2)]);
  const spec = W.spec.map(([k, v], i) => tl.at(h('div', 'wx-spc', [h('small', 0, k), h('b', 0, v)]), 5.8 + i * .2));
  const win = plain({url: W.url, title: W.h, sub: W.sub, body: [ps, h('div', 'wx-sp', spec)]});
  wfPick(tl, ship, 2, 2.9, 'wx-hi'); wfPick(tl, addr, 3.5, 4.4, 'wx-hi'); wfPick(tl, pay, 4.9, 5.7, 'wx-hi');
  return wfOut(win, sc, tl, 7);
}

/* ---------- 6. the four states of the cart screen: loading, empty, network error, with goods ---------- */
export function wxStates(sc, tl) {
  const S = U.st, W = U.wire;
  const sk = (w, hh) => h('i', 'wx-sk', null, {style: `width:${w};height:${hh}`});
  const top = h('div', 'wx-wh', [ic('back'), 'Giỏ hàng']);
  const mid = (icon, tone, t, m, b) => [h('div', 'wx-em', [h('i', 'wx-ei ' + tone, [ic(icon)]), h('b', 0, t), h('span', 0, m)]), b];
  const eb = dwBtn(S.empty.b, 'p'), rb = dwBtn(S.err.b, 'p');
  const body = [
    [sk('100%', '38px'), sk('70%', '9px'), sk('45%', '9px'), sk('100%', '38px'), sk('60%', '9px'), h('i', 'wx-sk btn')],
    mid('bag', '', S.empty.t, S.empty.m, eb),
    mid('warn', 'w', S.err.t, S.err.m, rb),
    [h('div', 'wx-wi', [h('i', 'wx-wimg'), h('div', 0, [h('b', 0, W.item), h('span', 0, vnd(W.price))]), h('em', 'wx-wq', '1')]), h('div', 'wx-wr tt', [h('span', 0, 'Tổng'), h('b', 0, vnd(W.price + W.ship))]), h('div', 'wx-wb', 'Tiếp tục')]];
  const cards = S.list.map((name, i) => tl.at(h('div', 'wx-sc', [h('div', 'wx-sn2', [h('em', 0, String(i + 1)), name]), h('div', 'wx-pf2 sm', [top.cloneNode(true), body[i]])]), .4 + i * .6));
  const win = plain({url: S.url, title: S.h, sub: S.sub, body: [h('div', 'wx-stg', cards)]});
  const msg = cards[2].querySelector('.wx-em span');
  wfPick(tl, cards[0].children[1], 2.9, 3.8, 'wx-hi'); wfPick(tl, eb, 4.2, 5, 'wx-hi'); wfPick(tl, msg, 5.4, 6.4, 'wx-hi'); wfPress(tl, rb, 6.6);
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 7. the five states of a phone field and the six states of the main button ---------- */
export function wxForm(sc, tl) {
  const Fm = U.fm;
  const vals = [];
  const rows = Fm.fields.map(([lab, val, ph, help, kind], i) => {
    const v = h('span', 'wx-iv', kind === 'focus' ? '' : val); vals.push(v);
    const inp = h('div', 'wx-in ' + kind, [kind === 'error' ? ic('warn') : null, kind === 'off' ? ic('lock') : null, v, kind === 'focus' ? h('i', 'wx-cr') : null, ph ? h('span', 'wx-ph2', ph) : null, kind === 'ok' ? ic('ok') : null]);
    return tl.at(h('div', 'wx-fr2', [h('em', 'wx-st', lab), h('div', 'wx-fc2', [inp, h('small', 'wx-hp ' + kind, help)])]), .3 + i * .35);
  });
  const bs = Fm.btn.map((name, i) => h('div', 'wx-bs', [tl.at(h('span', 'wx-bt2 s' + i, [i === 5 ? h('i', 'wx-spin') : null, 'Thêm vào giỏ']), 3.9 + i * .2), h('small', 0, name)]));
  const win = plain({url: Fm.url, title: Fm.h, sub: Fm.sub, body: [h('div', 'wx-fm', [h('div', 'wx-ff', rows), h('div', 'wx-bg', bs)]), tl.at(dwNote(Fm.spec, 'b'), 6.3)]});
  tl.type(vals[1], Fm.fields[1][1], 1.4, 1.1);
  wfPick(tl, rows[1], 1.2, 2.8, 'wx-hi'); wfPick(tl, rows[2], 3, 4.2, 'wx-hi');
  wfPick(tl, bs[3], 5, 5.8, 'wx-hi'); wfPick(tl, bs[4], 5.9, 6.4, 'wx-hi');
  return wfOut(win, sc, tl, 7.3);
}

/* ---------- 8. contrast of the secondary text and of the label of the button, before and after ---------- */
export function wxContrast(sc, tl) {
  const C = U.con, tags = [];
  const grp = C.groups.map(([title, sample, bef, aft], gi) => {
    const cell = (v, ok, t0) => {
      const [ink, bg, r] = v;
      const tile = h('div', 'wx-ct', [h('span', gi ? 'wx-sb2' : 'wx-sx', sample, {style: `color:${ink};background:${bg}`})]);
      const tg = tl.at(h('div', 'wx-cr2', [h('span', 'wx-sw', null, {style: `background:${ink}`}), mono(ink), h('span', 'wx-sw', null, {style: `background:${bg}`}), mono(bg), h('b', 0, `${r}:1`), dwTag(ok ? 'Đạt AA' : 'Chưa đạt', ok ? 'g' : 'r')]), t0 + .7);
      tags.push(tg);
      return tl.at(h('div', 'wx-cc2', [h('small', 0, ok ? 'Sau' : 'Trước'), tile, tg]), t0);
    };
    const t0 = .4 + gi * 3;
    return h('div', 'wx-cg', [h('div', 'wx-cgt', title), h('div', 'wx-cp', [cell(bef, false, t0), cell(aft, true, t0 + 1.5)])]);
  });
  const toks = C.tokens.map(([n, v], i) => tl.at(h('div', 'wx-tk', [v.startsWith('#') ? h('i', 'wx-sw', null, {style: `background:${v}`}) : null, h('span', 0, n), mono(v)]), 6 + i * .15));
  const win = plain({url: C.url, title: C.h, sub: C.sub, body: [dwNote(C.rule, 'b'), h('div', 'wx-cs2', grp), h('div', 'wx-tks', toks)]});
  wfPick(tl, tags[0], 1.4, 2.1, 'wx-hi'); wfPick(tl, tags[1], 2.9, 3.6, 'wx-hi'); wfPick(tl, tags[2], 4.4, 5.1, 'wx-hi'); wfPick(tl, tags[3], 5.7, 6.3, 'wx-hi'); wfPick(tl, toks[0], 6.6, 0, 'wx-hi');
  return wfOut(win, sc, tl, 7.4);
}

/* ---------- 9. the clickable prototype: six frames, the links between them, one link set on a button, the error branch still open ---------- */
export function wxProto(sc, tl) {
  const P = U.proto;
  const frame = ([id, name], i) => {
    const hs = i === P.open ? h('i', 'wx-hs') : null;
    const n = h('div', 'wx-fw', [h('div', 'wx-fp', [h('i', 'wx-fl1'), h('i', 'wx-fl2'), h('i', 'wx-fl3'), h('i', 'wx-fbt', null), hs]), h('small', 0, [h('b', 0, id), ' ' + name])]);
    n.hs = hs; return n;
  };
  const fr = P.frames.map(frame);
  const lk = (label, dir) => h('div', 'wx-lk', [h('small', 0, label), h('i', 'wx-ar ' + dir)]);
  const lks = P.links.map((l, i) => lk(l, i < 3 ? 'rt' : 'lf'));
  const vert = h('div', 'wx-lkv', [h('i', 'wx-ar dn'), h('small', 0, P.links[2])]);
  const err = h('div', 'wx-pe', [ic('warn'), P.err]);
  // grid: 5 columns (frame, link, frame, link, frame), the second row runs right to left
  const cell = (n, col, row, extra) => { n.style.gridColumn = col; n.style.gridRow = row; return n; };
  const nodes = [
    cell(fr[0], 1, 1), cell(lks[0], 2, 1), cell(fr[1], 3, 1), cell(lks[1], 4, 1), cell(fr[2], 5, 1),
    cell(vert, 5, 2), cell(fr[3], 5, 3), cell(lks[3], 4, 3), cell(fr[4], 3, 3), cell(lks[4], 2, 3), cell(fr[5], 1, 3), cell(err, '2 / 5', 4)];
  const order = [0, 1, 2, 3, 4, 6, 7, 8, 9, 10];
  order.forEach((k, i) => tl.at(nodes[k], .3 + i * .25));
  tl.at(vert, 6); tl.at(err, 6.5);
  const status = h('span', 'wx-cn', P.connected.replace('5/6', '4/6'));
  tl.swap(status, [{t: -1, text: P.connected.replace('5/6', '4/6')}, {t: 6.1, text: P.connected}]);
  const empty = h('div', 'wx-pnl-e', 'Chọn một màn hình để đặt liên kết');
  tl.on(empty, 3.4, 'gone');
  const hot = P.hot.map(([a, b], i) => tl.at(h('div', 'wx-hr', [h('small', 0, a), h('b', 0, b)]), 3.6 + i * .4));
  const panel = h('div', 'wx-pnl', [h('div', 'wx-pnt', [ic('link'), 'Tương tác']), empty, h('div', 'wx-pnb', hot)]);
  const win = plain({url: P.url, title: P.h, tools: status, body: [h('div', 'wx-pg', [h('div', 'wx-pc', nodes), panel])]});
  tl.go(fr[P.open], 3.1, {px: .5, click: true}); tl.on(fr[P.open], 3.2, 'cur');
  tl.go(fr[P.open].hs, 5.6, {click: true}); tl.on(fr[P.open].hs, 5.8, 'on');
  wfPick(tl, err, 6.8, 0, 'wx-hi');
  return wfOut(win, sc, tl, 7.3);
}

/* ---------- 10. the test with six people and four tasks: who got through, and what went wrong ---------- */
export function wxTest(sc, tl) {
  const Q = U.ut;
  const stats = dwStats(Q.kpi.map(([l, v, s]) => ({l, v: String(v), s})), tl, .3, .15);
  const head = h('div', 'wx-mh', [h('span'), Array.from({length: Q.people}, (_, i) => h('b', 0, 'P' + (i + 1))), h('em', 0, 'Xong')]);
  const rows = Q.tasks.map(([id, name, res], k) => tl.at(h('div', 'wx-mr' + (k === Q.pick ? ' wk' : ''), [h('span', 'wx-mn', [h('b', 0, id), name]), res.map(x => h('i', x ? 'ok' : 'no', [ic(x ? 'ok' : 'x')])), h('em', 0, `${res.filter(Boolean).length}/${Q.people}`)]), .8 + k * .3));
  const issues = Q.issues.map(([t, n, tn], i) => tl.at(h('div', 'wx-is', [h('span', 0, t), dwTag(n, tn)]), 4 + i * .35));
  const win = tool({url: Q.url, title: Q.h, sub: Q.sub, body: [stats, h('div', 'wx-tg', [h('div', 'wx-mt2', [head, rows]), h('div', 'wx-il', [lb('Vấn đề tìm thấy'), issues])])]}, 'Kết quả');
  wfPick(tl, rows[Q.pick], 3, 4.4, 'cur'); wfPick(tl, issues[0], 5.4, 0, 'cur');
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 11. accessibility: the tree a screen reader reads (two controls have no name), then the check of six screens ---------- */
export function wxA11y(sc, tl) {
  const Y = U.ay, A = Y.audit;
  const tb = tabs([Y.h.split(':')[0], `Rà soát ${A.rows.length} màn hình`]);
  const t = dwTable([{t: Y.cols[0], w: '150px'}, {t: Y.cols[1]}], Y.rows.map(([r, n]) => [mono(r), n || dwTag('Chưa có tên', 'r')]), tl, {t0: .4, step: .2});
  const v1 = view([sh(Y.h, Y.sub), t, tl.at(dwNote(Y.fix, 'b', 'info'), 3.4)]);
  const stats = dwStats([{l: 'Lỗi nghiêm trọng', v: `${A.before[0]} → ${A.after[0]}`}, {l: 'Cảnh báo', v: `${A.before[1]} → ${A.after[1]}`}, {l: 'Đã sửa', v: String(A.fixed), sel: 1}], tl, 4.5, .15);
  const au = dwTable([{t: 'Màn hình'}, {t: 'Nghiêm trọng', w: '84px', r: 1}, {t: 'Cảnh báo', w: '66px', r: 1}, {t: 'Đã sửa', w: '56px', r: 1}],
    A.rows.map(([n, a, b, c]) => [n, a ? dwTag(String(a), 'r') : '0', b ? dwTag(String(b), 'o') : '0', c ? dwTag(String(c), 'g') : '0']), tl, {t0: 5, step: .2});
  const v2 = tl.at(view([sh(A.h, A.sub), stats, au, tl.at(dwNote(A.clean, 'g', 'ok'), 6.6)]), 4.2);
  const win = plain({url: Y.url, body: [tb, stk([v1, v2])]});
  wfPick(tl, t.rows[2], 2, 2.8); wfPick(tl, t.rows[5], 2.9, 3.7);
  tl.go(tb.children[1], 3.9, {px: .5, click: true}); flip(tl, 4.2, tb.children[0], tb.children[1]); tl.on(v1, 4.2, 'gone');
  wfPick(tl, au.rows[4], 6, 0);
  return wfOut(win, sc, tl, 7.4);
}

export const mocks = {wxSit, wxAff, wxSurv, wxFlow, wxSort, wxWire, wxStates, wxForm, wxContrast, wxProto, wxTest, wxA11y};
