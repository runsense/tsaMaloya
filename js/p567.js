/* v567 — les buissons de brousse refaits : l'ambaville et le branle n'étaient que des éclats (modèles très simplifiés, facettes à plat).
   Ici chaque buisson est construit : des tiges brunes et des touffes de feuillage peintes (cartes croisées, transparence).
   Branle vert (Erica reunionensis) : bruyère à aiguilles fines, vert olive ✅ ; ambaville (Hubertia ambavilla) : arbuste endémique à petites feuilles ✅.
   Mêmes conventions que arbGeo153 : hauteur 1, pied en y=0, liste [{ge,mat}]. */
const BUI567={};
function tex567(n){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');let s=n==='plante_branle'?7:13;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 if(n==='plante_branle'){for(let i=0;i<1400;i++){const a=-Math.PI/2+(r()-.5)*1.4,l=7+r()*14,x0=128+(r()-.5)*200,y0=30+r()*200;const ex=(x0-128)/100,ey=(y0-135)/105;if(ex*ex+ey*ey>1-r()*.35)continue;const g=70+r()*60|0;x.strokeStyle='rgb('+(55+r()*30|0)+','+g+','+(35+r()*20|0)+')';x.lineWidth=1.2+r()*1.3;x.beginPath();x.moveTo(x0,y0);x.lineTo(x0+Math.cos(a)*l,y0+Math.sin(a)*l);x.stroke()}}
 else{for(let i=0;i<520;i++){const px=128+(r()-.5)*220,py=128+(r()-.5)*220;if(Math.hypot(px-128,py-128)>112)continue;const a=r()*Math.PI,l=6+r()*7;x.fillStyle='rgb('+(50+r()*40|0)+','+(95+r()*60|0)+','+(40+r()*30|0)+')';x.beginPath();x.ellipse(px,py,l,l*.45,a,0,7);x.fill()}}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
function buisson567(n){const br=n==='plante_branle';let s=br?31:57;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 const P=[],U=[],I=[],TP=[],TI=[];
 const quad=(cx,cy,cz,w,h,ang,tilt)=>{const b=P.length/3,ca=Math.cos(ang),sa=Math.sin(ang),ct=Math.cos(tilt),st=Math.sin(tilt);
  [[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]].forEach(([u,v,tu,tv])=>{const lx=u*w/2,ly=v*h/2;const y=ly*ct,z=ly*st;P.push(cx+lx*ca+z*sa,cy+y,cz-lx*sa+z*ca);U.push(tu,tv)});I.push(b,b+1,b+2,b,b+2,b+3)};
 const tige=(x0,z0,x1,y1,z1,e)=>{const b=TP.length/3;const d=new THREE.Vector3(x1-x0,y1,z1-z0).normalize(),q=new THREE.Vector3(-d.z,0,d.x).normalize();if(!q.lengthSq())q.set(1,0,0);const w=new THREE.Vector3().crossVectors(d,q);
  for(const [px,py,pz,ee] of [[x0,0,z0,e],[x1,y1,z1,e*.35]])for(let k=0;k<4;k++){const a=k*Math.PI/2,o=q.clone().multiplyScalar(Math.cos(a)*ee).add(w.clone().multiplyScalar(Math.sin(a)*ee));TP.push(px+o.x,py+o.y,pz+o.z)}
  for(let k=0;k<4;k++){const k2=(k+1)%4;TI.push(b+k,b+k2,b+4+k2,b+k,b+4+k2,b+4+k)}};
 const K=br?9:7;
 for(let i=0;i<K;i++){const a=i/K*Math.PI*2+r()*.6,ou=(br?.18:.3)+r()*.22,H=(br?.75:.6)+r()*.3;const x0=Math.cos(a)*.03,z0=Math.sin(a)*.03,x1=Math.cos(a)*ou,z1=Math.sin(a)*ou;tige(x0,z0,x1,H*.85,z1,.018);
  const nb=br?4:3;for(let j=0;j<nb;j++){const t=.4+j/nb*.6+r()*.1,cx=x0+(x1-x0)*t,cy=H*.85*t+.05,cz=z0+(z1-z0)*t;const sz=br?.34+r()*.12:.42+r()*.14;
   for(let k=0;k<3;k++)quad(cx,cy,cz,sz,br?sz*1.25:sz,r()*Math.PI+k*Math.PI/3,(r()-.5)*.5)}}
 if(!br)for(let k=0;k<4;k++)quad(0,.72,0,.5,.45,k*Math.PI/4,(r()-.5)*.4);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);
 // normales « en dôme » : chaque carte reçoit la normale qui part du cœur du buisson — la touffe s'éclaire comme un volume, pas comme des plaques
 const N=[];for(let i=0;i<P.length;i+=3){const v=new THREE.Vector3(P[i],P[i+1]-.45,P[i+2]).normalize();N.push(v.x,v.y,v.z)}g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));
 const t=new THREE.BufferGeometry();t.setAttribute('position',new THREE.Float32BufferAttribute(TP,3));t.setIndex(TI);t.computeVertexNormals();
 const bb=new THREE.Box3().setFromBufferAttribute(g.attributes.position);const H=bb.max.y||1;[g,t].forEach(x=>{x.scale(1/H,1/H,1/H);x.computeBoundingBox();x.computeBoundingSphere()});
 const tex=tex567(n);
 return [{ge:t,mat:new THREE.MeshLambertMaterial({color:0x5a4632})},{ge:g,mat:new THREE.MeshLambertMaterial({map:tex,emissive:0x505050,emissiveMap:tex,alphaTest:.4,side:THREE.DoubleSide})}]}
{const a0=arbGeo153;arbGeo153=function(n){if(n==='plante_branle'||n==='plante_ambaville'){return BUI567[n]||(BUI567[n]=Promise.resolve().then(()=>buisson567(n)))}return a0.apply(this,arguments)}}
/* v567 — « sais toujours pas ce que c'est » : la poule de la carte (p122) ressemblait à un bonhomme de neige (deux boules empilées).
   Refaite avec une silhouette de poule : corps en goutte penché (queue haute), cou, petite tête en avant, crête à trois dents,
   barbillon, bec jaune, queue en éventail, pattes. Poule péi : plumage roux à queue sombre ; le coq, cou orangé et queue vert-noir. */
