// ===== p673 : la chasse, plus grande que son pré (12/12 : « au bord de la falaise on ne peut aller plus loin, mais qu'on voie au moins le
// paysage de l'île ! et on ne voit ni oiseau, ni ibis, ni pigeon, ni cochons sauvages, ni cerf… et pour les cabris : ramasser de l'herbe,
// l'entasser pour les attirer et les rabattre sur place ») =====
// · Le paysage : tout autour du terrain de chasse, la vraie ligne d'horizon de l'île, calculée sur le relief réel depuis la case où l'on
//   chasse (remparts, pitons, et la mer quand on la voit), en deux plans d'aquarelle, le proche plus vert, le lointain plus bleu.
// · Les bêtes, selon l'époque et l'altitude : cochons marrons (✅ lâchés par les premiers navigateurs), cerfs après 1755 (la règle déjà
//   suivie par le jeu en Survie ; ❓ la date d'introduction reste à vérifier), ibis de La Réunion avant 1710 (✅ chassé jusqu'à
//   disparaître au début du XVIIIᵉ siècle), pigeons de l'île avant 1700 (❓ même sort, plus tôt ; le « pigeon rose », lui, est de Maurice),
//   papangues et paille-en-queue dans le ciel (on ne les chasse pas).
// · L'herbe : T ramasse une brassée (sur l'herbe), B la pose en tas ; les cabris des environs viennent y brouter, et l'on peut les
//   approcher ou les rabattre (G) sur place.
const H673={};
function mpu673(){try{const a=xz(55.50,-21.1),b=xz(55.51,-21.1);return 1039.5/Math.hypot(b[0]-a[0],b[1]-a[1])}catch(e){return 100}}
function panorama673(){try{if(!F||!F.sc||!F.t||typeof alt!=='function')return;const t=F.t,mp=mpu673(),h0=Math.max(0,t.alt||alt(t.x,t.z))+1.6,y0=F.h(0,0)+1.6,N=120;
 const prof=(dmin,dmax)=>{const L=[];for(let i=0;i<=N;i++){const az=i/N*Math.PI*2;let best=-.04,mer=0,obst=0;for(let d=dmin;d<dmax;d*=1.07){const a=alt(t.x+Math.cos(az)*d/mp,t.z+Math.sin(az)*d/mp),ang=Math.atan2((a<=0?0:a)-h0,d);if(a<=0&&!obst&&ang>best-.002)mer=1;if(ang>best){best=ang;if(a>0)obst=1}}L.push([az,best,mer])}return L};
 const anneau=(L,R,cHaut,cBas,ordre)=>{const P=[],C=[],I=[];const ch=new THREE.Color(cHaut),cb=new THREE.Color(cBas),cm=new THREE.Color(0x6f93a8);
  L.forEach(([az,a,mer],i)=>{const x=Math.cos(az)*R,z=Math.sin(az)*R,yt=y0+Math.tan(Math.min(.6,a))*R,yb=y0-R*.08;P.push(x,yb,z,x,yt,z);const bas=mer?cm:cb;C.push(bas.r,bas.g,bas.b,ch.r,ch.g,ch.b);if(i){const k=i*2;I.push(k-2,k-1,k,k-1,k+1,k)}});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,fog:false,side:THREE.DoubleSide}));m.renderOrder=ordre;m.frustumCulled=false;F.sc.add(m);return m};
 // la mer, tout autour, quand on la voit
 const loin=prof(2500,45000),pres=prof(250,2500);
 const merM=new THREE.Mesh(new THREE.RingGeometry(150,195,96).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x7d9db0,fog:false,side:THREE.DoubleSide}));merM.position.y=y0-195*.08;F.sc.add(merM);
 H673.pano=[anneau(loin,190,0xb4c2cf,0x8a9fb2,-2),anneau(pres,172,0x9fb08f,0x5f7350,-1),merM];
 if(F.cam.far<260){F.cam.far=260;F.cam.updateProjectionMatrix()}
 // au bord du terrain : on ne tombe pas, mais on regarde
 H673.bord=0}catch(e){console.warn('p673 pano',e)}}
