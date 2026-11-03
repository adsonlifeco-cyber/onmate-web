// Film kit "offpg": the screens of the off-page SEO video: an inbox full of offers to buy links with one real letter among them, the alert that tells who mentions the shop, a sheet of places that could mention it,
// the guide worth linking to, the letter to an editor, the board of nine places, the editor's answer, the published article, a forum answer that says who writes, the rel values in the code, a sheet that
// judges the sites that link, and the visits that came from the mentions. Sample data from SEO_SAMPLE.of of film-universe.js ("Nhà Thơm" is a made-up shop; the figures are illustrations); nothing here
// buys or sells a link and nothing promises a ranking. Prefix of-.
import {h, callout, nf} from '../film-kit.js';
import {chrome, wrap} from './core.js';
import {ai} from './atoms.js';
import {gwalk, gchip, gword} from './gdocs.js';
import {SEO_SAMPLE} from '../film-universe.js';

export const deps = ['gdocs', 'atoms'];

const S = SEO_SAMPLE, O = S.of, CALL = {right: '24px', bottom: '22px'};
const win = (url, body, tab, cls) => chrome(url, h('div', 'at of-pg ' + (cls || ''), body), 'of-win', tab);
const head = (title, cap, ...more) => h('div', 'of-hd', [h('b', 0, title), h('span', 'of-hc', cap), h('span', 'of-sf'), more]);
const note = (tl, text, at) => tl.at(h('div', 'of-nt', [ai('info'), h('span', 0, text)]), at);
const toast = (tl, text, at, more) => tl.at(h('div', 'of-ts', [ai('ok'), h('span', 0, text), more ? h('u', 0, more) : null]), at);
const when = t => ({'Hôm qua': '15 thg 10', 'Thứ ba': '13 thg 10'})[t] || t;

/* ---------- Gmail: the top bar, the left rail and the main panel; extra = a floating window (the new letter) ---------- */
const NAV = [['Hộp thư đến', '4', 'mail'], ['Có gắn dấu sao', '', 'star'], ['Đã gửi', '', 'right'], ['Thư nháp', '', 'edit']];
const gm = (main, extra) => [
  h('div', 'of-gt', [h('i', 'of-gi', [ai('list')]), h('span', 'of-gl', [h('i', 'of-gm', 'M'), 'Gmail']), h('div', 'of-gs', [ai('search'), 'Tìm kiếm thư', h('span', 'of-sf'), ai('filter')]), h('span', 'of-sf'), h('i', 'of-av', 'N')]),
  h('div', 'of-gb', [h('div', 'of-gn', [h('span', 'of-cp', [ai('edit'), 'Soạn thư']), NAV.map(([t, n, ic], i) => h('div', 'of-ni' + (i ? '' : ' on'), [ai(ic), h('span', 0, t), n ? h('b', 0, n) : null]))]), h('div', 'of-gp', main)]),
  extra];
const mrow = ([from, subj, snip, time], lab, un) => h('div', 'of-gr' + (un ? ' un' : ''), [h('i', 'of-ck'), ai('star'), h('b', 'of-fr', from), h('div', 'of-sb', [lab, h('b', 0, subj), h('span', 0, ' – ' + snip)]), h('span', 'of-tm', when(time))]);
const MORE = [
  ['Google Search Console', 'Báo cáo hiệu suất tháng 9 cho nhathom.example', 'Số lượt nhấp và hiển thị của website…', '1 thg 10'],
  ['Nhà vận chuyển (mẫu)', 'Đối soát cước tháng 9', 'Gửi anh chị bảng đối soát tháng vừa rồi…', '30 thg 9'],
  ['Xưởng sáp (mẫu)', 'Báo giá sáp đậu nành đợt mới', 'Gửi cửa hàng bảng giá và lịch giao hàng…', '29 thg 9']];
const gq = () => h('div', 'of-gq', [h('i', 'of-ck'), ai('sync'), ai('gear'), h('span', 'of-sf'), h('span', 0, '1–8 trong số 8')]);

