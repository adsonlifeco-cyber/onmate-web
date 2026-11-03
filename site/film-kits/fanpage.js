// Film kit "fanpage": the working side of Quản trị Fanpage, re-created in code for the video of that name: a Page that has no one looking after
// it, the profile checked item by item, the roles and the rights of each person, account safety, the weekly rhythm with a name on every job,
// the inbox with an approved reply, the road a post takes before it goes out and the monthly report. All data is sample data ("Nhà Thơm" is a
// made-up brand): the figures come from SM_SAMPLE of film-universe.js and every window carries a "dữ liệu mẫu" badge. Meta changes its screens
// often, so these are illustrations of the work, not of the current Meta Business Suite.
import {h, callout, jar} from '../film-kit.js';
import {chrome, wrap} from './core.js';
import {ai, pill, kpis, barChart, button, table, check} from './atoms.js';
import {SM_SAMPLE, customer, PERIOD, fmt} from '../film-universe.js';

export const deps = ['atoms'];

const S = SM_SAMPLE, M = S.month;
const win = (url, body, tab) => chrome(url, h('div', 'at fp-pg', body), 'fp-win', tab);
const hd = (title, sub, right) => h('div', 'fp-hd', [h('b', 0, title), sub ? h('span', 'fp-sub', sub) : null, h('span', 'fp-fl'), right || null]);
const keys = (text, t, per = .08) => [...text].map((_, i) => ({t: +(t + i * per).toFixed(2), text: text.slice(0, i + 1)}));
const LET = {h: 'H', l: 'L', c: 'C', p: 'Đ'}, HUE = {h: 168, l: 215, c: 28, p: 275};
const av = (id, s = 28) => h('i', 'fp-av', LET[id], {style: `--h:${HUE[id]};--s:${s}px`});
const mem = id => S.team.find(m => m.id === id);
const tone = {'Quản trị': 'info', 'Biên tập': 'ok', 'Hộp thư': 'muted', 'Có thời hạn': 'warn'};
const pc = (a, b) => '+' + Math.round((a / b - 1) * 100) + '%';

/* ---------- the situation: a Page nobody looks after (what the customer sees, and what stands behind it) ---------- */
export function fpPage(sc, tl) {
  const head = h('div', 'fp-ph', [
    h('div', 'fp-cover', [jar(24), jar(58), jar(92)]),
    h('div', 'fp-pi', [h('i', 'fp-pa', 'N'), h('div', 'fp-pn', [h('b', 0, S.page.name), h('span', 0, S.page.cat)]), h('span', 'fp-fl'),
      h('span', 'fp-pb', 'Nhắn tin'), h('span', 'fp-pb g', 'Gọi'), h('span', 'fp-pb g', 'Theo dõi')])
  ]);
  const about = h('div', 'fp-cd', [h('b', 'fp-ct', 'Giới thiệu'),
    h('div', 'fp-ab', [h('span', 'fp-k', 'Mô tả'), h('span', 'fp-v none', 'Chưa có mô tả')]),
    h('div', 'fp-ab', [h('span', 'fp-k', 'Giờ mở cửa'), h('span', 'fp-v', '9:00 – 18:00'), h('small', 'fp-hint', 'Website ghi 9:00 – 21:00')]),
    h('div', 'fp-ab', [h('span', 'fp-k', 'Điện thoại'), h('span', 'fp-v', '0900 000 012'), h('small', 'fp-hint', 'Website ghi 0900 000 000')]),
    h('div', 'fp-ab', [h('span', 'fp-k', 'Website'), h('span', 'fp-v', S.page.site)])]);
  const who = h('div', 'fp-cd', [h('b', 'fp-ct', 'Người quản trị'),
    h('div', 'fp-wr', ['h', 'l', 'c', 'p'].map(id => h('div', 'fp-wp', [av(id, 22), h('span', 0, mem(id).name), pill('Quản trị', 'info')]))),
    h('small', 'fp-nt', 'Ai cũng là quản trị viên: khó biết ai đã làm gì.')]);
  const box = h('div', 'fp-cd', [h('b', 'fp-ct', 'Tin nhắn chờ'),
    S.inbox.slice(0, 3).map(m => h('div', 'fp-mi', [h('i', 'fp-dot'), h('span', 'fp-mt', m.text), h('small', 0, m.ago)])),
    h('small', 'fp-nt', '5 tin chưa trả lời · lâu nhất chờ 3 giờ')]);
  const tags = [pill('Thiếu và lệch', 'warn'), pill('Quyền không rõ', 'warn'), pill('Khách chờ', 'bad')];
  const cols = [about, who, box].map((c, i) => { c.appendChild(h('span', 'fp-flag', [tags[i]])); return tl.at(c, 1.2 + i * 1.7); });
  tl.on(about, 1.9, 'bad'); tl.on(about.children[1], 2, 'bad'); tl.on(about.children[2], 2.4, 'bad'); tl.on(about.children[3], 2.8, 'bad'); tl.on(who, 3.3, 'bad'); tl.on(box, 5, 'bad');
  tl.go(about, 2.2, {px: .5, py: .6}); tl.go(who, 3.9, {px: .5, py: .6}); tl.go(box, 5.6, {px: .5, py: .5});
  return wrap([win('facebook.com/nhathom.example', [head, h('div', 'fp-g3', cols)], 'Nhà Thơm | Facebook'), callout(sc.callout, tl, sc.callAt ?? 7, {right: '30px', bottom: '32px'})]);
}

