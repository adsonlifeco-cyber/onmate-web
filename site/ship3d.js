// The inside of a big ship (journey page, /hanh-trinh/): the observation lounge you stand in while the ship flies through the solar system.
// It is drawn in its own pass after the solar system, with its own camera and lights, as a thick bulkhead with one big window cut into it.
// The window (the "aperture") always matches a box on the page, so the planet stays in the middle of the glass and the page controls sit on it.
// Everything is generated here, no model files and no image files:
//   - riveted steel plating (canvas textures with a bump map), a window reveal with a rubber seal, edge lights, a chrome handrail,
//   - a console under the glass with two live displays (gauges and a radar) and blinking lamps,
//   - glass with a faint reflection, dust drifting in the cabin, light from the sun that falls on the frame when the sun is in view,
//   - a slow sway while cruising and a tremble while the ship is travelling fast.
// API: update(dt, {yaw, warp, flying, paused, sun}), render(), resize(aspect),
//      set({box: {l, t, r, b}, visible, snap}) where box is the window as fractions of the viewport (0..1).
export function createShip(T, renderer, { mobile = false } = {}) {
  const TAN = Math.tan((23.5 * Math.PI) / 180); // same lens as solar.js
  const DF = 3; // distance of the glass from the eye, in world units
  const REV = 0.1; // thickness of the bulkhead (depth of the window reveal)
  const DN = DF - REV;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(47, 1, 0.05, 40);
  let aspect = 1;

  let seed = 11;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const cv = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
  const ease = (a, b, k) => a + (b - a) * k;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  /* ---------- textures, all painted on canvases ---------- */
  const tex = (canvas, { color = true, repeat = true } = {}) => {
    const t = new T.CanvasTexture(canvas);
    if (color) t.colorSpace = T.SRGBColorSpace;
    if (repeat) t.wrapS = t.wrapT = T.RepeatWrapping;
    t.anisotropy = maxAniso;
    return t;
  };

  // riveted steel: a grid of panels with bevelled seams, rivets, vents, hazard labels, stencils, streaks and scratches
  function plating() {
    const S = 1024;
    const col = cv(S, S);
    const hgt = cv(S, S);
    const c = col.getContext('2d');
    const h = hgt.getContext('2d');
    c.fillStyle = '#232c38';
    c.fillRect(0, 0, S, S);
    h.fillStyle = '#7c7c7c';
    h.fillRect(0, 0, S, S);
    const labels = ['ONMATE-01', 'KHOANG B', 'CẦU QUAN SÁT', 'LỐI THOÁT', 'AN TOÀN', 'DECK 02'];
    const rivet = (x, y) => {
      const g = c.createRadialGradient(x - 1.6, y - 1.6, 0.5, x, y, 6);
      g.addColorStop(0, 'rgba(214,226,242,.7)');
      g.addColorStop(1, 'rgba(24,32,44,.95)');
      c.fillStyle = 'rgba(0,0,0,.45)';
      c.beginPath();
      c.arc(x + 1.5, y + 2, 6.5, 0, 6.3);
      c.fill();
      c.fillStyle = g;
      c.beginPath();
      c.arc(x, y, 5.5, 0, 6.3);
      c.fill();
      h.fillStyle = '#dcdcdc';
      h.beginPath();
      h.arc(x, y, 5.5, 0, 6.3);
      h.fill();
    };
    const panel = (x, y, w, hh) => {
      const v = 31 + rnd() * 15;
      c.fillStyle = `rgb(${v | 0},${(v + 5) | 0},${(v + 13) | 0})`;
      c.fillRect(x, y, w, hh);
      const g = c.createLinearGradient(x, y, x + w * 0.5, y + hh);
      g.addColorStop(0, 'rgba(255,255,255,.08)');
      g.addColorStop(1, 'rgba(0,0,0,.2)');
      c.fillStyle = g;
      c.fillRect(x, y, w, hh);
      c.fillStyle = 'rgba(255,255,255,.12)';
      c.fillRect(x, y, w, 2);
      c.fillRect(x, y, 2, hh);
      c.fillStyle = 'rgba(0,0,0,.6)';
      c.fillRect(x, y + hh - 3, w, 3);
      c.fillRect(x + w - 3, y, 3, hh);
      h.fillStyle = '#2a2a2a';
      h.fillRect(x, y, w, 4);
      h.fillRect(x, y, 4, hh);
      h.fillStyle = '#9c9c9c';
      h.fillRect(x + 4, y + 4, w - 8, 2);
      for (let rx = x + 22; rx < x + w - 12; rx += 64) { rivet(rx, y + 18); rivet(rx, y + hh - 20); }
      for (let ry = y + 82; ry < y + hh - 40; ry += 64) { rivet(x + 18, ry); rivet(x + w - 20, ry); }
      const f = rnd();
      if (f < 0.2 && w >= 250) { // vent slits
        for (let i = 0; i < 7; i++) {
          const yy = y + hh * 0.24 + i * hh * 0.075;
          c.fillStyle = 'rgba(2,6,12,.85)';
          c.fillRect(x + w * 0.16, yy, w * 0.68, 6);
          c.fillStyle = 'rgba(255,255,255,.07)';
          c.fillRect(x + w * 0.16, yy + 6, w * 0.68, 1.5);
          h.fillStyle = '#1c1c1c';
          h.fillRect(x + w * 0.16, yy, w * 0.68, 6);
        }
      } else if (f < 0.34 && w >= 250) { // hazard label
        c.save();
        c.beginPath();
        c.rect(x + 28, y + hh - 70, w - 56, 26);
        c.clip();
        c.fillStyle = '#16130a';
        c.fillRect(x + 28, y + hh - 70, w - 56, 26);
        c.strokeStyle = 'rgba(210,160,40,.62)';
        c.lineWidth = 9;
        for (let k = -40; k < w; k += 22) { c.beginPath(); c.moveTo(x + 28 + k, y + hh - 44); c.lineTo(x + 28 + k + 26, y + hh - 70); c.stroke(); }
        c.restore();
      } else if (f < 0.52) { // stencil
        c.fillStyle = 'rgba(205,220,240,.3)';
        c.font = `700 ${Math.round(clamp(w / 8, 20, 36))}px ui-monospace,Consolas,monospace`;
        c.textAlign = 'center';
        c.fillText(labels[Math.floor(rnd() * labels.length)], x + w / 2, y + hh / 2 + 10);
      } else if (f < 0.64) { // recessed insert
        c.fillStyle = 'rgba(0,0,0,.28)';
        c.fillRect(x + 36, y + 36, w - 72, hh - 72);
        c.strokeStyle = 'rgba(255,255,255,.1)';
        c.lineWidth = 2;
        c.strokeRect(x + 36, y + 36, w - 72, hh - 72);
        h.fillStyle = '#4a4a4a';
        h.fillRect(x + 36, y + 36, w - 72, hh - 72);
      }
    };
    const widths = [[512, 512], [256, 256, 512], [341, 341, 342], [512, 256, 256], [1024], [256, 512, 256]];
    for (let y = 0; y < S; y += 256) {
      let x = 0;
      for (const w of widths[Math.floor(rnd() * widths.length)]) { panel(x, y, w, 256); x += w; }
    }
    for (let i = 0; i < 46; i++) { // grime running down from rivets and seams
      const x = rnd() * S;
      const y = rnd() * S;
      const l = 60 + rnd() * 180;
      const g = c.createLinearGradient(0, y, 0, y + l);
      g.addColorStop(0, 'rgba(0,0,0,.2)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g;
      c.fillRect(x, y, 2 + rnd() * 6, l);
    }
    for (let i = 0; i < 70; i++) { // scratches
      const x = rnd() * S;
      const y = rnd() * S;
      const a = rnd() * 3.14;
      const l = 14 + rnd() * 90;
      c.strokeStyle = `rgba(200,215,235,${0.04 + rnd() * 0.07})`;
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
      c.stroke();
    }
    for (let i = 0; i < 5000; i++) { // speckle
      c.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.09)';
      c.fillRect(rnd() * S, rnd() * S, 1.5, 1.5);
      h.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.08)';
      h.fillRect(rnd() * S, rnd() * S, 1.5, 1.5);
    }
    return { map: tex(col), bump: tex(hgt, { color: false }) };
  }

  const soft = (size, stops) => {
    const canvas = cv(size, size);
    const c = canvas.getContext('2d');
    const g = c.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    stops.forEach(([at, color]) => g.addColorStop(at, color));
    c.fillStyle = g;
    c.fillRect(0, 0, size, size);
    return tex(canvas, { repeat: false });
  };
  // light that fades away from an edge: bright along the bottom row of the canvas (v = 0), clear at the top (v = 1)
  const edgeGlow = () => {
    const canvas = cv(8, 128);
    const c = canvas.getContext('2d');
    const g = c.createLinearGradient(0, 128, 0, 0);
    g.addColorStop(0, 'rgba(150,226,255,1)');
    g.addColorStop(0.12, 'rgba(110,200,255,.5)');
    g.addColorStop(0.45, 'rgba(80,160,255,.12)');
    g.addColorStop(1, 'rgba(60,120,255,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, 8, 128);
    return tex(canvas, { repeat: false });
  };

  // the glass: a slow diagonal reflection, a few scratches and smudges, darker corners; mostly clear
  function glassTexture() {
    const W = 1024;
    const H = 512;
    const canvas = cv(W, H);
    const c = canvas.getContext('2d');
    c.clearRect(0, 0, W, H);
    [[0.12, 0.1, 0.05], [0.3, 0.05, 0.035], [0.62, 0.14, 0.04], [0.8, 0.06, 0.03]].forEach(([at, w, a]) => {
      const g = c.createLinearGradient(W * (at - w), 0, W * (at + w), 0);
      g.addColorStop(0, 'rgba(190,225,255,0)');
      g.addColorStop(0.5, `rgba(190,225,255,${a})`);
      g.addColorStop(1, 'rgba(190,225,255,0)');
      c.save();
      c.translate(W / 2, H / 2);
      c.rotate(-0.42);
      c.translate(-W / 2, -H / 2);
      c.fillStyle = g;
      c.fillRect(-W * 0.3, -H * 0.5, W * 1.6, H * 2);
      c.restore();
    });
    for (let i = 0; i < 18; i++) {
      c.strokeStyle = `rgba(220,240,255,${0.04 + rnd() * 0.08})`;
      c.lineWidth = 1;
      const x = rnd() * W;
      const y = rnd() * H;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + (rnd() - 0.3) * 120, y + (rnd() - 0.5) * 40);
      c.stroke();
    }
    for (let i = 0; i < 6; i++) {
      const x = rnd() * W;
      const y = rnd() * H;
      const g = c.createRadialGradient(x, y, 0, x, y, 60 + rnd() * 80);
      g.addColorStop(0, 'rgba(210,230,255,.045)');
      g.addColorStop(1, 'rgba(210,230,255,0)');
      c.fillStyle = g;
      c.fillRect(x - 160, y - 160, 320, 320);
    }
    const v = c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62);
    v.addColorStop(0, 'rgba(2,6,14,0)');
    v.addColorStop(1, 'rgba(2,6,14,.5)');
    c.fillStyle = v;
    c.fillRect(0, 0, W, H);
    const bottom = c.createLinearGradient(0, H * 0.8, 0, H);
    bottom.addColorStop(0, 'rgba(90,190,255,0)');
    bottom.addColorStop(1, 'rgba(90,190,255,.1)'); // the console is faintly reflected along the sill
    c.fillStyle = bottom;
    c.fillRect(0, H * 0.8, W, H * 0.2);
    return tex(canvas, { repeat: false });
  }

  /* ---------- reflections: a small room lit by strips and panels, baked into an environment map ---------- */
  function environment() {
    const pm = new T.PMREMGenerator(renderer);
    const env = new T.Scene();
    env.background = new T.Color(0x04070d);
    const panel = (w, h, x, y, z, color, power) => {
      const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(power), side: T.DoubleSide }));
      m.position.set(x, y, z);
      m.lookAt(0, 0, 0);
      env.add(m);
    };
    panel(9, 1.1, 0, 5, -2, 0x9fd8ff, 5.5); // cold strip overhead
    panel(3.2, 3.2, -6, 1.2, -4, 0xffd8a8, 8); // warm sun-side window
    panel(2, 6, 6, 0, -3, 0x5aa4ff, 3.4);
    panel(10, 2, 0, -4.5, 2, 0x2a4058, 1.6);
    panel(4, 4, 0, 1, 6, 0xffffff, 1.1);
    const target = pm.fromScene(env, 0.035);
    pm.dispose();
    return target.texture;
  }

  const plate = plating();
  scene.environment = environment();
  scene.environmentIntensity = 0.95;

  const hull = new T.MeshStandardMaterial({ map: plate.map, bumpMap: plate.bump, bumpScale: 2.4, metalness: 0.7, roughness: 0.5, side: T.DoubleSide });
  const reveal = new T.MeshStandardMaterial({ map: plate.map, bumpMap: plate.bump, bumpScale: 1.6, color: 0xa4b0c2, metalness: 0.78, roughness: 0.36, side: T.DoubleSide });
  const deskMat = new T.MeshStandardMaterial({ map: plate.map, bumpMap: plate.bump, bumpScale: 2, color: 0xc2ccdb, metalness: 0.66, roughness: 0.44, side: T.DoubleSide });
  const rubber = new T.MeshStandardMaterial({ color: 0x07090d, roughness: 0.92, metalness: 0, side: T.DoubleSide });
  const chrome = new T.MeshStandardMaterial({ color: 0xdfe8f5, metalness: 1, roughness: 0.2 });
  const dark = new T.MeshStandardMaterial({ color: 0x0a0e14, metalness: 0.5, roughness: 0.55, side: T.DoubleSide });

  /* ---------- lights ---------- */
  scene.add(new T.AmbientLight(0x6f84a6, 0.32));
  scene.add(new T.HemisphereLight(0x8fb2e6, 0x0c1018, 0.55));
  const sunLight = new T.DirectionalLight(0xfff0d6, 0);
  scene.add(sunLight);
  const consoleLight = new T.PointLight(0x58cfff, 5.5, 5.5, 2);
  consoleLight.position.set(0, -0.55, -1.8);
  scene.add(consoleLight);
  const warmLight = new T.PointLight(0xffb272, 2.4, 6, 2);
  warmLight.position.set(-1.9, 1.05, -1.6);
  scene.add(warmLight);

  /* ---------- geometry that follows the window: quads rebuilt whenever the window changes ---------- */
  function quads(n, material) {
    const geo = new T.BufferGeometry();
    const pos = new Float32Array(n * 12);
    const nor = new Float32Array(n * 12);
    const uv = new Float32Array(n * 8);
    const index = [];
    for (let i = 0; i < n; i++) index.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3);
    geo.setIndex(index);
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new T.BufferAttribute(nor, 3));
    geo.setAttribute('uv', new T.BufferAttribute(uv, 2));
    const mesh = new T.Mesh(geo, material);
    mesh.frustumCulled = false;
    const e1 = new T.Vector3();
    const e2 = new T.Vector3();
    const nn = new T.Vector3();
    return {
      mesh,
      // a, b, c, d go round the quad; a->b and a->d are the two edges and the normal is a->b x a->d.
      // Textures follow world coordinates (`tile` = world units per texture), or run 0..1 over the quad when tile is 0.
      set(i, a, b, c, d, tile = 1.6) {
        e1.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
        e2.set(d[0] - a[0], d[1] - a[1], d[2] - a[2]);
        nn.crossVectors(e1, e2).normalize();
        const ax = Math.abs(nn.x);
        const ay = Math.abs(nn.y);
        const az = Math.abs(nn.z);
        [a, b, c, d].forEach((p, k) => {
          pos.set(p, i * 12 + k * 3);
          nor[i * 12 + k * 3] = nn.x;
          nor[i * 12 + k * 3 + 1] = nn.y;
          nor[i * 12 + k * 3 + 2] = nn.z;
          let u;
          let v;
          if (!tile) { u = k === 1 || k === 2 ? 1 : 0; v = k >= 2 ? 1 : 0; }
          else if (az >= ax && az >= ay) { u = p[0] / tile; v = p[1] / tile; }
          else if (ax >= ay) { u = p[2] / tile; v = p[1] / tile; }
          else { u = p[0] / tile; v = p[2] / tile; }
          uv[i * 8 + k * 2] = u;
          uv[i * 8 + k * 2 + 1] = v;
        });
      },
      done() { geo.attributes.position.needsUpdate = true; geo.attributes.normal.needsUpdate = true; geo.attributes.uv.needsUpdate = true; }
    };
  }

  const wall = quads(3, hull); // left, right and top face of the bulkhead
  const faces = quads(3, reveal); // inside of the window opening
  const seal = quads(4, rubber); // rubber seal round the glass (left, right, top) and along the sill
  const desk = quads(1, deskMat); // the console top
  const strips = quads(3, new T.MeshBasicMaterial({ color: new T.Color(0.62, 0.95, 1).multiplyScalar(1.1), side: T.DoubleSide }));
  const glow = quads(3, new T.MeshBasicMaterial({ map: edgeGlow(), transparent: true, opacity: 0.6, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }));
  const glass = quads(1, new T.MeshBasicMaterial({ map: glassTexture(), transparent: true, depthWrite: false, opacity: 0.95 }));
  const parts = [wall, faces, seal, desk, strips, glow, glass];
  parts.forEach(q => scene.add(q.mesh));
  glass.mesh.renderOrder = 5;
  glow.mesh.renderOrder = 4;

  /* ---------- the console: two live displays, lamps, a chrome handrail ---------- */
  function drawGauges(c, w, h, t) {
    c.fillStyle = '#04111b';
    c.fillRect(0, 0, w, h);
    [['ĐỘNG CƠ', '#6ce0ff', 0.74], ['LÁ CHẮN', '#9a8cff', 0.9], ['ĐỊNH VỊ', '#8ce0b4', 0.62]].forEach(([name, color, base], i) => {
      const y = 34 + i * 38;
      c.fillStyle = 'rgba(180,215,235,.7)';
      c.font = '600 14px ui-monospace,Consolas,monospace';
      c.textAlign = 'left';
      c.fillText(name, 18, y + 5);
      c.fillStyle = 'rgba(255,255,255,.08)';
      c.fillRect(150, y - 8, w - 180, 16);
      const v = clamp(base + Math.sin(t * (0.9 + i * 0.37) + i) * 0.07, 0, 1);
      c.fillStyle = color;
      c.shadowColor = color;
      c.shadowBlur = 8;
      c.fillRect(150, y - 8, (w - 180) * v, 16);
      c.shadowBlur = 0;
    });
  }

  function drawRadar(c, w, h, t) {
    c.fillStyle = '#04111b';
    c.fillRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2;
    c.strokeStyle = 'rgba(110,224,255,.3)';
    c.lineWidth = 1.5;
    [20, 40, 60].forEach(r => { c.beginPath(); c.arc(cx, cy, r, 0, 6.3); c.stroke(); });
    c.beginPath(); c.moveTo(cx - 70, cy); c.lineTo(cx + 70, cy); c.moveTo(cx, cy - 66); c.lineTo(cx, cy + 66); c.stroke();
    const a = t * 1.3;
    const g = c.createConicGradient(a - 0.9, cx, cy);
    g.addColorStop(0, 'rgba(110,224,255,0)');
    g.addColorStop(0.14, 'rgba(110,224,255,.45)');
    g.addColorStop(0.1401, 'rgba(110,224,255,0)');
    c.fillStyle = g;
    c.beginPath();
    c.arc(cx, cy, 62, 0, 6.3);
    c.fill();
    c.strokeStyle = '#9ff0ff';
    c.lineWidth = 2;
    c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * 62, cy + Math.sin(a) * 62); c.stroke();
    [[0.9, 34], [2.4, 48], [4.1, 24], [5.3, 52]].forEach(([ang, r]) => {
      const lit = (((a - ang) % 6.283) + 6.283) % 6.283;
      c.fillStyle = `rgba(160,255,200,${Math.max(0.15, 1 - lit / 3)})`;
      c.beginPath(); c.arc(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, 3.2, 0, 6.3); c.fill();
    });
  }

  const screens = mobile
    ? []
    : [
        { w: 600, h: 150, x0: -2.55, x1: -1.5, draw: drawGauges },
        { w: 600, h: 150, x0: 1.5, x1: 2.55, draw: drawRadar }
      ].map(item => {
        const canvas = cv(item.w, item.h);
        const mesh = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: tex(canvas, { repeat: false }), side: T.DoubleSide }));
        const bezel = new T.Mesh(new T.PlaneGeometry(1, 1), dark);
        scene.add(bezel, mesh);
        return { ...item, canvas, ctx: canvas.getContext('2d'), mesh, bezel };
      });

  // lamps along the glass edge of the console
  const lampTex = soft(64, [[0, 'rgba(255,255,255,1)'], [0.25, 'rgba(255,255,255,.7)'], [1, 'rgba(255,255,255,0)']]);
  const lamps = mobile
    ? []
    : Array.from({ length: 14 }, (_, i) => {
        const s = new T.Sprite(new T.SpriteMaterial({ map: lampTex, color: [0x6ce0ff, 0x8ce0b4, 0xffb25a, 0x6ce0ff][i % 4], transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
        s.scale.setScalar(0.085);
        s.userData = { x: (i - 6.5) * 0.4, speed: 0.6 + (i % 5) * 0.37, phase: i * 1.7 };
        scene.add(s);
        return s;
      });

  const rail = new T.Mesh(new T.CylinderGeometry(0.016, 0.016, 1, 14, 1), chrome);
  rail.rotation.z = Math.PI / 2;
  const posts = new T.InstancedMesh(new T.BoxGeometry(0.034, 1, 0.034), chrome, 9);
  [rail, posts].forEach(m => { m.frustumCulled = false; scene.add(m); });

  /* ---------- dust in the cabin ---------- */
  const DUST = mobile ? 70 : 150;
  const dustPos = new Float32Array(DUST * 3);
  const dustVel = new Float32Array(DUST * 3);
  for (let i = 0; i < DUST; i++) {
    dustPos.set([(rnd() - 0.5) * 5.4, (rnd() - 0.5) * 2.8, -0.7 - rnd() * 2.1], i * 3);
    dustVel.set([(rnd() - 0.5) * 0.03, 0.006 + rnd() * 0.02, (rnd() - 0.5) * 0.02], i * 3);
  }
  const dustGeo = new T.BufferGeometry();
  dustGeo.setAttribute('position', new T.BufferAttribute(dustPos, 3));
  const dustMat = new T.PointsMaterial({ map: soft(32, [[0, 'rgba(255,255,255,.9)'], [1, 'rgba(255,255,255,0)']]), size: 0.04, transparent: true, opacity: 0.3, depthWrite: false, blending: T.AdditiveBlending, color: 0xcfe6ff });
  const dust = new T.Points(dustGeo, dustMat);
  dust.frustumCulled = false;
  scene.add(dust);

  /* ---------- placement ---------- */
  const place = { box: { l: 0.04, t: 0.13, r: 0.96, b: 0.87 }, visible: false };
  const cur = { ...place.box };
  let shown = 0;
  let dirty = true;
  const tmpM = new T.Matrix4();
  const tmpP = new T.Vector3();
  const tmpS = new T.Vector3();
  const tmpQ = new T.Quaternion();

  function layout() {
    const hx = TAN * aspect;
    const e = (1 - shown) * 1.25; // while hidden the window opens out beyond the screen
    const X0 = (2 * (cur.l - e) - 1) * hx * DF;
    const X1 = (2 * (cur.r + e) - 1) * hx * DF;
    const Y0 = (1 - 2 * (cur.t - e)) * TAN * DF;
    const Y1 = (1 - 2 * (cur.b + e)) * TAN * DF;
    const zf = -DF;
    const zn = -DN;
    const zg = -DF + 0.035; // where the rubber seal starts
    const XB = Math.max(Math.abs(X0), Math.abs(X1), hx * DN * 1.5);
    const YB = TAN * DN * 1.6;
    const cl = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const L = cl(X0, -XB, XB);
    const R = cl(X1, -XB, XB);
    const T0 = cl(Y0, -YB, YB);

    // bulkhead
    wall.set(0, [-XB, -YB, zn], [L, -YB, zn], [L, YB, zn], [-XB, YB, zn]);
    wall.set(1, [R, -YB, zn], [XB, -YB, zn], [XB, YB, zn], [R, YB, zn]);
    wall.set(2, [L, T0, zn], [R, T0, zn], [R, YB, zn], [L, YB, zn]);
    wall.done();
    // inside of the opening
    faces.set(0, [X0, Y1, zn], [X0, Y1, zg], [X0, Y0, zg], [X0, Y0, zn]);
    faces.set(1, [X1, Y0, zn], [X1, Y0, zg], [X1, Y1, zg], [X1, Y1, zn]);
    faces.set(2, [X0, Y0, zn], [X0, Y0, zg], [X1, Y0, zg], [X1, Y0, zn]);
    faces.done();
    const s = 0.012; // the seal sits proud of the reveal by a hair
    seal.set(0, [X0 + s, Y1, zg], [X0 + s, Y1, zf], [X0 + s, Y0, zf], [X0 + s, Y0, zg]);
    seal.set(1, [X1 - s, Y0, zg], [X1 - s, Y0, zf], [X1 - s, Y1, zf], [X1 - s, Y1, zg]);
    seal.set(2, [X0, Y0 - s, zg], [X0, Y0 - s, zf], [X1, Y0 - s, zf], [X1, Y0 - s, zg]);
    seal.set(3, [X1, Y1 + s, zg], [X1, Y1 + s, zf], [X0, Y1 + s, zf], [X0, Y1 + s, zg]);
    seal.done();
    // console top: runs from the glass towards the eye until it leaves the bottom of the screen
    const zc = -Math.min(DN - 0.05, Math.max(0.9, (-Y1 / TAN) * 0.78));
    desk.set(0, [XB, Y1, zc], [XB, Y1, zg], [-XB, Y1, zg], [-XB, Y1, zc], 1.6);
    desk.done();
    // lights along the edge of the opening, on the face of the bulkhead
    const zs = zn + 0.004;
    const w1 = 0.035;
    const w2 = 0.075;
    strips.set(0, [X0 - w2, Y1, zs], [X0 - w1, Y1, zs], [X0 - w1, Y0, zs], [X0 - w2, Y0, zs], 0);
    strips.set(1, [X1 + w1, Y0, zs], [X1 + w2, Y0, zs], [X1 + w2, Y1, zs], [X1 + w1, Y1, zs], 0);
    strips.set(2, [X0 - w2, Y0 + w1, zs], [X1 + w2, Y0 + w1, zs], [X1 + w2, Y0 + w2, zs], [X0 - w2, Y0 + w2, zs], 0);
    strips.done();
    const g = 0.34;
    glow.set(0, [X0 - w1, Y1, zs + 0.001], [X0 - w1, Y0, zs + 0.001], [X0 - w1 - g, Y0, zs + 0.001], [X0 - w1 - g, Y1, zs + 0.001], 0);
    glow.set(1, [X1 + w1, Y0, zs + 0.001], [X1 + w1, Y1, zs + 0.001], [X1 + w1 + g, Y1, zs + 0.001], [X1 + w1 + g, Y0, zs + 0.001], 0);
    glow.set(2, [X0, Y0 + w1, zs + 0.001], [X1, Y0 + w1, zs + 0.001], [X1, Y0 + w1 + g, zs + 0.001], [X0, Y0 + w1 + g, zs + 0.001], 0);
    glow.done();
    glass.set(0, [X0, Y1, zf], [X1, Y1, zf], [X1, Y0, zf], [X0, Y0, zf], 0);
    glass.done();

    // handrail and posts, a little in front of the sill
    const rz = -(DF - 0.34);
    rail.position.set(0, Y1 + 0.17, rz);
    rail.scale.set(1, XB * 2, 1);
    for (let i = 0; i < 9; i++) {
      tmpM.compose(tmpP.set((i - 4) * 1.15, Y1 + 0.085, rz), tmpQ, tmpS.set(1, 0.17, 1));
      posts.setMatrixAt(i, tmpM);
    }
    posts.instanceMatrix.needsUpdate = true;

    // displays lie on the console, tilted a little towards the eye
    screens.forEach(item => {
      const dw = item.x1 - item.x0;
      const dh = dw * (item.h / item.w);
      const tilt = 0.42;
      item.mesh.position.set((item.x0 + item.x1) / 2, Y1 + 0.03 + Math.sin(tilt) * dh * 0.5, -(DF - 0.36) + Math.cos(tilt) * dh * 0.5);
      item.mesh.rotation.set(-Math.PI / 2 + tilt, 0, 0);
      item.mesh.scale.set(dw, dh, 1);
      item.bezel.position.copy(item.mesh.position);
      item.bezel.position.y -= 0.004;
      item.bezel.position.z -= 0.004;
      item.bezel.rotation.copy(item.mesh.rotation);
      item.bezel.scale.set(dw + 0.07, dh + 0.07, 1);
    });
    lamps.forEach(lamp => lamp.position.set(lamp.userData.x, Y1 + 0.04, -(DF - 0.08)));
    dirty = false;
  }

  /* ---------- per frame ---------- */
  let time = 0;
  let paintClock = 0;
  let thrust = 0;
  const sunDir = new T.Vector3(0, 0, -1);

  function paint(dt) {
    paintClock += dt;
    if (paintClock < 0.11) return;
    paintClock = 0;
    screens.forEach(item => {
      item.draw(item.ctx, item.w, item.h, time);
      item.mesh.material.map.needsUpdate = true;
    });
  }

  function update(dt, { warp = 0, flying = false, paused = false, sun } = {}) {
    const calm = paused || reduce.matches;
    shown += ((place.visible ? 1 : 0) - shown) * Math.min(1, dt * 2.6);
    const on = shown > 0.02;
    scene.visible = on;
    if (!on) return;
    if (!calm) time += dt;

    const glide = Math.min(1, dt * 3);
    for (const k in cur) {
      const next = ease(cur[k], place.box[k], glide);
      if (Math.abs(next - cur[k]) > 0.00005) dirty = true;
      cur[k] = next;
    }
    if (shown < 0.995 || dirty) layout();

    // the cabin sways slowly; a little tremble when the ship is moving fast
    const speed = clamp(warp * 1.2 + (flying ? 0.35 : 0), 0, 1.4);
    thrust += (speed - thrust) * Math.min(1, dt * 2.5);
    const sway = calm ? 0 : 1;
    const shake = calm ? 0 : thrust;
    camera.position.set(
      Math.sin(time * 0.31) * 0.012 * sway + Math.sin(time * 41) * 0.0016 * shake + Math.sin(time * 27.3) * 0.0011 * shake,
      Math.sin(time * 0.23 + 1) * 0.009 * sway + Math.sin(time * 37 + 2) * 0.0014 * shake,
      Math.sin(time * 0.17) * 0.006 * sway
    );
    camera.rotation.z = Math.sin(time * 0.19) * 0.0016 * sway + Math.sin(time * 33) * 0.0004 * shake;

    // the sun lights the frame only when it is in front of the ship; it comes through the glass
    if (sun && (sun.x || sun.y || sun.z)) {
      sunDir.set(sun.x, sun.y, sun.z).normalize();
      const front = clamp(-sunDir.z * 1.5, 0, 1);
      sunLight.position.copy(sunDir).multiplyScalar(10);
      sunLight.intensity = 3.4 * front;
      dustMat.opacity = 0.2 + 0.5 * front;
    }
    consoleLight.intensity = 5.2 + (calm ? 0 : Math.sin(time * 1.6) * 0.5 + Math.sin(time * 23) * 0.12 * thrust);
    strips.mesh.material.color.setRGB(0.62, 0.95, 1).multiplyScalar(1.1 + (calm ? 0 : Math.sin(time * 1.1) * 0.08));
    glow.mesh.material.opacity = 0.55 + (calm ? 0 : Math.sin(time * 1.1) * 0.06 + Math.sin(time * 19) * 0.03 * thrust);

    lamps.forEach(lamp => {
      const d = lamp.userData;
      lamp.material.opacity = calm ? 0.8 : 0.35 + 0.65 * Math.max(0, Math.sin(time * d.speed * 2.2 + d.phase));
    });

    if (!calm) {
      for (let i = 0; i < DUST; i++) {
        dustPos[i * 3] += dustVel[i * 3] * dt;
        dustPos[i * 3 + 1] += dustVel[i * 3 + 1] * dt;
        dustPos[i * 3 + 2] += dustVel[i * 3 + 2] * dt;
        if (dustPos[i * 3 + 1] > 1.4) dustPos[i * 3 + 1] = -1.4;
        if (Math.abs(dustPos[i * 3]) > 2.7) dustPos[i * 3] *= -0.98;
        if (dustPos[i * 3 + 2] > -0.6) dustPos[i * 3 + 2] = -2.8;
        if (dustPos[i * 3 + 2] < -2.8) dustPos[i * 3 + 2] = -0.6;
      }
      dustGeo.attributes.position.needsUpdate = true;
    }
    if (screens.length) paint(calm ? 0.2 : dt);
  }

  function render() {
    if (!scene.visible) return;
    const auto = renderer.autoClear;
    renderer.autoClear = false;
    renderer.clearDepth();
    renderer.render(scene, camera);
    renderer.autoClear = auto;
  }

  return {
    update,
    render,
    // compile every material up front (in parallel where the browser can): the cabin is drawn over the scene, so a first-use compile would stall a frame mid-flight
    compile() {
      const was = scene.visible;
      scene.visible = true;
      try { return renderer.compileAsync(scene, camera).catch(() => {}); } finally { scene.visible = was; }
    },
    resize(next) {
      aspect = next || 1;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      dirty = true;
      layout();
    },
    set(next = {}) {
      if (next.box) Object.assign(place.box, next.box);
      if (typeof next.visible === 'boolean') place.visible = next.visible;
      if (next.snap) Object.assign(cur, place.box);
      if (reduce.matches) shown = place.visible ? 1 : 0;
      dirty = true;
      layout();
    }
  };
}
