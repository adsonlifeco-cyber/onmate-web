//! Starting prices in whole Vietnamese đồng. A catalogue entry, its detail page
//! and the bundle savings all use the same sum of the displayed items.
mod bundles;
mod services;

use super::Text;
use onmate_ui::catalog::rates;
use serde::Serialize;

pub(super) use bundles::bundle;
pub(super) use services::tiers;

pub(super) const DISCOUNT: u64 = 5;

#[derive(Serialize)]
struct Line {
    name: Text,
    delivery: Text,
    quantity: u64,
    unit_price: u64,
    amount: u64,
}

fn item(name: Text, delivery: Text, amount: u64) -> Line {
    units(name, delivery, 1, amount)
}

fn units(name: Text, delivery: Text, quantity: u64, unit_price: u64) -> Line {
    Line {
        name,
        delivery,
        quantity,
        unit_price,
        amount: quantity * unit_price,
    }
}

#[derive(Serialize)]
struct Component {
    name: Text,
    lines: Vec<Line>,
    amount: u64,
}

fn part(name: Text, lines: Vec<Line>) -> Component {
    let amount = lines.iter().map(|line| line.amount).sum();
    Component {
        name,
        lines,
        amount,
    }
}

#[derive(Serialize)]
pub(super) struct Estimate {
    period: Text,
    parts: Vec<Component>,
    note: Text,
    subtotal: u64,
    discount: u64,
    saving: u64,
    total: u64,
}

impl Estimate {
    pub(super) fn fee(&self) -> onmate_ui::catalog::Fee {
        onmate_ui::catalog::Fee {
            total: self.total,
            period: self.period.into(),
            discount: self.discount,
        }
    }
}

fn estimate(period: Text, parts: Vec<Component>, note: Text, discount: u64) -> Estimate {
    let subtotal: u64 = parts.iter().map(|part| part.amount).sum();
    let saving = subtotal * discount / 100;
    Estimate {
        period,
        parts,
        note,
        subtotal,
        discount,
        saving,
        total: subtotal - saving,
    }
}

fn website_design() -> Line {
    item(
        "Công thiết kế và lập trình",
        "Tối đa 8 trang, 2 vòng chỉnh, 1 biểu mẫu nhận yêu cầu.",
        6_200_000,
    )
}

fn landing_design() -> Line {
    item(
        "Thiết kế trang đích",
        "1 trang tối đa 8 phần, 2 vòng chỉnh trên điện thoại và máy tính.",
        rates::LANDING_DESIGN,
    )
}

fn articles(count: u64) -> Line {
    units(
        "Bài viết chuẩn SEO",
        "Mỗi bài có 1 ảnh, mô tả tìm kiếm, liên kết nội bộ và 1 lượt chỉnh trước khi đăng.",
        count,
        rates::SEO_ARTICLE,
    )
}

fn care(months: u64) -> Line {
    units(
        "Chăm sóc website",
        "Mỗi 30 ngày kiểm tra 4 lần và cập nhật tối đa 4 lượt, mỗi lượt 1 trang.",
        months,
        rates::SITE_CARE_30_DAYS,
    )
}

fn tracking() -> Line {
    item(
        "Cài theo dõi chuyển đổi",
        "Cài một lần. Gắn UTM cho từng mẫu, đo lượt gửi thành công, bấm gọi và mở Zalo qua GTM và GA4. Kết nối Google Ads hoặc Meta Pixel.",
        rates::TRACKING_SETUP,
    )
}

fn campaign(months: u64) -> Line {
    units(
        "Quản lý quảng cáo",
        "Mỗi kỳ 30 ngày thực chạy trên Google hoặc Facebook. Thử 3 mẫu trong cả đợt, rà soát hằng tuần và đối chiếu với khách đã liên hệ.",
        months,
        rates::ADS_30_DAYS,
    )
}

fn fanpage_posts(count: u64) -> Line {
    units(
        "Viết bài Fanpage",
        "Nội dung từng bài theo chủ đề đã duyệt và 1 lượt chỉnh mỗi bài.",
        count,
        rates::FANPAGE_POST,
    )
}

fn post_images(count: u64) -> Line {
    units(
        "Thiết kế ảnh",
        "Mỗi bài có 1 ảnh theo nhận diện, dùng tư liệu bạn cung cấp.",
        count,
        rates::POST_IMAGE,
    )
}

fn outlines() -> Line {
    units(
        "Kịch bản video",
        "Mỗi kịch bản dài 15–45 giây, có lời thoại và danh sách cảnh quay.",
        4,
        200_000,
    )
}

fn search_plan() -> Line {
    item(
        "Nghiên cứu từ khóa",
        "Bảng từ khóa chia 3 nhóm nhu cầu và danh sách trang đích.",
        800_000,
    )
}

fn on_page() -> Line {
    units(
        "Tối ưu trang hiện có",
        "Mỗi trang được rà chỉ mục, sửa tiêu đề, mô tả, nội dung, ảnh và liên kết.",
        5,
        350_000,
    )
}

fn prototype() -> Line {
    item(
        "Khảo sát và thiết kế",
        "Sơ đồ 1 quy trình và bản thử tối đa 5 màn hình.",
        4_000_000,
    )
}

fn application() -> Line {
    item(
        "Lập trình ứng dụng web",
        "Nhập, phân công, duyệt hồ sơ và phân quyền cho 3 nhóm.",
        18_000_000,
    )
}

#[cfg(test)]
mod tests {
    use super::*;
    use onmate_ui::catalog::{groups, BUNDLES};

    #[test]
    fn starting_prices_match_the_itemised_fees() {
        for group in groups() {
            let prices = tiers(group.id).unwrap();
            assert!(prices.windows(2).all(|pair| pair[0].total < pair[1].total));
            for price in prices {
                assert_eq!(price.total, price.subtotal);
                assert_eq!(price.parts.len(), 1);
                let rows = &price.parts[0].lines;
                assert!(rows.len() >= 2);
                assert!(rows.iter().all(|line| line.amount > 0));
                let sum: u64 = rows
                    .iter()
                    .map(|line| line.quantity * line.unit_price)
                    .sum();
                assert_eq!(sum, price.total);
            }
        }
        for offer in BUNDLES {
            let quote = bundle(offer.id).unwrap();
            assert!(quote.parts.len() >= 2);
            let mut separate = 0;
            for part in &quote.parts {
                assert!(!part.name.is_empty() && !part.lines.is_empty());
                let sum: u64 = part
                    .lines
                    .iter()
                    .map(|row| row.quantity * row.unit_price)
                    .sum();
                assert_eq!(part.amount, sum);
                separate += sum;
            }
            assert!(separate > 0);
            assert_eq!(quote.total * 100, separate * (100 - DISCOUNT));
            assert_eq!(quote.saving + quote.total, separate);
        }
    }
}