/* ---------- the situation: an inbox full of offers to buy links, and one real letter ---------- */
export function ofInbox(sc, tl) {
  const TT = {'Mời mua link': 'bad', 'Mời trao đổi link': 'bad', 'Thư thật': 'ok', 'Khách': 'info'}, LT = [2.9, 6.2, 4, 6.4, 5.1];
  const labs = O.inbox.map((r, i) => tl.at(h('span', 'of-lb ' + TT[r[4]], r[4]), LT[i]));
  const rows = O.inbox.map((r, i) => tl.at(mrow(r, labs[i], i !== 3), .4 + i * .25));
  const rest = MORE.map((r, i) => tl.at(mrow(r, null, false), 1.7 + i * .2));
  [[0, 2.4, 3.4], [2, 3.5, 4.6], [4, 4.7, 5.8], [1, 5.9, 7.2]].forEach(([i, t, t2]) => { tl.go(rows[i], t, {px: .45}); tl.mark(rows[i], t + .1); tl.on(rows[i], t2, 'off'); });
  return wrap([win('mail.google.com › mail › u › 0 › inbox', gm([gq(), rows, rest]), 'Hộp thư đến (4) - Gmail'), callout(sc.callout, tl, sc.callAt ?? 6, CALL)]);
}

/* ---------- Google Alerts: the name typed, the options, and a preview of what was found ---------- */
export function ofAlerts(sc, tl) {
  const q = h('span', 'of-qy'), box = h('div', 'of-aq', [ai('search'), q]);
  tl.type(q, '"Nhà Thơm" OR "Nha Thom"', .6, 1.8);
  const opts = tl.at(h('div', 'of-ao', [['Tần suất', 'Mỗi tuần một lần'], ['Nguồn', 'Tự động'], ['Ngôn ngữ', 'Tiếng Việt'], ['Khu vực', 'Việt Nam']].map(([k, v]) => h('span', 'of-oc', [h('i', 0, k), v, ai('down')]))), 2.5);
  const btn = tl.at(h('span', 'of-bt', 'Tạo cảnh báo'), 2.8);
  tl.swap(btn, [{t: -1, text: 'Tạo cảnh báo'}, {t: 3.4, text: 'Đã tạo cảnh báo'}]); tl.on(btn, 3.4, 'done');
  const ph = tl.at(h('div', 'of-ph', ['Xem trước cảnh báo', h('span', 'of-sf'), h('em', 0, 'WEB')]), 3.5);
  const rows = O.alerts.map(([site, title], i) => tl.at(h('div', 'of-ar', [h('span', 'of-as', site), h('span', 'of-at', title)]), 3.7 + i * .3));
  const fresh = O.alerts.map((r, i) => r[2] === 'Mới' ? i : -1).filter(i => i >= 0);
  const nt = note(tl, `${fresh.length} nhắc mới tuần này: ghi vào bảng theo dõi.`, 7.2);
  tl.go(box, 1, {px: .6, click: true}); tl.go(btn, 3.1, {px: .5, click: true});
  fresh.forEach((i, k) => { tl.go(rows[i], 5.3 + k * .6, {px: .45}); tl.mark(rows[i], 5.4 + k * .6); tl.on(rows[i], 5.9 + k * .6, 'off'); });
  tl.go(nt, 7.4, {px: .9});
  return wrap([win('google.com › alerts', [h('div', 'of-ah', [gword('sm'), h('span', 0, 'Cảnh báo'), h('span', 'of-sf'), h('i', 'of-av', 'N')]), h('div', 'of-ab', [h('div', 'of-at2', [h('b', 0, 'Cảnh báo'), h('span', 0, 'Theo dõi web để tìm nội dung mới nhắc đến bạn')]), box, opts, btn, ph, h('div', 'of-al', rows), nt])], 'Google Alerts'), callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- a sheet of the places that could mention the shop, one reason and one piece of work each ---------- */
export function ofSources(sc, tl) {
  const TONE = {'Đang gửi': 'info', 'Đã liên hệ': 'ok', 'Đang làm': 'info', 'Chưa gửi': 'muted'};
  const rows = O.sources.map(([k, ex, why, work, st]) => [k, ex, why, work, gchip(st, TONE[st])]);
  const st = (t, r, c) => ({t, r, c, ref: 'ABCDE'[c] + (r + 2), fx: O.sources[r][c]});
  const s = gwalk({name: 'Nơi có thể nhắc đến Nhà Thơm', tabs: ['Nơi nhắc', 'Ghi chú'], head: ['Loại nơi', 'Trang ví dụ', 'Vì sao hợp', 'Việc cần làm', 'Tình trạng'], w: ['96px', '118px', '102px', 'minmax(0,1fr)', '74px'], r: [], rows, total: 8},
    tl, [st(1.9, 0, 2), st(3.4, 2, 3), st(4.9, 3, 3), st(6.3, 4, 3)]);
  s.grid.classList.add('of-wr');
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- the guide worth linking to: a page with real figures that anyone can open ---------- */
export function ofAsset(sc, tl) {
  const A = O.asset;
  const rows = A.rows.map((r, i) => tl.at(h('div', 'of-tr', r.map(x => h('span', 0, x))), .8 + i * .3));
  const tb = h('div', 'of-tb', [h('div', 'of-tr hd', ['Phòng', 'Cỡ nến gợi ý', 'Mùi hương gợi ý'].map(x => h('span', 0, x))), rows]);
  const chk = ['Có số cụ thể', 'Viết từ kinh nghiệm bán hàng', 'Ai cũng mở được, không cần đăng nhập'].map((x, i) => tl.at(h('span', 'of-ky', [ai('ok'), x]), 4.4 + i * .45));
  const cp = h('span', 'of-cb2', [ai('link'), 'Sao chép liên kết']);
  const tt = toast(tl, 'Đã sao chép liên kết', 6.3);
  tl.go(rows[0], 2.3, {px: .4}); tl.mark(rows[0], 2.4); tl.on(rows[0], 3.3, 'off');
  tl.go(rows[2], 3.4, {px: .4}); tl.mark(rows[2], 3.5); tl.on(rows[2], 4.4, 'off');
  tl.go(chk[1], 5.1, {px: .5}); tl.go(cp, 5.9, {px: .5, click: true});
  return wrap([win(A.url.replace('/', ' › '), [h('div', 'of-nv', [h('b', 0, 'Nhà Thơm (mẫu)'), h('span', 'of-sf'), h('span', 0, 'Sản phẩm'), h('span', 0, 'Hướng dẫn'), h('span', 0, 'Liên hệ')]),
    h('div', 'of-nb', [h('div', 'of-cr', 'Trang chủ › Hướng dẫn › Chọn nến thơm'), h('div', 'of-th', [h('h2', 0, A.title), cp]), h('p', 'of-ld', A.lead), tb, h('div', 'of-ks', chk), h('div', 'of-tp', [h('b', 0, 'Cách đặt nến'), h('ul', 0, ['Đặt trên mặt phẳng, xa mép bàn và rèm cửa', 'Cắt tim nến còn khoảng 5 mm trước mỗi lần đốt', 'Không để nến cháy khi trong phòng không có người'].map(x => h('li', 0, x)))])]), tt], 'Chọn nến thơm | Nhà Thơm (mẫu)', 'of-gd'), callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the letter to an editor, written in a new Gmail window over the inbox ---------- */
export function ofPitch(sc, tl) {
  const P = O.pitch, subj = h('span', 'of-su');
  tl.type(subj, P.subject, 1.4, 2);
  const to = tl.at(h('span', 'of-rc', [h('i', 0, 'B'), P.to]), .9);
  const ps = P.body.map((t, i) => h('p', 0, t)), lk = h('p', 'of-lk', O.asset.url);
  [[ps[0], 3.3], [ps[1], 3.6], [ps[2], 4.2], [lk, 4.9], [ps[3], 5.3]].forEach(([n, t]) => tl.at(n, t));
  const send = h('span', 'of-sn', 'Gửi');
  const cm = tl.at(h('div', 'of-cm', [h('div', 'of-ch', [h('b', 0, 'Thư mới'), h('span', 'of-sf'), ai('x')]), h('div', 'of-cf', [h('i', 0, 'Tới'), to, h('span', 'of-sf'), h('i', 0, 'Cc Bcc')]), h('div', 'of-cf', [subj]),
    h('div', 'of-cb', [ps[0], ps[1], ps[2], lk, ps[3]]), h('div', 'of-cx', [send, h('span', 'of-sf'), ai('link'), ai('trash')])]), .3);
  const tt = toast(tl, 'Đã gửi thư.', 6.9, 'Hoàn tác');
  tl.on(cm, 6.7, 'gone');
  tl.go(to, 1, {px: .5}); tl.go(subj, 1.5, {px: .3, click: true});
  tl.go(ps[1], 3.8, {px: .4}); tl.mark(ps[1], 3.9); tl.on(ps[1], 4.5, 'off');
  tl.go(ps[2], 4.6, {px: .4}); tl.mark(ps[2], 4.7); tl.on(ps[2], 5.5, 'off');
  tl.go(lk, 5.6, {px: .3}); tl.go(send, 6.5, {px: .5, click: true});
  return wrap([win('mail.google.com › mail › u › 0 › inbox', gm([gq(), O.inbox.map(r => mrow(r, null, false))], [cm, tt]), 'Hộp thư đến - Gmail'), callout(sc.callout, tl, sc.callAt ?? 7.2, CALL)]);
}

/* ---------- the board of nine places: Chuẩn bị, Đã gửi, Có trả lời, Đã đăng; one card moves when the editor answers ---------- */
export function ofPipeline(sc, tl) {
  const C = O.pipeline, LC = ['#8590a2', '#388bff', '#f5a623', '#4bce97'];
  const META = ['Chưa gửi thư', 'Đã gửi thư', 'Biên tập trả lời', 'Đã có bài'];
  const card = (t, k, cls) => h('div', 'of-kd ' + (cls || ''), [h('i', 0, null, {style: `--lc:${LC[k]}`}), h('span', 0, t), h('div', 'of-kf', [h('span', 0, META[k]), h('i', 'of-av sm', 'H')])]);
  const src = card('Tin Tức Đời Sống', 1), dst = tl.at(card('Tin Tức Đời Sống', 2), 4.4);
  tl.on(src, 4.3, 'gone');
  const cn = [1, 2].map(() => h('em', 0));
  tl.swap(cn[0], [{t: -1, text: '4'}, {t: 4.4, text: '3'}]); tl.swap(cn[1], [{t: -1, text: '0'}, {t: 4.4, text: '1'}]);
  const cards = C.map(([name, list], k) => list.map(t => k === 2 ? null : tl.at(card(t, k), .7 + k * .2)));
  const cols = C.map(([name, list], k) => tl.at(h('div', 'of-kc', [h('div', 'of-kt', [h('b', 0, name), k === 1 ? cn[0] : k === 2 ? cn[1] : h('em', 0, String(list.length))]), k === 1 ? [cards[1], src] : k === 2 ? [dst] : cards[k], h('div', 'of-ka', [ai('plus'), 'Thêm thẻ'])]), .3 + k * .2));
  const sm = tl.at(h('div', 'of-sm', [h('b', 0, '9 nơi'), h('span', 0, '5 đã gửi'), h('span', 0, '2 có trả lời'), h('span', 0, '1 đã đăng')]), 5.6);
  tl.go(src, 3.4, {px: .4, click: true}); tl.mark(src, 3.5);
  tl.go(dst, 4.7, {px: .4}); tl.go(cards[3][0], 6.3, {px: .4}); tl.mark(cards[3][0], 6.4);
  return wrap([win('trello.com › b › nha-thom-nhac-ten', [h('div', 'of-bh', [h('b', 0, 'Nhà Thơm · nhắc tên'), h('span', 'of-bb', 'Bảng'), h('span', 'of-sf'), h('i', 'of-av', 'N')]), h('div', 'of-bs', cols), sm], 'Nhà Thơm · nhắc tên | Trello', 'of-bd'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- the editor's answer in Gmail, then a short reply typed back ---------- */
export function ofReply(sc, tl) {
  const R = O.reply, subj = 'Re: ' + O.pitch.subject, ra = h('span', 'of-ra');
  tl.type(ra, 'Cảm ơn chị ạ. Em gửi thêm ảnh bảng chọn nến nếu chị cần.', 4.2, 1.9);
  const ps = R.text.map((t, i) => tl.at(h('p', 0, t), .6 + i * .4));
  const rb = h('span', 'of-bo', [ai('right'), 'Trả lời']), send = h('span', 'of-sn', 'Gửi');
  const box = tl.at(h('div', 'of-rx', [h('div', 'of-rt', [ai('right'), h('span', 0, R.from)]), h('div', 'of-rm', [ra]), h('div', 'of-cx', [send, h('span', 'of-sf'), ai('link')])]), 3.9);
  const view = h('div', 'of-mv', [h('div', 'of-mt', [ai('list'), ai('trash'), ai('mail'), h('span', 'of-sf'), h('span', 0, '1 trong số 8')]), h('div', 'of-ms', [h('b', 0, subj), h('span', 'of-lb ok', 'Có trả lời')]),
    h('div', 'of-mh', [h('i', 'of-av b', 'B'), h('div', 0, [h('b', 0, R.from), h('span', 0, 'đến tôi')]), h('span', 'of-sf'), h('span', 'of-tm', '09:21 (1 giờ trước)')]), h('div', 'of-mb', ps), h('div', 'of-bq', [rb, h('span', 'of-bo', [ai('right'), 'Chuyển tiếp'])]), box]);
  const tt = toast(tl, 'Đã gửi thư.', 6.9, 'Hoàn tác');
  tl.go(ps[1], 2.2, {px: .5}); tl.mark(ps[1], 2.3); tl.on(ps[1], 3.4, 'off');
  tl.go(rb, 3.6, {px: .5, click: true}); tl.go(box, 4.3, {px: .4}); tl.go(send, 6.4, {px: .5, click: true});
  return wrap([win('mail.google.com › mail › u › 0 › inbox › thread', gm([view]), 'Re: Bảng chọn nến theo diện tích phòng - Gmail'), tt, callout(sc.callout, tl, sc.callAt ?? 6, CALL)]);
}

/* ---------- the published article: the sentence names the guide and the words are the link ---------- */
export function ofGuest(sc, tl) {
  const G = O.guest, t1 = G.text[1], an = 'Bảng gợi ý của Nhà Thơm', lk = h('u', 'of-lk2', an);
  const p0 = tl.at(h('p', 0, 'Chuyển nhà là dịp gia chủ nhận nhiều món quà, từ đồ dùng tới những món nhỏ làm căn nhà ấm hơn.'), .6);
  const p1 = tl.at(h('p', 0, G.text[0]), 1), p2 = tl.at(h('p', 0, [lk, t1.slice(an.length)]), 1.4);
  const bar = tl.at(h('div', 'of-sb2', O.asset.url), 4.3);
  tl.go(p1, 2.4, {px: .5}); tl.mark(p1, 2.5); tl.on(p1, 3.6, 'off');
  tl.go(lk, 4.1, {px: .5}); tl.mark(lk, 4.2); tl.on(lk, 5.6, 'off');
  tl.on(bar, 5.7, 'gone'); tl.go(p2, 6.3, {px: .85});
  return wrap([win(G.url.replace('/', ' › '), [h('div', 'of-mh2', [h('b', 0, G.site), h('span', 'of-sf'), h('span', 0, 'Thời sự'), h('span', 0, 'Đời sống'), h('span', 0, 'Nhà cửa'), h('span', 0, 'Quà tặng')]),
    h('div', 'of-nb', [h('div', 'of-cr', 'Trang chủ › Đời sống › Quà tặng'), h('h2', 'of-h1', G.title), h('div', 'of-by', 'Biên tập Tin Tức Đời Sống (mẫu) · bài mẫu'), h('div', 'of-im', [h('i', 'of-j1', [h('b')]), h('i', 'of-j2', [h('b')]), h('i', 'of-j3', [h('b')])]), h('div', 'of-tx', [p0, p1, p2]), h('div', 'of-rd', [h('b', 0, 'Đọc thêm'), ['Bày biện phòng khách nhỏ gọn cho ngày chuyển nhà', 'Năm món đồ gỗ làm ấm căn nhà', 'Chọn rèm theo hướng nắng của phòng'].map(x => h('span', 0, x))])]), bar], G.title.slice(0, 28) + '…'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- a forum answer: it says who writes and does not spread links ---------- */
export function ofForum(sc, tl) {
  const F = O.forum, s1 = 'Mình làm ở Nhà Thơm.', s2 = F.answer.slice(s1.length + 1), a1 = h('span', 'of-a1'), a2 = h('span', 'of-a2');
  tl.type(a1, s1, 2.2, 1.1); tl.type(a2, s2, 3.6, 2.6);
  const q = tl.at(h('div', 'of-po', [h('div', 'of-pu', [h('i', 'of-av m', 'M'), h('b', 0, F.asker), h('span', 0, 'Thành viên')]), h('div', 'of-pb', [h('p', 0, 'Phòng ngủ nhà mình khoảng 12 m², mình muốn mua nến thơm để dùng buổi tối. Mọi người gợi ý nên chọn cỡ nào, mùi nào ạ?'), h('span', 'of-pm', '2 ngày trước · 14 lượt xem')])]), .4);
  const q2 = tl.at(h('div', 'of-po rp', [h('div', 'of-pu', [h('i', 'of-av g', 'H'), h('b', 0, 'hoa_nha')]), h('div', 'of-pb', [h('p', 0, 'Mình hay chọn mùi dịu, nến cỡ nhỏ cho phòng ngủ.'), h('span', 'of-pm', '1 ngày trước')])]), .8);
  const an2 = h('p', 'of-an2', [a1, ' ', a2]);
  const edit = tl.at(h('div', 'of-ed', [h('div', 'of-et', [h('i', 0, 'B'), h('i', 0, 'I'), h('i', 0, 'U'), ai('link'), h('span', 'of-sf'), h('span', 0, 'Trả lời bài viết')]), h('div', 'of-eb', [an2]), h('div', 'of-ef', [h('span', 'of-who', [h('i', 'of-av', 'N'), 'nhathom_cuahang', gchip('Cửa hàng', 'info')]), h('span', 'of-sf'), h('span', 'of-bt', 'Đăng trả lời')])]), 1.2);
  const ntx = tl.at(h('div', 'of-nt ok', [ai('ok'), h('span', 0, F.note)]), 3.5);
  const bt = edit.querySelector('.of-bt'), tt = toast(tl, 'Đã đăng trả lời', 6.9);
  tl.go(edit, 1.7, {px: .5, click: true}); tl.go(an2, 3.4, {px: .26, py: .3}); tl.mark(a1, 3.5); tl.on(a1, 5, 'off');
  tl.go(an2, 5.6, {px: .55, py: .8}); tl.go(bt, 6.5, {px: .5, click: true});
  return wrap([win('diendan-nhacua.example › nen-thom-nao-hop-phong-ngu-nho', [h('div', 'of-mh2 fm', [h('b', 0, F.site), h('span', 'of-sf'), h('span', 0, 'Diễn đàn'), h('span', 0, 'Bài mới'), h('span', 0, 'Thành viên')]),
    h('div', 'of-nb', [h('div', 'of-cr', 'Diễn đàn › Nhà cửa › Trang trí'), h('h2', 'of-h1', F.q), q, q2, edit, ntx]), tt], F.q + ' | ' + F.site.replace(' (mẫu)', '')), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- the rel values in the code of a page: natural links need nothing, paid and user links are marked ---------- */
export function ofRel(sc, tl) {
  const tok = s => {
    if (!s) return ' ';
    if (s.startsWith('<!--')) return h('span', 'of-cm2', s);
    const m = s.match(/^<a href="([^"]+)"(?: rel="([^"]+)")?>(.*)<\/a>$/);
    return [h('span', 'of-tg', '<a'), ' ', h('span', 'of-an', 'href'), '=', h('span', 'of-sv', '"' + m[1] + '"'), m[2] ? [' ', h('span', 'of-an', 'rel'), '=', h('span', 'of-sv', '"' + m[2] + '"')] : null, h('span', 'of-tg', '>'), m[3], h('span', 'of-tg', '</a>')];
  };
  const lines = O.rel.map((s, i) => h('div', 'of-ln', [h('i', 'of-ls', String(i + 1)), h('code', 0, tok(s))]));
  const lg = [['ok', 'Link tự nhiên', 'Không cần thêm gì', 2], ['warn', 'Quảng cáo hoặc trả phí', 'rel="sponsored"', 3.5], ['info', 'Người dùng đăng', 'rel="ugc"', 4.9]].map(([c, a, b, t]) => tl.at(h('div', 'of-lg ' + c, [h('b', 0, a), h('span', 0, b)]), t));
  const nt = note(tl, 'rel cho Google biết loại liên kết.', 6.2);
  tl.go(lines[1], 1.8, {px: .5}); tl.mark(lines[1], 1.9); tl.on(lines[1], 2.9, 'off');
  tl.go(lines[4], 3.1, {px: .6}); tl.mark(lines[4], 3.2); tl.on(lines[4], 4.2, 'off');
  tl.go(lines[7], 4.5, {px: .6}); tl.mark(lines[7], 4.6); tl.on(lines[7], 5.6, 'off');
  tl.go(nt, 6.5, {px: .9});
  return wrap([win('quantri.' + S.site + ' › bai-viet › cach-chon-nen-thom › ma-html', [head('Mã HTML', 'Bài “Cách chọn nến thơm”'), h('div', 'of-bd2', [h('div', 'of-cw', lines), h('div', 'of-lgs', lg), nt])], 'Mã HTML'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- a sheet that judges the sites that link: what is seen and what the person who checked thinks ---------- */
export function ofQuality(sc, tl) {
  const TONE = {'Tự nhiên': 'ok', 'Cần xem': 'warn', 'Đáng ngờ': 'bad'};
  const rows = O.quality.map(([site, kind, seen, op]) => [site, kind, seen, gchip(op, TONE[op])]);
  const st = (t, r, c) => ({t, r, c, ref: 'ABCD'[c] + (r + 2), fx: O.quality[r][c]});
  const s = gwalk({name: 'Rà các trang nhắc đến Nhà Thơm', tabs: ['Rà soát', 'Ghi chú'], head: ['Trang', 'Loại', 'Điều quan sát', 'Nhận xét'], w: ['132px', '76px', 'minmax(0,1fr)', '72px'], r: [], rows, total: 8},
    tl, [st(1.9, 0, 2), st(3.4, 2, 2), st(4.9, 3, 2), st(6.3, 4, 2)]);
  s.grid.classList.add('of-wr');
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- Analytics: the sessions of the month by week, and the part that came from the new mentions ---------- */
export function ofTraffic(sc, tl) {
  const T = O.traffic, sum = T.visits.reduce((a, b) => a + b, 0), mx = Math.max(...T.visits);
  const tiles = [['Phiên', nf(sum)], ['Phiên từ liên kết mới', nf(T.fromNew)], ['Đơn hàng', nf(T.orders)]].map(([l, v], i) => tl.at(h('div', 'of-tl', [h('span', 0, l), h('b', 0, v)]), .4 + i * .2));
  const bars = T.visits.map((v, i) => h('div', 'of-bc', [h('em', 0, nf(v)), h('i', 'of-br', null, {style: `--h:${Math.round(v / mx * 100)}%`}), h('span', 0, T.weeks[i])]));
  bars.forEach((b, i) => tl.on(b.querySelector('.of-br'), 1.3 + i * .3, 'up'));
  const chart = tl.at(h('div', 'of-gc', [h('span', 'of-ct', 'Phiên theo tuần'), h('div', 'of-bw', bars)]), 1);
  const rows = T.refs.map(([site, n], i) => tl.at(h('div', 'of-rr', [h('span', 0, site + ' / referral'), h('b', 0, nf(n))]), 3.2 + i * .35));
  const tot = tl.at(h('div', 'of-rr tot', [h('span', 0, 'Ba nguồn mới'), h('b', 0, nf(T.refs.reduce((a, r) => a + r[1], 0)))]), 4.4);
  const tbl = h('div', 'of-gt2', [h('span', 'of-ct', 'Nguồn / phương tiện'), h('div', 'of-rr hd', [h('span', 0, 'Nguồn'), h('b', 0, 'Phiên')]), rows, tot]);
  const nt = note(tl, 'Số mẫu: xem theo xu hướng, đừng kết luận từ một tuần.', 6.1);
  tl.go(tiles[1], 2.6, {px: .5}); tl.mark(tiles[1], 2.7); tl.on(tiles[1], 3.6, 'off');
  tl.go(rows[0], 4, {px: .6}); tl.go(tot, 5, {px: .6}); tl.mark(tot, 5.1); tl.on(tot, 6, 'off');
  tl.go(nt, 6.5, {px: .9});
  const top = h('div', 'of-ga', [h('i', 'of-gl2', [h('b'), h('b'), h('b')]), h('span', 0, 'Analytics'), h('span', 'of-prop', 'Nhà Thơm (mẫu) · GA4'), h('span', 'of-sf'), h('i', 'of-av', 'N')]);
  const rail = h('div', 'of-gv', ['home', 'chart', 'search', 'bell', 'gear'].map((n, i) => h('i', i === 1 ? 'on' : '', [ai(n)])));
  return wrap([win('analytics.google.com › analytics › web', [top, h('div', 'of-gx', [rail, h('div', 'of-gy', [h('div', 'of-gz', [h('b', 0, 'Thu nhận lưu lượng truy cập'), h('span', 'of-sf'), h('span', 'of-dt', 'Ngày: 4 tuần gần nhất')]), h('div', 'of-tls', tiles), h('div', 'of-g2', [chart, tbl]), nt])])], 'Thu nhận lưu lượng truy cập - Google Analytics'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

export const mocks = {ofInbox, ofAlerts, ofSources, ofAsset, ofPitch, ofPipeline, ofReply, ofGuest, ofForum, ofRel, ofQuality, ofTraffic};
