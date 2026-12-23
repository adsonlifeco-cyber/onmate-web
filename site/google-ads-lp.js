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

/* ---------------- campaign picker ---------------- */
function campaigns() {
  const tabs = $$('[data-pick]');
  const panels = $$('[data-panel]');
  if (!panels.length) return;

  const picker = $('.picker');
  const disclosure = picker?.classList.contains('web-items');
  const state = disclosure ? 'aria-expanded' : 'aria-selected';
  const behavior = () => reduced.matches ? 'auto' : 'smooth';
  const selectCampaign = (id, scroll) => {
    const target = panels.find(panel => panel.dataset.panel === id);
    if (!target) return false;

    for (const button of tabs) {
      if (button.classList.contains('pick')) button.setAttribute(state, String(button.dataset.pick === id));
    }
    for (const panel of panels) panel.hidden = panel !== target;
    if (scroll) {
      target.tabIndex = -1;
      target.focus({preventScroll: true});
      target.scrollIntoView({behavior: behavior(), block: 'start'});
    }
    return true;
  };

  tabs.forEach(button => button.addEventListener('click', () => {
    if (!selectCampaign(button.dataset.pick, true)) return;
    const active = $('.panel[data-panel]:not([hidden]) .panel-toc [aria-selected=true]');
    if (active) history.replaceState(history.state, '', active.hash);
  }));
  $$('[data-pick-back]').forEach(link => link.addEventListener('click', event => {
    if (!picker) return;
    event.preventDefault();
    const selected = $('.pick[' + state + '=true]', picker);
    selected?.focus({preventScroll: true});
    if (disclosure) {
      selected?.setAttribute(state, 'false');
      for (const panel of panels) panel.hidden = true;
      history.replaceState(history.state, '', '#campaigns');
    }
    const destination = disclosure && selected ? selected : picker;
    destination.scrollIntoView({behavior: behavior(), block: disclosure ? 'center' : 'start'});
  }));
  return selectCampaign;
}

/* ---------------- format workbench ---------------- */
/* The example selector uses the same pane identifiers as the original format buttons. */
function sampleControls(wb, buttons, panes) {
  const list = $('.wb-list', wb);
  if (!list || buttons.length < 2 || buttons.length !== panes.length) return false;
  const formats = buttons.map(button => button.dataset.format);
  if (panes.some(pane => !formats.includes(pane.dataset.formatPane))) return false;

  const select = document.createElement('select');
  select.setAttribute('aria-label', 'Chọn mẫu minh họa');
  const controls = document.createElement('div');
  controls.className = 'format-controls';
  const choice = document.createElement('div');
  choice.className = 'format-choice';
  for (const button of buttons) {
    const label = button.textContent.trim();
    const value = button.dataset.format;
    const option = new Option(label, value);
    option.selected = button.getAttribute('aria-pressed') === 'true';
    select.add(option);
    const pane = panes.find(item => item.dataset.formatPane === value);
    const heading = $('.wb-body h4', pane);
    if (heading?.textContent.trim() === label) heading.classList.add('format-duplicate');
  }
  // Keep the selected title readable even when it needs two lines on a phone.
  const caption = document.createElement('span');
  caption.setAttribute('aria-hidden', 'true');
  const counter = document.createElement('output');
  counter.setAttribute('aria-live', 'polite');
  const change = () => {
    for (const pane of panes) pane.hidden = pane.dataset.formatPane !== select.value;
    caption.textContent = select.selectedOptions[0].text;
    counter.textContent = (select.selectedIndex + 1) + ' / ' + buttons.length;
  };
  const step = direction => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', direction < 0 ? 'Mẫu trước' : 'Mẫu tiếp theo');
    button.addEventListener('click', () => {
      select.selectedIndex = (select.selectedIndex + direction + buttons.length) % buttons.length;
      change();
    });
    return button;
  };
  choice.append(caption, select);
  controls.append(choice, step(-1), counter, step(1));
  select.addEventListener('change', change);
  list.replaceWith(controls);
  wb.classList.add('format-view');
  change();
  return true;
}

