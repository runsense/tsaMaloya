
// ===== p452 : le voyage en Ti-Train, en incarnation — on se voit assis dans la voiture, de Saint-Denis à Saint-Pierre =====
// ✅ La ligne : ouverte en 1882, 126 km de Saint-Benoît à Saint-Pierre par Saint-Denis, voie métrique, locomotives à vapeur ;
// ✅ entre Saint-Denis et La Possession, la voie passe au pied de la falaise et dans des tunnels, dont le grand tunnel de la
//    Grande Chaloupe (environ 10 km) ; ✅ elle longe ensuite la côte ouest (Le Port, Saint-Paul et son étang, Saint-Leu, Saint-Louis).
// ❓ Durée réelle du trajet : plusieurs heures ; ici, quelques minutes. Les voyageurs et leurs paroles sont 🎮, les faits qu'ils
//    racontent sont ✅. On regarde autour de soi à la souris (glisser) ou aux flèches, la molette rapproche ; E fait parler son voisin.
const ARR452=[
 {n:'Saint-Denis',k:'gare',t:'Saint-Denis, 1882 : la gare. ✅ La ligne vient d’ouvrir ; on monte en voiture de bois, la locomotive siffle.'},
 {n:'La falaise',k:'falaise',t:'✅ Au pied de la falaise, entre la montagne et la mer : avant le train, on passait par le sentier du Colorado ou par la mer.'},
 {n:'La Grande Chaloupe',k:'tunnel',t:'✅ La gare de la Grande Chaloupe, et à côté les lazarets, où les engagés arrivés par la mer faisaient leur quarantaine. Puis le grand tunnel, environ 10 km sous la montagne : dans la voiture, on allume la lampe ; la fumée entre par les fenêtres.'},
 {n:'La Possession',k:'gare',t:'La Possession. ✅ La voie sort des tunnels et retrouve le soleil.'},
 {n:'Le Port',k:'ville',t:'✅ Le port de la Pointe des Galets, creusé en même temps que la ligne (ouvert en 1886) : le train y porte le sucre aux navires.'},
 {n:'L’étang de Saint-Paul',k:'etang',t:'✅ L’étang de Saint-Paul : autrefois des rizières ; la canne a pris presque toutes les terres basses.'},
 {n:'Saint-Paul',k:'gare',t:'Saint-Paul, la première ville de l’île. ✅ Sur le front de mer, les vieux canons de la route des Indes regardent la rade ; au bout du débarcadère, les chaloupes chargent encore le sucre sur la plage.'},
 {n:'Les champs de canne',k:'canne',t:'✅ La canne partout, et les cheminées des usines sucrières : le train emporte les sacs de sucre vers le port.'},
 {n:'Saint-Leu',k:'gare',t:'Saint-Leu, ses champs de canne qui descendent jusqu’à la mer.'},{n:'Le viaduc de la Petite Ravine',k:'pont',t:'✅ Le viaduc de la Petite Ravine, à Saint-Leu : la ligne enjambe la ravine sur un pont de pierre et de fer. Ses restes sont encore étudiés aujourd’hui par les archéologues.'},
 {n:'La côte sous le vent',k:'canne',t:'✅ La côte ouest, sèche et chaude : des savanes, des cases, des engagés indiens qui reviennent des champs.'},
 {n:'Saint-Louis',k:'gare',t:'Saint-Louis.'},
 {n:'Saint-Pierre',k:'gare',t:'Saint-Pierre, le terminus. ✅ La ligne roulera jusqu’en 1963 ; le dernier tronçon, Saint-Denis – La Possession, ferme en 1976.'}];
const VOY452=[['femme_drapee','Une femme du marché',['Avant le train, j’allais à Saint-Paul à pied, deux jours de chemin.','Le panier de letchis, je le vends en ville ce soir.']],
 ['indien','Un engagé indien',['✅ Je suis venu de Pondichéry par contrat, pour cinq ans dans les champs de canne.','Mon contrat finit ; je vais voir mon cousin à Saint-Pierre.']],
 ['vieux','Un gramoun',['Moi j’ai connu l’esclavage. ✅ L’abolition, c’était le 20 décembre 1848.','Ce train, c’est la fumée qui court plus vite que les chevaux.']],
 ['p7_colon','Un fonctionnaire',['✅ La ligne a coûté si cher que la colonie s’est endettée pour des années.','Je vais inspecter les écoles de Saint-Louis.']],
 ['pretre','Un prêtre',['On bénira la gare de Saint-Pierre dimanche.','Dans le tunnel, priez : on n’y voit plus rien.']],
 ['chinois','Un boutiquier',['✅ Les boutiques chinoises s’ouvrent dans tous les bourgs de l’île.','Le train me porte mes caisses de marchandises.']]];
