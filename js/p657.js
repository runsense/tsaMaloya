// ===== p657 : traverser la rivière de galet en galet (remarque de l'auteur du 12/12) =====
// « Si plausible, permettre de sauter sur des galets pour traverser la rivière sans se mouiller ; quasi un petit jeu dans l'incarnation 3D :
//   pour sauter sur les galets il faut bien viser, avec une jauge qui bascule de gauche à droite, doucement si la rivière coule doucement. »
// Dans chaque incarnation, la rivière longe le chemin ; on y pose deux ou trois gués : une ligne de galets plats d'une rive à l'autre.
// Au bord, Espace lance la traversée : une aiguille balance au-dessus d'une jauge ; Espace quand elle est dans le vert, on saute au galet
// suivant ; à côté, on tombe à l'eau (trempé, un peu d'endurance en moins) et le courant vous ramène sur la rive de départ.
// L'aiguille va plus ou moins vite selon le courant de ce gué (plus vite sous la pluie) ; la zone verte est plus large pour les enfants
// et les marrons, plus étroite quand les galets sont loin l'un de l'autre. 🎮 jeu ; ✅ on traverse bien les rivières des Hauts sur les galets.
const G657={};
function eauY657(I,x,z){try{if(!I.rivM657){I.S3.traverse(m=>{if(!I.rivM657&&m.isMesh&&m.material&&m.material.color&&m.material.color.getHex()===0x3f6a72&&m.material.opacity===.8)I.rivM657=m})}
 const R=new THREE.Raycaster(new THREE.Vector3(x,1e3,z),new THREE.Vector3(0,-1,0));const h=I.rivM657&&R.intersectObject(I.rivM657)[0];return h?h.point.y:I.hAt(x,z)+.3}catch(e){return I.hAt(x,z)+.3}}
function gues657(I){if(I.gues657)return I.gues657;const L=[];try{if(!I.riv||!I.riv.length||!I.P)return I.gues657=L;const N=I.riv.length;
 const mat=new THREE.MeshLambertMaterial({color:0x5a5650}),mat2=new THREE.MeshLambertMaterial({color:0x6a665e}),matM=new THREE.MeshLambertMaterial({color:0x3a4442});
 [.28,.55,.8].forEach((f,gi)=>{const i=Math.max(3,Math.min(N-4,Math.floor(N*f))),[cx,cz,lw]=I.riv[i],a=I.riv[i+2],b=I.riv[i-2];let tx=a[0]-b[0],tz=a[1]-b[1];const tl=Math.hypot(tx,tz)||1;tx/=tl;tz/=tl;
  let nx=-tz,nz=tx;const p=I.P[Math.min(I.P.length-1,i)];if(p&&((p[0]-cx)*nx+(p[1]-cz)*nz)>0){nx=-nx;nz=-nz}/* n va du chemin vers l'autre rive */
  const W=lw+.7,n=Math.max(3,Math.ceil(2*W/1.15)),pas=2*W/(n+1),G={i,cx,cz,nx,nz,tx,tz,W,courant:1+Math.random()*1.3,galets:[],g:new THREE.Group()};G.g.userData.gue657=1;
  for(let k=1;k<=n;k++){const d=-W+k*pas,zig=(k%2?1:-1)*(.12+Math.random()*.18),x=cx+nx*d+tx*zig,z=cz+nz*d+tz*zig,y=eauY657(I,x,z)+.1,r=.34+Math.random()*.12;
   const mouille=Math.random()<.4,m=new THREE.Mesh(new THREE.DodecahedronGeometry(r,1),mouille?matM:k%2?mat:mat2);m.scale.set(1,.32,.85+Math.random()*.25);m.rotation.y=Math.random()*3;m.position.set(x,y-.04,z);G.g.add(m);G.galets.push({x,z,y:y+r*.32-.04,mouille})}
  G.a={x:cx-nx*(W+.4),z:cz-nz*(W+.4)};G.b={x:cx+nx*(W+.4),z:cz+nz*(W+.4)};I.S3.add(G.g);L.push(G)})}catch(e){}return I.gues657=L}
