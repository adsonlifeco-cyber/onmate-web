// Film kit "cmgmt": the working side of Community Management, re-created in code for the video of that name: an inbox that piles up, the reply templates, the sorting
// rules (type, owner, deadline), a negative comment handled step by step, the shift rota, the out-of-hours auto reply on a phone, the questions that come back
// and the weekly report. All data is sample data ("Nhà Thơm" is a made-up brand): messages, rules, shifts and figures come from SM_SAMPLE.care and SM_SAMPLE.inbox of
// film-universe.js and every window or phone carries a "dựng lại · dữ liệu mẫu" badge. These are illustrations of the work, not of the current Meta Business Suite:
// Meta changes its screens often, so the video says so and points to its help pages.
import {h, callout} from '../film-kit.js';
import {chrome, wrap, handset} from './core.js';
import {ai, pill, kpis, barChart, button, toggle} from './atoms.js';
import {SM_SAMPLE, customer} from '../film-universe.js';

export const deps = ['atoms'];

const S = SM_SAMPLE, C = S.care, W = C.week, R = C.rota;
const win = (url, body, tab) => chrome(url, h('div', 'at cn-pg', body), 'cn-win', tab);
const hd = (title, sub, right) => h('div', 'cn-hd', [h('b', 0, title), sub ? h('span', 'cn-sub', sub) : null, h('span', 'cn-fl'), right || null]);
const tip = kids => h('div', 'cn-tip', kids);
const NAME = {h: 'Chị Hạnh', l: 'Anh Long', c: 'Chăm sóc 1', c1: 'Chăm sóc 1', c2: 'Chăm sóc 2'}, LET = {h: 'H', l: 'L', c: 'C1', c1: 'C1', c2: 'C2'}, HUE = {h: 168, l: 215, c: 28, c1: 28, c2: 330};
const av = (id, s = 22) => h('i', 'cn-av', LET[id], {style: `--h:${HUE[id]};--s:${s}px`});
const cav = (id, i, s = 28) => h('i', 'cn-av', customer(id).name.split(' ').pop()[0], {style: `--h:${(i * 57 + 200) % 360};--s:${s}px`});
const TONE = {'Khiếu nại': 'bad', 'Hỏi sản phẩm': 'info', 'Góp ý': 'ok', 'Rác': 'muted'}, LEVEL = {'Gấp': 'bad', 'Cao': 'warn', 'Thường': 'muted', 'Bỏ qua': 'muted'};
const ruleOf = m => C.rules[C.ruleOf[m.tag]];

/* ---------- the situation: messages pile up, the complaint is buried, two people answer the same question two ways ---------- */
export function cnPile(sc, tl) {
  const rows = S.inbox.map((m, i) => {
    const c = customer(m.who), wait = h('small', 'cn-w', 'chờ ' + m.ago);
    const n = h('div', 'cn-mr', [cav(m.who, i), h('div', 'cn-mx', [h('div', 'cn-mn', [h('b', 0, c.name), h('span', 'cn-fg', [pill('Khiếu nại', 'bad')]), wait]), h('span', 'cn-ms', m.text)])]);
    n.wait = wait;
    return tl.at(n, .4 + i * .3);
  });
  [3, 4].forEach((i, j) => tl.on(rows[i].wait, 2.4 + j * .5, 'late'));
  tl.on(rows[1], 4.2, 'hot');
  const list = h('div', 'cn-cd cn-pl', [h('div', 'cn-mh', [h('b', 'cn-ct', 'Hộp thư của Trang'), pill(S.month.waiting + ' tin chưa trả lời', 'warn')]), rows]);
  const qa = (id, text, t) => tl.at(h('div', 'cn-qa', [av(id, 22), h('div', 'cn-bb', [h('b', 0, NAME[id]), h('span', 0, text)])]), t);
  const a1 = qa('c1', 'Bên mình giao trong 2 – 3 ngày nội thành ạ.', 5), a2 = qa('c2', 'Khoảng một tuần bạn nhé.', 5.8);
  const diff = tl.at(h('div', 'cn-df', [ai('warn'), h('span', 0, 'Hai câu khác nhau cho một câu hỏi')]), 6.6);
  const ask = tl.at(h('div', 'cn-ask', 'Giao hàng mất bao lâu vậy shop?'), 4.6);
  const side = h('div', 'cn-cd cn-sd', [h('b', 'cn-ct', 'Cùng một câu hỏi'), ask, a1, a2, diff]);
  tl.go(rows[3], 2.6, {px: .5}); tl.go(rows[1], 4.4, {px: .5}); tl.go(a1, 5.4, {px: .5}); tl.go(a2, 6.2, {px: .5}); tl.go(diff, 6.9, {px: .5});
  return wrap([win('quantri.nhathom.example › hop-thu › tin-nhan', [hd('Hộp thư', 'Chưa có người phân loại'), h('div', 'cn-g2', [list, side])], 'Hộp thư'), callout(sc.callout, tl, sc.callAt ?? 7.4, {right: '24px', bottom: '22px'})]);
}

