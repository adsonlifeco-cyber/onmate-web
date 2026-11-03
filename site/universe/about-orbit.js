/** ONMATE / The connection observatory. A dedicated, locally rendered About sculpture. */
import * as THREE from '../vendor/three.module.js';

export function mountInteriorOrbit(host,{family='about',kind='tu-van-chien-luoc'}={}){
 const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setClearColor(0,0);
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
 const canvas=renderer.domElement;canvas.setAttribute('aria-hidden','true');host.append(canvas);
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-3,3,3,-3,.1,50),sculpture=new THREE.Group();scene.add(sculpture);camera.position.set(0,.1,10);camera.lookAt(0,0,0);
 const geometries=new Set(),materials=new Set(),textures=new Set();
 const own=g=>(geometries.add(g),g),surface=m=>(materials.add(m),m);
 let ready=false,disposed=false,lost=false,visible=true,raf=0,last=0,time=0,frames=0;
 const media=matchMedia('(prefers-reduced-motion: reduce)'),aim=new THREE.Vector2(),target=new THREE.Vector2();
 const studio=document.createElement('canvas');studio.width=512;studio.height=256;
 const ctx=studio.getContext('2d'),wash=ctx.createLinearGradient(0,0,0,256);
 wash.addColorStop(0,'#b3d4e8');wash.addColorStop(.45,'#264761');wash.addColorStop(1,'#081521');ctx.fillStyle=wash;ctx.fillRect(0,0,512,256);
 ctx.fillStyle='#ffffff';ctx.fillRect(70,10,170,85);ctx.fillRect(410,90,65,130);ctx.fillStyle='#44d8ee';ctx.fillRect(275,60,40,150);
 function environment(){const source=new THREE.CanvasTexture(studio);source.mapping=THREE.EquirectangularReflectionMapping;source.colorSpace=THREE.SRGBColorSpace;const pm=new THREE.PMREMGenerator(renderer),map=pm.fromEquirectangular(source);source.dispose();pm.dispose();return map;}
 let env=environment();scene.environment=env.texture;
 scene.add(new THREE.HemisphereLight(0xe4f8ff,0x09213c,.7));
 const key=new THREE.DirectionalLight(0xffffff,3.2);key.position.set(-3,5,6);scene.add(key);
 const rim=new THREE.DirectionalLight(0x71dbff,2.5);rim.position.set(3,-1,-3);scene.add(rim);
 const silver=surface(new THREE.MeshPhysicalMaterial({color:0xcbe5f0,metalness:.92,roughness:.21,clearcoat:1,clearcoatRoughness:.18,envMapIntensity:1.4}));
 const graphite=surface(new THREE.MeshStandardMaterial({color:0x0c2741,metalness:.75,roughness:.28}));
 const enamel=surface(new THREE.MeshPhysicalMaterial({vertexColors:true,metalness:.65,roughness:.24,clearcoat:1,envMapIntensity:1.4}));
 const light=surface(new THREE.MeshBasicMaterial({color:0x82f4ff,toneMapped:false}));
 const lineMat=surface(new THREE.LineBasicMaterial({color:0x85d0ed,transparent:true,opacity:.36}));
 const main=new THREE.Group();main.rotation.set(.88,-.25,-.48);sculpture.add(main);
 function band(radius,width,depth,material,start=.035,length=Math.PI*2-.07){
  const shape=new THREE.Shape();shape.absarc(0,0,radius+width/2,start,start+length,false);shape.absarc(0,0,radius-width/2,start+length,start,true);shape.closePath();
  const geo=own(new THREE.ExtrudeGeometry(shape,{depth,steps:1,bevelEnabled:true,bevelThickness:.018,bevelSize:.018,bevelSegments:3,curveSegments:100}));geo.translate(0,0,-depth/2);
  if(material===enamel){const pos=geo.attributes.position,colors=[],a=new THREE.Color(0x148da8),b=new THREE.Color(0x3561ae),c=new THREE.Color(0x5b559a);for(let i=0;i<pos.count;i++){const t=(Math.atan2(pos.getY(i),pos.getX(i))/Math.PI+1)/2;const color=t<.5?a.clone().lerp(b,t*2):b.clone().lerp(c,(t-.5)*2);colors.push(color.r,color.g,color.b)}geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));}
  const mesh=new THREE.Mesh(geo,material);main.add(mesh);return mesh;
 }
 band(1.8,.39,.17,silver);const face=band(1.8,.32,.023,enamel);face.position.z=.105;
 const inner=band(1.585,.018,.03,light);inner.position.z=.12;
 band(2.015,.024,.08,silver);
 const ticks=new THREE.InstancedMesh(own(new THREE.BoxGeometry(.012,.12,.012)),graphite,96);main.add(ticks);
 const dummy=new THREE.Object3D();for(let i=0;i<96;i++){const a=(i+.3)/96*Math.PI*2;dummy.position.set(Math.cos(a)*1.92,Math.sin(a)*1.92,.13);dummy.rotation.set(0,0,a-Math.PI/2);dummy.updateMatrix();ticks.setMatrixAt(i,dummy.matrix)}
 const sphere=own(new THREE.SphereGeometry(1,80,48));
 const earthMaterial=surface(new THREE.MeshStandardMaterial({color:0xe7f9ff,roughness:.95,metalness:0,envMapIntensity:0}));
 const earth=new THREE.Mesh(sphere,earthMaterial);earth.scale.setScalar(1.08);earth.rotation.set(.12,2.6,-.16);sculpture.add(earth);
 const haloMaterial=surface(new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
 vertexShader:'varying vec3 n;varying vec3 eye;void main(){vec4 p=modelMatrix*vec4(position,1.);n=normalize(mat3(modelMatrix)*normal);eye=cameraPosition-p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
 fragmentShader:'varying vec3 n;varying vec3 eye;void main(){float r=pow(1.-max(dot(normalize(n),normalize(eye)),0.),3.5);gl_FragColor=vec4(.19,.65,1.,r*.68);}'
 }));const halo=new THREE.Mesh(sphere,haloMaterial);halo.scale.setScalar(1.095);sculpture.add(halo);
 const path=new THREE.Group();path.rotation.set(-.75,.5,.75);sculpture.add(path);
 const pathGeo=own(new THREE.BufferGeometry().setFromPoints(Array.from({length:181},(_,i)=>new THREE.Vector3(Math.cos(i/180*Math.PI*2)*2.26,Math.sin(i/180*Math.PI*2)*2.26,0))));path.add(new THREE.LineLoop(pathGeo,lineMat));
 const satellites=[];for(let i=0;i<3;i++){const s=new THREE.Group(),a=i*Math.PI*2/3+.2;s.position.set(Math.cos(a)*2.26,Math.sin(a)*2.26,0);const core=new THREE.Mesh(own(new THREE.SphereGeometry(.115,24,16)),silver);s.add(core);const dot=new THREE.Mesh(own(new THREE.SphereGeometry(.038,12,8)),light);dot.position.z=.11;s.add(dot);path.add(s);satellites.push(s)}
 const moon=new THREE.Mesh(own(new THREE.SphereGeometry(.18,32,24)),surface(new THREE.MeshStandardMaterial({color:0xaec4d5,roughness:.8})));moon.position.set(-1.72,1.55,-.8);sculpture.add(moon);
 const starPositions=[];let seed=43;const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647};for(let i=0;i<75;i++)starPositions.push((rand()-.5)*7,(rand()-.5)*6,-2-rand()*2);
 scene.add(new THREE.Points(own(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(starPositions,3))),surface(new THREE.PointsMaterial({color:0xa6def4,size:.014,transparent:true,opacity:.55}))));
 function draw(){if(disposed||lost||document.hidden)return;sculpture.rotation.set(aim.y*.07,aim.x*.12,0);main.rotation.z=-.48+Math.sin(time*.16)*.035;earth.rotation.y=2.6+time*.022;path.rotation.z=.75+time*.018;renderer.render(scene,camera);frames++;}
 const canRun=()=>visible&&!media.matches&&!document.hidden&&!disposed&&!lost&&host.dataset.motion!=='off';
 function stop(){cancelAnimationFrame(raf);raf=0;last=0;}
 function tick(now){raf=0;if(!canRun())return;time+=last?Math.min(.05,(now-last)/1000):0;last=now;aim.lerp(target,.04);draw();raf=requestAnimationFrame(tick)}
 function start(){if(canRun()&&!raf)raf=requestAnimationFrame(tick)}
 function resize(){const r=host.getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height,false);const aspect=r.width/r.height,v=aspect<1?5.25/aspect:5.25;camera.left=-v*aspect/2;camera.right=v*aspect/2;camera.top=v/2;camera.bottom=-v/2;camera.updateProjectionMatrix();draw()}
 const ro=new ResizeObserver(resize);ro.observe(host);
 const io=new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible){draw();start()}else stop()});io.observe(host);
 function move(e){if(media.matches)return;const r=host.getBoundingClientRect();target.set((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5)}
 function preference(){stop();if(media.matches){aim.set(0,0);target.set(0,0)}draw();start()}
 function visibility(){if(document.hidden)stop();else{draw();start()}}
 function contextLost(e){e.preventDefault();lost=true;host.classList.remove('is-live');stop()}
 function contextRestored(){lost=false;env.dispose();env=environment();scene.environment=env.texture;resize();host.classList.add('is-live');start()}
 host.addEventListener('pointermove',move,{passive:true});media.addEventListener('change',preference);document.addEventListener('visibilitychange',visibility);canvas.addEventListener('webglcontextlost',contextLost);canvas.addEventListener('webglcontextrestored',contextRestored);
 const loader=new THREE.TextureLoader();loader.load('/assets/earth.jpg',t=>{if(disposed){t.dispose();return}t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());textures.add(t);earthMaterial.map=t;earthMaterial.needsUpdate=true;ready=true;resize();host.classList.add('is-live');start()},undefined,()=>{ready=true;resize();host.classList.add('is-live');start()});resize();
 return{motion(enabled){host.dataset.motion=enabled?'on':'off';stop();draw();start()},stats:()=>({ready,visible,animating:!!raf,reducedMotion:media.matches,contextLost:lost,frames,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,kind,family,design:'connection-observatory'}),dispose(){if(disposed)return;disposed=true;stop();ro.disconnect();io.disconnect();host.removeEventListener('pointermove',move);media.removeEventListener('change',preference);document.removeEventListener('visibilitychange',visibility);canvas.removeEventListener('webglcontextlost',contextLost);canvas.removeEventListener('webglcontextrestored',contextRestored);geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());env.dispose();renderer.dispose();renderer.forceContextLoss();canvas.remove()}};
}
