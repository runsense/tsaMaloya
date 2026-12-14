// ===== p689 : les sorts des contes, les arts qui manquaient, les tenues des champions (v680) =====
// « Grand-mère Kal, comme certains des contes, ne se bat pas pareil : ses coups sont des sorts. Le coup de poing envoie le Timize
// sur l'adversaire, les coups de pied font office de ronces ; ses sorts sont de feu, de ténèbres et de peur ; ses enchaînements
// envoient le Timize en feu. Vaut pour tous les contes, selon leur histoire, sauf Ti Jean » (l'auteur).
//  🗣 Grand-mère Kal se change en Timize, l'oiseau noir qui crie « tout tout » (tradition orale, voir l'épopée des contes).
//  🗣 Grand Diab, le diable des contes de Ti Jean : le feu, la fourche.
//  🗣 Sitarane : « on dit » qu'il se protégeait par la sorcellerie ; dans le jeu, son gris-gris fige les chasseurs (carte du Conte).
//     🎮 son ombre qui sort du sol et la fumée qui endort sont des inventions de jeu.
//  🗣 Madame Desbassyns : la légende dit que son âme crie dans le feu du volcan. 🎮 la lave et le cri sont des inventions de jeu
//     tirées de cette légende. Ombline Desbassyns (1755-1846) est une personne réelle ✅ ; ce qui est dit de son âme est une légende.
// Les sorts ne changent ni la portée ni les dégâts des coups : ils les montrent.
const SORT689K=['timize','timize_feu','ronces','tenebres','peur','boule_feu','feu_sol','lave','lave_sol','grisgris','ombre_sol','sommeil','cri'];
const SORT689N={timize:'le Timize fond sur lui',timize_feu:'le Timize en feu fond sur lui',ronces:'des ronces l’enserrent',tenebres:'les ténèbres l’avalent',peur:'la peur le saisit',
 boule_feu:'une boule de feu le frappe',feu_sol:'le feu jaillit sous ses pieds',lave:'une boule de lave le frappe',lave_sol:'la lave jaillit sous lui',grisgris:'le gris-gris le fige',
 ombre_sol:'une ombre sort du sol',sommeil:'une fumée l’endort',cri:'un cri le repousse'};
// coup → sort, pour chaque personnage des contes (poing : p1 p2 p3 up ; pied : k1 k2 k3 bal ret ka ; fort : p3, up, fin d'enchaînement)
const SORT689={
 kal:{p:'timize',fort:'timize_feu',k:'ronces',sup:['tenebres','peur'],ch:'timize_feu'},
 grandiab:{p:'boule_feu',fort:'boule_feu',k:'feu_sol',sup:['boule_feu','feu_sol'],ch:'boule_feu'},
 sitarane:{p:'grisgris',fort:'grisgris',k:'ombre_sol',sup:['sommeil','ombre_sol'],ch:'ombre_sol'},
 desbassyns:{p:'lave',fort:'lave',k:'lave_sol',sup:['cri','lave_sol'],ch:'lave'}};
const TX689={};
function tex689(k){if(TX689[k])return TX689[k];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
 const st={fumee:[[0,'rgba(8,4,14,.95)'],[.55,'rgba(14,6,24,.55)'],[1,'rgba(0,0,0,0)']],feu:[[0,'rgba(255,250,210,1)'],[.3,'rgba(255,170,40,.95)'],[.7,'rgba(220,50,10,.5)'],[1,'rgba(120,0,0,0)']],
  lave:[[0,'rgba(255,240,150,1)'],[.35,'rgba(255,110,20,1)'],[.75,'rgba(150,25,5,.9)'],[1,'rgba(40,10,5,0)']],oeil:[[0,'rgba(255,240,220,1)'],[.25,'rgba(255,40,20,1)'],[.6,'rgba(160,0,0,.5)'],[1,'rgba(60,0,0,0)']],
  sommeil:[[0,'rgba(225,240,215,.8)'],[.6,'rgba(170,200,160,.35)'],[1,'rgba(150,180,140,0)']],plume:[[0,'rgba(10,8,14,1)'],[.6,'rgba(20,14,28,.8)'],[1,'rgba(0,0,0,0)']],
  cri:[[0,'rgba(230,240,255,0)'],[.75,'rgba(220,235,255,.0)'],[.86,'rgba(230,240,255,.9)'],[1,'rgba(230,240,255,0)']]}[k]||[[0,'#fff'],[1,'rgba(255,255,255,0)']];
 const g=x.createRadialGradient(32,32,1,32,32,31);st.forEach(([o,co])=>g.addColorStop(o,co));x.fillStyle=g;x.fillRect(0,0,64,64);return TX689[k]=new THREE.CanvasTexture(c)}
