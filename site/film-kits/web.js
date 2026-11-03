// Film kit "web": what happens after the click, re-created in code for the video "Tối ưu chuyển đổi quảng cáo": the step-by-step drop report,
// a landing page that does not match its ad (and the same page matched), a lead form with an error shown at the field, the thank-you page and
// the events it fires, a checkout on a phone with a number keypad, the form rate by device and by source, and an A/B test of two forms.
// All data is sample data ("Nhà Thơm" is a made-up brand): the numbers come from CRO_SAMPLE and the products of film-universe.js and every
// window or phone carries a "dữ liệu mẫu" badge. Real analytics tools and real sites are decided by their owners, so this is an illustration.
import {h, callout, jar} from '../film-kit.js';
import {chrome, handset, wrap, ico} from './core.js';
import {ai, pill, kpi, kpis, barChart, check, button} from './atoms.js';
import {PRODUCTS, CRO_SAMPLE, AB_TEST, fmt} from '../film-universe.js';

export const deps = ['atoms'];

const S = CRO_SAMPLE;

const rn = n => fmt.num(Math.round(n));
const pc = (a, b, d = 1) => fmt.pct(a / b, d).replace(/,0+%$/, '%');
const prod = id => PRODUCTS.find(p => p.id === id);
const win = (url, body, tab) => chrome(url, h('div', 'at wb-pg', body), 'wb-win', tab);
const hd = (title, sub, right) => h('div', 'wb-hd', [h('b', 0, title), sub ? h('span', 'wb-sub', sub) : null, right ? [h('span', 'wb-gap'), right] : null]);
// the text of a field typed one character at a time (a swap list, so a later fix of the same text can follow it)
const keys = (text, t, per = .08) => [...text].map((_, i) => ({t: +(t + i * per).toFixed(2), text: text.slice(0, i + 1)}));
const SHORT = {'Máy tính bảng': 'Bảng'};

/* ---------- the report: where people stop between the click and the lead ---------- */
export function wbFunnel(sc, tl) {
  const k = kpis([
    {label: 'Lượt vào trang', to: S.visits, fmt: rn, sub: 'Số mẫu · 7 ngày'},
    {label: 'Gửi thành công', to: S.done, fmt: rn, sub: pc(S.done, S.visits) + ' số lượt vào'},
    {label: 'Gặp lỗi form', to: S.errors, fmt: rn, sub: 'Sửa trước'}
  ], tl, .4, .25);
  const rows = [
    {l: 'Vào trang', v: S.visits},
    {l: 'Bắt đầu form', v: S.started, p: pc(S.started, S.visits)},
    {l: 'Gặp lỗi', v: S.errors, p: pc(S.errors, S.started) + ' số người bắt đầu', c: 'bad'},
    {l: 'Gửi thành công', v: S.done, p: pc(S.done, S.visits), c: 'ok'}
  ];
  const fr = rows.map((r, i) => tl.at(h('div', 'wb-fr ' + (r.c || ''), [
    h('div', 'wb-ft', [h('span', 0, r.l), r.p ? h('small', 0, r.p) : null, h('span', 'wb-gap'), h('b', 0, rn(r.v))]),
    h('div', 'wb-trk', [h('i', 0, null, {style: `--f:${(r.v / S.visits).toFixed(3)}`})])
  ]), 1.4 + i * .5));
  const dev = S.device.map(([n, v, s]) => ({label: SHORT[n] || n, r: s / v}));
  const lo = Math.min(...dev.map(d => d.r));
  const bc = barChart({bars: dev.map(d => ({label: d.label, v: d.r, color: d.r === lo ? '#e37400' : '#1d4ed8'})), vfmt: v => fmt.pct(v, 1), max: .24, dir: 'v'}, tl, 3.9, .3);
  bc.style.setProperty('--hh', '112px');
  const body = [
    hd('Rơi rớt theo bước', '7 ngày qua'), k,
    h('div', 'wb-two f', [
      h('div', 'wb-card', [h('b', 'wb-ct', 'Người dùng ở từng bước'), h('div', 'wb-fn', fr)]),
      h('div', 'wb-card', [h('b', 'wb-ct', 'Tỷ lệ gửi form theo thiết bị'), bc, h('small', 'wb-ns', 'Số mẫu · điện thoại thấp nhất')])
    ])
  ];
  tl.go(fr[1], 2.7, {px: .6}); tl.go(fr[2], 3.5, {px: .7}); tl.go(bc, 6.3, {px: .2, py: .6});
  return wrap([win('quangcao.nhathom.example/phan-tich/hanh-trinh', body, 'Rơi rớt theo bước'), callout(sc.callout, tl, sc.callAt ?? 7, {right: '30px', bottom: '34px'})]);
}