/* ---------- reply templates: pick the approved one, then change it for this customer ---------- */
export function cnReply(sc, tl) {
  const T = C.replies, m0 = S.inbox[0], c0 = customer(m0.who);
  const tabs = h('div', 'cn-tb', C.tabs.slice(0, 3).map(([t, n], i) => h('span', i ? '' : 'on', [t, h('small', 0, String(n))])));
  const items = T.map(([name, text, own, grp], i) => tl.at(h('div', 'cn-tp', [h('div', 'cn-mh', [h('b', 0, name), pill(grp, 'muted')]), h('span', 'cn-ts', text)]), .4 + i * .3));
  tl.on(items[0], 3.4, 'sel');
  const lib = h('div', 'cn-cd cn-lib', [h('div', 'cn-mh', [h('b', 'cn-ct', 'Mẫu trả lời'), h('small', 'cn-nt', 'Chị Hạnh duyệt')]), tabs, items]);
  const t0 = T[0][1], t1 = 'Chào Lan Anh, mẫu này còn hàng ạ. Bạn cho bên mình xin địa chỉ để tính phí giao nhé.', t2 = 'Chào Lan Anh, nến hoa nhài 200g còn hàng ạ. Bạn cho bên mình xin địa chỉ để tính phí giao nhé.';
  const reply = h('span', 0, ''); tl.swap(reply, [{t: -1, text: ''}, {t: 4, text: t0}, {t: 5.2, text: t1}, {t: 6.2, text: t2}, {t: 7.5, text: ''}]);
  const edit = tl.at(h('small', 'cn-ed', [ai('edit'), 'Đã chỉnh tên khách và tên sản phẩm']), 6.4);
  const comp = h('div', 'cn-cp', [h('div', 'cn-cin', [reply]), button('Gửi', {pressAt: 7.3}, tl)]);
  const bub = tl.at(h('div', 'cn-b them', m0.text), 1);
  const sent = tl.at(h('div', 'cn-b us', t2), 7.7);
  const conv = h('div', 'cn-cd cn-cv', [h('div', 'cn-mh', [h('div', 'cn-who', [cav(m0.who, 0, 26), h('b', 0, c0.name), pill(m0.tag, 'info')]), h('small', 'cn-nt', 'Phụ trách: ' + NAME.c)]), h('div', 'cn-bs', [bub, sent]), edit, comp]);
  tl.go(items[0], 3.2, {px: .5, py: .5}); tl.go(items[0], 3.6, {px: .5, py: .5, click: true}); tl.go(comp, 5.4, {px: .35}); tl.go(comp, 7.1, {px: .92}); tl.go(comp, 7.3, {px: .92, click: true}); tl.go(sent, 8.4, {px: .5});
  return wrap([win('quantri.nhathom.example › hop-thu › tin-nhan', [hd('Trả lời mẫu', 'Hộp thư · ' + c0.name, tl.at(pill('Mẫu', 'warn'), .3)), h('div', 'cn-g2 r', [lib, conv])], 'Trả lời mẫu'), callout(sc.callout, tl, sc.callAt ?? 8.4, {right: '24px', bottom: '22px'})]);
}

