import * as T from '../vendor/three.module.js';

/** A small, self-contained scene for the services directory. The screen artwork
 * is decorative; the real service films and their controls stay in the DOM. */
export function mountShowroom(host){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.35));renderer.setClearColor(0x000000,0);
 renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
 const canvas=renderer.domElement;canvas.setAttribute('aria-hidden','true');host.prepend(canvas);
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(33,1,.1,100),world=new T.Group();scene.add(world);
 const geometries=new Set(),materials=new Set(),textures=new Set();
 const geom=g=>(geometries.add(g),g),mat=m=>(materials.add(m),m);
 scene.add(new T.HemisphereLight(0xc7efff,0x152142,2));
 const key=new T.DirectionalLight(0xffffff,4);key.position.set(-3,5,7);scene.add(key);
 const fill=new T.DirectionalLight(0x46cbea,2.5);fill.position.set(5,-1,3);scene.add(fill);
 const material=(color,metalness=.4,roughness=.35)=>mat(new T.MeshStandardMaterial({color,metalness,roughness}));
 const edge=material(0x539ab5,.65,.24),dark=material(0x102b44,.5,.3),silver=material(0xb0e0ed,.6,.22);
 function rounded(w,h,r){const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
 function block(w,h,depth,surface){return new T.Mesh(geom(new T.ExtrudeGeometry(rounded(w,h,.12),{depth,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.025,bevelThickness:.025,curveSegments:10})),surface)}
 function artwork(kind){
  const c=document.createElement('canvas');c.width=1120;c.height=700;const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,1120,700);g.addColorStop(0,'#173c57');g.addColorStop(.55,'#092038');g.addColorStop(1,'#10283e');x.fillStyle=g;x.fillRect(0,0,1120,700);
  const box=(a,b,w,h,r,color)=>{x.fillStyle=color;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()};
  const line=(a,b,c,d,color,width=2)=>{x.strokeStyle=color;x.lineWidth=width;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()};
  if(kind==='main'){
   box(34,26,1052,48,13,'#e5f9ff0b');
   [0,1,2].forEach(i=>{x.fillStyle=['#73e5ed','#77a2c4','#506e8d'][i];x.beginPath();x.arc(59+i*22,50,5,0,7);x.fill()});
   x.fillStyle='#daf6ff';x.font='500 17px Arial';x.fillText('ONMATE',152,56);x.fillStyle='#91b4cc';x.font='12px Arial';x.fillText('MARKETING + TECHNOLOGY',820,55);
   box(34,100,170,558,16,'#04152570');
   for(let i=0;i<6;i++){box(54,126+i*62,130,42,9,i===0?'#6de4ed23':'#d7efff06');box(68,140+i*62,14,14,4,i===0?'#6de4ed':'#668da5');box(94,144+i*62,65,5,2,'#bcd8e362')}
   const glow=x.createRadialGradient(669,345,12,669,345,280);glow.addColorStop(0,'#56cfea36');glow.addColorStop(1,'#52c9ef00');x.fillStyle=glow;x.fillRect(222,100,860,470);
   x.strokeStyle='#a9e4ed12';x.lineWidth=1;for(let i=240;i<1080;i+=38){line(i,110,i,532,'#a9e4ed0a');}for(let i=120;i<532;i+=38)line(226,i,1080,i,'#a9e4ed0a');
   x.strokeStyle='#83e7ed30';x.lineWidth=2;x.beginPath();x.ellipse(655,332,244,151,-.23,0,7);x.stroke();x.beginPath();x.ellipse(655,332,164,228,.82,0,7);x.stroke();
   const disc=x.createLinearGradient(590,265,720,410);disc.addColorStop(0,'#b3ffff');disc.addColorStop(1,'#34bbd4');x.fillStyle=disc;x.shadowColor='#47e4f299';x.shadowBlur=35;x.beginPath();x.arc(655,332,72,0,7);x.fill();x.shadowBlur=0;
   x.fillStyle='#11354b';x.beginPath();x.moveTo(638,300);x.lineTo(687,332);x.lineTo(638,364);x.closePath();x.fill();
   [0,1,2].forEach(i=>{box(228+i*289,557,272,100,12,'#c6f4ff0b');box(244+i*289,574,72,66,8,['#63cfe9','#7c8edb','#a3d9d1'][i]);box(335+i*289,584,135,6,3,'#c7e4ed70');box(335+i*289,602,100,4,2,'#7d9fb75c');box(335+i*289,618,62,4,2,'#7d9fb73d')});
  }else if(kind==='chart'){
   x.fillStyle='#c5ecf6';x.font='500 38px Arial';x.fillText('MARKETING',70,94);x.fillStyle='#71d9e4';x.beginPath();x.arc(1010,78,9,0,7);x.fill();
   for(let i=0;i<4;i++)line(70,220+i*110,1030,220+i*110,'#d4efff15',2);
   for(let i=0;i<7;i++){const h=[122,175,155,245,285,322,381][i];const g=x.createLinearGradient(0,560-h,0,560);g.addColorStop(0,i===6?'#a1f5e8':'#76cced');g.addColorStop(1,'#235675');box(95+i*134,560-h,76,h,13,g)}
   x.strokeStyle='#d4fff5';x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(120,352);x.bezierCurveTo(340,350,330,290,498,300);x.bezierCurveTo(650,312,700,124,990,144);x.stroke();
  }else{
   x.fillStyle='#d7f1ff';x.font='500 38px Arial';x.fillText('WEBSITE',64,92);box(64,144,992,54,12,'#82dbe91c');
   box(64,230,612,300,20,'#5bbfd220');box(708,230,348,140,20,'#8e9ce529');box(708,396,348,134,20,'#91dbc31f');
   box(103,272,300,18,8,'#b4edff');box(103,310,450,12,6,'#88b4c58f');box(103,342,370,12,6,'#88b4c55c');box(103,416,204,62,30,'#7de5ed');
   for(let i=0;i<3;i++)box(64+i*340,562,312,70,12,'#b8e7f410');
  }
  const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());textures.add(texture);return texture;
 }
 function screen(kind,w,h){
  const g=new T.Group(),frame=block(w+.14,h+.14,.12,edge);g.add(frame);
  const back=block(w-.025,h-.025,.02,dark);back.position.z=.135;g.add(back);
  const face=new T.Mesh(geom(new T.ShapeGeometry(rounded(w-.09,h-.09,.095),16)),mat(new T.MeshBasicMaterial({map:artwork(kind)})));
  // ShapeGeometry uses local coordinates for UVs; map the complete artwork to the screen.
  const p=face.geometry.attributes.position,uv=face.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,(p.getX(i)+w/2)/w,(p.getY(i)+h/2)/h);uv.needsUpdate=true;
  face.position.z=.195;g.add(face);return g;
 }
 const monitor=screen('main',4.35,2.72);monitor.position.set(-.08,.27,0);monitor.rotation.set(.04,-.3,-.035);world.add(monitor);
 const rear=block(4.45,2.8,.06,dark);rear.position.set(-.32,.49,-.38);rear.rotation.copy(monitor.rotation);world.add(rear);
 const web=screen('website',1.8,1.2);web.position.set(-2.05,.98,.6);web.rotation.set(-.08,.3,.1);world.add(web);
 const chart=screen('chart',1.82,1.2);chart.position.set(1.98,-.58,.83);chart.rotation.set(.03,-.24,-.08);world.add(chart);
 const orbitMaterials=[];
 for(const [i,r]of [2.76,3.12].entries()){
  const m=mat(new T.MeshBasicMaterial({color:i?0x58799c:0x75e4eb,transparent:true,opacity:i?.28:.65}));orbitMaterials.push(m);
  const ring=new T.Mesh(geom(new T.TorusGeometry(r,i?.007:.012,6,160)),m);ring.rotation.set(1.32,.12,-.08);ring.position.y=-1.29;world.add(ring);
 }
 const pedestal=new T.Mesh(geom(new T.CylinderGeometry(1.23,1.33,.12,80)),dark);pedestal.position.set(.05,-1.45,0);world.add(pedestal);
 const rim=new T.Mesh(geom(new T.TorusGeometry(1.24,.018,6,120)),mat(new T.MeshBasicMaterial({color:0x8ee8ef})));rim.rotation.x=Math.PI/2;rim.position.set(.05,-1.38,0);world.add(rim);
 const lightCanvas=document.createElement('canvas');lightCanvas.width=lightCanvas.height=128;const ctx=lightCanvas.getContext('2d'),gradient=ctx.createRadialGradient(64,64,0,64,64,64);gradient.addColorStop(0,'#67e8f4');gradient.addColorStop(.2,'#42bdd266');gradient.addColorStop(1,'#42bdd200');ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);const glowMap=new T.CanvasTexture(lightCanvas);textures.add(glowMap);
 const glow=new T.Sprite(mat(new T.SpriteMaterial({map:glowMap,color:0x82e5ef,transparent:true,opacity:.25,depthWrite:false})));glow.position.set(0,-1.25,-.2);glow.scale.set(5.2,1.2,1);world.add(glow);
 const beacons=[];for(let i=0;i<3;i++){const bead=new T.Mesh(geom(new T.SphereGeometry(i?.035:.055,12,8)),silver);world.add(bead);beacons.push(bead)}
 let time=0,raf=0,last=0,visible=true,disposed=false,lost=false,enabled=true,frames=0;
 const media=matchMedia('(prefers-reduced-motion: reduce)'),target=new T.Vector2(),aim=new T.Vector2();
 const canRun=()=>enabled&&visible&&!disposed&&!lost&&!document.hidden&&!media.matches;
 function draw(){if(disposed||lost||document.hidden)return;monitor.position.y=.27+Math.sin(time*.45)*.045;chart.position.y=-.58+Math.sin(time*.5+1)*.065;web.position.y=.98+Math.sin(time*.4+2)*.04;world.rotation.y=aim.x*.12;world.rotation.x=aim.y*.04;beacons.forEach((b,i)=>{const a=i*2.1+time*.085;b.position.set(Math.cos(a)*2.76,-1.29+Math.sin(a)*.68,Math.sin(a)*2.65)});renderer.render(scene,camera);frames++}
 function stop(){cancelAnimationFrame(raf);raf=0;last=0}
 function tick(now){raf=0;if(!canRun())return;time+=last?Math.min(.05,(now-last)/1000):0;last=now;aim.lerp(target,.035);draw();raf=requestAnimationFrame(tick)}
 function start(){if(canRun()&&!raf)raf=requestAnimationFrame(tick)}
 function resize(){const{width,height}=host.getBoundingClientRect();if(!width||!height)return;renderer.setSize(width,height,false);camera.aspect=width/height;const v=Math.tan(T.MathUtils.degToRad(16.5));const d=Math.max(3.8/(2*v),6.9/(2*v*camera.aspect));camera.position.set(0,.8,d);camera.lookAt(0,0,0);camera.updateProjectionMatrix();draw()}
 function colors(){const t=document.documentElement.dataset.theme||'dark';const color=t==='aurora'?0xbda5ef:t==='ice'?0x16849d:0x75e4eb;orbitMaterials[0].color.setHex(color);draw()}
 function preference(){stop();draw();start()}
 function visibility(){document.hidden?stop():(draw(),start())}
 function move(e){const r=host.getBoundingClientRect();target.set((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5)}
 function contextLost(e){e.preventDefault();lost=true;host.classList.remove('is-live');stop()}
 function contextRestored(){lost=false;resize();host.classList.add('is-live');start()}
 const ro=new ResizeObserver(resize);ro.observe(host);
 const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;visible?(draw(),start()):stop()});io.observe(host);
 host.parentElement.addEventListener('pointermove',move,{passive:true});canvas.addEventListener('webglcontextlost',contextLost);canvas.addEventListener('webglcontextrestored',contextRestored);
 media.addEventListener('change',preference);document.addEventListener('visibilitychange',visibility);addEventListener('onmate-theme',colors);
 resize();colors();host.classList.add('is-live');start();
 return{motion(on){enabled=on;preference()},stats:()=>({ready:!lost,visible,animating:!!raf,reducedMotion:media.matches,frames,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles}),dispose(){if(disposed)return;disposed=true;stop();ro.disconnect();io.disconnect();host.parentElement.removeEventListener('pointermove',move);media.removeEventListener('change',preference);document.removeEventListener('visibilitychange',visibility);removeEventListener('onmate-theme',colors);canvas.removeEventListener('webglcontextlost',contextLost);canvas.removeEventListener('webglcontextrestored',contextRestored);geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());renderer.dispose();renderer.forceContextLoss();canvas.remove()}};
}