// les jauges, en aquarelle comme celles que l'auteur a montrées (12/12) : papier crème taché de lavis, barres au contour d'encre en pointillés,
// zone verte délavée bordée de deux traits vert sombre, aiguille rouge ocre à pointe, graduations 0-25-50-75-100 à la plume, petite fougère aux quarts
const PAP657='radial-gradient(ellipse at 18% 22%,rgba(214,190,150,.55),transparent 55%),radial-gradient(ellipse at 82% 30%,rgba(198,170,130,.45),transparent 50%),radial-gradient(ellipse at 50% 100%,rgba(150,160,140,.45),transparent 60%),linear-gradient(#f1e5cc,#e6d5b4)';
function barre657(id,titre){const tic=v=>'<span style="position:absolute;left:'+v+'%;transform:translateX(-50%);text-align:center"><i style="display:block;width:1px;height:6px;margin:0 auto 1px;background:#5a4a38"></i>'+v+'</span>';
 const fougere=v=>'<svg style="position:absolute;left:'+v+'%;top:-1px;transform:translateX(-50%);opacity:.55" width="18" height="16" viewBox="0 0 18 16"><path d="M9 15V4M9 6L3 3M9 6l6-3M9 9L4 7M9 9l5-2M9 12L5 11M9 12l4-1" stroke="#4a5a44" stroke-width="1.2" fill="none" stroke-linecap="round"/></svg>';
 return '<div style="margin:4px 0 1px;text-align:left;font:12px Georgia,serif;color:#3a2e22">'+titre+' <b id="'+id+'P" style="float:right;font:700 13px Georgia,serif"></b></div>'+
  '<div style="position:relative;height:22px;border-radius:12px;background:rgba(240,228,206,.7);border:1.5px dashed #5a4a38;box-shadow:inset 0 0 6px rgba(120,95,60,.35)"><i id="'+id+'F" style="position:absolute;left:0;top:2px;bottom:2px;border-radius:10px;background:linear-gradient(90deg,rgba(90,140,160,.35),rgba(70,120,150,.6));display:none"></i>'+
  '<i id="'+id+'Z" style="position:absolute;top:2px;bottom:2px;background:rgba(110,160,125,.62);border-left:2.5px solid #2f5a3e;border-right:2.5px solid #2f5a3e"></i>'+
  '<i id="'+id+'A" style="position:absolute;top:-8px;bottom:-4px;width:3px;margin-left:-1.5px;background:#b4452c;border-radius:1px"><b style="position:absolute;top:-7px;left:-5px;border:6.5px solid transparent;border-top:8px solid #b4452c"></b></i></div>'+
  '<div style="position:relative;height:20px;font:9px Georgia,serif;color:#5a4a38;margin-top:1px">'+[0,25,50,75,100].map(tic).join('')+fougere(12.5)+fougere(87.5)+'</div>'}
function jauge657(){let d=document.getElementById('gue657');if(!d){d=document.createElement('div');d.id='gue657';/* à droite, sous la carte et au-dessus du bandeau : le héros et les galets restent visibles */d.style.cssText='position:fixed;right:max(12px,env(safe-area-inset-right,0px));bottom:118px;z-index:70;width:min(360px,86vw);padding:8px 14px 8px;transform-origin:right bottom;border-radius:18px;background:'+PAP657+';border:1px solid #b8a27a;color:#3a2e22;font:14px Georgia,serif;pointer-events:none;box-shadow:0 10px 30px rgba(0,0,0,.45)';
 d.innerHTML='<div id="gueT657" style="text-align:center;font:600 15px Georgia,serif;margin-bottom:2px;color:#2a2016"></div>'+barre657('gueE657','⚖ L’équilibre sur le galet — Q ← → D')+barre657('gueV657','🎯 Viser le galet suivant — Espace')+barre657('gueR657','🌊 La rivière — sa poussée déplace la zone')+
  '<div style="text-align:center;margin-top:2px"><span id="gueS657" style="display:inline-block;min-width:110px;padding:4px 16px;border-radius:14px;font:700 13px Georgia,serif;color:#fff8ec;opacity:0;transition:opacity .2s"></span></div><div id="gueC657" style="text-align:center;margin-top:4px;font:italic 12px Georgia,serif;opacity:.8"></div>';document.body.appendChild(d)}return d}
