// Film kit "kenh": the working side of Xây dựng kênh Social Media, re-created in code for the video of that name: the channels left half-done, choosing few channels, the
// one-page channel map, the one-line positioning, the Page profile (admin side + what the customer sees on the phone), the four content pillars, the first stock of 12
// posts, how the channels point to one another, the readiness list before the first post, the first 30 days and the first three numbers. All data is sample data
// ("Nhà Thơm" is a made-up brand): it comes from SM_SAMPLE.build of film-universe.js and every window carries a "dựng lại · dữ liệu mẫu" badge. These are illustrations of
// the work, not of the current Meta screens, which change often (the video says so). Nothing here promises a result: the numbers are sample numbers of one month.
import {h, callout} from '../film-kit.js';
import {chrome, handset, wrap, brand} from './core.js';
import {ai, pill, check, kpis, barChart} from './atoms.js';
import {SM_SAMPLE} from '../film-universe.js';

export const deps = ['atoms'];

const S = SM_SAMPLE, B = S.build, M = S.month, PG = S.page;
const win = (url, body, tab) => chrome(url, h('div', 'at kn-pg', body), 'kn-win', tab);
const hd = (title, sub, right) => h('div', 'kn-hd', [h('b', 0, title), sub ? h('span', 'kn-sub', sub) : null, h('span', 'kn-fl'), right || null]);
const tip = kids => h('div', 'kn-tip', kids);
const PH = ['#e8590c', '#0a7cff', '#16a34a', '#7c3aed']; // the four pillars
// a channel badge: the glyph of the platform when the kit has it, a lettered one otherwise (no real logo is copied)
const badge = name => brand(name) || h('i', 'pf-bd', name.startsWith('Insta') ? 'IG' : name[0], {style: name.startsWith('Insta') ? 'background:linear-gradient(45deg,#f9a03f,#e1306c,#8a3ab9);color:#fff' : 'background:#64748b;color:#fff'});
const nfv = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/* ---------- the situation: four channels, none of them looked after ---------- */
export function knOld(sc, tl) {
  const cards = B.old.map(([name, type, a, b], i) => tl.at(h('div', 'kn-cd kn-ol', [
    h('div', 'kn-oh', [badge(name), h('div', 'kn-ox', [h('b', 0, name), h('small', 0, type)])]),
    h('div', 'kn-ow', [ai('warn'), h('span', 0, a)]), h('div', 'kn-ow', [ai('warn'), h('span', 0, b)]), h('div', 'kn-ow', [ai('people'), h('span', 0, 'Người quản lý: chưa có')])]), .5 + i * .55));
  const sm = h('div', 'kn-sm', [tl.at(pill('4 kênh đã mở', 'muted'), 2.8), tl.at(pill('Chưa kênh nào có người quản lý', 'bad'), 3.3), tl.at(pill('Chưa kênh nào có hướng', 'warn'), 4)]);
  cards.forEach((c, i) => tl.on(c, 3 + i * .35, 'bad'));
  tl.go(cards[0], 1, {px: .5}); tl.go(cards[1], 1.8, {px: .5}); tl.go(cards[3], 3.4, {px: .5}); tl.go(cards[2], 4.4, {px: .5});
  return wrap([win('nhathom.example › kenh › hien-trang', [hd('Các kênh hiện có', 'Nhà Thơm (mẫu)'), h('div', 'kn-g4', cards), sm], 'Các kênh'), callout(sc.callout, tl, sc.callAt ?? 6.2, {right: '24px', bottom: '22px'})]);
}

