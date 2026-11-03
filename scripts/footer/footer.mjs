// ONMATE site footer, one source for every page (FOOTER_PLAN.md).
//   4 columns: company details | customer support (policies) | site links | map of the representative office.
// Pages built by scripts/pages/lib.mjs call siteFooter(); the service/film pages are not regenerated any more,
// so scripts/patch-footer.mjs applies the same markup to dist/**/*.html (idempotent).
import { channels, channelGlyph } from '../channels.mjs';
import { brandMini } from '../brand/logo.mjs';

// Facts from the registry (masothue.com, read 2026-10-19) plus the representative office the owner gave.
// Deliberately left out by the owner: legal representative and the registry "date of operation". No email yet: a null email hides the row.
export const company = {
  name: 'CÔNG TY TNHH GIẢI PHÁP ONMATE',
  taxCode: '5801571195',
  hq: '1466 Quốc Lộ 20, Phường 3 Bảo Lộc, Tỉnh Lâm Đồng',
  office: '181 Phan Đình Phùng, Phường 2 Bảo Lộc, Tỉnh Lâm Đồng',
  phone: '0977020305',
  phoneText: '0977 020 305',
  email: null
};

export const policies = [
  { slug: 'quy-trinh-lam-viec', label: 'Quy trình làm việc' },
  { slug: 'dieu-khoan-dich-vu', label: 'Điều khoản dịch vụ' },
  { slug: 'chinh-sach-thanh-toan', label: 'Chính sách thanh toán' },
  { slug: 'bao-hanh-ho-tro-ky-thuat', label: 'Bảo hành và hỗ trợ kỹ thuật' },
  { slug: 'huy-dich-vu-hoan-phi', label: 'Hủy dịch vụ và hoàn phí' },
  { slug: 'bao-mat-thong-tin', label: 'Bảo mật thông tin (gồm cookie)' },
  { slug: 'giai-quyet-khieu-nai', label: 'Giải quyết khiếu nại' }
];
export const policyHref = slug => `/chinh-sach/${slug}/`;

export const siteLinks = [['/gioi-thieu/', 'Giới thiệu'], ['/dich-vu/', 'Dịch vụ'], ['/du-an/', 'Dự án'], ['/hanh-trinh/', 'Hành trình khách hàng'], ['/phan-mem/', 'Phần mềm'], ['/blog/', 'Blog'], ['/lien-he/', 'Liên hệ']];

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const MAP_QUERY = company.office.replace('Phường 2 Bảo Lộc', 'Phường 2, Bảo Lộc');
export const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&hl=vi&z=16&output=embed`;
export const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;

// current = route of the page being rendered (marks aria-current in the link columns)
export function siteFooter({ brandHref = '/#gateway', current = '' } = {}) {
  const link = (href, label) => `<li><a href="${href}"${href === current ? ' aria-current="page"' : ''}>${esc(label)}</a></li>`;
  const social = channels.filter(c => c.href && channelGlyph[c.id])
    .map(c => `<a class="sf-chan" href="${esc(c.href)}" target="_blank" rel="noopener" aria-label="${esc(c.kind)} ONMATE">${channelGlyph[c.id]}<span>${esc(c.kind)}</span></a>`).join('');
  const rows = [
    ['Trụ sở', esc(company.hq)],
    ['Văn phòng đại diện', esc(company.office)],
    ['Mã số thuế', esc(company.taxCode)],
    ['Hotline', `<a href="tel:${company.phone}">${company.phoneText}</a>`],
    ...(company.email ? [['Email', `<a href="mailto:${esc(company.email)}">${esc(company.email)}</a>`]] : [])
  ];
  return `<footer class="site-footer" aria-label="Thông tin công ty ONMATE"><div class="sf-wrap">`
    + `<div class="sf-top">${brandMini(brandHref)}<p class="sf-tag">Marketing × Technology × AI</p>${social ? `<div class="sf-chans">${social}</div>` : ''}</div>`
    + `<div class="sf-grid">`
    + `<section class="sf-col sf-company" aria-labelledby="sf-h-company"><p class="sf-h" id="sf-h-company">${esc(company.name)}</p><dl>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>`
    + `<nav class="sf-col" aria-labelledby="sf-h-support"><p class="sf-h" id="sf-h-support">Hỗ trợ khách hàng</p><ul>${policies.map(p => link(policyHref(p.slug), p.label)).join('')}</ul></nav>`
    + `<nav class="sf-col" aria-labelledby="sf-h-about"><p class="sf-h" id="sf-h-about">Giới thiệu</p><ul>${siteLinks.map(([h, l]) => link(h, l)).join('')}</ul></nav>`
    + `<section class="sf-col sf-map" aria-labelledby="sf-h-map"><p class="sf-h" id="sf-h-map">Văn phòng đại diện</p>`
    + `<div class="sf-mapbox"><iframe title="Bản đồ văn phòng đại diện ONMATE, ${esc(company.office)}" src="${esc(MAP_EMBED)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>`
    + `<a class="sf-dir" href="${esc(MAP_LINK)}" target="_blank" rel="noopener">Chỉ đường trên Google Maps <span aria-hidden="true">↗</span></a></section>`
    + `</div>`
    + `<div class="sf-bottom"><p>© 2026 ${esc(company.name)} · MST ${esc(company.taxCode)}</p></div>`
    + `</div></footer>`;
}