/* ---------- sorting: each message gets a type, an owner and a deadline from the rules ---------- */
export function cnSort(sc, tl) {
  const rules = h('div', 'cn-rls', C.rules.map(([t, how, own, dl, lv]) => h('div', 'cn-rl', [h('div', 'cn-mh', [pill(t, TONE[t]), pill(lv, LEVEL[lv])]), h('small', 0, how), h('div', 'cn-ro', [own === 'c' ? av('c', 16) : av(own, 16), h('span', 0, NAME[own] + ' · ' + dl)])])));
  tl.at(rules, .4);
  const T = [1.8, 3.4, 4.2, 5, 5.8];
  const order = [1, 0, 2, 3, 4];
  const rows = S.inbox.map((m, i) => {
    const c = customer(m.who), r = ruleOf(m), s = order.indexOf(i), t = T[s];
    const un = h('span', 'cn-un', [pill('Chưa phân loại', 'muted')]), ty = tl.at(h('span', 'cn-tyx', [pill(r[0], TONE[r[0]])]), t);
    const ow = h('span', 'cn-un', [h('small', 0, '—')]), ow2 = tl.at(h('span', 'cn-ow', [av(r[2], 20), h('small', 0, NAME[r[2]])]), t + .35);
    const dl = h('span', 'cn-un', [h('small', 0, '—')]), dl2 = tl.at(h('span', 'cn-dl', [pill(r[3], LEVEL[r[4]])]), t + .7);
    tl.on(un, t, 'out'); tl.on(ow, t + .35, 'out'); tl.on(dl, t + .7, 'out');
    const row = h('div', 'cn-sr', [h('span', 'cn-cu', [cav(m.who, i, 24), h('b', 0, c.name)]), h('span', 'cn-st', m.text), h('span', 'cn-c', [un, ty]), h('span', 'cn-c', [ow, ow2]), h('span', 'cn-c', [dl, dl2])]);
    return tl.at(row, .6 + i * .25);
  });
  tl.on(rows[1], 1.7, 'hot');
  const head = h('div', 'cn-sr hd', ['Khách', 'Tin nhắn', 'Loại', 'Người xử lý', 'Hạn trả lời'].map(t => h('span', 0, t)));
  const list = h('div', 'cn-cd cn-sl', [head, rows]);
  tl.go(rules, .8, {px: .5, py: .5}); tl.go(rows[1], 2.2, {px: .85}); tl.go(rows[0], 3.8, {px: .85}); tl.go(rows[4], 6, {px: .85});
  return wrap([win('quantri.nhathom.example › hop-thu › phan-loai', [hd('Phân loại tin nhắn', C.rules.length + ' loại · mỗi loại có người xử lý và hạn', tl.at(pill('Quy tắc mẫu', 'warn'), .3)), rules, list], 'Phân loại'), callout(sc.callout, tl, sc.callAt ?? 7.6, {right: '24px', bottom: '22px'})]);
}

