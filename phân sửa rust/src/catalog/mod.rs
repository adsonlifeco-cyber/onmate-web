//! The generator and the WebAssembly client share this catalogue and URL format.
mod bundles;
mod digital;
mod fees;
mod marketing;
mod related;
mod selection;
mod software;

pub use bundles::{find_bundle, Bundle, BUNDLES};
pub use fees::{Fee, Fees};
pub use related::related;
pub use selection::{from_link, Selection};

use serde::Serialize;

type Text = &'static str;
pub(crate) const EXTRA_SEPARATOR: &str = " · ";

/// Unit fees shared by individual offers, add-ons and discounted packages (VND).
pub mod rates {
    pub const DOMAIN_COM_YEAR: u64 = 350_000;
    pub const HOSTING_6GB_YEAR: u64 = 650_000;
    pub const SITE_CARE_30_DAYS: u64 = 1_000_000;
    pub const SEO_ARTICLE: u64 = 200_000;
    pub const FANPAGE_POST: u64 = 125_000;
    pub const POST_IMAGE: u64 = 75_000;
    pub const VIDEO_EDIT: u64 = 400_000;
    pub const TRACKING_SETUP: u64 = 1_000_000;
    pub const ADS_30_DAYS: u64 = 2_000_000;
    pub const LANDING_DESIGN: u64 = 3_200_000;
    pub const APPOINTMENT_FORM: u64 = 800_000;
}

/// Format whole đồng consistently in both generated HTML and the WASM picker.
pub fn format_vnd(amount: u64) -> String {
    let digits = amount.to_string();
    let mut result = String::new();
    for (index, digit) in digits.chars().enumerate() {
        if index > 0 && (digits.len() - index) % 3 == 0 {
            result.push('.');
        }
        result.push(digit);
    }
    result.push_str("\u{a0}₫");
    result
}

#[derive(Serialize)]
pub struct Family {
    pub name: Text,
    pub groups: &'static [Group],
}

#[derive(Serialize)]
pub struct Group {
    pub id: Text,
    pub name: Text,
    pub service: Text,
    pub lead: Text,
    /// What to clarify with a client before quoting this service.
    pub question: Text,
    pub advice: Text,
    /// Each tier answers these questions in the same order.
    pub criteria: &'static [Text],
    pub tiers: [Offer; 3],
    pub steps: [(Text, Text); 3],
    pub options: &'static [(Text, Text, u64)],
}

#[derive(Serialize)]
pub struct Offer {
    pub image: Text,
    pub goal: Text,
    pub headline: [Text; 2],
    pub focus: [Text; 3],
    pub handover: Text,
    pub details: &'static [Text],
}

#[derive(Clone, Copy, Eq, PartialEq)]
pub enum Level {
    Basic,
    Advanced,
    Expert,
}

pub const LEVELS: [Level; 3] = [Level::Basic, Level::Advanced, Level::Expert];

impl Level {
    pub fn id(self) -> Text {
        match self {
            Self::Basic => "co-ban",
            Self::Advanced => "nang-cao",
            Self::Expert => "chuyen-sau",
        }
    }
    pub fn name(self) -> Text {
        match self {
            Self::Basic => "Cơ bản",
            Self::Advanced => "Nâng cao",
            Self::Expert => "Chuyên sâu",
        }
    }

    pub fn find(id: &str) -> Option<Self> {
        LEVELS.into_iter().find(|level| level.id() == id)
    }
}

pub static FAMILIES: &[Family] = &[
    Family {
        name: "Website & hạ tầng",
        groups: digital::GROUPS,
    },
    Family {
        name: "Marketing",
        groups: marketing::GROUPS,
    },
    Family {
        name: "Phần mềm & dữ liệu",
        groups: software::GROUPS,
    },
];

pub fn groups() -> impl Iterator<Item = &'static Group> {
    FAMILIES.iter().flat_map(|family| family.groups)
}

pub fn find(id: &str) -> Option<&'static Group> {
    groups().find(|group| group.id == id)
}

impl Group {
    pub fn offer(&self, level: Level) -> &Offer {
        &self.tiers[level as usize]
    }

    pub fn path(&self) -> String {
        format!("/tron-goi/{}/", self.id)
    }
}
