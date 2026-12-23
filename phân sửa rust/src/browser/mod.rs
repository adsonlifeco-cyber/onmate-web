//! Browser bindings. The server already supplies the content and direct links.
mod menu;
mod picker;
mod quote;

use wasm_bindgen::prelude::*;
use web_sys::{Document, Element, Event, EventTarget, HtmlElement, Window};

type Result<T = ()> = std::result::Result<T, JsValue>;

fn window() -> Window {
    web_sys::window().expect("ONMATE runs in a browser")
}

fn document() -> Document {
    window().document().expect("Missing browser document")
}

fn required<T>(value: Option<T>, name: &str) -> Result<T> {
    value.ok_or_else(|| JsValue::from_str(&format!("Missing element: {name}")))
}

fn one(root: &Element, selector: &str) -> Result<Element> {
    required(root.query_selector(selector)?, selector)
}

fn all(root: &Element, selector: &str) -> Result<Vec<Element>> {
    let nodes = root.query_selector_all(selector)?;
    Ok((0..nodes.length())
        .filter_map(|index| nodes.item(index))
        .map(|node| node.unchecked_into())
        .collect())
}

fn focus(element: &Element) -> Result {
    element.unchecked_ref::<HtmlElement>().focus()
}

fn target(event: &Event) -> Option<Element> {
    event.target()?.dyn_into().ok()
}

fn listen(host: &EventTarget, kind: &str, handler: impl Fn(Event) -> Result + 'static) -> Result {
    // Delegated listeners live for the page lifetime, including back/forward cache restores.
    let callback = Closure::<dyn Fn(Event)>::new(move |event| {
        if let Err(error) = handler(event) {
            web_sys::console::error_1(&error);
        }
    });
    host.add_event_listener_with_callback(kind, callback.as_ref().unchecked_ref())?;
    callback.forget();
    Ok(())
}

fn query_values(name: &str) -> Vec<String> {
    let query = window().location().search().unwrap_or_default();
    form_urlencoded::parse(query.trim_start_matches('?').as_bytes())
        .filter(|(key, _)| key == name)
        .map(|(_, value)| value.into_owned())
        .collect()
}

fn pathname() -> String {
    let path = window().location().pathname().unwrap_or_default();
    path.strip_suffix("index.html").unwrap_or(&path).to_string()
}

#[wasm_bindgen(js_name = setupStudio)]
pub fn setup_studio(
    catalog: js_sys::Map,
    plans: js_sys::Map,
    demo: js_sys::Function,
) -> Result<quote::Quote> {
    if let Some(header) = document().query_selector(".pow-header")? {
        if header.query_selector("#pow-navigation")?.is_some() {
            menu::mount(header, demo)?;
        }
    }
    let quote = quote::mount(catalog, plans)?;
    if let Some(root) = document().get_element_by_id("packages") {
        picker::mount(root, quote.clone())?;
    }
    Ok(quote)
}
