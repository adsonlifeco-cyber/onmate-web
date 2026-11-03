// Film kit "data": the measurement side of Performance Marketing, re-created in code: four platform reports side by side, the same month read
// against the CRM, the four roles a channel can play, a link builder with UTM, the lead list with a status, one shared table, a budget move
// and an A/B test. All data is sample data ("Nhà Thơm" is a made-up brand): the figures come from film-universe.js, the platform counts are the
// CLAIM illustration of that file, and every window carries a "dữ liệu mẫu" badge. Real consoles and report tools are decided by their owners
// and change often, so this is an illustration.
import {h, callout} from '../film-kit.js';
import {chrome, wrap, brand} from './core.js';
import {ai, pill, avatar, table, kpi, kpis, progress, check, button, field, toast} from './atoms.js';
import {CUSTOMERS, channel, channelTotals, totals, paidTotals, calc, claimed, ROLES, roleTotals, PLAN_BUDGET, AB_TEST, LEAD_STATUS, PERIOD, fmt} from '../film-universe.js';

export const deps = ['atoms'];

const ORDER = ['gsearch', 'gpmax', 'gshop', 'gdemand', 'yt', 'meta', 'tiktok', 'zads'];
const rn = n => fmt.num(Math.round(n));
const dot = id => id ? h('i', 'dt-dot', null, {style: `background:${channel(id).color}`}) : null;
const nm = id => ({meta: 'Facebook · IG'}[id] || channel(id).name);
const win = (url, body, tab) => chrome(url, h('div', 'at dt-pg', body), 'dt-win', tab);
const hd = (title, sub) => h('div', 'dt-hd', [h('b', 0, title), sub ? h('span', 'dt-sub', sub) : null]);
const ROLE_C = {capture: '#2563eb', create: '#d97706', follow: '#059669', test: '#7c3aed'};

/* ---------- four platform reports, each counting in its own way ---------- */
const PL = [
  {n: 'Google Ads', b: 'Google', ids: ['gsearch', 'gpmax', 'gshop', 'gdemand', 'yt']},
  {n: 'Meta Ads', b: 'Facebook', ids: ['meta']},
  {n: 'TikTok Ads', b: 'TikTok', ids: ['tiktok']},
  {n: 'Zalo Ads', b: 'Zalo', ids: ['zads']}
];
export function dtPlatforms(sc, tl) {
  const sums = PL.map(p => { const cost = totals(p.ids).cost, cl = p.ids.reduce((a, id) => a + claimed(id), 0); return {cost, cl, cpa: calc.cpa(cost, cl)}; });
  const panels = PL.map((p, i) => {
    const s = sums[i], t = .7 + i * .8;
    return tl.at(h('div', 'dt-pn', [
      h('div', 'dt-ph', [brand(p.b), h('b', 0, p.n), h('span', 'dt-fl'), h('span', 'dt-own', 'Báo cáo của nền tảng')]),
      kpi({label: 'Chuyển đổi nền tảng báo', to: s.cl, fmt: rn}, tl, t + .15),
      h('div', 'dt-pr', [h('span', 0, 'Chi phí'), h('b', 0, fmt.vndShort(s.cost))]),
      h('div', 'dt-pr', [h('span', 0, 'Chi phí mỗi chuyển đổi'), h('b', 0, fmt.vnd(Math.round(s.cpa)))])
    ]), t);
  });
  const total = sums.reduce((a, s) => a + s.cl, 0);
  const sum = tl.at(h('div', 'dt-sum', [
    h('span', 'dt-sl', 'Cộng bốn báo cáo'),
    h('b', 'dt-eq', sums.map(s => rn(s.cl)).join(' + ') + ' = ' + rn(total)),
    pill('Một khách có thể bị tính nhiều lần', 'warn')
  ]), 4.9);
  tl.go(panels[1], 2.2, {px: .8, py: .5}); tl.go(sum, 5.4, {px: .5});
  const body = [hd('Bốn báo cáo, bốn con số', PERIOD.label), h('div', 'dt-g2', panels), sum];
  return wrap([win('quangcao.nhathom.example/bao-cao/nen-tang', body, 'Báo cáo nền tảng'), callout(sc.callout, tl, sc.callAt ?? 6, {right: '34px', bottom: '36px'})]);
}

