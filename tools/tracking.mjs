import fs from 'node:fs';
import path from 'node:path';

const fields = ['head', 'bodyStart', 'footer'];
const maxSnippetBytes = 64 * 1024;

// These are trusted administrator snippets, deliberately separate from sanitized post content.
export function validateTracking(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || typeof value.enabled !== 'boolean') {
    throw new Error('Tracking: enabled phải là boolean.');
  }
  const result = {enabled: value.enabled};
  for (const field of fields) {
    const snippet = value[field] ?? '';
    if (typeof snippet !== 'string' || Buffer.byteLength(snippet, 'utf8') > maxSnippetBytes) {
      throw new Error(`Tracking: ${field} phải là đoạn mã văn bản không quá 64 KiB.`);
    }
    result[field] = snippet;
  }
  return result;
}

export function loadTracking(root) {
  const directory = path.join(root, 'content/settings');
  const file = path.join(directory, 'tracking.json');
  for (const entry of [directory, file]) {
    if (fs.lstatSync(entry).isSymbolicLink()) throw new Error('Symlink in tracking settings');
  }
  if (fs.statSync(file).size > 256 * 1024) throw new Error('Tracking settings exceed 256 KiB');
  return validateTracking(JSON.parse(fs.readFileSync(file, 'utf8')));
}

export function trackingMode({local = false, preview = false, env = process.env} = {}) {
  if (local) return 'local';
  if (preview || (env.CF_PAGES_BRANCH && env.CF_PAGES_BRANCH !== 'main')) return 'preview';
  return 'production';
}

export function injectTracking(html, settings, {file, mode = 'production'} = {}) {
  const route = (file || '').replaceAll('\\', '/').replace(/^\/+/, '');
  if (!settings.enabled || mode !== 'production' || /^(admin|auth)(\/|\.|$)/i.test(route)) return html;
  const snippets = fields.filter(field => settings[field]?.trim());
  if (!snippets.length) return html;

  // Resolve all offsets in the original document. Snippets may themselves contain tag strings.
  const headEnd = /<\/head\s*>/i.exec(html);
  const bodyStart = /<body\b[^>]*>/i.exec(html);
  const bodyEnds = [...html.matchAll(/<\/body\s*>/gi)];
  const bodyEnd = bodyEnds.at(-1);
  if (!headEnd || !bodyStart || !bodyEnd || headEnd.index >= bodyStart.index || bodyStart.index >= bodyEnd.index) {
    throw new Error(`Tracking: thiếu cấu trúc head/body hợp lệ trong ${file || 'HTML'}.`);
  }
  const offsets = {head: headEnd.index, bodyStart: bodyStart.index + bodyStart[0].length, footer: bodyEnd.index};
  for (const field of snippets.sort((a, b) => offsets[b] - offsets[a])) {
    const offset = offsets[field];
    const block = `\n<!-- ONMATE tracking: ${field} -->\n${settings[field]}\n<!-- /ONMATE tracking: ${field} -->\n`;
    html = html.slice(0, offset) + block + html.slice(offset);
  }
  return html;
}
