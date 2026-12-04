// ===== p599 : la ville des années 1950-1970 (Saint-Denis 1963 de Michel Debré, et toute rue après 1950) =====
// « st denis 1963 ?? » : les rues montraient encore les maisons créoles du XIXᵉ siècle, toutes pareilles. Après 1950, on mélange :
//  · 🏢 des immeubles de béton de deux ou trois étages, toit-terrasse, balcons filants, claustras (blocs de béton ajourés),
//    et souvent une boutique au rez-de-chaussée ;
//  · 🏠 des cases créoles plus anciennes, mais sous tôle ondulée galvanisée, grise ou rouillée ;
//  · 🛖 des cases en tôle et en planches de récupération, basses, au toit à un seul pan ;
//  · des poteaux électriques de bois et leurs fils le long de la rue.
// ✅ Années 1950-1960 : électrification des villes, premiers logements sociaux en béton (la SIDR, société immobilière du département,
// est créée en 1949), quartiers de cases en tôle autour du centre de Saint-Denis, boutiques tenues par des commerçants chinois.
// ✅ Le claustra de béton est un trait de l'architecture tropicale réunionnaise des années 1950-1970.
// 🎮 Proportions, teintes, nombre d'étages, répartition des trois types.
const T599={};
function tx599(k){if(T599[k])return T599[k];const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');let s=k.length*313+5;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};
 if(k==='galva'||k==='rouille'){for(let x=0;x<128;x+=8){const v=k==='galva'?150+r()*20|0:0;g.fillStyle=k==='galva'?'rgb('+v+','+(v+4)+','+(v+8)+')':'rgb(120,74,44)';g.fillRect(x,0,5,128);g.fillStyle=k==='galva'?'rgb('+(v-40)+','+(v-36)+','+(v-30)+')':'rgb(88,52,32)';g.fillRect(x+5,0,3,128)}
  for(let i=0;i<(k==='galva'?25:70);i++){g.fillStyle='rgba(140,70,30,'+(k==='galva'?.25:.4)+')';g.fillRect(r()*128,r()*128,2+r()*8,4+r()*30)}}
 else if(k==='claustra'){g.fillStyle='#e8e2d4';g.fillRect(0,0,128,128);g.fillStyle='#2a2622';for(let y=0;y<128;y+=16)for(let x=0;x<128;x+=16){g.beginPath();g.arc(x+8,y+8,5,0,Math.PI*2);g.fill()}}
 else if(k==='enduit'){g.fillStyle='#ffffff';g.fillRect(0,0,128,128);for(let i=0;i<500;i++){g.fillStyle='rgba(0,0,0,'+(r()*.06)+')';g.fillRect(r()*128,r()*128,2+r()*5,2+r()*5)}for(let i=0;i<8;i++){g.fillStyle='rgba(70,60,50,.08)';g.fillRect(r()*128,90+r()*38,6+r()*20,40)}}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(k==='claustra')t.repeat.set(1,6);return T599[k]=t}
