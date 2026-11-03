// Film kit "tsv": the screens of the marketing-system video (one engagement of the made-up shop "Nhà Thơm (mẫu)", from three people who keep the work in their heads to a pack that a new person can use):
// the whiteboard of what each person carries, the five steps from a lead to a delivered order, the board of jobs that are running / missed / to ask, the sheet of who does and who approves,
// the page of one role with the load of the whole table, the procedure of the first Zalo message, the same procedure in lanes, the sheet of tools, how many jobs and people use each tool,
// the rhythm of the month, the hand-over pack and the page where a new person tries it. Sample data from ST_SAMPLE.sy of film-universe.js; the windows are drawn, not real Google screens;
// the load, the counts and the dates are an assumed example ("ví dụ giả định"). Built on the library kits sdoc, gdocs and atoms. Prefix zk-.
import {h} from '../film-kit.js';
import {ai, avatar} from './atoms.js';
import {gdoc, gwalk} from './gdocs.js';
import {syWin, syOut, syPick, syChip, syH, syP, syUl, syBox, syTbl, sySlides, syS, syBoard, syNote, syFrame, syKanban, syLanes, syCal} from './sdoc.js';
import {ST_SAMPLE} from '../film-universe.js';

export const deps = ['sdoc', 'gdocs', 'atoms'];

const D = ST_SAMPLE.sy, W = ST_SAMPLE.who;
// 'M' -> 'Mai', 'N' -> 'Người mới', '' -> 'Chưa có'
const nm = k => k === 'N' ? D.newbie : k ? W[k].split(' ').pop() : 'Chưa có';
const hue = k => ({H: 24, L: 200, M: 330, N: 150})[k] ?? 0;
// a bar of facts laid over the bottom of a sheet
const strip = (tl, page, kids, t) => { const n = tl.at(h('div', 'zk-sum', kids), t); page.appendChild(n); return n; };
const stat = (v, text, tone = '') => h('span', 'zk-st ' + tone, [h('b', 0, String(v)), text]);
// the shell of a planning tool
const project = (tl, name, q, kids) => h('div', 'at zk-pj', [h('div', 'zk-ph', [h('i', 'zk-pi'), h('b', 0, name), h('span', 'sy-sf'), h('span', 'sy-av', ['H', 'L', 'M'].map(k => avatar(nm(k), hue(k), 24)))]),
  h('div', 'zk-pb', [tl.at(h('div', 'zk-qn', q), .3), kids])]);

/* ---------- the situation: three people, three heads, one question each that nobody answers ---------- */
export function zkSit(sc, tl) {
  const FR = [[56, 46, 188, 330], [258, 46, 188, 330], [460, 46, 188, 330]], kids = [], notes = [], frames = [];
  D.head.forEach(([label, tone, ns], i) => {
    const [x, y, w, hh] = FR[i];
    const fr = tl.at(syFrame(label, x, y, w, hh, tone), .3 + i * .2); frames.push(fr); kids.push(fr);
    ns.forEach(([text, who, col], j) => { const n = tl.at(syNote(text, col, nm(who), x + 12, y + 36 + j * 96, 164), 1.2 + notes.length * .35); notes.push(n); kids.push(n); });
  });
  const b = syBoard({name: 'Ai giữ việc gì trong shop – Nhà Thơm (mẫu)'}, kids);
  syPick(tl, notes[2], 4.6, 5.3); syPick(tl, notes[5], 5.4, 6.0); syPick(tl, notes[8], 6.1, 0);
  return syOut(b.win, sc, tl, 7);
}

