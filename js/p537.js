// ===== p537 : un seul jeu d'infiltration. L'espion des Hauts et les commandos d'outre-mer se jouent de la même façon, dans le même
// moteur — celui de l'espion, en 3D — avec ce que le commando apportait : l'équipe (1, 2, 3, Tab ou clic), la compétence de chacun
// sur Espace, ramper (C) et le plan (M).
//  · Mêmes touches partout : ZQSD ou flèches, clic au sol ; Espace = la compétence (couteau de dos, fronde vers le pointeur, brume,
//    nage, mèche) ; E = ouvrir une porte fermée 🔒 (2 s sans bouger) ; C = ramper ; F = tirer avec un fusil ramassé ; M = le plan ;
//    clic droit glissé = tourner ; molette = zoom vers le pointeur ; Échap = quitter. Chaque action a aussi son bouton, en bas.
//  · Mêmes règles partout : cônes de vue (jaunes ; rouge pour le maître), buissons et cannes qui cachent, douze secondes de jeu pour
//    observer, un premier cri qui n'est pas la fin (les gardes cherchent et voient plus loin), une seconde alerte qui fait échouer ;
//    le déguisement trompe les gardes, jamais le maître ; la nuit, on ne voit que ce qui est proche.
//  · Les portes (« = » portail, « D » serrure) s'ouvrent pour tous : deux missions (la batterie de 1809, « Chercher les siens »)
//    avaient leur objectif derrière une porte que rien n'ouvrait.
//  · Les captifs délivrés filent vraiment vers la sortie (ils restaient sur place). =====
const INF537={T:2.4,cur:null};
// v660 : là où l'on ne peut pas aller, une croix rouge à l'endroit cliqué (au lieu du message « On ne passe pas par là »)
function croix660(x,y,t){try{const d=document.createElement('div');d.className='x660';d.style.left=x+'px';d.style.top=y+'px';if(t)d.innerHTML='<small>'+t+'</small>';document.body.appendChild(d);setTimeout(()=>d.remove(),950)}catch(e){}}
const ROLE537={couteau:'couteau : Espace, de dos',pierre:'fronde : Espace vers le pointeur',brume:'brume : Espace, 4 s invisible',nage:'nage : passe l’eau',sabot:'mèche : rester sur ✦'};
function th537(lieu){return /Inde|Madras|Port-Louis|Yémen|Moka/i.test(lieu)?'chaux':/Mozambique|nuit|conte|Fournaise|grotte|Cilaos|Mafate|Salazie|Dimitile|Cimendef|Piton|Bras/i.test(lieu)?'pieux':'pierre'}
// une mission, d'où qu'elle vienne, sous une seule forme
function mission537(src,k){
 if(src==='esp'){const D=(typeof ESP279!=='undefined'&&(ESP279.M[k]||ESP279.M.registre));if(!D)return null;
  return {src,k,n:D.n,lieu:D.lieu,t:D.t,map:D.map,g:D.g||[],m:D.m||null,but:{fusils:'rite',geole:'libre1',messager:'mot'}[k]||D.but||'doc',nuit:!!D.fog,
   her:[{k:'espion',n:'L’espion',sk:'couteau',mod:'jeune_pagne'}],ennemi:null,th:'pieux',decor:'habitation',sur:'L’espion des Hauts'}}
 const D=typeof CMD!=='undefined'&&CMD.M[k];if(!D)return null;const HER=CMD.HER,nm=(typeof NOMS441!=='undefined'&&NOMS441[k])||{};
 return {src,k,n:D.n,lieu:D.lieu,t:D.t,map:D.map,g:D.g||[],m:null,but:D.but,nuit:/nuit|conte|cimeti/i.test(D.lieu+' '+D.n)||k==='morne',lune:k==='morne',fuite:k==='morne',
  her:D.her.map(hk=>{const x=nm[hk]||[HER[hk].n,HER[hk].sk];return {k:hk,n:x[0],sk:HER[hk].sk,mod:hk==='myst'&&/kal/.test(k)?'conte_kal':((D.mod&&D.mod[hk])||(typeof MOD441!=='undefined'&&MOD441[hk])||'jeune_pagne')}}),
  ennemi:D.ennemi||(/Madras|Inde/.test(D.lieu)?'anglais':null),th:th537(D.lieu),decor:/cimeti/i.test(D.lieu+' '+D.n)?'cimetiere':'brousse',sur:D.sur||'Commandos d’outre-mer'}}
// les commandes, pour l'écran d'avant-mission (les mêmes pour toutes)
function cmd537(src,k){const D=mission537(src,k);if(!D)return [];const L=['ZQSD ou ↑↓ : marcher · ←→ ou clic droit glissé : tourner · Maj : courir (on vous entend à trois pas) · clic au sol : y aller','V : vue derrière le personnage (comme dans les incarnations) ou vue du dessus'];if(D.her.length>1)L.push('1, 2, 3, Tab ou clic sur un équipier : le choisir');
 L.push('Courir s’entend ; la nuit, hors du rond des lanternes, on n’est vu que de près ; un garde qui trouve un corps met toute la garde en éveil'); L.push('Espace : la compétence de l’équipier — '+[...new Set(D.her.map(h=>({couteau:'le couteau (de dos)',pierre:'la fronde (vers le pointeur)',brume:'la brume (4 s invisible)',nage:'la nage (il passe l’eau)',sabot:'la mèche (rester sur ✦)'}[h.sk])))].join(' · '));
 L.push('E à côté d’une porte 🔒 : l’ouvrir (2 s, sans bouger) · C : ramper — buissons et cannes cachent');
 if(D.map.some(r=>r.includes('F')))L.push('F : le fusil, si vous l’avez ramassé — un coup, et tout le monde l’entend');
 if(D.map.some(r=>r.includes('V')))L.push('Les habits : se déguiser en cafre de champ ou de maison (le maître, lui, vous reconnaîtra)');
 L.push('M : le plan — les rondes, les cônes, l’objectif ; le jeu attend pendant que vous le lisez','Un premier cri n’est pas la fin : les gardes cherchent ; à la seconde alerte, la mission échoue','Molette : rapprocher ou éloigner la caméra · Échap : quitter');return L}
