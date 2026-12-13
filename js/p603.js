// ===== p603 : le combat naval en temps réel =====
// « jeu de mer » : le combat naval se jouait par tours, avec des boutons. Maintenant on BARRE son sloop :
//  · ← → (ou Q/D, A/D) pour barrer, ↑ ↓ (Z/S, W/S) pour hisser ou réduire la voile ;
//  · le vent compte : vent de travers, on file ; vent debout, le navire s'arrête (on ne remonte pas au vent à moins de 45°) ;
//  · Espace : la bordée part du côté où se trouve l'ennemi, si ce côté est rechargé (6 s) — un canon de navire tire par le flanc ;
//  · F : les grappins, bord à bord et voile basse. Contre un négrier, l'abordage se joue (les captifs brisent leurs fers) ;
//  · 4 et 5 : les pouvoirs de la sirène, si on les a (tourbillon, chant) ;
//  · le navire ennemi a sa conduite : la frégate cherche à vous présenter son flanc, le marchand fuit vent arrière, le négrier
//    fuit puis se défend.
// Le bouton « Combat par tours » rend l'ancien combat. La fin (prise, navire coulé, fuite, sloop perdu) passe par les mêmes
// conséquences que le combat par tours (navFin).
// ✅ Navires à voiles : allure au près serré à 45° environ du vent au mieux, vitesse maximale vent de travers ou grand largue ;
// les canons tirent par les sabords des flancs (bordée). 🎮 Les distances, vitesses, dégâts et le rechargement.
const NAV603={on:0};
function naval603(){const J=window.__jeu;if(!J||!J.N||NAV603.on||typeof THREE==='undefined')return;const N=J.N,S0=J.S;NAV603.on=1;window.BTUON=1;
 const nav=document.getElementById('nav');if(nav)nav.hidden=true;
 const el=document.createElement('div');el.id='nav603';el.style.cssText='position:fixed;inset:0;z-index:9990;background:#9ab8c8;color:#f2ead6;font:14px system-ui;user-select:none';
 el.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;display:block"></canvas>'+
  '<div style="position:absolute;left:0;right:0;top:0;padding:8px 12px;background:#14110dcc;display:flex;gap:12px;align-items:center;flex-wrap:wrap"><b>⛵ Combat naval</b><span id="nv603t"></span><span style="margin-left:auto"></span><button class="bt sec" id="nv603tour" style="margin:0 120px 0 0">Combat par tours</button></div>'+
  '<div id="nv603b" style="position:absolute;left:12px;top:52px;width:250px;background:#14110dcc;border-radius:8px;padding:8px 10px;font-size:13px"></div>'+
  '<div id="nv603v" style="position:absolute;right:14px;top:56px;width:92px;height:92px;border-radius:50%;background:#14110dcc;display:grid;place-items:center"><div id="nv603f" style="font-size:34px;line-height:1">➜</div><small style="position:absolute;bottom:6px;font-size:11px;opacity:.8">vent</small></div>'+
  '<div id="nv603m" style="position:absolute;left:50%;top:22%;transform:translateX(-50%);text-align:center;font:600 18px Georgia,serif;text-shadow:0 1px 4px #000;max-width:80vw"></div>'+
  '<div style="position:absolute;left:0;right:0;bottom:0;padding:7px 12px;background:#14110dcc;font-size:13px;text-align:center">← → (Q/D) barrer · ↑ ↓ (Z/S) voile · <b>Espace</b> bordée du côté de l’ennemi · <b>F</b> grappins (bord à bord, voile basse)'+(S0.done&&S0.done.sirene?' · <b>4</b> tourbillon · <b>5</b> chant de la sirène':'')+' · C vue</div>';
 document.body.appendChild(el);const cv=el.querySelector('canvas');let R;
 try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){el.remove();NAV603.on=0;window.BTUON=0;if(nav)nav.hidden=false;return}
 R.setPixelRatio(Math.min(devicePixelRatio||1,1.5));const S3=new THREE.Scene(),ciel=0xa8c4d0;R.setClearColor(ciel);S3.fog=new THREE.Fog(ciel,90,260);
 const cam=new THREE.PerspectiveCamera(55,1,.1,600);S3.add(new THREE.HemisphereLight(0xf0f4f4,0x2a4a5a,.95));const sol=new THREE.DirectionalLight(0xfff0d8,.8);sol.position.set(40,60,20);S3.add(sol);
 const taille=()=>{const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};taille();addEventListener('resize',taille);
 // la mer : une grande nappe qui houle
 const mg=new THREE.PlaneGeometry(420,420,70,70);mg.rotateX(-Math.PI/2);const mer=new THREE.Mesh(mg,new THREE.MeshLambertMaterial({color:0x2f6f8c,flatShading:true}));S3.add(mer);const MP=mg.attributes.position,MX=[],MZ=[];for(let i=0;i<MP.count;i++){MX.push(MP.getX(i));MZ.push(MP.getZ(i))}
 const houle=(x,z,t)=>Math.sin(x*.13+t*1.1)*.35+Math.sin(z*.17+t*.8)*.3+Math.sin((x+z)*.31+t*1.9)*.12;
 // l'île au loin : la côte sous le vent
 {const ile=new THREE.Mesh(new THREE.ConeGeometry(80,46,28,1),new THREE.MeshLambertMaterial({color:0x4a6a3a,flatShading:true}));ile.position.set(-60,-4,-190);S3.add(ile);const pi=new THREE.Mesh(new THREE.ConeGeometry(30,34,18,1),new THREE.MeshLambertMaterial({color:0x5a5248,flatShading:true}));pi.position.set(-70,26,-200);S3.add(pi);
  const pl=new THREE.Mesh(new THREE.CylinderGeometry(84,86,1.4,28),new THREE.MeshLambertMaterial({color:0x2a2622}));pl.position.set(-60,-.5,-190);S3.add(pl)}
 // les navires
 const v=N.v||{},T={marchand:{l:9,vm:4.2,tr:.55,ia:'fuit'},negrier:{l:10,vm:4.4,tr:.5,ia:'fuitPuisSeBat'},fregate:{l:12.5,vm:5,tr:.5,ia:'flanc'}}[v.type]||{l:9,vm:4.2,tr:.55,ia:'fuit'};
 const coque=(k,l)=>{const g=new THREE.Group();let o=typeof navire403==='function'?navire403(k,l):null;if(!o){o=new THREE.Mesh(new THREE.BoxGeometry(l*.3,l*.2,l),new THREE.MeshLambertMaterial({color:0x5a3a22}))}const piv=new THREE.Group();piv.add(o);piv.rotation.y=NAV603.rot||0;g.add(piv);S3.add(g);return g};
 const mk=(k,l,x,z,h,st,o)=>Object.assign({o:coque(k,l),l,x,z,h,v:0,voile:1,c:st.c,cM:st.cM,q:st.q,qM:st.qM,k:st.k,rg:0,rd:0,coule:0},o||{});
 const P=mk('ship_small',7,0,0,0,N.p,{vm:5.6,tr:.95,joueur:1}),E=mk('ship_med',T.l,(Math.random()-.5)*20,46+Math.random()*10,Math.PI+(Math.random()-.5),N.e,{vm:T.vm,tr:T.tr,ia:T.ia,voile:2});
 // drapeaux : noir pour le sloop, le pavillon du navire ennemi
 try{if(typeof drap403==='function'){const dP=drap403('#111');dP.scale.setScalar(5);dP.position.set(0,9,0);P.o.add(dP);const nat={francais:'#1c3a8a',anglais:'#c8102e',hollandais:'#f60',portugais:'#0a5'}[v.nat]||'#c8102e',dE=drap403(nat);dE.scale.setScalar(6);dE.position.set(0,13,0);E.o.add(dE)}}catch(e){}
 try{(window.NAVH629||[]).forEach(f=>f({S3,P,E,v,T}))}catch(e){console.warn('NAVH629',e)}
 let W=Math.random()*Math.PI*2,Wf=1,tW=35,t=0,vue=0,camH=0,fini=null,msgT=0,stop=false,grap=0,charme=0;
 // on part vent de travers, l'ennemi au vent à 50 brasses environ, qui croise devant
 P.h=W+Math.PI/2*(Math.random()<.5?1:-1);camH=P.h;{const a0=P.h+(Math.random()-.5)*.8;E.x=P.x+Math.sin(a0)*48;E.z=P.z+Math.cos(a0)*48;E.h=P.h+Math.PI*(.6+Math.random()*.3)}
 const stl=document.createElement('style');stl.textContent='#radio222,#radio222p,#fig263b,#jour90,#aube90,#mus438b{display:none!important}';document.head.appendChild(stl);
 const K={};const kd=e=>{const k=e.key.toLowerCase();if(['arrowleft','q','a'].includes(k))K.g=1;if(['arrowright','d'].includes(k))K.d=1;if(['arrowup','z','w'].includes(k)){if(!K.h)P.voile=Math.min(2,P.voile+1);K.h=1}if(['arrowdown','s'].includes(k)){if(!K.b)P.voile=Math.max(0,P.voile-1);K.b=1}
  if(k===' '){e.preventDefault();bordee(P,E)}if(k==='f')grappins();if(k==='4')tourbillon();if(k==='5')chant();if(k==='c')vue=1-vue;if(['arrowup','arrowdown',' '].includes(k))e.preventDefault();e.stopPropagation()},
  ku=e=>{const k=e.key.toLowerCase();if(['arrowleft','q','a'].includes(k))K.g=0;if(['arrowright','d'].includes(k))K.d=0;if(['arrowup','z','w'].includes(k))K.h=0;if(['arrowdown','s'].includes(k))K.b=0};
 addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
 const dire=(m,d)=>{const e=el.querySelector('#nv603m');e.innerHTML=m;msgT=d||3};
 const ang=a=>{while(a>Math.PI)a-=Math.PI*2;while(a<-Math.PI)a+=Math.PI*2;return a};
 // vitesse selon l'allure : r = écart entre le cap et la direction où va le vent (0 = vent arrière, π = vent debout)
 const allure=r=>{r=Math.abs(r);const A=[[0,.72],[.6,.92],[1.4,1],[2.1,.62],[2.36,.3],[2.6,.04],[Math.PI,0]];for(let i=1;i<A.length;i++)if(r<=A[i][0]){const u=(r-A[i-1][0])/(A[i][0]-A[i-1][0]);return A[i-1][1]+(A[i][1]-A[i-1][1])*u}return 0};
 const allureNom=r=>{r=Math.abs(r);return r<.5?'vent arrière':r<1.2?'grand largue':r<1.8?'vent de travers':r<2.4?'au près':'vent debout'};
 // boulets, fumées, gerbes
 const BOU=[],FX=[];const gB=new THREE.SphereGeometry(.18,6,4),mB=new THREE.MeshBasicMaterial({color:0x111111});
 const tfum=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,'rgba(240,236,228,.95)');r.addColorStop(1,'rgba(240,236,228,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
 const fumee=(x,y,z,s,col)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tfum,transparent:true,depthWrite:false,color:col||0xffffff}));sp.position.set(x,y,z);sp.scale.setScalar(s||2);S3.add(sp);FX.push({o:sp,v:1.6,k:'fum',s:s||2})};
 const gerbe=(x,z)=>{for(let i=0;i<5;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tfum,transparent:true,depthWrite:false,color:0xdff0f8}));sp.position.set(x+(Math.random()-.5),.3,z+(Math.random()-.5));sp.scale.set(.8,2.4,1);S3.add(sp);FX.push({o:sp,v:.9,k:'eau',vy:4+Math.random()*3})}};
 const eclats=(x,y,z)=>{for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.25,.08,.4),new THREE.MeshLambertMaterial({color:0x6a4a2a}));m.position.set(x,y,z);S3.add(m);FX.push({o:m,v:1.4,k:'bois',vx:(Math.random()-.5)*6,vy:3+Math.random()*4,vz:(Math.random()-.5)*6})}};
 function bordee(A,B){if(A.coule||fini)return;const dx=B.x-A.x,dz=B.z-A.z,d=Math.hypot(dx,dz),cote=Math.sign(Math.sin(A.h)*dz-Math.cos(A.h)*dx)||1;// +1 : l'ennemi est à bâbord (gauche)
  const cle=cote>0?'rg':'rd';if(A[cle]>0){if(A.joueur)dire('Les canons de '+(cote>0?'bâbord':'tribord')+' rechargent…',1.2);return}A[cle]=6;
  const nx=-Math.cos(A.h)*cote,nz=Math.sin(A.h)*cote;// normale du flanc
  const vit=26,portee=Math.min(30,Math.max(6,d)),el=Math.asin(Math.min(1,portee*9.8/(vit*vit)))/2;const n=Math.max(2,Math.round(A.k));
  for(let i=0;i<n;i++){const u=(i/(n-1)-.5)*A.l*.6,sx=A.x+Math.sin(A.h)*u+nx*1.2,sz=A.z+Math.cos(A.h)*u+nz*1.2,dev=(Math.random()-.5)*.12;
   const hx=nx*Math.cos(dev)-nz*Math.sin(dev),hz=nx*Math.sin(dev)+nz*Math.cos(dev),vh=vit*Math.cos(el);
   setTimeout(()=>{if(stop)return;const b=new THREE.Mesh(gB,mB);b.position.set(sx,1.6,sz);S3.add(b);BOU.push({o:b,vx:hx*vh+Math.sin(A.h)*A.v,vy:vit*Math.sin(el)+(Math.random()-.5)*.6,vz:hz*vh+Math.cos(A.h)*A.v,de:A,vers:B});fumee(sx,1.8,sz,3)},i*90)}
  if(A.joueur)dire('Feu ! Bordée de '+(cote>0?'bâbord':'tribord')+'.',1.4)}
 function touche(b,B){const dx=b.o.position.x-B.x,dz=b.o.position.z-B.z,lo=dx*Math.sin(B.h)+dz*Math.cos(B.h),la=dx*Math.cos(B.h)-dz*Math.sin(B.h);return Math.abs(lo)<B.l*.5&&Math.abs(la)<B.l*.16+.3&&b.o.position.y<3.2}
 function grappins(){if(fini||grap>0)return;const d=Math.hypot(E.x-P.x,E.z-P.z);if(d>B603)return dire('Trop loin pour les grappins : venez bord à bord.',1.8);if(P.v>2.4)return dire('Réduisez la voile (↓) : à cette vitesse, les grappins ne tiennent pas.',2);
  grap=8;dire('Les grappins volent ! Les deux coques se touchent…',2);
  if(v.type==='negrier'&&typeof abordage437==='function'){setTimeout(()=>{if(stop)return;el.style.visibility='hidden';try{abordage437(ok=>{el.style.visibility='';if(ok)finir('prise');else{P.q*=.6;N.p.q=P.q;dire('L’abordage échoue : le négrier se dégage.',3);E.voile=2;E.ia='fuit'}},typeof ABO666!=='undefined'?ABO666.naval:{mode:'pirate'})}catch(e){el.style.visibility='';finir('prise')}},900);return}
  const sv=(S0.sv||{}),r=()=>.6+Math.random()*.6,a=P.q*1.3*(sv.bokator?1.3:1)*(sv.muaythai?1.15:1)*(sv.lethwei?1.2:1)*r(),b=E.q*r();
  setTimeout(()=>{if(stop)return;if(a>b)finir('prise');else{P.q-=2+Math.random()*3;E.q-=1+Math.random()*2;dire('L’abordage est repoussé !',2.5)}},1600)}
 const B603=v.type==='fregate'?8.5:7.5;
 function tourbillon(){if(!(S0.done&&S0.done.sirene)||fini)return;if((S0.myst||0)<4)return dire('Pas assez de mystique (4).',1.5);S0.myst-=4;E.c-=3;const a=Math.atan2(E.x-P.x,E.z-P.z);E.x=P.x+Math.sin(a)*6;E.z=P.z+Math.cos(a)*6;E.h+=Math.PI*.8;for(let i=0;i<10;i++)fumee(E.x+Math.cos(i)*4,.5,E.z+Math.sin(i)*4,4,0xbfe0ff);dire('Le tourbillon de la sirène saisit l’ennemi et le jette contre vous.',2.5)}
 function chant(){if(!(S0.done&&S0.done.sirene)||fini)return;if((S0.myst||0)<5)return dire('Pas assez de mystique (5).',1.5);S0.myst-=5;E.q*=.6;charme=7;dire('Le chant de Suvannamaccha : l’équipage ennemi lâche les cordages.',2.5)}
 function finir(k){if(fini)return;fini=k;const txt={prise:'Le navire est à vous !',coule:'Le navire ennemi sombre.',perdu:'Votre sloop sombre…',fuite:'Vous avez pris le large.',echappe:'Le navire vous échappe.'}[k];dire('<b>'+txt+'</b>',4);
  setTimeout(()=>{quitter();N.p.c=Math.max(0,P.c);N.p.q=Math.max(0,P.q);N.e.c=Math.max(0,E.c);N.e.q=Math.max(0,E.q);try{J.navFin(k)}catch(e){console.warn('p603',e)}},k==='coule'||k==='perdu'?4200:2200)}
 function quitter(){if(stop)return;stop=true;removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('resize',taille);try{R.dispose()}catch(e){}el.remove();stl.remove();NAV603.on=0;window.BTUON=0}
 el.querySelector('#nv603tour').onclick=()=>{N.p.c=P.c;N.p.q=P.q;N.e.c=E.c;N.e.q=E.q;N.rt603=1;quitter();if(nav)nav.hidden=false};
 // conduite de l'ennemi
 function ia(dt){const dx=P.x-E.x,dz=P.z-E.z,d=Math.hypot(dx,dz),cap=Math.atan2(dx,dz);let veut=E.h;
  const fuir=E.ia==='fuit'||(E.ia==='fuitPuisSeBat'&&d>16);
  if(fuir){veut=W;if(Math.abs(ang(cap-W))<.7)veut=W+(ang(cap-W)>0?-.9:.9);E.voile=2}
  else{const c1=cap+Math.PI/2,c2=cap-Math.PI/2,choix=Math.abs(ang(c1-E.h))<Math.abs(ang(c2-E.h))?c1:c2;veut=d>22?cap:d<9?cap+Math.PI:choix;if(allure(ang(veut-W))<.25)veut=veut+(ang(veut-W)>0?.8:-.8);E.voile=d<9?1:2}
  E.h+=Math.max(-1,Math.min(1,ang(veut-E.h)*2))*E.tr*dt;
  // tir : si le sloop est par le travers, à portée, et que l'équipage n'est pas charmé
  const rel=Math.abs(Math.abs(ang(cap-E.h))-Math.PI/2);if(!charme&&d<30&&rel<.45&&!fuir)bordee(E,P);if(!charme&&d<14&&rel<.45&&fuir&&E.ia==='fuitPuisSeBat')bordee(E,P)}
 function bouger(A,dt){if(A.coule){A.coule+=dt;A.o.position.y=-A.coule*1.4;A.o.rotation.z=Math.min(1,A.coule*.25);return}
  const vm=A.vm*allure(ang(A.h-W))*Wf*(A.voile/2)*(.5+.5*Math.max(.3,A.c/A.cM));A.v+=(vm-A.v)*Math.min(1,dt*.6);A.x+=Math.sin(A.h)*A.v*dt;A.z+=Math.cos(A.h)*A.v*dt;A.rg=Math.max(0,A.rg-dt);A.rd=Math.max(0,A.rd-dt);
  const y=houle(A.x,A.z,t);A.o.position.set(A.x,y-.1,A.z);A.o.rotation.set(Math.sin(t*1.3+A.x)*.04,A.h,Math.sin(t*1.1+A.z)*.06-(A.joueur?(K.g?-.06:K.d?.06:0):0));
  if(A.v>1&&Math.random()<dt*6)fumee(A.x-Math.sin(A.h)*A.l*.5,.2,A.z-Math.cos(A.h)*A.l*.5,1.4,0xe8f4f8)}
 function hud(){const bar=(a,b,c)=>'<div style="height:7px;background:#3a2a22;border-radius:3px;margin:2px 0 6px"><i style="display:block;height:100%;width:'+Math.max(0,Math.min(100,a/b*100))+'%;background:'+c+';border-radius:3px"></i></div>';
  const d=Math.hypot(E.x-P.x,E.z-P.z),r=ang(P.h-W);
  el.querySelector('#nv603b').innerHTML='<b>'+((typeof NAV677!=='undefined'&&NAV677.cfg&&NAV677.cfg.moi)||'Votre sloop')+'</b><br><small>Coque</small>'+bar(P.c,P.cM,'#c9a24a')+'<small>Équipage '+Math.round(P.q)+'</small>'+bar(P.q,P.qM,'#7fa36b')+
   '<small>Voile : '+['amenée','à moitié','pleine'][P.voile]+' · '+allureNom(r)+' · '+(P.v*1.94).toFixed(1)+' nœuds</small><br><small>Bâbord '+(P.rg>0?'⏳ '+P.rg.toFixed(0)+' s':'✅ prêt')+' · Tribord '+(P.rd>0?'⏳ '+P.rd.toFixed(0)+' s':'✅ prêt')+'</small>'+
   '<hr style="border:0;border-top:1px solid #4a4035;margin:6px 0"><b>'+N.e.n+'</b><br><small>Coque</small>'+bar(E.c,E.cM,'#c9553a')+'<small>Équipage '+Math.round(E.q)+'</small>'+bar(E.q,E.qM,'#a06a5a')+'<small>Distance : '+Math.round(d*4)+' m'+(d<B603?' · <b>bord à bord</b>':'')+'</small>';
  /* v596 : « je comprends pas quand les canons sont chargés, et encore moins comment aborder » — un bandeau au centre, en bas :
     les deux flancs en grand (prêt / rechargement), le flanc où se trouve l'ennemi en surbrillance, et les étapes de l'abordage */
  {let H=el.querySelector('#nv603c');if(!H){H=document.createElement('div');H.id='nv603c';H.style.cssText='position:absolute;left:50%;bottom:44px;transform:translateX(-50%);display:flex;gap:10px;align-items:stretch;font:14px Georgia,serif;pointer-events:none;flex-wrap:wrap;justify-content:center;max-width:96vw';el.appendChild(H)}
   const ex=E.x-P.x,ez=E.z-P.z,cot=Math.sign(Math.sin(P.h)*ez-Math.cos(P.h)*ex)||1;
   const flanc=(nom,r,actif)=>'<div style="min-width:130px;padding:6px 10px;border-radius:8px;text-align:center;background:'+(r>0?'#3a2a1ccc':'#1e3a22dd')+';border:2px solid '+(actif?'#f0c860':'#0000')+'"><div style="font-size:12px;opacity:.85">'+nom+(actif?' · l’ennemi est de ce côté':'')+'</div><div style="font-size:20px;font-weight:bold">'+(r>0?'⏳ '+Math.ceil(r)+' s':'💥 CHARGÉ')+'</div><div style="height:5px;background:#0006;border-radius:3px;margin-top:3px"><i style="display:block;height:100%;width:'+Math.round((1-Math.min(6,r)/6)*100)+'%;background:'+(r>0?'#c9a24a':'#7c6')+';border-radius:3px"></i></div>'+(actif&&r<=0?'<div style="font-size:12px">Espace : feu !</div>':'')+'</div>';
   const pres=d<B603,lent=P.v<=2.4,ab=d<B603*2.2;
   const etape=(ok,t)=>'<div style="font-size:13px">'+(ok?'✅':'⬜')+' '+t+'</div>';
   H.innerHTML=flanc('⬅ Bâbord',P.rg,cot>0)+(ab?'<div style="padding:6px 10px;border-radius:8px;background:#14110ddd;border:2px solid '+(pres&&lent?'#f0c860':'#0000')+'"><div style="font-size:12px;opacity:.85">Aborder</div>'+etape(pres,'bord à bord (moins de '+Math.round(B603*4)+' m) — '+Math.round(d*4)+' m')+etape(lent,'voile réduite (↓), moins de 4,7 nœuds — '+(P.v*1.94).toFixed(1))+etape(pres&&lent,'<b>F</b> : lancer les grappins')+'</div>':'')+flanc('Tribord ➡',P.rd,cot<0)}
  el.querySelector('#nv603t').textContent=(charme?'L’ennemi est charmé · ':'')+'Vent '+(Wf>1.1?'frais':Wf<.85?'faible':'établi');
  el.querySelector('#nv603f').style.transform='rotate('+((W-camH)*-180/Math.PI+90)+'deg)'}
 let t0=performance.now(),nh=0;dire('<b>'+N.e.n+' en vue !</b><br><small>Prenez le vent de travers pour filer ; présentez votre flanc pour tirer.</small>',4.5);
 function boucle(now){if(stop)return;NAV603.img=(NAV603.img||0)+1;const dt=Math.min(.05,(now-t0)/1000);t0=now;t+=dt;
  if(!fini){if(K.g)P.h+=P.tr*dt*(.35+.65*Math.min(1,P.v/3));if(K.d)P.h-=P.tr*dt*(.35+.65*Math.min(1,P.v/3));ia(dt);
   tW-=dt;if(tW<0){tW=30+Math.random()*25;W+=(Math.random()-.5)*1.1;Wf=.8+Math.random()*.5;dire('Le vent tourne.',1.6)}
   if(charme>0)charme=Math.max(0,charme-dt);if(grap>0)grap-=dt;
   const d=Math.hypot(E.x-P.x,E.z-P.z);if(d<4){const a=Math.atan2(P.x-E.x,P.z-E.z);P.x=E.x+Math.sin(a)*4;P.z=E.z+Math.cos(a)*4;P.v*=.6}
   if(E.c<=0&&!E.coule){E.coule=.01;finir('coule')}else if(P.c<=0&&!P.coule){P.coule=.01;finir('perdu')}else if(E.q<=1)finir('prise');else if(P.q<=1)finir('perdu');
   else if(d>95)finir(E.ia==='fuit'||(E.ia==='fuitPuisSeBat'&&P.v<E.v)?'echappe':'fuite')}
  bouger(P,dt);bouger(E,dt);
  for(let i=BOU.length-1;i>=0;i--){const b=BOU[i];b.vy-=9.8*dt;b.o.position.x+=b.vx*dt;b.o.position.y+=b.vy*dt;b.o.position.z+=b.vz*dt;
   if(!b.vers.coule&&touche(b,b.vers)){const B=b.vers;B.c-=1.1*(B===P?.8:1);B.q-=Math.random()<.4?.6:.15;eclats(b.o.position.x,b.o.position.y,b.o.position.z);fumee(b.o.position.x,b.o.position.y,b.o.position.z,2,0x6a5a4a);S3.remove(b.o);BOU.splice(i,1);continue}
   if(b.o.position.y<houle(b.o.position.x,b.o.position.z,t)){gerbe(b.o.position.x,b.o.position.z);S3.remove(b.o);BOU.splice(i,1)}}
  for(let i=FX.length-1;i>=0;i--){const f=FX[i];f.v-=dt;if(f.k==='fum'){f.o.scale.setScalar(f.s*(1+(1.6-f.v)*.8));f.o.material.opacity=Math.max(0,f.v/1.6);f.o.position.y+=dt*.8}else if(f.k==='eau'){f.o.position.y+=f.vy*dt;f.vy-=9.8*dt;f.o.material.opacity=Math.max(0,f.v)}else{f.o.position.x+=f.vx*dt;f.o.position.y+=f.vy*dt;f.o.position.z+=f.vz*dt;f.vy-=9.8*dt;f.o.rotation.x+=dt*6}
   if(f.v<=0){S3.remove(f.o);FX.splice(i,1)}}
  // la houle (une image sur deux) et la mer qui suit le sloop
  if((nh^=1)){mer.position.x=Math.round(P.x/6)*6;mer.position.z=Math.round(P.z/6)*6;for(let i=0;i<MP.count;i++)MP.setY(i,houle(MX[i]+mer.position.x,MZ[i]+mer.position.z,t));MP.needsUpdate=true;mg.computeVertexNormals()}
  // caméra : derrière le sloop, ou de haut
  camH+=ang(P.h-camH)*Math.min(1,dt*1.5);if(vue){cam.position.set(P.x,70,P.z-1);cam.lookAt(P.x,0,P.z)}else{cam.position.set(P.x-Math.sin(camH)*24,11,P.z-Math.cos(camH)*24);cam.lookAt(P.x+Math.sin(camH)*8,1.5,P.z+Math.cos(camH)*8)}
  if(msgT>0){msgT-=dt;if(msgT<=0)el.querySelector('#nv603m').innerHTML=''}hud();R.render(S3,cam);requestAnimationFrame(boucle)}
 requestAnimationFrame(boucle);NAV603.etat=()=>({P,E,W,fini,BOU:BOU.length,t,img:NAV603.img});NAV603.K=K;NAV603.bordee=()=>bordee(P,E);NAV603.quitter=quitter}
// le combat naval s'ouvre en temps réel dès que son panneau paraît (un nouveau combat, au premier tour)
(function(){let vu=null;setInterval(()=>{try{const J=window.__jeu,nav=document.getElementById('nav');if(!J||!nav||nav.hidden||NAV603.on)return;const N=J.N;if(!N||N.fin||N.rt603||N.tour!==1||vu===N)return;vu=N;naval603()}catch(e){}},300)})();
try{Object.assign(window.TR363=window.TR363||{},{'Combat naval':'Naval battle','Combat par tours':'Turn-based battle','Le vent tourne.':'The wind shifts.','Les grappins volent ! Les deux coques se touchent…':'Grappling hooks fly! The two hulls touch…','L’abordage est repoussé !':'The boarding is repelled!','Trop loin pour les grappins : venez bord à bord.':'Too far for the grappling hooks: come alongside.','Réduisez la voile (↓) : à cette vitesse, les grappins ne tiennent pas.':'Shorten sail (↓): at this speed the hooks won’t hold.'})}catch(e){}
