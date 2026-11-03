// Film kit "onpage": the screens of the Content SEO video, re-created in code: the Google results page of a customer's question, Search Console queries written as questions, the sheet of
// customer questions, the priority sheet, a brief, the editor of a website, an AI draft read by a person, the sheet read before publishing, the month calendar, the pages that need a
// rewrite, the sheet of updates and the Google Analytics report of landing pages. Sample data from SEO_SAMPLE.content of film-universe.js ("Nhà Thơm" is a made-up shop); every window says
// it is a re-creation, and nothing here promises a ranking: the point is what to write and how to read the numbers. Prefix op-.
import {h, callout, jar} from '../film-kit.js';
import {chrome, wrap} from './core.js';
import {ai} from './atoms.js';
import {gsheet, gdoc, gchip, gserp} from './gdocs.js';
import {scWin, head} from './sconsole.js';
import {SEO_SAMPLE} from '../film-universe.js';

export const deps = ['sconsole', 'gdocs', 'atoms'];

const S = SEO_SAMPLE, C = S.content, CALL = {right: '24px', bottom: '22px'};
const cell = (row, j) => row.children[j + 1];
const win = (url, body, tab) => chrome(url, h('div', 'at op-pg', body), 'op-win', tab);
const nfv = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const ANS = {'Chưa có bài': 'bad', 'Có, còn thiếu': 'warn', 'Đã có': 'ok'};
// the cell the cursor leaves is un-selected, the next one is selected
const pick = (tl, from, to, t) => { if (from) tl.on(from, t - .1, 'gone'); tl.on(to, t + .1, 'cur'); };

/* ---------- the customer's side: Google answers the question with a page of another shop; "Mọi người cũng hỏi" opens one more answer ---------- */
export function opAsk(sc, tl) {
  const Q = C.serp, sn = Q.snippet;
  const box = tl.at(h('div', 'op-an', [h('div', 'op-at', sn.text), h('div', 'gd-rh', [h('i', 'gd-fv', sn.name[0]), h('div', 'gd-ru', [h('b', 0, sn.name), h('span', 0, sn.url)])]), h('div', 'gd-rt', sn.title)]), .5);
  const qs = Q.ask.map(([q, a]) => h('div', 'op-qa', [h('div', 'op-qq', [h('span', 0, q), ai('down')]), h('div', 'op-aa', a)]));
  const pa = tl.at(h('div', 'op-pa', [h('span', 'op-ph', 'Mọi người cũng hỏi'), qs]), 1.3);
  const s = gserp({query: Q.query, count: Q.count}, [box, pa]);
  tl.go(box, 1.2, {px: .5, py: .4}); tl.mark(box, 1.5); tl.on(box, 3.1, 'off');
  tl.go(qs[0].firstChild, 3.6, {px: .4, click: true}); tl.on(qs[0], 3.7, 'open'); tl.mark(pa, 4.1);
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6, CALL)]);
}

