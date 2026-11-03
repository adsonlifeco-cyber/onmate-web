// Film kit "pgfix": the screens of the on-page SEO video: a search result whose title and description say nothing, one product page read point by point, the title typed in the page settings with a preview
// of the result, the outline of headings before and after, the product description with real specifications, the list of pictures and the alt text of one picture, a link added inside an article, the
// old address redirected to the new one, three pages with the same title and the canonical set, a page shown a lot and clicked little with a rewritten title and description, and the four weeks after.
// Sample data from SEO_SAMPLE.po of film-universe.js ("Nhà Thơm" is a made-up shop; the figures are illustrations); nothing here promises a ranking: the point is what each page says and how to read the
// numbers afterwards. Prefix po-.
import {h, callout, nf} from '../film-kit.js';
import {chrome, wrap} from './core.js';
import {ai} from './atoms.js';
import {gwalk, gchip, gres, gserp} from './gdocs.js';
import {SEO_SAMPLE} from '../film-universe.js';

export const deps = ['gdocs', 'atoms'];

const S = SEO_SAMPLE, P = S.po, CALL = {right: '24px', bottom: '22px'};
const win = (url, body, tab) => chrome(url, h('div', 'at po-pg', body), 'po-win', tab);
const head = (title, cap, ...more) => h('div', 'po-hd', [h('b', 0, title), h('span', 'po-hc', cap), h('span', 'po-sf'), more]);
const rate = (c, i) => (c / i * 100).toFixed(1).replace('.', ',') + '%';
const tile = (tl, n, l, cls, at) => tl.at(h('div', 'po-tl ' + cls, [h('b', 0, String(n)), h('span', 0, l)]), at);
// a candle in a wooden-lid jar drawn in CSS (hue = colour of the wax)
const jr = (hue = 32) => h('div', 'po-jr', [h('b')], {style: `--h:${hue}`});
const note = (tl, text, at) => tl.at(h('div', 'po-nt', [ai('info'), h('span', 0, text)]), at);

/* ---------- the situation: a search result whose title and description say nothing about the product ---------- */
export function poSerp(sc, tl) {
  const mine = gres({name: 'Nhà Thơm (mẫu)', url: 'https://nhathom.example › san-pham', title: 'Nến thơm', desc: 'Nến thơm đẹp. Xem thêm sản phẩm khác của cửa hàng chúng tôi, nhiều mẫu mã, giá hợp lý, giao hàng toàn quốc, liên hệ ngay để được tư vấn.'}, 'po-r');
  const other = gres({name: 'Hương Nhà (mẫu)', url: 'https://huongnha.example › nen-nap-go', title: 'Nến thơm nắp gỗ 200 g, sáp đậu nành, 6 mùi hương', desc: 'Nến sáp đậu nành cháy sạch, nắp gỗ, 6 mùi hương dịu. Có hướng dẫn cách đốt, giao nội thành trong ngày.', rate: '4,6', n: 85, price: '195.000 ₫', stock: 'Còn hàng'}, 'po-r');
  const third = gres({name: 'Lửa Ấm (mẫu)', url: 'https://luaam.example › nen-thom', title: 'Nến thơm sáp đậu nành, giao nội thành | Lửa Ấm', desc: 'Nến thơm thủ công, nhiều cỡ và mùi hương, có hướng dẫn chọn nến cho phòng ngủ và phòng khách.'}, 'po-r');
  const nt = tl.at(h('div', 'po-nt po-sn', [ai('info'), h('span', 0, 'Cùng một cụm tìm kiếm: một kết quả nói rõ mình bán gì, kết quả còn lại thì chưa.')]), 5.6);
  const s = gserp({query: '', tab: 0, count: 'Khoảng 18.400 kết quả (0,41 giây)'}, [other.n, mine.n, third.n, nt]);
  tl.type(s.q, 'nến thơm nắp gỗ', .3, .9);
  tl.at(other.n, 1.5); tl.at(mine.n, 1.9); tl.at(third.n, 2.2);
  tl.go(mine.title, 2.8, {px: .3}); tl.mark(mine.n, 2.9); tl.on(mine.n, 4.3, 'off');
  tl.go(mine.desc, 3.9, {px: .4});
  tl.go(other.title, 5, {px: .3}); tl.mark(other.n, 5.1); tl.on(other.n, 6.1, 'off');
  tl.go(nt, 6.3, {px: .4});
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6, CALL)]);
}

