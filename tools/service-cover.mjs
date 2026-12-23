import {workPhoto} from './work-photos.mjs';
import {landingPreview} from './website-service.mjs';
import {DomUtils} from 'htmlparser2';
import {escapeText} from 'entities';
import {services} from '../site/navigation-data.js';

const chapters = {
  'chon-cach-chay': 'Chọn <em>cách chạy.</em>',
  'chi-phi-hieu-qua': 'Chi phí &amp; <em>hiệu quả.</em>',
  'chon-phan-viec': 'Chọn <em>phần việc.</em>',
  'thoi-gian-hieu-qua': 'Thời gian &amp; <em>hiệu quả.</em>'
};

const hasClass = (node, key) => node.attribs?.class?.split(/\s+/).includes(key);

// Start on the deliverable described in the introduction, keeping all steps available.
const sampleSteps = {
  'quang-cao-da-kenh/google-ads': 3,
  'quang-cao-da-kenh/youtube-ads': 4,
  'thuong-mai-dien-tu/website-ban-hang': 3,
  'website-landing-page/website-ban-hang': 3,
  'website-landing-page/website-doanh-nghiep': 2,
  'ai-tu-dong-hoa/ai-customer-care': 3,
  'ai-tu-dong-hoa/tu-dong-hoa-bao-cao': 3,
  'ai-tu-dong-hoa/crm-automation': 3,
  'social-media/content-plan': 2,
  'social-media/lich-dang-noi-dung': 2,
  'du-lieu-phan-tich/dashboard': 3,
  'du-lieu-phan-tich/conversion-tracking': 4,
  'seo/seo-audit': 4,
  'crm-quan-ly-khach-hang/tu-van-chon-crm': 2
};

// Emit one complete cover before first paint, including when JS or sample data is unavailable.
export function serviceCoverEdits(main, file, html) {
  const [, groupSlug, serviceSlug, chapterSlug] = file.split('/');
  const group = services.find(item => item.slug === groupSlug);
  if (!group) return [];
  const groupPage = serviceSlug === 'index.html';
  const service = groupPage ? group.children[0] : group.children.find(item => item.slug === serviceSlug);
  if (!service) return [];
  const hero = main.children.find(el => hasClass(el, 'service-cover') || hasClass(el, 'ga-hero'));
  const frame = hero?.children.find(el => hasClass(el, 'flow-frame') || hasClass(el, 'hero-inner'));
  const copy = frame?.children.find(el => hasClass(el, 'hero-copy'));
  if (!copy) return [];
  const opening = node => html.indexOf('>', node.startIndex) + 1;
  const edits = [];
  if (hasClass(hero, 'ga-hero')) {
    edits.push([hero.startIndex, opening(hero), '<section class="service-cover">'],
      [frame.startIndex, opening(frame), '<div class="flow-frame has-work">']);
  }
  let step = sampleSteps[groupSlug + '/' + service.slug] ?? 1;
  if (groupPage) step = step === 3 ? 1 : 3;
  if (chapterSlug === 'chon-cach-chay') step = service.slug === 'google-ads' ? 4 : 2;
  if (chapterSlug === 'chon-phan-viec') step = 2;
  if (chapterSlug === 'thoi-gian-hieu-qua') step = 4;
  const name = escapeText(service.title);
  const isLanding = groupSlug === 'website-landing-page' && serviceSlug === 'landing-page';
  const link = groupPage ? `<a href="${service.href}" aria-label="Chi tiết dịch vụ ${name}">Chi tiết dịch vụ ↗</a>` : '';
  const sample = `<figcaption>
    <button type="button" class="sample-trigger"${isLanding ? ' id="landing-example"' : ''} data-initial-step="${step}" aria-expanded="false" hidden>
      <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M10 9v11"/></svg>
      <span>Xem mẫu ${name}</span>
    </button>${link}
  </figcaption>`;
  const content = `<figure class="service-visual">
    <div class="service-scene">${isLanding ? landingPreview() : workPhoto(file, 'cover')}</div>
    ${sample}
  </figure>`;
  const stage = frame.children.find(el => hasClass(el, 'hero-stage'));
  const at = stage?.startIndex ?? copy.endIndex + 1;
  edits.push([at, stage ? stage.endIndex + 1 : at, content]);

  const title = copy.children.find(el => el.name === 'h1');
  const chapter = chapters[chapterSlug];
  if (title && chapter) {
    const heading = chapter.replace(/<\/?em>/g,'').replace('&amp;', '&').replace(/\.$/,'');
    if (DomUtils.textContent(title).trim() === heading) {
      edits.push([opening(title), html.lastIndexOf('</',title.endIndex), chapter]);
    }
    const trail = copy.children.find(el => hasClass(el, 'crumbs'));
    const current = trail?.children.find(el => el.attribs?.['aria-current'] === 'page');
    if (current && !trail.children.some(el => el.attribs?.href === service.href)) {
      edits.push([current.startIndex, current.endIndex + 1, `<a href="${service.href}">${name}</a>`]);
    }
  }
  return edits;
}
