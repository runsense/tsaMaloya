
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
// ===== (p457, suite) trois cartes d'histoire : la fuite après le cyclone, les premiers postes de guet, les bêtes des escales =====
// on retient la saison où un cyclone vient de passer (le compte « cyclone dans N saisons » repart vers le haut)
{let av=null;setInterval(()=>{try{if(!S||!S.cyc)return;const v=S.cyc.in;if(av!=null&&v>av+2)S.apCyc457=S.ns||0;av=v}catch(e){}},2000)}
try{Object.assign(EV,{
 cyc457:{tag:'Mémoire',an:'après le cyclone',si:()=>S&&!S.voieC&&S.year<1760&&S.apCyc457!=null&&(S.ns||0)-S.apCyc457<=2&&!(S.done&&S.done.cyc457),t:'Après le cyclone, on part',
  b:'Le cyclone a couché les cases, la canne et le maïs. Sur les habitations, tout le monde rebâtit, les commandeurs ne voient plus rien, et la faim arrive. Dans la nuit, des esclaves remontent les ravines grossies par la pluie. Ils arrivent au camp trempés, sans rien.',
  v:'Quand tout est par terre, la surveillance aussi.',
  h:'❓ Aucune archive trouvée ne dit que les premiers camps sont nés d’un cyclone. ✅ Mais les cyclones ruinaient régulièrement les récoltes de Bourbon et amenaient la disette ; ✅ et les premières fuites datent de 1663, dès l’arrivée des Malgaches de Louis Payen. 🗣 Le lien entre la tempête et la fuite est une lecture plausible, que le jeu propose.',
  o:[{n:'Les accueillir au camp',d:'Gens +2, vivres −2.',fx:{gens:2,vivres:-2}},{n:'Les guider vers un îlet plus haut',d:'Gens +1, cohésion +1, la traque monte un peu.',fx:{gens:1,coh:1,traque:2}}]},
 guet457:{tag:'Archive',an:'vers 1740',si:()=>S&&!S.voieC&&S.year>=1735&&S.year<1800&&(S.traque||0)>=15&&!(S.done&&S.done.guet457),t:'Les premiers postes de guet',
  b:'Les détachements montent maintenant, avec leurs chiens et leurs fusils. Au camp, on ne dort plus tous en même temps : quelqu’un veille sur la crête. Les chiens du camp aboient avant même qu’on entende les pas. Sur le sentier, on creuse des fosses, garnies de pieux, cachées sous les feuilles.',
  v:'La garde est née de la chasse.',
  h:'✅ Vers 1739-1740, le gouverneur forme des détachements de colons pour chasser les marrons ; le 7 septembre 1740, le Conseil supérieur promet une « pièce d’Inde » par marron pris, mort ou vif (portail de l’esclavage de La Réunion). ✅ Les camps se défendaient : chiens qui avertissaient, fossés à pieux empoisonnés cachés sous la végétation, îlets choisis près de l’eau. ✅ Dimitile est resté dans la mémoire comme « le guetteur ».',
  o:[{n:'Poster un guetteur sur la crête',d:'La traque baisse, cohésion +1.',fx:{traque:-4,coh:1}},{n:'Creuser des fosses sur le sentier',d:'La traque baisse, savoir +1.',fx:{traque:-3,savoir:1}}]},
 escale457:{tag:'Archive',an:'XVIIᵉ siècle',si:()=>S&&S.year>=1663&&S.year<1700&&!(S.done&&S.done.escale457),t:'Les bêtes des escales',
  b:'Bien avant les premiers habitants, les navires faisaient escale ici. Les marins lâchaient des cabris et des cochons sur l’île déserte, pour trouver de la viande au voyage suivant. Ils ont aussi laissé, sans le vouloir, les rats des cales. Les cabris sont devenus marrons dans les remparts ; les rats, eux, mangent le grain.',
  v:'Les premiers marrons de l’île ont été des bêtes.',
  h:'✅ Les marins portugais, hollandais, anglais et français lâchaient chèvres et porcs sur les îles désertes de leur route, comme réserve de viande ; les rats sont arrivés avec les navires. ❓ L’idée que ce sont les pirates qui ont lâché les premiers cabris ne colle pas aux dates : l’âge d’or des pirates de l’océan Indien vient plus tard, vers 1690-1725. Ils ont pu en relâcher d’autres, pas les premiers.',
  o:[{n:'Chasser le cabri marron',d:'Vivres +2.',fx:{vivres:2}},{n:'Protéger le grain des rats',d:'Vivres +1, santé +1.',fx:{vivres:1,sante:1}}]}})}catch(e){}

