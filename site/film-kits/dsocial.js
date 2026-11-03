// Film kit "dsocial": the working side of Thiết kế Social Media, re-created in code for the video of that name: a profile whose posts look like nine different
// shops, the minimum identity, one content in four frames, text on a picture with a safe zone, a four-page post, a set of templates that only change text and
// picture, the check before delivery, nine posts side by side and the reading of the month. All data is sample data ("Nhà Thơm" is a made-up brand): colours,
// frames, templates and figures come from SM_SAMPLE.design of film-universe.js and every window or phone carries a "dựng lại · dữ liệu mẫu" badge. These are
// illustrations of the work, not of Canva, Figma or Instagram: the editor is a generic one and Instagram changes its screens often.
import {h, callout, jar} from '../film-kit.js';
import {chrome, wrap, handset} from './core.js';
import {ai, pill, kpis, donut, button, toast} from './atoms.js';
import {SM_SAMPLE} from '../film-universe.js';

export const deps = ['atoms'];

const S = SM_SAMPLE, D = S.design;
const [C1, C2] = D.colors.map(c => c[1]);
const win = (url, body, tab) => chrome(url, h('div', 'at ds-pg', body), 'ds-win', tab);
const hd = (title, sub, right) => h('div', 'ds-hd', [h('b', 0, title), sub ? h('span', 'ds-sub', sub) : null, h('span', 'ds-fl'), right || null]);
const tip = (kids, cls = '') => h('div', 'ds-tip ' + cls, kids);
const lbl = t => h('small', 'ds-lb', t);

// a post as drawn in the editor: cream ground, a brand label, a title, a line below and the jar picture (w × hh px; the texts scale with --w)
const poster = (w, hh, o = {}) => {
  const {title = 'Bộ quà mùa cuối năm', sub = 'Bốn mùi, hộp giấy tái chế', hue = 30, cls = ''} = o;
  const tt = h('b', 'ds-pt', title), sb = h('small', 'ds-ps', sub);
  const p = h('div', 'ds-po ' + cls, [h('i', 'ds-pk', 'Nhà Thơm'), tt, sb, h('div', 'ds-pa', [jar(hue)])], {style: `width:${w}px;height:${hh}px;--w:${w}px`});
  p.tt = tt; p.sb = sb;
  return p;
};

/* ---------- a profile on a phone: nine tiles under the name of the shop ---------- */
const profile = (tiles, tl, t0, step) => handset(h('div', 'ds-ig', [
  h('div', 'ds-ibar', [h('b', 0, 'nhàthơm'), ai('plus'), ai('gear')]),
  h('div', 'ds-ipf', [h('i', 'ds-iav', 'N'), h('div', 'ds-ist', [['128', 'bài viết'], ['12,4k', 'theo dõi'], ['86', 'đang theo dõi']].map(([n, l]) => h('div', 0, [h('b', 0, n), h('small', 0, l)])))]),
  h('div', 'ds-ibio', [h('b', 0, 'Nhà Thơm'), h('span', 0, 'Nến thơm thủ công · TP.HCM')]),
  h('div', 'ds-ibt', [h('span', 0, 'Theo dõi'), h('span', 0, 'Nhắn tin')]),
  h('div', 'ds-itab', [ai('dash')]),
  h('div', 'ds-igr', tiles.map((n, i) => tl.at(n, t0 + i * step)))
]), 'left');

