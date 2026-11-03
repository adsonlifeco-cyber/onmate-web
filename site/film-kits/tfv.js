// Film kit "tfv": the screens of the marketing-funnel video (the five steps of the made-up shop "Nhà Thơm (mẫu)" from the first visit to the order: three people count "khách quan tâm" three ways, the five steps,
// the sheet of who counts what, the numbers of the funnel, three ways to read one number, where people leave, which place to fix first, the card that defines one step, what each step says, going after the people who left
// and the board of the work). Sample data from ST_SAMPLE.fu of film-universe.js and the funnel of ST_SAMPLE.gr; the windows are drawn, not real tool screens; every number is a sample ("dữ liệu mẫu" / "ví dụ giả định"),
// never a result or a forecast; messages to people who left are sent only to those who agreed; the coach is only "Người đồng hành".
// Built on the library kits sdoc, gdocs and atoms. Prefix lx-.
import {h, nf} from '../film-kit.js';
import {ai, avatar} from './atoms.js';
import {gdoc, gwalk} from './gdocs.js';
import {syWin, syOut, syPick, syChip, syH, syP, syBox, syTbl, sySlides, syS, syBoard, syNote, syFrame, syAt, syKanban, syGa, syCardW} from './sdoc.js';
import {ST_SAMPLE} from '../film-universe.js';

export const deps = ['sdoc', 'gdocs', 'atoms'];

const D = ST_SAMPLE.fu, W = ST_SAMPLE.who, F = ST_SAMPLE.gr.funnel.map(f => f[1]);
// 'M' -> 'Mai', '' -> 'Chưa chọn'
const nm = k => k ? W[k].split(' ').pop() : 'Chưa chọn';
const hue = k => ({H: 24, L: 200, M: 330})[k] ?? 0;
const cap = s => s[0].toUpperCase() + s.slice(1);
// 179, 7420 -> '2,4%'
const pc = (a, b) => (a / b * 100).toFixed(1).replace('.', ',') + '%';
// a bar of facts laid over the bottom of a sheet
const strip = (tl, page, kids, t) => { const n = tl.at(h('div', 'lx-sum', kids), t); page.appendChild(n); return n; };
const stat = (v, text, tone = '') => h('span', 'lx-st ' + tone, [h('b', 0, String(v)), text]);
// the shell of a planning tool
const project = (tl, name, q, kids) => h('div', 'at lx-pj', [h('div', 'lx-ph', [h('i', 'lx-pi'), h('b', 0, name), h('span', 'sy-sf'), h('span', 'sy-av', ['H', 'L', 'M'].map(k => avatar(nm(k), hue(k), 24)))]),
  h('div', 'lx-pb', [tl.at(h('div', 'lx-qn', q), .3), kids])]);
// the same keeper pill everywhere
const keeper = k => h('span', 'lx-kp', [avatar(nm(k), hue(k), 18), nm(k)]);

/* ---------- the situation: the group chat on Monday morning, one word and three counts ---------- */
export function lxSit(sc, tl) {
  const kids = [], bubs = [];
  D.chat.msgs.forEach(([day, k, time, text], i) => {
    const t = .7 + i * .75;
    if (day) kids.push(tl.at(h('div', 'lx-dy', day), t - .1));
    const b = tl.at(h('div', 'lx-bub' + (k === 'H' ? ' lx-me' : ''), [avatar(nm(k), hue(k), 28), h('div', 'lx-bt', [h('small', 0, [h('b', 0, nm(k)), ' · ' + time]), h('p', 0, text)])]), t);
    bubs.push(b); kids.push(b);
  });
  const lab = tl.at(h('div', 'lx-lb', `Một chữ “${D.word}”, ba con số`), 3.5);
  const tiles = D.means.map(([k, what, n], i) => tl.at(h('div', 'lx-nt', [h('small', 0, nm(k) + ' đếm'), h('strong', 0, nf(n)), h('span', 0, what)]), 3.8 + i * .3));
  const no = tl.at(h('div', 'lx-no', [ai('warn'), D.chat.none]), 5.6);
  kids.push(lab, h('div', 'lx-ntr', tiles), no);
  const head = h('div', 'lx-chh', [h('span', 'lx-gi', [ai('people')]), h('div', 0, [h('b', 0, D.chat.name), h('small', 0, '3 thành viên')]), h('span', 'sy-sf')]);
  const win = syWin('chat.example/nhom/nha-thom', h('div', 'at lx-ch', [head, h('div', 'lx-chb', kids)]), 'Nhóm chat');
  syPick(tl, tiles[1], 4.7, 5.2); syPick(tl, tiles[2], 5.3, 0); tl.mark(no, 6.0);
  return syOut(win, sc, tl, 7);
}

