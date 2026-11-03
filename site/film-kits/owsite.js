// Film kit "owsite": the screens of the SEO website video: Search Console with two pages for one search, the content map, the pairs of pages for one need, the redirect page of the site admin,
// the service page a customer reads, the map of the links between pages, the editor where the words of a link are fixed, the page about the shop, the phone, the contact form, the log of
// requests and the monthly report. Sample data from SEO_SAMPLE.ow of film-universe.js ("Nhà Thơm" is a made-up shop; the figures are illustrations); nothing here promises a ranking. Prefix ow-.
import {h, html, callout, nf} from '../film-kit.js';
import {chrome, wrap} from './core.js';
import {ai} from './atoms.js';
import {gwalk, gchip} from './gdocs.js';
import {SEO_SAMPLE} from '../film-universe.js';

export const deps = ['gdocs', 'atoms'];

const S = SEO_SAMPLE, K = S.ow, CALL = {right: '24px', bottom: '22px'};
const win = (url, body, tab, cls) => chrome(url, h('div', 'at ow-pg ' + (cls || ''), body), 'ow-win', tab);
const note = (tl, text, at, cls) => tl.at(h('div', 'ow-nt ' + (cls || ''), [ai('info'), h('span', 0, text)]), at);
const TONE = {'Đủ nội dung': 'ok', 'Còn thiếu ý': 'warn', 'Nên gộp': 'bad', 'Gộp vào một trang': 'warn', 'Giữ nguyên': 'ok', 'Phân vai riêng': 'info', 'Làm trang tổng hợp': 'info',
  'Đã gọi lại': 'ok', 'Đã trả lời': 'ok', 'Cần gọi lại': 'warn', 'Chưa liên lạc được': 'bad'};

/* ---------- Search Console: the left menu (the active item is marked), the top bar, then the report ---------- */
const NAV = [['Tổng quan', 'home'], ['Kiểm tra URL', 'search'], ['Hiệu suất', null], ['Kết quả tìm kiếm', 'sub'], ['Lập chỉ mục', null], ['Trang', 'sub'], ['Sơ đồ trang web', 'sub'], ['Cài đặt', 'gear']];
const scw = (active, page, tab) => win('search.google.com/search-console', [
  h('div', 'ow-nv', [h('div', 'ow-pr', [h('i', 0, 'N'), h('span', 0, S.site), ai('down')]),
    NAV.map(([t, k]) => h('div', 'ow-ni' + (k === 'sub' ? ' sub' : k ? ' top' : ' grp') + (t === active ? ' cur' : ''), [k && k !== 'sub' ? ai(k) : null, h('span', 0, t)]))]),
  h('div', 'ow-mn', [h('div', 'ow-tp', [h('div', 'ow-sb', [ai('search'), h('span', 0, 'Kiểm tra mọi URL trong ' + S.site)]), h('span', 'ow-sf'), h('i', 'ow-av', 'N')]), h('div', 'ow-bd', page)])], tab || 'Search Console', 'ow-sc');

