// Cover art for the 8 blog articles: inline SVG (320×200), coloured only through CSS classes in dist/covers.css so every theme
// (dark, ice, aurora, ocean) and each article's data-accent restyle it. No ids, no numbers that read as results, at most 3 labels.
// Key content stays inside y 14..186 because the home cards crop the 16:10 art to 16:9.
const wrap = (inner, label) => `<svg class="cv" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"${label ? ` role="img" aria-label="${label.replace(/"/g, '&quot;')}"` : ' aria-hidden="true" focusable="false"'}>${inner}</svg>`;
const panel = '<rect class="cv-f1 cv-s1" x="14" y="14" width="292" height="172" rx="14"/>';
const text = (x, y, value, cls = 'cv-t', anchor = 'middle') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${value}</text>`;

const covers = {
  // Three indicator rings (cost, opportunity, revenue) over a bar chart turning into a line.
  'chi-so': () => {
    const ring = (cx, frac, label) => `<circle class="cv-ring" cx="${cx}" cy="62" r="24"/><circle class="cv-ring-a" cx="${cx}" cy="62" r="24" stroke-dasharray="${(150.8 * frac).toFixed(1)} 150.8" transform="rotate(-90 ${cx} 62)"/>${text(cx, 108, label)}`;
    const heights = [14, 20, 17, 28, 24, 36, 32, 44];
    const bars = heights.map((h, i) => `<rect class="${i === 7 ? 'cv-fa2 cv-sa' : 'cv-f2'}" x="${44 + i * 29}" y="${172 - h}" width="14" height="${h}" rx="3"/>`).join('');
    const points = heights.map((h, i) => `${51 + i * 29},${172 - h - 4}`).join(' ');
    return panel + ring(74, .7, 'Chi phí') + ring(160, .55, 'Cơ hội') + ring(246, .82, 'Doanh thu') + bars + `<polyline class="cv-line" points="${points}"/><circle class="cv-fa" cx="254" cy="124" r="4.5"/>`;
  },
  // A budget slider pushed right while the result curve flattens.
  'ngan-sach': () => panel + text(36, 46, 'Ngân sách', 'cv-t', 'start')
    + '<line class="cv-track" x1="36" y1="64" x2="284" y2="64"/><line class="cv-track-a" x1="36" y1="64" x2="216" y2="64"/><circle class="cv-fa" cx="216" cy="64" r="11"/><circle class="cv-hole" cx="216" cy="64" r="4.5"/>'
    + '<path class="cv-s1" d="M36 98V172H284" fill="none" stroke-width="1.5"/><path class="cv-dash" d="M36 168 284 104"/>'
    + '<path class="cv-line" d="M36 168C86 154 128 118 170 108S248 100 284 98"/><circle class="cv-fa" cx="284" cy="98" r="4.5"/>' + text(244, 132, 'Kết quả', 'cv-ta'),
  // A search bar over a stack of content pages growing taller.
  'seo': () => {
    const heights = [24, 40, 58, 76, 92];
    const bars = heights.map((h, i) => {
      const x = 50 + i * 46, y = 172 - h, on = i === 4;
      return `<rect class="${on ? 'cv-fa2 cv-sa' : 'cv-f2 cv-s1'}" x="${x}" y="${y}" width="34" height="${h}" rx="5"/><rect class="${on ? 'cv-fa' : 'cv-f3'}" x="${x + 6}" y="${y + 8}" width="22" height="4" rx="2"/><rect class="cv-f3" x="${x + 6}" y="${y + 17}" width="15" height="4" rx="2"/>`;
    }).join('');
    return panel + '<rect class="cv-f2 cv-s1" x="36" y="30" width="248" height="30" rx="15"/><circle class="cv-ico" cx="56" cy="45" r="6"/><path class="cv-ico" d="m60.5 49.5 5 5"/>' + text(76, 49.5, 'Tìm kiếm', 'cv-t', 'start') + bars + '<circle class="cv-fa" cx="237" cy="76" r="5"/>';
  },
  // Repeated work → AI agent → human reviewer.
  'ai-agent': () => {
    const node = (x, core, label, icon) => `<rect class="${core ? 'cv-fa2 cv-sa' : 'cv-f2 cv-s1'}" x="${x}" y="62" width="82" height="74" rx="12"/>${icon}${text(x + 41, 124, label, core ? 'cv-ta' : 'cv-t')}`;
    const arrow = x => `<path class="cv-line-s" d="M${x} 99h14"/><path class="cv-line-s" d="m${x + 9} 94 5 5-5 5"/>`;
    const loop = '<path class="cv-ico" d="M50 82a11 11 0 0 1 19 -2M71 90a11 11 0 0 1-19 2"/><path class="cv-ico" d="m66 76 4 4-5 2M55 96l-4-4 5-2"/>';
    const bot = '<rect class="cv-ico" x="146" y="78" width="28" height="20" rx="6"/><path class="cv-ico" d="M160 78v-6M153 87h.01M167 87h.01M155 93h10"/>';
    const check = '<circle class="cv-ico" cx="269" cy="87" r="12"/><path class="cv-ico" d="m263 87 4 4 7-8"/>';
    return panel + node(28, false, 'Việc lặp lại', loop) + arrow(110) + node(119, true, 'AI Agent', bot) + arrow(201) + node(210, false, 'Người duyệt', check)
      + '<rect class="cv-f3" x="28" y="154" width="130" height="5" rx="2.5"/><rect class="cv-f3" x="28" y="166" width="86" height="5" rx="2.5"/><circle class="cv-fa" cx="258" cy="156" r="4"/><circle class="cv-fa2 cv-sa" cx="272" cy="156" r="4"/><circle class="cv-f2 cv-s1" cx="286" cy="156" r="4"/>';
  },
  // A browser window with seven numbered check points.
  'website': () => {
    const marks = [[178, 62], [150, 112], [112, 150], [274, 62], [274, 118], [226, 148], [48, 62]];
    const dots = marks.map(([x, y], i) => `<circle class="cv-mark" cx="${x}" cy="${y}" r="9"/>${text(x, y + 4, i + 1, 'cv-tn')}`).join('');
    return '<rect class="cv-f1 cv-s1" x="26" y="22" width="268" height="156" rx="11"/><path class="cv-s1" d="M26 44h268" fill="none"/><circle class="cv-f3" cx="40" cy="33" r="3"/><circle class="cv-f3" cx="52" cy="33" r="3"/><circle class="cv-f3" cx="64" cy="33" r="3"/>'
      + '<rect class="cv-fa2" x="40" y="56" width="148" height="46" rx="7"/><rect class="cv-f3" x="40" y="110" width="116" height="6" rx="3"/><rect class="cv-f3" x="40" y="122" width="86" height="6" rx="3"/><rect class="cv-fa" x="40" y="136" width="62" height="20" rx="5"/>'
      + '<rect class="cv-f2 cv-s1" x="200" y="56" width="80" height="46" rx="7"/><rect class="cv-f2 cv-s1" x="200" y="110" width="80" height="50" rx="7"/><rect class="cv-f3" x="208" y="120" width="64" height="6" rx="3"/><rect class="cv-f3" x="208" y="132" width="64" height="6" rx="3"/><rect class="cv-fa2 cv-sa" x="208" y="144" width="30" height="9" rx="3"/>' + dots;
  },
  // Tag → event → report.
  'ga4': () => {
    const tags = [66, 86, 106].map((y, i) => `<rect class="${i === 1 ? 'cv-fa2 cv-sa' : 'cv-f2 cv-s1'}" x="34" y="${y}" width="50" height="14" rx="5"/><circle class="cv-f3" cx="43" cy="${y + 7}" r="2.5"/>`).join('');
    const arrow = x => `<path class="cv-line-s" d="M${x} 94h22"/><path class="cv-line-s" d="m${x + 15} 88 7 6-7 6"/>`;
    const events = '<circle class="cv-s1" cx="160" cy="94" r="30" fill="none"/><circle class="cv-fa2 cv-sa" cx="160" cy="94" r="18"/><circle class="cv-fa" cx="160" cy="94" r="6"/>';
    const report = '<rect class="cv-f2 cv-s1" x="226" y="56" width="68" height="76" rx="9"/>' + [18, 30, 22, 40].map((h, i) => `<rect class="${i === 3 ? 'cv-fa' : 'cv-f3'}" x="${236 + i * 14}" y="${118 - h}" width="9" height="${h}" rx="2.5"/>`).join('') + '<rect class="cv-f3" x="236" y="66" width="30" height="5" rx="2.5"/>';
    return panel + tags + arrow(94) + events + arrow(198) + report + text(59, 152, 'Thẻ') + text(160, 152, 'Sự kiện') + text(260, 152, 'Báo cáo');
  },
  // A full posting calendar next to a narrowing funnel.
  'content': () => {
    const cells = Array.from({ length: 20 }, (_, i) => `<rect class="${[3, 8, 12, 17].includes(i) ? 'cv-fa2 cv-sa' : 'cv-f2'}" x="${38 + (i % 5) * 20}" y="${50 + Math.floor(i / 5) * 20}" width="16" height="16" rx="4"/>`).join('');
    const funnel = [[120, 0], [92, 1], [64, 2], [36, 3]].map(([w, i]) => `<rect class="${i === 3 ? 'cv-fa' : i === 2 ? 'cv-fa2 cv-sa' : 'cv-f2 cv-s1'}" x="${232 - w / 2}" y="${50 + i * 22}" width="${w}" height="18" rx="5"/>`).join('');
    return panel + cells + funnel + text(88, 150, 'Lịch đăng') + text(232, 150, 'Phễu') + '<path class="cv-line-s" d="M142 92h22"/><path class="cv-line-s" d="m157 86 7 6-7 6"/>';
  },
  // Three sales channels side by side, one selected.
  'kenh': () => {
    const tile = (x, on, label, icon) => `<rect class="${on ? 'cv-fa2 cv-sa' : 'cv-f2 cv-s1'}" x="${x}" y="40" width="84" height="98" rx="12"/>${icon}<rect class="cv-f3" x="${x + 16}" y="104" width="52" height="5" rx="2.5"/><rect class="cv-f3" x="${x + 24}" y="116" width="36" height="5" rx="2.5"/>${text(x + 42, 160, label, on ? 'cv-ta' : 'cv-t')}`;
    const bag = '<path class="cv-ico" d="M52 68h24l-2 22H54z"/><path class="cv-ico" d="M58 68v-3a6 6 0 0 1 12 0v3"/>';
    const play = '<rect class="cv-ico" x="142" y="64" width="36" height="28" rx="8"/><path class="cv-ico" d="m155 72 10 6-10 6z"/>';
    const web = '<rect class="cv-ico" x="236" y="64" width="36" height="28" rx="5"/><path class="cv-ico" d="M236 72h36M242 68h.01"/>';
    return panel + tile(22, false, 'Shopee', bag) + tile(118, true, 'TikTok Shop', play) + tile(214, false, 'Website', web) + '<circle class="cv-fa" cx="196" cy="46" r="9"/><path class="cv-check" d="m191.5 46 3.2 3.2 5.2-6"/>';
  }
};

export const coverKeys = Object.keys(covers);
export const coverArt = (key, label = '') => wrap(covers[key]?.() ?? covers['chi-so'](), label);
