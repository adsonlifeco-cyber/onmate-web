// Film kit "tdv": the screens of the digital-strategy video (one engagement of the made-up shop "Nhà Thơm (mẫu)", from eight channels that nobody sees as a whole to the roadmap and the calendar):
// the GA4 acquisition report, the sheet of the channels, the whiteboard of overlaps and gaps, the roles as four cards, the path of a customer in lanes, the table of hand-offs, the shared rules,
// the report after the names were agreed, the split of the effort, the hours per week, the roadmap and the calendar. Sample data from ST_SAMPLE.di of film-universe.js; the windows are drawn,
// not real Google screens; the shares are an assumed example ("ví dụ giả định"), never advice on a real budget. Built on the library kits sdoc, gdocs and atoms. Prefix sz-.
import {h, nf} from '../film-kit.js';
import {ai, avatar} from './atoms.js';
import {gdoc, gwalk} from './gdocs.js';
import {syWin, syOut, syPick, syCount, syChip, syH, syP, syBox, syTbl, sySlides, syS, syBoard, syNote, syFrame, syGantt, syLanes, syCal, syGa, syCardW} from './sdoc.js';
import {ST_SAMPLE} from '../film-universe.js';

export const deps = ['sdoc', 'gdocs', 'atoms'];

const D = ST_SAMPLE.di, W = ST_SAMPLE.who, CH = ST_SAMPLE.chan;
// 'M' -> 'Mai'
const nm = k => W[k].split(' ').pop();
const sum = a => a.reduce((x, y) => x + y, 0);
const hue = k => ({H: 24, L: 200, M: 330})[k] ?? 0;
const pc = x => String(x).replace('.', ',') + '%';
const kpi = (tl, label, v, t, fmt = nf) => { const b = h('b', 0, '0'); syCount(tl, b, v, t, fmt); return tl.at(h('div', 'sz-kp', [h('small', 0, label), b]), t - .1); };
// a bar of facts laid over the bottom of a sheet
const strip = (tl, page, kids, t) => { const n = tl.at(h('div', 'sz-sum', kids), t); page.appendChild(n); return n; };
const stat = (v, text, tone = '') => h('span', 'sz-st ' + tone, [h('b', 0, String(v)), text]);

/* ---------- the situation: GA4 acquisition, six groups of channels, nobody sees them as one picture ---------- */
export function szSit(sc, tl) {
  const sessions = sum(CH.map(c => c[1])), orders = sum(CH.map(c => c[2])), max = Math.max(...CH.map(c => c[1]));
  const rows = CH.map(([n, s, o], i) => tl.at(h('div', 'sz-br', [h('span', 0, n), h('div', 'sz-bt', [h('i', 'sz-bb', null, {style: `width:${Math.round(s / max * 100)}%`}), h('b', 0, nf(s))]), h('span', 'k', `${nf(o)} đơn`)]), 1.7 + i * .25));
  const an = tl.at(h('div', 'sz-an', [ai('info'), h('span', 0, [h('b', 0, `Chú thích · ${W.H}: `), '“Mình có tám kênh mà chưa ai nhìn được cả bức tranh.”'])]), 4.9);
  const g = syGa({title: 'Thu nạp › Tổng quan', chips: ['Nhóm kênh mặc định'], active: 1}, [tl.at(h('div', 'sz-qn', 'Khách đến từ đâu? (28 ngày, mẫu)'), .3),
    h('div', 'sz-kps', [kpi(tl, 'Phiên', sessions, .6), kpi(tl, 'Nhóm kênh', CH.length, .9), kpi(tl, 'Đơn', orders, 1.2)]), syCardW('Phiên theo nhóm kênh', [rows]), an]);
  syPick(tl, rows[0], 3.5, 4.2); syPick(tl, rows[2], 4.3, 5.0); syPick(tl, an, 5.3, 0); tl.mark(an, 5.9);
  return syOut(g.win, sc, tl, 7);
}

