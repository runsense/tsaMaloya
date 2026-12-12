// ===== p661 : l'abordage habillé « à la God of War » (brief de l'auteur, 12/12) =====
// · Caméra à l'épaule, plus près et plus bas (p437) ; pont mouillé qui luit, flaques.
// · En haut à gauche, une planche de bois rivetée de fer : la vie (une traînée blanche montre ce qu'on vient de perdre) ; dessous, la
//   jauge de colère, une chaîne qui rougeoie : elle monte à chaque coup donné ou reçu ; pleine, R libère « la colère des fers »
//   (six secondes, chaque coup porte double).
// · Les coups qui viennent de hors de l'écran : un arc rouge sur le bord, du côté du marin qui frappe.
// · La chaîne (F ou 0) laisse une traînée de braises.
// · Un marin à bout de forces, près du bastingage : E, et il passe par-dessus bord (arrêt sur image, gerbe d'eau).
// · Le navire pris : bandes noires, l'équipage restant hisse le pavillon blanc ; une chaloupe de flibustiers approche. 🎮 scène imaginée.
const AB661={};
(function(){const st=document.createElement('style');st.textContent=`
#hud661{position:absolute;left:16px;top:54px;z-index:6;display:flex;flex-direction:column;gap:7px;pointer-events:none;font:12px Georgia,serif;color:#f2e6c8;text-shadow:0 1px 3px #000}
#hud661 .pl{position:relative;width:240px;height:20px;border-radius:3px;background:repeating-linear-gradient(90deg,rgba(0,0,0,.12) 0 1px,transparent 1px 38px),linear-gradient(#7a5632,#4a3018);border:2px solid #2a1a0c;box-shadow:inset 0 1px 0 rgba(255,220,170,.25),0 2px 6px rgba(0,0,0,.6)}
#hud661 .pl::before,#hud661 .pl::after{content:"";position:absolute;top:50%;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#d8d8d8,#3a3a3a);box-shadow:0 1px 1px #000}
#hud661 .pl::before{left:4px}#hud661 .pl::after{right:4px}
#hud661 .pl b,#hud661 .pl i{position:absolute;left:16px;top:4px;bottom:4px;border-radius:2px;max-width:calc(100% - 32px)}#hud661 .pl b{background:rgba(255,240,220,.75);transition:width .9s ease-in .25s}#hud661 .pl i{background:linear-gradient(#e0583e,#8a1e14);transition:width .15s}
#hud661 .fu{position:relative;width:240px;height:12px;border-radius:6px;background:repeating-linear-gradient(90deg,#3a3a3e 0 9px,#1a1a1c 9px 12px);border:1.5px solid #111;overflow:hidden}
#hud661 .fu i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#8a2a10,#f08a30,#ffd27a);box-shadow:0 0 10px #f08a30;transition:width .2s}
#hud661 .fu.plein{animation:fu661 .7s ease-in-out infinite alternate}@keyframes fu661{to{box-shadow:0 0 14px 3px rgba(255,150,50,.85)}}
#hud661 .ra{color:#ffb060;font-weight:700}
#arc661 i{position:absolute;width:74px;height:74px;margin:-37px 0 0 -37px;border-radius:50%;border-top:5px solid #e8321e;filter:drop-shadow(0 0 6px rgba(232,50,30,.9));animation:arc661 .3s ease-in-out infinite alternate}@keyframes arc661{to{opacity:.55}}
#abo437 .bd661{position:absolute;left:0;right:0;height:0;background:#000;z-index:8;transition:height .8s;pointer-events:none}#abo437 .bd661.h{top:0}#abo437 .bd661.b{bottom:0}#abo437.cine661 .bd661{height:12%}
#abo437 .leg661{position:absolute;left:50%;bottom:14%;transform:translateX(-50%);z-index:9;text-align:center;color:#f2ead6;font:italic 17px Georgia,serif;text-shadow:0 2px 8px #000;opacity:0;transition:opacity 1s;pointer-events:none;width:min(720px,90vw)}#abo437 .leg661.on{opacity:1}
#abo437.rage661 canvas{filter:sepia(.35) saturate(1.5) hue-rotate(-12deg)}`;document.head.appendChild(st)})();
function hud661(el){let d=el.querySelector('#hud661');if(!d){d=document.createElement('div');d.id='hud661';d.innerHTML='<div class="pl"><b></b><i></i></div><div class="fu"><i></i></div><small class="lg">Colère des fers</small>';el.appendChild(d);
 const a=document.createElement('div');a.id='arc661';a.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:7';el.appendChild(a)}return d}
function braise661(){const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'rgba(255,240,200,1)');r.addColorStop(.35,'rgba(255,150,50,.8)');r.addColorStop(1,'rgba(255,80,20,0)');g.fillStyle=r;g.fillRect(0,0,32,32);return new THREE.CanvasTexture(c)}
function abo661(){const A=window.__ABO,el=document.getElementById('abo437');if(!A||!el){AB661.on=null;return}const G=A.G,H=A.H,cam=A.cam,S3=A.S3,nav=A.nav,now=performance.now();
 if(AB661.on!==el){AB661.on=el;AB661.pv0=H.pv;AB661.pvE=new Map();AB661.fu=0;AB661.rage=0;AB661.tr=[];AB661.ch=0;AB661.cine=0;AB661.jet=[];
  // le pont mouillé : bois sombre qui luit, quelques flaques
  nav.children.forEach(m=>{if(m.isMesh&&m.userData.sol437&&m.geometry.parameters&&m.geometry.parameters.width>=30&&m.geometry.parameters.height<.5){m.material=new THREE.MeshPhongMaterial({color:0x76543a,specular:0x262c32,shininess:28})}});
  for(let i=0;i<7;i++){const f=new THREE.Mesh(new THREE.CircleGeometry(.5+Math.random()*.7,20),new THREE.MeshPhongMaterial({color:0x3a2a1c,specular:0x7a8898,shininess:140,transparent:true,opacity:.28,depthWrite:false}));f.rotation.x=-Math.PI/2;f.scale.set(1.6,1,1);f.position.set(-12+Math.random()*24,.16,-3+Math.random()*6);nav.add(f)}
  // la traînée de braises de la chaîne
  const N=24,geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3));geo.setDrawRange(0,0);
  AB661.pts=new THREE.Points(geo,new THREE.PointsMaterial({size:.32,map:braise661(),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,color:0xffb060}));AB661.pts.frustumCulled=false;S3.add(AB661.pts)}
 const d=hud661(el);
 // la vie, et ce qu'on vient de perdre
 const pv=Math.max(0,H.pv)/100;d.querySelector('.pl i').style.width='calc((100% - 32px)*'+pv.toFixed(3)+')';d.querySelector('.pl b').style.width='calc((100% - 32px)*'+pv.toFixed(3)+')';
 // la colère : coups donnés et reçus
 if(H.pv<AB661.pv0)AB661.fu+=(AB661.pv0-H.pv)/45;AB661.pv0=H.pv;
 A.ENN.forEach(o=>{const p=AB661.pvE.get(o);if(p!=null&&o.pv<p){const dd=p-o.pv;AB661.fu+=dd/70;if(AB661.rage>now&&!o.mort){o.pv-=dd;if(o.pv<=0&&!o.mort){o.mort=1;jo661(o,'chute_mort')}}}AB661.pvE.set(o,o.pv)});
 AB661.fu=Math.min(1,AB661.fu);const fu=d.querySelector('.fu');fu.querySelector('i').style.width=(AB661.rage>now?((AB661.rage-now)/6000*100):AB661.fu*100)+'%';fu.classList.toggle('plein',AB661.fu>=1&&AB661.rage<now);
 const cf=(window.__ABO&&window.__ABO.mode&&window.__ABO.mode!=='captif')?['La furie de l’abordage !','R : la furie de l’abordage','Furie de l’abordage']:['La colère des fers !','R : la colère des fers','Colère des fers'];/* v666 : un corsaire ou un pirate n'a pas de fers */d.querySelector('.lg').innerHTML=AB661.rage>now?'<span class="ra">'+cf[0]+'</span>':AB661.fu>=1?'<span class="ra">'+cf[1]+'</span>':cf[2];el.classList.toggle('rage661',AB661.rage>now);
 // les arcs rouges : un marin qui frappe hors de l'écran
 const ar=el.querySelector('#arc661'),W=innerWidth,Hh=innerHeight;let n=0;
 A.ENN.forEach(o=>{if(o.mort||!(o.prep>0))return;const v=new THREE.Vector3(o.x,nav.position.y+1.2,o.z).project(cam),der=v.z>1;let x=v.x,y=v.y;if(der){x=-x;y=-y}if(!der&&Math.abs(x)<.92&&Math.abs(y)<.92)return;
  const a=Math.atan2(-y,x),i=ar.children[n]||ar.appendChild(document.createElement('i'));n++;i.style.display='';i.style.left=(W/2+Math.cos(a)*(W/2-46))+'px';i.style.top=(Hh/2+Math.sin(a)*(Hh/2-46))+'px';i.style.transform='rotate('+(a+Math.PI/2)+'rad)'});
 for(let k=n;k<ar.children.length;k++)ar.children[k].style.display='none';
 // la traînée de la chaîne
 if(AB661.ch>now&&H.root){if(!AB661.main){H.root.traverse(b=>{if(b.isBone&&/RightHand$/.test(b.name))AB661.main=b})}const m=AB661.main;if(m){const p=new THREE.Vector3();m.getWorldPosition(p);AB661.tr.unshift([p.x,p.y,p.z]);AB661.tr.length=Math.min(AB661.tr.length,24)}}else if(AB661.tr.length)AB661.tr.pop();
 {const g=AB661.pts.geometry,P=g.attributes.position;AB661.tr.forEach((q,i)=>P.setXYZ(i,q[0],q[1],q[2]));P.needsUpdate=true;g.setDrawRange(0,AB661.tr.length);AB661.pts.material.opacity=AB661.tr.length?.95:0}
 // par-dessus bord
 const cib=G.fini?null:A.ENN.find(o=>!o.mort&&o.pv<=Math.max(1.2,(o.pv0||3)*.4)/* les marins n'ont que 3 points : au dernier coup */&&Math.abs(o.z)>2.3&&Math.hypot(o.x-H.x,o.z-H.z)<1.9);AB661.cib=cib;
 if(cib&&now-(AB661.inv||0)>600){AB661.inv=now;try{invite432(['E'],'Par-dessus bord !',600)}catch(e){}}
 AB661.jet=AB661.jet.filter(J=>{const u=Math.min(1,(now-J.t0)/1100),o=J.o;o.z=J.z0+(J.s*6.8-J.z0)*u;o.x=J.x0+(Math.random()-.5)*.02;o.yj=Math.sin(Math.PI*Math.min(1,u*1.4))*1.6-u*u*3.2;
  if(u>=1){if(o.root)o.root.visible=false;const sp=new THREE.Mesh(new THREE.RingGeometry(.3,.5,24),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.9,side:THREE.DoubleSide}));sp.rotation.x=-Math.PI/2;sp.position.set(o.x,-.85,o.z);S3.add(sp);const t1=performance.now();(function g(){const w=(performance.now()-t1)/900;if(w>=1){S3.remove(sp);return}sp.scale.setScalar(1+w*5);sp.material.opacity=.9*(1-w);requestAnimationFrame(g)})();return false}return true});
 // le navire est à vous : pavillon blanc, flibustiers
 if(G.ph==='barre'&&!AB661.cine){AB661.cine=now;cine661(el,A)}
 if(AB661.drap){const u=Math.min(1,(now-AB661.cine)/2800),D=AB661.drap;D.position.y=1.6+u*(14-1.6);const P=D.geometry.attributes.position;for(let i=0;i<P.count;i++){const x=D.userData.p0[i*3];P.setZ(i,Math.sin(x*3-now/160)*.12*(x+.6))}P.needsUpdate=true;
  if(AB661.flib){const w=Math.min(1,(now-AB661.cine)/7000);AB661.flib.position.set(-70+w*48,-1+Math.sin(now/600)*.15,46-w*30);AB661.flib.rotation.z=Math.sin(now/700)*.04}}}
