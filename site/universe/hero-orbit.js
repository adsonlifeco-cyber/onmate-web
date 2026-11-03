/** ONMATE / Orbital Observatory. Original realtime geometry; existing Earth maps.
 * Art-directed proportions, not a representation of a real station or mission.
 */
import * as THREE from '../vendor/three.module.js';

export function createHeroOrbit({renderer, own, surface, textures, redraw}) {
  const group = new THREE.Group();
  const system = new THREE.Group();
  group.add(system);
  const sphere = own(new THREE.SphereGeometry(1,96,64));
  const sun = new THREE.Vector3(-3,4,6).normalize();
  let ready=false, disposed=false,orbitTime=0;

  // Softbox reflections give the machined silver a readable bevel and real volume.
  const studio=document.createElement('canvas');studio.width=512;studio.height=256;
  const ctx=studio.getContext('2d');
  const wash=ctx.createLinearGradient(0,0,0,256);
  wash.addColorStop(0,'#8bacc6');wash.addColorStop(.45,'#17324c');wash.addColorStop(1,'#030c1b');
  ctx.fillStyle=wash;ctx.fillRect(0,0,512,256);
  ctx.fillStyle='#edf8ff';ctx.fillRect(95,15,125,75);
  ctx.fillStyle='#5da9ce';ctx.fillRect(300,80,45,145);
  function makeEnvironment(){
    const source=new THREE.CanvasTexture(studio);source.mapping=THREE.EquirectangularReflectionMapping;source.colorSpace=THREE.SRGBColorSpace;
    const pmrem=new THREE.PMREMGenerator(renderer),target=pmrem.fromEquirectangular(source);
    source.dispose();pmrem.dispose();return target;
  }
  let environment=makeEnvironment();

  const silver=surface(new THREE.MeshStandardMaterial({color:0xc5d8e6,metalness:.88,roughness:.24,envMap:environment.texture,envMapIntensity:1.7}));
  const graphite=surface(new THREE.MeshStandardMaterial({color:0x102939,metalness:.75,roughness:.31,envMap:environment.texture,envMapIntensity:1.3}));
  const cyan=surface(new THREE.MeshBasicMaterial({color:0x68d8ee,toneMapped:false}));
  const ink=surface(new THREE.MeshStandardMaterial({color:0x103a50,metalness:.25,roughness:.22}));
  const sunUniform={value:sun};
  const planetMaterial=surface(new THREE.ShaderMaterial({
    uniforms:{dayMap:{value:null},nightMap:{value:null},sunDirection:sunUniform},
    vertexShader:`varying vec2 vUv;varying vec3 vNormal;varying vec3 vWorld;
      void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vWorld=w.xyz;
      vNormal=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader:`uniform sampler2D dayMap;uniform sampler2D nightMap;uniform vec3 sunDirection;
      varying vec2 vUv;varying vec3 vNormal;varying vec3 vWorld;
      void main(){vec3 n=normalize(vNormal);vec3 eye=normalize(cameraPosition-vWorld);
      float ndl=dot(n,sunDirection);float day=smoothstep(-.14,.5,ndl);
      vec3 albedo=texture2D(dayMap,vUv).rgb;
      float ocean=smoothstep(.012,.12,albedo.b-albedo.r);
      albedo=mix(albedo,albedo*vec3(.78,1.08,1.55),ocean*.58);
      vec3 color=albedo*(.18+1.55*max(ndl,0.));
      vec3 night=texture2D(nightMap,vUv).rgb;
      color+=night*vec3(1.,.84,.55)*(.6*(1.-day));
      vec3 halfDir=normalize(sunDirection+eye);
      color+=vec3(.56,.83,1.)*pow(max(dot(n,halfDir),0.),70.)*ocean*.2;
      float rim=pow(1.-max(dot(n,eye),0.),3.3);
      color+=vec3(.045,.28,.6)*rim*(.2+.5*day);
      gl_FragColor=vec4(color,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`,
  }));
  const planet=new THREE.Mesh(sphere,planetMaterial);
  planet.scale.setScalar(2.42);planet.rotation.set(.13,2.6,-.18);system.add(planet);
  const cloudMaterial=surface(new THREE.MeshStandardMaterial({color:0xf4faff,transparent:true,opacity:.82,roughness:1,depthWrite:false}));
  const clouds=new THREE.Mesh(sphere,cloudMaterial);
  clouds.scale.setScalar(2.442);clouds.rotation.copy(planet.rotation);system.add(clouds);

  // A close atmospheric shell keeps the luminous edge attached to the Earth.
  const limbMaterial=surface(new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    uniforms:{sunDirection:sunUniform},
    vertexShader:'varying vec3 n;varying vec3 eye;void main(){vec4 w=modelMatrix*vec4(position,1.);n=normalize(mat3(modelMatrix)*normal);eye=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader:'uniform vec3 sunDirection;varying vec3 n;varying vec3 eye;void main(){vec3 N=normalize(n);float rim=pow(1.-max(dot(N,normalize(eye)),0.),5.5);float day=smoothstep(-.35,.65,dot(N,sunDirection));gl_FragColor=vec4(.14,.53,1.,rim*(.12+day*.38));}'
  }));
  const limb=new THREE.Mesh(own(new THREE.SphereGeometry(1,64,32)),limbMaterial);limb.scale.setScalar(2.47);system.add(limb);

  const atmosphereMaterial=surface(new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 vUv;void main(){vec2 p=vUv*2.-1.;float r=length(p);
      float halo=exp(-pow((r-.84)*22.,2.))*smoothstep(1.,.86,r);
      gl_FragColor=vec4(.08,.4,1.,halo*.19*(.35+.65*smoothstep(-.8,.9,p.x+p.y)));}`,
  }));
  const atmosphere=new THREE.Mesh(own(new THREE.PlaneGeometry(6,6)),atmosphereMaterial);atmosphere.position.z=-.38;system.add(atmosphere);

  // A single architectural observatory crosses in front of and behind the globe.
  const station=new THREE.Group();station.rotation.set(1.08,.25,-.48);system.add(station);
  function band(radius,width,depth,start=0,length=Math.PI*2-.001,material=silver){
    const shape=new THREE.Shape();
    shape.absarc(0,0,radius+width/2,start,start+length,false);
    shape.absarc(0,0,radius-width/2,start+length,start,true);shape.closePath();
    const geometry=own(new THREE.ExtrudeGeometry(shape,{depth,steps:1,bevelEnabled:true,bevelThickness:.012,bevelSize:.012,bevelSegments:2,curveSegments:64}));
    geometry.translate(0,0,-depth/2);
    const mesh=new THREE.Mesh(geometry,material);station.add(mesh);return mesh;
  }
  band(3.12,.10,.052,0,Math.PI*2-.001,graphite);
  for(let i=0;i<6;i++)band(3.12,.075,.065,i*Math.PI/3+.018,Math.PI/3-.036,silver);
  band(3.055,.012,.07);band(3.185,.016,.052);
  const luminous=band(3.057,.008,.01,0,Math.PI*2-.001,cyan);luminous.position.z=.047;
  const guide=band(3.185,.006,.01,0,Math.PI*.6,cyan);guide.position.z=-.035;
  // Repeated windows and structural ribs are instanced: detail without hundreds of draw calls.
  const windowGeometry=own(new THREE.BoxGeometry(.024,.018,.008));
  const windows=new THREE.InstancedMesh(windowGeometry,ink,96);station.add(windows);
  const ribs=new THREE.InstancedMesh(own(new THREE.BoxGeometry(.01,.1,.075)),silver,48);station.add(ribs);
  const dummy=new THREE.Object3D();
  for(let i=0;i<96;i++){
    const a=i/96*Math.PI*2;
    dummy.position.set(Math.cos(a)*3.12,Math.sin(a)*3.12,.042);dummy.rotation.set(0,0,a-Math.PI/2);dummy.updateMatrix();windows.setMatrixAt(i,dummy.matrix);
    if(i%2===0){dummy.position.z=0;dummy.updateMatrix();ribs.setMatrixAt(i/2,dummy.matrix);}
  }
  windows.instanceMatrix.needsUpdate=true;ribs.instanceMatrix.needsUpdate=true;
  // Two compact pavilions preserve the original observatory concept.
  const podGeometry=own(new THREE.CapsuleGeometry(.065,.2,4,12));
  for(const a of [.48,3.8]){
    const pod=new THREE.Mesh(podGeometry,silver);pod.position.set(Math.cos(a)*3.13,Math.sin(a)*3.13,.1);pod.rotation.z=a-Math.PI/2;station.add(pod);
    const beacon=new THREE.Mesh(own(new THREE.SphereGeometry(.018,8,6)),cyan);beacon.position.copy(pod.position);beacon.position.z+=.08;station.add(beacon);
  }

  // Service satellites share the observatory's plane and the scene's clock.
  // Billboard lettering stays upright; whole badges fade behind the globe so
  // its edge never slices through a word. Textures are painted just once.
  const services=[
    ['Google Ads','G','#92c7ff'],
    ['Facebook Ads','f','#a8baff'],
    ['SEO','↗','#8de7c4'],
    ['Website','</>','#88e3f2'],
    ['TikTok Shop','♪','#ffb5c9'],
    ['AI Agent','AI','#cbb7ff'],
  ];
  const serviceSatellites=services.map(([label,icon,color],index)=>{
    const art=document.createElement('canvas');
    const measure=art.getContext('2d');measure.font='600 48px Arial, sans-serif';
    art.width=Math.ceil(measure.measureText(label).width)+190;art.height=144;
    const pen=art.getContext('2d');
    const fill=pen.createLinearGradient(0,12,0,134);
    fill.addColorStop(0,'#163c55');fill.addColorStop(1,'#071d31');
    pen.beginPath();pen.roundRect(8,8,art.width-16,128,30);
    pen.fillStyle=fill;pen.fill();pen.lineWidth=3;pen.strokeStyle=color+'a0';pen.stroke();
    pen.beginPath();pen.roundRect(25,29,86,86,22);
    pen.fillStyle=color+'20';pen.fill();pen.strokeStyle=color+'50';pen.lineWidth=2;pen.stroke();
    pen.fillStyle=color;pen.font=`600 ${icon.length>1?32:54}px Arial, sans-serif`;
    pen.textAlign='center';pen.textBaseline='middle';pen.fillText(icon,68,75);
    pen.textAlign='left';pen.font='600 48px Arial, sans-serif';
    pen.fillStyle='#f1faff';pen.fillText(label,133,75);
    pen.beginPath();pen.arc(art.width-28,72,5,0,Math.PI*2);pen.fillStyle=color;pen.fill();
    const texture=new THREE.CanvasTexture(art);texture.colorSpace=THREE.SRGBColorSpace;
    texture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());textures.add(texture);
    const material=surface(new THREE.SpriteMaterial({map:texture,transparent:true,depthTest:false,depthWrite:false,sizeAttenuation:false,toneMapped:false}));
    const badge=new THREE.Sprite(material);badge.name=`service-${label}`;
    badge.renderOrder=5;
    station.add(badge);
    const beacon=new THREE.Mesh(own(new THREE.SphereGeometry(.035,10,8)),surface(new THREE.MeshBasicMaterial({color,toneMapped:false})));
    station.add(beacon);
    return {badge,beacon,artWidth:art.width,pixelWidth:0,phase:index*Math.PI*2/services.length+.28};
  });
  const labelWorld=new THREE.Vector3(),earthWorld=new THREE.Vector3(),eyeToEarth=new THREE.Vector3(),ray=new THREE.Vector3(),screen=new THREE.Vector3();
  // Two lighter orbital planes surround the original observatory. Opaque rails
  // and depth-tested accents pass naturally behind the Earth, leaving it legible.
  const orbitRim=surface(new THREE.MeshStandardMaterial({color:0x78a6c1,metalness:.7,roughness:.3,envMap:environment.texture,envMapIntensity:1.2}));
  const orbitGlow=surface(new THREE.MeshBasicMaterial({color:0x43beef,transparent:true,opacity:.12,depthWrite:false,blending:THREE.AdditiveBlending}));
  const orbitAccent=surface(new THREE.MeshBasicMaterial({color:0x91edff,toneMapped:false}));
  const extraOrbits=[];
  for(const [radius,rotation,phase,speed]of [[2.86,[.32,.96,.48],.7,.075],[3.16,[.76,-.55,.26],3.4,-.055]]){
    const ring=new THREE.Group();ring.rotation.set(...rotation);system.add(ring);
    ring.add(new THREE.Mesh(own(new THREE.TorusGeometry(radius,.014,5,144)),orbitRim));
    const sweep=new THREE.Group();ring.add(sweep);
    sweep.add(new THREE.Mesh(own(new THREE.TorusGeometry(radius,.011,5,62,Math.PI*.72)),orbitAccent));
    sweep.add(new THREE.Mesh(own(new THREE.TorusGeometry(radius,.038,4,62,Math.PI*.72)),orbitGlow));
    const beacon=new THREE.Mesh(own(new THREE.SphereGeometry(.029,8,6)),cyan);
    beacon.position.set(Math.cos(Math.PI*.72)*radius,Math.sin(Math.PI*.72)*radius,0);sweep.add(beacon);
    extraOrbits.push({ring,sweep,phase,speed,tilt:rotation[2]});
  }

  // A broken halo and instrument ticks frame the whole system, without another
  // solid band crossing the continents. All strokes share one inexpensive draw.
  const haloFrame=new THREE.Group();haloFrame.position.z=-1.25;haloFrame.rotation.set(.12,-.14,-.12);system.add(haloFrame);
  const framePositions=[],frameColors=[];
  function stroke(a,b,color){framePositions.push(...a,...b);frameColors.push(...color,...color);}
  const onCircle=(r,a)=>[Math.cos(a)*r,Math.sin(a)*r,0];
  for(let i=0;i<240;i++){
    const a=i/240*Math.PI*2,b=(i+1)/240*Math.PI*2;
    if(i%60<47)stroke(onCircle(3.49,a),onCircle(3.49,b),[.12,.28,.37]);
    if(i%60>=10&&i%60<25)stroke(onCircle(3.56,a),onCircle(3.56,b),[.18,.57,.68]);
    if(i%3===0)stroke(onCircle(3.43,a),onCircle(i%15===0?3.34:3.39,a),i%15===0?[.25,.56,.64]:[.1,.24,.32]);
  }
  const frameGeometry=own(new THREE.BufferGeometry());frameGeometry.setAttribute('position',new THREE.Float32BufferAttribute(framePositions,3));frameGeometry.setAttribute('color',new THREE.Float32BufferAttribute(frameColors,3));
  haloFrame.add(new THREE.LineSegments(frameGeometry,surface(new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.6,depthWrite:false}))));

  // The small moon maintains the scale of the original Earth composition.
  const moonMat=surface(new THREE.MeshStandardMaterial({color:0xb7cbdc,roughness:1}));
  const moon=new THREE.Mesh(own(new THREE.SphereGeometry(1,32,20)),moonMat);moon.scale.setScalar(.25);moon.position.set(-2.45,2.55,-2.4);system.add(moon);

  let seed=167;const rand=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;};
  const positions=[],sizes=[];
  for(let i=0;i<290;i++){positions.push((rand()-.5)*42,(rand()-.5)*26,-8-rand()*18);sizes.push(.4+rand()*.8);}
  const starGeometry=own(new THREE.BufferGeometry());starGeometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));starGeometry.setAttribute('aSize',new THREE.Float32BufferAttribute(sizes,1));
  const stars=new THREE.Points(starGeometry,surface(new THREE.ShaderMaterial({transparent:true,depthWrite:false,
    vertexShader:'attribute float aSize;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*2.2;gl_Position=projectionMatrix*mv;}',
    fragmentShader:'void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.07,d);gl_FragColor=vec4(.65,.85,1.,a*.7);}'
  })));group.add(stars);

  const loader=new THREE.TextureLoader();
  function map(url,assign,color=true){return new Promise(resolve=>loader.load(url,t=>{
    if(disposed){t.dispose();resolve(false);return;}
    if(color)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());textures.add(t);assign(t);resolve(true);
  },undefined,()=>resolve(false)));}
  Promise.all([
    map('/assets/earth.jpg',t=>planetMaterial.uniforms.dayMap.value=t),
    map('/assets/earth-night.png',t=>planetMaterial.uniforms.nightMap.value=t),
    map('/assets/clouds.png',t=>{cloudMaterial.map=t;cloudMaterial.needsUpdate=true;}),
    map('/assets/solar/moon.jpg',t=>{moonMat.map=t;moonMat.needsUpdate=true;})
  ]).then(results=>{if(!disposed){ready=results.every(Boolean);redraw();}});

  return {
    group,
    get ready(){return ready;},
    layout(width,height){
      const sh=2*Math.tan(THREE.MathUtils.degToRad(37/2))*12,sw=sh*width/height;
      moon.visible=width>900;
      // A dedicated mobile art panel sits below the copy. Fit the orbit to this
      // shorter canvas instead of keeping the old full-height-page scale.
      if(width<=900&&height<=550){system.scale.setScalar(Math.min(sw*.9,sh*.9)/6.5);system.position.set(0,sh*.03,0);}
      else if(width<=600){system.scale.setScalar(.49);system.position.set(sw*.06,-sh*.215,0);}
      else if(width<=900){system.scale.setScalar(.60);system.position.set(sw*.15,-sh*.20,0);}
      else{system.scale.setScalar(Math.min(.93,sw*.48/6.5));system.position.set(sw*.23,sh*.025,0);}
      // Keep the smaller canvas readable without enlarging the globe itself.
      const pixelUnit=2*Math.tan(THREE.MathUtils.degToRad(37/2))/height/system.scale.x;
      const textSize=width<=600?11.5:13;
      serviceSatellites.forEach(item=>{
        item.pixelWidth=item.artWidth*textSize/48;
        item.badge.scale.set(item.pixelWidth*pixelUnit,144*textSize/48*pixelUnit,1);
      });
    },
    update(time,aim,progress,moving){
      orbitTime=time;planet.rotation.y=2.6+time*.012;clouds.rotation.y=2.6+time*.016;
      station.rotation.z=-.48+(moving?Math.sin(time*.07)*.025:0);
      serviceSatellites.forEach(({badge,beacon,phase})=>{
        const angle=phase+time*.12;
        badge.position.set(Math.cos(angle)*3.22,Math.sin(angle)*3.22,.19);
        beacon.position.set(Math.cos(angle)*3.12,Math.sin(angle)*3.12,.08);
      });
      extraOrbits.forEach(({ring,sweep,phase,speed,tilt})=>{sweep.rotation.z=phase+time*speed;ring.rotation.z=tilt+Math.sin(time*.045+phase)*.035;});
      haloFrame.rotation.z=-.12-time*.009;
      system.rotation.y=moving?aim.x*.14:0;system.rotation.x=moving?aim.y*.08:0;
      system.position.z=moving?progress*.16:0;
    },
    prepareLabels(camera,width){
      system.getWorldPosition(earthWorld);eyeToEarth.copy(earthWorld).sub(camera.position);
      const radius=2.47*system.scale.x;
      serviceSatellites.forEach(({badge,pixelWidth})=>{
        badge.getWorldPosition(labelWorld);ray.copy(labelWorld).sub(camera.position);
        const distance=ray.length();ray.normalize();
        const along=eyeToEarth.dot(ray);
        const clearance=Math.sqrt(Math.max(0,eyeToEarth.lengthSq()-along*along))-radius;
        const horizon=along<distance?THREE.MathUtils.smoothstep(clearance,0,.3*system.scale.x):1;
        screen.copy(labelWorld).project(camera);
        const x=(screen.x*.5+.5)*width;
        const edge=THREE.MathUtils.smoothstep(Math.min(x,width-x)-pixelWidth/2,4,24);
        badge.material.opacity=horizon*edge;
        badge.visible=badge.material.opacity>.01;
      });
    },
    getStats(){return {heroDesign:'earth-observatory',heroOrbitLayers:3,heroServices:services.map(([label])=>label),heroTime:Number(orbitTime.toFixed(3))};},
    restore(){
      environment.dispose();environment=makeEnvironment();
      for(const material of [silver,graphite,orbitRim]){material.envMap=environment.texture;material.needsUpdate=true;}
    },
    dispose(){disposed=true;environment.dispose();},
  };
}
