import {BRAND_NAME} from './logo.mjs';

// Both lockups come from the original ONMATE artwork.
export function siteBrand(href = '/#gateway', footer = false) {
  const url = String(href).replace(/[&"<>]/g, c => ({'&':'&amp;', '"':'&quot;', '<':'&lt;', '>':'&gt;'}[c]));
  const surface = footer ? 'dark' : 'light';
  return `<a class="${footer ? 'brand-mini' : 'brand'}" href="${url}" aria-label="${BRAND_NAME} trang chủ"><img class="brand-lockup" width="500" height="100" src="/assets/brand/onmate-logo-on-${surface}.svg" alt="${BRAND_NAME}"></a>`;
}