function jo661(o,c){try{const a=(o.anim||[]).find(x=>x.name===c);if(a&&o.mx){o.mx.stopAllAction();const ac=o.mx.clipAction(a);ac.setLoop(THREE.LoopOnce);ac.clampWhenFinished=true;ac.reset().play();o.clip=c}}catch(e){}}
function cine661(el,A){const nav=A.nav,S3=A.S3;el.classList.add('cine661');['h','b'].forEach(k=>{const b=document.createElement('div');b.className='bd661 '+k;el.appendChild(b)});
 const lg=document.createElement('div');lg.className='leg661';lg.textContent=(A.mode==='corsaire')?'L’équipage amène son pavillon. Le navire corsaire se range bord à bord.':'Ce qui reste de l’équipage hisse le pavillon blanc. Au large, une chaloupe de flibustiers approche.';el.appendChild(lg);setTimeout(()=>lg.classList.add('on'),700);
 // le pavillon blanc, qui monte le long du grand mât
 const g=new THREE.PlaneGeometry(1.4,.9,10,4);g.translate(.7,0,0);const D=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:0xf4f0e4,side:THREE.DoubleSide}));D.userData.p0=Float32Array.from(g.attributes.position.array);D.rotation.y=Math.PI/2;D.position.set(-5.8,1.6,0);nav.add(D);AB661.drap=D;
 // la chaloupe des flibustiers : coque, mât, voile, pavillon noir
 const F=new THREE.Group(),m=c=>new THREE.MeshLambertMaterial({color:c});const co=new THREE.Mesh(new THREE.BoxGeometry(7,1.1,2.2),m(0x3a2614));co.position.y=.3;F.add(co);const ma=new THREE.Mesh(new THREE.CylinderGeometry(.09,.12,6,6),m(0x4a3018));ma.position.y=3.6;F.add(ma);
 const vo=new THREE.Mesh(new THREE.PlaneGeometry(3,3.4),new THREE.MeshLambertMaterial({color:0xd8ccb0,side:THREE.DoubleSide}));vo.position.set(.2,3.6,0);vo.rotation.y=Math.PI/2;F.add(vo);const pn=new THREE.Mesh(new THREE.PlaneGeometry(1,.6),new THREE.MeshLambertMaterial({color:0x111111,side:THREE.DoubleSide}));pn.position.set(.5,6.4,0);pn.rotation.y=Math.PI/2;F.add(pn);
 F.rotation.y=-.5;S3.add(F);AB661.flib=F;
 setTimeout(()=>{el.classList.remove('cine661');lg.classList.remove('on');setTimeout(()=>{[...el.querySelectorAll('.bd661,.leg661')].forEach(x=>x.remove())},900)},6500)}
