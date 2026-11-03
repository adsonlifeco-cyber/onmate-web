// Film kit "cuv": the screens of the Website theo yêu cầu video (a dealer portal built to order): the shared document of requirements with the three questions nobody can answer, the list of stories and one
// story with its conditions, the roles and who may do what, the page that says no and the network panel that shows the server said it first, the swimlane of the main flow, the clickable prototype, the
// tables and their relations, the import of a file checked before it is saved, the interface for the accounting software tried on the test environment, the log of the sync with a retry, the automatic
// test run and the acceptance by real users. Sample data from WEB_SAMPLE.cu of film-universe.js ("Nhà Thơm" is a made-up shop; names, orders and numbers are placeholders; the real tools may look different). Prefix wu-.
import {h, html} from '../film-kit.js';
import {chrome} from './core.js';
import {wfApp, wfIc, wfOut, wfPick, wfPress, wfToast, wfTip} from './wsite.js';
import {dwTable, dwTag, dwNote, dwCard, dwStats, dwBars, dwCode, dwBtn, mono} from './dwin.js';
import {WEB_SAMPLE} from '../film-universe.js';

export const deps = ['wsite', 'dwin', 'atoms'];

const U = WEB_SAMPLE.cu;

// a few icons the libraries do not have
const X = {
  store: 'M20 4H4v2h16V4zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6h1zm-9 4H6v-4h6v4z',
  receipt: 'M18 17H6v-2h12v2zm0-4H6v-2h12v2zm0-4H6V7h12v2zM3 22l1.5-1.5L6 22l1.5-1.5L9 22l1.5-1.5L12 22l1.5-1.5L15 22l1.5-1.5L18 22l1.5-1.5L21 22V2l-1.5 1.5L18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2 4.5 3.5 3 2v20z',
  file: 'M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm-1 7V3.5L18.5 9H13z',
  lock: 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z',
  table: 'M10 10.02h5V21h-5zM17 21h3c1.1 0 2-.9 2-2v-9h-5v11zm3-18H5c-1.1 0-2 .9-2 2v3h19V5c0-1.1-.9-2-2-2zM3 19c0 1.1.9 2 2 2h3V10H3v9z',
  shield: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z',
  minus: 'M19 13H5v-2h14v2z'
};
const ic = k => X[k] ? html(`<svg class="at-i" viewBox="0 0 24 24" aria-hidden="true"><path d="${X[k]}"/></svg>`) : wfIc(k);
const lb = t => h('div', 'wu-lb', t);
const stk = kids => h('div', 'wu-stk', kids);
const view = kids => h('div', 'wu-vw', kids);

// an app window without a menu on the left (the tools of the diagrams and of the test runs)
function plain(o) {
  const top = h('div', 'wf-ap-top', [h('i', 'wf-ap-lg', o.logo || 'N'), h('b', 0, o.brand), h('span', 'wf-fl'), o.prop ? h('span', 'wf-ap-pr', o.prop) : null, h('i', 'wf-ap-av', 'N')]);
  const hd = o.title ? h('div', 'wf-ap-hd', [h('h4', 0, o.title), o.sub ? h('small', 0, o.sub) : null, h('span', 'wf-fl'), o.tools || null]) : null;
  const bd = h('div', 'wf-ap-bd', [hd, o.body]);
  const page = h('div', 'at wf-app', [top, h('div', 'wf-ap-row', [bd])]);
  const win = chrome(o.url, page, 'wf-win', o.tab || o.brand);
  win.bd = bd; win.page = page;
  return win;
}

