// Film kit "tgv": the screens of the growth-strategy video (one growth engagement of the made-up shop "Nhà Thơm (mẫu)", from the weeks where users rise and orders do not, to the board of experiments):
// the GA4 overview, the funnel, the comparison by device, the whiteboard of "why", the card of hypothesis 1, the matrix of priority, the sheet of scores, the experiment sheet, the two versions of the product page,
// the before/after report, the decision of round 1 and the board of experiments. Sample data from ST_SAMPLE.gr of film-universe.js; the windows are drawn, not real Google screens; the before/after figures are an
// assumed example ("ví dụ giả định"), never a result or a forecast. Built on the library kits sdoc, gdocs and atoms. Prefix sj-.
import {h, nf} from '../film-kit.js';
import {ai, avatar} from './atoms.js';
import {gdoc, gwalk} from './gdocs.js';
import {syWin, syOut, syPick, syCount, syChip, syH, syP, syBox, syTbl, sySlides, syS, syBoard, syNote, syFrame, syMx, syKanban, syGa, syCardW} from './sdoc.js';
import {ST_SAMPLE} from '../film-universe.js';

export const deps = ['sdoc', 'gdocs', 'atoms'];

const G = ST_SAMPLE.gr, W = ST_SAMPLE.who, CH = ST_SAMPLE.chan;
// 'M' -> 'Mai'
const nm = k => W[k].split(' ').pop();
const sum = a => a.reduce((x, y) => x + y, 0);
// the share that is left from one step to the next: 740 of 3560 -> "20,8%"
const keep = (a, b) => (b / a * 100).toFixed(1).replace('.', ',') + '%';
// a rate kept in tenths of a point: 182 -> "18,2%"
const tenth = x => (x / 10).toFixed(1).replace('.', ',') + '%';
const kpi = (tl, label, v, t, fmt = nf) => { const b = h('b', 0, '0'); syCount(tl, b, v, t, fmt); return tl.at(h('div', 'sj-kp', [h('small', 0, label), b]), t - .1); };
// a bar of facts laid over the bottom of a sheet
const strip = (tl, page, kids, t) => { const n = tl.at(h('div', 'sj-sum', kids), t); page.appendChild(n); return n; };
const stat = (v, text, tone = '') => h('span', 'sj-st ' + tone, [h('b', 0, String(v)), text]);

/* ---------- the situation: GA4 overview, users rise and orders hardly move ---------- */
export function sjSit(sc, tl) {
  const Wk = G.weeks, users = sum(Wk.map(w => w[1])), orders = sum(Wk.map(w => w[2])), sessions = sum(CH.map(c => c[1]));
  const cols = (i, tone, t0) => { const max = Math.max(...Wk.map(w => w[i])); return h('div', 'sj-cols', Wk.map((w, k) => tl.at(h('div', 'sj-col', [h('b', 0, nf(w[i])), h('i', 'sj-cb ' + tone, null, {style: `height:${Math.round(w[i] / max * 84)}px`}), h('small', 0, w[0])]), t0 + k * .22))); };
  const cu = tl.at(syCardW('Người dùng theo tuần', cols(1, '', 1.9), 'sj-cd'), 1.7), co = tl.at(syCardW('Đơn theo tuần', cols(2, 'g', 2.4), 'sj-cd'), 2.2);
  const q = tl.at(h('div', 'sj-qn', 'Người dùng tăng, đơn gần như đứng yên (bốn tuần, mẫu)'), .3);
  const an = tl.at(h('div', 'sj-an', [ai('info'), h('span', 0, [h('b', 0, `Chú thích · ${W.H}: `), '“Đơn gần như đứng yên bốn tuần. Tăng ngân sách quảng cáo nhé?”'])]), 4.8);
  const g = syGa({title: 'Tổng quan', chips: ['Mọi người dùng'], active: 0}, [q, h('div', 'sj-kps', [kpi(tl, 'Người dùng', users, .6), kpi(tl, 'Phiên', sessions, .9), kpi(tl, 'Đơn', orders, 1.2)]), h('div', 'sj-two', [cu, co]), an]);
  syPick(tl, cu, 3.4, 4.2); syPick(tl, co, 4.3, 5.2); syPick(tl, an, 5.3, 0); tl.mark(an, 5.8);
  return syOut(g.win, sc, tl, 7);
}

