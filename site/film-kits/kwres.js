// Film kit "kwres": the screens of the keyword research video: the list of phrases the owner guessed (no numbers yet), the sentences customers wrote and the phrase taken from each, the five sources put
// together (412 → 286 → 120), the six groups and the page for each, the results of one search read by the kind of page, the board of what to do first, the season of one phrase (a trends chart), the topics
// other shops cover, the phrases of a new product and the Search Console line of three phrases three months later. Sample data from SEO_SAMPLE.kr of film-universe.js ("Nhà Thơm" is a made-up shop; the
// numbers are ranges and samples); nothing here promises a ranking: the point is which phrases to write for and how to read the numbers. Prefix kr-.
import {h, callout, html, nf} from '../film-kit.js';
import {chrome, wrap} from './core.js';
import {ai} from './atoms.js';
import {gdoc, gwalk, gchip, gres, gserp} from './gdocs.js';
import {SEO_SAMPLE} from '../film-universe.js';

export const deps = ['gdocs', 'atoms'];

const S = SEO_SAMPLE, K = S.kr, CALL = {right: '24px', bottom: '22px'};
const win = (url, body, tab) => chrome(url, h('div', 'at kr-pg', body), 'kr-win', tab);
const head = (title, cap, ...more) => h('div', 'kr-hd', [h('b', 0, title), h('span', 'kr-hc', cap), h('span', 'kr-sf'), more]);
const tile = (tl, n, l, cls, at) => tl.at(h('div', 'kr-tl ' + cls, [h('b', 0, String(n)), h('span', 0, l)]), at);
const TONE = {'Tìm hiểu': 'info', 'So sánh': 'warn', 'Mua': 'ok'};

/* ---------- the situation: a document of guessed phrases, no numbers, and what a customer really wrote ---------- */
export function krMiss(sc, tl) {
  const rows = K.guess.map((g, i) => {
    const q = tl.at(h('em', 'kr-gq', 'chưa biết ai gõ'), 3 + i * .15);
    return tl.at(h('div', 'kr-gl', [h('i', 'kr-no', String(i + 1)), h('span', 'kr-gt', g), q]), .9 + i * .28);
  });
  const wn = tl.at(h('div', 'kr-wn', [ai('warn'), h('b', 0, 'Chưa có số liệu'), h('span', 0, '· chưa biết khách có gõ những cụm này không')]), 4.1);
  const zl = tl.at(h('div', 'kr-zl', [h('i', 'kr-zv', 'Z'), h('div', 'kr-zb', [h('span', 'kr-zs', 'Khách nhắn Zalo cho shop'), h('p', 0, K.seeds[0][0])])]), 4.9);
  const doc = gdoc({name: 'Từ khóa em nghĩ ra', url: 'docs.google.com/document'}, [tl.at(h('div', 'kr-dt', 'Từ khóa em nghĩ ra'), .3), tl.at(h('div', 'kr-ds', 'Ghi nhanh trước buổi họp, chưa tra số liệu'), .5), h('div', 'kr-gls', rows), wn, zl]);
  tl.go(rows[1], 2.3, {px: .3}); tl.mark(rows[1], 2.4); tl.on(rows[1], 3.4, 'off');
  tl.go(rows[3], 3.5, {px: .3}); tl.mark(rows[3], 3.6); tl.on(rows[3], 4.2, 'off');
  tl.go(wn, 4.4, {px: .4});
  tl.go(zl, 5.4, {px: .4}); tl.mark(zl, 5.5);
  return wrap([doc, callout(sc.callout, tl, sc.callAt ?? 5.8, CALL)]);
}

