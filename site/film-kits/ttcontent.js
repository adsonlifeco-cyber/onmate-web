// Film kit "ttcontent": the working side of TikTok Content, re-created in code for the video of that name: a vertical video that loses its viewers in the
// first seconds, the idea board built from customers' questions, the four-beat script, three ways to open, a named series, a comment turned into a reply
// video, the check before posting and the reading of what kept viewers. All data is sample data ("Nhà Thơm" is a made-up brand): ideas, openings and
// figures come from SM_SAMPLE.tt of film-universe.js, every phone and window carries a "dựng lại · dữ liệu mẫu" badge. TikTok changes its screens often,
// so these are illustrations of the work, not of the app.
import {h, html, callout, jar} from '../film-kit.js';
import {chrome, wrap, handset} from './core.js';
import {ai, pill, button, toast} from './atoms.js';
import {SM_SAMPLE, customer} from '../film-universe.js';

export const deps = ['atoms'];

const S = SM_SAMPLE, T = S.tt;
const pc = v => Math.round(v * 100) + '%';
// reveal a text a few words at a time, the way a subtitle appears
const words = (text, t, per = .14, n = 2) => { const w = text.split(' '), out = []; for (let i = n; i < w.length + n; i += n) out.push({t: +(t + (i / n - 1) * per).toFixed(2), text: w.slice(0, Math.min(i, w.length)).join(' ')}); return out; };
const win = (url, body, tab) => chrome(url, h('div', 'at tc-pg', body), 'tc-win', tab);
const hd = (title, sub, right) => h('div', 'tc-hd', [h('b', 0, title), sub ? h('span', 'tc-sub', sub) : null, h('span', 'tc-fl'), right || null]);

/* ---------- the phone: a vertical video with its rail, caption and tab bar ---------- */
const TI = {
  heart: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
  comment: 'M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z',
  bookmark: 'M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z',
  share: 'M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z',
  music: 'M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z',
  plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  cam: 'M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z'
};
const ti = (k, cls = '') => html(`<svg class="at-i tc-ic ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${TI[k]}"/></svg>`);
const vid = ({hue, sub, desc, who = '@nhathom', ini = 'N', cnt = ['318', '96', '402'], cls = ''}) => h('div', 'tc-v ' + cls, [
  h('div', 'tc-bg', [jar(hue)]),
  sub ? h('div', 'tc-sb', [typeof sub === 'string' ? h('span', 0, sub) : sub]) : null,
  h('div', 'tc-rail', [
    h('div', 'tc-av', [h('i', 0, ini), h('em', 0, [ti('plus')])]),
    h('div', 'tc-ct', [ti('heart'), h('small', 0, cnt[0])]), h('div', 'tc-ct', [ti('comment'), h('small', 0, cnt[1])]),
    h('div', 'tc-ct', [ti('bookmark'), h('small', 0, cnt[2])]), h('div', 'tc-ct', [ti('share'), h('small', 0, 'Chia sẻ')])
  ]),
  h('div', 'tc-inf', [h('b', 0, who), h('span', 'tc-ds', desc), h('span', 'tc-mu', [ti('music'), 'Âm thanh gốc · ' + who.slice(1)])]),
  h('div', 'tc-pg2', [h('i')])
]);
const nav = () => h('div', 'tc-nav', [['home', 'Trang chủ'], ['people', 'Bạn bè'], null, ['chat', 'Hộp thư'], ['person', 'Hồ sơ']].map(x => x ? h('span', 0, [ai(x[0]), h('small', 0, x[1])]) : h('i', 'tc-add', [ti('plus')])));
const phone = (kids, top = true) => handset(h('div', 'tc-scr', [kids, top ? h('div', 'tc-top', [h('span', 0, 'Đang theo dõi'), h('b', 0, 'Dành cho bạn'), ai('search')]) : null, nav()]), 'left tcp');
const panel = kids => h('div', 'at tc-sp', kids);
const card = (kids, cls = '') => h('div', 'tc-cd ' + cls, kids);
const tip = (kids, cls = '') => h('div', 'tc-tip ' + cls, kids);
const ck = (label, cls = '') => h('div', 'tc-ck ' + cls, [h('i', 'tc-cb', [ai('ok')]), h('span', 0, label)]);