function boite689(o){const b=new THREE.Box3();try{o.updateMatrixWorld(true);const os=[];o.traverse(x=>{if(x.isBone)os.push(x)});if(os.length){const v=new THREE.Vector3();os.forEach(x=>b.expandByPoint(x.getWorldPosition(v)))}else b.setFromObject(o)}catch(e){}
 if(b.isEmpty())b.setFromCenterAndSize(new THREE.Vector3(),new THREE.Vector3(.5,1.7,.5));if(b.max.y-b.min.y<.4)b.max.y=b.min.y+1.6;return b}
function main689(o){let h=null;try{o.traverse(x=>{if(!h&&x.isBone&&/RightHand$/.test(x.name))h=x})}catch(e){}if(h)return h.getWorldPosition(new THREE.Vector3());const b=boite689(o);return new THREE.Vector3((b.min.x+b.max.x)/2,b.min.y+(b.max.y-b.min.y)*.6,(b.min.z+b.max.z)/2)}
function anime689(dur,f,fin){const t0=performance.now();(function a(){const t=(performance.now()-t0)/1000*(window.LENT689||1);try{f(Math.min(t,dur),t/dur)}catch(e){}if(t<dur)requestAnimationFrame(a);else try{fin&&fin()}catch(e){}})()}
function sprite689(S,k,s,add){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:tex689(k),transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));m.scale.set(s,s,1);S.add(m);return m}
function vire689(S,L){L.forEach(m=>{S.remove(m);try{m.traverse(x=>{if(x.material)x.material.dispose();if(x.geometry&&!x.geometry.__part)x.geometry.dispose()})}catch(e){}})}
// l'oiseau noir : un corps, deux ailes qui battent, une queue
function oiseau689(feu){const g=new THREE.Group(),m=new THREE.MeshLambertMaterial({color:0x0c0a10,emissive:feu?0x5a1800:0x030205,side:THREE.DoubleSide});
 const c=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),m);c.scale.set(1,.8,1.9);g.add(c);const t=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),m);t.position.set(0,.04,.13);g.add(t);
 const bec=new THREE.Mesh(new THREE.ConeGeometry(.018,.07,6),new THREE.MeshLambertMaterial({color:0x2a2418}));bec.rotation.x=Math.PI/2;bec.position.set(0,.03,.2);g.add(bec);
 const aile=s=>{const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(.34*s,.02);sh.lineTo(.26*s,-.1);sh.lineTo(.1*s,-.12);sh.lineTo(0,-.06);const w=new THREE.Mesh(new THREE.ShapeGeometry(sh),m);w.rotation.x=-Math.PI/2;const p=new THREE.Group();p.add(w);p.position.set(.03*s,.02,.02);g.add(p);return p};
 const A=aile(1),B=aile(-1);const q=new THREE.Mesh(new THREE.ConeGeometry(.05,.16,4),m);q.rotation.x=-Math.PI/2;q.scale.set(1.4,.3,1);q.position.set(0,0,-.17);g.add(q);g.userData={A,B};g.scale.setScalar(2.1);return g}
function vol689(S,from,to,obj,dur,trail,fin){const P0=from.clone(),P2=to.clone(),P1=P0.clone().lerp(P2,.5).add(new THREE.Vector3(0,.22,0));S.add(obj);const T=[];
 anime689(dur,(t,u)=>{const v=1-u,p=P0.clone().multiplyScalar(v*v).add(P1.clone().multiplyScalar(2*v*u)).add(P2.clone().multiplyScalar(u*u));obj.position.copy(p);
  const d=P1.clone().sub(P0).multiplyScalar(2*v).add(P2.clone().sub(P1).multiplyScalar(2*u));obj.lookAt(p.clone().add(d));if(obj.userData.A){const a=Math.sin(t*38)*.9;obj.userData.A.rotation.z=a;obj.userData.B.rotation.z=-a}
  if(trail&&Math.random()<.8){const s=sprite689(S,trail,.18+Math.random()*.12,true);s.position.copy(p);T.push([s,performance.now()])}
  T.forEach(([s,t0])=>{const e=(performance.now()-t0)/1000;s.material.opacity=Math.max(0,1-e*3);s.position.y+=.004})},()=>{vire689(S,[obj]);setTimeout(()=>vire689(S,T.map(x=>x[0])),400);fin&&fin()})}
