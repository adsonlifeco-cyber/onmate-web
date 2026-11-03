// Interactions for the Google Ads landing pages.
// No dependencies, no Three.js. Every animation stops off-screen and under
// prefers-reduced-motion.

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ---------------- reveal on scroll ---------------- */
function reveals() {
  const items = $$('.rv');
  if (!items.length) return;
  if (reduced.matches || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  }, {rootMargin: '0px 0px -12% 0px', threshold: 0.08});
  items.forEach(el => io.observe(el));
}

/* ---------------- hero card stack ---------------- */
function heroStack() {
  const stack = $('#heroStack');
  if (!stack) return;
  const hero = stack.closest('.ga-hero');
  if (!hero || reduced.matches || !matchMedia('(pointer: fine)').matches) return;

  let raf = 0;
  let rx = 7;
  let ry = -15;

  const apply = () => {
    raf = 0;
    stack.style.setProperty('--rx', rx.toFixed(2) + 'deg');
    stack.style.setProperty('--ry', ry.toFixed(2) + 'deg');
  };
  const queue = () => {
    if (!raf) raf = requestAnimationFrame(apply);
  };

  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry = -15 + px * 14;
    rx = 7 - py * 10;
    queue();
  });
  hero.addEventListener('pointerleave', () => {
    rx = 7;
    ry = -15;
    queue();
  });
}

/* ---------------- ecosystem orbit ---------------- */
function orbit() {
  const stage = $('#gaOrbit');
  if (!stage) return;
  const nodes = $$('.orbit-node', stage);
  const details = $$('[data-orbit-detail]');
  if (!nodes.length) return;

  const n = nodes.length;
  const select = i => {
    nodes.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
    details.forEach((d, j) => {
      d.hidden = j !== i;
    });
  };
  nodes.forEach((b, i) => b.addEventListener('click', () => select(i)));

  if (reduced.matches || !('IntersectionObserver' in window)) return;
  // On phones the orbit is laid out as a plain chip list (see the 760px media
  // query), so there is nothing to animate.
  const phone = matchMedia('(max-width: 760px)');
  if (phone.matches) return;

  let raf = 0;
  let angle = 0;
  let last = 0;

  const frame = now => {
    const dt = last ? Math.min(now - last, 50) : 16;
    last = now;
    angle += dt * 0.00004;
    for (let i = 0; i < n; i++) {
      const a = angle + (i / n) * Math.PI * 2;
      nodes[i].style.left = (50 + Math.cos(a) * 37).toFixed(2) + '%';
      nodes[i].style.top = (50 + Math.sin(a) * 30).toFixed(2) + '%';
    }
    raf = requestAnimationFrame(frame);
  };

  const io = new IntersectionObserver(entries => {
    const visible = entries.some(e => e.isIntersecting);
    if (visible && !raf) {
      last = 0;
      raf = requestAnimationFrame(frame);
    } else if (!visible && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }, {threshold: 0.05});
  io.observe(stage);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  });
}

