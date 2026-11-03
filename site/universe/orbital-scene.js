/** ONMATE orbital expedition. Realtime Earth, observatory and service planets.
 * The mission spacecraft shares this renderer; contact retains its artwork.
 * Existing GLB/planet-map credits remain in assets/craft and assets/solar/CREDITS.txt.
 */
import * as THREE from '../vendor/three.module.js';
import { GLTFLoader } from '../vendor/loaders/GLTFLoader.js';
import { DRACOLoader } from '../vendor/loaders/DRACOLoader.js';
import { mergeGeometries } from '../vendor/utils/BufferGeometryUtils.js';
import { createHeroOrbit } from './hero-orbit.js?v=5';
import { createMissionOrbit } from './mission-orbit.js?v=restored-1';
import { createSolutionSystem } from './solution-system.js';
import { SERVICE_WORLDS } from './orbital-dock.js';

const WORLDS = [
  ['website-landing-page',[-2.8,.65,.7],.81,'/assets/solar/moon.jpg',0xd5e4ef,0x87cfff],
  ['quang-cao-da-kenh',[-.65,2.25,-1.0],.66,'/assets/solar/mars.jpg',0xffe1be,0xffad75],
  ['ai-tu-dong-hoa',[2.55,1.25,-.1],.76,null,0x8cdbde,0x62ecd6],
  ['thuong-mai-dien-tu',[-2.45,-1.65,-.4],.67,'/assets/solar/saturn.jpg',0xffe8bf,0xe0c084],
  ['social-media',[.15,-2.15,.8],.90,'/assets/earth.jpg',0xffffff,0x50bdff],
  ['du-lieu-phan-tich',[2.75,-1.25,-1.1],.68,'/assets/solar/neptune.jpg',0xc0dcff,0x99b4ff],
];
const VALID = new Set([...WORLDS.map(x=>x[0]),'seo','tu-van-chien-luoc','dao-tao-digital-marketing','crm-quan-ly-khach-hang']);

