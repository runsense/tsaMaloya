// ===== p709 (v700) : corrections après la partie de l'auteur du 27/12 =====
// · « rencontre avec colon à la 1ère personne ne marche pas, aucun combat » : on démarrait en regardant de côté, les chasseurs partaient
//   à 75 pas dans la brume et longeaient le sentier sans voir personne. Maintenant on leur fait face, ils sont à portée de vue, ils
//   repèrent le joueur à 30 pas et engagent ; chasseurs, compagnons et colons sont de vrais personnages animés (marche, course, tir,
//   chute) au lieu de statues ; l'habillage de la carte (cadre rouge, boutons) ne passe plus par-dessus la scène.
// · « des boutons qui apparaissent puis disparaissent », « le bouton Retour bouge quand on pointe dessus » : le survol changeait la
//   position du bouton (corrigé dans p186) et le panneau des pouvoirs de bataille était refait deux fois par seconde.
// · Devant-derrière : un enfant assis flottait au-dessus de son siège ; la tête et les cheveux de son propre personnage passaient
//   devant les yeux.
// · Duel : plus de touches d'enchaînement affichées au milieu de l'écran (réservées au corps à corps en incarnation) ; après le coup
//   final, le vaincu finit toujours à terre.
// ---------- le panneau des pouvoirs : on ne le refait que si un bouton change d'état ----------
try{if(typeof ui448==='function'){const u0=ui448;ui448=function(){try{if(!BT||!BT.el||!BT.res448)return u0.apply(this,arguments);const R=BT.res448,tr=BT.tr448[1],cle=tr+'|'+POUV448[tr].map(P=>R[1]<P.c?0:1).join('');
 let p=document.getElementById('pw448');if(!p||p.dataset.c709!==cle){u0.apply(this,arguments);p=document.getElementById('pw448');if(p)p.dataset.c709=cle;return}
 const b=p.querySelector('b');if(b&&b.nextSibling&&b.nextSibling.nodeType===3)b.nextSibling.nodeValue=' '+Math.floor(R[1]);const f=p.querySelectorAll(':scope>div>div');if(f[0])f[0].style.width=R[1]+'%';if(f[1])f[1].style.width=R[0]+'%';
 const s=p.querySelector('small');if(s)s.textContent='En face : '+Math.floor(R[0])}catch(e){return u0.apply(this,arguments)}}}}catch(e){console.warn('p709 ui',e)}
// ---------- la scène à la première personne ----------
{const st=document.createElement('style');st.textContent='body.fps709>*:not(#fps):not(#pl332):not(script):not(style){visibility:hidden!important}';document.head.appendChild(st);
 setInterval(()=>{try{document.body.classList.toggle('fps709',!!document.getElementById('fps'))}catch(e){}},250)}
const VIDE709=new THREE.BufferGeometry();
function vivant709(src,n,taille,e,genre){const o={src,e,genre,inst:null,w:null,cur:'',act:null,px:null,pz:null,tir:0,cd0:0};
 try{p3Charge(n).then(()=>P3.ok[n]?p3Instance(n):null).then(I=>{if(!I||!F||!F.sc||F.viv709.indexOf(o)<0)return;const r=I.g.scene,bb=new THREE.Box3().setFromObject(r),h=(bb.max.y-bb.min.y)||1.7,w=new THREE.Group();
  r.position.y=-bb.min.y;w.add(r);w.scale.setScalar(taille/h);I.mx._libre97=true;o.inst=I;o.w=w;F.sc.add(w)}).catch(()=>{})}catch(x){}return o}
function geste709(o,clip,une){if(o.cur===clip||!o.inst)return;const c=o.inst.g.animations.find(a=>a.name===clip);if(!c)return;const A=o.inst.mx.clipAction(c);A.reset();if(une){A.setLoop(THREE.LoopOnce,1);A.clampWhenFinished=true}else A.setLoop(THREE.LoopRepeat,Infinity);
 A.fadeIn(.18).play();if(o.act&&o.act!==A)o.act.fadeOut(.18);o.act=A;o.cur=clip}
function prepare709(){F.v709=1;F.viv709=[];
 if(F.mode==='colons'){F.en.forEach((e,i)=>{e.z=F.z-46-i*5;e.x=fpsChemin(e.z);e.m.position.set(e.x,F.h(e.x,e.z),e.z)});const e0=F.en[0];if(e0)F.yaw=Math.atan2(F.x-e0.x,F.z-e0.z);
  F.en.forEach(e=>F.viv709.push(vivant709(e.m,'milicien',1.72,e,'colon')));F.al.forEach(a=>F.viv709.push(vivant709(a.m,'jeune_pagne',1.6,a,'allie')));
  try{fpsMsg('Les chasseurs montent par le sentier, droit devant. Clic : lancer la sagaie · E : bâton de près · C : se baisser.')}catch(x){}}}
