// Film kit "spv": the screens of the page-speed video (one slow product page of a made-up shop, followed from the first report to the weekly check): the PageSpeed Insights report, the Chrome UX Report
// of the whole site on phone and desktop, the network waterfall of DevTools, the audit of the images and the same file in Squoosh, the coverage of the code, the file options of a page cache plugin, the
// timing of the HTML request before and after the cache, the audit of third-party code, the video facade, the history of the field data and the weekly check in the notebook of the team. Sample data from
// WEB_SAMPLE.sp of film-universe.js ("Nhà Thơm" is a made-up shop; every figure is a placeholder; the real tools may look different). Prefix wi-.
import {h, html, nf, jar} from '../film-kit.js';
import {chrome} from './core.js';
import {wfApp, wfIc, wfOut, wfPick, wfPress} from './wsite.js';
import {wpWin, wpBtn, wpNote, wpBox, wpTag, wpIn, wpTable} from './wpadm.js';
import {kpis, table, pill} from './atoms.js';
import {WEB_SAMPLE} from '../film-universe.js';

export const deps = ['wsite', 'wpadm', 'atoms'];

const P = WEB_SAMPLE.sp, T = P.tot;

const fl = () => h('span', 'wi-fl');
const dec = (v, d = 1) => v.toFixed(d).replace('.', ',');
const pc = (a, b) => dec(a / b * 100) + '%';
const FULL = {LCP: 'Largest Contentful Paint (LCP)', INP: 'Interaction to Next Paint (INP)', CLS: 'Cumulative Layout Shift (CLS)', FCP: 'First Contentful Paint (FCP)', TTFB: 'Time to First Byte (TTFB)'};
const win = (url, body, title) => chrome(url, body, 'wi-win', title);
// the bar of the share of page loads that were good, middle and poor; it grows from the left when its turn comes
const dist = (d, tl, t) => { const n = h('div', 'wi-ds', d.map((w, i) => h('i', 'wi-d' + 'gyr'[i], '', {style: `width:${w}%`}))); if (tl) tl.on(n, t, 'on'); return n; };
const shares = d => h('div', 'wi-fp', d.map(x => h('span', 0, x + '%')));
const sh = (t, s) => h('div', 'wi-sh', [h('b', 0, t), s ? h('small', 0, s) : null]);

/* ---------- PageSpeed Insights: the top bar, the two device tabs, the gauge ---------- */
const psTop = page => h('div', 'wi-pt', [h('b', 0, [h('i', 'wi-pl'), 'PageSpeed Insights']), h('span', 'wi-pu', page), h('span', 'wi-pb', 'Phân tích')]);
const psTabs = (day, on = 0) => h('div', 'wi-ptb', [...['Thiết bị di động', 'Máy tính'].map((x, k) => h('span', k === on ? 'on' : '', x)), fl(), h('small', 0, 'Đã phân tích ' + day)]);
function gauge(v, label, tl, t) {
  const c = v >= 90 ? 'g' : v >= 50 ? 'y' : 'r';
  const g = h('div', 'wi-gg ' + c, [html(`<svg viewBox="0 0 56 56" aria-hidden="true" style="--o:${100 - v}"><circle class="b" cx="28" cy="28" r="24"/><circle class="v" cx="28" cy="28" r="24" pathLength="100"/></svg>`), h('b', 0, String(v)), h('span', 0, label)]);
  return tl.at(g, t - .3), tl.on(g, t, 'go'), g;
}
const lm = t => h('i', 'wi-lm ' + t);

/* ---------- the situation: the report of the product page before any work ---------- */
export function wiSit(sc, tl) {
  const S = P.sit;
  const gs = S.scores.map(([l, v], i) => gauge(v, l, tl, 1.3 + i * .3));
  const lab = S.lab.map(([n, v, t], i) => tl.at(h('div', 'wi-lr', [lm(t), h('span', 0, n), h('b', 'c' + t, v)]), 2.4 + i * .25));
  const fm = S.field.map(([m, v, t, d], i) => tl.at(h('div', 'wi-fm', [h('div', 'wi-fh', [h('span', 0, FULL[m]), h('b', 'c' + t, v)]), dist(d, tl, .9 + i * .3), shares(d)]), .6 + i * .3));
  const op = S.opps.map(([t, s], i) => tl.at(h('div', 'wi-op', [wfIc('warn'), h('span', 0, t), h('em', 0, s)]), 3.6 + i * .35));
  const left = h('div', 'wi-pc', [sh('Trải nghiệm của người dùng thực', '28 ngày gần nhất'), tl.at(h('div', 'wi-vd', [wfIc('close'), S.verdict]), .5), fm, sh('Cơ hội cải thiện'), op]);
  const right = h('div', 'wi-pc', [sh('Chẩn đoán vấn đề về hiệu suất', 'dữ liệu thử nghiệm'), h('div', 'wi-gs', gs), sh('Chỉ số'), lab]);
  const pg = h('div', 'at wi-ps', [psTop(S.page), psTabs(S.day), h('div', 'wi-cols', [left, right])]);
  wfPick(tl, gs[0], 2.9, 3.9); wfPick(tl, lab[S.pick[0]], 4.5, 5.3); wfPick(tl, lab[S.pick[1]], 5.4, 0);
  return wfOut(win(S.url + '/analysis?form_factor=mobile', pg, 'PageSpeed Insights'), sc, tl, 6.4);
}

