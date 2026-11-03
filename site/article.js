// Article pages: reading-progress bar (top of the page), "you are here" state in the table of contents, and the "Đã đọc" mark /blog/ shows on the card.
const bar = document.querySelector('.read-progress i');
const prose = document.querySelector('.prose');
if (bar && prose) {
  const slug = location.pathname.split('/').filter(Boolean)[1];
  let marked = false;
  // The article counts as read once the reader is 60% down the text; kept on this device only.
  const markRead = () => {
    marked = true;
    try {
      const read = JSON.parse(localStorage.getItem('onmate-read')) || [];
      if (slug && !read.includes(slug)) localStorage.setItem('onmate-read', JSON.stringify([...read, slug]));
    } catch { /* storage blocked: the card simply never shows the mark */ }
  };
  let ticking = false;
  const update = () => {
    ticking = false;
    const box = prose.getBoundingClientRect();
    const start = box.top + scrollY - innerHeight * 0.25;
    const span = Math.max(1, box.height - innerHeight * 0.5);
    const ratio = Math.min(1, Math.max(0, (scrollY - start) / span));
    bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    if (!marked && ratio >= 0.6) markRead();
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();
}

const links = [...document.querySelectorAll('.toc nav a[href^="#muc-"]')];
// Keep the compact reading outline in step with the authored Journal layout.
const outline = document.querySelector('body.journal-page .toc details');
if (outline) {
  const compactOutline = matchMedia('(max-width:760px)');
  const syncOutline = () => { outline.open = !compactOutline.matches; };
  syncOutline();
  compactOutline.addEventListener('change', syncOutline);
}
const sections = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
if (links.length && 'IntersectionObserver' in window) {
  const setCurrent = id => links.forEach(link => {
    if (link.getAttribute('href') === '#' + id) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
  });
  const seen = new Map();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => seen.set(entry.target.id, entry.isIntersecting));
    const current = sections.find(section => seen.get(section.id));
    if (current) setCurrent(current.id);
  }, { rootMargin: '-18% 0px -62% 0px' });
  sections.forEach(section => observer.observe(section));
}
