// ===== p623 : le songe du gramoun prend les modèles de la communauté Meshy (CC BY 4.0) =====
// « la 4×4 Baja et les voitures sont pour le songe du gramoun », « comme la villa moderne », « distributeur de boissons, songe du
// gramoun », « comme le tram moderne, passage à Saint-Denis ».
//  · la circulation : la berline blanche, le fourgon, le 4×4 Baja et le camion à caisse se mêlent aux voitures de la course, dans
//    notre sens et en face ; le car jaune (✅ le réseau régional des « cars jaunes ») remplace le bloc jaune ; sur les 2×2 voies, un
//    semi-remorque ; en face, de temps en temps, un autocar blanc ;
//  · le bord de la route : des distributeurs de boissons sur le front de mer de Saint-Pierre et au Barachois ; des villas modernes
//    au-dessus de Saint-Gilles ; des immeubles à Saint-Denis ;
//  · à Saint-Denis, le tram passe, sur ses rails, dans la voie d'en face. 🎮 C'est un rêve : ✅ il n'y a pas de tram à La Réunion
//    en 2026. Le projet Run Rail (Duparc – Bertin, Sainte-Marie – Saint-Denis) n'a pas été construit ; il est devenu le projet de
//    train « Réunion Express », soumis au débat public jusqu'au 26 novembre 2026.
// Crédits : modèles publics de la communauté Meshy, réutilisés avec crédit (CC BY 4.0).
const CM623={barriere:{n:'cm_barriere',L:3.2},suv:{n:'cm_suv',L:5.1},sedan:{n:'cm_sedan',L:4.6},van:{n:'cm_van',L:5.9},baja:{n:'cm_baja',L:4.9},camion:{n:'cm_camion',L:7.2},semi:{n:'cm_semi',L:15.5},autocar:{n:'cm_autocar',L:12},carjaune:{n:'cm_carjaune',L:11.5},tram:{n:'cm_tram',L:32},
 distrib:{n:'cm_distrib',H:1.85,haut:1},tour:{n:'cm_tour',H:46,haut:1},villa:{n:'cm_villa',L:13,bati:1},immeuble:{n:'cm_immeuble',L:18,bati:1}};
// un véhicule : l'avant vers +z, les roues à y = 0, la vraie longueur. Les modèles Meshy ont l'avant vers -x.
function veh623(k){const d=CM623[k];return mod104(d.n).then(T=>{const g=clone104(T,d.H||d.L,!d.haut);if(!d.haut&&!d.bati)g.rotation.y=Math.PI/2;const w=new THREE.Group();w.add(g);w.updateMatrixWorld(true);
  const b=new THREE.Box3().setFromObject(w),s=b.getSize(new THREE.Vector3());w.userData.lx=s.x;w.userData.lz=s.z;w.userData.k623=k;w.traverse(o=>{o.userData.partage=1});return w})}
const RACE623={on:0,extra:[]};
// en face (p187 v550) : la voiture qui descend est tirée au hasard parmi les modèles de la communauté
{const m0=mod104;mod104=function(n){if(n==='veh_civic'&&RACE623.on&&document.getElementById('rallye')){const k=['sedan','van','baja','camion','autocar','suv','sedan'][Math.floor(Math.random()*7)],d=CM623[k];
  return m0(d.n).then(T=>{const w=new THREE.Group();w.add(T.clone(true));w.userData.h=T.userData.h;w.userData.l=T.userData.l*4.2/d.L;return w})}return m0.apply(this,arguments)}}