poule122=function(coq){const g=new THREE.Group(),M=c=>new THREE.MeshLambertMaterial({color:c}),P=(geo,c,x,y,z)=>{const m=new THREE.Mesh(geo,M(c));m.position.set(x,y,z);g.add(m);return m};
 const plume=coq?0x8a3a1c:[0x9a5a2a,0x6a4024,0xc8a070,0x2a2420][Math.floor(Math.random()*4)],cou=coq?0xd8862a:plume,queue=coq?0x1f2a22:0x3a2a1a;
 const corps=P(new THREE.SphereGeometry(.012,10,8),plume,0,.017,0);corps.scale.set(1.45,.95,1);corps.rotation.z=-.35;
 const poitrail=P(new THREE.SphereGeometry(.009,8,6),plume,.009,.02,0);
 const c1=P(new THREE.CylinderGeometry(.0042,.006,.012,7),cou,.014,.028,0);c1.rotation.z=-.45;
 P(new THREE.SphereGeometry(.0052,8,6),cou,.018,.035,0);
 [[.0158,.0408],[.0182,.0418],[.0205,.0405]].forEach(([x,y])=>P(new THREE.SphereGeometry(coq?.0022:.0016,6,4),0xd02020,x,y,0));
 P(new THREE.SphereGeometry(coq?.0022:.0016,6,4),0xc02020,.0215,.0305,0).scale.set(.7,1.3,.6);
 const bec=P(new THREE.ConeGeometry(.0016,.005,5),0xe0b030,.0238,.0345,0);bec.rotation.z=-Math.PI/2-.2;
 P(new THREE.SphereGeometry(.0009,5,4),0x111111,.0205,.036,.0042);P(new THREE.SphereGeometry(.0009,5,4),0x111111,.0205,.036,-.0042);
 const nq=coq?6:4;for(let i=0;i<nq;i++){const q=P(new THREE.BoxGeometry(.0028,coq?.024:.014,.0075),i%2&&coq?0x2a3a2a:queue,-.016,.026,(i-(nq-1)/2)*.0022);q.rotation.z=.55+(i%3)*.12;q.rotation.x=(i-(nq-1)/2)*.12}
 [-.0035,.0035].forEach(z=>{const p=P(new THREE.CylinderGeometry(.0009,.0009,.011,4),0xd8a030,.001,.0055,z);const d=P(new THREE.BoxGeometry(.006,.0007,.004),0xd8a030,.003,.0004,z)});
 g.scale.setScalar(.9)/* v643 : « un gros oiseau au milieu de la carte » (l'auteur) — la poule de la carte faisait le tiers d'un habitant : un quart, comme une vraie poule (la vue du camp la remet à sa taille) */;return g};
/* v567 — Grand-mère Kal : la figurine de Paris (prêtresse au corbeau), tête réduite, riggée sur le squelette des personnages (53 gestes à elle).
   Elle ne reçoit plus les gestes empruntés au gramoun (p436) : elle a les siens. */
