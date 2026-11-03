// Film kit "sdv": the screens of the server-side tracking video: the tags the shop sends from the browser, the drawing of the flow, the Google tag that points to the server, the server container
// (clients and tags), what the server receives, the transformation that keeps two fields back, the box of choices of the customer, the consent the server reads, the test of one page, two weeks side
// by side in GA4, the settings that keep the server running and the log. Sample data from DA_SAMPLE.sv of film-universe.js ("Nhà Thơm" is a made-up shop; the figures are illustrations, the real
// screens of Google may differ). Prefix sd-.
import {h, callout, nf} from '../film-kit.js';
import {wrap, chrome} from './core.js';
import {dwWin, dwTa, dwTaPane, dwTaSec, dwTaTag, dwSite, dwProduct, dwTable, dwCard, dwBtn, dwTag, dwNote, dwKv, dwStats, dwField, dwTg, dwChips, mono, dic} from './dwin.js';
import {gwin, sel, toast} from './gtmv.js';
import {DA_SAMPLE} from '../film-universe.js';

export const deps = ['gtmv', 'dwin', 'atoms'];

const S = DA_SAMPLE, V = S.sv, CALL = {right: '24px', bottom: '22px'};
const out = (win, sc, tl, at = 6.4) => wrap([win, callout(sc.callout, tl, sc.callAt ?? at, CALL)]);
// the cursor goes to a field, the field is outlined, and the outline goes away
const fx = (tl, f, go, off, click) => { tl.go(f, go, {px: .3, click}); tl.on(f, go + (click ? .25 : .1), 'cur'); tl.on(f, off, 'off'); };
const press = (tl, b, t) => { tl.go(b, t, {click: true}); tl.on(b, t + .25, 'press'); };
const sum = a => a.reduce((x, y) => x + y, 0);
const SNAV = [['layers', 'Tổng quan'], ['tag', 'Thẻ'], ['bolt', 'Trình kích hoạt'], ['code', 'Biến'], ['link', 'Máy khách'], ['filter', 'Biến đổi'], ['list', 'Phiên bản'], ['gear', 'Quản trị']];
const WEB = 'tagmanager.google.com/#/container/accounts/6012345/containers/12345/workspaces/12';
// a window of the SERVER container of Tag Manager (its menu has "Máy khách" and "Biến đổi")
const srv = o => gwin({nav: SNAV, prop: 'Nhà Thơm (mẫu) · Máy chủ', url: 'tagmanager.google.com/#/container/accounts/6012345/containers/34567/workspaces/4' + (o.path || ''), sub: V.ws, ...o});
const gcp = o => dwWin('gcp', o);
// a Google Docs window: the title bar and the paper (a lean copy of the one in the kit "gdocs", which would add 16 KB to the kits this video loads)
const MENU = ['Tệp', 'Chỉnh sửa', 'Xem', 'Chèn', 'Định dạng'];
const sdDoc = (o, body) => chrome(o.url, h('div', 'at sd-doc', [
  h('div', 'sd-tb', [h('i', 'sd-ic', [h('b')]), h('div', 'sd-tt', [h('b', 0, o.name), h('span', 'sd-mn', MENU.map(m => h('em', 0, m)))]), h('span', 'sd-sf'), h('span', 'sd-shr', 'Chia sẻ')]),
  h('div', 'sd-pp', [h('div', 'sd-paper', body)])]), 'sd-win', o.title);
// the preview of the server container in Tag Assistant: the messages that came in at the left, the tabs at the right
const srvTa = (tl, tab, body) => {
  const pane = dwTaPane({msgs: V.msgs, cur: 2, tabs: ['Thẻ', 'Máy khách', 'Dữ liệu sự kiện', 'Đồng ý'], tab, body});
  pane.msgs.forEach((m, i) => tl.at(m, .3 + i * .3));
  return {pane, win: dwTa({id: S.gtm, state: 'Đã kết nối', url: 'tagassistant.google.com/#/?source=TAG_MANAGER&id=' + S.gtm + '&mode=server', body: pane})};
};

