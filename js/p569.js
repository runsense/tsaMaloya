// ===== p569 : la poule figurine remplacée par la vraie poule, l'ibis géant sur la mer, des habitants qui changent d'ouvrage =====
// 1) Les « poules noires » posées devant le camp (vue d'incarnation, p433) et la poule de l'enjeu (p440) étaient la figurine de la crèche,
//    une statue raide : elles prennent la poule vivante du jeu (p567), à leur taille.
// 2) Les oiseaux de la carte (p390) prenaient le modèle « sk_ibis », à squelette : sa taille se mesurait mal et il sortait parfois
//    géant, au fond, sur la mer. L'ibis de la carte reprend la petite forme dessinée, qui a toujours la bonne taille.
// 3) Sur la carte et autour de l'incarné, chacun change d'ouvrage toutes les 5 à 9 secondes, et « repos debout » devient rare.
function pouleVivante569(h){const o=poule122(Math.random()<.3);const B=new THREE.Box3().setFromObject(o),t=B.max.y-B.min.y;if(t>0)o.scale.multiplyScalar(h/t);o.userData.poule569=1;return o}
// 1) le camp vu en incarnation : les statues de poule deviennent des poules
{const v0=vpCamp152;vpCamp152=function(V){const r=v0.apply(this,arguments);try{const sc=V&&V.sc;if(!sc)return r;const L=[];
  // les deux poules de p433 sont posées à (0,-30) + 5,2 m à l'angle 0,4 et 5,8 m à l'angle 0,9
  const spots=[[.4,5.2],[.9,5.8]].map(([a,d])=>[Math.cos(a)*d,-30+Math.sin(a)*d]);sc.traverse(o=>{if(o.userData&&o.userData.statue433&&spots.some(([x,z])=>Math.hypot(o.position.x-x,o.position.z-z)<.05))L.push(o)});
  L.forEach(o=>{const p=pouleVivante569(.32);p.position.copy(o.position);p.rotation.y=o.rotation.y;o.parent.add(p);o.parent.remove(o)})}catch(e){}return r}}
// 2) les oiseaux posés de la carte : la petite forme dessinée pour l'ibis, jamais le modèle à squelette
{const o0=oiseau390;oiseau390=function(k){if(k==='sol'&&typeof M393!=='undefined'&&M393.sk_ibis){const T=M393.sk_ibis;M393.sk_ibis=null;try{return o0.apply(this,arguments)}finally{M393.sk_ibis=T}}return o0.apply(this,arguments)}}
// les ibis de la carte remplacés par des modèles (p144) : un modèle plus haut qu'un dixième d'unité est caché plutôt que montré géant
{const b0=bat;bat=function(){const r=b0.apply(this,arguments);try{if(typeof scene==='undefined')return r;const B=new THREE.Box3();
  if(!bat.n569||++bat.n569>30){bat.n569=1;scene.children.forEach(w=>{if(!w.userData||w.userData.ibis569===undefined){let ib=false;w.traverse(m=>{if(/ibis/i.test(m.name||''))ib=true});w.userData=w.userData||{};w.userData.ibis569=ib}
   if(w.userData.ibis569&&w.visible){B.setFromObject(w);if(B.max.y-B.min.y>.5){w.visible=false;w.userData.trop569=1}}})}}catch(e){}return r}}
// 3) habitants de la carte : un ouvrage toutes les 5 à 9 s, jamais deux fois le même de suite, repos debout rare
duree429=function(s){return 1000*(s.tp==='actif'?4.5+Math.random()*2.5:s.tp==='paisible'?6.5+Math.random()*2.5:5+Math.random()*3)};
// la nuit et l'aube (p429 ne donnait que « assis » ou « repos debout ») : la veillée et les premiers ouvrages du jour
function soir569(m){m=m||'';if(/colon|gouverneur|pretre|milicien|soldat|commandeur/.test(m))return ['assis','garde','cuisine','repos_debout'];
 if(/enfant/.test(m))return ['assis','dormir','eau','porter_tete'];return ['assis','cuisine','pilon','eau','kayamb','ravane','offrande','dormir']}
{const t0=tache429;tache429=function(s,cle,L){const C=clips429(cle);if(!C)return t0.apply(this,arguments);
  if(L&&L.length===2&&L.includes('assis')&&L.includes('repos_debout'))L=soir569(s&&s.n);
  let ok=L.filter(c=>C.includes(c)&&c!=='repos_debout'&&c!==s.clip);if(!ok.length)ok=L.filter(c=>C.includes(c)&&c!==s.clip);
  if(!ok.length||(L.includes('repos_debout')&&Math.random()<.08))return C.includes('repos_debout')?'repos_debout':(ok[0]||'marche');return ok[Math.floor(Math.random()*ok.length)]}}
// des rôles plus riches (les gestes existent tous dans les modèles) ; le soir, la veillée
{const r0=role428;role428=function(m){m=m||'';try{if(typeof nuit429==='function'&&nuit429())return /colon|gouverneur|pretre|milicien|soldat|commandeur/.test(m)?['assis','garde','repos_debout']:['assis','kayamb','ravane','jembe','offrande','dormir'];
  if(/enfant/.test(m))return ['cueillir_sol','porter_tete','paille','eau','assis'];
  if(/vieux|vieille|conte_kal/.test(m))return ['assis','kayamb','offrande','pilon','cuisine','soin'];
  if(/femme|indienne|servante|simangavole|raharianne|colone/.test(m))return ['cueillir','eau','cuisine','pilon','lavandiere','porter_tete','paille','cueillir_sol'];
  if(/milicien|soldat|commandeur/.test(m))return ['garde','guetteur','chasse_traque','repos_debout'];
  if(/p7_colon|gouverneur|jeune_colon|pretre/.test(m))return ['colon_inspecte','assis','garde','repos_debout'];
  return ['bois','guetteur','houe','chasse_traque','pierre','cueillir','arracher','bois_tronc','paille','cueillir_sol']}catch(e){return r0.apply(this,arguments)}}}
// autour de l'incarné (p428) : la même cadence
{const c0=choix428;choix428=function(I,o,force){const r=c0.apply(this,arguments);try{const s=o.t428;if(s&&!force){s.fin=performance.now()+(s.tp==='paisible'?6.5:4.5+Math.random()*2)*1000+Math.random()*2500}}catch(e){}return r}}