// ---------- les bêtes ----------
function oiseau673(col,env,queue){const g=new THREE.Group(),m=new THREE.MeshLambertMaterial({color:col,side:THREE.DoubleSide});const c=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),m);c.scale.set(1,.7,2.2);g.add(c);
 const ail=s=>{const a=new THREE.Mesh(new THREE.PlaneGeometry(env,.22),m);a.geometry.translate(s*env/2,0,0);a.rotation.x=-Math.PI/2;g.add(a);return a};g.userData.ai=[ail(1),ail(-1)];
 if(queue){const q=new THREE.Mesh(new THREE.PlaneGeometry(.04,queue),m);q.rotation.x=-Math.PI/2;q.position.z=-queue/2-.2;g.add(q)}return g}
function ibis673(){const g=new THREE.Group(),bl=new THREE.MeshLambertMaterial({color:0xf2efe6}),no=new THREE.MeshLambertMaterial({color:0x26221e});
 const c=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),bl);c.scale.set(1,.85,1.5);c.position.y=.55;g.add(c);const cou=new THREE.Mesh(new THREE.CylinderGeometry(.045,.05,.32,6),no);cou.position.set(0,.78,.22);cou.rotation.x=.5;g.add(cou);
 const t=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),no);t.position.set(0,.92,.34);g.add(t);const bec=new THREE.Mesh(new THREE.ConeGeometry(.02,.32,5),no);bec.position.set(0,.84,.5);bec.rotation.x=2.1;g.add(bec);
 [-.07,.07].forEach(x=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.4,4),no);p.position.set(x,.2,0);g.add(p)});return g}
function cochon673(){const g=new THREE.Group(),m=new THREE.MeshLambertMaterial({color:0x2e2420});const c=new THREE.Mesh(new THREE.SphereGeometry(.3,10,8),m);c.scale.set(.85,.75,1.45);c.position.y=.42;g.add(c);
 const t=new THREE.Mesh(new THREE.SphereGeometry(.17,8,6),m);t.position.set(0,.44,.45);g.add(t);const gr=new THREE.Mesh(new THREE.CylinderGeometry(.06,.07,.1,8),new THREE.MeshLambertMaterial({color:0x4a3a32}));gr.rotation.x=Math.PI/2;gr.position.set(0,.4,.62);g.add(gr);
 [[-.14,.25],[.14,.25],[-.14,-.25],[.14,-.25]].forEach(([x,z])=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(.04,.035,.24,5),m);p.position.set(x,.12,z);g.add(p)});return g}
function tortue673(){const g=new THREE.Group(),ca=new THREE.MeshLambertMaterial({color:0x4a4234}),pe=new THREE.MeshLambertMaterial({color:0x6a6050});
 const c=new THREE.Mesh(new THREE.SphereGeometry(.55,12,8,0,Math.PI*2,0,Math.PI/2),ca);c.scale.set(1,.85,1.25);c.position.y=.28;g.add(c);
 const t=new THREE.Mesh(new THREE.SphereGeometry(.13,8,6),pe);t.position.set(0,.36,.78);g.add(t);const cou=new THREE.Mesh(new THREE.CylinderGeometry(.08,.1,.32,6),pe);cou.rotation.x=1.1;cou.position.set(0,.33,.62);g.add(cou);
 [[-.38,.45],[.38,.45],[-.38,-.45],[.38,-.45]].forEach(([x,z])=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(.09,.1,.3,6),pe);p.position.set(x,.14,z);g.add(p)});return g}
// un oiseau qui marche plus qu'il ne vole (l'oiseau bleu, la huppe)
function oiseauSol673(col,bec,huppe,taille){const g=new THREE.Group(),m=new THREE.MeshLambertMaterial({color:col}),b=new THREE.MeshLambertMaterial({color:bec}),k=taille||1;
 const c=new THREE.Mesh(new THREE.SphereGeometry(.2*k,10,8),m);c.scale.set(1,.9,1.35);c.position.y=.42*k;g.add(c);const t=new THREE.Mesh(new THREE.SphereGeometry(.1*k,8,6),m);t.position.set(0,.66*k,.2*k);g.add(t);
 const be=new THREE.Mesh(new THREE.ConeGeometry(.04*k,huppe?.2*k:.14*k,6),b);be.rotation.x=huppe?2.0:1.75;be.position.set(0,.64*k,.32*k);g.add(be);
 if(huppe){const h=new THREE.Mesh(new THREE.ConeGeometry(.06*k,.2*k,6),new THREE.MeshLambertMaterial({color:0xe8e2d6}));h.rotation.x=-.6;h.position.set(0,.78*k,.12*k);g.add(h)}
 [-.06,.06].forEach(x=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(.015*k,.015*k,.3*k,4),b);p.position.set(x*k,.15*k,0);g.add(p)});return g}