function eclats689(S,p,k,n,v,g){const L=[];for(let i=0;i<n;i++){const s=sprite689(S,k,.06+Math.random()*.07,k!=='plume');s.position.copy(p);s.userData.v=new THREE.Vector3((Math.random()-.5)*v,Math.random()*v*.8,(Math.random()-.5)*v);L.push(s)}
 anime689(1,(t,u)=>L.forEach(s=>{s.position.addScaledVector(s.userData.v,1/60);s.userData.v.y-=g/60;s.material.opacity=1-u}),()=>vire689(S,L))}
// des tiges qui sortent du sol autour de l'adversaire (ronces : épines ; ombre : lisses et noires)
function tiges689(S,b,epines,dur){const cx=(b.min.x+b.max.x)/2,cz=(b.min.z+b.max.z)/2,y0=b.min.y,h=b.max.y-b.min.y;const L=[];
 const m=new THREE.MeshLambertMaterial({color:epines?0x2c2a12:0x07050c,emissive:epines?0x060500:0x0a0414}),me=new THREE.MeshLambertMaterial({color:0x8a7a4a});
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2+Math.random()*.4,r=.3+Math.random()*.2,H=h*(.45+Math.random()*.45);const pts=[];for(let j=0;j<=6;j++){const u=j/6;pts.push(new THREE.Vector3(Math.cos(a)*r*(1-u*.75)+Math.sin(u*7+i)*.04,u*H,Math.sin(a)*r*(1-u*.75)+Math.cos(u*6+i)*.04))}
  const cu=new THREE.CatmullRomCurve3(pts),g=new THREE.Group();g.add(new THREE.Mesh(new THREE.TubeGeometry(cu,16,epines?.04:.05,6,false),m));
  if(epines)for(let j=1;j<14;j++){const u=j/14,p=cu.getPoint(u),e=new THREE.Mesh(new THREE.ConeGeometry(.022,.1,4),me);e.position.copy(p);e.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);g.add(e)}
  g.position.set(cx,y0,cz);g.scale.y=.01;S.add(g);L.push(g)}
 const fu=[];if(!epines)for(let i=0;i<10;i++){const s=sprite689(S,'fumee',.5+Math.random()*.4,false);s.position.set(cx+(Math.random()-.5)*.8,y0+.1,cz+(Math.random()-.5)*.8);fu.push(s)}
 anime689(dur,(t,u)=>{const k=Math.min(1,t/.22)*Math.min(1,(dur-t)/.3);L.forEach(g=>{g.scale.y=Math.max(.01,k);g.rotation.y=Math.sin(t*3)*.05});fu.forEach(s=>s.material.opacity=k*.7)},()=>vire689(S,L.concat(fu)))}
function nuage689(S,b,k,n,dur,haut){const cx=(b.min.x+b.max.x)/2,cz=(b.min.z+b.max.z)/2,h=b.max.y-b.min.y;const L=[];
 for(let i=0;i<n;i++){const s=sprite689(S,k,h*(.35+Math.random()*.35),false);s.userData={a:Math.random()*6.3,r:.15+Math.random()*.35,y:b.min.y+h*((haut?.55:.1)+Math.random()*(haut?.45:.85)),w:(Math.random()<.5?-1:1)*(1+Math.random())};s.material.opacity=0;L.push(s)}
 anime689(dur,(t,u)=>{const o=Math.min(1,t/.25)*Math.min(1,(dur-t)/.4);L.forEach(s=>{const d=s.userData;s.position.set(cx+Math.cos(d.a+t*d.w)*d.r,d.y+t*.08,cz+Math.sin(d.a+t*d.w)*d.r);s.material.opacity=o*(k==='fumee'?.88:.6)})},()=>vire689(S,L))}
function peur689(S,b,dur){const cx=(b.min.x+b.max.x)/2,cz=(b.min.z+b.max.z)/2,h=b.max.y-b.min.y;const y=b.max.y-h*.02;const E=[-1,1].map(s=>{const e=sprite689(S,'oeil',h*.2,true);e.position.set(cx+s*h*.11,y,cz-.35);return e});
 const F=sprite689(S,'fumee',h*.75,false);F.position.set(cx,y-.02,cz-.3);nuage689(S,b,'fumee',8,dur,true);
 anime689(dur,(t,u)=>{const o=Math.min(1,t/.2)*Math.min(1,(dur-t)/.3);E.forEach((e,i)=>{e.material.opacity=o*(.7+.3*Math.sin(t*14+i));e.scale.setScalar(h*.2*(1+.15*Math.sin(t*9)))});F.material.opacity=o*.8},()=>vire689(S,E.concat([F])))}