/* ---------- a negative comment: read, apologise in public, move it to a private message, solve, write it down ---------- */
export function cnNeg(sc, tl) {
  const K = C.comments, c0 = customer(K[0][0]);
  const row = ([id, text, ago, kind, lv], i) => {
    const c = customer(id);
    return h('div', 'cn-cm' + (i ? '' : ' hot'), [cav(id, i + 2, 28), h('div', 'cn-cx', [h('div', 'cn-mn', [h('b', 0, c.name), pill(kind, TONE[kind] || (lv === 'Gấp' ? 'bad' : 'warn')), h('small', 0, ago)]), h('span', 'cn-ms', text), h('small', 'cn-ac', 'Thích · Trả lời · Ẩn')])]);
  };
  const cms = K.map((k, i) => tl.at(row(k, i), .4 + i * .3));
  const typed = h('span', 0, ''); tl.type(typed, C.apology, 3.6, 2.6);
  const rep = tl.at(h('div', 'cn-rp', [h('i', 'cn-av', 'N', {style: '--h:340;--s:24px'}), h('div', 'cn-bb', [h('b', 0, S.page.name), typed])]), 3.4);
  const priv = tl.at(h('div', 'cn-pv', [ai('chat'), h('span', 0, 'Đã nhắn riêng cho ' + c0.name + ': hỏi mã đơn trong tin nhắn')]), 6.6);
  const post = h('div', 'cn-cd cn-cl', [h('div', 'cn-mh', [h('b', 'cn-ct', 'Bình luận dưới bài «Mẹo đốt nến lần đầu»'), pill(K.length + ' bình luận', 'muted')]), cms[0], rep, priv, cms[1], cms[2]]);
  const steps = C.steps.map(([t, s], i) => {
    const n = h('div', 'cn-step', [h('i', 'cn-sn', String(i + 1)), h('div', 'cn-spx', [h('b', 0, t), h('small', 0, s)])]);
    const T0 = [1.2, 3.2, 6.4, 7.8, 9], T1 = [3.1, 6.3, 7.7, 8.9, 10.2];
    tl.on(n, T0[i], 'cur'); tl.on(n, T1[i], 'done');
    return tl.at(n, .5 + i * .2);
  });
  const stepsCard = h('div', 'cn-cd cn-stc', [h('b', 'cn-ct', 'Xử lý phản hồi tiêu cực'), steps]);
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Không xóa bình luận chỉ vì bị chê. '), 'Việc cần giữ riêng chuyển sang tin nhắn.'])]), 7);
  tl.go(cms[0], 1.4, {px: .6, py: .5}); tl.go(typed.parentNode, 3.8, {px: .5, py: .5}); tl.go(priv, 6.8, {px: .5}); tl.go(steps[3], 7.9, {px: .5}); tl.go(t1, 9.4, {px: .5});
  return wrap([win('quantri.nhathom.example › hop-thu › binh-luan', [hd('Bình luận cần phản hồi', 'Bài «Mẹo đốt nến lần đầu»', tl.at(pill('Dữ liệu mẫu', 'warn'), .3)), h('div', 'cn-g2 n', [post, h('div', 'cn-col', [stepsCard, t1])])], 'Bình luận'), callout(sc.callout, tl, sc.callAt ?? 9, {right: '24px', bottom: '22px'})]);
}

/* ---------- the rota: three shifts a day, one person in charge and one stand-by ---------- */
export function cnRota(sc, tl) {
  const chip = id => h('span', 'cn-rc', [NAME[id]], {style: `--h:${HUE[id]}`});
  const cells = [h('span', 'cn-rg h'), ...R.days.map(d => h('span', 'cn-rg h', d))];
  let nowCell;
  R.slots.forEach((s, r) => {
    cells.push(h('span', 'cn-rg k', s));
    R.days.forEach((d, i) => { const n = tl.at(h('span', 'cn-rg', [chip(R.grid[i][r])]), .4 + i * .22 + r * .08); if (r === 1 && i === R.today) { tl.on(n, 3.6, 'now'); nowCell = n; } cells.push(n); });
  });
  cells.push(h('span', 'cn-rg k', 'Dự phòng'));
  R.days.forEach((d, i) => cells.push(tl.at(h('span', 'cn-rg', [chip('h')]), 2.2 + i * .1)));
  const grid = h('div', 'cn-rt', cells);
  tl.on(cells[1 + R.today], 3.2, 'td');
  const today = tl.at(h('div', 'cn-cd cn-td', [h('b', 'cn-ct', 'Hôm nay · ' + R.days[R.today] + ' · 14:20'),
    h('div', 'cn-tr', [h('small', 0, 'Đang trực'), av('c2', 22), h('b', 0, NAME[R.grid[R.today][1]])]),
    h('div', 'cn-tr', [h('small', 0, 'Dự phòng'), av('h', 22), h('b', 0, NAME.h)]),
    h('div', 'cn-tr', [h('small', 0, 'Khiếu nại'), ai('right'), h('b', 0, NAME.h + ' · 30 phút')])]), 4.6);
  const away = tl.at(h('div', 'cn-cd cn-td', [h('b', 'cn-ct', 'Ngoài giờ làm việc'), h('span', 'cn-nt', S.page.hours + ' là giờ có người trực.'), h('div', 'cn-tr', [ai('bell'), h('b', 0, 'Từ 21:00: tin nhắn tự động nói rõ khi nào được trả lời')])]), 6);
  tl.go(cells[1 + R.today], 3.4, {px: .5, py: .5}); tl.go(nowCell, 3.8, {px: .5, py: .5}); tl.go(today, 5, {px: .5}); tl.go(away, 6.6, {px: .5});
  return wrap([win('quantri.nhathom.example › hop-thu › lich-truc', [hd('Lịch trực tuần này', 'Mỗi ca một người trả lời chính', tl.at(pill('Lịch mẫu', 'warn'), .3)), h('div', 'cn-cd cn-rtc', [grid]), h('div', 'cn-g2 e', [today, away])], 'Lịch trực'), callout(sc.callout, tl, sc.callAt ?? 7.2, {right: '24px', bottom: '22px'})]);
}

