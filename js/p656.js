// ===== p656 : la course refaite, pour tous les personnages (remarque de l'auteur du 12/12 : « la course écarte trop les membres, c'est l'animation partout ») =====
// Mesure de l'ancienne course (v566, 18 pistes, 2,83 s) : les pieds à ±16 cm de l'axe du corps (jambes écartées comme sur un cheval),
// les mains à ±30-39 cm (coudes ouverts sur le côté), le buste penché de 17 à 22°.
// La nouvelle est calculée à l'ouverture de chaque modèle, sur son propre squelette, d'après la fiche de l'auteur du 11/12
// (« cycle de course réaliste ») : quatre temps — contact (talon devant), amorti (genou fléchi, bassin au plus bas), propulsion (jambe
// tendue derrière), suspension (les deux pieds en l'air, bassin au plus haut, talon qui remonte vers la fesse) ; le pied se pose sous
// le corps, près de l'axe ; coudes pliés près du corps, mains qui vont d'avant en arrière ; épaules qui tournent à l'inverse du bassin ;
// buste penché de 8° (petite foulée) ; tête qui reste droite. Le cycle dure 0,72 s (17 images à 24 images/s).
// Pour chaque instant, les jambes et les bras sont posés par cinématique inverse à deux os (hanche-genou-cheville, épaule-coude-poignet).
const C656={T:.72,N:24};
function course656(sc){try{const B={};sc.traverse(o=>{if(o.isBone&&!B[o.name])B[o.name]=o});
 const need=['Hips','LeftUpLeg','LeftLeg','LeftFoot','RightUpLeg','RightLeg','RightFoot','LeftArm','LeftForeArm','LeftHand','RightArm','RightForeArm','RightHand'];if(need.some(n=>!B[n]))return null;
 const spine=[];{let q=B.Hips;for(let k=0;k<6;k++){const c=q.children.find(x=>x.isBone&&/spine|neck/i.test(x.name));if(!c)break;spine.push(c);q=c}}const neck=spine.filter(b=>/neck/i.test(b.name))[0]||null,dos=spine.filter(b=>/spine/i.test(b.name)),tete=B.Head||null;
 const all=[];sc.traverse(o=>{if(o.isBone)all.push(o)});const rest=all.map(b=>[b,b.quaternion.clone(),b.position.clone()]);const remet=()=>{rest.forEach(([b,q,p])=>{b.quaternion.copy(q);b.position.copy(p)});sc.updateMatrixWorld(true)};
 remet();const W=b=>b.getWorldPosition(new THREE.Vector3()),up=new THREE.Vector3(0,1,0);
 // le repère du corps au repos : r vers la droite du personnage, f vers l'avant (pied → orteils), L la longueur de jambe
 const r=W(B.RightUpLeg).sub(W(B.LeftUpLeg));r.y=0;const lh=r.length()/2;r.normalize();const f=new THREE.Vector3().crossVectors(up,r).normalize();
 {const t=B.LeftToeBase||null;if(t){const d=W(t).sub(W(B.LeftFoot));d.y=0;if(d.lengthSq()>1e-6&&d.dot(f)<0)f.negate()}}
 const l1=W(B.LeftUpLeg).distanceTo(W(B.LeftLeg)),l2=W(B.LeftLeg).distanceTo(W(B.LeftFoot)),L=l1+l2,a1=W(B.LeftArm).distanceTo(W(B.LeftForeArm)),a2=W(B.LeftForeArm).distanceTo(W(B.LeftHand));
 const sol=Math.min(W(B.LeftFoot).y,W(B.RightFoot).y),H0=W(B.Hips);
 const restW={};['Hips','LeftFoot','RightFoot'].concat(dos.map(b=>b.name)).forEach(n=>{restW[n]=B[n].getWorldQuaternion(new THREE.Quaternion())});
 // tourner un os pour qu'il pointe vers une position (rotation monde minimale), sans toucher aux autres
 const Qa=new THREE.Quaternion(),Qb=new THREE.Quaternion();
 const vise=(os,suiv,cible,k)=>{os.updateMatrixWorld(true);const A=W(os),cur=W(suiv).sub(A).normalize(),des=cible.clone().sub(A).normalize();Qa.setFromUnitVectors(cur,des);if(k!=null&&k<1)Qa.slerp(new THREE.Quaternion(),1-k);
  os.getWorldQuaternion(Qb);const nw=Qa.clone().multiply(Qb);os.parent.getWorldQuaternion(Qb);os.quaternion.copy(Qb.invert().multiply(nw));os.updateMatrixWorld(true)};
 const tourne=(os,q)=>{os.getWorldQuaternion(Qb);const nw=q.clone().multiply(Qb);os.parent.getWorldQuaternion(Qb);os.quaternion.copy(Qb.invert().multiply(nw));os.updateMatrixWorld(true)};
 const ik=(A,la,lb,T,pole)=>{const d0=T.clone().sub(A),d=Math.max(.01,Math.min(la+lb-1e-4,d0.length())),u=d0.normalize(),a=(la*la-lb*lb+d*d)/(2*d),h=Math.sqrt(Math.max(0,la*la-a*a));
  const p=pole.clone().sub(u.clone().multiplyScalar(pole.dot(u))).normalize();return A.clone().add(u.clone().multiplyScalar(a)).add(p.multiplyScalar(h))};
 // le chemin de la cheville pendant un pas (u : phase de 0 à 1 ; avant et hauteur en longueurs de jambe), boucle de Catmull-Rom
 const P=[[0,.30,.03],[.12,.08,0],[.25,-.12,0],[.38,-.32,.05],[.50,-.30,.30],[.62,-.10,.38],[.75,.18,.30],[.88,.34,.12]];
 const chemin=u=>{u=((u%1)+1)%1;let i=P.length-1;for(let k=0;k<P.length;k++)if(P[k][0]<=u)i=k;const g=k=>P[(k+P.length)%P.length],p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);
  const u1=p1[0],u2=i+1>=P.length?1:p2[0],t=(u-u1)/((u2-u1)||1),cr=(a,b,c,d)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);return [cr(p0[1],p1[1],p2[1],p3[1]),Math.max(0,cr(p0[2],p1[2],p2[2],p3[2]))]};
 const tr={},hp=[],noms=new Set(['Hips','LeftUpLeg','LeftLeg','LeftFoot','RightUpLeg','RightLeg','RightFoot','LeftArm','LeftForeArm','RightArm','RightForeArm'].concat(spine.map(b=>b.name)).concat(tete?['Head']:[]));
 noms.forEach(n=>tr[n]=[]);const times=[];const N=C656.N,T=C656.T,rad=Math.PI/180;
 for(let k=0;k<=N;k++){const u=k/N;times.push(u*T);remet();
  // le bassin : bas à l'amorti, haut en suspension ; il tourne vers la jambe qui avance (6°)
  const dy=(-.035+.025*Math.cos(4*Math.PI*(u-.44)))*L,sw=Math.cos(2*Math.PI*(u-.9));
  const hW=H0.clone().add(new THREE.Vector3(0,dy,0));B.Hips.position.copy(B.Hips.parent.worldToLocal(hW.clone()));B.Hips.updateMatrixWorld(true);
  const yaw=a=>new THREE.Quaternion().setFromUnitVectors(f,f.clone().add(r.clone().multiplyScalar(Math.tan(a))).normalize());
  tourne(B.Hips,yaw(6*rad*sw));
  // le buste : penché de 8° en tout, les épaules tournées à l'inverse du bassin (−8° dans le monde)
  const lean=new THREE.Quaternion().setFromUnitVectors(up,up.clone().multiplyScalar(Math.cos(8*rad/Math.max(1,dos.length))).add(f.clone().multiplyScalar(Math.sin(8*rad/Math.max(1,dos.length)))).normalize());
  dos.forEach(b=>{tourne(b,lean);tourne(b,yaw(-14*rad*sw/Math.max(1,dos.length)))});
  if(neck){tourne(neck,yaw(8*rad*sw));tourne(neck,new THREE.Quaternion().setFromUnitVectors(up,up.clone().multiplyScalar(Math.cos(-6*rad)).add(f.clone().multiplyScalar(Math.sin(-6*rad))).normalize()))}
  // les jambes : la cheville suit son chemin, posée près de l'axe du corps ; genou vers l'avant
  [['Left',0,-1],['Right',.5,1]].forEach(([c,ph,s])=>{const [av,ht]=chemin(u-ph),A=W(B[c+'UpLeg']);const base=H0.clone().add(r.clone().multiplyScalar(s*lh*.3));
   const Tg=new THREE.Vector3(base.x,sol+ht*L,base.z).add(f.clone().multiplyScalar(av*L));const K=ik(A,l1,l2,Tg,f.clone().add(r.clone().multiplyScalar(s*.15)));
   vise(B[c+'UpLeg'],B[c+'Leg'],K);vise(B[c+'Leg'],B[c+'Foot'],Tg);
   // le pied : à plat au contact, pointe vers le bas à la poussée et en l'air
   const pied=B[c+'Foot'];pied.getWorldQuaternion(Qb);const piv=(u-ph+1)%1,pitch=piv<.05?8:piv<.3?0:piv<.45?-30:piv<.8?-18:4;
   const q=new THREE.Quaternion().setFromAxisAngle(r,pitch*rad).multiply(restW[c+'Foot'].clone().premultiply(yaw(6*rad*sw)));const nwq=q;pied.parent.getWorldQuaternion(Qb);pied.quaternion.copy(Qb.invert().multiply(nwq));pied.updateMatrixWorld(true)});
  // les bras : coudes pliés près du corps, la main va devant quand la jambe opposée avance
  [['Right',1,1],['Left',-1,-1]].forEach(([c,sa,s])=>{const S=W(B[c+'Arm']),a=sa*sw;const lat=r.clone().multiplyScalar(0);
   const Tg=S.clone().add(f.clone().multiplyScalar(a*.22*L)).add(new THREE.Vector3(0,-(.30-Math.max(0,a)*.12)*L,0)).add(lat);
   const E=ik(S,a1,a2,Tg,f.clone().multiplyScalar(-1).add(r.clone().multiplyScalar(s*.35)).add(new THREE.Vector3(0,-.2,0)));vise(B[c+'Arm'],B[c+'ForeArm'],E);vise(B[c+'ForeArm'],B[c+'Hand'],Tg)});
  noms.forEach(n=>{const b=n==='Head'?tete:B[n]||spine.find(x=>x.name===n);if(b)tr[n].push(...b.quaternion.toArray())});hp.push(...B.Hips.position.toArray())}
 remet();const tracks=[new THREE.VectorKeyframeTrack('Hips.position',times,hp)];noms.forEach(n=>{if(tr[n].length)tracks.push(new THREE.QuaternionKeyframeTrack(n+'.quaternion',times,tr[n]))});
 const cl=new THREE.AnimationClip('course',T,tracks);cl.userData={v656:1};return cl}catch(e){try{console.warn('course656',e)}catch(x){}return null}}
// à l'ouverture de chaque modèle : la course calculée remplace l'ancienne (une fois par modèle, puis réutilisée)
const CL656={};
if(typeof p3Instance==='function'){const pi=p3Instance;p3Instance=function(n){const r=pi.apply(this,arguments);if(!r||!r.then)return r;
 return r.then(I=>{try{const A=I&&I.g&&I.g.animations;if(A&&A.some(a=>a.name==='course')){let c=CL656[n];if(c===undefined)c=CL656[n]=course656(I.g.scene);if(c){for(let i=A.length-1;i>=0;i--)if(A[i].name==='course')A.splice(i,1);A.push(c)}}}catch(e){}return I})}}
