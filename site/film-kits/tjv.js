// Film kit "tjv": the screens of the customer-journey video (the road of one customer of the made-up shop "Nhà Thơm (mẫu)" from a post to the parcel at home: the three channels with a keeper each,
// the five stages, their start and end, the map of what the customer does / thinks / feels, where each cell comes from (numbers, words of customers, a guess), the six touchpoints, which one to work on first,
// where the visitors of one product page go next, six short interviews, three groups of customers, one action per stage and the board of the work). Sample data from ST_SAMPLE.jo of film-universe.js;
// the windows are drawn, not real tool screens; numbers of the interviews and every wait are an assumed example ("ví dụ giả định"), never a result or a forecast; the coach is only "Người đồng hành".
// Built on the library kits sdoc, gdocs and atoms. Prefix dl-.
import {h, nf} from '../film-kit.js';
import {ai, avatar} from './atoms.js';
import {gdoc, gwalk} from './gdocs.js';
import {syWin, syOut, syPick, syChip, syH, syP, syBox, syTbl, sySlides, syS, syBoard, syNote, syFrame, syAt, syKanban, syGa, syCardW} from './sdoc.js';
import {ST_SAMPLE} from '../film-universe.js';

export const deps = ['sdoc', 'gdocs', 'atoms'];

const D = ST_SAMPLE.jo, W = ST_SAMPLE.who;
// 'M' -> 'Mai', '' -> 'Chưa có'
const nm = k => k ? W[k].split(' ').pop() : 'Chưa có';
const hue = k => ({H: 24, L: 200, M: 330})[k] ?? 0;
const cap = s => s[0].toUpperCase() + s.slice(1);
// a bar of facts laid over the bottom of a sheet
const strip = (tl, page, kids, t) => { const n = tl.at(h('div', 'dl-sum', kids), t); page.appendChild(n); return n; };
const stat = (v, text, tone = '') => h('span', 'dl-st ' + tone, [h('b', 0, String(v)), text]);
// the shell of a planning tool
const project = (tl, name, q, kids) => h('div', 'at dl-pj', [h('div', 'dl-ph', [h('i', 'dl-pi'), h('b', 0, name), h('span', 'sy-sf'), h('span', 'sy-av', ['H', 'L', 'M'].map(k => avatar(nm(k), hue(k), 24)))]),
  h('div', 'dl-pb', [tl.at(h('div', 'dl-qn', q), .3), kids])]);
// the same keeper pill everywhere
const keeper = k => h('span', 'dl-kp', [avatar(nm(k), hue(k), 18), nm(k)]);
// all the nodes of one column light up, the cursor goes to the one at index `at`
const pickCol = (tl, nodes, at, go, off) => { syPick(tl, nodes[at], go, off); nodes.forEach((n, i) => { if (i !== at) { tl.on(n, go + .1, 'cur'); if (off) tl.on(n, off, 'off'); } }); };

/* ---------- the situation: three channels, one keeper each, and the road one customer walks over them ---------- */
export function dlSit(sc, tl) {
  const ICON = ['eye', 'chat', 'link'];
  const chans = D.chans.map(([c, k, what], i) => tl.at(h('div', 'dl-cn', [h('div', 'dl-cr', [h('span', 'dl-ci', [ai(ICON[i])]), h('div', 'dl-ct', [h('b', 0, c), h('small', 0, what)])]), h('span', 'dl-ck', [avatar(nm(k), hue(k), 20), nm(k) + ' giữ'])]), .8 + i * .35));
  const nodes = D.walk.map(([step, ch], i) => tl.at(h('div', 'dl-wk' + (ch ? '' : ' dl-no'), [h('b', 'dl-wn', String(i + 1)), h('span', 'dl-wt', step), ch ? syChip(ch, 'info') : syChip('Không kênh nào', 'bad')]), 2.2 + i * .45));
  const lab1 = tl.at(h('div', 'dl-lb', 'Ba kênh, ba người giữ'), .5), lab2 = tl.at(h('div', 'dl-lb', 'Một khách đi từ bài đăng đến lúc nhận gói'), 1.9);
  const box = tl.at(syBox(D.gap + ' Ba người giữ ba kênh, chưa ai giữ cả đường.', 'warn', 'warn'), 5.3);
  const page = project(tl, 'Các kênh – Nhà Thơm (mẫu)', 'Mỗi kênh một người giữ · dữ liệu mẫu', [lab1, h('div', 'dl-cs', chans), lab2, h('div', 'dl-ws', nodes), box]);
  syPick(tl, nodes[2], 3.9, 4.6); syPick(tl, nodes[4], 4.7, 0); tl.mark(box, 6.0);
  return syOut(syWin('thu.nhathom.example/kenh', page, 'Các kênh'), sc, tl, 7);
}

