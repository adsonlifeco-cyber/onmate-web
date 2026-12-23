// "Phòng chiếu" on /dich-vu/: a group list on the left, one player on the right. Every video is a JSON script (/film/<group>/<slug>.json)
// played on the page with simulated screens (dist/film-scenes.js + the kits in dist/film-kits, loaded on demand): no audio, Vietnamese captions, nothing downloaded until a video is picked.
// Solo mode (data-film-solo="group/slug", used by the home page): one fixed video, no list; it loads when the section nears the screen and plays on its own once half of it is visible.
import {SCENES, FULL, Timeline, W, H, h} from './film-scenes.js?v=5';
import {loadKits} from './film-kit-loader.js';

const room = document.querySelector('[data-film-root]');
if (room) boot(room);

function boot(room) {
  room.classList.add('is-js');
  const solo = room.dataset.filmSolo || '';
  const $ = (s, r = room) => r.querySelector(s);
  const $$ = (s, r = room) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const player = $('.film-player'), stage = $('.film-stage'), cap = $('.fs-cap'), view = $('.fs-view'), fv = $('.fv'), full = $('.fs-full');
  const cursor = h('i', 'fv-cursor', null, {'aria-hidden': 'true'});
  cursor.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 2l15 10-6.5 1.4L9 20z"/></svg><b></b>';
  const chaptersEl = $('.film-chapters'), timeEl = $('.fk-time'), playBtn = $('.fk-play'), speedBtn = $('.fk-speed'), fsBtn = $('.fk-full');
  const fmt = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  let film = null, scenes = [], starts = [], total = 0, t = 0, cur = -1, playing = false, last = 0, raf = 0, speed = 1, ended = false, k = 1;
  let curRow = null, wasPlaying = false, inView = true, wantPlay = false, token = 0;
  const cache = new Map();

  /* ---------- layout: the screen area is a fixed 700x625 canvas scaled to fit ---------- */
  const fit = () => {
    const w = view.clientWidth, hh = view.clientHeight;
    if (!w || !hh) return;
    k = Math.min(w / W, hh / H);
    fv.style.transform = `translate(${Math.round((w - W * k) / 2)}px,${Math.round((hh - H * k) / 2)}px) scale(${k})`;
  };
  new ResizeObserver(fit).observe(view);

  /* ---------- building a film ---------- */
  const clear = () => {
    fv.replaceChildren(cursor); full.replaceChildren(); cap.replaceChildren(); chaptersEl.replaceChildren();
    scenes = []; starts = []; total = 0; cur = -1; t = 0; ended = false;
  };
  const build = (script, ctx) => {
    clear();
    let acc = 0;
    script.scenes.forEach((sc, i) => {
      const tl = new Timeline(), type = FULL.has(sc.type) ? full : fv;
      let node;
      try { node = SCENES[sc.type](sc, tl, ctx); } catch (e) { console.error('film scene', i, sc.type, e); node = h('div', 'mk-fill'); }
      const box = h('div', 'fscene' + (FULL.has(sc.type) ? ' full' : ''), node, {'data-i': i, 'data-type': sc.type});
      type.append(box);
      // Register cues once so pausing, replaying and seeking use the same clock as the screen.
      const cues = sc.cues?.map((cue, index) => {
        const row = h('li', '', [h('time', '', cue.time), cue.text]);
        tl.on(row, cue.at, 'current');
        const next = sc.cues[index + 1];
        if (next) tl.on(row, next.at, 'past');
        return row;
      });
      scenes.push({sc, tl, box, cues, path: null});
      starts.push(acc); acc += sc.d;
    });
    total = acc;
    scenes.forEach((s, i) => {
      const b = h('button', 'fc-seg', [h('i')], {type: 'button', 'data-i': i, 'data-tip': s.sc.ch || (i ? 'Kết' : 'Mở đầu'), 'aria-label': `Cảnh ${i + 1}: ${s.sc.ch || ''} (${fmt(starts[i])})`});
      b.style.flexGrow = s.sc.d;
      chaptersEl.append(b);
    });
  };

  /* ---------- rendering a moment ---------- */
  const offs = (n, root) => { let x = 0, y = 0; while (n && n !== root) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; } return [x, y]; };
  const layoutPath = s => {
    s.path = s.tl.cur.slice().sort((a, b) => a.t - b.t).map(c => {
      const [x, y] = offs(c.n, fv);
      return {t: c.t, click: c.click, x: x + c.n.offsetWidth * c.px, y: y + c.n.offsetHeight * c.py + c.dy};
    });
  };
  const ease = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  const cursorAt = (path, tt) => {
    if (!path.length) return null;
    const travel = .75;
    for (let i = path.length - 1; i >= 0; i--) {
      const p = path[i], from = i ? path[i - 1] : {x: W * .92, y: H * .98}, dep = Math.max(i ? path[i - 1].t + .1 : 0, p.t - travel);
      if (tt < dep) continue;
      const q = ease(Math.min(1, (tt - dep) / Math.max(.05, p.t - dep)));
      return {x: from.x + (p.x - from.x) * q, y: from.y + (p.y - from.y) * q, press: p.click && tt >= p.t - .08 && tt < p.t + .3};
    }
    return null;
  };
  const sceneAt = tt => { let i = starts.length - 1; while (i > 0 && tt < starts[i]) i--; return i; };

  const caption = i => {
    const s = scenes[i], sc = s.sc;
    cap.replaceChildren();
    if (FULL.has(sc.type)) return;
    cap.append(
      h('div', 'fc-heading', sc.ch),
      s.cues ? h('ol', 'fc-cues', s.cues) : h('p', 'fc-text', sc.cap)
    );
    if (sc.note) cap.append(h('small', 'fc-note', sc.note));
  };

  const enter = i => {
    if (cur >= 0 && scenes[cur]) scenes[cur].box.classList.remove('is-active');
    cur = i;
    const s = scenes[i];
    s.box.classList.add('is-active');
    stage.classList.toggle('is-full', FULL.has(s.sc.type));
    stage.dataset.scene = s.sc.type;
    if (s.sc.ac) stage.style.setProperty('--sc', s.sc.ac); else stage.style.removeProperty('--sc');
    if (!s.path) layoutPath(s);
    caption(i);
    $$('.fc-seg', chaptersEl).forEach((b, j) => b.classList.toggle('is-cur', j === i));
    $$('.ftr-line').forEach((c, j) => c.classList.toggle('on', j === i));
    stage.dispatchEvent(new CustomEvent('filmscene', {detail: {i, type: s.sc.type}}));
  };

  const render = () => {
    if (!scenes.length) return;
    const i = sceneAt(t);
    if (i !== cur) enter(i);
    const s = scenes[i], local = t - starts[i];
    s.tl.update(local);
    if (s.sc.type === 'overview' && !reduced.matches) {
      s.box.style.setProperty('--story-time', (local / s.sc.d).toFixed(4));
    }
    const c = cursorAt(s.path || [], local);
    if (c) { cursor.style.transform = `translate(${c.x.toFixed(1)}px,${c.y.toFixed(1)}px)`; cursor.classList.add('on'); cursor.classList.toggle('press', c.press); } else cursor.classList.remove('on', 'press');
    const segs = chaptersEl.children;
    for (let j = 0; j < segs.length; j++) {
      const p = j < i ? 1 : j > i ? 0 : Math.min(1, local / scenes[j].sc.d);
      if (segs[j]._p !== p) { segs[j]._p = p; segs[j].firstChild.style.transform = `scaleX(${p})`; }
    }
    const txt = `${fmt(t)} / ${fmt(total)}`;
    if (timeEl.textContent !== txt) timeEl.textContent = txt;
    if (curRow) curRow.style.setProperty('--p', (t / total).toFixed(4));
  };

  /* ---------- transport ---------- */
  const setPlaying = v => {
    playing = v;
    player.classList.toggle('is-playing', v);
    playBtn.setAttribute('aria-label', v ? 'Tạm dừng' : (ended ? 'Phát lại' : 'Phát'));
    playBtn.dataset.state = v ? 'pause' : (ended ? 'replay' : 'play');
  };
  const tick = now => {
    if (!playing) return;
    t += Math.min(.1, (now - last) / 1000) * speed;
    last = now;
    if (t >= total) { t = total - .001; ended = true; render(); setPlaying(false); return; }
    render();
    raf = requestAnimationFrame(tick);
  };
  const play = () => {
    if (!scenes.length) return;
    if (ended || t >= total - .01) { t = 0; ended = false; }
    wantPlay = true;
    setPlaying(true);
    last = performance.now();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  };
  const pause = () => { wantPlay = false; cancelAnimationFrame(raf); setPlaying(false); };
  const seek = tt => {
    if (!scenes.length) return;
    t = Math.min(total - .001, Math.max(0, tt));
    ended = false;
    render();
    if (!playing) setPlaying(false);
  };
  const seekScene = i => {
    i = Math.min(scenes.length - 1, Math.max(0, i));
    // Only the animated homepage mocks need to settle. Narration starts at the first caption.
    const settle = solo && reduced.matches && !playing;
    seek(settle ? starts[i] + scenes[i].sc.d - .01 : starts[i]);
  };
  const toggle = () => { if (playing) pause(); else play(); };

  playBtn.addEventListener('click', toggle);
  $('.fk-prev').addEventListener('click', () => seekScene((cur > 0 && t - starts[cur] > 1.5 && !reduced.matches) ? cur : cur - 1));
  $('.fk-next').addEventListener('click', () => seekScene(cur + 1));
  speedBtn.addEventListener('click', () => { speed = speed === 1 ? 1.5 : speed === 1.5 ? 2 : 1; speedBtn.textContent = speed + '×'; });
  chaptersEl.addEventListener('click', e => { const b = e.target.closest('.fc-seg'); if (b) seekScene(+b.dataset.i); });
  stage.addEventListener('click', e => { if (e.target.closest('a')) return; if (film) toggle(); });
  const isFs = () => document.fullscreenElement === player || document.webkitFullscreenElement === player;
  fsBtn.addEventListener('click', () => {
    if (isFs()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else (player.requestFullscreen || player.webkitRequestFullscreen).call(player);
  });
  if (!(player.requestFullscreen || player.webkitRequestFullscreen)) fsBtn.hidden = true;
  document.addEventListener('fullscreenchange', () => { player.classList.toggle('is-fs', isFs()); fit(); });
  document.addEventListener('keydown', e => {
    if (!film || e.ctrlKey || e.metaKey || e.altKey) return;
    const tg = e.target;
    if (tg.closest && tg.closest('input,textarea,select,[contenteditable]')) return;
    const inside = player.contains(tg) || (!solo && tg === document.body); // on the home page Space on the body keeps scrolling
    if (!inside) return;
    if (e.key === ' ' && !(tg.closest && tg.closest('button,a,summary'))) { e.preventDefault(); toggle(); }
    else if (e.key === 'ArrowRight' && !(tg.closest && tg.closest('.fc-seg'))) { e.preventDefault(); reduced.matches && !playing ? seekScene(cur + 1) : seek(t + 5); }
    else if (e.key === 'ArrowLeft' && !(tg.closest && tg.closest('.fc-seg'))) { e.preventDefault(); reduced.matches && !playing ? seekScene(cur - 1) : seek(t - 5); }
    else if (e.key.toLowerCase() === 'f' && !(tg.closest && tg.closest('button,a'))) fsBtn.click();
  });
  new IntersectionObserver(es => {
    inView = es[0].isIntersecting;
    if (!solo) document.body.classList.toggle('service-film-in-view', inView);
    if (!inView && playing) { wasPlaying = true; pause(); } else if (inView && wasPlaying) { wasPlaying = false; play(); }
  }, {threshold: .25}).observe(stage);

  /* ---------- solo: one fixed video (home page) ---------- */
  function bootSolo() {
    const msg = $('.fs-soon-msg');
    let ready = false, started = false, loading = false, vis = false;
    const st = (s, m) => { player.dataset.state = s; if (m !== undefined && msg) msg.textContent = m; };
    const start = () => { if (!ready || started || reduced.matches || !vis) return; started = true; seek(0); play(); };
    const load = async () => {
      if (loading || ready) return;
      loading = true;
      st('loading');
      try {
        const r = await fetch(`/film/${solo}.json?v=2`);
        if (!r.ok) throw new Error(r.status);
        const script = await r.json();
        await loadKits(script);
        build(script, {title: script.title, links: {detail: '#chon-huong', contact: '/lien-he/#bieu-mau'}});
        film = script;
        stage.style.setProperty('--sc-ac', script.ac || '');
        ready = true;
        st('ready');
        fit();
        ended = false;
        if (reduced.matches) seek(starts[0] + scenes[0].sc.d - .01);
        else { seek(0); start(); }
      } catch (e) {
        loading = false;
        st('soon', 'Chưa tải được video. Hãy tải lại trang để thử lại.');
      }
    };
    const near = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { near.disconnect(); load(); } }, {rootMargin: '700px 0px'});
    near.observe(room);
    new IntersectionObserver(es => { vis = es[0].isIntersecting; start(); }, {threshold: .5}).observe(stage);
    expose(load);
  }
  function expose(select) {
    room.__film = {
      get t() { return t; }, get total() { return total; }, get playing() { return playing; }, get scenes() { return scenes.map(s => s.sc); }, get cur() { return cur; },
      seek, seekScene, play, pause, select, starts: () => starts.slice(),
      // read-only facts about one scene for scripts/check-film-visual.cjs: when its last event fires and whether the cursor targets are laid out
      inspect: i => {
        const s = scenes[i];
        if (!s) return null;
        const T = s.tl, ev = [...T.cls.map(x => x.t), ...T.typing.map(x => x.t + x.dur), ...T.swaps.flatMap(x => x.list.map(e => e.t)), ...T.cur.map(x => x.t)];
        return {d: s.sc.d, last: Math.max(0, ...ev), nodes: s.box.querySelectorAll('*').length, cursor: T.cur.map(c => ({t: c.t, ok: c.n.isConnected && (c.n.offsetWidth > 0 && c.n.offsetHeight > 0 || !c.n.textContent && !!c.n.parentElement && c.n.parentElement.offsetWidth > 0)}))};
      }
    };
  }
  if (solo) { bootSolo(); return; }

  /* ---------- information under the player ---------- */
  const info = {title: $('.fi-title'), sum: $('.fi-sum'), meta: $('.fi-meta'), detail: $('.fi-detail'), contact: $('.fi-contact'), tr: $('.ftr-list'), trWrap: $('.film-transcript')};
  const setInfo = (it, script) => {
    info.title.textContent = it.dataset.title;
    info.sum.textContent = it.dataset.focus || '';
    info.detail.href = it.getAttribute('href');
    info.detail.textContent = 'Xem nhóm dịch vụ →';
    info.contact.href = it.dataset.contact || '/lien-he/#bieu-mau';
    info.tr.replaceChildren();
    info.trWrap.hidden = !script;
    info.meta.textContent = script ? 'Tình huống và số liệu minh họa' : '';
    if (!script) return;
    script.scenes.forEach((scene, i) => {
      const text = scene.captions.map(c => c.text).join(' ');
      const label = h('b', '', scene.ch);
      const entry = h('button', 'ftr-line', [
        h('time', '', fmt(starts[i])), h('span', '', [label, text])
      ], {type:'button', 'data-i':i});
      info.tr.append(h('li', '', entry));
    });
  };
  info.tr.addEventListener('click', e => { const b = e.target.closest('.ftr-line'); if (b) { seekScene(+b.dataset.i); } });
  $('.fi-copy').addEventListener('click', async ev => {
    const b = ev.currentTarget, old = b.dataset.label || b.textContent;
    b.dataset.label = old;
    const url = new URL(location.href);
    url.hash = curRow.dataset.film;
    try { await navigator.clipboard.writeText(url.href); b.textContent = 'Đã sao chép liên kết'; } catch { b.textContent = 'Chọn và sao chép địa chỉ trên thanh trình duyệt'; }
    setTimeout(() => { b.textContent = old; }, 2200);
  });

  /* ---------- folding the list into a rail (desktop) so the picture can use the width ---------- */
  const navBtn = $('.fn-toggle');
  navBtn.addEventListener('click', () => {
    const off = room.classList.toggle('is-collapsed');
    navBtn.setAttribute('aria-expanded', String(!off));
    navBtn.setAttribute('aria-label', off ? 'Mở danh mục video' : 'Thu gọn danh mục');
    navBtn.title = off ? 'Mở danh mục video' : 'Thu gọn danh mục để xem video rộng hơn';
  });

  /* ---------- picking a video ---------- */
  const items = $$('.fn-item');
  const picker = h('select', 'film-choice', null, {'aria-label':'Chọn video dịch vụ'});
  for (const item of items) {
    const label = $('.fn-t', item).textContent;
    picker.add(new Option(label + ' · ' + fmt(Number(item.dataset.d)), item.dataset.film));
  }
  $('.film-nav').append(picker);
  picker.addEventListener('change', () => select(picker.value, {push:true}));

  // Old links to individual videos resolve to the overview for that service.
  const byKey = key => items.find(a => a.dataset.film === key.split('/')[0] + '/tong-quan');
  const state = (s, msg) => { player.dataset.state = s; if (msg !== undefined) $('.fs-soon-msg').textContent = msg; };

  const select = async (key, o = {}) => {
    const it = byKey(key) || byKey(items[0].dataset.film);
    key = it.dataset.film;
    const my = ++token;
    pause();
    wasPlaying = false;
    curRow = it;
    picker.value = key;
    items.forEach(a => {
      a.classList.toggle('is-on', a === it);
      if (a === it) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
      a.style.removeProperty('--p');
    });
    $('.fs-soon-t').textContent = it.dataset.title;
    $('.fs-soon-s').textContent = it.dataset.focus || '';
    if (o.push) history.replaceState(null, '', '#' + key);
    state('loading');
    let script = cache.get(key);
    try {
      if (!script) {
        const r = await fetch(`/film/${key}.json?v=5`);
        if (!r.ok) throw new Error(r.status);
        script = await r.json();
        cache.set(key, script);
      }
    } catch (e) {
      if (my === token) { clear(); film = null; state('soon', 'Chưa tải được video. Hãy thử lại sau hoặc xem trang chi tiết.'); setInfo(it, null); }
      return;
    }
    if (my !== token) return;
    const ctx = {title: script.title, links: {detail: it.getAttribute('href'), contact: it.dataset.contact || '/lien-he/#bieu-mau'}};
    build(script, ctx);
    film = script;
    stage.style.setProperty('--sc-ac', script.ac || '');
    setInfo(it, script);
    state('ready');
    fit();
    ended = false;
    seek(0);
    if (!reduced.matches && o.play !== false) {
      if (inView) play();
      else wasPlaying = true;
    }
  };

  items.forEach(a => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    select(a.dataset.film, {push: true});
    if (matchMedia('(max-width:900px)').matches) player.scrollIntoView({behavior: reduced.matches ? 'auto' : 'smooth', block: 'start'});
  }));
  const fromHash = () => byKey(location.hash.slice(1))?.dataset.film;
  addEventListener('hashchange', () => { const k2 = fromHash(); if (k2 && (!byKey(k2).classList.contains('is-on'))) select(k2); });
  const first = fromHash();
  select(first || items[0].dataset.film, {play: true});

  expose(select);
}