/* ---------- the situation: the shared document everybody edits, and three questions its lines cannot answer ---------- */
export function wuSit(sc, tl) {
  const O = U.old;
  const av = ['#e8710a', '#1a73e8', '#188038', '#a142f4', '#d93025'], ini = ['L', 'M', 'H', 'T', 'B'];
  const top = h('div', 'wu-dh', [h('i', 'wu-df', [ic('file')]), h('div', 0, [h('b', 0, O.h), h('small', 0, O.meta)]), h('span', 'wf-fl'), h('div', 'wu-avs', av.map((c, i) => h('i', 0, ini[i], {style: `background:${c}`})))]);
  const lines = O.lines.map(([t, k]) => h('p', 'wu-pl' + (k ? ' k' : ''), t));
  const paper = h('div', 'wu-pp', [h('h3', 0, 'Yêu cầu cổng đại lý'), h('small', 0, 'Bản 7 · tháng 10/2026'), lines]);
  const asks = O.asks.map((q, i) => tl.at(h('div', 'wu-cq', [h('i', 0, '?'), h('span', 0, q)]), 1.7 + i * 1.7));
  const win = plain({url: O.url, brand: 'Tài liệu', logo: 'T', tab: O.h, body: [top, h('div', 'wu-dg', [paper, h('div', 'wu-cc', asks)])]});
  const pick = [1, 2, 4];
  pick.forEach((li, i) => wfPick(tl, lines[li], 1.1 + i * 1.7, 2.7 + i * 1.7));
  return wfOut(win, sc, tl, 6.4);
}

/* ---------- 1. the requirements: the stories of round 1 and one story opened with its conditions ---------- */
export function wuReq(sc, tl) {
  const R = U.req, S = R.story;
  const stats = dwStats(R.kpi.map(([l, v]) => ({l, v: String(v)})), tl, .3, .15);
  const tone = p => (p === 'Phải có' ? 'b' : p === 'Nên có' ? 'o' : '');
  const t = dwTable([{t: R.cols[0], w: '58px'}, {t: R.cols[1]}, {t: R.cols[2], w: '64px'}, {t: R.cols[3], w: '66px'}],
    R.rows.map(([id, s, p, c]) => [mono(id), s, dwTag(p, tone(p)), c === 'Chưa viết' ? dwTag(c, 'r') : c]), tl, {t0: .8, step: .22});
  const foot = h('div', 'wu-ft', `Hiển thị ${R.rows.length} trên ${R.stories[0]} câu chuyện của đợt 1`);
  const v1 = view([stats, t, foot]);
  const as = S.as.map(([x, k]) => h('span', k ? 'wu-hl' : '', x));
  as.forEach((n, i) => { if (S.as[i][1]) tl.on(n, 3.5 + i * .4, 'on'); });
  const oks = S.ok.map((x, i) => tl.at(h('div', 'wu-ck', [ic('ok'), h('span', 0, x)]), 4.7 + i * .4));
  const nos = S.no.map((x, i) => tl.at(h('div', 'wu-ck no', [ic('minus'), h('span', 0, x)]), 6.3 + i * .25));
  const meta = S.meta.map(([a, b]) => h('div', 'wu-mt', [h('small', 0, a), h('b', 0, b)]));
  const side = h('div', 'wu-sd', [h('div', 'wu-mc', meta), tl.at(dwNote(R.scope, 'g', 'ok'), 6.2)]);
  const v2 = tl.at(view([h('div', 'wu-sh', [h('span', 'wu-bk', [ic('right')]), h('b', 0, S.h), dwTag(S.meta[0][1], 'g')]),
    h('div', 'wu-sg2', [h('div', 'wu-sm', [h('p', 'wu-as', as), h('div', 'wu-lb', S.okHead), oks, h('div', 'wu-lb', S.noHead), nos]), side])]), 3);
  const win = wfApp({url: R.url, brand: R.brand, logo: R.logo, prop: R.prop, nav: R.nav, active: 'Yêu cầu', title: R.h, sub: R.sub, body: stk([v1, v2])});
  wfPick(tl, t.rows[0], .9, 0); tl.go(t.rows[R.pick], 2.1, {px: .3, click: true}); tl.on(t.rows[R.pick], 2.2, 'cur'); tl.on(v1, 2.9, 'gone');
  wfPick(tl, as[1], 3.4, 4.3); wfPick(tl, oks[0], 5, 5.8); wfPick(tl, oks[2], 5.9, 6.4);
  return wfOut(win, sc, tl, 7.4);
}

