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

/* Examples describe intended use, with the same selection for keyboard and pointer. */
const win = document.querySelector('[data-os]');
if (win) {
  const peek = document.getElementById('os-peek');
  const items = [...win.querySelectorAll('.os-app')];
  const hoverable = matchMedia('(hover:hover)');
  const picker = document.createElement('select');
  picker.className = 'os-picker';
  picker.setAttribute('aria-label', 'Chọn ứng dụng');
  picker.setAttribute('aria-controls', peek.id);
  picker.add(new Option('Chọn ứng dụng', ''));
  for (const list of win.querySelectorAll('.os-apps')) {
    const group = document.createElement('optgroup');
    group.label = list.getAttribute('aria-label');
    for (const item of list.children) {
      group.append(new Option(item.dataset.name + ' · ' + item.dataset.hint, item.dataset.name));
    }
    picker.add(group);
  }
  win.querySelector('.os-desk').before(picker);
  peek.innerHTML = `
    <div class="pk-bar">
      <b></b><em>Ví dụ</em>
      <button class="pk-x" type="button" aria-label="Đóng ví dụ">×</button>
    </div>
    <div class="pk-body">
      <p class="pk-hint"></p>
      <p class="pk-example"></p>
      <p class="pk-custom">Chúng tôi sẽ làm theo nhu cầu của khách.</p>
    </div>`;
  peek.querySelector('.pk-x').addEventListener('click', () => close(true));
  const buttons = [];
  let current = null;

  const open = button => {
    if (current === button && !peek.hidden) return;
    current = button;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    picker.value = button.dataset.name;
    peek.querySelector('.pk-bar b').textContent = button.dataset.name;
    peek.querySelector('.pk-hint').textContent = button.dataset.hint;
    peek.querySelector('.pk-example').textContent = button.dataset.example;
    peek.hidden = false;
    win.classList.add('has-peek');

  };
  const close = focus => {
    const was = current;
    current = null;
    peek.hidden = true;
    win.classList.remove('has-peek');
    buttons.forEach(item => item.setAttribute('aria-pressed', 'false'));
    picker.value = '';
    if (focus && was) (picker.offsetWidth ? picker : was).focus();
  };

  items.forEach(li => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'os-app';
    button.innerHTML = li.innerHTML;
    Object.assign(button.dataset, li.dataset);
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-controls', peek.id);
    button.setAttribute('aria-label', button.dataset.name + ' · ' + button.dataset.hint);
    li.className = '';
    li.replaceChildren(button);
    buttons.push(button);
    button.addEventListener('click', () => open(button));
    button.addEventListener('mouseenter', () => { if (hoverable.matches && current) open(button); });
  });
  picker.addEventListener('change', () => {
    const match = buttons.find(item => item.dataset.name === picker.value);
    if (match) open(match);
    else close(false);
  });
  win.addEventListener('keydown', event => { if (event.key === 'Escape' && !peek.hidden) close(true); });
  open(buttons.find(item => item.dataset.name === 'MateCRM') || buttons[0]);
}
