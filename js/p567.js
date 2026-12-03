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
 g.scale.setScalar(1.3);return g};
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
 const L=nk*.065+.04,W=nr*.07+.04;sol.scale.set(1,1,1);sol.geometry=new THREE.PlaneGeometry(W,L).rotateX(-Math.PI/2);sol.rotation.y=Math.atan2(ax,az);sol.position.set(cx,Math.max(0,alt(cx,cz))*VX+.004,cz);sol.renderOrder=1;g.add(sol);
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
   const k0=sous413?.055:.5,kf=sous413?-.045:.33,gx=t.x+ux*k0,gz=t.z+uz*k0,N=new THREE.Group();N.scale.setScalar(1/7.8);N.rotation.y=Math.atan2(mx,mz);N.userData.saisie567=1;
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
  if(!L){L=new THREE.Mesh(new THREE.CylinderGeometry(1,1.08,1,8),new THREE.MeshLambertMaterial({color:0x5a3e24}));L.visible=false;f.o.add(L);f.o.userData.siege567=L}
  const c0=clip;setTimeout(()=>{try{if(f.clip!==c0||!f.o)return;f.o.updateMatrixWorld(true);let H=null;f.o.traverse(q=>{if(!H&&q.isBone&&q.name==='Hips')H=q});if(!H)return;
   const p=new THREE.Vector3();H.getWorldPosition(p);const sol=new THREE.Vector3();f.o.getWorldPosition(sol);const inv=new THREE.Matrix4().copy(f.o.matrixWorld).invert();const pl=p.clone().applyMatrix4(inv),hy=pl.y;if(!(hy>.005))return;
   const rr=hy*.36;L.scale.set(rr,hy*1.25,rr);L.rotation.set(0,0,Math.PI/2);L.position.set(pl.x,hy-rr-hy*.12,pl.z-hy*.08);L.visible=true}catch(e){}},450)}catch(e){}return r}}
