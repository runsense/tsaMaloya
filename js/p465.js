// ===== p465 : un camp marron se cache. ✅ Les camps des Hauts étaient établis en forêt, sur des îlets ou des replats difficiles
// d'accès, loin des sentiers ; ✅ les détachements les découvraient souvent à la fumée ou aux cultures. Dans la vue du camp
// (incarnation), un camp marron n'est donc plus une grande clairière nue : la terre battue se resserre et se couvre de feuilles,
// une couronne de grands arbres penche ses branches au-dessus des cases, un sous-bois de fougères et de songes ferme le tour,
// et la fumée du foyer reste basse et pâle (🎮 : on cuisine tôt le matin et à la nuit). Les camps des colons ne changent pas. =====
{const c0=vpCamp152;vpCamp152=function(V){const r=c0.apply(this,arguments);try{if(!S||S.voieC)return r;cache465(V)}catch(e){console.warn('p465',e)}return r}}
function cache465(V){const sc=V.sc,h=V.h,cx=0,cz=-30;let sd=31;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};const G=new THREE.Group();G.name='cache465';
 // la terre battue : plus petite, couverte de feuilles mortes
 sc.traverse(o=>{if(o.isMesh&&o.geometry&&o.geometry.type==='RingGeometry'&&o.geometry.parameters&&o.geometry.parameters.outerRadius===9.5){o.scale.set(.72,1,.72);o.position.x=cx*(1-.72);o.position.z=cz*(1-.72);try{o.material.color.setHex(0x6e5e3e)}catch(e){}}});
 {const g=new THREE.CircleGeometry(12,40).rotateX(-Math.PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,h(p.getX(i)+cx,p.getZ(i)+cz)+.04);g.computeVertexNormals();
  const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#4a4a2a';x.fillRect(0,0,256,256);for(let i=0;i<1400;i++){x.fillStyle=['#6a5a32','#5a4a2a','#3e4a26','#7a6a3a','#2e3a1e'][i%5];x.save();x.translate(R()*256,R()*256);x.rotate(R()*6.3);x.fillRect(-4,-1.5,8,3);x.restore()}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(5,5);const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({map:t,transparent:true,opacity:.85,polygonOffset:true,polygonOffsetFactor:-1}));m.position.set(cx,0,cz);m.renderOrder=0;
  // seulement l'anneau entre la terre battue et le sous-bois
  m.material.onBeforeCompile=s=>{};G.add(m)}
 // une couronne de grands arbres qui se penchent sur le camp
 const tr=new THREE.MeshLambertMaterial({color:0x3a2a1e}),fe=[0x2e4a26,0x365a2c,0x284020,0x3e5e30].map(c=>new THREE.MeshLambertMaterial({color:c,flatShading:true}));
 for(let k=0;k<11;k++){const a=k/11*6.283+R()*.3,rr=10.5+R()*3,x=cx+Math.cos(a)*rr,z=cz+Math.sin(a)*rr,H=7+R()*4,y0=h(x,z);const ti=new THREE.Group();
  const t=new THREE.Mesh(new THREE.CylinderGeometry(.28,.5,H,7),tr);t.position.y=H/2;ti.add(t);
  // la ramure penche vers le centre
  const ix=-Math.cos(a),iz=-Math.sin(a);for(let j=0;j<6;j++){const d=1.5+R()*4.5,f=new THREE.Mesh(new THREE.IcosahedronGeometry(2+R()*1.6,1),fe[(k+j)%4]);f.scale.y=.55;f.position.set(ix*d+(R()-.5)*2.5,H-.6+R()*1.4-d*.12,iz*d+(R()-.5)*2.5);ti.add(f)}
  ti.position.set(x,y0,z);G.add(ti)}
 // le sous-bois : fougères arborescentes et songes en cercle, avec deux passages étroits
 const fo=new THREE.MeshLambertMaterial({color:0x4a7a34,side:THREE.DoubleSide}),so=new THREE.MeshLambertMaterial({color:0x3e6a2e,side:THREE.DoubleSide});
 for(let k=0;k<70;k++){const a=R()*6.283;if(Math.abs(Math.sin(a*1))>.96)continue;// deux passages, au nord et au sud
  const rr=8.8+R()*3.2,x=cx+Math.cos(a)*rr,z=cz+Math.sin(a)*rr,g=new THREE.Group(),y0=h(x,z);
  if(R()<.35){const t=new THREE.Mesh(new THREE.CylinderGeometry(.08,.12,1.8+R()*1.2,5),tr);t.position.y=.9;g.add(t);for(let j=0;j<8;j++){const l=new THREE.Mesh(new THREE.PlaneGeometry(.35,1.6),fo);l.position.y=2.1;l.rotation.set(-1+R()*.4,j*.78,0);l.translateY(.6);g.add(l)}}
  else for(let j=0;j<5;j++){const l=new THREE.Mesh(new THREE.CircleGeometry(.35+R()*.25,8),so);l.scale.y=1.3;l.position.set((R()-.5)*.8,.4+R()*.6,(R()-.5)*.8);l.rotation.set(-1.1+R()*.6,R()*6.3,0);g.add(l)}
  g.position.set(x,y0,z);G.add(g)}
 sc.add(G);
 // la fumée reste basse et pâle
 try{if(typeof CAMP152!=='undefined'&&CAMP152.feu){CAMP152.feu.scale.multiplyScalar(.75)}sc.traverse(o=>{if(o.isSprite&&o.material&&o.material.color&&o.material.color.getHex()===0x9a9690){o.material.opacity=.16;o.userData.bas465=1}})}catch(e){}}
