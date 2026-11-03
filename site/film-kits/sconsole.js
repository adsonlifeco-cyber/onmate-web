// Film kit "sconsole": the Search Console reports the SEO videos read, re-created in code: performance (clicks, impressions, click rate, position and the queries behind them),
// page indexing (indexed / not indexed and the reasons) and links (who links to the website, with which words). The numbers come from SEO_SAMPLE of film-universe.js (three sample months
// of the made-up website nhathom.example); every window carries the "dựng lại · dữ liệu mẫu" badge and the videos say that the real screen can differ. Reading a report is the point:
// nothing here promises a ranking or a result.
import {h, callout, html} from '../film-kit.js';
import {chrome, wrap, ico} from './core.js';
import {ai} from './atoms.js';
import {SEO_SAMPLE} from '../film-universe.js';

export const deps = ['atoms'];

const S = SEO_SAMPLE, P = S.perf, I = S.index, L = S.links;
const NAV = [['Tổng quan', 'home'], ['Kiểm tra URL', 'search'], ['Hiệu suất', null], ['Kết quả tìm kiếm', 'sub'], ['Lập chỉ mục', null], ['Trang', 'sub'], ['Sơ đồ trang web', 'sub'], ['Trải nghiệm', null], ['Core Web Vitals', 'sub'],
  ['Cải tiến', null], ['Đoạn thông tin sản phẩm', 'sub'], ['Bảo mật và Hành động thủ công', null], ['Liên kết', 'link'], ['Cài đặt', 'gear']];
const nfv = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// the window: the left menu (the active item is marked), a top bar with the search box, then the report
export function scWin(active, page, tab) {
  const nav = h('div', 'sq-nv', [
    h('div', 'sq-pr', [h('i', 'sq-pi', 'N'), h('span', 0, S.site), ai('down')]),
    NAV.map(([t, k]) => h('div', 'sq-ni' + (k === 'sub' ? ' sub' : k ? ' top' : ' grp') + (t === active ? ' cur' : ''), [k && k !== 'sub' ? ai(k === 'link' ? 'link' : k === 'gear' ? 'gear' : k === 'search' ? 'search' : 'home') : null, h('span', 0, t)]))]);
  const top = h('div', 'sq-tp', [h('div', 'sq-sb', [ico('search'), h('span', 0, 'Kiểm tra mọi URL trong ' + S.site)]), h('span', 'sq-fl'), h('i', 'sq-av', 'N')]);
  return chrome('search.google.com/search-console', h('div', 'at sq-pg', [nav, h('div', 'sq-mn', [top, h('div', 'sq-bd', page)])]), 'sq-win', tab || 'Search Console');
}
export const head = (title, right) => h('div', 'sq-hd', [h('b', 0, title), h('span', 'sq-fl'), right || h('span', 'sq-ex', 'Xuất')]);

// a polyline of one series (the shape of the line, scaled to its own range)
const pts = (vals, W = 440, Hh = 64) => {
  const mx = Math.max(...vals), mn = Math.min(...vals), n = vals.length;
  return vals.map((v, i) => `${Math.round(i / (n - 1) * (W - 8) + 4)},${Math.round(Hh - 6 - (v - mn) / (mx - mn || 1) * (Hh - 14))}`).join(' ');
};
const lines = list => html(`<svg class="sq-ch" viewBox="0 0 440 64" preserveAspectRatio="none" aria-hidden="true">${[14, 30, 46].map(y => `<path class="g" d="M0 ${y}H440"/>`).join('')}${list.map(([cls, vals]) => `<polyline class="${cls}" points="${pts(vals)}"/>`).join('')}</svg>`);

