// ===== p627 : les modèles de la communauté Meshy (CC BY 4.0) décorent les incarnations et les épopées =====
// « certains sont pour incarnation, d'autres pour petit jeu et beaucoup pour décorer partout » — le choix de l'auteur (82 modèles
// gardés). Ici, ce qui se pose de soi-même dans les lieux, selon la région, l'époque et ce qu'il y a autour :
//  · la nature, case par case autour du personnage (comme les herbes peintes de p506) : fougères et rochers moussus dans les Hauts ;
//    bananiers, songes, bambous, touffes et pierres à mi-pente ; agaves, raquettes, buissons secs et herbes sèches dans l'Ouest ;
//    cocotiers au bord de mer. ✅ Le songe (Colocasia), le bananier, le bambou, l'agave et la raquette (figuier de Barbarie) sont
//    des plantes introduites devenues communes à La Réunion ; les fougères et les rochers de basalte moussus sont ceux des Hauts.
//  · autour des cases : un petit jardin (tomates, herbes aromatiques, gingembre, songes, fleurs), des poules, un panier, et selon
//    l'époque une charrette (XVIIIᵉ–XXᵉ s.), un mulet bâté, une vache, une brouette (XXᵉ s.).
//  · les épopées des Hauts : les vrais rochers moussus et les fougères de la communauté, au bord du terrain de jeu (jamais dessus).
// v630 : quatre modèles de plus. ✅ Le palmiste (Dictyosperma album, Acanthophoenix rubra) est un palmier indigène de La Réunion, des forêts
//   humides de l'Est et du Sud ; ✅ les coulées et arêtes de basalte noir sont celles du volcan et des Hauts ; les graminées à plumets
//   habillent les savanes sèches de l'Ouest (🎮 l'espèce exacte du modèle n'est pas identifiée). La poule rousse (cm_poule2) manquait.
// 🎮 La disposition est inventée. Rien ne se pose sur un chemin, une chaussée, une plage, dans l'eau ou dans une case.
const CM627={barque:1,caleche:1,diligence:1,banc:1,washingtonia:1,palmier2:1,paquerettes:1,pousses:1,cabane:1,
 fougere1:1,fougere2:1,fougere3:1,fougeres:1,fougerecrosse:1,rochersjungle:1,tasrochers:1,monolithe:1,rocherplat:1,rochers:1,pierres:1,brindilles:1,carex:1,
 bananier:1,songe:1,bambou:1,touffe:1,feuillages:1,verdure:1,agave:1,raquette:1,buissonsec:1,herbesseches:1,rocherrouge:1,cocotier:1,cocotiers2:1,cocotierpenche:1,palmier2:1,
 tomates:1,tomate2:1,aromates:1,gingembre:1,fleurs:1,iris:1,paquerettes:1,poule:1,poule2:1,panier:1,charrette:1,mulet:1,vache:1,brouette:1,buisson:1,pousses:1,rochersmousse:1,arete:1,palmiste:1,plumets:1};
// hauteur (m) de chaque modèle posé, et s'il se mesure par sa longueur (bêtes, charrettes)
const H627={barque:{L:4.6},caleche:{L:4.2},diligence:{L:5},banc:{L:1.8},washingtonia:11,palmier2:7,paquerettes:.35,pousses:.4,cabane:{L:5},fougere1:1.1,fougere2:1.2,fougere3:1,fougeres:.8,fougerecrosse:.9,rochersjungle:1.6,tasrochers:1.4,monolithe:2.6,rocherplat:1,rochers:1.2,pierres:.5,brindilles:.3,carex:.9,
 bananier:3.6,songe:1.3,bambou:5,touffe:.6,feuillages:.7,verdure:1.4,agave:1.3,raquette:1.6,buissonsec:1.2,herbesseches:.7,rocherrouge:1.2,cocotier:9,cocotiers2:9,cocotierpenche:8,palmier2:7,
 tomates:.9,tomate2:.8,aromates:.5,gingembre:.6,fleurs:.5,iris:.6,paquerettes:.35,poule:.45,poule2:.45,panier:.45,charrette:{L:2.8},mulet:{L:2.1},vache:{L:2.3},brouette:{L:1.5},buisson:1.6,pousses:.4,rochersmousse:1,arete:.9,palmiste:9,plumets:1.1};
