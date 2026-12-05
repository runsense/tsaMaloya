// ===== p617 : la rue ne traverse plus les maisons, les maisons ne se chevauchent plus (Saint-Denis 1963 et toutes les villes) =====
// « la rue a un gros soucis » : vu d'en haut, p361 pose les maisons en front de rue, un lot après l'autre, à distance fixe du point
// du chemin. Dans les virages, les maisons du côté intérieur s'empilaient les unes sur les autres, et celles d'un tronçon tombaient
// sur la chaussée du tronçon voisin ; les murets entre deux lots aussi. Les immeubles de béton de p599 (balcons) débordaient en plus.
// Maintenant, une fois la rue posée : chaque maison est mesurée (son emprise réelle, tournée), reculée si elle mord la chaussée
// (jusqu'à 5 m, posée au sol à sa nouvelle place), et retirée si elle chevauche encore une maison déjà gardée ou la rue.
// Ses blocages de collision partent avec elle. Les murets posés sur la chaussée sont retirés.
// 🎮 Règle de jeu (mise en page) ; rien d'historique.
{const m0=maison361;maison361=function(){const G=m0.apply(this,arguments);try{if(G)G.userData.m617=1}catch(e){}return G}}
function emprise617(o){const r=o.rotation.y;o.rotation.y=0;o.updateMatrixWorld(true);const B=new THREE.Box3().setFromObject(o);o.rotation.y=r;o.updateMatrixWorld(true);
 return {hx:Math.max(.5,(B.max.x-B.min.x)/2),hz:Math.max(.5,(B.max.z-B.min.z)/2),cx:(B.max.x+B.min.x)/2-o.position.x,cz:(B.max.z+B.min.z)/2-o.position.z}}
function coins617(o,e){const c=Math.cos(o.rotation.y),s=Math.sin(o.rotation.y),L=[];for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1],[-1,0],[1,0],[0,0]]){const lx=e.cx+a*e.hx,lz=e.cz+b*e.hz;L.push([o.position.x+lx*c+lz*s,o.position.z-lx*s+lz*c])}return L}
// deux rectangles tournés se chevauchent-ils ? (axes séparateurs)
function chev617(A,B){const ax=(o)=>{const c=Math.cos(o.rotation.y),s=Math.sin(o.rotation.y);return [[c,-s],[s,c]]};const P=(o,e)=>coins617(o,e).slice(0,4);
 const pa=P(A.o,A.e),pb=P(B.o,B.e);for(const n of [...ax(A.o),...ax(B.o)]){let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;pa.forEach(p=>{const d=p[0]*n[0]+p[1]*n[1];a0=Math.min(a0,d);a1=Math.max(a1,d)});pb.forEach(p=>{const d=p[0]*n[0]+p[1]*n[1];b0=Math.min(b0,d);b1=Math.max(b1,d)});if(a1<b0+.3||b1<a0+.3)return false}return true}
