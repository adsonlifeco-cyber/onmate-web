import {escapeText} from 'entities';
import {faqText} from './service-faq-copy.mjs';

// Use the same name in the selector, open example and return list.
const topicNames = new Map([
  ['Mục tiêu → nội dung', 'Mục tiêu bài đăng'],
  ['Tỷ lệ trụ cột', 'Phân bổ chủ đề'],
  ['Lịch bốn tuần', 'Lịch đăng 4 tuần'],
  ['Brief từng bài', 'Yêu cầu cho từng bài'],
  ['Quy trình duyệt', 'Duyệt bài trước khi đăng'],
  ['Mùa cao điểm', 'Kế hoạch mùa cao điểm'],
  ['Nhịp đăng cả nhóm làm nổi', 'Số bài mỗi tuần'],
  ['Giờ đăng từ số liệu Trang', 'Giờ khách thường online'],
  ['Lịch tuần đủ trụ cột', 'Chủ đề trong tuần'],
  ['Lịch tháng thấy cả bức tranh', 'Lịch đăng theo tháng'],
  ['Chọn kênh cho ba mươi ngày', 'Chọn kênh cho tháng đầu'],
  ['Một câu nói shop bán gì', 'Giới thiệu cửa hàng'],
  ['Hồ sơ bốn kênh khớp nhau', 'Đồng bộ hồ sơ trên 4 kênh'],
  ['Kho mười tám ý đầu tiên', '18 ý tưởng bài đăng'],
  ['Đọc số xem Reels', 'Phân tích lượt xem Reels'],
  ['Brief cho từng sản phẩm', 'Yêu cầu nội dung sản phẩm'],
  ['Kiểm lời nói trước khi đăng', 'Kiểm tra thông tin sản phẩm'],
  ['Chọn đúng mẫu, kho khớp số', 'Mẫu bán và số lượng tồn kho'],
  ['Một bảng gốc, ba nơi nhận', 'Đồng bộ dữ liệu trên 3 kênh'],
  ['Nhà sáng tạo bán thay shop', 'Hợp tác với nhà sáng tạo'],
  ['Gửi đúng hạn, tiền khớp sổ', 'Giao hàng và đối soát'],
  ['Brief bài viết', 'Yêu cầu bài viết'],
  ['Nhận ticket vào một hộp', 'Tập hợp yêu cầu hỗ trợ'],
  ['Mức ưu tiên ticket', 'Xếp thứ tự ưu tiên'],
  ['Hướng dẫn xử lý ticket', 'Quy trình xử lý yêu cầu'],
  ['Gợi ý trả lời ticket', 'Gợi ý phản hồi khách'],
  ['Báo cáo ticket mỗi tuần', 'Báo cáo hỗ trợ hằng tuần'],
  ['Tiêu chí nhận đầu ra', 'Tiêu chí duyệt nội dung'],
  ['Vòng thử nhỏ', 'Thử nghiệm trên nhóm nhỏ'],
  ['Giao lead cho người', 'Phân công nhân viên tư vấn'],
  ['Lead trùng và rác', 'Lọc liên hệ trùng và rác'],
  ['Từ lead tới đơn', 'Từ liên hệ đến đơn hàng'],
  ['Lead vào CRM', 'Ghi nhận khách mới vào CRM'],
  ['Thứ tự nhập ba lô', 'Thứ tự nhập dữ liệu'],
  ['Khoản cần hỏi trước', 'Các khoản phí cần xác nhận'],
  ['Bảng số ngắn cho chủ shop', 'Báo cáo cho chủ cửa hàng'],
  ['So hai nền tảng cùng thước', 'So sánh cùng một chỉ số'],
  ['Chi phí cạnh kết quả', 'Đối chiếu chi phí và kết quả'],
  ['Chọn nhịp xem báo cáo', 'Lịch xem báo cáo'],
  ['Đặt tên chiến dịch một khuôn', 'Quy ước tên chiến dịch'],
  ['Chọn một số chính để báo', 'Chọn chỉ số chính'],
  ['Chốt việc đáng đếm', 'Chọn hành động cần đo'],
  ['Thử trước khi tin số', 'Kiểm tra dữ liệu'],
  ['Ghi giờ cập nhật cho số', 'Thời điểm cập nhật dữ liệu'],
  ['Cảnh báo khi số lạ', 'Cảnh báo biến động'],
  ['Data layer: website nói rõ', 'Dữ liệu website gửi cho GTM'],
  ['Thử trước, chưa ai thấy', 'Kiểm tra trước khi xuất bản'],
  ['Phiên bản để quay lại được', 'Khôi phục phiên bản cũ'],
  ['Chọn một con số kinh doanh', 'Chọn chỉ số kinh doanh'],
  ['Đọc số remarketing', 'Đo hiệu quả tiếp thị lại'],
  ['Form khách hàng tiềm năng', 'Biểu mẫu liên hệ'],
  ['Search', 'Quảng cáo tìm kiếm'],
  ['Shopping', 'Quảng cáo mua sắm'],
  ['App', 'Quảng cáo ứng dụng'],
  ['Trang đích giữ lời hứa', 'Khớp trang đích với quảng cáo'],
  ['Bàn chỗ đặt trước màu sắc', 'Phác thảo bố cục'],
  ['Làm một lần, dùng mọi nơi', 'Bộ thành phần giao diện'],
  ['Gỡ, hoãn, nhúng CSS và JS', 'Tối ưu CSS và JavaScript'],
  ['Có người nhận, có biên bản', 'Ghi nhận và xử lý sự cố'],
  ['Khách vào CRM đúng người', 'Phân công khách trong CRM'],
  ['Đơn đổi khi tiền khớp', 'Xác nhận thanh toán'],
  ['Rà các liên kết đang trỏ về website', 'Kiểm tra liên kết đến website'],
  ['Tìm câu khách hỏi mà website chưa trả lời', 'Tìm chủ đề còn thiếu'],
  ['Brief cho từng bài viết', 'Dàn ý từng bài'],
  ['Tên, địa chỉ, điện thoại giống nhau mọi nơi', 'Đồng bộ thông tin liên hệ'],
  ['Google có đọc và lưu trang quan trọng không', 'Kiểm tra lập chỉ mục'],
  ['Nội dung có hữu ích và không tranh nhau', 'Chất lượng và trùng lặp nội dung'],
  ['Trang quan trọng có được liên kết tới', 'Liên kết đến trang chính'],
  ['Trang có nhanh và dễ dùng trên điện thoại', 'Trải nghiệm trên điện thoại'],
  ['Từ báo cáo dài thành danh sách việc', 'Ưu tiên các lỗi cần sửa'],
  ['Vẽ sơ đồ, chỗ chuyển tay', 'Sơ đồ các bước bàn giao'],
  ['Triển khai từng thử nhỏ', 'Thử từng thay đổi'],
  ['Việc tiếp cho khách rời đi', 'Tiếp cận lại khách'],
  ['Phân vai làm, duyệt, được báo', 'Phân công và duyệt việc'],
  ['Xem số hằng tuần', 'Đánh giá kết quả hằng tuần'],
  ['Đặt nhịp họp', 'Lịch họp định kỳ'],
  ['Giao lại cho đội tự chạy', 'Bàn giao cho đội ngũ nội bộ']
]);