/* ---------- 2. the roles: five of them, then who may do what ---------- */
export function wuRoles(sc, tl) {
  const R = U.roles, P = R.perm;
  const tabs = h('div', 'wu-tabs', R.tabs.map((x, i) => h('span', i ? '' : 'on', x)));
  const cards = R.list.map(([i, n, c, job, sc2], k) => tl.at(h('div', 'wu-rl', [h('i', 'wu-ri', [ic(i)]), h('div', 'wu-rt', [h('b', 0, [n, h('em', 0, `${c} người`)]), h('span', 0, job)]), h('span', 'wu-rs', [R.see + ': ', h('b', 0, sc2)])]), .4 + k * .25));
  const dash = x => (x === '—' ? h('span', 'wu-dm', x) : x);
  const t = dwTable(P.cols.map((x, i) => (i ? {t: x, r: 1} : {t: x, w: '128px'})), P.rows.map(r => r.map((x, i) => (i ? dash(x) : x))), tl, {t0: 3.5, step: .2});
  const v1 = view(cards);
  const v2 = tl.at(view([dwCard(null, t, {cls: 'wu-flat'}), tl.at(dwNote(P.note, ''), 5.9)]), 3.3);
  const win = wfApp({url: R.url, brand: R.brand, logo: R.logo, prop: R.prop, nav: R.nav, active: 'Vai trò', title: R.h, sub: R.sub, body: [tabs, stk([v1, v2])]});
  wfPick(tl, cards[0], 1.7, 2.4);
  tl.go(tabs.children[1], 2.8, {px: .5, click: true}); tl.on(tabs.children[0], 3, 'un'); tl.on(tabs.children[1], 3, 'on'); tl.on(v1, 3.1, 'gone');
  wfPick(tl, t.rows[P.pick], 4.7, 0); tl.go(t.cell(P.pick, 2), 5.3, {px: .5}); tl.on(t.cell(P.pick, 2), 5.4, 'okc');
  return wfOut(win, sc, tl, 7);
}

/* ---------- 3. the page that says no, and the network panel where the server said it first ---------- */
export function wu403(sc, tl) {
  const D = U.deny;
  const card = tl.at(h('div', 'wu-dn', [h('i', 'wu-dl', [ic('lock')]), h('div', 0, [h('b', 0, D.t), h('span', 0, D.m), dwBtn(D.btn, 'p')])]), .4);
  const t = dwTable([{t: D.net[1]}, {t: D.net[2], w: '100px'}], D.reqs.map(([r, s, bad]) => [mono(r), dwTag(s, bad ? 'r' : 'g')]), tl, {t0: 3.1, step: .35});
  const code = dwCode(D.body, tl, 4.5, .3);
  const dv = tl.at(h('div', 'wu-dv', [h('div', 'wu-dt', ['Phần tử', 'Bảng điều khiển', D.net[0], 'Ứng dụng'].map(x => h('span', x === D.net[0] ? 'on' : '', x))),
    h('div', 'wu-dg2', [t, h('div', 'wu-dp', [h('small', 0, 'Phản hồi'), code])])]), 2.7);
  const win = wfApp({url: D.url, brand: D.brand, logo: D.logo, prop: D.prop, nav: D.nav, active: D.active, title: D.h, body: [card, dv, tl.at(dwNote(D.log, 'b'), 6.1)]});
  wfPick(tl, card, 1.1, 2.4);
  tl.go(t.rows[0], 3.9, {px: .3, click: true}); tl.on(t.rows[0], 4, 'cur');
  return wfOut(win, sc, tl, 7);
}