/* ---------- the situation: a greeting nobody waits for, and the viewers leave in the first seconds ---------- */
const LEFT = [100, 74, 52, 38, 34, 31, 28, 26];
export function ttFlop(sc, tl) {
  const sub = h('span', 0, ''); tl.swap(sub, [{t: -1, text: ''}, ...words('Xin chào các bạn, hôm nay Nhà Thơm xin giới thiệu mẫu nến mới…', .7, .42, 2)]);
  const a = vid({hue: 24, sub, desc: 'Xin chào các bạn! Hôm nay Nhà Thơm giới thiệu nến mới', cnt: ['3', '0', '0']});
  const b = vid({hue: 196, sub: 'Mẹo hay mỗi ngày', desc: 'Một kênh khác', who: '@kenhkhac', ini: 'K', cnt: ['1,2 N', '48', '90']});
  tl.on(a.querySelector('.tc-pg2 i'), .3, 'run'); tl.on(a, 5.4, 'up');
  const sw = tl.at(h('div', 'tc-swp', [ai('down', 'tc-upi'), h('small', 0, 'Vuốt qua')]), 4.3); tl.on(sw, 5.5, 'gone');
  const bars = h('div', 'tc-rt', LEFT.map((v, i) => tl.at(h('div', 'tc-rb' + (i === 3 ? ' k' : ''), [h('em', 0, v + '%'), h('i', 0, null, {style: `--v:${v}`}), h('small', 0, i + ' s')]), 1 + i * .3)));
  tl.on(bars.children[3], 4.5, 'hot');
  const mark = tl.at(h('div', 'tc-pt', [h('b', 0, pc(T.hooks[0][1])), h('span', 0, 'còn xem sau giây thứ ba')]), 4.5);
  const note = tl.at(tip([ai('warn'), h('span', 0, [h('b', 0, 'Mở bằng lời chào: '), 'nhiều người đã lướt đi trước giây thứ ba.'])], 'warn'), 6.4);
  tl.go(a, 2.4, {px: .5, py: .5}); tl.go(bars.children[3], 4.1, {px: .5, py: .3}); tl.go(note, 6.9, {px: .5});
  const pn = panel([card([h('div', 'tc-ph', [h('b', 0, 'Người còn xem theo từng giây'), pill('Số mẫu', 'warn')]), bars, mark]), note]);
  return wrap([phone([b, a, sw]), pn, callout(sc.callout, tl, sc.callAt ?? 7, {right: '24px', bottom: '34px'})]);
}

/* ---------- the idea board: ideas come from what customers ask ---------- */
const GROUPS = [
  ['Hướng dẫn', 150, [[T.questions[1][0], T.questions[1][1]], [T.questions[2][0], T.questions[2][1]], [T.questions[3][0], T.questions[3][1]]]],
  ['Hậu trường', 34, [[T.series.eps[3][1], 0], ['Rót sáp từ đầu đến cuối', 0], ['Chọn mùi cho mẻ mới', 0]]],
  ['So sánh', 212, [[T.questions[0][0], T.questions[0][1]], ['Hũ thủy tinh và hũ sứ', 0], ['Nến thơm và tinh dầu thơm phòng', 0]]]
];
export function ttIdeas(sc, tl) {
  let t = .7, n = 0;
  const cols = GROUPS.map(([name, hue, list]) => h('div', 'tc-gp', [
    h('div', 'tc-gh', [h('b', 0, name), h('span', 'tc-n', String(list.length))]),
    list.map(([q, k]) => { n++; const c = h('div', 'tc-id', [h('b', 0, q), k ? h('small', 'tc-src', [ai('chat'), `Từ câu khách hỏi · ${k} lần`]) : h('small', 'tc-src own', 'Ý của xưởng')]); tl.at(c, t); t += .26; return c; })
  ], {style: `--h:${hue}`}));
  const first = cols[0].children[1];
  tl.on(first, 5.2, 'sel');
  const total = h('b', 'tc-big', '0'); tl.swap(total, [{t: -1, text: '0'}, {t: 3, text: '3'}, {t: 3.5, text: '6'}, {t: 4, text: '9'}]);
  const top = card([h('div', 'tc-tr', [h('div', 'tc-tc', [total, h('span', 0, 'ý sẵn sàng')]), h('span', 'tc-rule', [ai('info'), 'Luôn giữ sẵn ít nhất tám ý, để không bí ý trước giờ quay.']), h('span', 'tc-fl')])], 'tc-bar');
  const btn = button('Chuyển thành kịch bản', {icon: 'edit', pressAt: 6.3}, tl);
  tl.on(first, 6.5, 'done');
  const dn = tl.at(h('span', 'tc-dn', [ai('ok'), 'Đã có kịch bản']), 6.5); first.appendChild(dn);
  const bar = h('div', 'tc-act', [tl.at(h('small', 'tc-nt', 'Chọn một ý, chuyển thành kịch bản bốn nhịp'), 5.2), btn]);
  const tos = toast('Đã thêm vào lịch quay', tl, 6.9);
  tl.go(cols[0].children[1], 4.8, {px: .5, py: .5}); tl.go(btn, 6, {px: .5}); tl.go(btn, 6.3, {px: .5, click: true});
  return wrap([win('studio.nhathom.example › tiktok › y-tuong', [hd('Bảng ý tưởng', 'Nhóm theo việc video làm'), top, h('div', 'tc-g3', cols), bar, tos], 'Bảng ý tưởng'), callout(sc.callout, tl, sc.callAt ?? 7, {right: '30px', bottom: '78px'})]);
}

