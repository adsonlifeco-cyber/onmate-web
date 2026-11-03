// Film kit "tbv": the screens of the brand-strategy video (one engagement of the made-up shop "Nhà Thơm (mẫu)", from three ways of writing the name to the rules of use and the reminder about the trademark):
// the comparison of how the shop speaks in three places, the audit of the touchpoints, the whiteboard of what people say, the radar of how well the touchpoints match what the shop wants to say, the map of
// the others, the positioning sentence and its three questions, the proof behind it, the brand house, the values as behaviour, the voice, the rules of use and the list of what to check about the trademark.
// Sample data from ST_SAMPLE.br of film-universe.js; the windows are drawn, not real Google screens; the map of the others is made up ("Nhóm A/B/C (mẫu)"), the trademark screen is a reminder only and
// never legal advice. Built on the library kits sdoc, gdocs and atoms. Prefix kd-.
import {h} from '../film-kit.js';
import {ai} from './atoms.js';
import {gdoc, gwalk} from './gdocs.js';
import {syOut, syPick, syChip, syH, syP, syBox, syTbl, sySlides, syS, syBoard, syNote, syFrame, syAt, syMx, syRadar} from './sdoc.js';
import {ST_SAMPLE} from '../film-universe.js';

export const deps = ['sdoc', 'gdocs', 'atoms'];

const B = ST_SAMPLE.br, W = ST_SAMPLE.who;
// 'M' -> 'Mai'
const nm = k => W[k].split(' ').pop();
// a bar of facts laid over the bottom of a sheet
const strip = (tl, page, kids, t) => { const n = tl.at(h('div', 'kd-sum', kids), t); page.appendChild(n); return n; };
const stat = (v, text, tone = '') => h('span', 'kd-st ' + tone, [h('b', 0, String(v)), text]);
const meta = text => h('p', 'kd-meta', text);

/* ---------- the situation: the same shop speaks three ways in three places ---------- */
export function kdSit(sc, tl) {
  const cards = B.sit.map(([place, name, line, how, tone], i) => tl.at(h('div', 'kd-cd', [h('small', 0, place), h('b', 'kd-nm', name), h('p', 0, '“' + line + '”'), syChip(how, tone)]), 1.0 + i * .5));
  const box = tl.at(syBox('Ba nơi, ba cách viết tên, ba giọng: khó nhận ra đây là cùng một shop.', 'warn', 'warn'), 4.7);
  const items = [tl.at(syH('So sánh cách nói', 1), .3), tl.at(meta(`Bản nháp · ${W.M} chụp lại · ${W.H} đọc`), .6), h('div', 'kd-cs', cards), box];
  const win = gdoc({name: 'So sánh cách nói – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/so-sanh-cach-noi'}, items);
  syPick(tl, cards[0], 2.8, 3.5); syPick(tl, cards[1], 3.6, 4.3); syPick(tl, cards[2], 4.4, 0); tl.mark(box, 6.2);
  return syOut(win, sc, tl, 7);
}

