// Film kit "fbcontent": the working side of Facebook Content, re-created in code for the video of that name: a feed of posts that all look alike,
// the four pillars, a new post written with its checks and an approver, the first line of a post, the kinds of post, the week as a board of cards,
// an offer post with its conditions and the monthly reading of the numbers. All data is sample data ("Nhà Thơm" is a made-up brand): pillars,
// posts and figures come from SM_SAMPLE of film-universe.js and every window carries a "dữ liệu mẫu" badge. Meta changes its screens often, so
// these are illustrations of the work, not of Meta Business Suite.
import {h, callout, jar} from '../film-kit.js';
import {chrome, wrap} from './core.js';
import {ai, pill, kpis, barChart, button, toast} from './atoms.js';
import {SM_SAMPLE, customer, PERIOD, fmt} from '../film-universe.js';

export const deps = ['atoms'];

const S = SM_SAMPLE, M = S.month;
const win = (url, body, tab) => chrome(url, h('div', 'at fx-pg', body), 'fx-win', tab);
const hd = (title, sub, right) => h('div', 'fx-hd', [h('b', 0, title), sub ? h('span', 'fx-sub', sub) : null, h('span', 'fx-fl'), right || null]);
// reveal a text a few words at a time, the way a person types a post
const words = (text, t, per = .14, n = 2) => { const w = text.split(' '), out = []; for (let i = n; i < w.length + n; i += n) out.push({t: +(t + (i / n - 1) * per).toFixed(2), text: w.slice(0, Math.min(i, w.length)).join(' ')}); return out; };
const PH = {'Sản phẩm': 212, 'Hướng dẫn': 150, 'Người thật': 34, 'Ưu đãi': 340};
const pl = name => h('span', 'fx-pl', name, {style: `--h:${PH[name]}`});
const post = ({text, hue, when = 'Vừa xong', acts = true, cls = '', stat}) => h('div', 'fx-post ' + cls, [
  h('div', 'fx-ph', [h('i', 'fx-pa', 'N'), h('div', 'fx-pn', [h('b', 0, S.page.name), h('small', 0, when + ' · Công khai')])]),
  h('div', 'fx-tx', text),
  hue != null ? h('div', 'fx-img', [jar(hue)]) : null,
  stat ? h('div', 'fx-st', stat) : null,
  acts ? h('div', 'fx-act', ['Thích', 'Bình luận', 'Chia sẻ'].map(t => h('span', 0, t))) : null
]);
const ck = (label, cls = '') => h('div', 'fx-ck ' + cls, [h('i', 'fx-cb', [ai('ok')]), h('span', 0, label)]);

/* ---------- the situation: three posts that look alike, and nobody answers ---------- */
const ALIKE = [
  ['Nến thơm mới về, mời cả nhà ghé xem.', 24, '3 lượt thích · 0 bình luận'],
  ['Nến gỗ đàn hương đã có hàng. Liên hệ để biết thêm.', 58, '2 lượt thích · 0 bình luận'],
  ['Hộp quà nến thơm, mua ngay hôm nay.', 92, '1 lượt thích · 0 bình luận']
];
export function fcWall(sc, tl) {
  const tags = [['Chỉ nói về sản phẩm', 'warn'], ['Không có lời mời', 'warn'], ['Ít phản hồi', 'bad']];
  const cards = ALIKE.map(([text, hue, st], i) => {
    const c = h('div', 'fx-cd', [post({text, hue, when: ['3 ngày', '5 ngày', '1 tuần'][i] + ' trước', stat: st}), h('div', 'fx-flag', [pill(tags[i][0], tags[i][1])])]);
    tl.on(c, 3 + i * 1.3, 'bad');
    return tl.at(c, .5 + i * .7);
  });
  const note = tl.at(h('div', 'fx-tip', [ai('info'), h('span', 0, [h('b', 0, 'Giọng giống nhau, bài nào cũng chỉ giới thiệu hàng. '), 'Khách lướt qua vì không thấy việc gì để làm tiếp.'])]), 6.3);
  tl.go(cards[0], 2.4, {px: .5, py: .55}); tl.go(cards[1], 3.7, {px: .5, py: .55}); tl.go(cards[2], 5, {px: .5, py: .55}); tl.go(note, 6.8, {px: .5});
  return wrap([win('facebook.com/nhathom.example', [hd('Bảng tin của Trang', '3 bài gần nhất'), h('div', 'fx-g3', cards), note], 'Nhà Thơm | Facebook'), callout(sc.callout, tl, sc.callAt ?? 7, {right: '30px', bottom: '34px'})]);
}