/* ---------- performance: four numbers, the chart and the queries behind them ---------- */
export function sqPerf(sc, tl) {
  if (sc.variant === 'kw') return sqPerfKw(sc, tl);
  const tiles = [['Tổng số lượt nhấp', '12,4 N', 'c1', 0], ['Tổng số lượt hiển thị', '318 N', 'c2', 0], ['CTR trung bình', P.ctr, 'c3', 3.9], ['Vị trí trung bình', P.pos, 'c4', 99]].map(([l, v, c, late], i) => {
    const n = h('div', 'sq-kp ' + c, [h('span', 'sq-kl', l), h('b', 'sq-kv', v)]);
    if (!late) tl.on(n, 0, 'sel');
    return tl.at(n, .3 + i * .2);
  });
  tl.on(tiles[2], 3.9, 'sel');
  const ch = lines([['a', P.series.clicks], ['b', P.series.impr], ['ct', P.series.clicks.map((c, i) => c / P.series.impr[i])]]);
  tl.on(ch.querySelector('.ct'), 3.9, 'on');
  const chart = tl.at(h('div', 'sq-cw', [ch, h('div', 'sq-dt', P.dates.map(d => h('span', 0, d)))]), 1);
  const tabs = h('div', 'sq-tb', ['Truy vấn', 'Trang', 'Quốc gia', 'Thiết bị', 'Giao diện tìm kiếm'].map((t, i) => h('span', i ? '' : 'cur', t)));
  const rows = P.queries.slice(0, 5).map((q, i) => tl.at(h('div', 'sq-rw', [h('span', 0, q[0]), h('span', 'r', nfv(q[1])), h('span', 'r', nfv(q[2])), h('span', 'r', q[3]), h('span', 'r', q[4])]), 2 + i * .25));
  const table = h('div', 'sq-tbl', [h('div', 'sq-rw hd', ['Truy vấn hàng đầu', 'Lượt nhấp', 'Lượt hiển thị', 'CTR', 'Vị trí'].map((t, i) => h('span', i ? 'r' : '', t))), rows]);
  tl.go(tiles[0], .9, {px: .5}); tl.go(chart, 1.9, {px: .6}); tl.go(tiles[2], 3.5, {px: .5, click: true}); tl.go(rows[2], 5.1, {px: .3});
  tl.on(rows[2], 5.2, 'cur');
  return wrap([scWin('Kết quả tìm kiếm', [
    head('Hiệu suất trên Kết quả tìm kiếm'),
    h('div', 'sq-fl2', ['Loại tìm kiếm: Web', 'Ngày: 3 tháng qua', '+ Mới'].map(t => h('span', 0, t))),
    h('div', 'sq-kps', tiles), chart, tabs, table]), callout(sc.callout, tl, sc.callAt ?? 6.8, {right: '24px', bottom: '22px'})]);
}

/* ---------- page indexing: how many pages are in Google and why the others are not ---------- */
export function sqIndex(sc, tl) {
  const tile = (cls, label, n, late) => { const t = h('div', 'sq-ix ' + cls, [h('i', 'sq-cb', [ai('ok')]), h('div', 'sq-xt', [h('span', 0, label), h('b', 0, [String(n), h('em', 0, ' trang')])])]); if (!late) tl.on(t, 0, 'sel'); return tl.at(t, late || .3); };
  const t1 = tile('no', 'Chưa lập chỉ mục', I.no), t2 = tile('ok', 'Đã lập chỉ mục', I.ok);
  const max = Math.max(...I.okSeries.map((v, i) => v + I.noSeries[i]));
  const bars = h('div', 'sq-bars', I.dates.map((d, i) => h('div', 'sq-bc', [h('div', 'sq-bs', [h('i', 'n', null, {style: `height:${I.noSeries[i] / max * 100}%`}), h('i', 'o', null, {style: `height:${I.okSeries[i] / max * 100}%`})]), h('span', 0, d)])));
  const chart = tl.at(bars, .9);
  const rows = I.reasons.map((r, i) => tl.at(h('div', 'sq-rw', [h('span', 0, r[0]), h('span', 0, r[1]), h('span', 'xs', 'Chưa bắt đầu'), h('span', 'r', String(r[2]))]), 1.6 + i * .22));
  const table = h('div', 'sq-tbl ix', [h('div', 'sq-cap', 'Lý do các trang chưa được lập chỉ mục'), h('div', 'sq-rw hd', ['Lý do', 'Nguồn', 'Xác thực', 'Trang'].map((t, i) => h('span', i === 3 ? 'r' : '', t))), rows]);
  tl.go(t1, 1, {px: .5}); tl.go(rows[0], 3.3, {px: .4}); tl.go(rows[2], 4.7, {px: .4}); tl.go(rows[3], 5.6, {px: .4});
  tl.on(rows[0], 3.4, 'cur'); tl.on(rows[0], 4.6, 'off'); tl.on(rows[2], 4.8, 'cur'); tl.on(rows[3], 4.8, 'cur');
  return wrap([scWin('Trang', [head('Lập chỉ mục trang'), h('div', 'sq-ixs', [t1, t2]), chart, table]), callout(sc.callout, tl, sc.callAt ?? 6.8, {right: '24px', bottom: '22px'})]);
}

