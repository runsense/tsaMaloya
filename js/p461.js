// ===== p461 : quand le conte parle de quelqu'un, on le voit à sa place, en train de faire son travail.
// p455 amenait déjà la caméra sur la case de la personne nommée ; maintenant son personnage 3D (le même que dans la vue du camp)
// s'y tient, à l'échelle de la carte, et joue le geste de sa tâche du jour (cuisine, bois, eau, garde, soin, chasse…).
// Il disparaît quand la carte d'histoire se ferme (ou après 40 s). =====
const ACT461={o:null};
function acteurFin461(){const o=ACT461.o;if(!o)return;ACT461.o=null;try{scene.remove(o.g)}catch(e){}}
function acteur461(p,t){acteurFin461();if(!p||!t||typeof p3Modele!=='function'||typeof p3Charge!=='function')return;let nom;try{nom=p3Modele(p)}catch(e){return}if(!nom)return;
 const jeton={};ACT461.o={g:new THREE.Group(),jeton,t0:performance.now(),id:REG455.id};const A=ACT461.o;
 p3Charge(nom).then(()=>p3Instance(nom)).then(I=>{if(ACT461.o!==A)return;const s=I.g.scene;s.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(s),h=(b.max.y-b.min.y)>.3?b.max.y-b.min.y:1.75;
  const k=.16/h;s.scale.setScalar(k);s.position.y=-b.min.y*k;A.g.add(s);
  // un peu à côté du centre de la case, tourné vers la caméra
  const x=t.x+.12,z=t.z+.1;A.g.position.set(x,Math.max(0,(typeof altTri==='function'?altTri(x,z):t.alt))*VX,z);try{A.g.rotation.y=Math.atan2(cam.position.x-x,cam.position.z-z)}catch(e){}
  const tache=(typeof tacheDe==='function'&&tacheDe(p))||'repos',g=(typeof GESTE87!=='undefined'&&GESTE87[tache])||tache,L=I.g.animations||[];
  const a=L.find(x=>x.name===g)||L.find(x=>/repos|idle|assis/i.test(x.name))||L[0];if(a){I.mx.clipAction(a).play()}A.mx=I.mx;A.tache=tache;
  // une petite ombre au sol
  const om=new THREE.Mesh(new THREE.CircleGeometry(.05,16).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.35,depthWrite:false}));om.position.y=.004;A.g.add(om);
  scene.add(A.g);A.t0=performance.now();let last=performance.now();const tick=()=>{if(ACT461.o!==A)return;const n=performance.now();A.mx.update(Math.min(.05,(n-last)/1000));last=n;
   const m=typeof $==='function'&&$('modal');if(n-A.t0>40000||!m||m.hidden||(S&&S.evq&&S.evq[0]!==A.id)){ACT461.fin=[n-A.t0,!m,m&&m.hidden,S.evq&&S.evq[0],A.id].join();acteurFin461();return}requestAnimationFrame(tick)};tick()}).catch(e=>{ACT461.err=String(e&&e.message||e);if(ACT461.o===A)ACT461.o=null})}
{const r0=regVoir455;regVoir455=function(r){const v=r0.apply(this,arguments);try{if(r&&r.k==='pers'){const p=(S.pp||[]).find(q=>q&&q.n===r.n&&!q.mort);acteur461(p,r.t)}else acteurFin461()}catch(e){}return v}}
