// Film kit "audit": the screens of the SEO audit video: the ideas that arrived in no order (a shared document), the scope of the check (a sheet), a search where two pages of the shop
// show up for the same words, the titles and descriptions, the categories left out of the menu, the crawl of the website, the speed of three kinds of page, the list of issues (a sheet with a slicer), the order of work (effect against effort),
// the second opinion on each idea (a document) and the re-check in week 8 of 12. Sample data from SEO_SAMPLE.audit of film-universe.js; nothing here promises a ranking. Prefix au-.
import {h, html, callout} from '../film-kit.js';
import {chrome, wrap, initials} from './core.js';
import {ai} from './atoms.js';
import {gdoc, gwalk, gchip, gres, gserp} from './gdocs.js';
import {SEO_SAMPLE} from '../film-universe.js';

export const deps = ['gdocs', 'atoms'];

const S = SEO_SAMPLE, A = S.audit;
const CALL = {right: '24px', bottom: '22px'};
const win = (url, body, tab) => chrome(url, h('div', 'at au-pg', body), 'au-win', tab);
const LV = {Cao: 'bad', Vừa: 'warn', Thấp: 'info'};
const ST = {'Đã sửa': 'ok', 'Đang làm': 'info', 'Chờ duyệt': 'warn', 'Chưa làm': 'muted'};
const WHO = {'Anh Long': 'p0', 'Chị Hạnh': 'p1', 'Chăm sóc 1': 'p2'};
const sum = a => a.reduce((x, y) => x + y, 0);
const av = who => h('i', 'au-av ' + (WHO[who] || 'p3'), initials(who));

/* ---------- the ideas that arrived in no order: a shared document ---------- */
export function auMess(sc, tl) {
  const people = new Set(A.mess.map(m => m[0])).size;
  const rows = A.mess.map(([who, idea], i) => tl.at(h('div', 'au-id', [av(who), h('div', 'au-ib', [h('b', 0, who), h('span', 0, idea)])]), .5 + i * .42));
  const total = tl.at(h('div', 'au-sum', [ai('warn'), h('b', 0, `${A.mess.length} ý kiến từ ${people} người`), h('span', 0, '· chưa có thứ tự ưu tiên')]), 4.3);
  const head = h('div', 'au-dh', [h('b', 'au-dt', 'Mọi người đang đề xuất gì cho SEO?'), h('span', 'au-ds', 'Gom từ nhóm Zalo, email và cuộc họp tuần')]);
  tl.go(rows[3], 3.9, {px: .4}); tl.mark(rows[3], 4); tl.on(rows[3], 5, 'off');
  tl.go(rows[6], 5.1, {px: .4}); tl.mark(rows[6], 5.2); tl.on(rows[6], 6.1, 'off');
  tl.go(total, 6.2, {px: .4});
  return wrap([gdoc({name: 'Ý kiến về SEO – chưa sắp xếp', url: 'docs.google.com/document', title: 'Google Tài liệu'}, [head, rows, total]), callout(sc.callout, tl, sc.callAt ?? 5.2, CALL)]);
}

/* ---------- the scope: what is checked, from which source, how far, who gives access ---------- */
export function auScope(sc, tl) {
  const rows = A.scope.map(r => [r[0], r[1], r[2], r[3], gchip(r[4], r[4] === 'Chờ danh sách' ? 'warn' : 'ok')]);
  const st = (t, r, c) => ({t, r, c, ref: 'ABCDE'[c] + (r + 2), fx: A.scope[r][c]});
  const s = gwalk({name: 'Phạm vi kiểm tra SEO · ' + S.site, tabs: ['Phạm vi', 'Ghi chú'], head: ['Hạng mục', 'Nguồn dữ liệu', 'Phạm vi', 'Ai cấp quyền', 'Trạng thái'],
    w: ['118px', '150px', '112px', '84px', 'minmax(0,1fr)'], r: [], rows, total: 9}, tl, [st(1.8, 0, 2), st(3.1, 1, 3), st(4.4, 3, 1), st(5.7, 4, 4)]);
  s.grid.classList.add('au-wr');
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6, CALL)]);
}

