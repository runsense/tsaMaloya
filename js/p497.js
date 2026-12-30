// ===== p497 : le car courant d'air roule sur une vraie route d'époque. Avant, le car restait sur un plat infini qui défilait
// (le monde glissait sous lui, rien ne montait, rien ne tournait vraiment). Maintenant la route est construite pour de bon,
// tronçon par tronçon, et le car la suit : il monte, il descend, il tourne, il penche — et le paysage tourne avec lui.
// Ce que montrent les tronçons (✅ ce qu'était la route des Hauts, dans les années 1920 à 1960) :
// · les lacets : virages en épingle à répétition, la pente sur le flanc, une borne blanche au bord du vide ;
// · les radiers : la route plonge dans la ravine et la traverse à gué sur une dalle de béton — sèche le plus souvent, elle devient
//   rivière sous les grosses pluies : on s'arrête, on attend que l'eau baisse, ou on passe dans l'eau ;
// · le passage à une voie sous la cascade (Salazie) : la route taillée dans le rempart, l'eau tombe sur le toit du car ;
// · la boue : route de terre, ornières, le car glisse et tangue ;
// · la vitesse, et l'alcool au volant : ✅ en France, aucun taux d'alcool n'était fixé pour conduire avant la loi de 1970
//   (0,8 g/L) ; dans le jeu, sur certains trajets, le chauffeur boit un coup de rhum en route (🎮) et le car louvoie. =====
const ROUTE497={};
{const i0=init493;init493=function(o){const R=i0.apply(this,arguments);try{if(o&&o.CAR&&o.monde)route497(o,R)}catch(e){console.warn('p497',e)}return R}}
function route497(o,R){const {sc,voit,cfg,monde}=o;/* v639 : « test final » — le relief du voyage précédent restait en mémoire (ROUTE497.HG) : au deuxième voyage en car de la partie, les talus et la canne du départ se calaient sur l'ancienne route et le car partait au fond d'une tranchée (vu à Saint-André après Cilaos). On repart de zéro à chaque voyage. */ROUTE497.HG=null;ROUTE497.P=null;ROUTE497.rl=0;ROUTE497.pt=null;const T=THREE,M=c=>new T.MeshLambertMaterial({color:c});
 // le plan des tronçons, comme p452 (60 m chacun ; une gare = 3 tronçons, le reste 5)
 const plan=[];(cfg.arr||[]).forEach((a,i)=>{const n=a.k==='gare'?3:5;for(let j=0;j<n;j++)plan.push({a:i,k:a.k,j,n})});const TU=60;
 const sal=cfg.cle493==='salazie',ivre=Math.random()<.45;R.ivre497=ivre;
 // ---------- 1. le tracé : courbure, pente et nature du sol, mètre par mètre ----------
 const P=[];let x=0,y=0,z=0,th=0;const pas=1;let sgn=1,casc=0,rad=0;
 const pousse=(L,kap,g,info)=>{for(let s=0;s<L;s+=pas){th+=kap*pas;x+=Math.sin(th)*pas;z-=Math.cos(th)*pas;y+=g*pas;P.push(Object.assign({x,y,z,th,g,kap},info||{}))}};
 pousse(30,0,0,{k:'gare'});
 plan.forEach((t,i)=>{const k=t.k;
  if(k==='gare'){pousse(TU,0,0,{k:'gare'});return}
  if(k==='canne'){const kk=(i%2?1:-1)*.012;pousse(30,kk,.02,{k});pousse(30,-kk,.03,{k});return}
  if(k==='ravine'){if(t.j===2&&rad<2){rad++;pousse(22,0,-.16,{k,rad:1});pousse(16,0,0,{k,rad:2});pousse(22,0,.16,{k,rad:1});return}
   // l'épingle : 22 m de montée puis un demi-tour de 12 m de rayon
   /* v514 : des virages qui ne se répètent pas — épingles de rayon et d'angle variables, courbes en S, longues traversées du flanc */
   const r=Math.random();if(r<.28){const kk=(Math.random()<.5?1:-1)*(.025+Math.random()*.03);pousse(20,kk,.09,{k,lac:Math.sign(kk)});pousse(20,-kk*1.2,.1,{k,lac:-Math.sign(kk)});pousse(20,kk*.6,.08,{k,lac:Math.sign(kk)});return}
   sgn=-sgn;const R=8.5+Math.random()*7,ang=Math.PI*(.8+Math.random()*.35),La=Math.max(6,Math.min(30,60-R*ang-6)),Lb=Math.max(0,60-La-R*ang);const g0=.08+Math.random()*.06;
   pousse(La*.6,sgn*.01*Math.random(),g0,{k,lac:sgn});pousse(La*.4,-sgn*.015*Math.random(),g0*1.1,{k,lac:sgn});pousse(R*ang,sgn/R,.04+Math.random()*.03,{k,lac:sgn,ep:1});if(Lb>0)pousse(Lb,(Math.random()-.5)*.02,g0,{k,lac:sgn});return}
  if(k==='cirque'){if(sal&&!casc){casc=1;pousse(TU,.01,.04,{k,casc:1,une:1});return}const kk=(i%2?1:-1)*.03;pousse(30,kk,.06,{k,lac:Math.sign(kk)});pousse(30,-kk,.06,{k,lac:-Math.sign(kk)});return}
  if(k==='foret'){const kk=(i%2?1:-1)*.035;const boue=i%3===1;pousse(30,kk,.07,{k,boue,lac:Math.sign(kk)});pousse(30,-kk,.06,{k,boue,lac:-Math.sign(kk)});return}
  if(k==='plaine'){pousse(TU,(i%2?1:-1)*.008,.03,{k});return}
  if(k==='geranium'){pousse(TU,(i%2?1:-1)*.012,-.06,{k});return}
  pousse(TU,0,.02,{k})});
 pousse(200,0,0,{k:'gare'});
 // le départ du car est au milieu du premier tronçon : s=0 ↔ P[30+30]
 const S0=60;
 // ---------- 2. la route et ses talus ----------
 const G=new T.Group();G.matrixAutoUpdate=false;sc.add(G);ROUTE497.G=G;monde.visible=false;
 const tex=(f,w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t};
 const terre=tex((g,w,h)=>{g.fillStyle='#9a5a38';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle='rgba('+(120+Math.random()*60|0)+','+(70+Math.random()*40|0)+','+(40+Math.random()*30|0)+','+Math.random()*.6+')';g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*4,2+Math.random()*4)}g.fillStyle='rgba(60,30,18,.35)';g.fillRect(w*.22,0,w*.1,h);g.fillRect(w*.68,0,w*.1,h)},128,128);
 const boueT=tex((g,w,h)=>{g.fillStyle='#4a3424';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle='rgba('+(80+Math.random()*40|0)+','+(60+Math.random()*30|0)+','+(40+Math.random()*20|0)+','+Math.random()*.7+')';g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,3+Math.random()*8,1+Math.random()*3,0,0,7);g.fill()}g.fillStyle='rgba(140,150,150,.35)';for(let i=0;i<14;i++){g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,8+Math.random()*10,3,0,0,7);g.fill()}},128,128);
 const herbeT=tex((g,w,h)=>{g.fillStyle='#4f6a34';g.fillRect(0,0,w,h);for(let i=0;i<1600;i++){g.fillStyle='rgba('+(50+Math.random()*60|0)+','+(80+Math.random()*60|0)+','+(30+Math.random()*30|0)+','+Math.random()*.7+')';g.fillRect(Math.random()*w,Math.random()*h,1,2+Math.random()*4)}},128,128);
 const rocheT=tex((g,w,h)=>{g.fillStyle='#5a5852';g.fillRect(0,0,w,h);for(let i=0;i<300;i++){const v=60+Math.random()*60|0;g.fillStyle='rgb('+v+','+(v-3)+','+(v-6)+')';g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,4+Math.random()*12,3+Math.random()*8,Math.random()*3,0,7);g.fill()}},128,128);
 // v511 : les vraies textures du jeu (photographies Poly Haven, CC0) plutôt que des aplats dessinés
 const TLx=(k,r)=>{try{if(typeof TEX125==='undefined'||!TEX125[k])return null;const t=new T.TextureLoader().load(TEX125[k]);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;if(r)t.repeat.set(r,r);return t}catch(e){return null}};
 const terre2=TLx('red_laterite_soil_stones'),boue2=TLx('mud_forest'),herbe2=TLx('leaves_forest_ground'),roche2=TLx('rock_ground'),gal2=TLx('ganges_river_pebbles');
 const terreR=terre2||terre,boueR=boue2||boueT,herbeR=herbe2||herbeT,rocheR=roche2||rocheT;
 // la canne et l'herbe : des touffes en plans croisés, peintes feuille à feuille (et non plus des cônes)
 const plante=(f,w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t};
 const canneTx=plante((g,w,h)=>{for(let i=0;i<9;i++){const x=w*(.1+i*.1)+Math.random()*8;g.strokeStyle=['#9aa050','#b8b060','#7a9040'][i%3];g.lineWidth=5;g.beginPath();g.moveTo(x,h);g.lineTo(x+(Math.random()-.5)*10,h*.25);g.stroke();for(let n=0;n<6;n++){g.strokeStyle='#5a3a20';g.lineWidth=1;g.beginPath();g.moveTo(x-3,h-n*h*.12);g.lineTo(x+3,h-n*h*.12);g.stroke()}
   for(let l=0;l<7;l++){const y=h*(.12+Math.random()*.4),dx=(Math.random()<.5?-1:1)*(30+Math.random()*40);g.strokeStyle=['#5f8f2e','#7aa83a','#4a7a26','#8ab04a'][l%4];g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+dx*.6,y-20,x+dx,y+30+Math.random()*30);g.stroke()}}},256,256);
 const herbeTx=plante((g,w,h)=>{for(let i=0;i<60;i++){const x=Math.random()*w,hh=h*(.4+Math.random()*.55);g.strokeStyle=['#5a7a30','#6f8f38','#4a6a28','#8a9a48','#a0a060'][i%5];g.lineWidth=1.5+Math.random()*2;g.beginPath();g.moveTo(x,h);g.quadraticCurveTo(x+(Math.random()-.5)*20,h-hh*.6,x+(Math.random()-.5)*40,h-hh);g.stroke()}},128,128);
 const croise=(lw,lh)=>{const a=new T.PlaneGeometry(lw,lh).translate(0,lh/2,0),b=a.clone().rotateY(Math.PI/2),c=a.clone().rotateY(Math.PI/4);const g=new T.BufferGeometry(),A=[a,b,c];const pos=[],uv=[],idx=[];let o2=0;A.forEach(q=>{pos.push(...q.attributes.position.array);uv.push(...q.attributes.uv.array);idx.push(...q.index.array.map(i=>i+o2));o2+=q.attributes.position.count});g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g};
 const larg=p=>p.une?3.4:p.ep?7.2:4.6;/* v514 : l'épingle est plus large (le car y braque, son arrière balaie) */
 // la chaussée : un ruban, coupé en morceaux selon le sol (terre / boue / béton du radier)
 const ruban=(i0,i1,mat,dh)=>{const pos=[],uv=[],idx=[];for(let i=i0;i<=i1;i++){const p=P[i],w=larg(p)/2,nx=Math.cos(p.th),nz=Math.sin(p.th);{const b1=(Math.sin(i*.9)*.5+Math.sin(i*2.3+1)*.3)*.05,b2=(Math.sin(i*1.1+2)*.5+Math.sin(i*2.9)*.3)*.05;pos.push(p.x-nx*w,p.y+(dh||0)+b1,p.z-nz*w,p.x+nx*w,p.y+(dh||0)+b2,p.z+nz*w);uv.push(0,i/1.6,w*2/1.6,i/1.6)}if(i<i1){const b=(i-i0)*2;idx.push(b,b+1,b+2,b+1,b+3,b+2)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();const m=new T.Mesh(g,mat);G.add(m);return m};
 {let d=0;const typ=p=>p.rad===2?'b':p.boue?'m':'t';for(let i=1;i<P.length;i++)if(typ(P[i])!==typ(P[d])||i===P.length-1){const t=typ(P[d]);ruban(Math.max(0,d-1),i,t==='b'?new T.MeshLambertMaterial({map:rocheR,color:0xd8d2c4}):new T.MeshLambertMaterial({map:t==='m'?boueR:terreR}));d=i}}
 // les talus : côté montagne (l'intérieur de l'épingle, ou le rempart) on monte ; côté vide on descend
 // la hauteur du sol à côté de la route — la même pour le talus, la canne, les touffes et les arbres (avant, chacun la calculait à sa façon : des plantes flottaient)
 const solH=(p,i,o)=>{if(ROUTE497.HG){const nx=Math.cos(p.th),nz=Math.sin(p.th),hh=ROUTE497.HG(p.x+nx*o,p.z+nz*o);if(hh!=null)return hh-p.y}const w=larg(p)/2,side=Math.sign(o)||1,haut=p.lac||(p.casc?-1:1),mont=side===haut,ao=Math.max(0,Math.abs(o)-w);let h=mont?(p.casc?Math.pow(Math.min(ao,40),1.25)*1.4+Math.max(0,ao-40)*.6:.55*Math.pow(Math.min(ao,40),1.1)+Math.max(0,ao-40)*.35):Math.max(ymin-40-p.y,-(p.k==='gare'||p.k==='canne'||p.k==='plaine'||p.k==='geranium'?.04:.5)*ao*(p.rad?.3:1));if(p.rad&&ao<16)h=ao*.9;if(p.k==='gare')h=ao>14?(ao-14)*.08:0;if(p.ep&&ao<5)h*=ao/5;
  h+=Math.sin(p.x*.13+o*.21)*Math.min(1,ao/8)*1.2;if(ao<.2)h=-.06;{const nx=Math.cos(p.th),nz=Math.sin(p.th),r2=autreRoute(p.x+nx*o,p.z+nz*o,i);if(r2&&r2.d<r2.w+4){const lim=r2.y-p.y-.15+Math.max(0,r2.d-r2.w)*.6;if(h>lim)h=lim}}return h};
 const ymin=Math.min(...P.map(p=>p.y));const SOL640=((typeof DEP640!=='undefined'&&DEP640[cfg.cle493])||{}).sol||[1,1,1];
 const HB={},hb=(x,z)=>Math.floor(x/6)+','+Math.floor(z/6);P.forEach((p,i)=>{const k=hb(p.x,p.z);(HB[k]=HB[k]||[]).push(i)});
 const autreRoute=(X,Z,i0)=>{let best=null,bd=1e9;const bx=Math.floor(X/6),bz=Math.floor(Z/6);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const L=HB[(bx+a)+','+(bz+b)];if(L)L.forEach(j=>{if(Math.abs(j-i0)<30)return;const d=Math.hypot(P[j].x-X,P[j].z-Z);if(d<bd){bd=d;best=j}})}return best==null?null:{d:bd,y:P[best].y,w:larg(P[best])/2}};
 // v515 : le relief est une seule nappe en grille autour de la route (pas de 5 m). Sa hauteur est la moyenne pondérée des hauteurs
 // de la route alentour : entre deux lacets, le versant passe en douceur d'un bout de route à l'autre — plus de murs qui se croisent,
 // et la route n'est jamais recouverte. Plus loin, le versant descend vers le fond de vallée.
 {const CS=5,PAD=70;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;P.forEach(p=>{x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);z0=Math.min(z0,p.z);z1=Math.max(z1,p.z)});x0-=PAD;x1+=PAD;z0-=PAD;z1+=PAD;
  const NXg=Math.ceil((x1-x0)/CS)+1,NZg=Math.ceil((z1-z0)/CS)+1,HG=new Float32Array(NXg*NZg),OK=new Uint8Array(NXg*NZg),BS=15,BIN={};
  for(let i=0;i<P.length;i+=2){const p=P[i],k=Math.floor(p.x/BS)+','+Math.floor(p.z/BS);(BIN[k]=BIN[k]||[]).push(i)}
  for(let a=0;a<NXg;a++)for(let b=0;b<NZg;b++){const X=x0+a*CS,Z=z0+b*CS,bx=Math.floor(X/BS),bz=Math.floor(Z/BS);let sw=0,sy=0,dm=1e9,ym=0,wm=4.6;
   for(let u=-5;u<=5;u++)for(let v=-5;v<=5;v++){const Lb=BIN[(bx+u)+','+(bz+v)];if(!Lb)continue;for(const i of Lb){const p=P[i],d=Math.hypot(p.x-X,p.z-Z);if(d>75)continue;const w=1/(d*d+4);sw+=w;sy+=w*p.y;if(d<dm){dm=d;ym=p.y;wm=larg(p)/2}}}
   if(!sw)continue;OK[a*NZg+b]=1;let h=sy/sw;const e=Math.max(0,dm-wm);h+=(Math.sin(X*.07)*Math.cos(Z*.06)*3+Math.sin(X*.19+Z*.13))*Math.min(1,e/14);if(e<1.5)h=Math.min(h,ym-.08);else h=Math.min(h,ym-.08+e*.9);if(e>30)h-=(e-30)*.35;HG[a*NZg+b]=h}
  ROUTE497.HG=(X,Z)=>{const fa=(X-x0)/CS,fb=(Z-z0)/CS,a=Math.floor(fa),b=Math.floor(fb);if(a<0||b<0||a>=NXg-1||b>=NZg-1)return null;const u=fa-a,v=fb-b,q=(i,j)=>HG[i*NZg+j];return q(a,b)*(1-u)*(1-v)+q(a+1,b)*u*(1-v)+q(a,b+1)*(1-u)*v+q(a+1,b+1)*u*v};
  const pos=new Float32Array(NXg*NZg*3),uvb=new Float32Array(NXg*NZg*2),col=new Float32Array(NXg*NZg*3),idx=[];
  for(let a=0;a<NXg;a++)for(let b=0;b<NZg;b++){const k=a*NZg+b,X=x0+a*CS,Z=z0+b*CS;pos.set([X,HG[k],Z],k*3);uvb.set([X/2.6,Z/2.6],k*2);const v=.85+.15*Math.sin(X*.05+Z*.04);col.set([.8*v*SOL640[0],.92*v*SOL640[1],.66*v*SOL640[2]],k*3);
   if(a<NXg-1&&b<NZg-1&&OK[k]&&OK[k+1]&&OK[k+NZg]&&OK[k+NZg+1])idx.push(k,k+1,k+NZg,k+1,k+NZg+1,k+NZg)}
  // la pente forte prend la couleur de la roche
  for(let a=1;a<NXg-1;a++)for(let b=1;b<NZg-1;b++){const k=a*NZg+b,gx=(HG[k+NZg]-HG[k-NZg])/(2*CS),gz=(HG[k+1]-HG[k-1])/(2*CS),sl=Math.hypot(gx,gz);if(sl>.7){const f=Math.min(1,(sl-.7)*2);col[k*3]=col[k*3]*(1-f)+.62*f;col[k*3+1]=col[k*3+1]*(1-f)+.6*f;col[k*3+2]=col[k*3+2]*(1-f)+.56*f}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('uv',new T.BufferAttribute(uvb,2));g.setAttribute('color',new T.BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();G.add(new T.Mesh(g,new T.MeshLambertMaterial({map:herbeR,color:0xffffff,vertexColors:true,side:T.DoubleSide})))}
 try{depart640(T,G,P,cfg,sc,R)}catch(e){console.warn('v640',e)}
 // ---------- 3. ce qu'il y a le long de la route ----------
 const blanc=M(0xece6d6),bois=M(0x6a5038);
 const CAN=[];P.forEach((p,i)=>{const nx=Math.cos(p.th),nz=Math.sin(p.th),w=larg(p)/2,haut=p.lac||1,vide=-haut;
  // les bornes blanches au bord du vide, dans les lacets
  if(p.lac&&i%7===0){const b=new T.Mesh(new T.BoxGeometry(.35,.6,.35),blanc);b.position.set(p.x+nx*vide*(w+.4),p.y+.25,p.z+nz*vide*(w+.4));G.add(b);const c=new T.Mesh(new T.BoxGeometry(.36,.16,.36),M(0xa8402a));c.position.set(b.position.x,p.y+.6,b.position.z);G.add(c)}
  // la canne, des deux côtés
  if(p.k==='canne'&&i%2===0)for(const sd of [-1,1])for(let q=0;q<4;q++){const of=sd*(w+1.2+q*1.8+Math.random());CAN.push([p.x+nx*of,p.y+solH(p,i,of)-.12,p.z+nz*of])}});
 {const N=CAN.length;if(N){const im=new T.InstancedMesh(croise(2.2,2.8),new T.MeshLambertMaterial({map:canneTx,alphaTest:.45,side:T.DoubleSide}),N),Mx=new T.Matrix4(),Q=new T.Quaternion(),Y=new T.Vector3(0,1,0);CAN.forEach((c,q)=>{const sc2=.85+Math.random()*.4;Mx.compose(new T.Vector3(...c),Q.setFromAxisAngle(Y,Math.random()*6),new T.Vector3(sc2,sc2,sc2));im.setMatrixAt(q,Mx)});G.add(im)}}
 // v512 : la chaussée n'est plus lisse — deux ornières sombres, des cailloux, des flaques après la pluie
 {const orn=new T.MeshLambertMaterial({color:0x3a2416,transparent:true,opacity:.45,depthWrite:false});for(const off of [-.85,.85]){const pos=[],idx=[];for(let i=0;i<P.length;i++){const p=P[i],nx=Math.cos(p.th),nz=Math.sin(p.th);for(const d of [-.22,.22]){const o=off+d;pos.push(p.x+nx*o,p.y+.02,p.z+nz*o)}if(i<P.length-1){const b=i*2;idx.push(b,b+1,b+2,b+1,b+3,b+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();G.add(new T.Mesh(g,orn))}
  const N=1800,im=new T.InstancedMesh(new T.DodecahedronGeometry(.06,0),new T.MeshLambertMaterial({color:0x8a7a68}),N),Mx=new T.Matrix4(),Q=new T.Quaternion(),E3=new T.Euler();for(let q=0;q<N;q++){const p=P[Math.floor(Math.random()*P.length)],nx=Math.cos(p.th),nz=Math.sin(p.th),o=(Math.random()-.5)*larg(p),sc2=.4+Math.random()*1.4;E3.set(Math.random()*3,Math.random()*3,0);Mx.compose(new T.Vector3(p.x+nx*o,p.y+.02,p.z+nz*o),Q.setFromEuler(E3),new T.Vector3(sc2,sc2*.6,sc2));im.setMatrixAt(q,Mx)}G.add(im)}
 // les arbres sur les talus (vraies plantes)
 if(typeof arbGeo153==='function'){const esp=sal?['plante_bois_chandelle','plante_tamarin']:cfg.cle493==='plaines'?['plante_tamarin','plante_branle']:['plante_tamarin','plante_arbre'];
  esp.forEach((n,e)=>arbGeo153(n).then(L=>{const N=360,Mx=new T.Matrix4(),Q=new T.Quaternion(),Y=new T.Vector3(0,1,0);L.forEach(oo=>{const im=new T.InstancedMesh(oo.ge,oo.mat,N);for(let q=0;q<N;q++){const ii=Math.floor(Math.random()*P.length),p=P[ii];if(p.k==='canne'||p.k==='gare'){Mx.makeScale(0,0,0);im.setMatrixAt(q,Mx);continue}
    const sd=Math.random()<.65?(p.lac||1):-(p.lac||1),o=sd*(larg(p)/2+2.5+Math.pow(Math.random(),1.6)*22),nx=Math.cos(p.th),nz=Math.sin(p.th),h=solH(p,ii,o),H=4+Math.random()*5;{const r3=autreRoute(p.x+nx*o,p.z+nz*o,-1e6);if(r3&&r3.d<r3.w+3.5){Mx.makeScale(0,0,0);im.setMatrixAt(q,Mx);continue}}
    Mx.compose(new T.Vector3(p.x+nx*o,p.y+h-.3,p.z+nz*o),Q.setFromAxisAngle(Y,Math.random()*6),new T.Vector3(H,H,H));im.setMatrixAt(q,Mx)}G.add(im)})}).catch(()=>{}))}
 // des touffes et des fougères sur les talus, pour casser les grands pans
 {const geo=croise(1.3,1.1),N=2600,im=new T.InstancedMesh(geo,new T.MeshLambertMaterial({map:herbeTx,alphaTest:.4,side:T.DoubleSide,color:0xffffff}),N),Mx=new T.Matrix4(),Q=new T.Quaternion(),E2=new T.Euler(),C=new T.Color();
  for(let q=0;q<N;q++){const ii=Math.floor(Math.random()*P.length),p=P[ii],sd=Math.random()<.5?-1:1,ao=larg(p)/2+.6+Math.pow(Math.random(),1.4)*20,o=sd*ao,nx=Math.cos(p.th),nz=Math.sin(p.th),h=solH(p,ii,o);{const r3=autreRoute(p.x+nx*o,p.z+nz*o,-1e6);if(r3&&r3.d<r3.w+.4){Mx.makeScale(0,0,0);im.setMatrixAt(q,Mx);continue}}
   const sc2=.6+Math.random()*1.3;E2.set((Math.random()-.5)*.5,Math.random()*6,(Math.random()-.5)*.5);Mx.compose(new T.Vector3(p.x+nx*o,p.y+h-.1,p.z+nz*o),Q.setFromEuler(E2),new T.Vector3(sc2,sc2*(.7+Math.random()*.8),sc2));im.setMatrixAt(q,Mx);C.setHSL(.2+Math.random()*.08,.25+Math.random()*.2,.55+Math.random()*.25);im.setColorAt(q,C)}
  G.add(im)}
 // les cases et la gare, aux arrêts
 const BATS=['case_kreol','bat_case_paille','case_kreol','bat_magasin','bat_chapelle'];
 /* v639 : « que le car ne commence pas pareil » — toutes les gares de départ montraient les mêmes bâtiments aux mêmes places (la chapelle à la grande porte à droite) : chaque route décale la série */const DEC639=({montagne:3,cilaos:0,salazie:1,plaines:2})[cfg.cle493]||0;
 // v516 : les Plaines et le Tampon sont habités tout le long de la route (pas le col de Bellevue, entre les deux plaines, ni la forêt)
 P.forEach((p,i)=>{if(!['plaine','geranium','canne'].includes(p.k)||i%34!==0||Math.random()<.35||typeof mod104!=='function')return;const nx=Math.cos(p.th),nz=Math.sin(p.th),sd=Math.random()<.5?-1:1,o=sd*(larg(p)/2+7+Math.random()*5),X=p.x+nx*o,Z=p.z+nz*o,hh=ROUTE497.HG?ROUTE497.HG(X,Z):null,Y=hh!=null?hh:p.y,ry=-p.th+(sd>0?-Math.PI/2:Math.PI/2),nm=['case_kreol','bat_case_paille','case_kreol','bat_grenier'][i%4];
  {const r3=autreRoute(X,Z,-1e6);if(r3&&r3.d<r3.w+5)return}mod104(nm).then(T0=>{const ob=clone104(T0,6.5,true);ob.position.set(X,Y,Z);ob.rotation.y=ry;G.add(ob)}).catch(()=>{});
  // la barrière et le jardin devant la case
  for(let q=-3;q<=3;q++){const b=new T.Mesh(new T.BoxGeometry(.08,.9,.08),blanc);b.position.set(p.x+nx*(o-sd*4)+Math.cos(p.th+Math.PI/2)*q*.9,Y+.45,p.z+nz*(o-sd*4)+Math.sin(p.th+Math.PI/2)*q*.9);G.add(b)}});
 P.forEach((p,i)=>{if(p.k!=='gare'||i%22!==0)return;if(typeof mod104==='function'){const nx=Math.cos(p.th),nz=Math.sin(p.th);for(const sd of [-1,1]){if(Math.random()<.3)continue;const nm=BATS[(i/22+(sd>0?1:0)+DEC639)%BATS.length|0],X=p.x+nx*sd*10,Z=p.z+nz*sd*10,Y=p.y,ry=-p.th+(sd>0?-Math.PI/2:Math.PI/2);mod104(nm).then(T0=>{const o=clone104(T0,nm==='bat_chapelle'?9:7,true);o.position.set(X,Y,Z);o.rotation.y=ry;G.add(o)}).catch(()=>{})}return}const nx=Math.cos(p.th),nz=Math.sin(p.th);for(const sd of [-1,1]){if(Math.random()<.35)continue;const o=sd*9,g=new T.Group();g.position.set(p.x+nx*o,p.y,p.z+nz*o);g.rotation.y=-p.th+(sd>0?-Math.PI/2:Math.PI/2);G.add(g);
   const m=new T.Mesh(new T.BoxGeometry(5,2.6,3.4),M([0xe8dcc0,0xd8e4d0,0xf0d8a8][i%3]));m.position.y=1.3;g.add(m);const t=new T.Mesh(new T.ConeGeometry(4,1.6,4),M(i%2?0xa03a2a:0x6a7078));t.rotation.y=Math.PI/4;t.scale.set(1.05,1,.75);t.position.y=3.4;g.add(t);
   const va=new T.Mesh(new T.BoxGeometry(5,.12,1.6),bois);va.position.set(0,2.5,2.4);g.add(va);for(const dx of [-2.3,2.3]){const pp=new T.Mesh(new T.BoxGeometry(.12,2.5,.12),blanc);pp.position.set(dx,1.25,3.15);g.add(pp)}}});
 // ✅ les oratoires de saint Expédit, peints en rouge, au bord des routes de l'île ; une croix au virage où quelqu'un est mort
 const ORAT=new Set();P.forEach((p,i)=>{if(i%170!==85||p.k==='gare')return;ORAT.add(i);const nx=Math.cos(p.th),nz=Math.sin(p.th),sd=-(p.lac||1),o=sd*(larg(p)/2+1.4),g=new T.Group();g.position.set(p.x+nx*o,p.y,p.z+nz*o);g.rotation.y=-p.th+(sd>0?-Math.PI/2:Math.PI/2);{/* v728 : dans un lacet, la route repasse au pied de l'oratoire — il se retrouvait sur la chaussée. S'il y a un autre bout de route à moins de 4,5 m, on ne le pose pas. */const ox=p.x+nx*o,oz=p.z+nz*o;let pris=false;for(let j=0;j<P.length;j+=2){if(Math.abs(j-i)>14&&Math.hypot(P[j].x-ox,P[j].z-oz)<4.5){pris=true;break}}if(pris){ORAT.delete(i);return}}G.add(g);
  if(i%340===85){const b=new T.Mesh(new T.BoxGeometry(.9,1.3,.7),M(0xb02a1e));b.position.y=.65;g.add(b);const t=new T.Mesh(new T.ConeGeometry(.75,.5,4),M(0x8a1e14));t.rotation.y=Math.PI/4;t.position.y=1.55;g.add(t);const n=new T.Mesh(new T.BoxGeometry(.5,.55,.1),M(0x2a1410));n.position.set(0,.8,.31);g.add(n);
   const fl=new T.Mesh(new T.SphereGeometry(.1,6,4),new T.MeshBasicMaterial({color:0xffb040}));fl.position.set(0,.6,.33);g.add(fl);for(let q=0;q<5;q++){const f=new T.Mesh(new T.SphereGeometry(.07,5,4),M([0xd84a2a,0xf0c040,0xe86ab0][q%3]));f.position.set(-.3+q*.15,.12,.45);g.add(f)}}
  else{const v=new T.Mesh(new T.BoxGeometry(.08,1.2,.08),blanc);v.position.y=.6;g.add(v);const h=new T.Mesh(new T.BoxGeometry(.6,.08,.08),blanc);h.position.y=.95;g.add(h)}});
 // les radiers : la dalle, la ravine, et l'eau qui monte avec la pluie
 const EAUX=[];{let d=-1;P.forEach((p,i)=>{if(p.rad===2&&d<0)d=i;if(p.rad!==2&&d>=0){const a=P[d],b=P[i-1],cx=(a.x+b.x)/2,cz=(a.z+b.z)/2,th=a.th;
   const lit=new T.Mesh(new T.PlaneGeometry(9,120),new T.MeshLambertMaterial({map:rocheT,color:0x9a9a90}));lit.rotation.x=-Math.PI/2;lit.rotation.z=-th+Math.PI/2;lit.position.set(cx,a.y-.35,cz);G.add(lit);
   const e=new T.Mesh(new T.PlaneGeometry(9,120),new T.MeshLambertMaterial({color:0x4f7f86,transparent:true,opacity:.5}));e.rotation.x=-Math.PI/2;e.rotation.z=-th+Math.PI/2;e.position.set(cx,a.y-.3,cz);G.add(e);EAUX.push({e,y0:a.y});
   for(let q=0;q<26;q++){const r=new T.Mesh(new T.DodecahedronGeometry(.3+Math.random()*.7,0),M(0x6e6a62));const u=(Math.random()-.5)*110,v=(Math.random()-.5)*8;r.position.set(cx+Math.cos(th)*u-Math.sin(th)*v*0,a.y-.3,cz+Math.sin(th)*u);if(Math.abs(u)<5)continue;G.add(r)}
   const pn=document.createElement('canvas');pn.width=256;pn.height=64;{const g=pn.getContext('2d');g.fillStyle='#f2ead6';g.fillRect(0,0,256,64);g.strokeStyle='#a83a2a';g.lineWidth=6;g.strokeRect(3,3,250,58);g.fillStyle='#2a2018';g.font='bold 30px Georgia,serif';g.textAlign='center';g.fillText('RADIER',128,44)}
   const pa=new T.Mesh(new T.PlaneGeometry(1.6,.4),new T.MeshBasicMaterial({map:new T.CanvasTexture(pn),side:T.DoubleSide}));const q0=P[Math.max(0,d-26)];pa.position.set(q0.x+Math.cos(q0.th)*3,q0.y+1.6,q0.z+Math.sin(q0.th)*3);pa.rotation.y=-q0.th;G.add(pa);d=-1}})}
 // le rempart taillé au-dessus du passage à une voie (Salazie) : une paroi de roche, la route accrochée à son pied
 {const pos=[],uv=[],idx=[];let n=0;P.forEach((p,i)=>{if(!p.casc||i%2)return;const nx=Math.cos(p.th),nz=Math.sin(p.th),w=larg(p)/2,o=-(w+.4);for(const [dh,dd] of [[0,0],[6,-.6],[18,-3],[34,-6]]){pos.push(p.x+nx*(o+dd),p.y+dh+(dh?Math.sin(i*.7+dh)*.6:0),p.z+nz*(o+dd));uv.push(i/6,dh/6)}if(n>0){const b=(n-1)*4;for(let c=0;c<3;c++)idx.push(b+c,b+c+4,b+c+1,b+c+1,b+c+4,b+c+5)}n++});
  if(n>1){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();G.add(new T.Mesh(g,new T.MeshLambertMaterial({map:rocheR,color:0xb8b4a8,side:T.DoubleSide})))}}
 // la cascade sur la route (Salazie) : le rempart, l'eau qui tombe en travers, la brume
 const CASC=[];{const i=P.findIndex(p=>p.casc);if(i>=0){const p=P[i+30]||P[i],nx=Math.cos(p.th),nz=Math.sin(p.th);
  const f=new T.Mesh(new T.PlaneGeometry(4,60),new T.MeshBasicMaterial({color:0xeef4f8,transparent:true,opacity:.75,side:T.DoubleSide,depthWrite:false}));f.position.set(p.x-nx*1.5,p.y+28,p.z-nz*1.5);f.rotation.y=-p.th+Math.PI/2;G.add(f);CASC.push(f);
  const f2=f.clone();f2.position.set(p.x+nx*3.5,p.y-10,p.z+nz*3.5);G.add(f2);CASC.push(f2);
  const pn=document.createElement('canvas');pn.width=256;pn.height=64;{const g=pn.getContext('2d');g.fillStyle='#f2ead6';g.fillRect(0,0,256,64);g.fillStyle='#2a2018';g.font='bold 26px Georgia,serif';g.textAlign='center';g.fillText('VOIE UNIQUE',128,42)}
  const q0=P[Math.max(0,i-10)],pa=new T.Mesh(new T.PlaneGeometry(1.8,.45),new T.MeshBasicMaterial({map:new T.CanvasTexture(pn),side:T.DoubleSide}));pa.position.set(q0.x+Math.cos(q0.th)*2.6,q0.y+1.7,q0.z+Math.sin(q0.th)*2.6);pa.rotation.y=-q0.th;G.add(pa)}}
 // le fond de vallée : rien ne flotte au-dessus du vide
 {const f=new T.Mesh(new T.PlaneGeometry(6000,6000),new T.MeshLambertMaterial({map:herbeR,color:0x9aa888}));if(herbeR&&herbeR.clone){const t=herbeR.clone();t.repeat.set(600,600);t.needsUpdate=true;f.material.map=t}f.rotation.x=-Math.PI/2;const c=P[Math.floor(P.length/2)];f.position.set(c.x,ymin-40.5,c.z);G.add(f)}
 // la mer, tout en bas, sur la route de la Montagne
 if(cfg.vueMer){const m=new T.Mesh(new T.PlaneGeometry(4000,4000),M(0x2f6f9a));m.rotation.x=-Math.PI/2;m.position.set(0,-120,0);G.add(m)}
 // les montagnes au loin
 {/* v640 : la roche des montagnes prend la teinte de la région (vert de Salazie, brun de Cilaos…) */const mr=new T.MeshLambertMaterial({map:rocheT,color:((typeof DEP640!=='undefined'&&DEP640[cfg.cle493])||{}).cone||0x8a9a80});for(let k=0;k<14;k++){const a=k/14*Math.PI*2,r=380+Math.random()*120,h=160+Math.random()*220,rb=120+Math.random()*80,c=P[Math.floor(P.length/2)],X=c.x+Math.cos(a)*r,Z=c.z+Math.sin(a)*r;/* v640 : « test final » — une montagne pouvait tomber sur la route (au départ de la Montagne et de Cilaos, le car partait contre une paroi) : on n'en pose plus à moins de 40 m de la route */let pres=false;for(let i=0;i<P.length;i+=4){if(Math.hypot(P[i].x-X,P[i].z-Z)<rb+40){pres=true;break}}if(pres)continue;const m=new T.Mesh(new T.ConeGeometry(rb,h,7),mr);m.position.set(X,c.y+h/2-60,Z);G.add(m)}}
 // ---------- 4. le car suit la route ----------
 let s=0,ivT=0,boit=0;const Mb=new T.Matrix4(),Qb=new T.Quaternion(),E=new T.Euler(0,0,0,'YXZ');
 const at=u=>{u=Math.max(0,Math.min(P.length-2,u));const i=Math.floor(u),f=u-i,a=P[i],b=P[i+1];return {x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f,z:a.z+(b.z-a.z)*f,th:a.th+(b.th-a.th)*f,g:a.g,p:a}};
 // ce que disent les voyageurs aux passages qui font peur — la foi et la crainte de la route
 const PAR={ep:['Une vieille fait le signe de croix : « Sainte Vierge, protégez-nous. »','« Pas regarder en bas, marmaille. »','Le chauffeur klaxonne avant l’épingle : on ne voit pas qui vient d’en face.'],
  rad:['« Si la ravine descend, on dort là. » — 🗣 on attendait parfois des heures que l’eau baisse.','Le chauffeur descend regarder l’eau, puis remonte : « On passe. »'],
  une:['« Une seule voie : si un car monte, l’un des deux recule jusqu’à la place. »','L’eau de la cascade tambourine sur le toit ; quelqu’un récite un Je vous salue Marie.'],
  boue:['Les roues patinent ; les hommes descendent pousser dans la boue.','« Les jours de pluie, la route devient rivière de boue. »'],
  orat:['Le chauffeur lève la main en passant devant l’oratoire rouge : ✅ saint Expédit, le saint des causes urgentes, a ses niches rouges au bord des routes de l’île.','Une femme pose une fleur en pensée : « Pour qu’on arrive. »']};
 const dit={};const parle=(cle,i)=>{if(dit[cle+i])return;dit[cle+i]=1;const L=PAR[cle];if(!L)return;try{const d=document.querySelector('#trn452');const t=document.createElement('div');t.style.cssText='position:absolute;left:50%;bottom:16%;transform:translateX(-50%);background:#1d1a16e6;border:1px solid #6a5a40;border-radius:10px;padding:7px 14px;color:#f2ead6;font:14px system-ui;z-index:5;max-width:80vw;text-align:center;pointer-events:none';t.innerHTML=L[Math.floor(Math.random()*L.length)];(d||document.body).appendChild(t);setTimeout(()=>t.remove(),6500)}catch(e){}};
 const m0=R.maj;R.maj=(dt,vit,k)=>{m0(dt,vit,k);try{const pl=R.pluie||0;{const u=Math.floor(S0+s),q=P[Math.min(P.length-1,u+12)];if(q){if(q.ep)parle('ep',Math.floor(u/120));if(q.rad)parle('rad',Math.floor(u/150));if(q.une)parle('une',0);if(q.boue)parle('boue',Math.floor(u/200));if(ORAT.has(Math.floor((u+12)/170)*170+85)&&(u+12)%170>80&&(u+12)%170<90)parle('orat',Math.floor(u/170))}}
   // la vitesse : on freine dans l'épingle, dans l'eau du radier et sous la cascade ; le chauffeur ivre accélère en ligne droite
   const here=at(S0+s).p;let f=here.ep?.55:here.rad===2?.4+.3*(1-pl):here.une?.5:here.boue?.75:1;if(ivre&&!here.ep&&!here.une)f*=1.18;s+=vit*dt*f;
   const c=at(S0+s),a2=at(S0+s+3);let lat=0,lacet=0;if(here.boue)lat=Math.sin(performance.now()/260)*.18;if(ivre&&boit>0){lat+=Math.sin(performance.now()/700)*.55;lacet=Math.sin(performance.now()/900)*.06}
   /* v715 : « les mouvements du car sont trop brusques quand il se penche » — la courbure change d'un coup d'un tronçon à l'autre (et la pente à l'entrée d'un radier) : le car basculait en une image. Il prend maintenant sa gîte et son assiette en une bonne seconde. */const kA=Math.min(1,(dt||.016)*1.5);ROUTE497.rl=(ROUTE497.rl||0)+(-(here.kap||0)*vit*.6-(ROUTE497.rl||0))*kA;ROUTE497.pt=(ROUTE497.pt==null?Math.atan2(a2.y-c.y,3):ROUTE497.pt+(Math.atan2(a2.y-c.y,3)-ROUTE497.pt)*Math.min(1,(dt||.016)*2.5));const pitch=ROUTE497.pt,roll=ROUTE497.rl+(here.boue?Math.sin(performance.now()/190)*.025:0);
   E.set(pitch,-c.th+lacet,roll);Qb.setFromEuler(E);const nx=Math.cos(c.th),nz=Math.sin(c.th);Mb.compose(new T.Vector3(c.x+nx*lat,c.y+.45,c.z+nz*lat),Qb,new T.Vector3(1,1,1));G.matrix.copy(Mb).invert();G.matrixWorldNeedsUpdate=true;
   // l'eau du radier monte avec la pluie ; la cascade ruisselle
   /* v715 : « des parties semblent représenter un radier mais ?? » — à sec, rien ne disait qu'on traversait une ravine : un filet d'eau coule toujours dans le lit, de part et d'autre de la dalle */EAUX.forEach(w=>{w.e.material.opacity=Math.max(.5,Math.min(.8,pl*1.1));w.e.position.y=w.y0-.35+pl*.55});CASC.forEach((f2,i)=>{f2.material.opacity=.6+.15*Math.sin(performance.now()/120+i)});
   // le chauffeur boit un coup, de temps en temps (🎮)
   if(ivre){ivT-=dt;if(ivT<=0){ivT=50+Math.random()*30;boit=14;try{const d=document.querySelector('#trn452');const t=document.createElement('div');t.style.cssText='position:absolute;left:50%;top:18%;transform:translateX(-50%);background:#1d1a16e6;border:1px solid #e8be5a;border-radius:10px;padding:8px 14px;color:#f2ead6;font:14px system-ui;z-index:5;max-width:80vw;text-align:center';
     t.innerHTML='<b>Le chauffeur</b> sort une fiole de rhum : « Un petit coup pour la route ! » Le car louvoie.<br><small>✅ En France, aucun taux d’alcool n’était fixé pour conduire avant la loi de 1970 (0,8 g/L). 🎮 La scène est inventée.</small>';(d||document.body).appendChild(t);setTimeout(()=>t.remove(),7000)}catch(e){}}if(boit>0)boit-=dt}
  }catch(e){}};
 ROUTE497.saut=d=>{s+=d};ROUTE497.P=P;ROUTE497.s=()=>S0+s;
 const st0=R.stop;R.stop=()=>{try{sc.remove(G)}catch(e){}st0&&st0()};
 // p493 n'ajoute plus ses décors aux tronçons cachés
 R.deco=()=>{}}
try{Object.assign(window.TR363=window.TR363||{},{"RADIER":"FORD","VOIE UNIQUE":"SINGLE LANE"})}catch(e){}

// v640 : « tu as juste changé l'ordre… pas les couleurs, le paysage autour, ou même les montagnes au loin ? » (l'auteur) — chaque
// route du car part maintenant d'un lieu qui se reconnaît : la couleur du sol, un repère de la ville de départ, et au loin les
// montagnes (et la mer) qu'on voit vraiment de là. Les montagnes sont un horizon qui suit le car (elles ne se rapprochent pas).
// ✅ Saint-Denis : la Montagne se dresse à l'ouest, la mer au nord ; la cathédrale (1832) et son clocher.
// ✅ Saint-Louis : l'usine sucrière du Gol et sa cheminée ; au nord, les remparts de Cilaos et le Piton des Neiges ; savane sèche.
// ✅ Saint-André : les temples tamouls aux tours peintes de toutes les couleurs ; vers l'ouest, les montagnes vertes de Salazie.
// ✅ Saint-Benoît : la Rivière des Marsouins à l'embouchure ; au sud-ouest les pentes du volcan, la pluie, la forêt de l'Est.
const DEP640={
 montagne:{cone:0x7c8a74,sol:[1.04,1,.9],haze:.3,mer:[1.1,3.3],L:[{a0:-2.6,a1:1.2,R:420,h:[70,40],c:0x55685a,dent:.35},{a0:-1.2,a1:.6,R:520,h:[105,30],c:0x667a74,dent:.5}],rep:'eglise'},
 cilaos:{cone:0x9a8a72,sol:[1.16,1.02,.62],haze:.28,mer:[2.5,3.9],L:[{a0:-1.9,a1:1.7,R:470,h:[60,30],c:0x6a6a52,dent:.3},{a0:-1.1,a1:1.2,R:560,h:[125,55],c:0x76726a,dent:.9}],rep:'cheminee'},
 salazie:{cone:0x5f8f5c,sol:[.84,1.08,.78],haze:.34,L:[{a0:-2.1,a1:2.0,R:430,h:[55,25],c:0x3f6a46,dent:.2},{a0:-1.4,a1:1.5,R:540,h:[95,45],c:0x4c7458,dent:.45}],rep:'temple'},
 plaines:{cone:0x6a8474,sol:[.8,1.0,.86],haze:.45,L:[{a0:-2.2,a1:-.1,R:520,h:[62,18],c:0x4e6254,dent:.08},{a0:.1,a1:1.8,R:500,h:[85,40],c:0x52685a,dent:.5},{a0:-1,a1:1,R:420,h:[34,16],c:0x3e5a40,dent:.25}],rep:'riviere'}};
function depart640(T,G,P,cfg,sc,R){const D=DEP640[cfg.cle493];if(!D)return;const fond=(sc.fog&&sc.fog.color)||new T.Color(0x9cc4e0);
 // 1) l'horizon : les montagnes au loin, et la mer
 const H=new T.Group();H.name='horizon640';sc.add(H);let sd=(cfg.cle493||'x').split('').reduce((a,c)=>a*31+c.charCodeAt(0),7)%9973+1;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 D.L.forEach(L=>{const pos=[],col=[],idx=[];const C=new T.Color(L.c).lerp(fond,D.haze),Cb=fond.clone();const n=Math.max(8,Math.round((L.a1-L.a0)/.035));let ph=rn()*10;
  /* la ligne de crête : plusieurs sommets (crêtes aiguës si « dent » est fort, croupes arrondies sinon), plus sombre au sommet qu'au pied, où elle se fond dans la brume */
  const f1=2+rn()*2,f2=5+rn()*4,f3=13+rn()*7,o1=rn()*6,o2=rn()*6,o3=rn()*6,crete=x=>L.dent>.4?1-Math.abs(Math.sin(x)):(Math.sin(x)*.5+.5);const Cs=new T.Color(L.c).lerp(fond,D.haze*.55),Cp=new T.Color(L.c).lerp(fond,Math.min(.9,D.haze+.3));
  for(let i=0;i<=n;i++){const a=L.a0+(L.a1-L.a0)*i/n,u=i/n,env=Math.pow(Math.sin(Math.PI*u),.45);const v=.55*crete(a*f1+o1)+.3*crete(a*f2+o2)+.15*(Math.sin(a*f3+o3)*.5+.5);const h=L.h[1]*.6+(L.h[0]-L.h[1]*.6)*env*v;
   const x=Math.sin(a)*L.R,z=-Math.cos(a)*L.R,x2=Math.sin(a)*L.R*.995,z2=-Math.cos(a)*L.R*.995,hm=h*.55;pos.push(x,-30,z,x2,hm,z2,x,h,z);const k=.85+.3*v;col.push(Cb.r,Cb.g,Cb.b,Cp.r,Cp.g,Cp.b,Cs.r*k,Cs.g*k,Cs.b*k);
   if(i<n){const q=i*3;idx.push(q,q+1,q+3,q+1,q+4,q+3,q+1,q+2,q+4,q+2,q+5,q+4)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);
  const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,fog:false,side:T.DoubleSide,depthWrite:false}));m.renderOrder=-2;H.add(m)});
 if(D.mer){const [a0,a1]=D.mer,pos=[],idx=[],n=24;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;for(const r of [140,640])pos.push(Math.sin(a)*r,-2.5,-Math.cos(a)*r);if(i<n){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);const mer=new T.Mesh(g,new T.MeshBasicMaterial({color:new T.Color(0x2f6f96).lerp(fond,.35),fog:false,side:T.DoubleSide,depthWrite:false}));mer.renderOrder=-1;H.add(mer)}
 // l'horizon suit le car : il tourne avec le monde, et reste au niveau de la ville de départ
 const Q=new T.Quaternion(),Pp=new T.Vector3(),Sc=new T.Vector3(),E=new T.Euler();const m0=R.maj;R.maj=(dt,vit,k)=>{m0&&m0(dt,vit,k);try{G.matrix.decompose(Pp,Q,Sc);E.setFromQuaternion(Q,'YXZ');H.rotation.set(0,E.y,0);H.position.set(0,Pp.y,0)}catch(e){}};
 // 2) le repère de la ville de départ, à gauche de la route, au milieu de la gare
 const M=c=>new T.MeshLambertMaterial({color:c}),hg=(x,z)=>{const h=ROUTE497.HG?ROUTE497.HG(x,z):null;return h==null?0:h};
 const pose=(i,o,g)=>{const p=P[Math.min(P.length-1,i)],nx=Math.cos(p.th),nz=Math.sin(p.th),x=p.x+nx*o,z=p.z+nz*o;g.position.set(x,hg(x,z)-.2,z);g.rotation.y=-p.th;G.add(g);return g};
 const B=(g,w,h,d,c,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),M(c));m.position.set(x,y+h/2,z);g.add(m);return m};
 const g=new T.Group();
 if(D.rep==='eglise'){B(g,9,8,14,0xf0ead8,0,0,0);B(g,9.4,.5,14.4,0x5a5a62,0,8,0);B(g,3.2,15,3.2,0xf0ead8,0,0,-8.4);const t=new T.Mesh(new T.ConeGeometry(2.4,4,4),M(0x5a5a62));t.position.set(0,17,-8.4);t.rotation.y=Math.PI/4;g.add(t);
  for(const z of [-4,0,4]){const f=new T.Mesh(new T.BoxGeometry(.2,3,1.4),M(0x3a4a5a));f.position.set(4.6,3.2,z);g.add(f)}pose(88,-18,g)}
 else if(D.rep==='cheminee'){const ch=new T.Mesh(new T.CylinderGeometry(.9,1.4,22,12),M(0x8a4a32));ch.position.set(0,11,0);g.add(ch);const bo=new T.Mesh(new T.CylinderGeometry(1.05,1.05,.7,12),M(0x3a2a22));bo.position.set(0,22.2,0);g.add(bo);
  B(g,16,7,11,0x9a8a74,-9,0,3);B(g,16.6,.6,11.6,0x6a4a3a,-9,7,3);B(g,8,5,8,0xb8a888,-20,0,-4);pose(100,-30,g);
  /* la fumée de la cheminée, pendant la coupe */const fu=[];for(let i=0;i<6;i++){const s=new T.Mesh(new T.SphereGeometry(1.4+i*.5,8,6),new T.MeshLambertMaterial({color:0xe8e4dc,transparent:true,opacity:.35-i*.04,depthWrite:false}));s.position.set(i*.8,23.5+i*2.2,0);g.add(s);fu.push(s)}
  const m1=R.maj;R.maj=(dt,vit,k)=>{m1(dt,vit,k);fu.forEach((s,i)=>{s.position.y=23.5+((performance.now()/900+i)%6)*2.2;s.position.x=((performance.now()/900+i)%6)*.9})}}
 else if(D.rep==='temple'){const cs=[0xd8483a,0xf0b030,0x3a8ac8,0x4aa858,0xe86aa8,0xf2ead8];for(let i=0;i<6;i++)B(g,6.4-i*.9,1.5,4.2-i*.55,cs[i],0,i*1.5,0);B(g,.6,1,.6,0xf0c040,0,9,0);
  B(g,10,3.2,9,0xf2ead8,0,0,7);B(g,10.4,.3,9.4,0xd8483a,0,3.2,7);for(const x of [-3.5,3.5]){const c=new T.Mesh(new T.CylinderGeometry(.25,.25,3,8),M(0xf0b030));c.position.set(x,1.5,2.4);g.add(c)}pose(100,-20,g)}
 else if(D.rep==='riviere'){/* la Rivière des Marsouins, large et caillouteuse, longe la route à la sortie de la gare */const pos=[],idx=[],O=-17,W=11;let n=0;
  for(let i=62;i<=230;i+=2){const p=P[i];if(!p)break;const nx=Math.cos(p.th),nz=Math.sin(p.th);for(const o of [O-W/2,O+W/2]){const x=p.x+nx*o,z=p.z+nz*o;pos.push(x,hg(x,z)+.08,z)}if(n){const k=(n-1)*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}n++}
  const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(pos,3));ge.setIndex(idx);ge.computeVertexNormals();G.add(new T.Mesh(ge,new T.MeshLambertMaterial({color:0x4f8796,transparent:true,opacity:.9,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2})));
  for(let i=0;i<40;i++){const q=P[62+Math.floor(Math.random()*168)];if(!q)continue;const nx=Math.cos(q.th),nz=Math.sin(q.th),o=O+(Math.random()-.5)*(W+3),x=q.x+nx*o,z=q.z+nz*o;const r=new T.Mesh(new T.DodecahedronGeometry(.4+Math.random()*1,0),M(0x4a4846));r.position.set(x,hg(x,z)+.1,z);r.scale.y=.6;G.add(r)}}}
