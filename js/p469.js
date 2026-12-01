// ===== p469 : le gouverneur (modèle Meshy du 01/12/2026 : justaucorps bleu, tricorne, perruque poudrée — un gouverneur inventé,
// pas le portrait d'un homme réel). Ses gestes sont ceux du jeu, recalés sur son squelette (les gestes de Meshy déformaient le
// manteau). Il sert à trois endroits :
//  · les contes : quand une carte d'histoire parle du gouverneur, on le voit assis à sa table, au chef-lieu (Saint-Paul avant
//    1738, Saint-Denis ensuite — ✅ le siège du gouvernement passe à Saint-Denis en 1738) ;
//  · une vie à incarner : « Le gouverneur », une matinée au Conseil (🎮 reconstitution) ;
//  · le modèle « gouverneur » remplace les silhouettes génériques de colon partout où un gouverneur est nommé. =====
const GV469={o:null,id:null};
function gouvFin469(){const o=GV469.o;if(!o)return;GV469.o=null;try{scene.remove(o.g)}catch(e){}}
function gouv469(id){gouvFin469();if(typeof p3Charge!=='function'||typeof scene==='undefined')return;const ann=(S&&S.year)||1700,[lo,la]=ann>=1738?[55.451,-20.880]:[55.270,-21.010];
 let x,z;try{[x,z]=xz(lo,la)}catch(e){return}const A={g:new THREE.Group(),id,t0:performance.now()};GV469.o=A;
 p3Charge('gouverneur').then(()=>p3Instance('gouverneur')).then(I=>{if(GV469.o!==A)return;const s=I.g.scene;s.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(s),h=(b.max.y-b.min.y)||1.7,k=.16/h;
  s.scale.setScalar(k);s.position.y=-b.min.y*k;A.g.add(s);
  // sa table et sa chaise, à l'échelle
  const bois=new THREE.MeshLambertMaterial({color:0x5a3a24});const tb=new THREE.Mesh(new THREE.BoxGeometry(.9,.05,.6),bois);tb.scale.setScalar(k);tb.position.set(0,.74*k,.55*k);A.g.add(tb);
  [[-.4,.3],[.4,.3],[-.4,.8],[.4,.8]].forEach(([u,w])=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.05,.72,.05),bois);p.scale.setScalar(k);p.position.set(u*k,.36*k,w*k);A.g.add(p)});
  const pap=new THREE.Mesh(new THREE.PlaneGeometry(.3,.22),new THREE.MeshLambertMaterial({color:0xf0e8d0}));pap.rotation.x=-Math.PI/2;pap.scale.setScalar(k);pap.position.set(.1*k,.77*k,.45*k);A.g.add(pap);
  const L=I.g.animations||[],a=L.find(c=>c.name==='assis')||L.find(c=>c.name==='repos_debout')||L[0];if(a)I.mx.clipAction(a).play();A.mx=I.mx;
  A.g.position.set(x+.1,Math.max(0,typeof altTri==='function'?altTri(x,z):0)*VX,z+.05);try{A.g.rotation.y=Math.atan2(cam.position.x-x,cam.position.z-z)}catch(e){}scene.add(A.g);
  let last=performance.now();const tick=()=>{if(GV469.o!==A)return;const n=performance.now();A.mx.update(Math.min(.05,(n-last)/1000));last=n;const m=$('modal');
   if(n-A.t0>45000||!m||m.hidden||(S&&S.evq&&S.evq[0]!==A.id)){gouvFin469();return}requestAnimationFrame(tick)};tick()}).catch(()=>{if(GV469.o===A)GV469.o=null})}
// une carte d'histoire qui parle du gouverneur le montre
setInterval(()=>{try{if(!S||!S.evq||!S.evq.length)return;const m=$('modal');if(!m||m.hidden)return;const id=S.evq[0];if(GV469.id===id)return;GV469.id=id;const e=EV[id];if(!e)return;
 const txt=String(e.t||'')+' '+String(e.b||'');if(/gouverneur/i.test(txt))gouv469(id)}catch(e){}},700);
// le modèle du gouverneur pour les personnes ainsi nommées
{const m0=p3Modele;p3Modele=function(p){try{if(p&&/gouverneur/i.test((p.n||'')+' '+(p.role||'')+' '+(p.metier||'')))return 'gouverneur'}catch(e){}return m0.apply(this,arguments)}}
// une vie à incarner
try{Object.assign(INC287,{vieGouv:{n:'Le gouverneur',sous:'Une matinée au Conseil de Bourbon — 1738',fin:{f:'libre'},ch:[
 {t:'Le Conseil de Saint-Denis',an:'1738',role405:'gouverneur',hr405:7.5,heros:{n:'le gouverneur',m:'gouverneur'},comp:[],obj:'Traverser Saint-Denis jusqu’à la salle du Conseil avant huit heures',b0:0,b1:0,chas:0,faux:0,
  route:[[55.447,-20.876],[55.450,-20.879],[55.452,-20.881]],
  intro:'1738. La Compagnie des Indes vient de faire de Saint-Denis le chef-lieu de l’île. Vous êtes son gouverneur : ce matin, le Conseil doit statuer sur les détachements contre les marrons, le prix du café et les lettres du navire qui part demain.',
  finT:'Le Conseil siège. Les décisions de ce matin pèseront sur des centaines de vies, dans les Hauts comme sur les habitations.',
  v:'Reconstitution 🎮 : le gouverneur est un personnage inventé. ✅ Saint-Denis devient le siège du gouvernement en 1738 ; ✅ le Conseil supérieur de Bourbon décidait des détachements, des règlements et des prix pour le compte de la Compagnie.'}]}});
 const L=typeof VIES406!=='undefined'?VIES406:null;if(L&&Array.isArray(L)&&!L.includes('vieGouv'))L.push('vieGouv')}catch(e){console.warn('p469',e)}
try{Object.assign(window.TR363=window.TR363||{},{"Le gouverneur":"The governor","Le Conseil de Saint-Denis":"The Council of Saint-Denis"})}catch(e){}
