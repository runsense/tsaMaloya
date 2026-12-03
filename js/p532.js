// ===== p532 : la maison de maître des grandes habitations, d'après les demeures conservées. Avant : une boîte de pierre au toit
// en pyramide, sans porte, puis une case de bois du jeu. Maintenant, selon l'époque :
//  · « villele » (fin XVIIIᵉ – début XIXᵉ, notables) : ✅ maison Desbassayns de Saint-Gilles-les-Hauts, datée de 1788 — deux niveaux,
//    pierre enduite, chaînes d'angle en basalte, plan rectangulaire symétrique autour d'une grande salle, galeries superposées sur
//    les deux façades (à l'est et à l'ouest), toit-terrasse coulé en argamasse ; on y lit l'influence des maisons de Pondichéry et
//    du néoclassique. (portail-esclavage-reunion.fr, « Le domaine Desbassayns », architecture)
//  · « pierre » (les autres demeures de notables en pierre et à étage) : toit à quatre pans couvert de bardeaux, arcades au
//    rez-de-chaussée, persiennes ; un grand appentis de varangue sur le côté, comme sur les ruines de domaines conservées.
//  🎮 Les mesures, les couleurs des enduits et des volets, le nombre d'arcades. =====
const MAT532={};
function tex532(k,w,h,f){if(MAT532[k])return MAT532[k];const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f(x,w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return MAT532[k]=t}
function mat532(k,col){const key=k+col;if(MAT532['m'+key])return MAT532['m'+key];let map=null;
 if(k==='enduit')map=tex532('enduit'+col,128,128,(x,w,h)=>{x.fillStyle=col;x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.fillStyle='rgba('+(Math.random()<.5?'0,0,0':'255,255,255')+','+(Math.random()*.05)+')';x.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*6,2+Math.random()*6)}for(let i=0;i<6;i++){x.fillStyle='rgba(60,50,40,.06)';x.fillRect(Math.random()*w,h*.7+Math.random()*h*.3,10+Math.random()*30,h)}});
 else if(k==='basalte')map=tex532('basalte',128,128,(x,w,h)=>{x.fillStyle='#3e3c3a';x.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let q=0;q<5;q++){const ox=(r%2)*13;x.fillStyle='hsl(30,4%,'+(22+Math.random()*14)+'%)';x.fillRect(q*26+ox-13,r*16+1,24,14)}});
 else if(k==='bardeaux')map=tex532('bardeaux',128,128,(x,w,h)=>{x.fillStyle='#6d6a64';x.fillRect(0,0,w,h);for(let r=0;r<16;r++)for(let q=0;q<10;q++){const ox=(r%2)*6;x.fillStyle='hsl(35,6%,'+(34+Math.random()*16)+'%)';x.fillRect(q*13+ox-6,r*8,12,7);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(q*13+ox-6,r*8+6,12,1)}});
 const m=new THREE.MeshLambertMaterial({color:map?0xffffff:col,map});return MAT532['m'+key]=m}
function boite532(g,m,w,h,d,x,y,z){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y+h/2,z);g.add(b);return b}
// un mur percé d'arcades (vu de face, dans le plan XY), épaisseur e
function arcades532(L,H,n,e,m){const s=new THREE.Shape();s.moveTo(-L/2,0);s.lineTo(L/2,0);s.lineTo(L/2,H);s.lineTo(-L/2,H);s.lineTo(-L/2,0);
 const p=L/n,lw=p*.68,r=lw/2,hp=H*.72-r;for(let i=0;i<n;i++){const cx=-L/2+p*(i+.5),hh=new THREE.Path();hh.moveTo(cx-r,0);hh.lineTo(cx-r,hp);hh.absarc(cx,hp,r,Math.PI,0,true);hh.lineTo(cx+r,0);hh.lineTo(cx-r,0);s.holes.push(hh)}
 const geo=new THREE.ExtrudeGeometry(s,{depth:e,bevelEnabled:false,curveSegments:10});geo.translate(0,0,-e/2);return new THREE.Mesh(geo,m)}