/* ---------- the five steps of the funnel in a row, with what the customer does in each ---------- */
export function lxFlow(sc, tl) {
  const tiles = D.steps.map(([st, ic, does], i) => tl.at(h('div', 'lx-ft', [h('span', 'lx-fn', String(i + 1)), h('span', 'lx-fc', [ai(ic)]), h('b', 0, st), h('small', 0, does)]), 1.0 + i * .5));
  const taper = tl.at(h('div', 'lx-tp', h('span', 0, 'Mỗi bước còn lại ít khách hơn bước trước')), 3.6);
  const box = tl.at(syBox('Mỗi bước là một việc khách làm được, không phải một cảm giác.', 'info', 'info'), 5.0);
  const s = sySlides({name: 'Năm bước của phễu – Nhà Thơm (mẫu)', slides: ['Các bước', 'Số khách', 'Chỗ rơi'], active: 0, notes: 'Mỗi bước là một việc khách làm trên website, đếm được bằng một sự kiện.'},
    [syS('Phễu · bản nháp để bàn', 'Khách đi qua năm bước', [h('div', 'lx-fg', tiles), taper, box], 'lx-sx')]);
  syPick(tl, tiles[2], 3.9, 4.5); syPick(tl, tiles[3], 4.6, 0); tl.mark(box, 6.0);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- one word, three meanings: what each person counts under "khách quan tâm" ---------- */
export function lxMean(sc, tl) {
  const rows = D.means.map(([k, what, n]) => [h('span', 'lx-who', [avatar(nm(k), hue(k), 20), nm(k)]), what, syChip(nf(n) + ' người', 'info')]);
  const tb = syTbl(['Người đếm', 'Đếm cái gì', 'Số tuần này'], rows, ['.8fr', '1.7fr', '1fr'], 'lx-tbl');
  const box = tl.at(syBox('Ba người, ba con số, chưa ai ghi chữ này nghĩa là gì. Cần chọn một cách đếm.', 'warn', 'warn'), 4.9), tip = tl.at(syBox('Gợi ý: gọi riêng từng loại, như “người nhắn Zalo”, “người xem hai sản phẩm”, “người hỏi giá”.', 'info', 'info'), 5.6);
  const items = [tl.at(syH(`Một chữ “${D.word}”`, 1), .3), tl.at(syP('Tuần 05/10 – 11/10 · cả nhóm ghi cách mỗi người đếm · ví dụ giả định', 'lx-meta'), .6), tl.at(tb, .9), box, tip];
  tb.trs.forEach((r, i) => tl.at(r, 1.3 + i * .5));
  const win = gdoc({name: 'Một chữ, ba nghĩa – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/mot-chu-ba-nghia'}, items);
  syPick(tl, tb.trs[0], 3.4, 3.9); syPick(tl, tb.trs[1], 4.0, 4.6); syPick(tl, tb.trs[2], 4.7, 0); tl.mark(box, 5.8);
  return syOut(win, sc, tl, 7);
}

/* ---------- the sheet of the five steps: what the customer does, what counts it, who keeps it, who approves ---------- */
export function lxSteps(sc, tl) {
  const rows = D.steps.map(([st, , does, by, k, ap]) => [st, does, by, nm(k), nm(ap)]);
  const s = gwalk({name: 'nhathom-cac-buoc', tabs: ['Các bước', 'Ghi chú'], head: ['Bước', 'Khách làm', 'Đếm bằng', 'Người giữ', 'Người duyệt'], rows, w: ['1.3fr', '1.3fr', '1.2fr', '.9fr', '.9fr'], total: 9}, tl,
    [{t: 2.4, r: 1, c: 2, ref: 'C3', fx: rows[1][2]}, {t: 3.7, r: 3, c: 3, ref: 'D5', fx: ''}, {t: 4.8, r: 3, c: 2, ref: 'C5', fx: rows[3][2]}]);
  D.steps.forEach(([, , , , k], i) => { if (!k) s.rows[i].children[4].classList.add('lx-lo'); });
  strip(tl, s.page, [stat(D.steps.filter(x => !x[4]).length, ` trên ${D.steps.length} bước chưa có người giữ`, 'warn'), stat(D.steps.length, ' bước đều có người duyệt'), h('span', 0, 'Sự kiện lấy từ Analytics')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the funnel of 28 days in an analytics window: people per step, the share kept and the people who left ---------- */
export function lxCount(sc, tl) {
  const kept = F.slice(1).map((n, i) => n / F[i]), low = kept.indexOf(Math.min(...kept)) + 1, fills = [];
  const head = tl.at(h('div', 'lx-chd', [h('span', 0, 'Bước'), h('span'), h('span', 0, 'Người'), h('span', 0, 'Giữ lại'), h('span', 0, 'Rời')]), .9);
  const rows = D.steps.map(([st, , , by], i) => {
    const bf = h('i', 'lx-bf', null, {style: `width:${F[i] / F[0] * 100}%`}); fills.push(bf);
    return tl.at(h('div', 'lx-cr' + (i === low ? ' lx-lw' : ''), [h('span', 'lx-cn', [st, h('small', 0, by)]), h('div', 'lx-ct', [bf]), h('b', 0, nf(F[i])), h('em', 0, i ? pc(F[i], F[i - 1]) : '—'), h('span', 'lx-cx', i ? '−' + nf(F[i - 1] - F[i]) : '')]), 1.3 + i * .45);
  });
  fills.forEach((b, i) => tl.on(b, 1.5 + i * .45, 'lx-gr'));
  const box = tl.at(syBox(`Từ ${D.steps[low - 1][0].toLowerCase()} sang ${D.steps[low][0].toLowerCase()} chỉ còn ${pc(F[low], F[low - 1])}: ${nf(F[low - 1] - F[low])} người rời ở đó.`, 'warn', 'warn'), 4.9);
  const g = syGa({title: 'Khám phá phễu', chips: ['28 ngày gần nhất']}, [syCardW('Năm bước, tính theo người dùng', [head, h('div', 'lx-cl', rows), box], 'lx-gc')]);
  syPick(tl, rows[1], 3.8, 4.4); syPick(tl, rows[low], 4.5, 0); tl.mark(box, 5.8);
  return syOut(g.win, sc, tl, 7);
}

/* ---------- three ways to read one number: from the start, from the step before, and the real people ---------- */
export function lxRead(sc, tl) {
  const TONE = ['info', 'warn', 'ok'];
  const cards = D.read.map(([how, big, words, note], i) => tl.at(h('div', 'lx-rd lx-r' + i, [h('small', 0, how), h('strong', 0, big), h('p', 0, words), syChip(note, TONE[i])]), 1.0 + i * .5));
  const box = tl.at(syBox('Cả ba đều đúng. Ghi cả ba và ghi rõ đang so với cái gì.', 'info', 'info'), 5.0);
  const s = sySlides({name: 'Đọc một con số – Nhà Thơm (mẫu)', slides: ['Các bước', 'Số khách', 'Chỗ rơi'], active: 1, notes: 'Cùng một phễu, đọc ba cách thì ra ba con số khác nhau.'},
    [syS('Số khách · bản nháp để bàn', 'Một con số, ba cách đọc', [h('div', 'lx-rg', cards), box], 'lx-sx')]);
  cards.slice(1).forEach((c, i) => { tl.go(c, 3.6 + i * .7, {px: .86, py: .9}); tl.on(c, 3.7 + i * .7, 'cur'); if (!i) tl.on(c, 4.2, 'off'); }); tl.mark(box, 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- where people leave: the four gaps between the five steps, in one sheet ---------- */
export function lxLeak(sc, tl) {
  const rows = D.leak.map(([a, b, n, kept, words, trial]) => [a, b, nf(n), kept, words, trial]);
  const s = gwalk({name: 'nhathom-cho-roi', tabs: ['Chỗ rơi', 'Ghi chú'], head: ['Từ bước', 'Sang bước', 'Người rời', 'Giữ lại', 'Lời khách', 'Việc thử'], rows, w: ['1.2fr', '1.3fr', '.8fr', '.7fr', '.8fr', '1fr'], total: 9}, tl,
    [{t: 2.4, r: 1, c: 2, ref: 'C3', fx: rows[1][2]}, {t: 3.7, r: 1, c: 3, ref: 'D3', fx: rows[1][3]}, {t: 4.8, r: 2, c: 5, ref: 'F4', fx: rows[2][5]}]);
  D.leak.forEach(([, , , , , trial], i) => { if (trial === 'Chưa thử') s.rows[i].children[6].classList.add('lx-lo'); });
  strip(tl, s.page, [stat(nf(D.leak[1][2]), ` người rời sau khi xem sản phẩm, giữ lại ${D.leak[1][3]}`, 'warn'), stat(D.leak.filter(l => l[5] === 'Chưa thử').length, ` trên ${D.leak.length} chỗ chưa thử gì`), h('span', 0, 'Số của 28 ngày gần nhất')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- a whiteboard of four corners: how many people leave x how hard it is to fix ---------- */
export function lxMatrix(sc, tl) {
  const POS = [[54, 40], [346, 40], [54, 200], [346, 200]], FW = 276, FH = 130, FT = {g: 'g', b: 'b', y: 'p', o: 'o'}, ORD = [1, 0, 2, 3], kids = [], notes = [];
  D.matrix.forEach(([corner, place, todo, tone], i) => {
    const [x, y] = POS[i];
    kids.push(tl.at(syFrame(corner, x, y, FW, FH, FT[tone]), .5 + i * .2));
    const n = tl.at(syNote([h('b', 'lx-nk', place), todo, h('span', 'lx-nk', nf(D.leak[ORD[i]][2]) + ' người rời')], tone, null, x + 14, y + 26, FW - 28), 1.3 + i * .5);
    notes.push(n); kids.push(n);
  });
  const leg = syAt(tl.at(h('div', 'lx-ax', 'Hàng trên: nhiều người rời · hàng dưới: ít người rời · cột trái: sửa nhanh · cột phải: sửa lâu'), 3.5), 54, 346, 568);
  const box = syAt(tl.at(syBox('Làm góc “Thử trước” một tuần rồi xem lại số ở bước hai.', 'info', 'info'), 5.0), 54, 376, 568);
  kids.push(leg, box);
  const b = syBoard({name: 'Chọn chỗ sửa trước – Nhà Thơm (mẫu)', sub: 'Buổi làm việc · 3 người đang xem'}, kids);
  syPick(tl, notes[0], 3.9, 4.6); syPick(tl, notes[1], 4.7, 0); tl.mark(box, 5.9);
  return syOut(b.win, sc, tl, 7);
}

/* ---------- the card that defines one step: when it counts, when it does not, who keeps it; one step is still unclear ---------- */
export function lxDef(sc, tl) {
  const C = D.def, rows = C.rows.map(([l, t], i) => tl.at(h('div', 'lx-df', [h('b', 0, l), h('p', 0, t)]), 1.0 + i * .55));
  const box = tl.at(syBox(C.warn, 'warn', 'warn'), 3.9);
  const items = [tl.at(syH(C.title, 1), .3), tl.at(syP(`${cap(W[C.by])} viết · ${W[C.ok]} duyệt · dữ liệu mẫu`, 'lx-meta'), .6), ...rows, box];
  const win = gdoc({name: 'Thẻ bước – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/the-buoc'}, items);
  [1, 2].forEach(i => { tl.go(rows[i], 2.9 + (i - 1) * .7, {px: .55, py: .9}); tl.on(rows[i], 3.0 + (i - 1) * .7, 'cur'); if (i === 1) tl.on(rows[i], 3.5, 'off'); }); tl.mark(box, 5.0);
  return syOut(win, sc, tl, 7);
}

/* ---------- what each step says: the question of the customer, the content, the writer and the due date ---------- */
export function lxContent(sc, tl) {
  const cards = D.content.map(([st, ask, work, k, due], i) => tl.at(h('div', 'lx-ck', [h('small', 0, st), h('p', 'lx-q', `“${ask}”`), h('b', 0, work), k ? keeper(k) : syChip('Chưa chọn người', 'bad'), due ? syChip('Hạn ' + due, 'info') : syChip('Chưa có hạn', 'warn')]), 1.0 + i * .45));
  const ask = tl.at(h('div', 'lx-ask', [h('span', 0, 'Từ sáu cuộc nói chuyện:'), D.asked.map(([t, n]) => syChip(`${t}: ${n} trên 6 khách`, 'vi'))]), 3.2);
  const box = tl.at(syBox('Bước nào chưa có người viết thì chọn người trước khi viết.', 'warn', 'warn'), 5.0);
  const s = sySlides({name: 'Nội dung từng bước – Nhà Thơm (mẫu)', slides: ['Số khách', 'Nội dung', 'Việc làm'], active: 1, notes: 'Mỗi bước trả lời đúng điều khách đang hỏi ở bước đó.'},
    [syS('Nội dung · bản nháp để bàn', 'Mỗi bước nói điều khách đang hỏi', [h('div', 'lx-cg', cards), ask, box], 'lx-sx')]);
  syPick(tl, cards[1], 3.8, 4.4); tl.go(cards[3], 4.5, {px: .9, py: .1}); tl.on(cards[3], 4.6, 'cur'); tl.mark(box, 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- going after the people who left: the work, the condition, the keeper and when to stop; blanks stand out ---------- */
export function lxNext(sc, tl) {
  const rows = D.next.map(([st, work, cond, k, stop]) => [st, work, cond, nm(k), stop || 'Chưa có']);
  const s = gwalk({name: 'nhathom-di-tiep', tabs: ['Đi tiếp', 'Ghi chú'], head: ['Rời ở bước', 'Việc làm', 'Điều kiện', 'Người giữ', 'Khi nào dừng'], rows, w: ['1.3fr', '1.2fr', '1.2fr', '.9fr', '1.1fr'], total: 9}, tl,
    [{t: 2.4, r: 1, c: 2, ref: 'C3', fx: rows[1][2]}, {t: 3.7, r: 2, c: 3, ref: 'D4', fx: ''}, {t: 4.8, r: 2, c: 4, ref: 'E4', fx: ''}]);
  D.next.forEach(([, , , k, stop], i) => { if (!k) s.rows[i].children[4].classList.add('lx-lo'); if (!stop) s.rows[i].children[5].classList.add('lx-lo'); });
  strip(tl, s.page, [stat(nf(D.leak[2][2]), ' người vào giỏ rồi chưa thanh toán'), stat(D.next.filter(x => !x[3]).length + D.next.filter(x => !x[4]).length, ' ô còn trống', 'warn'), h('span', 0, 'Nhắn một lần rồi dừng · chỉ nhắn người đã đồng ý')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the board of the work in a planning tool: waiting, doing, done; the job without a keeper waits ---------- */
export function lxPlan(sc, tl) {
  const cols = D.board.map(([t, tone, cards]) => ({t, tone, cards: cards.map(([st, work, k, when]) => ({t: st ? `${st}: ${work}` : work, who: k ? nm(k) : null, ...(/^[0-9]/.test(when) ? {due: when} : when ? {note: when} : {})}))}));
  const total = D.board.reduce((a, c) => a + c[2].length, 0), done = D.board[2][2].length;
  const kb = syKanban({cols}, tl, 1.0, .4);
  const box = tl.at(syBox('Việc “Tin xác nhận đơn” chờ chọn người giữ rồi mới bắt đầu.', 'warn', 'warn'), 4.9);
  const page = project(tl, 'Việc theo phễu – Nhà Thơm (mẫu)', `${total} việc · ${total - done} đang mở, ${done} đã xong (ví dụ giả định)`, [kb, box]);
  syPick(tl, kb.cards[0], 3.4, 4.0); syPick(tl, kb.cards[1], 4.1, 0); tl.mark(box, 5.8);
  return syOut(syWin('thu.nhathom.example/viec', page, 'Bảng việc'), sc, tl, 7);
}

export const mocks = {lxSit, lxFlow, lxMean, lxSteps, lxCount, lxRead, lxLeak, lxMatrix, lxDef, lxContent, lxNext, lxPlan};
