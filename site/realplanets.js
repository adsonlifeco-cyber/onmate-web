// Realism layer for the journey page (/hanh-trinh/); solar.js loads it only when createSolarExplorer gets {real: true}, so the homepage is untouched.
// It builds on the textures that are already on the page and adds only generated detail (no extra image files):
//   - a dim ambient light, so the side facing away from the Sun is really dark and every planet shows a terminator,
//   - soft atmospheres: a halo behind each planet and a thin lit limb in front of Earth, brighter on the side that faces the Sun,
//   - Earth: ocean glint (roughness map), city lights on the night side, lit clouds,
//   - relief (bump) on the rocky planets, the Sun's animated granulation and glow, Saturn's rings lit by the Sun with the planet's shadow on them,
//   - a faint Milky Way behind the stars.
// The Sun sits at the world origin, so the direction to the Sun is simply the opposite of a body's world position.
import { earthMaps, milkyWay } from './realtex.js';
const cv = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
// the generated pictures are computed in a worker (realtex.js); if no worker can run, the same functions run here
function compute(message, inline) {
  return new Promise(resolve => {
    let worker = null;
    try {
      worker = new Worker(new URL('./realtex.js', import.meta.url), { type: 'module' });
      worker.onmessage = event => { worker.terminate(); resolve(event.data); };
      worker.onerror = () => { worker.terminate(); resolve(inline()); };
      worker.postMessage(message);
    } catch {
      resolve(inline());
    }
  });
}
const SHELL_VERT = 'varying vec3 vN;varying vec3 vV;varying vec3 vWN;varying vec3 vL;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-p.xyz);vWN=normalize(mat3(modelMatrix)*normal);vL=normalize(-modelMatrix[3].xyz);gl_Position=projectionMatrix*p;}';
// halo: drawn on the far half of a slightly larger sphere, so it only shows around the planet and fades out towards the edge of the shell
const HALO_FRAG = 'uniform vec3 uColor;uniform float uK;uniform float uP;varying vec3 vN;varying vec3 vV;varying vec3 vWN;varying vec3 vL;void main(){float a=pow(clamp(-dot(normalize(vN),normalize(vV)),0.,1.),uP);float l=.16+.84*smoothstep(-.35,.55,dot(normalize(vWN),normalize(vL)));gl_FragColor=vec4(uColor,a*uK*l);}';
// limb: a thin bright edge on the near half, only on the lit side
const LIMB_FRAG = 'uniform vec3 uColor;uniform float uK;uniform float uP;varying vec3 vN;varying vec3 vV;varying vec3 vWN;varying vec3 vL;void main(){float f=pow(1.-abs(dot(normalize(vN),normalize(vV))),uP);float l=smoothstep(-.2,.5,dot(normalize(vWN),normalize(vL)));gl_FragColor=vec4(uColor,f*uK*l);}';
const NIGHT_FRAG = 'uniform sampler2D uMap;uniform float uK;varying vec2 vUv;varying vec3 vWN;varying vec3 vL;void main(){float dark=1.-smoothstep(-.1,.14,dot(normalize(vWN),normalize(vL)));vec3 c=texture2D(uMap,vUv).rgb;gl_FragColor=vec4(c*dark*uK,1.);}';
const NIGHT_VERT = 'varying vec2 vUv;varying vec3 vWN;varying vec3 vL;void main(){vUv=uv;vWN=normalize(mat3(modelMatrix)*normal);vL=normalize(-modelMatrix[3].xyz);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const SUN_FRAG = [
  'uniform float uT;varying vec3 vP;varying vec3 vN;varying vec3 vV;',
  'float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}',
  'float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}',
  'float fbm(vec3 p){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}',
  'void main(){vec3 p=normalize(vP)*3.4;float t=uT*.05;float g=fbm(p+vec3(t,t*.7,-t*.5));float g2=fbm(p*2.7-vec3(t*1.3,0.,t));float c=smoothstep(.34,.86,g*.6+g2*.55);float mu=abs(dot(normalize(vN),normalize(vV)));float rim=pow(1.-mu,3.4);vec3 col=mix(vec3(1.,.55,.14),vec3(.86,.28,.04),smoothstep(0.,.8,rim));gl_FragColor=vec4(col,clamp(c*.36+rim*.5,0.,.78));}'
].join('');
const SUN_VERT = 'varying vec3 vP;varying vec3 vN;varying vec3 vV;void main(){vP=position;vec4 p=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-p.xyz);gl_Position=projectionMatrix*p;}';
// Saturn's rings: lit by the Sun, with the planet's shadow falling across them
const RING_VERT = 'varying vec2 vUv;varying vec3 vW;varying vec3 vC;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vC=modelMatrix[3].xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
const RING_FRAG = 'uniform sampler2D uMap;uniform vec3 uTint;uniform float uR;varying vec2 vUv;varying vec3 vW;varying vec3 vC;void main(){vec4 t=texture2D(uMap,vUv);vec3 toSun=normalize(-vW);vec3 oc=vC-vW;float tc=dot(oc,toSun);float d=length(oc-toSun*tc);float lit=tc>0.?smoothstep(uR*.94,uR*1.06,d):1.;gl_FragColor=vec4(t.rgb*uTint*(.16+.84*lit),t.a*.9);}';

