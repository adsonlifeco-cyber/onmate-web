// Film kit "bhv": the screens of the video on customer behaviour: the meeting where everyone has an idea and nobody knows where customers leave, the five steps of the funnel, the funnel itself,
// what is left after each step, the same funnel by device, new and returning customers, where people go after a step, what we see against what we guess, the hypotheses, the plan of six weeks,
// the card of one test and the log of the rounds. Sample data from DA_SAMPLE.bh of film-universe.js ("Nhà Thơm" is a made-up shop; the figures are illustrations, the real screens may differ). Prefix bh-.
// The Analytics window comes from the library "dwin"; the sheets and the documents from "gdocs"; the desk of the first scene is drawn here.
import {h, callout, nf} from '../film-kit.js';
import {wrap} from './core.js';
import {dwWin, dwBar, dwChips, dwCard, dwStats, dwTable, dwBars, dwNote, dwTg, mono} from './dwin.js';
import {gwalk, gdoc, gchip} from './gdocs.js';
import {DA_SAMPLE} from '../film-universe.js';

export const deps = ['dwin', 'gdocs', 'atoms'];

const S = DA_SAMPLE.bh, RANGE = DA_SAMPLE.ga4.range, CALL = {right: '24px', bottom: '22px'};
const out = (win, sc, tl, at = 6.4) => wrap([win, callout(sc.callout, tl, sc.callAt ?? at, CALL)]);
// the cursor goes to a row, a note or a cell, which is lit for a moment and then goes back
const pick = (tl, n, go, off, cls = 'cur', at = {px: .3}) => { tl.go(n, go, at); tl.on(n, go + .1, cls); if (off) tl.on(n, off, 'off'); };
const rate = (a, b) => (a / b * 100).toFixed(1).replace('.', ',') + '%';
const sheetUrl = 'docs.google.com/spreadsheets/d/1AbC…/edit';
const docUrl = 'docs.google.com/document/d/1QrS…/edit';
// gwalk keeps the cell it leaves selected while the cursor moves along the same row; the real sheet has one selected cell, so the cell that is left is cleared at once
const walk = (o, tl, steps) => { const s = gwalk(o, tl, steps); steps.forEach((x, i) => { const p = steps[i - 1]; if (p && p.r === x.r && p.c !== x.c) tl.on(s.rows[p.r].children[p.c + 1], x.t - .2, 'gone'); }); return s; };
// the funnel [event, name, people]: the people of a step are the sum of the three devices
const FUN = S.steps.map(([ev, name], i) => [ev, name, S.dev.reduce((a, d) => a + d[1 + i], 0)]);
// the step that keeps the fewest people of the step before it
const WORST = FUN.map((f, i) => i ? f[2] / FUN[i - 1][2] : 9).reduce((m, v, i, a) => v < a[m] ? i : m, 0);
const NAV = [['home', 'Trang chủ'], ['chart', 'Báo cáo'], ['search', 'Khám phá'], ['target', 'Quảng cáo'], ['gear', 'Quản trị']];
const ga = o => dwWin('ga', {active: 'Khám phá', nav: NAV, sub: RANGE, bar: dwBar([dwChips(['Phễu đóng', 'Mọi người dùng'])]), ...o});

