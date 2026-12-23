// /hanh-trinh/ — Hành trình khách hàng as a flight inside a big ship. The viewer looks out of a panoramic window; a glass panel lists ten situations a business owner
// recognises. Picking one flies the camera to a backdrop body (decoration only: the text never names it) and the panel shows what ONMATE will look at, the related
// services, three quick questions and one contact button. The panel is a card on the left of the window on desktop and a bottom sheet on phones: the planet is
// always centred in the part of the window the panel leaves free, and every service is listed IN the panel, so nothing depends on the orbiting chips.
// The page works without this file: every situation is plain HTML in a vertical list. This file adds the live layout (a pinned 100svh cabin with the 3D scene,
// the panel, a deck with controls), the flights, the map, the "ngắm cảnh" mode and the service chips orbiting the backdrop body.
// The 3D scene (solar.js + spacefx.js + meteors.js + ship3d.js) is a fixed backdrop that exposes window.powSpace; the camera is driven from here.
// The ship interior (ship3d.js) is drawn around the window; this file only says where on screen that window is.
window.__jr = true; // tells the guard in the page head that this script is running

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const pad2 = n => String(n).padStart(2, '0');
const HALF_FOV = Math.tan((23.5 * Math.PI) / 180); // solar.js camera: 47 degrees vertical
const DUR = { stage: 3600, intro: 4400, map: 2800, reframe: 2200 }; // flight times in ms: they start moving at once (launch easing) and settle softly
// the scene's scripts are asked for by modulepreload links in the page head (so they download beside the styles); the planet pictures are asked for quietly once the page is up
const PICTURES = ['sun', 'mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'].map(id => (id === 'earth' ? '/assets/earth.jpg' : `/assets/solar/${id}.jpg`)).concat('/assets/solar/moon.jpg', '/assets/clouds.png', '/assets/solar/rings.png');

const cabin = $('#buong-lai');
const win = $('#jr-window');
const DEMO = cabin?.dataset.demo || ''; // demo build: 'c' ring of cards, 'd' cockpit

try {
  if (!cabin || !win) throw new Error('journey markup not found');
  boot();
} catch (error) {
  // fall back to the static page: drop the live layout and the reveal-on-scroll gate
  console.warn('Về ONMATE journey fell back to the static page:', error);
  cabin?.classList.remove('is-live', 'is-loading', 'is-3d', 'is-map');
  document.documentElement.classList.remove('pw-js', 'jr-live');
  for (const id of ['jr-bar', 'jr-deck']) { const el = document.getElementById(id); if (el) el.hidden = true; } // the start script showed them for the first frame
}

