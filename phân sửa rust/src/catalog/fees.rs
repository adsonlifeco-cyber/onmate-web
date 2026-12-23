//! Compact, generated prices for the first contact and the saved quote.
//! The detailed line items remain in the static site generator.
use super::{find, format_vnd, Selection};
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;

#[derive(Serialize, Deserialize)]
pub struct Fee {
    pub total: u64,
    pub period: String,
    pub discount: u64,
}

#[derive(Default, Serialize, Deserialize)]
#[serde(transparent)]
pub struct Fees(pub BTreeMap<String, Vec<Fee>>);

impl Fee {
    pub fn label(&self) -> String {
        let mut text = format!("Chỉ từ {}", format_vnd(self.total));
        if !self.period.is_empty() {
            text.push(' ');
            text.push_str(&self.period);
        }
        if self.discount > 0 {
            text.push_str(&format!(" · Đã giảm {}%", self.discount));
        }
        text
    }
}

impl Selection {
    fn add_ons(&self) -> impl Iterator<Item = (&'static str, u64)> + '_ {
        find(self.id)
            .into_iter()
            .flat_map(|group| group.options)
            .filter(|(id, _, _)| self.extras.contains(id))
            .map(|&(_, title, price)| (title, price))
    }

    /// Short qualifications for places where the full cost table is out of view.
    pub fn fee_note(&self) -> Option<&'static str> {
        let with_ads = self.extras.contains(&"quang-cao");
        let with_hosting = self.extras.contains(&"hosting");
        let site_and_ads = "Đã gồm .com và hosting năm đầu. Ngân sách quảng cáo tính riêng.";
        match self.id {
            "website-quang-cao" => Some(site_and_ads),
            "website" if with_hosting && with_ads => Some(site_and_ads),
            "website" if with_hosting => Some("Đã gồm .com và hosting năm đầu."),
            "website" if with_ads => Some("Tên miền, hosting và ngân sách quảng cáo tính riêng."),
            "website" => Some("Tên miền và hosting là tùy chọn."),
            "landing-page" if !with_ads => Some("Dùng tên miền và hosting của bạn."),
            "landing-page" | "quang-cao-landing-page" => {
                Some("Dùng tên miền và hosting của bạn. Ngân sách quảng cáo tính riêng.")
            }
            "dong-hanh-cung-xuong" => {
                Some("Tên miền, hosting, bản quyền CRM và ngân sách quảng cáo tính riêng.")
            }
            "quang-cao" => Some("Ngân sách quảng cáo tính riêng."),
            "social-media" if with_ads => Some("Ngân sách quảng cáo tính riêng."),
            "content-marketing" if !self.extras.contains(&"dang-bai") => {
                Some("Bạn nhận bản thảo để tự đăng.")
            }
            "content-video" => Some("Bạn cung cấp ảnh và video gốc."),
            "social-media" if !self.extras.contains(&"viet-bai") => {
                Some("Dùng bài viết bạn đã duyệt. Có thể đặt thêm bài mới.")
            }
            "automation" => Some("Phí nền tảng, API và lượt dùng AI tính riêng."),
            "crm" => Some("Phí tài khoản CRM tính riêng."),
            "du-lieu-phan-tich" => Some("Phí phần mềm và lưu trữ tính riêng."),
            "tu-van-chien-luoc" => Some("Chi phí sản xuất và chạy chiến dịch tính riêng."),
            "vps" => Some("Phí thuê máy chủ tính riêng."),
            "hosting" if !self.extras.contains(&"ten-mien") => {
                Some("Phí đăng ký tên miền tính riêng.")
            }
            "phan-mem" | "phan-mem-theo-yeu-cau" => Some("Phí máy chủ và bản quyền tính riêng."),
            _ => None,
        }
    }

    pub fn extras_cost(&self) -> u64 {
        self.add_ons().map(|(_, price)| price).sum()
    }
}

impl Fees {
    pub fn starting(&self, id: &str) -> Option<&Fee> {
        self.0.get(id)?.first()
    }

    fn base(&self, selection: &Selection) -> Option<&Fee> {
        let prices = self.0.get(selection.id)?;
        // A quote for optional services alone must not assume a specific tier.
        match selection.level {
            Some(level) => prices.get(level as usize),
            None if prices.len() == 1 => prices.first(),
            None => None,
        }
    }

    pub fn estimate(&self, selection: &Selection) -> Option<String> {
        let extra = selection.extras_cost();
        match self.base(selection) {
            Some(fee) if extra > 0 => Some(format!("Tạm tính {}", format_vnd(fee.total + extra))),
            Some(fee) => Some(fee.label()),
            None if extra > 0 => Some(format!("Phần bổ sung {}", format_vnd(extra))),
            None => None,
        }
    }

    /// Preserve the base billing period without applying it to one-off add-ons.
    pub fn breakdown(&self, selection: &Selection) -> Vec<(String, String)> {
        let mut lines = Vec::new();
        if selection.extras.is_empty() {
            return lines;
        }
        if let Some(fee) = self.base(selection) {
            let name = format!("Phí gói {}", fee.period);
            lines.push((name.trim_end().to_owned(), format_vnd(fee.total)));
        }
        for (name, price) in selection.add_ons() {
            lines.push((name.to_owned(), format_vnd(price)));
        }
        lines
    }
}
