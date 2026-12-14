// ===== p691 (v681) : les quatre olivines de La Réunion =====
// « l'olivine de la Réunion à 4 couleurs qu'il faut mettre en valeur ! la verte apporte harmonie, paix ; la jaune la richesse abondante
// de la terre ; l'orange approfondit tout mystique ambiant ; la rouge crée du feu, brûle des choses » (l'auteur).
// ✅ Ce que dit la géologie : l'olivine naît verte (le fer du cristal, à l'état réduit) — c'est elle qui fait le sable vert du Tremblet,
//    arraché à la coulée d'océanite d'avril 2007 (l'océanite, roche nommée à La Réunion, est un basalte bourré d'olivine).
//    Jaune, orange puis rouge : le fer s'oxyde et le cristal se change peu à peu en iddingsite — à la fin du refroidissement de la lave,
//    par les gaz chauds et l'eau (dans les scories, l'oxydation est la plus forte : le rouge), ou plus tard, sous l'eau de la pluie et
//    dans le sol (le jaune, l'orange). Le soleil n'y est pour rien.
// 🎮 Les pouvoirs sont une croyance du jeu (comme la zéolithe et la labradorite) : verte, l'harmonie et la paix ; jaune, l'abondance ;
//    orange, le mystique ; rouge, le feu.
const OLI691={
 oli:{n:'olivine verte',c:0x3f9a2c,e:0x123a0c,o:'née verte du magma, sortie de l’océanite',p:'l’harmonie et la paix'},
 olj:{n:'olivine jaune',c:0xd8b828,e:0x3a2e06,o:'l’eau et la terre l’ont travaillée',p:'l’abondance de la terre'},
 olo:{n:'olivine orange',c:0xe0701c,e:0x3e1a04,o:'plus profondément changée, presque iddingsite',p:'le mystique, plus profond'},
 olr:{n:'olivine rouge',c:0xb81c14,e:0x400806,o:'passée par le feu des scories',p:'le feu, qui brûle'}};
try{Object.assign(window.TR363=window.TR363||{},{'olivine verte':'green olivine','olivine jaune':'yellow olivine','olivine orange':'orange olivine','olivine rouge':'red olivine',
 'l’harmonie et la paix':'harmony and peace','l’abondance de la terre':'the abundance of the earth','le mystique, plus profond':'deeper mysticism','le feu, qui brûle':'fire, which burns'})}catch(e){}
// ---------- 1) au camp : la couleur dépend du lieu fouillé ----------
// Près du volcan (coulées récentes, cônes de scories) : surtout la verte, et la rouge des scories. Sur la côte du Sud-Est (les galets,
// les plages vertes) : la verte, et la jaune des vieilles coulées altérées.
function couleurCamp691(t){let W;try{W=volc(t)?{oli:.5,olr:.32,olo:.18}:{oli:.58,olj:.3,olo:.12}}catch(e){W={oli:1}}let r=rnd(),k='oli';for(const c in W){if((r-=W[c])<=0){k=c;break}}return k}
function olivineCamp691(t){const k=couleurCamp691(t),O=OLI691[k];S.pi=S.pi||{};S.pi[k]=(S.pi[k]||0)+1;const eso=typeof esoP==='function'&&esoP();
 if(k==='oli'){fx(eso?{coh:3,ami:3,traque:-2}:{coh:1,ami:2});log('Des grains verts d’olivine brillent entre les galets noirs.'+(eso?' On dit qu’elle apaise : le camp s’entend mieux, les voisins aussi.':''))}
 if(k==='olj'){fx(eso?{vivres:6,jardin:1}:{vivres:2});log('Une olivine jaune, dans une vieille coulée que l’eau a travaillée.'+(eso?' On dit qu’elle appelle l’abondance de la terre : les jardins donnent.':''))}
 if(k==='olo'){fx(eso?{myst:5}:{myst:1});log('Une olivine orange, changée jusqu’au cœur.'+(eso?' On dit qu’elle approfondit tout ce qui est mystique autour d’elle.':''))}
 if(k==='olr'){const brule=eso&&rnd()<.3;fx(eso?(brule?{gardiens:3,vivres:-2}:{gardiens:3}):{gardiens:1});log('Une olivine rouge, dans les scories du cône.'+(eso?' On dit qu’elle porte le feu : le camp se sent défendu'+(brule?'… et une étincelle brûle une part des vivres.':'.'):''))}}
