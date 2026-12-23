use super::*;

const WEB: Text = "Giá chưa gồm tên miền và hosting. Bạn có thể dùng hạ tầng sẵn có hoặc chọn thêm tên miền .com và hosting 6 GB cho năm đầu.";
const LANDING: Text =
    "Dùng tên miền và hosting hiện có. Phí nền tảng trả theo kỳ và ngân sách quảng cáo tính riêng.";
const HOSTING: Text = "Đã gồm 12 tháng hosting và công cài đặt. Phí đăng ký tên miền tính riêng. Từ năm sau chỉ gia hạn hạ tầng theo giá nhà cung cấp.";
const VPS: Text = "Đây là công cài đặt trên VPS của bạn. Phí thuê máy chủ, lưu trữ ngoài và bản quyền hệ điều hành tính riêng.";
const ADS: Text = "Phí thiết lập tính một lần. Các kỳ sau chỉ tính phí quản lý nếu giữ cùng phạm vi. Bạn trả ngân sách quảng cáo trực tiếp cho Google hoặc Meta.";
const CONTENT: Text =
    "Bạn nhận bản thảo để tự đăng. Thiết kế ảnh, quay dựng video và đăng bài có thể chọn thêm.";
const SOCIAL: Text = "Dùng bài và hình bạn đã duyệt. Viết mới, quay dựng và quảng cáo tính riêng.";
const STRATEGY: Text = "Bạn nhận kế hoạch để đội mình thực hiện. Chi phí sản xuất nội dung và chạy chiến dịch tính riêng.";
const SOFTWARE: Text =
    "Phí phát triển ứng dụng web. Máy chủ, bản quyền bên thứ ba và chuyển dữ liệu cũ tính riêng.";
const AUTOMATION: Text = "Phí thiết lập trên các công cụ bạn đang dùng. Phí thuê nền tảng, API và lượt dùng AI tính riêng.";
const CRM: Text = "Phí cấu hình và hướng dẫn trên hệ thống có sẵn. Bản quyền người dùng và tích hợp bên ngoài tính riêng.";
const DATA: Text = "Bạn cấp quyền đọc và dữ liệu mẫu. Phí phần mềm báo cáo, lưu trữ và kết nối trả phí tính riêng.";

fn single(period: Text, lines: Vec<Line>, note: Text) -> Estimate {
    estimate(period, vec![part("", lines)], note, 0)
}