/* ---------- GA4 funnel: where the people leave ---------- */
export function sjFunnel(sc, tl) {
  const F = G.funnel, first = F[0][1], rates = F.slice(1).map((f, i) => f[1] / F[i][1]), lo = rates.indexOf(Math.min(...rates)) + 1;
  const head = tl.at(h('div', 'sj-fr hd', [h('span', 0, 'Bước'), h('span', 0, 'Người dùng'), h('span', 'k', 'Còn lại so với bước trước')]), 1.0);
  const rows = F.map(([n, v], i) => tl.at(h('div', 'sj-fr', [h('span', 0, n), h('div', 'sj-ft', [h('i', 'sj-fb' + (i === lo ? ' lo' : ''), null, {style: `width:${Math.max(3, v / first * 100).toFixed(1)}%`}), h('b', 0, nf(v))]), h('span', 'k' + (i === lo ? ' lo' : ''), i ? keep(F[i - 1][1], v) : '–')]), 1.4 + i * .35));
  const res = tl.at(h('div', 'sj-res', [ai('warn'), h('span', 0, ['Rơi nhiều nhất ở bước ', h('b', 0, F[lo][0]), `: chỉ còn ${keep(F[lo - 1][1], F[lo][1])} so với bước trước.`])]), 5.6);
  const g = syGa({title: 'Khám phá › Phễu', chips: ['Mọi người dùng', 'Đếm theo người dùng'], active: 2}, [tl.at(h('div', 'sj-qn', 'Khách rời đi ở bước nào? (28 ngày, mẫu)'), .3), syCardW('Phễu mua hàng', [head, rows]), res]);
  syPick(tl, rows[1], 3.4, 4.2); syPick(tl, rows[lo], 4.3, 0); tl.mark(rows[lo].children[2], 4.6);
  return syOut(g.win, sc, tl, 7);
}

/* ---------- GA4: the same step by device ---------- */
export function sjDevice(sc, tl) {
  const D = G.device, vt = sum(D.map(d => d[1]));
  const cards = D.map(([n, v, c], i) => {
    const b = h('b', 0, '0'); syCount(tl, b, Math.round(c / v * 1000), 1.5 + i * .4, tenth);
    return tl.at(h('div', 'sj-dv' + (i === 0 ? ' lo' : ''), [h('small', 0, n), b, h('i', 'sj-pg', [h('em', 0, null, {style: `width:${(c / v * 100).toFixed(1)}%`})]), h('span', 0, `${nf(c)} trên ${nf(v)} người xem`)]), 1.2 + i * .4);
  });
  const seg = D.map(([n, v], i) => h('i', 'sj-sg s' + i, (i === 2 ? '' : n + ' ') + Math.round(v / vt * 100) + '%', {style: `flex:${v}`}));
  const share = tl.at(syCardW('Ai đang xem sản phẩm', [h('div', 'sj-sgs', seg)]), 2.8);
  const diff = ((D[1][2] / D[1][1] - D[0][2] / D[0][1]) * 100).toFixed(1).replace('.', ',');
  const box = tl.at(syBox(`Điện thoại có ${nf(D[0][1])} trong ${nf(vt)} người xem sản phẩm, mà tỉ lệ thấp hơn máy tính ${diff} điểm.`, 'warn', 'warn'), 5.4);
  const g = syGa({title: 'Khám phá › Phễu theo thiết bị', chips: ['So sánh: Loại thiết bị'], active: 2}, [tl.at(h('div', 'sj-qn', 'Bước “thêm vào giỏ” khác nhau thế nào giữa các máy? (28 ngày, mẫu)'), .3), syCardW('Tỉ lệ thêm vào giỏ, theo thiết bị', [h('div', 'sj-dvs', cards)]), share, box]);
  syPick(tl, cards[0], 3.2, 4.1); syPick(tl, cards[1], 4.2, 0); tl.mark(box, 5.8);
  return syOut(g.win, sc, tl, 7);
}