const T627={};const RAC627={songe:.24,gingembre:.3,tomate2:.22,fougere1:.06};// la part des racines (sous terre)
// gabarits : [{ge,mat,m}] (géométrie, matériau, matrice dans le modèle normalisé à 1 m de haut, pied à 0)
function gab627(k){if(T627[k])return T627[k];T627[k]=mod104('cm_'+k).then(T=>{T.updateMatrixWorld(true);const h=T.userData.h||1,l=T.userData.l||1,hh=H627[k],s=(hh&&hh.L)?1/l:1/h;const L=[];
  const rot=(hh&&hh.L)?new THREE.Matrix4().makeRotationY(Math.PI/2):new THREE.Matrix4();/* les modèles « en longueur » (bêtes, voitures à cheval, barques, bancs) ont l'avant vers -x : on le tourne vers +z */
  T.traverse(m=>{if(!m.isMesh)return;const mx=rot.clone().multiply(new THREE.Matrix4().makeScale(s,s,s)).multiply(m.matrixWorld);const mats=(Array.isArray(m.material)?m.material:[m.material]).map(x=>{const c=x.clone();if(c.map)c.map.encoding=THREE.sRGBEncoding;if(typeof pres506==='function')pres506(c,(hh&&!hh.L&&hh>2)?3.6:1.8);/* les grandes plantes (bananier, bambou, cocotier) s'effacent plus tôt près de la caméra : leurs feuilles, de près, sont de grands aplats */return c});L.push({ge:m.geometry,mat:mats.length>1?mats:mats[0],m:mx})});
  return {L,unite:(hh&&hh.L)?'L':'H',hl:h/l}});return T627[k]}
// un groupe d'objets du même modèle : P = [[x,y,z,rotY,taille]] (taille = hauteur, ou longueur pour les bêtes et charrettes)
function pose627(k,P,parent,nom){return gab627(k).then(G=>{if(!P.length)return null;const grp=new THREE.Group();grp.name=nom||('cm627_'+k);const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),Y=new THREE.Vector3(0,1,0);
  G.L.forEach(o=>{const im=new THREE.InstancedMesh(o.ge,o.mat,P.length);P.forEach(([x,y,z,r,t],i)=>{M.compose(new THREE.Vector3(x,y-(RAC627[k]||0)*t,z),Q.setFromAxisAngle(Y,r),new THREE.Vector3(t,t,t)).multiply(o.m);im.setMatrixAt(i,M)});im.instanceMatrix.needsUpdate=true;im.frustumCulled=false;im.userData.v506=1;grp.add(im)});
  parent.add(grp);return grp})}
// ---- les incarnations : la nature case par case, et les abords des cases ----
const NAT627={hauts:[['fougere2',2],['fougere3',2],['fougerecrosse',1.4],['fougeres',1.5],['rochersjungle',.6],['tasrochers',.5],['monolithe',.12],['rocherplat',.4],['brindilles',.6],['carex',.8],['rochersmousse',.5],['arete',.15]],
 mi:[['bananier',.5],['songe',.8],['bambou',.25],['touffe',1.2],['feuillages',1],['fougere1',.8],['rochers',.12],['verdure',.4],['buisson',.5],['palmiste',.1]],
 ouest:[['agave',.3],['raquette',.25],['buissonsec',.9],['herbesseches',1.6],['rocherrouge',.35],['rochers',.15],['plumets',.9]],
 sud:[['bananier',.6],['songe',.6],['touffe',1],['feuillages',.8],['buisson',.5],['bambou',.2],['arete',.12],['palmiste',.08]],
 est:[['bananier',.7],['songe',1],['bambou',.35],['fougere1',.7],['verdure',.5],['touffe',.9],['rochersmousse',.5],['palmiste',.15]]};
