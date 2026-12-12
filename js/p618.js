// ===== p618 : le donjon des tunnels de lave (3D) retrouve ses créatures, et la mystique peut frapper =====
// « pourquoi la nouvelle version n'est pas pareille, a des miliciens, ne tire plus ?? » — choix de l'auteur : « créatures + attaque ».
// L'ancienne aventure vue de dessus avait ses bêtes (le caméléon géant de pierre, les chauves-souris, la bête de lave qui crache) et
// l'on s'y battait. La version 3D (moteur des commandos) n'avait gardé que des gardiens à forme humaine et la brume.
// Maintenant, dans les tunnels :
//  · les gardiens deviennent des créatures : deux caméléons de pierre (scinques géants, gris de basalte), une nuée de chauves-souris
//    (roussettes) qui volent au-dessus du chemin, et la bête de lave (un scinque rougeoyant) devant la pierre gravée ;
//  · F (ou Maj + clic droit) : le feu des esprits — une boule de lumière part vers la créature la plus proche en vue (7 pas) et l'endort.
//    Il revient en 3 s. La bête de lave en demande deux ;
//  · la bête de lave crache la lave : si une boule touche la mystique, les créatures l'ont repérée.
//  · Espace garde la brume (4 s invisible).
// 🎮 Tout ceci est un conte du jeu (le chemin d'Hanuman, ses gardiens, ses bêtes). ✅ Le scinque et la roussette sont de vrais animaux de
// l'île (le grand scinque de Bojer et le scinque de Bourbon ont disparu de La Réunion ; la roussette noire aussi, avant d'être revue).
const DJ618={on:0,cd:0,mx:[],cre:[],boules:[],crach:0};
{const m0=mission537;mission537=function(src,k){const D=m0.apply(this,arguments);if(D&&k==='tunnels591'){D.dj618=1;
  D.t=D.t.replace('Sa seule arme : la brume des esprits (Espace, quatre secondes invisible).','Ses armes : la brume des esprits (Espace, quatre secondes invisible) et le feu des esprits (F, vers la créature la plus proche en vue).').replace('Les gardiens du chemin d’Hanuman y veillent, lanterne à la main.','Les bêtes du chemin d’Hanuman y veillent : caméléons de pierre, chauves-souris, et la bête de lave devant la pierre gravée.')}return D}}
{const i0=infil537;infil537=function(src,k,fin){const C=i0.apply(this,arguments);try{if(k==='tunnels591'&&C&&C.SC)dj618(C)}catch(e){console.warn('p618',e)}return C}}
function dj618(C){const G=C.G,SC=C.SC,MP=C.MP,T=(typeof INF537!=='undefined'&&INF537.T)||2.4,RW=MP[0].length,RH=MP.length,wx=x=>(x-RW/2)*T,wz=y=>(y-RH/2)*T;
 DJ618.on=1;DJ618.C=C;DJ618.cd=0;DJ618.mx=[];DJ618.cre=[];DJ618.boules=[];DJ618.crach=4;
 // les créatures : une par gardien (le dernier, près de la pierre gravée, est la bête de lave)
 const n=G.g.length;G.g.forEach((g,i)=>{const sorte=i===n-1?'lave':i===1?'chauves':'cameleon';g.sorte618=sorte;g.pv618=sorte==='lave'?2:1;
  const o=sorte==='chauves'?{n:'sk_roussette',h:.9,long:true,yaw:Math.PI,vit:1.4}:sorte==='lave'?{n:'sk_scinque',h:3.2,long:true,tint:0xb8461e,remplace:true}:{n:'sk_scinque',h:2.4,long:true,tint:0x6e6a66,remplace:true};
  const grp=new THREE.Group();grp.userData.cre618=sorte;SC.add(grp);const c={g,grp,sorte,o,vol:sorte==='chauves'};DJ618.cre.push(c);
  const L=sorte==='chauves'?3:1;for(let q=0;q<L;q++)inst144(o.n,o).then(r=>{if(!DJ618.on||DJ618.C!==C)return;if(c.vol){r.w.position.set((q-1)*.7,(q%2)*.35,(q===1?.5:-.3))}grp.add(r.w);if(r.mx)DJ618.mx.push(r.mx);
   if(sorte==='lave')r.w.traverse(m=>{if(m.isMesh&&m.material){m.material=m.material.clone();if(m.material.emissive)m.material.emissive.setHex(0x5a1404)}})}).catch(()=>{})});
 // on y voit : une lumière froide d'ambiance (avant, la galerie était presque noire et l'on ne distinguait pas les bêtes)
 SC.add(new THREE.HemisphereLight(0x8aa0c8,0x3a2418,.75));
 // le bouton du feu dans la barre d'actions
 feuBtn618();
 // une lueur de lave autour de la bête
 const lum=new THREE.PointLight(0xff5a10,1.2,7);SC.add(lum);DJ618.lum=lum;
 const tile=(a,b)=>(MP[b]&&MP[b][a])||'#',mur=c=>c==='#'||c==='D'||c==='=';
 const vue=(x0,y0,x1,y1)=>{const d=Math.hypot(x1-x0,y1-y0),N=Math.ceil(d*4);for(let i=1;i<N;i++){const t=i/N;if(mur(tile(Math.floor(x0+(x1-x0)*t),Math.floor(y0+(y1-y0)*t))))return false}return true};
 DJ618.vue=vue;DJ618.wx=wx;DJ618.wz=wz;
 if(!DJ618.boucle){DJ618.boucle=1;let t0=performance.now();const tic=t=>{requestAnimationFrame(tic);const dt=Math.min(.1,(t-t0)/1000);t0=t;if(DJ618.on)try{maj618(dt)}catch(e){}};requestAnimationFrame(tic)}}
