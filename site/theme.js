/* Colour theme switcher. Default is the original dark look; ice, aurora and ocean load /themes/<theme>/*.css on demand. */
(function () {
  'use strict';
  var KEY = 'onmate-theme';
  var root = document.documentElement;
  var THEMES = [
    { id: 'dark', name: 'Đêm', note: 'Nền đen, mặc định', ring: ['#46c8f2', '#6f86ff'], rib: ['#a8f0ff', '#e9fbff'], meta: '#050819' },
    { id: 'ice', name: 'Băng', note: 'Sáng, xanh băng nhạt', ring: ['#9cc3e4', '#dcebf8'], rib: ['#ffffff', '#cfe3f4'], meta: '#e6eff8' },
    { id: 'aurora', name: 'Cực quang', note: 'Chàm sâu, ngọc và tím', ring: ['#0a9bff', '#9a1cff'], rib: ['#00f0c8', '#0a8cff'], meta: '#0a0726' },
    { id: 'ocean', name: 'Đại dương', note: 'Xanh biển đậm, ánh cyan', ring: ['#2f93ff', '#7cecf8'], rib: ['#8ff3fb', '#3aa8f5'], meta: '#04264a' }
  ];
  var byId = {};
  THEMES.forEach(function (t) { byId[t.id] = t; });
  var seq = 0;

  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(id) { try { if (id === 'dark') localStorage.removeItem(KEY); else localStorage.setItem(KEY, id); } catch (e) { /* private mode */ } }
  function current() { var t = root.getAttribute('data-theme'); return byId[t] ? t : 'dark'; }

  /* ---------- stylesheets ---------- */
  function themeHref(id, href) {
    return href.replace(/^\/([^?]+)(\?.*)?$/, '/themes/' + id + '/$1$2');
  }
  // every local stylesheet link of the page, in the head or (for the guide pages) in the body
  function pageSheets() {
    var out = [];
    document.querySelectorAll('link[rel=stylesheet]').forEach(function (l) {
      var h = l.getAttribute('href');
      if (h && h.charAt(0) === '/' && h.indexOf('/themes/') !== 0 && h.indexOf('/theme-ui') !== 0 && !l.hasAttribute('data-th')) out.push(l);
    });
    return out;
  }
  function dropExcept(id) {
    document.querySelectorAll('link[data-th]').forEach(function (l) { if (l.getAttribute('data-th') !== id) l.remove(); });
  }
  function load(id, done) {
    var sheets = pageSheets();
    var left = sheets.length + 1, finished = false;
    function one() { if (--left < 1 && !finished) { finished = true; done(); } }
    function make(href, after) {
      var existing = [].find.call(document.querySelectorAll('link[data-th="' + id + '"]'), function (l) { return l.getAttribute('href') === href; });
      if (existing) {
        if (existing.sheet) one();
        else { existing.addEventListener('load', one, { once: true }); existing.addEventListener('error', one, { once: true }); }
        return;
      }
      var k = document.createElement('link');
      k.rel = 'stylesheet'; k.href = href; k.setAttribute('data-th', id);
      k.onload = k.onerror = one;
      if (after) after.parentNode.insertBefore(k, after.nextSibling); else document.head.appendChild(k);
    }
    // the themed copy goes straight after the original, so rules keep the cascade order of the default theme
    sheets.forEach(function (l) { make(themeHref(id, l.getAttribute('href')), l); });
    make('/themes/' + id + '/_fix.css');
    setTimeout(function () { if (!finished) { finished = true; done(); } }, 2500);
  }

  /* ---------- apply ---------- */
  var fadeTimer, request = 0;
  function setMeta(id) {
    var m = document.querySelector('meta[name=theme-color]');
    if (m) m.setAttribute('content', byId[id].meta);
  }
  function apply(id, persist) {
    if (!byId[id]) id = 'dark';
    var from = current(), ticket = ++request;
    function finish() {
      if (ticket !== request) return; // A newer choice always wins, including returning to Đêm.
      if (id === 'dark') { root.removeAttribute('data-theme'); dropExcept('none'); }
      else { root.setAttribute('data-theme', id); dropExcept(id); }
      setMeta(id);
      if (persist) save(id);
      sync();
      if (from !== id) {
        window.dispatchEvent(new CustomEvent('onmate-theme', { detail: { theme: id, from: from } }));
      }
    }
    if (from === id) { dropExcept(id); if (persist) save(id); sync(); return; }
    var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!calm) {
      root.classList.add('th-fade');
      clearTimeout(fadeTimer);
      fadeTimer = setTimeout(function () { root.classList.remove('th-fade'); }, 520);
    }
    if (id === 'dark') finish(); else load(id, finish);
  }

  /* ---------- switcher UI ---------- */
  function mark(t) {
    // a disc split in two: left = theme base colour, right = theme accent (deliberately not the ONMATE logo shape)
    var n = ++seq, r = 'thr' + n, b = 'thb' + n;
    return '<svg class="th-mark" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><defs>' +
      '<linearGradient id="' + r + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + t.ring[0] + '"/><stop offset="1" stop-color="' + t.ring[1] + '"/></linearGradient>' +
      '<linearGradient id="' + b + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + t.rib[0] + '"/><stop offset="1" stop-color="' + t.rib[1] + '"/></linearGradient></defs>' +
      '<circle cx="50" cy="50" r="38" fill="url(#' + r + ')"/>' +
      '<path d="M50 12A38 38 0 0 1 50 88Z" fill="url(#' + b + ')"/>' +
      '<circle cx="50" cy="50" r="38" fill="none" stroke="#8aa4c466" stroke-width="3"/></svg>';
  }

  var wrap, btn, menu, items;

  function build() {
    var header = document.querySelector('.pow-header');
    if (!header || header.querySelector('.th-switch')) return;
    wrap = document.createElement('div');
    wrap.className = 'th-switch';
    wrap.innerHTML =
      '<button type="button" class="th-btn" aria-haspopup="true" aria-expanded="false" aria-controls="th-menu"></button>' +
      '<div class="th-menu" id="th-menu" role="radiogroup" aria-label="Giao diện màu" hidden>' +
      THEMES.map(function (t) {
        return '<button type="button" class="th-opt" role="radio" aria-checked="false" data-theme-id="' + t.id + '" tabindex="-1">' +
          '<span class="th-sw th-sw-' + t.id + '">' + mark(t) + '</span>' +
          '<span class="th-tx"><b>' + t.name + '</b><small>' + t.note + '</small></span>' +
          '<svg class="th-tick" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></button>';
      }).join('') + '</div>';
    var contact = header.querySelector('.contact');
    if (contact) header.insertBefore(wrap, contact); else header.appendChild(wrap);
    btn = wrap.querySelector('.th-btn');
    menu = wrap.querySelector('.th-menu');
    items = [].slice.call(menu.querySelectorAll('.th-opt'));
    sync();

    btn.addEventListener('click', function () { setOpen(menu.hidden); });
    menu.addEventListener('click', function (e) {
      var o = e.target.closest('.th-opt');
      if (!o) return;
      apply(o.getAttribute('data-theme-id'), true);
      setOpen(false);
      btn.focus();
    });
    wrap.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { e.stopPropagation(); setOpen(false); btn.focus(); return; }
      if (menu.hidden) {
        if (e.key === 'ArrowDown' && e.target === btn) { e.preventDefault(); setOpen(true); }
        return;
      }
      var i = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); items[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); items[items.length - 1].focus(); }
    });
    document.addEventListener('pointerdown', function (e) { if (!menu.hidden && !wrap.contains(e.target)) setOpen(false); });
    wrap.addEventListener('focusout', function () {
      setTimeout(function () { if (!menu.hidden && !wrap.contains(document.activeElement)) setOpen(false); }, 0);
    });
  }

  function setOpen(open) {
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    wrap.classList.toggle('is-open', open);
    if (open) {
      var on = menu.querySelector('[aria-checked=true]') || items[0];
      on.focus();
    }
  }

  function sync() {
    if (!wrap) return;
    var id = current(), t = byId[id];
    btn.innerHTML = mark(t);
    btn.setAttribute('aria-label', 'Chọn giao diện màu, đang dùng: ' + t.name);
    btn.setAttribute('title', 'Giao diện: ' + t.name);
    items.forEach(function (o) {
      var on = o.getAttribute('data-theme-id') === id;
      o.setAttribute('aria-checked', String(on));
      o.tabIndex = on ? 0 : -1;
    });
  }

  /* ---------- start ---------- */
  var want = stored();
  if (want !== 'ice' && want !== 'aurora' && want !== 'ocean') want = 'dark';
  setMeta(current());
  if (current() !== want && want !== 'dark') apply(want, false); // boot snippet missing: load now

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();

  window.addEventListener('storage', function (e) {
    if (e.key === KEY) apply(byId[e.newValue] ? e.newValue : 'dark', false);
  });
  window.addEventListener('pageshow', function () {
    // A page restored from back/forward cache may predate a choice on another page.
    var saved = stored(), id = byId[saved] ? saved : 'dark';
    if (current() !== id) apply(id, false);
  });

  window.onmateTheme = { get: current, set: function (id) { apply(id, true); }, list: THEMES.map(function (t) { return t.id; }) };
})();
