// Extra scenery for the journey page (/hanh-trinh/). Everything here is decoration:
//  - an instanced asteroid belt between Mars and Jupiter (where it really sits), plus a faint dust ring,
//  - a few larger rocks that tumble past the camera with a short fiery tail,
//  - hyperspace streaks while the camera flies between planets,
//  - a glowing route that links the planets in journey order (shown on the map view only).
// Positions of the planets are read live from `bodies`, so the route follows the orbits.
export function createFx(T,scene,camera,{bodies,mobile=false,flybys=mobile?0:5,rocks=mobile?330:900,dust=.2,belt:showBelt=true,routeIds=[0,1,2,3,4,5,6,7,8]}={}){
 let seed=90210;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};

 /* ---------- asteroid belt ---------- */
 const belt=new T.Group();belt.visible=showBelt;scene.add(belt);
 // Icosahedron vertices are duplicated per face, so the displacement is a hash of the position: shared corners move together.
 const rockGeometry=(detail,salt)=>{const g=new T.IcosahedronGeometry(1,detail),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
   const a=Math.sin(x*12.9898+y*78.233+z*37.719+salt)*43758.5453,b=Math.sin(x*4.1+y*9.7+z*6.3+salt*1.7)*24634.6345;
   const s=.7+(a-Math.floor(a))*.34+(b-Math.floor(b))*.24;p.setXYZ(i,x*s,y*s*.82,z*s*.94);}
  g.computeVertexNormals();return g;};
 const rockMaterial=new T.MeshStandardMaterial({color:0xffffff,roughness:1,metalness:.05,flatShading:true,emissive:0x1a130d,emissiveIntensity:.6});
 const per=Math.ceil(rocks/3),dummy=new T.Object3D(),tint=new T.Color();
 for(let v=0;v<3;v++){
  const mesh=new T.InstancedMesh(rockGeometry(1,v*17+3),rockMaterial,per);
  for(let i=0;i<per;i++){
   const angle=random()*Math.PI*2,radius=26.9+(random()+random()+random()-1.5)*1.7;
   dummy.position.set(Math.cos(angle)*radius,(random()-.5)*(1.1+Math.abs(radius-26.9)*.55),Math.sin(angle)*radius);
   dummy.rotation.set(random()*6.28,random()*6.28,random()*6.28);
   const s=.04+Math.pow(random(),3.4)*.24;dummy.scale.set(s*(.8+random()*.6),s*(.6+random()*.5),s*(.8+random()*.6));dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);
   const tone=.4+random()*.3;tint.setRGB(tone*(1+random()*.15),tone*(.92+random()*.1),tone*(.8+random()*.08));mesh.setColorAt(i,tint);
  }
  mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true;mesh.frustumCulled=false;belt.add(mesh);
 }
 {const n=mobile?900:2400,p=new Float32Array(n*3);
  for(let i=0;i<n;i++){const a=random()*Math.PI*2,r=26.9+(random()+random()+random()-1.5)*2.3;p.set([Math.cos(a)*r,(random()-.5)*(1.4+Math.abs(r-26.9)*.5),Math.sin(a)*r],i*3);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));
  belt.add(new T.Points(g,new T.PointsMaterial({size:dust,color:0xc8b49a,transparent:true,opacity:.62,depthWrite:false})));}

 /* ---------- rocks flying past the camera ---------- */
 const fly=new T.Group();scene.add(fly);
 const rockShapes=[rockGeometry(2,31),rockGeometry(2,57)];
 const flyMaterial=new T.MeshStandardMaterial({color:0xa89380,roughness:.95,metalness:.05,flatShading:true,emissive:0x2b1a10,emissiveIntensity:.8});
 const coneGeometry=new T.CylinderGeometry(0,1,1,14,1,true);coneGeometry.translate(0,.5,0); // base at y=0, tip at y=1
 const tailMaterial=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
  vertexShader:'varying float h;void main(){h=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying float h;void main(){float a=pow(clamp(1.-h,0.,1.),2.2);gl_FragColor=vec4(mix(vec3(1.,.42,.12),vec3(1.,.84,.58),a),a*.5);}'});
 const pool=Array.from({length:flybys},(_,i)=>{
  const group=new T.Group(),rock=new T.Mesh(rockShapes[i%2],flyMaterial),tail=new T.Mesh(coneGeometry,tailMaterial);
  group.add(tail,rock);group.visible=false;fly.add(group);
  return {group,rock,tail,age:0,duration:3,from:new T.Vector3(),to:new T.Vector3(),size:1,spin:new T.Vector3(),live:false};
 });
 const up=new T.Vector3(0,1,0),heading=new T.Vector3();
 let untilRock=1.6;
 function launch(item){
  const side=random()<.5?-1:1;
  item.from.set(side*(8+random()*30),(random()-.25)*22,-110);
  item.to.set(-side*(4+random()*18),(random()-.4)*16,-4-random()*3);
  item.size=.5+random()*.95;item.age=0;item.duration=2.3+random()*1.5;
  item.spin.set((random()-.5)*3,(random()-.5)*3,(random()-.5)*3);
  heading.copy(item.to).sub(item.from).normalize();
  item.group.quaternion.setFromUnitVectors(up,heading.negate()); // the tail trails behind the rock
  item.rock.scale.setScalar(item.size);item.tail.scale.set(item.size*1.3,item.size*11,item.size*1.3);
  item.live=true;item.group.visible=true;
 }

 /* ---------- hyperspace streaks (camera space) ---------- */
 const streaks=mobile?150:300,sx=new Float32Array(streaks),sy=new Float32Array(streaks),sz=new Float32Array(streaks),sp=new Float32Array(streaks*6);
 const reset=i=>{const a=random()*Math.PI*2,r=2.5+Math.pow(random(),.8)*26;sx[i]=Math.cos(a)*r;sy[i]=Math.sin(a)*r*.62;sz[i]=-6-random()*150;};
 for(let i=0;i<streaks;i++)reset(i);
 const warpGeometry=new T.BufferGeometry();warpGeometry.setAttribute('position',new T.BufferAttribute(sp,3));
 const warpMaterial=new T.LineBasicMaterial({color:0xbfe6ff,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false});
 const warp=new T.LineSegments(warpGeometry,warpMaterial);warp.frustumCulled=false;warp.visible=false;scene.add(warp);

 /* ---------- route through the planets ---------- */
 const segments=140,routePoints=routeIds.map(()=>new T.Vector3()),curve=new T.CatmullRomCurve3(routePoints,false,'catmullrom',.5);
 const routeGeometry=new T.BufferGeometry();routeGeometry.setAttribute('position',new T.BufferAttribute(new Float32Array(segments*3),3));
 const routeLine=new T.Line(routeGeometry,new T.LineBasicMaterial({color:0x72eaff,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));
 routeLine.frustumCulled=false;routeLine.visible=false;scene.add(routeLine);
 let routeAlpha=0;

 return {update(dt,orbitDt,enabled,paused,warpAmount,routeGoal){
  if(!paused)belt.rotation.y+=orbitDt*.0098;

  // rocks
  fly.visible=enabled&&flybys>0;
  if(fly.visible){
   fly.position.copy(camera.position);fly.quaternion.copy(camera.quaternion);
   if(!paused){
    untilRock-=dt;
    if(untilRock<=0){const free=pool.find(item=>!item.live);if(free)launch(free);untilRock=2.2+random()*3.4;}
    for(const item of pool){
     if(!item.live)continue;
     item.age+=dt;const t=item.age/item.duration;
     if(t>=1){item.live=false;item.group.visible=false;continue;}
     item.group.position.lerpVectors(item.from,item.to,t);
     item.rock.rotation.x+=item.spin.x*dt;item.rock.rotation.y+=item.spin.y*dt;item.rock.rotation.z+=item.spin.z*dt;
    }
   }
  }

  // streaks
  const amount=paused?0:warpAmount;
  if(amount>.01){
   warp.visible=true;warp.position.copy(camera.position);warp.quaternion.copy(camera.quaternion);warpMaterial.opacity=Math.min(1,amount*1.15)*.85;
   const speed=70+460*amount,length=6+104*amount;
   for(let i=0;i<streaks;i++){
    sz[i]+=dt*speed;if(sz[i]>-4)reset(i),sz[i]=-150-random()*20;
    const o=i*6;sp[o]=sx[i];sp[o+1]=sy[i];sp[o+2]=sz[i];sp[o+3]=sx[i];sp[o+4]=sy[i];sp[o+5]=sz[i]-length;
   }
   warpGeometry.attributes.position.needsUpdate=true;
  }else warp.visible=false;

  // route
  routeAlpha+=(routeGoal-routeAlpha)*Math.min(1,dt*3);
  if(routeAlpha>.01){
   routeIds.forEach((id,i)=>routePoints[i].copy(bodies[id].position));
   const pts=curve.getPoints(segments-1),pos=routeGeometry.attributes.position;
   for(let i=0;i<segments;i++)pos.setXYZ(i,pts[i].x,pts[i].y,pts[i].z);
   pos.needsUpdate=true;routeLine.material.opacity=routeAlpha*.75;routeLine.visible=true;
  }else routeLine.visible=false;
 }};
}
