// Homepage enhancements: the HTML, service links and contact form work without this file.
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const page = $('body.pu-page');
if (page) bootUniverseHome();

function bootUniverseHome() {
  window.__pw = true;
  const lifetime = new AbortController();
  const on = (target, name, fn, options = {}) => target?.addEventListener(name, fn, { ...options, signal: lifetime.signal });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tabs = $$('button[data-pu-service]');
  const panels = $$('[data-pu-panel]');
  const slugs = new Set(panels.map(panel => panel.dataset.puPanel));
  const fallback = slugs.has('website-landing-page') ? 'website-landing-page' : [...slugs][0];
  const aliases = { '#website': 'website-landing-page', '#quang-cao': 'quang-cao-da-kenh', '#seo': 'seo' };
  const hero = $('#gateway');
  const form = $('#pu-final');
  const contact = form?.closest('section') || $('#tu-van');
  const dock = $('.pu-contact-dock');
  let frame = 0;
  let focusTimer = 0;
  const observers = [];
  const track = (event, detail = {}) => (window.dataLayer = window.dataLayer || []).push({ event, ...detail });
  const smooth = () => reduced.matches ? 'auto' : 'smooth';
  const formFocused = () => !!form?.contains(document.activeElement);
  function routeSelection() {
    const alias = aliases[location.hash];
    const parameter = new URL(location.href).searchParams.get('explore');
    return slugs.has(alias) ? alias : slugs.has(parameter) ? parameter : fallback;
  }

  function selectService(slug, { history = false, focus = false } = {}) {
    if (!slugs.has(slug)) return;
    panels.forEach(panel => {
      const active = panel.dataset.puPanel === slug;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
      panel.classList.toggle('is-on', active);
    });
    tabs.forEach(tab => {
      const active = tab.dataset.puService === slug;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      tab.classList.toggle('is-active', active);
      if (active && focus) tab.focus({ preventScroll: true });
    });
    $$('select[data-pu-service-select]').forEach(select => { select.value = slug; });
    page.dataset.puSelected = slug;
    if (history) {
      const url = new URL(location.href);
      url.searchParams.set('explore', slug);
      url.hash = 'dich-vu';
      if (url.href !== location.href) window.history.pushState(null, '', url);
      track('universe_service', { service: slug });
    }
  }

  tabs.forEach(tab => {
    on(tab, 'click', () => selectService(tab.dataset.puService, { history: true }));
    on(tab, 'keydown', event => {
      const group = tab.closest('[role="tablist"]');
      const siblings = group ? $$('button[data-pu-service]', group) : tabs;
      const index = siblings.indexOf(tab);
      const next = { ArrowRight: (index + 1) % siblings.length, ArrowLeft: (index - 1 + siblings.length) % siblings.length, Home: 0, End: siblings.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      selectService(siblings[next].dataset.puService, { history: true, focus: true });
      siblings[next].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
  });
  $$('select[data-pu-service-select]').forEach(select => on(select, 'change', () => selectService(select.value, { history: true })));
  const restoreRoute = () => selectService(routeSelection());
  on(window, 'popstate', restoreRoute);
  on(window, 'hashchange', restoreRoute);
  restoreRoute();
  document.documentElement.classList.add('pu-enhanced');
  page.classList.add('pu-enhanced');

  const visiblePixels = element => {
    const rect = element.getBoundingClientRect();
    return Math.max(0, Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0));
  };
  function updateLayout() {
    frame = 0;
    const viewport = window.visualViewport;
    const keyboard = !!viewport && viewport.height < innerHeight * .76;
    const heroPassed = hero ? hero.getBoundingClientRect().bottom <= 0 : scrollY > innerHeight;
    const contactVisible = contact ? visiblePixels(contact) > 30 : false;
    if (dock) {
      const show = heroPassed && !contactVisible && !formFocused() && !keyboard;
      dock.classList.toggle('is-on', show);
      dock.hidden = !show;
    }
    $('.pow-header')?.classList.toggle('is-scrolled', scrollY > 40);
  }
  function scheduleLayout() { if (!frame && !lifetime.signal.aborted) frame = requestAnimationFrame(updateLayout); }
  on(window, 'scroll', scheduleLayout, { passive: true });
  on(window, 'resize', scheduleLayout, { passive: true });
  on(window.visualViewport, 'resize', scheduleLayout, { passive: true });
  updateLayout();
  on(form, 'focusin', scheduleLayout);
  on(form, 'focusout', scheduleLayout);

  on(document, 'click', event => {
    const link = event.target.closest?.('a');
    if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target === '_blank' || link.hasAttribute('download')) return;
    if (link.hasAttribute('data-pu-jump') && slugs.has(link.dataset.puJump)) {
      event.preventDefault();
      selectService(link.dataset.puJump, { history: true });
      $('#dich-vu')?.scrollIntoView({ behavior: smooth(), block: 'start' });
      return;
    }
    if (link.hasAttribute('data-ch')) track('chat_click', { channel: link.dataset.ch, where: link.dataset.where || 'universe', service: link.dataset.service || '' });
    if (!link.hasAttribute('data-pu-cta') || !form || !contact) return;
    const destination = new URL(link.href, location.href);
    if (destination.origin !== location.origin || (!destination.pathname.startsWith('/lien-he') && destination.hash !== '#tu-van' && destination.hash !== '#pu-final')) return;
    const service = link.dataset.service || destination.searchParams.get('service') || '';
    const radio = $$('input[name="service"]', form).find(input => input.value === service);
    if (radio) { radio.checked = true; radio.dispatchEvent(new Event('change', { bubbles: true })); }
    event.preventDefault();
    track('cta_click', { cta: link.dataset.puCta || 'universe', service });
    contact.scrollIntoView({ behavior: smooth(), block: 'start' });
    clearTimeout(focusTimer);
    focusTimer = setTimeout(() => $('input[name="name"]', form)?.focus({ preventScroll: true }), smooth() === 'auto' ? 0 : 650);
  });
  on(window, 'lead:ready', event => track('lead_ready', { source: event.detail?.source || '', service: event.detail?.service || '', sent: !!event.detail?.sent }));

  // The feature is present in the HTML. Only the film runtime waits until nearby.
  // Its existing player owns playback, visibility and reduced-motion behavior.
  const filmFeature = $('[data-pu-film-feature]');
  if (filmFeature) {
    const room = $('[data-film-root]', filmFeature), player = $('.film-player', room), stage = $('.film-stage', room);
    const parts = $$('[data-pu-film-part]', filmFeature), status = $('.pu-cinema-status', filmFeature);
    const guideToggle = $('[data-pu-film-guide-toggle]', filmFeature), guideContent = $('#pu-cinema-guide-content', filmFeature);
    if (guideToggle && guideContent) {
      guideToggle.hidden = false;
      on(guideToggle, 'click', () => {
        const collapsed = guideToggle.getAttribute('aria-expanded') === 'true';
        guideContent.hidden = collapsed;
        filmFeature.classList.toggle('is-guide-collapsed', collapsed);
        guideToggle.setAttribute('aria-expanded', String(!collapsed));
        guideToggle.setAttribute('aria-label', collapsed ? 'Hiện mục lục video' : 'Thu gọn mục lục video');
        $('span', guideToggle).textContent = collapsed ? 'Hiện mục lục' : 'Thu gọn';
        scheduleLayout();
      });
    }
    stage.id = 'pu-home-film-stage';
    const syncFilm = () => {
      const api = room.__film, ready = player.dataset.state === 'ready';
      parts.forEach(button => { button.disabled = !ready; const active = ready && api?.scenes[api.cur]?.part === +button.dataset.puFilmPart; if (active) button.setAttribute('aria-current', 'true'); else button.removeAttribute('aria-current'); });
      status.textContent = player.dataset.state === 'soon' ? 'Video chưa tải được. Bạn có thể tải lại trang hoặc khám phá giải pháp bên dưới.' : 'Chọn một nội dung để xem từ phần đó.';
    };
    const stateObserver = new MutationObserver(syncFilm);stateObserver.observe(player,{attributes:true,attributeFilter:['data-state']});observers.push(stateObserver);
    const filmView = new IntersectionObserver(entries => page.classList.toggle('pu-film-in-view', entries[0].isIntersecting), {threshold:.15});filmView.observe(stage);observers.push(filmView);
    on(stage, 'filmscene', syncFilm);
    parts.forEach(button => on(button, 'click', () => {
      const api = room.__film;if (!api || player.dataset.state !== 'ready') return;
      const index = api.scenes.findIndex(scene => scene.part === +button.dataset.puFilmPart);if(index < 0) return;
      api.seek(api.starts()[index]);stage.scrollIntoView({behavior:'instant',block:'center'});stage.focus({preventScroll:true});api.play();syncFilm();
    }));
    const filmNear = new IntersectionObserver(async entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;filmNear.disconnect();
      try { await import('/film.js?v=7');syncFilm(); }
      catch { $('.pu-cinema-load-label', filmFeature).textContent = 'Video chưa tải được. Vui lòng tải lại trang.';status.textContent = 'Bạn vẫn có thể khám phá các giải pháp bên dưới.'; }
    }, {rootMargin:'700px 0px'});filmNear.observe(filmFeature);observers.push(filmNear);
  }

  on(window, 'pagehide', event => {
    cancelAnimationFrame(frame);
    frame = 0;
    clearTimeout(focusTimer);
    if (event.persisted) return;
    observers.forEach(observer => observer.disconnect());
    lifetime.abort();
  });
  on(window, 'pageshow', event => {
    if (!event.persisted) return;
    restoreRoute();
    scheduleLayout();
  });
}