/* ---------- the situation: a profile that looks like nine shops ---------- */
export function dsMess(sc, tl) {
  const tiles = [
    h('div', 'ds-tl m1', [h('b', 0, 'SALE')]),
    h('div', 'ds-tl m2', ['Nến thơm thiên nhiên giao hàng', 'toàn quốc liên hệ ngay hôm nay', 'xem thêm ở bình luận nhé các', 'bạn ơi nhiều mùi lắm luôn', 'nhắn tin cho shop để biết giá', 'cảm ơn cả nhà đã ủng hộ'].map(t => h('small', 0, t))),
    h('div', 'ds-tl m3', [h('b', 0, 'Chào cả nhà')]),
    h('div', 'ds-tl m4', [jar(30), h('i', 0, 'Giảm giá!')]),
    h('div', 'ds-tl m5', [h('b', 0, 'Xin chào các bạn')]),
    h('div', 'ds-tl m6', [h('i', 'l'), h('i', 'r'), h('i', 'l s')]),
    h('div', 'ds-tl m7', [h('i', 0, 'LOGO')]),
    h('div', 'ds-tl m8', [jar(200), h('b', 'a', 'Nến'), h('b', 'b', 'mới về'), h('b', 'c', 'Đặt ngay')]),
    h('div', 'ds-tl m9', [h('b', 0, 'KHUYẾN MÃI')])
  ];
  const ph = profile(tiles, tl, .5, .42);
  [0, 2, 4, 8].forEach(i => tl.on(tiles[i], 4.8, 'bad'));
  [1, 7].forEach(i => tl.on(tiles[i], 6, 'bad'));
  tl.on(ph.querySelector('.ds-igr'), 7.2, 'bad');
  const bub = tl.at(h('div', 'ds-bub', [ai('chat'), h('span', 0, 'Cửa hàng này bán gì nhỉ?')]), 4.3);
  const fl = [['Mỗi bài một màu, một kiểu chữ', 4.8], ['Chữ nhỏ, đè lên ảnh', 6], ['Nhìn vào không nhận ra thương hiệu', 7.2]].map(([t, at]) => tl.at(h('div', 'ds-fg', [ai('warn'), h('span', 0, t)]), at));
  const sp = h('div', 'at ds-sp', [h('small', 'ds-cap', 'Khách mở hồ sơ Trang'), bub, h('div', 'ds-fgs', fl)]);
  tl.go(tiles[4], 4.9, {px: .5, py: .5}); tl.go(tiles[1], 6.1, {px: .5, py: .5}); tl.go(fl[2], 7.4, {px: .5});
  return wrap([ph, sp, callout(sc.callout, tl, sc.callAt ?? 7.4, {right: '24px', bottom: '40px'})]);
}

/* ---------- the minimum identity: logo, colours, two typefaces, a voice ---------- */
export function dsBrand(sc, tl) {
  const mark = (cls = '') => h('div', 'ds-lm ' + cls, [h('i', 'ds-lc', 'N'), h('b', 0, 'Nhà Thơm')]);
  const logo = h('div', 'ds-cd ds-logo', [h('div', 'ds-mh', [h('b', 'ds-ct', 'Logo'), h('small', 'ds-nt', 'Nền sáng, nền tối')]), h('div', 'ds-lr', [tl.at(mark(), .5), tl.at(mark('dark'), 2.6)])]);
  const sws = D.colors.map(([n, hex], i) => tl.at(h('div', 'ds-sw', [h('i', 0, null, {style: `background:${hex}`}), h('b', 0, n), h('small', 0, hex)]), 1.2 + i * .4));
  tl.on(sws[0], 4.4, 'two'); tl.on(sws[1], 4.6, 'two');
  const two = tl.at(pill('Hai màu chính', 'info'), 4.6);
  const colors = h('div', 'ds-cd', [h('div', 'ds-mh', [h('b', 'ds-ct', 'Màu'), two]), h('div', 'ds-sws5', sws)]);
  const fonts = h('div', 'ds-cd', [h('div', 'ds-mh', [h('b', 'ds-ct', 'Chữ'), h('small', 'ds-nt', 'Một cặp chữ')]), tl.at(h('div', 'ds-ft', [h('span', 'ds-aa h', 'Aa'), h('div', 0, [h('b', 0, 'Tiêu đề'), h('small', 0, 'Chữ đậm, bo tròn')])]), 3.2), tl.at(h('div', 'ds-ft', [h('span', 'ds-aa', 'Aa'), h('div', 0, [h('b', 0, 'Nội dung'), h('small', 0, 'Chữ thường, dễ đọc')])]), 3.9)]);
  const voice = tl.at(h('div', 'ds-cd ds-vo', [h('div', 'ds-vl', [h('small', 0, 'Nên nói'), h('span', 0, D.say)]), h('div', 'ds-vl bad', [h('small', 0, 'Tránh'), h('span', 0, D.avoid)])]), 5.4);
  const note = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Đủ để mọi người cùng dùng. '), 'Hai màu chính, một cặp chữ, logo và phong cách ảnh.'])]), 7);
  tl.go(sws[0], 4.4, {px: .5, py: .3}); tl.go(sws[1], 4.9, {px: .5, py: .3}); tl.go(voice, 6, {px: .5}); tl.go(note, 7.4, {px: .5});
  return wrap([win('thietke.nhathom.example › nhan-dien', [hd('Bộ nhận diện tối thiểu', 'Nhà Thơm'), h('div', 'ds-g2', [logo, fonts]), colors, voice, note], 'Bộ nhận diện'), callout(sc.callout, tl, sc.callAt ?? 6.6, {right: '30px', bottom: '24px'})]);
}

