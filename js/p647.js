// ===== p647 : en incarnation, on voit où cueillir et où pêcher ; ce qu'on cueille se voit dans la main =====
// Remarques de l'auteur du 11/12 : « quand on voit des plantes, une petite icône translucide pour montrer qu'on peut cueillir là, comme pour
// les camarons ou les anguilles à pêcher » ; « il vient de cueillir ? il n'a rien vu, mais le geste était bon ».
// · 🌿 au-dessus des arbres et plantes à moins de 9 m (les 4 plus proches), effacée deux minutes après qu'on y a cueilli ;
// · 🦐 sur le point de rivière le plus proche (à moins de 12 m), pour ceux qui pêchent (pas les colons) ;
// · après « Cueillir », la cueillette (fruit ou feuilles) reste 2,5 s dans la main droite.
const ICO647={tex:{},pool:[],cueilli:new Map(),t:0};
function ico647Tex(e){if(ICO647.tex[e])return ICO647.tex[e];const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.font='44px serif';g.textAlign='center';g.textBaseline='middle';g.fillText(e,32,36);const t=new THREE.CanvasTexture(c);ICO647.tex[e]=t;return t}
function ico647(I,i,e,x,y,z){let s=ICO647.pool[i];if(!s||s.parent!==I.S3){s=new THREE.Sprite(new THREE.SpriteMaterial({map:ico647Tex(e),transparent:true,opacity:.5,depthWrite:false,depthTest:false}));s.scale.set(.45,.45,.45);s.renderOrder=3;I.S3.add(s);ICO647.pool[i]=s}
 if(s.material.map!==ico647Tex(e)){s.material.map=ico647Tex(e);s.material.needsUpdate=true}s.position.set(x,y+Math.sin(performance.now()/600+i)*.05,z);s.visible=true}
{const b0=incBoucle287;incBoucle287=function(){const I=typeof INC!=='undefined'?INC:null;const r=b0.apply(this,arguments);try{if(!I||!I.h||!I.S3||I.duel)return r;if(I.k==='table427'||I.fini){ICO647.pool.forEach(q=>{if(q)q.visible=false});return r}/* v649 : pas d'icône de cueillette autour d'une partie de cartes (elle passait devant les mains) */const now=performance.now();if(now-ICO647.t<120)return r;ICO647.t=now;
  if(ICO647.S3!==I.S3){ICO647.S3=I.S3;ICO647.pool=[];ICO647.cueilli=new Map()}
  const h=I.h;let n=0;const L=(I.arb||[]).map(a=>[a,Math.hypot(a.x-h.x,a.z-h.z)]).filter(q=>q[1]<9&&q[1]>.6&&!(ICO647.cueilli.get(q[0])>now)).sort((a,b)=>a[1]-b[1]).slice(0,4);
  L.forEach(([a])=>ico647(I,n++,'🌿',a.x,I.hAt(a.x,a.z)+1.15,a.z));
  const colon=typeof colon644==='function'&&colon644(I);if(!colon&&I.riv&&I.riv.length){let b=null,bd=12;I.riv.forEach(p=>{const d=Math.hypot(p[0]-h.x,p[1]-h.z);if(d<bd){bd=d;b=p}});if(b)ico647(I,n++,'🦐',b[0],I.hAt(b[0],b[1])+.7,b[1])}
  for(let i=n;i<ICO647.pool.length;i++)if(ICO647.pool[i])ICO647.pool[i].visible=false}catch(e){}return r}}
// la cueillette dans la main
function main647(I,fruit){try{const h=I.h;if(!h||!h.root)return;let M=null;h.root.traverse(b=>{if(!M&&b.isBone&&/RightHand$/.test(b.name))M=b});if(!M)return;
 const g=new THREE.Group(),mat=c=>new THREE.MeshLambertMaterial({color:c});if(fruit){for(let i=0;i<3;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),mat(0x9a3a2a));s.position.set((i-1)*.04,0,.02*i);g.add(s)}}
 else{for(let i=0;i<4;i++){const f=new THREE.Mesh(new THREE.PlaneGeometry(.05,.14),new THREE.MeshLambertMaterial({color:0x4f8a3a,side:THREE.DoubleSide}));f.rotation.set(0,i*.8,.3);f.position.y=.05;g.add(f)}}
 const ws=new THREE.Vector3();M.getWorldScale(ws);g.scale.setScalar(1/Math.max(1e-3,ws.x));g.position.set(0,.08/Math.max(1e-3,ws.x),0);M.add(g);setTimeout(()=>{try{M.remove(g)}catch(e){}},2500);
 const a=(I.arb||[]).map(a=>[a,Math.hypot(a.x-h.x,a.z-h.z)]).sort((x,y)=>x[1]-y[1])[0];if(a&&a[1]<3)ICO647.cueilli.set(a[0],performance.now()+120000)}catch(e){}}
try{if(typeof ACT380!=='undefined'&&ACT380.cueillir){const f0=ACT380.cueillir.f;ACT380.cueillir.f=function(c){const r=f0.apply(this,arguments);try{main647(c.I,/goyave|fruit/i.test(String(r)))}catch(e){}return r}}}catch(e){}
