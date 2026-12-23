//! Buyer-facing scenarios rendered once into each static page, outside the browser binary.
use super::{Example, Text};
use onmate_ui::catalog::Level;
use serde::Serialize;

// These are miniature example sites. Their copy and layout are rendered at build
// time so both the small previews and the wide examples have crisp type.
#[derive(Serialize)]
pub(super) struct Site {
    layout: Text,
    wordmark: Text,
    category: Text,
    heading: Text,
    action: Text,
}

pub(super) fn site(service: &str, level: Option<Level>) -> Option<Site> {
    let (layout, wordmark, category, heading, action) = match (service, level) {
        ("website", Some(Level::Basic)) => {
            ("cover", "Mộc.", "Công trình", "Nội thất nhà ở", "Xem dự án")
        }
        ("website", Some(Level::Advanced)) => (
            "split",
            "Nếp.",
            "Thiết kế",
            "Nội thất phòng\u{a0}khách",
            "Gửi yêu cầu",
        ),
        ("website", Some(Level::Expert)) => (
            "studio",
            "Hiên",
            "Kiến trúc",
            "Biệt thự sân vườn",
            "Đặt lịch khảo sát",
        ),
        ("landing-page", Some(Level::Basic)) => (
            "studio",
            "An Viên",
            "Vị trí",
            "Nhà mẫu ven hồ",
            "Đăng ký xem nhà",
        ),
        ("landing-page", Some(Level::Advanced)) => (
            "cover",
            "Bếp.",
            "Vật liệu",
            "Bếp theo yêu cầu",
            "Hẹn tư vấn",
        ),
        ("landing-page", Some(Level::Expert)) => {
            ("split", "Lụa.", "Chất liệu", "Ghế bọc vải", "Chọn số lượng")
        }
        ("website-quang-cao", None) => (
            "split",
            "Chạm.",
            "Bộ sưu tập",
            "Ghế bành thư\u{a0}giãn",
            "Hỏi giá theo lô",
        ),
        ("quang-cao-landing-page", None) => (
            "cover",
            "Sân.",
            "Công trình",
            "Thiết kế biệt thự",
            "Hẹn kiến trúc sư",
        ),
        _ => return None,
    };
    Some(Site {
        layout,
        wordmark,
        category,
        heading,
        action,
    })
}

pub(super) struct Service {
    pub id: &'static str,
    pub follow_up: &'static str,
    pub levels: [Preview; 3],
}

#[derive(Serialize)]
pub(super) struct Preview {
    pub(super) intro: &'static str,
    example: Example,
}