/* ---------- Search Console: the queries written as a question, and which page Google shows for each ---------- */
export function opQueries(sc, tl) {
  const fc = h('span', 'sq-fc'); tl.type(fc, 'Truy vấn: regex bao lâu|cách|nên|không|nuôi', .3, 1.1);
  const rows = C.asks.map((q, i) => tl.at(h('div', 'op-rw', [h('div', 'op-q', [h('span', 'op-qt', q[0]), h('span', 'op-qp', 'Trang: ' + q[5])]),
    h('span', 'r', String(q[1])), h('span', 'r', nfv(q[2])), h('span', 'r', q[3]), h('span', 'r', q[4]), gchip(q[6], ANS[q[6]])]), 1.6 + i * .2));
  const hd = h('div', 'op-rw hd', [h('span', 0, 'Truy vấn hàng đầu'), ...['Lượt nhấp', 'Hiển thị', 'CTR', 'Vị trí'].map(t => h('span', 'r', t)), h('span', 'op-pw', 'Ghi chú ONMATE')]);
  const cur = (i, t, prev) => { tl.go(rows[i], t, {px: .3}); tl.on(rows[i], t + .1, 'cur'); if (prev != null) tl.on(rows[prev], t - .1, 'off'); };
  cur(0, 3.0); cur(1, 4.1, 0); cur(3, 5.2, 1); cur(4, 6.3, 3);
  return wrap([scWin('Kết quả tìm kiếm', [head('Hiệu suất trên Kết quả tìm kiếm'), h('div', 'sq-fl2', [...['Loại tìm kiếm: Web', 'Ngày: 3 tháng qua'].map(t => h('span', 0, t)), fc]), h('div', 'op-tb', [hd, rows])]),
    callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- the sheet of customer questions: a new line is typed, with where it was heard ---------- */
export function opQuestions(sc, tl) {
  const Q = C.questions, last = Q[4];
  const chip5 = tl.at(gchip(last[2], ANS[last[2]]), 6.3);
  const rows = [...Q.slice(0, 4).map(q => [q[0], q[1], gchip(q[2], ANS[q[2]]), q[3]]), ['', '', chip5, '']];
  const s = gsheet({name: 'nhathom-cau-hoi-khach', tabs: ['Câu hỏi', 'Nghe ở đâu'], ref: 'A2', fx: Q[0][0], w: ['minmax(0,1.5fr)', 'minmax(0,1.05fr)', '96px', 'minmax(0,1.6fr)'], r: [],
    head: ['Câu khách hỏi', 'Nghe ở đâu', 'Đã có bài?', 'Việc cần làm'], rows, total: 10});
  s.grid.classList.add('op-wr');
  const r = s.rows, ref = s.page.querySelector('.gd-ref'), fq = s.page.querySelector('.gd-fq');
  r.slice(0, 4).forEach((row, i) => tl.at(row, .3 + i * .2));
  tl.at(r[4], 3.9);
  tl.swap(ref, [{t: -1, text: 'A2'}, {t: 1.6, text: 'B2'}, {t: 3, text: 'D4'}, {t: 4, text: 'A6'}, {t: 5.5, text: 'B6'}, {t: 6.5, text: 'D6'}]);
  tl.swap(fq, [{t: -1, text: Q[0][0]}, {t: 1.6, text: Q[0][1]}, {t: 3, text: Q[2][3]}, {t: 4, text: ''}]);
  tl.go(cell(r[0], 1), 1.5, {px: .4, click: true}); pick(tl, null, cell(r[0], 1), 1.6);
  tl.go(cell(r[2], 3), 2.9, {px: .4, click: true}); pick(tl, cell(r[0], 1), cell(r[2], 3), 3);
  tl.go(cell(r[4], 0), 3.9, {px: .3, click: true}); pick(tl, cell(r[2], 3), cell(r[4], 0), 4);
  tl.type(cell(r[4], 0), last[0], 4.2, 1.2);
  tl.go(cell(r[4], 1), 5.4, {px: .3, click: true}); pick(tl, cell(r[4], 0), cell(r[4], 1), 5.5);
  tl.type(cell(r[4], 1), last[1], 5.7, .5);
  tl.go(cell(r[4], 3), 6.4, {px: .3, click: true}); pick(tl, cell(r[4], 1), cell(r[4], 3), 6.5);
  tl.type(cell(r[4], 3), last[3], 6.7, .6);
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.9, CALL)]);
}