/* ---------- the five stages in a row, each with its keeper; the one nobody keeps stands out ---------- */
export function dlFlow(sc, tl) {
  const S = D.stages;
  const tiles = S.map(([st, ic, , , , , k], i) => tl.at(h('div', 'dl-ft' + (k ? '' : ' dl-nb'), [h('span', 'dl-fc', [ai(ic)]), h('b', 0, st), k ? keeper(k) : h('small', 0, 'Chưa có người giữ')]), 1.0 + i * .5));
  const back = tl.at(h('div', 'dl-rt', h('span', 0, 'Mua lần hai: quay về bước Mua')), 3.4);
  const box = tl.at(syBox('Nhận hàng chưa có người giữ: sau khi khách trả tiền, chưa ai nhìn tiếp.', 'warn', 'warn'), 5.2);
  const s = sySlides({name: 'Năm giai đoạn – Nhà Thơm (mẫu)', slides: ['Giai đoạn', 'Bản đồ', 'Điểm chạm'], active: 0, notes: 'Mỗi giai đoạn có một người giữ; chỗ chưa có thì ghi rõ.'},
    [syS('Giai đoạn · bản nháp để bàn', 'Khách đi qua năm giai đoạn', [h('div', 'dl-fg', [tiles, back]), box], 'dl-sx')]);
  syPick(tl, tiles[2], 3.9, 4.5); syPick(tl, tiles[3], 4.6, 0); tl.mark(box, 6.0);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the sheet of the five stages: when it starts, when it ends, the number of 28 days, who keeps it ---------- */
export function dlStages(sc, tl) {
  const rows = D.stages.map(([st, , from, to, num, , k]) => [st, from, to, num, nm(k)]);
  const s = gwalk({name: 'nhathom-giai-doan', tabs: ['Giai đoạn', 'Ghi chú'], head: ['Giai đoạn', 'Bắt đầu khi', 'Kết thúc khi', 'Số 28 ngày', 'Người giữ'], rows, w: ['1fr', '1.3fr', '1.3fr', '1fr', '.9fr'], total: 9}, tl,
    [{t: 2.4, r: 1, c: 3, ref: 'D3', fx: rows[1][3]}, {t: 3.7, r: 3, c: 3, ref: 'D5', fx: rows[3][3]}, {t: 4.8, r: 3, c: 4, ref: 'E5', fx: ''}]);
  D.stages.forEach(([, , , , num, , k], i) => { if (/^Chưa/.test(num)) s.rows[i].children[4].classList.add('dl-lo'); if (!k) s.rows[i].children[5].classList.add('dl-lo'); });
  strip(tl, s.page, [stat(D.stages.filter(x => /^Chưa/.test(x[4])).length, ` trên ${D.stages.length} giai đoạn chưa có số`, 'warn'), stat(D.stages.filter(x => !x[6]).length, ' chưa có người giữ', 'warn'), h('span', 0, 'Số lấy từ 28 ngày gần nhất')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- the map: what the customer does, thinks and feels at each stage, and how pleased they are ---------- */
export function dlMap(sc, tl) {
  const LAB = ['', 'Khách làm', 'Khách nghĩ', 'Khách thấy', 'Mức vui'];
  const cols = D.map.map(([st, d, , t, , f, , lv], i) => {
    const t0 = 1.0 + i * .4;
    return [tl.at(h('div', 'dl-mh', [ai(D.stages[i][1]), st]), t0), tl.at(h('div', 'dl-mc', d), t0 + .15), tl.at(h('div', 'dl-mc dl-mq', t), t0 + .3), tl.at(h('div', 'dl-mc dl-mf', f), t0 + .45),
      tl.at(h('div', 'dl-mv' + (lv ? '' : ' dl-lw'), [0, 1, 2, 3].map(j => h('i', j < lv ? 'dl-fi' : null))), t0 + .6)];
  });
  const kids = LAB.flatMap((l, r) => [h('span', 'dl-ml', l), ...cols.map(c => c[r])]);
  const s = sySlides({name: 'Bản đồ hành trình – Nhà Thơm (mẫu)', slides: ['Giai đoạn', 'Bản đồ', 'Điểm chạm'], active: 1, notes: 'Mỗi ô ghi lại điều khách nói hoặc làm, không phải điều shop mong.'},
    [syS('Bản đồ · bản nháp để bàn', 'Khách làm, nghĩ và thấy gì', [h('div', 'dl-mg', kids)], 'dl-sx')]);
  pickCol(tl, cols[1], 2, 4.0, 4.8); pickCol(tl, cols[3], 2, 4.9, 0); tl.mark(cols[3][3], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- where every cell of the map comes from: numbers, words of customers or a guess (one colour each) ---------- */
export function dlSrc(sc, tl) {
  const KIND = ['làm', 'nghĩ', 'thấy'];
  const cells = D.map.flatMap(([st, d, ds, t, ts, f, fs]) => [[st, 0, d, ds], [st, 1, t, ts], [st, 2, f, fs]]);
  const G = [['s', 'Từ số liệu', 'b', 54], ['k', 'Lời khách nói', 'g', 252], ['g', 'Chỉ đoán', 'o', 450]];
  const kids = [], byKey = {}, frames = {}; let k = 0;
  G.forEach(([key, label, tone, x]) => {
    const mine = cells.filter(c => c[3] === key), fr = tl.at(syFrame(`${label} · ${mine.length} ô`, x, 40, 186, 10 + Math.ceil(mine.length / 2) * 74, tone), .5 + G.findIndex(g => g[0] === key) * .2);
    frames[key] = fr; kids.push(fr);
    mine.forEach(([st, kind, text], j) => {
      const n = tl.at(syNote([h('b', 'dl-nk', `${st} · ${KIND[kind]}`), text], tone, null, x + 6 + (j % 2) * 90, 50 + Math.floor(j / 2) * 74, 84), 1.0 + (k++) * .17);
      byKey[st + '|' + kind] = n; kids.push(n);
    });
  });
  const box = syAt(tl.at(syBox('Ba ô đoán cần hỏi thêm khách trước khi dùng để quyết.', 'warn', 'warn'), 5.2), 54, 364, 420);
  kids.push(box);
  const b = syBoard({name: 'Nguồn của bản đồ – Nhà Thơm (mẫu)', sub: 'Buổi làm việc · 3 người đang xem'}, kids);
  syPick(tl, byKey['Mua|1'], 4.0, 4.7); syPick(tl, byKey['Quay lại|1'], 4.8, 0); tl.mark(box, 6.0);
  return syOut(b.win, sc, tl, 7);
}

/* ---------- the six touchpoints in one sheet: the stage, the keeper, is it counted, who starts, how many of six customers named it ---------- */
export function dlTouch(sc, tl) {
  const rows = D.touch.map(([t, st, k, num, who, n]) => [t, st, nm(k), num ? 'Có' : 'Chưa', who, `${n} trên 6`]);
  const s = gwalk({name: 'nhathom-diem-cham', tabs: ['Điểm chạm', 'Ghi chú'], head: ['Điểm chạm', 'Giai đoạn', 'Người giữ', 'Số đếm', 'Ai bắt đầu', 'Khách nhắc'], rows, w: ['1.5fr', '.9fr', '.8fr', '.7fr', '1.1fr', '.8fr'], total: 9}, tl,
    [{t: 2.4, r: 2, c: 5, ref: 'F4', fx: rows[2][5]}, {t: 3.7, r: 4, c: 2, ref: 'C6', fx: ''}, {t: 4.8, r: 4, c: 5, ref: 'F6', fx: rows[4][5]}]);
  D.touch.forEach(([, , k], i) => { if (!k) s.rows[i].children[3].classList.add('dl-lo'); });
  strip(tl, s.page, [stat(D.touch.filter(t => !t[2]).length, ` trên ${D.touch.length} chưa có người giữ`, 'warn'), stat(D.touch.filter(t => !t[3]).length, ` trên ${D.touch.length} chưa có số đếm`), h('span', 0, 'Khách nhắc: trong sáu người được hỏi')], 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- what to decide for each touchpoint: choose a keeper first, then count, keep, or leave for later ---------- */
export function dlPick(sc, tl) {
  const COLS = [['Chọn người giữ', 'dl-db'], ['Thêm số đếm', 'dl-di'], ['Giữ nguyên', 'dl-dk'], ['Để sau', 'dl-dn']], cards = {};
  const cols = COLS.map(([name, cls], c) => h('div', 'dl-dcol', [tl.at(h('div', 'dl-dh ' + cls, [name, h('em', 0, String(D.touch.filter(t => t[6] === name).length))]), .8 + c * .25),
    D.touch.filter(t => t[6] === name).map(([t, , k, , , n], i) => { const card = tl.at(h('div', 'dl-dc', [h('b', 0, t), h('small', 0, `${n} trên 6 khách nhắc`), k ? keeper(k) : syChip('Chưa có người giữ', 'bad')]), 1.7 + c * .4 + i * .3); cards[t] = card; return card; })]));
  const box = tl.at(syBox('Điểm chưa có người giữ thì chọn người trước, rồi mới làm tiếp.', 'warn', 'warn'), 5.3);
  const s = sySlides({name: 'Làm điểm chạm nào trước – Nhà Thơm (mẫu)', slides: ['Giai đoạn', 'Điểm chạm', 'Việc làm'], active: 1, notes: 'Mỗi điểm chạm một quyết định, ghi lại lý do.'},
    [syS('Điểm chạm · bản nháp để bàn', 'Làm điểm nào trước', [h('div', 'dl-dg', cols), box], 'dl-sx')]);
  syPick(tl, cards['Tin báo gói đã đi'], 3.8, 4.5); syPick(tl, cards['Zalo OA hỏi mùi'], 4.6, 5.2); tl.mark(box, 6.0);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- a report of paths in an analytics window: where the visitors of one product page go next ---------- */
export function dlPath(sc, tl) {
  const P = D.path, mx = Math.max(...P.next.map(n => n[1])), TONE = ['dl-xb', 'dl-xr', 'dl-xg', 'dl-xm'], fills = [];
  const rows = P.next.map(([where, n], i) => {
    const bf = h('i', 'dl-bf', null, {style: `width:${n / mx * 100}%`});
    fills.push(bf);
    return tl.at(h('div', 'dl-pr ' + TONE[i], [h('span', 'dl-pw', where), h('div', 'dl-pt', [bf]), h('b', 0, nf(n) + ' người')]), 1.8 + i * .45);
  });
  fills.forEach((b, i) => tl.on(b, 2.0 + i * .45, 'dl-gr'));
  const left = tl.at(h('div', 'dl-pn', [h('small', 0, 'Điểm bắt đầu'), h('b', 0, P.page), h('strong', 0, nf(P.users)), h('small', 0, 'người xem trong 28 ngày')]), .9);
  const spine = tl.at(h('div', 'dl-sp'), 1.5);
  const box = tl.at(syBox(`${P.next[1][1]} trên ${P.users} người rời shop sau trang này. Số liệu chưa nói vì sao.`, 'warn', 'warn'), 5.2);
  const g = syGa({title: 'Khám phá đường đi', chips: ['Bước kế tiếp']}, [syCardW(`Sau “${P.page}”, khách đi đâu`, [h('div', 'dl-px', [left, spine, h('div', 'dl-pl', rows)]), box], 'dl-gc')]);
  syPick(tl, rows[1], 3.9, 4.6); syPick(tl, rows[2], 4.7, 0); tl.mark(box, 6.0);
  return syOut(g.win, sc, tl, 7);
}

/* ---------- six short interviews written up: what customers ask, as dots of six; the number of the leavers comes from the data, not from them ---------- */
export function dlTalk(sc, tl) {
  const T = D.talk, TONE = {b: 'info', o: 'warn', r: 'bad'}, items = [tl.at(syH('Sáu cuộc nói chuyện ngắn', 1), .3), tl.at(syP(`Sáu khách đã mua · ${W.M} hỏi · ${W.H} duyệt · ví dụ giả định`, 'dl-meta'), .6)], rows = []; let k = 0;
  T.groups.forEach(([name, tn, list]) => {
    items.push(tl.at(h('div', 'dl-tg', [syChip(name, TONE[tn])]), 1.0 + k * .6));
    list.forEach(([what, n]) => {
      const dots = Array.from({length: T.people}, () => h('i', 'dl-dt')), t0 = 1.3 + k * .6;
      const row = tl.at(h('div', 'dl-tk', [h('span', 'dl-tw', what), n === null ? syChip('từ số liệu, không phải lời khách', 'vi') : [h('span', 'dl-dts', dots), h('b', 0, `${n} trên ${T.people}`)]]), t0);
      if (n !== null) dots.slice(0, n).forEach((d, j) => tl.on(d, t0 + .25 + j * .08, 'dl-fi'));
      rows.push(row); items.push(row); k++;
    });
  });
  const box = tl.at(syBox('Lời khách cho biết khách hỏi gì; còn vì sao rời thì chưa có câu trả lời.', 'warn', 'warn'), 4.9);
  items.push(box);
  const win = gdoc({name: 'Sáu cuộc nói chuyện – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/sau-cuoc-noi-chuyen'}, items);
  syPick(tl, rows[0], 3.5, 4.1); syPick(tl, rows[1], 4.2, 4.8); tl.mark(box, 5.8);
  return syOut(win, sc, tl, 7);
}

/* ---------- three groups of customers named by what they do; the group of one person is only a guess ---------- */
export function dlSeg(sc, tl) {
  const cards = D.seg.map(([g, n, ask, stuck, src], i) => tl.at(h('div', 'dl-sg dl-g' + i, [h('div', 'dl-sh', [h('b', 0, g), syChip(src === 'k' ? 'Lời khách' : 'Chỉ đoán', src === 'k' ? 'ok' : 'warn')]), h('span', 'dl-sn', [h('i', 'dl-gd'), `${n} trên ${D.talk.people} người`]), h('small', 0, 'Hay hỏi'), h('p', 0, ask), h('small', 0, 'Hay kẹt'), h('p', 0, stuck)]), 1.0 + i * .5));
  const ppl = tl.at(h('div', 'dl-pp', [D.seg.flatMap((s, g) => Array.from({length: s[1]}, () => h('i', 'dl-c' + g))), h('span', 0, `${D.talk.people} khách được hỏi`)]), 2.9);
  const box = tl.at(syBox('Nhóm một người chỉ là phỏng đoán, chưa dùng để quyết việc.', 'warn', 'warn'), 5.0);
  const s = sySlides({name: 'Nhóm khách – Nhà Thơm (mẫu)', slides: ['Điểm chạm', 'Nhóm khách', 'Việc làm'], active: 1, notes: 'Gọi nhóm theo việc khách làm; tuổi và nghề không giúp quyết việc ở đây.'},
    [syS('Nhóm khách · bản nháp để bàn', 'Ba nhóm khách, gọi theo việc họ làm', [h('div', 'dl-sgs', cards), ppl, box], 'dl-sx')]);
  syPick(tl, cards[1], 3.5, 4.2); syPick(tl, cards[2], 4.3, 0); tl.mark(box, 5.9);
  return syOut(s.win, sc, tl, 7);
}

/* ---------- one action for every stage in a document: the work, the keeper, the number to watch, was it counted before ---------- */
export function dlAct(sc, tl) {
  const rows = D.act.map(([st, work, k, num, c]) => [st, work, k ? keeper(k) : syChip('Chưa chọn', 'bad'), num, c ? syChip('Rồi', 'ok') : syChip('Chưa', 'warn')]);
  const tb = syTbl(['Giai đoạn', 'Việc làm', 'Người giữ', 'Số để xem', 'Đã đếm trước'], rows, ['.9fr', '1.4fr', '.9fr', '1.2fr', '.9fr'], 'dl-tbl');
  const box = tl.at(syBox('Nhận hàng chưa có người giữ và chưa có số đếm; chọn người trước khi bắt đầu.', 'warn', 'warn'), 5.0);
  const items = [tl.at(syH('Một việc cho mỗi giai đoạn', 1), .3), tl.at(syP(`${cap(W.M)} viết · ${W.H} duyệt · mỗi việc một số để xem sau`, 'dl-meta'), .6), tl.at(tb, .9), box];
  tb.trs.forEach((r, i) => tl.at(r, 1.3 + i * .45));
  const win = gdoc({name: 'Việc theo giai đoạn – Nhà Thơm (mẫu)', url: 'docs.google.com/document/d/viec-theo-giai-doan'}, items);
  syPick(tl, tb.trs[1], 3.6, 4.2); syPick(tl, tb.trs[3], 4.3, 4.9); tl.mark(box, 5.8);
  return syOut(win, sc, tl, 7);
}

/* ---------- the board of the work in a planning tool: waiting, doing, done; the job without a keeper waits ---------- */
export function dlBoard(sc, tl) {
  const cols = D.board.map(([t, tone, cards]) => ({t, tone, cards: cards.map(([st, work, k, when]) => ({t: st ? `${st}: ${work}` : work, who: k ? nm(k) : null, ...(/^[0-9]/.test(when) ? {due: when} : when ? {note: when} : {})}))}));
  const total = D.board.reduce((a, c) => a + c[2].length, 0), done = D.board[2][2].length;
  const kb = syKanban({cols}, tl, 1.0, .4);
  const box = tl.at(syBox('Việc “Tin báo gói đã đi” chờ chọn người giữ rồi mới bắt đầu.', 'warn', 'warn'), 4.9);
  const page = project(tl, 'Việc theo hành trình – Nhà Thơm (mẫu)', `${total} việc · ${total - done} đang mở, ${done} đã xong (ví dụ giả định)`, [kb, box]);
  syPick(tl, kb.cards[0], 3.4, 4.0); syPick(tl, kb.cards[1], 4.1, 0); tl.mark(box, 5.8);
  return syOut(syWin('thu.nhathom.example/viec', page, 'Bảng việc'), sc, tl, 7);
}

export const mocks = {dlSit, dlFlow, dlStages, dlMap, dlSrc, dlTouch, dlPick, dlPath, dlTalk, dlSeg, dlAct, dlBoard};
