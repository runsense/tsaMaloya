// ===== p585 : des objets qui restent rangés, et « Discuter » qui se fait à deux =====
// 1) « Ce personnage a tout » : un personnage apparaissait avec tous ses objets à la fois (houe, lances, panier, rochers…). Les objets
//    sont cachés par l'échelle 0 de leur os ; seules les instances passées par p3Instance d'origine étaient remises à 0 — celles qui
//    venaient d'un autre chemin (copie de modèle, p209) gardaient l'échelle 1. Les modèles portent maintenant l'échelle 0 dans le
//    fichier (v574), et toute instance est remise à 0 en sortant, quel que soit le chemin.
{const pi=p3Instance;p3Instance=function(n){const r=pi.apply(this,arguments);if(!r||!r.then)return r;return r.then(X=>{try{const sc=X&&X.g&&X.g.scene;if(sc&&!sc.userData.obj585){sc.userData.obj585=1;sc.traverse(b=>{if(b.isBone&&P3OBJ.includes(b.name))b.scale.set(0,0,0)})}}catch(e){}return X})}}
// 2) « Discuter : elle s'assoit dans le vide et parle seule, personne ne réagit » : le geste « parler » n'existe pas dans tous les
//    modèles et le jeu retombait sur « assis ». Maintenant le personnage reste debout et accompagne la parole d'un geste de la main ;
//    celui ou celle à qui il parle se tourne vers lui et répond, et la phrase dit qui parle.
{const g0=geste382;geste382=function(nom,dur){const I=typeof INC!=='undefined'?INC:null;try{if(I&&I.h&&nom==='parler'){const A=I.h.anim||(I.h.X&&I.h.X.g&&I.h.X.g.animations)||[];
   const a=n=>!A.length||A.some(c=>c.name===n);nom=a('parler')?'parler':a('colon_inspecte')?'colon_inspecte':'repos_debout';
   // l'autre : le compagnon le plus proche se tourne et répond du geste
   const h=I.h;let o=null,bd=4;(I.cps||[]).forEach(c=>{const x=c.x!=null?c.x:c.root&&c.root.position.x,z=c.z!=null?c.z:c.root&&c.root.position.z;if(x==null)return;const d=Math.hypot(x-h.x,z-h.z);if(d<bd){bd=d;o=c}});
   if(o){const x=o.x!=null?o.x:o.root.position.x,z=o.z!=null?o.z:o.root.position.z;h.ang=Math.atan2(x-h.x,z-h.z);o.ang=Math.atan2(h.x-x,h.z-z);if(o.root)o.root.rotation.y=o.ang;o.hold585=performance.now()+(dur||3200);try{incClip287(o,'repos_debout')}catch(e){}}}}catch(e){}return g0.call(this,nom,dur)}}
