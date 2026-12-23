import {parseDocument, DomUtils} from 'htmlparser2';
import {esc} from '../scripts/pages/lib.mjs';

export const siteOrigin = 'https://onmate.vn';
const coverImages = new Set(['ai-agent', 'content', 'ga4', 'chi-so', 'ngan-sach', 'seo', 'kenh', 'website']);
const absolute = value => new URL(value, siteOrigin).href;

export function articleMetadata(article) {
  const url = absolute('/blog/' + article.slug + '/');
  const cover = article.image || (coverImages.has(article.cover) && '/assets/journal/' + article.cover + '.jpg');
  const image = cover ? absolute(cover) : undefined;
  const graph = [
    {
      '@type': 'BlogPosting', '@id': url + '#article', mainEntityOfPage: url,
      headline: article.title, description: article.excerpt, inLanguage: 'vi',
      datePublished: article.date, articleSection: article.category, image,
      publisher: {'@type': 'Organization', name: 'ONMATE', url: siteOrigin + '/'}
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [['Trang chủ', siteOrigin + '/'], ['Blog', absolute('/blog/')], [article.title, url]]
        .map(([name, item], index) => ({'@type': 'ListItem', position: index + 1, name, item}))
    }
  ];
  const json = JSON.stringify({'@context': 'https://schema.org', '@graph': graph}).replaceAll('<', '\\u003c');
  return (image ? '<meta property="og:image" content="' + esc(image) + '">\n' +
    '<meta property="og:image:alt" content="' + esc(article.coverAlt) + '">\n' : '') +
    '<script type="application/ld+json">' + json + '</script>';
}

// Read the original head only. Re-serializing the entire document would change
// embedded scripts, theme markup and editorial HTML outside the intended edits.
export function preparePublicPage(html, route, related = []) {
  const match = /<head\b[^>]*>[\s\S]*?<\/head>/i.exec(html);
  if (!match) throw new Error('Thiếu head: ' + route);
  const head = parseDocument(match[0], {withStartIndices: true, withEndIndices: true}).children[0];
  const tags = head.children.filter(tag => tag.attribs);
  const metas = tags.filter(tag => tag.name === 'meta');
  const canon = tags.find(tag => tag.name === 'link' && (tag.attribs.rel || '').toLowerCase().split(/\s+/).includes('canonical'));
  const self = absolute(route);
  const canonical = new URL(canon?.attribs.href || self, self).href;
  const noindex = metas.some(({attribs}) => ['robots', 'googlebot'].includes(attribs.name?.toLowerCase()) &&
    /(?:^|[,\s])(noindex|none)(?:$|[,\s])/i.test(attribs.content || ''));
  const indexable = !noindex && canonical === self;
  const additions = [];
  let markup = match[0];
  const canonicalTag = '<link rel="canonical" href="' + esc(canonical) + '">';
  if (canon) {
    markup = markup.slice(0, canon.startIndex) + canonicalTag + markup.slice(canon.endIndex + 1);
  } else if (!noindex) {
    additions.push(canonicalTag);
  }
  if (indexable) {
    const title = tags.find(tag => tag.name === 'title');
    const description = metas.find(tag => tag.attribs.name === 'description')?.attribs.content;
    const isPost = /^\/blog\/[^/]+\/$/.test(route);
    const data = {
      'og:url': canonical, 'og:type': isPost ? 'article' : 'website',
      'og:title': title && DomUtils.textContent(title), 'og:description': description,
      'og:site_name': 'ONMATE', 'og:locale': 'vi_VN'
    };
    for (const [property, value] of Object.entries(data)) {
      if (value && !metas.some(tag => tag.attribs.property === property)) {
        additions.push('<meta property="' + property + '" content="' + esc(value) + '">');
      }
    }
  }
  const showRelated = indexable && route.startsWith('/dich-vu/') && related.length > 0;
  if (showRelated) additions.push('<link rel="stylesheet" href="/journal-links.css">');
  if (additions.length) markup = markup.replace(/<\/head>$/i, () => additions.join('\n') + '\n</head>');
  html = html.slice(0, match.index) + markup + html.slice(match.index + match[0].length);
  if (showRelated) {
    const heading = '<h2>Bài viết liên quan</h2>';
    const single = related.length === 1;
    const links = related.slice(0, 3).map(article => {
      const cover = article.image ? `<img src="${esc(article.image)}" alt="" loading="lazy" decoding="async">` : '';
      return `<li>${cover}<div>${single ? heading : ''}<a href="/blog/${esc(article.slug)}/">${esc(article.title)}</a></div>
        <span class="reading-arrow" aria-hidden="true">↗</span></li>`;
    });
    const section = `<aside class="wrap onmate-reading" aria-label="Bài viết liên quan">${single ? '' : heading}<ul>${links.join('')}</ul></aside>`;
    html = html.replace(/<\/main>/i, () => section + '</main>');
  }
  return {html, sitemapUrl: indexable ? self : null};
}
