//! Cart shared by package pages, the service picker, and the existing lead forms.
mod bundles;
use super::{
    all, document, focus, listen, one, pathname, query_values, required, target, window, Result,
};
use crate::catalog;
use js_sys::{Array, Function, Map, Reflect, JSON};
use std::{cell::RefCell, rc::Rc};
use wasm_bindgen::prelude::*;
use web_sys::{
    Blob, BlobPropertyBag, CustomEvent, Element, Event, EventInit, HtmlAnchorElement,
    HtmlDetailsElement, HtmlElement, HtmlInputElement, HtmlTextAreaElement, PageTransitionEvent,
    Url,
};

const KEY: &str = "onmate:quote:services";
const CONTACT: &str = "/lien-he/#bieu-mau";

struct Item {
    href: String,
    package: Option<&'static str>,
    title: String,
    service: String,
    items: Vec<String>,
}

impl From<catalog::Selection> for Item {
    fn from(mut choice: catalog::Selection) -> Self {
        // Optional services are listed separately with their prices.
        choice
            .items
            .truncate(choice.items.len() - choice.extras.len());
        Self {
            href: choice.href,
            package: Some(choice.id),
            title: choice.title,
            service: choice.service.to_string(),
            items: choice.items.into_iter().map(String::from).collect(),
        }
    }
}

fn has_package(items: &[Item]) -> bool {
    items.iter().any(|item| item.package.is_some())
}

// Keep the full catalogue title in saved requests, with a short, expandable version on screen.
pub(super) fn package_title(
    container: &Element,
    choice: &catalog::Selection,
    fees: &catalog::Fees,
    linked: bool,
) -> Result {
    let name = document().create_element(if linked { "a" } else { "span" })?;
    if linked {
        name.set_attribute("href", &choice.href)?;
    }
    name.set_text_content(choice.title.split(catalog::EXTRA_SEPARATOR).next());
    container.set_text_content(None);
    container.append_child(&name)?;
    if choice.extras.is_empty() {
        return Ok(());
    }
    let details = document().create_element("details")?;
    details.set_class_name("st-extras");
    let summary = document().create_element("summary")?;
    summary.set_text_content(Some(&format!("{} dịch vụ bổ sung", choice.extras.len())));
    details.append_child(&summary)?;
    let list = document().create_element("dl")?;
    for (title, price) in fees.breakdown(choice) {
        let row = document().create_element("div")?;
        let label = document().create_element("dt")?;
        label.set_text_content(Some(&title));
        let amount = document().create_element("dd")?;
        amount.set_text_content(Some(&price));
        row.append_child(&label)?;
        row.append_child(&amount)?;
        list.append_child(&row)?;
    }
    details.append_child(&list)?;
    container.append_child(&details)?;
    Ok(())
}

struct State {
    catalog: Map,
    plans: Map,
    fees: Rc<catalog::Fees>,
    selected: RefCell<Vec<Item>>,
    header: Option<Element>,
    initial_target: String,
    form: Option<LeadForm>,
    change: RefCell<Option<Function>>,
}

#[wasm_bindgen]
#[derive(Clone)]
pub struct Quote(Rc<State>);

fn property(object: &JsValue, name: &str) -> Option<JsValue> {
    Reflect::get(object, &name.into()).ok()
}

impl State {
    fn package(&self, id: &str) -> Option<catalog::Selection> {
        self.selected
            .borrow()
            .iter()
            .find(|item| item.package == Some(id))
            .and_then(|item| catalog::from_link(&item.href))
    }

