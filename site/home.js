// Homepage behaviour, "Nebula" look (v10). Markup: scripts/pages/home.mjs, styles: home.css. Every line here is an enhancement:
// the page reads, links and submits without it (the form falls back to its own script, CTAs to /lien-he/).
window.__pw = true;

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const root = document.documentElement;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const smooth = () => (reduceMotion.matches ? 'auto' : 'smooth');
const hero = $('#gateway');
const closing = $('#tu-van');
const sticky = $('#hx-sticky');
const header = $('.pow-header');

// Measurement hook: pushes to dataLayer when a tag manager exists on the page; nothing is loaded or sent from here.
const track = (event, data = {}) => { (window.dataLayer = window.dataLayer || []).push({ event, ...data }); };

/* ---------- header turns solid after the first scroll ---------- */
const onHeader = () => header?.classList.toggle('is-scrolled', scrollY > 40);
addEventListener('scroll', onHeader, { passive: true });
onHeader();

/* ---------- scroll reveal: blocks that start below the fold animate in once; nothing is hidden ---------- */
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const below = $$('[data-rise]').filter(el => el.getBoundingClientRect().top > innerHeight * 0.92);
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  below.forEach(el => io.observe(el));
}

/* ---------- project tabs ---------- */
$$('[data-tabs]').forEach(box => {
  const tabs = $$('[role="tab"]', box);
  const panels = $$('[role="tabpanel"]', box);
  if (!tabs.length) return;
  root.classList.add('hx-tabs-on');
  const select = (tab, focus = false) => {
    tabs.forEach(item => {
      const on = item === tab;
      item.setAttribute('aria-selected', String(on));
      item.tabIndex = on ? 0 : -1;
    });
    panels.forEach(panel => panel.classList.toggle('is-on', panel.id === tab.getAttribute('aria-controls')));
    if (focus) tab.focus();
    tab.scrollIntoView({ block: 'nearest', inline: 'center' });
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', event => {
      const last = tabs.length - 1;
      const next = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      select(tabs[next], true);
    });
  });
});

/* ---------- goal planner: one panel per goal (all panels stay readable without JavaScript) ---------- */
const radios = $$('input[name="goal"]');
const goalPanels = $$('.hx-panel');
function showGoal(slug, animate) {
  goalPanels.forEach(panel => {
    const on = panel.dataset.goal === slug;
    panel.hidden = !on;
    panel.classList.remove('is-in');
    if (on && animate && !reduceMotion.matches) { void panel.offsetWidth; panel.classList.add('is-in'); }
  });
}
radios.forEach(radio => radio.addEventListener('change', () => {
  if (!radio.checked) return;
  showGoal(radio.value, true);
  track('planner_goal', { goal: radio.value });
}));
if (radios.length) showGoal((radios.find(radio => radio.checked) || radios[0]).value, false);

/* ---------- brand count-up, cursor-follow light on cards, section rail ---------- */
const counter = $('[data-count]');
if (counter && !reduceMotion.matches && 'IntersectionObserver' in window) {
  const target = Number(counter.dataset.count);
  const suffix = counter.dataset.suffix || '';
  const countUp = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    countUp.disconnect();
    const start = performance.now();
    const tick = now => {
      const k = Math.min(1, (now - start) / 1400);
      counter.textContent = String(Math.round(target * (1 - (1 - k) ** 3))) + suffix;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: 0.6 });
  countUp.observe(counter);
}

