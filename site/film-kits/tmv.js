// Film kit "tmv": the screens of the marketing-strategy video (one strategy engagement of the made-up shop "Nhà Thơm (mẫu)", from the sheet of ideas nobody owns to the board of tasks): the
// sheet of ideas, the interview notes, the whiteboard of the current state, the GA4 report of channels, the persona slide, the sheet of customer groups, the message house, the voice document,
// the map of channels by stage, the goal sheet, the six-week plan and the task board. Sample data from ST_SAMPLE.mk of film-universe.js; the windows are drawn, not real Google screens,
// every target is a "mốc thử" (trial mark), never a forecast. Built on the library kits sdoc, gdocs and atoms. Prefix sb-.
import {h, nf, pct} from '../film-kit.js';
import {avatar} from './atoms.js';
import {gdoc, gwalk} from './gdocs.js';
import {syWin, syOut, syPick, syCount, syChip, syH, syP, syUl, syBox, syTbl, sySlides, syS, syBoard, syNote, syFrame, syGantt, syKanban, syGa, syCardW} from './sdoc.js';
import {ST_SAMPLE} from '../film-universe.js';

export const deps = ['sdoc', 'gdocs', 'atoms'];

const M = ST_SAMPLE.mk, W = ST_SAMPLE.who, C = ST_SAMPLE.chan, GR = ST_SAMPLE.groups;
// 'M' -> 'Mai'
const nm = k => W[k].split(' ').pop();
const sum = a => a.reduce((x, y) => x + y, 0);
// a small bar of facts laid over the bottom of a sheet
const strip = (tl, page, kids, t) => { const n = tl.at(h('div', 'sb-sum', kids), t); page.appendChild(n); return n; };
const stat = (v, text, tone = '') => h('span', 'sb-st ' + tone, [h('b', 0, String(v)), text]);

