import {servicePlate} from './ink-plates.mjs';
import {DomUtils} from 'htmlparser2';
import {escapeAttribute, escapeText} from 'entities';

const hasClass = (element, name) => element?.attribs?.class?.split(/\s+/).includes(name);
const tags = node => node.children.filter(child => child.type === 'tag');
const text = node => DomUtils.textContent(node).trim();
const plainTitles = new Map([
  ['Hướng đi và cách đọc khi có vấn đề.', 'Bạn muốn <em>làm gì?</em>'],
  ['Cách xử lý các tình huống thường gặp.', 'Bạn đang gặp <em>tình huống nào?</em>'],
  ['Kết quả chỉ đọc được khi đã đo.', 'Đo lường kết quả']
]);

// Qualitative examples carry the remedy in a table cell. Their paragraph describes the symptom.
function caseRow(row, html) {
  if (!hasClass(row, 'diag-row')) return null;
  const part = (root, name) => DomUtils.findOne(el => hasClass(el, name), root.children);
  const raw = node => html.slice(node.startIndex, node.endIndex + 1);
  const inside = node => node.children.map(raw).join('');
  const report = part(row, 'diag-report');
  const top = report && part(report, 'v-report-top');
  const title = top && tags(top).find(el => el.name === 'b');
  const check = part(row, 'diag-check');
  const note = check && tags(check).find(el => el.name === 'p');
  const more = check && part(check, 'v-more-body');
  if (!title || !note || DomUtils.findOne(el => el.attribs.id || ['a','input','button','select','textarea'].includes(el.name), row.children)) return null;
  const body = DomUtils.findOne(el => el.name === 'tbody', report.children);
  if (!body || !tags(body).length) return null;
  const fields = tags(body).map(tr => tags(tr));
  if (fields.some(cells => cells.length !== 2 || cells.some(cell => cell.name !== 'td'))) return null;
  const remedy = fields.find(([key]) => text(key) === 'Việc cần làm');
  const value = cell => {
    const chip = tags(cell).find(el => hasClass(el, 'v-chip'));
    return chip && cell.children.length === 1 ? inside(chip) : inside(cell);
  };
  const facts = fields.filter(field => field !== remedy).map(([key, cell]) =>
    `<div><dt>${inside(key)}</dt><dd>${value(cell)}</dd></div>`).join('');
  return `<details class="case-item"><summary><strong>${inside(title)}</strong><span class="case-action">${remedy ? value(remedy[1]) : inside(note)}</span></summary>
    <div class="case-evidence"><span class="case-caption">Ví dụ minh họa</span><dl>${facts}</dl>${remedy ? raw(note) : ''}${more ? inside(more) : ''}</div></details>`;
}

export function diagnosticIndex(list, html) {
  const rows = tags(list).map(row => caseRow(row, html));
  if (!rows.length || rows.includes(null)) return null;
  const chapter = list.parent?.parent;
  const chapterId = hasClass(chapter, 'chap') && chapter.attribs.id;
  const anchor = chapterId && /^[\w-]+$/.test(chapterId) ? ` id="${chapterId}-chan-doan"` : '';
  return `<div class="case-index"${anchor}><h4>Khi nào cần <em>điều chỉnh?</em></h4><div class="case-list">${rows.join('')}</div></div>`;
}

const campaigns = {
  'google-ads': {search:'lens', pmax:'prism', shopping:'parcel', demand:'iris', video:'ribbon', app:'layers'},
  'facebook-ads': {feed:'hummingbird', stories:'ribbon', carousel:'layers', messaging:'connect', leadform:'quill', catalog:'parcel'}
};

