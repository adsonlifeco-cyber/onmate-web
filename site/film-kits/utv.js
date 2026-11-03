// Film kit "utv": the screens of the Ads Tracking video: the GA4 report with campaign names written five ways, the document with the rule for the name, Google Ads with the campaigns renamed, the
// three parameters of a link, the sheet that builds the links, the page a customer opens from an ad, the realtime test of a link, auto-tagging in Google Ads, the link between Google Ads and GA4,
// clicks against sessions in a sheet, five orders in the order book and the document with the one number to report. Sample data from DA_SAMPLE.ad of film-universe.js ("Nhà Thơm" is a made-up shop;
// the figures are illustrations, the real screens of Google may differ). Prefix ut-.
import {h, callout, nf} from '../film-kit.js';
import {wrap, chrome} from './core.js';
import {gdoc, gwalk} from './gdocs.js';
import {dwWin, dwSite, dwProduct, dwTable, dwStats, dwCard, dwChips, dwBar, dwBtn, dwTag, dwNote, dwSwRow, mono, dic} from './dwin.js';
import {DA_SAMPLE} from '../film-universe.js';

export const deps = ['dwin', 'gdocs', 'atoms'];

const S = DA_SAMPLE, A = S.ad, CALL = {right: '24px', bottom: '22px'};
const out = (win, sc, tl, at = 6.4) => wrap([win, callout(sc.callout, tl, sc.callAt ?? at, CALL)]);
const sum = a => a.reduce((x, y) => x + y, 0);
const DOC = 'docs.google.com/document/d/1AbC…/edit';
const DAYS = ['29/09', '30/09', '01/10', '02/10', '03/10', '04/10', '05/10'];
const range = (...c) => dwBar([dwChips(c), h('span', 'dw-fl'), h('small', 0, 'Đã cập nhật 05/10/2026')]);
// the cursor goes to a row, a tile or a field, which is lit for a moment and then goes back
const pick = (tl, n, go, off, cls = 'cur') => { tl.go(n, go, {px: .3}); tl.on(n, go + .1, cls); if (off) tl.on(n, off, 'off'); };
const press = (tl, b, t) => { tl.go(b, t, {click: true}); tl.on(b, t + .25, 'press'); };
const toast = (text, tl, t) => tl.at(h('div', 'ut-toast', [dic('ok'), h('span', 0, text)]), t);
// a Google Docs window: the title of the document and the page
const doc = (name, body) => { const w = gdoc({name, url: DOC, title: name + ' - Google Tài liệu'}, body); w.classList.add('ut-dc'); return w; };
const note = (text, tl, t, tone = 'b') => tl.at(dwNote(text, tone), t);
// the admin menu of GA4 with the line "Liên kết Google Ads" under "Quản trị"
const ADMIN = [['home', 'Trang chủ'], ['chart', 'Báo cáo'], ['search', 'Khám phá'], ['target', 'Quảng cáo'], ['gear', 'Quản trị', ['Luồng dữ liệu', 'Sự kiện chính', 'Liên kết Google Ads', 'Đối tượng']]];

/* ---------- the situation: the same campaign in five spellings and a row nobody can place ---------- */
export function utSit(sc, tl) {
  const B = A.before, miss = B.rows.find(r => r[0] === '(not set)');
  const t = dwTable([{t: 'Chiến dịch của phiên'}, {t: 'Phiên', r: 1, w: '74px'}, {t: 'Mua hàng', r: 1, w: '82px'}], B.rows.map(([n, s, o]) => [n, nf(s), String(o)]), tl, {t0: .4, step: .17});
  const st = dwStats([{l: 'Tên chiến dịch trong báo cáo', v: String(B.rows.length - 1), s: 'Cho ' + A.names.length + ' chiến dịch thật'}, {l: 'Phiên chưa rõ nguồn', v: String(miss[1]), s: '(not set)'}], tl, 2.2, .35);
  const ask = tl.at(h('div', 'ut-sticky', [h('b', 0, 'Ghi chú của chủ shop (mẫu)'), A.ask.map(q => h('span', 0, q))]), 5.4);
  [2, 3, 4].forEach((r, k) => pick(tl, t.rows[r], 1.4 + k * .8, 2.2 + k * .8));
  pick(tl, t.rows[5], 3.8, 0, 'warn');
  tl.go(st.tiles[1], 4.7, {px: .3}); tl.on(st.tiles[1], 4.8, 'sel');
  const win = dwWin('ga', {open: 'Báo cáo', active: 'Thu nạp', title: 'Thu nạp lưu lượng truy cập', sub: B.range, bar: range(B.range, 'Chiến dịch của phiên'), body: [dwCard('', t, {cls: 'ut-flat'}), st, ask]});
  return out(win, sc, tl, 6.2);
}