/* ---------- Chrome UX Report: the same five numbers for phones and for desktops ---------- */
export function wiCrux(sc, tl) {
  const K = P.crux;
  const card = (title, icon, list, t0) => {
    const rows = list.map(([m, v, t, d], i) => h('div', 'wi-kr', [h('div', 'wi-kh', [h('span', 0, [h('b', 0, m), h('small', 0, FULL[m].replace(/ \(.*\)/, ''))]), h('strong', 'c' + t, v)]), dist(d, tl, t0 + .3 + i * .2), shares(d)]));
    const c = tl.at(h('div', 'wi-kc', [h('div', 'wi-kt', [wfIc(icon), title, fl(), h('small', 0, 'p75')]), rows]), t0);
    c.rows = rows; return c;
  };
  const cards = [card('Điện thoại', 'phone', K.phone, .5), card('Máy tính', 'dash', K.desk, 1.1)];
  const top = h('div', 'wi-ct', [h('b', 0, [h('i', 'wi-cl'), 'Chrome UX Report']), h('span', 'wi-pu', [wfIc('link'), K.origin]), h('span', 'wi-chip', K.scope), h('span', 'wi-chip', '28 ngày')]);
  const legend = h('div', 'wi-lg', [h('span', 0, [h('i', 'wi-dg'), 'Tốt']), h('span', 0, [h('i', 'wi-dy'), 'Cần cải thiện']), h('span', 0, [h('i', 'wi-dr'), 'Kém'])]);
  const note = tl.at(h('div', 'wi-cn', K.note), 4.4);
  const pg = h('div', 'at wi-ps', [top, h('div', 'wi-kg', cards), legend, note]);
  wfPick(tl, cards[K.pick[0]].rows[K.pick[1]], 2.4, 3.6); wfPick(tl, cards[1 - K.pick[0]].rows[K.pick[1]], 3.7, 0);
  return wfOut(win(K.url, pg, 'Chrome UX Report'), sc, tl, 6.8);
}

/* ---------- DevTools: the frame the next three screens share ---------- */
const DT = ['Phần tử', 'Bảng điều khiển', 'Nguồn', 'Mạng', 'Hiệu suất', 'Mức độ phủ'];
const dev = (active, body) => h('div', 'at wi-dv', [h('div', 'wi-dt', [...DT.map(x => h('span', x === active ? 'on' : '', x)), fl(), wfIc('dots')]), body]);
const KIND = {doc: 'Tài liệu', css: 'CSS', js: 'JS', font: 'Phông', img: 'Ảnh'};