function train452(fin,cfg){cfg=cfg||VOYAGES453.train;const ARR=cfg.arr,VOY=cfg.voy,CAR=cfg.veh==='car';const d=document.createElement('div');d.id='trn452';d.style.cssText='position:fixed;inset:0;z-index:9000;background:#000';document.body.appendChild(d);window.BTUON=1;
 d.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%"></canvas><div id="th452" style="position:absolute;left:0;right:0;top:0;padding:8px 14px;background:linear-gradient(#000c,#0000);color:#f2ead6;font:600 14px system-ui;display:flex;gap:10px;align-items:center"><span>'+cfg.titre+'</span><span id="tg452" style="opacity:.85"></span><button id="tq452" class="bt sec" style="margin-left:auto">Quitter</button></div><div id="tt452" style="position:absolute;left:50%;bottom:54px;transform:translateX(-50%);max-width:min(720px,92vw);background:#1d1a16dd;border:1px solid #8a7450;border-radius:10px;padding:8px 14px;color:#f2ead6;font:14px/1.45 system-ui;opacity:0;transition:opacity .6s"></div><div style="position:absolute;left:0;right:0;bottom:8px;text-align:center;color:#f2ead6aa;font:12px system-ui">glisser ou ← → : regarder · molette : rapprocher · E : parler au voisin · Espace : se pencher à la fenêtre · Échap : descendre</div>';
 // (cinématique) l'aquarelle : couleurs adoucies, grain de papier, bords assombris
 {const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#f4ecd8';g.fillRect(0,0,256,256);for(let i=0;i<9000;i++){const v=200+Math.random()*55|0;g.fillStyle='rgba('+v+','+(v-8)+','+(v-24)+','+Math.random()*.35+')';g.fillRect(Math.random()*256,Math.random()*256,1+Math.random()*2,1)}for(let i=0;i<160;i++){g.strokeStyle='rgba(150,120,80,'+Math.random()*.12+')';g.beginPath();const x=Math.random()*256,y=Math.random()*256;g.moveTo(x,y);g.lineTo(x+Math.random()*30-15,y+Math.random()*30-15);g.stroke()}
  const pa=document.createElement('div');pa.style.cssText='position:absolute;inset:0;pointer-events:none;background:url('+c.toDataURL()+');mix-blend-mode:multiply;opacity:.55;z-index:1';d.appendChild(pa);
  const vi=document.createElement('div');vi.style.cssText='position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,transparent 55%,rgba(90,60,30,.35) 100%);z-index:1';d.appendChild(vi)}
 d.querySelector('canvas').style.filter='saturate(1.12) contrast(.94) brightness(1.06)';
 const noir=document.createElement('div');noir.style.cssText='position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;z-index:2;transition:opacity 1.6s';d.appendChild(noir);
 const cv=d.querySelector('canvas'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true});R.outputEncoding=THREE.sRGBEncoding;const sc=new THREE.Scene();sc.background=new THREE.Color(0x9cc4e0);sc.fog=new THREE.Fog(0x9cc4e0,60,260);
 const cam=new THREE.PerspectiveCamera(60,1,.05,600);sc.add(new THREE.HemisphereLight(0xe8f0ff,0x6a5a40,.9));const so=new THREE.DirectionalLight(0xfff0d8,1.1);so.position.set(40,60,20);sc.add(so);
 const TL=(k,r1,r2)=>{const t=new THREE.TextureLoader().load(TEX125[k]);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(r1,r2);t.encoding=THREE.sRGBEncoding;return t};
 const ctx2=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t};
 // ---------- la voiture : bois verni, bancs, fenêtres ouvertes ----------
 const bois=ctx2(256,256,(g,w,h)=>{g.fillStyle='#7a4e2a';g.fillRect(0,0,w,h);for(let i=0;i<8;i++){g.fillStyle=i%2?'#6e4524':'#845632';g.fillRect(0,i*32,w,31)}for(let i=0;i<500;i++){g.fillStyle='rgba(40,20,8,'+Math.random()*.25+')';g.fillRect(Math.random()*w,Math.random()*h,8+Math.random()*30,1)}});bois.wrapS=bois.wrapT=THREE.RepeatWrapping;
 const mB=new THREE.MeshLambertMaterial({map:bois}),mS=new THREE.MeshLambertMaterial({color:0x3a2a1a});const voit=new THREE.Group();sc.add(voit);
 const bx=(w,h,l,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,l),m||mB);o.position.set(x,y,z);voit.add(o);return o};
 const LV=9,WV=2.5;let pous=new THREE.Object3D();if(!CAR){bx(WV,.08,LV,0,0,0,mS);bx(WV+.1,.08,LV,0,2.35,0);
 [-1,1].forEach(c=>{const x=c*WV/2;bx(.08,.9,LV,x,.45,0);bx(.08,.5,LV,x,2.1,0);/* v520 : montants ENTRE les bancs (avant, un montant tombait pile devant le visage du joueur) */for(let i=-4;i<4;i++)bx(.08,1.0,.16,x,1.35,i*1.1+.55)});bx(WV,2.35,.08,0,1.17,-LV/2);bx(WV,2.35,.08,0,1.17,LV/2);
 const banc=(x,z,face)=>{bx(1,.08,.5,x,.48,z);bx(1,.5,.06,x,.75,z+face*.26);bx(.06,.48,.4,x-.47,.24,z);bx(.06,.48,.4,x+.47,.24,z)};
 const BANCS=[];for(let i=-3;i<=3;i++)[-.7,.7].forEach(x=>{banc(x,i*1.1,1);BANCS.push([x,i*1.1])});
 [-1,1].forEach(c=>{const x=c*(WV/2-.06);for(let i=-4;i<=4;i++)for(let j=0;j<5;j++){const l=bx(.03,.05,.9,x,1.62+j*.07,i*1.1);l.rotation.z=c*.5}});
 const fer=new THREE.MeshLambertMaterial({color:0x6a6a66});[-1,1].forEach(c=>{const x=c*(WV/2-.25);[0,.18].forEach(dx=>{const r=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,LV-.4,6),fer);r.rotation.x=Math.PI/2;r.position.set(x-c*dx,1.95,0);voit.add(r)});
  for(let i=0;i<5;i++){const sac=new THREE.Mesh(new THREE.BoxGeometry(.32,.22,.5),new THREE.MeshLambertMaterial({color:[0x8a7a52,0x6a5a3a,0x9a8a62][i%3]}));sac.position.set(x-c*.09,2.08,-3.5+i*1.7+c*.4);sac.rotation.y=Math.random()*.4;voit.add(sac)}});
 {const pt=bx(.9,1.9,.05,0,1.0,LV/2-.06,new THREE.MeshLambertMaterial({map:bois,color:0x9a7050}));const vit2=new THREE.Mesh(new THREE.PlaneGeometry(.5,.55),new THREE.MeshBasicMaterial({color:0xcfe4f0}));vit2.position.set(0,1.45,LV/2-.09);vit2.rotation.y=Math.PI;voit.add(vit2)}
 pous=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(Array.from({length:600},(_,i)=>i%3===0?(Math.random()-.5)*2.3:i%3===1?.4+Math.random()*1.8:(Math.random()-.5)*8.5),3)),new THREE.PointsMaterial({color:0xffd890,size:.018,transparent:true,opacity:.7,depthWrite:false}));voit.add(pous);
 }else{
  // le car courant d'air : caisse de bois ouverte sur les côtés, bancs en travers, toit et galerie chargée de soubiques
  const vert=new THREE.MeshLambertMaterial({color:0x3a6a4a}),cr=new THREE.MeshLambertMaterial({color:0xd8c8a0});
  bx(WV,.08,LV,0,0,0,mS);[-1,1].forEach(c=>{const x=c*WV/2;bx(.06,.72,LV,x,.36,0,vert);bx(.08,.08,LV,x,.74,0,cr);for(let i=-2;i<=2;i++)bx(.08,1.5,.08,x,1.45,i*2.1,mS)});
  bx(WV+.3,.08,LV+.3,0,2.22,0,cr);bx(WV+.3,.12,LV+.3,0,2.3,0,vert);[-1,1].forEach(c=>bx(.04,.25,LV,c*(WV/2+.05),2.45,0,mS));
  for(let i=0;i<7;i++){const sb=new THREE.Mesh(new THREE.CylinderGeometry(.28,.22,.36,10),new THREE.MeshLambertMaterial({color:[0xb89a5a,0x9a7a42,0xc8aa6a][i%3]}));sb.position.set((Math.random()-.5)*1.6,2.55,-3.5+i*1.1);voit.add(sb)}
  bx(WV,.9,.08,0,.45,-LV/2,vert);bx(WV,.08,.6,0,.95,-LV/2+.3,mS);{const vo=new THREE.Mesh(new THREE.TorusGeometry(.2,.025,6,16),mS);vo.position.set(-.55,.82,-LV/2+.5);vo.rotation.x=1.25;/* v514 : le volant devant les mains du chauffeur, pas autour de son cou */const col=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.6,6),mS);col.position.set(-.55,.62,-LV/2+.36);col.rotation.x=-.32;voit.add(col);voit.add(vo)}
  bx(WV,.06,.06,0,1.9,-LV/2,mS);bx(WV,1.0,.06,0,.5,LV/2,vert);
  for(let i=0;i<6;i++){const z=-2.6+i*1.2;bx(WV-.2,.08,.45,0,.48,z);bx(WV-.2,.4,.06,0,.75,z+.24);bx(.06,.48,.4,-1,.24,z);bx(.06,.48,.4,1,.24,z)}
  const poule=new THREE.Mesh(new THREE.SphereGeometry(.14,8,6),new THREE.MeshLambertMaterial({color:0x2a1a12}));poule.scale.set(1,.9,1.3);poule.position.set(.3,.15,-1.4);voit.add(poule)}
 const lampe=new THREE.PointLight(0xffc870,0,7);lampe.position.set(0,2.1,0);voit.add(lampe);
 // ---------- les voyageurs, assis (le joueur : banc côté mer, près de la fenêtre) ----------
 const MX=[];const assoit=(m,x,z,ry)=>p3Charge(m).then(()=>p3Instance(m)).then(X=>{if(fin452)return;const o=X.g.scene;o.position.set(x,.08,z);o.rotation.y=ry;voit.add(o);const A=X.g.animations,a=A.find(c=>c.name==='assis')||A.find(c=>c.name==='repos_debout');if(a){X.mx.clipAction(a).play()}MX.push(X.mx);
  // le bassin sur le banc : on mesure et on cale
  try{o.updateMatrixWorld(true);X.mx.update(.5);o.updateMatrixWorld(true);let H=null;o.traverse(b=>{if(b.isBone&&b.name==='Hips'&&!H)H=b});if(H){const v=new THREE.Vector3();H.getWorldPosition(v);o.position.y+=.58-(v.y-voit.position.y)}}catch(e){}return X}).catch(()=>null);
 let fin452=false;const moi=CAR?{x:.55,z:.4}:{x:.7,z:0};assoit(cfg.moi||'homme_chemise',moi.x+(CAR?0:.2),moi.z+.05,Math.PI);
 VOY.forEach((v,i)=>{const b=(CAR?[[-.5,.4],[.5,-.8],[-.5,-.8],[.5,1.6],[-.5,1.6],[-.55,-3.75]]:[[.7,-1.1],[-.7,0],[-.7,1.1],[.7,2.2],[-.7,-2.2],[.7,-3.3]])[i];if(b)assoit(v[0],b[0]+(CAR?0:(b[0]>0?.2:-.2)),b[1]+.05,Math.PI)});
 // ---------- le paysage qui défile (la voiture reste, le monde passe) ----------
 const monde=new THREE.Group();sc.add(monde);
 /* v525 : la caméra des cinématiques ne rentre plus dans la roche : on lance un rayon du train vers elle ; s'il touche la falaise,
    le tunnel ou un bâtiment, la caméra se pose juste devant. La liste des obstacles est refaite deux fois par seconde. */
 const RC452=new THREE.Raycaster();let OBS452=[],tObs=0;
 const anti452=(cam,tg)=>{try{const now=performance.now();if(now-tObs>500){tObs=now;OBS452=[];monde.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.visible&&!(o.material&&o.material.transparent))OBS452.push(o)})}
  const dir=cam.position.clone().sub(tg),L=dir.length();if(L<.5)return;dir.divideScalar(L);RC452.set(tg,dir);RC452.far=L;const h=RC452.intersectObjects(OBS452,false)[0];
  if(h&&h.distance<L){const d=Math.max(.6,h.distance-.8);cam.position.copy(tg).addScaledVector(dir,d);return d<2.5}}catch(e){}return false};window.ANTI452=anti452;const TUI=60;const tuiles=[];const V493=(typeof init493==='function')?(()=>{try{return init493({sc,voit,cfg,CAR,WV,LV,monde})}catch(e){console.warn('p493',e);return null}})():null;
 const mer=new THREE.Mesh(new THREE.PlaneGeometry(800,800),new THREE.MeshLambertMaterial({color:0x2f6f9a}));mer.rotation.x=-Math.PI/2;mer.position.set(390,-.6,0);sc.add(mer);if(cfg.mer===false)mer.visible=false;
 const merTex=ctx2(128,128,(g,w,h)=>{g.fillStyle='#2f6f9a';g.fillRect(0,0,w,h);for(let i=0;i<120;i++){g.fillStyle='rgba(255,255,255,'+Math.random()*.25+')';g.fillRect(Math.random()*w,Math.random()*h,6+Math.random()*12,1)}});merTex.wrapS=merTex.wrapT=THREE.RepeatWrapping;merTex.repeat.set(60,60);mer.material.map=merTex;mer.material.needsUpdate=true;
 const sol={herbe:TL('leaves_forest_ground',8,8),lat:TL('red_laterite_soil_stones',8,8),roche:TL('rock_ground',3,6),sable:TL('coast_sand_01',4,8),gal:TL('ganges_river_pebbles',2,20)};
 const panneau=(txt)=>{const t=ctx2(512,128,(g,w,h)=>{g.fillStyle='#f2ead6';g.fillRect(0,0,w,h);g.strokeStyle='#2a2018';g.lineWidth=8;g.strokeRect(4,4,w-8,h-8);g.fillStyle='#2a2018';g.font='bold 54px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2+2)});const m=new THREE.Mesh(new THREE.PlaneGeometry(4,1),new THREE.MeshBasicMaterial({map:t}));return m};
 function tuile(k,nom,z0){const g=new THREE.Group();g.position.z=z0;
  if(k==='pont'){const rv=new THREE.Mesh(new THREE.PlaneGeometry(140,TUI),new THREE.MeshLambertMaterial({map:sol.herbe,color:0x5a7a4a}));rv.rotation.x=-Math.PI/2;rv.position.set(-20,-22,0);g.add(rv);
   const fe=new THREE.MeshLambertMaterial({color:0x3a3f44});[-1.3,1.3].forEach(x=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.15,.5,TUI),fe);p.position.set(x,-.6,0);g.add(p);const h=new THREE.Mesh(new THREE.BoxGeometry(.12,.12,TUI),fe);h.position.set(x,2.6,0);g.add(h);
    for(let i=0;i<12;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.08,3.6,.08),fe);b.position.set(x,1,-TUI/2+i*5+2.5);b.rotation.x=(i%2?.6:-.6);g.add(b)}});
   [-1.3,1.3].forEach(x=>{const Y=z=>-.7-15*Math.pow(z/27,2);for(let i=0;i<24;i++){const z1=-27+i*54/24,z2=z1+54/24,a=new THREE.Vector3(x,Y(z1),z1),b2=new THREE.Vector3(x,Y(z2),z2),m=a.clone().add(b2).multiplyScalar(.5),seg=new THREE.Mesh(new THREE.BoxGeometry(.18,.25,a.distanceTo(b2)+.05),fe);seg.position.copy(m);seg.lookAt(b2);g.add(seg);
    if(i%2===0){const hgt=-.6-Y(z1);if(hgt>.3){const po=new THREE.Mesh(new THREE.BoxGeometry(.08,hgt,.08),fe);po.position.set(x,Y(z1)+hgt/2,z1);g.add(po)}}}});
   for(let i=0;i<4;i++){const pi=new THREE.Mesh(new THREE.BoxGeometry(2.6,22,2),new THREE.MeshLambertMaterial({map:sol.roche,color:0x8a8070}));pi.position.set(0,-11.6,-TUI/2+i*20);g.add(pi)}
   if(typeof arbGeo153==='function')arbGeo153('plante_palmiste').then(G=>G.forEach(o=>{const im=new THREE.InstancedMesh(o.ge,o.mat,14),M=new THREE.Matrix4();for(let i=0;i<14;i++){const H=6+Math.random()*4;M.compose(new THREE.Vector3(-50+Math.random()*90,-22,(Math.random()-.5)*TUI),new THREE.Quaternion(),new THREE.Vector3(H,H,H));im.setMatrixAt(i,M)}g.add(im)})).catch(()=>{});
   try{V493&&V493.deco(g,k,z0,sol,TUI)}catch(e){}monde.add(g);return g}
  if((k==='gareF'||k==='gare')&&typeof arbGeo153==='function'){/* v516 : les flamboyants — de vrais arbres, couronne rouge-orangé en fleurs ✅ (le flamboyant fleurit en été austral) */arbGeo153('plante_arbre').then(L=>{L.forEach(o=>{const mt=(Array.isArray(o.mat)?o.mat:[o.mat]).map(m=>{const c=m.clone();if(c.color)c.color.multiply(new THREE.Color(1.6,.55,.35));return c});const n=k==='gareF'?6:3,im=new THREE.InstancedMesh(o.ge,mt.length>1?mt:mt[0],n),M=new THREE.Matrix4();for(let i=0;i<n;i++){const H=7+Math.random()*3;M.compose(new THREE.Vector3(-9-Math.random()*14,-.5,(Math.random()-.5)*TUI),new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),Math.random()*6),new THREE.Vector3(H*1.4,H,H*1.4));im.setMatrixAt(i,M)}g.add(im)})}).catch(()=>{});
   const fl=new THREE.InstancedMesh(new THREE.PlaneGeometry(.18,.18),new THREE.MeshBasicMaterial({color:0xe8502a,side:THREE.DoubleSide}),160),M2=new THREE.Matrix4();for(let i=0;i<160;i++){M2.compose(new THREE.Vector3(-3-Math.random()*20,-.47,(Math.random()-.5)*TUI),new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI/2,0,Math.random()*6)),new THREE.Vector3(1,1,1));fl.setMatrixAt(i,M2)}g.add(fl)}
  if(k==='gareF'){for(let i=0;i<0;i++){const x=-8-Math.random()*16,z=(Math.random()-.5)*TUI,tr=new THREE.Mesh(new THREE.CylinderGeometry(.25,.4,4,6),new THREE.MeshLambertMaterial({color:0x5a4030}));tr.position.set(x,1.5,z);g.add(tr);
    const rouge=i%2===0;for(let j=0;j<7;j++){const f=new THREE.Mesh(new THREE.SphereGeometry(1.6+Math.random(),8,6),new THREE.MeshLambertMaterial({color:rouge?(j%3?0xd8402a:0xe86a2a):(j%2?0x3a6a2a:0x4a7a30)}));f.scale.y=.55;f.position.set(x+(Math.random()-.5)*4,4.2+Math.random()*1.2,z+(Math.random()-.5)*4);g.add(f)}}
   [['femme_drapee',-3.2,3],['vieux',-3.6,5],['indien',-3.3,-4],['enfant_colon',-3.0,4],['homme_chemise',-3.9,-6],['femme_travail',-3.4,-2]].forEach(([m,x,z],i)=>{try{p3Charge(m).then(()=>p3Instance(m)).then(X=>{const o=X.g.scene;o.position.set(x,0,z);o.rotation.y=Math.PI/2+(Math.random()-.5)*.6;g.add(o);const a=X.g.animations.find(c=>c.name==='repos_debout');if(a)X.mx.clipAction(a).play();MX.push(X.mx)}).catch(()=>{})}catch(e){}});
   for(let i=0;i<30;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.14,6,4),new THREE.MeshLambertMaterial({color:0xe8962a}));m.position.set(-8-Math.random()*16,3.6+Math.random()*1.6,(Math.random()-.5)*TUI);g.add(m)}
   k='gare'}
  const terre=new THREE.Mesh(new THREE.PlaneGeometry(80,TUI),new THREE.MeshLambertMaterial({map:k==='canne'||k==='ville'?sol.lat:sol.herbe,side:THREE.DoubleSide}));terre.rotation.x=-Math.PI/2;terre.position.set(-36,-.5,0);g.add(terre);
  const bal=new THREE.Mesh(new THREE.PlaneGeometry(CAR?6:4,TUI),new THREE.MeshLambertMaterial({map:CAR?sol.lat:sol.gal,color:CAR?0x9a8a7a:0xffffff}));bal.rotation.x=-Math.PI/2;bal.position.set(0,-.45,0);g.add(bal);
  if(cfg.mer!==false){/* v520 : la côte ouest, galets et sable noir, avec la frange d'écume, plutôt qu'un aplat gris */let mp=sol.sable;try{if(typeof tx125==='function'&&TEX125.ganges_river_pebbles){if(!tuile.gal520){const t=new THREE.TextureLoader().load(TEX125.ganges_river_pebbles);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(4,20);tuile.gal520=t}mp=tuile.gal520}}catch(e){}const plage=new THREE.Mesh(new THREE.PlaneGeometry(12,TUI),new THREE.MeshLambertMaterial({map:mp,color:mp===sol.sable?0x8a8478:0xa8a298}));plage.rotation.x=-Math.PI/2;plage.position.set(8,-.55,0);g.add(plage);const ec=new THREE.Mesh(new THREE.PlaneGeometry(1.4,TUI),new THREE.MeshBasicMaterial({color:0xf4f6f2,transparent:true,opacity:.55}));ec.rotation.x=-Math.PI/2;ec.position.set(14.2,-.5,0);g.add(ec)}
  if(!CAR){/* v516 : une vraie voie — traverses de bois serrées, rails d'acier à l'écartement métrique ✅, éclisses */const tm=new THREE.MeshLambertMaterial({color:0x4a3626}),rm=new THREE.MeshLambertMaterial({color:0x5a5a5e,emissive:0x1a1a1c});const im=new THREE.InstancedMesh(new THREE.BoxGeometry(1.9,.13,.22),tm,Math.round(TUI/.75)),M=new THREE.Matrix4();for(let i=0;i<im.count;i++){M.makeTranslation((Math.random()-.5)*.06,-.4,-TUI/2+i*.75);im.setMatrixAt(i,M)}g.add(im);
  for(const x of [-.5,.5]){const r=new THREE.Mesh(new THREE.BoxGeometry(.07,.12,TUI),rm);r.position.set(x,-.28,0);g.add(r);const tte=new THREE.Mesh(new THREE.BoxGeometry(.12,.03,TUI),new THREE.MeshLambertMaterial({color:0x9a9a9c,emissive:0x2a2a2c}));tte.position.set(x,-.215,0);g.add(tte)}}
  if(cfg.mer===false&&k!=='ravine'){const td=new THREE.Mesh(new THREE.PlaneGeometry(80,TUI),new THREE.MeshLambertMaterial({map:sol.herbe,color:k==='plaine'?0x9ac070:0xffffff,side:THREE.DoubleSide}));td.rotation.x=-Math.PI/2;td.position.set(43,-.5,0);g.add(td)}
  if(k==='plaine'){terre.material.color.setHex(0x9ac070)}
  if(k==='ravine'){const bas=new THREE.Mesh(new THREE.PlaneGeometry(200,TUI),new THREE.MeshLambertMaterial({map:sol.herbe,color:0x6a8a5a,side:THREE.DoubleSide}));bas.rotation.x=-Math.PI/2;bas.position.set(104,-38,0);g.add(bas);
   const riv=new THREE.Mesh(new THREE.PlaneGeometry(10,TUI),new THREE.MeshLambertMaterial({color:0x8ab8c8}));riv.rotation.x=-Math.PI/2;riv.position.set(60,-37.8,0);g.add(riv);if(cfg.vueMer){bas.material.color.setHex(0x2f6f9a);bas.material.map=null;riv.visible=false}
   const pe=new THREE.PlaneGeometry(TUI+2,40,20,12);pe.rotateY(-Math.PI/2);const q=pe.attributes.position;for(let i=0;i<q.count;i++){const y=q.getY(i);q.setX(i,(20-y)*.25+Math.sin(q.getZ(i)*.3+z0)*.8);q.setY(i,y-20.5)}pe.computeVertexNormals();const ped=new THREE.Mesh(pe,new THREE.MeshLambertMaterial({map:sol.roche,color:0x6a7a5a,side:THREE.DoubleSide}));ped.position.set(3.5,0,0);g.add(ped)}
  if(k==='ravine'||k==='cirque'){[k==='cirque'?-1:0,1].forEach(c=>{if(!c)return;const wg=new THREE.PlaneGeometry(TUI+4,160,20,30);wg.rotateY(c>0?-Math.PI/2:Math.PI/2);const q=wg.attributes.position;for(let i=0;i<q.count;i++){const y=q.getY(i),z=q.getZ(i)+z0;q.setX(i,c*(y+80)*.35+c*6*Math.sin(z*.07+y*.04));q.setY(i,y+40)}wg.computeVertexNormals();
    const w=new THREE.Mesh(wg,new THREE.MeshLambertMaterial({map:sol.roche,color:0x8aa078,side:THREE.DoubleSide}));w.position.set(c*(k==='cirque'?90:140),0,0);g.add(w)})}
  if(k==='cirque'){for(let i=0;i<5;i++){const x=(Math.random()<.5?-1:1)*(10+Math.random()*30),z=(Math.random()-.5)*TUI,cs=new THREE.Mesh(new THREE.BoxGeometry(4,2.6,6),new THREE.MeshLambertMaterial({color:[0xe8dcc0,0xc8e0d8,0xf0d8a0][i%3]}));cs.position.set(x,.8,z);g.add(cs);const tt=new THREE.Mesh(new THREE.ConeGeometry(4.4,1.8,4),new THREE.MeshLambertMaterial({color:0xb03a2a}));tt.rotation.y=Math.PI/4;tt.scale.z=1.5;tt.position.set(x,3,z);g.add(tt)}}
  if(k==='plaine'&&typeof mod104==='function'){for(let i=0;i<4;i++)mod104('ani_boeufc').then(T=>{const o=clone104(T,2.2,true);o.position.set((Math.random()<.5?-1:1)*(8+Math.random()*25),-.5,(Math.random()-.5)*TUI);o.rotation.y=Math.random()*6;g.add(o)}).catch(()=>{})}
  if(k==='geranium'){const geo=new THREE.SphereGeometry(.5,6,4);const im=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:0x7aa85a}),500),M=new THREE.Matrix4();for(let i=0;i<500;i++){const c=i%2?-1:1,x=c*(5+(i/2%10)*2.2),z=-TUI/2+Math.floor(i/20)*2.4;M.makeTranslation(x,-.25,z);im.setMatrixAt(i,M)}g.add(im)}
  if(k==='foret'||k==='plaine'||k==='geranium'||k==='cirque'){const nm=k==='foret'?'plante_palmiste':k==='plaine'?'plante_tamarin':k==='cirque'?'plante_bois_chandelle':'plante_tamarin',N=k==='foret'?40:10;if(typeof arbGeo153==='function')arbGeo153(nm).then(G=>G.forEach(o=>{const im=new THREE.InstancedMesh(o.ge,o.mat,N),M=new THREE.Matrix4();for(let i=0;i<N;i++){const H=(k==='foret'?3:5)+Math.random()*3,c=i%2?-1:1;M.compose(new THREE.Vector3(c*(5+Math.random()*(k==='foret'?18:35)),-.5,(Math.random()-.5)*TUI),new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),i),new THREE.Vector3(H,H,H));im.setMatrixAt(i,M)}g.add(im)})).catch(()=>{})}
  if(k==='falaise'||k==='tunnel'||k==='ravine'){const fg=new THREE.PlaneGeometry(TUI+2,70,30,36);fg.rotateY(Math.PI/2);const q=fg.attributes.position;for(let i=0;i<q.count;i++){const y=q.getY(i),z=q.getZ(i),zz=z+z0;q.setX(i,-(y+35)*.12-3*Math.abs(Math.sin(zz*.21)+.6*Math.sin(zz*.53+y*.2))-1.5*Math.sin(y*.3+zz*.1));q.setY(i,y+35-.5)}fg.computeVertexNormals();
   const f=new THREE.Mesh(fg,new THREE.MeshLambertMaterial({map:sol.roche,color:0x7a7066,side:THREE.DoubleSide}));f.position.set(-5,0,0);g.add(f);
   if((k==='falaise'||k==='ravine')&&typeof arbGeo153==='function')arbGeo153('plante_tamarin').then(G=>G.forEach(o=>{const im=new THREE.InstancedMesh(o.ge,o.mat,16),M=new THREE.Matrix4();for(let i=0;i<16;i++){const y=4+Math.random()*40,H=2+Math.random()*2;M.compose(new THREE.Vector3(-5-(y)*.12-4,y,(Math.random()-.5)*TUI),new THREE.Quaternion(),new THREE.Vector3(H,H,H));im.setMatrixAt(i,M)}g.add(im)})).catch(()=>{})}
  if(k==='tunnel'){const v=new THREE.Mesh(new THREE.BoxGeometry(7,6,TUI),new THREE.MeshLambertMaterial({map:sol.roche,color:0x3a3430,side:THREE.BackSide}));v.position.set(0,2.4,0);g.add(v);
   for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(.12,6,4),new THREE.MeshBasicMaterial({color:0xffc060}));l.position.set(-3.3,3,-TUI/2+i*20);g.add(l)}}
  if(k==='etang'){const e=new THREE.Mesh(new THREE.PlaneGeometry(40,TUI),new THREE.MeshLambertMaterial({color:0x4a7a6a}));e.rotation.x=-Math.PI/2;e.position.set(-28,-.45,0);g.add(e)}
  if(k==='canne'||k==='etang'||k==='ville'){const N=k==='canne'?900:200,geo=new THREE.ConeGeometry(.06,2.2,3);geo.translate(0,1.1,0);const im=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:k==='etang'?0x7a9a4a:0x6a9a3a}),N);const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler();
   for(let i=0;i<N;i++){const x=-4-Math.random()*(k==='canne'?40:12)-(k==='etang'?0:0),z=(Math.random()-.5)*TUI;E.set((Math.random()-.5)*.3,0,(Math.random()-.5)*.3);M.compose(new THREE.Vector3(x,-.5,z),Q.setFromEuler(E),new THREE.Vector3(1,.7+Math.random()*.6,1));im.setMatrixAt(i,M)}g.add(im)}
  if(k==='canne'&&Math.random()<.6)mod104('bat_cheminee').then(T=>{const o=clone104(T,14,true);o.position.set(-30,-.5,(Math.random()-.5)*30);g.add(o)}).catch(()=>{});
  /* v523 : Saint-Paul, le front de mer ✅ — les vieux canons des nations de la route des Indes alignés face à la rade, la batterie (1735 : la première de l'île), et le débarcadère sur pilotis (bois après 1820, refait en métal en 1844) d'où l'on chargeait le sucre à la chaloupe */
  if(nom==='Saint-Paul'&&cfg.mer!==false){const fe=new THREE.MeshLambertMaterial({color:0x2e2c2a}),bo=new THREE.MeshLambertMaterial({color:0x6a4a2a}),pi=new THREE.MeshLambertMaterial({color:0x9a9082});
   for(let i=0;i<9;i++){const c=new THREE.Group();const fu=new THREE.Mesh(new THREE.CylinderGeometry(.11,.17,1.9,10),fe);fu.rotation.z=-Math.PI/2;fu.position.set(.2,.42,0);c.add(fu);const af=new THREE.Mesh(new THREE.BoxGeometry(1.1,.28,.55),bo);af.position.y=.2;c.add(af);[-.32,.32].forEach(zz=>{const r=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.08,10),bo);r.rotation.x=Math.PI/2;r.position.set(.25,.12,zz);c.add(r)});c.position.set(4.6,-.55,-24+i*6);c.rotation.y=(Math.random()-.5)*.15;g.add(c)}
   for(let i=0;i<10;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.7,.95,4.4),pi);m.position.set(5.9,-.1,-27+i*6);g.add(m)}const st=new THREE.Mesh(new THREE.BoxGeometry(.3,1.6,.9),pi);st.position.set(4,.25,2.5);g.add(st);
   const tab=new THREE.Mesh(new THREE.BoxGeometry(22,.12,2.2),bo);tab.position.set(17,.35,10);g.add(tab);for(let x=7;x<=28;x+=3)[-1,1].forEach(c=>{const pl=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,2.4,6),fe);pl.position.set(x,-.7,10+c*.95);g.add(pl)});
   const ch=new THREE.Mesh(new THREE.BoxGeometry(3.2,.6,1.2),bo);ch.position.set(27,-.35,13);ch.rotation.y=.3;g.add(ch)}
  if(k==='gare'||k==='ville'){const q=new THREE.Mesh(new THREE.BoxGeometry(4,.5,40),new THREE.MeshLambertMaterial({color:0xb8a888}));q.position.set(-3.6,-.25,0);g.add(q);{const bd=new THREE.Mesh(new THREE.BoxGeometry(.3,.12,40),new THREE.MeshLambertMaterial({color:0x8a8478}));bd.position.set(-1.65,.02,0);g.add(bd);for(let i=0;i<5;i++){const lp=new THREE.Group();lp.position.set(-4.8,0,-16+i*8);const pt=new THREE.Mesh(new THREE.CylinderGeometry(.05,.07,3,6),new THREE.MeshLambertMaterial({color:0x2a2a2a}));pt.position.y=1.5;lp.add(pt);const lt=new THREE.Mesh(new THREE.BoxGeometry(.3,.4,.3),new THREE.MeshLambertMaterial({color:0xf0e0a0,emissive:0x504020}));lt.position.y=3.1;lp.add(lt);g.add(lp)}
   }
   const b=new THREE.Mesh(new THREE.BoxGeometry(6,4,14),new THREE.MeshLambertMaterial({color:0xe8dcc0}));b.position.set(-9,1.5,0);g.add(b);const t=new THREE.Mesh(new THREE.ConeGeometry(9,2.4,4),new THREE.MeshLambertMaterial({color:0x8a3a2a}));t.rotation.y=Math.PI/4;t.scale.z=1.8;t.position.set(-9,4.7,0);g.add(t);if(typeof mod104==='function')mod104('bat_magasin').then(T0=>{const o=clone104(T0,14,true);o.position.set(-10,-.2,0);o.rotation.y=Math.PI/2;g.add(o);b.visible=false;t.visible=false}).catch(()=>{});
   if(nom){const p=panneau(nom);p.position.set(-5.4,2.6,6);p.rotation.y=Math.PI/2;g.add(p)}}
  if(!['tunnel','falaise','ravine','cirque','plaine','foret','geranium'].includes(k)&&typeof arbGeo153==='function'){const nm=k==='canne'?'plante_latanier':k==='etang'?'plante_vacoa':'plante_tamarin';arbGeo153(nm).then(G=>{G.forEach(o=>{const im=new THREE.InstancedMesh(o.ge,o.mat,6);const M=new THREE.Matrix4();for(let i=0;i<6;i++){const H=4+Math.random()*3;M.compose(new THREE.Vector3(-8-Math.random()*30,-.5,(Math.random()-.5)*TUI),new THREE.Quaternion(),new THREE.Vector3(H,H,H));im.setMatrixAt(i,M)}g.add(im)})}).catch(()=>{})}
  try{V493&&V493.deco(g,k,z0,sol,TUI)}catch(e){}monde.add(g);return g}
 {const mr=new THREE.MeshLambertMaterial({map:sol.roche,color:0xb09a8a});for(let k=0;k<9;k++){const r=40+Math.random()*40,g=new THREE.IcosahedronGeometry(r,2),q=g.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),n=1+.25*Math.sin(x*.08+z*.05)+.15*Math.sin(y*.11);q.setXYZ(i,x*n,Math.max(-r*.1,y*n),z*n)}g.computeVertexNormals();const m=new THREE.Mesh(g,mr);m.scale.y=1+Math.random()*.8;m.position.set(-170-Math.random()*90,-10,-200+k*55);sc.add(m)}}
 // le trajet : chaque arrêt dure un certain nombre de tuiles
 const plan=[];ARR.forEach((a,i)=>{const n=a.k==='gare'?3:a.k==='tunnel'?6:5;for(let j=0;j<n;j++)plan.push({a:i,k:a.k,nom:a.k==='gare'&&j===1?a.n:null})});
 // (cinématique) six plans d'une minute, avant le voyage : falaise et mer, pont, canne, arrivée en gare sous les flamboyants
 const CINE=['gareF','gareF'].map(k=>({a:0,k,nom:null,cine:1}));CINE[0].nom='Saint-Denis';/* v516 : la cinématique d'ouverture est le départ de Saint-Denis, puis elle coule dans le vrai trajet — on ne refait plus la route deux fois */
 const nCine=cfg.cine?CINE.length:0;if(cfg.cine){while(plan.length&&plan[0].a===0)plan.shift();plan.unshift(...CINE)}let cine=cfg.cine?0:-1;
 let ip=0;const devant=6;for(let i=0;i<devant;i++){const p=plan[ip++];tuiles.push({g:tuile(p.k,p.nom,-i*TUI),p})}
 // fumée qui passe devant les fenêtres
 const rond=ctx2(64,64,(g)=>{const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(230,230,230,.9)');gr.addColorStop(1,'rgba(200,200,200,0)');g.fillStyle=gr;g.fillRect(0,0,64,64)});
 const fum=[];for(let i=0;i<26;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:rond,transparent:true,opacity:.5,depthWrite:false}));s.position.set((Math.random()-.5)*6,3+Math.random()*2,-30+Math.random()*60);s.scale.setScalar(2+Math.random()*2);sc.add(s);fum.push(s)}
 // (cinématique) le train de dehors : deux voitures et la locomotive devant la nôtre
 const toit=new THREE.MeshLambertMaterial({color:0x4a3a2a});
 var RO516=[];{/* v516 : sous chaque voiture, le châssis noir, les essieux et les roues à rayons pleins */const ch=new THREE.MeshLambertMaterial({color:0x1e1c1a}),ro=new THREE.MeshLambertMaterial({color:0x2a2826});[0,-9.8,-19.6].forEach(z=>{const c=new THREE.Mesh(new THREE.BoxGeometry(WV-.2,.25,LV-.4),ch);c.position.set(0,-.18,z);voit.add(c);for(const dz of [-LV/2+1.4,LV/2-1.4])for(const x of [-.5,.5]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.12,16),ro);w.rotation.z=Math.PI/2;w.position.set(x,-.05,z+dz);voit.add(w);RO516.push(w)}})}
 [-9.8,-19.6].forEach(z=>{const c=new THREE.Mesh(new THREE.BoxGeometry(WV,2.3,LV),new THREE.MeshLambertMaterial({map:bois,color:0xb07848}));c.position.set(0,1.17,z);voit.add(c);const t=new THREE.Mesh(new THREE.BoxGeometry(WV+.2,.12,LV+.2),toit);t.position.set(0,2.4,z);voit.add(t)});
 {const t=new THREE.Mesh(new THREE.BoxGeometry(WV+.2,.12,LV+.2),toit);t.position.set(0,2.42,0);voit.add(t)}
 const LOC=new THREE.Group();LOC.position.set(0,-.1,-29.5);voit.add(LOC);try{mod104('veh_vapeur').then(T=>{const o=clone104(T,8,true);o.rotation.y=-Math.PI/2;LOC.add(o)}).catch(()=>{})}catch(e){}
 const roues=[...RO516];const bielle=new THREE.Object3D();
 const vap=[];for(let i=0;i<16;i++){const s2=new THREE.Sprite(new THREE.SpriteMaterial({map:rond,transparent:true,opacity:0,depthWrite:false}));sc.add(s2);vap.push({s:s2,t:Math.random()})}
 // le billet de carton, posé sur le rebord de la fenêtre
 const billet=new THREE.Mesh(new THREE.PlaneGeometry(.3,.135),new THREE.MeshLambertMaterial({map:ctx2(512,230,(g,w,h)=>{g.fillStyle='#e8d6a8';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle='rgba(120,90,40,'+Math.random()*.12+')';g.fillRect(Math.random()*w,Math.random()*h,2,2)}g.strokeStyle='#6a4a2a';g.lineWidth=4;g.strokeRect(12,12,w-24,h-24);
  g.fillStyle='#3a2a18';g.textAlign='center';g.font='bold 24px Georgia';g.fillText('CHEMINS DE FER ET PORT DE LA RÉUNION',w/2,52);g.font='bold 34px Georgia';g.fillText('2ᵉ CLASSE',w/2,100);g.font='26px Georgia';g.fillText('Saint-Denis → Saint-Pierre',w/2,145);g.font='italic 22px Georgia';g.fillText('Valable le 14 février 1882',w/2,188);g.font='bold 22px monospace';g.textAlign='left';g.fillText('N° 01882',30,205)})}));
 billet.rotation.x=-Math.PI/2;billet.rotation.z=.3;billet.position.set(WV/2-.12,.93,.2);billet.visible=!CAR;voit.add(billet);
 // la musique de la cinématique : guitare (cordes pincées) et kayamb, deux instruments de l'époque — synthétisés ici
 function musique452(){try{if(!SND||!SND.ctx||!SND.on)return null;const C=SND.ctx,out=C.createGain();out.gain.value=.0;out.connect(SND.out||C.destination);out.gain.linearRampToValueAtTime(.55,C.currentTime+4);
   const corde=(f,t,dur)=>{const N=Math.round(C.sampleRate/f),L=Math.round(C.sampleRate*dur),b=C.createBuffer(1,L,C.sampleRate),d2=b.getChannelData(0),q=new Float32Array(N);for(let i=0;i<N;i++)q[i]=Math.random()*2-1;for(let i=0;i<L;i++){const j=i%N,v=q[j];d2[i]=v;q[j]=.996*.5*(v+q[(j+1)%N])}const s2=C.createBufferSource();s2.buffer=b;const g2=C.createGain();g2.gain.value=.35;s2.connect(g2);g2.connect(out);s2.start(t)};
   const kay=(t,fort)=>{const L=Math.round(C.sampleRate*.09),b=C.createBuffer(1,L,C.sampleRate),d2=b.getChannelData(0);for(let i=0;i<L;i++)d2[i]=(Math.random()*2-1)*Math.exp(-i/L*5);const s2=C.createBufferSource();s2.buffer=b;const hp=C.createBiquadFilter();hp.type='highpass';hp.frequency.value=3500;const g2=C.createGain();g2.gain.value=fort?.22:.12;s2.connect(hp);hp.connect(g2);g2.connect(out);s2.start(t)};
   const acc=[[196,247,294,392],[220,262,330,440],[175,220,262,349],[196,247,294,392]],t0=C.currentTime+.3,bt=.42;
   for(let m=0;m<36;m++){const A=acc[m%4],tm=t0+m*bt*4;[0,1,2,3,2,1,2,3].forEach((k,i)=>corde(A[k],tm+i*bt/2,1.6));if(m>=5)for(let i=0;i<8;i++)kay(tm+i*bt/2,i%2===0)}
   return out}catch(e){return null}}
 function sifflet452(dur){try{if(!SND||!SND.ctx||!SND.on)return;const C=SND.ctx,t=C.currentTime,g2=C.createGain();g2.gain.setValueAtTime(0,t);g2.gain.linearRampToValueAtTime(.18,t+.08);g2.gain.setValueAtTime(.18,t+dur);g2.gain.linearRampToValueAtTime(0,t+dur+.3);g2.connect(SND.out||C.destination);[1046,1318,1568].forEach(f=>{const o=C.createOscillator();o.type='triangle';o.frequency.value=f;o.connect(g2);o.start(t);o.stop(t+dur+.4)})}catch(e){}}
 let MUS452=null;if(CAR){try{if(SND&&SND.ctx&&SND.on){const C=SND.ctx,o=C.createOscillator(),o2=C.createOscillator(),f=C.createBiquadFilter(),gn=C.createGain();o.type='sawtooth';o.frequency.value=42;o2.type='square';o2.frequency.value=21;f.type='lowpass';f.frequency.value=240;gn.gain.value=.06;o.connect(f);o2.connect(f);f.connect(gn);gn.connect(SND.out||C.destination);o.start();o2.start();MUS452={moteur:[o,o2,gn]}}}catch(e){}}
 if(CAR)fum.forEach(f=>f.visible=false);
 let PL=null;if(cfg.pluie){PL=[];const gm=new THREE.BoxGeometry(.01,.5,.01),mm=new THREE.MeshBasicMaterial({color:0xbfd0e0,transparent:true,opacity:.5});for(let i=0;i<260;i++){const q=new THREE.Mesh(gm,mm);q.position.set((Math.random()-.5)*30,Math.random()*12,(Math.random()-.5)*30);sc.add(q);PL.push(q)}}
 if(cfg.brume){sc.fog.near=10;sc.fog.far=cfg.brume}
 if(CAR){voit.children.filter(o=>o.position.z<-6).forEach(o=>o.visible=false)}
 // ---------- son : le train (ambiance enregistrée) et le sifflet ----------
 let src=null;try{if(SND&&SND.ctx&&SND.on){const B=sons193(SND.ctx);if(B&&B.train&&!CAR){src=SND.ctx.createBufferSource();src.buffer=B.train;src.loop=true;const gn=SND.ctx.createGain();gn.gain.value=.7;src.connect(gn);gn.connect(SND.out||SND.ctx.destination);src.start()}}}catch(e){}
 // ---------- entrées ----------
 let yaw=CAR?0:-.5,pitch=-.08,dist=CAR?1.1:.8,pench=0;const K={};let drag=null;
 const kd=e=>{const k=(e.key||'').toLowerCase();K[k]=1;if(k==='escape'){if(cine>=0){noir.style.opacity=1;setTimeout(finCine,700);return}quitter()}if(cine>=0&&k==='enter'){noir.style.opacity=1;setTimeout(finCine,700);return}if(k==='e')parle();if(k===' '){e.preventDefault();pench=pench?0:1}},ku=e=>{K[(e.key||'').toLowerCase()]=0};addEventListener('keydown',kd);addEventListener('keyup',ku);
 cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,yaw,pitch}});addEventListener('pointerup',()=>drag=null);cv.addEventListener('pointermove',e=>{if(!drag)return;yaw=drag.yaw-(e.clientX-drag.x)*.006;pitch=Math.max(-.6,Math.min(.5,drag.pitch-(e.clientY-drag.y)*.004))});
 cv.addEventListener('wheel',e=>{e.preventDefault();dist=Math.max(.35,Math.min(2.2,dist*(e.deltaY>0?1.1:.9)))},{passive:false});
 d.querySelector('#tq452').onclick=()=>quitter();
 const tt=d.querySelector('#tt452'),tg=d.querySelector('#tg452');let msgT=0;const dire=t=>{tt.innerHTML=t;tt.style.opacity=1;msgT=performance.now()+7000};
 let ivoy=0;function parle(){const v=VOY[ivoy%VOY.length];const L=v[2];dire('<b>'+v[1]+'</b> : « '+L[Math.floor(ivoy/VOY.length)%L.length]+' »');ivoy++}
 const fen=()=>{const w=d.clientWidth,h=d.clientHeight;R.setSize(w,h,false);R.setPixelRatio(Math.min(2,devicePixelRatio||1));cam.aspect=w/h;cam.updateProjectionMatrix()};fen();addEventListener('resize',fen);
 // ---------- la boucle ----------
 let t0=performance.now(),raf=0,vit=0,vitMax=cfg.vit||14,arret=0,cur=-1,parcouru=0;
 function boucle(now){try{return boucle0(now)}catch(e){console.warn('boucle452',e&&e.message);if(!fin452)raf=requestAnimationFrame(boucle)}}
 function boucle0(now){if(fin452)return;const dt=Math.max(0,Math.min(.05,(now-t0)/1000));t0=now;/* v512 : le premier pas de temps pouvait être négatif (horloge de l'image en retard) : la cinématique du train passait en négatif et restait noire */
  if(cine>=0){cine+=dt;const t=cine;if(!boucle.c0){boucle.c0=1;MUS452=musique452();sifflet452(1.2);tt.style.opacity=0;d.querySelector('#th452').style.opacity=.0;passer.hidden=false}
   vit=Math.min(12,1+t*.8);if(t>47&&!boucle.s2){boucle.s2=1;sifflet452(1.6)}if(t>55&&!boucle.s3){boucle.s3=1;sifflet452(.8)}
   const dz=vit*dt;tuiles.forEach(T=>T.g.position.z+=dz);merTex.offset.y-=dz/800;
   if(tuiles[0].g.position.z>TUI*1.2){const T=tuiles.shift();monde.remove(T.g);const q=plan[ip++]||plan[plan.length-1];tuiles.push({g:tuile(q.k,q.nom,tuiles[tuiles.length-1].g.position.z-TUI),p:q})}
   roues.forEach(r=>r.rotation.x-=dz/.55);bielle.position.y=.45+Math.sin(cine*vit/.55)*.18;bielle.position.z=-.2+Math.cos(cine*vit/.55)*.18;
   vap.forEach((v,i)=>{v.t+=dt*.6;if(v.t>1){v.t=0}const lp=new THREE.Vector3(0,3.6,-27.5).add(voit.position);v.s.position.set(lp.x+v.t*2,lp.y+v.t*5,lp.z+v.t*(8+vit*1.2)+i*.1);v.s.scale.setScalar(1+v.t*5);v.s.material.opacity=(1-v.t)*.7});
   const sm=(a,b,u)=>{u=Math.max(0,Math.min(1,u));u=u*u*(3-2*u);return a+(b-a)*u};let P,L;
   if(t<8){const u=t/8;P=[sm(.92,.7,u),sm(1.18,1.5,u),sm(.5,.35,u)];L=[sm(1.12,1.6,u),sm(.92,1.35,u),sm(.2,-.4,u)];billet.position.x=sm(WV/2-.5,WV/2-.12,t/2)}
   else if(t<18){const u=(t-8)/10;P=[sm(30,18,u),sm(22,14,u),sm(30,-2,u)];L=[-2,2,sm(-12,-24,u)]}
   else if(t<28){const u=(t-18)/10;P=[-.3+Math.sin(t*9)*.01,1.55+Math.sin(t*13)*.008,sm(-4,-3.6,u)];L=[.6,1.1,3]}
   else if(t<38){const u=(t-28)/10;P=[sm(-42,-34,u),sm(-9,-4,u),sm(-34,-6,u)];L=[0,-2,sm(-22,-12,u)]}
   else if(t<48){const u=(t-38)/10;P=[2.4,.35,sm(-24,-33,u)];L=[.9,.6,-29.5]}
   else{const u=(t-48)/12,v=(u-.4)/.6;P=[sm(-2.6,-12,u),sm(1.8,32,v),sm(12,24,u)];L=[sm(-1,-6,u),sm(1.3,60,v),sm(-10,-30,u)];sc.background.copy(new THREE.Color(0x9cc4e0)).lerp(new THREE.Color(0xf2c98a),Math.max(0,Math.min(1,u*1.3)));sc.fog.color.copy(sc.background);/* v516 : pas de noir, on passe en jeu */}
   try{V493&&V493.maj(dt,vit,(tuiles[1]||tuiles[0]).p.k)}catch(e){}cam.position.set(P[0],P[1],P[2]).add(voit.position);{const tg=new THREE.Vector3(L[0],L[1],L[2]).add(voit.position);anti452(cam,tg);cam.lookAt(tg)}
   voit.position.y=Math.sin(performance.now()/170)*.012*(vit/12);MX.forEach(m=>m.update(dt));pous.rotation.y+=dt*.02;
   if(t>=60.5){try{finCine()}catch(e){console.warn('finCine452',e.message,(e.stack||'').slice(0,300));noir.style.opacity=0;passer.hidden=true;cine=-1}}R.render(sc,cam);raf=requestAnimationFrame(boucle);return}
  // la gare : on ralentit, on s'arrête, on repart
  const tu=tuiles[1]||tuiles[0];const p=tu.p;if(p.a!==cur){cur=p.a;const a=ARR[cur];tg.textContent='· '+a.n;dire(a.t);try{if(typeof arch503==='function'&&!CAR)arch503(a.k)}catch(e){}if(a.k==='gare')arret=1}
  if(arret===1){vit=Math.max(0,vit-dt*5);if(vit<=0){arret=2;setTimeout(()=>{arret=0},cur===ARR.length-1?99999:3500)}}else if(arret===0)vit=Math.min(vitMax,vit+dt*2.2);
  if(cur===ARR.length-1&&arret===2&&!boucle.fini){boucle.fini=1;dire(ARR[cur].t+'<br><button class="bt" id="tf452" style="margin-top:6px">'+(CAR?'Descendre du car':'Descendre du train')+'</button>');setTimeout(()=>{const b=d.querySelector('#tf452');if(b)b.onclick=()=>quitter(true)},50);msgT=1e15}
  const dz=vit*dt;parcouru+=dz;tuiles.forEach(T=>T.g.position.z+=dz);merTex.offset.y-=dz/800*60/60;
  if(tuiles[0].g.position.z>TUI*1.2){const T=tuiles.shift();monde.remove(T.g);if(ip<plan.length){const q=plan[ip++];tuiles.push({g:tuile(q.k,q.nom,tuiles[tuiles.length-1].g.position.z-TUI),p:q})}else{const last=tuiles[tuiles.length-1];tuiles.push({g:tuile('gare',null,last.g.position.z-TUI),p:last.p})}}
  // la lumière dans le tunnel
  const sombre=tuiles.slice(0,3).some(T=>T.p.k==='tunnel'&&Math.abs(T.g.position.z)<TUI*.6);lampe.intensity+=((sombre?1.4:0)-lampe.intensity)*Math.min(1,dt*3);so.intensity+=((sombre?.05:1.1)-so.intensity)*Math.min(1,dt*3);sc.background.setHex(sombre?0x0a0806:0x9cc4e0);sc.fog.color.copy(sc.background);
  monde.rotation.y=Math.sin(parcouru/(cfg.lacets?28:90))*(cfg.lacets||.06);if(PL)PL.forEach(q=>{q.position.y-=dt*14;if(q.position.y<-1)q.position.y=8+Math.random()*4});
  // la voiture tangue un peu
  voit.position.y=Math.sin(now/170)*.012*(vit/vitMax);voit.rotation.z=Math.sin(now/530)*.006*(vit/vitMax);
  fum.forEach(s=>{s.position.z+=dz*1.05+dt*1.5;s.position.y+=dt*.3;if(s.position.z>30){s.position.z=-30;s.position.y=3+Math.random()*1.5;s.position.x=(Math.random()-.5)*6}s.material.opacity=sombre?.75:.45});
  if(K['arrowleft']||K['q'])yaw+=dt*1.4;if(K['arrowright']||K['d'])yaw-=dt*1.4;
  MX.forEach(m=>m.update(dt));try{V493&&V493.maj(dt,vit,(tuiles[1]||tuiles[0]).p.k)}catch(e){}
  // la caméra : derrière l'épaule de son propre personnage assis, ou penchée à la fenêtre
  const hx=moi.x+.2+pench*.75,hy=1.25+pench*.05,hz=moi.z;const cx=hx+Math.sin(yaw)*dist*(pench?.3:1),cz=hz+Math.cos(yaw)*dist*(pench?.3:1);cam.position.set(cx,hy+(CAR?.25:.38)+pitch*-.4,cz);cam.lookAt(hx-Math.sin(yaw)*3,hy+pitch*3,hz-Math.cos(yaw)*3);try{V493&&V493.cam&&V493.cam(cam,voit,dt,(tuiles[1]||tuiles[0]).p,ip)}catch(e){}
  if(now>msgT)tt.style.opacity=0;
  R.render(sc,cam);raf=requestAnimationFrame(boucle)}
 function finCine(){if(cine<0)return;cine=-1;passer.hidden=true;try{if(MUS452){MUS452.gain.cancelScheduledValues(SND.ctx.currentTime);MUS452.gain.linearRampToValueAtTime(0,SND.ctx.currentTime+2.5);setTimeout(()=>{try{MUS452.disconnect()}catch(e){}},3000)}}catch(e){}
  vap.forEach(v=>v.s.material.opacity=0);/* v516 : on reste où on est */
  d.querySelector('#th452').style.opacity=1;setTimeout(()=>{noir.style.opacity=0},300)}
 d.cineT=v=>{cine=v;const dist=v<48?12*v:576+Math.min(48,12*(v-48)-.75*(v-48)*(v-48));const i0=Math.floor(dist/TUI),off=dist-i0*TUI;tuiles.forEach(T=>monde.remove(T.g));tuiles.length=0;ip=i0;for(let i=0;i<devant;i++){const q=plan[ip++];tuiles.push({g:tuile(q.k,q.nom,-i*TUI+off),p:q})}};d.cineG=()=>cine;d.saut=n=>{tuiles.forEach(T=>monde.remove(T.g));tuiles.length=0;ip=n;for(let i=0;i<devant;i++){const q=plan[ip++]||plan[plan.length-1];tuiles.push({g:tuile(q.k,q.nom,-i*TUI),p:q})}vit=vitMax;arret=0};
 const passer=document.createElement('button');passer.className='bt sec';passer.textContent='Passer ⏭';passer.hidden=true;passer.style.cssText='position:absolute;right:14px;bottom:40px;z-index:3';d.appendChild(passer);passer.onclick=()=>{if(passer.dataset.p)return;passer.dataset.p=1;noir.style.opacity=1;setTimeout(()=>{try{finCine()}catch(e){console.warn('finCine452',e.message,(e.stack||'').slice(0,300));noir.style.opacity=0;passer.hidden=true;cine=-1}},700);/* v512 : filet de sécurité — jamais d'écran noir bloqué après « Passer » */setTimeout(()=>{if(noir.style.opacity!=='0'){noir.style.opacity=0;passer.hidden=true;cine=-1;try{if(!raf||fin452)return;cancelAnimationFrame(raf);t0=performance.now();raf=requestAnimationFrame(boucle)}catch(e){}}},2600)};
 raf=requestAnimationFrame(boucle);
 function quitter(ok){if(fin452)return;fin452=true;try{V493&&V493.stop()}catch(e){}cancelAnimationFrame(raf);removeEventListener('keydown',kd);removeEventListener('keyup',ku);removeEventListener('resize',fen);try{src&&src.stop()}catch(e){}try{if(MUS452&&MUS452.moteur)MUS452.moteur.slice(0,2).forEach(o=>o.stop())}catch(e){}try{R.dispose()}catch(e){}d.remove();window.BTUON=0;if(fin)fin(!!ok)}}