const topics = [
  [/video|reels|shorts|phim/i, 'ribbon'],
  [/đo lường|báo cáo|chỉ số|phân tích|so sánh/i, 'prism'],
  [/giỏ hàng|sản phẩm|đơn hàng|gian hàng/i, 'parcel'],
  [/lịch|thời gian|ngân sách|chi phí|thời hạn/i, 'hourglass'],
  [/tìm kiếm|từ khóa|kiểm tra|rà soát|truy vấn/i, 'lens'],
  [/tin nhắn|hội thoại|phản hồi|bình luận|câu hỏi|chatbot/i, 'voices'],
  [/đồng bộ|tích hợp|kết nối|liên kết/i, 'bridge'],
  [/phân công|bàn giao|phối hợp|khách hàng/i, 'connect'],
  [/danh mục|giao diện|biểu mẫu|trang đích|website|bảng/i, 'layers'],
  [/nội dung|kịch bản|viết|thông điệp/i, 'quill'],
  [/tự động|kiến thức|AI Agent/i, 'synapse'],
  [/tăng trưởng|phát triển/i, 'tree'],
  [/hình ảnh|hiển thị|người xem/i, 'iris'],
  [/tiếp cận|phân phối|gửi|quảng cáo/i, 'flight'],
  [/mục tiêu|kế hoạch|định hướng/i, 'compass']
];

function guidePlate(file, campaign, title, used) {
  const [, group, service] = file.split('/');
  const preferred = campaigns[service]?.[campaign];
  const matches = topics.filter(([pattern]) => pattern.test(title)).map(([, art]) => art);
  const collection = servicePlate('dich-vu/' + group + '/index.html');
  const options = [preferred, ...matches, collection, 'compass', 'lens', 'layers', 'connect', 'core', 'prism', 'iris', 'flight'];
  used.add(servicePlate(file));
  const plate = options.find(art => art && !used.has(art)) || collection;
  used.add(plate);
  return plate;
}

const guideLabels = {
  look: 'Xem mẫu',
  how: 'Quy trình',
  files: 'Chuẩn bị',
  measure: 'Đo lường',
  paths: 'Tình huống'
};

const scenarioTopics = [
  [/thảo luận|nhắn|hỏi|trả lời|phản hồi|hội thoại|chat|gọi lại/i, 'dialogue'],
  [/hướng dẫn|tra cứu|tài liệu|quy định|quy tắc|đã duyệt|kiến thức|bài viết/i, 'book'],
  [/bài đăng|viết|văn bản|dàn ý|soạn|biên tập|từ ngữ/i, 'quill'],
  [/nhân viên|phụ trách|giao việc|bàn giao|chuyển người|phối hợp|tiếp nhận/i, 'connect'],
  [/đợi|bỏ sót|thời điểm|bao lâu|quá hạn|lịch|chậm|hẹn/i, 'hourglass'],
  [/sản phẩm|đơn hàng|giỏ hàng|đặt mua|giao hàng|kho hàng/i, 'parcel'],
  [/xác nhận|báo giá|email|gửi thư|thông báo/i, 'envelope'],
  [/tăng |phát triển|mở rộng|nuôi dưỡng/i, 'tree'],
  [/hiển thị|xem|ảnh|hiện diện|nhận diện/i, 'iris'],
  [/nguồn|tìm |rà |lỗi|thiếu|kiểm tra|kiểm chứng/i, 'lens'],
  [/trợ lý|tự động|AI\b|dữ liệu/i, 'synapse'],
  [/nhóm khách|cộng đồng|nhiều kênh|chiến dịch/i, 'swarm'],
  [/tốc độ|nhanh|tối ưu/i, 'hummingbird']
];

// Prefer the subject of the heading over terms used in the instructions.
function scenarioArt(row, used) {
  const title = tags(row).find(node => node.name === 'h4');
  const preferred = row.attribs['data-ink'];
  const candidates = [text(title || row), tags(row).map(text).join(' ')].flatMap(copy =>
    [...scenarioTopics, ...topics].filter(([pattern]) => pattern.test(copy)).map(([, plate]) => plate));
  if (/^[a-z-]+$/.test(preferred || '')) candidates.unshift(preferred);
  const plate = [...candidates, 'compass', 'lens', 'layers', 'quill', 'bridge', 'voices', 'tree', 'flight']
    .find(name => !used.has(name));
  if (!plate) return '';
  used.add(plate);
  return `<img class="path-ink" src="/studio/ink/${plate}.webp" alt="" loading="lazy" decoding="async">`;
}