// la chaussée : p361 l'extrudait en travers du chemin ; dans les coudes serrés (points tous les 3 m, demi-largeur 3,2 m) deux travers
// voisins se croisaient et la chaussée se retournait en pointes grises en dents de scie. On la refait en tronçons rectangulaires qui se
// recouvrent, avec un disque à chaque coude : plus de pointes, des bords qui suivent le chemin.
function chaussee617(I,m,hl){const P=I.P,N=I.N,h=I.hAt,pos=[],uv=[],idx=[];let acc=0;
 const quad=(ax,az,bx,bz,u0,u1)=>{let dx=bx-ax,dz=bz-az;const L=Math.hypot(dx,dz);if(L<.05)return;dx/=L;dz/=L;const nx=-dz,nz=dx,b=pos.length/3,nA=Math.max(2,Math.ceil(L/1.5));
  for(let j=0;j<=nA;j++){const t=j/nA,cx=ax+(bx-ax)*t,cz=az+(bz-az)*t;for(const s of [-1,-.5,0,.5,1]){const x=cx+nx*hl*s,z=cz+nz*hl*s;pos.push(x,h(x,z)+.03,z);uv.push((s+1)*1.25,(u0+(u1-u0)*t)/2.6)}}
  for(let j=0;j<nA;j++)for(let k=0;k<4;k++){const a=b+j*5+k;idx.push(a,a+5,a+1,a+1,a+5,a+6)}};
 const disque=(cx,cz,u)=>{const b=pos.length/3;pos.push(cx,h(cx,cz)+.03,cz);uv.push(1.25,u/2.6);const n=14;for(let k=0;k<=n;k++){const a=k/n*Math.PI*2;for(const rr of [.5,1]){const x=cx+Math.cos(a)*hl*rr,z=cz+Math.sin(a)*hl*rr;pos.push(x,h(x,z)+.03,z);uv.push(1.25+Math.cos(a)*1.25*rr,(u+Math.sin(a)*hl*rr)/2.6)}}
  for(let k=0;k<n;k++){const i0=b+1+k*2,i1=i0+2;idx.push(b,i0,i1,i0,i0+1,i1,i1,i0+1,i1+1)}};
 for(let i=1;i<N;i++){const a=P[i-1],c=P[i],L=Math.hypot(c[0]-a[0],c[1]-a[1]);quad(a[0],a[1],c[0],c[1],acc,acc+L);
  if(i<N-1){const q=P[i+1];const d1=[(c[0]-a[0])/(L||1),(c[1]-a[1])/(L||1)],L2=Math.hypot(q[0]-c[0],q[1]-c[1])||1,d2=[(q[0]-c[0])/L2,(q[1]-c[1])/L2];if(d1[0]*d2[0]+d1[1]*d2[1]<.985)disque(c[0],c[1],acc+L)}acc+=L}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 m.geometry.dispose();m.geometry=g;m.userData.chaussee617=1}
{const r0=rue361;rue361=function(I){const deja=I&&I.rue361;const av=I&&I.S3?new Set(I.S3.children):null;const r=r0.apply(this,arguments);
 try{if(deja||!av||!I.dPiste)return r;const nouv=I.S3.children.filter(o=>!av.has(o));const larg=3.4,h=I.hAt;
  try{const tt=typeof tx361==='function'?tx361('terre'):null;const ch=nouv.find(o=>o.isMesh&&o.material&&o.material.map&&o.material.map===tt&&o.geometry&&o.geometry.type==='BufferGeometry');const an=parseInt(I.C&&I.C.an)||1750;if(ch)chaussee617(I,ch,an<1700?1.6:3.2)}catch(e){console.warn('p617 chaussée',e)}
  const gardes=[];let recul=0,retire=0,mur=0;
  const mord=(o,e)=>coins617(o,e).some(([x,z])=>I.dPiste(x,z)<larg);
  nouv.filter(o=>o.userData&&o.userData.m617).forEach(o=>{const e=emprise617(o),x0=o.position.x,z0=o.position.z;
   // la direction pour reculer : du chemin vers la maison
   let ok=!mord(o,e);if(!ok){const d0=I.dPiste(x0,z0)||.01;let gx=I.dPiste(x0+.5,z0)-I.dPiste(x0-.5,z0),gz=I.dPiste(x0,z0+.5)-I.dPiste(x0,z0-.5);const L=Math.hypot(gx,gz)||1;gx/=L;gz/=L;
     for(let k=1;k<=10&&!ok;k++){o.position.x=x0+gx*k*.5;o.position.z=z0+gz*k*.5;if(!mord(o,e))ok=true}
     if(ok){let hy=-1e9;coins617(o,e).slice(0,4).forEach(([x,z])=>{hy=Math.max(hy,h(x,z))});o.position.y=Math.max(o.position.y,hy);recul++}}
   const moi={o,e};if(ok&&gardes.some(g=>chev617(g,moi)))ok=false;
   if(!ok){o.visible=false;o.userData.retire617=1;retire++;
    // ses blocages (posés au centre et aux deux bouts) partent avec elle
    try{const R=Math.max(e.hx,e.hz)+.5;Object.keys(I.AG||{}).forEach(k=>{const a=I.AG[k];if(!Array.isArray(a))return;I.AG[k]=a.filter(b=>!(b&&Math.hypot(b.x-x0,b.z-z0)<R&&b.r<=R))})}catch(e){}
    return}
   o.updateMatrixWorld(true);gardes.push(moi)});
  // les murets et barrières entre deux lots, s'ils tombent sur la rue ou dans une maison
  nouv.filter(o=>o.isMesh&&o.geometry&&o.geometry.type==='BoxGeometry'&&o.geometry.parameters&&Math.abs(o.geometry.parameters.height-.9)<.01).forEach(o=>{
   const L=o.geometry.parameters.width/2,c=Math.cos(o.rotation.y),s=Math.sin(o.rotation.y);const pts=[[o.position.x,o.position.z],[o.position.x+L*c,o.position.z-L*s],[o.position.x-L*c,o.position.z+L*s]];
   if(pts.some(([x,z])=>I.dPiste(x,z)<larg)||gardes.some(g=>{const m={o:{position:o.position,rotation:o.rotation},e:{hx:Math.max(.1,L-.6),hz:.1,cx:0,cz:0}};return chev617(g,m)})){o.visible=false;mur++}});
  I.rue617={maisons:gardes.length,recul,retire,mur};
  // ni touffes d'herbe ni cailloux sur le goudron : les petits objets en série (herbes, galets) posés sur la chaussée sont retirés
  const net=()=>{try{if(INC!==I)return;const m=new THREE.Matrix4(),v=new THREE.Vector3(),z=new THREE.Matrix4().makeScale(0,0,0);let n=0;I.S3.traverse(o=>{if(!o.isInstancedMesh||o.userData.net617===o.count)return;const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();if(g.boundingSphere.radius>1.5)return;o.updateMatrixWorld(true);
    for(let k=0;k<o.count;k++){o.getMatrixAt(k,m);v.setFromMatrixPosition(m).applyMatrix4(o.matrixWorld);if(I.dPiste(v.x,v.z)<3.3){o.setMatrixAt(k,z);n++}}o.instanceMatrix.needsUpdate=true;o.userData.net617=o.count});I.rue617.herbes=(I.rue617.herbes||0)+n}catch(e){}};
  [1500,5000,12000].forEach(t=>setTimeout(net,t))}catch(e){console.warn('p617',e)}return r}}
