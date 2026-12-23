//! The brochure, scope table and downloadable spreadsheet share this plan.
use super::{Example, Plan, Question, Scope, WorkGroup};

pub(super) const PACKAGE: Scope = Scope {
    id: "dong-hanh-cung-xuong",
    related: &["tu-van-chien-luoc", "crm"],
    photo: "/studio/packages/workshop.webp",
    alt: "Thợ mộc đeo kính bảo hộ đang gia công gỗ trong xưởng.",
    summary: "Website, CRM, 10 bài SEO, 16 bài Fanpage và 60 ngày quảng cáo cho xưởng.",
    headline: ["Tìm khách đặt hàng", "cho xưởng sản xuất."],
    intro: "Trong 30 ngày đầu, ONMATE làm website và nối phiếu báo giá với CRM. Trong 60 ngày tiếp theo, chúng tôi đăng 10 bài SEO, 16 bài Fanpage và chạy quảng cáo trên 1 kênh.",
    example: Example {
        action: "Xem mẫu phiếu hỏi giá",
        image: "/studio/packages/wood-chair.webp",
        title: "Đặt 40 ghế cho nhà hàng",
        rows: [
            ("Khách cần", "40 ghế GS01, gỗ sồi màu nâu. Giao tại Đà Lạt trước 15/06."),
            ("Khách đến từ", "Quảng cáo Google dẫn đến trang ghế nhà hàng. Đơn đạt mức tối thiểu 10 ghế của mẫu này."),
            ("Xưởng xử lý", "Lan xác nhận màu gỗ và lịch sản xuất. Hệ thống nhắc Lan gửi báo giá lúc 15 giờ."),
        ],
    },
    question: "Xưởng sản xuất mặt hàng gì và nhận đơn từ bao nhiêu sản phẩm?",
    follow_up: "ONMATE cùng xưởng chọn dòng sản phẩm ưu tiên, địa bàn và cách gửi yêu cầu cho nhân viên bán hàng.",
    faq: &[
        Question {
            title: "Xưởng đã có website hoặc Fanpage thì sao?",
            answer: "ONMATE kiểm tra trang sản phẩm, biểu mẫu và quyền quản trị cùng xưởng. Phần dùng được sẽ được giữ lại. Hai bên chốt danh sách cần bổ sung trước khi làm.",
            alternative: Some(("Chọn dịch vụ riêng lẻ", "/tron-goi/#rieng-le")),
        },
        Question {
            title: "Thế nào là một yêu cầu phù hợp?",
            answer: "Nhân viên xưởng liên hệ được với khách và xác nhận đúng sản phẩm, đủ số lượng tối thiểu, giao được đúng nơi và đúng hạn. Yêu cầu trùng, sai số hoặc ngoài khả năng nhận đơn được ghi riêng.",
            alternative: None,
        },
        Question {
            title: "60 ngày quảng cáo tính từ khi nào?",
            answer: "Ngày đầu tiên có lượt hiển thị được tính là ngày chạy thứ nhất. Thời gian làm website, chờ nền tảng duyệt và những ngày tạm dừng toàn bộ chiến dịch được loại khỏi 60 ngày. Báo cáo có ghi mốc bắt đầu và các ngày tạm dừng.",
            alternative: None,
        },
        Question {
            title: "ONMATE có trực tin nhắn và chốt đơn không?",
            answer: "Nhân viên xưởng trực điện thoại, Zalo và Fanpage, kiểm tra lịch sản xuất, báo giá và chốt đơn. ONMATE thiết lập nơi nhận yêu cầu, người phụ trách và lịch nhắc gọi lại.",
            alternative: Some(("Xem dịch vụ quản lý khách hàng", "/tron-goi/crm/")),
        },
        Question {
            title: "Sau 90 ngày, xưởng tiếp tục dùng được những gì?",
            answer: "Xưởng giữ website, bài đã đăng, tài khoản quảng cáo và dữ liệu khách hàng. Xưởng có thể tự vận hành hoặc thuê tiếp từng phần. Tên miền, hosting và phần mềm cần được gia hạn theo nhà cung cấp.",
            alternative: None,
        },
    ],
    plan: &PLAN,
    preparation: "Danh sách mẫu kèm ảnh và thông số, ảnh xưởng hoặc công trình, điều kiện nhận đơn và người duyệt nội dung. Nếu đã có tài khoản, xưởng cấp quyền làm việc cho ONMATE.",
    separate: "Tên miền, hosting, tiền trả cho Google hoặc Meta, bản quyền CRM, quay chụp tại xưởng và lập trình riêng.",
    terms: "Dự kiến 90 ngày từ khi nhận đủ tư liệu, cộng thời gian chờ duyệt. Chăm sóc web tính từ ngày mở trang. Đợt quảng cáo kết thúc khi đủ 60 ngày thực chạy.",
};