try{if(typeof DON436!=='undefined')DON436.cibles=DON436.cibles.filter(n=>n!=='conte_kal')}catch(e){}
/* v567 — le camp de la grotte des Premiers Français (1663-1665 : Payen et les Malgaches) vu de la carte, d'après les remarques du 3 décembre :
   « le saisie devrait être à couvert sous la grotte, avec les objets dessus, et un petit feu à côté ; autour, c'était de la terre cultivée ».
   · le saisie (natte de vacoa) est posé SOUS l'abri de roche, calebasses et bols posés DESSUS ;
   · un petit feu à côté, à l'entrée de l'abri (le grand feu du camp s'efface pour ce camp-là) ;
   · des cultures de part et d'autre de la clairière, en plus du champ de devant : maïs, tabac, patates douces (🗣 le jeu suit la tradition
     des premiers colons, qui cultivent tabac et vivres autour de la grotte ; la répartition exacte des plantes est 🎮). */
function grotteU567(t){let ux=0,uz=-1;try{const d=.6,gx=alt(t.x+d,t.z)-alt(t.x-d,t.z),gz=alt(t.x,t.z+d)-alt(t.x,t.z-d),n=Math.hypot(gx,gz);if(n>1){ux=gx/n;uz=gz/n}}catch(e){}return [ux,uz]}
function grottes567(){try{if(!S||typeof camps!=='function'||typeof grotte387!=='function')return [];return camps().map(c=>T[c.i]).filter(t=>t&&grotte387(t,S.t[t.i]))}catch(e){return []}}
const CULT567={};
function cultureTex567(k){if(CULT567[k])return CULT567[k];const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');let s=k.length*331+7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 if(k==='mais'){g.strokeStyle='#7a8a3a';g.lineWidth=4;g.beginPath();g.moveTo(64,128);g.lineTo(64,10);g.stroke();for(let i=0;i<9;i++){const y=118-i*12,sg=i%2?1:-1;g.strokeStyle=i%3?'#5a8a30':'#6f9a3a';g.lineWidth=5;g.beginPath();g.moveTo(64,y);g.quadraticCurveTo(64+sg*30,y-18,64+sg*(44+r()*10),y+6);g.stroke()}g.fillStyle='#d8b84a';g.fillRect(60,40,9,18)}
 else if(k==='tabac'){g.strokeStyle='#6a7a30';g.lineWidth=4;g.beginPath();g.moveTo(64,128);g.lineTo(64,24);g.stroke();for(let i=0;i<6;i++){const y=116-i*16,sg=i%2?1:-1,w=34-i*3;g.fillStyle=i%2?'#6f9a3a':'#7faa44';g.beginPath();g.ellipse(64+sg*w*.6,y-6,w*.65,w*.32,sg*.5,0,7);g.fill()}g.fillStyle='#e8a0b8';for(let i=0;i<4;i++){g.beginPath();g.arc(56+i*5,22-(i%2)*4,3,0,7);g.fill()}}
 else{for(let i=0;i<22;i++){const x=20+r()*88,y=70+r()*50;g.fillStyle=i%3?'#4f8a30':'#6a9a3a';g.beginPath();g.moveTo(x,y);g.lineTo(x-7,y-10);g.lineTo(x,y-18);g.lineTo(x+7,y-10);g.fill()}}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return CULT567[k]=t}
function champ567(g,cx,cz,ax,az,nr,nk,k,h){// un champ en rangs, centré (cx,cz), rangs dans l'axe (ax,az)
 const px=-az,pz=ax,geo=new THREE.PlaneGeometry(1,1).translate(0,.5,0),geo2=geo.clone().rotateY(Math.PI/2),G=mergeGeo567([geo,geo2]);
 const mat=new THREE.MeshLambertMaterial({map:cultureTex567(k),alphaTest:.45,side:THREE.DoubleSide,emissive:0x303030,emissiveMap:cultureTex567(k)});
 const im=new THREE.InstancedMesh(G,mat,nr*nk),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),P=new THREE.Vector3(),Sc=new THREE.Vector3();let n=0;
 // la terre labourée dessous
 const sol=new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({map:typeof tex350==='function'?tex350('terre'):null,color:0x9a7a58,transparent:true,opacity:.9,depthWrite:false}));
 const L=nk*.065+.04,W=nr*.07+.04;sol.scale.set(1,1,1);sol.geometry=new THREE.PlaneGeometry(W,L,Math.max(6,nr*3),Math.max(6,nk*3)).rotateX(-Math.PI/2);sol.rotation.y=Math.atan2(ax,az);const y0=Math.max(0,alt(cx,cz))*VX;sol.position.set(cx,y0,cz);/* v629 : la terre épouse le relief. Plate, sur une pente, elle passait au-dessus des plants du bas, qu'on voyait à travers comme des fantômes */{const ps=sol.geometry.attributes.position,ry=sol.rotation.y,cr=Math.cos(ry),sr=Math.sin(ry);for(let i=0;i<ps.count;i++){const lx=ps.getX(i),lz=ps.getZ(i),wx=cx+lx*cr+lz*sr,wz=cz-lx*sr+lz*cr;ps.setY(i,Math.max(0,alt(wx,wz))*VX-y0+.006)}ps.needsUpdate=true;sol.geometry.computeVertexNormals()}sol.renderOrder=1;g.add(sol);
 for(let r=0;r<nr;r++)for(let q=0;q<nk;q++){const o1=(r-(nr-1)/2)*.07,o2=(q-(nk-1)/2)*.065,x=cx+px*o1+ax*o2,z=cz+pz*o1+az*o2;if(alt(x,z)<3)continue;const hh=h*(.8+rndH(r*7.3+q*1.9+cx)*.4);
  M.compose(P.set(x,Math.max(0,alt(x,z))*VX,z),Q.setFromAxisAngle(new THREE.Vector3(0,1,0),rndH(q*3.1+r)*3),Sc.set(hh*.7,hh,hh*.7));im.setMatrixAt(n++,M)}
 im.count=n;im.instanceMatrix.needsUpdate=true;im.frustumCulled=false;g.add(im)}