/* ---------- the situation: every tag of the shop sends from the browser, and the owner has three questions ---------- */
export function sdSit(sc, tl) {
  const to = n => n.startsWith('Ads') ? 'Google Ads' : n.startsWith('GA4') ? 'GA4' : 'GA4, Google Ads';
  const t = dwTable([{t: 'Tên'}, {t: 'Gửi từ', w: '110px'}, {t: 'Gửi tới', w: '104px'}, {t: 'Trình kích hoạt', w: '124px'}], S.tm.tags.map(g => [g[0], dwTag('Trình duyệt', 'o'), to(g[0]), g[2]]), tl, {t0: .4, step: .15});
  const st = dwStats([{l: 'Thẻ gửi thẳng từ trình duyệt', v: String(S.tm.tags.length), s: 'Trong container của website'}, {l: 'Thẻ đi qua máy chủ', v: '0', s: 'Chưa có máy chủ gắn thẻ'}], tl, 2.3, .4);
  const ask = tl.at(h('div', 'gm-sticky', [h('b', 0, 'Ghi chú của chủ shop (mẫu)'), V.ask.map(q => h('span', 0, q))]), 5.3);
  tl.go(t.rows[3], 1.6, {px: .3}); tl.on(t.rows[3], 1.7, 'cur'); tl.on(t.rows[3], 2.5, 'off');
  tl.go(t.rows[4], 2.7, {px: .3}); tl.on(t.rows[4], 2.8, 'cur'); tl.on(t.rows[4], 3.5, 'off');
  tl.go(st.tiles[0], 3.8, {px: .3}); tl.on(st.tiles[0], 3.9, 'sel'); tl.on(st.tiles[0], 4.6, 'off');
  tl.go(st.tiles[1], 4.7, {px: .3}); tl.on(st.tiles[1], 4.8, 'sel');
  return out(gwin({active: 'Thẻ', title: 'Thẻ', sub: S.tm.ws, body: [t, st, ask]}), sc, tl, 6.2);
}

/* ---------- the flow, drawn in a document before anything is built: browser, tagging server, GA4 and Ads ---------- */
export function sdFlow(sc, tl) {
  const nd = (ic, title, sub, cls, extra) => h('div', 'sd-nd ' + (cls || ''), [dic(ic), h('b', 0, title), h('small', 0, sub), extra || null]);
  const ar = () => h('span', 'sd-ar', dic('right'));
  const a = nd('globe', 'Trình duyệt', 'Thẻ trên website gửi yêu cầu đo'), chips = h('p', 'sd-ck', V.flow.checks.map(c => dwTag(c, 'b')));
  const b = nd('gear', 'Máy chủ gắn thẻ', V.host, 'mid', chips), c = nd('link', 'Nơi nhận', V.flow.to);
  const row = h('div', 'sd-fl', [tl.at(a, .6), tl.at(ar(), .9), tl.at(b, 1.2), tl.at(ar(), 1.6), tl.at(c, 1.9)]);
  const nt = tl.at(dwNote('Bản nháp để cả nhóm thống nhất trước khi dựng. Website chưa đổi gì.', 'b'), 5.2);
  tl.go(a, 2.9, {px: .4}); tl.on(a, 3, 'cur'); tl.on(a, 3.9, 'off');
  tl.go(b, 4, {px: .4}); tl.on(b, 4.1, 'cur'); tl.on(b, 5, 'off');
  tl.go(chips, 4.9, {px: .4});
  tl.go(c, 5.8, {px: .4}); tl.on(c, 5.9, 'cur');
  const win = sdDoc({name: 'Luồng đo phía máy chủ – bản nháp', url: 'docs.google.com/document/d/1AbC…/edit', title: 'Luồng đo phía máy chủ - Google Tài liệu'},
    [h('div', 'sd-dh', 'Luồng đo phía máy chủ · bản nháp'), h('p', 'sd-dp', 'Nhà Thơm (mẫu) · soạn trước khi cấu hình'), row, nt]);
  return out(win, sc, tl, 6.4);
}

