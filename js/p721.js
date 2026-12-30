// ===== p721 (v722) : le rendu des voyages (train, car), plus photographique =====
// « mais le rendu, la texture n'a pas changé — évoluer, plus photographique » (28/12). Jusqu'ici : couleurs brutes sans courbe de
// film, aucune ombre portée, un ciel d'une seule couleur, une mer faite d'un aplat bleu à tirets blancs, des textures qui se brouillent
// dès qu'on les regarde de biais. Ce module change la lumière et les matières, pas la géométrie :
//  · une courbe de film (ACES) et l'exposition, comme un appareil photo ;
//  · le soleil porte des ombres douces (train, bâtiments, arbres, personnages) ;
//  · un vrai ciel : dégradé de l'horizon au zénith, disque et halo du soleil, nuages ;
//  · une vraie mer : houle, reflets du ciel selon l'angle (Fresnel), éclat du soleil, eau plus claire sur les hauts-fonds ;
//  · des textures nettes en vue rasante (filtrage anisotrope).
// Limite dite au joueur : cela reste un rendu calculé ; pas des photos.
const RENDU721={ok:0,ombres:0,tex:0},TEX721=new WeakSet();
function ciel721(sc){const T=THREE,m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,fog:false,uniforms:{uH:{value:new T.Color(0x9cc4e0)},uS:{value:new T.Vector3(.5,.75,.25).normalize()},uT:{value:0}},
  vertexShader:'varying vec3 vD;void main(){vD=normalize(position);vec4 p=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*p;gl_Position.z=gl_Position.w*0.9999;}',
  fragmentShader:`varying vec3 vD;uniform vec3 uH;uniform vec3 uS;uniform float uT;
   float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
   float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+vec2(7.1,3.3);a*=.5;}return s;}
   void main(){vec3 d=normalize(vD);float y=max(d.y,0.0);
    vec3 zen=mix(uH,vec3(0.16,0.36,0.72),0.78);vec3 col=mix(uH*1.04,zen,pow(y,0.55));
    float sd=max(dot(d,uS),0.0);col+=vec3(1.0,0.86,0.62)*(pow(sd,900.0)*4.0+pow(sd,24.0)*0.22+pow(sd,4.0)*0.07);
    if(d.y>0.015){vec2 q=d.xz/(d.y+0.12)*1.15+vec2(uT*0.006,uT*0.002);float c=fbm(q)*0.62+fbm(q*2.7+3.1)*0.38;float k=smoothstep(0.50,0.80,c)*smoothstep(0.015,0.16,d.y);
     float lum=0.80+0.34*fbm(q*1.7+uS.xz*2.0);vec3 nu=mix(vec3(0.70,0.74,0.80),vec3(1.0,0.985,0.96),lum)*mix(vec3(1.0),uH*1.25,0.28);col=mix(col,nu,k*0.92);}
    col=mix(col,uH,smoothstep(0.07,0.0,d.y));gl_FragColor=vec4(col,1.0);}`});
 const o=new T.Mesh(new T.SphereGeometry(400,32,16),m);o.frustumCulled=false;o.renderOrder=-50;o.userData.ciel721=1;sc.add(o);return o}