/* ---------- the four-beat script: picture, spoken line and text on the video, one idea ---------- */
const DUR = [3, 12, 10, 5];
const EX = [['Nến cháy được bao lâu?', 'Cháy được bao lâu?'], ['Cắt bấc ngắn trước mỗi lần thắp.', 'Cắt bấc trước khi thắp'], ['Mình làm cây nến này ở xưởng.', T.maker + ' · thợ làm nến'], ['Nhắn Nhà Thơm để chọn mùi hợp phòng.', 'Nhắn tin để chọn mùi']];
export function ttBeats(sc, tl) {
  const seg = T.beats.map(([n], i) => tl.at(h('i', 'tc-sg', [h('b', 0, n), h('small', 0, DUR[i] + ' giây')], {style: `--w:${DUR[i]}`}), .4 + i * .25));
  const bar = h('div', 'tc-tlb', seg);
  const head = h('div', 'tc-rw hd', ['Nhịp', 'Hình', 'Lời nói', 'Chữ trên video'].map(x => h('span', 0, x)));
  const rows = T.beats.map(([n, s], i) => {
    const r = h('div', 'tc-rw', [h('b', 0, n), h('span', 0, s), h('span', 0, '“' + EX[i][0] + '”'), h('span', 'tc-tx', EX[i][1])]);
    tl.on(r, 2.2 + i * 1.3, 'hot'); tl.on(r, 3.5 + i * 1.3, 'cool'); tl.on(seg[i], 2.2 + i * 1.3, 'hot'); tl.on(seg[i], 3.5 + i * 1.3, 'cool');
    return tl.at(r, 1.1 + i * .2);
  });
  const note = tl.at(tip([ai('ok'), h('span', 0, [h('b', 0, 'Một ý cho cả ba lớp: '), 'lời nói, chữ trên video và phụ đề nói cùng một điều.'])], 'ok'), 7.7);
  tl.go(seg[0], 1.5, {px: .5, py: .5}); tl.go(rows[0], 2.6, {px: .5, py: .5}); tl.go(rows[2], 5.2, {px: .5, py: .5}); tl.go(note, 8, {px: .5});
  return wrap([win('studio.nhathom.example › tiktok › kich-ban', [hd('Kịch bản: ' + T.questions[0][0], '30 giây · bốn nhịp'), bar, h('div', 'tc-tb', [head, rows]), note], 'Kịch bản'), callout(sc.callout, tl, sc.callAt ?? 8.4, {right: '30px', bottom: '34px'})]);
}

/* ---------- the first three seconds: three ways to open the same video ---------- */
const OPEN = [['“Xin chào các bạn, hôm nay…”', 24, 'Lời chào chung'], ['“Nến cháy được bao lâu?”', 58, 'Một câu hỏi'], ['Cận cảnh rót sáp, không lời', 92, 'Một cảnh để xem']];
export function ttHooks(sc, tl) {
  const cards = T.hooks.map(([name, v], i) => {
    const m = h('i', 0, null, {style: `--v:${v}`}); const mt = h('div', 'tc-me', [m]);
    tl.on(mt, 2.4 + i * .8, 'on');
    const c = h('div', 'tc-hk', [
      h('div', 'tc-th', [jar(OPEN[i][1]), h('span', 'tc-tg', '0:00 – 0:03'), h('div', 'tc-sb', [h('span', 0, OPEN[i][0])])]),
      h('b', 0, name), h('small', 'tc-nt', OPEN[i][2]),
      h('div', 'tc-mr', [h('small', 0, 'Còn xem sau giây thứ ba'), tl.at(h('b', 0, pc(v)), 2.6 + i * .8)]), mt
    ]);
    if (i === 2) tl.on(c, 6.8, 'best');
    return tl.at(c, .5 + i * .4);
  });
  const row = h('div', 'tc-g3 hk', cards);
  const win2 = tl.at(pill('Giữ người xem nhất', 'ok'), 6.8); cards[2].appendChild(win2);
  const note = tl.at(tip([ai('info'), h('span', 0, [h('b', 0, 'Số mẫu để minh họa cách so sánh. '), 'Mỗi video thử một cách mở, giữ cách nào giữ được người xem của kênh bạn.'])]), 7.8);
  tl.go(cards[0], 2, {px: .5, py: .4}); tl.go(cards[1], 3.4, {px: .5, py: .4}); tl.go(cards[2], 5, {px: .5, py: .4}); tl.go(note, 8.2, {px: .5});
  return wrap([win('studio.nhathom.example › tiktok › ba-giay-dau', [hd('Ba giây đầu', 'Cùng một video, ba cách mở'), row, note], 'Ba giây đầu'), callout(sc.callout, tl, sc.callAt ?? 6.6, {right: '30px', bottom: '84px'})]);
}