/* ---------- the network waterfall: 12 of the 42 requests on a 6 s axis, the blue and the red line ---------- */
export function wiWf(sc, tl) {
  const F = P.wf, AX = F.axis, RH = 24, HD = 22;
  const bar = r => { const [, , , , s, w, d, k] = r; return h('i', 'wi-wb ' + k, [h('b', 'w', '', {style: `width:${w / (w + d) * 100}%`}), h('b', 'd')], {style: `left:${s / AX * 100}%;width:${(w + d) / AX * 100}%`}); };
  const rows = F.rows.map((r, i) => tl.at(h('div', 'wi-wr', [h('span', 'n', [h('i', 'wi-wk ' + r[7]), r[0]]), h('span', 0, r[1]), h('span', 'r', r[2]), h('span', 'r', r[3]), h('span', 'wf', bar(r))]), .3 + i * .17));
  const ticks = Array.from({length: AX}, (_, i) => h('small', 0, `${i + 1} s`, {style: `left:${(i + 1) / AX * 100}%`}));
  const head = h('div', 'wi-wr hd', [h('span', 0, 'Tên'), h('span', 0, 'Loại'), h('span', 'r', 'Kích thước'), h('span', 'r', 'Thời gian'), h('span', 'wf', ticks)]);
  const lines = h('div', 'wi-wo', [tl.at(h('i', 'wi-wl b', '', {style: `left:${F.dcl / AX * 100}%`}), 2.6), tl.at(h('i', 'wi-wl r', '', {style: `left:${F.done / AX * 100}%`}), 3.1)]);
  const b = F.rows[F.sel], tip = tl.at(h('div', 'wi-tp', [h('b', 0, b[0]), h('span', 0, `${b[2]} · chờ ${dec(b[5], 2)} s · tải ${dec(b[6], 2)} s`)], {style: `top:${HD + (F.sel + 1) * RH + 3}px`}), 3.6);
  const body = h('div', 'wi-wfb', [head, rows, lines, tip]);
  const tools = h('div', 'wi-tb', [h('i', 'wi-rec'), wfIc('close'), h('span', 'wi-ft', [wfIc('search'), 'Lọc']), h('span', 'wi-sel', [F.throttle, ' ▾']), fl(), h('small', 0, `Hiển thị ${F.shown} trong ${T.before.n} yêu cầu`)]);
  const kinds = h('div', 'wi-kd', ['Tất cả', 'Fetch/XHR', 'JS', 'CSS', 'Ảnh', 'Phông', 'Tài liệu'].map((x, i) => h('span', i ? '' : 'on', x)));
  const foot = h('div', 'wi-fo', [h('span', 0, `${T.before.n} yêu cầu`), h('span', 0, `${dec(T.before.kb / 1000)} MB đã chuyển`), h('span', 0, [h('i', 'wi-dg b'), `DOMContentLoaded: ${dec(F.dcl, 2)} s`]), h('span', 0, [h('i', 'wi-dg r'), `Tải xong: ${dec(F.done, 2)} s`])]);
  wfPick(tl, rows[F.pick[0]], 3.3, 5.2); wfPick(tl, rows[F.pick[1]], 5.3, 0);
  const pg = dev('Mạng', [tools, kinds, body, foot]);
  return wfOut(win(F.url, pg, 'DevTools — ' + F.url), sc, tl, 6.8);
}

/* ---------- the audit of the images in PageSpeed, five of the fourteen ---------- */
export function wiImg(sc, tl) {
  const I = P.img, hd = h('div', 'wi-ih', [wfIc('warn'), h('b', 0, I.h), fl(), h('span', 'wi-sv', 'Tiết kiệm khoảng ' + nf(I.save) + ' KB')]);
  const cols = ['Ảnh', 'Dung lượng', 'Sau khi sửa', 'Tiết kiệm'];
  const rows = I.rows.map(([f, hue, d, kb, af], i) => {
    const [a, s] = d.split(' → ');
    return tl.at(h('div', 'wi-ir', [h('span', 'wi-in', [h('i', 'wi-th', [jar(hue)]), h('span', 0, [h('b', 0, f), h('small', 0, `tệp ${a} · hiển thị ${s}`)])]), h('span', 'r', nf(kb) + ' KB'), h('span', 'r g', nf(af) + ' KB'), h('span', 'r s', '−' + nf(kb - af) + ' KB')]), .6 + i * .3);
  });
  const foot = tl.at(h('div', 'wi-if', `Còn ${I.more} ảnh nữa · ${I.total} ảnh, ${nf(T.imgAll.before)} KB → ${nf(T.imgAll.after)} KB sau khi làm lại`), 2.4);
  const tb = h('div', 'wi-it', [h('div', 'wi-ir hd', cols.map((c, i) => h('span', i ? 'r' : '', c))), rows, foot]);
  const pg = h('div', 'at wi-ps', [psTop(I.page), psTabs('03/08/2026'), h('div', 'wi-au', [hd, h('p', 'wi-ad', 'Ảnh có dung lượng nhỏ giúp trang tải nhanh hơn. Dùng WebP hoặc AVIF và đúng cỡ hiển thị.'), tb])]);
  wfPick(tl, rows[I.pick[0]], 3.2, 4.4); wfPick(tl, rows[I.pick[1]], 4.6, 0);
  return wfOut(win(I.url + '/analysis?form_factor=mobile', pg, 'PageSpeed Insights'), sc, tl, 6.8);
}