function fige689(o,dur){const L=[];try{o.traverse(x=>{if(x.isMesh&&x.material&&!Array.isArray(x.material)&&x.material.color){L.push([x.material,x.material.color.clone()]);x.material.color.lerp(new THREE.Color(.55,.58,.62),.75)}})}catch(e){}setTimeout(()=>L.forEach(([m,c])=>{try{m.color.copy(c)}catch(e){}}),dur*1000)}
function cri689(S,from,to,dur){const L=[];for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(.2,.025,6,24),new THREE.MeshBasicMaterial({color:0xe0ecff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));S.add(r);r.userData.d=i*.15;L.push(r)}
 const dir=to.clone().sub(from);anime689(dur,(t,u)=>L.forEach(r=>{const v=Math.max(0,Math.min(1,(t-r.userData.d)/(dur*.7)));r.position.copy(from).addScaledVector(dir,v);r.lookAt(to);r.scale.setScalar(1+v*2.6);r.material.opacity=(1-v)*.9}),()=>vire689(S,L))}
// lance un sort : S la scène, k le sort, src et dst les personnages (Object3D), fin() quand il touche
function sort689(S0,k,src,dst,fin){try{if(!S0||!dst)return;const b0=boite689(dst);
 // les scènes n'ont pas toutes la même unité (le duel du jeu compte ~150 unités pour un homme, l'atelier en mètres) : les sorts se
 // dessinent en mètres dans un groupe mis à l'échelle du personnage visé
 const U=Math.max(.01,(b0.max.y-b0.min.y)/1.6),S=new THREE.Group();S.scale.setScalar(U);S0.add(S);setTimeout(()=>{S0.remove(S)},3200/(window.LENT689||1));
 const b=new THREE.Box3(b0.min.clone().divideScalar(U),b0.max.clone().divideScalar(U)),h=b.max.y-b.min.y,c=new THREE.Vector3((b.min.x+b.max.x)/2,b.min.y+h*.62,(b.min.z+b.max.z)/2);
 const m=src?main689(src).divideScalar(U):c.clone().add(new THREE.Vector3(-1.2,0,0));
 const flam=d=>{if(typeof flammes688==='function'&&window.DUEL_EN&&DUEL_EN.D3&&DUEL_EN.D3.S===S0){const o=[DUEL_EN.D3.f.A,DUEL_EN.D3.f.B].find(x=>x&&x.g&&x.g.scene===dst);if(o)return flammes688(S0,o,d)}nuage689(S,b,'feu',22,d,false)};
 switch(k){
  case 'timize':vol689(S,m,c,oiseau689(false),.34,null,()=>{eclats689(S,c,'plume',16,2.2,3);fin&&fin()});break;
  case 'timize_feu':vol689(S,m,c,oiseau689(true),.38,'feu',()=>{eclats689(S,c,'feu',18,2.6,2);flam(1.1);fin&&fin()});break;
  case 'boule_feu':{const s=sprite689(S,'feu',.42,true);vol689(S,m,c,s,.32,'feu',()=>{eclats689(S,c,'feu',16,2.4,2);flam(1.0);fin&&fin()});break}
  case 'lave':{const s=sprite689(S,'lave',.36,false);vol689(S,m,c,s,.34,'lave',()=>{eclats689(S,c,'lave',20,2.6,6);flam(.9);fin&&fin()});break}
  case 'grisgris':{const g=new THREE.Group();const sac=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),new THREE.MeshLambertMaterial({color:0x9a1a14}));sac.scale.set(1,1.2,1);g.add(sac);const n=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.06,4),new THREE.MeshLambertMaterial({color:0x2a1a0a}));n.position.y=.07;g.add(n);
   vol689(S,m,c,g,.3,null,()=>{fige689(dst,.9);eclats689(S,c,'sommeil',10,1.2,0);fin&&fin()});break}
  case 'ronces':tiges689(S,b,true,1.1);fin&&setTimeout(fin,200);break;
  case 'ombre_sol':tiges689(S,b,false,1.1);fin&&setTimeout(fin,200);break;
  case 'feu_sol':flam(1.0);fin&&setTimeout(fin,150);break;
  case 'lave_sol':{const p=new THREE.Vector3(c.x,b.min.y+.05,c.z);eclats689(S,p,'lave',30,2.2,4);flam(1.0);fin&&setTimeout(fin,150);break}
  case 'tenebres':nuage689(S,b,'fumee',26,1.6,false);fin&&setTimeout(fin,250);break;
  case 'peur':peur689(S,b,1.5);fin&&setTimeout(fin,250);break;
  case 'sommeil':nuage689(S,b,'sommeil',16,1.6,true);fin&&setTimeout(fin,250);break;
  case 'cri':cri689(S,m,c,.6);fin&&setTimeout(fin,420);break}}catch(e){console.warn('sort689',e)}}
