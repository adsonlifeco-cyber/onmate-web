//! Website launch and its first advertising cycle. The landing page and workshop
//! packages use the same definition of a successful submission.
use super::{Example, Plan, Question, Scope, WorkGroup};

pub(super) const PACKAGE: Scope = Scope {
    id: "website-quang-cao",
    related: &["website"],
    photo: "/studio/packages/reading-chair.webp",
    alt: "Ghế thư giãn màu vàng trong căn phòng có đèn đọc sách.",
    summary: "Tối đa 8 trang, 4 bài SEO, .com và hosting năm đầu. Quảng cáo 30 ngày trên 1 kênh.",
    headline: ["Website theo yêu cầu", "kèm 30 ngày quảng cáo."],
    intro: "Tối đa 8 trang, 30 sản phẩm và 4 bài SEO. Gồm tên miền .com và hosting 6 GB năm đầu, 30 ngày chăm sóc web và 30 ngày chạy Google hoặc Facebook.",
    example: Example {
        action: "Xem phiếu khách gửi từ website",
        image: "/studio/packages/customer-team.webp",
        title: "Phiếu hỏi giá ghế GT01",
        rows: [
            ("Yêu cầu", "12 ghế bành bọc vải vàng, chân gỗ. Giao cho khách sạn tại Đà Lạt trong tháng 6."),
            ("Nguồn khách", "Google Ads · Mẫu số 2 · Trang ghế thư giãn."),
            ("Email gửi cho xưởng", "Phiếu GT01-012 kèm tên và số điện thoại của khách để xác nhận ngày giao."),
        ],
    },
    question: "Bạn có bao nhiêu sản phẩm và muốn quảng cáo ở khu vực nào?",
    follow_up: "ONMATE sẽ cùng bạn chọn các trang cần làm, kiểm tra tư liệu và chốt ngày bắt đầu chạy quảng cáo.",
    faq: &[
        Question {
            title: "Tên miền và hosting đã nằm trong gói chưa?",
            answer: "Gói gồm đăng ký mới 1 tên miền .com phổ thông còn trống và hosting 6 GB cho 12 tháng đầu. Bạn đứng tên và nhận quyền quản lý. Từ năm thứ hai, bạn gia hạn theo bảng giá nhà cung cấp.",
            alternative: None,
        },
        Question {
            title: "Tôi đã có tên miền hoặc hosting thì sao?",
            answer: "ONMATE kiểm tra quyền sử dụng, dung lượng và khả năng chạy website. Nếu dùng lại được, chúng tôi bỏ khoản mua mới tương ứng và gửi bạn dự toán cập nhật trước khi làm.",
            alternative: None,
        },
        Question {
            title: "30 sản phẩm và 4 bài SEO có tính vào giới hạn 8 trang?",
            answer: "8 trang là các trang thiết kế riêng trong sơ đồ đã duyệt. Tối đa 30 sản phẩm và 4 bài SEO được đăng theo mẫu dùng chung. Sau bàn giao, bạn có thể tự thêm sản phẩm và bài viết.",
            alternative: None,
        },
        Question {
            title: "Thời gian dựng web có trừ vào 30 ngày quảng cáo?",
            answer: "Thời gian chạy tính từ ngày quảng cáo bắt đầu hiển thị. Những ngày chuẩn bị website, chờ duyệt hoặc tạm dừng toàn bộ chiến dịch được tách riêng.",
            alternative: None,
        },
        Question {
            title: "Đã có website và chỉ cần chạy quảng cáo?",
            answer: "ONMATE xem trang sản phẩm, gửi thử phiếu và kiểm tra cách ghi nhận nguồn. Nếu website đáp ứng được, bạn có thể chọn riêng dịch vụ quảng cáo.",
            alternative: Some(("Xem gói quảng cáo", "/tron-goi/quang-cao/")),
        },
        Question {
            title: "Nếu chỉ giới thiệu một ưu đãi thì sao?",
            answer: "Bạn có thể chọn một trang đăng ký riêng cho chiến dịch. Website nhiều trang hữu ích khi khách cần so sánh các mẫu hoặc xem công trình trước khi liên hệ.",
            alternative: Some(("Xem gói Landing Page & quảng cáo", "/tron-goi/tiet-kiem/quang-cao-landing-page/")),
        },
    ],
    plan: &PLAN,
    preparation: "Logo, ảnh và thông số sản phẩm, tên miền mong muốn, khu vực nhận đơn, email, số gọi, Zalo và quyền truy cập tài khoản quảng cáo.",
    separate: "Tiền nạp Google hoặc Meta, tên miền đặc biệt, gia hạn từ năm thứ hai, chụp ảnh mới và tích hợp CRM riêng.",
    terms: "Dựng web trong 10–15 ngày làm việc từ khi nhận đủ tư liệu, cộng thời gian bạn duyệt. Chăm sóc tính từ ngày mở website. Quảng cáo tính từ ngày hiển thị đầu tiên.",
};

