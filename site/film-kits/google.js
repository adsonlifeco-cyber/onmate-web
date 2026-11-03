// Film kit "google": Google search, Shopping, Discover, YouTube, Google Play and the Google Ads console, re-created in code. All data is
// sample data ("Nhà Thơm" is a made-up brand) and every window carries a "dữ liệu mẫu" badge. The names and look-alike marks belong to their
// owners; this is an illustration, not the real product.
import {h, html, jar, nf, vnd, pct, callout} from '../film-kit.js';
import {ico, brand, chrome, handset, initials, wrap, P} from './core.js';

export const deps = [];

// the counter lives on globalThis: a kit that imports this file by its bare path gets a second module instance next to the one the loader fetched (?v=)
// the Google-style microphone: four colour bands over one glyph
const gmic = () => { const id = 'pfm' + (globalThis.__pfm = (globalThis.__pfm || 0) + 1); return html(`<svg class="pf-i pf-gm" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset=".36" stop-color="#4285f4"/><stop offset=".36" stop-color="#ea4335"/><stop offset=".58" stop-color="#ea4335"/><stop offset=".58" stop-color="#fbbc05"/><stop offset=".8" stop-color="#fbbc05"/><stop offset=".8" stop-color="#34a853"/></linearGradient></defs><path fill="url(#${id})" d="${P.mic}"/></svg>`); };
export const glogo = cls => h('span', 'pf-glogo ' + (cls || ''), [...'Google'].map((c, i) => h('i', 'c' + i, c)));
export const ytlogo = () => h('span', 'pf-ytl', [html('<svg viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" rx="6" fill="#f00"/><path d="M11 5.5v9l8-4.5z" fill="#fff"/></svg>'), h('b', 0, 'YouTube')]);
export const adslogo = () => html('<svg class="pf-adsl" viewBox="0 0 40 40" aria-hidden="true"><path d="M13 7l13 22" stroke="#4285f4" stroke-width="9" stroke-linecap="round"/><path d="M27 7L14 29" stroke="#fbbc04" stroke-width="9" stroke-linecap="round" opacity=".001"/><path d="M22 8l-13 23" stroke="#fbbc04" stroke-width="9" stroke-linecap="round"/><circle cx="29" cy="31" r="5.5" fill="#34a853"/></svg>');

