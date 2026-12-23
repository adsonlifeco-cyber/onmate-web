use crate::{client, files, navigation, pages};
use anyhow::{bail, ensure, Context, Result};
use fs2::FileExt;
use serde_json::{json, Value};
use std::{
    collections::{BTreeMap, BTreeSet},
    env, fs,
    io::Write,
    path::Path,
    process::{Command, Stdio},
};

fn node(script: &str) -> Command {
    let mut cmd = Command::new(env::var_os("ONMATE_NODE").unwrap_or_else(|| "node".into()));
    cmd.arg(script).stderr(Stdio::inherit());
    cmd
}

fn read_json(mut cmd: Command, request: Option<Value>) -> Result<Value> {
    let mut child = cmd
        .stdin(if request.is_some() {
            Stdio::piped()
        } else {
            Stdio::null()
        })
        .stdout(Stdio::piped())
        .spawn()
        .context("Node.js is required for the CMS adapters")?;
    if let Some(payload) = request {
        let input = serde_json::to_vec(&payload)?;
        let written = child.stdin.take().unwrap().write_all(&input);
        if let Err(error) = written {
            let _ = child.wait();
            return Err(error.into());
        }
    }
    let output = child.wait_with_output()?;
    ensure!(output.status.success(), "Adapter failed: {cmd:?}");
    Ok(serde_json::from_slice(&output.stdout)?)
}

fn redirect(file: &str) -> String {
    let target = if file.ends_with("/website-ban-hang/index.html") {
        "/dich-vu/website-landing-page/website-ban-hang/"
    } else {
        "/dich-vu/"
    };
    format!(
        r#"<!doctype html><html lang="vi"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Dịch vụ ONMATE</title><meta name="robots" content="noindex">
    <link rel="canonical" href="{target}"><meta http-equiv="refresh" content="0;url={target}">
    </head><body><a href="{target}">Xem dịch vụ ONMATE</a></body></html>"#
    )
}

