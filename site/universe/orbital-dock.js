/** Original ONMATE orbital architecture. Shared geometry for service destinations and interiors. */
import * as THREE from '../vendor/three.module.js';
import {mergeGeometries} from '../vendor/utils/BufferGeometryUtils.js';

export const SERVICE_WORLDS={
  'website-landing-page':'website-landing-page','quang-cao-da-kenh':'quang-cao-da-kenh',seo:'website-landing-page',
  'thuong-mai-dien-tu':'thuong-mai-dien-tu','social-media':'social-media','ai-tu-dong-hoa':'ai-tu-dong-hoa',
  'du-lieu-phan-tich':'du-lieu-phan-tich','tu-van-chien-luoc':'du-lieu-phan-tich',
  'dao-tao-digital-marketing':'social-media','crm-quan-ly-khach-hang':'ai-tu-dong-hoa'
};
export const SERVICE_TINTS={
  'website-landing-page':0x83dcff,'quang-cao-da-kenh':0xffbd8a,seo:0xb2e9ff,'thuong-mai-dien-tu':0xffdc9c,
  'social-media':0x89bcff,'ai-tu-dong-hoa':0x80f2d6,'du-lieu-phan-tich':0xaabaff,
  'tu-van-chien-luoc':0x9fd6ff,'dao-tao-digital-marketing':0x98dfec,'crm-quan-ly-khach-hang':0x85efd8
};

