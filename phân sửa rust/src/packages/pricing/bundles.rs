use super::*;

pub(in crate::packages) fn bundle(id: &str) -> anyhow::Result<Estimate> {
    let (period, parts, note) = match id {
        "website-quang-cao" => (
            "",
            vec![
                part("Website, .com và hosting", vec![
                    website_design(),
                    item("Đăng sản phẩm và làm ảnh bìa", "Nhập tối đa 30 mẫu và thiết kế 5 ảnh bìa từ tư liệu bạn gửi.", 1_000_000),
                    articles(4),
                    care(1),
                    item("Tên miền .com", "Đăng ký mới 1 tên miền phổ thông còn trống, đứng tên bạn trong 12 tháng đầu.", rates::DOMAIN_COM_YEAR),
                    item("Hosting 6 GB", "Lưu trữ 1 website trong 12 tháng đầu, kết nối tên miền và cài HTTPS.", rates::HOSTING_6GB_YEAR),
                ]),
                part("Thiết lập đo lường một lần", vec![tracking()]),
                part("Quản lý quảng cáo 30 ngày", vec![campaign(1)]),
            ],
            "Đã gồm tên miền .com và hosting 6 GB trong 12 tháng. Bạn tự gia hạn từ năm sau và trả riêng ngân sách cho Google hoặc Meta.",
        ),
        "seo-bai-viet" => (
            "mỗi tháng",
            vec![
                part("Tối ưu 5 trang và báo cáo", vec![
                    search_plan(),
                    on_page(),
                    item("Đo kết quả tìm kiếm", "Đối chiếu Search Console và GA4. Giao báo cáo từng trang, lượt gửi phiếu và kế hoạch tháng tới.", 450_000),
                ]),
                part("Viết và đăng 5 bài", vec![articles(5)]),
            ],
            "Dành cho 1 website đang hoạt động. Bạn cấp quyền biên tập và xem số liệu. Chi phí sửa mã nguồn, đăng báo và quảng cáo tính riêng.",
        ),
        "content-video" => (
            "cho 4 tuần",
            vec![
                part("12 bài kèm ảnh", vec![
                    fanpage_posts(12),
                    post_images(12),
                ]),
                part("4 video dọc", vec![
                    outlines(),
                    units("Dựng video dọc", "Mỗi video 15–45 giây có phụ đề, ảnh bìa và 1 lượt chỉnh từ video gốc của bạn.", 4, rates::VIDEO_EDIT),
                ]),
                part("Đăng bài và báo cáo", vec![item("Đăng và báo cáo", "Đăng 16 nội dung lên 1 Fanpage. Giao đường dẫn, tệp thành phẩm và báo cáo cuối kỳ.", 700_000)]),
            ],
            "Bạn cung cấp ảnh và video gốc. Quay tại địa điểm, trực tin nhắn và chạy quảng cáo tính riêng.",
        ),
        "quang-cao-landing-page" => (
            "mỗi chiến dịch",
            vec![
                part("Trang đích và biểu mẫu", vec![
                    landing_design(),
                    item("Biểu mẫu đặt lịch", "1 biểu mẫu, trang xác nhận, email nhận phiếu và bảng đối chiếu lịch hẹn.", rates::APPOINTMENT_FORM),
                    item("Chăm sóc trang đích", "Kiểm tra 4 lần và cập nhật tối đa 2 lượt trong 30 ngày chạy.", 500_000),
                ]),
                part("Thiết lập đo lường một lần", vec![tracking()]),
                part("Quản lý quảng cáo 30 ngày", vec![campaign(1)]),
            ],
            "Dùng tên miền và hosting hiện có của bạn. Phí mua mới, công cụ đặt lịch trả phí và ngân sách nạp Google hoặc Meta tính riêng.",
        ),
        "dong-hanh-cung-xuong" => (
            "cho 90 ngày",
            vec![
                part("Khảo sát, web và CRM", vec![
                    item("Khảo sát xưởng", "Chọn 2 nhóm khách, so sánh 3 đối thủ và giao kế hoạch 90 ngày.", 2_000_000),
                    item("Website giới thiệu xưởng", "Tối đa 6 mẫu trang, 30 sản phẩm, 5 ảnh bìa và phiếu hỏi giá theo mã mẫu.", 7_000_000),
                    item("Theo dõi báo giá trên CRM", "Kết nối phiếu, giao người phụ trách và theo dõi trạng thái từng yêu cầu.", 3_000_000),
                    item("Google Maps và tìm kiếm", "1 hồ sơ địa điểm, sơ đồ web và kiểm tra lập chỉ mục trên Search Console.", 1_000_000),
                ]),
                part("Chăm sóc web và nội dung", vec![
                    care(2),
                    articles(10),
                    fanpage_posts(16),
                    post_images(16),
                    item("Đăng bài và đối soát", "Đăng 16 bài trong 2 tháng. Tổng hợp phản hồi từ đội bán hàng của xưởng.", 700_000),
                ]),
                part("Đo lường và quản lý quảng cáo 60 ngày", vec![
                    tracking(),
                    campaign(2),
                ]),
            ],
            "30 ngày chuẩn bị và 60 ngày chạy. Tên miền, hosting, bản quyền CRM và ngân sách quảng cáo tính riêng.",
        ),
        "phan-mem-theo-yeu-cau" => (
            "",
            vec![
                part("Thiết kế và lập trình", vec![
                    prototype(),
                    application(),
                ]),
                part("Nhắc việc và báo cáo", vec![
                    item("Nhắc việc qua email", "Thiết lập 2 quy tắc theo trạng thái và hạn xử lý.", 1_500_000),
                    item("Báo cáo và xuất Excel", "Lọc dữ liệu theo quyền, giao 1 báo cáo và 1 mẫu Excel.", 1_500_000),
                ]),
                part("Kiểm thử và bàn giao", vec![item("Kiểm thử và bàn giao", "Đưa lên 1 môi trường, hướng dẫn trong 2 buổi và giao tài liệu vận hành.", 2_000_000)]),
            ],
            "Dự kiến 6–8 tuần cho 1 quy trình. Máy chủ, bản quyền, chuyển dữ liệu cũ và kết nối hệ thống khác tính riêng.",
        ),
        _ => anyhow::bail!("Missing bundle price: {id}"),
    };
    Ok(estimate(period, parts, note, DISCOUNT))
}
