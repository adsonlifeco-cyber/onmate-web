use super::{all, listen, one, pathname, query_values, quote::Quote, target, window, Result};
use crate::catalog::{self, Group, Level, Selection};
use wasm_bindgen::{JsCast, JsValue};
use web_sys::{
    Element, HtmlDetailsElement, HtmlInputElement, MouseEvent, PageTransitionEvent,
    ScrollIntoViewOptions, ScrollLogicalPosition, Url,
};

fn legacy_tab() -> Result {
    let location = window().location();
    let link = format!("{}{}{}", pathname(), location.search()?, location.hash()?);
    if let Some(selection) = catalog::from_link(&link) {
        location.replace(&selection.href)?;
    }
    Ok(())
}

fn choice_label(link: &Element, offer: &Selection, saved: Option<&Selection>) -> Result {
    let label = match saved {
        Some(plan) if plan.href == offer.href => "Xem yêu cầu",
        Some(plan) if plan.level == offer.level => "Cập nhật",
        Some(plan) if plan.level.is_some() => "Đổi gói",
        _ => "Tư vấn ngay",
    };
    one(link, "[data-choice]")?.set_text_content(Some(label));
    link.set_attribute("aria-label", &format!("{label} – {}", offer.title))
}

#[derive(Clone)]
struct Picker {
    root: Element,
    group: &'static Group,
    level: Option<Level>,
    quote: Quote,
}

impl Picker {
    fn refresh(&self, update_url: bool) -> Result {
        let checked: Vec<String> = all(&self.root, "input[name=them]:checked")?
            .into_iter()
            .filter_map(|element| element.get_attribute("value"))
            .collect();
        let extras: Vec<&str> = checked.iter().map(String::as_str).collect();
        // An add-on request keeps the customer's chosen tier.
        let saved = self.quote.package(self.group.id);
        let saved_level = saved.as_ref().and_then(|plan| plan.level);
        let level = self.level.or(saved_level);
        let selection = self.group.select(level, &extras);
        for link in all(&self.root, "[data-inquiry]")? {
            link.set_attribute("href", &selection.contact)?;
            link.set_attribute("data-inquiry", &selection.href)?;
        }
        let link = one(&self.root, "[data-inquiry]")?;
        choice_label(&link, &selection, saved.as_ref())?;
        // Each inline request follows the current package, independently of the shared quote.
        super::quote::package_title(
            &one(&self.root, "[data-consult-title]")?,
            &selection,
            self.quote.fees(),
            false,
        )?;
        let cost = self.quote.fees().estimate(&selection);
        one(&self.root, "[data-consult-fee]")?.set_text_content(cost.as_deref());
        one(&self.root, "[data-consult-note]")?
            .set_text_content(cost.as_ref().and_then(|_| selection.fee_note()));
        let form = one(&self.root, "#pkg-form")?;
        super::quote::set_quote(&form, &format!("Tư vấn: {}", selection.title))?;
        // An explicitly cleared set must survive fragment navigation and reload.
        let cleared =
            extras.is_empty() && saved.as_ref().is_some_and(|plan| !plan.extras.is_empty());
        let query = selection
            .href
            .split_once('?')
            .map_or(if cleared { "them=" } else { "" }, |(_, query)| query);
        for link in all(&self.root, "[data-switch]")? {
            link.unchecked_ref::<web_sys::HtmlAnchorElement>()
                .set_search(query);
        }
        for card in all(&self.root, "[data-tier]")? {
            let id = card.get_attribute("data-tier").unwrap_or_default();
            let selected = saved_level.is_some_and(|level| level.id() == id);
            one(&card, "[data-current-plan]")?
                .unchecked_into::<web_sys::HtmlElement>()
                .set_hidden(!selected);
        }
        let label = match checked.len() {
            0 if self.level.is_none() => String::new(),
            0 => "Tùy chọn".into(),
            n if self.level.is_none() => format!("({n})"),
            n => format!("Đã chọn {n} mục"),
        };
        one(&self.root, "output")?.set_text_content(Some(&label));
        let extra_cost = selection.extras_cost();
        let subtotal = one(&self.root, "[data-subtotal]")?.unchecked_into::<web_sys::HtmlElement>();
        subtotal.set_hidden(extra_cost == 0);
        let estimate = one(&subtotal, "[data-estimate]")?;
        let base = estimate
            .get_attribute("data-estimate")
            .and_then(|text| text.parse::<u64>().ok())
            .ok_or_else(|| JsValue::from_str("Missing package price"))?;
        estimate.set_text_content(Some(&catalog::format_vnd(base + extra_cost)));
        if update_url {
            // Keep the current fragment and campaign parameters when sharing a configuration.
            let url = Url::new(&window().location().href()?)?;
            let params = url.search_params();
            params.delete("them");
            if cleared {
                params.append("them", "");
            }
            for id in extras {
                params.append("them", id);
            }
            let history = window().history()?;
            history.replace_state_with_url(&history.state()?, "", Some(&url.href()))?;
        }
        Ok(())
    }

