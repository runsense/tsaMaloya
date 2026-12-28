// ===== p711 (v704) : des gestes de duel sans à-coups ; l'étiquette du vent hors de la mini-carte =====
// « pendant le duel, des mouvements non fluides, des mouvements de la tête illogiques » (27/12). Mesuré sur un duel joué : d'une image
// à la suivante, la tête tournait jusqu'à 149°, le cou 82°, les hanches 176° — à chaque changement de geste (garde → coup → réaction),
// le corps passait d'une pose à l'autre sans transition. Ici on borne la vitesse de rotation de chaque os : les gestes rapides restent
// (un coup de poing part à moins de 1400°/s), mais un os ne peut plus « sauter » : la pose suivante est rejointe en un dixième de
// seconde environ. La hauteur des hanches (sauts, chutes) est lissée de la même façon.
// les orteils (28/12 : « les doigts de pied sont bizarres ») : les gestes captés tordent l'os des orteils, fait pour un pied chaussé
// posé à plat. On le ramène vers sa pose de repos (celle du squelette), en ne gardant qu'un cinquième du mouvement capté.
function repos711(root){const R=new Map();try{root.traverse(m=>{if(!m.isSkinnedMesh||!m.skeleton)return;const sk=m.skeleton;sk.bones.forEach((b,i)=>{if(!/toe/i.test(b.name)||R.has(b))return;const j=sk.bones.indexOf(b.parent);if(j<0)return;
   const M=new THREE.Matrix4().copy(sk.boneInverses[j]).multiply(new THREE.Matrix4().copy(sk.boneInverses[i]).invert()),p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3();M.decompose(p,q,s);R.set(b,q)})})}catch(e){}return R}
function borne711(mx,root){if(mx.b711)return;mx.b711=1;const B=[],T=repos711(root);mx.t711=T;root.traverse(b=>{if(b.isBone)B.push({b,q:null,lim:/Arm|Hand|Leg|Foot|Toe/.test(b.name)?1400:/Hips/.test(b.name)?650:520,hip:b.name==='Hips',p:null,r:T.get(b)||null})});
 const u0=mx.update;mx.update=function(dt){const r=u0.apply(this,arguments);try{const d=Math.min(.1,Math.max(0,+dt||0));if(!d)return r;
   for(const o of B){const b=o.b;if(o.r&&!window.ORTEILS711OFF){b.quaternion.copy(o.r.clone().slerp(b.quaternion,.2))}if(!o.q){o.q=b.quaternion.clone();if(o.hip)o.p=b.position.clone();continue}
    const cs=Math.min(1,Math.abs(o.q.dot(b.quaternion))),ang=2*Math.acos(cs)*57.2958,max=o.lim*d;
    if(ang>max&&ang>1e-3){o.q.slerp(b.quaternion,max/ang);b.quaternion.copy(o.q)}else o.q.copy(b.quaternion);
    if(o.hip){const dp=b.position.clone().sub(o.p),l=dp.length(),lm=(o.v711||(o.v711=Math.max(.02,b.position.length()*4)))*d;if(l>lm&&l>1e-6){o.p.addScaledVector(dp,lm/l);b.position.copy(o.p)}else o.p.copy(b.position)}}
   /* à terre (28/12 : « un décalage des perso sur le sol ») : le geste de chute emporte le corps loin de sa place et le laisse au-dessus
      du sol. Quand la tête est tombée sous la mi-hauteur, on ramène les hanches au-dessus de la place du combattant (son ombre) et
      on pose le point le plus bas du corps au sol. */
   const hp=B.find(o=>o.hip),ko=mx._actions.find(a=>/^(mx_ko|chute_mort)$/.test(a.getClip().name)&&(a.isRunning()||(a.paused&&a.time>0))&&a.enabled&&a.getEffectiveWeight()>.5);
   if(hp&&ko&&!window.SOL711OFF){const f=Math.max(0,Math.min(1,(ko.time/Math.max(.1,ko.getClip().duration)-.3)/.4));if(f>0){root.updateMatrixWorld(true);const V=new THREE.Vector3(),R0=root.getWorldPosition(new THREE.Vector3());let mn=1e9,mxh=-1e9;for(const o of B){const y=o.b.getWorldPosition(V).y;if(y<mn)mn=y;if(y>mxh)mxh=y}
     mx.H711=mx.H711||0;const marge=(mx.T711||(mx.T711=Math.max(1e-6,mxh-mn)))*0;const W=hp.b.getWorldPosition(new THREE.Vector3()),ep=(mx.G711||0)+(mx.E711||1)*.04;W.x+=(R0.x-W.x)*.85*f;W.z+=(R0.z-W.z)*.85*f;W.y-=(mn-R0.y-ep)*f;hp.b.parent.worldToLocal(W);hp.b.position.copy(W);mx.sol711=(mx.sol711||0)+1}}
   else if(hp&&!ko&&!mx.E711){root.updateMatrixWorld(true);const V=new THREE.Vector3();let a=1e9,b2=-1e9;for(const o of B){const y=o.b.getWorldPosition(V).y;if(y<a)a=y;if(y>b2)b2=y}if(b2-a>0){mx.E711=b2-a;mx.G711=a-root.getWorldPosition(new THREE.Vector3()).y}}
  }catch(e){}return r}}
setInterval(()=>{try{const D=window.DUEL_EN,F3=D&&D.D3&&D.D3.f;if(!F3)return;for(const k in F3){const v=F3[k];if(v&&v.mx&&!v.mx.b711){const root=v.g?v.g.scene:(v.root||v.o);if(root)borne711(v.mx,root)}}}catch(e){}},300);
{const st=document.createElement('style');st.textContent='#vent572{right:auto!important;left:50%!important;top:96px!important;transform:translateX(-50%)}';document.head.appendChild(st)}