/* ---------- one content, four frames, and the safe zone ---------- */
export function dsFrames(sc, tl) {
  const sizes = [[141, 141], [141, 176], [99, 176], [176, 99]];
  const frames = D.frames.map(([name, ratio, size], i) => {
    const [w, hh] = sizes[i];
    const p = poster(w, hh, {title: 'Bộ quà mùa cuối năm', sub: 'Bốn mùi, hộp giấy tái chế', cls: i === 3 ? 'wd' : i === 2 ? 'edge' : ''});
    const f = h('div', 'ds-fm', [h('div', 'ds-fz', [p, h('i', 'ds-sz')]), h('b', 0, name), h('small', 0, ratio + ' · ' + size)]);
    f.poster = p; f.zone = f.querySelector('.ds-fz');
    return tl.at(f, .5 + i * .5);
  });
  frames.forEach((f, i) => tl.on(f.zone, 4.2 + i * .25, 'safe'));
  tl.on(frames[2].zone, 6.4, 'warn'); tl.on(frames[2].zone, 7.8, 'fixed');
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Ảnh chính nằm giữa. '), 'Chừa lề 8% mỗi cạnh để không bị cắt khi đăng.'])]), 4.6);
  const t2 = h('div', 'ds-tip warn', [ai('warn', 'w'), ai('ok', 'o'), h('span', 0, '')]);
  tl.swap(t2.querySelector('span'), [{t: -1, text: 'Chữ sát mép khung Stories, nên lùi vào.'}, {t: 7.8, text: 'Đã lùi chữ vào trong vùng an toàn.'}]);
  tl.on(t2, 7.8, 'ok'); tl.at(t2, 6.4);
  tl.go(frames[1], 4.6, {px: .5, py: .5}); tl.go(frames[2], 6.6, {px: .5, py: .2}); tl.go(t2, 7.9, {px: .5});
  return wrap([win('thietke.nhathom.example › khung-hinh', [hd('Khung theo vị trí đăng', 'Cùng một nội dung, bốn khung', tl.at(pill('Tỷ lệ thật', 'info'), .4)), h('div', 'ds-frs', frames), h('div', 'ds-tps', [t1, t2])], 'Khung hình'), callout(sc.callout, tl, sc.callAt ?? 8.4, {right: '30px', bottom: '24px'})]);
}

