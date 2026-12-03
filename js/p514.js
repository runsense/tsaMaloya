// ===== p514 : les camps des cavernes se voient. Dans l'Est, le Sud-Est et le Sud, les grosses pluies tombent des semaines par saison :
// la boue rend les cases de paille intenables, on vit sous la roche. Devant l'abri : un petit champ cultivé (songes, maïs, patates),
// une table de pierre dehors, le foyer, le séchoir. On en croise le long du sentier dans les incarnations de ces régions, et un peu
// partout dans les remparts ailleurs. ✅ Abris sous roche et cavernes occupés par les marrons : fouilles du Sud (caverne de Cotte,
// des Lataniers, Lépinay — Saint-Joseph). 🎮 La disposition de chaque camp est reconstituée. =====
function caverne514(I,x,z,ang){const g=new THREE.Group();let y=I.hAt(x,z);/* v556 : posé sur le point le plus bas de son emprise, sinon le devant flottait sur la pente */for(let a=0;a<6.28;a+=.785)y=Math.min(y,I.hAt(x+Math.cos(a)*5,z+Math.sin(a)*5));g.position.set(x,y,z);g.rotation.y=ang;
 let rt=null;try{if(typeof tx125==='function'&&TEX125.rock_ground)rt=tx125('rock_ground',2)}catch(e){}
 const roc=new THREE.MeshLambertMaterial({color:0x6a625a,map:rt}),noir=new THREE.MeshBasicMaterial({color:0x0c0a08}),terre=new THREE.MeshLambertMaterial({color:0x5a3e26}),pierre=new THREE.MeshLambertMaterial({color:0x8a8278,map:rt});
 // le rocher et sa bouche
 const R=new THREE.Mesh(new THREE.DodecahedronGeometry(1,1),roc);R.scale.set(9,6,6);R.position.set(0,2.2,-4.5);g.add(R);
 const R2=new THREE.Mesh(new THREE.DodecahedronGeometry(1,0),roc);R2.scale.set(5,4,4);R2.position.set(5,1.4,-3);R2.rotation.y=.6;g.add(R2);
 const bouche=new THREE.Mesh(new THREE.CircleGeometry(1.9,20,0,Math.PI),noir);bouche.position.set(0,.05,1.38);g.add(bouche);const bouche2=new THREE.Mesh(new THREE.BoxGeometry(3.6,1.9,3),noir);bouche2.position.set(0,.95,0);g.add(bouche2);
 // le foyer et sa lueur
 for(let k=0;k<6;k++){const a=k/6*6.283,s=new THREE.Mesh(new THREE.DodecahedronGeometry(.18,0),pierre);s.position.set(1.6+Math.cos(a)*.45,.1,3.2+Math.sin(a)*.45);g.add(s)}
 const br=new THREE.Mesh(new THREE.SphereGeometry(.25,8,6),new THREE.MeshBasicMaterial({color:0xff7a20}));br.scale.y=.4;br.position.set(1.6,.1,3.2);g.add(br);/* pas de lumière ponctuelle (trop lourde) : un halo peint */{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,170,80,.9)');gr.addColorStop(1,'rgba(255,120,40,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));sp.scale.set(2.4,2.4,1);sp.position.set(1.6,.5,3.2);g.add(sp)}
 // la table de pierre dehors : une dalle sur deux blocs, et des pierres pour s'asseoir
 const dal=new THREE.Mesh(new THREE.BoxGeometry(1.7,.16,.95),pierre);dal.position.set(-2.4,.62,3);dal.rotation.y=.15;g.add(dal);[-.6,.6].forEach(o=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.3,.55,.7),pierre);b.position.set(-2.4+o,.27,3);b.rotation.y=.15;g.add(b)});
 [[-3.7,3.1],[-1.1,3.3],[-2.4,4.2]].forEach(([a,b])=>{const s=new THREE.Mesh(new THREE.DodecahedronGeometry(.28,0),pierre);s.scale.y=.7;s.position.set(a,.18,b);g.add(s)});
 const cal=new THREE.Mesh(new THREE.SphereGeometry(.14,8,6),new THREE.MeshLambertMaterial({color:0x8a6a3a}));cal.position.set(-2.1,.8,3);g.add(cal);
 // le séchoir (gaulettes)
 [-1,1].forEach(o=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,1.6,5),terre);p.position.set(4+o*.8,.8,1.5);g.add(p)});const tr=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,1.8,5),terre);tr.rotation.z=Math.PI/2;tr.position.set(4,1.55,1.5);g.add(tr);
 // le petit champ devant : une terre sombre en sillons, des rangs de songes et de maïs
 const ch=new THREE.Mesh(new THREE.PlaneGeometry(7,5),terre);ch.rotation.x=-Math.PI/2;ch.position.set(0,.04,8.2);g.add(ch);
 // les rangs : des touffes peintes en instances (un seul appel de dessin par sorte), comme l'herbe des incarnations
 const sil=new THREE.Mesh(new THREE.BoxGeometry(6.6,.12,4.2),new THREE.MeshLambertMaterial({color:0x4a3220}));sil.position.set(0,.06,8.2);sil.scale.set(1,1,1);g.add(sil);
 try{const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),S=new THREE.Vector3(),P=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0);
  const mk=(k,col,n,h,w,rows)=>{const im=new THREE.InstancedMesh(CROIX506,mat506(k,col),n);let c=0;rows.forEach(z0=>{for(let x0=-3;x0<=3&&c<n;x0+=.85){M.compose(P.set(x0,.05,z0),Q.setFromAxisAngle(Y,(x0*7+z0)%3),S.set(w,h,w));im.setMatrixAt(c++,M)}});im.count=c;g.add(im)};
  mk('fougere',[0x3e7a2e,0x4e8a3a,0x2e5a22],20,.7,1.1,[6.4,7.6]);mk('herbe',[0x7a9a3a,0x8aaa4a,0x5a7a2a],20,1.5,.7,[8.8,10])}catch(e){}
 g.userData.cav514=1;I.S3.add(g);return g}
