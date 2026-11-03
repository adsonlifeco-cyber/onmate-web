// Film kit "tov": the screens of the operations video (one order of the made-up shop "Nhà Thơm (mẫu)" followed through its six steps: the group chat nobody answers, the words of the people who do the work,
// the minutes of work and the hours of waiting, the map of six steps, the three hand-offs, the hours of waiting as bars, the three kinds of bottleneck, who keeps and who stands in for each step,
// the rule of one step, the rules of all six, the card of the first small trial and the plan of three one-week trials). Sample data from ST_SAMPLE.op of film-universe.js; the windows are drawn,
// not real tool screens; hours, minutes and weeks are an assumed example ("ví dụ giả định"), never a result or a forecast; the coach is only "Người đồng hành". Built on the library kits sdoc, gdocs and atoms. Prefix nq-.
import {h} from '../film-kit.js';
import {ai, avatar} from './atoms.js';
import {gdoc, gwalk} from './gdocs.js';
import {syWin, syOut, syPick, syChip, syH, syP, syBox, syTbl, sySlides, syS, syGantt} from './sdoc.js';
import {ST_SAMPLE} from '../film-universe.js';

export const deps = ['sdoc', 'gdocs', 'atoms'];

const D = ST_SAMPLE.op, W = ST_SAMPLE.who;
// 'M' -> 'Mai', '' -> 'Chưa có'
const nm = k => k ? W[k].split(' ').pop() : 'Chưa có';
const hue = k => ({H: 24, L: 200, M: 330})[k] ?? 0;
const cap = s => s[0].toUpperCase() + s.slice(1);
const lower = s => s[0].toLowerCase() + s.slice(1);
const WORD = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu'];
// a bar of facts laid over the bottom of a sheet
const strip = (tl, page, kids, t) => { const n = tl.at(h('div', 'nq-sum', kids), t); page.appendChild(n); return n; };
const stat = (v, text, tone = '') => h('span', 'nq-st ' + tone, [h('b', 0, String(v)), text]);
// the shell of a planning tool
const project = (tl, name, q, kids) => h('div', 'at nq-pj', [h('div', 'nq-ph', [h('i', 'nq-pi'), h('b', 0, name), h('span', 'sy-sf'), h('span', 'sy-av', ['H', 'L', 'M'].map(k => avatar(nm(k), hue(k), 24)))]),
  h('div', 'nq-pb', [tl.at(h('div', 'nq-qn', q), .3), kids])]);

/* ---------- the situation: the group chat of the shop around one order, and the last question nobody answers ---------- */
export function nqSit(sc, tl) {
  const kids = [], bubs = [];
  D.chat.msgs.forEach(([day, k, time, text], i) => {
    const t = .8 + i * .8;
    if (day) kids.push(tl.at(h('div', 'nq-dy', day), t - .1));
    const b = tl.at(h('div', 'nq-bub' + (k === 'H' ? ' nq-me' : ''), [avatar(nm(k), hue(k), 26), h('div', 'nq-bt', [h('small', 0, [h('b', 0, nm(k)), ' · ' + time, i === 2 ? h('em', 'nq-gp', '6 giờ sau') : null]), h('p', 0, text)])]), t);
    bubs.push(b); kids.push(b);
  });
  const no = tl.at(h('div', 'nq-no', [ai('warn'), D.chat.none]), 4.9);
  kids.push(no);
  const head = h('div', 'nq-chh', [h('span', 'nq-gi', [ai('people')]), h('div', 0, [h('b', 0, D.chat.name), h('small', 0, '3 thành viên')]), h('span', 'sy-sf')]);
  const win = syWin('chat.example/nhom/nha-thom', h('div', 'at nq-ch', [head, h('div', 'nq-chb', kids)]), 'Nhóm chat');
  syPick(tl, bubs[2], 4.6, 5.2); syPick(tl, bubs[4], 5.3, 0); tl.mark(no, 6.0);
  return syOut(win, sc, tl, 7);
}

