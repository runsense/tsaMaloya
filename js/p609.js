// ===== p609 : la pêche aux bichiques se fait comme à La Réunion — on installe, on veille, puis on ramasse =====
// Demande depuis l'Atelier des gestes : « c'est pas comme ça : on installe et on veille puis ramasse ».
// Les pêcheuses de bichiques, à l'embouchure des rivières (carte), passent maintenant par les étapes de la pêche :
//  1. pousser les galets pour monter le canal en entonnoir, le long de la berge ;
//  2. poser la vouve au rétrécissement, gueule vers l'aval, et la lester de galets ;
//  3. veiller, assise au bord ;
//  4. relever la vouve et ramasser les bichiques.
// À côté d'elle : la vouve (nasse tressée) et le muret de galets du canal.
// ✅ La vouve est tressée en vacoa, en palmiste ou en nervures de feuilles de cocotier (nicoco) ; le canal de galets guide les
// bichiques qui remontent contre le courant vers l'ouverture de la vouve, tournée vers l'aval, lestée de galets.
// ✅ Aujourd'hui, la DEAL de La Réunion réglemente cette pêche (dépliant « bichiques ») : vouve d'au plus 80 cm de diamètre et 1,50 m
// de long, deux vouves par pêcheur de loisir, un canal libre où l'on ne pêche pas, ni barrage fixe ni bâche ou sac plastique.
const BQ609=['pierre_pousser','pierre_soulever','assis','bichique'],BQN609=['monte le canal de galets','pose et leste la vouve','veille au bord','relève la vouve'];
function vouve609(){const g=new THREE.Group(),m=new THREE.MeshLambertMaterial({color:0xb89a5a,wireframe:false}),k=.094;
 const v=new THREE.Mesh(new THREE.ConeGeometry(.4*k,1.5*k,10,1,true),new THREE.MeshLambertMaterial({color:0xb89a5a,side:THREE.DoubleSide}));v.rotation.z=Math.PI/2;v.position.set(.8*k,.2*k,0);g.add(v);
 const an=new THREE.Mesh(new THREE.TorusGeometry(.4*k,.04*k,5,12),m);an.rotation.y=Math.PI/2;an.position.set(.05*k,.2*k,0);g.add(an);
 const gal=new THREE.MeshLambertMaterial({color:0x4a4642});for(let i=0;i<9;i++){const s=new THREE.Mesh(new THREE.DodecahedronGeometry(.12*k),gal);const c=i<4?-1:i<8?1:0;s.position.set(i===8?.9*k:(-.3-(i%4)*.35)*k,.1*k,i===8?0:c*(.45+(i%4)*.2)*k);if(i===8)s.position.y=.5*k;g.add(s)}return g}
setInterval(()=>{try{if(typeof NAG173==='undefined'||!NAG173.L||typeof scene==='undefined')return;const now=performance.now()/1000;
 for(const k in NAG173.L){if(!/^bq/.test(k))continue;const f=NAG173.L[k];if(!f.g||!f.g.userData.mx)continue;const ri=+k.slice(2)||0,ph=Math.floor(now/7+ri)%4;
  if(f.ph609!==ph){f.ph609=ph;const mx=f.g.userData.mx,n=f.g.userData.n173||(f.g.userData.n173=Object.keys(fig173.cl).find(m=>(fig173.cl[m]||[]).some(a=>a.name==='bichique'))),L=(fig173.cl&&fig173.cl[n])||[];
   const cl=L.find(a=>a.name===BQ609[ph])||L.find(a=>a.name==='bichique');if(cl){mx.stopAllAction();mx.clipAction(cl).reset().play()}}
  if(!f.v609){f.v609=vouve609();scene.add(f.v609)}const g=f.g,a=g.rotation.y;f.v609.position.set(g.position.x+Math.sin(a)*.06,g.position.y,g.position.z+Math.cos(a)*.06);f.v609.rotation.y=a+Math.PI/2;f.v609.visible=g.visible!==false&&!!g.parent}
 // la vouve disparaît avec la pêcheuse
 (vouve609.L=vouve609.L||new Set()).forEach(o=>{});for(const o of scene.children)if(o.userData&&o.userData.v609&&!Object.values(NAG173.L).some(f=>f.v609===o))scene.remove(o);
 for(const k in NAG173.L){const f=NAG173.L[k];if(f.v609)f.v609.userData.v609=1}}catch(e){}},500);
{const A=(id,o)=>{if(typeof EV!=='undefined'&&!EV[id])EV[id]=Object.assign({tag:'Archive',o:[{n:'Continuer',d:'',fx:{},hist:1}]},o)};
 A('bichique1700',{y:1700,tag:'Nature',an:'toujours',t:'La pêche aux bichiques',b:'Aux embouchures, à la saison des pluies, les alevins (les bichiques) remontent les rivières. On ne les pêche pas au hasard : on monte d’abord, avec les galets de la rivière, un canal en entonnoir le long de la berge ; au rétrécissement, on pose la vouve — une nasse tressée en vacoa, en palmiste ou en nervures de cocotier (nicoco) —, la gueule vers l’aval, lestée de gros galets. Puis on veille. Et l’on relève.',
  v:'✅ Technique traditionnelle, toujours pratiquée. ✅ Aujourd’hui, la DEAL de La Réunion la réglemente : une vouve d’au plus 80 cm de diamètre et 1,50 m de long, deux vouves par pêcheur de loisir, un canal libre où l’on ne pêche pas, ni barrage fixe ni bâche ou sac plastique.',h:'DEAL La Réunion, dépliant « La pêche des bichiques ».'})}
try{Object.assign(window.TR363=window.TR363||{},{'La pêche aux bichiques':'Bichique fishing'})}catch(e){}