function feu618(){const C=DJ618.C;if(!DJ618.on||!C||!C.G||C.G.fini)return;const G=C.G,h=G.h[G.sel||0];if(!h)return;
 if(DJ618.cd>0){try{invite432(['F'],'Le feu des esprits revient… '+Math.ceil(DJ618.cd)+' s',900)}catch(e){}return}
 let best=null,bd=7.01;G.g.forEach(g=>{if(g.ko)return;const d=Math.hypot(g.x-h.x,g.y-h.y);if(d<bd&&DJ618.vue(h.x,h.y,g.x,g.y)){bd=d;best=g}});
 if(!best){try{invite432(['F'],'Aucune créature en vue à moins de sept pas',1100)}catch(e){}return}
 DJ618.cd=3;const b=new THREE.Mesh(new THREE.SphereGeometry(.28,12,10),new THREE.MeshBasicMaterial({color:0xbfe8ff,transparent:true,opacity:.9}));const l=new THREE.PointLight(0x9fd8ff,1.4,6);b.add(l);
 b.position.set(DJ618.wx(h.x),1.3,DJ618.wz(h.y));C.SC.add(b);DJ618.boules.push({b,cible:best,ami:1,v:14})}
function maj618(dt){const C=DJ618.C;if(!C||!C.G)return;const G=C.G;
 if(DJ618.cd>0)DJ618.cd-=dt;DJ618.mx.forEach(m=>m.update(dt));const now=performance.now()/1000;
 DJ618.cre.forEach(c=>{const g=c.g,r=g.root;if(r){if(!r.userData.cache618){r.traverse(m=>{if(m.isMesh||m.isSkinnedMesh)m.visible=false});r.userData.cache618=1}
   c.grp.position.set(r.position.x,r.position.y+(c.vol?1.6+.25*Math.sin(now*3+g.x):0),r.position.z);c.grp.rotation.y=r.rotation.y}else{c.grp.position.set(DJ618.wx(g.x),c.vol?1.6:0,DJ618.wz(g.y))}
  if(g.ko&&!c.dort){c.dort=1;c.grp.rotation.z=c.vol?0:Math.PI/2*.9;if(c.vol)c.grp.position.y=.2;c.grp.traverse(m=>{if(m.isMesh&&m.material){m.material=m.material.clone();m.material.transparent=true;m.material.opacity=.55}})}
  if(c.sorte==='lave'&&DJ618.lum){DJ618.lum.position.set(c.grp.position.x,1.2,c.grp.position.z);DJ618.lum.intensity=g.ko?0:1+.3*Math.sin(now*6)}});
 // la bête de lave crache, si elle voit la mystique à moins de 7 pas
 const h=G.h[G.sel||0];const bete=DJ618.cre.find(c=>c.sorte==='lave'&&!c.g.ko);
 if(bete&&h&&!G.fini){DJ618.crach-=dt;const d=Math.hypot(bete.g.x-h.x,bete.g.y-h.y);if(DJ618.crach<=0&&d<7&&!(h.brume>0)&&DJ618.vue(bete.g.x,bete.g.y,h.x,h.y)){DJ618.crach=3.2;
   const b=new THREE.Mesh(new THREE.SphereGeometry(.24,10,8),new THREE.MeshBasicMaterial({color:0xff6a1a}));b.position.set(DJ618.wx(bete.g.x),1,DJ618.wz(bete.g.y));C.SC.add(b);DJ618.boules.push({b,cx:h.x,cy:h.y,ami:0,v:7,ttl:2.5})}}
 DJ618.boules=DJ618.boules.filter(o=>{const b=o.b;let tx,tz;if(o.ami){const g=o.cible;tx=DJ618.wx(g.x);tz=DJ618.wz(g.y)}else{tx=DJ618.wx(o.cx);tz=DJ618.wz(o.cy)}
  const dx=tx-b.position.x,dz=tz-b.position.z,d=Math.hypot(dx,dz),st=o.v*dt;
  if(d<=st+.15){C.SC.remove(b);if(o.ami){const g=o.cible;g.pv618=(g.pv618||1)-1;if(g.pv618<=0){g.ko=true;if(g.cone)g.cone.visible=false;G.msg=g.sorte618==='lave'?'La bête de lave s’éteint, et la pierre gravée luit.':g.sorte618==='chauves'?'Le feu des esprits disperse les chauves-souris.':'Le caméléon de pierre se fige, endormi.'}else G.msg='La bête de lave rugit : encore un feu des esprits.';try{C.ui&&C.ui()}catch(e){}}
   else if(h&&Math.hypot(h.x-o.cx,h.y-o.cy)<.9&&!(h.brume>0)){h.det=1;G.msg='La lave la frôle : les bêtes l’ont repérée !'}return false}
  b.position.x+=dx/d*st;b.position.z+=dz/d*st;b.position.y+=(1.1-b.position.y)*dt*3;if(o.ttl!=null&&(o.ttl-=dt)<0){C.SC.remove(b);return false}return true});
 if(G.fini||!document.getElementById('cQ441'))DJ618.on=0}
