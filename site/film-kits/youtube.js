// Film kit "youtube": the YouTube watch page with a pre-roll, the in-feed and masthead placements, Shorts, the three video frames and the
// Google Ads console (goal, audience, video creative, report) re-created in code. All data is sample data ("Nhà Thơm" is a made-up brand) and
// every window carries a "dữ liệu mẫu" badge. Business numbers come from film-universe.js (YT_SAMPLE). The names and look-alike marks belong to
// their owners; the real screens are decided by YouTube / Google and change often, so this is an illustration.
import {h, html, jar, callout} from '../film-kit.js';
import {ico, chrome, handset, wrap, P} from './core.js';
import {ytlogo, adsPage} from './google.js';
import {BRAND, product, YT_SAMPLE, fmt} from '../film-universe.js';

export const deps = ['google'];

/* ---------- icons the shared set does not have ---------- */
const X = {
  like: 'M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z',
  cmt: 'M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18z',
  mute: 'M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z',
  chev: 'M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z',
  info: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z'
};
const xi = (k, cls = '') => P[k] ? ico(k, cls) : html(`<svg class="pf-i ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${X[k]}"/></svg>`);
const shortsLogo = () => html('<svg class="yv-sl" viewBox="0 0 24 24" aria-hidden="true"><path fill="#f00" d="M17.77 10.32l-1.2-.5L18 9.06a3.74 3.74 0 00-3.5-6.62L6 6.94a3.74 3.74 0 00.23 6.74l1.2.49L6 14.93a3.75 3.75 0 003.5 6.63l8.5-4.5a3.74 3.74 0 00-.23-6.74z"/><path fill="#fff" d="M10 14.65v-5.3L15 12l-5 2.65z"/></svg>');

const kf = n => (n / 1000).toFixed(1).replace('.', ',') + 'k';
const av = (cls = '', t = BRAND.ini) => h('i', 'yv-av ' + cls, t);
const thumb = (hue, dur, cls = '') => h('div', 'yv-th ' + cls, [jar(hue), dur ? h('em', 'yv-dur', dur) : null]);
const header = q => h('div', 'yv-hd', [ico('menu'), ytlogo(), h('div', 'yv-sb', [h('span', 'yv-q', q), h('span', 'yv-sbtn', [ico('search')])]), h('i', 'yv-me', 'B')]);
const SUG = [
  ['Cách chọn mùi nến cho phòng ngủ', 'Góc Sống Xanh', '8 N lượt xem', 28, '8:12'],
  ['Bày bàn làm việc gọn trong 10 phút', 'Nhà đẹp mỗi ngày', '15 N lượt xem', 150, '10:04'],
  ['Góc đọc sách cuối tuần', 'Nhà đẹp mỗi ngày', '6 N lượt xem', 200, '6:47'],
  ['Gấp khăn kiểu khách sạn', 'Mẹo Nhà', '41 N lượt xem', 340, '3:21']
];

