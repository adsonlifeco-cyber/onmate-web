use anyhow::{ensure, Context, Result};
use minijinja::{context, Environment, UndefinedBehavior};
use onmate_ui::catalog::{related, Fees};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};

#[derive(Deserialize)]
pub struct Model {
    home: Value,
    services: Vec<String>,
    pub navigation: crate::navigation::Navigation,
    articles: Vec<Value>,
    categories: Value,
    icons: Value,
    layout: Value,
    form: String,
    channels: String,
    crumbs: String,
}

#[derive(Serialize)]
pub struct Page {
    pub route: String,
    html: String,
}

pub(crate) struct Layout<'a> {
    template: minijinja::Template<'a, 'a>,
    shared: &'a Value,
}

impl Layout<'_> {
    pub(crate) fn page(
        &self,
        route: String,
        title: &str,
        description: &str,
        main: String,
        post: Option<&Value>,
    ) -> Result<Page> {
        let html = self.template.render(context! {
            layout => self.shared, blog => route.starts_with("/blog/"),
            package_lead => route.starts_with("/tron-goi/") && main.contains("data-lead-form"),
            route => &route, title, description, main, post,
        })?;
        Ok(Page { route, html })
    }
}

fn text<'a>(data: &'a Value, key: &str) -> Result<&'a str> {
    data[key]
        .as_str()
        .with_context(|| format!("Missing field {key}"))
}

fn slug<'a>(data: &'a Value, key: &str) -> Result<&'a str> {
    let id = text(data, key)?;
    ensure!(
        !id.is_empty()
            && id
                .bytes()
                .all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || c == b'-'),
        "Invalid route slug: {id}"
    );
    Ok(id)
}

fn journal(
    env: &Environment,
    layout: &Layout,
    model: &Model,
    fees: &Fees,
    pages: &mut Vec<Page>,
) -> Result<()> {
    let view = env.get_template("journal.html")?;
    let articles = &model.articles;
    let picks: Vec<_> = [4, 3, 1, 2]
        .iter()
        .filter_map(|&i| articles.get(i))
        .take(2)
        .collect();
    let index = view.render(context! {
        article => None::<&Value>, articles, featured => articles.first(), picks,
        categories => &model.categories, icons => &model.icons, crumbs => &model.crumbs,
        form => &model.form, channels => &model.channels,
    })?;
    pages.push(layout.page(
        "/blog/".into(),
        "Blog marketing, quảng cáo và AI cho doanh nghiệp",
        "Hướng dẫn đọc chỉ số Google Ads, đo chuyển đổi bằng GA4, cải thiện SEO và ứng dụng AI vào marketing. Chọn chủ đề phù hợp với vấn đề doanh nghiệp đang gặp.",
        index,
        None,
    )?);
    for (i, article) in articles.iter().enumerate() {
        let main = view.render(context! {
            offer => related(text(article, "serviceHref")?, fees),
            article, newer => i.checked_sub(1).and_then(|n| articles.get(n)),
            older => articles.get(i + 1), icons => &model.icons, channels => &model.channels,
        })?;
        pages.push(layout.page(
            format!("/blog/{}/", slug(article, "slug")?),
            text(article, "title")?,
            text(article, "excerpt")?,
            main,
            Some(article),
        )?);
    }
    Ok(())
}

pub fn environment() -> Result<Environment<'static>> {
    let mut env = Environment::new();
    env.set_undefined_behavior(UndefinedBehavior::Strict);
    // Keep URL slashes literal for existing DOM transforms. Only trusted fragments use |safe.
    env.set_formatter(|out, state, value| {
        if !value.is_safe() {
            if let Some(s) = value.as_str() {
                let escaped = s
                    .replace('&', "&amp;")
                    .replace('<', "&lt;")
                    .replace('>', "&gt;")
                    .replace('"', "&quot;");
                return Ok(out.write_str(&escaped)?);
            }
        }
        minijinja::escape_formatter(out, state, value)
    });
    Ok(env)
}

pub fn render(model: Model) -> Result<(Vec<Page>, Value, Fees)> {
    let mut env = environment()?;
    env.add_filter("vnd", onmate_ui::catalog::format_vnd);
    env.add_template(
        "package-price.html",
        include_str!("../templates/package-price.html"),
    )?;
    env.add_template(
        "package-index.html",
        include_str!("../templates/package-index.html"),
    )?;
    env.add_template("packages.html", include_str!("../templates/packages.html"))?;
    env.add_template(
        "package-media.html",
        include_str!("../templates/package-media.html"),
    )?;
    env.add_template(
        "package-proof.html",
        include_str!("../templates/package-proof.html"),
    )?;
    env.add_template(
        "package-lead.html",
        include_str!("../templates/package-lead.html"),
    )?;
    env.add_template(
        "package-bundle.html",
        include_str!("../templates/package-bundle.html"),
    )?;
    env.add_template(
        "offer-link.html",
        include_str!("../templates/offer-link.html"),
    )?;
    env.add_template("journal.html", include_str!("../templates/journal.html"))?;
    env.add_template("home.html", include_str!("../templates/home.html"))?;
    env.add_template("layout.html", include_str!("../templates/layout.html"))?;
    let layout = Layout {
        template: env.get_template("layout.html")?,
        shared: &model.layout,
    };
    let mut pages = Vec::new();
    let fees = crate::packages::render(
        &env,
        &layout,
        &model.icons,
        &model.services,
        &model.channels,
        &mut pages,
    )?;
    journal(&env, &layout, &model, &fees, &mut pages)?;
    let mut home = model.home;
    home["logos"] = json!("<!-- ONMATE LOGOS -->");
    home["website_price"] = json!(fees
        .starting("website")
        .context("Missing website fee")?
        .label());
    home["ads_price"] = json!(fees
        .starting("quang-cao")
        .context("Missing ad fee")?
        .label());
    home["combined"] = json!(fees
        .starting("website-quang-cao")
        .context("Missing combined fee")?);
    let intro = env.get_template("home.html")?.render(home)?;
    let sections = json!({"intro":intro,"faq":include_str!("../templates/faq.html").trim()});
    Ok((pages, sections, fees))
}
