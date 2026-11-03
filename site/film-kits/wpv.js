// Film kit "wpv": the screens of the WordPress video: the old dashboard with the three questions of the owner, the global styles with the colour and its contrast, the block editor with two edits and a locked
// block, the revisions side by side, the plugin list, the update screen after the backup, the users and their roles, the login log of the security plugin, the media library, the backups, the staging copy and the
// uptime monitor. Sample data from WEB_SAMPLE.wp of film-universe.js ("Nhà Thơm" is a made-up shop; names, logins, addresses and numbers are placeholders; the real admin may look different). Prefix wk-.
import {h} from '../film-kit.js';
import {wfApp, wfOut, wfPick, wfPress, wfToast} from './wsite.js';
import {wpWin, wpSub, wpBtn, wpNote, wpBox, wpTag, wpCk, wpTable, wpIc} from './wpadm.js';
import {WEB_SAMPLE} from '../film-universe.js';

export const deps = ['wsite', 'wpadm', 'atoms'];

const W = WEB_SAMPLE.wp;
const ini = s => s.trim()[0].toUpperCase();
const mono = t => h('code', 'wk-mo', t);
const tone = n => (n === 1 ? 'g' : n === 0 ? 'o' : '');

/* ---------- the situation: the old dashboard (old PHP, two plugins waiting, one shared login) and the three questions the owner asks ---------- */
export function wkSit(sc, tl) {
  const O = W.old;
  const tg = wpTag(O.health[0], 'o');
  const health = tl.at(wpBox('Tình trạng trang web', h('div', 'wk-hs', [tg, h('ul', 'wk-ul', O.health.slice(1).map(t => h('li', 0, [wpIc('warn'), t])))])), .4);
  const glance = tl.at(wpBox('Trong nháy mắt', [h('div', 'wk-gls', O.glance.map(([n, l]) => h('span', 0, [wpIc(l === 'trang' ? 'list' : 'edit'), `${n} ${l}`]))), h('p', 'wk-th', ['Giao diện: ', O.theme])]), .9);
  const act = tl.at(wpBox('Hoạt động', O.act.map(([w, t]) => h('div', 'wk-ac', [h('em', 0, w), h('span', 0, t)]))), 1.4);
  const acct = tl.at(wpBox('Tài khoản đang đăng nhập', h('div', 'wk-us', [h('i', 'wk-av', ini(O.user)), h('div', 0, [h('b', 0, O.user), h('small', 0, 'Cả nhóm cùng dùng một tài khoản')])])), 1.9);
  const asks = O.asks.map((q, i) => tl.at(h('div', 'wk-ask', [h('i', 0, '?'), h('span', 0, q)]), 3.6 + i * 1.05));
  const win = wpWin({url: O.url, active: 'Bảng tin', title: 'Bảng tin', bubbles: {Plugin: 2}, body: [h('div', 'wk-g2', [h('div', 'wk-c', [health, glance]), h('div', 'wk-c', [act, acct])]), h('div', 'wk-asks', asks)]});
  wfPick(tl, tg, 2.5, 3.3);
  asks.forEach((a, i) => wfPick(tl, a, 3.9 + i * 1.05, 4.6 + i * 1.05));
  return wfOut(win, sc, tl, 6.4);
}