/* ---------- the Google tag of the website: it gets the address of the server ---------- */
export function sdWebTag(sc, tl) {
  const url = dwField('', 'f'), save = dwBtn('Lưu', 'p'), tid = dwKv('Mã thẻ', [S.mid, dwTag('mẫu')]);
  tl.type(url, 'https://' + V.host, 3, 1.6); fx(tl, url, 2.7, 5);
  tl.go(tid, 1.3, {px: .4}); tl.on(tid, 1.4, 'cur'); tl.on(tid, 2.3, 'off');
  press(tl, save, 6);
  const body = [dwCard('Cấu hình thẻ', [dwKv('Loại thẻ', dwField('Google tag')), tid]),
    dwCard('Cài đặt cấu hình', [dwKv('Tham số', dwField('server_container_url')), dwKv('Giá trị', url)]),
    dwCard('Kích hoạt', dwKv('Trình kích hoạt', dwField(S.tm.tags[0][2]))), h('div', 'gm-act', [dwBtn('Hủy'), save]), toast('Đã lưu thẻ ' + S.tm.tags[0][0], tl, 6.5)];
  return out(gwin({url: WEB + '/tags/1', active: 'Thẻ', title: S.tm.tags[0][0], sub: S.tm.ws, body}), sc, tl, 6.9);
}

/* ---------- the server container: the client that receives the request, and the tags that send it on ---------- */
export function sdSrvTag(sc, tl) {
  const cl = dwTable([{t: 'Tên'}, {t: 'Loại', w: '130px'}, {t: 'Ưu tiên', r: 1, w: '70px'}], V.clients, tl, {t0: .4, step: .15});
  const tg = dwTable([{t: 'Tên'}, {t: 'Loại', w: '130px'}, {t: 'Trình kích hoạt', w: '140px'}], V.tags, tl, {t0: 1.4, step: .2});
  const nt = tl.at(dwNote('Máy khách nhận yêu cầu từ trình duyệt; thẻ quyết định gửi tiếp tới đâu.', 'b'), 5.7);
  tl.go(cl.rows[0], 1.3, {px: .3}); tl.on(cl.rows[0], 1.4, 'cur'); tl.on(cl.rows[0], 2.6, 'off');
  tl.go(tg.rows[0], 2.9, {px: .3}); tl.on(tg.rows[0], 3, 'cur'); tl.on(tg.rows[0], 3.9, 'off');
  tl.go(tg.rows[1], 4, {px: .3}); tl.on(tg.rows[1], 4.1, 'cur'); tl.on(tg.rows[1], 5, 'off');
  tl.go(tg.rows[2], 5.1, {px: .3}); tl.on(tg.rows[2], 5.2, 'cur');
  return out(srv({path: '/tags', active: 'Thẻ', title: 'Thẻ và máy khách', body: [dwCard('Máy khách', cl, {cls: 'gm-flat'}), dwCard('Thẻ', tg, {cls: 'gm-flat'}), nt]}), sc, tl, 6.9);
}

/* ---------- what the server receives for one purchase: the fields in the request ---------- */
export function sdFields(sc, tl) {
  const t = dwTable([{t: 'Trường', w: '128px'}, {t: 'Giá trị'}], V.req.map(([k, v]) => [mono(k), mono(v)]), tl, {t0: .9, step: .2});
  const more = tl.at(h('div', 'sd-more', '… và ' + (V.fields.in - V.req.length) + ' trường khác'), 2.1);
  const nt = tl.at(dwNote('Mã giao dịch và giá trị cần cho việc đo; địa chỉ IP thì không.', 'b'), 5.6);
  const sec = dwTaSec('Trường nhận từ trình duyệt', V.fields.in);
  tl.at(sec, .6);
  const {pane, win} = srvTa(tl, 'Dữ liệu sự kiện', [sec, t, more, nt]);
  tl.go(t.rows[1], 2.6, {px: .3}); tl.on(t.rows[1], 2.7, 'cur'); tl.on(t.rows[1], 3.4, 'off');
  tl.go(t.rows[2], 3.5, {px: .3}); tl.on(t.rows[2], 3.6, 'cur'); tl.on(t.rows[2], 4.3, 'off');
  tl.go(t.rows[4], 4.5, {px: .3}); tl.on(t.rows[4], 4.6, 'warn');
  return out(win, sc, tl, 7);
}

