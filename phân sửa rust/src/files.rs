use anyhow::{ensure, Context, Result};
use sha2::{Digest, Sha256};
use std::{collections::BTreeMap, fs, path::Path};

pub fn list(root: &Path) -> Result<Vec<String>> {
    fn visit(root: &Path, folder: &Path, files: &mut Vec<String>) -> Result<()> {
        ensure!(
            !folder.is_symlink(),
            "Symlink in source: {}",
            folder.display()
        );
        for entry in fs::read_dir(folder)? {
            let path = entry?.path();
            ensure!(!path.is_symlink(), "Symlink in source: {}", path.display());
            if path.is_dir() {
                visit(root, &path, files)?;
            } else {
                let name = path
                    .strip_prefix(root)?
                    .to_str()
                    .context("Non-UTF8 filename")?;
                files.push(name.replace('\\', "/"));
            }
        }
        Ok(())
    }
    let mut files = Vec::new();
    visit(root, root, &mut files)?;
    files.sort();
    Ok(files)
}

fn retired(file: &str) -> bool {
    const OMIT: &[&str] = &[
        "blog/",
        "hanh-trinh/",
        "journey.js",
        "identity/home.js",
        "onmate-interiors.js",
        "assets/journey/",
        "universe/",
        "nebula.js",
        "journey-orbits.js",
        "orbital.js",
        "ship3d.js",
        "spacefx.js",
        "solar.js",
        "realplanets.js",
        "realtex.js",
        "real-space.js",
        "nearby.js",
        "meteors.js",
        "cinematic.js",
        "app.js",
        "ve-pow/index.html",
        "ve-pow/demo-c/",
        "ve-pow/demo-c2/",
        "ve-pow/demo-chat/",
        "ve-pow/demo-d/",
        "ve-pow/demo-shared/",
    ];
    OMIT.iter()
        .any(|name| file == *name || name.ends_with('/') && file.starts_with(name))
        || matches!(
            file.rsplit('/').next(),
            Some("nebula.css" | "journey.css" | "journey-globe.css" | "journey-polish.css")
        )
}

pub type Snapshot = BTreeMap<String, [u8; 32]>;

pub fn snapshot() -> Result<Snapshot> {
    let mut hashes = Snapshot::new();
    for folder in ["site", "studio", "admin", "content"] {
        for file in list(Path::new(folder))? {
            let path = format!("{folder}/{file}");
            let mut hash = Sha256::new();
            std::io::copy(&mut fs::File::open(&path)?, &mut hash)?;
            hashes.insert(path, hash.finalize().into());
        }
    }
    Ok(hashes)
}

pub fn copy_sources(stage: &Path, sources: &Snapshot) -> Result<()> {
    for path in sources.keys() {
        let name = path.strip_prefix("site/").unwrap_or(path);
        if path.starts_with("content/") || retired(name) || name == "studio/journey.css" {
            continue;
        }
        let dest = stage.join(name);
        fs::create_dir_all(dest.parent().unwrap())?;
        if name.ends_with(".html") {
            let original = fs::read(path)?;
            let digest: [u8; 32] = Sha256::digest(&original).into();
            ensure!(digest == sources[path], "Source changed: {path}");
            fs::write(dest, original)?;
        } else {
            fs::copy(path, &dest).with_context(|| format!("Cannot copy {path}"))?;
        }
    }
    for theme in ["ice", "aurora", "ocean"] {
        fs::copy(
            stage.join("cms-content.css"),
            stage.join(format!("themes/{theme}/cms-content.css")),
        )?;
    }
    Ok(())
}

// Only rotate complete builds. The lock is held throughout staging and publication.
pub fn publish(parent: &Path) -> Result<()> {
    let dest = parent.join("build");
    let previous = parent.join(".build-previous");
    let staging = parent.join(".build-staging");
    ensure!(
        !previous.is_symlink() && !dest.is_symlink(),
        "Unexpected build symlink"
    );
    if previous.exists() && dest.exists() {
        fs::remove_dir_all(&previous)?;
    }
    if dest.exists() {
        fs::rename(&dest, &previous)?;
    }
    if let Err(error) = fs::rename(staging, &dest) {
        if previous.exists() {
            fs::rename(previous, dest)?;
        }
        return Err(error.into());
    }
    Ok(())
}
