import {DomUtils} from 'htmlparser2';
import {escapeAttribute, escapeText} from 'entities';
import {stepCopy} from './service-step-copy.mjs';

const text = node => DomUtils.textContent(node).trim().replace(/\s+/g, ' ');
const hasClass = (node, name) => node.attribs?.class?.split(/\s+/).includes(name);

// Planning ends with an approved calendar. Production and publishing are optional.
const contentPlan = new Map([
  ['Kênh hiện có, khách đang ở đâu, bài đã đăng gần đây.', {
    title: 'Khách tương tác ở đâu?',
    action: 'ONMATE xem kênh nào thu hút nhiều bình luận và tin nhắn từ khách.',
    result: 'Báo cáo theo từng kênh'
  }],
  ['Trụ cột, giọng điệu, nhịp đăng, người duyệt.', {
    title: 'Chọn chủ đề',
    action: 'Từ câu hỏi thường gặp của khách, hai bên chọn nội dung phù hợp cho từng kênh.',
    result: 'Danh sách chủ đề'
  }],
  ['Viết, thiết kế, quay dựng theo lịch đã chốt.', {
    title: 'Xếp lịch bài viết và video',
    action: 'Mỗi bài có ngày đăng, định dạng, kênh đăng và người duyệt.',
    result: 'Lịch đăng theo tuần'
  }],
  ['Lên lịch, trả lời bình luận và tin nhắn.', {
    title: 'Duyệt nội dung',
    action: 'Bạn xác nhận giá và ưu đãi trước khi tự đăng hoặc giao ONMATE đăng theo thỏa thuận.',
    result: 'Kế hoạch đã duyệt'
  }],
  ['Xem số liệu theo tháng, chỉnh việc kế tiếp.', {
    title: 'Điều chỉnh cho tháng sau',
    action: 'ONMATE xem bài nào được quan tâm để chọn chủ đề nên giữ hoặc thay đổi.',
    result: 'Đề xuất cho tháng tới'
  }]
]);

function stepMarkup(panel, index, file) {
  const tabId = panel.attribs['aria-labelledby'];
  const paragraph = DomUtils.findOne(el => el.name === 'p', panel.children);
  const outcome = DomUtils.findOne(el => hasClass(el, 'sc-out'), panel.children);
  const heading = DomUtils.findOne(el => el.name === 'h4', panel.children);
  if (!paragraph || !outcome || !heading || !tabId || !panel.attribs.id) return null;

  const original = text(paragraph);
  const plan = file === 'dich-vu/social-media/content-plan/index.html' && contentPlan.get(original);
  const step = plan || stepCopy.get(original) || {
    title: text(heading),
    action: original,
    result: text(outcome).replace(/^Bàn giao\s*/, '')
  };
  const number = String(index + 1).padStart(2, '0');
  return `<details class="service-step"${index === 0 ? ' open' : ''}>
    <summary id="${escapeAttribute(tabId)}"><span class="step-index">${number}</span>${escapeText(step.title)}</summary>
    <div class="step-content" id="${escapeAttribute(panel.attribs.id)}">
      <p>${escapeText(step.action)}</p>
      <p class="step-result"><strong>Bàn giao</strong> ${escapeText(step.result)}</p>
    </div>
  </details>`;
}

export function serviceProcess(road, file) {
  const panels = DomUtils.findAll(el => el.attribs.role === 'tabpanel', road.children);
  const tabs = DomUtils.findAll(el => el.attribs.role === 'tab', road.children);
  if (!panels.length || panels.length !== tabs.length) return;
  // Keep the original controls if an editor adds interactive content inside a step.
  if (panels.some(panel => DomUtils.findOne(el =>
    ['a', 'button', 'input', 'select', 'textarea', 'img', 'video'].includes(el.name), panel.children))) return;
  const steps = panels.map((panel, index) => stepMarkup(panel, index, file));
  if (steps.some(step => !step)) return;
  return `<div class="service-steps">${steps.join('\n')}</div>`;
}
