
// ===== p440 : s'asseoir sur quelque chose, poser un saisie qui épouse le sol, voir les mises, entendre les joueurs.
// · Le saisie n'est plus une planche : une toile souple qui suit le relief (table de cartes, nattes du camp).
// · Qui s'assoit a un siège sous lui, à la hauteur de son bassin : banc (gouverneur, colons, curé), tronc (anciens),
//   marmite renversée (Grand-mère Kal), galet ou caisse retournée (les autres) — à la table de cartes, au camp, en incarnation.
// · Devant-derrière : les mises se voient (l'objet vole de la main du joueur vers le tas), les paiements aussi, et les
//   joueurs parlent (bulles). Les paroles sont en français, en attendant les tournures créoles de l'auteur (PAROLES440). =====
// ---------- le saisie souple ----------
function drape440(m,hW,lift){try{m.updateMatrixWorld(true);const g=m.geometry,a=g.attributes.position,M=m.matrixWorld,Mi=new THREE.Matrix4().copy(M).invert(),v=new THREE.Vector3();
 for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(M);v.y=hW(v.x,v.z)+(lift||.03);v.applyMatrix4(Mi);a.setXYZ(i,v.x,v.y,v.z)}a.needsUpdate=true;g.computeVertexNormals()}catch(e){}}
try{const n0=natte350;natte350=function(w,d){const m=n0.apply(this,arguments);try{m.geometry.dispose();m.geometry=new THREE.PlaneGeometry(w||1.8,d||1.2,16,12).rotateX(-Math.PI/2);m.userData.drape440=1;m.material.side=THREE.DoubleSide}catch(e){}return m}}catch(e){}
{const c0=vpCamp152;vpCamp152=function(V){const r=c0.apply(this,arguments);try{V.sc.updateMatrixWorld(true);V.sc.traverse(o=>{if(o.isMesh&&o.userData.drape440)drape440(o,(x,z)=>V.h(x,z),.035)})}catch(e){}return r}}
// ---------- les sièges ----------
function sorte440(m){m=m||'';if(/gouverneur|p7_colon|colone|pretre|jeune_colon|enfant_colon|desbassayns/.test(m))return 'banc';if(/vieux|vieille/.test(m))return 'tronc';if(/kal/.test(m))return 'marmite';return ['galet','caisse','galet','tronc'][(m.length*7)%4]}
function siege440(k,h){const g=new THREE.Group(),M=c=>new THREE.MeshLambertMaterial({color:c});h=Math.max(.12,h);
 if(k==='banc'){const p=new THREE.Mesh(new THREE.BoxGeometry(1.1,.06,.34),M(0x6a4a2a));p.position.y=h-.03;g.add(p);for(const x of[-.45,.45]){const l=new THREE.Mesh(new THREE.BoxGeometry(.07,h-.06,.28),M(0x5a3a22));l.position.set(x,(h-.06)/2,0);g.add(l)}}
 else if(k==='tronc'){const t=new THREE.Mesh(new THREE.CylinderGeometry(h/2,h/2*1.05,1,10),M(0x6a4a2c));t.rotation.z=Math.PI/2;t.position.y=h/2;g.add(t);const c=new THREE.Mesh(new THREE.CircleGeometry(h/2*.95,10),M(0xb08a5a));c.position.set(.501,h/2,0);c.rotation.y=Math.PI/2;g.add(c)}
 else if(k==='marmite'){const m=new THREE.Mesh(new THREE.SphereGeometry(.3,14,8,0,6.29,0,Math.PI/2),new THREE.MeshLambertMaterial({color:0x221c18,side:THREE.DoubleSide}));m.scale.y=h/.3;g.add(m)}
 else if(k==='caisse'){const b=new THREE.Mesh(new THREE.BoxGeometry(.5,h,.42),M(0x8a6a44));b.position.y=h/2;g.add(b);for(let i=1;i<4;i++){const l=new THREE.Mesh(new THREE.BoxGeometry(.51,.012,.43),M(0x4a3420));l.position.y=h*i/4;g.add(l)}}
 else{/* v649 : « Ti Jean traverse son galet » (l'auteur) — le galet se proportionne au bassin : plus petit pour un petit, ses jambes passent devant */const kk=Math.min(1,h/.5)*.8;const s=new THREE.Mesh(new THREE.DodecahedronGeometry(.32,1),M(0x7a726a));s.scale.set(1.1*kk,h/.64*1.05,kk);s.position.y=h*.5;g.add(s);g.userData.galet649=kk}
 g.userData.siege440=1;return g}
