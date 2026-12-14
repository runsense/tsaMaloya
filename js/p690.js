// ===== p690 (v681) : « ajuster les autres comme les finish : les noms et même leurs actions ; jouer sur les mœurs péi, du comique
// même dans les gestes ». Les coups finaux de départ (p686e) suivent la logique de l'auteur : le nom est une réplique du personnage,
// le premier geste met l'adversaire en position, le dernier montre son trait. Ici : la gifle de la dame, et les objets qui
// apparaissent en main pendant un geste (la savate deux-doigts, la bouteille de sirop de canne). 🎮 répliques inventées pour le jeu.
// 1) « son sport de combats est la gifle, mais gifle pas ? » : l'art « gifle » n'avait aucun geste de gifle (il prenait les coups de
//    poing de base). Main ouverte : la gifle, puis l'aller-retour.
try{if(typeof MXSTY188!=='undefined')MXSTY188.gifle=Object.assign({},MXSTY188.gifle||{},{p1:'Gifle',p2:'Gifle',p3:'Gifle_Aller_Retour',up:'Gifle_Aller_Retour'})}catch(e){}
// 2) les objets en main : un os vide accroché à la main droite (invisible, échelle 0) ; arme372 le montre pendant le geste
//    (voir arme686 : Savate_Deux_Doigts → acc690_savate, Gorgee → acc690_bouteille)
function accessoires690(scene){try{if(!scene||scene.userData.acc690)return;const os={};scene.traverse(b=>{if(b.isBone&&!os[b.name])os[b.name]=b});
 const H=os.RightHand,FA=os.RightForeArm;if(!H||!FA)return;scene.userData.acc690=1;scene.updateMatrixWorld(true);
 const W=b=>b.getWorldPosition(new THREE.Vector3());const h=W(H),u=Math.max(.02,h.distanceTo(W(FA)));
 // la direction de la main : vers le majeur s'il existe, sinon dans le prolongement de l'avant-bras
 const doigt=os.RightHandMiddle1||os.RightHandIndex1;const dir=(doigt?W(doigt).sub(h):h.clone().sub(W(FA))).normalize();
 const mk=(nom,objet)=>{const b=new THREE.Bone();b.name=nom;H.add(b);scene.updateMatrixWorld(true);
  /* v681 : la place se calcule dans le monde puis se ramène sous l'os (la scène du combattant est elle-même déplacée et agrandie : y poser l'objet avec des coordonnées du monde l'envoyait loin de la main) */const M=new THREE.Matrix4().compose(h.clone().add(dir.clone().multiplyScalar(u*.25)),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),dir),new THREE.Vector3(1,1,1));new THREE.Matrix4().copy(b.matrixWorld).invert().multiply(M).decompose(objet.position,objet.quaternion,objet.scale);b.add(objet);/* échelle 0 après l'accroche (une échelle nulle rendrait l'accroche impossible) */b.scale.set(0,0,0)};
 // la savate deux-doigts : semelle de caoutchouc et sa bride en Y
 {const g=new THREE.Group(),m=new THREE.MeshLambertMaterial({color:0x2a5ad0}),bride=new THREE.MeshLambertMaterial({color:0xf0f0f0});
  const s=new THREE.Mesh(new THREE.BoxGeometry(u*.42,u*1.05,u*.06),m);s.position.y=u*.3;g.add(s);
  [-1,1].forEach(c=>{const t=new THREE.Mesh(new THREE.BoxGeometry(u*.035,u*.4,u*.035),bride);t.position.set(c*u*.11,u*.35,u*.08);t.rotation.z=c*.5;g.add(t)});mk('acc690_savate',g)}
 // la bouteille de sirop de canne : verre brun, bouchon
 {const g=new THREE.Group();const v=new THREE.Mesh(new THREE.CylinderGeometry(u*.13,u*.13,u*.5,12),new THREE.MeshLambertMaterial({color:0x5a2e0c}));v.position.y=u*.15;g.add(v);
  const c=new THREE.Mesh(new THREE.CylinderGeometry(u*.05,u*.08,u*.2,10),new THREE.MeshLambertMaterial({color:0x5a2e0c}));c.position.y=u*.5;g.add(c);
  const b=new THREE.Mesh(new THREE.CylinderGeometry(u*.045,u*.045,u*.07,8),new THREE.MeshLambertMaterial({color:0xc8a878}));b.position.y=u*.63;g.add(b);
  g.rotation.x=Math.PI/2;const G2=new THREE.Group();G2.add(g);mk('acc690_bouteille',G2)}}catch(e){console.warn('accessoires690',e)}}
