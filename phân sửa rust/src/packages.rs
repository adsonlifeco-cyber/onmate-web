mod discovery;
mod examples;
mod pricing;
mod savings;

pub(crate) use discovery::Discovery;
pub(crate) use savings::write_scope_files;

use crate::pages::{Layout, Page};
use anyhow::{ensure, Context, Result};
use minijinja::{context, Environment};
use onmate_ui::catalog::{groups, Fees, Offer, Selection, FAMILIES, LEVELS};
use serde::Serialize;
use serde_json::Value;
use std::collections::{BTreeMap, HashSet};

type Text = &'static str;

#[derive(Serialize)]
struct Example {
    action: Text,
    image: Text,
    title: Text,
    rows: [(Text, Text); 3],
}

#[derive(Serialize)]
struct Plan<'a> {
    id: &'static str,
    name: &'static str,
    offer: &'a Offer,
    price: &'a pricing::Estimate,
    preview: &'a examples::Preview,
    site: Option<examples::Site>,
    selection: Selection,
}

pub fn render(
    env: &Environment,
    layout: &Layout,
    icons: &Value,
    services: &[String],
    channels: &str,
    pages: &mut Vec<Page>,
) -> Result<Fees> {
    let view = env.get_template("packages.html")?;
    let index = env.get_template("package-index.html")?;
    let mut seen = HashSet::new();
    let mut prices = BTreeMap::new();
    let mut fees = Fees::default();
    ensure!(
        examples::SERVICES.len() == groups().count(),
        "Check package preview groups"
    );
    for group in groups() {
        let estimates = pricing::tiers(group.id)?;
        fees.0.insert(
            group.id.into(),
            estimates.iter().map(pricing::Estimate::fee).collect(),
        );
        prices.insert(group.id, estimates);
        ensure!(seen.insert(group.id), "Duplicate package: {}", group.id);
        ensure!(
            !group.criteria.is_empty()
                && group.tiers.iter().all(|offer| !offer.handover.is_empty()
                    && offer.details.len() == group.criteria.len()),
            "Check scope rows for {}",
            group.id
        );
        ensure!(
            services.iter().any(|service| service == group.service),
            "Missing contact form choice for {}",
            group.id
        );
    }
    let bundles = savings::offers(services, &mut seen)?;
    let directory = index.render(context! {
        families => FAMILIES, prices, bundles, icons, discount => pricing::DISCOUNT
    })?;
    // Keep existing links to the former savings index usable, including without JS.
    for path in ["/tron-goi/", "/tron-goi/tiet-kiem/"] {
        pages.push(layout.page(
            path.into(),
            "Dịch vụ riêng lẻ và trọn gói tiết kiệm",
            "Xem bảng giá website, quảng cáo, SEO, Content và phần mềm của ONMATE. Chọn dịch vụ lẻ hoặc xem chi phí từng hạng mục và mức giảm khi đặt trọn gói.",
            directory.clone(),
            None,
        )?);
    }
    for group in groups() {
        let service = examples::SERVICES
            .iter()
            .find(|service| service.id == group.id)
            .with_context(|| format!("Missing package examples for {}", group.id))?;
        let related = bundles
            .iter()
            .find(|bundle| bundle.scope.related.contains(&group.id));
        let tiers = LEVELS.map(|level| Plan {
            id: level.id(),
            name: level.name(),
            offer: group.offer(level),
            price: &prices[group.id][level as usize],
            preview: &service.levels[level as usize],
            site: examples::site(group.id, Some(level)),
            selection: group.select(Some(level), &[]),
        });
        let render = |plan: Option<&Plan>| {
            view.render(context! {
                group, tiers, plan, families => FAMILIES, icons, related, channels,
                follow_up => service.follow_up, inquiry => group.select(None, &[]),
                fee_note => plan.and_then(|tier|tier.selection.fee_note())
            })
        };
        pages.push(layout.page(
            group.path(),
            &format!("Gói {}", group.name),
            group.advice,
            render(None)?,
            None,
        )?);
        for tier in &tiers {
            pages.push(layout.page(
                tier.selection.href.clone(),
                &tier.selection.title,
                tier.preview.intro,
                render(Some(tier))?,
                None,
            )?);
        }
    }
    let detail = env.get_template("package-bundle.html")?;
    for offer in &bundles {
        fees.0
            .insert(offer.selection.id.into(), vec![offer.price.fee()]);
        pages.push(layout.page(
            offer.selection.href.clone(),
            &offer.selection.title,
            offer.scope.intro,
            detail.render(
                context! { offer, icons, channels, fee_note => offer.selection.fee_note() },
            )?,
            None,
        )?);
    }
    Ok(fees)
}