function mer721(mer,sc){const T=THREE,tx=mer.material.map,U=T.UniformsUtils.merge([T.UniformsLib.fog,{uT:{value:0},uD:{value:0},uH:{value:new T.Color(0x9cc4e0)},uS:{value:new T.Vector3(.5,.75,.25).normalize()},uCam:{value:new T.Vector3()}}]);
 const m=new T.ShaderMaterial({uniforms:U,fog:true,
  vertexShader:'varying vec3 vW;\n#include <fog_pars_vertex>\nvoid main(){vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
  fragmentShader:`varying vec3 vW;uniform float uT;uniform float uD;uniform vec3 uH;uniform vec3 uS;uniform vec3 uCam;
   #include <common>
   #include <fog_pars_fragment>
   float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
   float haut(vec2 p){float t=uT;float s=0.0;s+=sin(p.x*0.11+p.y*0.05+t*0.9)*0.50;s+=sin(p.x*0.23-p.y*0.17+t*1.3)*0.26;s+=sin(-p.x*0.07+p.y*0.31+t*1.1)*0.22;
    s+=(n(p*0.55+vec2(t*0.35,t*0.21))-0.5)*0.55;s+=(n(p*1.9-vec2(t*0.5,t*0.3))-0.5)*0.22;return s;}
   void main(){vec2 p=vec2(vW.x,vW.z-uD);float e=0.35;float h0=haut(p),hx=haut(p+vec2(e,0.0)),hz=haut(p+vec2(0.0,e));
    float dist=length(vW-uCam);float att=1.0/(1.0+dist*0.012);vec3 N=normalize(vec3(-(hx-h0)/e*0.55*att,1.0,-(hz-h0)/e*0.55*att));
    vec3 V=normalize(uCam-vW);float F=0.03+0.97*pow(1.0-max(dot(N,V),0.0),5.0);
    vec3 R=reflect(-V,N);R.y=abs(R.y);vec3 zen=mix(uH,vec3(0.16,0.36,0.72),0.78);vec3 cielR=mix(uH*1.04,zen,pow(max(R.y,0.0),0.55));
    float fond=smoothstep(0.0,60.0,vW.x-6.0);/* les hauts-fonds près du rivage : eau turquoise, puis le bleu profond du large */
    vec3 eau=mix(vec3(0.10,0.42,0.46),vec3(0.015,0.12,0.26),fond);eau+=vec3(0.02,0.07,0.06)*max(h0,0.0);
    vec3 col=mix(eau,cielR,clamp(F,0.0,1.0)*0.85);
    float sp=pow(max(dot(R,uS),0.0),260.0);col+=vec3(1.0,0.92,0.76)*sp*2.2;col+=vec3(1.0,0.95,0.85)*pow(max(dot(R,uS),0.0),18.0)*0.10;
    float ec=smoothstep(0.80,0.98,h0*0.85+n(p*2.6+uT*0.25)*0.5)*(1.0-fond)*0.28;col=mix(col,vec3(0.90,0.94,0.95),ec);
    gl_FragColor=vec4(col,1.0);
    #include <fog_fragment>
   }`});
 m.userData.tx721=tx;mer.material=m;mer.userData.mer721=1;return m}
