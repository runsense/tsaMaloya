// ===== p604 : chacun son corps — taille, corpulence, teint, cicatrices, cheveux =====
// « voudrais que les personnages aient des différences !! tailles, corpulences, cicatrice, couleur, grandeur des cheveux ».
// Chaque personnage (humain) tiré d'un modèle reçoit, à sa création :
//  · une TAILLE (de −8 % à +7 % ; les enfants varient moins) ;
//  · une CORPULENCE : torse et ventre plus larges ou plus minces (−7 % à +20 %), bras et cuisses qui suivent ;
//    la tête, les mains et les pieds gardent leur taille ;
//  · un TEINT plus clair ou plus foncé (la teinte de tout le modèle, vêtements compris : le modèle n'a qu'une texture) ;
//  · parfois une CICATRICE au visage ; et, sur les dos nus (jeune homme au pagne, chasseur marron), parfois les marques
//    du fouet (✅ le Code noir autorise le fouet ; les marques sur le dos sont attestées dans les avis de recherche de marrons) ;
//  · des CHEVEUX différents : chignon, natte longue dans le dos (femmes), catogan noué (hommes du XVIIIᵉ siècle).
// 🎮 Les proportions et les fréquences. Les cheveux ajoutés sont de simples volumes (pas de nouveau modèle Meshy).
const HUM604=/^(colone|commandeur|conte_kal|depute1960|enfant_colon|femme_drapee|femme_sagaie|femme_travail|gouverneur|homme_chemise|indien|indienne|jeune_colon|jeune_pagne|milicien|mystique|p1a_chasseur|p6_enfant|p7_colon|pirate1720|pretre|servante|vieille|vieux|capoeira|chinois|moraingy|raharianne|simangavole|soldat_en)$/;
const FEM604=/^(colone|conte_kal|femme_drapee|femme_sagaie|femme_travail|indienne|raharianne|servante|vieille|simangavole)$/,ENF604=/^(enfant_colon|p6_enfant)$/,NU604=/^(jeune_pagne|p1a_chasseur)$/,CATO604=/^(p7_colon|jeune_colon|gouverneur|milicien)$/;
const MES604={};// mesures par modèle (face, dos), prises une fois
function mesure604(n,scene,os){if(MES604[n])return MES604[n];let corps=null;scene.traverse(o=>{if(o.isSkinnedMesh&&!/^o_|lance/.test(o.name)&&(!corps||o.geometry.attributes.position.count>corps.geometry.attributes.position.count))corps=o});
 const v=new THREE.Vector3(),H=new THREE.Vector3().setFromMatrixPosition(os.Head.matrixWorld),F=os.headfront?new THREE.Vector3().setFromMatrixPosition(os.headfront.matrixWorld):H.clone().add(new THREE.Vector3(0,0,.1)),
  T=os.head_end?new THREE.Vector3().setFromMatrixPosition(os.head_end.matrixWorld):H.clone().add(new THREE.Vector3(0,.2,0)),Sp=new THREE.Vector3().setFromMatrixPosition(os.Spine.matrixWorld);
 const nf=new THREE.Vector3(F.x-H.x,0,F.z-H.z);if(nf.lengthSq()<1e-6)nf.set(0,0,1);nf.normalize();const lat=new THREE.Vector3(nf.z,0,-nf.x);
 let face=-1e9,dos=-1e9,haut=-1e9,arr=-1e9;if(corps){const P=corps.geometry.attributes.position;for(let i=0;i<P.count;i+=2){v.fromBufferAttribute(P,i).applyMatrix4(corps.matrixWorld);const l=Math.abs((v.x-H.x)*lat.x+(v.z-H.z)*lat.z),av=(v.x-H.x)*nf.x+(v.z-H.z)*nf.z;
  if(Math.abs(v.y-(H.y+(T.y-H.y)*.45))<.03&&l<.05)face=Math.max(face,av);if(v.y>H.y&&l<.06)haut=Math.max(haut,v.y);if(Math.abs(v.y-(H.y+(T.y-H.y)*.55))<.04&&l<.05)arr=Math.max(arr,-av);
  if(Math.abs(v.y-Sp.y+.08)<.05&&l<.07){const av2=(v.x-Sp.x)*nf.x+(v.z-Sp.z)*nf.z;dos=Math.max(dos,-av2)}}}
 return MES604[n]={H,T,Sp,nf,lat,face:face>-1e8?face:.1,dos:dos>-1e8?dos:.12,haut:haut>-1e8?haut:T.y,arr:arr>-1e8?arr:.09}}
