// ===== p605 : l'époque de La Bourdonnais a son décor — le rivage armé de Saint-Denis, et les chantiers de la nouvelle capitale =====
// Marches de l'épopée « La Bourdonnais » :
//  · « Le gouverneur arrive » (1735) : au départ, sur le rivage, des canons sur leurs plates-formes de bois tournés vers la rade,
//    et des chaloupes tirées sur les galets (on débarquait à la chaloupe : pas de port) ; au bout, la maison du gouvernement
//    et son mât de pavillon ;
//  · « Saint-Denis, capitale » (1738) : le long du chemin, trois chantiers — la « loge » de la Compagnie qui sort de terre
//    (murs de pierre à mi-hauteur, échafaudages de perches, tas de moellons), un four à chaux qui fume, un chemin qu'on empierre.
// ✅ Saint-Denis devient chef-lieu de Bourbon en 1738. ✅ La loge de Saint-Denis, élevée en 1739 face à la mer, abrite les magasins,
// les bureaux de la Compagnie des Indes et le logement du gouverneur ; c'est aujourd'hui la préfecture (DAC La Réunion,
// archeologie.culture.gouv.fr). ✅ La chaux des mortiers se fait en brûlant le corail dans des fours à chaux.
// ✅ La Compagnie fait venir des artisans de l'Inde (maçons, charpentiers) ; les gros travaux sont faits par des esclaves (fiche
// de l'épopée). Ici on voit des maçons et des tailleurs de pierre au travail, loin du chemin. 🎮 Positions, nombre, formes.
function bloque605(I,x,z,r){try{(I.AG[I.ag(x,z)]||(I.AG[I.ag(x,z)]=[])).push({x,z,r,p605:1})}catch(e){}}
function point605(I,f,cote){const P=I.P,N=I.N,i=Math.max(1,Math.min(N-2,Math.round(f*(N-1)))),p=P[i],q=P[Math.min(N-1,i+2)],r0=P[Math.max(0,i-2)];let dx=q[0]-r0[0],dz=q[1]-r0[1];const L=Math.hypot(dx,dz)||1;dx/=L;dz/=L;
 return {x:p[0]-dz*cote,z:p[1]+dx*cote,dx,dz,nx:-dz*Math.sign(cote||1),nz:dx*Math.sign(cote||1)}}
const M605={};function m605(c){return M605[c]||(M605[c]=new THREE.MeshLambertMaterial({color:c}))}
function canon605(){const g=new THREE.Group(),pl=new THREE.Mesh(new THREE.BoxGeometry(2.2,.25,2.6),m605(0x6a4a2a));pl.position.y=.12;g.add(pl);
 const af=new THREE.Mesh(new THREE.BoxGeometry(.8,.45,1.2),m605(0x5a3a22));af.position.set(0,.47,0);g.add(af);[-1,1].forEach(s=>[-1,1].forEach(t=>{const r=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.1,10),m605(0x3a2a1a));r.rotation.z=Math.PI/2;r.position.set(s*.45,.3,t*.4);g.add(r)}));
 const tube=new THREE.Mesh(new THREE.CylinderGeometry(.13,.19,2,10),m605(0x2a2a2c));tube.rotation.x=Math.PI/2-.06;tube.position.set(0,.8,.55);g.add(tube);for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.12,6,5),m605(0x1a1a1a));b.position.set(.9,.36,-.6+i*.25);g.add(b)}return g}
function chaloupe605(){const g=new THREE.Group(),sh=new THREE.Shape();sh.moveTo(-2.6,0);sh.quadraticCurveTo(-2.2,.9,0,.95);sh.quadraticCurveTo(2.2,.9,2.8,0);sh.quadraticCurveTo(2.2,-.9,0,-.95);sh.quadraticCurveTo(-2.2,-.9,-2.6,0);
 const c=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.7,bevelEnabled:false}),m605(0x6a4428));c.rotation.x=-Math.PI/2;g.add(c);const f=new THREE.Mesh(new THREE.BoxGeometry(4.8,.06,1.5),m605(0x3a2818));f.position.y=.2;g.add(f);
 for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.2,.08,1.7),m605(0x8a6a44));b.position.set(-1.5+i*1.4,.6,0);g.add(b)}const r=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,3.6,5),m605(0x9a7a50));r.rotation.z=Math.PI/2-.15;r.position.set(.4,.75,.5);g.add(r);g.rotation.z=.08;return g}