/* ---------- the four pillars ---------- */
const PILLARS = [
  ['Sản phẩm', 'Bán hàng', 'Mùi, chất liệu, cách dùng, bộ quà.', 'box'],
  ['Hướng dẫn', 'Hữu ích', 'Chọn nến, đốt an toàn, cất giữ.', 'info'],
  ['Người thật', 'Tin cậy', 'Hậu trường xưởng, khách dùng thật.', 'people'],
  ['Ưu đãi', 'Hành động', 'Dịp lễ, hạn ưu đãi, mở bán.', 'tag']
];
const MIX = [['Hướng dẫn', 40], ['Sản phẩm', 30], ['Người thật', 20], ['Ưu đãi', 10]];
export function fcPillars(sc, tl) {
  const cards = PILLARS.map(([name, role, sub, ic], i) => {
    const c = h('div', 'fx-pc', [h('i', 'fx-pi', [ai(ic)], {style: `--h:${PH[name]}`}), h('b', 0, name), h('span', 'fx-role', role), h('small', 0, sub)], {style: `--h:${PH[name]}`});
    if (name === 'Hướng dẫn') tl.on(c, 4.3, 'sel');
    return tl.at(c, .5 + i * .45);
  });
  const bar = h('div', 'fx-mix', MIX.map(([n, v], i) => tl.at(h('i', 'fx-seg', [h('b', 0, v + '%'), h('span', 0, n)], {style: `--h:${PH[n]};--w:${v}`}), 2.4 + i * .3)));
  const mix = h('div', 'fx-cd', [h('div', 'fx-mh', [h('b', 'fx-ct', 'Tỷ lệ mẫu để bắt đầu'), h('small', 'fx-nt', 'Chỉnh theo mục tiêu và số liệu')]), bar]);
  tl.at(mix, 2.2);
  const ideas = tl.at(h('div', 'fx-cd', [h('div', 'fx-mh l', [h('b', 'fx-ct', 'Ý tưởng cho trụ cột'), pl('Hướng dẫn')]),
    h('div', 'fx-ideas', [S.posts[0].title, 'Cách cắt bấc nến', S.tt.questions[3][0]].map(t => h('span', 0, [ai('right'), t])))]), 5);
  const trial = tl.at(h('div', 'fx-trial', [ai('calendar'), h('span', 0, [h('b', 0, 'Trang mới: '), 'chọn bốn trụ cột, đăng thử ba tuần đầu rồi xem bài nào được hỏi nhiều.'])]), 6.8);
  tl.go(cards[1], 4, {px: .5, py: .5}); tl.go(bar, 2.8, {px: .3}); tl.go(ideas, 5.4, {px: .5, py: .5});
  return wrap([win('quantri.nhathom.example › noi-dung › tru-cot', [hd('Bốn trụ cột nội dung', 'Tháng này'), h('div', 'fx-g4', cards), mix, ideas, trial], 'Trụ cột nội dung'), callout(sc.callout, tl, sc.callAt ?? 7.8, {right: '30px', bottom: '84px'})]);
}