function varie604(n,scene,o){try{if(!HUM604.test(n)||scene.userData.var604)return;scene.userData.var604=1;o=o||{};const rnd=o.rnd||Math.random,enf=ENF604.test(n),fem=FEM604.test(n);
 const os={};let arm=null;scene.traverse(b=>{if(b.isBone&&!os[b.name])os[b.name]=b;if(b.name==='Armature'&&!arm)arm=b});if(!os.Head||!os.Spine02)return;scene.updateMatrixWorld(true);
 const M=mesure604(n,scene,os);
 // taille
 const ht=o.taille||(enf?.95+rnd()*.08:.92+rnd()*.15);if(arm)arm.scale.multiplyScalar(ht);
 // corpulence : on élargit le ventre et la poitrine (os Spine02, axe Y = le long de la colonne) ; on rend à la tête et aux
 // épaules leur forme d'origine, et les membres suivent un peu
 const k=o.corps||(enf?.97+rnd()*.08:rnd()<.25?.93+rnd()*.05:1+Math.pow(rnd(),1.6)*.2);
 const garde=noms=>{const W={};noms.forEach(m=>{if(os[m])W[m]=os[m].matrixWorld.clone()});return W},rend=W=>{scene.updateMatrixWorld(true);const pi=new THREE.Matrix4(),L=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3();
  for(const m in W){const b=os[m];pi.copy(b.parent.matrixWorld).invert();L.multiplyMatrices(pi,W[m]);L.decompose(p,q,s);b.scale.copy(s);b.updateMatrixWorld(true)}};
 if(Math.abs(k-1)>.01){let W=garde(['neck','Head','LeftShoulder','RightShoulder']);if(arm)scene.updateMatrixWorld(true);os.Spine02.scale.set(k,1,k);rend(W);
  const ka=1+(k-1)*.75;['Left','Right'].forEach(c=>{const A=os[c+'Arm'],U=os[c+'UpLeg'];let W2=garde([c+'Hand',c+'Foot']);if(A)A.scale.set(ka,1,ka);if(U)U.scale.set(ka,1,ka);rend(W2)})}
 // teint
 const tt=o.teint||(.8+rnd()*.26);scene.traverse(m=>{if(m.isMesh&&!/^o_|lance|var604/.test(m.name)&&m.material&&m.material.color){m.material=m.material.clone();m.material.color.setRGB(tt,tt*(.97+rnd()*.03),tt*(.93+rnd()*.05))}});
 const coller=(mesh,os2)=>{mesh.name='var604';scene.add(mesh);mesh.updateMatrixWorld(true);os2.attach(mesh)};
 const H=new THREE.Vector3().setFromMatrixPosition(os.Head.matrixWorld),nf=M.nf,lat=M.lat,Tt=new THREE.Vector3().setFromMatrixPosition((os.head_end||os.Head).matrixWorld);const hh=Tt.y-H.y;
 // cicatrice au visage
 if(!enf&&rnd()<(o.cicatrice??.22)){const c=new THREE.Mesh(new THREE.PlaneGeometry(.008,.05),new THREE.MeshLambertMaterial({color:0x6a3028,side:THREE.DoubleSide}));const sd=rnd()<.5?1:-1;
  c.position.set(H.x+nf.x*(M.face*ht+.004)+lat.x*sd*.032*ht,H.y+hh*.48,H.z+nf.z*(M.face*ht+.004)+lat.z*sd*.032*ht);c.lookAt(c.position.x+nf.x,c.position.y,c.position.z+nf.z);c.rotateZ(sd*.35);coller(c,os.Head);scene.userData.cicatrice604=1}
 // marques du fouet sur les dos nus
 if(NU604.test(n)&&rnd()<(o.fouet??.35)){const Sp=new THREE.Vector3().setFromMatrixPosition(os.Spine.matrixWorld);for(let i=0;i<4;i++){const c=new THREE.Mesh(new THREE.PlaneGeometry(.16,.007),new THREE.MeshLambertMaterial({color:0x6a2e26,side:THREE.DoubleSide}));
  c.position.set(Sp.x-nf.x*(M.dos*k*ht+.006)+lat.x*(rnd()-.5)*.04,Sp.y-.12+i*.045,Sp.z-nf.z*(M.dos*k*ht+.006)+lat.z*(rnd()-.5)*.04);c.lookAt(c.position.x-nf.x,c.position.y,c.position.z-nf.z);c.rotateZ((rnd()<.5?1:-1)*(.35+rnd()*.3));coller(c,os.Spine01||os.Spine)}scene.userData.fouet604=1}
 // cheveux
 const gris=/vieille|vieux/.test(n),coul=gris?0xb8b2a8:[0x1a1410,0x2a1e16,0x3a2a1e][Math.floor(rnd()*3)],mH=new THREE.MeshLambertMaterial({color:coul});
 const arriere=(f,dy)=>new THREE.Vector3(H.x-nf.x*M.arr*f*ht,H.y+hh*dy,H.z-nf.z*M.arr*f*ht);
 if(fem&&!enf){const u=rnd();if(u<(o.chignon??.35)){const c=new THREE.Mesh(new THREE.SphereGeometry(.042,10,8),mH);c.position.copy(arriere(1.05,.62));c.scale.set(1,.85,.9);coller(c,os.Head);scene.userData.cheveux604='chignon'}
  else if(u<.6){for(let i=0;i<6;i++){const c=new THREE.Mesh(new THREE.SphereGeometry(.024-i*.0015,8,6),mH);const p=arriere(1.0,.35-i*.5);c.position.copy(p);c.position.x-=nf.x*.01*i;c.position.z-=nf.z*.01*i;coller(c,i<2?os.Head:(os.Spine||os.Head))}scene.userData.cheveux604='natte'}}
 else if(CATO604.test(n)&&rnd()<.4){const c=new THREE.Mesh(new THREE.CylinderGeometry(.014,.008,.09,6),mH);c.position.copy(arriere(1.0,.15));coller(c,os.Head);const ru=new THREE.Mesh(new THREE.TorusGeometry(.016,.005,4,8),new THREE.MeshLambertMaterial({color:0x111111}));ru.position.copy(arriere(1.02,.3));ru.rotation.x=Math.PI/2;coller(ru,os.Head);scene.userData.cheveux604='catogan'}
 scene.userData.var604={taille:+ht.toFixed(3),corps:+k.toFixed(3),teint:+tt.toFixed(3)}}catch(e){console.warn('p604',n,e)}}
{const p0=p3Instance;p3Instance=function(n){const r=p0.apply(this,arguments);return r&&r.then?r.then(o=>{if(o&&o.g&&o.g.scene)varie604(n,o.g.scene);return o}):r}}