/* ---------- the profile: the hours are put right, and the checklist is ticked item by item ---------- */
const PROFILE_ITEMS = [['Ảnh đại diện và ảnh bìa đúng khung', 1.4], ['Giới thiệu nói rõ bán gì cho ai', 2.4], ['Giờ mở cửa và khu vực phục vụ', 5.9], ['Nút Nhắn tin bật, có tin nhắn chào', 7.2]];
export function fpProfile(sc, tl) {
  const hours = h('span', 'fp-v', ''); tl.swap(hours, [{t: -1, text: '9:00 – 18:00'}, ...keys('9:00 – 21:00', 4.4, .1)]);
  const hBox = h('div', 'fp-in', [hours]); tl.on(hBox, 3.6, 'bad'); tl.on(hBox, 5.7, 'fix');
  const row = (k, v, extra) => h('div', 'fp-fr', [h('span', 'fp-k', k), extra || h('div', 'fp-in', [h('span', 'fp-v', v)])]);
  const form = h('div', 'fp-cd', [h('b', 'fp-ct', 'Thông tin hiển thị'),
    row('Tên Trang', S.page.name), row('Hạng mục', S.page.cat), row('Website', S.page.site), row('Giờ mở cửa', '', hBox), row('Nút chính', 'Nhắn tin')]);
  const greet = h('div', 'fp-cd', [h('b', 'fp-ct', 'Tin nhắn chào'), h('div', 'fp-bb them', S.page.greet), h('small', 'fp-nt', 'Gửi khi khách mở khung chat lần đầu')]);
  tl.at(greet, 6.7);
  const list = h('div', 'fp-cd', [h('b', 'fp-ct', 'Hồ sơ đã đủ chưa'),
    PROFILE_ITEMS.map(([t, at]) => { const c = check(t, false, tl, at); c.classList.add('fp-ci'); return c; }),
    tl.at(h('div', 'fp-ok', [ai('ok'), 'Khớp với website và cửa hàng']), 8)]);
  const prev = h('div', 'fp-cd fp-pv', [h('small', 'fp-nt', 'Khách thấy'), h('div', 'fp-mini', [h('i', 'fp-pa s', 'N'), h('div', 'fp-pn', [h('b', 0, S.page.name), h('span', 0, 'Mở cửa ' + S.page.hours)])]), h('span', 'fp-pb', 'Nhắn tin')]);
  tl.at(prev, 1);
  tl.go(hBox, 3.2, {px: .5}); tl.go(hBox, 3.55, {click: true}); tl.go(list, 6.4, {px: .45, py: .5});
  return wrap([win('quantri.nhathom.example › quan-tri › ho-so-trang', [hd('Hồ sơ Trang', S.page.name), h('div', 'fp-g2', [h('div', 'fp-col', [form, greet]), h('div', 'fp-col', [list, prev])])], 'Hồ sơ Trang'), callout(sc.callout, tl, sc.callAt ?? 6.4, {right: '30px', bottom: '34px'})]);
}

