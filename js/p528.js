// ===== p528 : les arts de combat selon les réalités de l'île.
//  · la dame de l'habitation se bat à la gifle : vive, peu de dégâts, mais elle humilie (l'autre reste figé un instant) ;
//  · le commandeur et le colon frappent au fouet (la rigoise) : il porte loin, mais celui qui est en garde peut l'attraper,
//    le retourner contre lui, et le fouet est perdu un moment ;
//  · les marrons : le moringue péi, surtout des pieds, avec des balayages qui jettent à terre ;
//  · les femmes marronnes : des enchaînements de moraingy, aux poings.
// 🗣 Le moringue réunionnais n'a pas laissé d'écrits anciens : il se transmet par la pratique et la mémoire ; le jeu le
// reconstitue (🎮) d'après ce qu'en disent les pratiquants d'aujourd'hui. ✅ Le commandeur des habitations portait le fouet. =====
try{const F=DUE.F;
 if(F.commandeur){F.commandeur.st='fouet';F.commandeur.arme=Object.assign({},F.commandeur.arme,{n:'La rigoise (fouet)'})}
 if(F.colon)F.colon.st='fouet';
 ['dimitile','cimendef'].forEach(k=>{if(F[k])F[k].st='moring'});
 ['heva','raharianne','simangalove'].forEach(k=>{if(F[k])F[k].st='moraingy'});
 if(!F.dame)F.dame={k:'dame',n:'La dame de l’habitation',d:'Maîtresse de maison : elle ne se bat pas, elle remet à sa place. La gifle part vite, et laisse l’autre interdit.',col:'#d8c8a8',pv:85,vit:205,arme:{n:'Main nue, éventail',po:72,d:7},arm:.02,sp:'peur',spn:'Le regard de la maîtresse',sp2:'soin',sp2n:'Les sels',sp3:'aveugle',sp3n:'L’éventail dans les yeux',st:'gifle'};
}catch(e){console.warn('p528',e)}
try{if(typeof KIT519!=='undefined'){if(!KIT519.dame)KIT519.dame={p:[1,2],m:1};/* les femmes marronnes : enchaînements de moraingy, aux poings */KIT519.heva={p:[1,2,3],m:1}}}catch(e){}
try{window.MOD3X=window.MOD3X||{};if(!MOD3X.dame)MOD3X.dame=['colone','baton_coup']}catch(e){}
try{Object.assign(window.TR363=window.TR363||{},{'La dame de l’habitation':'The lady of the estate','La rigoise (fouet)':'The rigoise (whip)','Le regard de la maîtresse':'The mistress’s glare','Les sels':'Smelling salts','L’éventail dans les yeux':'The fan in the eyes'})}catch(e){}
// l'allure de chaque incarnation : un gouverneur, une maîtresse d'habitation, un député ne marchent pas comme un marron des Hauts.
// Les grands marchent posément (pas plus lents, gestes plus amples) ; les marrons vont vite et léger ; les anciens, doucement.
function allure528(I){const C=I&&I.C,h=C&&C.heros;if(!h)return {v:1,a:1,t:''};const m=h.m||'',r=C.role405||'';
 if(/gouverneur|maitresse|depute/.test(r)||/gouverneur|colone/.test(m)||/Desbassayns|Debré|Bourdonnais|gouverneur/i.test(h.n))return {v:.78,a:.82,t:'Un personnage de ce rang ne court pas dans la rue : il marche, posément, et on le regarde passer.'};
 if(/vieux|vieille|mystique/.test(m))return {v:.85,a:.85,t:''};
 if(/chasseur/.test(r)||/Mussard/.test(h.n))return {v:1.04,a:1.05,t:''};
 if(/jeune_pagne|femme_sagaie|p1a_chasseur|moraingy/.test(m))return {v:1.12,a:1.12,t:''};
 return {v:1,a:1,t:''}}
setInterval(()=>{try{const I=typeof INC!=='undefined'&&INC;if(!I||!I.C)return;const A=allure528(I);I.allure528=A.v*(typeof froid657==='function'?froid657(I):1);if(I.h&&I.h.mx)I.h.mx.timeScale=A.a;
 if(A.t&&!I.allT528&&I.st){I.allT528=1;setTimeout(()=>{try{if(INC===I&&typeof incMsg287==='function')incMsg287(A.t)}catch(e){}},6000)}}catch(e){}},500);
// les enchaînements se lisent en gestes, avec leurs deux touches : chiffres du haut, et pavé numérique (« 4 → 3 » ne disait pas
// si 4 était un pied ou un pouvoir — au pavé, 4 est un pouvoir)
function nomK528(k){const N={p1:['Poing faible',4],p2:['Poing moyen',5],p3:['Poing fort',6],k1:['Pied faible',1],k2:['Pied moyen',2],k3:['Pied fort',3],up:['Uppercut','↓+6'],bal:['Balayette','↓+3'],ret:['Coup retourné','←+3']}[k];
 return N?N[0]+' <small style="opacity:.75">('+N[1]+')</small>':k}
