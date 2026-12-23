use crate::pages::environment;
use anyhow::{ensure, Context, Result};
use minijinja::{context, Template};
use serde::{Deserialize, Serialize};

#[derive(Deserialize, Serialize)]
pub struct Navigation {
    links: Vec<Link>,
    groups: Vec<Group>,
}

#[derive(Deserialize, Serialize)]
struct Link {
    title: String,
    href: String,
}

#[derive(Deserialize, Serialize)]
struct Group {
    title: String,
    href: String,
    children: Vec<Link>,
}

pub const MOUNT: &str = r#"<div id="header-navigation"></div>"#;
const SCRIPT: &str = r#"<script type="module" src="/navigation.js?v=menu-8"></script>"#;

impl Navigation {
    pub fn render_all(&self) -> Result<Vec<(String, String)>> {
        let mut env = environment()?;
        env.add_template(
            "navigation.html",
            include_str!("../templates/navigation.html"),
        )?;
        let view = env.get_template("navigation.html")?;
        // The active section is the only part of the navigation that differs by route.
        let mut sections = Vec::new();
        for link in &self.links {
            let prefix = link.href.split('#').next().unwrap_or_default();
            sections.push((prefix.to_string(), self.render(&view, &link.href)?));
        }
        sections.push(("/dich-vu/".into(), self.render(&view, "/dich-vu/")?));
        sections.push((String::new(), self.render(&view, "")?));
        Ok(sections)
    }

    fn render(&self, view: &Template, active: &str) -> Result<String> {
        Ok(view.render(context! { nav => self, active })?)
    }
}

pub fn install(content: &mut String, file: &str, sections: &[(String, String)]) -> Result<()> {
    if !content.contains(MOUNT) {
        return Ok(());
    }
    ensure!(content.contains(SCRIPT), "Missing header script in {file}");
    let route = format!("/{}", file.strip_suffix("index.html").unwrap_or(file));
    let (_, menu) = sections
        .iter()
        .find(|(prefix, _)| {
            if prefix == "/" {
                route == "/"
            } else {
                route.starts_with(prefix)
            }
        })
        .expect("Navigation includes a fallback");
    // The static CTA should match the hydrated navigation, even on a slow connection.
    if let Some(start) = content.find(r#"<a class="contact" href="#) {
        let end = start
            + content[start..]
                .find("</a>")
                .with_context(|| format!("Unclosed contact link in {file}"))?
            + 4;
        let service = if route == "/phan-mem/" {
            Some("phan-mem")
        } else {
            route
                .strip_prefix("/dich-vu/")
                .and_then(|s| s.split('/').next())
                .filter(|s| !s.is_empty())
        };
        let contact = service.map(|id| format!("/lien-he/?service={id}#bieu-mau"));
        let target = if content.contains(r#"id="pkg-form""#) {
            "#nhan-tu-van"
        } else if content.contains(r#"id="pu-final""#) || content.contains(r#"id="bl""#) {
            "#tu-van"
        } else if content.contains(r#"id="ct""#) {
            "#bieu-mau"
        } else if content.contains(r#"id="lf""#) {
            "#lien-he"
        } else {
            contact.as_deref().unwrap_or("/lien-he/#bieu-mau")
        };
        content.replace_range(
            start..end,
            &format!(r#"<a class="contact" href="{target}">Tư vấn ngay</a>"#),
        );
    }
    // The shared studio entry point initializes both menu and quote interactions.
    *content = content.replacen(MOUNT, menu, 1).replacen(SCRIPT, "", 1);
    Ok(())
}
