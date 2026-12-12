// ===== p613 : l'incarnation de Mme Desbassayns (et des autres maîtres), remarques du 05/12 =====
// « l'habitation vide, transparente de l'intérieur ; le porteur qui bouge avec la souris — non, en donnant un ordre, puis il va ;
//   c'est quoi la plaque blanche ? comme la barre qui traverse la dame ; des personnages en rond et triangle, comme des plantes ;
//   d'autres assis dans le vide à ne rien faire quand la dame passe, et un blocage ; le rocher me demande un E et bloque. »
// 1. Le manchy : plus de dais (la « plaque blanche »), le siège pend plus bas sous la perche, la perche passe au-dessus de la tête.
//    On ne le dirige plus au clavier ni à la souris : O ordonne aux porteurs d'avancer (le long du sentier, vers l'objectif),
//    O encore les arrête ; M descend. La souris ne fait que regarder.
// 2. Les gestes du marron (enjamber le tronc, se glisser dans la faille, passer à gué : p467) ne sont plus posés sur le chemin
//    d'une maîtresse, d'un colon, d'un commandeur ou d'un gouverneur : c'était le « rocher qui demande E et bloque ».
// 3. La maison de maître : murs et toit visibles de l'intérieur, et des meubles (table, chaises, buffet, armoire, lit de repos).
// 4. Les travailleurs des champs : de loin, des silhouettes ; de près (moins de 40 m), de vrais personnages qui travaillent.
//    🗣 La règle du jeu « jamais maîtres et esclaves des champs dans la même scène » vaut pour les scènes composées ;
//    ici la maîtresse fait le tour de l'habitation : les travailleurs sont au loin dans les champs, à leur tâche.
// 5. Qui est assis l'est sur un banc. Au passage du maître ou de la maîtresse, les gens assis se lèvent. ✅ Les témoignages
//    décrivent la déférence exigée devant les maîtres ; 🎮 le geste précis est une mise en scène du jeu.
function maitre613(I){try{const r=role405(I);return /maitresse|colon|gouverneur|commandeur/.test(r)||(typeof porte587==='function'&&porte587(I))}catch(e){return false}}
// --- 1. le manchy ---
manchy587=function(I){const an=annee532(I.C)||1800,g=new THREE.Group(),bois=new THREE.MeshLambertMaterial({color:0x5a3a22}),corde=new THREE.MeshLambertMaterial({color:0x8a7a5a});
 const perche=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,4.2,6),bois);perche.rotation.x=Math.PI/2;perche.position.y=1.62;g.add(perche);
 const siege=new THREE.Mesh(new THREE.BoxGeometry(.62,.06,.7),bois);siege.position.y=.3;g.add(siege);const dos=new THREE.Mesh(new THREE.BoxGeometry(.62,.5,.05),bois);dos.position.set(0,.55,-.35);g.add(dos);
 for(const sx of [-1,1])for(const sz of [-1,1]){const a=new THREE.Vector3(sx*.3,.33,sz*.33),b=new THREE.Vector3(0,1.6,sz*.5),c=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,a.distanceTo(b),4),corde);c.position.copy(a).add(b).multiplyScalar(.5);c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());g.add(c)}
 I.S3.add(g);const m=an>=1848?'indien':'jeune_pagne';const P=[];for(const s of [-1,1]){const o={m,x:0,z:0,ang:0,clip:'marche',s};try{sc581Pose(I,o)}catch(e){}P.push(o)}return {g,P,libre:an>=1848}};
const MV613=new Set(['z','w','s','q','d','a']);
addEventListener('keydown',e=>{try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.M587||!I.M587.on||I.pause)return;const k=(e.key||'').toLowerCase();
 if(k==='o'&&!e.repeat){const M=I.M587;M.go=!M.go;incMsg287(M.go?'« Allez ! » Les porteurs se mettent en marche, le long du sentier.':'« Halte ! » Les porteurs s’arrêtent.');e.preventDefault();e.stopImmediatePropagation();return}
 if(MV613.has(k)){e.preventDefault();e.stopImmediatePropagation();if(I.M587.go){I.M587.go=false;incMsg287('« Halte ! » Les porteurs s’arrêtent.');return}/* v596 : Z/Q/S/D arrêtent les porteurs (ce gestionnaire passait avant celui de p614, qui ne recevait jamais la touche) */const t=performance.now();if(t-(I.M587.tip613||0)>5000){I.M587.tip613=t;incMsg287('Sur le manchy, on ne marche pas : O pour ordonner aux porteurs d’avancer ou de s’arrêter, M pour descendre.')}}}catch(x){}},true);
{const b0=incBoucle287;incBoucle287=function(){const I=typeof INC!=='undefined'?INC:null;
  // avant l'image : le manchy avance seul sur l'ordre donné ; sinon il ne bouge pas, même quand la souris tourne la vue
  try{const M=I&&I.M587;if(M&&M.on&&I.h&&!I.pause&&!I.fini){const h=I.h;['z','w','s','q','d','a'].forEach(k=>{if(I.keys)I.keys[k]=0});if(M.ang613==null)M.ang613=h.ang||0;
    const now=performance.now(),dt=Math.min(.25,(now-(M.t613||now))/1000);M.t613=now;
    if(M.go&&I.P&&I.N>1){let bi=M.pi613||0,bd=1e9;for(let i=Math.max(0,bi-30);i<Math.min(I.N,bi+60);i++){const d=Math.hypot(I.P[i][0]-h.x,I.P[i][1]-h.z);if(d<bd){bd=d;bi=i}}M.pi613=bi;
     const j=Math.min(I.N-1,bi+5),tx=I.P[j][0],tz=I.P[j][1],dx=tx-h.x,dz=tz-h.z,L=Math.hypot(dx,dz);
     if(bi>=I.N-2||L<.3){M.go=false;incMsg287('Les porteurs s’arrêtent : on est arrivé.')}else{const v=1.5*dt;h.x+=dx/L*Math.min(v,L);h.z+=dz/L*Math.min(v,L);M.ang613=Math.atan2(dx,dz);M.marche613=1}}else M.marche613=0;
    h.ang=M.ang613}else if(M&&!M.on){M.go=false;M.ang613=null}}catch(e){}
  const r=b0.apply(this,arguments);
  try{const M=I&&I.M587;if(M&&M.on&&I.h){const ch=I.h.root&&I.h.root.children[0];if(ch&&ch.userData.y587!==undefined)ch.position.y=ch.userData.y587-.12/(I.h.root.scale.y||1)}}catch(e){}
  return r}}
