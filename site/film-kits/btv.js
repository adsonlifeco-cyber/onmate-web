// Film kit "btv": the screens of the maintenance video (the monthly care of the website of a made-up shop): the group chat on the morning the site does not open, the Drive folder of the copies,
// the restore test on the staging copy, the updates with their changelog and the log of the month, the file scan, the security counters and the blocked logins, the monitoring points and who is told,
// the report of the uptime, the error log of the hosting, the timeline of one incident, the monthly report as a page to read, and the board of the tasks with six periods of trend. Sample data from
// WEB_SAMPLE.bt of film-universe.js ("Nhà Thơm" is a made-up shop; every figure is a placeholder; the real tools may look different). Prefix wt-.
import {h, nf} from '../film-kit.js';
import {chrome} from './core.js';
import {wfApp, wfIc, wfOut, wfPick, wfPress} from './wsite.js';
import {dwTable, dwTag, dwStats, dwBtn, dwNote, mono, dic} from './dwin.js';
import {WEB_SAMPLE} from '../film-universe.js';

export const deps = ['wsite', 'dwin', 'atoms'];

const B = WEB_SAMPLE.bt, T = B.tool, U = B.up, WP = WEB_SAMPLE.wp;

const fl = () => h('span', 'wt-fl');
const stk = kids => h('div', 'wt-stk', kids);
const view = kids => h('div', 'wt-vw', kids);
const sh = (t, s) => h('div', 'wt-sh', [h('b', 0, t), s ? h('small', 0, s) : null]);
const tabs = list => h('div', 'wt-tabs', list.map((x, i) => h('span', i ? '' : 'on', x)));
const flip = (tl, t, tb, v1) => { tl.go(tb.children[1], t - .3, {px: .5, click: true}); tl.on(tb.children[0], t, 'un'); tl.on(tb.children[1], t, 'on'); tl.on(v1, t, 'gone'); };
const ap = w => (w.classList.add('wt-ap'), w);
const tool = (o, active) => ap(wfApp({url: o.url, brand: T.brand, logo: T.logo, prop: T.prop, nav: T.nav, active, title: o.title, sub: o.sub, tools: o.tools, body: o.body, tab: o.tab}));
const mon = (o, active) => ap(wfApp({url: o.url, brand: U.brand, logo: U.logo, prop: U.prop, nav: U.nav, active, title: o.title, sub: o.sub, tools: o.tools, body: o.body, tab: o.tab}));
// the nav item that is current can change during the scene
const swapNav = (win, tl, from, to, t, h4, sub) => {
  win.nav.classList.add('wt-nv');
  const nav = [...win.nav.children];
  tl.on(nav[from], t, 'un'); tl.on(nav[to], t, 'cur');
  tl.swap(win.bd.querySelector('.wf-ap-hd h4'), [{t: -1, text: h4[0]}, {t, text: h4[1]}]);
  tl.swap(win.bd.querySelector('.wf-ap-hd small'), [{t: -1, text: sub[0]}, {t, text: sub[1]}]);
  return nav;
};
const pc = (a, b, d = 2) => (a / b * 100).toFixed(d).replace('.', ',');
const dot = tone => h('i', 'wt-dt ' + tone);

// the made-up WordPress admin of the site (admin bar, dark menu), with the menu item of one plugin
function wp(o) {
  const nav = ['Bảng tin', 'Bài viết', 'Trang', 'Giao diện', 'Plugin', o.item, 'Công cụ', 'Cài đặt'];
  const bar = h('div', 'wt-wb', [h('i', 'wt-ww', 'W'), h('span', 0, [wfIc('home'), WP.site]), fl(), h('span', 0, ['Chào, ', WP.me])]);
  const mn = h('div', 'wt-wn', nav.map(l => h('div', 'wt-wi' + (l === o.item ? ' here' : ''), l)));
  const bd = h('div', 'wt-wd', [h('h1', 0, o.title), h('small', 0, o.sub), o.body]);
  const page = h('div', 'at wt-wp', [bar, h('div', 'wt-wr', [mn, bd])]);
  const win = chrome(o.url, page, 'wt-win', `${o.title} ‹ ${WP.site} — WordPress`);
  win.bd = bd;
  return win;
}

