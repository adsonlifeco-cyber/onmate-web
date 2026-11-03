/** ONMATE spacecraft above Earth. Art-directed geometry, not a real mission.
 * Shares the homepage renderer, clock, visibility and motion controls.
 */
import * as THREE from '../vendor/three.module.js';
import { createMissionSpacecraft } from './mission-spacecraft.js?v=1';

export function createMissionOrbit({ renderer, own, surface, textures, redraw }) {
  const group = new THREE.Group();
  const craft = createMissionSpacecraft({renderer,own,surface,textures});
  const spacecraft = craft.group;
  const earthSystem = new THREE.Group();
  group.add(earthSystem, spacecraft);
  let ready = false, disposed = false, width = 1440, height = 700, baseX = 0, baseY = 0;
  let timeOrigin = null, localTime = 0, meteorCount = 0, meteorBrightness = 0;
  const planetSphere = own(new THREE.SphereGeometry(1, 96, 64));
  const mesh = (parent, geometry, material, position = [0,0,0], scale = [1,1,1]) => {
    const object = new THREE.Mesh(geometry, material);
    object.position.set(...position); object.scale.set(...scale); parent.add(object); return object;
  };
  const makeTexture = (w, h, paint) => {
    const canvas = document.createElement('canvas'); canvas.width=w; canvas.height=h;
    paint(canvas.getContext('2d'),w,h);
    const texture = new THREE.CanvasTexture(canvas); textures.add(texture); return texture;
  };
  let seed = 7291;
  const random = () => { seed = seed * 16807 % 2147483647; return (seed-1)/2147483646; };

  const sun=new THREE.Vector3(-3,5,7).normalize();
  const earthMat=surface(new THREE.ShaderMaterial({
    uniforms:{dayMap:{value:null},sun:{value:sun}},
    vertexShader:`varying vec2 vUv;varying vec3 vNormal;varying vec3 vWorld;
      void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vWorld=w.xyz;vNormal=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader:`uniform sampler2D dayMap;uniform vec3 sun;varying vec2 vUv;varying vec3 vNormal;varying vec3 vWorld;
      void main(){vec3 n=normalize(vNormal);vec3 eye=normalize(cameraPosition-vWorld);float light=max(dot(n,sun),0.);
      vec3 albedo=texture2D(dayMap,vUv).rgb;float ocean=smoothstep(.01,.15,albedo.b-albedo.r);
      albedo=mix(albedo,albedo*vec3(.35,1.05,1.75),ocean*.7);
      vec3 color=albedo*(.15+light*1.3);float rim=pow(1.-max(dot(n,eye),0.),3.2);
      color+=vec3(.07,.28,.58)*rim*.55;gl_FragColor=vec4(color,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`
  }));
  const earth=mesh(earthSystem,planetSphere,earthMat);
  const cloudMat=surface(new THREE.MeshStandardMaterial({color:0xb7d7e7,transparent:true,opacity:.65,depthWrite:false,roughness:1}));
  const clouds=mesh(earthSystem,planetSphere,cloudMat);
  const airMat=surface(new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.BackSide,
    vertexShader:`varying vec3 n;varying vec3 eye;void main(){vec4 w=modelMatrix*vec4(position,1.);n=normalize(mat3(modelMatrix)*normal);eye=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader:`varying vec3 n;varying vec3 eye;void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(eye))),5.);gl_FragColor=vec4(.13,.5,1.,rim*.55);}`
  }));
  const atmosphere=mesh(earthSystem,planetSphere,airMat);

  const starGeometry=own(new THREE.BufferGeometry()),positions=[],sizes=[],phases=[];
  for(let i=0;i<580;i++){positions.push((random()-.5)*65,(random()-.4)*33,-13-random()*18);sizes.push(.55+random()*1.4);phases.push(random()*Math.PI*2);}
  starGeometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  starGeometry.setAttribute('size',new THREE.Float32BufferAttribute(sizes,1));
  starGeometry.setAttribute('phase',new THREE.Float32BufferAttribute(phases,1));
  const starMat=surface(new THREE.ShaderMaterial({
    uniforms:{time:{value:0},pixelRatio:{value:Math.min(devicePixelRatio||1,1.5)}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:`uniform float time;uniform float pixelRatio;attribute float size;attribute float phase;varying float alpha;
      void main(){alpha=.35+.4*(.5+.5*sin(time*.7+phase));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size*pixelRatio*2.;}`,
    fragmentShader:`varying float alpha;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(.65,.83,1.,smoothstep(.5,.08,r)*alpha);}`
  }));
  const stars=new THREE.Points(starGeometry,starMat);group.add(stars);

  const glowMap=makeTexture(256,256,(c,w,h)=>{
    const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'#7da9c5');g.addColorStop(.25,'#26466d88');g.addColorStop(1,'#05132a00');c.fillStyle=g;c.fillRect(0,0,w,h);
  });glowMap.colorSpace=THREE.SRGBColorSpace;
  for(const [x,y,sx,sy,opacity,color] of [[-7,4,26,12,.11,0x389cdf],[4,8,20,13,.08,0x5a65c8]]){
    const sprite=new THREE.Sprite(surface(new THREE.SpriteMaterial({map:glowMap,color,transparent:true,opacity,depthWrite:false,blending:THREE.AdditiveBlending})));
    sprite.position.set(x,y,-22);sprite.scale.set(sx,sy,1);group.add(sprite);
  }
  const meteorMap=makeTexture(512,32,(c,w,h)=>{
    const fade=c.createLinearGradient(0,0,w,0);fade.addColorStop(0,'#79cfff00');fade.addColorStop(.65,'#79cfff55');fade.addColorStop(.94,'#a4eaffcc');fade.addColorStop(1,'#ffffff');c.fillStyle=fade;c.fillRect(0,0,w,h);
    c.globalCompositeOperation='destination-in';const edge=c.createLinearGradient(0,0,0,h);edge.addColorStop(0,'#ffffff00');edge.addColorStop(.4,'#fff');edge.addColorStop(.6,'#fff');edge.addColorStop(1,'#ffffff00');c.fillStyle=edge;c.fillRect(0,0,w,h);
  });meteorMap.colorSpace=THREE.SRGBColorSpace;
  const meteors=[];
  const meteorHead=makeTexture(64,64,(c,w,h)=>{
    const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
    g.addColorStop(0,'#ffffff');g.addColorStop(.13,'#f1ffff');g.addColorStop(.32,'#8ae5ffbb');g.addColorStop(1,'#6dd5ff00');
    c.fillStyle=g;c.fillRect(0,0,w,h);
  });meteorHead.colorSpace=THREE.SRGBColorSpace;
  for(let i=0;i<3;i++){
    const material=surface(new THREE.MeshBasicMaterial({map:meteorMap,color:0xc2eaff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));
    const streak=mesh(group,own(new THREE.PlaneGeometry(1,1)),material);
    const head=new THREE.Sprite(surface(new THREE.SpriteMaterial({map:meteorHead,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false})));
    head.position.set(.5,0,.01);streak.add(head);
    streak.rotation.z=-.42;streak.visible=false;meteors.push(streak);
  }

  const loader=new THREE.TextureLoader();
  const load=url=>new Promise((resolve,reject)=>loader.load(url,t=>{
    if(disposed){t.dispose();resolve(null);return;}t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());textures.add(t);resolve(t);
  },undefined,reject));
  Promise.all([load('/assets/earth.jpg'),load('/assets/clouds.png')]).then(([day,cloud])=>{
    if(disposed)return;earthMat.uniforms.dayMap.value=day;cloudMat.map=cloud;cloudMat.needsUpdate=true;ready=true;redraw();
  }).catch(()=>{}); // The existing artwork remains visible if a texture cannot load.

  return {
    group,
    get ready(){return ready;},
    layout(w,h){
      width=w;height=h;
      const sh=2*Math.tan(THREE.MathUtils.degToRad(37/2))*12,sw=sh*w/h;
      const narrow=w<=600;
      const scale=narrow?Math.min(.94,sw/6.5):w<=1000?.86:1.03;
      spacecraft.scale.setScalar(scale);
      baseX=narrow?0:-sw*.255;baseY=narrow?.4:.45;
      spacecraft.position.set(baseX,baseY,.8);
      const radius=Math.max(20,sw*1.2);
      earthSystem.position.set(-sw*.3,-radius-1.6,-9);
      earth.scale.setScalar(radius);clouds.scale.setScalar(radius*1.0028);atmosphere.scale.setScalar(radius*1.013);
      earthSystem.rotation.z=-.1;
    },
    update(time,aim,progress,moving){
      if(timeOrigin===null)timeOrigin=time;
      localTime=time-timeOrigin;
      const t=localTime;
      spacecraft.position.set(baseX+Math.sin(t*.21)*.08+(moving?aim.x*.19:0),baseY+Math.sin(t*.48)*.13,.8+(moving?progress*.1:0));
      spacecraft.rotation.set(.42+Math.sin(t*.22)*.025,-.2+Math.sin(t*.19)*.035+(moving?aim.x*.12:0),-.6+Math.sin(t*.26)*.022,'ZXY');
      craft.update(t);
      earth.rotation.set(.66,2.3+t*.006,-.18);clouds.rotation.set(.66,2.3+t*.008,-.18);
      stars.rotation.z=Math.sin(t*.03)*.006;starMat.uniforms.time.value=t;
      meteorCount=0;meteorBrightness=0;
      const sh=2*Math.tan(THREE.MathUtils.degToRad(37/2))*19,sw=sh*width/height;
      meteors.forEach((streak,i)=>{
        const phase=(t+1.2+i*3.7)%12.8,duration=1.65;
        streak.visible=moving&&phase<duration;
        if(!streak.visible)return;
        meteorCount++;const u=phase/duration;
        streak.position.set(sw*(-.54+i*.23+u*.48),sh*(.46-i*.035-u*.16),-7);
        streak.rotation.z=Math.atan2(-sh*.16,sw*.48);
        streak.scale.set(1.5+Math.sin(u*Math.PI)*1.5,.035,1);
        streak.material.opacity=Math.sin(u*Math.PI)*.98;
        streak.children[0].scale.set(.13/streak.scale.x,.13/.035,1);
        streak.children[0].material.opacity=streak.material.opacity;
        meteorBrightness=Math.max(meteorBrightness,streak.material.opacity);
      });
    },
    getStats(){return {missionReady:ready,missionCraft:'spacecraft',missionTime:Number(localTime.toFixed(3)),meteorsVisible:meteorCount,meteorBrightness:Number(meteorBrightness.toFixed(3))};},
    restore(){craft.restore();},
    dispose(){disposed=true;craft.dispose();}
  };
}