pub(super) const SERVICES: &[Service] = &[
    Service {
        id: "website",
        follow_up: "Bạn có thể gửi website cũ hoặc một mẫu bạn thích. ONMATE sẽ gợi ý số trang, nội dung và lịch bàn giao.",
        levels: [
            Preview {
                intro: "ONMATE dựng tối đa 5 trang, đăng tối đa 5 dự án và 2 bài SEO. Bạn có nút gọi, Zalo và 14 ngày chăm sóc sau khi mở web.",
                example: Example {
                    action: "Xem mẫu hồ sơ công ty",
                    image: "/studio/packages/carpenter.webp",
                    title: "Xưởng thi công nội thất",
                    rows: [
                        ("Giới thiệu", "Nhận đóng tủ bếp và nội thất theo kích thước tại Lâm Đồng."),
                        ("Công trình", "Ảnh căn bếp đã bàn giao, loại gỗ, thời gian thi công."),
                        ("Liên hệ", "Khách gọi trực tiếp hoặc nhắn Zalo để hẹn đo."),
                    ],
                },
            },
            Preview {
                intro: "Tối đa 8 trang, 15 dự án và 4 bài SEO. ONMATE cài biểu mẫu nhận yêu cầu qua email và chăm sóc website trong 30 ngày.",
                example: Example {
                    action: "Xem mẫu yêu cầu từ website",
                    image: "/studio/packages/reading.webp",
                    title: "Đóng nội thất phòng khách",
                    rows: [
                        ("Khách xem", "Trang thiết kế phòng khách và ảnh căn hộ đã thi công."),
                        ("Khách gửi", "Cần bàn trà và kệ gỗ sồi cho phòng khách 25 m² tại Bảo Lộc."),
                        ("Email nhận được", "Số điện thoại, nội dung yêu cầu và đường dẫn trang khách vừa xem."),
                    ],
                },
            },
            Preview {
                intro: "Bạn chọn tối đa 12 trang và 3 khu vực nhận lịch. ONMATE đăng tối đa 30 dự án, viết 6 bài SEO và chăm sóc website trong 60 ngày.",
                example: Example {
                    action: "Xem mẫu đặt lịch",
                    image: "/studio/packages/design-note.webp",
                    title: "Đăng ký khảo sát tại nhà",
                    rows: [
                        ("Khách chọn", "Khảo sát khu đất xây nhà tại Bảo Lộc, 9 giờ sáng thứ bảy."),
                        ("Đội khảo sát", "Kiểm tra lịch, phân công người đến đo và gọi xác nhận."),
                        ("Quản lý", "Xem lịch đã nhận theo đội và những cuộc hẹn còn chờ."),
                    ],
                },
            },
        ],
    },
    Service {
        id: "landing-page",
        follow_up: "Cho biết ưu đãi, ngày chạy và cách bạn muốn nhận đăng ký. ONMATE sẽ gợi ý số phần và trường thông tin cần thiết.",
        levels: [
            Preview {
                intro: "Bạn gửi nội dung ưu đãi. ONMATE dựng 1 trang tối đa 5 phần, cài mẫu đăng ký tối đa 3 trường và thử gửi về email của bạn.",
                example: Example {
                    action: "Xem mẫu trang đăng ký",
                    image: "/studio/packages/home.webp",
                    title: "Đăng ký xem nhà mẫu",
                    rows: [
                        ("Lời mời", "Xem nhà mẫu ven hồ vào cuối tuần này."),
                        ("Nội dung", "Hình ảnh không gian, địa chỉ và thời gian mở cửa."),
                        ("Biểu mẫu", "Khách để lại họ tên và số điện thoại để được gọi xác nhận."),
                    ],
                },
            },
            Preview {
                intro: "1 trang tối đa 8 phần để khách xem mẫu và chọn giờ gọi lại. Bạn nhận lịch qua email, kèm bảng theo dõi và 14 ngày hỗ trợ.",
                example: Example {
                    action: "Xem mẫu lịch tư vấn",
                    image: "/studio/packages/design-note.webp",
                    title: "Hẹn tư vấn nội thất",
                    rows: [
                        ("Trước khi hẹn", "Xem hai phương án bố trí bếp và vật liệu sử dụng."),
                        ("Chọn lịch", "Khách chọn thiết kế tủ bếp và yêu cầu gọi sau 17 giờ."),
                        ("Đội tư vấn", "Nhận tên, số điện thoại, dịch vụ cần tư vấn và giờ gọi."),
                    ],
                },
            },
            Preview {
                intro: "1 trang tối đa 10 phần. Biểu mẫu có tối đa 3 bước và 2 nhánh câu hỏi. Bạn xem được khách dừng ở bước nào.",
                example: Example {
                    action: "Xem mẫu câu hỏi theo nhu cầu",
                    image: "/studio/packages/armchair.webp",
                    title: "Đặt ghế lẻ hay theo lô?",
                    rows: [
                        ("Câu hỏi đầu", "Bạn cần ghế cho nhà ở hay cho nhà hàng?"),
                        ("Nhà ở", "Chọn số ghế và kích thước bàn đang dùng."),
                        ("Nhà hàng", "Nhập số lượng, ngày khai trương và địa điểm giao hàng."),
                    ],
                },
            },
        ],
    },
    Service {
        id: "hosting",
        follow_up: "Gửi tên website và dung lượng hiện tại nếu bạn biết. ONMATE sẽ kiểm tra nhu cầu lưu trữ trước khi chọn cấu hình.",
        levels: [
            Preview {
                intro: "Bạn cung cấp mã nguồn và tên miền. ONMATE cài 1 website lên hosting 3 GB trong 12 tháng, kết nối HTTPS và thử tối đa 5 trang.",
                example: Example {
                    action: "Xem mẫu kiểm tra khi lên web",
                    image: "/studio/packages/workspace.webp",
                    title: "Website giới thiệu công ty",
                    rows: [
                        ("Trước khi mở", "Xác định dung lượng mã nguồn và hình ảnh."),
                        ("Kết nối", "Trỏ tên miền vào hosting và kiểm tra chứng chỉ HTTPS."),
                        ("Bàn giao", "Thử trang chủ, trang dịch vụ và liên hệ trên điện thoại."),
                    ],
                },
            },
            Preview {
                intro: "Hosting 6 GB cho 1 website trong 12 tháng. ONMATE cài bộ nhớ đệm, thử đăng ảnh và tính dung lượng ảnh dự kiến cho 6 tháng tới.",
                example: Example {
                    action: "Xem mẫu dự trù dung lượng",
                    image: "/studio/packages/interior.webp",
                    title: "Thư viện ảnh công trình",
                    rows: [
                        ("Hiện tại", "2.000 ảnh, trung bình 500 KB mỗi ảnh, chiếm khoảng 1 GB."),
                        ("Sáu tháng tới", "Thêm 100 ảnh mỗi tháng, cần thêm khoảng 300 MB."),
                        ("Cấu hình", "Cộng dung lượng mã nguồn, dữ liệu và phần dự phòng cho ảnh mới."),
                    ],
                },
            },
            Preview {
                intro: "Hosting 10 GB trong 12 tháng cho 1 website. ONMATE thử tải 2 lần trên bản thử và báo thời điểm cần nâng cấu hình.",
                example: Example {
                    action: "Xem mẫu kế hoạch cao điểm",
                    image: "/studio/packages/conference.webp",
                    title: "Mở đăng ký sự kiện",
                    rows: [
                        ("Ước tính", "Lấy lượng truy cập giờ cao điểm ở đợt trước làm mốc."),
                        ("Thử tải", "Kiểm tra thời gian mở trang và khả năng nhận biểu mẫu ở từng mức truy cập."),
                        ("Ra quyết định", "Chọn cấu hình và thời điểm cần bổ sung tài nguyên trước ngày mở đăng ký."),
                    ],
                },
            },
        ],
    },
    Service {
        id: "vps",
        follow_up: "Mô tả ứng dụng, lượng người dùng và cách cập nhật. ONMATE sẽ cùng bạn chọn cấu hình và lịch cài đặt.",
        levels: [
            Preview {
                intro: "ONMATE cài hệ điều hành trên 1 VPS của bạn, cấu hình tên miền, HTTPS và chạy thử 1 ứng dụng. Bạn nhận tài khoản và hướng dẫn quản trị.",
                example: Example {
                    action: "Xem mẫu bàn giao VPS",
                    image: "/studio/packages/application-code.webp",
                    title: "Máy chủ cho phần mềm báo giá",
                    rows: [
                        ("Ứng dụng", "Một ứng dụng web nội bộ có cơ sở dữ liệu riêng."),
                        ("Cài đặt", "Cài hệ điều hành và thư viện theo yêu cầu của ứng dụng."),
                        ("Bàn giao", "Danh sách cấu hình và quyền quản trị cho người phụ trách."),
                    ],
                },
            },
            Preview {
                intro: "ONMATE cài 1 ứng dụng, 1 cơ sở dữ liệu và tối đa 2 tác vụ nền. Trong 30 ngày, bạn có cảnh báo về bộ xử lý, bộ nhớ và ổ đĩa.",
                example: Example {
                    action: "Xem mẫu cảnh báo",
                    image: "/studio/packages/board.webp",
                    title: "Cảnh báo dung lượng ổ đĩa",
                    rows: [
                        ("Điều kiện", "Ổ đĩa dùng trên 80% dung lượng trong 15 phút."),
                        ("Thông báo", "Gửi tên máy chủ và dung lượng còn trống cho người quản trị."),
                        ("Xử lý", "Kiểm tra tệp phát sinh và chọn dọn dữ liệu tạm hoặc tăng dung lượng."),
                    ],
                },
            },
            Preview {
                intro: "ONMATE tách bản thử và bản chính của 1 ứng dụng. Đội bạn nhận hướng dẫn cập nhật, khôi phục và nhật ký theo dõi 30 ngày.",
                example: Example {
                    action: "Xem mẫu cập nhật ứng dụng",
                    image: "/studio/packages/sample-code.webp",
                    title: "Cập nhật công cụ báo giá",
                    rows: [
                        ("Chạy thử", "Nhập một đơn mẫu và thử duyệt báo giá trên môi trường riêng."),
                        ("Cập nhật", "Đưa bản đã kiểm tra lên máy chủ chính theo lịch thống nhất."),
                        ("Đối chiếu", "Kiểm tra lại đơn mẫu và dùng phương án khôi phục nếu có lỗi."),
                    ],
                },
            },
        ],
    },
    Service {
        id: "quang-cao",
        follow_up: "ONMATE sẽ xem trang đích, xác nhận cách tính một khách phù hợp và chốt ngày bắt đầu trước khi chạy.",
        levels: [
            Preview {
                intro: "ONMATE thiết lập đo lường rồi chạy 3 mẫu trên Google hoặc Facebook trong 30 ngày. Bạn xem mẫu nào có khách liên hệ và chi phí từng mẫu.",
                example: Example {
                    action: "Xem mẫu báo cáo một kênh",
                    image: "/studio/packages/analytics.webp",
                    title: "Từ lượt gửi đến khách thực nhận",
                    rows: [
                        ("Theo dõi", "22 lượt gửi thành công từ quảng cáo tìm kiếm qua biểu mẫu trên web."),
                        ("Đối chiếu", "Nhận 20 yêu cầu hợp lệ sau khi loại bản gửi trùng."),
                        ("Xác nhận", "Đội tư vấn liên hệ được 16 khách. 4 khách còn lại được hẹn gọi lại."),
                    ],
                },
            },
            Preview {
                intro: "Trong 30 ngày, ONMATE thử 6 mẫu trên 1 kênh. Đội bán hàng xác nhận nhu cầu để bạn biết mẫu nào mang về khách phù hợp.",
                example: Example {
                    action: "Xem mẫu so sánh quảng cáo",
                    image: "/studio/packages/color.webp",
                    title: "Hai mẫu cùng ngân sách",
                    rows: [
                        ("Mẫu A", "20 liên hệ, 4 khách đủ thông tin để báo giá."),
                        ("Mẫu B", "12 liên hệ, 5 khách đủ thông tin để báo giá."),
                        ("Đánh giá", "Mẫu B có thêm 1 khách đủ thông tin. Tiếp tục theo dõi trước khi đổi ngân sách."),
                    ],
                },
            },
            Preview {
                intro: "ONMATE chạy Google và Facebook trong 60 ngày, thử 10 mẫu và đối chiếu đơn đã chốt với 1 bảng bán hàng hoặc CRM.",
                example: Example {
                    action: "Xem mẫu đối chiếu đơn hàng",
                    image: "/studio/packages/mobile-report.webp",
                    title: "Một đơn đi qua hai kênh",
                    rows: [
                        ("Tiếp cận", "Khách xem quảng cáo bộ bàn ăn trên Facebook."),
                        ("Liên hệ", "Khách tìm lại trên Google, gửi số điện thoại rồi đặt hàng."),
                        ("Đối chiếu", "Ghi một mã đơn, lưu hai lần tiếp cận nếu có dữ liệu và thống nhất cách ghi nhận nguồn."),
                    ],
                },
            },
        ],
    },
    Service {
        id: "content-marketing",
        follow_up: "Gửi một vài sản phẩm và câu hỏi khách hay đặt. ONMATE sẽ đề xuất lịch bài đầu tiên và tư liệu cần chuẩn bị.",
        levels: [
            Preview {
                intro: "Bạn gửi thông tin sản phẩm. Mỗi tuần ONMATE giao 3 bài Fanpage kèm gợi ý hình để bạn tự đăng. Tổng cộng 12 bài trong 4 tuần.",
                example: Example {
                    action: "Xem mẫu lịch bài viết",
                    image: "/studio/packages/chair-detail.webp",
                    title: "Một tuần giới thiệu ghế gỗ",
                    rows: [
                        ("Đầu tuần", "Giới thiệu loại gỗ, màu hoàn thiện và kích thước ghế."),
                        ("Giữa tuần", "Minh họa cách chọn chiều cao ghế theo mặt bàn."),
                        ("Cuối tuần", "Dùng ảnh công trình và mời khách gửi kích thước để hỏi giá."),
                    ],
                },
            },
            Preview {
                intro: "Từ câu hỏi khách hay gửi, ONMATE viết 12 bài Fanpage và 4 kịch bản video ngắn. Mỗi tuần bạn nhận cả lời thoại và danh sách cảnh cần quay.",
                example: Example {
                    action: "Xem mẫu kịch bản video",
                    image: "/studio/packages/scent.webp",
                    title: "Chọn nước hoa dùng khi đi làm",
                    rows: [
                        ("Mở đầu", "“Ngồi trong văn phòng kín, nên chọn mùi nào?”"),
                        ("Minh họa", "Quay hai chai, giới thiệu nốt hương và cách thử trên giấy."),
                        ("Kết", "Mời người xem nhắn nhóm mùi họ thích để được gợi ý mẫu."),
                    ],
                },
            },
            Preview {
                intro: "Trong 4 tuần, bạn nhận 4 bài SEO cho website, 12 bài Fanpage và 4 kịch bản video. ONMATE sắp lịch theo từng chủ đề sản phẩm.",
                example: Example {
                    action: "Xem mẫu nội dung đa kênh",
                    image: "/studio/packages/running.webp",
                    title: "Giới thiệu giày chạy bộ",
                    rows: [
                        ("Website", "So sánh đế, độ bám và địa hình phù hợp cho từng dòng giày."),
                        ("Fanpage", "Đặt câu hỏi “Bạn thường chạy ở đường nhựa hay đường mòn?” kèm ảnh hai loại đế."),
                        ("Đánh giá", "Đối chiếu lượt đọc và câu hỏi về từng dòng giày để lên chủ đề tiếp."),
                    ],
                },
            },
        ],
    },
    Service {
        id: "social-media",
        follow_up: "ONMATE sẽ cùng bạn chọn lịch đăng, khung giờ phản hồi và người tiếp nhận khách từ từng kênh.",
        levels: [
            Preview {
                intro: "ONMATE đăng tối đa 12 bài có sẵn lên 1 Fanpage trong 30 ngày và tổng hợp câu hỏi mỗi tuần. Đội bạn trực tiếp trả lời khách.",
                example: Example {
                    action: "Xem mẫu lịch quản lý trang",
                    image: "/studio/packages/sofa.webp",
                    title: "Fanpage cửa hàng nội thất",
                    rows: [
                        ("Cập nhật", "Kiểm tra giờ mở cửa, địa chỉ và nút gọi."),
                        ("Lịch đăng", "Đặt lịch bộ sưu tập mới và bài hướng dẫn chọn kích thước."),
                        ("Cuối tuần", "Tổng hợp lượng tương tác và các câu hỏi về giao hàng cần trả lời."),
                    ],
                },
            },
            Preview {
                intro: "Trong 30 ngày, ONMATE đăng tối đa 16 bài có sẵn trên 1 Fanpage và trả lời khách trong 2 khung giờ từ thứ Hai đến thứ Sáu.",
                example: Example {
                    action: "Xem mẫu xử lý tin nhắn",
                    image: "/studio/packages/denim.webp",
                    title: "Khách hỏi giày chạy cỡ 40",
                    rows: [
                        ("Khách hỏi", "“Đôi đen cỡ 40 có giao về Đà Lạt được không?”"),
                        ("Trực trang", "Hỏi mã mẫu và thời điểm cần nhận. Tra thông tin vận chuyển đã duyệt."),
                        ("Chuyển tư vấn", "Gửi mã mẫu, cỡ và nơi giao cho người kiểm tra hàng và xác nhận lịch."),
                    ],
                },
            },
            Preview {
                intro: "Tối đa 24 lượt đăng trên 2 kênh trong 30 ngày. ONMATE trực 3 khung giờ từ thứ Hai đến thứ Bảy và chuyển khách đến đúng nhóm tư vấn.",
                example: Example {
                    action: "Xem mẫu phối hợp hai kênh",
                    image: "/studio/packages/flight.webp",
                    title: "Theo dõi một đợt ra mắt",
                    rows: [
                        ("TikTok", "Tổng hợp bình luận hỏi trải nghiệm sản phẩm."),
                        ("Facebook", "Chuyển khách hỏi giá và tồn kho cho đội tư vấn."),
                        ("Báo cáo", "Tách số yêu cầu đã trả lời, đã chuyển và còn chờ theo từng kênh."),
                    ],
                },
            },
        ],
    },
    Service {
        id: "seo",
        follow_up: "Gửi địa chỉ website để ONMATE xem trang đang có và đề xuất nhóm nhu cầu nên làm trước.",
        levels: [
            Preview {
                intro: "ONMATE kiểm tra tối đa 30 đường dẫn trong 5–7 ngày làm việc. Đội bạn nhận danh sách lỗi, trang cần ưu tiên và hướng dẫn sửa.",
                example: Example {
                    action: "Xem mẫu kết quả kiểm tra",
                    image: "/studio/packages/wood-chair.webp",
                    title: "Trang ghế gỗ chưa được tìm thấy",
                    rows: [
                        ("Dấu hiệu", "Trang chi tiết mở được bằng đường dẫn nhưng chưa có trong chỉ mục."),
                        ("Phát hiện", "Danh mục đang thiếu liên kết đến mẫu này."),
                        ("Ưu tiên", "Thêm liên kết từ danh mục rồi kiểm tra lại trong Search Console."),
                    ],
                },
            },
            Preview {
                intro: "Mỗi tháng, ONMATE chọn 3 nhóm từ khóa và tối ưu 5 trang hiện có. Bạn nhận nhật ký thay đổi và báo cáo lượt tìm kiếm theo trang.",
                example: Example {
                    action: "Xem mẫu bản đồ từ khóa",
                    image: "/studio/packages/dining-chair.webp",
                    title: "Trang nào trả lời đúng nhu cầu?",
                    rows: [
                        ("Từ khóa", "“ghế ăn màu đen chân gỗ”"),
                        ("Trang đích", "Danh mục ghế ăn màu đen, có ảnh từng mẫu, kích thước và loại gỗ."),
                        ("Liên kết", "Bài chọn chất liệu ghế dẫn đến đúng danh mục này."),
                    ],
                },
            },
            Preview {
                intro: "Tối đa 3 khu vực trên 1 website. Mỗi tháng ONMATE sửa 8 trang, đăng 6 bài SEO và báo cáo liên hệ theo khu vực khi có dữ liệu.",
                example: Example {
                    action: "Xem mẫu trang chi nhánh",
                    image: "/studio/packages/site.webp",
                    title: "Dịch vụ thiết kế tại Bảo Lộc",
                    rows: [
                        ("Thông tin riêng", "Địa chỉ, giờ nhận tư vấn và người phụ trách tại Bảo Lộc."),
                        ("Công trình", "Ảnh dự án đã thực hiện trong khu vực và phạm vi nhận khảo sát."),
                        ("Đo lường", "Lượt bấm gọi và yêu cầu khảo sát gửi từ trang chi nhánh."),
                    ],
                },
            },
        ],
    },
    Service {
        id: "tu-van-chien-luoc",
        follow_up: "Nêu quyết định bạn đang cân nhắc. ONMATE sẽ xác định dữ liệu cần xem và người nên tham gia buổi đầu.",
        levels: [
            Preview {
                intro: "Trong 1 buổi, ONMATE so sánh 2 kênh dựa trên dữ liệu bạn có. Bạn nhận kế hoạch thử 30 ngày cho 1 nhóm sản phẩm.",
                example: Example {
                    action: "Xem mẫu đề xuất kênh",
                    image: "/studio/packages/workshop.webp",
                    title: "Xưởng nhận gia công theo mẫu",
                    rows: [
                        ("Nhu cầu", "Khách thường biết loại vật liệu và số lượng trước khi hỏi giá."),
                        ("Đề xuất", "Thử Google với cụm tìm kiếm nêu rõ sản phẩm và khu vực giao hàng."),
                        ("Cách đánh giá", "So sánh chi phí với số yêu cầu có quy cách và số lượng."),
                    ],
                },
            },
            Preview {
                intro: "Qua 2 buổi làm việc, ONMATE lập lịch ra mắt 1 sản phẩm trong 8 tuần. Kế hoạch nêu ngân sách dự kiến, người phụ trách và cách đo cho tối đa 3 kênh.",
                example: Example {
                    action: "Xem mẫu kế hoạch ra mắt",
                    image: "/studio/packages/campaign-meeting.webp",
                    title: "Ra mắt dòng ghế ngoài trời",
                    rows: [
                        ("Trước ra mắt", "Chụp ảnh ứng dụng ngoài trời, chuẩn bị thông số và mẫu đăng ký."),
                        ("Khi mở bán", "Chạy thử hai thông điệp, chia đều ngân sách thử nghiệm."),
                        ("Sau tuần đầu", "Đối chiếu số yêu cầu báo giá và điều chỉnh phân bổ cho tuần tiếp."),
                    ],
                },
            },
            Preview {
                intro: "ONMATE cùng đội tư vấn xem tối đa 50 hồ sơ đã ẩn thông tin riêng trong 3 buổi. Bạn nhận kế hoạch 90 ngày để xử lý những bước hay mất khách.",
                example: Example {
                    action: "Xem mẫu phân tích điểm nghẽn",
                    image: "/studio/packages/presentation.webp",
                    title: "Khách chờ sau khi gửi yêu cầu",
                    rows: [
                        ("Quan sát", "Trong 20 yêu cầu đã đủ thông tin, đội kinh doanh mới gửi 8 báo giá."),
                        ("Cần tìm hiểu", "12 yêu cầu còn lại đang chờ xác nhận giá, chờ phân công hay đã hủy?"),
                        ("Điều chỉnh", "Giao người theo dõi từng yêu cầu và hẹn ngày rà lại danh sách."),
                    ],
                },
            },
        ],
    },
    Service {
        id: "phan-mem",
        follow_up: "Gửi biểu mẫu trống hoặc mô tả cách nhân viên đang làm. ONMATE sẽ xác định màn hình và quyền sử dụng cần thiết.",
        levels: [
            Preview {
                intro: "ONMATE dựng ứng dụng tối đa 3 màn hình cho 1 loại hồ sơ. Quản lý và nhân viên có quyền riêng để nhập, tìm và xuất Excel.",
                example: Example {
                    action: "Xem mẫu hồ sơ sản phẩm",
                    image: "/studio/packages/wood-chair.webp",
                    title: "Tra cứu một mẫu ghế",
                    rows: [
                        ("Dữ liệu", "Mã GS01, ghế tựa gỗ sồi màu nâu."),
                        ("Tra cứu", "Lọc theo loại gỗ và màu hoàn thiện để tìm mẫu phù hợp."),
                        ("Kết quả", "Xuất danh sách mẫu đã chọn cho nhân viên tư vấn."),
                    ],
                },
            },
            Preview {
                intro: "Tối đa 5 màn hình cho 1 quy trình giao việc. ONMATE cài 3 nhóm quyền, 5 trạng thái và 1 báo cáo để quản lý theo dõi hạn xử lý.",
                example: Example {
                    action: "Xem mẫu phiếu giao việc",
                    image: "/studio/packages/specifications.webp",
                    title: "Yêu cầu sửa bản vẽ",
                    rows: [
                        ("Tiếp nhận", "Khách muốn đổi kích thước tủ bếp trước khi sản xuất."),
                        ("Giao việc", "Nhân viên thiết kế nhận yêu cầu và hẹn gửi bản sửa trước 16 giờ."),
                        ("Theo dõi", "Quản lý xem bản vẽ nào đang sửa, chờ duyệt hoặc đã gửi khách."),
                    ],
                },
            },
            Preview {
                intro: "ONMATE kết nối 2 quy trình trên tối đa 8 màn hình cho 4 nhóm quyền. Bạn có lịch sử phê duyệt và 2 mẫu báo cáo để đối chiếu.",
                example: Example {
                    action: "Xem mẫu luồng duyệt đơn",
                    image: "/studio/packages/writing.webp",
                    title: "Đơn đặt 40 bộ bàn ghế",
                    rows: [
                        ("Kinh doanh", "Gửi quy cách và đơn giá để quản lý duyệt."),
                        ("Quản lý", "Trả lại khi thiếu màu sơn hoặc duyệt để chuyển cho xưởng."),
                        ("Sản xuất", "Nhận mã mẫu, số lượng và lịch giao đúng theo phiên bản đã duyệt."),
                    ],
                },
            },
        ],
    },
    Service {
        id: "automation",
        follow_up: "Mô tả việc đang lặp lại, công cụ bạn dùng và người duyệt. ONMATE sẽ đề xuất bước đầu tiên có thể tự động hóa.",
        levels: [
            Preview {
                intro: "ONMATE nối 1 biểu mẫu có tối đa 8 trường với bảng theo dõi. Mỗi đăng ký mới được ghi thành 1 dòng và báo về email người phụ trách.",
                example: Example {
                    action: "Xem mẫu tiếp nhận đăng ký",
                    image: "/studio/packages/customer.webp",
                    title: "Đăng ký xem mẫu tại cửa hàng",
                    rows: [
                        ("Khi khách gửi", "Kiểm tra tên, số điện thoại và cửa hàng đã chọn."),
                        ("Lưu thông tin", "Thêm một dòng vào bảng đăng ký, kèm thời gian và nguồn khách."),
                        ("Thông báo", "Gửi yêu cầu cho người trực cửa hàng để gọi xác nhận."),
                    ],
                },
            },
            Preview {
                intro: "ONMATE cài 2 luồng trong CRM. Hệ thống phân công cho tối đa 3 nhóm và nhắc theo 2 mốc để nhân viên gọi lại đúng hạn.",
                example: Example {
                    action: "Xem mẫu quy tắc nhắc việc",
                    image: "/studio/packages/design-plan.webp",
                    title: "Khách cần báo giá theo lô",
                    rows: [
                        ("Điều kiện", "Khách chọn đặt từ 30 ghế trong mẫu yêu cầu."),
                        ("Phân công", "Tạo việc cho nhóm bán sỉ và đặt hạn liên hệ theo giờ làm việc."),
                        ("Ngoại lệ", "Báo quản lý nếu hết hạn mà chưa có người nhận."),
                    ],
                },
            },
            Preview {
                intro: "Trợ lý tra cứu tối đa 20 tài liệu đã duyệt và soạn nháp trên 1 kênh. ONMATE thử 20 câu hỏi. Nhân viên kiểm tra trước khi gửi.",
                example: Example {
                    action: "Xem mẫu phản hồi có duyệt",
                    image: "/studio/packages/notes.webp",
                    title: "Hỏi về thời gian đổi mẫu",
                    rows: [
                        ("Khách hỏi", "“Nhận ghế rồi có đổi màu đệm được không?”"),
                        ("Bản nháp", "“Bạn cho mình xin mã đơn và ngày nhận để kiểm tra điều kiện đổi màu nhé.”"),
                        ("Nhân viên", "Đối chiếu chính sách với loại đơn, chỉnh câu trả lời rồi mới gửi."),
                    ],
                },
            },
        ],
    },
    Service {
        id: "crm",
        follow_up: "Cho biết số nhân viên, nơi nhận yêu cầu và cách phân công khách. ONMATE sẽ đề xuất các bước theo dõi phù hợp.",
        levels: [
            Preview {
                intro: "ONMATE cài CRM cho tối đa 5 người với 1 quy trình gồm 4 trạng thái. Mỗi hồ sơ tập hợp ghi chú, lịch sử liên hệ và ngày gọi lại.",
                example: Example {
                    action: "Xem mẫu hồ sơ khách hàng",
                    image: "/studio/packages/kitchen.webp",
                    title: "Khách cần tủ bếp chữ L",
                    rows: [
                        ("Nguồn liên hệ", "Biểu mẫu tư vấn nội thất trên website."),
                        ("Ghi chú", "Khách có mặt bằng, cần xem mẫu gỗ chống ẩm."),
                        ("Việc tiếp theo", "Nhân viên phụ trách gọi lúc 14 giờ để hẹn đo kích thước."),
                    ],
                },
            },
            Preview {
                intro: "Tối đa 15 người trong 3 nhóm. ONMATE cài 6 trạng thái và 2 mốc nhắc. Quản lý xem báo cáo theo nhân viên.",
                example: Example {
                    action: "Xem mẫu theo dõi báo giá",
                    image: "/studio/packages/cabinet.webp",
                    title: "Yêu cầu làm cửa gỗ tại Đà Lạt",
                    rows: [
                        ("Phân công", "Giao hồ sơ cho nhóm phụ trách Đà Lạt."),
                        ("Tiến độ", "Đã đo thực tế, đang chờ đội kỹ thuật tính vật liệu."),
                        ("Nhắc việc", "Cảnh báo người phụ trách khi gần đến hạn hẹn gửi giá."),
                    ],
                },
            },
            Preview {
                intro: "ONMATE thiết lập 2 quy trình bán hàng và chăm sóc sau bán cho tối đa 30 người. Bạn có 3 lịch nhắc và 2 báo cáo theo nhóm khách.",
                example: Example {
                    action: "Xem mẫu chăm sóc sau bán",
                    image: "/studio/packages/showroom.webp",
                    title: "Bộ bàn ghế đã giao",
                    rows: [
                        ("Sau bàn giao", "Ghi ngày giao và danh sách sản phẩm khách đã nhận."),
                        ("Chăm sóc", "Hẹn hỏi về tình trạng sử dụng và lưu yêu cầu hỗ trợ."),
                        ("Mua thêm", "Gắn đơn bổ sung hai ghế vào cùng hồ sơ để theo dõi khách quay lại."),
                    ],
                },
            },
        ],
    },
    Service {
        id: "du-lieu-phan-tich",
        follow_up: "ONMATE sẽ cùng bạn chọn chỉ số, kiểm tra nguồn dữ liệu và thống nhất cách nhận biết một liên hệ hợp lệ.",
        levels: [
            Preview {
                intro: "ONMATE cài GA4 và GTM cho 1 website, kiểm tra trên điện thoại và máy tính. Bạn thấy riêng lượt gửi thành công, bấm gọi và mở Zalo.",
                example: Example {
                    action: "Xem cách kiểm tra lượt gửi",
                    image: "/studio/packages/desk.webp",
                    title: "Đo một lượt đăng ký",
                    rows: [
                        ("Thiếu dữ liệu", "Khách bấm gửi nhưng thiếu số điện thoại. Ghi nhận 0 đăng ký."),
                        ("Gửi thành công", "Mẫu hợp lệ, hệ thống xác nhận. Ghi nhận 1 đăng ký."),
                        ("Kiểm tra trùng", "Tải lại trang xác nhận. Tổng vẫn là 1 đăng ký."),
                    ],
                },
            },
            Preview {
                intro: "ONMATE đối chiếu 1 tháng dữ liệu của tối đa 2 kênh quảng cáo với bảng liên hệ. Bạn xem được hồ sơ trùng và chi phí từng nguồn.",
                example: Example {
                    action: "Xem mẫu báo cáo theo nguồn",
                    image: "/studio/packages/customer-team.webp",
                    title: "Số liên hệ thực nhận trong tháng",
                    rows: [
                        ("Nền tảng", "Ghi nhận 36 lượt đăng ký từ chiến dịch."),
                        ("Đội tư vấn", "Loại 6 lượt trùng, còn 30 liên hệ riêng biệt."),
                        ("Báo cáo", "Dùng 30 liên hệ đã lọc để đối chiếu kết quả của kênh."),
                    ],
                },
            },
            Preview {
                intro: "ONMATE nối tối đa 3 kênh với 1 CRM và 1 tệp đơn hàng trong 3 tháng. Bạn có 2 góc xem để đối chiếu chi phí, số đơn và doanh thu.",
                example: Example {
                    action: "Xem mẫu doanh thu theo kênh",
                    image: "/studio/packages/workplace.webp",
                    title: "Từ yêu cầu đến đơn hàng",
                    rows: [
                        ("Hồ sơ", "40 liên hệ từ Google có đủ dữ liệu để đối chiếu."),
                        ("Kinh doanh", "8 khách đã đặt hàng và được gắn đúng mã hồ sơ."),
                        ("Báo cáo", "Tỷ lệ chốt 20%. Các đơn thiếu nguồn được thống kê riêng."),
                    ],
                },
            },
        ],
    },
];
