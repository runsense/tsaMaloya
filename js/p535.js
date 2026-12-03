// ===== p535 : la tâche du moment a un lieu, et l'écran montre où aller. Avant, « Visiter les champs » se faisait en appuyant sur T
// n'importe où, et rien n'indiquait le chemin. Maintenant :
//  · chaque tâche sans lieu propre est posée sur le chemin de l'incarnation (champs, magasin, quai…) ; un repère ✦ doré s'y dresse ;
//  · en haut de l'écran, une flèche tourne vers le repère avec la distance (« ✦ Visiter les champs · 120 m ↗ ») ;
//  · la petite carte marque le lieu de la tâche (✦ orange) ;
//  · T ne marche qu'une fois sur place (moins de 9 m) ; sinon le jeu dit où aller.
// Les tâches « sur le terrain » (eau, bois, chasse) gardent leur règle : on les fait en agissant, n'importe où. 🎮 =====
function lieu535(I,t,ci){if(!I||!I.P||I.P.length<3||!t||t.c)return null;I.l535=I.l535||{};const k=I.jour405+':'+ci;if(I.l535[k])return I.l535[k];
 const N=I.P.length,f=.18+(((ci*37+I.jour405*11)%10)/10)*.64,p=I.P[Math.min(N-1,Math.floor(N*f))];return I.l535[k]={x:p[0],z:p[1]}}
function mark535(I,L){if(!I.S3)return;if(!I.m535){const g=new THREE.Group();const r=new THREE.Mesh(new THREE.RingGeometry(1.1,1.5,32),new THREE.MeshBasicMaterial({color:0xffc94a,transparent:true,opacity:.75,side:THREE.DoubleSide,depthWrite:false}));r.rotation.x=-Math.PI/2;r.position.y=.08;g.add(r);
  const c=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,7,8,1,true),new THREE.MeshBasicMaterial({color:0xffd970,transparent:true,opacity:.35,depthWrite:false}));c.position.y=3.5;g.add(c);g.userData.r=r;I.S3.add(g);I.m535=g}
 const g=I.m535;g.visible=!!L;if(L){g.position.set(L.x,I.hAt(L.x,L.z),L.z);g.userData.r.scale.setScalar(1+.12*Math.sin(performance.now()/300))}}
function fleche535(I,t,L){let d=document.getElementById('dir535');if(!d){d=document.createElement('div');d.id='dir535';d.style.cssText='position:absolute;left:50%;top:60px;transform:translateX(-50%);color:#ffe2a0;font:14px Georgia,serif;text-shadow:0 1px 3px #000;background:rgba(20,16,10,.55);padding:4px 12px;border-radius:14px;pointer-events:none;z-index:4;white-space:nowrap';(I.el||document.body).appendChild(d)}
 if(!t||!L){d.style.display='none';return}d.style.display='';const dx=L.x-I.h.x,dz=L.z-I.h.z,dist=Math.hypot(dx,dz)*(I.sc?1:1);
 const ang=Math.atan2(dx,dz)-(I.h.ang||0);const a=((ang*180/Math.PI)%360+540)%360-180;const fl=dist<9?'✔ vous y êtes — T':'<span style="display:inline-block;transform:rotate('+(-a).toFixed(0)+'deg)">⬆</span>';
 d.innerHTML='✦ '+t.t+' · '+(dist<9?'':Math.round(dist)+' m ')+fl}
setInterval(()=>{try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.C||!I.h||I.hr405==null||I.duel){const d=document.getElementById('dir535');if(d)d.style.display='none';return}
 const [t,ci,maint]=courante405(I);const L=maint?lieu535(I,t,ci):null;mark535(I,L);fleche535(I,maint?t:null,L);I.cur535=L}catch(e){}},150);
// T : seulement sur place
{const f0=faire405;faire405=function(){try{const I=INC;if(I&&I.st&&!I.pause){const [t,ci,maint]=courante405(I);const L=maint?lieu535(I,t,ci):null;if(L){const d=Math.hypot(L.x-I.h.x,L.z-I.h.z);if(d>9){incMsg287('« '+t.t+' » : allez jusqu’au repère ✦ ('+Math.round(d)+' m), suivez la flèche en haut de l’écran.');return}}}}catch(e){}return f0.apply(this,arguments)}}
// la petite carte : le lieu de la tâche
{const c0=incCarteMaj287;incCarteMaj287=function(){const r=c0.apply(this,arguments);try{const I=INC,m=I&&I.minimap,L=I&&I.cur535;if(!m||!L||!I.o0)return r;const g=m.g,a=m.ox+(I.o0[0]+L.x/I.sc-m.ax)*m.k,b=m.oz+(I.o0[1]+L.z/I.sc-m.az)*m.k;g.save();g.fillStyle='#ff9a3a';g.font='bold 14px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('✦',a,b);g.restore()}catch(e){}return r}}
try{Object.assign(window.TR363=window.TR363||{},{'✔ vous y êtes — T':'✔ you are there — T'})}catch(e){}
// la pierre levée des ancêtres (p472) n'appartient qu'aux incarnations marronnes : pas sur l'habitation de Madame Desbassayns, ni en ville,
// ni chez les colons, pirates, gouverneurs ou députés (v562)
{const l0=lieu472;lieu472=function(I){try{const C=I&&I.C;if(C&&!I.lieu472&&(C.ville||/maitresse|depute|gouverneur|chasseur|pirate|colon|corsaire/.test(C.role405||'')||/^(p7_colon|jeune_colon|colone|gouverneur|depute1960|pirate1720|milicien|pretre)$/.test((C.heros&&C.heros.m)||''))){I.lieu472={x:1e9,z:1e9,g:null,fait:1};I.msg472=1;return}}catch(e){}return l0.apply(this,arguments)}}
