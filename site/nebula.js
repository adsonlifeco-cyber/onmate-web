/* ONMATE inner pages: Nebula sky + one space scene per page group (decorative only, CSS/SVG, no canvas/WebGL).
   Skips the 3D journey. Scene is chosen from the URL; layout is built in real pixels and rebuilt when the width changes.
   The home page keeps its own sky (.hx-sky): here it only gets a light "quiet things happen" layer on top of it (scene "home"). */
(() => {
  const b = document.body;
  if (!b || b.classList.contains('pw-journey')) return;
  const home = b.classList.contains('pw-home');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const MAP = [
    ['/gioi-thieu/', 'orbits'], ['/du-an/', 'constellation'], ['/blog/', 'comets'], ['/lien-he/', 'signal'], ['/phan-mem/', 'stream'],
    ['/dich-vu/quang-cao-da-kenh/', 'ads'], ['/dich-vu/website-landing-page/', 'web'], ['/dich-vu/seo/', 'seo'], ['/dich-vu/social-media/', 'social'],
    ['/dich-vu/ai-tu-dong-hoa/', 'ai'], ['/dich-vu/du-lieu-phan-tich/', 'data'], ['/dich-vu/tu-van-chien-luoc/', 'strategy'],
    ['/dich-vu/dao-tao-digital-marketing/', 'training'], ['/dich-vu/crm-quan-ly-khach-hang/', 'crm'], ['/dich-vu/thuong-mai-dien-tu/', 'commerce'], ['/dich-vu/', 'starmap']
  ];
  const hit = MAP.find(m => location.pathname.startsWith(m[0]));
  const scene = home ? 'home' : hit ? hit[1] : 'constellation';

  let sky, box;
  if (home) {
    sky = document.querySelector('.hx-sky');
    if (!sky) return;
    box = document.createElement('div');
    box.className = 'nb-scene hx-fx';
    sky.appendChild(box);
    // nothing to animate in a hidden tab: pause the layer
    document.addEventListener('visibilitychange', () => box.classList.toggle('is-paused', document.hidden));
  } else {
    sky = document.createElement('div');
    sky.className = 'nb-sky';
    sky.setAttribute('aria-hidden', 'true');
    sky.dataset.scene = scene;
    sky.innerHTML = '<div class="nb-neb"></div><i class="nb-st s1"></i><i class="nb-st s2"></i><i class="nb-st s3"></i><div class="nb-scene"></div>';
    b.insertBefore(sky, b.firstChild);
    document.documentElement.classList.add('nb-on');
    box = sky.querySelector('.nb-scene');
  }

  /* ---------- helpers ---------- */
  let seed = 0;
  for (const c of scene) seed = (seed * 31 + c.charCodeAt(0)) >>> 0;
  const rnd = () => { seed = (seed + 0x6d2b79f5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const n = v => Math.round(v * 10) / 10;
  const K = ['k-c', 'k-v', 'k-m', 'k-w'];
  const A = (cls, x, y, css, inner) => `<i class="nb-a ${cls}" style="${x === undefined ? '' : `left:${n(x)}px;top:${n(y)}px;`}${css || ''}">${inner || ''}</i>`;
  let W = 0, H = 0, S = 0, mob = false;

  // an orbit: optional tilt/squash, a faint ring and satellites riding a rotating rim
  const orbit = (cx, cy, d, t, o = {}) => {
    const sats = (o.sats || []).map(s => `<i class="nb-sat ${s.c} ${s.k || ''}" style="--d:${n(d)}px;--s:${s.s}px;--ang:${s.a}deg"></i>`).join('');
    return `<i class="nb-a" style="left:${n(cx)}px;top:${n(cy)}px"><i class="nb-tilt" style="--tilt:${o.tilt || 0}deg;--sq:${o.sq || 1}"><i class="nb-a nb-ring ${o.dash ? 'dash' : ''} ${o.c || 'k-v'}" style="--d:${n(d)}px;--o:${o.o || 0.24}"></i><i class="nb-spin" style="--t:${t}s;--dir:${o.dir || 'normal'}">${sats}</i></i></i>`;
  };
  const dust = (n0, x0, x1, y0, y1, big) => { let h = ''; for (let i = 0; i < n0; i++) h += A(`nb-dot ${K[i % 4]}`, x0 + rnd() * (x1 - x0), y0 + rnd() * (y1 - y0), `--s:${n(2 + rnd() * (big || 2))}px;--t:${n(3 + rnd() * 4)}s;--dl:${n(-rnd() * 5)}s`); return h; };
  const lines = (paths, c, w, dash) => `<svg viewBox="0 0 ${n(W)} ${n(H)}" class="${c}" aria-hidden="true">${paths.map(d => `<path d="${d}" fill="none" stroke="currentColor" stroke-opacity="${w}" stroke-width="1"${dash ? ' stroke-dasharray="4 7"' : ''}/>`).join('')}</svg>`;
  const pt = (fx, fy) => [W * fx, H * fy];

  /* ---------- scenes ---------- */
  const SC = {
    // Trang chủ: a few quiet things on the fixed sky: a meteor every ~7 s, twinkling dots, a couple of sparks, two softly breathing glows
    home() {
      let h = A('nb-glow hx-breathe k-v', ...pt(mob ? 0.84 : 0.86, mob ? 0.16 : 0.2), `--d:${n(S * (mob ? 0.95 : 0.8))}px;--o:.22;--t:11s`)
            + A('nb-glow hx-breathe k-c', ...pt(mob ? 0.1 : 0.08, 0.78), `--d:${n(S * (mob ? 0.85 : 0.7))}px;--o:.17;--t:14s;--dl:-5s`);
      h += dust(mob ? 8 : 14, 0, W, 0, H, 1.4);
      if (reduced) return h;
      const N = mob ? 2 : 3, T = mob ? 16 : 22;
      for (let i = 0; i < N; i++) {
        h += A(`hx-meteor ${i === 1 ? 'k-c' : 'k-w'}`, W * (0.5 + rnd() * 0.35), H * (0.04 + rnd() * 0.24),
          `--a:${n(20 + rnd() * 12)}deg;--len:${n(110 + rnd() * 70)}px;--go:${n((mob ? 260 : 380) + rnd() * 140)}px;--t:${T}s;--dl:${n(-(i * T / N + rnd() * 1.5))}s`);
      }
      for (let i = 0; i < (mob ? 2 : 3); i++) {
        const x = W * (0.5 + rnd() * 0.45), y = H * (0.1 + rnd() * 0.75), t = 5 + rnd() * 3;
        h += A(`nb-spark ${i % 2 ? 'k-m' : 'k-c'}`, x, y, `--dx:${n((rnd() - 0.5) * 120)}px;--dy:${n(-30 - rnd() * 70)}px;--t:${n(t)}s;--dl:${n(-rnd() * t)}s`);
      }
      return h;
    },
    // Giới thiệu: a small solar system
    orbits() {
      const [cx, cy] = mob ? pt(0.72, 0.2) : pt(0.8, 0.34);
      let h = A('nb-glow k-v', cx, cy, `--d:${n(S * 1.6)}px;--o:.2`) + A('nb-glow k-a', cx, cy, `--d:${n(S * 0.26)}px;--o:.85`) + A('nb-dot k-w', cx, cy, '--s:7px');
      h += orbit(cx, cy, S * 0.55, 34, { tilt: -16, sq: 0.44, sats: [{ c: 'k-v', k: 'planet', s: 16, a: 40 }] });
      h += orbit(cx, cy, S * 0.95, 62, { tilt: -16, sq: 0.44, dir: 'reverse', c: 'k-c', sats: [{ c: 'k-c', k: 'planet', s: 11, a: 200 }, { c: 'k-w', s: 5, a: 20 }] });
      h += orbit(cx, cy, S * 1.42, 96, { tilt: -16, sq: 0.44, c: 'k-m', dash: 1, sats: [{ c: 'k-m', k: 'planet', s: 13, a: 110 }] });
      return h + dust(mob ? 8 : 16, W * 0.4, W, 0, H);
    },
    // Dự án: a constellation of finished work
    constellation() {
      const P = mob ? [[.62, .1], [.8, .06], [.9, .2], [.72, .3], [.86, .42], [.66, .52], [.8, .64], [.92, .78], [.7, .84]] : [[.58, .2], [.66, .1], [.76, .2], [.86, .1], [.94, .28], [.83, .4], [.7, .46], [.62, .62], [.74, .74], [.88, .66], [.8, .9]];
      const E = mob ? [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [3, 5], [1, 3]] : [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [2, 5], [5, 9], [6, 8]];
      const q = P.map(p => pt(p[0], p[1]));
      let h = lines(E.map(([a, c]) => `M${n(q[a][0])} ${n(q[a][1])}L${n(q[c][0])} ${n(q[c][1])}`), 'k-c', 0.3);
      q.forEach((p, i) => { h += A(`nb-dot ${i % 3 === 0 ? 'k-w' : K[i % 3]}`, p[0], p[1], `--s:${i % 4 === 0 ? 8 : 4.5}px;--t:${n(3 + rnd() * 3)}s;--dl:${n(-rnd() * 4)}s`); });
      return `<i class="nb-a nb-drift" style="inset:0">${h}</i>` + dust(mob ? 8 : 14, 0, W, 0, H);
    },
    // Blog: comets crossing the sky
    comets() {
      let h = A('nb-planet k-v', W * 0.97, H * 1.02, `--d:${n(S * 0.95)}px;opacity:.5`);
      const N = mob ? 4 : 6;
      for (let i = 0; i < N; i++) {
        const t = 8 + rnd() * 6;
        h += A(`nb-comet ${K[i % 4]}`, -W * 0.15 + rnd() * W * 0.55, -H * 0.05 + rnd() * H * 0.5, `--a:${n(21 + rnd() * 9)}deg;--len:${n(140 + rnd() * 160)}px;--go:${n(W * 1.3 + 300)}px;--t:${n(t)}s;--dl:${n(-rnd() * t)}s`);
      }
      return h + dust(mob ? 8 : 14, 0, W, 0, H);
    },
    // Liên hệ: a beacon sending signal, replies flying back (soft glows and sparks only: no hard ring or planet, the sky is fixed and they would hang behind the form)
    signal() {
      const [bx, by] = mob ? pt(0.72, 0.24) : pt(0.78, 0.4), [sx, sy] = pt(0.16, 0.8);
      let h = lines([`M${n(sx)} ${n(sy)}L${n(bx)} ${n(by)}`], 'k-c', 0.18, 1);
      h += A('nb-glow k-c', bx, by, `--d:${n(S * 1.2)}px;--o:.2`) + A('nb-dot k-w', bx, by, '--s:6px');
      h += A('nb-glow k-m', sx, sy, `--d:${n(S * 0.5)}px;--o:.35`) + A('nb-dot k-m', sx, sy, '--s:7px');
      for (let i = 0; i < 4; i++) h += A('nb-spark k-c', sx, sy, `--dx:${n(bx - sx)}px;--dy:${n(by - sy)}px;--t:6s;--dl:${n(-i * 1.5)}s`);
      return h + dust(mob ? 8 : 12, 0, W, 0, H);
    },
    // Phần mềm: data raining down the right half
    stream() {
      const N = mob ? 9 : 16;
      let cols = '';
      for (let i = 0; i < N; i++) {
        const t = 10 + rnd() * 14;
        cols += A(`nb-col ${K[i % 3]}`, W * (mob ? 0.3 : 0.38) + rnd() * W * (mob ? 0.68 : 0.6), -120, `--t:${n(t)}s;--o:${n(0.14 + rnd() * 0.3)};animation-delay:${n(-rnd() * t)}s`);
      }
      return `<i class="nb-a nb-grid" style="--gx:75%;--gy:40%"></i>` + `<i class="nb-stream">${cols}</i>` + A('nb-scan k-c', 0, -160, '') + dust(mob ? 8 : 12, 0, W, 0, H);
    },
    // /dich-vu/: the ten service groups as a rotating map around ONMATE
    starmap() {
      const [cx, cy] = mob ? pt(0.7, 0.22) : pt(0.76, 0.4);
      let h = A('nb-glow k-v', cx, cy, `--d:${n(S * 1.7)}px;--o:.2`) + A('nb-compass k-c', cx, cy, `--d:${n(S * 2)}px`);
      h += A('nb-ring dash k-c', cx, cy, `--d:${n(S * 0.95)}px;--o:.18`) + A('nb-ring dash k-v', cx, cy, `--d:${n(S * 1.5)}px;--o:.16`);
      let sp = '';
      for (let i = 0; i < 10; i++) sp += `<i class="nb-a nb-spoke ${K[i % 3]}" style="--len:${n(S * (0.66 + (i % 3) * 0.17))}px;--ang:${i * 36 + 9}deg;--dl:${n(-i * 0.7)}s"></i>`;
      h += `<i class="nb-a" style="left:${n(cx)}px;top:${n(cy)}px"><i class="nb-spin" style="--t:170s">${sp}</i></i>`;
      h += A('nb-planet k-c', cx, cy, `--d:${n(S * 0.16)}px`) + A('nb-glow k-w', cx, cy, `--d:${n(S * 0.3)}px;--o:.4`);
      return h + dust(mob ? 8 : 12, 0, W, 0, H);
    },
    // Quảng cáo đa kênh: signals hit a target
    ads() {
      const [tx, ty] = mob ? pt(0.7, 0.3) : pt(0.78, 0.4);
      let h = A('nb-glow k-m', tx, ty, `--d:${n(S * 1.1)}px;--o:.22`) + lines([`M${n(tx - S * 0.6)} ${n(ty)}H${n(tx + S * 0.6)}`, `M${n(tx)} ${n(ty - S * 0.6)}V${n(ty + S * 0.6)}`], 'k-c', 0.16);
      [0.3, 0.6, 0.95].forEach((r, i) => { h += A(`nb-ring dash ${i % 2 ? 'k-v' : 'k-c'}`, tx, ty, `--d:${n(S * r)}px;--o:.22`); });
      h += A('nb-dot k-w', tx, ty, '--s:8px');
      const src = [pt(0.04, 0.1), pt(0.02, 0.58), pt(0.2, 0.9)];
      src.forEach((s, i) => {
        const dx = tx - s[0], dy = ty - s[1], D = Math.hypot(dx, dy), a = Math.atan2(dy, dx) * 180 / Math.PI;
        h += A(`nb-comet nb-shot ${K[i]}`, s[0], s[1], `--a:${n(a)}deg;--len:200px;--go:${n(D - 200)}px;--t:6s;--dl:${n(-i * 2)}s`);
        h += A('nb-pulse nb-hit k-m', tx, ty, `--d:${n(S * 0.95)}px;--t:6s;--dl:${n(-i * 2)}s`);
      });
      return h + dust(mob ? 8 : 12, 0, W, 0, H);
    },
    // Website: a page layout being built from stars
    web() {
      const x0 = mob ? W * 0.1 : W * 0.5, w0 = mob ? W * 0.84 : W * 0.46, y0 = mob ? H * 0.3 : H * 0.14, h0 = mob ? H * 0.46 : H * 0.62;
      const R = [[0, 0, 1, .07], [0, .12, 1, .34], [0, .52, .31, .28], [.345, .52, .31, .28], [.69, .52, .31, .28], [0, .88, 1, .08]];
      let h = `<i class="nb-a nb-grid" style="--gx:75%;--gy:50%"></i>`;
      R.forEach((r, i) => {
        const x = x0 + r[0] * w0, y = y0 + r[1] * h0, w = r[2] * w0, hh = r[3] * h0, dl = n(i * 1.4);
        h += A(`nb-box ${i % 2 ? 'k-v' : 'k-c'}`, x, y, `width:${n(w)}px;height:${n(hh)}px;--dl:${dl}s`);
        h += A('nb-dot k-w', x, y, `--s:3.5px;--dl:${n(-i)}s`) + A('nb-dot k-w', x + w, y + hh, `--s:3.5px;--dl:${n(-i * 0.7)}s`);
      });
      return h + A('nb-glow k-c', x0 + w0 * 0.6, y0 + h0 * 0.4, `--d:${n(S * 1.2)}px;--o:.12`) + dust(mob ? 8 : 12, 0, W, 0, H);
    },
    // SEO: a planet rising, radar sweeping, rankings climbing
    seo() {
      const cx = mob ? W * 0.68 : W * 0.78, D = S * 1.8, cy = H + S * 0.34;
      let h = `<i class="nb-a nb-float" style="inset:0">${A('nb-planet k-v', cx, cy, `--d:${n(D)}px`)}${A('nb-sweep k-c', cx, cy, `--d:${n(D)}px`)}${A('nb-ring dash k-c', cx, cy, `--d:${n(D * 1.22)}px;--o:.2`)}</i>`;
      h += A('nb-glow k-c', cx, H, `--d:${n(S * 2)}px;--o:.2`);
      const N = mob ? 7 : 11;
      for (let i = 0; i < N; i++) { const t = 16 + rnd() * 16; h += A('nb-rise', W * (0.42 + rnd() * 0.56), H + 30, `--t:${n(t)}s;--dl:${n(-rnd() * t)}s`, A(`nb-dot ${i % 3 ? 'k-c' : 'k-w'}`, 0, 0, `--s:${n(3 + rnd() * 3)}px`)); }
      return h + dust(mob ? 8 : 12, 0, W, 0, H);
    },
    // Social: bubbles of different sizes floating up
    social() {
      const N = mob ? 12 : 20;
      let h = '';
      for (let i = 0; i < N; i++) {
        const d = 22 + Math.pow(rnd(), 2) * 110, t = 26 + rnd() * 26;
        h += A('nb-rise', rnd() * W, H + 130, `--t:${n(t)}s;--dl:${n(-rnd() * t)}s`, A(`nb-orb ${K[i % 3]}`, 0, 0, `--d:${n(d)}px;--o:${n(0.22 + rnd() * 0.3)};--sw:${n(15 + rnd() * 40)}px;--ts:${n(6 + rnd() * 6)}s;--dl:${n(-rnd() * 6)}s`));
      }
      return h + dust(mob ? 6 : 10, 0, W, 0, H);
    },
    // AI: a neural net with signals running along it
    ai() {
      const xs = mob ? [0.2, 0.46, 0.72, 0.94] : [0.54, 0.66, 0.78, 0.9], cnt = [4, 5, 5, 4], L = [];
      xs.forEach((fx, li) => { const row = []; for (let j = 0; j < cnt[li]; j++) row.push([W * fx + (rnd() - 0.5) * 24, H * (0.14 + (j + 0.5) / cnt[li] * 0.72) + (rnd() - 0.5) * 30]); L.push(row); });
      const E = [];
      for (let li = 0; li < L.length - 1; li++) L[li].forEach(a => { const c = L[li + 1]; const i1 = Math.floor(rnd() * c.length); let i2 = (i1 + 1 + Math.floor(rnd() * (c.length - 1))) % c.length; E.push([a, c[i1]], [a, c[i2]]); });
      let h = lines(E.map(([a, c]) => `M${n(a[0])} ${n(a[1])}L${n(c[0])} ${n(c[1])}`), 'k-v', 0.26);
      L.flat().forEach((p, i) => { h += A(`nb-dot ${i % 3 ? 'k-c' : 'k-w'}`, p[0], p[1], `--s:${i % 5 === 0 ? 7 : 4.5}px;--t:${n(2.5 + rnd() * 3)}s;--dl:${n(-rnd() * 4)}s`); });
      for (let i = 0; i < 12; i++) { const e = E[Math.floor(rnd() * E.length)], t = 3.2 + rnd() * 3; h += A(`nb-spark ${i % 2 ? 'k-c' : 'k-m'}`, e[0][0], e[0][1], `--dx:${n(e[1][0] - e[0][0])}px;--dy:${n(e[1][1] - e[0][1])}px;--t:${n(t)}s;--dl:${n(-rnd() * t)}s`); }
      return A('nb-glow k-v', W * 0.76, H * 0.46, `--d:${n(S * 1.4)}px;--o:.18`) + h + dust(mob ? 6 : 10, 0, W, 0, H);
    },
    // Dữ liệu: tilted data rings + a scanning grid
    data() {
      const [cx, cy] = mob ? pt(0.72, 0.28) : pt(0.78, 0.46);
      let h = `<i class="nb-a nb-grid" style="--gx:78%;--gy:46%"></i>` + A('nb-glow k-c', cx, cy, `--d:${n(S * 1.3)}px;--o:.18`);
      h += orbit(cx, cy, S * 0.5, 50, { tilt: -20, sq: 0.5, c: 'k-c', sats: [{ c: 'k-c', s: 6, a: 30 }, { c: 'k-w', s: 4, a: 160 }, { c: 'k-c', s: 5, a: 250 }] });
      h += orbit(cx, cy, S * 0.95, 80, { tilt: 18, sq: 0.4, dir: 'reverse', c: 'k-v', sats: [{ c: 'k-v', s: 7, a: 80 }, { c: 'k-m', s: 5, a: 190 }, { c: 'k-w', s: 4, a: 300 }] });
      h += orbit(cx, cy, S * 1.4, 120, { tilt: -8, sq: 0.3, dash: 1, c: 'k-c', sats: [{ c: 'k-c', s: 6, a: 10 }, { c: 'k-m', s: 5, a: 140 }] });
      return h + A('nb-dot k-w', cx, cy, '--s:7px') + A('nb-scan k-c', 0, -160, '') + dust(mob ? 8 : 12, 0, W, 0, H);
    },
    // Chiến lược: a star chart with a route between waypoints
    strategy() {
      const P = (mob ? [[.15, .85], [.35, .62], [.55, .7], [.7, .42], [.85, .5], [.92, .22]] : [[.5, .82], [.6, .58], [.7, .66], [.79, .38], [.88, .46], [.95, .2]]).map(p => pt(p[0], p[1]));
      const path = P.map((p, i) => `${i ? 'L' : 'M'}${n(p[0])} ${n(p[1])}`).join('');
      let h = A('nb-compass k-v', W * (mob ? 0.7 : 0.76), H * (mob ? 0.4 : 0.45), `--d:${n(S * 1.7)}px`) + lines([path], 'k-c', 0.34, 1);
      P.forEach((p, i) => { h += A('nb-ring k-v', p[0], p[1], `--d:26px;--o:.45`) + A('nb-dot nb-step k-w', p[0], p[1], `--s:5px;--dl:${n(i * 2)}s`); });
      h += A('nb-dot nb-offset k-w', 0, 0, `--s:7px;offset-path:path('${path}');--t:16s`);
      return h + dust(mob ? 8 : 12, 0, W, 0, H);
    },
    // Đào tạo: stairs of stars, one star climbing
    training() {
      const P = (mob ? [[.12, .9], [.3, .76], [.48, .62], [.66, .48], [.82, .34], [.94, .2]] : [[.52, .86], [.6, .72], [.69, .58], [.78, .44], [.87, .3], [.95, .16]]).map(p => pt(p[0], p[1]));
      let path = `M${n(P[0][0])} ${n(P[0][1])}`;
      for (let i = 1; i < P.length; i++) path += `H${n(P[i][0])}V${n(P[i][1])}`;
      let h = lines([path], 'k-c', 0.3, 1);
      P.forEach((p, i) => { h += A(`nb-dot nb-step ${i % 2 ? 'k-a' : 'k-w'}`, p[0], p[1], `--s:6px;--dl:${n(i * 1.8)}s`); });
      h += A('nb-dot nb-offset k-a', 0, 0, `--s:8px;offset-path:path('${path}');--t:13s`);
      h += A('nb-glow k-a', P[5][0], P[5][1], `--d:${n(S * 0.7)}px;--o:.16`);
      for (let i = 0; i < (mob ? 7 : 11); i++) { const t = 30 + rnd() * 22; h += A('nb-rise', rnd() * W, H + 20, `--t:${n(t)}s;--dl:${n(-rnd() * t)}s`, A(`nb-dot ${i % 2 ? 'k-a' : 'k-w'}`, 0, 0, `--s:${n(2 + rnd() * 2.5)}px`)); }
      return h + dust(mob ? 6 : 10, 0, W, 0, H);
    },
    // CRM: customers orbiting one core
    crm() {
      const [cx, cy] = mob ? pt(0.72, 0.28) : pt(0.78, 0.42);
      let h = A('nb-glow k-m', cx, cy, `--d:${n(S * 0.9)}px;--o:.38`) + A('nb-ring k-m', cx, cy, `--d:${n(S * 0.3)}px;--o:.4`) + A('nb-planet k-m', cx, cy, `--d:${n(S * 0.18)}px`);
      [[0.55, 40, 3, 'k-c'], [0.95, 66, 5, 'k-v'], [1.4, 100, 7, 'k-w']].forEach(([r, t, c, col], i) => {
        const sats = []; for (let j = 0; j < c; j++) sats.push({ c: K[(i + j) % 4], s: 6 + (j % 3) * 1.5, a: j * (360 / c) + i * 17 });
        h += orbit(cx, cy, S * r, t, { c: col, dash: i === 2, dir: i === 1 ? 'reverse' : 'normal', sats });
      });
      return h + dust(mob ? 8 : 12, 0, W, 0, H);
    },
    // Thương mại điện tử: crates in orbit around a planet
    commerce() {
      const [cx, cy] = mob ? pt(0.72, 0.26) : pt(0.8, 0.48);
      let h = A('nb-glow k-a', cx, cy, `--d:${n(S * 1.1)}px;--o:.24`) + A('nb-planet k-a', cx, cy, `--d:${n(S * 0.46)}px`);
      h += orbit(cx, cy, S * 1.5, 46, { tilt: -24, sq: 0.34, dash: 1, c: 'k-m', o: 0.32, sats: [0, 90, 180, 270].map((a, i) => ({ c: K[i], k: 'crate', s: 11, a })) });
      h += orbit(cx, cy, S * 0.9, 30, { tilt: 14, sq: 0.5, dir: 'reverse', c: 'k-c', sats: [{ c: 'k-w', k: 'planet', s: 9, a: 60 }, { c: 'k-c', k: 'crate', s: 8, a: 230 }] });
      return h + dust(mob ? 8 : 14, 0, W, 0, H);
    }
  };

  /* ---------- build / rebuild ---------- */
  const build = () => {
    W = Math.max(320, window.innerWidth); H = Math.max(480, window.innerHeight);
    mob = W < 700; S = Math.min(W * 0.7, H * 0.8);
    seed = 0; for (const c of scene) seed = (seed * 31 + c.charCodeAt(0)) >>> 0;
    box.innerHTML = (SC[scene] || SC.constellation)();
  };
  build();
  let lastW = innerWidth, timer = 0;
  addEventListener('resize', () => {
    clearTimeout(timer);
    timer = setTimeout(() => { if (Math.abs(innerWidth - lastW) > 80 || (innerWidth < 700) !== (lastW < 700)) { lastW = innerWidth; build(); } }, 220);
  }, { passive: true });

  /* gentle star parallax while scrolling */
  if (!home && !reduced) {
    let tick = 0;
    addEventListener('scroll', () => {
      if (tick) return;
      tick = requestAnimationFrame(() => { tick = 0; sky.style.setProperty('--nb-sy', Math.min(scrollY, 6000)); });
    }, { passive: true });
  }
})();