/* ---------- a named series: the profile grid and the shared opening and closing ---------- */
const SER = T.series, STAT = [['Đã đăng', 'ok'], ['Đã đăng', 'ok'], ['Đang quay', 'warn'], ['Ý tưởng', 'muted']];
export function ttSeries(sc, tl) {
  const th = SER.eps.map(([n], i) => {
    const c = h('div', 'tc-tl' + (i > 1 ? ' ph' : ''), [i < 2 ? h('div', 'tc-bg', [jar([24, 58][i])]) : h('div', 'tc-pl', [i === 2 ? ti('cam') : ai('edit'), h('small', 0, STAT[i][0])]), h('b', 0, n)]);
    return tl.at(c, 1.5 + i * .5);
  });
  const prof = h('div', 'tc-prof', [
    h('div', 'tc-pt2', [h('i', 'tc-pa', 'N'), h('div', 0, [h('b', 0, S.page.name + ' (mẫu)'), h('small', 0, '@nhathom')])]),
    h('small', 'tc-bio', S.page.cat),
    tl.at(h('div', 'tc-pls', [ai('list'), h('b', 0, SER.name), h('small', 0, SER.eps.length + ' tập')]), .6),
    h('div', 'tc-gr', th)
  ]);
  const name = h('span', 0, ''); tl.swap(name, [{t: -1, text: ''}, ...words(SER.name, .9, .22, 1)]);
  const eps = SER.eps.map(([n, t], i) => tl.at(h('div', 'tc-ep', [h('i', 'tc-en', String(i + 1)), h('div', 'tc-ex', [h('b', 0, n), h('small', 0, t)]), pill(STAT[i][0], STAT[i][1])]), 2.2 + i * .5));
  const tpl = tl.at(card([h('b', 'tc-ct2', 'Khuôn chung cho mọi tập'), h('div', 'tc-kv', [h('span', 0, 'Mở'), h('b', 0, 'Cận cảnh ngọn nến, một câu hỏi')]), h('div', 'tc-kv', [h('span', 0, 'Kết'), h('b', 0, 'Một lời mời và hẹn tập sau')]), h('div', 'tc-kv', [h('span', 0, 'Tên chuỗi'), h('b', 0, 'Hiện ở góc video')])]), 4.9);
  tl.on(tpl, 5.9, 'sel');
  const nt = tl.at(tip([ai('info'), h('span', 0, 'Mỗi tập cùng cách mở và kết, để người xem nhận ra kênh ngay từ đầu.')]), 6.6);
  tl.go(prof.querySelector('.tc-pls'), 1, {px: .5, py: .5}); tl.go(th[0], 1.9, {px: .5, py: .5}); tl.go(eps[2], 3.9, {px: .5, py: .5}); tl.go(tpl, 5.4, {px: .5, py: .4}); tl.go(nt, 7, {px: .5});
  const pn = panel([card([h('div', 'tc-ph', [h('b', 0, 'Chuỗi video')]), h('div', 'tc-nm', [h('small', 0, 'Tên chuỗi'), h('div', 'tc-in', [name])]), h('div', 'tc-eps', eps)]), tpl, nt]);
  return wrap([phone([prof], false), pn, callout(sc.callout, tl, sc.callAt ?? 7.6, {right: '24px', bottom: '24px'})]);
}

