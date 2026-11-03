// Dự án: filter the brand wall by kind of work, and keep the legacy ?case=<id> links working.
// The moving band, count-up and tilt live in pages.js (data-band / data-count / data-tilt). Without this file the wall simply shows every brand.
// The CRM and AI/system client lists are one group, so both ids land on the same filter.
const alias = { 'ai-systems': 'crm' };
const grid = document.getElementById('pj-grid');

if (grid) {
  const tiles = [...grid.querySelectorAll('.pj-brand')];
  const buttons = [...document.querySelectorAll('.pj-chip')];
  const links = [...document.querySelectorAll('.pj-chips [data-filter]')];
  const status = document.getElementById('pj-status');
  const allLabel = status.textContent;
  const names = Object.fromEntries(buttons.map(button => [button.dataset.filter, button.childNodes[1].textContent]));

  const apply = key => {
    if (!(key in names)) key = 'all';
    let shown = 0;
    tiles.forEach(tile => {
      const match = key === 'all' || tile.dataset.groups.split(' ').includes(key);
      tile.hidden = !match;
      if (match) shown += 1;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === key)));
    links.forEach(link => link.toggleAttribute('data-on', link.dataset.filter === key));
    status.textContent = key === 'all' ? allLabel : `${shown} thương hiệu · ${names[key]}`;
  };

  buttons.forEach(button => button.addEventListener('click', () => apply(button.dataset.filter)));
  links.forEach(link => link.addEventListener('click', () => apply(link.dataset.filter)));

  const wanted = new URLSearchParams(location.search).get('case');
  if (wanted) {
    apply(alias[wanted] || wanted);
    if (!location.hash) requestAnimationFrame(() => document.getElementById('thuong-hieu').scrollIntoView({ block: 'start' }));
  }
}
