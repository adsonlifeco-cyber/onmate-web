use super::{Example, Plan, Question, Scope, WorkGroup};

pub(super) const PACKAGE: Scope = Scope {
    id: "seo-bai-viet",
    related: &["seo"],
    photo: "/studio/packages/analytics.webp",
    alt: "Màn hình laptop hiển thị biểu đồ truy cập và các nguồn vào website.",
    summary: "Tối ưu 5 trang hiện có, đăng 5 bài mới và báo cáo khách đến từ Google.",
    headline: ["5 trang được tối ưu,", "5 bài mới mỗi tháng."],
    intro: "ONMATE chọn 3 nhóm từ khóa, sửa 5 trang và đăng 5 bài mới. Mỗi tháng, bạn nhận 10 đường dẫn và báo cáo lượt tìm kiếm, lượt nhấp và phiếu liên hệ.",
    example: Example {
        action: "Xem cách chọn chủ đề và trang đích",
        image: "/studio/packages/lounge.webp",
        title: "Khách đang tìm sofa cho phòng nhỏ",
        rows: [
            ("Khách tìm", "“Sofa cho phòng khách 15 m²” và “kích thước sofa hai chỗ”."),
            ("Trang được sửa", "Thêm kích thước, ảnh thực tế và nút hỏi mẫu vào trang sofa hai chỗ."),
            ("Bài viết mới", "“Đo lối đi và chọn chiều dài sofa cho phòng 15 m²” dẫn đến các mẫu vừa kích thước."),
        ],
    },
    question: "Website và nhóm sản phẩm nào bạn muốn ưu tiên?",
    follow_up: "Gửi đường dẫn và các câu hỏi khách thường đặt. ONMATE sẽ cùng bạn chọn trang cần sửa và chủ đề tháng đầu.",
    faq: &[
        Question {
            title: "5 bài mới có tính vào 5 trang tối ưu?",
            answer: "Đây là hai phần việc riêng mỗi tháng. Bạn nhận 5 đường dẫn đã cập nhật và 5 bài viết mới. Nếu website có ít trang hơn, hai bên thống nhất danh sách trước khi bắt đầu.",
            alternative: None,
        },
        Question {
            title: "Sau tháng đầu, tôi kiểm tra được gì?",
            answer: "Bạn thấy nội dung trước và sau khi sửa, trang nào đã được Google ghi nhận, truy vấn có lượt nhấp và lượt gửi phiếu đo được. Thứ hạng và số khách còn phụ thuộc vào cạnh tranh, mùa vụ và thời gian Google cập nhật.",
            alternative: None,
        },
        Question {
            title: "Nếu tôi đã có đội viết bài?",
            answer: "Bạn có thể chọn phần rà kỹ thuật, lập bản đồ từ khóa hoặc tối ưu trang hiện có. Đội nội dung của bạn tiếp tục viết theo danh sách đã thống nhất.",
            alternative: Some(("Xem các gói SEO", "/tron-goi/seo/")),
        },
    ],
    plan: &PLAN,
    preparation: "Quyền chỉnh website, Search Console, GA4 và GTM, ảnh sản phẩm, thông số đã xác nhận và người duyệt chuyên môn.",
    separate: "Lập trình lại website, chụp ảnh, đăng báo, quản trị Fanpage và chạy quảng cáo.",
    terms: "Mỗi chu kỳ áp dụng cho 1 website tiếng Việt. Chốt danh sách 5 trang và 5 bài đầu tháng. Lịch đăng phụ thuộc thời điểm bạn duyệt thông số.",
};

