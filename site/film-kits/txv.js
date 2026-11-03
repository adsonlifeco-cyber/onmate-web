// Film kit "txv": the screens of the digital-transformation video (one engagement of the made-up shop "Nhà Thơm (mẫu)", from orders copied by hand out of Zalo to the register of risks):
// the order sheet, the report of readiness in four areas, the whiteboard of the voices of the people who do the work, the inventory of tools, the map of where the data lives, the process of an order in lanes
// by person, the count of manual steps, the scores, the order of digitising, the roadmap by month, the dashboard of real use and the register of risks. Sample data from ST_SAMPLE.dx of film-universe.js;
// the windows are drawn, not real Google screens; the funnel of use is an assumed example ("ví dụ giả định"), never a promise. Built on the library kits sdoc, gdocs and atoms. Prefix pz-.
import {h} from '../film-kit.js';
import {ai, avatar} from './atoms.js';
import {gdoc, gwalk} from './gdocs.js';
import {syWin, syOut, syPick, syCount, syChip, syH, syP, syBox, syTbl, sySlides, syS, syBoard, syNote, syFrame, syGantt, syLanes} from './sdoc.js';
import {ST_SAMPLE} from '../film-universe.js';

export const deps = ['sdoc', 'gdocs', 'atoms'];

const D = ST_SAMPLE.dx, W = ST_SAMPLE.who;
// 'M' -> 'Mai'
const nm = k => W[k].split(' ').pop();
const sum = a => a.reduce((x, y) => x + y, 0);
const hue = k => ({H: 24, L: 200, M: 330})[k] ?? 0;
// a bar of facts laid over the bottom of a sheet
const strip = (tl, page, kids, t) => { const n = tl.at(h('div', 'pz-sum', kids), t); page.appendChild(n); return n; };
const stat = (v, text, tone = '') => h('span', 'pz-st ' + tone, [h('b', 0, String(v)), text]);