// ---- un homme en pagne dans les rues de 1963 (vu dans Saint-Denis, Debré) : après 1900, les personnages de la scène posés en pagne
// prennent la chemise et le pantalon de travail. ✅ Le pagne n'est plus une tenue de rue au XXᵉ siècle à La Réunion.
{const s0=sc581Pose;sc581Pose=function(I,o){try{const an=typeof an405==='function'?an405(I):0;if(an>=1900&&o&&/pagne/.test(o.m||''))o.m='homme_chemise'}catch(e){}return s0.apply(this,arguments)}}
// ---- duels : « captif contre marin en duel de légende sont pareils, l'officier de bord est identique » — le modèle 3D d'un
// combattant se cherche par sa clé (f.k) ; les forbans et plusieurs personnages n'avaient pas de clé dans leur fiche, et tombaient
// tous sur le même modèle par défaut (l'homme en chemise). Chaque fiche reçoit sa clé à l'ouverture du duel.
// Lucie, la karatéka de Sainte-Rose, avait le modèle d'un homme (« chinois ») : elle prend celui de la femme indienne, en attendant
// un vrai modèle de karatéka en kimono blanc.
function cles617(){try{for(const k in DUE.F){const f=DUE.F[k];if(f&&typeof f==='object'&&!f.k)f.k=k}}catch(e){}}
try{window.MOD3X=window.MOD3X||{};MOD3X.chkarate=['indienne','baton_coup']}catch(e){}
{const od=window.ouvrirDuel;if(typeof od==='function'){window.ouvrirDuel=function(a,b){cles617();try{if(typeof a==='string'&&DUE.F[a])DUE.F[a].k=a;if(typeof b==='string'&&DUE.F[b])DUE.F[b].k=b}catch(e){}return od.apply(this,arguments)}}}
setTimeout(cles617,3000);
// ---- « ouvre tout pour pouvoir les tester » : un interrupteur « Tout ouvert (essais) » dans Petits jeux. Quand il est allumé,
// les songes, les tournois gagnés et les paliers se lisent comme acquis — sans être écrits dans la vraie progression : on l'éteint,
// tout redevient comme avant (seules les vraies victoires et les vraies visions jouées pendant l'essai restent).
const TOUT617={on(){try{return localStorage.getItem('tsa-tout617')==='1'}catch(e){return false}},
 faux(){const v={};try{Object.keys(VIS276).forEach(k=>v[k]=1)}catch(e){}try{PERS277.forEach(p=>{if(p.v)v[p.v]=1})}catch(e){}try{Object.values(VIS278).forEach(k=>v[k]=1)}catch(e){}
  const P={};try{Object.keys(TOURN186).forEach(z=>P[z]={essai617:50})}catch(e){}['sud','ville','ocean','champ','boss'].forEach(z=>P[z]=P[z]||{essai617:50});return {v,P}}};
