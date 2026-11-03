// ONMATE logo kit. One source for the header/footer brand markup, the favicon and the preview sheet.
//   mark     = ring "O" with a ribbon folded over the top that reads as an "M" (O + M = ON-MATE)
//   wordmark = ONMATE drawn as round monoline letters (no font needed, themeable)
// v14 preserves the original silhouette and lettering. Only material lighting,
// gradient transitions and small-size optical weight are refined.

// geometry measured on the reference artwork (1254 px canvas): ring centre (626,594), outer R 411, hole r 203
const RING = 'M626 183A411 411 0 1 1 625.9 183ZM626 391A203 203 0 1 0 626.1 391Z';
const CLIP_TOP = 322;                                    // both ribbon corners sit on this line
const HUMP_L = 'M318 322C358 272 408 235 470 235C536 235 586 276 625 318C560 372 400 388 318 322Z';
const RIBBON = 'M318 322C400 388 560 372 625 318C668 276 716 235 782 235C842 235 892 276 930 322L740 520C702 551 666 564 630 564C594 564 558 551 520 520Z';

const stop = (o, v, c) => `<stop offset="${o}" style="stop-color:var(--${v},${c})"/>`;

// p = id prefix, so header + footer copies on one page never share gradient ids
export function markDefs(p) {
  return `<defs>`
    + `<linearGradient id="${p}r" x1="250" y1="780" x2="985" y2="440" gradientUnits="userSpaceOnUse"><stop stop-color="#25d3e8"/><stop offset=".36" stop-color="#299ce9"/><stop offset=".72" stop-color="#5869e7"/><stop offset="1" stop-color="#8151e6"/></linearGradient>`
    + `<linearGradient id="${p}b" x1="345" y1="310" x2="865" y2="480" gradientUnits="userSpaceOnUse"><stop stop-color="#53e8d7"/><stop offset=".5" stop-color="#23cddd"/><stop offset="1" stop-color="#1595e7"/></linearGradient>`
    + `<linearGradient id="${p}h" x1="420" y1="235" x2="565" y2="375" gradientUnits="userSpaceOnUse"><stop stop-color="#63c9f4"/><stop offset="1" stop-color="#2482e6"/></linearGradient>`
    + `<radialGradient id="${p}light" cx=".22" cy=".23" r=".83"><stop stop-color="#fff" stop-opacity=".2"/><stop offset=".52" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#162775" stop-opacity=".14"/></radialGradient>`
    + `<filter id="${p}s" x="0" y="0" width="1254" height="1254" filterUnits="userSpaceOnUse"><feGaussianBlur in="SourceAlpha" stdDeviation="13" result="b"/><feOffset in="b" dy="16" result="o"/><feFlood flood-color="#123b86" flood-opacity=".38" result="f"/><feComposite in="f" in2="o" operator="in"/></filter>`
    + `<clipPath id="${p}c"><path d="${RING}" clip-rule="evenodd"/></clipPath>`
    + `<clipPath id="${p}t"><rect x="0" y="${CLIP_TOP}" width="1254" height="1000"/></clipPath>`
    + `</defs>`;
}

export function markBody(p) {
  return `<g clip-path="url(#${p}t)"><path d="${RING}" fill-rule="evenodd" fill="url(#${p}r)"/><path d="${RING}" fill-rule="evenodd" fill="url(#${p}light)"/></g>`
    + `<g clip-path="url(#${p}t)"><g clip-path="url(#${p}c)"><path d="${RIBBON}" filter="url(#${p}s)"/></g></g>`
    + `<path d="${HUMP_L}" fill="url(#${p}h)"/>`
    + `<path d="${RIBBON}" fill="url(#${p}b)"/>`
    + `<path d="M318 322C400 388 560 372 625 318C668 276 716 235 782 235C842 235 892 276 930 322" fill="none" stroke="#d8fff8" stroke-opacity=".32" stroke-width="5"/>`;
}