/* ---------- roles: one person, one job, the owner stays the business ---------- */
export function fpRoles(sc, tl) {
  const own = tl.at(h('div', 'fp-own', [ai('home'), h('div', 0, [h('b', 0, 'Chủ Trang: tài khoản doanh nghiệp Nhà Thơm'), h('small', 0, 'Quyền sở hữu thuộc về doanh nghiệp, không thuộc về một cá nhân.')])]), .5);
  const tb = table({
    cols: [
      {k: 'name', t: 'Người', w: '1.35fr', f: (v, r) => h('span', 'fp-pr', [av(r.id, 24), v])},
      {k: 'role', t: 'Vai trò', w: '.85fr', f: v => pill(v, tone[v])},
      {k: 'can', t: 'Được làm gì', w: '1.7fr'},
      {k: 'twofa', t: 'Bảo mật 2 lớp', w: '.95fr', f: v => pill(v ? 'Đã bật' : 'Chưa bật', v ? 'ok' : 'bad')},
      {k: 'until', t: 'Hết hạn', w: '.6fr', r: true, f: v => v || '—'}
    ],
    rows: S.team, t0: 1.3, step: .35, cls: 'fp-tbl', sel: 3, selAt: 5.2
  }, tl);
  const tip = tl.at(h('div', 'fp-tip', [ai('info'), h('span', 0, [h('b', 0, 'Đối tác ONMATE '), 'chỉ được soạn và hẹn giờ; không xóa Trang; tự hết quyền ngày 30/11.'])]), 5.6);
  const inv = tl.at(h('div', 'fp-inv', [pill('Lời mời 1', 'info'), h('span', 0, 'Chờ chấp nhận · Vai trò Biên tập')]), 7.2);
  tl.go(tb.rows[3], 4.7, {px: .45}); tl.go(tip, 6.4, {px: .5, py: .4});
  const body = [hd('Vai trò và quyền', 'Người quản trị ' + S.team.length), own, tb, tip, inv];
  return wrap([win('quantri.nhathom.example › quan-tri › vai-tro', body, 'Vai trò và quyền'), callout(sc.callout, tl, sc.callAt ?? 7.6, {right: '30px', bottom: '36px'})]);
}

/* ---------- account safety ---------- */
export function fpSecurity(sc, tl) {
  const on2 = S.team.filter(m => m.twofa).length;
  const k = kpis([
    {label: 'Người có quyền', to: S.team.length, fmt: String, sub: 'Đã rà lại đầu quý'},
    {label: 'Bật bảo mật 2 lớp', value: on2 + '/' + S.team.length, sub: 'Còn 1 người chưa bật'},
    {label: 'Đăng nhập lạ', to: 0, fmt: String, sub: '30 ngày qua'}
  ], tl, .5, .3);
  const items = [['Chủ Trang là người của doanh nghiệp', 'ok'], ['Không dùng chung mật khẩu', 'ok'], ['Một người chưa bật bảo mật 2 lớp', 'warn'], ['Đã gỡ người đã nghỉ việc', 'ok']];
  const rows = items.map(([t, s], i) => tl.at(h('div', 'fp-sr ' + s, [h('i', 'fp-si', [ai(s === 'ok' ? 'ok' : 'warn')]), h('span', 0, t)]), 1.9 + i * .6));
  const nudge = h('span', 'fp-nd', [pill('Đã gửi nhắc', 'info')]); rows[2].appendChild(nudge); tl.on(nudge, 6.6, 'on');
  const btn = button('Nhắc bật 2 lớp', {kind: 'soft', pressAt: 6.5}, tl); rows[2].appendChild(btn); tl.on(btn, 6.7, 'off');
  const log = tl.at(h('div', 'fp-cd', [h('b', 'fp-ct', 'Hoạt động gần đây'),
    [['h', 'Đổi quyền Đối tác ONMATE', 'Hôm nay'], ['l', 'Đăng nhập từ máy quen', 'Hôm qua'], ['c', 'Được nhắc bật 2 lớp', 'Chờ']].map(([id, t, w]) => h('div', 'fp-lg', [av(id, 22), h('span', 0, mem(id).name + ' · ' + t), h('small', 0, w)]))]), 4.6);
  tl.go(rows[2], 6, {px: .5}); tl.go(btn, 6.2, {}); tl.go(btn, 6.45, {click: true});
  const qr = tl.at(h('div', 'fp-qr', [h('b', 0, 'Rà quyền mỗi quý'), ['Gỡ người đã nghỉ', 'Xem lại vai trò', 'Cập nhật bảng phân vai'].map((t, i) => [i ? ai('right') : null, h('span', 0, t)]), h('small', 0, 'Lần tới: đầu quý 4')]), 7.4);
  const body = [hd('An toàn tài khoản', S.page.name), k, h('div', 'fp-g2 b', [h('div', 'fp-cd', [h('b', 'fp-ct', 'Kiểm tra định kỳ'), rows]), log]), qr];
  return wrap([win('quantri.nhathom.example › quan-tri › an-toan', body, 'An toàn tài khoản'), callout(sc.callout, tl, sc.callAt ?? 7.4, {right: '30px', bottom: '34px'})]);
}