// les modèles de la circulation, chargés une fois
function extra623(){if(RACE623.p)return RACE623.p;RACE623.p=Promise.all(['sedan','van','baja','camion','suv','sedan'].map(k=>veh623(k).catch(()=>null))).then(L=>{RACE623.extra=L.filter(Boolean);return RACE623.extra});return RACE623.p}
(window.ETH187=window.ETH187||[]).push(function(E){RACE623.on=1;const {ET,ETG,RP,RT,RN,NP,HS,larg}=E,w=larg/2;
 // 1) la circulation dans notre sens et en face (p187 trafic187) : nos modèles s'ajoutent aux voitures de la course
 if(window.MOD187&&!window.MOD187.w623){const m0=window.MOD187;const f=()=>{const a=m0();return a.length?a.concat(RACE623.extra):a};f.w623=1;window.MOD187=f}
 extra623();
 const tra=ETG.userData.tra||[];
 tra.forEach((t,i)=>{const k=t.bus?'carjaune':(ET.large&&i===4)?'semi':null;if(!k)return;if(k==='semi')t.bus=true;/* même boîte de choc que le car (7,6 m de demi-longueur) */
  veh623(k).then(m=>{if(!t.g.parent||ETG!==t.g.parent)return;const keep=t.g.children.filter(x=>x.material&&x.material.isMeshBasicMaterial);t.g.clear();keep.forEach(x=>{x.visible=false;t.g.add(x)});t.g.add(m);t.mod=1;t.m623=k}).catch(()=>{})});
 // 2) le bord de la route
 const B=ETG.userData.box||(ETG.userData.box=[]),cap=i=>Math.atan2(RT[i].x,RT[i].z);
 const libre=(x,z,r)=>!B.some(b=>Math.hypot(b[0]-x,b[1]-z)<Math.max(b[2],b[3])+r);
 const poser=(k,i0,cote,ecart,n,pas)=>{let mis=0;for(let i=i0;i<NP-4&&mis<n;i+=pas){const p=RP[i],nn=RN[i];if(!p||!nn)continue;const x=p.x+nn.x*cote*(w+ecart),z=p.z+nn.z*cote*(w+ecart);
   const r=k==='distrib'?1.2:k==='villa'?8:k==='tour'?14:10;if(!libre(x,z,r))continue;mis++;const a=cap(i)+(cote>0?-Math.PI/2:Math.PI/2);/* la façade (+z) regarde la route */
   const slot={x,z,a};B.push([x,z,(k==='distrib'?.6:k==='villa'?6.5:k==='tour'?9:9),(k==='distrib'?.5:k==='villa'?6:k==='tour'?9:7),a]);
   veh623(k).then(m=>{if(!ETG.parent)return;m.position.set(slot.x,HS(slot.x,slot.z),slot.z);m.rotation.y=slot.a;m.name='bord623';ETG.add(m)}).catch(()=>{})}return mis};
 const I=ETG.userData.i623={};
 if(ET.osm==='sp'||ET.osm==='sd'){I.distrib=poser('distrib',Math.floor(NP*.12),-1,2.4,2,Math.floor(NP*.3))+poser('distrib',Math.floor(NP*.27),1,2.4,1,Math.floor(NP*.3))}
 if(ET.osm==='sg'){I.villa=poser('villa',Math.floor(NP*.2),-1,17,2,Math.floor(NP*.25))+poser('villa',Math.floor(NP*.45),1,18,1,Math.floor(NP*.2))}
 if(ET.osm==='sd'){I.immeuble=poser('immeuble',Math.floor(NP*.35),-1,16,2,Math.floor(NP*.2));/* les tours d'habitation des hauts de Saint-Denis, au loin (✅ il y en a, au Chaudron, au Moufia) */I.tour=poser('tour',Math.floor(NP*.2),-1,38,2,Math.floor(NP*.4))}
 // 2 bis) sur les 2×2 voies, un chantier : une file de séparateurs en béton jaune et noir au bord (✅ la route du littoral et les
 //    2×2 voies de l'île ont leurs chantiers ; 🎮 l'endroit est inventé)
 if(ET.large){const i0=Math.floor(NP*(.3+Math.random()*.3));const L=[];for(let i=i0;i<Math.min(NP-2,i0+40);i+=2){const p=RP[i],nn=RN[i];if(!p||!nn)continue;const x=p.x+nn.x*(w+.7),z=p.z+nn.z*(w+.7);if(!libre(x,z,.8))continue;L.push({x,z,a:cap(i)});B.push([x,z,.35,1.6,cap(i)])}
  I.barriere=L.length;L.forEach(sl=>veh623('barriere').then(m=>{if(!ETG.parent)return;m.position.set(sl.x,HS(sl.x,sl.z),sl.z);m.rotation.y=sl.a;m.name='bord623';ETG.add(m)}).catch(()=>{}))}
 // 3) à Saint-Denis, le tram dans la voie d'en face
 if(ET.osm==='sd')tram623(E)});