function anime709(dt){const V=new THREE.Vector3(),now=performance.now();
 if(F.cp330)F.cp330.forEach(c=>{if(!c.v709&&c.g){c.v709=1;F.viv709.push(vivant709(c.g,'jeune_pagne',1.6,c,'compagnon'))}});
 F.n709=(F.n709||0)+1;
 for(const o of F.viv709){if(!o.inst)continue;const s=o.src,e=o.e;if(F.n709%20===1||!o.vide){o.vide=1;s.traverse(x=>{if(x.isMesh&&x.geometry!==VIDE709)x.geometry=VIDE709})}
  s.getWorldPosition(V);if(e&&typeof e.x==='number'&&typeof e.z==='number'){V.x=e.x;V.z=e.z}const mort=!!(e&&e.mort);let vis=true;for(let q=s;q;q=q.parent)if(q.visible===false){vis=false;break}o.w.visible=vis;
  o.w.position.set(V.x,F.h(V.x,V.z),V.z);if(!mort)o.w.rotation.y=s.rotation.y;
  const v=o.px==null?0:Math.hypot(V.x-o.px,V.z-o.pz)/Math.max(dt,.001);o.v=(o.v||0)*.8+v*.2;o.px=V.x;o.pz=V.z;
  if(o.genre==='allie'&&e){if(e.cd>o.cd0+1)o.tir=now+1300;o.cd0=e.cd}
  if(mort)geste709(o,'chute_mort',1);
  else if(o.genre==='colon'&&e.vu&&!e.fuit&&e.rech<=0&&Math.hypot(e.x-F.x,e.z-F.z)<38&&o.v<.6)geste709(o,'fusil');
  else if(o.tir>now)geste709(o,'sagaie');
  else if(o.genre==='colon'){const d=Math.hypot(e.x-F.x,e.z-F.z);geste709(o,e.fuit?'course':(!e.vu||d>6.2)?'marche':'garde')}
  else geste709(o,o.v>3.2?'course':o.v>.3?'marche':'repos_debout');
  try{o.inst.mx.update(dt)}catch(x){}}}
try{const b0=fpsBoucle;fpsBoucle=function(){let t0=0;try{if(F&&!F.v709)prepare709();t0=F?F.tps:0}catch(e){console.warn('p709 fps',e)}const r=b0.apply(this,arguments);try{if(F&&F.viv709)anime709(Math.min(.05,Math.max(0,F.tps-t0)))}catch(e){}return r};
 const c0=fpsColons;fpsColons=function(dt){try{for(const e of F.en){if(e.mort||e.pas||e.fuit||e.vu)continue;const d=Math.hypot(e.x-F.x,e.z-F.z);if(d<(F.acc?16:30)*(F.brumeT>0?.5:1)&&fpsVoit(e.x,e.z,F.x,F.z)){e.vu=1;if(!F.vu709){F.vu709=1;fpsMsg('Ils vous ont vus ! Ils épaulent : frappez pendant qu’ils rechargent, ou mettez un tronc entre eux et vous.')}}}}catch(x){}return c0.apply(this,arguments)}}catch(e){console.warn('p709',e)}
// ---------- Devant-derrière : l'enfant assis touche terre, et sa propre tête ne passe plus devant ses yeux ----------
try{if(typeof assoit440==='function'){const a0=assoit440;assoit440=function(o,sc,hW,m){try{if(o&&o.root){if(o.clip!=='assis'){o.dy709=0;o.r709=null}else{const now=performance.now();
   if(o.r709!==o.root){o.r709=o.root;o.dy709=0;o.m709=0}
   if(now-(o.m709||0)>1200){o.m709=now;let mn=1e9;const V=new THREE.Vector3();o.root.position.y=hW(o.root.position.x,o.root.position.z);o.root.updateMatrixWorld(true);o.root.traverse(b=>{if(b.isBone&&/(Left|Right)ToeBase$/.test(b.name)){b.getWorldPosition(V);mn=Math.min(mn,V.y-hW(V.x,V.z))}});
    if(mn<1e8){const d=mn>.08?Math.min(.6,mn-.03):0;if(Math.abs(d-(o.dy709||0))>.03){o.dy709=d;if(o.sg440)o.sg440.visible=false}}}
   if(o.dy709){o.root.position.y=hW(o.root.position.x,o.root.position.z)-o.dy709;o.root.updateMatrixWorld(true)}}}}catch(e){}return a0.apply(this,arguments)}}}catch(e){console.warn('p709 assis',e)}
