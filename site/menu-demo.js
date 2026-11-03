// Silent step-by-step demo "video" shown on the right of the Dịch vụ menu page.
// Data and screenshots come from scripts/build-menu-demos.mjs (dist/menu-demos/).
// Three kinds of film are played from the same data:
//   overview  - one step per service group            (menu just opened)
//   group     - four representative services of a group (a group is hovered / selected)
//   service   - the four screens of one service         (a service is hovered / focused)
// A film is a pure function of one clock (T): title card -> N steps (a cursor travels to a
// button, clicks, the camera zooms into it) -> end card. Pausing, seeking and looping are just
// changes to T, so the same code serves the autoplay, the progress segments and the tests.
const BASE = '/menu-demos/';
const V = '1';
const TITLE = 2300, STEP = 3800, END = 2300, R = 300;
const MOVE_A = 500, MOVE_B = 1700, CLICK = 1760, ZOOM_A = 1850, ZOOM_B = 3350;
const OVERVIEW_STEP = 1;      // which screen of a group's first service represents the group
const OVERVIEW_SPEED = 1.45;  // nine groups: shorter steps than a four-step film

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const eio = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const eo = t => 1 - Math.pow(1 - t, 3);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
// k items spread evenly over the list (first and last included)
const spread = (arr, k) => {
  const n = arr.length, m = Math.min(k, n);
  return [...new Set(Array.from({length: m}, (_, i) => Math.round(i * (n - 1) / Math.max(1, m - 1))))].map(i => arr[i]);
};

const manifests = new Map();
const loadGroup = g => {
  if (!manifests.has(g)) manifests.set(g, fetch(`${BASE}${g}.json?v=${V}`).then(r => (r.ok ? r.json() : {})).catch(() => ({})));
  return manifests.get(g);
};

const CURSOR = '<svg viewBox="0 0 20 26" width="100%" aria-hidden="true"><path d="M2 1.5v19l5.2-4.6 3.4 7.6 3.2-1.5-3.3-7.4h7.2z" fill="#0f1b2d" stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/></svg>';
const PLAY = '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>';
const PAUSE = '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M4 2.5h3v11H4zm5 0h3v11H9z" fill="currentColor"/></svg>';