/* ---------- links: which pages, which websites and which words link to the site, and the links inside it ---------- */
export function sqLinks(sc, tl) {
  const card = (title, list, k, t0) => {
    const mx = Math.max(...list.map(r => r[1]));
    const rows = list.map(r => h('div', 'sq-rw', [h('span', 0, r[0]), h('span', 'r', nfv(r[1])), h('i', 'sq-bar', null, {style: `width:${r[1] / mx * 100}%`})]));
    return {n: tl.at(h('div', 'sq-lc', [h('b', 'sq-lt', title), h('div', 'sq-rw hd', [h('span', 0, k), h('span', 'r', 'Liên kết')]), rows]), t0), rows};
  };
  const a = card('Liên kết ngoài – Trang được liên kết nhiều nhất', L.pages, 'Trang', .3), b = card('Các trang web liên kết hàng đầu', L.sites, 'Trang web', .7),
    c = card('Văn bản liên kết hàng đầu', L.anchors, 'Văn bản', 1.1), d = card('Liên kết nội bộ – Trang được liên kết nhiều nhất', L.inner, 'Trang', 1.5);
  tl.go(a.rows[0], 2, {px: .3}); tl.go(b.rows[0], 3.3, {px: .3}); tl.go(c.rows[3], 4.7, {px: .3}); tl.go(d.rows[0], 5.9, {px: .3});
  tl.on(b.rows[0], 3.4, 'cur'); tl.on(b.rows[0], 4.6, 'off'); tl.on(c.rows[3], 4.8, 'cur');
  return wrap([scWin('Liên kết', [head('Liên kết'), h('div', 'sq-lg', [a.n, b.n, c.n, d.n])]), callout(sc.callout, tl, sc.callAt ?? 6.8, {right: '24px', bottom: '22px'})]);
}

/* ---------- performance filtered by the words of a phrase: the four numbers change with the filter, every row is a query ---------- */
function sqPerfKw(sc, tl) {
  const tiles = [['Tổng số lượt nhấp', ['12,4 N', '8,6 N'], 'c1'], ['Tổng số lượt hiển thị', ['318 N', '251 N'], 'c2'], ['CTR trung bình', [P.ctr, '3,4%'], 'c3'], ['Vị trí trung bình', [P.pos, '11,3'], 'c4']].map(([l, [a, b], c], i) => {
    const v = h('b', 'sq-kv'), n = h('div', 'sq-kp sel ' + c, [h('span', 'sq-kl', l), v]);
    tl.swap(v, [{t: -1, text: a}, {t: 4.6, text: b}]);
    return tl.at(n, .3 + i * .2);
  });
  const fc = h('span', 'sq-fc'); tl.type(fc, 'Truy vấn chứa: nến thơm', 2.8, 1.3);
  const add = h('span', 0, '+ Mới');
  const tabs = h('div', 'sq-tb', ['Truy vấn', 'Trang', 'Quốc gia', 'Thiết bị', 'Giao diện tìm kiếm'].map((t, i) => h('span', i ? '' : 'cur', t)));
  const rows = P.queries.map((q, i) => tl.at(h('div', 'sq-rw', [h('span', 0, q[0]), h('span', 'r', nfv(q[1])), h('span', 'r', nfv(q[2])), h('span', 'r', q[3]), h('span', 'r', q[4])]), 1.4 + i * .22));
  [1, 4, 5].forEach(i => tl.on(rows[i], 4.8, 'dim'));
  const table = h('div', 'sq-tbl kq', [h('div', 'sq-rw hd', ['Truy vấn hàng đầu', 'Lượt nhấp', 'Lượt hiển thị', 'CTR', 'Vị trí'].map((t, i) => h('span', i ? 'r' : '', t))), rows]);
  tl.go(tiles[0], .9, {px: .5}); tl.go(add, 2.5, {px: .5, click: true}); tl.go(rows[0], 5.2, {px: .3}); tl.on(rows[0], 5.3, 'cur');
  tl.go(rows[3], 6.5, {px: .3}); tl.on(rows[0], 6.4, 'off'); tl.on(rows[3], 6.6, 'cur');
  return wrap([scWin('Kết quả tìm kiếm', [head('Hiệu suất trên Kết quả tìm kiếm'),
    h('div', 'sq-fl2', [...['Loại tìm kiếm: Web', 'Ngày: 3 tháng qua'].map(t => h('span', 0, t)), fc, add]), h('div', 'sq-kps', tiles), tabs, table]),
  callout(sc.callout, tl, sc.callAt ?? 7, {right: '24px', bottom: '22px'})]);
}