// traductions anglaises des nouveaux textes (p454-p457)
try{Object.assign(window.TR363=window.TR363||{},{"Après le cyclone, on part": "After the cyclone, they leave", "Le cyclone a couché les cases, la canne et le maïs. Sur les habitations, tout le monde rebâtit, les commandeurs ne voient plus rien, et la faim arrive. Dans la nuit, des esclaves remontent les ravines grossies par la pluie. Ils arrivent au camp trempés, sans rien.": "The cyclone has flattened the huts, the cane and the maize. On the estates everyone is rebuilding, the overseers see nothing any more, and hunger is coming. At night, enslaved people climb the ravines swollen by the rain. They reach the camp soaked, with nothing.", "Quand tout est par terre, la surveillance aussi.": "When everything is on the ground, so is the watch.", "Les accueillir au camp": "Take them into the camp", "Gens +2, vivres −2.": "People +2, food −2.", "Les guider vers un îlet plus haut": "Guide them to a higher îlet", "Gens +1, cohésion +1, la traque monte un peu.": "People +1, cohesion +1, the hunt rises a little.", "Les premiers postes de guet": "The first lookout posts", "Les détachements montent maintenant, avec leurs chiens et leurs fusils. Au camp, on ne dort plus tous en même temps : quelqu’un veille sur la crête. Les chiens du camp aboient avant même qu’on entende les pas. Sur le sentier, on creuse des fosses, garnies de pieux, cachées sous les feuilles.": "The detachments now come up, with their dogs and their guns. In the camp, no one sleeps at the same time any more: someone keeps watch on the ridge. The camp dogs bark before the footsteps can even be heard. On the path, pits are dug, lined with stakes, hidden under leaves.", "La garde est née de la chasse.": "The watch was born of the hunt.", "Poster un guetteur sur la crête": "Post a lookout on the ridge", "La traque baisse, cohésion +1.": "The hunt eases, cohesion +1.", "Creuser des fosses sur le sentier": "Dig pits on the path", "La traque baisse, savoir +1.": "The hunt eases, knowledge +1.", "Les bêtes des escales": "The animals of the stopovers", "Bien avant les premiers habitants, les navires faisaient escale ici. Les marins lâchaient des cabris et des cochons sur l’île déserte, pour trouver de la viande au voyage suivant. Ils ont aussi laissé, sans le vouloir, les rats des cales. Les cabris sont devenus marrons dans les remparts ; les rats, eux, mangent le grain.": "Long before the first inhabitants, ships stopped here. Sailors released goats and pigs on the empty island, to find meat on the next voyage. Without meaning to, they also left the rats from their holds. The goats went wild on the cliffs; the rats eat the grain.", "Les premiers marrons de l’île ont été des bêtes.": "The island’s first maroons were animals.", "Chasser le cabri marron": "Hunt the wild goat", "Vivres +2.": "Food +2.", "Protéger le grain des rats": "Protect the grain from rats", "Vivres +1, santé +1.": "Food +1, health +1.", "Son": "Sound", "Son du jeu": "Game sound", "Volume": "Volume", "Musique": "Music", "Radio lontan": "Radio lontan", "Coupée, l’ambiance reste : mer, vent, pluie, oiseaux.": "Off: the ambience stays — sea, wind, rain, birds.", "Une playlist SoundCloud en fond.": "A SoundCloud playlist in the background.", "🔊 Allumé": "🔊 On", "🔇 Coupé": "🔇 Off", "🎵 Allumée": "🎵 On", "🔇 Coupée": "🔇 Off", "📻 Choisir": "📻 Choose", "📻 En cours": "📻 Playing", "🔇 Musique": "🔇 Music", "🎶 Malbar": "🎶 Malbar", "🎶 Kabar": "🎶 Kabar", "🎶 Comptoirs": "🎶 Trading posts", "🎶 Moringue": "🎶 Moringue", "🎶 Électro": "🎶 Electro", "🎶 Dancehall": "🎶 Dancehall", "But": "Goal", "Replier": "Fold"})}catch(e){}
// ===== (p457, suite) l'ibis géant qui apparaît et disparaît sur la mer =====
// Le modèle « sk_ibis » (oiseaux de la carte) est un modèle à squelette : sa taille se calculait sur une boîte de chargement fausse
// (il sortait géant), et la caméra le masquait ou le montrait au gré de cette même boîte quand on tournait. Chaque oiseau cloné est
// maintenant remesuré sur sa vraie forme et ramené à sa taille, et toujours dessiné.
{const o0=oiseau390;oiseau390=function(k){const o=o0.apply(this,arguments);try{if(o&&o.userData&&o.userData.m393){o.traverse(m=>{if(m.isMesh||m.isSkinnedMesh)m.frustumCulled=false});
 const B=new THREE.Box3(),v=new THREE.Vector3();o.updateMatrixWorld(true);o.traverse(m=>{if(m.isSkinnedMesh&&m.skeleton){m.skeleton.update();const g=m.geometry,p=g.attributes.position;for(let i=0;i<p.count;i+=7){v.fromBufferAttribute(p,i);m.applyBoneTransform?m.applyBoneTransform(i,v):m.boneTransform&&m.boneTransform(i,v);v.applyMatrix4(m.matrixWorld);B.expandByPoint(v)}}else if(m.isMesh)B.expandByObject(m)});
 const h=B.isEmpty()?0:B.max.y-B.min.y,cible=k==='sol'?.07:.06;if(h>cible*1.6||(h>0&&h<cible*.4))o.scale.multiplyScalar(cible/h)}}catch(e){}return o}}
// ===== (p457, suite) la carte n'est plus un plateau carré posé dans le vide =====
// Au-delà du bord de la carte, il n'y avait rien : vue de haut (intro, pluie), l'île ressemblait à un gâteau posé sur un plateau.
// Une mer sans bord l'entoure maintenant, de la couleur de la mer profonde ; elle se fond au loin.
{const pose=()=>{try{if(typeof scene==='undefined'||typeof terr==='undefined'||!terr){setTimeout(pose,500);return}if(scene.getObjectByName('mer457'))return;
 const B=new THREE.Box3().setFromObject(terr),c=new THREE.Vector3();B.getCenter(c);const w=Math.max(B.max.x-B.min.x,B.max.z-B.min.z);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w*60,w*60).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x0c2d3e}));
 m.position.set(c.x,B.min.y-.02,c.z);m.name='mer457';scene.add(m)}catch(e){}};pose()}
