// ===== p656 : la course et la marche refaites, pour tous les personnages =====
// 12/12, l'auteur : « la course écarte trop les membres, c'est l'animation partout » — puis « des variables aléatoires jouant sur leurs mouvements
// selon leur tempérament, plus de disparité, des mouvements en montée propres à chaque personnage, avec une petite nuance aléatoire propre à chacun ».
// Mesure de l'ancienne course (v566, 18 pistes, 2,83 s) : pieds à ±16 cm de l'axe du corps (jambes écartées), mains à ±30-39 cm (coudes ouverts).
// Les allures sont maintenant calculées à l'ouverture de chaque personnage, sur son propre squelette, d'après la fiche « cycle de course réaliste »
// de l'auteur (11/12) : contact (talon devant), amorti (genou fléchi, bassin bas), propulsion (jambe tendue derrière), suspension (pieds en l'air,
// bassin haut, talon vers la fesse) ; pied posé sous le corps ; coudes près du corps ; épaules qui tournent à l'inverse du bassin ; tête droite.
// Chaque personnage reçoit un tempérament : une base selon qui il est (âgé, enfant, marron des Hauts, colon) et une petite nuance tirée au hasard
// pour lui seul (foulée, cadence, buste, rebond, balancier des bras, un côté un peu plus long que l'autre, port de tête).
// Trois versions de chaque allure : sur le plat, en montée (buste penché, pas courts, genoux hauts), en descente (buste en arrière, pas freinés,
// bras écartés) ; en incarnation, le jeu passe de l'une à l'autre selon la pente réelle sous ses pieds.
const C656={N:24};
// le chemin de la cheville (phase, avant, hauteur — en longueurs de jambe) : course (suspension) et marche (double appui)
const PAS656={course:[[0,.30,.03],[.12,.08,0],[.25,-.12,0],[.38,-.32,.05],[.50,-.30,.30],[.62,-.10,.38],[.75,.18,.30],[.88,.34,.12]],
 marche:[[0,.28,.02],[.15,.12,0],[.32,-.05,0],[.50,-.22,0],[.62,-.30,.04],[.75,-.12,.12],[.88,.14,.10],[.95,.27,.05]]};