try{const l0=DEB277.lire.bind(DEB277),e0=DEB277.ecrire.bind(DEB277);DEB277.reel617=l0;
 DEB277.lire=function(){const o=l0();if(!TOUT617.on())return o;const F=TOUT617.faux();o.v=Object.assign({},F.v,o.v||{});if(!o.tg)o.tg=1;o.faux617=1;return o};
 DEB277.ecrire=function(o){try{if(o&&o.faux617){const r=l0(),F=TOUT617.faux();o=Object.assign({},o);delete o.faux617;o.v=Object.assign({},o.v);for(const k in o.v)if(F.v[k]&&o.v[k]===1&&!(r.v&&r.v[k]))delete o.v[k];if(o.tg===1&&!r.tg)delete o.tg}}catch(e){}return e0(o)}}catch(e){}
try{const l1=PALM186.lire.bind(PALM186);PALM186.reel617=l1;
 PALM186.lire=function(){const P=l1();if(!TOUT617.on())return P;const F=TOUT617.faux().P;for(const z in F){P[z]=Object.assign({},F[z],P[z]||{})}return P};
 PALM186.gagne=function(z,k){const P=l1();P[z]=P[z]||{};P[z][k]=(P[z][k]||0)+1;try{localStorage.setItem('tsa-tournois',JSON.stringify(P))}catch(e){}}}catch(e){}
{const m0=menuPJ;menuPJ=function(){const r=m0.apply(this,arguments);try{const b=document.querySelector('#ecran .bloc');if(b&&!b.querySelector('#tout617')){const d=document.createElement('div');d.id='tout617';d.style.cssText='margin:6px 0 10px;padding:6px 10px;border:1px dashed #c9a35a;border-radius:6px';
  const maj=()=>{const on=TOUT617.on();d.innerHTML='<label style="display:flex;gap:8px;align-items:center;cursor:pointer"><input type="checkbox" '+(on?'checked':'')+'> <b>🔓 Tout ouvert (essais)</b></label><small style="opacity:.8">Tous les combattants, boss, champions et tournois jouables, pour tester. Votre vraie progression n’est pas touchée : décochez pour la retrouver.</small>';d.querySelector('input').onchange=ev=>{try{localStorage.setItem('tsa-tout617',ev.target.checked?'1':'0')}catch(x){}maj()}};maj();const h=b.querySelector('h1');if(h)h.after(d);else b.prepend(d)}}catch(e){}return r}}
