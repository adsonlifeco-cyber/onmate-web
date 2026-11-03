// Film kit "techseo": the screens of the Technical SEO video, re-created in code with sample data of the made-up website nhathom.example (SEO_SAMPLE.tech of film-universe.js): the Search Console URL
// inspection, robots.txt, the sitemaps report, a crawl report, the reason of a page left out of Google, the source of a page, the redirect map, PageSpeed Insights, the Network panel,
// the Rich Results Test, the watch list and the change log. Every window carries the "dựng lại · dữ liệu mẫu" badge; the real screens can differ. Nothing here promises a ranking.
import {h, callout, html} from '../film-kit.js';
import {chrome, wrap, ico} from './core.js';
import {ai} from './atoms.js';
import {gsheet, gdoc, gchip} from './gdocs.js';
import {scWin, head} from './sconsole.js';
import {SEO_SAMPLE} from '../film-universe.js';

export const deps = ['sconsole', 'gdocs', 'atoms'];

const S = SEO_SAMPLE, T = S.tech, CALL = {right: '24px', bottom: '22px'};
const cell = (row, j) => row.children[j + 1];
const win = (url, body, tab) => chrome(url, h('div', 'at tq-pg', body), 'tq-win', tab);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a line of HTML / JSON with its colours (tag names, attribute names, values)
const hcol = l => html(`<span class="tq-cl">${esc(l).replace(/(&lt;\/?)([a-z0-9!]+)|( [a-z:-]+)=|("[^"]*")/gi, (m, a, b, c, d) => b ? `${a}<i class="tq-tg">${b}</i>` : c ? `<i class="tq-an">${c}</i>=` : `<i class="tq-av">${d}</i>`)}</span>`);
const jcol = l => html(`<span class="tq-cl">${esc(l).replace(/("[^"]*")(:)?/g, (m, s, c) => c ? `<i class="tq-an">${s}</i>:` : `<i class="tq-av">${s}</i>`)}</span>`);
const codeLine = (l, i, col) => h('div', 'tq-cd', [h('i', 'tq-no', String(i + 1)), col(l)]);
const sheetTone = {'Đã chạy': 'ok', 'Cần xem': 'warn', 'Chưa chạy': 'bad'};

/* ---------- Search Console, URL inspection: the page is not on Google and the last line says why ---------- */
export function tqInspect(sc, tl) {
  const I = T.inspect;
  const url = h('div', 'tq-ub', [ai('search'), h('span', 0, I.url)]);
  const card = tl.at(h('div', 'tq-sc', [h('i', 'tq-si', [ai('info')]), h('div', 'tq-sx', [h('span', 'tq-s1', I.state), h('span', 'tq-s2', I.why)])]), .4);
  const acts = tl.at(h('div', 'tq-ac', ['Kiểm tra URL đang hoạt động', 'Yêu cầu lập chỉ mục'].map(t => h('span', 0, t))), .8);
  const rows = I.rows.map(([k, v], i) => tl.at(h('div', 'tq-kv', [h('span', 0, k), h('span', i > 4 ? 'tq-bad' : '', v)]), 1.2 + i * .22));
  tl.go(card, 1.2, {px: .3}); tl.go(rows[4], 3.2, {px: .35}); tl.mark(rows[4], 3.3); tl.on(rows[4], 4.6, 'off');
  tl.go(rows[5], 4.8, {px: .45}); tl.mark(rows[5], 4.9);
  return wrap([scWin('Kiểm tra URL', [head('Kiểm tra URL', h('span', 0, '')), url, card, acts, h('div', 'tq-sh', 'Lập chỉ mục trang'), h('div', 'tq-kvs', rows)]), callout(sc.callout, tl, sc.callAt ?? 6, CALL)]);
}

