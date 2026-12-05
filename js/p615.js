// ===== p615 : « la rue n'a pas de personnage » — Saint-Denis en 1963 (Michel Debré), et toute incarnation en ville après 1900 =====
// Des passants le long du chemin : des gens qui causent sur le trottoir, attendent, regardent passer le député. Vêtements de ville
// (chemise, robe), jamais de pagne : on est en 1963. 🎮 Figurants du jeu.
function passants615(I){try{if(!I||!I.P||I.N<10||I.pass615)return;let an=1700;try{an=an405(I)}catch(e){}if(an<1900)return;
 const txt=((I.C&&(I.C.t+' '+(I.C.obj||'')+' '+(I.C.intro||'')))||'');if(!/Saint-Denis|ville|rue|place|réunion publique|marché/i.test(txt))return;I.pass615=[];
 const M=[['homme_chemise','parler'],['femme_drapee','repos_debout'],['homme_chemise','repos_debout'],['servante','parler'],['vieux','repos_debout'],['indienne','parler'],['chinois','repos_debout'],['vieille','parler'],['enfant_colon','repos_debout'],['indien','parler']];
 for(let k=0;k<10;k++){const f=.12+k*.08,i=Math.min(I.N-2,Math.floor(I.N*f)),p=I.P[i],q=I.P[i+1],dx=q[0]-p[0],dz=q[1]-p[1],L=Math.hypot(dx,dz)||1,s=k%2?1:-1,e=3.2+(k%3)*.8;
  let x=p[0]-dz/L*e*s,z=p[1]+dx/L*e*s;try{if(typeof incBloque287==='function'&&incBloque287(x,z)){x=p[0]-dz/L*2.2*s;z=p[1]+dx/L*2.2*s}}catch(_){}
  const o={m:M[k][0],x,z,ang:Math.atan2(p[0]-x,p[1]-z),clip:M[k][1]};try{sc581Pose(I,o)}catch(_){}I.pass615.push(o)}}catch(e){}}
{const b0=incBoucle287;incBoucle287=function(){const r=b0.apply(this,arguments);try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.S3||!I.h)return r;if(!I.pass615)passants615(I);
  (I.pass615||[]).forEach(o=>{if(!o.root)return;if(!o.pl615){o.pl615=1;o.root.position.set(o.x,I.hAt(o.x,o.z),o.z);o.root.rotation.y=o.ang;sc581Clip(o,o.clip)}
   // ils tournent la tête vers le député quand il passe
   const d=Math.hypot(I.h.x-o.x,I.h.z-o.z);if(d<9)o.root.rotation.y+=((Math.atan2(I.h.x-o.x,I.h.z-o.z)-o.root.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI)*.05;if(o.mx)o.mx.update(.016)})}catch(e){}return r}}
// v592 : « entre le rendu, l'écrit et les actions, rien n'est synchro » (l'esclave en fuite) — le fugitif recevait les tâches du marron
// installé au camp (« Monter la garde sur le sentier », « Puiser l'eau à la ravine pour le camp ») pendant qu'il fuit les chiens.
// Dans une fuite, il n'a qu'une tâche : celle du chapitre. Les corvées du camp ne s'affichent plus.
function fuite615(I){try{const C=I&&I.C;if(!C)return false;if(I.k==='vieFuyard')return true;return /fuite|fuyez|chiens|rattrap|s’échapp|s'échapp/i.test((C.obj||'')+' '+(C.t||''))&&!/camp/i.test(C.t||'')}catch(e){return false}}
{const c0=courante405;courante405=function(I){if(fuite615(I))return [null,-1,0];return c0.apply(this,arguments)}}
// v592 : « peut même pas chasser alors qu'on voit » — le héros porte sa sagaie au dos (visible sur le modèle), l'action « Lancer la
// sagaie » est proposée, mais l'inventaire disait « il faudrait une sagaie ». Ce qu'on voit sur lui est dans son sac.
setInterval(()=>{try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.st||!I.st.sac||!I.h||!I.h.root||I.st.sac.sagaie)return;let vu=false;
  I.h.root.traverse(o=>{if(/sagaie|lance/i.test(o.name||'')&&o.visible!==false){let p=o,v=true;while(p){if(p.visible===false)v=false;p=p.parent}if(v)vu=true}});
  if(vu||I.arme464==='sagaie'){I.st.sac.sagaie=1;try{if(typeof hud290==='function')hud290()}catch(e){}}}catch(e){}},700);
// v592 : « se baisser fait juste pencher » — à l'arrêt, baissé, le héros s'accroupit vraiment (pose « se cacher ») au lieu d'être
// seulement incliné ; en marchant baissé, il garde la marche courbée.
{const c0=incClip287;incClip287=function(o,c){try{const I=typeof INC!=='undefined'?INC:null;if(I&&o===I.h&&I.baisse&&!(I.M587&&I.M587.on)&&/^repos/.test(c||''))c='cacher'}catch(e){}return c0.call(this,o,c)}}
{const b0=incBoucle287;incBoucle287=function(){const r=b0.apply(this,arguments);try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.h||!I.h.root||I.fini)return r;
  if(I.baisse&&I.h.clip==='cacher'){I.h.root.rotation.x=0;I.h.root.scale.y=1}else if(!I.baisse&&I.h.clip==='cacher'&&!I.pause)incClip287(I.h,'repos_debout')}catch(e){}return r}}