/* ---------- Squoosh: the same file as JPEG and as WebP, quality 80, width 800 ---------- */
export function wiSq(sc, tl) {
  const Q = P.sq, [w0, h0] = Q.from[0].split('×');
  const half = (cls, lab) => h('div', 'wi-sp ' + cls, [h('div', 'wi-si', [jar(8)]), lab]);
  const sz = h('b', 0, 'Đang nén…');
  tl.swap(sz, [{t: -1, text: 'Đang nén…'}, {t: 4, text: `${Q.kb} KB · nhỏ hơn ${Q.smaller}%`}]);
  const stage = h('div', 'wi-ss', [half('l', h('span', 'wi-sl', [`Ảnh gốc · ${Q.from[1]} · `, h('b', 0, Q.from[2] + ' KB')])), half('r', h('span', 'wi-sl', ['WebP · ', sz])), h('i', 'wi-sd', [h('b', 0, '‹ ›')])]);
  const wv = h('span', 'wi-sn', w0), hv = h('span', 'wi-sn', h0);
  tl.swap(wv, [{t: -1, text: w0}, {t: 2.5, text: String(Q.size[0])}]); tl.swap(hv, [{t: -1, text: h0}, {t: 2.5, text: String(Q.size[1])}]);
  const slider = v => h('div', 'wi-sr', [h('i', 'wi-sf', '', {style: `width:${v}%`}), h('b', 'wi-sk', '', {style: `left:${v}%`})]);
  const qs = slider(Q.q);
  const left = h('div', 'wi-sc', [h('div', 'wi-sg', [h('b', 0, 'Ảnh gốc'), h('small', 0, `${Q.file} · ${Q.from[0]}`)]), h('div', 'wi-sg', [h('span', 'wi-ck on'), h('b', 0, 'Thay đổi kích thước'), h('span', 'wi-sw2', ['Rộng ', wv, ' · Cao ', hv, ' px'])]), h('div', 'wi-sg', [h('span', 'wi-ck on'), h('small', 0, 'Giữ tỷ lệ khung hình')])]);
  const right = h('div', 'wi-sc', [h('div', 'wi-sg', [h('b', 0, 'Nén'), h('span', 'wi-opt', ['WebP', ' ▾'])]), h('div', 'wi-sg', [h('span', 0, 'Chất lượng'), qs, h('span', 'wi-sn', String(Q.q))]), h('div', 'wi-sg', [h('span', 0, 'Mức nỗ lực'), slider(Q.effort / 6 * 100), h('span', 'wi-sn', String(Q.effort))])]);
  tl.at(left, .4); tl.at(right, .7); tl.at(stage, .1);
  const pg = h('div', 'at wi-sq', [h('div', 'wi-sb', [h('b', 0, 'Squoosh'), fl(), wfIc('share')]), stage, h('div', 'wi-sbt', [left, right])]);
  tl.go(wv, 2.1, {px: .5, click: true}); tl.on(wv, 2.2, 'cur'); tl.on(wv, 3.3, 'off');
  wfPick(tl, qs, 4.8, 0);
  return wfOut(win(Q.url, pg, 'Squoosh'), sc, tl, 6.8);
}

/* ---------- DevTools "Coverage": how much of each file the page used ---------- */
export function wiCov(sc, tl) {
  const C = P.cov;
  const rows = C.rows.map(([f, ty, tot, un], i) => tl.at(h('div', 'wi-cr', [h('span', 'n', f), h('span', 0, ty), h('span', 'r', nf(tot)), h('span', 'r', [nf(un), h('small', 0, pc(un, tot))]), h('span', 'wf', h('i', 'wi-cb', h('b', 0, '', {style: `width:${un / tot * 100}%`})))]), .4 + i * .25));
  const head = h('div', 'wi-cr hd', [h('span', 0, 'URL'), h('span', 0, 'Loại'), h('span', 'r', 'Tổng byte'), h('span', 'r', 'Byte không dùng'), h('span', 0, 'Mức sử dụng')]);
  const tools = h('div', 'wi-tb', [h('i', 'wi-rec'), wfIc('reload'), wfIc('close'), h('span', 'wi-sel', ['Tất cả loại', ' ▾']), h('span', 'wi-ft', [wfIc('search'), 'Lọc theo URL'])]);
  const r4 = C.rows[C.pick[1]], code = tl.at(h('div', 'wi-code', [h('div', 'wi-cd', [h('b', 0, r4[0].split('/').pop()), h('span', 0, `${nf(r4[3])} trong ${nf(r4[2])} byte chưa được dùng`)]),
    ...['.bieu-mau{max-width:560px;margin:0 auto}', '.bieu-mau .truong{display:flex;gap:8px}', '.bieu-mau .lich-hen{border:1px solid #dadce0}', '.bieu-mau .nut-gui{background:#b9783a;color:#fff}', '.bieu-mau .loi{color:#d93025}'].map((x, i) => h('div', 'wi-ln' + (i ? ' un' : ''), [h('i'), x]))]), 5.4);
  const sum = tl.at(h('div', 'wi-fo', `${nf(C.unusedKb)} KB trên ${dec(C.totalKb / 1000, 2)} MB (${C.pct}%) byte chưa được dùng. Hiển thị ${C.rows.length} trong ${C.files} tệp.`), 2.2);
  const pg = dev('Mức độ phủ', [tools, h('div', 'wi-cv', [head, rows]), sum, code]);
  wfPick(tl, rows[C.pick[0]], 3.0, 4.2); wfPick(tl, rows[C.pick[1]], 4.4, 0);
  return wfOut(win('nhathom.example/nen-thom', pg, 'DevTools — Mức độ phủ'), sc, tl, 6.8);
}

