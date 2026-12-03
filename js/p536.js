// ===== p536 : le menu, plus simple et qui ne bouge plus.
//  · « Les songes » quitte l'écran d'accueil : ils sont déjà dans les petits jeux (genre Songes).
//  · Les genres en double se rejoignent : l'espion des Hauts et les commandos d'outre-mer sont de la Tactique (même jeu d'infiltration),
//    les voyages sont des Cinématiques. Leurs pastilles disparaissent de la rangée des genres, leurs jeux restent trouvables.
//  · La mention des données en bas à droite ne clignote plus : le lien « Modèles 3D » était retiré puis remis toutes les secondes
//    quand une autre partie du jeu réécrivait la ligne ; on le remet aussitôt, sans laisser bouger le texte. =====
bouton374=function(){};
setInterval(()=>{try{const b=document.getElementById('so374');if(b)b.remove()}catch(e){}},500);
{const t0=tags457;tags457=function(b,sec){const T=t0.apply(this,arguments);try{const s=String(sec||'');if(/espion des Hauts|Commandos d.outre-mer/i.test(s)||/espion|commando/i.test(b.textContent||''))T.add('Tactique');if(/Voyages/i.test(s)||/Ti-Train|voyage/i.test(b.textContent||''))T.add('Cinématique')}catch(e){}return T}}
setInterval(()=>{try{const d=document.getElementById('pjq432');if(!d)return;d.querySelectorAll('button').forEach(b=>{const t=(b.textContent||'').trim();if(/^(L.espion des Hauts|Commandos d.outre-mer|🚂 Voyages|Voyages)$/.test(t)&&b.style.display!=='none'){b.style.display='none';if(b.classList.contains('on')){PJQ432.g='';const a=d.querySelector('button[data-g=""]');if(a)a.click()}}})}catch(e){}},300);
// la mention des données : on remet le lien tout de suite
{let garde=null;const pose=()=>{try{const c=document.getElementById('credSat');if(!c)return;const x=c.querySelector('.cr144');if(x)garde=x;else if(garde)c.appendChild(garde)}catch(e){}};
 const ob=new MutationObserver(()=>pose());const go=()=>{const c=document.getElementById('credSat');if(!c){setTimeout(go,1000);return}pose();ob.observe(c,{childList:true,characterData:true,subtree:true})};go()}