function inc627(I){if(!I||!I.S3||!I.v506||I.c627)return;I.c627={n:0,cases:0};const V=I.v506,R=typeof region337==='function'&&I.C?region337(I.C):{n:'mi'},an=typeof an405==='function'?an405(I):1750;
 const libre=(x,z,m)=>{try{if(I.hAt(x,z)<-.3)return false;/* pas dans l'eau */if(I.dPiste&&I.dPiste(x,z)<2+(m||0)+(I.rue617?2.5:0))return false;if(I.surPlage616&&I.surPlage616(x,z))return false}catch(e){}for(const o of V.obs)if(Math.hypot(x-o[0],z-o[1])<o[2]+(m||0))return false;if(I.riv)for(const r of I.riv)if(Math.hypot(r[0]-x,r[1]-z)<(r[2]||3)+1.5)return false;return true};
 const G=new THREE.Group();G.name='cm627';G.userData.v506=1;I.S3.add(G);I.c627.G=G;
 // 1) la nature, autour du point de départ (rayon 70 m), déterministe
 /* ❓ la date d'arrivée de l'agave et de la raquette n'est pas établie ici : on ne les montre qu'à partir de 1850 */const liste=(I.rue617?[['touffe',1],['feuillages',1],['fleurs',.4],['bananier',.3],['songe',.3]]/* en ville : les jardins, pas la brousse */:(NAT627[R.n]||NAT627.mi)).filter(e=>an>=1850||!/agave|raquette/.test(e[0])),P={};const cx=(I.h&&I.h.x)||0,cz=(I.h&&I.h.z)||0;let s0=Math.floor(cx*13+cz*7);
 for(let q=0,NQ=I.rue617?110:(R.n==='ouest'?420:600);q<NQ;q++){const a=h506(s0+q*1.37)*6.283,d=6+Math.sqrt(h506(s0+q*2.91))*64,x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d;let tot=0;liste.forEach(e=>tot+=e[1]);let u=h506(s0+q*5.3)*tot,ch=liste[0][0];for(const e of liste){u-=e[1];if(u<=0){ch=e[0];break}}
  const big=/bambou|bananier|monolithe|palmiste|arete/.test(ch);if(!libre(x,z,big?2:.8))continue;const t=(H627[ch].L||H627[ch])*(.75+h506(s0+q*7.7)*.5);(P[ch]=P[ch]||[]).push([x,I.hAt(x,z)-.05,z,h506(s0+q*9.1)*6.283,t])}
 // au bord de mer (bas, près de la plage) : des cocotiers
 if(I.surPlage616){const C=[];for(let q=0;q<160;q++){const a=h506(s0+q*3.3+1)*6.283,d=8+h506(s0+q*4.1)*70,x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d;let pres=false;for(const [dx,dz] of [[4,0],[-4,0],[0,4],[0,-4]])if(I.surPlage616(x+dx,z+dz))pres=true;if(!pres||!libre(x,z,1.5))continue;C.push([x,I.hAt(x,z)-.1,z,h506(s0+q)*6.283,7+h506(s0+q*2)*4])}
  const k=['cocotier','cocotiers2','cocotierpenche'];C.forEach((c,i)=>{(P[k[i%3]]=P[k[i%3]]||[]).push(c)})}
 // 2) les abords des cases (les obstacles de 3 à 14 m : cases, magasins)
 const cases=V.obs.filter(o=>o[2]>2.5&&o[2]<10).slice(0,24);I.c627.cases=cases.length;
 cases.forEach((o,i)=>{const s=Math.floor(o[0]*31+o[1]*17)+i,ang=h506(s)*6.283,rr=o[2]+1.2,px=(k,da,dr,t,rot)=>{const a=ang+da,x=o[0]+Math.cos(a)*(rr+dr),z=o[1]+Math.sin(a)*(rr+dr);if(!libre(x,z,.1))return;(P[k]=P[k]||[]).push([x,I.hAt(x,z)-.03,z,rot!=null?rot:h506(s+da)*6.283,t])};
  // le jardin (deux ou trois plants côte à côte)
  const jard=[['tomates',.9],['tomate2',.8],['aromates',.5],['gingembre',.6],['songe',1.2],['fleurs',.5],['iris',.6],['paquerettes',.35],['pousses',.4]];const j1=jard[Math.floor(h506(s+1)*jard.length)],j2=jard[Math.floor(h506(s+2)*jard.length)];
  for(let q=0;q<3;q++)px(q%2?j2[0]:j1[0],.25+q*.18,.4,(q%2?j2[1]:j1[1])*(.85+h506(s+q)*.3));
  // les poules (deux ou trois)
  const np=1+Math.floor(h506(s+3)*3);for(let q=0;q<np;q++)px(q%2?'poule2':'poule',1.3+q*.25,1+h506(s+q*3)*2,.4+h506(s+q)*.1);
  if(h506(s+4)<.5)px('panier',-.6,.1,.45);
  if(an>=1730&&an<1960&&h506(s+5)<.35)px('charrette',2.4,2.2,2.8,ang+2.4+Math.PI/2);
  if(an>=1730&&h506(s+6)<.3)px('mulet',3,3,2.1);
  if(an>=1700&&h506(s+7)<.22)px('vache',3.6,4,2.3);
  if(an>=1900&&h506(s+8)<.35)px('brouette',-1.2,.6,1.5)});
 // 3) au bord de la route en ville : bancs ; au XIXᵉ siècle une calèche ou une diligence à l'arrêt ; après 1950 des palmiers d'ornement
 //    (✅ calèches et diligences à Saint-Denis au XIXᵉ s. ; ✅ palmiers royaux et washingtonias plantés dans les villes au XXᵉ s.)
 // 4) sur la plage : des barques tirées au sec (✅ la pêche en barque, sur toutes les côtes)
 try{const bord=(dmin,dmax,n,seed)=>{const L=[];for(let q=0;q<n*14&&L.length<n;q++){const a=h506(seed+q*1.7)*6.283,d=6+h506(seed+q*2.3)*55,x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d,dp=I.dPiste?I.dPiste(x,z):99;if(dp<dmin||dp>dmax)continue;if(!libre(x,z,-1.6+(dmin>3?.2:0))&&dp<dmin)continue;
     /* le long de la route : la tangente est perpendiculaire à la pente de la distance au chemin */const gx=I.dPiste(x+.5,z)-I.dPiste(x-.5,z),gz=I.dPiste(x,z+.5)-I.dPiste(x,z-.5);let ok=true;for(const o of V.obs)if(Math.hypot(x-o[0],z-o[1])<o[2]*.8+.2)ok=false;if(!ok)continue;L.push([x,z,Math.atan2(gz,-gx)])}return L};
  if(I.rue617||I.ville627){bord(2.4,4.6,3,s0+71).forEach(([x,z,r])=>{(P.banc=P.banc||[]).push([x,I.hAt(x,z),z,r,1.8])});
   if(an>=1820&&an<1935)bord(3.2,4.2,1,s0+91).forEach(([x,z,r])=>{const k=h506(s0+5)<.5?'caleche':'diligence';(P[k]=P[k]||[]).push([x,I.hAt(x,z),z,r,(H627[k].L)])});
   if(an>=1950)bord(4.5,7,4,s0+113).forEach(([x,z,r],i)=>{const k=i%2?'palmier2':'washingtonia';(P[k]=P[k]||[]).push([x,I.hAt(x,z)-.1,z,r,H627[k]*(.85+h506(s0+i)*.3)])})}
}catch(e){console.warn('p627 bord',e)}
 Object.entries(P).forEach(([k,L])=>{I.c627.n+=L.length;pose627(k,L,G).catch(()=>{})});I.c627.P=Object.fromEntries(Object.entries(P).map(([k,L])=>[k,L.length]))}

