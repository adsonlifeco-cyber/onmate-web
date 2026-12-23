mod client;
mod files;
mod navigation;
mod packages;
mod pages;
mod site;

fn main() -> anyhow::Result<()> {
    std::env::set_current_dir(
        std::path::Path::new(env!("CARGO_MANIFEST_DIR"))
            .parent()
            .unwrap(),
    )?;
    site::build()
}
