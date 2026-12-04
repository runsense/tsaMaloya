// ===== p572 : les incarnations prennent de vrais enjeux — le vent porte l'odeur jusqu'au chien, un cri d'enfant porte jusqu'aux chasseurs =====
// 1) Partout où des chasseurs passent avec leurs chiens : le vent souffle d'un côté (affiché en haut). Le chien ne voit pas, il sent :
//    s'il est sous le vent de vous, il vous trouve de bien plus loin qu'un homme ne vous voit (jusqu'à 28 m), même couché dans les
//    buissons. Il faut passer au vent de lui, ou loin. ✅ Les détachements avaient des chiens dressés à suivre les marrons à l'odeur.
// 2) La mère et son bébé : un détachement patrouille sous le camp. Quand l'enfant pleure, les chasseurs à portée d'oreille (35 m la
//    nuit, 20 m le jour) l'entendent et viennent. Ce qu'il veut se lit : il cherche le sein (2), il se tortille, mouillé (3), il a
//    froid ou peur (1). Le bon geste le calme à coup sûr ; un mauvais le fait pleurer plus fort.
const VENT572={a:0};
function vent572(I){if(I.vent572==null){I.vent572=Math.random()*Math.PI*2;const n=['du nord','du nord-est','de l’est','du sud-est','du sud','du sud-ouest','de l’ouest','du nord-ouest'][Math.round(((I.vent572/(Math.PI*2))*8)+8)%8];I.ventN572=n}return I.vent572}
{const b0=incBoucle287;incBoucle287=function(){const I=typeof INC!=='undefined'?INC:null;const r=b0.apply(this,arguments);try{if(!I||INC!==I||I.pause||!I.CH||!I.CH.length||!I.h)return r;
  const now=performance.now(),dt=Math.min(.1,(now-(I.t572||now))/1000);I.t572=now;const h=I.h,a=vent572(I),wx=Math.sin(a),wz=Math.cos(a);// le vent va vers (wx,wz)
  let sent=0;I.CH.forEach(o=>{if(o.hs||!o.chien)return;const dx=o.x-h.x,dz=o.z-h.z,d=Math.hypot(dx,dz);if(d<1e-3||d>28)return;
   const sous=(dx*wx+dz*wz)/d;// le chien est sous le vent quand le vent va de vous vers lui
   if(sous>.55){o.al+=dt*(.35+.5*(1-d/28));sent=1}});
  // le chien a trouvé, ou l'enfant les a menés jusqu'à vous : comme s'ils vous voyaient
  const prise=()=>{I.CH.forEach(o=>{if(!o.hs&&o.al>1.1&&!I.pris572){I.pris572=1;o.al=0;try{if(o.seul)incDefi287(o);else incPris287(o)}catch(e){}setTimeout(()=>{I.pris572=0},1500)}})};
  // un enfant qui pleure s'entend de loin
  if(I.pleure406&&now-I.pleure406>1500){const nuit=(I.hr405||12)>=19||(I.hr405||12)<5,port=nuit?35:20;I.CH.forEach(o=>{if(o.hs)return;const d=Math.hypot(o.x-h.x,o.z-h.z);if(d<port){o.al+=dt*(.45+.5*(1-d/port));if(!I.ent572){I.ent572=1;incMsg287('Les chasseurs ont entendu l’enfant : ils viennent vers le cri. Calmez-le, éloignez-vous.')}}})}else I.ent572=0;
  prise();
  if(sent&&!I.sent572){I.sent572=1;incMsg287('Le chien lève le nez : le vent lui porte votre odeur. Passez de l’autre côté du vent.')}if(!sent)I.sent572=0;
  // le vent, en haut de l'écran
  let w=document.getElementById('vent572');if(!w&&I.el){w=document.createElement('div');w.id='vent572';w.style.cssText='position:absolute;right:14px;top:58px;background:#0009;color:#efe9da;border-radius:8px;padding:5px 10px;font:600 12px Montserrat,sans-serif;z-index:6;pointer-events:none';I.el.appendChild(w)}
  if(w){const cam=I.yaw||0,ar=(a-cam)*180/Math.PI;w.innerHTML='Vent '+I.ventN572+' <span style="display:inline-block;transform:rotate('+(-ar).toFixed(0)+'deg)">↑</span>'+(sent?' · <b style="color:#f0a060">le chien vous sent</b>':'')}}catch(e){}return r}}
// 2) la mère et son bébé : un détachement passe, et ce que veut l'enfant se lit
try{const C=INC287.vieBebe.ch[0];C.chas=2;C.obj='Garder l’enfant en vie jusqu’à l’abri, et en silence quand le détachement passe';
 C.intro='Votre enfant est né au camp, sous les Trois Salazes : le premier de la famille à n’avoir jamais connu de maître. Cette nuit, un détachement fouille les sentiers en dessous, avec ses chiens. Il faut gagner l’abri sous roche plus haut. L’enfant a faim, froid, il est mouillé — et un cri porte loin. Regardez ce qu’il veut : il cherche le sein (2, arrêtée), il se tortille, mouillé (3), il a froid ou peur (1, le bercer). Et le vent : le chien sent ce que le vent lui porte.'}catch(e){}
{const B=['bercer','sein','change'],SIG={bercer:'Il frissonne, il a peur : il veut être bercé (1).',sein:'Il tourne la tête contre vous, la bouche ouverte : il a faim (2, arrêtez-vous).',change:'Il se tortille et gigote : le pagne est mouillé (3).'};
 const b0=incBoucle287;incBoucle287=function(){const I=typeof bebe406==='function'?bebe406():null;if(I&&!I.pause&&I.pleure406&&!I.besoin572){I.besoin572=B[Math.floor(Math.random()*3)];setTimeout(()=>{try{if(INC===I&&I.pleure406)incMsg287('L’enfant pleure. '+SIG[I.besoin572])}catch(e){}},50)}
  if(I&&!I.pleure406)I.besoin572=null;return b0.apply(this,arguments)};
 const g0=geste406;geste406=function(n){const I=bebe406();if(!I||I.pause||!I.pleure406||!I.besoin572)return g0.apply(this,arguments);const k=I.keys||{},bouge=k.z||k.w||k.s||k.q||k.a||k.d;const voulu=B[n-1];
  if(voulu==='sein'&&bouge){incMsg287('Arrêtez-vous pour lui donner le sein.');return}
  if(voulu===I.besoin572){if(voulu==='sein'&&I.st)I.st.faim=Math.max(0,(I.st.faim||0)-5);calme406(I,{bercer:'Vous le serrez et le bercez tout bas : il se calme contre vous.',sein:'Assise contre la roche, vous lui donnez le sein. Le monde entier se tait.',change:'Un morceau de toile sèche : il soupire et se rendort.'}[voulu]);return}
  I.pleure406=Math.min(I.pleure406,performance.now()-4000);(I.CH||[]).forEach(o=>{if(!o.hs)o.al=Math.min(1,o.al+.15)});incMsg287('Ce n’est pas ça : il pleure plus fort. '+SIG[I.besoin572])}}