/* ---------- reading each layer: what to check when the number looks odd ---------- */
export function wbSteps(sc, tl) {
  const T = [
    {v: S.visits, n: 'Lượt vào trang', d: 'Từ quảng cáo.'},
    {v: S.bounce, n: 'Thoát ngay', d: pc(S.bounce, S.visits) + ' lượt vào · rời đi không thao tác.'},
    {v: S.started, n: 'Bắt đầu form', d: 'Nhập ít nhất một trường.'},
    {v: S.errors, n: 'Gặp lỗi', d: 'Báo lỗi ít nhất một lần.', c: 'bad'},
    {v: S.done, n: 'Gửi thành công', d: 'Màn cảm ơn hiện ra.', c: 'ok'},
    {v: S.fit, n: 'Lead phù hợp', d: 'Nhân viên xác nhận.', c: 'ok'}
  ];
  const rows = T.map((r, i) => tl.at(h('div', 'wb-ti ' + (r.c || ''), [h('b', 0, rn(r.v)), h('div', 'wb-tx', [h('span', 0, r.n), h('small', 0, r.d)])]), .4 + i * .3));
  const hint = (name, text) => h('div', 'wb-hint', [h('span', 'wb-hk', name), h('b', 'wb-ht', 'Khi con số bất thường, kiểm tra gì'), h('p', 0, text)]);
  const ph = h('div', 'wb-hint ph on', [ai('info'), h('b', 'wb-ht', 'Bấm một tầng để xem cách đọc'), h('p', 0, 'Mỗi tầng có một điều cần kiểm tra khi con số bất thường.')]);
  const a = hint('Gặp lỗi', 'Nhiều người gặp lỗi: sửa nhãn, định dạng số điện thoại, bàn phím.');
  const b = hint('Lead phù hợp', 'Hoàn tất tăng mà lead phù hợp không tăng: thêm câu hỏi phân loại.');
  tl.on(rows[3], 3.2, 'sel'); tl.on(rows[3], 6.2, 'past'); tl.on(rows[5], 6.4, 'sel');
  tl.on(ph, 3.3, 'off'); tl.on(a, 3.3, 'on'); tl.on(a, 6.5, 'off'); tl.on(b, 6.5, 'on');
  const side = [
    kpis([{label: 'Tỷ lệ gửi form', value: pc(S.done, S.visits), sub: 'Trên lượt vào trang'}, {label: 'Lead phù hợp', value: pc(S.fit, S.done), sub: 'Trên số form gửi'}], tl, 1.2, .25),
    h('div', 'wb-hs', [ph, a, b]),
    h('small', 'wb-ns', 'Số mẫu, không phải kết quả dự kiến. Một tuần giả định, chỉ để minh họa cách đọc.')
  ];
  tl.go(rows[3], 2.6, {px: .5}); tl.go(rows[3], 3.15, {click: true, px: .5}); tl.go(rows[5], 5.7, {px: .5}); tl.go(rows[5], 6.35, {click: true, px: .5});
  const body = [hd('Từng tầng của hành trình', '7 ngày qua · số mẫu'), h('div', 'wb-sg', [h('div', 'wb-ts', rows), h('div', 'wb-sd', side)])];
  return wrap([win('quangcao.nhathom.example/phan-tich/hanh-trinh', body, 'Từng tầng'), callout(sc.callout, tl, sc.callAt ?? 7.4, {right: '26px', bottom: '34px'})]);
}