function allure656(sc,A){try{const B={};sc.traverse(o=>{if(o.isBone&&!B[o.name])B[o.name]=o});
 const need=['Hips','LeftUpLeg','LeftLeg','LeftFoot','RightUpLeg','RightLeg','RightFoot','LeftArm','LeftForeArm','LeftHand','RightArm','RightForeArm','RightHand'];if(need.some(n=>!B[n]))return null;
 const spine=[];{let q=B.Hips;for(let k=0;k<6;k++){const c=q.children.find(x=>x.isBone&&/spine|neck/i.test(x.name));if(!c)break;spine.push(c);q=c}}const neck=spine.filter(b=>/neck/i.test(b.name))[0]||null,dos=spine.filter(b=>/spine/i.test(b.name)),tete=B.Head||null;
 const all=[];sc.traverse(o=>{if(o.isBone)all.push(o)});const rest=all.map(b=>[b,b.quaternion.clone(),b.position.clone()]);const remet=()=>{rest.forEach(([b,q,p])=>{b.quaternion.copy(q);b.position.copy(p)});sc.updateMatrixWorld(true)};
 remet();const W=b=>b.getWorldPosition(new THREE.Vector3()),up=new THREE.Vector3(0,1,0);
 // le repère du corps au repos : r vers la droite du personnage, f vers l'avant (pied → orteils), L la longueur de jambe
 const r=W(B.RightUpLeg).sub(W(B.LeftUpLeg));r.y=0;const lh=r.length()/2;r.normalize();const f=new THREE.Vector3().crossVectors(up,r).normalize();
 {const t=B.LeftToeBase||null;if(t){const d=W(t).sub(W(B.LeftFoot));d.y=0;if(d.lengthSq()>1e-6&&d.dot(f)<0)f.negate()}}
 const l1=W(B.LeftUpLeg).distanceTo(W(B.LeftLeg)),l2=W(B.LeftLeg).distanceTo(W(B.LeftFoot)),L=l1+l2,a1=W(B.LeftArm).distanceTo(W(B.LeftForeArm)),a2=W(B.LeftForeArm).distanceTo(W(B.LeftHand));
 const sol=Math.min(W(B.LeftFoot).y,W(B.RightFoot).y),H0=W(B.Hips);
 const restW={};['LeftFoot','RightFoot'].forEach(n=>{restW[n]=B[n].getWorldQuaternion(new THREE.Quaternion())});
 const Qa=new THREE.Quaternion(),Qb=new THREE.Quaternion();
 const vise=(os,suiv,cible)=>{os.updateMatrixWorld(true);const A0=W(os),cur=W(suiv).sub(A0).normalize(),des=cible.clone().sub(A0).normalize();Qa.setFromUnitVectors(cur,des);
  os.getWorldQuaternion(Qb);const nw=Qa.clone().multiply(Qb);os.parent.getWorldQuaternion(Qb);os.quaternion.copy(Qb.invert().multiply(nw));os.updateMatrixWorld(true)};
 const tourne=(os,q)=>{os.getWorldQuaternion(Qb);const nw=q.clone().multiply(Qb);os.parent.getWorldQuaternion(Qb);os.quaternion.copy(Qb.invert().multiply(nw));os.updateMatrixWorld(true)};
 const ik=(A0,la,lb,T,pole)=>{const d0=T.clone().sub(A0),d=Math.max(.01,Math.min(la+lb-1e-4,d0.length())),u=d0.normalize(),a=(la*la-lb*lb+d*d)/(2*d),h=Math.sqrt(Math.max(0,la*la-a*a));
  const p=pole.clone().sub(u.clone().multiplyScalar(pole.dot(u))).normalize();return A0.clone().add(u.clone().multiplyScalar(a)).add(p.multiplyScalar(h))};
 const course=A.kind==='course',P=PAS656[A.kind];
 const chemin=u=>{u=((u%1)+1)%1;let i=P.length-1;for(let k=0;k<P.length;k++)if(P[k][0]<=u)i=k;const g=k=>P[(k+P.length)%P.length],p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);
  const u1=p1[0],u2=i+1>=P.length?1:p2[0],t=(u-u1)/((u2-u1)||1),cr=(a,b,c,d)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);return [cr(p0[1],p1[1],p2[1],p3[1]),Math.max(0,cr(p0[2],p1[2],p2[2],p3[2]))]};
 const tr={},hp=[],noms=new Set(['Hips','LeftUpLeg','LeftLeg','LeftFoot','RightUpLeg','RightLeg','RightFoot','LeftArm','LeftForeArm','RightArm','RightForeArm'].concat(spine.map(b=>b.name)).concat(tete?['Head']:[]));
 noms.forEach(n=>tr[n]=[]);const times=[];const N=C656.N,T=A.T,rad=Math.PI/180;
 const yaw=a=>new THREE.Quaternion().setFromUnitVectors(f,f.clone().add(r.clone().multiplyScalar(Math.tan(a))).normalize());
 const pench=a=>new THREE.Quaternion().setFromUnitVectors(up,up.clone().multiplyScalar(Math.cos(a)).add(f.clone().multiplyScalar(Math.sin(a))).normalize());
 for(let k=0;k<=N;k++){const u=k/N;times.push(u*T);remet();
  // le bassin : à la course, bas à l'amorti et haut en suspension ; à la marche, haut sur la jambe d'appui ; il tourne vers la jambe qui avance
  const dy=(course?(-.035+.025*A.rebond*Math.cos(4*Math.PI*(u-.44))):(-.012+.012*A.rebond*Math.cos(4*Math.PI*(u-.32))))*L-A.drop*L,sw=Math.cos(2*Math.PI*(u-(course?.9:.95)+A.phB));
  B.Hips.position.copy(B.Hips.parent.worldToLocal(H0.clone().add(new THREE.Vector3(0,dy,0))));B.Hips.updateMatrixWorld(true);
  tourne(B.Hips,yaw((course?6:4)*rad*sw));
  // le buste : penché selon l'allure et le tempérament ; les épaules tournent à l'inverse du bassin
  const n=Math.max(1,dos.length);dos.forEach(b=>{tourne(b,pench(A.lean*rad/n));tourne(b,yaw(-(course?14:10)*rad*sw/n))});
  if(neck){tourne(neck,yaw((course?8:6)*rad*sw));tourne(neck,pench((-A.lean*.7+A.tete)*rad))}
  // les jambes : la cheville suit son chemin, posée près de l'axe du corps ; genou vers l'avant ; un côté un peu plus long que l'autre
  [['Left',0,-1],['Right',.5,1]].forEach(([c,ph,s])=>{const [av,ht]=chemin(u-ph),A0=W(B[c+'UpLeg']);const base=H0.clone().add(r.clone().multiplyScalar(s*lh*(course?.3:.5)));
   const fo=A.foul*(1+s*A.asym),Tg=new THREE.Vector3(base.x,sol+ht*A.haut*L,base.z).add(f.clone().multiplyScalar(av*fo*L));const K=ik(A0,l1,l2,Tg,f.clone().add(r.clone().multiplyScalar(s*.15)));
   vise(B[c+'UpLeg'],B[c+'Leg'],K);vise(B[c+'Leg'],B[c+'Foot'],Tg);
   const pied=B[c+'Foot'],piv=(u-ph+1)%1,pitch=course?(piv<.05?8:piv<.3?0:piv<.45?-30:piv<.8?-18:4):(piv<.08?10:piv<.5?0:piv<.66?-22:piv<.9?-8:6);
   const q=new THREE.Quaternion().setFromAxisAngle(r,(pitch+A.pente*.6)*rad).multiply(restW[c+'Foot'].clone().premultiply(yaw((course?6:4)*rad*sw)));pied.parent.getWorldQuaternion(Qb);pied.quaternion.copy(Qb.invert().multiply(q));pied.updateMatrixWorld(true)});
  // les bras : la main va devant quand la jambe opposée avance ; coudes près du corps à la course, bras plus tendus à la marche
  [['Right',1,1],['Left',-1,-1]].forEach(([c,sa,s])=>{const S=W(B[c+'Arm']),a=sa*sw*A.bras*(1+s*A.asymB);const lat=r.clone().multiplyScalar(s*A.ecart);
   const Tg=S.clone().add(f.clone().multiplyScalar(a*(course?.22:.14)*L)).add(new THREE.Vector3(0,-((course?.30:.42)-Math.max(0,a)*(course?.12:.05))*L,0)).add(lat);
   const E=ik(S,a1,a2,Tg,f.clone().multiplyScalar(-1).add(r.clone().multiplyScalar(s*.35)).add(new THREE.Vector3(0,-.2,0)));vise(B[c+'Arm'],B[c+'ForeArm'],E);vise(B[c+'ForeArm'],B[c+'Hand'],Tg)});
  noms.forEach(nm=>{const b=nm==='Head'?tete:B[nm]||spine.find(x=>x.name===nm);if(b)tr[nm].push(...b.quaternion.toArray())});hp.push(...B.Hips.position.toArray())}
 remet();const tracks=[new THREE.VectorKeyframeTrack('Hips.position',times,hp)];noms.forEach(nm=>{if(tr[nm].length)tracks.push(new THREE.QuaternionKeyframeTrack(nm+'.quaternion',times,tr[nm]))});
 const cl=new THREE.AnimationClip(A.nom,T,tracks);cl.userData={v656:1,vit:course?.62*A.foul*L/(.38*T):.58*A.foul*L/(.62*T)};/* vitesse du pied au sol (unités du modèle par seconde) : pour accorder la cadence à la vitesse réelle */return cl}catch(e){try{console.warn('allure656',e)}catch(x){}return null}}