// sous le bassin : on mesure la hanche une fois la pose prise, et l'on glisse le siège dessous
function assoit440(o,sc,hW,m){try{if(!o.root)return;const assis=o.clip==='assis'||o.clip==='s_asseoir';if(!assis){if(o.sg440)o.sg440.visible=false;o.t440=0;return}
  const now=performance.now();if(!o.t440)o.t440=now;if(now-o.t440<(o.clip==='s_asseoir'?7600:350))return;
  if(!o.hips440)o.root.traverse(b=>{if(b.isBone&&b.name==='Hips'&&!o.hips440)o.hips440=b});if(!o.hips440)return;const v=o.hips440.getWorldPosition(new THREE.Vector3()),g0=hW(v.x,v.z),h=v.y-g0-.1;
  if(o.sg440&&Math.hypot(o.sg440.position.x-v.x,o.sg440.position.z-v.z)<.15&&o.sg440.visible)return;if(h<.1){if(o.sg440)o.sg440.visible=false;return}
  if(o.sg440)sc.remove(o.sg440);const s=siege440(sorte440(m||(o.d&&o.d.m)||o.n||o.m||''),h);{/* v649 : sous les fesses, pas sous les cuisses : le siège recule à l'opposé des genoux, et un galet ne s'étend pas jusqu'aux genoux (« Ti Jean traverse son galet ») */let kx=0,kz=0,nk=0;o.root.traverse(b=>{if(b.isBone&&/(Left|Right)Leg$/.test(b.name)){const w=b.getWorldPosition(new THREE.Vector3());kx+=w.x;kz+=w.z;nk++}});let px=v.x,pz=v.z;if(nk){kx/=nk;kz/=nk;const dx=v.x-kx,dz=v.z-kz,d=Math.hypot(dx,dz);if(d>.03){px+=dx/d*.06;pz+=dz/d*.06;if(s.userData.galet649){const k=Math.max(.35,Math.min(1,(d+.06)*.8/(.35*s.userData.galet649)));s.children.forEach(c=>{c.scale.x*=k;c.scale.z*=k})}}}s.position.set(px,g0,pz)}s.rotation.y=(o.root.rotation.y||0);/* v650 : « Ti Paul dans sa caisse, Madame Payet derrière son tronc » (l'auteur) — le siège ne doit contenir ni genou ni jambe : on mesure les genoux dans le repère du siège ; s'ils sont dedans, le siège s'amincit (jusqu'à 45 %), puis recule d'au plus 12 cm */try{const p0=s.position.clone(),r0=s.rotation.y;s.position.set(0,0,0);s.rotation.y=0;s.updateMatrixWorld(true);const Bx=new THREE.Box3().setFromObject(s);let ex=Math.max(Math.abs(Bx.min.x),Math.abs(Bx.max.x)),ez=Math.max(Math.abs(Bx.min.z),Math.abs(Bx.max.z));s.position.copy(p0);s.rotation.y=r0;s.updateMatrixWorld(true);
   const G=[];o.root.traverse(b=>{if(b.isBone&&/(Left|Right)(Leg|Foot)$/.test(b.name))G.push(s.worldToLocal(b.getWorldPosition(new THREE.Vector3())))});const top=Bx.max.y;let kz=1e9;G.forEach(q=>{if(q.y<top+.05&&Math.abs(q.x)<ex+.04)kz=Math.min(kz,Math.abs(q.z))});
   if(kz<ez+.04){const k=Math.max(.45,(kz-.04)/ez);s.scale.z*=k;ez*=k;if(kz<ez+.04){const rec=Math.min(.12,ez+.04-kz),f=G.length?Math.sign(G.reduce((a,q)=>a+q.z,0))||1:1;s.translateZ(-f*rec)}}}catch(e){}/* v575 : le siège est en travers, sous les cuisses (gauche-droite) ; avant, tourné d'un quart, le tronc passait entre les jambes */sc.add(s);o.sg440=s}catch(e){}}
