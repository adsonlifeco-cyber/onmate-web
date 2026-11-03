// Film kit "overview": the four-mini-screens card of the group overviews. It reuses the google and zalo screens in miniature.
import {h, html, jar} from '../film-kit.js';
import {ico, brand, P} from './core.js';
import {glogo, gAd} from './google.js';
import {zaloPhone} from './zalo.js';

export const deps = ['google', 'zalo'];

/* ---------- overview: four places customers are (mini screens) ---------- */
export function tiles(sc, tl) {
  const minis = {
    google: () => h('div', 'pf mini g', [h('div', 'mh', [glogo('xs'), h('div', 'pf-sbox xs', [ico('search', 'pf-mag'), h('span', 'pf-q', 'nến thơm thiên nhiên')])]), h('div', 'pf-gbody', [gAd({n: 'Nhà Thơm (mẫu)', u: 'nhathom.example', t: 'Nến thơm thiên nhiên | Nhà Thơm', s: 'Sáp thiên nhiên, hương dịu.'}, tl, null, false), h('div', 'pf-g', [h('div', 'pf-gt', 'Cách chọn nến thơm cho phòng ngủ'), h('p', 'pf-gd', 'Gợi ý chọn hương và loại sáp.')])])]),
    facebook: () => h('div', 'pf mini fb', [h('div', 'mh', [h('i', 'pf-gf', 'NT'), h('div', 0, [h('b', 0, 'Nhà Thơm (mẫu)'), h('small', 0, 'Được tài trợ')]), ico('more', 'pf-gm3')]), h('p', 'mt', 'Góc thư giãn cuối ngày với hương nến dịu.'), h('div', 'mi', [jar(34)]), h('div', 'mc', [h('div', 0, [h('small', 0, 'nhathom.example'), h('b', 0, 'Bộ sưu tập nến thơm')]), h('span', 0, 'Xem thêm')]), h('div', 'mr', [h('span', 0, 'Thích'), h('span', 0, 'Bình luận'), h('span', 0, 'Chia sẻ')])]),
    youtube: () => h('div', 'pf mini yt', [h('div', 'mv', [jar(28), h('span', 'pf-vbadge', 'Quảng cáo · 0:15'), h('div', 'pf-skip ready', [h('span', 0, 'Bỏ qua'), ico('skip')]), h('div', 'pf-vbar', [h('i', 'pf-vp on')])]), h('div', 'mb', [h('i', 'pf-gf', 'NT'), h('div', 0, [h('b', 0, 'Cách thắp nến an toàn'), h('small', 0, 'Quảng cáo · Nhà Thơm (mẫu)')]), h('span', 'pf-ybtn', 'Xem thêm')])]),
    zalo: () => { const body = zaloPhone([{w: 'me', x: 'Shop ơi, nến hương nhài còn không ạ?'}, {w: 'oa', x: 'Dạ chào bạn, Nhà Thơm xin chào ạ 🌿'}], new (tl.constructor)(), {start: 0}); body.querySelectorAll('.typing').forEach(n => n.remove()); body.querySelectorAll('.zl-m,.zl-date').forEach(n => n.classList.add('on')); return h('div', 'pf mini zlm', [body]); }
  };
  const step = (sc.d - 3) / (sc.tiles || []).length;
  const g = h('div', 'pf-tiles', (sc.tiles || []).map((x, i) => tl.at(h('div', 'pf-tile', [h('div', 'pf-tp', [(minis[x.k] || minis.google)()]), h('div', 'pf-tl', [brand(x.k) || h('i', 'pf-bd', x.t[0]), h('div', 0, [h('b', 0, x.t), h('small', 0, x.s)])])]), .5 + i * step)));
  return h('div', 'mk-fill', [g]);
}


export const mocks = {tiles};