/* ---------- choosing channels: few channels, done well; two chosen, two for later ---------- */
export function knPick(sc, tl) {
  const head = h('div', 'kn-pr hd', ['Kênh', 'Vì sao hợp', 'Người làm', 'Quyết định'].map(t => h('span', 0, t)));
  const rows = B.pick.map(([name, why, who, st], i) => {
    const main = i < 2, t = 2 + i;
    const wait = pill('Đang cân nhắc', 'muted'), done = tl.at(pill(st, main ? 'ok' : 'warn'), t + .3);
    tl.on(wait, t + .3, 'out');
    const r = h('div', 'kn-pr', [h('div', 'kn-pn', [badge(name), h('b', 0, name)]), h('span', 'kn-pw', why), h('span', 'kn-po', who), h('span', 'kn-c', [wait, done])]);
    if (main) tl.on(r, t, 'pk'); else tl.on(r, t, 'lat');
    return tl.at(r, .4 + i * .3);
  });
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Chọn ít kênh, làm kỹ. '), 'Hai kênh làm đều tay hơn bốn kênh bỏ dở; kênh còn lại để sau khi đã đều.'])]), 5.6);
  tl.go(rows[0], 2.2, {px: .5}); tl.go(rows[1], 3.2, {px: .5}); tl.go(rows[2], 4.2, {px: .5}); tl.go(t1, 5.8, {px: .5});
  return wrap([win('nhathom.example › kenh › chon-kenh', [hd('Chọn kênh', 'Theo nơi khách hỏi và số người làm được'), h('div', 'kn-cd kn-pt', [head, rows]), t1], 'Chọn kênh'), callout(sc.callout, tl, sc.callAt ?? 6.8, {right: '24px', bottom: '22px'})]);
}

/* ---------- positioning: from a vague line to one line a customer can repeat ---------- */
export function knPos(sc, tl) {
  const P = B.position;
  const col = (cls, title, list, t0) => h('div', 'kn-cd kn-ps ' + cls, [h('b', 'kn-ct', title), list.map((x, i) => tl.at(h('div', 'kn-pl', [ai(cls === 'v' ? 'x' : 'ok'), h('span', 0, x)]), t0 + i * .5))]);
  const l = tl.at(col('v', 'Trước: mơ hồ', P.vague, .6), .3), r = tl.at(col('c', 'Sau: rõ ràng', P.clear, 3.4), 3.2);
  const arrow = tl.at(h('i', 'kn-ar', [ai('right')]), 2.8);
  const line = h('span', 'kn-ln', '');
  tl.type(line, P.clear[0], 4.9, 1.3);
  const one = tl.at(h('div', 'kn-cd kn-one', [h('small', 0, 'Một câu để nhớ'), h('div', 'kn-tx', [line])]), 4.7);
  tl.go(l, 1.2, {px: .5}); tl.go(r, 3.8, {px: .5}); tl.go(line, 5.3, {px: .4, py: .5});
  return wrap([win('nhathom.example › kenh › dinh-vi', [hd('Định vị', 'Nói rõ bán gì, cho ai'), h('div', 'kn-g2 g-ps', [l, arrow, r]), one], 'Định vị'), callout(sc.callout, tl, sc.callAt ?? 6.6, {right: '24px', bottom: '22px'})]);
}

/* ---------- the one-page channel map: the answers the team keeps open every week ---------- */
export function knMap(sc, tl) {
  const rows = B.map.map(([k, a, b], i) => tl.at(h('div', 'kn-mr', [h('small', 'kn-mk', k), h('div', 'kn-mv', [h('b', 0, a), b ? h('span', 0, b) : null])]), .5 + i * .55));
  const done = tl.at(pill(B.map.length + ' mục đã điền', 'ok'), 4.8);
  const card = h('div', 'kn-cd kn-mp', [h('div', 'kn-mh', [h('b', 'kn-ct', 'Bản đồ kênh · 1 trang'), done]), rows]);
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Một trang, cả nhóm cùng nhìn. '), 'Khách, kênh, giọng điệu, nhịp đăng và người làm viết sẵn để không ai đoán.'])]), 5.6);
  tl.go(rows[0], 1, {px: .5}); tl.go(rows[3], 2.6, {px: .5}); tl.go(rows[7], 4.4, {px: .5}); tl.go(t1, 5.8, {px: .5});
  return wrap([win('nhathom.example › kenh › ban-do', [hd('Bản đồ kênh', 'Nhà Thơm (mẫu)'), card, t1], 'Bản đồ kênh'), callout(sc.callout, tl, sc.callAt ?? 6.8, {right: '24px', bottom: '22px'})]);
}

