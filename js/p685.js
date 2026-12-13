// ===== p685 : chaque archétype a sa démarche, en incarnation (13/12) =====
// Demande de l'auteur (fiche des démarches) : le marron furtif et agile, centre de gravité bas, genoux fléchis, regard qui balaie ;
// le colon droit, ancré, pas appuyés ; le gouverneur rigide, buste haut, menton relevé, mouvements mesurés ; l'esclave voûté,
// tête basse, pas courts ; le pirate chaloupé (« pied marin »), jambes écartées, torse bombé ; le milicien raide, militaire.
// Le geste de marche capté reste le même ; par-dessus, à chaque image, la posture du personnage : inclinaison du buste, port de
// tête, genoux fléchis (le corps descend d'autant), roulis des hanches au rythme du pas, jambes écartées, regard qui balaie.
// L'archétype se lit sur le personnage (son nom, son rôle, son modèle) ; une incarnation peut le fixer (heros.allure / comp.allure).
const ALL685={
 marron:{n:'furtive et agile',buste:.14,tete:-.02,genou:.2,balaie:.38,bp:3.2,roulis:.02},
 colon:{n:'assurée et pesante',buste:-.04,tete:-.04,genou:0,roulis:.035,rebond:.012},
 gouverneur:{n:'solennelle et rigide',buste:-.07,tete:-.13,genou:0,roulis:0},
 esclave:{n:'accablée',buste:.2,tete:.32,genou:.07,roulis:.02},
 pirate:{n:'chaloupée',buste:-.06,tete:-.05,genou:.05,roulis:.11,ecart:.09},
 militaire:{n:'raide',buste:-.05,tete:-.03,genou:0,roulis:0}};
function archetype685(o,I){const d=(o&&o.d)||{},n=(d.n||'')+' '+((o===I.h&&I.C&&I.C.heros&&I.C.heros.n)||''),m=(d.m||o.n||o.m||'')+'';
 if(d.allure&&ALL685[d.allure])return d.allure;if(o===I.h&&I.C&&I.C.heros&&I.C.heros.allure)return I.C.heros.allure;
 if(/gouverneur|Desbassayns|Mahé|La Bourdonnais|Labourdonnais|Panon|intendant|curé|prêtre|Madame|Monsieur le|amiral|seigneur/i.test(n)||/gouverneur|pretre|colone|dame/.test(m))return 'gouverneur';
 if(/pirate|La Buse|forban|Misson|flibust|matelot|marin|capitaine|Libertalia/i.test(n)||/pirate|labuse|forban|matelot|marin/.test(m))return 'pirate';
 if(/milicien|soldat|sergent|garde|dragon/i.test(n)||/milicien|soldat/.test(m))return 'militaire';
 if(/esclave|captif|captive|engagé|cafre|domestique|servante/i.test(n)||/captif|esclave|servante/.test(m))return 'esclave';
 if(/Mussard|colon|habitant|commandeur|chasseur de|détachement|Regnault|Payen|maître/i.test(n)||/colon|commandeur/.test(m))return 'colon';
 if(/marron|Anchaing|Héva|Cimendef|Dimitile|Mafate|Sitarane|roi|reine|guetteur|pisteur/i.test(n)||/p1a_chasseur|jeune_pagne|femme_sagaie|marron/.test(m))return 'marron';
 try{const r=I.C&&I.C.role405;if(/maitre|maîtresse|gouv/.test(r||''))return 'gouverneur';if(/esclave|captif/.test(r||''))return 'esclave';if(/marron/.test(r||''))return 'marron'}catch(e){}
 return null}
const Q685=new THREE.Quaternion(),Q685b=new THREE.Quaternion(),V685=new THREE.Vector3();
// tourner un os autour d'un axe donné dans le repère du personnage (avant +Z, droite −X, haut +Y)
function tourne685(b,R,ax,ang){if(!b||!ang)return;const P=b.parent;P.updateWorldMatrix(true,false);const pw=P.getWorldQuaternion(Q685b);const aw=V685.copy(ax).applyQuaternion(R).normalize();
 Q685.setFromAxisAngle(aw,ang);const pinv=pw.clone().invert();b.quaternion.premultiply(pinv.multiply(Q685).multiply(pw));b.updateMatrixWorld(true)}
