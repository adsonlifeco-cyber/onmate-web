use super::{rates, Group, Offer};

pub(super) const GROUPS: &[Group] = &[
    Group {
        id: "quang-cao",
        name: "Quảng cáo",
        service: "quang-cao-da-kenh",
        lead: "Đo chuyển đổi và chạy 3 mẫu trên 1 kênh.",
        question: "Bạn muốn nhận cuộc gọi, đăng ký hay đơn hàng ở khu vực nào?",
        advice: "Giá gồm phí thiết lập đo lường một lần và phí quản lý theo kỳ. Bạn trả ngân sách quảng cáo trực tiếp cho Google hoặc Meta.",
        criteria: &[
            "Kênh và chiến dịch",
            "Mẫu quảng cáo",
            "Cài đặt trước khi chạy",
            "Ghi nhận chuyển đổi",
            "Thời gian chạy",
        ],
        tiers: [
            Offer {
                image: "/studio/packages/mobile-campaign.webp",
                goal: "30 ngày trên 1 kênh. Thử 3 mẫu và xem số khách thực sự liên hệ.",
                headline: [
                    "30 ngày quảng cáo",
                    "trên một kênh.",
                ],
                focus: [
                    "1 kênh, 1 chiến dịch, 3 mẫu",
                    "Đo lượt gửi, bấm gọi và mở Zalo",
                    "30 ngày thực chạy, 4 lần rà soát",
                ],
                handover: "4 lần tối ưu vào ngày 7, 14, 21 và 28. Báo cáo ngày 30 tách lượt bấm, phiếu hợp lệ và liên hệ đã xác nhận.",
                details: &[
                    "Google Tìm kiếm hoặc Facebook. 1 chiến dịch, tối đa 2 nhóm từ khóa hoặc đối tượng tại khu vực bạn phục vụ.",
                    "3 mẫu cho 1 trang đích. Viết tiêu đề, mô tả hoặc bài quảng cáo từ ảnh và thông tin bạn cung cấp. Bạn duyệt trước khi chạy.",
                    "Dự kiến 2–3 ngày làm việc. Rà 1 trang đích, cài GTM, GA4 và gắn UTM từng mẫu. Thử gửi đúng, gửi lỗi và gửi lặp trên máy tính, điện thoại.",
                    "Ghi generate_lead khi nhận phiếu thành công. Nhập vào Google Ads hoặc dùng sự kiện Lead của Meta Pixel. Đo riêng click_call và click_zalo nếu có nút.",
                    "30 ngày từ lần hiển thị đầu tiên, trừ ngày tạm dừng toàn bộ. Ngân sách quảng cáo do bạn duyệt và thanh toán cho nền tảng.",
                ],
            },
            Offer {
                image: "/studio/packages/creative-test.webp",
                goal: "30 ngày trên 1 kênh. So 6 mẫu theo số khách đủ điều kiện tư vấn.",
                headline: ["Quảng cáo nào", "thu hút đúng khách?"],
                focus: [
                    "1 kênh, tối đa 2 chiến dịch, 6 mẫu",
                    "Theo dõi nguồn và khách đủ điều kiện",
                    "30 ngày thực chạy, 2 đợt thử",
                ],
                handover: "Nhật ký 4 lần tối ưu và báo cáo ngày 30 cho từng mẫu, kèm đề xuất phân bổ ngân sách kỳ sau.",
                details: &[
                    "Google Tìm kiếm hoặc Facebook. Tối đa 2 chiến dịch, 4 nhóm tổng cộng cho 2 nhu cầu hoặc khu vực.",
                    "6 mẫu trong 2 đợt. Mỗi đợt 3 phiên bản, cùng mục tiêu để so sánh thông điệp. Dùng ảnh và nội dung bạn duyệt.",
                    "Dự kiến 3–5 ngày làm việc. Cài GTM, GA4, mã UTM cho từng mẫu và 1 bảng đối chiếu. Kiểm tra tối đa 2 trang đích trên điện thoại, máy tính.",
                    "Đo generate_lead sau khi gửi thành công, click_call và click_zalo riêng. Chọn chuyển đổi chính trong Google Ads hoặc Lead trên Meta Pixel. Nhân viên đánh dấu đúng nhu cầu, trùng và sai liên hệ.",
                    "30 ngày thực chạy, tính từ lượt hiển thị đầu và trừ ngày tạm dừng toàn bộ. Bạn duyệt riêng ngân sách trả nền tảng.",
                ],
            },
            Offer {
                image: "/studio/packages/channels.webp",
                goal: "60 ngày trên Google và Facebook. Đối chiếu nguồn với đơn đã chốt.",
                headline: ["Kênh nào mang về", "đơn hàng?"],
                focus: [
                    "2 kênh, tối đa 4 chiến dịch, 10 mẫu",
                    "Đối chiếu với CRM hoặc bảng đơn hàng",
                    "60 ngày thực chạy, 2 báo cáo tháng",
                ],
                handover: "Nhật ký theo tuần và 2 báo cáo vào ngày 30, 60. Mỗi báo cáo nêu kết quả từng kênh, liên hệ bị loại và đơn đã xác nhận.",
                details: &[
                    "Google Tìm kiếm và Facebook. Tối đa 4 chiến dịch và 8 nhóm tổng cộng. Thống nhất vai trò và hạn mức của mỗi kênh.",
                    "10 mẫu tổng cộng trong 2 đợt, gồm mẫu tìm kiếm và bài quảng cáo từ tư liệu bạn gửi. Bạn duyệt nội dung và trang nhận khách.",
                    "Dự kiến 5–7 ngày làm việc. Kiểm tra tối đa 3 trang đích. Cài GTM, GA4, Google Ads, Meta Pixel và UTM. Đối chiếu dữ liệu thử với 1 tệp CRM hoặc bảng đơn.",
                    "Tách lượt gửi thành công, bấm gọi và mở Zalo. Kiểm tra sự kiện Lead trên Meta, chuyển đổi chính trên Google và ghép mã phiếu với đơn đã chốt để loại trùng giữa kênh.",
                    "60 ngày vận hành chung cho 2 kênh kể từ lần hiển thị đầu. Loại ngày cả hai kênh tạm dừng. Báo cáo ghi ngày hoạt động từng kênh. Ngân sách nền tảng do bạn duyệt riêng.",
                ],
            },
        ],
        steps: [
            (
                "Thiết lập trước khi chạy",
                "Chọn hành động cần đo và gửi thử để xác nhận đúng nguồn, đúng số lần.",
            ),
            (
                "Vận hành hằng tháng",
                "Theo dõi chi tiêu, thử mẫu quảng cáo và điều chỉnh theo kết quả.",
            ),
            (
                "Đối chiếu với đội bán hàng",
                "Xem liên hệ nào tạo ra cuộc hẹn hoặc đơn hàng để lên kế hoạch tháng sau.",
            ),
        ],
        options: &[
            ("hinh-anh", "Thiết kế thêm 3 ảnh quảng cáo", 450_000),
            ("video", "Dựng 1 video dọc 15–45 giây", rates::VIDEO_EDIT),
            ("landing-page", "Dựng trang đích tối đa 8 phần, kèm biểu mẫu", rates::LANDING_DESIGN + rates::APPOINTMENT_FORM),
            ("crm", "Tự động đưa liên hệ vào 1 CRM", 1_500_000),
        ],
    },
    Group {
        id: "content-marketing",
        name: "Content",
        service: "content",
        lead: "12 bài Fanpage và lịch để bạn tự đăng.",
        question: "Bạn cần viết về sản phẩm nào?",
        advice: "Bạn nhận bản thảo để tự đăng. Có thể chọn thêm thiết kế ảnh, quay dựng hoặc đăng bài.",
        criteria: &[
            "Lịch nội dung",
            "Bài viết",
            "Kịch bản và tư liệu",
            "Duyệt bài",
        ],
        tiers: [
            Offer {
                image: "/studio/packages/editorial.webp",
                goal: "12 bài Fanpage trong 4 tuần, bàn giao theo từng tuần để bạn đăng.",
                headline: ["Có bài đúng lịch", "cho từng sản phẩm."],
                focus: [
                    "Lịch 4 tuần cho 1 Fanpage",
                    "12 bài Fanpage",
                    "4 đợt bàn giao",
                ],
                handover: "Mỗi tuần nhận 3 bản đã duyệt kèm lịch và gợi ý ảnh. Đội của bạn trực tiếp đăng bài.",
                details: &[
                    "1 Fanpage trong 4 tuần. Chọn 4 chủ đề theo sản phẩm cần giới thiệu và câu hỏi của khách.",
                    "12 bài, mỗi tuần 3 bài. Mỗi bài có ý chính, nội dung giới thiệu, cách dùng hoặc giải đáp và lời mời liên hệ.",
                    "Gợi ý ảnh phù hợp cho 12 bài từ tư liệu có sẵn. Bạn có thể đặt thêm thiết kế ảnh hoặc kịch bản.",
                    "4 lần gửi nháp, mỗi bài có 1 lượt chỉnh theo góp ý.",
                ],
            },
            Offer {
                image: "/studio/packages/film.webp",
                goal: "12 bài Fanpage và 4 kịch bản video ngắn trong 4 tuần.",
                headline: ["Viết từ điều", "khách hay hỏi."],
                focus: [
                    "12 bài trong 4 tuần",
                    "4 kịch bản video ngắn",
                    "Lịch nội dung theo tuần",
                ],
                handover: "Mỗi tuần nhận 3 bài, 1 kịch bản và danh sách cảnh quay để đội bạn sản xuất và đăng.",
                details: &[
                    "1 Fanpage và 1 kênh video. Gom câu hỏi thường gặp thành lịch 4 tuần về cách chọn, sử dụng và bảo quản sản phẩm.",
                    "12 bài cho Fanpage. Mỗi tuần giao 3 bài theo một nhóm câu hỏi, kèm hướng dẫn bước tiếp theo cho khách.",
                    "4 kịch bản video dọc 15–45 giây, mỗi kịch bản có lời thoại, cảnh cần quay, phụ đề dự kiến và hướng dẫn kết thúc.",
                    "Duyệt theo tuần. 1 lượt chỉnh cho mỗi bài và mỗi kịch bản.",
                ],
            },
            Offer {
                image: "/studio/packages/studio.webp",
                goal: "4 bài SEO, 12 bài Fanpage và 4 kịch bản cho một chiến dịch 4 tuần.",
                headline: ["Cùng một chủ đề,", "đúng giọng từng kênh."],
                focus: [
                    "4 bài SEO, 12 bài Fanpage",
                    "4 kịch bản video",
                    "4 tuần và 1 báo cáo nội dung",
                ],
                handover: "Mỗi tuần có 1 bài SEO, 3 bài Fanpage và 1 kịch bản. Cuối kỳ có báo cáo lượt đọc và câu hỏi nếu bạn đăng bài và cấp quyền thống kê.",
                details: &[
                    "1 chiến dịch trong 4 tuần. Chọn 4 chủ đề chính cho website và mạng xã hội.",
                    "4 bài SEO có đề cương, mô tả và gợi ý liên kết. Viết 12 phiên bản ngắn cho Fanpage theo từng câu hỏi khách đặt.",
                    "4 kịch bản 15–45 giây có góc quay, lời thoại và phụ đề dự kiến. Liệt kê ảnh cần dùng cho từng bài.",
                    "Duyệt lịch đầu kỳ. 2 lượt chỉnh mỗi bài SEO, 1 lượt mỗi bài mạng xã hội và mỗi kịch bản.",
                ],
            },
        ],
        steps: [
            (
                "Chọn chủ đề",
                "Tổng hợp câu hỏi của khách và chọn sản phẩm cần giới thiệu.",
            ),
            (
                "Viết và duyệt bài",
                "Viết theo giọng thương hiệu, gửi bạn duyệt thông tin và chỉnh lại bản thảo.",
            ),
            (
                "Bàn giao nội dung",
                "Sắp xếp tệp theo lịch đăng để đội của bạn biết bài nào dùng cho kênh nào.",
            ),
        ],
        options: &[
            ("hinh-anh", "Thiết kế 12 hình cho bài đăng", 12 * rates::POST_IMAGE),
            ("chup-anh", "Chụp 1 bộ 10 ảnh sản phẩm", 2_000_000),
            ("video", "Quay dựng 4 video dọc 15–45 giây", 4_000_000),
            ("dang-bai", "Đăng bài trên 1 kênh trong 4 tuần", 700_000),
        ],
    },
    Group {
        id: "social-media",
        name: "Mạng xã hội",
        service: "social-media",
        lead: "Đăng tối đa 12 bài có sẵn trên 1 Fanpage.",
        question: "Kênh nào cần người phụ trách?",
        advice: "ONMATE quản lý lịch đăng trong 30 ngày từ khi bạn cấp quyền. Dùng bài và ảnh đã duyệt, có thể chọn thêm viết bài hoặc dựng video.",
        criteria: &[
            "Kênh quản lý",
            "Lịch đăng",
            "Hộp thư và bình luận",
            "Chuyển cho tư vấn",
        ],
        tiers: [
            Offer {
                image: "/studio/packages/feed.webp",
                goal: "1 Fanpage, tối đa 12 bài trong 30 ngày. Tổng hợp câu hỏi hằng tuần.",
                headline: ["Đăng bài đều đặn", "trên Fanpage."],
                focus: [
                    "Quản lý 1 Fanpage 30 ngày",
                    "Đăng tối đa 12 nội dung",
                    "4 đợt tổng hợp câu hỏi",
                ],
                handover: "Bàn giao lịch và liên kết. Ngày 30 nhận báo cáo tiếp cận, tương tác và các chủ đề khách hỏi.",
                details: &[
                    "1 Fanpage trong 30 ngày. Rà giới thiệu, giờ mở cửa, số gọi, đường dẫn và nút liên hệ.",
                    "Đặt lịch tối đa 12 bài từ nội dung và ảnh bạn duyệt, kiểm tra hiển thị sau khi đăng.",
                    "Mỗi tuần 1 lần tổng hợp câu hỏi nổi bật. Nhân viên của bạn trực tiếp trả lời khách.",
                    "4 danh sách câu hỏi cần giải đáp kèm đường dẫn về bài hoặc hội thoại.",
                ],
            },
            Offer {
                image: "/studio/packages/phone.webp",
                goal: "1 Fanpage, tối đa 16 bài và 2 khung giờ trả lời mỗi ngày làm việc.",
                headline: ["Từ hộp thư", "đến đội tư vấn."],
                focus: [
                    "Quản lý 1 Fanpage 30 ngày",
                    "Tối đa 16 bài và 2 khung trực mỗi ngày",
                    "Báo cáo hằng tuần",
                ],
                handover: "4 báo cáo tuần và tổng kết ngày 30, tách câu hỏi đã trả lời, đã chuyển và đang chờ.",
                details: &[
                    "1 Fanpage trong 30 ngày. Cập nhật thông tin liên hệ và soạn tối đa 10 câu trả lời mẫu để bạn duyệt.",
                    "Tối đa 16 bài có sẵn theo lịch 4 tuần. Rà hình ảnh, nội dung và đường liên hệ.",
                    "2 khung 30 phút mỗi ngày từ thứ Hai đến thứ Sáu, tối đa 20 hội thoại mỗi ngày trực. Trả lời theo thông tin đã duyệt.",
                    "Chuyển nhu cầu, thông tin khách đồng ý cung cấp và nội dung cần xác nhận cho 1 đầu mối bán hàng. Nhân viên bạn chốt đơn.",
                ],
            },
            Offer {
                image: "/studio/packages/social.webp",
                goal: "2 kênh, tối đa 24 bài trong 30 ngày. Phân công khách theo nhu cầu.",
                headline: ["Quản lý tin nhắn", "trên nhiều kênh."],
                focus: [
                    "Quản lý 2 kênh 30 ngày",
                    "Tối đa 24 bài trên 2 kênh",
                    "Chuyển khách cho 2 nhóm phụ trách",
                ],
                handover: "4 báo cáo tuần, 1 bảng tổng kết ngày 30 theo kênh, chủ đề, số liên hệ đã xử lý và đang chờ.",
                details: &[
                    "2 kênh trong 30 ngày, ví dụ Facebook và TikTok. Chốt tối đa 20 câu trả lời mẫu và quy tắc xử lý riêng từng kênh.",
                    "Tối đa 24 lượt đăng tổng cộng từ bài và video đã duyệt. Đăng cùng nội dung ở 2 kênh tính 2 lượt.",
                    "3 khung 30 phút mỗi ngày từ thứ Hai đến thứ Bảy, tối đa 30 hội thoại mỗi ngày trực trên cả 2 kênh. Xử lý theo quyền nền tảng cho phép.",
                    "Phân loại nhu cầu và chuyển tối đa 2 nhóm phụ trách. Rà liên hệ chưa có người nhận vào cuối ca.",
                ],
            },
        ],
        steps: [
            (
                "Rà soát kênh",
                "Kiểm tra thông tin trang, quyền quản lý và các câu hỏi thường gặp.",
            ),
            (
                "Thống nhất lịch đăng",
                "Chốt giờ đăng và phân công ai trả lời khách, khi nào cần chuyển cho đội tư vấn.",
            ),
            (
                "Theo dõi liên hệ",
                "Tổng hợp bài có tương tác và phản hồi cần đội bán hàng xử lý.",
            ),
        ],
        options: &[
            ("viet-bai", "Viết thêm 12 bài theo lịch đăng", 12 * rates::FANPAGE_POST),
            ("quay-dung", "Quay dựng 4 video ngắn", 4_000_000),
            ("quang-cao", "Thiết lập đo lường và chạy 1 kênh trong 30 ngày", rates::TRACKING_SETUP + rates::ADS_30_DAYS),
            ("crm", "Chuyển liên hệ vào 1 CRM", 1_500_000),
        ],
    },
    Group {
        id: "seo",
        name: "SEO",
        service: "seo",
        lead: "Rà tối đa 30 đường dẫn, giao bảng lỗi và cách sửa.",
        question: "Bạn muốn tối ưu website nào?",
        advice: "Chọn rà soát một lần nếu đã có đội sửa web. Với gói theo tháng, ONMATE trực tiếp tối ưu các trang bạn chọn.",
        criteria: &[
            "Phạm vi",
            "Kiểm tra kỹ thuật",
            "Trang và bài viết",
            "Theo dõi",
        ],
        tiers: [
            Offer {
                image: "/studio/packages/search-review.webp",
                goal: "Rà tối đa 30 đường dẫn trong 5–7 ngày làm việc. Nhận danh sách ưu tiên sửa.",
                headline: ["Vì sao khách khó", "tìm thấy website?"],
                focus: [
                    "1 website, tối đa 30 đường dẫn",
                    "Rà chỉ mục và nội dung",
                    "Báo cáo ưu tiên và 1 buổi trao đổi",
                ],
                handover: "5–7 ngày làm việc từ khi đủ quyền. Nhận 1 bảng lỗi theo mức ưu tiên, cách kiểm tra lại và 1 buổi giải thích.",
                details: &[
                    "Rà 1 website và tối đa 30 đường dẫn ưu tiên. Chọn mẫu trang chủ, dịch vụ, sản phẩm và bài viết.",
                    "Kiểm tra sơ đồ website, robots.txt, trạng thái lập chỉ mục, liên kết lỗi và phiên bản chính của từng trang mẫu.",
                    "Đánh dấu trang trùng chủ đề, thiếu thông tin hoặc thiếu đường tới trang dịch vụ. Gói này bàn giao đề xuất để đội bạn sửa.",
                    "Xem lượt hiển thị, lượt nhấp và truy vấn theo trang từ Search Console nếu có quyền. Ghi rõ các trang chưa có dữ liệu.",
                ],
            },
            Offer {
                image: "/studio/packages/web-check.webp",
                goal: "Mỗi tháng sửa 5 trang hiện có, gắn 3 nhóm từ khóa và theo dõi kết quả.",
                headline: ["Đưa khách đến", "đúng trang dịch vụ."],
                focus: [
                    "5 trang hiện có mỗi tháng",
                    "3 nhóm nhu cầu tìm kiếm",
                    "1 báo cáo tháng",
                ],
                handover: "Cuối tháng giao 5 đường dẫn đã sửa, bảng từ khóa, nhật ký thay đổi và 1 báo cáo theo trang.",
                details: &[
                    "1 website, 3 nhóm nhu cầu tìm kiếm, ưu tiên 5 đường dẫn cần chỉnh mỗi tháng.",
                    "Rà trạng thái lập chỉ mục và liên kết của 5 trang. Sửa phần trong quyền biên tập, lập danh sách lỗi cần lập trình.",
                    "Cập nhật tiêu đề, mô tả, nội dung, ảnh và liên kết nội bộ trên 5 trang. Gói dành cho nội dung đã có, có thể đặt thêm bài mới.",
                    "Đọc truy vấn, lượt hiển thị, nhấp trên Search Console. Đối chiếu lượt gửi thành công từ tìm kiếm nếu đã cài GA4.",
                ],
            },
            Offer {
                image: "/studio/packages/search-work.webp",
                goal: "Tối đa 3 khu vực, 8 trang được tối ưu và 6 bài SEO mỗi tháng.",
                headline: ["Để khách tìm thấy", "chi nhánh gần họ."],
                focus: [
                    "Tối đa 3 khu vực",
                    "8 trang và 6 bài SEO mỗi tháng",
                    "Báo cáo theo khu vực",
                ],
                handover: "Mỗi tháng giao 8 trang đã sửa, 6 đường dẫn mới và 1 báo cáo lượt tìm kiếm, liên hệ theo từng khu vực.",
                details: &[
                    "1 website, tối đa 3 khu vực. Chọn các trang dịch vụ và chi nhánh thật có thông tin khác nhau.",
                    "Rà lập chỉ mục, sơ đồ trang, liên kết nội bộ và nội dung trùng giữa các địa điểm. Gửi danh sách phần cần sửa mã nguồn.",
                    "Mỗi tháng tối ưu 8 trang và viết 6 bài mới. Mỗi bài có đề cương, 1 ảnh, mô tả, liên kết về chi nhánh và 1 lượt chỉnh.",
                    "Xem truy vấn và lượt nhấp trong Search Console. Dùng GA4 và GTM tách bấm gọi, mở Zalo và gửi biểu mẫu thành công theo trang khi có đủ quyền.",
                ],
            },
        ],
        steps: [
            (
                "Xem cách khách tìm",
                "Đối chiếu cụm từ tìm kiếm và trang khách đang truy cập.",
            ),
            (
                "Xếp thứ tự công việc",
                "Chọn việc cần làm theo mức ảnh hưởng đến khả năng tìm thấy dịch vụ.",
            ),
            (
                "Kiểm tra thay đổi",
                "Bàn giao danh sách ưu tiên hoặc báo cáo các trang đã sửa theo gói bạn chọn.",
            ),
        ],
        options: &[
            ("bai-viet", "Thêm 4 bài SEO trong 30 ngày", 4 * rates::SEO_ARTICLE),
            ("lap-trinh", "Sửa giao diện cho 1 mẫu trang", 1_500_000),
            ("dia-diem", "Chăm sóc 1 hồ sơ Google Maps trong 30 ngày", 700_000),
            ("chuyen-web", "Lập danh sách chuyển hướng tối đa 30 trang", 900_000),
        ],
    },
    Group {
        id: "tu-van-chien-luoc",
        name: "Tư vấn chiến lược",
        service: "tu-van-chien-luoc",
        lead: "So sánh 2 kênh và lập kế hoạch thử 30 ngày.",
        question: "Bạn đang cân nhắc quyết định nào?",
        advice: "Chọn một quyết định cụ thể để cùng xem dữ liệu, từ thử kênh mới đến phối hợp marketing và bán hàng.",
        criteria: &[
            "Mục tiêu",
            "Dữ liệu xem xét",
            "Kế hoạch",
            "Thời gian dự kiến",
        ],
        tiers: [
            Offer {
                image: "/studio/packages/consultation.webp",
                goal: "1 buổi phân tích 2 kênh, chọn hướng thử trong 30 ngày.",
                headline: ["Nên bắt đầu", "từ kênh nào?"],
                focus: [
                    "1 buổi tư vấn",
                    "So sánh 2 kênh",
                    "Kế hoạch thử 30 ngày",
                ],
                handover: "Nhận bảng so sánh và kế hoạch để đội bạn triển khai. Vận hành quảng cáo là dịch vụ có thể chọn thêm.",
                details: &[
                    "Chọn 1 kênh để thử cho 1 sản phẩm hoặc nhóm dịch vụ.",
                    "Rà tối đa 2 kênh dựa trên dữ liệu 3 tháng gần nhất nếu có. Xem cách khách tìm tới và những yêu cầu đã được xác nhận.",
                    "Lên kế hoạch thử 30 ngày gồm thông điệp, nhóm khách, hành động cần đo, người phụ trách và mốc xem lại.",
                    "3–5 ngày làm việc, gồm 1 buổi trao đổi sau khi có đủ dữ liệu.",
                ],
            },
            Offer {
                image: "/studio/packages/planning.webp",
                goal: "2 buổi làm việc để chốt kế hoạch ra mắt trong 8 tuần, tối đa 3 kênh.",
                headline: ["Kế hoạch ra mắt", "cho sản phẩm mới."],
                focus: [
                    "1 sản phẩm và tối đa 3 kênh",
                    "Kế hoạch 8 tuần",
                    "2 buổi tư vấn",
                ],
                handover: "Lịch 8 tuần, phân công từng kênh, quy tắc đo và 1 lượt chỉnh. Đội bạn phụ trách thực thi.",
                details: &[
                    "Ra mắt 1 sản phẩm hoặc dịch vụ trên tối đa 3 kênh. Chọn hành động mong muốn ở từng kênh.",
                    "Rà chân dung khách, tài sản nội dung, người phụ trách và dữ liệu một đợt ra mắt trước nếu có.",
                    "Chia 8 tuần chuẩn bị, mở bán và theo dõi. Phân bổ nguồn lực, lịch nội dung, thời điểm chạy và chỉ số cần xem.",
                    "7–10 ngày làm việc để lập kế hoạch. 2 buổi gồm khảo sát và duyệt lịch.",
                ],
            },
            Offer {
                image: "/studio/packages/strategy.webp",
                goal: "3 buổi rà quy trình tiếp nhận và kế hoạch cải thiện trong 90 ngày.",
                headline: ["Khách dừng lại", "ở bước nào?"],
                focus: [
                    "1 quy trình từ marketing đến bán hàng",
                    "Tối đa 3 kênh và 3 buổi làm việc",
                    "Kế hoạch hành động 90 ngày",
                ],
                handover: "Bản đồ quy trình, danh sách việc ưu tiên và cách theo dõi ở ngày 30, 60, 90. Có thể chọn thêm đồng hành sau tư vấn.",
                details: &[
                    "Rà 1 quy trình nhận khách từ tối đa 3 kênh, từ lần liên hệ đầu đến khi đặt hàng.",
                    "Xem tối đa 50 hồ sơ mẫu đã ẩn dữ liệu riêng. So thời gian phản hồi, tình huống khách chờ và lý do dừng tư vấn.",
                    "Lập kế hoạch 90 ngày theo 3 mốc. Mỗi việc ghi người nhận, hạn, chỉ số và cách kiểm tra với đội bán hàng.",
                    "10–15 ngày làm việc để tư vấn. 3 buổi với đội marketing, bán hàng và người quyết định.",
                ],
            },
        ],
        steps: [
            (
                "Chốt quyết định cần đưa ra",
                "Chọn một vấn đề cụ thể như ưu tiên kênh mới hay cải thiện tỷ lệ đặt hẹn.",
            ),
            (
                "Đối chiếu dữ liệu",
                "Rà kết quả cũ và những giới hạn về ngân sách, nhân sự, thời gian.",
            ),
            (
                "Thống nhất kế hoạch",
                "Bàn giao đầu việc theo thứ tự ưu tiên và cách đo sau khi thử.",
            ),
        ],
        options: &[
            ("phong-van", "Phỏng vấn tối đa 5 khách hàng", 2_000_000),
            ("doi-thu", "So sánh 3 đối thủ", 1_000_000),
            ("bao-cao", "Lập 1 bảng theo dõi chỉ số", 1_000_000),
            ("dong-hanh", "Thêm 4 buổi trong 30 ngày triển khai", 4_000_000),
        ],
    },
];