/* ---------- the page cache plugin: the file options, with the switches turned on in front of the viewer ---------- */
export function wiOpt(sc, tl) {
  const O = P.opt, sw = on => h('i', 'wi-sw' + (on ? ' on' : ''));
  const row = ([l, on, hint], late) => { const s = sw(on && !late), r = h('div', 'wi-or', [s, h('span', 0, l), hint ? h('small', 0, hint) : null]); r.sw = s; return r; };
  const css = O.css.map((x, i) => row(x, i === 2)), js = O.js.map((x, i) => row(x, i === 1));
  const key = wpIn('', 'wi-key'), keep = h('div', 'wi-or', [h('span', 0, 'Không hoãn các tệp này'), key, h('small', 0, 'mỗi tệp một dòng')]);
  tl.type(key, O.keep, 3.7, 1);
  const tb = wpTable([{h: 'Tệp', w: '1.5fr'}, {h: 'Nạp ở', w: '1fr'}, {h: 'Trạng thái', w: '1fr'}], O.pages.map(([f, where, st, tone]) => [f, where, wpTag(st, tone)]), tl, {t0: 5, step: .3});
  const btn = wpBtn(O.btn, 'p'), saved = tl.at(wpNote('Đã lưu thay đổi.', 'ok', 'ok'), 6.7);
  const w = wpWin({url: O.url, active: 'Cài đặt', title: O.h, body: [h('div', 'wi-vr', [h('div', 'wp-sub', O.tabs.map((t, i) => h('span', 'wp-su' + (i === 1 ? ' on' : ''), t))), h('small', 0, O.sub)]), wpBox('Tệp CSS', css), wpBox('Tệp JavaScript', [js, keep]), wpBox('Tệp chỉ nạp ở trang cần', tb), h('div', 'wi-sv2', [btn, saved])]});
  const hit = (s, t) => { tl.go(s, t, {px: .5, click: true}); tl.on(s, t + .25, 'on'); };
  hit(css[2].sw, 1.8); hit(js[1].sw, 2.8);
  tl.go(key, 3.6, {px: .3, click: true}); tl.on(key, 3.65, 'cur'); tl.on(key, 5.1, 'off');
  wfPress(tl, btn, 6.1);
  return wfOut(w, sc, tl, 7.2);
}

/* ---------- the timing of the HTML request, before and after the page cache ---------- */
export function wiTim(sc, tl) {
  const M = P.tim, AX = M.axis, KC = ['q', 'q', 'dns', 'con', 'ssl', 'snd', 'ttfb', 'dl'];
  const fmt = v => v >= 1000 ? dec(v / 1000, 2) + ' s' : (v < 10 ? dec(v) : Math.round(v)) + ' ms';
  const panel = (b, t0) => {
    const st = []; let x = 0;
    b.steps.forEach(([, ms, k], i) => { if (k === 'in') st.push(st[i - 1] + b.steps[i - 1][1] - ms); else { st.push(x); x += ms; } });
    const rows = b.steps.map(([n, ms, k], i) => h('div', 'wi-tr' + (k === 'hot' ? ' hot' : ''), [h('span', 0, n), h('span', 'wi-tbr', h('i', 'wi-t' + KC[i], '', {style: `left:${st[i] / AX * 100}%;width:${Math.max(ms / AX * 100, .4)}%;--i:${i}`})), h('b', 0, fmt(ms))]));
    const p = tl.at(h('div', 'wi-tm', [h('div', 'wi-th2', [h('b', 0, b.h), fl(), h('span', 0, ['Tổng ', h('b', 0, b.total)])]), rows]), t0);
    p.hot = rows[b.steps.findIndex(s => s[2] === 'hot')]; return p;
  };
  const a = panel(M.before, .4), b = panel(M.after, 4);
  const tabs = h('div', 'wi-tb2', ['Tiêu đề', 'Xem trước', 'Phản hồi', 'Thời gian'].map((x, i) => h('span', i === 3 ? 'on' : '', x)));
  const pg = dev('Mạng', [h('div', 'wi-rq', [wfIc('list'), h('b', 0, 'nen-thom'), h('small', 0, 'document · ' + P.wf.url)]), tabs, a, b]);
  wfPick(tl, a.hot, 2.6, 3.6); wfPick(tl, b.hot, 5.6, 0);
  return wfOut(win(P.wf.url, pg, 'DevTools — nen-thom'), sc, tl, 7.2);
}

