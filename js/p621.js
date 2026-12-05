// ===== p621 : « Devant-derrière » — chaque lieu a son décor, et la table ne montre plus les défauts signalés =====
// « décors similaires entre les choix ?? et d'autres erreurs » (captures : la grotte et le piton d'Anchaing se ressemblaient ;
// sa propre tête rouge bouchait le bas de l'écran ; les joueurs assis sur un cube traversé par une bûche ; des herbes à travers la natte).
//  · la caméra est derrière soi : on ne dessine plus sa propre tête (vue à la première personne, comme assis à la natte) ;
//  · un seul siège par joueur : celui de p440, posé sous les cuisses (les billots carrés de p613/p614 en plus disparaissent) ;
//  · plus d'herbe ni de buisson sur la natte et autour (rayon 2,6 m) ;
//  · un décor propre à chaque lieu : le piton d'Anchaing (rochers de basalte, brume, vue sur le vide), la grotte (voûte et lampe à huile,
//    déjà là), la gare de la Grande Chaloupe (quai de pierre, rails, lampadaire), la route de Cilaos (bitume, borne, parapet).
// 🎮 Mise en scène.
{const s0=scene427;scene427=function(I){const r=s0.apply(this,arguments);try{deco621(I)}catch(e){console.warn('p621',e)}return r}}
function deco621(I){const T=T427;if(!T||!T.c||T.d621===I)return;T.d621=I;const [cx,y0,cz]=T.c,S3=I.S3,L=LIEUX427[T.cfg.lieu]||{};
 // pas de végétation sur la natte
 try{if(I.v506){I.v506.obs.push([cx,cz,2.6]);I.v506.cell=null}}catch(e){}
 // sa propre silhouette n'est pas dessinée (la caméra est juste derrière sa tête)
 try{const r1=I.R.render.bind(I.R);I.R.render=(sc,cam)=>{let o=null,v=true;try{(T.tous||[]).forEach(q=>{if(q.sg440&&q.sg440.visible){if(q.banc613)q.banc613.visible=false;if(q.b614)q.b614.visible=false}});o=T.tous[T.moi];if(o&&o.root){v=o.root.visible;o.root.visible=false}}catch(e){}r1(sc,cam);try{if(o&&o.root)o.root.visible=v}catch(e){}}}catch(e){}
 const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));const G=new THREE.Group();G.userData.deco621=L.deco;S3.add(G);
 const h=(x,z)=>I.hAt(x,z);
 if(L.deco==='piton'){
  // rochers de basalte autour, la brume qui monte du vide, quelques tamarins des hauts
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2+.3,d=4+Math.random()*2.5,x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d,r=.5+Math.random()*.9;const m=new THREE.Mesh(new THREE.DodecahedronGeometry(r,0),M(0x3a3836,{flatShading:true}));m.position.set(x,h(x,z)+r*.4,z);m.rotation.set(Math.random(),Math.random(),0);G.add(m)}
  for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(6,10,6),new THREE.MeshBasicMaterial({color:0xeef2f4,transparent:true,opacity:.22,depthWrite:false}));const a=i*1.3;m.position.set(cx+Math.cos(a)*14,y0+1+i*.4,cz+Math.sin(a)*14);m.scale.y=.35;G.add(m)}
  try{if(typeof arbGeo153==='function')arbGeo153('plante_tamarin').then(L2=>{if(INC!==I)return;[[5.5,-3.5],[-6,2.5]].forEach(([dx,dz])=>{const g=new THREE.Group();L2.forEach(o=>g.add(new THREE.Mesh(o.ge,o.mat)));const x=cx+dx,z=cz+dz;g.position.set(x,h(x,z),z);g.scale.setScalar(2.2);G.add(g)})}).catch(()=>{})}catch(e){}
  try{S3.fog&&(S3.fog.near=8,S3.fog.far=40)}catch(e){}}
 if(L.deco==='train'){
  // le quai de pierre, les deux rails, un lampadaire
  const q=new THREE.Mesh(new THREE.BoxGeometry(14,.35,2.4),M(0x9a9286));q.position.set(cx+3.6,h(cx+3.6,cz)+.17,cz);q.rotation.y=Math.PI/2;G.add(q);
  for(const o of [-.5,.5]){const r=new THREE.Mesh(new THREE.BoxGeometry(.06,.08,16),M(0x5a5a5e));r.position.set(cx+5.2+o,h(cx+5.2,cz)+.05,cz);G.add(r)}
  for(let i=-7;i<=7;i++){const t=new THREE.Mesh(new THREE.BoxGeometry(1.6,.06,.2),M(0x5a4030));t.position.set(cx+5.2,h(cx+5.2,cz+i)+.02,cz+i);G.add(t)}
  const p=new THREE.Mesh(new THREE.CylinderGeometry(.05,.07,3.2,6),M(0x2a2a2a));p.position.set(cx+2.8,h(cx+2.8,cz+2)+1.6,cz+2);G.add(p);const l=new THREE.Mesh(new THREE.SphereGeometry(.16,8,6),new THREE.MeshBasicMaterial({color:0xffe2a0}));l.position.set(cx+2.8,h(cx+2.8,cz+2)+3.2,cz+2);G.add(l)}
 if(L.deco==='car'){
  // la route de Cilaos : le bitume, la ligne, un parapet de pierre au bord du vide, une borne
  const rd=new THREE.Mesh(new THREE.PlaneGeometry(5,24),M(0x3a3a3c));rd.rotation.x=-Math.PI/2;rd.position.set(cx+4.5,h(cx+4.5,cz)+.04,cz);G.add(rd);
  for(let i=-5;i<=5;i++){const li=new THREE.Mesh(new THREE.PlaneGeometry(.12,1.2),M(0xe8e4d8));li.rotation.x=-Math.PI/2;li.position.set(cx+4.5,h(cx+4.5,cz+i*2)+.05,cz+i*2);G.add(li)}
  const pa=new THREE.Mesh(new THREE.BoxGeometry(.45,.7,20),M(0x8a8478));pa.position.set(cx+7.3,h(cx+7.3,cz)+.35,cz);G.add(pa);
  const bo=new THREE.Mesh(new THREE.BoxGeometry(.35,.7,.25),M(0xf2f0ea));bo.position.set(cx+2.1,h(cx+2.1,cz-3)+.35,cz-3);G.add(bo);const bt=new THREE.Mesh(new THREE.BoxGeometry(.36,.18,.26),M(0xc0302a));bt.position.set(cx+2.1,h(cx+2.1,cz-3)+.75,cz-3);G.add(bt)}}