/* ---------- Google search ---------- */
const TABS = ['Tất cả', 'Hình ảnh', 'Mua sắm', 'Video', 'Tin tức', 'Thêm'];
const searchBox = (inner, cls = '') => h('div', 'pf-sbox ' + cls, [ico('search', 'pf-mag'), h('span', 'pf-q', inner), h('span', 'pf-sic', [gmic(), ico('lens', 'pf-gl2')])]);
export const gHead = (query, tab) => h('div', 'pf-gh', [
  h('div', 'pf-ghr', [glogo('s'), searchBox(query), h('b', 'pf-signin', 'Đăng nhập')]),
  h('div', 'pf-gtabs', [...TABS.map(t => h('span', t === tab ? 'on' : '', t)), h('span', 'tools', 'Công cụ')])
]);
export const gAd = (a, tl, t, withLinks = true) => {
  const n = h('div', 'pf-g pf-ad', [
    h('div', 'pf-adl', 'Được tài trợ'),
    h('div', 'pf-gs', [h('i', 'pf-gf', initials(a.n || 'Nhà Thơm')), h('div', 0, [h('span', 'pf-gn', a.n || 'Nhà Thơm (mẫu)'), h('span', 'pf-gu', 'https://' + a.u)]), ico('more', 'pf-gm3')]),
    h('div', 'pf-gt', a.t), h('p', 'pf-gd', a.s),
    withLinks && a.links ? h('div', 'pf-gl', a.links.map(l => h('span', 0, l))) : null
  ]);
  return t == null ? n : tl.at(n, t);
};
export const gOrg = (r, tl, t) => {
  const [dom, ...path] = r.u.split(' › '), name = r.n || dom.split('.')[0].replace(/^./, c => c.toUpperCase());
  return tl.at(h('div', 'pf-g', [h('div', 'pf-gs', [h('i', 'pf-gf grey', initials(name)), h('div', 0, [h('span', 'pf-gn', name), h('span', 'pf-gu', ['https://' + dom, path.length ? ' › ' + path.join(' › ') : ''])]), ico('more', 'pf-gm3')]), h('div', 'pf-gt', r.t), h('p', 'pf-gd', r.s)]), t);
};
// google.com -> type the query -> suggestions -> results
export function searchFlow(sc, tl) {
  const q = sc.query || '', input = h('span', 'pf-typed'), box = h('div', 'pf-sbox big', [ico('search', 'pf-mag'), input, h('span', 'pf-sic', [gmic(), ico('lens', 'pf-gl2')])]);
  const dur = Math.max(1.2, q.length * .09), t1 = 1.0, tType = t1 + dur, tGo = tType + .9;
  const sug = (sc.suggest || []).map(s => h('li', 0, [ico('search'), h('span', 0, [q, h('b', 0, s.startsWith(q) ? s.slice(q.length) : ' ' + s)])]));
  const list = tl.on(h('ul', 'pf-sug', [...sug]), t1 + dur * .55);
  tl.on(list, tGo, 'gone');
  const home = h('div', 'pf-home', [
    h('div', 'pf-ht', [h('span', 0, 'Gmail'), h('span', 0, 'Hình ảnh'), ico('menu', 'pf-ap'), h('b', 'pf-signin', 'Đăng nhập')]),
    h('div', 'pf-hm', [glogo('big'), h('div', 'pf-hbox', [box, list]), h('div', 'pf-hbtn', [h('b', 0, 'Tìm trên Google'), h('b', 0, 'Xem trang đầu tiên tìm được')])])
  ]);
  tl.go(box, .4, {click: true, px: .35});
  tl.type(input, q, t1, dur);
  tl.on(box, t1, 'focus');
  tl.on(home, tGo, 'gone');
  const t0 = tGo + .3;
  const res = h('div', 'pf-res', [gHead(q, 'Tất cả'), h('div', 'pf-gbody', [tl.at(h('div', 'pf-stat', 'Khoảng 4.870.000 kết quả (0,41 giây)'), t0), ...(sc.results || []).map((r, i) => r.ad ? gAd(r, tl, t0 + .2 + i * .55) : gOrg(r, tl, t0 + .2 + i * .55))])]);
  tl.on(res, tGo);
  return wrap([chrome('google.com', [home, res], 'g', 'Google')]);
}
export function serp(sc, tl) {
  const a = sc.ad;
  const ad = gAd(a, tl, .4), org = (sc.organic || []).map((r, i) => gOrg(r, tl, 1.1 + i * .4));
  tl.go(ad, 1.9, {px: .62, py: .3});
  tl.mark(ad, 2.3);
  return wrap([chrome('google.com/search?q=' + sc.query.replace(/ /g, '+'), h('div', 'pf-res on', [gHead(sc.query, 'Tất cả'), h('div', 'pf-gbody', [h('div', 'pf-stat', 'Khoảng 4.870.000 kết quả (0,41 giây)'), ad, ...org])]), 'g', sc.query + ' - Google Tìm kiếm'), callout(sc.callout, tl, 2.6, {right: '40px', bottom: '40px'})]);
}
export function shopping(sc, tl) {
  const cards = sc.items.map((it, i) => {
    const c = tl.at(h('div', 'pf-pc', [h('div', 'pf-pimg', [jar(24 + i * 34)]), h('div', 'pf-pp', it.p), h('div', 'pf-pn', it.n), h('div', 'pf-ps2', it.s || 'Nhà Thơm (mẫu)'), h('div', 'pf-adl s', 'Được tài trợ')]), .3 + i * .35);
    tl.go(c, 1.7 + i * .85, {py: .45}); tl.mark(c, 1.7 + i * .85);
    return c;
  });
  const chips = ['Tất cả bộ lọc', 'Quà tặng', 'Hương nhài', 'Sáp đậu nành', 'Giá'];
  return wrap([chrome('google.com/search?q=' + sc.query.replace(/ /g, '+') + '&tbm=shop', h('div', 'pf-res on', [gHead(sc.query, 'Mua sắm'), h('div', 'pf-gbody wide', [h('div', 'pf-chips', chips.map((c, i) => h('span', i ? '' : 'first', c))), h('div', 'pf-shead', ['Sản phẩm được tài trợ', h('em', 0, 'Giá minh hoạ')]), h('div', 'pf-pgrid', cards)])]), 'g', sc.query + ' - Mua sắm'), callout(sc.callout, tl, 1.4, {right: '36px', bottom: '34px'})]);
}

