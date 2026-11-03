// Film kit "cplan": the working side of Content Plan, re-created in code for the video of that name: a month of posts nobody planned, the goal of the month
// tied to a kind of post, the mix of pillars, the four-week calendar, the brief of one post, the approval board with a backup reviewer, the lead-up to a
// peak season and the reading at the end of the month. All data is sample data ("Nhà Thơm" is a made-up brand): the plan, the board and the figures come from
// SM_SAMPLE.plan of film-universe.js and every window carries a "dữ liệu mẫu" badge. These are illustrations of the work, not of any planning tool or of
// Meta Business Suite.
import {h, callout} from '../film-kit.js';
import {chrome, wrap} from './core.js';
import {ai, pill, kpis, donut, button, toast} from './atoms.js';
import {SM_SAMPLE, fmt} from '../film-universe.js';

export const deps = ['atoms'];

const S = SM_SAMPLE, M = S.month, P = S.plan;
const win = (url, body, tab) => chrome(url, h('div', 'at pn-pg', body), 'pn-win', tab);
const hd = (title, sub, right) => h('div', 'pn-hd', [h('b', 0, title), sub ? h('span', 'pn-sub', sub) : null, h('span', 'pn-fl'), right || null]);
const PH = {'Hữu ích': 150, 'Bán hàng': 340, 'Người thật': 30, 'Theo dịp': 255};
const pl = name => h('span', 'pn-pl', name, {style: `--h:${PH[name]}`});
const who = id => S.team.find(m => m.id === id);
const av = id => h('i', 'pn-av', id.toUpperCase(), {style: `--h:${{h: 330, l: 210, c: 160, p: 30}[id]}`});
const tip = (kids, cls = '') => h('div', 'pn-tip ' + cls, kids);
const ALL = P.weeks.flatMap(w => w.days.flat());
const count = name => ALL.filter(p => p[1] === name).length;
const dm = i => { const d = new Date(P.start[0], P.start[1] - 1, P.start[2] + i); return [d.getDate(), d.getMonth() + 1]; };
const dlabel = i => { const [d, m] = dm(i); return d === 1 || i === 0 ? `${d}/${m}` : String(d); };
const dnum = x => String(x).replace('.', ',');

/* ---------- the situation: a month of posts nobody planned ---------- */
const ADHOC = {2: ['Nến thơm mới về'], 3: ['Giảm giá cuối tuần', 'Hộp quà', 'Chào cả nhà'], 5: ['Ảnh sản phẩm'], 9: ['Xin chào các bạn'], 24: ['Khuyến mãi']};
export function cpAdhoc(sc, tl) {
  let k = 0;
  const cells = Array.from({length: 28}, (_, i) => {
    const d = 2 + i, posts = ADHOC[d] || [];
    const c = h('div', 'pn-dc' + (posts.length ? ' has' : ''), [h('span', 'pn-dn', String(d)), posts.map(t => tl.at(h('em', 'pn-ch grey', t), .8 + k++ * .42))]);
    if (d >= 10 && d <= 23) tl.on(c, 4.6 + (d - 10) * .06, 'gap');
    if (d === 3) tl.on(c, 3.4, 'crowd');
    return c;
  });
  const dows = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(t => h('span', 'pn-dw', t));
  const grid = h('div', 'pn-cal', [dows, cells]);
  const bub = tl.at(h('div', 'pn-bub', [ai('chat'), h('span', 0, 'Hôm nay đăng gì nhỉ?')]), 1.2);
  const flags = h('div', 'pn-flags', [['Dồn ba bài trong một ngày', 'warn', 3.6], ['Mười bốn ngày liền không có bài', 'bad', 4.9], ['Chưa rõ mỗi bài để làm gì', 'warn', 6.2]].map(([t, tone, at]) => tl.at(pill(t, tone), at)));
  const note = tl.at(tip([ai('warn'), h('span', 0, [h('b', 0, 'Đăng khi nhớ ra, rồi bỏ dở. '), 'Không ai biết tuần này cần bài gì, mỗi bài phục vụ việc gì.'])], 'warn'), 6.6);
  tl.go(cells[1], 3.7, {px: .5, py: .6}); tl.go(cells[12], 5.2, {px: .5, py: .5}); tl.go(note, 7, {px: .5});
  return wrap([win('quantri.nhathom.example › ke-hoach › lich-thang', [hd('Lịch tháng 11', 'Chưa có kế hoạch', bub), grid, flags, note], 'Lịch tháng 11'), callout(sc.callout, tl, sc.callAt ?? 7, {right: '30px', bottom: '40px'})]);
}