// A short "Bắt đầu từ..." hint often names an object without saying what to do.
// Use the actual opening actions, leaving the complete ordered procedure intact.
function firstActions(intro, steps) {
  if (!/^Bắt đầu từ [^,.;:!?]{1,34}\.$/u.test(text(intro))) return;
  const [first, second] = tags(steps).map(text);
  if (!first || !/^\p{Lu}\p{Ll}/u.test(second || '') || /[.!?]$/.test(first)) return;
  return first + ', rồi ' + second[0].toLocaleLowerCase('vi') + second.slice(1) + '.';
}

function scenarioEdits(section, html, used) {
  const edits = [];
  const raw = node => html.slice(node.startIndex, node.endIndex + 1);
  const replace = (node, value) => edits.push([node.startIndex, node.endIndex + 1, value]);
  const lead = DomUtils.findOne(node => hasClass(node, 'lead'), section.children);
  // Sample figures are already identified inside each expandable example.
  if (lead && text(lead) === 'Số trong bảng là số mẫu để minh họa cách đọc, không phải kết quả dự kiến.') replace(lead, '');

  for (const row of DomUtils.findAll(node => hasClass(node, 'path-card'), section.children)) {
    const children = tags(row);
    const chart = children.find(node => hasClass(node, 'path-chart'));
    const number = children.find(node => hasClass(node, 'path-n'));
    const title = children.find(node => node.name === 'h4');
    if (chart) replace(chart, '');
    if (number) replace(number, scenarioArt(row, used));

    const steps = children.find(node => hasClass(node, 'sa-steps'));
    const note = children.find(node => hasClass(node, 'wb-more'));
    const body = note && tags(note).find(node => hasClass(node, 'v-more-body'));
    if (!title || (!steps && !body)) continue;
    const intro = children.find(node => node.name === 'p');
    if (steps && intro && intro.children.length === 1 && intro.children[0].type === 'text') {
      const actions = firstActions(intro, steps);
      if (actions) replace(intro.children[0], escapeText(actions));
    }
    const label = steps ? 'Xem các bước' : row.attribs['data-note-label'] || 'Xem lưu ý';
    const name = escapeAttribute(label + ' · ' + text(title));
    const extras = body ? body.children.map(raw).join('') : '';
    const disclosure = `<details class="path-more"><summary aria-label="${name}">${escapeText(label)}</summary>${steps ? raw(steps) : ''}${extras}</details>`;
    if (steps && body) replace(note, '');
    replace(steps || note, disclosure);
  }
  return edits;
}