/* ---------- the rule for the name of a campaign, written in a document, and the first name typed from it ---------- */
export function utName(sc, tl) {
  const t = dwTable([{t: 'Phần', w: '110px'}, {t: 'Ví dụ', w: '120px'}, {t: 'Quy tắc'}], A.rule.map(([a, b, c]) => [a, mono(b), c]), tl, {t0: .5, step: .25});
  const code = h('code', 'ut-cd', ''), url = tl.at(h('div', 'ut-url', [h('em', 0, 'Tên đầy đủ'), code]), 2);
  pick(tl, t.rows[0], 1.9, 2.9); pick(tl, t.rows[2], 3, 3.9); pick(tl, t.rows[3], 4, 4.9);
  tl.go(url, 5, {px: .3}); tl.type(code, A.names[0], 5.2, 1.7);
  return out(doc('Quy ước tên chiến dịch', [h('div', 'ut-dh', 'Khuôn tên chiến dịch'), h('p', 'ut-dp', 'Nhà Thơm (mẫu) · dùng cho mọi nền tảng quảng cáo'), t, url]), sc, tl, 7);
}

/* ---------- Google Ads: the two campaigns get the new names, the copy stays paused ---------- */
export function utRename(sc, tl) {
  const C = A.camps, cp = A.copy;
  const t = dwTable([{t: 'Chiến dịch'}, {t: 'Trạng thái', w: '108px'}, {t: 'Lượt nhấp', r: 1, w: '84px'}],
    [[C[0][0], dwTag('Đang chạy', 'g'), nf(C[0][2])], [C[1][0], dwTag('Đang chạy', 'g'), nf(C[1][2])], [cp[0], dwTag('Tạm dừng', 'o'), String(cp[1])]], tl, {t0: .4, step: .25});
  C.forEach((c, i) => { const cell = t.cell(i, 0), go = 1.7 + i * 1.7; tl.go(cell, go, {px: .3, click: true}); tl.on(cell, go + .25, 'cur'); tl.swap(cell, [{t: -1, text: c[0]}, {t: go + .6, text: c[1]}]); tl.on(cell, go + 1.5, 'off'); });
  pick(tl, t.rows[2], 5.1, 0, 'warn');
  const nt = note('Tổng lượt nhấp tuần này ' + nf(sum(C.map(c => c[2]))) + '. Bản sao đã tạm dừng, không dùng nữa.', tl, 5.6);
  return out(dwWin('gad', {url: 'ads.google.com/aw/campaigns', active: 'Chiến dịch', title: 'Chiến dịch', sub: S.week, body: [dwCard('', t, {cls: 'ut-flat'}), nt]}), sc, tl, 6.8);
}

/* ---------- the three parameters of a link, and the link they make ---------- */
export function utAnat(sc, tl) {
  const t = dwTable([{t: 'Thông số', w: '118px'}, {t: 'Giá trị'}, {t: 'Trả lời', w: '160px'}], A.utm.map(([k, v, a]) => [mono(k), mono(v), a]), tl, {t0: .5, step: .25});
  const sp = A.utm.map(([k, v]) => h('span', 'ut-up', k + '=' + v));
  const url = tl.at(h('div', 'ut-url', [h('em', 0, 'Liên kết đầy đủ'), h('code', 'ut-cd', ['https://' + A.page, '?', sp[0], '&', sp[1], '&', sp[2]])]), 1.5);
  sp.forEach((s, i) => { pick(tl, t.rows[i], 2.2 + i * 1.3, i < 2 ? 3.4 + i * 1.3 : 0); tl.on(s, 2.3 + i * 1.3, 'cur'); if (i < 2) tl.on(s, 3.4 + i * 1.3, 'off'); });
  const nt = note('Mọi liên kết quảng cáo đều mang đủ ba thông số này.', tl, 6);
  return out(doc('Ba thông số của một liên kết', [h('div', 'ut-dh', 'Ba thông số của một liên kết'), h('p', 'ut-dp', 'Nhà Thơm (mẫu) · gắn vào địa chỉ trang đích'), t, url, nt]), sc, tl, 7);
}