// une baie : porte-fenêtre ou fenêtre, avec ses deux persiennes ouvertes
function baie532(g,x,y,z,w,h,vol,ry){const q=new THREE.Group();q.position.set(x,y,z);q.rotation.y=ry||0;g.add(q);
 const vide=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({color:0x1c1a18}));vide.position.set(0,h/2,.03);q.add(vide);
 const cad=mat532('c','#efe8d8');[[-w/2-.05,0],[w/2+.05,0]].forEach(([a])=>boite532(q,cad,.1,h+.1,.08,a,0,.04));boite532(q,cad,w+.2,.1,.08,0,h,.04);
 const mv=mat532('c',vol);[-1,1].forEach(sx=>{const v=boite532(q,mv,w/2,h,.04,sx*(w*.75+.08),0,.1);for(let k=1;k<7;k++){const l=new THREE.Mesh(new THREE.BoxGeometry(w/2-.06,.02,.02),mat532('c','#00000033'.slice(0,7)));l.position.set(sx*(w*.75+.08),k*h/7,.13);q.add(l)}})}
function balustrade532(g,L,y,z,m){boite532(g,m,L,.08,.14,0,y+.86,z);boite532(g,m,L,.08,.14,0,y+.06,z);const n=Math.floor(L/.22);for(let i=0;i<=n;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.035,.05,.74,6),m);b.position.set(-L/2+i*L/n,y+.5,z);g.add(b)}}
// la maison : t = 'villele' | 'pierre'. Elle regarde vers +z (sa façade d'entrée). Retourne le groupe, origine au pied du perron.
function maison532(t,o){o=o||{};const g=new THREE.Group(),W=t==='villele'?14:12,D=7,H1=3.6,H2=3.4,G=2.4,SB=.9;
 const en=mat532('enduit',t==='villele'?'#ece6d6':(o.enduit||'#d9d2c2')),ba=mat532('basalte'),bl=mat532('c','#f3eee2'),vol=o.vol||(t==='villele'?'#6c8a96':'#5d7a5e');
 // soubassement de basalte, descendu dans la pente
 boite532(g,ba,W+(t==='villele'?0:0)+1.2,SB+2,D+2*G+1.2,0,-2,0);
 // le perron, face à l'entrée
 for(let i=0;i<4;i++)boite532(g,ba,3.2-i*.15,SB*(i+1)/4,.4,0,0,D/2+G+.6+.4*(3-i)+.2);
 // le corps de logis
 boite532(g,en,W,H1+H2,D,0,SB,0);
 // chaînes d'angle en basalte
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sz])=>{for(let k=0;k<12;k++){const lg=k%2?.55:.9;const b=boite532(g,ba,k%2?.4:lg,.55,k%2?lg:.4,sx*(W/2-.15),SB+k*.58,sz*(D/2-.15));b.scale.set(1.03,1,1.03)}});
 // bandeau entre les deux niveaux
 boite532(g,bl,W+.1,.22,D+.1,0,SB+H1-.1,0);
 // les deux façades à galeries (devant +z, derrière -z), symétriques
 [1,-1].forEach(sz=>{const zf=sz*(D/2+G);
  // rez-de-chaussée : arcades
  const arc=arcades532(W,H1,5,.5,en);arc.position.set(0,SB,zf-sz*.25);if(sz<0)arc.rotation.y=Math.PI;g.add(arc);
  // plancher de l'étage sur la galerie
  boite532(g,bl,W+.2,.24,G+.1,0,SB+H1-.12,sz*(D/2+G/2));
  // l'étage : colonnes et balustrade
  const nc=6;for(let i=0;i<nc;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.16,.2,H2-.3,10),bl);c.position.set(-W/2+.3+i*(W-.6)/(nc-1),SB+H1+(H2-.3)/2+.12,zf-sz*.25);g.add(c)}
  const bal=new THREE.Group();balustrade532(bal,W-.6,SB+H1+.12,zf-sz*.25,bl);g.add(bal);
  // le sol des galeries
  boite532(g,mat532('c','#8b8378'),W,.05,G,0,SB,sz*(D/2+G/2));
  // baies du mur du fond des galeries (portes-fenêtres)
  for(let i=0;i<5;i++){const x=-W/2+W/5*(i+.5);baie532(g,x,SB,sz*(D/2+.01),1.2,2.5,vol,sz<0?Math.PI:0);baie532(g,x,SB+H1+.15,sz*(D/2+.01),1.1,2.3,vol,sz<0?Math.PI:0)}});
 // pignons latéraux : fenêtres
 [1,-1].forEach(sx=>{for(let i=0;i<2;i++){const z=-D/2+D/2*(i+.5);baie532(g,sx*(W/2+.01),SB+.9,z,1,1.6,vol,sx*Math.PI/2);baie532(g,sx*(W/2+.01),SB+H1+.6,z,1,1.6,vol,sx*Math.PI/2)}});
 const Y=SB+H1+H2;
 if(t==='villele'){// toit-terrasse en argamasse, couvrant les galeries, avec son acrotère
  boite532(g,bl,W+.4,.3,D+2*G+.2,0,Y,0);boite532(g,en,W+.4,.6,.2,0,Y+.3,D/2+G);boite532(g,en,W+.4,.6,.2,0,Y+.3,-D/2-G);boite532(g,en,.2,.6,D+2*G,W/2+.1,Y+.3,0);boite532(g,en,.2,.6,D+2*G,-W/2-.1,Y+.3,0);
  [1,-1].forEach(sz=>{const c=boite532(g,bl,W+.5,.18,.3,0,Y-.05,sz*(D/2+G+.05))})}
 else{// toit à quatre pans en bardeaux, débordant sur les galeries
  const rg=new THREE.ConeGeometry(1,1,4,1,false,Math.PI/4);rg.scale(1,1,1);const r=new THREE.Mesh(rg,mat532('c','#6f6a62'));/* les bardeaux gris : couleur seule, la texture se tordait sur le cône */const sx=(W+.8)/Math.SQRT2,sz2=(D+2*G+.8)/Math.SQRT2;r.scale.set(sx,3.2,sz2);r.position.set(0,Y+1.6,0);g.add(r);
  
  // l'appentis de varangue, sur le côté
  const ap=new THREE.Group();ap.position.set(W/2+4.5,SB,0);g.add(ap);boite532(ap,mat532('c','#8b8378'),8,.05,D+2*G-1,0,0,0);
  for(let i=0;i<5;i++)for(const s of [-1,1]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.1,.12,2.8,8),mat532('c','#6a5440'));p.position.set(-3.5+i*1.9,1.4,s*(D/2+G-.8));ap.add(p)}
  const tole=new THREE.Mesh(new THREE.BoxGeometry(8.6,.06,D+2*G),mat532('c',o.tole||'#9c9a94'));tole.position.set(.2,2.95,0);tole.rotation.z=-.12;ap.add(tole)}
 g.userData.maison532=t;return g}
