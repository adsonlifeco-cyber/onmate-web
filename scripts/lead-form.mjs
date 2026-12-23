// The one lead form of the site — /lien-he/, the article template, /blog/ and the consult chapter of every service page.
// Five answers, in this order: Họ và tên, Số điện thoại, Dịch vụ quan tâm, Điều cần trao đổi, Ngân sách.
// Styles: dist/lead-form.css (prefix lf-).  Behaviour: dist/lead-form.js (validation, accent follows the chosen service,
// "ready to send" step). LEAD_ENDPOINT in dist/lead-form.js is the Google Apps Script (lead-sheet/apps-script.gs) that writes each
// lead into the Google Sheet; only when it answers ok does the page say "sent". If it is null or fails, the done step hands the text
// over to Messenger / Zalo / the clipboard instead.
import { ico, esc } from './pages/lib.mjs';
import { channels, channelGlyph, channelCardIcon } from './channels.mjs';

export const LEAD_FORM_CSS = '/lead-form.css?v=6';
export const LEAD_FORM_JS = '/lead-form.js?v=8';

// [value, label, icon, accent]
export const leadServices = [
  ['', 'Chưa xác định', 'spark', ''],
  ['quang-cao-da-kenh', 'Quảng cáo đa kênh', 'target', 'ads'],
  ['website-landing-page', 'Website & Landing page', 'browser', 'web'],
  ['hosting', 'Hosting', 'db', 'web'],
  ['vps', 'VPS', 'layers', 'web'],
  ['phan-mem', 'Phần mềm theo yêu cầu', 'box', 'ai'],
  ['social-media', 'Social Media', 'mega', 'social'],
  ['content', 'Content', 'book', 'social'],
  ['ai-tu-dong-hoa', 'AI & Tự động hóa', 'bot', 'ai'],
  ['du-lieu-phan-tich', 'Dữ liệu & Phân tích', 'chart', 'data'],
  ['seo', 'SEO', 'search', 'seo'],
  ['tu-van-chien-luoc', 'Tư vấn chiến lược', 'compass', 'strategy'],
  ['crm-quan-ly-khach-hang', 'CRM', 'users', 'crm']
];
export const leadBudgets = ['Chưa xác định', 'Dưới 10 triệu', '10 – 30 triệu', '30 – 100 triệu', 'Trên 100 triệu'];

// The full form asks for the service in a drop-down (button + listbox) instead of a wall of chips. The options are the same
// radios, so lead-form.js keeps reading input[name=service]; the script only adds the open/close/keyboard behaviour.
// scripts/patch-lead-select.mjs calls this too, to bring the already-built pages in line.
export function leadSelect({ id = 'lf', items = leadServices, checked = '' } = {}) {
  const cur = items.find(([value]) => value === checked) || items[0];
  const opts = items.map(([value, text, icon, tone], n) =>
    `<label class="lf-chip lf-opt" role="option" id="${id}-svc-o${n}" aria-selected="${value === cur[0]}"${tone ? ` data-accent="${tone}"` : ''}><input type="radio" name="service" value="${esc(value)}" tabindex="-1"${value === cur[0] ? ' checked' : ''} required><span>${ico(icon || 'spark')}<b>${esc(text)}</b><svg class="lf-opt-ck" viewBox="0 0 20 20" aria-hidden="true"><path d="m4.500 10.500 3.500 3.500 7.500-8"/></svg></span></label>`).join('');
  return `<div class="lf-select" data-lf-select data-lf-services>
<button class="lf-sel" type="button" id="${id}-svc-btn" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-svc-list" aria-labelledby="${id}-svc-l ${id}-svc-btn"><span class="lf-sel-ico" data-lf-sel-ico aria-hidden="true">${ico(cur[2] || 'spark')}</span><b class="lf-sel-val" data-lf-sel-val>${esc(cur[1])}</b><svg class="lf-sel-caret" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 8 5 5 5-5"/></svg></button>
<div class="lf-sel-list" id="${id}-svc-list" role="listbox" aria-labelledby="${id}-svc-l">${opts}</div>
</div>`;
}

const accentOf = service => (leadServices.find(([value]) => value === service) || [])[3] || '';