/* ---------- the situation: a meeting with the numbers on the desk, three ideas and the question nobody can answer ---------- */
export function bhSit(sc, tl) {
  const split = t => { const i = t.indexOf(' '); return [t.slice(0, i), t.slice(i + 1)]; };
  const [vis, buy] = S.ask[0].split(', ').map(split), [q, qs] = S.ask[1].split('? ');
  const tile = ([n, l], at) => tl.at(h('div', 'bh-tile', [h('b', 0, n), h('span', 0, l)]), at);
  const top = h('div', 'bh-top', [tile(vis, .5), tile(buy, 1.1)]);
  const notes = S.opinions.map(([who, say], i) => { const n = tl.at(h('div', 'bh-note', [h('small', 0, who), h('b', 0, say)]), 2.0 + i * .8); pick(tl, n, 2.4 + i * .8, 3.1 + i * .8, 'cur', {px: .5}); return n; });
  const ask = tl.at(h('div', 'bh-q', [h('b', 0, q + '?'), h('span', 0, qs)]), 5.0);
  tl.go(ask, 5.5, {px: .85, py: .8});
  const desk = h('div', 'pf pf-win bh-win', [h('div', 'pf-tabs', [h('b', 'bh-dt', 'Buổi họp tuần của shop (mẫu)'), h('span', 'pf-sample', 'Dựng lại · dữ liệu mẫu')]), h('div', 'pf-page', h('div', 'bh-pg bh-dk', [top, h('div', 'bh-notes', notes), ask]))]);
  return out(desk, sc, tl, 6.2);
}

/* ---------- the five steps of the funnel, each one an event already set up in the property ---------- */
export function bhSetup(sc, tl) {
  const rows = FUN.map(([ev, name], i) => tl.at(h('div', 'bh-sr', [h('i', 'bh-sn', String(i + 1)), h('b', 0, name), mono(i ? ev : 'Mọi người dùng')]), .5 + i * .3));
  const sw = dwTg(false), closed = tl.at(h('div', 'bh-cl', [sw, h('span', 0, [h('b', 0, 'Phễu đóng'), h('small', 0, 'Chỉ tính người đi đúng thứ tự, từ bước 1')])]), 2.9);
  pick(tl, rows[1], 1.9, 2.5, 'cur', {px: .8}); pick(tl, rows[2], 2.6, 3.2, 'cur', {px: .8});
  tl.go(sw, 4.6, {px: .5, click: true}); tl.on(sw, 4.7, 'on');
  const note = tl.at(dwNote('Mỗi bước là một sự kiện đã được cài trong GA4.', '', 'info'), 5.4);
  const win = ga({title: 'Khám phá phễu: mua hàng', bar: dwBar([h('b', 0, 'Phễu mới')]), body: [dwCard('Các bước của phễu', h('div', 'bh-sl', rows), {small: FUN.length + ' bước'}), closed, note]});
  return out(win, sc, tl, 6.4);
}

/* ---------- the funnel: people at each step, the bar and what is left of the step before; the step that keeps the fewest is marked ---------- */
export function bhFunnel(sc, tl) {
  const top = FUN[0][2];
  const rows = FUN.map(([, name, v], i) => tl.at(h('div', 'bh-fr', [h('span', 'bh-fn', (i + 1) + '. ' + name), h('i', 'bh-fw', [h('u', i === WORST ? 'o' : i === FUN.length - 1 ? 'g' : '', null, {style: `--w:${v / top * 100}%`})]), h('b', 0, nf(v)), h('small', 0, i ? rate(v, FUN[i - 1][2]) : '')]), .5 + i * .3));
  const hd = h('div', 'bh-fr hd', ['Bước', '', 'Người', 'Còn lại'].map(t => h('span', 0, t)));
  const sum = dwStats([{l: 'Còn lại sau bước xem sản phẩm', v: rate(FUN[2][2], FUN[1][2])}, {l: 'Hoàn tất từ lúc vào website', v: rate(FUN[4][2], top)}], tl, 3.2, .3);
  pick(tl, rows[WORST], 2.2, 3.0, 'cur', {px: .3}); pick(tl, sum.tiles[0], 4.1, 0, 'sel', {px: .4});
  return out(ga({title: 'Khám phá phễu: mua hàng', body: [dwCard('Các bước của phễu', h('div', 'bh-fb', [hd, rows])), sum]}), sc, tl);
}