/* ---------- the promise of the ad against the page it opens: before and after ---------- */
const siteNav = () => h('div', 'wb-nv', [h('i', 'wb-lg', 'N'), h('b', 0, 'Nhà Thơm'), h('span', 'wb-gap'), h('i', 'wb-ln'), h('i', 'wb-ln'), h('i', 'wb-ln')]);
export function wbLanding(sc, tl) {
  const ad = h('div', 'wb-adc', [
    h('div', 'wb-ak', [pill('Đang chạy', 'ok'), h('span', 'wb-sub', 'Quảng cáo hứa')]),
    h('div', 'wb-as', [h('div', 'wb-al', [h('b', 0, 'Quảng cáo'), ' · nhathom.example']), h('div', 'wb-ah', 'Hộp quà 3 nến, giao 2 giờ'), h('div', 'wb-ad', 'Báo giá trong ngày')])
  ]);
  const t0 = h('span', 'wb-tb on', 'Trước khi sửa'), t1 = h('span', 'wb-tb', 'Sau khi sửa');
  tl.on(t0, 5.2, 'past'); tl.on(t1, 5.2, 'on');
  const st = h('span', 'wb-ver bad', 'Chưa khớp');
  tl.swap(st, [{t: -1, text: 'Chưa khớp'}, {t: 5.3, text: 'Đã khớp'}]); tl.on(st, 5.3, 'okk');
  const bad = h('div', 'wb-lv bad', [siteNav(),
    h('div', 'wb-bh', [h('b', 0, 'Bộ sưu tập mùa mới'), h('span', 'wb-lk', 'Xem tất cả')]),
    h('div', 'wb-tg', PRODUCTS.slice(0, 6).map(p => h('div', 'wb-tt', [jar(p.hue), h('i', 'wb-ln s')]))),
    h('div', 'wb-bs', [h('span', 'wb-bn', 'Hương mới'), h('span', 'wb-bn', 'Phụ kiện'), h('span', 'wb-bn', 'Xem tất cả')])]);
  const cta = h('span', 'wb-cta', 'Nhận báo giá');
  const ok = h('div', 'wb-lv ok', [siteNav(),
    h('div', 'wb-oh', [h('div', 'wb-op', [jar(prod('qua-tang').hue)]), h('div', 'wb-ot', [
      h('small', 0, 'Bộ quà tặng'), h('b', 'wb-on', 'Hộp quà 3 nến'), h('div', 'wb-pr', fmt.vnd(prod('qua-tang').price)),
      h('span', 'wb-fe', 'Giao 2 giờ nội thành'), cta])])]);
  tl.on(bad, 5.2, 'off'); tl.on(ok, 5.2, 'on');
  const li = (t, c) => h('li', c, [ai(c === 'bad' ? 'x' : 'ok'), h('span', 0, t)]);
  const lb = h('ul', 'wb-nl bad', ['Về trang chủ, khách phải tự tìm hộp quà', 'Không thấy giá và phí giao', 'Nhiều nút, không rõ bấm gì'].map((t, i) => tl.at(li(t, 'bad'), 2 + i * .7)));
  const lo = h('ul', 'wb-nl ok', ['Tiêu đề trang nhắc đúng hộp quà 3 nến', 'Giá và thời gian giao thấy ngay', 'Một nút duy nhất: Nhận báo giá'].map((t, i) => tl.at(li(t, 'ok'), 5.9 + i * .6)));
  tl.on(lb, 5.2, 'off');
  const body = [
    hd('Quảng cáo và trang đích', 'Nhà Thơm (mẫu)'), tl.at(ad, .4),
    h('div', 'wb-bar', [h('div', 'wb-seg', [t0, t1]), h('span', 'wb-gap'), st]),
    h('div', 'wb-two', [h('div', 'wb-mp', [bad, ok]), h('div', 'wb-card', [h('b', 'wb-ct', 'Trang đích cho thấy'), h('div', 'wb-stk', [lb, lo])])])
  ];
  tl.go(ad, 1.2, {px: .4}); tl.go(lb, 3, {px: .4}); tl.go(t1, 4.7, {}); tl.go(t1, 5.1, {click: true}); tl.go(cta, 6.6, {px: .6, py: .6});
  return wrap([win('quangcao.nhathom.example/quang-cao/trang-dich', body, 'Quảng cáo và trang đích'), callout(sc.callout, tl, sc.callAt ?? 6.8, {right: '30px', bottom: '34px'})]);
}

/* ---------- phone screens: the site of the made-up brand ---------- */
const phone = (url, kids) => h('div', 'at wb-ph wb-site', [h('div', 'wb-ub', [ico('lock', 'wb-lk2'), h('span', 0, url)]), kids]);
const thxBody = (hot) => [
  h('i', 'wb-thk', [ai('ok')]), h('b', 'wb-thh', 'Đã nhận yêu cầu'), h('p', 'wb-thp', 'Nhà Thơm gọi lại trong 15 phút.'),
  h('div', 'wb-rq', [h('small', 0, 'Yêu cầu của bạn'), h('b', 0, 'Nguyễn Lan'), h('span', 0, '20 hộp quà tặng cuối năm')]),
  hot
];
const evChip = () => h('span', 'wb-evc', [ai('ok'), 'Sự kiện: gửi form thành công']);

