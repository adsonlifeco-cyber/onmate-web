// Film kit "entity": the screens of the entity SEO video: the results for the brand name (three places, three ways of writing it), the map of the places that speak about the brand, the ways the name
// is written (a sheet), the mentions of the brand on other websites, the same facts in four places (a sheet), an article that writes the name wrong with the mail to the editor, the standard facts
// (a document), the work table, the structured data of the organisation (a code editor), the results after the facts are in line, an AI tool asked about the shop and the repeated check.
// Sample data from SEO_SAMPLE.entity of film-universe.js; nothing here promises a ranking, a panel or an answer: the platforms decide. Prefix en-.
import {h, callout} from '../film-kit.js';
import {chrome, wrap} from './core.js';
import {ai} from './atoms.js';
import {gdoc, gwalk, gchip, gres, gserp} from './gdocs.js';
import {SEO_SAMPLE} from '../film-universe.js';

export const deps = ['gdocs', 'atoms'];

const S = SEO_SAMPLE, E = S.entity;
const CALL = {right: '24px', bottom: '22px'};
const win = (url, body, tab) => chrome(url, h('div', 'at en-pg', body), 'en-win', tab);
const sum = a => a.reduce((x, y) => x + y, 0);
const head = (title, cap, ...more) => h('div', 'en-hd', [h('b', 0, title), h('span', 'en-hc', cap), h('span', 'en-sf'), more]);

// a small label stuck to the header of a result
const pin = (r, text, tone) => { const e = h('em', 'en-pt ' + tone, text); r.n.querySelector('.gd-rh').insertBefore(e, r.n.querySelector('.gd-dt')); return e; };

/* ---------- the situation: the results for the brand name, one shop written three ways ---------- */
export function enNow(sc, tl) {
  const B = E.serp.before, rs = B.map(r => gres({name: r[0], url: r[1], title: r[2], desc: r[3]}, 'en-r'));
  const pins = [pin(rs[0], 'Từ năm 2022', 'ok'), pin(rs[1], 'Từ năm 2021', 'warn'), pin(rs[2], '“Nha Thom”', 'warn')];
  const note = h('div', 'en-sum', [ai('warn'), h('b', 0, 'Một cửa hàng, hai năm bắt đầu, hai cách viết tên'), h('span', 0, '· khó biết đâu là bản đúng')]);
  const s = gserp({query: '', tab: 0, count: E.serp.count}, [rs.map(r => r.n), note]);
  tl.type(s.q, E.serp.query, .3, .8);
  rs.forEach((r, i) => tl.at(r.n, 1 + i * .4));
  tl.at(note, 4.6);
  tl.go(pins[1], 2.9, {px: .4}); tl.mark(rs[1].n, 3); tl.on(rs[1].n, 3.8, 'off');
  tl.go(pins[2], 3.9, {px: .4}); tl.mark(rs[2].n, 4); tl.on(rs[2].n, 4.8, 'off');
  tl.go(note, 5.2, {px: .4});
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 5.8, CALL)]);
}