addEventListener('keydown',e=>{try{const el=document.getElementById('abo437'),A=window.__ABO;if(!el||!A)return;const q=(e.key||'').toLowerCase(),now=performance.now();
 if((q==='f'||e.code==='Digit0'||e.code==='Numpad0')&&/combat|cale2/.test(A.G.ph))AB661.ch=now+650;
 if(q==='r'&&AB661.fu>=1&&AB661.rage<now){AB661.fu=0;AB661.rage=now+6000;try{invite432([],'La colère des fers !',1200,{tout:1})}catch(x){}}
 if(q==='e'&&AB661.cib){const o=AB661.cib;AB661.cib=null;o.mort=1;o.pv=0;jo661(o,'chute_mort');A.G.gel=.22;A.G.sec=.45;AB661.jet.push({o,t0:now,z0:o.z,x0:o.x,s:Math.sign(o.z)||1})}}catch(_){}},true);
(function b661(){try{abo661()}catch(e){}requestAnimationFrame(b661)})();
try{Object.assign(window.TR363=window.TR363||{},{'Colère des fers':'Wrath of the irons','R : la colère des fers':'R: wrath of the irons','La colère des fers !':'Wrath of the irons!','La furie de l’abordage !':'Boarding fury!','R : la furie de l’abordage':'R: boarding fury','Furie de l’abordage':'Boarding fury','L’équipage amène son pavillon. Le navire corsaire se range bord à bord.':'The crew strikes its colours. The privateer comes alongside.','Par-dessus bord !':'Overboard!','Ce qui reste de l’équipage hisse le pavillon blanc. Au large, une chaloupe de flibustiers approche.':'What is left of the crew hoists the white flag. Offshore, a boat of freebooters approaches.'})}catch(e){}
// · Les fers : en plus de marteler Espace, une touche s'affiche au centre (Q, D, Z ou S) ; la bonne touche, à temps, fait craquer le fer
//   d'un coup (quatre coups d'Espace) ; trop tard, une autre touche vient. Le maintien d'Espace (accessibilité) marche toujours.
const QTE661={k:null,t0:0};
setInterval(()=>{try{const A=window.__ABO,el=document.getElementById('abo437');if(!A||!el||A.G.ph!=='fers'){QTE661.k=null;return}const now=performance.now();
 if(!QTE661.k||now-QTE661.t0>1500){QTE661.k=['q','d','z','s'][Math.floor(Math.random()*4)];QTE661.t0=now;try{invite432([QTE661.k.toUpperCase()],'Brisez vos fers ! Vite, cette touche',1400,{on:1})}catch(e){}}}catch(e){}},150);
addEventListener('keydown',e=>{try{const A=window.__ABO;if(!A||A.G.ph!=='fers'||!QTE661.k)return;const q=(e.key||'').toLowerCase();if(q!==QTE661.k)return;e.preventDefault();
 QTE661.k=null;A.G.mash=(A.G.mash||0)+4;try{invite432([],'Le fer craque !',700,{tout:1})}catch(x){}setTimeout(()=>dispatchEvent(new KeyboardEvent('keydown',{key:' '})),30)}catch(_){}},true);