if(typeof mx188Ajoute==='function'){const a0=mx188Ajoute;mx188Ajoute=function(o,f){const r=a0.apply(this,arguments);try{if(o&&o.g)accessoires690(o.g.scene)}catch(e){}return r}}
// 3) les noms en anglais
try{Object.assign(window.TR363=window.TR363||{},{
 'Gard mon bra !':'Look at my arm!','La pose du miroir':'The mirror pose','Mi té i koné !':'I knew it!','Les bras longs':'The long arms',
 'Mi koné out somin':'I know your path','Le coup de fusil':'The gunshot','Zot i tienbo, mwin mi ramas':'You hold on, I collect','Tout lé pou moin':'It’s all for me',
 'Sirop i done la fors':'Syrup gives strength','La kann goyavié':'The guava cane','Kosa ou la di ?':'What did you say?','La savate deux-doigts':'The flip-flop',
 'Manant !':'Peasant!','La claque de cour':'The courtly slap','Kann i kas pa':'The cane never breaks','Dé pié, in kou':'Two feet, one blow',
 'Le koud lé pli dir ké le pwin':'The elbow is harder than the fist','Mi éteint a ou':'I’m putting you out','Pa le tan di ou bonzour':'No time to say hello','Le retourné sauté':'The jumping spin kick',
 'Rant dan la kaz':'Get in the cage','Big i pas, tout i kas':'Big goes by, everything breaks','Tout lé kan avek mwin':'Every camp with me',
 'Ou trouv pa mwin':'You can’t find me','Le piton':'The peak','Pli vit ké la nouvèl':'Faster than the news','Rwa i pardonn pa':'The king does not forgive',
 'Mi kas mon sinn':'I break my chain','La chaîne brisée':'The broken chain','Pour Dieu et la liberté':'For God and liberty','Libertalia':'Libertalia',
 'À qui saura comprendre':'To whoever can understand','À l’abordage':'Board her!','Le fils du forban':'The pirate’s son','Paré à virer':'Ready about','À la cale !':'Into the hold!',
 'Pas de quartier':'No quarter','Plus de drapeau':'No more flag','Double solde':'Double pay','Ma foi est à moi':'My faith is my own','Kenavo !':'Kenavo! (farewell)',
 'Fady !':'Fady! (taboo)','L’eau qui guérit':'The healing water',
 'Dann oui na pwin batay':'In a yes there is no fight','Kabri i manz salad':'The goat eats the salad','Mi sa arrang out portrait':'I’ll rearrange your face','Tangaz la pété':'It’s all kicked off',
 'Fé pa le kok si ou lé pa paré':'Don’t play the rooster if you’re not ready','Plak atèr':'Down on the ground','Krazé':'Crushed','Met le fé':'Set it on fire','Fé pa le mariol ek mwin !':'Don’t show off with me!','Aret plané té !':'Stop messing about!','Koud’pié retourné':'Spinning kick','Fé le mariol':'Showing off','Bwar out tizane':'Drink your herbal tea','Le sikidy la di':'The sikidy has spoken','Le doekoem a parlé':'The doekoem has spoken'})}catch(e){}

// 4) v681 le moringue avait ni gestes ni enchaînements à lui : Dimitile et Cimendef frappaient avec les coups de base (« Une-deux »,
//    « Pied bas, pied haut »). Le lexique du moringue donné par l'auteur : la garde, anparé (parer, esquiver), la bourrante (chassé de
//    face, au talon), le talon malgas (circulaire haut, au talon), le koud'pié sizo (ciseau sauté), le talon zirondèl (retourné, sauté),
//    le zambèk (croche-pied, balayage), le kas kou san tous (le pied passe au ras du cou sans toucher). Les gestes sont les mouvements
//    captés les plus proches 🎮 ; les noms sont ceux du moringue 🗣.
try{if(typeof MXSTY188!=='undefined')MXSTY188.moring=Object.assign({},MXSTY188.moring||{},{idle:'Garde_Moringue',bloc:'Esquiva_Basse',k1:'Kicking',k2:'Meia_Lua_De_Compasso',k3:'Hurricane_Kick',ret:'Chapa-Giratoria',bal:'Rasteira_1',ka:'Armada'})}catch(e){}
try{if(typeof CMB379!=='undefined')CMB379.moring=[{n:'Zambèk, talon malgas',seq:['bal','k2']},{n:'Bourrante, talon zirondèl',seq:['k1','ret']},{n:'Bourrante, koud’pié sizo',seq:['k1','k3']}]}catch(e){}
try{Object.assign(window.TR363=window.TR363||{},{'Zambèk, talon malgas':'Zambèk (trip), malgas heel kick','Bourrante, talon zirondèl':'Bourrante (push kick), swallow heel kick','Bourrante, koud’pié sizo':'Bourrante, scissor kick'})}catch(e){}