/* ---------- the same month: what the platforms report against what the CRM confirms ---------- */
export function dtGap(sc, tl) {
  const rows = ORDER.map(id => { const t = channelTotals(id), cl = claimed(id); return {id, name: nm(id), cost: t.cost, cl, crm: t.orders, gap: cl - t.orders}; });
  const sm = k => rows.reduce((a, r) => a + r[k], 0);
  const k = kpis([
    {label: 'Chi phí ' + PERIOD.label.toLowerCase(), value: fmt.vndShort(sm('cost')), sub: '8 chiến dịch'},
    {label: 'Nền tảng báo', to: sm('cl'), fmt: rn, sub: 'Cộng các báo cáo'},
    {label: 'CRM xác nhận', to: sm('crm'), fmt: rn, sub: 'Mỗi đơn đếm một lần', sel: true},
    {label: 'Chênh lệch', to: sm('gap'), fmt: n => '+' + rn(n), sub: 'Phần đếm trùng', color: '#e37400'}
  ], tl, .5, .25);
  const tb = table({
    cols: [
      {k: 'name', t: 'Kênh', w: '1.5fr', f: (v, r) => h('span', 'dt-chn', [dot(r.id), v])},
      {k: 'cost', t: 'Chi phí', r: true, w: '.9fr', f: v => fmt.vndShort(v)},
      {k: 'cl', t: 'Nền tảng báo', r: true, w: '1fr', f: rn},
      {k: 'crm', t: 'CRM xác nhận', r: true, w: '1fr', f: rn},
      {k: 'gap', t: 'Chênh', r: true, w: '.7fr', f: v => h('b', 'dt-gp', '+' + v)}
    ],
    rows, total: {name: 'Tổng', cost: sm('cost'), cl: sm('cl'), crm: sm('crm'), gap: sm('gap')}, t0: 1.9, step: .28, cls: 'dt-tbl', sel: 4, selAt: 5.2
  }, tl);
  tl.go(tb.rows[4], 4.9, {px: .5});
  const body = [hd('Báo cáo tổng hợp các kênh', PERIOD.label), k, tb];
  return wrap([win('quangcao.nhathom.example/bao-cao/tong-hop-kenh', body, 'Tổng hợp các kênh'), callout(sc.callout, tl, sc.callAt ?? 5.8, {right: '30px', bottom: '58px'})]);
}

/* ---------- the four roles ---------- */
const ROLE_SUB = {capture: 'Khách đang tìm mua', create: 'Khách chưa biết thương hiệu', follow: 'Khách đã ghé hoặc đã mua', test: 'Cách làm mới'};
const ROLE_READ = {
  capture: 'Chi phí mỗi lead, đơn; tách riêng nhu cầu tên thương hiệu.',
  create: 'Người tiếp cận, lượt xem, lượt tìm thương hiệu; không chỉ chi phí ngắn hạn.',
  follow: 'Hoàn tất, lead phù hợp; loại người đã mua.',
  test: 'Một biến, tiêu chí đặt trước, đủ thời gian.'
};
export function dtRoles(sc, tl) {
  const cards = ROLES.map((r, i) => {
    const c = ROLE_C[r.id], t = .8 + i * 1.15;
    const chips = r.ch.length ? r.ch.map(id => h('span', 'dt-cp', [dot(id), nm(id)])) : [h('span', 'dt-cp none', 'Chọn theo từng thử nghiệm')];
    const n = tl.at(h('div', 'dt-rl', [
      h('div', 'dt-rh', [h('i', 'dt-rd', null, {style: `background:${c}`}), h('b', 0, r.name), h('span', 'dt-fl'), h('small', 'dt-rs', ROLE_SUB[r.id])]),
      h('small', 'dt-lb', 'Kênh thường dùng'), h('div', 'dt-cps', chips),
      h('small', 'dt-lb', 'Đọc kết quả bằng'), h('p', 'dt-rd2', ROLE_READ[r.id])
    ], {style: `--c:${c}`}), t);
    tl.on(n, t + .05, 'cur');
    if (i < ROLES.length - 1) tl.on(n, t + 1.1, 'past');
    return n;
  });
  cards.forEach((n, i) => tl.go(n, .8 + i * 1.15 + .1, {px: .5, py: .3}));
  const body = [hd('Vai trò của từng kênh', 'Mỗi kênh một việc'), h('div', 'dt-g2', cards)];
  return wrap([win('quangcao.nhathom.example/ke-hoach/vai-tro-kenh', body, 'Vai trò kênh'), callout(sc.callout, tl, sc.callAt ?? 6, {right: '34px', bottom: '34px'})]);
}

