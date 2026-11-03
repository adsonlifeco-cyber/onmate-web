/** A decorative, progressive 3D layer. Original page content owns navigation and interaction. */
import * as THREE from '../vendor/three.module.js';
import {createDock,SERVICE_TINTS} from './orbital-dock.js';

export function mountInteriorOrbit(host,{kind='website-landing-page',family='service'}={}){
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.35));renderer.setClearColor(0x061a30,0);
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
  const canvas=renderer.domElement;canvas.setAttribute('aria-hidden','true');host.append(canvas);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,1,.1,100),system=new THREE.Group();scene.add(system);
  const geometries=new Set(),materials=new Set(),textures=new Set(),own=g=>(geometries.add(g),g),surface=m=>(materials.add(m),m);
  const sky=new THREE.HemisphereLight(0xc4e9ff,0x0c213a,1.65);scene.add(sky);
  const key=new THREE.DirectionalLight(0xffffff,3.8);key.position.set(-3,5,8);scene.add(key);
  const rim=new THREE.DirectionalLight(SERVICE_TINTS[kind]||0x77dcff,2);rim.position.set(5,-2,1);scene.add(rim);
  const dock=createDock({kind,own,surface});system.add(dock.group);
  const sphere=own(new THREE.SphereGeometry(.83,64,40));
  const planetMat=surface(new THREE.MeshStandardMaterial({color:0xc7ebf9,metalness:.03,roughness:.72}));
  const planet=new THREE.Mesh(sphere,planetMat);planet.rotation.set(.08,2.6,-.15);system.add(planet);
  const maps={'website-landing-page':'/assets/solar/moon.jpg','quang-cao-da-kenh':'/assets/solar/mars.jpg',seo:'/assets/solar/moon.jpg','thuong-mai-dien-tu':'/assets/solar/saturn.jpg','social-media':'/assets/earth.jpg','ai-tu-dong-hoa':'/assets/solar/neptune.jpg','du-lieu-phan-tich':'/assets/solar/neptune.jpg'};
  const map=maps[kind]||'/assets/earth.jpg';
  const loader=new THREE.TextureLoader();let disposed=false,lost=false,raf=0,visible=true,last=0,time=0,frames=0,ready=false;
  const media=matchMedia('(prefers-reduced-motion: reduce)'),aim=new THREE.Vector2(),target=new THREE.Vector2();
  const halo=surface(new THREE.ShaderMaterial({uniforms:{tint:{value:new THREE.Color(SERVICE_TINTS[kind]||0x73dfff)}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:'varying vec3 n;varying vec3 eye;void main(){vec4 p=modelMatrix*vec4(position,1.);n=normalize(mat3(modelMatrix)*normal);eye=cameraPosition-p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader:'uniform vec3 tint;varying vec3 n;varying vec3 eye;void main(){float r=pow(1.-max(dot(normalize(n),normalize(eye)),0.),3.8);gl_FragColor=vec4(tint,r*.48);}'
  }));const air=new THREE.Mesh(sphere,halo);air.scale.setScalar(1.009);system.add(air);
  let seed=73;const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647;};const stars=[];
  for(let i=0;i<160;i++)stars.push((rand()-.5)*24,(rand()-.5)*12,-3-rand()*9);
  scene.add(new THREE.Points(own(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(stars,3))),surface(new THREE.PointsMaterial({color:0xb8def7,size:.022,transparent:true,opacity:.65}))));
  function draw(){if(disposed||lost||document.hidden)return;dock.update(time);system.rotation.y=aim.x*.09;system.rotation.x=aim.y*.035;renderer.render(scene,camera);frames++;}
  const canRun=()=>visible&&!media.matches&&!document.hidden&&!disposed&&!lost&&host.dataset.motion!=='off';
  function stop(){cancelAnimationFrame(raf);raf=0;last=0;}
  function tick(now){raf=0;if(!canRun())return;const dt=last?Math.min(.05,(now-last)/1000):0;last=now;time+=dt;planet.rotation.y+=dt*.018;aim.lerp(target,.035);draw();raf=requestAnimationFrame(tick);}
  function start(){if(canRun()&&!raf)raf=requestAnimationFrame(tick);}
  function resize(){
    const {width,height}=host.getBoundingClientRect();if(!width||!height)return;
    renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();
    camera.position.set(0,.4,10);camera.lookAt(0,0,0);
    const sh=2*Math.tan(THREE.MathUtils.degToRad(19))*10,sw=sh*camera.aspect;
    const inset=host.classList.contains('is-inset');
    system.position.set(sw*(width<760?0:family==='projects'?-.245:.245),sh*(inset?.025:width<760?0:family==='projects'?.13:-.08),0);
    system.scale.setScalar(width<760?Math.min(1.35,sw/4.7):family==='policy'?1.06:1.35);
    draw();
  }
  const observer=new ResizeObserver(resize);observer.observe(host);
  const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){draw();start();}else stop();},{threshold:0});io.observe(host);
  function move(e){const r=host.getBoundingClientRect();target.set((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5);}
  function preference(){stop();draw();start();}
  function visibility(){if(document.hidden)stop();else{draw();start();}}
  function contextLost(e){e.preventDefault();lost=true;host.classList.remove('is-live');stop();}
  function contextRestored(){lost=false;resize();host.classList.add('is-live');start();}
  const parent=host.parentElement;parent.addEventListener('pointermove',move,{passive:true});
  canvas.addEventListener('webglcontextlost',contextLost);canvas.addEventListener('webglcontextrestored',contextRestored);
  media.addEventListener('change',preference);document.addEventListener('visibilitychange',visibility);
  loader.load(map,t=>{if(disposed){t.dispose();return;}t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());textures.add(t);planetMat.map=t;planetMat.needsUpdate=true;ready=true;resize();host.classList.add('is-live');start();},undefined,()=>{ready=true;resize();host.classList.add('is-live');start();});
  resize();
  return{
    motion(enabled){host.dataset.motion=enabled?'on':'off';stop();draw();start();},
    stats:()=>({ready,visible,animating:!!raf,reducedMotion:media.matches,contextLost:lost,frames,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,kind,family}),
    dispose(){if(disposed)return;disposed=true;stop();observer.disconnect();io.disconnect();parent.removeEventListener('pointermove',move);media.removeEventListener('change',preference);document.removeEventListener('visibilitychange',visibility);canvas.removeEventListener('webglcontextlost',contextLost);canvas.removeEventListener('webglcontextrestored',contextRestored);geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());renderer.dispose();renderer.forceContextLoss();canvas.remove();}
  };
}
