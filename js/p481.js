// ===== p481 : en revenant au menu des petits jeux, le jeu qu'on quitte est vraiment rangé.
// Trouvé par les tests automatiques (v491) : « Retour au menu » ramenait au menu mais laissait la fenêtre du jeu dessous —
// les galeries gardaient leurs boutons « ramper / sauter », le donjon de lave son écran, la bataille son aide ; le jeu
// suivant s'ouvrait par-dessus ces restes. Et l'écran « Fin de la partie » s'affichait alors qu'on venait de demander le menu.
// Maintenant : au lancement d'un petit jeu, on note ce qui est à l'écran ; au retour au menu, tout ce que le jeu a ajouté est
// retiré, et l'écran de fin n'apparaît pas si l'on vient de le quitter soi-même. =====
const PJ481={avant:null,t:0};
const GARDE481=/^(modal|ecran|top|bas|side|cine|lb476|cmdB114|fig263b|chPa|toast|journal)/;
addEventListener('click',e=>{try{const b=e.target&&e.target.closest&&e.target.closest('#ecran [data-pj],#ecran [data-av],#ecran [data-du],#ecran [data-ec],#ecran [data-cm],#pjfR');if(b&&(!PJ481.avant||b.id==='pjfR'&&!PJ481.avant))PJ481.avant=new Set([...document.body.children])}catch(_){}},true);
function range481(){try{if(!PJ481.avant)return;[...document.body.children].forEach(el=>{if(PJ481.avant.has(el))return;if(el.tagName==='SCRIPT'||el.tagName==='STYLE'||el.tagName==='LINK')return;if(GARDE481.test(el.id||''))return;el.remove()});
 const rm=document.getElementById('retM');if(rm)rm.style.visibility='';window.BTUON=0;PJ481.avant=null;PJ481.t=performance.now()}catch(e){console.warn('p481',e)}}
{const m0=menuPJ;menuPJ=function(){range481();return m0.apply(this,arguments)}}
// l'écran « Fin de la partie » ne revient pas juste après un retour demandé
new MutationObserver(ms=>{if(performance.now()-PJ481.t>1500)return;ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.id==='pjFin')n.remove()}))}).observe(document.body,{childList:true});
