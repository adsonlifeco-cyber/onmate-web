//! Long-form package descriptions belong to the static site, not the WASM download.
mod campaign;
mod content;
mod landing;
mod search;
mod software;
mod workshop;

use super::{examples, Example, Text};
use anyhow::{ensure, Context, Result};
use onmate_ui::catalog::{find, Selection, BUNDLES};
use serde::Serialize;
use std::{collections::HashSet, fs, path::Path};

#[derive(Serialize)]
struct WorkGroup {
    title: Text,
    timing: Text,
    highlight: Text,
    // Each row gives the task, the amount included and the exact work to be done.
    rows: &'static [(Text, Text, Text)],
    acceptance: Text,
}

#[derive(Serialize)]
struct Plan {
    milestones: &'static [(Text, Text, Text)],
    groups: &'static [WorkGroup],
}

impl Plan {
    fn csv(&self) -> String {
        // Excel uses the UTF-8 marker to recognise Vietnamese on Windows.
        let mut csv = String::from("\u{feff}STT,Nhóm công việc,Thời gian,Hạng mục,Khối lượng,Chi tiết thực hiện,Nghiệm thu theo nhóm\r\n");
        let mut number = 0;
        for group in self.groups {
            for &(task, amount, detail) in group.rows {
                number += 1;
                csv.push_str(&number.to_string());
                for cell in [
                    group.title,
                    group.timing,
                    task,
                    amount,
                    detail,
                    group.acceptance,
                ] {
                    csv.push_str(",\"");
                    csv.push_str(&cell.replace('"', "\"\""));
                    csv.push('"');
                }
                csv.push_str("\r\n");
            }
        }
        csv
    }
}

pub(crate) fn write_scope_files(stage: &Path) -> Result<()> {
    for scope in SCOPES {
        let bundle =
            onmate_ui::catalog::find_bundle(scope.id).context("Missing bundle for plan")?;
        let dir = stage.join(bundle.path().trim_start_matches('/'));
        fs::write(dir.join("hang-muc.csv"), scope.plan.csv())?;
    }
    Ok(())
}

#[derive(Serialize)]
struct Question {
    title: Text,
    answer: Text,
    alternative: Option<(Text, Text)>,
}

#[derive(Serialize)]
pub(super) struct Scope {
    id: Text,
    pub related: &'static [Text],
    photo: Text,
    alt: Text,
    summary: Text,
    headline: [Text; 2],
    pub intro: Text,
    example: Example,
    question: Text,
    follow_up: Text,
    faq: &'static [Question],
    plan: &'static Plan,
    preparation: Text,
    separate: Text,
    terms: Text,
}

#[derive(Serialize)]
pub(super) struct Offer {
    pub selection: Selection,
    pub scope: &'static Scope,
    site: Option<examples::Site>,
    title: [Text; 2],
    work_count: usize,
    pub price: super::pricing::Estimate,
}

pub(super) fn offers(services: &[String], seen: &mut HashSet<Text>) -> Result<Vec<Offer>> {
    ensure!(SCOPES.len() == BUNDLES.len(), "Check package descriptions");
    let mut offers = Vec::new();
    for bundle in BUNDLES {
        let id = bundle.id;
        ensure!(seen.insert(id), "Duplicate package: {id}");
        ensure!(
            services.iter().any(|s| s == bundle.service),
            "Missing form choice for {id}"
        );
        let scope = SCOPES
            .iter()
            .find(|scope| scope.id == id)
            .with_context(|| format!("Missing scope for {id}"))?;
        ensure!(
            scope.related.iter().all(|group| find(group).is_some()),
            "Unknown individual service for {id}"
        );
        ensure!(
            !scope.plan.groups.is_empty()
                && scope
                    .plan
                    .groups
                    .iter()
                    .all(|g| !g.rows.is_empty() && !g.acceptance.is_empty()),
            "Missing handover items for {id}"
        );
        ensure!(
            scope.plan.milestones.len() == 3 && scope.example.image != scope.photo,
            "Check milestones and sample for {id}"
        );
        let work_count = scope.plan.groups.iter().map(|group| group.rows.len()).sum();
        offers.push(Offer {
            selection: bundle.select(),
            price: super::pricing::bundle(id)?,
            site: examples::site(id, None),
            scope,
            title: bundle.title,
            work_count,
        });
    }
    Ok(offers)
}

const SCOPES: &[Scope] = &[
    workshop::PACKAGE,
    campaign::PACKAGE,
    search::PACKAGE,
    content::PACKAGE,
    landing::PACKAGE,
    software::PACKAGE,
];