setInterval(()=>{try{const I=typeof INC!=='undefined'&&INC;if(!I||!I.S3||!I.P||!I.hAt||I.cav514)return;I.cav514=1;
 const R=typeof region337==='function'&&I.C?region337(I.C):{n:'mi'};const r0=(I.C&&I.C.route&&I.C.route[0])||[55.5,-21.1],cilaos=Math.hypot(r0[0]-55.47,r0[1]+21.14)<.07;/* Cilaos : les abris sous roche de la Vallée secrète, de l'Îlet à Cordes */const pluie=R.n==='est'||R.n==='sud'||cilaos||(I.C&&I.C.b1>2.3);
 const colon=/colon|maître|gouverneur|habitant|milicien|Desbassayns|Mussard/i.test(((I.C&&I.C.heros&&I.C.heros.m)||'')+' '+(I.E&&I.E.n||''));
 /* v556 : pas d'abri de marrons sur une habitation, en ville, ni chez les colons, les pirates ou le député */if(colon||(I.C&&(I.C.ville||/maitresse|depute|gouverneur|chasseur|pirate|colon/.test(I.C.role405||''))))return;
 const n=pluie?3:1,N=I.N;for(let k=0;k<n;k++){const i=Math.floor(N*(.25+k*.25+(pluie?0:.2))),p=I.P[Math.min(N-2,i)],q=I.P[Math.min(N-1,i+2)];const tx=q[0]-p[0],tz=q[1]-p[1],L=Math.hypot(tx,tz)||1;const side=k%2?1:-1,nx=-tz/L*side,nz=tx/L*side;
  const x=p[0]+nx*22,z=p[1]+nz*22;caverne514(I,x,z,Math.atan2(-nx,-nz))}
 if(pluie&&typeof incMsg287==='function'&&!colon)setTimeout(()=>{try{if(INC===I)incMsg287('Ici, la pluie tombe des semaines entières : les camps vivent sous la roche, un petit champ devant.')}catch(e){}},9000)}catch(e){console.warn('p514',e)}},1000);