/* ---------- the sheet that builds the links: product, platform, type and month in, the name and the link out ---------- */
export function utBuild(sc, tl) {
  const R = A.sheet, r3 = R[2];
  const st = (t, r, c, ref, fx, to) => ({t, r, c, ref, fx, to});
  const s = gwalk({name: 'nhathom-bang-tao-lien-ket', tabs: ['Tạo liên kết', 'Giá trị cho phép'], head: ['Sản phẩm', 'Nơi gửi', 'Loại', 'Tháng', 'Tên chiến dịch', 'Liên kết'],
    w: ['76px', '64px', '64px', '52px', '190px', 'minmax(0,1fr)'], r: [], rows: [R[0], R[1], [...r3.slice(0, 4), '', '']], total: 9}, tl, [
    st(1.9, 0, 4, 'E2', '=LOWER(B2&"_"&C2&"_"&A2&"_"&D2)'),
    st(3.2, 2, 4, 'E4', '=LOWER(B4&"_"&C4&"_"&A4&"_"&D4)', r3[4]),
    st(4.6, 2, 5, 'F4', r3[5], r3[5])]);
  s.page.appendChild(tl.at(h('div', 'ut-cm', [h('i', 'ut-av', 'H'), h('div', 0, [h('b', 0, 'Hà'), h('span', 0, 'Chọn nơi gửi, loại và tháng là tên và liên kết tự ra.')])]), 5.8));
  return out(s.win, sc, tl, 7);
}

/* ---------- the page a customer opens from the ad: it looks as usual, the link carries the tracking ---------- */
export function utLanding(sc, tl) {
  const R = A.sheet[2], pd = dwProduct(), win = dwSite(R[5].replace('https://', ''), pd, {cart: 0}), sb = win.querySelector('.dw-sb'), addr = win.querySelector('.pf-addr');
  const tip = tl.at(h('div', 'ut-tip', [h('b', 0, 'Thông tin đi kèm liên kết'), h('span', 0, [mono('utm_source'), ' = ' + A.meta[0]]), h('span', 0, [mono('utm_medium'), ' = ' + A.meta[1]]), h('span', 0, [mono('utm_campaign'), ' = ' + R[4]])]), 1.9);
  sb.appendChild(tip);
  sb.appendChild(tl.at(h('div', 'dw-sto', [dic('ok'), h('span', 0, 'Đã thêm vào giỏ hàng (mẫu)')]), 5.1));
  sb.appendChild(tl.at(h('div', 'ut-ev', [dic('bolt'), h('span', 0, ['Phiên này mang nhãn ', mono(A.live[0])])]), 5.9));
  tl.go(addr, 1.4, {px: .5}); tl.on(tip, 4.2, 'gone');
  tl.swap(win.cart, [{t: -1, text: '0'}, {t: 4.9, text: '1'}]);
  tl.go(pd.add, 4.6, {click: true}); tl.on(pd.add, 4.85, 'press');
  return out(win, sc, tl, 6.9);
}

/* ---------- the realtime report: the link opened once shows the source and the campaign it was built with ---------- */
export function utTest(sc, tl) {
  const L = A.live;
  const st = dwStats([{l: 'Người dùng trong 30 phút qua', v: '0', s: 'Thời gian thực'}], tl, .4);
  tl.swap(st.tiles[0].children[1], [{t: -1, text: '0'}, {t: 3, text: String(L[2])}]);
  const t = dwTable([{t: 'Nguồn / phương tiện'}, {t: 'Chiến dịch'}, {t: 'Người dùng', r: 1, w: '86px'}], [[L[0], L[1], String(L[2])]], tl, {t0: 3.1});
  pick(tl, st.tiles[0], 2.5, 3.5, 'sel'); pick(tl, t.rows[0], 3.9, 0); tl.go(t.cell(0, 1), 4.8, {px: .4});
  const nt1 = note('Mở liên kết vừa tạo ở một cửa sổ mới. Vài giây sau, nguồn và chiến dịch hiện ở đây.', tl, .7);
  const nt2 = note('Khớp với bảng tạo liên kết, có thể đưa vào quảng cáo.', tl, 5.7, 'g');
  return out(dwWin('ga', {open: 'Báo cáo', active: 'Theo thời gian thực', title: 'Báo cáo theo thời gian thực', sub: '30 phút qua', body: [nt1, st, dwCard('Nguồn · phương tiện · chiến dịch', t, {cls: 'ut-flat'}), nt2]}), sc, tl, 6.8);
}