/* ---------- the transformation that keeps two fields back from the tag of Ads, while the other tags still get everything ---------- */
export function sdExclude(sc, tl) {
  const E = V.excl, [p1, p2] = E.params.split(', '), f1 = dwField('', 'f'), f2 = dwField('', 'f'), tagF = dwField('Chọn thẻ…', 'f'), save = dwBtn('Lưu', 'p');
  const params = dwKv('Tham số cần bỏ', h('span', 'sd-pr', [f1, f2])), tag = dwKv('Thẻ', sel(tagF));
  const st = dwStats([{l: 'Trường nhận vào', v: String(V.fields.in), s: 'Từ trình duyệt'}, {l: 'Tới thẻ ' + E.tag, v: String(V.fields.ads), s: 'Sau khi lọc'}, {l: 'Giữ lại', v: String(V.fields.drop), s: E.params}], tl, 5.7, .3);
  tl.type(f1, p1, 1.6, .8); fx(tl, f1, 1.4, 2.6);
  tl.type(f2, p2, 2.8, .8); fx(tl, f2, 2.6, 3.8);
  tl.swap(tagF, [{t: -1, text: 'Chọn thẻ…'}, {t: 4.5, text: E.tag}]); fx(tl, tagF, 4.3, 5.4, true);
  press(tl, save, 6);
  const body = [dwCard('Cấu hình biến đổi', [dwKv('Loại', dwField(E.type)), params]), dwCard('Áp dụng cho', [tag, dwKv('Các thẻ khác', E.rest)]), st,
    h('div', 'gm-act', [dwBtn('Hủy'), save]), toast('Đã lưu biến đổi', tl, 6.5)];
  return out(srv({path: '/transformations/2', active: 'Biến đổi', title: E.type, body}), sc, tl, 6.9);
}

/* ---------- the shop page seen by a customer: the box of choices, measurement on and ads off ---------- */
export function sdBanner(sc, tl) {
  const C = V.consent, sw = C.rows.map(([, on]) => dwTg(!!on)), ops = C.rows.map(([l], i) => h('span', 'sd-op', [sw[i], l]));
  const btns = C.btns.map((b, i) => h('span', i === 1 ? 'y' : '', b));
  const ban = tl.at(h('div', 'dw-ban sd-bn', [h('div', 0, [h('b', 0, C.title), h('small', 0, C.text)]), h('div', 'sd-tgs', ops), h('div', 'dw-bb', btns)]), .5);
  tl.go(sw[1], 2, {px: .4, click: true}); tl.on(sw[1], 2.25, 'on'); tl.on(ops[1], 2.25, 'cur'); tl.on(ops[1], 3.1, 'off');
  tl.go(sw[2], 3.5, {px: .4}); tl.on(ops[2], 3.6, 'cur'); tl.on(ops[2], 4.4, 'off');
  press(tl, btns[1], 5);
  tl.on(ban, 5.7, 'gone');
  const win = dwSite(V.page, [dwProduct({hue: 34}), ban, toast(C.saved, tl, 6)], {cart: 0});
  return out(win, sc, tl, 7);
}

