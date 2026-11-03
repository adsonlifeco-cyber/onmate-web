/** Original ONMATE connected observatory, shared by the existing single renderer. */
import * as THREE from '../vendor/three.module.js';
import {createDock,SERVICE_WORLDS} from './orbital-dock.js';

export function createSolutionSystem({root,worlds,own,surface,textures}){
  const network=new THREE.Group();root.add(network);
  const core=new THREE.Group();network.add(core);
  const metal=surface(new THREE.MeshStandardMaterial({color:0xc3efff,emissive:0x145167,emissiveIntensity:.28,metalness:.62,roughness:.26}));
  const light=surface(new THREE.MeshBasicMaterial({color:0xa1f9ff,toneMapped:false}));
  const nucleus=new THREE.Mesh(own(new THREE.IcosahedronGeometry(.29,2)),light);core.add(nucleus);
  const ribbon=new THREE.Mesh(own(new THREE.TorusKnotGeometry(.43,.055,96,8,2,3)),metal);ribbon.rotation.set(.5,.3,.2);core.add(ribbon);
  const equator=new THREE.Mesh(own(new THREE.TorusGeometry(.69,.012,6,96)),light);equator.rotation.set(.9,.2,-.4);core.add(equator);
  const halo=document.createElement('canvas');halo.width=128;halo.height=128;
  const ctx=halo.getContext('2d'),gradient=ctx.createRadialGradient(64,64,0,64,64,64);
  gradient.addColorStop(0,'rgba(63,222,247,.65)');gradient.addColorStop(.25,'rgba(42,178,239,.25)');gradient.addColorStop(1,'rgba(13,87,180,0)');
  ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);
  const haloMap=new THREE.CanvasTexture(halo);textures.add(haloMap);
  const haloMaterial=surface(new THREE.SpriteMaterial({map:haloMap,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.65}));
  const coreGlow=new THREE.Sprite(haloMaterial);coreGlow.scale.set(3.2,3.2,1);core.add(coreGlow);
  const links=[],arcs=[];
  const palette=[0x7edaff,0xffb880,0x72f5dd,0xf1d49a,0x87bdff,0x86a5ff];
  let index=0;
  for(const [slug,{group,radius,globe}]of worlds){
    const color=palette[index],start=group.position.clone().normalize().multiplyScalar(.75),end=group.position.clone().multiplyScalar(1-radius/group.position.length());
    const middle=start.clone().lerp(end,.5);middle.z-=.6;
    const curve=new THREE.QuadraticBezierCurve3(start,middle,end);
    const material=surface(new THREE.LineBasicMaterial({color,transparent:true,opacity:.3,depthWrite:false}));
    const path=new THREE.Line(own(new THREE.BufferGeometry().setFromPoints(curve.getPoints(64))),material);network.add(path);
    const spark=new THREE.Mesh(own(new THREE.SphereGeometry(.027,8,6)),surface(new THREE.MeshBasicMaterial({color,toneMapped:false})));network.add(spark);
    links.push({slug,curve,material,spark,phase:index/6});
    const arcMaterial=surface(new THREE.MeshBasicMaterial({color,transparent:true,opacity:.42,depthWrite:false}));
    const arc=new THREE.Mesh(own(new THREE.TorusGeometry(radius*1.18,.009,5,96,Math.PI*1.52)),arcMaterial);
    arc.rotation.set(.4+index*.19,.2,index*.7);group.add(arc);arcs.push({slug,arc,material:arcMaterial,rotation:arc.rotation.clone()});
    if(slug==='ai-tu-dong-hoa'){
      const lattice=own(new THREE.IcosahedronGeometry(radius*1.014,1));
      const shell=new THREE.LineSegments(own(new THREE.EdgesGeometry(lattice)),surface(new THREE.LineBasicMaterial({color:0x80e8dc,transparent:true,opacity:.36})));
      globe.add(shell);shell.scale.setScalar(1/radius);
    }
    index++;
  }
  const orbit=new THREE.Group();orbit.rotation.set(1.05,-.2,-.22);network.add(orbit);
  for(const [r,opacity]of [[3.65,.16],[4.35,.07]]){
    const points=[];for(let i=0;i<=192;i++){const a=i/192*Math.PI*2;points.push(new THREE.Vector3(Math.cos(a)*r,Math.sin(a)*r,0));}
    orbit.add(new THREE.Line(own(new THREE.BufferGeometry().setFromPoints(points)),surface(new THREE.LineBasicMaterial({color:0x75c9ed,transparent:true,opacity,depthWrite:false}))));
  }
  const destinations=new Map();let current=null;
  return{
    get anchors(){return current?.anchors||[];},
    update(time,selected,hovered){
      const candidate=SERVICE_WORLDS[selected];
      const focus=worlds.has(candidate)?candidate:null;
      if(focus&&!destinations.has(selected)){
        const dock=createDock({kind:selected,own,surface});root.add(dock.group);destinations.set(selected,dock);
        dock.group.position.copy(worlds.get(focus).group.position);
      }
      current=focus?destinations.get(selected):null;
      destinations.forEach((dock,key)=>{dock.group.visible=key===selected;if(dock.group.visible)dock.update(time);});
      ribbon.rotation.y=.3+time*.08;equator.rotation.z=-.4+time*.04;
      core.visible=!focus;orbit.visible=!focus;
      for(const item of links){
        const bright=item.slug===hovered;
        item.material.opacity=focus?0:bright?.7:.24;item.spark.visible=!focus;
        item.spark.position.copy(item.curve.getPoint((time*.06+item.phase)%1));
      }
      for(const item of arcs){
        const active=item.slug===focus||item.slug===hovered;
        item.material.opacity=focus?0:active?.9:.36;
        item.arc.rotation.z=item.rotation.z+time*.025;
      }
    }
  };
}
