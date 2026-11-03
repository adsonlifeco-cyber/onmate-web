// /hanh-trinh/ — Hành trình khách hàng as a flight inside a big ship. The viewer looks out of a panoramic window; a glass panel lists ten situations a business owner
// recognises. Picking one flies the camera to a backdrop body (decoration only: the text never names it) and the panel shows what ONMATE will look at, the related
// services, three quick questions and one contact button. The panel is a card on the left of the window on desktop and a bottom sheet on phones: the planet is
// always centred in the part of the window the panel leaves free, and every service is listed IN the panel, so nothing depends on the orbiting chips.
// The page works without this file: every situation is plain HTML in a vertical list. This file adds the live layout (a pinned 100svh cabin with the 3D scene,
// the panel, a deck with controls), the flights, the map, the "ngắm cảnh" mode and the service chips orbiting the backdrop body.
// The 3D scene (solar.js + spacefx.js + meteors.js + ship3d.js) is a fixed backdrop that exposes window.powSpace; the camera is driven from here.
// The ship interior (ship3d.js) is drawn around the window; this file only says where on screen that window is.
// Boarding (data-state=intro): the Earth in the middle of the screen and a ring of ten situation cards turning around it (markup .c2 in the page, styles in journey.css).
// Picking a card flies the camera from the Earth to the situation's backdrop body and opens the panel; "Chọn tình huống khác" flies back. Phones and short windows get the same cards
// as a swipe-snap row under the Earth, and the panel as a bottom sheet.
const SVC_INFO = {"/dich-vu/tu-van-chien-luoc/marketing-strategy/":"ONMATE xây chiến lược marketing: chẩn đoán hiện trạng, chọn nhóm khách chính, chốt thông điệp, phân vai từng kênh và lập kế hoạch có mục tiêu.","/dich-vu/tu-van-chien-luoc/growth-strategy/":"ONMATE xây chiến lược tăng trưởng: xác định điểm nghẽn từ số liệu, lập giả thuyết, chấm điểm ưu tiên và đặt tiêu chí dừng hoặc tiếp tục cho từng thử nghiệm.","/dich-vu/tu-van-chien-luoc/customer-journey/":"ONMATE vẽ hành trình khách hàng: chia giai đoạn, ghi điểm chạm, tìm nơi khách bỏ đi, mô tả nhóm khách và gắn hành động cho từng giai đoạn.","/dich-vu/tu-van-chien-luoc/marketing-funnel/":"ONMATE dựng marketing funnel: chia các bước của phễu, thống nhất định nghĩa từng bước, đọc số khách qua từng bước, tìm chỗ rơi và gắn nội dung, việc cho từng bước.","/dich-vu/tu-van-chien-luoc/brand-strategy/":"ONMATE xây chiến lược thương hiệu: rà soát hiện trạng, chốt định vị và điểm khác biệt, viết giá trị và giọng nói, đặt nguyên tắc thể hiện và nhắc các mục cần kiểm tra về nhãn hiệu.","/dich-vu/tu-van-chien-luoc/digital-transformation/":"ONMATE tư vấn chuyển đổi số: đánh giá mức sẵn sàng, kiểm kê quy trình và công cụ đang dùng, xếp thứ tự số hóa, lập lộ trình và nêu rủi ro.","/dich-vu/quang-cao-da-kenh/google-ads/":"Sáu loại chiến dịch Google Ads: quảng cáo trông như thế nào, chạy ra sao, cần chuẩn bị gì và đo điều gì.","/dich-vu/quang-cao-da-kenh/facebook-ads/":"Sáu kiểu quảng cáo Facebook & Instagram: Bảng tin, Stories & Reels, Carousel, nhắn tin, biểu mẫu, danh mục — trông như thế nào, chạy ra sao, cần chuẩn bị gì và đo điều gì.","/dich-vu/quang-cao-da-kenh/tiktok-ads/":"Sáu kiểu quảng cáo TikTok: video In-Feed, Spark Ads, biểu mẫu & tin nhắn, video & LIVE bán hàng (GMV Max), tìm kiếm, TopView & đặt trước — trông như thế nào, chạy ra sao, cần chuẩn bị gì và đo điều gì.","/dich-vu/quang-cao-da-kenh/zalo-ads/":"Sáu kiểu quảng cáo Zalo: Official Account, website & bài viết, Form, tin nhắn, Commerce, video & display — trông như thế nào, chạy ra sao, cần chuẩn bị gì và đo điều gì.","/dich-vu/quang-cao-da-kenh/remarketing/":"Remarketing trên Google và Meta: chia tệp theo hành vi và thời gian, loại người đã mua, kiểm soát tần suất, dữ liệu khách hàng được phép dùng, cách đo và triển khai cùng ONMATE.","/dich-vu/quang-cao-da-kenh/performance-marketing/":"Performance Marketing: chia vai trò kênh (đón nhu cầu, tạo nhu cầu, tiếp nối), một hệ đo chung với UTM, sự kiện và CRM, thử nghiệm ngân sách có kiểm soát và cách ONMATE triển khai.","/dich-vu/social-media/quan-tri-fanpage/":"ONMATE quản trị Fanpage cho doanh nghiệp: hoàn thiện hồ sơ Trang, phân vai và bảo mật quản trị viên, nhịp đăng bài, trả lời tin nhắn và bình luận, báo cáo theo tháng. Không hứa số người theo dõi.","/dich-vu/social-media/content-plan/":"ONMATE lập Content Plan cho Fanpage và kênh social: mục tiêu, trụ cột, tỷ lệ nội dung, lịch tháng, brief từng bài và quy trình duyệt. Không hứa số người xem hay người theo dõi.","/dich-vu/social-media/facebook-content/":"ONMATE làm nội dung Facebook cho Fanpage doanh nghiệp: trụ cột nội dung, cách mở bài, ảnh, album, video và bài theo dịp, duyệt trước khi đăng. Không hứa số người xem hay người theo dõi.","/dich-vu/social-media/tiktok-content/":"ONMATE làm nội dung TikTok cho doanh nghiệp: ý tưởng, kịch bản, ba giây đầu, chuỗi video, biến bình luận thành video trả lời và kiểm tra hướng dẫn cộng đồng. Không hứa lượt xem hay người theo dõi.","/dich-vu/social-media/short-video/":"ONMATE làm video ngắn cho nhiều nền tảng: quay theo lô, thư viện cảnh quay, cắt phiên bản riêng cho TikTok, Reels, YouTube Shorts, phụ đề và đọc số liệu. Không hứa lượt xem.","/dich-vu/social-media/community-management/":"ONMATE chăm sóc cộng đồng cho Fanpage và kênh social: bộ câu trả lời mẫu, phân loại tin nhắn, xử lý bình luận tiêu cực, giờ trực và báo cáo. Không hứa tỷ lệ chốt đơn.","/dich-vu/seo/seo-audit/":"ONMATE rà soát website theo thu thập, lập chỉ mục, nội dung, liên kết nội bộ và trải nghiệm trang, rồi gom thành danh sách việc xếp theo mức ảnh hưởng và công sức. Không hứa thứ hạng.","/dich-vu/seo/keyword-research/":"ONMATE nghiên cứu cụm từ từ câu hỏi khách, Search Console, gợi ý tìm kiếm và đối thủ; phân nhóm theo ý định, xếp thứ tự làm và bàn giao bảng cụm từ để viết trang. Không hứa thứ hạng.","/dich-vu/seo/technical-seo/":"ONMATE kiểm tra và sửa phần kỹ thuật để Google thu thập và lập chỉ mục đúng trang: robots.txt, sơ đồ trang web, URL chuẩn, chuyển hướng, Core Web Vitals, JavaScript và dữ liệu có cấu trúc.","/dich-vu/seo/content-seo/":"ONMATE lên brief, viết và cập nhật nội dung theo hướng dẫn nội dung hữu ích của Google: trả lời đúng câu hỏi khách, có người chịu trách nhiệm, kiểm tra bản nháp có AI hỗ trợ. Không hứa thứ hạng.","/dich-vu/seo/local-seo/":"ONMATE hoàn thiện hồ sơ doanh nghiệp trên Google, thông tin liên hệ nhất quán, trả lời đánh giá và dữ liệu địa phương trên website theo hướng dẫn của Google. Không mua đánh giá, không hứa thứ hạng bản đồ.","/dich-vu/seo/backlink/":"ONMATE rà liên kết trỏ về website, phân loại liên kết tự nhiên, quảng cáo và có vấn đề, liên hệ hợp lệ và hướng dẫn đánh dấu sponsored, ugc, nofollow. Không mua bán liên kết, không hứa số lượng.","/dich-vu/website-landing-page/landing-page/":"Landing Page gom thông điệp, bằng chứng và form vào một hành trình ngắn khớp với quảng cáo. Cấu trúc trang, trạng thái form, đo lường, thử nghiệm và cách ONMATE triển khai.","/dich-vu/website-landing-page/website-doanh-nghiep/":"Website doanh nghiệp giúp khách hiểu bạn làm gì, tìm đúng dịch vụ và liên hệ trên điện thoại. Sơ đồ trang, nội dung cần chuẩn bị, trạng thái form, đo lường và cách ONMATE triển khai.","/dich-vu/website-landing-page/ui-ux/":"Thiết kế kiến trúc thông tin, luồng thao tác và hệ thống giao diện nhất quán trên các thiết bị. Khung dây, bản mẫu có trạng thái, thử người dùng, khả năng truy cập và cách ONMATE triển khai.","/dich-vu/website-landing-page/cro-toi-uu-chuyen-doi/":"Website có truy cập nhưng ít hành động có giá trị: đo từng bước, tìm điểm rơi, viết giả thuyết, thử nghiệm một thay đổi mỗi lần và kết luận theo dữ liệu đủ ngữ cảnh.","/dich-vu/website-landing-page/toi-uu-toc-do/":"Đo tốc độ trên thiết bị khách thật dùng, tìm nguyên nhân (ảnh nặng, tài nguyên chặn hiển thị, mã bên thứ ba, cache), sửa theo thứ tự ảnh hưởng và đo lại cùng điều kiện.","/dich-vu/website-landing-page/wordpress/":"Xây hoặc cải tiến website WordPress với cấu trúc nội dung, mẫu trang dễ sửa, phân quyền tài khoản và quy trình sao lưu, cập nhật. Cần chuẩn bị gì, đo gì và ONMATE triển khai thế nào.","/dich-vu/thuong-mai-dien-tu/shopee/":"Rà soát và vận hành gian hàng Shopee: tổ chức danh mục theo cách khách tìm, ảnh và biến thể đúng từng mẫu, bảng SKU khớp tồn kho, quy trình xử lý đơn và quảng cáo trong sàn.","/dich-vu/thuong-mai-dien-tu/tiktok-shop/":"Kết nối nội dung TikTok với danh mục sản phẩm và gian hàng: video gắn đúng sản phẩm, trang sản phẩm khớp video, biến thể và giá đúng, theo dõi đơn và phản hồi sau nội dung.","/dich-vu/thuong-mai-dien-tu/website-ban-hang/":"Website bán hàng như một kênh thương mại điện tử của riêng doanh nghiệp: danh mục, trang sản phẩm, giỏ hàng, thanh toán, đơn hàng và tồn kho dùng chung với các sàn.","/dich-vu/thuong-mai-dien-tu/thiet-lap-gian-hang/":"Mở gian hàng thương mại điện tử bài bản: xác nhận thông tin chủ gian hàng, phân quyền, danh mục và SKU ban đầu, vận chuyển, chính sách bán và trách nhiệm từng người trước khi mở bán.","/dich-vu/thuong-mai-dien-tu/toi-uu-san-pham/":"Rà soát số liệu hai sàn rồi sửa tên, ảnh, thuộc tính, phân loại, bộ quà và đọc đánh giá để khách hiểu đúng sản phẩm, theo hướng dẫn của Shopee và TikTok Shop.","/dich-vu/thuong-mai-dien-tu/quang-cao-san/":"Chọn sản phẩm có lãi và kho thật, đặt từ khóa, giá thầu, ngân sách thử từng bậc, rồi tính lãi sau quảng cáo và đối chiếu đơn hoàn tất trên Shopee, TikTok Shop.","/dich-vu/crm-quan-ly-khach-hang/tu-van-chon-crm/":"ONMATE tư vấn chọn CRM: liệt kê nhu cầu của đội bán hàng, chấm tiêu chí, so sánh vài phương án, chạy thử bằng khách mẫu và tính chi phí sở hữu.","/dich-vu/crm-quan-ly-khach-hang/trien-khai-crm/":"ONMATE triển khai CRM: lộ trình theo giai đoạn, bảng cấu hình trường và quyền, giai đoạn pipeline có điều kiện chuyển, chạy thử bằng khách mẫu và tài liệu bàn giao.","/dich-vu/crm-quan-ly-khach-hang/lead-pipeline/":"ONMATE dựng cách quản lý lead và pipeline trên CRM: trạng thái lead, bảng pipeline, hạn phản hồi theo nguồn, quy tắc phân công, lọc lead rác và trùng, theo dõi tỷ lệ chuyển giai đoạn.","/dich-vu/crm-quan-ly-khach-hang/ket-noi-kenh-vao-crm/":"ONMATE nối các kênh vào CRM: biểu mẫu website, tin nhắn từ Zalo Official Account và fanpage, cuộc gọi, gắn nguồn khách bằng tham số liên kết, nhật ký đồng bộ và xử lý lỗi hay gặp.","/dich-vu/crm-quan-ly-khach-hang/cham-soc-khach-hang-tren-crm/":"ONMATE dựng cách chăm sóc khách trên CRM: việc hôm nay, lịch sử trao đổi, nhóm khách, chuỗi chăm sóc, nhắc mua lại và chăm sóc sau bán.","/dich-vu/crm-quan-ly-khach-hang/bao-cao-dashboard-crm/":"ONMATE dựng báo cáo và dashboard trên CRM: bảng cho chủ cửa hàng, bảng cho từng nhân viên, phễu theo giai đoạn, nguồn khách đem lại đơn, việc trễ hạn và lịch gửi báo cáo.","/dich-vu/ai-tu-dong-hoa/ai-agent/":"ONMATE dựng AI Agent cho doanh nghiệp: chọn việc giao, kiến thức có nguồn, công cụ và quyền, luồng xử lý, chuyển cho người và bộ câu hỏi thử. Không hứa độ chính xác.","/dich-vu/ai-tu-dong-hoa/ai-chatbot/":"ONMATE dựng chatbot AI cho website, Zalo OA, Messenger: kho câu hỏi có nguồn, kịch bản hội thoại, giọng điệu thương hiệu, chuyển nhân viên và báo cáo hội thoại. Không hứa tỷ lệ tự động.","/dich-vu/ai-tu-dong-hoa/ai-customer-care/":"ONMATE dựng AI chăm sóc khách hàng: nhận ticket, phân mức ưu tiên, gợi ý trả lời theo hướng dẫn, bàn giao cho chuyên viên kèm ngữ cảnh và đọc báo cáo ticket. Không hứa tỷ lệ tự xử lý.","/dich-vu/ai-tu-dong-hoa/marketing-automation/":"ONMATE dựng marketing automation: luồng từ đăng ký tới chăm sóc, chia nhóm khách, chuỗi thư theo điều kiện, điều kiện dừng và chuyển cho tư vấn. Không hứa tỷ lệ mở thư hay chuyển đổi.","/dich-vu/ai-tu-dong-hoa/workflow-automation/":"ONMATE dựng workflow automation: sự kiện kích hoạt, điều kiện, hành động, xử lý lỗi, chạy lại không tạo trùng và nhật ký chạy. Không hứa tiết kiệm thời gian.","/dich-vu/ai-tu-dong-hoa/crm-automation/":"ONMATE dựng CRM automation: quy tắc giao người, pipeline, nhắc việc, hồ sơ khách và phân quyền trường dữ liệu trên CRM bạn đang dùng. Không hứa doanh thu.","/dich-vu/du-lieu-phan-tich/ga4/":"ONMATE thiết lập GA4: danh sách sự kiện, tham số, sự kiện chính, kiểm thử bằng DebugView và liên kết chiến dịch. Dựng theo câu hỏi kinh doanh, không hứa kết quả.","/dich-vu/du-lieu-phan-tich/google-tag-manager/":"ONMATE thiết lập Google Tag Manager: đặt tên thẻ, trình kích hoạt, biến, data layer, xem trước trước khi xuất bản và ghi phiên bản. Không hứa kết quả kinh doanh.","/dich-vu/du-lieu-phan-tich/conversion-tracking/":"ONMATE thiết lập đo chuyển đổi: chốt hành động nào là chuyển đổi, nơi xác nhận, chặn đếm đôi, giá trị và đối chiếu với đơn thật. Không hứa kết quả quảng cáo.","/dich-vu/du-lieu-phan-tich/looker-studio/":"ONMATE dựng báo cáo Looker Studio: nối nguồn dữ liệu, chọn biểu đồ theo câu hỏi, bộ lọc cho người xem và phân quyền chia sẻ.","/dich-vu/du-lieu-phan-tich/dashboard/":"ONMATE dựng dashboard quản trị: chọn chỉ số theo quyết định, ghi nguồn và công thức, chỉ định người giữ từng số và đặt cảnh báo.","/dich-vu/du-lieu-phan-tich/crm/":"ONMATE thiết lập CRM (thường là Bitrix24): trường thông tin, pipeline, quy tắc phân công, phát hiện trùng và kết nối nguồn khách.","/dich-vu/dao-tao-digital-marketing/digital-marketing-tong-the/":"Khóa nền tảng giúp học viên nối khách hàng, kênh, nội dung, website và dữ liệu trong một kế hoạch marketing có mục tiêu và chỉ số.","/dich-vu/dao-tao-digital-marketing/google-ads/":"Khóa Google Ads thực hành: dựng cấu trúc chiến dịch, phân nhóm từ khóa theo ý định, viết quảng cáo, đọc truy vấn và kết quả. Bài tập không tự bật chi tiêu.","/dich-vu/dao-tao-digital-marketing/facebook-ads/":"Khóa Facebook Ads thực hành: chọn mục tiêu theo mục tiêu kinh doanh, mô tả nhóm khách, viết nội dung theo mục tiêu, kiểm tra điểm đến và đánh giá chất lượng lead.","/dich-vu/dao-tao-digital-marketing/seo/":"Khóa SEO thực hành trên website mẫu: nghiên cứu nhu cầu, rà onpage, kiểm tra kỹ thuật, viết nội dung hữu ích và theo dõi tiến triển. Mỗi phát hiện có bằng chứng và hướng sửa.","/dich-vu/dao-tao-digital-marketing/ai-marketing/":"Khóa AI Marketing thực hành: chọn tác vụ phù hợp, viết yêu cầu có nguồn, kiểm chứng bản nháp và duyệt đầu ra; biết thông tin nào từ nguồn và điểm nào cần kiểm tra.","/dich-vu/dao-tao-digital-marketing/dao-tao-doi-ngu-marketing-noi-bo/":"Chương trình đào tạo nội bộ theo vai trò: rà năng lực đầu vào, chọn kỹ năng cần bù, workshop theo việc thật và bài tập phối hợp giữa các vị trí."};
window.__jr = true; // tells the guard in the page head that this script is running

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const pad2 = n => String(n).padStart(2, '0');
const HALF_FOV = Math.tan((23.5 * Math.PI) / 180); // solar.js camera: 47 degrees vertical
const DUR = { stage: 3600, intro: 4400, map: 2800, reframe: 2200, home: 2000 }; // flight times in ms (home: back to the Earth): they start moving at once (launch easing) and settle softly
// the scene's scripts are asked for by modulepreload links in the page head (so they download beside the styles); the planet pictures are asked for quietly once the page is up
const PICTURES = ['sun', 'mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'].map(id => (id === 'earth' ? '/assets/earth.jpg' : `/assets/solar/${id}.jpg`)).concat('/assets/solar/moon.jpg', '/assets/clouds.png', '/assets/solar/rings.png');