// le chemin peut s'allonger après coup (selon la partie) : ce qui se retrouve dessus s'efface
function net627(I){if(!I||!I.c627||!I.c627.G||!I.dPiste)return;const m=new THREE.Matrix4(),v=new THREE.Vector3(),z0=new THREE.Matrix4().makeScale(0,0,0);let n=0;
 I.c627.G.children.forEach(g=>{const im0=g.children[0];if(!im0)return;const lim=/banc|caleche|diligence|washingtonia|palmier2/.test(g.name)?1.6:1.5;const off=[];for(let k=0;k<im0.count;k++){im0.getMatrixAt(k,m);if(m.elements[0]===0&&m.elements[5]===0)continue;v.setFromMatrixPosition(m);if(I.dPiste(v.x,v.z)<lim)off.push(k)}
  if(off.length){g.children.forEach(im=>{off.forEach(k=>im.setMatrixAt(k,z0));im.instanceMatrix.needsUpdate=true});n+=off.length}});I.c627.chemin=(I.c627.chemin||0)+n}
// les barques : la plage (p616) se reconnaît parfois après coup, on y revient
function barque627(I){if(!I||!I.c627||I.c627.barques!=null)return;if(!I.surPlage616)return;const V=I.v506,cx=(I.h&&I.h.x)||0,cz=(I.h&&I.h.z)||0,s0=Math.floor(cx*13+cz*7),P={};
  {let nb=0;for(let q=0;q<200&&nb<2;q++){const a=h506(s0+q*6.1+3)*6.283,d=8+h506(s0+q*3.9)*60,x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d;if(!I.surPlage616(x,z))continue;const y0=I.hAt(x,z);if(y0<-.3||y0>1.4)continue;/* la terre : du côté où le sol monte */const gx=I.hAt(x+2,z)-I.hAt(x-2,z),gz=I.hAt(x,z+2)-I.hAt(x,z-2);if(Math.hypot(gx,gz)<.02)continue;if(I.dPiste&&I.dPiste(x,z)<2.5)continue;let occ=false;for(const o of V.obs)if(Math.hypot(x-o[0],z-o[1])<o[2]+1)occ=true;if(occ)continue;/* (libre() refuse la plage : ici c'est voulu) */const terre=[gx,gz];
    nb++;(P.barque=P.barque||[]).push([x,I.hAt(x,z)-.05,z,Math.atan2(terre[0],terre[1]),4.6])/* la proue vers la terre, tirée au sec */}}
 /* ce qui a été posé avant que la plage soit connue s'efface de la plage et de l'eau (sauf les barques) */
 try{const m=new THREE.Matrix4(),v=new THREE.Vector3(),z0=new THREE.Matrix4().makeScale(0,0,0);I.c627.G.children.forEach(g=>{if(g.name==='cm627_barque')return;const im0=g.children[0];if(!im0)return;const off=[];for(let k=0;k<im0.count;k++){im0.getMatrixAt(k,m);v.setFromMatrixPosition(m);if(I.surPlage616(v.x,v.z)||I.hAt(v.x,v.z)<-.3)off.push(k)}if(off.length){g.children.forEach(im=>{off.forEach(k=>im.setMatrixAt(k,z0));im.instanceMatrix.needsUpdate=true});I.c627.plage=(I.c627.plage||0)+off.length}})}catch(e){}
 I.c627.barques=(P.barque||[]).length;if(P.barque){I.c627.n+=P.barque.length;I.c627.P.barque=P.barque.length;pose627('barque',P.barque,I.c627.G).catch(()=>{})}}
{const v0=veg506;veg506=function(I){const r=v0.apply(this,arguments);/* un peu après : le chemin et les cases sont alors tous posés */setTimeout(()=>{try{if(INC===I)inc627(I)}catch(e){console.warn('p627',e)}},1500);{let n=0;const iv=setInterval(()=>{try{if(INC!==I||++n>30){clearInterval(iv);return}if(I.c627&&I.c627.barques==null)barque627(I);net627(I)}catch(e){clearInterval(iv)}},3000)}return r}}
// ---- les épopées des Hauts (p622) : de vrais rochers moussus et des fougères au bord du terrain ----
{const d0=deco622;deco622=function(C){const r=d0.apply(this,arguments);try{const I=C.deco622;if(!I||!I.h0)return r;const G=C.SC.getObjectByName('deco622');if(!G)return r;const MP=C.MP,T=INF537.T||2.4,W2=MP[0].length*T/2,H2=MP.length*T/2;
  const dh=(x,z)=>Math.hypot(Math.max(0,Math.abs(x)-W2-1.2),Math.max(0,Math.abs(z)-H2-1.2));let sd=627;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};const P={};
  const L=[['rochersjungle',22,2.2],['tasrochers',16,1.8],['monolithe',4,3.2],['rocherplat',10,1.4],['fougere2',40,1.3],['fougere3',30,1.1],['fougerecrosse',24,1],['carex',20,.9],['rochersmousse',12,1.1],['arete',3,1]];
  L.forEach(([k,n,t])=>{for(let q=0;q<n*6&&(P[k]||[]).length<n;q++){const x=(rn()-.5)*(W2*2+70),z=-H2-30+rn()*(H2*2+50),d=dh(x,z);if(d<1.4||d>32)continue;const y=I.h0(x,z);if(y<-.2)continue;(P[k]=P[k]||[]).push([x,y-.08,z,rn()*6.283,t*(.7+rn()*.6)])}});
  if(/camp/i.test(((C.D&&C.D.n)||'')+' '+((C.D&&C.D.lieu)||''))){for(let q=0,nb=0;q<60&&nb<2;q++){const x=(rn()-.5)*(W2*2+20),z=-H2-6-rn()*8,d=dh(x,z);if(d<3||d>10)continue;nb++;(P.cabane=P.cabane||[]).push([x,I.h0(x,z)-.1,z,rn()*.6-.3,5])}}/* ✅ les camps marrons : des cases de branchages et de paille ; 🎮 le modèle est une cabane de rondins au toit de chaume */
  I.cm627=0;Object.entries(P).forEach(([k,Lp])=>{I.cm627+=Lp.length;pose627(k,Lp,G).catch(()=>{})})}catch(e){console.warn('p627 épopée',e)}return r}}
