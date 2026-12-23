use super::{Example, Plan, Question, Scope, WorkGroup};

pub(super) const PACKAGE: Scope = Scope {
    id: "content-video",
    related: &["content-marketing", "social-media"],
    photo: "/studio/packages/camera.webp",
    alt: "Các đoạn hình và âm thanh trên màn hình dựng video.",
    summary: "12 bài kèm ảnh và 4 video dọc. ONMATE đăng đủ 16 nội dung lên Fanpage.",
    headline: ["12 bài viết,", "4 video trong 4 tuần."],
    intro: "Bạn gửi ảnh và video gốc. ONMATE viết 12 bài, thiết kế 12 ảnh và dựng 4 video có phụ đề. Sau 4 tuần, bạn nhận tệp thành phẩm, 16 đường dẫn và báo cáo tương tác.",
    example: Example {
        action: "Xem lịch đăng mẫu trong một tuần",
        image: "/studio/packages/backpack.webp",
        title: "Một tuần giới thiệu ba lô đi làm",
        rows: [
            ("Thứ Hai và thứ Tư", "Bài giới thiệu các ngăn đựng. Bài tiếp theo chỉ cách đo laptop để chọn cỡ ba lô."),
            ("Thứ Sáu", "Video 30 giây xếp máy tính, sổ và bình nước, có phụ đề và ảnh bìa."),
            ("Chủ nhật", "Bài giải đáp về vải và cách vệ sinh. Mời khách gửi kích thước máy để được tư vấn."),
        ],
    },
    question: "Bạn muốn giới thiệu dòng sản phẩm nào trong tháng tới?",
    follow_up: "Gửi Fanpage và một vài tư liệu sẵn có. ONMATE sẽ xem phần nào dùng được và đề xuất lịch đăng đầu tiên.",
    faq: &[
        Question {
            title: "Nếu chỉ cần người viết nội dung?",
            answer: "Chọn gói Content riêng để nhận lịch và bản thảo mỗi tuần. Đội bạn phụ trách hình ảnh và đăng bài.",
            alternative: Some(("Xem gói Content riêng", "/tron-goi/content-marketing/")),
        },
        Question {
            title: "4 video đã nằm trong 12 bài chưa?",
            answer: "Mỗi 4 tuần có 16 nội dung riêng trên 1 Fanpage. Gồm 12 bài kèm ảnh và 4 video có ảnh bìa, phụ đề và lời giới thiệu riêng.",
            alternative: None,
        },
        Question {
            title: "Chưa có cảnh quay thì làm thế nào?",
            answer: "ONMATE gửi danh sách góc quay theo từng kịch bản để bạn quay dọc bằng điện thoại. Nếu cần ê-kíp đến địa điểm, hai bên thống nhất riêng lịch và phạm vi quay.",
            alternative: None,
        },
        Question {
            title: "Ai phản hồi khách hỏi qua tin nhắn?",
            answer: "Đội của bạn trả lời, xác nhận nhu cầu và ghi nhận đơn. Nếu cần phân loại bình luận hoặc chuyển tin nhắn cho nhân viên, bạn có thể chọn thêm quản trị mạng xã hội.",
            alternative: Some(("Xem gói mạng xã hội", "/tron-goi/social-media/")),
        },
    ],
    plan: &PLAN,
    preparation: "Quyền đăng và xem thống kê Fanpage, bộ nhận diện, thông tin sản phẩm, ảnh gốc, video dọc có quyền sử dụng và người duyệt.",
    separate: "Quay chụp tại địa điểm, thuê người mẫu, lồng tiếng chuyên nghiệp, trực tin nhắn, đăng kênh khác và quảng cáo.",
    terms: "Một chu kỳ gồm 4 tuần đăng theo lịch đã duyệt. Tính từ tuần lên bài đầu tiên. Mỗi bài và video có 1 lượt chỉnh theo nội dung đã chốt.",
};