    fn item(&self, path: &str) -> Option<Item> {
        if let Some(selection) = catalog::from_link(path) {
            return Some(selection.into());
        }
        let key = JsValue::from_str(path);
        let service = self.catalog.get(&key);
        let group = property(&service, "group")?;
        let child = property(&service, "child")?;
        let plan = self.plans.get(&key);
        let title = property(&plan, "title")
            .and_then(|title| title.as_string())
            .or_else(|| property(&child, "title")?.as_string())?;
        let items = property(&plan, "items")
            .and_then(|items| serde_wasm_bindgen::from_value(items).ok())
            .unwrap_or_default();
        Some(Item {
            href: path.to_string(),
            package: None,
            title,
            items,
            service: if path.starts_with("/phan-mem/") {
                "phan-mem".into()
            } else {
                property(&group, "slug")?.as_string()?
            },
        })
    }

    fn insert(&self, item: Item) {
        let mut selected = self.selected.borrow_mut();
        if let Some(old) = selected.iter_mut().find(|old| {
            old.href == item.href || (item.package.is_some() && old.package == item.package)
        }) {
            *old = item;
        } else {
            selected.push(item);
        }
    }

    fn restore(&self) {
        let paths = window()
            .session_storage()
            .ok()
            .flatten()
            .and_then(|storage| storage.get_item(KEY).ok().flatten())
            .and_then(|data| JSON::parse(&data).ok())
            .filter(Array::is_array);
        self.selected.borrow_mut().clear();
        if let Some(paths) = paths {
            for value in Array::from(&paths).iter() {
                if let Some(item) = value.as_string().and_then(|path| self.item(&path)) {
                    self.insert(item);
                }
            }
        }
    }

    fn save(&self) -> Result<bool> {
        let paths: Array = self
            .selected
            .borrow()
            .iter()
            .map(|item| JsValue::from_str(&item.href))
            .collect();
        let data = String::from(JSON::stringify(&paths)?);
        let saved = window()
            .session_storage()
            .ok()
            .flatten()
            .is_some_and(|store| store.set_item(KEY, &data).is_ok());
        self.refresh()?;
        Ok(saved)
    }

    fn refresh(&self) -> Result {
        let selected = self.selected.borrow();
        if let Some(link) = &self.header {
            // With no saved quote, the visitor can request the package they are viewing.
            let target = if selected.is_empty() {
                self.initial_target.as_str()
            } else {
                self.form.as_ref().map_or(CONTACT, |form| form.target)
            };
            link.set_attribute("href", target)?;
            let label = if selected.is_empty() {
                "Tư vấn ngay".into()
            } else {
                format!("Tư vấn ({})", selected.len())
            };
            link.set_text_content(Some(&label));
        }
        if let Some(form) = &self.form {
            form.refresh(&selected)?;
        }
        if let Some(change) = self.change.borrow().as_ref() {
            change.call0(&JsValue::NULL)?;
        }
        Ok(())
    }
}

fn topics(items: &[Item]) -> String {
    items
        .iter()
        .map(|item| item.title.as_str())
        .collect::<Vec<_>>()
        .join(" • ")
}

impl Quote {
    pub(super) fn fees(&self) -> &catalog::Fees {
        &self.0.fees
    }

    pub(super) fn package(&self, id: &str) -> Option<catalog::Selection> {
        self.0.package(id)
    }
}

#[wasm_bindgen]
impl Quote {
    pub fn show_offer(&self, container: &Element, path: &str, fallback: &str) -> Result {
        container.set_text_content(None);
        let Some(offer) = catalog::related(path, &self.0.fees) else {
            container.set_text_content(Some(fallback));
            return Ok(());
        };
        if offer.amount.is_none() && !fallback.is_empty() {
            let note = document().create_element("p")?;
            note.set_text_content(Some(fallback));
            container.append_child(&note)?;
        }
        let link = document().create_element("a")?;
        link.set_class_name("st-related");
        link.set_attribute("href", &offer.href)?;
        let title = document().create_element("span")?;
        title.set_class_name("st-related-name");
        title.set_text_content(Some(&format!("{} ↗", offer.title)));
        link.append_child(&title)?;
        if let Some(amount) = offer.amount {
            let price = document().create_element("span")?;
            price.set_class_name("st-related-price");
            price.set_text_content(Some(&amount));
            link.append_child(&price)?;
        }
        if let Some(note) = offer.note {
            let scope = document().create_element("span")?;
            scope.set_class_name("st-related-note");
            scope.set_text_content(Some(note));
            link.append_child(&scope)?;
        }
        container.append_child(&link)?;
        Ok(())
    }

