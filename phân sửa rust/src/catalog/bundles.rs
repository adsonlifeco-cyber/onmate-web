use super::Text;

pub struct Bundle {
    pub id: Text,
    pub title: [Text; 2],
    pub service: Text,
    pub parts: [Text; 3],
}

pub static BUNDLES: &[Bundle] = &[
    Bundle {
        id: "website-quang-cao",
        title: ["Website", "& quảng cáo"],
        service: "website-landing-page",
        parts: [
            "Tối đa 8 trang, 30 sản phẩm, .com và hosting năm đầu",
            "4 bài SEO và 30 ngày chăm sóc",
            "Đo chuyển đổi và chạy quảng cáo 30 ngày",
        ],
    },
    Bundle {
        id: "seo-bai-viet",
        title: ["SEO", "website"],
        service: "seo",
        parts: [
            "Tối ưu 5 trang mỗi tháng",
            "5 bài SEO mỗi tháng",
            "Báo cáo tìm kiếm và yêu cầu tư vấn",
        ],
    },
    Bundle {
        id: "content-video",
        title: ["Content", "Fanpage"],
        service: "content",
        parts: [
            "12 bài Fanpage kèm 12 hình",
            "4 video dọc có phụ đề",
            "Lịch đăng và báo cáo sau 4 tuần",
        ],
    },
    Bundle {
        id: "quang-cao-landing-page",
        title: ["Landing Page", "& quảng cáo"],
        service: "quang-cao-da-kenh",
        parts: [
            "1 trang đích tối đa 8 phần",
            "Đo lượt đăng ký và đối chiếu lịch hẹn",
            "1 kênh quảng cáo trong 30 ngày",
        ],
    },
    Bundle {
        id: "dong-hanh-cung-xuong",
        title: ["Đồng hành", "cùng xưởng"],
        service: "tu-van-chien-luoc",
        parts: [
            "Website và tối đa 30 mẫu",
            "10 bài SEO và 16 bài Fanpage",
            "60 ngày quảng cáo và quản lý yêu cầu trên CRM",
        ],
    },
    Bundle {
        id: "phan-mem-theo-yeu-cau",
        title: ["Phần mềm", "theo yêu cầu"],
        service: "phan-mem",
        parts: [
            "1 quy trình và tối đa 5 màn hình",
            "3 nhóm quyền và 2 quy tắc nhắc việc",
            "Kiểm thử và hướng dẫn vận hành",
        ],
    },
];

pub fn find_bundle(id: &str) -> Option<&'static Bundle> {
    BUNDLES.iter().find(|bundle| bundle.id == id)
}

impl Bundle {
    pub fn name(&self) -> String {
        self.title.join(" ")
    }

    pub fn path(&self) -> String {
        format!("/tron-goi/tiet-kiem/{}/", self.id)
    }
}