/* ---------- 4. the swimlane of the main flow, then the states of an order ---------- */
export function wuLane(sc, tl) {
  const L = U.lane;
  const cells = L.lanes.map(() => Array.from({length: L.cols}, () => h('div', 'wu-lc')));
  const nodes = [];
  L.steps.forEach(([l, c, text, kind], k) => {
    const node = h('span', 'wu-nd' + (kind ? ' ' + kind : ''), text);
    const [pl] = k ? L.steps[k - 1] : [l];
    const sw = h('div', 'wu-sw', [k ? h('i', 'wu-ar ' + (pl === l ? 'rt' : 'dn')) : null, node]);
    cells[l][c].append(sw); tl.at(sw, .5 + k * .5); nodes.push(node);
  });
  const dec = L.steps.findIndex(s => s[3] === 'dc'), dl = L.steps[dec][0], dc = L.steps[dec][1];
  const back = h('span', 'wu-bkc', L.back), up = h('i', 'wu-ar up'), lf = h('i', 'wu-ar lf');
  const bs = h('div', 'wu-sw', [up, back]); cells[dl][dc - 1].append(bs); cells[dl][dc].firstChild.append(lf);
  tl.at(bs, 5.9); tl.at(lf, 5.9);
  const grid = h('div', 'wu-gd', L.lanes.map((n, i) => [h('div', 'wu-ll', n), cells[i]]), {style: `--c:${L.cols}`});
  const states = L.states.map((s, i) => tl.at(h('span', 'wu-sc', s), 4.3 + i * .22));
  const win = plain({url: L.url, brand: L.brand, logo: L.logo, prop: L.prop, title: L.h, sub: L.sub, body: [grid, h('div', 'wu-ss', [h('b', 0, 'Trạng thái của đơn'), states])]});
  wfPick(tl, nodes[dec], 2.4, 3.3); wfPick(tl, nodes[nodes.length - 1], 3.9, 4.6); wfPick(tl, back, 6.1, 0);
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 5. the clickable prototype of "send the order": three screens and the branch for an error ---------- */
export function wuProto(sc, tl) {
  const P = U.proto;
  const btns = [];
  const frames = P.screens.map((s, i) => {
    const b = dwBtn(s.btn, 'p'); btns.push(b);
    const body = [h('div', 'wu-pt', s.t), s.ok ? h('div', 'wu-po', [ic('ok'), s.ok]) : null, s.lines.map(([a, v], j) => h('div', 'wu-pr' + (j === s.lines.length - 1 && P.screens[0] === s ? ' tt' : ''), [h('span', 0, a), h('b', 0, v)])), b];
    return h('div', 'wu-pf', body);
  });
  const ar = P.arrows.map(a => h('div', 'wu-pa', [h('small', 0, a), h('i')]));
  const err = h('div', 'wu-pe', [h('b', 0, P.err.t), h('span', 0, P.err.m)]);
  tl.at(frames[1], 2.8); tl.at(ar[0], 2.5); tl.at(frames[2], 4.9); tl.at(ar[1], 4.6); tl.at(err, 5.9);
  const grid = h('div', 'wu-pg', [frames[0], ar[0], frames[1], ar[1], frames[2], err]);
  const win = plain({url: P.url, brand: P.brand, logo: P.logo, prop: P.prop, title: P.h, sub: P.sub, body: [grid]});
  tl.at(frames[0], .4);
  wfPress(tl, btns[0], 2); wfPress(tl, btns[1], 4.1);
  wfPick(tl, err, 6.1, 0);
  return wfOut(win, sc, tl, 7);
}

/* ---------- 6. the tables and how they hang together ---------- */
export function wuErd(sc, tl) {
  const E = U.erd, T = E.tables;
  const POS = {dai_ly: [1, 1], don_hang: [1, 3], dong_don: [1, 5], nguoi_dung: [3, 1], san_pham: [3, 5]};
  const cards = {};
  const card = (name, k) => {
    const rows = T[name].map(([c, ty, key]) => h('div', 'wu-er', [h('span', 'wu-ec', c), h('small', 0, ty), key ? h('em', 'wu-ek ' + key.toLowerCase(), key) : null]));
    const n = h('div', 'wu-tc', [h('div', 'wu-th', [ic('table'), name]), rows], {style: `grid-row:${POS[name][0]};grid-column:${POS[name][1]}`});
    n.rows = rows; tl.at(n, .4 + k * .35); cards[name] = n; return n;
  };
  const tcs = Object.keys(T).map(card);
  const links = E.rels.map(([a, b], k) => {
    const [ra, ca] = POS[a], [rb, cb] = POS[b], horiz = ra === rb, rev = horiz ? ca > cb : ra > rb;
    const n = h('div', 'wu-lk ' + (horiz ? 'h' : 'v'), [h('b', 0, rev ? 'N' : '1'), h('i'), h('b', 0, rev ? '1' : 'N')], {style: `grid-row:${(ra + rb) / 2};grid-column:${(ca + cb) / 2}`});
    return tl.at(n, 2.3 + k * .3);
  });
  const note = tl.at(dwNote(E.note, 'b'), 5.7);
  const win = wfApp({url: E.url, brand: E.brand, logo: E.logo, prop: E.prop, nav: E.nav, active: E.active, title: E.h, sub: E.sub, body: [h('div', 'wu-eg', [tcs, links]), note]});
  const fk = cards.don_hang.rows.findIndex(r => r.textContent.startsWith('dai_ly_id'));
  wfPick(tl, cards.don_hang.rows[fk], 3.6, 4.9); tl.on(cards.dai_ly.rows[0], 3.7, 'cur'); tl.on(cards.dai_ly.rows[0], 4.9, 'off');
  const pr = cards.dong_don.rows.findIndex(r => r.textContent.startsWith('don_gia'));
  wfPick(tl, cards.dong_don.rows[pr], 5.1, 0);
  return wfOut(win, sc, tl, 7);
}

/* ---------- 7. the import of a file: match the columns, check everything, nothing is saved yet ---------- */
export function wuImport(sc, tl) {
  const I = U.imp, bad = I.total - I.valid;
  const steps = I.steps.map((x, i) => h('span', 'wu-sp' + (i < 1 ? ' dn' : i === 1 ? ' on' : ''), [h('i', 0, String(i + 1)), x]));
  tl.on(steps[1], 3.8, 'dn'); tl.on(steps[2], 3.8, 'on');
  const sub = h('span', 0, ''); tl.swap(sub, [{t: -1, text: I.sub}, {t: 3.8, text: I.sub2}]);
  const btn = dwBtn(I.btn, 'p');
  tl.swap(btn, [{t: -1, text: I.btn}, {t: 3.8, text: `Tải ${bad} dòng lỗi`}]);
  const tools = h('div', 'wu-tl', [h('small', 0, I.hint), btn]);
  const map = dwTable([{t: I.cols[0]}, {t: I.cols[1]}, {t: I.cols[2], w: '124px'}], I.map.map(([c, v, f]) => [c, mono(v), h('span', 'wu-sel' + (f ? '' : ' dim'), [f || I.skip, ic('down')])]), tl, {t0: 1, step: .25});
  const file = tl.at(h('div', 'wu-fl', [ic('file'), h('b', 0, I.file[0]), h('small', 0, I.file[1])]), .4);
  const v1 = view([h('div', 'wu-lb', I.mapH), file, map]);
  const max = Math.max(...I.errs.map(e => e[1]));
  const bars = dwBars(I.errs.map(([l, n, tn]) => [l, Math.round(n / max * 100), String(n), tn]), tl, 4.6, .22);
  const stats = dwStats([{l: I.kpi[0], v: String(I.total)}, {l: I.kpi[1], v: String(I.valid)}, {l: I.kpi[2], v: String(bad), sel: 1}], tl, 4.1, .2);
  const rows = dwTable([{t: I.rowCols[0], w: '40px'}, {t: I.rowCols[1], w: '88px'}, {t: I.rowCols[2]}, {t: I.rowCols[3]}], I.rows.map(r => [r[0], mono(r[1]), r[2], r[3]]), tl, {t0: 5.3, step: .22});
  const v2 = tl.at(view([stats, dwCard(I.errH, bars, {cls: 'wu-flat'}), rows]), 3.9);
  const win = wfApp({url: I.url, brand: 'Quản trị dữ liệu', logo: 'D', prop: 'Cổng đại lý (mẫu)', nav: U.erd.nav, active: 'Nhập tệp', title: I.h, sub, tools, body: [h('div', 'wu-spr', steps), stk([v1, v2])]});
  tl.on(v1, 3.8, 'gone');
  wfPick(tl, map.rows[4], 2.4, 3.1); wfPress(tl, btn, 3.4);
  wfPick(tl, rows.rows[0], 6, 0);
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 8. the interface for the accounting software, tried on the test environment ---------- */
export function wuApi(sc, tl) {
  const A = U.api;
  const btn = dwBtn(A.btn, 'p');
  const bar = tl.at(h('div', 'wu-ab', [h('span', 'wu-mm', A.method), h('span', 'wu-ep', A.endpoint), btn]), .2);
  const head = dwCode(A.head, tl, .6, .18), body = dwCode(A.body, tl, 1.5, .2);
  const out = dwCode(A.out, tl, 5.1, .2);
  const res = tl.at(h('div', 'wu-rr', [dwTag(A.res[0], 'g'), h('small', 0, A.res[1])]), 4.5);
  const win = wfApp({url: A.url, brand: A.brand, logo: A.logo, prop: A.prop, nav: A.nav, active: A.active, body: [bar, lb(A.headH), head, lb(A.bodyH), body, lb(A.resH), h('div', 'wu-rs2', [res, out])]});
  wfPick(tl, body.rows[1], 2.5, 3.2); wfPress(tl, btn, 3.8);
  tl.go(head.rows[2], 6, {px: .4}); tl.on(head.rows[2], 6.1, 'cur'); win.bd.append(wfTip(A.tip, tl, 6.2, 'right:18px;top:94px'));
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 9. the log of the sync with the accounting software: one order tried again and it goes through ---------- */
export function wuSync(sc, tl) {
  const Y = U.sync, K = Y.pick;
  const stats = dwStats(Y.kpi.map(([l, v]) => ({l, v: String(v)})), tl, .3, .15);
  const tags = [], tries = [];
  const t = dwTable(Y.cols.map((x, i) => (i === 0 ? {t: x, w: '48px'} : i === 1 ? {t: x, w: '70px'} : i === 2 ? {t: x} : i === 3 ? {t: x, w: '100px'} : {t: x, r: 1, w: '56px'})),
    Y.rows.map(([g, o, to, r, tn, n]) => { const tg = dwTag(r, tn); tags.push(tg); tries.push(n); return [g, mono(o), to, tg, n]; }), tl, {t0: .8, step: .2});
  tl.swap(tags[K], [{t: -1, text: Y.rows[K][3]}, {t: 4.1, text: Y.done[0]}]); tl.on(tags[K], 4.1, 'g2');
  tl.swap(t.cell(K, 4), [{t: -1, text: Y.rows[K][5]}, {t: 4.1, text: Y.done[1]}]);
  Y.after.forEach((v, i) => { const b = stats.tiles[i].children[1]; tl.swap(b, [{t: -1, text: String(Y.kpi[i][1])}, {t: 4.3, text: String(v)}]); if (v !== Y.kpi[i][1]) { tl.on(stats.tiles[i], 4.3, 'sel'); tl.on(stats.tiles[i], 5.6, 'off'); } });
  const btn = tl.at(dwBtn(Y.retry, 'p'), 2.6);
  const win = wfApp({url: Y.url, brand: U.roles.brand, logo: U.roles.logo, prop: U.roles.prop, nav: U.roles.nav, active: 'Tích hợp', title: Y.h, sub: Y.sub, tools: btn, body: [stats, t, tl.at(dwNote(Y.note, 'b'), 5.8)]});
  tl.go(t.rows[K], 2.2, {px: .3}); tl.on(t.rows[K], 2.3, 'cur'); tl.on(t.rows[K], 4.6, 'off');
  wfPress(tl, btn, 3.5);
  wfPick(tl, t.rows[3], 6, 0);
  return wfOut(win, sc, tl, 7);
}

/* ---------- 10. the automatic run after a change: the third stage fails on two cases and the fourth is skipped ---------- */
export function wuCi(sc, tl) {
  const C = U.ci;
  const stage = ([name, val, st], i) => {
    const sm = h('small', 0, val);
    const n = h('div', 'wu-sg ' + (st === 'ok' ? 'ok' : st === 'skip' ? 'wait' : 'run'), [h('i', 0, [h('u', 'a', [ic(st === 'ok' ? 'ok' : st === 'skip' ? 'minus' : 'sync')]), h('u', 'b', [ic(st === 'bad' ? 'x' : 'skip')])]), h('div', 0, [h('b', 0, name), sm])]);
    n.sm = sm; tl.at(n, .4 + i * .45); return n;
  };
  const sg = C.stages.map(stage);
  const bad = C.stages.findIndex(s => s[2] === 'bad'), skip = C.stages.findIndex(s => s[2] === 'skip');
  tl.swap(sg[bad].sm, [{t: -1, text: 'Đang chạy'}, {t: 2.9, text: C.stages[bad][1]}]); tl.on(sg[bad], 2.9, 'bad');
  tl.swap(sg[skip].sm, [{t: -1, text: 'Chờ'}, {t: 3.2, text: C.stages[skip][1]}]); tl.on(sg[skip], 3.2, 'skip');
  const pipe = h('div', 'wu-pp2', sg.map((n, i) => [i ? h('span', 'wu-chev', '›') : null, n]));
  const log = dwCode(C.log, tl, 3.6, .35);
  const stats = dwStats(C.kpi.map(([l, v]) => ({l, v})), tl, 5.2, .18);
  const lg = tl.at(h('div', 'wu-lg', [h('div', 'wu-lb', `${C.stages[bad][0]} · nhật ký lỗi`), log]), 3.4);
  const win = plain({url: C.url, brand: C.brand, logo: C.logo, prop: C.prop, title: C.h, sub: C.sub, body: [pipe, lg, stats, tl.at(dwNote(C.note, 'b'), 6.2)]});
  tl.go(sg[bad], 2.3, {px: .5, click: true}); tl.on(sg[bad], 2.4, 'cur');
  wfPick(tl, log.rows[0], 4.2, 5); wfPick(tl, stats.tiles[2], 5.6, 0);
  return wfOut(win, sc, tl, 7);
}

/* ---------- 11. the acceptance by real users: 26 approved, 4 to fix, and the comment of one of them ---------- */
export function wuUat(sc, tl) {
  const Z = U.uat;
  const stats = dwStats(Z.kpi.map(([l, v]) => ({l, v: String(v)})), tl, .3, .15);
  const t = dwTable([{t: Z.cols[0]}, {t: Z.cols[1], w: '84px'}, {t: Z.cols[2], w: '44px'}, {t: Z.cols[3], w: '88px'}], Z.rows.map(([f, w, d, r, tn]) => [f, w, d, dwTag(r, tn)]), tl, {t0: .8, step: .22});
  const [who, when, text] = Z.cm;
  const cm = tl.at(h('div', 'wu-cm', [h('i', 'wu-av2', who[0]), h('div', 0, [h('b', 0, who), h('small', 0, when), h('p', 0, text)])]), 3.6);
  const btn = tl.at(dwBtn('Tạo việc sửa', 'p'), 4.8);
  const win = wfApp({url: Z.url, brand: Z.brand, logo: Z.logo, prop: Z.prop, nav: Z.nav, active: Z.active, title: Z.h, sub: Z.sub, tools: btn, body: [stats, t, cm]});
  tl.go(t.rows[Z.pick], 2.4, {px: .3, click: true}); tl.on(t.rows[Z.pick], 2.5, 'cur'); tl.on(t.rows[Z.pick], 4.4, 'off');
  tl.on(stats.tiles[2], 3, 'sel'); tl.on(stats.tiles[2], 4.4, 'off');
  wfPick(tl, cm, 3.9, 4.5); wfPress(tl, btn, 5.3); win.bd.append(wfToast(Z.todo, tl, 5.8));
  return wfOut(win, sc, tl, 7);
}

export const mocks = {wuSit, wuReq, wuRoles, wu403, wuLane, wuProto, wuErd, wuImport, wuApi, wuSync, wuCi, wuUat};
