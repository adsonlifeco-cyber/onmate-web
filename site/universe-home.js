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
  const hosts = $$('[data-pu-scene]');
  const hero = $('[data-pu-scene="hero"]')?.closest('section') || $('#gateway');
  const form = $('#pu-final');
  const contact = form?.closest('section') || $('#tu-van');
  const dock = $('.pu-contact-dock');
  const motionButtons = $$('.pu-motion-toggle');
  let selected = fallback;
  let visualSelection = fallback;
  const captions = {
    'website-landing-page': ['01 — Digital foundation', 'Nền tảng để phát triển.', 'Website kết nối thương hiệu với khách hàng.'],
    'quang-cao-da-kenh': ['02 — Reach & connect', 'Đến đúng người. Đúng lúc.', 'Kết nối thông điệp với nhu cầu thực tế.'],
    seo: ['03 — Search & discover', 'Được tìm thấy, mỗi ngày.', 'Xây dựng tài sản tìm kiếm cho doanh nghiệp.'],
    'thuong-mai-dien-tu': ['04 — Digital commerce', 'Mở rộng không gian bán hàng.', 'Từ gian hàng đến trải nghiệm mua sắm.'],
    'social-media': ['05 — Social connection', 'Tiếng nói có sức kết nối.', 'Nội dung và cộng đồng cùng phát triển.'],
    'ai-tu-dong-hoa': ['06 — Intelligent operations', 'Công việc vận hành thông minh.', 'AI hỗ trợ con người ở từng bước phù hợp.'],
    'du-lieu-phan-tich': ['07 — Data & insight', 'Nhìn rõ để tiến xa.', 'Đưa dữ liệu về cùng một bức tranh.'],
    'tu-van-chien-luoc': ['08 — Direction & strategy', 'Chọn hướng trước khi đi.', 'Kết nối mục tiêu với nguồn lực thực tế.'],
    'dao-tao-digital-marketing': ['09 — People & capability', 'Đội ngũ cùng tiến lên.', 'Kiến thức trở thành năng lực vận hành.'],
    'crm-quan-ly-khach-hang': ['10 — Customer relationships', 'Giữ từng kết nối có giá trị.', 'Khách hàng, quy trình và đội ngũ đồng bộ.']
  };
  function caption(slug) {
    const text = captions[slug] || ['ONMATE Universe', 'Mọi năng lực cùng kết nối.', 'Chọn một hành tinh hoặc dịch vụ để khám phá.'];
    const block = $('.pu-world-caption');
    if (!block) return;
    ['span', 'strong', 'p'].forEach((tag, index) => { const node = $(tag, block); if (node) node.textContent = text[index]; });
  }
  let universe = null;
  let activeHost = null;
  let loading = null;
  let failed = false;
  let ready = false;
  let suspended = false;
  let userMotion = true;
  let frame = 0;
  let focusTimer = 0;
  const observers = [];
  const track = (event, detail = {}) => (window.dataLayer = window.dataLayer || []).push({ event, ...detail });
  const smooth = () => reduced.matches || !userMotion ? 'auto' : 'smooth';
  const formFocused = () => !!form?.contains(document.activeElement);
  const heroArt = $('[data-pu-scene="hero"]');
  on(hero, 'pointermove', event => {
    if (!motionEnabled() || event.pointerType === 'touch' || !heroArt) return;
    const rect = hero.getBoundingClientRect();
    universe?.setPointer((event.clientX-rect.left)/rect.width-.5,(event.clientY-rect.top)/rect.height-.5);
  }, { passive: true });
  on(hero, 'pointerleave', () => universe?.setPointer(0,0), { passive: true });
  const missionIntro = $('.pu-mission-intro');
  on(missionIntro, 'pointermove', event => {
    if (!motionEnabled() || event.pointerType === 'touch') return;
    const rect = missionIntro.getBoundingClientRect();
    universe?.setPointer((event.clientX-rect.left)/rect.width-.5,(event.clientY-rect.top)/rect.height-.5);
  }, { passive: true });
  on(missionIntro, 'pointerleave', () => universe?.setPointer(0,0), { passive: true });
  const worldLabels = $$('[data-om-world]');
  const focusDeck=document.createElement('div');
  focusDeck.setAttribute('role','navigation');
  focusDeck.className='om-focus-links';focusDeck.setAttribute('aria-label','Hạng mục nổi bật');
  const focusLinks=Array.from({length:3},(_,i)=>{const link=document.createElement('a');link.hidden=true;link.dataset.focusNode=i;focusDeck.append(link);return link;});
  $('.pu-universe-stage')?.append(focusDeck);
  const chapterIds = ['gateway', 'vi-sao', 'chon-huong', 'kien-thuc', 'tu-van'];
  const chapterSections = chapterIds.map(id => $('#' + id)).filter(Boolean);
  const chapterLinks = $$('nav [data-om-chapter]');
  const journey = $('.om-journey');
  const journeyToggle = $('.om-journey-toggle');
  const wayfinder = $('.om-wayfinder');
  function closeJourney() {
    journey?.classList.remove('is-open');
    journeyToggle?.setAttribute('aria-expanded', 'false');
  }
  on(journeyToggle, 'click', () => {
    const open = journeyToggle.getAttribute('aria-expanded') !== 'true';
    journeyToggle.setAttribute('aria-expanded', String(open));
    journey?.classList.toggle('is-open', open);
  });
  on(document, 'keydown', event => { if (event.key === 'Escape') { if (journey?.classList.contains('is-open')) journeyToggle?.focus(); closeJourney(); } });
  on(document, 'click', event => { if (journey && !journey.contains(event.target)) closeJourney(); });
  $$('[data-om-chapter]').forEach(link => on(link, 'click', event => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const section = $('#' + link.dataset.omChapter);
    if (!section) return;
    event.preventDefault();
    const url = new URL(location.href); url.hash = link.dataset.omChapter;
    if (url.href !== location.href) history.pushState(null, '', url);
    closeJourney();
    section.scrollIntoView({ behavior: smooth(), block: 'start' });
  }));
  function updateChapter() {
    let active = chapterSections[0];
    chapterSections.forEach(section => { if (section.getBoundingClientRect().top <= innerHeight * .4) active = section; });
    if (!active) return;
    chapterLinks.forEach(link => {
      const current = link.dataset.omChapter === active.id;
      link.classList.toggle('is-current', current);
      if (current) link.setAttribute('aria-current', 'step'); else link.removeAttribute('aria-current');
    });
    const label = chapterLinks.find(link => link.dataset.omChapter === active.id);
    if (label && $('[data-om-current]')) $('[data-om-current]').textContent = label.textContent.trim().replace(/^(\d\d)/, '$1 / ');
  }
  worldLabels.forEach(button => on(button, 'click', () => {
    selectService(button.dataset.omWorld, { history: true, focus: true });
    tabs.find(tab => tab.dataset.puService === button.dataset.omWorld)?.scrollIntoView({ behavior: smooth(), block: 'nearest', inline: 'nearest' });
  }));
  worldLabels.forEach(button => {
    on(button, 'pointerenter', () => universe?.highlight(button.dataset.omWorld));
    on(button, 'pointerleave', () => universe?.highlight(null));
    on(button, 'focus', () => universe?.highlight(button.dataset.omWorld));
    on(button, 'blur', () => universe?.highlight(null));
  });

  function routeSelection() {
    const alias = aliases[location.hash];
    const parameter = new URL(location.href).searchParams.get('explore');
    return slugs.has(alias) ? alias : slugs.has(parameter) ? parameter : fallback;
  }

  function selectService(slug, { history = false, focus = false } = {}) {
    if (!slugs.has(slug)) return;
    selected = slug;
    visualSelection = slug;
    const featured=$$('.pu-featured a',panels.find(panel=>panel.dataset.puPanel===slug));
    focusLinks.forEach((link,index)=>{const source=featured[index];link.hidden=!source;if(source){link.href=source.getAttribute('href');link.textContent=source.textContent.trim();link.setAttribute('aria-label',source.textContent.trim());}});
    caption(slug);
    $('.pu-universe-stage')?.classList.add('is-focused');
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
    $('.pu-reset')?.classList.remove('is-active');
    universe?.select(slug);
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
  const restoreRoute = () => {
    selectService(routeSelection());
    if (!aliases[location.hash] && !new URL(location.href).searchParams.has('explore')) {
      visualSelection = null;
      caption(null);
      $('.pu-universe-stage')?.classList.remove('is-focused');
      universe?.select(null);
    }
  };
  on(window, 'popstate', restoreRoute);
  on(window, 'hashchange', restoreRoute);
  restoreRoute();
  document.documentElement.classList.add('pu-enhanced');
  page.classList.add('pu-enhanced');

  function motionEnabled() { return userMotion && !reduced.matches && !formFocused(); }
  function syncMotion() {
    motionButtons.forEach(button => {
      const enabled = userMotion && !reduced.matches;
      // Pressed means the visitor has enabled the pause control.
      button.setAttribute('aria-pressed', String(!enabled));
      button.setAttribute('aria-label', reduced.matches ? 'Chuyển động đã tắt theo cài đặt thiết bị' : enabled ? 'Tạm dừng chuyển động' : 'Bật chuyển động');
      button.title = button.getAttribute('aria-label');
      button.disabled = reduced.matches;
      const label = $('[data-pu-motion-label]', button);
      if (label) label.textContent = reduced.matches ? 'Chuyển động tắt' : enabled ? 'Tạm dừng' : 'Bật chuyển động';
    });
    page.classList.toggle('pu-motion-paused', !motionEnabled());
    universe?.setMotion(motionEnabled());
    if (failed || document.hidden || suspended || !activeHost || !motionEnabled()) universe?.pause();
    else universe?.resume();
  }
  motionButtons.forEach(button => on(button, 'click', () => { userMotion = !userMotion; syncMotion(); }));
  on(reduced, 'change', syncMotion);
  on(document, 'visibilitychange', () => { syncMotion(); if (!document.hidden) scheduleLayout(); });
  on(form, 'focusin', () => { syncMotion(); scheduleLayout(); });
  on(form, 'focusout', () => queueMicrotask(() => { syncMotion(); scheduleLayout(); }));
  on($('.pu-reset'), 'click', () => {
    visualSelection = null;
    caption(null);
    $('.pu-universe-stage')?.classList.remove('is-focused');
    universe?.select(null);
    $('.pu-reset')?.classList.add('is-active');
  });

  function showFallback() {
    failed = true;
    ready = false;
    hosts.forEach(host => host.classList.remove('is-rendered'));
    page.classList.add('pu-poster-mode');
    worldLabels.forEach(label => { label.hidden = true; });
    universe?.pause();
    hosts.forEach(host => { const canvas = $('canvas', host); if (canvas) canvas.hidden = true; });
  }
  async function loadUniverse() {
    if (loading || universe || failed || suspended || !hosts.length) return loading;
    loading = (async () => {
      try {
        const { createUniverse } = await import('/universe/orbital-scene.js?v=29');
        if (lifetime.signal.aborted) return;
        const instance = await createUniverse({
          container: activeHost || hosts[0],
          onSelect: slug => selectService(slug, { history: true }),
          onProject: positions => positions.forEach(({ slug, x, y, visible }) => {
            const label = worldLabels.find(node => node.dataset.omWorld === slug);
            if (!label) return;
            label.style.left = `${x}px`; label.style.top = `${y}px`;
            label.hidden = !visible;
          }),
          onFocusProject: positions=>positions.forEach(({index,x,y,visible})=>{
            const link=focusLinks[index],stage=$('.pu-universe-stage');if(!link||!stage)return;
            const half=link.offsetWidth/2+12;link.style.left=`${Math.max(half,Math.min(stage.clientWidth-half,x))}px`;
            link.style.top=`${Math.max(210,Math.min(stage.clientHeight-60,y))}px`;link.hidden=!visible;
          }),
          onReady: () => {
            ready = true;
            failed = false;
            page.classList.remove('pu-poster-mode');
            hosts.forEach(host => { const canvas = $('canvas', host); if (canvas) canvas.hidden = false; });
            scheduleLayout();
          },
          onError: showFallback
        });
        if (lifetime.signal.aborted || failed) { instance?.dispose(); return; }
        universe = instance;
        activeHost = null; // Force a view setup even if IO ran while importing.
        universe.select(visualSelection);
        updateLayout();
      } catch { showFallback(); }
    })();
    return loading;
  }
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
    updateChapter();
    if (wayfinder) wayfinder.hidden = !heroPassed || contactVisible || formFocused() || keyboard;
    if (dock) {
      const show = heroPassed && !contactVisible && !formFocused() && !keyboard;
      dock.classList.toggle('is-on', show);
      dock.hidden = !show;
    }
    $('.pow-header')?.classList.toggle('is-scrolled', scrollY > 40);
    // Compare actual overlap, then retain the current host near a boundary to avoid flicker.
    let candidate = null;
    let largest = 0;
    hosts.forEach(host => { const amount = visiblePixels(host); if (amount > largest) { largest = amount; candidate = host; } });
    if (activeHost && visiblePixels(activeHost) > 0 && visiblePixels(activeHost) + 64 >= largest) candidate = activeHost;
    if (candidate !== activeHost) {
      hosts.forEach(host => host.classList.remove('is-rendered'));
      activeHost = candidate;
      if (candidate && universe) {
        universe.attachTo(candidate);
        universe.setView(candidate.dataset.puScene);
        universe.select(visualSelection);
      }
    }
    if (activeHost && universe && ready && !failed) activeHost.classList.add('is-rendered');
    if (activeHost && universe) {
      const rect = activeHost.getBoundingClientRect();
      universe.setProgress?.((innerHeight * .5 - rect.top - rect.height * .5) / innerHeight);
      if (activeHost.querySelector('.pu-scene-plate')) activeHost.style.setProperty('--om-scene-y', `${motionEnabled() ? Math.max(-10, Math.min(10, (innerHeight * .5 - rect.top - rect.height * .5) * .035)) : 0}px`);
    }
    syncMotion();
  }
  function scheduleLayout() { if (!frame && !lifetime.signal.aborted) frame = requestAnimationFrame(updateLayout); }
  on(window, 'scroll', scheduleLayout, { passive: true });
  on(window, 'resize', scheduleLayout, { passive: true });
  on(window.visualViewport, 'resize', scheduleLayout, { passive: true });
  updateLayout();
  if ('IntersectionObserver' in window && hosts.length) {
    const lazy = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { lazy.disconnect(); loadUniverse(); }
    }, { rootMargin: '300px 0px' });
    hosts.forEach(host => lazy.observe(host));
    observers.push(lazy);
  } else loadUniverse();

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
      api.seekScene(index);stage.scrollIntoView({behavior:'instant',block:'center'});stage.focus({preventScroll:true});api.play();syncFilm();
    }));
    const filmNear = new IntersectionObserver(async entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;filmNear.disconnect();
      try { await import('/film.js?v=6');syncFilm(); }
      catch { $('.pu-cinema-load-label', filmFeature).textContent = 'Video chưa tải được. Vui lòng tải lại trang.';status.textContent = 'Bạn vẫn có thể khám phá các giải pháp bên dưới.'; }
    }, {rootMargin:'700px 0px'});filmNear.observe(filmFeature);observers.push(filmNear);
  }

  on(window, 'pagehide', event => {
    suspended = true;
    universe?.pause();
    cancelAnimationFrame(frame);
    frame = 0;
    clearTimeout(focusTimer);
    if (event.persisted) return;
    observers.forEach(observer => observer.disconnect());
    lifetime.abort();
    universe?.dispose();
  });
  on(window, 'pageshow', event => {
    if (!event.persisted) return;
    suspended = false;
    restoreRoute();
    scheduleLayout();
    loadUniverse();
  });
  Object.defineProperty(window, '__powaiUniverse', {
    configurable: true,
    value: Object.freeze({ getStats: () => Object.freeze({ selected, view: activeHost?.dataset.puScene || null, ready, fallback: failed, motion: motionEnabled(), ...(universe?.getStats?.() || {}) }) })
  });
}
