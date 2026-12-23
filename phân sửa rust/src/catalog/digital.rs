use super::{rates, Group, Offer};

pub(super) const GROUPS: &[Group] = &[
    Group {
        id: "website",
        name: "Website",
        service: "website-landing-page",
        lead: "Tối đa 5 trang, 2 bài SEO và 14 ngày chăm sóc.",
        question: "Bạn cần những trang nào và muốn khách liên hệ bằng cách nào?",
        advice: "Giá gồm công dựng, bài SEO và chăm sóc. Tên miền và hosting tính riêng nếu bạn cần mua mới.",
        criteria: &[
            "Số trang tùy chọn",
            "Nội dung ban đầu",
            "Liên hệ và đo lường",
            "Bài viết chuẩn SEO",
            "Chăm sóc website",
            "Tiến độ dự kiến",
        ],
        tiers: [
            Offer {
                image: "/studio/packages/interior.webp",
                goal: "Tối đa 5 trang, 2 bài SEO và 14 ngày chăm sóc. Khách gọi hoặc nhắn Zalo.",
                headline: ["Giới thiệu công ty,", "nhận cuộc gọi."],
                focus: [
                    "Tối đa 5 trang thiết kế riêng",
                    "2 bài SEO và tối đa 5 dự án",
                    "14 ngày chăm sóc, nút gọi và Zalo",
                ],
                handover: "Website trên tên miền và hosting của bạn, quyền quản trị và 1 buổi hướng dẫn sửa nội dung, thay ảnh và đăng bài.",
                details: &[
                    "Chọn tối đa 5 trang tiếng Việt, chẳng hạn trang chủ, giới thiệu, dịch vụ, công trình và liên hệ. Gồm 1 vòng chỉnh giao diện.",
                    "Đăng tối đa 5 dự án và làm 2 ảnh bìa từ tư liệu bạn cung cấp. Dự án và bài viết dùng mẫu chung, ngoài 5 trang.",
                    "Cài nút gọi và Zalo. Kiểm tra đúng nơi nhận trên điện thoại, đo riêng từng lượt bấm bằng GA4.",
                    "Viết và đăng 2 bài trong 14 ngày. Mỗi bài có ảnh, tiêu đề, mô tả, liên kết tới dịch vụ và 1 lượt chỉnh.",
                    "14 ngày từ khi mở web. Kiểm tra mỗi tuần 1 lần, rà liên kết và nút liên hệ. Tối đa 2 lượt sửa chữ hoặc ảnh, mỗi lượt 1 trang.",
                    "Có bản đầu sau 2 ngày làm việc. Hoàn thiện trong 5–7 ngày làm việc từ khi đủ tư liệu, cộng thời gian chờ duyệt.",
                ],
            },
            Offer {
                image: "/studio/packages/showroom.webp",
                goal: "Tối đa 8 trang, 4 bài SEO và 30 ngày chăm sóc. Nhận yêu cầu qua biểu mẫu.",
                headline: ["Xem dự án,", "hỏi giá ngay trên web."],
                focus: [
                    "Tối đa 8 trang thiết kế riêng",
                    "4 bài SEO và tối đa 15 dự án",
                    "30 ngày chăm sóc và 1 biểu mẫu",
                ],
                handover: "Quyền quản trị, Search Console, báo cáo thử biểu mẫu và 1 buổi hướng dẫn đăng dự án, bài viết và xem yêu cầu.",
                details: &[
                    "Chọn tối đa 8 trang tiếng Việt, chẳng hạn trang chủ, giới thiệu, 3 trang dịch vụ, dự án, bài viết và liên hệ. Gồm 2 vòng chỉnh giao diện.",
                    "Nhập tối đa 15 dự án, làm 3 ảnh bìa từ ảnh bạn gửi. Dự án và bài viết theo mẫu chung, ngoài 8 trang.",
                    "1 biểu mẫu gửi tên dịch vụ và thông tin khách về 1 email. Cài GTM và GA4 để đo lượt gửi thành công, bấm gọi và mở Zalo.",
                    "Viết và đăng 4 bài trong 30 ngày, mỗi tuần 1 bài. Gồm đề cương, ảnh, mô tả, liên kết tới dịch vụ và 1 lượt chỉnh mỗi bài.",
                    "30 ngày từ khi mở web. 4 lần thử biểu mẫu, rà liên kết và kiểm tra sao lưu nếu có quyền. Tối đa 4 lượt cập nhật, mỗi lượt 1 trang.",
                    "Có bản đầu sau 3 ngày làm việc. Hoàn thiện trong 10–15 ngày làm việc từ khi đủ tư liệu, cộng thời gian chờ duyệt.",
                ],
            },
            Offer {
                image: "/studio/packages/architecture.webp",
                goal: "Tối đa 12 trang, 6 bài SEO và 60 ngày chăm sóc. Đặt lịch theo khu vực.",
                headline: ["Đặt lịch khảo sát", "ngay trên website."],
                focus: [
                    "Tối đa 12 trang thiết kế riêng",
                    "6 bài SEO và tối đa 30 dự án",
                    "60 ngày chăm sóc và đặt lịch theo khu vực",
                ],
                handover: "Phân quyền biên tập và nhận lịch, bàn giao tài khoản, Search Console và bảng kiểm tra đo lường. 2 buổi hướng dẫn quản trị và xử lý lịch.",
                details: &[
                    "Tối đa 12 trang tiếng Việt theo thương hiệu. Chọn trang chủ, giới thiệu, dự án, bài viết, liên hệ và tối đa 7 trang theo dịch vụ hoặc khu vực. Gồm 3 vòng chỉnh giao diện.",
                    "Đăng tối đa 30 dự án và làm 5 ảnh bìa từ ảnh bạn gửi. Dự án và bài SEO đăng theo mẫu chung, ngoài giới hạn 12 trang.",
                    "1 biểu mẫu đặt lịch, chia tối đa 3 khu vực nhận email. Qua GTM và GA4, đo gửi thành công, bấm gọi và mở Zalo. Nhân viên xác nhận giờ với khách.",
                    "6 bài trong 60 ngày, chia 2 đợt, mỗi đợt 3 bài. Mỗi bài có đề cương, ảnh, mô tả, liên kết tới trang đặt lịch và 1 lượt chỉnh.",
                    "60 ngày từ khi mở web. Thử đặt lịch, rà liên kết và kiểm tra sao lưu 8 lần nếu có quyền. Tối đa 8 lượt cập nhật, mỗi lượt 1 trang.",
                    "Có bản đầu sau 5 ngày làm việc. Hoàn thiện trong 15–20 ngày làm việc từ khi đủ tư liệu, cộng thời gian chờ duyệt.",
                ],
            },
        ],
        steps: [
            (
                "Sắp xếp nội dung",
                "Chọn những trang cần có và cách khách đi từ trang chủ đến dịch vụ.",
            ),
            (
                "Thiết kế và lập trình",
                "Duyệt giao diện trên điện thoại và máy tính trước khi lập trình các chức năng.",
            ),
            (
                "Chạy thử và bàn giao",
                "Cùng bạn thử từng cách liên hệ và hướng dẫn cập nhật nội dung.",
            ),
        ],
        options: &[
            ("hosting", "Tên miền .com và hosting 6 GB năm đầu", rates::DOMAIN_COM_YEAR + rates::HOSTING_6GB_YEAR),
            ("bao-tri", "Thêm 30 ngày chăm sóc và 4 lượt cập nhật", rates::SITE_CARE_30_DAYS),
            ("do-luong", "Báo cáo nguồn khách từ UTM và GA4 trong 30 ngày", 500_000),
            ("crm", "Chuyển liên hệ vào 1 hệ thống CRM", 1_500_000),
            ("bai-viet", "Viết thêm 4 bài SEO trong 30 ngày", 4 * rates::SEO_ARTICLE),
            ("quang-cao", "Thiết lập đo lường và chạy 3 mẫu trên 1 kênh trong 30 ngày", rates::TRACKING_SETUP + rates::ADS_30_DAYS),
        ],
    },
    Group {
        id: "landing-page",
        name: "Landing Page",
        service: "website-landing-page",
        lead: "1 trang tối đa 5 phần và 1 biểu mẫu liên hệ.",
        question: "Bạn muốn khách đăng ký điều gì?",
        advice: "Mỗi gói làm 1 trang đích cho 1 chiến dịch. Chọn theo độ dài trang và số bước đăng ký. Bạn có thể chọn thêm quảng cáo bên dưới.",
        criteria: &[
            "Cấu trúc trang",
            "Đăng ký",
            "Đo lường",
            "Chỉnh sửa",
            "Tiến độ dự kiến",
        ],
        tiers: [
            Offer {
                image: "/studio/packages/house.webp",
                goal: "Tối đa 5 phần, 1 biểu mẫu ngắn để nhận liên hệ cho một ưu đãi.",
                headline: ["Trang đăng ký", "cho một ưu đãi."],
                focus: [
                    "1 trang đích tối đa 5 phần",
                    "1 biểu mẫu 3 trường",
                    "1 vòng chỉnh, hỗ trợ 7 ngày",
                ],
                handover: "1 đường dẫn trên tên miền đã chọn, quyền chỉnh trang và hướng dẫn xem đăng ký.",
                details: &[
                    "1 trang tối đa 5 phần gồm ưu đãi, lợi ích, hình thực tế, điều kiện và đăng ký. Dàn trang từ nội dung có sẵn.",
                    "1 biểu mẫu tối đa 3 trường, gửi về 1 email. Hiện xác nhận sau khi nhận thông tin.",
                    "Kiểm tra gửi thành công và gửi thiếu dữ liệu trên điện thoại, máy tính. Đo lượt gửi thành công bằng GA4 khi có quyền.",
                    "1 vòng chỉnh bố cục và chữ trước khi mở trang. Hỗ trợ sửa lỗi 7 ngày sau khi mở.",
                    "3–5 ngày làm việc kể từ khi đủ tư liệu, cộng thời gian duyệt.",
                ],
            },
            Offer {
                image: "/studio/packages/kitchen.webp",
                goal: "Tối đa 8 phần, kèm hình dự án, hỏi đáp và lịch tư vấn.",
                headline: ["Từ xem dịch vụ", "đến đặt lịch."],
                focus: [
                    "1 trang đích tối đa 8 phần",
                    "1 mẫu chọn giờ gọi lại",
                    "2 vòng chỉnh, hỗ trợ 14 ngày",
                ],
                handover: "Trang đặt lịch, quyền chỉnh sửa, bảng mẫu theo dõi lịch hẹn và kết quả thử trên điện thoại, máy tính.",
                details: &[
                    "Tối đa 8 phần cho 1 dịch vụ. Thêm ảnh công trình, câu hỏi thường gặp và cách hẹn tư vấn. Gồm 1 màn hình xác nhận riêng.",
                    "1 biểu mẫu tối đa 5 trường. Khách chọn nhu cầu và giờ muốn được gọi, đội tư vấn nhận qua email rồi xác nhận.",
                    "Dùng GTM và GA4 tách lượt gửi thành công, bấm gọi và mở Zalo. Lưu mã nguồn UTM khi có.",
                    "2 vòng chỉnh trước khi chạy. Trong 14 ngày sau khi mở, thử đăng ký 2 lần và hỗ trợ sửa lỗi.",
                    "5–7 ngày làm việc sau khi đủ tư liệu, cộng thời gian duyệt.",
                ],
            },
            Offer {
                image: "/studio/packages/armchair.webp",
                goal: "Tối đa 10 phần, biểu mẫu 3 bước với câu hỏi theo từng nhóm khách.",
                headline: ["Hỏi đúng thông tin", "cho từng loại khách."],
                focus: [
                    "Tối đa 10 phần trên 1 trang",
                    "1 biểu mẫu tối đa 3 bước và 2 nhánh",
                    "2 vòng chỉnh, hỗ trợ 30 ngày",
                ],
                handover: "Trang đích, sơ đồ câu hỏi, bảng sự kiện từng bước, quyền chỉnh sửa và 1 buổi hướng dẫn.",
                details: &[
                    "1 trang tối đa 10 phần cho 2 nhóm khách. Đổi nội dung và câu hỏi theo lựa chọn, ví dụ khách lẻ và khách đặt theo lô.",
                    "1 biểu mẫu tối đa 3 bước, 2 nhánh và 8 trường. Gửi tới tối đa 2 email, hiện xác nhận theo nhánh.",
                    "Dùng GTM và GA4 xem khách bắt đầu, dừng ở bước nào và gửi thành công. Kiểm tra nguồn UTM và thử cả 2 nhánh.",
                    "2 vòng chỉnh trước khi mở. Theo dõi 30 ngày sau khi mở, thử 4 lần và cập nhật tối đa 2 phần nội dung.",
                    "7–10 ngày làm việc sau khi đủ tư liệu, cộng thời gian duyệt.",
                ],
            },
        ],
        steps: [
            (
                "Chọn mục tiêu",
                "Chốt hành động chính, chẳng hạn đăng ký học thử hoặc đặt lịch tư vấn.",
            ),
            (
                "Dựng trang",
                "Dùng nội dung đã duyệt, sắp xếp ảnh và biểu mẫu để khách dễ đăng ký trên điện thoại.",
            ),
            (
                "Thử đăng ký",
                "Gửi yêu cầu trên điện thoại và kiểm tra nơi đội tư vấn nhận thông tin.",
            ),
        ],
        options: &[
            ("noi-dung", "Viết mới nội dung và thiết kế 3 ảnh", 1_000_000),
            ("do-luong", "Đo chuyển đổi Google Ads hoặc Meta Pixel", rates::TRACKING_SETUP),
            ("crm", "Chuyển đăng ký vào 1 CRM", 1_500_000),
            ("thu-nghiem", "Thử 2 phiên bản trang", 1_500_000),
            ("quang-cao", "Quản lý quảng cáo 1 kênh trong 30 ngày", rates::ADS_30_DAYS),
        ],
    },
    Group {
        id: "hosting",
        name: "Hosting",
        service: "hosting",
        lead: "3 GB cho 1 website, kèm cài đặt và HTTPS.",
        question: "Bạn cần lưu trữ website nào?",
        advice: "Giá gồm 12 tháng hosting và công cài đặt cho 1 website. Bạn có thể dùng tên miền sẵn có hoặc đăng ký thêm.",
        criteria: &[
            "Website",
            "Thiết lập",
            "Kiểm tra",
        ],
        tiers: [
            Offer {
                image: "/studio/packages/server-rack.webp",
                goal: "3 GB cho 1 website, kết nối tên miền và kiểm tra HTTPS.",
                headline: ["Mở website trên", "tên miền của bạn."],
                focus: [
                    "Hosting 3 GB trong 12 tháng và kết nối 1 tên miền",
                    "HTTPS và tối đa 1 cơ sở dữ liệu",
                    "Kiểm tra tới 5 trang chính",
                ],
                handover: "1–2 ngày làm việc sau khi có đủ quyền, chưa tính chờ cập nhật DNS. Giao tài khoản và danh sách cấu hình.",
                details: &[
                    "3 GB trong 12 tháng cho 1 website có sẵn mã nguồn và tối đa 1 cơ sở dữ liệu. Kết nối 1 tên miền của bạn.",
                    "Kiểm tra dung lượng cần dùng. Tải tệp lên hosting, cấu hình tên miền, chứng chỉ HTTPS và chuyển hướng về địa chỉ chính.",
                    "Mở tối đa 5 trang ưu tiên trên điện thoại và máy tính, thử liên kết liên hệ và đăng nhập quản trị nếu có.",
                ],
            },
            Offer {
                image: "/studio/packages/drive.webp",
                goal: "6 GB cho website có thư viện ảnh, kèm cài đặt bộ nhớ đệm.",
                headline: ["Thêm ảnh sản phẩm,", "quản lý dung lượng."],
                focus: [
                    "Hosting 6 GB trong 12 tháng",
                    "Dự trù dung lượng ảnh 6 tháng",
                    "Cấu hình bộ nhớ đệm và thử đăng bài",
                ],
                handover: "2–3 ngày làm việc. Giao tài khoản, bảng dự trù dung lượng và hướng dẫn kiểm tra bộ nhớ đệm.",
                details: &[
                    "6 GB trong 12 tháng cho 1 website có quản trị, thư viện ảnh, 1 cơ sở dữ liệu và tên miền của bạn.",
                    "Ước tính dung lượng cho 6 tháng từ số ảnh tải lên mỗi tháng. Cài HTTPS và bộ nhớ đệm phù hợp, loại trừ trang quản trị.",
                    "Thử tải ảnh, đăng bài, thay ảnh và xóa bộ nhớ đệm. Kiểm tra 1 bản sao lưu ban đầu nếu hosting hỗ trợ.",
                ],
            },
            Offer {
                image: "/studio/packages/board.webp",
                goal: "10 GB cho website chạy chiến dịch, kèm 2 lần thử tải.",
                headline: ["Chuẩn bị cho", "đợt cao điểm."],
                focus: [
                    "Hosting 10 GB trong 12 tháng",
                    "2 lần thử tải trên môi trường thử",
                    "Đề xuất cấu hình theo lượng truy cập",
                ],
                handover: "3–5 ngày làm việc sau khi có môi trường thử. Giao báo cáo, cấu hình đã chọn và 1 phương án nâng cấp khi cần.",
                details: &[
                    "10 GB trong 12 tháng cho 1 website chạy quảng cáo, tên miền của bạn và 1 bản thử được duyệt.",
                    "Rà dung lượng, bộ nhớ đệm và giới hạn tài nguyên. Chọn mức truy cập dự kiến và ngưỡng cần tăng cấu hình.",
                    "Thực hiện 2 lần thử trên bản thử, trước và sau điều chỉnh. Ghi thời gian phản hồi, lỗi và tình trạng gửi biểu mẫu.",
                ],
            },
        ],
        steps: [
            (
                "Kiểm tra website",
                "Xem dung lượng tệp, dữ liệu và các thời điểm đông người truy cập.",
            ),
            (
                "Chọn cấu hình",
                "Thống nhất tài nguyên cùng bạn trước khi kết nối tên miền và cài website.",
            ),
            (
                "Bàn giao tài khoản",
                "Thử truy cập qua HTTPS và hướng dẫn kiểm tra dung lượng còn trống.",
            ),
        ],
        options: &[
            ("ten-mien", "Đăng ký 1 tên miền .com phổ thông năm đầu", rates::DOMAIN_COM_YEAR),
            ("di-chuyen", "Chuyển 1 website từ hosting cũ", 500_000),
            ("sao-luu", "Sao lưu hằng ngày trong 30 ngày", 300_000),
            ("theo-doi", "Theo dõi website 30 ngày và 4 lần rà soát", 500_000),
        ],
    },
    Group {
        id: "vps",
        name: "VPS",
        service: "vps",
        lead: "Cài 1 ứng dụng trên máy chủ bạn thuê.",
        question: "Ứng dụng nào sẽ chạy trên máy chủ?",
        advice: "Ứng dụng của bạn chỉ cần cài đặt ban đầu, cần cảnh báo tài nguyên hay cần cả máy chủ để chạy thử?",
        criteria: &[
            "Quy mô",
            "Cài đặt",
            "Vận hành",
        ],
        tiers: [
            Offer {
                image: "/studio/packages/servers.webp",
                goal: "Cài 1 máy chủ cho 1 website hoặc ứng dụng nội bộ.",
                headline: ["Máy chủ riêng", "cho ứng dụng."],
                focus: [
                    "1 VPS, 1 ứng dụng",
                    "Hệ điều hành và môi trường chạy",
                    "Hướng dẫn quản trị",
                ],
                handover: "1–3 ngày làm việc từ khi đủ quyền. Giao tài khoản, cấu hình và cách kiểm tra dịch vụ.",
                details: &[
                    "1 VPS cho 1 ứng dụng web. Chọn CPU, RAM và ổ đĩa theo mã nguồn và dữ liệu bạn cung cấp.",
                    "Cài hệ điều hành, môi trường chạy và 1 cơ sở dữ liệu nếu ứng dụng cần. Cấu hình tên miền và HTTPS.",
                    "Chạy thử ứng dụng, kiểm tra tài nguyên khi khởi động và xác nhận quyền quản trị cùng người phụ trách.",
                ],
            },
            Offer {
                image: "/studio/packages/network.webp",
                goal: "Cài 1 VPS, cảnh báo CPU, RAM và dung lượng ổ đĩa trong 30 ngày.",
                headline: ["Biết khi nào", "cần thêm tài nguyên."],
                focus: [
                    "1 VPS, 1 ứng dụng có tác vụ nền",
                    "3 chỉ số cảnh báo",
                    "Theo dõi 30 ngày",
                ],
                handover: "3–5 ngày làm việc để cài đặt. Giao tài khoản, bảng theo dõi, hướng dẫn xử lý cảnh báo và nhật ký 30 ngày.",
                details: &[
                    "1 VPS cho 1 ứng dụng web có cơ sở dữ liệu và tối đa 2 tác vụ nền.",
                    "Cài môi trường, HTTPS, dịch vụ chạy nền và bảng theo dõi CPU, RAM, ổ đĩa.",
                    "Đặt 3 ngưỡng cảnh báo qua 1 kênh nhận tin. Thử thông báo và rà 4 lần trong 30 ngày sau khi mở.",
                ],
            },
            Offer {
                image: "/studio/packages/infrastructure.webp",
                goal: "Tách môi trường thử và bản chính, diễn tập 1 lần quay lại bản trước.",
                headline: ["Thử bản mới", "trước khi cập nhật."],
                focus: [
                    "2 môi trường cho 1 ứng dụng",
                    "1 lần thử cập nhật và khôi phục",
                    "Theo dõi 30 ngày",
                ],
                handover: "5–7 ngày làm việc cho phần cài đặt. Giao sơ đồ, danh sách cấu hình, hướng dẫn cập nhật và quay lại bản trước.",
                details: &[
                    "1 ứng dụng với 2 môi trường độc lập, gồm bản thử và bản chính. Thống nhất tài nguyên cho từng môi trường.",
                    "Tách cấu hình, tài khoản và dữ liệu. Thiết lập quy trình đưa bản đã duyệt lên hệ thống chính và danh sách kiểm tra.",
                    "Thử cập nhật và khôi phục 1 lần trên bản thử. Theo dõi CPU, RAM và dung lượng bản chính 30 ngày sau bàn giao.",
                ],
            },
        ],
        steps: [
            (
                "Đánh giá ứng dụng",
                "Xác định hệ điều hành, tài nguyên và các dịch vụ ứng dụng đang dùng.",
            ),
            (
                "Thiết lập máy chủ",
                "Cài môi trường, phân quyền và chạy thử ứng dụng với cấu hình đã chọn.",
            ),
            (
                "Kiểm tra vận hành",
                "Thử khởi động lại dịch vụ và hướng dẫn đội kỹ thuật quản lý máy chủ.",
            ),
        ],
        options: &[
            ("di-chuyen", "Chuyển 1 ứng dụng đang chạy", 1_000_000),
            ("sao-luu", "Sao lưu ngoài máy chủ trong 30 ngày", 500_000),
            ("quan-tri", "Thêm 30 ngày quản trị máy chủ", 1_000_000),
            ("tu-dong", "Tự động triển khai cho 1 kho mã", 1_500_000),
        ],
    },
];