/* ---------- goal of the month → kind of post → the one figure to watch ---------- */
export function cpGoal(sc, tl) {
  const g = P.goals;
  const cards = g.map(([name], i) => {
    const c = h('div', 'pn-gc', [h('i', 'pn-rd'), h('div', 'pn-gt', [h('b', 0, name), h('small', 0, i === 0 ? 'Nhiều người biết tới Trang' : i === 1 ? 'Nhiều tin nhắn hỏi mua' : 'Khách cũ quay lại mua')])]);
    return tl.at(c, .4 + i * .35);
  });
  tl.on(cards[0], 1.8, 'sel'); tl.on(cards[0], 4.4, 'off'); tl.on(cards[1], 4.4, 'sel');
  const types = h('b', 'pn-ty', ''); tl.swap(types, [{t: -1, text: ''}, {t: 2.3, text: g[0][1]}, {t: 4.9, text: g[1][1]}]);
  const metric = h('b', 'pn-ty', ''); tl.swap(metric, [{t: -1, text: ''}, {t: 2.5, text: g[0][2]}, {t: 5.1, text: g[1][2]}]);
  const out = tl.at(h('div', 'pn-cd pn-out', [h('div', 'pn-ln', [h('small', 0, 'Loại bài cho mục tiêu'), types]), h('div', 'pn-ln', [h('small', 0, 'Chỉ số theo dõi'), metric])]), 1.9);
  const fn = [['Thấy bài', fmt.num(M.reach).replace('.', ',').replace(/^(\d+),(\d)\d\d$/, '$1,$2') + 'k người xem', 'Bài hữu ích, người thật'], ['Tương tác', M.engage + ' lượt', 'Bài hữu ích, người thật'], ['Nhắn tin', M.ask + ' tin hỏi mua', 'Bài bán hàng, hỏi đáp'], ['Đặt hàng', P.orders + ' đơn', 'Tư vấn, ưu đãi']];
  const rows = fn.map(([a, v, s], i) => { const r = h('div', 'pn-fr', [h('span', 'pn-fk', a), h('b', 0, v), h('small', 0, s), i === 3 ? pill('Chưa gắn đơn từ tin nhắn', 'warn') : null]); return tl.at(r, 1.2 + i * .35); });
  tl.on(rows[0], 2.2, 'hot'); tl.on(rows[0], 4.6, 'cool'); tl.on(rows[2], 4.8, 'hot');
  const chain = h('div', 'pn-cd pn-chain', [h('div', 'pn-mh', [h('b', 'pn-ct', 'Từ người xem đến tin nhắn hỏi mua'), h('small', 'pn-nt', 'Số mẫu')]), rows]);
  const note = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Mỗi tháng một mục tiêu chính. '), 'Bài nào không phục vụ mục tiêu nào thì bỏ khỏi lịch.'])]), 7.2);
  tl.go(cards[0], 2, {px: .4}); tl.go(cards[1], 4.4, {px: .4}); tl.go(rows[2], 5.2, {px: .6}); tl.go(note, 7.5, {px: .5});
  return wrap([win('quantri.nhathom.example › ke-hoach › muc-tieu', [hd('Mục tiêu → loại nội dung', 'Chọn mục tiêu của tháng'), h('div', 'pn-g2', [h('div', 'pn-col', [h('div', 'pn-gl', cards), out]), chain]), note], 'Mục tiêu tháng'), callout(sc.callout, tl, sc.callAt ?? 6, {right: '30px', bottom: '84px'})]);
}