export const MARK_VIEWBOX = '205 205 842 842';

export function markSvg({ id = 'om', cls = 'om-mark', size } = {}) {
  const wh = size ? ` width="${size}" height="${size}"` : '';
  return `<svg class="${cls}" viewBox="${MARK_VIEWBOX}"${wh} aria-hidden="true" focusable="false" data-onmate-logo="14">${markDefs(id)}${markBody(id)}</svg>`;
}

// Original ONMATE letter geometry, with a slightly stronger stroke for small screens.
const LETTERS = [
  x => `<circle cx="${x + 50}" cy="50" r="50"/>`,
  x => `<path d="M${x} 100V0L${x + 72} 100V0"/>`,
  x => `<path d="M${x} 100V0L${x + 46} 64L${x + 92} 0V100"/>`,
  x => `<path d="M${x} 100L${x + 41} 0L${x + 82} 100M${x + 14} 70H${x + 68}"/>`,
  x => `<path d="M${x} 0H${x + 84}M${x + 42} 0V100"/>`,
  x => `<path d="M${x + 72} 0H${x}V100H${x + 72}M${x} 50H${x + 60}"/>`
];
const XS = [0, 136, 246, 372, 480, 594];
export const WORD_W = 594 + 72;

export function wordSvg({ id = "omw", cls = "om-word", height } = {}) {
  const h = height ? ` height="${height}"` : "";
  const pad = 9;
  const vb = `${-pad} ${-pad} ${WORD_W + pad * 2} ${100 + pad * 2}`;
  const g = (from, to) => LETTERS.slice(from, to).map((f, i) => f(XS[from + i])).join("");
  return `<svg class="${cls}" viewBox="${vb}"${h} aria-hidden="true" focusable="false">`
    + `<defs><linearGradient id="${id}" x1="0" y1="0" x2="208" y2="0" gradientUnits="userSpaceOnUse">${stop(0, "om-w1", "#20d4d4")}${stop(1, "om-w2", "#419cf0")}</linearGradient></defs>`
    + `<g fill="none" stroke-width="18" stroke-linecap="round" stroke-linejoin="round">`
    + `<g stroke="url(#${id})">${g(0, 2)}</g><g stroke="currentColor">${g(2, 6)}</g></g></svg>`;
}

export function faviconSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${MARK_VIEWBOX}">${markDefs('f')}${markBody('f')}</svg>`;
}

export function lockupSvg({ink='#eef8ff',background}={}) {
  const on=ink==='#16374d'?'--om-w1:#087f98;--om-w2:#326fc1;':'';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 150" style="color:${ink};${on}">${background?`<rect width="560" height="150" rx="18" fill="${background}"/>`:''}<svg x="33" y="25" width="100" height="100" viewBox="${MARK_VIEWBOX}">${markDefs('asset')}${markBody('asset')}</svg>${wordSvg({id:'assetw'}).replace('<svg ', '<svg x="155" y="42" width="357" height="62" ')}<text x="157" y="124" font-family="Arial,sans-serif" font-size="10" letter-spacing="2.4" fill="${ink}">${TAGLINE}</text></svg>`;
}

// ---- markup used by every page (header + footer) ----
export const TAGLINE = 'MARKETING × TECHNOLOGY';
export const BRAND_NAME = 'ONMATE';

// The wrapper is a <div>, not a <span>: the old stylesheet colours every ".brand span" with the accent colour.
export function brandLink(href = '/#gateway') {
  return `<a href="${href}" class="brand" aria-label="${BRAND_NAME} trang chủ">${markSvg({ id: 'omh' })}<div class="om-txt">${wordSvg({ id: 'omhw' })}<small>${TAGLINE}</small></div></a>`;
}

export function brandMini(href = '/#gateway') {
  return `<a class="brand-mini" href="${href}" aria-label="${BRAND_NAME} trang chủ">${markSvg({ id: 'omf' })}${wordSvg({ id: 'omfw' })}</a>`;
}
