// Film kit "local": the screens of the Local SEO video, re-created in code: the customer's Google Maps on a Sunday morning, the business profile with how complete it is, the sheet that
// puts the profile next to the real shop, the opening hours, the categories and the description, the same facts on four places, the reviews and their replies, the way customers are
// invited to review, the store page of the website, the photo plan, the performance of the profile and a report of the position by area. Sample data from SEO_SAMPLE.place of
// film-universe.js ("Nhà Thơm" is a made-up shop); every window says it is a re-creation and Google changes these screens often. Nothing here promises a ranking: the work is to keep
// the facts right and to read the numbers by trend and by area. Prefix lc-.
import {h, html, callout, jar} from '../film-kit.js';
import {chrome, wrap} from './core.js';
import {ai} from './atoms.js';
import {gsheet, gchip} from './gdocs.js';
import {SEO_SAMPLE} from '../film-universe.js';

export const deps = ['gdocs', 'atoms'];

const P = SEO_SAMPLE.place, S = P.shop, CALL = {right: '24px', bottom: '22px'};
const cell = (row, j) => row.children[j + 1];
// the cell the cursor leaves is un-selected, the next one is selected
const pick = (tl, from, to, t) => { if (from) tl.on(from, t - .1, 'gone'); tl.on(to, t + .1, 'cur'); };
const nfv = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const num = s => Number(String(s).replace(',', '.'));
// stars drawn with a gradient: the share filled = rating / 5
const stars = r => h('span', 'lc-sr', '★★★★★', {style: `--r:${num(r) / 5 * 100}%`});
const toast = (tl, text, t, out) => { const n = tl.at(h('div', 'lc-ts', [ai('ok'), text]), t); if (out) tl.on(n, out, 'lc-out'); return n; };

/* ---------- the console of the business profile: top bar with the shop, left menu, the main area ---------- */
const NAV = [['home', 'Tổng quan'], ['edit', 'Chỉnh sửa hồ sơ'], ['star', 'Đánh giá'], ['eye', 'Ảnh'], ['chart', 'Hiệu suất']];
const gb = (act, body, tab) => chrome('business.google.com/locations', h('div', 'at lc-pg', [
  h('div', 'lc-top', [h('i', 'lc-av', 'N'), h('span', 'lc-nm', S.name), h('span', 'lc-vf', [ai('ok'), 'Đã xác minh']), h('span', 'lc-sp1'), h('span', 'lc-ad', S.addr.split(',')[1].trim() + ', TP.HCM')]),
  h('div', 'lc-bd', [h('div', 'lc-nv', NAV.map(([k, t]) => h('span', 'lc-ni' + (k === act ? ' lc-on' : ''), [ai(k), h('span', 0, t)]))), h('div', 'lc-mn', body)])]), 'lc-win', tab || 'Hồ sơ doanh nghiệp');

/* ---------- a map drawn in CSS (roads, a park, a river); pins are placed by the screen ---------- */
const pin = (x, y, mine) => h('span', 'lc-pin' + (mine ? ' lc-pm' : ''), null, {style: `left:${x}%;top:${y}%`});

/* ---------- the customer's side: Google Maps on a Sunday morning; the shop is listed first and says it is closed ---------- */
export function lcMaps(sc, tl) {
  const M = P.maps;
  const cards = M.places.map(([name, rate, n, kind, status, open, ours], i) => {
    const st = h('div', 'lc-ps ' + (open ? 'lc-ok' : 'lc-no'), status);
    const card = h('div', 'lc-pl' + (ours ? ' lc-me' : ''), [
      h('div', 'lc-pi', [h('span', 'lc-pn', name), h('div', 'lc-rt', [h('span', 'lc-rv', rate), stars(rate), h('span', 'lc-rc', `(${n})`)]), h('span', 'lc-pk', kind), st]),
      h('div', 'lc-th', [jar([32, 340, 95][i])])]);
    return {card: tl.at(card, .3 + i * .25), st};
  });
  const left = h('div', 'lc-lp', [
    h('div', 'lc-sb', [ai('search'), h('span', 'lc-sq', M.query)]),
    h('div', 'lc-cr', [...M.chips.map(c => h('span', 'lc-cp', c)), h('span', 'lc-cw2', M.when)]),
    h('div', 'lc-pls', cards.map(c => c.card))]);
  const map = h('div', 'lc-map', [pin(32, 40, true), pin(58, 66), pin(74, 28), h('span', 'lc-lb', 'Nhà Thơm')]);
  tl.go(cards[0].st, 1.8, {px: .4}); tl.mark(cards[0].st, 2.1); tl.on(cards[0].st, 4.3, 'off');
  tl.go(cards[1].card, 4.7, {px: .4, click: true}); tl.on(cards[1].card, 4.9, 'lc-sel');
  return wrap([chrome('google.com/maps/search/nến+thơm+gần+đây', h('div', 'at lc-pg lc-row', [left, map]), 'lc-win', 'Google Maps'), callout(sc.callout, tl, sc.callAt ?? 6, CALL)]);
}

