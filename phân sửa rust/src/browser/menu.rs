use super::{all, document, focus, listen, one, pathname, required, target, window, Result};
use js_sys::Function;
use std::rc::Rc;
use wasm_bindgen::prelude::*;
use web_sys::{Element, Event, HtmlElement, KeyboardEvent, MediaQueryList, PointerEvent};

struct Menu {
    header: Element,
    nav: Element,
    toggle: Element,
    disclosure: Element,
    trigger: Element,
    panel: Element,
    categories: Element,
    detail: Element,
    compact: MediaQueryList,
    phone: MediaQueryList,
    demo: Function,
}

fn hidden(element: &Element, hide: bool) {
    element.unchecked_ref::<HtmlElement>().set_hidden(hide);
}

fn expanded(element: &Element) -> bool {
    element.get_attribute("aria-expanded").as_deref() == Some("true")
}

fn media(query: &str) -> Result<MediaQueryList> {
    required(window().match_media(query)?, query)
}

impl Menu {
    fn reset_scroll(&self) {
        self.panel.set_scroll_top(0);
        self.nav.set_scroll_top(0);
    }

    fn mobile(&self, open: bool) -> Result {
        self.header
            .class_list()
            .toggle_with_force("mobile-nav-open", open)?;
        self.toggle
            .set_attribute("aria-expanded", if open { "true" } else { "false" })?;
        self.toggle
            .set_attribute("aria-label", if open { "Đóng menu" } else { "Mở menu" })?;
        if open {
            self.reset_scroll();
            focus(&one(&self.nav, "a")?)
        } else {
            self.services(false)
        }
    }

    fn services(&self, open: bool) -> Result {
        self.trigger
            .set_attribute("aria-expanded", if open { "true" } else { "false" })?;
        self.nav
            .class_list()
            .toggle_with_force("showing-services", open)?;
        hidden(&self.panel, !open);
        self.index(false)?;
        if open && self.phone.matches() {
            focus(&one(&self.panel, ".menu-back")?)?;
        }
        Ok(())
    }

    fn index(&self, restore_focus: bool) -> Result {
        let previous = self.categories.query_selector("[aria-expanded=true]")?;
        if let Some(choice) = &previous {
            choice.set_attribute("aria-expanded", "false")?;
            self.demo.call0(&JsValue::NULL)?;
        }
        if let Some(category) = self
            .detail
            .query_selector("[data-category]:not([hidden])")?
        {
            hidden(&category, true);
        }
        hidden(&self.detail, true);
        hidden(&self.categories, false);
        self.panel.class_list().remove_1("showing-category")?;
        self.reset_scroll();
        if let Some(choice) = previous.filter(|_| restore_focus) {
            focus(&choice)?;
        }
        Ok(())
    }

    fn category(&self, choice: &Element) -> Result {
        let id = required(choice.get_attribute("data-group"), "data-group")?;
        let group = one(&self.detail, &format!("[data-category='{id}']"))?;
        choice.set_attribute("aria-expanded", "true")?;
        self.panel.class_list().add_1("showing-category")?;
        hidden(&self.categories, true);
        hidden(&self.detail, false);
        hidden(&group, false);
        if !self.compact.matches() {
            self.preview(&one(&group, "li")?)?;
        }
        self.reset_scroll();
        focus(&one(&self.detail, ".category-back")?)
    }

    fn preview(&self, row: &Element) -> Result {
        if self.compact.matches() {
            return Ok(());
        }
        if let Some(previous) = self.detail.query_selector("li.is-demo")? {
            previous.class_list().remove_1("is-demo")?;
        }
        let group = required(row.closest("[data-category]")?, "service group")?;
        row.class_list().add_1("is-demo")?;
        let id = required(group.get_attribute("data-category"), "data-category")?;
        let index = required(row.get_attribute("data-i"), "data-i")?;
        self.demo.call2(&JsValue::NULL, &id.into(), &index.into())?;
        Ok(())
    }

    fn click(&self, event: Event) -> Result {
        let Some(element) = target(&event) else {
            return Ok(());
        };
        let Some(button) = element.closest("button, a, .menu-shade")? else {
            return Ok(());
        };
        if button == self.toggle {
            return self.mobile(!expanded(&self.toggle));
        }
        if button == self.trigger {
            let mouse = event
                .dyn_ref::<PointerEvent>()
                .is_some_and(|p| p.pointer_type() == "mouse");
            if !self.compact.matches() && mouse {
                self.services(false)?;
                if pathname() == "/dich-vu/" {
                    window().scroll_to_with_x_and_y(0.0, 0.0);
                    return Ok(());
                }
                return window().location().assign("/dich-vu/");
            }
            return self.services(!expanded(&self.trigger));
        }
        if button.has_attribute("data-group") {
            return self.category(&button);
        }
        match button.get_attribute("data-back").as_deref() {
            Some("services") => return self.index(true),
            Some("main") => {
                self.services(false)?;
                return focus(&self.trigger);
            }
            _ => {}
        }
        if button.matches("a, .menu-shade")? {
            self.mobile(false)?;
            if button.matches(".menu-shade")? {
                focus(&self.toggle)?;
            }
        }
        Ok(())
    }

