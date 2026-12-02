// ===== p486 : un feu de camp qui tient debout.
// · La marmite pendait à un trépied de trois perches dont on ne voyait qu'une : elle semblait flotter. Elle repose maintenant sur trois
//   pierres, au-dessus des braises — le foyer à trois pierres ✅ (Madagascar, et les cuisines au bois de La Réunion).
// · Les étincelles étaient des carrés : ce sont maintenant de petites braises rondes, qui montent et s'éteignent.
// (Le cercle de pierres autour du foyer était déjà là ✅ : « foyer central délimité par des pierres », Vallée secrète de Cilaos.) =====
const BRAISE486=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,240,200,1)');g.addColorStop(.35,'rgba(255,170,60,.8)');g.addColorStop(1,'rgba(255,90,10,0)');x.fillStyle=g;x.fillRect(0,0,32,32);const t=new THREE.CanvasTexture(c);return t})();
{const f0=feuNouveau135;feuNouveau135=function(){const g=f0.apply(this,arguments);try{const E=g.userData&&g.userData.E;if(E&&E.material){E.material.map=BRAISE486;E.material.size=.018;E.material.alphaTest=.02;E.material.needsUpdate=true}}catch(e){}return g}}
{const c0=vpCamp152;vpCamp152=function(V){const r=c0.apply(this,arguments);try{const G=V.sc.children.filter(o=>o.isGroup);let mar=null,perches=[];
 G.forEach(g=>g.children.forEach(o=>{if(!o.isMesh||!o.geometry||!o.geometry.parameters)return;const P=o.geometry.parameters;
  if(o.geometry.type==='SphereGeometry'&&Math.abs(P.radius-.38)<1e-3&&Math.hypot(o.position.x,o.position.z+30)<.2)mar=o;
  if(o.geometry.type==='CylinderGeometry'&&Math.abs(P.height-1.6)<1e-3&&Math.abs(P.radiusTop-.06)<1e-3&&Math.hypot(o.position.x,o.position.z+30)<.8)perches.push(o)}));
 if(!mar)return r;perches.forEach(p=>p.parent&&p.parent.remove(p));const y0=V.h(0,-30),pm=new THREE.MeshLambertMaterial({color:0x4e4a44,flatShading:true});
 [0,2.09,4.19].forEach((a,k)=>{const s=new THREE.Mesh(new THREE.DodecahedronGeometry(.2,0),pm);s.scale.set(1,1.25,1);s.position.set(Math.cos(a)*.36,y0+.22,-30+Math.sin(a)*.36);s.rotation.set(k,k*1.7,0);mar.parent.add(s)});
 mar.position.set(0,y0+.62,-30);
 // une anse et un couvercle de feuilles : on comprend que c'est une marmite
 const anse=new THREE.Mesh(new THREE.TorusGeometry(.3,.015,4,16,Math.PI),new THREE.MeshLambertMaterial({color:0x26221e}));anse.position.set(0,y0+.95,-30);mar.parent.add(anse)}catch(e){console.warn('p486',e)}return r}}
