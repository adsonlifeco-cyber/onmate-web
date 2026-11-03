// Film kit "ttv": the screens of the data-and-technology video (a made-up shop "Nhà Thơm (mẫu)" with a shared folder where nobody knows which table is right, the card of one question, the board that sorts four
// questions, the inventory of twelve systems named by what they do, the card of one system, how an order travels through four systems, the links and who keeps them, three options with their effort, the card of
// the decision, the safety of the systems that hold customer data, three questions to every supplier and their answers). Sample data from ST_SAMPLE.te of film-universe.js; the windows are drawn, not real tool
// screens; every number is a sample ("dữ liệu mẫu" / "ví dụ giả định"), never a result or a forecast; no real data, no password, no name of a tool or a supplier, no legal advice; the suppliers are only A, B, C;
// the coach is only "Người đồng hành". Built on the library kits sdoc, gdocs and atoms. Prefix mo-.
import {h} from '../film-kit.js';
import {ai, avatar} from './atoms.js';
import {gdoc, gwalk, gchip} from './gdocs.js';
import {syWin, syOut, syPick, syChip, syH, syP, syBox, sySlides, syS, syBoard, syNote, syFrame, syAt} from './sdoc.js';
import {ST_SAMPLE} from '../film-universe.js';

export const deps = ['sdoc', 'gdocs', 'atoms'];

const D = ST_SAMPLE.te, W = ST_SAMPLE.who;
// 'M' -> 'Mai', '' -> 'Chưa chọn'
const nm = k => k ? W[k].split(' ').pop() : 'Chưa chọn';
const hue = k => ({H: 24, L: 200, M: 330})[k] ?? 0;
const cap = s => s[0].toUpperCase() + s.slice(1);
// a bar of facts laid over the bottom of a sheet
const strip = (tl, page, kids, t) => { const n = tl.at(h('div', 'mo-sum', kids), t); page.appendChild(n); return n; };
const stat = (v, text, tone = '') => h('span', 'mo-st ' + tone, [h('b', 0, String(v)), text]);
// the same keeper pill everywhere
const keeper = k => h('span', 'mo-kp', [avatar(nm(k), hue(k), 18), nm(k)]);
// a card of a document: a label and a text
const card = (tl, [l, t], at) => tl.at(h('div', 'mo-df', [h('b', 0, l), h('p', 0, t)]), at);
// the cursor stops on a block and leaves it
const stop = (tl, n, go, off) => { tl.go(n, go, {px: .55, py: .9}); tl.on(n, go + .1, 'cur'); if (off) tl.on(n, off, 'off'); };

/* ---------- the situation: a shared folder where nobody knows which table is right, and three people asking ---------- */
export function moSit(sc, tl) {
  const rows = D.files.map(([name, kind, when, k], i) => tl.at(h('div', 'mo-fr', [h('span', 'mo-fi', [ai(kind === 'folder' ? 'box' : 'list')]), h('b', 0, name), h('em', 0, when), k ? keeper(k) : syChip('Chưa ai giữ', 'bad')]), .5 + i * .3));
  const th = h('div', 'mo-th', [h('span'), h('span', 0, 'Tên'), h('span', 0, 'Sửa lần cuối'), h('span', 0, 'Người giữ')]);
  const bubs = D.ask.map(([k, time, text], i) => tl.at(h('div', 'mo-bub', [avatar(nm(k), hue(k), 26), h('div', 'mo-bt', [h('small', 0, [h('b', 0, nm(k)), ' · ' + time]), h('p', 0, text)])]), 3.0 + i * .8));
  const no = tl.at(h('div', 'mo-no', [ai('warn'), D.none]), 5.6);
  const body = h('div', 'at mo-dr', [h('div', 'mo-dh', [h('span', 'mo-di', [ai('box')]), h('b', 0, 'Thư mục chung · Nhà Thơm (mẫu)'), h('span', 'sy-sf')]),
    h('div', 'mo-db', [th, h('div', 'mo-fl', rows), h('div', 'mo-cb', [...bubs, no])])]);
  syPick(tl, rows[0], 2.5, 2.9); syPick(tl, rows[1], 3.0, 3.6); tl.mark(no, 6.0);
  return syOut(syWin('thumuc.nhathom.example/chung', body, 'Thư mục chung'), sc, tl, 7);
}

