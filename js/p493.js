// ===== p493 : les voyages (p452) prennent vie.
// · Chaque car a sa livrée, son nom peint, son chargement sur la galerie et ses voyageurs (🗣 les cars courant d'air étaient peints
//   de couleurs vives et portaient un nom ; ceux du jeu sont inventés 🎮).
// · Le vent (les cannes, les herbes et les arbres plient par rafales, des feuilles passent), la pluie (averses dans les Hauts, à
//   Salazie, sur la route des Plaines), la brume qui traverse, les nuages.
// · La vie : des oiseaux (papangue au-dessus des Hauts, paille-en-queue le long des falaises et des remparts), des passants sur le bord
//   de la route, des coupeurs dans la canne, des cabris dans les ravines, un pêcheur et sa pirogue sur la plage.
// · Des détails le long du trajet : poteaux et fils du télégraphe, bornes, cases créoles avec leur barrière, boutiques, chapelles,
//   cascades sur les remparts, passage à niveau et maison du garde-barrière, sémaphore à l'entrée des gares. =====
const VENT493={t:{value:0},f:{value:0}},GRIS493=new THREE.Color(0x8a9298);
function vent493(mat){if(!mat||mat.userData.v493)return mat;const c=mat.clone();c.userData.v493=1;
 c.onBeforeCompile=sh=>{sh.uniforms.uT493=VENT493.t;sh.uniforms.uF493=VENT493.f;sh.vertexShader='uniform float uT493;uniform float uF493;\n'+sh.vertexShader.replace('#include <begin_vertex>',
  '#include <begin_vertex>\n{vec2 b=vec2(0.0);\n#ifdef USE_INSTANCING\nb=instanceMatrix[3].xz;\n#endif\nfloat h=max(0.0,position.y);float s=sin(uT493*1.9+b.x*.21+b.y*.17)*.6+sin(uT493*3.7+b.y*.4)*.25;transformed.x+=s*h*h*.05*uF493;transformed.z+=(s*.5+.4)*h*h*.04*uF493;}')};
 c.customProgramCacheKey=()=>'v493'+(mat.map?'m':'')+(mat.vertexColors?'c':'');return c}
// les voyageurs, propres à chaque route
const VOYC493={
 montagne:[['femme_drapee','Une marchande',['Mes soubiques sont sur la galerie : brèdes, bananes, un coq pour le marché de La Possession.','Quand le car penche dans les lacets, on se tient au banc.']],
  ['chinois','Le boutiquier',['Je remonte de la ville avec le riz et le pétrole pour la boutique.','On écrit les dettes dans le carnet ; on paie à la fin de la coupe.']],
  ['vieux','Un gramoun',['🗣 Dans les côtes, le chauffeur crie : « Tout le monde descend pousser ! »','Avant la route du Littoral, tout le monde passait par ici.']],
  ['enfant_colon','Un marmaille',['Regardez, la mer, tout en bas !','Le chauffeur klaxonne à chaque virage !']],
  ['femme_travail','Une blanchisseuse',['Je descends le linge des messieurs de Saint-Denis.','Le vent de la Montagne, il sèche tout.']],
  ['p7_colon','Le chauffeur',['Accrochez-vous, ça tourne !','L’Hirondelle, c’est ma fille qui a peint le nom.']]],
 cilaos:[['jeune_colon','Un curiste',['Je monte prendre les eaux : ✅ les sources chaudes de Cilaos.','Le médecin dit que l’eau guérit les rhumatismes. 🗣']],
  ['vieille','Une brodeuse',['✅ Les « jours » de Cilaos : la broderie, on l’apprend là-haut depuis le début du siècle.','Mes napperons partent jusqu’en France.']],
  ['indienne','Une femme du Sud',['Je vais voir ma cousine, elle cultive les lentilles.','✅ La lentille de Cilaos pousse sur les îlets.']],
  ['enfant_colon','Un marmaille',['Combien il y a de virages ? J’ai arrêté de compter !','J’ai mal au cœur…']],
  ['pretre','Le curé',['Je monte dire la messe aux îlets.','Priez pour les freins, mes enfants.']],
  ['p7_colon','Le chauffeur',['La Cilaosienne connaît chaque virage, comme moi.','Avant la route, on montait à dos d’homme, en chaise à porteurs. ✅']]],
 salazie:[['vieille','Une vieille dame',['Hell-Bourg, c’était la ville d’eau des gens de la côte : ✅ les thermes. ❓ un cyclone les a abîmés.','Prenez un parapluie, à Salazie il pleut tous les jours.']],
  ['chinois','Le boutiquier de Hell-Bourg',['Je tiens la boutique sur la place.','Les gens de la côte montent au frais, l’été.']],
  ['femme_travail','Une cultivatrice',['✅ Les chouchous de Salazie, on les descend vendre en bas.','Les treilles de chouchou couvrent les pentes.']],
  ['enfant_colon','Un marmaille',['La cascade ! Le Voile de la Mariée !','Il pleut sur la galerie, les bananes vont être mouillées.']],
  ['homme_chemise','Un planteur',['La route suit la Rivière du Mât, c’est le seul chemin.','Quand la rivière monte, on attend.']],
  ['p7_colon','Le chauffeur',['L’Étoile de Salazie ne craint pas la pluie.','Sur le pont, je ralentis : la rivière gronde.']]],
 plaines:[['homme_chemise','Le laitier',['Les bidons sur la galerie : le lait de la Plaine des Cafres ✅, pour la ville.','À quatre heures, je trais ; à six heures, je prends le car.']],
  ['servante','Une servante',['Je vais travailler chez des gens du Tampon.','Il fait froid là-haut, j’ai pris mon châle.']],
  ['vieux','Un gramoun',['✅ La route des Plaines traverse l’île entre les deux volcans.','Dans la brume, le chauffeur roule au son du klaxon.']],
  ['indien','Un distillateur',['✅ Le géranium : on le distille dans l’alambic, pour l’essence.','Une tonne de feuilles pour un litre, à peu près. 🗣']],
  ['enfant_colon','Un marmaille',['On voit le volcan ?','J’ai froid aux pieds.']],
  ['p7_colon','Le chauffeur',['L’Express des Plaines, c’est le car le plus solide de la ligne.','Dans la forêt, la route est glissante, on ne double pas.']]]};
