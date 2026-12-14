// ===== p695 (v684) : Dimitile et Cimendef marchent dans leur propre histoire avec leurs vrais corps =====
// v682 leur a donné un corps à eux (Meshy, d'après leurs portraits), mais seulement en duel : dans leur incarnation, on jouait encore
// « jeune_pagne » et « p1a_chasseur ». Ces corps n'ont aucun mouvement enregistré : le jeu les leur calcule à l'ouverture, sur leur
// propre squelette — la marche et la course de p656 (plat, montée, descente, hautes herbes, fuite) ; le repos debout capté commun ;
// et quelques gestes captés repris pour eux (ramasser au sol, la garde de moringue, s'agenouiller, la marche blessée).
const HER695={dimitile:'dimitile682',cimendef:'cimendef682'};
const NU695=/^(dimitile682|cimendef682|karateka682|dragon682)$/;
// l'échelle dans le monde de l'incarnation : ces corps mesurent 1,90 ; Dimitile est sec et plus petit, Cimendef le colosse
const ECH695={dimitile682:.9,cimendef682:.97,karateka682:.86,dragon682:.92};
const GES695={cueillir_sol:'Picking_Up',garde:'Garde_Moringue',assis:'Kneeling',marche_blesse:'Old_Man_Walk'};
try{if(typeof INC287!=='undefined')for(const k in HER695){const E=INC287[k];if(E&&E.ch)E.ch.forEach(c=>{if(c&&c.heros)c.heros.m=HER695[k]})}}catch(e){console.warn('p695',e)}
// leurs mouvements, faits une fois par copie du modèle
const NB695={};
function mouvements695(sc,n){const A=[];try{NB695[n]=(NB695[n]||0)+1;
 // le tempérament d'un marron (léger, rapide), avec une nuance propre à cette copie
 const L=(typeof allures656==='function')?allures656(sc,'jeune_pagne',n+'#'+NB695[n]):[];if(L&&L.length)A.push(...L);
 // le repos debout leur vient du repos capté commun (Repos632 : bras le long du corps, souffle lent), comme aux autres
 const rep=sc.userData.repos;if(rep&&typeof mxDec188==='function'&&typeof mxRecible==='function')for(const k in GES695){const d=mxDec188(GES695[k]);if(!d)continue;const cl=mxRecible(sc,d,{nom:k,surPlace:true,repos:rep});if(cl)A.push(cl)}
 }catch(e){console.warn('mouvements695',e)}return A}
if(typeof p3Instance==='function'){const pi=p3Instance;p3Instance=function(n){const r=pi.apply(this,arguments);if(!NU695.test(String(n))||!r||!r.then)return r;
 return r.then(I=>{try{const A=I.g.animations;if(!A.some(a=>a.name==='marche')){const M=mouvements695(I.g.scene,n);A.push(...M)}
  const s=ECH695[n];if(s&&typeof INC!=='undefined'&&INC&&!INC.duel){I.g.scene.scale.multiplyScalar(s)}}catch(e){console.warn('p695',e)}return I})}}
// ils vont vite et léger, comme les autres marrons
if(typeof allure528==='function'){const a0=allure528;allure528=function(I){try{const h=I&&I.C&&I.C.heros;if(h&&/^(dimitile682|cimendef682)$/.test(h.m||''))return {v:1.12,a:1.12,t:''}}catch(e){}return a0.apply(this,arguments)}}
