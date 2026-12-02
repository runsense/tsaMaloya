// ===== p498 : 1709, l'élection d'un chef des Hauts — de la carte à l'incarnation.
// 🗣 Les récits recueillis au XIXᵉ siècle (et l'archive « Le marronnage à Bourbon ») disent que les marrons des Hauts élisaient
// leurs chefs, et que les chefs élisaient un grand roi. 🎮 Cette assemblée de 1709, ses deux prétendants, le vote par les galets
// et la corne sont une mise en scène : aucun document ne raconte cette nuit-là.
// La séquence (une quinzaine de secondes, « Passer » toujours possible) :
// 1. l'île, les côtes froides des habitations, les Hauts dans la brume — la caméra plonge dans le cirque de Mafate, l'altitude défile ;
// 2. les sentiers secrets s'allument et des groupes convergent vers un piton (fugitifs de Saint-Paul, éclaireurs des Plaines…) ;
// 3. le cercle du conseil autour du feu : une trentaine de marrons ; on choisit son prétendant (le pisteur agile ou le meneur robuste) ;
// 4. le vote : chacun pose un galet devant l'un des deux ; le tas grandit ; braises et halo sur l'élu ;
// 5. un ancien lui remet la sagaie et la corne ; l'assemblée lève le poing ; la corne sonne, une onde balaie le cirque —
//    et l'on passe sans écran noir à l'incarnation : « Rassembler les éclaireurs et sécuriser l'accès au piton ». =====
const EL498={on:0};
try{INC287.election1709={n:'L’élection du chef des Hauts',sous:'Mafate, 1709 — la nuit du conseil',fin:{f:'epo',k:'mafate'},ch:[
 {t:'Le chef élu',an:'1709',heros:{n:'Le chef élu',m:'p1a_chasseur'},comp:[{n:'un éclaireur',m:'jeune_pagne'},{n:'une éclaireuse',m:'femme_sagaie'}],
  obj:'Rassembler les éclaireurs et sécuriser l’accès au piton',b0:0,b1:2,chas:3,faux:7,
  route:[[55.425,-21.065],[55.412,-21.058],[55.4092,-21.0552]],
  intro:'La corne a sonné. Les éclaireurs sont postés sur les sentiers ; il faut les rassembler avant le jour et tenir le seul passage qui monte au piton.',
  finT:'Au lever du jour, les sentiers sont gardés, les guetteurs en place. Le camp dort derrière vous.',
  v:'🗣 Élections de chefs et d’un grand roi : rapportées par les récits recueillis au XIXᵉ s. et l’archive « Le marronnage à Bourbon ». 🎮 Cette assemblée, ses personnages et le vote par les galets sont inventés.'}]}}catch(e){}