/* ---------- the words of the customers: each sentence gives one phrase written down ---------- */
export function krSeed(sc, tl) {
  const T = [1.9, 2.7, 3.5, 4.3, 5.1, 5.9];
  const rows = K.seeds.map(([text, via], i) => {
    const key = K.keys[i][0], at = text.indexOf(key), mk = h('mark', 'kr-mk', key);
    const ph = tl.at(h('span', 'kr-ph', [ai('search'), K.keys[i][1]]), T[i] + .3);
    const row = tl.at(h('div', 'kr-sd', [h('div', 'kr-st', [h('p', 0, [text.slice(0, at), mk, text.slice(at + key.length)]), h('span', 'kr-sv', [ai('chat'), via])]), ai('right'), ph]), .4 + i * .18);
    tl.go(mk, T[i] - .1, {px: .3}); tl.on(mk, T[i], 'flag');
    return row;
  });
  const cnt = h('span', 0); tl.swap(cnt, [{t: -1, text: 'Chưa ghi cụm nào'}, ...T.map((t, i) => ({t: t + .3, text: `Đã ghi ${i + 1} cụm`}))]);
  const ft = tl.at(h('div', 'kr-ft', [cnt, h('span', 'kr-sf'), h('span', 0, 'Ví dụ 6 trong 96 câu khách hỏi')]), 1.6);
  return wrap([win('quantri.' + S.site + ' › seo › tu-khoa › cau-khach', [head('Câu khách hỏi', 'Tin nhắn, đánh giá, bình luận'), h('div', 'kr-sds', rows), ft], 'Câu khách hỏi'), callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the five sources put together: 412 collected, 286 after the same phrases are joined, 120 kept ---------- */
export function krMerge(sc, tl) {
  const max = Math.max(...K.sources.map(s => s[1]));
  const src = K.sources.map(([n, c], i) => tl.at(h('div', 'kr-sr', [h('span', 'kr-sn', n), h('i', 'kr-sb', [h('span', 'kr-bf', null, {style: `--w:${Math.round(c / max * 100)}%`})]), h('b', 'kr-sc', String(c))]), .5 + i * .2));
  const fn = [];
  K.funnel.forEach(([l, n], i) => {
    if (i) fn.push(tl.at(h('i', 'kr-ar', [ai('down')]), 2 + i * .5));
    fn.push(tl.at(h('div', 'kr-fn s' + i, [h('b', 0, nf(n)), h('span', 0, l)]), 2.1 + i * .5));
  });
  const rows = K.merge.map(([keep, others, n], i) => {
    const ot = h('div', 'kr-ot', others.map(o => h('span', 'kr-oc', o)));
    const top = h('div', 'kr-mh', [ai('right'), h('b', 0, keep), h('span', 'kr-sf'), h('em', 'kr-cn', `gộp ${n} cách viết`)]);
    return {top, row: tl.at(h('div', 'kr-mg', [top, ot]), 3.5 + i * .22)};
  });
  tl.go(src[1], 1.5, {px: .3}); tl.go(fn[4], 3, {px: .4});
  [[0, 5.2], [1, 6.2]].forEach(([k, t]) => { tl.go(rows[k].top, t - .1, {px: .3, click: true}); tl.on(rows[k].row, t, 'open'); });
  tl.mark(rows[0].row, 5.3); tl.on(rows[0].row, 6.1, 'off');
  const lab = tl.at(h('span', 'kr-lb', 'Cùng một ý, viết nhiều kiểu'), 3.3);
  return wrap([win('quantri.' + S.site + ' › seo › tu-khoa › gop', [head('Gộp cụm từ', '5 nguồn · chạy ngày 5 thg 10, 2026'), h('div', 'kr-mt', [h('div', 'kr-sc2', [h('span', 'kr-lb', 'Năm nguồn'), src]), h('div', 'kr-fc', fn)]), lab, h('div', 'kr-mgs', rows.map(r => r.row))], 'Gộp cụm từ'), callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the six groups of phrases and the page that takes each one; one group has no page yet ---------- */
export function krCluster(sc, tl) {
  const max = Math.max(...K.groups.map(g => g[1])), all = K.groups.reduce((a, g) => a + g[1], 0), onMap = K.groups.reduce((a, g) => a + g[2], 0);
  const cards = K.groups.map(([n, k, m, pg], i) => tl.at(h('div', 'kr-gp' + (m ? '' : ' no'), [
    h('div', 'kr-gh', [h('b', 0, n), h('span', 'kr-gk', String(k))]), h('div', 'kr-gb', [h('i', 0, null, {style: `--w:${Math.round(k / max * 100)}%`})]),
    h('span', 'kr-gm', `${m} cụm đã có trên bản đồ từ khóa`), h('span', 'kr-eg', ['Ví dụ: ', h('em', 0, K.eg[i])]), m ? h('code', 'kr-pgc', pg) : h('span', 'kr-pgc bad', pg)]), .5 + i * .22));
  const dtl = h('span', 0);
  tl.swap(dtl, [{t: -1, text: 'Chọn một nhóm để xem trang nhận'}, {t: 3.5, text: `Phòng ngủ · ${K.groups[1][1]} cụm · trang ${K.groups[1][3]} nhận cả nhóm`}, {t: 5.3, text: `Mùa lễ · ${K.groups[5][1]} cụm · chưa có trang nhận, cần làm trang mới`}]);
  const strip = tl.at(h('div', 'kr-dl', [ai('right'), dtl]), 2.6);
  tl.go(cards[1], 3.3, {px: .4, click: true}); tl.on(cards[1], 3.4, 'cur'); tl.on(cards[1], 5.1, 'off');
  tl.go(cards[5], 5.0, {px: .4, click: true}); tl.on(cards[5], 5.2, 'cur');
  const tiles = h('div', 'kr-tls', [tile(tl, all, 'cụm giữ lại', '', 1.9), tile(tl, K.groups.length, 'nhóm chủ đề', '', 2.1), tile(tl, onMap, 'đã có trên bản đồ', 'w', 2.3)]);
  return wrap([win('quantri.' + S.site + ' › seo › tu-khoa › nhom', [head('Nhóm chủ đề', `${all} cụm · ${K.groups.length} nhóm`), h('div', 'kr-gs', cards), strip, tiles], 'Nhóm chủ đề'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- the customer's side: the results of one search, each one read by the kind of page ---------- */
export function krIntent(sc, tl) {
  const I = K.intent, rs = I.rows.map((r, i) => gres({name: r[0], url: r[1], title: r[2], desc: I.descs[i]}, 'kr-r'));
  I.rows.forEach((r, i) => {
    const dh = rs[i].n.querySelector('.gd-rh'), dt = rs[i].n.querySelector('.gd-dt');
    dh.insertBefore(h('em', 'kr-pt', r[3]), dt); dh.insertBefore(h('em', 'kr-pt ' + TONE[r[4]], r[4]), dt);
  });
  const vd = h('div', 'kr-vd', [ai('info'), h('b', 0, I.verdict)]), nk = I.rows.filter(r => r[4] === 'Tìm hiểu').length;
  const tls = h('div', 'kr-tls two', [tile(tl, nk, 'kết quả để tìm hiểu', '', 5.1), tile(tl, I.rows.length - nk, 'kết quả để mua', 'w', 5.3)]);
  const s = gserp({query: '', tab: 0, count: I.count}, [rs.map(r => r.n), tls, vd]);
  tl.type(s.q, I.query, .3, .9);
  rs.forEach((r, i) => tl.at(r.n, 1.2 + i * .4));
  tl.at(vd, 5.8);
  [[0, 2.5], [1, 3.8], [2, 5]].forEach(([i, t]) => { tl.go(rs[i].n.querySelector('.kr-pt'), t, {px: .4}); tl.mark(rs[i].n, t + .1); tl.on(rs[i].n, t + 1.1, 'off'); });
  tl.go(vd, 6.1, {px: .4});
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- the board: what to write first, what later, what to keep ---------- */
export function krPriority(sc, tl) {
  const P = K.prio, COLS = [['Làm trước', [0, 2], 'a'], ['Làm sau', [4], 'b'], ['Giữ', [1, 3], 'c']], cards = [];
  const NOW = {'Chưa có': 'bad', 'Cần viết lại': 'warn', 'Có': 'ok'};
  const cols = COLS.map(([name, idx, cls], c) => tl.at(h('div', 'kr-col ' + cls, [h('div', 'kr-ch', [h('i', 'kr-cd'), h('b', 0, name), h('span', 'kr-cc', String(idx.length))]), idx.map((k, j) => {
    const [p, srch, near, now, work] = P[k];
    const n = tl.at(h('div', 'kr-kc', [h('b', 0, p), h('div', 'kr-km', [h('span', 0, [ai('search'), `${srch} lượt/tháng`]), h('span', 0, `Gần sản phẩm: ${near}`)]), h('div', 'kr-kw', [gchip(now, NOW[now]), h('span', 0, work)])]), .9 + c * .3 + j * .25);
    cards[k] = n; return n;
  })]), .4 + c * .25));
  const txt = k => `${P[k][0]} · trang hiện có: ${P[k][3] === 'Có' ? 'đã có' : P[k][3].toLowerCase()} · việc: ${P[k][4].toLowerCase()}`;
  const dtl = h('span', 0); tl.swap(dtl, [{t: -1, text: 'Chọn một cụm để xem việc cần làm'}, {t: 3, text: txt(0)}, {t: 4.6, text: txt(2)}, {t: 6.1, text: txt(4)}]);
  const strip = tl.at(h('div', 'kr-dl', [ai('right'), dtl]), 2.2);
  [[0, 3], [2, 4.6], [4, 6.1]].forEach(([k, t], i, a) => { tl.go(cards[k], t - .1, {px: .3, click: true}); tl.on(cards[k], t, 'cur'); if (i) tl.on(cards[a[i - 1][0]], t - .1, 'off'); });
  return wrap([win('quantri.' + S.site + ' › seo › tu-khoa › uu-tien', [head('Thứ tự làm', `${P.length} cụm · lượt tìm là dải ước tính`), h('div', 'kr-bd', cols), strip], 'Thứ tự làm'), callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- the season of one phrase: a trends chart, the peak and the date to publish before ---------- */
const smooth = p => p.map((q, i) => {
  if (!i) return `M${q[0]},${q[1]}`;
  const a = p[i - 2] || p[i - 1], b = p[i - 1], d = p[i + 1] || q;
  const f = x => x.toFixed(1);
  return `C${f(b[0] + (q[0] - a[0]) / 6)},${f(b[1] + (q[1] - a[1]) / 6)} ${f(q[0] - (d[0] - b[0]) / 6)},${f(q[1] - (d[1] - b[1]) / 6)} ${f(q[0])},${f(q[1])}`;
}).join('');
export function krSeason(sc, tl) {
  const Z = K.season, W = 520, H = 235, x0 = 34, x1 = 506, y0 = 195, y1 = 50, X = i => x0 + i * (x1 - x0) / (Z.values.length - 1), Y = v => y0 - v / 100 * (y0 - y1);
  const pts = Z.values.map((v, i) => [X(i), Y(v)]), line = smooth(pts), pk = Z.months.indexOf(Z.peak), pu = 9;
  const grid = [0, 50, 100].map(v => `<line x1="${x0}" y1="${Y(v)}" x2="${x1}" y2="${Y(v)}" stroke="#e8eaed"/><text x="${x0 - 8}" y="${Y(v) + 3.5}" text-anchor="end">${v}</text>`).join('');
  const lab = Z.months.map((m, i) => `<text x="${X(i)}" y="${y0 + 17}" text-anchor="middle">${m}</text>`).join('');
  const svg = html(`<svg class="kr-sv2" viewBox="0 0 ${W} ${H}" aria-hidden="true">${grid}${lab}<path class="kr-ar2" d="${line}L${X(11)},${y0}L${x0},${y0}Z"/><path class="kr-ln" pathLength="1" d="${line}"/><line class="kr-pl" x1="${X(pu)}" y1="${y1 - 6}" x2="${X(pu)}" y2="${y0}"/></svg>`);
  const pc = i => `left:calc(${(X(i) / W * 100).toFixed(2)}% - 5px);top:calc(${(Y(Z.values[i]) / H * 100).toFixed(2)}% - 5px)`;
  const dPk = tl.at(h('i', 'kr-dot', null, {style: pc(pk)}), 3.4), dPu = tl.at(h('i', 'kr-dot pu', null, {style: pc(pu)}), 5);
  const tip = tl.at(h('div', 'kr-tp', [h('b', 0, `${Z.peak} · ${Z.values[pk]}`), h('span', 0, 'tháng cao nhất')]), 3.6);
  tip.style.right = '4px'; tip.style.top = `calc(${(Y(Z.values[pk]) / H * 100).toFixed(2)}% - 40px)`;
  const flag = tl.at(h('div', 'kr-fg', [ai('calendar'), `Đăng bài trước ${Z.publish}`]), 5.1);
  flag.style.left = `calc(${(X(pu) / W * 100).toFixed(2)}% - 124px)`; flag.style.top = `calc(${((y1 - 6) / H * 100).toFixed(2)}% + 2px)`;
  const box = h('div', 'kr-cx', [svg, dPk, dPu, tip, flag]);
  tl.on(svg.querySelector('.kr-ln'), .6, 'draw'); tl.on(svg.querySelector('.kr-ar2'), 1.6, 'show'); tl.on(svg.querySelector('.kr-pl'), 5, 'show');
  tl.go(box, .8, {px: .15, py: .7}); tl.go(dPk, 3.3, {px: .5}); tl.go(dPu, 4.9, {px: .5});
  const note = tl.at(h('div', 'kr-nt', [ai('info'), h('span', 0, [h('b', 0, '100'), ' là tháng được tìm nhiều nhất, không phải số lượt tìm. Bài về mùa nên đăng trước đỉnh một thời gian.'])]), 5.9);
  const bar = h('div', 'kr-tb', [h('span', 'kr-tt', [h('i', 'kr-bl'), Z.term]), h('span', 0, 'Việt Nam · 12 tháng qua · Mọi danh mục')]);
  return wrap([win('trends.google.com › explore', [h('div', 'kr-gt2', [h('b', 0, 'Google Trends'), h('span', 'kr-sf'), h('span', 'kr-gx', 'Khám phá')]), bar, box, note], 'Google Trends'), callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- the topics other shops cover and this shop does not: a sheet ---------- */
export function krGap(sc, tl) {
  const rows = K.gap.map(r => [r[0], ...[1, 2, 3].map(j => gchip(r[j], r[j] === 'Có' ? 'ok' : 'bad')), r[4]]);
  const st = (t, r, c) => ({t, r, c, ref: 'ABCDE'[c] + (r + 2), fx: K.gap[r][c]});
  const s = gwalk({name: 'Chủ đề đối thủ có, Nhà Thơm chưa có', tabs: ['Khoảng trống', 'Ghi chú'], head: ['Chủ đề', 'Nhà Thơm', 'chamnha.example', 'songdep.example', 'Việc cần làm'],
    w: ['108px', '70px', '104px', '104px', 'minmax(0,1fr)'], r: [], rows, total: 9}, tl, [st(1.9, 0, 4), st(3.2, 1, 4), st(4.6, 2, 4), st(5.9, 3, 4)]);
  s.grid.classList.add('kr-wr');
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- a new product: the phrases written before the page goes up, and where each one goes ---------- */
export function krLaunch(sc, tl) {
  const L = K.launch;
  const card = tl.at(h('div', 'kr-pc', [h('div', 'kr-pi', [h('b'), h('em')]), h('b', 'kr-pn', L.product), h('span', 'kr-ps', 'Sản phẩm mới, chưa có bài nào'), h('span', 'kr-pq', `${L.count} cụm cần viết`)]), .4);
  const th = tl.at(h('div', 'kr-lr hd', ['Cụm từ', 'Ý định', 'Trang nhận'].map(x => h('span', 0, x))), .8);
  const rows = L.rows.map(([p, it, pg], k) => tl.at(h('div', 'kr-lr', [h('b', 'kr-lp', p), gchip(it, TONE[it]), h('span', 'kr-lg', [ai('link'), pg])]), 1.1 + k * .3));
  const btn = tl.at(h('span', 'kr-bt', [ai('plus'), 'Thêm vào bản đồ từ khóa']), 2.6);
  const ft = tl.at(h('div', 'kr-ft', `Hiển thị ${L.rows.length} trong ${L.count} cụm`), 2.2);
  const toast = tl.at(h('div', 'kr-ts', [ai('ok'), h('span', 0, `Đã thêm ${L.count} cụm vào bản đồ từ khóa`)]), 6);
  tl.go(card, .9, {px: .4});
  rows.forEach((r, k) => { const t = 2.9 + k * .6; tl.go(r, t, {px: .3}); tl.mark(r, t + .1); tl.on(r, t + .7, 'off'); });
  tl.go(btn, 5.6, {px: .5, click: true});
  return wrap([win('quantri.' + S.site + ' › seo › san-pham-moi', [head('Sản phẩm mới', 'Nến sáp ong · chuẩn bị trước khi đăng'), h('div', 'kr-lc', [card, h('div', 'kr-ll', [th, rows, ft])]), btn, toast], 'Sản phẩm mới'), callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- three months later: the Search Console line of three phrases, then and now ---------- */
export function krTrend(sc, tl) {
  const T = K.trend, th = ['Truy vấn', 'Lượt hiển thị', 'Lượt nhấp', 'Vị trí'];
  const pair = (a, b, f = nf) => h('span', 'kr-pr', [h('span', 'kr-o', typeof a === 'number' ? f(a) : a), ai('right'), h('b', 0, typeof b === 'number' ? f(b) : b)]);
  const hd = tl.at(h('div', 'kr-tr hd', th.map(x => h('span', 0, x))), .8);
  const rows = T.map(([p, i0, i1, c0, c1, p0, p1], k) => tl.at(h('div', 'kr-tr', [h('b', 'kr-tq', p), pair(i0, i1), pair(c0, c1), pair(p0, p1)]), 1.2 + k * .35));
  const chips = tl.at(h('div', 'kr-fl', [h('span', 'kr-fc2', 'Ngày: 3 tháng gần nhất'), h('span', 'kr-fc2', 'So với: 3 tháng trước đó'), h('span', 'kr-sf'), h('span', 'kr-fc2 ph', 'Thêm bộ lọc')]), .4);
  const sum = i => T.reduce((a, r) => a + r[i], 0);
  const tiles = tl.at(h('div', 'kr-mx', [['Lượt nhấp, ba cụm', 3, 4], ['Lượt hiển thị, ba cụm', 1, 2]].map(([l, a, b], k) => h('div', 'kr-mi c' + k, [h('span', 0, l), h('b', 0, [h('span', 'kr-o', nf(sum(a))), ai('right'), nf(sum(b))])]))), .6);
  const note = tl.at(h('div', 'kr-nt', [ai('info'), h('span', 0, 'Vị trí nhỏ hơn là gần đầu trang hơn. Đọc cả ba số cùng nhau; số thật còn phụ thuộc mùa và Google.')]), 5.7);
  tl.go(hd, 1, {px: .5});
  rows.forEach((r, k) => { const t = 2.4 + k * 1.2; tl.go(r, t, {px: .3}); tl.mark(r, t + .1); tl.on(r, t + 1.1, 'off'); });
  const bar = h('div', 'kr-sc3', [h('b', 0, 'Search Console'), h('span', 'kr-pp', S.site), h('span', 'kr-sf'), h('span', 0, 'Hiệu suất')]);
  return wrap([win('search.google.com › search-console › performance', [bar, h('div', 'kr-bdy', [chips, tiles, hd, rows, note])], 'Search Console'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

export const mocks = {krMiss, krSeed, krMerge, krCluster, krIntent, krPriority, krSeason, krGap, krLaunch, krTrend};