/* ---------- the Page profile, the admin side: six fields, five filled, the link to the website later ---------- */
export function knProfile(sc, tl) {
  const P = B.profile;
  const rows = P.fields.map(([k, v, ok], i) => {
    const bad = pill('Gắn sau', 'warn'), good = ok ? pill('Đã xong', 'ok') : null;
    const r = h('div', 'kn-fr' + (ok ? '' : ' no'), [h('small', 'kn-fk', k), h('b', 'kn-fv', v), ok ? good : bad]);
    return tl.at(r, .5 + i * .5);
  });
  const sm = tl.at(pill('Hồ sơ ' + P.fields.filter(f => f[2]).length + '/' + P.fields.length, 'info'), 3.5);
  tl.on(rows[5], 3.9, 'hot');
  const card = h('div', 'kn-cd kn-pf', [h('div', 'kn-mh', [h('b', 'kn-ct', 'Thông tin Trang'), sm]), rows]);
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Mỗi kênh một bộ ảnh, một câu giới thiệu. '), 'Liên kết website gắn sau khi trang đích sẵn sàng.'])]), 5.2);
  tl.go(rows[0], 1, {px: .5}); tl.go(rows[3], 2.2, {px: .5}); tl.go(rows[5], 4, {px: .5}); tl.go(t1, 5.4, {px: .5});
  return wrap([win('facebook.com › nhathom › quan-ly-trang › thong-tin', [hd('Thông tin Trang', 'Cài đặt · Nhà Thơm (mẫu)'), card, t1], 'Thông tin Trang'), callout(sc.callout, tl, sc.callAt ?? 6.4, {right: '24px', bottom: '22px'})]);
}

/* ---------- what the customer sees: the same profile on a phone, then a message to the Page ---------- */
export function knPhone(sc, tl) {
  const P = B.profile;
  const posts = [0, 1, 2, 3, 4, 5].map(i => tl.at(h('i', 'kn-gt', [ai(['list', 'eye', 'star', 'cart', 'box', 'tag'][i])], {style: `--h:${[28, 205, 330, 150, 265, 45][i]}`}), 2.8 + i * .15));
  const msg = tl.at(h('span', 'kn-msg', [ai('chat'), 'Nhắn tin']), 1.6);
  tl.on(msg, 5, 'press');
  const ph = handset(h('div', 'kn-ph', [
    h('div', 'kn-cv'), h('div', 'kn-pa', [h('i', 'kn-pav', 'N'), h('div', 'kn-pb', [h('b', 0, PG.name), h('small', 0, PG.cat)])]),
    h('div', 'kn-ps3', [[nfv(P.posts), 'bài viết'], [nfv(P.followers), 'người theo dõi'], [nfv(P.following), 'đang theo dõi']].map(([n, l], i) => tl.at(h('div', 'kn-s3', [h('b', 0, n), h('small', 0, l)]), 1 + i * .3))),
    tl.at(h('div', 'kn-bio', P.bio), 2.2), h('div', 'kn-bt', [msg, h('span', 'kn-bg', 'Theo dõi')]),
    h('div', 'kn-gr', posts),
    tl.at(h('div', 'kn-cta', [ai('chat'), h('span', 0, P.cta)]), 4)
  ]), 'left');
  const side = h('div', 'at kn-sp', [h('small', 'kn-cap', 'Khách nhìn thấy gì'), tl.at(h('div', 'kn-cd kn-lk', [
    h('div', 'kn-ky', [ai('ok'), h('span', 0, 'Tên và ảnh quen thuộc')]), h('div', 'kn-ky', [ai('ok'), h('span', 0, 'Giới thiệu nói rõ bán gì')]),
    h('div', 'kn-ky', [ai('ok'), h('span', 0, 'Nút nhắn tin ngay đầu Trang')])]), 2.4), tip([ai('info'), h('span', 0, 'Giao diện thật do Meta quyết định và có thể khác.')])]);
  tl.at(side.lastChild, 5.6);
  tl.go(msg, 1.8, {px: .5, py: .5}); tl.go(posts[1], 3.2, {px: .5, py: .5}); tl.go(msg, 4.8, {px: .5, py: .5}); tl.go(msg, 5, {px: .5, py: .5, click: true});
  return wrap([ph, side, callout(sc.callout, tl, sc.callAt ?? 6.8, {right: '24px', bottom: '40px'})]);
}