addEventListener('keydown',e=>{try{if(!DJ618.on||(e.key||'').toLowerCase()!=='f'||e.repeat)return;e.preventDefault();e.stopImmediatePropagation();feu618()}catch(x){}},true);
addEventListener('contextmenu',e=>{try{if(!DJ618.on)return;e.preventDefault()}catch(x){}},true);
addEventListener('mousedown',e=>{try{if(!DJ618.on||e.button!==2||!e.shiftKey)return;feu618()}catch(x){}},true);
try{Object.assign(window.TR363=window.TR363||{},{'Le feu des esprits revient… ':'The spirit fire returns… ','Aucune créature en vue à moins de sept pas':'No creature in sight within seven steps','La bête de lave s’éteint, et la pierre gravée luit.':'The lava beast dies out, and the carved stone glows.','Le feu des esprits disperse les chauves-souris.':'The spirit fire scatters the bats.','Le caméléon de pierre se fige, endormi.':'The stone chameleon freezes, asleep.','La bête de lave rugit : encore un feu des esprits.':'The lava beast roars: one more spirit fire.','La lave la frôle : les bêtes l’ont repérée !':'The lava grazes her: the beasts have spotted her!'})}catch(e){}

// v660 : la barre d'actions est faite de médaillons, et elle est redessinée à chaque changement : le médaillon du feu y est remis
// chaque fois qu'il manque (avant, on cherchait un bouton « Brume [Espace] » qui n'existe plus).
function feuBtn618(){try{if(!DJ618.on||document.getElementById('feu618'))return;const m=document.querySelector('#cP441 .meds660');
 if(m){const x=document.createElement('button');x.id='feu618';x.className='md660';x.tabIndex=-1;x.title='Feu des esprits [F]';x.innerHTML='<i>✨</i><b>F</b><small>Feu des esprits</small>';x.onmousedown=ev=>ev.preventDefault();x.onclick=ev=>{ev.preventDefault();feu618()};const sk=m.querySelector('.sk660');if(sk)sk.after(x);else m.prepend(x);return}
 const bar=[...document.querySelectorAll('button')].find(b=>/Brume \[Espace\]/.test(b.textContent));if(bar){const x=document.createElement('button');x.id='feu618';x.className=bar.className;x.style.cssText=bar.style.cssText;x.textContent='✨ Feu des esprits [F]';x.onclick=ev=>{ev.preventDefault();feu618()};bar.after(x)}}catch(e){}}
setInterval(feuBtn618,300);