export async function createUniverse({container,onSelect,onReady,onError,onProject,onFocusProject}={}) {
  if (!container) throw new Error('ONMATE needs a scene container.');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'}); }
  catch(error) { onError?.(error); throw error; }
  renderer.setClearColor(0x07182c,0);
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.12;
  const canvas=renderer.domElement;
  canvas.setAttribute('role','img');
  canvas.setAttribute('aria-label','Không gian ONMATE và các hành tinh giải pháp');
  canvas.style.cssText='display:block;width:100%;height:100%;touch-action:pan-y;outline:none';
  const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(37,1,.1,120);
  const root=new THREE.Group(), flight=new THREE.Group(); scene.add(root,flight);
  const ship=new THREE.Group(); flight.add(ship);
  const worlds=new Map(), picks=[], geometries=new Set(), materials=new Set(), textures=new Set(),textureJobs=[];
  let worldMapsRequested=false;
  const own=g=>(geometries.add(g),g), surface=m=>(materials.add(m),m);
  const geometry=own(new THREE.SphereGeometry(1,72,48));
  const textureLoader=new THREE.TextureLoader();
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  let host=container,view='hero',selected=null,motion=true,paused=false,disposed=false,contextLost=false;
  let raf=0,width=1,height=1,frames=0,elapsed=0,lastTime=0,frameTime=0,transition=false,modelReady=false;
  let progress=0,progressGoal=0,dragStart=null,hovered=null;
  const look=new THREE.Vector3(),goalLook=new THREE.Vector3(),goalPosition=new THREE.Vector3();
  const aim=new THREE.Vector2(),aimGoal=new THREE.Vector2(),pointer=new THREE.Vector2(),raycaster=new THREE.Raycaster();
  const temp=new THREE.Vector3();
  const ambient=new THREE.HemisphereLight(0xddeeff,0x132945,1.05); scene.add(ambient);
  const sunlight=new THREE.DirectionalLight(0xfff4df,3.3); sunlight.position.set(6,7,9); scene.add(sunlight);
  const earthBounce=new THREE.DirectionalLight(0x88c6ef,.7); earthBounce.position.set(-4,-2,3); scene.add(earthBounce);
  const heroOrbit=createHeroOrbit({renderer,own,surface,textures,redraw:()=>{draw();start();}});scene.add(heroOrbit.group);
  let missionOrbit=null;
  function ensureMission(){
    if(missionOrbit)return;
    missionOrbit=createMissionOrbit({renderer,own,surface,textures,redraw:()=>{draw();start();}});
    scene.add(missionOrbit.group);missionOrbit.layout(width,height);
  }

  function loadMap(url,target,key='map',color=true) {
    textureLoader.load(url,texture=>{
      if(disposed) {texture.dispose();return;}
      if(color)texture.colorSpace=THREE.SRGBColorSpace;
      texture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
      textures.add(texture);target[key]=texture;target.needsUpdate=true;draw();
    },undefined,()=>{});
  }
  function ensureWorldMaps(){if(worldMapsRequested)return;worldMapsRequested=true;textureJobs.forEach(job=>job());}
  function atmosphere(parent,color,radius) {
    const material=surface(new THREE.ShaderMaterial({
      uniforms:{tint:{value:new THREE.Color(color)},sun:{value:new THREE.Vector3(6,7,9).normalize()}},
      vertexShader:'varying vec3 normalWorld;varying vec3 eye;void main(){vec4 world=modelMatrix*vec4(position,1.0);normalWorld=normalize(mat3(modelMatrix)*normal);eye=cameraPosition-world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}',
      fragmentShader:'uniform vec3 tint;uniform vec3 sun;varying vec3 normalWorld;varying vec3 eye;void main(){vec3 n=normalize(normalWorld);float rim=pow(1.0-max(dot(n,normalize(eye)),0.0),3.6);float light=smoothstep(-0.5,0.9,dot(n,sun));gl_FragColor=vec4(tint,rim*(0.18+light*0.38));}',
      transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.FrontSide,
    }));
    const halo=new THREE.Mesh(geometry,material);halo.scale.setScalar(radius*1.009);parent.add(halo);
  }
  function machineTexture(){
    const c=document.createElement('canvas');c.width=1024;c.height=512;const ctx=c.getContext('2d');
    ctx.fillStyle='#153f53';ctx.fillRect(0,0,1024,512);
    for(let row=0;row<24;row++)for(let col=0;col<48;col++){
      const x=col*22+(row%2?11:0),y=row*22;
      ctx.fillStyle=(row+col)%5===0?'#23586b':(row+col)%3===0?'#275f72':'#24576a';ctx.fillRect(x+.7,y+.7,21,21);
      if((row*7+col)%23===0){ctx.fillStyle='#b8ffe9';ctx.fillRect(x+5,y+7,12,1);ctx.fillStyle='#65d7e5';ctx.fillRect(x+5,y+10,7,1);}
    }
    const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;textures.add(t);return t;
  }
  for(const [slug,position,radius,map,color,haloColor]of WORLDS){
    const group=new THREE.Group();group.position.set(...position);root.add(group);
    const mat=surface(new THREE.MeshStandardMaterial({color,roughness:slug==='ai-tu-dong-hoa'?.34:slug==='social-media'?.56:.89,metalness:slug==='ai-tu-dong-hoa'?.36:.02}));
    const globe=new THREE.Mesh(geometry,mat);globe.scale.setScalar(radius);globe.rotation.set(.12,slug==='social-media'?2.7:.8,-.12);globe.userData.slug=slug;
    group.add(globe);picks.push(globe);worlds.set(slug,{group,globe,radius});
    if(map)textureJobs.push(()=>loadMap(map,mat));else mat.map=machineTexture();
    atmosphere(group,haloColor,radius);
    if(slug==='social-media'){
      const cloudMaterial=surface(new THREE.MeshStandardMaterial({color:0xf2f9ff,transparent:true,opacity:.8,depthWrite:false}));
      textureJobs.push(()=>loadMap('/assets/clouds.png',cloudMaterial));
      const cloud=new THREE.Mesh(geometry,cloudMaterial);cloud.scale.setScalar(radius*1.012);cloud.rotation.copy(globe.rotation);group.add(cloud);
    }
    if(slug==='thuong-mai-dien-tu'){
      const ringGeometry=own(new THREE.RingGeometry(radius*1.3,radius*1.92,128));
      const uv=ringGeometry.attributes.uv,pos=ringGeometry.attributes.position;
      for(let i=0;i<pos.count;i++){temp.fromBufferAttribute(pos,i);uv.setXY(i,(temp.length()-radius*1.3)/(radius*.62),.5);}
      const ringMat=surface(new THREE.MeshBasicMaterial({color:0xc5ad8b,transparent:true,opacity:.65,side:THREE.DoubleSide,depthWrite:false}));
      textureJobs.push(()=>loadMap('/assets/solar/rings.png',ringMat));
      const r=new THREE.Mesh(ringGeometry,ringMat);r.rotation.set(1.03,.12,-.28);group.add(r);
    }
  }
  const solutionSystem=createSolutionSystem({root,worlds,own,surface,textures});
  let seed=81;const rand=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;};
  const points=[];for(let i=0;i<300;i++)points.push((rand()-.5)*48,(rand()-.5)*32,-7-rand()*28);
  const starGeo=own(new THREE.BufferGeometry());starGeo.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  const stars=new THREE.Points(starGeo,surface(new THREE.PointsMaterial({color:0xb4d5e8,size:.026,transparent:true,opacity:.65,depthWrite:false})));root.add(stars);

  // Static GLB pieces are baked into three surfaces to keep the small spacecraft inexpensive.
  const shipMat=surface(new THREE.MeshStandardMaterial({color:0xd7e2e9,metalness:.24,roughness:.48}));
  const darkMat=surface(new THREE.MeshStandardMaterial({color:0x243749,metalness:.35,roughness:.58}));
  const goldMat=surface(new THREE.MeshStandardMaterial({color:0xb99755,metalness:.28,roughness:.47}));
  const decoder = new DRACOLoader().setDecoderPath('/vendor/draco/').setWorkerLimit(1);
  new GLTFLoader().setDRACOLoader(decoder).load('/assets/craft/voyager.glb',gltf=>{
    const asset=gltf.scene;asset.updateMatrixWorld(true);
    if(disposed){asset.traverse(o=>{o.geometry?.dispose();if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose());});return;}
    const box=new THREE.Box3().setFromObject(asset),center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3());
    const batches=[[],[],[]],oldMaterials=new Set(),oldGeometry=new Set();
    asset.traverse(o=>{
      if(!o.isMesh)return;
      const copy=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();copy.applyMatrix4(o.matrixWorld);copy.translate(-center.x,-center.y,-center.z);
      for(const name of Object.keys(copy.attributes))if(!['position','normal'].includes(name))copy.deleteAttribute(name);
      if(!copy.attributes.normal)copy.computeVertexNormals();
      const material=Array.isArray(o.material)?o.material[0]:o.material;
      const kind=/Gold|Bronze/.test(material?.name)?2:/Base|Grey|Triangle|Rods/.test(material?.name)?1:0;
      batches[kind].push(copy);oldGeometry.add(o.geometry);
      (Array.isArray(o.material)?o.material:[o.material]).forEach(m=>oldMaterials.add(m));
    });
    batches.forEach((items,i)=>{if(!items.length)return;const merged=own(mergeGeometries(items,false));items.forEach(g=>g.dispose());ship.add(new THREE.Mesh(merged,[shipMat,darkMat,goldMat][i]));});
    oldGeometry.forEach(g=>g.dispose());oldMaterials.forEach(m=>m.dispose());decoder.dispose();
    ship.userData.scale=2.1/Math.max(size.x,size.y,size.z);ship.scale.setScalar(ship.userData.scale);
    ship.rotation.set(.3,-.6,-.42);modelReady=true;placeShip();draw();
  },undefined,()=>{modelReady=false;decoder.dispose();});

  const canAnimate=()=>motion&&!preference.matches&&!paused&&!document.hidden&&!contextLost&&!disposed&&(view!=='mission'||missionOrbit?.ready)&&(view!=='hero'||heroOrbit.ready);
  function placeShip(){
    const screenHeight=2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*12;
    const screenWidth=screenHeight*width/height;
    const narrow=width<600;
    ship.position.set(screenWidth*(narrow?.19:.235),screenHeight*(narrow?-.12:.14)+Math.sin(elapsed*.24)*.025,0);
    if(modelReady)ship.scale.setScalar(ship.userData.scale*(narrow?.62:1));
  }
  function frameCamera(immediate=false){
    camera.clearViewOffset();
    if(view==='overview'){
      let dest=worlds.get(SERVICE_WORLDS[selected]);
      if(dest){goalLook.copy(dest.group.position).add(new THREE.Vector3(0,.5,0));goalPosition.copy(goalLook).add(new THREE.Vector3(.15,.85,Math.max(8.8,7.2/(width/height))));}
      else{goalLook.set(0,.9,0);goalPosition.set(0,2.8,Math.max(width<500?19.5:15.3,12/(width/height)));}
    }else{goalLook.set(0,0,0);goalPosition.set(0,0,12);}
    transition=true;
    if(immediate||!canAnimate()){camera.position.copy(goalPosition);look.copy(goalLook);transition=false;}
    camera.lookAt(look);placeShip();
  }
  function projectLabels(){
    if(view!=='overview'||!onProject)return;
    const labels=[];
    for(const [slug,{group,radius}]of worlds){temp.copy(group.position).add(new THREE.Vector3(0,-radius-.24,0)).project(camera);labels.push({slug,x:(temp.x*.5+.5)*width,y:(-temp.y*.5+.5)*height,visible:!selected&&temp.z<1});}
    onProject(labels);
    onFocusProject?.(solutionSystem.anchors.map((anchor,index)=>{
      anchor.getWorldPosition(temp).project(camera);
      return{index,x:(temp.x*.5+.5)*width,y:(-temp.y*.5+.5)*height,visible:!!selected&&temp.z<1};
    }));
  }
  function draw(){
    if(disposed||contextLost||document.hidden)return;
    ambient.intensity=view==='mission'?.55:1.05;
    sunlight.intensity=view==='mission'?2.8:3.3;
    sunlight.position.set(view==='mission'?-6:6,7,9);
    earthBounce.intensity=view==='mission'?1.1:.7;
    root.visible=view==='overview';flight.visible=view==='contact';
    heroOrbit.group.visible=view==='hero'&&heroOrbit.ready;
    host.classList.toggle('has-orbital-world',view==='hero'&&heroOrbit.ready);
    host.classList.toggle('has-mission-world',view==='mission'&&!!missionOrbit?.ready);
    if(missionOrbit){
      missionOrbit.group.visible=view==='mission'&&missionOrbit.ready;
      if(view==='mission')missionOrbit.update(elapsed,aim,progress,motion&&!preference.matches);
    }
    heroOrbit.update(elapsed,aim,progress,motion&&!preference.matches);
    if(view==='overview'){
      const focus=SERVICE_WORLDS[selected];
      worlds.forEach(({group},slug)=>{group.visible=!worlds.has(focus)||slug===focus;});
      solutionSystem.update(elapsed,selected,hovered);
    }
    const saved=camera.position.clone();
    if(motion&&!preference.matches&&view==='hero'){camera.position.x+=aim.x*.45;camera.position.y+=aim.y*.2;}
    camera.lookAt(look);camera.updateMatrixWorld();
    if(view==='hero')heroOrbit.prepareLabels(camera,width);
    renderer.render(scene,camera);frames++;projectLabels();camera.position.copy(saved);
  }
  function tick(time){
    raf=0;if(!canAnimate())return;
    const dt=lastTime?Math.min((time-lastTime)/1000,.06):1/60;
    if(lastTime)frameTime=frameTime?frameTime*.95+(time-lastTime)*.05:time-lastTime;
    lastTime=time;elapsed+=dt;aim.lerp(aimGoal,1-Math.exp(-dt*3));progress+=(progressGoal-progress)*(1-Math.exp(-dt*3));
    if(transition){const blend=1-Math.exp(-dt*5);camera.position.lerp(goalPosition,blend);look.lerp(goalLook,blend);if(camera.position.distanceToSquared(goalPosition)+look.distanceToSquared(goalLook)<.00001){camera.position.copy(goalPosition);look.copy(goalLook);transition=false;}}
    if(view==='overview')worlds.forEach(({globe})=>{globe.rotation.y+=dt*.018;});
    else placeShip();
    draw();raf=requestAnimationFrame(tick);
  }
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;lastTime=0;}
  function start(){if(canAnimate()&&!raf)raf=requestAnimationFrame(tick);}
  function resize(){if(disposed)return;const rect=host.getBoundingClientRect();width=Math.max(1,rect.width);height=Math.max(1,rect.height);renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();heroOrbit.layout(width,height);missionOrbit?.layout(width,height);frameCamera(true);draw();}
  const observer=new ResizeObserver(resize);
  function target(event){const rect=canvas.getBoundingClientRect();pointer.set((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1);raycaster.setFromCamera(pointer,camera);return raycaster.intersectObjects(picks.filter(globe=>globe.parent.visible),false)[0]?.object.userData.slug;}
  const move=event=>{const rect=canvas.getBoundingClientRect();aimGoal.set((event.clientX-rect.left)/rect.width-.5,(event.clientY-rect.top)/rect.height-.5);hovered=view==='overview'?target(event):null;canvas.style.cursor=hovered?'pointer':'';if(view==='overview'&&!canAnimate())draw();};
  const down=event=>{dragStart=[event.clientX,event.clientY];};
  const up=event=>{if(!dragStart)return;const wasTap=Math.hypot(event.clientX-dragStart[0],event.clientY-dragStart[1])<9;dragStart=null;if(view==='overview'&&wasTap){const slug=target(event);if(slug)onSelect?.(slug);}};
  const leave=()=>{aimGoal.set(0,0);hovered=null;dragStart=null;canvas.style.cursor='';if(view==='overview'&&!canAnimate())draw();};
  const lost=event=>{event.preventDefault();contextLost=true;stop();onError?.(new Error('WebGL context lost'));};
  const restored=()=>{contextLost=false;heroOrbit.restore();missionOrbit?.restore();resize();start();onReady?.(api);};
  const visibility=()=>document.hidden?stop():start();
  const preferenceChange=()=>{stop();frameCamera(true);draw();start();};
  const events=[['pointermove',move],['pointerdown',down],['pointerup',up],['pointerleave',leave],['pointercancel',leave],['webglcontextlost',lost],['webglcontextrestored',restored]];
  events.forEach(([name,fn])=>canvas.addEventListener(name,fn));
  document.addEventListener('visibilitychange',visibility);preference.addEventListener('change',preferenceChange);
  const api={
    attachTo(element){if(disposed||!element||element===host&&canvas.parentElement===element)return;observer.disconnect();host=element;host.append(canvas);observer.observe(host);resize();start();},
    setView(next){if(disposed||!['hero','overview','mission','contact'].includes(next)||next===view)return;view=next;if(view==='overview')ensureWorldMaps();if(view==='mission')ensureMission();frameCamera(true);draw();start();},
    select(slug){const value=VALID.has(slug)?slug:null;if(disposed||value===selected)return;selected=value;if(view==='overview'){frameCamera();draw();start();}},
    setMotion(enabled){const next=!!enabled;if(disposed||next===motion)return;motion=next;stop();frameCamera(true);draw();start();},
    setProgress(value){progressGoal=Math.max(-1,Math.min(1,Number(value)||0));},
    setPointer(x,y){aimGoal.set(THREE.MathUtils.clamp(x,-.5,.5),THREE.MathUtils.clamp(y,-.5,.5));},
    highlight(slug){if(disposed)return;hovered=worlds.has(slug)?slug:null;if(view==='overview')draw();},
    pause(){if(disposed||paused)return;paused=true;stop();},
    resume(){if(disposed||!paused)return;paused=false;resize();start();},
    getStats(){return{view,selected,paused,disposed,reducedMotion:preference.matches,motion,animating:!!raf,contextLost,modelReady,heroReady:heroOrbit.ready,...heroOrbit.getStats(),...missionOrbit?.getStats(),frames,frameTimeMs:Number(frameTime.toFixed(2)),drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,geometries:renderer.info.memory.geometries,textures:renderer.info.memory.textures,pixelRatio:renderer.getPixelRatio(),width:Math.round(width),height:Math.round(height),canvasCount:disposed?0:1};},
    dispose(){if(disposed)return;disposed=true;stop();observer.disconnect();decoder.dispose();heroOrbit.dispose();missionOrbit?.dispose();events.forEach(([name,fn])=>canvas.removeEventListener(name,fn));document.removeEventListener('visibilitychange',visibility);preference.removeEventListener('change',preferenceChange);geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());renderer.dispose();canvas.remove();scene.clear();worlds.clear();},
  };
  host.append(canvas);observer.observe(host);resize();start();onReady?.(api);return api;
}
