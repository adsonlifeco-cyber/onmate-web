// Shared contact details and navigation for the public site.
import { channels, channelGlyph } from '../channels.mjs';
import { siteBrand } from '../brand/site-link.mjs';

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

export const siteLinks = [['/gioi-thieu/', 'Giới thiệu'], ['/dich-vu/', 'Dịch vụ'], ['/tron-goi/', 'Trọn gói'], ['/du-an/', 'Dự án'], ['/phan-mem/', 'Phần mềm'], ['/blog/', 'Blog'], ['/lien-he/', 'Liên hệ']];

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const MAP_QUERY = company.office.replace('Phường 2 Bảo Lộc', 'Phường 2, Bảo Lộc');
export const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&hl=vi&z=16&output=embed`;
export const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;

export function siteFooter({ brandHref = '/#gateway', current = '' } = {}) {
  const link = (href, label) => `<li><a href="${esc(href)}"${href === current ? ' aria-current="page"' : ''}>${esc(label)}</a></li>`;
  const navigation = (id, title, items) => `<nav aria-labelledby="${id}"><h2 id="${id}">${title}</h2><ul>${items.join('')}</ul></nav>`;
  const social = channels.filter(c => c.href && channelGlyph[c.id]).map(c =>
    `<a href="${esc(c.href)}" target="_blank" rel="noopener" aria-label="${esc(c.kind)} ONMATE">${channelGlyph[c.id]}<span>${esc(c.kind)}</span></a>`
  ).join('');
  const email = company.email ? `<a href="mailto:${esc(company.email)}">${esc(company.email)}</a>` : '';
  return `<footer id="lien-he-onmate" class="site-footer" aria-label="Thông tin công ty ONMATE">
  <div class="directory-mast">
    <div class="directory-frame">
      ${siteBrand(brandHref,true)}
      <div class="directory-contact-info"><h2 class="directory-contact">Liên hệ ONMATE</h2>
      <a class="directory-phone" aria-label="Gọi ONMATE, ${esc(company.phoneText)}" href="tel:${esc(company.phone)}">${esc(company.phoneText)}</a>
      <div class="directory-social">${social}${email}</div></div>
    </div>
  </div>
  <div class="directory-frame">
    <div class="directory-columns">
      <section class="directory-offices" aria-labelledby="sf-offices"><h2 id="sf-offices">Địa chỉ</h2>
        <dl><dt>Trụ sở</dt><dd>${esc(company.hq)}</dd>
        <dt>Văn phòng đại diện</dt><dd>${esc(company.office)}</dd></dl>
        <div class="directory-map-actions">
          <a href="${esc(MAP_LINK)}" target="_blank" rel="noopener"><span>Chỉ đường</span><span aria-hidden="true">↗</span></a>
          <details><summary>Bản đồ văn phòng</summary><iframe title="Bản đồ văn phòng đại diện ONMATE, ${esc(company.office)}" src="${esc(MAP_EMBED)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></details>
        </div>
      </section>
      ${navigation('sf-explore','Khám phá',siteLinks.map(([href,label]) => link(href,label)))}
      ${navigation('sf-support','Hỗ trợ khách hàng',policies.map(p => link(policyHref(p.slug),p.label)))}
    </div>
    <div class="directory-colophon">
      <p>© 2026 ${esc(company.name)}</p><p>MST ${esc(company.taxCode)}</p>
    </div>
  </div>
</footer>`;
}