/* ---------- the consent the server reads: analytics granted, ads denied, so the tag of Ads waits ---------- */
export function sdConsent(sc, tl) {
  const t = dwTable([{t: 'Loại', w: '150px'}, {t: 'Trạng thái', w: '100px'}, {t: 'Thẻ liên quan'}], V.state.map(([k, s, g]) => [mono(k), dwTag(s, s === 'Đã cấp' ? 'g' : 'r'), g]), tl, {t0: 1, step: .3});
  const no = dwTaTag(V.tags[1][0], V.why, 'Chưa kích hoạt');
  const sec1 = dwTaSec('Trạng thái đồng ý nhận từ trình duyệt', V.state.length), sec2 = dwTaSec('Thẻ chưa kích hoạt', 1);
  tl.at(sec1, .6); tl.at(sec2, 3.6); tl.at(no, 3.8);
  const {pane, win} = srvTa(tl, 'Đồng ý', [sec1, t, sec2, no]);
  tl.go(t.rows[0], 1.9, {px: .3}); tl.on(t.rows[0], 2, 'cur'); tl.on(t.rows[0], 2.9, 'off');
  tl.go(t.rows[1], 3, {px: .3}); tl.on(t.rows[1], 3.1, 'warn');
  tl.go(no, 4.9, {px: .3}); tl.on(no, 5, 'warn'); tl.on(t.rows[1], 5, 'off');
  return out(win, sc, tl, 6.9);
}

/* ---------- a trial on one page: the Google tag through the server on one product page, the rest still direct ---------- */
export function sdPilot(sc, tl) {
  const t = dwTable([{t: 'Tên'}, {t: 'Gửi tới', w: '100px'}, {t: 'Trình kích hoạt', w: '200px'}], V.pilot, tl, {t0: .4, step: .2});
  const pg = dwKv('Trang thử', mono(V.page)), tm = dwKv('Thời gian', V.trial), ow = dwKv('Người quyết định', V.owner), plan = dwCard('Kế hoạch chạy thử', [pg, tm, ow]);
  tl.at(plan, 2.4);
  const nt = tl.at(dwNote('Mở rộng sang trang khác sau khi số liệu của trang thử đã ổn.', 'b'), 5.6);
  tl.go(t.rows[0], 1.3, {px: .3}); tl.on(t.rows[0], 1.4, 'cur'); tl.on(t.rows[0], 2.3, 'off');
  tl.go(t.rows[1], 2.4, {px: .3}); tl.on(t.rows[1], 2.5, 'cur'); tl.on(t.rows[1], 3.4, 'off');
  tl.go(tm, 4, {px: .4}); tl.on(tm, 4.1, 'cur'); tl.on(tm, 4.8, 'off');
  tl.go(ow, 4.9, {px: .4}); tl.on(ow, 5, 'cur');
  return out(gwin({url: WEB + '/tags', active: 'Thẻ', title: 'Thẻ', sub: S.tm.ws, body: [dwCard('', t, {cls: 'gm-flat'}), plan, nt]}), sc, tl, 6.4);
}

/* ---------- two weeks side by side in GA4: the browser the week before, the server this week ---------- */
export function sdNums(sc, tl) {
  const N = V.nums, d = (a, b) => (b > a ? '+' : b < a ? '−' : '') + Math.abs(b - a);
  const t = dwTable([{t: 'Sự kiện'}, {t: 'Tuần trước', r: 1, w: '96px'}, {t: 'Tuần này', r: 1, w: '96px'}, {t: 'Chênh', r: 1, w: '72px'}], N.rows.map(([n, a, b]) => [n, nf(a), nf(b), d(a, b)]), tl, {t0: .8, step: .2});
  const nt = tl.at(dwNote('Hai tuần không giống hệt nhau, nên chênh nhỏ là bình thường. Xem thêm vài tuần rồi hãy kết luận.', 'b'), 5.4);
  const chips = dwChips(N.weeks);
  tl.go(chips, 1.1, {px: .2});
  [1, 3].forEach((r, k) => { const t0 = 2.4 + k * 1.5; tl.go(t.cell(r, 1), t0, {px: .4}); [1, 2].forEach(j => { tl.on(t.cell(r, j), t0 + .1, 'cur'); tl.on(t.cell(r, j), t0 + 1.2, 'off'); }); });
  const win = dwWin('ga', {url: 'analytics.google.com/analytics/web/#/p348112345/reports/explorer?r=events', open: 'Báo cáo', active: 'Mức độ tương tác', title: 'Sự kiện', sub: 'Trang thử · tuần trước và tuần này', body: [chips, dwCard('', t, {cls: 'gm-flat'}), nt]});
  return out(win, sc, tl, 6.8);
}

