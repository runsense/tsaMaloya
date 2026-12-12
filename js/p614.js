// ===== p614 : retours de jeu du 05/12 (Mme Desbassayns, suite) =====
// 1. « le texte surplombe les commandes » (incarnations et épopées) : le message se place toujours au-dessus de la barre des actions,
//    sur un bandeau sombre lisible.
// 2. « toujours dans le vide » : qui passe à « assis » en cours de route (compagnons, groupes au bord du chemin) a un banc sous lui ;
//    le banc disparaît quand il se relève.
// 3. « sous la pluie ? elle a un esclave à côté qui porte son parapluie » : un domestique marche à côté du manchy et tient
//    l'ombrelle au-dessus de la maîtresse (contre le soleil comme contre la pluie). ✅ L'iconographie coloniale montre souvent
//    des esclaves portant l'ombrelle ou le parasol des maîtres ; 🎮 la scène est composée pour le jeu.
// 4. « peut pas m'arrêter » : sur le manchy, une touche de marche (Z Q S D) ou Espace arrête aussi les porteurs.
// 5. « peut pas aller à la rivière, ou dire à un esclave d'aller chercher de l'eau, de lui donner à manger » : la maîtresse ne va
//    pas boire à la rivière ; quand la soif ou la faim vient, une servante apporte de l'eau ou une collation.
// 6. La musique d'accueil : une fois commencée puis arrêtée, elle ne se relance plus jamais dans la même visite de la page.
// --- 1. le message au-dessus des commandes ---
setInterval(()=>{try{const t=document.getElementById('incT');if(!t||!t.offsetParent)return;const H=innerHeight;let top=H-150;
  document.querySelectorAll('button,.bt').forEach(b=>{if(!b.offsetParent||b.id==='incQ')return;const r=b.getBoundingClientRect();const tr=t.getBoundingClientRect();if(r.height>0&&r.top>H*.42&&r.bottom>H-360&&r.top<top+40&&r.right>tr.left&&r.left<tr.right&&!(b.closest&&b.closest('#incT')))top=Math.min(top,r.top)});top=Math.max(top,90);/* v597 : sur un petit écran (560 px), la barre d'actions commence plus haut que 55 % : le texte la recouvrait */
  t.style.bottom=Math.round(H-top+14)+'px';if(!t.dataset.b614){t.dataset.b614=1;t.style.background='rgba(10,12,10,.55)';t.style.padding='6px 14px';t.style.borderRadius='8px'}}catch(e){}},250);
// --- 2. les bancs ---
function banc614(I,o){try{const r=o.root;if(!r||!I||!I.S3||I.k==='table427')return;if(o.sg440||o.banc613){leve614(o);return}/* v655 : un seul siège par personne — s'il a déjà celui de p440 ou le banc de p613, on n'en ajoute pas un second */if(!o.b614){const b=new THREE.Mesh(new THREE.BoxGeometry(.55,.4,.45),new THREE.MeshLambertMaterial({color:0x6a4a2c}));I.S3.add(b);o.b614=b}
  const b=o.b614,hk=/parler/.test(o.cl||o.clip||'')?1.35:1;b.scale.y=hk;b.position.set(r.position.x,(I.hAt?I.hAt(r.position.x,r.position.z):r.position.y)+.2*hk,r.position.z);b.rotation.y=r.rotation.y;b.visible=true}catch(e){}}
function leve614(o){try{if(o&&o.b614){if(o.b614.parent)o.b614.parent.remove(o.b614);o.b614.geometry.dispose();o.b614=null}}catch(e){}}/* v655 : quand il se lève, le banc est retiré de la scène (plus de banc invisible laissé derrière lui) */
{const c0=sc581Clip;sc581Clip=function(o,c){const r=c0.apply(this,arguments);try{const I=typeof INC!=='undefined'?INC:null;if(o&&!o.banc613){if(/^(assis|s_asseoir)$/.test(c))setTimeout(()=>banc614(I,o),60);else leve614(o)}}catch(e){}return r}}
{const c0=incClip287;incClip287=function(o,c){const r=c0.apply(this,arguments);try{const I=typeof INC!=='undefined'?INC:null;if(!I||!o)return r;const surManchy=o===I.h&&I.M587&&I.M587.on;
  if(c==='assis'&&!surManchy)setTimeout(()=>banc614(I,o),60);else leve614(o)}catch(e){}return r}}
// --- 3. l'ombrelle ---
function ombrelle614(){const g=new THREE.Group(),t=new THREE.MeshLambertMaterial({color:0x3a2a20,side:THREE.DoubleSide}),bois=new THREE.MeshLambertMaterial({color:0x4a3020});
 const m=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,1.5,5),bois);m.position.y=.75;g.add(m);const c=new THREE.Mesh(new THREE.ConeGeometry(.75,.32,10,1,true),t);c.position.y=1.5;g.add(c);return g}
{const b0=incBoucle287;incBoucle287=function(){const r=b0.apply(this,arguments);try{const I=typeof INC!=='undefined'?INC:null,M=I&&I.M587;if(!M||!I.h||!I.S3)return r;
  if(!M.dom614){const o={m:'jeune_pagne',x:I.h.x,z:I.h.z,ang:0,clip:'repos_debout'};try{sc581Pose(I,o)}catch(e){}M.dom614=o;M.omb614=ombrelle614();I.S3.add(M.omb614)}
  const o=M.dom614,on=!!M.on,a=I.h.ang||0,cx=Math.cos(a),sx=Math.sin(a);M.omb614.visible=on;if(o.root){o.root.visible=on}
  if(on){const x=I.h.x+cx*1.0,z=I.h.z-sx*1.0,y=I.hAt(x,z);if(o.root){o.root.position.set(x,y,z);o.root.rotation.y=a;sc581Clip(o,M.marche613?'marche':'repos_debout');if(o.mx)o.mx.update(.016)}
   // la hampe part de la main du domestique et penche vers la maîtresse : l'ombrelle couvre le siège
   const om=M.omb614;om.position.set(x-cx*.25,y+.85,z+sx*.25);om.rotation.set(0,a,0);om.rotateZ(.42);om.updateMatrixWorld()}}catch(e){}return r}}