// 5) v681 la réplique d'entrée : au début du match (première manche), le combattant lance sa phrase — « fé pa le mariol… pour
//    Cimendef au début du match, et arret plané… pour Simangalove au début aussi » (l'auteur). Elle s'affiche juste après
//    « Manche 1 · combattez ! ».
/* sa propre bulle : le message partagé du duel (« dire ») est aussitôt remplacé par les conseils de jeu, la réplique passait inaperçue */
function bulle690(n,t){try{let d=document.getElementById('repl690');if(!d){d=document.createElement('div');d.id='repl690';d.style.cssText='position:fixed;left:0;right:0;top:20%;z-index:122;text-align:center;pointer-events:none;transition:opacity .4s;font:italic 700 30px/1.25 Georgia,serif;color:#fff6e0;text-shadow:0 0 14px #000,0 2px 4px #000';document.body.appendChild(d)}
 const en=typeof LANG363!=='undefined'&&LANG363==='en'&&TR363[t];d.innerHTML='<small style="font:600 15px system-ui;letter-spacing:.06em;opacity:.85">'+(typeof tr363==='function'?tr363(n):n)+'</small><br>« '+t+' »'+(en?'<br><small style="font:italic 15px Georgia,serif;opacity:.8">'+en+'</small>':'');d.style.opacity=1;clearTimeout(bulle690.h);bulle690.h=setTimeout(()=>{d.style.opacity=0},2600)}catch(e){}}
const REPL690={cimendef:'Fé pa le mariol ek mwin !',simangalove:'Aret plané té !'};
if(typeof start381==='function'){const s0=start381;start381=function(G,A,B,el,dire){const r=s0.apply(this,arguments);try{if(G&&G.r===1&&!G.repl690&&typeof dire==='function'){
 const L=[A,B].filter(c=>c&&c.f&&REPL690[c.f.k]);if(L.length){G.repl690=1;/* le panneau d'avant-match (st381) couvre l'écran : la réplique part quand il se ferme, après « Manche 1 · combattez ! » */const t0=Date.now();const iv=setInterval(()=>{if(G.st381&&Date.now()-t0<120000)return;clearInterval(iv);const d0=Math.max(300,2300-(Date.now()-t0));L.forEach((c,i)=>setTimeout(()=>{const t=REPL690[c.f.k];bulle690(c.f.n,t)},d0+i*2700))},200)}}}catch(e){console.warn('repl690',e)}return r}}