// ---------- 2) en incarnation : les cristaux au sol, là où la géologie les met ----------
function geo691(I){try{const P=I.P;if(!P||!P.length)return [];/* v685 : les points du chemin portent les coordonnées de la carte (en km), pas la longitude et la latitude — on compare donc à xz() ; avant, le volcan n'était jamais reconnu dans une vraie incarnation */const V=xz(55.714,-21.244),Tr=xz(55.77,-21.25),kmV=(x,z)=>Math.hypot(x-V[0],z-V[1]),kmT=(x,z)=>Math.hypot(x-Tr[0],z-Tr[1]);
 let dV=1e9,dT=1e9;P.forEach(p=>{dV=Math.min(dV,kmV(p[2],p[3]));dT=Math.min(dT,kmT(p[2],p[3]))});
 if(dV<9)return ['oli','oli','olr'].concat(Math.random()<.5?['olo']:[]);// l'Enclos, le Grand Brûlé : coulées récentes et cônes de scories
 if(dT<8)return ['oli','oli','olj'];// la côte du Sud-Est : les plages vertes, les vieilles coulées
 if(dV<22)return ['olj','olo'];// le massif du volcan, ses vieilles coulées altérées
 return Math.random()<.35?['olj']:[]}catch(e){return []}}// ailleurs : parfois une olivine jaune, dans un basalte ancien