/* ---------- the watch page: an ad before the video (skippable, or a bumper without the button) ---------- */
export function ytWatch(sc, tl) {
  const bump = sc.kind === 'bumper', len = bump ? 6 : 15, from = bump ? 6 : 5, t0 = .6, st = .8, tEnd = t0 + from * st;
  const mm = s => '0:' + String(s).padStart(2, '0');
  // the countdown on the skip button and the clock in the control bar
  const lab = h('span', 0, 'Bỏ qua sau ' + from), tm = h('span', 'yv-tm', `0:00 / ${mm(len)}`);
  tl.swap(tm, [{t: 0, text: `0:00 / ${mm(len)}`}, ...Array.from({length: from}, (_, i) => ({t: t0 + (i + 1) * st, text: `${mm(i + 1)} / ${mm(len)}`})), {t: tEnd + (bump ? .5 : .7), text: '0:00 / 12:04'}]);
  const skip = bump ? null : h('div', 'yv-skip yv-adx', [lab, ico('skip')]);
  if (skip) {
    tl.swap(lab, [{t: 0, text: 'Bỏ qua sau ' + from}, ...Array.from({length: from - 1}, (_, i) => ({t: t0 + (i + 1) * st, text: 'Bỏ qua sau ' + (from - i - 1)})), {t: tEnd, text: 'Bỏ qua'}]);
    tl.on(skip, tEnd, 'ready');
  }
  const bar = h('i', 'yv-vp ad'); bar.style.setProperty('--u', (100 / len).toFixed(3) + '%'); for (let k = 1; k <= from; k++) tl.on(bar, t0 + k * st, 'p' + k);
  const player = h('div', 'yv-pl', [
    h('div', 'yv-art ad', [jar(28), h('span', 'yv-subt', 'Thắp nến, căn phòng dịu lại')]),
    h('div', 'yv-art c2', [h('span', 'yv-t2', 'Thư giãn sau giờ làm')]),
    h('span', 'yv-adb yv-adx', [h('b', 0, 'Quảng cáo'), ' · ' + (bump ? '0:06' : '1 trên 1 · 0:15')]),
    h('span', 'yv-dom yv-adx', [BRAND.domain + ' ', ico('fwd')]),
    skip,
    h('div', 'yv-ctl', [ico('play'), ico('vol'), tm, h('i', 'yv-gap'), ico('gear'), ico('full')]),
    h('div', 'yv-vbar', [bar, h('i', 'yv-vp ct')])
  ]);
  const cta = h('span', 'yv-cta', bump ? 'Xem thêm' : 'Truy cập trang web');
  const adRow = h('div', 'yv-row yv-ad yv-adx', [av(), h('div', 'yv-rt', [h('b', 0, 'Nến thơm nắp gỗ 200g'), h('small', 0, 'Được tài trợ · ' + BRAND.domain)]), cta]);
  const page = h('div', 'yv-w', [header(h('span', 'yv-ph', 'Tìm kiếm')), h('div', 'yv-bd', [
    h('div', 'yv-main', [player, adRow, h('b', 'yv-title', 'Thư giãn sau giờ làm — 12 phút'), h('div', 'yv-row', [av('g', 'GS'), h('div', 'yv-rt', [h('b', 0, 'Góc Sống Xanh'), h('small', 0, '86 N người đăng ký')]), h('span', 'yv-sub2', 'Đăng ký')]), h('div', 'yv-sk', [h('i'), h('i'), h('i')])]),
    h('div', 'yv-side', SUG.map(([t, c, v, hue, d]) => h('div', 'yv-sg', [thumb(hue, d), h('div', 0, [h('b', 0, t), h('small', 0, c), h('small', 0, v)])])))
  ])]);
  if (skip) { tl.go(skip, t0 + 2, {px: .3}); tl.go(skip, tEnd + .35, {click: true}); tl.on(page, tEnd + .7, 'cn'); }
  else { tl.go(cta, 1.6, {}); tl.on(cta, 2.2, 'foc'); tl.on(page, tEnd + .5, 'cn'); }
  return wrap([chrome('youtube.com/watch?v=mau', page, 'yv-win', 'YouTube'), callout(sc.callout, tl, sc.callAt ?? 2.4, {left: '36px', bottom: '44px'})]);
}

