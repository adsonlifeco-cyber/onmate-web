// Film kit "seomap": the screens of the SEO tổng thể video, in the windows people already use: the Google results page (what a search shows today, one result before and after its title and
// description are rewritten, the places block), a slide with the six parts of SEO, three Google Sheets (which part first for four situations, the keyword map, the 12-week plan, who does what)
// and the monthly report cards. Sample data from SEO_SAMPLE of film-universe.js; nothing here promises a ranking, the point is how to read each screen. Prefix ss-.
import {h, callout} from '../film-kit.js';
import {chrome, wrap} from './core.js';
import {ai} from './atoms.js';
import {gsheet, ggrid, gserp, gres, gproducts, gpack, gchip} from './gdocs.js';
import {SEO_SAMPLE} from '../film-universe.js';

export const deps = ['gdocs', 'atoms'];

const S = SEO_SAMPLE, Q = S.serp;
const nfv = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const CALL = {right: '24px', bottom: '22px'};
const cell = (row, j) => row.children[j + 1];

/* ---------- the Google results page: "sit" = what a search shows today, "ba" = one result before and after its title and description are rewritten ---------- */
export function ssSerp(sc, tl) {
  const ba = sc.variant === 'ba';
  if (!ba) {
    const prods = tl.at(gproducts(Q.products), .5), rival = gres(Q.rival, 'ss-r'), mine = gres({...Q.before}, 'ss-r');
    const other = gres(Q.other, 'ss-r');
    tl.at(rival.n, 1.4); tl.at(mine.n, 2.4); tl.at(other.n, 3.2);
    const s = gserp({query: Q.query, tab: 0}, [prods, rival.n, mine.n, other.n]);
    tl.go(prods, 1.2, {px: .3}); tl.go(rival.title, 2.4, {px: .3}); tl.go(mine.title, 4.2, {px: .2});
    tl.mark(mine.n, 4.3);
    return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
  }
  const rival = gres(Q.rival, 'ss-r'), mine = gres(Q.after, 'ss-r ss-ba'), other = gres(Q.other, 'ss-r'), url = mine.n.querySelector('.gd-ru span');
  tl.swap(mine.title, [{t: -1, text: Q.before.title}, {t: 4.6, text: Q.after.title}]);
  tl.swap(mine.desc, [{t: -1, text: Q.before.desc}, {t: 5.4, text: Q.after.desc}]);
  tl.swap(url, [{t: -1, text: Q.before.url}, {t: 4.6, text: Q.after.url}]);
  tl.on(mine.info, 6.2, 'show');
  const tag = h('span', 'ss-bf', 'Trước khi sửa');
  tl.swap(tag, [{t: -1, text: 'Trước khi sửa'}, {t: 4.6, text: 'Sau khi sửa'}]);
  tl.on(tag, 4.6, 'af');
  const wrapMine = h('div', 'ss-mw', [tag, mine.n]);
  tl.at(rival.n, .4);
  tl.at(other.n, .8);
  const s = gserp({query: Q.query, tab: 0}, [rival.n, wrapMine, other.n]);
  tl.go(mine.title, 2.2, {px: .2}); tl.go(mine.desc, 5.6, {px: .25}); tl.go(mine.desc, 6.6, {px: .7, py: .9});
  tl.mark(mine.n, 4.7);
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 7.4, CALL)]);
}

