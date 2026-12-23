import {escapeAttribute, escapeText} from 'entities';
import {parseDocument, DomUtils} from 'htmlparser2';
import {serviceCoverEdits} from './service-cover.mjs';
import {websiteEdits} from './website-service.mjs';
import {layoutEdits} from './identity-layout.mjs';
import {serviceMap} from './engraved-map.mjs';
import {serviceProcess} from './service-process.mjs';
import {topicPhoto, workPhoto} from './work-photos.mjs';
import {serviceDirectoryEdits} from './service-directory.mjs';
import {guidePanelEdits, diagnosticIndex} from './service-guide.mjs';
import {readingCopyEdit, topicName, topicDescription} from './reading-copy.mjs';
import {BOOT} from '../scripts/theme/head.mjs';

import {siteFooter} from '../scripts/footer/footer.mjs';
import {siteBrand} from '../scripts/brand/site-link.mjs';
import {leadSelect, leadServices} from '../scripts/lead-form.mjs';

const headings = {
  'index.html': {
    'pu-mission-title': 'Từ quảng cáo <em>đến chăm sóc khách hàng.</em>',
    'pu-explore-title': 'Các nhóm dịch vụ',
    'pu-process-title': 'Quy trình <em>hợp tác.</em>',
    'pu-blog-title': 'Bài viết mới',
    'pu-faq-title': 'Câu hỏi <em>thường gặp</em>',
    'pu-contact-title': 'Tư vấn <em>theo nhu cầu.</em>'
  },
  'du-an/index.html': {
    'page-title': 'Thương hiệu <em>đồng hành.</em>',
    'wall-title': 'Dự án theo lĩnh vực',
    'sheet-title': 'Bàn giao dự án'
  },
  'phan-mem/index.html': {'page-title': 'AI <em>Business OS</em>', 'done-title':'Ứng dụng theo công việc', 'sw-process-title':'Quy trình triển khai'},
  'blog/index.html': {'page-title':'Góc nhìn <em>ONMATE.</em>', 'lead-title':'Trao đổi với <em>ONMATE.</em>'},
  'lien-he/index.html': {'page-title': 'Liên hệ <em>ONMATE.</em>', 'form-title': 'Gửi yêu cầu tư vấn', 'chan-title':'Các kênh liên hệ'}
};

const serviceHeadings = new Map([
  ['ONMATE làm gì, và doanh nghiệp nhận lại được gì.', 'Quy trình và bàn giao'],
  ['Những câu hay được hỏi trước khi bắt đầu.', 'Câu hỏi thường gặp'],
  ['Kể điều bạn cần, bắt đầu từ đây.', 'Gửi yêu cầu tư vấn'],
  ['Chọn một phần việc để xem toàn bộ cách làm.', 'Hạng mục triển khai'],
  ['Chọn một loại để xem toàn bộ cách chạy.', 'Loại chiến dịch'],
  ['Chọn một kiểu để xem toàn bộ cách chạy.', 'Hình thức quảng cáo'],
  ['Những câu hỏi hay gặp.', 'Câu hỏi thường gặp'],
  ['Chọn theo vấn đề đang gặp.', 'Bạn cần giải quyết việc gì?'],
  ['Chọn theo việc đang lặp lại.', 'Việc nào cần tự động hóa?'],
  ['Năm bước, bước nào cũng có thứ để xem.', 'Quy trình triển khai'],
  ['Năm bước, bước nào cũng có chỗ để nhìn lại.', 'Quy trình triển khai'],
  ['Một lượt hiển thị chỉ là một điểm trên đường đi.', 'Từ lượt xem đến đơn hàng']
]);

const guideHeadings = {
  'muc-tieu': 'Mục tiêu chiến dịch',
  'hanh-trinh': 'Khách đã sẵn sàng mua chưa?',
  'doi-tuong': 'Cách chọn đối tượng',
  'nganh': 'Điều kiện theo ngành',
  'chi-phi': 'Các khoản chi phí',
  'dat-thau': 'Cách đặt giá thầu',
  'chi-so': 'Chỉ số hiệu quả',
  'cai-do': 'Thiết lập đo lường',
  'su-kien': 'Sự kiện và chuyển đổi',
  'tinh-huong': 'Website đang gặp vấn đề gì?',
  'thu-tu': 'Thứ tự ưu tiên',
  'lo-trinh': 'Lộ trình 12 tuần',
  'thoi-gian': 'Khi nào có thể đánh giá kết quả?',
  'phan-vai': 'Phân công và nguồn lực'
};