// what is atmosphere and what is not, per body index (sun, mercury, venus, earth, mars, jupiter, saturn, uranus, neptune)
const ATMO = [
  null,
  null,
  { c: [1, 0.84, 0.52], k: 1.05, p: 2.1, s: 1.09 },
  { c: [0.28, 0.58, 1], k: 1.3, p: 2.0, s: 1.13, limb: 0.7 },
  { c: [1, 0.62, 0.42], k: 0.4, p: 2.5, s: 1.06 },
  { c: [0.95, 0.8, 0.6], k: 0.42, p: 2.3, s: 1.05 },
  { c: [0.95, 0.85, 0.6], k: 0.42, p: 2.3, s: 1.05 },
  { c: [0.5, 0.9, 0.96], k: 0.85, p: 2.1, s: 1.08 },
  { c: [0.3, 0.5, 1], k: 1.0, p: 2.0, s: 1.09 }
];
const BUMP = { 1: 2.4, 2: 0.5, 4: 1.5 }; // relief on Mercury, Venus and Mars

export async function addRealism(T, { scene, bodies, ring, ambient, earthRim, earthClouds, milkyWay: showMilkyWay = true }) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = { uT: { value: 12 } };

  // dark side really dark
  ambient.intensity = 0.24;
  ambient.color.set(0x9fb4d8);

  const shell = (body, radius, fragment, vertex, uniforms, side, base) => {
    const material = new T.ShaderMaterial({ uniforms, vertexShader: vertex, fragmentShader: fragment, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side });
    const mesh = new T.Mesh(new T.SphereGeometry(radius, 72, 40), material);
    // dimmed planets (spot light on a few stages) dim their atmosphere too
    mesh.onBeforeRender = () => { uniforms.uK.value = base * body.material.color.r; };
    mesh.renderOrder = 2;
    body.add(mesh);
    return mesh;
  };

  /* atmospheres */
  ATMO.forEach((a, index) => {
    const body = bodies[index];
    if (!a || !body) return;
    const r = body.userData.radius;
    shell(body, r * a.s, HALO_FRAG, SHELL_VERT, { uColor: { value: new T.Color(...a.c) }, uK: { value: a.k }, uP: { value: a.p } }, T.BackSide, a.k);
    if (a.limb) shell(body, r * 1.012, LIMB_FRAG, SHELL_VERT, { uColor: { value: new T.Color(...a.c) }, uK: { value: a.limb }, uP: { value: 3 } }, T.FrontSide, a.limb);
  });

  /* relief on the rocky planets */
  Object.entries(BUMP).forEach(([index, scale]) => {
    const material = bodies[index]?.material;
    if (!material?.map) return;
    material.bumpMap = material.map;
    material.bumpScale = scale;
    material.needsUpdate = true;
  });

  /* Earth: ocean glint, city lights, lit clouds */
  const earth = bodies[3];
  const image = earth.material.map?.image;
  if (earthRim) earthRim.visible = false; // replaced by the lit limb above
  if (earthClouds) { earthClouds.material.opacity = 0.34; earthClouds.material.blending = T.NormalBlending; }
  if (image) {
    const W = 1024;
    const H = 512;
    const src = cv(W, H);
    const sc = src.getContext('2d', { willReadFrequently: true });
    sc.drawImage(image, 0, 0, W, H);
    const px = sc.getImageData(0, 0, W, H).data;
    const rough = cv(W, H);
    const rc = rough.getContext('2d');
    rc.fillStyle = 'rgb(235,235,235)'; // matt like the land until the real map arrives (no glossy flash)
    rc.fillRect(0, 0, W, H);
    const night = cv(W, H);
    const nc = night.getContext('2d');
    const roughMap = new T.CanvasTexture(rough);
    earth.material.roughnessMap = roughMap;
    earth.material.needsUpdate = true;
    const nightMap = new T.CanvasTexture(night);
    nightMap.colorSpace = T.SRGBColorSpace;
    const nightUniforms = { uMap: { value: nightMap }, uK: { value: 1.5 } };
    const nightMaterial = new T.ShaderMaterial({ uniforms: nightUniforms, vertexShader: NIGHT_VERT, fragmentShader: NIGHT_FRAG, transparent: true, depthWrite: false, blending: T.AdditiveBlending });
    const nightMesh = new T.Mesh(new T.SphereGeometry(earth.userData.radius * 1.003, 96, 56), nightMaterial);
    nightMesh.onBeforeRender = () => { nightUniforms.uK.value = 1.5 * earth.material.color.r; };
    nightMesh.renderOrder = 1;
    earth.add(nightMesh);
    // the real maps are worked out in the background and painted in when they arrive: only the pictures change, never a shader, so nothing is recompiled
    compute({ job: 'earth', px, W, H }, () => earthMaps(px, W, H)).then(({ rough: r, night: n }) => {
      rc.putImageData(new ImageData(r, W, H), 0, 0);
      nc.putImageData(new ImageData(n, W, H), 0, 0);
      roughMap.needsUpdate = true;
      nightMap.needsUpdate = true;
    }).catch(() => {});
  }

  /* the Sun: animated granulation and a wide glow */
  const sun = bodies[0];
  const sunMaterial = new T.ShaderMaterial({ uniforms: clock, vertexShader: SUN_VERT, fragmentShader: SUN_FRAG, transparent: true, depthWrite: false });
  const plasma = new T.Mesh(new T.SphereGeometry(sun.userData.radius * 1.004, 96, 56), sunMaterial);
  plasma.onBeforeRender = () => { if (!reduce) clock.uT.value = performance.now() / 1000; };
  plasma.renderOrder = 1;
  sun.add(plasma);
  const glowCanvas = cv(512, 512);
  const g = glowCanvas.getContext('2d');
  const grad = g.createRadialGradient(256, 256, 0, 256, 256, 256);
  grad.addColorStop(0, 'rgba(255,236,196,.95)');
  grad.addColorStop(0.35, 'rgba(255,196,110,.6)');
  grad.addColorStop(0.5, 'rgba(255,150,64,.26)');
  grad.addColorStop(0.75, 'rgba(255,110,40,.07)');
  grad.addColorStop(1, 'rgba(255,100,30,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 512);
  const glow = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(glowCanvas), transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0.9 }));
  glow.scale.setScalar(sun.userData.radius * 6.2);
  glow.renderOrder = 0;
  sun.add(glow);

  /* Saturn's rings */
  if (ring) {
    const tint = new T.Color(1, 1, 1);
    const ringMaterial = new T.ShaderMaterial({
      uniforms: { uMap: { value: ring.material.map }, uTint: { value: tint }, uR: { value: bodies[6].userData.radius } },
      vertexShader: RING_VERT,
      fragmentShader: RING_FRAG,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide
    });
    ringMaterial.color = tint; // solar.js dims bodies through material.color; the shader reads the same object
    ring.material.dispose();
    ring.material = ringMaterial;
  }

  /* Optional: a clean navigation scene keeps the theme's sky and avoids tinting a bitmap dome. */
  if (showMilkyWay) {
    const W = 1024;
    const H = 512;
    const sky = cv(W, H);
    const sx = sky.getContext('2d');
    sx.fillStyle = 'rgb(2,4,10)';
    sx.fillRect(0, 0, W, H);
    const map = new T.CanvasTexture(sky);
    map.colorSpace = T.SRGBColorSpace;
    const dome = new T.Mesh(new T.SphereGeometry(1000, 48, 24), new T.MeshBasicMaterial({ map, side: T.BackSide, depthWrite: false, fog: false }));
    dome.renderOrder = -100;
    dome.rotation.y = 0.9;
    scene.add(dome);
    scene.userData.sky = dome; // solar.js tints it to the active colour theme
    window.dispatchEvent(new Event('powspace:sky'));
    compute({ job: 'sky', W, H }, () => ({ sky: milkyWay(W, H) })).then(({ sky: data }) => {
      sx.putImageData(new ImageData(data, W, H), 0, 0);
      map.needsUpdate = true;
    }).catch(() => {});
  }
}