/* ---------- Discover in the Google app ---------- */
export function discover(sc, tl) {
  const btn = h('b', 'pf-dcta', sc.btn || 'Tìm hiểu thêm');
  const src = (n, extra) => h('div', 'pf-dsrc', [h('i', 'pf-gf grey', initials(n)), h('span', 0, [n, extra ? h('em', 0, extra) : null]), ico('more', 'pf-gm3')]);
  const feed = h('div', 'pf-feed', [
    h('div', 'pf-dc', [h('div', 'pf-dimg g1'), h('b', 'pf-dt', 'Ý tưởng tạo góc đọc sách ấm cúng trong phòng ngủ'), src('Không Gian Sống', ' · 2 giờ')]),
    h('div', 'pf-dc ad', [h('div', 'pf-dimg ad', [jar(36)]), h('b', 'pf-dt', sc.card.t), h('p', 'pf-dp', sc.card.s), h('div', 'pf-dsrc', [h('i', 'pf-gf', 'NT'), h('span', 0, ['Nhà Thơm (mẫu)', h('em', 0, ' · Được tài trợ')]), ico('more', 'pf-gm3')]), btn]),
    h('div', 'pf-dc', [h('div', 'pf-dimg g2'), h('b', 'pf-dt', 'Mẹo giữ nhà thông thoáng khi trời nồm'), src('Mẹo Vặt Mỗi Ngày', ' · 5 giờ')])
  ]);
  tl.on(feed, 1.2, 'scrolled');
  tl.go(btn, 3.6, {click: true, dy: -92});
  tl.on(btn, 3.9, 'hl');
  const screen = h('div', 'pf-app', [
    h('div', 'pf-ah', [glogo('m'), h('div', 'pf-sbox m', [ico('search', 'pf-mag'), h('span', 'pf-q', 'Tìm kiếm hoặc nhập URL'), gmic()])]),
    h('div', 'pf-atabs', [h('span', 'on', sc.head || 'Dành cho bạn'), h('span', 0, 'Đang theo dõi'), h('span', 0, 'Thể thao')]),
    h('div', 'pf-feedw', [feed])
  ]);
  return wrap([handset(screen, 'center'), callout(sc.callout, tl, 2.4, {left: '24px', top: '84px'})]);
}

/* ---------- YouTube ---------- */
export function video(sc, tl) {
  const from = sc.from || 5, skip = h('div', 'pf-skip', [h('span'), ico('skip')]), list = [];
  for (let i = 0; i < from; i++) list.push({t: 1 + i * .8, text: `Bỏ qua sau ${from - i}`});
  const tEnd = 1 + from * .8;
  list.unshift({t: 0, text: `Bỏ qua sau ${from}`}); list.push({t: tEnd, text: 'Bỏ qua'});
  tl.swap(skip.firstChild, list);
  tl.on(skip, tEnd, 'ready');
  tl.go(skip, tEnd + .4, {click: true});
  const bar = h('i', 'pf-vp'); bar.style.setProperty('--dur', (tEnd + 1) + 's'); tl.on(bar, .2);
  const player = h('div', 'pf-player', [
    h('div', 'pf-vart', [jar(28)]),
    h('span', 'pf-vbadge', ['Quảng cáo · 1 trên 1 · 0:15']),
    skip,
    h('div', 'pf-vctl', [ico('play'), ico('vol'), h('span', 0, '0:03 / 0:15'), h('i', 'sp'), ico('gear'), ico('full')]),
    h('div', 'pf-vbar', [bar])
  ]);
  const page = h('div', 'pf-yt', [
    h('div', 'pf-yh', [ico('menu', 'pf-ap'), ytlogo(), h('div', 'pf-sbox y', [h('span', 'pf-q', 'Tìm kiếm'), ico('search', 'pf-mag')]), h('i', 'pf-av', 'B')]),
    h('div', 'pf-ym', [player, h('div', 'pf-yinfo', [h('b', 'pf-ytt', sc.title), h('div', 'pf-yrow', [h('i', 'pf-gf', 'NT'), h('div', 0, [h('b', 0, 'Nhà Thơm (mẫu)'), h('small', 0, 'Quảng cáo · nhathom.example')]), h('span', 'pf-ybtn', 'Truy cập trang web')]), h('div', 'pf-ysk', [h('i'), h('i'), h('i')])])])
  ]);
  return wrap([chrome('youtube.com/watch?v=mau', page, 'yt', 'YouTube'), callout(sc.callout, tl, tEnd + 1, {left: '40px', bottom: '34px'})]);
}