// les porteurs marchent quand le manchy avance sur l'ordre donné (p587 les croyait à l'arrêt, faute de touche tenue) ;
// ils avancent à 1,5 m/s quelle que soit la cadence d'images (dt plafonné à 0,25 s)
{const c0=sc581Clip;sc581Clip=function(o,c){try{const I=typeof INC!=='undefined'?INC:null,M=I&&I.M587;if(M&&M.on&&M.P&&M.P.includes(o))c=M.marche613?'marche':'repos_debout'}catch(e){}return c0.call(this,o,c)}}
// --- 2. pas de gestes de fuite sur le chemin des maîtres ---
// v592 : seulement pour le fugitif (rôle marron) — le gué et ses pierres étaient aussi posés dans les rues de Saint-Denis en 1963 (Michel Debré)
{const g0=gow467;gow467=function(I){const r=g0.apply(this,arguments);try{let ro='';try{ro=role405(I)}catch(e){}if(I&&I.gestes467&&(maitre613(I)||ro!=='marron')){I.gestes467.forEach(G=>{try{G.g.parent&&G.g.parent.remove(G.g)}catch(e){}});I.gestes467=[]}}catch(e){}return r}}
// --- 3. la maison : visible de l'intérieur, meublée ---
function meubles613(M){const d=M.userData.maison584;if(!d)return;M.traverse(o=>{if(o.material&&!o.userData.meuble613){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m.side!==THREE.DoubleSide){m.side=THREE.DoubleSide;m.needsUpdate=true}})}});if(M.userData.meu613)return;M.userData.meu613=1;
 const g=new THREE.Group(),bois=new THREE.MeshLambertMaterial({color:0x5a3a24}),clair=new THREE.MeshLambertMaterial({color:0x8a6a44}),drap=new THREE.MeshLambertMaterial({color:0xe8e0cc}),y=d.SB+.02;
 const B=(w,h,p,x,yy,z,m)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,p),m||bois);b.position.set(x,y+yy,z);g.add(b);return b};
 // la salle : la table et ses chaises
 B(2.2,.06,1,0,.76,0,clair);for(const sx of [-.95,.95])for(const sz of [-.4,.4])B(.06,.74,.06,sx,.37,sz);
 for(const [cx,cz,a] of [[-.6,-.85,0],[.6,-.85,0],[-.6,.85,Math.PI],[.6,.85,Math.PI],[-1.5,0,Math.PI/2],[1.5,0,-Math.PI/2]]){const c=new THREE.Group();const s=new THREE.Mesh(new THREE.BoxGeometry(.42,.05,.42),bois);s.position.y=.45;c.add(s);const dd=new THREE.Mesh(new THREE.BoxGeometry(.42,.55,.04),bois);dd.position.set(0,.72,-.2);c.add(dd);for(const px of [-.18,.18])for(const pz of [-.18,.18]){const p=new THREE.Mesh(new THREE.BoxGeometry(.04,.45,.04),bois);p.position.set(px,.22,pz);c.add(p)}c.position.set(cx,y,cz);c.rotation.y=a;g.add(c)}
 // le buffet et l'armoire contre le mur du fond, le lit de repos (la méridienne) dans l'angle
 B(1.6,.9,.5,-d.W/4,.45,-d.D/2+.45);B(1.1,2.1,.55,d.W/4,1.05,-d.D/2+.45);B(.06,1.9,.02,d.W/4,1.05,-d.D/2+.17,clair);
 B(1.9,.35,.8,-d.W/2+1.4,.25,d.D/2-.8,clair);B(1.9,.12,.8,-d.W/2+1.4,.48,d.D/2-.8,drap);B(.1,.5,.8,-d.W/2+.5,.6,d.D/2-.8,clair);
 g.traverse(o=>{o.userData.meuble613=1});M.add(g)}