// la caméra derrière soi : on ne dessine pas sa propre tête ; un seul siège par joueur
{const b0=incBoucle287;incBoucle287=function(){const r=b0.apply(this,arguments);try{const I=INC;if(!I||I.k!=='table427'||!T427||!T427.tous)return r;const T=T427;
  /* un seul siège : celui de p440 (tronc, galet, caisse…), mesuré sous les cuisses ; les billots carrés de p613/p614 en plus sont cachés */T.tous.forEach((o,k)=>{if(o.sg440){if(o.banc613)o.banc613.visible=false;if(o.b614)o.b614.visible=false};})}catch(e){}return r}}
// ---- « j'ai du mal à lire » (le menu des petits jeux, écrit en petit, directement sur la carte de l'île) : le menu a maintenant son
// fond sombre et opaque, un texte plus grand et plus contrasté, et chaque jeu de la liste a sa ligne séparée. La règle de p21 « rien ne
// défile, on resserre » réduisait la liste à 60 % (texte de 8 px) : dans les menus, on fait défiler plutôt que de rétrécir.
{const st=document.createElement('style');st.id='lis621';st.textContent='#arcE619{text-transform:none!important;letter-spacing:0!important;font-family:Georgia,serif!important}#arcE619 b{font-size:17px}#arcE619 small{color:#2a1e12!important;opacity:1!important;font-weight:normal}#ecran .bloc>*{zoom:1!important}#ecran .bloc{overflow-y:auto!important;max-height:100%;background:rgba(18,13,9,.93);border-radius:12px;box-shadow:0 10px 40px #000a;padding-left:max(16px,1.2em);padding-right:max(16px,1.2em)}#ecran .bloc small{font-size:13.5px;line-height:1.35;opacity:.92!important;color:#efe4cc}#ecran .bloc p,#ecran .bloc .note{font-size:15px;line-height:1.45;color:#f3e9d4}#ecran .bloc [data-pj],#ecran .bloc [data-av],#ecran .bloc [data-du],#ecran .bloc [data-ec],#ecran .bloc [data-cm]{background:rgba(255,240,210,.06);border-radius:8px;padding:8px 10px!important;margin:5px 0!important;font-size:15px}#ecran .bloc [data-pj]:hover,#ecran .bloc [data-av]:hover,#ecran .bloc [data-du]:hover,#ecran .bloc [data-ec]:hover,#ecran .bloc [data-cm]:hover{background:rgba(255,240,210,.14)}';document.head.appendChild(st)}
