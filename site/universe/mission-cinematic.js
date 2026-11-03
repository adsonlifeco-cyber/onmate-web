/** Layered cinematic scene: a transparent ship on a shallow depth mesh above Earth.
 * Limited 3D pitch/yaw and parallax preserve the approved illustration, not 360-degree geometry.
 * It shares the existing renderer, lazy loading, pause and reduced-motion controls.
 */
import * as THREE from '../vendor/three.module.js';

export function createMissionOrbit({renderer,own,surface,textures,redraw}) {
  const group=new THREE.Group();
  let ready=false,disposed=false,timeOrigin=null,localTime=0,width=1440,height=720;
  let baseX=0,baseY=0,worldWidth=1,worldHeight=1,shipWidth=1,shipAspect=1672/941;
  const rotation=new THREE.Vector3(),position=new THREE.Vector3();
  const imageAspect=1672/941;
  const imageMat=surface(new THREE.ShaderMaterial({
    uniforms:{image:{value:null}},transparent:true,depthWrite:false,
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`uniform sampler2D image;varying vec2 vUv;
      void main(){vec3 color=texture2D(image,vUv).rgb;
      float alpha=smoothstep(0.,.035,vUv.x)*(1.-smoothstep(.83,1.,vUv.x));
      alpha*=smoothstep(0.,.13,vUv.y)*(1.-smoothstep(.92,1.,vUv.y));
      gl_FragColor=vec4(color,alpha);
      #include <colorspace_fragment>
      }`
  }));
  const image=new THREE.Mesh(own(new THREE.PlaneGeometry(1,1)),imageMat);image.renderOrder=0;group.add(image);
  // The surface has shallow real depth. Small rotations keep the baked perspective convincing.
  const shipGeometry=own(new THREE.PlaneGeometry(1,1,36,24));
  const vertices=shipGeometry.attributes.position;
  for(let i=0;i<vertices.count;i++){
    const x=vertices.getX(i),y=vertices.getY(i);
    vertices.setZ(i,.14*Math.exp(-((x-.04)**2*9+(y+.02)**2*16)));
  }
  shipGeometry.computeVertexNormals();
  const shipMat=surface(new THREE.MeshBasicMaterial({transparent:true,alphaTest:.015,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}));
  const ship=new THREE.Mesh(shipGeometry,shipMat);ship.renderOrder=2;group.add(ship);
  let seed=1824;const random=()=>{seed=seed*16807%2147483647;return(seed-1)/2147483646;};
  const positions=[],sizes=[],phases=[];
  for(let i=0;i<190;i++){positions.push((random()-.5)*65,(random()-.5)*30,-15-random()*10);sizes.push(.5+random());phases.push(random()*Math.PI*2);}
  const geometry=own(new THREE.BufferGeometry());
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('size',new THREE.Float32BufferAttribute(sizes,1));
  geometry.setAttribute('phase',new THREE.Float32BufferAttribute(phases,1));
  const starMat=surface(new THREE.ShaderMaterial({
    uniforms:{time:{value:0},pixelRatio:{value:Math.min(devicePixelRatio||1,1.5)}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:'uniform float time;uniform float pixelRatio;attribute float size;attribute float phase;varying float alpha;void main(){alpha=.12+.16*(.5+.5*sin(time*.35+phase));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size*pixelRatio*1.8;}',
    fragmentShader:'varying float alpha;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(.67,.79,.95,(1.-smoothstep(.05,.5,r))*alpha);}'
  }));
  const stars=new THREE.Points(geometry,starMat);group.add(stars);
  const loader=new THREE.TextureLoader();
  const suffix=matchMedia('(max-width:600px)').matches?'-mobile':'';
  const asset='/assets/onmate/mission-ship'+suffix+'.webp';
  const load=url=>new Promise((resolve,reject)=>loader.load(url,map=>{
    if(disposed){map.dispose();resolve(null);return;}map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());textures.add(map);resolve(map);
  },undefined,reject));
  Promise.all([load('/assets/onmate/mission-earth'+suffix+'.webp'),load(asset)]).then(([earthMap,shipMap])=>{
    if(disposed)return;imageMat.uniforms.image.value=earthMap;shipMat.map=shipMap;shipMat.needsUpdate=true;
    shipAspect=shipMap.image.width/shipMap.image.height;ready=true;api.layout(width,height);redraw();
  }).catch(()=>{});
  const api={
    group,
    get ready(){return ready;},
    layout(w,h){
      width=w;height=h;worldHeight=2*Math.tan(THREE.MathUtils.degToRad(37/2))*12;worldWidth=worldHeight*w/h;
      // The planet is further away; enlarge its world plane to compensate for camera distance.
      const imageWidth=worldWidth*(w<=600?1.65:.86)*1.2;
      image.scale.set(imageWidth,imageWidth/imageAspect,1);image.position.set(-worldWidth*(w<=600?.22:.14),0,-2.4);
      shipWidth=w<=600?worldWidth*.79:Math.min(worldWidth*.41,6.2);
      ship.scale.set(shipWidth,shipWidth/shipAspect,1);
      baseX=w<=600?-worldWidth*.035:-worldWidth*.255;baseY=w<=600?.1:.2;
      ship.position.set(baseX,baseY,.6);
    },
    update(time,aim,progress,moving){
      if(timeOrigin===null)timeOrigin=time;localTime=time-timeOrigin;
      const t=localTime;
      rotation.set(moving?Math.sin(t*.27)*.024-aim.y*.16:0,moving?Math.sin(t*.21)*.045+aim.x*.22:0,moving?Math.sin(t*.18)*.014+aim.x*.018:0);
      ship.rotation.set(rotation.x,rotation.y,rotation.z);
      position.set(baseX+(moving?Math.sin(t*.22)*.055+aim.x*.16:0),baseY+(moving?Math.sin(t*.38)*.075-aim.y*.12:0),.6+(moving?Math.sin(t*.29)*.08:0));
      ship.position.copy(position);
      image.rotation.z=moving?Math.sin(t*.045)*.003:0;
      image.position.x=-worldWidth*(width<=600?.22:.14)+(moving?-aim.x*.08:0);
      starMat.uniforms.time.value=t;stars.rotation.z=Math.sin(t*.025)*.002;
    },
    getStats(){return {missionReady:ready,missionCraft:'layered-depth-artwork',missionDesign:'reference-inspired-capital-ship',missionTime:Number(localTime.toFixed(3)),missionImage:asset,shipRotation:ship.rotation.toArray().slice(0,3),shipPosition:ship.position.toArray(),shipViewportFraction:shipWidth/worldWidth};},
    restore(){if(imageMat.uniforms.image.value)imageMat.uniforms.image.value.needsUpdate=true;if(shipMat.map)shipMat.map.needsUpdate=true;},
    dispose(){disposed=true;}
  };return api;
}