/* ---------- text on a picture: one idea, big enough, on a dark layer, inside the safe zone ---------- */
const square = (W, tl, t) => {
  const art = h('div', 'ds-full', [jar(100)]), ov = h('div', 'ds-ov');
  const cl = h('div', 'ds-cl', ['Nến sả chanh 200g', 'Thắp là thơm cả phòng', 'Giao hàng toàn quốc', 'Giảm giá tuần này', 'Nhắn tin đặt ngay'].map((x, i) => h('span', 'c' + (i + 1), x)));
  const cn = h('div', 'ds-cn', [h('i', 'ds-nw', 'Hàng mới'), h('b', 0, 'Nến sả chanh 200g'), h('small', 0, 'Thắp là thơm cả phòng')]);
  const sz = h('i', 'ds-sz');
  const root = h('div', 'ds-sq', [art, ov, cl, cn, sz], {style: `width:${W}px;height:${W}px;--w:${W}px`});
  root.cl = cl; root.cn = cn; root.ov = ov; root.sz = sz;
  return root;
};
const insp = (frameTxt, fontNode, layers) => h('div', 'ds-in', [lbl('Khung hình'), h('b', 0, frameTxt), lbl('Màu'), h('div', 'ds-sws', D.colors.map(c => h('i', 0, null, {style: `background:${c[1]}`}))), lbl('Chữ'), fontNode, lbl('Lớp'), layers]);
const lay = (t, i = 0) => h('div', 'ds-ly', [ai('list'), h('span', 0, t)]);
export function dsText(sc, tl) {
  const sq = square(300, tl);
  tl.at(sq.cl, .4);
  tl.on(sq.cl, 2.6, 'bad'); tl.on(sq.cl, 4.8, 'off'); tl.on(sq.ov, 4.8, 'on'); tl.at(sq.cn, 5.2); tl.at(sq.sz, 6.4);
  const bad = tl.at(pill('Chữ nhỏ, che chủ thể', 'bad'), 2.6), good = tl.at(pill('Một ý chính, tương phản đủ', 'ok'), 6.8);
  tl.on(bad, 4.8, 'off');
  const mini = square(84, tl);
  mini.ov.classList.add('on'); mini.cl.remove(); mini.sz.remove();
  const card = tl.at(h('div', 'ds-cd ds-mini', [h('b', 'ds-ct', 'Điện thoại nhỏ'), mini, h('span', 'ds-mn', [ai('ok'), 'Đọc được'])]), 7.6);
  const old = h('div', 'ds-lys', ['Ảnh sản phẩm', 'Chữ phụ 1', 'Chữ phụ 2', 'Chữ phụ 3', 'Chữ phụ 4'].map(lay)), neu = tl.at(h('div', 'ds-lys', ['Tiêu đề', 'Dòng phụ', 'Lớp nền tối 60%', 'Ảnh sản phẩm'].map(lay)), 5);
  tl.on(old, 4.8, 'off');
  const font = h('b', 0, ''); tl.swap(font, [{t: -1, text: 'Chọn một lớp chữ'}, {t: 5.4, text: 'Chữ tiêu đề · Đậm · 56 px'}]);
  const stage = h('div', 'ds-stage', [h('div', 'ds-cvs', [h('div', 'ds-tp', [bad, good]), sq]), card]);
  const bar = h('div', 'ds-bar', [ai('right', 'bk'), h('b', 0, 'Chữ trên ảnh · vùng an toàn'), h('span', 'ds-fl'), h('small', 0, '50%')]);
  tl.go(sq.cl, 2.8, {px: .5, py: .6}); tl.go(sq.cn, 5.6, {px: .5, py: .5}); tl.go(sq.sz, 6.6, {px: .1, py: .1}); tl.go(card, 7.8, {px: .5, py: .5});
  return wrap([win('thietke.nhathom.example › chinh-sua › chu-tren-anh', [bar, h('div', 'ds-ed', [stage, insp('1080 × 1080 px · 1:1', font, h('div', 'ds-lyw', [old, neu]))])], 'Chữ trên ảnh'), callout(sc.callout, tl, sc.callAt ?? 5.4, {left: '24px', bottom: '30px'})]);
}

