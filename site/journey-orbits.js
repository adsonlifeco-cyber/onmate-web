// One navigation globe inside the existing renderer. The Earth occludes the far
// arcs naturally; this adds no canvas, texture downloads or animation loop.
export function createJourneyOrbits(T, scene, earth) {
  // Enrich the ocean blues in the navigation scene without replacing geography.
  earth.material.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', `
      #include <map_fragment>
      float water = smoothstep(0.015, 0.08, diffuseColor.b - diffuseColor.r);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.65, 1.2, 1.85), water * 0.72);
    `);
  };
  earth.material.needsUpdate = true;
  const group = new T.Group();
  group.visible = false;
  scene.add(group);
  const satellites = [];
  const paths = [];
  const palettes = {
    dark: [0x72eaff, 0x93a8ed],
    ice: [0x087d9c, 0x6177bd],
    aurora: [0x8eecd9, 0xb4a0ff],
    ocean: [0x63ddff, 0x82adfa]
  };
  for (const [index, tilt] of [-0.38, 0.95].entries()) {
    const plane = new T.Group();
    plane.rotation.set(0.3, 0, tilt);
    group.add(plane);
    const radius = earth.userData.radius * (index ? 1.17 : 1.3);
    const points = Array.from({length: 161}, (_, i) => {
      const a = i / 160 * Math.PI * 2;
      return new T.Vector3(Math.cos(a) * radius, Math.sin(a) * radius * 0.48, Math.sin(a) * radius * 0.88);
    });
    const material = new T.LineBasicMaterial({transparent: true, opacity: index ? 0.27 : 0.62, depthWrite: false});
    const line = new T.Line(new T.BufferGeometry().setFromPoints(points), material);
    plane.add(line);
    paths.push(material);
    const bead = new T.Group();
    const core = new T.Mesh(new T.SphereGeometry(0.023, 12, 8), new T.MeshBasicMaterial({color: 0xe4faff}));
    const glow = new T.Mesh(new T.SphereGeometry(0.06, 12, 8), new T.MeshBasicMaterial({transparent: true, opacity: 0.2, depthWrite: false}));
    bead.add(core, glow);
    plane.add(bead);
    satellites.push({bead, glow, radius, angle: index ? 0.8 : 3.1, speed: index ? -0.07 : 0.095});
  }
  let lastTheme = '';
  return {
    update(dt, paused, visible, camera) {
      group.visible = visible;
      if (!visible) return;
      group.position.copy(earth.position);
      // Camera-facing frame, with genuine depth on both sides of the sphere.
      group.quaternion.copy(camera.quaternion);
      const theme = document.documentElement.dataset.theme || 'dark';
      if (theme !== lastTheme) {
        const colors = palettes[theme] || palettes.dark;
        paths.forEach((m, i) => m.color.setHex(colors[i]));
        satellites.forEach((s, i) => s.glow.material.color.setHex(colors[i]));
        lastTheme = theme;
      }
      for (const s of satellites) {
        if (!paused) s.angle += dt * s.speed;
        s.bead.position.set(Math.cos(s.angle) * s.radius, Math.sin(s.angle) * s.radius * 0.48, Math.sin(s.angle) * s.radius * 0.88);
      }
    }
  };
}
