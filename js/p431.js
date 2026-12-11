
// ===== p431 : dans toutes les incarnations, la vue n'est plus bouchée. Ce qui s'interpose entre le personnage et la caméra —
// feuillage, arbre, toit, rocher — devient transparent le temps qu'on passe derrière (pour une forêt répétée, seule la plante
// gênante s'efface, pas toute l'espèce). Seul le relief fait avancer la caméra, pour ne jamais passer sous le sol.
// Par les yeux (V, ou molette jusqu'au bout), les feuilles collées au visage s'effacent aussi : on peut se baisser (C) et lire
// le sol — l'eau qui ruisselle, les herbes cassées, les racines entre lesquelles passer.
// Et l'on peut s'approcher davantage : en incarnation (molette jusqu'à 1,2 m) et dans la vue du camp depuis la carte. =====
{const RC431=new THREE.Raycaster(),V431=new THREE.Vector3(),D431=new THREE.Vector3(),M431=new THREE.Matrix4(),Z431=new THREE.Matrix4().makeScale(0,0,0);
 const sol431=o=>!o.isInstancedMesh&&o.geometry&&o.geometry.boundingSphere&&o.geometry.boundingSphere.radius*Math.max(o.scale.x,o.scale.z)>60;
 function obst431(I,now){if(I.obs431&&now-I.obs431.t<700)return I.obs431.L;const L=[],hx=I.h.x,hz=I.h.z,tab=(typeof T427!=='undefined'&&T427.I===I&&T427.tous)?T427.tous:[],roots=new Set([I.h.root,...(I.cps||[]).map(o=>o.root),...tab.map(o=>o.root),...tab.map(o=>o.sg440)].filter(Boolean));/* v647 : « Ti Paul est translucide quand je le regarde » (l'auteur) — les joueurs de cartes et leurs sièges ne s'effacent jamais */
  I.S3.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||!o.visible)return;let p=o,perso=false;while(p){if(p.isBone||roots.has(p)){perso=true;break}p=p.parent}if(perso)return;
   if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const bs=o.geometry.boundingSphere;if(!bs)return;
   if(!o.isInstancedMesh&&!sol431(o)){o.getWorldPosition(V431);const r=bs.radius*Math.max(o.scale.x,o.scale.y,o.scale.z);if(Math.hypot(V431.x-hx,V431.z-hz)-r>26)return}L.push(o)});
  I.obs431={t:now,L};return L}
 // effacer / rendre
 function efface431(I,o,id,now){const F=I.fad431||(I.fad431=new Map()),k=o.uuid+':'+(id==null?'':id);let f=F.get(k);
  if(!f){if(id!=null){o.getMatrixAt(id,M431);f={o,id,m:M431.clone()};o.setMatrixAt(id,Z431);o.instanceMatrix.needsUpdate=true}
   else{const m0=o.material,cl=m=>{const c=m.clone();c.transparent=true;c.opacity=Math.min(c.opacity==null?1:c.opacity,.2);c.depthWrite=false;return c};f={o,m0};o.material=Array.isArray(m0)?m0.map(cl):cl(m0)}F.set(k,f)}f.t=now}
 function rend431(I,now,tout){const F=I.fad431;if(!F)return;F.forEach((f,k)=>{if(!tout&&now-f.t<260)return;try{if(f.id!=null){f.o.setMatrixAt(f.id,f.m);f.o.instanceMatrix.needsUpdate=true}else f.o.material=f.m0}catch(e){}F.delete(k)})}
 function cam431(I){try{if(!I||!I.cam||!I.h||I.k==='table427'||!I.hAt)return;const now=performance.now(),L=obst431(I,now);
  if(I.vueTete){// par les yeux : ce qui touche le visage s'efface, pour voir le sol et passer entre les racines
   I.cam.getWorldDirection(D431);RC431.set(I.cam.position,D431);RC431.near=0;RC431.far=1.8;RC431.intersectObjects(L,false).forEach(h=>{if(!sol431(h.object))efface431(I,h.object,h.instanceId,now)});rend431(I,now);return}
  const hy=I.hAt(I.h.x,I.h.z)+1.4+(I.h.yo||0)*.5;V431.set(I.h.x,hy,I.h.z);D431.copy(I.cam.position).sub(V431);const d=D431.length();if(d<.3){rend431(I,now);return}D431.multiplyScalar(1/d);
  RC431.set(V431,D431);RC431.near=.3;RC431.far=d+.3;let lim=d;
  for(const h of RC431.intersectObjects(L,false)){if(sol431(h.object)){lim=Math.max(.55,h.distance-.3);break}efface431(I,h.object,h.instanceId,now)}
  rend431(I,now);
  const pr=I.occ431==null?d:I.occ431;I.occ431=lim<pr?lim:Math.min(lim,pr+.06*Math.max(1,pr));const u=Math.min(d,I.occ431);
  if(u<d-.01){I.cam.position.copy(V431).addScaledVector(D431,u);I.cam.lookAt(V431.x,hy,V431.z)}}catch(e){}}
 const o0=incOuvrir287;incOuvrir287=function(){const r=o0.apply(this,arguments);try{const I=INC;if(I&&I.R&&!I.R.r431){I.R.r431=1;const rd=I.R.render.bind(I.R);I.R.render=function(sc,c){if(INC===I&&c===I.cam)cam431(I);return rd(sc,c)}}}catch(e){}return r};
 const f0=incFermer287;incFermer287=function(){try{if(INC)rend431(INC,0,1)}catch(e){}return f0.apply(this,arguments)}}
// la vue du camp, depuis la carte : on peut s'approcher des gens
try{CADRE.k3min=1.4}catch(e){}
