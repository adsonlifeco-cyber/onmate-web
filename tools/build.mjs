// npm, local development and Cloudflare Pages all invoke the same Rust generator.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const tools = path.join(root, 'reports', 'rust-tools');
const bin = path.join(tools, 'cargo', 'bin');
const cargo = path.join(bin, process.platform === 'win32' ? 'cargo.exe' : 'cargo');
const pathKey = Object.keys(process.env).find(key => key.toUpperCase() === 'PATH') || 'PATH';
const env = {
  ...process.env,
  CARGO_TARGET_DIR: process.env.CARGO_TARGET_DIR || path.join(root, 'reports', 'cargo-target'),
  ONMATE_NODE: process.execPath
};

function run(program, args) {
  const result = spawnSync(program, args, {env, cwd:root, stdio:'inherit'});
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

function projectToolchain() {
  env.CARGO_HOME = path.join(tools, 'cargo');
  env.RUSTUP_HOME = path.join(tools, 'rustup');
  env[pathKey] = bin + path.delimiter + process.env[pathKey];
}

function hasRust() {
  const version = spawnSync('rustc', ['--version'], {env, encoding:'utf8'});
  const match = /^rustc (\d+)\.(\d+)/.exec(version.stdout || '');
  return match && (+match[1] > 1 || (+match[1] === 1 && +match[2] >= 85))
    && spawnSync('cargo', ['--version'], {env}).status === 0;
}

// The Pages build image may not include Cargo. Install only in its disposable workspace.
async function preparePages() {
  const target = {x64:'x86_64-unknown-linux-gnu', arm64:'aarch64-unknown-linux-gnu'}[process.arch];
  if (process.platform !== 'linux' || !target) throw new Error('Rust 1.85+ and Cargo required');
  projectToolchain();
  fs.mkdirSync(tools, {recursive:true});
  const source = 'https://static.rust-lang.org/rustup/archive/1.29.4/' + target + '/rustup-init';
  const response = await fetch(source, {signal:AbortSignal.timeout(90000)});
  if (!response.ok) throw new Error('Failed to download rustup: ' + response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  const checksums = {
    x64:'dd881cd289f588cae10e098b675fe77e2dc66cba7246a2ef2381f33a0f363c13',
    arm64:'62688ed6e38d7331725d3d7d6029811188350be85d74f07f6edf22929a8a9125'
  };
  if (createHash('sha256').update(bytes).digest('hex') !== checksums[process.arch]) {
    throw new Error('Invalid Rust installer checksum');
  }
  const installer = path.join(tools, 'rustup-init');
  fs.writeFileSync(installer, bytes, {mode:0o755});
  run(installer, ['-y','--no-modify-path','--profile','minimal','--default-toolchain','stable']);
}

if (fs.existsSync(cargo)) projectToolchain();
if (!hasRust()) {
  if (process.env.CF_PAGES === '1') await preparePages();
  else throw new Error('Cần cài đặt Rust 1.85+ và Cargo. Xem README.md.');
}

// Install the browser target only in a disposable Pages toolchain.
if (process.env.CF_PAGES === '1') {
  const wasm = 'wasm32-unknown-unknown';
  const result = spawnSync('rustc', ['--print', 'target-libdir', '--target', wasm], {env, encoding:'utf8'});
  if (result.status !== 0 || !fs.existsSync(result.stdout.trim())) {
    run('rustup', ['target', 'add', wasm]);
  }
}

run('cargo', ['run', '--locked', '--manifest-path', 'phân sửa rust/Cargo.toml', '--', ...process.argv.slice(2)]);