// --- 4. s'arrêter ---
addEventListener('keydown',e=>{try{const I=typeof INC!=='undefined'?INC:null,M=I&&I.M587;if(!M||!M.on||!M.go)return;const k=(e.key||'').toLowerCase();
 if(['z','q','s','d','w','a',' ','arrowup','arrowdown'].includes(k)){M.go=false;incMsg287('« Halte ! » Les porteurs s’arrêtent.');e.preventDefault();e.stopImmediatePropagation()}}catch(x){}},true);
// --- 5. la maîtresse est servie (et les notables : le député Debré en 1963 n'a pas de rivière où boire, « la soif épuise Debré ») ---
function an614(I){try{return typeof an405==='function'?an405(I):1700}catch(e){return 1700}}
function servi614(I){try{return (typeof maitre613==='function'&&maitre613(I))||/depute|gouverneur|arrivant/.test(role405(I))||an614(I)>=1900}catch(e){return false}}
setInterval(()=>{try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.st||I.fini||!servi614(I))return;const st=I.st,t=performance.now(),mod=an614(I)>=1900;
  if(I.eau614&&t>I.eau614){I.eau614=0;st.soif=100;st.manque=0;incMsg287(mod?'Votre collaborateur vous tend un verre d’eau.':'Une servante vous apporte une calebasse d’eau fraîche.')}
  if(I.mange614&&t>I.mange614){I.mange614=0;st.faim=100;st.manque=0;incMsg287(mod?'Une pause au restaurant : un carry, vite avalé.':'On vous sert une collation : du riz, un carry, des fruits.')}
  if(st.soif<45&&!I.eau614&&!(I.sv614s>t)){I.sv614s=t+40000;I.eau614=t+4000}
  if(st.faim<45&&!I.mange614&&!(I.sv614f>t)){I.sv614f=t+60000;I.mange614=t+7000}}catch(e){}},500);
{const m0=incMsg287;incMsg287=function(t){try{const I=typeof INC!=='undefined'?INC:null;if(typeof t==='string'&&/buvez à la rivière|mangez\.$/.test(t)&&I&&servi614(I))t=t.replace('La soif vous épuise : buvez à la rivière.','Vous avez soif : on vous apporte de l’eau.').replace('La faim vous épuise : mangez.','Vous avez faim : on vous prépare à manger.')}catch(e){}return m0.apply(this,arguments)}}
// --- 6. la musique d'accueil, une seule fois ---
{const a0=accJoue203;accJoue203=function(){try{if(ACC203.deja614&&!ACC203.joue)return}catch(e){}const r=a0.apply(this,arguments);try{if(ACC203.joue)ACC203.deja614=1}catch(e){}return r}}
try{Object.assign(window.TR363=window.TR363||{},{'Une servante vous apporte une calebasse d’eau fraîche.':'A servant brings you a calabash of fresh water.','On vous sert une collation : du riz, un carry, des fruits.':'A meal is served to you: rice, a carry, fruit.','Vous avez soif : on vous apporte de l’eau.':'You are thirsty: water is being brought to you.','Vous avez faim : on vous prépare à manger.':'You are hungry: food is being prepared for you.','Votre collaborateur vous tend un verre d’eau.':'Your aide hands you a glass of water.','Une pause au restaurant : un carry, vite avalé.':'A break at a restaurant: a carry, quickly eaten.'})}catch(e){}
// v592 : la pose « parler » des modèles est une pose assise (hanches à 0,6 m, mesuré sur tous les modèles) : elle aussi reçoit un banc, plus haut.
// v592 : le banc vient aussi quand le personnage s'assoit avant que son modèle soit chargé (on vérifie toutes les demi-secondes)
setInterval(()=>{try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.S3)return;const L=[];for(const k in I){const v=I[k];if(Array.isArray(v)&&v.length<200)v.forEach(o=>{if(o&&typeof o==='object'&&o.root&&o.root.isObject3D)L.push(o)})}
  L.forEach(o=>{if(!o||!o.root)return;if(o.banc613){const r=o.root,c=o.cl||o.clip||'';o.banc613.visible=/^(assis|s_asseoir|parler)$/.test(c);if(/parler/.test(c)){o.banc613.scale.y=1.35}else o.banc613.scale.y=1;o.banc613.position.set(r.position.x,(I.hAt?I.hAt(r.position.x,r.position.z):r.position.y)+.2*o.banc613.scale.y,r.position.z);o.banc613.rotation.y=r.rotation.y;return}const c=o.cl||o.clip||'';if(/^(assis|s_asseoir|parler)$/.test(c)&&!(o===I.h&&I.M587&&I.M587.on))banc614(I,o);else leve614(o)})}catch(e){}},500);
