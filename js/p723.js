// p723 — v727 : « améliore le rendu des incarnations comme ça ». Le rendu des trajets (ciel peint avec soleil et nuages, ombres
// portées douces, lumière chaude, tons filmiques) ne touchait que le Ti-Train et le car. Il passe ici sur la scène des incarnations :
// même ciel, mêmes réglages de lumière ; l'ombre du soleil suit le héros (la scène est trop grande pour une ombre fixe).
// Coupe-circuit : window.RENDU721OFF=1 avant d'ouvrir l'incarnation.
const INC723={ok:0,ombres:0,tex:0},TEX723=new WeakSet();/* r128 : une texture n'a pas de userData */window.INC723=INC723;
function rendu723(r,sc,cam){const T=THREE;let S=sc.userData.r723;
 if(!S){S=sc.userData.r723={t0:performance.now(),v:new T.Vector3()};
  try{r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.02;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap}catch(e){}
  sc.traverse(o=>{if(o.isDirectionalLight&&!S.so)S.so=o;if(o.isHemisphereLight&&!S.hm)S.hm=o;if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(q=>{if(q)q.needsUpdate=true})});
  if(S.so){const l=S.so;S.dir=l.position.clone().normalize();l.castShadow=true;l.shadow.mapSize.set(2048,2048);const c=l.shadow.camera;c.left=-34;c.right=34;c.top=34;c.bottom=-34;c.near=5;c.far=220;c.updateProjectionMatrix();l.shadow.bias=-.0008;l.shadow.normalBias=.08;l.shadow.radius=3;l.intensity=1.3;l.color.set(0xfff1dc);if(!l.target.parent)sc.add(l.target)}
  if(S.hm){S.hm.intensity=.66;S.hm.color.set(0xcfe2ff);S.hm.groundColor.set(0x6a6248)}
  try{if(typeof ciel721==='function')S.ciel=ciel721(sc)}catch(e){INC723.errC=String(e.message)}
  try{S.an=r.capabilities.getMaxAnisotropy()}catch(e){S.an=4}INC723.ok++}
 const t=(performance.now()-S.t0)/1000,p=cam.getWorldPosition(S.v);
 if(S.ciel){S.ciel.position.copy(p);const u=S.ciel.material.uniforms;if(sc.fog&&sc.fog.color)u.uH.value.copy(sc.fog.color);u.uT.value=t;if(S.dir)u.uS.value.copy(S.dir)}
 // le soleil suit la caméra, par pas d'un mètre (sans cela l'ombre frémit à chaque pas)
 if(S.so&&S.dir){const l=S.so,x=Math.round(p.x),z=Math.round(p.z),y=Math.round(p.y);l.target.position.set(x,y-2,z);l.position.set(x+S.dir.x*110,y-2+S.dir.y*110,z+S.dir.z*110);l.target.updateMatrixWorld();l.updateMatrixWorld()}
 // toutes les 500 ms : ce qui vient d'arriver dans la scène porte et reçoit les ombres ; ses textures sont filtrées en vue rasante
 const maint=performance.now();if(S.tp&&maint-S.tp<500)return;S.tp=maint;
 sc.traverse(o=>{if(!o.isMesh||o.userData.o723||o.userData.ciel721)return;const g=o.geometry,M=Array.isArray(o.material)?o.material:[o.material],m=M[0];if(!g||!m)return;o.userData.o723=1;
  const plat=/Plane|Circle|Ring/.test(g.type),tr=(m.transparent&&m.opacity<.99)||m.alphaTest>0||m.isShaderMaterial||m.depthWrite===false;
  o.receiveShadow=!tr&&!m.isMeshBasicMaterial;o.castShadow=!plat&&!tr;if(o.castShadow)INC723.ombres++;
  M.forEach(q=>{if(q&&q.map&&!TEX723.has(q.map)){TEX723.add(q.map);q.map.anisotropy=S.an||4;if(q.map.image)q.map.needsUpdate=true;INC723.tex++}})})}
(function tour723(){try{if(typeof INC!=='undefined'&&INC&&INC.S3&&!INC.S3.userData.b723&&!window.RENDU721OFF){const sc=INC.S3;sc.userData.b723=1;const f=sc.onBeforeRender;
  sc.onBeforeRender=function(r,s,cam){try{if(f)f.apply(this,arguments)}catch(e){}if(window.RENDU721OFF)return;try{rendu723(r,s,cam)}catch(e){INC723.err=String(e&&e.message)}}}}catch(e){}
 setTimeout(tour723,400)})();
