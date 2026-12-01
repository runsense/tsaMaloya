// ===== p475 : on ne reste plus jamais bloqué en sortant d'une incarnation.
// (1) Les cartes de récit de l'incarnation (titre du chapitre, « Repris », fin de chapitre) et ses panneaux (énigme de la pierre,
//     cryptogramme, choix du combat) sont retirés quand l'incarnation se ferme — avant, quitter pendant la carte d'ouverture la
//     laissait par-dessus la carte, et elle avalait les clics.
// (2) Si une incarnation se ferme sans savoir où revenir et qu'aucune partie n'est en cours, on retrouve le menu. =====
{const n0=incNarre287;incNarre287=function(){const av=document.body.lastElementChild,r=n0.apply(this,arguments);try{const d=document.body.lastElementChild;if(d&&d!==av)d.classList.add('narre475')}catch(e){}return r}}
function menage475(){try{document.querySelectorAll('.narre475,#cr474,#en472,#ch468,#c468').forEach(e=>e.remove())}catch(e){}}
{const f0=incFermer287;incFermer287=function(){const r=f0.apply(this,arguments);menage475();return r}}
{const q0=incQuitter287;incQuitter287=function(){if(!INC)return;if(INC.camp315)return q0.apply(this,arguments);// le camp a sa propre sortie
 const ret=INC.ret;INC.ret=null;const r=q0.apply(this,arguments);// p302 renvoyait toujours au menu des épopées : on rappelle le bon retour nous-mêmes
 try{if(ret)ret();else{const e=$('ecran'),partie=typeof S!=='undefined'&&S&&!S.fin;if(!partie&&e&&e.hidden){e.hidden=false;if(typeof choixVoie==='function')choixVoie();else if(typeof accueil==='function')accueil()}}}catch(x){console.warn('p475',x)}return r}}