const planExamples = new Map([
  ['Mỗi mục tiêu có một việc khách làm, từ đó chọn loại bài và số bài.', 'Muốn khách hỏi giá, hãy đăng mẫu sản phẩm và mời khách nhắn tin.'],
  ['Bốn nhóm nội dung, mỗi nhóm một số bài; đổi tỷ lệ phải ghi lý do.', 'Chia số bài theo chủ đề để cân bằng giữa tư vấn và giới thiệu sản phẩm.'],
  ['Mỗi bài một ngày, một người phụ trách và một trạng thái, nhìn được cả bốn tuần.', 'Xem ngày đăng, người phụ trách và tiến độ từng bài trong tháng.'],
  ['Một trang cho mỗi bài: ý chính một câu, hình, lời mời một việc.', 'Người viết và người thiết kế cùng xem thông điệp, hình ảnh và lời mời khách hành động.'],
  ['Bài qua năm bước, chị Hạnh duyệt; chưa có Đã duyệt thì chưa hẹn giờ.', 'Bài viết chỉ được hẹn giờ sau khi người phụ trách duyệt.'],
  ['Mùa quà 20/11: thẻ ưu đãi duyệt trước, hạn bằng ngày, câu trả lời mẫu.', 'Trước dịp 20/11, cửa hàng chốt ưu đãi, hạn đặt quà và mẫu trả lời khách.']
]);