/* ---------- one product page read point by point: the page the customer sees and the notes beside it ---------- */
export function poPage(sc, tl) {
  const N = P.page.notes.map(n => n[0] === 4 ? [4, n[1], 'Mô tả chung chung, chưa có thông số và cách dùng', n[3]] : n), th = [0, 1, 2, 3].map(i => h('i', 'po-th', [h('b')], {style: `--h:${[32, 38, 24, 30][i]}`}));
  const price = h('b', 'po-pr', P.page.price), desc = h('p', 'po-ds', 'Nến thơm đẹp, mùi dễ chịu, phù hợp làm quà tặng.');
  const more = h('div', 'po-mr', [h('span', 0, 'Xem thêm:'), h('u', 0, 'Nến hộp thiếc 100 g'), h('u', 0, 'Hộp quà 3 nến')]);
  const page = h('div', 'po-pp', [
    h('div', 'po-nv', [h('b', 0, 'Nhà Thơm (mẫu)'), h('span', 'po-sf'), h('span', 0, 'Sản phẩm'), h('span', 0, 'Quà tặng'), h('span', 0, 'Liên hệ')]),
    h('div', 'po-cr', 'Trang chủ › Nến thơm › Nắp gỗ 200 g'),
    h('div', 'po-pw', [jr(32), h('div', 'po-pi', [h('h2', 'po-h1', P.page.name), h('div', 'po-rt', [h('span', 0, '★★★★★'), '4,8 (126)']), price, desc, h('span', 'po-cb', 'Thêm vào giỏ')])]),
    h('div', 'po-gl', th), h('div', 'po-tbs', ['Mô tả', 'Thông số', 'Đánh giá (126)'].map((x, i) => h('span', i ? 0 : 'on', x))), h('div', 'po-dl', [ai('box'), 'Còn hàng · giao nội thành trong ngày']), more]);
  const rows = N.map(([k, lb, tx, tone], i) => tl.at(h('div', 'po-nr ' + (tone === 'ok' ? 'ok' : 'warn'), [h('i', 'po-no', String(k)), h('div', 'po-nb', [h('b', 0, lb), h('span', 0, tx)]), ai(tone === 'ok' ? 'ok' : 'warn')]), .5 + i * .32));
  const bad = N.filter(n => n[3] !== 'ok').length;
  const sum = tl.at(h('div', 'po-sm', [h('span', 'po-sg', [ai('ok'), `${N.length - bad} điểm ổn`]), h('span', 'po-sg w', [ai('warn'), `${bad} điểm cần sửa`])]), 2.6);
  const panel = h('div', 'po-ap', [h('div', 'po-at', [ai('eye'), 'Rà trang']), rows, sum]);
  const foc = [[2, th[2], 3.1], [3, desc, 4.5], [5, more, 5.9]];
  foc.forEach(([i, el, t], k) => {
    tl.go(rows[i], t - .1, {px: .45}); tl.on(rows[i], t, 'cur'); tl.mark(el, t + .1);
    if (k < foc.length - 1) { tl.on(rows[i], foc[k + 1][2] - .1, 'off'); tl.on(el, foc[k + 1][2] - .1, 'off'); }
  });
  tl.on(th[3], 3.1, 'miss'); tl.on(th[2], 3.1, 'miss');
  return wrap([win('nhathom.example › nen-thom › nap-go-200g', [head('Trang sản phẩm', 'Khách thấy bên trái, bảng rà bên phải'), h('div', 'po-bd2', [page, panel])], 'Nến thơm nắp gỗ 200 g | Nhà Thơm (mẫu)'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- the title typed in the page settings, and the preview of the result ---------- */
export function poTitle(sc, tl) {
  const T = P.title, MAX = 70;
  const old = h('span', 'po-ov', T.old), nw = h('span', 'po-nw'), cnt = h('span', 'po-cn');
  const cw = tl.at(h('span', 'po-cw', [cnt]), 2.5);
  const box = h('div', 'po-in', [old, nw]);
  tl.on(old, 2.45, 'gone'); tl.type(nw, T.next, 2.5, 2.4, cnt, MAX);
  const pt = h('div', 'po-pt'); tl.swap(pt, [{t: -1, text: T.old}, {t: 4.95, text: T.next}]);
  const prev = tl.at(h('div', 'po-pv', [h('span', 'po-lb', 'Xem trước trên Google'), h('div', 'po-ph', [h('i', 'po-fv', 'N'), h('div', 0, [h('b', 0, 'Nhà Thơm (mẫu)'), h('span', 0, 'https://' + T.path)])]), pt, h('p', 'po-pd', T.desc)]), .6);
  const pills = ['Có tên sản phẩm', 'Có cỡ nến', 'Có tên cửa hàng'].map((x, i) => tl.at(h('span', 'po-pl', [ai('ok'), x]), 5.7 + i * .45));
  const fd2 = tl.at(h('div', 'po-fd', [h('div', 'po-fh', [h('span', 'po-lb', 'Mô tả trang'), h('span', 'po-sf'), h('span', 'po-cw', `${T.desc.length}/160`)]), h('div', 'po-in tall', [T.desc])]), .5);
  const fd = tl.at(h('div', 'po-fd', [h('div', 'po-fh', [h('span', 'po-lb', 'Tiêu đề trang'), h('span', 'po-sf'), cw]), box, h('span', 'po-hn', 'Nên có tên sản phẩm, cỡ nến và tên cửa hàng; mỗi trang một tiêu đề riêng.')]), .3);
  tl.go(box, 2.1, {px: .4, click: true}); tl.mark(box, 2.2); tl.on(box, 4.9, 'off');
  tl.go(pt, 5.3, {px: .3}); tl.mark(prev, 5.4); tl.on(prev, 6.2, 'off');
  tl.go(pills[1], 6.6, {px: .5});
  return wrap([win('quantri.' + S.site + ' › san-pham › nap-go-200g › seo', [head('Thiết lập SEO', 'Nến thơm nắp gỗ 200 g'), h('div', 'po-bd3', [fd, fd2, prev, h('div', 'po-pls', pills)])], 'Thiết lập SEO'), callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the outline of headings: two H1 and a jump from H1 to H3, then the corrected outline ---------- */
export function poHeads(sc, tl) {
  const H = P.heads, ind = {H1: 0, H2: 18, H3: 36};
  const row = (r, t, ok) => {
    const [lv, tx, rm] = r;
    return tl.at(h('div', 'po-hr' + (rm ? ' bad' : ''), [h('b', 'po-lv ' + lv.toLowerCase(), lv), h('span', 'po-ht', tx), rm ? h('em', 'po-hm', [ai('warn'), rm]) : (ok ? ai('ok') : null)], {style: `padding-left:${ind[lv]}px`}), t);
  };
  const bf = H.before.map((r, i) => row(r, .7 + i * .3, false)), af = H.after.map((r, i) => row(r, 5.2 + i * .35, true));
  const c1 = h('div', 'po-oc', [h('div', 'po-oh', [h('span', 'po-lb', 'Đề mục hiện tại'), h('span', 'po-sf'), h('span', 'po-hs', H.url)]), bf]);
  const c2 = tl.at(h('div', 'po-oc ok', [h('div', 'po-oh', [h('span', 'po-lb', 'Đề mục sau khi sửa'), h('span', 'po-sf'), gchip('Một H1, các H2 theo thứ tự', 'ok')]), af]), 4.9);
  const btn = tl.at(h('span', 'po-bt', [ai('edit'), 'Sửa lại đề mục']), 3.6);
  tl.go(bf[1], 2, {px: .55}); tl.mark(bf[1], 2.1); tl.on(bf[1], 3, 'off');
  tl.go(bf[2], 3.1, {px: .55}); tl.mark(bf[2], 3.2); tl.on(bf[2], 4, 'off');
  tl.go(btn, 4.3, {px: .5, click: true}); tl.on(btn, 4.4, 'cur');
  tl.go(af[0], 5.6, {px: .6}); tl.go(af[3], 6.6, {px: .6});
  return wrap([win('quantri.' + S.site + ' › bai-viet › cach-chon-nen-thom › de-muc', [head('Cấu trúc đề mục', 'Bài “Cách chọn nến thơm”'), h('div', 'po-bd4', [c1, h('div', 'po-bw', [btn]), c2])], 'Cấu trúc đề mục'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- the product description: one vague sentence, then the real specifications ---------- */
export function poDesc(sc, tl) {
  const D = P.desc, nrm = tl.at(h('em', 'po-wm', [ai('warn'), 'Chưa nói thông số và cách dùng']), 1.5);
  const old = h('p', 'po-od', D.before); tl.on(old, 3.2, 'dim');
  const rows = D.after.map(([k, v], i) => tl.at(h('div', 'po-sr', [h('b', 0, k), h('span', 0, v), ai('ok')]), 3.4 + i * .38));
  const tool = h('div', 'po-tb', ['B', 'I', 'U'].map(x => h('i', 0, x)).concat([h('span', 'po-sf'), h('span', 'po-tg', 'Văn bản')]));
  const ed = tl.at(h('div', 'po-ed', [tool, h('div', 'po-eb', [h('div', 'po-ol', [old, nrm]), h('div', 'po-sp', rows)])]), .4);
  const nt = note(tl, 'Thông số lấy từ nhà sản xuất; kiểm tra lại trước khi đăng.', 6.4);
  tl.go(old, 1.8, {px: .5}); tl.mark(old, 1.9); tl.on(old, 3, 'off');
  [[2, 4.6], [4, 5.7]].forEach(([i, t]) => { tl.go(rows[i], t, {px: .6}); tl.mark(rows[i], t + .1); tl.on(rows[i], t + .9, 'off'); });
  tl.go(nt, 6.7, {px: .9});
  return wrap([win('quantri.' + S.site + ' › san-pham › nap-go-200g › mo-ta', [head('Mô tả sản phẩm', 'Nến thơm nắp gỗ 200 g'), h('div', 'po-bd5', [ed, nt])], 'Mô tả sản phẩm'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- the list of pictures: file name, weight, alt text and what to do ---------- */
export function poImages(sc, tl) {
  const I = P.images, HUE = [32, 20, 28, 285, 40];
  const th = h('div', 'po-ir hd', ['Ảnh', 'Tên tệp', 'Nặng', 'Mô tả thay thế', 'Việc cần làm'].map(x => h('span', 0, x)));
  const rows = I.rows.map(([f, sz, alt, work], i) => tl.at(h('div', 'po-ir', [h('i', 'po-tn', [h('b')], {style: `--h:${HUE[i]}`}), h('code', 'po-fl2', f), h('span', 'po-sz', sz), alt === 'Chưa có' ? gchip(alt, 'bad') : h('span', 'po-al', alt), gchip(work, work === 'Giữ' ? 'ok' : 'warn')]), 1.3 + i * .3));
  const tiles = h('div', 'po-tls', [tile(tl, I.total, 'ảnh trên website', '', .4), tile(tl, I.fix, 'ảnh cần sửa', 'w', .6), tile(tl, I.total - I.fix, 'ảnh đã ổn', 'g', .8)]);
  const fix = I.rows.filter(r => r[3] !== 'Giữ').length;
  const btn = tl.at(h('span', 'po-bt', [ai('sync'), 'Sửa các ảnh trong danh sách']), 3.1);
  const toast = tl.at(h('div', 'po-ts', [ai('ok'), h('span', 0, `Đã xử lý ${fix} ảnh, còn ${I.fix - fix} ảnh cần sửa`)]), 6.4);
  tl.go(rows[0], 2.8, {px: .3}); tl.mark(rows[0], 2.9); tl.on(rows[0], 3.8, 'off');
  tl.go(rows[3], 4, {px: .5}); tl.mark(rows[3], 4.1); tl.on(rows[3], 5, 'off');
  tl.go(btn, 5.8, {px: .5, click: true});
  return wrap([win('quantri.' + S.site + ' › thu-vien-anh', [head('Thư viện ảnh', `${I.total} ảnh · ${I.fix} cần sửa`, btn), tiles, h('div', 'po-it', [th, rows]), toast], 'Thư viện ảnh'), callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the alt text of one picture: written for what the picture shows, not stuffed with phrases ---------- */
export function poAlt(sc, tl) {
  const A = P.alt, ta = h('div', 'po-ta'), cnt = h('span', 'po-cn');
  tl.type(ta, A.text, 1.4, 2.6, cnt, 120);
  const fld = tl.at(h('div', 'po-fd', [h('div', 'po-fh', [h('span', 'po-lb', 'Mô tả thay thế (alt)'), h('span', 'po-sf'), h('span', 'po-cw', [cnt])]), h('div', 'po-in tall', [ta])]), .4);
  const pic = tl.at(h('div', 'po-pk', [jr(32), h('code', 'po-fl2', A.file), h('span', 'po-sz', A.size)]), .3);
  const good = tl.at(h('div', 'po-ex ok', [h('b', 0, [ai('ok'), 'Nên viết']), h('span', 0, 'Nói đúng điều ảnh cho thấy, ngắn gọn.')]), 4.6);
  const bad = tl.at(h('div', 'po-ex bad', [h('b', 0, [ai('x'), 'Không nên']), h('span', 0, A.bad)]), 5.2);
  const miss = tl.at(h('div', 'po-bk', [h('i', 'po-bi', [ai('eye')]), h('span', 0, A.text)]), 6.2);
  const bl = tl.at(h('div', 'po-bn', [h('span', 'po-lb', 'Khi ảnh chưa tải, khách thấy dòng này'), miss]), 5.9);
  const use = tl.at(h('div', 'po-us2', [h('span', 'po-lb', 'Ảnh này đang dùng ở 2 trang'), h('div', 'po-ul', [h('code', 0, '/nen-thom/nap-go-200g'), gchip('Ảnh đại diện', 'info')]), h('div', 'po-ul', [h('code', 0, '/bai-viet/cach-chon-nen-thom'), gchip('Trong bài', 'muted')])]), 3.2);
  tl.go(ta, 1.1, {px: .4, click: true}); tl.mark(fld, 1.2); tl.on(fld, 4.2, 'off');
  tl.go(good, 4.8, {px: .5}); tl.mark(good, 4.9); tl.on(good, 5.4, 'off');
  tl.go(bad, 5.4, {px: .5}); tl.mark(bad, 5.5); tl.on(bad, 6.1, 'off');
  tl.go(miss, 6.6, {px: .4});
  return wrap([win('quantri.' + S.site + ' › thu-vien-anh › ' + A.file, [head('Chi tiết ảnh', A.file), h('div', 'po-bd6', [pic, h('div', 'po-rc', [fld, h('div', 'po-exs', [good, bad]), bl, use])])], 'Chi tiết ảnh'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- a link added inside an article: the words that name the page become the link ---------- */
export function poLinks(sc, tl) {
  const L = P.link, at = L.sentence.indexOf(L.words);
  const sel = h('span', 'po-lw', L.words);
  tl.on(sel, 2.3, 'sel'); tl.on(sel, 5.6, 'linked');
  const para = (t, c) => h('p', 'po-pg2' + (c ? ' ' + c : ''), t);
  const body = h('div', 'po-ab', [h('h2', 'po-h2', 'Cách đốt nến thơm đúng cách'), para('Đặt nến trên mặt phẳng, nơi thông thoáng, tránh gió mạnh và xa rèm, giấy hoặc vật dễ cháy.'), h('p', 'po-pg2', [L.sentence.slice(0, at), sel, L.sentence.slice(at + L.words.length)]), para('Cắt bấc còn khoảng 5 mm trước mỗi lần đốt để ngọn lửa không quá lớn.')]);
  const inp = h('span', 'po-lu'); tl.type(inp, 'nhathom.example' + L.to, 3.4, 1.4);
  const pop = tl.at(h('div', 'po-pp2', [h('span', 'po-lb', 'Chèn liên kết'), h('div', 'po-in', [inp]), h('span', 'po-bt', [ai('ok'), 'Áp dụng'])]), 2.9);
  const bt = pop.querySelector('.po-bt');
  const tip = tl.at(h('div', 'po-nt', [ai('info'), h('span', 0, 'Chữ làm liên kết nói rõ trang đích, tránh “bấm vào đây”.')]), 6.3);
  const cn = h('b', 0, '0'); tl.swap(cn, [{t: -1, text: '0'}, {t: 5.8, text: '1'}]);
  const stats = tl.at(h('div', 'po-tls two', [h('div', 'po-tl', [cn, h('span', 0, 'liên kết tới trang sản phẩm')]), h('div', 'po-tl', [h('b', 0, '2'), h('span', 0, 'bài khác trỏ tới bài này')])]), 1);
  const bar = h('div', 'po-tb', [h('i', 0, 'B'), h('i', 0, 'I'), h('i', 'lk', [ai('link')]), h('span', 'po-sf'), h('span', 'po-tg', L.article)]);
  tl.on(bar.querySelector('.lk'), 2.5, 'cur');
  tl.go(sel, 2.2, {px: .4}); tl.mark(sel, 2.3); tl.on(sel, 3.4, 'off');
  tl.go(bt, 5.3, {px: .5, click: true}); tl.go(sel, 5.9, {px: .4}); tl.go(tip, 6.5, {px: .9});
  return wrap([win('quantri.' + S.site + ' › bai-viet › cach-dot-nen', [head('Sửa bài viết', 'Cách đốt nến thơm'), h('div', 'po-bd7', [bar, body, pop, stats, tip])], 'Sửa bài viết'), callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the old address with an id sent to the new one that says what the page is ---------- */
export function poUrl(sc, tl) {
  const U = P.url, strip = h('span', 'po-us'), stat = h('span', 'po-st');
  tl.swap(strip, [{t: -1, text: U.old}, {t: 6.1, text: U.next}]);
  tl.swap(stat, [{t: -1, text: 'Sẵn sàng thử'}, {t: 5.5, text: 'Đang mở địa chỉ cũ…'}, {t: 6.1, text: 'Đã chuyển sang địa chỉ mới · 301'}]);
  const rel = u => u.replace(S.site, ''), f1 = h('div', 'po-in', [h('span', 'po-lu', rel(U.old))]), f2 = h('div', 'po-in', [h('span', 'po-lu', rel(U.next))]);
  const form = tl.at(h('div', 'po-rf', [h('div', 'po-fd', [h('span', 'po-lb', 'Địa chỉ cũ'), f1]), h('div', 'po-fd', [h('span', 'po-lb', 'Địa chỉ mới'), f2]), h('div', 'po-fd sm', [h('span', 'po-lb', 'Kiểu'), h('div', 'po-in sel', [h('span', 'po-lu', U.how), ai('down')])])]), .4);
  const save = tl.at(h('span', 'po-bt', [ai('ok'), 'Lưu chuyển hướng']), 1.2);
  const rows = [[...P.moved[0], '301'], [...P.moved[1], '301']].map((r, i) => tl.at(h('div', 'po-rr', [h('code', 0, r[0].replace('nhathom.example', '')), ai('right'), h('code', 0, r[1].replace('nhathom.example', '')), gchip('301', 'info')]), 1.7 + i * .3));
  const mine = tl.at(h('div', 'po-rr new', [h('code', 0, U.old.replace('nhathom.example', '')), ai('right'), h('code', 0, U.next.replace('nhathom.example', '')), gchip('301', 'info')]), 3.6);
  const test = tl.at(h('div', 'po-ts2', [h('span', 'po-lb', 'Thử mở địa chỉ cũ'), h('div', 'po-ab2', [ai('search'), strip]), h('div', 'po-sx', [ai('ok'), stat])]), 4.8);
  tl.go(save, 3.1, {px: .5, click: true}); tl.on(save, 3.2, 'cur');
  tl.go(mine, 3.9, {px: .5}); tl.mark(mine, 4); tl.on(mine, 4.9, 'off');
  tl.go(test, 5.4, {px: .5}); tl.go(stat, 6.5, {px: .9});
  return wrap([win('quantri.' + S.site + ' › cai-dat › chuyen-huong', [head('Chuyển hướng', 'Địa chỉ cũ sang địa chỉ mới'), h('div', 'po-bd8', [form, h('div', 'po-bw', [save]), h('div', 'po-rl', [rows, mine]), test])], 'Chuyển hướng'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- three pages with the same title: a sheet, and the canonical set on the third one ---------- */
export function poDup(sc, tl) {
  const rows = P.dup.map(([u, t, c], i) => [u, t, c === 'Chính nó' ? gchip(c, 'ok') : c === 'Chưa có' ? gchip(c, 'bad') : c, ['Giữ làm trang chính', 'Giữ, đã trỏ về /nen-thom', 'Thêm canonical về /nen-thom'][i]]);
  const st = (t, r, c, to) => ({t, r, c, ref: 'ABCD'[c] + (r + 2), fx: P.dup[r][c], to});
  const s = gwalk({name: 'Tiêu đề trùng nhau', tabs: ['Tiêu đề', 'Ghi chú'], head: ['Địa chỉ trang', 'Tiêu đề trang', 'Canonical', 'Việc cần làm'], w: ['124px', '150px', '96px', 'minmax(0,1fr)'], r: [], rows, total: 9},
    tl, [st(1.9, 1, 1), st(3, 2, 2), st(4.7, 2, 2, '/nen-thom'), {t: 5.9, r: 2, c: 3, ref: 'D4', fx: 'Đã thêm canonical về /nen-thom', to: 'Đã thêm, kiểm tra lại sau vài tuần'}]);
  s.grid.classList.add('po-wr');
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- a page shown a lot and clicked little: Search Console, then the title and the description rewritten ---------- */
export function poCtr(sc, tl) {
  const C = P.ctr, A = P.after, th = h('div', 'po-cr3 hd', ['Trang', 'Lượt hiển thị', 'Lượt nhấp', 'CTR'].map(x => h('span', 0, x)));
  const rows = A.map(([u, i1, c1], k) => tl.at(h('div', 'po-cr3' + (k ? '' : ' low'), [h('code', 0, u), h('span', 0, nf(i1)), h('span', 0, nf(c1)), k ? h('span', 0, rate(c1, i1)) : h('span', 'po-lw2', rate(c1, i1))]), .9 + k * .3));
  const chips = h('div', 'po-cp', [h('span', 'po-fc', 'Ngày: 4 tuần gần nhất'), h('span', 'po-fc on', 'Trang'), h('span', 'po-sf'), h('span', 'po-fc', 'Thêm bộ lọc')]);
  const tn = h('span', 'po-ov', C.old), tx = h('span', 'po-nw'), dx = h('span', 'po-nw'), tb = h('div', 'po-in', [tn, tx]), db = h('div', 'po-in tall', [dx]);
  tl.on(tn, 4.2, 'gone'); tl.type(tx, C.title, 4.3, 1.7); tl.type(dx, C.desc, 6, 1.7);
  const ed = tl.at(h('div', 'po-ed2', [h('div', 'po-eh', [ai('edit'), h('b', 0, 'Viết lại cho '), h('code', 0, C.url)]), h('span', 'po-lb', 'Tiêu đề'), tb, h('span', 'po-lb', 'Mô tả'), db]), 3.4);
  const flag = tl.at(h('span', 'po-fl3', [ai('warn'), 'Hiển thị nhiều, nhấp ít hơn các trang khác']), 2.2);
  tl.go(rows[0], 2.5, {px: .6}); tl.mark(rows[0], 2.6); tl.on(rows[0], 3.5, 'off');
  tl.go(tb, 4.4, {px: .93}); tl.go(db, 6.2, {px: .93});
  return wrap([win('search.google.com › search-console › performance', [h('div', 'po-gh', [h('b', 0, 'Search Console'), h('span', 'po-pr2', S.site), h('span', 'po-sf'), h('span', 'po-gx', 'Hiệu suất')]), chips, h('div', 'po-ct', [th, rows]), flag, ed], 'Search Console'), callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- four weeks after: impressions, clicks and the click rate of the three pages that were edited ---------- */
export function poAfter(sc, tl) {
  const A = P.after, sum = i => A.reduce((a, r) => a + r[i], 0);
  const tiles = tl.at(h('div', 'po-mx', [['Lượt hiển thị, ba trang', 1, 3], ['Lượt nhấp, ba trang', 2, 4]].map(([l, a, b], k) => h('div', 'po-mi c' + k, [h('span', 0, l), h('b', 0, [h('span', 'po-o', nf(sum(a))), ai('right'), nf(sum(b))])]))), .4);
  const hd = tl.at(h('div', 'po-ar hd', ['Trang', 'Lượt nhấp, trước và sau', 'CTR'].map(x => h('span', 0, x))), 1.2);
  const rows = A.map(([u, i1, c1, i2, c2], k) => tl.at(h('div', 'po-ar', [h('code', 0, u), h('div', 'po-bs', [h('i', 'po-b1', null, {style: `--w:${Math.round(c1 / 500 * 100)}%`}), h('i', 'po-b2', null, {style: `--w:${Math.round(c2 / 500 * 100)}%`}), h('em', 0, `${nf(c1)} › ${nf(c2)}`)]), h('span', 'po-rc2', [h('span', 'po-o', rate(c1, i1)), ai('right'), h('b', 0, rate(c2, i2))])]), 1.5 + k * .35));
  const nt = note(tl, 'Mới bốn tuần, mùa vụ và Google đều có thể làm số đổi; xem thêm vài tháng rồi mới kết luận.', 4.2);
  tl.go(rows[0], 3, {px: .4}); tl.mark(rows[0], 3.1); tl.on(rows[0], 3.9, 'off');
  tl.go(rows[2], 3.9, {px: .4}); tl.mark(rows[2], 4); tl.on(rows[2], 5, 'off');
  tl.go(nt, 5.3, {px: .9});
  return wrap([win('search.google.com › search-console › performance', [h('div', 'po-gh', [h('b', 0, 'Search Console'), h('span', 'po-pr2', S.site), h('span', 'po-sf'), h('span', 'po-gx', 'Hiệu suất')]), h('div', 'po-cp', [h('span', 'po-fc', 'Ngày: 4 tuần gần nhất'), h('span', 'po-fc', 'So với: 4 tuần trước đó'), h('span', 'po-sf'), h('span', 'po-fc on', 'Trang')]), h('div', 'po-bd9', [tiles, hd, rows, nt])], 'Search Console'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

export const mocks = {poSerp, poPage, poTitle, poHeads, poDesc, poImages, poAlt, poLinks, poUrl, poDup, poCtr, poAfter};