function pose657(id,x,z0,z1){const a=document.getElementById(id+'A'),z=document.getElementById(id+'Z'),p=document.getElementById(id+'P'),f=document.getElementById(id+'F');if(a)a.style.left=(x*100)+'%';if(z&&z0!=null){z.style.left=(z0*100)+'%';z.style.width=((z1-z0)*100)+'%'}if(p)p.textContent=Math.round(x*100)+' %';
 if(f&&id==='gueR657'){f.style.display='';f.style.width=(x*100)+'%'}}
function statut657(t,ok){const s=document.getElementById('gueS657');if(!s)return;s.textContent=t;s.style.background=ok?'#4a7a52':'#b4452c';s.style.opacity=1;clearTimeout(statut657.t);statut657.t=setTimeout(()=>{s.style.opacity=0},1000)}
function gueFin657(I,msg){const G=G657.on;if(!G)return;G657.on=null;try{I.pause=0;I.h.yo=0}catch(e){}const d=document.getElementById('gue657');if(d)setTimeout(()=>d.remove(),msg&&/Plouf/.test(msg)?900:300);if(msg)try{incMsg287(msg)}catch(e){}}
function tombe657(I,pourquoi){const G=G657.on,h=I.h;if(!G||G657.vol)return;statut657(/roulé|déséquilibre/.test(pourquoi||'')?'Glissé sur la pierre !':'Plouf, dans la ravine !',false);const cible=G657.k<G.galets.length?G.galets[G657.k]:G657.fin,mx=(h.x+cible.x)/2+G.tx*.5,mz=(h.z+cible.z)/2+G.tz*.5,dep={x:h.x,z:h.z,y:I.hAt(h.x,h.z)+(h.yo||0)};
 G657.vol={t0:performance.now(),d:450,dep,arr:{x:mx,z:mz,y:eauY657(I,mx,mz)-.4},fin:()=>{try{if(I.endu!=null)I.endu=Math.max(0,I.endu-10)}catch(e){}const a=G657.debut;h.x=a.x;h.z=a.z;h.yo=0;gueFin657(I,'Plouf ! '+pourquoi+' Vous voilà trempé ; le courant vous ramène sur la rive.')}}}
function gueSaut657(I){const G=G657.on;if(!G||G657.vol)return;const x=G657.x,ok=x>=G657.z0&&x<=G657.z1,eq=G657.k===0||(G657.e>=.3&&G657.e<=.7);
 if(!ok){tombe657(I,'L’aiguille de visée était hors du vert.');return}if(!eq){tombe657(I,'Vous étiez en déséquilibre au moment de sauter.');return}
 statut657('Bien posé !',true);const cible=G657.k<G.galets.length?G.galets[G657.k]:G657.fin,h=I.h,dep={x:h.x,z:h.z,y:I.hAt(h.x,h.z)+(h.yo||0)};
 G657.vol={t0:performance.now(),d:380,dep,arr:{x:cible.x,z:cible.z,y:cible.y!=null?cible.y:I.hAt(cible.x,cible.z)},fin:()=>{G657.k++;G657.e=.5;G657.ev=(Math.random()-.5)*.2;if(G657.k>G.galets.length){I.gue657n=(I.gue657n||0)+1;h.yo=0;gueFin657(I,'Traversée à pieds secs, de galet en galet.')}else majZone657(I)}}}