// the lead form: the error stands at the field, the fix clears it, the thank-you page ends it
export function wbForm(sc, tl) {
  const nm = h('span', 'wb-v', ''), tel = h('span', 'wb-v', ''), need = h('span', 'wb-v', '');
  tl.swap(nm, [{t: -1, text: ''}, ...keys('Nguyễn Lan', .9, .07)]);
  tl.swap(tel, [{t: -1, text: ''}, ...keys('0900 000 00', 1.9, .08), {t: 4.6, text: '0900 000 001'}]);
  tl.swap(need, [{t: -1, text: ''}, ...keys('20 hộp quà tặng cuối năm', 5.2, .045)]);
  const f = (label, v, ph) => { const box = h('div', 'wb-in', [v]); v.dataset.ph = ph; return [h('label', 'wb-f', [h('span', 'wb-fl2', label), box]), box]; };
  const [fa] = f('Họ tên', nm, 'Nhập họ tên'), [fb, bb] = f('Số điện thoại', tel, 'Nhập số điện thoại'), [fc] = f('Nhu cầu', need, 'Bạn đang tìm gì?');
  const er = h('small', 'wb-er', [ai('warn'), 'Thiếu một số: kiểm tra lại']);
  tl.on(bb, 3.1, 'bad'); tl.on(er, 3.1, 'on'); tl.on(bb, 4.7, 'fix'); tl.on(er, 4.7, 'off');
  fb.appendChild(er);
  const go = button('Gửi yêu cầu', {pressAt: 6.9}, tl); go.classList.add('wb-go');
  const thx = h('div', 'wb-thx', [h('div', 'wb-ub', [ico('lock', 'wb-lk2'), h('span', 0, 'nhathom.example/cam-on')]), thxBody(evChip())]); tl.on(thx, 7.3, 'on');
  const screen = phone('nhathom.example/nhan-tu-van', [
    h('div', 'wb-pb', [
      h('div', 'wb-sb', [h('i', 'wb-lg', 'N'), h('b', 0, 'Nhà Thơm')]),
      h('b', 'wb-h1', 'Nhận tư vấn chọn quà'), h('p', 'wb-lead', 'Để lại thông tin, Nhà Thơm gọi lại trong 15 phút.'),
      fa, fb, fc, go, h('small', 'wb-fine', 'Nhà Thơm chỉ dùng thông tin này để liên hệ tư vấn.')
    ]), thx]);
  tl.go(fa, .4, {}); tl.go(fa, .8, {click: true}); tl.go(fb, 1.5, {}); tl.go(fb, 1.85, {click: true}); tl.go(fb, 4.2, {}); tl.go(fb, 4.5, {click: true});
  tl.go(fc, 4.9, {}); tl.go(fc, 5.1, {click: true}); tl.go(go, 6.5, {}); tl.go(go, 6.85, {click: true});
  return wrap([handset(screen, 'center'), callout(sc.callout, tl, sc.callAt ?? 3.4, {left: '8px', top: '232px'})]);
}

// the thank-you page next to the events it fires and the count the CRM confirms
export function wbEvents(sc, tl) {
  const chip = evChip(); tl.on(chip, 1.6, 'hot');
  const screen = phone('nhathom.example/cam-on', h('div', 'wb-pb thxp', thxBody(chip)));
  const E = [
    ['Vào trang', 'page_view', S.visits], ['Bắt đầu form', 'form_start', S.started], ['Lỗi form', 'form_error', S.errors], ['Gửi thành công', 'form_submit', S.done]
  ];
  const rows = E.map(([n, c, v], i) => tl.at(h('div', 'wb-er2', [h('span', 'wb-en', n), h('code', 'wb-cd', c), h('span', 'wb-gap'), h('b', 0, rn(v))]), .6 + i * .45));
  tl.on(rows[3], 2.7, 'hot');
  const crm = tl.at(h('div', 'wb-crm', [
    h('div', 'wb-ch', [h('b', 0, 'CRM xác nhận'), pill('Nhân viên đánh dấu', 'info')]),
    h('div', 'wb-cn', [h('b', 0, rn(S.fit)), h('span', 0, 'lead phù hợp trên ' + rn(S.done) + ' form gửi · ' + pc(S.fit, S.done))]),
    h('div', 'wb-trk', [h('i', 0, null, {style: `--f:${(S.fit / S.done).toFixed(3)}`})])
  ]), 5.2);
  const tip = tl.at(h('p', 'wb-tip', [ai('info'), 'Gửi thành công tăng mà lead phù hợp không tăng: thêm câu hỏi phân loại.']), 7.2);
  const panel = h('div', 'at wb-evp', [h('div', 'wb-card', [hd('Sự kiện từng bước', '7 ngày qua · số mẫu'), h('div', 'wb-erows', rows)]), crm, tip]);
  tl.go(chip, 1.9, {px: .5}); tl.go(rows[3], 3.2, {px: .6}); tl.go(crm, 5.9, {px: .3, py: .92});
  return wrap([handset(screen, 'left'), panel, callout(sc.callout, tl, sc.callAt ?? 6, {right: '26px', bottom: '34px'})]);
}

