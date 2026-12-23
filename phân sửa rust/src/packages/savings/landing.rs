use super::{Example, Plan, Question, Scope, WorkGroup};

pub(super) const PACKAGE: Scope = Scope {
    id: "quang-cao-landing-page",
    related: &["quang-cao", "landing-page"],
    photo: "/studio/packages/villa.webp",
    alt: "Kiến trúc và hồ bơi của biệt thự trên trang giới thiệu dịch vụ thiết kế.",
    summary: "1 trang đích tối đa 8 phần, 3 mẫu quảng cáo và 30 ngày theo dõi đăng ký.",
    headline: ["Một trang đăng ký,", "30 ngày quảng cáo."],
    intro: "ONMATE thiết kế 1 trang tối đa 8 phần và chạy 3 mẫu quảng cáo trong 30 ngày trên Google hoặc Facebook. Bạn nhận phiếu qua email và bảng theo dõi từng lịch hẹn.",
    example: Example {
        action: "Xem mẫu đăng ký tư vấn thiết kế",
        image: "/studio/packages/architect.webp",
        title: "Hẹn kiến trúc sư xem mặt bằng",
        rows: [
            ("Khách xem", "Công trình đã làm, khu vực nhận thiết kế và cách đặt lịch với kiến trúc sư."),
            ("Khách gửi", "Lô đất 8 × 20 m ở Bảo Lộc, cần thiết kế nhà hai tầng. Muốn được gọi vào chiều thứ Ba."),
            ("Đội tư vấn", "Nhận thông tin và mã quảng cáo qua email. Gọi lại, thống nhất giờ và đánh dấu đã hẹn trong bảng theo dõi."),
        ],
    },
    question: "Bạn muốn khách đăng ký việc gì?",
    follow_up: "Gửi ưu đãi, khu vực phục vụ và ngày dự kiến chạy. ONMATE sẽ đề xuất bố cục và kênh tiếp cận phù hợp.",
    faq: &[
        Question {
            title: "Khi nào nên chọn trang đích?",
            answer: "Trang đích phù hợp với một mục tiêu như đăng ký học thử hoặc hẹn tư vấn. Nếu khách cần so sánh nhiều mẫu, xem hồ sơ năng lực và tìm dự án, hãy chọn website có danh mục.",
            alternative: Some(("Xem Website & quảng cáo", "/tron-goi/tiet-kiem/website-quang-cao/")),
        },
        Question {
            title: "Trang xác nhận có tính vào 8 phần?",
            answer: "Trang chính có tối đa 8 phần nội dung. Gói đã gồm một màn hình xác nhận sau khi gửi. Bản cho điện thoại và máy tính dùng chung nội dung.",
            alternative: None,
        },
        Question {
            title: "Làm sao biết quảng cáo nào tạo lịch hẹn?",
            answer: "Mỗi mẫu có đường dẫn gắn mã riêng. ONMATE đối chiếu nguồn trên phiếu với lịch đội tư vấn đã xác nhận. Lượt bấm gọi, mở Zalo và phiếu chưa liên hệ được có cột riêng.",
            alternative: None,
        },
        Question {
            title: "Nếu chờ duyệt quảng cáo hoặc tạm dừng thì sao?",
            answer: "Ngày đầu là ngày có lượt hiển thị đầu tiên. Thời gian dựng trang, chờ duyệt và ngày tạm dừng toàn bộ chiến dịch được loại khỏi 30 ngày chạy.",
            alternative: None,
        },
    ],
    plan: &PLAN,
    preparation: "Thông tin ưu đãi, thời hạn, ảnh có quyền sử dụng, tên miền, lịch nhận hẹn, email, số điện thoại và tài khoản quảng cáo.",
    separate: "Ngân sách trả cho Google hoặc Meta, tên miền, hosting, nền tảng đặt lịch, đồng bộ CRM riêng và nhân sự gọi xác nhận.",
    terms: "Dựng trang dự kiến 5–7 ngày làm việc sau khi đủ tư liệu, cộng thời gian duyệt. Chăm sóc trang và quảng cáo cùng tính theo 30 ngày thực chạy.",
};

