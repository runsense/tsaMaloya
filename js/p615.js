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
setInterval(()=>{try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.st||!I.st.sac||!I.h||!I.h.root||I.st.sac.sagaie)return;if(typeof role405==='function'&&role405(I)!=='marron')return;let vu=false;
  I.h.root.traverse(o=>{if(/sagaie|(^|[^a-z])lance/i.test(o.name||'')&&o.visible!==false){let p=o,v=true;while(p){if(p.visible===false)v=false;p=p.parent}if(v)vu=true}});
  if(vu||I.arme464==='sagaie'){I.st.sac.sagaie=1;try{if(typeof hud290==='function')hud290()}catch(e){}}}catch(e){}},700);
// v592 : « se baisser fait juste pencher » — à l'arrêt, baissé, le héros s'accroupit vraiment (pose « se cacher ») au lieu d'être
// seulement incliné ; en marchant baissé, il garde la marche courbée.
{const c0=incClip287;incClip287=function(o,c){try{const I=typeof INC!=='undefined'?INC:null;if(I&&o===I.h&&I.baisse&&!(I.M587&&I.M587.on)&&/^repos/.test(c||''))c='cacher'}catch(e){}return c0.call(this,o,c)}}
{const b0=incBoucle287;incBoucle287=function(){const r=b0.apply(this,arguments);try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.h||!I.h.root||I.fini)return r;
  if(I.baisse&&I.h.clip==='cacher'){I.h.root.rotation.x=0;I.h.root.scale.y=1}else if(!I.baisse&&I.h.clip==='cacher'&&!I.pause)incClip287(I.h,'repos_debout')}catch(e){}return r}}
// v593 : le duel de légende ne faisait rien pour les incarnations sans combattant attitré (l'esclave en fuite, la mère…) :
// sans combattant, le jeu vous déclarait pris. Le fugitif se bat maintenant comme un gardien de camp marron.
{const k0=incCombattant287;incCombattant287=function(){const r=k0.apply(this,arguments);if(r)return r;try{const I=INC;if(I&&typeof INCF287!=='undefined'&&!INCF287[I.k]&&DUE&&DUE.F&&DUE.F.gardien){
  // un combattant à lui : le corps d'un gardien de camp (coups, vitesse), mais ni mythe ni pouvoirs — un fugitif, un bâton, ses jambes
  if(!DUE.F.fuyard593){const f=JSON.parse(JSON.stringify(DUE.F.gardien).replace(/d’Hanuman/g,'du fugitif').replace(/Bond du singe/g,'Bond de côté').replace(/singe-dieu/g,'fugitif'));f.n='Un homme en fuite';f.d='Un esclave qui fuit l’habitation. Ni sabre ni fusil : un bâton ramassé en route, ses jambes, et la peur qui donne des forces.';try{if(f.arme)f.arme.n='Bâton ramassé';}catch(e){}DUE.F.fuyard593=f}
  INCF287[I.k]='fuyard593';return k0.apply(this,arguments)}}catch(e){}return r}}
// v593 : « le chien passe une fois, deux fois, puis attrape — je ne comprends pas » : le jeu dit ce qui se passe.
// Les chasseurs patrouillent sur la piste, d'avant en arrière. Baissé (C) et à plus de deux pas de la piste, ils passent sans vous sentir ;
// sur la piste ou debout, le chien finit par vous trouver.
setInterval(()=>{try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.CH||!I.h||I.pause||I.fini)return;const h=I.h;
  let dm=1e9;I.CH.forEach(o=>{if(o.hs||!o.root)return;dm=Math.min(dm,Math.hypot(h.x-o.x,h.z-o.z))});
  if(dm<10&&!I.pr615){I.pr615=1;const hors=I.dPiste(h.x,h.z)>2;incMsg287(I.baisse&&hors?'Le chasseur et son chien passent tout près… restez baissé, ne bougez plus.':I.baisse?'Ils arrivent sur la piste : écartez-vous de deux pas, baissé.':'Un chasseur approche avec son chien : baissez-vous (C) et quittez la piste.')}
  else if(dm>16&&I.pr615){I.pr615=0;incMsg287('Ils s’éloignent sur la piste. Repartez quand ils vous tournent le dos.')}}catch(e){}},500);
try{Object.assign(window.TR363=window.TR363||{},{'Le chien vous flaire, tout près : ne bougez plus.':'The dog is sniffing you out, very close: do not move.','Vous êtes sur la piste : quittez-la, à plus de deux pas, toujours baissé.':'You are on the track: leave it, more than two steps away, still crouched.','Un chien grogne… baissez-vous (C) et quittez la piste.':'A dog growls… crouch (C) and leave the track.','Le chasseur et son chien passent tout près… restez baissé, ne bougez plus.':'The hunter and his dog pass very close… stay crouched, do not move.','Ils arrivent sur la piste : écartez-vous de deux pas, baissé.':'They are coming along the track: move two steps aside, crouched.','Un chasseur approche avec son chien : baissez-vous (C) et quittez la piste.':'A hunter is coming with his dog: crouch (C) and leave the track.','Ils s’éloignent sur la piste. Repartez quand ils vous tournent le dos.':'They move away along the track. Go on when their backs are turned.'})}catch(e){}