/* ---------- robots.txt in a browser: the lines, and what each kind of line does ---------- */
export function tqRobots(sc, tl) {
  const ln = T.robots.map((l, i) => {
    const m = l.match(/^([A-Za-z-]+:)(.*)$/);
    return tl.at(h('div', 'tq-rl' + (l[0] === '#' ? ' tq-cm' : ''), m ? [h('em', 0, m[1]), m[2]] : (l || ' ')), .3 + i * .15);
  });
  const note = (k, t, at) => tl.at(h('div', 'tq-nt', [h('span', 'tq-nk', k), h('span', 'tq-nd', t)]), at);
  const n1 = note('Disallow', 'Khu không cần Google đọc: giỏ hàng, thanh toán, tìm kiếm trong trang.', 3.1);
  const n2 = note('Allow: /', 'Phần còn lại của website được đọc bình thường.', 4.4);
  const n3 = note('Sitemap', 'Chỉ đường tới danh sách các trang cần được biết đến.', 5.6);
  tl.go(ln[2], 2.5, {px: .3}); tl.mark(ln[2], 2.6); tl.on(ln[2], 3.9, 'off');
  tl.go(ln[5], 3.9, {px: .3}); tl.mark(ln[5], 4); tl.on(ln[5], 5.2, 'off');
  tl.go(ln[7], 5.3, {px: .45}); tl.mark(ln[7], 5.4);
  return wrap([win(S.site + '/robots.txt', [h('div', 'tq-rb', [h('div', 'tq-tx', ln), h('div', 'tq-nts', [n1, n2, n3])]),
    h('div', 'tq-bn', [ai('info'), 'robots.txt quản việc đọc trang, không phải việc trang có hiện trên Google.'])], S.site + '/robots.txt'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- Search Console, sitemaps: type the address of a sitemap, send it, read the new row ---------- */
export function tqSitemap(sc, tl) {
  const typed = h('span', 'tq-ty'); tl.type(typed, 'sitemap-bai-viet.xml', 1, 1.4);
  const inp = h('div', 'tq-in', [h('span', 'tq-pf', S.site + '/'), typed]);
  const btn = h('span', 'tq-bt', 'Gửi'); tl.on(btn, 3.2, 'press');
  const add = h('div', 'tq-ad', [h('span', 'tq-at', 'Thêm sơ đồ trang web mới'), h('div', 'tq-ar', [inp, btn])]);
  const rows = T.sitemaps.map((r, i) => tl.at(h('div', 'tq-sr', [h('span', 'tq-sn', r[0]), h('span', 0, i ? 'Sơ đồ' : 'Chỉ mục'), h('span', 0, r[1]), h('span', 0, r[2]), h('span', 0, [h('i', 'tq-ok'), r[3]]), h('span', 'r', String(r[4]))]), i < 2 ? .4 + i * .2 : 3.5));
  const tb = h('div', 'tq-st', [h('span', 'tq-cp', 'Các sơ đồ trang web đã gửi'),
    h('div', 'tq-sr hd', ['Sơ đồ trang web', 'Loại', 'Đã gửi', 'Lần đọc gần nhất', 'Trạng thái', 'URL'].map((t, i) => h('span', i === 5 ? 'r' : '', t))), rows]);
  const toast = tl.at(h('div', 'tq-ts', [ai('ok'), 'Đã gửi sơ đồ trang web']), 3.4);
  tl.go(inp, .8, {px: .4}); tl.go(btn, 3, {click: true}); tl.go(rows[2], 4.6, {px: .3}); tl.mark(rows[2], 4.7);
  return wrap([scWin('Sơ đồ trang web', [head('Sơ đồ trang web', h('span', 0, '')), add, tb, h('div', 'tq-fn', 'Sơ đồ giúp Google tìm thấy trang; có lập chỉ mục hay không vẫn do Google quyết định.'), toast]),
    callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- a crawl report of the website: counts, filters by problem, one row per address ---------- */
export function tqCrawl(sc, tl) {
  const C = T.crawl, issue = 'Trùng tiêu đề', err = 'Lỗi 404';
  const tile = (l, v, k, at) => tl.at(h('div', 'tq-tl ' + k, [h('span', 'tq-tn', l), h('span', 'tq-tv', String(v))]), at);
  const tiles = h('div', 'tq-tls', [tile('URL đã quét', C.total, 'a', .3), tile('Bình thường', C.ok, 'b', .5), tile('Cần xem', C.bad, 'c', .7)]);
  const tabs = C.tabs.map(([t, n], i) => h('span', i ? '' : 'cur', `${t} ${n}`));
  const rows = C.rows.map((r, i) => {
    const row = h('div', 'tq-cr', [h('span', 'tq-sn', r[0]), h('span', 0, [h('i', 'tq-cc ' + (r[1] === 200 ? 'g' : 'x'), String(r[1]))]), h('span', 0, r[2]), h('span', 0, r[3]), h('span', 0, r[4] ? [h('i', 'tq-is', r[4])] : '')]);
    if (r[4] !== issue) tl.on(row, 2.3, 'd1');
    if (r[4] !== err) tl.on(row, 4.9, 'd2'); else tl.on(row, 4.9, 'u1');
    return tl.at(row, 1 + i * .15);
  });
  tl.on(tabs[0], 2.1, 'off'); tl.on(tabs[2], 2.1, 'go'); tl.on(tabs[2], 4.7, 'off'); tl.on(tabs[1], 4.7, 'go');
  tl.go(tiles.children[2], .9, {px: .5}); tl.go(tabs[2], 2, {click: true}); tl.go(rows[2], 3.4, {px: .3}); tl.mark(rows[2], 3.5); tl.on(rows[2], 4.6, 'off');
  tl.go(tabs[1], 4.6, {click: true}); tl.go(rows[3], 6, {px: .3}); tl.mark(rows[3], 6.1);
  const table = h('div', 'tq-ct', [h('div', 'tq-cr hd', ['Địa chỉ', 'Mã', 'Tiêu đề', 'Chỉ mục', 'Cần xem'].map(t => h('span', 0, t))), rows]);
  return wrap([win('quantri.' + S.site + '/seo/ban-quet', [h('div', 'tq-ph', [h('span', 'tq-pt', 'Bản quét website'), h('span', 'tq-pc', 'Quét ngày 5 thg 10, 2026')]), tiles,
    h('div', 'tq-tabs', tabs), table, h('div', 'tq-fn', `Hiển thị ${C.rows.length} dòng mẫu trong ${C.total} địa chỉ.`)], 'Bản quét website'), callout(sc.callout, tl, sc.callAt ?? 7.4, CALL)]);
}

/* ---------- Search Console, page indexing: open the reason "noindex", read the example pages, the last one was left by mistake ---------- */
export function tqWhy(sc, tl) {
  const N = T.noindex;
  const rows = N.rows.map((r, i) => tl.at(h('div', 'tq-wr', [h('span', 'tq-sn', r[0]), h('span', 0, r[1]), h('span', 0, [h('i', 'tq-nz ' + (i === 4 ? 'x' : 'k'), r[2])])]), .8 + i * .25));
  const state = h('span', 'tq-vs'); tl.swap(state, [{t: -1, text: 'Xác thực: chưa bắt đầu'}, {t: 6.6, text: 'Xác thực: đã bắt đầu'}]);
  const btn = h('span', 'tq-bt', 'Xác thực bản sửa'); tl.on(btn, 6.4, 'press');
  const top = h('div', 'tq-wt', [ico('back'), h('span', 'tq-wn', T.inspect.why), h('span', 'sq-fl'), state, btn]);
  const st = tl.at(h('div', 'tq-wd', [h('span', 0, `${N.total} trang · Nguồn: Trang web`), h('span', 0, 'Khi Google đọc những trang này, họ thấy chỉ thị “noindex” và không lập chỉ mục.')]), .3);
  const tb = h('div', 'tq-wtb', [h('div', 'tq-cp', 'Ví dụ'), h('div', 'tq-wr hd', ['URL', 'Lần thu thập gần nhất', 'Ghi chú của ONMATE'].map(t => h('span', 0, t))), rows]);
  tl.go(rows[0], 1.9, {px: .3}); tl.on(rows[0], 2, 'cur'); tl.go(rows[4], 3.8, {px: .3}); tl.on(rows[0], 3.7, 'off'); tl.mark(rows[4], 3.9);
  tl.go(btn, 6.2, {click: true});
  return wrap([scWin('Trang', [head('Lập chỉ mục trang', h('span', 0, '')), top, st, tb, h('div', 'tq-fn', `Hiển thị ${N.rows.length} trong ${N.total} trang.`)]), callout(sc.callout, tl, sc.callAt ?? 7.4, CALL)]);
}

/* ---------- the source of a page: robots and canonical lines, read against the address that was opened ---------- */
export function tqSource(sc, tl) {
  const U = T.source;
  const ls = U.lines.map((l, i) => tl.at(codeLine(l, i, hcol), .3 + i * .14));
  const rd = (k, v, at) => tl.at(h('div', 'tq-rd', [h('span', 'tq-nk', k), h('span', 'tq-nd', v)]), at);
  const r1 = rd('Thẻ robots', 'index, follow: trang được phép lập chỉ mục', 2.9);
  const r2 = rd('Địa chỉ đang mở', U.url, 4.7);
  const r3 = rd('Địa chỉ chuẩn khai báo', U.url.split('?')[0], 5.4);
  tl.go(ls[6], 2.3, {px: .45}); tl.mark(ls[6], 2.4); tl.on(ls[6], 3.8, 'off');
  tl.go(ls[7], 4, {px: .5}); tl.mark(ls[7], 4.1);
  return wrap([win('view-source:' + S.site + U.url, [h('div', 'tq-src', ls), h('div', 'tq-rds', [h('span', 'tq-cp', 'Đọc từ mã nguồn'), r1, r2, r3])], U.url), callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the redirect map in a sheet: the 302 becomes a 301 and the check turns green ---------- */
export function tqRedirect(sc, tl) {
  const chips = T.redirect.map(r => gchip(r[3], sheetTone[r[3]]));
  const s = gsheet({name: 'Bản đồ chuyển hướng ' + S.site, tabs: ['Chuyển hướng', 'Đã kiểm tra'], ref: 'A2', fx: T.redirect[0][0], w: ['minmax(0,1.1fr)', 'minmax(0,1.1fr)', '112px', '88px'], r: [],
    head: ['Địa chỉ cũ', 'Chuyển tới', 'Loại', 'Kiểm tra'], rows: T.redirect.map((r, i) => [r[0], r[1], r[2], chips[i]]), total: 10});
  const r = s.rows, ref = s.page.querySelector('.gd-ref'), fq = s.page.querySelector('.gd-fq');
  r.forEach((row, i) => tl.at(row, .3 + i * .22));
  tl.swap(ref, [{t: -1, text: 'A2'}, {t: 3.6, text: 'C4'}]);
  tl.swap(fq, [{t: -1, text: T.redirect[0][0]}, {t: 3.6, text: T.redirect[2][2]}, {t: 5.2, text: 'Vĩnh viễn (301)'}]);
  tl.swap(cell(r[2], 2), [{t: -1, text: T.redirect[2][2]}, {t: 5.2, text: 'Vĩnh viễn (301)'}]);
  tl.swap(chips[2], [{t: -1, text: 'Cần xem'}, {t: 5.6, text: 'Đã chạy'}]); tl.on(chips[2], 5.6, 'tq-fx');
  tl.go(cell(r[0], 0), 1.9, {px: .3}); tl.on(r[0], 2, 'cur');
  tl.go(cell(r[2], 2), 3.6, {px: .4, click: true}); tl.on(r[0], 3.5, 'gone'); tl.on(r[2], 3.7, 'cur'); tl.mark(cell(r[2], 2), 3.8); tl.on(cell(r[2], 2), 5.1, 'off');
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- PageSpeed Insights: the score and the Core Web Vitals before and after the fixes; the real-user data follows weeks later ---------- */
export function tqSpeed(sc, tl) {
  const B = T.speed.before, A = T.speed.after, C = 213.6, FIX = 6.2, FIELD = 8;
  const gauge = (b, a, label, big) => {
    const v = h('span', 'tq-gv'); tl.swap(v, [{t: -1, text: String(b)}, {t: FIX + .3, text: String(a)}]);
    const g = h('div', 'tq-gg ' + (b < 90 ? 'tq-co' : 'tq-cg') + (big ? ' big' : ''), [html(`<svg viewBox="0 0 80 80" aria-hidden="true"><circle class="bg" cx="40" cy="40" r="34"/><circle class="arc" cx="40" cy="40" r="34" style="--b:${(b / 100 * C).toFixed(1)};--a:${(a / 100 * C).toFixed(1)}"/></svg>`), v]);
    tl.on(g, FIX, 'fixed');
    return h('div', 'tq-gb', [g, h('span', 'tq-gl', label)]);
  };
  const gs = tl.at(h('div', 'tq-gs', [gauge(B.score, A.score, 'Hiệu suất', true), gauge(B.a11y, A.a11y, 'Khả năng truy cập'), gauge(B.bp, A.bp, 'Phương pháp hay nhất'), gauge(B.seo, A.seo, 'SEO')]), .3);
  const mt = (l, b, a) => { const v = h('span', 'tq-mv'); tl.swap(v, [{t: -1, text: b}, {t: FIELD, text: a}]); const m = h('div', 'tq-mt', [h('span', 'tq-ml', l), v]); tl.on(m, FIELD, 'fixed'); return m; };
  const mts = [mt('LCP', B.lcp, A.lcp), mt('INP', B.inp, A.inp), mt('CLS', B.cls, A.cls)];
  const verdict = h('span', 'tq-vd'); tl.swap(verdict, [{t: -1, text: 'Không đạt'}, {t: FIELD, text: 'Đạt'}]); tl.on(verdict, FIELD, 'fixed');
  const when = h('span', 'tq-wh'); tl.swap(when, [{t: -1, text: 'Dữ liệu người dùng thật · 28 ngày gần nhất'}, {t: FIELD, text: 'Cập nhật sau khoảng 4 tuần'}]);
  const cwv = tl.at(h('div', 'tq-cw', [h('div', 'tq-cwh', [h('span', 'tq-cwt', 'Core Web Vitals'), verdict, h('span', 'sq-fl'), when]), h('div', 'tq-mts', mts)]), 1);
  const opp = T.speed.opp.map((o, i) => { const n = tl.at(h('div', 'tq-op', [h('i', 'tq-ow', '▲'), h('span', 'tq-ot', o[0]), h('span', 'tq-os', o[1])]), 1.4 + i * .2); tl.on(n, FIX, 'tq-dn'); return n; });
  const run = h('span', 'tq-bt', 'Phân tích'); tl.on(run, FIX - .2, 'press');
  const bar = h('div', 'tq-pb', [h('div', 'tq-pu', [ai('search'), h('span', 0, T.speed.url)]), run]);
  const tabs = h('div', 'tq-tb2', [h('span', 'cur', 'Thiết bị di động'), h('span', 0, 'Máy tính')]);
  tl.go(gs.children[0], 1.5, {px: .5}); tl.go(mts[0], 3, {px: .4}); tl.mark(mts[0], 3.1); tl.on(mts[0], 4, 'off');
  tl.go(opp[0], 4.2, {px: .3}); tl.go(run, FIX - .6, {click: true}); tl.go(gs.children[0], FIX + 1.4, {px: .5}); tl.go(cwv, FIELD - .6, {px: .5});
  return wrap([win('pagespeed.web.dev/analysis?url=' + S.site + '/nen-thom', [bar, tabs, gs, cwv, h('div', 'tq-opl', opp)], 'PageSpeed Insights'), callout(sc.callout, tl, sc.callAt ?? 8.6, CALL)]);
}

/* ---------- the Network panel of the browser: two heavy pictures, then the same page with lighter copies ---------- */
export function tqDevtools(sc, tl) {
  const N = T.net, FIX = 5.8;
  const row = (r, i) => {
    const a = N.after[r[0]], mk = (j, cls) => { const s = h('span', cls || ''); if (a) tl.swap(s, [{t: -1, text: r[j]}, {t: FIX, text: a[j]}]); else s.textContent = r[j]; return s; };
    const w = h('span', 'tq-wf', [h('i', 'tq-wb', null, {style: `--s:${r[4][0]}%;--w:${r[4][1]}%;--w2:${a ? a[4][1] : r[4][1]}%`})]);
    const n = h('div', 'tq-dr', [mk(0, 'tq-sn'), mk(1), mk(2, 'r'), mk(3, 'r'), w]);
    if (a) tl.on(n, FIX, 'fixed');
    if (i > 1 && i < 5) tl.on(n, 2.1, 'd1');
    return tl.at(n, .4 + i * .15);
  };
  const rows = N.rows.map(row);
  const foot = h('span', 'tq-df'); tl.swap(foot, [{t: -1, text: N.foot[0]}, {t: FIX + .3, text: N.foot[1]}]);
  const chips = ['Tất cả', 'Fetch/XHR', 'JS', 'CSS', 'Ảnh', 'Phông chữ'].map((t, i) => h('span', i ? '' : 'cur', t));
  tl.on(chips[0], 1.9, 'off'); tl.on(chips[4], 1.9, 'go');
  const rl = h('i', 'tq-rl2', [ico('reload')]); tl.on(rl, FIX - .4, 'press');
  const tabs = h('div', 'tq-dtb', ['Phần tử', 'Bảng điều khiển', 'Nguồn', 'Mạng', 'Hiệu suất', 'Bộ nhớ'].map((t, i) => h('span', i === 3 ? 'cur' : '', t)));
  const tools = h('div', 'tq-dtl', [rl, h('span', 'tq-fi', 'Lọc'), h('div', 'tq-chs', chips)]);
  const tbl = h('div', 'tq-dt', [h('div', 'tq-dr hd', ['Tên', 'Loại', 'Kích thước', 'Thời gian', 'Biểu đồ thác nước'].map((t, i) => h('span', i === 2 || i === 3 ? 'r' : '', t))), rows]);
  tl.go(chips[4], 1.7, {click: true}); tl.go(rows[0], 3, {px: .3}); tl.mark(rows[0], 3.1); tl.on(rows[0], 4.1, 'off');
  tl.go(rows[1], 4.1, {px: .3}); tl.mark(rows[1], 4.2); tl.on(rows[1], 5.1, 'off'); tl.go(rl, FIX - .6, {click: true}); tl.go(rows[0], FIX + 1.2, {px: .6});
  return wrap([win(S.site + '/nen-thom', [tabs, tools, tbl, h('div', 'tq-dft', foot)], 'Công cụ dành cho nhà phát triển'), callout(sc.callout, tl, sc.callAt ?? 7.8, CALL)]);
}

/* ---------- the Rich Results Test: the structured data found on the product page, with its code ---------- */
export function tqSchema(sc, tl) {
  const Z = T.schema;
  const items = Z.items.map(([t, s], i) => tl.at(h('div', 'tq-zi', [h('i', 'tq-ok'), h('div', 'tq-zx', [h('span', 'tq-zt', t), h('span', 'tq-zs', s)])]), .5 + i * .25));
  const lines = Z.code.map((l, i) => tl.at(codeLine(l, i, jcol), 2.2 + i * .1));
  const pane = h('div', 'tq-zc', [h('span', 'tq-cp', 'Đoạn thông tin sản phẩm · JSON-LD'), h('div', 'tq-src', lines)]);
  tl.on(items[0], 1.9, 'sel');
  const bar = h('div', 'tq-pb', [h('div', 'tq-pu', [ai('search'), h('span', 0, Z.url)]), h('span', 'tq-bt', 'Kiểm tra URL')]);
  tl.go(items[0], 1.8, {px: .4, click: true}); tl.go(lines[7], 4.4, {px: .5}); tl.mark(lines[7], 4.5);
  return wrap([win('search.google.com/test/rich-results', [bar, h('div', 'tq-zb', [h('div', 'tq-zl', [h('span', 'tq-cp', 'Mục tìm thấy'), items]), pane]),
    h('div', 'tq-bn', [ai('info'), 'Hợp lệ là đúng cú pháp; Google có hiện sao hay giá hay không là do Google quyết định.'])], 'Kiểm tra kết quả nhiều định dạng'), callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- the watch list in a sheet, and a sample alert that arrives ---------- */
export function tqWatch(sc, tl) {
  const s = gsheet({name: 'Danh sách theo dõi kỹ thuật', tabs: ['Theo dõi', 'Cảnh báo'], ref: 'A2', fx: T.watch[0][0], w: ['minmax(0,1.2fr)', '78px', 'minmax(0,1.5fr)', '86px'], r: [],
    head: ['Hạng mục', 'Tần suất', 'Cảnh báo khi', 'Ai xem'], rows: T.watch, total: 10});
  const r = s.rows, ref = s.page.querySelector('.gd-ref'), fq = s.page.querySelector('.gd-fq');
  r.forEach((row, i) => tl.at(row, .3 + i * .22));
  tl.swap(ref, [{t: -1, text: 'A2'}, {t: 2.8, text: 'C5'}, {t: 4.2, text: 'C3'}]);
  tl.swap(fq, [{t: -1, text: T.watch[0][0]}, {t: 2.8, text: T.watch[3][2]}, {t: 4.2, text: T.watch[1][2]}]);
  const al = tl.at(h('div', 'tq-al', [h('i', 'tq-ab', [ai('bell')]), h('div', 'tq-ax', [h('span', 'tq-alt', 'Cảnh báo (mẫu)'), h('span', 'tq-as', 'Sơ đồ trang web không còn ở trạng thái Thành công. Mở báo cáo Sơ đồ trang web để xem lỗi.')])]), 5.2);
  s.page.appendChild(al);
  tl.go(cell(r[0], 0), 1.8, {px: .3}); tl.on(r[0], 1.9, 'cur');
  tl.go(cell(r[3], 2), 2.8, {px: .4}); tl.on(r[0], 2.7, 'gone'); tl.on(r[3], 2.9, 'cur');
  tl.go(cell(r[1], 2), 4.2, {px: .4}); tl.on(r[3], 4.1, 'gone'); tl.on(r[1], 4.3, 'cur');
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- the change log in a document: date, what changed, how it is checked ---------- */
export function tqLog(sc, tl) {
  const es = T.log.map(([d, t, c], i) => tl.at(h('div', 'tq-lg', [h('span', 'tq-ld', d), h('div', 'tq-lx', [h('span', 'tq-lt', t), h('span', 'tq-lc', 'Việc kiểm tra: ' + c)])]), .6 + i * .35));
  tl.go(es[0], 2, {px: .4}); tl.on(es[0], 2.1, 'cur');
  tl.go(es[2], 3.8, {px: .4}); tl.on(es[0], 3.7, 'gone'); tl.on(es[2], 3.9, 'cur');
  tl.go(es[3], 5.4, {px: .4}); tl.on(es[2], 5.3, 'gone'); tl.on(es[3], 5.5, 'cur');
  return wrap([gdoc({name: 'Nhật ký thay đổi kỹ thuật ' + S.site}, [h('span', 'tq-dh', 'Nhật ký thay đổi kỹ thuật'), h('span', 'tq-dsb', S.site + ' · ghi mỗi lần sửa'), h('div', 'tq-lgs', es),
    tl.at(h('span', 'tq-dsb', 'Ghi lại để sau này biết vì sao một con số đổi.'), 2.2)]), callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

export const mocks = {tqInspect, tqRobots, tqSitemap, tqCrawl, tqWhy, tqSource, tqRedirect, tqSpeed, tqDevtools, tqSchema, tqWatch, tqLog};