/* ---------- which topic first: the order is filled in line by line, from how close the topic is to the products and to buying ---------- */
export function opPrio(sc, tl) {
  const P = C.prio, TONE = {'Làm trước': 'ok', 'Làm tiếp': 'info', 'Làm sau': 'muted'};
  const RULE = ['Gần sản phẩm cao, ý định mua cao, chưa có trang: làm trước', 'Gần sản phẩm cao, ý định mua cao, đã có trang: làm trước, xem lại nội dung', 'Vừa và thấp, đã có trang: làm tiếp',
    'Vừa và thấp, chưa có trang: làm tiếp', 'Thấp, thấp: làm sau'];
  const T = i => 1.9 + i * .85;
  const chips = P.map((r, i) => tl.at(gchip(r[4], TONE[r[4]]), T(i) + .2));
  const s = gsheet({name: 'nhathom-uu-tien-chu-de', tabs: ['Ưu tiên', 'Quy tắc'], ref: 'E2', fx: '', w: ['minmax(0,1.5fr)', '1fr', '1fr', '1fr', '98px'], r: [],
    head: ['Chủ đề', 'Gần sản phẩm', 'Ý định mua', 'Trang đã có', 'Thứ tự'], rows: P.map((r, i) => [r[0], r[1], r[2], r[3], chips[i]]), total: 9});
  s.grid.classList.add('op-wr');
  const r = s.rows, ref = s.page.querySelector('.gd-ref'), fq = s.page.querySelector('.gd-fq');
  r.forEach((row, i) => tl.at(row, .3 + i * .18));
  tl.swap(ref, [{t: -1, text: 'E2'}, ...P.map((_, i) => ({t: T(i), text: 'E' + (i + 2)}))]);
  tl.swap(fq, [{t: -1, text: ''}, ...RULE.map((x, i) => ({t: T(i), text: x}))]);
  P.forEach((_, i) => { tl.go(cell(r[i], 4), T(i) - .1, {px: .4, click: true}); pick(tl, i ? cell(r[i - 1], 4) : null, cell(r[i], 4), T(i)); });
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 5.8, CALL)]);
}

