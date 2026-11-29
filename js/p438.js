
// ===== p438 : la musique, encore. Trois défauts entendus en partie coloniale dès le début :
// (1) une boucle passait jusqu'à trois fois de suite, puis se rejouait elle-même après la pause quand elle n'avait pas de variante
//     d'époque ; (2) la boucle d'une scène (fuite, bal, kabar…) ne s'arrêtait pas quand la scène finissait : elle continuait sous
//     l'ambiance, puis sous la musique suivante — d'où les chevauchements ; (3) on ne pouvait pas garder seulement l'ambiance.
// Maintenant : deux passages au plus, puis une autre variante ou un long silence ; la boucle s'éteint quand son moment finit ;
// et le bouton 🎵 (en bas à gauche) coupe toute la musique en gardant l'ambiance (mer, vent, pluie, oiseaux) — mémorisé. =====
const MUS438={off:false};try{MUS438.off=localStorage.getItem('mus438')==='0'}catch(e){}
// (2) savoir quelle boucle joue, et l'arrêter quand son moment est passé
try{Object.keys(PRE72).filter(k=>/^bcl/.test(k)).forEach(k=>{const o=PRE72[k],f=o.f;o.f=function(){if(MUS438.off)return;const r=f.apply(this,arguments);MUS438.k=k;return r}})}catch(e){}
setInterval(()=>{try{const m=momentCourant(),p=SONCH[m];if(MUS438.k&&(MUS438.off||p!==MUS438.k)){const k=MUS438.k;MUS438.k=null;if(PRE72[k]&&PRE72[k].reset)PRE72[k].reset()}}catch(e){}},600);
// (1) deux passages au plus : réglé à la source, dans p411 (et, sans variante d'époque, 25 à 45 s de silence de plus)
// (3) l'ambiance seule : le moment musical devient l'ambiance du jour ou de la nuit, la musique des petits jeux se tait
{const mc=momentCourant;momentCourant=function(){const m=mc.apply(this,arguments);try{if(MUS438.off){const p=SONCH[m];if(p&&!PROFIL[p]&&PRE72[p]&&m!=='cine'){const ph=typeof jourPh==='function'?jourPh():.4;return (ph<.08||ph>.7)?'ambNuit':'ambJour'}}}catch(e){}return m}}
try{const m0=mus237;mus237=function(){if(MUS438.off)return {stop(){}};return m0.apply(this,arguments)}}catch(e){}
function bouton438(){if(document.getElementById('mus438b'))return;const b=document.createElement('button');b.id='mus438b';b.style.cssText='position:fixed;left:10px;bottom:52px;width:36px;height:36px;border-radius:50%;border:1px solid #6a5a40;background:#1d1a16cc;color:#fff;font-size:16px;cursor:pointer;z-index:9999;padding:0';
 const maj=()=>{b.textContent=MUS438.off?'🔇':'🎵';b.title=MUS438.off?'Musique coupée : ambiance seule (toucher pour remettre la musique)':'Musique et ambiance (toucher pour garder l’ambiance seule)';b.dataset.bulle=b.title};maj();
 b.onclick=()=>{MUS438.off=!MUS438.off;try{localStorage.setItem('mus438',MUS438.off?'0':'1')}catch(e){}if(MUS438.off){try{if(typeof musStop237==='function')musStop237(1)}catch(e){}}maj()};document.body.appendChild(b)}
if(document.body)bouton438();else addEventListener('DOMContentLoaded',bouton438);
