// ===== p509 : une garde contre les plans qui montrent l'inconnu. Quand le conte, une fiche ou une archive envoie la caméra sur une
// case que le joueur n'a pas encore découverte, la caméra va à la case DÉCOUVERTE la plus proche du même paysage (ou au camp), et
// l'erreur est notée dans la console (« [garde509] ») pour qu'on la repère aux tests. =====
const G509={n:0,log:[]};
function vu509(t){try{if(!t||t.i==null||typeof connu75!=='function'||!S||!S.t)return true;return connu75(t.i)}catch(e){return true}}
{const cv=conteVoir;conteVoir=function(t,d,de){try{if(t&&!vu509(t)&&typeof T!=='undefined'){const b=t.biome;let best=null,bd=1e9;for(const u of T){if(!vu509(u))continue;const k=Math.hypot(u.x-t.x,u.z-t.z)+(b&&u.biome!==b?6:0);if(k<bd){bd=k;best=u}}
  G509.n++;const m='[garde509] la caméra visait une case masquée ('+(t.i)+(b?', '+b:'')+') → '+(best?'case '+best.i:'camp');G509.log.push(m);console.warn(m);
  t=best||(typeof camps==='function'&&camps()[0])||null}}catch(e){}return cv.call(this,t,d,de)}}