// ---------- le tempérament : la base selon qui il est, puis la nuance propre à chacun ----------
const TEMP656={age:{T:1.12,foul:.78,lean:5,rebond:.6,bras:.7,haut:.75,drop:.01},enfant:{T:.88,foul:.92,lean:2,rebond:1.25,bras:1.2,haut:1.1,ecart:.03},
 marron:{T:1,foul:1,lean:4,rebond:.9,bras:1,haut:1.05,drop:.015},colon:{T:1.03,foul:1.05,lean:-3,rebond:.8,bras:.75,haut:.95},neutre:{}};
function genre656(n){n=String(n||'');if(/^(vieux|vieille|conte_kal)$/.test(n))return 'age';if(/^(p6_enfant|conte_tijean)$/.test(n))return 'enfant';
 if(/^(colone|gouverneur|p7_colon|jeune_colon|pretre|homme_chemise|soldat_en|milicien|commandeur|pirate1720|chinois|conte_desbassayns)$/.test(n))return 'colon';
 if(/^(jeune_pagne|femme_sagaie|simangavole|raharianne|moraingy|p1a_chasseur|mystique|femme_travail|femme_drapee|indien|indienne|servante|capoeira|conte_sitarane)$/.test(n))return 'marron';return 'neutre'}
function hasard656(s){let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}return ()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return ((h^=h>>>16)>>>0)/4294967296}}
function temperament656(n,graine){const b=TEMP656[genre656(n)],R=hasard656(n+'#'+graine),v=(x,e)=>x*(1+(R()*2-1)*e);
 return {T:v(b.T||1,.06),foul:v(b.foul||1,.07),lean:(b.lean||0)+(R()*2-1)*2.5,rebond:v(b.rebond||1,.15),bras:v(b.bras||1,.12),haut:v(b.haut||1,.08),drop:(b.drop||0)+R()*.01,
  ecart:(b.ecart||0)+R()*.02,asym:(R()*2-1)*.05,asymB:(R()*2-1)*.1,phB:(R()*2-1)*.03,tete:(R()*2-1)*3,genre:genre656(n)}}