    pub fn label(&self, button: &Element, path: &str) {
        let selected = self
            .0
            .selected
            .borrow()
            .iter()
            .any(|item| item.href == path);
        button.set_text_content(Some(if selected {
            "Xem yêu cầu →"
        } else {
            "Tư vấn ngay →"
        }));
    }

    #[wasm_bindgen(js_name = onChange)]
    pub fn on_change(&self, callback: Function) {
        *self.0.change.borrow_mut() = Some(callback);
    }

    pub fn add(&self, path: &str) -> Result<bool> {
        let Some(item) = self.0.item(path) else {
            return Ok(false);
        };
        let service = item.service.clone();
        self.0.insert(item);
        let saved = self.0.save()?;
        if let Some(form) = &self.0.form {
            form.reveal()?;
        } else if saved {
            window().location().assign(CONTACT)?;
        } else {
            let query = form_urlencoded::Serializer::new(String::new())
                .append_pair("service", &service)
                .append_pair("project", &topics(&self.0.selected.borrow()))
                .finish();
            window()
                .location()
                .assign(&format!("/lien-he/?{query}#bieu-mau"))?;
        }
        Ok(true)
    }
}

/// A new selection invalidates the prepared message, but not the visitor's inputs.
pub(super) fn set_quote(form: &Element, description: &str) -> Result {
    let old = form.get_attribute("data-quote");
    if old.as_deref() == Some(description) {
        return Ok(());
    }
    form.set_attribute("data-quote", description)?;
    if form.has_attribute("hidden") {
        let lead = required(form.closest("[data-lead]")?, "lead form")?;
        one(&lead, "[data-lf-done]")?.set_attribute("hidden", "")?;
        form.remove_attribute("hidden")?;
    }
    Ok(())
}

struct LeadForm {
    root: Element,
    target: &'static str,
    panel: Element,
    chooser: Rc<bundles::Chooser>,
    fees: Rc<catalog::Fees>,
    topic: HtmlTextAreaElement,
    limit: usize,
    initial_service: Option<String>,
    default_service: Option<String>,
}

impl LeadForm {
    fn new(root: Element, fees: Rc<catalog::Fees>) -> Result<Self> {
        let home = root.id() == "pu-final";
        let panel = document().create_element("div")?;
        panel.set_id("st-quote");
        panel.set_class_name("st");
        panel.set_inner_html(include_str!("../../templates/quote.html"));
        if home {
            let copy = required(document().query_selector(".pu-contact-copy")?, "contact")?;
            let channels = copy.query_selector(".lf-row-ch")?;
            copy.insert_before(&panel, channels.as_ref().map(|el| el.as_ref()))?;
        } else {
            root.prepend_with_node_1(&panel)?;
        }
        let topic = one(&root, "textarea[name=topic]")?.dyn_into::<HtmlTextAreaElement>()?;
        let target = match root.id().as_str() {
            "ct" => "#bieu-mau",
            "lf" => "#lien-he",
            _ => "#tu-van",
        };
        let default_service = root
            .query_selector("input[name=service]:checked")?
            .and_then(|radio| radio.get_attribute("value"))
            .filter(|id| !id.is_empty())
            .or_else(|| {
                pathname()
                    .strip_prefix("/dich-vu/")?
                    .split('/')
                    .next()
                    .map(String::from)
            });
        Ok(Self {
            root,
            fees,
            target,
            default_service,
            chooser: Rc::new(bundles::Chooser::new(&panel)?),
            panel,
            limit: topic.max_length() as usize,
            topic,
            initial_service: query_values("service")
                .into_iter()
                .next()
                .filter(|id| !id.is_empty()),
        })
    }

