// ===== p675 : Hell-Bourg, au bout du voyage en car — de vraies cases créoles, pas des toits posés dans l'herbe (12/12) =====
// Remarque de l'auteur : à l'arrivée de « L'Étoile de Salazie », « maisons sans murs ». La cause : les cases de p452 étaient des boîtes
// posées à 10-40 m de la route, au milieu des herbes hautes et des bois de chandelle : on n'en voyait que le toit rouge.
// Ici : une clairière au bord de la route, des cases tournées vers elle, chacune dans son jardin.
// ✅ la case créole des Hauts : varangue sur le devant, toit de tôle à quatre pans ou à deux pans, lambrequins découpés au bord du toit,
//    guétali (petit kiosque au coin de la barrière, pour regarder passer la rue), barrière, jardin de fleurs ; maison Folio comme exemple.
// ✅ les thermes de Hell-Bourg : ouverts au XIXᵉ siècle, ruinés par un cyclone en 1948 — ne restent que des murs bas dans la verdure.
const HB675={coul:[0xf2e8d0,0xd8e6dc,0xf4dcae,0xcfdcea,0xf0e0e0],toit:[0xa8402e,0x6a747e,0x3f6e5a,0xa8402e]};
function caseHB675(x,z,ry,i){const g=new THREE.Group();g.userData.hb675c=1;g.position.set(x,-.5,z);g.rotation.y=ry;
 const M=c=>new THREE.MeshLambertMaterial({color:c}),blanc=M(0xf6f2ea),bois=M(0x6a4a30),B=(w,h,d,m,px,py,pz)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(px,py,pz);g.add(o);return o};
 const W=6+Math.random()*1.5,D=4.4,H=2.8,mur=M(HB675.coul[i%HB675.coul.length]),toitM=M(HB675.toit[i%HB675.toit.length]);
 // le soubassement de pierre et les murs
 B(W+.3,.5,D+.3,M(0x7a746a),0,.25,0);B(W,H,D,mur,0,.5+H/2,0);
 // la façade sur la varangue : porte au milieu, deux fenêtres à persiennes
 const fv=D/2+.02;B(1.1,2,.06,M(0x3a5a4e),0,.5+1,fv);for(const dx of [-W/2+1.1,W/2-1.1]){B(1,1.2,.06,M(0x3a6a5a),dx,.5+1.6,fv);B(1.2,.1,.08,blanc,dx,.5+2.25,fv)}
 // la varangue : plancher, poteaux, garde-corps
 const vd=1.9;B(W,.15,vd,bois,0,.55,D/2+vd/2);for(let k=0;k<=4;k++){const px=-W/2+.1+k*(W-.2)/4;B(.14,H,.14,blanc,px,.5+H/2,D/2+vd-.08)}
 for(let k=0;k<14;k++){const px=-W/2+.3+k*(W-.6)/13;if(Math.abs(px)<.7)continue;B(.05,.75,.05,blanc,px,.95,D/2+vd-.08)}B(W,.08,.08,blanc,0,1.35,D/2+vd-.08);
 // le toit : quatre pans au-dessus de la maison et de la varangue
 const Dt=D+vd+.6,Wt=W+.6,toit=new THREE.Mesh(new THREE.ConeGeometry(1,1.8,4,1),toitM);toit.rotation.y=Math.PI/4;toit.scale.set(Wt*.71,1,Dt*.71);toit.position.set(0,.5+H+.9,vd/2);g.add(toit);
 // les lambrequins : une frise de petits triangles blancs sous le bord du toit, côté rue
 {const sh=new THREE.Shape();sh.moveTo(-.12,0);sh.lineTo(.12,0);sh.lineTo(0,-.28);sh.closePath();const geo=new THREE.ShapeGeometry(sh),n=Math.floor(Wt/.26),im=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:0xfaf6ee,side:THREE.DoubleSide}),n),Mx=new THREE.Matrix4();
  for(let k=0;k<n;k++){Mx.makeTranslation(-Wt/2+.13+k*.26,.5+H,D/2+vd+.3);im.setMatrixAt(k,Mx)}g.add(im)}
 // la barrière et le portail, à quelques pas de la varangue
 const zb=D/2+vd+4.2;for(let k=-14;k<=14;k++){if(Math.abs(k)<=1)continue;B(.07,.95,.07,blanc,k*.36,.47,zb)}B(10.4,.07,.05,blanc,0,.8,zb);B(10.4,.07,.05,blanc,0,.35,zb);
 B(.2,1.3,.2,blanc,-.55,.65,zb);B(.2,1.3,.2,blanc,.55,.65,zb);
 // l'allée et le jardin : des massifs fleuris de part et d'autre
 {const al=new THREE.Mesh(new THREE.PlaneGeometry(1,4.2),M(0xb8a88a));al.rotation.x=-Math.PI/2;al.position.set(0,.03,D/2+vd+2.1);g.add(al);
  const fl=new THREE.InstancedMesh(new THREE.SphereGeometry(.16,5,4),new THREE.MeshLambertMaterial({color:0xffffff}),90),Mx=new THREE.Matrix4(),C=new THREE.Color(),pal=[0xd8304a,0xf0a020,0xe86aa8,0xf4f0e8,0x9a50c0];
  for(let k=0;k<90;k++){const s=k%2?1:-1,px=s*(1+Math.random()*3.8),pz=D/2+vd+.5+Math.random()*3.4;Mx.makeTranslation(px,.18+Math.random()*.35,pz);fl.setMatrixAt(k,Mx);fl.setColorAt(k,C.setHex(pal[k%pal.length]))}g.add(fl);
  const feu=new THREE.InstancedMesh(new THREE.SphereGeometry(.5,6,4),M(0x4a7a3a),10);for(let k=0;k<10;k++){const s=k%2?1:-1;Mx.compose(new THREE.Vector3(s*(1.2+Math.random()*3.4),.15,D/2+vd+.6+Math.random()*3),new THREE.Quaternion(),new THREE.Vector3(1,.6,1));feu.setMatrixAt(k,Mx)}g.add(feu)}
 // le guétali, au coin de la barrière : un petit kiosque à toit pointu d'où l'on regarde passer la rue
 if(i%2===0){const gx=-4.6,gz=zb-.9;B(1.6,.12,1.6,bois,gx,.35,gz);for(const [a,b] of [[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]])B(.1,1.7,.1,blanc,gx+a,1.2,gz+b);const tg=new THREE.Mesh(new THREE.ConeGeometry(1.35,1.1,4),toitM);tg.rotation.y=Math.PI/4;tg.position.set(gx,2.6,gz);g.add(tg)}
 return g}
