use anyhow::{ensure, Context, Result};
use std::{
    env,
    path::{Path, PathBuf},
    process::Command,
};

const TARGET: &str = "wasm32-unknown-unknown";

/// The browser assembly and its JS bindings must be built from the very same lock file.
pub fn compile() -> Result<PathBuf> {
    let root = Path::new(env!("CARGO_MANIFEST_DIR"));
    let target_dir = env::var_os("CARGO_TARGET_DIR")
        .map(PathBuf::from)
        .unwrap_or_else(|| root.join("target"));
    let status = Command::new(env!("CARGO"))
        .arg("build")
        .arg("--manifest-path")
        .arg(root.join("Cargo.toml"))
        .arg("--target-dir")
        .arg(&target_dir)
        .args(["--lib", "--locked", "--release", "--target", TARGET])
        .status()
        .context("Failed to start Cargo for browser code")?;
    ensure!(
        status.success(),
        "WebAssembly build failed. Run rustup target add {TARGET}."
    );
    Ok(target_dir.join(TARGET).join("release/onmate_ui.wasm"))
}

pub fn emit(assembly: &Path, stage: &Path) -> Result<()> {
    wasm_bindgen_cli_support::Bindgen::new()
        .input_path(assembly)
        .out_name("onmate")
        .web(true)?
        .typescript(false)
        .generate(stage.join("studio"))?;
    Ok(())
}