/* ---------- in-feed (search results) and masthead (home page) ---------- */
export function ytFeed(sc, tl) {
  if (sc.kind === 'home') {
    const mv = h('div', 'yv-mv', [jar(28), h('span', 'yv-adl2', 'Quảng cáo'), h('i', 'yv-mute', [xi('mute')])]);
    const cta = h('span', 'yv-cta3', 'Xem ngay');
    const mp = h('div', 'yv-mp', [h('div', 'yv-mh', [av(), h('small', 0, [h('b', 0, BRAND.short), 'Được tài trợ'])]), h('b', 'yv-mt', 'Góc thư giãn cuối ngày'), h('small', 'yv-md', BRAND.domain), cta]);
    const mast = tl.at(h('div', 'yv-mast', [mv, mp]), .4);
    const cards = [['Tinh dầu nào hợp phòng ngủ?', 'Góc Sống Xanh', '18 N lượt xem', 200, '9:12'], ['Trang trí góc đọc sách ấm áp', 'Nhà Đẹp TV', '9,2 N lượt xem', 150, '7:40'], ['Gấp khăn kiểu khách sạn', 'Mẹo Nhà', '41 N lượt xem', 340, '3:21']]
      .map(([t, c, v, hue, d], i) => tl.at(h('div', 'yv-vc', [thumb(hue, d), h('b', 0, t), h('small', 0, c + ' · ' + v)]), 1.4 + i * .3));
    tl.on(mp, 2.6, 'foc'); tl.go(mp, 2.8, {px: .78, py: .1}); tl.go(cta, 3.8, {}); tl.go(cta, 4.4, {click: true}); tl.on(cta, 4.5, 'press');
    const chips = ['Tất cả', 'Nhà cửa', 'Âm nhạc', 'Nấu ăn', 'Mới tải lên'].map((c, i) => h('span', 'yv-chip' + (i ? '' : ' on'), c));
    const page = h('div', 'yv-w', [header(h('span', 'yv-ph', 'Tìm kiếm')), h('div', 'yv-chips', chips), h('div', 'yv-hm', [mast, h('div', 'yv-vcs', cards)])]);
    return wrap([chrome('youtube.com', page, 'yv-win', 'YouTube'), callout(sc.callout, tl, sc.callAt ?? 3.4, {right: '40px', bottom: '40px'})]);
  }
  const qv = h('span', 'typed'); tl.type(qv, 'cách dùng tinh dầu', .3, 1.3);
  const th = thumb(28, '0:30'), adl = h('span', 'yv-adl', 'Được tài trợ');
  const ad = tl.at(h('div', 'yv-res ad', [th, h('div', 'yv-ri', [h('b', 'yv-rt', 'Nhỏ ba giọt, căn phòng dịu lại'), h('div', 'yv-rm', [adl, ' · ' + BRAND.short]), h('p', 0, 'Cách dùng tinh dầu trong phòng ngủ: dùng ít, hương dịu.'), h('span', 'yv-cta2', 'Truy cập trang web')])]), 1.9);
  const orgs = [['Tinh dầu nào hợp phòng ngủ?', 'Góc Sống Xanh', '18 N lượt xem · 2 tuần trước', 200, '9:12'], ['Trang trí góc đọc sách ấm áp', 'Nhà Đẹp TV', '9,2 N lượt xem · 1 tháng trước', 150, '7:40']]
    .map(([t, c, v, hue, d], i) => tl.at(h('div', 'yv-res', [thumb(hue, d), h('div', 'yv-ri', [h('b', 'yv-rt', t), h('div', 'yv-rm', c + ' · ' + v)])]), 2.4 + i * .4));
  tl.on(adl, 2.8, 'foc'); tl.go(th, 3.4, {px: .4}); tl.go(th, 5, {click: true}); tl.on(th, 5.1, 'hit');
  const chips = ['Tất cả', 'Video', 'Gần đây', 'Chưa xem'].map((c, i) => h('span', 'yv-chip' + (i ? '' : ' on'), c));
  const page = h('div', 'yv-w', [header(h('span', 0, [qv])), h('div', 'yv-chips', chips), h('div', 'yv-rs', [ad, ...orgs])]);
  return wrap([chrome('youtube.com/results?search_query=tinh+dầu', page, 'yv-win', 'YouTube'), callout(sc.callout, tl, sc.callAt ?? 3.6, {left: '250px', bottom: '36px'})]);
}

/* ---------- Shorts: a vertical ad between two Shorts ---------- */
export function ytShorts(sc, tl) {
  const act = (icn, label) => h('div', 'yv-act', [icn, h('small', 0, label)]);
  const acts = (n, c) => h('div', 'yv-acts', [act(xi('like'), n), act(xi('like', 'flip'), 'Không thích'), act(xi('cmt'), c), act(ico('share'), 'Chia sẻ')]);
  const top = () => h('div', 'yv-stop', [shortsLogo(), h('b', 0, 'Shorts'), h('span', 'yv-gap'), ico('search'), ico('more')]);
  const sp = h('span', 'yv-spn', 'Được tài trợ'), cta = h('div', 'yv-scta', [h('b', 0, 'Mua ngay'), xi('chev', 'r')]);
  const s1 = h('div', 'yv-sc', [h('div', 'yv-bg', [jar(28)]), top(), acts('2,4 N', '86'), h('div', 'yv-cap', [h('div', 'yv-ch', [av(), h('b', 0, BRAND.short), sp]), h('p', 0, 'Góc thư giãn cuối ngày')]), cta, h('i', 'yv-sbar', [h('i')])]);
  const s2 = h('div', 'yv-sc n', [h('div', 'yv-bg', [h('span', 'yv-t3', 'Gấp khăn kiểu khách sạn')]), top(), acts('18 N', '240'), h('div', 'yv-cap', [h('div', 'yv-ch', [av('g', 'MN'), h('b', 0, 'Mẹo Nhà')]), h('p', 0, 'Gấp khăn kiểu khách sạn')]), h('i', 'yv-sbar', [h('i')])]);
  const trk = h('div', 'yv-trk', [s1, s2]);
  tl.on(sp, sc.labelAt ?? 2, 'foc'); tl.go(sp, (sc.labelAt ?? 2) - .5, {px: .9, py: .5});
  tl.go(cta, 4, {}); tl.go(cta, 4.4, {click: true}); tl.on(cta, 4.5, 'press');
  tl.go(s1, 5.6, {px: .5, py: .62}); tl.go(s1, 5.9, {click: true}); tl.on(trk, 6, 's1');
  return wrap([handset(h('div', 'yv-sh', [trk]), 'center yvp'), callout(sc.callout, tl, sc.callAt ?? 3, {left: '14px', top: '210px'})]);
}