/* ---------- a slide: the six parts of SEO, each with the question it answers and where it is read ---------- */
export function ssParts(sc, tl) {
  const cards = S.parts.map(([no, name, q, where], i) => tl.at(h('div', 'ss-pc', [h('i', 'ss-pn', no), h('b', 'ss-pt', name), h('span', 'ss-pq', q), h('span', 'ss-pw', [ai('eye'), h('em', 0, where)])]), .5 + i * .45));
  const thumbs = [0, 1, 2, 3, 4].map(i => h('div', 'ss-th' + (i === 1 ? ' cur' : ''), [h('i', 'ss-tn', String(i + 1)), h('span', 'ss-tl')]));
  const slide = h('div', 'ss-sd', [h('b', 'ss-st', 'SEO gồm 6 phần – mỗi phần trả lời một câu hỏi'), h('span', 'ss-ss', S.site + ' · bản kế hoạch mẫu'), h('div', 'ss-pgd', cards)]);
  const page = h('div', 'at gd-pg ss-sl', [
    h('div', 'gd-tb', [h('i', 'gd-ic ss-ic', [h('b')]), h('div', 'gd-tt', [h('b', 0, 'Kế hoạch SEO ' + S.site), h('span', 'gd-mn', ['Tệp', 'Chỉnh sửa', 'Xem', 'Chèn', 'Định dạng', 'Trang chiếu'].map(m => h('em', 0, m)))]), h('span', 'gd-sf'), h('span', 'gd-shr', 'Trình chiếu')]),
    h('div', 'ss-bdy', [h('div', 'ss-fs', thumbs), h('div', 'ss-cv', [slide])])]);
  tl.go(cards[1], 2.6, {px: .4}); tl.mark(cards[1], 2.8); tl.on(cards[1], 4.4, 'off'); tl.go(cards[3], 4.5, {px: .4}); tl.mark(cards[3], 4.7); tl.on(cards[3], 5.9, 'off'); tl.go(cards[4], 6, {px: .4}); tl.mark(cards[4], 6.2);
  return wrap([chrome('docs.google.com/presentation', page, 'gd-win', 'Google Trang trình bày'), callout(sc.callout, tl, sc.callAt ?? 7, CALL)]);
}

/* ---------- a spreadsheet: which part to do first, for four situations ---------- */
export function ssOrder(sc, tl) {
  const O = S.order, tone = ['ok', 'info', 'muted'];
  const s = gsheet({name: 'Thứ tự làm SEO – 4 tình huống', tabs: ['Thứ tự', 'Giải thích'], ref: 'B2', fx: 'Làm trước', w: ['86px', ...O.cols.map(() => 'minmax(0,1fr)')], r: [],
    head: ['Phần SEO', ...O.cols], rows: O.rows.map(([n, v]) => [n, ...v.map(x => gchip(O.labels[x], tone[x]))]), total: 10});
  const r = s.rows;
  r.forEach((row, i) => tl.at(row, .3 + i * .22));
  tl.swap(s.page.querySelector('.gd-ref'), [{t: -1, text: 'B2'}, {t: 3.2, text: 'D6'}, {t: 5.2, text: 'C4'}]);
  tl.swap(s.page.querySelector('.gd-fq'), [{t: -1, text: O.labels[O.rows[0][1][0]]}, {t: 3.2, text: O.labels[O.rows[4][1][3]]}, {t: 5.2, text: O.labels[O.rows[2][1][2]]}]);
  tl.go(cell(r[0], 0), 2, {px: .4}); tl.on(cell(r[0], 0), 2.1, 'cur');
  tl.go(cell(r[4], 3), 3.2, {px: .5}); tl.on(cell(r[0], 0), 3.1, 'gone'); tl.on(r[4], 3.3, 'cur'); tl.on(cell(r[4], 3), 3.3, 'cur');
  tl.go(cell(r[2], 2), 5.2, {px: .5}); tl.on(r[4], 5.1, 'gone'); tl.on(cell(r[4], 3), 5.1, 'gone'); tl.on(cell(r[2], 2), 5.3, 'cur');
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- a spreadsheet: the keyword map (which phrase goes to which page, and what is missing) ---------- */
export function ssMap(sc, tl) {
  const tone = {'Đã có trang': 'ok', 'Cần viết lại': 'warn', 'Chưa có trang': 'bad'};
  const s = gsheet({name: 'Bản đồ từ khóa ' + S.site, tabs: ['Bản đồ', 'Ý định', 'Ghi chú'], ref: 'A2', fx: S.map[0][0], w: ['minmax(0,1.5fr)', '94px', 'minmax(0,1fr)', '104px'], r: [],
    head: ['Từ khóa', 'Ý định', 'Trang đích', 'Trạng thái'], rows: S.map.map(([k, it, page, st]) => [k, it, page || h('span', 'ss-no', 'chưa có'), gchip(st, tone[st])]), total: 10});
  const r = s.rows;
  r.forEach((row, i) => tl.at(row, .3 + i * .25));
  tl.swap(s.page.querySelector('.gd-ref'), [{t: -1, text: 'A2'}, {t: 3.4, text: 'C4'}, {t: 5.4, text: 'D3'}]);
  tl.swap(s.page.querySelector('.gd-fq'), [{t: -1, text: S.map[0][0]}, {t: 3.4, text: 'chưa có trang đích'}, {t: 5.4, text: S.map[1][3]}]);
  tl.go(cell(r[0], 0), 2, {px: .3}); tl.on(r[0], 2.1, 'cur');
  tl.go(cell(r[2], 2), 3.4, {px: .4}); tl.on(r[0], 3.3, 'gone'); tl.on(r[2], 3.5, 'cur');
  tl.go(cell(r[1], 3), 5.4, {px: .5, click: true}); tl.on(r[2], 5.3, 'gone'); tl.on(r[1], 5.5, 'cur');
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 7, CALL)]);
}