pub(super) const TRACKING: WorkGroup = WorkGroup {
    title: "Đo chuyển đổi và nguồn khách",
    timing: "Trước khi chạy",
    highlight: "GA4, GTM, mã UTM và thẻ của kênh quảng cáo",
    rows: &[
        ("Cài công cụ theo dõi", "1 website", "Cài hoặc rà Google Tag Manager (GTM) và Google Analytics 4 (GA4) trên tài khoản bạn quản lý. Kiểm tra thẻ cài trùng và lựa chọn đồng ý của khách."),
        ("Gắn nguồn cho đường dẫn", "Từng mẫu quảng cáo", "Gắn mã UTM để nhận diện nguồn, loại quảng cáo, chiến dịch và mẫu. Lưu nguồn vào phiếu khi có dữ liệu. Phiếu thiếu nguồn được ghi riêng."),
        ("Gửi biểu mẫu thành công", "generate_lead", "Chỉ ghi một lần sau khi hệ thống xác nhận đã nhận phiếu. Thử gửi thiếu thông tin, bấm hai lần và tải lại trang xác nhận."),
        ("Bấm gọi và mở Zalo", "click_call · click_zalo", "Tạo hai sự kiện riêng trong GA4. Đây là lượt bấm nút. Nhân viên xác nhận cuộc gọi hoặc tin nhắn thực nhận trước khi tính là khách liên hệ."),
        ("Ghi nhận trên kênh đã chọn", "Google Ads hoặc Meta", "Với Google Ads, nhập sự kiện gửi phiếu từ GA4 làm chuyển đổi chính. Với Facebook, dùng Meta Pixel và sự kiện Lead sau khi gửi thành công. Tên và số điện thoại chỉ đi vào phiếu liên hệ."),
        ("Đối chiếu kết quả thử", "Điện thoại và máy tính", "Kiểm tra trong GTM Preview, GA4 DebugView và công cụ kiểm tra của kênh đã chọn. Đối chiếu sự kiện với phiếu thực nhận và loại dữ liệu thử ra khỏi báo cáo."),
    ],
    acceptance: "Bạn nhận bảng tên sự kiện, điều kiện ghi nhận và ảnh kiểm tra. Một lượt gửi hợp lệ trong phiên thử tạo một phiếu và một sự kiện gửi thành công. Phiếu lỗi không được tính.",
};