/* ---------- a search where two pages of the shop show for the same words, and the four topics found ---------- */
export function auTopics(sc, tl) {
  const T = A.topics, q = T[0][0];
  const a = gres({name: 'Nhà Thơm (mẫu)', url: 'https://' + S.site + ' › nen-thom', title: S.tech.crawl.rows[0][2],
    desc: 'Nến thơm sáp đậu nành nắp gỗ 200 g, nhiều mùi hương. Xem giá, chọn hương và đặt hàng ngay trên website.'}, 'au-r');
  const b = gres({name: 'Nhà Thơm (mẫu)', url: 'https://' + S.site + ' › qua-tang', title: 'Quà tặng', desc: 'Bộ quà tặng nến thơm cho tân gia và sinh nhật. Chọn hương, thêm thiệp và đặt hàng.'}, 'au-r');
  const pin = (r, text) => { const e = h('em', 'au-pt', text); r.n.querySelector('.gd-rh').insertBefore(e, r.n.querySelector('.gd-dt')); return e; };
  const ta = pin(a, T[0][2]), tb = pin(b, T[0][1]);
  const s = gserp({query: '', tab: 0, count: 'Khoảng 410.000 kết quả (0,38 giây)'}, [a.n, b.n]);
  tl.type(s.q, q, .3, 1);
  const rows = T.map(t => h('div', 'au-tr', [h('span', 'au-tq', t[0]), h('code', 'au-tc', t[1]), h('code', 'au-tc', t[2]), gchip(t[4], 'info')]));
  const note = h('span', 0, 'Chọn một dòng để xem việc cần làm');
  const dr = h('div', 'au-dr', [
    h('div', 'au-dh2', [ai('warn'), h('b', 0, 'Hai trang cùng hiện cho một lượt tìm'), h('span', 'au-hc', T.length + ' chủ đề')]),
    h('div', 'au-tr hd', ['Lượt tìm', 'Trang hiện', 'Trang kia', 'Việc cần làm'].map(x => h('span', 0, x))),
    rows, h('div', 'au-tw', [ai('right'), note])]);
  s.page.appendChild(dr);
  tl.at(ta, 1.7); tl.mark(a.n, 1.8); tl.on(a.n, 2.6, 'off');
  tl.at(tb, 2.7); tl.mark(b.n, 2.8); tl.on(b.n, 3.6, 'off');
  tl.at(dr, 3.2); rows.forEach((r, i) => tl.at(r, 3.6 + i * .22));
  const walk = [[4.7, 0], [5.9, 2], [7.1, 3]];
  walk.forEach(([t, i], k) => { tl.go(rows[i], t - .1, {px: .3, click: true}); tl.on(rows[i], t, 'cur'); if (k) tl.on(rows[walk[k - 1][1]], t - .1, 'off'); });
  tl.swap(note, [{t: -1, text: 'Chọn một dòng để xem việc cần làm'}, ...walk.map(([t, i]) => ({t: t + .1, text: T[i][3]}))]);
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 7.4, CALL)]);
}