/* ---------- the rhythm: day, week, month with a name on every job ---------- */
const DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const SHORT = {h: 'Hạnh', l: 'Long', c: 'CS 1', p: 'ONMATE'};
const RHYTHM = [
  ['Soạn bài', 'l', [0, 1]], ['Duyệt bài', 'h', [2]], ['Hẹn giờ', 'l', [2]], ['Xem bài đã lên', 'p', [1, 3]], ['Trả lời tin', 'c', [0, 1, 2, 3, 4, 5]], ['Rà hộp thư', 'h', [6]]
];
export function fpRhythm(sc, tl) {
  const head = h('div', 'fp-rh', [h('span', 'fp-rn'), DAYS.map(d => h('b', 'fp-rd', d))]);
  const rows = RHYTHM.map(([name, who, days], i) => {
    const cells = DAYS.map((_, d) => { const c = h('span', 'fp-rc'); if (days.includes(d)) { const j = h('em', 'fp-job', [av(who, 20), SHORT[who]]); j.style.setProperty('--h', HUE[who]); c.appendChild(tl.at(j, 1.2 + i * .85 + days.indexOf(d) * .22)); } return c; });
    return h('div', 'fp-rw', [h('span', 'fp-rn', name), cells]);
  });
  const mon = tl.at(h('div', 'fp-mo', [h('b', 0, 'Theo tháng'), h('span', 0, 'Báo cáo ngày 1'), h('span', 0, 'Rà quyền mỗi quý'), h('span', 0, 'Xem lại hồ sơ Trang')]), 7.2);
  tl.go(rows[3], 3, {px: .35}); tl.go(rows[4], 5.2, {px: .5}); tl.go(mon, 7.5, {px: .5});
  const legend = h('div', 'fp-lgd', ['l', 'h', 'c', 'p'].map(id => h('span', 0, [av(id, 18), mem(id).name])));
  const body = [hd('Nhịp việc hàng tuần', 'Ai làm · khi nào', legend), h('div', 'fp-cd fp-grid', [head, rows]), mon];
  return wrap([win('quantri.nhathom.example › quan-tri › nhip-viec', body, 'Nhịp việc'), callout(sc.callout, tl, sc.callAt ?? 5.4, {right: '30px', bottom: '88px'})]);
}

