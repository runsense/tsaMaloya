// ===== p683 : les touches affichées suivent le clavier du joueur — AZERTY (français) ou QWERTY (anglais) (13/12) =====
// Remarque de l'auteur (aide du duel : « Flèches ou Q/D : avancer, reculer ; Z ou ↑ : sauter… ») : « les commandes suivent le
// clavier, anglais QWERTY et français AZERTY, comme il est ».
// Les touches elles-mêmes marchaient déjà des deux façons (Z ou W, Q ou A partout : v.js, p287, p430…), mais tous les textes
// d'aide disaient ZQSD. Désormais le jeu reconnaît la disposition réelle du clavier :
//  · par le navigateur (navigator.keyboard.getLayoutMap : la touche de la position « W » donne « z » sur un AZERTY) ;
//  · sinon à la première touche tapée (position KeyW qui donne z ou w, KeyQ qui donne a ou q) ;
//  · à défaut, la langue du jeu (anglais → QWERTY).
// Puis chaque texte affiché qui nomme ces touches est réécrit pour ce clavier (ZQSD ↔ WASD, Q/D ↔ A/D, Z ou ↑ ↔ W ou ↑…).
const CLAV683={az:null,src:''};
function azerty683(){if(CLAV683.az!=null)return CLAV683.az;try{return typeof LANG363!=='undefined'&&LANG363==='en'?false:true}catch(e){return true}}
try{if(navigator.keyboard&&navigator.keyboard.getLayoutMap)navigator.keyboard.getLayoutMap().then(m=>{const w=m.get('KeyW'),q=m.get('KeyQ');if(w==='z'||q==='a'){CLAV683.az=true;CLAV683.src='navigateur'}else if(w==='w'||q==='q'){CLAV683.az=false;CLAV683.src='navigateur'}tout683()}).catch(()=>{})}catch(e){}
addEventListener('keydown',e=>{try{if(CLAV683.src==='navigateur'||!e.key||e.key.length!==1)return;const k=e.key.toLowerCase();let az=null;
 if(e.code==='KeyW')az=k==='z'?true:k==='w'?false:null;else if(e.code==='KeyQ')az=k==='a'?true:k==='q'?false:null;else if(e.code==='KeyA')az=k==='q'?true:k==='a'?false:null;else if(e.code==='KeyZ')az=k==='w'?true:k==='z'?false:null;
 if(az!=null&&az!==CLAV683.az){CLAV683.az=az;CLAV683.src='frappe';tout683()}}catch(_){}},true);
// réécriture d'un texte pour le clavier voulu
function texte683(t,az){if(!t||!/[ZQSDWA]/.test(t))return t;let s=t;
 // les doubles mentions (« ZQSD / WASD », « WASD / ZQSD or arrows ») deviennent une seule
 s=s.replace(/\b(ZQSD|WASD)\s*(\/|ou|or)\s*(ZQSD|WASD)\b/g,'$1');
 if(az){s=s.replace(/\bWASD\b/g,'ZQSD').replace(/\bW\/A\/S\/D\b/g,'Z/Q/S/D').replace(/\bA\/D\b/g,'Q/D').replace(/\bW\/S\b/g,'Z/S').replace(/\bW (ou|or) (↑|espace|space)/g,'Z $1 $2').replace(/\(A, D\b/g,'(Q, D')}
 else{s=s.replace(/\bZQSD\b/g,'WASD').replace(/\bZ\/Q\/S\/D\b/g,'W/A/S/D').replace(/\bQ\/D\b/g,'A/D').replace(/\bZ\/S\b/g,'W/S').replace(/\bZ (ou|or) /g,'W $1 ').replace(/\(Q, D\b/g,'(A, D')
  .replace(/(^|[·;,(]\s*)Z (sauter|jump|avance|forward)/g,'$1W $2').replace(/\bQ, D, Z ou S\b/g,'A, D, W ou S').replace(/\bQ, D, Z or S\b/g,'A, D, W or S')}
 return s}
function noeud683(n){if(!n||n.nodeType!==3)return;const p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(p.nodeName))return;const t=n.nodeValue,v=texte683(t,azerty683());if(v!==t)n.nodeValue=v}
function arbre683(r){if(!r)return;if(r.nodeType===3)return noeud683(r);if(r.nodeType!==1)return;const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))noeud683(n)}
function tout683(){try{arbre683(document.body)}catch(e){}}
try{new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')noeud683(m.target);else m.addedNodes.forEach(arbre683)}}).observe(document.documentElement,{childList:true,subtree:true,characterData:true})}catch(e){}
// p41 remettait ZQSD/WASD selon le passage (anglais ou non) dans la vue à la première personne : c'est maintenant le clavier qui décide
try{if(typeof passageAnglais==='function')passageAnglais=function(){return !azerty683()}}catch(e){}