function cristal691(k,u){const O=OLI691[k],g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:O.c,emissive:O.e,roughness:.25,metalness:.1,transparent:true,opacity:.92});
 for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.OctahedronGeometry(u*(.06+Math.random()*.05),0),m);c.scale.y=1.5;c.position.set((Math.random()-.5)*u*.22,u*.05,(Math.random()-.5)*u*.22);c.rotation.set(Math.random(),Math.random()*3,Math.random()*.6);g.add(c)}
 // la verte sort d'un bloc d'océanite (le basalte sombre constellé de cristaux verts)
 if(k==='oli'){const b=new THREE.Mesh(new THREE.DodecahedronGeometry(u*.26,0),new THREE.MeshLambertMaterial({color:0x2a2826}));b.position.set(u*.28,u*.12,0);b.scale.y=.7;g.add(b);
  for(let i=0;i<8;i++){const d=new THREE.Mesh(new THREE.OctahedronGeometry(u*.03,0),m);const a=Math.random()*6.28,h=Math.random();d.position.set(u*.28+Math.cos(a)*u*.24,u*(.06+h*.18),Math.sin(a)*u*.24);g.add(d)}}
 // l'éclat qui scintille (pour qu'on la voie de loin)
 const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32),col=new THREE.Color(O.c);
 gr.addColorStop(0,'rgba(255,255,240,1)');gr.addColorStop(.25,'rgba('+(col.r*255|0)+','+(col.g*255|0)+','+(col.b*255|0)+',.7)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));sp.scale.setScalar(u*.9);sp.position.y=u*.25;g.add(sp);g.userData.sp691=sp;g.userData.k691=k;return g}
function poseIncarnation691(I){try{if(!I||!I.S3||!I.P||I.oli691)return;I.oli691=[];const L=geo691(I);if(!L.length)return;const P=I.P,N=P.length;
 L.forEach((k,j)=>{const i=Math.max(2,Math.min(N-3,Math.floor(N*(.15+.7*(j+.5)/L.length+(Math.random()-.5)*.08))));const a=P[i],b=P[i+1];const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,s=(Math.random()<.5?-1:1)*(1.8+Math.random()*2.5);
  const x=a[0]-dz/l*s,z=a[1]+dx/l*s;const g=cristal691(k,1);g.position.set(x,(I.hAt?I.hAt(x,z):0)+.02,z);I.S3.add(g);I.oli691.push(g)});
 const boucle=()=>{if((typeof INC==='undefined'||INC!==I)||!I.S3)return;const t=performance.now()/1000,h=I.h;I.oli691.forEach(g=>{if(!g.parent)return;const sp=g.userData.sp691;sp.material.opacity=.45+.55*Math.max(0,Math.sin(t*2.3+g.position.x));sp.scale.setScalar(.6+.4*Math.abs(Math.sin(t*1.7+g.position.z)));
  if(h&&Math.hypot(h.x-g.position.x,h.z-g.position.z)<1.7){g.parent.remove(g);ramasse691(I,g.userData.k691)}});requestAnimationFrame(boucle)};boucle()}catch(e){console.warn('olivines691',e)}}
function ramasse691(I,k){const O=OLI691[k];try{if(typeof S!=='undefined'&&S){S.pi=S.pi||{};S.pi[k]=(S.pi[k]||0)+1}}catch(e){}
 try{const T=document.getElementById('incT');if(T){const tr=s=>typeof tr363==='function'?tr363(s):s;T.innerHTML='<b style="color:#'+new THREE.Color(O.c).getHexString()+'">◆ '+tr(O.n)+'</b> — '+O.o+'<br><i style="font-size:.85em">On dit qu’elle apporte '+tr(O.p)+' (croyance).</i>';clearTimeout(ramasse691.h);ramasse691.h=setTimeout(()=>{T.innerHTML=''},4500)}}catch(e){}
 try{if(typeof SND!=='undefined'&&SND.bip)SND.bip(1400,.08)}catch(e){}}
if(typeof incOuvrir287==='function'){const o0=incOuvrir287;incOuvrir287=function(){const r=o0.apply(this,arguments);try{let n=0;const w=()=>{if(typeof INC!=='undefined'&&INC&&INC.P&&INC.S3&&INC.h)poseIncarnation691(INC);else if(n++<60)setTimeout(w,300)};setTimeout(w,600)}catch(e){}return r}}
// ---------- 3) en duel : on serre sa pierre (les olivines du sac de l'histoire), et les sorciers des contes serrent la leur ----------
function lueur691(D,qui,k){try{const o=qui===D.A?D.D3.f.A:D.D3.f.B;if(!o||!o.g||typeof boite689!=='function')return;const b0=boite689(o.g.scene),U=Math.max(.01,(b0.max.y-b0.min.y)/1.6),G=new THREE.Group();G.scale.setScalar(U);D.D3.S.add(G);
 const c=new THREE.Vector3((b0.min.x+b0.max.x)/2/U,b0.min.y/U,(b0.min.z+b0.max.z)/2/U),col=OLI691[k].c;
 const an=new THREE.Mesh(new THREE.TorusGeometry(.55,.05,8,40),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.9}));an.rotation.x=Math.PI/2;an.position.copy(c).add(new THREE.Vector3(0,.05,0));G.add(an);
 const cr=cristal691(k,1.4);cr.position.copy(c).add(new THREE.Vector3(0,1.15,.25));G.add(cr);const L=new THREE.PointLight(col,2.2,4);L.position.copy(c).add(new THREE.Vector3(0,1.2,0));G.add(L);
 const t0=performance.now(),f=()=>{const u=(performance.now()-t0)/1600;if(u>=1){D.D3.S.remove(G);return}an.scale.setScalar(1+u*1.6);an.material.opacity=.9*(1-u);cr.position.y=c.y+1.15+u*.5;cr.rotation.y=u*8;L.intensity=2.2*(1-u);requestAnimationFrame(f)};f()}catch(e){}}