/* ---------- a link with UTM: the same naming for every channel ---------- */
const UTM = {url: 'nhathom.example/nen-go-dan-huong', src: 'facebook', med: 'paid_social', camp: 'meta_bo_suu_tap_t9'};
export function dtUtm(sc, tl) {
  const fields = [
    field({label: 'Trang đích', typed: UTM.url, dur: 1.5, icon: 'link'}, tl, .8),
    field({label: 'utm_source', typed: UTM.src, dur: .7}, tl, 2.6),
    field({label: 'utm_medium', typed: UTM.med, dur: .9}, tl, 3.5),
    field({label: 'utm_campaign', typed: UTM.camp, dur: 1.3}, tl, 4.6)
  ];
  const q = ['?utm_source=' + UTM.src, '&utm_medium=' + UTM.med, '&utm_campaign=' + UTM.camp];
  const url = h('code', 'dt-url', 'Điền các ô để tạo liên kết');
  tl.swap(url, [{t: -1, text: 'Điền các ô để tạo liên kết'}, {t: 2.4, text: UTM.url}, {t: 3.4, text: UTM.url + q[0]}, {t: 4.6, text: UTM.url + q[0] + q[1]}, {t: 6, text: UTM.url + q.join('')}]);
  tl.on(url, 2.4, 'on');
  const copy = button('Sao chép liên kết', {icon: 'link', pressAt: 6.7}, tl);
  fields.forEach((f, i) => { const t = [.8, 2.6, 3.5, 4.6][i]; tl.go(f, t - .5, {}); tl.go(f, t - .1, {click: true}); });
  tl.go(copy, 6.2, {}); tl.go(copy, 6.65, {click: true});
  const left = h('div', 'dt-card', [h('b', 'dt-ct', 'Tạo liên kết có UTM'), fields, h('div', 'dt-res', [h('small', 0, 'Liên kết hoàn chỉnh'), url]), copy]);
  const ids = ['gsearch', 'meta', 'tiktok', 'yt', 'zads'];
  const tb = table({
    cols: [
      {k: 'name', t: 'Kênh', w: '1.3fr', f: (v, r) => h('span', 'dt-chn', [dot(r.id), v])},
      {k: 'src', t: 'utm_source', w: '.95fr', f: v => h('code', 'dt-cd', v)},
      {k: 'med', t: 'utm_medium', w: '1.2fr', f: v => h('code', 'dt-cd', v)}
    ],
    rows: ids.map(id => ({id, name: nm(id), src: channel(id).utm[0], med: channel(id).utm[1]})), t0: 5.1, step: .22, cls: 'dt-tbl tight', sel: 1, selAt: 6.4
  }, tl);
  const right = h('div', 'dt-card', [h('b', 'dt-ct', 'Quy tắc chung cho mọi kênh'), h('small', 'dt-ns', 'Mỗi liên kết quảng cáo mang đủ ba tham số này.'), tb]);
  const body = [hd('Bộ tài nguyên đo lường', 'Liên kết'), h('div', 'dt-two', [left, right]), toast('Đã sao chép liên kết', tl, 6.9)];
  return wrap([win('quangcao.nhathom.example/bo-tai-nguyen/lien-ket', body, 'Liên kết'), callout(sc.callout, tl, sc.callAt ?? 5.4, {right: '26px', bottom: '70px'})]);
}

