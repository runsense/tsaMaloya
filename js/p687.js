// ===== p687 : les combattants qui partagent un corps ne se ressemblent plus (13/12) =====
// Remarque de l'auteur : « tous les gouverneurs sont identiques, même Bonaparte ; le père Lafosse et le frère Scubilion,
// identiques ; le malbar pépète et le lutteur malbar ; faut qu'ils se différencient ».
// Beaucoup de combattants sont tirés du même modèle (le gouverneur : 5 ; le prêtre : 3 ; l'Indien : 3 ; le colon : 8…).
// Chacun reçoit maintenant, fixés (pas au hasard) : sa taille, sa carrure, son teint, et ses signes à lui — coiffe, écharpe,
// rabat, barbe, turban, bandeau, gants, épaulettes —, qui suivent ses mouvements (accrochés aux os).
// ✅ Bonaparte : bicorne et habit à épaulettes. ✅ Sarda Garriga, commissaire de la République en 1848 : écharpe tricolore.
// ✅ Le frère Scubilion, frère des écoles chrétiennes : rabat blanc. 🎮 Le reste (carrures, couleurs) est du jeu.
const LOOK687={
 // le modèle du gouverneur
 gouverneur:{taille:1.02,corps:1.08,teint:.98,par:[['tricorne'],['epaulettes',0xd8a830]]},
 bonaparte:{taille:.93,corps:1.0,teint:1.02,par:[['bicorne'],['epaulettes',0xd8a830],['echarpe',0xd8c070]]},
 sarda:{taille:1.0,corps:.95,teint:.95,par:[['echarpe3']]},
 delacour:{taille:1.05,corps:.94,teint:1.05,par:[]},
 capitaine437:{taille:1.06,corps:1.15,teint:.86,par:[['feutre'],['barbe',0x2a2018]]},
 // le modèle du prêtre
 ombre:{taille:1.08,corps:.97,teint:.74,par:[['echarpe',0x8a1020],['croix',0x8a1020]]},
 scubilion:{taille:.95,corps:.9,teint:.97,par:[['rabat'],['croix',0xd8c070]]},
 lafosse:{taille:1.03,corps:1.18,teint:1.05,par:[['barbe',0x9a948c],['etole',0x6a2a8a]]},
 // le modèle de l'Indien
 malabar:{taille:1.06,corps:1.2,teint:.95,par:[['bandeau',0xb02020]]},
 pepete:{taille:.94,corps:.93,teint:1.0,par:[['turban',0xe8d8a8],['collier',0xd8a830]]},
 doekoem449:{taille:.97,corps:1.0,teint:.9,par:[['turban',0x2a5a3a]]},
 // le modèle du capoeiriste
 chcanne:{taille:1.04,corps:.96,teint:1.0,par:[['bandeau',0x1a3a8a]]},
 chsavate:{taille:1.0,corps:1.02,teint:.97,par:[['bandeau',0xd0d0d0]]},
 chboxe:{taille:1.03,corps:1.12,teint:.88,par:[['gants',0xb02020]]},
 chthaistp:{taille:.97,corps:1.0,teint:1.02,par:[['bandeau',0xc8a030],['brassard',0xb02020]]},
 chsavstd:{taille:1.05,corps:.98,teint:1.05,par:[['bandeau',0x206040]]},
 // le modèle du lutteur de moraingy
 chthai:{taille:1.0,corps:1.05,teint:1.02,par:[['bandeau',0xd8c030],['brassard',0xb02020]]},
 gonflette:{taille:1.03,corps:1.2,teint:.97,par:[['collier',0xd8a830]]},
 chmma:{taille:1.02,corps:1.1,teint:.92,par:[['gants',0x202020]]},
 chpompier:{taille:1.04,corps:1.06,teint:1.04,par:[['casque',0xb02020]]},
 chmmastp:{taille:1.08,corps:1.2,teint:.86,par:[['gants',0x1a3a8a]]},
 baal284:{taille:1.02,corps:1.08,teint:.92,par:[['couronne'],['collier',0xeee6d0]]},
 // le modèle du colon
 colon:{taille:1.0,corps:1.08,teint:1.0,par:[['feutre']]},
 yabbas:{taille:.96,corps:1.0,teint:.95,par:[['bandeau',0x6a5030]]},
 vampaya:{taille:1.02,corps:1.2,teint:1.02,par:[['barbe',0x3a2a1c]]},
 misson437:{taille:1.04,corps:.95,teint:1.0,par:[['tricorne'],['echarpe',0xf0f0f0]]},
 officier437:{taille:1.0,corps:1.0,teint:1.0,par:[['epaulettes',0xd8a830]]},
 allemand449:{taille:1.06,corps:1.12,teint:1.04,par:[['barbe',0x9a6a3a],['bonnet_rouge']]},
 huguenot449:{taille:.98,corps:.95,teint:1.02,par:[['rabat'],['feutre']]},
 // le jeune homme au pagne
 mario:{taille:.95,corps:.95,teint:1.0,par:[['collier',0x6a4a2a]]},
 bagarreur:{taille:1.0,corps:1.1,teint:.97,par:[['bandeau',0x101010]]},
 anchaing284:{taille:1.02,corps:1.0,teint:.92,par:[['collier',0xeee6d0]]},
 fatie284:{taille:1.03,corps:1.04,teint:.95,par:[['plumes'],['collier',0xd8a830]]},
 captif437:{taille:.98,corps:.95,teint:.97,par:[]},
 ratsimi437:{taille:1.04,corps:1.02,teint:1.0,par:[['couronne'],['echarpe',0xb02020]]},
 // l'homme en chemise
 labuse437:{taille:1.03,corps:1.05,teint:1.0,par:[['tricorne'],['barbe',0x2a2018],['echarpe',0xb02020]]},
 marin437:{taille:.98,corps:1.0,teint:1.02,par:[['brassard',0x1a3a8a]]},
 hollandais449:{taille:1.06,corps:1.0,teint:1.06,par:[['feutre'],['barbe',0xb08a50]]},
 breton449:{taille:.96,corps:1.06,teint:1.03,par:[['bonnet_rouge'],['brassard',0x1a3a8a]]},
 imerina:{taille:1.0,corps:1.04,teint:.9,par:[['echarpe',0xeee6d0],['collier',0xd8a830]]},
 // le chasseur marron
 kabar:{taille:.97,corps:1.0,teint:1.0,par:[['bandeau',0xc02828]]},
 rhum:{taille:.95,corps:1.08,teint:1.04,par:[['feutre']]},
 // le soldat anglais
 milicienFr:{taille:1.0,corps:1.0,teint:1.0,par:[['tricorne']]},
 milicienEn:{taille:1.03,corps:1.04,teint:1.04,par:[['tricorne']]},
 garderoi:{taille:1.07,corps:1.1,teint:.9,par:[['couronne'],['echarpe',0xd8a830]]},
 anglais:{taille:1.02,corps:1.02,teint:1.05,par:[['bicorne'],['epaulettes',0xd8a830]]},
 // le gardien et le guérisseur
 mafate282:{taille:.95,corps:.95,teint:1.0,par:[['collier',0x6a4a2a],['bandeau',0xeee6d0]]}};