/* ---------- the map of the brand: three groups of places and what each one says ---------- */
export function enMap(sc, tl) {
  const M = E.map, all = sum(M.map(g => g[1].length)), bad = sum(M.map(g => g[1].filter(p => p[1] !== 'ok').length));
  const brand = tl.at(h('div', 'en-bn', [h('i', 'en-bl', 'N'), h('div', 'en-bt', [h('b', 0, 'Nhà Thơm (mẫu)'), h('span', 0, 'Thương hiệu · ' + S.site)])]), .3);
  const todo = [E.sync[1][1], E.sync[0][1], E.sync[2][1]], places = [];
  const cols = M.map(([name, list], g) => h('div', 'en-gc', [h('span', 'en-fl', name), list.map(([pl, st, nt], i) => {
    const n = tl.at(h('div', 'en-pl ' + st, [h('i', 'en-dot'), h('div', 'en-pb', [h('b', 0, pl), h('span', 0, nt)])]), .9 + g * .4 + i * .2);
    places.push(n); return n;
  })]));
  const dtl = h('span', 0); tl.swap(dtl, [{t: -1, text: 'Chọn một nơi để xem việc cần làm'}, {t: 3.3, text: todo[0]}, {t: 4.6, text: todo[1]}, {t: 5.9, text: todo[2]}]);
  const strip = tl.at(h('div', 'en-dtl', [ai('right'), dtl]), 2.7);
  // the places in the order of the cursor: the data of the organisation, the social page, the press
  const pick = [places[1], places[2], places[4]];
  pick.forEach((p, k) => { const t = [3.2, 4.5, 5.8][k]; tl.go(p, t - .1, {px: .3, click: true}); tl.on(p, t, 'cur'); if (k) tl.on(pick[k - 1], t - .1, 'off'); });
  tl.go(brand, .7, {px: .4});
  const tile = (n, l, cls, at) => tl.at(h('div', 'en-tl ' + cls, [h('b', 0, String(n)), h('span', 0, l)]), at);
  const tiles = h('div', 'en-tls bt', [tile(all - bad, 'nơi đúng và đủ', '', 1.9), tile(bad, 'nơi cần xem', 'w', 2.1), tile(E.mentions.total, 'lượt nhắc, xem ở bước sau', '', 2.3)]);
  return wrap([win('quantri.' + S.site + ' › seo › thuong-hieu', [head('Bản đồ thương hiệu', `${all} nơi · ${bad} cần xem`), brand, h('div', 'en-gs', cols), strip, tiles], 'Bản đồ thương hiệu'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- the ways the name is written on the web: a sheet, 48 mentions in all ---------- */
export function enNames(sc, tl) {
  const N = E.names, total = sum(N.map(n => n[1]));
  const rows = [...N.map(n => [n[0], String(n[1]), n[2], n[3]]), ['Tổng', String(total), '', '']];
  const st = (t, r, c, fx) => ({t, r, c, ref: 'ABCD'[c] + (r + 2), fx: fx ?? rows[r][c]});
  const s = gwalk({name: 'Cách viết tên Nhà Thơm trên mạng', tabs: ['Tên viết', 'Ghi chú'], head: ['Cách viết', 'Số lần', 'Ở đâu', 'Việc cần làm'],
    w: ['128px', '46px', '116px', 'minmax(0,1fr)'], r: [], rows, total: 9}, tl, [st(1.9, 0, 0), st(3.2, 2, 3), st(4.5, 4, 3), st(5.8, 5, 1, '=SUM(B2:B6)')]);
  s.grid.classList.add('en-wr');
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- who mentions the brand: 48 mentions, 19 with a link, 3 to look at ---------- */
export function enMentions(sc, tl) {
  const M = E.mentions, REVIEW = new Set(['Cảm ơn, nhờ gắn link', 'Nhờ sửa tên', 'Kiểm tra']);
  const tile = (n, l, cls, at) => tl.at(h('div', 'en-tl ' + cls, [h('b', 0, String(n)), h('span', 0, l)]), at);
  const tiles = h('div', 'en-tls', [tile(M.total, 'lượt nhắc đến', '', .3), tile(M.withLink, 'có kèm link', '', .5), tile(M.review, 'cần xem', 'w', .7)]);
  const tabs = [['Tất cả', M.total], ['Có link', M.withLink], ['Cần xem', M.review]].map(([t, n], i) => h('span', 'en-tb' + (i ? '' : ' on'), `${t} ${n}`));
  const rows = M.rows.map((r, i) => {
    const row = h('div', 'en-mr', [h('code', 'en-tc', r[0]), h('span', 'en-nm' + (r[1] === 'Nhà Thơm' ? '' : ' bad'), r[1]), gchip(r[2], r[2] === 'Có' ? 'ok' : 'muted'), h('span', 'en-fx', r[3])]);
    if (!REVIEW.has(r[3])) tl.on(row, 3.3, 'dim');
    return tl.at(row, 1.1 + i * .22);
  });
  const th = tl.at(h('div', 'en-mr hd', ['Website', 'Cách viết tên', 'Link', 'Việc cần làm'].map(x => h('span', 0, x))), .9);
  tl.on(tabs[0], 3.1, 'off'); tl.on(tabs[2], 3.1, 'go');
  tl.go(tiles.children[2], .9, {px: .4}); tl.go(tabs[2], 3, {click: true});
  tl.go(rows[3], 4.4, {px: .3}); tl.mark(rows[3], 4.5); tl.on(rows[3], 5.4, 'off');
  tl.go(rows[4], 5.5, {px: .3}); tl.mark(rows[4], 5.6);
  return wrap([win('quantri.' + S.site + ' › seo › nhac-den', [head('Ai đang nhắc đến Nhà Thơm', 'Quét 5 thg 10, 2026'), tiles, h('div', 'en-tbs', tabs), th, rows, tl.at(h('div', 'en-ft', 'Hiển thị 5 trong 48 lượt nhắc · quét lại mỗi tháng'), 2.2)], 'Nhắc đến thương hiệu'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- the same facts in four places: where one place says something else it is marked ---------- */
export function enCross(sc, tl) {
  const C = E.cross, rows = C.map(r => r.map((v, j) => (j < 2 ? v : gchip(v, v === 'Khớp' ? 'ok' : 'warn'))));
  const st = (t, r, c) => ({t, r, c, ref: 'ABCDEF'[c] + (r + 2), fx: C[r][c]});
  const s = gwalk({name: 'Đối chiếu thông tin thương hiệu', tabs: ['Đối chiếu', 'Ghi chú'], head: ['Thông tin', 'Bản chuẩn', 'Website', 'Mạng xã hội', 'Bản đồ', 'Bài báo'],
    w: ['74px', 'minmax(0,1fr)', '62px', '122px', '60px', '84px'], r: [], rows, total: 9}, tl, [st(1.9, 2, 3), st(3.3, 0, 5), st(4.7, 3, 5), st(6, 1, 3)]);
  s.grid.classList.add('en-wr');
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.8, CALL)]);
}

/* ---------- an article that writes the name wrong, and the mail to the editor ---------- */
export function enPage(sc, tl) {
  const P = E.page, split = s => { const i = s.indexOf(P.wrong); return [s.slice(0, i), h('mark', 'en-mk', P.wrong), s.slice(i + P.wrong.length)]; };
  const t = split(P.title), p1 = split(P.text[0]);
  const title = tl.at(h('div', 'en-at', t), .4), pa = tl.at(h('p', 'en-ap', p1), .8), pb = tl.at(h('p', 'en-ap', P.text[1]), 1.1);
  const ph = tl.at(h('div', 'en-ph', [h('b'), h('em'), h('span', 0, 'Ảnh minh họa')]), 1.4);
  const site = h('div', 'en-nh', [h('b', 0, P.site.replace(' (mẫu)', '')), h('span', 0, 'Đời sống'), h('span', 0, 'Kinh tế'), h('span', 0, 'Gia đình')]);
  const body = h('div', 'en-cb'); tl.type(body, P.ask, 3.2, 2.2);
  const send = h('span', 'en-sb', 'Gửi'), mail = 'toasoan@tintuc-xanh.example';
  const compose = tl.at(h('div', 'en-cp', [h('div', 'en-ch', [h('b', 0, 'Thư mới'), ai('x')]), h('div', 'en-cf', [h('span', 0, 'Đến'), h('b', 0, mail)]),
    h('div', 'en-cf', [h('span', 0, 'Chủ đề'), h('b', 0, 'Nhờ sửa tên cửa hàng trong bài')]), body, h('div', 'en-cft', [send])]), 2.8);
  const toast = tl.at(h('div', 'en-ts', [ai('ok'), h('span', 0, 'Đã gửi thư cho tòa soạn')]), 6.2);
  const w1 = title.querySelector('.en-mk'), w2 = pa.querySelector('.en-mk');
  tl.on(w1, 1.8, 'flag'); tl.on(w2, 2.3, 'flag');
  tl.go(w1, 1.7, {px: .4}); tl.go(w2, 2.2, {px: .4}); tl.go(body, 4.3, {px: .3}); tl.go(send, 5.9, {click: true}); tl.on(send, 6, 'press');
  return wrap([win(P.url, [site, h('div', 'en-art', [title, pa, pb, ph]), compose, toast], 'Bài viết'), callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the standard facts: one version every place copies from ---------- */
export function enFacts(sc, tl) {
  const F = E.facts;
  const rows = F.map((f, i) => tl.at(h('div', 'en-fr', [h('b', 0, f[0]), h('span', 'en-fv', f[1]), gchip(f[2], 'muted')]), .6 + i * .28));
  const ok = tl.at(h('div', 'en-sum ok', [ai('ok'), h('b', 0, 'Bản chuẩn đã được chủ cửa hàng xác nhận'), h('span', 0, '· mọi nơi viết theo bảng này')]), 5.8);
  const top = h('div', 'en-dh', [h('b', 'en-dt', 'Thông tin chuẩn của Nhà Thơm'), h('span', 'en-ds', 'Một bản duy nhất để website, mạng xã hội và hồ sơ bản đồ viết theo')]);
  tl.go(rows[2], 3.4, {px: .4}); tl.mark(rows[2], 3.5); tl.on(rows[2], 4.5, 'off');
  tl.go(rows[7], 4.6, {px: .4}); tl.mark(rows[7], 4.7); tl.on(rows[7], 5.6, 'off');
  tl.go(ok, 6, {px: .4});
  return wrap([gdoc({name: 'Thông tin chuẩn thương hiệu', url: 'docs.google.com/document', title: 'Google Tài liệu'}, [top, rows, ok]), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- the work: each place, what to change, who does it and where it stands ---------- */
export function enSync(sc, tl) {
  const Y = E.sync, TONE = {'Đã đổi': 'ok', 'Đã gửi': 'info', 'Đang làm': 'warn', 'Đang xem': 'warn', 'Không cần': 'muted'}, cnt = {};
  Y.forEach(r => { cnt[r[3]] = (cnt[r[3]] || 0) + 1; });
  const chips = Object.entries(cnt).map(([k, n]) => {
    const c = h('span', 'en-cs ' + TONE[k], `${k} ${n}`);
    if (k === 'Đã gửi') tl.swap(c, [{t: -1, text: `${k} ${n}`}, {t: 4.7, text: `${k} ${n + 1}`}]);
    if (k === 'Đang làm') tl.swap(c, [{t: -1, text: `${k} ${n}`}, {t: 4.7, text: `${k} ${n - 1}`}]);
    return c;
  });
  let sent = null;
  const rows = Y.map((r, i) => {
    const chip = gchip(r[3], TONE[r[3]]);
    if (r[3] === 'Đang làm') { sent = chip; tl.swap(chip, [{t: -1, text: 'Đang làm'}, {t: 4.7, text: 'Đã gửi'}]); tl.on(chip, 4.7, 'up'); }
    return tl.at(h('div', 'en-sy', [h('b', 0, r[0]), h('span', 'en-sw', r[1]), h('span', 'en-who', r[2]), chip]), .9 + i * .25);
  });
  const prog = tl.at(h('div', 'en-ft'), 2.4); tl.swap(prog, [{t: -1, text: 'Tiến độ: 3 trên 6 nơi đã đổi hoặc đã gửi yêu cầu'}, {t: 4.7, text: 'Tiến độ: 4 trên 6 nơi đã đổi hoặc đã gửi yêu cầu'}]);
  const th = tl.at(h('div', 'en-sy hd', ['Nơi cần đổi', 'Việc cần làm', 'Người làm', 'Trạng thái'].map(x => h('span', 0, x))), .7);
  tl.go(rows[0], 1.9, {px: .3}); tl.go(rows[2], 3, {px: .3}); tl.mark(rows[2], 3.1); tl.on(rows[2], 4, 'off');
  tl.go(sent, 4.6, {click: true}); tl.go(rows[5], 5.7, {px: .3}); tl.mark(rows[5], 5.8);
  return wrap([win('quantri.' + S.site + ' › seo › dong-bo', [head('Đồng bộ thông tin', `${Y.length} nơi · làm từng nơi một`), tl.at(h('div', 'en-cw', chips), .3), th, rows, prog], 'Đồng bộ thông tin'), callout(sc.callout, tl, sc.callAt ?? 6.6, CALL)]);
}

/* ---------- the structured data of the organisation: a code editor, the lines of sameAs are new ---------- */
export function enSchema(sc, tl) {
  const L = E.schema, NEW = [7, 8, 9, 10];
  const line = (s, i) => {
    const m = s.match(/^(\s*)("[^"]+")(: )(.*)$/), v = m ? m[4] : '', kids = m ? [m[1], h('i', 'k', m[2]), m[3], v.startsWith('"') ? h('i', 's', v) : v] : (/^\s*"/.test(s) ? [s.match(/^\s*/)[0], h('i', 's', s.trim())] : [s]);
    const n = h('div', 'en-ln' + (NEW.includes(i) ? ' add' : ''), [h('i', 'en-n', String(i + 1)), h('span', 'en-cd', kids)]);
    return NEW.includes(i) ? tl.at(n, 2.4 + (i - 7) * .35) : tl.at(n, .4 + i * .1);
  };
  const lines = L.map(line);
  const run = h('span', 'en-bt', [ai('search'), 'Kiểm tra']); tl.on(run, 5.5, 'press');
  const bar = h('div', 'en-eb', [h('span', 'en-tab', 'head.html'), h('span', 'en-sf'), run, h('span', 'en-bt alt', 'Lưu')]);
  const res = tl.at(h('div', 'en-rp', [ai('ok'), h('b', 0, 'Organization'), h('span', 0, '1 mục hợp lệ · 0 cảnh báo'), gchip('Hợp lệ', 'ok')]), 6);
  tl.mark(lines[7], 3.4); tl.on(lines[7], 4.3, 'off');
  tl.go(lines[7], 3.3, {px: .5}); tl.go(lines[9], 4.5, {px: .5}); tl.go(run, 5.3, {click: true}); tl.go(res, 6.3, {px: .4});
  return wrap([win('quantri.' + S.site + ' › website › ma-nhung', [head('Dữ liệu về tổ chức', 'Mã nhúng trong <head>, để máy đọc hiểu'), bar, h('div', 'en-ed', lines), res], 'Mã nhúng'), callout(sc.callout, tl, sc.callAt ?? 6.7, CALL)]);
}

/* ---------- the results after the facts are in line: the three results agree, a panel may appear ---------- */
export function enSerp(sc, tl) {
  const A = E.serp.after, K = E.serp.panel, rs = A.map(r => gres({name: r[0], url: r[1], title: r[2], desc: r[3]}, 'en-r'));
  const s = gserp({query: '', tab: 0, count: E.serp.count}, rs.map(r => r.n));
  s.page.classList.add('en-sp');
  s.page.appendChild(h('span', 'en-tag', 'Sau khi đồng bộ'));
  const kp = tl.at(h('div', 'en-kp', [h('div', 'en-kb', [h('i', 'en-kl', 'N')]), h('div', 'en-kh', [h('b', 0, K.name), h('span', 0, K.kind)]), h('p', 'en-kd', K.desc),
    K.rows.map(r => h('div', 'en-kr', [h('b', 0, r[0] + ': '), r[1]])), h('div', 'en-ks', ['Website', 'Facebook', 'Bản đồ'].map(x => h('i', 0, x)))]), 5.2);
  s.page.appendChild(kp);
  tl.type(s.q, E.serp.query, .3, .8);
  rs.forEach((r, i) => tl.at(r.n, 1 + i * .4));
  tl.go(rs[1].desc, 2.9, {px: .4}); tl.mark(rs[1].desc, 3); tl.on(rs[1].desc, 3.9, 'off');
  tl.go(rs[2].title, 4, {px: .4}); tl.mark(rs[2].title, 4.1); tl.on(rs[2].title, 5, 'off');
  tl.go(kp, 5.6, {px: .5});
  return wrap([s.win, callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

/* ---------- an AI tool asked about the shop: the answer before and after the facts agree ---------- */
export function enAI(sc, tl) {
  const Q = E.ai;
  const q = tl.at(h('div', 'en-qb', Q.q), .4);
  const a1 = tl.at(h('div', 'en-ab'), .8); tl.type(a1, Q.before, .9, 2.5);
  const src = tl.at(h('div', 'en-src', [h('span', 0, 'Nguồn'), Q.sources.map(x => h('code', 'en-sc', x))]), 3.5);
  const regen = tl.at(h('span', 'en-rg', [ai('sync'), 'Trả lời lại']), 3.7);
  const dv = tl.at(h('div', 'en-dv', [h('i'), h('span', 0, 'Sau khi thông tin đã được đồng bộ'), h('i')]), 4.5);
  const a2 = tl.at(h('div', 'en-ab ok'), 5.1); tl.type(a2, Q.after, 5.2, 1.5);
  const ok = tl.at(h('div', 'en-sum ok', [ai('ok'), h('span', 0, 'Các nguồn nói cùng một thông tin')]), 6.9);
  tl.on(regen, 4.8, 'press');
  tl.go(a1, 1.8, {px: .3}); tl.go(src, 3.7, {px: .3}); tl.go(regen, 4.4, {click: true}); tl.go(a2, 5.9, {px: .3});
  const top = h('div', 'en-ah', [h('i', 'en-al'), h('b', 0, 'Trợ lý AI'), h('span', 0, 'Dựng lại một công cụ AI bất kỳ')]);
  const inp = h('div', 'en-inp', [h('span', 0, 'Hỏi bất cứ điều gì'), ai('right')]);
  return wrap([win('trolyai.example/hoi', [top, h('div', 'en-cht', [q, a1, src, regen, dv, a2, ok]), inp], 'Trợ lý AI'), callout(sc.callout, tl, sc.callAt ?? 7.2, CALL)]);
}

/* ---------- the check to repeat: the groups, how many items match the standard and how many were confirmed again ---------- */
export function enWatch(sc, tl) {
  const W = E.watch, tot = [sum(W.map(r => r[1])), sum(W.map(r => r[2])), sum(W.map(r => r[3]))];
  const line = (name, a, b, c, cls) => h('div', 'en-wl ' + cls, [h('b', 0, name), h('span', 'en-wn', String(a)),
    h('span', 'en-bar', [h('b', 'f', null, {style: `--w:${b / a * 100}%`}), h('b', 'c', null, {style: `--w:${c / a * 100}%`})]), h('span', 'en-wt', [h('b', 0, `${b}/${a}`), ` khớp · ${c} xác nhận lại`])]);
  const rows = W.map((r, i) => tl.at(line(r[0], r[1], r[2], r[3], ''), .7 + i * .25));
  const total = tl.at(line('Tổng', tot[0], tot[1], tot[2], 'tt'), 2.1);
  const th = tl.at(h('div', 'en-wl hd', ['Nhóm', 'Mục', 'Mức khớp bản chuẩn', 'Khớp · xác nhận lại'].map(x => h('span', 0, x))), .5);
  const sw = h('span', 'en-sw2', [h('i')]); tl.on(sw, 5.7, 'on');
  const rem = tl.at(h('div', 'en-rm', [h('span', 0, 'Kiểm tra mỗi tháng · lần kế tiếp 5 thg 11'), h('span', 'en-sf'), h('span', 0, 'Nhắc khi có nơi viết sai tên'), sw]), 3.4);
  tl.go(total, 2.6, {px: .4}); tl.go(rows[3], 3.7, {px: .4}); tl.mark(rows[3], 3.8); tl.on(rows[3], 4.9, 'off');
  tl.go(sw, 5.6, {click: true});
  return wrap([win('quantri.' + S.site + ' › seo › theo-doi', [head('Theo dõi thương hiệu', 'Bản chuẩn · 4 nhóm'), th, rows, total, tl.at(h('div', 'en-lg', [h('i', 'f'), 'Khớp bản chuẩn', h('i', 'c'), 'Đã xác nhận lại']), 2.4), rem], 'Theo dõi'), callout(sc.callout, tl, sc.callAt ?? 6.4, CALL)]);
}

export const mocks = {enNow, enMap, enNames, enMentions, enCross, enPage, enFacts, enSync, enSchema, enSerp, enAI, enWatch};