function majZone657(I){const G=G657.on;const prev=G657.k===0?G657.debut:G.galets[G657.k-1],nx=G657.k<G.galets.length?G.galets[G657.k]:G657.fin,dist=Math.hypot(nx.x-prev.x,nx.z-prev.z);
 const g=(typeof genre656==='function'&&I.h.d)?genre656(I.h.d.m):'neutre';G657.agile=g==='enfant'||g==='marron'?1:g==='age'?-1:0;G657.demi=Math.max(.06,Math.min(.16,.11+G657.agile*.03-(dist-1.15)*.08));
 const t=document.getElementById('gueT657'),gm=G657.k>0&&G.galets[G657.k-1];if(t)t.innerHTML=(G657.k===0?'Au bord de l’eau':'Sur le galet '+G657.k+' / '+G.galets.length+(gm&&gm.mouille?' — <b>mouillé, il glisse</b>':''))+' → '+(G657.k>=G.galets.length?'la rive':'galet '+(G657.k+1));
 const e=document.getElementById('gueE657A');if(e)e.parentElement.parentElement&&(e.parentElement.style.opacity=G657.k===0?.35:1)}
function gueDebut657(I,G,sens){const h=I.h;G657.on=G;G657.k=0;G657.t0=performance.now();G657.e=.5;G657.ev=0;const a=sens>0?G.a:G.b,b=sens>0?G.b:G.a;if(G.sens!==sens){G.galets.reverse();G.sens=sens}G657.debut=a;G657.fin={x:b.x,z:b.z,y:null};
 h.x=a.x;h.z=a.z;h.ang=Math.atan2(b.x-a.x,b.z-a.z);I.pause=1;jauge657();let pl=false;try{pl=typeof pluie==='function'&&pluie()}catch(e){}G657.w=G.courant*(pl?1.4:1);G657.pl=pl;
 const c=document.getElementById('gueC657');if(c)c.textContent='Courant '+(G657.w<1.5?'doux : les aiguilles vont lentement':G657.w<2.1?'franc':'vif : tout bouge vite')+(pl?' · il pleut, les galets glissent':'');majZone657(I)}
addEventListener('keydown',e=>{try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.h||I.duel)return;const q=(e.key||'').toLowerCase();if(G657.on&&/^(arrowleft|arrowright|q|a|d)$/.test(q)){e.preventDefault();e.stopImmediatePropagation();G657.ev+=(/left|^q$|^a$/.test(q)?-1:1)*.22;return}
 if(e.key!==' '&&e.code!=='Space')return;
 if(G657.on){e.preventDefault();e.stopImmediatePropagation();gueSaut657(I);return}
 const G=G657.pres;if(G&&!I.pause){e.preventDefault();e.stopImmediatePropagation();gueDebut657(I,G.G,G.sens)}}catch(_){}},true);
{const b0=incBoucle287;incBoucle287=function(){const r=b0.apply(this,arguments);try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.h||!I.hAt||I.duel)return r;const L=gues657(I),h=I.h,now=performance.now();
 if(G657.on&&G657.I!==I){G657.on=null}G657.I=I;
 if(G657.on){const t=(now-G657.t0)/1000,dt=Math.min(.05,(now-(G657.tf||now))/1000);G657.tf=now;
  // la rivière : une poussée qui monte et retombe lentement, plus vite quand le courant est vif
  G657.r=.5+.3*Math.sin(t*.55*G657.w+1.3)+.12*Math.sin(t*1.7*G657.w);
  // viser : l'aiguille balance de gauche à droite ; la zone verte est poussée par la rivière
  G657.x=.5+.47*Math.sin(t*G657.w*1.5);const c=.5+(G657.r-.5)*.5;G657.z0=Math.max(.02,c-G657.demi);G657.z1=Math.min(.98,c+G657.demi);
  // l'équilibre (sur un galet) : le galet bouge, la rivière pousse ; ← → pour se rattraper ; au bord de la jauge, on tombe
  if(G657.k>0&&!G657.vol){const gm=G657.on.galets[G657.k-1],mo=G657.pl||(gm&&gm.mouille);if(mo&&Math.random()<.4*dt)G657.ev+=(Math.random()<.5?-1:1)*.55;/* galet mouillé : il glisse par à-coups */G657.ev+=((Math.random()-.5)*(mo?1.6:1.1)*(1-G657.agile*.15)+(G657.r-.5)*.9)*dt;G657.ev*=Math.pow(.6,dt);G657.e+=G657.ev*dt*2.2;if(G657.e<.04||G657.e>.96){tombe657(I,'Le galet a roulé sous vos pieds.')}}
  pose657('gueV657',G657.x,G657.z0,G657.z1);pose657('gueR657',Math.max(0,Math.min(1,G657.r)),.35,.65);pose657('gueE657',Math.max(0,Math.min(1,G657.e)),.3,.7);
  const V=G657.vol;if(V){const u=Math.min(1,(now-V.t0)/V.d),y=V.dep.y+(V.arr.y-V.dep.y)*u+Math.sin(Math.PI*u)*.55;h.x=V.dep.x+(V.arr.x-V.dep.x)*u;h.z=V.dep.z+(V.arr.z-V.dep.z)*u;h.yo=y-I.hAt(h.x,h.z);if(u>=1){G657.vol=null;V.fin()}}
  else{const p=G657.k===0?G657.debut:G657.on.galets[G657.k-1];if(p&&p.y!=null)h.yo=p.y-I.hAt(h.x,h.z)}return r}
 // au bord d'un gué : l'invitation
 G657.pres=null;for(const G of L){const da=Math.hypot(h.x-G.a.x,h.z-G.a.z),db=Math.hypot(h.x-G.b.x,h.z-G.b.z);if(da<1.8||db<1.8){G657.pres={G,sens:da<db?1:-1};try{invite432(['Espace'],'Traverser sur les galets',400)}catch(e){try{incMsg287('Espace : traverser sur les galets')}catch(x){}}break}}}catch(e){}return r}}

