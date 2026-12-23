import {offeredServices as services} from '/navigation-data.js';
import {lanes, plans} from './plans.js';
import {menuDemo} from '/navigation.js';
import init, {setupStudio} from './onmate.js';

const serviceCatalog = new Map();
for (const group of services) {
  for (const child of group.children) serviceCatalog.set(child.href, {group, child});
}

// Software uses a service demo but has its own link and quote entry.
const catalog = new Map(serviceCatalog);
for (const [href, plan] of plans) {
  if (plan.sample) catalog.set(href, serviceCatalog.get(plan.sample));
}

const work = document.getElementById('giai-phap');
// Native disclosures keep the explanation beside its step, even without scripts.
// Retain the previous step selector's arrow, Home and End shortcuts.
for (const list of document.querySelectorAll('.service-steps')) {
  const summaries = [...list.querySelectorAll('.service-step > summary')];
  list.addEventListener('keydown', event => {
    const index = summaries.indexOf(event.target);
    if (index < 0 || event.altKey || event.metaKey || event.ctrlKey) return;
    const previous = (index + summaries.length - 1) % summaries.length;
    const next = (index + 1) % summaries.length;
    const targets = {
      ArrowLeft: previous, ArrowUp: previous, ArrowRight: next, ArrowDown: next,
      Home: 0, End: summaries.length - 1
    };
    const target = summaries[targets[event.key]];
    if (!target) return;
    event.preventDefault();
    target.parentElement.open = true;
    target.focus();
    target.parentElement.scrollIntoView({block:'nearest'});
  });
}
await init({module_or_path:new URL('./onmate_bg.wasm', import.meta.url)});
const quote = setupStudio(catalog, plans, menuDemo);
const plain = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();

function openDialog(dialog) {
  dialog.showModal();
  dialog.scrollTop = 0;
}

function searchDialog() {
  const dialog = document.createElement('dialog');
  dialog.id = 'st-finder';
  dialog.className = 'st st-modal';
  dialog.setAttribute('aria-labelledby','finder-title');
  dialog.innerHTML = `
    <div class="st-modal-head"><h2 id="finder-title">Tìm dịch vụ</h2>
      <button type="button" data-close aria-label="Đóng">×</button></div>
    <div class="st-filters">
      <input type="search" aria-label="Tên dịch vụ" placeholder="Google Ads, SEO, chatbot…" autofocus>
      <select aria-label="Nhóm dịch vụ"><option value="">Tất cả nhóm</option></select>
    </div>
    <div class="st-result-count" role="status"></div>
    <div class="st-results"></div>`;
  document.body.append(dialog);
  const input = dialog.querySelector('input');
  const filter = dialog.querySelector('select');
  const output = dialog.querySelector('[role=status]');
  const results = dialog.querySelector('.st-results');
  for (const group of services) filter.add(new Option(group.title, group.slug));
  const rows = [];
  for (const [href, {group, child}] of serviceCatalog) {
    const row = document.createElement('div');
    const pick = document.createElement('button');
    pick.type = 'button';
    pick.dataset.choose = href;
    pick.textContent = child.title;
    const caption = document.createElement('small');
    caption.textContent = group.title;
    pick.append(caption);
    const detail = document.createElement('a');
    detail.href = href;
    detail.textContent = 'Chi tiết ↗';
    detail.setAttribute('aria-label', 'Chi tiết ' + child.title);
    row.append(pick, detail);
    results.append(row);
    rows.push({row, slug:group.slug, text:plain(child.title + ' ' + group.title + ' ' + child.slug)});
  }
  function update() {
    const words = plain(input.value).trim().split(/\s+/);
    let count = 0;
    for (const {row, slug, text} of rows) {
      row.hidden = Boolean(filter.value && slug !== filter.value) || !words.every(word => text.includes(word));
      if (!row.hidden) count++;
    }
    results.scrollTop = 0;
    const action = dialog.dataset.mode === 'quote' ? 'Chọn để thêm vào yêu cầu' : 'Chọn để xem mẫu';
    output.textContent = count ? count + ' dịch vụ · ' + action : 'Thử từ khóa khác hoặc chọn tất cả nhóm.';
  }
  input.addEventListener('input', update);
  filter.addEventListener('change', update);
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing) results.querySelector('div:not([hidden]) button')?.click();
  });
  return function show(mode) {
    dialog.dataset.mode = mode;
    input.value = '';
    filter.value = '';
    update();
    openDialog(dialog);
    input.focus();
  };
}