setInterval(()=>{try{if(!document.body.classList.contains('t427')||typeof T427==='undefined'||!T427||!T427.I)return;const c=T427.I.cam;if(c&&c.near<.3){c.near=.3;c.updateProjectionMatrix()}}catch(e){}},400);
// ---------- duel : pas de touches d'enchaînement au milieu de l'écran ; le vaincu finit à terre ----------
try{if(typeof invite432==='function'){const i0=invite432;invite432=function(){if(document.getElementById('duel'))return;return i0.apply(this,arguments)}}}catch(e){}
setInterval(()=>{try{const D=window.DUEL_EN,G=D&&D.G;if(!G||!G.fini)return;if(G.ph==='coup')G.c709=1;/* le vaincu vacille sur place au lieu de marcher : le pas d'ivrogne est joué au tiers de sa vitesse */try{const f=D.D3&&D.D3.f;for(const k in f){const mx=f[k]&&f[k].mx;if(mx&&mx._actions)mx._actions.forEach(a=>{if(a.getClip().name==='mx_vac')a.timeScale=.3})}}catch(x){}if(G.ph==='res'&&G.c709&&!G.abat698&&typeof abat698==='function')abat698(G)}catch(e){}},150);
try{if(typeof FRAG363!=='undefined')FRAG363.push(['Les chasseurs montent par le sentier, droit devant. Clic : lancer la sagaie · E : bâton de près · C : se baisser.','The hunters are coming up the path, straight ahead. Click: throw the spear · E: staff up close · C: crouch.'],['Ils vous ont vus ! Ils épaulent : frappez pendant qu’ils rechargent, ou mettez un tronc entre eux et vous.','They have seen you! They take aim: strike while they reload, or put a trunk between you and them.'])}catch(e){}
// ---------- incarnation : la démarche (p685) ne s'empile plus ----------
// « le personnage du poste de guet fait des rotations incohérentes, le corps se déforme sans bouger, la tête fait un 360 » : la posture
// était ajoutée après chaque mise à jour du geste, en comptant que le geste réécrive tous les os à chaque fois. Quand il ne les
// réécrit pas (mise à jour sautée, deux mises à jour dans la même image, geste sans piste pour cet os), la posture s'ajoutait à
// elle-même : la tête tournait sans fin, le buste se couchait. Maintenant on repart toujours de la pose laissée par le geste.
try{if(typeof applique685==='function'){Object.assign(ALL685.marron,{balaie:.16,bp:4.6});
 const N709=['Hips','Spine','Spine01','Spine02','neck','Head','LeftUpLeg','RightUpLeg','LeftLeg','RightLeg','LeftFoot','RightFoot'];
 const a0=applique685;applique685=function(o,I){let B=null,M=null;try{B=os685(o);M=o.m709||(o.m709=new Map());
   for(const n of N709){const b=B[n];if(!b)continue;const s=M.get(b);if(s&&b.quaternion.equals(s.out))b.quaternion.copy(s.base);else if(s)s.base.copy(b.quaternion);else M.set(b,{base:b.quaternion.clone(),out:new THREE.Quaternion(9,9,9,9)})}
   if(o.root){if(o.yo709!=null&&o.root.position.y===o.yo709)o.root.position.y=o.yb709;else o.yb709=o.root.position.y}}catch(e){}
  const r=a0.apply(this,arguments);
  try{if(M)for(const n of N709){const b=B[n],s=b&&M.get(b);if(s)s.out.copy(b.quaternion)}if(o.root)o.yo709=o.root.position.y}catch(e){}return r}}}catch(e){console.warn('p709 allure',e)}
// ---------- infiltration (espion, commandos) : « les personnages sont trop statiques et droits » ----------
// Les démarches de l'incarnation (p685) servent aussi ici : l'infiltré se tient bas, buste penché, genoux fléchis, le regard qui
// balaie ; le garde reste raide, le maître pesant. Appelé par p537 après chaque mise à jour du geste.
function allure709(o,k){if(!o||!o.root||!o.mx||typeof applique685!=='function')return;o.all685=k;applique685(o,null)}