function bete673(g,x,z,o){const a=Object.assign({m:g,x,z,dir:Math.random()*6,et:'calme',tf:0,mort:0,ta:0,v:6},o);F.sc.add(g);F.an.push(a);return a}
function betes673(){try{if(!F||F.mode!=='chasse')return;const y=(S&&S.year)||1700,t=F.t,R=(a,b)=>a+Math.random()*(b-a),pos=()=>{const a=R(0,6.28),d=R(22,70);return [Math.cos(a)*d,Math.sin(a)*d]};
 // l'Est humide, réserve sauvage longtemps peu colonisée, contre l'Ouest sec, colonisé vite (où pullulaient les tortues)
 let est=false;try{est=t.x>xz(55.53,-21.1)[0]}catch(e){}H673.est=est;
 // les cochons marrons, partout sauf tout en haut ; plus nombreux dans les forêts de l'Est
 if(t.alt<1900){const n=(t.forest?3:2)+(est?2:0);for(let i=0;i<n;i++){const [x,z]=pos(),g=cochon673();const a=bete673(g,x,z,{v:5.5,nom673:'Un cochon marron',viv673:4});if(typeof mod104==='function')mod104('ani_cochon').then(T=>{if(!F||a.mort)return;try{const m=clone104(T,.9);g.children.slice().forEach(c=>g.remove(c));g.add(m)}catch(e){}}).catch(()=>{})}}
 // les cerfs : ❓ date d'arrivée à La Réunion non trouvée ; les inventaires du XVIIᵉ siècle (exilés de Fort-Dauphin, premiers colons) citent cabris et cochons
 // marrons, aucun cerf (à Maurice, les Hollandais les lâchent dès 1639 ❓). Ici, 🎮 : pas de cerf avant 1755, dans les forêts des Hauts
 if(y>=1755&&(t.forest||t.alt>700)){for(let i=0;i<2;i++){const [x,z]=pos(),g=new THREE.Group();const a=bete673(g,x,z,{v:8.5,nom673:'Un cerf',viv673:5});g.add(cochon673());if(typeof mod104==='function')mod104('ani_cerf').then(T=>{if(!F||a.mort)return;try{const m=clone104(T,1.35);g.children.slice().forEach(c=>g.remove(c));g.add(m)}catch(e){}}).catch(()=>{})}}
 // ✅ les tortues terrestres (Cylindraspis indica) : innombrables au XVIIᵉ siècle, sans peur de l'homme ; exterminées sur les côtes au XVIIIᵉ ;
 // les dernières survivent dans les Hauts jusqu'aux années 1840 (la dernière signalée au-dessus de Cilaos)
 {const n=y<1750&&t.alt<900?(est?2:4):(y<1845&&t.alt>=1000?1:0);for(let i=0;i<n;i++){const [x,z]=pos();bete673(tortue673(),x,z,{v:.35,nom673:'Une tortue de terre',viv673:6,tort673:1})}}
 // l'ibis, avant 1710, qui ne se méfie pas
 if(y<1710&&t.alt>300){for(let i=0;i<3;i++){const [x,z]=pos();bete673(ibis673(),x,z,{v:2.2,nom673:'Un solitaire (l’ibis de Bourbon)',viv673:2,ibis673:1})}}
 // ✅ l'oiseau bleu (talève, Porphyrio caerulescens) : sur les hautes plaines (Plaine des Cafres, vers 1 600-1 800 m), il vole peu et mal ;
 // la chasse l'éteint : dernière mention sûre vers 1730
 if(y<1735&&t.alt>=1350&&t.alt<2200){for(let i=0;i<2;i++){const [x,z]=pos();bete673(oiseauSol673(0x2c4a8a,0xc0302a,0,1.25),x,z,{v:1.8,nom673:'Un oiseau bleu',viv673:3,bleu673:1})}}
 // ✅ la huppe de Bourbon (Fregilupus varius), des forêts ; chassée pour sa chair, dite nuisible aux cultures : disparue vers 1850
 if(y<1850&&t.forest&&t.alt<1700){const [x,z]=pos();bete673(oiseauSol673(0x8a8478,0xe0d8b0,1,.8),x,z,{v:3,nom673:'Une huppe',viv673:1,huppe673:1})}
 // ❓ les bœufs marrons des hautes plaines (signalés par l'auteur, source à vérifier) : rares, 🎮
 if(y<1730&&!t.forest&&t.alt>1000&&Math.random()<.5){const [x,z]=pos();const g=cochon673();g.scale.set(1.9,1.9,1.9);g.traverse(o=>{if(o.material)o.material=new THREE.MeshLambertMaterial({color:0x5a4030})});bete673(g,x,z,{v:6,nom673:'Un bœuf marron',viv673:9})}
 // ✅ le pigeon de La Réunion (Nesoenas duboisi), disparu vers 1700
 if(y<1700&&t.forest){for(let i=0;i<2;i++){const [x,z]=pos();bete673(oiseauSol673(0x7d8a9c,0xa06040,0,.7),x,z,{v:2.5,nom673:'Un pigeon de Bourbon',viv673:1,ramier673:1})}}
 // les tourterelles (notes de l'auteur, 12/12) : ✅ la tourterelle malgache, le « ramier » d'aujourd'hui, indigène (absente de la liste
 // des espèces exotiques de la DEAL) — de tout temps ; 🗣 la tourterelle péi (géopélie zébrée), introduite d'Asie du Sud-Est vers 1800
 // (❓ date non confirmée ; à Maurice avant 1768) ; 🗣 la tourterelle rieuse, échappée de cage, en nature depuis 2002
 if(t.alt<1600){const [x,z]=pos();bete673(oiseauSol673(0x8a6a58,0x3a3030,0,.65),x,z,{v:3,nom673:'Une tourterelle malgache',viv673:1})}
 if(y>=1800&&!t.forest&&t.alt<900)for(let i=0;i<2;i++){const [x,z]=pos();bete673(oiseauSol673(0xa8a49a,0x7a8aa0,0,.45),x,z,{v:3,nom673:'Une tourterelle péi',viv673:1})}
 if(y>=2002&&t.alt<400&&!t.forest){const [x,z]=pos();bete673(oiseauSol673(0xd8c8a8,0x2a2622,0,.6),x,z,{v:3,nom673:'Une tourterelle rieuse',viv673:1})}
 // près de l'eau (rivière ou bas de la côte) : ✅ la poule d'eau (toujours là), ✅ la sarcelle des Mascareignes (disparue vers 1710),
 // ✅ l'oie de La Réunion (dernière mention sûre 1687 ; dès 1667 François Martin se plaint qu'on chasse trop le gibier d'eau)
 if(t.riv||t.alt<120){for(let i=0;i<2;i++){const [x,z]=pos();bete673(oiseauSol673(0x2a2e36,0xc02a20,0,.8),x,z,{v:2.8,nom673:'Une poule d’eau',viv673:1})}
  if(y<1710)for(let i=0;i<3;i++){const [x,z]=pos();bete673(oiseauSol673(0x7a6248,0x2e2a26,0,.8),x,z,{v:3,nom673:'Une sarcelle',viv673:1,sarc673:1})}
  if(y<1695)for(let i=0;i<2;i++){const [x,z]=pos();bete673(oiseauSol673(0x9a8c7a,0x3a3030,0,1.3),x,z,{v:2.5,nom673:'Une oie de Bourbon',viv673:3,oie673:1})}}
 setTimeout(()=>{try{if(F&&!F.fin&&(est?y<1800:y<1750))fpsMsg(est?'L’Est humide : forêts épaisses, cochons et cabris marrons en nombre.':'L’Ouest, sec : les tortues de terre y pullulaient.')}catch(e){}},2500);
 // dans le ciel
 const ciel=[];const vol=(g,cx,cz,r,h,v)=>{F.sc.add(g);ciel.push({g,cx,cz,r,h,v,a:R(0,6.28)})};
 vol(oiseau673(0x3a2c22,1.1),R(-30,30),R(-30,30),R(25,45),R(26,34),.18);
 if(t.alt<1600)for(let i=0;i<2;i++)vol(oiseau673(0xf6f4ee,.6,.8),R(-40,40),R(-40,40),R(18,30),R(16,24),.3);
 // ✅ le perroquet mascarin, brun à masque noir, dans les forêts : plus signalé à l'état sauvage après les années 1770
 if(y<1775&&t.forest)for(let i=0;i<2;i++)vol(oiseau673(0x6b4a3a,.55),R(-25,25),R(-25,25),R(12,20),R(12,18),.4);
 // ✅ les fouquets (puffins) au-dessus des bas, près de la mer
 if(t.alt<500)for(let i=0;i<3;i++)vol(oiseau673(0x3a3430,.9),R(-40,40),R(-40,40),R(30,45),R(14,22),.35);
 if(y<1700)for(let i=0;i<5;i++)vol(oiseau673(0x7d8a9c,.35),R(-10,10),R(-10,10),R(10,16)+i,R(9,12),.55);
 H673.ciel=ciel}catch(e){console.warn('p673 bêtes',e)}}
