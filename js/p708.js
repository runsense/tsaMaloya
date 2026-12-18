// ===== p708 (v699) : le journal du camp marron ne sait que ce que le camp peut savoir =====
// Vu en rejouant (17/12) : dès 1665, le journal marron annonçait « Grand personnage : Étienne Regnault, premier commandant de l'île »,
// puis en 1666 « Payen quitte Fort-Dauphin pour la France ; son navire est pris par les Anglais au large de Guernesey ».
// Principe du 16/11 : l'histoire marronne se raconte depuis le camp, et les faits coloniaux n'y arrivent que lorsqu'ils lui
// deviennent visibles. Le camp voit déjà l'arrivée des colons à sa façon (« Vingt colons à Saint-Paul » : la fumée de leurs cases
// depuis la crête). Donc, côté marron :
//  · Regnault n'est plus annoncé comme grand personnage (il le reste côté colonie) ;
//  · Payen garde sa première fiche (les dix Malgaches sont arrivés avec lui en 1663), mais son départ de 1666 ne s'écrit plus.
try{if(typeof GP!=='undefined'&&typeof gpSaison==='function'){const R=GP.find(g=>g[0]==='regnault');if(R&&!R[6])R[6]='c';
 const g0=gpSaison;gpSaison=function(){const P=GP.find(g=>g[0]==='payen');let st=null;try{if(P&&S&&!S.voieC&&P[5].length>1){st=P[5];P[5]=st.slice(0,1)}}catch(e){}
  try{return g0.apply(this,arguments)}finally{if(st)P[5]=st}}}}catch(e){console.warn('p708',e)}