/* ---------- the audit of the touchpoints: how the name is written and how the shop calls itself ---------- */
export function kdAudit(sc, tl) {
  const rows = B.touch.map(([place, name, who, verdict]) => [place, name, who, verdict]);
  const s = gwalk({name: 'nhathom-ra-soat-diem-cham', tabs: ['Điểm chạm', 'Ghi chú'], head: ['Điểm chạm', 'Tên viết là', 'Shop xưng', 'Kết quả'], rows, w: ['1fr', '1.6fr', '1fr', '.9fr'], total: 11}, tl,
    [{t: 2.4, r: 0, c: 1, ref: 'B2', fx: rows[0][1]}, {t: 3.6, r: 2, c: 1, ref: 'B4', fx: rows[2][1]}, {t: 4.7, r: 4, c: 3, ref: 'D6', fx: rows[4][3]}]);
  B.touch.forEach(([place, name, who, verdict], i) => {
    const r = s.rows[i];
    if (name !== 'Nhà Thơm') r.children[2].classList.add('kd-lo');
    if (who !== 'em') r.children[3].classList.add('kd-lo');
    r.children[4].classList.add(verdict === 'Khớp' ? 'kd-ok' : 'kd-lo');
  });
  const bad = B.touch.filter(t => t[3] !== 'Khớp').length;
  strip(tl, s.page, [stat(bad, ' điểm chạm còn lệch', 'warn'), stat(B.touch.length - bad, ' điểm khớp', 'ok'), h('span', 0, 'Tên “Nhà Thơm” và xưng “em” là mốc so sánh')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the whiteboard: what customers, the people in the shop and the owner say ---------- */
export function kdSaid(sc, tl) {
  const FR = [[56, 46, 188, 236], [258, 46, 188, 236], [460, 46, 188, 236]], kids = [], notes = [], frames = [];
  B.said.forEach(([label, tone, ns], i) => {
    const [x, y, w, hh] = FR[i];
    const fr = tl.at(syFrame(label, x, y, w, hh, tone), .3 + i * .2); frames.push(fr); kids.push(fr);
    ns.forEach(([text, who, col], j) => { const n = tl.at(syNote(text, col, nm(who), x + 12, y + 36 + j * 92, 164), 1.2 + notes.length * .4); notes.push(n); kids.push(n); });
  });
  const bar = tl.at(syAt(h('div', 'kd-bar', [ai('info'), h('span', 0, 'Khách và chủ shop nói gần nhau: hương nhẹ. Người trong shop thì mỗi người giới thiệu một kiểu.')]), 56, 322, 592), 5.4);
  kids.push(bar);
  const b = syBoard({name: 'Mọi người đang nói gì về Nhà Thơm (mẫu)'}, kids);
  syPick(tl, notes[1], 3.7, 4.4); syPick(tl, notes[2], 4.5, 5.2); syPick(tl, notes[4], 5.3, 0); tl.mark(bar, 6.3);
  return syOut(b.win, sc, tl, 7);
}

/* ---------- the radar: how well each touchpoint matches what the shop wants to say (an example) ---------- */
export function kdGap(sc, tl) {
  const G = B.gap, low = Math.min(...G.rows.map(r => r[1]));
  const radar = syRadar({axes: G.rows.map(([t, v]) => ({t, v})), max: 5, ref: G.rows.map(() => G.target), size: 236}, tl, 1.2);
  const lg = tl.at(h('div', 'kd-lg', [h('span', 0, [h('i'), 'Hiện tại']), h('span', 0, [h('i', 'kd-l2'), `Mốc thử ${G.target} / 5`])]), 1.0);
  const rows = G.rows.map(([t, v, what], i) => tl.at(h('div', 'kd-lr', [h('b', 0, t), h('span', 'kd-pp' + (v === low ? ' kd-lw' : ''), Array.from({length: 5}, (_, k) => { const p = h('i'); if (k < v) tl.on(p, 1.7 + i * .3 + k * .08, 'kd-f'); return p; })), h('small', 0, what)]), 1.6 + i * .3));
  const lead = tl.at(syP('Hai mảng thấp nhất là Tên gọi và Lời hứa: làm trước. Mốc thử, chưa phải dự báo.', 'kd-ld'), 4.9);
  const s = sySlides({name: 'Độ khớp thương hiệu', slides: ['Hiện trạng', 'Độ khớp', 'Định vị'], active: 1, notes: 'Mỗi điểm chạm chấm từ 1 đến 5; hai người chấm riêng rồi so lại.'},
    [syS('Độ khớp · ví dụ giả định', 'Mỗi mảng khớp tới đâu với điều shop muốn nói', [h('div', 'kd-gx', [h('div', 'kd-gl', [radar, lg]), h('div', 'kd-gr', [rows, lead])])], 'kd-sx')]);
  syPick(tl, rows[0], 3.6, 4.3); syPick(tl, rows[2], 4.4, 5.1); tl.mark(lead, 5.8);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the map of the others: two axes, four places (the others are made up) ---------- */
export function kdMap(sc, tl) {
  const M = B.map;
  const mx = syMx({xl: M.xl, yl: M.yl, q: M.q, pts: M.pts.map(([n, t, x, y, tone]) => ({n, t, x, y, tone}))}, tl, 1.3, .4);
  const lead = tl.at(syP('Góc trên bên trái đang chỉ có Nhà Thơm (mẫu). Nhóm A, B, C là ví dụ giả định.', 'kd-ld'), 4.9);
  const s = sySlides({name: 'Bản đồ định vị', slides: ['Độ khớp', 'Bản đồ', 'Câu định vị'], active: 1, notes: 'Hai trục do shop chọn; bản đồ để bàn, không phải thị phần.'},
    [syS('Định vị · ví dụ giả định', 'Nhà Thơm đứng ở đâu so với các nhóm khác', [h('div', 'kd-mw', [mx]), lead], 'kd-sx')]);
  syPick(tl, mx.pts[0], 3.5, 4.2); syPick(tl, mx.pts[1], 4.3, 5.0); syPick(tl, mx.pts[2], 5.1, 0); tl.mark(mx.querySelector('.sy-q0'), 5.7);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the positioning sentence in three pieces, and three questions to test it ---------- */
export function kdStmt(sc, tl) {
  const S = B.stmt;
  const piece = (cls, text, lab) => h('span', 'kd-pc ' + cls, [text, h('small', 0, lab)]);
  const p1 = piece('kd-p1', S.who, 'Cho ai'), p2 = piece('kd-p2', S.what, 'Là gì'), p3 = piece('kd-p3', S.diff, 'Khác ở đâu');
  const sn = tl.at(h('p', 'kd-sn', ['Cho ', p1, ', Nhà Thơm là ', p2, ', khác ở chỗ ', p3, '.']), .9);
  tl.on(p1, 1.6, 'kd-lit'); tl.on(p2, 2.2, 'kd-lit'); tl.on(p3, 2.8, 'kd-lit');
  const tb = syTbl(['Câu hỏi thử', 'Kết quả', 'Ghi chú'], S.test.map(([q, ok, note]) => [h('b', 0, q), syChip(ok ? 'Đã có' : 'Cần bổ sung', ok ? 'ok' : 'warn'), note]), ['1fr', '1fr', '1.6fr']);
  tb.trs.forEach((r, i) => tl.at(r, 3.5 + i * .3));
  const box = tl.at(syBox('Còn một câu hỏi chưa trả lời được: bổ sung bằng chứng rồi hãy dùng câu này.', 'warn', 'warn'), 5.9);
  const items = [tl.at(syH('Câu định vị', 1), .3), tl.at(meta(`Bản nháp · ${W.H} viết · ${W.L} đọc lại`), .6), sn, tl.at(tb, 3.3), box];
  const win = gdoc({name: 'Câu định vị – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/cau-dinh-vi'}, items);
  syPick(tl, tb.trs[0], 4.4, 4.9); syPick(tl, tb.trs[1], 5.0, 5.5); syPick(tl, tb.trs[2], 5.6, 0); tl.mark(box, 6.3);
  return syOut(win, sc, tl, 7);
}

/* ---------- the proof behind the sentence: what is told to the customer, and whether it can be shown ---------- */
export function kdProof(sc, tl) {
  const rows = B.proof.map(([t, pf, where, have]) => [t, pf, where, have ? 'Có' : 'Chưa có']);
  const s = gwalk({name: 'nhathom-bang-chung-dinh-vi', tabs: ['Bằng chứng', 'Ghi chú'], head: ['Điều nói với khách', 'Bằng chứng', 'Nằm ở', 'Có chưa'], rows, w: ['1.1fr', '2.7fr', '1.1fr', '.8fr'], total: 10}, tl,
    [{t: 2.4, r: 0, c: 1, ref: 'B2', fx: rows[0][1]}, {t: 3.6, r: 2, c: 1, ref: 'B4', fx: rows[2][1]}, {t: 4.7, r: 2, c: 3, ref: 'D4', fx: rows[2][3]}]);
  B.proof.forEach(([t, pf, where, have], i) => { const r = s.rows[i]; r.children[4].classList.add(have ? 'kd-ok' : 'kd-lo'); if (!have) r.children[2].classList.add('kd-lo'); });
  const n = B.proof.filter(p => p[3]).length;
  strip(tl, s.page, [stat(n, ' có bằng chứng', 'ok'), stat(B.proof.length - n, ' cần bổ sung', 'warn'), h('span', 0, 'Bằng chứng nằm ở bao bì, phiếu giao hàng, tin nhắn')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the brand house: the promise on the roof, the values as pillars, the proof as the base ---------- */
export function kdHouse(sc, tl) {
  const H = B.house;
  const roof = tl.at(h('div', 'kd-rf', [h('small', 0, 'LỜI HỨA'), h('b', 0, H.roof)]), 1.0);
  const pls = H.pillars.map(([t, s], i) => tl.at(h('div', 'kd-pl', [h('small', 0, 'GIÁ TRỊ'), h('b', 0, t), h('span', 0, s)]), 1.8 + i * .4));
  const base = H.base.map((t, i) => { const have = B.proof[i][3]; return tl.at(h('div', 'kd-bp' + (have ? '' : ' kd-no'), [h('b', 0, t), h('em', 0, have ? 'Đã có' : 'Chưa có ví dụ')]), 3.2 + i * .35); });
  const s = sySlides({name: 'Ngôi nhà thương hiệu', slides: ['Câu định vị', 'Ngôi nhà', 'Giá trị'], active: 1, notes: 'Lời hứa ở mái, giá trị ở cột, bằng chứng ở nền; thiếu nền thì mái dễ đổ.'},
    [syS('Thương hiệu · bản nháp để bàn', 'Ngôi nhà thương hiệu của Nhà Thơm (mẫu)', [h('div', 'kd-hs', [roof, h('div', 'kd-pls', pls), h('div', 'kd-bw', [h('small', 0, 'BẰNG CHỨNG · NỀN MÓNG'), h('div', 'kd-bs', base)])])], 'kd-sx')]);
  syPick(tl, pls[0], 4.4, 5.0); syPick(tl, pls[2], 5.1, 5.7); syPick(tl, base[2], 5.8, 0); tl.mark(base[2], 6.4);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the values as behaviour: do this, do not do that, and whether there is a sample situation ---------- */
export function kdVal(sc, tl) {
  const rows = B.vals.map(([v, yes, no, has]) => [h('b', 0, v), yes, no, has ? syChip('Có ví dụ', 'ok') : syChip('Chưa có', 'warn')]);
  const tb = syTbl(['Giá trị', 'Nên làm khi', 'Không làm', 'Tình huống mẫu'], rows, ['.75fr', '1.5fr', '1.5fr', '.95fr'], 'kd-kv');
  tb.trs.forEach((r, i) => tl.at(r, 1.4 + i * .45));
  const box = tl.at(syBox('Giá trị thứ ba chưa có tình huống mẫu: viết thêm một ví dụ rồi mới đưa vào hướng dẫn.', 'warn', 'warn'), 5.8);
  const items = [tl.at(syH('Giá trị thành hành vi', 1), .3), tl.at(meta(`Bản nháp · ${W.H} viết · ${W.M} đọc lại`), .6), tl.at(tb, 1.1), box];
  const win = gdoc({name: 'Giá trị thành hành vi – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/gia-tri-hanh-vi'}, items);
  syPick(tl, tb.trs[0], 3.4, 4.2); syPick(tl, tb.trs[1], 4.3, 5.1); syPick(tl, tb.trs[2], 5.2, 0); tl.mark(box, 6.3);
  return syOut(win, sc, tl, 7);
}

/* ---------- the voice: three traits and one message written again ---------- */
export function kdTone(sc, tl) {
  const T = B.tone;
  const tb = syTbl(['Nét giọng', 'Nên nói', 'Không nên nói'], T.traits.map(([t, yes, no]) => [h('b', 0, t), yes, no]), ['.5fr', '1.5fr', '1.5fr'], 'kd-kv');
  tb.trs.forEach((r, i) => tl.at(r, 1.4 + i * .4));
  const b1 = tl.at(h('div', 'kd-bb kd-bad', [h('small', 0, 'TRƯỚC'), h('p', 0, T.before)]), 3.6);
  const chips = T.changes.map((c, i) => tl.at(syChip(c, 'ok'), 5.0 + i * .4));
  const b2 = tl.at(h('div', 'kd-bb kd-good', [h('small', 0, 'SAU'), h('p', 0, T.after), h('div', 'kd-chs', chips)]), 4.3);
  const items = [tl.at(syH('Giọng nói của shop', 1), .3), tl.at(meta(`Bản nháp · ${W.H} viết · ${W.L} đọc lại`), .6), tl.at(tb, 1.1), h('div', 'kd-ba', [b1, b2])];
  const win = gdoc({name: 'Giọng nói – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/giong-noi'}, items);
  syPick(tl, tb.trs[0], 3.0, 3.6); syPick(tl, tb.trs[1], 3.7, 4.3); syPick(tl, b2, 5.6, 0); tl.mark(b2, 6.3);
  return syOut(win, sc, tl, 7);
}

/* ---------- the rules of use: name, address, photos, colours ---------- */
export function kdRules(sc, tl) {
  const R = B.rules;
  const cards = R.rows.map(([t, rule, ex], i) => tl.at(h('div', 'sy-cd kd-rc', [h('b', 0, t), h('p', 0, rule), h('em', 0, 'Ví dụ: ' + ex)]), 1.0 + i * .4));
  const sws = R.palette.map(([c, n], i) => tl.at(h('div', 'kd-sw', [h('i', 0, null, {style: `background:${c}`}), h('div', 0, [h('b', 0, n), h('small', 0, c)])]), 3.0 + i * .25));
  const cap = tl.at(h('small', 'kd-sl', 'Bốn màu của shop (mẫu)'), 2.8);
  const s = sySlides({name: 'Nguyên tắc dùng chung', slides: ['Giọng nói', 'Nguyên tắc', 'Hướng dẫn'], active: 1, notes: 'Logo và bộ nhận diện hình ảnh là dịch vụ thiết kế riêng, không nằm trong video này.'},
    [syS('Nguyên tắc · bản nháp để bàn', 'Bốn việc ai viết, ai chụp cũng làm giống nhau', [h('div', 'kd-rg', cards), cap, h('div', 'kd-sws', sws)], 'kd-sx')]);
  syPick(tl, cards[0], 3.9, 4.6); syPick(tl, cards[1], 4.7, 5.4); syPick(tl, sws[1], 5.5, 0); tl.mark(sws[1], 6.2);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the reminder about the trademark: what to check and where to look (no legal advice) ---------- */
export function kdLegal(sc, tl) {
  const L = B.legal;
  const tb = syTbl(['Cần kiểm tra', 'Dùng ở', 'Tình trạng'], L.rows.map(([t, where, st, tone]) => [h('b', 0, t), where, syChip(st, tone)]), ['1.3fr', '1.4fr', '1fr'], 'kd-kv');
  tb.trs.forEach((r, i) => tl.at(r, 1.4 + i * .4));
  const wh = L.where.map(([p, w], i) => tl.at(h('div', 'kd-wc', [h('small', 0, 'NƠI TRA CỨU'), h('b', 0, p), h('span', 0, w)]), 3.2 + i * .4));
  const box = tl.at(syBox('Đây chỉ là nhắc việc, không phải tư vấn pháp lý. Xem văn bản hiện hành hoặc hỏi người có chuyên môn.', 'warn', 'warn'), 5.6);
  const items = [tl.at(syH('Nhắc về nhãn hiệu', 1), .3), tl.at(meta(`Danh sách việc cần kiểm tra · ${W.H} giữ`), .6), tl.at(tb, 1.1), h('div', 'kd-wh', wh), box];
  const win = gdoc({name: 'Nhắc về nhãn hiệu – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/nhac-nhan-hieu'}, items);
  syPick(tl, tb.trs[1], 3.1, 3.9); syPick(tl, wh[0], 4.1, 4.8); syPick(tl, wh[1], 4.9, 0); tl.mark(box, 6.3);
  return syOut(win, sc, tl, 7);
}

export const mocks = {kdSit, kdAudit, kdSaid, kdGap, kdMap, kdStmt, kdProof, kdHouse, kdVal, kdTone, kdRules, kdLegal};
