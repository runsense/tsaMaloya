// ===== p491 : les noms des chefs ne sont pas des prénoms. Mafate, Dimitile, Cimendef, Anchaing, Héva, Laverdure… sont des figures
// (et des lieux : le cirque, le plateau, le piton) ; ils étaient aussi tirés au hasard comme prénoms des gens du camp — un « Mafate »
// pouvait mourir en 1681, soixante-dix ans avant le vrai. Les listes de prénoms ne les contiennent plus (b.js), et dans une partie déjà
// commencée, les homonymes prennent un prénom ordinaire ; seuls les vrais chefs (ralliés ou de l'histoire) gardent leur nom. =====
const SYMB491=['Mafate','Dimitile','Cimendef','Anchaing','Héva','Laverdure','Fatie','Baal','Sarlave','Raharianne','Simangavole','Phaonce','Matouté'];
function noms491(){try{if(typeof S==='undefined'||!S||!S.pp)return;const chefs=new Set(Object.values(S.chefs||{}).map(x=>x&&x.id));
 S.pp.forEach(p=>{if(!SYMB491.includes(p.n)||p.fig384||chefs.has(p.id))return;const L=((NOMS[p.or]||NOMS.mg)[p.g]||NOMS.mg.h).filter(x=>!SYMB491.includes(x));if(L.length)p.n=L[(p.id*7+3)%L.length]})}catch(e){}}
setInterval(noms491,4000);