    fn reveal(&self) -> Result {
        if self.root.has_attribute("hidden") {
            let lead = required(self.root.closest("[data-lead]")?, "lead form")?;
            one(&lead, "[data-lf-back]")?
                .unchecked_into::<HtmlElement>()
                .click();
        }
        if let Some(anchor) = document().query_selector(self.target)? {
            anchor.scroll_into_view();
        }
        let options = web_sys::FocusOptions::new();
        options.set_prevent_scroll(true);
        one(&self.root, "[name=name]")?
            .unchecked_into::<HtmlElement>()
            .focus_with_options(&options)
    }

    fn refresh(&self, selected: &[Item]) -> Result {
        self.chooser.update(selected, &self.fees)?;
        let list = one(&self.panel, "ul")?;
        list.set_text_content(None);
        for item in selected {
            let row = document().create_element("li")?;
            if let Some(choice) = catalog::from_link(&item.href) {
                let description = document().create_element("div")?;
                package_title(&description, &choice, &self.fees, true)?;
                if let Some(text) = self.fees.estimate(&choice) {
                    let price = document().create_element("span")?;
                    price.set_class_name("st-consult-fee");
                    price.set_text_content(Some(&text));
                    description.append_child(&price)?;
                    if let Some(note) = choice.fee_note() {
                        let scope = document().create_element("span")?;
                        scope.set_class_name("st-related-note");
                        scope.set_text_content(Some(note));
                        description.append_child(&scope)?;
                    }
                }
                row.append_child(&description)?;
            } else {
                let link = document().create_element("a")?;
                link.set_attribute("href", &item.href)?;
                link.set_text_content(Some(&item.title));
                row.append_child(&link)?;
            }
            let remove = document().create_element("button")?;
            remove.set_attribute("type", "button")?;
            remove.set_attribute("data-remove", &item.href)?;
            remove.set_attribute("aria-label", &format!("Bỏ {}", item.title))?;
            remove.set_text_content(Some("×"));
            row.append_child(&remove)?;
            list.append_child(&row)?;
        }
        let empty = selected.is_empty();
        let label = if empty {
            String::new()
        } else {
            format!("Dịch vụ đã chọn ({})", selected.len())
        };
        one(&self.panel, "strong")?.set_text_content(Some(&label));
        one(&self.panel, "[data-find]")?.set_text_content(Some(if empty {
            "+ Chọn dịch vụ"
        } else {
            "+ Thêm dịch vụ"
        }));
        one(&self.panel, "[data-download]")?
            .unchecked_into::<HtmlElement>()
            .set_hidden(empty);
        let first_render = !self.root.has_attribute("data-quote");
        let description = if empty {
            String::new()
        } else {
            let action = if has_package(selected) {
                "Tư vấn"
            } else {
                "Báo giá"
            };
            format!("{action}: {}", topics(selected))
        };
        set_quote(&self.root, &description)?;
        let reserved = description.encode_utf16().count() + usize::from(!empty);
        self.topic
            .set_max_length(self.limit.saturating_sub(reserved) as i32);
        self.topic.set_custom_validity("");
        // A direct link sets the initial interest. New choices follow the first
        // selected service until the visitor sets the field manually.
        let service = self
            .initial_service
            .as_deref()
            .filter(|_| first_render || empty)
            .or_else(|| selected.first().map(|item| item.service.as_str()))
            .or(self.default_service.as_deref())
            .unwrap_or_default();
        if !self.root.has_attribute("data-chosen-service") {
            for radio in all(&self.root, "input[name=service]")? {
                let input = radio.unchecked_into::<HtmlInputElement>();
                if input.value() == service && !input.checked() {
                    self.root.set_attribute("data-automatic-service", service)?;
                    input.set_checked(true);
                    let init = EventInit::new();
                    init.set_bubbles(true);
                    input.dispatch_event(&Event::new_with_event_init_dict("change", &init)?)?;
                    break;
                }
            }
        }
        Ok(())
    }