const PLAN: Plan = Plan {
    milestones: &[
        ("Trước tuần đăng", "Duyệt lịch và tư liệu", "Chốt 4 chủ đề tuần, lịch gửi bản nháp và các cảnh cần quay thêm."),
        ("Tuần 1–4", "Đăng trên Fanpage", "Mỗi tuần 3 bài kèm ảnh và 1 video ngắn sau khi bạn duyệt."),
        ("Cuối kỳ", "Chọn chủ đề tiếp theo", "So kết quả giữa các nội dung và ghi lại câu hỏi khách gửi về."),
    ],
    groups: &[
        WorkGroup {
            title: "Kế hoạch nội dung",
            timing: "Trước tuần đăng",
            highlight: "1 Fanpage, 4 chủ đề tuần và 16 lịch đăng",
            rows: &[
                ("Rà Fanpage", "1 lần đầu kỳ", "Xem bài đã đăng, phản hồi của khách và sản phẩm ưu tiên. Thống nhất giọng viết, cách gọi sản phẩm và địa chỉ nhận tin."),
                ("Chọn câu chuyện", "4 chủ đề", "Phân bổ bài giới thiệu, cách dùng, so sánh và giải đáp. Ghi rõ điều người xem nên làm sau mỗi nội dung."),
                ("Gửi lịch duyệt", "1 lịch 4 tuần", "Mỗi dòng có chủ đề, loại nội dung, ảnh hoặc cảnh quay cần có, ngày gửi nháp và ngày dự kiến đăng."),
            ],
            acceptance: "Bạn có lịch đủ 12 bài, 4 video và danh sách tư liệu cần bổ sung trước ngày sản xuất.",
        },
        WorkGroup {
            title: "Bài viết và ảnh Fanpage",
            timing: "3 bài mỗi tuần",
            highlight: "12 bài, 12 hình và 1 lượt chỉnh mỗi bài",
            rows: &[
                ("Viết nội dung", "12 bài", "Mỗi bài tập trung vào một câu hỏi hoặc lợi ích cụ thể, nêu thông tin đã được xác nhận và cách liên hệ."),
                ("Thiết kế ảnh", "1 ảnh mỗi bài", "Chọn ảnh bạn cung cấp, căn khung theo vị trí hiển thị, chỉnh màu và thêm thông tin nhận diện ở kích thước đọc được trên điện thoại."),
                ("Duyệt theo tuần", "4 đợt", "Gửi chữ và ảnh cùng nhau, nhận góp ý tập trung từng bài, chỉnh một lượt rồi chốt ngày đăng."),
            ],
            acceptance: "Bạn nhận đủ nội dung và ảnh tương ứng trong lịch, đối chiếu được phiên bản đã duyệt với bài đăng.",
        },
        WorkGroup {
            title: "Dựng video ngắn",
            timing: "1 video mỗi tuần",
            highlight: "4 video dọc 15–45 giây, 4 ảnh bìa và phụ đề",
            rows: &[
                ("Soạn kịch bản", "4 kịch bản", "Mỗi video có câu mở đầu, các cảnh minh họa, chữ hiện trên hình và lời mời khách liên hệ. Chỉ rõ góc quay để bạn tự ghi hình."),
                ("Dựng từ tư liệu gốc", "4 tệp MP4 dọc 9:16", "Cắt ghép, chỉnh âm lượng và màu, chèn phụ đề tiếng Việt. Giữ chữ và chi tiết sản phẩm trong vùng dễ nhìn."),
                ("Hoàn thiện", "1 lượt chỉnh mỗi video", "Duyệt bản dựng, sửa theo góp ý và xuất tệp kèm ảnh bìa cùng lời giới thiệu cho từng video."),
            ],
            acceptance: "Mở được 4 video trên điện thoại, đọc được phụ đề khi tắt tiếng và thấy đúng hình bìa đã duyệt.",
        },
        WorkGroup {
            title: "Đăng bài và xem phản hồi",
            timing: "Trong 4 tuần",
            highlight: "16 đường dẫn, tệp đã xuất và 1 báo cáo",
            rows: &[
                ("Đăng theo lịch", "16 nội dung", "Lên lịch trên 1 Fanpage, rà ảnh, lời giới thiệu và liên kết sau khi đăng. Gắn mã UTM cho đường dẫn về web nếu có."),
                ("Đọc thống kê", "1 báo cáo cuối kỳ", "Tổng hợp lượt tiếp cận, tương tác và thời gian xem video theo dữ liệu Fanpage. Tách phản hồi hỏi hàng được đội của bạn xác nhận."),
                ("Bàn giao", "1 thư mục", "Giao bài viết, ảnh đã xuất, video, đường dẫn và danh sách chủ đề nên tiếp tục hoặc điều chỉnh."),
            ],
            acceptance: "Bạn mở được từng nội dung từ lịch và biết câu hỏi nào nên đưa vào kế hoạch tháng sau.",
        },
    ],
};