/* ---------- the situation: the group chat of the shop on the morning the site does not open, and three questions nobody can answer ---------- */
export function wtSit(sc, tl) {
  const S = B.sit, who = [...new Set(S.msgs.map(m => m[0]))], hue = n => ['#e8710a', '#1a73e8', '#188038', '#a142f4'][who.indexOf(n) % 4];
  const rail = h('div', 'wt-zr', [h('i', 'lg', 'Z'), ...['chat', 'people', 'bell'].map((k, i) => h('i', i ? '' : 'on', [wfIc(k)])), fl(), h('i', 0, [wfIc('gear')])]);
  const conv = (n, m, t, c, on) => h('div', 'wt-zc' + (on ? ' on' : ''), [h('i', 'wt-za', n[0], {style: `background:${c}`}), h('div', 0, [h('b', 0, n), h('small', 0, m)]), h('em', 0, t)]);
  const list = h('div', 'wt-zl', [h('div', 'wt-zq', [wfIc('search'), 'Tìm kiếm']), conv(S.group, S.msgs[3][2], S.msgs[3][1], '#0068ff', 1), conv('Nhà Thơm · bán hàng', 'Chị Lan Anh: đã chốt đơn', '07:40', '#188038'), conv('Nhà Thơm · giao hàng', 'Đơn chiều nay đã giao', 'Hôm qua', '#e8710a')]);
  const head = h('div', 'wt-zh', [h('i', 'wt-za', S.group[0], {style: 'background:#0068ff'}), h('div', 0, [h('b', 0, S.group), h('small', 0, [wfIc('people'), `${S.members} thành viên`])]), fl(), wfIc('search'), wfIc('video')]);
  const msgs = S.msgs.map(([n, t, x], i) => tl.at(h('div', 'wt-zm', [h('i', 'wt-zv', n[0], {style: `background:${hue(n)}`}), h('div', 'wt-zb', [h('small', 0, n), h('span', 0, x), h('em', 0, t)])]), .3 + i * .55));
  const inp = h('div', 'wt-zi', [wfIc('image'), wfIc('link'), h('span', 0, `Nhập @, tin nhắn tới ${S.group}`), fl(), wfIc('smile'), wfIc('send')]);
  const chat = h('div', 'wt-zk', [head, h('div', 'wt-zs', [h('div', 'wt-zd', [h('span', 0, S.day)]), msgs]), inp]);
  const asks = S.asks.map((q, i) => tl.at(h('div', 'wt-cq', [h('i', 0, '?'), h('span', 0, q)]), 4.5 + i * .7));
  const win = chrome(S.url, h('div', 'at wt-zalo', [rail, list, chat, h('div', 'wt-cc', asks)]), 'wt-win', 'Zalo');
  S.pick.forEach((mi, i) => wfPick(tl, msgs[mi], 2.4 + i * 1.1, 3.4 + i * 1.1));
  return wfOut(win, sc, tl, 6.4);
}