    fn key(&self, event: Event) -> Result {
        let key = event.unchecked_ref::<KeyboardEvent>();
        let active = document().active_element();
        match key.key().as_str() {
            "Escape" if self.panel.class_list().contains("showing-category") => self.index(true)?,
            "Escape" if expanded(&self.trigger) => {
                self.services(false)?;
                focus(&self.trigger)?;
            }
            "Escape" if expanded(&self.toggle) => {
                self.mobile(false)?;
                focus(&self.toggle)?;
            }
            "ArrowDown" if active.as_ref() == Some(&self.trigger) => {
                self.services(true)?;
                focus(&one(&self.categories, "button")?)?;
            }
            "Tab" if expanded(&self.toggle) => {
                let controls = all(&self.header, "a[href],button:not([disabled])")?;
                let visible: Vec<_> = controls
                    .iter()
                    .filter(|e| e.unchecked_ref::<HtmlElement>().offset_height() > 0)
                    .collect();
                if let (Some(&first), Some(&last)) = (visible.first(), visible.last()) {
                    if key.shift_key() && active.as_ref() == Some(first) {
                        focus(last)?;
                    } else if !key.shift_key() && active.as_ref() == Some(last) {
                        focus(first)?;
                    } else {
                        return Ok(());
                    }
                }
            }
            _ => return Ok(()),
        }
        event.prevent_default();
        Ok(())
    }
}

pub fn mount(header: Element, demo: Function) -> Result {
    let menu = Rc::new(Menu {
        nav: one(&header, "#pow-navigation")?,
        toggle: one(&header, ".mobile-nav-toggle")?,
        disclosure: one(&header, ".services-disclosure")?,
        trigger: one(&header, ".services-trigger")?,
        panel: one(&header, "#services-mega")?,
        categories: one(&header, ".category-index")?,
        detail: one(&header, "#category-detail")?,
        compact: media("(max-width: 1100px)")?,
        phone: media("(max-width: 660px)")?,
        header,
        demo,
    });
    let m = menu.clone();
    listen(&menu.header, "click", move |event| m.click(event))?;
    let m = menu.clone();
    listen(&menu.header, "keydown", move |event| m.key(event))?;
    for event_name in ["focusin", "pointerdown"] {
        let m = menu.clone();
        listen(&document(), event_name, move |event| {
            let Some(element) = target(&event) else {
                return Ok(());
            };
            if expanded(&m.toggle) && !m.header.contains(Some(&element)) {
                m.mobile(false)?;
            } else if !m.compact.matches()
                && expanded(&m.trigger)
                && !m.disclosure.contains(Some(&element))
            {
                m.services(false)?;
            }
            Ok(())
        })?;
    }
    let m = menu.clone();
    listen(&menu.disclosure, "pointerenter", move |event| {
        if !m.compact.matches()
            && event.unchecked_ref::<PointerEvent>().pointer_type() == "mouse"
            && !expanded(&m.trigger)
        {
            m.services(true)?;
        }
        Ok(())
    })?;
    let m = menu.clone();
    listen(&menu.disclosure, "pointerleave", move |event| {
        if !m.compact.matches() && event.unchecked_ref::<PointerEvent>().pointer_type() == "mouse" {
            let menu = m.clone();
            let close = Closure::once_into_js(move || {
                if !menu.compact.matches()
                    && !menu
                        .disclosure
                        .matches(":hover, :has(:focus-visible)")
                        .unwrap_or(false)
                {
                    if let Err(error) = menu.services(false) {
                        web_sys::console::error_1(&error);
                    }
                }
            });
            window().set_timeout_with_callback_and_timeout_and_arguments_0(
                close.unchecked_ref(),
                180,
            )?;
        }
        Ok(())
    })?;
    for name in ["pointerover", "focusin"] {
        let m = menu.clone();
        listen(&menu.detail, name, move |event| {
            if let Some(element) = target(&event) {
                if let Some(row) = element.closest("li[data-i]:not(.is-demo)")? {
                    m.preview(&row)?;
                }
            }
            Ok(())
        })?;
    }
    for breakpoint in [&menu.compact, &menu.phone] {
        let m = menu.clone();
        listen(breakpoint, "change", move |_| m.mobile(false))?;
    }
    let m = menu.clone();
    listen(&window(), "pagehide", move |_| m.mobile(false))?;
    menu.header.set_attribute("data-menu-ready", "true")
}
