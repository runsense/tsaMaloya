// ===== p704 : le cabri de l'incarnation ne glisse plus (tâche #128) =====
// Remarque de l'auteur : « le cabri glisse ». En incarnation (p290), le gibier « cabri » était un maillage fixe, sans squelette :
// au repos il broutait sur place (v592), mais quand il fuyait il filait à 6 m/s, pattes immobiles. Il prend maintenant le modèle
// animé ani_cabri (le cabri de la bibliothèque Meshy, déjà utilisé sur la carte), avec ses animations « marche » et « broute » :
// la marche se cale sur la vitesse réelle (elle accélère quand il détale), il broute quand il est arrêté, il s'arrête net
// quand la sagaie ou le collet l'ont eu.
const CAB704={buf:null,att:false};
function cabCharger704(){if(CAB704.att)return;CAB704.att=true;try{meshyB64('ani_cabri').then(t=>{const b=atob(String(t).trim()),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);CAB704.buf=u.buffer}).catch(()=>{CAB704.buf=false})}catch(e){CAB704.buf=false}}
function cabNouveau704(cb){new THREE.GLTFLoader().parse(CAB704.buf.slice(0),'',g=>{const r=g.scene;r.traverse(m=>{if(m.isMesh)m.frustumCulled=false});const b=new THREE.Box3().setFromObject(r),h=(b.max.y-b.min.y)||1;
 const w=new THREE.Group();r.rotation.y=Math.PI/2;r.position.y=-b.min.y;w.add(r);w.scale.setScalar(.78/h);w.userData.cab704=1;
 const mx=new THREE.AnimationMixer(r),A={};g.animations.forEach(c=>{A[c.name]=mx.clipAction(c);A[c.name].play();A[c.name].setEffectiveWeight(0)});if(A.broute)A.broute.setEffectiveWeight(1);else if(A.marche)A.marche.setEffectiveWeight(1);cb(w,mx,A)},()=>{})}
{const b0=incBoucle287;incBoucle287=function(){const I=typeof INC!=='undefined'?INC:null;const r=b0.apply(this,arguments);try{if(!I||!I.gib||!I.S3)return r;const now=performance.now();
 I.gib.forEach(g=>{if(g.k!=='cabri'||!g.m)return;
  if(!g.a704){if(g.c704||g.mort)return;if(CAB704.buf===null){cabCharger704();return}if(!CAB704.buf)return;g.c704=1;
   cabNouveau704((w,mx,A)=>{try{if(INC!==I||!I.gib.includes(g)){return}const o=g.m;w.position.copy(o.position);w.rotation.y=o.rotation.y;if(o.parent)o.parent.remove(o);I.S3.add(w);g.m=w;g.a704={mx,A,t:now,x:g.x,z:g.z,v:0}}catch(e){}});return}
  const a=g.a704,dt=Math.min(.1,(now-a.t)/1000);a.t=now;if(dt<=0)return;
  if(g.mort){if(!a.fin){a.fin=1;Object.values(a.A).forEach(c=>c.setEffectiveWeight(0));if(a.A.broute)a.A.broute.setEffectiveWeight(1);a.mx.update(0)}return}
  const v=Math.hypot(g.x-a.x,g.z-a.z)/dt;a.x=g.x;a.z=g.z;a.v+=(v-a.v)*Math.min(1,dt*8);
  const m=Math.min(1,a.v/.6);if(a.A.marche){a.A.marche.setEffectiveWeight(m);a.A.marche.timeScale=Math.max(.6,Math.min(3.2,a.v/1.6))}if(a.A.broute)a.A.broute.setEffectiveWeight(1-m);
  a.mx.update(dt)})}catch(e){}return r}}
