// Film kit "tcv": the screens of the growth-coaching video (one engagement of the made-up shop "Nhà Thơm (mẫu)": a weekly look at four numbers, a calendar of three rhythms, one shared board of jobs,
// the main numbers and the book of lessons, and the plan to hand the work back to the team): the whiteboard of the numbers nobody reads together, the four numbers of the week, the notes of the meeting,
// the calendar of October, the three rhythms, the board of jobs, the sheet that ties each job to a number, the four weeks of messages, the card of one number, the book of lessons,
// the three stages of handing back and the signs that the team runs by itself. Sample data from ST_SAMPLE.co of film-universe.js; the windows are drawn, not real tool screens; counts, weeks and notes
// are an assumed example ("ví dụ giả định"), never a result or a forecast; the coach is only "Người đồng hành". Built on the library kits sdoc, gdocs and atoms. Prefix vl-.
import {h} from '../film-kit.js';
import {ai, avatar} from './atoms.js';
import {gdoc, gwalk} from './gdocs.js';
import {syWin, syOut, syPick, syChip, syCount, syH, syP, syUl, syBox, syTbl, sySlides, syS, syBoard, syNote, syFrame, syKanban, syCal} from './sdoc.js';
import {ST_SAMPLE} from '../film-universe.js';

export const deps = ['sdoc', 'gdocs', 'atoms'];

const D = ST_SAMPLE.co, W = ST_SAMPLE.who;
// 'M' -> 'Mai', '' -> 'Chưa có'
const nm = k => k ? W[k].split(' ').pop() : 'Chưa có';
const hue = k => ({H: 24, L: 200, M: 330})[k] ?? 0;
// a bar of facts laid over the bottom of a sheet
const strip = (tl, page, kids, t) => { const n = tl.at(h('div', 'vl-sum', kids), t); page.appendChild(n); return n; };
const stat = (v, text, tone = '') => h('span', 'vl-st ' + tone, [h('b', 0, String(v)), text]);
// the shell of a planning tool
const project = (tl, name, q, kids) => h('div', 'at vl-pj', [h('div', 'vl-ph', [h('i', 'vl-pi'), h('b', 0, name), h('span', 'sy-sf'), h('span', 'sy-av', ['H', 'L', 'M'].map(k => avatar(nm(k), hue(k), 24)))]),
  h('div', 'vl-pb', [tl.at(h('div', 'vl-qn', q), .3), kids])]);
// the shell of a report tool
const report = (url, name, kids) => syWin(url, h('div', 'at vl-lk', [h('div', 'vl-lh', [h('i', 'vl-lz', [h('b'), h('b'), h('b')]), h('b', 0, name), h('span', 'sy-sf'), h('span', 'vl-lb', [ai('eye'), 'Xem']), h('span', 'vl-lb vl-pri', 'Chia sẻ')]), h('div', 'vl-lp', kids)]), 'Looker Studio');
const lower = s => s[0].toLowerCase() + s.slice(1);

/* ---------- the situation: the numbers exist, each person looks at one, and three questions stay open ---------- */
export function vlSit(sc, tl) {
  const FR = [[56, 46, 188, 330], [258, 46, 188, 330], [460, 46, 188, 330]], kids = [], notes = [];
  D.head.forEach(([label, tone, ns], i) => {
    const [x, y, w, hh] = FR[i];
    kids.push(tl.at(syFrame(label, x, y, w, hh, tone), .3 + i * .2));
    ns.forEach(([text, who, col], j) => { const n = tl.at(syNote(text, col, nm(who), x + 12, y + 36 + j * 96, 164), 1.2 + notes.length * .35); notes.push(n); kids.push(n); });
  });
  const b = syBoard({name: 'Số của shop, ai xem khi nào – Nhà Thơm (mẫu)'}, kids);
  syPick(tl, notes[0], 4.4, 5.0); syPick(tl, notes[3], 5.1, 5.7); syPick(tl, notes[6], 5.8, 0);
  return syOut(b.win, sc, tl, 7);
}

