// ===== p480 : aucune carte « morte » ne peut rester à l'écran.
// Trouvé par les tests automatiques (v491) : en mode Libre, la carte d'ouverture marronne restait affichée alors que son
// événement avait déjà été retiré de la file — un clic n'y faisait plus rien, la partie était figée sur « Dix personnes dans
// la montagne ». La cause précise est réparée (p111) ; ici la sécurité générale : si la carte affichée n'a plus d'événement
// en attente et n'offre aucun bouton, un clic (ou 8 s) la ferme et la partie reprend. =====
function morte480(){try{const m=$('modal');if(!m||m.hidden||!S||S.fin)return false;if(S.evq&&S.evq.length)return false;
 if([...m.querySelectorAll('button')].some(b=>b.getClientRects().length&&!b.disabled&&!b.closest('details')))return false;
 if(typeof CINE!=='undefined'&&CINE)return false;return true}catch(e){return false}}
function ferme480(){try{const m=$('modal');m.hidden=true;m.onclick=null;try{rafraichir()}catch(e){}}catch(e){}}
addEventListener('click',e=>{try{if(e.target.closest&&e.target.closest('#modal')&&!e.target.closest('details')&&morte480())setTimeout(()=>{if(morte480())ferme480()},60)}catch(_){}},true);
{let t0=0;setInterval(()=>{if(!morte480()){t0=0;return}if(!t0)t0=performance.now();else if(performance.now()-t0>8000){t0=0;ferme480()}},1000)}