// These examples follow the customer's action through to the sales team's result.
const measurementQuestions = {
  'google-ads': {
    search: 'Sau khi bấm gọi, nhắn tin hoặc gửi biểu mẫu, có bao nhiêu khách thực sự cần tư vấn?',
    pmax: 'Những yêu cầu nào đã thành đơn và mang về bao nhiêu doanh thu?',
    shopping: 'Khách đã xem sản phẩm nào và thanh toán bao nhiêu cho đơn hàng?',
    demand: 'Sau khi xem quảng cáo, khách có vào trang sản phẩm và để lại thông tin không?',
    video: 'Bao nhiêu người xem video đã ghé website và liên hệ?',
    app: 'Khách đã mở ứng dụng, đăng ký hay mua hàng sau khi cài đặt?'
  },
  'facebook-ads': {
    feed: 'Bao nhiêu lượt xem sản phẩm dẫn đến thêm vào giỏ và mua hàng?',
    stories: 'Sau khi xem tin, khách có nhắn hỏi hay đặt mua không?',
    carousel: 'Mẫu sản phẩm nào trong loạt ảnh khiến khách muốn xem thêm?',
    messaging: 'Trong số khách nhắn tin, bao nhiêu người đã được tư vấn và đặt hàng?',
    leadform: 'Ai đã để lại số điện thoại và ai cần được gọi lại?',
    catalog: 'Sản phẩm nào khách xem trong danh mục rồi đặt mua trên website?'
  },
  'tiktok-ads': {
    infeed: 'Sau khi xem video, khách có mở trang sản phẩm và mua hàng không?',
    spark: 'Ngoài lượt thích, bài đăng mang về bao nhiêu khách hỏi mua?',
    lead: 'Bao nhiêu người gửi thông tin có nhu cầu phù hợp sau khi gọi lại?',
    shop: 'Khách đã đặt những đơn nào trên TikTok Shop và đơn nào đã giao?',
    search: 'Khách tìm sản phẩm trên TikTok có vào cửa hàng và đặt mua không?',
    brand: 'Sau khi xem video, có bao nhiêu người tìm hiểu thêm về thương hiệu?'
  },
  'zalo-ads': {
    oa: 'Bao nhiêu người quan tâm trang Zalo đã nhắn tin để được tư vấn?',
    web: 'Khách từ Zalo đã làm gì sau khi mở website?',
    form: 'Trong số người gửi biểu mẫu, đội tư vấn đã gọi được cho ai?',
    msg: 'Cuộc trò chuyện nào dẫn tới đơn hàng?',
    commerce: 'Bao nhiêu đơn đã giao và bao nhiêu đơn bị hủy hoặc trả lại?',
    media: 'Sau khi xem nội dung, khách có nhắn tin hay mở trang bán hàng không?'
  },
  'chatgpt-ads': {
    card: 'Sau khi nhấp vào quảng cáo, khách có để lại thông tin trên website không?',
    pair: 'Mẫu quảng cáo nào đưa nhiều khách có nhu cầu đến đội tư vấn hơn?',
    product: 'Sản phẩm nào được khách xem và đặt mua?',
    carousel: 'Khách xem mẫu nào, thêm gì vào giỏ và có hoàn tất thanh toán không?',
    conv: 'Bao nhiêu người đã đăng ký thành công trên website?',
    agent: 'Nếu chưa có báo cáo riêng, bạn có thể kiểm tra những liên hệ nào trên website?'
  }
};

const actionNames = new Map(Object.entries({
  click_call: 'Bấm gọi', click_zalo: 'Mở Zalo', click_messenger: 'Mở Messenger',
  form_submit: 'Gửi biểu mẫu', page_view: 'Xem trang', page_viewed: 'Xem trang',
  view_item: 'Xem sản phẩm', view_item_list: 'Xem danh sách', video_view: 'Xem video',
  click_store: 'Mở cửa hàng', first_open: 'Mở lần đầu', lead_created: 'Để lại thông tin',
  registration_completed: 'Đăng ký xong', items_added: 'Thêm vào giỏ',
  checkout_started: 'Vào thanh toán', order_created: 'Tạo đơn', Clicks: 'Lượt nhấp',
  ViewContent: 'Xem nội dung', AddToCart: 'Thêm vào giỏ', Purchase: 'Mua hàng',
  Contact: 'Liên hệ', Lead: 'Để lại thông tin', 'Sự kiện': 'Hành động',
  'Sự kiện ví dụ': 'Hành động mẫu', 'Sự kiện ghi nhận': 'Đã ghi nhận', 'Gửi form': 'Gửi biểu mẫu'
}));

