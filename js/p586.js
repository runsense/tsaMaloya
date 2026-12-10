// ===== p586 : l'habitation coloniale vivante — jardin créole, fontaine, champs et moulin au loin, le camp des esclaves au coin =====
// Demande : « les habitations coloniales sont verdoyantes de fleurs et de plantes aromatiques importées de toutes les colonies, surtout
// à l'époque Desbassayns, avec une fontaine devant ; les champs plus loin, autour du moulin ou des réserves ; au fond, au coin,
// l'habitation des esclaves à vue du commandeur ; une centaine d'esclaves des champs, une dizaine de domestiques ».
// Autour de la maison de maître (p532), sur un plan d'habitation de l'Ouest :
//  · le jardin : massifs de fleurs (hibiscus, bougainvillées, frangipaniers), plantes aromatiques et à épices en bordure, arbres
//    fruitiers venus d'ailleurs (manguiers, letchis), une allée bordée qui mène à la fontaine, devant la façade ;
//  · à 40-90 m : les champs (canne, café selon l'époque), le moulin et ses réserves ;
//  · au coin, plus bas : le camp des esclaves — des cases en paille alignées — et entre lui et la maison, la case du commandeur ;
//  · dans les champs, au loin, les travailleurs (silhouettes), et près de la maison, des domestiques vêtus proprement.
// ✅ Les jardins des habitations du XVIIIᵉ siècle accueillent des plantes de toutes les colonies (Pierre Poivre fait venir épices et
// arbres fruitiers ; le letchi arrive de Chine vers 1764). ✅ Le « camp » des esclaves, cases en paille ou en bois, est séparé de la
// maison de maître et surveillé par le commandeur. ✅ Mme Desbassayns possède plus de 400 esclaves à sa mort (1846) ; son inventaire
// mentionne des palanquins et une chaise à porteurs. ✅ Le flamboyant (Delonix regia), venu de Madagascar, orne les jardins des Mascareignes
// au XIXᵉ siècle (montré à partir de 1820). 🎮 La disposition exacte et les plantes de chaque massif.
function dom586(I,M){const S3=I.S3,ang=M.rotation.y,c=Math.cos(ang),s=Math.sin(ang),W=(lx,lz)=>[M.position.x+lx*c+lz*s,M.position.z-lx*s+lz*c];
 const pose=(o,lx,lz,dy)=>{const [x,z]=W(lx,lz);o.position.set(x,I.hAt(x,z)+(dy||0),z);o.rotation.y=ang;S3.add(o);return o};
 const L=c=>new THREE.MeshLambertMaterial({color:c});const rnd=(a,b)=>a+Math.random()*(b-a);const an=annee532(I.C)||1800;
 // v623 : « on traverse les massifs de fleurs » — le jardin, la fontaine, les arbres, le moulin et les cases n'étaient que posés : ils bloquent maintenant le passage (grille d'obstacles de l'incarnation)
 const ag=(lx,lz,r)=>{try{if(!I.AG)return;const [x,z]=W(lx,lz),k=Math.floor(x/4)+','+Math.floor(z/4);(I.AG[k]=I.AG[k]||[]).push({x,z,r,dur623:1})}catch(e){}};
 // --- le jardin créole : massifs devant et sur les côtés ---
 const fleurs=[0xd8307a,0xe83030,0xf6f0e0,0xf2c040,0xe86ab0,0xff8040],feuil=L(0x2f6a2a),feuil2=L(0x4a8a3a);
 // v591 : « c'est quoi ? » — les massifs étaient des dodécaèdres verts piqués de billes. Maintenant : des touffes de feuillage arrondi
 // (plusieurs boules douces, ombrées, d'un vert varié), des feuilles qui dépassent, et des fleurs à cinq pétales avec leur cœur.
 const feuilV=[0x2f6a2a,0x3d7a32,0x4a8a3a,0x2a5a26].map(c=>new THREE.MeshLambertMaterial({color:c})),limbe=new THREE.MeshLambertMaterial({color:0x3f7f34,side:THREE.DoubleSide}),coeur=L(0xf2d040);
 const petG=new THREE.CircleGeometry(.07,6);petG.translate(.075,0,0);const limG=new THREE.CircleGeometry(.16,8);limG.scale(1,.38,1);limG.translate(.17,0,0);
 const fleur=(col)=>{const f=new THREE.Group(),m=L(col);m.side=THREE.DoubleSide;for(let k=0;k<5;k++){const pe=new THREE.Mesh(petG,m);pe.rotation.z=k*Math.PI*2/5;f.add(pe)}const c=new THREE.Mesh(new THREE.SphereGeometry(.03,5,4),coeur);f.add(c);return f};
 const massif=(lx,lz,n)=>{const g=new THREE.Group();for(let i=0;i<n;i++){const cx=rnd(-1.2,1.2),cz=rnd(-.8,.8),R=rnd(.3,.5);
   ag(lx+cx,lz+cz,R+.25);for(let j=0;j<5;j++){const b=new THREE.Mesh(new THREE.IcosahedronGeometry(R*rnd(.55,.8),1),feuilV[(i+j)%4]);b.position.set(cx+rnd(-.3,.3),R*.7+rnd(0,.35),cz+rnd(-.3,.3));b.scale.y=rnd(.75,.95);g.add(b)}
   for(let k=0;k<6;k++){const l=new THREE.Mesh(limG,limbe);l.position.set(cx+rnd(-.35,.35),rnd(.2,.8),cz+rnd(-.35,.35));l.rotation.set(rnd(-1,.2),rnd(0,6.3),rnd(-.6,.6));g.add(l)}
   for(let k=0;k<4;k++){const f=fleur(fleurs[(i+k)%fleurs.length]);f.position.set(cx+rnd(-.45,.45),R*.9+rnd(.15,.5),cz+rnd(-.45,.45));f.rotation.set(-Math.PI/2+rnd(-.5,.5),0,rnd(0,6.3));g.add(f)}}return pose(g,lx,lz)};
 const D=7,G=2.4,F=D/2+G+.6;
 for(const sx of [-1,1]){for(let k=0;k<4;k++)massif(sx*(3+k*2.6),F+3.2,4);for(let k=0;k<3;k++)massif(sx*(8.5+k*.4),-2+k*3.5,3)}
 // les aromatiques et les épices en bordure de l'allée (petites touffes)
 for(let k=0;k<14;k++)for(const sx of [-1,1]){const t=new THREE.Mesh(new THREE.ConeGeometry(.22,.5,5),k%2?L(0x5a9a4a):L(0x3a7a5a));pose(t,sx*1.6,F+2+k*.9,.25)}
 // arbres fruitiers d'ailleurs (manguiers, letchis) aux angles du jardin
 const arbre=(lx,lz,col)=>{const g=new THREE.Group(),t=new THREE.Mesh(new THREE.CylinderGeometry(.18,.28,2.6,7),L(0x5a3a22));t.position.y=1.3;g.add(t);for(let i=0;i<5;i++){const h=new THREE.Mesh(new THREE.DodecahedronGeometry(rnd(1.1,1.6),0),L(col));h.position.set(rnd(-.9,.9),rnd(2.8,3.8),rnd(-.9,.9));g.add(h)}ag(lx,lz,.35);return pose(g,lx,lz)};
 [[-11,F+9],[11,F+9],[-12,-6],[12,-6],[-7,F+15],[7,F+15]].forEach(([x,z],i)=>arbre(x,z,i%2?0x2e5a26:0x3a6a2a));
 // les flamboyants (venus de Madagascar, plantés dans les jardins de l'île au XIXᵉ siècle) : grandes ombrelles rouge-orangé
 if(an>=1820)[[-6,F+11],[6,F+11],[-14,F+2]].forEach(([x,z])=>{const g=new THREE.Group(),t=new THREE.Mesh(new THREE.CylinderGeometry(.22,.35,2.8,7),L(0x6a5a4a));t.position.y=1.4;g.add(t);
  for(let i=0;i<7;i++){const a=i/7*Math.PI*2,b=new THREE.Mesh(new THREE.CylinderGeometry(.05,.09,2.4,5),L(0x6a5a4a));b.position.set(Math.cos(a)*.9,2.9,Math.sin(a)*.9);b.rotation.set(Math.sin(a)*.9,0,-Math.cos(a)*.9);g.add(b)}
  for(let i=0;i<16;i++){const a=Math.random()*6.28,r=Math.random()*2.8,h=new THREE.Mesh(new THREE.DodecahedronGeometry(rnd(.7,1.1),0),L(i%4?0xe0401c:0x3a6a2a));h.scale.y=.45;h.position.set(Math.cos(a)*r,3.6+rnd(-.2,.3),Math.sin(a)*r);g.add(h)}ag(x,z,.4);pose(g,x,z)});
 // la fontaine, au bout de l'allée, devant la façade
 {const g=new THREE.Group(),pierre=L(0xb8b0a0);const bas=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.3,.5,20,1,true),pierre);bas.position.y=.25;g.add(bas);
  const bord=new THREE.Mesh(new THREE.TorusGeometry(2.2,.12,6,24),pierre);bord.rotation.x=Math.PI/2;bord.position.y=.5;g.add(bord);
  const eau=new THREE.Mesh(new THREE.CircleGeometry(2.15,24),new THREE.MeshLambertMaterial({color:0x5a9ab0,transparent:true,opacity:.85}));eau.rotation.x=-Math.PI/2;eau.position.y=.42;g.add(eau);
  const pied=new THREE.Mesh(new THREE.CylinderGeometry(.25,.4,1.4,10),pierre);pied.position.y=.7;g.add(pied);const vasque=new THREE.Mesh(new THREE.CylinderGeometry(.8,.4,.3,14),pierre);vasque.position.y=1.5;g.add(vasque);
  const jet=new THREE.Mesh(new THREE.ConeGeometry(.08,.9,6),new THREE.MeshLambertMaterial({color:0xd8eef4,transparent:true,opacity:.7}));jet.position.y=2.05;g.add(jet);g.userData.jet586=jet;pose(g,0,F+16);ag(0,F+16,2.35);I.fontaine586=g}
 // --- les champs, le moulin, les réserves (plus loin) ---
 const canne=an>=1815;const champ=(lx,lz,w,d)=>{const n=Math.round(w*d/2.2),geo=new THREE.ConeGeometry(.12,canne?2.2:1.2,4),m=new THREE.InstancedMesh(geo,L(canne?0x9ab04a:0x2f5a2a),n),o=new THREE.Object3D();
  for(let i=0;i<n;i++){const x=lx+rnd(-w/2,w/2),z=lz+rnd(-d/2,d/2),[wx,wz]=W(x,z);o.position.set(wx,I.hAt(wx,wz)+(canne?1.1:.6),wz);o.rotation.set(rnd(-.15,.15),rnd(0,6),rnd(-.15,.15));o.updateMatrix();m.setMatrixAt(i,o.matrix)}S3.add(m);return m};
 [[-45,30,30,24],[45,30,30,24],[-50,-30,26,30],[50,-35,26,30],[0,-60,40,20]].forEach(([x,z,w,d])=>champ(x,z,w,d));
 {const g=new THREE.Group(),bas=L(0x4a4644),mur=new THREE.Mesh(new THREE.BoxGeometry(8,4,6),L(0xc8bca8));mur.position.y=2;g.add(mur);const ch=new THREE.Mesh(new THREE.CylinderGeometry(.6,.9,11,10),bas);ch.position.set(3,5.5,2);g.add(ch);
  const toit=new THREE.Mesh(new THREE.BoxGeometry(8.6,.3,6.6),L(0x8a8680));toit.position.y=4.15;g.add(toit);pose(g,-38,-12);for(const [a,b] of [[-2.5,-1.5],[0,-1.5],[2.5,-1.5],[-2.5,1.5],[0,1.5],[2.5,1.5]])ag(-38+a,-12+b,1.5);
  for(let k=0;k<2;k++){const r=new THREE.Group(),b=new THREE.Mesh(new THREE.BoxGeometry(7,3,4.5),L(0xd0c4ae));b.position.y=1.5;r.add(b);const t=new THREE.Mesh(new THREE.ConeGeometry(4.6,1.8,4),L(0x7a6a50));t.rotation.y=Math.PI/4;t.position.y=3.9;t.scale.z=.65;r.add(t);pose(r,-26-k*9,-24);for(const a of [-2.3,0,2.3])ag(-26-k*9+a,-24,1.5)}}
 // --- au coin, plus bas : la case du commandeur, puis le camp des esclaves ---
 {const g=new THREE.Group(),b=new THREE.Mesh(new THREE.BoxGeometry(4,2.6,3.4),L(0xb8a07a));b.position.y=1.3;g.add(b);const t=new THREE.Mesh(new THREE.ConeGeometry(3.2,1.5,4),L(0x6a5a40));t.rotation.y=Math.PI/4;t.position.y=3.3;g.add(t);pose(g,28,-30);ag(28-1,-30,1.4);ag(28+1,-30,1.4)}
 const paille=L(0xb89a5a),terre=L(0x8a6a44);for(let r=0;r<3;r++)for(let k=0;k<7;k++){const g=new THREE.Group(),b=new THREE.Mesh(new THREE.BoxGeometry(2.6,1.8,2.2),terre);b.position.y=.9;g.add(b);const t=new THREE.Mesh(new THREE.ConeGeometry(2.1,1.6,4),paille);t.rotation.y=Math.PI/4;t.position.y=2.5;g.add(t);pose(g,40+k*4.2,-48-r*5.5);ag(40+k*4.2,-48-r*5.5,1.35)}
 // --- les travailleurs des champs, au loin (silhouettes qui bêchent), et les domestiques près de la maison ---
 {const n=96,corps=new THREE.InstancedMesh(new THREE.CylinderGeometry(.16,.2,1.1,6),L(0x6a5a48),n),tete=new THREE.InstancedMesh(new THREE.SphereGeometry(.14,6,5),L(0x3a2418),n),P=[];
  const zones=[[-45,30,30,24],[45,30,30,24],[-50,-30,26,30],[50,-35,26,30],[0,-60,40,20]];for(let i=0;i<n;i++){const z=zones[i%zones.length];P.push([z[0]+rnd(-z[2]/2,z[2]/2),z[1]+rnd(-z[3]/2,z[3]/2),rnd(0,6)])}
  S3.add(corps);S3.add(tete);I.trav586={corps,tete,P,W}}
 I.dom586=1}