export function mountDemo(host) {
  host.innerHTML = `<div class="md-player" role="group" aria-label="Video demo không lời"><div class="md-stage" aria-hidden="true"></div><div class="md-bar"><button type="button" class="md-pp" aria-label="Tạm dừng video demo">${PAUSE}</button><div class="md-segs"></div></div><p class="md-note">Video minh họa không lời. Màn hình và số liệu trong video là mẫu.</p></div>`;
  const player = host.firstChild, stage = player.querySelector('.md-stage'), pp = player.querySelector('.md-pp'), segsEl = player.querySelector('.md-segs');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  // S = length of one step (ms) and k = speed of the step timeline, both set per film
  let current = null, href = '', scenes = [], steps = [], stepScenes = [], segEls = [];
  let L = 0, S = STEP, k = 1, T = 0, playing = false, wanted = true, raf = 0, last = 0, token = 0, vw = 0, vh = 0;

  const setPlaying = on => {
    playing = on;
    player.dataset.state = on ? 'playing' : 'paused';
    pp.innerHTML = on ? PAUSE : PLAY;
    pp.setAttribute('aria-label', on ? 'Tạm dừng video demo' : 'Phát video demo');
    cancelAnimationFrame(raf);
    if (on) { last = 0; raf = requestAnimationFrame(tick); }
  };
  const tick = now => {
    if (!playing) return;
    if (last) T = (T + Math.min(80, now - last)) % L;
    last = now;
    render();
    raf = requestAnimationFrame(tick);
  };

  // ---- scene drawing -------------------------------------------------------------------------
  const rise = (el, t, at, dist = 10) => { const u = eo(seg(t, at, at + 420)); el.style.opacity = u; el.style.transform = `translateY(${(1 - u) * dist}px)`; };

  const drawTitle = sc => t => {
    rise(sc.kicker, t, 80); rise(sc.h, t, 200, 14);
    sc.chips.forEach((c, i) => rise(c, t, 520 + i * 110, 8));
    const u = eio(seg(t, 350, 1250));
    sc.peek.style.opacity = u; sc.peek.style.transform = `translateY(${(1 - u) * 46}px) rotate(-1.5deg)`;
  };
  const drawEnd = sc => t => { rise(sc.k, t, 80); rise(sc.h, t, 190, 14); rise(sc.go, t, 420); };
  const drawStep = sc => t0 => {
    const m = sc.m;
    if (!m) return;
    const t = t0 * k;
    rise(sc.n, t, 150, 12); rise(sc.t, t, 270, 12); rise(sc.s, t, 400, 12);
    const vIn = eo(seg(t, 60, 640));
    sc.view.style.opacity = vIn; sc.view.style.transform = `translateX(${(1 - vIn) * 36}px)`;
    const z = eio(seg(t, ZOOM_A, ZOOM_B));
    const s = m.s0 + (m.s1 - m.s0) * z, tx = m.tx1 * z, ty = m.ty1 * z;
    sc.cam.style.transform = `translate(${tx}px,${ty}px) scale(${s})`;
    const px = tx + s * m.X, py = ty + s * m.Y;
    let cx = px, cy = py;
    if (t < MOVE_B) { const q = eio(seg(t, MOVE_A, MOVE_B)); cx = m.sx + (m.ax - m.sx) * q; cy = m.sy + (m.ay - m.sy) * q; }
    const press = t > CLICK - 20 && t < CLICK + 110 ? .84 : 1;
    sc.cursor.style.transform = `translate(${cx}px,${cy}px) scale(${press})`;
    sc.cursor.style.opacity = seg(t, MOVE_A - 200, MOVE_A + 150);
    const ru = seg(t, CLICK, CLICK + 560);
    sc.click.style.transform = `translate(${px}px,${py}px) scale(${.25 + ru * 1.5})`;
    sc.click.style.opacity = ru > 0 && ru < 1 ? (1 - ru) * .8 : 0;
    const gu = eo(seg(t, CLICK, CLICK + 260));
    sc.ring.style.opacity = gu;
    sc.ring.style.transform = `scale(${1.12 - gu * .12})`;
  };

  function render() {
    for (const sc of scenes) {
      const f = u => clamp((u - sc.a) / R) * clamp(1 - (u - sc.b) / R);
      const al = Math.max(f(T), f(T + L));
      if (al <= 0) { if (sc.on) { sc.el.style.visibility = 'hidden'; sc.on = false; } continue; }
      if (!sc.on) { sc.el.style.visibility = 'visible'; sc.on = true; }
      sc.el.style.opacity = al;
      let t = T - sc.a; if (t < 0) t += L;
      sc.draw(t);
    }
    segEls.forEach((s, j) => { s.fill.style.width = `${seg(T, TITLE + j * S, TITLE + (j + 1) * S) * 100}%`; });
  }

  // ---- layout ----------------------------------------------------------------------------------
  function layout() {
    const v = stepScenes[0] && stepScenes[0].view;
    if (!v) return;
    vw = v.clientWidth; vh = v.clientHeight;
    if (!vw) return;
    stepScenes.forEach(sc => {
      const d = sc.d, s0 = vw / d.w;
      const s1 = Math.min(1.5, Math.max(s0 * 1.7, .92));
      const X = d.x * d.w, Y = d.y * d.h;
      const tx = clamp(vw * .5 - s1 * X, Math.min(0, vw - s1 * d.w), 0), ty = clamp(vh * .42 - s1 * Y, Math.min(0, vh - s1 * d.h), 0);
      sc.m = {s0, s1, tx1: tx, ty1: ty, X, Y, ax: s0 * X, ay: s0 * Y, sx: vw + 16, sy: vh * .94};
      const pad = 6;
      const rw = Math.max(26, d.tw * d.w + pad * 2), rh = Math.max(22, d.th * d.h + pad * 2);
      Object.assign(sc.ring.style, {left: `${d.rx * d.w - rw / 2}px`, top: `${d.y * d.h - rh / 2}px`, width: `${rw}px`, height: `${rh}px`});
    });
  }
  new ResizeObserver(() => { layout(); render(); }).observe(player);

  // ---- building one film -----------------------------------------------------------------------
  // film = {id, kicker, title, chips[], numbered, steps[], ac, href, word, speed, endK, endTitle, endGo}
  function build(film) {
    stage.innerHTML = ''; scenes = []; stepScenes = []; steps = film.steps;
    player.style.setProperty('--ac', film.ac);
    k = film.speed || 1; S = STEP / k;
    const n = steps.length;
    L = TITLE + n * S + END;
    const mk = (cls, html) => { const d = document.createElement('div'); d.className = `md-scene ${cls}`; d.innerHTML = html; stage.appendChild(d); return d; };
    const img = (s, cls) => `<img class="${cls}" src="${BASE}${s.i}?v=${V}" alt="" width="${s.w}" height="${s.h}" decoding="async">`;

    const chips = film.chips.map((c, i) => `<em>${film.numbered === false ? '' : `<s>${i + 1}</s>`}${esc(c)}</em>`).join('');
    const t = mk('md-title', `<i class="md-brand">ONMATE</i><span class="md-kicker">${esc(film.kicker)}</span><b class="md-h">${esc(film.title)}</b><span class="md-chips">${chips}</span><div class="md-peek">${img(steps[0], 'md-pimg')}</div>`);
    const ts = {el: t, a: 0, b: TITLE, on: false, kicker: t.querySelector('.md-kicker'), h: t.querySelector('.md-h'), chips: [...t.querySelectorAll('.md-chips em')], peek: t.querySelector('.md-peek')};
    ts.draw = drawTitle(ts); scenes.push(ts);

    steps.forEach((d, j) => {
      const el = mk('md-stp', `<div class="md-cap"><b class="md-n">${esc(film.word)} ${j + 1}</b><p class="md-t">${esc(d.t)}</p><p class="md-s">${esc(d.s)}</p></div><div class="md-view"><div class="md-cam" style="width:${d.w}px;height:${d.h}px">${img(d, 'md-shot')}<i class="md-ring"></i></div><i class="md-click"></i><i class="md-cursor">${CURSOR}</i></div>`);
      const sc = {el, d, a: TITLE + j * S, b: TITLE + (j + 1) * S, on: false, n: el.querySelector('.md-n'), t: el.querySelector('.md-t'), s: el.querySelector('.md-s'), view: el.querySelector('.md-view'), cam: el.querySelector('.md-cam'), cursor: el.querySelector('.md-cursor'), click: el.querySelector('.md-click'), ring: el.querySelector('.md-ring'), m: null};
      sc.draw = drawStep(sc); scenes.push(sc); stepScenes.push(sc);
    });

    const e = mk('md-end', `<i class="md-brand">ONMATE</i><span class="md-k">${esc(film.endK)}</span><b class="md-h">${esc(film.endTitle || film.title)}</b><span class="md-go">${esc(film.endGo)} <span aria-hidden="true">→</span></span>`);
    const es = {el: e, a: TITLE + n * S, b: L, on: false, k: e.querySelector('.md-k'), h: e.querySelector('.md-h'), go: e.querySelector('.md-go')};
    es.draw = drawEnd(es); scenes.push(es);

    segsEl.innerHTML = steps.map((s, j) => `<button type="button" class="md-seg" aria-label="${esc(film.word.toLowerCase())} ${j + 1}: ${esc(s.t)}"><i><b></b></i></button>`).join('');
    segEls = [...segsEl.children].map(b => ({fill: b.querySelector('b')}));
    [...segsEl.children].forEach((b, j) => b.addEventListener('click', () => { T = TITLE + j * S + 120; render(); if (!playing) setPlaying(wanted = true); }));
    layout();
  }

  // Starts (or keeps) a film. `make` returns the film once its data is loaded, or null when there is none.
  async function play(id, target, make) {
    if (current === id) { if (!playing && wanted && !reduced.matches) setPlaying(true); return; }
    current = id; href = target;
    const my = ++token;
    player.dataset.loading = '1';
    const film = await make();
    if (my !== token) return;
    delete player.dataset.loading;
    if (!film) { player.hidden = true; return; }
    player.hidden = false;
    build({...film, id});
    T = 0;
    if (reduced.matches) { T = TITLE + S * Math.min(1, film.steps.length - 1) + (ZOOM_B - 200) / k; render(); setPlaying(false); }
    else { render(); setPlaying(wanted); }
  }

  const showService = (group, svc) => play(`${group.slug}/${svc.slug}`, svc.href || '', async () => {
    const data = (await loadGroup(group.slug))[svc.slug];
    if (!data) return null;
    return {kicker: group.title, title: svc.title, chips: data.steps.map(s => s.t), steps: data.steps, ac: data.ac,
      word: 'BƯỚC', endK: 'XEM CHI TIẾT', endGo: 'Mở trang dịch vụ'};
  });

  const showGroup = group => play(`g:${group.slug}`, group.href || '', async () => {
    const man = await loadGroup(group.slug);
    const reps = spread(group.children.filter(c => man[c.slug]), 4);
    if (reps.length < 2) return null;
    return {kicker: 'DỊCH VỤ ONMATE', title: group.title, chips: reps.map(c => c.title), ac: man[reps[0].slug].ac,
      steps: reps.map(c => ({...man[c.slug].steps[0], t: c.title})),
      word: 'DỊCH VỤ', endK: 'KHÁM PHÁ NHÓM', endGo: 'Xem tất cả dịch vụ'};
  });

  const showOverview = (groups, target = '/dich-vu/', endGo = 'Mở trang dịch vụ') => play('overview', target, async () => {
    const mans = await Promise.all(groups.map(g => loadGroup(g.slug)));
    const rows = groups.map((g, i) => {
      const c = g.children.find(x => mans[i][x.slug]);
      if (!c) return null;
      const list = mans[i][c.slug].steps, st = list[Math.min(OVERVIEW_STEP, list.length - 1)];
      return {...st, t: g.title, s: g.tag || st.s};
    }).filter(Boolean);
    if (rows.length < 3) return null;
    const total = groups.reduce((a, g) => a + g.children.length, 0);
    return {kicker: 'DỊCH VỤ ONMATE', title: 'Marketing × Technology', numbered: false, speed: OVERVIEW_SPEED, steps: rows, ac: '#9fe7f5',
      chips: [`${groups.length} nhóm dịch vụ`, `${total} dịch vụ`, 'Xem demo từng bước'],
      word: 'NHÓM', endK: 'KHÁM PHÁ', endTitle: 'Tất cả dịch vụ ONMATE', endGo};
  });

  function stop() { token++; current = null; href = ''; setPlaying(false); }

  pp.addEventListener('click', () => { wanted = !playing; if (!playing && T < 1) T = 0; setPlaying(!playing); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (playing) setPlaying(false); } else if (current && wanted && !reduced.matches && !player.hidden) setPlaying(true); });
  stage.addEventListener('click', () => { if (href) location.href = href; });

  host._md = {showService, show: showService, showGroup, showOverview, stop, seek(ms) { T = clamp(ms, 0, L - 1); render(); }, pause: () => setPlaying(false), play: () => setPlaying(true),
    get time() { return T; }, get length() { return L; }, get playing() { return playing; }, get current() { return current; }, get href() { return href; },
    get steps() { return steps.length; }, get timing() { return {TITLE, STEP: S, END, ZOOM_B: ZOOM_B / k, CLICK: CLICK / k}; }};
  return host._md;
}
