// p428 : en incarnation, personne ne vous suit sans qu'on le lui demande. Chacun vaque à sa tâche du jour, selon son rôle
// (cueillette, eau, cuisine, bois, guet, houe…) et son tempérament (actif : change de tâche et d'endroit ; paisible : reste
// longtemps au même ouvrage ; curieux : s'arrête pour vous regarder passer). Un panneau « Les vôtres » (touche O) donne les ordres :
// me suivre, rester ici, ou une tâche précise. Exceptions : les fuites poursuivies par les chiens (on fuit ensemble), le manchy
// et la charrette (porteurs et bouviers), et la table du Devant-derrière.
const TACHES428={cueillir:'cueille',cueillir_sol:'ramasse au sol',eau:'puise de l’eau',cuisine:'fait la cuisine',pilon:'pile le maïs',lavandiere:'lave le linge',bois:'fait du bois',guetteur:'fait le guet',houe:'travaille à la houe',
 chasse_traque:'piste le gibier',pierre:'ramasse des pierres',assis:'se repose assis',kayamb:'joue du kayamb',offrande:'fait une offrande',colon_inspecte:'surveille',garde:'monte la garde',porter_tete:'porte une charge',repos_debout:'attend'};
function role428(m){m=m||'';if(/enfant/.test(m))return ['cueillir_sol','assis','porter_tete'];if(/vieux|vieille|conte_kal/.test(m))return ['assis','kayamb','offrande','pilon'];
 if(/femme|indienne|servante|simangavole|raharianne|colone/.test(m))return ['cueillir','eau','cuisine','pilon','lavandiere','porter_tete'];if(/milicien|soldat|commandeur/.test(m))return ['garde','guetteur'];
 if(/p7_colon|gouverneur|jeune_colon|pretre/.test(m))return ['colon_inspecte','repos_debout','assis'];return ['bois','guetteur','houe','chasse_traque','pierre','cueillir']}
function libre428(I){return I&&I.k!=='table427'&&!(I.C&&I.C.chas>0)&&!I.man397&&!I.ch397}
function etat428(I,o,i){if(o.t428)return o.t428;const tp=['actif','paisible','curieux'][Math.floor(Math.random()*3)],a=(i+1)*2.1+Math.random(),r=2.5+Math.random()*3;
 const s={mode:'tache',tp,x:I.h.x+Math.cos(a)*r,z:I.h.z+Math.sin(a)*r,tx:null,tz:null,tache:null,fin:0};s.tx=s.x;s.tz=s.z;o.t428=s;choix428(I,o);return s}
function clipOK428(o,c){return (o.anim||[]).some(a=>a.name===c)}
function choix428(I,o,force){const s=o.t428,L=role428(o.d&&o.d.m).filter(c=>clipOK428(o,c)||!o.anim);let t=force||L[Math.floor(Math.random()*L.length)]||'repos_debout';s.tache=t;
 const dur=s.tp==='paisible'?90+Math.random()*60:s.tp==='actif'?35+Math.random()*30:55+Math.random()*40;s.fin=performance.now()+dur*1000;
 if(!force&&s.tp==='actif'&&Math.random()<.7){const a=Math.random()*6.28,r=3+Math.random()*6;s.tx=s.x+Math.cos(a)*r;s.tz=s.z+Math.sin(a)*r;try{if(incBloque287(s.tx,s.tz)){s.tx=s.x;s.tz=s.z}}catch(e){}}}
{const b0=incBoucle287;incBoucle287=function(){const I=INC;const r=b0.apply(this,arguments);try{if(!I||INC!==I||!libre428(I)||!I.cps||I.duel)return r;const now=performance.now(),dt=Math.min(.1,(now-(I.t428||now))/1000);I.t428=now;
  I.cps.forEach((o,i)=>{const s=etat428(I,o,i);if(s.mode==='suit'||s.mode==='chef681'){s.x=o.x;s.z=o.z;s.tx=o.x;s.tz=o.z;return}
   if(now>s.fin)choix428(I,o);const dx=s.tx-s.x,dz=s.tz-s.z,d=Math.hypot(dx,dz);let clip;
   if(d>.15){const v=1.3*dt;s.x+=dx/d*Math.min(v,d);s.z+=dz/d*Math.min(v,d);s.ang=Math.atan2(dx,dz);clip='marche'}
   else{clip=clipOK428(o,s.tache)?s.tache:'repos_debout';const dh=Math.hypot(I.h.x-s.x,I.h.z-s.z);if(s.tp==='curieux'&&dh<6){s.ang=Math.atan2(I.h.x-s.x,I.h.z-s.z);clip='repos_debout'}}
   o.x=s.x;o.z=s.z;o.ang=s.ang!=null?s.ang:o.ang;if(o.clip!==clip)incClip287(o,clip);if(o.root){o.root.position.set(o.x,I.hAt(o.x,o.z),o.z);o.root.rotation.y=o.ang}});
  if(!I.msg428){I.msg428=1;setTimeout(()=>{if(INC===I)incMsg287('Les vôtres vaquent à leurs occupations. O : leur donner des ordres (me suivre, rester, une tâche).')},2500)}
  pan428(I)}catch(e){}return r}}