function mergeGeo567(L){const P=[],U=[],N=[],I=[];let b=0;L.forEach(g=>{const p=g.attributes.position,u=g.attributes.uv,nn=g.attributes.normal;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));U.push(u.getX(i),u.getY(i));N.push(nn.getX(i),nn.getY(i),nn.getZ(i))}const ix=g.index.array;for(let i=0;i<ix.length;i++)I.push(ix[i]+b);b+=p.count});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);return g}
function petitFeu567(){const F=new THREE.Group(),pm=new THREE.MeshLambertMaterial({color:0x6a6660}),bm=new THREE.MeshLambertMaterial({color:0x3a2616});
 for(let i=0;i<7;i++){const a=i/7*6.283,s=new THREE.Mesh(new THREE.SphereGeometry(.09,6,5),pm);s.scale.y=.6;s.position.set(Math.cos(a)*.3,.04,Math.sin(a)*.3);F.add(s)}
 for(let k=0;k<3;k++){const l=new THREE.Mesh(new THREE.CylinderGeometry(.045,.05,.55,6),bm);l.rotation.z=Math.PI/2-.25;l.rotation.y=k*2.1;l.position.y=.09;F.add(l)}
 const br=new THREE.Mesh(new THREE.SphereGeometry(.16,8,5),new THREE.MeshBasicMaterial({color:0xff5a10,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}));br.scale.y=.35;br.position.y=.05;F.add(br);
 if(typeof feuMat135==='function'){const ge=new THREE.PlaneGeometry(.42,.62).translate(0,.33,0);for(let k=0;k<2;k++){const f=new THREE.Mesh(ge,feuMat135());f.rotation.y=k*Math.PI/2;F.add(f)}}
 F.userData.feu567=1;return F}
{const vb=viv108Bati;viv108Bati=function(){const g=vb.apply(this,arguments);try{if(!g||!S||typeof M393==='undefined'||!M393.grotte_creche)return g;
  grottes567().forEach(t=>{if(Math.hypot(t.x-camT.x,t.z-camT.z)>Math.max(9,dist*1.3))return;const [ux,uz]=grotteU567(t),mx=-ux,mz=-uz,sx=-uz,sz=ux;
   // les nattes et calebasses posées en plein air par p433 / p478 : retirées pour ce camp
   g.children.slice().forEach(G=>{if(G.isGroup&&Math.abs(G.scale.x-1/7.8)<1e-3&&Math.hypot(G.position.x-t.x,G.position.z-t.z)<.95)g.remove(G)});
   // le saisie sous l'abri (le modèle de la grotte est centré en t + u·0,5, ouvert vers -u)
   // l'abri : la Grotte des Premiers Français dessinée par p413 (auvent bas, avancé de 0,1 vers la pente), sinon le modèle de crèche (p393, à 0,5)
   const g413=typeof scene!=='undefined'&&scene.getObjectByName('g413_'+t.i),sous413=!!(g413&&g413.visible);
   const k0=sous413?.055:.5,kf=sous413?-.045:.33,gx=t.x+ux*k0,gz=t.z+uz*k0,N=new THREE.Group();N.scale.setScalar(1/7.8);N.rotation.y=Math.atan2(mx,mz);N.userData.saisie567=1;N.userData.sous413=sous413;
   let y0=-1e9;for(const [a,b] of [[0,0],[.1,.07],[-.1,.07],[.1,-.07],[-.1,-.07]]){const x=gx+sx*a+mx*b,z=gz+sz*a+mz*b;y0=Math.max(y0,Math.max(0,alt(x,z))*VX)}if(sous413)y0=g413.position.y+.004;N.position.set(gx,y0+.002,gz);
   if(typeof natte350==='function'){const n=natte350(sous413?1.5:1.7,sous413?.8:1.05);n.position.y=.03;N.add(n)}
   [[-.46,.18,'c',.24],[.08,.05,'b',.42],[.46,.16,'c',.28],[.26,.28,'b',.5],[-.18,.3,'b',.38]].forEach(([x,z,k,s])=>{const o=k==='c'?calebasse350(s):bol350(s);o.position.set(x,(o.position.y||0)+.045,z);o.rotation.y=x*7;N.add(o)});
   // sous l'auvent de p413 : on écarte le rideau de racines au-dessus du saisie, et les songes qui poussaient dessus
   if(sous413&&!g413.userData.ouvert567){g413.userData.ouvert567=1;g413.updateMatrixWorld(true);const w=new THREE.Vector3();
    g413.children.forEach(o=>{if(!o.isMesh||!o.material||!o.material.color)return;const hx=o.material.color.getHex();if(!(o.geometry.type==='CylinderGeometry'&&hx===0x3d6a2a)&&!(o.geometry.type==='PlaneGeometry'&&(hx===0x3d6a2a||hx===0x5f9a3c))&&!(o.geometry.type==='CircleGeometry'&&hx===0x4c8a3a))return;
     o.getWorldPosition(w);const dx=w.x-gx,dz=w.z-gz,lat=Math.abs(dx*sx+dz*sz),av=dx*mx+dz*mz;if(lat<.14&&av>-.06&&av<.2)o.visible=false})}
   g.add(N);if(!SAISIE567.some(q=>Math.hypot(q[0]-gx,q[1]-gz)<.01))SAISIE567.push([gx,gz]);
   // le petit feu, à côté, à l'entrée de l'abri
   const fx=t.x+ux*kf+sx*.12,fz=t.z+uz*kf+sz*.12,F=petitFeu567();F.scale.setScalar(1/7.8);F.position.set(fx,Math.max(0,alt(fx,fz))*VX+.002,fz);g.add(F);
   // les cultures de part et d'autre de la clairière
   [[1,'mais',.2],[-1,'tabac',.13]].forEach(([sg,k,h])=>{const cx=t.x+sx*sg*.46-ux*.08,cz=t.z+sz*sg*.46-uz*.08;champ567(g,cx,cz,mx,mz,4,6,k,h)});
   champ567(g,t.x-ux*.62,t.z-uz*.62,sx,sz,3,8,'patate',.05)});
 }catch(e){console.warn('p567 grotte',e)}return g}}