// ===== les autres voyages : le car courant d'air (des années 1920 jusque vers 1970), les grands trajets de la montagne et des plaines =====
const VCAR453=[['femme_drapee','Une marchande',['Mes soubiques sont sur la galerie : brèdes, bananes, un coq pour le marché.','Quand le car penche dans les virages, on se tient au banc.']],
 ['vieux','Un gramoun',['🗣 Dans les côtes, le chauffeur crie : « Tout le monde descend pousser ! »','Avant le car, on montait à pied, ou porté en chaise.']],
 ['enfant_colon','Un marmaille',['Le chauffeur klaxonne à chaque virage !','Ma tante m’attend en haut avec des bonbons la rouroute.']],
 ['indienne','Une femme du Sud',['Je vais au Tampon voir ma cousine.','✅ Le car courant d’air : une caisse de bois ouverte sur un châssis de camion, sans vitres, le vent passe.']],
 ['pretre','Le curé',['Je monte dire la messe là-haut ce dimanche.','Priez pour les freins, mes enfants.']],
 ['p7_colon','Le chauffeur',['Accrochez-vous, ça tourne !','Je fais ce trajet deux fois par jour, depuis vingt ans.']]];
const VOYAGES453={
 train:{titre:'🚂 Le Ti-Train · 1882',veh:'train',arr:ARR452,voy:VOY452,cine:1},
 montagne:{titre:'🚌 La route de la Montagne · Saint-Denis → La Possession',veh:'car',vit:8,lacets:.22,vueMer:1,mer:false,voy:VCAR453,arr:[
  {n:'Saint-Denis',k:'gare',t:'Saint-Denis, la gare routière. ✅ Avant la route du Littoral (1963), on passait par la Montagne pour aller vers l’Ouest.'},
  {n:'Les lacets de la Montagne',k:'ravine',t:'🗣 Les lacets au-dessus de la mer : par la ridelle, on voit l’océan tout en bas.'},
  {n:'Les hauts de la Montagne',k:'foret',t:'Dans les hauts, la forêt, la fraîcheur, les nuages qui passent.'},
  {n:'La descente vers La Possession',k:'ravine',t:'La descente : le chauffeur rétrograde, les freins chauffent.'},
  {n:'La Possession',k:'gare',t:'La Possession, au bout de la Montagne.'}]},
 cilaos:{titre:'🚌 Le car courant d’air · Saint-Louis → Cilaos',veh:'car',vit:7,lacets:.26,mer:false,voy:VCAR453,arr:[
  {n:'Saint-Louis',k:'gare',t:'Saint-Louis. Les soubiques sur la galerie, une poule sous le banc.'},
  {n:'Les champs de canne',k:'canne',t:'La canne, avant la ravine.'},
  {n:'Le Pavillon',k:'ravine',t:'La route monte dans la ravine : 🗣 on l’appelle la route aux 400 virages (❓ le nombre exact varie selon qui compte).'},
  {n:'Le Pont de Peter Both',k:'ravine',t:'🗣 Dans les côtes, on descend pousser.'},
  {n:'Les remparts du cirque',k:'ravine',t:'Les remparts du cirque se referment autour de la route.'},
  {n:'Cilaos',k:'cirque',t:'✅ Cilaos, le cirque : ses sources chaudes, ses lentilles, ses broderies.'}]},
 salazie:{titre:'🚌 Le car courant d’air · Saint-André → Hell-Bourg',veh:'car',vit:8,lacets:.2,mer:false,voy:VCAR453,arr:[
  {n:'Saint-André',k:'gare',t:'Saint-André.'},
  {n:'Les champs de canne',k:'canne',t:'La canne de l’Est, verte et haute.'},
  {n:'La Rivière du Mât',k:'ravine',t:'La route suit la Rivière du Mât, entre les cascades : ✅ le Voile de la Mariée tombe du rempart.'},
  {n:'Salazie',k:'cirque',t:'Salazie, le cirque vert, sous la pluie.'},
  {n:'Hell-Bourg',k:'cirque',t:'✅ Hell-Bourg, au fond du cirque : les cases créoles et les thermes d’autrefois.'}]},
 plaines:{titre:'🚌 La route des Plaines · Saint-Benoît → Saint-Pierre',veh:'car',vit:9,lacets:.18,mer:false,pluie:1,brume:120,voy:VCAR453,arr:[
  {n:'Saint-Benoît',k:'gare',t:'Saint-Benoît. ✅ La route des Plaines traverse l’île par le milieu, entre les deux volcans.'},
  {n:'La forêt de l’Est',k:'foret',t:'Les lacets dans la forêt de l’Est, sous la pluie : fanjans, mousses, cascades.'},
  {n:'La Plaine des Palmistes',k:'plaine',t:'La Plaine des Palmistes : les palmistes, la brume.'},
  {n:'Le col de Bellevue',k:'foret',t:'Le col de Bellevue, entre les deux plaines.'},
  {n:'La Plaine des Cafres',k:'plaine',t:'✅ La Plaine des Cafres : le froid, les vaches, les pâturages.'},
  {n:'Le Tampon',k:'geranium',t:'✅ Le Tampon : les champs de géranium, dont on distille l’essence.'},
  {n:'Saint-Pierre',k:'gare',t:'Saint-Pierre, au bout de la descente.'}]}};