// au camp (vue du camp)
{const vl=vpVilBoucle;vpVilBoucle=function(dt){vl.apply(this,arguments);try{const V=VP;(V.vil||[]).forEach(o=>assoit440(o,V.sc,(x,z)=>V.h(x,z),o.n))}catch(e){}}}
// en incarnation (compagnons) et à la table de cartes
{const b0=incBoucle287;incBoucle287=function(){const I=INC;const r=b0.apply(this,arguments);try{if(!I||INC!==I)return r;const L=I.k==='table427'&&typeof T427!=='undefined'&&T427.tous?T427.tous:(I.cps||[]);L.forEach(o=>assoit440(o,I.S3,I.hAt,(o.d&&o.d.m)||o.m));
  if(I.k==='table427')mises440(I)}catch(e){}return r}}
// ---------- Devant-derrière : le saisie souple, les mises visibles, les paroles ----------
const PAROLES440={annonce:['Le {c} !','Je dis : {c}.','{c}, et rien d’autre !'],mise:['{o}, sur {s} !','Je mets {o} {s}.','Tiens : {o}, {s}.'],passe:['Je passe.','Pas cette fois.','Je regarde.'],
 tire:['Devant… derrière…','Regardez bien.','Une devant, une derrière.'],gagne:['Ha ! C’est pour moi.','Le tas est à moi !','Je le savais.'],perd:['Aïe…','La prochaine, je l’aurai.','Pas de chance.'],libere:['Ce papier ne vaut plus rien : tu es libre.']};
function dit440(k,i,rep){try{const T=T427,o=T.tous&&T.tous[i];if(!o||!T.I)return;const L=PAROLES440[k]||[k],t=L[Math.floor(Math.random()*L.length)].replace(/\{(\w)\}/g,(_,c)=>(rep&&rep[c])||'');
 const cv=document.createElement('canvas');cv.width=640;cv.height=150;const x=cv.getContext('2d');x.font='600 40px Georgia,serif';const w=Math.min(600,x.measureText(t).width+50);x.fillStyle='rgba(250,244,228,.96)';x.strokeStyle='#5a4628';x.lineWidth=4;
 const X0=(640-w)/2;x.beginPath();x.roundRect?x.roundRect(X0,10,w,90,26):x.rect(X0,10,w,90);x.fill();x.stroke();x.beginPath();x.moveTo(300,98);x.lineTo(320,140);x.lineTo(345,98);x.fillStyle='rgba(250,244,228,.96)';x.fill();x.fillStyle='#2a1a0a';x.textAlign='center';x.textBaseline='middle';x.fillText(t,320,56);
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthTest:false,sizeAttenuation:false}));s.scale.set(.36,.084,1);s.renderOrder=6;
 if(o.bul440)T.I.S3.remove(o.bul440);o.bul440=s;parle440(t,i);T.I.S3.add(s);s.position.set(o.x,T.I.hAt(o.x,o.z)+2.05,o.z);setTimeout(()=>{try{T.I.S3.remove(s);if(o.bul440===s)o.bul440=null}catch(e){}},2600)}catch(e){}}