pub(super) const ADS: WorkGroup = WorkGroup {
    title: "Chạy và tối ưu quảng cáo",
    timing: "30 ngày chạy",
    highlight: "1 kênh, 1 chiến dịch, 3 mẫu và tối đa 2 nhóm",
    rows: &[
        ("Chọn kênh và khu vực", "1 kênh", "Chọn Google Tìm kiếm nếu khách chủ động tìm dịch vụ, hoặc Facebook nếu cần giới thiệu bằng hình ảnh. Chốt địa bàn, lịch và hạn mức chi cùng bạn."),
        ("Thiết lập chiến dịch", "Tối đa 2 nhóm", "Trên Google, chia từ khóa theo nhu cầu và loại từ không liên quan. Trên Facebook, chia nhóm người xem và chọn vị trí hiển thị."),
        ("Soạn mẫu và duyệt", "3 mẫu tổng cộng", "Viết 3 phiên bản quảng cáo. Dùng tiêu đề và mô tả cho Google hoặc nội dung kèm ảnh bạn cung cấp cho Facebook. Bạn duyệt mẫu và đích đến trước khi chạy."),
        ("Quản lý và điều chỉnh", "30 ngày thực chạy", "Theo dõi chi tiêu, kiểm tra liên kết và phiếu nhận được. Mỗi tuần rà cụm tìm kiếm hoặc nhóm người xem, thay mẫu kém phù hợp trong ngân sách đã duyệt."),
        ("Đánh giá chất lượng", "4 lần và cuối đợt", "Đối chiếu vào ngày chạy thứ 7, 14, 21 và 28. Ngày 30 tổng kết lượt gửi, liên hệ trùng, khách phù hợp và chi phí cho mỗi khách đã xác nhận nếu có đủ dữ liệu."),
    ],
    acceptance: "Bạn xem được ngày bắt đầu, ngày tạm dừng, số ngày thực chạy, ngân sách đã dùng và yêu cầu theo từng mẫu trên báo cáo.",
};