function mat605(h){const g=new THREE.Group(),m=new THREE.Mesh(new THREE.CylinderGeometry(.08,.12,h,6),m605(0x5a4a3a));m.position.y=h/2;g.add(m);
 const cv=document.createElement('canvas');cv.width=64;cv.height=42;const x=cv.getContext('2d');x.fillStyle='#f4f0e4';x.fillRect(0,0,64,42);x.fillStyle='#d8c27a';for(let i=0;i<3;i++){x.beginPath();x.arc(16+i*16,21,4,0,7);x.fill()}
 const d=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.2),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(cv),side:THREE.DoubleSide}));d.position.set(.95,h-.7,0);g.add(d);return g}
// la loge qui sort de terre : murs de basalte inégaux, baies en attente, échafaudages et moellons
function loge605(){const g=new THREE.Group(),pierre=typeof mat532==='function'?mat532('basalte'):m605(0x4a4642),W=16,D=8;
 const mur=(w,h,x,z,ry)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,.6),pierre);m.position.set(x,h/2,z);m.rotation.y=ry||0;g.add(m)};
 for(let i=0;i<8;i++){const h=1.2+((i*37)%5)*.45;mur(W/8-.9,h,-W/2+W/16+i*W/8,D/2)}mur(W,2.6,0,-D/2);mur(D,2.2,-W/2,0,Math.PI/2);mur(D,1.4,W/2,0,Math.PI/2);
 const bois=m605(0x7a5a36);for(let i=0;i<=6;i++){const p=new THREE.Mesh(new THREE.CylinderGeometry(.06,.07,5,5),bois);p.position.set(-W/2+i*W/6,2.5,D/2+.9);g.add(p);const p2=p.clone();p2.position.z=D/2+.1;g.add(p2)}
 [1.6,3.2].forEach(y=>{const pl=new THREE.Mesh(new THREE.BoxGeometry(W,.08,.9),m605(0x9a7a50));pl.position.set(0,y,D/2+.5);g.add(pl)});
 for(let i=0;i<14;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.5,.35,.4),pierre);b.position.set(-6+(i%5)*.55,.18+Math.floor(i/5)*.35,D/2+3+(i%2)*.3);b.rotation.y=(i*.7)%1;g.add(b)}
 return g}
function four605(){const g=new THREE.Group(),f=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.9,3.2,14,1,true),typeof mat532==='function'?mat532('basalte'):m605(0x4a4642));f.position.y=1.6;g.add(f);
 const fe=new THREE.Mesh(new THREE.CircleGeometry(1.35,14),new THREE.MeshBasicMaterial({color:0xff9a40}));fe.rotation.x=-Math.PI/2;fe.position.y=2.9;g.add(fe);const bo=new THREE.Mesh(new THREE.PlaneGeometry(.8,.9),new THREE.MeshBasicMaterial({color:0xd8602a}));bo.position.set(0,.5,1.86);g.add(bo);
 for(let i=0;i<10;i++){const c=new THREE.Mesh(new THREE.DodecahedronGeometry(.25),m605(0xece4d6));c.position.set(2.4+(i%4)*.45,.2+Math.floor(i/4)*.3,-.5+(i%3)*.4);g.add(c)}
 const fu=[];for(let i=0;i<5;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.6,7,5),new THREE.MeshLambertMaterial({color:0xd8d4cc,transparent:true,opacity:.45,depthWrite:false}));s.position.y=3.4+i;g.add(s);fu.push(s)}g.userData.fumee605=fu;return g}