// remplace la maison de maître des incarnations coloniales
function annee532(C){const m=String((C&&C.an)||'').match(/\d{4}/);return m?+m[0]:0}
{const m0=maison531;maison531=function(I){try{if(!I||!I.S3||I.m531)return m0.apply(this,arguments);const C=I.C||{},an=annee532(C);const col=/maitresse|colon/.test(C.role405||'')||/Desbassayns/.test((C.heros&&C.heros.n)||'');
  if(!col||an<1760)return m0.apply(this,arguments);I.m531=1;const B=[],K=[];I.S3.children.forEach(o=>{if(!o.isMesh||!o.geometry||!o.visible)return;const p=o.geometry.parameters||{};if(o.geometry.type==='BoxGeometry'&&p.width===9&&p.height===3.2)B.push(o);else if(o.geometry.type==='ConeGeometry'&&p.radius>4&&p.radius<6.5)K.push(o)});
  B.forEach(o=>{const x=o.position.x,z=o.position.z,f=I.P[0];const t=/Desbassayns/.test((C.heros&&C.heros.n)||'')?'villele':'pierre';const m=maison532(t);let y=1e9;for(let a=0;a<6.28;a+=.5)for(const r of [0,5,9])y=Math.min(y,I.hAt(x+Math.cos(a)*r,z+Math.sin(a)*r));m.position.set(x,y,z);m.rotation.y=Math.atan2(f[0]-x,f[1]-z);I.S3.add(m);o.visible=false;K.forEach(c=>{if(Math.hypot(c.position.x-x,c.position.z-z)<2)c.visible=false})})}catch(e){console.warn('p532',e);return m0.apply(this,arguments)}}}