function serviceHeading(node, file) {
  const text = DomUtils.textContent(node).trim();
  const section = node.parent.parent;
  if (byClass(section, 'wrap') && section.parent.attribs?.id === 'campaigns' && text.startsWith('Chọn ')) {
    return serviceHeadings.get(text) || 'Hạng mục triển khai';
  }
  if (byClass(section, 'chap-head')) {
    const chapter = section.parent.attribs.id;
    if (file.split('/').length === 5 && guideHeadings[chapter]) return guideHeadings[chapter];
    if (chapter === 'faq') return 'Câu hỏi <em>thường gặp</em>';
    if (chapter === 'trien-khai' || chapter === 'cach-lam') return 'Quy trình <em>triển khai</em>';
  }
  if (text.endsWith('dịch vụ, mỗi dịch vụ một trang có minh họa.')) return 'Dịch vụ trong nhóm';
  if (text.startsWith('Dịch vụ ') && text.endsWith(' đi cùng.')) return 'Dịch vụ liên quan';
  if (text.endsWith(' đi qua sáu chặng.')) return 'Cách hoạt động';
  return serviceHeadings.get(text);
}

const redundantLabels = new Set([
  'pu-eyebrow','pu-post-cover-label','jr-art-label','ct-eyebrow','c2-kicker','sw-kicker','abx-hero-note'
]);
const byClass = (node, name) => node?.attribs?.class?.split(/\s+/).includes(name);
function bannerEdits(banner, html, preview) {
  const fields=banner.children.filter(child=>child.type==='tag');
  const title=fields.find(child=>child.name==='h3');
  const lead=fields.find(child=>byClass(child,'lead'));
  const sources=fields.find(child=>byClass(child,'sources'));
  if (!sources) return [];
  const raw=node=>html.slice(node.startIndex,node.endIndex+1);
  const copy=title?.children.length===1 && title.children[0].type==='text' && title.children[0];
  const titleParts=copy && copy.data.split(' — ');
  if (titleParts?.length===2 && lead && fields.indexOf(sources)>fields.indexOf(lead)) {
    const [original, description] = titleParts;
    const name = escapeText(topicName(original));
    const subtitle = name.match(/^(.+?) (\(.+\))$/);
    const label = subtitle ? subtitle[1]+' <em>'+subtitle[2]+'</em>' : name;

    const changes = [
      [copy.startIndex,copy.endIndex+1,label],
      [title.endIndex+1,title.endIndex+1,'<p class="guide-purpose">'+escapeText(topicDescription(description))+'</p>'],
      [lead.startIndex,lead.endIndex+1,''],
      [sources.startIndex,sources.endIndex+1,'<details class="guide-references"><summary>Chi tiết và nguồn</summary>'+raw(lead)+raw(sources)+'</details>']
    ];
    // Keep custom previews. Only omit a plain caption repeated in its own panel.
    if (preview && preview.children.length === 1 && preview.children[0].data === description) {
      changes.push([preview.startIndex, preview.endIndex + 1, '']);
    }
    return changes;
  }
  return [[sources.startIndex,sources.endIndex+1,'<details class="guide-references"><summary>Nguồn tham khảo</summary>'+raw(sources)+'</details>']];
}
function redundant(node, file) {
  if (!['p','span','div','small','b'].includes(node.name) || node.attribs.id) return false;
  if (DomUtils.findOne(e => ['a','button','input','label','time','video','img'].includes(e.name),node.children)) return false;
  const parent=node.parent;
  if (file === 'index.html') {
    if (node.name === 'small' && parent.parent.attribs?.['data-pu-film-part'] !== undefined) return true;
    if (node.name === 'p' && byClass(parent,'pu-cinema-bottom')) return true;
  }
  if (file === 'lien-he/index.html' && node.name === 'p' && (byClass(parent,'ct-section-head') || byClass(node,'ct-small-note'))) return true;
  if (file.startsWith('blog/') && byClass(parent, 'bm-lead-copy') && byClass(node, 'kicker')) return true;
  if (file === 'blog/index.html' && byClass(node,'jr-eyebrow')) return true;
  if (file.startsWith('dich-vu/')) {
    if (byClass(node,'chap-num') && byClass(parent,'chap-head') && byClass(parent.parent,'chap')) return true;
    if (byClass(node,'steps-hint') || (node.name === 'small' && byClass(parent.parent.parent,'steps-bar'))) return true;
    if (byClass(node,'lead') && byClass(parent,'sec-head') && byClass(parent.parent.parent,'eco')) return true;
    if (byClass(node,'kicker') && byClass(parent,'hero-copy') && DomUtils.textContent(node).trim() === 'DỊCH VỤ SEO') return true;
    if (/\b(?:\w+-)?hub-body\b/.test(parent.attribs?.class) && /\bhub-(tags|meta|num|go)\b/.test(node.attribs.class)) return true;
    if (/\bhub-route\b/.test(parent.attribs?.class) && /\b(?:hub-bar|op-ck-bar|hub-rt|op-ck-t)\b/.test(node.attribs.class)) return true;
  }
  if ([...redundantLabels].some(label=>byClass(node,label))) return true;
  if (byClass(parent,'hero-copy') && byClass(node,'kicker')) return /^ONMATE\s*[/·]/i.test(DomUtils.textContent(node).trim());
  if (byClass(node,'abx-label') && byClass(parent,'ab-hero-copy')) return true;
  if (byClass(node,'jr-eyebrow') && DomUtils.textContent(node).trim()==='ONMATE JOURNAL') return true;
  if (byClass(parent,'ct-masthead') && node.name==='span') return true;
  if (byClass(parent,'jr-masthead') && node.name==='span') return true;
  if (byClass(node,'sx-heading-note') || byClass(node,'sx-eyebrow')) return true;
  if (node.name === 'p' && ['pu-post-body','jr-card-body','jr-intro-note'].some(c=>byClass(parent,c))) return true;
  if (byClass(node,'pu-post-foot')) return true;
  if (byClass(node,'pick-guide') || byClass(node,'pick-num') && byClass(parent,'pick-body')) return true;
  if (byClass(node,'pn-tag') && byClass(parent,'panel-note')) return true;
  if (byClass(node,'kicker') && ['panel-banner','chap-title','sec-head','po-head'].some(c=>byClass(parent,c))) return true;
  if (byClass(parent,'pu-blog-intro') && node.name==='p') return true;
  if (byClass(node,'page-kicker') && byClass(parent,'film-hero')) return true;
  return false;
}