/* ---------------- campaign picker ---------------- */
function campaigns() {
  const tabs = $$('[data-pick]');
  const panels = $$('[data-panel]');
  if (!panels.length) return;

  const guides = $$('.pick-guide');
  const nows = $$('[data-pick-now]');
  const behavior = () => (reduced.matches ? 'auto' : 'smooth');
  let toast = null;
  let toastTimer = 0;

  // A tap swaps the content far below the cards, so confirm it where the eye is.
  const notify = (title, accent) => {
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'pick-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.style.setProperty('--accent', accent);
    toast.innerHTML = '<i aria-hidden="true"></i><span>Đã đổi nội dung bên dưới: <b></b></span>';
    $('b', toast).textContent = title;
    toast.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('on'), 2800);
  };

  const selectCampaign = (id, scroll, tapped = false) => {
    if (!panels.some(p => p.dataset.panel === id)) return false;
    const pick = tabs.find(b => b.dataset.pick === id);
    $$('.pick').forEach(b => b.setAttribute('aria-selected', String(b.dataset.pick === id)));
    panels.forEach(p => {
      p.hidden = p.dataset.panel !== id;
    });

    const title = pick ? $('strong', pick).textContent.trim() : '';
    const accent = pick ? getComputedStyle(pick).getPropertyValue('--accent').trim() : '';
    nows.forEach(n => {
      n.textContent = title;
    });
    if (accent) guides.forEach(g => g.style.setProperty('--accent', accent));

    const target = $(`#panel-${id}`);
    if (scroll && target) target.scrollIntoView({behavior: behavior(), block: 'start'});
    if (tapped && target) {
      target.classList.remove('is-switched');
      void target.offsetWidth;
      target.classList.add('is-switched');
      notify(title, accent || 'var(--accent)');
    }
    return true;
  };

  tabs.forEach(b => b.addEventListener('click', () => selectCampaign(b.dataset.pick, true, true)));

  // "Chọn thẻ khác" in the panel note: back up to the cards, not to the section top.
  $$('[data-pick-back]').forEach(a => a.addEventListener('click', e => {
    const guide = $('.pick-guide');
    if (!guide) return;
    e.preventDefault();
    guide.scrollIntoView({behavior: behavior(), block: 'start'});
  }));

  // Once, when the cards first come into view, nudge the first card that is not open.
  const idle = tabs.find(b => b.getAttribute('aria-selected') !== 'true');
  if (idle && !reduced.matches && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      io.disconnect();
      idle.classList.add('is-nudge');
      idle.addEventListener('animationend', () => idle.classList.remove('is-nudge'), {once: true});
    }, {threshold: 0.6});
    io.observe(idle);
  }
  return selectCampaign;
}

/* ---------------- format workbench ---------------- */
function workbench() {
  $$('.workbench').forEach(wb => {
    const buttons = $$('[data-format]', wb);
    const panes = $$('[data-format-pane]', wb);
    buttons.forEach(b => b.addEventListener('click', () => {
      buttons.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      panes.forEach(p => {
        p.hidden = p.dataset.formatPane !== b.dataset.format;
      });
    }));
  });
}

/* ---------------- keyword match ---------------- */
function matchTypes() {
  const seg = $$('[data-match]');
  if (!seg.length) return;
  const rings = $('#matchRings');
  const details = $$('[data-match-detail]');
  seg.forEach(b => b.addEventListener('click', () => {
    seg.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    if (rings) rings.dataset.m = b.dataset.match;
    details.forEach(d => {
      d.hidden = d.dataset.matchDetail !== b.dataset.match;
    });
  }));
}

/* ---------------- RSA composer ---------------- */
function rsa() {
  const fields = $$('[data-preview]');
  if (!fields.length) return;

  fields.forEach(field => {
    const limit = Number(field.dataset.limit) || 30;
    const wrap = field.closest('.fld');
    const meter = wrap ? $('.meter', wrap) : null;
    const bar = meter ? $('i', meter) : null;
    const count = wrap ? $('label b', wrap) : null;
    const out = $(`[data-preview-out="${field.dataset.preview}"]`);

    const sync = () => {
      const len = field.value.length;
      if (count) count.textContent = String(len);
      if (bar) bar.style.width = Math.min(100, (len / limit) * 100).toFixed(1) + '%';
      if (meter) meter.classList.toggle('over', len > limit);
      if (out) out.textContent = field.value.slice(0, limit) || '—';
    };
    field.addEventListener('input', sync);
    sync();
  });
}

/* ---------------- readiness checklist ---------------- */
function checklists() {
  $$('[data-checklist]').forEach(box => {
    const inputs = $$('input[type="checkbox"]', box);
    const ring = $('[data-ring]', box);
    const text = $('[data-ring-text]', box);
    if (!inputs.length || !ring) return;
    const total = 2 * Math.PI * 60;
    ring.setAttribute('stroke-dasharray', total.toFixed(1));

    const sync = () => {
      const done = inputs.filter(i => i.checked).length;
      const pct = done / inputs.length;
      ring.setAttribute('stroke-dashoffset', (total * (1 - pct)).toFixed(1));
      if (text) text.textContent = Math.round(pct * 100) + '%';
    };
    inputs.forEach(i => i.addEventListener('change', sync));
    sync();
  });
}

