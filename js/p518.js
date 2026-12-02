// ===== p518 : le conte ne laisse plus une fiche 50 secondes à l'écran. Le temps de lecture s'empilait (un calcul par mot, puis ×1,6) :
// une longue archive, comme celle du râle, restait près d'une minute. Il est maintenant plafonné à 18 s — bouger la souris garde
// toujours la fiche aussi longtemps qu'on veut. =====
{const l0=lecture;lecture=function(){let v=1600;try{v=l0.apply(this,arguments)}catch(e){}return Math.min(18000,v)}}
