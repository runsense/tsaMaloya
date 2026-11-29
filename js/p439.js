
// ===== p439 : au camp, chacun travaille avec quelque chose. Avant, les gens de la vue du camp faisaient le geste de leur tâche dans
// le vide (cueillir sans arbre, jouer sans rien). Maintenant chaque tâche a son poste équipé, et l'on s'y tourne vers l'ouvrage :
// le foyer et la marmite, les jarres d'eau, le bassin et le linge, le saisie des soins, les bananiers et papayers qu'on cueille,
// le billot et le tas de bois, les bottes de paille, les rangs de maïs, le poste de guet ; et pour les enfants, une marelle tracée
// au sol (l'un saute de case en case, les autres jouent aux cailloux). =====
const ST439={};
function postes439(V){const sc=V.sc,Y=(x,z)=>V.h(x,z),M=c=>new THREE.MeshLambertMaterial({color:c}),G=(x,z)=>{const g=new THREE.Group();g.position.set(x,Y(x,z),z);sc.add(g);return g};const P={};
 const pierre=(g,x,z,r)=>{const m=new THREE.Mesh(new THREE.DodecahedronGeometry(r||.18,0),M(0x6a625a));m.position.set(x,(r||.18)*.6,z);g.add(m)};
 // la cuisine : trois pierres, le feu, la marmite
 {const g=G(3,-27.5);[0,2.1,4.2].forEach(a=>pierre(g,Math.cos(a)*.35,Math.sin(a)*.35,.2));const f=new THREE.Mesh(new THREE.ConeGeometry(.18,.4,7),new THREE.MeshBasicMaterial({color:0xff9a3a}));f.position.y=.2;g.add(f);
  const mar=new THREE.Mesh(new THREE.SphereGeometry(.32,12,8,0,6.29,Math.PI*.35,Math.PI*.65),new THREE.MeshLambertMaterial({color:0x2a2420,side:THREE.DoubleSide}));mar.position.y=.62;mar.rotation.x=Math.PI;g.add(mar);
  const L=new THREE.PointLight(0xffa050,.8,5);L.position.y=.6;g.add(L);P.cuis={c:[3,-27.5],s:[[3.9,-27.2],[2.2,-28.2]]}}
 // l'eau : les jarres
 {const g=G(6,-25);for(let i=0;i<3;i++){const pts=[];for(let k=0;k<=10;k++){const t=k/10;pts.push(new THREE.Vector2(.05+Math.sin(t*Math.PI)*.28+(t>.85?.06:0),t*.75))}const j=new THREE.Mesh(new THREE.LatheGeometry(pts,12),M(0x9a5a34));j.position.set(i*.55-.55,0,0);g.add(j)}P.eau={c:[6,-25],s:[[6,-24.1],[6.8,-25.6]]}}
 // le linge : un bassin, des pierres plates, un linge
 {const g=G(7.5,-29);const b=new THREE.Mesh(new THREE.CylinderGeometry(.6,.5,.25,16),M(0x7a6a5a));b.position.y=.12;g.add(b);const e=new THREE.Mesh(new THREE.CircleGeometry(.52,16).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({color:0x4a7a9a}));e.position.y=.24;g.add(e);
  const l=new THREE.Mesh(new THREE.PlaneGeometry(.8,.5),new THREE.MeshLambertMaterial({color:0xe8e0d0,side:THREE.DoubleSide}));l.rotation.x=-Math.PI/2+.2;l.position.set(.9,.08,0);g.add(l);P.lav={c:[7.5,-29],s:[[7.5,-28.1]]}}
 // les soins : un saisie, des herbes, des calebasses
 {const g=G(0,-29.5);const n=natte350?natte350(1.6,1.1):null;if(n){n.position.y=.03;g.add(n)}for(let i=0;i<4;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(.07,.25,5),M(0x5a8a3a));h.position.set(-.5+i*.3,.13,.2);h.rotation.z=1.2;g.add(h)}
  if(typeof calebasse350==='function')[[.45,-.25],[.6,.15]].forEach(([x,z])=>{const c=calebasse350(.3);c.position.set(x,.03,z);g.add(c)});P.soin={c:[0,-29.5],s:[[0,-28.6],[-.8,-29.6]]}}
 // la cueillette : bananiers et papayers, avec leurs fruits
 const arbres=[[-16,-22,'b'],[-13,-25.5,'p'],[-18,-26.5,'b'],[-14.5,-28.5,'p']];arbres.forEach(([x,z,k])=>{const g=G(x,z);const t=new THREE.Mesh(new THREE.CylinderGeometry(.12,.18,k==='b'?2.4:2.8,7),M(k==='b'?0x6a7a3a:0x8a7a5a));t.position.y=k==='b'?1.2:1.4;g.add(t);
  for(let i=0;i<(k==='b'?6:8);i++){const a=i/(k==='b'?6:8)*6.28,f=new THREE.Mesh(k==='b'?new THREE.PlaneGeometry(.45,1.6):new THREE.CircleGeometry(.5,7),new THREE.MeshLambertMaterial({color:k==='b'?0x4f8a30:0x3f7a2a,side:THREE.DoubleSide}));f.position.set(Math.cos(a)*.5,k==='b'?2.5:2.9,Math.sin(a)*.5);f.rotation.set(-.9,a+Math.PI/2,0);g.add(f)}
  if(k==='b'){const r=new THREE.Group();for(let i=0;i<10;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.03,.025,.22,5),M(0x9aa83a));b.position.set(Math.cos(i)*.09,-i*.05,Math.sin(i)*.09);b.rotation.z=.5;r.add(b)}r.position.set(.25,2.1,0);g.add(r)}
  else for(let i=0;i<5;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.09,8,6).scale(1,1.4,1),M(i%2?0xd8a030:0x8aa83a));p.position.set(Math.cos(i*1.3)*.16,2.45-(i%2)*.12,Math.sin(i*1.3)*.16);g.add(p)}});
 P.cueil={c:arbres.map(a=>[a[0],a[1]]),s:arbres.map(a=>[a[0]+.75,a[1]+.2])};
 // le bois : le billot, la hache, le tas
 {const g=G(-12,-19.5);const b=new THREE.Mesh(new THREE.CylinderGeometry(.3,.32,.45,10),M(0x7a5a3a));b.position.y=.22;g.add(b);const h=new THREE.Mesh(new THREE.BoxGeometry(.05,.7,.05),M(0x5a3a22));h.position.set(.1,.7,0);h.rotation.z=.4;g.add(h);
  for(let r=0;r<3;r++)for(let i=0;i<4-r;i++){const l=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,1.1,6),M(0x6a4a2a));l.rotation.x=Math.PI/2;l.position.set(1+(i-1.5+r*.5)*.2,.09+r*.16,.2);g.add(l)}P.bois={c:[-12,-19.5],s:[[-12.7,-19.5]]}}
 // la paille : des bottes
 {const g=G(-17,-19);for(let i=0;i<4;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.18,.25,.9,8),M(0xc8a868));c.position.set(i*.45-.7,.45,(i%2)*.3);c.rotation.z=(i%2?.15:-.1);g.add(c)}P.paille={c:[-17,-19],s:[[-17,-18.1],[-16.3,-19.6]]}}
 // le champ : des rangs de maïs
 {const g=G(15,-40);for(let r=0;r<4;r++)for(let i=0;i<8;i++){const m=new THREE.Mesh(new THREE.CylinderGeometry(.03,.04,1.5,4),M(0x6a9a3a));m.position.set((i-3.5)*.55,.75,(r-1.5)*.9);g.add(m);const f=new THREE.Mesh(new THREE.PlaneGeometry(.12,.7),new THREE.MeshLambertMaterial({color:0x5a8a30,side:THREE.DoubleSide}));f.position.set((i-3.5)*.55,1.1,(r-1.5)*.9);f.rotation.set(-.7,i,0);g.add(f)}
  P.champ={c:[15,-40],s:[[13.5,-39.5],[15.5,-40.5],[17,-39.6]]}}
 // le poste de guet
 {const g=G(0,-16.5);const p=new THREE.Mesh(new THREE.CylinderGeometry(.06,.08,2.6,6),M(0x5a3a22));p.position.y=1.3;g.add(p);for(const a of[-.25,.25]){const s=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,1.9,4),M(0x6a4a2a));s.position.set(.35,.95,a*.4);s.rotation.z=a;g.add(s)}P.garde={c:[0,-16.5],s:[[0,-17.4]]}}
 // la marelle des enfants : huit cases et le ciel, tracées à la cendre, et des cailloux
 {const g=G(-6,-37.5),cases=[[0,0],[0,.6],[-.3,1.2],[.3,1.2],[0,1.8],[-.3,2.4],[.3,2.4],[0,3]];const mt=new THREE.LineBasicMaterial({color:0xe8e0d0});
  cases.forEach(([x,z])=>{const q=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([[-.28,-.28],[.28,-.28],[.28,.28],[-.28,.28]].map(([a,b])=>new THREE.Vector3(x+a,.03,z+b))),mt);g.add(q)});
  {const pts=[];for(let i=0;i<=16;i++){const a=Math.PI*i/16;pts.push(new THREE.Vector3(Math.cos(a)*.45,.03,3.4+Math.sin(a)*.45))}g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),mt))}
  for(let i=0;i<6;i++)pierre(g,1+Math.cos(i)*.3,.6+Math.sin(i)*.3,.05);P.joue={c:[-6,-37.5],cases:cases.map(([x,z])=>[-6+x,-37.5+z]),s:[[-4.8,-36.9],[-4.6,-37.6],[-5.2,-38.2]]}}
 // la chasse : le râtelier des sagaies, la pierre à aiguiser, une peau qui sèche
 {const g=G(-10,-31);for(const x of[-.6,.6]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.05,.06,1.4,5),M(0x5a3a22));p.position.set(x,.7,0);g.add(p)}const tr=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,1.4,5),M(0x5a3a22));tr.rotation.z=Math.PI/2;tr.position.y=1.25;g.add(tr);
  for(let i=0;i<5;i++){const sg=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,2,4),M(0x7a5a3a));sg.position.set(-.45+i*.22,1.05,.08);sg.rotation.x=.25;g.add(sg)}pierre(g,.9,.5,.16);const pe=new THREE.Mesh(new THREE.PlaneGeometry(.7,.5),new THREE.MeshLambertMaterial({color:0x8a6a4a,side:THREE.DoubleSide}));pe.position.set(-1.2,.9,0);g.add(pe);P.chasse={c:[-10,-31],s:[[-10,-30.2],[-9.1,-30.6]]}}
 // la pêche : le filet tendu entre deux perches, la nasse
 {const g=G(9.5,-33.5);for(const x of[-.9,.9]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,1.6,5),M(0x5a3a22));p.position.set(x,.8,0);g.add(p)}const f=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.1,9,6),new THREE.MeshBasicMaterial({color:0x3a3024,wireframe:true}));f.position.y=1;g.add(f);
  const n=new THREE.Mesh(new THREE.ConeGeometry(.25,.8,10,1,true),new THREE.MeshBasicMaterial({color:0x8a6a3a,wireframe:true}));n.rotation.z=Math.PI/2;n.position.set(1.4,.25,.3);g.add(n);P.peche={c:[9.5,-33.5],s:[[9.5,-32.6],[10.4,-33]]}}
 ST439.P=P;return P}