/* ---------- keeping the server running: the least number of copies, the own domain and a warning to the team ---------- */
export function sdHost(sc, tl) {
  const mn = dwField('0 (mẫu)'), mx = dwField('3 (mẫu)'), kMin = dwKv('Tối thiểu', mn);
  const dom = dwKv('Tên miền', [mono(V.host), dwTag('Đã xác minh', 'g')]), dns = dwKv('Bản ghi DNS', [dwTag(V.dns[0], 'b'), mono(V.dns[1]), h('small', 'sd-sm', V.dns[2])]);
  const cond = dwKv('Điều kiện', 'Tỷ lệ yêu cầu lỗi trên 5% trong 10 phút (mẫu)'), to = dwKv('Gửi tới', 'Email nhóm vận hành (mẫu)');
  tl.swap(mn, [{t: -1, text: '0 (mẫu)'}, {t: 3.4, text: '1 (mẫu)'}]); fx(tl, mn, 3, 4.5, true);
  tl.go(dom, 4.8, {px: .4}); tl.on(dom, 4.9, 'cur'); tl.on(dom, 5.6, 'off');
  tl.go(dns, 5.7, {px: .4}); tl.on(dns, 5.8, 'cur'); tl.on(dns, 6.4, 'off');
  tl.go(cond, 6.5, {px: .4}); tl.on(cond, 6.6, 'cur');
  const body = [dwCard('Bản sao', [kMin, dwKv('Tối đa', mx)]), dwCard('Tên miền riêng', [dom, dns]), dwCard('Cảnh báo lỗi', [cond, to])];
  return out(gcp({url: 'console.cloud.google.com/run/detail/' + V.region + '/' + V.run + '?project=nhathom-tracking', active: 'Dịch vụ', title: V.run, sub: 'Dịch vụ Cloud Run · ' + V.region, body}), sc, tl, 7.2);
}

/* ---------- the log: what was sent, what was held back and why, and the day with the most held back ---------- */
export function sdLog(sc, tl) {
  const mx = Math.max(...V.blocked), top = V.blocked.indexOf(mx), day = S.days[top];
  const t = dwTable([{t: 'Thời điểm', w: '92px'}, {t: 'Mức', w: '62px'}, {t: 'Nội dung'}], V.log.map(([a, l, x]) => [a, dwTag(l, l === 'WARN' ? 'o' : 'g'), x]), tl, {t0: .4, step: .2});
  const cols = V.blocked.map((v, i) => h('div', 'sd-cl', [h('b', 0, String(v)), h('u', 0, null, {style: `--h:${Math.round(8 + v / mx * 70)}px`}), h('em', 0, S.days[i])])), chart = h('div', 'sd-cc', cols);
  const card = tl.at(dwCard('Sự kiện bị chặn theo ngày', chart, {small: sum(V.blocked) + ' sự kiện · ' + S.week}), 2.4);
  const nt = tl.at(dwNote('Ngày ' + day + ' bị chặn nhiều hơn các ngày khác: mở dòng nhật ký của ngày đó để xem lý do.', 'b'), 5.6);
  tl.go(t.rows[2], 1.4, {px: .3}); tl.on(t.rows[2], 1.5, 'warn'); tl.on(t.rows[2], 3.4, 'off');
  tl.go(cols[top], 4.2, {px: .5, py: .5}); tl.on(cols[top], 4.3, 'hi');
  return out(gcp({url: 'console.cloud.google.com/logs/query?project=nhathom-tracking', active: 'Nhật ký', title: 'Nhật ký', sub: V.run, body: [dwCard('', t, {cls: 'gm-flat'}), card, nt]}), sc, tl, 7);
}

export const mocks = {sdSit, sdFlow, sdWebTag, sdSrvTag, sdFields, sdExclude, sdBanner, sdConsent, sdPilot, sdNums, sdHost, sdLog};