/* ---------- the mix of pillars of the month, and the posts per week ---------- */
const PCOL = n => `hsl(${PH[n]} 58% 46%)`;
export function cpMix(sc, tl) {
  const k = kpis([{label: 'Bài trong tháng', to: ALL.length, delta: String(ALL.length - P.postsPrev), sub: 'so với tháng trước'}, {label: 'Đúng hạn duyệt', to: M.posts[0], delta: String(P.onTimePrev - M.posts[0]), up: false, sub: 'so với tháng trước'}, {label: 'Đã có brief', to: P.brief, delta: String(P.brief - P.briefPrev), sub: 'so với tháng trước'}], tl, .3, .25);
  const total = ALL.length;
  const parts = P.pillars.map(n => ({label: n, v: count(n), color: PCOL(n)}));
  const dn = donut({parts, center: {t: String(total), s: 'bài'}, size: 118}, tl, 1.4);
  const leg = h('div', 'pn-lg', P.pillars.map((n, i) => tl.at(h('div', 'pn-lr', [h('i', 0, null, {style: `background:${PCOL(n)}`}), h('b', 0, n), h('small', 0, count(n) + ' bài'), h('em', 0, Math.round(count(n) / total * 100) + '%')]), 1.8 + i * .3)));
  tl.on(leg.children[0], 6, 'hot');
  const left = tl.at(h('div', 'pn-cd', [h('div', 'pn-mh', [h('b', 'pn-ct', 'Tỷ lệ trụ cột'), h('small', 'pn-nt', 'Tháng này')]), h('div', 'pn-dw2', [h('div', 'pn-do', [dn]), leg])]), 1.2);
  const cols = P.weeks.map((w, wi) => {
    const posts = w.days.flat(), segs = P.pillars.map(n => ({n, c: posts.filter(p => p[1] === n).length})).filter(s => s.c);
    return tl.at(h('div', 'pn-wc', [h('em', 0, String(posts.length)), h('div', 'pn-wb', segs.map(s => h('i', 0, s.c > 1 ? String(s.c) : '', {style: `--h:${PH[s.n]};height:${s.c * 15}px`}))), h('small', 0, 'Tuần ' + (wi + 1))]), 3.4 + wi * .35);
  });
  const right = tl.at(h('div', 'pn-cd', [h('div', 'pn-mh', [h('b', 'pn-ct', 'Bài theo tuần'), h('small', 'pn-nt', 'Số mẫu')]), h('div', 'pn-wk', cols)]), 3.2);
  const note = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Tỷ lệ mẫu để bắt đầu. '), 'Mỗi tháng chỉnh theo bài nào được hỏi và nhắn nhiều.'])]), 7);
  tl.go(leg.children[0], 5.8, {px: .5}); tl.go(cols[2], 6.6, {px: .5, py: .6}); tl.go(note, 7.4, {px: .5});
  return wrap([win('quantri.nhathom.example › ke-hoach › ty-le-tru-cot', [hd('Tỷ lệ trụ cột nội dung', 'Tháng này'), k, h('div', 'pn-g2 m', [left, right]), note], 'Tỷ lệ trụ cột'), callout(sc.callout, tl, sc.callAt ?? 8, {right: '30px', bottom: '84px'})]);
}

