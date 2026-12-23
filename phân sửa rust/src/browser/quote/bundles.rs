//! Combine packages in the current form without losing a draft message or contact details.
use super::{
    catalog, document, focus, listen, one, target, Element, HtmlElement, Item, JsCast, Rc, Result,
    State,
};
use web_sys::{HtmlSelectElement, KeyboardEvent};

fn add_option(parent: &Element, id: &str, label: &str) -> Result {
    let option = document().create_element("option")?;
    option.set_attribute("value", id)?;
    option.set_text_content(Some(label));
    parent.append_child(&option)?;
    Ok(())
}

pub(super) struct Chooser {
    toggle: Element,
    fields: HtmlElement,
    group: HtmlSelectElement,
    level: HtmlSelectElement,
    submit: HtmlElement,
    preview: HtmlElement,
    amount: Element,
    note: Element,
    link: Element,
}

impl Chooser {
    pub(super) fn new(panel: &Element) -> Result<Self> {
        let group = one(panel, "[data-family]")?;
        let savings = document().create_element("optgroup")?;
        savings.set_attribute("label", "Trọn gói tiết kiệm")?;
        for bundle in catalog::BUNDLES {
            add_option(&savings, bundle.id, &bundle.name())?;
        }
        group.append_child(&savings)?;
        for family in catalog::FAMILIES {
            let section = document().create_element("optgroup")?;
            section.set_attribute("label", family.name)?;
            for item in family.groups {
                add_option(&section, item.id, item.name)?;
            }
            group.append_child(&section)?;
        }
        let level = one(panel, "[data-level]")?;
        for tier in catalog::LEVELS {
            add_option(&level, tier.id(), tier.name())?;
        }
        Ok(Self {
            toggle: one(panel, "[aria-controls=st-bundles]")?,
            fields: one(panel, "#st-bundles")?.dyn_into()?,
            group: group.dyn_into()?,
            level: level.dyn_into()?,
            submit: one(panel, "#st-bundles button")?.dyn_into()?,
            preview: one(panel, ".st-package-preview")?.dyn_into()?,
            amount: one(panel, "[data-preview-fee]")?,
            note: one(panel, "[data-preview-note]")?,
            link: one(panel, "[data-preview-link]")?,
        })
    }

    fn open(&self, open: bool) -> Result {
        self.fields.set_hidden(!open);
        self.toggle
            .set_attribute("aria-expanded", if open { "true" } else { "false" })?;
        self.toggle
            .set_text_content(Some(if open { "Đóng" } else { "+ Thêm gói" }));
        if open {
            self.preview.set_hidden(true);
            self.group.set_value("");
            self.level.set_hidden(false);
            self.level.set_value("");
            self.level.set_disabled(true);
            self.submit.set_attribute("disabled", "")?;
            self.submit.set_text_content(Some("Thêm"));
            focus(&self.group)
        } else {
            focus(&self.toggle)
        }
    }

    fn selection(&self, selected: &[Item]) -> Option<catalog::Selection> {
        let id = self.group.value();
        if let Some(bundle) = catalog::find_bundle(&id) {
            return Some(bundle.select());
        }
        let group = catalog::find(&id)?;
        let level = catalog::Level::find(&self.level.value());
        let extras = selected
            .iter()
            .find(|item| item.package == Some(group.id))
            .and_then(|item| catalog::from_link(&item.href))
            .map(|item| item.extras)
            .unwrap_or_default();
        Some(group.select(level, &extras))
    }

    pub(super) fn update(&self, selected: &[Item], fees: &catalog::Fees) -> Result {
        if self.fields.hidden() {
            return Ok(());
        }
        let group = self.group.value();
        let existing = selected.iter().find(|item| item.package == Some(&group));
        let bundled = catalog::find_bundle(&group).is_some();
        if let Some(offer) = self.selection(selected) {
            let mut amount = if !bundled && offer.level.is_none() && offer.extras.is_empty() {
                fees.starting(offer.id).map(catalog::Fee::label)
            } else {
                fees.estimate(&offer)
            };
            if let Some(label) = amount.as_mut().filter(|_| !offer.extras.is_empty()) {
                label.push_str(&format!(" · {} dịch vụ bổ sung", offer.extras.len()));
            }
            self.amount.set_text_content(amount.as_deref());
            self.note.set_text_content(offer.fee_note());
            self.link.set_attribute("href", &offer.href)?;
            self.preview.set_hidden(false);
        } else {
            self.preview.set_hidden(true);
        }
        self.level.set_hidden(bundled);
        self.level.set_disabled(group.is_empty() || bundled);
        self.submit
            .set_text_content(Some(if bundled && existing.is_some() {
                "Đã thêm"
            } else if existing.is_some() {
                "Đổi gói"
            } else {
                "Thêm"
            }));
        let disabled = if bundled {
            existing.is_some()
        } else {
            self.level.value().is_empty() || group.is_empty()
        };
        self.submit
            .toggle_attribute_with_force("disabled", disabled)?;
        Ok(())
    }

    fn apply(&self, cart: &State) -> Result {
        let Some(offer) = self.selection(&cart.selected.borrow()) else {
            return Ok(());
        };
        if offer.level.is_none() && catalog::find_bundle(offer.id).is_none() {
            return Ok(());
        }
        cart.insert(offer.into());
        cart.save()?;
        self.open(false)
    }
}

pub(super) fn bind(state: &Rc<State>, chooser: &Rc<Chooser>) -> Result {
    let control = chooser.clone();
    listen(&chooser.toggle, "click", move |_| {
        control.open(control.fields.hidden())
    })?;
    let control = chooser.clone();
    let cart = state.clone();
    listen(&chooser.fields, "change", move |event| {
        if target(&event).is_some_and(|el| el.has_attribute("data-family")) {
            control.level.set_value("");
        }
        control.update(&cart.selected.borrow(), &cart.fees)
    })?;
    let control = chooser.clone();
    let cart = state.clone();
    listen(&chooser.submit, "click", move |_| control.apply(&cart))?;
    let control = chooser.clone();
    listen(&chooser.fields, "keydown", move |event| {
        if event.unchecked_ref::<KeyboardEvent>().key() == "Escape" {
            event.prevent_default();
            control.open(false)?;
        }
        Ok(())
    })
}
