// ===== p483 : le camp marron, d'après l'archéologie du marronnage (dossier de Paris, v492).
// ✅ Pas de meubles : on s'assoit sur des pierres plates, des écorces, des feuilles de vacoa ou de latanier (Vallée secrète de
//   Cilaos, abri HBC13). → Qui s'assoit dans la vue du camp a maintenant quelque chose sous lui : une pierre plate, un rouleau
//   d'écorce ou une litière de feuilles, à la hauteur de son assise. Avant, ils discutaient assis sur rien.
// ✅ Le saisie garde une place propre où poser les outils. → On ne marche plus dessus (les gens en sont écartés), il est collé
//   au sol, et on y voit ce que les fouilles et les archives des détachements ont trouvé : calebasses, panier de vacoa tressé,
//   sagaie, serpe et hache prises aux habitations, collet, pierre à fusil, pipe en terre. =====
const MAT483={};const m483=c=>MAT483[c]||(MAT483[c]=new THREE.MeshLambertMaterial({color:c,flatShading:true}));
function siege483(k){const g=new THREE.Group();
 if(k===0){const p=new THREE.Mesh(new THREE.DodecahedronGeometry(.3,0),m483(0x6a665e));p.scale.set(1.15,.45,1);g.add(p);g.userData.h=.27}
 else if(k===1){const e=new THREE.Mesh(new THREE.CylinderGeometry(.13,.15,.62,8),m483(0x5c4430));e.rotation.z=Math.PI/2;g.add(e);g.userData.h=.28}
 else{for(let i=0;i<5;i++){const f=new THREE.Mesh(new THREE.BoxGeometry(.75,.04,.16),m483(i%2?0x7a7a3a:0x8a7a44));f.position.y=i*.035;f.rotation.y=i*.35;g.add(f)}g.userData.h=.17}
 return g}