// Some six-question service templates split the list in half, putting the last
// question about scope under pricing. Move the tab boundary, retaining its IDs.
function faqScopeEdits(tabs, html) {
  const buttons = DomUtils.findAll(el => el.attribs.role === 'tab', tabs.children);
  const labels = buttons.map(el => DomUtils.textContent(el).trim().replace(/\d+$/, '').trim());
  if (labels.length !== 2 || labels[0] !== 'Phạm vi' || labels[1] !== 'Thời gian & chi phí') return [];
  const [scope, pricing] = DomUtils.findAll(el => byClass(el, 'faq'), tabs.children);
  if (!scope || !pricing) return [];
  const questions = pricing.children.filter(el => el.name === 'details');
  if (questions.length !== 3 || scope.children.filter(el => el.name === 'details').length !== 3) return [];
  const [first, second, third] = questions.map(el => el.children.find(child => child.name === 'summary'));
  if (!first || !second || !third) return [];
  const text = el => DomUtils.textContent(el).trim();
  if (/bao lâu|khi nào|chi phí/i.test(text(first)) || !/bao lâu/i.test(text(second)) || !/chi phí/i.test(text(third))) return [];
  const start = scope.endIndex + 1 - '</div>'.length;
  const end = questions[0].startIndex;
  const after = questions[0].endIndex + 1;
  const boundary = html.slice(start, end);
  if (!/^<\/div>\s*<\/div>\s*<div [^>]+>\s*<div class="faq">\s*$/.test(boundary)) return [];
  return [[start, end, ''], [after, after, boundary]];
}

