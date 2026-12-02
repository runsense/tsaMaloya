// ===== p505 : la musique de cinématique ne se lance plus pour rien. Avant, dès qu'une petite cinématique passait (l'ouverture d'un
// petit jeu, l'entrée dans une incarnation, un plan de quelques secondes), la musique « cine » partait au milieu du morceau et se
// coupait cinq secondes plus tard. Maintenant : pendant un petit jeu ou une incarnation, on garde la musique du jeu ; et une
// cinématique de moins de 12 secondes garde la musique qui jouait. =====
const M505={der:null};
{const mc=momentCourant;momentCourant=function(){const m=mc.apply(this,arguments);try{
 if(m==='cine'){const C=typeof CINE!=='undefined'&&CINE;const court=C&&Array.isArray(C.shots)&&C.shots.reduce((s,x)=>s+((x&&x.d)||0),0)<12000;
  const jeu=window.BTUON||document.getElementById('pjIntro')||(typeof INC!=='undefined'&&INC);
  if((court||jeu)&&M505.der)return M505.der}
 else M505.der=m}catch(e){}return m}}