/* ---------- the four pillars: what each one is for ---------- */
export function knPillars(sc, tl) {
  const cards = B.pillars.map(([n, what, use], i) => tl.at(h('div', 'kn-cd kn-pi', [
    h('div', 'kn-pih', [h('i', 'kn-dot', null, {style: `background:${PH[i]}`}), h('b', 0, n)]), h('span', 'kn-pit', what), pill(use, ['ok', 'info', 'warn', 'muted'][i])], {style: `--k:${PH[i]}`}), .5 + i * .6));
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Mỗi bài thuộc một trụ cột. '), 'Có trụ cột, người xem biết Trang đăng gì và nhóm khỏi nghĩ từ đầu mỗi lần.'])]), 3.6);
  tl.go(cards[0], .9, {px: .5}); tl.go(cards[1], 1.5, {px: .5}); tl.go(cards[2], 2.1, {px: .5}); tl.go(cards[3], 2.7, {px: .5}); tl.go(t1, 3.9, {px: .5});
  return wrap([win('nhathom.example › kenh › tru-cot', [hd('Bốn trụ cột nội dung', 'Nhà Thơm (mẫu)'), h('div', 'kn-g4 g-pi', cards), t1], 'Trụ cột'), callout(sc.callout, tl, sc.callAt ?? 4.8, {right: '24px', bottom: '22px'})]);
}

/* ---------- the first stock: twelve posts, three of each pillar ---------- */
export function knStock(sc, tl) {
  const cols = B.pillars.map(([n], p) => {
    const items = B.stock.filter(s => s[0] === p).map((s, i) => tl.at(h('div', 'kn-sc', [h('i', 'kn-th', [ai(['box', 'info', 'people', 'tag'][p])]), h('span', 0, s[1])]), .8 + p * 1.2 + i * .3));
    return h('div', 'kn-cl', [h('div', 'kn-ch', [h('i', 'kn-dot', null, {style: `background:${PH[p]}`}), h('b', 0, n)]), items], {style: `--k:${PH[p]}`});
  });
  const n = h('b', 'kn-cnt', '0 / 12');
  tl.swap(n, [{t: -1, text: '0 / 12'}, {t: 1.7, text: '3 / 12'}, {t: 2.9, text: '6 / 12'}, {t: 4.1, text: '9 / 12'}, {t: 5.3, text: '12 / 12'}]);
  const bar = h('div', 'kn-sbar', [h('i')]);
  [1.7, 2.9, 4.1, 5.3].forEach((t, i) => tl.on(bar, t, 'p' + (i + 1)));
  const top = h('div', 'kn-mh', [h('b', 'kn-ct', 'Kho 12 bài đầu'), n]);
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Có sẵn bài trước khi đăng. '), 'Ba bài mỗi trụ cột; còn thiếu chỗ nào thấy ngay chỗ đó.'])]), 5.8);
  tl.go(cols[0], 1.2, {px: .5}); tl.go(cols[1], 2.4, {px: .5}); tl.go(cols[2], 3.6, {px: .5}); tl.go(cols[3], 4.8, {px: .5}); tl.go(t1, 6, {px: .5});
  return wrap([win('nhathom.example › kenh › kho-noi-dung', [hd('Kho nội dung đầu tiên', 'Nhà Thơm (mẫu)'), h('div', 'kn-cd kn-sk', [top, bar, h('div', 'kn-g4 g-sk', cols)]), t1], 'Kho nội dung'), callout(sc.callout, tl, sc.callAt ?? 6.8, {right: '24px', bottom: '22px'})]);
}