try{['Fougères (Forest Fern, Lush Green Fern, fern cluster, Shadow Ferns, Verdant Fern Curls)','Rochers moussus (Mossy Jungle Boulders, Mossy Boulder Pile, Mossbound Monolith, detailed wide rock, Low Poly Rock Formations, Stone Collection)','Bananier (Banana Palm in Bloom)','Songe (Three Elephant Ear Plants)','Bambou (Realistic Bamboo Plant)','Agave (Desert Crown)','Raquette (prickly pear)','Buisson sec (Desert Thornbush), herbes sèches, touffes, feuillages, rideau de verdure, buisson','Cocotiers (Photorealistic Palm Tree, Twin Island Palms, Starlit Paradise), palmier (Palm2)','Jardin : tomates, herbes aromatiques, gingembre, fleurs, iris','Poules (Chicken 3D Model, poule rousse)','Tour d’habitation (Skyline Nexus)','Barque (Weathered Wooden Rowboat)','Calèche (Ornate Horsedrawn), diligence (Stagecoach Majesty)','Banc de pierre (Stone Bench)','Palmiers (Solitary Washingtonia Filifera, Palm2)','Pâquerettes (Daisy Meadow), jeunes pousses (Emerald Shoots)','Cabane (Thatched Log Cabin)','Rochers moussus (Merry Gnome)','Arête rocheuse (Snowcrest Ridge)','Palmiste (Solitary Palm, allégé)','Graminées à plumets (Sunlit Purple Plumes, allégé)','Charrette (Medieval Wooden Cart), mulet bâté (The Wandering Pack Mule), vache (Mocha Belle), brouette (Rusty Wheelbarrow), panier en osier (Wicker Basket)'].forEach(n=>CRED144.push([n+' — modèles 3D, licence CC BY 4.0','communauté Meshy']))}catch(e){}