// les argamasses : les aires de séchage du café, maçonnées et dallées, à côté de la maison de maître (domaines de l'Ouest et du Sud)
// ✅ Argamasse : aire en maçonnerie de chaux et de basalte où l'on étale le café à sécher ; le mot sert aussi pour les toits-terrasses.
function argamasses532(){const g=new THREE.Group(),ba=mat532('basalte'),sol=mat532('c','#9a948a');
 for(let i=0;i<2;i++){const z=-4+i*8.5;boite532(g,ba,9,2.3,7,0,-2,z);boite532(g,sol,8.4,.05,6.4,0,.3,z);[[0,3.35,8.6,.2],[0,-3.35,8.6,.2]].forEach(([x,dz,w,d])=>boite532(g,ba,w,.45,d,x,.3,z+dz));[-4.3,4.3].forEach(x=>boite532(g,ba,.2,.45,6.9,x,.3,z))}
 // le café qui sèche, en couche brune
 const cafe=boite532(g,mat532('c','#5a3a22'),7,.04,5,0,.34,-4);return g}
{const m1=maison532;maison532=function(t,o){const g=m1.apply(this,arguments);try{if(t==='villele'){const a=argamasses532();a.position.set(-(14/2+9),0,-2);g.add(a)}}catch(e){console.warn('p532 argamasses',e)}return g}}
// le camp : sur une habitation, les cases des esclaves sont à l'écart de la maison de maître, alignées le long d'une allée droite,
// à portée de vue du commandeur. ✅ Le « camp » distinct de la maison ; cases de paille ou de feuilles sur terre battue.
// 🗣 L'alignement en allées vient des plans et descriptions de domaines du XIXᵉ siècle ; il variait selon le relief.
{const c0=cases348;cases348=function(I){try{const C=I&&I.C;if(C&&!I.c348&&(/maitresse|colon/.test(C.role405||'')||/Desbassayns/.test((C.heros&&C.heros.n)||''))){const L=[];I.S3.children.forEach(o=>{if(o.isMesh&&o.geometry&&o.geometry.type==='ConeGeometry'&&o.geometry.parameters.radius===1.7)L.push(o)});
  if(L.length){const N=I.N,f=I.P[N-1],q=I.P[Math.max(0,N-4)],dx=f[0]-q[0],dz=f[1]-q[1],l=Math.hypot(dx,dz)||1,ax=dx/l,az=dz/l,px=-az,pz=ax;
   L.forEach((o,k)=>{const r=Math.floor(k/2)-Math.floor(L.length/4),s=k%2?1:-1;o.position.x=f[0]+ax*(r*4.6)+px*s*5;o.position.z=f[1]+az*(r*4.6)+pz*s*5;o.position.y=I.hAt(o.position.x,o.position.z)})}}}catch(e){console.warn('p532 camp',e)}return c0.apply(this,arguments)}}