/* ---------- the audit of third-party code: what blocks the main thread, and the column after the work ---------- */
export function wiTp(sc, tl) {
  const D = P.tp, mx = Math.max(...D.rows.map(r => r[2]));
  const rows = D.rows.map(([n, kb, ms, af], i) => {
    const late = tl.at(h('span', 'r wi-af', [af ? af + ' ms' : '0 ms']), 5.2 + i * .2);
    return tl.at(h('div', 'wi-tp2', [h('span', 'n', n), h('span', 'r', kb), h('span', 'wi-bl', [h('i', 'wi-bb', '', {style: `width:${ms / mx * 70}%`}), h('b', 0, ms + ' ms')]), late]), .6 + i * .3);
  });
  const hd = h('div', 'wi-tp2 hd', [h('span', 0, 'Nhà cung cấp'), h('span', 'r', 'Kích thước'), h('span', 0, 'Thời gian chặn luồng chính'), tl.at(h('span', 'r wi-af', 'Sau 31/08'), 5)]);
  const tot = tl.at(h('div', 'wi-tp2 tot', [h('span', 0, 'Tổng'), h('span'), h('span', 'wi-bl', h('b', 0, D.sum + ' ms')), tl.at(h('span', 'r wi-af g', D.after + ' ms'), 5.6)]), 2.5);
  const tbt = tl.at(h('div', 'wi-tbt', [h('span', 0, 'Total Blocking Time'), h('b', 'cy', D.tbt[0] + ' ms'), tl.at(h('span', 'wi-ar', '→'), 5.8), tl.at(h('b', 'cg', D.tbt[1] + ' ms'), 5.8)]), 3.2);
  const fix = tl.at(h('div', 'wi-fx', [wfIc('ok'), D.fix]), 6.2);
  const au = h('div', 'wi-au', [h('div', 'wi-ih', [wfIc('warn'), h('b', 0, D.h), fl(), h('span', 'wi-sv', `Chặn luồng chính ${D.sum} ms`)]), h('p', 'wi-ad', D.note), h('div', 'wi-it', [hd, rows, tot]), tbt, fix]);
  wfPick(tl, rows[D.pick[0]], 3.0, 4.1); wfPick(tl, rows[D.pick[1]], 4.2, 0);
  return wfOut(win('pagespeed.web.dev/analysis?form_factor=mobile', h('div', 'at wi-ps', [psTop(D.page), psTabs('31/08/2026'), au]), 'PageSpeed Insights'), sc, tl, 7.2);
}

/* ---------- the video on the product page: the player that loads at once against a picture that loads it on click ---------- */
export function wiFac(sc, tl) {
  const F = P.fac, lines = {
    b: ['youtube.com/embed/…', 'www-player.css', 'base.js', `… và ${F.before.n - 3} yêu cầu khác`],
    a: ['video-xem-truoc.webp']
  };
  const side = (k, o, t0) => {
    const v = k === 'b'
      ? h('div', 'wi-vb', [h('div', 'wi-vt', [h('i', 'wi-yt', '▶'), F.title]), h('i', 'wi-pb2', '▶'), h('div', 'wi-vc', [h('span', 'wi-vp'), h('small', 0, '0:00 / ' + F.after.len)])])
      : h('div', 'wi-vf', [h('div', 'wi-vi', [jar(8)]), h('span', 'wi-pw', '▶'), h('em', 0, F.after.len), h('div', 'wi-pd2', [h('i'), 'Đang tải trình phát…'])]);
    const st = h('div', 'wi-vs', [h('span', 0, [h('b', 0, String(o.n)), ' yêu cầu']), h('span', 0, h('b', 0, o.mb))]);
    const n = tl.at(h('div', 'wi-fc ' + k, [h('div', 'wi-fcl', [pill(o.h.split(' · ')[0], k === 'b' ? 'muted' : 'ok'), h('span', 0, o.h.split(' · ')[1])]), v, st, h('ul', 'wi-rl', lines[k].map(x => h('li', 0, x))), h('p', 'wi-fn', o.note)]), t0);
    n.v = v; return n;
  };
  const b = side('b', F.before, .5), a = side('a', F.after, 1.3);
  const bar = h('div', 'wi-fb', [h('b', 0, 'Nhà Thơm (mẫu)'), h('span', 0, 'Nến nắp gỗ 200 g'), fl(), h('small', 0, 'Phần video của trang sản phẩm')]);
  const play = a.v.querySelector('.wi-pw');
  tl.go(play, 5, {px: .5, click: true}); tl.on(a.v, 5.3, 'go');
  wfPick(tl, b.v, 2.8, 4.2);
  return wfOut(win(F.url, h('div', 'at wi-fa', [bar, h('div', 'wi-fg', [b, a])]), 'Nến nắp gỗ 200 g — Nhà Thơm (mẫu)'), sc, tl, 7.2);
}