    fn validate(&self, event: Event) -> Result {
        let quote = self.root.get_attribute("data-quote").unwrap_or_default();
        if quote.encode_utf16().count() > self.limit {
            event.prevent_default();
            event.stop_immediate_propagation();
            one(&self.panel, "strong")?.set_text_content(Some(
                "Danh sách quá dài. Hãy bỏ bớt dịch vụ để gửi yêu cầu.",
            ));
            return focus(&one(&self.panel, "button")?);
        }
        if self.topic.value().encode_utf16().count() > self.topic.max_length() as usize {
            event.prevent_default();
            event.stop_immediate_propagation();
            if let Some(details) = self.topic.closest("details")? {
                details
                    .unchecked_into::<HtmlDetailsElement>()
                    .set_open(true);
            }
            self.topic
                .set_custom_validity("Hãy rút ngắn nội dung yêu cầu.");
            self.topic.report_validity();
        }
        Ok(())
    }

    fn download(&self, items: &[Item]) -> Result {
        let (heading, filename) = if has_package(items) {
            ("Yêu cầu tư vấn", "onmate-yeu-cau-tu-van.txt")
        } else {
            ("Yêu cầu báo giá", "onmate-yeu-cau-bao-gia.txt")
        };
        let mut text = format!("ONMATE · {heading}\n\n");
        for item in items {
            if let Some(choice) = catalog::from_link(&item.href) {
                let heading = choice
                    .title
                    .split(catalog::EXTRA_SEPARATOR)
                    .next()
                    .unwrap_or_default();
                text.push_str(&format!("{heading}\n"));
                for (name, amount) in self.fees.breakdown(&choice) {
                    text.push_str(&format!("– {name}: {amount}\n"));
                }
                if let Some(estimate) = self.fees.estimate(&choice) {
                    text.push_str(&format!("{estimate}\n"));
                    if let Some(note) = choice.fee_note() {
                        text.push_str(&format!("{note}\n"));
                    }
                }
            } else {
                text.push_str(&format!("{}\n", item.title));
            }
            for task in &item.items {
                text.push_str(&format!("– {task}\n"));
            }
            text.push_str(&format!("https://onmate.vn{}\n\n", item.href));
        }
        let note = self.topic.value();
        if !note.trim().is_empty() {
            text.push_str(&format!("{}\n", note.trim()));
        }
        let budget = one(&self.root, "input[name=budget]:checked")?
            .unchecked_into::<HtmlInputElement>()
            .value();
        text.push_str(&format!(
            "Ngân sách: {budget}\nLiên hệ ONMATE · 0977 020 305"
        ));
        let options = BlobPropertyBag::new();
        options.set_type("text/plain;charset=utf-8");
        let blob = Blob::new_with_str_sequence_and_options(&Array::of1(&text.into()), &options)?;
        let url = Url::create_object_url_with_blob(&blob)?;
        let link = document()
            .create_element("a")?
            .unchecked_into::<HtmlAnchorElement>();
        link.set_href(&url);
        link.set_download(filename);
        link.click();
        let release = Closure::once_into_js(move || {
            let _ = Url::revoke_object_url(&url);
        });
        window()
            .set_timeout_with_callback_and_timeout_and_arguments_0(release.unchecked_ref(), 1000)?;
        Ok(())
    }
}

