// ===== p467 : « à la God of War » — essayé d'abord sur « Anchaing et Héva », étendu (v481) à toutes les incarnations ;
// les paroles d'Héva restent propres à « Anchaing et Héva, la fuite ».
// 1) La caméra à l'épaule : proche (2,8 m), décalée à droite du héros, regard un peu plus bas. La molette garde la main.
// 2) Des gestes liés au décor, sur le vrai chemin : un tronc couché à enjamber, une faille entre deux roches où se glisser,
//    un gué de pierres pour passer la rivière. On s'approche, l'invite « E » apparaît, la caméra se resserre pendant le geste.
// 3) Héva n'est plus muette : elle guette et parle à mesure qu'on remonte (paroles 🎮, d'après la tradition 🗣 du couple).
// Si l'essai te plaît, on l'étend aux autres incarnations, puis on ajoute le combat rapproché. =====
const GOW467={k:'simang',ci:0};
function gow467(I){if(!I||I.gow467||!I.P||!I.S3||!I.cam)return;const heva=I.k===GOW467.k&&I.ci===GOW467.ci;I.gow467=1;I.dist=2.8;I.pit=Math.min(I.pit||0,.12);
 // la caméra à l'épaule : on décale la caméra et sa visée vers la droite, juste avant qu'elle regarde
 const lk=I.cam.lookAt.bind(I.cam);I.cam.lookAt=function(x,y,z){if(typeof x==='number'&&!I.vueTete&&I.dist<5.5){const k=Math.min(1,(5.5-I.dist)/2.5)*.75,rx=Math.cos(I.yaw)*k,rz=-Math.sin(I.yaw)*k;this.position.x+=rx;this.position.z+=rz;x+=rx;z+=rz;y+=.12}return lk(x,y,z)};
 // les gestes du décor
 const mk=(f,type)=>{const i=Math.floor((I.N-1)*f),p=I.P[i],q=I.P[Math.min(I.N-1,i+3)],ang=Math.atan2(q[0]-p[0],q[1]-p[1]),g=new THREE.Group();
  const bois=new THREE.MeshLambertMaterial({color:0x4a3524}),roc=new THREE.MeshLambertMaterial({color:0x5a5a58,flatShading:true}),eau=new THREE.MeshLambertMaterial({color:0x4a7a8a,transparent:true,opacity:.7});
  if(type==='tronc'){const t=new THREE.Mesh(new THREE.CylinderGeometry(.42,.5,7,9),bois);t.rotation.z=Math.PI/2;t.position.y=.45;g.add(t);for(let k=0;k<4;k++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.06,.1,1.4,5),bois);b.position.set(-2.4+k*1.5,.9,(k%2?.3:-.3));b.rotation.set(k,0,.6);g.add(b)}}
  if(type==='faille'){[-1,1].forEach(s=>{const r=new THREE.Mesh(new THREE.DodecahedronGeometry(2.4,1),roc);r.scale.set(.8,1.5,1.3);r.position.set(s*1.55,1.6,0);g.add(r)});}
  if(type==='gue'){const w=new THREE.Mesh(new THREE.PlaneGeometry(9,3.2).rotateX(-Math.PI/2),eau);w.position.y=.06;g.add(w);for(let k=0;k<5;k++){const s=new THREE.Mesh(new THREE.DodecahedronGeometry(.35,0),roc);s.scale.y=.5;s.position.set((k%2?.3:-.3),.1,-1.3+k*.65);g.add(s)}}
  g.position.set(p[0],I.hAt(p[0],p[1]),p[1]);g.rotation.y=ang+(type==='gue'?0:Math.PI/2*0);if(type!=='gue')g.rotation.y=ang+Math.PI/2;I.S3.add(g);
  return {i,x:p[0],z:p[1],ang,type,fait:0,g}};
 I.gestes467=[mk(.3,'tronc'),mk(.55,'faille'),mk(.78,'gue')];
 if(heva)setTimeout(()=>{try{if(INC===I)incMsg287('Héva, tout bas : « On remonte la rivière. Reste près de moi, et ne marche pas sur la piste quand on entend les chiens. »')}catch(e){}},3500)}