/* ---------- the card of one question: the question, the decision it goes with, the data it needs ---------- */
export function moCard(sc, tl) {
  const C = D.card, rows = C.rows.map((r, i) => card(tl, r, 1.0 + i * .55));
  const box = tl.at(syBox('Mỗi câu hỏi đi kèm một quyết định. Chưa có quyết định thì để sau, không bỏ.', 'info', 'info'), 4.0);
  const items = [tl.at(syH(C.title, 1), .3), tl.at(syP(`${cap(W[C.by])} viết · ${W[C.ok]} duyệt · dữ liệu mẫu`, 'mo-meta'), .6), ...rows, box];
  const win = gdoc({name: 'Thẻ câu hỏi – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/the-cau-hoi'}, items);
  stop(tl, rows[1], 2.9, 3.5); stop(tl, rows[2], 3.6, 0); tl.mark(box, 5.2);
  return syOut(win, sc, tl, 7);
}

/* ---------- a whiteboard of four corners: how big the decision is x whether the data is ready ---------- */
export function moMatrix(sc, tl) {
  const POS = [[54, 40], [346, 40], [54, 200], [346, 200]], FW = 276, FH = 130, FT = {g: 'g', b: 'b', y: 'p', o: 'o'}, kids = [], notes = [];
  D.qs.forEach(([q, dec, data, has, k, corner, tone], i) => {
    const [x, y] = POS[i];
    kids.push(tl.at(syFrame(corner, x, y, FW, FH, FT[tone]), .5 + i * .2));
    const n = tl.at(syNote([h('b', 'mo-nk', q), dec || 'Chưa có quyết định đi kèm', h('span', 'mo-nk', (has ? 'Dữ liệu: ' + data : 'Thiếu: ' + data.replace(/^Chưa có /, '')) + ' · giữ: ' + nm(k))], tone, null, x + 14, y + 26, FW - 28), 1.3 + i * .5);
    notes.push(n); kids.push(n);
  });
  const leg = syAt(tl.at(h('div', 'mo-ax', 'Hàng trên: cần quyết sớm · hàng dưới: có thể chờ · cột trái: đã có dữ liệu · cột phải: chưa có dữ liệu'), 3.5), 54, 346, 568);
  const box = syAt(tl.at(syBox('Làm góc “Làm trước” trước, rồi chuẩn bị dữ liệu cho góc bên phải.', 'info', 'info'), 5.0), 54, 376, 568);
  kids.push(leg, box);
  const b = syBoard({name: 'Xếp bốn câu hỏi – Nhà Thơm (mẫu)', sub: 'Buổi làm việc · 3 người đang xem'}, kids);
  syPick(tl, notes[0], 3.9, 4.6); syPick(tl, notes[1], 4.7, 0); tl.mark(box, 5.9);
  return syOut(b.win, sc, tl, 7);
}

