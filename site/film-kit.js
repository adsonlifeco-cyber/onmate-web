// Shared helpers of the film player: the DOM builder, the scene Timeline and a few small pieces used by every mock screen.
// Screens are simulations (sample data, brand "Nhà Thơm"). The engine renders any moment t of a scene from its Timeline.
export const W = 700, H = 625; // virtual size of the screen area, scaled to fit by the engine

export const add = (n, k) => {
  if (k == null || k === false) return;
  if (Array.isArray(k)) k.forEach(x => add(n, x));
  else n.append(k.nodeType ? k : document.createTextNode(String(k)));
};
export const h = (tag, cls, kids, attrs) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]);
  add(n, kids);
  return n;
};
export const html = s => { const d = document.createElement('div'); d.innerHTML = s.trim(); return d.firstElementChild; };
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export class Timeline {
  constructor() { this.cls = []; this.typing = []; this.swaps = []; this.cur = []; }
  on(n, t, cls = 'on') { this.cls.push({n, t, cls}); return n; }
  at(n, t) { n.classList.add('t'); return this.on(n, t); }
  mark(n, t) { return this.on(n, t, 'hl'); }
  type(n, text, t, dur, cnt, max) { this.typing.push({n, text, t, dur, cnt, max}); }
  swap(n, list) { this.swaps.push({n, list}); }
  go(n, t, o = {}) { this.cur.push({n, t, click: !!o.click, px: o.px ?? .5, py: o.py ?? .5, dy: o.dy || 0}); }
  update(local) {
    for (const x of this.cls) x.n.classList.toggle(x.cls, local >= x.t);
    for (const x of this.typing) {
      const p = clamp((local - x.t) / x.dur), k = local < x.t ? 0 : Math.round(p * x.text.length), s = x.text.slice(0, k);
      if (x.n._v !== s) { x.n._v = s; x.n.textContent = s; if (x.cnt) x.cnt.textContent = `${k}/${x.max}`; }
      x.n.classList.toggle('typing', local >= x.t && p < 1);
    }
    for (const x of this.swaps) {
      let s = x.list[0].text;
      for (const e of x.list) if (local >= e.t) s = e.text;
      if (x.n._v !== s) { x.n._v = s; x.n.textContent = s; }
    }
  }
}

export const callout = (text, tl, t, style) => { const n = h('div', 'mk-call', text); Object.assign(n.style, style); return tl.at(n, t); };
// a product picture drawn in CSS: a candle in a jar (hue = colour of the wax)
export const jar = (hue = 30) => h('div', 'mk-art', [h('i', 'mk-flame'), h('b', 'mk-jar')], {style: `--h:${hue}`});
export const tag = (text, cls = '') => h('span', 'mk-tag ' + cls, text);

// Vietnamese number formats: 1.234.567 ₫ · 3,49%
export const nf = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const vnd = n => nf(n) + ' ₫';
export const pct = (a, b) => (b ? a / b * 100 : 0).toFixed(2).replace('.', ',') + '%';