// ---------- l'herbe ----------
function herbe673(k){if(!F||F.fin||F.mode!=='chasse')return;F.herbe673=F.herbe673||0;
 if(k==='T'){if((F.t.alt||0)>2200){fpsMsg('Plus d’herbe à cette hauteur : de la roche et de la lande.');return}if(F.herbe673>=6){fpsMsg('Les bras sont pleins d’herbe (6 brassées).');return}F.herbe673++;F.bruit=Math.max(F.bruit||0,.2);fpsMsg('Une brassée d’herbe tendre ('+F.herbe673+'/6). B pour la poser en tas.')}
 else{if(!F.herbe673){fpsMsg('Rien à poser : ramassez d’abord de l’herbe (T).');return}const x=F.x-Math.sin(F.yaw)*2,z=F.z-Math.cos(F.yaw)*2,g=new THREE.Group(),m=new THREE.MeshLambertMaterial({color:0x7d9a3a});
  for(let i=0;i<5+F.herbe673*2;i++){const b=new THREE.Mesh(new THREE.ConeGeometry(.08,.5,4),m);b.position.set((Math.random()-.5)*.6,.2,(Math.random()-.5)*.6);b.rotation.set((Math.random()-.5)*.9,0,(Math.random()-.5)*.9);g.add(b)}
  g.position.set(x,F.h(x,z),z);F.sc.add(g);(F.tas673=F.tas673||[]).push({x,z,g,reste:F.herbe673*25});F.herbe673=0;fpsMsg('Le tas d’herbe est posé. Éloignez-vous sous le vent, baissé : les cabris vont venir brouter.')}
 try{fpsHud()}catch(e){}}