// les objets misés, en 3D
function objet440(k){const g=new THREE.Group(),M=c=>new THREE.MeshLambertMaterial({color:c});
 if(k==='piastre'){for(let i=0;i<3;i++){const p=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.012,14),M(0xd8b040));p.position.y=.006+i*.013;g.add(p)}}
 else if(k==='cafe'||k==='riz'){/* v653 : « des boules » — un vrai petit sac de toile (gony), fond plat, ventru, col noué d'une ficelle, toile froissée au-dessus */
  const P=[[0,0],[.05,0],[.075,.01],[.088,.04],[.09,.08],[.082,.12],[.06,.15],[.03,.168],[.022,.175],[.03,.185],[.045,.2],[.04,.215],[.0,.212]].map(p=>new THREE.Vector2(p[0],p[1]));
  const ge=new THREE.LatheGeometry(P,12);ge.scale(1,1,.82);const pa=ge.attributes.position;for(let i=0;i<pa.count;i++){const x=pa.getX(i),y=pa.getY(i),z=pa.getZ(i),a=Math.atan2(z,x),n=(Math.sin(a*5+y*40)*.5+Math.sin(a*3.1-y*23)*.5)*(y>.17?.012:.004);pa.setX(i,x*(1+n/.06));pa.setZ(i,z*(1+n/.06))}ge.computeVertexNormals();
  const sac=new THREE.Mesh(ge,M(k==='cafe'?0x7a6040:0xc2a878));g.add(sac);const fi=new THREE.Mesh(new THREE.TorusGeometry(.025,.005,5,12),M(0x5a4628));fi.rotation.x=Math.PI/2;fi.position.y=.174;g.add(fi)}
 else if(k==='titre'){const t=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.2,8),M(0xf0e8d0));t.rotation.z=Math.PI/2;t.position.y=.025;g.add(t);const r=new THREE.Mesh(new THREE.TorusGeometry(.027,.006,5,10),M(0xa02020));r.rotation.y=Math.PI/2;r.position.y=.025;g.add(r)}
 else if(k==='bijou'){const r=new THREE.Mesh(new THREE.TorusGeometry(.03,.009,6,14),M(0xe0c040));r.rotation.x=Math.PI/2;r.position.y=.01;g.add(r)}
 else if(k==='cierge'){const c=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,.18,8),M(0xf4f0e0));c.position.y=.09;g.add(c);const f=new THREE.Mesh(new THREE.SphereGeometry(.012,6,5),new THREE.MeshBasicMaterial({color:0xffb040}));f.position.y=.19;g.add(f)}
 else if(k==='poule'||k==='solitaire'){const T=typeof M393!=='undefined'&&M393.creche_poule_noire;if(T&&k==='poule'){const o=clone104(T,.16);g.add(o)}else if(k==='poule'){/* v586 : une vraie petite poule noire (corps, queue relevée, tête, crête, bec, pattes) au lieu d'une boule */const P=M(0x1a1a1a),b=new THREE.Mesh(new THREE.SphereGeometry(.055,10,8).scale(1.35,1,1),P);b.position.y=.075;g.add(b);const q=new THREE.Mesh(new THREE.ConeGeometry(.035,.08,6),P);q.position.set(-.075,.11,0);q.rotation.z=.9;g.add(q);const t=new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),P);t.position.set(.07,.13,0);g.add(t);const cr=new THREE.Mesh(new THREE.BoxGeometry(.03,.02,.008),M(0xc02020));cr.position.set(.07,.163,0);g.add(cr);const be=new THREE.Mesh(new THREE.ConeGeometry(.009,.025,4),M(0xd8a030));be.rotation.z=-Math.PI/2;be.position.set(.105,.128,0);g.add(be);[-1,1].forEach(z=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,.04,4),M(0xd8a030));p.position.set(0,.02,z*.02);g.add(p)})}
 else{const b=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6).scale(1.3,1,1),M(0x8a7a6a));b.position.y=.07;g.add(b)}}
 else if(k==='miel'){const j=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,.09,10),M(0xc88a20));j.position.y=.045;g.add(j)}
 else if(k==='plumes'){for(let i=0;i<3;i++){const p=new THREE.Mesh(new THREE.ConeGeometry(.012,.16,4),M(0x5a4a3a));p.position.set(i*.025,.02,0);p.rotation.z=1.3;g.add(p)}}
 else{const p=new THREE.Mesh(new THREE.SphereGeometry(.04,8,6),M(0x3a2a1a));p.position.y=.04;g.add(p)}g.userData.t652=1;return g}