export function topicName(name) {
  return topicNames.get(name) ?? name;
}

export function topicDescription(description) {
  return planExamples.get(description) ?? description;
}

const serviceCopy = new Map([
  ['Mỗi kiểu có chỗ hiển thị, nội dung và cách đo riêng.', ''],
  ['Mỗi loại chiến dịch có bề mặt hiển thị, đầu vào và cách đo riêng.', ''],
  ['Mỗi kiểu dẫn khách tới một nơi khác nhau và đo bằng một con số khác nhau.', ''],
  ['Mỗi dòng là một tình huống hay gặp và dịch vụ hợp để bắt đầu.', ''],
  ['Chọn một ô để quay lại đúng phần nội dung ở trên.', ''],
  ['Mỗi bước kết thúc bằng một thứ xem được. Bấm một bước để xem việc làm và thứ được bàn giao.', ''],
  ['Chọn một chủ đề. Câu trả lời nói rõ cả điều làm được lẫn điều không ai bảo đảm được.', ''],
  ['Chọn một chủ đề. Câu trả lời nói cả điều làm được lẫn điều còn phụ thuộc vào doanh nghiệp của bạn.', ''],
  ['Mỗi phần việc có màn hình làm việc, đầu vào và cách đo riêng.', ''],
  ['Chọn một định dạng để xem vị trí hiển thị và nội dung cần có.', ''],
  ['Giao diện và số liệu minh họa cho thương hiệu giả định Nhà Thơm; không phải kết quả của khách hàng.', 'Nhà Thơm (giả định) · Giao diện và số liệu minh họa'],
  ['Số trong bảng là số mẫu để minh họa cách đọc, không phải kết quả dự kiến.', 'Số liệu minh họa.'],
  ['Chỉ cần họ tên và số điện thoại. Các mục còn lại bỏ trống cũng được.', '']
]);

const pageCopy = new Map(Object.entries({
  'index.html': [
    ['Kể cho ONMATE điều bạn muốn cải thiện. Chúng ta cùng chọn một bước đầu phù hợp, với phạm vi và mục tiêu rõ ràng.', ''],
    ['Chọn điều doanh nghiệp cần lúc này. Khám phá công việc cụ thể và những gì bạn sẽ nhận được.', ''],
    ['Nhìn lại cách khách tìm thấy, cân nhắc và lựa chọn bạn — qua những tình huống gần gũi trong video này.', '']
  ],
  'phan-mem/index.html': [
    ['Bạn có thể bắt đầu bằng một quy trình đang tốn thời gian hoặc một hệ thống cần kết nối. ONMATE sẽ cùng bạn làm rõ hướng triển khai.', 'Bạn muốn kết nối hệ thống nào?'],
    ['Định hướng hệ sinh thái của ONMATE gồm 7 nhóm và 21 ứng dụng, kết nối marketing, bán hàng và vận hành. Phạm vi và khả năng triển khai từng ứng dụng được xác định theo nhu cầu cụ thể.', '21 ứng dụng dự kiến cho 7 nhóm công việc, từ nhận lịch hẹn đến theo dõi đơn hàng.']
  ],
  'blog/index.html': [
    ['Chọn một tình huống để biết nên đọc bài nào trước. Mỗi bài chỉ 2–3 phút.', '']
  ],
  'lien-he/index.html': [
    ['Chia sẻ mục tiêu hoặc khó khăn bạn đang gặp. ONMATE cùng bạn xác định phạm vi cần hỗ trợ và hướng triển khai phù hợp.', 'Bạn có thể gửi kèm website hoặc gian hàng để ONMATE xem trước khi tư vấn.'],
    ['Chỉ họ tên và số điện thoại là bắt buộc. Các mục còn lại, bạn có thể bổ sung khi trao đổi.', '']
  ]
}).map(([file, entries]) => [file, new Map(entries)]));