/* ---------- the global styles: pick the darker brown and see the button and its contrast change together ---------- */
export function wkStyle(sc, tl) {
  const S = W.style, P = S.pal, R = S.ratio;
  const rows = P.map(([n, c, u], i) => h('div', 'wk-pr' + (i === S.from ? ' is' : ''), [h('i', 'wk-sw', null, {style: `background:${c}`}), h('span', 0, [h('b', 0, n), h('small', 0, u)]), mono(c)]));
  const panel = h('div', 'wk-pn', [h('div', 'wk-pt', [h('b', 0, S.h), h('small', 0, S.sub)]), h('div', 'wk-lb', 'Màu sắc'), rows,
    h('div', 'wk-lb', 'Kiểu chữ'), S.fonts.map(([l, f]) => h('div', 'wk-fo', [h('span', 'wk-fa', 'Aa', {style: `font-family:${f},serif`}), h('span', 0, [h('b', 0, l), h('small', 0, f)])]))]);
  const btn = h('span', 'wk-pb', S.pv.btn, {style: `--from:${P[S.from][1]};--to:${P[S.pick][1]}`});
  const val = h('b', 0, ''); tl.swap(val, [{t: -1, text: R[1][1]}, {t: 2.1, text: R[1][3]}]);
  const verdict = wpTag('', 'o wk-vd'); tl.swap(verdict, [{t: -1, text: R[1][2]}, {t: 2.1, text: R[1][4]}]); tl.on(verdict, 2.1, 'g2');
  const ok = wpTag(R[0][2], 'g');
  const prev = h('div', 'wk-pv', [h('div', 'wk-nav', [h('b', 0, 'Nhà Thơm'), h('span', 0, 'Sản phẩm'), h('span', 0, 'Workshop'), h('span', 0, 'Liên hệ')]),
    h('div', 'wk-hero', [h('h3', 0, S.pv.h, {style: `color:${P[1][1]}`}), h('p', 0, S.pv.p, {style: `color:${P[1][1]}`}), btn])]);
  const ct = h('div', 'wk-ct', [h('b', 'wk-ctt', 'Độ tương phản của chữ'), h('div', 'wk-cr', [h('span', 0, R[0][0]), h('b', 0, R[0][1]), ok]), h('div', 'wk-cr', [h('span', 0, R[1][0]), val, verdict])]);
  const save = wpBtn('Lưu', 'p');
  const top = h('div', 'wk-top', [h('i', 'wk-w', 'W'), h('b', 0, 'Trình chỉnh sửa trang web'), h('span', 'wp-fl'), save]);
  const win = wpWin({url: S.url, bare: true, tab: 'Kiểu ‹ Trình chỉnh sửa trang web', body: [top, h('div', 'wk-edr', [panel, h('div', 'wk-cvs', [prev, ct])])]});
  tl.go(rows[S.pick], 1.2, {px: .4, click: true}); tl.on(rows[S.pick], 1.3, 'cur'); tl.on(rows[S.pick], 2.6, 'off');
  tl.on(rows[S.from], 1.9, 'un'); tl.on(rows[S.pick], 1.9, 'is'); tl.on(btn, 1.9, 'to');
  wfPick(tl, ct, 3.3, 4.6);
  wfPress(tl, save, 5.3); win.bd.append(wfToast('Đã lưu kiểu của trang web.', tl, 5.7));
  return wfOut(win, sc, tl, 6.6);
}

/* ---------- the block editor: a phrase typed, 5 days become 7 days, the button block is locked, the page is updated and becomes revision 6 ---------- */
export function wkEditor(sc, tl) {
  const E = W.editor;
  const ty = h('span', 'wk-ty', ''), num = h('span', 'wk-num', E.p2[1]);
  tl.type(ty, E.typed, 1.2, 1.9); tl.swap(num, [{t: -1, text: E.p2[1]}, {t: 4.1, text: E.p2[2]}]); tl.on(num, 4.1, 'chg');
  const p1 = h('p', 'wk-bl', [E.p1, ty, '.']), p2 = h('p', 'wk-bl', [E.p2[0], num, E.p2[3]]);
  const lock = h('span', 'wk-lk', [wpIc('lock')]), bb = h('div', 'wk-bl wk-bb', [h('span', 'wk-eb', E.btn), lock]);
  const tip = tl.at(h('div', 'wk-lt', E.lock), 5.1);
  const revs = h('b', 0, ''); tl.swap(revs, [{t: -1, text: `${E.revs} bản sửa`}, {t: 6.6, text: `${E.revs + 1} bản sửa`}]);
  const upd = wpBtn('Cập nhật', 'p');
  const top = h('div', 'wk-top lt', [h('i', 'wk-w dk', 'W'), wpIc('plus'), h('span', 'wk-tt', [h('b', 0, E.page), h('small', 0, ' · Trang')]), h('span', 'wp-fl'), h('span', 'wk-pvw', 'Xem trước'), upd]);
  const side = h('div', 'wk-sd', [h('div', 'wk-stab', [h('span', 'on', 'Trang'), h('span', 0, 'Khối')]),
    h('div', 'wk-sr', [h('small', 0, 'Trạng thái'), h('b', 0, E.status)]), h('div', 'wk-sr', [h('small', 0, 'Đường dẫn'), h('b', 'wk-pa', E.path)]),
    h('div', 'wk-sr', [h('small', 0, 'Bản sửa'), revs]), h('div', 'wk-sr', [h('small', 0, 'Tác giả'), h('b', 0, E.who)])]);
  const win = wpWin({url: E.url, bare: true, tab: E.h + ' ‹ Chỉnh sửa trang', body: [top, h('div', 'wk-edr', [h('div', 'wk-cv', [h('h2', 'wk-bl', E.h), p1, p2, bb, tip]), side])]});
  tl.go(p1, .6, {click: true, px: .3}); tl.on(p1, .7, 'sel'); tl.on(p1, 3.2, 'off');
  tl.go(p2, 3.4, {click: true, px: .7}); tl.on(p2, 3.5, 'sel'); tl.on(p2, 4.8, 'off');
  wfPick(tl, bb, 4.9, 6.1);
  wfPress(tl, upd, 6.2); win.bd.append(wfToast(E.saved, tl, 6.6));
  return wfOut(win, sc, tl, 7.4);
}

