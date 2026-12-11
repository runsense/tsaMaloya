// ===== p628 : les modèles 3D peuvent aussi venir en binaire (modeles/<nom>.glb) =====
// La page publiée en ligne a une taille totale limitée (256 Mo) ; les modèles en texte base64 prennent un tiers de place en plus.
// Si modeles/<nom>.txt (ou .js) manque, on lit modeles/<nom>.glb. Rien ne change pour les versions hors ligne et GitHub.
function b64628(ab){const u=new Uint8Array(ab);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}
function bin628(n){const f=e=>fetch('modeles/'+n+e).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()});return f('.glb').catch(()=>f('.wasm'))}
{const m0=meshyB64;meshyB64=function(n){return m0(n).catch(()=>bin628(n).then(b64628))}}
{const c0=p3Charge;p3Charge=function(n){if(P3.ok[n]||P3.att[n])return P3.att[n];const pr=c0(n).then(()=>{if(P3.ok[n])return;return bin628(n).then(ab=>{P3.buf[n]=ab;P3.ok[n]=1;P3.err=Math.max(0,(P3.err||1)-1)}).catch(()=>{})});P3.att[n]=pr;return pr}}

// v644 : « Debré a disparu », « La Buse aussi » (l'auteur) — en ligne, ces modèles n'existent qu'en binaire. Le chargeur d'origine notait
// « échec » (P3.ok = 0) avant que le binaire n'arrive ; l'incarnation, qui attend son héros, abandonnait en voyant cet échec : le héros
// ne paraissait jamais. Tant que le binaire est en route, l'échec n'est pas noté ; il ne l'est que si le binaire manque aussi.
try{const B628={};const okP=new Proxy(P3.ok,{set(o,k,v){if(v===0&&B628[k])return true;o[k]=v;return true}});P3.ok=okP;
 const c1=p3Charge;p3Charge=function(n){if(!P3.ok[n]&&!P3.att[n]&&!B628.hasOwnProperty(n)){B628[n]=1}const pr=c1(n);Promise.resolve(pr).then(()=>{if(!P3.ok[n]){B628[n]=0;P3.ok[n]=0}else B628[n]=0}).catch(()=>{B628[n]=0;P3.ok[n]=0});return pr}}catch(e){console.warn('p628 attente',e)}