/* ---------- Google Play ---------- */
export function app(sc, tl) {
  const btn = h('b', 'pf-pbtn', sc.btn || 'Cài đặt'), prog = h('i', 'pf-pprog'), plw = h('div', 'pf-pplw', [prog]);
  tl.swap(btn, [{t: 0, text: sc.btn || 'Cài đặt'}, {t: 3.4, text: 'Đang cài đặt…'}, {t: 5, text: 'Mở'}]);
  tl.go(btn, 2.6, {click: true}); tl.on(btn, 3.2, 'busy'); tl.on(btn, 5, 'done');
  tl.on(plw, 3.2); tl.on(prog, 3.4);
  const screen = h('div', 'pf-play', [
    h('div', 'pf-plh', [ico('back'), h('span', 'sp'), ico('search'), ico('more')]),
    h('div', 'pf-pla', [h('div', 'pf-pli', [jar(30)]), h('div', 0, [h('b', 'pf-pln', sc.name), h('span', 'pf-pld', 'Nhà Thơm (mẫu)'), h('small', 0, sc.sub)])]),
    h('div', 'pf-plb', [btn, plw]),
    h('div', 'pf-plx', [h('span', 0, [ico('share'), 'Chia sẻ']), h('span', 0, [ico('plus'), 'Thêm vào danh sách mong muốn'])]),
    h('div', 'pf-shots', [jar(20), jar(60), jar(100)]),
    h('div', 'pf-pla2', ['Giới thiệu về ứng dụng này', ico('fwd')])
  ]);
  return wrap([handset(screen, 'center'), callout(sc.callout, tl, 3.4, {right: '40px', bottom: '70px'})]);
}

/* ---------- Google Ads console ---------- */
const NAV = [['home', 'Tổng quan'], ['flag', 'Chiến dịch'], ['target', 'Mục tiêu'], ['tool', 'Công cụ'], ['card', 'Thanh toán']];
export const adsPage = (url, main, nav = 'Chiến dịch') => chrome(url, h('div', 'pf-ga', [
  h('div', 'pf-gtop', [ico('menu'), adslogo(), h('b', 0, 'Google Ads'), h('span', 'sp'), h('span', 'pf-acc', 'Nhà Thơm (mẫu) · 123-456-7890'), h('i', 'pf-av', 'B')]),
  h('div', 'pf-gbod', [h('div', 'pf-grail', NAV.map(([k, t]) => h('span', t === nav ? 'on' : '', [ico(k), h('em', 0, t)]))), h('div', 'pf-gmain', main)])
]), 'ga', 'Google Ads');
const th = (cols) => h('div', 'pf-tr head', cols.map(([t, c]) => h('span', c || '', t)));
const table = rows => h('div', 'pf-tbl', rows);