// opts.id        — prefix for ids, unique per page (default "lf")
// opts.service   — preselected service value (slug). On /dich-vu/<group>/… and with ?service= the script picks it at run time.
// opts.title     — optional heading inside the card
// opts.source    — free label stored in data-source (which page the lead comes from)
// opts.priority  — optional list of service values shown first (the homepage puts its three main services on top)
// opts.compact   — optional short variant: name + phone + a few service chips + button (homepage hero). Same script, same fields.
//                  Both options are additive: without them the markup is exactly what every other page already uses.
export function leadForm({ id = 'lf', service = '', title = '', source = '', priority = null, compact = false, label = '' } = {}) {
  const accent = accentOf(service);
  const chips = (name, items, checked, required) => items.map(([value, label, icon, tone]) =>
    `<label class="lf-chip"${tone ? ` data-accent="${tone}"` : ''}><input type="radio" name="${name}" value="${esc(value)}"${value === checked ? ' checked' : ''}${required ? ' required' : ''}><span>${icon ? ico(icon) : ''}<b>${esc(label)}</b></span></label>`).join('');

  const ordered = priority
    ? [...priority.map(value => leadServices.find(item => item[0] === value)).filter(Boolean), ...leadServices.filter(item => !priority.includes(item[0]))]
    : leadServices;
  const shortList = compact ? [...ordered.filter(item => (priority || []).includes(item[0])), leadServices[0]] : ordered;

  const done = `<div class="lf-done" data-lf-done hidden tabindex="-1" aria-labelledby="${id}-done-title">
<span class="lf-done-ico" aria-hidden="true"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21"/><path d="m14.500 25 6.500 6.500L34 17.500"/></svg></span>
<h3 id="${id}-done-title" data-lf-done-title>Yêu cầu đã sẵn sàng</h3>
<p class="lf-done-lead" data-lf-done-lead>Yêu cầu chưa được gửi. Bạn có thể sao chép nội dung và gửi qua Messenger hoặc kênh liên hệ bên dưới để bắt đầu trao đổi.</p>
<dl class="lf-sum" data-lf-sum><div><dt>Họ và tên</dt><dd data-lf-out="name"></dd></div><div><dt>Số điện thoại</dt><dd data-lf-out="phone"></dd></div><div><dt>Dịch vụ</dt><dd data-lf-out="service"></dd></div><div><dt>Điều cần trao đổi</dt><dd data-lf-out="topic"></dd></div><div><dt>Ngân sách</dt><dd data-lf-out="budget"></dd></div></dl>
<div class="lf-done-acts"><button class="lf-copy" type="button" data-lf-copy>${ico('doc')}<span>Sao chép nội dung</span></button>${channels.filter(c => c.href).map(c => `<a class="lf-open" href="${esc(c.href)}" target="_blank" rel="noopener">${channelGlyph[c.id]}<span>${esc(c.cta)}</span></a>`).join('')}</div>
<button class="lf-back" type="button" data-lf-back>← Sửa thông tin</button>
</div>`;

  if (compact) {
    return `<div class="lf-wrap lf-compact" data-lead data-accent="${accent}">
<form class="lf" id="${id}" data-lead-form data-source="${esc(source)}" novalidate aria-label="Yêu cầu tư vấn nhanh">
${title ? `<p class="lf-title">${esc(title)}</p>` : ''}
<div class="lf-row">
<div class="lf-f" data-lf-field="name"><label for="${id}-name">Họ và tên <i aria-hidden="true">*</i></label><span class="lf-box"><input id="${id}-name" name="name" type="text" required autocomplete="name" maxlength="100" placeholder="Nguyễn Văn A" aria-describedby="${id}-name-e"><svg class="lf-tick" viewBox="0 0 20 20" aria-hidden="true"><path d="m4.500 10.500 3.500 3.500 7.500-8"/></svg></span><span class="lf-err" id="${id}-name-e" role="alert"></span></div>
<div class="lf-f" data-lf-field="phone"><label for="${id}-phone">Số điện thoại <i aria-hidden="true">*</i></label><span class="lf-box"><input id="${id}-phone" name="phone" type="tel" required autocomplete="tel" inputmode="tel" maxlength="20" placeholder="09xx xxx xxx" aria-describedby="${id}-phone-e"><svg class="lf-tick" viewBox="0 0 20 20" aria-hidden="true"><path d="m4.500 10.500 3.500 3.500 7.500-8"/></svg></span><span class="lf-err" id="${id}-phone-e" role="alert"></span></div>
</div>
<fieldset class="lf-set"><legend>${esc(label || 'Bạn quan tâm')}</legend><div class="lf-chips" data-lf-services>${chips('service', shortList, service, true)}</div></fieldset>
<input type="hidden" name="topic" value="">
<button class="lf-go" type="submit"><span>Nhận tư vấn</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
<p class="lf-fine">Chỉ cần họ tên và số điện thoại. Muốn nêu rõ hơn, dùng biểu mẫu đầy đủ ở cuối trang.</p>
<p class="lf-status" data-lf-status role="status" aria-live="polite"></p>
</form>
${done}
</div>`;
  }

  return `<div class="lf-wrap" data-lead data-accent="${accent}">
<form class="lf" id="${id}" data-lead-form data-source="${esc(source)}" novalidate aria-label="Yêu cầu tư vấn">
${title ? `<p class="lf-title">${esc(title)}</p>` : ''}
<div class="lf-row">
<div class="lf-f" data-lf-field="name"><label for="${id}-name">Họ và tên <i aria-hidden="true">*</i></label><span class="lf-box"><input id="${id}-name" name="name" type="text" required autocomplete="name" maxlength="100" placeholder="Nguyễn Văn A" aria-describedby="${id}-name-e"><svg class="lf-tick" viewBox="0 0 20 20" aria-hidden="true"><path d="m4.500 10.500 3.500 3.500 7.500-8"/></svg></span><span class="lf-err" id="${id}-name-e" role="alert"></span></div>
<div class="lf-f" data-lf-field="phone"><label for="${id}-phone">Số điện thoại <i aria-hidden="true">*</i></label><span class="lf-box"><input id="${id}-phone" name="phone" type="tel" required autocomplete="tel" inputmode="tel" maxlength="20" placeholder="09xx xxx xxx" aria-describedby="${id}-phone-e"><svg class="lf-tick" viewBox="0 0 20 20" aria-hidden="true"><path d="m4.500 10.500 3.500 3.500 7.500-8"/></svg></span><span class="lf-err" id="${id}-phone-e" role="alert"></span></div>
</div>
<fieldset class="lf-set lf-svc"><legend id="${id}-svc-l">Dịch vụ quan tâm</legend>${leadSelect({ id, items: ordered, checked: service })}</fieldset>
<div class="lf-f lf-wide" data-lf-field="topic"><label for="${id}-topic">Điều cần trao đổi <em>tùy chọn</em></label><span class="lf-box"><textarea id="${id}-topic" name="topic" rows="3" maxlength="2000" placeholder="Ví dụ: website có lượt xem nhưng ít người để lại yêu cầu."></textarea></span></div>
<fieldset class="lf-set"><legend>Ngân sách <em>tùy chọn</em></legend><div class="lf-chips is-budget">${chips('budget', leadBudgets.map(label => [label, label, '', '']), 'Chưa xác định', false)}</div></fieldset>
<button class="lf-go" type="submit"><span>Tạo yêu cầu tư vấn</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
<p class="lf-fine">Bắt buộc: họ tên và số điện thoại. Các mục còn lại bỏ trống cũng được.</p>
<p class="lf-status" data-lf-status role="status" aria-live="polite"></p>
</form>
${done}
</div>`;
}