// 6) v681 « oui en moringue lui » : le roulèr du kabar se bat en moringue (il était en moraingy, l'art malgache)
try{if(typeof DUE!=='undefined'&&DUE.F.kabar)DUE.F.kabar.st='moring'}catch(e){}
// 7) v681 « la morès, et même les marrons » : la morès (mauresque), le pantalon de toile ample, blanc, des moringueurs (torse et
//    pieds nus 🗣) — pour Dimitile, Cimendef et le roulèr du kabar, et pour les marrons (Laverdure, Anchaing, Fatie, Baal).
//    Des pans de toile accrochés au bassin, aux cuisses et aux jambes (ils suivent les gestes ; la peau n'est pas repeinte).
function mores690(scene,coul){try{let body=null;scene.traverse(o=>{if(o.isSkinnedMesh&&o.geometry&&o.geometry.attributes.position&&(!body||o.geometry.attributes.position.count>body.geometry.attributes.position.count))body=o});if(!body)return;
 // v682 : la morès est une pièce de toile riggée sur le squelette du corps (elle plie aux genoux et aux hanches, sans se casser) ;
 // elle se construit dans l'espace de liaison du corps (les os tels qu'à la liaison), quelle que soit la pose du moment
 const sk=body.skeleton,B=sk.bones,ix=n=>B.findIndex(b=>b.name===n),P=n=>{const i=ix(n);return i<0?null:new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().copy(sk.boneInverses[i]).invert())};
 const H=P('Hips'),LU=P('LeftUpLeg'),RU=P('RightUpLeg');if(!H||!LU||!RU)return;const w=LU.distanceTo(RU),pos=[],sIdx=[],sW=[],ind=[];
 const ring=(c,d,r,seg,wts)=>{const a=new THREE.Vector3(1,0,0);if(Math.abs(d.dot(a))>.9)a.set(0,0,1);const u=new THREE.Vector3().crossVectors(d,a).normalize(),v=new THREE.Vector3().crossVectors(d,u).normalize();const s0=pos.length/3;
  for(let k=0;k<seg;k++){const t=k/seg*Math.PI*2,p=c.clone().add(u.clone().multiplyScalar(Math.cos(t)*r)).add(v.clone().multiplyScalar(Math.sin(t)*r*.92));pos.push(p.x,p.y,p.z);const w4=wts.slice(0,4);while(w4.length<4)w4.push([0,0]);sIdx.push(...w4.map(x=>x[0]));sW.push(...w4.map(x=>x[1]))}return s0};
 const tube=(R,seg)=>{for(let r=0;r<R.length-1;r++)for(let k=0;k<seg;k++){const a=R[r]+k,b=R[r]+(k+1)%seg,c=R[r+1]+k,d=R[r+1]+(k+1)%seg;ind.push(a,c,b,b,c,d)}};
 const SEG=16,h=ix('Hips');
 ['Left','Right'].forEach(c=>{const U=P(c+'UpLeg'),K=P(c+'Leg'),F=P(c+'Foot'),iu=ix(c+'UpLeg'),ik=ix(c+'Leg');if(!U||!K||!F||iu<0||ik<0)return;
  const d1=K.clone().sub(U).normalize(),d2=F.clone().sub(K).normalize(),dk=d1.clone().add(d2).normalize(),R=[];
  // du haut de la cuisse (un peu au-dessus de l'os, sous la ceinture) jusqu'à la cheville : large et ample, la toile tombe droit
  const N1=6,N2=6;for(let k=0;k<=N1;k++){const t=k/N1;const c0=U.clone().lerp(K,t).add(new THREE.Vector3(0,k===0?w*.18:0,0));const r=w*(.66-.14*t);const wk=t>.75?(t-.75)/.25*.5:0,wh=k===0?.35:k===1?.12:0;
   R.push(ring(c0,k===N1?dk:d1,r,SEG,[[iu,1-wk-wh],[ik,wk],[h,wh]].filter(x=>x[1]>0)))}
  for(let k=1;k<=N2;k++){const t=k/N2;const c0=K.clone().lerp(F,t*.96);const r=w*(.52-.04*t);const wk=t<.25?.5+t/.25*.5:1;R.push(ring(c0,d2,r,SEG,[[ik,wk],[iu,1-wk]].filter(x=>x[1]>0)))}
  tube(R,SEG)});
 // la ceinture de toile, nouée à la taille, qui couvre le bassin jusqu'à l'entrejambe
 {const mi=LU.clone().add(RU).multiplyScalar(.5),R=[];for(let k=0;k<=3;k++){const t=k/3;const c0=new THREE.Vector3(mi.x,H.y+w*.22-(H.y+w*.22-(mi.y-w*.12))*t,mi.z);R.push(ring(c0,new THREE.Vector3(0,-1,0),w*(.86+.14*t),SEG,[[h,1]]))}tube(R,SEG)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(sIdx,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sW,4));g.setIndex(ind);g.computeVertexNormals();
 const m=new THREE.MeshLambertMaterial({color:coul||0xefebe1,side:THREE.DoubleSide});m.skinning=true;const M=new THREE.SkinnedMesh(g,m);M.name='mores690';M.frustumCulled=false;
 body.parent.add(M);M.position.copy(body.position);M.quaternion.copy(body.quaternion);M.scale.copy(body.scale);M.bind(sk,body.bindMatrix)}catch(e){console.warn('mores690',e)}}
/* posée à la création du combattant, sans passer par LOOK687 (qui changerait aussi la taille et le teint de Dimitile et Cimendef) */
const MORES690=['dimitile','cimendef','kabar','laverdure284','anchaing284','fatie284','baal284'];
if(typeof mx188Ajoute==='function'){const a1=mx188Ajoute;mx188Ajoute=function(o,f){const r=a1.apply(this,arguments);try{if(o&&o.g&&f&&MORES690.includes(f.k)&&!o.g.scene.userData.mores690){o.g.scene.userData.mores690=1;mores690(o.g.scene)}}catch(e){}return r}}