/* ---------- the whiteboard: figures and questions on the left, the hypotheses on the right ---------- */
export function sjWhy(sc, tl) {
  const FR = [[58, 44, 282, 150], [58, 232, 282, 150], [376, 44, 262, 338]], kids = [], notes = [], frames = [];
  G.why.forEach(([label, tone, ns], i) => {
    const [x, y, w, hh] = FR[i];
    const fr = tl.at(syFrame(label, x, y, w, hh, tone), .3 + i * .2); frames.push(fr); kids.push(fr);
    ns.forEach(([text, who, col], j) => {
      const n = tl.at(syNote(text, col, nm(who), i < 2 ? x + 10 + j * 130 : x + 40, i < 2 ? y + 30 : y + 34 + j * 100, i < 2 ? 124 : 180), 1.2 + notes.length * .4); notes.push(n); kids.push(n);
    });
  });
  kids.push(tl.at(h('div', 'sj-ar', '→'), 4.2));
  const b = syBoard({name: 'Vì sao khách chưa thêm vào giỏ? – Nhà Thơm (mẫu)'}, kids);
  syPick(tl, notes[1], 4.5, 5.5); syPick(tl, notes[4], 5.6, 0); tl.on(frames[2], 6.2, 'cur');
  return syOut(b.win, sc, tl, 7);
}

/* ---------- the card of hypothesis 1 ---------- */
export function sjHypo(sc, tl) {
  const Hy = G.hypo, ob = tl.at(syP(Hy.obs), 1.4), q = tl.at(h('div', 'sj-q', Hy.claim), 2.8), wr = tl.at(syP(Hy.wrong), 4.2);
  const items = [tl.at(syH(Hy.title, 1), .3), tl.at(syP(Hy.meta, 'sj-meta'), .6), tl.at(syH('Quan sát', 2), 1.0), ob, tl.at(syH('Giả thuyết', 2), 2.4), q, tl.at(syH('Điều chứng minh sai', 2), 3.8), wr,
    tl.at(syH('Cách đo', 2), 4.8), tl.at(syP(Hy.measure), 5.0), tl.at(syBox('Một giả thuyết phải có thể sai. Nếu không kiểm được thì chưa dùng được.', 'info', 'info'), 5.8)];
  const win = gdoc({name: 'Giả thuyết 1 – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/gia-thuyet-1'}, items);
  syPick(tl, ob, 2.0, 2.7); syPick(tl, q, 3.2, 4.0); syPick(tl, wr, 4.4, 5.3); tl.mark(items[10], 6.3);
  return syOut(win, sc, tl, 7);
}