/* ---------------- sticky chapter index ---------------- */
function scrollspy() {
  const tocs = $$('.panel-toc');
  if (!tocs.length || !('IntersectionObserver' in window)) return;

  tocs.forEach(toc => {
    const links = $$('a', toc);
    const targets = links
      .map(a => document.getElementById(a.getAttribute('href').slice(1)))
      .filter(Boolean);
    if (!targets.length) return;

    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
        const on = links.find(a => a.classList.contains('on'));
        if (on && toc.scrollWidth > toc.clientWidth + 4) {   // phone strip: keep the tab being read in the middle
          const d = on.getBoundingClientRect().left - toc.getBoundingClientRect().left - (toc.clientWidth - on.offsetWidth) / 2;
          toc.scrollBy({left: d, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
        }
      }
    }, {rootMargin: '-45% 0px -50% 0px'});
    targets.forEach(t => io.observe(t));
  });
}

/* phone chapter index: a soft edge on the side where more tabs wait (data-fade read by the css) */
function tocEdges() {
  const phone = matchMedia('(max-width: 599px)');
  $$('.panel-toc').forEach(toc => {
    const sync = () => {
      const max = toc.scrollWidth - toc.clientWidth;
      if (!phone.matches || max < 4) { toc.removeAttribute('data-fade'); return; }
      const l = toc.scrollLeft > 4, r = toc.scrollLeft < max - 4;
      toc.dataset.fade = l && r ? 'both' : l ? 'start' : 'end';
    };
    toc.addEventListener('scroll', sync, {passive: true});
    if ('ResizeObserver' in window) new ResizeObserver(sync).observe(toc);
    phone.addEventListener('change', sync);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(sync);
    sync();
  });
}

/* phone: fold the chapters of every panel (only pages whose body has .ga-short); the first chapter of a panel stays open */
function foldChapters() {
  if (!document.body.classList.contains('ga-short')) return;
  const chaps = $$('.panel .chap');
  if (!chaps.length) return;
  const setFold = (chap, folded) => {
    const btn = $('.chap-fold', chap);
    if (!btn) return;
    chap.classList.toggle('is-fold', folded);
    btn.setAttribute('aria-expanded', String(!folded));
    $('span', btn).textContent = folded ? 'Xem cách làm' : 'Thu gọn';
  };
  chaps.forEach(chap => {
    const host = $('.chap-title', chap) || $('.chap-head', chap);
    if (!host) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chap-fold';
    btn.innerHTML = '<span></span>';
    host.appendChild(btn);
    setFold(chap, chap !== $('.chap', chap.closest('.panel')));
    btn.addEventListener('click', () => {
      const folded = !chap.classList.contains('is-fold');
      setFold(chap, folded);
      if (folded && chap.getBoundingClientRect().top < 0) chap.scrollIntoView({block: 'start'});
    });
  });
  const open = id => {
    const el = id && document.getElementById(id);
    const chap = el && el.closest('.chap');
    if (chap) setFold(chap, false);
  };
  $$('.panel-toc a').forEach(a => a.addEventListener('click', () => open(a.getAttribute('href').slice(1))));
  const fromHash = () => open(decodeURIComponent(location.hash.slice(1)));
  window.addEventListener('hashchange', fromHash);
  fromHash();
}

/* ---------------- old anchors ---------------- */
const SHEET_URL = {
  formats: '/dich-vu/quang-cao-da-kenh/google-ads/',
  goals: '/dich-vu/quang-cao-da-kenh/google-ads/chon-cach-chay/',
  budget: '/dich-vu/quang-cao-da-kenh/google-ads/chi-phi-hieu-qua/'
};

const CAMPAIGN_IDS = ['search', 'pmax', 'shopping', 'demand', 'video', 'app'];

// The Facebook, TikTok, Zalo and ChatGPT pages share this script (body.fb-lp / tt-lp / zl-lp / cg-lp).
// Their old one-page guides used sheet-*, fb-*, fs-*, fd-*, tk-*, zl-* ids; every
// one of them now lands on page 01, on the matching ad type when there is one.
const FB_IDS = ['feed', 'stories', 'carousel', 'messaging', 'leadform', 'catalog'];
const FB_OLD_FORMAT = {
  'feed-image': 'feed', 'feed-video': 'feed', reels: 'stories', 'story-image': 'stories',
  'story-video': 'stories', carousel: 'carousel', collection: 'carousel'
};