/* ---------- the three frames: 16:9, 9:16, 1:1 ---------- */
export function ytSizes(sc, tl) {
  const sub = t => h('span', 'yv-fs', t);
  const lab = (ratio, who, dim) => h('div', 'yv-fl', [h('small', 0, dim), h('b', 0, ratio), h('em', 0, who)]);
  const fl = tl.at(h('div', 'yv-fc', [h('div', 'yv-fr l', [jar(28), sub('Thắp nến, căn phòng dịu lại')]), lab('16:9', 'In-stream, in-feed', '1920 × 1080 px')]), .6);
  const bad = h('div', 'yv-bad', [h('div', 'yv-mini', [jar(28)])]), good = h('div', 'yv-good', [jar(28), sub('Thắp nến, căn phòng dịu lại'), h('i', 'yv-zone')]);
  const note = h('em', 'yv-chg', 'Thu nhỏ từ bản ngang'); tl.swap(note, [{t: 0, text: 'Thu nhỏ từ bản ngang'}, {t: 4.6, text: 'Dựng riêng cho Shorts'}]); tl.on(note, 4.6, 'ok');
  const pfr = h('div', 'yv-fr p', [bad, good]); tl.on(pfr, 4.6, 'good');
  const fp = tl.at(h('div', 'yv-fc', [pfr, h('div', 'yv-fl', [h('small', 0, '1080 × 1920 px'), h('b', 0, '9:16'), note])]), 1.4);
  const fs = tl.at(h('div', 'yv-fc', [h('div', 'yv-fr s', [jar(28), sub('Thắp nến, căn phòng dịu lại')]), lab('1:1', 'Khi chiến dịch cần', '1080 × 1080 px')]), 2.2);
  const tips = ['Năm giây đầu nói rõ chủ đề', 'Có phụ đề', 'Chữ chính trong vùng an toàn'].map((t, i) => tl.at(h('span', 'yv-tip', [ico('check'), t]), 5.6 + i * .5));
  tl.go(fl, 1, {px: .6}); tl.go(pfr, 3.6, {px: .5}); tl.go(fs, 6.4, {px: .5});
  return wrap([h('div', 'yv-sz', [h('b', 'yv-szh', 'Ba bản video cho ba khung'), h('div', 'yv-frs', [fl, fp, fs]), h('div', 'yv-tips', tips), h('span', 'pf-dm yv-szd', 'Dữ liệu mẫu')]), callout(sc.callout, tl, sc.callAt ?? 4.8, {left: '190px', bottom: '40px'})]);
}

/* ---------- the ads console: goal -> campaign type, audience segments, the video ad, the report ---------- */
const consoleMain = (url, title, kids, nav) => adsPage(url, h('div', 'yv-cs', [h('div', 'pf-gat', [h('b', 0, title), h('span', 'pf-dm', 'Dữ liệu mẫu')]), kids]), nav);
const card = (title, kids, cls = '') => h('div', 'yv-card ' + cls, [title ? h('b', 'yv-ct', title) : null, kids]);
const fld = (label, kid, cls = '') => h('label', 'yv-f ' + cls, [h('span', 'yv-fl2', label), h('div', 'yv-in', kid)]);