function serre691(D,qui,k,ia){const ad=qui===D.A?D.B:D.A,O=OLI691[k];
 if(k==='oli'){qui.pv=Math.min(qui.f.pv,qui.pv+Math.round(qui.f.pv*.2));ad.lent=Math.max(ad.lent||0,2.5)}// l'harmonie : il se refait, l'autre se calme
 if(k==='olj'){qui.pv=Math.min(qui.f.pv,qui.pv+Math.round(qui.f.pv*.1));qui.sg372=Math.min(100,(qui.sg372||0)+50)}// l'abondance : des forces, et la jauge du super coup
 if(k==='olo'){qui.sg372=100;qui.myst691=performance.now()+8000}// le mystique : le super coup est prêt
 if(k==='olr'){ad.brule=Math.max(ad.brule||0,4);ad.bruleD=4}// le feu : l'adversaire brûle
 lueur691(D,qui,k);try{if(typeof bulle690==='function')bulle690(qui.f.n,(ia?'':'')+(typeof tr363==='function'?tr363(O.n):O.n)+' — '+(typeof tr363==='function'?tr363(O.p):O.p))}catch(e){}}
// la réserve du joueur : celle de son histoire (les pierres trouvées au camp et en incarnation)
function reserve691(){try{return (typeof S!=='undefined'&&S&&S.pi)||null}catch(e){return null}}
if(typeof start381==='function'){const s3=start381;start381=function(G,A,B,el,dire){const r=s3.apply(this,arguments);try{if(G&&G.r===1&&el&&!el.querySelector('#oli691')){const R=reserve691();const d=document.createElement('div');d.id='oli691';d.style.cssText='position:absolute;left:50%;top:58px;transform:translateX(-50%);display:flex;gap:6px;z-index:5';
  const maj=()=>{d.innerHTML='';const R2=reserve691();Object.keys(OLI691).forEach(k=>{const n=R2&&R2[k]||0;if(!n||G['oli691'+k])return;const b=document.createElement('button');b.type='button';b.className='bt';const O=OLI691[k];b.title=(typeof tr363==='function'?tr363(O.n):O.n)+' : '+(typeof tr363==='function'?tr363(O.p):O.p);
   b.style.cssText='background:rgba(20,16,12,.75);color:#fff;border:2px solid #'+new THREE.Color(O.c).getHexString()+';border-radius:14px;padding:3px 9px;font:13px Georgia,serif;cursor:pointer';b.innerHTML='<span style="color:#'+new THREE.Color(O.c).getHexString()+'">◆</span> '+n;
   b.onclick=()=>{const D=window.DUEL_EN;if(!D||!D.A)return;const R3=reserve691();if(!R3||!R3[k])return;R3[k]--;if(!R3[k])delete R3[k];G['oli691'+k]=1;serre691(D,D.A,k);try{if(typeof sauve==='function')sauve()}catch(e){}maj()};d.appendChild(b)})};
  maj();if(d.children.length){el.appendChild(d);const nt=document.createElement('div');nt.style.cssText='position:absolute;left:50%;top:92px;transform:translateX(-50%);color:#e9dcc3;font:12px Georgia,serif;text-shadow:0 1px 3px #000;opacity:.85;z-index:5';nt.textContent='Vos pierres : une fois par match, chacune (croyance du jeu)';el.appendChild(nt)}}}catch(e){console.warn('oli691',e)}return r}}
// les sorciers des contes serrent leur pierre une fois, sous la moitié de leur vie : Grand-mère Kal et l'ombre de Sitarane l'orange
// (le mystique), Grand Diab et l'âme de Madame Desbassyns la rouge (le feu du volcan)
const CONTE691={kal:'olo',sitarane:'olo',grandiab:'olr',desbassyns:'olr'};
(function veille691(){try{const D=window.DUEL_EN;if(D&&D.A&&D.B&&D.D3&&D.D3.S)[D.A,D.B].forEach(c=>{const k=c&&c.f&&CONTE691[c.f.k];if(k&&!c.oli691&&c.pv>0&&c.pv<c.f.pv*.5){c.oli691=1;serre691(D,c,k,1)}})}catch(e){}setTimeout(veille691,400)})();