// checkout on a phone: the fee shows early, the keyboard is the number keypad, the error is explained at the field
export function wbCheckout(sc, tl) {
  const p = prod('dan-huong'), total = p.price + S.fee;
  const steps = [['Giỏ hàng', 'done'], ['Giao hàng', 'cur'], ['Thanh toán', '']].map(([n, c], i) => h('div', 'wb-sc ' + c, [h('i', 0, [h('b', 0, String(i + 1)), ai('ok')]), h('span', 0, n)]));
  tl.on(steps[1], 8.1, 'done'); tl.on(steps[2], 8.1, 'cur');
  const item = tl.at(h('div', 'wb-it', [h('div', 'wb-ij', [jar(p.hue)]), h('div', 'wb-ix', [h('b', 0, p.name), h('span', 0, fmt.vnd(p.price) + ' · SL 1')])]), .5);
  const fee = tl.at(h('div', 'wb-fee', [h('div', 'wb-fx', [h('span', 0, 'Phí giao'), h('small', 0, 'Hiện trước khi nhập địa chỉ')]), h('b', 0, fmt.vnd(S.fee))]), 1);
  tl.on(fee, 1.6, 'hot'); tl.on(fee, 3, 'past');
  const tel = h('span', 'wb-v', ''); tel.dataset.ph = 'Nhập số điện thoại';
  tl.swap(tel, [{t: -1, text: ''}, ...keys('0900 000 00', 3.3, .09), {t: 5.5, text: '0900 000 001'}]);
  const box = h('div', 'wb-in', [tel]);
  const er = h('small', 'wb-er', [ai('warn'), 'Thiếu một số: kiểm tra lại']);
  tl.on(box, 4.4, 'bad'); tl.on(er, 4.4, 'on'); tl.on(box, 5.6, 'fix'); tl.on(er, 5.6, 'off');
  const fl = h('label', 'wb-f', [h('span', 'wb-fl2', 'Số điện thoại'), box, er]);
  const sum = h('div', 'wb-tot', [h('span', 0, 'Tổng'), h('b', 0, fmt.vnd(total))]);
  const go = button('Tiếp tục', {pressAt: 7.7}, tl); go.classList.add('wb-go');
  const kp = h('div', 'wb-kp', ['1', '2', '3', '4', '5', '6', '7', '8', '9', '+', '0', '⌫'].map(k => { const n = h('i', 'wb-ky', k); if (k === '1') tl.on(n, 5.45, 'hot'); return n; }));
  tl.on(kp, 3.1, 'on'); tl.on(kp, 6.4, 'off');
  const screen = phone('nhathom.example/thanh-toan', [h('div', 'wb-pb', [h('div', 'wb-stp', steps), item, fee, fl, sum, go]), kp]);
  tl.go(fee, 1.3, {px: .5}); tl.go(fl, 2.8, {}); tl.go(fl, 3.15, {click: true}); tl.go(go, 7.3, {}); tl.go(go, 7.65, {click: true});
  return wrap([handset(screen, 'center'), callout(sc.callout, tl, sc.callAt ?? 2.2, {right: '8px', top: '218px'})]);
}