    fn restore(&self, initial: bool) -> Result {
        let mut extras = query_values("them");
        // Explicit link choices take precedence over the saved configuration.
        if self.level.is_none() && extras.is_empty() {
            if let Some(saved) = self.quote.package(self.group.id) {
                extras.extend(saved.extras.into_iter().map(String::from));
            }
        }
        for field in all(&self.root, "input[name=them]")? {
            let input = field.unchecked_into::<HtmlInputElement>();
            let checked = extras.contains(&input.value());
            // defaultChecked preserves clicks made before WebAssembly finished loading.
            if initial {
                input.set_default_checked(checked);
            } else {
                input.set_checked(checked);
            }
        }
        if let Some(custom) = self.root.query_selector(".pkg-custom")? {
            let hash = window().location().hash()?;
            if matches!(hash.as_str(), "#hang-muc" | "#dich-vu-di-kem") {
                custom.unchecked_into::<HtmlDetailsElement>().set_open(true);
            }
        }
        self.refresh(false)
    }
}

pub fn mount(root: Element, quote: Quote) -> Result {
    if pathname() == "/tron-goi/" {
        listen(&window(), "hashchange", |_| legacy_tab())?;
        legacy_tab()?;
    } else if root.has_attribute("data-package") {
        mount_group(&root, quote.clone())?;
    } else if let Some(id) = root.get_attribute("data-bundle") {
        let bundle =
            catalog::find_bundle(&id).ok_or_else(|| JsValue::from_str("Unknown bundle"))?;
        let selection = bundle.select();
        let link = one(&root, "[data-inquiry]")?;
        let cart = quote.clone();
        let refresh = move || choice_label(&link, &selection, cart.package(bundle.id).as_ref());
        refresh()?;
        listen(&window(), "pageshow", move |_| refresh())?;
        if let Some(toggle) = root.query_selector("[data-plan-toggle]")? {
            let chapters = one(&root, "#pkg-chapters")?;
            listen(&toggle, "click", move |_| {
                let expand = chapters.query_selector("details:not([open])")?.is_some();
                for section in all(&chapters, "details")? {
                    section
                        .unchecked_ref::<HtmlDetailsElement>()
                        .set_open(expand);
                }
                Ok(())
            })?;
            toggle.remove_attribute("hidden")?;
        }
    }
    if let Some(proof) = root.query_selector(".pkg-proof")? {
        // On narrow screens the sample can be taller than the photo it replaces.
        let details = one(&proof, "details")?;
        listen(&details, "toggle", move |_| {
            let options = ScrollIntoViewOptions::new();
            options.set_block(ScrollLogicalPosition::Nearest);
            proof.scroll_into_view_with_scroll_into_view_options(&options);
            Ok(())
        })?;
    }
    if root.has_attribute("data-package") || root.has_attribute("data-bundle") {
        bind_inquiry(&root, quote)?;
    }
    root.set_attribute("data-ready", "true")
}

fn mount_group(root: &Element, quote: Quote) -> Result {
    let id = root.get_attribute("data-package").unwrap_or_default();
    let group = catalog::find(&id).ok_or_else(|| JsValue::from_str("Unknown package"))?;
    let level = root
        .get_attribute("data-plan")
        .as_deref()
        .and_then(Level::find);
    let picker = Picker {
        root: root.clone(),
        group,
        level,
        quote,
    };
    picker.restore(true)?;
    let changed = picker.clone();
    listen(root, "change", move |event| {
        if target(&event)
            .and_then(|element| element.get_attribute("name"))
            .as_deref()
            == Some("them")
        {
            changed.refresh(true)?;
        }
        Ok(())
    })?;
    let restored = picker.clone();
    listen(&window(), "popstate", move |_| restored.restore(false))?;
    listen(&window(), "pageshow", move |event| {
        if event.unchecked_ref::<PageTransitionEvent>().persisted() {
            picker.restore(false)?;
        }
        Ok(())
    })
}

fn bind_inquiry(root: &Element, quote: Quote) -> Result {
    listen(root, "click", move |event| {
        let mouse = event.unchecked_ref::<MouseEvent>();
        if mouse.button() != 0
            || mouse.ctrl_key()
            || mouse.meta_key()
            || mouse.shift_key()
            || mouse.alt_key()
        {
            return Ok(());
        }
        let Some(element) = target(&event) else {
            return Ok(());
        };
        if let Some(link) = element.closest("[data-inquiry]")? {
            if let Some(path) = link.get_attribute("data-inquiry") {
                if quote.add(&path)? {
                    event.prevent_default();
                }
            }
        }
        Ok(())
    })
}
