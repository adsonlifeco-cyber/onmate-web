// Shared behaviour for Về ONMATE, Dự án, Blog and Liên hệ:
// scroll reveal, article TOC highlight, hero parallax, and the shared motion effects (band, count-up, pointer light, tilt).
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

/* reveal on scroll */
const revealTargets = [...document.querySelectorAll('.rv')];
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  revealTargets.forEach(el => io.observe(el));
} else revealTargets.forEach(el => el.classList.add('in'));

/* article table of contents: highlight the section being read; collapse the list on small screens */
const toc = document.querySelector('.toc');
if (toc) {
  const box = toc.querySelector('details');
  if (box && !matchMedia('(min-width: 1001px)').matches) box.open = false;
  const links = [...toc.querySelectorAll('nav a')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const seen = new Set();
    const mark = () => {
      const current = sections.find(section => seen.has(section)) || null;
      links.forEach(link => {
        if (current && link.hash === '#' + current.id) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
      });
    };
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting ? seen.add(entry.target) : seen.delete(entry.target));
      mark();
    }, { rootMargin: '-96px 0px -55% 0px' });
    sections.forEach(section => io.observe(section));
  }
}

/* subtle pointer parallax on the hero cards (fine pointers, motion allowed) */
const stage = document.querySelector('.hero-stage');
if (stage && matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1001px)').matches && !reduce.matches) {
  const stack = stage.querySelector('.stack');
  stage.addEventListener('pointermove', event => {
    const box = stage.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    stack.style.setProperty('--ry', (-15 + x * 8).toFixed(2) + 'deg');
    stack.style.setProperty('--rx', (7 - y * 6).toFixed(2) + 'deg');
  });
  stage.addEventListener('pointerleave', () => { stack.style.removeProperty('--ry'); stack.style.removeProperty('--rx'); });
}

/* ---- shared effects: moving band, count-up, pointer light, tilt (used by Dự án, Blog, Liên hệ) ---- */
const motionOK = !reduce.matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* Decorative band: duplicate each row so it loops seamlessly, then let CSS move it. Stays static without JS, hidden with reduced motion. */
document.querySelectorAll('[data-band]').forEach(band => {
  if (!motionOK) return;
  const need = Math.max(innerWidth, screen.width || 0) * 1.1;
  band.querySelectorAll('.mq-row').forEach(row => {
    const track = row.querySelector('.mq-track');
    const originals = [...track.children];
    const single = track.offsetWidth;
    if (!single) return;
    const copies = Math.max(1, Math.ceil(need / single));
    for (let i = 1; i < copies; i++) originals.forEach(tile => track.append(tile.cloneNode(true)));
    [...track.children].forEach(tile => track.append(tile.cloneNode(true)));
    row.style.setProperty('--dur', ((single * copies) / Number(row.dataset.speed || 50)).toFixed(1) + 's');
  });
  band.classList.add('is-live');
  const toggle = band.querySelector('.mq-toggle');
  toggle.addEventListener('click', () => {
    const paused = band.classList.toggle('is-paused');
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.lastElementChild.textContent = paused ? 'Chạy tiếp' : 'Tạm dừng';
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => band.classList.toggle('is-off', !entry.isIntersecting)).observe(band);
  }
});

/* Count-up: numbers start at 0 and run once when they scroll into view. Reduced motion keeps the final numbers. */
const counters = [...document.querySelectorAll('[data-count]')];
if (counters.length && motionOK && 'IntersectionObserver' in window) {
  const run = node => {
    const target = Number(node.dataset.count);
    const start = performance.now();
    const tick = now => {
      const t = Math.min(1, (now - start) / 1100);
      node.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3)))) + (node.dataset.suffix || '');
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  counters.forEach(node => { node.textContent = '0' + (node.dataset.suffix || ''); });
  const io = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) { run(entry.target); io.unobserve(entry.target); }
  }, { threshold: 0.5 });
  counters.forEach(node => io.observe(node));
}

/* Pointer effects (mouse only): [data-spot] gets a light that follows the cursor (--sx/--sy);
   [data-tilt="deg"] tilts in 3D and moves a glare (--rx/--ry/--px/--py). One delegated listener for the whole page. */
if (finePointer && motionOK) {
  let frame = 0;
  let last = null;
  const apply = () => {
    frame = 0;
    const { target, x, y } = last;
    const spot = target.closest('[data-spot]');
    if (spot) {
      const box = spot.getBoundingClientRect();
      spot.style.setProperty('--sx', (x - box.left).toFixed(0) + 'px');
      spot.style.setProperty('--sy', (y - box.top).toFixed(0) + 'px');
    }
    const tilt = target.closest('[data-tilt]');
    if (tilt) {
      const box = tilt.getBoundingClientRect();
      const max = Number(tilt.dataset.tilt) || 8;
      const px = (x - box.left) / box.width;
      const py = (y - box.top) / box.height;
      tilt.style.setProperty('--ry', ((px - 0.5) * max).toFixed(1) + 'deg');
      tilt.style.setProperty('--rx', ((0.5 - py) * max * 0.8).toFixed(1) + 'deg');
      tilt.style.setProperty('--px', (px * 100).toFixed(0) + '%');
      tilt.style.setProperty('--py', (py * 100).toFixed(0) + '%');
    }
  };
  document.addEventListener('pointermove', event => {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    last = { target: event.target, x: event.clientX, y: event.clientY };
    if (!frame) frame = requestAnimationFrame(apply);
  }, { passive: true });
  document.addEventListener('pointerout', event => {
    const tilt = event.target.closest && event.target.closest('[data-tilt]');
    if (!tilt || tilt.contains(event.relatedTarget)) return;
    ['--rx', '--ry', '--px', '--py'].forEach(name => tilt.style.removeProperty(name));
  });
}

window.__pw = 1;