// --- dans le duel du jeu : chaque coup lancé (cmb379 est appelé au départ de tout coup) montre son sort
function sortCoup689(f,k){const S=SORT689[f&&f.k];if(!S)return null;if(/^S686_/.test(k))return S.sup;if(/^C686_/.test(k))return S.ch;if(/^(p3|up)$/.test(k))return S.fort;if(/^p\d?$|^var$/.test(k))return S.p;if(/^(k\d|bal|ret|ka)$/.test(k))return S.k;return null}
if(typeof cmb379==='function'){const c0=cmb379;cmb379=function(a,k){const r=c0.apply(this,arguments);try{const D=window.DUEL_EN;if(D&&D.D3&&D.D3.S&&a&&a.f){const s=sortCoup689(a.f,k);if(s){const moi=a===D.A,o=moi?D.D3.f.A:D.D3.f.B,v=moi?D.D3.f.B:D.D3.f.A;
  const L=Array.isArray(s)?s:[s];const at=Math.max(.05,Math.min(.35,(a.at||.3)*.45));L.forEach((x,i)=>setTimeout(()=>sort689(D.D3.S,x,o&&o.g&&o.g.scene,v&&v.g&&v.g.scene),(at+i*.35)*1000))}}}catch(e){}return r}}
// les pas des coups finaux et des enchaînements réglés dans l'atelier peuvent porter un sort comme effet
try{Object.assign(FX686,{timize:{kb:60},timize_feu:{kb:90,fx:'255,90,20'},ronces:{kb:20},tenebres:{kb:70,fx:'40,10,60'},peur:{kb:110},boule_feu:{kb:90,fx:'255,90,20'},feu_sol:{kb:60,fx:'255,90,20'},
 lave:{kb:90,fx:'255,110,20'},lave_sol:{kb:70,fx:'255,110,20'},grisgris:{kb:10},ombre_sol:{kb:40,fx:'40,10,60'},sommeil:{kb:30},cri:{kb:120}})}catch(e){}
if(typeof fin377pas==='function'){const p0=fin377pas;fin377pas=function(G,Wn,L){const si=G.si;const r=p0.apply(this,arguments);try{if(G.si!==si&&G.seq&&G.seq.p){const St=G.seq.p[si];const D=window.DUEL_EN&&DUEL_EN.D3;
  if(St&&D&&D.S&&D.f&&SORT689K.includes(St.fx686)){const vic=L===DUEL_EN.B?D.f.B:D.f.A,lan=vic===D.f.B?D.f.A:D.f.B;sort689(D.S,St.fx686,lan&&lan.g&&lan.g.scene,vic&&vic.g&&vic.g.scene)}}}catch(e){}return r}}
// --- les arts : la boxe thaï (« le muay-thaï n'est pas de la boxe thaï » : genoux, coudes, teep, middle kick), la boxe américaine
// (le full-contact : poings et pieds au-dessus de la ceinture), le karaté (mawashi, ura-mawashi, mae-geri), et la garde de l'escrime
// (l'ancienne attente « Pistol_Idle » tendait les deux bras vides devant lui : La Buse, Bonaparte et les autres escrimeurs)
try{Object.assign(MXSTY188,{
 muaythai:{idle:'Garde_Thai',p3:'Elbow_Punch',up:'Knee_Jabs_To_Uppercut',k1:'Kicking',k2:'Roundhouse_Kick',k3:'Mma_Kick',ka:'Flying_Knee_Punch_Combo',bal:'Leg_Sweep_1'},
 fullcontact:{idle:'Boxing',p2:'Cross_Punch',p3:'Punching_Bag_3',up:'Uppercut_Jab',k1:'Roundhouse_Kick',k2:'Mma_Kick',k3:'Inside_Crescent_Kick',ka:'Hurricane_Kick',bal:'Flip_Kick'},
 karate:{idle:'Karate634',p3:'Elbow_Punch',k1:'Roundhouse_Kick',k2:'Kicking',k3:'Inside_Crescent_Kick',ka:'Hurricane_Kick',bal:'Leg_Sweep_1'}});
 MXSTY188.escrime.idle='Garde_Escrime';/* v682 : l'entrée de la boxe thaï remplacée en entier avait perdu le Ram Muay (le salut avant la 1ʳᵉ manche) */MXSTY188.muaythai.ram='RamMuay634'}catch(e){}