// le panneau des ordres
function pan428(I){const vis=!!I.o428;let p=document.getElementById('pan428');if(!vis){if(p)p.remove();return}if(!p){p=document.createElement('div');p.id='pan428';p.style.cssText='position:absolute;left:12px;top:120px;z-index:6;background:rgba(24,18,10,.9);color:#f1e6cc;border:1px solid #8a7a50;border-radius:8px;padding:8px 10px;font:14px Georgia,serif;max-width:min(420px,calc(100% - 24px))';I.el.appendChild(p);p.dataset.k=''}
 const k=I.cps.map(o=>(o.t428&&o.t428.mode)+(o.t428&&o.t428.tache)).join('|');if(p.dataset.k===k)return;p.dataset.k=k;
 p.innerHTML='<b>Les vôtres</b> <small style="opacity:.7">(O pour fermer)</small>'+I.cps.map((o,i)=>{const s=o.t428||{};const L=role428(o.d&&o.d.m).filter(c=>clipOK428(o,c));return '<div style="margin:5px 0"><b>'+((o.d&&o.d.n)||'?')+'</b> <small>'+(s.mode==='suit'?'vous suit':s.mode==='chef681'?'suit '+(I.chef681&&I.chef681.d&&I.chef681.d.n||'le chef'):(TACHES428[s.tache]||'attend'))+' · '+(s.tp||'')+'</small><br><button class="bt sec" data-i="'+i+'" data-a="suit">Me suivre</button> <button class="bt sec" data-i="'+i+'" data-a="reste">Rester ici</button> <select data-i="'+i+'"><option value="">une tâche…</option>'+L.map(c=>'<option value="'+c+'">'+TACHES428[c]+'</option>').join('')+'</select></div>'}).join('')+'<button class="bt" data-a="tous">Tous : me suivre</button> <button class="bt sec" data-a="aucun">Tous : à vos tâches</button>';
 p.querySelectorAll('button').forEach(b=>b.onclick=()=>{const a=b.dataset.a,i=b.dataset.i;const set=(o,m)=>{const s=o.t428;if(!s)return;s.mode=m;if(m!=='suit'){s.x=o.x;s.z=o.z;s.tx=o.x;s.tz=o.z;choix428(I,o)}};
  if(a==='tous')I.cps.forEach(o=>set(o,'suit'));else if(a==='aucun')I.cps.forEach(o=>set(o,'tache'));else set(I.cps[+i],a==='suit'?'suit':'tache');p.dataset.k='';incMsg287(a==='tous'||a==='suit'?'Ils marchent dans vos pas.':'Ils retournent à leur ouvrage.')});
 p.querySelectorAll('select').forEach(sl=>sl.onchange=()=>{const o=I.cps[+sl.dataset.i],s=o.t428;if(!s||!sl.value)return;s.mode='tache';s.x=o.x;s.z=o.z;s.tx=o.x;s.tz=o.z;choix428(I,o,sl.value);p.dataset.k='';incMsg287(((o.d&&o.d.n)||'')+' '+TACHES428[sl.value]+'.')})}
addEventListener('keydown',e=>{try{const I=typeof INC!=='undefined'?INC:null;if(!I||!libre428(I)||!I.cps||!I.cps.length)return;if(e.target&&/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(e.code==='KeyO'){I.o428=!I.o428;pan428(I)}}catch(x){}});
// le geste « Me suivre » des incarnations met tout le monde en marche derrière vous
try{if(typeof ACT380!=='undefined'&&ACT380.suivre){const f0=ACT380.suivre.f;ACT380.suivre.f=c=>{(c.I.cps||[]).forEach(o=>{if(o.t428)o.t428.mode='suit'});return f0(c)}}}catch(e){}
try{Object.assign(window.TR363=window.TR363||{},{'Les vôtres':'Your people','Me suivre':'Follow me','Rester ici':'Stay here','Tous : me suivre':'All: follow me','Tous : à vos tâches':'All: back to work'})}catch(e){}