const AX685={x:new THREE.Vector3(1,0,0),y:new THREE.Vector3(0,1,0),z:new THREE.Vector3(0,0,1)};
function os685(o){if(o.os685)return o.os685;const B={};o.root.traverse(b=>{if(b.isBone&&!B[b.name])B[b.name]=b});return o.os685=B}
function applique685(o,I){const A=ALL685[o.all685];if(!A||!o.root||o.root.visible===false)return;const B=os685(o);if(!B.Hips)return;
 const marche=/^(marche|course)$/.test(o.clip||''),k=marche?1:(o.clip==='repos_debout'?.6:0);if(!k)return;
 o.root.updateMatrixWorld(true);const R=o.root.getWorldQuaternion(new THREE.Quaternion()),t=performance.now()/1000;
 // la phase du pas : le temps de l'action de marche, s'il y en a une
 let ph=t*5.2;try{const a=o.mx&&o.mx._actions.find(x=>x.isRunning()&&/^(marche|course)$/.test(x.getClip().name));if(a)ph=a.time/a.getClip().duration*Math.PI*2}catch(e){}
 // le buste
 const bu=(A.buste||0)*k;tourne685(B.Spine,R,AX685.x,bu*.35);tourne685(B.Spine01,R,AX685.x,bu*.35);tourne685(B.Spine02,R,AX685.x,bu*.3);
 // la tête, et le regard qui balaie
 tourne685(B.neck||B.Head,R,AX685.x,(A.tete||0)*k*.5);tourne685(B.Head,R,AX685.x,(A.tete||0)*k*.5);
 if(A.balaie)tourne685(B.Head,R,AX685.y,Math.sin(t*2*Math.PI/(A.bp||3))*A.balaie*k);
 // le roulis des hanches au rythme du pas (le pirate chaloupe)
 if(A.roulis&&marche)tourne685(B.Hips,R,AX685.z,Math.sin(ph)*A.roulis);
 // jambes écartées
 if(A.ecart){tourne685(B.LeftUpLeg,R,AX685.z,A.ecart*k);tourne685(B.RightUpLeg,R,AX685.z,-A.ecart*k)}
 // genoux fléchis : cuisse en avant, genou plié, pied à plat ; le corps descend d'autant
 if(A.genou){const g=A.genou*k;['Left','Right'].forEach(s=>{tourne685(B[s+'UpLeg'],R,AX685.x,-g);tourne685(B[s+'Leg'],R,AX685.x,g*2);tourne685(B[s+'Foot'],R,AX685.x,-g)});
  if(!o.lj685&&B.LeftUpLeg&&B.LeftLeg&&B.LeftFoot){const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();B.LeftUpLeg.getWorldPosition(a);B.LeftLeg.getWorldPosition(b);B.LeftFoot.getWorldPosition(c);o.lj685=(a.distanceTo(b)+b.distanceTo(c))/2}
  const L=o.lj685||.45;o.root.position.y-=2*L*(1-Math.cos(g))}
 if(A.rebond&&marche)o.root.position.y-=Math.abs(Math.sin(ph))*A.rebond}
function prend685(o,I){if(!o||!o.mx||o.mx.u685)return;const mx=o.mx,u0=mx.update;mx.u685=1;o.all685=archetype685(o,I);
 mx.update=function(dt){const r=u0.apply(this,arguments);try{if(INC===I)applique685(o,I)}catch(e){}return r}}
setInterval(()=>{try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.h)return;[I.h].concat(I.cps||[],I.CH||[],I.qui?[I.qui]:[]).forEach(o=>{prend685(o,I);
  // Tab : celui qu'on joue garde sa démarche ; l'archétype se relit si le personnage change de mains
  if(o&&o.mx&&o.mx.u685&&o.a685k!==o.d){o.a685k=o.d;o.all685=archetype685(o,I)}})}catch(e){}},500);
