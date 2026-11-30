// ===== p203 : la musique d'accueil — le morceau composé par l’auteur dans l'Atelier Maloya. Elle part au premier geste sur l'écran
// d'accueil (le navigateur ne laisse pas jouer de son avant) et s'efface quand la partie commence. =====
const ACC203={on:(typeof S==='undefined'||!S),joue:null};
{const ac=accueil;accueil=function(){ACC203.on=true;return ac.apply(this,arguments)}}
function accJoue203(){try{if(!ACC203.on||ACC203.joue)return;if(typeof S!=='undefined'&&S&&$('ecran').hidden&&!intro203())return;const c=typeof sndCtx==='function'&&sndCtx();if(!c)return;if(c.state!=='running')c.resume();
 const B=sons193(c);if(!B.boucle_intro_jeu){setTimeout(accJoue203,600);return}ACC203.joue=boucle194(c,SND.out,'intro_jeu',.75,1)}catch(e){}}
addEventListener('pointerdown',()=>{if(ACC203.on)accJoue203()},true);addEventListener('keydown',()=>{if(ACC203.on)accJoue203()},true);
setInterval(()=>{try{if(ACC203.on&&typeof S!=='undefined'&&S&&$('ecran').hidden&&!intro203()){ACC203.on=false;if(ACC203.joue){ACC203.joue.stop(true);ACC203.joue=null}}}catch(e){}},500);
// v473 : en jeu, une fenêtre d'histoire ouverte (p254) retenait l'arrêt de la musique d'accueil, qui tournait alors sans fin.
// On l'arrête de force, et un filet vérifie encore toutes les 2 s qu'aucune ne tourne pendant la partie.
setInterval(()=>{try{if(typeof S!=='undefined'&&S&&$('ecran').hidden&&!intro203()&&ACC203.joue){ACC203.joue.stop(true);ACC203.joue=null}}catch(e){}},2000);
// v476 : la musique d'accueil continue pendant l'introduction (naissance de l'île, mythes, premières pages d'histoire) ;
// elle s'arrête quand on prend la main : plus de film, plus de carte d'histoire ouverte.
function intro203(){try{if(typeof CINE!=='undefined'&&CINE)return true;const m=$('modal');return !!(m&&!m.hidden&&S&&S.evq&&S.evq.length&&!(S.ns>2))}catch(e){return false}}
// v476 : l'ouverture peut déjà jouer depuis l'écran de chargement (le mythe, early.html : AUD451). Dans ce cas on ne la relance pas,
// et on la coupe en douceur au même moment que la musique d'accueil : quand la partie commence vraiment.
{const a0=accJoue203;accJoue203=function(){try{const A=window.AUD451;if(A&&!A.paused&&!A.ended)return}catch(e){}return a0.apply(this,arguments)}}
setInterval(()=>{try{const A=window.AUD451;if(!A||A.paused||A.dataset.coupe)return;if(typeof S!=='undefined'&&S&&$('ecran').hidden&&!intro203()){A.dataset.coupe=1;const t0=performance.now(),v0=A.volume;const f=()=>{const k=(performance.now()-t0)/2500;if(k>=1){A.pause();A.dataset.fini=1;return}A.volume=v0*(1-k);requestAnimationFrame(f)};f()}}catch(e){}},700);