/* ---------- 1. the Drive folder of the copies: 28 files = 14 databases + 14 file copies, the folder belongs to the shop and is shared with two people ---------- */
export function wtDrive(sc, tl) {
  const D = B.drive, ty = {sql: 'SQL', zip: 'ZIP', doc: 'W'};
  const top = h('div', 'wt-dt0', [h('b', 'wt-dl', 'Drive'), h('div', 'wt-dsr', [wfIc('search'), 'Tìm trong Drive']), fl(), h('i', 'wt-dav', 'N')]);
  const side = h('div', 'wt-dsb', [h('span', 'wt-dnew', [wfIc('plus'), 'Mới']), ...['Drive của tôi', 'Được chia sẻ với tôi', 'Gần đây', 'Thùng rác'].map((t, i) => h('div', i ? '' : 'on', t))]);
  const crumbs = h('div', 'wt-dcr', D.crumbs.map((c, i) => h('span', i === D.crumbs.length - 1 ? 'last' : '', c)));
  const who = h('div', 'wt-dsh', [h('div', 'wt-dpp', D.people.map(([l], i) => h('i', 'wt-dav p' + i, l))), h('span', 'wt-dbtn', [wfIc('people'), 'Chia sẻ'])]);
  const share = tl.at(h('div', 'wt-dsn', [wfIc('ok'), D.share]), 2.7);
  const row = (cells, cls) => h('div', 'wt-dr ' + cls, cells);
  const rows = D.rows.map(([t, n, o, d, s], i) => tl.at(row([h('span', 'wt-df', [h('i', 'wt-fi ' + t, ty[t]), n]), h('span', 0, o), h('span', 0, d), h('span', 'r', s)], ''), .4 + i * .22));
  const more = tl.at(row([h('span', 'wt-df mu', `… và ${D.total - D.rows.length} tệp khác`), h('span'), h('span'), h('span')], 'mr'), 1.7);
  const chips = tl.at(h('div', 'wt-dch', [`${D.total} tệp`, `${D.db} bản cơ sở dữ liệu`, `${D.files} bản tệp`, `Giữ ${D.keep} bản gần nhất mỗi loại`].map((t, i) => h('span', i ? '' : 'b', t))), 3.4);
  const note = tl.at(dwNote(D.note, 'b', 'info'), 4.4);
  const main = h('div', 'wt-dm', [h('div', 'wt-dhd', [crumbs, fl(), who]), share, h('div', 'wt-dtb', [row(['Tên', 'Chủ sở hữu', 'Sửa đổi lần cuối', 'Kích cỡ'].map((t, i) => h('span', i === 3 ? 'r' : '', t)), 'hd'), rows, more]), chips, note]);
  const win = chrome(D.url, h('div', 'at wt-drv', [top, h('div', 'wt-dbd', [side, main])]), 'wt-win', D.crumbs[2] + ' - Google Drive');
  wfPick(tl, rows[D.pick[0]], 1.9, 2.8); wfPick(tl, rows[D.pick[1]], 3.3, 4.3);
  tl.go(who, 2.6, {px: .5}); tl.on(who, 2.7, 'cur'); tl.on(who, 3.5, 'off');
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 2. the restore test on the staging copy: pick a copy, pick the target, start, then four steps in 18 minutes ---------- */
export function wtRest(sc, tl) {
  const R = B.rest, radio = (t, s) => h('div', 'wt-rd', [h('i', 'wt-rb'), h('div', 0, [h('b', 0, t), h('small', 0, s)])]);
  const copies = R.copies.map(c => radio(...c)), tos = R.to.map(c => radio(...c));
  const btn = h('span', 'wt-wb2 p', R.btn);
  const clock = h('b', 'wt-clk', '00:00');
  const times = [3.3, 4.1, 5.7, 6.4, 7.0], mins = R.steps.reduce((a, s, i) => (a.push((a[i] || 0) + s[2]), a), [0]);
  tl.swap(clock, mins.map((m, i) => ({t: i ? times[i] : -1, text: `00:${String(m).padStart(2, '0')}`})));
  const steps = R.steps.map(([n, s, m], i) => {
    const r = tl.at(h('div', 'wt-ps', [h('i', 'wt-pi', [dic('ok')]), h('div', 0, [h('b', 0, n), h('small', 0, s)]), h('span', 'wt-pt', [h('u')]), h('em', 0, `${m} phút`)]), 3.1);
    tl.on(r, times[i], 'run'); tl.on(r, times[i + 1], 'done');
    return r;
  });
  const prog = tl.at(h('div', 'wt-wbx', [h('h2', 0, ['Đang khôi phục ', mono('staging.nhathom.example'), fl(), h('span', 'wt-el', ['Đã chạy ', clock])]), h('div', 'wt-wx', steps)]), 3);
  const done = tl.at(h('div', 'wt-wnt', [wfIc('ok'), h('span', 0, `Xong sau ${R.total} phút. ${R.done}`)]), 7.0);
  const win = wp({url: R.url, item: 'Sao lưu', title: R.h, sub: R.sub, body: [h('div', 'wt-two', [h('div', 'wt-wbx', [h('h2', 0, '1. Chọn bản sao lưu'), h('div', 'wt-wx', copies)]), h('div', 'wt-wbx', [h('h2', 0, '2. Khôi phục tới'), h('div', 'wt-wx', tos)])]), h('div', 'wt-wbr', [btn]), prog, done]});
  const pick = (n, t) => { tl.go(n, t, {px: .3, click: true}); tl.on(n, t + .1, 'sel'); };
  pick(copies[0], .8); pick(tos[0], 1.7); wfPress(tl, btn, 2.6);
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 3. the updates: two wait, the changelog of one of them, then the log of the month (7 = 6 passed + 1 put back) ---------- */
export function wtUpd(sc, tl) {
  const Q = B.upd, C = Q.card, tb = tabs(Q.tabs);
  const wt = dwTable([{t: 'Thành phần'}, {t: 'Hiện tại', w: '62px'}, {t: 'Bản mới', w: '62px'}, {t: 'Rủi ro', w: '76px'}], Q.wait.map(([n, a, b, r]) => [n, a, b, dwTag(r, r === 'Thấp' ? 'g' : 'o')]), tl, {t0: .4, step: .25});
  const lines = C.lines.map((x, i) => h('li', i === C.hot ? 'hot' : '', x));
  const todo = tl.at(dwNote(C.todo, 'b', 'info'), 4.0);
  const card = tl.at(h('div', 'wt-cl', [h('div', 'wt-ch', [h('b', 0, C.h), h('small', 0, 'Phát hành ' + C.date)]), h('ul', 0, lines), todo, h('div', 'wt-cb', [dwBtn(C.btn, 'p'), fl()])]), 2.2);
  const v1 = view([sh('Đang chờ cập nhật', `${Q.wait.length} thành phần`), wt, card]);
  const st = dwStats(Q.kpi.map(([l, v], i) => ({l, v, sel: i === 2})), tl, 4.9, .15);
  const lt = dwTable([{t: 'Ngày', w: '40px'}, {t: 'Thành phần'}, {t: 'Phiên bản', w: '104px'}, {t: 'Thử trước', w: '66px'}, {t: 'Kết quả', w: '100px'}],
    Q.log.map(([d, n, v, t, r]) => [d, n, v, t, dwTag(r, r === 'Đạt' ? 'g' : 'o')]), tl, {t0: 5.2, step: .15});
  const note = tl.at(dwNote(Q.note, 'warn', 'warn'), 6.7);
  const v2 = tl.at(view([st, lt, note]), 4.7);
  const win = tool({url: Q.url, title: Q.h, sub: Q.sub, body: [tb, stk([v1, v2])]}, 'Cập nhật');
  wfPick(tl, wt.rows[Q.pick], 1.4, 0); wfPick(tl, lines[C.hot], 3.1, 0);
  flip(tl, 4.6, tb, v1);
  wfPick(tl, lt.rows[Q.back], 6.3, 0);
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 4. the file scan of the security plugin: 4.912 files in four groups, none changed, no malware ---------- */
export function wtScan(sc, tl) {
  const S = B.scan, bar = h('span', 'wt-sbar', [h('u')]);
  const rows = S.rows.map(([n, c, how, r], i) => tl.at(h('div', 'wt-sr', [h('b', 0, n), h('span', 0, how), h('em', 0, nf(c)), h('span', 'wt-ok', [dic('ok'), r])]), 1.3 + i * .45));
  const head = h('div', 'wt-sr hd', [h('b', 0, 'Mục kiểm tra'), h('span', 0, 'So sánh với'), h('em', 0, 'Số tệp'), h('span', 0, 'Kết quả')]);
  const sum = tl.at(h('div', 'wt-sr tt', [h('b', 0, 'Tổng cộng'), h('span', 0, `Thời gian quét ${S.time}`), h('em', 0, nf(S.total)), h('span')]), 3.3);
  const tiles = [['Tệp bị thay đổi', S.changed], ['Mã độc phát hiện', S.malware], ['Tệp đã kiểm tra', nf(S.total)]].map(([l, v], i) => tl.at(h('div', 'wt-sk' + (i === 2 ? '' : ' g'), [h('small', 0, l), h('b', 0, v)]), 3.7 + i * .2));
  const note = tl.at(h('div', 'wt-wnt i', [wfIc('info'), h('span', 0, S.note)]), 5.2);
  const btn = h('span', 'wt-wb2', S.btn), stat = h('span', 0, `Lần quét gần nhất · ${S.sub.split('· ')[1]}`);
  tl.swap(stat, [{t: -1, text: `Lần quét gần nhất · ${S.sub.split('· ')[1]}`}, {t: 1.1, text: 'Đang quét…'}, {t: 3.1, text: `Hoàn tất · ${S.time}`}]);
  tl.on(bar, 1.2, 'p1'); tl.on(bar, 1.9, 'p2'); tl.on(bar, 2.6, 'p3');
  const win = wp({url: S.url, item: 'Bảo mật', title: S.h, sub: 'Quét so sánh với bản gốc của WordPress, plugin và giao diện', body: [h('div', 'wt-wbx', [h('div', 'wt-wx wt-sc0', [stat, fl(), btn]), bar]), h('div', 'wt-wbx', [head, rows, sum]), h('div', 'wt-sks', tiles), note]});
  wfPress(tl, btn, .9);
  wfPick(tl, rows[3], 4.4, 5.2);
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 5. the security of the month: the counters, the components to deal with, then the logins that were blocked ---------- */
export function wtSec(sc, tl) {
  const S = B.sec, tb = tabs(S.tabs), tone = {y: 'o', g: 'g', r: 'r'};
  const st = dwStats(S.kpi.map(([l, v], i) => ({l, v, sel: i === 3})), tl, .3, .15);
  const ct = dwTable([{t: 'Thành phần'}, {t: 'Bản', w: '44px'}, {t: 'Mức', w: '84px'}, {t: 'Bản vá', w: '44px'}, {t: 'Việc cần làm', w: '178px'}], S.rows.map(([n, v, l, c, f, a]) => [n, v, dwTag(l, tone[c]), f, a]), tl, {t0: 1.1, step: .3});
  const v1 = view([sh('Thành phần cần xử lý', `${S.rows.length} mục`), ct]);
  const lg = dwTable([{t: 'Thời điểm', w: '86px'}, {t: 'Tài khoản'}, {t: 'Địa chỉ IP', w: '100px'}, {t: 'Kết quả', w: '130px'}], S.logins.map(([t, u, ip, r, c]) => [t, mono(u), ip, dwTag(r, c)]), tl, {t0: 5.3, step: .22});
  const note = tl.at(dwNote(`Địa chỉ ${S.logins[S.hit[0]][2]} thử vào tài khoản “admin” 5 lần, rồi bị khóa 30 phút.`, 'warn', 'warn'), 6.6);
  const v2 = tl.at(view([sh('Đăng nhập gần đây', 'Trang đăng nhập của website'), lg, note]), 4.9);
  const win = tool({url: S.url, title: S.h, sub: S.sub, body: [st, tb, stk([v1, v2])]}, 'Bảo mật');
  S.pick.forEach((i, k) => wfPick(tl, ct.rows[i], 2.2 + k * .9, 0));
  flip(tl, 4.8, tb, v1);
  S.hit.forEach((i, k) => wfPick(tl, lg.rows[i], 6.1 + k * .5, 0));
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 6. the monitor: five points (a page must open, a word must show, the certificate and the domain must not run out), then who is told and when ---------- */
export function wtMon(sc, tl) {
  const M = B.mon;
  const dt = dwTable([{t: 'Điểm theo dõi', w: '170px'}, {t: 'Điều kiện đạt'}, {t: 'Chu kỳ', w: '56px'}, {t: 'Trạng thái', w: '96px'}], M.rows.map(([n, c, e, s]) => [mono(n), c, e, h('span', 'wt-up', [dot('g'), s])]), tl, {t0: .4, step: .3});
  const re = tl.at(dwNote(M.recheck, 'b', 'info'), 3.3);
  const v1 = view([dt, re]);
  const rules = M.rules.map((r, i) => tl.at(h('div', 'wt-ru', [dic('bell'), h('span', 0, r)]), 5.1 + i * .3));
  const ppl = M.people.map(([n, c, r], i) => tl.at(h('div', 'wt-pp', [h('i', 'wt-dav p' + i, n[0]), h('div', 0, [h('b', 0, n), h('small', 0, c)]), h('em', 0, r)]), 6.1 + i * .3));
  const v2 = tl.at(view([h('div', 'wt-lb', 'Quy tắc báo'), h('div', 'wt-rus', rules), h('div', 'wt-lb', 'Người nhận'), h('div', 'wt-pps', ppl)]), 4.7);
  const win = mon({url: M.url, title: M.h, sub: M.sub, body: stk([v1, v2])}, 'Tổng quan');
  const nav = swapNav(win, tl, 0, 3, 4.6, [M.h, 'Thông báo'], [M.sub, 'Ai được báo, và khi nào']);
  M.pick.forEach((i, k) => wfPick(tl, dt.rows[i], 1.4 + k * 1, 2.2 + k * 1));
  tl.go(nav[3], 4.2, {px: .5, click: true}); tl.on(v1, 4.6, 'gone');
  wfPick(tl, ppl[0], 6.5, 0);
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 7. the report of the uptime: three periods of 30 days with the minutes down, then the three points ---------- */
export function wtUpt(sc, tl) {
  const P = B.upt, days = P.days * 1440, last = P.periods[2];
  const mark = [[], [12], [17, 25]];
  const cards = P.periods.map(([l, pct, tx, ms], i) => {
    const cells = Array.from({length: P.days}, (_, k) => h('i', mark[i].includes(k) ? 'd' : ''));
    const c = tl.at(h('div', 'wt-pc' + (i === 2 ? ' now' : ''), [h('small', 0, l), h('b', 0, pct), h('em', 0, tx), h('div', 'wt-pd', cells), h('div', 'wt-pm', [h('span', 0, 'Phản hồi trung bình'), h('b', 0, ms + ' ms')])]), .3 + i * .4);
    c.cells = cells;
    return c;
  });
  const formula = tl.at(h('div', 'wt-fo', [h('span', 0, 'Cách tính kỳ gần nhất'), mono(`(${nf(days)} − ${last[5]}) ÷ ${nf(days)} phút = ${last[1]}`)]), 3.8);
  const pt = dwTable([{t: 'Điểm theo dõi'}, {t: 'Hoạt động', w: '84px', r: 1}, {t: 'Phản hồi trung bình', w: '124px', r: 1}], P.points, tl, {t0: 4.8, step: .25});
  const win = mon({url: P.url, title: P.h, sub: P.sub, body: [h('div', 'wt-pcs', cards), formula, pt]}, 'Tổng quan');
  wfPick(tl, cards[P.pick], 1.9, 3.1); [17, 25].forEach((k, i) => { tl.go(cards[2].cells[k], 2.2 + i * .6, {px: .5}); tl.on(cards[2].cells[k], 2.3 + i * .6, 'cur'); });
  wfPick(tl, pt.rows[2], 5.9, 0);
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 8. the error log of the hosting on 02/10: a warning, a batch that starts, the memory runs out twice (256 MB), the queue is paused by hand ---------- */
export function wtLog(sc, tl) {
  const L = B.log, lv = {f: ['FATAL', 'f'], w: ['WARNING', 'w'], i: ['INFO', 'i']};
  const q = h('span', 'wt-q', '');
  tl.type(q, L.find, .6, 1);
  const bar = h('div', 'wt-lt', [h('span', 'wt-cp', [wfIc('calendar'), L.day]), h('span', 'wt-cp', [L.level, dic('down')]), h('div', 'wt-lq', [wfIc('search'), q]), fl(), h('small', 0, `${L.lines.length} dòng khớp`)]);
  const lines = L.lines.map(([t, l, x], i) => tl.at(h('div', 'wt-ll ' + lv[l][1], [h('em', 0, t), h('span', 'wt-lv', lv[l][0]), h('code', 0, x)]), 1.1 + i * .4));
  const mb = tl.at(h('div', 'wt-mb', [dic('info'), h('span', 0, [mono(String(L.limit * 1048576)), ' byte = ', h('b', 0, L.limit + ' MB')])]), 3.5);
  const note = tl.at(dwNote(L.note, 'b', 'info'), 5.9);
  const win = wfApp({url: L.url, brand: L.brand, logo: L.logo, prop: L.prop, nav: L.nav, active: 'Nhật ký lỗi', title: L.h, sub: L.sub, body: [bar, h('div', 'wt-lg', lines), mb, note]});
  wfPick(tl, lines[L.pick[0]], 3.0, 4.3); wfPick(tl, lines[L.pick[1]], 4.8, 5.8);
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 9. the incident of 02/10 03:12 as a timeline, then the response times (1 + 1 + 2 + 3 = 7 minutes) and the two incidents of the period ---------- */
export function wtInc(sc, tl) {
  const I = B.inc, tb = tabs(I.tabs), tot = I.seg.reduce((s, x) => s + x[1], 0);
  const steps = I.steps.map(([t, hd, s, tone], i) => tl.at(h('div', 'wt-tm', [h('em', 0, t), h('div', 'wt-tl', [dot(tone || 'n'), i < I.steps.length - 1 ? h('u') : null]), h('div', 0, [h('b', 0, hd), h('small', 0, s)])]), .4 + i * .45));
  const memo = tl.at(dwNote(I.memo, 'g', 'mail'), 3.2);
  const v1 = view([sh(I.host, 'Lỗi 503 trên trang chủ'), h('div', 'wt-tms', steps), memo]);
  const st = dwStats(I.kpi.map(([l, v], i) => ({l, v, sel: i === 1})), tl, 4.9, .15);
  const seg = tl.at(h('div', 'wt-sg', [h('div', 'wt-sgb', I.seg.map(([l, m], i) => h('span', 's' + i, `${m}`, {style: `flex:${m}`}))), h('div', 'wt-sgl', I.seg.map(([l, m], i) => h('span', 's' + i, [h('i'), h('b', 0, l), h('small', 0, `${m} phút`)], {style: `flex:${m}`}))), h('small', 0, `Tổng ${tot} phút từ lần kiểm tra đầu tới khi trang mở lại`)]), 5.6);
  const rt = dwTable([{t: 'Thời điểm', w: '90px'}, {t: 'Nguyên nhân'}, {t: 'Phát hiện', w: '66px', r: 1}, {t: 'Khôi phục', w: '66px', r: 1}], I.rows, tl, {t0: 6.2, step: .3});
  const v2 = tl.at(view([st, seg, rt]), 4.7);
  const win = mon({url: I.url, title: I.h, sub: I.sub, tools: dwTag(I.badge, 'r'), body: [tb, stk([v1, v2])]}, 'Sự cố');
  I.pick.forEach((i, k) => wfPick(tl, steps[i], 1.3 + k * .9, 0));
  flip(tl, 4.6, tb, v1);
  wfPick(tl, rt.rows[0], 6.8, 0);
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 10. the monthly report as a page to read: four tiles, what was done, what the business must decide, what comes next ---------- */
export function wtRep(sc, tl) {
  const R = B.rep;
  const tiles = R.tiles.map(([l, v, s], i) => tl.at(h('div', 'wt-rt' + (i === 3 ? ' w' : ''), [h('small', 0, l), h('b', 0, v), h('span', 0, s)]), .6 + i * .25));
  const done = R.done.map((x, i) => tl.at(h('li', 0, [dic('ok'), h('span', 0, x)]), 1.8 + i * .35));
  const dec = R.decide.map(([t, s], i) => tl.at(h('div', 'wt-rq', [h('b', 0, [h('i', 0, String(i + 1)), t]), h('small', 0, s)]), 3.2 + i * .9));
  const nxt = R.next.map((x, i) => tl.at(h('li', 0, [dic('right'), h('span', 0, x)]), 5.4 + i * .35));
  const page = h('div', 'at wt-rp', [h('div', 'wt-rk', R.kicker), h('h1', 0, R.h), h('small', 0, R.meta), h('div', 'wt-rts', tiles),
    h('div', 'wt-rc', [h('div', 0, [h('h2', 0, 'Đã làm trong kỳ'), h('ul', 0, done), h('h2', 0, 'Tháng tới'), h('ul', 0, nxt)]), h('div', 0, [h('h2', 'w', 'Cần doanh nghiệp quyết định'), dec])])]);
  const win = chrome(R.url, page, 'wt-win', 'Báo cáo bảo trì · ' + R.h);
  dec.forEach((d, i) => wfPick(tl, d, 4.0 + i * 1, 0));
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- 11. the tasks of the period on a board, then six periods of three measures ---------- */
export function wtTask(sc, tl) {
  const K = B.task, tb = tabs(K.tabs), cards = [];
  const cols = K.cols.map(([n, tone, list], ci) => {
    const cs = list.map(([t, s], i) => { const c = tl.at(h('div', 'wt-kc ' + tone, [h('b', 0, t), h('small', 0, s)]), .4 + ci * .5 + i * .2); (cards[ci] = cards[ci] || []).push(c); return c; });
    return h('div', 'wt-kl', [h('div', 'wt-kh', [dwTag(n, tone === 'g' ? 'g' : tone === 'b' ? 'b' : 'o'), h('em', 0, String(list.length))]), cs]);
  });
  const v1 = view([h('div', 'wt-kb', cols)]);
  const charts = K.trend.map(([t, vals, hs], i) => tl.at(h('div', 'wt-tc', [h('b', 0, t), h('div', 'wt-tb', hs.map((hh, k) => h('div', 'wt-tcol' + (k === 5 ? ' now' : ''), [h('small', 0, String(vals[k])), h('div', 'wt-bw', [h('i', 0, null, {style: `height:${hh}%`})]), h('em', 0, K.labels[k])])))]), 5.2 + i * .35));
  const v2 = tl.at(view([sh('Ba chỉ số qua sáu kỳ', 'Mỗi cột là một kỳ 30 ngày, kết thúc vào ngày ghi dưới cột'), h('div', 'wt-tcs', charts)]), 4.9);
  const win = tool({url: K.url, title: K.h, sub: K.sub, body: [tb, stk([v1, v2])]}, 'Báo cáo');
  K.pick.forEach(([c, i], k) => wfPick(tl, cards[c][i], 2.3 + k * .6, 0));
  flip(tl, 4.8, tb, v1);
  charts.forEach((c, i) => { const col = c.querySelector('.wt-tcol.now'); tl.on(col, 6.4 + i * .3, 'hi'); });
  return wfOut(win, sc, tl, 7.2);
}

export const mocks = {wtSit, wtDrive, wtRest, wtUpd, wtScan, wtSec, wtMon, wtUpt, wtLog, wtInc, wtRep, wtTask};