const PLAN: Plan = Plan {
    milestones: &[
        ("Ngày 1–30", "Mở website nhận báo giá", "Xưởng duyệt danh mục, gửi thử yêu cầu và kiểm tra người nhận trước khi chạy quảng cáo."),
        ("Ngày 31–60", "Tiếp cận khách đặt theo lô", "Đăng 5 bài SEO và 8 bài Fanpage. Chạy quảng cáo trên Google hoặc Facebook, rà từng yêu cầu mỗi tuần."),
        ("Ngày 61–90", "Điều chỉnh theo đơn thực tế", "Đăng thêm 5 bài SEO và 8 bài Fanpage. Ưu tiên mẫu có khách phù hợp, bàn giao dữ liệu và tài khoản."),
    ],
    groups: &[
        WorkGroup {
            title: "Khách hàng và điều kiện nhận đơn",
            timing: "Ngày 1–7",
            highlight: "2 nhóm khách ưu tiên, so sánh 3 đối thủ",
            rows: &[
                ("Khảo sát năng lực xưởng", "1 buổi", "Cùng chủ xưởng và nhân viên bán hàng ghi rõ vật liệu, công suất, số lượng tối thiểu và thời gian làm hàng."),
                ("Chọn nhóm khách", "2 nhóm ưu tiên", "Xác định điều mỗi nhóm cần để đặt hàng, như báo giá theo bản vẽ cho nhà thầu và bảng giá theo lô cho đại lý."),
                ("So sánh xưởng cùng ngành", "3 đối thủ", "Đối chiếu cách họ giới thiệu mẫu, công trình đã làm và điều kiện đặt hàng để chọn điểm cần làm rõ trên website."),
                ("Lập kế hoạch triển khai", "1 kế hoạch 90 ngày", "Chốt dòng sản phẩm, địa bàn, kênh quảng cáo, mức chi và người duyệt ở từng mốc."),
            ],
            acceptance: "Xưởng có bảng điều kiện nhận đơn để nhân viên phân biệt khách phù hợp với yêu cầu cần từ chối.",
        },
        WorkGroup {
            title: "Website và danh mục sản phẩm",
            timing: "Ngày 8–30",
            highlight: "Tối đa 6 mẫu trang, 30 sản phẩm và 5 ảnh bìa",
            rows: &[
                ("Thiết kế và lập trình", "Tối đa 6 mẫu trang", "Trang chủ, năng lực xưởng, danh mục, chi tiết sản phẩm, công trình và liên hệ. Duyệt 2 vòng giao diện trên điện thoại và máy tính. Các sản phẩm và bài SEO đăng theo mẫu dùng chung, tính riêng với 6 mẫu trang."),
                ("Giới thiệu năng lực", "1 hồ sơ trên web", "Sắp xếp ảnh nhà xưởng, máy móc, vật liệu, quy trình kiểm hàng và công trình từ tư liệu xưởng duyệt."),
                ("Nhập danh mục", "Tối đa 30 mẫu", "Mỗi mẫu có mã, ảnh, kích thước, chất liệu, lựa chọn gia công, mức đặt tối thiểu và nút hỏi giá."),
                ("Thiết kế ảnh bìa", "5 ảnh", "Chọn và xử lý ảnh xưởng cung cấp cho trang chủ và các nhóm sản phẩm, kiểm tra vùng ảnh trên di động."),
                ("Cài cách liên hệ", "Gọi và Zalo", "Gắn số phụ trách cạnh từng mẫu, kiểm tra nút gọi và đường dẫn đến đúng tài khoản Zalo."),
            ],
            acceptance: "Trên điện thoại, xưởng tìm được một mã mẫu, xem đủ thông số và mở đúng phiếu hỏi giá của mẫu đó.",
        },
        WorkGroup {
            title: "Biểu mẫu và theo dõi báo giá",
            timing: "Ngày 8–30",
            highlight: "1 biểu mẫu gắn với hệ thống quản lý khách hàng (CRM)",
            rows: &[
                ("Tạo phiếu hỏi giá", "1 biểu mẫu", "Điền sẵn mã mẫu. Khách nhập tên, số điện thoại, quy cách, số lượng, nơi giao và ngày cần hàng."),
                ("Chuyển yêu cầu cho nhân viên", "1 kết nối CRM", "Đưa phiếu từ website vào CRM bằng kết nối có sẵn. Lưu nguồn khách khi xác định được và giao cho người phụ trách."),
                ("Thiết lập các bước xử lý", "5 trạng thái", "Mới nhận, đang tư vấn, đã báo giá, đã đặt hàng hoặc dừng theo dõi. Nhân viên đặt lịch gọi lại hoặc ghi lý do dừng."),
                ("Kiểm tra luồng nhận khách", "3 tình huống", "Thử một phiếu hợp lệ, một phiếu thiếu số điện thoại và một lần bấm gửi lặp. Đối chiếu từng trường trên CRM."),
            ],
            acceptance: "Một phiếu hợp lệ tạo đúng một hồ sơ. Nhân viên mở được mã mẫu, hạn giao và lịch gọi lại.",
        },
        WorkGroup {
            title: "Google Maps và tìm kiếm",
            timing: "Ngày 8–30",
            highlight: "1 hồ sơ địa điểm, kết nối Search Console và sơ đồ web",
            rows: &[
                ("Kiểm tra trang sản phẩm", "1 website", "Rà liên kết lỗi, tiêu đề trùng và các trang bị chặn tìm kiếm. Tạo sơ đồ trang và kiểm tra tệp robots.txt."),
                ("Kết nối Search Console", "1 tên miền", "Hỗ trợ xưởng xác minh quyền sở hữu, gửi sơ đồ trang và kiểm tra khả năng truy cập các trang mẫu."),
                ("Cập nhật Google Maps", "1 địa điểm đủ điều kiện", "Hướng dẫn tạo hoặc cập nhật hồ sơ, tên xưởng, địa chỉ, giờ làm, số gọi và ảnh. Xưởng thực hiện bước xác minh theo yêu cầu của Google."),
                ("Nối hồ sơ với website", "1 đường dẫn", "Gắn đường dẫn từ hồ sơ doanh nghiệp về trang phù hợp, thêm mã nhận diện nguồn khi có quyền chỉnh sửa. Ghi lại trạng thái chờ xác minh nếu có."),
            ],
            acceptance: "Xưởng xem được trạng thái xác minh địa điểm, sơ đồ website đã gửi và danh sách trang cần xử lý.",
        },
        super::campaign::TRACKING,
        WorkGroup {
            title: "Chăm sóc website",
            timing: "60 ngày sau khi mở web",
            highlight: "8 lần kiểm tra và tối đa 8 lượt cập nhật",
            rows: &[
                ("Thử nhận yêu cầu", "8 lần", "Mỗi tuần gửi thử phiếu từ một mẫu, kiểm tra số gọi, Zalo, nơi nhận trên CRM và loại phiếu thử khỏi báo cáo."),
                ("Rà hoạt động", "8 lần", "Kiểm tra liên kết lỗi, ảnh hỏng và tình trạng sao lưu nếu xưởng cấp quyền hosting. Ghi lại vấn đề và hướng xử lý."),
                ("Cập nhật sản phẩm", "Tối đa 8 lượt", "Mỗi lượt thay ảnh, thông số hoặc điều kiện đặt hàng trên một trang hiện có từ tư liệu xưởng gửi."),
            ],
            acceptance: "Xưởng nhận nhật ký theo ngày, liên kết từng trang được chỉnh và kết quả kiểm tra luồng nhận phiếu.",
        },
        WorkGroup {
            title: "SEO và bài viết chuyên môn",
            timing: "Ngày 31–90",
            highlight: "10 bài trên website, mỗi tháng 5 bài",
            rows: &[
                ("Lập bản đồ từ khóa", "3 nhóm nhu cầu", "Ghép cụm tìm kiếm về mẫu, gia công và đặt sỉ với trang sản phẩm hoặc bài viết phù hợp."),
                ("Lên đề cương với xưởng", "10 chủ đề", "Dùng câu hỏi thực tế khi báo giá, chẳng hạn “Đặt 40 ghế nhà hàng nên chọn loại gỗ và lớp phủ nào?”"),
                ("Viết và đăng bài", "5 bài mỗi tháng", "Mỗi bài dùng thông số đã xác nhận, 1 ảnh bìa từ tư liệu xưởng, 1 lượt chỉnh và liên kết tới mẫu liên quan. Xưởng duyệt trước khi đăng."),
                ("Tối ưu đường đến báo giá", "10 bài đã đăng", "Chỉnh tiêu đề, mô tả và liên kết nội bộ. Kiểm tra đường từ mỗi bài đến đúng sản phẩm và phiếu hỏi giá."),
            ],
            acceptance: "Xưởng nhận danh sách 10 đường dẫn, chủ đề từng bài và trang sản phẩm mà khách có thể mở để hỏi giá.",
        },
        WorkGroup {
            title: "Chăm sóc Fanpage",
            timing: "Ngày 31–90",
            highlight: "16 bài kèm 16 hình từ tư liệu của xưởng",
            rows: &[
                ("Rà soát trang", "1 Fanpage", "Tạo mới hoặc cập nhật phần giới thiệu, địa chỉ, số điện thoại, liên kết website và nút liên hệ."),
                ("Lên lịch nội dung", "2 lịch tháng", "Chia lịch theo mẫu mới, vật liệu, cách gia công và công trình đã giao. Gửi xưởng duyệt trước khi đăng."),
                ("Viết và minh họa", "8 bài và 8 hình/tháng", "Mỗi bài dùng một ảnh xưởng cung cấp, nêu quy cách nhận làm và cách gửi yêu cầu theo mẫu."),
                ("Đăng và đối chiếu", "16 bài trong 2 tháng", "Đăng theo lịch, lưu liên kết từng bài và hỏi đội bán hàng xem chủ đề nào khiến khách nhắn hỏi giá."),
            ],
            acceptance: "Xưởng đối chiếu được từng bài với lịch đã duyệt và mở được 16 bài trên Fanpage.",
        },
        WorkGroup {
            title: "Quảng cáo tìm khách đặt hàng",
            timing: "Ngày 31–90",
            highlight: "60 ngày trên Google hoặc Facebook, thử 3 mẫu",
            rows: &[
                ("Chọn kênh và địa bàn", "1 kênh", "Dùng Google khi khách tìm nơi gia công cụ thể, hoặc Facebook khi cần cho khách xem mẫu thực tế. Chỉ nhắm khu vực xưởng nhận giao."),
                ("Chuẩn bị quảng cáo", "3 mẫu thử", "Thử ba thông điệp về quy cách, năng lực và đơn đã làm. Mỗi mẫu nêu số lượng tối thiểu và dẫn về đúng trang."),
                ("Đo nguồn yêu cầu", "1 lần cài đặt", "Gắn mã UTM từng mẫu. Qua GTM và GA4, đo phiếu gửi thành công, tách lượt bấm gọi và mở Zalo. Nhập chuyển đổi vào Google Ads hoặc kiểm tra sự kiện Lead trên Meta Pixel."),
                ("Kiểm tra trước khi chi", "1 lần trước khi chạy", "Xưởng duyệt mẫu và hạn mức chi. ONMATE kiểm tra liên kết, mã nhận diện chiến dịch và lượt gửi phiếu thành công."),
                ("Vận hành chiến dịch", "60 ngày thực chạy", "Thiết lập 1 chiến dịch, tối đa 2 nhóm. Theo dõi mức chi trên tài khoản của xưởng. Loại truy vấn sai nhu cầu trên Google hoặc điều chỉnh đối tượng và mẫu trên Facebook."),
                ("Đối soát với xưởng", "8 lần và cuối đợt", "Mỗi 7 ngày chạy và ngày thứ 60, so mẫu quảng cáo với phiếu thực nhận, lý do từ chối và số báo giá đã gửi. Chuyển ngân sách trong giới hạn xưởng duyệt."),
            ],
            acceptance: "Xưởng xem được số tiền đã chi, mẫu đang chạy, số yêu cầu phù hợp và các thay đổi của từng tuần.",
        },
        WorkGroup {
            title: "Báo cáo và bàn giao cho xưởng",
            timing: "Ngày 30–90",
            highlight: "Báo cáo theo nguồn khách, dữ liệu và quyền quản trị",
            rows: &[
                ("Báo cáo chất lượng yêu cầu", "Mỗi tuần chạy quảng cáo", "Tách số khách hỏi, số đủ điều kiện, số đã báo giá và đơn xưởng xác nhận. Tính chi phí quảng cáo cho mỗi yêu cầu phù hợp khi có dữ liệu."),
                ("Rà soát tiến độ", "Ngày 30, 60 và 90", "Lần lượt kiểm tra website, chất lượng khách và kết quả cả đợt. Chốt việc cần sửa hoặc tiếp tục sau mỗi mốc."),
                ("Bàn giao tài khoản và dữ liệu", "1 bộ hồ sơ", "Kiểm tra quyền quản trị website, Fanpage, quảng cáo, công cụ đo lường và CRM. Giao danh sách bài, ảnh và tệp khách kèm trạng thái."),
                ("Hướng dẫn nhân viên", "1 buổi", "Thực hành thêm mẫu, tiếp nhận phiếu, đổi người phụ trách, hẹn gọi, xuất báo cáo và tìm đơn còn chờ phản hồi."),
            ],
            acceptance: "Nhân viên xưởng tự cập nhật được sản phẩm và xuất danh sách khách đang chờ báo giá kèm người phụ trách.",
        },
    ],
};