// les livrées : caisse, filet, nom ; le chargement ; le temps qu'il fait
const LIV493={montagne:{liv:[0x2c5a8a,0xece2c8],nom:'L’Hirondelle',charge:'velo',meteo:.25},
 cilaos:{liv:[0xa33a24,0xe8c25a],nom:'La Cilaosienne',charge:'sacs',meteo:.1,poussiere:1},
 salazie:{liv:[0x2f6a3e,0xe8d8a8],nom:'L’Étoile de Salazie',charge:'bananes',meteo:.8},
 plaines:{liv:[0xd8a52a,0x5a3a22],nom:'L’Express des Plaines',charge:'bidons',meteo:.7}};
try{for(const k in LIV493){const V=VOYAGES453[k];if(!V)continue;Object.assign(V,LIV493[k]);V.voy=VOYC493[k]||V.voy;V.cle493=k;delete V.pluie}VOYAGES453.train.meteo=.05;VOYAGES453.train.cle493='train'}catch(e){console.warn('p493',e)}
function init493(o){const {sc,voit,cfg,CAR,WV,LV}=o;const R={},MX=[],PAS=[],al=(a,b)=>a+Math.random()*(b-a);let fini=0,tps=0;VENT493.f.value=1;
 const M=c=>new THREE.MeshLambertMaterial({color:c});
 // ---------- le car : nom peint au-dessus du pare-brise, chargement de la galerie ----------
 if(CAR&&cfg.nom){const cv=document.createElement('canvas');cv.width=512;cv.height=96;const x=cv.getContext('2d');x.fillStyle='#'+new THREE.Color(cfg.liv[1]).getHexString();x.fillRect(0,0,512,96);x.fillStyle='#'+new THREE.Color(cfg.liv[0]).getHexString();x.fillRect(0,6,512,6);x.fillRect(0,84,512,6);
  x.font='italic bold 52px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText(cfg.nom,256,50);const t=new THREE.CanvasTexture(cv);
  const p=new THREE.Mesh(new THREE.PlaneGeometry(WV-.2,.38),new THREE.MeshBasicMaterial({map:t}));p.position.set(0,2.0,-LV/2+.05);voit.add(p);
  const q=p.clone();q.scale.set(1.6,1.6,1);q.rotation.y=Math.PI/2;q.position.set(WV/2+.04,.42,0);voit.add(q);const q2=q.clone();q2.rotation.y=-Math.PI/2;q2.position.x=-WV/2-.04;voit.add(q2)}
 if(CAR){const G=new THREE.Group();G.position.y=2.42;voit.add(G);const ch=cfg.charge;
  if(ch==='velo'){const f=M(0x2a2a2a);[[-.35,0],[.35,0]].forEach(([z])=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.3,.025,6,18),f);r.position.set(.5,.3,z+2.6);r.rotation.y=Math.PI/2;G.add(r)});const c=new THREE.Mesh(new THREE.BoxGeometry(.03,.03,.7),f);c.position.set(.5,.45,2.6);G.add(c);
   const cage=new THREE.Mesh(new THREE.BoxGeometry(.5,.4,.5),new THREE.MeshLambertMaterial({color:0xa08050,wireframe:true}));cage.position.set(-.5,.35,-2.2);G.add(cage);const coq=new THREE.Mesh(new THREE.SphereGeometry(.13,8,6),M(0xb04a20));coq.position.set(-.5,.3,-2.2);G.add(coq)}
  if(ch==='sacs')for(let i=0;i<9;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(.45,.25,.6),M([0xd8c8a0,0xc8b890,0xb8a070][i%3]));s.position.set(i%2?.5:-.5,.25+Math.floor(i/6)*.25,-3+(i%6)*1.1);s.rotation.y=al(-.2,.2);G.add(s)}
  if(ch==='bananes')for(let i=0;i<8;i++){const b=new THREE.Group();for(let j=0;j<14;j++){const f=new THREE.Mesh(new THREE.CylinderGeometry(.03,.04,.22,5),M(j%4?0x7aa03a:0x9ab04a));f.position.set(Math.cos(j)*.12,(j/14)*.5,Math.sin(j)*.12);f.rotation.z=.9*Math.cos(j);b.add(f)}b.position.set(i%2?.55:-.55,.25,-3.2+i*.9);b.rotation.z=Math.PI/2;G.add(b)}
  if(ch==='bidons')for(let i=0;i<10;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.16,.19,.5,10),new THREE.MeshLambertMaterial({color:0xc8ccd0,emissive:0x202428}));b.position.set(i%2?.45:-.45,.35,-3+Math.floor(i/2)*1.3);G.add(b)}
  // les ridelles et la caisse prennent la livrée (p452 peint en vert par défaut)
  if(cfg.liv)voit.traverse(m=>{if(m.isMesh&&m.material&&m.material.color&&m.material.color.getHex()===0x3a6a4a)m.material.color.setHex(cfg.liv[0]);if(m.isMesh&&m.material&&m.material.color&&m.material.color.getHex()===0xd8c8a0)m.material.color.setHex(cfg.liv[1])})}
 // ---------- la pluie ----------
 const ND=1600,pos=new Float32Array(ND*6),rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.BufferAttribute(pos,3));
 const abri=(x,z)=>Math.abs(x)<WV/2+.35&&z>(CAR?-LV/2-.5:-35)&&z<LV/2+.5;
 const goutte=(i,haut)=>{let x,z;do{x=al(-22,22);z=al(-40,25)}while(abri(x,z));const y=haut?al(8,14):al(-.5,14);pos.set([x,y,z,x,y+.45,z],i*6)};for(let i=0;i<ND;i++)goutte(i);
 const pluie=new THREE.LineSegments(rg,new THREE.LineBasicMaterial({color:0xc8d4e0,transparent:true,opacity:.55,depthWrite:false}));pluie.frustumCulled=false;sc.add(pluie);rg.setDrawRange(0,0);
 let I=0;const far0=sc.fog?sc.fog.far:300,near0=sc.fog?sc.fog.near:10;
 // ---------- le son : la pluie sur la tôle et le vent ----------
 let sP=null,sV=null;try{if(SND&&SND.ctx&&SND.on){const C=SND.ctx,n=C.createBuffer(1,C.sampleRate*2,C.sampleRate),dd=n.getChannelData(0);for(let i=0;i<dd.length;i++)dd[i]=Math.random()*2-1;
  const mk=(f,q,type)=>{const s=C.createBufferSource();s.buffer=n;s.loop=true;const fl=C.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=C.createGain();g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(SND.out||C.destination);s.start();return {s,g,fl}};
  sP=mk(2600,.4,'bandpass');sV=mk(380,.6,'lowpass')}}catch(e){}
 // ---------- les feuilles et la poussière que le vent emporte ----------
 const FE=[];{const fg=new THREE.PlaneGeometry(.12,.07);for(let i=0;i<40;i++){const f=new THREE.Mesh(fg,new THREE.MeshLambertMaterial({color:cfg.poussiere?0xb89a70:[0x5a7a2a,0x8a8a3a,0x6a5a2a][i%3],side:THREE.DoubleSide}));f.position.set(al(-12,12),al(0,5),al(-30,20));sc.add(f);FE.push(f)}}
 // ---------- la brume qui traverse, les nuages ----------
 const rond=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,.85)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
 const NU=[];for(let i=0;i<14;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:rond,transparent:true,opacity:.0,depthWrite:false,fog:false}));s.position.set(al(-260,200),al(70,130),al(-400,100));s.scale.set(al(60,120),al(20,40),1);sc.add(s);NU.push(s)}
 const BR=[];for(let i=0;i<10;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:rond,transparent:true,opacity:0,depthWrite:false}));s.position.set(al(-30,30),al(1,5),al(-60,10));s.scale.set(al(12,22),al(4,7),1);sc.add(s);BR.push(s)}
 // ---------- les oiseaux ----------
 const OIS=[];const esp=cfg.cle493==='train'?['oi_phaeton','oi_phaeton','oi_petrel','oi_petrel']:cfg.cle493==='plaines'?['oi_papangue','oi_zoiso','oi_zoiso']:['oi_papangue','oi_phaeton','oi_phaeton','oi_zoiso'];
 if(typeof mod104==='function')esp.forEach((n,k)=>mod104(n).then(T=>{if(fini)return;const b=clone104(T,n==='oi_zoiso'?.35:n==='oi_papangue'?1.6:1.2);try{if(typeof ailes167==='function'&&AIL167.P[n])ailes167(b,n,k*1.3)}catch(e){}sc.add(b);
  OIS.push({o:b,cx:al(-40,cfg.mer===false?40:20),cz:al(-90,-20),r:al(10,30),y:n==='oi_zoiso'?al(3,7):al(14,35),w:al(.15,.35)*(k%2?1:-1),ph:al(0,6),n})}).catch(()=>{}));
 // ---------- les décors ajoutés à chaque tronçon ----------
 const bois=M(0x6a5038),blanc=M(0xece6d6),rouge=M(0xa83a2a),gris=M(0x8a8a86);
 function marcheur(g,x,z,dir,mods,clip){const m=mods[Math.floor(Math.random()*mods.length)];if(typeof p3Charge!=='function')return;
  p3Charge(m).then(()=>p3Instance(m)).then(X=>{if(fini||!g.parent)return;const o=X.g.scene;o.position.set(x,-.5,z);o.rotation.y=dir>0?0:Math.PI;g.add(o);const A=X.g.animations;const a=(clip&&A.find(c=>c.name===clip))||A.find(c=>c.name==='marche')||A.find(c=>c.name==='repos_debout');
   if(a){const ac=X.mx.clipAction(a);ac.time=Math.random()*a.duration;ac.play()}MX.push(X.mx);if(!clip||!A.find(c=>c.name===clip))PAS.push({o,dir,v:al(.9,1.3)})}).catch(()=>{})}
 function caseCreole(g,x,z,ry){const c=new THREE.Group();c.position.set(x,-.5,z);c.rotation.y=ry;g.add(c);const coul=[0xe8dcc0,0xd8e4d0,0xf0d8a8,0xc8d8e8][Math.floor(Math.random()*4)];
  const m=new THREE.Mesh(new THREE.BoxGeometry(5,2.6,3.4),M(coul));m.position.y=1.3;c.add(m);const t=new THREE.Mesh(new THREE.ConeGeometry(4,1.6,4),M(Math.random()<.5?0xa03a2a:0x6a7078));t.rotation.y=Math.PI/4;t.scale.set(1.05,1,.75);t.position.y=3.4;c.add(t);
  const va=new THREE.Mesh(new THREE.BoxGeometry(5,.12,1.6),bois);va.position.set(0,2.5,2.4);c.add(va);for(const dx of [-2.3,0,2.3]){const p=new THREE.Mesh(new THREE.BoxGeometry(.12,2.5,.12),blanc);p.position.set(dx,1.25,3.15);c.add(p)}
  for(const dx of [-1.6,1.6]){const f=new THREE.Mesh(new THREE.BoxGeometry(.7,1,.05),M(0x3a6a5a));f.position.set(dx,1.4,1.72);c.add(f)}
  for(let i=-6;i<=6;i++){const p=new THREE.Mesh(new THREE.BoxGeometry(.08,.9,.08),blanc);p.position.set(i*.6,.45,5.2);c.add(p)}const tr=new THREE.Mesh(new THREE.BoxGeometry(7.4,.07,.05),blanc);tr.position.set(0,.75,5.2);c.add(tr);
  if(Math.random()<.5){const lg=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.5),M(0xf0f0e8));lg.position.set(-3.6,1.3,3.5);lg.rotation.y=.3;c.add(lg)}return c}
 function deco(g,k,z0,TUI){const s=k==='gare'||k==='ville'?-1:Math.random()<.5?-1:1;const cote=x=>cfg.mer===false?x*(Math.random()<.5?1:-1):-Math.abs(x);
  // le télégraphe (✅ il suit la voie ferrée et les routes) : deux poteaux par tronçon, trois fils
  if(k!=='tunnel'&&k!=='pont'){const xp=CAR?-4.2:-3.1;for(const zz of [-TUI/4,TUI/4]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.09,.12,6.5,6),bois);p.position.set(xp,2.7,zz);g.add(p);const tv=new THREE.Mesh(new THREE.BoxGeometry(.08,.08,1.1),bois);tv.position.set(xp,5.6,zz);tv.rotation.y=Math.PI/2;g.add(tv)}
   const pts=[];for(const dx of [-.45,0,.45])for(let i=0;i<20;i++){const f=j=>{const z=-TUI/2+j*TUI/20,u=(((z+TUI/4)/(TUI/2))%1+1)%1;return new THREE.Vector3(xp+dx,5.62-.35*Math.sin(Math.PI*u),z)};pts.push(f(i),f(i+1))}
   const lf=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x2a2a2a}));g.add(lf);
   if(CAR&&Math.random()<.5){const bo=new THREE.Mesh(new THREE.BoxGeometry(.3,.6,.18),blanc);bo.position.set(3.4,-.2,al(-20,20));g.add(bo);const bt=new THREE.Mesh(new THREE.BoxGeometry(.31,.18,.19),rouge);bt.position.set(3.4,.18,bo.position.z);g.add(bt)}}
  // les cases, la boutique, la chapelle
  if(['canne','ville','plaine','geranium','cirque','gare'].includes(k)&&Math.random()<.75){const n=1+Math.floor(Math.random()*2);for(let i=0;i<n;i++){const x=cote(al(12,24)),c=caseCreole(g,x,al(-22,22),x<0?Math.PI/2:-Math.PI/2);
    if(i===0&&(k==='ville'||k==='gare'||k==='cirque')&&Math.random()<.5){const cv=document.createElement('canvas');cv.width=256;cv.height=64;const t=cv.getContext('2d');t.fillStyle='#e8d8a0';t.fillRect(0,0,256,64);t.fillStyle='#7a2a1a';t.font='bold 34px Georgia,serif';t.textAlign='center';t.fillText('BOUTIK',128,44);
     const pn=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.65),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv)}));pn.position.set(0,2.85,3.3);c.add(pn)}}}
  if((k==='cirque'||k==='plaine')&&Math.random()<.2){const x=cote(al(18,30)),ch=new THREE.Group();ch.position.set(x,-.5,al(-15,15));g.add(ch);const b=new THREE.Mesh(new THREE.BoxGeometry(4,3.4,7),blanc);b.position.y=1.7;ch.add(b);const t=new THREE.Mesh(new THREE.ConeGeometry(4.2,2,4),gris);t.rotation.y=Math.PI/4;t.scale.z=1.6;t.position.y=4.3;ch.add(t);
   const cl=new THREE.Mesh(new THREE.BoxGeometry(1.2,2.4,1.2),blanc);cl.position.set(0,5,-3.4);ch.add(cl);const cx=new THREE.Mesh(new THREE.BoxGeometry(.08,.8,.08),gris);cx.position.set(0,6.7,-3.4);ch.add(cx);const cx2=new THREE.Mesh(new THREE.BoxGeometry(.5,.08,.08),gris);cx2.position.set(0,6.85,-3.4);ch.add(cx2)}
  // la cascade sur le rempart
  if((k==='ravine'||k==='cirque')&&Math.random()<.6){const h=al(30,70),x=k==='cirque'?(Math.random()<.5?-82:82):60;const ca=new THREE.Mesh(new THREE.PlaneGeometry(al(1.5,4),h),new THREE.MeshBasicMaterial({color:0xeef4f8,transparent:true,opacity:.8}));ca.position.set(x,h/2-.5+(k==='ravine'?-30:0),al(-20,20));ca.rotation.y=x>0?-Math.PI/2:Math.PI/2;g.add(ca);
   const em=new THREE.Sprite(new THREE.SpriteMaterial({map:rond,transparent:true,opacity:.6,depthWrite:false}));em.position.set(x,ca.position.y-h/2+1.5,ca.position.z);em.scale.set(10,5,1);g.add(em)}
  // les rochers épars
  if(['ravine','cirque','foret','falaise'].includes(k)){const im=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),new THREE.MeshLambertMaterial({color:0x6e6a62,flatShading:true}),8),Mx=new THREE.Matrix4();for(let i=0;i<8;i++){const sz=al(.3,1.4);Mx.compose(new THREE.Vector3(cote(al(4,14)),-.5+sz*.3,al(-28,28)),new THREE.Quaternion().setFromEuler(new THREE.Euler(al(0,3),al(0,3),0)),new THREE.Vector3(sz,sz*.7,sz));im.setMatrixAt(i,Mx)}g.add(im)}
  // le train : passage à niveau et maison du garde-barrière, sémaphore à l'entrée des gares
  if(!CAR&&k==='canne'&&Math.random()<.35){const z=al(-15,15);const ch=new THREE.Mesh(new THREE.PlaneGeometry(4,10),M(0x9a8a6a));ch.rotation.x=-Math.PI/2;ch.position.set(-4,-.44,z);g.add(ch);
   const ba=new THREE.Mesh(new THREE.BoxGeometry(.1,.1,4.5),blanc);ba.position.set(-3,.6,z-2.6);g.add(ba);for(let i=0;i<5;i++){const r=new THREE.Mesh(new THREE.BoxGeometry(.11,.11,.4),rouge);r.position.set(-3,.6,z-4.4+i*.9);g.add(r)}
   const mg=caseCreole(g,-11,z-9,Math.PI/2);mg.scale.setScalar(.75);marcheur(g,-3.6,z-3.4,1,['femme_travail','servante'],'repos_debout')}
  if(!CAR&&k==='gare'){const z=al(-25,-20),m=new THREE.Mesh(new THREE.CylinderGeometry(.08,.1,6,6),gris);m.position.set(-2.6,2.5,z);g.add(m);const br=new THREE.Mesh(new THREE.BoxGeometry(.08,.25,1.6),rouge);br.position.set(-2.6,5,z+.6);br.rotation.x=-.6;g.add(br)}
  // la vie : passants, coupeurs, cabris, pêcheur
  if(['canne','ville','plaine','geranium','cirque','gare','foret'].includes(k)&&Math.random()<.65){const n=1+Math.floor(Math.random()*2);for(let i=0;i<n;i++){const sd=Math.random()<.5?-1:1;marcheur(g,sd*(CAR?3.8:3.4),al(-25,25),Math.random()<.5?1:-1,['homme_chemise','femme_drapee','indienne','vieux','enfant_colon','femme_travail','chinois','indien'])}}
  if(k==='canne'&&Math.random()<.7)for(let i=0;i<2+Math.floor(Math.random()*2);i++)marcheur(g,-al(8,20),al(-20,20),1,['homme_chemise','indien','femme_travail'],Math.random()<.5?'bois':'cueillir_sol');
  if((k==='ravine'||k==='cirque'||k==='falaise')&&typeof mod104==='function'&&Math.random()<.5)mod104('ani_cabri').then(T=>{if(fini||!g.parent)return;for(let i=0;i<3;i++){const o=clone104(T,.8,true);o.position.set(cote(al(5,12)),-.5+(k==='falaise'?al(2,8):0),al(-20,20));o.rotation.y=al(0,6);g.add(o)}}).catch(()=>{});
  if((k==='plaine'||k==='geranium')&&typeof mod104==='function'&&Math.random()<.4)mod104('ani_chien').then(T=>{if(fini||!g.parent)return;const o=clone104(T,.7,true);o.position.set(al(-6,-4),-.5,al(-15,15));o.rotation.y=al(0,6);g.add(o)}).catch(()=>{});
  if(!CAR&&cfg.mer!==false&&['canne','ville','etang'].includes(k)&&Math.random()<.4){const pi=new THREE.Group();pi.position.set(al(10,13),-.45,al(-20,20));pi.rotation.y=al(-.4,.4);g.add(pi);const co=new THREE.Mesh(new THREE.CylinderGeometry(.45,.3,5,8,1,true,0,Math.PI),M(0x5a3a22));co.rotation.set(Math.PI/2,0,Math.PI);co.scale.z=.5;pi.add(co);
   const bal=new THREE.Mesh(new THREE.BoxGeometry(.08,.08,3),bois);bal.position.set(1.2,.1,0);pi.add(bal);marcheur(g,pi.position.x-1.5,pi.position.z+2,1,['homme_chemise','indien'],'repos_debout')}
  // le vent dans la végétation : on plie les instances (cannes, herbes, arbres), y compris celles chargées plus tard
  const plie=()=>g.traverse(m=>{if(m.isInstancedMesh&&!m.userData.v493&&m.material&&!Array.isArray(m.material)&&m.geometry.type!=='DodecahedronGeometry'&&m.geometry.type!=='SphereGeometry'){m.userData.v493=1;m.material=vent493(m.material)}});plie();setTimeout(plie,1500);setTimeout(plie,5000)}
 // v516 : aux passages clés du trajet, le jeu redevient cinéma quelques secondes (bandes noires), puis rend la main
 {let M=null;const vus={},bar=document.createElement('div');bar.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:4;box-shadow:inset 0 70px 0 #000,inset 0 -70px 0 #000;opacity:0;transition:opacity .8s';
  const PLANS={pont:{d:7,P:[-24,-13,-6],L:[0,1,-12],t:'Le pont, au-dessus de la ravine.'},tunnel:{d:6,P:[-1.5,2.1,9],L:[0,1.6,-6],t:'Dans le tunnel, les fenêtres éclairées à la lampe.'},falaise:{d:7,P:[34,10,6],L:[0,3,-14],t:'Entre la falaise et la mer.'},gare:{d:6,P:[-6.5,1.7,-16],L:[0,1.4,0],t:''},etang:{d:6,P:[-30,6,-10],L:[0,2,-8],t:'L’étang.'},canne:{d:5,P:[-14,2.6,8],L:[0,1.6,-6],t:''}};
  R.cam=(cam,voit,dt,p,ip)=>{if(!p)return;if(!bar.parentNode){const d=document.getElementById('trn452');if(d)d.appendChild(bar)}const now=performance.now();
   if(!M){const key=p.k+'#'+(p.a??'')+'#'+(p.k==='gare'?ip:Math.floor((ip||0)/4));const pl=PLANS[p.k];if(pl&&!vus[key]&&!(p.k==='canne'&&Math.random()<.7)){vus[key]=1;M={pl,t0:now};bar.style.opacity=1}}
   if(M){const u=(now-M.t0)/1000/M.pl.d;if(u>=1){M=null;bar.style.opacity=0;return}const e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,P=M.pl.P,L=M.pl.L;cam.position.set(P[0],P[1],P[2]+e*6).add(voit.position);const tg=new THREE.Vector3(L[0],L[1],L[2]+e*4).add(voit.position);let trop=false;try{trop=window.ANTI452&&ANTI452(cam,tg)}catch(_){}if(trop){/* v525 : plan bouché par la roche : on rend la main tout de suite */M=null;bar.style.opacity=0;return}cam.lookAt(tg)}}}
 R.deco=(g,k,z0,sol,TUI)=>{try{deco(g,k,z0,TUI)}catch(e){console.warn('p493 deco',e)}};
 // ---------- à chaque image ----------
 R.maj=(dt,vit,k)=>{if(fini)return;tps+=dt;VENT493.t.value=tps;
  // les rafales
  const raf=.55+.45*Math.max(0,Math.sin(tps*.37)*Math.sin(tps*.13+1));VENT493.f.value=raf*(1+.6*I);
  // l'averse : selon la route, le lieu, et le moment
  const lieu=k==='foret'||k==='cirque'?1:k==='plaine'?.8:k==='ravine'?.6:k==='tunnel'?0:.3,ondee=.5+.5*Math.sin(tps*.05+1.3),cible=Math.min(1,(cfg.meteo||0)*lieu*1.6*ondee);I+=(cible-I)*Math.min(1,dt*.25);R.pluie=I;
  const nd=Math.floor(ND*I);rg.setDrawRange(0,nd*2);const vx=(1.5+raf*3);
  for(let i=0;i<nd;i++){const j=i*6;let y=pos[j+1]-dt*15;const dz=vit*dt;pos[j]+=vx*dt*.4;pos[j+3]+=vx*dt*.4;pos[j+2]+=dz;pos[j+5]+=dz;pos[j+1]=y;pos[j+4]=y+.45;if(y<-.6||pos[j+2]>25)goutte(i,true);
   pos[j+3]=pos[j]-vx*.03;pos[j+5]=pos[j+2]-(vit*.03)}
  rg.attributes.position.needsUpdate=true;
  if(sc.background&&sc.background.isColor&&k!=='tunnel'&&I>.02){sc.background.lerp(GRIS493,Math.min(.9,I*.6));if(sc.fog)sc.fog.color.copy(sc.background)}
  if(sc.fog&&k!=='tunnel'){sc.fog.far+=((far0*(1-.55*I))-sc.fog.far)*Math.min(1,dt);sc.fog.near=near0}
  try{if(sP){const t=SND.ctx.currentTime;sP.g.gain.setTargetAtTime(I*.12,t,.5);sV.g.gain.setTargetAtTime((CAR?.05:.025)*raf*(k==='tunnel'?.2:1),t,.4);sV.fl.frequency.setTargetAtTime(260+raf*380,t,.5)}}catch(e){}
  // les feuilles
  FE.forEach((f,i)=>{f.position.z+=vit*dt+raf*2*dt;f.position.x+=(vx-1)*dt*.6;f.position.y+=Math.sin(tps*3+i)*dt*.6-dt*.3;f.rotation.x+=dt*(2+i%3);f.rotation.y+=dt*1.3;if(f.position.z>20||f.position.y<-.4){f.position.set(al(-12,12),al(.5,5),al(-40,-25))}f.visible=k!=='tunnel'&&(i<12+raf*28)});
  // brume (Hauts, forêt, plaine) et nuages
  const bru=k==='foret'||k==='plaine'||(k==='cirque'&&cfg.cle493==='salazie')?.45:k==='ravine'?.18:0;BR.forEach((s,i)=>{s.position.z+=vit*dt*.9+dt*.8;s.position.x+=dt*.5;if(s.position.z>15){s.position.z=al(-80,-50);s.position.x=al(-30,30)}s.material.opacity+=((bru*(.6+.4*Math.sin(i+tps*.2)))-s.material.opacity)*Math.min(1,dt*.5)});
  NU.forEach((s,i)=>{s.position.z+=dt*(2+vit*.05);s.position.x+=dt*1.5;if(s.position.z>150)s.position.z=-420;s.material.opacity+=((k==='tunnel'?0:.35+I*.4)-s.material.opacity)*Math.min(1,dt*.5);s.material.color.setScalar(1-I*.35)});
  // les oiseaux tournent ; ceux qu'on dépasse reviennent devant
  OIS.forEach(b=>{b.cz+=vit*dt*.85;if(b.cz>30){b.cz=al(-120,-70);b.cx=al(-40,30)}const a=tps*b.w+b.ph,o=b.o,x0=o.position.x,z0=o.position.z;o.position.set(b.cx+Math.cos(a)*b.r,b.y+Math.sin(tps*.4+b.ph)*2,b.cz+Math.sin(a)*b.r);
   o.rotation.y=Math.atan2(o.position.x-x0,o.position.z-z0);o.rotation.z=-b.w*.8;o.visible=k!=='tunnel'});
  // les passants avancent
  PAS.forEach(p=>{p.o.position.z+=p.dir*p.v*dt});MX.forEach(m=>m.update(dt))};
 R.stop=()=>{fini=1;VENT493.f.value=0;try{const t=SND.ctx.currentTime;[sP,sV].forEach(s=>{if(!s)return;s.g.gain.setTargetAtTime(0,t,.3);setTimeout(()=>{try{s.s.stop()}catch(e){}},1500)})}catch(e){}};
 return R}
try{Object.assign(window.TR363=window.TR363||{},{"L’Hirondelle":"The Swallow","La Cilaosienne":"The Cilaos Girl","L’Étoile de Salazie":"The Star of Salazie","L’Express des Plaines":"The Plains Express"})}catch(e){}
