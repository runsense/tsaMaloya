// ===== p626 : deux gestes corrigés, mesurés avant et après =====
//  · le captif révolté (et tout combattant de style moraingy) : « un mouvement du corps bizarre, il tourne sa tête jusqu'à sa taille,
//    autour des épaules ». Mesuré : dans sa garde au repos (mx_idle), le buste tourne de 71° par rapport aux hanches (la boxe anglaise
//    du marin : moins de 15°). On ramène la colonne vers sa pose de repos : il reste de profil, sans se vriller.
//  · le séga : la main gauche, posée sur la hanche, entrait dans la cuisse (4 à 6 cm du milieu de la cuisse, sous la peau). On écarte
//    le bras gauche de 10° : la main se pose sur la hanche, au dehors.
// La correction touche les pistes d'animation à leur chargement ; chaque piste est recopiée avant (certaines sont partagées).
const DOUX626=(clip,bones,root,k)=>{for(const tr of clip.tracks){const m=/^(.+)\.quaternion$/.exec(tr.name);if(!m||!bones.includes(m[1]))continue;let b=null;root.traverse(x=>{if(!b&&x.isBone&&x.name===m[1])b=x});if(!b)continue;
  const rest=b.userData.rest626||(b.userData.rest626=b.quaternion.clone());tr.values=tr.values.slice();const q=new THREE.Quaternion();for(let i=0;i<tr.values.length;i+=4){q.fromArray(tr.values,i);q.slerp(rest,k);q.toArray(tr.values,i)}}};
{const a0=mx188Ajoute;mx188Ajoute=function(o,f){const r=a0.apply(this,arguments);try{const st=(f&&f.st)||'';if(st==='moraingy'&&o&&o.clips){const cl=o.clips.find(c=>c.name==='mx_idle');if(cl&&!cl.userData626){cl.userData626=1;DOUX626(cl,['Spine','Spine01','Spine02','Neck'],o.g.scene,.62)}}}catch(e){console.warn('p626',e)}return r}}
{const i0=p3Instance;p3Instance=function(n){return i0.apply(this,arguments).then(X=>{try{const S=X.g.scene;S.traverse(b=>{if(b.isBone&&!b.userData.rest626)b.userData.rest626=b.quaternion.clone()});const cl=X.g.animations.find(c=>c.name==='sega');
   if(cl){const tr=cl.tracks.find(t=>t.name==='LeftArm.quaternion');if(tr){tr.values=tr.values.slice();const dq=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),10/57.3),q=new THREE.Quaternion();for(let i=0;i<tr.values.length;i+=4){q.fromArray(tr.values,i).multiply(dq).toArray(tr.values,i)}}}}catch(e){}return X})}}