function vol440(I,obj,a,b,fin,hh){if(hh==null)hh=.35;const t0=performance.now(),D=650;I.S3.add(obj);const f=()=>{if(INC!==I)return;const u=Math.min(1,(performance.now()-t0)/D);obj.position.set(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u+Math.sin(u*Math.PI)*hh,a[2]+(b[2]-a[2])*u);if(u<1)requestAnimationFrame(f);else fin&&fin()};f()}
function siegeMain440(i){const T=T427,o=T.tous[i],c=T.c;if(!o)return [c[0],c[1]+.6,c[2]];return [o.x+(c[0]-o.x)*.25,T.I.hAt(o.x,o.z)+.75,o.z+(c[2]-o.z)*.25]}
function mises440(I){const T=T427,G=T.G;if(!G||!T.c)return;T.m440=T.m440||{};T.tok440=T.tok440||[];
 // le saisie souple (une fois)
 if(!T.nat440){T.nat440=1;I.S3.traverse(o=>{if(o.isMesh&&o.geometry&&o.geometry.type==='PlaneGeometry'&&o.geometry.parameters&&o.geometry.parameters.width===1.9){const p=o.geometry.parameters;o.geometry.dispose();o.geometry=new THREE.PlaneGeometry(1.9,1.45,24,18);o.material.side=THREE.DoubleSide;o.children.slice().forEach(ch=>o.remove(ch));drape440(o,I.hAt,.035)}})}
 Object.keys(G.mise||{}).forEach(i=>{const m=G.mise[i];const cle=i+':'+m.cote+':'+m.k+':'+(G.n440||0);if(T.m440[cle])return;T.m440[cle]=1;
  const pile=T.sieges[m.cote==='d'?G.adv:G.gag],c=T.c,b=[c[0]+(pile[0]-c[0])*.42+(Math.random()-.5)*.25,c[1]+.04,c[2]+(pile[1]-c[2])*.42+(Math.random()-.5)*.25],ob=objet440(m.k),a0=tas652(I,+i,m.k);ob.userData.m652={i:+i,k:m.k};ob.position.set(...a0);geste652(I,+i,a0);setTimeout(()=>{if(INC!==I)return;T.tok440.push(ob);vol440(I,ob,tas652(I,+i,m.k),b,null,+i===T.moi?.1:.35)},330);/* depuis son propre tas : bas, sous ses yeux, sans passer devant */
  dit440('mise',+i,{o:OBJ427[m.k][2],s:m.cote==='d'?'devant':'derrière'})})}
// les paroles et les paiements aux bons moments
{const a0=annonce427;annonce427=function(r,c){const res=a0.apply(this,arguments);try{dit440('annonce',T427.G.adv,{c:nomCarte425(r,c)+(c==null?' tout court':'')})}catch(e){}return res}}
{const t0=tirage427;tirage427=function(){try{dit440('tire',T427.G.gag)}catch(e){}return t0.apply(this,arguments)}}
{const d0=donne427;donne427=function(de,a,k){const G=T427.G,i=G.J.indexOf(de),j=G.J.indexOf(a),n652=(a.inv[k]||0);const r=d0.apply(this,arguments);try{const I=T427.I;if(I&&i>=0&&j>=0){paie652(I,i,j,k,n652);
   setTimeout(()=>dit440(/libre/.test(r)?'libere':'gagne',j),300);setTimeout(()=>dit440('perd',i),900)}}catch(e){}return r}}
{const p0=mise427;mise427=function(){try{const T=T427,G=T.G;const avant=Object.keys(G.mise||{}).length;setTimeout(()=>{try{}catch(e){}},0)}catch(e){}return p0.apply(this,arguments)}}
{const n0=nettoie427;nettoie427=function(){try{const T=T427;(T.tok440||[]).forEach(o=>{try{const m=o.userData.m652;if(m&&!m.pris&&T.I&&INC===T.I)retour652(T.I,o,m);else T.I.S3.remove(o)}catch(e){}});T.tok440=[];T.G.n440=(T.G.n440||0)+1}catch(e){}return n0.apply(this,arguments)}}

