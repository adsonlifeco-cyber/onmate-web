// Behaviour of the "Dịch vụ" demos: C (tabs) and D (expanding strips). Everything else is plain CSS.
const hoverOk = () => matchMedia('(hover:hover) and (min-width:1000px)').matches;

// C · tabs: arrows / Home / End move between groups, one panel visible at a time.
document.querySelectorAll('[data-dv-tabs]').forEach(box => {
  const tabs = [...box.querySelectorAll('[role="tab"]')];
  const panels = [...box.querySelectorAll('[role="tabpanel"]')];
  const pick = (index, focus = false) => {
    tabs.forEach((tab, k) => { tab.setAttribute('aria-selected', String(k === index)); tab.tabIndex = k === index ? 0 : -1; });
    panels.forEach((panel, k) => { panel.hidden = k !== index; panel.classList.toggle('is-on', k === index); });
    if (focus) tabs[index].focus();
    tabs[index].scrollIntoView?.({ block: 'nearest', inline: 'center' });
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => pick(index));
    tab.addEventListener('keydown', event => {
      const last = tabs.length - 1;
      const next = { ArrowDown: index === last ? 0 : index + 1, ArrowRight: index === last ? 0 : index + 1, ArrowUp: index === 0 ? last : index - 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      pick(next, true);
    });
  });
});

// D · strips: one open at a time; a click, the keyboard focus or a short hover on a closed strip opens it.
document.querySelectorAll('[data-dv-acc]').forEach(box => {
  const items = [...box.querySelectorAll('.dv-d-p')];
  const open = item => items.forEach(other => {
    const on = other === item;
    other.classList.toggle('is-on', on);
    other.querySelector('.dv-d-hit').setAttribute('aria-expanded', String(on));
  });
  items.forEach(item => {
    const hit = item.querySelector('.dv-d-hit');
    let timer = 0;
    hit.addEventListener('click', () => open(item));
    hit.addEventListener('focus', () => open(item));
    item.addEventListener('mouseenter', () => { if (hoverOk()) timer = setTimeout(() => open(item), 120); });
    item.addEventListener('mouseleave', () => clearTimeout(timer));
  });
});
