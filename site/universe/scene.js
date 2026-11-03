/**
 * POWAI Universe — original procedural spacecraft, architecture and service worlds.
 * One renderer, shared resources, no post-processing / remote dependencies.
 * Earth surface: existing site asset, /assets/earth.jpg (retains its existing credits).
 */
import * as THREE from '../vendor/three.module.js';

const TAU = Math.PI * 2;
const SLUGS = {
  web: 'website-landing-page', ads: 'quang-cao-da-kenh',
  commerce: 'thuong-mai-dien-tu', social: 'social-media',
  ai: 'ai-tu-dong-hoa', data: 'du-lieu-phan-tich',
};

export async function createUniverse({ container, onSelect, onReady, onError } = {}) {
  if (!container) throw new Error('POWAI Universe needs a scene container.');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch (error) {
    onError?.(error);
    throw error;
  }
  renderer.setClearColor(0x07090e, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = .9;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-label', 'Vũ trụ POWAI: phi thuyền và sáu thế giới dịch vụ');
  canvas.setAttribute('role', 'img');
  canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:pan-y;outline:none;';

  const scene = new THREE.Scene();
  // Soft studio reflections give the ceramic and dark metal a readable curved surface.
  const environmentPixels = new Uint8Array(256 * 128 * 4);
  for (let y = 0; y < 128; y++) for (let x = 0; x < 256; x++) {
    const keySoftbox = Math.exp(-Math.pow((x - 76) / 29, 6) - Math.pow((y - 26) / 19, 6));
    const rimSoftbox = Math.exp(-Math.pow((x - 201) / 13, 6) - Math.pow((y - 51) / 37, 6));
    const p = (y * 256 + x) * 4;
    environmentPixels[p] = 9 + keySoftbox * 235 + rimSoftbox * 75;
    environmentPixels[p + 1] = 12 + keySoftbox * 229 + rimSoftbox * 104;
    environmentPixels[p + 2] = 18 + keySoftbox * 216 + rimSoftbox * 135;
    environmentPixels[p + 3] = 255;
  }
  const reflectionMap = new THREE.DataTexture(environmentPixels, 256, 128, THREE.RGBAFormat);
  reflectionMap.colorSpace = THREE.SRGBColorSpace;
  reflectionMap.mapping = THREE.EquirectangularReflectionMapping;
  reflectionMap.needsUpdate = true;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environmentTarget = pmrem.fromEquirectangular(reflectionMap);
  scene.environment = environmentTarget.texture;
  scene.environmentIntensity = .65;
  pmrem.dispose(); reflectionMap.dispose();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 180);
  const geometryPool = new Set();
  const materialPool = new Set();
  const texturePool = new Set();
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const lookAt = new THREE.Vector3();
  const goalLook = new THREE.Vector3();
  const goalPosition = new THREE.Vector3();
  const helper = new THREE.Object3D();
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let host = container, view = 'hero', selected = null, disposed = false;
  let motion = true, paused = false, contextLost = false, raf = 0;
  let lastTime = 0, elapsed = 0, frames = 0, frameTime = 0, width = 1, height = 1;
  let dragStart = null, transition = false;
  const aim = new THREE.Vector2(), aimTarget = new THREE.Vector2();
  const drawPosition = new THREE.Vector3();
  let hoverSlug = null;
  let scrollProgress = 0, progressTarget = 0;
  const geometries = {};

  const own = (geometry) => { geometryPool.add(geometry); return geometry; };
  const material = (color, roughness = 0.5, metalness = 0.15, extra = {}) => {
    const result = new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
    materialPool.add(result);
    return result;
  };
  const mat = {
    ceramic: material(0xe6e1d5, 0.38, 0.24), pale: material(0xa4b0b4, 0.46, 0.35),
    graphite: material(0x202932, 0.53, 0.6), black: material(0x090f16, 0.48, 0.5),
    metal: material(0x56636c, 0.36, 0.8), red: material(0xb52b31, 0.42, 0.35),
    signal: material(0xff3e43, 0.45, 0.2, { emissive: 0xd61624, emissiveIntensity: 1.7 }),
    glass: material(0x071f2c, 0.12, 0.75, { emissive: 0x0b2632, emissiveIntensity: 0.3 }),
    bronze: material(0x99715b, 0.7, 0.24), sand: material(0xb6a18c, 0.9, 0.05),
    basalt: material(0x3c4147, 0.93, 0.04), stone: material(0x7e8585, 0.95, 0.03),
    ice: material(0x8aaab3, 0.39, 0.23), deepIce: material(0x435d6c, 0.55, 0.3),
    water: material(0x183c49, 0.25, 0.48), island: material(0x777f6d, 0.88, 0.07),
  };
  function primitive(name, make) {
    if (!geometries[name]) geometries[name] = own(make());
    return geometries[name];
  }
  const boxGeo = primitive('box', () => new THREE.BoxGeometry(1, 1, 1));
  const sphereGeo = primitive('sphere', () => new THREE.SphereGeometry(1, 32, 20));
  const cylinderGeo = primitive('cylinder', () => new THREE.CylinderGeometry(1, 1, 1, 32));
  const octGeo = primitive('oct', () => new THREE.CylinderGeometry(1, 1, 1, 8));
  function mesh(geometry, surface, parent, pos = [0, 0, 0], scale = [1, 1, 1], rotation) {
    const item = new THREE.Mesh(geometry, surface);
    item.position.set(...pos); item.scale.set(...scale);
    if (rotation) item.rotation.set(...rotation);
    parent.add(item);
    return item;
  }
  const box = (parent, pos, scale, surface = mat.ceramic, rotation) => mesh(boxGeo, surface, parent, pos, scale, rotation);
  const cylinder = (parent, pos, scale, surface = mat.metal, rotation) => mesh(cylinderGeo, surface, parent, pos, scale, rotation);
  const group = (parent, pos = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(...pos); parent.add(g); return g; };
  function instances(geometry, surface, parent, transforms) {
    const item = new THREE.InstancedMesh(geometry, surface, transforms.length);
    transforms.forEach(({ p, s = [1, 1, 1], r = [0, 0, 0] }, index) => {
      helper.position.set(...p); helper.scale.set(...s); helper.rotation.set(...r); helper.updateMatrix();
      item.setMatrixAt(index, helper.matrix);
    });
    item.instanceMatrix.needsUpdate = true;
    parent.add(item);
    return item;
  }
  function line(parent, points, color = 0x82434a, opacity = 0.55) {
    const surface = new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false });
    materialPool.add(surface);
    const geometry = own(new THREE.BufferGeometry().setFromPoints(points.map(p => new THREE.Vector3(...p))));
    const item = new THREE.Line(geometry, surface); parent.add(item); return item;
  }
  function curve(parent, points, radius = 0.016, surface = mat.signal) {
    const path = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
    return mesh(own(new THREE.TubeGeometry(path, 40, radius, 5, false)), surface, parent);
  }
  function annulus(inner, outer, depth, start, length, segments = 64) {
    const shape = new THREE.Shape();
    shape.moveTo(Math.cos(start) * outer, Math.sin(start) * outer);
    shape.absarc(0, 0, outer, start, start + length, false);
    shape.lineTo(Math.cos(start + length) * inner, Math.sin(start + length) * inner);
    shape.absarc(0, 0, inner, start + length, start, true);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: segments });
    geo.translate(0, 0, -depth / 2);
    return own(geo);
  }
  function polygonPrism(outline, depth) {
    const shape = new THREE.Shape();
    outline.forEach(([x, z], i) => i ? shape.lineTo(x, z) : shape.moveTo(x, z));
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.025, bevelSegments: 1 });
    geo.rotateX(Math.PI / 2); geo.translate(0, depth / 2, 0);
    return own(geo);
  }

  // Thick, continuous architectural shell. Dark panel seams stay subordinate to the red slit.
  function makeStation() {
    const root = new THREE.Group();
    const start = -.2, length = 3.95;
    mesh(annulus(10.4, 11.85, 1.08, start, length), mat.graphite, root);
    mesh(annulus(10.38, 10.52, 1.2, start, length), mat.metal, root);
    mesh(annulus(11.7, 12.02, 1.3, start, length), mat.black, root);
    mesh(annulus(10.88, 10.91, .035, start, length), mat.signal, root, [0, 0, .57]);
    mesh(annulus(11.01, 11.05, .065, start, length), mat.black, root, [0, 0, .57]);
    const panels = [], seams = [], hardware = [];
    for (let i = 0; i < 52; i++) {
      const a = start + (i + .5) * length / 52;
      const c = Math.cos(a), t = Math.sin(a);
      panels.push({p:[c*11.34,t*11.34,.58],s:[.61,.73,.07],r:[0,0,a]});
      seams.push({p:[c*10.68,t*10.68,.59],s:[.22,.025,.035],r:[0,0,a]});
      if(i%3===0) hardware.push({p:[c*11.69,t*11.69,.67],s:[.16,.31,.19],r:[0,0,a]});
    }
    instances(boxGeo, mat.graphite, root, panels);
    instances(boxGeo, mat.black, root, seams);
    instances(boxGeo, mat.metal, root, hardware);
    return root;
  }

  // Sculpted expedition vessel: continuous pressure hull under individually separated ceramic tiles.
  // The profile runs nose (-X) to engineering bay (+X), with a substantial keel and paired nacelles.
  function makeShip() {
    const ship = new THREE.Group();
    const profiles = [
      [-3.7,.19,.24],[-3.45,.4,.43],[-3.0,.61,.61],[-2.4,.73,.69],
      [-1.65,.82,.73],[-.8,.84,.72],[.1,.82,.68],[.95,.75,.59],
      [1.65,.67,.5],[2.25,.51,.4],[2.65,.37,.31],[2.8,.29,.26]
    ];
    function skin(profile, startAngle, endAngle, surface, parent, gap=0, segments=16) {
      const positions=[], indices=[];
      profile.forEach(([x,w,h],row)=>{
        for(let j=0;j<=segments;j++) {
          const a=startAngle+(endAngle-startAngle)*j/segments;
          positions.push(x, Math.cos(a)*h, Math.sin(a)*w);
          if(row && j) { const n=row*(segments+1)+j; indices.push(n-1,n-(segments+1),n,n-1,n-(segments+2),n-(segments+1)); }
        }
      });
      const geometry=own(new THREE.BufferGeometry());
      geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setIndex(indices);geometry.computeVertexNormals();
      return mesh(geometry,surface,parent);
    }
    skin(profiles,0,TAU,mat.black,ship,0,64);
    // Slightly raised ceramic segments expose narrow graphite expansion joints.
    for(let row=0;row<profiles.length-1;row++) {
      const a=profiles[row],b=profiles[row+1];
      for(let panel=0;panel<12;panel++) {
        const angle=(panel+.5)/12*TAU;
        const ceramic=Math.cos(angle)>-.28;
        const first=[a[0]+.007,a[1]+.025,a[2]+.025];
        const last=[b[0]-.007,b[1]+.025,b[2]+.025];
        skin([first,last],panel/12*TAU+.004,(panel+1)/12*TAU-.004,ceramic?mat.ceramic:mat.graphite,ship,0,6);
      }
    }
    cylinder(ship,[-3.7,0,0],[.2,.09,.2],mat.metal,[0,0,Math.PI/2]);
    cylinder(ship,[-3.76,0,0],[.135,.035,.135],mat.black,[0,0,Math.PI/2]);
    cylinder(ship,[-3.79,0,0],[.062,.04,.062],mat.glass,[0,0,Math.PI/2]);
    // Dorsal bridge is sunk into the hull; windows are divided by real frames.
    const bridge=group(ship,[-1.5,.57,0]);
    mesh(sphereGeo,mat.graphite,bridge,[0,0,0],[1.08,.37,.51]);
    for(const sign of [-1,1]) {
      for(let i=0;i<3;i++) box(bridge,[-.54+i*.42,.22,sign*.31],[.34,.15,.065],mat.glass,[0,sign*.14,0]);
      box(ship,[-1.5,.59,sign*.52],[1.55,.07,.08],mat.ceramic);
      box(ship,[-2.25,.12,sign*.65],[.66,.055,.035],mat.red,[0,sign*-.1,0]);
      // Broad equipment shoulders link the hull to full-volume engine housings.
      box(ship,[.8,-.2,sign*.76],[2.4,.36,.52],mat.graphite,[0,sign*-.08,0]);
      const engine=group(ship,[1.05,-.14,sign*1.05]);
      const engineProfile=[[-1.5,.32,.32],[-1.28,.48,.48],[-.85,.53,.53],[.5,.53,.53],[1.13,.46,.46],[1.5,.34,.34]];
      skin(engineProfile,0,TAU,mat.graphite,engine,0,48);
      for(let row=1;row<4;row++) {
        const a=engineProfile[row],b=engineProfile[row+1];
        for(let k=0;k<8;k++) skin([[a[0]+.02,a[1]+.026,a[2]+.026],[b[0]-.02,b[1]+.026,b[2]+.026]],k/8*TAU+.01,(k+1)/8*TAU-.01,k===3||k===4?mat.graphite:mat.ceramic,engine,0,6);
      }
      for(const x of [-1.36,1.26]) {
        cylinder(engine,[x,0,0],[.445,.13,.445],mat.metal,[0,0,Math.PI/2]);
        cylinder(engine,[x+(x>0?.075:-.075),0,0],[.366,.035,.366],mat.black,[0,0,Math.PI/2]);
      }
      const ring=mesh(annulus(.356,.376,.025,0,TAU),mat.red,engine,[-1.45,0,0]);ring.rotation.y=Math.PI/2;
      cylinder(engine,[1.5,0,0],[.3,.19,.3],mat.black,[0,0,Math.PI/2]);
      const exhaust=mesh(annulus(.22,.24,.035,0,TAU),mat.signal,engine,[1.61,0,0]);exhaust.rotation.y=Math.PI/2;
      box(ship,[1.45,.43,sign*1.02],[.61,.027,.28],mat.graphite);
      box(ship,[1.45,.448,sign*1.02],[.34,.015,.16],mat.metal);
    }
    // Ribbed engineering keel, hatches, fasteners and maintenance rails add honest depth.
    box(ship,[.1,-.62,0],[3.9,.27,.75],mat.graphite);
    const fins=[], fasteners=[], vents=[];
    for(let i=0;i<18;i++) {
      fins.push({p:[-1.5+i*.2,-.79,0],s:[.055,.16,.68]});
      for(const sign of [-1,1]) {
        fasteners.push({p:[-2.65+i*.27,.42,sign*(.48+(i<7?i*.026:(17-i)*.018))],s:[.018,.018,.018]});
        if(i<9) vents.push({p:[-.1+i*.16,.54,sign*.49],s:[.055,.025,.17]});
      }
    }
    instances(boxGeo,mat.metal,ship,fins);instances(sphereGeo,mat.metal,ship,fasteners);instances(boxGeo,mat.black,ship,vents);
    for(let i=0;i<3;i++) {
      box(ship,[-.3+i*.7,.7-i*.055,0],[.44,.038,.39],mat.metal);
      box(ship,[-.3+i*.7,.725-i*.055,0],[.35,.022,.3],mat.graphite);
      box(ship,[-.3+i*.7,.74-i*.055,0],[.22,.012,.02],mat.pale);
    }
    box(ship,[-.75,.45,.75],[.07,.33,.023],mat.red,[.2,0,0]);
    for(const sign of [-1,1]) {
      cylinder(ship,[2.45,-.25,sign*.59],[.035,1.13,.035],mat.metal,[0,0,Math.PI/2]);
      mesh(sphereGeo,mat.signal,ship,[2.99,-.25,sign*.59],[.022,.022,.022]);
    }
    batchSurfaces(ship);
    return ship;
  }

  // Consolidate static pieces sharing a material; the parent remains freely animatable.
  function batchSurfaces(root) {
    root.updateMatrixWorld(true);
    const inverse = root.matrixWorld.clone().invert();
    const batches = new Map();
    root.traverse(item => {
      if (!item.isMesh || item.isInstancedMesh || Array.isArray(item.material)) return;
      const names = Object.keys(item.geometry.attributes).sort();
      const key = item.material.uuid + ':' + names.join(',');
      if (!batches.has(key)) batches.set(key, { material: item.material, names, items: [] });
      batches.get(key).items.push(item);
    });
    batches.forEach(({ material: surface, names, items }) => {
      if (items.length < 2) return;
      const geometries = items.map(item => {
        const geometry = item.geometry.index ? item.geometry.toNonIndexed() : item.geometry.clone();
        return geometry.applyMatrix4(inverse.clone().multiply(item.matrixWorld));
      });
      const joined = new THREE.BufferGeometry();
      names.forEach(name => {
        const arrays = geometries.map(geometry => geometry.attributes[name]);
        const data = new Float32Array(arrays.reduce((sum, attr) => sum + attr.array.length, 0));
        let offset = 0;
        arrays.forEach(attr => { data.set(attr.array, offset); offset += attr.array.length; });
        joined.setAttribute(name, new THREE.BufferAttribute(data, arrays[0].itemSize));
      });
      geometries.forEach(geometry => geometry.dispose());
      items.forEach(item => item.removeFromParent());
      mesh(own(joined), surface, root);
    });
  }

  scene.add(new THREE.HemisphereLight(0xb7c6d7, 0x13151d, 1.1));
  const key = new THREE.DirectionalLight(0xf5ede1, 3.3); key.position.set(-3, 7, 5); scene.add(key);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: .5, far: 35 });
  key.shadow.normalBias = .015;
  const rim = new THREE.DirectionalLight(0x829bb9, 2.4); rim.position.set(8, 3, -5); scene.add(rim);
  const bounce = new THREE.DirectionalLight(0xcc4b4d, .45); bounce.position.set(-5, -3, 3); scene.add(bounce);

  const hero = group(scene), overview = group(scene), mission = group(scene), contact = group(scene);
  const station = makeStation(); hero.add(station);
  station.position.set(3.7, -6.3, -7.5); station.rotation.set(.16, -.23, -.1);
  const ship = makeShip(); hero.add(ship); ship.position.set(0, .05, 1.1); ship.rotation.set(.12, .48, -.20); ship.scale.setScalar(1.32);
  ship.traverse(part => { if (part.isMesh) { part.castShadow = true; part.receiveShadow = true; } });
  const earthMaterial = material(0x72899b, .92, 0);
  const earth = mesh(sphereGeo, earthMaterial, hero, [4, 1.6, -10], [1.05, 1.05, 1.05]);
  earth.rotation.set(.2, 2.2, -.15);
  new THREE.TextureLoader().load('/assets/earth.jpg', texture => {
    if (disposed) { texture.dispose(); return; }
    texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    texturePool.add(texture); earthMaterial.map = texture; earthMaterial.color.set(0xb9c6d1); earthMaterial.needsUpdate = true; drawOnce();
  }, undefined, () => { /* A geometric Earth remains visible if the optional map is unavailable. */ });

  // Seeded star positions: stable screenshots and no random motion or noise textures.
  let seed = 71429;
  const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const starData = [];
  for (let i = 0; i < 220; i++) starData.push((random() - .5) * 80, (random() - .5) * 60, -20 - random() * 55);
  const starGeometry = own(new THREE.BufferGeometry()); starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starData, 3));
  const starMaterial = new THREE.PointsMaterial({ color: 0xa7b4c8, size: .045, transparent: true, opacity: .56, depthWrite: false, sizeAttenuation: true });
  materialPool.add(starMaterial); scene.add(new THREE.Points(starGeometry, starMaterial));

  // Local deterministic geology: continuous landforms, stratified cut faces and micro-relief.
  // Shared noise maps are tiny procedural assets and follow the renderer's existing disposal pool.
  function grainMap() {
    const size = 128, pixels = new Uint8Array(size * size * 4);
    let n = 91357;
    for (let i = 0; i < size * size; i++) {
      n = (n * 16807) % 2147483647;
      const value = 100 + Math.floor((n / 2147483647) * 100);
      pixels.set([value, value, value, 255], i * 4);
    }
    const texture = new THREE.DataTexture(pixels, size, size, THREE.RGBAFormat);
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(5, 3); texture.magFilter = THREE.LinearFilter;
    texture.minFilter = THREE.LinearFilter; texture.needsUpdate = true;
    texturePool.add(texture); return texture;
  }
  const mineralGrain = grainMap();
  const worldStone = material(0x92918b, .92, .06, { bumpMap: mineralGrain, bumpScale: .035, vertexColors: true });
  const worldBasalt = material(0x555962, .91, .12, { bumpMap: mineralGrain, bumpScale: .045, vertexColors: true });
  const worldCopper = material(0xb48569, .77, .31, { bumpMap: mineralGrain, bumpScale: .033, vertexColors: true });
  const worldIce = material(0xa3bdc6, .37, .22, { bumpMap: mineralGrain, bumpScale: .013, vertexColors: true });
  const mineralNoise = (x, y, z) =>
    Math.sin(x * 5.3 + z * 2.7) * Math.cos(y * 6.1 - z * 3.2) * .6 +
    Math.sin(x * 13.9 - y * 8.2) * Math.cos(z * 17.1 + y * 5.8) * .27 +
    Math.sin(x * 39.7 + z * 24.4) * Math.sin(y * 35.1 - x * 8.2) * .13;
  function terrain(radius, detail, kind) {
    const geo = new THREE.SphereGeometry(radius, 72, 48);
    const pos = geo.attributes.position, colors = [], uv = [];
    const p = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      p.fromBufferAttribute(pos, i).normalize();
      const n = mineralNoise(p.x, p.y, p.z);
      const sourceY = p.y;
      uv.push(Math.atan2(p.z, p.x) / TAU + .5, Math.acos(p.y) / Math.PI);
      p.multiplyScalar(radius * (1 + .1 * n));
      if (kind === 'web') {
        // Eroded lower hemisphere, stepped crown cut into the geology.
        if (p.y > .08) p.y = Math.floor(p.y * 8) / 8 + .012 * n;
        if (p.y > .44) p.y = .44 + (p.y - .44) * .17;
        p.x *= 1.04;
      }
      if (kind === 'ads') {
        // A narrow tectonic cleft passes through the complete body.
        p.x += p.x > 0 ? .035 : -.035;
        p.y *= 1.04;
      }
      if (kind === 'commerce' && sourceY > .15) {
        const radial = Math.hypot(p.x, p.z);
        const rim = .4 + .2 * Math.sin(radial * 2.1);
        const basin = -.12 + .73 * Math.pow(Math.min(radial / .9, 1), 2.6);
        p.y = Math.min(p.y, radial < .86 ? Math.floor(basin * 11) / 11 + .012 * n : rim + n * .04);
      }
      if (kind === 'data') { p.x *= .92; p.y *= .74; }
      pos.setXYZ(i, p.x, p.y, p.z);
      const strata = Math.sin(p.y * (kind === 'commerce' ? 85 : 65) + n * 2.8);
      const tone = .72 + n * .14 + strata * .06;
      colors.push(tone, tone, tone);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.computeVertexNormals(); return own(geo);
  }
  function stratum(parent, radius, height, y, phase, surface, offset = [0, 0]) {
    const outline = [];
    for (let j = 0; j < 54; j++) {
      const a = j / 54 * TAU;
      const r = radius * (1 + Math.sin(a * 5 + phase) * .045 + Math.cos(a * 11 - phase) * .025);
      outline.push([Math.cos(a) * r, Math.sin(a) * r * .86]);
    }
    return mesh(polygonPrism(outline, height), surface, parent, [offset[0], y, offset[1]]);
  }
  const worlds = new Map();
  function world(slug, position, scale = 1) {
    const root = group(overview, position); root.scale.setScalar(scale); root.userData.slug = slug;
    worlds.set(slug, root); return root;
  }
  const web = world(SLUGS.web, [-3.6, 1.1, .5], 1.06);
  mesh(terrain(1, 8, 'web'), worldStone, web);
  const cutStone = material(0x92918a, .83, .08, { bumpMap: mineralGrain, bumpScale: .018 });
  const darkStone = material(0x51585b, .89, .1, { bumpMap: mineralGrain, bumpScale: .025 });
  // Architectural strata are inset into an excavated crown, leaving the rock silhouette intact.
  stratum(web, .77, .055, .48, .2, darkStone, [.025, .015]);
  stratum(web, .65, .045, .53, .7, cutStone, [.04, -.02]);
  stratum(web, .51, .032, .58, 1.6, darkStone, [.07, -.04]);
  const citySlabs = [], cityGlass = [], citySupports = [], terraceSteps = [];
  for (let b = 0; b < 8; b++) {
    const a = b * 2.39, radius = b < 3 ? .23 : .43;
    const x = Math.cos(a) * radius, z = Math.sin(a) * radius * .75;
    const floors = 3 + (b * 3) % 5, base = .57;
    const w = .16 + (b % 3) * .035, d = .12 + (b % 2) * .04;
    cityGlass.push({ p: [x, base + floors * .034, z], s: [w * .82, floors * .068, d * .8], r: [0, .22, 0] });
    for (let f = 0; f <= floors; f++) {
      citySlabs.push({ p: [x + Math.sin(f * .5) * .008, base + f * .068, z], s: [w, .018, d], r: [0, .22, 0] });
    }
    for (const side of [-1, 1]) citySupports.push({ p: [x + side * w * .37, base + floors * .033, z + d * .36], s: [.012, floors * .068, .012] });
  }
  for (let s = 0; s < 13; s++) terraceSteps.push({ p: [-.43 + s * .04, .49 + s * .007, .36], s: [.038, .014, .13] });
  instances(boxGeo, mat.glass, web, cityGlass);
  instances(boxGeo, mat.ceramic, web, citySlabs);
  instances(boxGeo, mat.metal, web, citySupports);
  instances(boxGeo, cutStone, web, terraceSteps);
  curve(web, [[-.67, .51, .1], [-.5, .55, .28], [-.2, .575, .32], [.13, .61, .22]], .006, mat.signal);

  const ads = world(SLUGS.ads, [-.7, 2.7, -1.4], .82);
  mesh(terrain(1, 9, 'ads'), worldBasalt, ads);
  curve(ads, [[-.06, -.82, .57], [-.04, -.44, .91], [.04, -.1, 1.015], [.035, .28, .97], [-.05, .62, .8], [-.02, .9, .44]], .009, mat.red);
  const basaltFragments = [], relayTrusses = [], relayPanels = [], antennaMasts = [];
  const pebbleGeo = own(new THREE.IcosahedronGeometry(1, 0));
  for (let i = 0; i < 82; i++) {
    const a = i * 2.39996, y = 1 - (i + .5) / 82 * 2, r = Math.sqrt(1 - y * y);
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const size = .018 + (Math.sin(i * 7.3) + 1) * .019;
    basaltFragments.push({ p: [x * 1.015 + Math.sign(x) * .035, y * 1.055, z * 1.015], s: [size * 1.7, size, size], r: [i, i * .7, i * .2] });
  }
  instances(pebbleGeo, mat.basalt, ads, basaltFragments);
  const relay = group(ads, [.14, .92, -.04]); relay.rotation.z = -.18;
  cylinder(relay, [0, .025, 0], [.19, .055, .19], mat.graphite);
  for (let i = 0; i < 3; i++) {
    const a = i / 3 * TAU;
    relayTrusses.push({ p: [Math.cos(a) * .08, .2, Math.sin(a) * .08], s: [.014, .36, .014], r: [Math.sin(a) * .17, 0, -Math.cos(a) * .17] });
  }
  const dishGeo = own(new THREE.SphereGeometry(.29, 28, 10, 0, TAU, 0, .86));
  const dish = mesh(dishGeo, material(0xaab0ad, .47, .65, { side: THREE.DoubleSide }), relay, [0, .61, 0]);
  dish.rotation.set(Math.PI - .3, 0, -.12);
  cylinder(relay, [0, .42, .04], [.009, .28, .009], mat.metal, [.3, 0, 0]);
  mesh(sphereGeo, mat.signal, relay, [0, .57, .08], [.012, .012, .012]);
  for (const side of [-1, 1]) {
    relayTrusses.push({ p: [side * .28, .1, 0], s: [.48, .014, .014] });
    for (let i = 0; i < 4; i++) {
      relayPanels.push({ p: [side * (.22 + i * .085), .11, .03], s: [.076, .014, .2], r: [.13, 0, 0] });
    }
  }
  for (let i = 0; i < 5; i++) {
    const a = i * 2.4, x = Math.cos(a) * .47, z = Math.sin(a) * .47;
    antennaMasts.push({ p: [x, 1.01, z], s: [.01, .26 + i * .012, .01] });
  }
  instances(boxGeo, mat.metal, relay, relayTrusses);
  instances(boxGeo, mat.glass, relay, relayPanels);
  instances(boxGeo, mat.pale, ads, antennaMasts);

  const commerce = world(SLUGS.commerce, [-3.15, -2.02, .85], .88);
  mesh(terrain(1, 12, 'commerce'), worldCopper, commerce);
  const copperDark = material(0x664d40, .83, .22, { bumpMap: mineralGrain, bumpScale: .027 });
  const copperLight = material(0xb29278, .83, .2, { bumpMap: mineralGrain, bumpScale: .022 });
  const basinTiles = [], containers = [], facilityRoofs = [], loadingRails = [];
  // Small industrial footprint reveals the scale of the crater without filling it with an icon.
  for (let i = 0; i < 14; i++) {
    const x = -.35 + (i % 7) * .105, z = -.13 + Math.floor(i / 7) * .12;
    basinTiles.push({ p: [x, -.055, z], s: [.098, .012, .11] });
    if (i % 3 !== 0) containers.push({ p: [x, -.018, z], s: [.073, .063, .07] });
  }
  for (let i = 0; i < 3; i++) {
    facilityRoofs.push({ p: [-.23 + i * .19, .08, -.27], s: [.16, .024, .16] });
    containers.push({ p: [-.23 + i * .19, .024, -.27], s: [.145, .09, .145] });
  }
  for (let i = 0; i < 12; i++) loadingRails.push({ p: [-.44 + i * .076, -.035, .19], s: [.012, .018, .075] });
  instances(boxGeo, copperDark, commerce, basinTiles);
  instances(boxGeo, mat.graphite, commerce, containers);
  instances(boxGeo, mat.ceramic, commerce, facilityRoofs);
  instances(boxGeo, copperLight, commerce, loadingRails);
  curve(commerce, [[-.8, .45, .13], [-.61, .22, .19], [-.47, .06, .27], [-.2, -.01, .3], [.2, -.01, .3], [.55, .15, .25], [.78, .42, .12]], .007, mat.signal);
  const rimRocks = [];
  for (let i = 0; i < 32; i++) {
    const a = i / 32 * TAU, r = .86 + Math.sin(i * 4.2) * .035;
    rimRocks.push({ p: [Math.cos(a) * r, .48 + Math.sin(a * 3) * .025, Math.sin(a) * r], s: [.08, .024 + (i % 3) * .014, .055], r: [0, -a, .13] });
  }
  instances(pebbleGeo, copperLight, commerce, rimRocks);

  const social = world(SLUGS.social, [.05, -2.48, 1.4], .89);
  // A single continuous spherical mesh carries actual coastline and raised island topography.
  const oceanGeo = new THREE.SphereGeometry(.97, 112, 72);
  const oceanPos = oceanGeo.attributes.position, oceanColors = [], coastPoints = [];
  const oceanLow = new THREE.Color(0x122c37), oceanHigh = new THREE.Color(0x254753);
  const coastColor = new THREE.Color(0x7c897a), landColor = new THREE.Color(0x5d685c);
  for (let i = 0; i < oceanPos.count; i++) {
    const p = new THREE.Vector3().fromBufferAttribute(oceanPos, i).normalize();
    const broad = Math.sin(p.x * 6.8 + p.z * 2.1) * Math.cos(p.z * 5.3 - p.y * 3.7) + Math.sin(p.y * 8.4 + p.x * 3.2) * .42;
    const small = mineralNoise(p.x * 1.8, p.y * 1.8, p.z * 1.8);
    const height = broad + small * .2 - .57;
    const land = height > 0;
    const radius = .97 + (land ? Math.min(.1, height * .16) + small * .015 : small * .0015);
    const color = land ? coastColor.clone().lerp(landColor, Math.min(1, height * 4)) : oceanLow.clone().lerp(oceanHigh, Math.max(0, Math.min(1, (height + .3) * 2)));
    oceanPos.setXYZ(i, p.x * radius, p.y * radius, p.z * radius);
    oceanColors.push(color.r, color.g, color.b);
    if (height > .035 && height < .1 && p.y > .25 && i % 23 === 0) coastPoints.push(p.multiplyScalar(radius + .015));
  }
  oceanGeo.setAttribute('color', new THREE.Float32BufferAttribute(oceanColors, 3)); oceanGeo.computeVertexNormals();
  mesh(own(oceanGeo), material(0xffffff, .63, .2, { vertexColors: true, bumpMap: mineralGrain, bumpScale: .006 }), social);
  const coastalLights = [];
  coastPoints.slice(0, 18).forEach(p => coastalLights.push({ p: p.toArray(), s: [.009, .009, .009] }));
  if (coastalLights.length) instances(sphereGeo, mat.pale, social, coastalLights);
  const socialNodes = [[-.38, .74, .55], [.39, .68, .63], [.13, .97, -.13]];
  socialNodes.forEach(([x, y, z]) => {
    const node = group(social, [x, y, z]); node.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(x, y, z).normalize());
    cylinder(node, [0, .015, 0], [.033, .012, .033], mat.ceramic);
    cylinder(node, [0, .058, 0], [.005, .08, .005], mat.metal);
    mesh(sphereGeo, mat.signal, node, [0, .102, 0], [.009, .009, .009]);
  });
  curve(social, [[-.38, .84, .55], [-.05, 1.05, .76], [.39, .78, .63]], .003, mat.pale);
  curve(social, [[.39, .78, .63], [.45, 1.12, .2], [.13, 1.07, -.13]], .003, mat.pale);

  const ai = world(SLUGS.ai, [3.2, 1.12, .8], 1.06);
  const shellMat = material(0xe5e1d6, .34, .33, { side: THREE.DoubleSide });
  const innerShell = material(0x414b52, .39, .72, { side: THREE.DoubleSide });
  const mechanism = group(ai); mechanism.rotation.set(.16, -.18, .16);
  // Separated shell plates have real thickness at every edge; the front is deliberately cut away.
  for (let band = 0; band < 3; band++) {
    for (let segment = 0; segment < 7; segment++) {
      const start = 2.85 + segment * .46, theta = .16 + band * .94;
      const outer = own(new THREE.SphereGeometry(1, 14, 12, start + .009, .443, theta, .91));
      const inner = own(new THREE.SphereGeometry(.945, 14, 12, start + .009, .443, theta, .91));
      mesh(outer, shellMat, mechanism); mesh(inner, innerShell, mechanism);
      // Leading panel edges expose the machined graphite backing instead of paper-thin sheets.
      if (segment === 0 || segment === 6) {
        const edge = [];
        const angle = segment === 0 ? start + .009 : start + .452;
        for (let k = 0; k <= 14; k++) {
          const t = theta + .91 * k / 14;
          edge.push([-Math.cos(angle) * Math.sin(t) * .973, Math.cos(t) * .973, Math.sin(angle) * Math.sin(t) * .973]);
        }
        curve(mechanism, edge, .027, mat.metal);
      }
    }
  }
  mesh(sphereGeo, mat.black, mechanism, [0, 0, 0], [.48, .48, .48]);
  const turbine = group(mechanism, [0, 0, .17]); turbine.rotation.set(.2, -.2, .12);
  mesh(annulus(.49, .6, .12, 0, TAU), mat.graphite, turbine);
  mesh(annulus(.59, .62, .025, 0, TAU), mat.metal, turbine, [0, 0, .08]);
  mesh(annulus(.36, .39, .028, 0, TAU), mat.red, turbine, [0, 0, .17]);
  const blades = [], collarBolts = [], coils = [];
  for (let i = 0; i < 40; i++) {
    const a = i / 40 * TAU;
    blades.push({ p: [Math.cos(a) * .46, Math.sin(a) * .46, .13], s: [.2, .018, .055], r: [0, .2, a + .4] });
    collarBolts.push({ p: [Math.cos(a) * .575, Math.sin(a) * .575, .099], s: [.012, .012, .012] });
    if (i % 2 === 0) coils.push({ p: [Math.cos(a) * .71, Math.sin(a) * .71, -.05], s: [.11, .035, .16], r: [0, 0, a] });
  }
  instances(boxGeo, mat.pale, turbine, blades);
  instances(sphereGeo, mat.black, turbine, collarBolts);
  instances(boxGeo, mat.metal, turbine, coils);
  cylinder(turbine, [0, 0, .11], [.24, .24, .24], mat.graphite, [Math.PI / 2, 0, 0]);
  cylinder(turbine, [0, 0, .25], [.19, .025, .19], mat.ceramic, [Math.PI / 2, 0, 0]);
  box(turbine, [0, 0, .268], [.13, .015, .008], mat.signal);
  const lifted = mesh(own(new THREE.SphereGeometry(1.02, 22, 18, 1.13, .6, .57, 1.68)), shellMat, ai, [.18, .06, .18]);
  lifted.rotation.set(.03, -.15, -.13);

  const data = world(SLUGS.data, [3.5, -1.7, -1.1], .9);
  mesh(terrain(.85, 6, 'data'), worldIce, data, [0, -.13, 0]);
  // Faulted crystal slabs are tapered, skewed and individually oriented, never stacked rings.
  function iceShard(width, height, depth, skew) {
    const points = [
      [-width * .5, 0, -depth * .5], [width * .5, .03, -depth * .45],
      [width * .42, 0, depth * .5], [-width * .43, -.04, depth * .4],
      [-width * .25 + skew, height * .9, -depth * .28], [width * .24 + skew, height, -depth * .17],
      [width * .2 + skew, height * .85, depth * .21], [-width * .23 + skew, height * .78, depth * .23],
    ];
    const indices = [0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7];
    const geometry = new THREE.BufferGeometry(); geometry.setAttribute('position', new THREE.Float32BufferAttribute(points.flat(), 3)); geometry.setIndex(indices);
    const flat = geometry.toNonIndexed(); geometry.dispose(); flat.computeVertexNormals(); return own(flat);
  }
  const iceLight = material(0xb0c4c9, .31, .23, { bumpMap: mineralGrain, bumpScale: .007 });
  const iceMid = material(0x6d909e, .4, .28, { bumpMap: mineralGrain, bumpScale: .009 });
  const shardGeo = iceShard(.3, .76, .24, .075);
  const shardTransforms = [], darkShardTransforms = [];
  for (let i = 0; i < 22; i++) {
    const a = i * 2.39996, r = .12 + Math.sqrt(i / 22) * .58;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const height = .6 + ((i * 7) % 11) / 11 * .7;
    const entry = { p: [x, -.12 + (1 - r) * .25, z], s: [.8 + (i % 3) * .2, height, .8 + (i % 2) * .4], r: [Math.sin(a) * .32, a, -Math.cos(a) * .28] };
    (i % 3 === 0 ? darkShardTransforms : shardTransforms).push(entry);
  }
  instances(shardGeo, iceLight, data, shardTransforms);
  instances(shardGeo, iceMid, data, darkShardTransforms);
  const rubble = [];
  for (let i = 0; i < 34; i++) {
    const a = i * 2.39996, y = -.5 + (i % 9) * .085, r = Math.sqrt(Math.max(.1, .69 - y * y));
    rubble.push({ p: [Math.cos(a) * r, y, Math.sin(a) * r], s: [.045 + (i % 3) * .023, .07, .05], r: [a, a * .3, .3] });
  }
  instances(pebbleGeo, iceMid, data, rubble);
  const observatory = group(data, [-.38, .28, .47]); observatory.rotation.y = -.3;
  box(observatory, [0, 0, 0], [.17, .1, .13], mat.graphite);
  box(observatory, [0, .058, 0], [.2, .015, .15], mat.ceramic);
  box(observatory, [0, .02, .068], [.12, .025, .007], mat.glass);
  curve(data, [[-.62, -.38, .43], [-.45, -.1, .69], [-.17, .01, .77], [.17, .1, .74]], .005, mat.pale);

  const core = group(overview, [0, .25, -.5]);
  mesh(octGeo, mat.graphite, core, [0, 0, 0], [.48, .14, .48]);
  mesh(octGeo, mat.ceramic, core, [0, .1, 0], [.34, .08, .34]);
  mesh(sphereGeo, mat.graphite, core, [0, .2, 0], [.2, .16, .2]);
  const coreRing = mesh(annulus(.22, .24, .02, 0, TAU), mat.signal, core, [0, .2, 0]);
  coreRing.rotation.x = Math.PI / 2;
  const coreHalo = mesh(annulus(.35, .37, .025, -.4, 5.3), mat.metal, core, [0, .18, 0]);
  coreHalo.rotation.set(Math.PI / 2, .25, .2);
  const hoverRing = mesh(own(new THREE.RingGeometry(1.18, 1.185, 80)), material(0xb8bdc4, .6, .1, { side: THREE.DoubleSide, transparent: true, opacity: .6, depthWrite: false }), overview);
  hoverRing.visible = false;
  const orbit = [];
  for (let i = 0; i <= 100; i++) { const a = i / 100 * TAU; orbit.push([Math.cos(a) * 4.4, Math.sin(a) * 2.5, -.8 + Math.sin(a) * 1.6]); }
  line(overview, orbit, 0x64717b, .23);
  const connections = new Map();
  worlds.forEach((root, slug) => {
    batchSurfaces(root);
    const p = root.position;
    const connection = curve(overview, [[0, .3, -.5], [p.x * .52, p.y * .52, p.z - .3], [p.x, p.y, p.z]], .009, mat.signal);
    connection.visible = false; connections.set(slug, connection);
  });

  // Mission scale reference: one compact astronaut plus three quiet operating platforms.
  const astronaut = group(mission, [-1.7, -.25, 1]); astronaut.rotation.set(.08, -.32, -.2); astronaut.scale.setScalar(.88);
  box(astronaut, [0, 0, -.14], [.5, .63, .28], mat.graphite);
  mesh(sphereGeo, mat.ceramic, astronaut, [0, .05, 0], [.31, .44, .22]);
  mesh(sphereGeo, mat.ceramic, astronaut, [0, .62, 0], [.33, .34, .31]);
  mesh(sphereGeo, mat.glass, astronaut, [.025, .64, .21], [.275, .22, .13]);
  box(astronaut, [0, .14, .22], [.25, .2, .035], mat.graphite);
  box(astronaut, [.06, .17, .245], [.08, .035, .015], mat.signal);
  cylinder(astronaut, [0, .35, 0], [.225, .065, .225], mat.metal);
  box(astronaut, [0, -.24, .035], [.48, .075, .39], mat.graphite);
  box(astronaut, [0, -.24, .245], [.12, .055, .025], mat.red);
  for (const s of [-1, 1]) {
    box(astronaut, [s * .12, .13, .227], [.035, .4, .04], mat.pale);
    cylinder(astronaut, [s * .2, .06, -.32], [.075, .44, .075], mat.pale);
    cylinder(astronaut, [s * .2, .29, -.32], [.06, .025, .06], mat.metal);
  }
  function limb(parent, a, b, radius, surface) {
    const start = new THREE.Vector3(...a), end = new THREE.Vector3(...b), mid = start.clone().add(end).multiplyScalar(.5);
    const item = cylinder(parent, mid.toArray(), [radius, start.distanceTo(end), radius], surface);
    item.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), end.sub(start).normalize()); return item;
  }
  for (const s of [-1, 1]) {
    limb(astronaut, [s * .27, .25, 0], [s * .49, -.1, .06], .105, mat.ceramic);
    limb(astronaut, [s * .49, -.1, .06], [s * .63, .04, .25], .09, mat.ceramic);
    mesh(sphereGeo, mat.graphite, astronaut, [s * .63, .04, .25], [.09, .1, .09]);
    limb(astronaut, [s * .16, -.29, 0], [s * .21, -.66, .04], .12, mat.ceramic);
    limb(astronaut, [s * .21, -.66, .04], [s * .31, -.98, .17], .105, mat.ceramic);
    box(astronaut, [s * .31, -1.04, .24], [.2, .17, .32], mat.graphite, [-.1, 0, s * -.08]);
  }
  curve(mission, [[-1.8, -.3, .9], [-2.3, -.7, .5], [-2.2, -1.1, -.4], [-.8, -1.2, -1.1], [.2, -.8, -1.2]], .015, mat.pale);
  const platformPositions = [[-.1, .2, -.8], [1.7, 1.1, -1.8], [2.3, -.9, -.6]];
  platformPositions.forEach((position, i) => {
    const miniature = worlds.get([SLUGS.web, SLUGS.ai, SLUGS.data][i]).clone(true);
    miniature.position.set(...position); miniature.scale.setScalar([.48, .6, .43][i]);
    miniature.rotation.set(.12, i * .4, -.1); mission.add(miniature);
  });
  curve(mission, [[-.1, .32, -.8], [.8, .55, -1.4], [1.7, 1.22, -1.8], [2.3, -.78, -.6]], .014, mat.signal);

  const contactStation = station.clone(true); contact.add(contactStation);
  contactStation.position.set(-5.5, -6.8, -7); contactStation.rotation.set(-.2, .25, .26);
  const contactShip = ship.clone(true); contact.add(contactShip);
  contactShip.scale.setScalar(.3); contactShip.position.set(1.7, .3, -2); contactShip.rotation.set(.1, -.9, .08);
  overview.visible = mission.visible = contact.visible = false;

  function canAnimate() { return motion && !preference.matches && !paused && !document.hidden && !contextLost && !disposed; }
  function frameCamera(immediate = false) {
    const narrow = width / height < .92;
    camera.clearViewOffset();
    if (view === 'hero') {
      const stacked = width < 900 || narrow;
      if (!stacked) camera.setViewOffset(width, height, -width * .235, 0, width, height);
      goalPosition.set(stacked ? -7.9 : -8.1, stacked ? 7.8 : 8.1, stacked ? 15.9 : 13.9);
      goalLook.set(0, .3, .1);
    } else if (view === 'mission') {
      goalPosition.set(4.1, 2.5, narrow ? 12.5 : 10.7); goalLook.set(.1, 0, -.2);
    } else if (view === 'contact') {
      goalPosition.set(narrow ? 6 : 8, 2.3, narrow ? 16 : 13); goalLook.set(-.3, .4, -1.1);
    } else {
      let destination = worlds.get(selected);
      if (selected === 'seo') destination = worlds.get(SLUGS.web);
      if (destination) {
        goalLook.copy(destination.position);
        const offsets = {
          [SLUGS.web]: [1.8, 1.8, 5.7], [SLUGS.ads]: [-1.3, 1.8, 5.7],
          [SLUGS.commerce]: [1.2, 3.4, 4.5], [SLUGS.social]: [.7, 2.1, 5.3],
          [SLUGS.ai]: [2.3, 1.1, 5.6], [SLUGS.data]: [1.6, 1.6, 5.5],
          seo: [-2.4, 2.2, 5.6],
        };
        goalPosition.copy(goalLook).add(new THREE.Vector3(...offsets[selected]));
        if (narrow) goalPosition.lerp(goalLook, -.15);
      } else if (selected === 'crm-quan-ly-khach-hang') {
        goalLook.set(3.3, -.2, 0); goalPosition.set(6.3, 2.8, narrow ? 9 : 7.8);
      } else {
        goalLook.set(0, -.05, 0);
        goalPosition.set(selected === 'dao-tao-digital-marketing' ? 2 : 0, 3.6, narrow ? 24.5 : 17.3);
      }
    }
    transition = true;
    if (immediate || !canAnimate()) { camera.position.copy(goalPosition); lookAt.copy(goalLook); camera.lookAt(lookAt); transition = false; }
  }
  function drawOnce() {
    if (disposed || contextLost || document.hidden) return;
    drawPosition.copy(camera.position);
    if (motion && !preference.matches && view === 'hero') { camera.position.x += aim.x * .23; camera.position.y += aim.y * .12 + scrollProgress * .2; camera.position.z -= scrollProgress * .65; }
    camera.lookAt(lookAt);
    renderer.render(scene, camera); frames++;
    camera.position.copy(drawPosition);
  }
  function tick(time) {
    raf = 0;
    if (!canAnimate()) return;
    const dt = lastTime ? Math.min((time - lastTime) / 1000, .06) : 1 / 60;
    if (lastTime) frameTime = frameTime ? frameTime * .95 + (time - lastTime) * .05 : time - lastTime;
    lastTime = time; elapsed += dt;
    aim.lerp(aimTarget, 1 - Math.exp(-dt * 3));
    scrollProgress += (progressTarget - scrollProgress) * (1 - Math.exp(-dt * 3));
    if (transition) {
      const blend = 1 - Math.exp(-dt * 4.4);
      camera.position.lerp(goalPosition, blend); lookAt.lerp(goalLook, blend);
      if (camera.position.distanceToSquared(goalPosition) + lookAt.distanceToSquared(goalLook) < .000008) {
        camera.position.copy(goalPosition); lookAt.copy(goalLook); transition = false;
      }
    }
    if (view === 'hero') {
      ship.position.y = .05 + Math.sin(elapsed * .35) * .075;
      ship.rotation.z = -.20 + Math.sin(elapsed * .22) * .009;
    } else if (view === 'mission') {
      astronaut.position.y = -.25 + Math.sin(elapsed * .4) * .065;
    } else if (view === 'overview') {
      let index = 0;
      worlds.forEach((root, slug) => { root.rotation.y = Math.sin(elapsed * .075 + index++) * .06; });
    }
    drawOnce();
    raf = requestAnimationFrame(tick);
  }
  function start() {
    if (canAnimate() && !raf) { lastTime = 0; raf = requestAnimationFrame(tick); }
    else if (!canAnimate()) drawOnce();
  }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; lastTime = 0; }
  function resize() {
    if (disposed || !host) return;
    const rect = host.getBoundingClientRect(); width = Math.max(1, rect.width); height = Math.max(1, rect.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(Math.round(width), Math.round(height), false); camera.aspect = width / height; camera.updateProjectionMatrix();
    frameCamera(true); drawOnce();
  }
  const observer = new ResizeObserver(resize);
  function pick(event) {
    if (view !== 'overview' || disposed || contextLost) return null;
    const rect = canvas.getBoundingClientRect();
    pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects([...worlds.values()], true);
    if (!hits.length) return null;
    let item = hits[0].object;
    while (item && !item.userData.slug) item = item.parent;
    return item?.userData.slug || null;
  }
  const pointerMove = event => {
    hoverSlug = pick(event);
    canvas.style.cursor = hoverSlug ? 'pointer' : '';
    hoverRing.visible = Boolean(hoverSlug);
    if (hoverSlug) { const target = worlds.get(hoverSlug); hoverRing.position.copy(target.position); hoverRing.scale.setScalar(target.scale.x); hoverRing.quaternion.copy(camera.quaternion); }
    if (event.pointerType !== 'touch') {
      const rect = canvas.getBoundingClientRect();
      aimTarget.set(((event.clientX - rect.left) / rect.width - .5) * 2, -((event.clientY - rect.top) / rect.height - .5) * 2);
    }
  };
  const pointerDown = event => { dragStart = [event.clientX, event.clientY]; };
  const pointerUp = event => {
    if (!dragStart || Math.hypot(event.clientX - dragStart[0], event.clientY - dragStart[1]) > 9) { dragStart = null; return; }
    dragStart = null;
    const slug = pick(event);
    if (slug) { api.select(slug); onSelect?.(slug); }
  };
  const clearPointer = () => { dragStart = null; hoverSlug = null; hoverRing.visible = false; aimTarget.set(0, 0); canvas.style.cursor = ''; };
  const visibility = () => { if (document.hidden) stop(); else start(); };
  const motionChange = () => { stop(); frameCamera(true); start(); };
  const lost = event => { event.preventDefault(); contextLost = true; stop(); onError?.(new Error('WebGL context lost; the static artwork remains available.')); };
  const restored = () => { contextLost = false; resize(); start(); onReady?.(api); };
  canvas.addEventListener('pointermove', pointerMove, { passive: true });
  canvas.addEventListener('pointerdown', pointerDown, { passive: true });
  canvas.addEventListener('pointerup', pointerUp, { passive: true });
  canvas.addEventListener('pointerleave', clearPointer, { passive: true });
  canvas.addEventListener('pointercancel', clearPointer, { passive: true });
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', restored);
  document.addEventListener('visibilitychange', visibility);
  preference.addEventListener('change', motionChange);

  const api = {
    attachTo(element) {
      if (disposed || !element || element === host && canvas.parentElement === element) return;
      observer.disconnect(); host = element; host.appendChild(canvas); observer.observe(host); resize(); start();
    },
    setView(next) {
      if (disposed || !['hero', 'mission', 'overview', 'contact'].includes(next)) return;
      const changed = next !== view;
      if (!changed) return;
      view = next; hero.visible = view === 'hero'; overview.visible = view === 'overview'; mission.visible = view === 'mission'; contact.visible = view === 'contact';
      hoverRing.visible = false;
      canvas.style.cursor = '';
      frameCamera(changed); drawOnce(); start();
    },
    select(slug) {
      if (disposed) return;
      const allowed = [...Object.values(SLUGS), 'seo', 'tu-van-chien-luoc', 'dao-tao-digital-marketing', 'crm-quan-ly-khach-hang'];
      const nextSelected = allowed.includes(slug) ? slug : null;
      if (nextSelected === selected) return;
      selected = nextSelected;
      connections.forEach((connection, key) => {
        connection.visible = selected === key || selected === 'seo' && key === SLUGS.web || selected === 'tu-van-chien-luoc' || selected === 'dao-tao-digital-marketing' || selected === 'crm-quan-ly-khach-hang' && [SLUGS.ai, SLUGS.data].includes(key);
      });
      if (view === 'overview') { frameCamera(); drawOnce(); start(); }
    },
    setMotion(enabled) { const next = Boolean(enabled); if (disposed || next === motion) return; motion = next; stop(); frameCamera(true); start(); },
    setProgress(value) { progressTarget = Math.max(-1, Math.min(1, Number(value) || 0)); },
    pause() { if (paused || disposed) return; paused = true; stop(); },
    resume() { if (disposed || !paused) return; paused = false; resize(); start(); },
    getStats() {
      return { view, selected, paused, disposed, reducedMotion: preference.matches, motion, animating: Boolean(raf), contextLost,
        frames, frameTimeMs: Number(frameTime.toFixed(2)), approximateFps: frameTime ? Number((1000 / frameTime).toFixed(1)) : null,
        drawCalls: renderer.info.render.calls, triangles: renderer.info.render.triangles,
        geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures,
        pixelRatio: renderer.getPixelRatio(), width: Math.round(width), height: Math.round(height), canvasCount: disposed ? 0 : 1 };
    },
    dispose() {
      if (disposed) return; disposed = true; stop(); observer.disconnect();
      document.removeEventListener('visibilitychange', visibility); preference.removeEventListener('change', motionChange);
      canvas.removeEventListener('pointermove', pointerMove); canvas.removeEventListener('pointerdown', pointerDown); canvas.removeEventListener('pointerup', pointerUp);
      canvas.removeEventListener('pointerleave', clearPointer); canvas.removeEventListener('pointercancel', clearPointer);
      canvas.removeEventListener('webglcontextlost', lost); canvas.removeEventListener('webglcontextrestored', restored);
      geometryPool.forEach(geo => geo.dispose()); materialPool.forEach(surface => surface.dispose()); texturePool.forEach(texture => texture.dispose());
      scene.traverse(object => { if (object.isInstancedMesh) object.dispose(); });
      environmentTarget.dispose();
      key.shadow.dispose();
      renderer.dispose(); canvas.remove(); scene.clear(); worlds.clear(); connections.clear();
    },
  };
  host.appendChild(canvas); observer.observe(host); resize(); start();
  onReady?.(api);
  return api;
}