/* ---------- the words of the people who do the work: each tells their own step, and two accounts do not match ---------- */
export function nqTell(sc, tl) {
  const HI = {H: 1, L: 0};
  const cards = D.tell.map(([k, step, say], i) => {
    const parts = say.split(/(?<=\.) /).flatMap((s, j) => [j ? ' ' : null, j === HI[k] ? h('mark', 'nq-mk', s) : s]);
    return tl.at(h('div', 'nq-q', [avatar(nm(k), hue(k), 30), h('div', 'nq-qb', [h('b', 0, `${cap(W[k])} kể về bước “${step}”`), h('p', 0, ['“', parts, '”'])])]), 1.2 + i * .7);
  });
  const box = tl.at(syBox(D.odd + ' Cần hỏi lại trước khi vẽ sơ đồ.', 'warn', 'warn'), 4.8);
  const items = [tl.at(syH('Lời kể của người làm', 1), .3), tl.at(syP(`Ba người kể bước của mình · ${W.M} ghi · ${W.H} duyệt`, 'nq-meta'), .6), h('div', 'nq-qs', cards), box];
  const win = gdoc({name: 'Lời kể của người làm – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/loi-ke-nguoi-lam'}, items);
  syPick(tl, cards[0], 3.4, 4.0); tl.on(cards[0].querySelector('.nq-mk'), 3.5, 'nq-hi');
  syPick(tl, cards[2], 4.1, 4.7); tl.on(cards[2].querySelector('.nq-mk'), 4.2, 'nq-hi');
  tl.go(box, 5.4, {px: .3}); tl.mark(box, 5.7);
  return syOut(win, sc, tl, 7);
}