// les signes : de petits volumes accrochés aux os, à l'échelle de la tête (u = hauteur de la tête)
function signes687(scene,L){try{const os={};scene.traverse(b=>{if(b.isBone&&!os[b.name])os[b.name]=b});scene.updateMatrixWorld(true);
 const W=n=>os[n]?os[n].getWorldPosition(new THREE.Vector3()):null;const H=W('Head'),HE=W('head_end')||W('HeadTop_End'),N=W('neck')||W('Neck'),Sp=W('Spine02');if(!H)return;
 const u=HE?H.distanceTo(HE):.2;/* v678 : le haut de la tête se prend à la verticale de la tête (sur certains corps, l'os « head_end » part de côté : les chapeaux flottaient à côté) */const top=H.clone().add(new THREE.Vector3(0,u,0));const F=W('headfront');
 // le devant du visage : vers l'os « headfront », sinon +Z ; le côté : perpendiculaire
 const nf=F?new THREE.Vector3(F.x-H.x,0,F.z-H.z):new THREE.Vector3(0,0,1);if(nf.lengthSq()<1e-8)nf.set(0,0,1);nf.normalize();const ang=Math.atan2(nf.x,nf.z);
 const M=c=>new THREE.MeshLambertMaterial({color:c});
 const attache=(bone,mesh,wpos,rotY)=>{const b=os[bone];if(!b)return;const g=new THREE.Group();g.add(mesh);g.rotation.y=rotY||0;g.position.copy(wpos);scene.add(g);g.updateMatrixWorld(true);b.attach(g);g.name='sig687'};
 (L||[]).forEach(([k,c])=>{switch(k){
  case 'bicorne':{const g=new THREE.Group();const m=new THREE.Mesh(new THREE.CylinderGeometry(u*.95,u*.95,u*.14,24,1,false,0,Math.PI),M(c||0x16130f));m.rotation.z=Math.PI/2;m.scale.set(1,1,.42);g.add(m);const cc=new THREE.Mesh(new THREE.CircleGeometry(u*.12,10),M(0xc02020));cc.position.set(0,u*.45,u*.07);g.add(cc);attache('Head',g,top.clone().add(new THREE.Vector3(0,-u*.05,0)),ang);break}
  case 'capuche':{const m=new THREE.Mesh(new THREE.SphereGeometry(u*.78,16,10,0,Math.PI*2,0,Math.PI*.62),M(c||0x121016));m.position.set(0,0,-u*.12);attache('Head',m,H.clone().add(new THREE.Vector3(0,u*.35,0)),ang);break}
  case 'rabat':{if(!N)return;const g=new THREE.Group();[-1,1].forEach(s=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(u*.22,u*.55),new THREE.MeshLambertMaterial({color:0xf4f2ec,side:THREE.DoubleSide}));p.position.set(s*u*.12,-u*.26,0);g.add(p)});attache('Spine02',g,N.clone().add(nf.clone().multiplyScalar(u*.42)).add(new THREE.Vector3(0,-u*.12,0)),ang);break}
  case 'barbe':{const m=new THREE.Mesh(new THREE.SphereGeometry(u*.44,12,8,0,Math.PI*2,Math.PI*.35,Math.PI*.65),M(c||0x2a2018));m.scale.set(1,1.15,.8);attache('Head',m,H.clone().add(nf.clone().multiplyScalar(u*.3)).add(new THREE.Vector3(0,u*.05,0)),ang);break}
  case 'turban':{const g=new THREE.Group();for(let i=0;i<3;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(u*(.5-i*.08),u*.13,8,20),M(c||0xe8d8a8));t.rotation.x=Math.PI/2;t.position.y=i*u*.14;g.add(t)}attache('Head',g,top.clone().add(new THREE.Vector3(0,-u*.42,0)),ang);break}
  case 'bandeau':{const t=new THREE.Mesh(new THREE.TorusGeometry(u*.53,u*.05,6,22),M(c||0xb02020));t.rotation.x=Math.PI/2;attache('Head',t,top.clone().add(new THREE.Vector3(0,-u*.48,0)),ang);break}
  case 'casque':{const m=new THREE.Mesh(new THREE.SphereGeometry(u*.62,16,10,0,Math.PI*2,0,Math.PI/2),M(c||0xb02020));m.scale.y=.85;attache('Head',m,top.clone().add(new THREE.Vector3(0,-u*.32,0)),ang);break}
  case 'collier':{if(!N)return;const t=new THREE.Mesh(new THREE.TorusGeometry(u*.62,u*.06,6,22),M(c||0xd8a830));t.rotation.x=Math.PI/2+.25;attache('Spine02',t,N.clone().add(new THREE.Vector3(0,-u*.3,0)),ang);break}
  case 'echarpe':case 'echarpe3':{if(!Sp||!N)return;const g=new THREE.Group();const cols=k==='echarpe3'?[0x1a3a8a,0xf2f2f2,0xc02020]:[c||0xb02020];cols.forEach((cc,i)=>{const t=new THREE.Mesh(new THREE.TorusGeometry(u*.95,u*.07,6,28),M(cc));t.scale.set(.72,1.1,.5);t.position.x=(i-(cols.length-1)/2)*u*.13;g.add(t)});g.rotation.z=.75;attache('Spine02',g,Sp.clone().add(new THREE.Vector3(0,(N.y-Sp.y)*.15,0)),ang);break}
  case 'etole':{if(!N)return;const g=new THREE.Group();[-1,1].forEach(s=>{const p=new THREE.Mesh(new THREE.BoxGeometry(u*.22,u*1.7,u*.04),M(c||0x7a1f2a));p.position.set(s*u*.3,-u*.85,0);g.add(p)});attache('Spine02',g,N.clone().add(nf.clone().multiplyScalar(u*.45)).add(new THREE.Vector3(0,-u*.15,0)),ang);break}
  case 'croix':{if(!N)return;const g=new THREE.Group(),m=M(c||0xd8c070);const a=new THREE.Mesh(new THREE.BoxGeometry(u*.07,u*.4,u*.04),m),b=new THREE.Mesh(new THREE.BoxGeometry(u*.26,u*.07,u*.04),m);b.position.y=u*.07;g.add(a,b);attache('Spine02',g,N.clone().add(nf.clone().multiplyScalar(u*.5)).add(new THREE.Vector3(0,-u*.95,0)),ang);break}
  case 'epaulettes':{['LeftArm','RightArm'].forEach(nm=>{const p=W(nm);if(!p)return;const m=new THREE.Mesh(new THREE.CylinderGeometry(u*.2,u*.24,u*.08,10),M(c||0xd8a830));attache(nm,m,p.clone().add(new THREE.Vector3(0,u*.12,0)),ang)});break}
  case 'gants':{['LeftHand','RightHand'].forEach(nm=>{const p=W(nm);if(!p)return;const m=new THREE.Mesh(new THREE.SphereGeometry(u*.32,12,8),M(c||0xb02020));m.scale.set(1,1.15,1);attache(nm,m,p)});break}
  case 'brassard':{['LeftArm','RightArm'].forEach(nm=>{const a=os[nm],f=os[nm.replace('Arm','ForeArm')];if(!a||!f)return;const p=W(nm).lerp(W(nm.replace('Arm','ForeArm')),.55);const t=new THREE.Mesh(new THREE.TorusGeometry(u*.2,u*.05,6,14),M(c||0xb02020));attache(nm,t,p,ang)});break}
  default:try{if(typeof parure634==='function')parure634(scene,[k])}catch(e){}}})}catch(e){console.warn('signes687',e)}}