/* ---------- the same numbers in a sheet: what is left of the step before and of the start ---------- */
export function bhRemain(sc, tl) {
  const top = FUN[0][2], rows = FUN.map(([, name, v], i) => [name, nf(v), i ? rate(v, FUN[i - 1][2]) : '—', rate(v, top)]);
  const s = walk({name: 'Còn lại ở mỗi bước', tabs: ['Phễu', 'Ghi chú'], head: ['Bước', 'Người', 'Còn lại so với bước trước', 'Còn lại so với đầu'], rows, w: ['1.5fr', '.8fr', '1.5fr', '1.2fr'], r: [1, 2, 3], total: 8, url: sheetUrl}, tl, [
    {t: 2.0, r: 1, c: 1, ref: 'B3', fx: String(FUN[1][2])}, {t: 3.0, r: 1, c: 2, ref: 'C3', fx: '=B3/B2'}, {t: 4.1, r: 2, c: 2, ref: 'C4', fx: '=B4/B3'},
    {t: 5.2, r: 2, c: 3, ref: 'D4', fx: '=B4/B2'}, {t: 6.0, r: 4, c: 3, ref: 'D6', fx: '=B6/B2'}]);
  tl.on(s.rows[WORST].children[3], 4.4, 'bh-lo');
  return out(s.win, sc, tl, 6.4);
}

/* ---------- the funnel by device: the table of people at each step and the bars of the basket against the product page ---------- */
export function bhDevice(sc, tl) {
  const t = dwTable([{t: 'Thiết bị'}, {t: 'Người', r: 1, w: '56px'}, {t: 'Xem sản phẩm', r: 1, w: '86px'}, {t: 'Thêm vào giỏ', r: 1, w: '84px'}, {t: 'Mua', r: 1, w: '44px'}],
    S.dev.map(d => [d[0], nf(d[1]), nf(d[2]), nf(d[3]), nf(d[5])]), tl, {t0: .5, step: .25, cls: 'bh-tall'});
  const bars = dwBars(S.dev.map(([n, , v, a], i) => [n, a / v * 250, rate(a, v), i === 0 ? 'o' : '']), tl, 3.0, .35);
  pick(tl, t.rows[0], 1.9, 2.8, 'cur', {px: .3}); pick(tl, bars.rows[0], 4.3, 0, 'cur', {px: .3});
  const note = tl.at(dwNote('Cùng một bước, điện thoại giữ ít người hơn máy tính.', '', 'info'), 5.2);
  return out(ga({title: 'Khám phá theo thiết bị', bar: dwBar([dwChips(['Phễu đóng', 'Thiết bị'])]), body: [t, dwCard('Thêm vào giỏ trên số người xem sản phẩm', h('div', 'bh-bp', bars)), note]}), sc, tl);
}

/* ---------- new and returning visitors: how many, how many bought, and the share that bought ---------- */
export function bhSeg(sc, tl) {
  const cards = S.seg.map(([name, u, p], i) => {
    const big = h('div', 'bh-big', [h('b', 0, rate(p, u)), h('small', 0, 'mua trên số người')]);
    return {big, card: tl.at(h('div', 'bh-sg', [h('b', 0, name), h('div', 'bh-sk', [h('span', 0, ['Người ', h('b', 0, nf(u))]), h('span', 0, ['Mua hàng ', h('b', 0, nf(p))])]), big]), .5 + i * .6)};
  });
  pick(tl, cards[0].big, 2.4, 3.3, 'cur', {px: .88, py: .85}); pick(tl, cards[1].big, 3.6, 0, 'cur', {px: .88, py: .85});
  const note = tl.at(dwNote('Hai nhóm khác nhau rõ, nhưng chưa biết vì sao.', '', 'info'), 5.0);
  return out(ga({title: 'Khám phá theo loại khách', bar: dwBar([dwChips(['Phễu đóng', 'Loại người dùng'])]), body: [h('div', 'bh-sgs', cards.map(c => c.card)), note]}), sc, tl);
}