/* ---------- the profile: how complete it is, what is still to add, and the facts shown on Google ---------- */
export function lcProfile(sc, tl) {
  const F = P.profile;
  const bar = h('i', 'lc-bar', null, {style: `--w:${F.done}%`}); tl.on(bar, .7, 'lc-full');
  const todo = F.todo.map((t, i) => tl.at(h('div', 'lc-tr', [h('i', 'lc-dot'), h('span', 'lc-tx', t), h('span', 'lc-bt', 'Thêm')]), 1 + i * .25));
  const c1 = h('div', 'lc-cd', [h('div', 'lc-ct', [h('span', 'lc-h3', 'Mức hoàn thiện hồ sơ'), h('span', 'lc-pc', F.done + '%')]), bar, h('div', 'lc-td', todo)]);
  const rows = F.rows.map(([l, v], i) => tl.at(h('div', 'lc-ir', [h('span', 'lc-il', l), h('span', 'lc-iv', v), ai('edit')]), 1.6 + i * .2));
  const hours = rows[2], hv = hours.querySelector('.lc-iv');
  const c2 = h('div', 'lc-cd', [h('div', 'lc-ct', [h('span', 'lc-h3', 'Thông tin hiển thị trên Google')]), h('div', 'lc-is', rows)]);
  tl.go(c1, 1.2, {px: .5, py: .2}); tl.mark(c1, 1.4); tl.on(c1, 3, 'off');
  tl.go(todo[0].lastChild, 3.2, {click: true}); tl.on(todo[0].lastChild, 3.3, 'lc-press');
  tl.go(hours, 4.6, {px: .6}); tl.mark(hours, 4.9); tl.on(hv, 5, 'lc-flag');
  return wrap([gb('home', [c1, c2]), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- the sheet that puts the profile next to the real shop ---------- */
const CK = {'Khớp': 'ok', 'Cần sửa': 'bad', 'Nên thêm': 'warn', 'Chưa điền': 'warn'};
export function lcCheck(sc, tl) {
  const K = P.check;
  const s = gsheet({name: 'nhathom-doi-chieu-ho-so', tabs: ['Đối chiếu'], ref: 'D2', fx: K[0][3], w: ['minmax(0,.8fr)', 'minmax(0,1.2fr)', 'minmax(0,1.2fr)', '92px'], r: [],
    head: ['Mục', 'Đang hiện trên Google', 'Ngoài đời', 'Kết quả'], rows: K.map(r => [r[0], r[1], r[2], gchip(r[3], CK[r[3]])]), total: 9});
  s.grid.classList.add('lc-wr');
  const r = s.rows, ref = s.page.querySelector('.gd-ref'), fq = s.page.querySelector('.gd-fq');
  r.forEach((row, i) => tl.at(row, .3 + i * .22));
  tl.swap(ref, [{t: -1, text: 'D2'}, {t: 2.4, text: 'D4'}, {t: 3.9, text: 'D5'}, {t: 5.2, text: 'D6'}]);
  tl.swap(fq, [{t: -1, text: K[0][3]}, {t: 2.4, text: K[2][3]}, {t: 3.9, text: K[3][3]}, {t: 5.2, text: K[4][3]}]);
  tl.go(cell(r[2], 3), 2.3, {px: .4, click: true}); pick(tl, null, cell(r[2], 3), 2.4);
  tl.go(cell(r[3], 3), 3.8, {px: .4, click: true}); pick(tl, cell(r[2], 3), cell(r[3], 3), 3.9);
  tl.go(cell(r[4], 3), 5.1, {px: .4, click: true}); pick(tl, cell(r[3], 3), cell(r[4], 3), 5.2);
  const bn = tl.at(h('div', 'lc-bn', [h('i', 'lc-bi', [ai('warn')]), h('span', 0, '3 mục lệch so với cửa hàng thật')]), 6.2);
  s.page.appendChild(bn);
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- the opening hours: Sunday is switched on, the hours are typed, one special day is added, then saved ---------- */
export function lcHours(sc, tl) {
  const sp = P.special;
  const rows = P.hours.map(([d, o, c], i) => {
    const last = i === 6, sw = h('i', 'lc-sw'), t1 = h('span', 'lc-tbx'), t2 = h('span', 'lc-tbx');
    if (last) { tl.type(t1, o, 3.3, .5); tl.type(t2, c, 4, .5); } else { t1.textContent = o; t2.textContent = c; }
    const row = h('div', 'lc-hr' + (last ? '' : ' lc-y'), [h('span', 'lc-dn', d), sw, h('span', 'lc-hc', [last ? h('span', 'lc-cl', 'Đóng cửa') : null, h('span', 'lc-tm', [t1, h('em', 0, '–'), t2])])]);
    if (last) tl.on(row, 2.5, 'lc-y');
    return {row: tl.at(row, .3 + i * .1), sw, t1, t2};
  });
  const add = h('span', 'lc-ab', [ai('plus'), 'Thêm giờ đặc biệt']);
  const spr = tl.at(h('div', 'lc-spr', [ai('calendar'), h('span', 'lc-spd', sp[0] + ' · ' + sp[1]), h('span', 'lc-spv', sp[2])]), 5.7);
  const save = h('span', 'lc-bt lc-bp', 'Lưu');
  tl.go(rows[6].sw, 2.3, {click: true}); tl.go(rows[6].t1, 3.2, {px: .4, click: true}); tl.go(rows[6].t2, 3.9, {px: .4, click: true});
  tl.go(add, 5.2, {px: .4, click: true}); tl.on(add, 5.3, 'lc-press');
  tl.go(save, 6.7, {click: true}); tl.on(save, 6.8, 'lc-press');
  const body = [h('div', 'lc-cd lc-hd', [h('div', 'lc-ct', [h('span', 'lc-h3', 'Giờ mở cửa')]), h('div', 'lc-hs', rows.map(x => x.row)), add, spr]),
    h('div', 'lc-ft', [h('span', 'lc-nt', 'Giờ mới có thể cần một thời gian để hiện trên Google.'), save]), toast(tl, 'Đã lưu giờ mở cửa', 7.1)];
  return wrap([gb('edit', body), callout(sc.callout, tl, sc.callAt ?? 7.5, CALL)]);
}

/* ---------- the categories and the description: an extra category is chosen from the suggestions, the description is typed with its count ---------- */
export function lcDesc(sc, tl) {
  const C = P.cat;
  const iv = h('span', 'lc-ivx'); tl.type(iv, 'quà tặng', 1.1, .7);
  const fi = h('div', 'lc-fi', [ai('search'), iv]);
  const sg = tl.at(h('div', 'lc-sg', [ai('right'), C.extra]), 2.1);
  const extra = tl.at(h('span', 'lc-cat', [C.extra, ai('x')]), 3);
  tl.on(fi, 2.9, 'lc-gn'); tl.on(sg, 2.9, 'lc-gn');
  const dv = h('span', 'lc-dv'), cn = h('span', 'lc-cn', '0/' + C.max), ta = h('div', 'lc-ta', [dv]);
  tl.type(dv, C.desc, 3.9, 2.3, cn, C.max);
  const hints = ['Nói rõ cửa hàng bán gì và ở đâu', 'Không để số điện thoại, đường link hay khuyến mãi', 'Viết như đang giới thiệu cho khách, không nhồi từ khóa'].map((t, i) => tl.at(h('div', 'lc-hn', [ai('ok'), t]), 6.3 + i * .35));
  const save = h('span', 'lc-bt lc-bp', 'Lưu');
  tl.go(fi, 1, {px: .4, click: true}); tl.go(sg, 2.8, {px: .3, click: true}); tl.on(sg, 2.85, 'lc-hv');
  tl.go(ta, 3.8, {px: .3, click: true}); tl.go(save, 7.6, {click: true}); tl.on(save, 7.7, 'lc-press');
  const body = [
    h('div', 'lc-cd', [h('div', 'lc-ct', [h('span', 'lc-h3', 'Danh mục')]), h('div', 'lc-cats', [h('span', 'lc-cat lc-cm', [C.main, h('em', 0, 'Chính')]), extra]), fi, sg]),
    h('div', 'lc-cd', [h('div', 'lc-ct', [h('span', 'lc-h3', 'Mô tả cửa hàng'), cn]), ta, h('div', 'lc-hns', hints)]),
    h('div', 'lc-ft', [h('span', 'lc-nt'), save]), toast(tl, 'Đã lưu hồ sơ', 7.9)];
  return wrap([gb('edit', body), callout(sc.callout, tl, sc.callAt ?? 8, CALL)]);
}

/* ---------- the same facts on four places: the website and the social page are fixed by the shop, the directory is asked to fix its own line ---------- */
const NP = {'Chuẩn': 'ok', 'Khác tên': 'warn', 'Số cũ': 'warn', 'Sai số nhà': 'bad'};
export function lcNap(sc, tl) {
  const N = P.nap, M = N[0];
  const chips = N.map(r => gchip(r[4], NP[r[4]]));
  const s = gsheet({name: 'nhathom-thong-tin-cac-noi', tabs: ['Tên, địa chỉ, điện thoại'], ref: 'A2', fx: M[0], w: ['92px', 'minmax(0,1fr)', 'minmax(0,1.1fr)', '104px', '84px'], r: [],
    head: ['Nơi hiển thị', 'Tên', 'Địa chỉ', 'Điện thoại', 'Kết quả'], rows: N.map((r, i) => [r[0], r[1], r[2], r[3], chips[i]]), total: 9});
  s.grid.classList.add('lc-wr');
  const r = s.rows, ref = s.page.querySelector('.gd-ref'), fq = s.page.querySelector('.gd-fq');
  r.forEach((row, i) => tl.at(row, .3 + i * .2));
  // the website: name and address are corrected
  tl.swap(cell(r[1], 1), [{t: -1, text: N[1][1]}, {t: 3.2, text: M[1]}]);
  tl.swap(cell(r[1], 2), [{t: -1, text: N[1][2]}, {t: 3.5, text: M[2]}]);
  tl.swap(chips[1], [{t: -1, text: N[1][4]}, {t: 3.7, text: 'Chuẩn'}]); tl.on(chips[1], 3.7, 'lc-fx');
  // the social page: the old phone number
  tl.swap(cell(r[2], 3), [{t: -1, text: N[2][3]}, {t: 5.2, text: M[3]}]);
  tl.swap(chips[2], [{t: -1, text: N[2][4]}, {t: 5.4, text: 'Chuẩn'}]); tl.on(chips[2], 5.4, 'lc-fx');
  // the directory belongs to someone else: a correction is sent, the line stays until they change it
  tl.swap(chips[3], [{t: -1, text: N[3][4]}, {t: 7, text: 'Đã gửi sửa'}]); tl.on(chips[3], 7, 'lc-sent');
  tl.swap(ref, [{t: -1, text: 'A2'}, {t: 1.7, text: 'B2'}, {t: 3.1, text: 'B3'}, {t: 3.4, text: 'C3'}, {t: 4.9, text: 'D4'}, {t: 6.5, text: 'C5'}]);
  tl.swap(fq, [{t: -1, text: M[0]}, {t: 1.7, text: M[1]}, {t: 3.1, text: M[1]}, {t: 3.4, text: M[2]}, {t: 4.9, text: M[3]}, {t: 6.5, text: N[3][2]}]);
  tl.go(cell(r[0], 1), 1.6, {px: .4, click: true}); pick(tl, null, cell(r[0], 1), 1.7);
  tl.go(cell(r[1], 1), 3, {px: .4, click: true}); pick(tl, cell(r[0], 1), cell(r[1], 1), 3.1);
  tl.go(cell(r[1], 2), 3.4, {px: .4, click: true}); pick(tl, cell(r[1], 1), cell(r[1], 2), 3.45);
  tl.go(cell(r[2], 3), 4.8, {px: .4, click: true}); pick(tl, cell(r[1], 2), cell(r[2], 3), 4.9);
  tl.go(cell(r[3], 2), 6.4, {px: .4, click: true}); pick(tl, cell(r[2], 3), cell(r[3], 2), 6.5);
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the reviews: the new ones are answered in writing, the bad one with an apology and a way to be helped ---------- */
const HUE = [210, 28, 340];
export function lcReviews(sc, tl) {
  const R = P.reviews, T = [{c: 1.4, a: 1.7, d: 1.5, p: 3.6}, {c: 4.3, a: 4.6, d: 2.4, p: 7.2}];
  let k = 0;
  const cards = R.map(([name, st, when, text, reply, typed], i) => {
    let rb;
    if (reply) {
      rb = h('div', 'lc-rb lc-pd', [h('span', 'lc-ow', 'Phản hồi từ chủ sở hữu'), h('span', 'lc-rv2', reply)]);
    } else {
      const T1 = T[k++], v = h('span', 'lc-rv2'), btn = h('span', 'lc-pb', 'Đăng'), ow = tl.at(h('span', 'lc-ow', 'Phản hồi từ chủ sở hữu'), T1.p + .1);
      tl.type(v, typed, T1.a, T1.d);
      rb = h('div', 'lc-rb', [ow, v, btn]);
      tl.go(rb, T1.c, {px: .3, click: true}); tl.go(btn, T1.p - .1, {click: true}); tl.on(btn, T1.p, 'lc-press'); tl.on(rb, T1.p + .1, 'lc-pd');
    }
    return tl.at(h('div', 'lc-rw', [h('div', 'lc-rh', [h('i', 'lc-ra', name[0], {style: `--h:${HUE[i]}`}), h('span', 'lc-rn', name), stars(st), h('span', 'lc-rd', when)]), h('div', 'lc-rx', text), rb]), .3 + i * .25);
  });
  const sum = h('div', 'lc-sm', [h('span', 'lc-big', S.rating), h('div', 'lc-sc', [stars(S.rating), h('span', 'lc-rc', `${S.n} đánh giá`)]), h('span', 'lc-sp1'), h('span', 'lc-cp lc-on2', 'Tất cả'), h('span', 'lc-cp', 'Chưa trả lời')]);
  return wrap([gb('star', [sum, h('div', 'lc-rl', cards)], 'Đánh giá'), callout(sc.callout, tl, sc.callAt ?? 7.7, CALL)]);
}

/* ---------- inviting customers to review: the link is copied, a message is typed, the three rules of the shop appear ---------- */
const qr = () => {
  const N = 13, E = N - 5, cells = [];
  const dark = (r, c) => {
    const top = r < 5, bot = r >= E, lf = c < 5, rt = c >= E;
    if ((top || bot) && (lf || rt) && !(bot && rt)) { const a = top ? r : r - E, b = lf ? c : c - E; return a === 0 || a === 4 || b === 0 || b === 4 || (a === 2 && b === 2); }
    return (r * 7 + c * 13 + r * c) % 3 === 0;
  };
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) cells.push(h('i', dark(r, c) ? 'lc-qb' : ''));
  return h('div', 'lc-qr', cells);
};
export function lcInvite(sc, tl) {
  const I = P.invite;
  const copy = h('span', 'lc-bt lc-bp', 'Sao chép');
  const link = h('div', 'lc-lk', [ai('link'), h('span', 'lc-lt', I.link), copy]);
  const mv = h('span', 'lc-mv'), box = h('div', 'lc-mb', [h('span', 'lc-ml', 'Tin nhắn mẫu gửi sau khi mua'), mv]);
  tl.type(mv, I.msg, 3.3, 2.1);
  const rules = h('div', 'lc-rls', I.rules.map((t, i) => tl.at(h('div', 'lc-rr', [h('i', 'lc-rk', [ai('ok')]), t]), 5.7 + i * .45)));
  tl.go(copy, 1.4, {click: true}); tl.on(copy, 1.5, 'lc-press');
  tl.go(box, 3.1, {px: .3, click: true});
  tl.go(rules, 7.4, {px: .4}); tl.mark(rules, 7.6);
  const body = [h('div', 'lc-cd', [h('div', 'lc-ct', [h('span', 'lc-h3', 'Liên kết xin đánh giá')]), link, h('div', 'lc-qm', [qr(), box])]), h('div', 'lc-cd', [h('div', 'lc-ct', [h('span', 'lc-h3', 'Quy tắc của cửa hàng')]), rules]), toast(tl, 'Đã sao chép liên kết', 1.7, 3.2)];
  return wrap([gb('star', body, 'Đánh giá'), callout(sc.callout, tl, sc.callAt ?? 7.8, CALL)]);
}

/* ---------- the customer's side: the store page of the website; the hours match the profile, a button leads to the directions ---------- */
export function lcStore(sc, tl) {
  const T = P.store, H = P.hours, sun = H[6];
  const hours = h('div', 'lc-sh', [h('span', 'lc-shl', 'Giờ mở cửa'), h('div', 'lc-shr', [
    h('div', 0, [h('span', 0, 'Thứ hai – Thứ sáu'), h('b', 0, `${H[0][1]} – ${H[0][2]}`)]),
    h('div', 0, [h('span', 0, 'Thứ bảy'), h('b', 0, `${H[5][1]} – ${H[5][2]}`)]),
    h('div', 0, [h('span', 0, 'Chủ nhật'), h('b', 0, `${sun[1]} – ${sun[2]}`)]),
    h('div', 'lc-sx', [h('span', 0, P.special[0] + ' · ' + P.special[1]), h('b', 0, P.special[2])])])]);
  const go = h('span', 'lc-bt lc-bp lc-lg', [ai('right'), 'Chỉ đường']), call = h('span', 'lc-bt lc-bo', 'Gọi ' + S.phone);
  const info = h('div', 'lc-sl2', [
    h('div', 'lc-sd', [h('span', 'lc-sdl', 'Địa chỉ'), h('span', 0, S.addr)]), hours,
    h('div', 'lc-sd', [h('span', 'lc-sdl', 'Cách đi'), h('span', 0, T.how)]), h('div', 'lc-sd', [h('span', 'lc-sdl', 'Gửi xe'), h('span', 0, T.park)]), h('div', 'lc-sbt', [go, call])]);
  const photos = h('div', 'lc-sps', T.photos.map((t, i) => h('div', 'lc-sp2', [h('div', 'lc-sa', [jar([32, 340, 95][i])]), h('span', 0, t)])));
  const map = h('div', 'lc-map lc-sm2', [pin(50, 58, true)]);
  const pg = h('div', 'at lc-pg lc-st', [
    h('div', 'lc-sn', [h('span', 'lc-sb2', 'Nhà Thơm'), ...['Sản phẩm', 'Cửa hàng', 'Bài viết', 'Liên hệ'].map((t, i) => h('span', 'lc-sl3' + (i === 1 ? ' lc-on' : ''), t))]),
    h('div', 'lc-sh1', 'Cửa hàng Nhà Thơm · Quận 3'),
    h('div', 'lc-sg2', [info, h('div', 'lc-sr2', [map, photos])])]);
  tl.go(hours, 1.3, {px: .5}); tl.mark(hours, 1.6); tl.on(hours, 3.6, 'off');
  tl.go(go, 4.1, {click: true}); tl.on(go, 4.2, 'lc-press');
  tl.go(photos, 5.9, {px: .5}); tl.mark(photos, 6.1);
  return wrap([chrome(T.url, pg, 'lc-win', 'Cửa hàng · Nhà Thơm'), callout(sc.callout, tl, sc.callAt ?? 5.8, CALL)]);
}

/* ---------- the photo plan: the inside of the shop has two of five photos, three more are added, the counts and the chip follow ---------- */
export function lcPhotos(sc, tl) {
  const [fr, inn, pr, st] = P.photos, HU = [28, 45, 340, 95, 60], PT = [4, 4.4, 4.8];
  const total = P.photos.reduce((a, r) => a + r[1], 0);
  const slots = Array.from({length: inn[2]}, (_, i) => { const s = h('span', 'lc-sl' + (i < inn[1] ? ' lc-fl' : ''), [jar(HU[i])]); if (i >= inn[1]) tl.on(s, PT[i - inn[1]], 'lc-fl'); return s; });
  const cnt = h('span', 'lc-cn2'), tab2 = h('span', 'lc-tb2'), tab1 = h('span', 'lc-tb2');
  tl.swap(cnt, [{t: -1, text: `${inn[1]}/${inn[2]}`}, {t: PT[0], text: '3/5'}, {t: PT[1], text: '4/5'}, {t: PT[2], text: '5/5'}]);
  tl.swap(tab2, [{t: -1, text: `Bên trong (${inn[1]})`}, {t: PT[0], text: 'Bên trong (3)'}, {t: PT[1], text: 'Bên trong (4)'}, {t: PT[2], text: 'Bên trong (5)'}]);
  tl.swap(tab1, [{t: -1, text: `Tất cả (${total})`}, {t: PT[0], text: `Tất cả (${total + 1})`}, {t: PT[1], text: `Tất cả (${total + 2})`}, {t: PT[2], text: `Tất cả (${total + 3})`}]);
  const add = h('span', 'lc-bt lc-bp', [ai('plus'), 'Thêm ảnh']);
  const tabs = h('div', 'lc-tbs', [tab1, h('span', 'lc-tb2', `Mặt tiền (${fr[1]})`), tab2, h('span', 'lc-tb2', `Sản phẩm (${pr[1]})`), h('span', 'lc-tb2', `Nhân viên (${st[1]})`)]);
  tab2.classList.add('lc-on');
  const plan = P.photos.map((r, i) => {
    const ok = r[1] >= r[2], c = gchip(ok ? 'Đủ' : r[3], ok ? 'ok' : 'warn'), v = h('span', 'lc-pv', `${r[1]}/${r[2]}`);
    if (i === 1) { tl.swap(v, [{t: -1, text: `${inn[1]}/${inn[2]}`}, {t: PT[2] + .3, text: '5/5'}]); tl.swap(c, [{t: -1, text: r[3]}, {t: PT[2] + .3, text: 'Đủ'}]); tl.on(c, PT[2] + .3, 'lc-fx'); }
    return tl.at(h('div', 'lc-pr', [h('span', 'lc-pk2', r[0]), v, c]), .5 + i * .2);
  });
  tl.go(add, 2.9, {click: true}); tl.on(add, 3, 'lc-press');
  tl.go(slots[3], 4.6, {px: .5}); tl.go(plan[1], 6.2, {px: .5}); tl.mark(plan[1], 6.4);
  const main = h('div', 'lc-ph', [h('div', 'lc-ct', [h('span', 'lc-h3', 'Bên trong cửa hàng'), cnt, h('span', 'lc-sp1'), add]), h('div', 'lc-sls', slots), h('div', 'lc-nt', 'Dùng ảnh chụp thật tại cửa hàng, rõ nét và đủ sáng.')]);
  return wrap([gb('eye', [tabs, h('div', 'lc-pw', [main, h('div', 'lc-pp', [h('span', 'lc-h3', 'Kế hoạch ảnh'), plan])])], 'Ảnh'), callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- the performance: four numbers of 28 days, a weekly line for the one clicked, how customers found the shop ---------- */
const line = (vals, weeks, color) => {
  const W = 470, Hh = 92, px = 44, mn = Math.min(...vals), mx = Math.max(...vals), pad = (mx - mn) * .5 || 1;
  const x = i => px + i * (W - 2 * px) / (vals.length - 1), y = v => 24 + (Hh - 44) * (1 - (v - (mn - pad)) / (mx - mn + 2 * pad));
  const pts = vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return html(`<svg class="lc-sv" viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="xMidYMid meet"><line x1="${px - 8}" y1="${Hh - 16}" x2="${W - px + 8}" y2="${Hh - 16}" stroke="#dadce0"/><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linejoin="round"/>`
    + vals.map((v, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.4" fill="#fff" stroke="${color}" stroke-width="2"/><text x="${x(i).toFixed(1)}" y="${(y(v) - 8).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="600" fill="#3c4043">${nfv(v)}</text><text x="${x(i).toFixed(1)}" y="${Hh - 4}" text-anchor="middle" font-size="9" fill="#5f6368">${weeks[i]}</text>`).join('') + '</svg>');
};
export function lcPerf(sc, tl) {
  const F = P.perf, sum = a => a.reduce((x, y) => x + y, 0);
  const defs = [['Lượt xem hồ sơ', F.views], ['Yêu cầu chỉ đường', F.directions], ['Cuộc gọi', F.calls], ['Nhấp vào website', F.web]];
  const cards = defs.map(([l, v], i) => h('div', 'lc-mc' + (i === 0 ? ' lc-sel' : ''), [h('span', 'lc-ml2', l), h('span', 'lc-mvv', nfv(sum(v))), h('span', 'lc-ms', '28 ngày qua')]));
  cards.forEach((c, i) => tl.at(c, .3 + i * .15));
  tl.on(cards[0], 4, 'lc-off'); tl.on(cards[1], 4, 'lc-sel');
  const ca = h('div', 'lc-ch', [line(F.views, F.weeks, '#1a73e8')]), cb = h('div', 'lc-ch lc-b', [line(F.directions, F.weeks, '#188038')]);
  tl.on(ca, 4.1, 'lc-off'); tl.on(cb, 4.1, 'lc-sel');
  const ttl = h('span', 'lc-h3'); tl.swap(ttl, [{t: -1, text: 'Lượt xem hồ sơ theo tuần'}, {t: 4.1, text: 'Yêu cầu chỉ đường theo tuần'}]);
  const bars = F.find.map(([l, n, p], i) => tl.at(h('div', 'lc-fr', [h('span', 'lc-fl2', l), h('span', 'lc-fb', [h('i', 'lc-fi2', null, {style: `--w:${p}`})]), h('span', 'lc-fn', `${nfv(n)} · ${p}`)]), 5 + i * .3));
  const fc = h('div', 'lc-cd', [h('div', 'lc-ct', [h('span', 'lc-h3', 'Khách tìm thấy cửa hàng bằng cách nào')]), h('div', 'lc-fs', bars)]);
  tl.go(cards[0], 1.5, {px: .5, click: true}); tl.go(cards[1], 3.8, {px: .5, click: true}); tl.go(fc, 5.8, {px: .5, py: .4}); tl.mark(fc, 6.1);
  const body = [h('div', 'lc-mcs', cards), h('div', 'lc-cd', [h('div', 'lc-ct', [ttl]), h('div', 'lc-cw', [ca, cb])]), fc];
  return wrap([gb('chart', body, 'Hiệu suất'), callout(sc.callout, tl, sc.callAt ?? 7, CALL)]);
}

/* ---------- a report by area: 25 points around the shop, coloured by the position found there; popups tell what a point means ---------- */
export function lcGrid(sc, tl) {
  const G = P.grid, flat = G.ranks.flat(), cnt = (a, b) => flat.filter(v => v >= a && v <= b).length;
  const avg = (flat.reduce((a, b) => a + b, 0) / flat.length).toFixed(1).replace('.', ',');
  const tone = v => (v <= 3 ? 'lc-g1' : v <= 7 ? 'lc-g2' : 'lc-g3');
  const dots = G.ranks.map((row, r) => row.map((v, c) => h('span', 'lc-gd ' + tone(v) + (r === 2 && c === 2 ? ' lc-gc' : ''), String(v))));
  const km = (r, c) => (Math.hypot(r - 2, c - 2) * G.step).toFixed(1).replace('.', ',');
  const pos = i => 6 + (i + .5) / 5 * 88;
  const tip = (r, c, text, t, off) => {
    const x = c >= 3 ? `right:${(100 - pos(c) + 3).toFixed(1)}%` : `left:${(pos(c) + 3).toFixed(1)}%`, y = r >= 3 ? `bottom:${(100 - pos(r) + 4).toFixed(1)}%` : `top:${(pos(r) + 4).toFixed(1)}%`;
    const n = tl.at(h('div', 'lc-tp', text, {style: x + ';' + y}), t); if (off) tl.on(n, off, 'lc-out'); return n;
  };
  const t1 = tip(2, 2, `Ngay tại cửa hàng · hạng ${G.ranks[2][2]}`, 2.3, 4.3);
  const t2 = tip(4, 4, `Cách cửa hàng ${km(4, 4)} km · hạng ${G.ranks[4][4]}`, 4.6, 6.4);
  const t3 = tip(0, 4, `Cách cửa hàng ${km(0, 4)} km · hạng ${G.ranks[0][4]}`, 6.6);
  const map = h('div', 'lc-map lc-gm', [h('div', 'lc-gg', dots), t1, t2, t3]);
  const side = h('div', 'lc-gs', [
    h('div', 'lc-gk', [['lc-g1', 'Hạng 1–3', cnt(1, 3)], ['lc-g2', 'Hạng 4–7', cnt(4, 7)], ['lc-g3', 'Hạng 8 trở xuống', cnt(8, 99)]].map(([c, l, n]) => tl.at(h('div', 'lc-gl', [h('i', 'lc-gd lc-gx ' + c), h('span', 'lc-gt', l), h('b', 'lc-gv', `${n}/25 điểm`)]), .6 + n * .02))),
    tl.at(h('div', 'lc-ga', [h('span', 'lc-gt', 'Hạng trung bình'), h('span', 'lc-big', avg)]), 1.4),
    h('div', 'lc-nt', 'Số liệu mẫu từ 25 điểm đo quanh cửa hàng. Thứ hạng thay đổi theo người tìm, thiết bị và thời gian, nên đọc theo vùng, không theo một điểm.')]);
  tl.go(dots[2][2], 2.2, {click: true}); tl.go(dots[4][4], 4.5, {click: true}); tl.go(dots[0][4], 6.5, {click: true});
  const pg = h('div', 'at lc-pg lc-gr', [
    h('div', 'lc-rtp', [h('i', 'lc-lg2', [ai('chart')]), h('span', 'lc-rtt', 'Vị trí hiển thị theo khu vực'), h('span', 'lc-sp1'), h('span', 'lc-cp', `Từ khóa: ${G.term}`)]),
    h('div', 'lc-gb', [map, side])]);
  return wrap([chrome('lookerstudio.google.com/reporting', pg, 'lc-win', 'Looker Studio'), callout(sc.callout, tl, sc.callAt ?? 7, CALL)]);
}

export const mocks = {lcMaps, lcProfile, lcCheck, lcHours, lcDesc, lcNap, lcReviews, lcInvite, lcStore, lcPhotos, lcPerf, lcGrid};
