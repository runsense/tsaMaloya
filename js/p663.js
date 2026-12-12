// ===== p663 : le prologue compte les années (remarque de l'auteur : « 1153 → 1663 ») =====
// En tournant les pages du prologue, la date ne saute plus : elle défile de l'année d'avant à la nouvelle, comme un compteur
// (« vers 1300 » garde son « vers »). En revenant en arrière, elle redescend.
const AN663={an:null,raf:0};
function an663(a){const m=/(\d{3,4})/.exec(String(a||''));return m?+m[1]:null}
{const pr=prologue;prologue=function(k){const r=pr.apply(this,arguments);try{const a=PRO[k],e=$('ecran'),y=e&&e.querySelector('.bloc .y.num'),cible=a&&an663(a[0]);
 if(!y||cible==null)return r;const de=AN663.an==null?cible:AN663.an;AN663.an=cible;cancelAnimationFrame(AN663.raf);if(de===cible)return r;
 const txt=String(a[0]),avant=txt.slice(0,txt.search(/\d/)),apres=txt.slice(txt.search(/\d/)+String(cible).length),t0=performance.now(),dur=Math.min(2000,500+Math.abs(cible-de)*3);
 y.style.fontVariantNumeric='tabular-nums';const pas=()=>{if(!y.isConnected)return;const u=Math.min(1,(performance.now()-t0)/dur),v=Math.round(de+(cible-de)*(1-Math.pow(1-u,3)));y.textContent=avant+v+apres;if(u<1)AN663.raf=requestAnimationFrame(pas)};pas()}catch(er){}return r}}
{const nv=nouvelle;nouvelle=function(){AN663.an=null;return nv.apply(this,arguments)}}
