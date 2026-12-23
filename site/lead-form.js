// Lead form behaviour (markup: scripts/lead-form.mjs, styles: lead-form.css).
// Validates name + phone, lets the accent follow the chosen service, and ends in a "ready to send" step.
// LEAD_ENDPOINT is the Google Apps Script web app (lead-sheet/apps-script.gs) that appends one row to the "Khách hàng" sheet.
// The page says "đã nhận" only when that script answers {"ok":true}. Set it to null and the form goes back to the
// "ready to send" step (copy / Messenger / Zalo) without posting anything.
const LEAD_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxE5BfF29via-lAOBQeNpGc-gBID0lYnMf370abS1sPNiEUJkYi36zzuXpGDpB2OW5X/exec';
// Sent along with the answers: the full page address (page, url) and the visitor's IP. The receiving sheet cannot see the IP
// itself, so it is looked up here, once, at submit time (never on page load). Set to null to stop looking it up.
const IP_LOOKUP = 'https://api.ipify.org?format=json';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const phoneOk = value => /^(0|\+?84)\d{8,10}$/.test(value.replace(/[\s.\-()]/g, ''));
const MESSAGES = {
  name: 'Vui lòng nhập họ và tên.',
  phone: 'Vui lòng nhập số điện thoại.',
  phoneBad: 'Số điện thoại chưa đúng. Ví dụ: 0901 234 567.'
};

function pageService() {
  const param = new URLSearchParams(location.search).get('service');
  if (param) return param;
  const m = location.pathname.match(/^\/dich-vu\/([^/]+)\//);
  return m ? m[1] : '';
}

// A browser driven by automation (the test suites: Playwright / WebDriver set navigator.webdriver) never posts, so they do not fill
// the sheet with junk rows; it shows the "ready to send" step instead. A person on any address, localhost included, posts for real.
// Add ?leadlive to the address to post even from an automated browser.
const AUTOMATED = navigator.webdriver === true && !new URLSearchParams(location.search).has('leadlive');
const ENDPOINT = AUTOMATED ? null : LEAD_ENDPOINT;

// The visitor's IP, or '' when the lookup is off, slow (2.5 s) or blocked — a missing IP never stops a lead from being sent.
async function visitorIp() {
  if (!IP_LOOKUP) return '';
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 2500);
  try {
    const res = await fetch(IP_LOOKUP, { signal: ctl.signal, cache: 'no-store' });
    const data = await res.json();
    return typeof data.ip === 'string' ? data.ip : '';
  } catch {
    return '';
  } finally {
    clearTimeout(timer);
  }
}

const plain = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');

