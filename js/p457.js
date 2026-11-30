
// ===== p457 : les bêtes du camp contournent ce qui est posé =====
// Les chiens et les cochons erraient au hasard et passaient à travers le feu, les cases, les arbres et les bûches. Une fois le camp bâti,
// on relève tout ce qui est posé (empreinte au sol de chaque objet du décor, en cercle) ; à chaque pas, une bête qui entre dans un
// cercle en est repoussée et repart dans l'autre sens.
function obsCamp457(V){const L=[],B=new THREE.Box3(),c=new THREE.Vector3(),s=new THREE.Vector3();V.sc.updateMatrixWorld(true);
 const voir=(o,n)=>{if(!o.visible||o.isLight||o.isCamera||o.userData.vil457)return;try{B.setFromObject(o);if(B.isEmpty())return;B.getSize(s);B.getCenter(c);
  const r=Math.max(s.x,s.z)/2;if(r>3.2){if(n<3)o.children.forEach(ch=>voir(ch,n+1));return}if(r<.18||s.y<.08)return;
  // un objet long (bûche, banc) : une file de petits cercles le long de sa longueur
  const lo=Math.max(s.x,s.z),la=Math.min(s.x,s.z);if(lo>2.2*la&&lo>.9){const k=Math.ceil(lo/(la+.3)),ax=s.x>s.z;for(let i=0;i<k;i++){const u=(i+.5)/k-.5;L.push({x:c.x+(ax?u*lo:0),z:c.z+(ax?0:u*lo),r:la/2+.3})}return}
  L.push({x:c.x,z:c.z,r:r*.85+.25})}catch(e){}};V.sc.children.forEach(o=>voir(o,0));
 // le foyer du centre, toujours
 L.push({x:0,z:-30,r:1.1});return L}
{const c0=vpCamp152;vpCamp152=function(V){const r=c0.apply(this,arguments);try{V.obs457=obsCamp457(V)}catch(e){}return r}}
{const vb=vpBoucle;vpBoucle=function(){const r=vb.apply(this,arguments);try{const V=VP;if(!V||!V.obs457||!V.betes97)return r;
 V.betes97.forEach(b=>{if(b.k==='papangue'||!b.w)return;for(const o of V.obs457){const dx=b.x-o.x,dz=b.z-o.z,d=Math.hypot(dx,dz);if(d<o.r){const k=(d||.01);b.x=o.x+dx/k*o.r;b.z=o.z+dz/k*o.r;b.cap=Math.atan2(dx,dz)+(Math.random()-.5);b.w.position.x=b.x;b.w.position.z=b.z;b.w.position.y=V.h(b.x,b.z);break}}})}catch(e){}return r}}
// ===== (p457, suite) un saisie, ça sert : on y mange, on s'y assoit =====
// Le saisie garde une place propre. Au bord du camp, celui du repas : les bols, la marmite, le manioc et les bananes posés dessus ;
// ceux qui se reposent viennent s'y asseoir. (Celui des soins, déplacé hors du foyer en p455, garde ses herbes et ses calebasses.)
try{poste454({k:'repas',clip:'assis',T:[-3.9,-28.3],S:[-3.9,-27.45],pour:(r,p)=>tacheDe(p)==='repos',
 decor:(g,V)=>{const n=natte350?natte350(1.5,1.0):null;if(n){n.position.y=.03;g.add(n)}
  const M=c=>new THREE.MeshLambertMaterial({color:c});
  if(typeof bol350==='function')[[-.45,.2],[-.15,.32],[.2,.28],[.45,.12]].forEach(([x,z])=>{const b=bol350(.22);b.position.set(x,.04,z);g.add(b)});
  const ma=new THREE.Mesh(new THREE.CylinderGeometry(.16,.13,.2,10),M(0x2a2622));ma.position.set(0,.13,-.15);g.add(ma);
  for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.CylinderGeometry(.035,.03,.24,6),M(0x8a5a32));m.rotation.z=Math.PI/2;m.rotation.y=i*.5;m.position.set(-.45+i*.06,.06,-.25);g.add(m)}
  for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.025,.03,.17,6),M(0xd8c040));b.rotation.z=Math.PI/2-.3+i*.15;b.position.set(.4+i*.04,.06,-.25);g.add(b)}}})}catch(e){console.warn('p457 repas',e)}