function rendu721(r,sc,cam){const T=THREE;if(!sc.userData.r721){sc.userData.r721={t0:performance.now(),n:0};const S=sc.userData.r721;
   try{r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.32;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap}catch(e){}
   S.car=!!(sc.userData.car721);sc.traverse(o=>{if(o.isDirectionalLight&&!S.so){S.so=o}if(o.isHemisphereLight)S.hm=o;if(o.isMesh&&o.geometry&&o.geometry.type==='PlaneGeometry'&&o.geometry.parameters.width===800&&!S.mer)S.mer=o});
   if(S.so){const l=S.so;l.castShadow=true;l.shadow.mapSize.set(2048,2048);const c=l.shadow.camera;c.left=-46;c.right=46;c.top=46;c.bottom=-46;c.near=5;c.far=190;c.updateProjectionMatrix();l.shadow.bias=-.0007;l.shadow.normalBias=.06;l.shadow.radius=3;l.intensity=1.55;l.color.set(0xfff1dc);S.dir=l.position.clone().normalize()}
   if(S.hm){S.hm.intensity=.62;S.hm.color.set(0xcfe2ff);S.hm.groundColor.set(0x7a6a52)}
   try{S.ciel=ciel721(sc)}catch(e){RENDU721.errC=String(e.message)}try{if(S.mer&&S.mer.visible)S.merM=mer721(S.mer,sc)}catch(e){RENDU721.errM=String(e.message)}
   try{S.an=r.capabilities.getMaxAnisotropy()}catch(e){S.an=4}RENDU721.ok++}
 const S=sc.userData.r721,t=(performance.now()-S.t0)/1000,h=sc.background&&sc.background.isColor?sc.background:null;
 if(S.ciel){S.ciel.position.copy(cam.getWorldPosition(S.v||(S.v=new T.Vector3())));const u=S.ciel.material.uniforms;if(h)u.uH.value.copy(h);u.uT.value=t;if(S.dir)u.uS.value.copy(S.dir)}
 {const tx=S.merM?S.merM.userData.tx721:(S.mer&&S.mer.material&&S.mer.material.map);if(tx&&S.fond){const D=-tx.offset.y*800;S.fondM.map.offset.y=(D/1600*100)%1;S.croupes.children.forEach(c=>{let z=c.userData.z0+D;z=((z+760)%1456+1456)%1456-760;c.position.z=z})}}
 if(S.merM){const u=S.merM.uniforms,tx=S.merM.userData.tx721;u.uT.value=t;if(tx)u.uD.value=-tx.offset.y*800;if(h)u.uH.value.copy(h);if(S.dir)u.uS.value.copy(S.dir);cam.getWorldPosition(u.uCam.value)}
 // toutes les 30 images : ce qui vient d'arriver dans la scène porte et reçoit les ombres ; ses textures sont filtrées en vue rasante
 const maint=performance.now(),tour=!S.tp||maint-S.tp>400;if(tour)S.tp=maint;S.n++;if(tour){try{touffes721(sc)}catch(e){}}if(tour){sc.traverse(o=>{if(!o.isMesh||o.userData.o721===2)return;const prem=!o.userData.o721;{const mm=Array.isArray(o.material)?o.material[0]:o.material;o.userData.o721=(mm&&mm.map&&!mm.userData.l721)?1:2}if(o.userData.ciel721||o.userData.mer721||o.userData.cache720)return;const g=o.geometry,m=Array.isArray(o.material)?o.material[0]:o.material;if(!g||!m)return;
    const plat=g.type==='PlaneGeometry'||g.type==='CircleGeometry',tr=m.transparent&&m.opacity<.99;if(prem){o.receiveShadow=!tr;o.castShadow=!plat&&!tr&&m.colorWrite!==false&&!(g.type==='BoxGeometry'&&g.parameters.width===7&&g.parameters.height===6);if(o.castShadow)RENDU721.ombres++}
    (Array.isArray(o.material)?o.material:[o.material]).forEach(q=>{if(q&&q.map&&!q.userData.l721&&q.map.image&&(q.map.image.complete!==false)){q.userData.l721=1;try{if((/Plane/.test(g.type)||o.userData.fond721||sol721(o))&&rouge721(q.map.image)){/* v723 : « fond de partie rouge, sur décors » — la terre de latérite, poussée par la nouvelle lumière, sortait rouge vif en grands rectangles. On la ramène à une terre brune. */brun721(q);RENDU721.terre=(RENDU721.terre||0)+1;if(!S.fond&&!S.car)fond721(sc,S,q)}}catch(e){}}
     if(q&&q.map&&!TEX721.has(q.map)){TEX721.add(q.map);q.map.anisotropy=S.an||4;if(q.map.image)q.map.needsUpdate=true;RENDU721.tex++}})})}}