/* ---------- the Pages tab: click a page and read the queries behind it; the intent column is a note the analyst adds ---------- */
export function sqPages(sc, tl) {
  const Pg = S.kw.pages, Qs = S.kw.pageQ, tone = {'Tìm hiểu': 'i0', 'So sánh': 'i1', 'Mua': 'i2', 'Tìm cửa hàng': 'i3'};
  const t0 = h('span', 0, 'Truy vấn'), t1 = h('span', 'cur', 'Trang');
  tl.on(t0, 2.4, 'go'); tl.on(t1, 2.4, 'off');
  const tabs = h('div', 'sq-tb', [t0, t1, ...['Quốc gia', 'Thiết bị', 'Giao diện tìm kiếm'].map(t => h('span', 0, t))]);
  const fc = h('span', 'sq-fc'); tl.type(fc, 'Trang: ' + S.site + Pg[1][0], 2.4, 1.1);
  const pr = Pg.map((p, i) => tl.at(h('div', 'sq-rw', [h('span', 0, p[0]), h('span', 'r', nfv(p[1])), h('span', 'r', nfv(p[2])), h('span', 'r', p[3]), h('span', 'r', p[4])]), .3 + i * .2));
  const pages = h('div', 'sq-tbl pg', [h('div', 'sq-rw hd', ['Trang hàng đầu', 'Lượt nhấp', 'Lượt hiển thị', 'CTR', 'Vị trí'].map((t, i) => h('span', i ? 'r' : '', t))), pr]);
  const qr = Qs.map((q, i) => tl.at(h('div', 'sq-rw', [h('span', 0, q[0]), h('span', 'r', nfv(q[1])), h('span', 'r', nfv(q[2])), h('span', 'r', q[3]), h('span', 'r', q[4]), h('span', 'sq-it ' + tone[q[5]], q[5])]), 3.3 + i * .25));
  const qs = tl.at(h('div', 'sq-tbl qy', [h('div', 'sq-cap', 'Truy vấn của trang ' + Pg[1][0]), h('div', 'sq-rw hd', ['Truy vấn', 'Lượt nhấp', 'Lượt hiển thị', 'CTR', 'Vị trí', 'Ghi chú'].map((t, i) => h('span', i && i < 5 ? 'r' : '', t))), qr]), 3.1);
  tl.go(pr[1], 1.9, {px: .3, click: true}); tl.on(pr[1], 2, 'cur');
  tl.go(qr[0], 4.6, {px: .3}); tl.on(qr[0], 4.7, 'cur');
  tl.go(qr[2], 6, {px: .3}); tl.on(qr[0], 5.9, 'off'); tl.on(qr[2], 6.1, 'cur');
  tl.go(qr[3], 7.4, {px: .3}); tl.on(qr[2], 7.3, 'off'); tl.on(qr[3], 7.5, 'cur');
  return wrap([scWin('Kết quả tìm kiếm', [head('Hiệu suất trên Kết quả tìm kiếm'), h('div', 'sq-fl2', [...['Loại tìm kiếm: Web', 'Ngày: 3 tháng qua'].map(t => h('span', 0, t)), fc]), tabs, pages, qs]),
    callout(sc.callout, tl, sc.callAt ?? 7.6, {right: '24px', bottom: '22px'})]);
}

export const mocks = {sqPerf, sqIndex, sqLinks, sqPages};