/* ---------- the revisions of the same page side by side: what the 6th revision changed, and the button to bring revision 5 back ---------- */
export function wkRevs(sc, tl) {
  const R = W.revs;
  const mark = list => h('p', 'wk-dp', list.map(([t, m]) => h('span', m ? 'wk-d ' + m : '', t)));
  const col = (n, left) => { const [, who, when] = R.list[n - 1]; return h('div', 'wk-dc', [h('div', 'wk-dh', [h('i', 'wk-av', ini(who)), h('span', 0, [h('b', 0, `Bản sửa ${n}`), h('small', 0, `${who} · ${when}`)])]), h('h4', 0, R.title), left ? R.left.map(mark) : R.right.map(mark)]); };
  const track = h('div', 'wk-sl', [h('i', 'wk-trk'), R.list.map(([n, who, when]) => h('span', 'wk-tk' + (n === R.from || n === R.to ? ' is' : ''), [h('i', 0, String(n)), h('small', 0, [who, h('br'), when.slice(0, 5)])]))]);
  const d1 = tl.at(col(R.from, true), 1.1), d2 = tl.at(col(R.to, false), 1.5);
  const rest = wpBtn(R.btn, 'p');
  const win = wpWin({url: R.url, active: 'Trang', title: R.h, body: [h('p', 'wk-pg', ['Trang: ', h('b', 0, R.page)]), tl.at(track, .4), h('div', 'wk-df', [d1, d2]), h('div', 'wk-rb', [rest])]});
  const ins = d2.querySelector('.wk-d.ins'), del = d1.querySelector('.wk-d.del'), ins2 = d2.querySelectorAll('.wk-d.ins')[1];
  wfPick(tl, ins, 2.8, 3.8); wfPick(tl, del, 4, 4.9); wfPick(tl, ins2, 4.3, 5.2);
  wfPress(tl, rest, 5.8); win.bd.append(wfToast(R.done, tl, 6.2));
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- the plugin list: 8 = 6 active + 2 inactive, two wait for an update; the old slider is deleted and the counts follow ---------- */
export function wkPlug(sc, tl) {
  const P = W.plug, L = W.plugins, up = L.filter(p => p[4]).length, on = L.filter(p => p[3]).length;
  const sub = wpSub([['Tất cả', L.length], ['Đang hoạt động', on], ['Không hoạt động', L.length - on], ['Có bản cập nhật', up]]);
  tl.swap(sub.cnt[0], [{t: -1, text: `(${L.length})`}, {t: 4.3, text: `(${L.length - 1})`}]); tl.swap(sub.cnt[2], [{t: -1, text: `(${L.length - on})`}, {t: 4.3, text: `(${L.length - on - 1})`}]);
  const del = h('span', 'wk-ln del', 'Xóa');
  const t = wpTable([{h: '', w: '26px'}, {h: 'Plugin', w: '150px'}, {h: 'Mô tả'}],
    L.map(([n, d, v, a, nv], i) => [wpCk(0), h('div', 'wk-pn2', [h('b', 0, n), h('div', 'wk-lns', a ? h('span', 'wk-ln', 'Hủy kích hoạt') : [h('span', 'wk-ln', 'Kích hoạt'), ' | ', i === P.drop ? del : h('span', 'wk-ln del', 'Xóa')])]),
      h('div', 'wk-pd', [h('p', 0, d), h('small', 0, `Phiên bản ${v}` + (nv ? ` → ${nv}` : '')), nv ? h('div', 'wk-nv2', [wpIc('sync'), P.upd]) : null])]), tl, {t0: .5, step: .2});
  L.forEach((p, i) => { if (p[3]) t.trs[i].classList.add('act'); });
  const note = h('div', 'wk-nw', wpNote(P.gone, 'ok'));
  const win = wpWin({url: P.url, active: 'Plugin', title: P.h, add: P.add, bubbles: {Plugin: up}, body: [note, sub, t]});
  tl.go(del, 3.2, {click: true}); tl.on(t.trs[P.drop], 3.3, 'cur'); tl.on(t.trs[P.drop], 4.3, 'gone'); tl.on(note, 4.4);
  wfPick(tl, t.trs[1], 5.3, 6.3);
  return wfOut(win, sc, tl, 7);
}

/* ---------- the update screen: the backup is there first, then the two plugins are ticked and updated ---------- */
export function wkUpd(sc, tl) {
  const U = W.updates;
  const ckAll = wpCk(0), cks = U.list.map(() => wpCk(0));
  const sts = U.list.map((_, i) => { const s = wpTag('', 'wk-st'); tl.swap(s, [{t: -1, text: ''}, {t: 5.3 + i * .3, text: U.busy}, {t: 6.4 + i * .3, text: U.done}]); tl.on(s, 5.3 + i * .3, 'b2'); tl.on(s, 6.4 + i * .3, 'g2'); return s; });
  const rows = U.list.map(([n, a, b, c], i) => tl.at(h('div', 'wk-ur', [cks[i], h('div', 0, [h('b', 0, n), h('small', 0, `Bạn đang dùng ${a}. Bản mới ${b}: ${c.charAt(0).toLowerCase() + c.slice(1)}.`)]), sts[i]]), .9 + i * .3));
  const btn = wpBtn(U.btn, 'dis'); tl.on(btn, 2.9, 'ready');
  const bk = tl.at(wpNote(U.backup, 'ok', 'ok'), .4);
  const box = h('div', 'wp-box', [h('h2', 0, 'Plugin'), h('div', 'wk-uh', [ckAll, h('span', 0, U.all)]), rows, h('div', 'wk-ub', [btn, h('small', 0, U.safe)])]);
  const win = wpWin({url: U.url, active: 'Bảng tin', title: U.h, bubbles: {Plugin: U.list.length}, body: [h('p', 'wk-pg', U.last), wpNote(U.core, 'info', 'ok'), bk, box]});
  tl.go(ckAll, 2.2, {click: true}); tl.on(ckAll, 2.3, 'on'); cks.forEach((c, i) => tl.on(c, 2.4 + i * .2, 'on'));
  wfPress(tl, btn, 4.8); tl.on(win.bub.Plugin, 6.9, 'gone');
  wfPick(tl, bk, 0.9, 1.9);
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- the users: five people, five roles, two-step login on or off, and what each role may do ---------- */
export function wkUsers(sc, tl) {
  const U = W.users, off = U.rows.filter(r => r[3] === 0);
  const sub = wpSub(U.tabs);
  const t = wpTable([{h: '', w: '26px'}, {h: 'Tên đăng nhập'}, {h: 'Họ tên', w: '84px'}, {h: 'Vai trò', w: '96px'}, {h: U.two, w: '110px'}],
    U.rows.map(([lg, n, r, f]) => [wpCk(0), h('div', 'wk-lg', [h('i', 'wk-av', ini(n)), h('b', 0, lg)]), n, r, wpTag(f === 1 ? 'Đã bật' : f === 0 ? 'Chưa bật' : 'Không cần', tone(f))]), tl, {t0: .5, step: .25});
  const roles = tl.at(wpBox('Vai trò và quyền', Object.entries(U.roles).map(([r, d]) => h('div', 'wk-rl', [h('b', 0, r), h('span', 0, d)]))), 2.6);
  const note = tl.at(wpNote(`${off.length === 2 ? 'Hai' : off.length} thành viên có quyền viết bài chưa bật ${U.two.toLowerCase()}.`, 'warn', 'warn'), 5);
  const win = wpWin({url: U.url, active: 'Thành viên', title: U.h, add: U.add, body: [sub, t, roles, note]});
  const flags = U.rows.map((r, i) => [r, i]).filter(([r]) => r[3] === 0).map(([, i]) => t.trs[i].children[4].firstChild);
  wfPick(tl, t.trs[2].children[3], 3, 3.9); wfPick(tl, flags[0], 4.5, 6); wfPick(tl, flags[1], 4.9, 6);
  return wfOut(win, sc, tl, 7);
}

/* ---------- the login log of the security plugin: successes, wrong passwords, a locked address and the rule behind the lock ---------- */
export function wkLogin(sc, tl) {
  const G = W.login;
  const kp = G.kpi.map(([l, n], i) => tl.at(h('div', 'wk-kp ' + 'gor'[i], [h('b', 0, String(n)), h('span', 0, l)]), .4 + i * .3));
  const t = wpTable([{h: 'Thời gian', w: '84px'}, {h: 'Tên đăng nhập', w: '110px'}, {h: 'Địa chỉ IP', w: '112px'}, {h: 'Kết quả'}],
    G.rows.map(([w, u, ip, r, tn]) => [w, h('b', 0, u), mono(ip), wpTag(r, tn)]), tl, {t0: 1.5, step: .3});
  const rule = tl.at(wpNote(G.rule, 'info', 'shield'), 5);
  const win = wpWin({url: G.url, active: 'Công cụ', title: G.h, body: [h('p', 'wk-pg', G.sub), h('div', 'wk-kps', kp), t, rule]});
  wfPick(tl, t.trs[2], 3.4, 4.4); wfPick(tl, t.trs[1], 4.1, 5.9); wfPick(tl, kp[2], 5.6, 6.5);
  return wfOut(win, sc, tl, 7);
}

/* ---------- the media library: a 6,4 MB phone photo with no alt text is optimised to 1.600 × 1.200, 142 KB, and gets its alt text ---------- */
export function wkMedia(sc, tl) {
  const M = W.media, A = M.after, f0 = M.rows[0];
  const sw = (a, b, t0, cls = 0) => { const n = h('span', cls, ''); tl.swap(n, [{t: -1, text: a}, {t: t0, text: b}]); return n; };
  const name = sw(f0[0], A[0], 4.6), px = sw(f0[1], A[1], 4.6), wt = sw(f0[2], A[2], 4.6, 'wk-wt'); tl.on(wt, 4.6, 'sm');
  const alt = wpTag(M.missing, 'o wk-alt'); tl.swap(alt, [{t: -1, text: M.missing}, {t: 4.6, text: A[3]}]); tl.on(alt, 4.6, 'ok');
  const ck0 = wpCk(0);
  const cell = (r, i) => [i === 0 ? ck0 : wpCk(0), h('div', 'wk-fi', [h('i', 'wk-tm', null, {style: `--h:${[34, 36, 28, 12][i]}`}), i === 0 ? name : h('span', 0, r[0])]), i === 0 ? px : r[1], i === 0 ? wt : r[2], i === 0 ? alt : h('span', 0, r[3])];
  const t = wpTable([{h: '', w: '26px'}, {h: 'Tệp'}, {h: 'Kích thước', w: '88px'}, {h: 'Dung lượng', w: '72px', r: 1}, {h: 'Văn bản thay thế', w: '168px'}], M.rows.map(cell), tl, {t0: .4, step: .25});
  const btn = wpBtn(M.btn, 'dis'); tl.on(btn, 2.7, 'ready');
  const win = wpWin({url: M.url, active: 'Media', title: M.h, add: M.add, body: [h('div', 'wk-tool', [btn]), t]});
  tl.go(ck0, 2.2, {click: true}); tl.on(ck0, 2.3, 'on'); tl.on(t.trs[0], 2.4, 'sel');
  wfPress(tl, btn, 3.8); win.bd.append(wfToast(M.done, tl, 5));
  wfPick(tl, alt, 5.6, 6.6);
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- the backups: plan and place, the saved copies, one more taken by hand, and the last restore test ---------- */
export function wkBackup(sc, tl) {
  const B = W.backup;
  const plan = tl.at(wpBox('Lịch và nơi lưu', B.plan.map(([l, d]) => h('div', 'wk-pl', [h('b', 0, l), h('span', 0, d)]))), .4);
  const lns = () => h('span', 'wk-lns', [h('span', 'wk-ln', 'Tải xuống'), ' | ', h('span', 'wk-ln', 'Khôi phục')]);
  const t = wpTable([{h: 'Thời gian', w: '112px'}, {h: 'Nội dung'}, {h: 'Dung lượng', w: '72px', r: 1}, {h: '', w: '116px'}], [B.now, ...B.rows].map(r => [r[0], r[1], r[2], lns()]), tl);
  t.trs.forEach((tr, i) => { if (!i) tr.classList.add('nw'); else tl.at(tr, .9 + i * .25); });
  tl.at(t.head, .9);
  const btn = wpBtn(B.btn, 'p'); tl.swap(btn, [{t: -1, text: B.btn}, {t: 4.1, text: B.busy}, {t: 5, text: B.btn}]);
  const test = tl.at(wpNote(B.test, 'ok', 'ok'), 5.7);
  const win = wpWin({url: B.url, active: 'Công cụ', title: B.h, body: [h('p', 'wk-pg', B.sub), plan, h('div', 'wk-tool', [btn]), t, test]});
  wfPress(tl, btn, 3.8); tl.on(t.trs[0], 5, 'on'); tl.go(t.trs[0].children[1], 5.2, {px: .3}); tl.on(t.trs[0], 5.3, 'cur'); tl.on(t.trs[0], 6.2, 'off');
  wfPick(tl, plan, 1.5, 2.6);
  return wfOut(win, sc, tl, 7.2);
}

/* ---------- the staging copy: the two sites, the changes made on the copy, four checks, and only then the button to push ---------- */
export function wkStage(sc, tl) {
  const S = W.stage;
  const site = (s, i) => tl.at(h('div', 'wk-sc2 ' + (i ? 'wk-cp' : 'wk-lv'), [h('b', 0, s[0]), h('span', 0, [wpIc('link'), s[1]]), wpTag(s[2], i ? 'b' : 'g')]), .4 + i * .4);
  const ch = S.changes.map(([k, n, d]) => h('div', 'wk-ch', [h('b', 0, k), h('em', 0, n), h('span', 0, d)]));
  const cks = S.checks.map(() => wpCk(0)), lines = S.checks.map((c, i) => h('div', 'wk-cl', [cks[i], h('span', 0, c)]));
  const btn = wpBtn(S.btn, 'dis'); tl.on(btn, 5.3, 'ready');
  const win = wpWin({url: S.url, active: 'Công cụ', title: S.h, body: [h('p', 'wk-pg', S.sub), h('div', 'wk-pair', [site(S.live, 0), wpIc('right'), site(S.copy, 1)]),
    tl.at(wpBox('Thay đổi trên bản thử', ch), 1.5), tl.at(wpBox('Kiểm tra trước khi đẩy', [lines, h('div', 'wk-ub', [btn, h('small', 0, S.hint)])]), 2.2)]});
  cks.forEach((c, i) => { tl.go(c, 3 + i * .55, {click: true, px: .5}); tl.on(c, 3.1 + i * .55, 'on'); });
  wfPress(tl, btn, 5.8); win.bd.append(wfToast(S.done, tl, 6.2));
  return wfOut(win, sc, tl, 7.4);
}

/* ---------- the uptime monitor (an outside service): 30 days in one strip, two incidents of 7 and 2 minutes, and who gets the alert ---------- */
export function wkUp(sc, tl) {
  const U = W.up;
  const kp = U.kpi.map(([l, v], i) => tl.at(h('div', 'wk-kp2', [h('span', 0, l), h('b', 0, v)]), .4 + i * .2));
  const bars = Array.from({length: U.days}, (_, i) => { const s = U.strip.find(x => x[0] === i); return h('i', 'wk-br' + (s ? ' ' + s[1] : '')); });
  const strip = tl.at(h('div', 'wk-card', [h('b', 0, `${U.days} ngày gần nhất`), h('div', 'wk-strip', bars), h('div', 'wk-sx', [h('span', 0, U.from), h('span', 0, U.to)])]), 1.3);
  const inc = tl.at(h('div', 'wk-card', [h('b', 0, 'Sự cố'), U.inc.map(([w, m, c, s]) => h('div', 'wk-ir', [h('span', 0, w), h('b', 0, `${m} phút`), h('span', 0, c), wpTag(s, 'g')]))]), 4.2);
  const al = tl.at(wpNote(U.alert, 'info', 'bell'), 5.6);
  const win = wfApp({url: U.url, brand: U.brand, logo: 'G', prop: 'HTTPS', nav: U.nav, active: 'Tổng quan', title: U.h, sub: U.sub, body: [h('div', 'wk-kps', kp), strip, inc, al]});
  wfPick(tl, bars[U.strip[1][0]], 2.9, 3.9, 'cur'); wfPick(tl, bars[U.strip[0][0]], 3.3, 4.3, 'cur');
  wfPick(tl, kp[0], 5, 5.9); win.page.classList.add('wk-upapp');
  return wfOut(win, sc, tl, 7);
}

export const mocks = {wkSit, wkStyle, wkEditor, wkRevs, wkPlug, wkUpd, wkUsers, wkLogin, wkMedia, wkBackup, wkStage, wkUp};