/* ---------- how the channels link: every channel points to the website and to one another ---------- */
export function knLinks(sc, tl) {
  const L = B.links;
  const hub = tl.at(h('div', 'kn-hub', [ai('link'), h('b', 0, L.hub)]), .4);
  const nodes = L.nodes.map(([n, subs], i) => {
    const el = tl.at(h('div', 'kn-nd', [h('div', 'kn-nh', [badge(n), h('b', 0, n)]), subs.map(s => h('small', 0, s))]), 1 + i * .8);
    const ln = tl.at(h('i', 'kn-lnk'), 1.5 + i * .8);
    return [el, ln];
  });
  const bio = tl.at(h('div', 'kn-cd kn-bk', [h('b', 'kn-ct', 'Giới thiệu của mỗi kênh'), ['Fanpage', 'Video ngắn', 'Zalo OA'].map(n => h('div', 'kn-ky', [ai('link'), h('span', 0, n + ' → ' + PG.site)]))]), 4);
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Kênh nối nhau, khách đi tiếp được. '), 'Mỗi kênh dẫn về website hoặc tin nhắn, không để khách đứng lại giữa đường.'])]), 5.4);
  tl.go(hub, .8, {px: .5}); tl.go(nodes[0][0], 1.4, {px: .5}); tl.go(nodes[1][0], 2.2, {px: .5}); tl.go(nodes[2][0], 3, {px: .5}); tl.go(bio, 4.4, {px: .5}); tl.go(t1, 5.6, {px: .5});
  return wrap([win('nhathom.example › kenh › lien-ket', [hd('Các kênh nối nhau', 'Một trang đích, nhiều lối vào'), h('div', 'kn-lk2', [nodes.flat(), hub]), bio, t1], 'Liên kết kênh'), callout(sc.callout, tl, sc.callAt ?? 6.8, {right: '24px', bottom: '22px'})]);
}

/* ---------- readiness: the list before the first post; one item still open ---------- */
export function knReady(sc, tl) {
  const R = B.ready, nOk = R.filter(r => r[1]).length;
  const items = R.map(([t, ok], i) => {
    const t0 = .5 + i * .6, el = ok ? check(t, false, tl, t0 + .3) : check(t, false);
    return tl.at(h('div', 'kn-rd' + (ok ? '' : ' no'), [el, ok ? null : pill('Còn lại', 'warn')]), t0 - .2);
  });
  const val = h('b', 'kn-big', '0/' + R.length);
  tl.swap(val, [{t: -1, text: '0/' + R.length}].concat(R.map((r, i) => ({t: .8 + i * .6, text: R.slice(0, i + 1).filter(x => x[1]).length + '/' + R.length}))));
  const card = h('div', 'kn-cd kn-rl', [h('div', 'kn-mh', [h('b', 'kn-ct', 'Sẵn sàng đăng bài đầu tiên'), val]), items]);
  const side = h('div', 'kn-col', [kpis([{label: 'Hồ sơ', value: '5/6'}, {label: 'Kho bài đầu', value: '12'}, {label: 'Lịch tuần đầu', value: '3 bài'}], tl, 4, .3)]);
  tl.on(items[4], 4.6, 'hot');
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Còn một mục thì nói rõ là còn. '), 'Đường dẫn website gắn xong thì mới bấm đăng bài đầu tiên.'])]), 5.6);
  tl.go(items[0], .9, {px: .4}); tl.go(items[3], 2.5, {px: .4}); tl.go(items[4], 3.2, {px: .4}); tl.go(side, 4.4, {px: .5}); tl.go(t1, 5.8, {px: .5});
  return wrap([win('nhathom.example › kenh › san-sang', [hd('Sẵn sàng đăng', 'Kiểm tra lần cuối'), h('div', 'kn-g2 g-rd', [card, side]), t1], 'Sẵn sàng đăng'), callout(sc.callout, tl, sc.callAt ?? 6.8, {right: '24px', bottom: '22px'})]);
}