/* ---------- the places block: three shops on a search "cửa hàng ... quận 3", ours among them ---------- */
export function ssLocal(sc, tl) {
  const Lc = S.local, pk = gpack(Lc.places, 'ss-pk'), rival = gres(Lc.web[0], 'ss-r'), web = gres(Lc.web[1], 'ss-r');
  tl.at(pk.n, .5); tl.at(rival.n, 1.2); tl.at(web.n, 1.6);
  const s = gserp({query: Lc.query, tab: 0}, [pk.n, rival.n, web.n]);
  tl.go(pk.map, 1.6, {px: .5}); tl.go(pk.items[0], 3, {px: .3}); tl.mark(pk.items[0], 3.2); tl.on(pk.items[0], 4.8, 'off');
  tl.go(pk.items[2], 5, {px: .3}); tl.mark(pk.items[2], 5.2);
  tl.go(web.title, 6.4, {px: .3});
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 7.2, CALL)]);
}

/* ---------- the monthly report: the three layers from the results page to a request for advice ---------- */
export function ssMonth(sc, tl) {
  const T = S.month.tiers, ico = ['eye', 'dash', 'person'];
  const cards = T.map(([name, v, d, src, rl, rv], i) => tl.at(h('div', 'ss-mc k' + (i + 1), [
    h('div', 'ss-mh', [h('i', 'ss-mi', [ai(ico[i])]), h('b', 'ss-mt', name)]), h('b', 'ss-mv', nfv(v)), h('span', 'ss-md', d),
    h('div', 'ss-mr', [h('span', 0, rl), h('b', 0, typeof rv === 'number' ? rv + ' trang' : rv)]), h('span', 'ss-ms', src)]), .4 + i * .6));
  const arrows = [0, 1].map(() => h('i', 'ss-ar', [ai('right')]));
  const row = h('div', 'ss-mrw', [cards[0], arrows[0], cards[1], arrows[1], cards[2]]);
  tl.at(arrows[0], 1.2); tl.at(arrows[1], 1.8);
  const todo = tl.at(h('div', 'ss-nx', [h('b', 'ss-nxt', 'Việc chọn cho tháng sau'), S.month.next.map(([k, w, who, st, tn]) => h('div', 'ss-nr', [h('span', 'ss-nk', [h('b', 0, w), ' · ' + k]), h('span', 'ss-nw', who), gchip(st, tn)]))]), 3.6);
  const page = h('div', 'at ss-pg', [
    h('div', 'ss-hd', [h('b', 0, 'Báo cáo SEO tháng 9 · ' + S.site), h('span', 'ss-fl'), h('span', 'ss-sel', ['Tháng 9', ai('down')]), h('span', 'ss-ex', 'Chia sẻ')]),
    h('div', 'ss-sub', 'Đọc từ trái sang phải: có hiển thị rồi mới có nhấp, có nhấp rồi mới có yêu cầu'), row, todo]);
  tl.go(cards[0], 1, {px: .5}); tl.go(cards[1], 2.2, {px: .5}); tl.go(cards[2], 3, {px: .5, click: true}); tl.mark(cards[2], 3.2); tl.go(todo, 4.6, {px: .35});
  return wrap([chrome('lookerstudio.google.com/report', page, 'ss-win', 'Báo cáo SEO tháng 9'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- a spreadsheet drawn as a 12-week plan; the red line is "today" ---------- */
export function ssRoad(sc, tl) {
  const R = S.road, rows = [];
  R.groups.forEach(([g, , tasks]) => tasks.forEach((t, i) => rows.push([i ? '' : g, ...t])));
  const weeks = Array.from({length: R.weeks}, (_, i) => i);
  const head = ['Giai đoạn', 'Việc', 'Ai', ...weeks.map(i => 'T' + (i + 1))];
  const g = ggrid({head, rows: rows.map(([gn, task, who]) => [gn, task, who, ...weeks.map(() => '')]), w: ['104px', 'minmax(0,1fr)', '90px', ...weeks.map(() => '22px')], r: [], total: 11});
  const bars = [];
  [...g.head.children].slice(4).forEach((c, w) => { c.classList.add('ss-w'); if (w === Math.floor(R.today)) c.classList.add('td'); });
  rows.forEach(([, , , st, len, state], ri) => {
    const row = g.rows[ri];
    weeks.forEach(w => {
      const c = cell(row, 3 + w);
      c.classList.add('ss-w');
      if (w === Math.floor(R.today)) c.classList.add('td');
      if (w >= st && w < st + len) { c.classList.add('ss-b', state); bars.push([c, ri, w - st]); }
    });
  });
  bars.forEach(([c, ri, k]) => tl.on(c, .4 + ri * .32 + k * .06, 'f'));
  const s = gsheet({name: 'Lộ trình SEO 12 tuần', tabs: ['12 tuần', 'Ghi chú'], ref: 'D2', fx: 'Rà kỹ thuật, lập chỉ mục', grid: g.grid});
  tl.swap(s.page.querySelector('.gd-ref'), [{t: -1, text: 'D2'}, {t: 3.6, text: 'F4'}, {t: 5.8, text: 'K6'}]);
  tl.swap(s.page.querySelector('.gd-fq'), [{t: -1, text: 'Rà kỹ thuật, lập chỉ mục'}, {t: 3.6, text: 'Tiêu đề, cấu trúc trang · đang làm'}, {t: 5.8, text: 'Hồ sơ doanh nghiệp, đánh giá · doanh nghiệp làm'}]);
  tl.go(cell(g.rows[0], 3), 1.4, {px: .5}); tl.on(g.rows[0], 1.5, 'cur');
  tl.go(cell(g.rows[2], 5), 3.6, {px: .5}); tl.on(g.rows[0], 3.5, 'gone'); tl.on(g.rows[2], 3.7, 'cur');
  tl.go(cell(g.rows[4], 10), 5.8, {px: .5}); tl.on(g.rows[2], 5.7, 'gone'); tl.on(g.rows[4], 5.9, 'cur');
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 7, CALL)]);
}

/* ---------- a spreadsheet: who does what, and the resources the business gives ---------- */
export function ssRoles(sc, tl) {
  const X = S.roles, tone = {'Làm và báo cáo': 'info', 'Đề xuất, hướng dẫn': 'info', 'Hỏi, ghi lại': 'info', 'Khung, bản nháp': 'info', 'Giải thích số liệu': 'info'};
  const rows = [...X.rows.map(([t, a, b, w]) => [t, gchip(a, tone[a] || 'info'), gchip(b, 'ok'), w]), ['', '', '', ''], ['Việc doanh nghiệp cần có', 'Ai', 'Dùng để', 'Thời gian'], ...X.resources.map(([r, p, u, t]) => [r, p, u, t])];
  const s = gsheet({name: 'Ai làm gì – ' + S.site, tabs: ['Phân vai', 'Nguồn lực'], ref: 'A2', fx: 'Rà soát, xếp thứ tự việc', w: ['minmax(0,1.6fr)', 'minmax(0,1.15fr)', 'minmax(0,1.3fr)', 'minmax(0,1fr)'], r: [],
    head: ['Việc', 'ONMATE làm', 'Doanh nghiệp làm', 'Khi nào'], rows, total: 12});
  const r = s.rows;
  r[6].classList.add('hd');
  r.forEach((row, i) => tl.at(row, .3 + i * .2));
  tl.swap(s.page.querySelector('.gd-ref'), [{t: -1, text: 'A2'}, {t: 3, text: 'C3'}, {t: 5.4, text: 'B10'}]);
  tl.swap(s.page.querySelector('.gd-fq'), [{t: -1, text: 'Rà soát, xếp thứ tự việc'}, {t: 3, text: 'Duyệt, sửa website'}, {t: 5.4, text: 'Anh Long'}]);
  tl.go(cell(r[0], 1), 1.6, {px: .5}); tl.on(r[0], 1.7, 'cur');
  tl.go(cell(r[1], 2), 3, {px: .5, click: true}); tl.on(r[0], 2.9, 'gone'); tl.on(r[1], 3.1, 'cur');
  tl.go(cell(r[8], 1), 5.4, {px: .4}); tl.on(r[1], 5.3, 'gone'); tl.on(r[8], 5.5, 'cur');
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 7, CALL)]);
}

export const mocks = {ssSerp, ssParts, ssOrder, ssMap, ssLocal, ssMonth, ssRoad, ssRoles};