function infil537(src,k,fin){const D=mission537(src,k);if(!D){if(fin)fin({ok:false,mission:k});return}
 const T=INF537.T;window.BTUON=1;
 const el=document.createElement('div');el.id='cmd441';el.dataset.src=src;el.style.cssText='position:fixed;inset:0;z-index:96;background:#000;color:#f2ead6;font:14px system-ui;user-select:none';
 el.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;display:block"></canvas><div id="cN441" style="position:absolute;inset:0;pointer-events:none"></div><div id="ov660" style="position:absolute;inset:0;pointer-events:none;overflow:hidden"></div>'+
  '<div style="position:absolute;left:0;right:0;top:0;padding:8px 12px;background:#14110ddd;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b>🕵 '+D.n+'</b><small style="opacity:.75">'+D.lieu+'</small><span id="cI441" style="margin-left:auto"></span><button class="bt sec" id="cQ441" style="margin:0">Quitter</button></div>'+
  '<div id="cD441" style="position:absolute;left:50%;top:48px;transform:translateX(-50%);width:220px;height:8px;background:#0008;border-radius:4px;overflow:hidden"><i style="display:block;height:100%;width:0;background:#d83a26"></i></div>'+
  '<div id="cP441" style="position:absolute;left:0;right:0;bottom:0;padding:8px 12px;background:#14110ddd"></div>';
 document.body.appendChild(el);
 const stl=document.createElement('style');stl.textContent='#radio222,#radio222p,#fig263b,#jour90,#aube90,#mus438b{display:none!important}'+
  '#cP441 .por{display:inline-flex;flex-direction:column;align-items:flex-start;padding:5px 10px;margin:0 6px 4px 0;border:2px solid #6a5a40;border-radius:8px;background:#221c14;color:#f2ead6;cursor:pointer;font:13px system-ui}'+
  '#cP441 .por.on{border-color:#e8be5a;box-shadow:0 0 10px rgba(232,190,90,.6)}#cP441 .a537{margin:0 2px 4px 0;width:auto;display:inline-block}#cP441 .a537.on{border-color:#e8be5a;color:#ffe2a0}'+/* v660 : les actions en médaillons (remarque de l’auteur, Marrons du Morne) */'#cP441 .rg660{display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap}#cP441 .meds660{display:flex;gap:10px;align-items:flex-end;margin:0 auto;flex-wrap:wrap;justify-content:center}'+'#cP441 .md660{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;background:none;border:0;padding:0;cursor:pointer;color:#efe2c4;font:11px Georgia,serif}'+'#cP441 .md660 i{position:relative;display:grid;place-items:center;width:54px;height:54px;border-radius:50%;font-style:normal;font-size:24px;background:radial-gradient(circle at 38% 32%,#4a3c28,#1c150d 72%);border:2px solid #a8864a;box-shadow:inset 0 0 0 3px rgba(0,0,0,.35),0 3px 10px rgba(0,0,0,.55);overflow:hidden;transition:transform .15s,border-color .2s,box-shadow .2s}'+'#cP441 .md660 i::after{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(rgba(10,8,6,.72) calc(var(--cd,0)*1turn),transparent 0)}'+'#cP441 .md660:hover i{transform:translateY(-2px);border-color:#e8be5a}#cP441 .md660.on i{border-color:#f0c860;box-shadow:inset 0 0 0 3px rgba(0,0,0,.35),0 0 14px rgba(240,200,96,.75)}'+'#cP441 .md660.pret i{border-color:#f0c860;animation:pret660 1.2s ease-in-out infinite}@keyframes pret660{50%{box-shadow:inset 0 0 0 3px rgba(0,0,0,.35),0 0 18px rgba(240,200,96,.9)}}'+'#cP441 .md660.eteint i{filter:grayscale(.8) brightness(.7)}#cP441 .md660 b{position:absolute;right:-4px;top:38px;min-width:18px;padding:0 4px;border-radius:9px;background:#e8be5a;color:#1a120a;font:700 10px system-ui;line-height:16px;text-align:center;z-index:2}'+'#cP441 .md660 small{opacity:.85;max-width:84px;text-align:center;line-height:1.15}#cP441 .md660.p660 i{width:40px;height:40px;font-size:17px}#cP441 .md660.p660 b{top:26px}'+'#cP441 .q660{width:30px;height:30px;border-radius:50%;border:1.5px solid #a8864a;background:#1c150d;color:#e8be5a;font:700 15px Georgia,serif;cursor:pointer;flex:none}#cP441 .q660.on{background:#e8be5a;color:#1a120a}'+'.x660{position:fixed;z-index:120;pointer-events:none;width:34px;height:34px;margin:-17px 0 0 -17px;animation:x660 .9s ease-out forwards}.x660::before,.x660::after{content:"";position:absolute;left:15px;top:0;width:4px;height:34px;border-radius:2px;background:#d8321e;box-shadow:0 0 6px rgba(0,0,0,.6)}.x660::before{transform:rotate(45deg)}.x660::after{transform:rotate(-45deg)}'+'.x660 small{position:absolute;left:50%;top:38px;transform:translateX(-50%);white-space:nowrap;font:12px Georgia,serif;color:#ffe0d0;text-shadow:0 1px 3px #000}@keyframes x660{0%{transform:scale(.4);opacity:0}20%{transform:scale(1.1);opacity:1}70%{opacity:1}100%{transform:scale(1);opacity:0}}'+'#ov660 u{position:absolute;text-decoration:none;transform:translate(-50%,-100%);font:900 26px Georgia,serif;text-shadow:0 0 3px #000,0 2px 6px rgba(0,0,0,.8);pointer-events:none}#ov660 u.q{color:#f4d03a}#ov660 u.ex{color:#e8321e;font-size:32px;animation:ex660 .5s ease-in-out infinite alternate}#ov660 u.dg{font-size:28px;filter:drop-shadow(0 0 6px rgba(255,220,120,.9))}@keyframes ex660{to{transform:translate(-50%,-112%) scale(1.12)}}@keyframes hs660{0%{opacity:1}100%{opacity:0}}'+'#cmd441 .bd660{position:absolute;left:0;right:0;height:0;background:#000;z-index:8;transition:height .8s}#cmd441 .bd660.h{top:0}#cmd441 .bd660.b{bottom:0}#cmd441.cine660 .bd660{height:13%}'+'#cmd441 .leg660{position:absolute;left:50%;bottom:15%;transform:translateX(-50%);z-index:9;width:min(760px,90vw);text-align:center;color:#f2ead6;opacity:0;transition:opacity 1.2s;text-shadow:0 2px 8px #000}#cmd441 .leg660.on{opacity:1}#cmd441 .leg660 b{display:block;font:700 26px Georgia,serif;letter-spacing:.04em;color:#f4d27a}#cmd441 .leg660 small{display:block;margin-top:6px;font:italic 13px Georgia,serif;opacity:.9}'+'#cmd441 .pas660{position:absolute;right:16px;bottom:calc(13% + 10px);z-index:10;background:rgba(0,0,0,.5);color:#f2ead6;border:1px solid #a8864a;border-radius:14px;padding:4px 12px;font:13px Georgia,serif;cursor:pointer}';document.head.appendChild(stl);
 const cv=el.querySelector('canvas');let R;try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){el.remove();stl.remove();window.BTUON=0;return src==='esp'?ESP279.ouvrir(k,fin):CMD.ouvrir(k,fin)}
 R.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
 // ---------- la carte ----------
 const MP=D.map.map(r=>r.split('')),RW=MP[0].length,RH=MP.length,hs=[];MP.forEach((r,y)=>r.forEach((c,x)=>{if(c==='h'){hs.push([x,y]);r[x]='.'}}));
 const tile=(a,b)=>(MP[b]&&MP[b][a])||'#',dur=c=>c==='#'||c==='='||c==='c'||c==='M'||c==='E'||c==='K'||c==='D',porte=c=>c==='='||c==='D';
 const passe=(h,a,b)=>{const c=tile(a,b);if(dur(c))return false;if(c==='~')return h.sk==='nage';return true};
 const wx=x=>(x-RW/2)*T,wz=y=>(y-RH/2)*T,nuit=D.nuit;
 // ---------- la scène ----------
 const SC=new THREE.Scene(),sky=nuit?0x0b1020:0x9fbfc8;R.setClearColor(sky);SC.fog=new THREE.Fog(sky,nuit?42:90,nuit?95:200);const cam=new THREE.PerspectiveCamera(46,1,.1,400);
 SC.add(new THREE.HemisphereLight(nuit?0x6a7a9a:0xe8f0e8,nuit?0x101418:0x3a3a2a,nuit?.6:.95));const sun=new THREE.DirectionalLight(nuit?0xa8b8e0:0xfff0d0,nuit?.5:.85);sun.position.set(-30,60,20);SC.add(sun);
 /* v660 : au Morne, la nuit est claire — lune basse, lumière froide (les gardes portent leurs lanternes) */
 if(D.lune){sun.color.setHex(0x9fb4e8);sun.intensity=.75;sun.position.set(-40,55,-35);const lu=new THREE.Mesh(new THREE.CircleGeometry(4,32),new THREE.MeshBasicMaterial({color:0xf4f0dc,fog:false})),ha=new THREE.Mesh(new THREE.CircleGeometry(10,32),new THREE.MeshBasicMaterial({color:0x8a9ac8,transparent:true,opacity:.16,fog:false,depthWrite:false}));
  lu.position.set(-80,52,-100);ha.position.set(-80.5,52,-100.5);lu.lookAt(0,10,0);ha.lookAt(0,10,0);SC.add(lu);SC.add(ha)}
 const M=c=>new THREE.MeshLambertMaterial({color:c});let sd=13;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 {const COTE0=/Maurice|Mozambique|Port-Louis|Madras|Inde, 1746|Saint-Paul|Saint-Pierre|Sainte-Suzanne|Saint-André/i.test(D.lieu);const g=new THREE.PlaneGeometry(RW*T+100,RH*T+100,30,20).rotateX(-Math.PI/2),pa=g.attributes.position,col=new Float32Array(pa.count*3);
  for(let i=0;i<pa.count;i++){const x=pa.getX(i),z=pa.getZ(i),n=.9+.15*Math.sin(x*.6)*Math.cos(z*.5),de=Math.abs(x)<RW*T/2&&Math.abs(z)<RH*T/2;col.set(D.th==='lave'?[.17*n+.02*Math.sin(x*2.3+z*.7),.16*n,.15*n]:de?[.44*n,.36*n,.25*n]:/Yémen|Inde|Madras/i.test(D.lieu)?[.42*n,.36*n,.22*n]:[.18*n,.28*n,.14*n],i*3)}
  /* v664 (l'auteur : « fait varier les textures dans tout le jeu ») : le sol a sa matière — terre de forêt, sable de côte, latérite des habitations,
     cendre des tunnels — répétée sans se voir (la variation de p629 s'y applique) ; les teintes du dessus gardent les zones */
  let mp=null;try{if(typeof tx125==='function'){const kk=D.th==='lave'?'burned_ground_01':D.decor==='habitation'?'red_laterite_soil_stones':COTE0?'coast_sand_01':'leaves_forest_ground';mp=tx125(kk,26)}}catch(e){}
  if(mp)for(let i=0;i<col.length;i++)col[i]=Math.min(1,col[i]*1.9);
  g.setAttribute('color',new THREE.BufferAttribute(col,3));SC.add(new THREE.Mesh(g,new THREE.MeshLambertMaterial(mp?{vertexColors:true,map:mp}:{vertexColors:true})))}
 const TH=D.th,COTE=/Maurice|Mozambique|Port-Louis|Madras|Inde, 1746|Saint-Paul|Saint-Pierre|Sainte-Suzanne|Saint-André/i.test(D.lieu);
 const MUR={pierre:M(0x5a5650),chaux:M(0xe6dcc6),pieux:M(0x6a4e32)},CHAP={pierre:M(0x4a4640),chaux:M(0xa84a2e),pieux:M(0x5a4028)};
 const bord=(i,j)=>i===0||j===0||i===RW-1||j===RH-1;
 // le portail de l'enceinte : au plus près de la sortie
 const PORTAIL=[];{const ref=(()=>{for(let j=0;j<RH;j++)for(let i=0;i<RW;i++)if(MP[j][i]==='X')return [i,j];return hs[0]||[1,1]})();let best=null,bd=1e9;
  for(let j=0;j<RH;j++)for(let i=0;i<RW;i++){if(!bord(i,j)||((i===0||i===RW-1)&&(j===0||j===RH-1)))continue;const ni=i===0?1:i===RW-1?RW-2:i,nj=j===0?1:j===RH-1?RH-2:j;if(MP[nj][ni]!=='.'&&MP[nj][ni]!=='X')continue;const d=Math.hypot(i-ref[0],j-ref[1]);if(d<bd){bd=d;best=[i,j]}}
  if(best)PORTAIL.push(best)}
 const estPortail=(i,j)=>PORTAIL.some(p=>p[0]===i&&p[1]===j);
 const pierreBloc=(h,lx,lz)=>{const g=new THREE.Group();let y=0;while(y<h-.05){const eh=.32+rn()*.12;let x=-lx/2;while(x<lx/2-.05){const w=Math.min(lx/2-x,.45+rn()*.5),b=new THREE.Mesh(new THREE.BoxGeometry(w-.04,eh-.04,lz),new THREE.MeshLambertMaterial({color:new THREE.Color(0x5a5650).offsetHSL(0,0,(rn()-.5)*.12)}));b.position.set(x+w/2,y+eh/2,0);g.add(b);x+=w}y+=eh}
  const cp=new THREE.Mesh(new THREE.BoxGeometry(lx+.08,.12,lz+.1),CHAP.pierre);cp.position.y=y+.06;g.add(cp);return g};
 const mur=(X,Z,h,ext,i,j)=>{const horiz=j===0||j===RH-1||(!ext&&(tile(i-1,j)==='#'||tile(i+1,j)==='#')),lx=horiz?T:T*.55,lz=horiz?T*.55:T;
  if(TH==='pieux'){const g=new THREE.Group();g.position.set(X,0,Z);const n=7;for(let q=0;q<n;q++){const hh=h+.3+rn()*.5,pi=new THREE.Mesh(new THREE.CylinderGeometry(.15,.17,hh,6),new THREE.MeshLambertMaterial({color:new THREE.Color(0x6a4e32).offsetHSL(0,0,(rn()-.5)*.1)}));const u=(q+.5)/n*T-T/2;pi.position.set(horiz?u:0,hh/2,horiz?0:u);g.add(pi);const po=new THREE.Mesh(new THREE.ConeGeometry(.16,.35,6),pi.material);po.position.set(pi.position.x,hh+.17,pi.position.z);g.add(po)}
   const tr=new THREE.Mesh(new THREE.BoxGeometry(horiz?T:.08,.12,horiz?.08:T),CHAP.pieux);tr.position.set(horiz?0:.18,h*.7,horiz?.18:0);g.add(tr);SC.add(g);return}
  // v587 : les tunnels de lave — des parois de roche brute (basalte bulleux, bourrelets de coulée), pas des murs maçonnés
  if(TH==='lave'){const g=new THREE.Group();g.position.set(X,0,Z);if(!horiz)g.rotation.y=Math.PI/2;const n=3;for(let q=0;q<n;q++){const geo=new THREE.IcosahedronGeometry(1,1),pa=geo.attributes.position,v=new THREE.Vector3();
    for(let k=0;k<pa.count;k++){v.fromBufferAttribute(pa,k);const f=.78+rn()*.38;pa.setXYZ(k,v.x*f,v.y*f,v.z*f)}geo.computeVertexNormals();const hh=h*(1.05+rn()*.45),w=T/n*1.25;
    const ro=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:new THREE.Color(0x524a44).offsetHSL(0,0,(rn()-.5)*.08),flatShading:true}));ro.scale.set(w*.62,hh*.55,T*.42);ro.position.set((q+.5)/n*T-T/2,hh*.45,(rn()-.5)*.3);ro.rotation.set(rn()*.4,rn()*3,rn()*.3);g.add(ro);
    if(rn()<.18){const f=new THREE.Mesh(new THREE.BoxGeometry(w*.5,.05,.06),new THREE.MeshBasicMaterial({color:0xff7a30}));f.position.set(ro.position.x,.2+rn()*hh*.6,T*.2);f.rotation.z=(rn()-.5)*.6;g.add(f)}}
   const lip=new THREE.Mesh(new THREE.BoxGeometry(T*1.05,.25,T*.5),new THREE.MeshLambertMaterial({color:0x3e3834,flatShading:true}));lip.position.y=h*1.05+.1;lip.rotation.x=(rn()-.5)*.2;g.add(lip);SC.add(g);return}
  if(TH==='pierre'){const g=pierreBloc(h,T,horiz?lz:lx);g.position.set(X,0,Z);if(!horiz)g.rotation.y=Math.PI/2;SC.add(g);return}
  const b=new THREE.Mesh(new THREE.BoxGeometry(lx,h,lz),MUR.chaux);b.position.set(X,h/2,Z);SC.add(b);const cp=new THREE.Mesh(new THREE.BoxGeometry(lx+.2,.18,lz+.2),CHAP.chaux);cp.position.set(X,h+.09,Z);SC.add(cp);
  const so=new THREE.Mesh(new THREE.BoxGeometry(lx+.04,.35,lz+.04),M(0x9a8a74));so.position.set(X,.17,Z);SC.add(so)};
 const cadenas=(X,Z,y)=>{try{const s=txt430('🔒',64);s.position.set(X,y,Z);s.scale.set(1,1,1);SC.add(s);return s}catch(e){return null}};
 const PORTES={},OBJ={};
 // les bâtiments de l'habitation : maison du maître (M), entrepôt (E), cases (K) — un bloc par groupe de cases de la carte
 {const vu={},blocs=[];for(let j=0;j<RH;j++)for(let i=0;i<RW;i++){const c=MP[j][i];if(!'MEK'.includes(c)||vu[i+','+j])continue;const L=[[i,j]];vu[i+','+j]=1;let i0=i,i1=i,j0=j,j1=j;
   for(let q=0;q<L.length;q++){const [a,b]=L[q];i0=Math.min(i0,a);i1=Math.max(i1,a);j0=Math.min(j0,b);j1=Math.max(j1,b);[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const na=a+dx,nb=b+dy;if(tile(na,nb)===c&&!vu[na+','+nb]){vu[na+','+nb]=1;L.push([na,nb])}})}blocs.push({c,i0,i1,j0,j1})}
  blocs.forEach(B=>{const w=(B.i1-B.i0+1)*T-.3,d=(B.j1-B.j0+1)*T-.3,g=new THREE.Group();g.position.set(wx(B.i0+(B.i1-B.i0+1)/2),0,wz(B.j0+(B.j1-B.j0+1)/2));
   if(B.c==='K'){const r=Math.min(w,d)/2;const mu=new THREE.Mesh(new THREE.CylinderGeometry(r*.85,r*.9,1.9,10),M(0x8a6a44));mu.position.y=.95;g.add(mu);const to=new THREE.Mesh(new THREE.ConeGeometry(r*1.15,2.2,10),M(0xc8a868));to.position.y=2.9;g.add(to);const p=new THREE.Mesh(new THREE.PlaneGeometry(.8,1.4),M(0x2a1a10));p.position.set(0,.7,r*.86);g.add(p)}
   else{const h=B.c==='M'?3.4:2.8;const mu=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(B.c==='M'?0xe8dcc4:0x7a5a3a));mu.position.y=h/2;g.add(mu);
    const to=new THREE.Mesh(new THREE.ConeGeometry(Math.SQRT1_2,1,4,1),M(B.c==='M'?0xa84a34:0x5a5a58));to.rotation.y=Math.PI/4;to.scale.set(w*1.08,B.c==='M'?2.4:1.6,d*1.08);to.position.y=h+(B.c==='M'?1.2:.8);g.add(to);
    if(B.c==='M'){for(let q=0;q<Math.floor(w/2.2);q++){const f=new THREE.Mesh(new THREE.PlaneGeometry(.8,1.2),M(0x3a5a6a));f.position.set(-w/2+1.4+q*2.2,1.9,d/2+.01);g.add(f)}const v=new THREE.Mesh(new THREE.BoxGeometry(w+1.6,.25,1.8),M(0x8a7a64));v.position.set(0,.12,d/2+.9);g.add(v)}
    else{for(let q=1;q<6;q++){const l=new THREE.Mesh(new THREE.BoxGeometry(.06,h,d+.02),M(0x4a3420));l.position.set(-w/2+q*w/6,h/2,0);g.add(l)}}}
   SC.add(g)})}
 // les cannes de l'habitation (cachent comme les buissons)
 if(D.decor==='habitation'){let nb=0;for(let j=0;j<RH;j++)for(let i=0;i<RW;i++)if(MP[j][i]==='b')nb++;
  if(nb){const can=new THREE.InstancedMesh(new THREE.BoxGeometry(.06,2.5,.06),M(0x6a9a40),nb*16),fe=new THREE.InstancedMesh(new THREE.PlaneGeometry(.35,.07),new THREE.MeshLambertMaterial({color:0x3e6a28,side:THREE.DoubleSide}),nb*16),m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();let ic=0,s=41;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};
   for(let j=0;j<RH;j++)for(let i=0;i<RW;i++){if(MP[j][i]!=='b')continue;const X=wx(i+.5),Z=wz(j+.5);for(let k2=0;k2<16;k2++){const x=X+(r()-.5)*T*.9,z=Z+(r()-.5)*T*.9,h=.8+r()*.4;e.set((r()-.5)*.25,r()*3,(r()-.5)*.25);q.setFromEuler(e);m.compose(new THREE.Vector3(x,1.25*h,z),q,new THREE.Vector3(1,h,1));can.setMatrixAt(ic,m);e.set(-.9,r()*6,0);q.setFromEuler(e);m.compose(new THREE.Vector3(x,2.3*h,z),q,new THREE.Vector3(1.2,1,1));fe.setMatrixAt(ic++,m)}}
   SC.add(can);SC.add(fe)}}
 const ICONE={doc:'✉',mot:'✉'};
 for(let j=0;j<RH;j++)for(let i=0;i<RW;i++){const c=MP[j][i],X=wx(i+.5),Z=wz(j+.5);
  if(c==='#'&&estPortail(i,j)){MP[j][i]='.';const g=new THREE.Group();g.position.set(X,0,Z);const horiz=j===0||j===RH-1;if(!horiz)g.rotation.y=Math.PI/2;
   const pm=TH==='chaux'?MUR.chaux:TH==='pierre'?M(0x4a4640):M(0x5a4028);for(const s2 of [-1,1]){const p2=new THREE.Mesh(new THREE.BoxGeometry(.45,2.9,.6),pm);p2.position.set(s2*T/2,1.45,0);g.add(p2);
    const v=new THREE.Group();v.position.set(s2*(T/2-.25),0,0);const bat=new THREE.Mesh(new THREE.BoxGeometry(T/2-.3,2.1,.1),M(0x6a4a2a));bat.position.set(-s2*(T/4-.15),1.15,0);v.add(bat);for(let q=0;q<3;q++){const tv=new THREE.Mesh(new THREE.BoxGeometry(T/2-.3,.1,.14),M(0x3a2a1a));tv.position.set(-s2*(T/4-.15),.5+q*.65,0);v.add(tv)}v.rotation.y=s2*1.25*(j===0||i===0?-1:1);g.add(v)}
   if(TH!=='pieux'){const lin=new THREE.Mesh(new THREE.BoxGeometry(T+.6,.35,.7),TH==='chaux'?CHAP.chaux:pm);lin.position.y=3;g.add(lin)}
   const ch=new THREE.Mesh(new THREE.PlaneGeometry(T,3).rotateX(-Math.PI/2),M(0x8a7454));ch.position.set(0,.03,(j===0||i===0?-1:1)*1.5);g.add(ch);SC.add(g);continue}
  if(c==='#'){const ext=bord(i,j);mur(X,Z,ext?2.1+rn()*.2:1.8+rn()*.3,ext,i,j)}
  else if(c==='='){/* un portail de bois barré : il s'ouvre (E) */const horiz=tile(i-1,j)==='#'||tile(i+1,j)==='#'||tile(i-1,j)==='='||tile(i+1,j)==='=';const g=new THREE.Group();g.position.set(X,0,Z);if(!horiz)g.rotation.y=Math.PI/2;
   const bat=new THREE.Mesh(new THREE.BoxGeometry(T,2,.22),M(0x6a4a2a));bat.position.y=1;g.add(bat);for(let q=0;q<2;q++){const tv=new THREE.Mesh(new THREE.BoxGeometry(T,.14,.3),M(0x3a2a1a));tv.position.y=.55+q*.9;g.add(tv)}const dg=new THREE.Mesh(new THREE.BoxGeometry(T*1.08,.12,.28),M(0x3a2a1a));dg.rotation.z=.62;dg.position.y=1;g.add(dg);SC.add(g);PORTES[i+','+j]=[g,cadenas(X,Z,2.6)]}
  else if(c==='D'){const b=new THREE.Mesh(new THREE.BoxGeometry(T,2.3,T),M(0x8a5a2a));b.position.set(X,1.15,Z);SC.add(b);PORTES[i+','+j]=[b,cadenas(X,Z,2.9)]}
  else if(c==='c'&&src==='esp'){/* les murs de la case du commandeur */const b=new THREE.Mesh(new THREE.BoxGeometry(T,2.3,T),M(0x6e5236));b.position.set(X,1.15,Z);SC.add(b)}
  else if(c==='c'&&rn()<.5){const k2=rn();if(k2<.5){for(let q=0;q<3;q++){const t=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,1.05,10),M(0x6a4a2c));t.position.set(X+(q-1)*.75,.52,Z+(q%2)*.3);SC.add(t);for(const yy of [.2,.85]){const ce=new THREE.Mesh(new THREE.TorusGeometry(.43,.03,4,14).rotateX(Math.PI/2),M(0x2a2a2a));ce.position.set(t.position.x,yy,t.position.z);SC.add(ce)}}}
   else{for(let q=0;q<5;q++){const sa=new THREE.Mesh(new THREE.BoxGeometry(.8,.4,.55),M([0xc8b890,0xb8a070,0xd8c8a0][q%3]));sa.position.set(X+(q%3-1)*.7,.2+Math.floor(q/3)*.4,Z+(rn()-.5)*.3);sa.rotation.y=(rn()-.5)*.4;SC.add(sa)}}}
  else if(c==='c'){const b=new THREE.Mesh(new THREE.BoxGeometry(T*.8,T*.6,T*.8),M(0x8a6a44));b.position.set(X,T*.3,Z);SC.add(b);const l=new THREE.Mesh(new THREE.BoxGeometry(T*.82,.06,T*.82),M(0x4a3420));l.position.set(X,T*.3,Z);SC.add(l)}
  else if(c==='b'&&D.decor==='cimetiere'){/* une tombe blanchie à la chaux, sa croix */const t=new THREE.Mesh(new THREE.BoxGeometry(1.1,.5,1.9),M(0xe4ded0));t.position.set(X,.25,Z);SC.add(t);const st=new THREE.Mesh(new THREE.BoxGeometry(.12,1.1,.12),M(0xd8d2c4));st.position.set(X,.95,Z-.75);SC.add(st);const br=new THREE.Mesh(new THREE.BoxGeometry(.55,.12,.12),M(0xd8d2c4));br.position.set(X,1.2,Z-.75);SC.add(br)}
  else if(c==='b'&&D.decor==='brousse'&&typeof arbGeo153==='function'){const nm=TH==='chaux'?'plante_branle':COTE?'plante_vacoa':'plante_ambaville';const bx=X,bz=Z;arbGeo153(nm).then(L=>{if(stop)return;L.forEach(o=>{const mt=(Array.isArray(o.mat)?o.mat:[o.mat]).map(x=>{const c2=x.clone();c2.side=THREE.DoubleSide;return c2});for(let q=0;q<2;q++){const m=new THREE.Mesh(o.ge,mt.length>1?mt:mt[0]);const hh=1.6+Math.random()*.8;m.scale.set(hh*1.3,hh,hh*1.3);m.position.set(bx+(Math.random()-.5)*.9,0,bz+(Math.random()-.5)*.9);m.rotation.y=Math.random()*6;SC.add(m)}})}).catch(()=>{});const s2=new THREE.Mesh(new THREE.IcosahedronGeometry(.8,1),M(0x3e6a2c));s2.position.set(X,.5,Z);SC.add(s2)}
  else if(c==='b'&&D.decor==='brousse'){for(let q=0;q<3;q++){const s=new THREE.Mesh(new THREE.IcosahedronGeometry(.75+rn()*.35,1),M(q%2?0x3e6a2c:0x4f7a34));s.position.set(X+(rn()-.5)*1.1,.7+rn()*.3,Z+(rn()-.5)*1.1);SC.add(s)}}
  else if(c==='~'){const w=new THREE.Mesh(new THREE.PlaneGeometry(T,T).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({color:0x2f6a8a}));w.position.set(X,.04,Z);SC.add(w)}
  else if(c==='g'){/* une lanterne sur son poteau */const p=new THREE.Mesh(new THREE.CylinderGeometry(.06,.08,2.2,6),M(0x3a2a1a));p.position.set(X,1.1,Z);SC.add(p);const l=new THREE.Mesh(new THREE.SphereGeometry(.18,10,8),new THREE.MeshBasicMaterial({color:0xffd27a}));l.position.set(X,2.3,Z);SC.add(l);if(nuit){const L=new THREE.PointLight(0xffc870,.9,8);L.position.set(X,2.3,Z);SC.add(L)}}
  else if(c==='O'){const g=new THREE.Group();g.position.set(X,0,Z);const but=D.but;
   if(but==='free'||but==='libre1'){for(let q=0;q<8;q++){const a=q/8*6.28,p=new THREE.Mesh(new THREE.CylinderGeometry(.05,.06,1.8,5),M(0x5a3a22));p.position.set(Math.cos(a)*1,.9,Math.sin(a)*1);g.add(p)}}
   else if(but==='sabot'||(but==='rite'&&src==='esp')){for(let q=0;q<4;q++){const t=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,.8,10),M(0x5a3a22));t.position.set((q%2-.5)*.8,.4,(Math.floor(q/2)-.5)*.8);g.add(t)}}
   else if(but==='vol'){for(let q=0;q<2;q++){const p=new THREE.Mesh(new THREE.CylinderGeometry(.2,.15,.35,8),M(0x9a5a34));p.position.set(q*.6-.3,.18,0);g.add(p);const f=new THREE.Mesh(new THREE.IcosahedronGeometry(.3,0),M(0x3f7a2a));f.position.set(q*.6-.3,.6,0);g.add(f)}}
   else if(but==='doc'||but==='mot'){const t=new THREE.Mesh(new THREE.BoxGeometry(1,.08,.6),M(0x6a4a2a));t.position.y=.75;g.add(t);for(const [a,b] of [[-.4,-.22],[.4,-.22],[-.4,.22],[.4,.22]]){const p=new THREE.Mesh(new THREE.BoxGeometry(.06,.75,.06),M(0x4a3420));p.position.set(a,.37,b);g.add(p)}}
   else{const a=new THREE.Mesh(new THREE.BoxGeometry(1.2,.7,.7),M(0x6a5a4a));a.position.y=.35;g.add(a)}
   const an=new THREE.Mesh(new THREE.RingGeometry(1.1,1.4,24).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:.75}));an.position.y=.05;g.add(an);
   try{const sp=txt430(ICONE[but]||'✦',96);sp.position.y=2.4;g.add(sp);g.userData.sp=sp}catch(e){}const L=new THREE.PointLight(0xffc870,nuit?1.4:.8,10);L.position.y=1.6;g.add(L);SC.add(g);OBJ.O={g,x:i+.5,y:j+.5}}
  else if(c==='X'){const an=new THREE.Mesh(new THREE.RingGeometry(.8,1.1,24).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xf0f0d0,transparent:true,opacity:.6}));an.position.set(X,.05,Z);SC.add(an);try{const sp=txt430('sortie',72,1);sp.position.set(X,1.8,Z);SC.add(sp)}catch(e){}OBJ.X={x:i+.5,y:j+.5}}
  else if(c==='F'){const f=new THREE.Mesh(new THREE.BoxGeometry(.08,.08,1.5),M(0x3a2a1a));f.rotation.x=-1.1;f.position.set(X,.7,Z-.3);SC.add(f);OBJ.F=f}
  else if(c==='V'){const v=new THREE.Mesh(new THREE.BoxGeometry(.7,.25,.5),M(0xd8d0c0));v.position.set(X,.13,Z);SC.add(v);OBJ.V=v}}
 /* v660 : fougères au pied des buissons et le long des murs (pas de champs de cannes au Morne en 1722 : la colonie française de l'île de France
    date de 1721, les premières sucreries des années 1740) ; et au loin, le Morne Brabant, le rocher des marrons */
 const MORNE660={};
 if(D.lune&&typeof fougere290==='function'){const pts=[];for(let j=1;j<RH-1;j++)for(let i=1;i<RW-1;i++){const c=MP[j][i];if(c==='b')for(let q=0;q<5;q++)pts.push([i+.5+(rn()-.5)*1.3,j+.5+(rn()-.5)*1.3,.9+rn()*.7]);
   else if(c==='.'&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>tile(i+a,j+b)==='#')&&rn()<.45)pts.push([i+.5+(rn()-.5)*.6,j+.5+(rn()-.5)*.6,.6+rn()*.5])}
  const fm=new THREE.InstancedMesh(fougere290(),new THREE.MeshLambertMaterial({color:0x2e5a2c,side:THREE.DoubleSide}),pts.length),m4=new THREE.Matrix4(),q4=new THREE.Quaternion(),e4=new THREE.Euler();
  pts.forEach(([x,y,k],n)=>{e4.set(0,rn()*6.28,0);q4.setFromEuler(e4);m4.compose(new THREE.Vector3(wx(x),0,wz(y)),q4,new THREE.Vector3(k*1.3,k,k*1.3));fm.setMatrixAt(n,m4);fm.setColorAt(n,new THREE.Color(0x2e5a2c).offsetHSL((rn()-.5)*.04,0,(rn()-.5)*.08))});SC.add(fm)}
 if(D.fuite){const P0=PORTAIL[0]||[0,RH-2],out=P0[0]===0?[-1,0]:P0[0]===RW-1?[1,0]:P0[1]===0?[0,-1]:[0,1];MORNE660.p=P0;MORNE660.out=out;MORNE660.m=[P0[0]+out[0]*30+out[1]*8,P0[1]+out[1]*30+out[0]*8];
  const geo=new THREE.CylinderGeometry(9,27,34,28,8,false),pa=geo.attributes.position,col=new Float32Array(pa.count*3),v=new THREE.Vector3();
  for(let n=0;n<pa.count;n++){v.fromBufferAttribute(pa,n);const hy=(v.y+17)/34,a=Math.atan2(v.z,v.x),fal=Math.cos(a-.6)>.3?1.25:1;/* une face en falaise, un sommet presque plat */
   const nz=1+.12*Math.sin(a*5+hy*7)+.08*Math.sin(a*11-hy*3);v.x*=nz*(hy>.6?fal:1);v.z*=nz*(hy>.6?fal:1);if(hy>.97)v.y-=Math.cos(a)*1.2;pa.setXYZ(n,v.x,v.y,v.z);
   const c=hy<.35?[.18,.27,.19]:hy<.55?[.22,.28,.24]:[.27,.29,.29];col.set(c.map(z=>z*(.85+.3*Math.random())),n*3)}
  geo.setAttribute('color',new THREE.BufferAttribute(col,3));geo.computeVertexNormals();const mo=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}));mo.name='morne660';mo.scale.set(1.2,1,.8);mo.position.set(wx(MORNE660.m[0]),15,wz(MORNE660.m[1]));SC.add(mo);MORNE660.mo=mo}
 let stop=false;try{if(TH!=='lave')dehors441(SC,RW*T,RH*T,TH,COTE,()=>stop)}catch(e){}
 // ---------- les gens ----------
 const charge=(o,m)=>{try{p3Charge(m);const at=()=>{if(stop)return;if(!P3.buf[m]){if(P3.ok[m]===0)return;setTimeout(at,250);return}p3Instance(m).then(X=>{if(stop)return;o.root=X.g.scene;o.anim=X.g.animations;o.mx=X.mx;SC.add(o.root)}).catch(()=>{})};at()}catch(e){}};
 const jouer=(o,c,once)=>{if(!o.mx||o.clip===c)return;const a=(o.anim||[]).find(x=>x.name===c)||(o.anim||[]).find(x=>x.name==='repos_debout');if(!a)return;o.mx.stopAllAction();const ac=o.mx.clipAction(a);if(once){ac.setLoop(THREE.LoopOnce);ac.clampWhenFinished=true}ac.reset().play();o.clip=c};
 // l'arme en main se voit (les objets tenus sont des os du modèle, cachés par défaut)
 const arme=(o,L)=>{if(!o.root||!L.length)return;if(!o.os){o.os={};o.root.traverse(b=>{if(b.isBone&&typeof P3OBJ!=='undefined'&&P3OBJ.includes(b.name))o.os[b.name]=b})}L.forEach(n=>{const b=o.os[n];if(b)b.scale.set(1,1,1)})};
 const G={h:D.her.map((H,i)=>{const p=hs[i]||hs[0]||[1,1],dup=i>=hs.length&&i>0;const o={k:H.k,n:H.n,sk:H.sk,x:p[0]+.5+(dup?(i%2?.3:-.3):0),y:p[1]+.5+(dup?.25:0),dir:0,path:[],det:0,cd:0,brume:0,ramp:false,mv:0,deg:null,fusil:false,tir:1,ouvre:null};charge(o,H.mod);return o}),sel:0,
  g:D.g.map(p=>({p,i:0,x:p[0][0]+.5,y:p[0][1]+.5,dir:0,att:0,ko:false,bruit:null,mv:0,m:false})),obj:false,t:0,msg:D.t,fini:false,ok:false,cap:[],tObj:0,vet:{},cri:0,alerteG:0,al:0,plan:0};
 if(D.m)G.g.push({p:D.m,i:0,x:D.m[0][0]+.5,y:D.m[0][1]+.5,dir:0,att:0,ko:false,bruit:null,mv:0,m:true});
 G.g.forEach(g=>{charge(g,D.garde||(g.m?'p7_colon':D.ennemi==='anglais'?'soldat_en':'milicien'));/* v587 : une mission peut avoir ses propres gardiens (les tunnels : pas des miliciens) */const n=18,geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array((n+2)*3),3));const idx=[];for(let q=1;q<=n;q++)idx.push(0,q,q+1);geo.setIndex(idx);
  g.cone=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:g.m?0xe03c28:0xf0d250,transparent:true,opacity:.28,depthWrite:false,side:THREE.DoubleSide}));g.cone.frustumCulled=false;SC.add(g.cone);/* v660 : la nuit, chaque garde porte sa lanterne : on le voit venir de loin */if(nuit){g.lan=new THREE.PointLight(0xffb860,1.3,9);SC.add(g.lan);g.lanM=new THREE.Mesh(new THREE.SphereGeometry(.14,10,8),new THREE.MeshBasicMaterial({color:0xffd27a,fog:false}));SC.add(g.lanM)}});
 window.__cmd441={G,D,MP};/* tout de suite : le plan et le temps d'observation le lisent */
 const selA=new THREE.Mesh(new THREE.RingGeometry(.5,.65,24).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xffd27a}));selA.position.y=.06;SC.add(selA);
 /* v660 : la fronde montre sa trajectoire (arc en pointillés) et le cercle où le bruit portera ; au-dessus des gardes : ? jaune (il cherche),
    ! rouge (il vous voit), poignard (de dos, à portée du couteau) */
 const fr660={l:new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({length:25},()=>new THREE.Vector3())),new THREE.LineDashedMaterial({color:0xf0d27a,dashSize:.35,gapSize:.22,transparent:true,opacity:.95,depthTest:false})),
  r:new THREE.Mesh(new THREE.RingGeometry(.95,1,72).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xf0d27a,transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide})),
  p:new THREE.Mesh(new THREE.CircleGeometry(.35,20).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xf0d27a,transparent:true,opacity:.75,depthWrite:false}))};
 [fr660.l,fr660.r,fr660.p].forEach(o=>{o.visible=false;o.renderOrder=5;o.frustumCulled=false;SC.add(o)});
 // ---------- la logique ----------
 function chemin(h,tx,ty){const sx=Math.floor(h.x),sy=Math.floor(h.y);if(!passe(h,tx,ty))return [];const prev={},kk=(a,b)=>a+','+b,f=[[sx,sy]];prev[kk(sx,sy)]=null;
  while(f.length){const [a,b]=f.shift();if(a===tx&&b===ty)break;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const na=a+dx,nb=b+dy;if(!(kk(na,nb) in prev)&&passe(h,na,nb)){prev[kk(na,nb)]=[a,b];f.push([na,nb])}}}
  if(!(kk(tx,ty) in prev))return [];const P=[];let u=[tx,ty];while(u){P.unshift([u[0]+.5,u[1]+.5]);u=prev[kk(u[0],u[1])]}return P.slice(1)}
 function vue(a,b,c,d){const n=Math.ceil(Math.hypot(c-a,d-b)*3);for(let i=1;i<n;i++){const t=i/n;if(dur(tile(Math.floor(a+(c-a)*t),Math.floor(b+(d-b)*t))))return false}return true}
 const portee=g=>(g.m?6:5.5)*(G.alerteG?1.15:1);
 const eclaire=h=>G.g.some(q=>q.lan&&!q.ko&&Math.hypot(q.x-h.x,q.y-h.y)<2.4);/* v691 : la nuit, hors du rond d'une lanterne, on n'est vu que de près */
 const voit=(g,h)=>{if(g.ko||h.brume>0)return 0;const dx=h.x-g.x,dy=h.y-g.y,d=Math.hypot(dx,dy),RR=portee(g)*(h.ramp?.62:1)*(nuit&&!eclaire(h)?.6:1);if(d>RR)return 0;const t=tile(Math.floor(h.x),Math.floor(h.y));if(t==='b'&&d>1.6)return 0;
  let da=Math.atan2(dy,dx)-g.dir;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)>.62&&d>1.2)return 0;if(!vue(g.x,g.y,h.x,h.y))return 0;let v=(1.6-d/RR)*(h.ramp?.7:1);
  if(h.deg&&!g.m){const champ=t==='b'||Math.floor(h.y)<=3;v*=(h.deg==='champ'?(champ?.08:.4):(champ?.4:.1))}if(g.m&&h.deg)v*=1.4;return v};
 const bruit=(X,Y,RR)=>G.g.forEach(g=>{if(!g.ko&&Math.hypot(g.x-X,g.y-Y)<RR){g.bruit=[X,Y];g.att=0}});
 const libre=(h,x,y)=>{const r=.25;return passe(h,Math.floor(x-r),Math.floor(y-r))&&passe(h,Math.floor(x+r),Math.floor(y-r))&&passe(h,Math.floor(x-r),Math.floor(y+r))&&passe(h,Math.floor(x+r),Math.floor(y+r))};
 const qualifie=h=>D.but==='sabot'?(G.h.some(x=>x.k==='sapeur')?h.k==='sapeur':true):D.but==='rite'&&src==='cmd'?(G.h.some(x=>x.k==='myst')?h.k==='myst':true):true;
 const INSTANT={doc:1,mot:1,free:1,libre1:1};
 const K={};let yaw=.45,pitch=.95,dist=32,pan=[0,0],souris=null,cx=null,cz=null;
 /* v629 : le même moteur que les incarnations — par défaut la caméra suit le personnage, derrière lui (comme p287) ; V bascule vers la vue du dessus */
 let vue3p=true,p3=.3,d3=4.6,camP3=null,occl=null,occlT=0;try{vue3p=localStorage.getItem('vue629')!=='plan'}catch(e){}
 const centre=(t,touches,ms,o)=>{try{invite432(touches,t,ms||1400,o)}catch(e){}};
 // ---------- les actions ----------
 function couteau(h){let best=null,bd=9;G.g.forEach(g=>{if(g.ko)return;const d=Math.hypot(g.x-h.x,g.y-h.y);if(d<bd){bd=d;best=g}});
  if(!best||bd>1.7){centre('Approchez-vous d’un garde, par-derrière',['Espace'],1200);G.msg='Personne à portée : approchez-vous d’un garde, par-derrière.';ui();return}
  let da=Math.atan2(h.y-best.y,h.x-best.x)-best.dir;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)<1.2){centre('Il vous fait face : passez dans son dos',['Espace'],1200);return}
  best.ko=true;jouer(best,'chute_mort',1);if(best.cone)best.cone.visible=false;jouer(h,'baton_coup',1);/* v660 : arrêt sur image, une ombre d'encre */G.hs=performance.now()+170;try{const f=document.createElement('div');f.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:4;background:radial-gradient(circle,transparent 35%,rgba(70,8,4,.55));animation:hs660 .55s ease-out forwards';el.appendChild(f);setTimeout(()=>f.remove(),600)}catch(e){}G.msg=best.m?'Le couteau, par-derrière : le maître tombe sans un cri.':'Le couteau, par-derrière : il tombe sans un cri.';ui()}
 function competence(){const h=G.h[G.sel];if(G.fini)return;const sk=h.sk;
  if(sk==='couteau'){couteau(h);return}
  if(sk==='pierre'){if(h.cd>0){centre('La fronde se recharge…',['Espace'],900);return}const p=souris;if(!p){centre('Visez avec la souris, puis Espace',['🖱','Espace'],1200);return}const tx=p.x/T+RW/2,ty=p.z/T+RH/2;if(Math.hypot(tx-h.x,ty-h.y)>8){centre('Trop loin pour la fronde',['Espace'],900);return}
   h.cd=4;jouer(h,'sagaie',1);tir660(h,tx,ty);G.msg=h.n+' fait tourner sa fronde… et lâche la pierre.';ui();return}
  if(sk==='brume'){if(h.cd>0){centre('La brume revient bientôt…',['Espace'],900);return}h.brume=4;h.cd=12;G.msg='La brume des esprits enveloppe '+h.n+' : invisible quatre secondes.';ui();return}
  if(sk==='nage'){centre('Le plongeur passe l’eau : cliquez de l’autre côté',['🖱'],1400);return}
  if(sk==='sabot')centre('Le sapeur pose la mèche en restant sur l’objectif ✦',['✦'],1400)}
 function ouvrir(){const h=G.h[G.sel];if(G.fini)return;const a=Math.floor(h.x),b=Math.floor(h.y);const p=[[a+1,b],[a-1,b],[a,b+1],[a,b-1]].find(([i,j])=>porte(tile(i,j)));
  if(!p){centre('Aucune porte fermée à côté',['E'],1000);G.msg='Aucune porte fermée à côté : approchez-vous d’une porte 🔒, puis E.';ui();return}
  h.path=[];h.ouvre={p,t:0,c:tile(p[0],p[1])};G.msg=h.ouvre.c==='D'?h.n+' crochète la serrure… (2 secondes, sans bouger)':h.n+' défait la barre du portail… (2 secondes, sans bouger)';ui()}
 function tirer(){const h=G.h[G.sel];if(G.fini)return;if(!h.fusil||!h.tir){G.msg='Pas de fusil chargé.';ui();return}let best=null,bd=99;G.g.forEach(g=>{if(g.ko)return;const d=Math.hypot(g.x-h.x,g.y-h.y);if(d<=5&&vue(h.x,h.y,g.x,g.y)&&d<bd){bd=d;best=g}});
  if(!best){G.msg='Personne en vue, assez près (cinq pas).';ui();return}best.ko=true;jouer(best,'chute_mort',1);if(best.cone)best.cone.visible=false;h.tir=0;jouer(h,'fusil',1);bruit(h.x,h.y,9);
  G.msg=best.m?'Le coup part : le maître tombe. Toute l’habitation a entendu.':'Le coup part. Tout le monde a entendu : ils arrivent.';ui()}
 function habit(q){if(!G.vet.v)return;const h=G.h[G.sel];h.deg=q;G.msg=q?h.n+' passe en cafre de '+q+'. Les gardes ne le regardent plus — le maître, si.':h.n+' reprend ses habits.';ui()}
 function ramper(){const h=G.h[G.sel];if(G.fini)return;h.ramp=!h.ramp;G.msg=h.ramp?h.n+' rampe : plus lent, mais on le voit de moins loin.':h.n+' se relève.';ui()}
 function objFait(){const b=D.but;if(OBJ.O&&OBJ.O.g.userData.sp)OBJ.O.g.userData.sp.visible=false;
  if(b==='free'||b==='libre1'){if(OBJ.O)OBJ.O.g.children.forEach((c,i)=>{if(i<8)c.visible=false});const L=b==='free'?['jeune_pagne','femme_travail','vieux','p6_enfant']:['homme_chemise'];
   L.forEach((m,i)=>{const c={x:OBJ.O.x+(i%2?.6:-.6),y:OBJ.O.y+(i<2?.6:-.6),dir:0,path:[],sk:'',arr:0};charge(c,m);G.cap.push(c)});
   G.msg=b==='free'?'Les liens tombent : ils filent vers la sortie. Rejoignez-la à votre tour.':'La porte de la geôle s’ouvre : il vous suit. La ravine, vite.';ui();return}
  G.msg=b==='sabot'?'La mèche est posée : filez vers la sortie !':b==='vol'?'C’est dans le sac : rejoignez la sortie sans être vus.':b==='rite'?(D.objFait||(src==='esp'?'La poudre est mouillée : les fusils ne partiront pas demain. Vite, la sortie.':'Le rite est accompli : à la sortie.')):
   b==='mot'?'Elle a entendu : la nuit de la nouvelle lune, par la ravine. Repartez par la sortie.':k==='plan'?'Le plan de la battue est à vous. Rejoignez la sortie.':k==='registre'?'Le registre est sous votre chemise. Rejoignez la sortie.':(D.objFait||'C’est fait. Rejoignez la sortie.');ui()}
 function maj(dt){if(G.fini)return;G.t+=dt;const sel=G.h[G.sel];
  let ix=0,iy=0;if(K.z||K.w||K.arrowup)iy-=1;if(K.s||K.arrowdown)iy+=1;if(K.q||K.a||(!vue3p&&K.arrowleft))ix-=1;if(K.d||(!vue3p&&K.arrowright))ix+=1;if(vue3p){if(K.arrowleft)yaw+=dt*1.9;if(K.arrowright)yaw-=dt*1.9}
  G.h.forEach(h=>{h.cd=Math.max(0,h.cd-dt);h.brume=Math.max(0,h.brume-dt);h.mv=0;const t0=tile(Math.floor(h.x),Math.floor(h.y)),sp=(h.ramp?1.1:(K.shift&&h===sel?1.4:1)*2.4)*(t0==='~'?.6:t0==='b'?.75:1)*dt;
   if(h===sel&&(ix||iy)){h.path=[];const L=Math.hypot(ix,iy),c=Math.cos(yaw),s=Math.sin(yaw),mx=(ix*c+iy*s)/L,my=(-ix*s+iy*c)/L;if(libre(h,h.x+mx*sp,h.y))h.x+=mx*sp;if(libre(h,h.x,h.y+my*sp))h.y+=my*sp;h.dir=Math.atan2(my,mx);h.mv=1;pan[0]*=.92;pan[1]*=.92}
   else if(h.path.length){const [px,py]=h.path[0],dx=px-h.x,dy=py-h.y,d=Math.hypot(dx,dy);if(d<=sp){h.x=px;h.y=py;h.path.shift()}else{h.x+=dx/d*sp;h.y+=dy/d*sp}h.dir=Math.atan2(dy,dx);h.mv=1;if(h===sel){pan[0]*=.96;pan[1]*=.96}}
   if(h.ouvre){if(h.mv){h.ouvre=null;G.msg='Vous avez bougé : la porte reste fermée.';ui()}else{h.ouvre.t+=dt;if(h.ouvre.t>=2){const [i,j]=h.ouvre.p;MP[j][i]='.';const P=PORTES[i+','+j];if(P)P.forEach(o=>{if(o)o.visible=false});G.msg=h.ouvre.c==='D'?'La serrure cède sans un bruit.':'Le portail s’ouvre sans bruit.';h.ouvre=null;ui()}}}
   const fx=Math.floor(h.x),fy=Math.floor(h.y),t=tile(fx,fy);
   if(t==='F'){MP[fy][fx]='.';if(OBJ.F)OBJ.F.visible=false;h.fusil=true;h.tir=1;G.msg=h.n+' ramasse un fusil oublié : un seul coup (touche F), et tout le monde l’entendra.';ui()}
   if(t==='V'){MP[fy][fx]='.';if(OBJ.V)OBJ.V.visible=false;G.vet.v=1;G.msg='Des habits de travail : vous pouvez vous déguiser en cafre de champ ou de maison. Mais le maître connaît chacun de ses esclaves.';ui()}});
  G.g.forEach(g=>{if(g.ko)return;g.mv=0;const cible=g.bruit||(g.p.length>1?[g.p[g.i][0]+.5,g.p[g.i][1]+.5]:null);if(g.att>0){g.att-=dt;g.dir+=dt*1.2;if(g.att<=0&&g.bruit&&g.bruit.vu)g.bruit=null;return}
   if(cible){const dx=cible[0]-g.x,dy=cible[1]-g.y,d=Math.hypot(dx,dy);if(d<.1){if(g.bruit){g.bruit.vu=1;g.att=2.5}else{g.i=(g.i+1)%g.p.length;g.att=.9}}else{const sp=(g.m?1.1:1.45)*dt;g.dir=Math.atan2(dy,dx);g.x+=dx/d*Math.min(d,sp);g.y+=dy/d*Math.min(d,sp);g.mv=1}}else g.dir+=dt*.7});
  /* v691 — un commando plus réaliste (l'auteur : « cônes de vue, bruit, lumière et ombre, gardes qui enquêtent »)
     1) les pas : courir (Maj) s'entend à trois pas ; marcher, non ; ramper, jamais.
     2) un corps à terre : le garde qui le voit va le voir ; toute la garde cherche et regarde plus loin (sans que la mission échoue).
     3) le doute : un garde qui vous a à moitié repéré vient voir l'endroit où il vous a aperçu (le « ? » au-dessus de lui). */
  if(sel.mv&&K.shift&&!sel.ramp){G.tPas=(G.tPas||0)+dt;if(G.tPas>.5){G.tPas=0;bruit(sel.x,sel.y,3)}}else G.tPas=0;
  G.g.forEach(g=>{if(g.ko)return;G.g.forEach(c=>{if(!c.ko||c.vuCorps)return;const dx=c.x-g.x,dy=c.y-g.y,d=Math.hypot(dx,dy);if(d>portee(g)*(nuit?.6:1)&&!(nuit&&g.lan&&d<2.4))return;let da=Math.atan2(dy,dx)-g.dir;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)>.62||!vue(g.x,g.y,c.x,c.y))return;
   c.vuCorps=1;G.alerteG=1;g.bruit=[c.x,c.y];g.att=0;G.msg=c.m?'Un garde a trouvé le maître à terre ! Toute la garde cherche, et regarde plus loin.':'Un garde a trouvé un corps ! Ils cherchent, et regardent plus loin.';ui()})});
  G.h.forEach(h=>{if(h.det>.45)G.g.forEach(g=>{if(!g.ko&&!g.bruit&&voit(g,h)>0){g.bruit=[h.x,h.y];g.att=.6}})});
  // ce qu'on voit de vous
  const gr=typeof grace457==='function'?grace457():1,ac=typeof acc442==='function'?acc442().det:1;let al=0,qui=null,parM=false;
  G.h.forEach(h=>{let v=0,pm=false;G.g.forEach(g=>{const w=voit(g,h);if(w>v){v=w;pm=g.m}});h.det=v>0?Math.min(1,h.det+dt*v*.65*ac*gr):Math.max(0,h.det-dt*.4);if(h.det>al){al=h.det;qui=h;parM=pm}});G.al=al;
  if(al>=1&&!G.cri){G.cri=1;G.alerteG=1;G.h.forEach(h=>h.det=0);G.g.forEach(g=>{if(!g.ko){g.bruit=[qui.x,qui.y];g.att=0}});
   G.msg=parM&&qui.deg?'Le maître s’arrête : « Toi, je ne te connais pas ! » Il appelle la garde. Cachez-vous : une seconde alerte, et tout échoue.':'Un garde a crié ! Tout le monde se cache : ils cherchent, et regardent plus loin. Une seconde alerte, et la mission échoue.';ui();return}
  if(al>=1){G.fini=true;G.ok=false;G.msg='Seconde alerte : la garde accourt. La mission échoue.';ui();return}
  // les invites au centre
  if(G.t-(G.tInv||0)>.45){if(sel.sk==='couteau'&&G.g.some(g=>!g.ko&&Math.hypot(g.x-sel.x,g.y-sel.y)<1.7)){G.tInv=G.t;centre('Neutraliser, de dos',['Espace'],500)}
   else if(!sel.ouvre){const a=Math.floor(sel.x),b=Math.floor(sel.y);if([[a+1,b],[a-1,b],[a,b+1],[a,b-1]].some(([i,j])=>porte(tile(i,j)))){G.tInv=G.t;centre('Ouvrir la porte',['E'],500)}}}
  // l'objectif
  if(!G.obj&&OBJ.O){const sur=G.h.filter(h=>Math.hypot(h.x-OBJ.O.x,h.y-OBJ.O.y)<1.25),ici=sur.find(qualifie);
   if(ici){if(INSTANT[D.but]){G.obj=true;objFait()}else{G.tObj+=dt;centre(D.objEn||(D.but==='sabot'?'La mèche…':D.but==='vol'?'Vous prenez…':D.src==='esp'?'Vous mouillez la poudre…':'Le rite…'),['✦'],300,{on:1});if(G.tObj>=(D.but==='rite'&&src==='cmd'?3:2)){G.obj=true;objFait()}}}
   else{G.tObj=Math.max(0,G.tObj-dt);if(sur.length&&G.t-(G.tQ||0)>2.5){G.tQ=G.t;centre(D.but==='sabot'?'Seul le sapeur sait poser la mèche':'Seule la mystique sait faire le rite',['✦'],1500)}}}
  // les captifs délivrés vont à la sortie, et disparaissent dehors
  G.cap.forEach(c=>{if(c.parti)return;if(!c.arr&&!c.path.length&&OBJ.X){c.path=chemin(c,Math.floor(OBJ.X.x),Math.floor(OBJ.X.y));if(!c.path.length)c.arr=1}
   if(c.path.length){const [px,py]=c.path[0],dx=px-c.x,dy=py-c.y,d=Math.hypot(dx,dy),sp=2*dt;if(d<=sp){c.x=px;c.y=py;c.path.shift();if(!c.path.length)c.arr=1}else{c.x+=dx/d*sp;c.y+=dy/d*sp}c.dir=Math.atan2(dy,dx)}
   if(c.arr&&OBJ.X&&Math.hypot(c.x-OBJ.X.x,c.y-OBJ.X.y)<1.2){c.parti=1;if(c.root)c.root.visible=false}});
  if(G.obj&&OBJ.X&&G.h.some(h=>Math.hypot(h.x-OBJ.X.x,h.y-OBJ.X.y)<1.3)){G.fini=true;G.ok=true;G.msg='Mission réussie : '+D.n+'.';if(D.fuite&&MORNE660.mo)cineDebut660();ui()}}
 // ---------- l'interface ----------
 const aide=['ZQSD ou ↑↓ : marcher · ←→ : tourner · Maj : courir (on vous entend à trois pas) · clic au sol : y aller','V : vue derrière / du dessus',G.h.length>1?'1, 2, 3, Tab ou clic : changer d’équipier':'','Espace : la compétence · E : ouvrir une porte · C : ramper',D.map.some(r=>r.includes('F'))?'F : tirer':'','M : le plan','clic droit glissé : tourner · molette : rapprocher','cônes jaunes : les gardes'+(D.m?' · cône rouge : le maître':'')].filter(Boolean).join(' · ');
 function ui(){const P=el.querySelector('#cP441'),h=G.h[G.sel];
  el.querySelector('#cI441').textContent=[h.n,h.ramp?'rampe':'',h.brume>0?'invisible':'',h.deg?'en cafre de '+h.deg:'',h.fusil?'fusil '+(h.tir?'chargé':'vide'):'','gardes : '+G.g.filter(g=>!g.ko).length].filter(Boolean).join(' · ');
  const btn=(a,t,on)=>'<button class="bt sec a537'+(on?' on':'')+'" tabindex="-1" data-a="'+a+'">'+t+'</button>';let b='';
  /* v660 : quatre médaillons (compétence, porte, ramper, plan) ; l'aide est repliée derrière « ? » */
  const med=(a,ic,lab,key,on,cl)=>'<button class="md660'+(on?' on':'')+(cl?' '+cl:'')+'" tabindex="-1" data-a="'+a+'" title="'+lab+(key?' ['+key+']':'')+'"><i>'+ic+'</i>'+(key?'<b>'+key+'</b>':'')+'<small>'+lab+'</small></button>';
  if(G.fini)b='<button class="bt" tabindex="-1" data-a="fin">'+(G.ok?'Continuer':'Recommencer')+'</button>'+(G.ok?'':' <button class="bt sec" tabindex="-1" data-a="aband">Abandonner</button>');
  else{const sk=h.sk,SK={couteau:['🔪','Couteau'],pierre:['🪨','Fronde'],brume:['🌫','Brume'],nage:['🌊','Nage'],sabot:['🧨','Mèche']}[sk]||['✦','Action'];
   b+=med('sk',SK[0],SK[1],sk==='nage'||sk==='sabot'?'':'Espace',false,'sk660')+med('e','🚪','Porte','E',!!h.ouvre,'po660')+med('c','🐍','Ramper','C',h.ramp)+med('m','🗺','Plan','M');
   if(h.fusil&&h.tir)b+=med('f','🔫','Tirer','F',false,'p660');
   if(G.vet.v)b+=med('hc','👕','Cafre de champ','',h.deg==='champ','p660')+med('hm','👔','Cafre de maison','',h.deg==='maison','p660')+med('h0','🧍','Sans déguisement','',!h.deg,'p660')}
  let aideOn=false;try{aideOn=localStorage.getItem('aide660')==='1'}catch(e){}
  P.innerHTML='<p style="margin:0 0 6px">'+G.msg+'</p><div class="rg660"><div>'+G.h.map((x,i)=>'<button class="por'+(i===G.sel?' on':'')+'" tabindex="-1" data-i="'+i+'"><b>'+(i+1)+'. '+x.n+'</b><small style="opacity:.75">'+(ROLE537[x.sk]||'')+'</small></button>').join('')+'</div>'+
   '<div class="meds660">'+b+'</div><button class="q660'+(aideOn?' on':'')+'" tabindex="-1" title="Les touches">?</button></div>'+(aideOn?'<small style="opacity:.6;display:block;margin-top:4px">'+aide+'</small>':'');
  const q=P.querySelector('.q660');if(q)q.onclick=()=>{try{localStorage.setItem('aide660',aideOn?'0':'1')}catch(e){}ui()};
  ui.sk=P.querySelector('.sk660');ui.po=P.querySelector('.po660');
  P.querySelectorAll('button').forEach(x=>x.onmousedown=e=>e.preventDefault());
  P.querySelectorAll('.por').forEach(x=>x.onclick=()=>{G.sel=+x.dataset.i;pan=[0,0];ui()});
  P.querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>{const a=x.dataset.a;if(a==='sk')competence();if(a==='e')ouvrir();if(a==='c')ramper();if(a==='f')tirer();if(a==='hc')habit('champ');if(a==='hm')habit('maison');if(a==='h0')habit(null);if(a==='m'&&typeof plan527==='function')plan527();
   if(a==='fin'){if(G.ok)quit();else{quit(1);infil537(src,k,fin)}}if(a==='aband')quit()})}
 // ---------- le clavier et la souris ----------
 /* écouté en premier (capture) et arrêté là : derrière le jeu, la carte prenait E pour se repeindre et Entrée pour finir la saison */
 const kd=e=>{e.stopPropagation();const q=(e.key||'').toLowerCase();if(document.getElementById('plan527')){if(q==='escape'&&typeof plan527==='function'){e.preventDefault();plan527(false)}return}
  if(q==='escape'){quit();return}if(G.fini)return;if(q===' '){e.preventDefault();competence();return}if(q==='e'){ouvrir();return}if(q==='f'){tirer();return}if(q==='c'){ramper();return}if(q==='v'){vue3p=!vue3p;camP3=null;try{localStorage.setItem('vue629',vue3p?'3p':'plan')}catch(e){}centre(vue3p?'Vue derrière le personnage — V : vue du dessus':'Vue du dessus — V : derrière le personnage',['V'],1800);return}
  if(q==='tab'){e.preventDefault();G.sel=(G.sel+1)%G.h.length;pan=[0,0];ui();return}if(/^[1-9]$/.test(q)&&+q<=G.h.length){G.sel=+q-1;pan=[0,0];ui();return}K[q]=1};
 const ku=e=>{K[(e.key||'').toLowerCase()]=0};addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
 const ray=new THREE.Raycaster(),pl=new THREE.Plane(new THREE.Vector3(0,1,0),0),v3=new THREE.Vector3();
 const sol=ev=>{const r=cv.getBoundingClientRect();ray.setFromCamera({x:(ev.clientX-r.left)/r.width*2-1,y:-(ev.clientY-r.top)/r.height*2+1},cam);return ray.ray.intersectPlane(pl,v3)?v3.clone():null};
 let drag=null;cv.oncontextmenu=e=>e.preventDefault();const mu=()=>{drag=null};
 cv.onmousedown=e=>{if(e.button===2||e.button===1){drag=[e.clientX,e.clientY,yaw,pitch];e.preventDefault()}};addEventListener('mouseup',mu);
 cv.onmousemove=e=>{souris=sol(e);if(!drag)return;yaw=drag[2]-(e.clientX-drag[0])*.006;if(vue3p)p3=Math.max(.04,Math.min(.95,(drag[4]==null?(drag[4]=p3):drag[4])+(e.clientY-drag[1])*.004));else pitch=Math.max(.45,Math.min(1.35,drag[3]+(e.clientY-drag[1])*.004))};
 cv.onclick=e=>{if(G.fini||G.plan)return;const p=sol(e);if(!p)return;const fx=p.x/T+RW/2,fy=p.z/T+RH/2,tx=Math.floor(fx),ty=Math.floor(fy);if(tx<0||ty<0||tx>=RW||ty>=RH)return;
  const hi=G.h.findIndex(h=>Math.hypot(h.x-fx,h.y-fy)<.7);if(hi>=0&&hi!==G.sel){G.sel=hi;pan=[0,0];ui();return}
  const h=G.h[G.sel],tt=tile(tx,ty);
  if(tt==='M'||tt==='E'||tt==='K'){G.msg=tt==='M'?'La maison du maître : on n’y entre pas.':tt==='E'?'L’entrepôt : on n’y entre pas.':'Une case : on n’y entre pas.';ui();return}
  if(porte(tt)){if(Math.hypot(tx+.5-h.x,ty+.5-h.y)>1.6){const v=[[tx+1,ty],[tx-1,ty],[tx,ty+1],[tx,ty-1]].filter(([a,b])=>passe(h,a,b)).sort((A,B)=>Math.hypot(A[0]+.5-h.x,A[1]+.5-h.y)-Math.hypot(B[0]+.5-h.x,B[1]+.5-h.y))[0];if(v)h.path=chemin(h,v[0],v[1]);G.msg='Une porte fermée 🔒 : approchez, puis E pour l’ouvrir.';ui();return}ouvrir();return}
  h.ouvre=null;h.path=chemin(h,tx,ty);if(!h.path.length&&!(Math.floor(h.x)===tx&&Math.floor(h.y)===ty)){croix660(e.clientX,e.clientY,tt==='~'?'seul le plongeur nage':'')}};
 cv.addEventListener('wheel',e=>{e.preventDefault();const p=sol(e),k2=Math.exp(e.deltaY*.0012),nd=Math.max(8,Math.min(60,dist*k2));if(vue3p){d3=Math.max(2.4,Math.min(14,d3*k2));return}if(p&&cx!=null){const f=1-nd/dist,dx=(p.x-cx)*f,dz=(p.z-cz)*f;pan[0]+=dx;pan[1]+=dz;cx+=dx;cz+=dz}dist=nd},{passive:false});
 const PJ660=[];
 function tir660(h,tx,ty){const pi=new THREE.Mesh(new THREE.SphereGeometry(.11,8,6),new THREE.MeshLambertMaterial({color:0x6a665e})),on=new THREE.Mesh(new THREE.RingGeometry(.9,1,64).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xf0d27a,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide}));
  pi.renderOrder=on.renderOrder=6;SC.add(pi);SC.add(on);on.position.set(wx(tx),.12,wz(ty));PJ660.push({h,tx,ty,pi,on,t0:performance.now(),d:Math.hypot(tx-h.x,ty-h.y)})}
 function pj660(t){for(let i=PJ660.length-1;i>=0;i--){const P=PJ660[i],u=(t-P.t0)/1000,h=P.h;
   if(u<.28){/* armer : la pierre tourne au-dessus de la tête */const a=u*30;P.pi.position.set(wx(h.x)+Math.cos(a)*.45,2.05,wz(h.y)+Math.sin(a)*.45)}
   else if(u<.28+.5){/* le vol, en cloche */const v=(u-.28)/.5,A=[wx(h.x),1.9,wz(h.y)],B=[wx(P.tx),.12,wz(P.ty)],hh=Math.min(4.5,1+P.d*.4);P.pi.position.set(A[0]+(B[0]-A[0])*v,A[1]+(B[1]-A[1])*v+Math.sin(Math.PI*v)*hh,A[2]+(B[2]-A[2])*v)}
   else{if(!P.bruit){P.bruit=1;bruit(P.tx,P.ty,6);P.pi.position.set(wx(P.tx),.1,wz(P.ty));G.msg='La pierre claque sur la roche : les gardes vont voir le bruit.';ui()}
    const w=Math.min(1,(u-.78)/.8),k=.2+w*6*T;P.on.scale.set(k,1,k);P.on.material.opacity=.75*(1-w);if(w>=1){SC.remove(P.on);if(u>4){SC.remove(P.pi);PJ660.splice(i,1)}}}}}
 function fronde660(t){const h=G.h[G.sel],on=!G.fini&&!G.plan&&h.sk==='pierre'&&!!souris;fr660.l.visible=fr660.r.visible=fr660.p.visible=on;if(!on)return;
  const tx=souris.x/T+RW/2,ty=souris.z/T+RH/2,d=Math.hypot(tx-h.x,ty-h.y),ok=d<=8&&h.cd<=0,col=ok?0xf0d27a:0xd8321e;
  const A=new THREE.Vector3(wx(h.x),1.5,wz(h.y)),B=new THREE.Vector3(souris.x,.12,souris.z),hh=Math.min(4.5,1+d*.4),P=fr660.l.geometry.attributes.position;
  for(let i=0;i<25;i++){const u=i/24;P.setXYZ(i,A.x+(B.x-A.x)*u,A.y+(B.y-A.y)*u+Math.sin(Math.PI*u)*hh,A.z+(B.z-A.z)*u)}P.needsUpdate=true;fr660.l.computeLineDistances();fr660.l.geometry.computeBoundingSphere();
  [fr660.l,fr660.r,fr660.p].forEach(o=>o.material.color.setHex(col));fr660.r.position.set(B.x,.1,B.z);const k=6*T*(1+.035*Math.sin(t/170));fr660.r.scale.set(k,1,k);fr660.p.position.set(B.x,.11,B.z)}
 const ov660=el.querySelector('#ov660'),mk660=new Map();
 function marques660(){const W=innerWidth,H=innerHeight,s=G.h[G.sel];let dg=false;
  G.g.forEach(g=>{let u=mk660.get(g);if(!u){u=document.createElement('u');ov660.appendChild(u);mk660.set(g,u)}let c='',tx='';
   if(!g.ko&&!G.fini&&!G.plan&&(!nuit||G.h.some(h=>Math.hypot(g.x-h.x,g.y-h.y)<=8))){
    if(G.h.some(h=>h.det>.25&&voit(g,h)>0)){c='ex';tx='!'}
    else{let dos=false;if(s.sk==='couteau'&&Math.hypot(g.x-s.x,g.y-s.y)<1.7){let da=Math.atan2(s.y-g.y,s.x-g.x)-g.dir;da=Math.atan2(Math.sin(da),Math.cos(da));dos=Math.abs(da)>=1.2}
     if(dos){c='dg';tx='🗡';dg=true}else if(g.bruit){c='q';tx='?'}}}
   if(!c){u.style.display='none';return}const p=new THREE.Vector3(wx(g.x),2.35,wz(g.y)).project(cam);if(p.z>1||p.z<-1){u.style.display='none';return}
   u.style.display='';if(u.className!==c){u.className=c;u.textContent=tx}u.style.left=((p.x+1)/2*W)+'px';u.style.top=((1-p.y)/2*H)+'px'});
  // les médaillons vivent : recharge en cadran, porte qui s'allume à côté d'une porte fermée, couteau qui s'allume quand un dos est à portée
  const h=s;if(ui.sk&&ui.sk.isConnected){const mx=h.sk==='pierre'?4:h.sk==='brume'?12:1;ui.sk.querySelector('i').style.setProperty('--cd',Math.max(0,Math.min(1,h.cd/mx)).toFixed(3));ui.sk.classList.toggle('pret',h.sk==='couteau'&&dg)}
  if(ui.po&&ui.po.isConnected){const a=Math.floor(h.x),b=Math.floor(h.y),pr=[[a+1,b],[a-1,b],[a,b+1],[a,b-1]].some(([i,j])=>porte(tile(i,j)));ui.po.classList.toggle('pret',pr&&!h.ouvre);ui.po.classList.toggle('eteint',!pr&&!h.ouvre)}}
 // ---------- v660 : la fuite vers le Morne Brabant (fin de la mission du Morne) ----------
 // Les captifs délivrés et leurs libérateurs sortent par le portail et courent vers le rocher ; la caméra s'élève et le découvre sous la lune ;
 // une conque sonne (la toutoute), une autre lui répond depuis la montagne. ✅ Le Morne Brabant (Maurice) a servi de refuge aux marrons ;
 // c'est un paysage culturel inscrit au patrimoine mondial (2008). 🗣 La légende des marrons qui s'en seraient jetés en 1835, croyant venue
 // la troupe qui apportait en fait l'abolition. 🎮 La scène est imaginée.
 function conque660(ret,vol){try{const A=new (window.AudioContext||window.webkitAudioContext)(),o=A.destination,t=A.currentTime+(ret||0),lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;lp.connect(o);
  const ga=A.createGain();ga.gain.setValueAtTime(0,t);ga.gain.linearRampToValueAtTime(.32*(vol||1),t+.45);ga.gain.setValueAtTime(.3*(vol||1),t+1.6);ga.gain.linearRampToValueAtTime(0,t+2.3);ga.connect(lp);
  [[1,.7],[2,.25],[3,.1]].forEach(([k,g])=>{const os=A.createOscillator(),gg=A.createGain();os.type=k===1?'triangle':'sine';os.frequency.setValueAtTime(186*k,t);os.frequency.linearRampToValueAtTime(198*k,t+.5);os.frequency.setValueAtTime(198*k,t+1.7);os.frequency.linearRampToValueAtTime(176*k,t+2.3);
   const lf=A.createOscillator(),lg=A.createGain();lf.frequency.value=5.2;lg.gain.value=2.2*k;lf.connect(lg).connect(os.frequency);gg.gain.value=g;os.connect(gg).connect(ga);os.start(t);os.stop(t+2.4);lf.start(t);lf.stop(t+2.4)});setTimeout(()=>{try{A.close()}catch(e){}},(ret||0)*1000+3000)}catch(e){}}
 function cineDebut660(){const M=MORNE660;G.cine={t0:performance.now(),cam0:cam.position.clone()};el.classList.add('cine660');
  const caches=[...el.children].filter(c=>c.tagName!=='CANVAS'&&!/^(cN441|ov660)$/.test(c.id)&&!c.classList.contains('bd660'));caches.forEach(c=>{c.dataset.op660=c.style.opacity||'';c.style.transition='opacity .6s';c.style.opacity=0;c.style.pointerEvents='none'});G.cine.caches=caches;G.cine.lg=null;
  ['h','b'].forEach(k=>{const b=document.createElement('div');b.className='bd660 '+k;el.appendChild(b)});const lg=document.createElement('div');lg.className='leg660';lg.innerHTML='<b>Vers le Morne</b>Les liens sont tombés. Ils courent vers le rocher où l’on ne vient pas les chercher.<small>✅ Le Morne Brabant, à Maurice, a servi de refuge aux marrons ; c’est aujourd’hui un paysage inscrit au patrimoine mondial (2008). 🗣 On raconte qu’en 1835, voyant monter une troupe, des marrons s’en jetèrent — elle venait annoncer l’abolition.</small>';el.appendChild(lg);G.cine.lg=lg;
  const ps=document.createElement('button');ps.className='pas660';ps.textContent='Passer ›';ps.onclick=()=>cineFin660();el.appendChild(ps);G.cine.ps=ps;
  // le chemin : le portail, un peu dehors, puis le rocher
  const P0=M.p,out=M.out,W1=[P0[0]+.5,P0[1]+.5],W2=[P0[0]+.5+out[0]*5,P0[1]+.5+out[1]*5],W3=[M.m[0]-out[0]*9,M.m[1]-out[1]*9];
  G.cap.forEach((c,i)=>{c.parti=0;c.arr=0;c.path=[];if(c.root)c.root.visible=true;if(OBJ.X){c.x=OBJ.X.x+(i%2?.5:-.4);c.y=OBJ.X.y+(i<2?.4:-.4)}});
  G.cine.cour=[...G.cap,...G.h].map((o,i)=>({o,wp:[W1,W2,W3].map(([a,b])=>[a+((i*.37)%1-.5)*1.4,b+((i*.61)%1-.5)*1.4]),dep:i*.18}));
  setTimeout(()=>conque660(0,1),1300);setTimeout(()=>conque660(0,.45),4200)}
 /* la fin de la scène rend l'interface (Continuer) mais garde la caméra sur les coureurs et le rocher : derrière, plus rien n'est à voir */
 function cineFin660(){const C=G.cine;if(!C||C.fini)return;C.fini=1;el.classList.remove('cine660');C.caches.forEach(c=>{c.style.opacity=c.dataset.op660;c.style.pointerEvents=''});[...el.querySelectorAll('.bd660,.leg660,.pas660')].forEach(x=>x.remove());ui()}
 function cine660(t){const C=G.cine,u=(t-C.t0)/1000,M=MORNE660,mw=new THREE.Vector3(wx(M.m[0]),0,wz(M.m[1])),p=new THREE.Vector3(wx(M.p[0]+.5),0,wz(M.p[1]+.5)),dir=mw.clone().sub(p).setY(0).normalize();
  SC.fog.far=Math.min(260,(nuit?95:200)+u*60);
  // les coureurs
  C.cour.forEach(R=>{const o=R.o;if(u<R.dep||!R.wp.length){o.mv=0;if(!R.wp.length&&o.arr!==undefined)o.arr=1;return}const [a,b]=R.wp[0],dx=a-o.x,dy=b-o.y,d=Math.hypot(dx,dy);if(d<.3){R.wp.shift();return}
   const st=Math.min(d,3.2*Math.min(.05,(t-(R.tp||t))/1000||.016));R.tp=t;o.x+=dx/d*st;o.y+=dy/d*st;o.dir=Math.atan2(dy,dx);o.mv=1;o.ramp=false;if(o.arr!==undefined)o.arr=0});
  // la caméra : basse, derrière le groupe qui court ; elle s'élève peu à peu et découvre le rocher sous la lune
  if(u>1.8&&C.lg)C.lg.classList.add('on');let gx=0,gz=0,n=0;C.cour.forEach(R=>{if(u>=R.dep&&R.o.root&&R.o.root.visible!==false){gx+=wx(R.o.x);gz+=wz(R.o.y);n++}});if(n){gx/=n;gz/=n}else{gx=p.x;gz=p.z}
  const k=Math.min(1,u/2),e=k*k*(3-2*k),k2=Math.max(0,Math.min(1,(u-3)/4.6)),cible=new THREE.Vector3(gx,0,gz).addScaledVector(dir,-(8+k2*4)).add(new THREE.Vector3(0,3.2+k2*5,0)),reg=new THREE.Vector3(gx,1.4,gz).addScaledVector(dir,10).lerp(mw.clone().setY(20),.15+k2*.5);
  cam.position.copy(C.cam0).lerp(cible,e);cam.lookAt(reg);if(u>7.6&&!C.fini)cineFin660()}
 // ---------- le rendu ----------
 const nuitV=el.querySelector('#cN441');
 function taille(){R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}taille();addEventListener('resize',taille);
 const pose=(o,x,y,dir,clip)=>{if(!o.root)return;o.root.position.set(wx(x),tile(Math.floor(x),Math.floor(y))==='~'?-.5:0,wz(y));o.root.rotation.y=Math.atan2(Math.cos(dir),Math.sin(dir));if(clip)jouer(o,clip)};
 const COUP=['sagaie','baton_coup','fusil'];let t0=performance.now();const tOuv=t0;
 function boucle(t){if(stop)return;const dt=Math.min(.1,(t-t0)/1000);t0=t;window.__cmd441={G,D,MP};if(!G.plan&&!G.inv0&&t-tOuv>900){G.inv0=1;centre(G.h.length>1?'Choisissez un équipier, cliquez au sol pour avancer':'Cliquez au sol pour avancer',G.h.length>1?['1','2','🖱']:['🖱'],3500)}/* l'invite de départ, une fois le plan refermé */const hs660=G.hs>performance.now();if(!G.plan&&!hs660)for(let r=dt;r>1e-4;r-=.05)maj(Math.min(.05,r));const da=G.plan||hs660?0:dt;
  G.h.forEach(h=>{const cov=tile(Math.floor(h.x),Math.floor(h.y))==='b',enCoup=COUP.includes(h.clip)&&h.mx&&h.mx._actions&&h.mx._actions[0]&&h.mx._actions[0].isRunning();
   pose(h,h.x,h.y,h.dir,enCoup?null:G.fini&&!G.ok?'repos_debout':h.ouvre?'cueillir':h.mv?(h.ramp?((h.anim||[]).some(a=>a.name==='chasse_traque')?'chasse_traque':'marche_blesse'):cov?'marche':'course'):(h.ramp||cov?'cacher':'repos_debout'));if(h.mx)h.mx.update(da);try{if(typeof allure709==='function')allure709(h,'marron')}catch(e){}
   arme(h,(h.sk==='couteau'?['couteau']:[]).concat(h.fusil?['fusil']:[]));
   if(h.root){const tr=h.brume>0;if(h.tr!==tr){h.tr=tr;h.root.traverse(m=>{if(m.isMesh&&m.material){m.material.transparent=tr;m.material.opacity=tr?.35:1}})}}});
  G.cap.forEach(c=>{pose(c,c.x,c.y,c.dir||0,c.arr?'repos_debout':'course');if(c.mx)c.mx.update(da)});
  const pres=g=>!nuit||(g.lan&&!g.ko)||G.h.some(h=>Math.hypot(g.x-h.x,g.y-h.y)<=8);
  G.g.forEach(g=>{if(!g.ko)pose(g,g.x,g.y,g.dir,g.mv?'marche':g.m?'colon_inspecte':'garde');else pose(g,g.x,g.y,g.dir,null);if(g.mx)g.mx.update(da);try{if(!g.ko&&typeof allure709==='function')allure709(g,g.m?'colon':'militaire')}catch(e){}if(!g.m&&!g.ko)arme(g,['fusil']);
   const vis=pres(g);if(g.root)g.root.visible=vis;g.cone.visible=!g.ko&&vis;if(g.lan){const on=!g.ko,lx=wx(g.x)+Math.cos(g.dir+.5)*.4,lz=wz(g.y)+Math.sin(g.dir+.5)*.4,ly=1.05+Math.sin(t/260+g.p.length)*.04*(g.mv?2:.5);g.lan.visible=g.lanM.visible=on;g.lan.position.set(lx,ly+.1,lz);g.lanM.position.set(lx,ly,lz);g.lan.intensity=1.2+Math.sin(t/90+g.x)*.08}
   if(g.cone.visible){const A=g.cone.geometry.attributes.position,RR=portee(g),n=18;A.setXYZ(0,wx(g.x),.07,wz(g.y));for(let q=0;q<=n;q++){const a=g.dir-.62+1.24*q/n;let r=RR;for(let s2=.2;s2<=RR;s2+=.2){if(dur(tile(Math.floor(g.x+Math.cos(a)*s2),Math.floor(g.y+Math.sin(a)*s2)))){r=s2;break}}A.setXYZ(q+1,wx(g.x+Math.cos(a)*r),.07,wz(g.y+Math.sin(a)*r))}A.needsUpdate=true;g.cone.geometry.computeBoundingSphere()}});
  const s=G.h[G.sel];selA.position.set(wx(s.x),.06,wz(s.y));const tx=wx(s.x)+pan[0],tz=wz(s.y)+pan[1];if(cx==null){cx=tx;cz=tz}cx+=(tx-cx)*.12;cz+=(tz-cz)*.12;
  if(vue3p){/* derrière le personnage, à hauteur d'épaule ; un mur entre lui et la caméra la rapproche (comme le relief dans p287) */
    const hx=wx(s.x),hz=wz(s.y),ty=1.35;if(!occl||(!occl.length&&t-occlT>1000)){occlT=t;occl=[];SC.traverse(o=>{if(o.isMesh&&o.geometry&&o.geometry.parameters&&(o.geometry.parameters.height||0)>1.2)occl.push(o)})}
    let d=d3;const dx=Math.sin(yaw)*Math.cos(p3),dy=Math.sin(p3),dz=Math.cos(yaw)*Math.cos(p3);if(occl.length){ray.set(new THREE.Vector3(hx,ty,hz),new THREE.Vector3(dx,dy,dz));ray.near=.2;ray.far=d3;const hit=ray.intersectObjects(occl,false)[0];ray.near=0;ray.far=Infinity;if(hit)d=Math.max(.6,hit.distance-.25)}
    const np=new THREE.Vector3(hx+dx*d,ty+dy*d,hz+dz*d);if(camP3){np.x=camP3.x+(np.x-camP3.x)*.25;np.y=camP3.y+(np.y-camP3.y)*.25;np.z=camP3.z+(np.z-camP3.z)*.25}camP3=np.clone();cam.position.copy(np);cam.lookAt(hx,ty,hz);cx=hx;cz=hz}
   else{camP3=null;cam.position.set(cx+Math.sin(yaw)*Math.cos(pitch)*dist,Math.sin(pitch)*dist,cz+Math.cos(yaw)*Math.cos(pitch)*dist);cam.lookAt(cx,0,cz)}
  try{fronde660(t);pj660(t);if(G.cine)cine660(t)}catch(e){}R.render(SC,cam);try{marques660()}catch(e){}el.querySelector('#cD441 i').style.width=((G.al||0)*100)+'%';
  if(nuit){const p=new THREE.Vector3(wx(s.x),0,wz(s.y)).project(cam),q=new THREE.Vector3(wx(s.x)+4.6*T,0,wz(s.y)).project(cam),W=innerWidth,H=innerHeight,X=(p.x+1)/2*W,Y=(1-p.y)/2*H,r=Math.max(60,Math.hypot((q.x-p.x)/2*W,(q.y-p.y)/2*H));
   nuitV.style.background='radial-gradient(circle at '+X+'px '+Y+'px, rgba(0,0,10,0) '+(r*.75)+'px, rgba(2,4,14,'+(D.lune?.62:.84)+') '+(r*1.3)+'px)'}
  requestAnimationFrame(boucle)}
 function quit(silent){if(stop)return;stop=true;window.BTUON=0;removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('resize',taille);removeEventListener('mouseup',mu);
  try{const p=document.getElementById('plan527');if(p)p.remove()}catch(e){}try{R.dispose()}catch(e){}el.remove();stl.remove();window.__cmd441=null;if(fin&&!silent)fin({ok:G.ok,mission:k,alerte:!G.ok})}
 el.querySelector('#cQ441').onclick=()=>quit();ui();requestAnimationFrame(boucle);
 const C={G,D,MP,SC,cam,vue:()=>vue3p,quit,pas:n=>{for(let i=0;i<n;i++)maj(.05)}/* pour les tests : avancer le jeu pas à pas */};INF537.cur=C;try{CMD441.cur=C}catch(e){}try{ESP430.cur=C}catch(e){}return C}
