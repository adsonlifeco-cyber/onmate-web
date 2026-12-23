use super::{Example, Plan, Question, Scope, WorkGroup};

pub(super) const PACKAGE: Scope = Scope {
    id: "phan-mem-theo-yeu-cau",
    related: &["phan-mem", "automation"],
    photo: "/studio/packages/developers.webp",
    alt: "Hai lập trình viên làm việc với máy tính trong văn phòng.",
    summary: "Tối đa 5 màn hình cho 1 quy trình. Có phân quyền, nhắc việc và xuất Excel.",
    headline: ["Phần mềm riêng", "cho một quy trình."],
    intro: "ONMATE dựng bản thử từ biểu mẫu bạn đang dùng. Bạn nhận ứng dụng web tối đa 5 màn hình cho 3 nhóm người dùng, 2 quy tắc nhắc việc và báo cáo Excel.",
    example: Example {
        action: "Xem quy trình duyệt đơn gia công",
        image: "/studio/packages/specifications.webp",
        title: "Duyệt đơn gia công theo bản vẽ",
        rows: [
            ("Nhân viên", "Nhập mã mẫu, vật liệu, số lượng và ngày cần giao. Gửi người phụ trách duyệt."),
            ("Người duyệt", "Kiểm tra năng lực sản xuất, duyệt hoặc trả lại kèm lý do. Nhân viên sửa trên cùng một hồ sơ."),
            ("Quản lý", "Lọc đơn trễ hẹn, xem lịch sử xử lý và xuất Excel để họp đầu ngày."),
        ],
    },
    question: "Công việc nào đang phải nhập hoặc duyệt qua nhiều bảng tính?",
    follow_up: "Mô tả người gửi, người duyệt và kết quả cần có. ONMATE sẽ phác thảo các màn hình và thống nhất tình huống nghiệm thu với bạn.",
    faq: &[
        Question {
            title: "Một màn hình được tính thế nào?",
            answer: "Một màn hình là một giao diện nghiệp vụ có nhiệm vụ riêng, như danh sách hoặc phiếu duyệt. Phiên bản điện thoại dùng chung chức năng được tính cùng màn hình. Đăng nhập và đổi mật khẩu là phần dùng chung.",
            alternative: None,
        },
        Question {
            title: "Có thể chuyển dữ liệu cũ từ Excel?",
            answer: "Gói có tệp xuất Excel và kiểm thử bằng hồ sơ mẫu. Với dữ liệu cũ, ONMATE xem trước cấu trúc cột, bản ghi trùng và số lượng để thống nhất kế hoạch chuyển riêng.",
            alternative: None,
        },
        Question {
            title: "Nếu chỉ cần quản lý khách và lịch gọi?",
            answer: "Bạn có thể triển khai CRM sẵn có cho đội tư vấn. Lập trình riêng phù hợp hơn khi có các bước duyệt, kiểm tra dữ liệu hoặc phân quyền đặc thù.",
            alternative: Some(("Xem các gói CRM", "/tron-goi/crm/")),
        },
    ],
    plan: &PLAN,
    preparation: "Biểu mẫu trống, một số hồ sơ mẫu đã ẩn thông tin riêng, quy tắc duyệt, người đại diện từng vai trò và môi trường dự kiến sử dụng.",
    separate: "Máy chủ, bản quyền bên thứ ba, chuyển dữ liệu cũ, ứng dụng di động riêng, tích hợp hệ thống khác và quy trình bổ sung.",
    terms: "Dự kiến 6–8 tuần sau khi chốt yêu cầu, cộng thời gian chờ duyệt. Phạm vi màn hình, dữ liệu và quyền bàn giao được xác nhận bằng văn bản trước khi làm.",
};