/* ---------- the four numbers of the week, each next to the week before ---------- */
export function vlKpi(sc, tl) {
  const K = D.kpi;
  const tiles = K.rows.map(([name, now, prev, read, tone], i) => {
    const v = h('b', 'vl-kn', '0');
    const n = tl.at(h('div', 'vl-kt' + (tone === 'warn' ? ' vl-wn' : ''), [h('div', 'vl-kl', [h('small', 0, name), h('span', 'vl-kp', 'Tuần trước ' + prev), syChip(read, tone)]), h('div', 'vl-kr', [v, h('div', 'vl-mb', [h('i', 'vl-mp', null, {style: `width:${Math.round(prev / Math.max(now, prev) * 100)}%`}), h('i', 'vl-mn', null, {style: `width:${Math.round(now / Math.max(now, prev) * 100)}%`})])])]), 1.0 + i * .5);
    syCount(tl, v, now, 1.3 + i * .5);
    return n;
  });
  const range = tl.at(h('div', 'vl-rg', [ai('calendar'), h('span', 0, `Tuần ${K.week} · so với tuần trước (ví dụ giả định)`)]), .4);
  const box = tl.at(syBox(`Một số lạ: ${lower(K.odd)}. Chưa biết vì sao, ghi thành câu hỏi thay vì đoán.`, 'warn', 'warn'), 4.6);
  const win = report('lookerstudio.google.com/reporting/nha-thom-so-tuan', 'Số tuần này – Nhà Thơm (mẫu)', [range, h('div', 'vl-kg', tiles), box]);
  syPick(tl, tiles[0], 3.3, 4.0); syPick(tl, tiles[3], 4.1, 0); tl.go(box, 5.0, {px: .3}); tl.mark(box, 5.4);
  return syOut(win, sc, tl, 7);
}

/* ---------- the notes of the weekly meeting: one line per number, one odd thing, one question with an owner ---------- */
export function vlNotes(sc, tl) {
  const N = D.notes;
  const ul = tl.at(syUl(N.main, 'vl-ul'), 1.5);
  const box = tl.at(syBox(N.odd + ' Chưa ghi nguyên nhân khi chưa có bằng chứng.', 'warn', 'warn'), 2.8);
  const ask = tl.at(h('div', 'vl-ak', [avatar(nm(N.who), hue(N.who), 22), h('span', 0, [h('b', 0, nm(N.who) + ': '), N.ask])]), 4.4);
  const items = [tl.at(syH(N.title, 1), .3), tl.at(syP(`Bản nháp · ${W[N.by]} ghi · ${W[N.ok]} duyệt`, 'vl-meta'), .6), tl.at(syH('Các số chính', 2), 1.0), ul, tl.at(syH('Một điều lạ', 2), 2.4), box, tl.at(syH('Việc hỏi thêm', 2), 4.0), ask];
  const win = gdoc({name: 'Ghi chú buổi xem số – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/ghi-chu-xem-so'}, items);
  tl.go(ul, 2.4, {px: .3}); tl.go(box, 3.7, {px: .3}); tl.mark(box, 3.9); tl.go(ask, 5.3, {px: .3}); tl.mark(ask, 5.5);
  return syOut(win, sc, tl, 7);
}

/* ---------- the calendar of October: the numbers on Thursday, the minutes on Friday, the review at the end of the month ---------- */
export function vlCal(sc, tl) {
  const cal = syCal(D.cal, tl, 1.0, .33);
  const lg = tl.at(h('div', 'vl-lg', [syChip('Xem số · thứ Năm', 'warn'), syChip('Gửi biên bản · thứ Sáu', 'ok'), syChip('Rà soát tháng', 'vi')]), 4.6);
  const page = h('div', 'at vl-cw', [cal, lg]);
  syPick(tl, cal.evs[4], 3.7, 4.4); syPick(tl, cal.evs[5], 4.5, 5.2); syPick(tl, cal.evs[9], 5.3, 0); tl.mark(cal.evs[9], 5.8);
  return syOut(syWin('lich.example/nha-thom-nhip', page, 'Lịch'), sc, tl, 7);
}