// les neuf allures d'un personnage : course et marche, sur le plat, en montée, en descente, genoux hauts ; et la course affolée
function allures656(sc,n,graine){const t=temperament656(n,graine),out=[];
 [['course',.72],['marche',1.02]].forEach(([k,T0])=>{const base={kind:k,T:T0*t.T,foul:t.foul,haut:t.haut,lean:(k==='course'?8:2)+t.lean,rebond:t.rebond,drop:t.drop,bras:t.bras,ecart:t.ecart,asym:t.asym,asymB:t.asymB,phB:t.phB,tete:t.tete,pente:0};
  const vieux=t.genre==='age',V=[['',{}],['_m',{lean:base.lean+(vieux?16:12),foul:base.foul*(vieux?.62:.72),haut:base.haut*1.25,drop:base.drop+.03,bras:base.bras*.8,T:base.T*(vieux?1.18:1.08),pente:12}],
   ['_d',{lean:base.lean-7,foul:base.foul*.78,haut:base.haut*.8,drop:base.drop+.04,bras:base.bras*.9,ecart:base.ecart+.06,T:base.T*.95,pente:-10}],
   // « dans les hautes herbes, il faut monter les genoux, comme dans la rivière ou pour monter sur les galets »
   ['_h',{haut:base.haut*1.9,foul:base.foul*.8,lean:base.lean+4,bras:base.bras*1.1,ecart:base.ecart+.05,T:base.T*1.1,drop:base.drop+.01}]].concat(k==='course'?[
   // « en fuite, ils sont plus affolés : une allure un peu comme l'ancienne, un peu moins ample, et juste parfois » — bras qui s'ouvrent et battent
   ['_p',{ecart:base.ecart+.13,bras:base.bras*1.35,lean:base.lean+5,rebond:base.rebond*1.2,asymB:base.asymB*2+.08,haut:base.haut*1.1,tete:base.tete-4}]]:[]);
  V.forEach(([suf,d])=>{const c=allure656(sc,Object.assign({},base,d,{nom:k+suf}));if(c)out.push(c)})});out.temp=t;return out}
// à l'ouverture de chaque personnage : ses allures remplacent la course et la marche des modèles (une nuance par copie du modèle)
const NB656={};
if(typeof p3Instance==='function'){const pi=p3Instance;p3Instance=function(n){const r=pi.apply(this,arguments);if(!r||!r.then)return r;
 return r.then(I=>{try{const A=I&&I.g&&I.g.animations;if(A&&A.some(a=>a.name==='course'||a.name==='marche')){NB656[n]=(NB656[n]||0)+1;const L=allures656(I.g.scene,n,NB656[n]);
  if(L.length===9){for(let i=A.length-1;i>=0;i--)if(/^(course|marche)$/.test(A[i].name))A.splice(i,1);A.push(...L);I.temp656=L.temp}}}catch(e){}return I})}}