/* ---------- the CRM lead list: a status for every customer ---------- */
const ST = {fit: 'Phù hợp', talk: 'Đang tư vấn', new: 'Chưa liên hệ', bad: 'Sai nhu cầu'};
export function dtLog(sc, tl) {
  const cnt = k => CUSTOMERS.filter(c => LEAD_STATUS[c.id] === k).length;
  const pick = CUSTOMERS.findIndex(c => LEAD_STATUS[c.id] === 'new' && c.first === 'yt');
  const stNodes = [];
  const rows = CUSTOMERS.map((c, i) => ({id: c.id, i, name: c.name, src: channel(c.first).utm.join(' / '), camp: channel(c.first).campaign, st: LEAD_STATUS[c.id]}));
  const tb = table({
    cols: [
      {k: 'name', t: 'Khách', w: '1.15fr', f: (v, r) => h('span', 'dt-chn', [avatar(v, 20 + r.i * 28, 20), v])},
      {k: 'src', t: 'Nguồn', w: '1.55fr', f: v => h('code', 'dt-cd', v)},
      {k: 'camp', t: 'Chiến dịch', w: '1.45fr'},
      {k: 'st', t: 'Trạng thái', w: '1fr', f: (v, r) => { const n = h('span', 'dt-st ' + v, ST[v]); stNodes[r.i] = n; return n; }}
    ],
    rows, t0: .9, step: .17, cls: 'dt-tbl dense', sel: pick, selAt: 4.3
  }, tl);
  const stat = stNodes[pick];
  tl.swap(stat, [{t: -1, text: ST.new}, {t: 5.2, text: ST.fit}]); tl.on(stat, 5.2, 'up');
  const tabNode = (label, n, key) => { const b = h('b', 0, String(n)); return [h('span', 'dt-tab' + (key === 'all' ? ' on' : ''), [label, b]), b]; };
  const tabs = [tabNode('Tất cả', CUSTOMERS.length, 'all'), tabNode(ST.fit, cnt('fit')), tabNode(ST.talk, cnt('talk')), tabNode(ST.new, cnt('new')), tabNode(ST.bad, cnt('bad'))];
  tl.swap(tabs[1][1], [{t: -1, text: String(cnt('fit'))}, {t: 5.2, text: String(cnt('fit') + 1)}]);
  tl.swap(tabs[3][1], [{t: -1, text: String(cnt('new'))}, {t: 5.2, text: String(cnt('new') - 1)}]);
  const bar = h('div', 'dt-tabs', tabs.map(t => t[0]));
  tl.at(bar, .4);
  tl.go(stat, 4.4, {}); tl.go(stat, 4.9, {click: true});
  const body = [hd('Khách tiềm năng', PERIOD.label + ' · khách mẫu'), bar, tb, toast('Đã lưu trạng thái', tl, 5.4)];
  return wrap([win('crm.nhathom.example/khach-tiem-nang', body, 'Khách tiềm năng'), callout(sc.callout, tl, sc.callAt ?? 6.4, {right: '30px', bottom: '34px'})]);
}