/* ---------- a comment becomes a reply video; a complaint does not ---------- */
const CM = [
  [customer('c01').name, 'Nến này cháy được bao lâu vậy shop?', 'Hỏi nhiều', 'warn', 28],
  [customer('c04').name, 'Có mùi nào không nồng không ạ?', 'Hỏi nhiều', 'warn', 168],
  [customer('c03').name, 'Đẹp quá', 'Khen', 'ok', 215],
  [customer('c09').name, 'Gửi đi tỉnh được không?', 'Hỏi đáp', 'info', 300],
  [customer('c11').name, 'Mình nhận nến bị nứt, sao vậy shop?', 'Khiếu nại', 'bad', 345]
];
export function ttReply(sc, tl) {
  const rows = CM.map(([n, tx, tag, tn, hue], i) => {
    const tg = tl.at(h('em', 'tc-tag ' + tn, tag), 2.4 + i * .6);
    return tl.at(h('div', 'tc-cm', [h('i', 'tc-ca', n.split(' ').pop()[0], {style: `--h:${hue}`}), h('div', 0, [h('b', 0, n), h('span', 0, tx), tg])]), .4 + i * .35);
  });
  const rep = tl.at(h('span', 'tc-rp', [ti('cam'), 'Trả lời bằng video']), 5.9); rows[0].lastChild.appendChild(rep);
  tl.on(rows[0], 5.4, 'sel'); tl.on(rows[4], 5, 'flag');
  const sheet = h('div', 'tc-cs', [h('div', 'tc-csh', [h('b', 0, T.comments + ' bình luận')]), h('div', 'tc-cl', rows)]);
  const v = vid({hue: 24, sub: 'Mẹo đốt nến lần đầu', desc: 'Một phút làm nến · Tập 2', cls: 'sm'});
  const qs = T.questions.slice(0, 3).map(([q, k], i) => { const r = h('div', 'tc-q' + (i === 0 ? ' top' : ''), [h('div', 'tc-qx', [h('b', 0, q), h('small', 0, 'Khách hỏi ' + k + ' lần')]), i === 0 ? h('em', 'tc-go', 'Làm video') : h('span', 'tc-gh2', 'Trong danh sách')]); return tl.at(r, 3.3 + i * .4); });
  const own = tl.at(h('div', 'tc-ow', [h('i', 'tc-ca', 'L', {style: '--h:168'}), h('span', 0, [h('b', 0, 'Anh Long'), ' quay video trả lời ']), pill('Chưa quay', 'warn')]), 6.4);
  const cmp = tl.at(tip([ai('warn'), h('span', 0, [h('b', 0, 'Khiếu nại: '), 'không trả lời công khai bằng video, chuyển cho chăm sóc khách.'])], 'warn'), 7.6);
  tl.go(rows[0], 2.8, {px: .5, py: .5}); tl.go(qs[0], 4.7, {px: .5, py: .5}); tl.go(rows[4], 5.1, {px: .5, py: .5}); tl.go(own, 6.7, {px: .5}); tl.go(cmp, 8, {px: .5});
  const pn = panel([card([h('div', 'tc-ph', [h('b', 0, 'Câu hỏi lặp lại'), pill('Danh sách làm video', 'info')]), h('div', 'tc-qs', qs), own]), cmp]);
  return wrap([phone([v, sheet], false), pn, callout(sc.callout, tl, sc.callAt ?? 8.2, {right: '24px', bottom: '24px'})]);
}