// ---------- 12/12, l'auteur : « glisser blesse ; plus on reste dans la rivière, plus il fait froid, surtout en hauteur ; ça ralentit beaucoup la marche » ----------
// · Glisser d'un galet (perte d'équilibre) blesse : une écorchure, un genou cogné (blessure +25 %) ; elle se referme en deux minutes environ.
// · Le froid monte tant qu'on a les pieds dans la rivière, d'autant plus vite qu'on est haut (×1 au bord de mer, ×2,5 vers 1 500 m) ;
//   une chute dans l'eau le fait monter d'un coup. Hors de l'eau, il retombe lentement.
// · Froid et blessure ralentissent la marche (jusqu'à −55 % transi, −30 % blessé) ; la jauge du haut les montre.
function froid657(I){return Math.max(.3,(1-.55*Math.min(1,I.froid657||0))*(1-.3*Math.min(1,I.blesse657||0)))}
{const t0=tombe657;tombe657=function(I,pourquoi){const r=t0.apply(this,arguments);try{I.froid657=Math.min(1,(I.froid657||0)+.15);if(/roulé|déséquilibre/.test(pourquoi||'')){I.blesse657=Math.min(1,(I.blesse657||0)+.25);setTimeout(()=>{try{incMsg287('En glissant, vous vous êtes écorché le genou sur la pierre : vous boitez un peu.')}catch(e){}},1600)}}catch(e){}return r}}
{const b0=incBoucle287;incBoucle287=function(){const r=b0.apply(this,arguments);try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.h||I.duel)return r;const now=performance.now(),dt=Math.min(.1,(now-(I.tf657||now))/1000);I.tf657=now;
 const h=I.h,dansEau=!!(I.riv&&I.riv.length&&typeof eau290==='function'&&eau290(I,h.x,h.z)<0&&!G657.on)/* sur les galets ou en l'air au-dessus de l'eau : pieds secs */,alt=I.altR?Math.max(0,I.altR(h.x,h.z)):0,fa=1+Math.min(1.5,alt/1000);
 const f0=I.froid657||0;if(dansEau)I.froid657=Math.min(1,f0+dt*.035*fa);else I.froid657=Math.max(0,f0-dt*.006);I.blesse657=Math.max(0,(I.blesse657||0)-dt*.002);
 [[.3,'Vous avez froid : l’eau de la ravine engourdit les jambes.'],[.6,'Vous grelottez ; la marche ralentit beaucoup.'],[.9,'Le froid vous transit : sortez de l’eau, trouvez du soleil ou un feu.']].forEach(([s,m])=>{if(f0<s&&I.froid657>=s)try{incMsg287(m)}catch(e){}})}catch(e){}return r}}