// (12/12) l'ouverture du FPS est parfois différée (chargements, transitions) : on attend que F existe, jusqu'à 20 s
function fps673(mode){try{if(F&&!F.p673){F.p673=1;panorama673();if(mode==='chasse'){betes673();
  const b=$('fpsb');if(b){// (12/12) dans un petit bloc à part, à droite au-dessus de « Quitter », pour ne pas passer sous lui
   const bx=document.createElement('div');bx.id='herbe673';bx.style.cssText='position:fixed;right:max(16px,env(safe-area-inset-right,0px));bottom:118px;display:flex;flex-direction:column;gap:6px;z-index:60;pointer-events:auto';
   [['T','Ramasser l’herbe (T)'],['B','Poser l’herbe (B)']].forEach(([k,l])=>{const x=document.createElement('button');x.className=(b.querySelector('button')||{}).className||'';x.dataset.k673=k;x.textContent=l;x.onclick=e=>{e.stopPropagation();herbe673(k)};bx.appendChild(x)});(b.parentNode||document.body).appendChild(bx)}
  const kd=e=>{if(!F||F.fin)return;if(e.code==='KeyT')herbe673('T');if(e.code==='KeyB')herbe673('B')};addEventListener('keydown',kd);const off0=F.off;F.off=()=>{removeEventListener('keydown',kd);const hb=document.getElementById('herbe673');hb&&hb.remove();off0&&off0()}}}}catch(e){console.warn('p673',e)}}
{const o0=ouvrirFPS;ouvrirFPS=function(mode){const r=o0.apply(this,arguments);try{if(F&&!F.p673)fps673(mode);else{const t0=performance.now(),w=setInterval(()=>{if(F&&!F.p673){clearInterval(w);fps673(F.mode||mode)}else if(performance.now()-t0>20000)clearInterval(w)},200)}}catch(e){console.warn('p673',e)}return r}}
// chaque image : les oiseaux volent, les cabris viennent au tas, on ne passe pas le bord
{const g0=fpsGibier;fpsGibier=function(dt){const r=g0.apply(this,arguments);try{if(!F)return r;const now=performance.now()/1000;
 (H673.ciel||[]).forEach(o=>{o.a+=o.v*dt;const x=o.cx+Math.cos(o.a)*o.r,z=o.cz+Math.sin(o.a)*o.r;o.g.position.set(x,F.h(0,0)+o.h+Math.sin(now*.7+o.r)*1.2,z);o.g.rotation.y=-o.a;o.g.rotation.z=.25;const b=Math.sin(now*(o.v>.4?14:4)+o.r)*.45;o.g.userData.ai[0].rotation.y=b;o.g.userData.ai[1].rotation.y=-b});
 (F.tas673||[]).forEach(tas=>{if(tas.reste<=0){if(tas.g.visible){tas.g.visible=false;fpsMsg('Le tas d’herbe est mangé.')}return}
  F.an.forEach(a=>{if(a.mort||a.nom673||a.et==='fuite')return;const dx=tas.x-a.x,dz=tas.z-a.z,d=Math.hypot(dx,dz);if(d>40)return;
   if(d>1.3){a.dir=Math.atan2(dx,dz);a.x+=dx/d*1.6*dt;a.z+=dz/d*1.6*dt;a.broute673=0}else{a.broute673=1;tas.reste-=dt;a.dir+=Math.sin(now*2+a.x)*.01}a.m.position.set(a.x,F.h(a.x,a.z)-(a.broute673?.08:0),a.z);a.m.rotation.y=a.dir})});
 // un cabri qui broute ne lève la tête qu'au dernier moment
 F.an.forEach(a=>{if(a.broute673&&a.et==='fuite'&&Math.hypot(a.x-F.x,a.z-F.z)>2.2){a.et='calme';a.tf=0}});
 const lim=82;if(Math.abs(F.x)>lim||Math.abs(F.z)>lim){F.x=Math.max(-lim,Math.min(lim,F.x));F.z=Math.max(-lim,Math.min(lim,F.z));if(!H673.bordT||now-H673.bordT>6){H673.bordT=now;fpsMsg('Le rempart tombe à pic ici : on ne va pas plus loin. Mais regardez l’île.')}}}catch(e){}return r}}
{const t0=fpsTue;fpsTue=function(c,k){if(c&&c.nom673&&F&&F.mode==='chasse'){c.mort=1;F.kill++;c.m.rotation.z=Math.PI/2;c.m.position.y-=.2;F.viv+=c.viv673||3;
  fpsMsg(c.nom673+' à terre ('+k+') : +'+(c.viv673||3)+' vivres.'+(c.ibis673?' ✅ Le « solitaire » des premiers récits était cet ibis, pas un cousin du dodo. Facile à assommer, il disparaît au début du XVIIIᵉ siècle.':'')+(c.bleu673?' ✅ Il vole à peine : on l’assomme au bâton. Chassé ainsi, l’oiseau bleu des hautes plaines n’est plus signalé après 1730 environ.':'')+(c.huppe673?' ✅ Chassée pour sa chair et accusée de piller les cultures, la huppe de Bourbon disparaît vers 1850.':'')+(c.ramier673?' ✅ Le pigeon de La Réunion ne se méfie pas de l’homme : il disparaît vers 1700.':'')+(c.sarc673?' ✅ La sarcelle des Mascareignes disparaît de l’île vers 1710.':'')+(c.oie673?' ✅ « Très bonne à manger », dit un voyageur : l’oie de Bourbon n’est plus signalée après 1687.':'')+(c.tort673?' ✅ Elle ne fuit pas : marins et colons en tuent par milliers pour la viande et l’huile. Disparue des côtes au XVIIIᵉ siècle, les dernières vivent dans les Hauts jusque vers 1840.':''));fpsAlerte(25);fpsHud();return}return t0.apply(this,arguments)}}