fn bind_form(state: &Rc<State>, form: &LeadForm) -> Result {
    bundles::bind(state, &form.chooser)?;
    let cart = state.clone();
    listen(&form.panel, "click", move |event| {
        let Some(button) = target(&event) else {
            return Ok(());
        };
        let form = cart.form.as_ref().unwrap();
        if let Some(path) = button.get_attribute("data-remove") {
            cart.selected.borrow_mut().retain(|item| item.href != path);
            cart.save()?;
            focus(&one(&form.panel, "button")?)?;
        } else if button.has_attribute("data-download") {
            form.download(&cart.selected.borrow())?;
        }
        Ok(())
    })?;
    let root = form.root.clone();
    listen(&form.root, "change", move |event| {
        if let Some(radio) = target(&event).and_then(|e| e.dyn_into::<HtmlInputElement>().ok()) {
            if radio.name() == "service"
                && Some(radio.value()) != root.get_attribute("data-automatic-service")
            {
                root.set_attribute("data-chosen-service", "true")?;
            }
        }
        Ok(())
    })?;
    let topic = form.topic.clone();
    listen(&form.topic, "input", move |_| {
        topic.set_custom_validity("");
        Ok(())
    })?;
    let cart = state.clone();
    let validate = Closure::<dyn Fn(Event)>::new(move |event| {
        if let Err(error) = cart.form.as_ref().unwrap().validate(event) {
            web_sys::console::error_1(&error);
        }
    });
    form.root.add_event_listener_with_callback_and_bool(
        "submit",
        validate.as_ref().unchecked_ref(),
        true,
    )?;
    validate.forget();
    let cart = state.clone();
    let root = form.root.clone();
    listen(&form.root, "lead:ready", move |event| {
        let detail = event.unchecked_ref::<CustomEvent>().detail();
        if property(&detail, "sent").and_then(|v| v.as_bool()) == Some(true) {
            // Clearing a sent request must keep its confirmation on screen.
            root.set_attribute("data-quote", "")?;
            cart.selected.borrow_mut().clear();
            cart.save()?;
        }
        Ok(())
    })
}

pub fn mount(catalog: Map, plans: Map) -> Result<Quote> {
    let fees: catalog::Fees = document()
        .get_element_by_id("st-fees")
        .and_then(|data| data.text_content())
        .and_then(|json| JSON::parse(&json).ok())
        .and_then(|data| serde_wasm_bindgen::from_value(data).ok())
        .unwrap_or_default();
    let fees = Rc::new(fees);
    let header = document().query_selector(".pow-header a.contact")?;
    let initial_target = header
        .as_ref()
        .and_then(|link| link.get_attribute("href"))
        .unwrap_or_else(|| CONTACT.to_owned());
    let state = Rc::new(State {
        fees: fees.clone(),
        catalog,
        plans,
        header,
        initial_target,
        form: document()
            .query_selector("form#pu-final, form#ct, form#lf, form#bl")?
            .map(|root| LeadForm::new(root, fees))
            .transpose()?,
        selected: RefCell::default(),
        change: RefCell::default(),
    });
    let quote = Quote(state.clone());
    state.restore();
    if let Some(form) = &state.form {
        bind_form(&state, form)?;
    }
    if state.catalog.has(&pathname().into()) {
        if let Some(actions) = document().query_selector(".hero-copy .ctas")? {
            let button = document().create_element("button")?;
            button.set_attribute("type", "button")?;
            button.set_class_name("st-add-detail");
            let cart = quote.clone();
            listen(&button, "click", move |_| cart.add(&pathname()).map(|_| ()))?;
            // The original consultation link is the fallback until WASM is ready.
            if let Some(fallback) = actions.query_selector("a.btn-ghost")? {
                fallback.remove();
            }
            actions.prepend_with_node_1(&button)?;
            let cart = quote.clone();
            let update = Closure::<dyn Fn()>::new(move || cart.label(&button, &pathname()));
            quote.on_change(update.into_js_value().unchecked_into());
        }
    }
    state.refresh()?;
    listen(&window(), "pageshow", move |event| {
        if event.unchecked_ref::<PageTransitionEvent>().persisted() {
            state.restore();
            state.refresh()?;
        }
        Ok(())
    })?;
    Ok(quote)
}