// le poste selon la tâche
function cle439(p){if(!adulte(p))return 'joue';const t=(typeof tacheDe==='function'?tacheDe(p):'')||'';return /cuis/.test(t)?'cuis':/eau/.test(t)?'eau':/lav/.test(t)?'lav':/soin/.test(t)?'soin':/cueil/.test(t)?'cueil':/bois/.test(t)?'bois':/paille/.test(t)?'paille':/cult|champ|plant|jard|cann|caf/.test(t)?'champ':/garde|guet/.test(t)?'garde':/chass/.test(t)?'chasse':/pech/.test(t)?'peche':null}
{const c0=vpCamp152;vpCamp152=function(V){const r=c0.apply(this,arguments);try{postes439(V)}catch(e){console.warn('p439',e)}return r}}
{const p0=vpPoste;vpPoste=function(p){try{const P=ST439.P,k=cle439(p);if(P&&k&&P[k]){const L=P[k].s,id=Math.abs(p.id|0),i=id%L.length,j=Math.floor(id/L.length)%4,c=Array.isArray(P[k].c[0])?P[k].c[i%P[k].c.length]:P[k].c,ox=j?Math.cos(j*2.1)*.75:0,oz=j?Math.sin(j*2.1)*.75:0;return {x:L[i][0]+ox,z:L[i][1]+oz,vers:c,k439:k,i439:i}}}catch(e){}return p0.apply(this,arguments)}}
// au poste : se tourner vers l'ouvrage ; cueillir en levant les bras ; l'enfant de la marelle saute de case en case
GESTE87.cueil='cueillir';
{const vl=vpVilBoucle;vpVilBoucle=function(dt){vl.apply(this,arguments);try{const V=VP,P=ST439.P;if(!P)return;let marelle=0;(V.vil||[]).forEach(o=>{if(!o.root||o.ordre||!o.poste||!o.poste.k439)return;const w=o.poste;
  if(Math.hypot(w.x-o.x,w.z-o.z)>.6)return;
  if(w.k439==='joue'&&P.joue){if(marelle===0){marelle=1;const C=P.joue.cases,t=performance.now()/1000,n=C.length,u=(t*1.6)%(2*n),i=u<n?Math.floor(u):2*n-1-Math.floor(u),q=C[Math.max(0,Math.min(n-1,i))],sau=Math.abs(Math.sin(t*1.6*Math.PI));
    o.x=q[0];o.z=q[1];o.root.position.set(q[0],V.h(q[0],q[1])+sau*.22,q[1]);o.root.rotation.y=u<n?0:Math.PI;if(o.clip!=='course'){const a=(o.anim||[]).find(x=>x.name==='course');if(a){o.mx.stopAllAction();o.mx.clipAction(a).play();o.clip='course'}}return}
   const a=(o.anim||[]).find(x=>x.name==='cueillir_sol');if(a&&o.clip!=='cueillir_sol'){o.mx.stopAllAction();o.mx.clipAction(a).play();o.clip='cueillir_sol'}const c=[-5,-37];o.root.rotation.y=Math.atan2(c[0]-o.x,c[1]-o.z);return}
  const c=w.vers;if(c)o.root.rotation.y=Math.atan2(c[0]-o.x,c[1]-o.z)})}catch(e){}}}