export function keywords(sc, tl) {
  const kws = sc.kws, n = kws.length, step = 1.45, t0 = .8;
  const sum = kws.reduce((a, k) => ({i: a.i + k.impr, c: a.c + k.clicks, s: a.s + k.clicks * k.cpc}), {i: 0, c: 0, s: 0});
  const dec = k => /chính xác/i.test(k.name) ? `[${k.kw}]` : /cụm/i.test(k.name) ? `"${k.kw}"` : k.kw; // how Google Ads writes the match type
  const rows = kws.map((k, i) => {
    const r = tl.at(h('div', 'pf-tr', [h('span', 'k', dec(k)), h('span', 'm', k.name.replace('Đối sánh ', '')), h('span', 'r', nf(k.clicks)), h('span', 'r', nf(k.impr)), h('span', 'r', pct(k.clicks, k.impr)), h('span', 'r', vnd(k.cpc)), h('span', 'r', vnd(k.clicks * k.cpc))]), t0 + i * step);
    tl.go(r, t0 + i * step + .3, {click: true, px: .2});
    tl.on(r, t0 + i * step + .3, 'sel'); tl.on(r, t0 + (i + 1) * step + .3, 'dim');
    return r;
  });
  const total = tl.at(h('div', 'pf-tr tot', [h('span', 'k', 'Tổng'), h('span', 'm'), h('span', 'r', nf(sum.c)), h('span', 'r', nf(sum.i)), h('span', 'r', pct(sum.c, sum.i)), h('span', 'r', vnd(sum.s / sum.c)), h('span', 'r', vnd(sum.s))]), t0 + n * step);
  const tips = kws.map((k, i) => {
    const tp = h('div', 'pf-tip', [h('b', 0, k.name), h('small', 0, ' · ' + k.desc), h('div', 'ex', [h('em', 0, 'Có thể khớp: '), ...k.ex.map(x => h('span', 0, x))])]);
    tl.on(tp, t0 + i * step + .4); tl.on(tp, t0 + (i + 1) * step + .4, 'off');
    return tp;
  });
  const tipBox = h('div', 'pf-tips', tips);
  tl.on(tipBox, t0 + .4); tl.on(tipBox, t0 + n * step + .4, 'off');
  // second step: search terms report, then one term becomes a negative keyword
  const tB = t0 + n * step + 1.3, tbl = sc.terms, neg = sc.neg;
  const sel = tbl.findIndex(x => x.q === neg.query);
  const trs = tbl.map((x, i) => {
    const r = tl.at(h('div', 'pf-tr' + (i === sel ? ' neg' : ''), [h('i', 'cb'), h('span', 'k', x.q), h('span', 'r', nf(x.clicks)), h('span', 'r', vnd(x.cpc)), h('span', 'r', vnd(x.clicks * x.cpc)), h('span', 'r', String(x.conv))]), tB + .5 + i * .35);
    return r;
  });
  const tSel = tB + .5 + tbl.length * .35 + .5, bar = h('div', 'pf-sbar', [h('span', 0, '1 đã chọn'), h('b', 0, `Thêm làm từ khoá phủ định`)]);
  tl.go(trs[sel].querySelector('.cb'), tSel, {click: true}); tl.on(trs[sel], tSel + .1, 'checked');
  tl.on(bar, tSel + .3); tl.go(bar.lastChild, tSel + 1.2, {click: true}); tl.on(bar.lastChild, tSel + 1.5, 'hl');
  const toast = h('div', 'pf-toast', [h('span', 0, `Đã thêm “${neg.word}” làm từ khoá phủ định`), h('b', 0, 'Hoàn tác')]);
  tl.on(toast, tSel + 1.7); tl.on(trs[sel], tSel + 1.7, 'out');
  const p1 = h('div', 'pf-p p1', [table([th([['Từ khoá tìm kiếm', 'k'], ['Đối sánh', 'm'], ['Nhấp', 'r'], ['Hiển thị', 'r'], ['CTR', 'r'], ['CPC TB', 'r'], ['Chi phí', 'r']]), ...rows, total]), tipBox]);
  const p2 = h('div', 'pf-p p2', [table([th([['', 'cb'], ['Cụm từ tìm kiếm', 'k'], ['Nhấp', 'r'], ['CPC TB', 'r'], ['Chi phí', 'r'], ['Chuyển đổi', 'r']]), ...trs]), bar]);
  const tabs = ['Từ khoá tìm kiếm', 'Cụm từ tìm kiếm', 'Từ khoá phủ định'].map((t, i) => h('span', i ? '' : 'on', t));
  tl.on(tabs[0], tB, 'off'); tl.on(tabs[1], tB, 'on'); tl.go(tabs[1], tB - .3, {click: true});
  const main = h('div', 'pf-kw', [h('div', 'pf-gat', [h('b', 0, 'Từ khoá'), h('span', 'pf-dm', 'Dữ liệu mẫu')]), h('div', 'pf-gtabs2', tabs), h('div', 'pf-ps3', [p1, p2]), toast]);
  tl.on(main, tB, 's2');
  return wrap([adsPage('ads.google.com/aw/keywords', main, 'Chiến dịch')]);
}

