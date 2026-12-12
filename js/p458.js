// ===== p458 : l'esprit de la grotte en 3D. Même conte (vers 1666, 🗣 récit des Hauts ; mécanique 🎮), mêmes règles que p132,
// mais on flotte vraiment entre les cases, la nuit : sortir de la bouche de la grotte, passer derrière les veilleurs (leur torche
// éclaire un cône au sol : c'est là qu'ils voient), rester devant une porte (Espace) pour entrer chez un dormeur, puis rentrer à la
// grotte. Chez les colons : maisons blanchies à la chaux, champs de canne, chiens qui flairent. Chez les marrons : cases de paille.
// Le rendu passe par l'aquarelle (p352) comme toutes les vues 3D. Molette : zoom vers le point visé ; clic-glisser : tourner. =====
function grotte458(el,cible){const ans=Math.max(0,((S&&S.year)||1666)-1666),niv=Math.min(4,Math.floor(ans/50)),col=cible==='col';
 el.innerHTML='';el.style.padding='0';document.body.classList.add('g458');el.style.justifyContent='flex-start';
 const W=()=>innerWidth,H=()=>innerHeight;
 const R=new THREE.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setSize(W(),H());R.domElement.style.cssText='position:absolute;inset:0;width:100%;height:100%;touch-action:none';el.appendChild(R.domElement);
 const hud=document.createElement('div');hud.style.cssText='position:absolute;left:12px;top:10px;right:12px;display:flex;gap:14px;align-items:center;flex-wrap:wrap;font:600 13px system-ui;color:#efe9da;text-shadow:0 1px 3px #000;pointer-events:none';
 hud.innerHTML='<b style="font:700 18px Alegreya,Georgia,serif;color:#f0c46a">L’esprit de la grotte</b><span id="g458n"></span><span>Vu <span style="display:inline-block;width:150px;height:9px;background:#0008;border-radius:4px;vertical-align:middle"><span id="g458v" style="display:block;height:9px;width:0;border-radius:4px;background:#e0b04a"></span></span></span><button class="bt sec" id="g458q" style="pointer-events:auto;margin-left:auto;margin-right:120px">Rentrer dans la grotte</button>';
 el.appendChild(hud);const aide=document.createElement('div');aide.style.cssText='position:absolute;left:50%;bottom:12px;transform:translateX(-50%);max-width:min(760px,92vw);background:#0b0d10cc;border:1px solid #6a5a40;border-radius:8px;padding:7px 12px;font:13px system-ui;color:#efe9da;text-align:center;pointer-events:none';
 aide.innerHTML=(col?'Les cases des colons, près de Saint-Paul.':'Un camp marron, dans les Hauts.')+' <kbd>Z Q S D</kbd> ou flèches : flotter · clic-glisser : tourner · molette : zoom. Restez devant une <b>porte</b> et tenez <kbd>E</kbd> (ou <kbd>Espace</kbd>) pour entrer chez un dormeur. Le <b>cône de lumière</b> d’une torche, c’est ce que voit le veilleur'+(col?' ; les chiens flairent de près':'')+'.';el.appendChild(aide);
 const sc=new THREE.Scene();sc.background=new THREE.Color(0x0b1324);sc.fog=new THREE.FogExp2(0x0b1324,.019);
 const cam=new THREE.PerspectiveCamera(55,W()/H(),.1,400);
 sc.add(new THREE.HemisphereLight(0x6a7cae,0x141a10,.75));const lune=new THREE.DirectionalLight(0xa8b8e8,.55);lune.position.set(-30,40,-20);sc.add(lune);
 // la lune et les montagnes au loin
 {const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const gr=g.createRadialGradient(64,64,10,64,64,64);gr.addColorStop(0,'rgba(255,250,230,1)');gr.addColorStop(.35,'rgba(240,235,210,.9)');gr.addColorStop(.5,'rgba(200,210,255,.25)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),fog:false,depthWrite:false}));sp.position.set(-60,55,-120);sp.scale.set(26,26,1);sc.add(sp)}
 const mM=new THREE.MeshLambertMaterial({color:0x1c2638,flatShading:true});[[-70,-110,38,46],[-20,-125,48,60],[35,-115,40,50],[85,-100,34,40],[-110,-60,30,36],[110,-40,30,34]].forEach(([x,z,h,r])=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,7,1),mM);m.position.set(x,h/2-4,z);sc.add(m)});
 // le sol : de petites ondulations, plus sombres loin des cases
 const hAt=(x,z)=>Math.sin(x*.11)*Math.cos(z*.09)*.6+Math.sin(x*.27+z*.19)*.25;
 {const g=new THREE.PlaneGeometry(140,120,70,60).rotateX(-Math.PI/2),P=g.attributes.position,C=[];for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i);P.setY(i,hAt(x,z));const v=.85+Math.sin(x*1.7+z*2.3)*.08;C.push(.13*v,(col?.2:.19)*v,.1*v)}g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();
  sc.add(new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true})))}
 // la grotte : une bouche noire dans une falaise de basalte
 const GR={x:0,z:-36};{const G=new THREE.Group(),mr=new THREE.MeshLambertMaterial({color:0x2a2a30,flatShading:true});for(let i=0;i<14;i++){const a=i/13*Math.PI,r=new THREE.Mesh(new THREE.DodecahedronGeometry(2.2+(i%3)*.8,0),mr);r.position.set(Math.cos(a)*5.2,Math.sin(a)*4.6,-1-(i%2));r.rotation.set(i,i*2,i*3);G.add(r)}
  const fal=new THREE.Mesh(new THREE.BoxGeometry(40,12,6),mr);fal.position.set(0,5,-4);G.add(fal);const bouche=new THREE.Mesh(new THREE.CircleGeometry(4.2,24,0,Math.PI),new THREE.MeshBasicMaterial({color:0x020203}));bouche.position.set(0,0,-.6);G.add(bouche);G.position.set(GR.x,0,GR.z);sc.add(G)}
 // arbres : tamarins (masses rondes) et palmistes (fût fin, bouquet en haut)
 const mTr=new THREE.MeshLambertMaterial({color:0x2c2018}),mFe=new THREE.MeshLambertMaterial({color:0x1f3a22,flatShading:true}),obst=[];
 const arbre=(x,z,p)=>{const G=new THREE.Group();if(p){const t=new THREE.Mesh(new THREE.CylinderGeometry(.12,.18,7,6),mTr);t.position.y=3.5;G.add(t);for(let k=0;k<7;k++){const f=new THREE.Mesh(new THREE.ConeGeometry(.35,2.6,4),mFe);f.position.set(Math.cos(k)*.9,7,Math.sin(k)*.9);f.rotation.set(Math.sin(k)*1.3,0,Math.cos(k)*1.3);G.add(f)}}
  else{const t=new THREE.Mesh(new THREE.CylinderGeometry(.3,.45,3,6),mTr);t.position.y=1.5;G.add(t);for(let k=0;k<4;k++){const f=new THREE.Mesh(new THREE.IcosahedronGeometry(1.6+(k%2)*.5,0),mFe);f.position.set(Math.cos(k*1.7)*1.1,3.6+(k%2)*.7,Math.sin(k*1.7)*1.1);G.add(f)}obst.push({x,z,r:.8})}
  G.position.set(x,hAt(x,z),z);sc.add(G)};
 let sd=7;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 for(let i=0;i<70;i++){const a=rn()*6.283,d=30+rn()*22,x=Math.cos(a)*d,z=Math.sin(a)*d*.8;if(z<-30&&Math.abs(x)<22)continue;arbre(x,z,rn()<.4)}
 for(let i=0;i<10;i++){const x=(rn()-.5)*44,z=-24+rn()*48;if(Math.abs(x)<5&&z<-20)continue;arbre(x,z,rn()<.5)}
 // les cases des dormeurs
 const nD=col?4:5,ob=[],mPorte=new THREE.MeshBasicMaterial({color:0xf0c46a,transparent:true,opacity:.0,depthWrite:false});
 const maison=()=>{const G=new THREE.Group(),mw=new THREE.MeshLambertMaterial({color:0xd8d2c0}),mt=new THREE.MeshLambertMaterial({color:0x5a3a2a,flatShading:true}),mn=new THREE.MeshBasicMaterial({color:0x120c08});
  const b=new THREE.Mesh(new THREE.BoxGeometry(5,2.6,3.6),mw);b.position.y=1.3;G.add(b);const t=new THREE.Mesh(new THREE.ConeGeometry(3.9,2.2,4,1),mt);t.rotation.y=Math.PI/4;t.scale.set(1,1,.75);t.position.y=3.7;G.add(t);
  const p=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.7),mn);p.position.set(0,.85,1.81);G.add(p);[-1.6,1.6].forEach(x=>{const f=new THREE.Mesh(new THREE.PlaneGeometry(.7,.7),new THREE.MeshBasicMaterial({color:0x1a1410}));f.position.set(x,1.6,1.81);G.add(f)});
  const v=new THREE.Mesh(new THREE.BoxGeometry(5.6,.12,1.6),mt);v.position.set(0,2.5,2.5);v.rotation.x=.2;G.add(v);[-2.6,2.6].forEach(x=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,2.4,5),mt);c.position.set(x,1.2,3.2);G.add(c)});G.userData.r=3.2;G.userData.porte=1.81+1.4;return G};
 for(let i=0;i<nD;i++){const u=(i+.5)/nD,x=-22+u*44+(rn()-.5)*4,z=-14+((i*7)%5)*7+(rn()-.5)*3,a=Math.atan2(-x*.3,(-36-z));
  const G=col?maison():case350({pil:!(i%2),auvent:i%3===0});const r=G.userData.r||2.2;G.position.set(x,hAt(x,z),z);G.rotation.y=a;sc.add(G);
  const dz=col?G.userData.porte:1.7+(i%2?0:.75);const px=x+Math.sin(a)*dz,pz=z+Math.cos(a)*dz;
  const anneau=new THREE.Mesh(new THREE.RingGeometry(.55,.75,24).rotateX(-Math.PI/2),mPorte.clone());anneau.position.set(px,hAt(px,pz)+.05,pz);sc.add(anneau);
  const fen=new THREE.PointLight(0x9ab8ff,0,7);fen.position.set(x,2,z);sc.add(fen);ob.push({x,z,px,pz,ok:0,anneau,fen,G});obst.push({x,z,r:r*.95})}
 // chez les colons : des champs de canne entre les maisons
 if(col){const g=new THREE.ConeGeometry(.08,2.2,3);g.translate(0,1.1,0);const N=900,I=new THREE.InstancedMesh(g,new THREE.MeshLambertMaterial({color:0x4a6a2a}),N),m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();let n=0;
  for(let f=0;f<3;f++){const cx=-18+f*18,cz=18;for(let r=0;r<10&&n<N;r++)for(let k=0;k<30&&n<N;k++){const x=cx-7+k*.48,z=cz-4+r*.9;e.set((rn()-.5)*.3,rn()*3,(rn()-.5)*.3);q.setFromEuler(e);m.compose(new THREE.Vector3(x,hAt(x,z),z),q,new THREE.Vector3(1,.8+rn()*.5,1));I.setMatrixAt(n++,m)}}
  I.count=n;sc.add(I)}
 // les veilleurs, avec leur torche et le cône de ce qu'ils voient
 const VUE=10+niv*.8,ANG=.62,G=[],mCorps=new THREE.MeshLambertMaterial({color:col?0x6a5a48:0x3a2a20}),mPeau=new THREE.MeshLambertMaterial({color:col?0xc8a080:0x4a2e20});
 const flamme=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,2,32,32,32);gr.addColorStop(0,'rgba(255,240,180,1)');gr.addColorStop(.3,'rgba(255,170,60,.8)');gr.addColorStop(1,'rgba(255,90,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
 for(let i=0;i<1+niv;i++){const g=new THREE.Group();const cp=new THREE.Mesh(new THREE.CylinderGeometry(.28,.34,1.3,8),mCorps);cp.position.y=.95;g.add(cp);const tt=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),mPeau);tt.position.y=1.82;g.add(tt);
  [-.15,.15].forEach(x=>{const j=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.6,6),mCorps);j.position.set(x,.3,0);g.add(j)});
  const to=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,.7,5),mTr);to.position.set(.4,1.4,.25);to.rotation.x=.4;g.add(to);const fl=new THREE.Sprite(new THREE.SpriteMaterial({map:flamme,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));fl.scale.set(.7,.9,1);fl.position.set(.4,1.85,.42);g.add(fl);
  const lu=new THREE.PointLight(0xffa040,1.4,13,1.6);lu.position.set(.4,1.9,.5);g.add(lu);
  const cone=new THREE.Mesh(new THREE.CircleGeometry(VUE,24,-Math.PI/2-ANG,ANG*2).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xffb050,transparent:true,opacity:.13,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));cone.position.y=.06;g.add(cone);
  const a=-20+i*(40/Math.max(1,niv))+(rn()-.5)*6,za=-18+((i*11)%30),zb=za+10+rn()*8;g.position.set(a,0,za);sc.add(g);G.push({g,cone,fl,a:{x:a,z:za},b:{x:a+(rn()-.5)*12,z:zb},u:rn(),dir:1,v:(1.6+niv*.35)/1,regard:0})}
 const C=[];if(col)for(let i=0;i<1+Math.floor(niv/2);i++){const g=new THREE.Group(),mc=new THREE.MeshLambertMaterial({color:0x6a5034});const b=new THREE.Mesh(new THREE.BoxGeometry(.35,.35,.9),mc);b.position.y=.45;g.add(b);const h=new THREE.Mesh(new THREE.BoxGeometry(.28,.28,.35),mc);h.position.set(0,.65,.55);g.add(h);
  [[-.12,-.3],[.12,-.3],[-.12,.3],[.12,.3]].forEach(([x,z])=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.08,.35,.08),mc);l.position.set(x,.15,z);g.add(l)});const x=-10+i*20,z=6;g.position.set(x,hAt(x,z),z);sc.add(g);C.push({g,x,z,eveil:0})}
 // l'esprit : un homme sombre et flou, qui flotte, avec un halo froid et une traîne
 const P={x:GR.x,z:GR.z+5,y:1.2,ang:0,vu:0,dans:null};const E=new THREE.Group();
 {const mE=new THREE.MeshLambertMaterial({color:0x2a1a14,transparent:true,opacity:.62,emissive:0x0a1428}),mPagne=new THREE.MeshLambertMaterial({color:0xe8e0cc,transparent:true,opacity:.55});
  const tt=new THREE.Mesh(new THREE.SphereGeometry(.2,10,8),mE);tt.position.y=1.62;E.add(tt);const tr=new THREE.Mesh(new THREE.CylinderGeometry(.24,.18,.75,8),mE);tr.position.y=1.12;E.add(tr);
  const pg=new THREE.Mesh(new THREE.CylinderGeometry(.21,.24,.22,8),mPagne);pg.position.y=.7;E.add(pg);E.userData.b=[];
  [[-.3,1.25],[.3,1.25]].forEach(([x,y])=>{const br=new THREE.Mesh(new THREE.CylinderGeometry(.06,.05,.62,5),mE);br.geometry.translate(0,-.31,0);br.position.set(x,y+.15,0);E.add(br);E.userData.b.push(br)});
  [[-.1,.6],[.1,.6]].forEach(([x,y])=>{const j=new THREE.Mesh(new THREE.CylinderGeometry(.08,.04,.7,5),mE);j.geometry.translate(0,-.35,0);j.position.set(x,y,0);E.add(j);E.userData.b.push(j)});
  const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,2,32,32,32);gr.addColorStop(0,'rgba(170,200,255,.55)');gr.addColorStop(1,'rgba(120,150,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);
  const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));halo.scale.set(2.6,3.4,1);halo.position.y=1.1;E.add(halo);E.userData.halo=halo;
  const lu=new THREE.PointLight(0x7a9cff,.6,5);lu.position.y=1.2;E.add(lu)}
 sc.add(E);
 const NT=60,tP=new Float32Array(NT*3),tr=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(tP,3)),new THREE.PointsMaterial({map:E.userData.halo.material.map,color:0x9ab4ff,size:.35,transparent:true,opacity:.5,depthWrite:false,blending:THREE.AdditiveBlending}));tr.frustumCulled=false;sc.add(tr);for(let i=0;i<NT;i++)tP.set([P.x,1,P.z],i*3);
 // caméra : derrière l'esprit, tournée à la souris ; molette = zoom vers le point visé
 const V={yaw:Math.PI,pitch:.42,dist:9,cible:new THREE.Vector3(P.x,1.2,P.z),dec:new THREE.Vector3()};let glisse=null;const ray=new THREE.Raycaster(),sol=new THREE.Plane(new THREE.Vector3(0,1,0),0);
 R.domElement.addEventListener('pointerdown',e=>{glisse={x:e.clientX,y:e.clientY};R.domElement.setPointerCapture(e.pointerId)});
 R.domElement.addEventListener('pointermove',e=>{if(!glisse)return;V.yaw-=(e.clientX-glisse.x)*.006;V.pitch=Math.max(.12,Math.min(1.25,V.pitch+(e.clientY-glisse.y)*.004));glisse={x:e.clientX,y:e.clientY}});
 R.domElement.addEventListener('pointerup',()=>glisse=null);
 R.domElement.addEventListener('wheel',e=>{e.preventDefault();const r=R.domElement.getBoundingClientRect(),m=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(m,cam);const pt=new THREE.Vector3();
  const nd=Math.max(3,Math.min(26,V.dist*Math.pow(1.0015,e.deltaY))),k=nd/V.dist;if(ray.ray.intersectPlane(sol,pt)){const c=V.cible.clone().add(V.dec);const vise=c.clone().lerp(pt,1-k);V.dec.add(vise.sub(c));V.dec.clampLength(0,8)}V.dist=nd},{passive:false});
 const K={};const kd=e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;K[k]=1;if(/^(Arrow| )/.test(e.key))e.preventDefault();e.stopPropagation()},ku=e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;K[k]=0};
 addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);const rs=()=>{R.setSize(W(),H());cam.aspect=W()/H();cam.updateProjectionMatrix()};addEventListener('resize',rs);
 let fait=0,fini=false,t=0,last=performance.now(),tenu=0;
 const fin=ok=>{if(fini)return;fini=true;removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('resize',rs);const res=grotte132Effet(cible,ok,fait);
  const r=document.createElement('div');r.style.cssText='position:fixed;inset:0;z-index:9601;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.55)';
  r.innerHTML='<div style="background:#efe4c8;color:#2a2016;border-radius:6px;max-width:520px;padding:18px 22px;font-size:14px;line-height:1.5"><h3 style="font:700 22px Alegreya,Georgia,serif;margin:0 0 8px">'+(ok?'L’esprit est passé':'L’esprit a été vu')+'</h3><p>'+res+'</p><button class="bt">Revenir</button></div>';document.body.appendChild(r);
  r.querySelector('button').onclick=()=>{r.remove();try{R.dispose();R.forceContextLoss&&R.forceContextLoss()}catch(e){}el.remove();G132=null;window.BTUON=0;document.body.classList.remove('g458')}};
 hud.querySelector('#g458q').onclick=()=>fin(false);window.G458={P,ob,G,fin,get fait(){return fait}};
 const angDiff=(a,b)=>{let d=a-b;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;return d};
 /* v672 : « aucune indication quand on est sur le rond, ni quand on a fini, aucune flèche — ce n'est pas une énigme » (l'auteur) :
    une flèche dorée au-dessus de l'esprit montre la porte la plus proche à visiter, puis la grotte ; sur le rond, une invite au centre
    avec la jauge d'entrée ; à chaque dormeur, un mot ; quand tous sont visités, un bandeau et une colonne de lumière à la grotte. */
 const flG=new THREE.Group(),flM=new THREE.MeshBasicMaterial({color:0xffd060,transparent:true,opacity:.92,depthTest:false});{const c=new THREE.Mesh(new THREE.ConeGeometry(.32,.85,10),flM);c.rotation.x=Math.PI/2;c.position.z=.25;c.renderOrder=9;const q=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.7,8),flM);q.rotation.x=Math.PI/2;q.position.z=-.45;q.renderOrder=9;flG.add(c,q)}sc.add(flG);
 const phare=new THREE.Mesh(new THREE.CylinderGeometry(.9,1.4,30,16,1,true),new THREE.MeshBasicMaterial({color:0xffe08a,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));phare.position.set(GR.x,15,GR.z);sc.add(phare);
 const inv=document.createElement('div');inv.style.cssText='position:absolute;left:50%;top:58%;transform:translate(-50%,-50%);min-width:280px;text-align:center;background:#0b0d10dd;border:1px solid #e0b04a;border-radius:10px;padding:10px 16px;font:600 15px Georgia,serif;color:#f6ecd2;pointer-events:none;display:none;box-shadow:0 6px 24px #000a';el.appendChild(inv);
 const ban=document.createElement('div');ban.style.cssText='position:absolute;left:50%;top:84px;transform:translateX(-50%);background:#2a1f0fdd;border:1px solid #e0b04a;border-radius:8px;padding:8px 16px;font:700 16px Georgia,serif;color:#ffe2a0;pointer-events:none;opacity:0;transition:opacity .5s';el.appendChild(ban);
 let fait672=0,banT=0;const dire672=(s,ms)=>{ban.textContent=s;ban.style.opacity=1;banT=performance.now()+(ms||2600)};
 const loop=()=>{if(fini)return;const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
  // déplacement, relatif à la caméra
  if(P.dans){P.dans.t+=dt;const o=P.dans.o,u=P.dans.t;if(u<.6){P.x+=(o.px-P.x)*.15;P.z+=(o.pz-P.z)*.15}E.scale.setScalar(u<.6?1-u/.6*.9:u>1.8?Math.min(1,(u-1.8)/.4):.1);o.fen.intensity=u>.5&&u<2?1.4:0;if(u>2.2){P.dans=null;E.scale.setScalar(1)}}
  else{const f=(K.ArrowUp||K.z||K.w?1:0)-(K.ArrowDown||K.s?1:0),s=(K.ArrowRight||K.d?1:0)-(K.ArrowLeft||K.q||K.a?1:0);
   if(f||s){const fx=-Math.sin(V.yaw),fz=-Math.cos(V.yaw),rx=-fz,rz=fx;let vx=fx*f+rx*s,vz=fz*f+rz*s;const n=Math.hypot(vx,vz);vx/=n;vz/=n;P.x+=vx*4.2*dt;P.z+=vz*4.2*dt;P.ang+=angDiff(Math.atan2(vx,vz),P.ang)*Math.min(1,dt*8)}
   P.x=Math.max(-60,Math.min(60,P.x));P.z=Math.max(GR.z+1.5,Math.min(50,P.z));obst.forEach(o=>{const dx=P.x-o.x,dz=P.z-o.z,d=Math.hypot(dx,dz);if(d<o.r&&d>0){P.x=o.x+dx/d*o.r;P.z=o.z+dz/d*o.r}});
   const o=ob.find(o=>!o.ok&&Math.hypot(o.px-P.x,o.pz-P.z)<1.6);if((K[' ']||K.e)&&o){tenu+=dt;if(tenu>1.1){tenu=0;o.ok=1;fait++;P.dans={o,t:0}}}else tenu=0}
  ob.forEach(o=>{o.anneau.material.opacity=o.ok?0:.35+.25*Math.sin(t*3)+(Math.hypot(o.px-P.x,o.pz-P.z)<1.6?.3:0)});
  {const reste=ob.filter(o=>!o.ok),fin672=fait>=nD,cib=fin672?{x:GR.x,z:GR.z}:reste.sort((a,b)=>Math.hypot(a.px-P.x,a.pz-P.z)-Math.hypot(b.px-P.x,b.pz-P.z))[0];
   if(fait>fait672){fait672=fait;dire672(fait>=nD?'Tous les dormeurs ont rêvé. Rentrez à la grotte : suivez la flèche.':'Un dormeur a rêvé ('+fait+' / '+nD+'). La flèche montre la porte suivante.',fait>=nD?6000:2600)}
   if(cib&&!P.dans){const tx=cib.px!=null?cib.px:cib.x,tz=cib.pz!=null?cib.pz:cib.z,dx=tx-P.x,dz=tz-P.z,d=Math.hypot(dx,dz);flG.visible=d>1.7;flG.position.set(P.x,(E.position.y||0)+2.3+Math.sin(t*4)*.12,P.z);flG.rotation.y=Math.atan2(dx,dz)}else flG.visible=false;
   phare.material.opacity=fin672?.18+.1*Math.sin(t*3):0;
   const sur=reste.find(o=>Math.hypot(o.px-P.x,o.pz-P.z)<1.6);if(sur&&!P.dans){inv.style.display='block';const pc=Math.round(Math.min(1,tenu/1.1)*100);inv.innerHTML='Devant la porte d’un dormeur<br><small style="font:13px system-ui;opacity:.85">Tenez <kbd>E</kbd> ou <kbd>Espace</kbd> pour entrer</small><div style="margin-top:6px;height:7px;background:#0008;border-radius:4px"><div style="height:7px;width:'+pc+'%;background:#e0b04a;border-radius:4px"></div></div>'}else inv.style.display='none';
   if(performance.now()>banT)ban.style.opacity=fin672?1:0;if(fin672&&performance.now()>banT)ban.textContent='Rentrez à la grotte : suivez la flèche et la lumière.'}
  // les veilleurs marchent d'un point à l'autre et regardent parfois de côté
  G.forEach(g=>{g.u+=g.dir*dt*g.v/Math.max(1,Math.hypot(g.b.x-g.a.x,g.b.z-g.a.z));if(g.u>1){g.u=1;g.dir=-1}if(g.u<0){g.u=0;g.dir=1}const x=g.a.x+(g.b.x-g.a.x)*g.u,z=g.a.z+(g.b.z-g.a.z)*g.u;
   const cap=Math.atan2((g.b.x-g.a.x)*g.dir,(g.b.z-g.a.z)*g.dir)+Math.sin(t*.7+g.v*9)*.5;g.g.position.set(x,hAt(x,z),z);g.g.rotation.y=cap;g.fl.scale.set(.6+Math.random()*.15,.8+Math.random()*.2,1);
   if(P.dans)return;const dx=P.x-x,dz=P.z-z,d=Math.hypot(dx,dz);if(d<VUE&&Math.abs(angDiff(Math.atan2(dx,dz),cap))<ANG){P.vu+=dt*(1.25-d/VUE)*(1+niv*.15);g.cone.material.opacity=.3}else{g.cone.material.opacity=.13}});
  if(!G.some(g=>g.cone.material.opacity>.2))P.vu=Math.max(0,P.vu-dt*.3);
  C.forEach(c=>{const d=Math.hypot(P.x-c.x,P.z-c.z);if(d<6&&!P.dans){c.eveil+=dt*(1.1+niv*.2);c.g.rotation.y=Math.atan2(P.x-c.x,P.z-c.z)}else c.eveil=Math.max(0,c.eveil-dt*.25);c.g.position.y=hAt(c.x,c.z)+(c.eveil>.4?Math.abs(Math.sin(t*12))*.08:0);if(c.eveil>=1)P.vu=9});
  if(P.vu>=1)return fin(false);if(fait>=nD&&Math.hypot(P.x-GR.x,P.z-GR.z)<6)return fin(true);
  // l'esprit ondule et flotte
  const bob=Math.sin(t*3.2)*.12;E.position.set(P.x,hAt(P.x,P.z)+.35+bob,P.z);E.rotation.y=P.ang;E.userData.b.forEach((b,i)=>b.rotation.x=Math.sin(t*4+i*1.6)*.35);E.userData.halo.material.opacity=.7+Math.sin(t*2)*.2;
  tP.copyWithin(3,0,(NT-1)*3);tP[0]=P.x+(Math.random()-.5)*.3;tP[1]=E.position.y+.6+Math.random()*.6;tP[2]=P.z+(Math.random()-.5)*.3;for(let i=1;i<NT;i++)tP[i*3+1]+=dt*.25;tr.geometry.attributes.position.needsUpdate=true;
  V.cible.lerp(new THREE.Vector3(P.x,E.position.y+1,P.z),Math.min(1,dt*6));V.dec.multiplyScalar(Math.max(0,1-dt*.25));const c=V.cible.clone().add(V.dec);
  cam.position.set(c.x+Math.sin(V.yaw)*Math.cos(V.pitch)*V.dist,c.y+Math.sin(V.pitch)*V.dist,c.z+Math.cos(V.yaw)*Math.cos(V.pitch)*V.dist);if(cam.position.z<GR.z+1){cam.position.y+=(GR.z+1-cam.position.z)*.8;cam.position.z=GR.z+1}cam.lookAt(c);
  const jg=Math.min(1,Math.max(P.vu,...C.map(c=>c.eveil),0));const jv=hud.querySelector('#g458v');jv.style.width=(jg*100)+'%';jv.style.background=jg>.6?'#d0503a':'#e0b04a';
  hud.querySelector('#g458n').textContent='Dormeurs visités : '+fait+' / '+nD+(fait>=nD?' — rentrez à la grotte':'')+(tenu>0?'  · entrer… '+Math.round(tenu/1.1*100)+' %':'');
  R.render(sc,cam);requestAnimationFrame(loop)};
 cam.position.set(P.x,6,P.z-8);loop()}
// l'ancienne version 2D reste là si le WebGL manque
{const v0=grotte132Jeu;grotte132Jeu=function(el,cible){try{if(typeof THREE!=='undefined'&&document.createElement('canvas').getContext('webgl'))return grotte458(el,cible)}catch(e){console.warn(e)}return v0.apply(this,arguments)}}
try{Object.assign(window.TR363=window.TR363||{},{"Rentrer dans la grotte":"Go back into the cave","Les cases des colons, près de Saint-Paul.":"The settlers’ houses, near Saint-Paul.","Un camp marron, dans les Hauts.":"A maroon camp, in the Heights."})}catch(e){}
{const st=document.createElement('style');st.textContent='body.g458 #fig263b,body.g458 #fig263,body.g458 .rond263,body.g458 #radio222,body.g458 #mus438b,body.g458 #panneau456,body.g458 #btm456{visibility:hidden!important;pointer-events:none!important}';document.head.appendChild(st)}