function workbench() {
  $$('.workbench').forEach(wb => {
    const buttons = $$('[data-format]', wb);
    const panes = $$('[data-format-pane]', wb);
    if (wb.closest('.panel[data-panel]') && sampleControls(wb, buttons, panes)) return;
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

/* ---------------- sticky chapter index ---------------- */
function scrollspy() {
  const tocs = $$('.panel-toc').filter(nav => !nav.closest('[data-panel]'));
  if (!tocs.length || !('IntersectionObserver' in window)) return;

  tocs.forEach(toc => {
    const links = $$('a', toc);
    const targets = links
      .map(a => document.getElementById(a.getAttribute('href').slice(1)))
      .filter(Boolean);
    if (!targets.length) return;

    // When two chapters share the reading area, either one can leave first on resize.
    const visible = new Set();
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      const chapter = targets.find(target => visible.has(target));
      if (!chapter) return;
      const on = links.find(a => a.getAttribute('href') === '#' + chapter.id);
      links.forEach(a => a.classList.toggle('on', a === on));
      if (on && toc.scrollWidth > toc.clientWidth + 4) {
        const d = on.getBoundingClientRect().left - toc.getBoundingClientRect().left - (toc.clientWidth - on.offsetWidth) / 2;
        toc.scrollBy({left: d, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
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

/* Each panel keeps its original links so an address still opens the exact example. */
function guideChapters() {
  $$('.panel[data-panel] > .panel-toc').forEach(nav => {
    const panel = nav.parentElement;
    const links = $$('a[href^="#"]', nav);
    const sections = links.map(link => document.getElementById(link.hash.slice(1)));
    if (!links.length || sections.some(section => section?.parentElement !== panel)) return;

    const activate = index => {
      links.forEach((link, i) => {
        const visible = i === index;
        link.setAttribute('aria-selected', String(visible));
        link.tabIndex = visible ? 0 : -1;
        sections[i].hidden = !visible;
      });
      const tab = links[index];
      if (nav.scrollWidth > nav.clientWidth) {
        nav.scrollLeft = tab.offsetLeft - (nav.clientWidth - tab.offsetWidth) / 2;
      }
    };
    nav.setAttribute('role', 'tablist');
    links.forEach((link, index) => {
      const section = sections[index];
      link.id = 'topic-' + section.id;
      link.setAttribute('role', 'tab');
      link.setAttribute('aria-controls', section.id);
      section.setAttribute('role', 'tabpanel');
      section.setAttribute('aria-labelledby', link.id);
      section.tabIndex = 0;
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        activate(index);
        if (location.hash !== link.hash) history.replaceState(history.state, '', link.hash);
      });
    });
    nav.addEventListener('keydown', event => {
      const current = links.indexOf(event.target);
      if (current < 0) return;
      const last = links.length - 1;
      const positions = {
        ArrowRight: current === last ? 0 : current + 1,
        ArrowLeft: current === 0 ? last : current - 1,
        Home: 0, End: last
      };
      const position = positions[event.key];
      if (position === undefined) return;
      event.preventDefault();
      links[position].focus({preventScroll: true});
      links[position].click();
    });
    const linkedSection = () => {
      const target = document.getElementById(location.hash.slice(1));
      return sections.findIndex(section => section.contains(target));
    };
    activate(Math.max(0, linkedSection()));
    panel.classList.add('guide-ready');
    window.addEventListener('hashchange', () => {
      const index = linkedSection();
      if (index >= 0) activate(index);
    });
  });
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

function followGuideAnchor(selectCampaign) {
  const target = document.getElementById(location.hash.slice(1));
  const panel = target?.closest('[data-panel]');
  if (!panel || (target !== panel && !target.closest('.chap'))) return;
  if (panel.hidden && selectCampaign) selectCampaign(panel.dataset.panel, false);
  if (target.matches('details.guide-notes')) target.open = true;
  const destination = target.matches('.chap') ? panel : target;
  const reveal = () => destination.scrollIntoView({block: 'start', behavior: 'instant'});
  reveal();
  // A browser's initial fragment scroll can run after module scripts.
  if (document.readyState !== 'complete' && destination === panel) {
    window.addEventListener('load', () => {
      if (location.hash !== '#' + target.id) return;
      panel.tabIndex = -1;
      panel.focus({preventScroll: true});
      reveal();
    }, {once: true});
  }
}

function legacyHash(selectCampaign) {
  const page = document.body.dataset.gaPage
    || ($('#page-content') && $('#page-content').dataset.gaPage);

  const handle = () => {
    const target = CHANNEL.resolve(location.hash);
    if (!target) {
      followGuideAnchor(selectCampaign);
      return;
    }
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

// Choose a single engraving for each concept. Keep technical diagrams and dimensions intact.
const subjects = [
  [/bản đồ|định hướng/i, 'compass'],
  [/từ khóa|tìm kiếm|truy vấn|search|seo/i, 'lens'],
  [/câu hỏi|trả lời|tin nhắn|hội thoại|chat|bình luận/i, 'dialogue'],
  [/người viết|tác giả|nhân viên|khách hàng|nhân sự|người phụ trách/i, 'head-small'],
  [/hình ảnh|ảnh |video|khung hình|hiển thị|giao diện/i, 'iris'],
  [/chính sách|hàng loạt|hướng dẫn|quy định|tài liệu|báo cáo/i, 'book'],
  [/bài viết|tiêu đề|nội dung|mô tả|kịch bản|văn bản/i, 'quill'],
  [/sản phẩm|đơn hàng|gian hàng|kho hàng|vận chuyển/i, 'parcel'],
  [/trang|website|danh mục|cấu trúc|biểu mẫu|thẻ /i, 'layers'],
  [/chi phí|thời gian|ngày|giờ|lịch|ngân sách|tốc độ/i, 'hourglass'],
  [/chiến dịch|kế hoạch|phạm vi|chiến lược|mục tiêu/i, 'compass'],
  [/email|thư |thông báo|liên hệ/i, 'envelope'],
  [/dữ liệu|kết nối|tích hợp|liên kết|crm|nguồn/i, 'connect-small'],
  [/tự động|phân tích|mô hình|\bAI\b|thuật toán/i, 'synapse']
];
const groupArt = {
  'quang-cao-da-kenh':'prism', 'thuong-mai-dien-tu':'parcel', 'website-landing-page':'layers',
  'social-media':'voices', 'ai-tu-dong-hoa':'synapse', 'du-lieu-phan-tich':'connect-small',
  seo:'tree', 'tu-van-chien-luoc':'compass', 'crm-quan-ly-khach-hang':'dialogue'
};

function guideIllustrations() {
  const theme = groupArt[location.pathname.split('/')[2]] || 'compass';
  const artFor = (label, used) => {
    const match = subjects.find(([pattern, art]) => !used.has(art) && pattern.test(label));
    return match?.[1] || [theme, 'compass', 'layers', 'book', 'lens', 'quill', 'hourglass', 'prism'].find(art => !used.has(art));
  };
  const illustrate = (element, art) => element.style.setProperty('--guide-art', 'url("/studio/ink/' + art + '.webp")');
  const panelArt = element => {
    const image = element.closest('.panel')?.querySelector('.guide-ink');
    return new Set([image?.src.split('/').pop().replace('.webp', '')]);
  };
  $$('.chap .v-core').forEach(core => {
    illustrate(core, artFor(core.querySelector('b')?.textContent || '', panelArt(core)));
    const note = $('small', core);
    if (note?.textContent.trim() === 'ONMATE cùng doanh nghiệp') note.hidden = true;
  });
  $$('.files-row .sp-tiles').forEach(tiles => {
    const used = panelArt(tiles);
    $$('.sp-tile', tiles).forEach(tile => {
      const picture = $('.sp-pic:has(> .sp-ico:only-child)', tile);
      if (!picture) return;
      const art = artFor($('h4', tile)?.textContent || tile.textContent, used);
      if (!art) return;
      used.add(art);
      illustrate(picture, art);
      picture.classList.add('sp-engraving');
    });
  });
}

// Show the actual title and description together as they are edited.
function searchPreviews() {
  if (!location.pathname.startsWith('/dich-vu/seo/')) return;
  $$('.files .bp-text').forEach(fields => {
    const title = $('input[data-limit]', fields);
    const description = $('textarea[data-limit]', fields);
    if (!title || fields.parentElement.querySelector('.bp-frames')) return;
    const preview = document.createElement('div');
    preview.className = 'search-preview';
    preview.innerHTML = '<small>Ví dụ trên trang tìm kiếm</small><div><span>nhathom.example</span><strong></strong><p></p></div>';
    const headline = $('strong', preview);
    const summary = $('p', preview);
    function render() {
      headline.textContent = title.value.trim() || 'Tiêu đề của bạn';
      summary.textContent = description?.value.trim() || '';
      summary.hidden = !summary.textContent;
    }
    fields.after(preview);
    fields.addEventListener('input', render);
    render();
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
    const feedback = document.createElement('small');
    feedback.className = 'char-feedback';
    feedback.setAttribute('role', 'status');
    box.append(feedback);
    const update = () => {
      const n = Array.from(field.value).length;
      if (count) count.textContent = n;
      if (bar) bar.style.setProperty('--v', Math.min(n / limit, 1).toFixed(3));
      box.toggleAttribute('data-over', n > limit);
      feedback.textContent = n > limit ? 'Vượt ' + (n - limit) + ' ký tự so với mốc trên.' : '';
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
guideIllustrations();
searchPreviews();
counters();
reveals();
const selectCampaign = campaigns();
workbench();
matchTypes();
rsa();
scrollspy();
tocEdges();
guideChapters();
legacyHash(selectCampaign);