export function composer(sc, tl) {
  const [mh, md] = sc.max || [30, 90], speed = .034;
  const pth = sc.heads.map(() => h('span')), pds = sc.descs.map(() => h('span'));
  const pv = h('div', 'pf-pv', [h('div', 'pf-adl', 'Được tài trợ'), h('div', 'pf-gs', [h('i', 'pf-gf', 'NT'), h('div', 0, [h('span', 'pf-gn', 'Nhà Thơm (mẫu)'), h('span', 'pf-gu', 'https://' + sc.url)])]), h('div', 'pf-gt', []), h('p', 'pf-gd', [])]);
  pv.querySelector('.pf-gt').append(...pth.flatMap((s, i) => i ? [h('em', 0, ' | '), s] : [s]));
  pv.querySelector('.pf-gd').append(...pds.flatMap((s, i) => i ? [' ', s] : [s]));
  let t = .6; const rows = [];
  sc.heads.forEach((s, i) => {
    const v = h('span', 'v'), c = h('em', 'cnt', `0/${mh}`), d = Math.max(.9, s.length * speed * 1.5);
    tl.type(v, s, t, d, c, mh); tl.type(pth[i], s, t, d);
    rows.push(h('div', 'pf-fld', [h('small', 0, `Tiêu đề ${i + 1}`), h('div', 'pf-in', [v, c])])); t += d + .3;
  });
  const hint = h('div', 'pf-addrow', [h('span', 0, [ico('plus'), 'Tiêu đề']), h('small', 0, `${sc.heads.length}/15`)]);
  const tDesc = t, drows = [];
  sc.descs.forEach((s, i) => {
    const v = h('span', 'v'), c = h('em', 'cnt', `0/${md}`), d = Math.max(1.2, s.length * speed);
    tl.type(v, s, t, d, c, md); tl.type(pds[i], s, t, d);
    drows.push(h('div', 'pf-fld', [h('small', 0, `Mô tả ${i + 1}`), h('div', 'pf-in', [v, c])])); t += d + .3;
  });
  tl.on(pv, .4);
  const meter = h('div', 'pf-meter', [h('small', 0, 'Hiệu quả quảng cáo'), h('div', 'bars', [h('i'), h('i'), h('i'), h('i')]), h('b', 0, 'Kém')]);
  const lab = meter.querySelector('b');
  tl.swap(lab, [{t: 0, text: 'Kém'}, {t: tDesc, text: 'Trung bình'}]);
  tl.on(meter.querySelector('.bars'), tDesc, 'm2');
  tl.go(rows[0], .3, {px: .3});
  const note = tl.at(h('div', 'pf-hint', sc.note), t + .1);
  const form = h('div', 'pf-ef', [h('div', 'pf-fld', [h('small', 0, 'URL cuối cùng'), h('div', 'pf-in', [h('span', 'v', 'https://' + sc.url + '/nen-thom')])]), h('div', 'pf-sec', 'Tiêu đề'), ...rows, hint, h('div', 'pf-sec', 'Mô tả'), ...drows]);
  return wrap([chrome('ads.google.com/aw/ads/edit', h('div', 'pf-ga ed', [h('div', 'pf-gtop', [ico('close'), h('b', 0, 'Quảng cáo tìm kiếm thích ứng'), h('span', 'sp'), h('span', 'pf-dm', 'Dữ liệu mẫu'), h('b', 'pf-done', 'Xong')]), h('div', 'pf-edb', [form, h('div', 'pf-edr', [h('small', 0, 'Xem trước quảng cáo'), pv, meter, note])])]), 'ga', 'Google Ads')]);
}