const PLAN: Plan = Plan {
    milestones: &[
        ("Ngày làm việc 1–3", "Duyệt bố cục", "Xem bản đầu trang chủ và một trang sản phẩm. Chọn nội dung cần ưu tiên."),
        ("Ngày làm việc 10–15", "Mở website", "Duyệt các trang còn lại, thử phiếu và kiểm tra đúng nơi nhận trước khi mở quảng cáo."),
        ("30 ngày quảng cáo", "Theo dõi khách hỏi giá", "Đối chiếu với nhân viên mỗi tuần. Bàn giao báo cáo sau ngày chạy thứ 30."),
    ],
    groups: &[
        WorkGroup {
            title: "Thiết kế website theo yêu cầu",
            timing: "10–15 ngày làm việc",
            highlight: "Tối đa 8 trang, 2 vòng chỉnh, .com và hosting 6 GB năm đầu",
            rows: &[
                ("Chốt sơ đồ", "Tối đa 8 trang", "Chọn trang chủ, giới thiệu, danh mục, dự án, bài viết, liên hệ và tối đa 2 trang dịch vụ. Có thể đổi danh sách trong giới hạn 8 trang trước khi dựng."),
                ("Dựng bản đầu", "3 ngày làm việc", "Bạn xem bố cục trang chủ và trang sản phẩm trên điện thoại, máy tính. ONMATE dùng logo, màu thương hiệu và ảnh bạn gửi."),
                ("Chỉnh sửa và lập trình", "2 vòng góp ý", "Mỗi vòng nhận một danh sách góp ý về bố cục, chữ và hình. Hoàn thiện menu, chân trang và khu quản trị sản phẩm, bài viết."),
                ("Đăng ký tên miền", "1 tên miền .com", "Tra cứu tên phổ thông còn trống và đăng ký 12 tháng đầu theo thông tin chủ thể của bạn. Bàn giao quyền quản lý và ngày gia hạn."),
                ("Cấp hosting", "6 GB trong 12 tháng", "Tạo tài khoản lưu trữ cho 1 website, kết nối tên miền và giao thông tin đăng nhập, dung lượng và ngày gia hạn."),
                ("Đưa lên tên miền", "1 website tiếng Việt", "Kết nối tên miền, kiểm tra HTTPS, menu và hiển thị trên máy tính, máy tính bảng và điện thoại."),
            ],
            acceptance: "Bạn mở được từng trang trong sơ đồ đã duyệt và tự chỉnh một sản phẩm từ tài khoản quản trị.",
        },
        WorkGroup {
            title: "Danh mục và phiếu hỏi giá",
            timing: "Trước khi mở web",
            highlight: "30 sản phẩm, 5 ảnh bìa, 1 biểu mẫu, gọi và Zalo",
            rows: &[
                ("Đăng sản phẩm", "Tối đa 30 mẫu", "Nhập tên, mã, quy cách, ảnh và mức đặt tối thiểu nếu có. Sản phẩm dùng chung mẫu chi tiết, tính riêng với 8 trang thiết kế."),
                ("Làm ảnh bìa", "5 ảnh", "Chọn ảnh từ tư liệu bạn gửi, dàn chữ, tối ưu dung lượng và kiểm tra phần ảnh hiển thị trên màn hình nhỏ."),
                ("Nhận phiếu về email", "1 mẫu, 1 hộp thư", "Gắn mã sản phẩm vào phiếu. Khách điền tên, số điện thoại, số lượng và nơi giao. Kiểm tra thư nhận được cùng người phụ trách."),
                ("Liên hệ trực tiếp", "2 nút", "Thử nút gọi và mở Zalo trên điện thoại. Kiểm tra đúng số nhận trước khi công bố website."),
            ],
            acceptance: "Mở một sản phẩm, gửi thử và đối chiếu mã mẫu, số lượng, liên hệ và nguồn quảng cáo trong email.",
        },
        WorkGroup {
            title: "Chăm sóc website và viết bài SEO",
            timing: "30 ngày từ khi mở web",
            highlight: "4 bài SEO, 4 lần kiểm tra, tối đa 4 lượt cập nhật",
            rows: &[
                ("Chuẩn bị cho tìm kiếm", "1 tên miền", "Kết nối Search Console, gửi sơ đồ website, kiểm tra khả năng thu thập dữ liệu và tiêu đề các trang chính."),
                ("Viết và đăng bài", "4 bài trong 30 ngày", "Thống nhất 4 chủ đề khách hay hỏi. Mỗi tuần đăng 1 bài đã duyệt, kèm ảnh, tiêu đề, mô tả và liên kết tới sản phẩm. Mỗi bài có 1 lượt chỉnh."),
                ("Kiểm tra hoạt động", "4 lần", "Mỗi tuần thử biểu mẫu, nút gọi và Zalo, rà liên kết lỗi, kiểm tra bản sao lưu trên hosting nếu được cấp quyền. Gửi nhật ký và cách xử lý."),
                ("Cập nhật nội dung", "Tối đa 4 lượt", "Mỗi lượt sửa chữ hoặc thay ảnh ở 1 trang hiện có theo tư liệu bạn gửi. Thiết kế trang mới được thống nhất riêng."),
            ],
            acceptance: "Bạn nhận 4 đường dẫn bài viết và nhật ký ghi rõ ngày kiểm tra, trang đã chỉnh và kết quả thử liên hệ.",
        },
        TRACKING,
        ADS,
        WorkGroup {
            title: "Bàn giao website và tài khoản",
            timing: "Khi kết thúc",
            highlight: "Quyền quản trị, dữ liệu khách và 1 buổi hướng dẫn",
            rows: &[
                ("Chuyển quyền quản trị", "1 bộ tài khoản", "Kiểm tra quyền truy cập website, Search Console, GA4, GTM và tài khoản quảng cáo của bạn. Giao danh sách trang, bài, mẫu và tệp báo cáo."),
                ("Thực hành cùng nhân viên", "1 buổi", "Hướng dẫn thêm mẫu, sửa thông số, nhận phiếu và xem báo cáo. Bạn quyết định dừng hoặc tiếp tục chiến dịch sau đợt chạy."),
            ],
            acceptance: "Nhân viên tự đăng một mẫu, nhận phiếu thử và tra được nguồn của phiếu trong báo cáo.",
        },
    ],
};