/* ---------- the history of the field data: weekly LCP on phones, flat, then falling after the work ---------- */
export function wiTrend(sc, tl) {
  const R = P.trend, Wd = 632, Ht = 300, L = 34, Rr = 12, Tp = 16, Bt = 28, n = R.weeks.length - 1;
  const X = i => L + i / n * (Wd - L - Rr), Y = v => Tp + (1 - v / 5) * (Ht - Tp - Bt);
  const band = (a, b, c) => `<rect x="${L}" y="${Y(b).toFixed(1)}" width="${Wd - L - Rr}" height="${(Y(a) - Y(b)).toFixed(1)}" fill="${c}"/>`;
  const grid = [0, 1, 2, 3, 4, 5].map(v => `<line x1="${L}" x2="${Wd - Rr}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" class="g"/><text x="${L - 6}" y="${(Y(v) + 3.5).toFixed(1)}" text-anchor="end">${v} s</text>`).join('');
  const days = m => (Date.UTC(2026, m - 1, 1) - Date.UTC(2026, 3, 18)) / 864e5 / 7;
  const months = R.months.map((l, k) => !k ? "" : `<text x="${X(k ? days(k + 4) : 0).toFixed(1)}" y="${Ht - 8}" text-anchor="${k ? 'middle' : 'start'}">${l}</text>`).join('');
  const pts = R.weeks.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  const vl = R.marks.map((_, k) => { const i = [15, 19][k]; return `<line x1="${X(i).toFixed(1)}" x2="${X(i).toFixed(1)}" y1="${Tp}" y2="${Ht - Bt}" class="m"/>`; }).join('');
  const svg = html(`<svg viewBox="0 0 ${Wd} ${Ht}" width="${Wd}" height="${Ht}" aria-hidden="true">${band(0, R.good, '#e6f4ea')}${band(R.good, R.poor, '#fef7e0')}${band(R.poor, 5, '#fce8e6')}${grid}${vl}<line x1="${L}" x2="${Wd - Rr}" y1="${Y(R.good).toFixed(1)}" y2="${Y(R.good).toFixed(1)}" class="gd"/><line x1="${L}" x2="${Wd - Rr}" y1="${Y(R.poor).toFixed(1)}" y2="${Y(R.poor).toFixed(1)}" class="pr"/>${months}<polyline class="wi-tl" pathLength="1" points="${pts}"/></svg>`);
  const lab = (i, text, k) => h('div', 'wi-ml', text, {style: `top:${Ht - Bt - 26}px;` + (k === 'l' ? `right:${(Wd - X(i) + 4).toFixed(0)}px` : `left:${(X(i) + 4).toFixed(0)}px`)});
  const dp = (i, t) => tl.at(h('i', 'wi-dp', '', {style: `left:${X(i).toFixed(1)}px;top:${Y(R.weeks[i]).toFixed(1)}px`}), t);
  const d1 = dp(15, 2.9), d2 = dp(19, 3.7), de = dp(n, 4.6);
  const l1 = tl.at(lab(15, R.labels[0], 'l'), 2.9), l2 = tl.at(lab(19, R.labels[1], 'r'), 3.7);
  const end = tl.at(h('div', 'wi-en', [h('b', 0, R.now), pill('Tốt', 'ok')], {style: `left:${(X(n) - 96).toFixed(0)}px;top:${(Y(R.weeks[n]) + 12).toFixed(0)}px`}), 4.6);
  const chart = h('div', 'wi-tc', [svg, d1, d2, de, l1, l2, end, h('small', 'wi-gl', 'Tốt: 2,5 s trở xuống', {style: `left:${L + 6}px;top:${(Y(R.good) + 3).toFixed(0)}px`}), h('small', 'wi-gl p', 'Kém: trên 4 s', {style: `left:${L + 6}px;top:${(Y(R.poor) + 3).toFixed(0)}px`})]);
  tl.on(chart, .5, 'on');
  const top = h('div', 'wi-ct', [h('b', 0, [h('i', 'wi-cl'), 'Lịch sử CrUX']), h('span', 'wi-chip', 'LCP'), h('span', 'wi-chip', R.scope), fl(), tl.at(h('strong', 'cg', R.now), 4.6)]);
  tl.go(d1, 2.6, {px: .5}); tl.on(d1, 3.0, 'cur'); tl.on(d1, 3.6, 'off'); tl.go(d2, 3.5, {px: .5}); tl.on(d2, 3.8, 'cur'); tl.on(d2, 4.5, 'off'); tl.go(end, 4.8, {px: .5}); tl.on(end, 4.9, 'cur');
  return wfOut(win(R.url, h('div', 'at wi-ps wi-tr2', [top, chart]), 'CrUX History'), sc, tl, 6.8);
}