/* ---------- the situation: the order sheet that is copied by hand out of Zalo ---------- */
export function pzSit(sc, tl) {
  const rows = D.orders;
  const s = gwalk({name: 'nhathom-don-hang-tuan-41', tabs: ['Đơn tuần này', 'Ghi chú'], head: ['Ngày', 'Khách', 'Sản phẩm', 'Địa chỉ', 'Ghi chú'], rows, w: ['.7fr', '1fr', '1.8fr', '1.5fr', '1.1fr'], total: 11}, tl,
    [{t: 2.4, r: 0, c: 1, ref: 'B2', fx: rows[0][1]}, {t: 3.6, r: 1, c: 3, ref: 'D3', fx: ''}, {t: 4.7, r: 4, c: 4, ref: 'E6', fx: rows[4][4]}]);
  rows.forEach((o, i) => { const r = s.rows[i]; if (!o[3]) r.children[4].classList.add('pz-lo'); if (o[4]) r.children[5].classList.add('pz-lo'); });
  strip(tl, s.page, [stat(rows.filter(o => !o[3]).length, ' đơn thiếu địa chỉ', 'warn'), stat(1, ' đơn ghi hai lần', 'warn'), h('span', 0, 'Mỗi tuần chép tay từ Zalo sang bảng này')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the report of readiness: four areas graded 1 to 5 ---------- */
export function pzLevels(sc, tl) {
  const rows = D.level.map(([area, lv, what, verdict, tone], i) => {
    const t0 = 1.2 + i * .45, pips = Array.from({length: 5}, (_, k) => { const p = h('i'); if (k < lv) tl.on(p, t0 + .3 + k * .1, 'pz-f'); return p; });
    return tl.at(h('div', 'pz-lv', [h('b', 'pz-la', area), h('span', 'pz-pips' + (lv <= 2 ? ' lo' : ''), pips), h('span', 'pz-lw', [h('em', 0, `${lv} / 5`), h('small', 0, what)]), syChip(verdict, tone ? 'warn' : 'info')]), t0);
  });
  const box = tl.at(syBox('Mảng thấp nhất làm trước. Chưa cần mua công cụ mới.', 'info', 'info'), 5.9);
  const items = [tl.at(syH('Báo cáo mức sẵn sàng', 1), .3), tl.at(syP(`Bản nháp · ${W.H} chấm · ${W.L} đọc lại`, 'pz-meta'), .6), tl.at(syP('Chấm từ 1 (chưa có) đến 5 (đã quen).', 'pz-meta'), .9), tl.at(h('div', 'pz-lvs', rows), 1.0), box];
  const win = gdoc({name: 'Mức sẵn sàng – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/muc-san-sang'}, items);
  syPick(tl, rows[1], 3.4, 4.2); syPick(tl, rows[2], 4.3, 5.2); syPick(tl, rows[3], 5.3, 0); tl.mark(box, 6.3);
  return syOut(win, sc, tl, 7);
}

/* ---------- the whiteboard: what the people who do the work say ---------- */
export function pzVoice(sc, tl) {
  const FR = [[56, 46, 188, 300], [258, 46, 188, 300], [460, 46, 188, 300]], kids = [], notes = [], frames = [];
  D.voice.forEach(([label, tone, ns], i) => {
    const [x, y, w, hh] = FR[i];
    const fr = tl.at(syFrame(label, x, y, w, hh, tone), .3 + i * .2); frames.push(fr); kids.push(fr);
    ns.forEach(([text, who, col], j) => { const n = tl.at(syNote(text, col, nm(who), x + 12, y + 40 + j * 110, 164), 1.2 + notes.length * .4); notes.push(n); kids.push(n); });
  });
  const b = syBoard({name: 'Người làm nghĩ gì về công cụ mới – Nhà Thơm (mẫu)'}, kids);
  syPick(tl, notes[1], 4.0, 4.8); syPick(tl, notes[2], 4.9, 5.6); syPick(tl, notes[4], 5.7, 0); tl.on(frames[2], 6.3, 'cur');
  return syOut(b.win, sc, tl, 7);
}

/* ---------- the inventory of the tools: who keeps them and whether they are used ---------- */
export function pzInv(sc, tl) {
  const rows = D.tools.map(([t, use, k, n, st]) => [t, use, k ? W[k] : 'Chưa có', String(n), st]);
  const s = gwalk({name: 'nhathom-kiem-ke-cong-cu', tabs: ['Công cụ', 'Ghi chú'], head: ['Công cụ', 'Dùng để', 'Người giữ', 'Số người dùng', 'Tình trạng'], rows, w: ['1.8fr', '1.7fr', '1fr', '1fr', '1.3fr'], r: [3], total: 11}, tl,
    [{t: 2.6, r: 0, c: 0, ref: 'A2', fx: rows[0][0]}, {t: 3.8, r: 4, c: 4, ref: 'E6', fx: rows[4][4]}, {t: 4.9, r: 5, c: 2, ref: 'C7', fx: ''}]);
  D.tools.forEach(([t, use, k, n, st], i) => { const r = s.rows[i]; if (!k) r.children[3].classList.add('pz-lo'); if (/Ít dùng|Bỏ không/.test(st)) r.children[5].classList.add('pz-lo'); });
  strip(tl, s.page, [stat(D.tools.filter(t => /Ít dùng|Bỏ không/.test(t[4])).length, ' công cụ ít hoặc không dùng', 'warn'), stat(D.tools.filter(t => !t[2]).length, ' chưa có người giữ', 'warn')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the map of the data: how many places hold each kind ---------- */
export function pzMap(sc, tl) {
  const M = D.where;
  const hd = tl.at(h('div', 'pz-wr hd', [h('span'), M.cols.map(c => h('span', 'pz-c', c)), h('span', 'pz-c', 'Số nơi')]), 1.0);
  const rows = M.rows.map(([k, v], i) => { const n = sum(v); return tl.at(h('div', 'pz-wr', [h('b', 0, k), v.map(x => h('span', 'pz-c', x ? h('i', 'pz-dt') : null)), h('span', 'pz-c', h('em', 'pz-cn' + (n >= 3 ? ' hi' : ''), String(n)))]), 1.4 + i * .4); });
  const lead = tl.at(syP('Đơn hàng và báo cáo tuần nằm ở ba nơi: rất dễ lệch nhau.', 'pz-ld'), 4.8);
  const s = sySlides({name: 'Dữ liệu nằm ở đâu', slides: ['Công cụ', 'Dữ liệu', 'Quy trình'], active: 1, notes: 'Mỗi chấm là một nơi đang giữ loại dữ liệu đó.'},
    [syS('Dữ liệu · vẽ lại để hình dung', 'Mỗi loại dữ liệu nằm ở mấy nơi', [h('div', 'pz-wm', [hd, rows]), lead], 'pz-sx')]);
  syPick(tl, rows[1], 3.4, 4.2); syPick(tl, rows[4], 4.3, 0); tl.mark(lead, 5.6);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the process of an order, in lanes by person ---------- */
export function pzFlow(sc, tl) {
  const F = D.flow;
  const lanes = syLanes({lanes: F.lanes, steps: F.steps.map(([l, c, t, s, tone]) => ({l, c, t, s, tone})), cw: 107, lh: 84, lw: 60, bh: 54}, tl, 1.0, .5);
  const lg = tl.at(h('div', 'pz-lg', [h('span', 0, [h('i', 'pz-m1'), 'Làm tay']), h('span', 0, [h('i', 'pz-m2'), 'Chờ người khác']), h('span', 0, [h('i', 'pz-m0'), 'Việc thường'])]), .6);
  const box = tl.at(syBox('Hai bước làm tay, một chỗ chờ: đơn dừng lại khi chưa có địa chỉ.', 'warn', 'warn'), 5.7);
  const page = h('div', 'at pz-pj', [h('div', 'pz-ph', [h('i', 'pz-pi'), h('b', 0, 'Quy trình xử lý đơn – Nhà Thơm (mẫu)'), h('span', 'sy-sf'), h('span', 'sy-av', ['H', 'M', 'L'].map(k => avatar(nm(k), hue(k), 24)))]),
    h('div', 'pz-pb', [tl.at(h('div', 'pz-qn', 'Một đơn đi qua những ai? (hiện tại)'), .3), lg, lanes, box])]);
  syPick(tl, lanes.boxes[1], 3.4, 4.2); syPick(tl, lanes.boxes[2], 4.3, 5.1); syPick(tl, lanes.boxes[4], 5.2, 0); tl.mark(box, 6.2);
  return syOut(syWin('sodo.example/nha-thom', page, 'Sơ đồ'), sc, tl, 7);
}

/* ---------- the count of steps done by hand ---------- */
export function pzSteps(sc, tl) {
  const rows = D.steps.map(([name, n, man, wait]) => [h('b', 0, name), h('span', 'pz-dots', Array.from({length: n}, (_, i) => h('i', i < man ? 'pz-dm' : null))), `${man} / ${n}`, wait ? syChip(`${wait} chỗ chờ`, 'warn') : syChip('Không có', 'ok')]);
  const tb = syTbl(['Quy trình', 'Các bước', 'Làm tay', 'Điểm chờ'], rows, ['1.7fr', '1.4fr', '.8fr', '1.1fr'], 'pz-kv');
  const box = tl.at(syBox('Báo cáo tuần: cả năm bước đều làm tay. Đếm xong mới biết bắt đầu từ đâu.', 'warn', 'warn'), 5.8);
  const items = [tl.at(syH('Đếm bước làm tay', 1), .3), tl.at(syP(`Bản nháp · ${W.L} đếm · ${W.H} duyệt`, 'pz-meta'), .6), tl.at(syP('Ô cam là bước làm tay, ô xám là bước đã nằm trong công cụ.', 'pz-meta'), .9), tl.at(tb, 1.1), box];
  tb.trs.forEach((r, i) => tl.at(r, 1.5 + i * .4));
  const win = gdoc({name: 'Đếm bước làm tay – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/dem-buoc'}, items);
  syPick(tl, tb.trs[0], 3.4, 4.2); syPick(tl, tb.trs[1], 4.3, 5.2); syPick(tl, tb.trs[2], 5.3, 0); tl.mark(box, 6.3);
  return syOut(win, sc, tl, 7);
}

/* ---------- the scores: benefit, effort, risk, and the order that comes out ---------- */
export function pzScore(sc, tl) {
  const rows = D.score.map(([t, b, e, r, o]) => [t, String(b), String(e), r, o]);
  const s = gwalk({name: 'nhathom-cham-diem-so-hoa', tabs: ['Chấm điểm', 'Ghi chú'], head: ['Việc', 'Ích lợi', 'Công sức', 'Rủi ro', 'Thứ tự'], rows, w: ['2fr', '.8fr', '.9fr', '.8fr', '1.1fr'], total: 10}, tl,
    [{t: 2.4, r: 0, c: 0, ref: 'A2', fx: rows[0][0]}, {t: 3.6, r: 0, c: 4, ref: 'E2', fx: rows[0][4]}, {t: 4.7, r: 3, c: 3, ref: 'D5', fx: rows[3][3]}]);
  D.score.forEach(([t, b, e, r, o], i) => { const c = s.rows[i].children[5]; if (o === 'Làm trước') c.classList.add('pz-ok'); if (o === 'Để sau') c.classList.add('pz-lo'); });
  strip(tl, s.page, [h('span', 0, 'Thang 1 đến 3 (3 là nhiều)'), stat('3 ích lợi · 1 công sức', ' → làm trước', 'ok'), h('span', 0, `Người quyết: ${W.H}`)], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the order of digitising: what goes first, and what waits (it is not dropped) ---------- */
export function pzOrder(sc, tl) {
  const O = D.order;
  const ranked = O.ranked.map(([t, v, tone], i) => tl.at(h('div', 'pz-od ' + tone, [h('i', 'pz-on', String(i + 1)), h('b', 0, t), h('span', 'pz-ot', v)]), 1.2 + i * .45));
  const later = tl.at(h('div', 'pz-lt', [h('small', 0, 'CHƯA LÀM'), h('b', 0, O.later.t), h('span', 0, O.later.why), h('em', 0, O.later.note)]), 3.0);
  const lead = tl.at(syP('Việc ở ô “Chưa làm” không bị bỏ, chỉ chưa làm.', 'pz-ld'), 5.0);
  const s = sySlides({name: 'Thứ tự số hóa', slides: ['Chấm điểm', 'Thứ tự', 'Lộ trình'], active: 1, notes: 'Xem lại thứ tự sau mỗi giai đoạn; người quyết là chủ shop.'},
    [syS('Thứ tự · bản nháp để bàn', 'Làm gì trước, làm gì sau', [h('div', 'pz-ods', [h('div', 'pz-ol', ranked), later]), lead], 'pz-sx')]);
  syPick(tl, ranked[0], 3.6, 4.3); syPick(tl, later, 4.4, 0); tl.mark(lead, 5.6);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the roadmap by month: three phases and one review (a reference) ---------- */
export function pzRoad(sc, tl) {
  const R = D.road;
  const g = syGantt({weeks: R.months, now: 0, lw: 150, head: 'Giai đoạn', rows: R.rows.map(([t, s, f, l, tone]) => ({t, s, bars: [[f, l, tone, l === 1 ? 'Họp' : `${l} tháng`]]}))}, tl, 1.0, .4);
  const lead = tl.at(syP('Xong giai đoạn nào mới sang giai đoạn sau; mốc tham khảo, chưa phải lịch cố định.', 'pz-ld'), 4.8);
  const s = sySlides({name: 'Lộ trình số hóa', slides: ['Thứ tự', 'Lộ trình', 'Rủi ro'], active: 1, notes: 'Mỗi giai đoạn ghi rõ “xong khi nào”, để khỏi làm mãi không dừng.'},
    [syS('Lộ trình · ví dụ giả định', 'Ba giai đoạn trong sáu tháng', [h('div', 'pz-gw', [g]), lead], 'pz-sx')]);
  syPick(tl, g.rows[0], 3.4, 4.1); syPick(tl, g.rows[3], 4.2, 0); tl.mark(lead, 5.6);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the dashboard of real use: an assumed example ---------- */
export function pzUse(sc, tl) {
  const U = D.use, top = U[0][1];
  const tiles = U.map(([lab, v], i) => { const b = h('b', 0, '0'); syCount(tl, b, v, 1.3 + i * .35); return tl.at(h('div', 'pz-tl' + (i === 3 ? ' hi' : ''), [h('small', 0, lab), b, h('em', 0, i === 3 ? 'đang chạy thật' : 'quy trình')]), 1.2 + i * .35); });
  const rows = U.map(([lab, v], i) => tl.at(h('div', 'pz-br', [h('span', 0, lab), h('div', 'pz-bt', [h('i', 'pz-bb' + (i === 3 ? ' lo' : ''), null, {style: `width:${Math.round(v / top * 100)}%`}), h('b', 0, String(v))]), h('span', 'k', `${Math.round(v / top * 100)}%`)]), 3.0 + i * .3));
  const box = tl.at(syBox('Chạy trên công cụ chưa có nghĩa là được dùng thật.', 'warn', 'warn'), 5.6);
  const page = h('div', 'at pz-pj', [h('div', 'pz-ph', [h('i', 'pz-pi'), h('b', 0, 'Theo dõi số hóa – Nhà Thơm (mẫu)'), h('span', 'sy-sf'), syChip('Ví dụ giả định', 'info')]),
    h('div', 'pz-pb', [tl.at(h('div', 'pz-qn', 'Bao nhiêu việc đã đi tới dùng thật?'), .3), h('div', 'pz-tls', tiles), tl.at(h('div', 'pz-cd', [h('b', 'pz-ct', 'Còn lại sau mỗi bước, tính trên số đã kiểm kê'), rows]), 2.8), box])]);
  syPick(tl, tiles[2], 3.9, 4.6); syPick(tl, tiles[3], 4.7, 0); syPick(tl, rows[3], 5.0, 0); tl.mark(box, 6.1);
  return syOut(syWin('baocao.example/nha-thom', page, 'Theo dõi'), sc, tl, 7);
}

/* ---------- the register of risks ---------- */
export function pzRisk(sc, tl) {
  const tone = {Cao: 'bad', Vừa: 'warn'};
  const tb = syTbl(['Rủi ro', 'Mức', 'Người giữ', 'Cách giảm'], D.risk.map(([t, lv, k, how]) => [t, syChip(lv, tone[lv]), nm(k), how]), ['2fr', '.7fr', '.9fr', '1.7fr'], 'pz-kv');
  const box = tl.at(syBox('Dữ liệu khách là dữ liệu cá nhân: quy định xem bản hiện hành, và hỏi người có chuyên môn.', 'warn', 'warn'), 5.8);
  const items = [tl.at(syH('Sổ rủi ro', 1), .3), tl.at(syP(`Bản nháp · ${W.L} viết · ${W.H} duyệt`, 'pz-meta'), .6), tl.at(tb, .9), box];
  tb.trs.forEach((r, i) => tl.at(r, 1.3 + i * .4));
  const win = gdoc({name: 'Sổ rủi ro số hóa – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/so-rui-ro'}, items);
  syPick(tl, tb.trs[0], 3.5, 4.3); syPick(tl, tb.trs[1], 4.4, 5.2); syPick(tl, tb.trs[3], 5.3, 0); tl.mark(box, 6.3);
  return syOut(win, sc, tl, 7);
}

export const mocks = {pzSit, pzLevels, pzVoice, pzInv, pzMap, pzFlow, pzSteps, pzScore, pzOrder, pzRoad, pzUse, pzRisk};