// ===== (p457, suite) la caverne qu'on voit depuis le camp =====
// Quand une caverne est connue tout près du camp (sur la carte : « Caverne à explorer », puis « Caverne sûre »), on en voit la bouche au bord
// du camp. Pas encore explorée : une entrée noire, rien dedans. Explorée et sûre : on y vit — un feu à l'abri, des nattes pour dormir,
// des provisions ; et à l'entrée, quelques pierres dressées et un tissu rouge, l'offrande aux ancêtres.
// ✅ Les marrons s'abritaient sous roche : foyers, os de pétrels et de cabris, pipe en kaolin (Vallée secrète de Cilaos, abri HBC13).
// 🗣 La caverne comme lieu des ancêtres, chez les Malgaches : tradition ; l'archéologie n'en a pas encore trouvé de trace dans l'île.
function cavProche457(){try{if(!S||!S.cav97||typeof camps!=='function'||!camps().length)return null;const c=camps()[0];let best=null;
 Object.keys(S.cav97).forEach(i=>{const d=hd(c,T[+i]);if(d<=1&&(!best||d<best.d))best={i:+i,d}});if(!best&&typeof grotte387==='function'&&grotte387(c,S.t[c.i]))best={i:c.i,d:0,camp:1};
 if(best)best.ok=!!(typeof cavOk160==='function'&&cavOk160()[best.i])||!!best.camp;return best}catch(e){return null}}
{const c0=vpCamp152;vpCamp152=function(V){const r=c0.apply(this,arguments);try{const cv=cavProche457();if(!cv)return r;const X=-1.5,Z=-40.5,g=new THREE.Group();g.position.set(X,V.h(X,Z),Z);g.rotation.y=Math.atan2(0-X,-30-Z);V.sc.add(g);
  const roc=new THREE.MeshLambertMaterial({color:0x5e5a52,flatShading:true}),roc2=new THREE.MeshLambertMaterial({color:0x4a463f,flatShading:true});
  // la falaise : des blocs entassés en arc, percés d'une entrée
  [[-2.6,1.4,0,2.0],[2.6,1.5,0,2.1],[-1.4,3.1,-.3,1.8],[1.5,3.2,-.3,1.8],[0,3.9,-.6,2.0],[-4.2,.9,.4,1.5],[4.3,1,.4,1.6],[0,2,-1.8,3.0]].forEach(([x,y,z,s],k)=>{const m=new THREE.Mesh(new THREE.DodecahedronGeometry(s,0),k%2?roc2:roc);m.position.set(x,y,z);m.scale.set(1,.85,.9);m.rotation.set(k*.7,k*1.3,k*.4);g.add(m)});
  const bouche=new THREE.Mesh(new THREE.CircleGeometry(1.5,16,0,Math.PI),new THREE.MeshBasicMaterial({color:0x07060a}));bouche.scale.y=1.35;bouche.position.set(0,0,1.05);g.add(bouche);
  const sol=new THREE.Mesh(new THREE.PlaneGeometry(4,2.6).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({color:0x2a2420}));sol.position.set(0,.02,1.9);g.add(sol);
  if(cv.ok){const L=new THREE.PointLight(0xff8a3a,1.6,6,2);L.position.set(.6,.7,2.0);g.add(L);
   const feu=new THREE.Mesh(new THREE.ConeGeometry(.18,.4,6),new THREE.MeshBasicMaterial({color:0xffa040}));feu.position.set(.6,.2,2.0);g.add(feu);
   [[-.6,1.9],[1.7,2.3]].forEach(([x,z])=>{const n=typeof natte350==='function'?natte350(1,.6):null;if(n){n.position.set(x,.04,z);n.rotation.y=.3;g.add(n)}});
   const sac=new THREE.Mesh(new THREE.CylinderGeometry(.14,.18,.35,7),new THREE.MeshLambertMaterial({color:0x7d6845}));sac.position.set(1.4,.18,1.3);g.add(sac);
   // le porche : on y cuisine, on y mange, on s'y chauffe (✅ comme à l'abri HBC13) ; l'offrande, au bord de l'entrée : trois pierres dressées et un tissu rouge
   [[-1.9,1.1],[-1.65,1.25],[-2.1,1.35]].forEach(([x,z],k)=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.12,.35+k*.08,.1),roc);p.position.set(x,.18+k*.04,z);g.add(p)});
   const t=new THREE.Mesh(new THREE.PlaneGeometry(.3,.22),new THREE.MeshLambertMaterial({color:0xb02020,side:THREE.DoubleSide}));t.position.set(-1.85,.42,1.22);t.rotation.set(-.3,.2,0);g.add(t)}
  if(V.obs457){V.obs457.push({x:X,z:Z,r:4.6})}}catch(e){console.warn('p457 caverne',e)}return r}}