const consultationByTopic = {
  ads: 'Bạn muốn giảm chi phí cho mỗi đơn hàng hay tìm thêm khách mới?',
  web: 'Gửi địa chỉ website và cho biết khách thường dừng ở bước nào.',
  ai: 'Bạn muốn tự động hóa công việc nào trong đội ngũ?',
  data: 'Chỉ số nào đang chênh lệch giữa các báo cáo của bạn?',
  seo: 'Gửi website và sản phẩm bạn muốn khách tìm thấy trên Google.',
  social: 'Bạn muốn khách làm gì sau khi xem bài đăng?',
  commerce: 'Bạn đang bán sản phẩm gì và muốn thử kênh nào?'
};

// Follow the customer's actions in the sample screens, from first contact to outcome.
const flowCopy = new Map([
  ['Search / vị trí phù hợp', 'Tìm nến thơm'],
  ['Trang dịch vụ', 'Xem quảng cáo'],
  ['Gọi', 'Nhấn “Gọi”'],
  ['Nhân viên tiếp nhận', 'Nhân viên tư vấn'],
  ['Search / PMax phù hợp', 'Thấy quảng cáo'],
  ['Trang đích', 'Mở trang tư vấn'],
  ['Hotline / Zalo / Messenger / form', 'Gửi yêu cầu'],
  ['Nhân viên xác nhận', 'Nhân viên gọi lại'],
  ['Đơn hàng', 'Nhận báo giá'],
  ['Quảng cáo', 'Bấm vào quảng cáo'],
  ['Trang đặt lịch', 'Xem lịch trống'],
  ['Shopping / PMax / Search', 'Xem quảng cáo sản phẩm'],
  ['Trang sản phẩm', 'Xem giá và thông tin'],
  ['Giỏ hàng', 'Thêm vào giỏ'],
  ['Đơn đã kiểm tra', 'Cửa hàng xác nhận đơn'],
  ['Thông điệp phù hợp', 'Tìm nến thơm thiên nhiên'],
  ['Trang nội dung', 'Mở trang sản phẩm'],
  ['Đọc / khám phá', 'Xem thành phần và thời gian cháy'],
  ['Hành động tiếp', 'Chọn mùi hương'],
  ['Video / Demand Gen', 'Thấy video'],
  ['Minh họa lợi ích', 'Xem cách dùng'],
  ['Tìm hiểu', 'Bấm “Xem thêm”'],
  ['Trang giải pháp', 'Xem sản phẩm'],
  ['Tương tác trước đó', 'Đã xem sản phẩm'],
  ['Tệp đủ điều kiện', 'Thuộc nhóm đủ điều kiện'],
  ['Nội dung tiếp nối', 'Thấy lại sản phẩm'],
  ['Quay lại', 'Quay lại cửa hàng'],
  ['Video / hình ảnh', 'Lướt xem video'],
  ['Tiếp cận', 'Thấy quảng cáo'],
  ['Ghi nhớ giá trị', 'Nhận ra thương hiệu'],
  ['Khám phá tiếp', 'Bấm “Xem ngay”']
]);