const GOALS = [
  {t: 'Lượt xem', s: 'Nhiều người xem hết video của bạn', type: 'Video', sub: 'Mục tiêu lượt xem', read: 'Lượt xem, CPV, mức xem tiếp.', fm: ['In-stream bỏ qua được', 'In-feed', 'Shorts']},
  {t: 'Độ phủ', s: 'Nhiều người nhớ tên thương hiệu', type: 'Video Reach', sub: 'Tiếp cận nhiều người trong ngân sách', read: 'Người tiếp cận, tần suất, CPM.', fm: ['Bumper', 'In-stream không bỏ qua']},
  {t: 'Chuyển đổi', s: 'Lead hoặc đơn hàng từ video', type: 'Demand Gen', sub: 'Video Action đã được nâng cấp lên Demand Gen', read: 'Lead, đơn; cần đo chuyển đổi trên website.', fm: ['Video và hình ảnh', 'Cần thẻ Google']}
];
const SEG = [
  {tab: 'Website', name: 'Người đã vào website', rows: [['Bao gồm', 'Người truy cập trang chứa /san-pham'], ['Trong', '30 ngày gần nhất'], ['Loại trừ', 'Đã mua · 180 ngày']], size: 1, est: '3,2k người · số mẫu'},
  {tab: 'Kênh YouTube', name: 'Người đã xem kênh', rows: [['Bao gồm', 'Người xem ít nhất một nửa video “Mở hộp quà”'], ['Trong', '60 ngày gần nhất'], ['Loại trừ', 'Đã mua · 180 ngày']], size: 1, est: '5,1k người · số mẫu'},
  {tab: 'Quan tâm', name: 'Nhóm quan tâm mới', rows: [['Quan tâm', 'Nhà cửa & trang trí · Quà tặng'], ['Nhắm tới', 'Người chưa biết thương hiệu'], ['Loại trừ', 'Khách đã mua, người đã vào website']], size: 2, est: 'Hàng triệu người · số mẫu'}
];

// shows one panel at a time: panels[i] appears at ts[i] and leaves when the next one comes
const sequence = (tl, panels, ts) => panels.forEach((p, i) => { tl.on(p, ts[i], 'show'); if (i < panels.length - 1) tl.on(p, ts[i + 1], 'gone'); });