/* ---------- the inbox: tagged messages, an approved reply, a message when the shop is closed ---------- */
const TAGC = {'Hỏi sản phẩm': 'info', 'Khiếu nại': 'bad', 'Khen': 'ok', 'Hỏi đáp': 'muted', 'Báo giá': 'warn'};
export function fpInbox(sc, tl) {
  const list = S.inbox.map((m, i) => { const c = customer(m.who); return tl.at(h('div', 'fp-it' + (i === 0 ? ' sel' : ''), [h('i', 'fp-av', c.name.split(' ').pop()[0], {style: `--h:${(i * 57 + 200) % 360};--s:26px`}), h('div', 'fp-ix', [h('div', 'fp-ir', [h('b', 0, c.name), h('small', 0, m.ago)]), h('span', 'fp-is', m.text), pill(m.tag, TAGC[m.tag])])]), .4 + i * .3); });
  const c0 = customer(S.inbox[0].who);
  const bub = tl.at(h('div', 'fp-bb them', S.inbox[0].text), 1.9);
  const saved = h('div', 'fp-sv', [h('small', 0, 'Mẫu trả lời đã duyệt'), h('div', 'fp-svi', 'Hỏi còn hàng: xác nhận, gợi ý hộp quà, ghi thiệp tay')]);
  tl.on(saved, 3.4, 'on'); tl.on(saved, 5.4, 'off');
  const reply = h('span', 'fp-v', ''); reply.dataset.ph = 'Nhập câu trả lời'; tl.swap(reply, [{t: -1, text: ''}, {t: 5.4, text: S.reply.slice(0, 40)}, {t: 5.6, text: S.reply.slice(0, 80)}, {t: 5.8, text: S.reply}, {t: 7.4, text: ''}]);
  const comp = h('div', 'fp-cp', [h('div', 'fp-cin', [reply]), button('Gửi', {pressAt: 7.3}, tl)]);
  const sent = tl.at(h('div', 'fp-bb us', S.reply), 7.6);
  const away = tl.at(h('div', 'fp-away', [ai('bell'), h('span', 0, [h('b', 0, 'Ngoài giờ trực: '), 'tin nhắn tự động hẹn giờ mở cửa ' + S.page.hours])]), 8.6);
  const conv = h('div', 'fp-cv', [
    h('div', 'fp-ch', [h('b', 0, c0.name), pill(S.inbox[0].tag, 'info'), h('span', 'fp-fl'), h('small', 0, 'Phụ trách: Chăm sóc 1 · trực 9:00 – 17:00')]),
    h('div', 'fp-bs', [bub, sent]), away, comp, saved]);
  tl.go(list[0], 1.3, {px: .5}); tl.go(list[0], 1.6, {click: true}); tl.go(comp, 3, {px: .3}); tl.go(saved, 3.7, {px: .5}); tl.go(saved, 4.3, {px: .5, click: true}); tl.go(comp, 7, {px: .93}); tl.go(comp, 7.25, {px: .93, click: true}); tl.go(away, 8.9, {px: .5});
  const body = [hd('Hộp thư của Trang', M.waiting + ' tin chờ', pill('Tất cả', 'info')), h('div', 'fp-in2', [h('div', 'fp-lst', list), conv])];
  return wrap([win('quantri.nhathom.example › hop-thu › tin-nhan', body, 'Hộp thư'), callout(sc.callout, tl, sc.callAt ?? 4.6, {right: '40px', top: '352px'})]);
}

/* ---------- the road of a post ---------- */
const STEPS = [['Brief', 'Mục tiêu, sản phẩm, người xem'], ['Soạn', 'Anh Long viết, chọn ảnh'], ['Duyệt', 'Chị Hạnh duyệt trước hạn'], ['Lên lịch', 'Hẹn giờ ' + S.posts[4].when], ['Đọc số', 'Sau 7 ngày xem tương tác']];
export function fpApprove(sc, tl) {
  const steps = STEPS.map(([t, s], i) => { const n = h('div', 'fp-sp', [h('i', 'fp-sn', String(i + 1)), h('b', 0, t), h('small', 0, s)]); tl.on(n, .9 + i * 1.25, 'cur'); if (i < 4) tl.on(n, 2.1 + i * 1.25, 'done'); return tl.at(n, .5 + i * .2); });
  const ST = {idea: ['Ý tưởng', 'muted'], writing: ['Đang soạn', 'info'], review: ['Chờ duyệt', 'warn'], planned: ['Đã lên lịch', 'ok']};
  const rows = S.posts.map((p, i) => tl.at(h('div', 'fp-pr2', [h('span', 'fp-pt', p.title), pill(p.pillar, 'muted'), av(p.owner, 20), h('span', 'fp-ps2', [pill(ST[p.status][0], ST[p.status][1]), p.when ? h('small', 0, p.when) : null])]), 1.4 + i * .35));
  tl.on(rows[4], 4.7, 'sel');
  const board = h('div', 'fp-cd fp-bd2', [h('b', 'fp-ct', 'Bài tuần này'), rows]);
  const due = tl.at(h('div', 'fp-due', [h('div', 'fp-dh', [ai('calendar'), h('b', 0, 'Duyệt đúng hạn')]), h('span', 0, 'Mỗi bài có người duyệt và hạn duyệt.')]), 3.4);
  const late = tl.at(h('div', 'fp-due warn', [h('div', 'fp-dh', [ai('warn'), h('b', 0, 'Quá hạn: chuyển bài dự phòng')]), h('div', 'fp-bk', [pill(S.posts[5].pillar, 'muted'), h('span', 0, S.posts[5].title), pill('Sẵn sàng', 'ok')])]), 6);
  tl.go(steps[2], 3, {px: .5}); tl.go(rows[4], 4.5, {px: .5}); tl.go(late, 6.7, {px: .5, py: .5});
  const body = [hd('Đường đi của một bài', 'Tuần này · ' + S.posts.length + ' bài'), h('div', 'fp-sps', steps), h('div', 'fp-g2 w', [board, h('div', 'fp-col', [due, late])])];
  return wrap([win('quantri.nhathom.example › ke-hoach › duyet-bai', body, 'Duyệt bài'), callout(sc.callout, tl, sc.callAt ?? 7.4, {right: '30px', bottom: '32px'})]);
}