// l'arrière-pays : la terre s'arrêtait net à 80 m de la voie, en ligne droite, et l'on voyait le vide derrière (« toujours des lignes
// droites »). Une grande nappe de la même terre continue le sol jusqu'à la brume, et des croupes basses rompent l'horizon.
// une texture est-elle une terre rouge ? (moyenne de l'image, calculée une fois par image)
const ROUGE721=new WeakMap();function rouge721(im){if(!im||!im.width||BRUNI721.has(im))return false;if(ROUGE721.has(im))return ROUGE721.get(im);let r=false;try{const c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d');x.drawImage(im,0,0,8,8);const d=x.getImageData(0,0,8,8).data;let R=0,G=0,B=0;for(let i=0;i<d.length;i+=4){R+=d[i];G+=d[i+1];B+=d[i+2]}r=R>G*1.32&&R>B*1.6&&R>64*60}catch(e){}ROUGE721.set(im,r);return r}
function sol721(o){try{const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();const s=g.boundingBox.getSize(new THREE.Vector3()),d=[s.x,s.y,s.z].sort((a,b)=>a-b);return d[2]>=30&&d[1]>=20&&d[0]<Math.max(6,d[1]*.25)}catch(e){return false}}
// la terre rouge devient brune : la texture elle-même est recopiée, désaturée et teintée (une fois par image)
const BRUN721=new WeakMap();
function brun721(q){const im=q.map&&q.map.image;if(!im||!im.width)return;let c=BRUN721.get(im);if(!c){c=document.createElement('canvas');const w=c.width=Math.min(1024,im.width),h=c.height=Math.min(1024,im.height),x=c.getContext('2d');x.drawImage(im,0,0,w,h);const D=x.getImageData(0,0,w,h),d=D.data;for(let i=0;i<d.length;i+=4){const g=d[i]*.30+d[i+1]*.59+d[i+2]*.11;d[i]=Math.min(255,(g+(d[i]-g)*.42)*.74);d[i+1]=Math.min(255,(g+(d[i+1]-g)*.42)*.68);d[i+2]=Math.min(255,(g+(d[i+2]-g)*.42)*.58)}x.putImageData(D,0,0);BRUN721.set(im,c)}
 const o=q.map,t=new THREE.CanvasTexture(c);t.wrapS=o.wrapS;t.wrapT=o.wrapT;t.repeat.copy(o.repeat);t.offset.copy(o.offset);t.encoding=o.encoding;t.anisotropy=o.anisotropy;BRUNI721.add(c);q.map=t;q.needsUpdate=true}
const BRUNI721=new WeakSet();
function fond721(sc,S,q){const T=THREE,m=q.clone();m.map=q.map.clone();m.map.needsUpdate=true;m.map.wrapS=m.map.wrapT=T.RepeatWrapping;m.map.repeat.set(54,100);
 const p=new T.Mesh(new T.PlaneGeometry(860,1600),m);p.rotation.x=-Math.PI/2;p.position.set(-466,-.6,0);p.userData.fond721=1;p.receiveShadow=true;sc.add(p);S.fond=p;S.fondM=m;
 S.croupes=new T.Group();/* v725 : les croupes de l'horizon sont retirées — prises dans la brume, elles sortaient en énormes bosses crème (« comprend pas là ») */}
// la canne, les roseaux, les herbes hautes : c'étaient des cônes droits (« les herbes sont bien mais juste des cônes droits »). Chaque
// pied devient une touffe : trois tiges à nœuds qui penchent, et de longues feuilles qui partent du haut, s'arquent et retombent.
let CANNE721=null;
function canne721(){if(CANNE721)return CANNE721;const T=THREE,P=[],C=[],I=[];let s=7;const rd=()=>{s=(s*16807)%2147483647;return s/2147483647};
 const quad=(a,b,c,d,ca,cb)=>{const n=P.length/3;[a,b,c,d].forEach(v=>P.push(v[0],v[1],v[2]));[ca,ca,cb,cb].forEach(k=>C.push(k[0],k[1],k[2]));I.push(n,n+1,n+2,n+1,n+3,n+2)};
 for(let k=0;k<3;k++){const az=k*2.1+rd(),inc=.05+rd()*.12,h=1.35+rd()*.5,ox=Math.cos(az)*.07,oz=Math.sin(az)*.07,r=.022;let pv=null;for(let j=0;j<=4;j++){const t=j/4,y=h*t,cx=ox+Math.cos(az)*inc*y,cz=oz+Math.sin(az)*inc*y,ring=[0,1,2,3].map(q=>[cx+Math.cos(q*1.571)*r,y,cz+Math.sin(q*1.571)*r]);
   if(pv)for(let q=0;q<4;q++){const c0=j%2?[.82,.80,.42]:[.66,.74,.36];quad(pv[q],pv[(q+1)%4],ring[q],ring[(q+1)%4],c0,[.74,.80,.40])}pv=ring}
  const top=[ox+Math.cos(az)*inc*h,h,oz+Math.sin(az)*inc*h];for(let f=0;f<4;f++){const a=az+f*1.7+rd()*1.2,len=.9+rd()*.7,y0=top[1]-rd()*.5,w0=.05+rd()*.03,dx=Math.cos(a),dz=Math.sin(a),px=-dz,pz=dx;let pl=null;
   for(let j=0;j<=5;j++){const t=j/5,d=len*t*.75,y=y0+len*(.85*t-1.25*t*t),w=w0*(1-t*.85),c=[top[0]+dx*d,y,top[2]+dz*d],L=[c[0]-px*w,c[1],c[2]-pz*w],R=[c[0]+px*w,c[1],c[2]+pz*w];if(pl){const g0=.55+t*.35;quad(pl[0],pl[1],L,R,[.42*g0+.1,.70*g0+.12,.26*g0+.06],[.48*g0+.14,.78*g0+.12,.28*g0+.08])}pl=[L,R]}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));{const U=[];for(let i=0;i<P.length;i+=3)U.push(.5,Math.max(0,Math.min(1,P[i+1]/2.3)));g.setAttribute('uv',new T.Float32BufferAttribute(U,2))}g.setIndex(I);g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();return CANNE721=g}
// le car : sa canne était faite de deux panneaux croisés peints de traits verticaux. Chaque panneau devient un bouquet de deux touffes.
let BOUQ721=null;function bouquet721(){if(BOUQ721)return BOUQ721;const T=THREE,g0=canne721(),P=[],C=[],I=[];[[-.55,-.2,1.22,0],[.5,.25,1.12,2.2]].forEach(([dx,dz,k,ry])=>{const g=g0.clone().rotateY(ry).scale(1.25,k,1.25).translate(dx,0,dz),n=P.length/3,p=g.attributes.position.array,c=g.attributes.color.array,ix=g.index.array;for(let i=0;i<p.length;i++){P.push(p[i]);C.push(c[i])}for(let i=0;i<ix.length;i++)I.push(ix[i]+n)});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));{const U=[];for(let i=0;i<P.length;i+=3)U.push(.5,Math.max(0,Math.min(1,P[i+1]/2.8)));g.setAttribute('uv',new T.Float32BufferAttribute(U,2))}g.setIndex(I);g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();return BOUQ721=g}
function touffes721(sc){sc.traverse(o=>{if(!o.isInstancedMesh||o.userData.c721)return;
  if(o.material&&o.material.alphaTest>.34&&o.material.alphaTest<.5&&o.geometry&&o.geometry.type==='BufferGeometry'){try{if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox,s=bb.getSize(new THREE.Vector3()),w=Math.max(s.x,s.z);if(s.y>.8&&s.y<3.3&&w>.8&&w<3){o.userData.c721=1;const g=bouquet721().clone().scale(w/2.2,s.y/2.8,w/2.2);if(bb.min.y)g.translate(0,bb.min.y,0);/* un autre module du jeu réécrit la géométrie de ces touffes (le vent) : on ne la remplace pas, on pose un second semis aux mêmes places et on éteint l'ancien */const im=new THREE.InstancedMesh(g,new THREE.MeshLambertMaterial({color:s.y>2?0xa6c860:0x8fb556,vertexColors:true,side:THREE.DoubleSide}),o.count);im.instanceMatrix.array.set(o.instanceMatrix.array);im.instanceMatrix.needsUpdate=true;im.userData.c721=1;im.position.copy(o.position);im.rotation.copy(o.rotation);im.scale.copy(o.scale);im.castShadow=true;im.receiveShadow=true;o.parent.add(im);o.visible=false;o.userData.eteint721=im;RENDU721.cannesCar=(RENDU721.cannesCar||0)+1;return}}catch(e){}}
  o.userData.c721=1;const p=o.geometry&&o.geometry.type==='ConeGeometry'&&o.geometry.parameters;if(!p||p.radius>.1||p.height<1.5||p.height>3)return;try{const k=p.height/2.2,g=canne721();o.geometry=k===1?g:g.clone().scale(1,k,1);const m=o.material.clone();m.vertexColors=true;m.side=THREE.DoubleSide;m.color.offsetHSL(0,-.05,.22);m.needsUpdate=true;o.material=m;RENDU721.cannes=(RENDU721.cannes||0)+1}catch(e){}})}
// branchement : la scène des voyages prévient avant chaque image
(function(){if(typeof init493!=='function')return;const i0=init493;init493=function(o){const R=i0.apply(this,arguments);try{const sc=o.sc;if(sc&&!sc.userData.b721){sc.userData.b721=1;sc.userData.car721=!!o.CAR;const f=sc.onBeforeRender;sc.onBeforeRender=function(r,s,cam){try{if(f)f.apply(this,arguments)}catch(e){}if(window.RENDU721OFF)return;try{rendu721(r,s,cam)}catch(e){RENDU721.err=String(e&&e.message)}}}}catch(e){}return R}})();
window.RENDU721=RENDU721;