// Big cards, used under the form on /lien-he/.
export function channelCards() {
  return `<ul class="lf-ch">${channels.map((c, i) => {
    const inner = `<span class="lf-ch-ico" aria-hidden="true"><img src="${channelCardIcon[c.id]}" width="48" height="48" alt="" decoding="async"></span><span class="lf-ch-txt"><small>${esc(c.kind)}</small><b>${esc(c.name)}</b><em>${c.href ? esc(c.handle) : 'Đang cập nhật'}</em></span><span class="lf-ch-go" aria-hidden="true">${c.href ? '↗' : '·'}</span>`;
    return c.href
      ? `<li style="--i:${i}"><a class="lf-ch-card" data-ch="${c.id}" href="${esc(c.href)}" target="_blank" rel="noopener" aria-label="${esc(c.kind)}: ${esc(c.name)} (mở tab mới)">${inner}</a></li>`
      : `<li style="--i:${i}"><span class="lf-ch-card is-off" data-ch="${c.id}">${inner}</span></li>`;
  }).join('')}</ul>`;
}

// One slim line, used under the form on the service pages and the article template.
export function channelRow({ label = 'Hoặc nhắn trực tiếp' } = {}) {
  return `<div class="lf-row-ch"><span>${esc(label)}</span>${channels.map(c => c.href
    ? `<a href="${esc(c.href)}" target="_blank" rel="noopener" data-ch="${c.id}">${channelGlyph[c.id]}<b>${esc(c.kind)}</b></a>`
    : `<span class="is-off" data-ch="${c.id}">${channelGlyph[c.id]}<b>${esc(c.kind)}</b><i>Đang cập nhật</i></span>`).join('')}</div>`;
}