// le grand feu du camp (p135) s'efface pour le camp de la grotte : son feu est le petit, à l'entrée de l'abri
{const b0=bat;bat=function(){const r=b0.apply(this,arguments);try{if(typeof FEU135==='undefined'||!FEU135.L||!S)return r;const G=grottes567();if(!G.length)return r;
  FEU135.L.forEach(f=>{if(f.visible&&G.some(t=>Math.hypot(f.position.x-t.x,f.position.z-t.z)<.75))f.visible=false})}catch(e){}return r}}
// on ne marche pas sur le saisie (ils s'y tenaient debout, les objets à terre autour)
const SAISIE567=[];
{const s0=solOk29;solOk29=function(x,z){try{for(const q of SAISIE567)if(Math.hypot(q[0]-x,q[1]-z)<.13)return false}catch(e){}return s0.apply(this,arguments)}}
// « des personnes assises dans le vide » : sur la carte, qui s'assoit (la nuit et à l'aube surtout, p429) a maintenant un rondin sous lui
{const mj=mfJouer;mfJouer=function(f,clip){const r=mj.apply(this,arguments);try{if(!f||!f.o)return r;const assis=/^(assis|s_asseoir|kayamb|ravane|triangle|jembe)$/.test(clip||'');let L=f.o.userData.siege567;
  if(!assis){if(L)L.visible=false;return r}
  /* v644 : « au moins une chaise » (l'auteur) — un colon, une dame, un prêtre ne s'assoient pas sur un rondin : une chaise de bois, dossier derrière lui */const chaise=/colon|colone|gouverneur|pretre|desbass|depute|milicien|commandeur/.test(f.n||'');
  if(!L){if(chaise){L=new THREE.Group();L.userData.chaise644=1;const B=new THREE.MeshLambertMaterial({color:0x6a4426}),bx=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),B);m.position.set(x,y,z);L.add(m)};bx(.5,.06,.46,0,.45,0);bx(.5,.5,.05,0,.72,-.22);for(const x of[-.22,.22])for(const z of[-.2,.2])bx(.05,.45,.05,x,.225,z)}else L=new THREE.Mesh(new THREE.CylinderGeometry(1,1.08,1,8),new THREE.MeshLambertMaterial({color:0x5a3e24}));L.visible=false;f.o.add(L);f.o.userData.siege567=L}
  const c0=clip;setTimeout(()=>{try{if(f.clip!==c0||!f.o)return;f.o.updateMatrixWorld(true);let H=null;f.o.traverse(q=>{if(!H&&q.isBone&&q.name==='Hips')H=q});if(!H)return;
   const p=new THREE.Vector3();H.getWorldPosition(p);const sol=new THREE.Vector3();f.o.getWorldPosition(sol);const inv=new THREE.Matrix4().copy(f.o.matrixWorld).invert();const pl=p.clone().applyMatrix4(inv),hy=pl.y;if(!(hy>.005))return;
   if(L.userData.chaise644){const k=hy*.9/.48;L.scale.setScalar(k);L.rotation.set(0,0,0);L.position.set(pl.x,0,pl.z-hy*.05);L.visible=true;return}
   const rr=hy*.36;L.scale.set(rr,hy*1.25,rr);L.rotation.set(0,0,Math.PI/2);L.position.set(pl.x,hy-rr-hy*.12,pl.z-hy*.08);L.visible=true}catch(e){}},450)}catch(e){}return r}}