/* ---------- a new post: brief, text, three checks, an approver, a time ---------- */
const BODY = 'Lần đầu thắp nến, hãy để cháy đủ một giờ để mặt nến chảy đều. Bạn đã thử chưa? Nhắn tin để bên mình gợi ý mùi hợp phòng của bạn.';
export function fcCompose(sc, tl) {
  const row = (k, v, extra) => h('div', 'fx-fr', [h('span', 'fx-k', k), extra || h('div', 'fx-in', [h('span', 'fx-v', v), ai('down', 'fx-dn')])]);
  const area = h('span', 'fx-v', ''); area.dataset.ph = 'Viết nội dung bài…'; tl.swap(area, [{t: -1, text: ''}, ...words(BODY, 1.4, .18)]);
  const prevTx = h('span', 0, ''); tl.swap(prevTx, [{t: -1, text: ''}, ...words(BODY, 1.4, .18)]);
  const who = h('div', 'fx-in', [h('span', 'fx-v', 'Chị Hạnh · hạn 17:00'), h('em', 'fx-done', 'Đã duyệt')]); tl.on(who, 6.4, 'ok');
  const c3 = ck('Chưa có người duyệt xác nhận', 'warn'); const c3t = c3.querySelector('span'); tl.swap(c3t, [{t: -1, text: 'Chưa có người duyệt xác nhận'}, {t: 6.5, text: 'Chị Hạnh đã duyệt xác nhận'}]);
  const c1 = ck('Ảnh đúng khung, nét'), c2 = ck('Có lời mời rõ');
  tl.on(c1, 3.9, 'ok'); tl.on(c2, 5, 'ok'); tl.at(c3, 5.8); tl.on(c3, 6.5, 'ok');
  const btn = button('Lên lịch · Thứ 5 · 19:00', {pressAt: 8.1}, tl);
  const form = h('div', 'fx-cd fx-fm', [h('b', 'fx-ct', 'Soạn bài mới'),
    row('Định dạng', 'Một ảnh · 1:1'), row('Mục tiêu', 'Nhận tin nhắn hỏi chọn mùi'), row('Người duyệt', '', who),
    h('div', 'fx-fr top', [h('span', 'fx-k', 'Nội dung'), h('div', 'fx-in area', [area])]),
    h('div', 'fx-cks', [c1, c2, c3]), btn]);
  const prev = h('div', 'fx-cd fx-pv', [h('small', 'fx-nt', 'Khách sẽ thấy'), post({text: [prevTx], hue: 24, when: 'Thứ 5 · 19:00'})]);
  tl.at(form, .4); tl.at(prev, .8);
  tl.go(area.parentNode, 1.2, {px: .5, py: .4}); tl.go(c3, 5.6, {px: .4}); tl.go(who, 6.1, {px: .55}); tl.go(btn, 7.7, {px: .5}); tl.go(btn, 8, {px: .5, click: true});
  const tos = toast('Đã hẹn đăng Thứ 5 · 19:00', tl, 8.4);
  return wrap([win('quantri.nhathom.example › facebook › soan-bai', [hd('Soạn bài', 'Bản nháp · Facebook'), h('div', 'fx-g2', [form, prev]), tos], 'Soạn bài'), callout(sc.callout, tl, sc.callAt ?? 5.4, {right: '30px', bottom: '36px'})]);
}