fn styles(file: &str) -> String {
    let mut sheets = vec!["studio", "flow"];
    if file.starts_with("dich-vu/") {
        if file != "dich-vu/index.html" {
            sheets.extend(["service", "ink-guide", "guide-work"]);
        }
        if file.starts_with("dich-vu/website-landing-page/") {
            sheets.push("website");
        }
    }
    if matches!(file, "index.html" | "dich-vu/index.html") {
        sheets.push("cinema");
    }
    if file == "gioi-thieu/index.html" {
        sheets.push("profile");
    }
    if !file.starts_with("dich-vu/") {
        sheets.push("ink-pages");
    }
    if file.starts_with("tron-goi/") {
        sheets.push("packages");
    }
    let mut html = String::new();
    for sheet in sheets {
        html.push_str(&format!(
            r#"<link rel="stylesheet" data-identity href="/studio/{sheet}.css">"#
        ));
    }
    html.push_str(r#"<link rel="preload" href="/studio/onmate_bg.wasm" as="fetch" type="application/wasm" crossorigin>"#);
    html.push_str(r#"<script type="module" src="/studio/site.js"></script>"#);
    html
}

fn public_files(stage: &Path, urls: &Value) -> Result<()> {
    let mut xml = String::from("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">");
    for url in urls.as_array().context("Missing sitemap URLs")? {
        let location = url
            .as_str()
            .context("Invalid sitemap URL")?
            .replace('&', "&amp;");
        xml.push_str(&format!("<url><loc>{location}</loc></url>"));
    }
    xml.push_str("</urlset>\n");
    fs::write(stage.join("sitemap.xml"), xml)?;
    fs::write(stage.join("robots.txt"),"User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /auth\nSitemap: https://onmate.vn/sitemap.xml\n")?;
    fs::write(
        stage.join("_routes.json"),
        serde_json::to_vec_pretty(&json!({
            "version":1, "include":["/auth","/auth/*","/admin","/admin/*","/api/cms","/api/cms/*"], "exclude":[]
        }))?,
    )?;
    let mut headers = fs::OpenOptions::new()
        .create(true)
        .append(true)
        .open(stage.join("_headers"))?;
    headers.write_all(b"\n/admin/*\n  X-Robots-Tag: noindex, nofollow\n  Cache-Control: no-store\n  Referrer-Policy: no-referrer\n")?;
    Ok(())
}

pub fn build() -> Result<()> {
    let flags: Vec<_> = env::args().skip(1).collect();
    let flag = |name: &str| flags.iter().any(|arg| arg == name);
    let local = flag("--local");
    let review = flag("--review") || flag("--studio");
    let preview = review || flag("--preview");
    let drafts = flag("--drafts") || env::var("CMS_INCLUDE_DRAFTS").as_deref() == Ok("1");
    let root = env::current_dir()?;
    let reports = root.join("reports");
    let parent = if flag("--studio") {
        reports.join("studio-preview")
    } else if review {
        reports.join("local-preview")
    } else {
        root.clone()
    };
    fs::create_dir_all(&reports)?;
    fs::create_dir_all(&parent)?;
    let lock = fs::File::options()
        .create(true)
        .truncate(false)
        .write(true)
        .open(reports.join("onmate-build.lock"))?;
    lock.lock_exclusive()?;
    let stage = parent.join(".build-staging");
    for folder in [
        &reports,
        &parent,
        &stage,
        &parent.join("build"),
        &parent.join(".build-previous"),
    ] {
        ensure!(
            !folder.is_symlink(),
            "Unexpected build symlink: {}",
            folder.display()
        );
    }
    if !parent.join("build").exists() && parent.join(".build-previous").is_dir() {
        fs::rename(parent.join(".build-previous"), parent.join("build"))?;
    }
    let assembly = client::compile()?;
    let sources = files::snapshot()?;
    let adapter = |script: &str| {
        let mut cmd = node(script);
        cmd.env("CMS_INCLUDE_DRAFTS", if drafts { "1" } else { "0" })
            .env("ONMATE_OUTPUT_DIR", &stage);
        cmd
    };
    let model = read_json(adapter("tools/site-input.mjs"), None)?;
    let model: pages::Model = serde_json::from_value(model)?;
    let menus = model.navigation.render_all()?;
    let (pages, sections, fees) = pages::render(model)?;
    let discovery = crate::packages::Discovery::new(fees)?;
    if stage.exists() {
        fs::remove_dir_all(&stage)?;
    }
    fs::create_dir(&stage)?;
    files::copy_sources(&stage, &sources)?;
    client::emit(&assembly, &stage)?;
    let mut html_files: BTreeSet<_> = files::list(&stage)?
        .into_iter()
        .filter(|f| f.ends_with(".html"))
        .collect();
    for file in &html_files {
        if file.starts_with("dich-vu/thuong-mai-dien-tu/") {
            fs::write(stage.join(file), redirect(file))?;
        }
    }
    for page in &pages {
        let file = format!("{}index.html", &page.route[1..]);
        ensure!(html_files.insert(file.clone()), "Duplicate page {file}");
        fs::create_dir_all(stage.join(&page.route[1..]))?;
    }
    crate::packages::write_scope_files(&stage)?;
    let mut report = read_json(
        adapter("tools/site-adapter.mjs"),
        Some(json!({
            "pages":pages,"sections":sections,"local":local,"preview":preview,"files":html_files
        })),
    )?;
    // Integrations provide the CMS/SEO edits. Rust owns the final page writes.
    let mut html = report
        .as_object_mut()
        .and_then(|data| data.remove("rendered"))
        .context("Missing CMS output")?;
    let rendered = html.as_object_mut().context("Invalid CMS output")?;
    let mut expected = BTreeMap::new();
    for file in &html_files {
        let page = rendered
            .remove(file)
            .with_context(|| format!("Missing page: {file}"))?;
        let Value::String(mut content) = page else {
            bail!("Invalid rendered page: {file}");
        };
        if !file.starts_with("admin/") {
            navigation::install(&mut content, file, &menus)?;
            discovery.install(&mut content, file)?;
            let end = content
                .find("</head>")
                .with_context(|| format!("Missing head in {file}"))?;
            content.insert_str(end, &styles(file));
        }
        fs::write(stage.join(file), &content)?;
        expected.insert(file, content);
    }
    ensure!(rendered.is_empty(), "Unexpected pages from adapter");
    public_files(&stage, &report["urls"])?;
    report.as_object_mut().unwrap().remove("urls");
    let status = adapter("tools/build-functions.mjs")
        .arg("--compile")
        .status()?;
    ensure!(status.success(), "Cloudflare Pages compilation failed");
    let verified = read_json(adapter("tools/check.mjs"), None)?;
    report.as_object_mut().unwrap().extend(
        verified
            .as_object()
            .context("Invalid check report")?
            .clone(),
    );
    for (file, content) in expected {
        ensure!(
            fs::read(stage.join(file))? == content.as_bytes(),
            "Unexpected HTML changes: {file}"
        );
    }
    report["changedOutsideBlog"] = json!([]);
    if sources != files::snapshot()? {
        bail!("Source changed during build. Run the build again.");
    }
    report["includeDrafts"] = json!(drafts);
    report["generator"] = json!("onmate-web (Rust)");
    report["changedSource"] = json!([]);
    files::publish(&parent)?;
    let output = serde_json::to_string_pretty(&report)?;
    fs::write(
        if review { &parent } else { &reports }.join("build.json"),
        &output,
    )?;
    println!("{output}");
    Ok(())
}