/* ---------- the sheet of the channels: who keeps which one ---------- */
export function szMap(sc, tl) {
  const rows = D.chan.map(([n, k, role, st]) => [n, k ? W[k] : 'Chưa có', role || 'Chưa có vai', st]);
  const s = gwalk({name: 'nhathom-kiem-ke-kenh-so', tabs: ['Kênh đang chạy', 'Ghi chú'], head: ['Kênh', 'Người giữ', 'Vai hiện tại', 'Tình trạng'], rows, w: ['1.7fr', '1.2fr', '1.3fr', '1fr'], total: 10}, tl,
    [{t: 2.4, r: 0, c: 1, ref: 'B2', fx: rows[0][1]}, {t: 3.7, r: 4, c: 1, ref: 'B6', fx: ''}, {t: 4.8, r: 6, c: 1, ref: 'B8', fx: ''}]);
  D.chan.forEach(([n, k, role, st], i) => {
    const r = s.rows[i];
    if (!k) r.children[2].classList.add('sz-lo');
    if (!role) r.children[3].classList.add('sz-lo');
    if (st !== 'Đang chạy') r.children[4].classList.add('sz-lo');
  });
  strip(tl, s.page, [stat(D.chan.filter(c => !c[1]).length, ' kênh chưa có người giữ', 'warn'), h('span', 0, 'Instagram còn chưa có vai')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the whiteboard: what overlaps, what is empty, what is clear ---------- */
export function szOverlap(sc, tl) {
  const FR = [[56, 46, 188, 330], [258, 46, 188, 330], [460, 46, 188, 330]], kids = [], notes = [], frames = [];
  D.gap.forEach(([label, tone, ns], i) => {
    const [x, y, w, hh] = FR[i];
    const fr = tl.at(syFrame(label, x, y, w, hh, tone), .3 + i * .2); frames.push(fr); kids.push(fr);
    ns.forEach(([text, who, col], j) => { const n = tl.at(syNote(text, col, nm(who), x + 12, y + 36 + j * 96, 164), 1.2 + notes.length * .35); notes.push(n); kids.push(n); });
  });
  const b = syBoard({name: 'Kênh nào làm trùng, kênh nào còn trống – Nhà Thơm (mẫu)'}, kids);
  syPick(tl, notes[1], 4.6, 5.4); syPick(tl, notes[3], 5.5, 0); tl.on(frames[1], 6.2, 'cur');
  return syOut(b.win, sc, tl, 7);
}

/* ---------- the roles as four cards, on a slide ---------- */
export function szStage(sc, tl) {
  const cards = D.roles.map(([role, sub, chans, tone], i) => tl.at(h('div', 'sz-rc ' + tone, [h('b', 0, role), h('small', 0, sub),
    h('div', 'sz-rcl', chans.map(c => { const k = D.chan.find(x => x[0] === c)[1]; return h('span', 'sz-rp' + (k ? '' : ' none'), [h('i', 0, c), h('em', 0, k ? nm(k) : 'chưa có người giữ')]); }))]), 1.2 + i * .4));
  const lead = tl.at(syP('Instagram chưa có vai: bàn lại, hoặc cân nhắc dừng.', 'sz-ld'), 5.2);
  const s = sySlides({name: 'Vai từng kênh số', slides: ['Kênh', 'Vai', 'Giai đoạn'], active: 1, notes: 'Một kênh có thể giữ nhiều vai, nhưng phải ghi rõ.'},
    [syS('Vai · bản nháp để bàn', 'Mỗi kênh một vai, mỗi vai một người giữ', [h('div', 'sz-rcs', cards), lead], 'sz-sx')]);
  syPick(tl, cards[0], 3.4, 4.2); syPick(tl, cards[3], 4.3, 0); tl.mark(lead, 5.8);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the path of a customer, in lanes: where the source is lost ---------- */
export function szPath(sc, tl) {
  const lanes = syLanes({lanes: D.path.lanes, steps: D.path.steps.map(([l, c, t, s, tone]) => ({l, c, t, s, tone})), cw: 86, lh: 50, lw: 48, bh: 42}, tl, 1.0, .5);
  const lead = tl.at(syP('Ô đỏ là chỗ khách đã đặt đơn mà chưa biết họ từ đâu tới.', 'sz-ld'), 5.0);
  const s = sySlides({name: 'Đường khách đi giữa các kênh', slides: ['Kênh', 'Đường đi', 'Bàn giao'], active: 1, notes: 'Mỗi lần khách đổi kênh là một điểm bàn giao.'},
    [syS('Đường đi · vẽ lại để hình dung', 'Từ lúc khách tìm tới lúc đặt đơn', [h('div', 'sz-lw', [lanes]), lead], 'sz-sx')]);
  syPick(tl, lanes.boxes[2], 3.4, 4.2); syPick(tl, lanes.boxes[3], 4.3, 5.0); syPick(tl, lanes.boxes[4], 5.1, 0); tl.mark(lead, 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the table of hand-offs: what goes along when the customer changes channel ---------- */
export function szHandoff(sc, tl) {
  const tone = {ok: 'ok', warn: 'warn', bad: 'bad'};
  const tb = syTbl(['Điểm bàn giao', 'Mang theo', 'Người giữ', 'Tình trạng'], D.handoff.map(([a, b, what, k, st, t]) => [[h('b', 0, a), h('em', 'sz-ar', ' → '), h('b', 0, b)], what, k ? nm(k) : '–', syChip(st, tone[t])]), ['1.8fr', '1.3fr', '.8fr', '1.35fr'], 'sz-kv');
  const box = tl.at(syBox('Khách không phải kể lại từ đầu khi sang kênh khác.', 'info', 'info'), 5.9);
  const items = [tl.at(syH('Điểm bàn giao giữa các kênh', 1), .3), tl.at(syP(`Bản nháp · ${W.L} viết · ${W.H} duyệt`, 'sz-meta'), .6), tl.at(tb, .9), box];
  tb.trs.forEach((r, i) => tl.at(r, 1.2 + i * .4));
  const win = gdoc({name: 'Điểm bàn giao – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/diem-ban-giao'}, items);
  syPick(tl, tb.trs[0], 3.6, 4.4); syPick(tl, tb.trs[2], 4.5, 5.3); syPick(tl, tb.trs[3], 5.4, 0); tl.mark(box, 6.3);
  return syOut(win, sc, tl, 7);
}

/* ---------- the three shared rules ---------- */
export function szRules(sc, tl) {
  const rl = D.rules.map(([t, s, ex], i) => tl.at(h('div', 'sz-rl', [h('i', 'sz-rn', String(i + 1)), h('div', 'sz-rt', [h('b', 0, t), h('small', 0, s)]), h('code', 'sz-ex', ex)]), 1.2 + i * .5));
  const box = tl.at(syBox('Ba quy tắc, mọi kênh dùng chung. Kênh mới vào cũng theo.', 'info', 'info'), 5.8);
  const items = [tl.at(syH('Nguyên tắc dùng chung', 1), .3), tl.at(syP(`Bản nháp · ${W.M} viết · ${W.H} duyệt`, 'sz-meta'), .6), tl.at(syH('Ba quy tắc', 2), .9), h('div', 'sz-rls', rl), box];
  const win = gdoc({name: 'Nguyên tắc dùng chung – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/nguyen-tac-chung'}, items);
  syPick(tl, rl[0], 3.4, 4.2); syPick(tl, rl[1], 4.3, 5.1); syPick(tl, rl[2], 5.2, 0); tl.mark(box, 6.2);
  return syOut(win, sc, tl, 7);
}

/* ---------- GA4: the acquisition report after the names were agreed ---------- */
export function szUtm(sc, tl) {
  const R = D.utm.rows, mx = Math.max(...R.map(r => r[2]));
  const head = tl.at(h('div', 'sz-ur hd', ['Nguồn / phương tiện', 'Phiên', 'Mua hàng', 'Nhãn'].map((x, i) => h('span', i === 2 ? 'k' : '', x))), 1.0);
  const rows = R.map(([sm, camp, s, b], i) => tl.at(h('div', 'sz-ur', [h('span', 'nm', [h('b', 0, sm), h('small', 0, camp)]), h('div', 'sz-bt', [h('i', 'sz-bb' + (b ? '' : ' lo'), null, {style: `width:${Math.max(3, Math.round(s / mx * 100))}%`}), h('b', 0, nf(s))]), h('span', 'k', String(b)), syChip(b ? 'Đúng quy tắc' : 'Chưa có nhãn', b ? 'ok' : 'warn')]), 1.4 + i * .35));
  const res = tl.at(h('div', 'sz-res', [ai('warn'), h('span', 0, [h('b', 0, `${R[3][2]} phiên`), ' chưa có nhãn: bài đăng nào còn thiếu đường dẫn gắn nguồn?'])]), 5.6);
  const g = syGa({title: 'Thu nạp › Lưu lượng truy cập', chips: ['Nguồn / phương tiện của phiên'], range: D.utm.range, active: 1}, [tl.at(h('div', 'sz-qn', 'Khách đến từ nguồn nào, bằng chiến dịch nào? (mẫu)'), .3), syCardW('Sau khi thống nhất cách đặt tên', [head, rows]), res]);
  syPick(tl, rows[0], 3.3, 4.1); syPick(tl, rows[3], 4.2, 0); tl.mark(rows[3].children[3], 4.7);
  return syOut(g.win, sc, tl, 7);
}

/* ---------- the split of the effort: even, or by role (an assumed example) ---------- */
export function szSplit(sc, tl) {
  const sp = D.split, none = D.chan.filter(c => !c[1]).length;
  const even = D.chan.map(([n, k], i) => tl.at(h('i', 'sz-sg e' + (k ? '' : ' none'), pc(sp.even)), 1.3 + i * .12));
  const byRole = sp.roles.map(([n, v], i) => tl.at(h('i', 'sz-sg r' + i, `${n} ${pc(v)}`, {style: `flex:${v}`}), 2.7 + i * .35));
  const lead = tl.at(syP(`Chia đều thì ${pc(none * sp.even)} rơi vào ${none === 2 ? 'hai' : none} kênh chưa có người giữ.`, 'sz-ld'), 5.0);
  const s = sySlides({name: 'Chia nguồn lực theo vai', slides: ['Trước', 'Sau', 'Cách tính'], active: 1, notes: 'Tỷ lệ thật do chủ shop chốt.'},
    [syS('Nguồn lực · ví dụ giả định', 'Chia theo việc kênh làm, không chia đều', [h('div', 'sz-sp', [h('small', 0, 'Chia đều · tám kênh'), h('div', 'sz-sgs', even)]), h('div', 'sz-sp', [h('small', 0, 'Chia theo vai'), h('div', 'sz-sgs', byRole)]), lead,
      tl.at(syP('Tỷ lệ thật do chủ shop chốt.', 'sz-ld'), 5.6)], 'sz-sx')]);
  syPick(tl, even[4], 3.6, 4.3); syPick(tl, even[6], 4.4, 5.1); syPick(tl, byRole[0], 5.2, 0); tl.mark(lead, 5.4);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the hours per week: by person and by channel (a reference) ---------- */
export function szHours(sc, tl) {
  const hr = D.hours, total = sum(hr.map(x => x[2])), mxh = Math.max(...hr.map(x => x[2]));
  const ppl = ['M', 'L', 'H'].map(k => [k, sum(hr.filter(x => x[1] === k).map(x => x[2])), hr.filter(x => x[1] === k).length]), mxp = Math.max(...ppl.map(p => p[1]));
  const pr = ppl.map(([k, v, n], i) => tl.at(h('div', 'sz-pr', [avatar(nm(k), hue(k), 24), h('span', 'nm', [h('b', 0, W[k]), h('small', 0, `${n} kênh`)]), h('div', 'sz-bt', [h('i', 'sz-bb' + (v === mxp ? ' hi' : ''), null, {style: `width:${Math.round(v / mxp * 100)}%`}), h('b', 0, `${v} giờ`)])]), 1.3 + i * .35));
  const cr = hr.map(([n, k, v], i) => tl.at(h('div', 'sz-cr', [h('span', 0, n), h('div', 'sz-bt', [h('i', 'sz-bb' + (v ? '' : ' lo'), null, {style: `width:${Math.round(v / mxh * 100)}%`}), h('b', 0, `${v} giờ`)])]), 1.5 + i * .2));
  const lead = tl.at(syP('Hai kênh 0 giờ là hai kênh chưa có người giữ.', 'sz-ld'), 5.2);
  const s = sySlides({name: 'Giờ làm mỗi tuần theo kênh', slides: ['Vai', 'Giờ làm', 'Lộ trình'], active: 1, notes: 'Giờ chỉ để tham khảo; chốt theo thời gian thật của từng người.'},
    [syS(`Nguồn lực · ${total} giờ mỗi tuần · ví dụ giả định`, 'Ai đang gánh bao nhiêu giờ', [h('div', 'sz-hs', [h('div', 'sz-hc', [h('b', 'sz-ct', 'Theo người'), pr]), h('div', 'sz-hc', [h('b', 'sz-ct', 'Theo kênh'), cr])]), lead], 'sz-sx')]);
  syPick(tl, pr[0], 3.4, 4.2); syPick(tl, cr[6], 4.4, 5.0); syPick(tl, cr[7], 5.0, 0); tl.mark(lead, 5.6);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the roadmap: eight weeks, three phases (dates are a reference) ---------- */
export function szRoadmap(sc, tl) {
  const R = D.road, g = syGantt({weeks: Array.from({length: R.weeks}, (_, i) => 'T' + (i + 1)), now: 0, lw: 176, head: 'Việc', rows: R.rows.map(([t, ph, f, l, tone]) => ({t, s: ph, bars: [[f, l, tone, `${l} tuần`]]}))}, tl, 1.0, .35);
  const box = tl.at(syBox('Mốc tham khảo, bắt đầu từ thứ Hai 12/10/2026. Làm xong giai đoạn nào mới sang giai đoạn sau.', 'info', 'info'), 5.6);
  const page = h('div', 'at sz-pj', [h('div', 'sz-ph', [h('i', 'sz-pi'), h('b', 0, 'Lộ trình kênh số – Nhà Thơm (mẫu)'), h('span', 'sy-sf'), h('span', 'sy-av', ['H', 'L', 'M'].map(k => avatar(nm(k), hue(k), 24)))]),
    h('div', 'sz-pb', [tl.at(h('div', 'sz-qn', 'Tám tuần, ba giai đoạn (tham khảo)'), .3), g, box])]);
  syPick(tl, g.rows[0], 3.4, 4.2); syPick(tl, g.rows[2], 4.3, 5.0); syPick(tl, g.rows[3], 5.1, 0); tl.mark(box, 6.2);
  return syOut(syWin('lotrinh.example/nha-thom', page, 'Lộ trình'), sc, tl, 7);
}

/* ---------- the calendar: dates of the first weeks and the monthly review ---------- */
export function szCal(sc, tl) {
  const cal = syCal(D.cal, tl, 1.0, .55);
  const page = h('div', 'at sz-cw', [cal]);
  syPick(tl, cal.evs[0], 3.6, 4.4); syPick(tl, cal.evs[2], 4.5, 5.3); syPick(tl, cal.evs[3], 5.4, 0); tl.mark(cal.evs[3], 5.9);
  return syOut(syWin('lich.example/nha-thom', page, 'Lịch'), sc, tl, 7);
}

export const mocks = {szSit, szMap, szOverlap, szStage, szPath, szHandoff, szRules, szUtm, szSplit, szHours, szRoadmap, szCal};