/* ---------- where people go after a step: three columns, each with its next steps and the bar of how many ---------- */
export function bhPath(sc, tl) {
  const cols = S.path.map(([step, n, next], i) => {
    const rows = next.map(([to, c], j) => tl.at(h('div', 'bh-pr' + (to === 'Thoát' ? ' x' : ''), [to === 'Thoát' ? h('span', 0, to) : mono(to), h('b', 0, nf(c)), h('i', 'bh-pb', h('u', 0, null, {style: `--w:${c / n * 100}%`}))]), 1.2 + i * .9 + j * .2));
    return {rows, col: tl.at(h('div', 'bh-pcol', [h('div', 'bh-ph', [h('small', 0, 'Sau bước'), mono(step), h('b', 0, nf(n))]), h('div', 'bh-pl', rows)]), .5 + i * .45)};
  });
  cols.forEach((c, i) => pick(tl, c.rows[c.rows.length - 1], 3.6 + i * 1.0, 4.3 + i * 1.0, 'cur', {px: .9}));
  const note = tl.at(dwNote('Thanh đỏ là số người thoát sau mỗi bước.', '', 'info'), 5.6);
  return out(ga({title: 'Khám phá đường đi', bar: dwBar([dwChips(['Đường đi', 'Bắt đầu từ ' + S.path[0][0]])]), body: [h('div', 'bh-pcols', cols.map(c => c.col)), note]}), sc, tl, 6.8);
}

/* ---------- what we see against what we guess: two short lists in one document ---------- */
export function bhSees(sc, tl) {
  const line = (kind, text, t, tone) => tl.at(h('div', 'bh-ln', [gchip(kind, tone), h('span', 0, text)]), t);
  const obs = S.see.filter(x => x[0] === 'Quan sát').map(([k, x], i) => line(k, x, 1.2 + i * .6, 'info'));
  const gus = S.see.filter(x => x[0] === 'Giả thuyết').map(([k, x], i) => line(k, x, 3.6 + i * .6, 'warn'));
  obs.forEach((n, i) => pick(tl, n, 1.6 + i * .6, 2.2 + i * .6, 'cur', {px: .97}));
  pick(tl, gus[0], 4.1, 4.8, 'cur', {px: .97});
  const rule = tl.at(h('p', 'bh-rule', 'Quan sát là điều số liệu cho thấy. Giả thuyết là điều ta đoán về lý do, và phải thử mới biết.'), 6.0);
  const sec = (t, kids) => h('div', 'bh-sec', [h('b', 0, t), kids]);
  return out(gdoc({name: 'Quan sát và giả thuyết', url: docUrl}, [h('p', 'bh-dc', 'Sau khi xem phễu'), h('p', 'bh-dp', 'Tách điều đã thấy khỏi điều đang đoán.'), sec('Điều đã thấy', obs), sec('Điều đang đoán', gus), rule]), sc, tl, 7.0);
}

/* ---------- the hypotheses: what we guess, what we saw, how to test it and what would prove it wrong ---------- */
export function bhHypo(sc, tl) {
  const rows = S.hypo.map(([no, hp, see, test, wrong], i) => tl.at(h('div', 'bh-hr', [h('b', 0, no), h('span', 0, hp), h('span', 0, see), h('span', 0, test), h('span', 0, wrong)]), 1.4 + i * .9));
  rows.forEach((r, i) => pick(tl, r.children[4], 4.4 + i * .8, 5.0 + i * .8, 'cur', {px: .95, py: .9}));
  const rule = tl.at(h('p', 'bh-rule', 'Mỗi giả thuyết ghi sẵn điều gì sẽ chứng tỏ nó sai, trước khi thử.'), 7.0);
  const table = h('div', 'bh-ht', [h('div', 'bh-hr hd', ['Mã', 'Giả thuyết', 'Đã thấy', 'Cách thử', 'Coi là sai nếu'].map(t => h('span', 0, t))), rows]);
  return out(gdoc({name: 'Giả thuyết cần thử', url: docUrl}, [h('p', 'bh-dc', 'Ba giả thuyết'), h('p', 'bh-dp', 'Mỗi dòng: điều đoán, điều đã thấy, cách thử và điều làm nó sai.'), table, rule]), sc, tl, 7.4);
}