export function ytSetup(sc, tl) {
  const step = sc.step || 'goal';
  if (step === 'goal') {
    const ts = [2.2, 4.8, 7.4], rows = GOALS.map((g, i) => tl.at(h('div', 'yv-go', [h('i', 'yv-rd'), h('div', 0, [h('b', 0, g.t), h('small', 0, g.s)])]), .5 + i * .35));
    rows.forEach((r, i) => { tl.go(r, ts[i] - .4, {click: true, px: .92}); tl.on(r, ts[i] - .2, 'sel'); if (i < 2) tl.on(r, ts[i + 1] - .2, 'past'); });
    const panels = GOALS.map(g => h('div', 'yv-pn', [h('small', 'yv-k', 'Loại chiến dịch gợi ý'), h('b', 'yv-pt', g.type), h('p', 'yv-ps', g.sub), h('div', 'yv-kv', [h('small', 0, 'Đo bằng'), h('span', 0, g.read)]), h('div', 'yv-fms', g.fm.map(f => h('span', 'yv-fm', f)))]));
    sequence(tl, panels, ts);
    return wrap([consoleMain('ads.google.com/aw/campaigns/new', 'Chiến dịch mới', [h('p', 'yv-sub', 'Bạn muốn video giúp được điều gì?'), h('div', 'yv-two g', [h('div', 'yv-gl', rows), h('div', 'yv-gp', panels)]), h('div', 'yv-hint', [xi('info'), h('span', 0, 'Mục tiêu quyết định định dạng và cách tính phí.')])]), callout(sc.callout, tl, sc.callAt ?? 6.6, {left: '150px', bottom: '34px'})]);
  }
  if (step === 'audience') {
    const ts = [.4, 3.6, 6.4], tabs = SEG.map((s, i) => h('span', 'yv-tab' + (i ? '' : ' on'), s.tab));
    tabs.forEach((t, i) => { if (i) { tl.go(t, ts[i] - .4, {click: true}); tl.on(t, ts[i], 'on2'); } if (i < 2) tl.on(t, ts[i + 1], 'past'); });
    tl.on(tabs[0], ts[1], 'off');
    const panels = SEG.map(s => h('div', 'yv-pn2', [
      h('b', 'yv-sn', s.name),
      card('2 · Điều kiện', s.rows.map(([k, v]) => h('div', 'yv-cr', [h('small', 0, k), h('span', 0, v)]))),
      card('3 · Ước tính quy mô', [h('div', 'yv-meter', ['Nhỏ', 'Vừa', 'Rộng'].map((m, i) => h('span', 'yv-seg' + (i === s.size ? ' on' : ''), m))), h('small', 'yv-est', s.est)])
    ]));
    sequence(tl, panels, ts); tl.on(panels[0], 0, 'show');
    const foot = h('div', 'yv-foot', [h('span', 'yv-fx', 'Hủy'), h('b', 'yv-fn', 'Tạo tệp')]);
    return wrap([consoleMain('ads.google.com/aw/audiences/new', 'Tạo tệp đối tượng', [h('b', 'yv-ct', '1 · Chọn nguồn'), h('div', 'yv-tabs', tabs), h('div', 'yv-pns', panels), foot], 'Công cụ'), callout(sc.callout, tl, sc.callAt ?? 7.2, {left: '120px', bottom: '70px'})]);
  }
  // creative: the YouTube video, headline, button, final URL with its tracking, the in-stream preview
  const p = product('dan-huong'), vu = h('span', 'typed'), hd = h('span', 'typed'), pvh = h('b', 'typed');
  tl.type(vu, 'youtube.com/watch?v=mo-hop-qua', .6, 1.8); tl.type(hd, 'Nến thơm gỗ đàn hương', 3.4, 1.4); tl.type(pvh, 'Nến thơm gỗ đàn hương', 3.4, 1.4);
  const chip = tl.at(h('div', 'yv-vid', [thumb(28, '0:30'), h('div', 0, [h('b', 0, 'Mở hộp quà nến thơm'), h('small', 0, BRAND.name + ' · kênh doanh nghiệp')])]), 2.7);
  const cta = tl.at(fld('Nút kêu gọi hành động', [h('span', 0, 'Mua ngay'), xi('chev')]), 5);
  const utm = h('b', 'yv-utm', 'utm_source=' + YT_SAMPLE.utm[0] + '&utm_medium=' + YT_SAMPLE.utm[1]);
  const url = tl.at(fld('URL cuối cùng', [h('span', 'yv-u2', [BRAND.page(p.slug) + '?', utm])]), 5.8); tl.on(utm, 6.8, 'foc');
  const hint = tl.at(h('div', 'yv-hint', [xi('info'), h('span', 0, 'Video phải nằm trên YouTube; nên dùng kênh của doanh nghiệp.')]), 7.4);
  const vuBox = h('div', 'yv-in', [vu]), hdBox = h('div', 'yv-in', [hd]);
  tl.go(vuBox, 1, {px: .96}); tl.go(hdBox, 3.6, {px: .96}); tl.go(cta, 5.2, {px: .8}); tl.go(url, 6, {px: .97, py: .8});
  const left = h('div', 'yv-col', [h('label', 'yv-f', [h('span', 'yv-fl2', 'URL video YouTube'), vuBox]), chip, h('label', 'yv-f', [h('span', 'yv-fl2', 'Tiêu đề'), hdBox]), cta, url, hint]);
  const skipBtn = h('div', 'yv-pskip', ['Bỏ qua', ico('skip')]);
  const pv = tl.at(h('div', 'yv-pvw', [h('small', 'yv-k', 'Xem trước · in-stream'), h('div', 'yv-pp', [h('div', 'yv-art ad', [jar(28)]), skipBtn, h('i', 'yv-ppb')]), h('div', 'yv-row yv-ad', [av(), h('div', 'yv-rt', [pvh, h('small', 0, 'Được tài trợ · ' + BRAND.domain)]), h('span', 'yv-cta', 'Mua ngay')])]), 3);
  const info = tl.at(card('Chi tiết quảng cáo', [['Định dạng', 'In-stream bỏ qua được'], ['Mục tiêu', 'Lượt xem'], ['Thời lượng', '0:30']].map(([k, v]) => h('div', 'yv-cr', [h('small', 0, k), h('span', 0, v)])), 'yv-info'), 2.2);
  return wrap([consoleMain('ads.google.com/aw/ads/video/new', 'Quảng cáo video', h('div', 'yv-two c', [left, h('div', 'yv-col s', [pv, info])]))]);
}

