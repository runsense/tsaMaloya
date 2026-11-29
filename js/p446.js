
// ===== p446 : bien assis, tout le monde =====
// Mesuré le 29/11 sur les 17 personnages du Devant-derrière :
// • cinq n'avaient aucun geste assis (le boutiquier chinois, Simangavole, Raharianne, le lutteur de moraingy, le gouverneur) :
//   ils restaient debout à côté de leur siège. Quatre reçoivent les gestes du gramoun, comme les personnages des contes (p436).
// • Ti Jean et Grand-mère Kal, assis avec les gestes prêtés, avaient les pieds à 28 et 36 cm du sol (les autres : 10 cm) :
//   le bassin converti restait trop haut. Pour chaque « assis », on mesure maintenant les pieds dans la pose et on abaisse le
//   bassin jusqu'à ce qu'ils touchent le sol ; le siège se règle ensuite tout seul sous le bassin (p440). Jamais le bassin sous 25 cm.
['chinois','simangavole','raharianne','moraingy'].forEach(m=>{if(!DON436.cibles.includes(m))DON436.cibles.push(m)});
const PIED446=.1;
// le gouverneur : son squelette ne suit ni les gestes du gramoun ni ceux du petit colon (jambes repliées dans le ventre, essayé deux fois) :
// il reste debout près de son banc, en attendant un vrai geste assis fait pour lui.
{const pi0=p3Instance;p3Instance=function(n){return pi0.apply(this,arguments).then(X=>{try{const A=X.g.animations,a=A&&A.find(c=>c.name==='assis');if(!a||a.p446)return X;
 const sc=X.g.scene,V=new THREE.Vector3();let H=null;const pieds=[];sc.traverse(o=>{if(!o.isBone)return;if(o.name==='Hips'&&!H)H=o;if(/foot|toe/i.test(o.name)&&!/end/i.test(o.name))pieds.push(o)});if(!H||!pieds.length)return X;
 const tr=a.tracks.find(t=>t.name==='Hips.position');const mx=new THREE.AnimationMixer(sc),ac=mx.clipAction(a);ac.play();mx.setTime(a.duration*.5);sc.updateMatrixWorld(true);
 const bas=Math.min(...pieds.map(b=>b.getWorldPosition(V).y)),hy=H.getWorldPosition(V).y;ac.stop();mx.uncacheRoot(sc);
 const ps=new THREE.Vector3();H.parent.matrixWorld.decompose(new THREE.Vector3(),new THREE.Quaternion(),ps);let d=bas-PIED446;if(hy-d<.25)d=Math.max(0,hy-.25);
 if(Math.abs(d)>.04){const cl=a.clone();cl.p446=1;let t=cl.tracks.find(t=>t.name==='Hips.position');
  if(!t){H.updateMatrixWorld(true);const p0=H.position;t=new THREE.VectorKeyframeTrack('Hips.position',[0,a.duration],[p0.x,p0.y,p0.z,p0.x,p0.y,p0.z]);cl.tracks.push(t)}
  const v=t.values;for(let i=1;i<v.length;i+=3)v[i]-=d/ps.y;X.g.animations=A.map(c=>c===a?cl:c);X.p446=+d.toFixed(2)}else a.p446=1}catch(e){console.warn('p446',e)}return X})}}
