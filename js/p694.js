// ===== p694 (v682) : les bras de chaque allure (« et oui, pour les allures ») — la fiche des démarches de l'auteur : le gouverneur
// rigide, mains jointes dans le dos ; l'esclave accablé, bras ballants qui bougent à peine ; le marron furtif, mains prêtes à hauteur
// des hanches ; le pirate chaloupé, bras écartés du corps ; le milicien raide, bras tenus le long du corps. Le rythme des pas, lui,
// suit la vitesse réelle (p656) : changer la cadence sans la vitesse ferait glisser les pieds.
// Le balancement capté se calme vers la pose « debout » du personnage (amorti), puis la pose des bras se pose par-dessus.
const BRAS694={gouverneur:{amorti:.85,dos:1},esclave:{amorti:.6,pend:.18},marron:{amorti:.15,pret:.45},pirate:{amorti:0,ecarte:.22},militaire:{amorti:.7,raide:1},colon:{amorti:.1}};
function repos694(o){if(o.repos694!==undefined)return o.repos694;let r=null;try{const c=(o.anim||[]).find(a=>a.name==='repos_debout')||(o.anim||[]).find(a=>a.name==='attente');if(c){r={};c.tracks.forEach(t=>{const m=t.name.match(/^(.*)\.quaternion$/);if(m&&/(Shoulder|Arm|ForeArm|Hand)$/.test(m[1]))r[m[1].replace(/^.*[:|]/,'')]=new THREE.Quaternion().fromArray(t.values,0)})}}catch(e){}return o.repos694=r}
if(typeof applique685==='function'){const a0=applique685;applique685=function(o,I){const r=a0.apply(this,arguments);try{const A=BRAS694[o.all685];if(!A||!o.root||o.root.visible===false||!/^(marche|course)$/.test(o.clip||''))return r;const B=os685(o);if(!B.LeftArm||!B.RightArm)return r;
 const R=o.root.getWorldQuaternion(new THREE.Quaternion()),rp=repos694(o);
 // amortir le balancement capté : les os des bras reviennent vers la pose debout
 if(A.amorti&&rp)['LeftArm','RightArm','LeftForeArm','RightForeArm'].forEach(n=>{if(B[n]&&rp[n])B[n].quaternion.slerp(rp[n],A.amorti)});
 if(A.dos){/* mains jointes dans le dos : les bras partent en arrière, les avant-bras se replient vers l'axe du dos */tourne685(B.LeftArm,R,AX685.x,.38);tourne685(B.RightArm,R,AX685.x,.38);tourne685(B.LeftForeArm,R,AX685.z,-1.05);tourne685(B.RightForeArm,R,AX685.z,1.05);tourne685(B.LeftForeArm,R,AX685.x,.35);tourne685(B.RightForeArm,R,AX685.x,.35)}
 if(A.pend){tourne685(B.LeftArm,R,AX685.x,-A.pend);tourne685(B.RightArm,R,AX685.x,-A.pend)}
 if(A.pret){tourne685(B.LeftForeArm,R,AX685.x,-A.pret);tourne685(B.RightForeArm,R,AX685.x,-A.pret)}
 if(A.ecarte){tourne685(B.LeftArm,R,AX685.z,A.ecarte);tourne685(B.RightArm,R,AX685.z,-A.ecarte)}
 if(A.raide&&B.LeftForeArm&&rp&&rp.LeftForeArm){B.LeftForeArm.quaternion.copy(rp.LeftForeArm);if(rp.RightForeArm)B.RightForeArm.quaternion.copy(rp.RightForeArm)}
 o.root.updateMatrixWorld(true)}catch(e){}return r}}