/* ---------- the sheet of the six steps: who does it, minutes of work, hours of waiting, who approves ---------- */
export function nqTime(sc, tl) {
  const rows = D.steps.map(([step, , k, work, wait, ok]) => [step, k ? nm(k) : 'chưa có', String(work), String(wait), nm(ok)]);
  const s = gwalk({name: 'nhathom-cac-buoc-don-hang', tabs: ['Các bước', 'Ghi chú'], head: ['Bước', 'Người làm', 'Làm (phút)', 'Chờ (giờ)', 'Người duyệt'], rows, w: ['1.5fr', '1fr', '.9fr', '.9fr', '1fr'], total: 9}, tl,
    [{t: 2.4, r: 2, c: 3, ref: 'D4', fx: rows[2][3]}, {t: 3.7, r: 5, c: 3, ref: 'D7', fx: rows[5][3]}, {t: 4.8, r: 5, c: 1, ref: 'B7', fx: ''}]);
  D.steps.forEach(([, , k, , wait], i) => { if (!k) s.rows[i].children[2].classList.add('nq-lo'); if (wait >= 6) s.rows[i].children[4].classList.add('nq-lo'); });
  const work = D.steps.reduce((a, x) => a + x[3], 0), wait = D.steps.reduce((a, x) => a + x[4], 0);
  strip(tl, s.page, [stat(work, ' phút làm'), stat(wait, ' giờ chờ', 'warn'), h('span', 0, 'Chờ nhiều hơn làm')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the map of six steps, drawn the way they are really done: a wait in amber, a step nobody keeps in red ---------- */
export function nqMap(sc, tl) {
  const S = D.steps;
  const col = i => i < 3 ? 1 + i * 2 : 5 - (i - 3) * 2, row = i => i < 3 ? 1 : 3;
  const boxes = S.map(([step, ic, k, , wait], i) => tl.at(h('div', 'nq-sb' + (!k ? ' nq-rd' : wait >= 6 ? ' nq-wt' : ''),
    [h('span', 'nq-si', [ai(ic)]), h('b', 0, step), h('small', 0, k ? nm(k) : 'Chưa có người làm'), h('em', 0, wait ? `chờ ${wait} giờ` : 'không chờ')], {style: `grid-column:${col(i)};grid-row:${row(i)}`}), 1.0 + i * .45));
  const lab = [D.hand[0][4], D.hand[1][4], 'Cùng người', 'Cùng người', D.hand[2][4]];
  const POS = ['grid-column:2;grid-row:1', 'grid-column:4;grid-row:1', 'grid-column:5;grid-row:2', 'grid-column:4;grid-row:3', 'grid-column:2;grid-row:3'];
  const arrows = lab.map((text, i) => tl.at(h('div', 'nq-ar' + (i === 4 ? ' nq-rd' : ''), [h('small', 0, text), h('b', 0, i === 2 ? '↓' : i > 2 ? '←' : '→')], {style: POS[i]}), 1.0 + (i + 1) * .45 - .2));
  const lg = tl.at(h('div', 'nq-lg', [syChip('Ô vàng: chờ lâu', 'warn'), syChip('Ô đỏ: chưa có người giữ', 'bad')]), 4.2);
  const s = sySlides({name: 'Sơ đồ nhận đơn – Nhà Thơm (mẫu)', slides: ['Sơ đồ', 'Chuyển tay', 'Chờ'], active: 0, notes: 'Sơ đồ vẽ theo cách đang làm thật, không theo cách nên làm.'},
    [syS('Sơ đồ · bản nháp để bàn', 'Một đơn đi qua sáu bước', [h('div', 'nq-fl', [boxes, arrows]), lg], 'nq-sx')]);
  syPick(tl, boxes[2], 4.4, 5.0); syPick(tl, boxes[5], 5.1, 0); tl.mark(lg, 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the three hand-offs between two people: the last one has nobody to receive and leaves no trace ---------- */
export function nqHand(sc, tl) {
  const rows = D.hand.map(([from, to, g, r, how, trace, read], i) => tl.at(h('div', 'nq-hr' + (trace ? '' : ' nq-rd'), [
    h('div', 'nq-hp', [h('b', 0, from), h('i', 'nq-hq', '→'), h('b', 0, to), syChip(how, trace ? 'info' : 'bad')]),
    h('div', 'nq-hw', [avatar(nm(g), hue(g), 22), h('span', 0, nm(g)), h('i', 'nq-hq', '→'), r ? [avatar(nm(r), hue(r), 22), h('span', 0, nm(r))] : [h('i', 'nq-em', '?'), h('span', 0, 'Chưa ai')]]),
    h('div', 'nq-hx', [h('span', 'nq-tc' + (trace ? '' : ' nq-rd'), [ai(trace ? 'ok' : 'x')]), h('span', 0, read)])]), 1.0 + i * .6));
  const lead = tl.at(syP('Hai lần có dấu vết nhưng dễ sót; lần cuối không ai nhận.', 'nq-ld'), 3.0);
  const s = sySlides({name: 'Điểm chuyển tay – Nhà Thơm (mẫu)', slides: ['Sơ đồ', 'Chuyển tay', 'Chờ'], active: 1, notes: 'Mỗi chỗ chuyển tay hỏi: ai giao, ai nhận, và có để lại dấu vết không.'},
    [syS('Chuyển tay · bản nháp để bàn', 'Ba lần chuyển việc giữa hai người', [h('div', 'nq-hs', rows), lead], 'nq-sx')]);
  syPick(tl, rows[0], 3.4, 4.1); syPick(tl, rows[1], 4.2, 4.9); syPick(tl, rows[2], 5.0, 0); tl.mark(rows[2], 5.8);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the hours of waiting before each step as bars: only the two tallest are coloured ---------- */
export function nqBars(sc, tl) {
  const S = D.steps, waits = S.map(x => x[4]), mx = Math.max(...waits), top = [...waits].sort((a, b) => b - a).slice(0, 2), total = waits.reduce((a, b) => a + b, 0);
  const fills = [];
  const rows = S.map(([step, , , , wait], i) => {
    const bf = h('i', 'nq-bf', null, {style: `width:${wait / mx * 100}%`});
    fills.push(bf);
    return tl.at(h('div', 'nq-br' + (wait === top[0] ? ' nq-rd' : wait === top[1] ? ' nq-wt' : ''), [h('span', 0, step), h('div', 'nq-btk', [bf]), h('b', 0, wait ? `${wait} giờ` : 'không chờ')]), 1.0 + i * .4);
  });
  fills.forEach((b, i) => tl.on(b, 1.2 + i * .4, 'nq-gr'));
  const note = tl.at(syBox(`Hai bước chờ nhiều nhất chiếm ${top[0] + top[1]} trên ${total} giờ chờ. Hỏi ở hai chỗ đó trước.`, 'warn', 'warn'), 5.5);
  const s = sySlides({name: 'Giờ chờ từng bước – Nhà Thơm (mẫu)', slides: ['Giờ chờ', 'Thẻ', 'Ba loại'], active: 0, notes: 'Giờ chờ là ước lượng từ một đơn thật, chỉ để tham khảo.'},
    [syS('Giờ chờ · một đơn thật (ví dụ giả định)', 'Đơn chờ bao lâu trước mỗi bước', [h('div', 'nq-bs', rows), note], 'nq-sx')]);
  syPick(tl, rows[5], 4.2, 4.9); syPick(tl, rows[2], 5.0, 0); tl.mark(note, 6.0);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the three kinds of bottleneck: waiting long, doing again, nobody keeping it ---------- */
export function nqKinds(sc, tl) {
  const cards = [];
  const cols = D.kinds.map(([kind, tone, list], k) => {
    const cs = list.map(([b, trial, keeper]) => {
      const c = h('div', 'nq-kd', [h('b', 0, b), trial ? syChip('Thử: ' + trial, 'ok') : syChip('Chưa có việc thử', 'warn'), keeper ? h('span', 'nq-kp', [avatar(nm(keeper), hue(keeper), 18), nm(keeper) + ' giữ']) : syChip('Chưa có người giữ', 'bad')]);
      cards.push(c); return c;
    });
    return h('div', 'nq-kcl', [tl.at(h('div', 'nq-kh nq-k' + tone, [kind, h('em', 0, String(list.length))]), .8 + k * .3), cs]);
  });
  cards.forEach((c, i) => tl.at(c, 1.6 + i * .5));
  const note = tl.at(syBox(`${D.redo.again} trên ${D.redo.orders} đơn trong tuần phải hỏi lại địa chỉ khách.`, 'warn', 'warn'), 5.4);
  const s = sySlides({name: 'Ba loại điểm nghẽn – Nhà Thơm (mẫu)', slides: ['Giờ chờ', 'Thẻ', 'Ba loại'], active: 2, notes: 'Mỗi loại cần một cách xử lý khác nhau.'},
    [syS('Điểm nghẽn · bản nháp để bàn', 'Ba loại điểm nghẽn', [h('div', 'nq-kcs', cols), note], 'nq-sx')]);
  syPick(tl, cards[1], 4.2, 4.9); syPick(tl, cards[3], 5.0, 0); tl.mark(note, 6.0);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- who keeps each step and who stands in: the step nobody keeps stands in its own column ---------- */
export function nqOwn(sc, tl) {
  const KEYS = ['H', 'M', 'L', ''];
  const chips = D.own.map(([step, , st], i) => tl.at(h('div', 'nq-oc' + (st ? '' : ' nq-rd'), [h('b', 0, step), h('small', 0, st ? 'thay: ' + nm(st) : 'chưa có người thay')]), 1.8 + i * .4));
  const cols = KEYS.map((k, c) => h('div', 'nq-pc', [tl.at(h('div', 'nq-pch' + (k ? '' : ' nq-nb'), k ? [avatar(nm(k), hue(k), 22), nm(k)] : 'Chưa có người giữ'), .8 + c * .25), D.own.map((o, i) => o[1] === k ? chips[i] : null)]));
  const mine = D.own.filter(o => o[1] === 'L');
  const lead = tl.at(syP(`Anh ${nm('L')} giữ ${WORD[mine.length]} bước, ${WORD[mine.filter(o => !o[2]).length]} bước chưa có người thay.`, 'nq-ld'), 5.3);
  const s = sySlides({name: 'Ai giữ, ai thay – Nhà Thơm (mẫu)', slides: ['Ai giữ', 'Khi vắng', 'Thẻ'], active: 0, notes: 'Mỗi bước một người giữ và một người thay; bước chưa ai nhận cần một cái tên trước.'},
    [syS('Người giữ · bản nháp để bàn', 'Mỗi bước một người giữ, một người thay', [h('div', 'nq-pcs', cols), lead], 'nq-sx')]);
  syPick(tl, chips[2], 4.3, 4.9); syPick(tl, chips[5], 5.0, 0); tl.mark(lead, 5.8);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the rule of one step: what comes in, what goes out and by when (the deadline is a reference) ---------- */
export function nqRule(sc, tl) {
  const R = D.rule, [cin, cout, cdl] = R.cols;
  const lis = cin[2].map(x => h('li', 0, x));
  const card = (c, kids) => h('div', 'nq-rc', [h('small', 0, c[0]), h('b', 0, c[1]), kids]);
  const inp = tl.at(card(cin, h('ul', 'nq-rl', lis)), 1.0);
  const mid = tl.at(h('div', 'nq-rs', [h('span', 'nq-rp', [ai('box'), R.step]), h('small', 0, [avatar(nm(R.use), hue(R.use), 18), nm(R.use) + ' giữ'])]), 1.6);
  const out = tl.at(card(cout, h('ul', 'nq-rl', cout[2].map(x => h('li', 0, x)))), 2.0);
  const dl = tl.at(h('div', 'nq-dl', [h('span', 'nq-dc', [ai('calendar')]), h('div', 0, [h('small', 0, cdl[0]), h('b', 0, cdl[1]), h('p', 0, cdl[2].join(' · '))])]), 2.8);
  const meta = tl.at(syP(`${cap(W[R.use])} giữ · ${W[R.by]} viết · ${W[R.ok]} duyệt`, 'nq-ld'), .5);
  const s = sySlides({name: 'Quy tắc một bước – Nhà Thơm (mẫu)', slides: ['Thẻ', 'Danh sách kiểm', 'Ba loại'], active: 0, notes: 'Hạn chỉ là mốc tham khảo, shop tự chỉnh theo đội.'},
    [syS('Quy tắc · bản nháp để bàn', `Bước “${R.step}” viết rõ ba điều`, [meta, h('div', 'nq-rm', [inp, mid, out]), dl], 'nq-sx')]);
  syPick(tl, lis[3], 4.0, 4.6); syPick(tl, out, 4.7, 5.3); syPick(tl, dl, 5.4, 0); tl.mark(dl, 6.0);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the rules of all six steps in one sheet: the blanks are marked ---------- */
export function nqRules(sc, tl) {
  const rows = D.rules;
  const s = gwalk({name: 'nhathom-quy-tac-tung-buoc', tabs: ['Quy tắc', 'Ghi chú'], head: ['Bước', 'Đầu vào', 'Đầu ra', 'Hạn'], rows, w: ['1.2fr', '1.2fr', '1.2fr', '1fr'], total: 9}, tl,
    [{t: 2.4, r: 2, c: 3, ref: 'D4', fx: rows[2][3]}, {t: 3.7, r: 3, c: 3, ref: 'D5', fx: ''}, {t: 4.8, r: 5, c: 1, ref: 'B7', fx: ''}]);
  rows.forEach((r, i) => r.forEach((v, c) => { if (c && v === '—') s.rows[i].children[c + 1].classList.add('nq-lo'); }));
  strip(tl, s.page, [stat(rows.filter(r => r[3] !== '—').length, ` trên ${rows.length} bước có hạn`, 'warn'), h('span', 0, 'Chưa có hạn thì chưa biết khi nào là trễ')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the card of the first small trial: what, who, the way back, the number to compare; then three ways to decide ---------- */
export function nqPilot(sc, tl) {
  const P = D.pilot, TONE = {ok: 'nq-gn', warn: 'nq-wt', bad: 'nq-rd'};
  const tb = syTbl(['Mục', 'Điều ghi trong thẻ'], P.rows, ['1fr', '3.4fr'], 'nq-kvt');
  const cs = tl.at(h('div', 'nq-cs', P.choice.map(([name, cond, tone]) => h('div', 'nq-ci ' + TONE[tone], [h('b', 0, name), h('span', 0, cond)]))), 4.6);
  const items = [tl.at(syH(P.title, 1), .3), tl.at(syP(`Một tuần · ${W[P.by]} viết · ${W[P.ok]} duyệt`, 'nq-meta'), .6), tl.at(tb, .9), tl.at(syH('Sau một tuần, chọn một trong ba', 2), 4.2), cs];
  tb.trs.forEach((r, i) => tl.at(r, 1.3 + i * .4));
  const win = gdoc({name: 'Thẻ việc thử – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/the-viec-thu'}, items);
  syPick(tl, tb.trs[2], 3.0, 3.6); syPick(tl, tb.trs[3], 3.7, 4.3); tl.go(cs, 5.2, {px: .3}); tl.mark(cs, 5.8);
  return syOut(win, sc, tl, 7);
}

/* ---------- the plan of three one-week trials: one trial at a time, each with its way back; the third has no keeper yet ---------- */
export function nqPlan(sc, tl) {
  const P = D.plan;
  const g = syGantt({head: 'Việc thử', weeks: P.map(p => 'Tuần ' + p[2]), lw: 178, rows: P.map(([trial, k, , , back, ok], i) => ({t: trial, s: k ? `${nm(k)} giữ · ${nm(ok)} duyệt` : 'Chưa chọn người giữ', bars: [[i, 1, k ? (i ? 'o' : 'g') : 'r', k ? 'Quay lại: ' + lower(back) : 'Chưa có người giữ']]}))}, tl, 1.0, .5);
  const box = tl.at(syBox('Mỗi tuần chỉ thử một thay đổi, để biết số đổi là do việc nào. Việc thứ ba chờ có người giữ.', 'warn', 'warn'), 5.2);
  const page = project(tl, 'Kế hoạch thử – Nhà Thơm (mẫu)', `Từ ${P[0][2]} đến ${P[2][3]} · ba việc thử, mỗi việc một tuần (ví dụ giả định)`, [g, box]);
  syPick(tl, g.rows[0], 3.4, 4.1); syPick(tl, g.rows[1], 4.2, 4.9); syPick(tl, g.rows[2], 5.0, 0); tl.mark(box, 5.8);
  return syOut(syWin('thu.nhathom.example/ke-hoach', page, 'Kế hoạch thử'), sc, tl, 7);
}

export const mocks = {nqSit, nqTell, nqTime, nqMap, nqHand, nqBars, nqKinds, nqOwn, nqRule, nqRules, nqPilot, nqPlan};
