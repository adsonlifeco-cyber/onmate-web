//! A service and a fixed-scope offer are different choices. Show a starting
//! price only where the service actually appears in the named offer.
use super::{find, find_bundle, Fees, Level};
use serde::Serialize;

#[derive(Serialize)]
pub struct Related {
    pub title: String,
    pub href: String,
    pub amount: Option<String>,
    pub note: Option<&'static str>,
}

pub fn related(path: &str, fees: &Fees) -> Option<Related> {
    use Level::{Advanced, Basic, Expert};
    let mut parts = path.trim_start_matches('/').split('/');
    let area = parts.next()?;
    let group = parts.next().unwrap_or_default();
    let service = parts.next().unwrap_or_default();

    // Leave specialist work such as TikTok campaigns and bespoke integrations
    // open for consultation instead of quoting a Google/Facebook or setup fee.
    let (id, tier) = match (area, group, service) {
        ("phan-mem", "#sw-need-crm", _) => ("crm", None),
        ("phan-mem", "#sw-need-data", _) => ("du-lieu-phan-tich", None),
        ("phan-mem", "", _) => ("phan-mem", Some(Basic)),
        ("phan-mem", _, _) => ("phan-mem", None),
        ("dich-vu", "website-landing-page", "landing-page") => ("landing-page", Some(Basic)),
        ("dich-vu", "website-landing-page", "" | "website-doanh-nghiep") => {
            ("website", Some(Basic))
        }
        ("dich-vu", "website-landing-page", "tich-hop-he-thong") => ("automation", None),
        ("dich-vu", "website-landing-page", _) => ("website", None),
        ("dich-vu", "quang-cao-da-kenh", "" | "google-ads" | "facebook-ads") => {
            ("quang-cao", Some(Basic))
        }
        ("dich-vu", "quang-cao-da-kenh", _) => ("quang-cao", None),
        ("dich-vu", "seo", "seo-tong-the" | "content-seo" | "seo-website") => {
            ("seo-bai-viet", None)
        }
        ("dich-vu", "seo", "local-seo") => ("seo", Some(Expert)),
        ("dich-vu", "seo", "seo-onpage" | "keyword-research") => ("seo", Some(Advanced)),
        ("dich-vu", "seo", "" | "seo-audit") => ("seo", Some(Basic)),
        ("dich-vu", "seo", _) => ("seo", None),
        ("dich-vu", "social-media", "facebook-content" | "content-plan") => {
            ("content-marketing", Some(Basic))
        }
        ("dich-vu", "social-media", "reels" | "short-video") => ("content-video", None),
        ("dich-vu", "social-media", "" | "quan-tri-fanpage" | "lich-dang-noi-dung") => {
            ("social-media", Some(Basic))
        }
        ("dich-vu", "social-media", _) => ("social-media", None),
        ("dich-vu", "ai-tu-dong-hoa", "crm-automation") => ("automation", Some(Advanced)),
        ("dich-vu", "ai-tu-dong-hoa", "ai-agent" | "ai-customer-care") => {
            ("automation", Some(Expert))
        }
        ("dich-vu", "ai-tu-dong-hoa", "" | "workflow-automation") => ("automation", Some(Basic)),
        ("dich-vu", "ai-tu-dong-hoa", _) => ("automation", None),
        (
            "dich-vu",
            "du-lieu-phan-tich",
            "" | "ga4" | "google-tag-manager" | "conversion-tracking",
        ) => ("du-lieu-phan-tich", Some(Basic)),
        ("dich-vu", "du-lieu-phan-tich", "ads-reporting" | "dashboard") => {
            ("du-lieu-phan-tich", Some(Advanced))
        }
        ("dich-vu", "du-lieu-phan-tich", _) => ("du-lieu-phan-tich", None),
        ("dich-vu", "crm-quan-ly-khach-hang", "" | "trien-khai-crm" | "lead-pipeline") => {
            ("crm", Some(Basic))
        }
        ("dich-vu", "crm-quan-ly-khach-hang", _) => ("crm", None),
        ("dich-vu", "tu-van-chien-luoc", "" | "digital-strategy") => {
            ("tu-van-chien-luoc", Some(Basic))
        }
        ("dich-vu", "tu-van-chien-luoc", _) => ("tu-van-chien-luoc", None),
        _ => return None,
    };

    if let Some(bundle) = find_bundle(id) {
        return Some(Related {
            title: format!("Gói {}", bundle.name()),
            href: bundle.path(),
            amount: Some(fees.starting(id)?.label()),
            note: bundle.select().fee_note(),
        });
    }
    let group = find(id)?;
    let level = tier.filter(|level| *level != Basic);
    let offer = group.select(level, &[]);
    let amount = tier
        .and_then(|level| fees.0.get(id)?.get(level as usize))
        .map(|fee| fee.label());
    Some(Related {
        note: tier.and_then(|_| offer.fee_note()),
        title: if tier.is_some() {
            offer.title
        } else {
            format!("Xem các gói {}", group.name)
        },
        href: offer.href,
        amount,
    })
}