/* v567 — François Mussard (remarques du 3 décembre : « n'a pas de fusil, ne va pas en traque tout seul ») :
   · il a son fusil, porté en bandoulière dans le dos (son inventaire en a déjà un) ; au geste « fusil », c'est le fusil du modèle qui sert ;
   · il part avec un détachement de quatre hommes armés, qui le suivent (✅ Mussard commande des détachements ; leur composition exacte
     ici est 🎮). */
try{const C=INC287.vieMussard.ch[0];C.comp=[{n:'un milicien du détachement',m:'milicien',suit:1},{n:'un habitant du détachement',m:'jeune_colon',suit:1},{n:'un homme du détachement',m:'homme_chemise',suit:1},{n:'un vieux chasseur du détachement',m:'commandeur',suit:1}];
 C.obj='Remonter vers Cilaos avec le détachement, sur les traces d’une bande'}catch(e){}
{const e0=etat428;etat428=function(I,o,i){const neuf=!o.t428;const s=e0.apply(this,arguments);try{if(neuf&&o.d&&o.d.suit)s.mode='suit'}catch(e){}return s}}
function fusilDos567(){const g=new THREE.Group(),bois=new THREE.MeshLambertMaterial({color:0x5a3a20}),fer=new THREE.MeshLambertMaterial({color:0x3a3a3c}),cuir=new THREE.MeshLambertMaterial({color:0x4a3222});
 const canon=new THREE.Mesh(new THREE.CylinderGeometry(.011,.012,.92,6),fer);canon.position.y=.36;g.add(canon);
 const fut=new THREE.Mesh(new THREE.BoxGeometry(.034,.62,.03),bois);fut.position.set(0,.12,-.012);g.add(fut);
 const crosse=new THREE.Mesh(new THREE.BoxGeometry(.05,.36,.034),bois);crosse.position.set(0,-.3,-.02);crosse.rotation.x=.12;g.add(crosse);
 const sangle=new THREE.Mesh(new THREE.BoxGeometry(.012,.9,.006),cuir);sangle.position.set(0,.05,.03);g.add(sangle);return g}
(function dos567(){requestAnimationFrame(dos567);try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.h||!I.h.root||!I.S3){return}
  const arme=(I.C&&(I.C.role405==='chasseur'||(I.C.heros&&/Mussard/.test(I.C.heros.n))))||I.arme464==='fusil';if(!arme){if(I.fd567)I.fd567.visible=false;return}
  if(!I.fd567){I.fd567=fusilDos567();I.S3.add(I.fd567);if(!I.arme464)I.arme464='fusil'}
  const h=I.h,F=I.fd567;let sp=null;h.root.traverse(q=>{if(!sp&&q.isBone&&q.name==='Spine')sp=q});if(!sp){F.visible=false;return}
  F.visible=h.clip!=='fusil'&&!I.duel&&h.root.visible!==false;if(!F.visible)return;
  h.root.updateMatrixWorld(true);const p=new THREE.Vector3();sp.getWorldPosition(p);const ry=h.root.rotation.y;const k=Math.max(.6,Math.min(1.6,(p.y-I.hAt(h.root.position.x,h.root.position.z))/1.3));
  F.scale.setScalar(k);F.position.set(p.x-Math.sin(ry)*.13*k,p.y-.12*k,p.z-Math.cos(ry)*.13*k);F.rotation.set(0,ry,0);F.rotateZ(.62);F.rotateX(-.08)}catch(e){}})();