// à la création du combattant en 3D : sa taille, sa carrure, son teint (fixés), puis ses signes
function look687(scene,k,n){const L=LOOK687[k];if(!L||!scene||scene.userData.look687)return;scene.userData.look687=1;
 try{if(typeof varie604==='function'&&n){let s=[...k].reduce((a,c)=>a*31+c.charCodeAt(0),7)>>>0;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};
   varie604(n,scene,{taille:L.taille,corps:L.corps,teint:L.teint,cicatrice:0,rnd});
   /* le teint clone les matières et perdait les retouches de couleur (habit bleu du milicien français…) : on les repose */const L4=typeof LOOK634!=='undefined'&&LOOK634[k];if(L4){if(L4.tein)reteinte634(scene,L4.tein);if(L4.masq&&typeof reteinteMasque641==='function')reteinteMasque641(scene,L4.masq)}}}catch(e){}
 signes687(scene,L.par)}
{const a0=mx188Ajoute;mx188Ajoute=function(o,f){const r=a0.apply(this,arguments);try{if(o&&o.g&&f&&f.k&&LOOK687[f.k])look687(o.g.scene,f.k,MOD687[f.k])}catch(e){}return r}}
// le modèle de chaque combattant (pour la carrure, varie604 a besoin de connaître le corps)
const MOD687={"dimitile": "p1a_chasseur", "heva": "femme_sagaie", "cimendef": "jeune_pagne", "gardien": "mystique", "milicien": "milicien", "commandeur": "commandeur", "mussard": "p7_colon", "anglais": "soldat_en", "ombre": "pretre", "simangalove": "simangavole", "raharianne": "raharianne", "milicienFr": "soldat_en", "milicienEn": "soldat_en", "colon": "p7_colon", "gouverneur": "gouverneur", "malabar": "indien", "malgache": "moraingy", "capoeira": "capoeira", "chinois": "chinois", "tijean": "conte_tijean", "grandiab": "conte_grandiab", "mario": "jeune_pagne", "scubilion": "pretre", "lafosse": "pretre", "bonaparte": "gouverneur", "garderoi": "soldat_en", "sarda": "gouverneur", "kabar": "p1a_chasseur", "chcanne": "capoeira", "chsavate": "capoeira", "chkarate": "indienne", "chthai": "moraingy", "chboxe": "capoeira", "gonflette": "moraingy", "pepete": "indien", "yabbas": "p7_colon", "vampaya": "p7_colon", "rhum": "p1a_chasseur", "chmma": "moraingy", "bagarreur": "jeune_pagne", "delacour": "gouverneur", "chpompier": "moraingy", "chthaistp": "capoeira", "chsavstd": "capoeira", "chmmastp": "moraingy", "mafate282": "mystique", "laverdure284": "p1a_chasseur", "anchaing284": "jeune_pagne", "fatie284": "jeune_pagne", "baal284": "moraingy", "kal": "conte_kal", "sitarane": "conte_sitarane", "desbassyns": "conte_desbassayns", "captif437": "jeune_pagne", "misson437": "p7_colon", "labuse437": "homme_chemise", "ratsimi437": "jeune_pagne", "marin437": "homme_chemise", "officier437": "p7_colon", "capitaine437": "gouverneur", "hollandais449": "homme_chemise", "allemand449": "p7_colon", "huguenot449": "p7_colon", "breton449": "homme_chemise", "ombiasy449": "vieux", "doekoem449": "indien", "dame": "colone", "imerina": "homme_chemise"};