// les deux entrées mènent au même jeu (l'écran d'avant-mission et le retour restent ceux de chacun)
commando3D441=function(k,fin){return infil537('cmd',k,fin)};
esp3D430=function(k,fin){return infil537('esp',k,fin)};
// la manette et le rappel des touches : la même table pour toutes les missions
try{const c=CTX450.find(c=>c.id==='cmd441');if(c){c.n='infiltration';c.b.LB='f';c.b.LT='m';c.t=[[' ','Action'],['e','Ouvrir'],['c','Ramper'],['f','Tirer'],['Tab','Équipier'],['m','Plan']]}}catch(e){}
try{Object.assign(window.TR363=window.TR363||{},{'🔓 Ouvrir une porte [E]':'🔓 Open a door [E]','🐍 Ramper [C]':'🐍 Crawl [C]','🔫 Tirer [F]':'🔫 Shoot [F]','🗺 Plan [M]':'🗺 Plan [M]','🔪 Couteau [Espace]':'🔪 Knife [Space]','🧨 Mèche : rester sur ✦':'🧨 Fuse: stay on ✦','🌊 Nage : passe l’eau':'🌊 Swim: crosses water','Recommencer':'Restart','Abandonner':'Give up','Seconde alerte : la garde accourt. La mission échoue.':'Second alarm: the guard comes running. The mission fails.','Un garde a crié ! Tout le monde se cache : ils cherchent, et regardent plus loin. Une seconde alerte, et la mission échoue.':'A guard shouted! Everyone hides: they search, and look further. A second alarm and the mission fails.','Aucune porte fermée à côté':'No closed door next to you','Ouvrir la porte':'Open the door','Neutraliser, de dos':'Take down, from behind','Le portail s’ouvre sans bruit.':'The gate opens without a sound.','La serrure cède sans un bruit.':'The lock gives way without a sound.'})}catch(e){}
try{Object.assign(window.TR363=window.TR363||{},{'Un garde a trouvé un corps ! Ils cherchent, et regardent plus loin.':'A guard has found a body! They are searching, and looking further.','Un garde a trouvé le maître à terre ! Toute la garde cherche, et regarde plus loin.':'A guard has found the master on the ground! The whole guard is searching, and looking further.','Courir s’entend ; la nuit, hors du rond des lanternes, on n’est vu que de près ; un garde qui trouve un corps met toute la garde en éveil':'Running can be heard; at night, outside the lanterns’ glow, you are only seen up close; a guard who finds a body puts the whole guard on alert','ZQSD ou ↑↓ : marcher · ←→ ou clic droit glissé : tourner · Maj : courir (on vous entend à trois pas) · clic au sol : y aller':'WASD or ↑↓: walk · ←→ or right-drag: turn · Shift: run (heard three steps away) · click the ground: go there','ZQSD ou ↑↓ : marcher · ←→ : tourner · Maj : courir (on vous entend à trois pas) · clic au sol : y aller':'WASD or ↑↓: walk · ←→: turn · Shift: run (heard three steps away) · click the ground: go there'})}catch(e){}