function election498(){if(EL498.on||typeof cineJouer!=='function'||typeof scene==='undefined'||!scene)return;EL498.on=1;
 const T=THREE,[px,pz]=xz(55.425,-21.065),py=alt(px,pz)*VX,M=c=>new T.MeshLambertMaterial({color:c});let hm=py;for(let a=0;a<6.28;a+=.5)hm=Math.max(hm,alt(px+Math.cos(a)*.3,pz+Math.sin(a)*.3)*VX);const G=new T.Group();G.position.set(px,hm+.01,pz);scene.add(G);EL498.G=G;
 const H=.05,R0=.24,MX=[];// échelle de maquette : un personnage fait 0,05 (lisible sur la carte)
 // la nuit : un voile bleuté de lune, le feu comme point chaud
 const voile=document.createElement('div');voile.style.cssText='position:fixed;inset:0;z-index:40;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(255,150,60,.10),rgba(20,40,90,.45) 60%,rgba(5,10,30,.62));mix-blend-mode:multiply;opacity:0;transition:opacity 2.5s';document.body.appendChild(voile);
 const feu=new T.PointLight(0xff9a40,2.2,1.4);feu.position.set(0,.05,0);G.add(feu);const flam=[];for(let i=0;i<5;i++){const f=new T.Mesh(new T.ConeGeometry(.018,.07,6),new T.MeshBasicMaterial({color:i%2?0xffc050:0xff7020,transparent:true,opacity:.85}));f.position.set((Math.random()-.5)*.02,.035,(Math.random()-.5)*.02);G.add(f);flam.push(f)}
 for(let i=0;i<7;i++){const p=new T.Mesh(new T.DodecahedronGeometry(.012,0),M(0x3a3632));const a=i/7*6.28;p.position.set(Math.cos(a)*.03,.006,Math.sin(a)*.03);G.add(p)}
 // le plateau de basalte et les parois
 {const d=new T.Mesh(new T.CylinderGeometry(R0+.12,R0+.3,.5,24),M(0x4a4640));d.position.y=-.25;G.add(d);for(let i=0;i<9;i++){const a=i/9*6.28+.3,w=new T.Mesh(new T.DodecahedronGeometry(.06+Math.random()*.05,0),M(0x3c3a36));w.scale.y=1.8;w.position.set(Math.cos(a)*(R0+.2),.05,Math.sin(a)*(R0+.2));G.add(w)}}
 // l'assemblée : quelques vrais personnages, et des silhouettes autour
 const MODS=['jeune_pagne','femme_travail','vieux','femme_sagaie','vieille','homme_chemise','p1a_chasseur','femme_drapee'];const GENS=[];
 for(let i=0;i<30;i++){const a=i/30*6.28,r=R0*(i%2?1:.86),o={a,r,g:new T.Group()};o.g.position.set(Math.cos(a)*r,0,Math.sin(a)*r);o.g.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a));G.add(o.g);GENS.push(o);
  const sil=new T.Group();const b=new T.Mesh(new T.CylinderGeometry(.008,.012,.034,6),M(0x2a2018));b.position.y=.017;sil.add(b);const t=new T.Mesh(new T.SphereGeometry(.0075,6,5),M(0x2a1a12));t.position.y=.041;sil.add(t);o.g.add(sil);o.sil=sil;
  if(i%3===0&&typeof p3Charge==='function'){const m=MODS[(i/3)%MODS.length|0];p3Charge(m).then(()=>p3Instance(m)).then(X=>{if(!EL498.G)return;const r=X.g.scene;r.scale.setScalar(H/1.75);o.g.add(r);sil.visible=false;o.X=X;const c=X.g.animations.find(c=>c.name==='repos_debout');if(c)X.mx.clipAction(c).play();MX.push(X.mx)}).catch(()=>{})}}
 // les deux prétendants, au centre
 const PRET=[{n:'le pisteur agile',m:'jeune_pagne',x:-.07},{n:'le meneur robuste',m:'p1a_chasseur',x:.07}];PRET.forEach(p=>{p.g=new T.Group();p.g.position.set(p.x,0,.06);G.add(p.g);if(typeof p3Charge==='function')p3Charge(p.m).then(()=>p3Instance(p.m)).then(X=>{if(!EL498.G)return;const r=X.g.scene;r.scale.setScalar(H*1.05/1.75);p.g.add(r);p.X=X;MX.push(X.mx);const c=X.g.animations.find(c=>c.name==='repos_debout');if(c)X.mx.clipAction(c).play()}).catch(()=>{})});
 // les sentiers secrets : des traits de lumière qui convergent, et des groupes qui marchent dessus
 const SENT=[['Fugitifs de Saint-Paul',55.36,-21.0],['Éclaireurs des Plaines',55.5,-21.12],['Ceux de la Rivière des Galets',55.38,-20.98],['Gens du Bras de Cilaos',55.44,-21.12]].map(([n,lo,la])=>{const [x,z]=xz(lo,la);const pts=[];for(let k=0;k<=24;k++){const u=k/24,X=x+(px-x)*u+Math.sin(u*6+lo)*.4*(1-u),Z=z+(pz-z)*u+Math.cos(u*5+la)*.4*(1-u);pts.push(new T.Vector3(X-px,alt(X,Z)*VX-py+.02,Z-pz))}
  const ln=new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:0xffd27a,transparent:true,opacity:0}));G.add(ln);const grp=new T.Group();for(let q=0;q<4;q++){const s=new T.Mesh(new T.SphereGeometry(.012,6,5),new T.MeshBasicMaterial({color:0xffe0a0}));s.position.set(q*.03,0,0);grp.add(s)}grp.visible=false;G.add(grp);
  const cv=document.createElement('canvas');cv.width=512;cv.height=96;const x2=cv.getContext('2d');x2.font='bold 40px Georgia,serif';x2.fillStyle='rgba(20,14,8,.75)';x2.fillRect(0,10,512,76);x2.fillStyle='#ffe0a0';x2.textAlign='center';x2.fillText(n,256,62);const lab=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),transparent:true,opacity:0,depthTest:false}));lab.scale.set(1.6,.3,1);lab.position.copy(pts[4]).add(new T.Vector3(0,.25,0));G.add(lab);return {ln,grp,pts,lab}});
 // les galets du vote, la corne et l'onde
 const TAS=[[],[]];const gal=new T.DodecahedronGeometry(.006,0);
 const onde=new T.Mesh(new T.RingGeometry(.9,1,64).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xffe6b0,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}));onde.position.y=.3;G.add(onde);
 const halo=new T.Mesh(new T.RingGeometry(.02,.035,24).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xffd060,transparent:true,opacity:0}));halo.position.y=.002;G.add(halo);
 const braises=[];for(let i=0;i<40;i++){const b=new T.Mesh(new T.SphereGeometry(.002,4,3),new T.MeshBasicMaterial({color:0xffa040,transparent:true,opacity:0}));G.add(b);braises.push({b,v:.02+Math.random()*.04,ph:Math.random()*6})}
 // le son : vent, tambour lent, puis la corne et son écho dans le cirque
 let sons=null;try{if(SND&&SND.ctx&&SND.on){const C=SND.ctx,out=C.createGain();out.gain.value=.0;out.connect(SND.out||C.destination);out.gain.linearRampToValueAtTime(.5,C.currentTime+2);
  const n=C.createBuffer(1,C.sampleRate*2,C.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const w=C.createBufferSource();w.buffer=n;w.loop=true;const lp=C.createBiquadFilter();lp.type='bandpass';lp.frequency.value=500;lp.Q.value=.7;const wg=C.createGain();wg.gain.value=.12;w.connect(lp);lp.connect(wg);wg.connect(out);w.start();
  const tambour=(t,f)=>{const o=C.createOscillator(),g=C.createGain();o.frequency.setValueAtTime(f||70,t);o.frequency.exponentialRampToValueAtTime(40,t+.3);g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.001,t+.45);o.connect(g);g.connect(out);o.start(t);o.stop(t+.5)};
  sons={C,out,w,tambour,id:null}}}catch(e){}
 const corne=()=>{try{if(!sons)return;const C=sons.C,t=C.currentTime,o=C.createOscillator(),o2=C.createOscillator(),f=C.createBiquadFilter(),g=C.createGain(),dl=C.createDelay(1.5),fb=C.createGain();o.type='sawtooth';o2.type='sawtooth';o.frequency.value=98;o2.frequency.value=98.6;f.type='lowpass';f.frequency.value=480;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.35,t+.5);g.gain.setValueAtTime(.35,t+2.2);g.gain.linearRampToValueAtTime(0,t+3);o.connect(f);o2.connect(f);f.connect(g);g.connect(sons.out);g.connect(dl);dl.delayTime.value=.55;fb.gain.value=.45;dl.connect(fb);fb.connect(dl);fb.connect(sons.out);o.start(t);o2.start(t);o.stop(t+3.1);o2.stop(t+3.1)}catch(e){}};
 // le fil d'Ariane : l'année et l'altitude
 const fil=document.createElement('div');fil.style.cssText='position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:9500;color:#f2ead6;font:600 15px Georgia,serif;text-shadow:0 2px 6px #000;letter-spacing:.06em;pointer-events:none;text-align:center';document.body.appendChild(fil);
 let choix=1;const altP=Math.round(alt(px,pz)),t00=performance.now();const tk=()=>{if(!EL498.G)return;requestAnimationFrame(tk);const t=(performance.now()-t00)/1000;flam.forEach((f,i)=>{f.scale.y=.8+.4*Math.sin(t*12+i*2);f.rotation.y=t*3+i});feu.intensity=2+Math.sin(t*17)*.3;MX.forEach(m=>m.update(.016));
  braises.forEach(q=>{q.b.position.set(Math.sin(q.ph+t)*.02,((t*q.v+q.ph)%1)*.15,Math.cos(q.ph*2+t)*.02)})};tk();
 const W=PRET.map(()=>0);
 const shots=[
  {cam:[32,29,78,az,.55],d:2600,txt:'<b>1709</b> — Bourbon. Sur la côte, les habitations. Dans les Hauts, la brume.',init:()=>{voile.style.opacity=.55}},
  {cam:[px,pz,2.4,.6,1.02],camY:py,d:3200,txt:'Le cirque de Mafate, à la nuit tombée.',f:(U,k)=>{fil.innerHTML='1709 · '+Math.round(altP*Math.min(1,k*1.2))+' m — rempart inaccessible';voile.style.opacity=.75}},
  {cam:[px,pz,5.5,1.3,.88],camY:py,d:3600,txt:'Par les sentiers secrets, ils viennent de partout.',f:(U,k)=>{SENT.forEach((s,i)=>{s.ln.material.opacity=Math.min(.9,k*2)*(.6+.4*Math.sin(k*20+i));s.lab.material.opacity=Math.min(1,k*2)*(k<.85?1:(1-k)/.15);s.grp.visible=true;const u=Math.min(.999,k*1.05),j=Math.floor(u*24),f=u*24-j,a=s.pts[j],b=s.pts[Math.min(24,j+1)];s.grp.position.lerpVectors(a,b,f)})}},
  {cam:[px,pz,1.15,2.4,1.12],camY:py+.02,d:4200,txt:'Le cercle du conseil. Deux prétendants devant le feu.',init:()=>{SENT.forEach(s=>{s.ln.material.opacity=.15;s.lab.material.opacity=0;s.grp.visible=false});
    if(sons){let n=0;sons.id=setInterval(()=>{try{sons.tambour(sons.C.currentTime,n++%4?60:75)}catch(e){}},900)}
    const c=document.createElement('div');c.id='ch498';c.style.cssText='position:fixed;left:50%;bottom:120px;transform:translateX(-50%);z-index:9600;background:#1d1a16ee;border:1px solid #e8be5a;border-radius:12px;padding:10px 14px;color:#f2ead6;font:14px system-ui;text-align:center';
    c.innerHTML='<div style="margin-bottom:6px">Qui portera la corne ? <small style="opacity:.7">(vous l’incarnerez)</small></div><button class="bt" data-p="0">Le pisteur agile</button> <button class="bt sec" data-p="1">Le meneur robuste</button>';document.body.appendChild(c);c.querySelectorAll('button').forEach(b=>b.onclick=()=>{choix=+b.dataset.p;c.remove()});setTimeout(()=>c.remove(),4300)}},
  {cam:[px,pz,.8,2.9,1.18],camY:py+.03,d:4200,txt:'Chacun s’avance et pose un galet devant celui qu’il choisit.',f:(U,k)=>{const n=Math.floor(k*30);while(TAS[0].length+TAS[1].length<n){const i=(TAS[0].length+TAS[1].length)%5===4?1-choix:choix,g=new T.Mesh(gal,M(0x1e1c1a)),L=TAS[i];g.position.set(PRET[i].x+(Math.random()-.5)*.025,.003+Math.floor(L.length/6)*.007,.105+(Math.random()-.5)*.02);G.add(g);L.push(g);try{if(sons)sons.tambour(sons.C.currentTime,180)}catch(e){}}
    if(k>.9){halo.position.x=PRET[choix].x;halo.position.z=.06;halo.material.opacity=Math.min(.8,(k-.9)*8);braises.forEach(q=>{q.b.material.opacity=.9;q.b.position.x+=PRET[choix].x*0})}}},
  {cam:[px,pz,.55,3.3,1.25],camY:py+.03,d:3000,txt:'Un ancien lui remet la sagaie et la corne de bœuf. L’assemblée lève le poing.',init:()=>{GENS.forEach(o=>{o.g.position.multiplyScalar(.97);if(o.X){const c=o.X.g.animations.find(c=>/victoire|commandeur|salut/.test(c.name));if(c){o.X.mx.stopAllAction();o.X.mx.clipAction(c).play()}}});const P=PRET[choix];if(P.X){const c=P.X.g.animations.find(c=>/victoire|commandeur/.test(c.name));if(c){P.X.mx.stopAllAction();P.X.mx.clipAction(c).play()}}}},
  {cam:[px,pz,7,3.8,.72],camY:py,d:3600,txt:'La corne sonne. L’écho court dans tout le cirque.',init:()=>{corne();if(sons&&sons.id)clearInterval(sons.id)},f:(U,k)=>{onde.scale.setScalar(.05+k*9);onde.material.opacity=.55*(1-k)}}];
 const fin=()=>{try{fil.remove();voile.style.opacity=0;setTimeout(()=>voile.remove(),2600);if(sons){if(sons.id)clearInterval(sons.id);sons.out.gain.linearRampToValueAtTime(0,sons.C.currentTime+2);setTimeout(()=>{try{sons.w.stop()}catch(e){}},2500)}}catch(e){}
  setTimeout(()=>{try{scene.remove(G)}catch(e){}EL498.G=null;EL498.on=0},1500);
  // sans écran noir : l'incarnation du chef élu
  try{const E=INC287.election1709.ch[0];E.heros={n:choix?'Le meneur robuste':'Le pisteur agile',m:PRET[choix].m};incOuvrir287('election1709',0)}catch(e){console.warn('p498',e)}};
 cineJouer(shots,fin)}
// au bon moment : histoire marronne, l'année 1709, rien d'autre à l'écran
setInterval(()=>{try{if(typeof S==='undefined'||!S||S.voieC||S.el498||(S.year||0)<1709||(S.year||0)>1712)return;if(typeof CINE!=='undefined'&&CINE)return;if(typeof INC!=='undefined'&&INC)return;const m=document.getElementById('modal');if(m&&!m.hidden)return;if($('ecran')&&!$('ecran').hidden)return;S.el498=1;election498()}catch(e){}},1500);
try{Object.assign(window.TR363=window.TR363||{},{"L’élection du chef des Hauts":"The election of the chief of the Heights","Le pisteur agile":"The nimble tracker","Le meneur robuste":"The sturdy leader"})}catch(e){}
// v511 : « Finir la saison ? » ne surgit plus par-dessus un petit jeu ou son écran d'accueil (la touche Entrée du jeu passait au jeu de la carte)
{const s1=suite;suite=function(){try{if(document.getElementById('pjIntro')||window.BTUON||(typeof INC!=='undefined'&&INC)||(typeof CINE!=='undefined'&&CINE))return}catch(e){}return s1.apply(this,arguments)}}
