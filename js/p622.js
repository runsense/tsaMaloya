// ===== p622 : le terrain des épopées (missions des Hauts) ressemble aux Hauts =====
// « pour les terrains, s'il est possible de les décorer en style réunionnais… qu'ils servent de modèle pour mieux décorer le terrain
// d'épopée ». Les deux terrains de la communauté Meshy (la montagne, les collines à la rivière) montrent ce qui manquait : du relief,
// de la roche à nu, une forêt dense, une rivière avec ses galets, un sol qui n'est pas d'une seule couleur.
// Avant : un carré de sable entouré d'une plaine verte toute plate. Maintenant, autour du terrain de jeu (et jamais dessus) :
//  · le relief : derrière, le rempart monte haut, raide, avec la roche de basalte à nu ; sur les côtés, des mornes ; devant (côté
//    caméra), des pentes douces qui ne cachent rien ;
//  · la ravine, devant : un lit creusé, l'eau, les galets ;
//  · la forêt des Hauts : tamarins des Hauts, fanjans, bois de couleurs, et plus haut les branles et les ambavilles ;
//  · des blocs de basalte, à moitié enterrés ; la brume accrochée au rempart (le jour) ;
//  · sur le terrain, le sol varie : terre battue, herbe rase, mousse, feuilles, quelques galets et touffes d'herbe (petits, ils ne
//    cachent personne : seuls les buissons et les cannes cachent).
// ✅ Le tamarin des Hauts (Acacia heterophylla), le fanjan (fougère arborescente), les branles et l'ambaville sont bien la
// végétation des Hauts de La Réunion (forêts de montagne de 1 100 à 2 000 m). 🎮 La disposition est inventée.
const HAUTS622=D=>{const s=((D&&D.lieu)||'')+' '+((D&&D.n)||'');return !!D&&D.th!=='lave'&&!/Inde|Madras|Yémen|Maurice|Mozambique|Port-Louis|tunnel|grotte|habitation des Bas|Saint-Paul|Saint-Pierre/i.test(s)&&/Hauts|Salazie|Bras de la Plaine|Piton|Mafate|Dimitile|Cimendef|Cilaos|col |sentier|ravine|rempart/i.test(s)};
{const i0=infil537;infil537=function(src,k,fin){const C=i0.apply(this,arguments);try{if(C&&C.SC&&C.D&&C.MP&&HAUTS622(C.D))deco622(C)}catch(e){console.warn('p622',e)}return C}}
function deco622(C){const SC=C.SC,D=C.D,MP=C.MP,T=(typeof INF537!=='undefined'&&INF537.T)||2.4,RW=MP[0].length,RH=MP.length,W2=RW*T/2,H2=RH*T/2,nuit=!!D.nuit;
 let sd=622+RW*7+RH*13;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 const G=new THREE.Group();G.name='deco622';SC.add(G);const I={n:0,arbres:0,roches:0,touffes:0};C.deco622=I;
 // ---- l'ancien dehors (p441 : des collines en calottes de sphère, des arbres posés à plat) laisse la place au relief ----
 const vieux=()=>SC.children.slice().forEach(o=>{if(o===G)return;const ge=o.geometry;if(ge&&ge.type==='SphereGeometry'&&ge.parameters.radius>=20&&ge.parameters.thetaLength<1.5)SC.remove(o);
   else if(o.isInstancedMesh&&o.count===26&&!o.name){const b=new THREE.Box3().setFromObject(o);if(b.max.x-b.min.x>W2*2||b.max.z-b.min.z>H2*2)SC.remove(o)}});
 vieux();[400,1500,4000,9000].forEach(t=>setTimeout(()=>{try{if(INF537.cur===C)vieux()}catch(e){}},t));
 // ---- le relief ----
 const nz=(x,z)=>Math.sin(x*.11+1.3)*Math.cos(z*.09-.4)+.5*Math.sin(x*.27-z*.21)+.25*Math.sin(x*.61+z*.53);
 const dh=(x,z)=>Math.hypot(Math.max(0,Math.abs(x)-W2-1.2),Math.max(0,Math.abs(z)-H2-1.2));
 const zr=x=>H2+9+3*Math.sin(x*.05+.7);// la ravine, devant
 const h0=(x,z)=>{const d=dh(x,z);if(d<=0)return -1.5;const k=z<-H2?1.25:z>H2?.28:.7;// derrière : le rempart ; devant : doux
  let h=.03+Math.pow(d,1.3)*.3*k*Math.min(1,d/5)+nz(x,z)*Math.min(1,d/10)*(z<-H2?3:1.4);
  if(z>H2){const b=Math.exp(-Math.pow((z-zr(x))/3.2,2));h=h*(1-b)+(-.6)*b}// le lit de la ravine
  return Math.max(d<2?.03:-.8,h)};
 const X0=-W2-90,X1=W2+90,Z0=-H2-110,Z1=H2+60,NX=Math.round((X1-X0)/1.8),NZ=Math.round((Z1-Z0)/1.8);
 const g=new THREE.PlaneGeometry(X1-X0,Z1-Z0,NX,NZ).rotateX(-Math.PI/2);g.translate((X0+X1)/2,0,(Z0+Z1)/2);
 const pa=g.attributes.position,col=new Float32Array(pa.count*3),c=new THREE.Color();
 for(let i=0;i<pa.count;i++){const x=pa.getX(i),z=pa.getZ(i),h=h0(x,z);pa.setY(i,h);
  const sl=Math.hypot(h0(x+1,z)-h,h0(x,z+1)-h),n=.5+.5*nz(x*1.7,z*1.7),hu=x*.013+z*.017;
  if(h<-.2&&z>H2)c.setRGB(.24,.22,.18);// galets du lit
  else if(sl>1.05)c.setRGB(.23+.05*n,.22+.04*n,.21+.03*n);// basalte à nu
  else if(h>38)c.setRGB(.30+.06*n,.34+.05*n,.24);// les hauts : branles, mousses
  else if(sl>.55)c.setRGB(.13+.05*n,.21+.06*n,.11);// pente boisée
  else c.setRGB(.17+.07*n+.02*Math.sin(hu*9),.27+.07*n,.12+.03*n);// herbe
  col.set([c.r,c.g,c.b],i*3)}
 g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();
 const rel=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true}));rel.name='relief622';G.add(rel);I.h0=h0;
 // ---- l'eau de la ravine ----
 {const P=[],N=120;for(let k=0;k<=N;k++){const x=X0+(X1-X0)*k/N;P.push(x)}const wg=new THREE.BufferGeometry(),v=[],ix=[];
  P.forEach((x,k)=>{const z=zr(x);v.push(x,-.35,z-1.4,x,-.35,z+1.4);if(k){const a=(k-1)*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}});
  wg.setAttribute('position',new THREE.Float32BufferAttribute(v,3));wg.setIndex(ix);wg.computeVertexNormals();
  const w=new THREE.Mesh(wg,new THREE.MeshLambertMaterial({color:nuit?0x1a3a4a:0x4a8aa0,transparent:true,opacity:.82,side:THREE.DoubleSide}));w.name='ravine622';G.add(w)}
 // ---- les blocs de basalte ----
 {const n=150,R=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),new THREE.MeshLambertMaterial({color:0x4a4744,flatShading:true}),n),m=new THREE.Object3D();let k=0;
  for(let t=0;t<n*6&&k<n;t++){const x=X0+rn()*(X1-X0),z=Z0+rn()*(Z1-Z0),d=dh(x,z);if(d<1.5||d>75)continue;const nearR=z>H2&&Math.abs(z-zr(x))<3;if(!nearR&&rn()<.45)continue;
   const s=nearR?.25+rn()*.45:.5+rn()*2.2;m.position.set(x,h0(x,z)+s*.25,z);m.rotation.set(rn()*3,rn()*3,rn()*3);m.scale.set(s,s*(.55+rn()*.4),s*(.8+rn()*.4));m.updateMatrix();R.setMatrixAt(k++,m.matrix)}
  R.count=k;R.instanceMatrix.needsUpdate=true;R.name='roches622';G.add(R);I.roches=k}
 // ---- la forêt des Hauts ----
 const ARB=[['plante_tamarin',55,6,10,[18,80]],['plante_fanjan',40,3,6,[3,45]],['plante_arbre',45,6,10,[4,60]],['plante_bois_chandelle',20,4,7,[4,50]],['plante_branle',70,1.5,3,[20,90]],['plante_ambaville',50,1,2,[2,70]]];
 const vivant=()=>INF537.cur===C&&!(C.G&&C.G.fini&&!SC.parent&&0);
 ARB.forEach(([nm,n,a,b,[dmin,dmax]])=>{if(typeof arbGeo153!=='function')return;arbGeo153(nm).then(L=>{if(!vivant())return;const m=new THREE.Object3D(),M=[];
   for(let t=0;t<n*8&&M.length<n;t++){const x=X0+rn()*(X1-X0),z=Z0+rn()*(Z1-Z0),d=dh(x,z);if(d<dmin||d>dmax)continue;if(z>H2&&Math.abs(z-zr(x))<3.5)continue;
    if(z>H2+2&&nm!=='plante_ambaville'&&nm!=='plante_fanjan'&&rn()<.7)continue;/* devant, peu de grands arbres : ils cacheraient le jeu */
    const y=h0(x,z),sl=Math.hypot(h0(x+1,z)-y,h0(x,z+1)-y);if(sl>1.1)continue;if(nm==='plante_branle'&&y<14)continue;if(nm==='plante_tamarin'&&(y>45||(z>-H2&&d<35)))continue;/* le tamarin a une couronne plate, en grandes feuilles : de près, il se lit comme des éclats verts ; on le garde au loin, sur le rempart */
    const s=a+rn()*(b-a);m.position.set(x,y-.15,z);m.rotation.set((rn()-.5)*.12,rn()*6.283,(rn()-.5)*.12);m.scale.setScalar(s);m.updateMatrix();M.push(m.matrix.clone())}
   L.forEach(o=>{const im=new THREE.InstancedMesh(o.ge,o.mat,M.length);M.forEach((mx,i)=>im.setMatrixAt(i,mx));im.instanceMatrix.needsUpdate=true;im.name='arbre622';im.userData.p=nm;G.add(im)});I.arbres+=M.length}).catch(()=>{})});
 // ---- la brume accrochée au rempart ----
 if(!nuit)for(let i=0;i<7;i++){const x=X0+20+rn()*(X1-X0-40),z=-H2-35-rn()*45,s=new THREE.Mesh(new THREE.SphereGeometry(14,12,8),new THREE.MeshBasicMaterial({color:0xeef2f2,transparent:true,opacity:.2,depthWrite:false,fog:true}));
  s.position.set(x,h0(x,z)+6+rn()*8,z);s.scale.set(1.6,.32,1);s.name='brume622';G.add(s)}
 // ---- le sol du terrain : terre battue, herbe rase, mousse, feuilles ----
 {const sg=new THREE.PlaneGeometry(RW*T,RH*T,RW*4,RH*4).rotateX(-Math.PI/2),sp=sg.attributes.position,sc=new Float32Array(sp.count*3);
  for(let i=0;i<sp.count;i++){const x=sp.getX(i),z=sp.getZ(i),n=.5+.5*nz(x*2.3+5,z*2.1-3),e=Math.min(W2-Math.abs(x),H2-Math.abs(z));let r=.44,v=.36,b=.25;
   const herbe=Math.max(0,Math.min(1,(n-.55)*3.2+(e<4?.5:0)));r=r*(1-herbe)+.27*herbe;v=v*(1-herbe)+.36*herbe;b=b*(1-herbe)+.17*herbe;
   const terre=Math.max(0,.5+.5*Math.sin(x*.9+z*.4)*Math.cos(z*.7-x*.2)-.75)*2.2;r=r*(1-terre)+.33*terre;v=v*(1-terre)+.25*terre;b=b*(1-terre)+.17*terre;
   sc.set([r*(.94+.08*n),v*(.94+.08*n),b*(.94+.08*n)],i*3)}
  sg.setAttribute('color',new THREE.BufferAttribute(sc,3));const so=new THREE.Mesh(sg,new THREE.MeshLambertMaterial({vertexColors:true}));so.position.y=.012;so.name='sol622';G.add(so)}
 // ---- touffes d'herbe et galets, seulement sur les cases libres (« . ») ----
 {const libres=[];for(let j=0;j<RH;j++)for(let i=0;i<RW;i++)if(MP[j][i]==='.')libres.push([i,j]);
  /* une touffe : sept brins fins, penchés vers l'extérieur (un carré vert se lisait comme un bout de papier) */
  const mg=new THREE.BufferGeometry(),tv=[];for(let q=0;q<7;q++){const a=q/7*6.283+q*.4,ca=Math.cos(a),sa=Math.sin(a),r0=.03,h=.22+(q%3)*.07,pe=.1+(q%2)*.06,w=.025;
   tv.push(ca*r0-sa*w,0,sa*r0+ca*w, ca*r0+sa*w,0,sa*r0-ca*w, ca*(r0+pe),h,sa*(r0+pe))}
  mg.setAttribute('position',new THREE.Float32BufferAttribute(tv,3));mg.computeVertexNormals();
  const nT=Math.min(260,libres.length*2),TU=new THREE.InstancedMesh(mg,new THREE.MeshLambertMaterial({color:0x6a8a3a,side:THREE.DoubleSide}),nT),GA=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.12,0),new THREE.MeshLambertMaterial({color:0x6a6660,flatShading:true}),140),m=new THREE.Object3D();
  let a=0,b=0;for(let t=0;t<nT;t++){const [i,j]=libres[Math.floor(rn()*libres.length)];const x=(i-RW/2)*T+rn()*T,z=(j-RH/2)*T+rn()*T;m.position.set(x,.01,z);m.rotation.set(0,rn()*3.14,0);m.scale.setScalar(.6+rn()*.8);m.updateMatrix();TU.setMatrixAt(a++,m.matrix)}
  for(let t=0;t<140;t++){const [i,j]=libres[Math.floor(rn()*libres.length)];const x=(i-RW/2)*T+rn()*T,z=(j-RH/2)*T+rn()*T,s=.6+rn()*1.2;m.position.set(x,.03,z);m.rotation.set(rn()*3,rn()*3,rn()*3);m.scale.set(s,s*.5,s);m.updateMatrix();GA.setMatrixAt(b++,m.matrix)}
  TU.count=a;GA.count=b;TU.instanceMatrix.needsUpdate=GA.instanceMatrix.needsUpdate=true;TU.name='touffes622';GA.name='galets622';G.add(TU,GA);I.touffes=a}
 // la plaine plate d'avant reste dessous (le relief la recouvre) ; le brouillard s'éloigne un peu pour qu'on voie le rempart
 try{if(SC.fog&&!nuit){SC.fog.near=Math.max(SC.fog.near,110);SC.fog.far=Math.max(SC.fog.far,260)}}catch(e){}
 I.n=G.children.length}
