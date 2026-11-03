// Film kit "kwsheet": the screens of the SEO từ khóa video: the Google search box with its suggestions, the four intents on a board, a results page read for its intent, the sources of
// phrases (a sheet), Google Keyword Planner (ideas and longer phrases), the topic groups (a sheet) and the list of pages that do not fit what customers look for (a document).
// Sample data from SEO_SAMPLE.kw of film-universe.js; nothing here promises a ranking: the point is how to read each screen. Prefix kw-.
import {h, callout} from '../film-kit.js';
import {chrome, wrap, ico} from './core.js';
import {ai} from './atoms.js';
import {gsheet, gdoc, gword, gchip, gres, gserp} from './gdocs.js';
import {SEO_SAMPLE} from '../film-universe.js';

export const deps = ['gdocs', 'atoms'];

const S = SEO_SAMPLE, K = S.kw;
const CALL = {right: '24px', bottom: '22px'};
const cell = (row, j) => row.children[j + 1];
const IN = {'Tìm hiểu': 'info', 'So sánh': 'warn', 'Mua': 'ok', 'Tìm cửa hàng': 'muted'};
const win = (url, body, tab) => chrome(url, h('div', 'at kw-pg', body), 'kw-win', tab);

/* ---------- the Google search box: what is typed and what Google suggests ---------- */
export function kwSuggest(sc, tl) {
  const G = K.suggest, q = h('span', 'gd-q');
  tl.type(q, G.typed, .7, 1.3);
  const rows = G.list.map(s => h('div', 'kw-sr', [ico('search'), h('span', 0, [G.typed, h('b', 0, s.slice(G.typed.length))])]));
  const dd = h('div', 'kw-dd', [rows, h('span', 'kw-rp', 'Báo cáo các gợi ý không phù hợp')]);
  const sw = h('div', 'kw-sw', [h('div', 'gd-box kw-bx', [ico('search'), q, h('span', 'gd-sf'), ico('mic'), ico('lens')]), dd]);
  tl.on(sw, 2.1, 'open');
  const page = h('div', 'at gd-pg kw-home', [
    h('div', 'kw-tp', [h('span', 0, 'Gmail'), h('span', 0, 'Hình ảnh'), h('i', 'kw-av', 'N')]),
    h('div', 'kw-ct', [gword('kw-big'), sw, h('div', 'kw-bt', [h('span', 0, 'Tìm trên Google'), h('span', 0, 'Xem trang đầu tiên tìm được')])])]);
  tl.go(sw, .4, {px: .4}); tl.go(rows[0], 2.9, {px: .3}); tl.on(rows[0], 3, 'cur'); tl.on(rows[0], 4.3, 'off'); tl.go(rows[2], 4.4, {px: .3, click: true}); tl.on(rows[2], 4.5, 'cur');
  tl.go(rows[3], 5.8, {px: .3}); tl.on(rows[2], 5.7, 'off'); tl.on(rows[3], 5.9, 'cur');
  return wrap([chrome('google.com', page, 'gd-win', 'Google'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- the four intents on a board: who the customer is, which kind of page, and the phrases that belong ---------- */
export function kwBoard(sc, tl) {
  const cols = K.board.map(([intent, who, kind, words], i) => {
    const cards = words.map((w, j) => { const m = S.map.find(x => x[0] === w); return tl.at(h('div', 'kw-cd', [h('b', 0, w), h('span', 'kw-cp', [ai('link'), m ? (m[2] || h('em', 'kw-no', 'chưa có trang')) : 'chưa gắn trang'])]), 1 + i * .25 + j * .15); });
    const ft = h('div', 'kw-ft', [h('span', 0, [ai('list'), 'Loại trang']), h('b', 0, kind)]);
    const col = tl.at(h('div', 'kw-col c' + i, [h('div', 'kw-ch', [h('i', 'kw-dot'), h('b', 0, intent), h('span', 'kw-cn', String(words.length))]), h('span', 'kw-who', who), cards, ft]), .3 + i * .3);
    return {col, cards, ft};
  });
  const head = h('div', 'kw-bh', [h('b', 0, 'Ý định tìm kiếm'), h('span', 'kw-hc', K.board.reduce((a, b) => a + b[3].length, 0) + ' cụm đang xem'), h('span', 'kw-sf'), h('span', 'kw-sg2', [h('i', 'on', 'Bảng'), h('i', 0, 'Danh sách')])]);
  const [a, , c] = cols;
  tl.go(a.cards[0], 2.2, {px: .4}); tl.mark(a.cards[0], 2.3); tl.on(a.cards[0], 3.4, 'off');
  tl.go(a.ft, 3.5, {px: .4}); tl.mark(a.ft, 3.6); tl.on(a.ft, 4.8, 'off');
  tl.go(c.cards[0], 5.2, {px: .4}); tl.mark(c.cards[0], 5.3); tl.on(c.cards[0], 6.4, 'off');
  tl.go(c.ft, 6.5, {px: .4}); tl.mark(c.ft, 6.6);
  return wrap([win('quantri.nhathom.example › seo › y-dinh', [head, h('div', 'kw-bd', cols.map(x => x.col))], 'Ý định tìm kiếm'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- a results page read for its intent: the answer box, related questions, our guide ---------- */
export function kwSerp(sc, tl) {
  const Q = K.serp, sn = Q.snippet, nb = n => h('i', 'kw-nb', String(n));
  const an = tl.at(h('div', 'kw-bl', [nb(1), h('div', 'kw-an', [h('div', 'kw-al', sn.lead), h('ol', 'kw-ol', sn.steps.map(s => h('li', 0, s))),
    h('div', 'gd-rh', [h('i', 'gd-fv', sn.name[0]), h('div', 'gd-ru', [h('b', 0, sn.name), h('span', 0, sn.url)])]), h('div', 'gd-rt', sn.title)])]), .5);
  const qs = Q.ask.slice(0, 3).map(a => h('div', 'kw-q', [h('span', 0, a), ai('down')]));
  const pa = tl.at(h('div', 'kw-bl', [nb(2), h('div', 'kw-pa', [h('span', 'kw-ph', 'Mọi người cũng hỏi'), qs])]), 1.4);
  const ours = gres(Q.ours, 'ss-r');
  const mine = tl.at(h('div', 'kw-bl', [nb(3), ours.n]), 2.4);
  const s = gserp({query: Q.query, tab: 0, count: Q.count}, [an, pa, mine]);
  tl.go(an, 1.2, {px: .5, py: .3}); tl.mark(an, 1.4); tl.on(an, 2.8, 'off');
  tl.go(qs[1], 3.6, {px: .4}); tl.mark(pa, 3.7); tl.on(pa, 5.2, 'off');
  tl.go(ours.title, 5.8, {px: .3}); tl.mark(mine, 6);
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 7, CALL)]);
}

/* ---------- where the phrases come from: a sheet of five sources ---------- */
export function kwSources(sc, tl) {
  const s = gsheet({name: 'Nguồn cụm từ khóa', tabs: ['Nguồn', 'Ghi chú'], ref: 'A2', fx: K.sources[0][0], w: ['112px', 'minmax(0,1fr)', 'minmax(0,1fr)', '132px'], r: [],
    head: ['Nguồn', 'Cho biết', 'Cần lưu ý', 'Dùng khi'], rows: K.sources.map(([a, b, c, d]) => [a, b, c, gchip(d, 'info')]), total: 10});
  const r = s.rows;
  r.forEach((row, i) => tl.at(row, .3 + i * .25));
  tl.swap(s.page.querySelector('.gd-ref'), [{t: -1, text: 'A2'}, {t: 3.4, text: 'C3'}, {t: 5.6, text: 'B5'}]);
  tl.swap(s.page.querySelector('.gd-fq'), [{t: -1, text: K.sources[0][0]}, {t: 3.4, text: K.sources[1][2]}, {t: 5.6, text: K.sources[3][1]}]);
  tl.go(cell(r[0], 0), 2, {px: .3}); tl.on(r[0], 2.1, 'cur');
  tl.go(cell(r[1], 2), 3.4, {px: .4}); tl.on(r[0], 3.3, 'gone'); tl.on(r[1], 3.5, 'cur');
  tl.go(cell(r[3], 1), 5.6, {px: .4, click: true}); tl.on(r[1], 5.5, 'gone'); tl.on(r[3], 5.7, 'cur');
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- Google Keyword Planner: ideas around a word (variant "long": longer phrases, tick three to add to the plan) ---------- */
const adsTop = () => h('div', 'kw-at', [h('span', 'kw-al2', [h('i', 'kw-ald'), 'Google Ads']), h('span', 'kw-sf'), h('span', 'kw-aa', 'Nhà Thơm (mẫu) · 123-456-7890'), h('i', 'kw-av', 'N')]);
const chips = list => h('div', 'kw-fc', list.map(t => h('span', 0, t)));
const trend = c => h('span', 'r ' + (c.startsWith('+') ? 'up' : c.startsWith('-') ? 'dn' : 'z'), c);
function adsTable(list, tl, t0) {
  const hd = h('div', 'kw-ar hd', [h('i', 'kw-ck'), ...['Từ khóa (theo mức độ liên quan)', 'Lượt tìm kiếm hằng tháng', 'Thay đổi trong 3 tháng', 'Mức độ cạnh tranh'].map((t, i) => h('span', i && i < 3 ? 'r' : '', t))]);
  const rows = list.map(([k, v, c, comp], i) => tl.at(h('div', 'kw-ar', [h('i', 'kw-ck'), h('span', 0, k), h('span', 'r', v), trend(c), h('span', 0, comp)]), t0 + i * .25));
  return {hd, rows};
}
export function kwPlanner(sc, tl) {
  const long = sc.variant === 'long', list = long ? K.long : K.planner;
  const tabs = h('div', 'kw-tb', ['Khám phá từ khóa mới', 'Xem số liệu và dự báo'].map((t, i) => h('span', i ? '' : 'cur', t)));
  const t = adsTable(list, tl, long ? .6 : 2.5);
  if (!long) {
    const val = h('span', 'kw-sdv'), go = h('span', 'kw-go', 'Nhận kết quả');
    tl.type(val, K.suggest.typed, .5, 1.1); tl.on(go, 2, 'press');
    const seed = h('div', 'kw-sd', [h('b', 'kw-sdt', 'Nhập sản phẩm hoặc dịch vụ của bạn'), h('div', 'kw-sdi', [val, go]), chips(['Việt Nam', 'Tiếng Việt', 'Google', '12 tháng qua'])]);
    const bar = tl.at(h('div', 'kw-tb2', [h('b', 0, '6 ý tưởng từ khóa'), h('span', 'kw-sf'), h('span', 'kw-tbb', 'Tải ý tưởng xuống')]), 2.3);
    const tbl = h('div', 'kw-ta', [t.hd, t.rows]);
    tl.go(val, .4, {px: .4, click: true}); tl.go(go, 1.9, {px: .5, click: true});
    tl.go(t.rows[1].children[2], 4.2, {px: .6}); tl.mark(t.rows[1].children[2], 4.4); tl.on(t.rows[1].children[2], 5.6, 'off');
    tl.go(t.hd.children[4], 6, {px: .5}); tl.mark(t.hd.children[4], 6.2);
    return wrap([win('ads.google.com › aw › keywordplanner', [adsTop(), h('b', 'kw-ttl', 'Lập kế hoạch từ khóa'), tabs, seed, bar, tbl], 'Lập kế hoạch từ khóa'), callout(sc.callout, tl, sc.callAt ?? 7, CALL)]);
  }
  const seed = h('div', 'kw-sd', [h('b', 'kw-sdt', 'Từ khóa gốc'), chips(['nến thơm cho phòng ngủ ✕', 'Lọc: Mức độ cạnh tranh không phải Cao ✕', 'Lọc: Lượt tìm kiếm từ 10 ✕'])]);
  const num = h('span', 'kw-seln'); tl.swap(num, [{t: -1, text: '0 đã chọn'}, {t: 3, text: '1 đã chọn'}, {t: 4.4, text: '2 đã chọn'}, {t: 5.8, text: '3 đã chọn'}]);
  const sel = h('div', 'kw-sel', [num, h('span', 'kw-sf'), h('span', 'kw-sa', 'Thêm vào kế hoạch')]); tl.on(sel, 3, 'show');
  const bar = h('div', 'kw-tb2', [h('b', 0, '6 ý tưởng từ khóa'), h('span', 'kw-sf'), h('span', 'kw-tbb', 'Tải ý tưởng xuống'), sel]);
  [[0, 3], [1, 4.4], [5, 5.8]].forEach(([i, at]) => { const row = t.rows[i]; tl.go(row.children[1], at - .8, {px: .3}); tl.on(row, at, 'cur'); tl.on(row.firstChild, at, 'on'); });
  tl.go(sel.querySelector('.kw-sa'), 6.9, {px: .5});
  return wrap([win('ads.google.com › aw › keywordplanner', [adsTop(), h('b', 'kw-ttl', 'Lập kế hoạch từ khóa'), tabs, seed, bar, h('div', 'kw-ta', [t.hd, t.rows])], 'Lập kế hoạch từ khóa'), callout(sc.callout, tl, sc.callAt ?? 7.2, CALL)]);
}

/* ---------- topic groups: a sheet with the number of phrases, the page and the state of each group ---------- */
export function kwGroup(sc, tl) {
  const tone = {'Đã có trang': 'ok', 'Cần viết lại': 'warn', 'Chưa có trang': 'bad'}, mx = Math.max(...K.groups.map(g => g[1])), tot = K.groups.reduce((a, g) => a + g[1], 0);
  const bar = n => h('span', 'kw-br', [h('i', 0, null, {style: `width:${n / mx * 70}%`}), h('b', 0, String(n))]);
  const s = gsheet({name: 'Nhóm chủ đề ' + S.site, tabs: ['Bản đồ từ khóa', 'Nhóm chủ đề', 'Theo dõi'], active: 1, ref: 'A2', fx: K.groups[0][0], w: ['112px', '128px', 'minmax(0,1fr)', '96px', '108px'], r: [],
    head: ['Nhóm chủ đề', 'Số cụm', 'Trang đích', 'Ý định chính', 'Trạng thái'], rows: [...K.groups.map(([g, n, p, it, st]) => [g, bar(n), p, gchip(it, IN[it]), gchip(st, tone[st])]), [h('b', 0, 'Tổng'), h('b', 0, tot + ' cụm'), '', '', '']], total: 10});
  const r = s.rows;
  r.forEach((row, i) => tl.at(row, .3 + i * .25));
  tl.swap(s.page.querySelector('.gd-ref'), [{t: -1, text: 'A2'}, {t: 3.2, text: 'C4'}, {t: 5.4, text: 'B7'}]);
  tl.swap(s.page.querySelector('.gd-fq'), [{t: -1, text: K.groups[0][0]}, {t: 3.2, text: K.groups[2][2]}, {t: 5.4, text: tot + ' cụm'}]);
  tl.go(cell(r[0], 0), 2, {px: .3}); tl.on(r[0], 2.1, 'cur');
  tl.go(cell(r[2], 2), 3.2, {px: .4}); tl.on(r[0], 3.1, 'gone'); tl.on(r[2], 3.3, 'cur');
  tl.go(cell(r[5], 1), 5.4, {px: .5, click: true}); tl.on(r[2], 5.3, 'gone'); tl.on(r[5], 5.5, 'cur');
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- a document: pages that do not fit what customers look for, what to check, what to do ---------- */
export function kwFix(sc, tl) {
  const cards = K.fix.map(([title, fig, check, work], i) => tl.at(h('div', 'kw-fx', [
    h('div', 'kw-fh', [h('i', 'kw-fn', String(i + 1)), h('b', 0, title)]), h('div', 'kw-ff', [ai('chart'), fig]),
    h('div', 'kw-f2', [h('div', 0, [h('span', 'kw-fl', 'Kiểm tra'), check]), h('div', 0, [h('span', 'kw-fl w', 'Việc làm'), work])])]), .5 + i * .5));
  const win2 = gdoc({name: 'Trang cần xem lại – tháng 10', url: 'docs.google.com/document'}, [h('span', 'kw-dt', 'Ba trang lệch so với điều khách tìm'), h('span', 'kw-ds', 'Từ Search Console · ' + S.site + ' · dữ liệu mẫu'), cards]);
  tl.go(cards[0], 2.2, {px: .5}); tl.mark(cards[0], 2.4); tl.on(cards[0], 4.2, 'off');
  tl.go(cards[1], 4.4, {px: .5}); tl.mark(cards[1], 4.6); tl.on(cards[1], 6.4, 'off');
  tl.go(cards[2], 6.6, {px: .5}); tl.mark(cards[2], 6.8);
  return wrap([win2, callout(sc.callout, tl, sc.callAt ?? 7.4, CALL)]);
}

export const mocks = {kwSuggest, kwBoard, kwSerp, kwSources, kwPlanner, kwGroup, kwFix};
