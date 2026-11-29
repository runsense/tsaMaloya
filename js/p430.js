
// ===== p430 : l'espion des Hauts en incarnation — les mêmes missions (cartes ESP279.M), en 3D : habitation construite case par case,
// personnages animés, gardes et maître avec leur cône de vue, nuit où l'on ne voit que ce qui est proche. La logique reste celle de p279 :
// rondes, déguisement (trompe les gardes, jamais le maître), crochet, couteau de dos, fusil d'un seul coup, objectif puis sortie. =====
const ESP430={T:2.6};
function esp3D430(k,fin){const D=ESP279.M[k]||ESP279.M.registre,T=ESP430.T;window.BTUON=1;
 const el=document.createElement('div');el.id='esp279';el.style.cssText='position:fixed;inset:0;z-index:96;background:#000;color:#f2ead6;font:14px system-ui;user-select:none';
 el.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;display:block"></canvas><div id="espN" style="position:absolute;inset:0;pointer-events:none"></div>'+
  '<div style="position:absolute;left:0;right:0;top:0;padding:8px 12px;background:#14110ddd;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b>🕵 '+D.n+'</b><small style="opacity:.75">'+D.lieu+'</small><span id="espI" style="margin-left:auto"></span><button class="bt sec" id="espQ" style="margin:0">Quitter</button></div>'+
  '<div id="espD" style="position:absolute;left:50%;top:48px;transform:translateX(-50%);width:220px;height:8px;background:#0008;border-radius:4px;overflow:hidden"><i style="display:block;height:100%;width:0;background:#d83a26"></i></div>'+
  '<div id="espP" style="position:absolute;left:0;right:0;bottom:0;padding:8px 12px;background:#14110ddd"></div>';
 document.body.appendChild(el);const stl=document.createElement('style');stl.textContent='#radio222,#radio222p,#fig263b,#jour90,#aube90,#mus438b{display:none!important}';document.head.appendChild(stl);
 const cv=el.querySelector('canvas');let R;try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){el.remove();stl.remove();window.BTUON=0;return ESP279.ouvrir(k,fin)}
 R.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
 const MP=D.map.map(r=>r.split('')),RW=MP[0].length,RH=MP.length;let hx=1.5,hy=1.5;MP.forEach((r,y)=>r.forEach((c,xx)=>{if(c==='h'){hx=xx+.5;hy=y+.5;r[xx]='.'}}));
 const dur=c=>c==='#'||c==='M'||c==='E'||c==='K'||c==='c'||c==='D';const tile=(a,b)=>(MP[b]&&MP[b][a])||'#';const passe=(a,b)=>!dur(tile(a,b));
 const wx=x=>(x-RW/2)*T,wz=y=>(y-RH/2)*T;
 const nuit=!!D.fog;
 // ---------- la scène ----------
 const S=new THREE.Scene(),sky=nuit?0x0a0f1c:0x9fbfc8;R.setClearColor(sky);S.fog=new THREE.Fog(sky,nuit?40:80,nuit?90:180);
 const cam=new THREE.PerspectiveCamera(50,1,.1,400);
 S.add(new THREE.HemisphereLight(nuit?0x5a6a8a:0xe6f0e8,nuit?0x101418:0x3a3a2a,nuit?.55:.95));const sun=new THREE.DirectionalLight(nuit?0xa8b8e0:0xfff0d0,nuit?.45:.8);sun.position.set(-30,60,20);S.add(sun);
 const mat=c=>new THREE.MeshLambertMaterial({color:c});
 {const g=new THREE.PlaneGeometry(RW*T+120,RH*T+120,40,30).rotateX(-Math.PI/2),pa=g.attributes.position,col=new Float32Array(pa.count*3);
  for(let i=0;i<pa.count;i++){const x=pa.getX(i),z=pa.getZ(i),dedans=Math.abs(x)<RW*T/2&&Math.abs(z)<RH*T/2,n=.9+.15*Math.sin(x*.7)*Math.cos(z*.5);const c=dedans?[.42*n,.34*n,.24*n]:[.17*n,.26*n,.13*n];col.set(c,i*3);if(!dedans)pa.setY(i,.3*Math.sin(x*.2)*Math.cos(z*.3))}
  g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();const sol=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true}));sol.name='sol';S.add(sol)}
 // forêt autour de l'habitation
 {const n=220,ig=new THREE.InstancedMesh(new THREE.ConeGeometry(1.6,5.5,7),mat(0x1f3a1c),n),tr=new THREE.InstancedMesh(new THREE.CylinderGeometry(.18,.25,1.6,6),mat(0x4a3420),n),m=new THREE.Matrix4();let s=17;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};
  for(let i=0;i<n;i++){let x,z;do{x=(r()-.5)*(RW*T+100);z=(r()-.5)*(RH*T+100)}while(Math.abs(x)<RW*T/2+3&&Math.abs(z)<RH*T/2+3);const sc=.7+r()*.7;m.makeScale(sc,sc,sc).setPosition(x,2.75*sc+1.2,z);ig.setMatrixAt(i,m);m.makeScale(sc,sc,sc).setPosition(x,.8*sc,z);tr.setMatrixAt(i,m)}S.add(ig);S.add(tr)}
 // composantes connexes d'un même type (une maison = un bloc)
 const vu={},blocs=[];for(let j=0;j<RH;j++)for(let i=0;i<RW;i++){const c=MP[j][i];if(!'MEK'.includes(c)||vu[i+','+j])continue;const L=[[i,j]];vu[i+','+j]=1;let i0=i,i1=i,j0=j,j1=j;for(let q=0;q<L.length;q++){const [a,b]=L[q];i0=Math.min(i0,a);i1=Math.max(i1,a);j0=Math.min(j0,b);j1=Math.max(j1,b);[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const na=a+dx,nb=b+dy;if(tile(na,nb)===c&&!vu[na+','+nb]){vu[na+','+nb]=1;L.push([na,nb])}})}blocs.push({c,i0,i1,j0,j1})}
 blocs.forEach(B=>{const w=(B.i1-B.i0+1)*T-.3,d=(B.j1-B.j0+1)*T-.3,cx=wx(B.i0+(B.i1-B.i0+1)/2),cz=wz(B.j0+(B.j1-B.j0+1)/2),g=new THREE.Group();g.position.set(cx,0,cz);
  if(B.c==='K'){const r=Math.min(w,d)/2;const mur=new THREE.Mesh(new THREE.CylinderGeometry(r*.85,r*.9,1.9,10),mat(0x8a6a44));mur.position.y=.95;g.add(mur);const toit=new THREE.Mesh(new THREE.ConeGeometry(r*1.15,2.2,10),mat(0xc8a868));toit.position.y=2.9;g.add(toit);const p=new THREE.Mesh(new THREE.PlaneGeometry(.8,1.4),mat(0x2a1a10));p.position.set(0,.7,r*.86);g.add(p)}
  else{const h=B.c==='M'?3.4:2.8;const mur=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(B.c==='M'?0xe8dcc4:0x7a5a3a));mur.position.y=h/2;g.add(mur);
   const toit=new THREE.Mesh(new THREE.ConeGeometry(Math.SQRT1_2,1,4,1),mat(B.c==='M'?0xa84a34:0x5a5a58));toit.rotation.y=Math.PI/4;toit.scale.set(w*1.08,B.c==='M'?2.4:1.6,d*1.08);toit.position.y=h+(B.c==='M'?1.2:.8);g.add(toit);
   if(B.c==='M'){for(let q=0;q<Math.floor(w/2.2);q++){const f=new THREE.Mesh(new THREE.PlaneGeometry(.8,1.2),mat(0x3a5a6a));f.position.set(-w/2+1.4+q*2.2,1.9,d/2+.01);g.add(f)}const v=new THREE.Mesh(new THREE.BoxGeometry(w+1.6,.25,1.8),mat(0x8a7a64));v.position.set(0,.12,d/2+.9);g.add(v)}
   else{for(let q=1;q<6;q++){const l=new THREE.Mesh(new THREE.BoxGeometry(.06,h,d+.02),mat(0x4a3420));l.position.set(-w/2+q*w/6,h/2,0);g.add(l)}}}
  S.add(g)});
 // palissade, murs de la case du commandeur, porte fermée, cannes
 const PORTES={};{let np=0,nb=0;for(let j=0;j<RH;j++)for(let i=0;i<RW;i++){const c=MP[j][i];if(c==='#')np++;if(c==='b')nb++}
  const pal=new THREE.InstancedMesh(new THREE.CylinderGeometry(.15,.18,2,6),mat(0x5a4428),np*5),rail=new THREE.InstancedMesh(new THREE.BoxGeometry(T,.12,.1),mat(0x4a3420),np*2),can=new THREE.InstancedMesh(new THREE.BoxGeometry(.06,2.5,.06),mat(0x6a9a40),nb*16),fe=new THREE.InstancedMesh(new THREE.PlaneGeometry(.35,.07),new THREE.MeshLambertMaterial({color:0x3e6a28,side:THREE.DoubleSide}),nb*16),m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();let ip=0,ic=0;let s=41;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};
  for(let j=0;j<RH;j++)for(let i=0;i<RW;i++){const c=MP[j][i],X=wx(i+.5),Z=wz(j+.5);
   if(c==='#'){const hor=tile(i-1,j)==='#'||tile(i+1,j)==='#';for(let k2=0;k2<5;k2++){const o=(k2-2)*T/5;m.makeTranslation(X+(hor?o:0)+(r()-.5)*.06,1+(r()-.5)*.12,Z+(hor?0:o)+(r()-.5)*.06);pal.setMatrixAt(ip++,m)}for(let k2=0;k2<2;k2++){m.makeRotationY(hor?0:Math.PI/2).setPosition(X,.7+k2*.9,Z);rail.setMatrixAt(np*0+(ip/5-1)*2+k2,m)}}
   else if(c==='b'){for(let k2=0;k2<16;k2++){const x=X+(r()-.5)*T*.9,z=Z+(r()-.5)*T*.9,h=.8+r()*.4;e.set((r()-.5)*.25,r()*3,(r()-.5)*.25);q.setFromEuler(e);m.compose(new THREE.Vector3(x,1.25*h,z),q,new THREE.Vector3(1,h,1));can.setMatrixAt(ic,m);e.set(-.9,r()*6,0);q.setFromEuler(e);m.compose(new THREE.Vector3(x,2.3*h,z),q,new THREE.Vector3(1.2,1,1));fe.setMatrixAt(ic++,m)}}
   else if(c==='c'||c==='D'){const b=new THREE.Mesh(new THREE.BoxGeometry(T,2.3,T),mat(c==='D'?0x8a5a2a:0x6e5236));b.position.set(X,1.15,Z);S.add(b);if(c==='D'){const sp=txt430('🔒',64);sp.position.set(X,2.9,Z);sp.scale.set(1,1,1);S.add(sp);PORTES[i+','+j]=[b,sp]}}}
  S.add(pal);S.add(rail);S.add(can);S.add(fe)}
 // objectif, sortie, fusil, habits
 const OBJ={};for(let j=0;j<RH;j++)for(let i=0;i<RW;i++){const c=MP[j][i],X=wx(i+.5),Z=wz(j+.5);
  if(c==='O'){const g=new THREE.Group();const an=new THREE.Mesh(new THREE.RingGeometry(.6,1,24).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:.8}));an.position.y=.05;g.add(an);const sp=txt430(D.but==='rite'?'✦':'✉',96);sp.position.y=2;g.add(sp);const L=new THREE.PointLight(0xffc870,1.2,9);L.position.y=1.5;g.add(L);g.position.set(X,0,Z);S.add(g);OBJ.O=g}
  if(c==='X'){const g=new THREE.Group();const an=new THREE.Mesh(new THREE.RingGeometry(.7,1.1,24).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xf0f0d0,transparent:true,opacity:.6}));an.position.y=.05;g.add(an);const sp=txt430('sortie',72,1);sp.position.y=1.8;g.add(sp);g.position.set(X,0,Z);S.add(g);OBJ.X=g}
  if(c==='F'){const f=new THREE.Mesh(new THREE.BoxGeometry(.08,.08,1.5),mat(0x3a2a1a));f.rotation.x=-1.1;f.position.set(X,.7,Z-.3);S.add(f);OBJ.F=f}
  if(c==='V'){const v=new THREE.Mesh(new THREE.BoxGeometry(.7,.25,.5),mat(0xd8d0c0));v.position.set(X,.13,Z);S.add(v);OBJ.V=v}}
 // ---------- les personnages ----------
 const G={h:{x:hx,y:hy,path:[],det:0,deg:null,fusil:false,tir:1,crochet:0,dir:0,mv:0},g:D.g.map(p=>({p,i:0,x:p[0][0]+.5,y:p[0][1]+.5,dir:0,att:0,ko:false,bruit:null,m:false})),mode:null,obj:false,rite:0,fini:false,ok:false,t:0,msg:D.t,vet:{}};
 if(D.m)G.g.push({p:D.m,i:0,x:D.m[0][0]+.5,y:D.m[0][1]+.5,dir:0,att:0,ko:false,bruit:null,m:true});
 const perso=(o,m)=>{o.root=null;o.clip='';try{p3Charge(m);const at=()=>{if(stop)return;if(!P3.buf[m]){if(P3.ok[m]===0)return;setTimeout(at,250);return}p3Instance(m).then(X=>{if(stop)return;o.root=X.g.scene;o.anim=X.g.animations;o.mx=X.mx;S.add(o.root)}).catch(()=>{})};at()}catch(e){}};
 const jouer=(o,c,once)=>{if(!o.mx||o.clip===c)return;const a=(o.anim||[]).find(x=>x.name===c)||(o.anim||[]).find(x=>x.name==='repos_debout');if(!a)return;o.mx.stopAllAction();const ac=o.mx.clipAction(a);if(once){ac.setLoop(THREE.LoopOnce);ac.clampWhenFinished=true}ac.reset().play();o.clip=c};
 let stop=false;perso(G.h,'jeune_pagne');G.g.forEach(g=>perso(g,g.m?'p7_colon':'milicien'));
 // cônes de vue
 G.g.forEach(g=>{const n=18,geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array((n+2)*3),3));const idx=[];for(let q=1;q<=n;q++)idx.push(0,q,q+1);geo.setIndex(idx);
  g.cone=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:g.m?0xe03c28:0xf0d250,transparent:true,opacity:.28,depthWrite:false,side:THREE.DoubleSide}));g.cone.frustumCulled=false;S.add(g.cone)});
 // ---------- la logique (celle de p279) ----------
 function chemin(tx,ty){const h=G.h,sx=Math.floor(h.x),sy=Math.floor(h.y);if(!passe(tx,ty))return [];const prev={},kk=(a,b)=>a+','+b,f=[[sx,sy]];prev[kk(sx,sy)]=null;while(f.length){const [a,b]=f.shift();if(a===tx&&b===ty)break;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const na=a+dx,nb=b+dy;if(!(kk(na,nb) in prev)&&passe(na,nb)){prev[kk(na,nb)]=[a,b];f.push([na,nb])}}}if(!(kk(tx,ty) in prev))return [];const P=[];let u=[tx,ty];while(u){P.unshift([u[0]+.5,u[1]+.5]);u=prev[kk(u[0],u[1])]}return P.slice(1)}
 function vue(a,b,c,d){const n=Math.ceil(Math.hypot(c-a,d-b)*3);for(let i=1;i<n;i++){const t=i/n,X=Math.floor(a+(c-a)*t),Y=Math.floor(b+(d-b)*t);if(dur(tile(X,Y)))return false}return true}
 const voit=(g,h)=>{if(g.ko)return 0;const dx=h.x-g.x,dy=h.y-g.y,d=Math.hypot(dx,dy),RR=g.m?6:5.5;if(d>RR)return 0;const t=tile(Math.floor(h.x),Math.floor(h.y));if(t==='b'&&d>1.6)return 0;let da=Math.atan2(dy,dx)-g.dir;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)>.62&&d>1.2)return 0;if(!vue(g.x,g.y,h.x,h.y))return 0;let v=1.6-d/RR;
  if(h.deg&&!g.m){const champ=t==='b'||Math.floor(h.y)<=3;v*=(h.deg==='champ'?(champ?.08:.4):(champ?.4:.1))}if(g.m&&h.deg)v*=1.4;return v};
 const bruit=(X,Y,RR)=>G.g.forEach(g=>{if(!g.ko&&Math.hypot(g.x-X,g.y-Y)<RR){g.bruit=[X,Y];g.att=0}});
 const libre=(x,y)=>{const r=.26;return passe(Math.floor(x-r),Math.floor(y-r))&&passe(Math.floor(x+r),Math.floor(y-r))&&passe(Math.floor(x-r),Math.floor(y+r))&&passe(Math.floor(x+r),Math.floor(y+r))};
 const K={};let yaw=0,pitch=.95,dist=32,pan=[0,0];
 function maj(dt){if(G.fini)return;G.t+=dt;const h=G.h;const sp0=(tile(Math.floor(h.x),Math.floor(h.y))==='b'?1.4:2.3);
  // clavier : ZQSD / WASD / flèches, par rapport à la caméra
  let ix=0,iy=0;if(K.z||K.w||K.arrowup)iy-=1;if(K.s||K.arrowdown)iy+=1;if(K.q||K.a||K.arrowleft)ix-=1;if(K.d||K.arrowright)ix+=1;
  h.mv=0;if(ix||iy){h.path=[];const L=Math.hypot(ix,iy),c=Math.cos(yaw),s=Math.sin(yaw),mx=(ix*c+iy*s)/L,my=(-ix*s+iy*c)/L,st=sp0*dt;if(libre(h.x+mx*st,h.y))h.x+=mx*st;if(libre(h.x,h.y+my*st))h.y+=my*st;h.dir=Math.atan2(my,mx);h.mv=1;pan[0]*=.9;pan[1]*=.9}
  else if(h.path.length){const [px,py]=h.path[0],dx=px-h.x,dy=py-h.y,d=Math.hypot(dx,dy),st=sp0*dt;if(d<=st){h.x=px;h.y=py;h.path.shift()}else{h.x+=dx/d*st;h.y+=dy/d*st}h.dir=Math.atan2(dy,dx);h.mv=1}
  if(h.mv&&G.mode==='crochet'){G.mode=null;h.crochet=0;G.msg='Vous avez bougé : le crochet a glissé.';ui()}
  const t=tile(Math.floor(h.x),Math.floor(h.y));
  if(t==='F'&&!h.fusil){h.fusil=true;MP[Math.floor(h.y)][Math.floor(h.x)]='.';if(OBJ.F)OBJ.F.visible=false;G.msg='Un fusil oublié contre la palissade : un seul coup (touche F), et tout le monde l’entendra.';ui()}
  if(t==='V'&&!G.vet.v){G.vet.v=1;MP[Math.floor(h.y)][Math.floor(h.x)]='.';if(OBJ.V)OBJ.V.visible=false;G.msg='Des habits de travail : vous pouvez vous déguiser en cafre de champ ou de maison. Mais le maître connaît chacun de ses esclaves.';ui()}
  if(G.mode==='crochet'){h.crochet+=dt;if(h.crochet>=2){const p=G.porte;MP[p[1]][p[0]]='.';const P=PORTES[p[0]+','+p[1]];if(P)P.forEach(o=>o.visible=false);G.mode=null;h.crochet=0;G.msg='La serrure cède sans un bruit.';ui()}}
  G.g.forEach(g=>{if(g.ko)return;let cible=null;if(g.bruit)cible=g.bruit;else if(g.p.length>1)cible=[g.p[g.i][0]+.5,g.p[g.i][1]+.5];g.mv=0;
   if(g.att>0){g.att-=dt;g.dir+=dt*1.3;if(g.att<=0&&g.bruit&&g.bruit.vu)g.bruit=null;return}
   if(cible){const dx=cible[0]-g.x,dy=cible[1]-g.y,d=Math.hypot(dx,dy);if(d<.1){if(g.bruit){g.bruit.vu=1;g.att=2}else{g.i=(g.i+1)%g.p.length;g.att=.8}}else{const sp=(g.m?1.1:1.5)*dt;g.dir=Math.atan2(dy,dx);g.x+=dx/d*Math.min(d,sp);g.y+=dy/d*Math.min(d,sp);g.mv=1}}else g.dir+=dt*.8});
  let v=0,parM=false;G.g.forEach(g=>{const w=voit(g,h);if(w>v){v=w;parM=g.m}});if(v>0)h.det=Math.min(1,h.det+dt*v*1.1*(typeof acc442==='function'?acc442().det:1));else h.det=Math.max(0,h.det-dt*.4);
  if(h.det>=1){G.fini=true;G.ok=false;G.msg=parM&&h.deg?'Le maître vous regarde : « Toi, je ne te connais pas. » Il appelle la garde. La mission échoue.':'Alerte ! On vous a vu. La mission échoue.';ui()}
  if(!G.obj&&t==='O'){if(D.but==='rite'){G.rite+=dt;if(G.rite>=2){G.obj=true;G.msg='La poudre est mouillée : les fusils ne partiront pas demain. Vite, la sortie.';ui()}}else{G.obj=true;G.msg=k==='messager'?'Elle a entendu : la nuit de la nouvelle lune, par la ravine. Repartez par la sortie.':k==='geole'?'La porte de la geôle s’ouvre : il vous suit. La ravine, vite.':'C’est fait. Rejoignez la sortie.';if(OBJ.O)OBJ.O.visible=false;ui()}}else if(t!=='O')G.rite=Math.max(0,G.rite-dt);
  if(G.obj&&t==='X'){G.fini=true;G.ok=true;G.msg='Mission réussie : '+D.n+'.';ui()}}
 // ---------- actions ----------
 function couteau(){const h=G.h;let best=null,bd=9;G.g.forEach(g=>{if(g.ko)return;const d=Math.hypot(g.x-h.x,g.y-h.y);if(d<bd){bd=d;best=g}});
  if(!best||bd>1.6){G.msg='Personne à portée : approchez-vous d’un garde, par-derrière.';ui();return}let da=Math.atan2(h.y-best.y,h.x-best.x)-best.dir;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)<1.2){G.msg='Il vous fait face : prenez-le de dos.';ui();return}
  best.ko=true;jouer(best,'chute_mort',1);if(best.cone)best.cone.visible=false;G.msg=best.m?'Le couteau, par-derrière : le maître tombe sans un cri.':'Le couteau, par-derrière : il tombe sans un cri.';ui()}
 function crocheter(){const h=G.h,a=Math.floor(h.x),b=Math.floor(h.y);const p=[[a+1,b],[a-1,b],[a,b+1],[a,b-1]].find(([i,j])=>tile(i,j)==='D');if(!p){G.msg='Aucune porte fermée à côté de vous.';ui();return}G.mode='crochet';G.porte=p;h.crochet=0;G.msg='Vous crochetez la serrure… (2 secondes, ne bougez pas)';ui()}
 function tirer(){const h=G.h;if(!h.fusil||!h.tir){G.msg='Pas de fusil chargé.';ui();return}let best=null,bd=99;G.g.forEach(g=>{if(g.ko)return;const d=Math.hypot(g.x-h.x,g.y-h.y);if(d<=5&&vue(h.x,h.y,g.x,g.y)&&d<bd){bd=d;best=g}});if(!best){G.msg='Personne en vue, assez près.';ui();return}
  best.ko=true;jouer(best,'chute_mort',1);if(best.cone)best.cone.visible=false;h.tir=0;bruit(h.x,h.y,9);G.msg=best.m?'Le coup part : le maître tombe. Toute l’habitation a entendu.':'Le coup part. Toute l’habitation a entendu : ils arrivent.';ui()}
 function habit(q){if(!G.vet.v)return;G.h.deg=q;G.msg=q?'Vous voilà en cafre de '+q+'. Les gardes ne vous regardent plus — le maître, si.':'Vous reprenez vos habits.';ui()}
 // ---------- interface ----------
 function ui(){const P=el.querySelector('#espP'),h=G.h;el.querySelector('#espI').textContent=(h.deg?'déguisé en cafre de '+h.deg:'à visage découvert')+(h.fusil?' · fusil '+(h.tir?'chargé':'vide'):'');
  let b='<button class="bt sec" data-a="c">🔪 Couteau [Espace]</button> <button class="bt sec" data-a="k">🔓 Crocheter [E]</button>'+(h.fusil&&h.tir?' <button class="bt sec" data-a="f">🔫 Tirer [F]</button>':'')+(G.vet.v?' <button class="bt sec" data-a="hc">👕 Cafre de champ</button> <button class="bt sec" data-a="hm">👕 Cafre de maison</button> <button class="bt sec" data-a="h0">Sans déguisement</button>':'');
  if(G.fini)b='<button class="bt" data-a="fin">Continuer</button>';
  P.innerHTML='<p style="margin:0 0 6px">'+G.msg+'</p><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">'+b+'<small style="opacity:.65">ZQSD ou flèches : marcher · clic au sol : y aller · clic droit glissé : tourner la vue · molette : zoom · cônes jaunes : gardes · cône rouge : le maître</small></div>';
  P.querySelectorAll('button').forEach(x=>x.onclick=()=>{const a=x.dataset.a;if(a==='c')couteau();if(a==='k')crocheter();if(a==='f')tirer();if(a==='hc')habit('champ');if(a==='hm')habit('maison');if(a==='h0')habit(null);if(a==='fin')quit()})}
 const kd=e=>{const q=(e.key||'').toLowerCase();if(q==='escape'){quit();return}if(G.fini)return;if(q===' '){e.preventDefault();couteau();return}if(q==='e'){crocheter();return}if(q==='f'){tirer();return}K[q]=1};
 const ku=e=>{K[(e.key||'').toLowerCase()]=0};addEventListener('keydown',kd);addEventListener('keyup',ku);
 // souris : clic = y aller ; clic droit glissé = tourner ; molette = zoom vers le pointeur
 const ray=new THREE.Raycaster(),pl=new THREE.Plane(new THREE.Vector3(0,1,0),0),v3=new THREE.Vector3();
 const solSous=ev=>{const r=cv.getBoundingClientRect();ray.setFromCamera({x:(ev.clientX-r.left)/r.width*2-1,y:-(ev.clientY-r.top)/r.height*2+1},cam);return ray.ray.intersectPlane(pl,v3)?v3.clone():null};
 let drag=null;cv.oncontextmenu=e=>e.preventDefault();
 cv.onmousedown=e=>{if(e.button===2||e.button===1){drag=[e.clientX,e.clientY,yaw,pitch];e.preventDefault()}};addEventListener('mouseup',()=>drag=null);
 cv.onmousemove=e=>{if(!drag)return;yaw=drag[2]-(e.clientX-drag[0])*.006;pitch=Math.max(.45,Math.min(1.35,drag[3]+(e.clientY-drag[1])*.004))};
 cv.onclick=e=>{if(G.fini)return;const p=solSous(e);if(!p)return;const tx=Math.floor(p.x/T+RW/2),ty=Math.floor(p.z/T+RH/2);if(tx<0||ty<0||tx>=RW||ty>=RH)return;const tt=tile(tx,ty);
  if(tt==='M'||tt==='E'){G.msg=tt==='M'?'La maison du maître : on n’y entre pas.':'L’entrepôt : on n’y entre pas.';ui();return}
  if(tt==='D'){const h=G.h;if(Math.hypot(tx+.5-h.x,ty+.5-h.y)>1.6){const v=[[tx+1,ty],[tx-1,ty],[tx,ty+1],[tx,ty-1]].find(([a,b])=>passe(a,b));if(v)G.h.path=chemin(v[0],v[1]);G.msg='Approchez de la porte, puis touche E pour crocheter.';ui();return}crocheter();return}
  G.h.path=chemin(tx,ty);if(!G.h.path.length&&!(Math.floor(G.h.x)===tx&&Math.floor(G.h.y)===ty)){G.msg='On ne passe pas par là.';ui()}};
 cv.addEventListener('wheel',e=>{e.preventDefault();const p=solSous(e),k2=Math.exp(e.deltaY*.0012),nd=Math.max(8,Math.min(60,dist*k2));if(p){const hxw=wx(G.h.x)+pan[0],hzw=wz(G.h.y)+pan[1],f=1-nd/dist;pan[0]+=(p.x-hxw)*f;pan[1]+=(p.z-hzw)*f}dist=nd},{passive:false});
 // ---------- rendu ----------
 const nuitV=el.querySelector('#espN');
 function taille(){const W=innerWidth,H=innerHeight;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}taille();addEventListener('resize',taille);
 const pose=(o,x,y,dir,clip)=>{if(!o.root)return;o.root.position.set(wx(x),0,wz(y));const vx=Math.cos(dir),vy=Math.sin(dir);o.root.rotation.y=Math.atan2(vx,vy);if(clip)jouer(o,clip)};
 let t0=performance.now();
 function boucle(t){if(stop)return;const dt=Math.min(.1,(t-t0)/1000);t0=t;for(let r=dt;r>1e-4;r-=.05)maj(Math.min(.05,r));
  const h=G.h,enCanne=tile(Math.floor(h.x),Math.floor(h.y))==='b';pose(h,h.x,h.y,h.dir,G.fini&&!G.ok?'repos_debout':G.mode==='crochet'?'cueillir':h.mv?(enCanne?'marche':'marche'):(enCanne?'cacher':'repos_debout'));if(h.mx)h.mx.update(dt);
  G.g.forEach(g=>{if(!g.ko)pose(g,g.x,g.y,g.dir,g.mv?'marche':g.m?'colon_inspecte':'garde');else pose(g,g.x,g.y,g.dir,null);if(g.mx)g.mx.update(dt);
   const vis=!nuit||Math.hypot(g.x-h.x,g.y-h.y)<=6.5;if(g.root)g.root.visible=vis;
   if(g.cone){g.cone.visible=!g.ko&&vis;if(g.cone.visible){const A=g.cone.geometry.attributes.position,RR=g.m?6:5.5,n=18;A.setXYZ(0,wx(g.x),.06,wz(g.y));for(let q=0;q<=n;q++){const a=g.dir-.62+1.24*q/n;let r=RR;for(let s2=.2;s2<=RR;s2+=.2){if(dur(tile(Math.floor(g.x+Math.cos(a)*s2),Math.floor(g.y+Math.sin(a)*s2)))){r=s2;break}}A.setXYZ(q+1,wx(g.x+Math.cos(a)*r),.06,wz(g.y+Math.sin(a)*r))}A.needsUpdate=true;g.cone.geometry.computeBoundingSphere()}}});
  if(OBJ.O)OBJ.O.rotation.y+=dt;
  const cx=wx(h.x)+pan[0],cz=wz(h.y)+pan[1];cam.position.set(cx+Math.sin(yaw)*Math.cos(pitch)*dist,Math.sin(pitch)*dist,cz+Math.cos(yaw)*Math.cos(pitch)*dist);cam.lookAt(cx,0,cz);
  R.render(S,cam);
  el.querySelector('#espD i').style.width=(h.det*100)+'%';
  if(nuit){const p=new THREE.Vector3(wx(h.x),0,wz(h.y)).project(cam),q=new THREE.Vector3(wx(h.x)+4.6*T,0,wz(h.y)).project(cam),W=innerWidth,H=innerHeight,X=(p.x+1)/2*W,Y=(1-p.y)/2*H,r=Math.max(60,Math.hypot((q.x-p.x)/2*W,(q.y-p.y)/2*H));
   nuitV.style.background='radial-gradient(circle at '+X+'px '+Y+'px, rgba(0,0,10,0) '+(r*.75)+'px, rgba(2,4,14,.88) '+(r*1.25)+'px)'}
  requestAnimationFrame(boucle)}
 function quit(silent){if(stop)return;stop=true;window.BTUON=0;removeEventListener('keydown',kd);removeEventListener('keyup',ku);removeEventListener('resize',taille);try{R.dispose()}catch(e){}el.remove();stl.remove();if(fin&&!silent)fin({ok:G.ok,mission:k})}
 el.querySelector('#espQ').onclick=()=>quit();ui();requestAnimationFrame(boucle);ESP430.cur={G,quit,cam,S};return {quit,G}}