/* ---------- Google Ads: auto-tagging is switched on, so every click carries a code GA4 can read ---------- */
export function utAuto(sc, tl) {
  const sw = dwSwRow('Gắn thẻ URL mà mọi người nhấp vào từ quảng cáo của tôi', false, 'Google Ads thêm mã nhấp vào địa chỉ trang đích.'), save = dwBtn('Lưu', 'p');
  tl.go(sw.sw, 2, {px: .4, click: true}); tl.on(sw.sw, 2.25, 'on'); tl.on(sw, 2.25, 'cur'); tl.on(sw, 3.3, 'off');
  const nt = note('Tắt mục này, GA4 có thể thiếu dữ liệu chiến dịch Google Ads.', tl, 3.6);
  press(tl, save, 5.2);
  const body = [dwCard('Gắn thẻ tự động', sw), nt, h('div', 'ut-act', [dwBtn('Hủy'), save]), toast('Đã lưu cài đặt tài khoản', tl, 5.8)];
  return out(dwWin('gad', {url: 'ads.google.com/aw/accountsettings', active: 'Công cụ', title: 'Cài đặt tài khoản', sub: 'Nhà Thơm (mẫu)', body}), sc, tl, 6.9);
}

/* ---------- GA4: the Google Ads account is linked, with the two switches that let the data flow both ways ---------- */
export function utLink(sc, tl) {
  const L = A.link, opt = h('div', 'ut-opt', [h('i'), h('span', 0, [h('b', 0, L.acc), h('em', 0, 'Người liên kết: ' + L.by)])]);
  const s1 = dwSwRow(L.sw[0], true), s2 = dwSwRow(L.sw[1], false), ok = dwBtn('Liên kết', 'p');
  tl.go(opt, 1.4, {px: .4, click: true}); tl.on(opt, 1.65, 'on');
  pick(tl, s1, 2.6, 3.4); tl.go(s2.sw, 3.6, {px: .4, click: true}); tl.on(s2.sw, 3.85, 'on'); tl.on(s2, 3.85, 'cur'); tl.on(s2, 4.8, 'off');
  press(tl, ok, 5.4);
  const body = [dwCard('Tài khoản Google Ads có thể liên kết', opt), dwCard('Cấu hình', [s1, s2]), h('div', 'ut-act', [dwBtn('Hủy'), ok]), toast('Đã liên kết với Google Ads', tl, 6)];
  return out(dwWin('ga', {nav: ADMIN, open: 'Quản trị', active: 'Liên kết Google Ads', url: 'analytics.google.com/analytics/web/#/a1/admin/google-ads-links/new', title: 'Thiết lập liên kết', sub: 'Bước 1 · Chọn tài khoản Google Ads', body}), sc, tl, 7);
}

/* ---------- a sheet that sets the clicks of Google Ads next to the sessions of GA4, day by day ---------- */
export function utRecon(sc, tl) {
  const R = A.recon, dif = R.clicks.map((c, i) => c - R.sessions[i]), top = dif.indexOf(Math.max(...dif)), ck = sum(R.clicks), ss = sum(R.sessions);
  const rows = DAYS.map((d, i) => [d, String(R.clicks[i]), String(R.sessions[i]), String(dif[i]), '']);
  rows.push(['Cộng tuần', String(ck), String(ss), String(ck - ss), '']);
  const st = (t, r, c, ref, fx, to) => ({t, r, c, ref, fx, to});
  const s = gwalk({name: 'nhathom-doi-chieu-nhap-va-phien', tabs: ['Theo ngày', 'Theo chiến dịch'], head: ['Ngày', 'Lượt nhấp · Ads', 'Phiên · GA4', 'Chênh', 'Ghi chú'],
    w: ['76px', '104px', '96px', '64px', 'minmax(0,1fr)'], r: [1, 2, 3], rows, total: 11}, tl, [
    st(1.9, top, 3, 'D' + (top + 2), '=B' + (top + 2) + '-C' + (top + 2)),
    st(3.1, top, 4, 'E' + (top + 2), 'Đang tra', 'Đang tra'),
    st(4.4, rows.length - 1, 1, 'B' + (rows.length + 1), '=SUM(B2:B8)'),
    st(5.5, rows.length - 1, 3, 'D' + (rows.length + 1), '=B' + (rows.length + 1) + '-C' + (rows.length + 1))]);
  s.page.appendChild(tl.at(h('div', 'ut-cm rt', [h('i', 'ut-av', 'H'), h('div', 0, [h('b', 0, 'Hà'), h('span', 0, 'Nhấp và phiên là hai cách đếm nên lệch nhẹ là thường. Ngày lệch nhiều thì tra lại.')])]), 6));
  return out(s.win, sc, tl, 7.2);
}

