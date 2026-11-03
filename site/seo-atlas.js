// SEO landing pages: the "snippet lab". Typing a title or description updates the search-result
// preview and the character count. The browser itself cuts the title by width and the
// description by lines (CSS), which is how Google shortens them; the counts are only a guide.
(function () {
  var LIMIT = {title: [25, 60], desc: [70, 155]};
  var HINT = {
    title: {ok: 'Độ dài ổn', long: 'Dài, phần cuối có thể bị cắt', short: 'Hơi ngắn, có thể thêm ý'},
    desc: {ok: 'Độ dài ổn', long: 'Dài, phần cuối có thể bị cắt', short: 'Hơi ngắn, có thể thêm ý'}
  };
  function len(s) { return Array.from(s).length; }

  document.querySelectorAll('[data-sa-lab]').forEach(function (lab) {
    var fields = lab.querySelectorAll('[data-lab]');
    var site = (lab.querySelector('[data-lab-out="slug"]') || {}).textContent || '';
    var origin = site.split(' › ')[0] || '';

    function show(k, v) {
      lab.querySelectorAll('[data-lab-out="' + k + '"]').forEach(function (o) {
        if (k === 'slug') o.textContent = origin + (v ? ' › ' + v.replace(/^\/+/, '') : '');
        else o.textContent = v || (k === 'title' ? '(chưa có tiêu đề)' : '(chưa có mô tả, Google sẽ tự lấy một đoạn trong trang)');
      });
      var box = lab.querySelector('[data-lab-count="' + k + '"]');
      if (!box || !LIMIT[k]) return;
      var n = len(v), lo = LIMIT[k][0], hi = LIMIT[k][1];
      var state = n > hi ? 'long' : n < lo ? 'short' : 'ok';
      box.textContent = n + ' ký tự · ' + HINT[k][state];
      var wrap = box.closest('.sa-lab-f');
      if (wrap) wrap.setAttribute('data-state', state);
    }

    function sync() { fields.forEach(function (el) { show(el.getAttribute('data-lab'), el.value.trim()); }); }

    fields.forEach(function (el) { el.addEventListener('input', sync); });
    lab.querySelectorAll('[data-lab-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        fields.forEach(function (el) {
          var k = el.getAttribute('data-lab');
          if (k === 'title') el.value = b.getAttribute('data-title');
          if (k === 'desc') el.value = b.getAttribute('data-desc');
        });
        sync();
      });
    });
    sync();
  });
})();

// Thumbnails: a screen drawn at its natural width, scaled to the width of its frame.
(function () {
  var thumbs = document.querySelectorAll('.sa-th');
  if (!thumbs.length) return;
  function fit(th) {
    var inn = th.firstElementChild;
    if (!inn) return;
    var w = inn.offsetWidth, cw = th.clientWidth;
    if (!w || !cw) return;
    var s = cw / w;
    th.style.setProperty('--s', s);
    th.style.height = Math.ceil(inn.offsetHeight * s) + 'px';
  }
  function all() { thumbs.forEach(fit); }
  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(function (list) { list.forEach(function (e) { fit(e.target); }); });
    thumbs.forEach(function (th) { ro.observe(th); });
  } else {
    window.addEventListener('resize', all);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(all);
  window.addEventListener('load', all);
  all();
})();
