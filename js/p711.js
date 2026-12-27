// ===== p711 (v704) : des gestes de duel sans à-coups ; l'étiquette du vent hors de la mini-carte =====
// « pendant le duel, des mouvements non fluides, des mouvements de la tête illogiques » (27/12). Mesuré sur un duel joué : d'une image
// à la suivante, la tête tournait jusqu'à 149°, le cou 82°, les hanches 176° — à chaque changement de geste (garde → coup → réaction),
// le corps passait d'une pose à l'autre sans transition. Ici on borne la vitesse de rotation de chaque os : les gestes rapides restent
// (un coup de poing part à moins de 1400°/s), mais un os ne peut plus « sauter » : la pose suivante est rejointe en un dixième de
// seconde environ. La hauteur des hanches (sauts, chutes) est lissée de la même façon.
function borne711(mx,root){if(mx.b711)return;mx.b711=1;const B=[];root.traverse(b=>{if(b.isBone)B.push({b,q:null,lim:/Arm|Hand|Leg|Foot|Toe/.test(b.name)?1400:/Hips/.test(b.name)?650:520,hip:b.name==='Hips',p:null})});
 const u0=mx.update;mx.update=function(dt){const r=u0.apply(this,arguments);try{const d=Math.min(.1,Math.max(0,+dt||0));if(!d)return r;
   for(const o of B){const b=o.b;if(!o.q){o.q=b.quaternion.clone();if(o.hip)o.p=b.position.clone();continue}
    const cs=Math.min(1,Math.abs(o.q.dot(b.quaternion))),ang=2*Math.acos(cs)*57.2958,max=o.lim*d;
    if(ang>max&&ang>1e-3){o.q.slerp(b.quaternion,max/ang);b.quaternion.copy(o.q)}else o.q.copy(b.quaternion);
    if(o.hip){const dp=b.position.clone().sub(o.p),l=dp.length(),lm=(o.v711||(o.v711=Math.max(.02,b.position.length()*4)))*d;if(l>lm&&l>1e-6){o.p.addScaledVector(dp,lm/l);b.position.copy(o.p)}else o.p.copy(b.position)}}}catch(e){}return r}}
setInterval(()=>{try{const D=window.DUEL_EN,F3=D&&D.D3&&D.D3.f;if(!F3)return;for(const k in F3){const v=F3[k];if(v&&v.mx&&!v.mx.b711){const root=v.g?v.g.scene:(v.root||v.o);if(root)borne711(v.mx,root)}}}catch(e){}},300);
{const st=document.createElement('style');st.textContent='#vent572{right:auto!important;left:50%!important;top:96px!important;transform:translateX(-50%)}';document.head.appendChild(st)}