/* ---------- the brief: who reads, which page the article leads to, the headings and the questions to answer ---------- */
export function opBrief(sc, tl) {
  const B = C.brief;
  const f = B.rows.map(([l, v], i) => tl.at(h('div', 'op-fr', [h('span', 'op-fn', l), h('span', 'op-fv', v)]), .3 + i * .25));
  const hs = B.h2.map((t, i) => { const v = h('span', 'op-hv'); tl.type(v, t, 3.8 + i * .55, .5); return h('div', 'op-h2', [h('i', 'op-tg', 'H2'), v]); });
  const qi = B.ask.map((q, i) => tl.at(h('div', 'op-qi', '• ' + q), 6.2 + i * .3));
  const qs = h('div', 'op-qs', qi);
  const pe = tl.at(h('div', 'op-who', [h('span', 0, 'Người viết: ' + B.who[0]), h('span', 0, 'Người duyệt: ' + B.who[1]), h('span', 0, 'Duyệt trước ' + B.review), h('span', 0, 'Đăng ' + B.post)]), 1.2);
  tl.go(f[1], 1.4, {px: .5}); tl.mark(f[1], 1.5); tl.on(f[1], 2.5, 'off');
  tl.go(f[3], 2.6, {px: .5}); tl.mark(f[3], 2.7); tl.on(f[3], 3.7, 'off');
  tl.go(hs[1], 4.3, {px: .3}); tl.go(qi[0], 6.4, {px: .3}); tl.mark(qs, 6.6);
  return wrap([gdoc({name: 'Brief · ' + B.title}, [h('span', 'op-dh', 'Brief bài viết'), h('span', 'op-dt', B.title), pe, h('div', 'op-fs', f), h('span', 'op-sh', 'Dàn ý (H2)'), h('div', 'op-hs', hs),
    h('span', 'op-sh', 'Câu hỏi cần trả lời'), qs]), callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the editor of the website: the headline, the first lines that answer, the picture with its text, then the SEO frame with its lengths counted ---------- */
export function opEditor(sc, tl) {
  const E = C.editor, X = E.seo;
  const h1 = h('div', 'op-h1'); tl.type(h1, E.h1, .3, 1);
  const lead = h('div', 'op-p'); tl.type(lead, E.lead, 1.5, 1.8);
  const alt = h('span', 'op-av'), altBox = h('div', 'op-ai', [alt]); tl.type(alt, E.alt, 3.9, 1.1);
  const pic = tl.at(h('div', 'op-im', [h('div', 'op-pic', [jar(32)]), h('div', 'op-al', [h('span', 'op-an2', 'Văn bản thay thế'), altBox])]), 3.5);
  const sub = tl.at(h('div', 'op-h2e', E.h2), 5.2);
  const meter = (t, n, max) => { const m = h('i', 'op-mt', null, {style: `--w:${Math.round(n / max * 100)}%`}); tl.on(m, t, 'full'); return m; };
  const tv = h('span', 'op-tv'), tc = h('span', 'op-ct', '0/60'); tl.type(tv, X.title, 5.3, 1, tc, 60);
  const dv = h('span', 'op-tv'), dc = h('span', 'op-ct', '0/160'); tl.type(dv, X.desc, 6.5, 1.4, dc, 160);
  const sv = h('span', 'op-tv'); tl.type(sv, X.slug, 8, .6);
  const fld = (label, v, cls, c, mt) => { const box = h('div', 'op-si', [v]); return {box, el: h('div', 'op-sf ' + cls, [h('div', 'op-sl', [h('span', 0, label), c || null]), box, mt || null])}; };
  const f1 = fld('Tiêu đề SEO', tv, 'op-s2', tc, meter(6, X.title.length, 60)), f2 = fld('Mô tả SEO', dv, 'op-s4', dc, meter(7.7, X.desc.length, 160));
  const f3 = fld('Đường dẫn', sv, 'op-s2'), f4 = fld('Ảnh đại diện', h('span', 'op-tv', X.img), 'op-s1'); tl.at(f4.el, 8.9);
  const save = h('span', 'op-sv', 'Lưu nháp'); tl.on(save, 9.5, 'press');
  const st = h('span', 'op-st'); tl.swap(st, [{t: -1, text: 'Bản nháp'}, {t: 9.6, text: 'Đã lưu nháp'}]);
  const side = h('div', 'op-sd', [h('span', 'op-sdt', 'Khung SEO'), f1.el, f2.el, f3.el, f4.el]);
  const ed = h('div', 'op-ed', [h('div', 'op-mn', [h('div', 'op-tool', [...['B', 'I', 'H2'].map(t => h('span', 'op-tk', t)), ai('list'), ai('link'), ai('edit')]), h1, lead, pic, sub]), side]);
  tl.go(h1, .2, {px: .3, click: true}); tl.go(lead, 1.4, {px: .3, click: true}); tl.go(altBox, 3.8, {px: .3, click: true});
  tl.go(f1.box, 5.2, {px: .3, click: true}); tl.go(f2.box, 6.4, {px: .3, click: true}); tl.go(f3.box, 7.9, {px: .3, click: true}); tl.go(save, 9.1, {click: true});
  const top = h('div', 'op-top', [h('span', 'op-tn', 'Bài viết mới'), h('span', 'op-fl3'), st, save]);
  return wrap([win(E.url, [top, ed], 'Quản trị · Bài viết mới'), callout(sc.callout, tl, sc.callAt ?? 8.4, CALL)]);
}

/* ---------- a draft written with an AI tool, read by a person: three sentences are marked, commented, fixed and resolved; the fourth is fine ---------- */
export function opAi(sc, tl) {
  const D = C.draft, T0 = [1.4, 3.9, 6.4];
  let k = 0;
  const rows = D.parts.map((p, i) => {
    const sn = h('span', 'op-sn', p[1]);
    let card;
    if (p[2]) {
      const T = T0[k++];
      tl.on(sn, T, 'flag'); tl.swap(sn, [{t: -1, text: p[1]}, {t: T + 1.3, text: p[2]}]); tl.on(sn, T + 1.3, 'fixed');
      const st = h('span', 'op-gv'); tl.swap(st, [{t: -1, text: 'Giải quyết'}, {t: T + 2, text: 'Đã giải quyết'}]);
      card = tl.at(h('div', 'op-cm', [h('div', 'op-cu', [h('i', 'op-ca', 'BT'), h('span', 0, 'Biên tập')]), h('div', 'op-cn', p[3] + '. ' + p[4] + '.'), st]), T + .4);
      tl.on(card, T + 2, 'done');
      tl.go(sn, T - .3, {px: .3, click: true}); tl.go(st, T + 1.9, {click: true});
    } else {
      card = tl.at(h('div', 'op-cm ok2', [h('span', 'op-gv', 'Đã đọc: giữ nguyên')]), 8.5);
    }
    return h('div', 'op-ar', [tl.at(h('div', 'op-pr', [h('span', 'op-pl', p[0]), sn]), .3 + i * .22), card]);
  });
  return wrap([gdoc({name: D.name}, [h('span', 'op-dh', 'Bản nháp từ công cụ AI · đang đọc lại từng câu'), h('span', 'op-dt', D.name.replace('Bản nháp: ', '')), h('div', 'op-as', rows)]),
    callout(sc.callout, tl, sc.callAt ?? 7.8, CALL)]);
}

/* ---------- the sheet read before publishing: one line is fixed, one still waits for the owner, so the article is not published yet ---------- */
export function opCheck(sc, tl) {
  const K = C.check, FIX = 3.4;
  const chips = K.map(r => gchip(r[2], r[2] === 'Đạt' ? 'ok' : 'warn'));
  tl.swap(chips[1], [{t: -1, text: K[1][2]}, {t: FIX, text: 'Đạt'}]); tl.on(chips[1], FIX, 'op-fx');
  const s = gsheet({name: 'nhathom-kiem-tra-bai-viet', tabs: ['Kiểm tra'], ref: 'C3', fx: K[1][2], w: ['minmax(0,1.15fr)', 'minmax(0,2fr)', '98px', 'minmax(0,.9fr)'], r: [],
    head: ['Hạng mục', 'Câu tự kiểm tra', 'Kết quả', 'Người duyệt'], rows: K.map((r, i) => [r[0], r[1], chips[i], r[3]]), total: 8});
  s.grid.classList.add('op-wr');
  const r = s.rows, ref = s.page.querySelector('.gd-ref'), fq = s.page.querySelector('.gd-fq');
  r.forEach((row, i) => tl.at(row, .3 + i * .22));
  tl.swap(fq, [{t: -1, text: K[1][2]}, {t: FIX, text: 'Đạt'}, {t: 4.6, text: K[2][2]}]);
  tl.swap(ref, [{t: -1, text: 'C3'}, {t: 4.6, text: 'C4'}]);
  const bn = tl.at(h('div', 'op-bn', [h('i', 'op-bi', [ai('warn')]), h('span', 0, 'Chưa đăng: còn 1 mục chờ xác nhận')]), 5.6);
  s.page.appendChild(bn);
  tl.go(cell(r[1], 2), 1.4, {px: .4, click: true}); pick(tl, null, cell(r[1], 2), 1.5);
  tl.go(cell(r[2], 2), 4.5, {px: .4, click: true}); pick(tl, cell(r[1], 2), cell(r[2], 2), 4.6);
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 5.8, CALL)]);
}