/* ---------- the first line: before and after, and three ways to open ---------- */
const OPENERS = [
  ['Câu hỏi', 'Bạn đốt nến lúc nào trong ngày?', 'Mời khách trả lời ngay dưới bài'],
  ['Điều khách cần', 'Nến cháy được bao lâu? Câu trả lời ngắn…', 'Nói thẳng điều khách đang tìm'],
  ['Hậu quả', 'Đốt nến sai cách làm nến lõm giữa', 'Cho thấy vì sao nên đọc tiếp']
];
export function fcOpening(sc, tl) {
  const l1 = h('b', 'fx-l1', ''); tl.swap(l1, [{t: -1, text: 'Xin chào cả nhà! Hôm nay Nhà Thơm xin giới thiệu mẫu nến mới.'}, {t: 3.4, text: 'Nến cháy được bao lâu? Câu trả lời ngắn…'}]);
  tl.on(l1, .9, 'bad'); tl.on(l1, 3.4, 'good');
  const left = tl.at(h('div', 'fx-cd fx-op', [h('small', 'fx-nt', 'Dòng đầu của bài'), post({text: [l1, ' Mẹo đốt lần đầu nằm ngay dưới. Nhắn tin để bên mình gợi ý mùi hợp phòng của bạn.'], hue: 58, when: 'Thứ 5 · 19:00', acts: false})]), .3);
  const bad = tl.at(h('div', 'fx-ba bad', [h('b', 0, 'Trước'), ['Mở đầu bằng lời chào chung chung', 'Thông tin quan trọng nằm cuối bài', 'Không có lời mời hành động'].map(t => h('span', 0, [ai('x'), t]))]), 1.4);
  const good = tl.at(h('div', 'fx-ba good', [h('b', 0, 'Sau'), ['Dòng đầu nói điều khách quan tâm', 'Thông tin chính trong ba dòng đầu', 'Kết bằng một việc cụ thể để làm'].map(t => h('span', 0, [ai('ok'), t]))]), 3.6);
  const row = h('div', 'fx-g3', OPENERS.map(([k, ex, why], i) => { const c = h('div', 'fx-opn', [h('span', 'fx-ok', k), h('b', 0, '“' + ex + '”'), h('small', 0, why)]); if (i === 0) tl.on(c, 7.1, 'sel'); return tl.at(c, 5.4 + i * .6); }));
  tl.go(l1, 1.1, {px: .4}); tl.go(l1, 3.5, {px: .4}); tl.go(good, 4.4, {px: .5, py: .5}); tl.go(row.children[0], 6.9, {px: .5, py: .5});
  return wrap([win('quantri.nhathom.example › facebook › cach-viet-bai', [hd('Cách viết một bài', 'Ba dòng đầu quyết định có đọc tiếp'), h('div', 'fx-g2 o', [left, h('div', 'fx-col', [bad, good])]), h('small', 'fx-nt', 'Ba kiểu mở bài mẫu'), row], 'Cách viết bài'), callout(sc.callout, tl, sc.callAt ?? 7.6, {right: '30px', bottom: '28px'})]);
}