export function createDock({kind='website-landing-page',own,surface}){
  const group=new THREE.Group(),station=new THREE.Group();group.add(station);
  const color=SERVICE_TINTS[kind]||0x8edfff;
  const silver=surface(new THREE.MeshStandardMaterial({color:0xd5e7f2,metalness:.56,roughness:.28}));
  const white=surface(new THREE.MeshStandardMaterial({color:0xecf5f9,metalness:.18,roughness:.34}));
  const ink=surface(new THREE.MeshStandardMaterial({color:0x0c2842,metalness:.5,roughness:.27}));
  const blue=surface(new THREE.MeshStandardMaterial({color:0x23639c,emissive:0x09294e,metalness:.5,roughness:.22}));
  const glow=surface(new THREE.MeshBasicMaterial({color,toneMapped:false}));
  const crystal=surface(new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.18,metalness:.4,roughness:.22}));
  const lines=surface(new THREE.LineBasicMaterial({color,transparent:true,opacity:.32}));
  const box=own(new THREE.BoxGeometry(1,1,1)),sphere=own(new THREE.SphereGeometry(1,20,12));
  function mesh(parent,geometry,material,position=[0,0,0],scale=[1,1,1]){const m=new THREE.Mesh(geometry,material);m.position.set(...position);m.scale.set(...scale);parent.add(m);return m;}
  const block=(p,m,pos,size)=>mesh(p,box,m,pos,size);
  const ball=(p,m,pos,r)=>mesh(p,sphere,m,pos,[r,r,r]);
  const ring=new THREE.Group();ring.rotation.set(.78,-.24,-.32);station.add(ring);
  mesh(ring,own(new THREE.TorusGeometry(1.62,.046,8,128)),silver);
  mesh(ring,own(new THREE.TorusGeometry(1.68,.012,6,128)),glow);
  mesh(ring,own(new THREE.TorusGeometry(1.56,.015,6,128)),ink);
  const ribs=new THREE.InstancedMesh(box,silver,48),windows=new THREE.InstancedMesh(box,blue,48),dummy=new THREE.Object3D();ring.add(ribs,windows);
  for(let i=0;i<48;i++){
    const a=i/48*Math.PI*2;dummy.position.set(Math.cos(a)*1.62,Math.sin(a)*1.62,0);dummy.rotation.set(0,0,a);dummy.scale.set(.14,.024,.095);dummy.updateMatrix();ribs.setMatrixAt(i,dummy.matrix);
    dummy.position.z=.047;dummy.scale.set(.045,.085,.014);dummy.updateMatrix();windows.setMatrixAt(i,dummy.matrix);
  }
  const farRing=new THREE.Line(own(new THREE.BufferGeometry().setFromPoints(Array.from({length:161},(_,i)=>new THREE.Vector3(Math.cos(i/160*Math.PI*2)*2.13,Math.sin(i/160*Math.PI*2)*2.13,0)))),lines);farRing.rotation.set(.55,.35,.3);station.add(farRing);

  function solar(parent){
    const body=mesh(parent,own(new THREE.CylinderGeometry(.19,.19,.34,8)),silver,[0,0,0]);body.rotation.x=Math.PI/2;
    block(parent,ink,[0,0,.18],[.23,.2,.025]);block(parent,silver,[0,0,0],[1.34,.035,.04]);
    for(const side of [-1,1]){
      block(parent,ink,[side*.5,0,0],[.5,.38,.035]);
      for(let row=0;row<3;row++)for(let col=0;col<4;col++)block(parent,blue,[side*.5+(col-1.5)*.116,(row-1)*.115,.026],[.106,.104,.012]);
    }
    const dishSurface=surface(new THREE.MeshStandardMaterial({color:0xdceaf3,side:THREE.DoubleSide,metalness:.42,roughness:.3}));
    const dish=mesh(parent,own(new THREE.LatheGeometry(Array.from({length:13},(_,i)=>{const r=i/12*.28;return new THREE.Vector2(r,r*r*2.2);}),32)),dishSurface,[0,.21,.28]);dish.rotation.set(-Math.PI/2+.3,.2,0);
    block(parent,silver,[0,.21,.4],[.015,.015,.27]);ball(parent,glow,[0,.21,.55],.03);
  }
  function screen(parent,index){
    block(parent,silver,[0,0,0],[.82,.58,.075]);block(parent,ink,[0,-.015,.048],[.75,.47,.018]);
    for(let i=0;i<3;i++)ball(parent,i===0?glow:blue,[-.31+i*.06,.24,.046],.015);
    if(index%2===0){block(parent,glow,[-.17,.07,.063],[.3,.12,.02]);for(let i=0;i<3;i++)block(parent,white,[-.13,-.06-i*.065,.061],[.38-i*.08,.018,.012]);block(parent,blue,[.23,-.03,.061],[.18,.3,.025]);}
    else for(let i=0;i<4;i++)block(parent,i===3?glow:blue,[-.24+i*.16,-.12+i*.055,.07],[.085,.12+i*.11,.035]);
    block(parent,silver,[0,-.37,0],[.035,.18,.035]);block(parent,ink,[0,-.46,0],[.46,.04,.23]);
  }
  function server(parent,index){
    for(let i=0;i<3;i++){const y=i*.16-.16;block(parent,silver,[0,y,0],[.55,.12,.4]);block(parent,ink,[0,y,.211],[.48,.07,.022]);block(parent,glow,[-.15,y,.23],[.055,.017,.014]);for(let j=0;j<3;j++)block(parent,blue,[.03+j*.06,y,.23],[.025,.04,.016]);}
    if(index===1)ball(parent,glow,[0,.34,0],.09);
  }
  function processor(parent){
    block(parent,silver,[0,0,0],[.62,.62,.12]);block(parent,ink,[0,0,.09],[.48,.48,.1]);
    mesh(parent,own(new THREE.IcosahedronGeometry(.2,0)),crystal,[0,0,.2]);
    for(let i=0;i<6;i++)for(const side of [-1,1]){block(parent,silver,[side*.38,(i-2.5)*.095,0],[.13,.022,.025]);block(parent,silver,[(i-2.5)*.095,side*.38,0],[.022,.13,.025]);}
  }
  function cargo(parent,index){
    for(let i=0;i<3;i++){const x=(i-1)*.29,y=i===1?.14:-.13;block(parent,white,[x,y,0],[.27,.27,.3]);block(parent,glow,[x,y,.155],[.04,.27,.015]);block(parent,ink,[x-.045,y+.045,.16],[.075,.018,.016]);}
  }
  function constellation(parent){
    ball(parent,glow,[0,0,0],.15);for(let i=0;i<4;i++){const a=i*Math.PI/2+.3,pos=new THREE.Vector3(Math.cos(a)*.38,Math.sin(a)*.38,.04);ball(parent,white,pos.toArray(),.09);parent.add(new THREE.Line(own(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),pos])),lines));}
  }
  const builders={'website-landing-page':screen,seo:screen,'quang-cao-da-kenh':solar,'social-media':solar,'ai-tu-dong-hoa':processor,'du-lieu-phan-tich':server,'tu-van-chien-luoc':constellation,'thuong-mai-dien-tu':cargo,'dao-tao-digital-marketing':screen,'crm-quan-ly-khach-hang':constellation};
  const anchors=[],pods=[];
  [[-1.58,.57,.65],[1.48,.7,-.2],[.4,-1.27,1.02]].forEach((pos,i)=>{
    const pod=new THREE.Group();pod.position.set(...pos);pod.scale.setScalar(.85);pod.rotation.set(-.2,i===0?.38:-.4,i===0?.08:-.08);station.add(pod);(builders[kind]||screen)(pod,i);
    const foot=new THREE.Mesh(own(new THREE.CylinderGeometry(.51,.57,.06,48)),ink);foot.rotation.x=Math.PI/2;foot.position.z=-.29;pod.add(foot);
    const rim=new THREE.Mesh(own(new THREE.TorusGeometry(.53,.014,6,48)),glow);rim.position.z=-.25;pod.add(rim);
    const start=new THREE.Vector3(...pos).normalize().multiplyScalar(.9),end=new THREE.Vector3(...pos),mid=start.clone().lerp(end,.5);mid.z+=.2;
    const curve=new THREE.QuadraticBezierCurve3(start,mid,end);station.add(new THREE.Line(own(new THREE.BufferGeometry().setFromPoints(curve.getPoints(32))),lines));
    const anchor=new THREE.Object3D();anchor.position.set(0,-.66,.08);pod.add(anchor);anchors.push(anchor);pods.push({pod,y:pos[1]});
  });
  // Batch static parts by surface; each station keeps its independent orbit motion.
  for(const {pod}of pods){
    const batches=new Map();
    for(const child of [...pod.children]){
      if(!child.isMesh||child.isInstancedMesh)continue;child.updateMatrix();
      const geo=child.geometry.index?child.geometry.toNonIndexed():child.geometry.clone();geo.applyMatrix4(child.matrix);
      const list=batches.get(child.material)||[];list.push(geo);batches.set(child.material,list);pod.remove(child);
    }
    for(const[material,parts]of batches){const geometry=own(mergeGeometries(parts,false));parts.forEach(g=>g.dispose());pod.add(new THREE.Mesh(geometry,material));}
  }
  return {group,anchors,update(time){ring.rotation.z=-.32+time*.012;pods.forEach(({pod,y},i)=>{pod.position.y=y+Math.sin(time*.35+i*2)*.035;});}};
}