// ---------- en incarnation : la pente sous les pieds choisit l'allure (plat / montée / descente), en fondu ----------
const HERBE656=/^(tapis_fougeres|sol_fougeres_secs|chiendent|trainasse)$/;
function solk656(I){if(I.solk656!==undefined)return I.solk656;let k=null;try{I.S3.traverse(m=>{if(!k&&m.isMesh&&m.material&&m.material.map&&m.material.map.userData&&m.material.map.userData.k)k=m.material.map.userData.k})}catch(e){}return I.solk656=k}
function menace656(I,o){try{if(/Fuyard|fuite/i.test(I.k||''))return true;return (I.CH||[]).some(c=>c!==o&&!c.hs&&Math.hypot(c.x-o.x,c.z-o.z)<35)}catch(e){return false}}
function pente656(I,o){if(!o||!o.mx||!o.root||!/^(course|marche)$/.test(o.clip||''))return;const A=o.anim||[],c=o.clip,b=A.find(a=>a.name===c),m=A.find(a=>a.name===c+'_m'),d=A.find(a=>a.name===c+'_d');if(!b||!m||!d)return;
 const ab=o.mx.existingAction(b);if(!ab||!ab.isRunning())return;const fx=Math.sin(o.ang||0),fz=Math.cos(o.ang||0),x=o.x,z=o.z;
 const g=(I.hAt(x+fx*.7,z+fz*.7)-I.hAt(x-fx*.7,z-fz*.7))/1.4,a=Math.atan(g),cible=Math.max(-1,Math.min(1,a/.35));o.p656=(o.p656||0)+(cible-(o.p656||0))*.12;
 const now0=performance.now(),hh=A.find(a=>a.name===c+'_h'),pp=c==='course'?A.find(a=>a.name==='course_p'):null;
 // genoux hauts : dans l'eau de la rivière, ou hors du sentier quand le sol est d'herbes hautes ou de fougères
 let ch=0;try{if(I.riv&&I.riv.length&&typeof eau290==='function'&&eau290(I,x,z)<.2)ch=1;else if(HERBE656.test(solk656(I)||'')&&I.dPiste&&I.dPiste(x,z)>2.4)ch=.8}catch(e){}o.h656=(o.h656||0)+(ch-(o.h656||0))*.1;
 // l'affolement : quand une menace est là, par bouffées (1 à 3 s), puis l'allure se reprend
 let cp=0;if(pp&&menace656(I,o)){const P0=o.pa656||(o.pa656={on:0,t:now0+Math.random()*2000});if(now0>P0.t){P0.on=!P0.on;P0.t=now0+(P0.on?1200+Math.random()*2300:2000+Math.random()*4000)}cp=P0.on?.75:0}o.q656=(o.q656||0)+(cp-(o.q656||0))*.1;
 let wu=Math.max(0,o.p656),wd=Math.max(0,-o.p656),wh=hh?o.h656:0,wp=pp?o.q656:0;const tot=wu+wd+wh+wp;if(tot>1){wu/=tot;wd/=tot;wh/=tot;wp/=tot}
 const am=o.mx.clipAction(m),ad=o.mx.clipAction(d);
 // la cadence suit la vitesse réelle (moins de pieds qui glissent), dans des bornes qui gardent l'allure naturelle
 {const now=performance.now(),pp=o.pp656;if(pp&&now>pp.t){const v=Math.hypot(x-pp.x,z-pp.z)/((now-pp.t)/1000);o.v656=(o.v656==null?v:o.v656+(v-o.v656)*.15)}o.pp656={x,z,t:now};
  const vc=(b.userData&&b.userData.vit||1)*(o.root.scale.x||1);if(o.v656!=null&&vc>0)ab.timeScale=Math.max(.7,Math.min(1.8,o.v656/vc))}
 [[am,wu],[ad,wd],[hh&&o.mx.clipAction(hh),wh],[pp&&o.mx.clipAction(pp),wp]].forEach(([ac,w])=>{if(!ac)return;if(w>.01){if(!ac.isRunning())ac.play();ac.timeScale=ab.timeScale;ac.time=ab.time/b.duration*ac.getClip().duration;ac.setEffectiveWeight(w)}else if(ac.isRunning())ac.stop()});ab.setEffectiveWeight(Math.max(0,1-wu-wd-wh-wp))}
{const b0=incBoucle287;incBoucle287=function(){const r=b0.apply(this,arguments);try{const I=typeof INC!=='undefined'?INC:null;if(I&&I.hAt&&I.h){[I.h].concat(I.cps||[],I.CH||[],I.qui?[I.qui]:[]).forEach(o=>pente656(I,o))}}catch(e){}return r}}
