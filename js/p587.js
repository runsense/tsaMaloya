// ===== p587 : les notables se font porter — palanquin et manchy =====
// ✅ Faute de routes carrossables, l'élite coloniale de Bourbon se déplace portée par des esclaves : chaise à porteurs, palanquin,
// « manchy » (hamac ou siège suspendu à une perche). L'inventaire de Mme Desbassayns mentionne deux palanquins et une chaise à porteurs.
// L'usage se répand avec le café (années 1715-1730) et dure après l'abolition : après 1848, les porteurs sont des travailleurs libres
// ou engagés, payés, jusqu'aux routes et aux voitures du début du XXᵉ siècle.
// En incarnation d'un colon, d'une maîtresse d'habitation ou d'un gouverneur (de 1715 à 1910), hors de la maison et du jardin,
// le personnage est porté en manchy par deux porteurs ; il descend à pied près de la maison. M : descendre / remonter.
function porte587(I){if(!I||!I.C||!I.h)return false;if(I.man397||I.ch397)return false;/* v645 : le manchy du gouverneur (p397) a déjà ses porteurs et ses touches */const an=annee532(I.C)||0;if(an<1715||an>1910)return false;let r='';try{r=role405(I)}catch(e){}
 const n=((I.C.heros&&I.C.heros.n)||'')+' '+((I.C.heros&&I.C.heros.m)||'');if(/habitant|avant La Bourdonnais/i.test(n))return false;return r==='gouverneur'||/Desbassayns|maîtresse|gouverneur|La Bourdonnais|colone/i.test(n)}// v583 : plus le simple habitant (un petit colon de 1721 ne se fait pas porter)
function manchy587(I){const an=annee532(I.C)||1800,g=new THREE.Group(),bois=new THREE.MeshLambertMaterial({color:0x5a3a22}),toile=new THREE.MeshLambertMaterial({color:0xe8dcc0,side:THREE.DoubleSide});
 const perche=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,4.2,6),bois);perche.rotation.x=Math.PI/2;perche.position.y=1.55;g.add(perche);
 // v583 : le siège pend sous la perche, bas : le passager a la tête sous la perche, le dais est au-dessus, porté par deux montants
 const siege=new THREE.Mesh(new THREE.BoxGeometry(.7,.08,.8),bois);siege.position.y=.5;g.add(siege);
 for(const s of [-1,1]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,1.05,4),bois);c.position.set(0,1.03,s*.38);g.add(c);const m=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.6,5),bois);m.position.set(0,1.85,s*.6);g.add(m)}
 const dais=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.5),toile);dais.rotation.x=-Math.PI/2;dais.position.y=2.15;g.add(dais);
 I.S3.add(g);const m=an>=1848?'indien':'jeune_pagne';const P=[];for(const s of [-1,1]){const o={m,x:0,z:0,ang:0,clip:'marche',s};try{sc581Pose(I,o)}catch(e){}P.push(o)}return {g,P,libre:an>=1848}}
