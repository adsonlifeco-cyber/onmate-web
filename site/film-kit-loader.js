// Lazy loading of the film kits. A kit is one platform family of simulated screens: dist/film-kits/<family>.js (+ <family>.css).
// A scene names its screen as "<family>.<name>" (for example "google.serp", "zalo.chat"); the player loads only the families the
// picked video uses, so a video costs the core plus the kits it needs and nothing else. Kit stylesheets are theme-free (build-themes
// writes an empty twin), so a link added here needs no data-th mark. A kit module exports `mocks` (name -> render function) and
// `deps` (families it builds on).
import {h} from './film-kit.js';

const V = 'k18'; // cache buster of the kit files, bumped when one of them changes
const FAMILY = /^[a-z][a-z0-9]*$/;
const REG = new Map(); // 'family.name' -> render function
const LOADED = new Map(); // family -> Promise

// built-in screens that need no kit (they only use the core)
const BUILTIN = {};
export const builtin = (id, fn) => { BUILTIN[id] = fn; };

export const familyOf = id => { const i = String(id).indexOf('.'); return i > 0 ? id.slice(0, i) : ''; };

const sheet = family => new Promise(res => {
  const href = `/film-kits/${family}.css?v=${V}`;
  const have = [...document.querySelectorAll('link[rel=stylesheet]')].find(l => (l.getAttribute('href') || '').startsWith(`/film-kits/${family}.css`));
  if (have) { res(); return; }
  const l = h('link', 0, null, {rel: 'stylesheet', href});
  l.onload = l.onerror = () => res(); // a missing sheet must not block the video; the validator catches a missing file
  document.head.append(l);
});

export function loadKit(family) {
  if (family === 'core') return Promise.resolve();
  if (!FAMILY.test(family)) return Promise.reject(new Error('bad film kit name ' + family));
  if (LOADED.has(family)) return LOADED.get(family);
  const p = Promise.all([import(`./film-kits/${family}.js?v=${V}`), sheet(family)]).then(async ([m]) => {
    await Promise.all((m.deps || []).map(loadKit));
    for (const [name, fn] of Object.entries(m.mocks || {})) REG.set(`${family}.${name}`, fn);
  });
  p.catch(() => LOADED.delete(family)); // let a later pick retry after a network error
  LOADED.set(family, p);
  return p;
}

// every "<family>.<name>" a script uses
export const mocksOf = script => [...new Set((script.scenes || []).map(s => s.mock).filter(Boolean))];

// loads the kits of one video (script.kits, plus the family of every mock a scene names)
export function loadKits(script) {
  const fams = new Set((script.kits || []).concat(mocksOf(script).map(familyOf)).filter(f => f && f !== 'core'));
  return Promise.all([...fams].map(loadKit));
}

export function mock(id) {
  const fn = BUILTIN[id] || REG.get(id);
  if (!fn) throw new Error('unknown film screen "' + id + '" (is its kit loaded?)');
  return fn;
}

