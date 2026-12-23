// Preserve bookmarks to renamed project categories.
const grid = document.getElementById('pj-grid');
if (grid) {
  const tiles = Array.from(grid.querySelectorAll('.pj-brand'));
  const buttons = Array.from(document.querySelectorAll('.pj-chip'));
  const status = document.getElementById('pj-status');
  const more = document.getElementById('pj-more');
  const compact = matchMedia('(max-width: 960px)');
  const groups = new Map(buttons.map(button => {
    const key = button.dataset.filter;
    const matching = tiles.filter(tile => key === 'all' || tile.dataset.groups.split(' ').includes(key));
    return [key, matching];
  }));
  const requested = new URLSearchParams(location.search).get('case');
  const aliases = new Map([['ai-systems', 'crm'], ['ecommerce', 'marketing']]);
  const initial = aliases.get(requested) ?? requested;
  let active = groups.has(initial) ? initial : 'all';
  let expanded = false;

  function render() {
    const results = groups.get(active);
    const limit = compact.matches ? 8 : 12;
    const shown = expanded ? results : results.slice(0, limit);
    for (const tile of tiles) tile.hidden = !shown.includes(tile);
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === active));
    status.textContent = shown.length === results.length
      ? results.length + ' thương hiệu'
      : 'Đang hiện ' + shown.length + ' trên ' + results.length + ' thương hiệu';
    more.hidden = results.length <= limit;
    more.textContent = expanded ? 'Thu gọn' : 'Xem thêm ' + (results.length - shown.length) + ' thương hiệu';
    more.setAttribute('aria-expanded', String(expanded));
  }

  for (const control of buttons) {
    const key = control.dataset.filter;
    const count = control.querySelector('small');
    if (count) count.textContent = groups.get(key).length;
    control.addEventListener('click', () => {
      active = key;
      expanded = false;
      render();
    });
  }
  more.addEventListener('click', () => {
    expanded = !expanded;
    render();
    if (!expanded) {
      const current = buttons.find(button => button.dataset.filter === active);
      current.focus({preventScroll:true});
      document.getElementById('thuong-hieu').scrollIntoView({block:'start'});
    }
  });
  compact.addEventListener('change', render);
  render();
  if (requested && !location.hash) {
    requestAnimationFrame(() => document.getElementById('thuong-hieu').scrollIntoView({block:'start'}));
  }
}
