// Keep the curated homepage layout, but never link to a deleted or hidden CMS post.
export function filterHomepagePosts(html, articles) {
  const published = new Set(articles.map(article => article.slug));
  return html.replace(/<article\b[^>]*>[\s\S]*?<\/article>/gi, card => {
    const classes = /\bclass=["']([^"']*)["']/i.exec(card)?.[1].split(/\s+/) || [];
    if (!classes.includes('pu-post')) return card;
    const slug = /\bhref=["']\/blog\/([a-z0-9-]+)\/["']/i.exec(card)?.[1];
    return !slug || published.has(slug) ? card : '';
  }).replace(/<div class="pu-blog-grid">\s*<\/div>/, () =>
    `<div class="pu-blog-grid"><p>${articles.length ? 'Khám phá các bài viết mới trong Blog.' : 'Các bài viết mới đang được chuẩn bị.'}</p></div>`);
}
