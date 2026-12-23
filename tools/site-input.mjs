// Source adapters for CMS content, service navigation and form choices.
import {ico, crumbs, navGroup, serviceBySlug, dateVi} from '../scripts/pages/lib.mjs';
import {articles} from '../scripts/pages/data-articles.mjs';
import {readingMinutes, accentOf, fold, categories} from '../scripts/pages/article-meta.mjs';
import {brandLink} from '../scripts/brand/logo.mjs';
import {siteFooter} from '../scripts/footer/footer.mjs';
import {THEME_HEAD} from '../scripts/theme/head.mjs';
import {leadForm, leadServices, channelRow, LEAD_FORM_CSS, LEAD_FORM_JS} from '../scripts/lead-form.mjs';
import {articleMetadata} from './seo.mjs';
import {offeredServices, mainNavigation} from '../site/navigation-data.js';
import {assistantLane, lanes, plans} from '../studio/plans.js';

function articleData(article) {
  const service = article.categoryId === 'thuong-mai-dien-tu' ? 'website-landing-page' : article.categoryId;
  const group = serviceBySlug[service];
  const nav = navGroup(service);
  return {
    slug:article.slug, title:article.title, excerpt:article.excerpt, date:article.date,
    category:article.category, categoryId:article.categoryId, image:article.image, coverAlt:article.coverAlt,
    renderedSections:article.renderedSections, dateVi:dateVi(article.date), minutes:readingMinutes(article),
    accent:accentOf(article), metadata:articleMetadata(article), serviceTitle:nav?.title || article.category,
    serviceHeadline:group?.headline || article.category, scope:group?.scope.slice(0,3) || [],
    serviceHref:nav?.href || article.service, form:leadForm({id:'bl',service,source:'bai-viet'}),
    formAccent:accentOf({categoryId:service}),
    crumbs:crumbs([['Trang chủ', '/'], ['Blog', '/blog/'], [article.title]]),
    search:fold([article.title, article.excerpt, article.category, article.serviceName].join(' '))
  };
}

const icons = Object.fromEntries(['chat','check','arrow','cal','clock','book','info','search','layers'].map(name => [name,ico(name)]));
icons.down = ico('arrow', 'pkg-down');
process.stdout.write(JSON.stringify({
  home:{
    lanes, assistant:assistantLane.keys[0],
    serviceCount:offeredServices.reduce((count, group)=>count + group.children.length, 0),
    choices:lanes[0].keys.map(href=>({href,label:plans.get(href).label}))
  },
  services:leadServices.map(([id]) => id),
  navigation:{links:mainNavigation, groups:offeredServices},
  icons, categories, articles:articles.map(articleData),
  crumbs:crumbs([['Trang chủ','/#gateway'],['Blog']]),
  form:leadForm({id:'bl',service:'',source:'blog'}),
  channels:channelRow({label:'Hoặc nhắn trực tiếp'}),
  layout:{
    brand:brandLink('/#gateway'), theme:THEME_HEAD, footer:siteFooter(),
    packagesFooter:siteFooter({current:'/tron-goi/'}), blogFooter:siteFooter({current:'/blog/'}),
    formCss:LEAD_FORM_CSS, formJs:LEAD_FORM_JS
  }
}));