/* ---------- the situation: a sheet of marketing ideas with no owner and no goal ---------- */
export function sbSit(sc, tl) {
  const none = M.ideas.filter(r => !r[1]).length;
  const s = gwalk({name: 'nhathom-y-tuong-marketing', tabs: ['Ý tưởng', 'Ghi chú'], head: ['Ý tưởng', 'Người giữ', 'Mục tiêu', 'Vì sao muốn làm'], rows: M.ideas, w: ['2fr', '1fr', '1fr', '2fr'], total: 10}, tl,
    [{t: 2.5, r: 0, c: 1, ref: 'B2', fx: ''}, {t: 3.7, r: 2, c: 2, ref: 'C4', fx: ''}, {t: 4.9, r: 3, c: 1, ref: 'B5', fx: ''}]);
  M.ideas.forEach((r, i) => r.forEach((v, j) => { if (!v) s.rows[i].children[j + 1].classList.add('sb-bl'); }));
  const st = [stat(M.ideas.length, ' ý tưởng'), stat(M.ideas.length - none, ' có người giữ', 'warn'), stat(M.ideas.filter(r => r[2]).length, ' có mục tiêu', 'bad')];
  strip(tl, s.page, st, 5.3);
  st.forEach((n, i) => tl.at(n, 5.5 + i * .35));
  tl.on(st[2], 6.4, 'hl');
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the notes of the interview with the owner ---------- */
export function sbTalk(sc, tl) {
  const T = M.talk, l1 = syUl(T.doing), l2 = syUl(T.open), q = h('div', 'sb-q', T.worry);
  const items = [syH('Phỏng vấn chủ shop (mẫu)', 1), syP(`Nhà Thơm (mẫu) · ${T.date} · người ghi: ${T.by}`, 'sb-meta'), syH('Đang làm gì', 2), l1, syH(`Điều ${W.H} lo`, 2), q, syH('Việc chưa rõ', 2), l2];
  const at = [.3, .6, .9, null, 2.5, 2.9, 4.2, null];
  items.forEach((n, i) => { if (at[i] != null) tl.at(n, at[i]); });
  [...l1.children].forEach((li, i) => tl.at(li, 1.2 + i * .4));
  [...l2.children].forEach((li, i) => tl.at(li, 4.6 + i * .45));
  const win = gdoc({name: 'Ghi chú phỏng vấn chủ shop', url: 'docs.google.com/document/d/ghi-chu-phong-van'}, [h('div', 'sb-dc', items)]);
  const cm = tl.at(h('div', 'sb-cm', [h('div', 'sb-ch', [avatar(nm('H'), 24, 22), h('b', 0, nm('H')), h('small', 0, '10:42')]), h('p', 0, 'Đúng ý mình. Cứ ghi nguyên văn nhé.'), h('span', 'sb-rp', 'Trả lời')]), 4.0);
  q.appendChild(cm);
  syPick(tl, q, 3.2, 0); tl.mark(q, 3.4);
  syPick(tl, l2.children[0], 5.8, 6.8);
  return syOut(win, sc, tl, 7);
}

/* ---------- the whiteboard of the current state ---------- */
export function sbSwot(sc, tl) {
  const pos = [[56, 44], [352, 44], [56, 240], [352, 240]], kids = [], notes = [], frames = [];
  M.swot.forEach(([label, tone, ns], i) => {
    const [x, y] = pos[i];
    const fr = tl.at(syFrame(label, x, y, 280, 150, tone), .3 + i * .2); frames.push(fr); kids.push(fr);
    ns.forEach(([text, who, col], j) => { const n = tl.at(syNote(text, col, nm(who), x + 12 + j * 138, y + 16, 124), 1.3 + notes.length * .4); notes.push(n); kids.push(n); });
  });
  const b = syBoard({name: 'Hiện trạng – Nhà Thơm (mẫu)'}, kids);
  tl.on(frames[1], 4.3, 'cur');
  syPick(tl, notes[2], 4.4, 5.6); syPick(tl, notes[3], 5.7, 7.2);
  return syOut(b.win, sc, tl, 7);
}

/* ---------- GA4: which channel the orders come from ---------- */
export function sbMix(sc, tl) {
  const S = sum(C.map(c => c[1])), O = sum(C.map(c => c[2])), max = Math.max(...C.map(c => c[2])), top = Math.max(...C.map(c => c[2] / c[1]));
  const kp = (label, v, t) => { const b = h('b', 0, '0'); syCount(tl, b, v, t, nf); return tl.at(h('div', 'sb-kp', [h('small', 0, label), b]), t - .1); };
  const head = h('div', 'sb-tr hd', ['Nhóm kênh mặc định', 'Phiên', 'Đơn', 'Tỷ lệ mua'].map((x, i) => h('span', i ? 'v' : '', x)));
  const rows = C.map(([n, s, o], i) => tl.at(h('div', 'sb-tr', [h('span', 0, n), h('span', 'v', nf(s)), h('span', 'v', [h('i', 'sb-bar', null, {style: `width:${Math.round(o / max * 100)}%`}), h('b', 0, String(o))]), h('span', 'v' + (o / s === top ? ' hi' : ''), pct(o, s))]), 1.7 + i * .3));
  const q = tl.at(h('div', 'sb-qn', 'Đơn đến từ kênh nào? (28 ngày, mẫu)'), .3);
  const g = syGa({title: 'Thu nạp khách hàng', chips: ['Mọi người dùng'], active: 1}, [q, h('div', 'sb-kps', [kp('Phiên', S, .6), kp('Đơn', O, .9), kp('Nhóm kênh', C.length, 1.2)]), syCardW('Phiên và đơn theo nhóm kênh', [head, rows])]);
  syPick(tl, rows[0], 4.0, 5.1); syPick(tl, rows[5], 5.2, 0); tl.mark(rows[5].children[3], 5.4);
  return syOut(g.win, sc, tl, 7);
}

/* ---------- the persona of the gift buyers, on a slide ---------- */
export function sbPersona(sc, tl) {
  const P = M.persona;
  const col = (label, list, tone) => h('div', 'sb-pgc', [h('small', 0, label), list.map((x, i) => tl.at(syChip(x, tone), 2.9 + (tone === 'ok' ? 0 : 1.6) + i * .4))]);
  const lead = tl.at(syP(P.lead, 'sb-ld'), 1.0);
  const card = tl.at(h('div', 'sb-pc', [h('div', 'sb-ph', [avatar('Linh', 330, 46), h('div', 0, [h('b', 0, P.name), h('small', 0, P.role)])]), h('div', 'sb-pg', [col('Cần', P.need, 'ok'), col('Ngại', P.worry, 'warn')])]), 1.8);
  const share = tl.at(h('p', 'sb-ld', ['Nhóm này chiếm ', h('b', 0, String(GR[0][2])), ' trong ', h('b', 0, String(sum(GR.map(g => g[2])))), ' đơn (mẫu).']), 5.6);
  const s = sySlides({name: 'Khách của Nhà Thơm (mẫu)', slides: ['Ba nhóm khách', 'Người mua quà tặng', 'Người tự mua', 'Doanh nghiệp'], active: 1, notes: 'Mỗi nhóm một thẻ: họ cần gì, họ ngại gì.'}, [syS('Nhóm khách 1', 'Người mua quà tặng', [lead, card, share], 'sb-sx')]);
  syPick(tl, card.querySelectorAll('.sy-ch')[2], 3.8, 4.8); syPick(tl, card.querySelectorAll('.sy-ch')[4], 5.0, 5.9); tl.mark(share, 5.8);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the sheet of customer groups ---------- */
export function sbSeg(sc, tl) {
  const rows = M.seg.map(r => [...r.slice(0, 4), String(r[4])]);
  rows.push(['Cộng ba nhóm', '', '', '', String(sum(M.seg.map(r => r[4])))]);
  const s = gwalk({name: 'nhathom-nhom-khach', tabs: ['Nhóm khách', 'Ghi chú'], head: ['Nhóm khách', 'Cần giải quyết', 'Hỏi gì', 'Kênh hay gặp', 'Đơn (mẫu)'], rows, w: ['1.3fr', '1.6fr', '1.7fr', '1.5fr', '.8fr'], r: [4], total: 10}, tl,
    [{t: 2.3, r: 0, c: 1, ref: 'B2', fx: M.seg[0][1]}, {t: 3.6, r: 1, c: 3, ref: 'D3', fx: M.seg[1][3]}, {t: 4.9, r: 3, c: 4, ref: 'E5', fx: '=SUM(E2:E4)'}]);
  s.rows[3].classList.add('sb-tot');
  tl.mark(s.rows[3].children[5], 5.1);
  strip(tl, s.page, [h('span', 'sb-st', ['Cộng ba nhóm ra ', h('b', 0, String(sum(M.seg.map(r => r[4])))), ' đơn, bằng số đơn của cả website'])], 5.8);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the message house, on a slide ---------- */
export function sbHouse(sc, tl) {
  const H = M.house;
  const roof = tl.at(h('div', 'sb-rf', [h('b', 0, H.roof)]), 1.0);
  const pil = H.pillars.map(([a, b], i) => tl.at(h('div', 'sb-pl', [h('b', 0, a), h('small', 0, b)]), 2.0 + i * .5));
  const base = tl.at(h('div', 'sb-bs', H.base), 4.0);
  const s = sySlides({name: 'Thông điệp – Nhà Thơm (mẫu)', slides: ['Thông điệp chính', 'Ba trụ cột', 'Từng kênh'], active: 0, notes: 'Mỗi kênh chỉ nói một trong ba ý.'}, [syS('Ngôi nhà thông điệp', 'Một câu, ba lý do', [h('div', 'sb-hs', [roof, h('div', 'sb-pls', pil), base])], 'sb-sx')]);
  syPick(tl, roof, 3.2, 4.0); syPick(tl, pil[1], 4.4, 5.4); syPick(tl, base, 5.6, 0);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the voice document: what to do, what to avoid ---------- */
export function sbVoice(sc, tl) {
  const V = M.voice, ul = syUl(V.rules);
  const tb = syTbl(['Loại', 'Nguyên tắc', 'Ví dụ'], V.rows.map(([k, r, e]) => [syChip(k, k === 'Nên' ? 'ok' : 'bad'), r, h('i', 'sb-ex', e)]), ['64px', '1.4fr', '1.6fr']);
  const q = tl.at(syBox(V.quote, 'info', 'info'), 5.8);
  const items = [tl.at(syH('Giọng nói của Nhà Thơm (mẫu)', 1), .3), tl.at(syP(`Bản nháp · ${W.M} viết · ${W.H} duyệt`, 'sb-meta'), .6), tl.at(syH('Ba nguyên tắc', 2), .9), ul, tl.at(syH('Nên và tránh', 2), 2.4), tl.at(tb, 2.5), q];
  [...ul.children].forEach((li, i) => tl.at(li, 1.2 + i * .35));
  tb.trs.forEach((r, i) => tl.at(r, 3.0 + i * .45));
  const win = gdoc({name: 'Giọng nói – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/giong-noi'}, items);
  syPick(tl, tb.trs[1], 4.6, 5.4); syPick(tl, tb.trs[2], 5.4, 0); tl.mark(q, 6.2);
  return syOut(win, sc, tl, 7);
}

/* ---------- the map of channels by stage of the customer, with the gaps ---------- */
export function sbStage(sc, tl) {
  const X = 50, FW = 142, G = 6, kids = [], gaps = [];
  const nt = (label, text, col, x, y) => h('div', 'sy-nt ' + col, [h('small', 'sb-nl', label), h('p', 0, text)], {style: `left:${x}px;top:${y}px;width:${FW - 20}px`});
  M.stage.forEach(([st, ch, job, gap], i) => {
    const x = X + i * (FW + G), y = 44;
    kids.push(tl.at(syFrame(st, x, y, FW, 270, gap ? '' : 'g'), .3 + i * .2));
    kids.push(tl.at(nt('Kênh', ch, 'b', x + 10, y + 14), 1.0 + i * .25));
    kids.push(tl.at(nt('Việc', job, 'g', x + 10, y + 94), 1.3 + i * .25));
    const n = tl.at(nt('Chỗ trống', gap || 'Không có', gap ? 'o' : 'z', x + 10, y + 174), 2.6 + i * .25); kids.push(n); if (gap) gaps.push(n);
  });
  kids.push(tl.at(syNote('Ba chỗ trống: bàn trước khi thêm kênh mới', 'y', nm('H'), X, 340, 210), 5.8));
  const b = syBoard({name: 'Kênh theo chặng mua hàng – Nhà Thơm (mẫu)'}, kids);
  gaps.forEach((n, i) => syPick(tl, n, 4.0 + i * 1.0, i < 2 ? 4.9 + i : 0));
  return syOut(b.win, sc, tl, 7);
}

/* ---------- the goal sheet: how it is measured, now, the trial mark ---------- */
export function sbGoal(sc, tl) {
  const s = gwalk({name: 'nhathom-muc-tieu-quy-4', tabs: ['Mục tiêu', 'Ghi chú'], head: ['Mục tiêu', 'Cách đo', 'Hiện tại', 'Mốc thử', 'Người giữ'], rows: M.goal.map(r => [...r.slice(0, 4), W[r[4]]]), w: ['1.25fr', '2.3fr', '.7fr', '1fr', '.95fr'], total: 9}, tl,
    [{t: 2.3, r: 0, c: 1, ref: 'B2', fx: M.goal[0][1]}, {t: 3.7, r: 1, c: 3, ref: 'D3', fx: M.goal[1][3]}, {t: 5.0, r: 2, c: 4, ref: 'E4', fx: W[M.goal[2][4]]}]);
  strip(tl, s.page, [h('span', 'sb-st', ['Mốc thử là điểm để rà lại, ', h('b', 0, 'không phải lời hứa'), ' với khách'])], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the six-week plan ---------- */
export function sbRoad(sc, tl) {
  const g = syGantt({head: 'Việc', lw: 160, weeks: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6'], now: 1, rows: M.plan.map(([t, f, l, tone, who]) => ({t, s: W[who], bars: [[f, l, tone, t]]}))}, tl, .8, .3);
  const warn = tl.at(syBox('Thời gian chỉ để hình dung. Việc dở thì dời, không ép cho kịp.', 'warn', 'warn'), 6.0);
  const win = gdoc({name: 'Lộ trình 6 tuần – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/lo-trinh'}, [tl.at(syH('Lộ trình 6 tuần', 1), .3), tl.at(syP('Tham khảo · mỗi thanh có một người giữ', 'sb-meta'), .5), tl.at(g, .6), warn]);
  syPick(tl, g.rows[1], 3.6, 4.5); syPick(tl, g.rows[3], 4.6, 5.5); syPick(tl, g.rows[4], 5.6, 0);
  return syOut(win, sc, tl, 7);
}

/* ---------- the task board ---------- */
export function sbBoard(sc, tl) {
  const tone = {'Cần làm': 'o', 'Đang làm': '', 'Chờ duyệt': 'v', 'Xong': 'g'};
  const k = syKanban({cols: M.board.map(([c, ts]) => ({t: c, cards: ts.map(([t, who, due]) => ({t, who: nm(who), due: due || undefined, note: c === 'Chờ duyệt' ? W.H + ' duyệt' : undefined, tags: [['', tone[c]]]}))}))}, tl, .6, .25);
  const page = h('div', 'at sb-bd', [h('div', 'sb-bh', [h('i', 'sb-bi'), h('b', 0, 'Việc chiến lược – Nhà Thơm (mẫu)'), h('span', 'sb-sf'), h('span', 'sy-av', ['H', 'L', 'M'].map((w, i) => avatar(nm(w), [24, 200, 330][i], 24)))]), h('div', 'sb-bb', [k])]);
  syPick(tl, k.cards[1], 3.4, 4.3); syPick(tl, k.cards[3], 4.5, 5.5); syPick(tl, k.cards[4], 5.6, 0);
  return syOut(syWin('bangviec.example/nha-thom', page, 'Bảng công việc'), sc, tl, 7);
}

export const mocks = {sbSit, sbTalk, sbSwot, sbMix, sbPersona, sbSeg, sbHouse, sbVoice, sbStage, sbGoal, sbRoad, sbBoard};
