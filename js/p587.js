// ===== p587 : les notables se font porter — palanquin et manchy =====
// ✅ Faute de routes carrossables, l'élite coloniale de Bourbon se déplace portée par des esclaves : chaise à porteurs, palanquin,
// « manchy » (hamac ou siège suspendu à une perche). L'inventaire de Mme Desbassayns mentionne deux palanquins et une chaise à porteurs.
// L'usage se répand avec le café (années 1715-1730) et dure après l'abolition : après 1848, les porteurs sont des travailleurs libres
// ou engagés, payés, jusqu'aux routes et aux voitures du début du XXᵉ siècle.
// En incarnation d'un colon, d'une maîtresse d'habitation ou d'un gouverneur (de 1715 à 1910), hors de la maison et du jardin,
// le personnage est porté en manchy par deux porteurs ; il descend à pied près de la maison. M : descendre / remonter.
function porte587(I){if(!I||!I.C||!I.h)return false;const an=annee532(I.C)||0;if(an<1715||an>1910)return false;let r='';try{r=role405(I)}catch(e){}
 const n=((I.C.heros&&I.C.heros.n)||'')+' '+((I.C.heros&&I.C.heros.m)||'');if(/habitant|avant La Bourdonnais/i.test(n))return false;return r==='gouverneur'||/Desbassayns|maîtresse|gouverneur|La Bourdonnais|colone/i.test(n)}// v583 : plus le simple habitant (un petit colon de 1721 ne se fait pas porter)
function manchy587(I){const an=annee532(I.C)||1800,g=new THREE.Group(),bois=new THREE.MeshLambertMaterial({color:0x5a3a22}),toile=new THREE.MeshLambertMaterial({color:0xe8dcc0,side:THREE.DoubleSide});
 const perche=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,4.2,6),bois);perche.rotation.x=Math.PI/2;perche.position.y=1.55;g.add(perche);
 // v583 : le siège pend sous la perche, bas : le passager a la tête sous la perche, le dais est au-dessus, porté par deux montants
 const siege=new THREE.Mesh(new THREE.BoxGeometry(.7,.08,.8),bois);siege.position.y=.5;g.add(siege);
 for(const s of [-1,1]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,1.05,4),bois);c.position.set(0,1.03,s*.38);g.add(c);const m=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.6,5),bois);m.position.set(0,1.85,s*.6);g.add(m)}
 const dais=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.5),toile);dais.rotation.x=-Math.PI/2;dais.position.y=2.15;g.add(dais);
 I.S3.add(g);const m=an>=1848?'indien':'jeune_pagne';const P=[];for(const s of [-1,1]){const o={m,x:0,z:0,ang:0,clip:'marche',s};try{sc581Pose(I,o)}catch(e){}P.push(o)}return {g,P,libre:an>=1848}}
addEventListener('keydown',e=>{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.M587||I.pause||(e.key||'').toLowerCase()!=='m'||e.repeat)return;I.M587.pied=!I.M587.pied;try{incMsg287(I.M587.pied?'Vous descendez du manchy et marchez.':'Vos porteurs vous reprennent sur le manchy.')}catch(x){}},true);
{const c0=incClip287;incClip287=function(o,c){try{const I=INC;if(I&&o===I.h&&I.M587&&I.M587.on&&/marche|course|repos|grimper/.test(c))c='assis'}catch(e){}return c0.call(this,o,c)}}
{const b0=incBoucle287;incBoucle287=function(){const I=typeof INC!=='undefined'?INC:null;const r=b0.apply(this,arguments);try{if(!I||INC!==I||!I.h||!I.S3)return r;
  if(I.M587===undefined){I.M587=porte587(I)?Object.assign(manchy587(I),{on:0,pied:0}):null;if(I.M587)setTimeout(()=>{try{incMsg287((I.M587.libre?'Deux porteurs payés':'Deux esclaves porteurs')+' vous portent en manchy hors de la maison. M : descendre ou remonter.')}catch(e){}},2500)}
  const Mc=I.M587;if(!Mc)return r;const h=I.h;
  // près de la maison et du jardin, on marche
  const mai=I.S3.children.find(o=>o.userData&&o.userData.maison532);const pres=mai&&Math.hypot(h.x-mai.position.x,h.z-mai.position.z)<22;
  const on=!Mc.pied&&!pres;if(on!==!!Mc.on){Mc.on=on;try{h.clip='';incClip287(h,'repos_debout')}catch(e){}}
  Mc.g.visible=on;const a=h.ang||0,fx=Math.sin(a),fz=Math.cos(a),y=I.hAt(h.x,h.z);
  {const ch=h.root&&h.root.children[0];if(ch){if(ch.userData.y587===undefined)ch.userData.y587=ch.position.y;ch.position.y=ch.userData.y587+(on?.1/(h.root.scale.y||1):0)}}if(on){Mc.g.position.set(h.x,y,h.z);Mc.g.rotation.y=a}
  const bouge=I.keys&&(I.keys.z||I.keys.w||I.keys.s||I.keys.q||I.keys.d||I.keys.a);
  Mc.P.forEach(o=>{if(!o.root)return;o.root.visible=on;if(!on)return;const x=h.x+fx*1.9*o.s,z=h.z+fz*1.9*o.s;o.root.position.set(x,I.hAt(x,z),z);o.root.rotation.y=a;sc581Clip(o,bouge?'marche':'repos_debout');if(o.mx)o.mx.update(.016)});
 }catch(e){console.warn('p587',e)}return r}}
