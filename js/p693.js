// ===== p693 (v682) : quatre corps à eux (Meshy, image de référence → modèle texturé → rig), d'après leurs portraits et la demande
// de l'auteur (« Dimitile et Cimendef n'ont pas les traits de leurs portraits, visage et même carrure » ; Lucie en karatégi ; le Dragon
// en maillot et short noirs au dragon d'or). Images mythiques : les champions réels restent sans nom et sans visage ressemblant.
//  · Dimitile : sec et nerveux, tresses collées, collier de dents et de griffes, la morès ;
//  · Cimendef : le colosse au crâne ras et à la barbe noire, la toile de jute sur l'épaule, la morès ;
//  · Lucie : karatégi blanc, ceinture et gants rouges, queue de cheval ;
//  · le Dragon : maillot sans manches et short de boxe thaï noirs au dragon d'or, gants noirs.
// Leurs retouches d'avant (tresses, barbe, collier, morès dessinée, gi repeint, gants et ceinture ajoutés) n'ont plus lieu d'être.
const CORPS693={dimitile:'dimitile682',cimendef:'cimendef682',chkarate:'karateka682',chthai:'dragon682'};
try{window.MOD3X=window.MOD3X||{};for(const k in CORPS693){const old=(MOD3X[k]||(typeof MOD3!=='undefined'&&MOD3[k])||[]);MOD3X[k]=[CORPS693[k],old[1]||({dimitile:'sagaie'})[k]||'baton_coup'].concat(old.slice(2));if(typeof MOD687!=='undefined')MOD687[k]=CORPS693[k];
  if(typeof LOOK687!=='undefined')delete LOOK687[k];if(typeof LOOK634!=='undefined')delete LOOK634[k]}
 if(typeof MORES690!=='undefined')for(let i=MORES690.length-1;i>=0;i--)if(CORPS693[MORES690[i]])MORES690.splice(i,1)}catch(e){console.warn('p693',e)}
// v682 « Mafate-les-Eaux, la source thermale est à la base du nom de Mafate » : le jeu en garde le lien (Mafate le guérisseur et l'eau
// qui soigne, son super coup « L'eau qui guérit ») et affiche le vrai : ✅ la source soufrée (≈ 30 °C) n'a été repérée qu'en 1853, de
// petits thermes y ont vécu jusqu'à l'éboulement de 1913 ; le nom du cirque, plus ancien, vient du chef marron (malgache mahafaty).
try{if(typeof DUE!=='undefined'&&DUE.F.mafate282&&!/1853/.test(DUE.F.mafate282.d||'')){DUE.F.mafate282.d=(DUE.F.mafate282.d||'')+' On dit que l’eau qui soigne lui obéit. (Le vrai : la source soufrée de Mafate-les-Eaux, réputée guérir, n’est repérée qu’en 1853 — ses thermes vivent jusqu’à l’éboulement de 1913 ; le nom du cirque, plus ancien, est celui du chef marron, du malgache mahafaty.)'}}catch(e){}
try{Object.assign(window.TR363=window.TR363||{},{'L’eau qui guérit':'The healing water'})}catch(e){}