function resolveFbHash(hash) {
  const id = hash.replace(/^#/, '');
  if (!id) return null;
  if (FB_IDS.includes(id)) return {sheet: 'formats', campaign: id};
  const m = id.match(/^fd-(?:panel|tab)-(.+)$/);
  if (m) return {sheet: 'formats', campaign: FB_OLD_FORMAT[m[1]]};
  if (/^(sheet|fb|fs)-/.test(id) || id === 'contact' || id === 'guide') return {sheet: 'formats'};
  return null;
}

const TT_IDS = ['infeed', 'spark', 'lead', 'shop', 'search', 'brand'];

function resolveTtHash(hash) {
  const id = hash.replace(/^#/, '');
  if (!id) return null;
  if (TT_IDS.includes(id)) return {sheet: 'formats', campaign: id};
  if (/^(sheet|tk)-/.test(id) || id === 'contact' || id === 'guide') return {sheet: 'formats'};
  return null;
}

const ZL_IDS = ['oa', 'web', 'form', 'msg', 'commerce', 'media'];

function resolveZlHash(hash) {
  const id = hash.replace(/^#/, '');
  if (!id) return null;
  if (ZL_IDS.includes(id)) return {sheet: 'formats', campaign: id};
  if (/^(sheet|zl)-/.test(id) || id === 'contact' || id === 'guide') return {sheet: 'formats'};
  return null;
}

const CG_IDS = ['card', 'pair', 'product', 'carousel', 'conv', 'agent'];

function resolveCgHash(hash) {
  const id = hash.replace(/^#/, '');
  if (!id) return null;
  if (CG_IDS.includes(id)) return {sheet: 'formats', campaign: id};
  if (/^(sheet|cg)-/.test(id) || id === 'contact' || id === 'guide') return {sheet: 'formats'};
  return null;
}

function resolveHash(hash) {
  const id = hash.replace(/^#/, '');
  if (!id) return null;

  const sheets = {
    'sheet-formats': {sheet: 'formats'},
    'sheet-overview': {sheet: 'formats'},
    'sheet-goals': {sheet: 'goals'},
    'sheet-demographics': {sheet: 'goals'},
    'sheet-audiences': {sheet: 'goals'},
    'sheet-compare': {sheet: 'goals'},
    'sheet-budget': {sheet: 'budget'},
    'sheet-measure': {sheet: 'budget'},
    'sheet-delivery': {sheet: 'budget'}
  };
  if (sheets[id]) return sheets[id];

  if (id === 'ga-panel-display' || id === 'atlas-display-specs') {
    return {sheet: 'formats', campaign: 'demand'};
  }
  if (CAMPAIGN_IDS.includes(id)) return {sheet: 'formats', campaign: id};

  const patterns = [/^format-(.+)$/, /^guide-(.+?)-\d+$/, /^atlas-(.+?)-[a-z]+$/];
  for (const re of patterns) {
    const m = id.match(re);
    if (m) {
      const c = m[1] === 'display' ? 'demand' : m[1];
      if (CAMPAIGN_IDS.includes(c)) return {sheet: 'formats', campaign: c};
    }
  }
  return null;
}

const sheetUrls = base => ({formats: base, goals: base + 'chon-cach-chay/', budget: base + 'chi-phi-hieu-qua/'});

// One row per channel, picked by body class; google is the default row.
const CHANNELS = [
  // One-page services: no legacy hashes to move, so nothing redirects.
  {cls: 'op-lp', urls: {}, resolve: () => null},
  {cls: 'fb-lp', urls: sheetUrls('/dich-vu/quang-cao-da-kenh/facebook-ads/'), resolve: resolveFbHash},
  {cls: 'tt-lp', urls: sheetUrls('/dich-vu/quang-cao-da-kenh/tiktok-ads/'), resolve: resolveTtHash},
  {cls: 'zl-lp', urls: sheetUrls('/dich-vu/quang-cao-da-kenh/zalo-ads/'), resolve: resolveZlHash},
  {cls: 'cg-lp', urls: sheetUrls('/dich-vu/quang-cao-da-kenh/chatgpt-ads/'), resolve: resolveCgHash},
  {cls: 'ga-lp', urls: SHEET_URL, resolve: resolveHash}
];
const CHANNEL = CHANNELS.find(ch => document.body.classList.contains(ch.cls)) || CHANNELS[CHANNELS.length - 1];

function legacyHash(selectCampaign) {
  const page = document.body.dataset.gaPage
    || ($('#page-content') && $('#page-content').dataset.gaPage);

  const handle = () => {
    const target = CHANNEL.resolve(location.hash);
    if (!target) return;
    if (target.sheet !== page) {
      const url = CHANNEL.urls[target.sheet];
      if (url) location.replace(url + (target.campaign ? '#' + target.campaign : ''));
      return;
    }
    if (target.campaign && selectCampaign) selectCampaign(target.campaign, true);
  };

  handle();
  addEventListener('hashchange', handle);
}

/* ---------------- visual kit: motion gate ----------------
   Blocks marked [data-anim] only animate while on screen. The CSS keys every
   animation off .is-live, and the resting style is the last frame, so under
   reduced motion nothing is added and the finished picture stays. */
function live() {
  const blocks = $$('[data-anim]');
  if (!blocks.length || !('IntersectionObserver' in window)) return;
  let io = null;
  const start = () => {
    if (io) return;
    io = new IntersectionObserver(entries => {
      for (const e of entries) e.target.classList.toggle('is-live', e.isIntersecting);
    }, {threshold: 0.15});
    blocks.forEach(el => io.observe(el));
  };
  const stop = () => {
    if (io) io.disconnect();
    io = null;
    blocks.forEach(el => el.classList.remove('is-live'));
  };
  if (!reduced.matches) start();
  reduced.addEventListener('change', () => (reduced.matches ? stop() : start()));
}

/* ---------------- phone hero: a long intro folds to three lines ----------------
   The "Cập nhật theo tài liệu…" note lives inside the same <p class="lead">, so
   only the text is wrapped and clamped; the note always stays visible. Folding
   only happens when it hides two lines or more (a "Xem thêm" for one line is
   silly) and only below 600px; the markup is otherwise untouched. */
function heroLead() {
  const lead = $('.hero-copy .lead');
  if (!lead) return;
  const note = $('.op-upd', lead);
  const text = document.createElement('span');
  text.className = 'lead-t';
  text.id = 'lead-t';
  Array.from(lead.childNodes).forEach(n => { if (n !== note) text.append(n); });
  lead.prepend(text);
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'lead-more';
  btn.hidden = true;
  btn.setAttribute('aria-controls', 'lead-t');
  lead.insertBefore(btn, note);
  const phone = matchMedia('(max-width: 599px)');
  let open = false;
  const sync = () => {
    lead.classList.remove('is-folded');
    const lh = parseFloat(getComputedStyle(text).lineHeight) || 28;
    const long = phone.matches && Math.round(text.getBoundingClientRect().height / lh) >= 5;
    btn.hidden = !long;
    if (!long) return;
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Thu gọn' : 'Xem thêm';
    lead.classList.toggle('is-folded', !open);
  };
  btn.addEventListener('click', () => { open = !open; sync(); });
  let timer = 0;
  addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(sync, 120); });
  phone.addEventListener('change', sync);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(sync);
  sync();
}

/* ---------------- visual kit: tabs ----------------
   Every one-of-many control (tier, station, bid strategy, budget part…) is a
   role=tablist. Arrow keys move, Home/End jump. [data-toggle] lets the open tab
   close again; [data-hover] also opens on pointer hover. */
function tabsets() {
  $$('[data-tabs]').forEach(set => {
    const tabs = $$('[role="tab"]', set).filter(t => t.closest('[data-tabs]') === set);
    if (!tabs.length) return;
    const list = tabs[0].closest('[role="tablist"]');
    const toggle = set.hasAttribute('data-toggle');

    const select = (tab, {focus = false, keep = false} = {}) => {
      const close = toggle && !keep && tab.getAttribute('aria-selected') === 'true';
      tabs.forEach(t => {
        const on = t === tab && !close;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = t === tab ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      set.dataset.active = close ? '' : (tab.dataset.key || String(tabs.indexOf(tab)));
      if (focus) tab.focus();
    };

    tabs.forEach(t => {
      t.addEventListener('click', () => select(t));
      if (set.hasAttribute('data-hover')) {
        t.addEventListener('pointerenter', e => {
          if (e.pointerType === 'mouse') select(t, {keep: true});
        });
      }
    });
    list.addEventListener('keydown', e => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      const step = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key];
      let j;
      if (step) j = (i + step + tabs.length) % tabs.length;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = tabs.length - 1;
      else return;
      e.preventDefault();
      select(tabs[j], {focus: true, keep: true});
    });
  });
}

/* ---------------- visual kit: markers on mock-ups ---------------- */
function markers() {
  const all = () => $$('.v-marker[aria-expanded="true"]');
  document.addEventListener('click', e => {
    const m = e.target.closest('.v-marker');
    all().forEach(x => { if (x !== m) x.setAttribute('aria-expanded', 'false'); });
    if (m) m.setAttribute('aria-expanded', String(m.getAttribute('aria-expanded') !== 'true'));
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') all().forEach(x => x.setAttribute('aria-expanded', 'false'));
  });
}

/* ---------------- visual kit: character counters ---------------- */
function counters() {
  $$('[data-counter]').forEach(box => {
    const field = $('input, textarea', box);
    const count = $('.v-count b', box);
    const bar = $('.v-meter i', box);
    if (!field) return;
    const limit = Number(field.dataset.limit) || 1;
    const update = () => {
      const n = Array.from(field.value).length;
      if (count) count.textContent = n;
      if (bar) bar.style.setProperty('--v', Math.min(n / limit, 1).toFixed(3));
      box.toggleAttribute('data-over', n > limit);
    };
    field.addEventListener('input', update);
    update();
  });
}

/* ---------------- measurement demo ----------------
   Tapping a button on the landing phone shows its screen (tabsets does that),
   sends a dot down the wires and adds one to that event's row in the report. */
function measure() {
  $$('[data-meas]').forEach(box => {
    const tabs = $$('[role="tab"]', box);
    const rows = $$('td[data-key]', box);
    const mark = key => rows.forEach(td => td.parentElement.classList.toggle('is-on', td.dataset.key === key));
    const current = () => tabs.find(t => t.getAttribute('aria-selected') === 'true');
    mark(current() && current().dataset.key);
    tabs.forEach(t => t.addEventListener('click', () => {
      const td = rows.find(r => r.dataset.key === t.dataset.key);
      mark(t.dataset.key);
      if (!td) return;
      td.innerHTML = `<span class="meas-n">${Number(td.textContent) + 1}</span>`;
      box.classList.remove('is-send');
      void box.offsetWidth;
      box.classList.add('is-send');
    }));
    // arrow keys move the selection without a click: follow it, no count
    box.addEventListener('keyup', () => { const t = current(); if (t) mark(t.dataset.key); });
    box.addEventListener('animationend', e => { if (e.animationName === 'meas-send' || e.animationName === 'meas-send-y') box.classList.remove('is-send'); });
  });
}

/* ---------------- boot ---------------- */
/* ---------------- budget calculator (page 03) ----------------
   Plain multiplication. Empty until the visitor types: the page never
   proposes a budget or a cost per lead. */
function calculator() {
  $$('[data-calc]').forEach(box => {
    const get = k => Number(($(`[data-c="${k}"]`, box) || {}).value) || 0;
    const out = k => $(`[data-o="${k}"]`, box);
    const fmt = n => Math.round(n).toLocaleString('vi-VN');
    const sync = () => {
      const daily = get('daily');
      const days = get('days');
      const cpl = get('cpl');
      const spend = daily * days;
      out('spend').textContent = spend ? fmt(spend) + '₫' : '—';
      out('leads').textContent = spend && cpl ? '≈ ' + fmt(spend / cpl) : '—';
    };
    $$('input', box).forEach(i => i.addEventListener('input', sync));
    sync();
  });
}

live();
calculator();
tabsets();
measure();
markers();
counters();
reveals();
heroStack();
heroLead();
orbit();
const selectCampaign = campaigns();
workbench();
matchTypes();
rsa();
checklists();
scrollspy();
tocEdges();
foldChapters();
legacyHash(selectCampaign);