/* ---------- the matrix: impact against effort, on a slide ---------- */
export function sjMatrix(sc, tl) {
  const mx = syMx({xl: 'Công sức →', yl: 'Tác động →', q: ['Làm trước', 'Lên kế hoạch', 'Làm nếu rảnh', 'Để sau'], pts: G.matrix.map(([n, t, x, y, tone]) => ({n, t, x, y, tone}))}, tl, 1.3, .35);
  const lead = tl.at(syP('Góc trên bên trái là việc nên thử đầu tiên. Vị trí do hai người cùng chấm.', 'sj-ld'), 4.8);
  const s = sySlides({name: 'Chọn thử cái nào trước', slides: ['Danh sách', 'Ma trận', 'Thứ tự'], active: 1, notes: 'Ma trận để bàn, không phải dự báo.'},
    [syS('Ưu tiên · để bàn, không phải dự báo', 'Dễ làm mà có tác động thì làm trước', [h('div', 'sj-mxw', [mx]), lead], 'sj-sx')]);
  syPick(tl, mx.pts[0], 3.6, 4.4); syPick(tl, mx.pts[1], 4.5, 5.3); tl.mark(mx.querySelector('.sy-q0'), 5.5);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the sheet of scores: two people score the impact ---------- */
export function sjScore(sc, tl) {
  const rows = G.score.map(([t, a, b, c, e]) => [t, String(a), String(b), String(c), String(e), Math.abs(a - b) >= 3 ? `Lệch ${Math.abs(a - b)} điểm` : 'Khớp']);
  const s = gwalk({name: 'nhathom-cham-diem-gia-thuyet', tabs: ['Chấm điểm', 'Ghi chú'], head: ['Giả thuyết', 'Tác động Mai', 'Tác động Long', 'Tin cậy', 'Công sức', 'Đọc'], rows, w: ['2.3fr', '1fr', '1fr', '.8fr', '.9fr', '1.1fr'], r: [1, 2, 3, 4], total: 9}, tl,
    [{t: 2.3, r: 0, c: 1, ref: 'B2', fx: rows[0][1]}, {t: 3.6, r: 2, c: 1, ref: 'B4', fx: rows[2][1]}, {t: 4.6, r: 2, c: 2, ref: 'C4', fx: rows[2][2]}, {t: 5.5, r: 2, c: 5, ref: 'F4', fx: '=IF(ABS(B4-C4)>=3;"Lệch";"Khớp")'}]);
  rows.forEach((r, i) => s.rows[i].children[6].classList.add(r[5] === 'Khớp' ? 'sj-ok' : 'sj-lo'));
  strip(tl, s.page, [stat(1, ' cặp chấm lệch từ 3 điểm', 'warn'), h('span', 0, 'Bàn lại trước khi xếp thứ tự')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the experiment sheet, written before the run ---------- */
export function sjBrief(sc, tl) {
  const tb = syTbl(['Mục', 'Nội dung'], G.brief.map(([k, v]) => [k, W[v] || v]), ['112px', '1fr'], 'sj-kv');
  const box = tl.at(syBox('Viết trước khi chạy. Tiêu chí không đổi giữa chừng.', 'warn', 'warn'), 6.0);
  const items = [tl.at(syH('Phiếu thử nghiệm 1', 1), .3), tl.at(syP(`Viết trước khi chạy · ${W.M} viết · ${W.H} duyệt`, 'sj-meta'), .6), tl.at(tb, .9), box];
  tb.trs.forEach((r, i) => tl.at(r, 1.2 + i * .4));
  const win = gdoc({name: 'Phiếu thử nghiệm 1 – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/phieu-thu-nghiem-1'}, items);
  syPick(tl, tb.trs[0], 3.8, 4.6); syPick(tl, tb.trs[3], 4.7, 5.6); syPick(tl, tb.trs[4], 5.7, 0); tl.mark(box, 6.4);
  return syOut(win, sc, tl, 7);
}

/* ---------- the two versions of the product page: only the button moves ---------- */
export function sjVariant(sc, tl) {
  const phone = (label, blocks, t0) => tl.at(h('div', 'sj-ph', [h('small', 'sj-pl', label), h('div', 'sj-pf', blocks.map(([t, k], i) => tl.at(h('i', 'sj-wb' + (k ? ' is-' + k : ''), t), t0 + .3 + i * .25)))]), t0);
  const a = phone('Bản A · hiện tại', G.variant.a, 1.2), b = phone('Bản B · bản thử', G.variant.b, 2.4);
  const lead = tl.at(syP('Ảnh, giá và chữ giữ nguyên ở cả hai bản.', 'sj-ld'), 5.4);
  const s = sySlides({name: 'Hai bản của trang sản phẩm', slides: ['Bản A', 'Bản B', 'Giữ nguyên'], active: 1, notes: 'Chỉ đổi vị trí của nút.'},
    [syS('Một thay đổi · vẽ lại để hình dung', 'Chỉ đổi vị trí của nút', [h('div', 'sj-vs', [a, tl.at(h('span', 'sj-vsa', '→'), 2.2), b]), lead], 'sj-sx')]);
  syPick(tl, a.querySelector('.is-btn'), 3.8, 4.6); syPick(tl, b.querySelector('.is-btn'), 4.7, 0); tl.mark(lead, 5.8);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- GA4: the two weeks before and the two weeks after (an assumed example) ---------- */
export function sjCompare(sc, tl) {
  const Wy = G.weekly, avg = p => Math.round(sum(Wy.filter(w => w[1] === p).map(w => w[2])) / 2), b0 = avg('Trước'), a0 = avg('Sau'), mx = Math.max(...Wy.map(w => w[2]));
  const spread = (Math.abs(Wy[0][2] - Wy[1][2]) / 10).toFixed(1).replace('.', ','), delta = ((a0 - b0) / 10).toFixed(1).replace('.', ',');
  const kps = h('div', 'sj-kps', [kpi(tl, 'Hai tuần trước', b0, .7, tenth), kpi(tl, 'Hai tuần sau', a0, 1.0, tenth), tl.at(h('div', 'sj-kp warn', [h('small', 0, 'Chênh'), h('b', 0, `+${delta} điểm`)]), 1.4)]);
  const head = tl.at(h('div', 'sj-tr hd', ['Tuần', 'Giai đoạn', 'Tỉ lệ thêm vào giỏ'].map((x, i) => h('span', i === 2 ? 'v' : '', x))), 1.9);
  const rows = Wy.map(([wk, p, v], i) => tl.at(h('div', 'sj-tr', [h('span', 0, wk), syChip(p, p === 'Trước' ? 'info' : 'ok'), h('span', 'v', [h('i', 'sj-bar' + (p === 'Sau' ? ' g' : ''), null, {style: `width:${Math.round(v / mx * 100)}%`}), h('b', 0, tenth(v))])]), 2.2 + i * .35));
  const box = tl.at(syBox(`Hai tuần trước đã lệch nhau ${spread} điểm, nhiều hơn mức chênh ${delta}.`, 'warn', 'warn'), 5.6);
  const g = syGa({title: 'So sánh hai khoảng thời gian', chips: ['Điện thoại'], range: 'Ví dụ giả định', active: 1}, [tl.at(h('div', 'sj-qn', 'Nút lên sát giá có làm tỉ lệ thêm vào giỏ tăng không? (ví dụ giả định)'), .3), kps, syCardW('Từng tuần, điện thoại · ví dụ giả định', [head, rows]), box]);
  syPick(tl, rows[0], 3.8, 4.6); syPick(tl, rows[1], 4.7, 5.5); tl.mark(box, 6.0);
  return syOut(g.win, sc, tl, 7);
}

/* ---------- the decision of round 1, by the rule written before (an assumed example) ---------- */
export function sjDecision(sc, tl) {
  const oc = G.outcomes.map(([t, s, tone], i) => tl.at(h('div', 'sj-oc ' + tone, [h('b', 0, t), h('small', 0, s)]), 1.2 + i * .3));
  const tb = syTbl(['Mục', 'Nội dung'], G.decision.map(([k, v]) => [k, k === 'Kết luận' ? syChip(v, 'warn') : v]), ['128px', '1fr'], 'sj-kv');
  const box = tl.at(syBox('Thử mà không đổi cũng là thông tin: lần sau khỏi thử lại.', 'info', 'info'), 5.9);
  const items = [tl.at(syH('Kết luận vòng 1', 1), .3), tl.at(syP(`Ví dụ giả định · ${W.L} ghi · ${W.H} duyệt`, 'sj-meta'), .6), tl.at(syH('Ba cách kết luận', 2), .9), h('div', 'sj-ocs', oc), tl.at(syH('Đối chiếu với tiêu chí viết trước', 2), 2.4), tl.at(tb, 2.6), box];
  tb.trs.forEach((r, i) => tl.at(r, 3.0 + i * .35));
  const win = gdoc({name: 'Kết luận vòng 1 – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/ket-luan-vong-1'}, items);
  syPick(tl, tb.trs[0], 3.4, 4.2); syPick(tl, tb.trs[1], 4.3, 5.0); syPick(tl, tb.trs[2], 5.1, 0); tl.on(oc[1], 5.2, 'cur'); tl.mark(box, 6.3);
  return syOut(win, sc, tl, 7);
}

/* ---------- the board of experiments: one runs at a time ---------- */
export function sjBoard(sc, tl) {
  const tone = {'Chưa làm': '', 'Chờ chạy': 'o', 'Đang chạy': 'v', 'Xong': 'g'};
  const k = syKanban({cols: G.board.map(([c, ts]) => ({t: c, cards: ts.map(([t, who, n]) => ({t, who: nm(who), ...(/^\d/.test(n) ? {due: n} : {note: n}), tags: [['', tone[c]]]}))}))}, tl, .6, .3);
  const page = h('div', 'at sj-bd', [h('div', 'sj-bh', [h('i', 'sj-bi'), h('b', 0, 'Bảng thử nghiệm – Nhà Thơm (mẫu)'), h('span', 'sy-sf'), h('span', 'sy-av', ['H', 'L', 'M'].map((w, i) => avatar(nm(w), [24, 200, 330][i], 24)))]), h('div', 'sj-bb', [k])]);
  syPick(tl, k.cards[3], 3.4, 4.3); syPick(tl, k.cards[4], 4.4, 5.4); syPick(tl, k.cards[1], 5.5, 0);
  return syOut(syWin('bangviec.example/nha-thom', page, 'Bảng thử nghiệm'), sc, tl, 7);
}

export const mocks = {sjSit, sjFunnel, sjDevice, sjWhy, sjHypo, sjMatrix, sjScore, sjBrief, sjVariant, sjCompare, sjDecision, sjBoard};