/* ---------- the calendar of the month, in Google Calendar's look: a post per colour of state; click one and its card shows who writes, who reviews, by when ---------- */
export function opCal(sc, tl) {
  const K = C.cal, ST = {'Đã đăng': 0, 'Đang duyệt': 1, 'Đang viết': 2, 'Chờ người am hiểu': 3};
  const by = {}, evs = [];
  K.posts.forEach((p, k) => { by[p[0]] = k; });
  const cells = Array.from({length: 35}, (_, i) => {
    const d = i - K.first + 1, inM = d >= 1 && d <= K.days, label = inM ? d : d < 1 ? 30 + d : d - K.days;
    let ev = null;
    if (inM && by[d] != null) { const p = K.posts[by[d]]; ev = tl.at(h('div', 'op-ev op-e' + ST[p[2]], p[1]), .4 + by[d] * .25); evs[by[d]] = ev; }
    return h('div', 'op-dc' + (inM ? '' : ' out') + (d === K.today ? ' td' : ''), [h('span', 'op-dn', String(label)), ev]);
  });
  const day = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(t => h('span', 0, t));
  const lg = h('div', 'op-lg', Object.keys(ST).map(t => h('span', 'op-l' + ST[t], t)));
  const pop = (k, t, top) => { const p = K.posts[k]; return tl.at(h('div', 'op-pop', [h('div', 'op-pt', p[1]), h('div', 'op-ps', [h('i', 'op-pd op-e' + ST[p[2]]), h('span', 0, p[2])]),
    h('div', 'op-pr2', 'Người viết: ' + p[3]), h('div', 'op-pr2', 'Người duyệt: ' + p[4]), h('div', 'op-pr2', 'Hạn duyệt: ' + p[5])], {style: `left:178px;top:${top}px`}), t); };
  const p1 = pop(1, 2.3, 128), p2 = pop(2, 5, 206);
  tl.on(p1, 4.6, 'off');
  const bar = h('div', 'op-cb', [h('span', 'op-to', 'Hôm nay'), ai('down'), h('b', 'op-mo', K.month), h('span', 'op-fl3'), lg, h('span', 'op-vw', 'Tháng')]);
  tl.go(evs[1], 2, {px: .4, click: true}); tl.mark(evs[1], 2.1); tl.on(evs[1], 4.6, 'off');
  tl.go(evs[2], 4.7, {px: .4, click: true}); tl.mark(evs[2], 4.8);
  const grid = h('div', 'op-cg', [h('div', 'op-dw', day), h('div', 'op-gr', cells), p1, p2]);
  return wrap([win('calendar.google.com/calendar/u/0/r/month', [bar, grid], 'Google Lịch · Lịch nội dung'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- Search Console again, the pages tab: the old articles read from their numbers, with a note on each ---------- */
export function opLow(sc, tl) {
  const O = C.old, TONE = ['ok', 'warn', 'muted', 'bad'], T = i => 2.7 + i * 1.05;
  const fc = h('span', 'sq-fc'); tl.type(fc, 'Trang: regex /huong-dan|/tin-tuc', .3, 1);
  const notes = O.map((o, i) => tl.at(gchip(o[5], TONE[i]), T(i) + .2));
  const rows = O.map((o, i) => tl.at(h('div', 'op-rw lw', [h('span', 0, o[0]), h('span', 'r', nfv(o[1])), h('span', 'r', nfv(o[2])), h('span', 'r', o[3]), h('span', 'r', o[4]), notes[i]]), 1.5 + i * .2));
  const hd = h('div', 'op-rw lw hd', [h('span', 0, 'Trang hàng đầu'), ...['Lượt nhấp', 'Hiển thị', 'CTR', 'Vị trí'].map(t => h('span', 'r', t)), h('span', 'op-pw', 'Ghi chú ONMATE')]);
  const tabs = h('div', 'sq-tb', ['Truy vấn', 'Trang', 'Quốc gia', 'Thiết bị'].map((t, i) => h('span', i === 1 ? 'cur' : 0, t)));
  rows.forEach((r, i) => { tl.go(r, T(i), {px: .3}); tl.on(r, T(i) + .1, 'cur'); if (i) tl.on(rows[i - 1], T(i) - .1, 'off'); });
  return wrap([scWin('Kết quả tìm kiếm', [head('Hiệu suất trên Kết quả tìm kiếm'), h('div', 'sq-fl2', [...['Loại tìm kiếm: Web', 'Ngày: 3 tháng qua'].map(t => h('span', 0, t)), fc]), tabs, h('div', 'op-tb', [hd, rows]),
    tl.at(h('span', 'op-fn2', 'So với bài cùng nhóm, không dùng một ngưỡng cố định.'), 6.5)]), callout(sc.callout, tl, sc.callAt ?? 6.2, CALL)]);
}

/* ---------- the sheet of updates: a line is finished, its state and the date change ---------- */
export function opUpdate(sc, tl) {
  const O = C.old, DONE = 3, TONE = {'Đã làm': 'ok', 'Đang làm': 'warn', 'Không cần': 'muted', 'Chờ chủ cửa hàng': 'info'};
  const chips = O.map(o => gchip(o[7] === 'Đã làm' ? 'Đang làm' : o[7], o[7] === 'Đã làm' ? 'warn' : TONE[o[7]]));
  tl.swap(chips[0], [{t: -1, text: 'Đang làm'}, {t: DONE, text: 'Đã làm'}]); tl.on(chips[0], DONE, 'op-fx');
  const s = gsheet({name: 'nhathom-cap-nhat-bai-cu', tabs: ['Cập nhật', 'Đã làm'], ref: 'C2', fx: 'Đang làm', w: ['minmax(0,1.4fr)', 'minmax(0,1.7fr)', '112px', '72px'], r: [],
    head: ['Bài', 'Việc cần làm', 'Trạng thái', 'Ngày sửa'], rows: O.map((o, i) => [o[0], o[6], chips[i], '']), total: 8});
  s.grid.classList.add('op-wr');
  const r = s.rows, ref = s.page.querySelector('.gd-ref'), fq = s.page.querySelector('.gd-fq');
  r.forEach((row, i) => tl.at(row, .3 + i * .2));
  tl.swap(ref, [{t: -1, text: 'C2'}, {t: 1.6, text: 'B3'}, {t: 2.8, text: 'C2'}, {t: 3.9, text: 'D2'}, {t: 5.3, text: 'C5'}]);
  tl.swap(fq, [{t: -1, text: 'Đang làm'}, {t: 1.6, text: O[1][6]}, {t: 2.8, text: 'Đang làm'}, {t: DONE, text: 'Đã làm'}, {t: 3.9, text: ''}, {t: 5.3, text: O[3][7]}]);
  tl.go(cell(r[1], 1), 1.5, {px: .4, click: true}); pick(tl, null, cell(r[1], 1), 1.6);
  tl.go(cell(r[0], 2), 2.7, {px: .4, click: true}); pick(tl, cell(r[1], 1), cell(r[0], 2), 2.8);
  tl.go(cell(r[0], 3), 3.8, {px: .4, click: true}); pick(tl, cell(r[0], 2), cell(r[0], 3), 3.9);
  tl.type(cell(r[0], 3), O[0][8], 4, .5);
  tl.go(cell(r[3], 2), 5.2, {px: .4}); pick(tl, cell(r[0], 3), cell(r[3], 2), 5.3);
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 5.8, CALL)]);
}

/* ---------- Google Analytics 4, the landing pages of visits from search: sessions and key events per article, with a note on what to do ---------- */
export function opGa(sc, tl) {
  const O = C.old, ses = O.reduce((a, o) => a + o[9][0], 0), ev = O.reduce((a, o) => a + o[9][1], 0), T = i => 2.9 + i;
  const rate = (Math.round(ev / ses * 1000) / 10).toFixed(1).replace('.', ',') + '%';
  const fc = h('span', 'op-fc'); tl.type(fc, 'Kênh: Organic Search', .3, .8);
  const cards = tl.at(h('div', 'op-kp', [['Phiên', nfv(ses)], ['Sự kiện chính', nfv(ev)], ['Tỷ lệ sự kiện chính', rate]].map(([l, v]) => h('div', 'op-kc', [h('span', 'op-kl', l), h('b', 'op-kv', v)]))), 1);
  const notes = O.map((o, i) => tl.at(h('span', 'op-gn', o[9][3]), T(i) + .2));
  const rows = O.map((o, i) => tl.at(h('div', 'op-rw ga', [h('span', 0, o[0]), h('span', 'r', nfv(o[9][0])), h('span', 'r', String(o[9][1])), h('span', 'r', o[9][2]), notes[i]]), 1.8 + i * .2));
  const hd = h('div', 'op-rw ga hd', [h('span', 0, 'Trang đích'), ...['Phiên', 'Sự kiện chính', 'Tỷ lệ'].map(t => h('span', 'r', t)), h('span', 'op-pw', 'Ghi chú ONMATE')]);
  const nav = h('div', 'op-gv2', [ai('home'), ai('chart'), ai('people'), ai('list'), ai('gear')].map((n, i) => h('i', i === 1 ? 'cur' : 0, [n])));
  const main = h('div', 'op-gm', [h('div', 'op-gh', [h('b', 0, 'Trang đích'), h('span', 'op-fl3'), h('span', 'op-gd', 'Ngày: 3 tháng qua'), fc]), cards, h('div', 'op-tb', [hd, rows]),
    tl.at(h('span', 'op-fn2', 'Số trong Google Analytics và Search Console không khớp hoàn toàn: đọc xu hướng.'), 6.6)]);
  rows.forEach((r, i) => { tl.go(r, T(i), {px: .3}); tl.on(r, T(i) + .1, 'cur'); if (i) tl.on(rows[i - 1], T(i) - .1, 'off'); });
  return wrap([win('analytics.google.com/analytics/web/#/reports/landing-page', [h('div', 'op-gb', [nav, main])], 'Google Analytics'), callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

export const mocks = {opAsk, opQueries, opQuestions, opPrio, opBrief, opEditor, opAi, opCheck, opCal, opLow, opUpdate, opGa};
