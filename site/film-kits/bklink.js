// Film kit "bklink": the screens of the backlink video: the links report of Search Console with the total nobody has read, the sheet that sorts the sites that link, one linking site read like a visitor,
// the document of content worth a link, the contact form of a site that runs paid banners, the mailbox of answers, the sheet of the words of the links, the manual actions report, the table of links to look at
// again, the file to disavow, the monthly report and the log of new links. Sample data from SEO_SAMPLE.bk of film-universe.js ("Nhà Thơm" is a made-up shop; the figures are illustrations); nothing here
// buys, sells or promises a link or a ranking. Prefix lk-.
import {h, html, callout, nf} from '../film-kit.js';
import {chrome, wrap} from './core.js';
import {ai} from './atoms.js';
import {gwalk, gchip, gdoc} from './gdocs.js';
import {SEO_SAMPLE} from '../film-universe.js';

export const deps = ['gdocs', 'atoms'];

const S = SEO_SAMPLE, K = S.bk, CALL = {right: '24px', bottom: '22px'};
const win = (url, body, tab, cls) => chrome(url, h('div', 'at lk-pg ' + (cls || ''), body), 'lk-win', tab);
const note = (tl, text, at, cls) => tl.at(h('div', 'lk-nt ' + (cls || ''), [ai('info'), h('span', 0, text)]), at);
const TONE = {'Giữ nguyên': 'ok', 'Gửi lời cảm ơn': 'info', 'Nhờ gắn sponsored': 'warn', 'Xem xét kỹ': 'bad', 'Tự nhiên': 'ok', 'Bình thường': 'info', 'Ít thông tin': 'muted', 'Cần xem lại': 'warn',
  'Còn hoạt động': 'ok', 'Đã bị gỡ': 'bad'};

/* ---------- Search Console: the left menu (the active item is marked), the top bar, then the report ---------- */
const NAV = [['Tổng quan', 'home'], ['Kiểm tra URL', 'search'], ['Hiệu suất', null], ['Kết quả tìm kiếm', 'sub'], ['Lập chỉ mục', null], ['Trang', 'sub'], ['Bảo mật và Hành động thủ công', null], ['Hành động thủ công', 'sub'], ['Liên kết', 'link'], ['Cài đặt', 'gear']];
const scw = (active, page, tab) => win('search.google.com/search-console', [
  h('div', 'lk-nv', [h('div', 'lk-pr', [h('i', 0, 'N'), h('span', 0, S.site), ai('down')]),
    NAV.map(([t, k]) => h('div', 'lk-ni' + (k === 'sub' ? ' sub' : k ? ' top' : ' grp') + (t === active ? ' cur' : ''), [k && k !== 'sub' ? ai(k) : null, h('span', 0, t)]))]),
  h('div', 'lk-mn', [h('div', 'lk-tp', [h('div', 'lk-sb', [ai('search'), h('span', 0, 'Kiểm tra mọi URL trong ' + S.site)]), h('span', 'lk-sf'), h('i', 'lk-av', 'N')]), h('div', 'lk-bd', page)])], tab || 'Search Console', 'lk-sc');
const bar = (name, ...more) => h('div', 'lk-hd', [h('b', 0, name), h('span', 'lk-sf'), more]);