// Chapter links already exist in the sticky navigation. Preserve old bookmarks
// and the next destination, including the alternative channels on cost pages.
function serviceNavigation(node, html) {
  if (node.attribs.href === '#tom-tat') return '';
  const isSummary = node.attribs.id === 'tom-tat';
  if (!isSummary && !byClass(node, 'lp-recap') && !byClass(node, 'next')) return;
  const raw = el => html.slice(el.startIndex, el.endIndex + 1);
  const next = byClass(node, 'next') ? node : DomUtils.findOne(el => byClass(el, 'next'), node.children);
  if (!next) return;
  const actions = DomUtils.findAll(el => el.name === 'a' && el.attribs.href, next.children);
  if (!actions.length) return;
  const links = actions.map(a => {
    const href = a.attribs.href;
    let label = DomUtils.textContent(a).replace(/\s*→\s*$/, '').replace(/^\d+\s+/, '').trim();
    if (href === '#lien-he') label = 'Tư vấn ngay';
    if (href.endsWith('/chon-phan-viec/')) label = 'Xác định ưu tiên SEO';
    if (href.endsWith('/chon-cach-chay/')) label = 'Chọn cách chạy';
    if (href.endsWith('/thoi-gian-hieu-qua/')) label = 'Xem thời gian và hiệu quả';
    if (href.endsWith('/chi-phi-hieu-qua/')) label = 'Xem chi phí và hiệu quả';
    return `<a href="${escapeAttribute(href)}">${escapeText(label)} <span aria-hidden="true">→</span></a>`;
  }).join('');
  const row = `<nav class="service-forward" aria-label="Tiếp tục tìm hiểu">${links}</nav>`;
  if (isSummary) return `<div id="tom-tat">${row}</div>`;
  if (byClass(node, 'next')) return row;
  const recap = DomUtils.findOne(el => byClass(el, 'recap'), node.children);
  if (!recap || !recap.children.some(el => el.attribs?.href?.startsWith('#'))) return;
  const extra = node.children.find(el => byClass(el,'wrap'))?.children
    .filter(el => el.type === 'tag' && el !== next && el !== recap && !byClass(el,'sec-head'))
    .map(raw).join('') || '';
  return `<div class="wrap chapter-exit">${row}${extra}</div>`;
}