// dans la fiche du chemin de fer, et dans les petits jeux
try{if(EV.e1882&&!EV.e1882.o.find(o=>o.train452))EV.e1882.o.unshift({n:'Prendre le train jusqu’à Saint-Pierre',d:'Le voyage, assis dans la voiture (incarnation).',fx:{},train452:1,f:()=>setTimeout(()=>train452(()=>{}),400)})}catch(e){}
{const mp=menuPJ;menuPJ=function(){const r=mp.apply(this,arguments);try{const e=$('ecran');if(!e||e.querySelector('[data-trn452]'))return r;const d=document.createElement('div');d.dataset.trn452=1;const LV=[['train','Le voyage en Ti-Train (1882)','Assis dans la voiture de bois, de Saint-Denis à Saint-Pierre : la falaise, le grand tunnel, l’étang de Saint-Paul, la canne. Avec sa cinématique.'],['montagne','La route de la Montagne (car courant d’air)','Avant la route du Littoral : les lacets au-dessus de la mer, de Saint-Denis à La Possession.'],['cilaos','Vers Cilaos (car courant d’air)','La route aux 400 virages, la ravine, le pont de Peter Both, le cirque.'],['salazie','Vers Hell-Bourg (car courant d’air)','La Rivière du Mât, les cascades, le cirque vert.'],['plaines','La route des Plaines (car courant d’air)','À travers l’île : la forêt de l’Est sous la pluie, les deux plaines, les vaches, le géranium du Tampon.']];
 d.innerHTML='<h2 style="font-size:18px;margin-top:14px">🚂 Voyages</h2>'+LV.map(([k,n,t])=>'<button class="bt sec" data-v453="'+k+'" style="display:block;width:100%;text-align:left;margin:6px 0"><b>'+n+'</b><br><small>'+t+' En incarnation, assis à sa place.</small></button>').join('');
 d.querySelectorAll('[data-v453]').forEach(b=>b.onclick=()=>{e.hidden=true;train452(()=>{e.hidden=false;menuPJ()},VOYAGES453[b.dataset.v453])});const ref=e.querySelector('[data-pir437]');if(ref)ref.after(d);else{const b=e.querySelector('.bloc')||e;b.appendChild(d)}}catch(x){}return r}}