/* ---------- the first 30 days: four jobs over four weeks ---------- */
export function kn30(sc, tl) {
  const D = B.days30, W = ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'];
  const head = h('div', 'kn-tr hd', [h('span'), W.map(w => h('span', 0, w))]);
  const rows = D.map(([name, a, b], i) => {
    const bars = W.map((_, w) => { const on = w + 1 >= a && w + 1 <= b, c = h('span', 'kn-tc'); if (on) { const bar = h('i', 'kn-bar' + (w + 1 === a ? ' f' : '') + (w + 1 === b ? ' l' : '')); tl.on(c, 1 + i * .7 + (w + 1 - a) * .3, 'on'); c.append(bar); } return c; });
    return tl.at(h('div', 'kn-tr', [h('b', 'kn-tn', name), bars]), .5 + i * .7);
  });
  const wk = tl.at(pill('Mỗi tuần một buổi xem lại', 'info'), 3.8);
  const card = h('div', 'kn-cd kn-t30', [h('div', 'kn-mh', [h('b', 'kn-ct', '30 ngày đầu'), wk]), head, rows]);
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Chỉ đủ để thấy xu hướng. '), 'Kết luận khi có từ tám đến mười hai tuần số liệu; mốc ngày chỉ để tham khảo.'])]), 5);
  tl.go(rows[0], 1.2, {px: .3}); tl.go(rows[1], 1.9, {px: .5}); tl.go(rows[2], 2.6, {px: .75}); tl.go(rows[3], 3.3, {px: .85}); tl.go(t1, 5.2, {px: .5});
  return wrap([win('nhathom.example › kenh › 30-ngay', [hd('Kế hoạch 30 ngày đầu', 'Thời gian tham khảo'), card, t1], '30 ngày'), callout(sc.callout, tl, sc.callAt ?? 6.4, {right: '24px', bottom: '22px'})]);
}

/* ---------- the first three numbers: sample numbers of one month, read with caution ---------- */
export function knNums(sc, tl) {
  const N = B.nums;
  const k = kpis([{label: 'Bài được xem nhiều', to: N.topPosts, fmt: x => Math.round(x) + ' bài'}, {label: 'Bình luận trong tháng', to: N.comments, fmt: x => Math.round(x) + ''}, {label: 'Bài có tin nhắn hỏi mua', to: N.askPosts, fmt: x => Math.round(x) + ' bài'}], tl, .5, .45);
  const bars = tl.at(h('div', 'kn-cd kn-wk', [h('b', 'kn-ct', 'Tương tác theo tuần'), barChart({bars: M.weeks.map((v, i) => ({label: 'Tuần ' + (i + 1), v, color: i === 3 ? 'var(--a)' : '#9ab9f5'})), dir: 'v', max: 200}, tl, 2.3, .25)]), 2);
  const top = ['Hộp quà mùa cuối năm', 'Đốt nến lần đầu', 'Chọn mùi hợp phòng'];
  const note = tl.at(h('div', 'kn-cd kn-nn', [h('b', 'kn-ct', 'Bài được xem nhiều'), top.map((t, i) => h('div', 'kn-tp', [h('i', 0, String(i + 1)), h('span', 0, t)])), h('small', 'kn-nt', 'Một tháng giả định để hình dung cách đọc, không phải kết quả thật.')]), 3.4);
  const t1 = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Đọc xu hướng, đừng đọc một con số. '), 'Bài nào được xem nhiều, bài nào khiến khách nhắn tin hỏi mua.'])]), 4.8);
  tl.go(k.children[0], 1, {px: .5}); tl.go(k.children[2], 2, {px: .5}); tl.go(bars, 3, {px: .6, py: .6}); tl.go(note, 4, {px: .5}); tl.go(t1, 5, {px: .5});
  return wrap([win('nhathom.example › bao-cao › thang-9', [hd('Ba con số đầu tiên', 'Tháng 9/2026', tl.at(pill('Số mẫu', 'warn'), .3)), k, h('div', 'kn-g2 g-nm', [bars, note]), t1], 'Ba con số'), callout(sc.callout, tl, sc.callAt ?? 6.4, {right: '24px', bottom: '22px'})]);
}

export const mocks = {knOld, knPick, knPos, knMap, knProfile, knPhone, knPillars, knStock, knLinks, knReady, kn30, knNums};