/* ---------- the inventory of twelve systems: what each holds, whether the personal data is noted, who keeps it, when it was last reviewed ---------- */
export function moInv(sc, tl) {
  const rows = D.inv.map(([sys, what, pd, k, rv]) => [sys, what, pd || 'Chưa ghi', nm(k), rv || 'Chưa rà']);
  const s = gwalk({name: 'nhathom-kiem-ke', tabs: ['Kiểm kê', 'Ghi chú'], head: ['Hệ thống', 'Chứa gì', 'Dữ liệu cá nhân', 'Người giữ', 'Rà lần cuối'], rows, w: ['1.35fr', '1.35fr', '1fr', '.9fr', '.9fr'], total: 15}, tl,
    [{t: 2.4, r: 0, c: 2, ref: 'C2', fx: rows[0][2]}, {t: 3.7, r: 5, c: 3, ref: 'D7', fx: rows[5][3]}, {t: 4.8, r: 8, c: 2, ref: 'C10', fx: rows[8][2]}], .3, .16);
  D.inv.forEach(([, , pd, k], i) => { if (!k) s.rows[i].children[4].classList.add('mo-lo'); if (!pd) s.rows[i].children[3].classList.add('mo-lo'); });
  strip(tl, s.page, [stat(D.inv.filter(r => r[3]).length, ` trên ${D.inv.length} hệ thống có người giữ`), stat(D.inv.filter(r => r[2]).length, ` trên ${D.inv.length} đã ghi dữ liệu cá nhân`, 'warn'), h('span', 0, 'Chưa ghi là chưa biết')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the card of one system: what it holds, the personal data (column names only), who keeps it ---------- */
export function moSys(sc, tl) {
  const C = D.sys, cards = C.rows.map(([l, t], i) => tl.at(h('div', 'mo-sc', [h('b', 0, l), h('p', 0, t)]), 1.0 + i * .5));
  const who = tl.at(h('div', 'mo-wr', [syChip(`${cap(W[C.by])} viết`, 'info'), syChip(`${cap(W[C.ok])} duyệt`, 'ok'), syChip('Dữ liệu mẫu')]), 3.0);
  const box = tl.at(syBox('Thẻ chỉ ghi tên cột, không ghi dữ liệu thật của khách.', 'warn', 'warn'), 3.8);
  const s = sySlides({name: 'Thẻ hệ thống – Nhà Thơm (mẫu)', slides: ['Kiểm kê', 'Thẻ hệ thống', 'Sơ đồ'], active: 1, notes: 'Mỗi hệ thống một thẻ: chứa gì, có dữ liệu cá nhân không, ai giữ.'},
    [syS('Thẻ hệ thống · bản nháp để bàn', C.title, [h('div', 'mo-sg', cards), who, box], 'mo-sx')]);
  stop(tl, cards[1], 2.4, 3.0); stop(tl, cards[2], 3.1, 0); tl.mark(box, 4.8);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- how an order travels through four systems; Zalo feeds the sheet by hand ---------- */
export function moFlow(sc, tl) {
  const tiles = D.flow.map(([sys, ic, how, tone], i) => tl.at(h('div', 'mo-ft ' + tone, [h('span', 'mo-fn', String(i + 1)), h('span', 'mo-fc', [ai(ic)]), h('b', 0, sys), syChip(how, tone === 'ok' ? 'ok' : 'warn')]), 1.0 + i * .5));
  const [fs, fi, fh] = D.feed;
  const feed = tl.at(h('div', 'mo-fd', [h('span', 'mo-fu', '↑'), h('span', 'mo-fc', [ai(fi)]), h('div', 0, [h('b', 0, fs), syChip(fh, 'warn')])]), 3.4);
  const box = tl.at(syBox('Ba ô cam là chỗ còn làm tay hoặc còn thiếu: nhập đơn Zalo, trừ kho, tin xác nhận.', 'warn', 'warn'), 4.4);
  const s = sySlides({name: 'Một đơn đi qua bốn hệ thống – Nhà Thơm (mẫu)', slides: ['Kiểm kê', 'Thẻ hệ thống', 'Sơ đồ'], active: 2, notes: 'Vẽ đúng thứ tự một đơn đi qua các hệ thống.'},
    [syS('Sơ đồ · bản nháp để bàn', 'Một đơn đi qua bốn hệ thống', [h('div', 'mo-fg', tiles), feed, box], 'mo-sx')]);
  syPick(tl, tiles[1], 2.6, 3.2); tl.go(feed, 3.6, {px: .1, py: .5}); tl.on(feed, 3.7, 'cur'); tl.mark(box, 5.5);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the links between systems: how, who keeps each, and the hours of typing by hand; blanks stand out ---------- */
export function moLinks(sc, tl) {
  const rows = D.links.map(([a, b, how, k, hrs]) => [a, b, how, nm(k), hrs]);
  const s = gwalk({name: 'nhathom-so-do-noi', tabs: ['Cách nối', 'Ghi chú'], head: ['Từ', 'Đến', 'Cách nối', 'Người giữ', 'Giờ nhập tay'], rows, w: ['1fr', '1.1fr', '.9fr', '.9fr', '1fr'], total: 9}, tl,
    [{t: 2.4, r: 0, c: 3, ref: 'D2', fx: rows[0][3]}, {t: 3.7, r: 1, c: 4, ref: 'E3', fx: rows[1][4]}, {t: 4.8, r: 2, c: 3, ref: 'D4', fx: rows[2][3]}]);
  D.links.forEach(([, , , k, hrs], i) => { if (!k) s.rows[i].children[4].classList.add('mo-lo'); if (/^Chưa/.test(hrs)) s.rows[i].children[5].classList.add('mo-lo'); });
  strip(tl, s.page, [stat(`${D.mapped} trên ${D.inv.length}`, ' hệ thống đã vẽ vào sơ đồ'), stat(`${D.links.filter(l => l[3]).length} trên ${D.links.length}`, ' cách nối có người giữ', 'warn'), h('span', 0, 'Ghi “Nhập tay” cho thật')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- three options: what each answers, the hours, the keeper and the effort in five dots ---------- */
export function moOpts(sc, tl) {
  const dots = n => h('span', 'mo-dt', Array.from({length: 5}, (_, i) => h('i', i < n ? 'mo-fl2' : 0)));
  const cards = D.opts.map(([name, ans, hrs, k, ef, what], i) => tl.at(h('div', 'mo-oc mo-o' + i, [h('b', 0, name), h('small', 0, 'Trả lời: ' + ans), dots(ef), h('p', 0, what),
    h('div', 'mo-or', [syChip(hrs === 'Chưa rõ' ? 'Giờ làm chưa rõ' : 'Khoảng ' + hrs, hrs === 'Chưa rõ' ? 'warn' : 'info'), k ? keeper(k) : syChip('Chưa chọn người', 'bad')])]), 1.0 + i * .5));
  const box = tl.at(syBox('Điểm công sức do ba người chấm, chưa phải số đo.', 'info', 'info'), 3.8);
  const s = sySlides({name: 'Ba phương án – Nhà Thơm (mẫu)', slides: ['Sơ đồ', 'Phương án', 'Quyết định'], active: 1, notes: 'So ba phương án bằng công sức và người giữ, chưa chọn vội.'},
    [syS('Phương án · bản nháp để bàn', 'Cần: ' + D.need, [h('div', 'mo-og', cards), box], 'mo-sx')]);
  [1, 2, 0].forEach((k, i) => { tl.go(cards[k], 2.6 + i * .7, {px: .9, py: .1}); tl.on(cards[k], 2.7 + i * .7, 'cur'); if (i < 2) tl.on(cards[k], 3.2 + i * .7, 'off'); }); tl.mark(box, 5.2);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the card of the decision: the choice in one sentence, who decides, when to look again ---------- */
export function moDecide(sc, tl) {
  const C = D.decide, rows = C.rows.map((r, i) => card(tl, r, 1.0 + i * .55));
  rows.forEach(r => r.classList.add('mo-tall'));
  const box = tl.at(syBox('Đi từng bước nhỏ: chưa đủ số thì giữ nguyên, không đổi thêm chỉ vì sốt ruột.', 'info', 'info'), 3.9);
  const items = [tl.at(syH(C.title, 1), .3), tl.at(syP(`${cap(W[C.by])} viết · ${W[C.ok]} duyệt · ví dụ giả định`, 'mo-meta'), .6), ...rows, box];
  const win = gdoc({name: 'Thẻ quyết định – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/the-quyet-dinh'}, items);
  stop(tl, rows[0], 2.9, 3.5); stop(tl, rows[1], 3.6, 4.2); tl.mark(box, 5.0);
  return syOut(win, sc, tl, 7);
}

/* ---------- the safety of the systems that hold customer data: who can open, two-step sign-in, last review; gaps stand out ---------- */
export function moSafe(sc, tl) {
  const s = gwalk({name: 'nhathom-an-toan', tabs: ['An toàn', 'Ghi chú'], head: ['Hệ thống có dữ liệu khách', 'Người vào được', 'Đăng nhập hai bước', 'Rà lần cuối'], rows: D.safe, w: ['1.6fr', '1fr', '1.1fr', '1fr'], total: 9}, tl,
    [{t: 2.4, r: 0, c: 3, ref: 'D2', fx: D.safe[0][3]}, {t: 3.7, r: 2, c: 2, ref: 'C4', fx: D.safe[2][2]}, {t: 4.8, r: 3, c: 1, ref: 'B5', fx: D.safe[3][1]}]);
  D.safe.forEach((r, i) => r.forEach((v, j) => { if (j && /^Chưa/.test(v)) s.rows[i].children[j + 1].classList.add('mo-lo'); }));
  strip(tl, s.page, [stat(`${D.safe.filter(r => r[3] !== 'Chưa rà').length} trên ${D.safe.length}`, ' đã rà', 'warn'), stat(D.safe.length, ' hệ thống giữ dữ liệu khách'), h('span', 0, 'Về luật: hỏi người có chuyên môn')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the same three questions for every supplier, in a draft message ---------- */
export function moVendQ(sc, tl) {
  const V = D.vq;
  const head = tl.at(h('div', 'mo-mh', [h('div', 'mo-mr', [h('small', 0, 'Gửi tới'), D.va.cols.map(c => syChip(c, 'info'))]), h('div', 'mo-mr', [h('small', 0, 'Chủ đề'), h('b', 0, 'Ba câu hỏi về dữ liệu của shop')])]), .4);
  const qs = V.qs.map(([topic, q], i) => tl.at(h('div', 'mo-qq', [h('span', 'mo-qn', String(i + 1)), h('div', 0, [h('small', 0, topic), h('p', 0, q)])]), 1.0 + i * .6));
  const sign = tl.at(h('div', 'mo-sn', [h('span', 0, `${cap(W[V.by])} viết · ${V.ok.map(k => W[k]).join(' và ')} duyệt`), syChip('Đã duyệt', 'ok')]), 3.6);
  const box = tl.at(syBox('Hỏi cả ba nhà cùng ba câu, để câu trả lời so được với nhau.', 'info', 'info'), 4.4);
  const page = h('div', 'at mo-ml', [head, h('div', 'mo-mb', [...qs, sign, box])]);
  stop(tl, qs[0], 2.9, 3.4); stop(tl, qs[2], 3.5, 0); tl.mark(box, 5.4);
  return syOut(syWin('thu.nhathom.example/soan', page, 'Soạn thư'), sc, tl, 7);
}

/* ---------- the answers of the three suppliers (A, B, C): all answered, one answered everything, two put it in writing ---------- */
export function moVendA(sc, tl) {
  const A = D.va, TONE = v => v === 'Có' ? 'ok' : v === 'Không' ? 'info' : 'warn';
  const rows = A.rows.map(([t, ...v]) => [t, ...v.map(x => gchip(x, TONE(x)))]);
  const s = gwalk({name: 'nhathom-tra-loi-nha-cung-cap', tabs: ['Trả lời', 'Ghi chú'], head: ['Câu hỏi', ...A.cols], rows, w: ['1.4fr', '1fr', '1fr', '1fr'], total: 9}, tl,
    [{t: 2.4, r: 0, c: 3, ref: 'D2', fx: A.rows[0][3]}, {t: 3.7, r: 2, c: 1, ref: 'B4', fx: A.rows[2][1]}, {t: 4.8, r: 3, c: 3, ref: 'D5', fx: A.rows[3][3]}]);
  const full = A.cols.filter((c, i) => A.rows.every(r => !/^Chưa/.test(r[i + 1]))).length, wr = A.rows[A.rows.length - 1].slice(1).filter(x => x === 'Có').length;
  strip(tl, s.page, [stat(`${A.cols.length} trên ${A.cols.length}`, ' đã trả lời'), stat(`${full} trên ${A.cols.length}`, ' trả lời đủ', 'warn'), stat(`${wr} trên ${A.cols.length}`, ' có văn bản'), h('span', 0, 'Nhà A, B, C là tên mẫu, không xếp hạng')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

export const mocks = {moSit, moCard, moMatrix, moInv, moSys, moFlow, moLinks, moOpts, moDecide, moSafe, moVendQ, moVendA};