/* ---------- the situation: one search, two addresses of the same shop that share it ---------- */
export function owPerf(sc, tl) {
  const Q = K.split;
  const tabs = ['Truy vấn', 'Trang', 'Quốc gia', 'Thiết bị'].map((t, i) => h('span', 'ow-tab' + (i === 0 ? ' on' : ''), t));
  tl.on(tabs[0], 1.4, 'off'); tl.on(tabs[1], 1.4, 'on');
  const chips = h('div', 'ow-fs', [h('span', 'ow-fc', 'Loại tìm kiếm: Web'), h('span', 'ow-fc', 'Ngày: 3 tháng qua'), tl.at(h('span', 'ow-fc q', ['Truy vấn: “' + Q.query + '”']), .5)]);
  const head = h('div', 'ow-tr hd', ['Trang hàng đầu', 'Lượt nhấp', 'Hiển thị', 'CTR', 'Vị trí'].map((t, i) => h('span', 'ow-c' + (i + 1), t)));
  const rows = Q.rows.map((r, i) => tl.at(h('div', 'ow-tr', [h('span', 'ow-c1', r[0]), h('span', 'ow-c2', nf(r[1])), h('span', 'ow-c3', nf(r[2])), h('span', 'ow-c4', r[3]), h('span', 'ow-c5', r[4])]), 1.7 + i * .25));
  const nt = note(tl, 'Hai địa chỉ cùng hiện cho một cụm tìm.', 6.1, 'sh');
  tl.go(tabs[1], 1.1, {px: .5, click: true});
  tl.go(rows[0], 2.8, {px: .25}); tl.mark(rows[0], 2.9); tl.on(rows[0], 3.8, 'off');
  tl.go(rows[1], 4, {px: .25}); tl.mark(rows[1], 4.1); tl.on(rows[1], 5, 'off');
  tl.go(rows[3], 5.2, {px: .25}); tl.mark(rows[3], 5.3);
  return wrap([scw('Kết quả tìm kiếm', [h('div', 'ow-hd', [h('b', 0, 'Hiệu suất trên Kết quả tìm kiếm'), h('span', 'ow-sf'), h('span', 'ow-ex', [ai('download'), 'Xuất'])]), chips,
    h('div', 'ow-tabs', tabs), h('div', 'ow-tb', [head, rows]), nt]), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- the content map: one page, one job; the cursor reads the role, the page with ideas missing and the page to merge ---------- */
export function owMap(sc, tl) {
  const rows = K.pages.map(([n, role, addr, st]) => [n, role, addr, gchip(st, TONE[st])]);
  const st = (t, r, c) => ({t, r, c, ref: 'ABCD'[c] + (r + 2), fx: K.pages[r][c]});
  const s = gwalk({name: 'Sơ đồ nội dung website Nhà Thơm', tabs: ['Sơ đồ', 'Ghi chú'], head: ['Trang', 'Vai trò', 'Địa chỉ', 'Tình trạng'], w: ['118px', '148px', '134px', 'minmax(0,1fr)'], r: [], rows, total: 9},
    tl, [st(1.9, 1, 1), st(3.2, 2, 3), st(4.5, 3, 3)]);
  s.grid.classList.add('ow-wr');
  const cm = tl.at(h('div', 'ow-cm sh', [h('i', 'ow-av', 'T'), h('div', 0, [h('b', 0, 'Thảo'), h('span', 0, 'Trang này lặp ý của hai trang trên. Gộp lại, đừng thêm trang mới.')])]), 5.6);
  s.page.appendChild(cm);
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- pairs of pages for one need: the sheet, and a card that sets the two pages side by side ---------- */
export function owDupe(sc, tl) {
  const D = K.dupes, A = K.split.rows[0], B = K.split.rows[1];
  const rows = D.map(([p, idea, same, way]) => [p, idea, same, gchip(way, TONE[way])]);
  const st = (t, r, c) => ({t, r, c, ref: 'ABCD'[c] + (r + 2), fx: D[r][c]});
  const s = gwalk({name: 'Trang trùng ý tìm kiếm', tabs: ['Trùng ý', 'Đã xử lý'], head: ['Trang', 'Ý tìm kiếm chính', 'Trang cùng ý', 'Cách xử lý'], w: ['126px', '144px', '112px', 'minmax(0,1fr)'], r: [], rows, total: 9},
    tl, [st(1.8, 0, 2), st(3, 0, 3), st(4.2, 2, 3)]);
  s.grid.classList.add('ow-wr');
  const pc = (r, label, line, keep) => h('div', 'ow-pc' + (keep ? ' keep' : ''), [h('em', 0, label), h('b', 0, r[0]), h('span', 0, `${r[1]} nhấp · ${nf(r[2])} hiển thị`), h('span', 0, line)]);
  const a = pc(A, 'Trang A', 'Ngắn, chưa có quy trình'), b = pc(B, 'Trang B', 'Đủ nội dung hơn', true);
  const vs = tl.at(h('div', 'ow-vs', [h('b', 0, 'Hai trang cho cùng một nhu cầu'), h('div', 'ow-vc', [a, b]), h('div', 'ow-vv', [ai('ok'), h('span', 0, 'Giữ ' + B[0] + ', chuyển ' + A[0] + ' sang đó')])]), 4.9);
  s.page.appendChild(vs);
  tl.go(a, 5.5, {px: .5}); tl.mark(a, 5.6); tl.on(a, 6.4, 'off'); tl.go(b, 6.5, {px: .5}); tl.mark(b, 6.6);
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the admin of the website: a redirect is typed in, added, and the new row is checked ---------- */
export function owRedirect(sc, tl) {
  const R = K.redirects, f = h('span', 'ow-f1'), g = h('span', 'ow-f1');
  tl.type(f, R[0][0], 1.1, 1.4); tl.type(g, R[0][1], 2.8, 1.6);
  const i1 = h('div', 'ow-in', [f]), i2 = h('div', 'ow-in', [g]), sel = h('div', 'ow-in sl', [h('span', 0, '301 – Chuyển vĩnh viễn'), ai('down')]), add = h('span', 'ow-bt', 'Thêm chuyển hướng');
  const lab = (t, n) => h('div', 'ow-lb', [h('span', 0, t), n]);
  const form = h('div', 'ow-fm', [h('b', 0, 'Thêm chuyển hướng'), h('div', 'ow-r2', [lab('Địa chỉ cũ', i1), lab('Chuyển tới', i2)]), h('div', 'ow-r2 bt', [lab('Kiểu', sel), add])]);
  const ps = h('span', 'ow-ps');
  tl.swap(ps, [{t: -1, text: 'Đang kiểm tra…'}, {t: 7, text: 'Đang chạy'}]); tl.on(ps, 7, 'ok');
  const tr = (r, st) => h('div', 'ow-rr', [h('span', 'ow-r1', r[0]), h('span', 'ow-r1', r[1]), h('span', 'ow-r3', r[2]), st]);
  const hd = h('div', 'ow-rr hd', [h('span', 'ow-r1', 'Từ'), h('span', 'ow-r1', 'Tới'), h('span', 'ow-r3', 'Kiểu'), h('span', 'ow-ps', 'Trạng thái')]);
  const old1 = tr(R[1], h('span', 'ow-ps ok', R[1][3])), old2 = tr(R[2], h('span', 'ow-ps ok', R[2][3])), added = tl.at(tr(R[0], ps), 5.5);
  const ntc = tl.at(h('div', 'ow-ntc sh', [ai('ok'), h('span', 0, 'Đã thêm chuyển hướng. Mở địa chỉ cũ để kiểm tra.')]), 5.6);
  const SD = [['Bảng tin', 'dash', ''], ['Bài viết', 'edit', ''], ['Trang', 'list', ''], ['Công cụ', 'gear', ' on'], ['Chuyển hướng', null, ' sub cur'], ['Sơ đồ trang web', null, ' sub']];
  tl.go(i1, .9, {px: .5, click: true}); tl.go(i2, 2.6, {px: .5, click: true}); tl.go(sel, 4.5, {px: .5, click: true}); tl.go(add, 5, {px: .5, click: true});
  tl.go(ps, 6.4, {px: .5}); tl.mark(added, 6.5); tl.on(added, 7.6, 'off');
  return wrap([win('nhathom.example/quan-tri/chuyen-huong', [
    h('div', 'ow-top', [h('i', 'ow-wp', 'N'), h('span', 0, 'Nhà Thơm (mẫu)'), h('span', 'ow-sf'), h('span', 0, 'Xin chào, Thảo')]),
    h('div', 'ow-ab', [h('div', 'ow-sd', SD.map(([t, k, c]) => h('div', 'ow-si' + c, [k ? ai(k) : null, h('span', 0, t)]))),
      h('div', 'ow-cn', [h('h2', 'ow-h2', 'Chuyển hướng'), form, h('div', 'ow-tb2', [hd, old1, old2, added]), ntc])])], 'Chuyển hướng ‹ Quản trị website', 'ow-adm'), callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- the page a customer reads (the service page): four parts, ticked as the cursor goes down the page ---------- */
const bar = (cur) => h('div', 'ow-bn', [h('b', 0, 'Nhà Thơm (mẫu)'), h('span', 'ow-sf'), ['Sản phẩm', 'Quà tặng doanh nghiệp', 'Workshop', 'Liên hệ'].map(t => h('span', t === cur ? 'on' : '', t))]);
const head4 = (n, t) => h('div', 'ow-sh', [h('i', 'ow-bg', String(n)), h('b', 0, t)]);
export function owService(sc, tl) {
  const s1 = tl.at(h('div', 'ow-sec', [head4(1, 'Dịch vụ này là gì'), h('p', 0, 'Hộp quà nến thơm đặt theo số lượng, có thiệp và khắc tên công ty. Phù hợp để tri ân khách hàng và nhân viên vào dịp lễ, Tết.')]), .4);
  const steps = [['Gửi nhu cầu', 'Số lượng và dịp tặng'], ['Chọn mẫu', 'Mùi hương và kiểu hộp'], ['Duyệt mẫu thử', 'Xem trước khi làm hàng loạt'], ['Giao hàng', 'Tới văn phòng hoặc từng người nhận']];
  const s2 = tl.at(h('div', 'ow-sec', [head4(2, 'Quy trình bốn bước'), h('div', 'ow-st4', steps.map(([t, s], i) => h('div', 'ow-s4', [h('i', 0, String(i + 1)), h('b', 0, t), h('span', 0, s)])))]), .8);
  const qa = (q, a) => h('div', 'ow-qa', [h('b', 0, q), h('span', 0, a)]);
  const s3 = tl.at(h('div', 'ow-sec', [head4(3, 'Câu hỏi thường gặp'), qa('Đặt tối thiểu bao nhiêu hộp?', 'Từ 20 hộp. Số lượng nhỏ hơn, vui lòng liên hệ để được tư vấn.'), qa('Có khắc tên công ty lên hộp không?', 'Có. Gửi logo, Nhà Thơm sẽ gửi bản xem trước để duyệt.')]), 1.2);
  const btn = h('span', 'ow-cb2', 'Yêu cầu báo giá');
  const cta = tl.at(h('div', 'ow-cta', [head4(4, 'Liên hệ'), btn, h('span', 0, 'Gọi 028 0000 0000 (số mẫu)'), h('span', 0, 'Nhà Thơm gọi lại trong giờ làm việc.')]), 1.6);
  tl.go(s1, 2.6, {px: .5}); tl.mark(s1, 2.7); tl.on(s1, 3.7, 'off');
  tl.go(s2, 3.9, {px: .5}); tl.mark(s2, 4); tl.on(s2, 5, 'off');
  tl.go(s3, 5.2, {px: .5}); tl.mark(s3, 5.3); tl.on(s3, 6.2, 'off');
  tl.go(btn, 6.5, {px: .5, click: true});
  return wrap([win('nhathom.example/qua-tang-doanh-nghiep', [bar('Quà tặng doanh nghiệp'), h('div', 'ow-cr', 'Trang chủ › Dịch vụ › Quà tặng doanh nghiệp'), h('h2', 'ow-h1', 'Quà tặng nến thơm cho doanh nghiệp'),
    h('div', 'ow-two', [h('div', 'ow-col', [s1, s2, s3]), cta])], 'Quà tặng nến thơm cho doanh nghiệp | Nhà Thơm (mẫu)'), callout(sc.callout, tl, sc.callAt ?? 7, CALL)]);
}

/* ---------- the map of the links between pages: nine pages, one with no link to it; a link is added from the page Quà tặng ---------- */
const POS = [[308, 12], [153, 108], [480, 108], [308, 108], [55, 204], [153, 204], [480, 204], [251, 204], [365, 204]];
export function owLinks(sc, tl) {
  const G = K.graph, N = G.nodes, W = 88, H = 30;
  const path = ([a, b]) => { const [x1, y1] = POS[a], [x2, y2] = POS[b], ya = y1 + H, m = (ya + y2) / 2; return `<path d="M${x1} ${ya} C${x1} ${m} ${x2} ${m} ${x2} ${y2}"/>`; };
  const lines = html(`<svg class="ow-ls" viewBox="0 0 540 310" aria-hidden="true">${G.edges.map(path).join('')}</svg>`);
  const fix = html(`<svg class="ow-ls fx" viewBox="0 0 540 310" aria-hidden="true">${path(G.fix)}</svg>`);
  tl.on(fix, 5, 'on');
  const into = i => G.edges.filter(e => e[1] === i).length;
  const ct = N.map((_, i) => h('em', 'ow-ct' + (into(i) ? '' : ' zero'), String(into(i))));
  const last = G.fix[1];
  tl.swap(ct[last], [{t: -1, text: '0'}, {t: 5.4, text: '1'}]); tl.on(ct[last], 5.4, 'fixed');
  const nodes = N.map((n, i) => { const nd = h('div', 'ow-nd' + (i === 0 ? ' home' : '') + (i === last ? ' orph' : ''), [h('span', 0, n), i ? ct[i] : null], {style: `left:${POS[i][0] - W / 2}px;top:${POS[i][1]}px`}); if (i === last) tl.on(nd, 5.4, 'fixed'); return nd; });
  const addBtn = h('span', 'ow-bt sm', 'Thêm liên kết');
  const tip = tl.at(h('div', 'ow-tip', [h('b', 0, N[last]), h('span', 0, 'Chưa trang nào liên kết tới. Thêm liên kết từ trang ' + N[G.fix[0]] + '.'), addBtn], {style: `left:${POS[last][0] - 100}px;top:${POS[last][1] + H + 8}px`}), 2.9);
  tl.on(tip, 5.3, 'gone');
  const cnt = h('span', 'ow-cnt');
  tl.swap(cnt, [{t: -1, text: '8 / 9 trang đi tới được từ trang chủ'}, {t: 5.4, text: '9 / 9 trang đi tới được từ trang chủ'}]); tl.on(cnt, 5.4, 'ok');
  tl.go(nodes[0], 1.2, {px: .5}); tl.mark(nodes[0], 1.3); tl.on(nodes[0], 2.3, 'off');
  tl.go(nodes[last], 2.5, {px: .5}); tl.mark(nodes[last], 2.6); tl.on(nodes[last], 4.2, 'off');
  tl.go(addBtn, 4.6, {px: .5, click: true}); tl.go(cnt, 6.1, {px: .5}); tl.mark(cnt, 6.2);
  return wrap([win(S.site + ' · sơ đồ liên kết nội bộ', [h('div', 'ow-lh', [h('b', 0, 'Sơ đồ liên kết nội bộ'), h('span', 0, 'Trang chủ → 3 cấp'), h('span', 'ow-sf'), cnt]),
    h('div', 'ow-cv', [lines, fix, nodes, tip]), h('div', 'ow-lg', [h('span', 'd', 'Chưa có liên kết trỏ tới'), h('span', 's', 'Đã có liên kết'), h('span', 'ow-sf'), h('span', 0, 'Số trên mỗi trang: liên kết trỏ tới')])], 'Sơ đồ liên kết nội bộ', 'ow-map'), callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the editor: the words of a link are changed from "tại đây" to the name of the page, then the page is updated ---------- */
export function owAnchor(sc, tl) {
  const L = K.link, lk = h('u', 'ow-lk', L.before);
  tl.swap(lk, [{t: -1, text: L.before}, {t: 3.7, text: L.after}]); tl.on(lk, 3, 'sel'); tl.on(lk, 3.8, 'unsel');
  const p0 = tl.at(h('p', 'ow-bk', 'Nhà Thơm làm hộp quà nến thơm theo số lượng, có thiệp và khắc tên công ty. Phù hợp để tri ân khách hàng và nhân viên vào dịp lễ, Tết.'), .4);
  const pop = tl.at(h('div', 'ow-pop', [h('div', 'ow-pu', [ai('link'), h('span', 0, L.to), ai('edit')]), h('div', 'ow-po', [h('span', 0, 'Mở trong tab mới'), h('i', 'ow-sw')])]), 1.8);
  const para = h('div', 'ow-pw', [tl.at(h('p', 'ow-bk cur', [L.text[0], lk, L.text[1]]), .8), pop]);
  tl.on(pop, 3.4, 'gone');
  const p3 = tl.at(h('p', 'ow-bk', 'Mỗi hộp được đóng gói thủ công. Nhà Thơm gửi bản xem trước để bạn duyệt trước khi làm hàng loạt.'), .6);
  const tips = [['ok', 'Nói đúng trang đích'], ['ok', 'Ngắn, đọc trong câu vẫn xuôi'], ['bad', '“tại đây”, “xem thêm” không nói gì']];
  const cm = tl.at(h('div', 'ow-cm2', [h('div', 'ow-cu', [h('i', 'ow-av', 'T'), h('b', 0, 'Thảo'), h('span', 0, 'hôm nay')]), h('p', 0, '“tại đây” không nói trang đích là gì. Dùng tên trang.')]), 4.2);
  const tp = tips.map(([k, t], i) => tl.at(h('div', 'ow-tp2 ' + k, [ai(k === 'ok' ? 'ok' : 'x'), h('span', 0, t)]), 4.8 + i * .5));
  const upd = h('span', 'ow-bt sm', 'Cập nhật');
  const ts = tl.at(h('div', 'ow-ntc sh', [ai('ok'), h('span', 0, 'Đã cập nhật trang.')]), 6.9);
  tl.go(lk, 1.5, {px: .5, click: true}); tl.mark(lk, 1.9); tl.on(lk, 2.8, 'off');
  tl.go(lk, 3, {px: .5}); tl.go(cm, 4.4, {px: .5}); tl.go(upd, 6.4, {px: .5, click: true});
  return wrap([win('nhathom.example/quan-tri/trang/sua', [
    h('div', 'ow-et', [h('i', 'ow-wp', 'N'), h('b', 0, 'Quà tặng doanh nghiệp'), h('span', 'ow-sv', 'Đã lưu nháp'), h('span', 'ow-sf'), h('span', 'ow-ln', 'Xem trước'), upd]),
    h('div', 'ow-eb', [h('div', 'ow-ed', [h('h2', 'ow-h3', 'Quà tặng nến thơm cho doanh nghiệp'), p0, para, p3]), h('div', 'ow-es', [h('b', 0, 'Ghi chú'), cm, tp])]), ts], 'Sửa trang “Quà tặng doanh nghiệp” ‹ Quản trị website', 'ow-adm'), callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- the page about the shop: who, where, how to reach, and the official pages on other platforms ---------- */
export function owAbout(sc, tl) {
  const A = K.about;
  const lead = tl.at(h('p', 'ow-ld', A.lead + ' Cửa hàng tự chọn mùi hương, đóng gói thủ công và giao hàng trong nội thành.'), .4);
  const photo = tl.at(h('div', 'ow-ph2', [h('i', 'ow-cd', [h('b'), h('u')]), h('span', 0, 'Ảnh cửa hàng (mẫu)')]), .7);
  const facts = A.facts.map(([k, v], i) => tl.at(h('div', 'ow-fa', [h('span', 0, k), h('b', 0, v)]), 1.1 + i * .25));
  const places = A.places.map((t, i) => tl.at(h('span', 'ow-pl', [ai(['search', 'chat', 'people', 'eye'][i]), t]), 3.8 + i * .3));
  const links = tl.at(h('div', 'ow-fl', ['Chính sách đổi trả', 'Chính sách giao hàng', 'Liên hệ'].map(t => h('span', 0, t))), 5.4);
  tl.go(facts[1], 2.5, {px: .5}); tl.mark(facts[1], 2.6); tl.on(facts[1], 3.5, 'off');
  tl.go(facts[2], 3.6, {px: .5}); tl.mark(facts[2], 3.7); tl.on(facts[2], 4.6, 'off');
  tl.go(places[0], 4.9, {px: .5}); tl.mark(places[0], 5); tl.on(places[0], 5.9, 'off');
  tl.go(links.children[0], 6.2, {px: .5});
  return wrap([win('nhathom.example/ve-chung-toi', [bar('Về chúng tôi'), h('div', 'ow-cr', 'Trang chủ › Về chúng tôi'), h('h2', 'ow-h1', 'Về Nhà Thơm (mẫu)'),
    h('div', 'ow-ab2', [h('div', 'ow-al', [h('b', 'ow-h4', 'Chúng tôi là ai'), lead, photo]), h('div', 'ow-ar', [h('b', 'ow-h4', 'Thông tin chính'), h('div', 'ow-fb', facts), h('b', 'ow-h4', 'Tìm Nhà Thơm trên các nền tảng chính thức'), h('div', 'ow-pls', places)])]), links], 'Về Nhà Thơm (mẫu) | Nhà Thơm (mẫu)'), callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the phone: the page in a phone frame, the call button tapped, and the checks that were made ---------- */
export function owMobile(sc, tl) {
  const P = K.phone;
  const tags = P.tags.map((t, i) => tl.at(h('span', 'ow-pt', t), 1 + i * .2));
  const steps = ['Gửi nhu cầu', 'Chọn mẫu', 'Duyệt mẫu thử', 'Giao hàng'].map((t, i) => tl.at(h('div', 'ow-s5', [h('i', 0, String(i + 1)), h('span', 0, t)]), 1.6 + i * .2));
  const call = h('span', 'ow-pb call', [ai('chat'), 'Gọi ngay']), quote = h('span', 'ow-pb', 'Báo giá');
  const dial = tl.at(h('div', 'ow-dl', [h('i', 0, [ai('chat')]), h('b', 0, 'Gọi 028 0000 0000'), h('span', 0, 'Số mẫu · Nhà Thơm (mẫu)'), h('div', 'ow-dr', [h('span', 0, 'Hủy'), h('span', 'go', 'Gọi')])]), 5.4);
  tl.on(dial, 6.8, 'gone');
  const phone = h('div', 'ow-ph', [h('div', 'ow-pn', [h('b', 0, '9:41'), h('span', 'ow-sf'), h('i'), h('i')]),
    h('div', 'ow-pbd', [h('div', 'ow-pl2', [h('b', 0, 'Nhà Thơm (mẫu)'), h('span', 'ow-sf'), ai('list')]), h('div', 'ow-pc2', 'Dịch vụ › Quà tặng doanh nghiệp'), h('h3', 'ow-p1', 'Quà tặng nến thơm cho doanh nghiệp'),
      h('p', 'ow-p2', 'Hộp quà đặt theo số lượng, có thiệp và khắc tên công ty.'), h('div', 'ow-pts', tags), h('b', 'ow-p3', 'Quy trình ngắn gọn'), steps]),
    h('div', 'ow-pbar', [call, quote]), dial]);
  const ck = P.checks.map(([t], i) => tl.at(h('div', 'ow-ck', [h('i', 0, [ai('ok')]), h('span', 0, t)]), 3.1 + i * .7));
  const panel = h('div', 'ow-rp', [h('b', 0, 'Kiểm tra trên điện thoại'), h('span', 'ow-sb2', 'Máy mẫu · màn hình nhỏ'), ck]);
  tl.go(tags[1], 1.8, {px: .5}); tl.go(steps[1], 2.9, {px: .5}); tl.go(call, 4.8, {px: .5, click: true}); tl.mark(call, 4.9); tl.on(call, 5.9, 'off');
  tl.go(ck[0], 6.2, {px: .5}); tl.go(ck[3], 7, {px: .5}); tl.mark(ck[3], 7.1);
  return wrap([win('nhathom.example/qua-tang-doanh-nghiep · xem trên điện thoại', [h('div', 'ow-mb', [phone, panel])], 'Xem trên điện thoại', 'ow-mob'), callout(sc.callout, tl, sc.callAt ?? 7, CALL)]);
}

/* ---------- the contact page: a short form is filled in and sent, the shop shows it got the request; the other ways to reach the shop stay beside it ---------- */
export function owForm(sc, tl) {
  const F = K.form, f1 = h('span', 'ow-f1'), f2 = h('span', 'ow-f1'), f3 = h('span', 'ow-f1');
  tl.type(f1, F.name, .8, 1.1); tl.type(f2, F.phone + ' (số mẫu)', 2.1, 1.2); tl.type(f3, F.need, 3.5, 2.2);
  const lab = (t, n) => h('div', 'ow-lb', [h('span', 0, t), n]);
  const i1 = h('div', 'ow-in', [f1]), i2 = h('div', 'ow-in', [f2]), i3 = h('div', 'ow-in ta', [f3]), send = h('span', 'ow-bt', 'Gửi yêu cầu');
  const done = tl.at(h('div', 'ow-ok', [h('i', 0, [ai('ok')]), h('div', 0, [h('b', 0, 'Đã nhận yêu cầu'), h('span', 0, F.ok + ' Cần gấp, bạn có thể gọi trực tiếp.')])]), 6.5);
  const info = [['Điện thoại', '028 0000 0000 (số mẫu)'], ['Email', 'xinchao@nhathom.example'], ['Cửa hàng', '123 Đường Mẫu, Quận 3, TP.HCM'], ['Giờ làm việc', 'T2–T6 08:30–20:30']].map(([k, v], i) => tl.at(h('div', 'ow-fa', [h('span', 0, k), h('b', 0, v)]), .5 + i * .2));
  tl.go(i1, .9, {px: .5, click: true}); tl.go(i2, 2.2, {px: .5, click: true}); tl.go(i3, 3.6, {px: .3, py: .3, click: true});
  tl.go(send, 6.1, {px: .5, click: true}); tl.mark(i3, 5.8); tl.on(i3, 6.3, 'off');
  return wrap([win('nhathom.example/lien-he', [bar('Liên hệ'), h('div', 'ow-cr', 'Trang chủ › Liên hệ'), h('h2', 'ow-h1', 'Liên hệ Nhà Thơm (mẫu)'),
    h('div', 'ow-two fm', [h('div', 'ow-fcard', [h('b', 'ow-h4', 'Gửi yêu cầu tư vấn'), lab('Họ và tên', i1), lab('Số điện thoại', i2), lab('Bạn cần gì', i3), send, done]),
      h('div', 'ow-info', [h('b', 'ow-h4', 'Hoặc liên hệ trực tiếp'), info])])], 'Liên hệ | Nhà Thơm (mẫu)'), callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- the log of requests: where each came from, what it was about, and where it stands; a card sums the week by source ---------- */
export function owLog(sc, tl) {
  const rows = K.log.map(([d, from, need, st]) => [d, from, need, gchip(st, TONE[st])]);
  const st = (t, r, c) => ({t, r, c, ref: 'ABCD'[c] + (r + 2), fx: K.log[r][c]});
  const s = gwalk({name: 'Nhật ký yêu cầu tư vấn', tabs: ['Nhật ký', 'Tổng hợp tuần'], head: ['Ngày', 'Nguồn', 'Nhu cầu', 'Trạng thái'], w: ['44px', '140px', '120px', 'minmax(0,1fr)'], r: [], rows, total: 9},
    tl, [st(1.8, 0, 1), st(3, 2, 3), st(4.2, 3, 3)]);
  s.grid.classList.add('ow-wr');
  const by = {}; K.log.forEach(r => { const k = r[1].replace(/^Trang quà tặng doanh nghiệp$/, 'Trang quà tặng'); by[k] = (by[k] || 0) + 1; });
  const mx = Math.max(...Object.values(by));
  const bars = Object.entries(by).map(([k, n], i) => { const b = h('i', 'ow-br', null, {style: `--w:${n / mx * 100}%`}); tl.on(b, 5.2 + i * .2, 'up'); return h('div', 'ow-bw', [h('span', 0, k), h('div', 'ow-bt2', [b]), h('em', 0, String(n))]); });
  const card = tl.at(h('div', 'ow-vs', [h('b', 0, 'Yêu cầu theo nguồn · 03–05/10'), bars]), 4.9);
  s.page.appendChild(card);
  const nt = tl.at(h('div', 'ow-nt sh', [ai('warn'), h('span', 0, 'Thiếu số điện thoại: biểu mẫu cần bắt buộc điền số.')]), 6.6);
  s.page.appendChild(nt);
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- the monthly report: four numbers of the month and the three months side by side ---------- */
export function owReport(sc, tl) {
  const M = K.months, L = M[2], mx = Math.max(...M.map(m => Math.max(m[2], m[3]))), nm = m => m[0].replace(' (đến 05/10)', '');
  const tiles = [['Dịch vụ chính có trang nhận khách', L[1] + ' / 2'], ['Cặp trang cùng một nhu cầu', String(L[2])], ['Trang chưa có liên kết trỏ tới', String(L[3])], ['Yêu cầu tư vấn (đến 05/10)', String(L[4])]]
    .map(([l, v], i) => tl.at(h('div', 'ow-sc2', [h('span', 0, l), h('b', 0, v)]), .4 + i * .2));
  const hd = h('div', 'ow-mt hd', ['Tháng', 'Có khách', 'Cặp trùng', 'Chưa liên kết', 'Yêu cầu'].map((t, i) => h('span', 'ow-m' + (i + 1), t)));
  const rows = M.map((m, i) => tl.at(h('div', 'ow-mt', [h('span', 'ow-m1', nm(m)), h('span', 'ow-m2', m[1] + ' / 2'), h('span', 'ow-m3', String(m[2])), h('span', 'ow-m4', String(m[3])), h('span', 'ow-m5', String(m[4]))]), 1.4 + i * .25));
  const cols = M.map((m, i) => { const a = h('i', 'ow-b1', null, {style: `--h:${m[2] / mx * 100}%`}), b = h('i', 'ow-b2', null, {style: `--h:${m[3] / mx * 100}%`}); tl.on(a, 2.3 + i * .25, 'up'); tl.on(b, 2.4 + i * .25, 'up');
    return h('div', 'ow-cc', [h('div', 'ow-cb', [a, b]), h('span', 0, nm(m))]); });
  const chart = tl.at(h('div', 'ow-ch', [h('b', 0, 'Trang cần xử lý theo tháng'), h('div', 'ow-lg2', [h('span', 'g', 'Cặp trùng ý'), h('span', 'r', 'Chưa liên kết')]), h('div', 'ow-cp', cols)]), 2);
  const nt = tl.at(h('div', 'ow-nt', [ai('info'), h('span', 0, 'Tháng 10 mới đến ngày 05, chưa so được với tháng đủ.')]), 6.3);
  tl.go(tiles[2], 1.2, {px: .5}); tl.mark(tiles[2], 1.3); tl.on(tiles[2], 2.3, 'off');
  tl.go(rows[0], 3.2, {px: .3}); tl.go(rows[2], 4.4, {px: .3}); tl.mark(rows[2], 4.5); tl.on(rows[2], 5.5, 'off');
  tl.go(cols[2], 5.7, {px: .5}); tl.go(nt, 6.6, {px: .6});
  return wrap([win('lookerstudio.google.com › reporting › website-hang-thang', [h('div', 'ow-lk2', [h('i', 'ow-lo', [h('b'), h('b'), h('b')]), h('span', 0, 'Website Nhà Thơm · hằng tháng (mẫu)'), h('span', 'ow-sf'), h('span', 'ow-vw', 'Xem'), h('i', 'ow-av', 'N')]),
    h('div', 'ow-lb2', [h('div', 'ow-tls', tiles), h('div', 'ow-g2', [h('div', 'ow-mtb', [hd, rows]), chart]), nt])], 'Website hằng tháng - Looker Studio'), callout(sc.callout, tl, sc.callAt ?? 7, CALL)]);
}

export const mocks = {owPerf, owMap, owDupe, owRedirect, owService, owLinks, owAnchor, owAbout, owMobile, owForm, owLog, owReport};