/* ---------- the monthly report ---------- */
export function fpReport(sc, tl) {
  const k = kpis([
    {label: 'Người xem bài', to: M.reach, fmt: n => (n / 1000).toFixed(1).replace('.', ',') + 'k', delta: pc(M.reach, M.reachPrev), sub: 'Tháng 8: 8,6k'},
    {label: 'Tương tác', to: M.engage, fmt: fmt.num, delta: pc(M.engage, M.engagePrev), sub: 'Tháng 8: ' + fmt.num(M.engagePrev)},
    {label: 'Tin nhắn hỏi mua', to: M.ask, fmt: String, delta: '+' + (M.ask - M.askPrev), sub: 'Tháng 8: ' + M.askPrev},
    {label: 'Bài đúng hạn', value: M.posts[0] + '/' + M.posts[1], sub: 'Đã duyệt và đăng'}
  ], tl, .5, .22);
  const wk = tl.at(h('div', 'fp-cd', [h('b', 'fp-ct', 'Tương tác theo tuần'), barChart({bars: M.weeks.map((v, i) => ({label: 'Tuần ' + (i + 1), v, color: i === 3 ? 'var(--a)' : '#9ab9f5'})), dir: 'v', max: 200}, tl, 1.8, .25)]), 1.7);
  const kinds = tl.at(h('div', 'fp-cd', [h('b', 'fp-ct', 'Tin nhắn theo loại bài'), barChart({bars: M.kinds.map(([l, v], i) => ({label: l, v, color: i ? '#9ab9f5' : 'var(--a)'})), max: 40, vfmt: v => v + ' tin'}, tl, 2.6, .3)]), 2.5);
  const next = tl.at(h('div', 'fp-nx', [ai('trend'), h('div', 0, [h('b', 0, 'Việc đề xuất cho tháng sau'), h('ul', 0, ['Làm thêm bài hỏi đáp: nhận nhiều tin nhất', 'Giữ nhịp 2 bài người thật mỗi tuần', 'Cập nhật mẫu trả lời theo câu khách hỏi'].map(t => h('li', 0, t)))])]), 6);
  tl.go(wk, 3.8, {px: .6, py: .55}); tl.go(kinds, 5.2, {px: .4, py: .45}); tl.go(next, 6.6, {px: .5});
  const body = [hd('Báo cáo ' + PERIOD.label.toLowerCase(), 'So với ' + PERIOD.prev.toLowerCase()), k, h('div', 'fp-g2 b', [wk, kinds]), next];
  return wrap([win('quantri.nhathom.example › bao-cao › thang-9', body, 'Báo cáo tháng'), callout(sc.callout, tl, sc.callAt ?? 7.8, {right: '30px', bottom: '34px'})]);
}

export const mocks = {fpPage, fpProfile, fpRoles, fpSecurity, fpRhythm, fpInbox, fpApprove, fpReport};
