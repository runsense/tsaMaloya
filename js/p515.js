// ===== p515 : l'île verte. Les Hauts sont verts ; l'Est et tout le Sud-Est ruissellent de verdure — trop, même : sans sentier taillé,
// on ne passe pas. Seul l'Ouest, sous le vent, garde sa savane sèche. Et les premiers sentiers des marrons, ce sont les lits de
// ravine que les crues des tempêtes ont déblayés : des couloirs de galets et de cailloux roulés au milieu de la forêt.
//  · le sol des incarnations : une terre de mousse et d'herbe peinte (au lieu des feuilles sèches) partout sauf à l'Ouest ;
//  · la végétation : deux fois plus dense à l'Est et au Sud, une fois et demie dans les Hauts ;
//  · le sentier : dans ces régions, un lit de ravine de galets, comme un passage laissé par l'eau. =====
function herbe515(){if(TEX125.herbe515)return 'herbe515';const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');let s=7;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};
 x.fillStyle='#4a6a30';x.fillRect(0,0,512,512);
 for(let i=0;i<900;i++){const X=r()*512,Y=r()*512,R=6+r()*34;x.globalAlpha=.12+r()*.18;x.fillStyle=['#5a7e36','#3e5e28','#6a8e40','#4e6a2c','#2e4a20','#76944a'][Math.floor(r()*6)];x.beginPath();x.ellipse(X,Y,R,R*(.5+r()*.5),r()*3,0,7);x.fill()}
 x.globalAlpha=.55;for(let i=0;i<5200;i++){const X=r()*512,Y=r()*512,h=4+r()*9;x.strokeStyle=['#7aa04a','#5e8a38','#8ab25a','#3e6a2a'][Math.floor(r()*4)];x.lineWidth=1+r();x.beginPath();x.moveTo(X,Y);x.lineTo(X+(r()-.5)*4,Y-h);x.stroke()}
 x.globalAlpha=.35;for(let i=0;i<140;i++){const X=r()*512,Y=r()*512;x.fillStyle=['#6a5034','#4a3a26','#8a7a5a'][Math.floor(r()*3)];x.beginPath();x.ellipse(X,Y,2+r()*5,1+r()*3,r()*3,0,7);x.fill()}
 x.globalAlpha=1;TEX125.herbe515=c.toDataURL('image/jpeg',.88);return 'herbe515'}
function region515(I){try{const R=typeof region337==='function'&&I.C?region337(I.C):{n:'mi'};const r0=(I.C&&I.C.route&&I.C.route[0])||[55.5,-21.1],cil=Math.hypot(r0[0]-55.47,r0[1]+21.14)<.07;return {n:R.n,vert:R.n!=='ouest',lux:R.n==='est'||R.n==='sud'||cil}}catch(e){return {n:'mi',vert:true,lux:false}}}
{const o=incOuvrir287;incOuvrir287=function(){const r=o.apply(this,arguments);try{const I=INC;if(!I||!I.S3||typeof tx125!=='function')return r;const G=region515(I);
  I.dens506=G.lux?2:G.vert?1.5:1;
  if(G.vert){const k=herbe515();I.S3.traverse(m=>{if(!m.isMesh||!m.material||!m.geometry||m.geometry.type!=='PlaneGeometry'||!m.material.vertexColors)return;if(m.material.map&&m.material.map.userData&&m.material.map.userData.k)return;/* v632 : le sol vrai (litière, mousse, fougères) a déjà sa texture : plus d'herbe peinte */const p=m.geometry.parameters||{};if((p.width||0)<20)return;
    const t=new THREE.TextureLoader().load(TEX125[k]);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set((p.width||100)/11,(p.height||100)/11);t.rotation=.37/* v550 : moins répétitif */;m.material.map=t;m.material.color.setRGB(1.1,1.12,1.02);m.material.needsUpdate=true})}
  // le lit de ravine qui sert de sentier
  const route515=I.k==='table427'&&/car courant/i.test((I.C&&I.C.t)||'');/* v550 : pas de lit de galets sous la partie de cartes ; sur la route de Cilaos, une vraie route goudronnée */
  const riv515=!route515&&I.riv&&I.riv.length>2;/* v555 : quand une vraie rivière coule le long du chemin, pas de lit de galets par-dessus l'eau */
  if(((G.vert&&I.k!=='table427'&&!riv515)||route515)&&I.P&&I.P.length>3){const P=I.P,N=P.length,pos=[],uv=[],idx=[];let acc=0;for(let i=0;i<N;i++){const p=P[i],q=P[Math.min(N-1,i+1)],a=P[Math.max(0,i-1)];let tx=q[0]-a[0],tz=q[1]-a[1];const L=Math.hypot(tx,tz)||1;tx/=L;tz/=L;
     const w=1.1+.5*Math.sin(i*.37)+.3*Math.sin(i*1.3);if(i)acc+=Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1]);/* v544 : cinq points en travers, chacun posé sur le sol (avant : deux bords seulement, la bande passait au-dessus du creux et cachait les pieds) */for(const sd of [-1,-.5,0,.5,1]){const x=p[0]-tz*w*sd,z=p[1]+tx*w*sd;pos.push(x,I.hAt(x,z)+.02,z);uv.push((sd+1)/2,acc/2.2)}
     if(i<N-1){const b=i*5;for(let k=0;k<4;k++)idx.push(b+k,b+k+1,b+k+5,b+k+1,b+k+6,b+k+5)}}
   /* v651 : à la table de cartes, la route s'écarte de la natte dès sa création (avant : posée puis trouée) */if(route515&&typeof pos427==='function'){const [tx,tz]=pos427(P),loin=q=>Math.hypot(pos[q*3]-tx,pos[q*3+2]-tz)>2.6,K=[];for(let t=0;t<idx.length;t+=3)if(loin(idx[t])&&loin(idx[t+1])&&loin(idx[t+2]))K.push(idx[t],idx[t+1],idx[t+2]);idx.length=0;K.forEach(v=>idx.push(v))}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
   const t=route515?null:new THREE.TextureLoader().load(TEX125.ganges_river_pebbles);if(t){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,1)}
   const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({map:t,color:route515?0x3e3e40:0x9a9488,polygonOffset:true,polygonOffsetFactor:-2,side:THREE.DoubleSide}));m.renderOrder=1;m.userData.lit515=1;I.S3.add(m)}
  if(G.lux&&typeof incMsg287==='function')setTimeout(()=>{try{if(INC===I)incMsg287('La forêt est fermée : on suit le lit de la ravine, que les crues ont déblayé.')}catch(e){}},4000)}catch(e){console.warn('p515',e)}return r}}