// The "Dịch vụ quan tâm" drop-down (full form). The options are the same radios the form always had: this only adds the
// open/close/keyboard behaviour (select-only combobox) and keeps the button showing the chosen option. Returns { paint }.
function dropdown(root, radios) {
  const btn = $('.lf-sel', root);
  const list = $('.lf-sel-list', root);
  const opts = $$('.lf-opt', list);
  const host = root.closest('.lf-wrap'); // lifted above the neighbours (channel row, next chapter) while the list is open
  let active = -1;
  let typed = '';
  let typedTimer = 0;
  const isOpen = () => root.classList.contains('is-open');
  const current = () => Math.max(0, radios.findIndex(r => r.checked));
  const text = i => $('b', opts[i]).textContent;

  const paint = () => {
    const i = current();
    $('[data-lf-sel-val]', root).textContent = text(i);
    $('[data-lf-sel-ico]', root).innerHTML = $('.ico', opts[i]).outerHTML;
    opts.forEach((o, n) => o.setAttribute('aria-selected', String(n === i)));
  };
  const setActive = i => {
    active = i;
    opts.forEach((o, n) => o.classList.toggle('is-active', n === i));
    if (i < 0) { btn.removeAttribute('aria-activedescendant'); return; }
    btn.setAttribute('aria-activedescendant', opts[i].id);
    const o = opts[i];
    if (o.offsetTop < list.scrollTop) list.scrollTop = o.offsetTop - 8;
    else if (o.offsetTop + o.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = o.offsetTop + o.offsetHeight - list.clientHeight + 8;
  };
  const open = () => {
    if (isOpen()) return;
    // Keep both directions within the visible page below the fixed navigation.
    list.style.maxHeight = '';
    const box = btn.getBoundingClientRect();
    const headerBottom = Math.max(0, document.querySelector('.pow-header')?.getBoundingClientRect().bottom || 0);
    const below = innerHeight - box.bottom - 12;
    const above = box.top - headerBottom - 12;
    const need = list.offsetHeight + 6;
    const up = below < need && above > below;
    const room = up ? above : below;
    if (room < need) list.style.maxHeight = Math.max(room - 6, 48) + 'px';
    root.classList.toggle('is-up', up);
    root.classList.add('is-open');
    if (host) host.classList.add('has-menu');
    btn.setAttribute('aria-expanded', 'true');
    setActive(current());
  };
  const close = refocus => {
    if (!isOpen()) return;
    root.classList.remove('is-open');
    if (host) host.classList.remove('has-menu');
    btn.setAttribute('aria-expanded', 'false');
    setActive(-1);
    if (refocus) btn.focus();
  };
  const pick = i => {
    const r = radios[i];
    if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
  };
  // typing a few letters jumps to the option that starts with them (accents and "đ" ignored); the same letter again cycles
  const jump = key => {
    clearTimeout(typedTimer);
    typedTimer = setTimeout(() => { typed = ''; }, 700);
    typed += plain(key);
    const same = [...typed].every(c => c === typed[0]);
    const want = same ? typed[0] : typed;
    const from = (isOpen() ? active : current()) + (same ? 1 : 0);
    for (let k = 0; k < opts.length; k++) {
      const i = (Math.max(from, 0) + k) % opts.length;
      if (plain(text(i)).startsWith(want)) { if (isOpen()) setActive(i); else pick(i); return; }
    }
  };

  btn.addEventListener('click', () => (isOpen() ? close(false) : open()));
  btn.addEventListener('keydown', event => {
    const { key } = event;
    const last = opts.length - 1;
    if (key === 'Escape') { if (isOpen()) { event.preventDefault(); event.stopPropagation(); close(true); } return; }
    if (key === 'Tab') { close(false); return; }
    if (['ArrowDown', 'ArrowUp', 'Home', 'End', 'PageDown', 'PageUp', 'Enter', ' '].includes(key)) {
      event.preventDefault();
      if (!isOpen()) {
        if (key === 'Home') pick(0); else if (key === 'End') pick(last); else open();
        return;
      }
      if (key === 'Enter' || key === ' ') { pick(active < 0 ? current() : active); close(true); return; }
      const step = key === 'PageDown' || key === 'PageUp' ? 5 : 1;
      if (key === 'ArrowDown' || key === 'PageDown') setActive(Math.min(last, active + step));
      else if (key === 'ArrowUp' || key === 'PageUp') setActive(Math.max(0, active - step));
      else setActive(key === 'Home' ? 0 : last);
      return;
    }
    if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) { event.preventDefault(); jump(key); }
  });
  // keep the focus on the button while the mouse works the list, so the keyboard keeps working too
  list.addEventListener('mousedown', event => event.preventDefault());
  // only a real pointer move highlights (not the "mouse is resting here" events the browser fires while the list scrolls or opens)
  let px = -1;
  let py = -1;
  list.addEventListener('mousemove', event => {
    if (event.clientX === px && event.clientY === py) return;
    px = event.clientX;
    py = event.clientY;
    const o = event.target.closest('.lf-opt');
    if (o) setActive(opts.indexOf(o));
  });
  // a click on an option label then moves the focus to its radio: hand it back to the button once the click is done
  list.addEventListener('click', event => {
    if (!event.target.closest('.lf-opt')) return;
    close(false);
    setTimeout(() => btn.focus(), 0);
  });
  radios.forEach(r => r.addEventListener('change', paint));
  document.addEventListener('pointerdown', event => { if (!root.contains(event.target)) close(false); });
  root.addEventListener('focusout', event => { if (event.relatedTarget && !root.contains(event.relatedTarget)) close(false); });
  paint();
  return { paint };
}