const NOM467={tronc:['Enjamber le tronc','Le tronc est enjambé.'],faille:['Se glisser dans la faille','Vous passez entre les roches, de profil, le souffle retenu.'],gue:['Passer à gué','Les pierres tiennent. L’eau froide efface vos traces pour les chiens.']};
function geste467(I,G){I.pause=1;G.fait=1;const x0=I.h.x,z0=I.h.z,j=Math.min(I.N-1,G.i+(G.type==='gue'?6:4)),p=I.P[j],x1=p[0],z1=p[1],d0=I.dist,t0=performance.now(),D=G.type==='faille'?2200:1600;I.h.ang=Math.atan2(x1-x0,z1-z0);try{incClip287(I.h,G.type==='faille'?'cacher':G.type==='gue'?'marche':'course')}catch(e){}
 const f=()=>{if(INC!==I)return;const u=Math.min(1,(performance.now()-t0)/D),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;I.h.x=x0+(x1-x0)*e;I.h.z=z0+(z1-z0)*e;
  I.h.yo=G.type==='tronc'?Math.sin(u*Math.PI)*.9:G.type==='gue'?Math.abs(Math.sin(u*Math.PI*3))*.25:0;I.baisse=G.type==='faille'&&u<.9;
  I.dist=d0+(Math.min(1.7,d0)-d0)*Math.sin(u*Math.PI);
  if(u<1)requestAnimationFrame(f);else{I.h.yo=0;I.baisse=false;I.dist=d0;I.pause=0;I.last=performance.now();try{incMsg287(NOM467[G.type][1])}catch(e){}if(G.type==='gue'){try{I.CH.forEach(o=>o.al=0)}catch(e){}}}};f()}
{const o0=incOuvrir287;incOuvrir287=function(k,ci){const r=o0.apply(this,arguments);let n=0;const w=()=>{const I=INC;if(!I){if(n++<40)setTimeout(w,250);return}if(!I.P||!I.S3||!I.cam){if(n++<40)setTimeout(w,250);return}I.k=I.k||k;I.ci=I.ci==null?(ci||0):I.ci;gow467(I)};w();return r}}
// l'approche d'un geste : invite, puis E
let INV467=null;
addEventListener('keydown',e=>{try{const I=INC;if(!I||!I.gestes467||I.pause||I.duel)return;if((e.key||'').toLowerCase()!=='e')return;const G=I.gestes467.find(g=>!g.fait&&Math.hypot(I.h.x-g.x,I.h.z-g.z)<3);if(!G)return;e.preventDefault();e.stopImmediatePropagation();geste467(I,G)}catch(_){}} ,true);
setInterval(()=>{try{const I=INC;if(!I||!I.gestes467||I.pause)return;const G=I.gestes467.find(g=>!g.fait&&Math.hypot(I.h.x-g.x,I.h.z-g.z)<3);
 if(G&&INV467!==G){INV467=G;if(typeof invite432==='function')invite432(['E'],NOM467[G.type][0],2600)}if(!G)INV467=null;
 // Héva parle à mesure qu'on avance
 const L=[[.15,'Héva : « Les cannes s’arrêtent ici. Après, c’est la forêt : elle nous cache, mais elle ment aussi — il y a des sentiers qui ne mènent nulle part. »'],[.42,'Héva : « Écoute… L’eau. Tant qu’on l’entend à gauche, on remonte la bonne vallée. »'],[.65,'Héva : « Si un chien aboie, ne cours pas. Baisse-toi, et laisse-le passer. »'],[.88,'Héva : « Là-haut, le piton. Personne ne grimpera jusqu’à nous. »']];
 if(!(I.k===GOW467.k&&I.ci===GOW467.ci)){const cmp=(I.C&&I.C.comp||[])[0];if(!cmp)return;const n=cmp.n.charAt(0).toUpperCase()+cmp.n.slice(1);
  const L2=[[.2,n+' : « Marche dans l’eau quand tu peux : les chiens perdent la trace. »'],[.5,n+' : « On a passé la moitié. Là-haut, il fera froid la nuit : il faudra du feu, mais petit. »'],[.8,n+' : « Je vois les crêtes. Encore un effort. »']];
  I.cmp467=I.cmp467||0;const c2=I.cp||0;while(I.cmp467<L2.length&&c2>=L2[I.cmp467][0]){incMsg287(L2[I.cmp467][1]);I.cmp467++}return}
 I.hev467=I.hev467||0;const c=I.cp||0;while(I.hev467<L.length&&c>=L[I.hev467][0]){incMsg287(L[I.hev467][1]);I.hev467++}}catch(e){}},400);
try{Object.assign(window.TR363=window.TR363||{},{"Enjamber le tronc":"Climb over the log","Se glisser dans la faille":"Squeeze through the gap","Passer à gué":"Ford the river"})}catch(e){}