function tram623(E){const {ETG,RP,RT,RN,NP,HS,larg}=E,lat=larg/2*.5,stp=(RP.length>1?RP[1].distanceTo(RP[0]):4)||4;
 // les rails, tout le long de la voie d'en face
 const v=[],ix=[];for(const o of [-.72,.72]){const b0=v.length/3;for(let i=0;i<=NP;i+=2){const p=RP[i],n=RN[Math.min(i,RN.length-1)];if(!p||!n)continue;const x=p.x+n.x*(lat+o),z=p.z+n.z*(lat+o),y=HS(x,z)+.035,t=RT[Math.min(i,RT.length-1)],ox=t.z*.05,oz=-t.x*.05;v.push(x-ox,y,z-oz,x+ox,y,z+oz)}
  const N=(v.length/3-b0)/2;for(let k=0;k<N-1;k++){const a=b0+k*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}}
 const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.Float32BufferAttribute(v,3));rg.setIndex(ix);rg.computeVertexNormals();const rails=new THREE.Mesh(rg,new THREE.MeshLambertMaterial({color:0x8a8a90,side:THREE.DoubleSide}));rails.name='rails623';ETG.add(rails);
 const T={s:NP*.85,sens:-1,v:8/stp,g:new THREE.Group(),E};T.g.name='tram623';ETG.add(T.g);ETG.userData.tram623=T;
 veh623('tram').then(m=>{if(!ETG.parent)return;T.g.add(m);T.L=m.userData.lz||32}).catch(()=>{});
 // la fiche, une fois
 try{const r=document.getElementById('rallye');if(r&&!r.querySelector('#tram623')){const d=document.createElement('div');d.id='tram623';d.style.cssText='position:absolute;left:50%;top:84px;transform:translateX(-50%);max-width:min(560px,92vw);background:rgba(16,12,8,.86);color:#f3e9d4;font:15px/1.4 Georgia,serif;padding:10px 14px;border-radius:10px;z-index:5;pointer-events:none;transition:opacity 1s';
  d.innerHTML='🎮 <b>Le tram de Saint-Denis</b> — un rêve du gramoun. ✅ Il n’existe pas encore : le projet Run Rail (Sainte-Marie – Saint-Denis) n’a pas été construit, il est devenu le projet de train « Réunion Express », en débat public en 2026.';r.appendChild(d);setTimeout(()=>{d.style.opacity=0},9000);setTimeout(()=>d.remove(),10500)}}catch(e){}
 let t0=performance.now();const tic=t=>{if(!ETG.parent)return;requestAnimationFrame(tic);const dt=Math.min(.1,(t-t0)/1000);t0=t;try{maj623(T,dt)}catch(e){}};requestAnimationFrame(tic)}
function maj623(T,dt){const {RP,RT,RN,NP,HS,larg}=T.E,lat=larg/2*.5;T.s+=T.sens*T.v*dt;if(T.s<NP*.08){T.s=NP*.08;T.sens=1}if(T.s>NP*.92){T.s=NP*.92;T.sens=-1}
 const i=Math.floor(T.s),f=T.s-i,p=RP[i],q=RP[Math.min(NP,i+1)],n=RN[Math.min(i,RN.length-1)],t=RT[Math.min(i,RT.length-1)];if(!p||!q||!n)return;const x=p.x+(q.x-p.x)*f+n.x*lat,z=p.z+(q.z-p.z)*f+n.z*lat;
 T.g.position.set(x,HS(x,z)+.03,z);T.g.rotation.y=Math.atan2(t.x*T.sens,t.z*T.sens);
 // le choc : la voiture rebondit sur le tram (boîte orientée)
 const R=window.R187;if(!R||!T.L)return;const st=R.st,car=R.car();if(!st||!car)return;const tx=t.x*T.sens,tz=t.z*T.sens,dx=car.position.x-x,dz=car.position.z-z,al=dx*tx+dz*tz,la=dx*tz-dz*tx,HL=T.L/2+1.6,HW=1.3+1.2;
 if(Math.abs(al)<HL&&Math.abs(la)<HW){const sg=Math.sign(la)||1,pen=HW-Math.abs(la);st.x+=tz*sg*pen;st.z+=-tx*sg*pen;if(!T.choc||performance.now()-T.choc>1200){T.choc=performance.now();st.v=-st.v*.25}}}
try{Object.assign(window.TR363=window.TR363||{},{'Le tram de Saint-Denis':'The Saint-Denis tram'})}catch(e){}