const smooth = pts => pts.map((p, i) => { if (!i) return `M${p[0].toFixed(1)} ${p[1].toFixed(1)}`; const q = pts[i - 1], dx = (p[0] - q[0]) / 3; return `C${(q[0] + dx).toFixed(1)} ${q[1].toFixed(1)} ${(p[0] - dx).toFixed(1)} ${p[1].toFixed(1)} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`; }).join(' ');

export function ytReport(sc, tl) {
  const Y = YT_SAMPLE, W = 330, H = 196, L = 34, R = 10, T = 8, B = 22, pw = W - L - R, ph = H - T - B, max = 48;
  const x = s => L + s / 30 * pw, y = v => T + ph - v / max * ph, pts = Y.retention.map(([s, v]) => [x(s), y(v)]);
  const line = smooth(pts), grid = [0, 12, 24, 36, 48].map(v => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 6}" y="${y(v) + 3.5}" text-anchor="end">${v}k</text>`).join('');
  const xl = [0, 5, 10, 15, 20, 25, 30].map(s => `<text x="${x(s)}" y="${H - 6}" text-anchor="middle">0:${String(s).padStart(2, '0')}</text>`).join('');
  const svg = html(`<svg class="yv-svg" viewBox="0 0 ${W} ${H}" aria-hidden="true"><g class="yv-grid">${grid}${xl}</g><path class="yv-area" d="${line} L${x(30)} ${y(0)} L${x(0)} ${y(0)} Z"/><path class="yv-line" d="${line}"/></svg>`);
  const at5 = Y.retention.find(r => r[0] === Y.skipAt), dot = h('i', 'yv-dot', null, {style: `left:${(x(Y.skipAt) / W * 100).toFixed(2)}%;top:${(y(at5[1]) / H * 100).toFixed(2)}%`});
  const bub = h('span', 'yv-bub', ['Còn xem ', h('b', 0, at5[1] + 'k')], {style: `left:${(x(Y.skipAt) / W * 100).toFixed(2)}%;top:${(y(at5[1]) / H * 100 - 17).toFixed(2)}%`});
  const plot = h('div', 'yv-plot', [svg, dot, bub]);
  tl.on(dot, 2.8); tl.on(bub, 2.8);
  const kpis = [['Lượt xem', fmt.num(Y.views), 'Số mẫu · 7 ngày'], ['Tần suất', String(Y.freq).replace('.', ','), 'Lần mỗi người'], ['Lượt nhấp', fmt.num(Y.clicks), 'Vào trang đích']].map(([a, b, c], i) => tl.at(h('div', 'yv-kpi', [h('small', 0, a), h('b', 0, b), h('em', 0, c)]), .5 + i * .3));
  const ch = tl.at(card('Người còn xem theo giây (nghìn)', [plot]), 1.5);
  const mx = Math.max(...Y.byFormat.map(f => f[1]));
  const bars = Y.byFormat.map(([n, v], i) => tl.at(h('div', 'yv-bar', [h('span', 'n', n), h('div', 'tr', [h('i', 0, null, {style: `width:${(v / mx * 100).toFixed(1)}%`})]), h('b', 0, kf(v))]), 4.2 + i * .4));
  const fm = tl.at(card('Lượt xem theo định dạng', bars), 4);
  const crm = tl.at(h('div', 'yv-crm', [xi('info'), h('span', 0, [h('b', 0, 'Lượt xem không quy đổi ra đơn. '), 'Lead và đơn lấy từ chiến dịch Demand Gen và CRM.'])]), 6.6);
  tl.go(dot, 2.8, {}); tl.go(bars[0], 4.8, {px: .6}); tl.go(crm, 7, {px: .6});
  return wrap([consoleMain('ads.google.com/aw/reporting/video', 'Báo cáo video · 7 ngày qua', [h('div', 'yv-kpis', kpis), h('div', 'yv-two r', [ch, fm]), crm]), callout(sc.callout, tl, sc.callAt ?? 3.4, {left: '120px', bottom: '40px'})]);
}

export const mocks = {ytWatch, ytFeed, ytShorts, ytSizes, ytSetup, ytReport};