/* ---------- kinds of post: one photo, an album of steps, a text post that asks ---------- */
const KINDS = [['Một ảnh', 'Giới thiệu một mùi', 'box'], ['Album', 'Hướng dẫn nhiều bước', 'list'], ['Bài chữ', 'Hỏi đáp, kể chuyện', 'chat'], ['Video ngắn', 'Mở bằng hình hoặc câu hỏi', 'eye'], ['Theo dịp', 'Ưu đãi có ngày, điều kiện', 'calendar']];
const SLIDES = [['Tiêu đề', '4 bước đốt nến lần đầu', 24], ['Cắt bấc', 'Cắt bấc còn ngắn trước khi đốt', 58], ['Thắp lửa', 'Để cháy đều, mặt nến chảy đồng đều', 92], ['Mời nhắn tin', 'Nhắn để bên mình gợi ý mùi', 340]];
export function fcFormats(sc, tl) {
  const tiles = KINDS.map(([n, s, ic], i) => { const c = h('div', 'fx-kd' + (i === 0 ? ' sel' : ''), [h('i', 'fx-ki', [ai(ic)]), h('b', 0, n), h('small', 0, s)]); return tl.at(c, .4 + i * .3); });
  tl.on(tiles[0], 2.2, 'off'); tl.on(tiles[1], 2.2, 'sel'); tl.on(tiles[1], 6, 'off'); tl.on(tiles[2], 6, 'sel');
  const album = h('div', 'fx-pn2', [h('div', 'fx-ah', [h('b', 0, 'Album: 4 bước đốt nến lần đầu'), pill('4 trang', 'info')]),
    h('div', 'fx-sl', SLIDES.map(([t, s, hue], i) => tl.at(h('div', 'fx-s', [h('i', 'fx-sn', String(i + 1)), jar(hue), h('b', 0, t), h('small', 0, s)]), 2.8 + i * .6))),
    tl.at(h('small', 'fx-nt', 'Ảnh đồng nhất, mỗi ảnh có chú thích riêng'), 5.2)]);
  tl.on(album, 6, 'off');
  const cm = [[customer('c01').name, 'Buổi tối, lúc đọc sách ạ.'], [customer('c04').name, 'Mình hay đốt lúc làm việc.']];
  const text = h('div', 'fx-pn2 q', [h('div', 'fx-ah', [h('b', 0, 'Bài chữ hỏi đáp'), pill('Không cần ảnh', 'muted')]),
    h('div', 'fx-qb', [h('b', 0, S.posts[3].title), h('span', 0, 'Buổi tối, lúc làm việc hay trước khi ngủ? Kể cho Nhà Thơm nghe nhé.')]),
    h('div', 'fx-cm', cm.map(([n, t], i) => tl.at(h('div', 'fx-c', [h('i', 'fx-av', n.split(' ').pop()[0], {style: `--h:${i ? 215 : 28}`}), h('div', 0, [h('b', 0, n), h('span', 0, t)])]), 7.2 + i * .6)))]);
  tl.at(text, 6.2);
  tl.go(tiles[1], 1.8, {px: .5, py: .5}); tl.go(tiles[1], 2.1, {click: true}); tl.go(tiles[2], 5.6, {px: .5, py: .5}); tl.go(tiles[2], 5.9, {click: true});
  return wrap([win('quantri.nhathom.example › facebook › dang-bai', [hd('Chọn dạng bài', 'Theo việc bài cần làm'), h('div', 'fx-g5', tiles), h('div', 'fx-stk', [album, text])], 'Dạng bài'), callout(sc.callout, tl, sc.callAt ?? 7.8, {right: '30px', bottom: '34px'})]);
}

/* ---------- the week as a board: idea → writing → review → scheduled ---------- */
const COLS = [['idea', 'Ý tưởng'], ['writing', 'Đang viết'], ['review', 'Chờ duyệt'], ['planned', 'Đã lên lịch']];
export function fcWeek(sc, tl) {
  const card = p => h('div', 'fx-kc', [h('b', 0, p.title), h('div', 'fx-kr', [pl(p.pillar), h('i', 'fx-ow', p.owner === 'h' ? 'H' : 'L', {style: `--h:${p.owner === 'h' ? 168 : 215}`})]), p.when ? h('small', 0, p.when) : null]);
  // one more idea comes from the questions customers ask, so the first column is not empty after a card is moved
  const ALL = [...S.posts, {title: S.tt.questions[3][0], pillar: 'Hướng dẫn', owner: 'l', status: 'idea'}];
  const by = st => ALL.filter(p => p.status === st);
  let t = .6;
  const cols = COLS.map(([st, name]) => {
    const list = by(st).map((p, i) => { const c = card(p); tl.at(c, t); t += .4; return c; });
    return h('div', 'fx-kb', [h('div', 'fx-kh', [h('b', 0, name), h('span', 'fx-n', String(by(st).length))]), list]);
  });
  // the first idea is moved into "Đang viết": the card in the first column disappears, the same card shows up in the second
  const first = cols[0].children[1]; tl.on(first, 4.5, 'gone');
  tl.swap(cols[0].querySelector('.fx-n'), [{t: -1, text: '2'}, {t: 4.5, text: '1'}]); tl.swap(cols[1].querySelector('.fx-n'), [{t: -1, text: '1'}, {t: 4.5, text: '2'}]);
  const moved = card(S.posts[0]); moved.classList.add('fx-mv'); cols[1].appendChild(tl.at(moved, 4.5));
  const mix = {}; ALL.forEach(p => { mix[p.pillar] = (mix[p.pillar] || 0) + 1; });
  const strip = tl.at(h('div', 'fx-bal', [h('b', 0, 'Cân bằng tuần này'), Object.entries(mix).map(([n, v]) => h('span', 'fx-bi', [pl(n), h('small', 0, v + ' bài')])), h('small', 'fx-fl', 'Mỗi bài có mục tiêu và người duyệt')]), 6.2);
  tl.go(first, 3.8, {px: .5, py: .5}); tl.go(moved, 5, {px: .5, py: .5}); tl.go(strip, 6.7, {px: .5});
  return wrap([win('quantri.nhathom.example › ke-hoach › tuan-nay', [hd('Bài trong tuần', ALL.length + ' bài'), h('div', 'fx-bd', cols), strip], 'Bài trong tuần'), callout(sc.callout, tl, sc.callAt ?? 6.6, {right: '30px', bottom: '92px'})]);
}