setInterval(()=>{try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.mais584)return;I.mais584.forEach(meubles613)}catch(e){}},1000);
// --- 4. les travailleurs des champs : de vrais personnages quand on s'approche ---
{const b0=incBoucle287;incBoucle287=function(){const I=typeof INC!=='undefined'?INC:null;const r=b0.apply(this,arguments);try{const T=I&&I.trav586;if(!T||!I.h)return r;
  const now=performance.now(),dt=Math.min(.05,(now-(T.t613||now))/1000);T.t613=now;if(!T.pool613)T.pool613=[];const pool=T.pool613,o3=new THREE.Object3D(),R=40;
  if(!T.n613||now-T.n613>700){T.n613=now;const pr=T.P.map(([lx,lz],i)=>{const [x,z]=T.W(lx,lz);return [Math.hypot(x-I.h.x,z-I.h.z),i,x,z]}).filter(a=>a[0]<R).sort((a,b)=>a[0]-b[0]).slice(0,8);T.proche613=new Set(pr.map(a=>a[1]));
   const M=['jeune_pagne','femme_travail','homme_chemise'],C=['houe','canne','houe','cueillir_sol'];
   pr.forEach(([d,i,x,z],k)=>{let o=pool[k];if(!o){o={m:M[k%3],x,z,ang:0,clip:C[k%4]};pool[k]=o;try{sc581Pose(I,o)}catch(e){}}o.i=i;o.x=x;o.z=z;o.ang=T.P[i][2]});for(let k=pr.length;k<pool.length;k++)pool[k].i=-1}
  pool.forEach(o=>{if(!o.root)return;const vis=o.i>=0;o.root.visible=vis;if(!vis)return;o.root.position.set(o.x,I.hAt(o.x,o.z),o.z);o.root.rotation.y=o.ang;if(o.mx)o.mx.update(dt)});
  if(T.proche613&&T.proche613.size){o3.scale.set(0,0,0);T.proche613.forEach(i=>{o3.updateMatrix();T.corps.setMatrixAt(i,o3.matrix);T.tete.setMatrixAt(i,o3.matrix)});T.corps.instanceMatrix.needsUpdate=true;T.tete.instanceMatrix.needsUpdate=true}
 }catch(e){}return r}}
// --- 5. assis sur un banc ; debout au passage du maître ---
{const p0=sc581Pose;sc581Pose=function(I,o){const r=p0.apply(this,arguments);try{if(I&&I.S3&&I.k!=='table427'/* v651 : à la table, un seul siège (p440) — plus de billot créé puis caché */&&o&&/^(assis|s_asseoir)$/.test(o.clip||'')&&!o.banc613){const b=new THREE.Mesh(new THREE.BoxGeometry(.55,.4,.45),new THREE.MeshLambertMaterial({color:0x6a4a2c}));b.position.set(o.x||0,(I.hAt?I.hAt(o.x||0,o.z||0):0)+.2,o.z||0);b.rotation.y=o.ang||0;I.S3.add(b);o.banc613=b}
  if(I&&o){(I.pnj613=I.pnj613||[]).push(o)}}catch(e){}return r}}
setInterval(()=>{try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.h||!I.pnj613||!maitre613(I))return;I.pnj613.forEach(o=>{if(!o.root||!o.banc613)return;const d=Math.hypot(o.root.position.x-I.h.x,o.root.position.z-I.h.z);
  if(d<8&&!o.leve613){o.leve613=1;o.c613=o.cl;sc581Clip(o,'repos_debout')}else if(d>13&&o.leve613){o.leve613=0;o.cl=null;sc581Clip(o,o.c613||'assis')}})}catch(e){}},400);
{const m0=incMsg287;incMsg287=function(t){try{if(typeof t==='string'&&/vous portent en manchy hors de la maison\. M : descendre ou remonter\./.test(t))t=t.replace('M : descendre ou remonter.','O : faire avancer ou arrêter les porteurs · M : descendre ou remonter.')}catch(e){}return m0.apply(this,arguments)}}
try{Object.assign(window.TR363=window.TR363||{},{'« Allez ! » Les porteurs se mettent en marche, le long du sentier.':'“Go on!” The bearers set off along the path.','« Halte ! » Les porteurs s’arrêtent.':'“Halt!” The bearers stop.','Les porteurs s’arrêtent : on est arrivé.':'The bearers stop: we have arrived.','Sur le manchy, on ne marche pas : O pour ordonner aux porteurs d’avancer ou de s’arrêter, M pour descendre.':'On the manchy you do not walk: O orders the bearers to go on or stop, M to get down.','O : faire avancer ou arrêter les porteurs · M : descendre ou remonter.':'O: make the bearers go on or stop · M: get down or back on.'})}catch(e){}