const PLAN: Plan = Plan {
    milestones: &[
        ("Ngày làm việc 1–2", "Xem bản đầu", "Duyệt lời mời, bố cục trên điện thoại và các trường khách cần điền."),
        ("Ngày làm việc 5–7", "Thử đăng ký", "Nhận phiếu thử, kiểm tra nguồn và duyệt 3 mẫu quảng cáo."),
        ("30 ngày thực chạy", "Đối chiếu lịch hẹn", "Mỗi tuần xem số đăng ký, lịch đã xác nhận và điều chỉnh mẫu quảng cáo."),
    ],
    groups: &[
        WorkGroup {
            title: "Nội dung và thiết kế trang đích",
            timing: "5–7 ngày làm việc",
            highlight: "1 ưu đãi, tối đa 8 phần và 2 vòng chỉnh",
            rows: &[
                ("Chọn lời mời", "1 mục tiêu", "Thống nhất nhóm khách, địa bàn, thời hạn và hành động chính như đặt lịch khảo sát hoặc nhận tư vấn."),
                ("Viết nội dung", "Tối đa 8 phần", "Chọn các phần cần thiết như ưu đãi, nhu cầu, lợi ích, hình thực tế, cách thực hiện, điều kiện, hỏi đáp và biểu mẫu. Bạn có thể đổi thứ tự trước khi dựng."),
                ("Thiết kế và chỉnh sửa", "2 vòng góp ý", "Dựng bản đầu trong 2 ngày làm việc bằng ảnh bạn cung cấp. Chốt câu chữ, bố cục và nút đăng ký trên điện thoại và máy tính."),
                ("Xuất bản trang", "1 đường dẫn", "Gắn vào tên miền hoặc tên miền phụ của bạn. Rà HTTPS, tốc độ tải ảnh, đường dẫn từ quảng cáo và phần nội dung đầu trên điện thoại."),
            ],
            acceptance: "Bạn mở được trang trên điện thoại và máy tính, đọc đúng điều kiện và đến biểu mẫu từ nút đăng ký.",
        },
        WorkGroup {
            title: "Nhận đăng ký và xác nhận lịch",
            timing: "Trước khi chạy",
            highlight: "1 biểu mẫu, 1 màn hình xác nhận và 1 bảng theo dõi",
            rows: &[
                ("Tạo biểu mẫu", "Tối đa 5 trường", "Chọn trường bắt buộc, kiểm tra số điện thoại, báo thiếu dữ liệu tại ô cần sửa. Thêm đường gọi nhanh và Zalo."),
                ("Gửi thông tin", "1 hộp thư", "Chuyển thông tin khách và nguồn chiến dịch khi có về email phụ trách. Chỉ hiện lời cảm ơn sau khi hệ thống nhận phiếu."),
                ("Theo dõi cuộc hẹn", "1 bảng dùng chung", "Bàn giao mẫu bảng theo mã phiếu, nguồn, ngày gửi, người phụ trách và trạng thái. Nhân viên cập nhật lịch đã xác nhận và lý do hủy."),
            ],
            acceptance: "Đội tư vấn nhận được một đăng ký thử, xem đúng thời gian khách đề nghị và cập nhật được kết quả gọi lại.",
        },
        super::campaign::TRACKING,
        super::campaign::ADS,
        WorkGroup {
            title: "Chăm sóc trang và bàn giao",
            timing: "Trong 30 ngày chạy",
            highlight: "4 lần kiểm tra, 2 lượt cập nhật và 1 báo cáo cuối đợt",
            rows: &[
                ("Rà hoạt động", "4 lần", "Mỗi tuần thử gửi từ điện thoại, mở Zalo, bấm gọi và kiểm tra email nhận đăng ký."),
                ("Cập nhật trang", "Tối đa 2 lượt", "Mỗi lượt chỉnh lời mời, ảnh hoặc nút đăng ký trong một phần đã có theo phản hồi của đội tư vấn."),
                ("Đối chiếu lịch", "4 lần và cuối đợt", "So số phiếu hợp lệ, số liên lạc được, số hẹn và lý do từ chối theo từng nguồn. Ghi riêng khách trùng hoặc thiếu nguồn."),
                ("Bàn giao", "1 buổi", "Giao quyền chỉnh trang, quy tắc đo lường, dữ liệu đăng ký và báo cáo. Hướng dẫn xem nguồn của phiếu và thay nội dung ưu đãi."),
            ],
            acceptance: "Bạn biết mẫu nào có lịch hẹn được xác nhận, mở được báo cáo và tự quản lý trang sau chiến dịch.",
        },
    ],
};
