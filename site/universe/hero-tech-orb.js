/** ONMATE / Aether. Original glass energy sphere with flowing optical filaments. */
import * as THREE from '../vendor/three.module.js';

export function createHeroOrbit({own,surface}) {
  const group=new THREE.Group(),system=new THREE.Group(),orb=new THREE.Group();
  group.add(system);system.add(orb);
  let disposed=false,orbTime=0;
  const sphere=own(new THREE.SphereGeometry(1,96,64));
  const mesh=(parent,geometry,material,scale=1)=>{const m=new THREE.Mesh(geometry,material);m.scale.setScalar(scale);parent.add(m);return m;};
  const vertex=`varying vec3 p;varying vec3 n;varying vec3 eye;
    void main(){p=position;vec4 w=modelMatrix*vec4(position,1.);n=normalize(mat3(modelMatrix)*normal);eye=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;

  // Optical depth, soft reflections and flowing interference lines are computed
  // on a continuous surface. No panels, seams or external texture downloads.
  const core=surface(new THREE.ShaderMaterial({uniforms:{time:{value:0}},vertexShader:vertex,
    fragmentShader:`uniform float time;varying vec3 p;varying vec3 n;varying vec3 eye;
      void main(){
        vec3 N=normalize(n),V=normalize(eye),P=normalize(p);
        float facing=max(0.,dot(N,V)),rim=pow(1.-facing,3.2);
        vec3 light=normalize(vec3(-.65,.9,1.2));
        float diffuse=max(0.,dot(N,light));
        float spec=pow(max(0.,dot(reflect(-light,N),V)),24.);
        float lower=pow(max(0.,dot(N,normalize(vec3(.35,-.8,.8)))),8.);
        float f=P.y*3.7+sin(P.x*3.6+P.z*2.1+time*.08)*.62+sin(P.z*4.2-P.x*2.4)*.24;
        float phase=f*16.;
        float line=pow(.5+.5*sin(phase),65.);
        float filament=pow(.5+.5*sin(phase*.23+.7),4.);
        float flow=.42+.58*pow(.5+.5*sin(P.x*4.-P.z*5.+time*.3),3.);
        float veil=smoothstep(-.45,.7,P.x+P.z*.45)*(.45+.55*filament);
        vec3 color=mix(vec3(.001,.005,.018),vec3(.003,.026,.052),diffuse*.8);
        color+=vec3(.008,.065,.12)*lower+vec3(.035,.12,.18)*rim;
        color+=vec3(.07,.44,.6)*line*veil*flow*.32;
        color+=vec3(.5,.76,.8)*spec*.2;
        // A broad reflected softbox makes the shell read as polished glass.
        float sheen=exp(-pow((dot(N,normalize(vec3(-.4,.8,.45)))-.93)*19.,2.));
        color+=vec3(.06,.2,.27)*sheen*.3;
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }));mesh(orb,sphere,core,2.24);

  // Fine optical threads float just above the glass in three sweeping families.
  const threadPositions=[],threadColors=[],packetPaths=[];
  const colorA=new THREE.Color(0x63e0e6),colorB=new THREE.Color(0x4e8de0);
  for(let band=0;band<2;band++){
    for(let lane=0;lane<6;lane++){
      const points=[];
      for(let j=0;j<=170;j++){
        const a=-Math.PI+j/170*Math.PI*2;
        const lat=(lane-2.5)*.026+(band-.5)*.9+Math.sin(a*2+band*.8)*.27;
        const r=2.27+Math.sin(j/170*Math.PI)*.025;
        const v=new THREE.Vector3(Math.cos(a)*Math.cos(lat),Math.sin(lat),Math.sin(a)*Math.cos(lat)).multiplyScalar(r);
        v.applyAxisAngle(new THREE.Vector3(0,0,1),-.4);points.push(v);
        if(j){threadPositions.push(...points[j-1].toArray(),...v.toArray());
          const c=colorA.clone().lerp(colorB,band*.65),fade=Math.pow(Math.sin(j/170*Math.PI),.6)*(.22+lane%3*.07);
          c.multiplyScalar(fade);threadColors.push(c.r,c.g,c.b,c.r,c.g,c.b);
        }
      }
      if(lane===3)packetPaths.push(new THREE.CatmullRomCurve3(points));
    }
  }
  const threadGeometry=own(new THREE.BufferGeometry());threadGeometry.setAttribute('position',new THREE.Float32BufferAttribute(threadPositions,3));threadGeometry.setAttribute('color',new THREE.Float32BufferAttribute(threadColors,3));
  orb.add(new THREE.LineSegments(threadGeometry,surface(new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.8,depthWrite:false,blending:THREE.AdditiveBlending}))));

  // Small, sparse data lights follow a spherical lattice, with the far side
  // correctly hidden by the opaque core rather than shining through the globe.
  const dots=[],dotSizes=[],phases=[];
  for(let row=1;row<70;row++){
    const lat=row/70*Math.PI,count=Math.floor(Math.sin(lat)*150);
    for(let j=0;j<count;j++){
      const a=j/count*Math.PI*2;
      if(Math.sin(a*3.+lat*5.)+Math.cos(a*5.-lat*3.)<.15)continue;
      dots.push(2.255*Math.sin(lat)*Math.cos(a),2.255*Math.cos(lat),2.255*Math.sin(lat)*Math.sin(a));
      dotSizes.push(.7+(row*13+j*7)%11/11);phases.push(a*2.+lat*3.);
    }
  }
  const dotGeo=own(new THREE.BufferGeometry());dotGeo.setAttribute('position',new THREE.Float32BufferAttribute(dots,3));dotGeo.setAttribute('size',new THREE.Float32BufferAttribute(dotSizes,1));dotGeo.setAttribute('phase',new THREE.Float32BufferAttribute(phases,1));
  const dotMat=surface(new THREE.ShaderMaterial({uniforms:{time:{value:0}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:'attribute float size;attribute float phase;uniform float time;varying float alpha;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);alpha=.16+.26*pow(.5+.5*sin(phase-time*.3),4.);gl_PointSize=clamp(size*17./-mv.z,1.,3.);gl_Position=projectionMatrix*mv;}',
    fragmentShader:'varying float alpha;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.23,.72,.85,smoothstep(.5,.08,d)*alpha);}'
  }));orb.add(new THREE.Points(dotGeo,dotMat));

  const glass=surface(new THREE.ShaderMaterial({vertexShader:vertex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    fragmentShader:`varying vec3 p;varying vec3 n;varying vec3 eye;void main(){vec3 N=normalize(n),V=normalize(eye);float edge=pow(1.-max(dot(N,V),0.),6.5);float light=.2+.8*max(0.,dot(N,normalize(vec3(-.6,.7,.5))));gl_FragColor=vec4(.25,.8,.92,edge*(.1+light*.3));}`
  }));mesh(system,sphere,glass,2.3);

  // One orbital plane, with separated luminous arcs and a single travelling light.
  const orbit=new THREE.Group();orbit.rotation.set(1.12,.18,-.33);system.add(orbit);
  const rail=surface(new THREE.MeshBasicMaterial({color:0x3f879d,transparent:true,opacity:.45}));
  mesh(orbit,own(new THREE.TorusGeometry(2.85,.008,5,240)),rail);
  const bright=surface(new THREE.MeshBasicMaterial({color:0x9eeff0,toneMapped:false}));
  const arc=mesh(orbit,own(new THREE.TorusGeometry(2.85,.014,6,90,Math.PI*.63)),bright);arc.rotation.z=.25;
  const dim=mesh(orbit,own(new THREE.TorusGeometry(2.85,.008,5,70,Math.PI*.38)),surface(new THREE.MeshBasicMaterial({color:0x598dd4,transparent:true,opacity:.85})));dim.rotation.z=3.2;
  const beacon=mesh(orbit,own(new THREE.SphereGeometry(.037,12,8)),bright);
  const packetGeo=own(new THREE.SphereGeometry(.017,8,6)),packets=new THREE.InstancedMesh(packetGeo,bright,packetPaths.length);orb.add(packets);
  const dummy=new THREE.Object3D();

  // A low-intensity halo is confined to the object, preserving headline contrast.
  const halo=mesh(system,own(new THREE.PlaneGeometry(7.2,7.2)),surface(new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 v;void main(){float r=length(v-.5)*2.;float a=exp(-pow((r-.64)*7.,2.));gl_FragColor=vec4(.015,.31,.46,a*.17*smoothstep(1.,.75,r));}'
  })));halo.position.z=-.5;

  let seed=167;const rand=()=>{seed=seed*16807%2147483647;return(seed-1)/2147483646;};
  const stars=[],sizes=[];
  for(let i=0;i<220;i++){stars.push((rand()-.5)*42,(rand()-.5)*26,-8-rand()*18);sizes.push(.4+rand()*.8);}
  const starsGeo=own(new THREE.BufferGeometry());starsGeo.setAttribute('position',new THREE.Float32BufferAttribute(stars,3));starsGeo.setAttribute('size',new THREE.Float32BufferAttribute(sizes,1));
  group.add(new THREE.Points(starsGeo,surface(new THREE.ShaderMaterial({transparent:true,depthWrite:false,
    vertexShader:'attribute float size;void main(){gl_PointSize=size*2.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'void main(){gl_FragColor=vec4(.65,.85,1.,smoothstep(.5,.07,length(gl_PointCoord-.5))*.45);}'
  }))));

  return {
    group,get ready(){return !disposed;},
    layout(width,height){
      const sh=2*Math.tan(THREE.MathUtils.degToRad(37/2))*12,sw=sh*width/height;
      if(width<=900&&height<=550){system.scale.setScalar(Math.min(sw*.87,sh*.88)/6.2);system.position.set(0,sh*.03,0);}
      else if(width<=600){system.scale.setScalar(.49);system.position.set(sw*.06,-sh*.215,0);}
      else if(width<=900){system.scale.setScalar(.6);system.position.set(sw*.15,-sh*.2,0);}
      else{system.scale.setScalar(Math.min(.97,sw*.47/6.2));system.position.set(sw*.235,sh*.025,0);}
    },
    update(time,aim,progress,moving){
      orbTime=time;orb.rotation.set(.12,.3+time*.027,-.12);
      core.uniforms.time.value=time;dotMat.uniforms.time.value=time;
      orbit.rotation.z=-.33+Math.sin(time*.1)*.035;
      const a=time*.12+.5;beacon.position.set(Math.cos(a)*2.85,Math.sin(a)*2.85,0);
      packetPaths.forEach((path,i)=>{dummy.position.copy(path.getPoint((time*.045+i*.3)%1));dummy.updateMatrix();packets.setMatrixAt(i,dummy.matrix);});packets.instanceMatrix.needsUpdate=true;
      system.rotation.y=moving?aim.x*.1:0;system.rotation.x=moving?aim.y*.06:0;system.position.z=moving?progress*.12:0;
    },
    getStats(){return {heroDesign:'aether-glass',heroDataPoints:dots.length/3,heroTime:Number(orbTime.toFixed(3))};},
    restore(){},dispose(){disposed=true;}
  };
}