addEventListener('keydown',e=>{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.M587||I.pause||(e.key||'').toLowerCase()!=='m'||e.repeat)return;I.M587.pied=!I.M587.pied;try{incMsg287(I.M587.pied?'Vous descendez du manchy et marchez.':'Vos porteurs vous reprennent sur le manchy.')}catch(x){}},true);
{const c0=incClip287;incClip287=function(o,c){try{const I=INC;if(I&&I.M587&&I.M587.on&&o===(I.M587.qui||I.h)&&/marche|course|repos|grimper/.test(c))c='assis'}catch(e){}return c0.call(this,o,c)}}
{const b0=incBoucle287;incBoucle287=function(){const I=typeof INC!=='undefined'?INC:null;const r=b0.apply(this,arguments);try{if(!I||INC!==I||!I.h||!I.S3)return r;
  if(I.M587===undefined){I.M587=porte587(I)?Object.assign(manchy587(I),{on:0,pied:0}):null;if(I.M587)setTimeout(()=>{try{incMsg287((I.M587.libre?'Deux porteurs payés':'Deux esclaves porteurs')+' vous portent en manchy hors de la maison. M : descendre ou remonter.')}catch(e){}},2500)}
  const Mc=I.M587;if(!Mc)return r;const h=I.h;
  /* v644 (remarques de l'auteur du 11/12) : « les porteurs apparaissent tout d'un coup : ils pourraient attendre derrière » ; « les porteurs marchent sur place et cognent une chaise vide » ; « en changeant de personnage, Madame Desbassayns n'est plus dans la chaise ».
     Le manchy existe toujours : posé à terre, ses porteurs l'attendent ; quand on sort du jardin, ils viennent à vous en marchant ; on y monte ; descendu (M ou près de la maison), il reste posé là où l'on est descendu.
     Il porte toujours la même personne (Mc.qui) : si l'on incarne quelqu'un d'autre, elle reste assise et les porteurs suivent, quelques pas derrière. Les porteurs ne marchent que si le manchy avance vraiment. */
  if(!Mc.qui)Mc.qui=h;const Q=Mc.qui,porteH=Q===h,now=performance.now(),dt=Math.min(.1,(now-(Mc.t644||now))/1000);Mc.t644=now;
  const mai=I.S3.children.find(o=>o.userData&&o.userData.maison532),presQ=mai&&Math.hypot(Q.x-mai.position.x,Q.z-mai.position.z)<22;
  if(!Mc.pos){const a0=Q.ang||0;Mc.pos={x:Q.x-Math.sin(a0)*4.5+Math.cos(a0)*1.6,z:Q.z-Math.cos(a0)*4.5-Math.sin(a0)*1.6,a:a0};try{if(incBloque287(Mc.pos.x,Mc.pos.z)){Mc.pos.x=Q.x-Math.sin(a0)*3;Mc.pos.z=Q.z-Math.cos(a0)*3}}catch(e){}}
  const P0={x:Mc.pos.x,z:Mc.pos.z},vers=(tx,tz,v)=>{const dx=tx-Mc.pos.x,dz=tz-Mc.pos.z,d=Math.hypot(dx,dz);if(d<.05)return d;const k=Math.min(d,v*dt)/d;Mc.pos.x+=dx*k;Mc.pos.z+=dz*k;Mc.pos.a=Math.atan2(dx,dz);return d};
  const want=!Mc.pied&&!presQ;let on=!!Mc.on;
  if(porteH){if(want&&!on){const dd=Math.hypot(h.x-Mc.pos.x,h.z-Mc.pos.z);/* v644 : « les porteurs arrivent bien après, sans dire d'attendre » (l'auteur) — ils accourent, et on le dit */if(!Mc.dit644&&dd>3){Mc.dit644=1;try{incMsg287('Vos porteurs accourent avec le manchy : attendez-les un instant (M : continuer à pied).')}catch(e){}}if(vers(h.x,h.z,dd>5?5.2:3.2)<.7){on=true;Mc.dit644=0}}else if(!want&&on){on=false;Mc.pos={x:h.x,z:h.z,a:h.ang||0}}if(on){Mc.pos.x=h.x;Mc.pos.z=h.z;Mc.pos.a=h.ang||0}}
  else{// la personne portée n'est plus incarnée : le manchy suit, trois pas derrière celui qu'on incarne
   if(!Mc.pied){const a1=h.ang||0,tx=h.x-Math.sin(a1)*3.5,tz=h.z-Math.cos(a1)*3.5;if(Math.hypot(tx-Mc.pos.x,tz-Mc.pos.z)>1.2)vers(tx,tz,2.6);on=true}
   Q.x=Mc.pos.x;Q.z=Mc.pos.z;Q.ang=Mc.pos.a;if(Q.t428){Q.t428.x=Q.t428.tx=Q.x;Q.t428.z=Q.t428.tz=Q.z;Q.t428.ang=Q.ang}if(Q.root){Q.root.position.set(Q.x,I.hAt(Q.x,Q.z),Q.z);Q.root.rotation.y=Q.ang}}
  if(on!==!!Mc.on){Mc.on=on;try{Q.clip='';incClip287(Q,on?'assis':'repos_debout')}catch(e){}}
  if(on&&Q.clip!=='assis')try{incClip287(Q,'assis')}catch(e){}
  const a=Mc.pos.a,fx=Math.sin(a),fz=Math.cos(a),y=I.hAt(Mc.pos.x,Mc.pos.z),pose=!on;Mc.g.visible=true;Mc.g.position.set(Mc.pos.x,y-(pose?.34:0),Mc.pos.z);Mc.g.rotation.y=a;
  [h,Q].forEach(o=>{const ch=o.root&&o.root.children[0];if(ch){if(ch.userData.y587===undefined)ch.userData.y587=ch.position.y;ch.position.y=ch.userData.y587+(on&&o===Q?.1/(o.root.scale.y||1):0)}});
  const pas=Math.hypot(Mc.pos.x-P0.x,Mc.pos.z-P0.z),avance=pas>.004;Mc.vite644=dt>0&&pas/dt>4;Mc.av644=avance?now:(Mc.av644||0);const marche=now-Mc.av644<180;
  Mc.P.forEach(o=>{if(!o.root)return;o.root.visible=true;const x=Mc.pos.x+fx*1.9*o.s,z=Mc.pos.z+fz*1.9*o.s;o.root.position.set(x,I.hAt(x,z),z);o.root.rotation.y=pose&&!marche?a+(o.s>0?Math.PI:0)*0:a;sc581Clip(o,marche?(Mc.vite644?'course':'marche'):'repos_debout');if(o.mx)o.mx.update(dt||.016)});
 }catch(e){console.warn('p587',e)}return r}}

// v644 : les modèles qui ont un « look » (masques de vêtements, parures) le gardent en incarnation — Madame Desbassayns en robe sombre
{const b0=incBoucle287;incBoucle287=function(){const I=typeof INC!=='undefined'?INC:null;const r=b0.apply(this,arguments);try{if(!I||!I.h)return r;[I.h].concat(I.cps||[]).forEach(o=>{if(!o||!o.root||o.look644)return;const m=(o.d&&o.d.m)||o.m||'';const k=/conte_desbassayns/.test(m)?'desbassyns':null;/* v644 : le maquillage de la colone pour Madame Desbassayns (robe sombre, teint clair) par le shader donnait une robe tachetée : retiré, une texture repeinte est à faire */if(!k)return;o.look644=1;try{look634(o.root,k)}catch(e){}})}catch(e){}return r}}