const TEB599=[0xf4efe2,0xe8dcc0,0xd8e4d8,0xf0d8c8,0xdde6ee,0xf2e8b8];
function beton599(o,rn){const G=new THREE.Group(),W=Math.max(6,o.w||7),D=Math.max(5,o.d||5),soub=.3,et=rn()<.45?3:2,He=2.9,H=et*He;
 const box=(w,h,d,m,x,y,z)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);G.add(b);return b};
 const mS=new THREE.MeshLambertMaterial({color:0x8e8a84}),mE=new THREE.MeshLambertMaterial({map:tx599('enduit'),color:TEB599[(rn()*TEB599.length)|0]}),mD=new THREE.MeshLambertMaterial({color:0xcfcac0}),
  mN=new THREE.MeshBasicMaterial({color:0x17130f}),mV=new THREE.MeshLambertMaterial({color:[0x4a6a5a,0x3a5a7a,0x8a5a3a,0x6a6a6a][(rn()*4)|0],side:THREE.DoubleSide}),mF=new THREE.MeshLambertMaterial({color:0x3a3a3a});
 {const bas=(o.bas||0)+.4,hS=soub+bas;box(W+.1,hS,D+.1,mS,0,soub-hS/2,0)}const y0=soub;
 box(W,H,D,mE,0,y0+H/2,0);
 // toit-terrasse : dalle débordante et acrotère
 box(W+.5,.22,D+.5,mD,0,y0+H+.11,0);box(W+.5,.5,.12,mD,0,y0+H+.45,D/2+.19);box(W+.5,.5,.12,mD,0,y0+H+.45,-D/2-.19);
 // la cage d'escalier en claustras, sur un côté de la façade
 const cl=new THREE.Mesh(new THREE.PlaneGeometry(1.1,H-.4),new THREE.MeshLambertMaterial({map:tx599('claustra')}));cl.position.set(W/2-.75,y0+H/2+.2,D/2+.02);G.add(cl);
 const boutique=rn()<.6;
 for(let e=0;e<et;e++){const yb=y0+e*He;
  if(e===0&&boutique){// la boutique : grande ouverture, portes pliantes de bois, auvent de tôle
   const ou=new THREE.Mesh(new THREE.PlaneGeometry(W-2,2.3),mN);ou.position.set(-.5,yb+1.25,D/2+.02);G.add(ou);
   {const ow=W-2,pw=ow/8;for(let i=0;i<4;i++){const p=new THREE.Mesh(new THREE.PlaneGeometry(pw,2.2),mV);p.position.set(i<2?-.5-ow/2+pw/2+i*pw:-.5+ow/2-pw/2-(i-2)*pw,yb+1.2,D/2+.04);G.add(p)}}
   const au=new THREE.Mesh(new THREE.BoxGeometry(W-1.4,.05,1.4),new THREE.MeshLambertMaterial({map:tx599(rn()<.5?'galva':'rouille'),side:THREE.DoubleSide}));au.position.set(-.5,yb+2.75,D/2+.7);au.rotation.x=.15;G.add(au);
   const en=new THREE.Mesh(new THREE.BoxGeometry(W-2.2,.45,.06),new THREE.MeshLambertMaterial({color:[0xb03a2a,0x2a5a8a,0xd8b030][(rn()*3)|0]}));en.position.set(-.5,yb+3.05,D/2+.04);G.add(en);continue}
  const nf=Math.max(2,Math.round((W-1.6)/1.7));for(let i=0;i<nf;i++){const x=-W/2+.3+(i+.5)*(W-1.6)/nf;
   const f=new THREE.Mesh(new THREE.PlaneGeometry(.9,e===0?2:1.3),mN);f.position.set(x,yb+(e===0?1.05:1.55),D/2+.02);G.add(f);
   const v=new THREE.Mesh(new THREE.PlaneGeometry(.45,e===0?2:1.3),mV);v.position.set(x-.68,yb+(e===0?1.05:1.55),D/2+.03);G.add(v)}
  if(e>0){// balcon filant et garde-corps de fer
   box(W-1.4,.14,.9,mD,-.55,yb,D/2+.45);box(W-1.4,.04,.04,mF,-.55,yb+.95,D/2+.88);for(let i=0;i<=Math.round((W-1.4)/.6);i++)box(.03,.95,.03,mF,-.55-(W-1.4)/2+i*.6,yb+.5,D/2+.88)}}
 // fenêtres sur les pignons
 [-1,1].forEach(sx=>{for(let e=1;e<et;e++){const f=new THREE.Mesh(new THREE.PlaneGeometry(.8,1.2),mN);f.position.set(sx*(W/2+.02),y0+e*He+1.5,0);f.rotation.y=sx*Math.PI/2;G.add(f)}});
 G.userData.prof=D/2+.9;G.userData.type599='beton';return G}
