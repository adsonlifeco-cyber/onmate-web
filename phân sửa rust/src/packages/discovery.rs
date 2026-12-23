//! Bring the catalogue to the service pages assembled by the CMS adapter.
use anyhow::{Context, Result};
use minijinja::{context, Environment};
use onmate_ui::catalog::{related, Fees};

pub(crate) struct Discovery {
    view: Environment<'static>,
    fees: Fees,
    summary: String,
}

impl Discovery {
    pub fn new(fees: Fees) -> Result<Self> {
        let mut view = crate::pages::environment()?;
        view.add_template(
            "offer-link.html",
            include_str!("../../templates/offer-link.html"),
        )?;
        // No extra request or pricing copy in the WASM bundle. Only forms need
        // client-side totals. Escaping '<' prevents an embedded end tag.
        let json = serde_json::to_string(&fees)?.replace('<', r"\u003c");
        let summary = format!(r#"<script type="application/json" id="st-fees">{json}</script>"#);
        Ok(Self {
            view,
            fees,
            summary,
        })
    }

    pub fn install(&self, content: &mut String, file: &str) -> Result<()> {
        if content.contains("data-lead-form") {
            let end = content
                .rfind("</body>")
                .with_context(|| format!("Missing body in {file}"))?;
            content.insert_str(end, &self.summary);
        }
        let route = format!("/{}", file.trim_end_matches("index.html"));
        let Some(offer) = related(&route, &self.fees) else {
            return Ok(());
        };
        let marker = if route == "/phan-mem/" {
            r#"<div class="sw-copy">"#
        } else {
            r#"<div class="hero-copy">"#
        };
        let Some(start) = content.find(marker) else {
            return Ok(());
        };
        let actions = content[start..]
            .find(r#"<div class="ctas">"#)
            .with_context(|| format!("Missing cover actions in {file}"))?;
        let link = self
            .view
            .get_template("offer-link.html")?
            .render(context! { offer })?;
        content.insert_str(start + actions, &link);
        Ok(())
    }
}