/* ---------- the out-of-hours auto reply: the setting on the right, what the customer sees on the phone ---------- */
export function cnAuto(sc, tl) {
  const A = C.away, ph = handset(h('div', 'cn-ph', [
    h('div', 'cn-pt', [h('i', 'cn-bk', '‹'), h('i', 'cn-av', 'N', {style: '--h:340;--s:28px'}), h('div', 'cn-pn', [h('b', 0, S.page.name), h('small', 0, 'Thường trả lời trong giờ làm việc')]), ai('info')]),
    h('div', 'cn-th', [
      h('small', 'cn-dt', 'Hôm nay ' + A.at),
      tl.at(h('div', 'cn-b us', A.ask), 5.2),
      tl.at(h('div', 'cn-b them au', [h('small', 0, 'Tin nhắn tự động'), A.text]), 6.2),
      tl.at(h('div', 'cn-qr', A.buttons.map(b => h('span', 0, b))), 7)]),
    h('div', 'cn-in', [h('span', 0, 'Aa'), ai('right')])
  ]), 'left');
  const tg = toggle(false, tl, .9), txt = h('span', 0, ''); tl.type(txt, A.text, 2, 2.6);
  const set = h('div', 'cn-cd cn-st2', [h('div', 'cn-mh', [h('b', 0, 'Trả lời tự động ngoài giờ'), tg]),
    h('div', 'cn-kv', [h('small', 0, 'Giờ làm việc'), h('b', 0, S.page.hours)]),
    h('div', 'cn-kv', [h('small', 0, 'Gửi khi có tin ngoài giờ')]), h('div', 'cn-ta', [txt]),
    h('div', 'cn-bt2', A.buttons.map(b => h('span', 0, b)))]);
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Chỉ báo giờ trả lời. '), 'Sáng hôm sau người trực trả lời tiếp; giao diện Meta có thể khác.'])]), 7.8);
  tl.at(set, .4);
  const sp = h('div', 'at cn-sp', [h('small', 'cn-cap', 'Cài tin nhắn tự động'), set, t1]);
  tl.go(tg, 1.1, {px: .5}); tl.go(set.querySelector('.cn-ta'), 3, {px: .5, py: .5}); tl.go(t1, 8, {px: .5});
  return wrap([ph, sp, callout(sc.callout, tl, sc.callAt ?? 7.2, {right: '24px', bottom: '40px'})]);
}

/* ---------- questions that come back: each one gets a template and a new piece of content ---------- */
export function cnLoop(sc, tl) {
  const Q = W.questions, mx = Math.max(...Q.map(q => q[1]));
  const has = [true, true, false, true], content = ['Ghi chú tồn kho trên Trang', 'Bài ghim: bảng giá hộp quà', 'Bài hỏi đáp: giao hàng mất bao lâu', 'Thêm vào phần giới thiệu'];
  const rows = Q.map(([q, n], i) => {
    const miss = h('span', 'cn-un', [pill('Chưa có mẫu', 'warn')]), ok = tl.at(h('span', 'cn-tyx', [pill('Đã có mẫu', 'ok')]), has[i] ? .5 + i * .3 : 5.2);
    if (has[i]) tl.on(miss, .5 + i * .3, 'out'); else tl.on(miss, 5.2, 'out');
    const ct = tl.at(h('span', 'cn-chip', [ai('plus'), content[i]]), 6.2 + i * .5);
    return tl.at(h('div', 'cn-qr2', [h('b', 'cn-qq', q), h('div', 'cn-qb', [h('i', 0, null, {style: `width:${(n / mx * 100).toFixed(1)}%`})]), h('b', 'cn-qn', n + ' lần'), h('span', 'cn-c', [miss, ok]), ct]), .4 + i * .3);
  });
  const head = h('div', 'cn-qr2 hd', ['Câu khách hỏi', 'Số lần hỏi', '', 'Mẫu trả lời', 'Nội dung mới'].map(t => h('span', 0, t)));
  const card = h('div', 'cn-cd cn-ql', [head, rows]);
  const flow = tl.at(h('div', 'cn-fw', [['Câu hỏi lặp lại', 'info'], ['Mẫu trả lời', 'ok'], ['Nội dung mới', 'ok']].map(([t, tn], i) => [i ? ai('right') : null, pill(t, tn)])), 4.4);
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Câu hỏi lặp thành nội dung. '), 'Bổ sung bộ câu trả lời mẫu và đưa vào kế hoạch bài tuần sau.'])]), 8);
  tl.go(rows[2], 1.8, {px: .5}); tl.go(rows[2], 5.3, {px: .8}); tl.go(rows[2], 6.6, {px: .92}); tl.go(t1, 8.2, {px: .5});
  return wrap([win('quantri.nhathom.example › bao-cao › cau-hoi-lap', [hd('Câu hỏi hay gặp', 'Tuần 22 – 28/9 · ' + W.inbox + ' tin nhắn', tl.at(pill('Số mẫu', 'warn'), .3)), card, flow, t1], 'Câu hỏi lặp'), callout(sc.callout, tl, sc.callAt ?? 7.4, {right: '24px', bottom: '22px'})]);
}