/* ---------- a post for an occasion: three posts for one offer, and the conditions written down ---------- */
const WARM = [['Làm nóng', '15/09', 'Giới thiệu bộ quà, chưa nói ưu đãi'], ['Mở bán', '18/09', 'Ưu đãi, điều kiện, nơi nhận'], ['Nhắc hạn', '22/09', 'Còn hai ngày, hết ngày 24/09']];
export function fcOccasion(sc, tl) {
  const steps = h('div', 'fx-g3', WARM.map(([n, d, s], i) => { const c = h('div', 'fx-sp', [h('i', 'fx-sn', String(i + 1)), h('b', 0, n), h('span', 'fx-dt', d), h('small', 0, s)]); tl.on(c, 1.2 + i * 1.1, 'cur'); if (i < 2) tl.on(c, 2.3 + i * 1.1, 'done'); return tl.at(c, .4 + i * .3); }));
  const fld = (k, v, at, miss) => { const r = h('div', 'fx-fd' + (miss ? ' miss' : ''), [h('span', 'fx-k', k), h('span', 'fx-v', miss ? 'Chưa ghi' : v)]); if (miss) { tl.swap(r.lastChild, [{t: -1, text: 'Chưa ghi'}, {t: 6, text: v}]); tl.on(r, 6, 'fix'); } return tl.at(r, at); };
  const offer = h('div', 'fx-cd', [h('div', 'fx-mh', [h('b', 'fx-ct', 'Bài mở bán · ' + S.posts[1].title), pill('Ưu đãi', 'warn')]),
    fld('Ưu đãi', 'Tặng thiệp viết tay cho mỗi hộp quà', 3.4), fld('Điều kiện', 'Đặt từ 2 hộp quà trở lên', 4, true), fld('Hạn', 'Hết ngày 24/09', 4.6), fld('Nơi nhận', 'Cửa hàng hoặc giao tận nơi', 5.1)]);
  const noteTx = h('span', 0, ''); tl.swap(noteTx, [{t: -1, text: 'Nêu ưu đãi mà không ghi điều kiện dễ làm khách hiểu nhầm.'}, {t: 6.2, text: 'Đã ghi điều kiện, ngày kết thúc và nơi nhận.'}]);
  const note = tl.at(h('div', 'fx-tip warn', [ai('warn', 'w'), ai('ok', 'o'), noteTx]), 5.4); tl.on(note, 6.2, 'ok');
  const list = h('div', 'fx-cd', [h('b', 'fx-ct', 'Bài đặc biệt'), [['Sự kiện mở bán', 'Mô tả, ngày giờ, nơi nhận', 'Sẵn sàng', 'ok'], ['Ưu đãi có hạn', 'Điều kiện, ngày kết thúc rõ ràng', 'Đang làm', 'warn'], ['Album sản phẩm mới', 'Ảnh đồng nhất, chú thích từng ảnh', 'Chưa làm', 'muted']].map(([n, s, st, tn], i) => tl.at(h('div', 'fx-sr' + (i === 1 ? ' sel' : ''), [h('div', 'fx-sx', [h('b', 0, n), h('small', 0, s)]), pill(st, tn)]), 2.6 + i * .4))]);
  tl.go(steps.children[1], 2.4, {px: .5, py: .5}); tl.go(offer.children[2], 4.1, {px: .5}); tl.go(offer.children[2], 5.7, {px: .5}); tl.go(note, 6.6, {px: .5});
  return wrap([win('quantri.nhathom.example › facebook › bai-dac-biet', [hd('Bài theo dịp', 'Bộ quà Trung thu'), steps, h('div', 'fx-g2 w', [offer, h('div', 'fx-col', [list, note])])], 'Bài theo dịp'), callout(sc.callout, tl, sc.callAt ?? 6.8, {right: '30px', bottom: '34px'})]);
}