/* ---------- the four-week calendar: one theme a week, one main post, the rest follow ---------- */
export function cpWeek(sc, tl) {
  const rows = P.weeks.map((w, wi) => {
    const cells = w.days.map((posts, di) => {
      const idx = wi * 7 + di;
      return h('div', 'pn-wd' + (posts.length ? ' has' : ''), [h('span', 'pn-dn', dlabel(idx)), posts.map(([t, p, main]) => h('em', 'pn-ch' + (main ? ' main' : ''), [main ? ai('star') : null, t], {style: `--h:${PH[p]}`}))]);
    });
    const row = h('div', 'pn-wr', [h('div', 'pn-wl', [h('b', 0, 'Tuần ' + (wi + 1)), h('small', 0, w.theme)]), cells]);
    row.cells = cells;
    return tl.at(row, .4 + wi * .9);
  });
  const mains = rows.map(r => r.querySelector('.pn-ch.main'));
  mains.forEach((m, i) => tl.on(m, 4.6 + i * .6, 'ring'));
  const leg = h('div', 'pn-leg', [...P.pillars.map(pl), tl.at(h('span', 'pn-st', [ai('star'), 'Bài chính của tuần']), 4.4)]);
  const note = tl.at(tip([ai('calendar'), h('span', 0, [h('b', 0, 'Mỗi tuần một chủ đề chính, bài phụ bám theo. '), 'Dễ nhớ, dễ làm đều, người làm mở lịch ra là biết việc.'])]), 7.8);
  tl.go(rows[0].cells[1], 1.3, {px: .5, py: .6}); tl.go(rows[1].cells[5], 5.8, {px: .5, py: .6}); tl.go(rows[3].cells[1], 7, {px: .5, py: .6}); tl.go(note, 8.2, {px: .5});
  return wrap([win('quantri.nhathom.example › ke-hoach › lich-4-tuan', [hd('Lịch bốn tuần', '30/11 – 27/12 · ' + ALL.length + ' bài', leg), h('div', 'pn-dows', ['Tuần', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(t => h('span', 0, t))), h('div', 'pn-wks', rows), note], 'Lịch bốn tuần'), callout(sc.callout, tl, sc.callAt ?? 6.6, {right: '30px', bottom: '84px'})]);
}

/* ---------- the brief of one post: six lines and what is still missing ---------- */
export function cpBrief(sc, tl) {
  const b = P.brief1;
  const li = t => h('li', 0, t);
  const q = h('span', 0, ''); tl.swap(q, [{t: -1, text: b.cta}, {t: 7.9, text: 'Hỏi: bạn đốt nến lúc nào? ' + b.cta}]);
  const bk = h('span', 'pn-bk', ''); tl.swap(bk, [{t: -1, text: 'Chưa ghi'}, {t: 8.5, text: 'Anh Long'}]); tl.on(bk, 8.5, 'ok');
  const lines = [
    ['Mục tiêu', h('span', 0, b.goal)], ['Trụ cột', pl(b.pillar)], ['Định dạng', h('span', 0, b.format)], ['Ý chính', h('ul', 0, b.points.map(li))], ['Lời mời', q],
    ['Người làm', h('span', 0, [b.who + ' · Duyệt: ' + b.approver + ' · hạn ' + b.due])], ['Dự phòng', bk]
  ].map(([k, v], i) => tl.at(h('div', 'pn-bl' + (i === 6 ? ' bk' : ''), [h('span', 'pn-k', k), h('div', 'pn-bv', [v])]), i === 6 ? 7.6 : .5 + i * .6));
  const card = h('div', 'pn-cd pn-bf', [h('div', 'pn-mh', [h('b', 'pn-ct', 'Brief: ' + b.title), pill('Đã lưu', 'ok')]), lines]);
  const score = h('b', 'pn-sc', ''); tl.swap(score, [{t: -1, text: String(b.score)}, {t: 8.7, text: String(b.scoreFixed)}]);
  const items = [['Có mục tiêu đo được', 1, 4.4], ['Chỉ một ý chính', 1, 4.9], ['Chưa có ảnh', 0, 5.4], ['Chưa ghi người duyệt dự phòng', 0, 5.9]].map(([t, okk, at], i) => {
    const c = h('div', 'pn-ci ' + (okk ? 'ok' : 'warn'), [h('i', 'pn-cb', okk ? [ai('ok')] : [ai('warn', 'w'), ai('ok', 'o')]), h('span', 0, t)]);
    if (i === 3) { tl.on(c, 8.5, 'fixed'); const sp = c.querySelector('span'); tl.swap(sp, [{t: -1, text: t}, {t: 8.5, text: 'Đã ghi người duyệt dự phòng'}]); }
    return tl.at(c, at);
  });
  const rate = tl.at(h('div', 'pn-cd pn-rt', [h('div', 'pn-rh', [score, h('small', 0, '/ 100'), h('span', 0, 'Brief đủ ý')]), h('small', 'pn-nt', 'Số mẫu, để người làm tự kiểm trước khi gửi duyệt'), items]), 4.1);
  const cm = tl.at(h('div', 'pn-cm', [h('i', 'pn-av', 'H', {style: '--h:330'}), h('div', 0, [h('b', 0, 'Chị Hạnh'), h('span', 0, 'Thêm câu hỏi cuối bài để khách dễ trả lời.')])]), 6.6);
  tl.go(card, 1.2, {px: .5, py: .3}); tl.go(items[2], 5.6, {px: .4}); tl.go(cm, 7, {px: .4}); tl.go(lines[5], 7.7, {px: .6}); tl.go(items[3], 8.5, {px: .4});
  return wrap([win('quantri.nhathom.example › ke-hoach › brief-bai', [hd('Brief bài viết', 'Tuần 2 · bài ' + b.pillar.toLowerCase()), h('div', 'pn-g2 b', [card, h('div', 'pn-col', [rate, cm])])], 'Brief bài viết'), callout(sc.callout, tl, sc.callAt ?? 3.4, {right: '30px', bottom: '30px'})]);
}

/* ---------- the approval board: a due time, a backup reviewer and a post that can step in ---------- */
export function cpApprove(sc, tl) {
  const cardOf = ([t, d, o], cls = '') => h('div', 'pn-kc ' + cls, [h('b', 0, t), h('div', 'pn-km', [av(o), h('small', 0, d)])]);
  const cols = P.board.map(([name, list]) => {
    const body = h('div', 'pn-kb', list.map(c => cardOf(c)));
    const cnt = h('em', 0, ''); tl.swap(cnt, [{t: -1, text: String(list.length)}, ...(name === 'Chờ duyệt' ? [{t: 7.2, text: '1'}] : name === 'Đã hẹn giờ' ? [{t: 7.2, text: '2'}] : [])]);
    const col = h('div', 'pn-kcol', [h('div', 'pn-kh', [h('b', 0, name), cnt]), body]);
    col.body = body;
    return col;
  });
  cols.forEach((c, i) => tl.at(c, .3 + i * .3));
  const ci = P.board.findIndex(c => c[0] === 'Chờ duyệt'), di = P.board.findIndex(c => c[0] === 'Đã hẹn giờ');
  const over = cols[ci].body.children[0];
  const det = over.querySelector('small');
  const tag = h('span', 'pn-due', ''); tl.swap(tag, [{t: -1, text: ''}, {t: 3, text: 'Còn 1 giờ'}, {t: 4.6, text: 'Quá hạn 17:00'}, {t: 6.2, text: 'Anh Long duyệt'}]);
  over.appendChild(tag); tl.on(over, 3, 'warn'); tl.on(over, 4.6, 'bad'); tl.on(over, 6.2, 'swap');
  tl.swap(det, [{t: -1, text: 'Chị Hạnh · hạn 17:00'}, {t: 6.2, text: 'Người dự phòng: Anh Long'}]);
  const done = tl.at(cardOf(['Ra mắt bộ quà cuối năm', 'T5 · 19:00', 'l'], 'ok'), 7.2);
  cols[di].body.appendChild(done); tl.on(over, 7.2, 'gone');
  const rule = tl.at(h('div', 'pn-rule', [ai('people'), h('span', 0, [h('b', 0, 'Quá hạn duyệt thì người dự phòng nhận việc. '), 'Bài vẫn lên lịch đúng giờ.'])]), 5.2);
  const spare = tl.at(h('div', 'pn-spare', [pill('Bài thay thế', 'info'), h('span', 0, 'Cách cất nến · đã duyệt sẵn'), h('small', 0, 'Đăng thay nếu bài chính chưa kịp duyệt')]), 8.2);
  tl.go(over, 3.3, {px: .5, py: .5}); tl.go(rule, 5.5, {px: .4}); tl.go(done, 7.5, {px: .5, py: .5}); tl.go(spare, 8.6, {px: .4});
  return wrap([win('quantri.nhathom.example › ke-hoach › duyet-bai', [hd('Quy trình duyệt bài', 'Tháng này'), h('div', 'pn-kan', cols), rule, spare], 'Quy trình duyệt bài'), callout(sc.callout, tl, sc.callAt ?? 6.4, {right: '30px', bottom: '30px'})]);
}

/* ---------- peak season: schedule backwards from the day sales open ---------- */
export function cpPeak(sc, tl) {
  const pk = P.peak, max = Math.max(...pk.posts);
  const phaseOf = i => i < 4 ? 0 : i === 4 ? 1 : i < 7 ? 2 : 3;
  const PCOLS = ['hsl(255 58% 52%)', 'hsl(340 62% 48%)', 'hsl(30 80% 50%)', 'hsl(150 52% 40%)'];
  const bars = pk.weeks.map((w, i) => tl.at(h('div', 'pn-pb', [h('em', 0, String(pk.posts[i])), h('i', 0, null, {style: `height:${Math.round(pk.posts[i] / max * 104)}px;background:${PCOLS[phaseOf(i)]}`}), h('small', 0, 'T' + w)]), .5 + i * .3));
  const marker = tl.at(h('div', 'pn-open', [ai('tag'), h('span', 0, 'Mở bán ' + pk.open)]), 3.1);
  const chart = h('div', 'pn-pc', [h('div', 'pn-mh', [h('b', 'pn-ct', 'Số bài mỗi tuần'), h('small', 'pn-nt', 'Số mẫu · lùi lịch từ ngày mở bán')]), h('div', 'pn-pbs', bars), marker]);
  const ph = h('div', 'pn-ph', pk.phases.map(([n, w], i) => tl.at(h('div', 'pn-pp', [h('i', 0, null, {style: `background:${PCOLS[i]}`}), h('b', 0, n), h('small', 0, w)]), 3.5 + i * .35)));
  const steps = h('div', 'pn-ms', pk.steps.map(([d, t, o, st], i) => {
    const c = h('div', 'pn-mc', [h('b', 'pn-md', d), h('div', 'pn-mt', [h('span', 0, t), h('small', 0, who(o).name)]), pill(st, st === 'Xong' ? 'ok' : st === 'Đang làm' ? 'info' : 'muted')]);
    return tl.at(c, 5.2 + i * .5);
  }));
  tl.on(steps.children[1], 7.2, 'now');
  tl.go(marker, 3.3, {px: .5}); tl.go(ph.children[1], 4.6, {px: .5}); tl.go(steps.children[1], 7.4, {px: .5, py: .5});
  return wrap([win('quantri.nhathom.example › ke-hoach › mua-cao-diem', [hd('Mùa cao điểm cuối năm', 'Bốn giai đoạn bài'), h('div', 'pn-cd', [chart, ph]), h('b', 'pn-ct m', 'Mốc việc'), steps], 'Mùa cao điểm'), callout(sc.callout, tl, sc.callAt ?? 6.4, {right: '30px', bottom: '22px'})]);
}

/* ---------- the end of the month: which kind of post brought the asks, and next month's mix ---------- */
export function cpReport(sc, tl) {
  const R = P.report;
  const k = kpis([{label: 'Phản hồi theo mục tiêu', to: M.engage, delta: dnum(((M.engage / M.engagePrev - 1) * 100).toFixed(1)) + '%', sub: 'tương tác, lưu, chia sẻ'}, {label: 'Bài đúng kế hoạch', value: M.posts[0] + '/' + M.posts[1], sub: 'đăng đúng hạn'}, {label: 'Tin nhắn hỏi mua', to: M.ask, delta: String(M.ask - M.askPrev), sub: 'số đo của mục tiêu'}], tl, .3, .25);
  const best = R.pillars.reduce((a, r) => r[2] / r[1] > a[2] / a[1] ? r : a);
  const rows = R.pillars.map(([n, posts, asks], i) => {
    const nx = h('span', 'r nx', [h('b', 0, String(R.next[i])), R.next[i] === posts ? null : h('small', R.next[i] > posts ? 'up' : 'dn', R.next[i] > posts ? '▲' : '▼')]); tl.on(nx, 7.6, 'on');
    return tl.at(h('div', 'pn-tr', [pl(n), h('span', 'r', String(posts)), h('span', 'r', String(asks)), h('span', 'r', dnum((asks / posts).toFixed(1))), nx]), 1.5 + i * .35);
  });
  const th = h('div', 'pn-tr head', ['Loại bài', 'Số bài', 'Hỏi mua', 'Mỗi bài', 'Tháng sau'].map((t, i) => h('span', i ? 'r' : '', t)));
  tl.on(rows[R.pillars.indexOf(best)], 4.2, 'hot');
  const table = h('div', 'pn-cd pn-tb', [h('div', 'pn-mh', [h('b', 'pn-ct', 'Tin nhắn hỏi mua theo loại bài'), h('small', 'pn-nt', 'Số mẫu')]), th, rows]);
  const top = tl.at(h('div', 'pn-cd pn-top', [h('b', 'pn-ct', 'Bốn bài tạo nhiều tin nhắn'), R.top.map(([t, p, n], i) => tl.at(h('div', 'pn-tp', [h('span', 'pn-rk', String(i + 1)), h('div', 0, [h('b', 0, t), pl(p)]), h('em', 0, n + ' tin')]), 4.8 + i * .3))]), 4.6);
  const note = tl.at(tip([ai('trend'), h('span', 0, [h('b', 0, 'Giữ bài có ích, thay bài không có ích. '), 'Bạn xác nhận kế hoạch tháng sau trước khi chạy.'])]), 6.8);
  const btn = button('Cập nhật kế hoạch tháng sau', {icon: 'calendar', pressAt: 8.6}, tl); tl.at(btn, 7.9);
  const tos = toast('Đã chép sang kế hoạch tháng sau', tl, 9);
  tl.go(rows[R.pillars.indexOf(best)], 4.4, {px: .4}); tl.go(top, 5.6, {px: .5, py: .3}); tl.go(note, 7.2, {px: .5}); tl.go(btn, 8.2, {px: .5}); tl.go(btn, 8.5, {px: .5, click: true});
  return wrap([win('quantri.nhathom.example › ke-hoach › cuoi-thang', [hd('Cuối tháng nhìn lại', 'Tháng 9/2026 · số mẫu', btn), k, h('div', 'pn-g2 r', [table, top]), note, tos], 'Cuối tháng nhìn lại'), callout(sc.callout, tl, sc.callAt ?? 6, {right: '30px', bottom: '22px'})]);
}

export const mocks = {cpAdhoc, cpGoal, cpMix, cpWeek, cpBrief, cpApprove, cpPeak, cpReport};
