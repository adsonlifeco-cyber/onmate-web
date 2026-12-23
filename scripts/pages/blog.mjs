// Journal index and shared article template. Article copy stays in data-articles.mjs.
import { esc, pad, ico, navGroup, serviceBySlug, shell, crumbs, list, dateVi } from './lib.mjs';
import { articles } from './data-articles.mjs';
import { readingMinutes, accentOf } from './article-meta.mjs';
import { journalIndex, journalArt } from './blog-journal.mjs';
import { articleMetadata } from '../../tools/seo.mjs';
import { leadForm, channelRow, LEAD_FORM_CSS, LEAD_FORM_JS } from '../lead-form.mjs';

export { readingMinutes };

const leadSection = (service, source, copy = {}) => `<section class="bm-lead" id="tu-van" data-accent="${service ? accentOf({ categoryId: service }) : 'ai'}" aria-labelledby="lead-title"><div class="bm-wide"><div class="bm-lead-card rv">
<div class="bm-lead-copy"><p class="kicker">${copy.kicker || 'Từ đọc đến làm'}</p><h2 id="lead-title">${copy.title || 'Muốn áp dụng vào <em>doanh nghiệp của bạn?</em>'}</h2><p class="lead">${copy.lead || 'Bài viết chỉ là điểm khởi đầu. Phạm vi cụ thể cần dữ liệu của chính doanh nghiệp bạn.'}</p>${channelRow({ label: 'Hoặc nhắn trực tiếp' })}</div>
<div class="bm-lead-form">${leadForm({ id: 'bl', service, source })}</div>
</div></div></section>`;

export function blogIndexPage() {
 return shell({title:'Blog marketing, quảng cáo và AI cho doanh nghiệp | ONMATE',description:'Hướng dẫn đọc chỉ số Google Ads, đo chuyển đổi bằng GA4, cải thiện SEO và ứng dụng AI vào marketing. Chọn chủ đề phù hợp với vấn đề doanh nghiệp đang gặp.',canonical:'/blog/',current:'/blog/',main:journalIndex(leadSection),styles:['/covers.css?v=1',LEAD_FORM_CSS,'/pg-blog.css?v=6','/journal.css?v=1'],scripts:['/blog.js?v=17',LEAD_FORM_JS],mainLabel:'Blog',extraBodyClass:'journal-page',sky:false});
}
export function articlePage(article, index) {
  const accent = accentOf(article);
  const service = article.categoryId === 'thuong-mai-dien-tu' ? 'website-landing-page' : article.categoryId;
  const group = serviceBySlug[service] || {headline:article.category,scope:[]};
  const nav = navGroup(service) || {title:article.category};
  const newer = articles[index - 1];
  const older = articles[index + 1];
  const toc = article.sections.map(([heading], i) => `<a href="#muc-${i + 1}">${esc(heading)}</a>`).join('');
  const sections = article.renderedSections.map(({heading,html}, i) => `<section id="muc-${i + 1}"><h2><span>${pad(i + 1)}</span>${esc(heading)}</h2>${html}</section>`).join('\n');
  const step = (item, label, cls) => item ? `<a class="${cls}" href="/blog/${item.slug}/"><small>${label}</small><b>${esc(item.title)}</b></a>` : '<span></span>';

  const topExtra = `<div class="read-progress" data-accent="${accent}" aria-hidden="true"><i></i></div>
`;
  const main = `<section class="jr-article-hero" data-accent="${accent}" aria-labelledby="page-title"><div class="wrap"><div class="ah-grid">
<div class="ah-copy">
${crumbs([['Trang chủ', '/'], ['Blog', '/blog/'], [article.title]])}
<p class="kicker">${esc(article.category)}</p><h1 id="page-title">${esc(article.title)}</h1><p class="lead">${esc(article.excerpt)}</p>
<div class="art-meta"><span>${ico('cal')}<time datetime="${article.date}">${dateVi(article.date)}</time></span><span>${ico('clock')}${readingMinutes(article)} phút đọc</span><span>${ico('book')}${esc(article.category)}</span></div>
</div>
<figure class="ah-cover" role="img" aria-label="${esc(article.coverAlt)}">${journalArt(article, true)}</figure>
</div></div></section>

<section class="jr-reading" data-accent="${accent}"><div class="wrap art-layout">
<aside class="toc" aria-label="Mục lục bài viết"><details open><summary>Trong bài này</summary><nav aria-label="Các phần của bài viết">${toc}</nav></details><a class="back" href="/blog/#articles">← Tất cả bài viết</a></aside>
<article class="prose">
${sections}
<aside class="takeaway" aria-labelledby="note-title"><span class="rc-badge">${ico('info')}</span><div><h2 id="note-title">Lưu ý khi đọc</h2><p>Các ví dụ trong bài mang tính minh họa để giải thích khái niệm. Chúng không phải kết quả của một dự án hay khách hàng cụ thể, và con số thực tế sẽ khác nhau tùy ngành, dữ liệu và nguồn lực của từng doanh nghiệp.</p></div></aside>
<aside class="svc-card" aria-labelledby="svc-title"><p class="kicker">Nhóm dịch vụ liên quan</p><h2 id="svc-title">${esc(nav.title)}</h2><p>${esc(group.headline)}</p>${list(group.scope.slice(0, 3))}<div class="ctas"><a class="btn btn-cyan" href="${nav.href || article.service}">Xem ${esc(nav.title)} <b aria-hidden="true">→</b></a><a class="btn btn-ghost" href="#tu-van">Nhận tư vấn <b aria-hidden="true">↓</b></a></div></aside>
<nav class="art-next" aria-label="Bài viết khác">${step(newer, 'Bài mới hơn', 'is-prev')}${step(older, 'Bài cũ hơn', 'is-next')}</nav>
</article>
</div></section>

${leadSection(service, 'bai-viet')}`;

  return shell({
    title: `${article.title} | ONMATE`,
    description: article.excerpt,
    headExtra: articleMetadata(article),
    canonical: `/blog/${article.slug}/`, current: '/blog/', main, topExtra, styles: ['/covers.css?v=1', LEAD_FORM_CSS, '/pg-blog.css?v=6','/journal.css?v=1'], scripts: ['/article.js?v=17', LEAD_FORM_JS], mainLabel: article.title, extraBodyClass: 'journal-page', sky:false
  });
}