/* ---------- the three rhythms: week, month, quarter, each with its own length and its own question ---------- */
export function vlRhythm(sc, tl) {
  const cards = D.rhythm.map(([ic, name, len, ask, dec], i) => tl.at(h('div', 'vl-rc', [h('span', 'vl-ri', [ai(ic)]), h('b', 0, name), syChip(len, 'info'), h('small', 0, 'Hỏi'), h('p', 0, ask), h('small', 0, 'Quyết định'), h('p', 0, dec)]), 1.2 + i * .5));
  const lead = tl.at(syP('Buổi tuần ngắn nhất: chỉ nói về số lạ và việc đang kẹt.', 'vl-ld'), 5.0);
  const s = sySlides({name: 'Ba nhịp đồng hành – Nhà Thơm (mẫu)', slides: ['Ba nhịp', 'Lịch', 'Biên bản'], active: 0, notes: 'Thời lượng chỉ để tham khảo, shop tự chỉnh theo đội.'},
    [syS('Nhịp họp · bản nháp để bàn', 'Mỗi nhịp hỏi một câu khác nhau', [h('div', 'vl-rcs', cards), lead], 'vl-sx')]);
  syPick(tl, cards[0], 3.4, 4.2); syPick(tl, cards[1], 4.3, 5.0); syPick(tl, cards[2], 5.1, 0); tl.mark(lead, 5.8);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the shared board of jobs: a keeper and a date on every card, one card late, one without a keeper ---------- */
export function vlBoard(sc, tl) {
  const col = {Chờ: 'v', 'Đang làm': 'o', Xong: 'g'};
  const kb = syKanban({cols: D.board.map(([t, tone, js]) => ({t, tone, cards: js.map(([job, k, due, note]) => ({t: job, who: k ? nm(k) : '', due, note, tags: [['', t !== 'Xong' && (!k || due && due < '10/10') ? 'r' : col[t]]]}))}))}, tl, 1.0, .3);
  kb.cards[2].appendChild(h('em', 'vl-fl', 'Cần gán người giữ'));
  kb.cards[3].appendChild(h('em', 'vl-fl', 'Quá hạn hai ngày'));
  const box = tl.at(syBox('Việc không có tên người giữ dễ nằm ở cột Chờ mãi. Hỏi vì sao kẹt, đừng chỉ nhắc hạn.', 'warn', 'warn'), 5.4);
  const page = project(tl, 'Bảng việc dùng chung – Nhà Thơm (mẫu)', 'Tháng 10 · hôm nay là 11/10 (ví dụ giả định)', [h('div', 'vl-kb', [kb]), box]);
  syPick(tl, kb.cards[3], 3.4, 4.2); syPick(tl, kb.cards[2], 4.3, 5.0); tl.mark(box, 5.8);
  return syOut(syWin('viec.nhathom.example/bang/tang-truong', page, 'Bảng việc'), sc, tl, 7);
}

/* ---------- the sheet that ties each unfinished job to the number it aims at ---------- */
export function vlTie(sc, tl) {
  const rows = D.tie.map(([job, k, due, num]) => [job, nm(k), due, num]);
  const s = gwalk({name: 'nhathom-viec-gan-voi-so', tabs: ['Việc tháng 10', 'Ghi chú'], head: ['Việc', 'Người giữ', 'Hạn', 'Số liên quan'], rows, w: ['2fr', '1fr', '.8fr', '1.8fr'], total: 9}, tl,
    [{t: 2.4, r: 0, c: 2, ref: 'C2', fx: rows[0][2]}, {t: 3.7, r: 2, c: 3, ref: 'D4', fx: rows[2][3]}, {t: 4.8, r: 5, c: 1, ref: 'B7', fx: ''}]);
  D.tie.forEach(([, k, due], i) => { if (!k) s.rows[i].children[2].classList.add('vl-lo'); if (due < '10/10') s.rows[i].children[3].classList.add('vl-lo'); });
  strip(tl, s.page, [stat(D.tie.filter(t => !t[1]).length, ' việc chưa có người giữ', 'warn'), h('span', 0, 'Việc không gắn với số nào thì để sau')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the main number over four weeks: up, down, up (an assumed example) ---------- */
export function vlBars(sc, tl) {
  const max = Math.max(...D.weeks.map(w => w[1]));
  const cols = D.weeks.map(([wk, v], i) => tl.at(h('div', 'vl-bc', [h('b', 0, String(v)), h('i', 'vl-bb' + (i === D.weeks.length - 1 ? ' vl-hi' : ''), null, {style: `height:${Math.round(v / max * 130)}px`}), h('small', 0, wk)]), 1.3 + i * .5));
  const chart = h('div', 'vl-chart', [h('div', 'vl-ct', [h('b', 0, 'Khách nhắn Zalo theo tuần'), h('span', 'sy-sf'), syChip('Ví dụ giả định', 'info')]), h('div', 'vl-cb', cols)]);
  const box = tl.at(syBox('Lên, xuống, rồi lên: bốn tuần chưa đủ để gọi là xu hướng. Cần thêm tuần trước khi kết luận.', 'info', 'info'), 5.0);
  const win = report('lookerstudio.google.com/reporting/khach-nhan-zalo', 'Khách nhắn Zalo theo tuần – Nhà Thơm (mẫu)', [tl.at(h('div', 'vl-rg', [ai('calendar'), h('span', 0, 'Bốn tuần gần nhất, tuần này là ' + D.kpi.week)]), .4), chart, box]);
  syPick(tl, cols[1], 3.5, 4.2); syPick(tl, cols[3], 4.3, 0); tl.mark(box, 5.6);
  return syOut(win, sc, tl, 7);
}

/* ---------- the card of one number: how it is counted, where it comes from, who writes and who approves ---------- */
export function vlCard(sc, tl) {
  const C = D.card;
  const tb = syTbl(['Mục', 'Điều ghi trong thẻ'], C.rows, ['1fr', '3.4fr'], 'vl-kvt');
  const box = tl.at(syBox(C.skip, 'info', 'info'), 5.9);
  const items = [tl.at(syH(C.title, 1), .3), tl.at(syP(`Mỗi chỉ số một thẻ · ${W[C.by]} viết · ${W[C.ok]} duyệt`, 'vl-meta'), .6), tl.at(tb, .9), box];
  tb.trs.forEach((r, i) => tl.at(r, 1.3 + i * .5));
  const win = gdoc({name: 'Thẻ chỉ số – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/the-chi-so'}, items);
  syPick(tl, tb.trs[0], 3.5, 4.2); syPick(tl, tb.trs[1], 4.3, 5.0); syPick(tl, tb.trs[2], 5.1, 5.7); tl.mark(box, 6.3);
  return syOut(win, sc, tl, 7);
}

/* ---------- the book of lessons: what was tried, what was seen, what to do next time, and whether it was used again ---------- */
export function vlLesson(sc, tl) {
  const rows = D.lesson.map(r => r.slice(0, 4));
  const s = gwalk({name: 'nhathom-so-bai-hoc', tabs: ['Sổ bài học', 'Ghi chú'], head: ['Kỳ', 'Đã thử', 'Thấy gì', 'Lần sau'], rows, w: ['.7fr', '2fr', '1.5fr', '1.5fr'], total: 9}, tl,
    [{t: 2.4, r: 1, c: 2, ref: 'C3', fx: rows[1][2]}, {t: 3.7, r: 2, c: 2, ref: 'C4', fx: rows[2][2]}, {t: 4.8, r: 3, c: 3, ref: 'D5', fx: rows[3][3]}]);
  D.lesson.forEach(([, , , , used], i) => { if (!used) s.rows[i].children[4].classList.add('vl-lo'); });
  strip(tl, s.page, [stat(D.lesson.filter(r => !r[4]).length, ' kỳ chờ dùng lại', 'warn'), h('span', 0, 'Điều không như mong đợi cũng ghi vào sổ')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the three stages of handing back: who leads the meeting ---------- */
export function vlStages(sc, tl) {
  const cards = D.stages.map(([st, who, text, share], i) => tl.at(h('div', 'vl-sg vl-g' + i, [h('small', 0, st), h('b', 0, who), h('p', 0, text), h('div', 'vl-sh', [h('i', 'vl-sb', null, {style: `width:${share * 10}%`})]),
    h('em', 'vl-sl', share === 0 ? 'Đội dẫn: chưa' : share === 10 ? 'Đội dẫn: cả buổi' : 'Đội dẫn: một nửa buổi')]), 1.2 + i * .5));
  const lead = tl.at(syP('Mỗi giai đoạn có điều kiện riêng để chuyển sang giai đoạn sau.', 'vl-ld'), 5.0);
  const s = sySlides({name: 'Ba giai đoạn giao lại – Nhà Thơm (mẫu)', slides: ['Ba giai đoạn', 'Điều kiện', 'Dấu hiệu'], active: 0, notes: 'Mốc tháng chỉ là tham khảo, shop tự chỉnh theo đội.'},
    [syS('Giao lại · bản nháp để bàn', 'Từ đồng hành đến đội tự chạy', [h('div', 'vl-sgs', cards), lead], 'vl-sx')]);
  syPick(tl, cards[0], 3.4, 4.2); syPick(tl, cards[1], 4.3, 5.0); syPick(tl, cards[2], 5.1, 0); tl.mark(lead, 5.8);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the signs that the team runs by itself: two of five are there ---------- */
export function vlSigns(sc, tl) {
  const rows = D.signs.map(([text, on], i) => tl.at(h('div', 'vl-ck' + (on ? ' vl-yes' : ''), [h('i', 'vl-cx', on ? [ai('ok')] : null), h('span', 0, text)]), 1.2 + i * .4));
  const box = tl.at(syBox(`${D.signs.filter(s => s[1]).length} trong ${D.signs.length} dấu hiệu đã có. Chưa có người dự phòng cho mỗi phần thì chưa nên giao hết.`, 'warn', 'warn'), 4.4);
  const items = [tl.at(syH('Dấu hiệu đội tự chạy được', 1), .3), tl.at(syP(`Năm dấu hiệu · ${W.M} viết · ${W.H} duyệt · ví dụ giả định`, 'vl-meta'), .6), h('div', 'vl-cks', rows), box];
  const win = gdoc({name: 'Dấu hiệu đội tự chạy – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/dau-hieu-tu-chay'}, items);
  syPick(tl, rows[0], 3.2, 3.8); syPick(tl, rows[2], 3.9, 4.6); syPick(tl, rows[4], 4.7, 0); tl.go(box, 5.5, {px: .3}); tl.mark(box, 5.8);
  return syOut(win, sc, tl, 7);
}

export const mocks = {vlSit, vlKpi, vlNotes, vlCal, vlRhythm, vlBoard, vlTie, vlBars, vlCard, vlLesson, vlStages, vlSigns};