function measurementEdits(section, file, replace) {
  const children = tags(section);
  const notes = children.find(node => hasClass(node, 'notes'));
  if (notes && tags(notes).every(node => hasClass(node, 'note-card'))) replace(notes);
  const demo = children.find(node => hasClass(node, 'meas'));
  const key = children.find(node => hasClass(node, 'key-pt'));
  const title = DomUtils.findOne(node => hasClass(node, 'chap-title'), children);
  // The other services already have a one-line explanation above the sample report.
  if (!demo) {
    if (key && title && tags(title).some(el => el.name === 'p' && text(el))) replace(key);
    return;
  }
  const footnote = children.find(node => hasClass(node, 'act-note'));
  if (footnote) replace(footnote);
  const question = measurementQuestions[file.split('/')[2]]?.[section.attribs.id.slice('ch-measure-'.length)];
  if (key && question) replace(key, '<p class="measure-question">' + escapeText(question) + '</p>');
  // Translate only visible copy. The demo uses data attributes to match buttons to rows.
  for (const el of DomUtils.findAll(node => node.children.length === 1 && node.children[0].type === 'text', demo.children)) {
    const label = actionNames.get(text(el));
    if (label) replace(el.children[0], label);
    if (hasClass(el.parent, 'meas-cap')) replace(el.children[0], 'Chọn một thao tác ở bước 1 để xem báo cáo mẫu thay đổi.');
  }
}

// Service pages are prebuilt HTML. Only change the presentation inside matching guide panels.
export function guidePanelEdits(panel, html, file, usedPlates) {
  const elements = DomUtils.getChildren(panel).filter(node => node.type === 'tag');
  const checklistChapter = elements.find(section => section.name === 'section' && section.children.some(node => hasClass(node, 'checklist')));
  const scenarios = elements.find(section => section.children?.some(node => hasClass(node, 'path-cards')));
  if (!checklistChapter || !scenarios) return [];
  const edits = [];
  const raw = node => html.slice(node.startIndex, node.endIndex + 1);
  const replace = (node, value = '') => edits.push([node.startIndex, node.endIndex + 1, value]);
  const content = node => node.children.map(raw).join('');
  const chapterId = checklistChapter.attribs.id;
  replace(checklistChapter);

  const banner = elements.find(node => hasClass(node, 'panel-banner'));
  const heading = banner && tags(banner).find(node => node.name === 'h3');
  const scenarioPlates = new Set([servicePlate(file)]);
  if (heading) {
    const plate = guidePlate(file, panel.attribs['data-panel'], text(heading).split(' — ')[0], usedPlates);
    scenarioPlates.add(plate);
    const visual = `<img class="guide-ink ink-${plate}" src="/studio/ink/${plate}.webp" alt="" loading="lazy" decoding="async">`;
    edits.push([banner.startIndex, banner.startIndex, visual]);
  }
  const toc = elements.find(node => hasClass(node, 'panel-toc'));
  for (const link of toc?.children.filter(node => node.name === 'a') ?? []) {
    if (link.attribs.href === '#' + chapterId) replace(link);
    else if (link.children.length === 1 && link.children[0].type === 'text') {
      const key = link.attribs.href.split('-')[1];
      replace(link.children[0], guideLabels[key] || content(link).replace(/^\s*\d+\s+/, ''));
    }
  }

  for (const section of elements.filter(node => node !== checklistChapter && hasClass(node, 'chap'))) {
    if (section.attribs.id?.startsWith('ch-measure-')) measurementEdits(section, file, replace);
    const header = section.children.find(node => hasClass(node, 'chap-head'));
    if (!header) continue;
    const number = header.children.find(node => hasClass(node, 'chap-num'));
    if (number) replace(number);
    const title = header.children.find(node => hasClass(node, 'chap-title'));
    const kicker = title?.children.find(node => hasClass(node, 'kicker'));
    if (kicker) replace(kicker);
    const h3 = title?.children.find(node => node.name === 'h3');
    if (h3 && h3.children.length === 1 && h3.children[0].type === 'text') {
      const text = content(h3);
      const titleText = plainTitles.get(text) ?? text.replace(/\.$/, '');
      replace(h3.children[0], titleText);
    }
  }

  edits.push(...scenarioEdits(scenarios, html, scenarioPlates));
  return edits;
}
