const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase().trim();

export function mountDirectory(library, room, options) {
  const search = library.querySelector('.library-search');
  const query = search.querySelector('input');
  const clear = search.querySelector('button');
  const results = search.querySelector('.library-matches');
  const status = results.querySelector('[role=status]');
  const items = Array.from(results.querySelectorAll('li'), row => ({
    row,
    text:normalize(row.textContent + ' ' + row.dataset.focus)
  }));

  function update() {
    const term = normalize(query.value);
    clear.hidden = !query.value;
    results.hidden = !term;
    if (!term) return;
    const words = term.split(/\s+/);
    let count = 0;
    for (const {row, text} of items) {
      row.hidden = !words.every(word => text.includes(word));
      if (!row.hidden) count++;
    }
    results.scrollTop = 0;
    status.textContent = count ? count + ' dịch vụ phù hợp' : 'Chưa tìm thấy dịch vụ. Thử từ khóa khác.';
  }

  search.hidden = false;
  query.addEventListener('input', update, options);
  query.addEventListener('focus', update, options);
  query.addEventListener('click', update, options);
  clear.addEventListener('click', () => {
    query.value = '';
    update();
    query.focus();
  }, options);
  search.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'Escape' && !results.hidden) {
      event.preventDefault();
      query.focus();
      results.hidden = true;
    }
    if (event.target === query && !results.hidden && ['Enter','ArrowDown'].includes(event.key)) {
      event.preventDefault();
      results.querySelector('li:not([hidden]) a')?.focus();
    }
  }, options);
  search.addEventListener('focusout', event => {
    if (!search.contains(event.relatedTarget)) results.hidden = true;
  }, options);

  // Existing bookmarks can target a group or a particular film.
  const player = room.querySelector('.film-player');
  player.id = 'svc-player';
  player.tabIndex = -1;
  function revealTarget() {
    const key = location.hash.slice(1);
    if (key.startsWith('nhom-')) {
      const group = key.slice(5);
      const item = items.find(({row}) => row.querySelector('a').pathname.split('/')[2] === group);
      if (item) {
        query.value = item.row.querySelector('small').textContent;
        query.focus();
        update();
      }
    } else if (Array.from(room.querySelectorAll('[data-film]')).some(a => a.dataset.film.split('/')[0] === key.split('/')[0])) {
      player.scrollIntoView({behavior:'instant',block:'start'});
    }
  }
  window.addEventListener('hashchange', revealTarget, options);
  revealTarget();
}
