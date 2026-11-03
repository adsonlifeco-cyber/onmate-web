import {createMeteors} from './meteors.js';
// options (all optional, the homepage passes none):
//   meteors: {count, first, gap} for the shooting stars, meteorTarget: selector whose visibility gates them,
//   fx: true | {rocks, flybys} adds the asteroid belt, rocks flying past, hyperspace streaks and the route line (journey page),
//   real: true loads realplanets.js (atmospheres, night lights, relief, lit rings, Milky Way) and darkens the ambient light (journey page).
export async function createSolarExplorer(paused,options={}){
 const T=await import('./vendor/three.module.js');
 const shell=document.createElement('section');shell.id='solar-explorer';shell.setAttribute('aria-label','Khám phá hệ Mặt Trời');shell.innerHTML='<div class="solar-labels"></div>';
 document.body.append(shell);document.body.classList.add('solar-integrated');
 const lite=!!options.lite,topDpr=Math.min(devicePixelRatio,options.pixelRatio||1.7);let dpr=topDpr;const glOptions={alpha:false,antialias:lite?devicePixelRatio<1.5:true,powerPreference:lite?'high-performance':'default'};const glCanvas=document.createElement('canvas');const glContext=glCanvas.getContext('webgl2',{...glOptions,depth:true,stencil:false,premultipliedAlpha:true,preserveDrawingBuffer:false});if(!glContext)throw new Error('WebGL is not available');const renderer=new T.WebGLRenderer({...glOptions,canvas:glCanvas,context:glContext});shell.prepend(renderer.domElement);renderer.setPixelRatio(dpr);renderer.outputColorSpace=T.SRGBColorSpace;
 const scene=new T.Scene();scene.background=new T.Color(0x02040a);const skyTint=()=>{const c=getComputedStyle(document.body).backgroundColor;scene.background.set(/^rgb/.test(c)?c:'#02040a');const d=scene.userData.sky;if(!d)return;const light=document.documentElement.dataset.theme==='ice';d.visible=!light;if(!light){const b=new T.Color().setRGB(2/255,4/255,10/255,T.SRGBColorSpace),t=scene.background;d.material.color.setRGB(t.r/b.r,t.g/b.g,t.b/b.b);}};skyTint();addEventListener('powspace:sky',skyTint);addEventListener('onmate-theme',()=>{skyTint();setTimeout(skyTint,450);});const camera=new T.PerspectiveCamera(47,1,.05,1800);
 const ambient=new T.AmbientLight(0xc5d4ee,.7);scene.add(ambient);const sunlight=new T.PointLight(0xfff1d8,3,0,0);scene.add(sunlight);
 const data=[['sun','Mặt Trời',5,0,0],['mercury','Sao Thủy',.75,10,.2],['venus','Sao Kim',1.15,14,2.4],['earth','Trái Đất',1.25,18,4.1],['mars','Sao Hỏa',.95,23,5.9],['jupiter','Sao Mộc',3.2,31,1],['saturn','Sao Thổ',2.7,40,3.2],['uranus','Sao Thiên Vương',2,48,5.2],['neptune','Sao Hải Vương',1.95,56,2]];
 const descriptions=['Ngôi sao ở trung tâm hệ Mặt Trời.','Hành tinh gần Mặt Trời nhất.','Hành tinh thứ hai tính từ Mặt Trời.','Ngôi nhà của chúng ta, hành tinh thứ ba.','Hành tinh đỏ, phía ngoài quỹ đạo Trái Đất.','Hành tinh lớn nhất trong hệ Mặt Trời.','Hành tinh khí khổng lồ với hệ vành đai nổi bật.','Hành tinh băng khổng lồ thứ bảy.','Hành tinh xa Mặt Trời nhất trong tám hành tinh.'];
 const loader=new T.TextureLoader(),bodies=[],labels=[],orbitLines=[];
 await Promise.all(data.map(async([id,name,radius,distance,angle],index)=>{const map=await loader.loadAsync(id==='earth'?'/assets/earth.jpg':'/assets/solar/'+id+'.jpg');if(options.prewarm)await Promise.resolve(map.image.decode?.()).catch(()=>{});map.colorSpace=T.SRGBColorSpace;map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());const mat=index===0?new T.MeshBasicMaterial({map}):new T.MeshStandardMaterial({map,roughness:1,metalness:0});const mesh=new T.Mesh(new T.SphereGeometry(radius,80,48),mat);mesh.position.set(Math.cos(angle)*distance,0,Math.sin(angle)*distance);mesh.userData={index,radius};scene.add(mesh);bodies[index]=mesh;
 if(distance){const p=[];for(let i=0;i<=240;i++){const a=i/240*Math.PI*2;p.push(new T.Vector3(Math.cos(a)*distance,0,Math.sin(a)*distance));}const orbit=new T.Line(new T.BufferGeometry().setFromPoints(p),new T.LineBasicMaterial({color:0x667e99,transparent:true,opacity:0,depthWrite:false}));orbit.visible=false;scene.add(orbit);orbitLines.push(orbit);}
 }));
 const {addNearby}=await import('./nearby.js');
 const nearby=await addNearby(T,scene,bodies[3],{craft:options.craft!==false});
 nearby.forEach(item=>{const index=data.length;data.push([item.id,item.name,item.radius,0,0]);descriptions.push(item.description);item.body.userData={index,radius:item.radius};bodies.push(item.body);});
 const sunCorona=new T.Mesh(new T.SphereGeometry(5.35,80,48),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n;varying vec3 v;void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),2.8);gl_FragColor=vec4(1.,.48,.09,rim*.58);}'}));bodies[0].add(sunCorona);
 const earthCloudMap=await loader.loadAsync('/assets/clouds.png');
 const earthClouds=new T.Mesh(new T.SphereGeometry(1.258,96,64),new T.MeshPhongMaterial({map:earthCloudMap,transparent:true,opacity:.23,depthWrite:false,blending:T.AdditiveBlending}));bodies[3].add(earthClouds);
 const earthRim=new T.Mesh(new T.SphereGeometry(1.275,96,64),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n;varying vec3 v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),4.);gl_FragColor=vec4(.1,.35,.8,f*.42);}'}));bodies[3].add(earthRim);
 const ringTex=await loader.loadAsync('/assets/solar/rings.png');ringTex.colorSpace=T.SRGBColorSpace;const rg=new T.RingGeometry(3.5,6,128);const uv=rg.attributes.uv,pos=rg.attributes.position;for(let i=0;i<uv.count;i++){const r=Math.hypot(pos.getX(i),pos.getY(i));uv.setXY(i,(r-3.5)/2.5,.5);}const ring=new T.Mesh(rg,new T.MeshBasicMaterial({map:ringTex,side:T.DoubleSide,transparent:true,depthWrite:false,opacity:.85}));ring.rotation.x=-Math.PI/2+.38;bodies[6].add(ring);
 if(options.real)await(await import('./realplanets.js')).addRealism(T,{scene,bodies,ring,ambient,earthRim,earthClouds,milkyWay:options.milkyWay!==false});
 const navigation=options.navigationGlobe?(await import('./journey-orbits.js')).createJourneyOrbits(T,scene,bodies[3]):null;
 let seed=17;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};const p=[];for(let i=0;i<2800;i++){const a=random()*Math.PI*2,z=random()*2-1,r=500;p.push(Math.cos(a)*Math.sqrt(1-z*z)*r,z*r,Math.sin(a)*Math.sqrt(1-z*z)*r);}const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(p,3));scene.add(new T.Points(sg,new T.PointsMaterial({size:.5,color:0xb6c9e2})));
 let lit=null,pinned=false,warpAmount=0,ovShift=false,open=false,selected=-1,yaw=0,pitch=.18,distance=125,flight=null,ship=null,cruiseGoal=0,cruise=0,cruiseTime=0,drag=null,moved=0,last=performance.now(),statAt=0,gateOpen=false,tuneAt=0,tuneT0=0,tuneSum=0,tuneN=0,calm=0,explore=false,nx=0,ny=0,nd=1;const center=new T.Vector3(),goal=new T.Vector3();
 function pose(){const dy=cruise*Math.sin(cruiseTime*.21)*.05,dp=cruise*Math.sin(cruiseTime*.15+1)*.022,dd=1+cruise*Math.sin(cruiseTime*.12+2)*.018,a=yaw+dy,b=pitch+dp;return center.clone().add(new T.Vector3(Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b)).multiplyScalar(distance*dd));}
 // Placement of the focused body as a fraction of the viewport (nx: right of centre, ny: below centre), kept while the camera follows the body.
 // Portrait screens pull the camera back so a planet never fills more than ~80% of the width.
 const halfFov=Math.tan(23.5*Math.PI/180),fit=()=>Math.max(1,.85/camera.aspect);
 function nudge(index,out=new T.Vector3()){if(explore)return out.set(0,0,0);const hh=halfFov*nd,w=-nx*2*hh*camera.aspect;return out.set(Math.cos(yaw)*w,ny*2*hh,-Math.sin(yaw)*w);}
 const sunYaw=index=>Math.atan2(-bodies[index].position.x,-bodies[index].position.z),wrap=d=>d-Math.round(d/(Math.PI*2))*Math.PI*2;
 function choose(index,instant=false,view={}){selected=index;pinned=view.pin===true;const wide=innerWidth>=1000;nx=view.x??(wide?.14:0);ny=view.y??(wide?.04:0);ovShift=index<0&&(view.x!==undefined||view.y!==undefined);const nextDistance=index<0?(innerWidth<700?340:145)*(view.zoom||1):data[index][2]*(index===6?6:index>=10?5:3.4)*fit()*(view.zoom||1);nd=nextDistance;const sunSide=view.lit!==undefined&&view.yaw===undefined&&index>=1&&index<9;lit=view.yaw===undefined?view.lit??null:null;const yawTo=view.yaw??(sunSide?sunYaw(index)+view.lit:yaw);goal.copy(index<0?new T.Vector3():bodies[index].position);if(index>=0||ovShift)goal.add(nudge(index));flight={from:center.clone(),to:goal.clone(),distanceFrom:distance,distanceTo:nextDistance,yawFrom:yaw,yawTo:yawTo+Math.round((yaw-yawTo)/(Math.PI*2))*Math.PI*2,pitchFrom:pitch,pitchTo:view.pitch??pitch,start:performance.now(),duration:view.duration||1400,instant,launch:view.launch===true,warp:(travel=>travel<2?0:Math.min(1,.3+travel/90))(goal.distanceTo(center)+Math.abs(distance-nextDistance))};shell.dataset.selected=index<0?'overview':data[index][0];dispatchEvent(new CustomEvent('powspace:change',{detail:{id:shell.dataset.selected,title:index<0?'Hệ Mặt Trời':data[index][1],description:index<0?'Chọn một thiên thể để bay đến, kéo để xoay, cuộn để phóng to.':descriptions[index]+' Kéo để quan sát từ nhiều phía.'}}));}
 data.forEach(([id,name],i)=>{const label=document.createElement('button');label.type='button';label.textContent=name;label.className='solar-label';label.tabIndex=-1;label.onclick=()=>choose(i);shell.querySelector('.solar-labels').append(label);labels.push(label);});
 function setOpen(){open=true;shell.hidden=false;resize();choose(3,true);}
 function resize(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();if(ship)ship.resize(camera.aspect);if(selected<0)distance=innerWidth<700?340:145;}addEventListener('resize',resize);
 function tune(gap,now){if(gap>250)return;if(!tuneT0)tuneT0=now;if(now-tuneT0<3500){tuneAt=now;return;}tuneSum+=gap;tuneN++;if(now-tuneAt<1000||tuneN<6)return;const avg=tuneSum/tuneN;tuneAt=now;tuneSum=0;tuneN=0;if(avg>26&&dpr>.75){dpr=Math.max(.75,dpr*.85);renderer.setPixelRatio(dpr);calm=0;}else if(avg<19&&dpr<topDpr){if(++calm>=10){dpr=Math.min(topDpr,dpr*1.12);renderer.setPixelRatio(dpr);calm=0;}}else calm=0;}
 const canvas=renderer.domElement;canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};moved=0;lit=null;canvas.setPointerCapture(e.pointerId);flight=null;});canvas.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;moved+=Math.abs(dx)+Math.abs(dy);yaw-=dx*.005;pitch=Math.max(-1.35,Math.min(1.35,pitch+dy*.005));drag={x:e.clientX,y:e.clientY};});const ray=new T.Raycaster();canvas.addEventListener('pointerup',e=>{if(moved<6&&explore){const rect=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1),camera);const hit=ray.intersectObjects(bodies,true)[0];if(hit){let target=hit.object;while(target&&target.userData.index===undefined)target=target.parent;if(target)choose(target.userData.index);}}drag=null;});canvas.addEventListener('pointercancel',()=>drag=null);canvas.addEventListener('wheel',e=>{if(!explore)return;e.preventDefault();zoom(Math.exp(Math.max(-120,Math.min(120,e.deltaY))*.0014));},{passive:false});canvas.addEventListener('wheel',e=>{if(!e.ctrlKey&&!explore)return;e.preventDefault();zoom(Math.exp(e.deltaY*.002));},{passive:false});
 function zoom(factor){flight=null;pinned=false;distance=Math.max(selected<0?12:data[selected][2]*2.25,Math.min(450,distance*factor));nd=distance;const focus=selected<0?new T.Vector3():bodies[selected].position.clone();const t=T.MathUtils.smoothstep(distance,12,110);center.copy(focus).lerp(new T.Vector3(),t);if(selected>=0)center.add(nudge(selected).multiplyScalar(1-t));}
 // Presentation time is accelerated; these are circular illustrative orbits, not ephemerides.
 let orbitTime=0;
 const localOffsets=nearby.map(item=>item.body.position.clone().sub(bodies[3].position));
 const orbitAxis=new T.Vector3(0,1,0),movingOffset=new T.Vector3();
 function advanceOrbits(dt){
  orbitTime+=dt;
  for(let i=1;i<=8;i++){
   const radius=data[i][3],angle=data[i][4]+orbitTime*.018*Math.pow(18/radius,1.5);
   bodies[i].position.set(Math.cos(angle)*radius,0,Math.sin(angle)*radius);
  }
  nearby.forEach((item,j)=>{
   // Voyager follows a display flight path, not an Earth orbit.
   if(j===3){item.body.position.copy(bodies[3].position).add(localOffsets[j]);item.body.position.addScaledVector(localOffsets[j],orbitTime*.002);return;}
   const rate=[.075,.12,.095][j];
   movingOffset.copy(localOffsets[j]).applyAxisAngle(orbitAxis,orbitTime*rate);
   item.body.position.copy(bodies[3].position).add(movingOffset);
   if(j===0)item.body.rotation.y=orbitTime*rate;
  });
 }
 function followGoal(target,zoomed=false){
  if(selected<0)return ovShift?target.set(0,0,0).add(nudge(-1)):target.set(0,0,0);
  const weight=zoomed&&!pinned?1-T.MathUtils.smoothstep(distance,12,110):1;
  return target.copy(bodies[selected].position).add(nudge(selected)).multiplyScalar(weight);
 }
 const meteors=createMeteors(T,scene,options.meteors),gateway=(options.meteorTarget&&document.querySelector(options.meteorTarget))||document.getElementById('gateway')||document.body;
 const fx=options.fx?(await import('./spacefx.js?v=2')).createFx(T,scene,camera,{bodies,mobile:innerWidth<700,...(options.fx===true?{}:options.fx)}):null;
 ship=options.ship?(await import('./ship3d.js')).createShip(T,renderer,{mobile:innerWidth<700,...(options.ship===true?{}:options.ship)}):null;if(ship)ship.resize(camera.aspect);const sunView=new T.Vector3();
 let orbitGoal=0,orbitAlpha=0,routeGoal=0,scenery={meteors:null,rocks:false},skip=null,spot=null,active=true;const bright=Array(9).fill(1);
 const vector=new T.Vector3();function frame(now){requestAnimationFrame(frame);if(lite&&now-last<13)return;const gap=now-last,dt=Math.min(.05,gap/1000);last=now;if(!open||document.hidden||!active)return;if(lite)tune(gap,now);let step=dt;if(skip&&!paused()){const extra=Math.min(skip.left,skip.rate*dt);skip.left-=extra;step+=extra;if(skip.left<=0)skip=null;}if(!paused())advanceOrbits(step);if(flight){followGoal(flight.to);const t=paused()||flight.instant?1:Math.min(1,(now-flight.start)/flight.duration),e=flight.launch?(t*t*(3-2*t)+1-(1-t)*(1-t)*(1-t))/2:t*t*(3-2*t);warpAmount=paused()||flight.instant?0:Math.sin(Math.PI*(flight.launch?e:t))*flight.warp;center.lerpVectors(flight.from,flight.to,e);distance=T.MathUtils.lerp(flight.distanceFrom,flight.distanceTo,e);yaw=T.MathUtils.lerp(flight.yawFrom,flight.yawTo,e);pitch=T.MathUtils.lerp(flight.pitchFrom,flight.pitchTo,e);if(t===1)flight=null;}else{followGoal(center,true);warpAmount*=Math.max(0,1-dt*6);if(lit!==null&&!drag&&selected>=1&&selected<9)yaw+=wrap(sunYaw(selected)+lit-yaw)*Math.min(1,dt*1.5);}cruise+=(cruiseGoal-cruise)*Math.min(1,dt*1.2);if(!paused())cruiseTime+=dt;camera.position.copy(pose());camera.lookAt(center);camera.updateMatrixWorld();bodies.forEach((body,i)=>{if(!paused()&&i<9)body.rotation.y+=dt*(i===2?-.012:.025);vector.copy(body.position);vector.y+=data[i][2]+1;vector.project(camera);const visible=explore&&vector.z<1&&Math.abs(vector.x)<.96&&Math.abs(vector.y)<.75&&(selected<0||selected===i);if(labels[i].__v!==visible){labels[i].__v=visible;labels[i].hidden=!visible;}if(visible){labels[i].style.left=(vector.x*.5+.5)*innerWidth+'px';labels[i].style.top=(-vector.y*.5+.5)*innerHeight+'px';}});if(now-statAt>250){statAt=now;shell.dataset.distance=distance.toFixed(2);shell.dataset.orbitTime=orbitTime.toFixed(3);if(scenery.meteors===undefined&&!explore){const gatewayRect=gateway.getBoundingClientRect();gateOpen=gatewayRect.top<=innerHeight*.2&&gatewayRect.bottom>innerHeight*.6;}}const meteorCount=String(meteors.update(dt,camera,scenery.meteors??(explore||gateOpen),paused()));if(shell.dataset.meteorCount!==meteorCount)shell.dataset.meteorCount=meteorCount;
  if(navigation){const boarding=scenery.navigation===true;bodies.forEach((body,i)=>{body.visible=!boarding||i===3;});navigation.update(dt,paused(),boarding&&selected===3,camera);}
  orbitAlpha+=(orbitGoal-orbitAlpha)*Math.min(1,dt*4);const icy=document.documentElement.dataset.theme==='ice';orbitLines.forEach(line=>{line.visible=orbitAlpha>.01;line.material.opacity=orbitAlpha*(icy?.85:.5);line.material.color.setHex(icy?0x3d6797:0x667e99);});
  for(let i=0;i<9;i++){const goal=spot?(spot.has(i)?1:.2):1;if(Math.abs(bright[i]-goal)>.002){bright[i]+=(goal-bright[i])*Math.min(1,dt*5);bodies[i].material.color.setScalar(bright[i]);if(i===6)ring.material.color.setScalar(bright[i]);}}
  if(fx)fx.update(dt,step,scenery.rocks,paused(),warpAmount,routeGoal);renderer.render(scene,camera);if(ship){camera.matrixWorldInverse.copy(camera.matrixWorld).invert();sunView.set(0,0,0).applyMatrix4(camera.matrixWorldInverse);ship.update(dt,{yaw,warp:warpAmount,flying:!!flight&&!flight.instant,paused:paused(),sun:sunView});ship.render();}}
 // Page-facing API: the homepage drives the camera from scroll position, the planner and the explore dock.
 const screenPoint=new T.Vector3(),screenEdge=new T.Vector3();
 const base=i=>i>=9?{yaw:.3,pitch:.2}:i===0?{yaw:0,pitch:.12}:{yaw:0,pitch:.18};
 function setExplore(on){if(explore===on)return;explore=on;document.body.classList.toggle('space-exploring',on);canvas.style.touchAction=on?'none':'';choose(selected,false,{x:nx,y:ny,lit:lit??undefined});dispatchEvent(new CustomEvent('powspace:explore',{detail:{on}}));}
 window.powSpace={ids:data.map(item=>item[0]),
  focus(id,view={}){const i=id==='overview'?-1:data.findIndex(item=>item[0]===id);if(i<0&&id!=='overview')return false;choose(i,view.instant===true,{...base(i),...view});return true;},
  // Screen-space disc of a body in CSS pixels ({x, y, r}); the homepage anchors its overlay graphics to it.
  screenOf(id){const i=data.findIndex(item=>item[0]===id);if(i<0)return null;camera.updateMatrixWorld();screenPoint.copy(bodies[i].position).project(camera);screenEdge.setFromMatrixColumn(camera.matrixWorld,0).multiplyScalar(data[i][2]).add(bodies[i].position).project(camera);const halfW=innerWidth/2,halfH=innerHeight/2;return{x:(screenPoint.x+1)*halfW,y:(1-screenPoint.y)*halfH,r:Math.abs(screenEdge.x-screenPoint.x)*halfW,front:screenPoint.z<1}},
  // World position of a body, so a page can aim the camera (for example to the sunlit side).
  positionOf(id){const i=data.findIndex(item=>item[0]===id);if(i<0)return null;const p=bodies[i].position;return{x:p.x,y:p.y,z:p.z}},
  // Orbit lines and the route through the planets (map view); scenery: {meteors, rocks}; fastForward: run the orbits ahead by `seconds`.
  // setSpot(ids): keep those bodies bright and dim the rest (null clears); setActive(false) stops rendering while the scene is off screen.
  setSpot(ids){spot=ids&&ids.length?new Set(ids.map(id=>data.findIndex(item=>item[0]===id)).filter(i=>i>=0&&i<9)):null},setActive(on){active=on!==false},
  setShip(next){if(ship)ship.set(next)},setCruise(on){cruiseGoal=on?1:0},get hasShip(){return !!ship},setOrbits(on){orbitGoal=on?1:0},setRoute(on){routeGoal=on?1:0},setScenery(next){scenery={...scenery,...next}},
  fastForward(seconds=40,over=1.6){if(!seconds||paused())return;skip={left:(skip?skip.left:0)+seconds,rate:seconds/over}},
  zoomBy:zoom,setExplore,get exploring(){return explore},get selected(){return shell.dataset.selected}};
 resize();setOpen();if(options.prewarm===true){const idle=()=>new Promise(done=>setTimeout(done));try{for(const body of bodies){if(body.material.map){renderer.initTexture(body.material.map);await idle();}}await Promise.race([Promise.all([renderer.compileAsync(scene,camera),ship?.compile?.()]),new Promise(done=>setTimeout(done,6000))]);}catch{}}requestAnimationFrame(frame);dispatchEvent(new CustomEvent('powspace:ready'));if(options.prewarm===undefined&&lite)setTimeout(()=>{try{renderer.compileAsync(scene,camera).catch(()=>{});ship?.compile?.();}catch{}},400);
}