/* ---------- the weekly report: work done, first reply time, messages per day and the questions ---------- */
export function cnReport(sc, tl) {
  const k = kpis([
    {label: 'Tin nhắn trong tuần', to: W.inbox, fmt: String, sub: 'Tuần trước: ' + W.inboxPrev},
    {label: 'Đã trả lời', to: W.answeredAll, fmt: String, sub: 'Còn ' + W.waiting + ' tin đang chờ'},
    {label: 'Trả lời đầu tiên', value: W.first + ' phút', sub: 'Tuần trước: ' + W.firstPrev + ' phút'},
    {label: 'Đang chờ', value: String(W.waiting), sub: 'Cả hai là tin Chủ nhật'}
  ], tl, .5, .22);
  const cols = W.days.map((d, i) => {
    const per = W.perDay[i], an = W.answered[i], wait = per - an;
    const track = h('div', 'cn-tk', [wait ? h('i', 'cn-bw', null, {style: `height:${wait / 4 * 100}%`}) : null, h('i', 'cn-ba', null, {style: `height:${an / 4 * 100}%`})]);
    return tl.at(h('div', 'cn-dc', [h('span', 'cn-dv', String(per)), track, h('small', 0, d)]), 1.6 + i * .25);
  });
  const days = tl.at(h('div', 'cn-cd', [h('div', 'cn-mh', [h('b', 'cn-ct', 'Tin nhắn theo ngày'), h('div', 'cn-lg', [h('span', 'a', 'Đã trả lời'), h('span', 'w', 'Đang chờ')])]), h('div', 'cn-dcs', cols)]), 1.5);
  const qs = tl.at(h('div', 'cn-cd', [h('b', 'cn-ct', 'Câu hỏi hay gặp'), barChart({bars: W.questions.map(([l, v], i) => ({label: l, v, color: i ? '#9ab9f5' : 'var(--a)'})), max: 8, vfmt: v => v + ' lần'}, tl, 2.8, .3)]), 2.6);
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Nhanh và đúng. '), 'Xem thời gian phản hồi cùng nội dung câu trả lời, không chỉ con số.'])]), 7.2);
  tl.go(k.children[2], 2, {px: .5, py: .5}); tl.go(cols[6], 4.4, {px: .5, py: .55}); tl.go(qs, 5.6, {px: .5, py: .5}); tl.go(t1, 7.6, {px: .5});
  return wrap([win('quantri.nhathom.example › bao-cao › tuan-22-28', [hd('Báo cáo tuần', '22 – 28/9', tl.at(pill('Số mẫu', 'warn'), .3)), k, h('div', 'cn-g2 b', [days, qs]), t1], 'Báo cáo tuần'), callout(sc.callout, tl, sc.callAt ?? 8, {right: '24px', bottom: '22px'})]);
}

export const mocks = {cnPile, cnReply, cnSort, cnNeg, cnRota, cnAuto, cnLoop, cnReport};