/* ---------- a post of four pages: a title, two steps, an invitation ---------- */
export function dsCarousel(sc, tl) {
  const SL = D.slides;
  const view = h('div', 'ds-cv');
  const pages = SL.map(([, tx], i) => {
    const kids = [
      [h('i', 'ds-pk', 'Nhà Thơm'), h('b', 'ds-pt', tx), h('small', 'ds-go', 'Vuốt để xem'), h('div', 'ds-pa', [jar(30)])],
      [h('i', 'ds-st', 'Bước 1'), h('b', 'ds-pt', tx), h('div', 'ds-wk', [h('i', 'ds-wd'), h('em', 0, '5 mm')]), h('div', 'ds-pa', [jar(30)])],
      [h('i', 'ds-st', 'Bước 2'), h('b', 'ds-pt', tx), h('div', 'ds-pa', [jar(30)])],
      [h('i', 'ds-pk', 'Nhà Thơm'), h('b', 'ds-pt', tx), h('span', 'ds-bt', 'Nhắn tin'), h('small', 'ds-go', 'nhathom.example')]
    ][i];
    const s = h('div', 'ds-sl s' + (i + 1), kids);
    return i ? tl.at(s, [0, 2.4, 4.2, 6][i]) : s;
  });
  view.append(...pages);
  const T = [.6, 2.4, 4.2, 6];
  const dots = SL.map((_, i) => { const d = h('i', 'ds-dt'); tl.on(d, T[i], 'cur'); if (i < 3) tl.on(d, T[i + 1], 'past'); return d; });
  const pg = h('small', 'ds-pgr', ''); tl.swap(pg, [{t: -1, text: 'Vuốt để xem · 1/4'}, {t: T[1], text: 'Vuốt để xem · 2/4'}, {t: T[2], text: 'Vuốt để xem · 3/4'}, {t: T[3], text: 'Vuốt để xem · 4/4'}]);
  const rows = SL.map(([n], i) => { const r = h('div', 'ds-pr', [h('i', 'ds-tn s' + (i + 1)), h('b', 0, 'Trang ' + (i + 1) + ': ' + n)]); tl.on(r, T[i], 'cur'); if (i < 3) tl.on(r, T[i + 1], 'past'); return tl.at(r, .4 + i * .15); });
  const note = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Ảnh đầu là một tiêu đề. '), 'Các ảnh sau kể theo thứ tự, ảnh cuối có lời mời.'])]), 7);
  const left = h('div', 'ds-col', [h('div', 'ds-cvs c', [view]), h('div', 'ds-pgw', [h('div', 'ds-dts', dots), pg])]);
  const right = h('div', 'ds-col', [h('div', 'ds-cd', [h('div', 'ds-mh', [h('b', 'ds-ct', 'Bốn trang'), h('small', 'ds-nt', '1080 × 1350 px · 4:5')]), h('div', 'ds-prs', rows)]), note]);
  tl.go(rows[1], 2.5, {px: .5}); tl.go(rows[2], 4.3, {px: .5}); tl.go(rows[3], 6.1, {px: .5}); tl.go(note, 7.4, {px: .5});
  return wrap([win('thietke.nhathom.example › chinh-sua › bai-nhieu-anh', [hd('Bài nhiều ảnh · 4 trang', 'Nhà Thơm'), h('div', 'ds-g2 c', [left, right])], 'Bài nhiều ảnh'), callout(sc.callout, tl, sc.callAt ?? 6.4, {right: '30px', bottom: '24px'})]);
}