/* ---------- one table for every channel: cost per confirmed order and ROAS, from the CRM ---------- */
export function dtDashboard(sc, tl) {
  const rows = ORDER.map(id => ({id, ...channelTotals(id)})).sort((a, b) => a.cpa - b.cpa);
  const T = paidTotals(), max = 180000;
  const k = kpis([
    {label: 'Chi phí', value: fmt.vndShort(T.cost), sub: PERIOD.label},
    {label: 'Doanh thu đơn (CRM)', value: fmt.vndShort(T.revenue), sub: 'Đơn đã xác nhận'},
    {label: 'ROAS', value: fmt.x(T.roas), sub: 'Doanh thu ÷ chi phí'},
    {label: 'Chi phí mỗi đơn', value: fmt.vnd(Math.round(T.cpa)), sub: 'Theo CRM'}
  ], tl, .5, .22);
  const tb = table({
    cols: [
      {k: 'id', t: 'Kênh', w: '1.45fr', f: id => h('span', 'dt-chn', [dot(id), nm(id)])},
      {k: 'orders', t: 'Đơn', r: true, w: '.5fr', f: rn},
      {k: 'revenue', t: 'Doanh thu', r: true, w: '.85fr', f: v => fmt.vndShort(v)},
      {k: 'roas', t: 'ROAS', r: true, w: '.6fr', f: v => fmt.x(v)},
      {k: 'cpa', t: 'Chi phí mỗi đơn', w: '1.75fr', f: (v, r) => h('span', 'dt-bw', [h('i', 0, null, {style: `--f:${(v / max).toFixed(3)};background:${channel(r.id).color}`}), h('b', 0, fmt.vnd(Math.round(v)))])}
    ],
    rows, t0: 1.7, step: .3, cls: 'dt-tbl dt-bars', sel: rows.length - 1, selAt: 5.6
  }, tl);
  tl.go(tb.rows[rows.length - 1], 5.1, {px: .5});
  const body = [hd('Một bảng cho mọi kênh', 'Xếp theo chi phí mỗi đơn'), k, tb];
  return wrap([win('quangcao.nhathom.example/bao-cao/chi-phi-moi-khach', body, 'Bảng chung'), callout(sc.callout, tl, sc.callAt ?? 6.2, {right: '30px', bottom: '44px'})]);
}

/* ---------- moving budget between roles and channels ---------- */
export function dtBudget(sc, tl) {
  const roles = ROLES.map(r => ({...r, c: ROLE_C[r.id], now: roleTotals(r).cost, plan: PLAN_BUDGET * r.plan}));
  const spent = roles.reduce((a, r) => a + r.now, 0);
  const seg = (list, key, tot) => list.map(r => { const f = r[key] / tot; return h('i', 'dt-sg', f > .04 ? Math.round(f * 100) + '%' : null, {style: `--w:${(f * 100).toFixed(2)}%;background:${r.c}`}); });
  const b1 = h('div', 'dt-sbar', seg(roles, 'now', spent)), b2 = h('div', 'dt-sbar', seg(roles, 'plan', PLAN_BUDGET));
  tl.on(b1, .8); tl.on(b2, 1.9);
  const leg = tl.at(h('div', 'at-leg', roles.map(r => h('span', 0, [h('i', 0, null, {style: `background:${r.c}`}), r.name]))), 1);
  const bars = h('div', 'dt-sbs', [
    h('div', 'dt-sbr', [h('span', 0, 'Tháng 9 · đã chi'), b1, h('b', 0, fmt.vndShort(spent))]),
    h('div', 'dt-sbr', [h('span', 0, 'Tháng 10 · kế hoạch'), b2, h('b', 0, fmt.vndShort(PLAN_BUDGET))]),
    leg
  ]);
  const tb = table({
    cols: [
      {k: 'name', t: 'Vai trò', w: '1.3fr', f: (v, r) => h('span', 'dt-chn', [h('i', 'dt-dot', null, {style: `background:${r.c}`}), v])},
      {k: 'now', t: 'Tháng 9', r: true, w: '1fr', f: v => fmt.vndShort(v)},
      {k: 'plan', t: 'Kế hoạch T10', r: true, w: '1fr', f: v => fmt.vndShort(v)},
      {k: 'gap', t: 'Chênh', r: true, w: '1fr', f: (v, r) => h('b', 'dt-gp ' + (v >= 0 ? 'up' : 'dn'), (v >= 0 ? '+' : '−') + fmt.vndShort(Math.abs(v)))}
    ],
    rows: roles.map(r => ({...r, gap: r.plan - r.now})), t0: 2.9, step: .22, cls: 'dt-tbl dense'
  }, tl);
  const step = Math.round(channelTotals('zads').cost * .2 / 1000) * 1000;
  const side = (id, sign) => h('div', 'dt-mc', [h('span', 'dt-chn', [dot(id), channel(id).name]), h('b', sign, (sign === 'dn' ? '−' : '+') + fmt.vnd(step)), h('small', 0, fmt.vnd(Math.round(channelTotals(id).cpa)) + ' mỗi đơn · tháng 9')]);
  const save = button('Lưu kế hoạch', {pressAt: 7}, tl);
  const mv = tl.at(h('div', 'dt-mv', [
    h('div', 'dt-mt', [ai('sync'), h('b', 0, 'Ví dụ dời trong một vai trò'), pill('Số mẫu', 'info')]),
    h('div', 'dt-mr', [side('gdemand', 'dn'), h('i', 'dt-ar', [ai('right')]), side('zads', 'up')]),
    h('div', 'dt-mf', [h('small', 0, 'Tăng từng bước, không quá 20% mỗi lần; đo lại rồi mới dời tiếp.'), save])
  ]), 4.9);
  tl.go(save, 6.5, {}); tl.go(save, 6.95, {click: true});
  const body = [hd('Phân bổ ngân sách', 'Ngân sách tháng 10 · ' + fmt.vndShort(PLAN_BUDGET) + ' (số mẫu)'), bars, tb, mv, toast('Đã lưu kế hoạch', tl, 7.2)];
  return wrap([win('quangcao.nhathom.example/ke-hoach/phan-bo-ngan-sach', body, 'Phân bổ ngân sách'), callout(sc.callout, tl, sc.callAt ?? 3.9, {right: '30px', top: '196px'})]);
}