// 8) v681 « Dimitile et Cimendef n'ont pas les traits de leurs portraits ! visage et même carrures ! faudrait au moins un peu ».
//    D'après leurs portraits peints (p635) : Cimendef, un colosse au crâne ras et à la barbe noire, la massue sur l'épaule ;
//    Dimitile, sec et nerveux, les cheveux tressés collés au crâne, un collier de dents et de griffes, la sagaie.
//    Leur corps 3D ne change pas de visage (il faudrait un modèle à eux) : on leur donne la carrure, le teint, la barbe,
//    les tresses et le collier. 🎮
function nattes690(scene,coul){try{const os={};scene.traverse(b=>{if(b.isBone&&!os[b.name])os[b.name]=b});const H=os.Head,HE=os.head_end||os.HeadTop_End;if(!H)return;scene.updateMatrixWorld(true);
 const W=b=>b.getWorldPosition(new THREE.Vector3());const h=W(H),u=HE?h.distanceTo(W(HE)):.2;const F=os.headfront?W(os.headfront):null;const nf=F?new THREE.Vector3(F.x-h.x,0,F.z-h.z).normalize():new THREE.Vector3(0,0,1);
 const up=new THREE.Vector3(0,1,0),lat=new THREE.Vector3().crossVectors(up,nf).normalize();const C=h.clone().add(up.clone().multiplyScalar(u*.5)),R=u*.56;
 const mat=new THREE.MeshLambertMaterial({color:coul||0x15100c});const g=new THREE.Group();
 // six tresses de l'avant du front jusqu'à la nuque, côte à côte
 for(let i=0;i<6;i++){const phi=(i-2.5)*.28;const P=[];for(let j=0;j<=8;j++){const th=-.75+j*(2.55/8);const d=up.clone().multiplyScalar(Math.cos(th)).add(nf.clone().multiplyScalar(-Math.sin(th)));d.multiplyScalar(Math.cos(phi)).add(lat.clone().multiplyScalar(Math.sin(phi))).normalize();P.push(C.clone().add(d.multiplyScalar(R)))}
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),24,u*.055,6,false),mat))}
 const M=new THREE.Matrix4().copy(H.matrixWorld).invert();g.applyMatrix4(M);g.name='sig687';H.add(g)}catch(e){console.warn('nattes690',e)}}
function dents690(scene){try{const os={};scene.traverse(b=>{if(b.isBone&&!os[b.name])os[b.name]=b});const N=os.neck||os.Neck,Sp=os.Spine02,H=os.Head,HE=os.head_end;if(!N||!Sp||!H)return;scene.updateMatrixWorld(true);
 const W=b=>b.getWorldPosition(new THREE.Vector3());const u=HE?W(H).distanceTo(W(HE)):.2;const n=W(N);const F=os.headfront?W(os.headfront):null;const h=W(H);const nf=F?new THREE.Vector3(F.x-h.x,0,F.z-h.z).normalize():new THREE.Vector3(0,0,1);const lat=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),nf).normalize();
 const g=new THREE.Group(),os2=new THREE.MeshLambertMaterial({color:0xeee4cc}),cord=new THREE.MeshLambertMaterial({color:0x4a3220});
 // le cordon sur la poitrine et, pendus, des dents et des griffes (petits cônes ivoire) alternés de perles
 for(let i=0;i<=10;i++){const a=(i/10-.5)*2.2;const p=n.clone().add(nf.clone().multiplyScalar(u*.55*Math.cos(a*.6)+u*.12)).add(lat.clone().multiplyScalar(Math.sin(a)*u*.62)).add(new THREE.Vector3(0,-u*.35-Math.cos(a*.9)*u*.32,0));
  const m=i%2?new THREE.Mesh(new THREE.ConeGeometry(u*.045,u*.2,5),os2):new THREE.Mesh(new THREE.SphereGeometry(u*.05,6,4),cord);m.position.copy(p);if(i%2)m.rotation.x=Math.PI;g.add(m)}
 g.applyMatrix4(new THREE.Matrix4().copy(Sp.matrixWorld).invert());g.name='sig687';Sp.add(g)}catch(e){console.warn('dents690',e)}}
if(typeof LOOK687!=='undefined'){
 LOOK687.cimendef=Object.assign({},LOOK687.cimendef||{},{taille:1.07,corps:1.2,teint:.82,par:[['barbe',0x15100c]]});
 LOOK687.dimitile=Object.assign({},LOOK687.dimitile||{},{taille:1.03,corps:.96,teint:.82,par:[['nattes',0x15100c],['dents']]})}
if(typeof signes687==='function'){const s2=signes687;signes687=function(scene,L){const r=s2.apply(this,arguments);try{const t=(L||[]).find(x=>x[0]==='nattes');if(t)nattes690(scene,t[1]);if((L||[]).some(x=>x[0]==='dents'))dents690(scene)}catch(e){}return r}}