try{Object.assign(window.TR363=window.TR363||{},{"Cliquer pour agrandir":"Click to enlarge","un milicien du détachement":"a militiaman of the detachment","un habitant du détachement":"a settler of the detachment","un homme du détachement":"a man of the detachment","un vieux chasseur du détachement":"an old hunter of the detachment","Remonter vers Cilaos avec le détachement, sur les traces d’une bande":"Climb towards Cilaos with the detachment, on the trail of a band"})}catch(e){}
/* v567 — « la musique d'intro ne s'arrête pas avec l'intro » : la musique d'accueil (p203) ne s'arrêtait que quand une PARTIE commence.
   Une vie incarnée lancée depuis le menu (« Une mère et son bébé », Mussard…), un petit jeu ou la vue du camp n'ont pas de partie :
   elle tournait sans fin. Elle s'efface maintenant dès qu'on entre dans une incarnation, un petit jeu ou une vue de camp. */
setInterval(()=>{try{const jeu=(typeof INC!=='undefined'&&INC)||window.BTUON||(typeof VP!=='undefined'&&VP);if(!jeu||typeof ACC203==='undefined')return;
 if(ACC203.joue){try{ACC203.joue.stop(true)}catch(e){}ACC203.joue=null}ACC203.on=false;
 const A=window.AUD451;if(A&&!A.paused&&!A.dataset.coupe){A.dataset.coupe=1;const v0=A.volume,t0=performance.now();const f=()=>{const k=(performance.now()-t0)/2000;if(k>=1){A.pause();A.volume=v0;return}A.volume=v0*(1-k);requestAnimationFrame(f)};f()}}catch(e){}},500);
/* v567 — « Une mère et son bébé » (remarques du 3 décembre, capture des rochers géants et du bébé en forme d'œuf) :
   · le départ était sur l'arête même des Trois Salazes (2 276 m, pente de 35°) : la mère marchait sur des falaises. Le camp est
     maintenant sur le replat juste en dessous (1 842 m, pente de 4°), toujours « sous les Trois Salazes » ;
   · l'enfant dans le dos : une toile rayée nouée en poche (le lamba), d'où sortent sa tête aux cheveux noirs, une main, ses pieds. */
try{INC287.vieBebe.ch[0].route=[[55.463,-21.101],[55.458,-21.105],[55.4513,-21.1117]]}catch(e){}
function lambaTex567(){if(lambaTex567.t)return lambaTex567.t;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const C=['#b8452c','#d8a040','#2a3a6a','#e8dcc0','#7a2a20'];
 for(let y=0;y<128;y+=8){g.fillStyle=C[(y/8)%C.length];g.fillRect(0,y,128,8)}g.globalAlpha=.25;g.fillStyle='#000';for(let x=0;x<128;x+=4)g.fillRect(x,0,1,128);
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return lambaTex567.t=t}
function bebeDos567(){const g=new THREE.Group(),peau=new THREE.MeshLambertMaterial({color:0x6e4630}),chev=new THREE.MeshLambertMaterial({color:0x1d1612}),toile=new THREE.MeshLambertMaterial({map:lambaTex567(),side:THREE.DoubleSide});
 const poche=new THREE.Mesh(new THREE.SphereGeometry(.13,14,10,0,Math.PI*2,.35,Math.PI-.35),toile);poche.scale.set(1.08,1.3,.62);g.add(poche);
 const tete=new THREE.Mesh(new THREE.SphereGeometry(.058,12,10),peau);tete.position.set(.012,.19,.01);tete.rotation.z=.35;g.add(tete);
 const ch=new THREE.Mesh(new THREE.SphereGeometry(.061,12,8,0,Math.PI*2,0,1.25),chev);ch.position.copy(tete.position);ch.rotation.set(-.2,0,.55);g.add(ch);
 const main=new THREE.Mesh(new THREE.SphereGeometry(.02,8,6),peau);main.position.set(-.07,.15,.06);g.add(main);
 [[-.09,-.13],[.09,-.14]].forEach(([x,y])=>{const p=new THREE.Mesh(new THREE.SphereGeometry(.022,8,6),peau);p.scale.set(1,.8,1.4);p.position.set(x,y,.02);g.add(p)});
 // les pans de la toile qui montent vers les épaules de la mère
 [[-1],[1]].forEach(([s])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.05,.2,.012),toile);b.position.set(s*.11,.16,.05);b.rotation.z=-s*.5;g.add(b)});
 return g}
{const b0=incBoucle287;incBoucle287=function(){try{const I=typeof bebe406==='function'?bebe406():null;if(I&&I.h&&I.h.root&&!I.dos406){let sp=null;I.h.root.traverse(o=>{if(o.isBone&&!sp&&/Spine02|Spine2|spine_02|Spine1/.test(o.name))sp=o});
   if(sp){const g=bebeDos567();const s0=new THREE.Vector3();sp.getWorldScale(s0);g.scale.setScalar(1/(s0.x||1));g.position.set(0,.05/(s0.x||1),-.17/(s0.x||1));sp.add(g);I.dos406=g}}}catch(e){}return b0.apply(this,arguments)}}