// les domestiques : quelques vrais personnages, vêtus proprement, autour de la maison
function dom586Gens(I,M){const ang=M.rotation.y,c=Math.cos(ang),s=Math.sin(ang),W=(lx,lz)=>[M.position.x+lx*c+lz*s,M.position.z-lx*s+lz*c];const L=[];
 [['servante',-4,9,'eventer'],['servante',5,10,'plateau'],['homme_chemise',-9,4,'balayer'],['servante',9,-3,'lavandiere']].forEach(([m,lx,lz,cl])=>{const [x,z]=W(lx,lz);const o={m,x,z,ang:ang+Math.PI,clip:cl};L.push(o);try{sc581Pose(I,o)}catch(e){}});I.gens586=L}
{const b0=incBoucle287;incBoucle287=function(){const I=typeof INC!=='undefined'?INC:null;const r=b0.apply(this,arguments);try{if(!I||INC!==I||!I.S3)return r;
  if(!I.dom586){const M=I.S3.children.find(o=>o.userData&&o.userData.maison532);if(M){dom586(I,M);dom586Gens(I,M)}else if((I.t586=(I.t586||0)+1)>150)I.dom586=-1}
  const now=performance.now()/1000;
  if(I.trav586){const T=I.trav586,o=new THREE.Object3D();T.P.forEach(([lx,lz,ph],i)=>{const [x,z]=T.W(lx,lz),y=I.hAt(x,z),b=Math.max(0,Math.sin(now*2+ph));o.position.set(x,y+.55,z);o.rotation.set(b*.5,ph,0);o.updateMatrix();T.corps.setMatrixAt(i,o.matrix);o.position.set(x+Math.sin(ph)*b*.3,y+1.22-b*.25,z+Math.cos(ph)*b*.3);o.updateMatrix();T.tete.setMatrixAt(i,o.matrix)});T.corps.instanceMatrix.needsUpdate=true;T.tete.instanceMatrix.needsUpdate=true}
  if(I.fontaine586){const j=I.fontaine586.userData.jet586;j.scale.y=.85+.15*Math.sin(now*9)}
  if(I.gens586){const dt=.016;I.gens586.forEach(o=>{if(o.root){o.root.position.set(o.x,I.hAt(o.x,o.z),o.z);o.root.rotation.y=o.ang;if(o.mx)o.mx.update(dt)}})}
 }catch(e){console.warn('p586',e)}return r}}