function txt430(t,px,mot){const c=document.createElement('canvas'),x=c.getContext('2d');c.width=mot?256:128;c.height=128;x.font=(mot?'bold ':'')+px+'px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle=mot?'#f8f0d8':'#ffe2a0';x.shadowColor='#000';x.shadowBlur=8;x.fillText(t,c.width/2,64);
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));s.scale.set(mot?2.4:1.2,1.2,1);return s}
// l'espion des Hauts s'ouvre désormais en incarnation (la 2D reste en secours si le WebGL manque)
espionOuvrir=function(k,fin){const D=ESP279.M[k];const go=()=>esp3D430(k,fin);if(typeof introJeu==='function')introJeu({sur:'L’espion des Hauts',t:D.n,h:D.t,but:'Atteindre l’objectif, puis la sortie, sans être reconnu.',cmd:['ZQSD ou flèches : marcher · clic au sol : y aller','Clic droit glissé : tourner la vue · molette : zoom','E à côté d’une porte 🔒 : crocheter (2 s, sans bouger)','Espace : le couteau, sur un garde de dos','F : le fusil, si vous l’avez ramassé — un coup, tout le monde l’entend','Les habits : se déguiser en cafre de champ ou de maison (le maître, lui, vous reconnaîtra)','Échap : quitter']},ok=>{if(ok===false){window.BTUON=0;if(fin)fin(false);return}go()});else go()};