/* ---------- the same form rate, by device and by traffic source ---------- */
export function wbSegments(sc, tl) {
  const dev = S.device.map(([n, v, s]) => ({label: SHORT[n] || n, r: s / v}));
  const lo = Math.min(...dev.map(d => d.r));
  const bc = barChart({bars: dev.map(d => ({label: d.label, v: d.r, color: d.r === lo ? '#e37400' : '#1d4ed8'})), vfmt: v => fmt.pct(v, 1), max: .24, dir: 'v'}, tl, 2.2, .35);
  bc.style.setProperty('--hh', '120px');
  const src = S.source.map(([n, v, s]) => ({label: n, v: s / v}));
  const sb = barChart({bars: src.map((s, i) => ({label: s.label, v: s.v, color: i === src.length - 1 ? '#e37400' : '#1d4ed8'})), vfmt: v => fmt.pct(v, 1), max: .24, dir: 'h'}, tl, 5.2, .35);
  const ph = S.device[0];
  const left = h('div', 'wb-card', [
    h('b', 'wb-ct', 'Theo thiết bị'),
    kpis([{label: 'Điện thoại', value: pc(ph[1], S.visits, 0), sub: 'Lượt vào trang'}, {label: 'Gửi form · điện thoại', value: pc(ph[2], ph[1]), sub: 'Thấp nhất'}], tl, .5, .25),
    h('small', 'wb-ns', 'Tỷ lệ gửi form theo thiết bị (số mẫu)'), bc
  ]);
  const notes = [tl.at(h('div', 'wb-nt', [ai('ok'), 'Mỗi nguồn dùng đúng trang đích']), 7.6), tl.at(h('div', 'wb-nt', [ai('info'), 'Video kéo người mới: đọc thêm lượt tìm thương hiệu']), 8.2)];
  const right = h('div', 'wb-card', [h('b', 'wb-ct', 'Theo nguồn truy cập'), h('small', 'wb-ns', 'Tỷ lệ gửi form theo nguồn (số mẫu)'), sb, notes]);
  tl.go(bc, 3.4, {px: .2, py: .5}); tl.go(sb, 6.2, {px: .6, py: .8});
  const body = [hd('Theo thiết bị và nguồn truy cập', '7 ngày qua'), h('div', 'wb-two eq', [left, right])];
  return wrap([win('quangcao.nhathom.example/phan-tich/thiet-bi', body, 'Thiết bị và nguồn'), callout(sc.callout, tl, sc.callAt ?? 4.4, {left: '30px', bottom: '34px'})]);
}

/* ---------- an A/B test of two forms: one change, read the lead quality too ---------- */
export function wbAb(sc, tl) {
  const wire = (n, q) => h('div', 'wb-wf', Array.from({length: n}, (_, i) => h('i', q && i === n - 1 ? 'q' : '')));
  const arm = (k, a, sub, t0, fields, q) => {
    const quality = tl.at(h('div', 'wb-q', [h('span', 0, 'Lead phù hợp'), h('b', 0, a.fit + ' · ' + fmt.pct(a.fit / a.sent, 1) + ' số form')]), t0 + 5);
    const n = tl.at(h('div', 'wb-arm', [
      h('div', 'wb-ahd', [h('span', 0, [h('b', 'wb-ab', k), ' ' + a.name]), pill(sub, 'muted')]),
      wire(fields, q),
      kpi({label: 'Tỷ lệ gửi form', to: a.sent / a.visits, fmt: v => fmt.pct(v, 1), sub: a.sent + ' / ' + rn(a.visits) + ' lượt vào'}, tl, t0 + .4),
      quality
    ]), t0);
    return n;
  };
  const A = arm('A', S.ab.a, S.ab.a.fields + ' trường', .9, S.ab.a.fields, false);
  const B = arm('B', S.ab.b, S.ab.b.fields + ' trường + câu phân loại', 1.6, S.ab.b.fields + 1, true);
  tl.on(B, 5, 'win');
  const lead = tl.at(pill('B dẫn trước', 'ok'), 5);
  const meta = tl.at(h('div', 'wb-meta', [pill('Chia ' + AB_TEST.split + '% lưu lượng', 'info'), pill(AB_TEST.weeks + ' tuần'), pill('Chỉ đổi số trường')]), .4);
  const cks = h('div', 'wb-cks', [check('Chỉ đổi một thứ', false, tl, 2.8), check('Chạy đủ thời gian trước khi kết luận', false, tl, 3.8), check('Đọc cả chất lượng lead trong CRM', false, tl, 7)]);
  const body = [hd('Thử nghiệm một biến', 'Số mẫu', lead), meta, h('div', 'wb-two eq', [A, B]), h('div', 'wb-card', [cks])];
  tl.go(A, 1.8, {px: .5}); tl.go(B, 3.2, {px: .5}); tl.go(B, 6.2, {px: .5, py: .85}); tl.go(cks, 7.2, {px: .4});
  return wrap([win('quangcao.nhathom.example/thu-nghiem/a-b', body, 'Thử nghiệm A/B'), callout(sc.callout, tl, sc.callAt ?? 7.6, {right: '30px', bottom: '36px'})]);
}

export const mocks = {wbFunnel, wbSteps, wbLanding, wbForm, wbEvents, wbCheckout, wbSegments, wbAb};