/* ---------- the weekly check of five pages against the budget, in the notebook of the team ---------- */
export function wiRuns(sc, tl) {
  const R = P.runs, B = R.budget, over = r => [r[2] > B.lcp, r[3] > B.tbt, r[4] > B.cls, r[5] > B.kb], cnt = r => over(r).filter(Boolean).length;
  const ok = R.rows.filter(r => !cnt(r)).length;
  const cell = (i, f) => (v, row) => h('span', row.o[i] ? 'wi-bad' : '', f(v));
  const t = table({
    cols: [{k: 'p', t: 'Trang', w: '1.5fr'}, {k: 's', t: 'Điểm', r: 1, w: '.6fr'}, {k: 'l', t: 'LCP', r: 1, w: '.7fr', f: cell(0, v => dec(v) + ' s')}, {k: 't', t: 'TBT', r: 1, w: '.7fr', f: cell(1, v => v + ' ms')},
      {k: 'c', t: 'CLS', r: 1, w: '.6fr', f: cell(2, v => dec(v, 2))}, {k: 'k', t: 'Dung lượng', r: 1, w: '.9fr', f: cell(3, v => nf(v) + ' KB')}, {k: 'n', t: 'Ngân sách', r: 1, w: '.9fr', f: (v, row) => v ? pill(`Vượt ${v} mục`, 'warn') : pill('Đạt', 'ok')}],
    rows: R.rows.map(r => ({p: r[0], s: r[1], l: r[2], t: r[3], c: r[4], k: r[5], n: cnt(r), o: over(r)})), t0: 1.6, step: .3
  }, tl);
  const ks = kpis([{label: 'Đạt ngân sách', value: `${ok} / ${R.rows.length} trang`, sub: 'kiểm tra hằng tuần'}, {label: 'LCP thực tế (p75)', value: R.field, sub: 'Chrome thật · điện thoại'}, {label: 'Lần kiểm tra trước', value: R.prev, sub: 'tuần trước'}], tl, .3, .25);
  const bud = tl.at(h('div', 'wi-bu', [h('b', 0, 'Ngân sách'), ...[`LCP ≤ ${dec(B.lcp)} s`, `TBT ≤ ${B.tbt} ms`, `CLS ≤ ${dec(B.cls)}`, `Dung lượng ≤ ${nf(B.kb)} KB`].map(x => h('span', 'wi-chip', x))]), 1.2);
  const note = tl.at(h('div', 'wi-nb', [wfIc('info'), R.note]), 5.4);
  const w = wfApp({url: R.url, brand: R.brand, logo: R.logo, prop: R.prop, nav: R.nav, active: R.active, title: R.h, sub: R.sub, tools: h('span', 'wi-btn', 'Chạy ngay'), body: [ks, bud, t, note]});
  w.classList.add('wi-ap');
  wfPick(tl, t.rows[R.pick[0]], 3.9, 5.2); wfPick(tl, t.rows[R.pick[1]], 5.3, 0);
  return wfOut(w, sc, tl, 7.2);
}

export const mocks = {wiSit, wiCrux, wiWf, wiImg, wiSq, wiCov, wiOpt, wiTim, wiTp, wiFac, wiTrend, wiRuns};
