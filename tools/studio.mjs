import {parseDocument, DomUtils} from 'htmlparser2';
import homeFilm from '../site/film/trang-chu/vi-sao-marketing-online.json' with {type:'json'};
const arrow = '<span aria-hidden="true">↗</span>';

function homepage(html, postCovers, sections) {
  const dom = parseDocument(html, {withStartIndices:true, withEndIndices:true});
  function block(name) {
    const node = DomUtils.findOne(el => el.attribs.class?.split(' ').includes(name), dom.children);
    if (!node) throw new Error('Missing homepage block: ' + name);
    return html.slice(node.startIndex, node.endIndex + 1);
  }
  const cinemaHeading = block('pu-cinema-heading');
  const cinemaNote = block('pu-cinema-screen-note');
  const cinemaTopbar = block('pu-cinema-topbar');
  const filmParts = DomUtils.findAll(el => el.attribs['data-pu-film-part'] !== undefined, dom.children);
  const chapters = filmParts.map((button, i) => {
    const label = DomUtils.findOne(el => el.name === 'strong', button.children);
    return [html.slice(label.startIndex, label.endIndex + 1), homeFilm.parts[i]];
  });
  const guide = block('pu-cinema-guide');
  const guideWithTitles = chapters.reduce((markup, [oldTitle, title]) =>
    markup.replace(oldTitle, '<strong>' + title + '</strong>'), guide);
  const atlas = block('hero-atlas');
  const trust = block('pu-trust');
  const mission = block('pu-mission-copy');
  const quoteCopy = block('pu-contact-copy');
  const quoteForm = block('pu-contact-form');
  const logos = trust.replace('<p>Đồng hành cùng những thương hiệu nhiều lĩnh vực</p>',
    '<a href="/du-an/" class="st-projects">Thương hiệu đồng hành ' + arrow + '</a>');
  const copy = block('pu-hero-copy');
  const heroWrap = block('pu-wrap');
  if (!heroWrap.includes(copy) || !heroWrap.includes(atlas)) throw new Error('Unexpected homepage layout');
  // Use the same cover (including custom uploads) wherever an article appears.
  const posts = DomUtils.findAll(el => el.attribs.class === 'pu-post-link', dom.children);
  for (const link of posts.reverse()) {
    const slug = link.attribs.href?.match(/^\/blog\/([^/]+)\/$/)?.[1];
    const art = postCovers.get(slug);
    const frame = DomUtils.findOne(el => el.attribs.class === 'pu-post-cover', link.children);
    if (!art || !frame) continue;
    html = html.slice(0, frame.startIndex) + '<div class="pu-post-cover" aria-hidden="true">' +
      art + '</div>' + html.slice(frame.endIndex + 1);
  }
  return html.replace(trust, '')
    .replace(cinemaHeading, `<div class="pu-cinema-heading">
      <h3 id="pu-cinema-title">Khách tìm thấy bạn <em>thế nào?</em></h3>
      <p>3 phút · Không tiếng · Phụ đề tiếng Việt</p>
    </div>`)
    .replace(cinemaTopbar, '')
    .replace(cinemaNote, '')
    .replace(guide, guideWithTitles)
    .replace('Vì sao phải làm<br>marketing online?', homeFilm.title)
    .replace('Vì sao phải làm marketing online?', homeFilm.title)
    .replace(heroWrap, () => sections.intro.replace('<!-- ONMATE LOGOS -->', () => logos))
    .replace(mission, () => atlas + mission)
    .replace(quoteCopy, copy => copy.replace('</h2>',
      '</h2><p class="quote-guide">Chọn gói hoặc mô tả nhu cầu để ONMATE tư vấn phạm vi và chi phí.</p>'))
    .replace(quoteForm, form => form.replace(/<p class="lf-title">[^<]+<\/p>/, '<p class="lf-title">Thông tin liên hệ</p>'))
    .replace('<div class="pu-home-faq-list">', '<div class="pu-home-faq-list">' + sections.faq);
}

export function applyStudio(html, file, postCovers, sections) {
  if (file.startsWith('admin/')) return html;
  if (file === 'index.html') html = homepage(html, postCovers, sections);
  // Keep the service map links and the official mark over the new artwork.
  html = html.replace(/<img class="atlas-weave" [^>]+>/g, tag => tag
    .replaceAll('/identity/art/silk-orbit', '/studio/ink/core')
    .replaceAll('/identity/art/atlas-nocturne', '/studio/ink/core')
    .replaceAll('/identity/art/atlas-knot', '/studio/ink/connect')
    .replace('1536w', '1200w').replace('768w', '700w'));
  // These page-specific styles have no themed twin. Keep the shared stylesheet for every theme.
  html = html.replace(/<link rel="stylesheet" href="\/(?=orbital-interiors\/|journal-links\.css|ve-pow\/)/g,
    '<link data-identity rel="stylesheet" href="/');
  return html;
}