// les boutons de l'herbe prennent l'habit des boutons de la chasse (p325 ne vise que #fpsb)
{const st=document.createElement('style');st.textContent='#herbe673 button{font:600 13px Montserrat,system-ui,sans-serif;color:#f3ead6;background:rgba(18,22,20,.82);border:1px solid rgba(214,174,92,.75);border-left:3px solid #d6ae5c;border-radius:6px;padding:8px 14px;cursor:pointer;text-align:left}#herbe673 button:hover{background:rgba(40,36,26,.92)}';document.head.appendChild(st)}
try{Object.assign(window.TR363=window.TR363||{},{'Ramasser l’herbe (T)':'Gather grass (T)','Poser l’herbe (B)':'Put the grass down (B)','Le rempart tombe à pic ici : on ne va pas plus loin. Mais regardez l’île.':'The cliff drops sheer here: no further. But look at the island.','Le tas d’herbe est mangé.':'The pile of grass is eaten.',' ✅ Elle ne fuit pas : marins et colons en tuent par milliers pour la viande et l’huile. Disparue des côtes au XVIIIᵉ siècle, les dernières vivent dans les Hauts jusque vers 1840.':' ✅ It does not run: sailors and settlers kill them by the thousand for meat and oil. Gone from the coasts in the 18th century, the last ones live in the Heights until around 1840.','Une tortue de terre':'A land tortoise','Un pigeon de Bourbon':'A Bourbon pigeon','Une tourterelle malgache':'A Malagasy turtle dove','Une tourterelle péi':'A zebra dove','Une tourterelle rieuse':'A Barbary dove','Une poule d’eau':'A moorhen','Une sarcelle':'A teal','Une oie de Bourbon':'A Bourbon goose','L’Est humide : forêts épaisses, cochons et cabris marrons en nombre.':'The wet East: thick forests, plenty of feral pigs and goats.','L’Ouest, sec : les tortues de terre y pullulaient.':'The dry West: land tortoises swarmed here.',' ✅ Le pigeon de La Réunion ne se méfie pas de l’homme : il disparaît vers 1700.':' ✅ The Réunion pigeon does not fear people: it dies out around 1700.',' ✅ La sarcelle des Mascareignes disparaît de l’île vers 1710.':' ✅ The Mascarene teal disappears from the island around 1710.',' ✅ « Très bonne à manger », dit un voyageur : l’oie de Bourbon n’est plus signalée après 1687.':' ✅ “Very good to eat”, says a traveller: the Bourbon goose is no longer reported after 1687.','Un solitaire (l’ibis de Bourbon)':'A solitaire (the Bourbon ibis)',' ✅ Le « solitaire » des premiers récits était cet ibis, pas un cousin du dodo. Facile à assommer, il disparaît au début du XVIIIᵉ siècle.':' ✅ The “solitaire” of the early accounts was this ibis, not a cousin of the dodo. Easy to club, it dies out in the early 18th century.','Un oiseau bleu':'A blue bird (swamphen)','Une huppe':'A hoopoe starling','Un bœuf marron':'A feral ox',' ✅ Il vole à peine : on l’assomme au bâton. Chassé ainsi, l’oiseau bleu des hautes plaines n’est plus signalé après 1730 environ.':' ✅ It can barely fly: it is clubbed. Hunted like this, the blue bird of the high plains is no longer reported after about 1730.',' ✅ Chassée pour sa chair et accusée de piller les cultures, la huppe de Bourbon disparaît vers 1850.':' ✅ Hunted for its meat and blamed for raiding crops, the Bourbon hoopoe starling dies out around 1850.'})}catch(e){}