if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let spotFrame = 0;
  addEventListener('pointermove', event => {
    const card = event.target.closest?.('.hx-spot');
    if (!card || spotFrame) return;
    spotFrame = requestAnimationFrame(() => {
      spotFrame = 0;
      const box = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(event.clientX - box.left).toFixed(0)}px`);
      card.style.setProperty('--my', `${(event.clientY - box.top).toFixed(0)}px`);
    });
  }, { passive: true });
}

const railLinks = $$('[data-rail]');
if (railLinks.length && 'IntersectionObserver' in window) {
  const railWatch = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      railLinks.forEach(link => (link.dataset.rail === entry.target.id ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current')));
    });
  }, { rootMargin: '-46% 0px -46% 0px' });
  railLinks.forEach(link => { const target = document.getElementById(link.dataset.rail); if (target) railWatch.observe(target); });
}

/* ---------- CTAs lead to the form at the bottom, with the service pre-selected ---------- */
const finalForm = $('#hx-final');
function goToForm(service) {
  if (!closing || !finalForm) return false;
  if (service) {
    const radio = $$('input[name="service"]', finalForm).find(item => item.value === service);
    if (radio) { radio.checked = true; radio.dispatchEvent(new Event('change', { bubbles: true })); }
  }
  closing.scrollIntoView({ behavior: smooth(), block: 'start' });
  setTimeout(() => $('input[name="name"]', finalForm)?.focus({ preventScroll: true }), reduceMotion.matches ? 0 : 750);
  return true;
}
document.addEventListener('click', event => {
  const chat = event.target.closest?.('a[data-ch]');
  if (chat) track('chat_click', { channel: chat.dataset.ch, where: chat.dataset.where || 'other', service: chat.dataset.service || '' });
  const link = event.target.closest?.('a[data-cta]');
  if (!link) return;
  track('cta_click', { cta: link.dataset.cta, service: link.dataset.service || '' });
  if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  // Only the buttons that open the contact page are redirected; the ones already pointing at the page itself scroll natively.
  if (goToForm(link.dataset.service || '')) event.preventDefault();
});
addEventListener('lead:ready', event => {
  track('lead_ready', { source: event.detail?.source || '', service: event.detail?.service || '', sent: !!event.detail?.sent });
});

/* ---------- sticky bar: after the hero, hidden again at the form ---------- */
let heroVisible = true;
let closingVisible = false;
const setSticky = () => sticky?.classList.toggle('is-on', !heroVisible && !closingVisible);
if ('IntersectionObserver' in window) {
  if (hero) new IntersectionObserver(([entry]) => { heroVisible = entry.isIntersecting; setSticky(); }, { threshold: 0.02 }).observe(hero);
  if (closing) new IntersectionObserver(([entry]) => { closingVisible = entry.isIntersecting; setSticky(); }, { threshold: 0.12 }).observe(closing);
}

/* ---------- motion: hero tilt, star and planet parallax (all off for reduced motion) ---------- */
if (hero && matchMedia('(hover: hover) and (pointer: fine)').matches && !reduceMotion.matches) {
  let frame = 0;
  hero.addEventListener('pointermove', event => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      hero.style.setProperty('--px', ((event.clientX / innerWidth - 0.5) * 2).toFixed(3));
      hero.style.setProperty('--py', ((event.clientY / innerHeight - 0.5) * 2).toFixed(3));
    });
  }, { passive: true });
  hero.addEventListener('pointerleave', () => { hero.style.setProperty('--px', '0'); hero.style.setProperty('--py', '0'); });
}

const sky = $('.hx-sky');
const decos = $$('.hx-deco[data-depth]').map(el => ({ el, depth: Number(el.dataset.depth) || 0, section: el.closest('section') }));
if (!reduceMotion.matches && (sky || decos.length)) {
  let pending = 0;
  const paint = () => {
    pending = 0;
    sky?.style.setProperty('--sy', String(Math.round(scrollY)));
    const mid = innerHeight / 2;
    decos.forEach(({ el, depth, section }) => {
      const box = (section || el).getBoundingClientRect();
      if (box.bottom < -200 || box.top > innerHeight + 200) return;
      el.style.transform = `translate3d(0,${((box.top + box.height / 2 - mid) * -depth).toFixed(1)}px,0)`;
    });
  };
  const queue = () => { if (!pending) pending = requestAnimationFrame(paint); };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  paint();
}

/* ---------- side backgrounds: their animations pause while the section is off screen ---------- */
const orbits = $$('.hx-side');
if (orbits.length && 'IntersectionObserver' in window) {
  const orbitWatch = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('is-off', !entry.isIntersecting)), { rootMargin: '160px 0px' });
  orbits.forEach(el => orbitWatch.observe(el));
}