const OUV605=[['indien','pierre_soulever'],['homme_chemise','pierre'],['indien','pierre_pousser'],['homme_chemise','porter_tete'],['indien','pierre'],['homme_chemise','bois']];
function ouvriers605(I,x,z,a,n,k0){for(let i=0;i<n;i++){const [m,clip]=OUV605[(k0+i)%OUV605.length],o={m,x:x+Math.cos(a+i*1.3)*(2.5+i*.6),z:z+Math.sin(a+i*1.3)*(2.5+i*.6),ang:a+i,clip};try{sc581Pose(I,o)}catch(e){}(I.ouv605=I.ouv605||[]).push(o)}}
// fait place : les maisons de la rue qui recouvrent le chantier sont retirées (avec leurs obstacles)
function place605(I,x,z,r,re){if(!re)(I.pl605=I.pl605||[]).push([x,z,r]);I.S3.children.forEach(o=>{if(o.userData&&o.userData.prof!==undefined&&Math.hypot(o.position.x-x,o.position.z-z)<r)o.visible=false});
 try{for(const k in I.AG){const L=I.AG[k];if(Array.isArray(L))I.AG[k]=L.filter(b=>!(b&&b.x!==undefined&&Math.hypot(b.x-x,b.z-z)<r-1&&!b.p605))}}catch(e){}}
function decor605(I,k,ci){if(k!=='bourdonnais'||!I||!I.S3||!I.P||I.dec605)return;I.dec605=1;const S3=I.S3,h=(x,z)=>I.hAt(x,z);I.sites605=[];
 const poser=(o,x,z,ry,r)=>{let y=1e9;for(const [a,b] of [[0,0],[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]])y=Math.min(y,h(x+a,z+b));o.position.set(x,y,z);o.rotation.y=ry;S3.add(o);if(r)bloque605(I,x,z,r);return o};
 if(ci===2){// le rivage armé et la maison du gouvernement
  const p0=I.P[0],p1=I.P[Math.min(I.N-1,4)];const mx=p0[0]-p1[0],mz=p0[1]-p1[1],L=Math.hypot(mx,mz)||1,ux=mx/L,uz=mz/L,ry=Math.atan2(ux,uz);
  for(let i=-1;i<=1;i++){if(!i)continue;poser(canon605(),p0[0]+ux*3-uz*i*5,p0[1]+uz*3+ux*i*5,ry,1.4)}poser(canon605(),p0[0]+ux*3-uz*10,p0[1]+uz*3+ux*10,ry,1.4);
  poser(chaloupe605(),p0[0]+ux*7+uz*6,p0[1]+uz*7-ux*6,ry+1.2,2.2);poser(chaloupe605(),p0[0]+ux*8-uz*7,p0[1]+uz*8+ux*7,ry+1.9,2.2);
  const q=point605(I,.97,10);place605(I,q.x,q.z,12);if(typeof maison532==='function'){const m=maison532('pierre',{enduit:'#e4dccb'});poser(m,q.x,q.z,Math.atan2(-q.nx,-q.nz),6);const mt=mat605(9);poser(mt,q.x+q.dx*8,q.z+q.dz*8,0)}
  I.sites605.push({x:p0[0],z:p0[1],t:'Des canons sur leurs plates-formes de bois, tournés vers la rade : Saint-Denis n’a pas de port, on débarque à la chaloupe sur les galets. ✅ Mouillage forain : la rade de Saint-Denis est ouverte à la houle.'})}
 if(ci===3){// les chantiers de la nouvelle capitale
  const a=point605(I,.28,12),b=point605(I,.55,-9),c=point605(I,.8,7);place605(I,a.x,a.z,14);place605(I,b.x,b.z,8);place605(I,c.x,c.z,6);
  poser(loge605(),a.x,a.z,Math.atan2(-a.nx,-a.nz),9);ouvriers605(I,a.x-a.nx*4,a.z-a.nz*4,Math.atan2(a.dz,a.dx),4,0);
  const f=poser(four605(),b.x,b.z,0,2.5);I.four605=f;ouvriers605(I,b.x+3,b.z+2,0,2,3);
  for(let i=0;i<12;i++){const s=new THREE.Mesh(new THREE.DodecahedronGeometry(.3+((i*13)%5)*.06),m605(0x5a5650));poser(s,c.x+((i*7)%5-2)*.8,c.z+((i*11)%4-1.5)*.8,i)}ouvriers605(I,c.x,c.z,1,3,1);
  I.sites605.push({x:a.x,z:a.z,t:'La loge de la Compagnie sort de terre. ✅ Élevée en 1739 face à la mer, elle abritera les magasins, les bureaux de la Compagnie des Indes et le logement du gouverneur. C’est aujourd’hui la préfecture.'},
   {x:b.x,z:b.z,t:'Un four à chaux : on y brûle du corail pour faire la chaux des mortiers. ✅ Sans chaux, pas de maisons de pierre.'},
   {x:c.x,z:c.z,t:'On empierre le chemin. ✅ La Bourdonnais fait tracer des routes et bâtir moulins, magasins et chantiers ; les gros travaux sont faits par des esclaves de la Compagnie, avec des maçons et charpentiers venus de l’Inde.'})}}
{const m0=marcher327;marcher327=function(k,ci,C,P,suite){const r=m0.apply(this,arguments);try{if(k==='bourdonnais'&&typeof INC!=='undefined'&&INC&&String(INC.k).startsWith('epc327_'))decor605(INC,k,ci)}catch(e){console.warn('p605',e)}return r}}
{const b0=incBoucle287;incBoucle287=function(){const r=b0.apply(this,arguments);try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.sites605)return r;I.f605=(I.f605||0)+1;if(I.pl605&&[30,120,300,700].includes(I.f605))I.pl605.forEach(([x,z,rr])=>place605(I,x,z,rr,1));const t=performance.now()/1000;
  if(I.four605){I.four605.userData.fumee605.forEach((s,i)=>{const u=((t*.25+i/5)%1);s.position.y=3.3+u*6;s.scale.setScalar(.6+u*1.6);s.material.opacity=.5*(1-u)})}
  (I.ouv605||[]).forEach(o=>{if(o.mx)o.mx.update(.016)});
  if(I.h)I.sites605.forEach(s=>{if(!s.vu&&Math.hypot(I.h.x-s.x,I.h.z-s.z)<14){s.vu=1;try{incMsg287(s.t)}catch(e){}}})}catch(e){}return r}}