export function stack(sc, tl) {
  const a = sc.ad, adds = sc.adds;
  const get = k => adds.find(x => x.k === k);
  const nodes = {
    links: h('div', 'pf-sl', (get('links')?.items || []).map(l => h('span', 0, l))),
    image: h('div', 'pf-sim', [jar(30)]),
    call: h('div', 'pf-scall', [ico('phone'), h('b', 0, 'Gọi ' + (get('call')?.v || ''))])
  };
  const pv = h('div', 'pf-pv s', [h('div', 'pf-adl', 'Được tài trợ'), h('div', 'pf-gs', [h('i', 'pf-gf', 'NT'), h('div', 0, [h('span', 'pf-gn', 'Nhà Thơm (mẫu)'), h('span', 'pf-gu', 'https://' + a.u)])]), h('div', 'pf-sr', [h('div', 'pf-sm', [h('div', 'pf-gt', a.t), h('p', 'pf-gd', a.s)]), nodes.image]), nodes.links, nodes.call]);
  const ICON = {links: 'fwd', image: 'image', call: 'phone'};
  const rows = adds.map((x, i) => {
    const t = 1.2 + i * 2.2, r = h('div', 'pf-ar', [ico(ICON[x.k]), h('div', 0, [h('b', 0, x.label), h('small', 0, x.k === 'links' ? 'Sitelink' : x.k === 'image' ? 'Hình ảnh quảng cáo' : 'Số điện thoại')]), h('span', 'pf-st2', 'Đã thêm')]);
    tl.go(r, t - .3, {click: true, px: .3}); tl.on(r, t); tl.on(nodes[x.k], t, 'shown');
    return r;
  });
  tl.on(pv, .2);
  return wrap([chrome('ads.google.com/aw/assets', h('div', 'pf-ga ed', [h('div', 'pf-gtop', [ico('close'), h('b', 0, 'Thành phần quảng cáo'), h('span', 'sp'), h('span', 'pf-dm', 'Dữ liệu mẫu'), h('b', 'pf-done', 'Lưu')]), h('div', 'pf-edb', [h('div', 'pf-ef', [h('div', 'pf-sec', 'Phần bổ sung'), ...rows]), h('div', 'pf-edr', [h('small', 0, 'Xem trước quảng cáo'), pv])])]), 'ga', 'Google Ads')]);
}

/* ---------- landing page on a phone + conversion table ---------- */
export function events(sc, tl) {
  const NAME = {click_call: 'Nhấp vào số điện thoại', click_zalo: 'Nhấp vào Zalo', form_submit: 'Gửi biểu mẫu liên hệ'};
  const btns = sc.buttons.map((b, i) => {
    const t = 1.1 + i * 1.8, k = ['call', 'zalo', 'form'][i] || 'form';
    const bt = h('b', 'pf-lb ' + k, b.b); tl.on(bt, t, 'press'); tl.go(bt, t - .35, {click: true});
    return bt;
  });
  const tbl = h('div', 'pf-conv', [
    h('div', 'pf-ch', [h('b', 0, 'Chuyển đổi'), h('span', 'pf-dm', 'Dữ liệu mẫu')]),
    h('div', 'pf-tr head', [h('span', 'k', 'Hành động chuyển đổi'), h('span', 'm', 'Trạng thái'), h('span', 'r', 'Lượt')]),
    ...sc.buttons.map((b, i) => {
      const t = 1.1 + i * 1.8, v = h('span', 'r n', '0'), nm = NAME[b.e] || b.b;
      tl.swap(v, [{t: 0, text: '0'}, {t: t + .25, text: '1'}]); tl.on(v, t + .25, 'pop');
      const row = h('div', 'pf-tr', [h('span', 'k', [nm, h('code', 0, b.e)]), h('span', 'm ok', 'Đang ghi nhận'), v]);
      tl.on(row, t + .2, 'sel');
      return row;
    })
  ]);
  const page = h('div', 'pf-site', [
    h('div', 'pf-sh', [ico('menu'), h('b', 0, 'Nhà Thơm (mẫu)'), ico('search')]),
    jar(30),
    h('div', 'pf-pt', 'Nến thơm thiên nhiên hương nhài'),
    h('div', 'pf-pr', [h('b', 0, '285.000 ₫'), h('small', 0, ' giá mẫu')]),
    h('p', 'pf-pd', 'Sáp thiên nhiên, hương dịu. Chọn mùi hương và nhận tư vấn trực tiếp.'),
    h('div', 'pf-bar', btns)
  ]);
  const ph = handset(h('div', 'pf-cr', [h('div', 'pf-addr m', [ico('lock'), h('span', 0, 'nhathom.example/nen-thom')]), page]), 'left');
  const after = callout(sc.after, tl, 1.1 + sc.buttons.length * 1.8 + .3, {right: '34px', bottom: '56px'});
  return wrap([ph, h('div', 'pf pf-right', [tbl]), after]);
}


export const mocks = {searchFlow, serp, shopping, discover, video, app, keywords, composer, stack, events};
