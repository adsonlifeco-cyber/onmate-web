const servicePins = [
  ['Website', 'website-landing-page'], ['Quảng cáo', 'quang-cao-da-kenh'],
  ['Dữ liệu', 'du-lieu-phan-tich'], ['AI &amp; tự động hóa', 'ai-tu-dong-hoa']
];

export function serviceMap(inDirectory = false) {
  const artwork = inDirectory
    ? '<img class="atlas-product" src="/studio/scenes/service-suite.webp" width="1536" height="1024" fetchpriority="high" alt="Minh họa website bán giày, quảng cáo trên điện thoại và báo cáo hiệu quả chiến dịch">'
    : '<img class="atlas-product" src="/studio/scenes/offer-crm.webp" width="1536" height="1024" loading="lazy" decoding="async" alt="Yêu cầu đặt phòng trên MateCRM và cuộc gọi lại cho khách">';
  const links = servicePins.map(([name, slug]) =>
    `<a href="/dich-vu/${slug}/">${name}</a>`
  ).join('');
  return `<nav class="hero-atlas" aria-label="Khám phá dịch vụ ONMATE">
    ${artwork}
    <div class="atlas-links">${links}</div>
  </nav>`;
}