/* ---------- reading the numbers: viewers → engagement → messages, and which posts brought messages ---------- */
const TOP = [['Mẹo đốt nến lần đầu', 11], ['Bạn đốt nến lúc nào?', 9], ['Hậu trường xưởng', 7], ['Bộ quà Trung thu', 6]];
export function fcReport(sc, tl) {
  const k = kpis([
    {label: 'Người xem bài', to: M.reach, fmt: n => fmt.num(n), sub: '3 bài được xem nhiều nhất'},
    {label: 'Tương tác', to: M.engage, fmt: fmt.num, sub: '86 bình luận có nội dung'},
    {label: 'Tin nhắn hỏi mua', to: M.ask, fmt: String, sub: '4 bài tạo nhiều tin nhắn'}
  ], tl, .5, .3);
  const rest = M.ask - TOP.reduce((s, [, v]) => s + v, 0);
  const bars = h('div', 'fx-cd', [h('b', 'fx-ct', 'Tin nhắn hỏi mua theo bài'),
    barChart({bars: [...TOP, ['Bài khác', rest]].map(([l, v], i) => ({label: l, v, color: i < 4 ? 'var(--a)' : '#c4d2ee'})), max: 12, vfmt: v => v + ' tin'}, tl, 2, .3)]);
  tl.at(bars, 1.8);
  const diag = tl.at(h('div', 'fx-cd', [h('b', 'fx-ct', 'Khi con số bất thường'),
    h('div', 'fx-dg', [h('i', 'fx-di', [ai('eye')]), h('span', 0, [h('b', 0, 'Xem nhiều, ít tương tác: '), 'sửa dòng đầu và hình.'])]),
    h('div', 'fx-dg', [h('i', 'fx-di', [ai('chat')]), h('span', 0, [h('b', 0, 'Tương tác nhiều, ít nhắn tin: '), 'làm rõ lời mời và nút hành động.'])])]), 4.2);
  const src = tl.at(h('div', 'fx-tip warn', [ai('warn'), h('span', 0, [h('b', 0, 'Cần ghi nguồn khách: '), 'nhân viên ghi lại khách biết đến từ bài nào thì mới biết bài nào mang tin nhắn.'])]), 6.4);
  tl.go(k, 1.4, {px: .5, py: .5}); tl.go(bars, 3.2, {px: .6, py: .5}); tl.go(diag, 4.8, {px: .5, py: .5}); tl.go(src, 6.8, {px: .5});
  return wrap([win('quantri.nhathom.example › bao-cao › facebook', [hd('Đọc số của nội dung Facebook', PERIOD.label), k, h('div', 'fx-g2 b', [bars, diag]), src], 'Số liệu nội dung'), callout(sc.callout, tl, sc.callAt ?? 7.6, {right: '30px', bottom: '84px'})]);
}

export const mocks = {fcWall, fcPillars, fcCompose, fcOpening, fcFormats, fcWeek, fcOccasion, fcReport};