function thermesHB675(x,z){const g=new THREE.Group();g.userData.hb675c=1;g.position.set(x,-.5,z);const pi=new THREE.MeshLambertMaterial({color:0x8a8478});
 const B=(w,h,d,px,pz,ry)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),pi);o.position.set(px,h/2,pz);o.rotation.y=ry||0;g.add(o)};
 B(12,1.3,.6,0,-4);B(.6,.9,8,-6,0);B(5,1.8,.6,-3,4);B(.6,2.4,.6,3.5,4);B(.6,1.1,.6,6,4);B(3,.5,2.2,1.5,0);
 // un bassin ancien, l'eau verte
 const ea=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.8),new THREE.MeshLambertMaterial({color:0x5a8a78}));ea.rotation.x=-Math.PI/2;ea.position.set(1.5,.52,0);g.add(ea);return g}
// Le car ne montre pas les tuiles de p452 (p497 bâtit une vraie route et cache le reste) : le bourg se pose sur la route de p497,
// le long des derniers tronçons du voyage vers Hell-Bourg, sur le relief réel, chaque case tournée vers la route.
{const r0=route497;route497=function(o,R){const r=r0.apply(this,arguments);try{hb675(o)}catch(e){console.warn('p675',e)}return r}}
function hb675(o){const cfg=o.cfg||{},A=cfg.arr||[],P=ROUTE497.P,G=ROUTE497.G;if(!P||!G||!A.length||A[A.length-1].n!=='Hell-Bourg')return;
 // les tronçons font 60 m, après 30 m de départ (le plan de p497)
 let nt=0;A.forEach(a=>nt+=a.k==='gare'?3:5);const i0=30+60*(nt-2),i1=Math.min(P.length-1,30+60*nt+90);
 const larg=p=>p.une?3.4:p.ep?7.2:4.6,H=(X,Z,p)=>{const h=ROUTE497.HG?ROUTE497.HG(X,Z):null;return h!=null?h:p.y};
 const pos=[];let cote=1;for(let i=i0;i<i1;i+=17){const p=P[i];if(!p)break;cote=-cote;const nx=Math.cos(p.th),nz=Math.sin(p.th),o2=cote*(larg(p)/2+12.5),X=p.x+nx*o2,Z=p.z+nz*o2;
  // la case regarde la route : son +z local vers l'axe de la route
  const ry=Math.atan2(-nx*cote,-nz*cote),c=caseHB675(X,Z,ry,pos.length);c.position.y=H(X,Z,p)-.05;G.add(c);pos.push([X,Z])}
 // les thermes, en ruine, à l'écart, au bout du bourg
 {const p=P[Math.min(P.length-1,i1-20)],nx=Math.cos(p.th),nz=Math.sin(p.th),X=p.x-nx*22,Z=p.z-nz*22,t=thermesHB675(X,Z);t.position.y=H(X,Z,p);t.rotation.y=-p.th;G.add(t);pos.push([X,Z])}
 // la clairière : on retire touffes, cannes et arbres autour des cases (y compris ceux chargés plus tard)
 const pres=(x,z)=>pos.some(([X,Z])=>Math.hypot(X-x,Z-z)<11.5);
 const tond=()=>G.traverse(m=>{if(!m.isInstancedMesh||m.userData.hb675||m.parent!==G)return;m.userData.hb675=1;const Mx=new THREE.Matrix4(),Pv=new THREE.Vector3(),Q=new THREE.Quaternion(),S=new THREE.Vector3();let ch=0;
  for(let k=0;k<m.count;k++){m.getMatrixAt(k,Mx);Mx.decompose(Pv,Q,S);if(pres(Pv.x,Pv.z)){Mx.compose(Pv,Q,new THREE.Vector3(0,0,0));m.setMatrixAt(k,Mx);ch=1}}if(ch)m.instanceMatrix.needsUpdate=true});
 tond();setTimeout(tond,1500);setTimeout(tond,5000);setTimeout(tond,12000);
 // et les bâtiments chargés par p497 (cases de gare, modèles) qui tomberaient sur une case de Hell-Bourg
 const ote=()=>G.children.slice().forEach(c=>{if(c.userData.hb675c||c.isInstancedMesh||!c.position)return;if(c.isGroup||c.type==='Object3D'){if(pres(c.position.x,c.position.z)&&!(c.children[0]&&c.children[0].userData&&c.children[0].userData.th675))G.remove(c)}});
 setTimeout(ote,1500);setTimeout(ote,6000);
 ROUTE497.hb675=pos.length;ROUTE497.hb675i=i0}
