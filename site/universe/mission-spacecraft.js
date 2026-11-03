/** ONMATE Explorer: original smooth-hull spacecraft, in local +Y flight direction. */
import * as THREE from '../vendor/three.module.js';
import { mergeGeometries } from '../vendor/utils/BufferGeometryUtils.js';

export function createMissionSpacecraft({renderer,own,surface,textures}) {
  const group=new THREE.Group(),structure=new THREE.Group();group.add(structure);
  group.name='ONMATE Explorer spacecraft';
  const engines=[],reflective=[];
  const mesh=(parent,geometry,material,position=[0,0,0],scale=[1,1,1])=>{
    const object=new THREE.Mesh(geometry,material);object.position.set(...position);object.scale.set(...scale);parent.add(object);return object;
  };
  const texture=(w,h,paint)=>{
    const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);
    const map=new THREE.CanvasTexture(c);textures.add(map);return map;
  };
  const reflection=texture(1024,512,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8ca9b9');g.addColorStop(.28,'#1d3548');g.addColorStop(.48,'#071422');g.addColorStop(.52,'#71a8c5');g.addColorStop(1,'#163c60');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.fillStyle='#eef8fc';c.fillRect(100,40,230,140);c.fillStyle='#8cc1df';c.fillRect(600,70,90,320);
    const glow=c.createRadialGradient(840,160,3,840,160,110);glow.addColorStop(0,'#fff5dc');glow.addColorStop(1,'#fff5dc00');c.fillStyle=glow;c.fillRect(0,0,w,h);
  });reflection.colorSpace=THREE.SRGBColorSpace;reflection.mapping=THREE.EquirectangularReflectionMapping;
  const makeEnvironment=()=>{const p=new THREE.PMREMGenerator(renderer),e=p.fromEquirectangular(reflection);p.dispose();return e;};
  let environment=makeEnvironment();
  const material=options=>{const m=surface(new THREE.MeshStandardMaterial({envMap:environment.texture,...options}));reflective.push(m);return m;};
  const silver=material({color:0xb8c9d2,metalness:.72,roughness:.29,envMapIntensity:1.1});
  const porcelain=material({color:0xe1e8e9,metalness:.36,roughness:.34,envMapIntensity:.9});
  const graphite=material({color:0x142530,metalness:.7,roughness:.4});
  const recess=material({color:0x07151f,metalness:.52,roughness:.52});
  const titanium=material({color:0x486477,metalness:.83,roughness:.27});
  const glass=surface(new THREE.MeshPhysicalMaterial({color:0x082c3d,metalness:.86,roughness:.13,clearcoat:1,clearcoatRoughness:.09,envMap:environment.texture,envMapIntensity:1.65}));reflective.push(glass);
  const light=surface(new THREE.MeshBasicMaterial({color:0x6ce3ef,toneMapped:false}));
  const warmLight=surface(new THREE.MeshBasicMaterial({color:0xf6b376,toneMapped:false}));

  // A continuously lofted hull, rather than a collection of primitive blocks.
  // Sections: [half width, longitudinal Y, half height].
  function loft(sections,mat,{offset=0,from=0,arc=Math.PI*2,steps=64,sides=40,power=.85,tStart=0,tEnd=1}={}){
    const curve=new THREE.CatmullRomCurve3(sections.map(p=>new THREE.Vector3(...p))),positions=[],uv=[],indices=[];
    for(let j=0;j<=steps;j++){
      const p=curve.getPoint(tStart+(tEnd-tStart)*j/steps);
      for(let i=0;i<=sides;i++){
        const a=from+i/sides*arc,c=Math.cos(a),s=Math.sin(a);
        positions.push(Math.sign(c)*Math.pow(Math.abs(c),power)*Math.max(.001,p.x),p.y,offset+Math.sign(s)*Math.pow(Math.abs(s),power)*Math.max(.001,p.z));uv.push(i/sides,j/steps);
        if(j<steps&&i<sides){const a=j*(sides+1)+i,b=a+sides+1;indices.push(a,a+1,b,b,a+1,b+1);}
      }
    }
    const geometry=own(new THREE.BufferGeometry());geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geometry.setIndex(indices);geometry.computeVertexNormals();
    return mesh(structure,geometry,mat);
  }
  function panel(points,depth,mat,z=0,bevel=.028){
    const shape=new THREE.Shape(points.map(p=>new THREE.Vector2(...p)));
    const geometry=own(new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSegments:2,bevelSize:bevel,bevelThickness:bevel,steps:1,curveSegments:4}));
    return mesh(structure,geometry,mat,[0,0,z]);
  }
  function line(points,radius,mat){
    const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
    return mesh(structure,own(new THREE.TubeGeometry(curve,Math.max(10,points.length*8),radius,6,false)),mat);
  }
  const hullSections=[[.015,2.85,.015],[.18,2.5,.12],[.35,1.95,.23],[.54,1.2,.34],[.67,.25,.38],[.68,-.7,.35],[.54,-1.65,.25],[.39,-2.05,.18]];
  loft(hullSections,porcelain,{from:0,arc:Math.PI,sides:24,tStart:.13});
  loft(hullSections,graphite,{from:0,arc:Math.PI,sides:24,tEnd:.13,steps:16});
  loft(hullSections,graphite,{from:Math.PI,arc:Math.PI,sides:24});
  const canopySections=[[.012,2.02,.015],[.18,1.72,.14],[.3,1.25,.22],[.33,.77,.23],[.25,.35,.13],[.09,.2,.02]];
  loft(canopySections,glass,{offset:.267,from:0,arc:Math.PI,steps:36,sides:28});
  line([[-.27,.39,.39],[-.31,.78,.43],[-.29,1.18,.43],[-.19,1.66,.38]],.011,silver);
  line([[.27,.39,.39],[.31,.78,.43],[.29,1.18,.43],[.19,1.66,.38]],.011,silver);
  line([[-.28,.6,.42],[0,.55,.51],[.28,.6,.42]],.013,titanium);
  // Cockpit reflection accent is subtle and broken up by the actual curved glass.
  line([[-.12,1.78,.385],[-.2,1.52,.455],[-.24,1.22,.477]],.007,light);

  for(const side of [-1,1]){
    const wing=points=>points.map(([x,y])=>[x*side,y]);
    panel(wing([[.45,.68],[.77,.32],[2.54,-1.44],[2.72,-1.91],[2.42,-2.04],[.61,-1.74]]),.1,silver,-.11,.035);
    panel(wing([[.68,.2],[.91,.04],[2.26,-1.46],[2.36,-1.76],[.81,-1.56]]),.026,porcelain,.035,.012);
    panel(wing([[1.05,-.41],[2.28,-1.58],[1.49,-1.48],[.88,-.96]]),.015,graphite,.075,.008);
    panel(wing([[2.4,-1.66],[2.65,-1.92],[2.42,-1.98],[2.14,-1.76]]),.03,titanium,.035,.012);
    // Clean engraved panel breaks and narrow navigation lights.
    line([[side*.85,.1,.105],[side*1.5,-.64,.105],[side*2.4,-1.58,.035]],.009,titanium);
    line([[side*1.5,-1.62,.075],[side*2.25,-1.8,.075],[side*2.45,-1.9,.07]],.012,light);
    line([[side*.7,-.9,.11],[side*1.2,-1.14,.11],[side*1.55,-1.46,.11]],.007,titanium);
    // Dorsal stabilizers are thin, swept surfaces with a dark inset.
    const fin=panel([[side*.35,-.85],[side*.65,-1.78],[side*.65,-2.05],[side*.35,-1.89]],.05,silver,0,.015);
    fin.rotation.y=-side*1.12;fin.position.set(side*.32,0,.24);
    // Each aft nacelle is one smooth shell with an inset nozzle.
    const nacelle=loft([[.005,-.44,.005],[.13,-.56,.13],[.26,-.85,.22],[.29,-1.45,.25],[.25,-2.02,.23],[.21,-2.17,.2]],silver,{steps:40,sides:32,offset:0});nacelle.position.set(side*.98,0,.03);
    const ring=mesh(structure,own(new THREE.TorusGeometry(.205,.045,10,48)),titanium,[side*.98,-2.17,.03]);ring.rotation.x=Math.PI/2;
    const inner=mesh(structure,own(new THREE.CircleGeometry(.185,40)),recess,[side*.98,-2.195,.03]);inner.rotation.x=Math.PI/2;
    const core=mesh(structure,own(new THREE.CircleGeometry(.125,40)),light,[side*.98,-2.201,.03]);core.rotation.x=Math.PI/2;
    for(let n=0;n<10;n++){
      const a=n/10*Math.PI*2;
      line([[side*.98+Math.cos(a)*.225,-2.14,.03+Math.sin(a)*.225],[side*.98+Math.cos(a)*.24,-1.94,.03+Math.sin(a)*.24]],.012,graphite);
    }
    line([[side*.98,-.92,.278],[side*.98,-1.65,.286],[side*.98,-1.88,.25]],.016,light);
    const marker=mesh(structure,own(new THREE.SphereGeometry(.03,12,8)),side===-1?warmLight:light,[side*2.57,-1.87,.09]);
  }
  // Flush rear deck and small vents give the hull a human-scale finish.
  panel([[-.24,.06],[.24,.06],[.4,-1.48],[-.4,-1.48]],.035,titanium,.34,.018);
  for(let i=0;i<8;i++)panel([[-.19,-.25-i*.12],[.19,-.25-i*.12],[.19,-.29-i*.12],[-.19,-.29-i*.12]],.008,recess,.393,.004);
  line([[0,-1.45,.42],[0,-1.68,.37],[0,-1.93,.26]],.016,light);
  const wordmark=texture(768,128,(c,w,h)=>{
    c.fillStyle='#d8e3e7';c.fillRect(0,0,w,h);c.fillStyle='#234252';c.font='600 63px Arial';c.textAlign='center';c.fillText('O N M A T E',w/2,75);
    c.fillStyle='#408797';c.fillRect(160,100,448,3);
  });wordmark.colorSpace=THREE.SRGBColorSpace;
  mesh(structure,own(new THREE.PlaneGeometry(.7,.117)),surface(new THREE.MeshStandardMaterial({map:wordmark,metalness:.3,roughness:.5})),[0,-1.68,.285]);
  const badge=texture(256,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#254554';c.font='bold 46px Arial';c.fillText('OM—02',18,74);});badge.colorSpace=THREE.SRGBColorSpace;
  const decalMat=surface(new THREE.MeshStandardMaterial({map:badge,transparent:true,depthWrite:false,roughness:.5}));
  for(const side of [-1,1]){
    const decal=mesh(structure,own(new THREE.PlaneGeometry(.45,.225)),decalMat,[side*1.56,-1.28,.11]);decal.rotation.z=side*.55;
  }

  // Batch every static surface by material to keep the scene inexpensive.
  structure.updateMatrixWorld(true);
  const buckets=new Map();
  for(const object of [...structure.children]){
    object.updateMatrix();const geo=(object.geometry.index?object.geometry.toNonIndexed():object.geometry.clone()).applyMatrix4(object.matrix);
    const list=buckets.get(object.material)||[];list.push(geo);buckets.set(object.material,list);structure.remove(object);
  }
  for(const [mat,geometries]of buckets){const merged=mergeGeometries(geometries,false);geometries.forEach(g=>g.dispose());if(merged)mesh(structure,own(merged),mat);}

  // Ion exhaust: soft tapered volume and a bright core, no opaque cartoon flame.
  const exhaustMat=surface(new THREE.ShaderMaterial({
    uniforms:{pulse:{value:1}},transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`uniform float pulse;varying vec2 vUv;void main(){float y=vUv.y;float width=mix(.02,.46,pow(y,.55));float edge=smoothstep(width,0.,abs(vUv.x-.5));float alpha=edge*pow(y,1.7)*.6*pulse;vec3 color=mix(vec3(.08,.42,1.),vec3(.7,.97,1.),pow(y,4.));gl_FragColor=vec4(color,alpha);}`
  }));
  const glow=texture(128,128,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'#e0ffff');g.addColorStop(.12,'#90efffdd');g.addColorStop(.35,'#3dbaff66');g.addColorStop(1,'#1c86ff00');c.fillStyle=g;c.fillRect(0,0,w,h);});glow.colorSpace=THREE.SRGBColorSpace;
  for(const side of [-1,1]){
    const engine=new THREE.Group();engine.position.set(side*.98,-2.19,.03);group.add(engine);engines.push(engine);
    for(const angle of [0,Math.PI/2]){
      const plume=mesh(engine,own(new THREE.PlaneGeometry(.46,1.6)),exhaustMat,[0,-.8,0]);plume.rotation.y=angle;
    }
    const flare=new THREE.Sprite(surface(new THREE.SpriteMaterial({map:glow,color:0x80dfff,transparent:true,opacity:.8,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false})));
    flare.scale.set(.8,.8,1);engine.add(flare);
  }
  return {
    group,
    update(time){
      exhaustMat.uniforms.pulse.value=.93+Math.sin(time*3.2)*.045+Math.sin(time*7.1)*.018;
      engines.forEach((e,i)=>{e.scale.y=1+Math.sin(time*2.2+i)*.035;});
    },
    restore(){environment.dispose();environment=makeEnvironment();reflective.forEach(m=>{m.envMap=environment.texture;m.needsUpdate=true;});},
    dispose(){environment.dispose();}
  };
}