/* ---------- the order book of the shop: five of the orders that came from ads, and who claims each ---------- */
export function utLedger(sc, tl) {
  const yes = on => on ? dwTag('Nhận', 'g') : h('span', 'ut-no', '–');
  const t = dwTable([{t: 'Mã đơn'}, {t: 'Google Ads', w: '104px'}, {t: 'Meta (mẫu)', w: '104px'}], A.ledger.map(([id, g, m]) => [mono(id), yes(g), yes(m)]), tl, {t0: .5, step: .22});
  A.ledger.forEach((r, i) => { if (r[1] && r[2]) { const go = 2 + (i > 1 ? 1.1 : 0); pick(tl, t.rows[i], go, go + 1, 'warn'); } });
  const nt = note('Đơn hai nơi cùng nhận chỉ được tính một lần trong sổ đơn.', tl, 5.6);
  const page = h('div', 'at ut-adm', [
    h('div', 'ut-ah', [h('i', 'ut-am'), 'Nhà Thơm', h('small', 0, '(mẫu)'), h('span', 'dw-fl'), ['Đơn hàng', 'Sản phẩm', 'Khách hàng'].map((x, i) => h('span', i ? '' : 'on', x))]),
    h('div', 'ut-ab', [h('div', 'ut-ah2', [h('h4', 0, 'Đơn từ quảng cáo'), h('small', 0, S.week)]), dwCard('Trích ' + A.ledger.length + ' trong ' + A.real + ' đơn · ai nhận công', t, {cls: 'ut-flat'}), nt])]);
  return out(chrome('nhathom.example/admin/don-hang', page, 'ut-win', 'Đơn hàng – Nhà Thơm (mẫu)'), sc, tl, 7);
}

/* ---------- the one number to report: the order book says 19, the two platforms add up to 23 ---------- */
export function utMain(sc, tl) {
  const C = A.claim, tot = sum(C.map(c => c[1]));
  const st = dwStats([{l: 'Cộng số hai nền tảng', v: String(tot), s: C[0][0] + ' ' + C[0][1] + ' + Meta ' + C[1][1]}, {l: 'Đơn bị nhận công hai lần', v: String(tot - A.real), s: tot + ' − ' + A.real}, {l: 'Số chính của tuần', v: String(A.real), s: 'Từ sổ đơn của shop'}], tl, .8, .3);
  const t = dwTable([{t: 'Việc', w: '150px'}, {t: 'Dùng số nào'}], [['Báo cáo tổng', 'Số từ sổ đơn'], ['Xem từng nền tảng', 'Số của nền tảng đó, so với tuần trước'], ['Đối chiếu', 'Ghi một dòng mỗi tuần']], tl, {t0: 4.6, step: .25});
  pick(tl, st.tiles[0], 2.2, 3, 'sel'); pick(tl, st.tiles[1], 3.1, 3.9, 'sel'); pick(tl, st.tiles[2], 4, 0, 'sel');
  tl.go(t.rows[0], 5.6, {px: .3}); tl.on(t.rows[0], 5.7, 'cur');
  return out(doc('Số chính của tuần', [h('div', 'ut-dh', 'Số chính của tuần ' + S.week), h('p', 'ut-dp', 'Nhà Thơm (mẫu) · báo cáo tổng lấy một số, các nền tảng để xem riêng'), st, t]), sc, tl, 7);
}

export const mocks = {utSit, utName, utRename, utAnat, utBuild, utLanding, utTest, utAuto, utLink, utRecon, utLedger, utMain};