// la voix : la synthèse du navigateur, une voix par joueur (plus grave, plus aiguë, plus lente, plus vive) ; 🗣 pour couper
const VOIX440={on:true};try{VOIX440.on=localStorage.getItem('voix440')!=='0'}catch(e){}
function parle440(t,i){try{if(!VOIX440.on||!window.speechSynthesis)return;const L=speechSynthesis.getVoices().filter(v=>/^fr/i.test(v.lang));const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';
 if(L.length)u.voice=L[i%L.length];u.pitch=[.75,1.25,.9,1.1,.65,1.35][i%6];u.rate=[.9,1.05,.85,1.1,.8,1][i%6];u.volume=.9;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
{const b0=incBoucle287;incBoucle287=function(){const I=INC;const r=b0.apply(this,arguments);try{if(I&&I.k==='table427'&&I.el&&!I.el.querySelector('#v440')){const b=document.createElement('button');b.id='v440';b.className='bt sec';b.style.cssText='position:absolute;right:12px;top:12px;margin:0;z-index:5';
  const maj=()=>{b.textContent=VOIX440.on?'🗣 Voix':'🔇 Voix';b.title=VOIX440.on?'Les joueurs parlent (synthèse vocale du navigateur) : toucher pour couper':'Toucher pour entendre les joueurs'};maj();b.onclick=()=>{VOIX440.on=!VOIX440.on;try{localStorage.setItem('voix440',VOIX440.on?'1':'0')}catch(e){}if(!VOIX440.on)try{speechSynthesis.cancel()}catch(e){}maj()};I.el.appendChild(b)}}catch(e){}return r}}

// ---------- v652 : « les autres doivent avoir leurs réserves visibles autour d'eux, qu'ils prennent et mettent sur le jeu, pas qui apparaissent par magie »
// Chaque joueur a son tas posé par terre à sa droite : une pile par sorte de bien (piastres, café, poules…), autant d'objets qu'il en possède
// (6 au plus par pile). Une mise part de ce tas vers la natte ; un paiement part de la mise posée (ou du tas du perdant) et arrive sur le tas
// du gagnant ; à la fin de la manche, les mises gagnantes retournent sur le tas de leur joueur. Le tas compte : ce qu'on possède, moins ce
// qui est posé sur la natte, moins ce qui est encore en l'air vers lui — rien n'apparaît avant d'être arrivé.
function tasOu652(I,i,k){const T=T427,o=T.tous&&T.tous[i];if(!o)return [T.c[0],T.c[1],T.c[2]];const c=T.c,dx=c[0]-o.x,dz=c[2]-o.z,dl=Math.hypot(dx,dz)||1,ux=dx/dl,uz=dz/dl,sx=-uz,sz=ux;
 T.slot652=T.slot652||{};const ks=T.slot652[i]=T.slot652[i]||[];if(!ks.includes(k))ks.push(k);const n=ks.indexOf(k),col=n%2,lig=Math.floor(n/2)%4;const x=o.x+sx*(.32+col*.16)+ux*(.3-lig*.16),z=o.z+sz*(.32+col*.16)+uz*(.3-lig*.16);
 T.y652=T.y652||{};const cle=x.toFixed(2)+','+z.toFixed(2);if(T.y652[cle]==null){let y=I.hAt(x,z);try{const R=new THREE.Raycaster(new THREE.Vector3(x,y+1.2,z),new THREE.Vector3(0,-1,0),0,2);const h=R.intersectObjects(I.S3.children,true).find(h=>!h.object.isSkinnedMesh&&!h.object.isSprite&&h.object.visible&&!(h.object.userData&&h.object.userData.t652)&&!(h.object.parent&&h.object.parent.userData&&h.object.parent.userData.t652));if(h&&h.point.y>y-.05&&h.point.y<y+.4)y=h.point.y}catch(e){}T.y652[cle]=y}
 return [x,T.y652[cle],z]}
function tas652(I,i,k){const p=tasOu652(I,i,k),T=T427,G=T.G,j=G&&G.J[i];const n=Math.max(0,Math.min(6,vu652(i,k)));return [p[0],p[1]+.02+(k==='piastre'?n*.04:.06),p[2]]}
function vu652(i,k){const T=T427,G=T.G,j=G.J[i];if(!j)return 0;let n=j.inv[k]||0;(T.tok440||[]).forEach(o=>{const m=o.userData.m652;if(m&&m.i===i&&m.k===k&&!m.pris)n--});const a=T.att652&&T.att652[i+':'+k],r=T.att652&&T.att652['-'+i+':'+k];return n-(a||0)+(r||0)}
function paie652(I,i,j,k,avant){const T=T427,G=T.G;T.att652=T.att652||{};const ok=(G.J[j].inv[k]||0)>avant,cle=j+':'+k;
 let ob=(T.tok440||[]).find(o=>{const m=o.userData.m652;return m&&m.i===i&&m.k===k&&!m.pris});let a;
 let dl=0;if(ob){ob.userData.m652.pris=1;a=ob.position.toArray()}else{a=tas652(I,i,k);geste652(I,i,a);dl=330;ob=objet440(k);ob.userData.t652=1;ob.position.set(...a);T.att652['-'+i+':'+k]=(T.att652['-'+i+':'+k]||0)+1}
 if(ok)T.att652[cle]=(T.att652[cle]||0)+1;const b=tas652(I,j,k);setTimeout(()=>{if(INC!==I)return;if(dl)T.att652['-'+i+':'+k]--;vol440(I,ob,a,b,()=>{if(ok)T.att652[cle]=Math.max(0,T.att652[cle]-1);try{I.S3.remove(ob)}catch(e){}},(i===T.moi||j===T.moi)?.1:.35)},dl)}
function retour652(I,ob,m){const T=T427;T.att652=T.att652||{};const cle=m.i+':'+m.k;m.pris=1;T.att652[cle]=(T.att652[cle]||0)+1;vol440(I,ob,ob.position.toArray(),tas652(I,m.i,m.k),()=>{T.att652[cle]=Math.max(0,T.att652[cle]-1);try{I.S3.remove(ob)}catch(e){}},m.i===T.moi?.1:.35)}
// les tas eux-mêmes : refaits seulement quand ce qu'ils montrent change
function tasMaj652(I){const T=T427,G=T.G;if(!G||!T.tous||!T.c)return;if(T.gesI652!==I){T.gesI652=I;const r1=I.R.render.bind(I.R);I.R.render=(sc,cam)=>{try{bougeBras652()}catch(e){}return r1(sc,cam)}}if(T.tasI652!==I){T.tasI652=I;T.tas652={};T.y652={};T.slot652={};T.att652={}}
 G.J.forEach((j,i)=>{if(!T.tous[i])return;Object.keys(OBJ427).forEach(k=>{const n=Math.max(0,Math.min(6,vu652(i,k))),cle=i+':'+k;let e=T.tas652[cle];if(e&&e.n===n)return;if(!e&&!n)return;
  if(e){I.S3.remove(e.g)}const g=new THREE.Group();g.userData.t652=1;const p=tasOu652(I,i,k);g.position.set(...p);
  for(let q=0;q<n;q++){const o=objet440(k);o.userData.t652=1;if(k==='piastre')o.position.y=q*.04;else{const a=q*2.4,r=q?.06+.015*q:0;o.position.set(Math.cos(a)*r,0,Math.sin(a)*r);o.rotation.y=a}g.add(o)}
  I.S3.add(g);T.tas652[cle]={n,g}})})}
{const b0=incBoucle287;incBoucle287=function(){const r=b0.apply(this,arguments);try{const I=INC;if(I&&I.k==='table427'&&T427.I===I)tasMaj652(I)}catch(e){}return r}}
// v652 : le geste — le bras droit va chercher l'objet sur le tas (0,7 s), puis revient. Posé par-dessus l'animation assise, à chaque image.
function bras652(o){if(!o||!o.root)return null;if(o.bras652&&o.bras652.r===o.root&&o.bras652.a.parent)return o.bras652;let a=null,f=null,m=null,d=null,c=null,la=null,lf=null,lm=null;o.root.traverse(x=>{if(!x.isBone)return;const n=x.name.replace(/^mixamorig:?/i,'');if(n==='RightArm')a=x;else if(n==='RightForeArm')f=x;else if(n==='RightHand')m=x;else if(n==='LeftArm')la=x;else if(n==='LeftForeArm')lf=x;else if(n==='LeftHand')lm=x;else if(n==='Spine')d=x;else if(n==='Neck')c=x});if(!(a&&f&&m))return null;o.bras652={r:o.root,a,f,m,d,c,la,lf,lm};return o.bras652}/* pas de cache tant que le modèle n'est pas chargé */
function geste652(I,i,cible){const T=T427;T.ges652=T.ges652||[];T.ges652.push({i,c:new THREE.Vector3(...cible),t0:performance.now()});
}
function vise652(chaine,C,w){const A=new THREE.Vector3(),B=new THREE.Vector3(),Q=new THREE.Quaternion(),Qp=new THREE.Quaternion(),Qw=new THREE.Quaternion();
 chaine.forEach(([os,suiv,k])=>{if(!os||!suiv||!os.parent)return;os.updateMatrixWorld(true);os.getWorldPosition(A);suiv.getWorldPosition(B);const cur=B.sub(A).normalize(),des=C.clone().sub(A).normalize();
  Q.setFromUnitVectors(cur,des);Q.slerp(Qw.identity(),1-w*k);os.getWorldQuaternion(Qp);const nw=Q.multiply(Qp);os.parent.getWorldQuaternion(Qp);os.quaternion.copy(Qp.invert().multiply(nw));os.updateMatrixWorld(true)})}
function bougeBras652(){const T=T427,now=performance.now();T.ges652=(T.ges652||[]).filter(g=>now-g.t0<700);
 T.ges652.forEach(g=>{const o=T.tous&&T.tous[g.i],b=bras652(o);if(!b)return;const w=Math.sin(Math.PI*(now-g.t0)/700);
  vise652([[b.d,b.c,.4],[b.a,b.f,1],[b.f,b.m,.85]],g.c,w)});/* le dos se penche vers le tas, puis le bras et l'avant-bras s'y tendent */
 // v653 : « il ne prend pas les cartes » — celui qui tient le paquet le tient dans ses deux mains, devant lui, pendant que les cartes sortent
 try{const k=T.G&&T.G.gag,o=T.tous&&T.tous[k],b=bras652(o);const nw653=performance.now(),dt653=Math.min(.5,(nw653-(T.tt653||nw653))/1000);T.tt653=nw653;T.tp653=Math.max(0,Math.min(1,(T.tp653||0)+(T.tir?1:-1)*dt653*3));/* au temps réel : 1/3 s pour prendre le paquet */
  if(b&&b.la&&T.tp653>0&&T.paquet){const tb=tete427(o);if(!tb)return;const hy=tb.getWorldPosition(new THREE.Vector3()).y,r=o.root.getWorldPosition(new THREE.Vector3()),c=T.c,dx=c[0]-r.x,dz=c[2]-r.z,dl=Math.hypot(dx,dz)||1;
   const C=new THREE.Vector3(r.x+dx/dl*.34,r.y+(hy-r.y)*.45,r.z+dz/dl*.34),w=T.tp653;
   vise652([[b.a,b.f,1],[b.f,b.m,.9]],C,w);vise652([[b.la,b.lf,1],[b.lf,b.lm,.9]],C,w);
   const m=b.m.getWorldPosition(new THREE.Vector3()).add(b.lm.getWorldPosition(new THREE.Vector3())).multiplyScalar(.5);m.y+=.03;
   T.paquet.position.lerp(m,w);T.paquet.rotation.set(0,Math.atan2(dx,dz),0)}}catch(e){}}