try{Object.assign(window.TR363=window.TR363||{},{
 'Des canons sur leurs plates-formes de bois, tournés vers la rade : Saint-Denis n’a pas de port, on débarque à la chaloupe sur les galets. ✅ Mouillage forain : la rade de Saint-Denis est ouverte à la houle.':'Cannons on wooden platforms, facing the roadstead: Saint-Denis has no harbour, people land by longboat on the pebbles. ✅ An open anchorage: the Saint-Denis roadstead is exposed to the swell.',
 'La loge de la Compagnie sort de terre. ✅ Élevée en 1739 face à la mer, elle abritera les magasins, les bureaux de la Compagnie des Indes et le logement du gouverneur. C’est aujourd’hui la préfecture.':'The Company lodge is rising. ✅ Built in 1739 facing the sea, it will house the stores, the offices of the French East India Company and the governor’s lodgings. It is today the prefecture.',
 'Un four à chaux : on y brûle du corail pour faire la chaux des mortiers. ✅ Sans chaux, pas de maisons de pierre.':'A lime kiln: coral is burned here to make lime for mortar. ✅ No lime, no stone houses.',
 'On empierre le chemin. ✅ La Bourdonnais fait tracer des routes et bâtir moulins, magasins et chantiers ; les gros travaux sont faits par des esclaves de la Compagnie, avec des maçons et charpentiers venus de l’Inde.':'The road is being metalled. ✅ La Bourdonnais has roads laid out and mills, stores and yards built; the heavy work is done by Company slaves, with masons and carpenters brought from India.'})}catch(e){}