const PLAN: Plan = Plan {
    milestones: &[
        ("Tuần 1", "Chọn trang và chủ đề", "Xem dữ liệu tìm kiếm, duyệt 5 trang cần sửa và đề cương cho 5 bài mới."),
        ("Tuần 2–4", "Sửa trang và đăng bài", "Duyệt từng đợt, kiểm tra liên kết và thử gửi yêu cầu từ trang ưu tiên."),
        ("Cuối tháng", "Xem kết quả tìm kiếm", "Đọc báo cáo theo từng trang và chọn nhóm nhu cầu của tháng sau."),
    ],
    groups: &[
        WorkGroup {
            title: "Rà website và nhu cầu tìm kiếm",
            timing: "Tuần đầu",
            highlight: "1 website, 3 nhóm nhu cầu và 1 kế hoạch tháng",
            rows: &[
                ("Rà kỹ thuật", "Tháng đầu", "Kiểm tra sơ đồ website, robots.txt, liên kết hỏng và khả năng Google truy cập các trang cần làm. Ghi rõ lỗi cần người lập trình xử lý."),
                ("Đọc dữ liệu sẵn có", "1 lần mỗi tháng", "Xem truy vấn, lượt hiển thị và lượt nhấp trên Search Console. Với web mới, ghi mốc ban đầu và dùng câu hỏi của đội bán hàng để chọn chủ đề."),
                ("Ghép từ khóa với trang", "3 nhóm nhu cầu", "Chia nhu cầu tìm hiểu, so sánh và liên hệ. Chọn một trang chính cho mỗi cụm tìm kiếm để tránh viết nhiều bài trùng ý."),
                ("Chốt lịch", "1 kế hoạch", "Ghi đường dẫn ưu tiên, vấn đề cần sửa, chủ đề bài mới, ngày duyệt và người phụ trách."),
            ],
            acceptance: "Bạn có danh sách 5 trang cần sửa, 5 chủ đề mới cùng mục đích của từng trang và lịch duyệt.",
        },
        WorkGroup {
            title: "Tối ưu trang đang có",
            timing: "Hằng tháng",
            highlight: "5 trang dịch vụ, sản phẩm hoặc bài đã đăng",
            rows: &[
                ("Chỉnh nội dung chính", "5 trang", "Rà tiêu đề, mô tả, đề mục và phần trả lời câu hỏi chính. Bổ sung quy cách, điều kiện hoặc ảnh bạn cung cấp."),
                ("Rà hình ảnh", "Trên 5 trang", "Tối ưu dung lượng và mô tả hình mang thông tin. Kiểm tra ảnh, bảng thông số và nút liên hệ trên điện thoại."),
                ("Dẫn khách tới bước tiếp theo", "5 đường dẫn", "Gắn liên kết tới mẫu liên quan, kiểm tra đường tới biểu mẫu hoặc số liên hệ và sửa liên kết hỏng trong nội dung được giao."),
            ],
            acceptance: "Bạn mở được 5 trang, xem phần thay đổi trong nhật ký và đi từ mỗi trang tới nơi liên hệ phù hợp.",
        },
        WorkGroup {
            title: "Viết và đăng bài chuẩn SEO",
            timing: "Hằng tháng",
            highlight: "5 bài mới, 5 ảnh bìa và 1 lượt chỉnh mỗi bài",
            rows: &[
                ("Lập đề cương", "5 đề cương", "Chốt câu hỏi của khách, các ý cần giải thích, nguồn thông số và sản phẩm sẽ giới thiệu trong bài."),
                ("Soạn bài", "5 bài", "Viết theo tư liệu thật, bổ sung ví dụ sử dụng và câu trả lời cụ thể. Bạn duyệt thông tin chuyên môn và gửi một lượt góp ý mỗi bài."),
                ("Trình bày và đăng", "1 ảnh bìa mỗi bài", "Chọn ảnh từ tư liệu có sẵn. Đặt tiêu đề, mô tả, đường dẫn, liên kết nội bộ và nút liên hệ phù hợp. Kiểm tra bản đăng trên điện thoại."),
            ],
            acceptance: "Bàn giao 5 đường dẫn bài mới đã duyệt, kèm chủ đề và trang dịch vụ hoặc sản phẩm được liên kết.",
        },
        WorkGroup {
            title: "Đo tìm kiếm và liên hệ",
            timing: "Đầu kỳ và cuối tháng",
            highlight: "Search Console, GA4 và 1 báo cáo theo trang",
            rows: &[
                ("Kiểm tra nguồn đo", "1 tên miền", "Rà Search Console và GA4. Qua GTM, kiểm tra sự kiện generate_lead khi gửi phiếu thành công, click_call và click_zalo nếu trang có các nút này. Thử trong DebugView."),
                ("Báo cáo tìm kiếm", "1 lần mỗi tháng", "Tách lượt hiển thị, nhấp, tỷ lệ nhấp và vị trí trung bình theo truy vấn và trang. Đánh dấu trang mới hoặc chưa đủ dữ liệu để so sánh."),
                ("Đối chiếu liên hệ", "1 lần mỗi tháng", "Xem phiên tìm kiếm tự nhiên vào từng trang trong GA4. Tách lượt gửi thành công khỏi lượt bấm gọi và Zalo. Đối chiếu với khách đã xác nhận nếu bạn có dữ liệu."),
                ("Chọn việc tiếp theo", "1 danh sách ưu tiên", "Đánh dấu trang có hiển thị nhưng ít nhấp, bài có người đọc nhưng ít liên hệ và đề xuất thay đổi cho kỳ sau."),
            ],
            acceptance: "Bạn tra được số liệu từng trang, khoảng thời gian so sánh, các phần thiếu dữ liệu và đề xuất cho tháng tiếp theo.",
        },
    ],
};