/* ---------- the plan of six weeks: one row for each round, the weeks it runs and the week it is read ---------- */
export function bhPlan(sc, tl) {
  const rows = S.rounds.map(([name]) => [name, ...S.weeks.map(() => '')]);
  const s = walk({name: 'Kế hoạch thử 6 tuần', tabs: ['Kế hoạch', 'Thẻ thử nghiệm'], head: ['Vòng thử', ...S.weeks], rows, w: ['2.1fr', ...S.weeks.map(() => '1fr')], total: 7, url: sheetUrl}, tl, [
    {t: 2.0, r: 0, c: 1, ref: 'B2', fx: S.rounds[0][2][0][3]}, {t: 3.6, r: 1, c: 3, ref: 'D3', fx: S.rounds[1][2][0][3]}, {t: 4.8, r: 2, c: 4, ref: 'E4', fx: S.rounds[2][2][0][3]}, {t: 5.9, r: 2, c: 6, ref: 'G4', fx: S.rounds[2][2][1][3]}]);
  S.rounds.forEach(([, , spans], r) => spans.forEach(([from, len, tone, text], k) => {
    const t = 1.6 + r * 1.3 + k * .5, cls = tone === 'warn' ? 'bh-gw' : 'bh-gi';
    for (let w = from; w < from + len; w++) tl.on(s.rows[r].children[w + 2], t, cls);
    tl.swap(s.rows[r].children[from + 2], [{t: -1, text: ''}, {t, text}]);
  }));
  tl.go(s.rows[2].children[7], 6.3, {px: .85, py: .85});
  return out(s.win, sc, tl, 6.6);
}

/* ---------- the card of the first test: seven lines to fill before it runs ---------- */
export function bhCard(sc, tl) {
  const rows = S.card.map(([l, x], i) => tl.at(h('div', 'bh-cr', [h('em', 0, l), h('span', 0, x)]), 1.0 + i * .55));
  pick(tl, rows[4], 4.6, 5.2, 'cur', {px: .6}); pick(tl, rows[5], 5.4, 6.0, 'cur', {px: .6});
  const rule = tl.at(h('p', 'bh-rule', 'Điền đủ bảy dòng rồi mới chạy.'), 6.4);
  return out(gdoc({name: 'Thẻ thử nghiệm · Vòng 1', url: docUrl}, [h('p', 'bh-dc', 'Thẻ thử nghiệm · Vòng 1'), h('div', 'bh-ct', rows), rule]), sc, tl, 7.2);
}

/* ---------- the log of the rounds: what was changed, what was seen, and the state, also for the round that showed no difference ---------- */
export function bhLog(sc, tl) {
  const rows = S.log.map(([r, c, saw, st, tone]) => [r, c, saw, gchip(st, tone)]);
  const s = walk({name: 'Nhật ký các vòng thử', tabs: ['Nhật ký', 'Kế hoạch'], head: ['Vòng', 'Thay đổi', 'Điều đã thấy', 'Trạng thái'], rows, w: ['.7fr', '1.4fr', '1.8fr', '1fr'], total: 8, url: sheetUrl}, tl, [
    {t: 2.0, r: 0, c: 1, ref: 'B2', fx: S.log[0][1]}, {t: 3.2, r: 0, c: 2, ref: 'C2', fx: S.log[0][2]}, {t: 4.6, r: 1, c: 2, ref: 'C3', fx: S.log[1][2]}, {t: 5.6, r: 2, c: 2, ref: 'C4', fx: S.log[2][2]}]);
  tl.on(s.rows[0].children[3], 3.5, 'bh-lo');
  return out(s.win, sc, tl, 6.4);
}

export const mocks = {bhSit, bhSetup, bhFunnel, bhRemain, bhDevice, bhSeg, bhPath, bhSees, bhHypo, bhPlan, bhCard, bhLog};