/* ---------- a set of templates: pick one, change the words and the picture ---------- */
export function dsKit(sc, tl) {
  const KIND = ['k1', 'k2', 'k3', 'k4'];
  const thumb = (k, [name, fr]) => h('div', 'ds-tm ' + k + (fr === '4:5' ? ' pt' : ''), [k === 'k1' ? jar(30) : null, h('b', 0, k === 'k2' ? 'Mẹo' : k === 'k3' ? '“ ”' : k === 'k4' ? 'Ưu đãi' : '')]);
  const cards = D.templates.map((t, i) => {
    const meta = h('small', 0, ''); tl.swap(meta, [{t: -1, text: t[1] + ' · dùng ' + t[2] + ' lần'}, ...(i === 1 ? [{t: 8.1, text: t[1] + ' · dùng ' + (t[2] + 1) + ' lần'}] : [])]);
    return tl.at(h('div', 'ds-tc', [thumb(KIND[i], t), h('b', 0, t[0]), meta]), .7 + i * .35);
  });
  tl.on(cards[1], 2.6, 'sel');
  const tabs = h('div', 'ds-tabs', D.groups.map(([n, c], i) => h('span', 'ds-tb' + (i === 0 ? ' on' : ''), [n, h('em', 0, String(c))])));
  const left = h('div', 'ds-col', [h('div', 'ds-mh', [h('b', 'ds-ct', 'Mẫu sẵn của Nhà Thơm'), h('small', 'ds-nt', 'Chỉ đổi chữ và ảnh')]), tabs, h('div', 'ds-tcs', cards)]);
  const p = poster(150, 188, {title: 'Tiêu đề của mẹo', sub: 'Mẹo ngắn', cls: 'tipk'});
  const jar2 = jar(150); const pa = p.querySelector('.ds-pa'); pa.append(tl.at(jar2, 6.9));
  tl.swap(p.tt, [{t: -1, text: 'Tiêu đề của mẹo'}, {t: 5.6, text: D.slides[1][1]}]);
  const fld = h('div', 'ds-fd', [h('small', 0, 'Tiêu đề'), h('span', 'ds-in1', '')]);
  tl.type(fld.querySelector('.ds-in1'), D.slides[1][1], 4.1, 1.4);
  const img = h('div', 'ds-fd', [h('small', 0, 'Ảnh'), h('div', 'ds-im', [h('i', 'ds-ith'), h('span', 0, 'Ảnh sản phẩm')])]);
  tl.on(img, 6.6, 'hl');
  const edit = tl.at(h('div', 'ds-cd ds-edit', [h('div', 'ds-mh', [h('b', 'ds-ct', 'Mẹo ngắn'), pill('Chỉnh sửa được', 'info')]), p, fld, img]), 3);
  const tos = toast('Đã lưu bản mới từ mẫu Mẹo ngắn', tl, 8.4);
  tl.go(cards[1], 2.7, {px: .5, py: .4}); tl.go(fld, 4.4, {px: .5}); tl.go(img, 6.7, {px: .5}); tl.go(cards[1], 8.2, {px: .5, py: .9});
  return wrap([win('thietke.nhathom.example › bo-mau', [hd('Bộ mẫu dùng lại', 'Làm một lần, thay nội dung nhiều lần'), h('div', 'ds-g2 k', [left, edit]), tos], 'Bộ mẫu'), callout(sc.callout, tl, sc.callAt ?? 5.2, {right: '24px', bottom: '24px'})]);
}