/* ---------- a test with one change and a criterion set in advance ---------- */
export function dtTests(sc, tl) {
  const A = AB_TEST.a, B = AB_TEST.b, drop = Math.round((1 - B.cpl / A.cpl) * 100);
  const setup = kpis([
    {label: 'Biến thử nghiệm', value: 'Video mở đầu'},
    {label: 'Chia lưu lượng', value: `${AB_TEST.split} / ${100 - AB_TEST.split}`},
    {label: 'Thời gian chạy', value: `${AB_TEST.weeks} tuần`},
    {label: 'Tiêu chí', value: 'Chi phí mỗi lead', sub: 'Đặt trước khi chạy'}
  ], tl, .5, .22, 'dt-k4');
  const wks = tl.at(h('div', 'dt-wks', [h('small', 0, 'Đang chạy'), Array.from({length: AB_TEST.weeks}, (_, i) => { const w = h('span', 'dt-wk', 'Tuần ' + (i + 1)); tl.on(w, 1.9 + i * .55); return w; })]), 1.7);
  const arm = (x, win, t) => tl.at(h('div', 'dt-arm' + (win ? ' win' : ''), [
    h('div', 'dt-ah', [h('b', 0, (win ? 'B · ' : 'A · ') + x.name), win ? pill('Thấp hơn ' + drop + '%', 'ok') : null]),
    kpi({label: 'Chi phí mỗi lead', to: x.cpl, fmt: n => fmt.vnd(Math.round(n / 1000) * 1000), sub: x.tag}, tl, t + .15),
    progress(x.cpl / A.cpl, tl, t + .3, win ? 'ok' : '')
  ]), t);
  const res = h('div', 'dt-two eq', [arm(A, false, 4.2), arm(B, true, 4.9)]);
  const rules = ['Chỉ đổi một thứ', 'Chạy đủ thời gian trước khi kết luận', 'Đọc cả chất lượng lead trong CRM'];
  const vd = tl.at(h('div', 'dt-vd', [h('b', 0, 'Trước khi kết luận'), rules.map((r, i) => check(r, false, tl, 6.4 + i * .65))]), 6.1);
  const body = [hd('Thử nghiệm A/B', 'Số mẫu'), setup, wks, res, vd];
  return wrap([win('quangcao.nhathom.example/thu-nghiem/a-b', body, 'Thử nghiệm A/B'), callout(sc.callout, tl, sc.callAt ?? 8.6, {right: '30px', top: '222px'})]);
}

export const mocks = {dtPlatforms, dtGap, dtRoles, dtUtm, dtLog, dtDashboard, dtBudget, dtTests};
