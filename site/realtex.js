// Generated pixels for the realism layer (realplanets.js): Earth's ocean-glint and city-light maps, and a faint Milky Way.
// It is plain number crunching (about 0.7 s of work), so the page runs it in a worker and the main thread stays free for the drop-down screen and the first flights.
// Without worker support the same functions run on the main thread (realplanets.js imports them).
const hash = (x, y) => {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const vnoise = (x, y) => {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi);
  const b = hash(xi + 1, yi);
  const c = hash(xi, yi + 1);
  const d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const fbm = (x, y, octaves) => {
  let sum = 0;
  let amp = 0.5;
  for (let i = 0; i < octaves; i++) { sum += amp * vnoise(x, y); x *= 2.03; y *= 2.03; amp *= 0.5; }
  return sum;
};
// value noise that repeats every `per` cells along x, so the sky texture has no seam where it wraps around
const tnoise = (x, y, per) => {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const x0 = ((xi % per) + per) % per;
  const x1 = (x0 + 1) % per;
  const a = hash(x0, yi);
  const b = hash(x1, yi);
  const c = hash(x0, yi + 1);
  const d = hash(x1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const tfbm = (x, y, per, octaves) => {
  let sum = 0;
  let amp = 0.5;
  for (let i = 0; i < octaves; i++) { sum += amp * tnoise(x, y, per); x *= 2; y *= 2; per *= 2; amp *= 0.5; }
  return sum;
};
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// px: RGBA pixels of the Earth picture (W x H). Returns the roughness map (oceans glint, land and ice are matt) and the night-lights map, RGBA.
export function earthMaps(px, W, H) {
  const rough = new Uint8ClampedArray(W * H * 4);
  const night = new Uint8ClampedArray(W * H * 4);
  for (let j = 0; j < H; j++) {
    const lat = Math.abs(j / H - 0.5) * 180;
    for (let i = 0; i < W; i++) {
      const o = (j * W + i) * 4;
      const r = px[o];
      const g = px[o + 1];
      const b = px[o + 2];
      const ocean = b > g && b > r;
      const ice = r > 190 && g > 190 && b > 190;
      const value = ocean ? 98 : ice ? 160 : 235;
      rough[o] = rough[o + 1] = rough[o + 2] = value;
      rough[o + 3] = 255;
      let light = 0;
      if (!ocean && !ice && lat < 64) {
        const cluster = Math.pow(fbm(i * 0.05, j * 0.05, 3) * 0.7 + fbm(i * 0.3, j * 0.3, 2) * 0.5, 3.4);
        const dot = hash(i, j) > 0.5 ? 1 : 0.2;
        light = Math.min(1, cluster * 3.4 * dot * (1 - smooth(40, 64, lat) * 0.8));
      }
      night[o] = 255 * light;
      night[o + 1] = 190 * light;
      night[o + 2] = 110 * light;
      night[o + 3] = 255;
    }
  }
  return { rough, night };
}

export function milkyWay(W, H) {
  const data = new Uint8ClampedArray(W * H * 4);
  const tilt = 1.08;
  const ny = Math.cos(tilt);
  const nz = Math.sin(tilt);
  for (let j = 0; j < H; j++) {
    const lat = (j / H - 0.5) * Math.PI;
    for (let i = 0; i < W; i++) {
      const lon = (i / W) * Math.PI * 2;
      const dist = Math.sin(lat) * ny + Math.cos(lat) * Math.sin(lon) * nz; // sine of the angle from the galactic plane
      const band = Math.exp(-(dist * dist) / (2 * 0.12 * 0.12));
      const cloud = tfbm((i / W) * 18, j * 0.03, 18, 4);
      const dust = tfbm((i / W) * 50 + 3, j * 0.08 + 7, 50, 3);
      const core = 0.3 + 0.9 * cloud;
      const v = band * core * (1 - 0.65 * smooth(0.46, 0.7, dust) * band);
      const o = (j * W + i) * 4;
      data[o] = 2 + v * (56 + 52 * cloud);
      data[o + 1] = 4 + v * (68 + 30 * cloud);
      data[o + 2] = 10 + v * (100 - 10 * cloud);
      data[o + 3] = 255;
    }
  }
  return data;
}

// worker side: one job per message
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) {
  self.onmessage = ({ data }) => {
    if (data.job === 'earth') {
      const out = earthMaps(data.px, data.W, data.H);
      self.postMessage(out, [out.rough.buffer, out.night.buffer]);
    } else {
      const sky = milkyWay(data.W, data.H);
      self.postMessage({ sky }, [sky.buffer]);
    }
  };
}