/* ---------- the check before delivery: four lines, one to fix, one wrong ---------- */
export function dsCheck(sc, tl) {
  const FIX = [null, null, 4.6, 6.8];
  const rows = D.check.map(([t, s, mk], i) => {
    const m = h('span', 'ds-mk', '');
    tl.swap(m, [{t: -1, text: mk}, ...(FIX[i] ? [{t: FIX[i], text: 'Đạt'}] : [])]);
    const r = h('div', 'ds-cr ' + (mk === 'Đạt' ? 'ok' : mk === 'Sửa' ? 'warn' : 'bad'), [h('i', 'ds-ci', [ai('ok', 'o'), ai('warn', 'w')]), h('div', 'ds-cx', [h('b', 0, t), h('small', 0, s)]), m]);
    if (FIX[i]) tl.on(r, FIX[i], 'fix');
    return tl.at(r, .5 + i * .5);
  });
  const p = poster(150, 188, {title: 'Ưu đãi bộ quà', sub: 'Nhận đặt đến 14/12', hue: 340});
  tl.swap(p.sb, [{t: -1, text: 'Nhận đặt đến 14/12'}, {t: 6.8, text: 'Nhận đặt đến 15/12'}]);
  const src = h('small', 'ds-src', ''); tl.swap(src, [{t: -1, text: 'Ảnh stock · chưa ghi nguồn'}, {t: 4.6, text: 'Ảnh stock · đã ghi nguồn'}]);
  tl.on(src, 4.6, 'ok');
  const diff = tl.at(h('div', 'ds-df', [h('div', 'ds-dr bad', [h('small', 0, 'Trên hình'), h('b', 0, '')]), h('div', 'ds-dr', [h('small', 0, 'Bản gốc'), h('b', 0, 'Nhận đặt đến 15/12')])]), 5.4);
  tl.swap(diff.querySelector('.ds-dr.bad b'), [{t: -1, text: 'Nhận đặt đến 14/12'}, {t: 6.8, text: 'Nhận đặt đến 15/12'}]);
  tl.on(diff.querySelector('.ds-dr.bad'), 6.8, 'fix');
  const prev = h('div', 'ds-cd ds-pv', [h('div', 'ds-mh', [h('b', 'ds-ct', 'Hình đang kiểm'), h('small', 'ds-nt', '4:5')]), p, src, diff]);
  const ready = tl.at(h('div', 'ds-ready', [ai('ok'), h('span', 0, 'Bốn mục đều đạt, sẵn sàng giao')]), 7.2);
  const btn = button('Giao hình', {icon: 'ok', pressAt: 8.4}, tl); tl.at(btn, 7.6);
  const tos = toast('Đã giao: tệp mở được và phiếu kiểm tra', tl, 8.7);
  const list = h('div', 'ds-cd ds-ckl', [h('div', 'ds-mh', [h('b', 'ds-ct', 'Phiếu kiểm tra'), h('small', 'ds-nt', 'Tháng này')]), h('div', 'ds-crs', rows), ready, btn]);
  tl.go(rows[2], 4.4, {px: .6}); tl.go(rows[3], 5.6, {px: .6}); tl.go(diff, 6.6, {px: .5}); tl.go(btn, 8.1, {px: .5}); tl.go(btn, 8.4, {px: .5, click: true});
  return wrap([win('thietke.nhathom.example › kiem-tra', [hd('Kiểm tra trước khi giao', 'Ưu đãi bộ quà · 1 hình'), h('div', 'ds-g2 v', [list, prev]), tos], 'Kiểm tra trước khi giao'), callout(sc.callout, tl, sc.callAt ?? 6.2, {right: '24px', bottom: '24px'})]);
}

/* ---------- nine posts side by side: colour, rhythm, space ---------- */
export function dsGrid(sc, tl) {
  const photo = hue => h('div', 'ds-tl ph', [jar(hue), h('i', 0, 'Nhà Thơm')]);
  const ti = (t, k) => h('div', 'ds-tl ti ' + k, [h('b', 0, t)]);
  const tiles = [photo(30), ti('Bộ quà mùa cuối năm', 'm'), photo(340), ti('Mẹo đốt nến lần đầu', 'c'), photo(150), ti('Nhắn để chọn mùi', 'o'), photo(30), ti('Khách kể chuyện', 'm'), photo(340)];
  const ph = profile(tiles, tl, .5, .4);
  [0, 2, 4, 6, 8].forEach(i => tl.on(tiles[i], 4.6, 'rh'));
  [1, 3, 5, 7].forEach(i => tl.on(tiles[i], 5.8, 'rh'));
  const ck = [['Màu', 'Hai màu chính lặp lại ở mọi bài', 4.6], ['Nhịp', 'Ảnh sản phẩm xen bài chữ', 5.8], ['Khoảng trống', 'Đều giữa các bài', 7]].map(([t, s, at]) => tl.at(h('div', 'ds-ck', [h('i', 0, [ai('ok')]), h('div', 0, [h('b', 0, t), h('small', 0, s)])]), at));
  const sp = h('div', 'at ds-sp', [h('small', 'ds-cap', 'Chín bài gần nhất, cạnh nhau'), h('div', 'ds-fgs', ck), tl.at(tip([ai('info'), h('span', 0, 'Từng bài đẹp chưa đủ: cả Trang phải hài hòa.')]), 7.8)]);
  tl.go(tiles[1], 4.8, {px: .5, py: .5}); tl.go(tiles[4], 5.9, {px: .5, py: .5}); tl.go(ck[2], 7.2, {px: .5});
  return wrap([ph, sp, callout(sc.callout, tl, sc.callAt ?? 8.2, {right: '24px', bottom: '40px'})]);
}