/* ---------- the situation: 171 links in the report and no idea who is who; the export menu opens to take the list out ---------- */
export function lkReport(sc, tl) {
  const tile = (l, v, t) => tl.at(h('div', 'lk-tl', [h('span', 0, l), h('b', 0, v)]), t);
  const t1 = tile('Liên kết ngoài', nf(K.total), .3), t2 = tile('Liên kết nội bộ', nf(K.internal), .5);
  const card = (title, list, k, t0) => {
    const mx = Math.max(...list.map(r => r[1]));
    const rows = list.map(r => h('div', 'lk-rw', [h('span', 0, r[0]), h('b', 0, nf(r[1])), h('i', 'lk-bar', null, {style: `width:${r[1] / mx * 100}%`})]));
    return {n: tl.at(h('div', 'lk-lc', [h('b', 'lk-lt', title), h('div', 'lk-rw hd', [h('span', 0, k), h('b', 0, 'Liên kết')]), rows]), t0), rows};
  };
  const a = card('Các trang web liên kết hàng đầu', K.sites.map(r => [r[0], r[1]]), 'Trang web', .8);
  const words = [...K.anchors].sort((x, y) => y[2] - x[2]).slice(0, 5).map(r => [r[1], r[2]]);
  const b = card('Văn bản liên kết hàng đầu', words, 'Văn bản', 1.1);
  const ex = h('span', 'lk-ex', [ai('download'), 'Xuất']);
  const menu = tl.at(h('div', 'lk-mu', [h('span', 0, 'Tải xuống .csv'), h('span', 0, 'Tải xuống Excel'), h('span', 'sel', [h('i', 'lk-gs', [h('b')]), 'Xuất sang Google Trang tính'])]), 5.8);
  tl.go(t1, 1.7, {px: .5}); tl.mark(t1, 1.8); tl.on(t1, 2.7, 'off');
  tl.go(a.rows[2], 3, {px: .4}); tl.mark(a.rows[2], 3.1); tl.on(a.rows[2], 3.9, 'off');
  tl.go(a.rows[4], 4.1, {px: .4}); tl.mark(a.rows[4], 4.2); tl.on(a.rows[4], 5, 'off');
  tl.go(ex, 5.4, {px: .5, click: true}); tl.go(menu, 6.4, {px: .5, py: .85});
  return wrap([scw('Liên kết', [bar('Liên kết', ex), h('div', 'lk-tls', [t1, t2]), h('div', 'lk-lg', [a.n, b.n]), menu]), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- the sheet that sorts the sites that link: how many links, what kind of site, what to do ---------- */
export function lkSites(sc, tl) {
  const rows = K.sites.map(([site, n, kind, work]) => [site, nf(n), kind, gchip(work, TONE[work])]);
  const st = (t, r, c) => ({t, r, c, ref: 'ABCD'[c] + (r + 2), fx: K.sites[r][c]});
  const s = gwalk({name: 'Phân loại liên kết trỏ về Nhà Thơm', tabs: ['Phân loại', 'Đã xử lý'], head: ['Trang web liên kết', 'Số liên kết', 'Loại', 'Việc cần làm'], w: ['168px', '62px', '128px', 'minmax(0,1fr)'], r: [1], rows, total: 9},
    tl, [st(1.9, 0, 2), st(3.2, 2, 3), st(4.5, 3, 3), st(5.8, 4, 3)]);
  s.grid.classList.add('lk-wr');
  const nt = tl.at(h('div', 'lk-nt sh', [ai('info'), h('span', 0, 'Năm trang web đầu có 119 trong 171 liên kết.')]), 6.6);
  s.page.appendChild(nt);
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- one site that links, read like a visitor: a real article, the link in the text, a short list of checks ---------- */
export function lkVisit(sc, tl) {
  const V = K.visit, lk = h('u', 'lk-ul', V.link);
  const p0 = tl.at(h('p', 0, 'Phòng ngủ nhỏ dễ ngột ngạt nếu mùi hương quá nồng. Chọn mùi dịu và đặt nguồn thơm xa đầu giường sẽ dễ ngủ hơn.'), .5);
  const p1 = tl.at(h('p', 0, 'Cỡ nến cũng quan trọng: phòng dưới 15 m² thường chỉ cần một cây nhỏ, thắp khoảng một giờ trước khi đi ngủ.'), .8);
  const p2 = tl.at(h('p', 0, ['Nếu chưa biết bắt đầu từ đâu, bạn có thể xem ', lk, ' để so sánh cỡ nến và mùi theo từng phòng.']), 1.1);
  const h3 = tl.at(h('h3', 'lk-h3', 'Ba mẹo nhỏ cho phòng ngủ'), 1.4);
  const ul = tl.at(h('ul', 'lk-bl', ['Chọn mùi dịu như hoa trà, gỗ nhẹ', 'Đặt nến xa đầu giường và rèm cửa', 'Thắp trước giờ ngủ, tắt hẳn trước khi ngủ'].map(t => h('li', 0, t))), 1.7);
  const bubble = tl.at(h('div', 'lk-bb', V.to), 3.7);
  tl.on(bubble, 5.4, 'gone');
  const checks = V.checks.map((t, i) => tl.at(h('div', 'lk-ck', [h('i', 0, [ai('ok')]), h('span', 0, t)]), 4.1 + i * .65));
  const verdict = tl.at(h('div', 'lk-vd', [h('span', 0, 'Kết luận'), gchip(V.verdict, 'ok')]), 6.8);
  const panel = tl.at(h('div', 'lk-rv', [h('b', 0, 'Phiếu rà nhanh'), h('span', 0, V.site), checks, verdict]), 3.6);
  tl.go(p0, 1.8, {px: .5}); tl.mark(p0, 1.9); tl.on(p0, 2.8, 'off');
  tl.go(lk, 3.3, {px: .5}); tl.mark(lk, 3.4); tl.on(lk, 5.5, 'off');
  tl.go(checks[2], 5.3, {px: .5}); tl.go(verdict, 7, {px: .6});
  return wrap([win(V.site + ' › phong-ngu-nho', [h('div', 'lk-bn', [h('b', 0, 'Blog Nhà Cửa (mẫu)'), h('span', 'lk-sf'), h('span', 0, 'Mẹo hay'), h('span', 0, 'Trang trí'), h('span', 0, 'Mua sắm')]),
    h('div', 'lk-two', [h('div', 'lk-ar', [h('div', 'lk-cr', 'Trang chủ › Mẹo hay › Phòng ngủ'), h('h2', 'lk-h1', V.title), h('div', 'lk-by', 'Đăng bởi Biên tập Nhà Cửa · bài mẫu'), h('div', 'lk-tx', [p0, p1, p2, h3, ul])]), panel]), bubble], V.title + ' | Blog Nhà Cửa'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- the document of content worth a link: what, why, who may care, where it stands; the last one is dropped ---------- */
export function lkAssets(sc, tl) {
  const TT = {'Đã có': 'ok', 'Đang làm': 'info', 'Ý tưởng': 'muted', 'Bỏ': 'bad'};
  const items = K.content.map(([what, why, who, st], i) => tl.at(h('div', 'lk-it', [h('i', 'lk-no', String(i + 1)), h('div', 'lk-iw', [h('b', 0, what), h('span', 0, 'Vì sao: ' + why), h('span', 0, 'Ai quan tâm: ' + who)]), gchip(st, TT[st])]), .7 + i * .35));
  tl.on(items[3], 5.9, 'cut');
  const p = tl.at(h('p', 'lk-lead', 'Mỗi nội dung cần một lý do để người khác muốn dẫn về. Quảng cáo thì không có lý do đó.'), .4);
  const d = gdoc({name: 'Nội dung đáng được liên kết', title: 'Nội dung đáng được liên kết - Google Tài liệu'}, [h('div', 'lk-dh', 'Nội dung đáng được liên kết'), p, h('div', 'lk-il', items)]);
  tl.go(items[0], 2.2, {px: .5}); tl.mark(items[0], 2.3); tl.on(items[0], 3.2, 'off');
  tl.go(items[1], 3.4, {px: .5}); tl.mark(items[1], 3.5); tl.on(items[1], 4.4, 'off');
  tl.go(items[3], 5.4, {px: .5, click: true});
  return wrap([d, callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the contact form of a site that runs paid banners: a short, polite ask to mark the links ---------- */
export function lkAsk(sc, tl) {
  const A = K.ask, f1 = h('span', 'lk-f1'), f2 = h('span', 'lk-f1'), f4 = h('span', 'lk-f4');
  tl.type(f1, A.name, .8, 1.1); tl.type(f2, A.mail, 2, 1.1); tl.type(f4, A.text, 3.3, 2.8);
  const i1 = h('div', 'lk-in', [f1]), i2 = h('div', 'lk-in', [f2]), i3 = h('div', 'lk-in sl', [h('span', 0, A.topic), ai('down')]), i4 = h('div', 'lk-in ta', [f4]);
  const send = h('span', 'lk-sn', 'Gửi tin nhắn');
  const sent = tl.at(h('div', 'lk-ok', [ai('ok'), h('span', 0, 'Đã gửi. Chúng tôi sẽ phản hồi trong vài ngày.')]), 6.9);
  const side = h('div', 'lk-sd', [h('b', 0, 'Thông tin liên hệ'), h('span', 0, 'Phòng quảng cáo'), h('span', 0, 'Giờ làm việc: 8:30–17:30'), h('span', 0, 'Số điện thoại mẫu: 0901 234 567')]);
  const lab = (t, n) => h('div', 'lk-fl', [h('span', 0, t), n]);
  tl.go(i1, 1, {px: .5, click: true}); tl.go(i2, 2.1, {px: .5, click: true}); tl.go(i4, 3.5, {px: .3, py: .25, click: true}); tl.mark(i4, 6.1); tl.on(i4, 6.7, 'off');
  tl.go(send, 6.4, {px: .5, click: true});
  return wrap([win(A.site + ' › lien-he', [h('div', 'lk-bn ad', [h('b', 0, 'Banner Quảng Cáo (mẫu)'), h('span', 'lk-sf'), h('span', 0, 'Dịch vụ'), h('span', 0, 'Bảng giá'), h('span', 0, 'Liên hệ')]),
    h('div', 'lk-fm', [h('div', 'lk-fc', [h('h2', 'lk-h1', 'Liên hệ với chúng tôi'), lab('Họ tên', i1), lab('Email', i2), lab('Chủ đề', i3), lab('Nội dung', i4), h('div', 'lk-fa', [send, sent])]), side])], 'Liên hệ | Banner Quảng Cáo'), callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the mailbox of answers: every answer is noted, even a no and a bounce ---------- */
const GN = [['Hộp thư đến', '', 'mail'], ['Phản hồi liên kết', '5', 'tag'], ['Đã gửi', '', 'right'], ['Thư nháp', '', 'edit']];
export function lkFeedback(sc, tl) {
  const TT = {'Đồng ý': 'ok', 'Đã thêm': 'ok', 'Cân nhắc': 'info', 'Thư dội lại': 'bad', 'Không đặt được': 'warn'};
  const rows = K.mails.map(([from, subj, snip, time, lab], i) => tl.at(h('div', 'lk-gr' + (i < 2 ? ' un' : ''), [h('i', 'lk-ck2'), ai('star'), h('b', 'lk-fr', from), h('div', 'lk-sj', [h('b', 0, subj), h('span', 0, ' – ' + snip)]), h('span', 'lk-tm', time)]), .4 + i * .25));
  const labs = K.mails.map(([, , , , lab], i) => { const l = h('span', 'lk-lb ' + TT[lab], lab); rows[i].querySelector('.lk-sj').prepend(l); return tl.at(l, [2.6, 3.7, 4.8, 5.6, 6.4][i]); });
  const tally = tl.at(h('div', 'lk-tallybox', [h('b', 0, 'Ghi vào bảng'), ...K.mails.map(([from, , , , lab], i) => tl.at(h('div', 'lk-ty ' + TT[lab], [h('span', 0, from.replace(' (mẫu)', '')), h('em', 0, lab)]), [3, 4.1, 5.2, 6, 6.8][i]))]), 2.2);
  [[0, 2.3, 3.4], [1, 3.4, 4.5], [2, 4.5, 5.4], [3, 5.4, 6.2], [4, 6.2, 7.2]].forEach(([i, t, t2]) => { tl.go(rows[i], t, {px: .4}); tl.mark(rows[i], t + .1); tl.on(rows[i], t2, 'off'); });
  const body = [h('div', 'lk-gt', [h('i', 'lk-gi', [ai('list')]), h('span', 'lk-gl', [h('i', 'lk-gm', 'M'), 'Gmail']), h('div', 'lk-gs', [ai('search'), 'Tìm kiếm thư', h('span', 'lk-sf'), ai('filter')]), h('span', 'lk-sf'), h('i', 'lk-av', 'N')]),
    h('div', 'lk-gb', [h('div', 'lk-gn', [h('span', 'lk-cp', [ai('edit'), 'Soạn thư']), GN.map(([t, n, ic], i) => h('div', 'lk-gx' + (i === 1 ? ' on' : ''), [ai(ic), h('span', 0, t), n ? h('b', 0, n) : null]))]),
      h('div', 'lk-gp', [h('div', 'lk-gq', [h('i', 'lk-ck2'), ai('sync'), ai('gear'), h('span', 'lk-sf'), h('span', 0, '1–5 trong số 5')]), h('div', 'lk-ml', [h('div', 'lk-mr', rows), tally])])])];
  return wrap([win('mail.google.com › mail › u › 0 › label › phan-hoi-lien-ket', body, 'Phản hồi liên kết (5) - Gmail'), callout(sc.callout, tl, sc.callAt ?? 7, CALL)]);
}

/* ---------- the sheet of the words of the links, and a bar for each kind (a chart floats over the cells like in Sheets) ---------- */
export function lkAnchor(sc, tl) {
  const rows = K.anchors.map(([kind, ex, n, op]) => [kind, ex, nf(n), gchip(op, TONE[op])]);
  const st = (t, r, c) => ({t, r, c, ref: 'ABCD'[c] + (r + 2), fx: K.anchors[r][c]});
  const s = gwalk({name: 'Chữ liên kết trỏ về Nhà Thơm', tabs: ['Chữ liên kết', 'Ghi chú'], head: ['Kiểu chữ liên kết', 'Ví dụ', 'Số liên kết', 'Nhận xét'], w: ['114px', '124px', '62px', 'minmax(0,1fr)'], r: [2], rows, total: 12},
    tl, [st(1.9, 0, 3), st(3.1, 3, 3), st(4.3, 4, 3)]);
  s.grid.classList.add('lk-wr');
  const mx = Math.max(...K.anchors.map(a => a[2]));
  const bars = K.anchors.map(([kind, , n, op], i) => { const b = h('i', 'lk-br ' + TONE[op], null, {style: `--w:${n / mx * 100}%`}); tl.on(b, 4.9 + i * .18, 'up'); return h('div', 'lk-bw', [h('span', 0, kind), h('div', 'lk-bt', [b]), h('em', 0, String(n))]); });
  const ch = tl.at(h('div', 'lk-chart', [h('b', 0, 'Số liên kết theo kiểu chữ'), bars, h('span', 'lk-ft', `${nf(K.total - K.picture)} liên kết có chữ, ${K.picture} liên kết bằng ảnh nên không có chữ`)]), 4.7);
  s.page.appendChild(ch);
  tl.go(bars[4], 6.2, {px: .5}); tl.mark(bars[4], 6.3);
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- Search Console: manual actions; nothing found, and what the report would tell ---------- */
export function lkManual(sc, tl) {
  const ok = tl.at(h('div', 'lk-mc', [h('i', 'lk-mi', [ai('ok')]), h('div', 0, [h('b', 0, 'Không phát hiện vấn đề'), h('span', 0, 'Trang web của bạn hiện không bị hành động thủ công nào.')])]), .4);
  const info = tl.at(h('div', 'lk-mb', [h('b', 0, 'Báo cáo này cho biết gì'), h('p', 0, 'Khi một người của Google xem xét và thấy trang web vi phạm chính sách spam, lý do và cách gửi yêu cầu xem xét lại sẽ hiện ở đây.')]), 1.1);
  const hist = tl.at(h('div', 'lk-mb', [h('b', 0, 'Lịch sử xem xét'), h('p', 0, 'Ghi lại các lần có hành động thủ công và kết quả. Website mẫu chưa có lần nào.')]), 1.8);
  const ln = tl.at(h('div', 'lk-mk', [ai('link'), h('span', 0, 'Chính sách về spam của Google Search Central')]), 2.5);
  const nt = note(tl, 'Giao diện thật có thể khác; báo cáo này chỉ nói về hành động thủ công.', 5.6);
  tl.go(ok, 1.5, {px: .5}); tl.mark(ok, 1.6); tl.on(ok, 2.7, 'off');
  tl.go(info, 3, {px: .5}); tl.mark(info, 3.1); tl.on(info, 4, 'off');
  tl.go(hist, 4.2, {px: .5}); tl.mark(hist, 4.3); tl.on(hist, 5.3, 'off');
  tl.go(ln, 5.5, {px: .4});
  return wrap([scw('Hành động thủ công', [bar('Hành động thủ công'), ok, h('div', 'lk-mg', [info, hist]), ln, nt]), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- a table of the links to look at again; the way to deal with the first one is picked from a menu ---------- */
export function lkRisky(sc, tl) {
  const PL = {'Nhờ gỡ': 'rd', 'Theo dõi': 'gy', 'Liên hệ chủ trang': 'bl', 'Nhờ gắn sponsored': 'or', 'Giữ nguyên': 'gn'};
  const pill = t => h('span', 'lk-pl ' + PL[t], t);
  const ph = h('span', 'lk-pl ph', 'Chọn…'), got = tl.at(pill(K.risky[0][3]), 4.6);
  tl.on(ph, 4.6, 'gone');
  const cells = K.risky.map(([site, sign, n, way], i) => h('div', 'lk-tr', [h('span', 'lk-c1', [h('i', 0), site]), h('span', 'lk-c2', sign), h('span', 'lk-c3', String(n)), h('span', 'lk-c4', i === 0 ? [ph, got] : pill(way))]));
  const rows = cells.map((r, i) => tl.at(r, .4 + i * .25));
  const menu = tl.at(h('div', 'lk-dm', [h('b', 0, 'Chọn một mục'), Object.keys(PL).map(t => { const m = h('div', 'lk-do', [pill(t)]); if (t === 'Nhờ gỡ') tl.on(m, 3.9, 'sel'); return m; })]), 3);
  tl.on(menu, 4.8, 'gone');
  const hd = h('div', 'lk-tr hd', ['Trang liên kết', 'Dấu hiệu', 'Số liên kết', 'Cách xử lý'].map((t, i) => h('span', 'lk-c' + (i + 1), t)));
  const nt = note(tl, 'Cùng một dấu hiệu có thể là câu trả lời thật: xem từng trang trước khi chọn.', 6, 'sh');
  tl.go(cells[0].children[3], 2.4, {px: .5, click: true}); tl.go(menu.children[1], 3.7, {px: .4, click: true});
  tl.go(rows[3], 5.2, {px: .4}); tl.mark(rows[3], 5.3); tl.on(rows[3], 6.2, 'off');
  tl.go(rows[4], 6.4, {px: .4}); tl.mark(rows[4], 6.5);
  return wrap([win('notion.so › nha-thom › lien-ket-can-xem-lai', [h('div', 'lk-nb', [h('span', 0, 'Nhà Thơm'), '/', h('span', 0, 'SEO'), '/', h('b', 0, 'Liên kết cần xem lại'), h('span', 'lk-sf'), h('i', 'lk-av', 'N')]),
    h('div', 'lk-np', [h('i', 'lk-pi', [ai('link')]), h('h2', 'lk-h2', 'Liên kết cần xem lại'), h('div', 'lk-vt', ['Bảng', 'Danh sách', 'Lịch'].map((t, i) => h('span', i ? '' : 'on', t))), h('div', 'lk-tb', [hd, rows]), nt, menu])], 'Liên kết cần xem lại · Notion', 'lk-no2'), callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- the last step: the file to disavow and the tool of Search Console that takes it ---------- */
export function lkDisavow(sc, tl) {
  const tk = (l, i) => { const ps = l.startsWith('#') ? [h('span', 'lk-cm', l)] : l.startsWith('domain:') ? [h('span', 'lk-kw', 'domain:'), l.slice(7)] : [l]; return h('div', 'lk-ln', [h('i', 'lk-ls', String(i + 1)), h('code', 0, ps)]); };
  const lines = K.disavow.map(tk);
  lines.forEach((l, i) => tl.at(l, .3 + i * .18));
  const notes = K.notes.map((t, i) => tl.at(h('div', 'lk-dn', [h('i', 0, String(i + 1)), h('span', 0, t)]), [2.4, 3.9, 5.2][i]));
  const file = h('span', 'lk-fn', 'tu-choi-lien-ket.txt'), pick = h('span', 'lk-bt2', 'Chọn tệp');
  tl.swap(file, [{t: -1, text: 'Chưa chọn tệp nào'}, {t: 6.2, text: 'tu-choi-lien-ket.txt'}]);
  const tool = h('div', 'lk-tool', [h('b', 0, 'Công cụ từ chối liên kết'), h('div', 'lk-wn', [ai('warn'), h('span', 0, 'Tính năng nâng cao, chỉ dùng khi đã thử liên hệ chủ trang và có lý do rõ ràng.')]),
    h('div', 'lk-st', [h('i', 0, '1'), h('span', 0, 'Trang web: ' + S.site)]), h('div', 'lk-st', [h('i', 0, '2'), pick, file]), h('div', 'lk-st dis', [h('i', 0, '3'), h('span', 0, 'Gửi')])]);
  const tt = tl.at(tool, .6);
  const nt = note(tl, 'Google cho biết đa số website không cần dùng công cụ này.', 6.8);
  tl.go(lines[2], 1.7, {px: .5}); tl.mark(lines[2], 1.8); tl.on(lines[2], 2.9, 'off');
  tl.go(lines[3], 3.1, {px: .5}); tl.mark(lines[3], 3.2); tl.on(lines[3], 4.2, 'off');
  tl.go(lines[6], 4.4, {px: .4}); tl.mark(lines[6], 4.5); tl.on(lines[6], 5.4, 'off');
  tl.go(pick, 5.8, {px: .5, click: true}); tl.go(nt, 7.1, {px: .9});
  return wrap([win('search.google.com › search-console › disavow-links', [h('div', 'lk-dh2', [h('b', 0, 'Search Console'), h('span', 0, S.site), h('span', 'lk-sf'), h('i', 'lk-av', 'N')]),
    h('div', 'lk-dx', [h('div', 'lk-fw', [h('div', 'lk-ft2', [ai('list'), 'tu-choi-lien-ket.txt']), h('div', 'lk-cw', lines)]), h('div', 'lk-rt', [tt, notes, nt])])], 'Công cụ từ chối liên kết'), callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- the monthly report: new, lost and total links of each month, with the month that lost five links picked out ---------- */
export function lkMonthly(sc, tl) {
  const M = K.months, mxN = Math.max(...M.map(m => Math.max(m[1], m[2])));
  const tiles = [['Liên kết mới (tháng 10)', String(M[3][1])], ['Liên kết mất', String(M[3][2])], ['Tổng liên kết', nf(M[3][3])]].map(([l, v], i) => tl.at(h('div', 'lk-sc2', [h('span', 0, l), h('b', 0, v)]), .4 + i * .2));
  const cols = M.map((m, i) => { const a = h('i', 'lk-pn', null, {style: `--h:${m[1] / mxN * 100}%`}), b = h('i', 'lk-pl2', null, {style: `--h:${m[2] / mxN * 100}%`}); tl.on(a, 1.3 + i * .25, 'up'); tl.on(b, 1.4 + i * .25, 'up');
    return h('div', 'lk-cc', [h('div', 'lk-cb', [a, b]), h('span', 0, m[0].replace(' (đến 05/10)', ''))]); });
  const lo = Math.min(...M.map(m => m[3])) - 4, hi = Math.max(...M.map(m => m[3])) + 4;
  const pts = M.map((m, i) => `${Math.round(i * 78 + 39)},${Math.round(160 - (m[3] - lo) / (hi - lo) * 130)}`).join(' ');
  const line = tl.at(html(`<svg class="lk-ln2" viewBox="0 0 312 180" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}"/>${pts.split(' ').map(p => `<circle cx="${p.split(',')[0]}" cy="${p.split(',')[1]}" r="3"/>`).join('')}</svg>`), 2.5);
  const tip = tl.at(h('div', 'lk-tip', [h('b', 0, 'Tháng 9'), h('span', 0, 'Mới 11 · Mất 5 · Tổng 168')]), 4.4);
  tl.on(tip, 5.6, 'gone');
  const chart = tl.at(h('div', 'lk-cht', [h('b', 0, 'Mới, mất và tổng theo tháng'), h('div', 'lk-lg2', [h('span', 'g', 'Mới'), h('span', 'r', 'Mất'), h('span', 'b', 'Tổng')]), h('div', 'lk-cp2', [cols, line, tip])]), 1);
  const rows = M.map((m, i) => tl.at(h('div', 'lk-mr2', [h('span', 0, m[0].replace(' (đến 05/10)', '')), h('em', 0, m[4])]), 2.8 + i * .25));
  const tb = h('div', 'lk-mt', [h('b', 0, 'Ghi chú'), rows]);
  tl.go(tiles[2], 1.2, {px: .5}); tl.mark(tiles[2], 1.3); tl.on(tiles[2], 2.2, 'off');
  tl.go(cols[2], 4.2, {px: .5}); tl.go(rows[2], 5.6, {px: .4}); tl.mark(rows[2], 5.7); tl.on(rows[2], 6.8, 'off');
  tl.go(rows[3], 7, {px: .4});
  return wrap([win('lookerstudio.google.com › reporting › lien-ket-hang-thang', [h('div', 'lk-lh', [h('i', 'lk-lo', [h('b'), h('b'), h('b')]), h('span', 0, 'Liên kết trỏ về · hằng tháng'), h('span', 'lk-sf'), h('span', 'lk-vw', 'Xem'), h('i', 'lk-av', 'N')]),
    h('div', 'lk-lb2', [h('div', 'lk-cv', [h('div', 'lk-tls2', tiles), h('div', 'lk-g2', [chart, tb])])])], 'Liên kết trỏ về · hằng tháng - Looker Studio'), callout(sc.callout, tl, sc.callAt ?? 7.2, CALL)]);
}

/* ---------- the log of the new links: a date, a site, the page that is linked, and the check that came later ---------- */
export function lkLog(sc, tl) {
  const rows = K.log.map(([d, site, to, chk]) => [d, site, to, gchip(chk, TONE[chk])]);
  const st = (t, r, c) => ({t, r, c, ref: 'ABCD'[c] + (r + 2), fx: K.log[r][c]});
  const s = gwalk({name: 'Nhật ký liên kết mới', tabs: ['Tháng 8 (mẫu)', 'Tháng 9 (mẫu)', 'Tổng hợp'], active: 1, head: ['Ngày', 'Nơi nhắc đến', 'Trang được liên kết', 'Kiểm tra'], w: ['46px', '140px', '128px', 'minmax(0,1fr)'], r: [], rows, total: 10},
    tl, [st(1.8, 0, 1), st(3, 2, 3), st(4.4, 3, 3)]);
  s.grid.classList.add('lk-wr');
  const nt = tl.at(h('div', 'lk-nt sh', [ai('info'), h('span', 'lk-lt2')]), 3.2);
  tl.swap(nt.querySelector('.lk-lt2'), [{t: -1, text: 'Đã bị gỡ: ghi lại, không ép bên kia giữ liên kết.'}, {t: 4.6, text: 'Cần xem lại: mở trang và kiểm tra trực tiếp.'}]);
  s.page.appendChild(nt);
  tl.go(nt, 5.9, {px: .9});
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

export const mocks = {lkReport, lkSites, lkVisit, lkAssets, lkAsk, lkFeedback, lkAnchor, lkManual, lkRisky, lkDisavow, lkMonthly, lkLog};