pub(in crate::packages) fn tiers(id: &str) -> anyhow::Result<[Estimate; 3]> {
    let offers = match id {
        "website" => [
            single("", vec![
                item("Công thiết kế và lập trình", "Tối đa 5 trang và 5 dự án. Bao gồm 1 vòng chỉnh, 2 ảnh bìa, nút gọi và Zalo.", 4_100_000),
                articles(2),
                item("Chăm sóc 14 ngày", "Kiểm tra 2 lần và cập nhật tối đa 2 lượt, mỗi lượt 1 trang.", 500_000),
            ], WEB),
            single("", vec![website_design(), articles(4), care(1)], WEB),
            single("", vec![
                item("Công thiết kế và lập trình", "Tối đa 12 trang và 30 dự án. Gồm 3 vòng chỉnh, 5 ảnh bìa và đặt lịch theo 3 khu vực.", 11_800_000),
                articles(6),
                care(2),
            ], WEB),
        ],
        "landing-page" => [
            single("", vec![
                item("Dựng trang từ nội dung có sẵn", "Tối đa 5 phần, 1 vòng chỉnh, hỗ trợ lỗi trong 7 ngày.", 2_000_000),
                item("Biểu mẫu liên hệ", "Tối đa 3 trường, 1 email nhận phiếu và kiểm tra gửi thành công.", 500_000),
            ], LANDING),
            single("", vec![
                landing_design(),
                item("Biểu mẫu đặt lịch", "Tối đa 5 trường, màn hình xác nhận, đo lượt gửi và hỗ trợ 14 ngày.", rates::APPOINTMENT_FORM),
            ], LANDING),
            single("", vec![
                item("Thiết kế theo nhóm khách", "Tối đa 10 phần, 2 nhóm khách, 2 vòng chỉnh và hỗ trợ 30 ngày.", 4_800_000),
                item("Biểu mẫu phân nhánh", "Tối đa 3 bước, 2 nhánh, 8 trường và đo lượt hoàn thành theo bước.", 1_700_000),
            ], LANDING),
        ],
        "hosting" => [
            single("cho năm đầu", vec![
                item("Hosting 3 GB", "12 tháng cho 1 website, tối đa 1 cơ sở dữ liệu.", 350_000),
                item("Cài đặt một lần", "Kết nối tên miền của bạn, cài HTTPS và thử tối đa 5 trang.", 350_000),
            ], HOSTING),
            single("cho năm đầu", vec![
                item("Hosting 6 GB", "12 tháng cho 1 website có thư viện ảnh và trang quản trị.", rates::HOSTING_6GB_YEAR),
                item("Cài đặt và tối ưu", "Dự trù dung lượng, cấu hình bộ nhớ đệm và thử đăng ảnh.", 550_000),
            ], HOSTING),
            single("cho năm đầu", vec![
                item("Hosting 10 GB", "12 tháng cho 1 website chạy chiến dịch.", 900_000),
                item("Cấu hình và thử tải", "2 lượt thử, báo cáo phản hồi và phương án tăng tài nguyên.", 1_500_000),
            ], HOSTING),
        ],
        "vps" => [
            single("mỗi lần cài", vec![
                item("Cài máy chủ", "1 hệ điều hành, môi trường chạy, tên miền và HTTPS.", 700_000),
                item("Đưa ứng dụng lên VPS", "Chạy thử 1 ứng dụng, kiểm tra và giao hướng dẫn vận hành.", 500_000),
            ], VPS),
            single("mỗi đợt", vec![
                item("Cài ứng dụng và tác vụ nền", "1 VPS, 1 cơ sở dữ liệu và tối đa 2 tác vụ nền.", 1_500_000),
                item("Theo dõi 30 ngày", "Cảnh báo 3 chỉ số, 4 lần rà soát và nhật ký vận hành.", 1_000_000),
            ], VPS),
            single("mỗi đợt", vec![
                item("Tách bản thử và bản chính", "Cấu hình riêng 2 môi trường cho 1 ứng dụng.", 2_500_000),
                item("Kiểm tra cập nhật", "1 lần thử cập nhật và quay lại bản trước, kèm quy trình.", 1_000_000),
                item("Theo dõi 30 ngày", "Giám sát CPU, RAM và ổ đĩa của bản chính.", 1_000_000),
            ], VPS),
        ],
        "quang-cao" => [
            single("cho 30 ngày đầu", vec![tracking(), campaign(1)], ADS),
            single("cho 30 ngày đầu", vec![
                item("Thiết lập đo lường một lần", "Kiểm tra 2 trang đích, gắn mã cho 6 mẫu và lập bảng đối chiếu.", 1_500_000),
                item("Quản lý quảng cáo 30 ngày", "1 kênh, tối đa 2 chiến dịch, thử 6 mẫu trong 2 đợt và báo cáo chất lượng liên hệ.", 3_000_000),
            ], ADS),
            single("cho 60 ngày đầu", vec![
                item("Thiết lập đo lường một lần", "Google Ads, Meta Pixel, tối đa 3 trang đích và đối chiếu với 1 tệp đơn.", 2_000_000),
                units("Quản lý 2 kênh", "Mỗi kỳ 30 ngày chạy Google và Facebook. Cả đợt tối đa 4 chiến dịch, 10 mẫu và 2 báo cáo.", 2, 5_000_000),
            ], ADS),
        ],
        "content-marketing" => [
            single("cho 4 tuần", vec![
                item("Lịch 4 tuần", "1 Fanpage, 4 chủ đề sản phẩm và gợi ý hình cho từng bài.", 300_000),
                fanpage_posts(12),
            ], CONTENT),
            single("cho 4 tuần", vec![
                item("Lịch bài và video", "Phân chủ đề theo câu hỏi của khách trên 2 kênh.", 400_000),
                fanpage_posts(12),
                outlines(),
            ], CONTENT),
            single("cho 4 tuần", vec![
                units("Bài SEO cho website", "Đề cương, mô tả, gợi ý liên kết và 2 lượt chỉnh mỗi bài.", 4, 250_000),
                fanpage_posts(12),
                outlines(),
                item("Kế hoạch và báo cáo", "4 chủ đề xuyên suốt, tổng hợp lượt đọc và phản hồi khi có dữ liệu.", 700_000),
            ], CONTENT),
        ],
        "social-media" => [
            single("cho 30 ngày", vec![
                item("Quản lý 1 Fanpage", "Cập nhật thông tin, xếp lịch và kiểm tra tối đa 12 bài.", 700_000),
                item("Ghi nhận câu hỏi", "4 danh sách theo tuần và 1 báo cáo cuối kỳ. Đội bạn trực tiếp trả lời.", 500_000),
            ], SOCIAL),
            single("cho 30 ngày", vec![
                item("Quản lý 1 Fanpage", "Tối đa 16 bài, 10 câu trả lời mẫu và báo cáo tuần.", 1_000_000),
                item("Trực tin nhắn", "2 ca 30 phút từ thứ Hai đến thứ Sáu, tối đa 20 hội thoại mỗi ngày trực.", 2_500_000),
            ], SOCIAL),
            single("cho 30 ngày", vec![
                item("Quản lý 2 kênh", "Tối đa 24 lượt đăng, 20 câu trả lời mẫu và báo cáo theo kênh.", 2_000_000),
                item("Trực và phân công", "3 ca 30 phút từ thứ Hai đến thứ Bảy. Tối đa 30 hội thoại mỗi ngày trực, chia 2 nhóm nhận khách.", 4_000_000),
            ], SOCIAL),
        ],
        "seo" => [
            single("mỗi lần rà soát", vec![
                item("Kiểm tra website", "Tối đa 30 đường dẫn. Xem chỉ mục, nội dung và liên kết.", 1_200_000),
                item("Báo cáo ưu tiên", "Bảng lỗi, hướng sửa và 1 buổi giải thích cho đội phụ trách.", 800_000),
            ], "Gói kiểm tra một lần trong 5–7 ngày làm việc. Đội của bạn thực hiện các thay đổi theo báo cáo."),
            single("mỗi tháng", vec![
                search_plan(),
                on_page(),
                item("Báo cáo theo trang", "Giao 5 đường dẫn đã sửa, nhật ký thay đổi và số liệu tìm kiếm.", 450_000),
            ], "Tập trung vào trang đang có. Viết mới và sửa mã nguồn tính riêng."),
            single("mỗi tháng", vec![
                item("SEO theo khu vực", "Rà 1 website, tối đa 3 khu vực, kiểm tra trùng lặp và chỉ mục.", 1_200_000),
                units("Tối ưu trang chi nhánh", "Cập nhật nội dung, ảnh, liên kết và thông tin từng địa điểm.", 8, 350_000),
                articles(6),
                item("Đo và báo cáo", "Tổng hợp lượt tìm kiếm, gửi phiếu, bấm gọi và mở Zalo theo khu vực.", 800_000),
            ], "Áp dụng cho các địa điểm thật trên cùng website. Sửa mã nguồn và chụp ảnh chi nhánh tính riêng."),
        ],
        "tu-van-chien-luoc" => [
            single("mỗi đợt", vec![
                item("So sánh 2 kênh", "1 buổi phân tích dữ liệu 3 tháng gần nhất nếu có.", 1_200_000),
                item("Kế hoạch thử 30 ngày", "1 nhóm sản phẩm, kênh thử, người thực hiện và mốc đánh giá.", 800_000),
            ], STRATEGY),
            single("mỗi đợt", vec![
                item("Khảo sát và duyệt", "2 buổi làm việc cho 1 sản phẩm và tối đa 3 kênh.", 2_000_000),
                item("Lịch ra mắt 8 tuần", "Phân công, ngân sách dự kiến, cách đo và 1 lượt chỉnh.", 3_000_000),
            ], STRATEGY),
            single("mỗi đợt", vec![
                item("Rà quy trình nhận khách", "3 buổi, tối đa 3 kênh và 50 hồ sơ đã ẩn thông tin riêng.", 4_000_000),
                item("Kế hoạch 90 ngày", "Sơ đồ nhận khách, việc cần làm và mốc kiểm tra ngày 30, 60, 90.", 4_000_000),
            ], STRATEGY),
        ],
        "phan-mem" => [
            single("", vec![
                item("Khảo sát và bản thử", "1 loại hồ sơ, tối đa 3 màn hình và 1 vòng duyệt.", 2_000_000),
                item("Lập trình và kiểm thử", "Nhập, tìm và xuất 1 mẫu Excel, 2 nhóm quyền và 1 buổi hướng dẫn.", 10_000_000),
            ], SOFTWARE),
            single("", vec![
                prototype(),
                item("Lập trình giao việc", "3 nhóm quyền, 5 trạng thái, bảng tiến độ, 1 báo cáo Excel và hướng dẫn.", 16_000_000),
            ], SOFTWARE),
            single("", vec![
                item("Khảo sát và bản thử", "2 quy trình, tối đa 8 màn hình, 2 vòng duyệt.", 6_000_000),
                item("Lập trình và phân quyền", "4 nhóm quyền, 1 cấp duyệt mỗi quy trình và 2 mẫu báo cáo.", 30_000_000),
                item("Kiểm thử và chuyển giao", "Thử cả 2 quy trình, giao bảng quyền và hướng dẫn 2 buổi.", 4_000_000),
            ], SOFTWARE),
        ],
        "automation" => [
            single("mỗi lần thiết lập", vec![
                item("Kết nối biểu mẫu", "Tối đa 8 trường, 1 bảng theo dõi và 1 email thông báo.", 1_500_000),
                item("Thử và bàn giao", "3 tình huống, bảng đối chiếu trường và hướng dẫn kiểm tra lỗi.", 500_000),
            ], AUTOMATION),
            single("mỗi lần thiết lập", vec![
                units("Tự động hóa CRM", "1 luồng phân công cho tối đa 3 nhóm và 1 luồng nhắc theo 2 mốc.", 2, 2_000_000),
                item("Kiểm thử và hướng dẫn", "Nhật ký thử, sơ đồ luồng và 1 buổi hướng dẫn thay đổi quy tắc.", 1_000_000),
            ], AUTOMATION),
            single("mỗi lần thiết lập", vec![
                item("Chuẩn hóa kho tài liệu", "Tối đa 20 tài liệu đã duyệt và quy tắc chuyển cho nhân viên.", 2_000_000),
                item("Tạo trợ lý soạn nháp", "Kết nối 1 kênh, nêu nguồn và cho nhân viên duyệt trước khi gửi.", 6_000_000),
                item("Kiểm thử và bàn giao", "Thử 20 câu, ghi kết quả và hướng dẫn cập nhật tài liệu.", 2_000_000),
            ], AUTOMATION),
        ],
        "crm" => [
            single("mỗi lần thiết lập", vec![
                item("Cấu hình CRM", "5 người dùng, 10 trường, 1 quy trình với 4 trạng thái và lịch gọi.", 2_000_000),
                item("Bàn giao", "Chạy thử 1 hồ sơ, giao mẫu nhập và hướng dẫn trong 1 buổi.", 1_000_000),
            ], CRM),
            single("mỗi lần thiết lập", vec![
                item("Phân quyền và chia khách", "15 người dùng, 3 nhóm, 15 trường và 6 trạng thái.", 4_000_000),
                item("Nhắc việc và báo cáo", "2 mốc nhắc, 1 báo cáo theo nhân viên và 2 buổi hướng dẫn.", 2_000_000),
            ], CRM),
            single("mỗi lần thiết lập", vec![
                item("Bán hàng và chăm sóc", "30 người dùng, 4 nhóm, 20 trường và 2 quy trình.", 7_000_000),
                item("Theo dõi sau bán", "3 mốc nhắc, 2 báo cáo, thử chuyển hồ sơ và hướng dẫn 2 buổi.", 3_000_000),
            ], CRM),
        ],
        "du-lieu-phan-tich" => [
            single("mỗi lần cài", vec![
                item("Cài GA4 và GTM", "1 website, tách lượt gửi thành công, bấm gọi và mở Zalo.", 1_000_000),
                item("Kiểm tra và hướng dẫn", "Thử trên 2 loại thiết bị, bàn giao bảng sự kiện và ảnh kiểm tra.", 500_000),
            ], DATA),
            single("mỗi báo cáo", vec![
                item("Đối chiếu 1 tháng", "Ghép tối đa 2 kênh, GA4 và 1 bảng liên hệ. Lọc phiếu trùng.", 2_000_000),
                item("Báo cáo chi phí", "Lọc theo nguồn, thời gian và hướng dẫn cập nhật kỳ sau.", 1_500_000),
            ], DATA),
            single("", vec![
                item("Kết nối và chuẩn hóa", "Tối đa 3 kênh, 1 CRM và 1 tệp đơn hàng trong 3 tháng.", 4_000_000),
                item("Báo cáo doanh thu", "2 góc xem cho marketing và bán hàng, danh sách sai lệch và 1 buổi hướng dẫn.", 4_000_000),
            ], DATA),
        ],
        _ => anyhow::bail!("Missing service prices: {id}"),
    };
    Ok(offers)
}