/* ---------- the titles and descriptions: five kinds of problem, one example page each ---------- */
export function auTitles(sc, tl) {
  const T = A.titles, pages = sum(T.map(t => t[1])), now = [
    ['Nến thơm nắp gỗ 200 g – Quà tặng', 'Cùng tiêu đề với /nen-thom'], ['Quà tặng', 'Chỉ một từ, không nói bán gì'], ['(chưa có mô tả)', 'Google tự lấy đoạn chữ trên trang'],
    ['Mô tả giống ba trang sản phẩm khác', 'Khách nhìn thấy cùng một câu'], ['Nến thơm gỗ tuyết tùng nắp gỗ 200 g handmade – Quà tặng tân gia, sinh nhật – Nhà Thơm (mẫu)', 'Dài, bị cắt ở cuối']];
  const rows = T.map(t => h('div', 'au-tl', [
    h('div', 'au-tm', [h('b', 0, t[0]), h('span', 'au-tn', t[1] + ' trang')]), h('span', 'au-bar', [h('i', 0, null, {style: `width:${Math.round(t[1] / 11 * 100)}%`})]), gchip(t[4], LV[t[4]])]));
  rows.forEach((r, i) => tl.at(r, .4 + i * .25));
  const f1 = h('span', 'au-fv mono', T[0][2]), f2 = h('span', 'au-fv', now[0][0]), f3 = h('span', 'au-fv ok', T[0][3]), f4 = h('span', 'au-fw', now[0][1]);
  const card = tl.at(h('div', 'au-dc', [
    h('div', 'au-fk', [h('span', 'au-fl', 'Trang ví dụ'), f1]), h('div', 'au-fk', [h('span', 'au-fl', 'Đang hiển thị'), f2, f4]), h('div', 'au-fk', [h('span', 'au-fl', 'Nên làm'), f3])]), 1.2);
  const head = h('div', 'au-hd', [h('b', 0, 'Tiêu đề và mô tả'), h('span', 'au-hc', `${T.length} loại · ${pages} trang · gộp thành ${S.audit.groups[3][1]} việc`), h('span', 'au-sf'),
    h('span', 'au-sg2', [h('i', 'on', 'Theo loại'), h('i', 0, 'Theo trang')])]);
  const walk = [[2.2, 0], [3.9, 1], [5.6, 4]];
  walk.forEach(([t, i], k) => { tl.go(rows[i], t - .1, {px: .3, click: k > 0}); tl.on(rows[i], t, 'cur'); if (k) tl.on(rows[walk[k - 1][1]], t - .1, 'gone'); });
  // one list of texts per field: the first row at the start, then the example of each row the cursor reaches
  [[f1, i => T[i][2]], [f2, i => now[i][0]], [f3, i => T[i][3]], [f4, i => now[i][1]]].forEach(([n, val]) => tl.swap(n, [{t: -1, text: val(0)}, ...walk.slice(1).map(([t, i]) => ({t: t + .2, text: val(i)}))]));
  tl.mark(f3, 6.3);
  return wrap([win('quantri.nhathom.example › seo › tieu-de', [head, h('div', 'au-bd2', [h('div', 'au-ls', rows), card])], 'Tiêu đề và mô tả'), callout(sc.callout, tl, sc.callAt ?? 6, CALL)]);
}

/* ---------- the categories and the links inside the website that lead to them ---------- */
export function auLinks(sc, tl) {
  const C = A.cats, top = C[0][2];
  const ghost = tl.at(h('span', 'au-mi ghost', [C[4][0], h('em', 0, 'đề xuất')]), 5.6);
  const menu = h('div', 'au-mn', [h('b', 'au-br', 'Nhà Thơm'), C.filter(c => c[3] === 'Có').map(c => h('span', 'au-mi', c[0])), ghost, h('span', 'au-sf'), ai('cart')]);
  const rows = C.map((c, i) => tl.at(h('div', 'au-lr' + (c[3] === 'Có' ? '' : ' lo'), [h('b', 0, c[0]), h('code', 'au-tc', c[1]),
    h('span', 'au-lb', [h('span', 'au-lt', [h('i', 0, null, {style: `width:${Math.max(2, Math.round(c[2] / top * 100))}%`})]), h('em', 0, String(c[2]))]), gchip(c[3] === 'Có' ? 'Có trong menu' : 'Chưa có', c[3] === 'Có' ? 'ok' : 'bad')]), 1.1 + i * .25));
  const head = h('div', 'au-hd', [h('b', 0, 'Liên kết nội bộ theo danh mục'), h('span', 'au-hc', 'Quét 28/09 · ' + S.tech.crawl.total + ' trang'), h('span', 'au-sf')]);
  const th = tl.at(h('div', 'au-lr hd', ['Danh mục', 'Địa chỉ', 'Link nội bộ trỏ tới', 'Menu'].map(x => h('span', 0, x))), .9);
  tl.at(menu, .4);
  tl.go(menu, .8, {px: .3});
  tl.go(rows[3], 3.2, {px: .4}); tl.mark(rows[3], 3.3); tl.on(rows[3], 4.2, 'off');
  tl.go(rows[4], 4.4, {px: .4}); tl.mark(rows[4], 4.5); tl.on(rows[4], 5.4, 'off');
  tl.go(ghost, 5.5, {px: .5});
  const tip = tl.at(h('div', 'au-tw au-tp', [ai('right'), h('span', 0, 'Đề xuất: đưa ' + C.filter(c => c[3] !== 'Có').map(c => c[0]).join(', ') + ' vào menu')]), 5.9);
  return wrap([win('quantri.nhathom.example › seo › lien-ket-noi-bo', [head, h('div', 'au-mw', [h('span', 'au-fl', 'Menu trên website'), menu]), th, rows, tip], 'Liên kết nội bộ'), callout(sc.callout, tl, sc.callAt ?? 6.2, CALL)]);
}

