// ===== p692 (v682) : le sabre à la ceinture (« si grand coup de sabre, doit posséder un sabre attaché au lieu du couteau, et à sa
// droite, qu'il prend quand il frappe » — l'auteur, à propos de Dimitile). Pour les combattants qui frappent au sabre sans être
// escrimeurs : le fourreau pend à la hanche droite, la poignée dépasse ; pendant un coup de sabre, la lame quitte le fourreau
// (elle est dans sa main : l'os « machette ») et revient après. 🎮
function sabre692(scene){try{if(!scene||scene.userData.sabre692)return;const os={};scene.traverse(b=>{if(b.isBone&&!os[b.name])os[b.name]=b});const Hi=os.Hips,RU=os.RightUpLeg,RL=os.RightLeg,H=os.Head;if(!Hi||!RU||!RL)return;
 scene.userData.sabre692=1;scene.updateMatrixWorld(true);const W=b=>b.getWorldPosition(new THREE.Vector3());const h=W(Hi),ru=W(RU),rl=W(RL),cuisse=ru.distanceTo(rl);
 const F=os.headfront&&H?W(os.headfront).sub(W(H)):new THREE.Vector3(0,0,1);F.y=0;if(F.lengthSq()<1e-8)F.set(0,0,1);F.normalize();
 const dehors=ru.clone().sub(h);dehors.y=0;dehors.normalize();
 // la hanche droite, un peu en arrière ; le sabre pend en biais, la pointe vers l'arrière
 const haut=ru.clone().add(dehors.clone().multiplyScalar(cuisse*.28)).add(new THREE.Vector3(0,cuisse*.12,0)).add(F.clone().multiplyScalar(cuisse*.05));
 const dir=new THREE.Vector3(0,-1,0).add(F.clone().multiplyScalar(-.55)).normalize(),L=cuisse*1.75;
 const cuir=new THREE.MeshLambertMaterial({color:0x3a2416}),fer=new THREE.MeshLambertMaterial({color:0x8a8a86}),bois=new THREE.MeshLambertMaterial({color:0x5a3a20});
 const pose=(nom,obj)=>{const b=new THREE.Bone();b.name=nom;Hi.add(b);scene.updateMatrixWorld(true);const M=new THREE.Matrix4().compose(haut,new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,-1,0),dir),new THREE.Vector3(1,1,1));
  new THREE.Matrix4().copy(b.matrixWorld).invert().multiply(M).decompose(obj.position,obj.quaternion,obj.scale);b.add(obj);return b};
 // le fourreau (reste toujours) : cuir, bout ferré, la bélière qui le tient à la ceinture
 {const g=new THREE.Group();const f=new THREE.Mesh(new THREE.BoxGeometry(cuisse*.1,L,cuisse*.035),cuir);f.position.y=-L/2;g.add(f);const p=new THREE.Mesh(new THREE.ConeGeometry(cuisse*.05,cuisse*.08,6),fer);p.position.y=-L-cuisse*.03;p.rotation.x=Math.PI;g.add(p);
  const be=new THREE.Mesh(new THREE.TorusGeometry(cuisse*.08,cuisse*.015,4,10),cuir);be.position.y=-cuisse*.08;g.add(be);pose('acc692_fourreau',g)}
 // la poignée et sa garde (partent avec la lame pendant le coup)
 {const g=new THREE.Group();const p=new THREE.Mesh(new THREE.CylinderGeometry(cuisse*.03,cuisse*.032,cuisse*.3,8),bois);p.position.y=cuisse*.16;g.add(p);const ga=new THREE.Mesh(new THREE.BoxGeometry(cuisse*.2,cuisse*.025,cuisse*.05),fer);ga.position.y=cuisse*.01;g.add(ga);
  const po=new THREE.Mesh(new THREE.SphereGeometry(cuisse*.04,8,6),fer);po.position.y=cuisse*.32;g.add(po);pose('acc692_lame',g)}
 // v682 : les nouveaux corps (Meshy) n'ont pas l'os « machette » des anciens : le sabre tiré se tient alors dans la main droite
 {let mach=false;scene.traverse(o=>{if(o.isBone&&/^machette/.test(o.name))mach=true});const RH=os.RightHand,RF=os.RightForeArm;if(!mach&&RH&&RF){const hp=W(RH),dirm=(os.RightHandMiddle1?W(os.RightHandMiddle1).sub(hp):hp.clone().sub(W(RF))).normalize();
  const b=new THREE.Bone();b.name='acc692_main';RH.add(b);scene.updateMatrixWorld(true);const g=new THREE.Group();
  const la=new THREE.Mesh(new THREE.BoxGeometry(cuisse*.07,L*.9,cuisse*.015),new THREE.MeshLambertMaterial({color:0xc8c8c4}));la.position.y=L*.45+cuisse*.12;g.add(la);
  const ga=new THREE.Mesh(new THREE.BoxGeometry(cuisse*.2,cuisse*.025,cuisse*.05),fer);ga.position.y=cuisse*.1;g.add(ga);const pg=new THREE.Mesh(new THREE.CylinderGeometry(cuisse*.03,cuisse*.032,cuisse*.2,8),bois);g.add(pg);
  // la lame part du poing, perpendiculaire aux doigts (le sabre tenu, pointe en avant)
  const M=new THREE.Matrix4().compose(hp.clone().add(dirm.clone().multiplyScalar(cuisse*.08)),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3().crossVectors(dirm,dehors.clone().negate()).normalize().lengthSq()>.1?new THREE.Vector3().crossVectors(dirm,dehors.clone().negate()).normalize():F.clone()),new THREE.Vector3(1,1,1));
  new THREE.Matrix4().copy(b.matrixWorld).invert().multiply(M).decompose(g.position,g.quaternion,g.scale);b.add(g);b.scale.set(0,0,0)}}}catch(e){console.warn('sabre692',e)}}
function sabreur692(f){try{if(!f||f.st==='escrime')return false;const m=Object.values(f.mx||{}).concat([f.fin686&&'',f.sup&&f.sup.clip||'']);return Object.values(f.mx||{}).some(g=>/Sword/.test(g||''))}catch(e){return false}}
if(typeof mx188Ajoute==='function'){const a2=mx188Ajoute;mx188Ajoute=function(o,f){const r=a2.apply(this,arguments);try{if(o&&o.g&&sabreur692(f))sabre692(o.g.scene)}catch(e){}return r}}
// v682 « combattants d'un même corps » : la variation au hasard (p604, posée sur toute copie de modèle) passait avant l'habillage du
// combattant (look687) ; l'habillage trouvait le corps déjà varié et ne posait plus sa taille, sa carrure ni son teint (Bonaparte
// tiré au hasard, le gouverneur pareil). La variation au hasard attend maintenant un instant : si l'habillage du combattant arrive,
// c'est lui qui décide.
if(typeof varie604==='function'){const v0=varie604;varie604=function(n,scene,o){if(o)return v0.apply(this,arguments);/* v684 : hors duel, la variation se fait tout de suite (sinon le personnage change de taille sous les yeux) ; en duel seulement, elle attend look687 */if(!(window.DUEL_EN&&document.getElementById('duel')))return v0.apply(this,arguments);setTimeout(()=>{try{if(scene&&!scene.userData.var604&&!scene.userData.look687)v0(n,scene)}catch(e){}},120)}}