/* ---------- the reading of the month: what was delivered, from the kit, on time, how many rounds ---------- */
export function dsReport(sc, tl) {
  const R = D.report;
  const k1 = kpis([{label: 'Phản hồi với hình', to: R.engage, sub: 'tương tác, bài có hình mới'}, {label: 'Thiết kế đã giao', to: R.delivered, sub: 'hình giao trong tháng'}, {label: 'Giao đúng hạn', to: R.onTime, sub: 'trước hạn duyệt'}], tl, .3, .25);
  const k2 = kpis([{label: 'Hình từ bộ mẫu', to: R.fromKit, sub: 'làm nhanh từ bộ mẫu'}, {label: 'Vòng sửa mỗi hình', value: R.rounds, sub: 'trung bình; thấp là brief rõ'}, {label: 'Hình nên giữ phong cách', to: R.keep, sub: 'mẫu nên dùng nhiều hơn'}], tl, 1.2, .25);
  const dn = donut({parts: [{label: 'Từ bộ mẫu', v: R.fromKit, color: C1}, {label: 'Làm riêng', v: R.delivered - R.fromKit, color: C2}], center: {t: String(R.delivered), s: 'hình'}, size: 112}, tl, 2.4);
  const leg = h('div', 'ds-lg', [['Từ bộ mẫu', R.fromKit, C1], ['Làm riêng', R.delivered - R.fromKit, C2]].map(([n, v, c], i) => tl.at(h('div', 'ds-lgr', [h('i', 0, null, {style: `background:${c}`}), h('b', 0, n), h('em', 0, String(v))]), 3 + i * .3)));
  const split = tl.at(h('div', 'ds-cd', [h('div', 'ds-mh', [h('b', 'ds-ct', 'Hình giao trong tháng'), h('small', 'ds-nt', 'Số mẫu')]), h('div', 'ds-dw', [h('div', 'ds-do', [dn]), leg])]), 2.2);
  const keep = tl.at(h('div', 'ds-cd', [h('div', 'ds-mh', [h('b', 'ds-ct', 'Ba hình nên giữ phong cách'), h('small', 'ds-nt', 'Dùng nhiều hơn')]), h('div', 'ds-kps', [poster(70, 88, {title: 'Giới thiệu', sub: '', hue: 30}), poster(70, 88, {title: 'Mẹo ngắn', sub: '', hue: 150, cls: 'tipk'}), poster(70, 88, {title: 'Khách kể', sub: '', hue: 340})].map((p, i) => tl.at(p, 4.4 + i * .35)))]), 4.2);
  const note = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Số mẫu của một tháng giả định. '), 'Hình đẹp chưa chắc có ích: so bài cùng nội dung, khác hình.'])]), 6.6);
  tl.go(k1.children[0], 1.2, {px: .5, py: .5}); tl.go(split, 3.4, {px: .5, py: .5}); tl.go(keep, 5, {px: .5, py: .5}); tl.go(note, 7, {px: .5});
  return wrap([win('thietke.nhathom.example › cuoi-thang', [hd('Cuối tháng đọc kết quả', 'Tháng 9/2026 · số mẫu'), k1, k2, h('div', 'ds-g2 r', [split, keep]), note], 'Cuối tháng'), callout(sc.callout, tl, sc.callAt ?? 7.6, {right: '30px', bottom: '20px'})]);
}

export const mocks = {dsMess, dsBrand, dsFrames, dsText, dsCarousel, dsKit, dsCheck, dsGrid, dsReport};