function gens483(V){const L=[];Object.keys(V).forEach(k=>{const a=V[k];if(Array.isArray(a)&&a.length&&a[0]&&typeof a[0]==='object'&&'clip' in a[0]&&'root' in a[0])a.forEach(o=>L.push(o))});if(V.chef&&V.chef.root)L.push(V.chef);return[...new Set(L)]}
const ASSIS483=/assis|asseoir|discut|sit|repos_sol|ecoute_assis/i;
let V483=null;
{const c0=vpCamp152;vpCamp152=function(V){const r=c0.apply(this,arguments);try{V483={V,t0:performance.now(),nattes:null,outils:0}}catch(e){}return r}}
setInterval(()=>{try{const W=V483;if(!W||!W.V||W.V!==VP||!W.V.sc)return;const V=W.V,P=new THREE.Vector3();
 // (1) les sièges
 gens483(V).forEach((o,i)=>{if(!o.root)return;const assis=ASSIS483.test(o.clip||'');
  if(!assis){if(o.s483)o.s483.visible=false;return}
  if(!o.s483){o.s483=siege483((i*7+(o.p&&o.p.id||0))%3);V.sc.add(o.s483)}
  let hip=null;o.root.traverse(b=>{if(!hip&&b.isBone&&/hip|pelvis|bassin/i.test(b.name))hip=b});
  if(hip){hip.getWorldPosition(P)}else{P.set(o.x,V.h(o.x,o.z)+.45,o.z)}
  const sol=V.h(P.x,P.z),hau=Math.max(.08,Math.min(.6,P.y-sol-.08)),k=hau/o.s483.userData.h;
  o.s483.visible=true;o.s483.position.set(P.x,sol,P.z);o.s483.scale.set(1,k,1);o.s483.rotation.y=o.ang||0});
 // (2) les saisies : relevés une fois le camp drapé (p463 travaille 25 s), puis collés au sol et garnis
 if(performance.now()-W.t0<26500)return;
 if(!W.nattes){W.nattes=[];V.sc.updateMatrixWorld(true);V.sc.traverse(o=>{if(typeof estNatte463==='function'&&estNatte463(o)){o.geometry.computeBoundingBox();const b=o.geometry.boundingBox,s=new THREE.Vector3();b.getSize(s);o.getWorldPosition(P);
   const r=Math.max(s.x,s.z)/2*Math.max(o.getWorldScale(new THREE.Vector3()).x,1);if(r<.35)return;W.nattes.push({o,x:P.x,z:P.z,r:r+.15});o.position.y-=.015}});
  // les outils, sur le saisie le plus proche du feu (celui qu'on voit tressé près du foyer)
  const n=W.nattes.slice().sort((a,b)=>Math.hypot(a.x,a.z+30)-Math.hypot(b.x,b.z+30))[0];if(n&&!W.outils){W.outils=1;outils483(V,n)}}
 // (3) on ne marche pas sur un saisie
 if(W.nattes&&W.nattes.length)gens483(V).forEach(o=>{if(ASSIS483.test(o.clip||'')||o===V.chef)return;for(const n of W.nattes){const dx=o.x-n.x,dz=o.z-n.z,d=Math.hypot(dx,dz);if(d<n.r){const k=d||.01;o.x=n.x+dx/k*n.r;o.z=n.z+dz/k*n.r;if(o.root)o.root.position.set(o.x,V.h(o.x,o.z),o.z);break}}})
}catch(e){}},120);
function outils483(V,n){const g=new THREE.Group(),Y=(x,z)=>V.h(n.x+x,n.z+z)-V.h(n.x,n.z)+.02;g.position.set(n.x,V.h(n.x,n.z),n.z);g.rotation.y=(n.o.parent&&n.o.parent.rotation.y)||0;
 const add=(m,x,z,ry,dy)=>{m.position.set(x,Y(x,z)+(dy||0),z);m.rotation.y=ry||0;g.add(m)};
 // panier de vacoa tressé
 {const b=new THREE.Mesh(new THREE.CylinderGeometry(.16,.12,.18,10,1,true),new THREE.MeshLambertMaterial({color:0xb89a5a,side:THREE.DoubleSide,map:typeof tex350==='function'?tex350('natte'):null}));add(b,-.45,-.2,0,.09)}
 // sagaie couchée
 {const h=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,1.5,5),m483(0x6a4a2a));h.rotation.z=Math.PI/2;const p=new THREE.Mesh(new THREE.ConeGeometry(.04,.16,4),m483(0x9a9a9a));p.rotation.z=-Math.PI/2;p.position.x=.83;const s=new THREE.Group();s.add(h,p);add(s,0,.32,.15,.02)}
 // serpe : manche et lame courbe
 {const s=new THREE.Group(),m=new THREE.Mesh(new THREE.CylinderGeometry(.02,.022,.22,6),m483(0x5a3a22));m.rotation.z=Math.PI/2;s.add(m);const l=new THREE.Mesh(new THREE.TorusGeometry(.09,.012,4,10,Math.PI*1.1),m483(0x8a8a88));l.rotation.x=Math.PI/2;l.position.x=.18;s.add(l);add(s,.35,-.25,.6,.02)}
 // hache
 {const s=new THREE.Group(),m=new THREE.Mesh(new THREE.CylinderGeometry(.02,.024,.42,6),m483(0x5a3a22));m.rotation.z=Math.PI/2;s.add(m);const f=new THREE.Mesh(new THREE.BoxGeometry(.06,.03,.13),m483(0x7a7a78));f.position.set(.2,0,.04);s.add(f);add(s,.15,-.05,-.4,.02)}
 // collet : une boucle de corde et son piquet
 {const c=new THREE.Mesh(new THREE.TorusGeometry(.08,.008,4,14),m483(0xc8b080));c.rotation.x=Math.PI/2;add(c,-.15,-.3,0,.01);const pq=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.16,5),m483(0x6a4a2a));pq.rotation.z=Math.PI/2;add(pq,-.02,-.33,.3,.012)}
 // pierre à fusil et pipe en terre (kaolin)
 {const p=new THREE.Mesh(new THREE.DodecahedronGeometry(.03,0),m483(0x3a3836));add(p,.45,.05,0,.02);const pi=new THREE.Group(),f=new THREE.Mesh(new THREE.CylinderGeometry(.025,.02,.05,8),m483(0xe8e2d4));f.position.y=.025;const t=new THREE.Mesh(new THREE.CylinderGeometry(.007,.007,.18,5),m483(0xe8e2d4));t.rotation.z=Math.PI/2;t.position.set(.09,.01,0);pi.add(f,t);add(pi,.5,.18,1.1,.005)}
 // une calebasse de plus
 if(typeof calebasse350==='function'){const c=calebasse350(.3);add(c,-.5,.15,0,0)}
 V.sc.add(g)}
// v498 : les gens ne traversent plus les cases ni les gros arbres en marchant (leur tête passait à travers le toit quand ils
// tournaient) : ceux qui marchent sont repoussés hors des grands obstacles du camp, comme les bêtes (p457). Ceux qui sont à leur
// poste ou assis ne bougent pas.
setInterval(()=>{try{const V=typeof VP!=='undefined'&&VP;if(!V||!V.obs457||!V.sc)return;gens483(V).forEach(o=>{if(!o.root||o===V.chef||ASSIS483.test(o.clip||''))return;
 if(o.poste&&Math.hypot(o.poste.x-o.x,o.poste.z-o.z)<.8)return;for(const b of V.obs457){if(b.r<.9)continue;const dx=o.x-b.x,dz=o.z-b.z,d=Math.hypot(dx,dz),r=b.r+.25;
  if(d<r){const k=d||.01;o.x=b.x+dx/k*r;o.z=b.z+dz/k*r;o.root.position.set(o.x,V.h(o.x,o.z),o.z);break}}})}catch(e){}},100);