function casetole599(o,rn){const G=new THREE.Group(),W=Math.min(4.6,(o.w||5)*.75),D=Math.min(3.8,(o.d||4)*.8),H=2.3,soub=.25;
 const box=(w,h,d,m,x,y,z)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);G.add(b);return b};
 const mT=new THREE.MeshLambertMaterial({map:tx599(rn()<.5?'galva':'rouille')}),mP=new THREE.MeshLambertMaterial({map:typeof tex350==='function'?tex350('planche'):null,color:0xbfae94}),mN=new THREE.MeshBasicMaterial({color:0x17130f});
 {const bas=(o.bas||0)+.4,hS=soub+bas;box(W,hS,D,new THREE.MeshLambertMaterial({color:0x6a645c}),0,soub-hS/2,0)}const y0=soub;
 // murs : façade en planches, le reste en tôle
 box(W,H,D,mT,0,y0+H/2,0);const fa=new THREE.Mesh(new THREE.PlaneGeometry(W,H),mP);fa.position.set(0,y0+H/2,D/2+.01);G.add(fa);
 const po=new THREE.Mesh(new THREE.PlaneGeometry(.8,1.8),mN);po.position.set(-W/4,y0+.9,D/2+.02);G.add(po);const fe=new THREE.Mesh(new THREE.PlaneGeometry(.6,.6),mN);fe.position.set(W/4,y0+1.45,D/2+.02);G.add(fe);
 // toit à un pan, quelques pierres posées dessus contre le vent
 const t=new THREE.Mesh(new THREE.BoxGeometry(W+.5,.05,D+.6),new THREE.MeshLambertMaterial({map:tx599('rouille'),side:THREE.DoubleSide}));t.position.set(0,y0+H+.25,0);t.rotation.x=-.2;G.add(t);
 for(let i=0;i<3;i++){const p=new THREE.Mesh(new THREE.DodecahedronGeometry(.13),new THREE.MeshLambertMaterial({color:0x3e3c3a}));p.position.set(-W/3+i*W/3,y0+H+.35,(rn()-.5)*D*.6);G.add(p)}
 G.userData.prof=D/2;G.userData.type599='tole';return G}
{const m0=maison361;maison361=function(an,o){if(!(an>=1950))return m0.apply(this,arguments);o=o||{};let s=Math.round(((o.w||5)*97711+(o.d||4)*13171+(o.teinte||7)%9973)%2147483646)+1;const rn=()=>{s=(s*16807)%2147483647;return s/2147483647};
  rn();rn();rn();const u=rn();try{if(u<.42)return beton599(o,rn);if(u<.68)return casetole599(o,rn)}catch(e){console.warn('p599',e)}
  // la case créole d'avant, sous tôle galvanisée ou rouillée
  const G=m0.call(this,1900,o),tl=tx361('tole'),nt=tx599(rn()<.6?'galva':'rouille');G.traverse(c=>{if(c.isMesh&&c.material&&c.material.map===tl){c.material=c.material.clone();c.material.map=nt}});G.userData.type599='creole';return G}}
// les poteaux électriques et leurs fils, d'un côté de la rue
{const r0=rue361;rue361=function(I){const deja=I&&I.rue361;const r=r0.apply(this,arguments);try{const an=I&&I.C?parseInt(I.C.an)||0:0;if(!deja&&an>=1950&&I.S3&&I.P){
  const P=I.P,N=I.N,h=I.hAt,mB=new THREE.MeshLambertMaterial({color:0x4a3a2a}),G=new THREE.Group();G.userData.poteaux599=1;const tetes=[];let acc=0,suiv=6;
  for(let i=1;i<N-2;i++){acc+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(acc<suiv)continue;suiv=acc+24;
   const q=P[Math.min(N-1,i+2)],p0=P[Math.max(0,i-2)];let dx=q[0]-p0[0],dz=q[1]-p0[1];const L=Math.hypot(dx,dz)||1;dx/=L;dz/=L;const x=P[i][0]-dz*3.5,z=P[i][1]+dx*3.5,y=h(x,z);
   const po=new THREE.Mesh(new THREE.CylinderGeometry(.09,.13,7,6),mB);po.position.set(x,y+3.5,z);G.add(po);
   const tr=new THREE.Mesh(new THREE.BoxGeometry(1.3,.1,.1),mB);tr.position.set(x,y+6.6,z);tr.rotation.y=Math.atan2(dx,dz)+Math.PI/2;G.add(tr);tetes.push([x,y+6.6,z,dx,dz])}
  const pts=[];for(let i=1;i<tetes.length;i++){const a=tetes[i-1],b=tetes[i];for(const o of [-.55,.55]){const ax=a[0]+a[4]*o,az=a[2]-a[3]*o,bx=b[0]+b[4]*o,bz=b[2]-b[3]*o;
    let px=ax,py=a[1],pz=az;for(let k=1;k<=6;k++){const t=k/6,nx=ax+(bx-ax)*t,ny=a[1]+(b[1]-a[1])*t-Math.sin(Math.PI*t)*.6,nz=az+(bz-az)*t;pts.push(px,py,pz,nx,ny,nz);px=nx;py=ny;pz=nz}}}
  if(pts.length){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));G.add(new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x1a1a1a})))}
  I.S3.add(G);I.poteaux599=tetes.length}}catch(e){console.warn('p599 poteaux',e)}return r}}