/* ---------- the list of issues: a sheet with a slicer on the level ---------- */
export function auIssues(sc, tl) {
  const I = A.issues;
  const rows = I.map(r => [r[0], r[1], r[2], String(r[3]), gchip(r[4], LV[r[4]]), r[5], gchip(r[6], ST[r[6]])]);
  const st = (t, r, c) => ({t, r, c, ref: 'ABCDEFG'[c] + (r + 2), fx: String(I[r][c])});
  const s = gwalk({name: 'Danh sách vấn đề SEO · ' + S.site, tabs: ['Vấn đề', 'Tóm tắt'], head: ['Mã', 'Vấn đề', 'Nhóm', 'Trang', 'Mức', 'Người làm', 'Trạng thái'],
    w: ['40px', 'minmax(0,1fr)', '92px', '36px', '46px', '62px', '78px'], r: [3], rows, total: 9}, tl, [st(2, 0, 1), st(3.2, 3, 1), st(5.7, 2, 1), st(7, 2, 6)]);
  s.grid.classList.add('au-wr');
  const lv = h('span', 'au-slt', 'Mức: Tất cả'), slicer = h('span', 'au-sl', [lv, ai('down')]);
  const all = sum(A.groups.map(g => g[1])), cnt = h('span', 'au-fn');
  tl.swap(cnt, [{t: -1, text: `Hiển thị ${all} vấn đề`}, {t: 4.4, text: `Hiển thị ${A.levels[0][1]} trong ${all} vấn đề`}]);
  const bar = h('div', 'au-fb', [h('span', 'au-fl', 'Bộ cắt'), slicer, cnt]);
  s.page.insertBefore(bar, s.grid);
  tl.go(slicer, 4.1, {px: .5, click: true}); tl.on(slicer, 4.4, 'sel');
  tl.swap(lv, [{t: -1, text: 'Mức: Tất cả'}, {t: 4.4, text: 'Mức: Cao'}]);
  I.forEach((r, i) => { if (r[4] !== 'Cao') tl.on(s.rows[i], 4.6, 'dim'); });
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the order of work: effect on one side, effort on the other ---------- */
export function auTodo(sc, tl) {
  const D = A.todo, Q = [['Cao', 'Ít', 'Làm ngay', 'q0'], ['Cao', 'Nhiều', 'Lên lịch', 'q1'], ['Thấp', 'Ít', 'Làm khi rảnh', 'q2'], ['Thấp', 'Nhiều', 'Chưa cần', 'q3']];
  const cards = D.map((d, i) => h('div', 'au-cd', [h('i', 'au-no', String(i + 1)), h('span', 'au-cw', d[0]), h('span', 'au-co', d[3])]));
  const quads = Q.map(([ef, ex, name, k], q) => {
    const mine = D.map((d, i) => (d[1] === ef && d[2] === ex ? cards[i] : null)).filter(Boolean);
    mine.forEach((c, j) => tl.at(c, 1 + q * .7 + j * .25));
    return tl.at(h('div', 'au-qd ' + k, [h('div', 'au-qh', [h('b', 0, name), h('span', 'au-qn', String(mine.length))]), mine]), .4 + q * .2);
  });
  const mx = h('div', 'au-mx', [h('span'), h('span', 'au-ax', 'Công sức ít'), h('span', 'au-ax', 'Công sức nhiều'),
    h('span', 'au-ay', 'Tác động cao'), quads[0], quads[1], h('span', 'au-ay', 'Tác động thấp'), quads[2], quads[3]]);
  const head = h('div', 'au-hd', [h('b', 0, 'Thứ tự việc cần làm'), h('span', 'au-hc', `${D.length} việc · số trên thẻ là thứ tự làm`), h('span', 'au-sf')]);
  tl.go(cards[0], 3.4, {px: .4}); tl.mark(cards[0], 3.5); tl.on(cards[0], 4.4, 'off');
  tl.go(cards[3], 4.6, {px: .4}); tl.mark(cards[3], 4.7); tl.on(cards[3], 5.6, 'off');
  tl.go(cards[6], 5.8, {px: .4}); tl.mark(cards[6], 5.9);
  return wrap([win('quantri.nhathom.example › seo › thu-tu-viec', [head, mx], 'Thứ tự việc cần làm'), callout(sc.callout, tl, sc.callAt ?? 6.2, CALL)]);
}

/* ---------- the second opinion on every idea: a document with a verdict and a reason ---------- */
export function auSecond(sc, tl) {
  const X = A.second, V = {'Nên làm': 'ok', 'Chưa cần': 'warn', 'Không nên': 'bad'};
  const rows = X.map((x, i) => {
    const v = tl.at(gchip(x[2], V[x[2]]), .8 + i * .32 + .2);
    return {v, n: tl.at(h('div', 'au-sr', [av(x[1]), h('div', 'au-sb', [h('b', 0, x[0]), h('span', 0, x[3])]), v]), .8 + i * .32)};
  });
  const cnt = k => X.filter(x => x[2] === k).length;
  const head = h('div', 'au-dh', [h('b', 'au-dt', 'Nhận xét lần hai về các đề xuất'), h('span', 'au-ds', 'Mỗi đề xuất được xem lại cùng số liệu của website'),
    h('div', 'au-cs', Object.keys(V).map(k => h('span', 0, [gchip(k, V[k]), ` ${cnt(k)}`])))]);
  [[3.9, 0], [5.1, 5], [6.3, 6]].forEach(([t, i]) => { tl.go(rows[i].n, t - .1, {px: .4}); tl.mark(rows[i].n, t); tl.on(rows[i].n, t + 1, 'off'); });
  return wrap([gdoc({name: 'Nhận xét lần hai về các đề xuất SEO', url: 'docs.google.com/document', title: 'Google Tài liệu'}, [head, h('div', 'au-sl2', rows.map(r => r.n))]), callout(sc.callout, tl, sc.callAt ?? 6.7, CALL)]);
}

/* ---------- the re-check in week 8 of 12: issues, fixed, checked again ---------- */
export function auRecheck(sc, tl) {
  const R = A.recheck, tot = [sum(R.rows.map(r => r[1])), sum(R.rows.map(r => r[2])), sum(R.rows.map(r => r[3]))];
  const wk = h('div', 'au-wk', Array.from({length: R.of}, (_, i) => h('i', i < R.week ? (i === R.week - 1 ? 'on now' : 'on') : '', String(i + 1))));
  const line = (name, a, b, c, cls) => h('div', 'au-rr ' + cls, [h('b', 0, name), h('span', 'au-rn', String(a)),
    h('span', 'au-bar2', [h('b', 'f', null, {style: `--w:${b / a * 100}%`}), h('b', 'c', null, {style: `--w:${c / a * 100}%`})]), h('span', 'au-rt', [h('b', 0, `${b}/${a}`), ` đã sửa · ${c} kiểm tra lại`])]);
  const rows = R.rows.map((r, i) => tl.at(line(r[0], r[1], r[2], r[3], ''), 1 + i * .25));
  const total = tl.at(line('Tổng', tot[0], tot[1], tot[2], 'tt'), 2.4);
  const th = tl.at(h('div', 'au-rr hd', ['Nhóm vấn đề', 'Vấn đề', 'Tiến độ', 'Đã sửa · kiểm tra lại'].map(x => h('span', 0, x))), .8);
  const head = h('div', 'au-hd', [h('b', 0, 'Kiểm tra lại'), h('span', 'au-hc', `Tuần ${R.week} trong ${R.of} tuần`), h('span', 'au-sf'), h('span', 'au-lg', [h('i', 'f'), 'Đã sửa', h('i', 'c'), 'Đã kiểm tra lại'])]);
  tl.at(wk, .4);
  tl.go(rows[0], 3.4, {px: .4}); tl.mark(rows[0], 3.5); tl.on(rows[0], 4.4, 'off');
  tl.go(rows[4], 4.5, {px: .4}); tl.mark(rows[4], 4.6); tl.on(rows[4], 5.5, 'off');
  tl.go(total, 5.7, {px: .4}); tl.mark(total, 5.8);
  return wrap([win('quantri.nhathom.example › seo › kiem-tra-lai', [head, wk, th, rows, total], 'Kiểm tra lại'), callout(sc.callout, tl, sc.callAt ?? 6.1, CALL)]);
}

/* ---------- the crawl of the whole website: 252 addresses read, 19 to look at, one example and one fix for each kind ---------- */
export function auCrawl(sc, tl) {
  const C = S.tech.crawl, R = S.tech.redirect, bad = C.tabs.slice(1), CI = 251.3, gl = C.ok / C.total * CI, wl = C.bad / C.total * CI;
  const ex = [
    [C.rows[3][0], '404', 'Nối về danh mục gần nhất hoặc gỡ link đang trỏ tới'],
    [C.rows[2][0], '200', 'Đặt canonical về ' + C.rows[0][0]],
    [C.rows[1][0], '200', 'Viết lại tiêu đề “' + C.rows[1][2] + '” cho rõ trang bán gì'],
    [R[2][0], '302', 'Đổi 302 thành 301 nếu trang đã chuyển hẳn']];
  const donut = h('div', 'au-dn', [html('<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="bg" cx="50" cy="50" r="40"/><circle class="g" cx="50" cy="50" r="40" style="--l:' + gl.toFixed(1) + '"/>' +
    '<circle class="w" cx="50" cy="50" r="40" stroke-dashoffset="' + (-gl).toFixed(1) + '" style="--l:' + wl.toFixed(1) + '"/></svg>'), h('div', 'au-dm', [h('b', 0, String(C.total)), h('span', 0, 'địa chỉ')])]);
  const lk = (cls, name, n) => h('div', 'au-lk', [h('i', cls), h('span', 0, name), h('b', 0, String(n))]);
  const stk = h('div', 'au-stk', bad.map(([, n], i) => h('i', 's' + i, null, {style: '--w:' + (n / C.bad * 100).toFixed(1) + '%'})));
  const side = h('div', 'au-sd', [lk('g', 'Bình thường', C.ok), lk('w', 'Cần xem', C.bad), h('span', 'au-fl', 'Địa chỉ cần xem chia theo loại'), stk]);
  const rows = bad.map(([name, n], i) => tl.at(h('div', 'au-cr', [h('span', 'au-ty', [h('i', 's' + i), name]), h('b', 'au-cn', String(n)),
    h('span', 'au-ex', [h('code', 'au-tc', ex[i][0]), h('i', 'au-cc c' + ex[i][1], ex[i][1])]), h('span', 'au-fx', ex[i][2])]), 1.6 + i * .25));
  const th = tl.at(h('div', 'au-cr hd', ['Loại', 'Số', 'Ví dụ', 'Việc cần làm'].map(x => h('span', 0, x))), 1.4);
  const btn = h('span', 'au-bt', [ai('download'), 'Xuất danh sách']);
  const head = h('div', 'au-hd', [h('b', 0, 'Quét website'), h('span', 'au-hc', 'Quét ngày 5 thg 10, 2026 · ' + C.total + ' địa chỉ công khai'), h('span', 'au-sf'), btn]);
  const toast = tl.at(h('div', 'au-ts', [ai('ok'), h('span', 0, 'Đã tạo danh sách ' + C.bad + ' địa chỉ cần sửa')]), 6.6);
  tl.on(donut, .5, 'on'); tl.on(stk, 1.1, 'on');
  tl.go(donut, .9, {px: .5});
  tl.go(rows[1], 2.9, {px: .3, click: true}); tl.mark(rows[1], 3); tl.on(rows[1], 3.9, 'off');
  tl.go(rows[0], 4.1, {px: .3}); tl.mark(rows[0], 4.2); tl.on(rows[0], 5.1, 'off');
  tl.go(rows[3], 5.2, {px: .3}); tl.mark(rows[3], 5.3); tl.on(rows[3], 6, 'off');
  tl.go(btn, 6.3, {click: true}); tl.on(btn, 6.4, 'press');
  return wrap([win('quantri.' + S.site + ' › seo › quet', [head, h('div', 'au-sm', [donut, side]), th, rows, toast], 'Quét website'), callout(sc.callout, tl, sc.callAt ?? 7, CALL)]);
}

/* ---------- the speed of the three kinds of page on a phone; the heavy picture of the product page, then the page measured again ---------- */
export function auSpeed(sc, tl) {
  const P = A.speed, SP = S.tech.speed, N = S.tech.net, B = SP.before, AF = SP.after, FIX = 6.4, CG = 100.5, NF = N.after['nen-nap-go.jpg'];
  const gauge = (b, a) => {
    const v = h('span', 'au-gv');
    if (a !== b) tl.swap(v, [{t: -1, text: String(b)}, {t: FIX + .3, text: String(a)}]); else v.textContent = String(b);
    const g = h('div', 'au-g ' + (b >= 90 ? 'ok' : 'mid'), [html('<svg viewBox="0 0 40 40" aria-hidden="true"><circle class="bg" cx="20" cy="20" r="16"/><circle class="arc" cx="20" cy="20" r="16" style="--b:' +
      (b / 100 * CG).toFixed(1) + ';--a:' + (a / 100 * CG).toFixed(1) + '"/></svg>'), v]);
    tl.on(g, .6, 'on'); tl.on(g, FIX, 'fixed');
    return g;
  };
  const rows = P.map((p, i) => {
    const fix = i === 1, a = fix ? AF.score : p[2], lcp = h('span', 'au-lc'), why = h('span', 'au-wy'), st = h('i', 'au-sc');
    const sw = (n, b, c) => fix ? tl.swap(n, [{t: -1, text: b}, {t: FIX + .3, text: c}]) : (n.textContent = b);
    sw(lcp, p[3], AF.m[1][1]); sw(why, p[4], 'Ảnh đã nén còn ' + NF[2]); sw(st, p[2] >= 90 ? 'Tốt' : 'Cần cải thiện', 'Tốt');
    if (fix) tl.on(st, FIX + .3, 'fixed');
    const g = gauge(p[2], a);
    return tl.at(h('div', 'au-sp', [h('span', 'au-pk', [h('b', 0, p[0]), h('code', 'au-tc', p[1])]), g, lcp, why, st]), .5 + i * .25);
  });
  const th = tl.at(h('div', 'au-sp hd', ['Loại trang', 'Điểm', 'LCP', 'Nguyên nhân chính', 'Mức'].map(x => h('span', 0, x))), .3);
  const lab = h('span', 0); tl.swap(lab, [{t: -1, text: 'Đo lại'}, {t: FIX - .4, text: 'Đang đo…'}, {t: FIX + .5, text: 'Đã đo lại'}]);
  const btn = h('span', 'au-bt', [ai('sync'), lab]); tl.on(btn, FIX - .4, 'press');
  const opp = SP.opp.map((o, i) => { const n = tl.at(h('div', 'au-op', [h('i', 'au-ow', '▲'), h('span', 'au-ot', o[0]), h('span', 'au-os', o[1])]), 3.5 + i * .2); tl.on(n, FIX + .2, 'done'); return n; });
  const fn = h('code', 'au-tc'), fz = h('b', 'au-fz');
  tl.swap(fn, [{t: -1, text: N.rows[0][0]}, {t: FIX + .3, text: NF[0]}]); tl.swap(fz, [{t: -1, text: N.rows[0][2]}, {t: FIX + .3, text: NF[2]}]);
  const file = tl.at(h('div', 'au-fe', [ai('warn'), h('span', 0, 'Ảnh nặng nhất của trang'), fn, fz]), 4.1); tl.on(file, FIX + .3, 'fixed');
  const panel = tl.at(h('div', 'au-pn', [h('div', 'au-ph', [h('b', 0, 'Việc nên làm cho ' + P[1][1]), h('span', 'au-sf'), btn]), opp, file]), 3.2);
  const head = h('div', 'au-hd', [h('b', 0, 'Tốc độ theo loại trang'), h('span', 'au-hc', 'Điện thoại · đo trong phòng thí nghiệm'), h('span', 'au-sf'), h('span', 'au-sg2', [h('i', 'on', 'Điện thoại'), h('i', 0, 'Máy tính')])]);
  tl.go(rows[0], 1.8, {px: .3});
  tl.go(rows[1], 2.9, {px: .3, click: true}); tl.on(rows[1], 3, 'cur');
  tl.go(opp[0], 4.3, {px: .3}); tl.mark(opp[0], 4.4); tl.on(opp[0], 5.2, 'off');
  tl.go(file, 5.2, {px: .3}); tl.mark(file, 5.3); tl.on(file, 5.9, 'off');
  tl.go(btn, 5.9, {click: true});
  tl.go(rows[1].children[1], 7, {px: .5});
  return wrap([win('quantri.' + S.site + ' › seo › toc-do', [head, th, rows, panel], 'Tốc độ'), callout(sc.callout, tl, sc.callAt ?? 7.8, CALL)]);
}

export const mocks = {auMess, auScope, auTopics, auTitles, auLinks, auIssues, auTodo, auSecond, auRecheck, auCrawl, auSpeed};