const cabin = $('#buong-lai');
const win = $('#jr-window');

try {
  if (!cabin || !win) throw new Error('journey markup not found');
  boot();
} catch (error) {
  // fall back to the static page: drop the live layout and the reveal-on-scroll gate
  console.warn('Về ONMATE journey fell back to the static page:', error);
  cabin?.classList.remove('is-live', 'is-loading', 'is-3d', 'is-map');
  document.documentElement.classList.remove('pw-js', 'jr-live');
  for (const id of ['jr-bar', 'jr-deck']) { const el = document.getElementById(id); if (el) el.hidden = true; } // the start script showed them for the first frame
}

function boot() {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let userPaused = reduceMotion.matches;
  const paused = () => userPaused;

  /* ---------- goal data (read from the markup) ---------- */
  const info = $$('.jr-stage', cabin).map((li, i) => ({
    li,
    i,
    body: li.dataset.body,
    accent: li.dataset.accent,
    goal: li.dataset.goal ?? '',
    tag: li.dataset.tag ?? '',
    group: li.dataset.group ?? '',
    badge: $('.jr-badge', li)?.innerHTML ?? '',
    moons: JSON.parse(li.dataset.moons || '[]'),
    h2: $('h2', li)
  }));
  if (!info.length) throw new Error('no stages');
  const last = info.length - 1;

  const consoleBox = $('#jr-console');
  const headBox = $('#jr-head');
  const bar = $('#jr-bar');
  const barBadge = $('#jr-bar-badge');
  const introBadge = barBadge?.innerHTML ?? '';
  const sizeButton = $('#jr-size');
  const stepsBox = $('#jr-steps');
  const barKicker = $('#jr-bar-k');
  const barTitle = $('#jr-bar-t');
  const bodyBox = $('#jr-body');
  const scrollBox = $('#jr-scroll');
  const back = $('#jr-back');
  const menuButton = $('#jr-menu-btn');
  const deck = $('#jr-deck');
  const mapButton = $('#jr-map');
  const motionButton = $('#jr-motion');
  const scenicButton = $('#jr-scenic');
  const cap = $('#jr-cap');
  const prevArrow = $('#jr-prev');
  const nextArrow = $('#jr-next');
  const rail = $('#jr-rail');
  const railButtons = $$('button', rail);
  const pinsBox = $('#jr-pins');
  const pins = $$('.jr-pin', pinsBox);
  const moonsBox = $('#jr-moons');
  const lock = $('#jr-lock');
  const lockName = $('#jr-lock-name');
  const fallbackOrb = $('#jr-fallback-orb');
  const live = $('#jr-announce');
  const hint = $('#jr-hint');
  const footer = $('.site-footer');
  const menu = $('.jr-menu', cabin); // phones: the row of cards
  const cardItems = $$('li', menu);
  const cards = $$('.jr-pick', menu);

  let cur = 0;
  let mode = 'idle'; // idle | stage: what the 3D scene is currently showing
  let mapOn = false; // c2: no map. Boarding = the Earth with a ring of ten cards turning around it
  let scenic = false;
  let panel = 'open'; // open | folded | away: the panel is on screen from the first frame (away: shown as a bar while the ship flies)
  let foldPref = false; // the viewer folded the panel on purpose: keep it folded while the ship flies on
  const sideQuery = matchMedia('(min-width: 1000px), (min-width: 600px) and (max-height: 519px)'); // card on the left of the window, otherwise a sheet at its bottom
  const isSide = () => sideQuery.matches;
  // phones: no map. The planet of the chosen situation fills the top, a swipeable row of cards sits in a three-step sheet (collapsed / half / full), services circle the planet
  const phoneQuery = matchMedia('(max-width: 599.98px)');
  const isPhone = () => phoneQuery.matches;
  const layoutName = () => (isPhone() ? 'phone' : isSide() ? 'side' : 'sheet');
  const SNAPS = ['peek', 'half', 'full'];
  let snap = 'peek'; // phones: how far the sheet is pulled up
  let snapBefore = 'peek'; // the step to go back to when the list closes
  let listOn = false; // phones: the "Danh sách" button shows all situations as a vertical list
  let dragged = 0; // time the last sheet drag ended: the click that follows a drag must not toggle the sheet
  let drag = null; // the sheet drag in progress
  let pendingFocus = false; // the viewer asked for this goal from the text: move focus to its heading once the ship arrives
  let introFlight = false; // c2: the first flight starts from the Earth like every other one
  let scene = null;
  let canvas = null;
  let introDone = false;
  let lastKey = '';
  let lastFree = null; // the part of the window the planet (or the map) was last centred in
  let flightEnd = 0;
  let lockFrom = 0; // the reticle may lock from here: a launch-eased flight has nearly stopped for its last stretch
  let loop = 0;
  let lockOn = false;
  let lockTrack = null;
  let renderedCur = -1;
  const vis = { cabin: true };

  const say = text => { if (live) live.textContent = text; };
  const isIntro = () => cabin.dataset.state === 'intro';
  // the canvas may display at a slightly different width than innerWidth (scrollbar), solar.js projects with innerWidth
  let kxMemo = 0; // dropped when the canvas is resized
  const canvasScale = () => (canvas ? (kxMemo ||= canvas.getBoundingClientRect().width / innerWidth || 1) : 1);
  // layout reads (window / canvas rectangles, offsets) are only needed when the layout changes: read them together, at most every 250 ms
  const geo = { at: -1e9, box: null, kx: 1, ol: 0, ot: 0, moons: false };
  function geom(now) {
    if (!geo.box || now - geo.at > 250) {
      geo.at = now;
      geo.box = win.getBoundingClientRect();
      geo.kx = canvasScale();
      geo.ol = win.offsetLeft;
      geo.ot = win.offsetTop;
      geo.moons = Boolean(moonsBox?.offsetParent);
      if (geo.moons) moons.forEach(el => { el.dataset.half = String(el.offsetWidth / 2 + 6); });
    }
    return geo;
  }
  const cssSet = (el, name, value) => { if (el.__css?.[name] === value) return; (el.__css ||= {})[name] = value; el.style.setProperty(name, value); };
  const texture = id => (id === 'earth' ? '/assets/earth.jpg' : `/assets/solar/${id}.jpg`); // the moon has its own file in /assets/solar too

  cabin.classList.add('is-live');
  document.documentElement.classList.add('jr-live');
  cabin.classList.toggle('is-map', mapOn);
  cabin.dataset.layout = layoutName();
  cabin.dataset.snap = snap;
  cabin.dataset.tab = 'look';
  [bar, back, deck, rail, prevArrow, nextArrow, stepsBox, sizeButton].forEach(el => { if (el) el.hidden = false; });

  /* ---------- state -> markup ---------- */
  function renderBar() {
    const s = info[cur];
    const intro = isIntro();
    const phone = isPhone();
    let kicker;
    let title;
    if (phone && (snap === 'peek' || listOn)) { kicker = 'Hành trình khách hàng'; title = 'Chọn tình huống giống bạn nhất.'; } // the heading of the page: the sheet is pulled up to read a situation
    else if (intro) { kicker = 'Hành trình khách hàng'; title = `${info.length} tình huống thường gặp`; }
    else if (panel === 'away') { kicker = 'Đang chuyển tình huống'; title = `${s.tag}…`; }
    else { kicker = `Tình huống ${pad2(cur + 1)} / ${pad2(info.length)}`; title = panel === 'open' ? s.group : s.goal; } // open: the situation is the heading below, folded: the bar has to say it
    barKicker.textContent = kicker;
    barTitle.textContent = title;
    if (barBadge) barBadge.innerHTML = intro && !phone ? introBadge : s.badge;
    if (stepsBox) stepsBox.dataset.step = intro ? '0' : panel === 'away' ? '1' : stepBottom ? '3' : '2';
  }

  // step 3 ("Gửi yêu cầu") lights up once the viewer has read down to the contact button
  let stepBottom = false;
  function updateStep() {
    const next = scrollBox.scrollTop + scrollBox.clientHeight >= scrollBox.scrollHeight - 48;
    if (next === stepBottom) return;
    stepBottom = next;
    renderBar();
  }
  scrollBox?.addEventListener('scroll', updateStep, { passive: true });

  function setPanel(next) {
    panel = next;
    geo.box = null;
    cabin.dataset.panel = next;
    bar.setAttribute('aria-expanded', String(isPhone() ? snap !== 'peek' : next === 'open'));
    if (bodyBox) bodyBox.inert = next !== 'open';
    consoleBox.inert = scenic || isIntro(); // c2: while the ring is up the console is out of sight
    renderBar();
    syncFree();
  }

  function render() {
    const s = info[cur];
    info.forEach(item => item.li.classList.toggle('is-current', item.i === cur));
    cabin.dataset.accent = s.accent;
    if (cap) { $('b', cap).textContent = `${pad2(cur + 1)} · ${s.tag}`; $('span', cap).textContent = s.goal; }
    if (lockName) lockName.textContent = s.tag;
    railButtons.forEach((button, i) => {
      if (i === cur) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    pins.forEach((pin, i) => pin.classList.toggle('is-cur', i === cur));
    cards.forEach((card, i) => { if (i === cur) card.setAttribute('aria-current', 'true'); else card.removeAttribute('aria-current'); });
    cardTo(cur);
    prevArrow?.setAttribute('aria-disabled', String(cur === 0));
    nextArrow?.setAttribute('aria-disabled', String(cur === last));
    fallbackOrb?.style.setProperty('--tex', `url(${texture(s.body)})`);
    if (renderedCur !== cur && scrollBox) requestAnimationFrame(() => { scrollBox.scrollTop = 0; stepBottom = false; renderBar(); }); // not inline: writing a scroll offset forces a layout in the middle of the click handler
    renderedCur = cur;
    renderBar();
  }

  /* ---------- camera framing: fit the planet (or the whole system) into the free part of the control window ---------- */
  // The cabin is pinned to the viewport while it is on screen, so the offset boxes of its children are their on-screen boxes.
  // The window and the panel only change size with the viewport (the observer below drops these): measured right after the panel changed state they would force a full layout inside the click handler.
  // Side layout (desktop): the panel is a card on the left, the body is centred in the window to its right. Sheet layout (phones, tablets): the panel is a sheet at the bottom, the body is centred above it.
  let lay = null;
  const cssPx = (name, fallback) => { const v = parseFloat(getComputedStyle(consoleBox).getPropertyValue(name)); return Number.isFinite(v) ? v : fallback; };
  const layout = () => (lay ||= { side: isSide(), box: { left: win.offsetLeft, top: win.offsetTop, width: win.offsetWidth, height: win.offsetHeight }, left: consoleBox.offsetLeft, width: consoleBox.offsetWidth, bar: cssPx('--jr-bar', 64), steps: cssPx('--jr-steps', 34), peek: cssPx('--jr-peek', 218), room: {} });
  const pinned = () => layout().box;
  const resizeWatch = 'ResizeObserver' in window ? new ResizeObserver(() => { lay = null; kxMemo = 0; geo.box = null; layout(); canvasScale(); }) : null; // observer callbacks run after layout: measuring here is free, so the click handler finds the numbers ready
  [win, bar, consoleBox].forEach(el => el && resizeWatch?.observe(el));

  // sheet layout: how tall the open sheet is, measured up from the bottom of the window. While a situation is shown the sheet is counted at its largest, so the body does
  // not move when the viewer opens a question; while boarding it is as tall as the list.
  // phones: how tall the sheet is at each step, in px (the window is the reference; the numbers are written to --jr-sh for the CSS)
  function snapPx(name = snap) {
    const { box, peek } = layout();
    const h = box.height;
    if (name === 'peek') return Math.round(peek);
    if (name === 'half') return Math.round(clamp(h * 0.52, 290, h * 0.62));
    return Math.round(clamp(h * 0.72, peek + 110, h - 90));
  }

  function reserveHeight() {
    if (isPhone()) return snapPx() - 14; // the sheet stands 6px above the bottom of the window: the caller adds 20 (that is 12px of air above the sheet)
    const { bar: barH, steps, room: rooms } = layout();
    const state = isIntro() ? 'intro' : 'goal';
    const maxH = (rooms[state] ??= parseFloat(getComputedStyle(scrollBox).maxHeight)); // the largest the sheet gets in this state (CSS: --jr-ph)
    const room = Number.isFinite(maxH) ? maxH : scrollBox.scrollHeight;
    const bodyH = state === 'intro' ? Math.min(scrollBox.scrollHeight, room) : room;
    return barH + (state === 'intro' ? 0 : steps) + bodyH + 3;
  }

  // the window minus the part the panel covers: the body is centred in what is left (the whole window when the viewer only looks around)
  function focusBox() {
    const { box, side, left, width } = layout();
    if (scenic || panel === 'folded' || (mapOn && !isIntro())) return box;
    if (side) {
      const from = Math.max(box.left, left + width + 18);
      const free = { left: from, top: box.top, width: box.left + box.width - from, height: box.height };
      return free.width < 240 ? box : free;
    }
    const reserve = clamp(reserveHeight() + 20, 0, box.height);
    const free = { left: box.left, top: box.top, width: box.width, height: box.height - reserve };
    if (isPhone()) return { ...free, height: Math.max(free.height, 120) };
    if (isIntro()) return free.height < 120 ? box : free; // the map goes above the list when there is room, otherwise behind it
    return { ...free, height: Math.max(free.height, 150) };
  }

  // tell the CSS how much of the window the panel takes (the picture that replaces the 3D scene sits beside or above it)
  function syncFree() {
    const open = panel !== 'folded' && !scenic;
    const { box, side, left, width } = layout();
    const l = open && side ? clamp(left + width + 12 - box.left, 0, box.width * 0.7) : 0;
    const b = open && !side ? clamp(reserveHeight() + 20, 0, box.height * 0.7) : 0;
    win.style.setProperty('--jr-free-l', `${Math.round(l)}px`);
    win.style.setProperty('--jr-free-b', `${Math.round(b)}px`);
  }

  function place(box) {
    const kx = canvasScale();
    return { x: ((box.left + box.width / 2) / kx - innerWidth / 2) / innerWidth, y: (box.top + box.height / 2 - innerHeight / 2) / innerHeight, kx };
  }

  function stageView(id, box) {
    const { x, y } = place(box);
    const fit = Math.max(1, 0.85 / (innerWidth / innerHeight));
    const have = innerHeight / 2 / ((id === 'saturn' ? 6 : 3.4) * HALF_FOV * fit); // planet radius in px at zoom 1
    const fill = isPhone() ? (id === 'saturn' ? 0.36 : id === 'sun' ? 0.5 : 0.55) : id === 'saturn' ? 0.4 : id === 'sun' ? 0.5 : 0.52; // phones leave room around the planet for the orbiting chips
    const want = (fill * Math.min(box.width, box.height)) / 2;
    return { x, y, zoom: clamp(have / want, 0.25, 4) };
  }

  // the caption line under the map sits 34px above the bottom of the window: the map is framed above it
  const CAPTION = 44;

  function overviewView(whole, pitch, yaw) {
    const box = { ...whole, height: Math.max(whole.height - CAPTION, 80) };
    const { x, y, kx } = place(box);
    const base = innerWidth < 700 ? 340 : 145;
    const px = Math.min((box.width / kx) * 0.92 / 118, (box.height * 0.9) / (112 * Math.sin(pitch) + 16)); // pixels per world unit
    return { x, y, zoom: clamp(innerHeight / (2 * HALF_FOV * base * px), 0.3, 3), pitch, yaw };
  }

  const jump = () => userPaused;
  const moonYaw = () => {
    const p = scene.positionOf?.('moon');
    return p ? Math.atan2(-p.x, -p.z) + 0.55 : undefined;
  };

  function startFlight(ms, early = 0) {
    flightEnd = performance.now() + (jump() ? 0 : ms);
    lockFrom = flightEnd - (jump() ? 0 : early);
  }

  // the sun is lit from inside: face it straight on; planets are aimed at their sunlit side (the scene does that for planets only: the moon is given its yaw)
  const stageOptions = (s, view) => (s.body === 'sun' ? { ...view, pin: true } : s.body === 'moon' ? { ...view, pin: true, yaw: moonYaw() } : { ...view, pin: true, yaw: undefined, lit: 0.55 });

  function flyTo(force = false, ms) {
    if (isIntro()) { flyHome(force, ms); return; } // c2: boarding looks at the Earth, not at a situation's planet
    if (!scene || mode !== 'stage' || mapOn) return;
    const s = info[cur];
    const box = focusBox();
    const key = `stage|${cur}|${scenic}|${[box.left, box.top, box.width, box.height].map(Math.round).join('|')}`;
    if (!force && key === lastKey) return;
    lastKey = key;
    lastFree = box;
    const options = stageOptions(s, stageView(s.body, box));
    const duration = ms ?? (introFlight ? DUR.intro : DUR.stage);
    introFlight = false;
    scene.focus(s.body, { ...options, instant: force === 'instant', duration, launch: ms === undefined });
    startFlight(duration, ms === undefined ? 500 : 0);
    beginLock();
    placeShip();
  }

  // the system seen from slightly above; under the boarding menu it is seen almost edge-on, as a wide band of planets
  const mapPitch = box => (box.height < pinned().height - 40 ? 0.34 : 0.9);

  function flyMap(instant = false, yaw = 0.3) {
    if (!scene) return;
    const box = focusBox();
    lastKey = `map|${cur}`;
    lastFree = box;
    scene.focus('overview', { ...overviewView(box, mapPitch(box), yaw), instant, duration: DUR.map, launch: true });
    startFlight(DUR.map);
  }

  /* ---------- the ship: the window it looks out of, and the slow drift of the camera while it cruises ---------- */
  let shipKey = '';
  function placeShip(snap = false) {
    if (!scene?.hasShip) return;
    const box = pinned();
    const kx = canvasScale();
    const place = { l: box.left / kx / innerWidth, r: (box.left + box.width) / kx / innerWidth, t: box.top / innerHeight, b: (box.top + box.height) / innerHeight };
    const visible = mode === 'stage' && !isIntro(); // c2: the ship's window frames the flight and the situation, not the Earth with the ring
    const key = `${visible}|${Object.values(place).map(v => v.toFixed(5)).join('|')}`;
    if (!snap && key === shipKey) return; // nothing moved: the cabin geometry is rebuilt on every call, so do not ask twice
    shipKey = key;
    scene.setShip({ visible, box: place, snap });
  }

  function syncCruise() { scene?.setCruise?.(mode === 'stage' && !mapOn && !isIntro() && !userPaused); }

  /* ---------- reticle that locks onto the planet once the flight has settled ---------- */
  function beginLock() {
    lockOn = false;
    cabin.classList.remove('is-lock');
    lockTrack = { since: performance.now(), at: performance.now(), still: 0, x: 0, y: 0, r: 0 };
  }

  let lockAt = 0;
  function updateLock(now) {
    if (lockOn && now - lockAt < 50) return; // settled: the reticle only follows slow drift
    lockAt = now;
    const s = info[cur];
    const p = scene.screenOf(s.body);
    if (!p || !p.front || !lockTrack) return;
    const { box, kx } = geom(now);
    const x = p.x * kx - box.left;
    const y = p.y - box.top;
    const r = p.r * kx;
    const k = s.body === 'saturn' ? 1.9 : 1.14;
    cssSet(lock, '--lx', `${x.toFixed(1)}px`);
    cssSet(lock, '--ly', `${y.toFixed(1)}px`);
    cssSet(lock, '--ls', `${clamp(2 * r * k + 34, 64, Math.max(64, Math.min(box.width - 56, Math.max(box.height * 0.7, box.height - 120)))).toFixed(0)}px`);
    if (lockOn) return;
    const moved = Math.hypot(x - lockTrack.x, y - lockTrack.y) + Math.abs(r - lockTrack.r);
    lockTrack.x = x;
    lockTrack.y = y;
    lockTrack.r = r;
    if (moved >= 0.8) { lockTrack.still = 0; lockTrack.at = now; } else lockTrack.still += 1;
    const settled = lockTrack.still >= 3 && now - lockTrack.at > 250 && now >= lockFrom;
    if (settled || now > flightEnd + 1500) {
      lockOn = true;
      cabin.classList.add('is-lock');
      arrive();
    }
  }

  let pinAt = 0;
  const PIN_GAP = 38; // pin centres closer than this overlap: the moon sits right beside the Earth in the map
  function updatePins(now) {
    if (now - pinAt < 33) return;
    pinAt = now;
    const { box, kx } = geom(now);
    const spots = info.map(item => {
      const p = scene.screenOf(item.body);
      return p ? { x: p.x * kx - box.left, y: p.y - box.top, front: p.front } : null;
    });
    const home = info.findIndex(item => item.body === 'earth');
    const moon = info.findIndex(item => item.body === 'moon');
    if (moon >= 0 && home >= 0 && spots[moon] && spots[home]) {
      const dx = spots[moon].x - spots[home].x;
      const dy = spots[moon].y - spots[home].y;
      const d = Math.hypot(dx, dy);
      if (d < PIN_GAP) {
        const ux = d > 1 ? dx / d : 0.7;
        const uy = d > 1 ? dy / d : -0.7;
        spots[moon].x = spots[home].x + ux * PIN_GAP;
        spots[moon].y = spots[home].y + uy * PIN_GAP;
      }
    }
    pins.forEach((pin, i) => {
      const p = spots[i];
      const inside = p && p.front && p.x > 8 && p.y > 30 && p.x < box.width - 8 && p.y < box.height - 40;
      cssSet(pin, '--x', `${inside ? p.x.toFixed(1) : -999}px`);
      cssSet(pin, '--y', `${inside ? p.y.toFixed(1) : -999}px`);
    });
  }

  /* ---------- the service chips: the services of this situation circle the backdrop body (the same links are in the panel) ---------- */
  let moons = [];
  let moonsFor = -1;
  let moonT = 0;
  let moonLast = 0;
  let moonDraw = 0;
  let moonHover = false;
  let moonPick = null; // the chip whose explanation is open
  let moonCard = null;
  let moonsPhone = false;
  const phoneMoons = () => (snap === 'full' ? 4 : innerWidth >= 360 ? 6 : 5); // all six services fit around the planet from 360px wide; narrower windows get five; with the sheet pulled up the planet has little room, so four wider chips

  function buildMoons() {
    moonsBox.textContent = '';
    moonPick = null;
    moonCard = null;
    for (const part of ['is-back', 'is-front']) { const ring = document.createElement('i'); ring.className = `jr-ring ${part}`; ring.setAttribute('aria-hidden', 'true'); moonsBox.append(ring); }
    moonsFor = cur;
    moonsPhone = isPhone();
    moons = info[cur].moons.slice(0, moonsPhone ? phoneMoons() : undefined).map(([title, href]) => {
      const link = document.createElement('a');
      link.className = 'jr-moon';
      link.href = href;
      link.tabIndex = -1; // the same links are in the panel; these are for the pointer
      link.dataset.info = SVC_INFO[href] ?? '';
      const label = document.createElement('span'); // its own element so a long title can be cut with an ellipsis
      label.textContent = title;
      link.append(label);
      moonsBox.append(link);
      return link;
    });
    geo.box = null;
  }
  moonsBox?.addEventListener('pointerover', event => { moonHover = Boolean(event.target.closest?.('.jr-moon')); });
  moonsBox?.addEventListener('pointerout', () => { moonHover = false; });
  moonsBox?.addEventListener('click', event => {
    const chip = event.target.closest?.('.jr-moon');
    if (!chip || isPhone() || !chip.dataset.info) return;
    event.preventDefault();
    pickMoon(chip === moonPick ? null : chip);
  });
  document.addEventListener('pointerdown', event => { if (moonPick && !event.target.closest?.('.jr-moon, .jr-moon-card')) pickMoon(null); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && moonPick) pickMoon(null); });
  function pickMoon(chip) {
    moonPick = chip;
    moonCard?.remove();
    moonCard = null;
    moons.forEach(el => el.classList.toggle('is-pick', el === chip));
    if (!chip) return;
    const card = document.createElement('div');
    card.className = 'jr-moon-card';
    card.setAttribute('role', 'group');
    card.setAttribute('aria-label', chip.textContent);
    const title = document.createElement('b');
    title.textContent = chip.textContent;
    const text = document.createElement('p');
    text.textContent = chip.dataset.info;
    const go = document.createElement('a');
    go.className = 'jr-moon-go';
    go.href = chip.getAttribute('href');
    go.innerHTML = 'Xem dịch vụ <span aria-hidden="true">→</span>';
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'jr-moon-x';
    close.setAttribute('aria-label', 'Đóng');
    close.textContent = '×';
    close.addEventListener('click', () => pickMoon(null));
    card.append(title, text, go, close);
    moonsBox.append(card);
    moonCard = card;
    moonDraw = 0;
    updateMoons(performance.now()); // placed at once
  }
  function placeMoonCard(left, top, free) {
    const x = parseFloat(moonPick.style.getPropertyValue('--mx')) || 0;
    const y = parseFloat(moonPick.style.getPropertyValue('--my')) || 0;
    cssSet(moonCard, '--cw', Math.min(free.width - 16, free.height < 420 ? 520 : 300).toFixed(0) + 'px'); // a short free area (tablet) gets a wider, flatter card
    const w = moonCard.offsetWidth;
    const h = moonCard.offsetHeight;
    const fitBelow = y + 26 + h <= top + free.height - 6;
    const fitAbove = y - 26 - h >= top + 6;
    const below = fitBelow || (!fitAbove && top + free.height - y >= y - top); // below the chip, else above it, else where there is more room
    cssSet(moonCard, '--cx', clamp(x - w / 2, left + 8, Math.max(left + 8, left + free.width - w - 8)).toFixed(1) + 'px');
    cssSet(moonCard, '--cy', (below ? y + 26 : Math.max(top + 6, y - 26 - h)).toFixed(1) + 'px');
  }

  function updateMoons(now) {
    if (!moonsBox) return;
    if (moonsFor !== cur || moonsPhone !== isPhone() || (moonsPhone && moons.length !== Math.min(phoneMoons(), info[cur].moons.length))) buildMoons();
    const dt = moonLast ? Math.min(0.1, (now - moonLast) / 1000) : 0;
    moonLast = now;
    if (!userPaused && !moonHover && !moonPick) moonT += dt;
    if (now - moonDraw < 32) return; // the orbit is slow: ~30 updates a second are plenty
    moonDraw = now;
    const { box, kx, ol, ot, moons: shown } = geom(now);
    if (!shown) { if (moonPick) pickMoon(null); cssSet(moonsBox, '--ro', '0'); return; } // hidden on narrow windows: the panel lists every service
    const s = info[cur];
    const p = scene.screenOf(s.body);
    if (!p || !p.front) return;
    const cx = p.x * kx - box.left;
    const cy = p.y - box.top;
    const radius = p.r * kx;
    const free = lastFree ?? focusBox();
    const left = free.left - ol;
    const top = free.top - ot;
    const phone = isPhone();
    // phones: a flat ring that is as wide as the window allows (the chips are short), a little taller than on desktop so neighbours never touch
    const rx = phone ? Math.max(70, Math.min(radius * (s.body === 'saturn' ? 1.6 : 1.4) + 34, free.width / 2 - 62)) : Math.min(radius * (s.body === 'saturn' ? 1.95 : 1.62) + 44, free.width / 2 - 90);
    const ry = phone ? Math.max(26, Math.min(rx * 0.54, free.height / 2 - 24)) : Math.min(rx * 0.32, Math.max(24, free.height / 2 - 28));
    if (phone) cssSet(moonsBox, '--mw', `${Math.floor(clamp(rx * (moons.length > 5 ? 0.86 : moons.length > 4 ? 1.05 : 1.3) * Math.min(1, 0.4 + ry / rx), 70, 122))}px`); // a flatter ring (the sheet is pulled up) means less room between neighbours: narrower chips // neighbours on the flat of the ring are about one radius apart: a chip must be narrower than that
    const tilt = phone ? -0.12 : -0.2;
    const cos = Math.cos(tilt);
    const sin = Math.sin(tilt);
    moons.forEach((el, k) => {
      const angle = moonT * 0.13 + (k / moons.length) * Math.PI * 2 + (phone ? 0.5 : 0);
      const x = Math.cos(angle) * rx;
      const y = Math.sin(angle) * ry;
      const dx = x * cos - y * sin;
      const dy = x * sin + y * cos;
      const depth = Math.sin(angle); // above 0: on the near side of the planet
      const half = Number(el.dataset.half) || 40;
      const behind = depth < 0;
      const hidden = !phone && behind && Math.hypot(dx, dy) < radius * 0.96; // a phone keeps every chip: the far ones are only dimmed
      cssSet(el, '--mx', `${clamp(cx + dx, left + half, left + free.width - half).toFixed(1)}px`);
      cssSet(el, '--my', `${clamp(cy + dy, top + 18, top + free.height - 18).toFixed(1)}px`);
      cssSet(el, '--ms', (0.88 + 0.06 * (depth + 1)).toFixed(3));
      cssSet(el, '--mo', hidden ? '0' : behind ? (phone ? '0.7' : '0.5') : '1');
      cssSet(el, '--mz', behind ? '1' : '3');
      if (el === moonPick) { cssSet(el, '--mo', '1'); cssSet(el, '--mz', '4'); }
      const events = hidden ? 'none' : '';
      if (el.style.pointerEvents !== events) el.style.pointerEvents = events;
    });
    cssSet(moonsBox, '--ocx', `${cx.toFixed(1)}px`);
    cssSet(moonsBox, '--ocy', `${cy.toFixed(1)}px`);
    cssSet(moonsBox, '--orx', `${rx.toFixed(1)}px`);
    cssSet(moonsBox, '--ory', `${ry.toFixed(1)}px`);
    cssSet(moonsBox, '--otilt', `${tilt}rad`);
    cssSet(moonsBox, '--orad', `${radius.toFixed(1)}px`);
    cssSet(moonsBox, '--ro', '1');
    if (moonPick && moonCard) placeMoonCard(left, top, free);
  }

  /* ---------- the panel ---------- */
  bar.addEventListener('click', () => {
    if (isPhone()) {
      if (performance.now() - dragged < 400) return; // this click is the end of a drag
      if (listOn) setList(false);
      else setSnap(snap === 'peek' ? 'half' : 'peek');
      return;
    }
    if (panel === 'open') { foldPref = true; setPanel('folded'); } else { foldPref = false; setPanel('open'); }
    reframe();
  });

  /* ---------- phones: the sheet has three steps; its head is the handle (drag it, tap it, or use the arrow keys) ---------- */
  function setSnap(next, { fly = true } = {}) {
    if (!SNAPS.includes(next)) return;
    snap = next;
    cabin.dataset.snap = next;
    cabin.style.removeProperty('--jr-drag');
    cabin.style.setProperty('--jr-sh', `${snapPx(next)}px`);
    bar.setAttribute('aria-expanded', String(next !== 'peek'));
    renderBar();
    if (scrollBox) requestAnimationFrame(() => { scrollBox.scrollTop = 0; });
    if (next === 'peek') cardTo(cur, false);
    syncFree();
    if (fly) reframe(1000);
  }

  // the sheet height follows the window (rotation, address bar): written to the CSS without moving the camera
  let sheetFor = '';
  function syncSheet() {
    if (!isPhone()) return;
    const px = snapPx();
    const key = `${snap}|${px}`;
    if (key === sheetFor) return;
    sheetFor = key;
    cabin.style.setProperty('--jr-sh', `${px}px`);
  }

  headBox?.addEventListener('pointerdown', event => {
    if (!isPhone() || (event.pointerType === 'mouse' && event.button !== 0)) return;
    drag = { id: event.pointerId, y: event.clientY, h: snapPx(), moved: false, speed: 0, lastY: event.clientY, lastT: performance.now() };
  });
  headBox?.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    const now = performance.now();
    if (!drag.moved) {
      if (Math.abs(event.clientY - drag.y) < 7) return;
      drag.moved = true;
      headBox.setPointerCapture?.(event.pointerId); // only now: capturing at once would redirect the tap's click
      cabin.classList.add('is-drag');
    }
    drag.speed = (drag.lastY - event.clientY) / Math.max(1, now - drag.lastT); // px per ms, upwards positive
    drag.lastY = event.clientY;
    drag.lastT = now;
    const h = clamp(drag.h - (event.clientY - drag.y), snapPx('peek') - 24, snapPx('full') + 12);
    cabin.style.setProperty('--jr-drag', `${Math.round(h)}px`);
  });
  const endDrag = event => {
    if (!drag || event.pointerId !== drag.id) return;
    const state = drag;
    drag = null;
    if (!state.moved) return;
    dragged = performance.now();
    cabin.classList.remove('is-drag');
    const h = parseFloat(cabin.style.getPropertyValue('--jr-drag')) || state.h;
    const want = h + clamp(state.speed, -2, 2) * 150;
    const to = SNAPS.reduce((best, name) => (Math.abs(snapPx(name) - want) < Math.abs(snapPx(best) - want) ? name : best), 'peek');
    if (listOn) quitList();
    sheetFor = '';
    setSnap(to);
  };
  headBox?.addEventListener('pointerup', endDrag);
  headBox?.addEventListener('pointercancel', endDrag);
  bar.addEventListener('keydown', event => {
    if (!isPhone() || (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')) return;
    event.preventDefault();
    if (listOn) setList(false);
    setSnap(SNAPS[clamp(SNAPS.indexOf(snap) + (event.key === 'ArrowUp' ? 1 : -1), 0, SNAPS.length - 1)]);
  });

  // the list: all situations one under the other, in the pulled-up sheet
  function quitList() {
    listOn = false;
    cabin.classList.remove('is-list');
    mapButton?.setAttribute('aria-pressed', 'false');
  }
  function setList(on) {
    if (on === listOn || !isPhone()) return;
    if (on) {
      listOn = true;
      cabin.classList.add('is-list');
      mapButton?.setAttribute('aria-pressed', 'true');
      snapBefore = snap;
      setSnap('full');
      requestAnimationFrame(() => cards[cur]?.scrollIntoView({ block: 'nearest' }));
    } else {
      quitList();
      setSnap(snapBefore === 'full' ? 'half' : snapBefore);
    }
    say(on ? 'Đã mở danh sách các tình huống.' : 'Đã đóng danh sách.');
  }

  // the row of cards: swiping and stopping flies to that situation; tapping a card opens it
  function cardTo(index, smooth = true) {
    if (!isPhone() || !menu) return;
    requestAnimationFrame(() => {
      const item = cardItems[index];
      if (!item || listOn || !item.offsetWidth) return;
      const left = Math.round(item.offsetLeft - (menu.clientWidth - item.offsetWidth) / 2);
      if (Math.abs(menu.scrollLeft - left) < 3) return;
      menu.scrollTo({ left, behavior: smooth && !reduceMotion.matches ? 'smooth' : 'instant' });
    });
  }
  let menuTimer = 0;
  function settleCards() {
    if (!isPhone() || listOn || snap !== 'peek' || !menu.clientWidth) return;
    if (menu.contains(document.activeElement) && document.activeElement.matches(':focus-visible')) return; // keyboard: Enter chooses, Tab only browses
    const mid = menu.scrollLeft + menu.clientWidth / 2;
    let best = cur;
    let gap = Infinity;
    cardItems.forEach((item, i) => {
      const d = Math.abs(item.offsetLeft + item.offsetWidth / 2 - mid);
      if (d < gap) { gap = d; best = i; }
    });
    if (best !== cur) go(best);
  }
  menu?.addEventListener('scroll', () => {
    if (!isPhone() || listOn) return;
    clearTimeout(menuTimer);
    menuTimer = setTimeout(settleCards, 280);
  }, { passive: true });

  // the three tabs of a situation (every layout): what ONMATE looks at | the services | quick questions
  const TABS = [['look', 'Xem gì'], ['rel', 'Dịch vụ'], ['qa', 'Hỏi nhanh']];
  const tabLists = [];
  info.forEach(item => {
    const art = $('article', item.li);
    const first = $('.jr-part', art);
    if (!art || !first) return;
    const base = item.li.id;
    const list = document.createElement('div');
    list.className = 'jr-tabs';
    list.setAttribute('role', 'tablist');
    list.setAttribute('aria-label', 'Nội dung tình huống');
    TABS.forEach(([key, label]) => {
      const part = $(`.jr-${key}`, art);
      if (!part) return;
      part.id ||= `${base}-p-${key}`;
      part.setAttribute('role', 'tabpanel');
      part.setAttribute('aria-labelledby', `${base}-tab-${key}`);
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'jr-tab';
      tab.id = `${base}-tab-${key}`;
      tab.dataset.tab = key;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', part.id);
      tab.textContent = label;
      list.append(tab);
    });
    first.before(list);
    tabLists.push(list);
  });
  function selectTab(key, focus = false) {
    cabin.dataset.tab = key;
    for (const list of tabLists) {
      for (const tab of list.children) {
        const on = tab.dataset.tab === key;
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
        if (on && focus && list.contains(document.activeElement) === false && tab.offsetParent) tab.focus({ preventScroll: true });
      }
    }
    if (scrollBox) scrollBox.scrollTop = 0;
  }
  for (const list of tabLists) {
    list.addEventListener('click', event => {
      const tab = event.target.closest?.('.jr-tab');
      if (tab) selectTab(tab.dataset.tab);
    });
    list.addEventListener('keydown', event => {
      const keys = TABS.map(item => item[0]);
      const at = keys.indexOf(cabin.dataset.tab);
      const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: keys.length - 1 }[event.key];
      if (to === undefined) return;
      event.preventDefault();
      const key = keys[(to + keys.length) % keys.length];
      selectTab(key);
      $(`.jr-tab[data-tab=${key}]`, list)?.focus({ preventScroll: true });
    });
  }
  selectTab('look');

  // demo chat: on the side and sheet layouts a situation is a conversation (your situation, ONMATE's first answer); the quick replies add the next answer to the thread
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const sayText = part => [...($('h3', part)?.childNodes ?? [])].filter(node => node.nodeType === 3).map(node => node.textContent).join('').trim();
  for (const list of tabLists) {
    const art = list.closest('article');
    $('.jr-look', art)?.classList.add('is-said');
    $('.jr-tab[data-tab=look]', list)?.classList.add('is-used');
    list.addEventListener('click', event => {
      const tab = event.target.closest?.('.jr-tab');
      if (!tab || isPhone() || tab.classList.contains('is-used')) return;
      const part = $(`.jr-${tab.dataset.tab}`, art);
      if (!part) return;
      const parts = tab.dataset.tab === 'qa' ? [part, $('.jr-also', art)] : [part];
      const n = (Number(art.dataset.n) || 10) + 4;
      art.dataset.n = String(n);
      const say = document.createElement('p');
      say.className = 'jr-say';
      say.textContent = sayText(part) || tab.textContent;
      say.style.order = String(n);
      const typing = document.createElement('p');
      typing.className = 'jr-typing';
      typing.setAttribute('aria-hidden', 'true');
      typing.innerHTML = '<i></i><i></i><i></i>';
      typing.style.order = String(n + 1);
      parts.forEach((item, k) => { if (item) item.style.order = String(n + 1 + k); });
      part.before(say, typing);
      tab.classList.add('is-used');
      if (!$('.jr-tab:not(.is-used)', list)) list.classList.add('is-done');
      say.scrollIntoView({ block: 'start', behavior: reduced.matches ? 'auto' : 'smooth' });
      setTimeout(() => { typing.remove(); parts.forEach(item => item?.classList.add('is-said')); }, reduced.matches ? 0 : 800);
    });
  }

  // phone <-> other layouts (rotation, resizing): the same markup serves both, the map button follows (on a phone it lists the situations)
  function phoneMarkup(on) {
    if (mapButton) {
      mapButton.hidden = !on && cabin.classList.contains('is-flat'); // on a phone the button lists the situations, which works without 3D too
      if (on) {
        mapButton.innerHTML = `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="9.5" ry="3.6" transform="rotate(-14 12 12)"/></svg><span>Chọn khác</span>`;
        mapButton.setAttribute('aria-pressed', 'false');
      } else {
        mapButton.innerHTML = mapMarkup;
        mapButton.setAttribute('aria-pressed', String(mapOn));
      }
    }
  }
  const mapMarkup = mapButton?.innerHTML ?? '';
  phoneMarkup(isPhone());

  // the window can change layout (rotating a phone, resizing a desktop window): the same markup serves all three, so only the state around it is reset
  let layoutNow = layoutName();
  function syncLayout() {
    const name = layoutName();
    if (name === layoutNow) return;
    const was = layoutNow;
    layoutNow = name;
    cabin.dataset.layout = name;
    lay = null;
    geo.box = null;
    kxMemo = 0;
    moonsFor = -1;
    sheetFor = '';
    if (name === 'phone') {
      foldPref = false;
      if (mapOn) setMap(false, { fly: false });
      quitList();
      snap = 'peek';
      phoneMarkup(true);
      setPanel('open');
      setSnap('peek', { fly: false });
    } else if (was === 'phone') {
      quitList();
      cabin.classList.remove('is-drag');
      cabin.style.removeProperty('--jr-sh');
      cabin.style.removeProperty('--jr-drag');
      phoneMarkup(false);
      bar.setAttribute('aria-expanded', String(panel === 'open'));
      renderBar();
      syncFree();
    }
  }

  // phones: the sheet can be pulled up to nearly the whole window (the body then rests behind it) and put back
  sizeButton?.addEventListener('click', () => {
    const full = cabin.dataset.size !== 'full';
    cabin.dataset.size = full ? 'full' : '';
    sizeButton.setAttribute('aria-pressed', String(full));
    sizeButton.setAttribute('aria-label', full ? 'Thu nhỏ bảng' : 'Mở rộng bảng');
    lay = null;
    geo.box = null;
    syncFree();
    reframe();
  });

  // the body (or the map) is centred in the part of the window the panel leaves free: when the panel folds or unrolls, glide to the new centre
  function reframe(ms = DUR.reframe) {
    if (!scene || mode !== 'stage' || panel === 'away') return;
    if (mapOn) flyMap(false, 0.3); else flyTo(false, ms);
  }

  // the ship has arrived: unroll the panel, hand focus to the heading if the viewer asked for this situation
  function arrive() {
    if (panel === 'away') setPanel(foldPref ? 'folded' : 'open');
    if (pendingFocus && panel === 'open' && !scenic) info[cur].h2?.focus({ preventScroll: true });
    pendingFocus = false;
    if (!isIntro()) say(`Tình huống ${cur + 1} trên ${info.length}: ${info[cur].goal}`);
  }

  /* ---------- map view ---------- */
  function setMap(on, { fly = true } = {}) {
    if (on === mapOn || (on && isPhone())) return; // a phone has no map: the button lists the situations
    mapOn = on;
    cabin.classList.toggle('is-map', on);
    mapButton?.setAttribute('aria-pressed', String(on));
    lockOn = false;
    cabin.classList.remove('is-lock');
    if (!isIntro()) setPanel(on ? 'folded' : foldPref ? 'folded' : 'open');
    if (scene && mode === 'stage') {
      scene.setOrbits(on);
      scene.setRoute(on);
      if (fly) { if (on) flyMap(); else flyTo(true); }
      placeShip();
      syncCruise();
    }
    if (!isIntro()) say(on ? 'Đã mở bản đồ. Bấm vào số của một tình huống để xem.' : 'Đã đóng bản đồ.');
  }

  mapButton?.addEventListener('click', () => {
    if (isPhone()) { if (!isIntro()) toBoarding(); return; } // c2: on a phone the deck button flies back to the Earth
    // while boarding the map is already behind the list: the button rolls the panel up so the whole map can be seen
    if (isIntro()) bar.click();
    else setMap(!mapOn);
  });

  /* ---------- ngắm cảnh: hide the text and just look at the space and the ship ---------- */
  function setScenic(on) {
    if (on === scenic) return;
    scenic = on;
    cabin.classList.toggle('is-scenic', on);
    scenicButton?.setAttribute('aria-pressed', String(on));
    consoleBox.inert = on;
    syncFree();
    if (scene && mode === 'stage') {
      lastKey = '';
      if (mapOn) flyMap(); else flyTo(true, DUR.reframe);
      placeShip();
    }
    say(on ? 'Đã bật chế độ ngắm cảnh: chữ được ẩn đi. Bấm Esc hoặc bấm lại nút Ngắm cảnh để quay về nội dung.' : 'Đã thoát chế độ ngắm cảnh.');
  }
  scenicButton?.addEventListener('click', () => setScenic(!scenic));
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (listOn) {
      setList(false);
      mapButton?.focus({ preventScroll: true });
    } else if (scenic) {
      setScenic(false);
      scenicButton?.focus({ preventScroll: true });
    } else if (mapOn && !isIntro()) {
      setMap(false);
      mapButton?.focus({ preventScroll: true });
    }
  });

  /* ---------- choosing a situation ---------- */
  function go(index, options = {}) {
    const next = clamp(Math.round(index), 0, last);
    if (isIntro()) foldPref = false; // the first pick always unrolls the answer, even if the list had been rolled up to look at the map
    cabin.dataset.state = 'fly'; // the boarding list gives way to the situation
    applyScenery();
    if (mapOn) setMap(false, { fly: false });
    cur = next;
    render();
    pendingFocus = Boolean(options.heading);
    const flying = Boolean(scene) && mode === 'stage' && !jump();
    const hadFocus = consoleBox.contains(document.activeElement) && !bar.contains(document.activeElement);
    setPanel(isPhone() ? 'open' : foldPref ? 'folded' : flying ? 'away' : 'open'); // a phone's sheet never rolls away: it only changes height
    if (hadFocus && panel !== 'open') bar.focus({ preventScroll: true }); // the card that had focus is gone: keep focus inside the screen
    if (!vis.cabin) scrollTo({ top: 0, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
    if (scene && mode === 'stage') flyTo('force');
    else arrive();
    history.replaceState(null, '', `#chang-${cur + 1}`);
    if (flying) say(`Đang chuyển tới tình huống ${cur + 1}: ${info[cur].goal}`);
  }

  // c2: back to the Earth and the ring (the chosen card in front)
  function toBoarding() {
    foldPref = false;
    cabin.dataset.state = 'intro';
    applyScenery();
    lockOn = false;
    cabin.classList.remove('is-lock');
    quitList();
    if (isPhone()) { snap = 'peek'; setSnap('peek', { fly: false }); }
    setPanel('open');
    if (scrollBox) scrollBox.scrollTop = 0;
    history.replaceState(null, '', location.pathname + location.search);
    ringEnter(cur, true);
    if (scene && mode === 'stage') flyHome('force', DUR.home, true);
    else if (!scene) startFlight(0);
    placeShip();
    syncCruise();
    say('Đã quay lại Trái Đất. Xoay vòng thẻ và chọn tình huống giống bạn nhất.');
  }
  menuButton?.addEventListener('click', toBoarding);

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = event.target.closest?.('[data-go]');
    if (!target || !cabin.classList.contains('is-live')) return;
    const index = Number(target.dataset.go);
    if (!Number.isInteger(index) || index < 0 || index > last) return;
    event.preventDefault();
    setHot(-1);
    if (isPhone() && target.closest('.jr-menu')) {
      if (listOn) quitList();
      if (snap === 'peek' || snap === 'full') setSnap('half', { fly: false });
    }
    go(index, { heading: Boolean(target.closest('#jr-console')) });
  });
  prevArrow?.addEventListener('click', () => go(isIntro() ? 0 : cur - 1));
  nextArrow?.addEventListener('click', () => go(isIntro() ? 0 : cur + 1));
  rail?.addEventListener('keydown', event => {
    const at = railButtons.indexOf(document.activeElement);
    if (at < 0) return;
    const to = { ArrowRight: at + 1, ArrowDown: at + 1, ArrowLeft: at - 1, ArrowUp: at - 1, Home: 0, End: last }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    railButtons[clamp(to, 0, last)].focus();
  });

  /* the list and the map point at the same situation: hover or focus one and its twin lights up (classes only, no layout reads) */
  const picks = $$('.jr-pick[data-go]', cabin);
  let hotIndex = -1;
  function setHot(index) {
    if (index === hotIndex) return;
    hotIndex = index;
    for (const item of picks) item.classList.toggle('is-hot', Number(item.dataset.go) === index);
    for (const item of pins) item.classList.toggle('is-hot', Number(item.dataset.go) === index);
  }
  const hotOf = event => {
    const item = event.target.closest?.('.jr-pick[data-go], .jr-pin[data-go]');
    return item ? Number(item.dataset.go) : -1;
  };
  cabin.addEventListener('pointerover', event => { if (event.pointerType !== 'touch') setHot(hotOf(event)); });
  cabin.addEventListener('pointerleave', () => setHot(-1));
  cabin.addEventListener('focusin', event => setHot(hotOf(event)));
  cabin.addEventListener('focusout', () => setHot(-1));

  function fromHash() {
    const match = /^#chang-(\d+)$/.exec(location.hash);
    if (!match) return false;
    const index = Number(match[1]) - 1;
    if (index < 0 || index > last) return false;
    if (isPhone() && snap === 'peek') setSnap('half', { fly: false });
    go(index, { heading: false });
    return true;
  }
  addEventListener('hashchange', fromHash);

  /* ---------- pause ---------- */
  function applyScenery() {
    if (!scene) return;
    const on = mode !== 'idle' && !userPaused && !isIntro(); // c2: the Earth screen stays clean, no rocks or meteors
    scene.setScenery({ meteors: on, rocks: on && panel === 'away' });
    syncCruise();
  }
  new MutationObserver(() => applyScenery()).observe(cabin, { attributes: true, attributeFilter: ['data-panel'] });
  function setPaused(value) {
    userPaused = value;
    cabin.classList.toggle('is-paused', value);
    motionButton?.setAttribute('aria-pressed', String(value));
    applyScenery();
  }
  motionButton?.addEventListener('click', () => { setPaused(!userPaused); say(userPaused ? 'Đã tạm dừng chuyển động.' : 'Đã bật lại chuyển động.'); });
  reduceMotion.addEventListener?.('change', () => setPaused(reduceMotion.matches));
  setPaused(userPaused);

  /* ---------- which part of the page the 3D scene should show ---------- */
  function startLoop() { if (!loop) loop = requestAnimationFrame(tick); }

  function tick(now) {
    loop = 0;
    if (!scene || mode === 'idle') return;
    loop = requestAnimationFrame(tick);
    if (document.hidden || isIntro()) return; // c2: the ring is plain DOM, the reticle and the chips belong to a situation
    if (mapOn) updatePins(now);
    else {
      updateLock(now);
      if (lockOn && !scenic) updateMoons(now);
    }
    if (panel === 'away' && now > flightEnd + 3500) arrive(); // never leave the screen rolled up if the reticle could not settle
  }

  function syncMode() {
    if (!scene || !introDone) return;
    const next = vis.cabin ? 'stage' : 'idle';
    if (next === mode) return;
    mode = next;
    placeShip();
    if (mode === 'idle') {
      scene.setActive(false);
      lockOn = false;
      cabin.classList.remove('is-lock');
      applyScenery();
      return;
    }
    scene.setActive(true);
    applyScenery();
    scene.setOrbits(mapOn);
    scene.setRoute(mapOn);
    if (mapOn) flyMap(); else flyTo(true, DUR.reframe);
    startLoop();
    if (isIntro()) syncOverlay();
  }

  // the cabin is pinned to the viewport; the footer slides over it like a curtain. Once the footer covers the whole window the 3D scene rests.
  function onScroll() {
    const visible = !footer || footer.getBoundingClientRect().top > 24;
    if (visible === vis.cabin) return;
    vis.cabin = visible;
    cabin.classList.toggle('is-covered', !visible);
    syncMode();
  }
  addEventListener('scroll', onScroll, { passive: true });

  let resizeTimer = 0;
  addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    syncLayout();
    geo.box = null;
    lay = null;
    kxMemo = 0;
    resizeTimer = setTimeout(() => {
      geo.box = null;
      lay = null;
      kxMemo = 0;
      onScroll();
      syncSheet();
      syncFree();
      syncOverlay();
      if (!scene || mode === 'idle') return;
      lastKey = '';
      if (mapOn) flyMap(true); else flyTo('instant');
      placeShip(true);
    }, 140);
  });

  /* ---------- 3D scene ---------- */
  const webglAvailable = () => typeof WebGLRenderingContext === 'function'; // the real check is creating the renderer (load3d catches a failure): a probe context would be a second, wasted GPU context

  // no 3D (no WebGL, an error, or data saver): the screen stays, a picture of the planet replaces the window
  function flatten() {
    cabin.classList.remove('is-loading', 'is-3d', 'is-map');
    cabin.classList.add('is-flat');
    if (mapButton) mapButton.hidden = !isPhone();
    if (pinsBox) pinsBox.hidden = true;
    mapOn = false;
    scene = null;
    mode = 'idle';
  }

  function failed(reason) {
    console.warn('3D scene unavailable:', reason);
    flatten();
    $('#solar-explorer')?.remove();
    document.body.classList.remove('solar-integrated');
    say('Không tải được cảnh 3D trên thiết bị này. Nội dung các tình huống vẫn dùng bình thường.');
  }

  function ready() {
    scene = window.powSpace;
    info.forEach(item => { if (!scene.positionOf?.(item.body)) item.body = 'earth'; }); // the moon is optional in the scene: the Earth stands in for it
    const shell = $('#solar-explorer');
    canvas = $('canvas', shell);
    if (canvas) resizeWatch?.observe(canvas);
    kxMemo = 0;
    shell?.setAttribute('aria-hidden', 'true');
    shell?.removeAttribute('aria-label');
    cabin.classList.remove('is-loading');
    cabin.classList.add('is-3d');
    if (mapButton) mapButton.hidden = false;
    if (pinsBox) pinsBox.hidden = false;
    scene.setActive(true);
    scene.setOrbits(mapOn);
    scene.setRoute(mapOn);
    scene.setSpot(null);
    scene.setScenery({ meteors: false, rocks: false });
    // c2: start on the Earth, framed to fit the ring (a deep link starts on the situation's own planet: syncMode flies there)
    lastFree = focusBox();
    if (isIntro()) { syncOverlay(); scene.focus('earth', { ...earthOptions(), instant: true }); }
    else { const s = info[cur]; scene.focus(s.body, { ...stageOptions(s, stageView(s.body, lastFree)), instant: true }); }
    placeShip(true);
    setTimeout(() => {
      introDone = true;
      mode = 'idle';
      onScroll();
      syncMode();
    }, jump() ? 0 : 250);
  }

  async function load3d() {
    if (!webglAvailable()) { failed('WebGL is not available'); return; }
    cabin.classList.add('is-loading');
    addEventListener('powspace:ready', ready, { once: true });
    try {
      const { createSolarExplorer } = await import('/ve-pow/demo-chat/solar-chat.js?v=mvgn1mr3');
      await createSolarExplorer(paused, { meteors: { count: 3, first: 0.7, gap: [2.2, 3.2] }, fx: { rocks: 45 }, ship: true, real: true, lite: true, craft: false, prewarm: true, pixelRatio: 1.5 });
    } catch (error) {
      removeEventListener('powspace:ready', ready);
      failed(error);
    }
  }

  /* ---------- c2: boarding = the Earth with a ring of ten cards turning around it ---------- */
  // Desktop ("ring"): the cards sit on a flat ellipse around the Earth; the one in front is big, flat and readable, its neighbours are smaller, the far ones are only a number and a label.
  // Phones and tablets ("rail"): the same cards in a horizontal swipe-snap row under the Earth, a thin tilted orbit with ten dots shows which one is current.
  // Turning the ring never moves the camera: the Earth stays where it is. Picking a card (the button on the front one) flies to that situation's planet; "Chọn tình huống khác" flies back.
  const c2 = $('#c2');
  const c2Head = $('.c2-head', c2);
  const c2Foot = $('.c2-foot', c2);
  const c2Sky = $('#c2-sky');
  const c2Stage = $('#c2-stage');
  const c2Cards = $('#c2-cards');
  const c2Dots = $('#c2-dotsorbit');
  const c2Prev = $('#c2-prev');
  const c2Next = $('#c2-next');
  const c2Nums = $('#c2-nums');
  const c2Hint = $('#c2-hint');
  const c2Earth = $('.c2-earth', c2);
  const N = info.length;
  const TAU = Math.PI * 2;
  const PIVOT = 40; // px from a card's top to the point of the card that sits on the orbit (the middle of its first row)
  const LIMB = 1; // the Earth's visible edge / the radius the camera is asked for (perspective makes the limb a little larger)
  // looking down on Earth from above: the asteroid belt (always in the scene) then falls above the top edge of the screen
  const EARTH_PITCH = 1.3;
  const ANG = [0, 50, 86, 118, 148, 180].map(deg => (deg * Math.PI) / 180); // where the card d places away sits on the ring: the front card's neighbours are spread wider so the big front card never covers them
  const angOf = d => { const k = Math.min(5, Math.abs(d)); const i = Math.min(4, Math.floor(k)); return Math.sign(d) * (ANG[i] + (ANG[i + 1] - ANG[i]) * (k - i)); };
  const idx = n => ((Math.round(n) % N) + N) % N;
  const wrapD = d => ((((d + N / 2) % N) + N) % N) - N / 2; // signed distance on the ring, in cards: -5 .. 5

  const cardEls = info.map((s, i) => {
    const el = document.createElement('div');
    el.className = 'c2-card';
    el.dataset.i = String(i);
    el.dataset.accent = s.accent;
    el.dataset.st = 'far';
    el.innerHTML = '<div class="c2-top"><span class="jr-orb c2-orb" aria-hidden="true"></span><span class="c2-meta"><b class="c2-no"><span class="c2-w">Tình huống </span><span class="c2-n"></span><span class="c2-of"></span></b><em class="c2-tag"></em></span></div><p class="c2-text"></p><button type="button" class="c2-go">Đúng là tôi <span aria-hidden="true">→</span></button>';
    $('.c2-orb', el).style.setProperty('--tex', `url(${texture(s.body)})`);
    $('.c2-n', el).textContent = pad2(i + 1);
    $('.c2-of', el).textContent = ` / ${N}`;
    $('.c2-tag', el).textContent = s.tag;
    $('.c2-text', el).textContent = s.goal;
    $('.c2-go', el).setAttribute('aria-label', `Đúng là tôi: tình huống ${i + 1}, ${s.tag}`);
    c2Cards.append(el);
    return el;
  });
  const numEls = info.map((s, i) => {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.i = String(i);
    button.textContent = String(i + 1);
    button.setAttribute('aria-label', `Tình huống ${i + 1}: ${s.tag}`);
    li.append(button);
    c2Nums.append(li);
    return button;
  });
  const dotEls = info.map(() => { const dot = document.createElement('i'); c2Dots.append(dot); return dot; });
  c2Earth?.style.setProperty('--tex', `url(${texture('earth')})`);

  let ringPos = 0; // which card is in front, in cards (fractional while it turns)
  let ringTo = 0;
  let ringRaf = 0;
  let ringLast = 0;
  let ringGeo = null;
  let ringDrag = null;
  let ringDragEnd = 0;
  let ringTouched = false; // the viewer has turned the ring: no more hint, no wiggle
  let ringShown = -1;
  let ringKindNow = '';
  let leaveTimer = 0;
  let sayTimer = 0;
  let wiggleTimer = 0;
  const ringKind = () => (isSide() && innerHeight >= 560 ? 'ring' : 'rail');

  // geometry: where the Earth is, how big, and the ellipse the cards sit on (all in viewport px: the cabin is pinned to the viewport)
  function ringMeasure() {
    const vw = innerWidth;
    const vh = innerHeight;
    const kind = ringKind();
    if (kind !== ringKindNow) {
      ringKindNow = kind;
      c2.dataset.mode = kind;
      cardEls.forEach(el => { el.__st = ''; el.style.cssText = ''; el.dataset.st = kind === 'rail' ? 'front' : 'far'; });
    }
    c2.dataset.land = kind === 'rail' && vw > vh * 1.1 ? '1' : '';
    if (kind === 'ring') {
      const W = Math.round(clamp(vw * 0.28, 320, 420));
      c2.style.setProperty('--c2-w', `${W}px`);
      const saved = cardEls.map(el => el.dataset.st);
      cardEls.forEach(el => { el.dataset.st = 'front'; });
      const Hf = Math.max(...cardEls.map(el => el.offsetHeight)); // the tallest front card: the Earth is sized once for all of them
      cardEls.forEach((el, k) => { el.dataset.st = saved[k]; });
      const head = c2Head.getBoundingClientRect();
      const foot = c2Foot.getBoundingClientRect();
      const top = head.bottom + 8;
      const bottom = foot.top - 10;
      const farHalf = 0.58 * W / 2;
      const rx = (vw / 2 - 16 - farHalf) / Math.sin(ANG[2]); // the cards two places away end 16px from the edge
      let R = clamp((bottom - top - Hf) / 1.5, 76, 210);
      R = Math.max(76, Math.min(R, Math.sin(ANG[1]) * rx - 0.375 * W - 14)); // the neighbours (3/4 size) must clear the Earth
      const cy = top + R + Math.max(0, (bottom - top - (1.5 * R + Hf)) / 2);
      ringGeo = { kind, cx: vw / 2, cy, R, rx, ry: 0.5 * R + PIVOT, W, Hf, tilt: 0 };
      c2.style.setProperty('--c2-hf', `${Hf}px`);
    } else {
      const sky = c2Sky.getBoundingClientRect();
      const R = Math.max(34, Math.min(sky.width / 1.9, sky.height / 1.9) * 0.78);
      ringGeo = { kind, cx: sky.left + sky.width / 2, cy: sky.top + sky.height / 2, R, rx: R * 1.42, ry: R * 0.34, W: 0, Hf: 0, tilt: -14 };
    }
    const g = ringGeo;
    for (const [name, value] of [['cx', g.cx], ['cy', g.cy], ['r', g.R], ['rx', g.rx], ['ry', g.ry]]) c2.style.setProperty(`--c2-${name}`, `${value.toFixed(1)}px`);
    c2.style.setProperty('--c2-tilt', `${g.tilt}deg`);
    if (kind === 'rail') placeDots();
    if (c2Hint && !ringTouched) c2Hint.textContent = kind === 'rail' ? 'Vuốt ngang để xem tình huống khác' : 'Kéo hoặc bấm ‹ › để xem tình huống khác';
    return g;
  }

  // phones: ten dots on the thin tilted orbit, the one of the current card lit; a dot behind the Earth is hidden
  function placeDots() {
    const g = ringGeo;
    const tilt = (g.tilt * Math.PI) / 180;
    dotEls.forEach((dot, k) => {
      const a = (k / N) * TAU + Math.PI / 2;
      const ux = Math.cos(a) * g.rx;
      const uy = Math.sin(a) * g.ry;
      const x = ux * Math.cos(tilt) - uy * Math.sin(tilt);
      const y = ux * Math.sin(tilt) + uy * Math.cos(tilt);
      dot.style.setProperty('--x', `${(g.cx + x).toFixed(1)}px`);
      dot.style.setProperty('--y', `${(g.cy + y).toFixed(1)}px`);
      dot.classList.toggle('is-hid', uy < 0 && Math.hypot(x, y) < g.R + 5);
    });
  }

  function ringPlace() {
    const g = ringGeo;
    if (!g || g.kind !== 'ring') return;
    cardEls.forEach((el, i) => {
      const d = wrapD(i - ringPos);
      const ad = Math.abs(d);
      const a = angOf(d);
      const sx = Math.sin(a);
      const cz = Math.cos(a);
      const s = ad <= 1 ? 1 - 0.25 * ad : Math.max(0.58, 0.75 - 0.17 * (ad - 1));
      const x = g.cx + g.rx * sx;
      const y = g.cy + g.ry * cz;
      const rot = -16 * sx * cz; // follows the orbit a little: at most ~8 degrees, so the text is never distorted
      const state = ad < 0.5 ? 'front' : ad < 1.5 ? 'near' : 'far';
      if (el.__st !== state) { el.__st = state; el.dataset.st = state; }
      const side = sx > 0.05 ? 'r' : sx < -0.05 ? 'l' : ''; // far cards keep their label on the outer end, where the nearer cards do not cover it
      if (el.__sd !== side) { el.__sd = side; el.dataset.side = side; }
      el.style.transform = `translate(${(x - g.W / 2).toFixed(1)}px,${(y - PIVOT).toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${s.toFixed(3)})`;
      el.style.zIndex = String(Math.round(50 + 40 * cz));
      el.style.opacity = (ad <= 1 ? 1 - 0.15 * ad : Math.max(0.4, 0.85 - 0.22 * (ad - 1))).toFixed(2);
      el.style.setProperty('--s', s.toFixed(3));
      if (cz < 0 && ad > 1.5) {
        // behind the Earth: the part of the card the planet would cover is cut away (the card is drawn over the 3D scene, so the planet has to be "cut out")
        const vx = g.cx - x;
        const vy = g.cy - y;
        const c = Math.cos((rot * Math.PI) / 180);
        const sn = Math.sin((rot * Math.PI) / 180);
        el.style.setProperty('--mx', `${((vx * c + vy * sn) / s + g.W / 2).toFixed(1)}px`);
        el.style.setProperty('--my', `${((-vx * sn + vy * c) / s + PIVOT).toFixed(1)}px`);
        el.style.setProperty('--mr', `${((g.R * LIMB) / s).toFixed(1)}px`);
        el.dataset.behind = '1';
      } else if (el.dataset.behind) delete el.dataset.behind;
    });
    showFront(idx(ringPos));
  }

  // the card in front changed: numbers, dots and the announcement follow
  function showFront(i) {
    if (i === ringShown) return;
    ringShown = i;
    numEls.forEach((button, k) => { if (k === i) button.setAttribute('aria-current', 'true'); else button.removeAttribute('aria-current'); });
    dotEls.forEach((dot, k) => dot.classList.toggle('is-lit', k === i));
    cardEls.forEach((el, k) => el.classList.toggle('is-cur', k === i));
    const b = numEls[i];
    if (c2Nums.scrollWidth > c2Nums.clientWidth + 2) c2Nums.scrollTo({ left: b.offsetLeft - (c2Nums.clientWidth - b.offsetWidth) / 2, behavior: userPaused ? 'instant' : 'smooth' });
    clearTimeout(sayTimer);
    sayTimer = setTimeout(() => { if (isIntro()) say(`Tình huống ${i + 1} trên ${N}: ${info[i].goal}`); }, 500);
  }

  function ringStep(now) {
    ringRaf = 0;
    const dt = Math.min(64, now - (ringLast || now));
    ringLast = now;
    const diff = ringTo - ringPos;
    if (Math.abs(diff) < 0.002) { ringPos = ringTo; ringPlace(); return; }
    ringPos += diff * (1 - Math.exp(-dt / 130));
    ringPlace();
    ringRaf = requestAnimationFrame(ringStep);
  }

  function touched() {
    if (ringTouched) return;
    ringTouched = true;
    c2Hint?.classList.add('is-gone');
    clearTimeout(wiggleTimer);
  }

  // turn the ring so that card `to` (an unbounded index: the ring has no end) is in front
  function ringTurn(to) {
    touched();
    if (c2Kind() === 'rail') { railTo(idx(to)); return; }
    ringTo = to;
    if (userPaused) { cancelAnimationFrame(ringRaf); ringRaf = 0; ringPos = to; ringPlace(); return; }
    if (!ringRaf) { ringLast = 0; ringRaf = requestAnimationFrame(ringStep); }
  }
  const c2Kind = () => ringKindNow || ringKind();
  const turnBy = delta => (c2Kind() === 'rail' ? ringTurn(clamp(ringShown + delta, 0, last)) : ringTurn(Math.round(ringTo) + delta));
  const turnTo = i => (c2Kind() === 'rail' ? ringTurn(i) : ringTurn(Math.round(ringTo) + wrapD(i - Math.round(ringTo))));

  // one gentle wiggle when the ring appears: a hint that it turns
  function wiggle() {
    if (userPaused || ringTouched || !isIntro() || c2Kind() !== 'ring') return;
    const base = ringTo;
    const t0 = performance.now();
    const step = now => {
      if (ringTouched || ringTo !== base || !isIntro() || ringDrag) return;
      const t = (now - t0) / 1500;
      ringPos = t >= 1 ? base : base + 0.15 * Math.sin(t * TAU) * (1 - t);
      ringPlace();
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* rail: a horizontal swipe-snap row */
  function railTo(i, smooth = true) {
    const el = cardEls[clamp(i, 0, last)];
    if (!el || !el.offsetWidth) return;
    ringTo = ringPos = clamp(i, 0, last);
    showFront(clamp(i, 0, last));
    c2Cards.scrollTo({ left: Math.round(el.offsetLeft - (c2Cards.clientWidth - el.offsetWidth) / 2), behavior: smooth && !userPaused ? 'smooth' : 'instant' });
  }
  c2Cards.addEventListener('scroll', () => {
    if (c2Kind() !== 'rail' || !c2Cards.clientWidth) return;
    const mid = c2Cards.scrollLeft + c2Cards.clientWidth / 2;
    let best = 0;
    let gap = Infinity;
    cardEls.forEach((el, i) => {
      const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid);
      if (d < gap) { gap = d; best = i; }
    });
    ringPos = ringTo = best;
    showFront(best);
    touched();
  }, { passive: true });

  /* mouse and finger: drag the ring (inertia, then it snaps to the nearest card) */
  c2Stage.addEventListener('pointerdown', event => {
    if (c2Kind() !== 'ring' || (event.pointerType === 'mouse' && event.button !== 0) || event.target.closest('.c2-arrow, .c2-go')) return;
    ringDrag = { id: event.pointerId, x: event.clientX, pos: ringPos, moved: false, lastX: event.clientX, lastT: performance.now(), v: 0 };
  });
  c2Stage.addEventListener('pointermove', event => {
    if (!ringDrag || event.pointerId !== ringDrag.id) return;
    const dx = event.clientX - ringDrag.x;
    if (!ringDrag.moved) {
      if (Math.abs(dx) < 6) return;
      ringDrag.moved = true;
      touched();
      c2Stage.setPointerCapture?.(event.pointerId); // only now: capturing at once would redirect the click on a card
      c2.classList.add('is-drag');
      cancelAnimationFrame(ringRaf);
      ringRaf = 0;
    }
    const per = ringGeo.rx * 0.6; // px of finger travel per card
    const now = performance.now();
    ringDrag.v = ringDrag.v * 0.6 + ((ringDrag.lastX - event.clientX) / per / Math.max(1, now - ringDrag.lastT)) * 0.4; // cards per ms
    ringDrag.lastX = event.clientX;
    ringDrag.lastT = now;
    ringPos = ringDrag.pos - dx / per;
    ringTo = ringPos;
    ringPlace();
  });
  const endRingDrag = event => {
    if (!ringDrag || event.pointerId !== ringDrag.id) return;
    const state = ringDrag;
    ringDrag = null;
    if (!state.moved) return;
    ringDragEnd = performance.now();
    c2.classList.remove('is-drag');
    ringTurn(Math.round(ringPos + (userPaused ? 0 : clamp(state.v * 260, -3, 3))));
  };
  c2Stage.addEventListener('pointerup', endRingDrag);
  c2Stage.addEventListener('pointercancel', endRingDrag);

  c2Prev.addEventListener('click', () => turnBy(-1));
  c2Next.addEventListener('click', () => turnBy(1));
  c2Nums.addEventListener('click', event => {
    const button = event.target.closest('button[data-i]');
    if (button) turnTo(Number(button.dataset.i));
  });
  document.addEventListener('keydown', event => {
    if (!isIntro() || event.altKey || event.ctrlKey || event.metaKey) return;
    const arrow = event.key === 'ArrowLeft' || event.key === 'ArrowRight';
    // Enter with nothing focused picks the card in front (a focused button keeps its own Enter)
    const enter = (event.key === 'Enter' || event.key === ' ') && event.target === document.body;
    if (!arrow && !enter) return;
    if (event.target !== document.body && !c2.contains(event.target)) return; // the site menu and the forms keep their arrow keys
    event.preventDefault();
    if (enter) { if (ringShown >= 0 && !c2.classList.contains('is-leaving')) pick(ringShown); return; }
    turnBy(event.key === 'ArrowRight' ? 1 : -1);
  });

  // a click: a side card only turns to the front; the button on the front card picks
  c2Cards.addEventListener('click', event => {
    const el = event.target.closest('.c2-card');
    if (!el || performance.now() - ringDragEnd < 150) return;
    const i = Number(el.dataset.i);
    if (event.target.closest('.c2-go') && el.dataset.st === 'front' && i === ringShown) { pick(i); return; }
    if (i !== ringShown) turnTo(i);
  });

  // pick: the cards fade away, the camera flies to the situation's planet, the three-step panel opens
  function pick(i) {
    if (c2.classList.contains('is-leaving')) return;
    touched();
    c2.classList.add('is-leaving');
    c2.inert = true;
    clearTimeout(leaveTimer);
    leaveTimer = setTimeout(() => { c2.classList.remove('is-leaving'); }, 420);
    if (isPhone()) setSnap('half', { fly: false });
    go(i, { heading: true });
  }

  // show the ring (first load, and coming back from a situation: the chosen card in front, fading in once the camera is nearly home)
  function ringEnter(index, back = false) {
    clearTimeout(leaveTimer);
    c2.classList.remove('is-leaving', 'is-entering');
    c2.inert = false;
    cancelAnimationFrame(ringRaf);
    ringRaf = 0;
    ringPos = ringTo = index;
    ringShown = -1;
    ringKindNow = '';
    ringMeasure();
    if (ringGeo.kind === 'ring') ringPlace(); else railTo(index, false);
    c2.style.setProperty('--c2-wait', back && !userPaused ? '1.2s' : '0.15s');
    cardEls.forEach((el, k) => el.style.setProperty('--c2-d', `${(Math.abs(wrapD(k - index)) * 0.07).toFixed(2)}s`));
    void c2.offsetWidth;
    c2.classList.add('is-entering');
    if (back) {
      requestAnimationFrame(() => (c2.querySelector('.c2-card[data-st=front] .c2-go') ?? numEls[index])?.focus({ preventScroll: true }));
    }
    if (!ringTouched) { clearTimeout(wiggleTimer); wiggleTimer = setTimeout(wiggle, back ? 2300 : 1600); }
  }

  // the Earth: centred in the free sky, as big as the ring allows
  function earthOptions() {
    const g = ringGeo ?? ringMeasure();
    const kx = canvasScale();
    const fit = Math.max(1, 0.85 / (innerWidth / innerHeight));
    const have = innerHeight / 2 / (3.4 * HALF_FOV * fit);
    // solar.js moves the look-at point along the world Y axis; seen from above (pitch) only cos(pitch) of that shows as a vertical shift on screen
    // and sin(pitch) of it moves the camera nearer to / further from the Earth: solve for the shift that lands the Earth on the wanted spot, then rescale the zoom
    const down = clamp((g.cy - innerHeight / 2) / innerHeight, -0.45, 0.22);
    const cos = Math.cos(EARTH_PITCH), sin = Math.sin(EARTH_PITCH);
    const y = down / (cos - 2 * down * HALF_FOV * sin);
    const stretch = 1 + 2 * y * HALF_FOV * sin;
    return { x: (g.cx / kx - innerWidth / 2) / innerWidth, y, zoom: clamp(have / (g.R / LIMB), 0.25, 4) / stretch, pin: true, yaw: undefined, lit: 0.55, pitch: EARTH_PITCH };
  }

  function flyHome(force = false, ms, launch = ms === undefined) {
    if (!scene || mode !== 'stage' || !isIntro()) return;
    const g = ringMeasure();
    const key = `home|${[g.cx, g.cy, g.R].map(Math.round).join('|')}`;
    if (!force && key === lastKey) return;
    lastKey = key;
    const duration = ms ?? DUR.reframe;
    scene.focus('earth', { ...earthOptions(), instant: force === 'instant' || (force && jump() && ms === DUR.home), duration, launch });
    startFlight(duration, launch ? 500 : 0);
    placeShip();
  }

  // the window changed size or the layout changed: measure again, put the cards back
  function syncOverlay() {
    if (!isIntro() && !c2.classList.contains('is-leaving')) return;
    ringMeasure();
    if (ringGeo.kind === 'ring') ringPlace(); else railTo(ringShown < 0 ? cur : ringShown, false);
  }

  /* ---------- start ---------- */
  ringEnter(0);
  setPanel('open'); // the panel is there from the first frame, over a still of the scene (see journey.css): nothing waits for the 3D files
  if (isPhone()) setSnap('peek', { fly: false });
  render();
  const fromLink = fromHash();
  if (!fromLink) {
    const id = location.hash.slice(1);
    const target = id && id !== 'buong-lai' ? document.getElementById(id) : null;
    if (target) requestAnimationFrame(() => target.scrollIntoView({ block: 'start', behavior: 'instant' }));
  }
  onScroll();

  if (navigator.connection?.saveData) {
    flatten();
    if (hint) {
      hint.textContent = 'Chế độ tiết kiệm dữ liệu đang bật nên cảnh 3D chưa được tải. Nội dung mười tình huống vẫn đọc được bình thường. ';
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn btn-ghost';
      button.textContent = 'Bật cảnh 3D';
      button.addEventListener('click', () => {
        button.remove();
        cabin.classList.remove('is-flat');
        mapOn = false;
        cabin.classList.toggle('is-map', mapOn);
        load3d();
      });
      hint.append(document.createElement('br'), button);
    }
  } else {
    // the still of the scene and the panel are already in the first frame; the scene is built right after that frame is on screen, so its heavy work cannot delay it
    requestAnimationFrame(() => requestAnimationFrame(() => {
      PICTURES.forEach(href => document.head.append(Object.assign(document.createElement('link'), { rel: 'preload', as: 'image', href, fetchPriority: 'low' })));
    }));
    afterFirstPaint(load3d);
  }
}

function afterFirstPaint(run) {
  let done = false;
  const go = () => {
    if (done) return;
    done = true;
    setTimeout(run, 0);
  };
  try {
    new PerformanceObserver((list, observer) => {
      if (list.getEntriesByName('first-contentful-paint').length) { observer.disconnect(); go(); }
    }).observe({ type: 'paint', buffered: true });
  } catch { /* no paint timing: the timer below starts the scene */ }
  setTimeout(go, 1500); // a hidden tab reports no paint
}
