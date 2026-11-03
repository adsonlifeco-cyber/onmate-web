// Small behaviours for the five corporate page openings. Every hero already reads fine without this file;
// each block below only runs when its markup is on the page and respects prefers-reduced-motion.

/* Giới thiệu: the sticky index lights the link of the section that is on screen (the links work without this). */
const aboutNav = document.querySelector('.ab-nav');
if (aboutNav && 'IntersectionObserver' in window) {
  const links = [...aboutNav.querySelectorAll('a[href^="#"]')];
  const targets = links.map(link => document.getElementById(link.getAttribute('href').slice(1)));
  const visible = new Set();
  const mark = () => {
    // The section nearest the top of the viewport wins; targets are in page order.
    const current = targets.find(target => target && visible.has(target));
    links.forEach((link, i) => {
      if (targets[i] === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) visible.add(entry.target); else visible.delete(entry.target); });
    mark();
  }, { rootMargin: '-160px 0px -55% 0px' });
  targets.forEach(target => target && spy.observe(target));
}

/* Phần mềm: the OS window. Tiles become buttons; the chosen app opens a generic "minh hoạ" panel (never a real product screen). */
const win = document.querySelector('[data-os]');
if (win) {
  const peek = document.getElementById('os-peek');
  const items = [...win.querySelectorAll('.os-app')];
  const hoverable = matchMedia('(hover:hover)');
  const bars = [46, 72, 38, 88, 60, 80].map(h => `<s style="--h:${h}%"></s>`).join('');
  const buttons = [];
  let current = null;

  const open = (button, focus = false) => {
    if (current === button && !peek.hidden) return;
    current = button;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    peek.dataset.accent = button.closest('[data-accent]').dataset.accent;
    peek.innerHTML = `<div class="pk-bar"><b></b><em>Minh hoạ</em><button class="pk-x" type="button" aria-label="Đóng minh hoạ">×</button></div><div class="pk-body"><p class="pk-group"></p><p class="pk-hint"></p><div class="pk-skel" aria-hidden="true"><i></i><i></i><div class="pk-cols"><s></s><s></s><s></s></div><div class="pk-bars">${bars}</div><div class="pk-lines"><s></s><s></s><s></s></div></div><p class="pk-note">Minh hoạ chung, không phải giao diện thật.</p></div>`;
    peek.querySelector('.pk-bar b').textContent = button.dataset.name;
    peek.querySelector('.pk-group').textContent = button.dataset.group;
    peek.querySelector('.pk-hint').textContent = button.dataset.hint;
    peek.querySelector('.pk-hint').hidden = !button.dataset.hint;
    peek.querySelector('.pk-x').addEventListener('click', () => close(true));
    peek.hidden = false;
    win.classList.add('has-peek');
    if (focus) button.focus();
  };
  const close = focus => {
    const was = current;
    current = null;
    peek.hidden = true;
    win.classList.remove('has-peek');
    buttons.forEach(item => item.setAttribute('aria-pressed', 'false'));
    if (focus && was) was.focus();
  };

  items.forEach(li => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'os-app';
    button.innerHTML = li.innerHTML;
    Object.assign(button.dataset, li.dataset);
    button.setAttribute('aria-pressed', 'false');
    li.className = '';
    li.replaceChildren(button);
    buttons.push(button);
    button.addEventListener('click', () => open(button));
    button.addEventListener('mouseenter', () => { if (hoverable.matches && current) open(button); });
  });
  win.addEventListener('keydown', event => { if (event.key === 'Escape' && !peek.hidden) close(true); });
  open(buttons.find(item => item.dataset.name === 'MateCRM') || buttons[0]);
}