try{Object.assign(window.TR363=window.TR363||{},{"Il frappe ! Esquivez ou ripostez":"He strikes! Dodge or strike back","Esquivé !":"Dodged!","Le pied du gabier":"The topman’s kick","Le double pied":"The double kick","La drisse tranchée":"The severed halyard","La rage de la cale":"The rage of the hold","Le moulinet du forban":"The pirate’s whirl"})}catch(e){}
/* v567 (vérification globale) — les dépôts de sable et de galets dans les virages des rivières (p359) se chevauchaient en grandes étoiles
   jaune vif, trouées par le terrain (élection de 1709, Baal, la mère et son bébé). Moins nombreux (un par tronçon de rivière), plus petits,
   le sable doré moins vif, les galets plus fins : ils se lisent comme des bancs de gravier. */
riv359=function(I){if(!I||!I.S3||!I.riv||I.r359)return;I.r359=1;const R=I.riv,N=R.length,h=I.hAt;let sd=97;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 const reg=typeof region337==='function'?region337(I.C).n:'est',texS=reg==='ouest'?'sable_dore359':reg==='est'&&rn()<.5?'sable_olivine359':'coast_sand_01';
 const mS=new THREE.MeshLambertMaterial({map:tx125(texS,10),color:texS==='sable_dore359'?0xa89a84:0xc8c0b4,transparent:true,opacity:.7,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),mG=new THREE.MeshLambertMaterial({map:tx125('ganges_river_pebbles',18),color:0xc8c4bc,transparent:true,opacity:.75,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
 const roc=new THREE.MeshLambertMaterial({color:0x6a6862});const DEP=[];const M=new THREE.Matrix4(),P=new THREE.Vector3(),Q=new THREE.Quaternion(),S=new THREE.Vector3(),C=new THREE.Color();
 const G=typeof roc329==='function'?roc329(1,7):new THREE.IcosahedronGeometry(1,2);const im=new THREE.InstancedMesh(G,roc,Math.ceil(N*1.6));let n=0;
 for(let i=2;i<N-2;i++){const a=R[i-2],b=R[i],c=R[i+2],d1=Math.atan2(b[1]-a[1],b[0]-a[0]),d2=Math.atan2(c[1]-b[1],c[0]-b[0]);let tr=d2-d1;while(tr>Math.PI)tr-=6.283;while(tr<-Math.PI)tr+=6.283;const lw=b[2]||2,nx=-Math.sin(d1),nz=Math.cos(d1);
  // dépôt à l'intérieur du virage
  if(Math.abs(tr)>.12&&i%2===0&&!DEP.some(q=>Math.hypot(q[0]-b[0],q[1]-b[1])<lw*2.2)){const s=Math.sign(tr),x=b[0]+nx*s*lw*.85,z=b[1]+nz*s*lw*.85,w=lw*(.6+Math.min(Math.abs(tr),.6)*1.1);DEP.push([b[0],b[1]]);const _w=w,geo=new THREE.RingGeometry(0,1,24,6);geo.scale(w,w*.55,1);geo.rotateZ(-d1);geo.rotateX(-Math.PI/2);geo.translate(x,0,z);/* v532 : le dépôt épouse le terrain — à plat, il coupait la pente et cachait les jambes du personnage jusqu'à la taille */{const q=geo.attributes.position;for(let v=0;v<q.count;v++)q.setY(v,h(q.getX(v),q.getZ(v))+.05)}geo.computeVertexNormals();const p=new THREE.Mesh(geo,rn()<.55?mS:mG);I.S3.add(p)}
  // les roches du lit, de moyennes à grosses
  const k=rn()<.5?1:rn()<.6?2:0;for(let j=0;j<k&&n<im.count;j++){const off=(rn()*2-1)*lw*1.1,x=b[0]+nx*off+(rn()-.5),z=b[1]+nz*off+(rn()-.5),sz=.35+rn()*rn()*1.4;Q.setFromEuler(new THREE.Euler(rn()*.5,rn()*6.3,rn()*.5));M.compose(P.set(x,h(x,z)-.15+sz*.25,z),Q,S.set(sz*(1+rn()*.4),sz*(.6+rn()*.3),sz));im.setMatrixAt(n,M);C.setHSL(.08+rn()*.06,.05+rn()*.06,.28+rn()*.18);im.setColorAt(n,C);n++;
   if(sz>.75){const ag=Math.floor(x/4)+','+Math.floor(z/4);(I.AG[ag]||(I.AG[ag]=[])).push({x,z,r:sz*.8})}}}
 im.count=n;im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;I.S3.add(im)}
