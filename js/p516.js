// ===== p516 : au camp, les gens enchaînent. Avant, chacun faisait un seul geste à son poste, sans fin. Maintenant une tâche est une
// suite d'actions qui a un sens : on travaille un moment à l'ouvrage (on fend le bois, on cueille, on sarcle), puis on porte ce qu'on a fait
// — le fagot, le panier, la jarre sur la tête — jusqu'au foyer ou au saisie, on le pose, et on revient. L'eau, on va la puiser plus bas et
// on la rapporte aux jarres. Et quand deux personnes se croisent en marchant, elles s'arrêtent un instant : un salut, deux mots, et chacun
// repart. 🎮 Reconstitution du jeu, d'après la vie quotidienne décrite pour les camps et les habitations. =====
const CH516={
 bois:{t:[8,13],dep:'cuis',porte:'fagot'},cueil:{t:[7,11],dep:'cuis',porte:'panier'},champ:{t:[9,14],dep:'cuis',porte:'panier'},paille:{t:[8,12],dep:'centre',porte:'botte'},
 eau:{t:[3,5],dep:'eau',porte:'jarre',source:1}};
function charge516(k){const g=new THREE.Group(),M=c=>new THREE.MeshLambertMaterial({color:c});
 if(k==='fagot'){for(let i=0;i<5;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.04,.045,.9,5),M(i%2?0x6a4a2a:0x7a5a34));b.rotation.z=Math.PI/2;b.position.set(0,(i%2)*.07,(i-2)*.06);g.add(b)}}
 else if(k==='panier'){const p=new THREE.Mesh(new THREE.CylinderGeometry(.24,.17,.2,10,1,true),new THREE.MeshLambertMaterial({color:0xa8884a,side:THREE.DoubleSide}));g.add(p);for(let i=0;i<5;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(.07,6,5),M([0xd8a030,0x8a3a2a,0x6a8a2a][i%3]));f.position.set(Math.cos(i*1.3)*.1,.08,Math.sin(i*1.3)*.1);g.add(f)}}
 else if(k==='botte'){const b=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.9,8),M(0xc8b070));b.rotation.z=Math.PI/2;g.add(b)}
 else{const pts=[];for(let i=0;i<=8;i++){const t=i/8;pts.push(new THREE.Vector2(.04+Math.sin(t*Math.PI)*.17+(t>.85?.04:0),t*.42))}const j=new THREE.Mesh(new THREE.LatheGeometry(pts,10),M(0x9a5a34));j.position.y=-.05;g.add(j)}
 g.position.y=1.78;return g}
function bulle516(o){try{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.font='44px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('💬',32,34);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));s.scale.set(.55,.55,1);s.position.y=2.25;o.root.add(s);setTimeout(()=>{try{o.root.remove(s)}catch(e){}},2600)}catch(e){}}
function dep516(P,k){if(k==='centre')return [0,-30];const p=P&&P[k];if(!p)return [0,-30];const c=Array.isArray(p.c[0])?p.c[0]:p.c;return [c[0]+.8,c[1]+.8]}
{const vl=vpVilBoucle;vpVilBoucle=function(dt){const V=VP,P=typeof ST439!=='undefined'&&ST439.P;const now=performance.now()/1000;
 try{if(V&&P)(V.vil||[]).forEach(o=>{if(!o.root||o.ordre||!o.p||!adulte(o.p))return;const base=o.b516||o.poste;if(!base||!base.k439)return;const C=CH516[base.k439];if(!C)return;
  let S=o.s516;if(!S||S.base!==base){S=o.s516={base,e:0,t:now+C.t[0]+Math.random()*(C.t[1]-C.t[0])};o.b516=base}
  const va=(x,z,k)=>{o.poste={x,z,vers:base.vers,k439:k||'_516'}};const ici=(x,z)=>Math.hypot(o.x-x,o.z-z)<.7;
  if(C.source){// l'eau : descendre à la source, puiser, remonter, verser
   const src=[base.x+9,base.z+10];
   if(S.e===0){va(src[0],src[1],'_516');if(ici(src[0],src[1])){S.e=1;S.t=now+C.t[0]+Math.random()*2}}
   else if(S.e===1){o.poste={x:o.x,z:o.z,vers:[src[0]+1,src[1]+1],k439:'_516'};S.geste='eau';if(now>S.t){S.e=2;if(!o.c516){o.c516=charge516(C.porte);o.root.add(o.c516)}}}
   else if(S.e===2){va(base.x,base.z,'_516');if(ici(base.x,base.z)){S.e=3;S.t=now+2}}
   else{o.poste={x:o.x,z:o.z,vers:base.vers,k439:'_516'};if(o.c516){o.root.remove(o.c516);o.c516=null}if(now>S.t){S.e=0}}
   return}
  // travailler à l'ouvrage → porter → poser → revenir
  if(S.e===0){o.poste=base;if(now>S.t&&ici(base.x,base.z)){S.e=1;if(!o.c516){o.c516=charge516(C.porte);o.root.add(o.c516)}}}
  else if(S.e===1){const d=dep516(P,C.dep);va(d[0],d[1]);if(ici(d[0],d[1])){S.e=2;S.t=now+1.6}}
  else if(S.e===2){o.poste={x:o.x,z:o.z,vers:dep516(P,C.dep),k439:'_516'};if(o.c516&&now>S.t-.8){o.root.remove(o.c516);o.c516=null}if(now>S.t)S.e=3}
  else{o.poste=base;if(ici(base.x,base.z)){S.e=0;S.t=now+C.t[0]+Math.random()*(C.t[1]-C.t[0])}}});
  // se croiser : un salut, deux mots
  if(V&&V.vil){const M=V.vil.filter(o=>o.root&&o.s516&&(o.s516.e===1||o.s516.e===3||(o.s516.e===2&&o.s516.base.k439==='eau'))&&!o.pause516);
   for(let i=0;i<M.length;i++)for(let j=i+1;j<M.length;j++){const a=M[i],b=M[j];if(Math.hypot(a.x-b.x,a.z-b.z)<1.6&&now-(a.parle516||0)>40&&now-(b.parle516||0)>40){a.parle516=b.parle516=now;a.pause516=b.pause516={fin:now+2.6,a,b};bulle516(Math.random()<.5?a:b)}}}
 }catch(e){}
 // pendant une pause, on reste face à face
 const gel=[];try{(V&&V.vil||[]).forEach(o=>{const p=o.pause516;if(!p)return;if(now>p.fin){o.pause516=null;return}gel.push([o,o.poste]);const autre=p.a===o?p.b:p.a;o.poste={x:o.x,z:o.z,vers:[autre.x,autre.z],k439:'_516'}})}catch(e){}
 const r=vl.apply(this,arguments);
 try{(V&&V.vil||[]).forEach(o=>{if(!o.root||!o.poste||o.poste.k439!=='_516')return;const mv=Math.hypot(o.poste.x-o.x,o.poste.z-o.z)>.5;const c=o.poste.vers;
   if(!mv){if(c)o.root.rotation.y=Math.atan2(c[0]-o.x,c[1]-o.z);vpClip(o,o.pause516?'repos_debout':(o.s516&&o.s516.geste==='eau'&&o.s516.e===1)?'eau':'repos_debout')}});gel.forEach(([o,p])=>{if(o.pause516)o.poste=p})}catch(e){}
 return r}}
