// ===== p477 : l'ouverture chantée (« Hymnes des montagnes ») ne revient plus là où elle n'a rien à faire.
// · Avant : tant qu'aucune partie n'était lancée, chaque clic ou touche pouvait la relancer — dans un petit jeu ouvert depuis le
//   menu (bataille façon échecs automatiques, duel, cartes…), elle se réveillait à la 2ᵉ manche par-dessus la musique du jeu.
// · Maintenant : elle ne joue que menu visible, sans petit jeu ni incarnation ouverts ; dès qu'un petit jeu s'ouvre, elle s'éteint.
// · Elle ne se joue qu'une fois par séance : en revenant au menu après un petit jeu, on ne la réentend pas depuis le début. =====
const JEUX477='#btu,#duel,#dd425,#inc287,#t427,.pj16,#rallye,#songe272,#trn452,#gouv500,#galeries,#cmd,#cmd441,#bt,#epc291';/* v551 : la course, les songes, le train, les galeries, les commandos, les batailles coupent aussi l'ouverture */
function jeuOuvert477(){try{return [...document.querySelectorAll(JEUX477)].some(e=>e.isConnected&&!e.hidden&&e.getClientRects().length>0)}catch(e){return false}}
let DEJA477=0;
{const a0=accJoue203;accJoue203=function(){try{const e=$('ecran');if(DEJA477||!e||e.hidden||jeuOuvert477())return}catch(x){}const r=a0.apply(this,arguments);try{if(ACC203.joue)DEJA477=1}catch(x){}return r}}
setInterval(()=>{try{if(!jeuOuvert477()&&!(typeof INC!=='undefined'&&INC)&&!(typeof VP!=='undefined'&&VP)&&!(typeof BT!=='undefined'&&BT)&&!window.BTUON&&!window.FILM)return;/* v555 : toute incarnation, vue du camp, bataille ou petit jeu coupe l'ouverture */if(ACC203.joue){ACC203.joue.stop(true);ACC203.joue=null}const A=window.AUD451||document.getElementById('aud451');if(A&&!A.paused){A.pause();A.dataset.coupe=1}}catch(e){}},400);
// l'ouverture lancée par l'écran de chargement compte aussi
setInterval(()=>{try{const A=window.AUD451;if(A&&!A.paused)DEJA477=1}catch(e){}},1000);
// v495 : « Reprendre » une partie sauvegardée ne coupait pas l'ouverture chantée — elle continuait (ou repartait au premier clic)
// dans la partie. Dès qu'une partie est à l'écran (menu fermé, pas de cinématique d'ouverture), elle s'éteint.
setInterval(()=>{try{const e=$('ecran');if(typeof S==='undefined'||!S||!e||!e.hidden)return;if(typeof CINE!=='undefined'&&CINE)return;
 if(ACC203.joue){ACC203.joue.stop(true);ACC203.joue=null}DEJA477=1;const A=window.AUD451;if(A&&!A.paused)A.pause()}catch(x){}},500);