const guideCopy = new Map([
  ['Màn hình khách nhìn thấy, bên dưới là các bước từ lúc thấy quảng cáo tới khi doanh nghiệp nhận kết quả.', ''],
  ['Theo phạm vi: số trang, hiện trạng kỹ thuật, lượng nội dung cần viết, lĩnh vực. ONMATE đề xuất phạm vi sau khi xem website; trang này không nêu giá.', 'ONMATE báo giá sau khi xem website, dựa trên số trang, lỗi kỹ thuật, nội dung cần viết và lĩnh vực kinh doanh.'],
  ['Google không công bố mốc cố định. Thay đổi thường đo theo tháng và phụ thuộc hiện trạng website, mức cạnh tranh của từ khóa. ONMATE không hứa thứ hạng hay thời điểm lên trang một.', 'Theo dõi kết quả theo tháng. Thời gian tùy hiện trạng website và độ cạnh tranh của từ khóa. ONMATE không cam kết thứ hạng.'],
  ['Màn hình khách thấy sau khi chạm vào quảng cáo. Nội dung là mẫu của Nhà Thơm.', 'Trang đích minh họa của Nhà Thơm.'],
  ['Danh sách khách hàng và nhóm người đã vào website chỉ dùng được khi tài khoản đủ điều kiện.', 'Kiểm tra điều kiện tài khoản trước khi dùng danh sách khách hàng hoặc người đã truy cập website.'],
  ['Mỗi mức chỉ cần đẩy người xem sang mức kế tiếp, không phải chốt đơn ngay từ lần hiển thị đầu tiên.', 'Khách mới cần hiểu sản phẩm. Khách đã so sánh cần biết giá và cách đặt mua.'],
  ['Bấm từng nút trên quảng cáo ở bước 1 để xem màn hình khách nhận được và dòng được cộng vào báo cáo.', 'Chọn một nút để xem trang đích và sự kiện được ghi nhận.'],
  ['Chọn một mục tiêu để xem khách sẽ thấy gì và loại chiến dịch nên dùng.', ''],
  ['Chọn một mức để xem người đó nên nhìn thấy quảng cáo nào.', ''],
  ['Google không bán danh sách khách hàng. Mỗi cách dựa trên một loại dấu hiệu khác nhau.', ''],
  ['Chọn một vị trí để xem quảng cáo nằm giữa nội dung thật ra sao.', ''],
  ['Hình minh họa sử dụng dữ liệu mẫu.', 'Số liệu minh họa.'],
  ['Ba phần, một quyết định.', ''],
  ['Bấm một bước để xem chi tiết.', '']
]);

function guideLabel(node) {
  if (node.name !== 'span' || node.parent.name !== 'summary') return;
  const details = node.parent.parent;
  if (!details.attribs?.class?.split(' ').includes('v-more')) return;
  const current = node.children[0]?.data;
  if (current === 'Xem đủ thông số và ghi chú') return 'Thông số chi tiết';
  if (current !== 'Đọc tiếp') return;
  if (details.attribs.class.includes('wb-more')) return 'Chi tiết ví dụ';
  if (details.parent.parent.attribs?.class?.includes('key-pt')) return 'Điều kiện và nguồn';
  return 'Xem chi tiết';
}