const PLAN: Plan = Plan {
    milestones: &[
        ("Tuần 1", "Thử quy trình", "Đi qua hồ sơ mẫu trên bản dựng và chốt ai được xem, sửa, duyệt."),
        ("Tuần 2–5", "Dùng thử từng phần", "Nhập phiếu, thử trả lại, nhận email nhắc việc và đối chiếu tệp Excel."),
        ("Tuần 6–8", "Nghiệm thu và vận hành", "Thử đủ các nhóm quyền, sửa lỗi, đưa lên máy chủ và hướng dẫn sử dụng."),
    ],
    groups: &[
        WorkGroup {
            title: "Khảo sát và dựng bản thử",
            timing: "Tuần 1",
            highlight: "1 quy trình, tối đa 5 màn hình và 2 vòng góp ý",
            rows: &[
                ("Khảo sát", "1 buổi", "Cùng người nhập và người duyệt đi qua một hồ sơ thực tế đã ẩn dữ liệu riêng. Ghi đầu vào, bước xử lý, ngoại lệ và kết quả cuối."),
                ("Chốt luồng xử lý", "1 sơ đồ", "Xác định trạng thái, người có quyền chuyển bước, thời hạn và cách sửa khi hồ sơ bị trả lại."),
                ("Dựng bản bấm thử", "Tối đa 5 màn hình", "Ví dụ danh sách, tạo phiếu, chi tiết, phê duyệt và báo cáo. Hai bên có thể đổi danh sách trong giới hạn trước khi lập trình."),
                ("Duyệt bản thử", "2 vòng góp ý", "Thử với dữ liệu mẫu, xác nhận bố cục, trường bắt buộc, điều kiện duyệt và danh sách tình huống phải chạy được."),
            ],
            acceptance: "Bạn thử được đường đi của một hồ sơ, duyệt danh sách màn hình, quyền và kết quả cần đạt cho từng tình huống.",
        },
        WorkGroup {
            title: "Lập trình và phân quyền",
            timing: "Tuần 2–5",
            highlight: "1 ứng dụng web, 3 nhóm quyền và lịch sử hồ sơ",
            rows: &[
                ("Nhập và tìm hồ sơ", "1 loại phiếu", "Kiểm tra dữ liệu bắt buộc, lưu nháp, gửi duyệt và lọc theo người phụ trách, trạng thái hoặc thời gian."),
                ("Cấu hình quyền", "3 nhóm", "Phân quyền xem, tạo, sửa, duyệt và xuất dữ liệu cho người nhập, người duyệt và quản lý theo bảng đã thống nhất."),
                ("Duyệt hoặc trả lại", "1 luồng duyệt", "Lưu người thực hiện, thời điểm, quyết định và lý do trả lại. Cho phép chỉnh và gửi lại trên cùng mã hồ sơ."),
                ("Tra lịch sử", "Từng hồ sơ", "Hiển thị các lần chuyển trạng thái và người phụ trách để quản lý biết công việc đang chờ ai."),
            ],
            acceptance: "Mỗi nhóm chỉ thực hiện được các thao tác đã duyệt. Hồ sơ giữ đúng mã khi bị trả lại và gửi lại.",
        },
        WorkGroup {
            title: "Nhắc hạn và báo cáo",
            timing: "Trước nghiệm thu",
            highlight: "2 quy tắc email, 1 báo cáo và 1 mẫu Excel",
            rows: &[
                ("Nhắc khi cần duyệt", "1 quy tắc", "Gửi email kèm mã phiếu và đường dẫn tới người duyệt khi hồ sơ chuyển sang trạng thái chờ."),
                ("Nhắc khi quá hạn", "1 quy tắc", "Chọn mốc thời gian, đối tượng nhận và điều kiện dừng nhắc khi phiếu đã xử lý."),
                ("Xem và xuất dữ liệu", "1 mẫu Excel", "Tổng hợp theo thời gian, người phụ trách và trạng thái. Đối chiếu dòng trong tệp xuất với bộ lọc và quyền xem trên màn hình."),
            ],
            acceptance: "Thử đủ hai email trên hộp thư mẫu và đối chiếu được số hồ sơ trong tệp xuất với danh sách đã lọc.",
        },
        WorkGroup {
            title: "Kiểm thử và bàn giao",
            timing: "Tuần 6–8",
            highlight: "2 buổi làm việc, 1 môi trường chạy và tài liệu",
            rows: &[
                ("Chạy thử cùng đội sử dụng", "Buổi 1", "Thử hồ sơ đúng, thiếu dữ liệu, sai quyền, bị trả lại và quá hạn. Ghi lỗi, người xử lý và kết quả mong đợi."),
                ("Sửa và kiểm tra lại", "1 danh sách nghiệm thu", "Sửa các lỗi so với phạm vi đã duyệt. Chạy lại tình huống liên quan và ghi nhận kết quả trước khi mở cho người dùng."),
                ("Đưa vào sử dụng", "1 môi trường", "Cài trên máy chủ đã thống nhất, tạo tài khoản quản trị, kiểm tra đăng nhập, gửi thư và xuất báo cáo."),
                ("Hướng dẫn vận hành", "Buổi 2", "Bàn giao tài liệu cho ba nhóm quyền, cách thêm người dùng, kiểm tra thông báo và đầu mối tiếp nhận lỗi."),
            ],
            acceptance: "Bạn đăng nhập trên môi trường bàn giao, xử lý trọn một hồ sơ và nhận tài liệu cùng biên bản thử theo từng vai trò.",
        },
    ],
};