/* ---------- the check before posting ---------- */
export function ttCheck(sc, tl) {
  const sub = h('span', 0, ''); tl.swap(sub, [{t: -1, text: 'Cảm ơn đã xem'}, {t: 6, text: 'Nhắn Nhà Thơm để chọn mùi hợp phòng'}]);
  const rows = T.check.map(([label, ok], i) => {
    const c = ck(label, ok ? '' : 'warn');
    if (ok) tl.on(c, 1.2 + i * .45, 'ok');
    else { const tx = c.querySelector('span'); tl.swap(tx, [{t: -1, text: label}, {t: 6.4, text: 'Đã thêm lời mời ở cảnh kết'}]); tl.on(c, 6.4, 'ok'); }
    return tl.at(c, .6 + i * .3);
  });
  const res = h('div', 'tc-res', [h('i', 'tc-ri', [ai('warn', 'w'), ai('ok', 'o')]), h('b', 0, '')]);
  tl.swap(res.lastChild, [{t: -1, text: 'Có thể đăng · Sửa mục còn lại rồi hẹn giờ'}, {t: 6.7, text: 'Sẵn sàng · Hẹn giờ đăng'}]); tl.on(res, 6.7, 'ok'); tl.at(res, 3.6);
  const btn = button('Hẹn giờ · Thứ 6 · 19:30', {pressAt: 8.2}, tl);
  const left = card([h('small', 'tc-nt', 'Video đang kiểm tra'), h('div', 'tc-th big', [jar(24), h('span', 'tc-tg', 'Tập 2 · 0:30'), h('div', 'tc-sb', [sub])]),
    h('div', 'tc-kv', [h('span', 0, 'Người xuất hiện'), h('b', 0, T.maker + ' · đã đồng ý')]), h('div', 'tc-kv', [h('span', 0, 'Người duyệt'), h('b', 0, 'Chị Hạnh')])]);
  tl.at(left, .3);
  const right = card([h('b', 'tc-ct2', 'Phiếu kiểm tra trước khi đăng'), h('div', 'tc-cks', rows), res, btn]);
  tl.go(rows[0], 1.6, {px: .4}); tl.go(rows[4], 4.8, {px: .4}); tl.go(left.querySelector('.tc-th'), 5.7, {px: .5, py: .6}); tl.go(btn, 7.8, {px: .5}); tl.go(btn, 8.1, {px: .5, click: true});
  const tos = toast('Đã hẹn đăng Thứ 6 · 19:30', tl, 8.6);
  return wrap([win('studio.nhathom.example › tiktok › kiem-tra', [hd('Kiểm tra trước khi đăng', 'Mỗi video một phiếu'), h('div', 'tc-g2', [left, right]), tos], 'Kiểm tra video'), callout(sc.callout, tl, sc.callAt ?? 5.2, {right: '30px', bottom: '34px'})]);
}

/* ---------- reading what kept viewers ---------- */
const VROW = [
  [T.questions[0][0], 'Cảnh rót sáp', .46, 8, 'Giữ cách mở', 'ok'],
  [T.series.eps[1][1], 'Một câu hỏi', .39, 5, 'Giữ cách mở', 'ok'],
  [T.series.eps[3][1], 'Cảnh rót sáp', .41, 4, 'Giữ cách mở', 'ok'],
  [T.series.eps[2][1], 'Lời chào chung', .17, 1, 'Viết lại ba giây đầu', 'warn']
];
export function ttReport(sc, tl) {
  const kp = (l, v, s, i) => tl.at(h('div', 'tc-kp', [h('small', 0, l), h('b', 0, v), h('span', 0, s)]), .4 + i * .3);
  const k = h('div', 'tc-kps', [kp('Lượt xem', T.views, 'video nổi bật', 0), kp('Lượt lưu', T.saves, 'xem lại sau', 1), kp('Bình luận', T.comments, 'có thể thành video trả lời', 2)]);
  const head = h('div', 'tc-vr hd', ['Video', 'Cách mở', 'Xem hết', 'Tin nhắn', 'Việc tiếp'].map(x => h('span', 0, x)));
  const rows = VROW.map(([t, o, v, m, a, tn], i) => {
    const r = h('div', 'tc-vr' + (tn === 'warn' ? ' lo' : ''), [h('b', 0, t), h('span', 0, o), h('span', 'tc-vm', [h('i', 0, null, {style: `--v:${v}`}), h('em', 0, pc(v))]), h('span', 0, String(m)), pill(a, tn)]);
    tl.on(r, 2.9 + i * .4, 'show');
    return tl.at(r, 1.9 + i * .4);
  });
  const tbl = card([h('b', 'tc-ct2', 'Video nào giữ được người xem'), head, rows]);
  const nt = tl.at(tip([ai('warn'), h('span', 0, [h('b', 0, 'Cần ghi nguồn khách: '), 'nhân viên ghi lại khách nhắn tin sau video nào thì mới biết video nào mang tin nhắn.'])], 'warn'), 5.8);
  tl.go(k, 1.4, {px: .5, py: .5}); tl.go(rows[0], 3, {px: .5, py: .5}); tl.go(rows[3], 4.4, {px: .5, py: .5}); tl.go(nt, 6.2, {px: .5});
  return wrap([win('studio.nhathom.example › bao-cao › tiktok', [hd('Đọc số của video', 'Tháng 9/2026 · số mẫu'), k, tbl, nt], 'Số liệu video'), callout(sc.callout, tl, sc.callAt ?? 6.8, {right: '30px', bottom: '28px'})]);
}

export const mocks = {ttFlop, ttIdeas, ttBeats, ttHooks, ttSeries, ttReply, ttCheck, ttReport};