export function readingCopyEdit(node, file) {
  const service = file.startsWith('dich-vu/');
  if (service && (node.name === 'summary' || node.name === 'p') &&
      node.parent.name === 'details' && node.parent.parent.attribs?.class === 'faq' &&
      node.children.length === 1 && node.children[0].type === 'text') {
    const content = node.children[0];
    const replacement = faqText(content.data.trim(), file);
    if (replacement) return [content.startIndex, content.endIndex + 1, escapeText(replacement)];
  }
  if (service && node.name === 'span' && node.children.length === 1 && node.children[0].type === 'text') {
    const span = node.children[0];
    const inFlow = node.parent.parent?.attribs?.class === 'flow-chain row';
    const shorter = (inFlow ? flowCopy : guideCopy).get(span.data.trim());
    if (shorter) return [span.startIndex, span.endIndex + 1, shorter];
    const label = guideLabel(node);
    if (label) return [node.children[0].startIndex, node.children[0].endIndex + 1, label];
  }
  if (node.name !== 'p' || node.children.length !== 1 || node.children[0].type !== 'text') return;
  const child = node.children[0];
  if (file.startsWith('blog/') && node.parent.attribs?.class === 'bm-lead-copy' && node.attribs.class === 'lead') {
    const topic = node.parent.parent.parent.parent.attribs['data-accent'];
    const prompt = file === 'blog/index.html' ? null : consultationByTopic[topic];
    return [child.startIndex, child.endIndex + 1, prompt || 'Bạn muốn cải thiện điều gì trên website hoặc kênh bán hàng?'];
  }
  if (service && guideCopy.has(child.data.trim())) {
    const replacement = guideCopy.get(child.data.trim());
    if (replacement) return [child.startIndex, child.endIndex + 1, replacement];
    if (!node.attribs.id) return [node.startIndex, node.endIndex + 1, ''];
  }
  if (node.attribs.class === 'lf-fine' && child.data.trim() === 'Bắt buộc: họ tên và số điện thoại. Các mục còn lại bỏ trống cũng được.') {
    return [child.startIndex, child.endIndex + 1, '* Bắt buộc'];
  }
  if (file.startsWith('dich-vu/') && node.attribs.class === 'meas-cap' &&
      /^Bấm từng nút (trên quảng cáo )?ở bước 1 để xem màn hình khách nhận được/.test(child.data.trim())) {
    return [child.startIndex, child.endIndex + 1, 'Chọn nút ở bước 1 để xem trang đích và số liệu ghi nhận.'];
  }
  const isService = file.startsWith('dich-vu/') && ['lead', 'stage-cap'].includes(node.attribs.class);
  const source = child.data.trim();
  const isGroupIntro = isService && node.parent.attribs?.class === 'chap-title' &&
    /^dich-vu\/[^/]+\/index\.html$/.test(file);
  let text = (isService ? serviceCopy : pageCopy.get(file))?.get(source);
  if (isService && node.attribs.class === 'stage-cap') {
    if (/^(Vẽ lại|Mô phỏng) bố cục để hình dung vị trí hiển thị/.test(source)) text = 'Vị trí quảng cáo minh họa. Giao diện có thể thay đổi.';
    if (/^Màn hình (cài đặt|Ads Manager) vẽ lại để minh họa/.test(source)) text = 'Giao diện cài đặt minh họa.';
    const example = source.match(/^Minh họa loại dấu hiệu (Google|Meta|TikTok|Zalo Ads) dùng, không phải số liệu thật\.$/);
    if (example) text = 'Ví dụ về tín hiệu trên ' + example[1] + ' · Dữ liệu mẫu';
  }
  if (isService && node.parent.attribs?.class === 'chap-title') {
    if (source.startsWith('Chuỗi dưới đây là đường đi của một lượt')) text = 'Ví dụ minh họa.';
    if (source.startsWith('Chọn một chủ đề.') || source.startsWith('Mỗi bước kết thúc bằng một thứ')) text = '';
    if (source.startsWith('Chỉ cần họ tên và số điện thoại.')) text = '';
  }
  if (isGroupIntro && source.startsWith('Áp dụng cho mọi ')) text = '';
  if (isGroupIntro && source.startsWith('Hình là ') && source.includes('dữ liệu mẫu')) {
    text = 'Hình minh họa sử dụng dữ liệu mẫu.';
  }
  if (text === undefined) return;
  if (text || Object.keys(node.attribs).some(key => key !== 'class')) return [child.startIndex, child.endIndex + 1, text];
  return [node.startIndex, node.endIndex + 1, ''];
}