// Edit exact source ranges so CMS markup, inline scripts, anchors and forms keep their original bytes.
export function applyIdentity(html,file) {
  const surface=file==='index.html'?'home':file==='404.html'?'missing':file.split('/')[0];
  const doc=parseDocument(html,{withStartIndices:true,withEndIndices:true});
  const edits=[];
  const panelDescriptions=new Map();
  const previews = new Map();
  const serviceSources = new Map();
  let sourcesEnd;
  const usedPlates = new Set();
  const walk=node=>{
    if (node.type!=='tag') return;
    // Prebuilt service pages and new pages use the same set of contact options.
    if (byClass(node, 'lf-select')) {
      const button = DomUtils.findOne(item => byClass(item, 'lf-sel'), node.children);
      const radios = DomUtils.findAll(item => item.name === 'input' && item.attribs.name === 'service', node.children);
      const selected = radios.find(item => 'checked' in item.attribs);
      const id = button?.attribs.id?.replace(/-svc-btn$/, '');
      if (id && radios.some(item => item.attribs.value === 'thuong-mai-dien-tu')) {
        const order = radios.map(item => item.attribs.value);
        const items = order.map(value => leadServices.find(item => item[0] === value)).filter(Boolean);
        items.push(...leadServices.filter(item => !order.includes(item[0])));
        edits.push([node.startIndex, node.endIndex + 1, leadSelect({id, items, checked: selected?.attribs.value})]);
        return;
      }
    }
    if (surface === 'dich-vu') {
      if (byClass(node, 'sc-faq-tabs')) edits.push(...faqScopeEdits(node, html));
      if (byClass(node, 'pick-desc') && byClass(node.parent, 'pick-body')) {
        previews.set(node.parent.parent.attribs['aria-controls'], node);
      }
      if ((node.name === 'strong' && byClass(node.parent, 'pick-body')) ||
          (node.name === 'b' && byClass(node.parent, 'rc2'))) {
        const copy = node.children[0];
        if (copy?.type === 'text' && topicName(copy.data) !== copy.data) {
          edits.push([copy.startIndex, copy.endIndex + 1, escapeText(topicName(copy.data))]);
        }
      }
      if (byClass(node, 'pick-art') && byClass(node.parent, 'pick')) {
        const photo = topicPhoto(file, node.parent.attribs['data-pick']);
        if (photo) {
          edits.push([node.startIndex, node.endIndex + 1, photo]);
          return;
        }
      }
      if (byClass(node, 'chap-head') && node.parent.children.some(child => byClass(child, 'sc-road'))) {
        edits.push([node.endIndex + 1, node.endIndex + 1, workPhoto(file, 'process')]);
      }
      if (node.name === 'details' && byClass(node.parent, 'faq') && Object.hasOwn(node.attribs, 'open')) {
        const end = html.indexOf('>', node.startIndex);
        const tag = html.slice(node.startIndex, end).replace(/\sopen(?:="[^"]*")?(?=\s|$)/, '');
        edits.push([node.startIndex, end, tag]);
      }
      if (node.name === 'em' && node.parent.attribs?.role === 'tab' &&
          byClass(node.parent.parent.parent, 'sc-faq-tabs') && /^\d+$/.test(DomUtils.textContent(node))) {
        edits.push([node.startIndex, node.endIndex + 1, '']);
        return;
      }
      if (byClass(node, 'sc-road')) {
        const steps = serviceProcess(node, file);
        if (steps) {
          edits.push([node.startIndex, node.endIndex + 1, steps]);
          return;
        }
      }
      if (byClass(node, 'sources') && byClass(node.parent, 'chap') &&
          node.parent.children.some(child => byClass(child, 'sc-road') || byClass(child, 'sc-faq') || byClass(child, 'wa-hub-route'))) {
        const links = node.children.filter(el => el.name === 'a' && el.attribs.href);
        if (!links.length) return;
        for (const link of links) serviceSources.set(link.attribs.href, html.slice(link.startIndex, link.endIndex + 1));
        sourcesEnd = node.endIndex + 1;
        edits.push([node.startIndex, sourcesEnd, '']);
        return;
      }
      const navigation = serviceNavigation(node, html);
      if (navigation !== undefined) {
        edits.push([node.startIndex, node.endIndex + 1, navigation]);
        return;
      }
    }
    if (surface === 'dich-vu' && (node.attribs.id === 'chuan-bi' || node.attribs.href === '#chuan-bi')) {
      edits.push([node.startIndex, node.endIndex + 1, '']);
      return;
    }
    if (surface==='dich-vu' && byClass(node,'panel-banner')) {
      edits.push(...bannerEdits(node,html,previews.get(node.parent.attribs.id)));
      const lead=node.children.find(child=>byClass(child,'lead'));
      if (lead) panelDescriptions.set(node.parent.attribs['data-panel'],DomUtils.textContent(lead).trim());
    }
    if (byClass(node.parent,'rc2') && node.name==='span' && node.children.length===1
        && node.children[0].type==='text' && !Object.keys(node.attribs).length
        && node.children[0].data.trim()===panelDescriptions.get(node.parent.attribs['data-pick'])) {
      edits.push([node.startIndex,node.endIndex+1,'']); return;
    }
    if (node.name==='form' && Object.hasOwn(node.attribs,'data-lead-form')) {
      const fields=node.children.filter(child=>child.type==='tag');
      const message=fields.find(child=>byClass(child,'lf-wide') && DomUtils.findOne(el=>el.name==='textarea',child.children));
      const budget=message && fields[fields.indexOf(message)+1];
      if (budget?.name==='fieldset' && DomUtils.findOne(el=>el.attribs.name==='budget',budget.children)
          && !DomUtils.findOne(el=>Object.hasOwn(el.attribs,'required'),[message,budget])) {
        edits.push([message.startIndex,message.startIndex,'<details class="lf-optional"><summary>Thêm lời nhắn hoặc ngân sách</summary>'],
          [budget.endIndex+1,budget.endIndex+1,'</details>']);
      }
    }
    if (byClass(node,'diag-list') && surface==='dich-vu') {
      const index = diagnosticIndex(node, html);
      if (index) { edits.push([node.startIndex,node.endIndex+1,index]); return; }
    }
    if (surface === 'dich-vu' && node.name === 'a' && byClass(node,'btn-ghost') &&
        byClass(node.parent,'ctas') && byClass(node.parent.parent,'hero-copy')) {
      const href = node.attribs.href === '/lien-he/' ? '/lien-he/?service=' + file.split('/')[1] + '#bieu-mau' : node.attribs.href;
      edits.push([node.startIndex, node.endIndex + 1,
        '<a class="btn btn-ghost" href="' + escapeAttribute(href) + '">Tư vấn ngay <span aria-hidden="true">→</span></a>']);
      return;
    }
    if (surface === 'dich-vu' && node.name === 'a' && byClass(node,'btn-cyan') &&
        byClass(node.parent,'ctas') && byClass(node.parent.parent,'hero-copy')) {
      const labels = {'#campaigns':'Xem hạng mục', '#dich-vu':'Xem dịch vụ'};
      const action = labels[node.attribs.href];
      if (action) {
        edits.push([html.indexOf('>',node.startIndex)+1,html.lastIndexOf('</',node.endIndex),
          action+' <span aria-hidden="true">↓</span>']);
        return;
      }
    }
    if (surface === 'dich-vu' && node.name === 'a' && byClass(node.parent,'panel-toc') &&
        !node.parent.parent.attribs['data-panel'] && node.children.length === 1 && node.children[0].type === 'text') {
      const copy = node.children[0];
      const label = html.slice(copy.startIndex, copy.endIndex + 1);
      if (/^\d+\s/.test(label)) edits.push([copy.startIndex, copy.endIndex + 1, label.replace(/^\d+\s+/, '')]);
    }
    if (surface === 'dich-vu' && node.attribs.id === 'recap' && node.name === 'section') {
      const wrap = node.children.find(el => byClass(el, 'wrap'));
      const head = wrap?.children.find(el => byClass(el, 'sec-head'));
      const recap = wrap?.children.find(el => byClass(el, 'recap'));
      if (head && recap && recap.children.some(el => el.name === 'button' && el.attribs['data-pick'])) {
        edits.push([head.startIndex, head.endIndex + 1, '<details class="service-review"><summary>Danh sách hạng mục</summary>'],
          [recap.endIndex + 1, recap.endIndex + 1, '</details>']);
      }
    }
    if (file === 'phan-mem/index.html' && byClass(node, 'sx-footnote') && DomUtils.textContent(node).includes('Các tên ứng dụng thuộc định hướng')) {
      edits.push([node.startIndex, node.endIndex + 1, '<p class="sx-footnote">ONMATE xác nhận tính năng, thời điểm triển khai và chi phí theo nhu cầu của bạn.</p>']);
      return;
    }
    const copyEdit = readingCopyEdit(node, file);
    if (copyEdit) { edits.push(copyEdit); return; }
    if (file==='dich-vu/index.html' && byClass(node,'film-hero')) return;
    if (file==='index.html' && byClass(node,'pu-hero-copy')) {
      edits.push([node.endIndex+1,node.endIndex+1,serviceMap()]);
    }
    if (byClass(node,'panel') && node.attribs['data-panel']) edits.push(...guidePanelEdits(node,html,file,usedPlates));
    const title = /^h[123]$/.test(node.name);
    const serviceTitle = surface==='dich-vu' && (byClass(node.parent,'sec-head') || byClass(node.parent,'chap-title')) && title;
    const replacement=headings[file]?.[node.attribs.id]
      || (surface==='blog' && node.attribs.id==='lead-title' && 'Trao đổi với <em>ONMATE.</em>')
      || (serviceTitle && serviceHeading(node, file));
    if (replacement && title) {
      const from=html.indexOf('>',node.startIndex)+1;
      const end=html.lastIndexOf('</',node.endIndex);
      edits.push([from,end,replacement]);return;
    }
    if (surface === 'dich-vu' && byClass(node,'lead') && byClass(node.parent,'hero-copy') &&
        node.parent.children.some(el => byClass(el,'hero-sub'))) {
      const label = file.split('/').length > 4 ? 'Chi tiết hướng dẫn' : 'Phạm vi công việc';
      const update = node.children.find(child => byClass(child,'cg-upd'));
      const content = node.children.filter(child => child !== update).map(child => html.slice(child.startIndex,child.endIndex+1)).join('');
      const note = update ? html.slice(update.startIndex,update.endIndex+1) : '';
      const compact = '<details class="service-scope"><summary>'+label+'</summary>'+html.slice(node.startIndex,html.indexOf('>',node.startIndex)+1)+content+'</p></details>'+note;
      edits.push([node.startIndex,node.endIndex+1,compact]);
      return;
    }
    if(redundant(node, file)){edits.push([node.startIndex,node.endIndex+1,'']);return;}
    for(const child of node.children) walk(child);
  };
  const main=DomUtils.findOne(n=>n.name==='main',doc.children);
  if (main && file.startsWith('dich-vu/website-landing-page/')) edits.push(...websiteEdits(doc, main, file, html));
  if(main){walk(main);edits.push(...layoutEdits(main,file,html));}
  if (serviceSources.size) {
    const sources = [...serviceSources.values()].join('');
    edits.push([sourcesEnd, sourcesEnd,
      '<details class="guide-references step-sources"><summary>Tài liệu tham khảo</summary><div class="sources">' + sources + '</div></details>']);
  }
  if(main && surface==='missing') {
    const start=html.indexOf('>',main.startIndex)+1;
    edits.push([start,start,siteBrand('/').replace('class="brand"','class="error-brand"')]);
  }
  if(surface==='admin') {
    const brand=DomUtils.findOne(n=>n.name==='a' && byClass(n,'brand'),doc.children);
    if(brand) {
      const word=brand.children.find(n=>n.type==='text' && n.data.trim()==='ONMATE');
      if(word) edits.push([word.startIndex,word.endIndex+1,'<img src="/assets/brand/onmate-logo-on-light.svg" width="500" height="100" alt="ONMATE">']);
    }
  }
  if (main && surface === 'dich-vu' && file !== 'dich-vu/index.html') {
    const cover = serviceCoverEdits(main, file, html);
    if (cover.length) {
      edits.push(...cover);
      const decorations = DomUtils.findAll(el => {
        if (byClass(el, 'ga-sky')) return true;
        if (el.name === 'link') return /^\/(?:orbital-interiors\/|(?:nebula|onmate-interiors|onmate-depth)\.css\b)/.test(el.attribs.href);
        return el.name === 'script' && /^\/(?:nebula|onmate-interiors)\.js\b/.test(el.attribs.src);
      }, doc.children);
      for (const node of decorations) edits.push([node.startIndex, node.endIndex + 1, '']);
    }
  }
  if(main && file==='dich-vu/index.html') edits.push(...serviceDirectoryEdits(main));
  const header=DomUtils.findOne(node=>node.name==='header' && byClass(node,'pow-header'),doc.children);
  const headerBrand=header && DomUtils.findOne(node=>node.name==='a' && byClass(node,'brand'),header.children);
  if(headerBrand) edits.push([headerBrand.startIndex,headerBrand.endIndex+1,siteBrand(headerBrand.attribs.href)]);
  const footer=DomUtils.findOne(n=>n.name==='footer' && byClass(n,'site-footer'),doc.children);
  if(footer && footer.attribs.id!=='lien-he-onmate'){
    const brand=DomUtils.findOne(n=>n.name==='a' && byClass(n,'brand-mini'),footer.children);
    const current=file==='index.html' ? '/' : '/'+file.replace(/\/index\.html$/, '/');
    edits.push([footer.startIndex,footer.endIndex+1,siteFooter({current,brandHref:brand?.attribs.href})]);
  }
  // A whole-section replacement owns its descendants. Keep insertions on its outer edges.
  edits.sort(([a,b],[c,d]) => a-c || (a===b || c===d ? b-d : d-b));
  const parts=[];
  let cursor=0;
  for(const [from,to,value] of edits) {
    if(from<cursor) continue;
    parts.push(html.slice(cursor,from),value);
    cursor=to;
  }
  html=parts.join('')+html.slice(cursor);
  const css=['tokens','shared','pages','examples','home','finish','editorial','guide','footer'].map(name=>
    '<link rel="stylesheet" data-identity href="/identity/'+name+'.css">').join('');
  const directoryStyle=file==='dich-vu/index.html'?'<link rel="stylesheet" data-identity href="/identity/directory.css">':'';
  const module=surface==='admin'?'':'<script type="module" src="/identity/site.js"></script>';
  return html.replace(/<html\b/,'<html id="onmate-identity" data-surface="'+surface+'"')
    .replace(/<script data-theme-boot>[\s\S]*?<\/script>/,()=>'<script data-theme-boot>'+BOOT+'</script>')
    .replace('/onmate-favicon.svg?v=14','/onmate-favicon.svg?v=16')
    .replace('</head>',css+directoryStyle+'<link rel="stylesheet" data-identity href="/identity/system.css"><link rel="stylesheet" data-identity href="/identity/atlas.css">'+module+'</head>');
}