function boot() {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let userPaused = reduceMotion.matches;
  const paused = () => userPaused;

  /* ---------- goal data (read from the markup) ---------- */
  const info = $$('.jr-stage', cabin).map((li, i) => ({
    li,
    i,
    body: li.dataset.body,
    accent: li.dataset.accent,
    goal: li.dataset.goal ?? '',
    tag: li.dataset.tag ?? '',
    group: li.dataset.group ?? '',
    badge: $('.jr-badge', li)?.innerHTML ?? '',
    moons: JSON.parse(li.dataset.moons || '[]'),
    h2: $('h2', li)
  }));
  if (!info.length) throw new Error('no stages');
  const last = info.length - 1;

  const consoleBox = $('#jr-console');
  const headBox = $('#jr-head');
  const bar = $('#jr-bar');
  const barBadge = $('#jr-bar-badge');
  const introBadge = barBadge?.innerHTML ?? '';
  const sizeButton = $('#jr-size');
  const stepsBox = $('#jr-steps');
  const barKicker = $('#jr-bar-k');
  const barTitle = $('#jr-bar-t');
  const bodyBox = $('#jr-body');
  const scrollBox = $('#jr-scroll');
  const back = $('#jr-back');
  const menuButton = $('#jr-menu-btn');
  const deck = $('#jr-deck');
  const mapButton = $('#jr-map');
  const motionButton = $('#jr-motion');
  const scenicButton = $('#jr-scenic');
  const cap = $('#jr-cap');
  const prevArrow = $('#jr-prev');
  const nextArrow = $('#jr-next');
  const rail = $('#jr-rail');
  const railButtons = $$('button', rail);
  const pinsBox = $('#jr-pins');
  const pins = $$('.jr-pin', pinsBox);
  const moonsBox = $('#jr-moons');
  const lock = $('#jr-lock');
  const lockName = $('#jr-lock-name');
  const fallbackOrb = $('#jr-fallback-orb');
  const live = $('#jr-announce');
  const hint = $('#jr-hint');
  const footer = $('.site-footer');
  const menu = $('.jr-menu', cabin); // phones: the row of cards
  const cardItems = $$('li', menu);
  const cards = $$('.jr-pick', menu);

  let cur = 0;
  let mode = 'idle'; // idle | stage: what the 3D scene is currently showing
  let mapOn = !DEMO; // demos: the boarding view is not the map (off until the "Bản đồ" button)
  let scenic = false;
  let panel = 'open'; // open | folded | away: the panel is on screen from the first frame (away: shown as a bar while the ship flies)
  let foldPref = false; // the viewer folded the panel on purpose: keep it folded while the ship flies on
  const sideQuery = matchMedia('(min-width: 1000px), (min-width: 600px) and (max-height: 519px)'); // card on the left of the window, otherwise a sheet at its bottom
  const isSide = () => sideQuery.matches;
  // phones: no map. The planet of the chosen situation fills the top, a swipeable row of cards sits in a three-step sheet (collapsed / half / full), services circle the planet
  const phoneQuery = matchMedia('(max-width: 599.98px)');
  const isPhone = () => phoneQuery.matches;
  const layoutName = () => (isPhone() ? 'phone' : isSide() ? 'side' : 'sheet');
  const SNAPS = ['peek', 'half', 'full'];
  let snap = 'peek'; // phones: how far the sheet is pulled up
  let snapBefore = 'peek'; // the step to go back to when the list closes
  let listOn = false; // phones: the "Danh sách" button shows all situations as a vertical list
  let dragged = 0; // time the last sheet drag ended: the click that follows a drag must not toggle the sheet
  let drag = null; // the sheet drag in progress
  let pendingFocus = false; // the viewer asked for this goal from the text: move focus to its heading once the ship arrives
  let introFlight = true; // the first flight (from the whole system to the first goal) is the longest
  let scene = null;
  let canvas = null;
  let introDone = false;
  let lastKey = '';
  let lastFree = null; // the part of the window the planet (or the map) was last centred in
  let flightEnd = 0;
  let lockFrom = 0; // the reticle may lock from here: a launch-eased flight has nearly stopped for its last stretch
  let loop = 0;
  let lockOn = false;
  let lockTrack = null;
  let renderedCur = -1;
  const vis = { cabin: true };

  const say = text => { if (live) live.textContent = text; };
  const isIntro = () => cabin.dataset.state === 'intro';
  // the canvas may display at a slightly different width than innerWidth (scrollbar), solar.js projects with innerWidth
  let kxMemo = 0; // dropped when the canvas is resized
  const canvasScale = () => (canvas ? (kxMemo ||= canvas.getBoundingClientRect().width / innerWidth || 1) : 1);
  // layout reads (window / canvas rectangles, offsets) are only needed when the layout changes: read them together, at most every 250 ms
  const geo = { at: -1e9, box: null, kx: 1, ol: 0, ot: 0, moons: false };
  function geom(now) {
    if (!geo.box || now - geo.at > 250) {
      geo.at = now;
      geo.box = win.getBoundingClientRect();
      geo.kx = canvasScale();
      geo.ol = win.offsetLeft;
      geo.ot = win.offsetTop;
      geo.moons = Boolean(moonsBox?.offsetParent);
      if (geo.moons) moons.forEach(el => { el.dataset.half = String(el.offsetWidth / 2 + 6); });
    }
    return geo;
  }
  const cssSet = (el, name, value) => { if (el.__css?.[name] === value) return; (el.__css ||= {})[name] = value; el.style.setProperty(name, value); };
  const texture = id => (id === 'earth' ? '/assets/earth.jpg' : `/assets/solar/${id}.jpg`); // the moon has its own file in /assets/solar too

  cabin.classList.add('is-live');
  document.documentElement.classList.add('jr-live');
  if (isPhone()) { mapOn = false; cabin.dataset.state = 'fly'; } // a phone opens straight on the first situation: nothing to board
  cabin.classList.toggle('is-map', mapOn);
  cabin.dataset.layout = layoutName();
  cabin.dataset.snap = snap;
  cabin.dataset.tab = 'look';
  [bar, back, deck, rail, prevArrow, nextArrow, stepsBox, sizeButton].forEach(el => { if (el) el.hidden = false; });

  /* ---------- state -> markup ---------- */
  function renderBar() {
    const s = info[cur];
    const intro = isIntro();
    const phone = isPhone();
    let kicker;
    let title;
    if (phone && (snap === 'peek' || listOn)) { kicker = 'Hành trình khách hàng'; title = 'Chọn tình huống giống bạn nhất.'; } // the heading of the page: the sheet is pulled up to read a situation
    else if (intro) { kicker = 'Hành trình khách hàng'; title = `${info.length} tình huống thường gặp`; }
    else if (panel === 'away') { kicker = 'Đang chuyển tình huống'; title = `${s.tag}…`; }
    else { kicker = `Tình huống ${pad2(cur + 1)} / ${pad2(info.length)}`; title = panel === 'open' ? s.group : s.goal; } // open: the situation is the heading below, folded: the bar has to say it
    barKicker.textContent = kicker;
    barTitle.textContent = title;
    if (barBadge) barBadge.innerHTML = intro && !phone ? introBadge : s.badge;
    if (stepsBox) stepsBox.dataset.step = intro ? '0' : panel === 'away' ? '1' : stepBottom ? '3' : '2';
  }

  // step 3 ("Gửi yêu cầu") lights up once the viewer has read down to the contact button
  let stepBottom = false;
  function updateStep() {
    const next = scrollBox.scrollTop + scrollBox.clientHeight >= scrollBox.scrollHeight - 48;
    if (next === stepBottom) return;
    stepBottom = next;
    renderBar();
  }
  scrollBox?.addEventListener('scroll', updateStep, { passive: true });

  function setPanel(next) {
    panel = next;
    geo.box = null;
    cabin.dataset.panel = next;
    bar.setAttribute('aria-expanded', String(isPhone() ? snap !== 'peek' : next === 'open'));
    if (bodyBox) bodyBox.inert = next !== 'open';
    consoleBox.inert = scenic || ringOn();
    renderBar();
    syncFree();
  }

  function render() {
    const s = info[cur];
    info.forEach(item => item.li.classList.toggle('is-current', item.i === cur));
    cabin.dataset.accent = s.accent;
    if (cap) { $('b', cap).textContent = `${pad2(cur + 1)} · ${s.tag}`; $('span', cap).textContent = s.goal; }
    if (lockName) lockName.textContent = s.tag;
    railButtons.forEach((button, i) => {
      if (i === cur) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    pins.forEach((pin, i) => pin.classList.toggle('is-cur', i === cur));
    cards.forEach((card, i) => { if (i === cur) card.setAttribute('aria-current', 'true'); else card.removeAttribute('aria-current'); });
    cardTo(cur);
    ring?.sync();
    prevArrow?.setAttribute('aria-disabled', String(cur === 0));
    nextArrow?.setAttribute('aria-disabled', String(cur === last));
    fallbackOrb?.style.setProperty('--tex', `url(${texture(s.body)})`);
    if (renderedCur !== cur && scrollBox) requestAnimationFrame(() => { scrollBox.scrollTop = 0; stepBottom = false; renderBar(); }); // not inline: writing a scroll offset forces a layout in the middle of the click handler
    renderedCur = cur;
    renderBar();
  }

  /* ---------- camera framing: fit the planet (or the whole system) into the free part of the control window ---------- */
  // The cabin is pinned to the viewport while it is on screen, so the offset boxes of its children are their on-screen boxes.
  // The window and the panel only change size with the viewport (the observer below drops these): measured right after the panel changed state they would force a full layout inside the click handler.
  // Side layout (desktop): the panel is a card on the left, the body is centred in the window to its right. Sheet layout (phones, tablets): the panel is a sheet at the bottom, the body is centred above it.
  let lay = null;
  const cssPx = (name, fallback) => parseFloat(getComputedStyle(consoleBox).getPropertyValue(name)) || fallback;
  const layout = () => (lay ||= { side: isSide(), box: { left: win.offsetLeft, top: win.offsetTop, width: win.offsetWidth, height: win.offsetHeight }, left: consoleBox.offsetLeft, width: consoleBox.offsetWidth, bar: cssPx('--jr-bar', 64), steps: cssPx('--jr-steps', 34), peek: cssPx('--jr-peek', 218), room: {} });
  const pinned = () => layout().box;
  const resizeWatch = 'ResizeObserver' in window ? new ResizeObserver(() => { lay = null; kxMemo = 0; geo.box = null; layout(); canvasScale(); }) : null; // observer callbacks run after layout: measuring here is free, so the click handler finds the numbers ready
  [win, bar, consoleBox].forEach(el => el && resizeWatch?.observe(el));

  // sheet layout: how tall the open sheet is, measured up from the bottom of the window. While a situation is shown the sheet is counted at its largest, so the body does
  // not move when the viewer opens a question; while boarding it is as tall as the list.
  // phones: how tall the sheet is at each step, in px (the window is the reference; the numbers are written to --jr-sh for the CSS)
  function snapPx(name = snap) {
    const { box, peek } = layout();
    const h = box.height;
    if (name === 'peek') return Math.round(peek);
    if (name === 'half') return Math.round(clamp(h * 0.52, 290, h * 0.62));
    return Math.round(clamp(h * 0.72, peek + 110, h - 90));
  }

  function reserveHeight() {
    if (isPhone()) return snapPx() - 14; // the sheet stands 6px above the bottom of the window: the caller adds 20 (that is 12px of air above the sheet)
    const { bar: barH, steps, room: rooms } = layout();
    const state = isIntro() ? 'intro' : 'goal';
    const maxH = (rooms[state] ??= parseFloat(getComputedStyle(scrollBox).maxHeight)); // the largest the sheet gets in this state (CSS: --jr-ph)
    const room = Number.isFinite(maxH) ? maxH : scrollBox.scrollHeight;
    const bodyH = state === 'intro' ? Math.min(scrollBox.scrollHeight, room) : room;
    return barH + (state === 'intro' ? 0 : steps) + bodyH + 3;
  }

  // the window minus the part the panel covers: the body is centred in what is left (the whole window when the viewer only looks around)
  function focusBox() {
    const { box, side, left, width } = layout();
    if (scenic || panel === 'folded' || (mapOn && !isIntro()) || ringOn()) return box;
    if (side) {
      const from = Math.max(box.left, left + width + 18);
      const free = { left: from, top: box.top, width: box.left + box.width - from, height: box.height };
      return free.width < 240 ? box : free;
    }
    const reserve = clamp(reserveHeight() + 20, 0, box.height);
    const free = { left: box.left, top: box.top, width: box.width, height: box.height - reserve };
    if (isPhone()) return { ...free, height: Math.max(free.height, 120) };
    if (isIntro()) return free.height < 120 ? box : free; // the map goes above the list when there is room, otherwise behind it
    return { ...free, height: Math.max(free.height, 150) };
  }

  // tell the CSS how much of the window the panel takes (the picture that replaces the 3D scene sits beside or above it)
  function syncFree() {
    const open = panel !== 'folded' && !scenic;
    const { box, side, left, width } = layout();
    const l = open && side ? clamp(left + width + 12 - box.left, 0, box.width * 0.7) : 0;
    const b = open && !side ? clamp(reserveHeight() + 20, 0, box.height * 0.7) : 0;
    win.style.setProperty('--jr-free-l', `${Math.round(l)}px`);
    win.style.setProperty('--jr-free-b', `${Math.round(b)}px`);
  }

  function place(box) {
    const kx = canvasScale();
    return { x: ((box.left + box.width / 2) / kx - innerWidth / 2) / innerWidth, y: (box.top + box.height / 2 - innerHeight / 2) / innerHeight, kx };
  }

  // hero: true = demo D, one planet far bigger than the glass rises from its lower right; 'ring' = demo C, a small planet in the middle of the window with the ring of cards around it
  function stageView(id, box, hero = false) {
    const side = layout().side;
    const at = hero === true ? { left: box.left + box.width * (side ? 0.64 : 0.5), top: box.top + box.height * (side ? 0.97 : 0.95), width: 0, height: 0 } : hero === 'ring' ? { left: box.left, top: box.top + 6, width: box.width, height: box.height } : box;
    const { x, y } = place(at);
    const fit = Math.max(1, 0.85 / (innerWidth / innerHeight));
    const have = innerHeight / 2 / ((id === 'saturn' ? 6 : 3.4) * HALF_FOV * fit); // planet radius in px at zoom 1
    const fill = isPhone() ? (id === 'saturn' ? 0.36 : id === 'sun' ? 0.5 : 0.55) : id === 'saturn' ? 0.5 : id === 'sun' ? 0.68 : 0.76; // phones leave room around the planet for the orbiting chips
    const want = hero === true ? 0.56 * Math.min(box.width, box.height) : hero === 'ring' ? (id === 'saturn' ? 0.2 : 0.235) * Math.min(box.width, box.height) : (fill * Math.min(box.width, box.height)) / 2;
    return { x, y, zoom: clamp(have / want, 0.25, 4) };
  }
  const HERO = 'earth'; // demo D: the planet outside the cockpit window while boarding
  const heroOn = () => DEMO === 'd' && isIntro() && !isPhone() && !mapOn;
  const ringOn = () => DEMO === 'c' && isIntro() && !isPhone() && !mapOn;

  // the caption line under the map sits 34px above the bottom of the window: the map is framed above it
  const CAPTION = 44;

  function overviewView(whole, pitch, yaw) {
    const box = { ...whole, height: Math.max(whole.height - CAPTION, 80) };
    const { x, y, kx } = place(box);
    const base = innerWidth < 700 ? 340 : 145;
    const px = Math.min((box.width / kx) * 0.92 / 118, (box.height * 0.9) / (112 * Math.sin(pitch) + 16)); // pixels per world unit
    return { x, y, zoom: clamp(innerHeight / (2 * HALF_FOV * base * px), 0.3, 3), pitch, yaw };
  }

  const jump = () => userPaused;
  const moonYaw = () => {
    const p = scene.positionOf?.('moon');
    return p ? Math.atan2(-p.x, -p.z) + 0.55 : undefined;
  };

  function startFlight(ms, early = 0) {
    flightEnd = performance.now() + (jump() ? 0 : ms);
    lockFrom = flightEnd - (jump() ? 0 : early);
  }

  // the sun is lit from inside: face it straight on; planets are aimed at their sunlit side (the scene does that for planets only: the moon is given its yaw)
  const stageOptions = (s, view) => (s.body === 'sun' ? { ...view, pin: true } : s.body === 'moon' ? { ...view, pin: true, yaw: moonYaw() } : { ...view, pin: true, yaw: undefined, lit: 0.55 });

  function flyTo(force = false, ms) {
    if (!scene || mode !== 'stage' || mapOn) return;
    const hero = heroOn() ? true : ringOn() ? 'ring' : false;
    const s = hero === true ? { body: HERO } : info[cur];
    const box = focusBox();
    const key = `${hero || 'stage'}|${cur}|${scenic}|${[box.left, box.top, box.width, box.height].map(Math.round).join('|')}`;
    if (!force && key === lastKey) return;
    lastKey = key;
    lastFree = box;
    const options = stageOptions(s, stageView(s.body, box, hero));
    const duration = ms ?? (introFlight && !hero ? DUR.intro : DUR.stage);
    if (!hero) introFlight = false;
    scene.focus(s.body, { ...options, instant: force === 'instant', duration, launch: ms === undefined });
    startFlight(duration, ms === undefined ? 500 : 0);
    if (hero === true) { lockOn = false; lockTrack = null; cabin.classList.remove('is-lock'); } // nothing is locked while boarding
    else beginLock();
    placeShip();
    if (beam) requestAnimationFrame(drawBeam);
  }

  // the system seen from slightly above; under the boarding menu it is seen almost edge-on, as a wide band of planets
  const mapPitch = box => (box.height < pinned().height - 40 ? 0.34 : 0.9);

  function flyMap(instant = false, yaw = 0.3) {
    if (!scene) return;
    const box = focusBox();
    lastKey = `map|${cur}`;
    lastFree = box;
    scene.focus('overview', { ...overviewView(box, mapPitch(box), yaw), instant, duration: DUR.map, launch: true });
    startFlight(DUR.map);
  }

  /* ---------- the ship: the window it looks out of, and the slow drift of the camera while it cruises ---------- */
  let shipKey = '';
  function placeShip(snap = false) {
    if (!scene?.hasShip) return;
    const box = pinned();
    const kx = canvasScale();
    const place = { l: box.left / kx / innerWidth, r: (box.left + box.width) / kx / innerWidth, t: box.top / innerHeight, b: (box.top + box.height) / innerHeight };
    const key = `${mode === 'stage'}|${Object.values(place).map(v => v.toFixed(5)).join('|')}`;
    if (!snap && key === shipKey) return; // nothing moved: the cabin geometry is rebuilt on every call, so do not ask twice
    shipKey = key;
    scene.setShip({ visible: !DEMO && mode === 'stage', box: place, snap });
  }

  function syncCruise() { scene?.setCruise?.(mode === 'stage' && !mapOn && !userPaused); }

  /* ---------- reticle that locks onto the planet once the flight has settled ---------- */
  function beginLock() {
    lockOn = false;
    cabin.classList.remove('is-lock');
    lockTrack = { since: performance.now(), at: performance.now(), still: 0, x: 0, y: 0, r: 0 };
  }

  let lockAt = 0;
  function updateLock(now) {
    if (lockOn && now - lockAt < 50) return; // settled: the reticle only follows slow drift
    lockAt = now;
    const s = info[cur];
    const p = scene.screenOf(s.body);
    if (!p || !p.front || !lockTrack) return;
    const { box, kx } = geom(now);
    const x = p.x * kx - box.left;
    const y = p.y - box.top;
    const r = p.r * kx;
    const k = s.body === 'saturn' ? 1.9 : 1.14;
    cssSet(lock, '--lx', `${x.toFixed(1)}px`);
    cssSet(lock, '--ly', `${y.toFixed(1)}px`);
    cssSet(lock, '--ls', `${clamp(2 * r * k + 34, 64, Math.max(64, Math.min(box.width - 56, Math.max(box.height * 0.7, box.height - 120)))).toFixed(0)}px`);
    if (lockOn) return;
    const moved = Math.hypot(x - lockTrack.x, y - lockTrack.y) + Math.abs(r - lockTrack.r);
    lockTrack.x = x;
    lockTrack.y = y;
    lockTrack.r = r;
    if (moved >= 0.8) { lockTrack.still = 0; lockTrack.at = now; } else lockTrack.still += 1;
    const settled = lockTrack.still >= 3 && now - lockTrack.at > 250 && now >= lockFrom;
    if (settled || now > flightEnd + 1500) {
      lockOn = true;
      cabin.classList.add('is-lock');
      arrive();
    }
  }

  let pinAt = 0;
  const PIN_GAP = 38; // pin centres closer than this overlap: the moon sits right beside the Earth in the map
  function updatePins(now) {
    if (now - pinAt < 33) return;
    pinAt = now;
    const { box, kx } = geom(now);
    const spots = info.map(item => {
      const p = scene.screenOf(item.body);
      return p ? { x: p.x * kx - box.left, y: p.y - box.top, front: p.front } : null;
    });
    const home = info.findIndex(item => item.body === 'earth');
    const moon = info.findIndex(item => item.body === 'moon');
    if (moon >= 0 && home >= 0 && spots[moon] && spots[home]) {
      const dx = spots[moon].x - spots[home].x;
      const dy = spots[moon].y - spots[home].y;
      const d = Math.hypot(dx, dy);
      if (d < PIN_GAP) {
        const ux = d > 1 ? dx / d : 0.7;
        const uy = d > 1 ? dy / d : -0.7;
        spots[moon].x = spots[home].x + ux * PIN_GAP;
        spots[moon].y = spots[home].y + uy * PIN_GAP;
      }
    }
    pins.forEach((pin, i) => {
      const p = spots[i];
      const inside = p && p.front && p.x > 8 && p.y > 30 && p.x < box.width - 8 && p.y < box.height - 40;
      cssSet(pin, '--x', `${inside ? p.x.toFixed(1) : -999}px`);
      cssSet(pin, '--y', `${inside ? p.y.toFixed(1) : -999}px`);
    });
  }

  /* ---------- the service chips: the services of this situation circle the backdrop body (the same links are in the panel) ---------- */
  let moons = [];
  let moonsFor = -1;
  let moonT = 0;
  let moonLast = 0;
  let moonDraw = 0;
  let moonHover = false;
  let moonsPhone = false;
  const phoneMoons = () => (snap === 'full' ? 4 : innerWidth >= 360 ? 6 : 5); // all six services fit around the planet from 360px wide; narrower windows get five; with the sheet pulled up the planet has little room, so four wider chips

  function buildMoons() {
    moonsBox.textContent = '';
    moonsFor = cur;
    moonsPhone = isPhone();
    moons = info[cur].moons.slice(0, moonsPhone ? phoneMoons() : undefined).map(([title, href]) => {
      const link = document.createElement('a');
      link.className = 'jr-moon';
      link.href = href;
      link.tabIndex = -1; // the same links are in the panel; these are for the pointer
      const label = document.createElement('span'); // its own element so a long title can be cut with an ellipsis
      label.textContent = title;
      link.append(label);
      moonsBox.append(link);
      return link;
    });
    geo.box = null;
  }
  moonsBox?.addEventListener('pointerover', event => { moonHover = Boolean(event.target.closest?.('.jr-moon')); });
  moonsBox?.addEventListener('pointerout', () => { moonHover = false; });

  function updateMoons(now) {
    if (!moonsBox) return;
    if (moonsFor !== cur || moonsPhone !== isPhone() || (moonsPhone && moons.length !== Math.min(phoneMoons(), info[cur].moons.length))) buildMoons();
    const dt = moonLast ? Math.min(0.1, (now - moonLast) / 1000) : 0;
    moonLast = now;
    if (!userPaused && !moonHover) moonT += dt;
    if (now - moonDraw < 32) return; // the orbit is slow: ~30 updates a second are plenty
    moonDraw = now;
    const { box, kx, ol, ot, moons: shown } = geom(now);
    if (!shown) return; // hidden on narrow windows: the panel lists every service
    const s = info[cur];
    const p = scene.screenOf(s.body);
    if (!p || !p.front) return;
    const cx = p.x * kx - box.left;
    const cy = p.y - box.top;
    const radius = p.r * kx;
    const free = lastFree ?? focusBox();
    const left = free.left - ol;
    const top = free.top - ot;
    const phone = isPhone();
    // phones: a flat ring that is as wide as the window allows (the chips are short), a little taller than on desktop so neighbours never touch
    const rx = phone ? Math.max(70, Math.min(radius * (s.body === 'saturn' ? 1.6 : 1.4) + 34, free.width / 2 - 62)) : Math.min(radius * (s.body === 'saturn' ? 2.3 : 1.5) + 60, free.width / 2 - 90);
    const ry = phone ? Math.max(26, Math.min(rx * 0.54, free.height / 2 - 24)) : Math.min(rx * 0.32, Math.max(24, free.height / 2 - 28));
    if (phone) cssSet(moonsBox, '--mw', `${Math.floor(clamp(rx * (moons.length > 5 ? 0.86 : moons.length > 4 ? 1.05 : 1.3) * Math.min(1, 0.4 + ry / rx), 70, 122))}px`); // a flatter ring (the sheet is pulled up) means less room between neighbours: narrower chips // neighbours on the flat of the ring are about one radius apart: a chip must be narrower than that
    const tilt = phone ? -0.12 : -0.2;
    const cos = Math.cos(tilt);
    const sin = Math.sin(tilt);
    moons.forEach((el, k) => {
      const angle = moonT * 0.13 + (k / moons.length) * Math.PI * 2 + (phone ? 0.5 : 0);
      const x = Math.cos(angle) * rx;
      const y = Math.sin(angle) * ry;
      const dx = x * cos - y * sin;
      const dy = x * sin + y * cos;
      const depth = Math.sin(angle); // above 0: on the near side of the planet
      const half = Number(el.dataset.half) || 40;
      const behind = depth < 0;
      const hidden = !phone && behind && Math.hypot(dx, dy) < radius * 0.96; // a phone keeps every chip: the far ones are only dimmed
      cssSet(el, '--mx', `${clamp(cx + dx, left + half, left + free.width - half).toFixed(1)}px`);
      cssSet(el, '--my', `${clamp(cy + dy, top + 18, top + free.height - 18).toFixed(1)}px`);
      cssSet(el, '--ms', (0.88 + 0.06 * (depth + 1)).toFixed(3));
      cssSet(el, '--mo', hidden ? '0' : behind ? (phone ? '0.7' : '0.5') : '1');
      cssSet(el, '--mz', behind ? '1' : '3');
      const events = hidden ? 'none' : '';
      if (el.style.pointerEvents !== events) el.style.pointerEvents = events;
    });
  }

  /* ---------- the panel ---------- */
  bar.addEventListener('click', () => {
    if (isPhone()) {
      if (performance.now() - dragged < 400) return; // this click is the end of a drag
      if (listOn) setList(false);
      else setSnap(snap === 'peek' ? 'half' : 'peek');
      return;
    }
    if (panel === 'open') { foldPref = true; setPanel('folded'); } else { foldPref = false; setPanel('open'); }
    reframe();
  });

  /* ---------- phones: the sheet has three steps; its head is the handle (drag it, tap it, or use the arrow keys) ---------- */
  function setSnap(next, { fly = true } = {}) {
    if (!SNAPS.includes(next)) return;
    snap = next;
    cabin.dataset.snap = next;
    cabin.style.removeProperty('--jr-drag');
    cabin.style.setProperty('--jr-sh', `${snapPx(next)}px`);
    bar.setAttribute('aria-expanded', String(next !== 'peek'));
    renderBar();
    if (scrollBox) requestAnimationFrame(() => { scrollBox.scrollTop = 0; });
    if (next === 'peek') cardTo(cur, false);
    syncFree();
    if (fly) reframe(1000);
  }

  // the sheet height follows the window (rotation, address bar): written to the CSS without moving the camera
  let sheetFor = '';
  function syncSheet() {
    if (!isPhone()) return;
    const px = snapPx();
    const key = `${snap}|${px}`;
    if (key === sheetFor) return;
    sheetFor = key;
    cabin.style.setProperty('--jr-sh', `${px}px`);
  }

  headBox?.addEventListener('pointerdown', event => {
    if (!isPhone() || (event.pointerType === 'mouse' && event.button !== 0)) return;
    drag = { id: event.pointerId, y: event.clientY, h: snapPx(), moved: false, speed: 0, lastY: event.clientY, lastT: performance.now() };
  });
  headBox?.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    const now = performance.now();
    if (!drag.moved) {
      if (Math.abs(event.clientY - drag.y) < 7) return;
      drag.moved = true;
      headBox.setPointerCapture?.(event.pointerId); // only now: capturing at once would redirect the tap's click
      cabin.classList.add('is-drag');
    }
    drag.speed = (drag.lastY - event.clientY) / Math.max(1, now - drag.lastT); // px per ms, upwards positive
    drag.lastY = event.clientY;
    drag.lastT = now;
    const h = clamp(drag.h - (event.clientY - drag.y), snapPx('peek') - 24, snapPx('full') + 12);
    cabin.style.setProperty('--jr-drag', `${Math.round(h)}px`);
  });
  const endDrag = event => {
    if (!drag || event.pointerId !== drag.id) return;
    const state = drag;
    drag = null;
    if (!state.moved) return;
    dragged = performance.now();
    cabin.classList.remove('is-drag');
    const h = parseFloat(cabin.style.getPropertyValue('--jr-drag')) || state.h;
    const want = h + clamp(state.speed, -2, 2) * 150;
    const to = SNAPS.reduce((best, name) => (Math.abs(snapPx(name) - want) < Math.abs(snapPx(best) - want) ? name : best), 'peek');
    if (listOn) quitList();
    sheetFor = '';
    setSnap(to);
  };
  headBox?.addEventListener('pointerup', endDrag);
  headBox?.addEventListener('pointercancel', endDrag);
  bar.addEventListener('keydown', event => {
    if (!isPhone() || (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')) return;
    event.preventDefault();
    if (listOn) setList(false);
    setSnap(SNAPS[clamp(SNAPS.indexOf(snap) + (event.key === 'ArrowUp' ? 1 : -1), 0, SNAPS.length - 1)]);
  });

  // the list: all situations one under the other, in the pulled-up sheet
  function quitList() {
    listOn = false;
    cabin.classList.remove('is-list');
    mapButton?.setAttribute('aria-pressed', 'false');
  }
  function setList(on) {
    if (on === listOn || !isPhone()) return;
    if (on) {
      listOn = true;
      cabin.classList.add('is-list');
      mapButton?.setAttribute('aria-pressed', 'true');
      snapBefore = snap;
      setSnap('full');
      requestAnimationFrame(() => cards[cur]?.scrollIntoView({ block: 'nearest' }));
    } else {
      quitList();
      setSnap(snapBefore === 'full' ? 'half' : snapBefore);
    }
    say(on ? 'Đã mở danh sách các tình huống.' : 'Đã đóng danh sách.');
  }

  // the row of cards: swiping and stopping flies to that situation; tapping a card opens it
  function cardTo(index, smooth = true) {
    if (!isPhone() || !menu) return;
    requestAnimationFrame(() => {
      const item = cardItems[index];
      if (!item || listOn || !item.offsetWidth) return;
      const left = Math.round(item.offsetLeft - (menu.clientWidth - item.offsetWidth) / 2);
      if (Math.abs(menu.scrollLeft - left) < 3) return;
      menu.scrollTo({ left, behavior: smooth && !reduceMotion.matches ? 'smooth' : 'instant' });
    });
  }
  let menuTimer = 0;
  function settleCards() {
    if (!isPhone() || listOn || snap !== 'peek' || !menu.clientWidth) return;
    if (menu.contains(document.activeElement) && document.activeElement.matches(':focus-visible')) return; // keyboard: Enter chooses, Tab only browses
    const mid = menu.scrollLeft + menu.clientWidth / 2;
    let best = cur;
    let gap = Infinity;
    cardItems.forEach((item, i) => {
      const d = Math.abs(item.offsetLeft + item.offsetWidth / 2 - mid);
      if (d < gap) { gap = d; best = i; }
    });
    if (best !== cur) go(best);
  }
  menu?.addEventListener('scroll', () => {
    if (!isPhone() || listOn) return;
    clearTimeout(menuTimer);
    menuTimer = setTimeout(settleCards, 280);
  }, { passive: true });

  // the three tabs of a situation (phones): what ONMATE looks at | the services | quick questions
  const TABS = [['look', 'Xem gì'], ['rel', 'Dịch vụ'], ['qa', 'Hỏi nhanh']];
  const tabLists = [];
  info.forEach(item => {
    const art = $('article', item.li);
    const first = $('.jr-part', art);
    if (!art || !first) return;
    const base = item.li.id;
    const list = document.createElement('div');
    list.className = 'jr-tabs';
    list.setAttribute('role', 'tablist');
    list.setAttribute('aria-label', 'Nội dung tình huống');
    list.hidden = !isPhone();
    TABS.forEach(([key, label]) => {
      const part = $(`.jr-${key}`, art);
      if (!part) return;
      part.id ||= `${base}-p-${key}`;
      part.dataset.labelledby = part.getAttribute('aria-labelledby') ?? '';
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'jr-tab';
      tab.id = `${base}-tab-${key}`;
      tab.dataset.tab = key;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', part.id);
      tab.textContent = label;
      list.append(tab);
    });
    first.before(list);
    tabLists.push(list);
  });
  function selectTab(key, focus = false) {
    cabin.dataset.tab = key;
    for (const list of tabLists) {
      for (const tab of list.children) {
        const on = tab.dataset.tab === key;
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
        if (on && focus && list.contains(document.activeElement) === false && tab.offsetParent) tab.focus({ preventScroll: true });
      }
    }
    if (scrollBox) scrollBox.scrollTop = 0;
  }
  for (const list of tabLists) {
    list.addEventListener('click', event => {
      const tab = event.target.closest?.('.jr-tab');
      if (tab) selectTab(tab.dataset.tab);
    });
    list.addEventListener('keydown', event => {
      const keys = TABS.map(item => item[0]);
      const at = keys.indexOf(cabin.dataset.tab);
      const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: keys.length - 1 }[event.key];
      if (to === undefined) return;
      event.preventDefault();
      const key = keys[(to + keys.length) % keys.length];
      selectTab(key);
      $(`.jr-tab[data-tab=${key}]`, list)?.focus({ preventScroll: true });
    });
  }
  selectTab('look');

  // phone <-> other layouts (rotation, resizing): the same markup serves both, the roles and labels follow
  function phoneMarkup(on) {
    for (const list of tabLists) list.hidden = !on;
    info.forEach(item => {
      for (const [key] of TABS) {
        const part = $(`.jr-${key}`, item.li);
        if (!part) continue;
        if (on) { part.setAttribute('role', 'tabpanel'); part.setAttribute('aria-labelledby', `${item.li.id}-tab-${key}`); }
        else { part.removeAttribute('role'); if (part.dataset.labelledby) part.setAttribute('aria-labelledby', part.dataset.labelledby); }
      }
    });
    if (mapButton) {
      mapButton.hidden = !on && cabin.classList.contains('is-flat'); // on a phone the button lists the situations, which works without 3D too
      if (on) {
        mapButton.innerHTML = `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle cx="4.5" cy="6.5" r="1.1"/><circle cx="4.5" cy="12" r="1.1"/><circle cx="4.5" cy="17.5" r="1.1"/></svg><span>Danh sách</span>`;
        mapButton.setAttribute('aria-pressed', String(listOn));
      } else {
        mapButton.innerHTML = mapMarkup;
        mapButton.setAttribute('aria-pressed', String(mapOn));
      }
    }
  }
  const mapMarkup = mapButton?.innerHTML ?? '';
  phoneMarkup(isPhone());

  // the window can change layout (rotating a phone, resizing a desktop window): the same markup serves all three, so only the state around it is reset
  let layoutNow = layoutName();
  function syncLayout() {
    const name = layoutName();
    if (name === layoutNow) return;
    const was = layoutNow;
    layoutNow = name;
    cabin.dataset.layout = name;
    lay = null;
    geo.box = null;
    kxMemo = 0;
    moonsFor = -1;
    sheetFor = '';
    if (name === 'phone') {
      foldPref = false;
      cabin.dataset.state = 'fly';
      if (mapOn) setMap(false, { fly: false });
      quitList();
      snap = 'peek';
      phoneMarkup(true);
      setPanel('open');
      setSnap('peek', { fly: false });
    } else if (was === 'phone') {
      quitList();
      cabin.classList.remove('is-drag');
      cabin.style.removeProperty('--jr-sh');
      cabin.style.removeProperty('--jr-drag');
      phoneMarkup(false);
      bar.setAttribute('aria-expanded', String(panel === 'open'));
      renderBar();
      syncFree();
    }
  }

  // phones: the sheet can be pulled up to nearly the whole window (the body then rests behind it) and put back
  sizeButton?.addEventListener('click', () => {
    const full = cabin.dataset.size !== 'full';
    cabin.dataset.size = full ? 'full' : '';
    sizeButton.setAttribute('aria-pressed', String(full));
    sizeButton.setAttribute('aria-label', full ? 'Thu nhỏ bảng' : 'Mở rộng bảng');
    lay = null;
    geo.box = null;
    syncFree();
    reframe();
  });

  // the body (or the map) is centred in the part of the window the panel leaves free: when the panel folds or unrolls, glide to the new centre
  function reframe(ms = DUR.reframe) {
    if (!scene || mode !== 'stage' || panel === 'away') return;
    if (mapOn) flyMap(false, 0.3); else flyTo(false, ms);
  }

  // the ship has arrived: unroll the panel, hand focus to the heading if the viewer asked for this situation
  function arrive() {
    if (panel === 'away') setPanel(foldPref ? 'folded' : 'open');
    if (pendingFocus && panel === 'open' && !scenic) info[cur].h2?.focus({ preventScroll: true });
    pendingFocus = false;
    if (!isIntro()) say(`Tình huống ${cur + 1} trên ${info.length}: ${info[cur].goal}`);
  }

  /* ---------- map view ---------- */
  function setMap(on, { fly = true } = {}) {
    if (on === mapOn || (on && isPhone())) return; // a phone has no map: the button lists the situations
    mapOn = on;
    cabin.classList.toggle('is-map', on);
    mapButton?.setAttribute('aria-pressed', String(on));
    lockOn = false;
    cabin.classList.remove('is-lock');
    if (!isIntro()) setPanel(on ? 'folded' : foldPref ? 'folded' : 'open');
    if (scene && mode === 'stage') {
      scene.setOrbits(on);
      scene.setRoute(on);
      if (fly) { if (on) flyMap(); else flyTo(true); }
      placeShip();
      syncCruise();
    }
    if (!isIntro()) say(on ? 'Đã mở bản đồ. Bấm vào số của một tình huống để xem.' : 'Đã đóng bản đồ.');
  }

  mapButton?.addEventListener('click', () => {
    if (isPhone()) { setList(!listOn); return; }
    toggleMap(!mapOn);
  });
  // while boarding the map also rolls the list up so the whole map can be seen, and brings it back when the map closes
  function toggleMap(on) {
    const fold = isIntro() && !isPhone() && (on ? panel === 'open' : panel === 'folded');
    setMap(on, { fly: !fold });
    if (fold) bar.click(); // folds or unrolls the panel and re-frames the camera
  }

  /* ---------- ngắm cảnh: hide the text and just look at the space and the ship ---------- */
  function setScenic(on) {
    if (on === scenic) return;
    scenic = on;
    cabin.classList.toggle('is-scenic', on);
    scenicButton?.setAttribute('aria-pressed', String(on));
    consoleBox.inert = on;
    syncFree();
    if (scene && mode === 'stage') {
      lastKey = '';
      if (mapOn) flyMap(); else flyTo(true, DUR.reframe);
      placeShip();
    }
    say(on ? 'Đã bật chế độ ngắm cảnh: chữ được ẩn đi. Bấm Esc hoặc bấm lại nút Ngắm cảnh để quay về nội dung.' : 'Đã thoát chế độ ngắm cảnh.');
  }
  scenicButton?.addEventListener('click', () => setScenic(!scenic));
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (listOn) {
      setList(false);
      mapButton?.focus({ preventScroll: true });
    } else if (scenic) {
      setScenic(false);
      scenicButton?.focus({ preventScroll: true });
    } else if (mapOn) {
      toggleMap(false);
      mapButton?.focus({ preventScroll: true });
    }
  });

  /* ---------- choosing a situation ---------- */
  function go(index, options = {}) {
    const next = clamp(Math.round(index), 0, last);
    if (isIntro()) foldPref = false; // the first pick always unrolls the answer, even if the list had been rolled up to look at the map
    cabin.dataset.state = 'fly'; // the boarding list gives way to the situation
    if (mapOn) setMap(false, { fly: false });
    cur = next;
    render();
    pendingFocus = Boolean(options.heading);
    const flying = Boolean(scene) && mode === 'stage' && !jump();
    const hadFocus = consoleBox.contains(document.activeElement) && !bar.contains(document.activeElement);
    setPanel(isPhone() ? 'open' : foldPref ? 'folded' : flying ? 'away' : 'open'); // a phone's sheet never rolls away: it only changes height
    if (hadFocus && panel !== 'open') bar.focus({ preventScroll: true }); // the card that had focus is gone: keep focus inside the screen
    if (!vis.cabin) scrollTo({ top: 0, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
    if (scene && mode === 'stage') flyTo('force');
    else arrive();
    history.replaceState(null, '', `#chang-${cur + 1}`);
    if (flying) say(`Đang chuyển tới tình huống ${cur + 1}: ${info[cur].goal}`);
  }

  // back to the list of situations without flying anywhere
  function toBoarding() {
    foldPref = false;
    cabin.dataset.state = 'intro';
    lockOn = false;
    cabin.classList.remove('is-lock');
    setMap(false, { fly: false });
    setPanel('open');
    if (scrollBox) scrollBox.scrollTop = 0;
    if (scene && mode === 'stage') flyTo(true, ringOn() ? 1800 : undefined);
    history.replaceState(null, '', location.pathname + location.search);
    $('.jr-menu a', cabin)?.focus({ preventScroll: true });
    say('Đã quay lại danh sách tình huống. Chọn tình huống giống bạn nhất.');
  }
  menuButton?.addEventListener('click', toBoarding);

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = event.target.closest?.('[data-go]');
    if (!target || !cabin.classList.contains('is-live')) return;
    const index = Number(target.dataset.go);
    if (!Number.isInteger(index) || index < 0 || index > last) return;
    event.preventDefault();
    setHot(-1);
    if (isPhone() && target.closest('.jr-menu')) {
      if (listOn) quitList();
      if (snap === 'peek' || snap === 'full') setSnap('half', { fly: false });
    }
    go(index, { heading: Boolean(target.closest('#jr-console')) });
  });
  prevArrow?.addEventListener('click', () => (ringOn() ? ring.by(-1) : go(isIntro() ? 0 : cur - 1)));
  nextArrow?.addEventListener('click', () => (ringOn() ? ring.by(1) : go(isIntro() ? 0 : cur + 1)));
  rail?.addEventListener('keydown', event => {
    const at = railButtons.indexOf(document.activeElement);
    if (at < 0) return;
    const to = { ArrowRight: at + 1, ArrowDown: at + 1, ArrowLeft: at - 1, ArrowUp: at - 1, Home: 0, End: last }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    railButtons[clamp(to, 0, last)].focus();
  });

  /* the list and the map point at the same situation: hover or focus one and its twin lights up (classes only, no layout reads) */
  const picks = $$('.jr-pick[data-go]', cabin);
  let hotIndex = -1;
  function setHot(index) {
    if (index === hotIndex) return;
    hotIndex = index;
    for (const item of picks) item.classList.toggle('is-hot', Number(item.dataset.go) === index);
    for (const item of pins) item.classList.toggle('is-hot', Number(item.dataset.go) === index);
  }
  const hotOf = event => {
    const item = event.target.closest?.('.jr-pick[data-go], .jr-pin[data-go]');
    return item ? Number(item.dataset.go) : -1;
  };
  cabin.addEventListener('pointerover', event => { if (event.pointerType !== 'touch') setHot(hotOf(event)); });
  cabin.addEventListener('pointerleave', () => setHot(-1));
  cabin.addEventListener('focusin', event => setHot(hotOf(event)));
  cabin.addEventListener('focusout', () => setHot(-1));

  function fromHash() {
    const match = /^#chang-(\d+)$/.exec(location.hash);
    if (!match) return false;
    const index = Number(match[1]) - 1;
    if (index < 0 || index > last) return false;
    if (isPhone() && snap === 'peek') setSnap('half', { fly: false });
    go(index, { heading: false });
    return true;
  }
  addEventListener('hashchange', fromHash);

  /* ---------- pause ---------- */
  function applyScenery() {
    if (!scene) return;
    const on = mode !== 'idle' && !userPaused;
    scene.setScenery({ meteors: on, rocks: on });
    syncCruise();
  }
  function setPaused(value) {
    userPaused = value;
    cabin.classList.toggle('is-paused', value);
    motionButton?.setAttribute('aria-pressed', String(value));
    applyScenery();
  }
  motionButton?.addEventListener('click', () => { setPaused(!userPaused); say(userPaused ? 'Đã tạm dừng chuyển động.' : 'Đã bật lại chuyển động.'); });
  reduceMotion.addEventListener?.('change', () => setPaused(reduceMotion.matches));
  setPaused(userPaused);

  /* ---------- which part of the page the 3D scene should show ---------- */
  function startLoop() { if (!loop) loop = requestAnimationFrame(tick); }

  function tick(now) {
    loop = 0;
    if (!scene || mode === 'idle') return;
    loop = requestAnimationFrame(tick);
    if (document.hidden) return;
    if (mapOn) updatePins(now);
    else {
      updateLock(now);
      if (lockOn && !scenic) updateMoons(now);
    }
    if (panel === 'away' && now > flightEnd + 3500) arrive(); // never leave the screen rolled up if the reticle could not settle
  }

  function syncMode() {
    if (!scene || !introDone) return;
    const next = vis.cabin ? 'stage' : 'idle';
    if (next === mode) return;
    mode = next;
    placeShip();
    if (mode === 'idle') {
      scene.setActive(false);
      lockOn = false;
      cabin.classList.remove('is-lock');
      applyScenery();
      return;
    }
    scene.setActive(true);
    applyScenery();
    scene.setOrbits(mapOn);
    scene.setRoute(mapOn);
    if (mapOn) flyMap(); else flyTo(true, DUR.reframe);
    startLoop();
  }

  // the cabin is pinned to the viewport; the footer slides over it like a curtain. Once the footer covers the whole window the 3D scene rests.
  function onScroll() {
    const visible = !footer || footer.getBoundingClientRect().top > 24;
    if (visible === vis.cabin) return;
    vis.cabin = visible;
    cabin.classList.toggle('is-covered', !visible);
    syncMode();
  }
  addEventListener('scroll', onScroll, { passive: true });

  let resizeTimer = 0;
  addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    syncLayout();
    geo.box = null;
    lay = null;
    kxMemo = 0;
    resizeTimer = setTimeout(() => {
      geo.box = null;
      lay = null;
      kxMemo = 0;
      onScroll();
      syncSheet();
      syncFree();
      if (!scene || mode === 'idle') return;
      lastKey = '';
      if (mapOn) flyMap(true); else flyTo('instant');
      placeShip(true);
    }, 140);
  });

  /* ---------- 3D scene ---------- */
  const webglAvailable = () => typeof WebGLRenderingContext === 'function'; // the real check is creating the renderer (load3d catches a failure): a probe context would be a second, wasted GPU context

  // no 3D (no WebGL, an error, or data saver): the screen stays, a picture of the planet replaces the window
  function flatten() {
    cabin.classList.remove('is-loading', 'is-3d', 'is-map');
    cabin.classList.add('is-flat');
    if (mapButton) mapButton.hidden = !isPhone();
    if (pinsBox) pinsBox.hidden = true;
    mapOn = false;
    scene = null;
    mode = 'idle';
  }

  function failed(reason) {
    console.warn('3D scene unavailable:', reason);
    flatten();
    $('#solar-explorer')?.remove();
    document.body.classList.remove('solar-integrated');
    say('Không tải được cảnh 3D trên thiết bị này. Nội dung các tình huống vẫn dùng bình thường.');
  }

  function ready() {
    scene = window.powSpace;
    info.forEach(item => { if (!scene.positionOf?.(item.body)) item.body = 'earth'; }); // the moon is optional in the scene: the Earth stands in for it
    const shell = $('#solar-explorer');
    canvas = $('canvas', shell);
    if (canvas) resizeWatch?.observe(canvas);
    kxMemo = 0;
    shell?.setAttribute('aria-hidden', 'true');
    shell?.removeAttribute('aria-label');
    cabin.classList.remove('is-loading');
    cabin.classList.add('is-3d');
    if (mapButton) mapButton.hidden = false;
    if (pinsBox) pinsBox.hidden = false;
    scene.setActive(true);
    scene.setOrbits(mapOn);
    scene.setRoute(mapOn);
    scene.setSpot(null);
    scene.setScenery({ meteors: false, rocks: false });
    // start from the whole system; the viewer takes the first flight
    const box = focusBox();
    lastFree = box;
    if (isPhone()) {
      // no overview on a phone: the camera starts on the first situation, in the part of the window the sheet leaves free
      const s = info[cur];
      scene.focus(s.body, { ...stageOptions(s, stageView(s.body, box)), instant: true });
    } else if (isIntro()) {
      const first = DEMO === 'c' ? info[cur] : { body: HERO };
      scene.focus(first.body, { ...stageOptions(first, stageView(first.body, box, DEMO === 'c' ? 'ring' : true)), instant: true });
    }
    placeShip(true);
    setTimeout(() => {
      introDone = true;
      mode = 'idle';
      onScroll();
      syncMode();
    }, jump() ? 0 : 250);
  }

  async function load3d() {
    if (!webglAvailable()) { failed('WebGL is not available'); return; }
    cabin.classList.add('is-loading');
    addEventListener('powspace:ready', ready, { once: true });
    try {
      const { createSolarExplorer } = await import('/solar.js?v=gl');
      await createSolarExplorer(paused, { meteors: { count: 3, first: 0.7, gap: [2.2, 3.2] }, fx: true, ship: true, real: true, lite: true, craft: false, prewarm: true, pixelRatio: 1.5 });
    } catch (error) {
      removeEventListener('powspace:ready', ready);
      failed(error);
    }
  }


  /* ---------- demo C: a ring of cards around the planet. Drag it (or use the arrows) to turn it; the camera flies to the planet of the card that stops in front ---------- */
  function buildRing() {
    const n = info.length;
    const step = (Math.PI * 2) / n;
    const TAU = Math.PI * 2;
    let angle = -cur * step; // card i stands at i*step + angle: the one at 0 is in front
    let target = angle;
    let drag = null;
    let raf = 0;
    let lastT = 0;
    let dragEnd = 0;
    let W = 0;
    let H = 0;
    const root = document.createElement('div');
    root.className = 'jr-ring';
    root.id = 'jr-ring';
    root.setAttribute('role', 'group');
    root.setAttribute('aria-label', 'Chọn tình huống giống bạn nhất');
    const head = document.createElement('div');
    head.className = 'jr-ring-head';
    head.innerHTML = '<small>Hành trình khách hàng</small><p>Chọn tình huống <em>giống bạn nhất.</em></p>';
    const cardsBox = document.createElement('div');
    cardsBox.className = 'jr-ring-cards';
    const hintEl = document.createElement('p');
    hintEl.className = 'jr-ring-hint';
    hintEl.innerHTML = '<span aria-hidden="true">‹ ›</span> Kéo để xoay vòng thẻ quanh hành tinh · bấm thẻ ở phía trước để mở';
    const els = info.map((s, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'jr-rc';
      b.dataset.accent = s.accent;
      b.dataset.i = String(i);
      b.setAttribute('aria-label', `${pad2(i + 1)}. ${s.tag}: ${s.goal}`);
      const no = Object.assign(document.createElement('span'), { className: 'jr-rc-no', textContent: pad2(i + 1) });
      const body = document.createElement('span');
      body.className = 'jr-rc-body';
      body.append(Object.assign(document.createElement('small'), { textContent: s.tag }), Object.assign(document.createElement('b'), { textContent: s.goal }));
      const open = Object.assign(document.createElement('span'), { className: 'jr-rc-go', textContent: 'Mở tình huống →' });
      open.setAttribute('aria-hidden', 'true');
      b.append(no, body, open);
      cardsBox.append(b);
      return b;
    });
    root.append(head, cardsBox, hintEl);
    win.append(root);

    const mod = (v, m) => ((v % m) + m) % m;
    const frontOf = a => mod(Math.round(-a / step), n);
    let shown = -1;
    const metrics = () => ({ cx: W / 2, cy: H * 0.5 + 10, rx: Math.min(W * 0.36, 560), ry: H * 0.33 });
    function paint() {
      const { cx, cy, rx, ry } = metrics();
      const front = frontOf(angle);
      els.forEach((el, i) => {
        const t = i * step + angle;
        const d = Math.cos(t);
        const k = (d + 1) / 2;
        const sc = 0.5 + 0.5 * k;
        el.style.transform = `translate3d(${(cx + Math.sin(t) * rx).toFixed(1)}px,${(cy + d * ry).toFixed(1)}px,0) translate(-50%,-50%) rotateY(${(-Math.sin(t) * 26).toFixed(1)}deg) scale(${sc.toFixed(3)})`;
        el.style.opacity = (0.22 + 0.78 * Math.pow(k, 1.15)).toFixed(3);
        el.style.zIndex = String(Math.round(k * 100));
        el.classList.toggle('is-near', d > 0.5);
        el.tabIndex = i === front ? 0 : -1;
      });
      if (front !== shown) {
        els.forEach((el, i) => {
          el.classList.toggle('is-front', i === front);
          if (i === front) el.setAttribute('aria-current', 'true'); else el.removeAttribute('aria-current');
        });
        shown = front;
      }
    }
    function size() {
      W = win.clientWidth;
      H = win.clientHeight;
      const { cx, cy, rx, ry } = metrics();
      for (const [k, v] of Object.entries({ cx, cy, rx, ry })) root.style.setProperty(`--${k}`, `${v}px`);
      paint();
    }
    new ResizeObserver(size).observe(win);

    function settle() {
      const i = frontOf(target);
      if (i !== cur) { cur = i; render(); }
      if (scene && mode === 'stage' && ringOn()) flyTo(false, 1800);
    }
    function tick(now) {
      raf = 0;
      const dt = Math.min(64, lastT ? now - lastT : 16);
      lastT = now;
      if (!drag?.moved) {
        angle += (target - angle) * (1 - Math.exp(-dt / (reduceMotion.matches ? 1 : 130)));
        if (Math.abs(target - angle) < 0.0006) angle = target;
      }
      paint();
      if (drag?.moved || angle !== target) raf = requestAnimationFrame(tick);
      else { lastT = 0; settle(); }
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    function to(i) { // nearest way round
      const want = -i * step;
      target = want + Math.round((target - want) / TAU) * TAU;
      kick();
    }
    function by(delta) { target = Math.round(target / step) * step - delta * step; kick(); }

    root.addEventListener('pointerdown', event => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      drag = { id: event.pointerId, x0: event.clientX, a0: angle, moved: false, v: 0, last: angle, lastT: performance.now() };
    });
    addEventListener('pointermove', event => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.x0;
      if (!drag.moved) {
        if (Math.abs(dx) < 6) return;
        drag.moved = true;
        root.classList.add('is-drag');
        try { root.setPointerCapture(event.pointerId); } catch { /* the pointer is gone */ }
      }
      const now = performance.now();
      angle = drag.a0 + dx / (Math.min(W * 0.36, 560) * 0.95);
      target = angle;
      if (now > drag.lastT) drag.v = drag.v * 0.6 + ((angle - drag.last) / (now - drag.lastT)) * 0.4;
      drag.last = angle;
      drag.lastT = now;
      kick();
    });
    const release = event => {
      if (!drag || (event && event.pointerId !== drag.id)) return;
      const was = drag;
      drag = null;
      root.classList.remove('is-drag');
      if (was.moved) {
        dragEnd = performance.now();
        const reach = clamp(was.v * 260, -step * 3, step * 3);
        target = Math.round((angle + reach) / step) * step;
        kick();
      }
    };
    addEventListener('pointerup', release);
    addEventListener('pointercancel', release);
    cardsBox.addEventListener('click', event => {
      const b = event.target.closest('.jr-rc');
      if (!b || performance.now() - dragEnd < 120) return;
      const i = Number(b.dataset.i);
      if (i === frontOf(target) && Math.abs(target - angle) < 0.08) go(i, { heading: true });
      else to(i);
    });
    cardsBox.addEventListener('focusin', event => {
      const b = event.target.closest('.jr-rc');
      if (b && Number(b.dataset.i) !== frontOf(target)) to(Number(b.dataset.i));
    });
    root.addEventListener('keydown', event => {
      const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (!move) return;
      event.preventDefault();
      by(move);
      els[frontOf(target)].focus({ preventScroll: true });
    });
    return {
      by,
      sync() { // the situation was changed somewhere else (a number key, an arrow): the ring follows without turning
        if (drag || frontOf(target) === cur) return;
        angle = target = -cur * step;
        paint();
      }
    };
  }
  const ring = DEMO === 'c' && !isPhone() ? buildRing() : null;

  /* ---------- demo D: a dashed beam runs from the hologram panel to the planet outside the window ---------- */
  const beam = DEMO === 'd' && !isPhone() ? (() => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'jr-beam');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = '<path class="jr-beam-line"></path><circle class="jr-beam-dot" r="4"></circle><circle class="jr-beam-ring" r="10"></circle>';
    win.append(svg);
    return svg;
  })() : null;
  let beamUntil = 0;
  function drawBeam() { // the camera is still easing in for a moment after a flight: keep following the planet for ~3 s
    if (!beam) return;
    const running = performance.now() < beamUntil;
    beamUntil = performance.now() + 3000;
    if (!running) requestAnimationFrame(function tick() { paintBeam(); if (performance.now() < beamUntil) requestAnimationFrame(tick); });
  }
  function paintBeam() {
    if (!beam || !heroOn()) return;
    const sp = window.powSpace?.screenOf?.(HERO);
    if (!sp || !sp.front) return;
    const { box, left, width } = layout();
    // perspective-correct limb: the near point of the silhouette on the line from the screen centre to the planet (fov 47°)
    const f = (innerHeight / 2) / Math.tan(23.5 * Math.PI / 180);
    const mx = innerWidth / 2, my = innerHeight / 2;
    const ox = sp.x - mx, oy = sp.y - my;
    const od = Math.hypot(ox, oy) || 1;
    const th = Math.atan(od / f);
    const al = Math.asin(Math.min(0.99, (sp.r / f) * Math.cos(th)));
    const near = f * Math.tan(Math.max(th - al, 0.001));
    const x1 = mx + (ox / od) * near - box.left;
    const y1 = my + (oy / od) * near - box.top;
    const x0 = left + width - box.left;
    const y0 = consoleBox.offsetTop - box.top + Math.min(consoleBox.offsetHeight, 560) * 0.3;
    if (Math.hypot(x1 - x0, y1 - y0) < 40) { beam.classList.remove('is-on'); return; }
    beam.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    $('.jr-beam-line', beam).setAttribute('d', `M${x0.toFixed(1)} ${y0.toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}`);
    for (const el of $$('.jr-beam-dot, .jr-beam-ring', beam)) { el.setAttribute('cx', x1.toFixed(1)); el.setAttribute('cy', y1.toFixed(1)); }
    beam.classList.add('is-on');
  }

  /* ---------- start ---------- */
  setPanel('open'); // the panel is there from the first frame, over a still of the scene (see journey.css): nothing waits for the 3D files
  if (isPhone()) setSnap('peek', { fly: false });
  render();
  const fromLink = fromHash();
  if (!fromLink) {
    const id = location.hash.slice(1);
    const target = id && id !== 'buong-lai' ? document.getElementById(id) : null;
    if (target) requestAnimationFrame(() => target.scrollIntoView({ block: 'start', behavior: 'instant' }));
  }
  onScroll();

  if (navigator.connection?.saveData) {
    flatten();
    if (hint) {
      hint.textContent = 'Chế độ tiết kiệm dữ liệu đang bật nên cảnh 3D chưa được tải. Nội dung chín tình huống vẫn đọc được bình thường. ';
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn btn-ghost';
      button.textContent = 'Bật cảnh 3D';
      button.addEventListener('click', () => {
        button.remove();
        cabin.classList.remove('is-flat');
        mapOn = false;
        cabin.classList.toggle('is-map', mapOn);
        load3d();
      });
      hint.append(document.createElement('br'), button);
    }
  } else {
    // the still of the scene and the panel are already in the first frame; the scene is built right after that frame is on screen, so its heavy work cannot delay it
    requestAnimationFrame(() => requestAnimationFrame(() => {
      PICTURES.forEach(href => document.head.append(Object.assign(document.createElement('link'), { rel: 'preload', as: 'image', href, fetchPriority: 'low' })));
    }));
    afterFirstPaint(load3d);
  }
}

function afterFirstPaint(run) {
  let done = false;
  const go = () => {
    if (done) return;
    done = true;
    setTimeout(run, 0);
  };
  try {
    new PerformanceObserver((list, observer) => {
      if (list.getEntriesByName('first-contentful-paint').length) { observer.disconnect(); go(); }
    }).observe({ type: 'paint', buffered: true });
  } catch { /* no paint timing: the timer below starts the scene */ }
  setTimeout(go, 1500); // a hidden tab reports no paint
}