/* ---------- the five steps from a lead to a delivered order: how many jobs each has and who keeps them ---------- */
export function zkFlow(sc, tl) {
  const jobs = D.steps.reduce((s, x) => s + x[3], 0), kept = D.steps.reduce((s, x) => s + x[4], 0);
  const cards = D.steps.map(([ic, name, k, n, ok], i) => tl.at(h('div', 'zk-sc' + (!k ? ' none' : ok < n ? ' part' : ''), [h('span', 'zk-si', [ai(ic)]), h('b', 0, name), h('small', 0, `${ok}/${n} việc có người giữ`),
    h('em', 'zk-sk', k ? [avatar(nm(k), hue(k), 18), h('span', 0, nm(k))] : [h('span', 0, 'chưa có người giữ')])]), 1.2 + i * .45));
  const lead = tl.at(syP(`${kept} trong ${jobs} việc đã có người giữ; bước chăm sóc lại thì chưa có ai.`, 'zk-ld'), 5.0);
  const s = sySlides({name: 'Sơ đồ hệ thống – từ khách tới đơn', slides: ['Sơ đồ', 'Vai trò', 'Quy trình'], active: 0, notes: 'Mỗi bước ghi rõ ai giữ và bao nhiêu việc.'},
    [syS('Sơ đồ hệ thống · bản nháp để bàn', 'Từ lúc khách biết tới lúc khách mua lại', [h('div', 'zk-scs', cards), lead], 'zk-sx')]);
  syPick(tl, cards[1], 3.4, 4.2); syPick(tl, cards[4], 4.3, 0); tl.mark(lead, 5.8);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the board of jobs: running, missed, and the question of who ---------- */
export function zkMiss(sc, tl) {
  const tag = {g: 'g', o: 'r', b: 'v'};
  const kb = syKanban({cols: D.board.map(([t, tone, js]) => ({t, tone, cards: js.map(([n, k]) => ({t: n, who: nm(k), tags: [['', tag[tone]]]}))}))}, tl, 1.0, .35);
  const box = tl.at(syBox('Việc bị sót chưa phải lỗi của ai: chỉ là chưa có ai được giao.', 'warn', 'warn'), 5.4);
  const page = project(tl, 'Việc của shop – Nhà Thơm (mẫu)', 'Việc nào đang chạy, việc nào đang bị sót? (mẫu)', [h('div', 'zk-kb', [kb]), box]);
  syPick(tl, kb.cards[2], 3.4, 4.2); syPick(tl, kb.cards[3], 4.3, 5.0); syPick(tl, kb.cards[4], 5.1, 0);
  return syOut(syWin('bangviec.example/nha-thom', page, 'Bảng việc'), sc, tl, 7);
}

/* ---------- the sheet of roles: who does, who approves, who is told ---------- */
export function zkRaci(sc, tl) {
  const rows = D.raci.map(([job, d, a, t]) => [job, nm(d), a ? nm(a) : 'Chưa có', nm(t)]);
  const s = gwalk({name: 'nhathom-bang-vai-tro', tabs: ['Việc và vai trò', 'Ghi chú'], head: ['Việc', 'Người làm', 'Người duyệt', 'Người được báo'], rows, w: ['2fr', '1fr', '1fr', '1.2fr'], total: 9}, tl,
    [{t: 2.4, r: 0, c: 1, ref: 'B2', fx: rows[0][1]}, {t: 3.7, r: 3, c: 2, ref: 'C5', fx: rows[3][2]}, {t: 4.8, r: 4, c: 2, ref: 'C6', fx: ''}]);
  D.raci.forEach(([job, d, a], i) => { if (!a) s.rows[i].children[3].classList.add('zk-lo'); });
  strip(tl, s.page, [stat(D.raci.filter(r => !r[2]).length, ' việc chưa có người duyệt', 'warn'), h('span', 0, 'Người làm không tự duyệt việc của mình')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the page of one role, then the load of the whole table of twelve jobs ---------- */
export function zkRole(sc, tl) {
  const R = D.role, read = (k, d, a) => !k ? 'Cần gán' : d >= 6 ? 'Nhiều việc làm' : a >= 5 ? 'Duyệt nhiều' : 'Vừa';
  const tb = syTbl(['Người', 'Việc làm', 'Việc duyệt', 'Đọc'], D.load.map(([k, d, a]) => [k ? W[k] : 'Chưa có người', String(d), String(a), syChip(read(k, d, a), read(k, d, a) === 'Vừa' ? 'ok' : 'warn')]), ['1.5fr', '.9fr', '.9fr', '1.4fr'], 'zk-kv');
  const ul = tl.at(syUl([[h('b', 0, 'Giữ: '), R.keep.join('; ') + '.'], [h('b', 0, 'Không làm: '), R.not], [h('b', 0, 'Khi vắng: '), R.away]], 'zk-ul'), 1.2);
  const items = [tl.at(syH(`Trang vai trò: ${W[R.who]}`, 1), .3), tl.at(syP(`Bản nháp · ${W[R.by]} viết · ${W[R.ok]} duyệt`, 'zk-meta'), .6), ul, tl.at(syH('Cả bảng mười hai việc', 2), 2.0), tl.at(tb, 2.3)];
  tb.trs.forEach((r, i) => tl.at(r, 2.6 + i * .35));
  const win = gdoc({name: 'Vai trò – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/vai-tro'}, items);
  syPick(tl, tb.trs[0], 4.2, 4.9); syPick(tl, tb.trs[2], 5.0, 5.6); syPick(tl, tb.trs[3], 5.7, 0);
  return syOut(win, sc, tl, 7);
}

/* ---------- the procedure "a customer writes on Zalo for the first time", as a page ---------- */
export function zkSop(sc, tl) {
  const S = D.sop;
  const ln = S.lines.map((l, i) => tl.at(h('div', 'zk-ln', [h('i', 0, String(i + 1)), h('span', 0, l)]), 2.0 + i * .5));
  const box = tl.at(syBox('Xong khi: ' + S.done, 'ok', 'ok'), 5.4);
  const items = [tl.at(syH(S.title, 1), .3), tl.at(syP(`Bản nháp · ${W[S.by]} viết · ${W[S.ok]} duyệt`, 'zk-meta'), .6), tl.at(syH('Khi nào dùng', 2), .9), tl.at(syP(S.when), 1.2), tl.at(syH('Các bước', 2), 1.6), h('div', 'zk-lns', ln), box];
  const win = gdoc({name: 'Quy trình Zalo – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/quy-trinh-zalo'}, items);
  syPick(tl, ln[0], 3.9, 4.5); syPick(tl, ln[1], 4.6, 5.1); syPick(tl, ln[2], 5.2, 0); tl.mark(box, 6.0);
  return syOut(win, sc, tl, 7);
}

/* ---------- the same procedure in lanes: who does each step, and who checks it ---------- */
export function zkSteps(sc, tl) {
  const lane = {H: 0, M: 1, L: 2};
  const lanes = syLanes({lanes: ['Hạnh', 'Mai', 'Long'], steps: D.sop.rows.map(([t, who, , ap], i) => ({l: lane[who], c: i, t, s: `${nm(ap)} kiểm`})), cw: 110, lh: 60, lw: 48, bh: 46}, tl, 1.0, .5);
  const lead = tl.at(syP('Mỗi bước có một người làm và một người kiểm khác.', 'zk-ld'), 5.0);
  const s = sySlides({name: 'Quy trình Zalo vẽ thành sơ đồ', slides: ['Quy trình', 'Sơ đồ', 'Bước'], active: 1, notes: 'Người kiểm không phải người làm bước đó.'},
    [syS('Quy trình · vẽ lại để hình dung', 'Khách nhắn Zalo lần đầu, ai làm gì', [h('div', 'zk-lw', [lanes]), lead], 'zk-sx')]);
  syPick(tl, lanes.boxes[1], 3.4, 4.2); syPick(tl, lanes.boxes[2], 4.3, 5.0); syPick(tl, lanes.boxes[3], 5.1, 0); tl.mark(lead, 5.8);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the sheet of tools: who keeps the account, who is the back-up, who approves access ---------- */
export function zkStack(sc, tl) {
  const rows = D.tools.map(([t, use, k, b, ap]) => [t, use, nm(k), b ? nm(b) : 'Chưa có', nm(ap)]);
  const s = gwalk({name: 'nhathom-danh-sach-cong-cu', tabs: ['Công cụ', 'Ghi chú'], head: ['Công cụ', 'Dùng để', 'Người giữ tài khoản', 'Người dự phòng', 'Người duyệt quyền'], rows, w: ['1.6fr', '1.8fr', '1.2fr', '1.1fr', '1.2fr'], total: 9}, tl,
    [{t: 2.4, r: 0, c: 2, ref: 'C2', fx: rows[0][2]}, {t: 3.7, r: 1, c: 3, ref: 'D3', fx: ''}, {t: 4.8, r: 2, c: 3, ref: 'D4', fx: ''}]);
  D.tools.forEach(([, , , b], i) => { if (!b) s.rows[i].children[4].classList.add('zk-lo'); });
  strip(tl, s.page, [stat(D.tools.filter(t => !t[3]).length, ' công cụ chưa có người dự phòng', 'warn'), h('span', 0, 'Không ghi mật khẩu vào bảng này')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- how many jobs and how many people use each tool (an assumed example) ---------- */
export function zkUse(sc, tl) {
  const mx = Math.max(...D.use.map(u => u[1]));
  const rows = D.use.map(([t, j, p], i) => tl.at(h('div', 'zk-ur', [h('span', 'nm', t), h('div', 'zk-bt', [h('i', 'zk-bb' + (j === mx ? ' hi' : ''), null, {style: `width:${Math.round(j / mx * 100)}%`}), h('b', 0, `${j} việc`)]), h('span', 'k', `${p} người dùng`)]), 1.3 + i * .4));
  const top = D.use.reduce((a, b) => b[1] > a[1] ? b : a);
  const lead = tl.at(syP(`${top[0]} có ${top[1]} việc và ${top[2]} người dùng: quy tắc cho nó cần rõ nhất.`, 'zk-ld'), 5.0);
  const s = sySlides({name: 'Công cụ phục vụ bao nhiêu việc', slides: ['Công cụ', 'Việc', 'Người dùng'], active: 1, notes: 'Số liệu chỉ để bàn, chốt theo cách làm thật của shop.'},
    [syS('Công cụ · ví dụ giả định', 'Mỗi công cụ gánh bao nhiêu việc, bao nhiêu người', [h('div', 'zk-us', rows), lead], 'zk-sx')]);
  syPick(tl, rows[1], 3.4, 4.2); syPick(tl, rows[2], 4.3, 5.0); tl.mark(lead, 5.4);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the rhythm of the month: meeting on Monday, report on Friday, a system check at the end ---------- */
export function zkRhythm(sc, tl) {
  const cal = syCal(D.cal, tl, 1.0, .4);
  const lg = tl.at(h('div', 'zk-lg', [syChip('Họp đầu tuần 15 phút', 'warn'), syChip('Báo cáo tuần', 'ok'), syChip('Rà hệ thống cuối tháng', 'vi')]), 4.6);
  const page = h('div', 'at zk-cw', [cal, lg]);
  syPick(tl, cal.evs[0], 3.6, 4.3); syPick(tl, cal.evs[1], 4.4, 5.1); syPick(tl, cal.evs[7], 5.2, 0); tl.mark(cal.evs[7], 5.7);
  return syOut(syWin('lich.example/nha-thom', page, 'Lịch'), sc, tl, 7);
}

/* ---------- the hand-over pack: four documents, written, approved, tried by the new person ---------- */
export function zkPack(sc, tl) {
  const ic = ['dash', 'people', 'list', 'gear'];
  const tiles = D.hand.map(([doc, by, ok, tried, miss], i) => tl.at(h('div', 'zk-pt' + (miss ? ' miss' : ''), [h('span', 'zk-pn', [ai(ic[i])]), h('div', 'zk-px', [h('b', 0, doc), h('small', 0, `${nm(by)} viết · ${nm(ok)} duyệt`),
    syChip(tried === 'Đã làm' ? 'Người mới đã làm thử' : 'Người mới chưa làm thử', tried === 'Đã làm' ? 'ok' : 'warn'), miss ? h('em', 'zk-pm', miss) : null])]), 1.2 + i * .4));
  const lead = tl.at(syP('Gói bàn giao còn thiếu một thứ: người dự phòng cho công cụ.', 'zk-ld'), 5.0);
  const s = sySlides({name: 'Gói bàn giao hệ thống', slides: ['Gói', 'Thử', 'Sửa'], active: 0, notes: 'Mỗi tài liệu có người viết, người duyệt và một lần người mới thử.'},
    [syS('Bàn giao · bản nháp để bàn', 'Bốn tài liệu trong gói bàn giao', [h('div', 'zk-pts', tiles), lead], 'zk-sx')]);
  syPick(tl, tiles[0], 3.4, 4.2); syPick(tl, tiles[3], 4.3, 0); tl.mark(lead, 5.8);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the new person tries the pack: what worked, what they had to ask, what to fix ---------- */
export function zkTest(sc, tl) {
  const tone = {g: 'ok', o: 'warn', b: 'info'};
  const rows = D.trial.flatMap(([col, t, js]) => js.map(([job, who]) => [job, nm(who), syChip(col, tone[t])]));
  const tb = syTbl(['Việc thử', 'Ai làm', 'Kết quả'], rows, ['2.4fr', '1fr', '1.3fr'], 'zk-kv');
  const box = tl.at(syBox('Hai chỗ phải hỏi lại là hai chỗ tài liệu còn thiếu. Sửa xong mới coi là bàn giao.', 'warn', 'warn'), 5.6);
  const items = [tl.at(syH('Người mới thử làm theo tài liệu', 1), .3), tl.at(syP(`Bản nháp · ${W.M} ghi · ${W.H} duyệt`, 'zk-meta'), .6), tl.at(tb, .9), box];
  tb.trs.forEach((r, i) => tl.at(r, 1.2 + i * .4));
  const win = gdoc({name: 'Buổi thử bàn giao – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/thu-ban-giao'}, items);
  syPick(tl, tb.trs[0], 3.6, 4.3); syPick(tl, tb.trs[2], 4.4, 5.0); syPick(tl, tb.trs[3], 5.1, 5.7); syPick(tl, tb.trs[4], 5.8, 0);
  return syOut(win, sc, tl, 7);
}

export const mocks = {zkSit, zkFlow, zkMiss, zkRaci, zkRole, zkSop, zkSteps, zkStack, zkUse, zkRhythm, zkPack, zkTest};
