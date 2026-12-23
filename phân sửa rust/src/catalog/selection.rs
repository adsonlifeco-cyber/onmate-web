use super::{find, find_bundle, Bundle, Group, Level, Text};
use form_urlencoded::{parse, Serializer};
use serde::Serialize;

#[derive(Serialize)]
pub struct Selection {
    pub id: Text,
    pub service: Text,
    #[serde(skip)]
    pub level: Option<Level>,
    #[serde(skip)]
    pub extras: Vec<Text>,
    pub title: String,
    pub href: String,
    pub items: Vec<Text>,
    pub contact: String,
}

fn contact(service: &str, title: &str) -> String {
    let inquiry = Serializer::new(String::new())
        .append_pair("service", service)
        .append_pair("project", title)
        .finish();
    format!("/lien-he/?{inquiry}#bieu-mau")
}

impl Bundle {
    pub fn select(&self) -> Selection {
        let title = format!("Gói {}", self.name());
        Selection {
            id: self.id,
            service: self.service,
            level: None,
            extras: Vec::new(),
            href: self.path(),
            items: self.parts.to_vec(),
            contact: contact(self.service, &title),
            title,
        }
    }
}

impl Group {
    pub fn select(&self, level: Option<Level>, extras: &[&str]) -> Selection {
        let mut href = self.path();
        let mut title = format!("Gói {}", self.name);
        let mut items = if let Some(level) = level {
            href.push_str(level.id());
            href.push('/');
            title.push(' ');
            title.push_str(level.name());
            self.offer(level).focus.to_vec()
        } else {
            self.steps.iter().map(|&(name, _)| name).collect()
        };
        // Use catalogue order so saved and shared links always have the same identity.
        let mut query = Serializer::new(String::new());
        let mut selected = Vec::new();
        for &(id, name, _) in self.options {
            if extras.contains(&id) {
                selected.push(id);
                query.append_pair("them", id);
                title.push_str(super::EXTRA_SEPARATOR);
                title.push_str(name);
                items.push(name);
            }
        }
        let query = query.finish();
        if !query.is_empty() {
            href.push('?');
            href.push_str(&query);
        }
        Selection {
            id: self.id,
            service: self.service,
            level,
            extras: selected,
            contact: contact(self.service, &title),
            title,
            href,
            items,
        }
    }
}

pub fn from_link(link: &str) -> Option<Selection> {
    let path = link.strip_prefix("/tron-goi/")?;
    let (path, hash) = path.split_once('#').unwrap_or((path, ""));
    let (path, query) = path.split_once('?').unwrap_or((path, ""));
    let path = path.strip_suffix("index.html").unwrap_or(path);
    if let Some(id) = path.strip_prefix("tiet-kiem/") {
        return Some(find_bundle(id.strip_suffix('/').unwrap_or(id))?.select());
    }
    let params = parse(query.as_bytes());
    let mut extras = Vec::new();
    let mut legacy_plan = None;
    for (key, value) in params {
        match key.as_ref() {
            "them" => extras.push(value),
            "goi" => legacy_plan = Some(value),
            _ => {}
        }
    }
    let (id, level) = if path.is_empty() {
        // A landing page used to be an option on the Website tab.
        if hash == "website" && legacy_plan.as_deref() == Some("landing-page") {
            ("landing-page", None)
        } else {
            (hash, legacy_plan.as_deref().and_then(Level::find))
        }
    } else {
        let path = path.strip_suffix('/').unwrap_or(path);
        match path.split_once('/') {
            Some((id, tier)) => (id, Some(Level::find(tier)?)),
            None => (path, None),
        }
    };
    let ids: Vec<&str> = extras.iter().map(|value| value.as_ref()).collect();
    Some(find(id)?.select(level, &ids))
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::catalog::{groups, LEVELS};
    use std::collections::HashSet;

    #[test]
    fn shared_links_restore_the_same_quote_for_every_combination() {
        let mut links = HashSet::new();
        for group in groups() {
            for level in std::iter::once(None).chain(LEVELS.map(Some)) {
                for mask in 0..(1 << group.options.len()) {
                    let extras: Vec<_> = group
                        .options
                        .iter()
                        .enumerate()
                        .filter(|(i, _)| mask & (1 << i) != 0)
                        .map(|(_, &(id, _, _))| id)
                        .rev()
                        .collect();
                    let expected = group.select(level, &extras);
                    assert!(
                        links.insert(expected.href.clone()),
                        "Duplicate configuration: {}",
                        expected.href
                    );
                    let actual = from_link(&expected.href).unwrap();
                    assert_eq!(actual.href, expected.href);
                    assert_eq!(actual.level.map(Level::id), level.map(Level::id));
                    assert!(actual.extras.iter().eq(extras.iter().rev()));
                    assert_eq!(actual.title, expected.title);
                    assert_eq!(actual.items, expected.items);
                    assert_eq!(actual.items.len(), 3 + extras.len());
                    assert_eq!(actual.service, group.service);
                    let params = actual
                        .contact
                        .strip_prefix("/lien-he/?")
                        .unwrap()
                        .strip_suffix("#bieu-mau")
                        .unwrap();
                    let fields: Vec<_> = parse(params.as_bytes()).collect();
                    assert_eq!(fields[0], ("service".into(), group.service.into()));
                    assert_eq!(fields[1], ("project".into(), expected.title.into()));
                }
            }
        }
    }

    #[test]
    fn legacy_tabs_restore_packages_and_supported_add_ons() {
        for (saved, canonical) in [
            ("/tron-goi/?goi=landing-page&them=crm#website", "/tron-goi/landing-page/?them=crm"),
            ("/tron-goi/index.html#vps", "/tron-goi/vps/"),
            ("/tron-goi/#automation", "/tron-goi/automation/"),
            ("/tron-goi/?goi=nang-cao#website", "/tron-goi/website/nang-cao/"),
            ("/tron-goi/content-marketing/chuyen-sau/index.html?them=dang-bai&them=crm&them=video&them=video#hang-muc",
             "/tron-goi/content-marketing/chuyen-sau/?them=video&them=dang-bai"),
        ] {
            assert_eq!(from_link(saved).unwrap().href, canonical);
        }
    }

    #[test]
    fn bundles_have_distinct_links_and_keep_their_scope_in_a_quote() {
        for bundle in crate::catalog::BUNDLES {
            let link = format!("{}index.html?utm_source=share#hang-muc", bundle.path());
            let restored = from_link(&link).unwrap();
            assert_eq!(restored.href, bundle.path());
            assert_eq!(restored.title, format!("Gói {}", bundle.name()));
            assert_eq!(restored.items, bundle.parts);
            assert_eq!(restored.service, bundle.service);
            assert!(find(restored.id).is_none());
            assert!(restored.extras.is_empty() && restored.level.is_none());
            assert!(restored
                .contact
                .contains(&format!("service={}&", bundle.service)));
        }
    }

    #[test]
    fn ignore_unknown_selections_and_in_page_links() {
        for link in [
            "/dich-vu/seo/",
            "/tron-goi/",
            "/tron-goi/#nhom-2",
            "/tron-goi/tiet-kiem/",
            "/tron-goi/tiet-kiem/website/",
            "/tron-goi/tiet-kiem/seo-bai-viet/co-ban/",
            "/tron-goi/unknown/co-ban/",
            "/tron-goi/hosting/unknown/",
            "/tron-goi/hosting/nang-cao/extra/",
        ] {
            assert!(from_link(link).is_none(), "{link}");
        }
    }
}