let finder;
document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-find],[data-open],[data-close],[data-choose]');
  if (!trigger || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const modal = trigger.closest('dialog');
  modal?.close();
  if (trigger.hasAttribute('data-find')) {
    finder ??= searchDialog();
    finder(trigger.closest('#st-quote') ? 'quote' : 'example');
    return;
  }
  if (trigger.dataset.open) {
    openDialog(document.getElementById(trigger.dataset.open));
    return;
  }
  const href = trigger.dataset.choose;
  if (!catalog.has(href)) return;
  if (modal?.dataset.mode === 'quote') quote.add(href);
  else if (work) choose(href, !trigger.closest('.st-lanes'));
});

let viewer;
let current;
function choose(href, scroll = false) {
  current = href;
  const {group, child} = catalog.get(href);
  const plan = plans.get(href);
  const lane = lanes.find(item => item.keys.includes(href));
  const options = lane ? lane.keys : group.children.map(item => item.href);
  const select = work.querySelector('#st-plan');
  select.replaceChildren(...options.map(key => {
    const p = plans.get(key);
    return new Option(lane ? p.label : catalog.get(key).child.title, key);
  }));
  select.value = href;
  for (const button of work.querySelectorAll('.st-lanes button')) {
    button.setAttribute('aria-pressed', String(lane?.keys[0] === button.dataset.choose));
  }
  work.querySelector('#st-title').textContent = plan?.title || child.title;
  work.querySelector('#st-desc').textContent = plan?.desc || group.title;
  work.querySelector('#st-items').replaceChildren(...(plan?.items || []).map(item => {
    const li = document.createElement('li');
    li.textContent = item;
    return li;
  }));
  quote.show_offer(work.querySelector('#st-cost'), href, plan?.cost || '');
  const detail = work.querySelector('#st-detail');
  detail.href = href;
  detail.textContent = plan?.sample ? 'Xem phần mềm ↗' : 'Chi tiết dịch vụ ↗';
  try { sessionStorage.setItem('onmate:sample', href); } catch { /* Storage is optional. */ }
  quote.label(work.querySelector('#st-add'), href);
  viewer.host.hidden = true;
  viewer.show({group, child}, plan?.step).then(ok => {
    if (current !== href) return;
    viewer.host.hidden = !ok;
    work.querySelector('#st-no-sample').hidden = ok;
  });
  if (scroll) {
    work.scrollIntoView({block:'start'});
    select.focus({preventScroll:true});
  }
}

if (work) {
  const {sampleViewer} = await import('/identity/examples.js');
  viewer = sampleViewer();
  const fallback = document.createElement('p');
  fallback.id = 'st-no-sample';
  fallback.hidden = true;
  fallback.textContent = 'Chưa tải được mẫu. Bạn có thể xem chi tiết dịch vụ hoặc chọn mẫu khác.';
  work.querySelector('#st-viewer').append(viewer.host, fallback);
  work.querySelector('#st-plan').addEventListener('change', event => choose(event.target.value));
  work.querySelector('#st-add').addEventListener('click', () => quote.add(current));
  quote.onChange(() => quote.label(work.querySelector('#st-add'), current));
  let last;
  try { last = sessionStorage.getItem('onmate:sample'); } catch { /* Start with the first option. */ }
  choose(catalog.has(last) ? last : lanes[0].keys[0]);
  const {setupConversation} = await import('./chat.js');
  setupConversation();
}