try{const c=(typeof CHAMP277!=='undefined')&&CHAMP277.find(x=>x.k==='chboxe');const f=(c&&c.f)||(window.DUE&&DUE.F.chboxe);if(f){f.st='fullcontact';f.arme={n:'Gants de boxe',po:116,d:14};
 f.d='Des hauts de Saint-Denis aux titres mondiaux de boxe américaine, le full-contact : poings et pieds au-dessus de la ceinture, le crochet qui part court, le retourné sauté (image mythique d’un champion réel, sans nom).';if(window.DUE)DUE.F.chboxe=f}}catch(e){}
// La Buse en forban : le corps « pirate1720 » de son incarnation (avant : l'homme en chemise)
try{if(window.MOD3X&&MOD3X.labuse437){MOD3X.labuse437=Array.isArray(MOD3X.labuse437)?['pirate1720'].concat(MOD3X.labuse437.slice(1)):'pirate1720'}if(typeof MOD687!=='undefined')MOD687.labuse437='pirate1720';
 if(typeof LOOK687!=='undefined'&&LOOK687.labuse437)LOOK687.labuse437.par=[]}catch(e){}
// les tenues des champions, « un peu ressemblantes » (sans nom ni visage : la règle des champions réels du jeu)
//  Lucie, la karatéka : karatégi blanc (manches et pantalon longs), gants et ceinture rouges, comme en compétition (aka)
//  le Dragon du Port : gants noirs, chaîne dorée (le corps « moraingy » est torse nu en pagne : pas de short ni de maillot sans un autre corps)
try{if(typeof LOOK634!=='undefined'){LOOK634.chkarate=Object.assign(LOOK634.chkarate||{},{masq:[[[.5,.5,.5],[.95,.94,.9],2,'habit']]})}
 if(typeof LOOK687!=='undefined'){LOOK687.chkarate=Object.assign(LOOK687.chkarate||{},{par:[['gants',0xc01818],['ceinture',0xc01818]]});LOOK687.chthai=Object.assign(LOOK687.chthai||{},{par:[['gants',0x111111],['collier',0xd8b040]]})}}catch(e){}
// la ceinture (karatéka) : un anneau à la taille, noué devant, deux pans qui tombent
if(typeof signes687==='function'){const s0=signes687;signes687=function(scene,L){const r=s0.apply(this,arguments);try{const c=(L||[]).find(x=>x[0]==='ceinture');if(!c)return r;const os={};scene.traverse(b=>{if(b.isBone&&!os[b.name])os[b.name]=b});
 const Hi=os.Hips,Sp=os.Spine02||os.Spine;if(!Hi||!Sp)return r;scene.updateMatrixWorld(true);const a=Hi.getWorldPosition(new THREE.Vector3()),b=Sp.getWorldPosition(new THREE.Vector3());const u=Math.max(.05,a.distanceTo(b));
 const m=new THREE.MeshLambertMaterial({color:c[1]||0xc01818}),g=new THREE.Group();const t=new THREE.Mesh(new THREE.TorusGeometry(u*1.45,u*.09,6,28),m);t.rotation.x=Math.PI/2;t.scale.set(1,.72,1);g.add(t);
 [-1,1].forEach(s=>{const p=new THREE.Mesh(new THREE.BoxGeometry(u*.14,u*.9,u*.03),m);p.position.set(s*u*.14,-u*.45,u*1.05);p.rotation.z=s*.12;g.add(p)});
 g.position.copy(a.clone().lerp(b,.55));scene.add(g);g.updateMatrixWorld(true);Hi.attach(g);g.name='sig687'}catch(e){console.warn('ceinture689',e)}return r}}