function setup(form) {
  const wrap = form.closest('[data-lead]');
  const done = wrap && $('[data-lf-done]', wrap);
  const status = $('[data-lf-status]', form);
  const base = wrap ? wrap.dataset.accent || '' : '';
  const radios = $$('input[name="service"]', form);
  const menu = $('[data-lf-select]', form);
  const select = menu ? dropdown(menu, radios) : null;

  const syncAccent = () => {
    const picked = radios.find(r => r.checked);
    const tone = picked ? picked.closest('.lf-chip').dataset.accent || '' : '';
    if (wrap) wrap.dataset.accent = tone || base;
  };

  // A service named by the address (/dich-vu/<group>/… or ?service=) is preselected; the visitor can still change it.
  const want = pageService();
  const match = want && radios.find(r => r.value === want);
  if (match) match.checked = true;
  syncAccent();
  if (select) select.paint();
  // /lien-he/?project=… (the "Trao đổi về …" buttons of Dự án) pre-fills the topic.
  const project = new URLSearchParams(location.search).get('project');
  if (project && !form.elements.topic.value) form.elements.topic.value = `Tôi muốn trao đổi về: ${project.slice(0, 200)}`;
  radios.forEach(r => r.addEventListener('change', syncAccent));

  const field = name => $(`[data-lf-field="${name}"]`, form);
  const input = name => form.elements[name];
  const check = name => {
    const box = field(name);
    const el = input(name);
    const value = el.value.trim();
    let error = '';
    if (name === 'name' && value.length < 2) error = MESSAGES.name;
    if (name === 'phone') error = !value ? MESSAGES.phone : phoneOk(value) ? '' : MESSAGES.phoneBad;
    box.classList.toggle('is-bad', !!error);
    box.classList.toggle('is-ok', !error && !!value);
    el.setAttribute('aria-invalid', error ? 'true' : 'false');
    $('.lf-err', box).textContent = error;
    return !error;
  };
  ['name', 'phone'].forEach(name => {
    const el = input(name);
    el.addEventListener('blur', () => { if (el.value.trim()) check(name); });
    el.addEventListener('input', () => { status.textContent = ''; if (field(name).classList.contains('is-bad') || field(name).classList.contains('is-ok')) check(name); });
  });

  const serviceLabel = () => {
    const picked = radios.find(r => r.checked);
    return picked ? $('b', picked.closest('.lf-chip')).textContent : 'Chưa xác định';
  };
  const values = () => ({
    name: input('name').value.trim(),
    phone: input('phone').value.trim(),
    service: serviceLabel(),
    topic: [form.dataset.quote, input('topic').value.trim()].filter(Boolean).join('\n') || 'Chưa nêu',
    budget: (form.querySelector('input[name="budget"]:checked') || {}).value || 'Chưa xác định'
  });
  const asText = v => [
    'Yêu cầu tư vấn — ONMATE',
    `Họ và tên: ${v.name}`,
    `Số điện thoại: ${v.phone}`,
    `Dịch vụ quan tâm: ${v.service}`,
    `Điều cần trao đổi: ${v.topic}`,
    `Ngân sách: ${v.budget}`,
    `Trang: ${document.title}`
  ].join('\n');

  const showDone = (v, { sent }) => {
    if (!done) return;
    $$('[data-lf-out]', done).forEach(node => { node.textContent = v[node.dataset.lfOut]; });
    $('[data-lf-done-title]', done).textContent = sent ? 'Đã nhận yêu cầu' : 'Yêu cầu đã sẵn sàng';
    $('[data-lf-done-lead]', done).textContent = sent
      ? 'Cảm ơn bạn. Yêu cầu đã được gửi tới ONMATE qua biểu mẫu.'
      : 'Yêu cầu chưa được gửi. Bạn có thể sao chép nội dung và gửi qua Messenger hoặc kênh liên hệ bên dưới để bắt đầu trao đổi.';
    done.dataset.text = asText(v);
    form.hidden = true;
    done.hidden = false;
    done.focus({ preventScroll: true });
    done.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    // Pages that measure (the homepage pushes to dataLayer) listen for this; nothing else depends on it.
    form.dispatchEvent(new CustomEvent('lead:ready', { bubbles: true, detail: { sent, service: v.service, source: form.dataset.source || '' } }));
  };

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const okName = check('name');
    const okPhone = check('phone');
    if (!okName || !okPhone) {
      status.textContent = 'Kiểm tra lại các mục được đánh dấu.';
      input(okName ? 'phone' : 'name').focus();
      return;
    }
    status.textContent = '';
    const v = values();
    if (!ENDPOINT) { showDone(v, { sent: false }); return; }
    status.textContent = 'Đang gửi…';
    try {
      const ip = await visitorIp();
      // text/plain keeps this a "simple" request: application/json would trigger a CORS preflight that Apps Script cannot answer
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ ...v, page: location.pathname, url: location.href, ip, source: form.dataset.source || '' }) });
      if (!res.ok) throw new Error(String(res.status));
      const reply = await res.json();
      if (!reply || reply.ok !== true) throw new Error('rejected');
      status.textContent = '';
      showDone(v, { sent: true });
    } catch {
      status.textContent = 'Chưa gửi được. Bạn thử lại hoặc nhắn qua các kênh bên dưới.';
    }
  });

  if (!done) return;
  const copyBtn = $('[data-lf-copy]', done);
  const copyLabel = $('span', copyBtn);
  const live = document.createElement('p');
  live.className = 'lf-status';
  live.setAttribute('role', 'status');
  live.setAttribute('aria-live', 'polite');
  done.insertBefore(live, $('[data-lf-back]', done));
  let timer = 0;
  copyBtn.addEventListener('click', async () => {
    const text = done.dataset.text || '';
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      ta.remove();
    }
    copyLabel.textContent = ok ? 'Đã sao chép' : 'Chưa sao chép được';
    live.textContent = ok ? 'Đã sao chép nội dung. Dán vào Messenger hoặc Zalo của ONMATE.' : 'Trình duyệt chặn việc sao chép. Hãy chọn và chép nội dung ở trên.';
    clearTimeout(timer);
    timer = setTimeout(() => { copyLabel.textContent = 'Sao chép nội dung'; }, 2800);
  });
  $('[data-lf-back]', done).addEventListener('click', () => {
    done.hidden = true;
    form.hidden = false;
    live.textContent = '';
    input('name').focus();
  });
}

$$('[data-lead-form]').forEach(setup);
