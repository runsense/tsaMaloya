// ===== p696 (v685) : les roches de l'île, et les pierres venues de Madagascar =====
// « l'océanite, une variante de la roche, qu'on approfondira par rapport aux différentes roches de l'île, et qui formeront pouvoir,
//   mi-puissant, tels des labradorites, saphir brut ou rubis en ésotérisme » (l'auteur).
// ✅ Ce que dit la géologie :
//  · l'océanite : le basalte du Piton de la Fournaise bourré d'olivine (jusqu'à 60 % de la roche), que sortent les éruptions de flanc
//    (1977, 2005, 2007) — c'est la mère des olivines, et du sable vert du Tremblet (géosites de l'université de La Réunion) ;
//  · la roche pintade : un trachybasalte (hawaiite) du Piton des Neiges, tacheté de cristaux de plagioclase (lithothèque de l'ENS Lyon) —
//    le plagioclase est la famille de la labradorite ; ici, pas de reflets bleus ;
//  · le gabbro : une ancienne chambre magmatique du Piton des Neiges, refroidie lentement sous terre, mise à nu sous la passerelle de
//    l'Îlet à Vidot (Salazie) (académie de La Réunion) ;
//  · la ponce : le Piton des Neiges vieillissant a émis des trachytes, et des coulées de ponces et de cendres, jusqu'à Saint-Pierre ;
//  · la zéolithe : dans les vides du basalte (mésolite ou natrolite près du Bélier, à Salazie : mindat) — déjà dans le jeu.
//  · la labradorite à reflets bleus, le saphir et le rubis ne se trouvent pas à La Réunion : ils viennent de Madagascar.
// 🗣 « pintade » : on dit que le nom vient des taches claires, comme le plumage de la pintade.
// 🎮 Les pouvoirs sont une croyance du jeu. Les roches de l'île sont « mi-puissantes » ; les pierres de Madagascar, plus fortes, ne
//    s'obtiennent qu'en s'associant là-bas (comptoir de Madagascar). Leur commerce est anticipé : les grands gisements de saphir
//    (Ilakaka) et de rubis de Madagascar n'ont été exploités qu'à la fin du XXᵉ siècle.
const ROC696={
 oce:{n:'océanite',c:0x2c2a28,e:0x0e1a0a,o:'le basalte noir du volcan, bourré de grains verts d’olivine',p:'la force des olivines, doublée',rk:1},
 zeo:{n:'zéolithe',c:0xf2f0ea,e:0x2a2a2a,o:'les fines aiguilles blanches qui poussent dans les vides du basalte',p:'la clarté, qui lave les maux',rk:1},
 pin:{n:'roche pintade',c:0x6a6660,e:0x141412,o:'un basalte des Hauts tacheté de longs cristaux clairs, cousins de la labradorite',p:'un voile qui protège',rk:1},
 gab:{n:'gabbro',c:0x4c4a46,e:0x101010,o:'la roche grenue d’une ancienne chambre de lave du Piton des Neiges',p:'l’ancrage : on ne tombe plus',rk:1},
 pon:{n:'pierre ponce',c:0xcfcac0,e:0x2a2824,o:'une pierre de lave si légère qu’elle flotte',p:'la légèreté des pas',rk:1},
 lab:{n:'labradorite',c:0x3a4a5c,e:0x0a2a5a,o:'venue de Madagascar : une pierre grise où passe un éclat bleu quand on la tourne',p:'le voile qui renvoie les coups',mg:1},
 sap:{n:'saphir brut',c:0x2050b8,e:0x0a1a4a,o:'venu des terres de Madagascar, un cristal bleu, encore brut',p:'le ciel clair, qui éblouit et fige',mg:1},
 rub:{n:'rubis brut',c:0xb0142c,e:0x3a0610,o:'venu de Madagascar, un cristal rouge sombre, encore brut',p:'le cœur de feu, qui perce la garde',mg:1}};
try{if(typeof OLI691!=='undefined')Object.assign(OLI691,ROC696)}catch(e){}
try{if(typeof CRI!=='undefined')Object.assign(CRI,{oce:'océanite',pin:'roche pintade',gab:'gabbro',pon:'pierre ponce',sap:'saphir brut',rub:'rubis brut'})}catch(e){}
try{Object.assign(window.TR363=window.TR363||{},{'océanite':'oceanite','zéolithe':'zeolite','roche pintade':'“guinea-fowl” rock','gabbro':'gabbro','pierre ponce':'pumice','labradorite':'labradorite','saphir brut':'rough sapphire','rubis brut':'rough ruby',
 'la force des olivines, doublée':'the power of olivines, doubled','la clarté, qui lave les maux':'clarity, which washes ills away','un voile qui protège':'a veil that protects','l’ancrage : on ne tombe plus':'anchoring: no more falls','la légèreté des pas':'lightness of step',
 'le voile qui renvoie les coups':'the veil that sends blows back','le ciel clair, qui éblouit et fige':'the clear sky, which dazzles and freezes','le cœur de feu, qui perce la garde':'the heart of fire, which pierces the guard',
 'Vos pierres : une fois par match, chacune (croyance du jeu)':'Your stones: once per match, each one (a belief of the game)'})}catch(e){}
// ---------- 1) au camp : ce qu'on trouve en fouillant la roche ----------
function rocheCamp696(k,t){const eso=typeof esoP==='function'&&esoP();S.pi=S.pi||{};S.pi[k]=(S.pi[k]||0)+1;
 if(k==='oce'){S.pi.oli=(S.pi.oli||0)+1;fx(eso?{myst:2,coh:1}:{coh:1});log('Un bloc d’océanite sur la coulée : un basalte noir où l’olivine fait presque la moitié de la roche. On en détache aussi une olivine verte.'+(eso?' On dit que c’est la mère des olivines : serrée avant elles, elle double leur pouvoir.':''))}
 if(k==='pin'){fx(eso?{traque:-2,coh:1}:{coh:1});log('De la roche pintade : un basalte des Hauts tacheté de longs cristaux clairs, comme le plumage d’une pintade.'+(eso?' Ces cristaux sont cousins de la labradorite, sans ses reflets : on dit qu’ils voilent le camp aux yeux des chasseurs.':''))}
 if(k==='gab'){fx(eso?{gardiens:2,coh:2}:{coh:1});log('Sous l’îlet, du gabbro : une ancienne chambre de lave du Piton des Neiges, refroidie lentement sous terre, que le cirque a mise à nu.'+(eso?' On dit qu’il ancre : le camp tient bon.':''))}
 if(k==='pon'){fx(eso?{traque:-1,sante:1}:{sante:1});log('Des pierres ponces, si légères qu’elles flottent sur la ravine : les coulées du vieux Piton des Neiges.'+(eso?' On dit qu’elles allègent les pas : on marche plus loin sans laisser de trace.':''))}}
// les pierres de Madagascar : en s'associant là-bas — Fort-Dauphin (le sud) : la labradorite ; Diego-Suarez (le nord : ✅ saphirs d'Ambondromifehy) :
// le saphir ; les Hautes Terres (✅ rubis d'Andilamena, au bord nord-est des Hautes Terres) : le rubis
if(typeof regAssoc==='function'){const ra=regAssoc;regAssoc=function(k,i){window.REGK696=[k,i];return ra.apply(this,arguments)}}
if(typeof regJeu==='function'){const rj=regJeu;regJeu=function(code,fin){const ctx=window.REGK696;window.REGK696=null;return rj.call(this,code,function(ok){const r=fin.apply(this,arguments);try{if(ok&&ctx&&ctx[0]==='mada'){const g=(REG.mada||[])[ctx[1]]||[],nom=g[0]||'';
  const k=/Dauphin/.test(nom)?'lab':/Diego/.test(nom)?'sap':/Hautes/.test(nom)?'rub':null;if(!k)return r;const O=ROC696[k];S.pi=S.pi||{};S.pi[k]=(S.pi[k]||0)+1;
  const T={lab:'une labradorite, du sud des Antanosy : une pierre grise où passe un éclat bleu quand on la tourne',sap:'un saphir brut du Nord, des collines derrière la baie : un petit cristal bleu, à peine dégagé de sa gangue',rub:'un rubis brut, des marges des Hautes Terres : un cristal rouge sombre'};
  log('À '+nom+', on vous offre '+T[k]+'. La Réunion n’a pas de ces pierres : elles viennent de Madagascar.'+(typeof esoP==='function'&&esoP()?' On dit qu’elle porte '+O.p+'.':''))}}catch(e){console.warn('p696',e)}return r})}}
// ---------- 2) en incarnation : les roches au sol, là où la géologie les met ----------
function roche696(k,u){const O=ROC696[k],g=new THREE.Group();let s1=7;const rn=()=>{s1=(s1*16807)%2147483647;return s1/2147483647};
 const bloc=(col,r,sy)=>{const b=new THREE.Mesh(new THREE.DodecahedronGeometry(u*r,0),new THREE.MeshLambertMaterial({color:col}));b.scale.y=sy;b.position.y=u*r*sy*.7;b.rotation.y=rn()*3;g.add(b);return b};
 // les grains se posent À LA SURFACE du bloc (sinon ils restent cachés dedans) : une direction au hasard, vers le haut surtout
 const grains=(n,col,em,r0,taille,forme,sy)=>{sy=sy||.75;const m=new THREE.MeshStandardMaterial({color:col,emissive:em||0,roughness:.35});for(let i=0;i<n;i++){const geo=forme==='latte'?new THREE.BoxGeometry(u*taille*3,u*taille*.45,u*taille*.8):new THREE.OctahedronGeometry(u*taille*(0.6+rn()*.8),0);const d=new THREE.Mesh(geo,m);
   const a=rn()*6.28,el=Math.asin(rn()*.95),dx=Math.cos(el)*Math.cos(a),dy=Math.sin(el),dz=Math.cos(el)*Math.sin(a),R=u*r0*1.02;d.position.set(dx*R,R*sy*(.7+dy),dz*R);d.lookAt(d.position.clone().multiplyScalar(2));d.rotateZ(rn()*3);g.add(d)}};
 if(k==='oce'){bloc(0x2a2826,.3,.75);grains(26,0x3f9a2c,0x123a0c,.3,.035,0,.75)}
 else if(k==='pin'){bloc(0x6a6660,.3,.7);grains(22,0xeeeae0,0x2a2a28,.3,.03,'latte',.7)}
 else if(k==='gab'){bloc(0x3e3c38,.32,.8);grains(34,0xdcd8ce,0x141414,.32,.028,0,.8);grains(16,0x141412,0,.32,.03,0,.8)}
 else if(k==='pon'){const b=bloc(0xcfcac0,.24,.6);b.material.color.setHex(0xd6d0c4);const t=new THREE.Mesh(new THREE.DodecahedronGeometry(u*.14,0),new THREE.MeshLambertMaterial({color:0xbab4a6}));t.position.set(u*.3,u*.08,u*.05);g.add(t);grains(14,0x8a847a,0,.24,.018,0,.6)}
 else if(k==='zeo'){bloc(0x2e2c2a,.28,.7);const m=new THREE.MeshStandardMaterial({color:0xfaf8f2,emissive:0x3a3a3a,roughness:.3});for(let i=0;i<40;i++){const L=u*(.12+rn()*.12),n=new THREE.Mesh(new THREE.CylinderGeometry(u*.004,u*.008,L,4),m);const a=rn()*6.28,r=rn()*u*.1;n.position.set(Math.cos(a)*r,u*.33+L*.4,Math.sin(a)*r);n.rotation.set((rn()-.5)*1.3,0,(rn()-.5)*1.3);g.add(n)}}
 else{const m=new THREE.MeshStandardMaterial({color:O.c,emissive:O.e,roughness:.2,metalness:.15,transparent:true,opacity:.95});if(k==='lab'){bloc(0x4a4e52,.24,.6);const f=new THREE.Mesh(new THREE.CircleGeometry(u*.16,7),new THREE.MeshBasicMaterial({color:0x3aa0ff,transparent:true,opacity:.6,side:THREE.DoubleSide}));f.position.set(0,u*.22,u*.15);f.rotation.x=-.5;g.add(f);g.userData.reflet696=f}
  else{bloc(0x8a7a66,.16,.6);for(let i=0;i<3;i++){const L=u*(.2+rn()*.1),c=new THREE.Mesh(new THREE.CylinderGeometry(u*.055,u*.065,L,6),m);c.position.set((rn()-.5)*u*.14,u*.12+L*.35,(rn()-.5)*u*.14);c.rotation.set((rn()-.5)*.9,rn()*3,(rn()-.5)*.9);g.add(c)}}}
 // l'éclat (comme les olivines, pour qu'on la voie de loin) — discret pour les roches, vif pour les pierres de Madagascar
 const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32),col=new THREE.Color(O.rk?0xfff4d8:O.c);
 gr.addColorStop(0,'rgba(255,255,240,'+(O.rk?.8:1)+')');gr.addColorStop(.25,'rgba('+(col.r*255|0)+','+(col.g*255|0)+','+(col.b*255|0)+','+(O.rk?.4:.7)+')');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));sp.scale.setScalar(u*.8);sp.position.y=u*.42;g.add(sp);g.userData.sp691=sp;g.userData.k691=k;return g}
if(typeof cristal691==='function'){const c0=cristal691;cristal691=function(k,u){return ROC696[k]?roche696(k,u):c0.apply(this,arguments)}}
if(typeof geo691==='function'){const g0=geo691;geo691=function(I){const L=g0.apply(this,arguments)||[];try{const P=I.P;if(!P||!P.length)return L;const km=(lo,la)=>{const [X,Z]=xz(lo,la);let m=1e9;P.forEach(p=>{m=Math.min(m,Math.hypot(p[2]-X,p[3]-Z))});return m};/* les points du chemin : coordonnées de la carte, en km */
 if(km(55.714,-21.244)<9)L.push('oce');// les flancs du volcan : les blocs d'océanite des éruptions de flanc
 if(km(55.522,-21.06)<3)L.push('gab');// l'Îlet à Vidot
 if(km(55.4806,-21.0989)<10){if(Math.random()<.7)L.push('pin');if(Math.random()<.5)L.push('zeo')}// le massif du Piton des Neiges, ses cirques
 if(km(55.478,-21.34)<8)L.push('pon');// les ponces de Saint-Pierre
 }catch(e){}return L}}
// ---------- 3) en duel : serrer sa pierre ----------
function fiche696(c){if(!c.f._696)c.f=Object.assign({},c.f,{_696:1});return c.f}
function temps696(c,cle,v,ms){const f=fiche696(c);f[cle]=(f[cle]||0)+v;setTimeout(()=>{try{if(c.f&&c.f._696)c.f[cle]=(c.f[cle]||0)-v}catch(e){}},ms)}
if(typeof serre691==='function'){const s0=serre691;serre691=function(D,qui,k,ia){const ad=qui===D.A?D.B:D.A;
 // l'océanite double l'olivine serrée après elle
 if(/^ol[ijor]$/.test(k)||k==='oli'){const r=s0.apply(this,arguments);if(qui.oce696){qui.oce696=0;try{s0.call(this,D,qui,k,1)}catch(e){}}return r}
 if(!ROC696[k])return s0.apply(this,arguments);const O=ROC696[k];
 if(k==='oce'){qui.pv=Math.min(qui.f.pv,qui.pv+Math.round(qui.f.pv*.1));qui.oce696=1}
 if(k==='zeo'){['brule','bruleD','poison','lent','aveugle','stun'].forEach(x=>{if(qui[x])qui[x]=0});qui.pv=Math.min(qui.f.pv,qui.pv+Math.round(qui.f.pv*.08))}
 if(k==='pin')temps696(qui,'arm',.35,6000);
 if(k==='gab'){temps696(qui,'arm',.15,10000);qui.ancre696=performance.now()+10000}
 if(k==='pon')temps696(qui,'vit',Math.round((qui.f.vit||200)*.35),8000);
 if(k==='lab'){qui.voile696=performance.now()+6000;qui.pv696=qui.pv}
 if(k==='sap'){ad.stun=Math.max(ad.stun||0,1.5);ad.aveugle=Math.max(ad.aveugle||0,3)}
 if(k==='rub'){temps696(ad,'arm',-.3,8000);ad.brule=Math.max(ad.brule||0,3);ad.bruleD=Math.max(ad.bruleD||0,3)}
 try{lueur691(D,qui,k)}catch(e){}try{if(typeof bulle690==='function')bulle690(qui.f.n,(typeof tr363==='function'?tr363(O.n):O.n)+' — '+(typeof tr363==='function'?tr363(O.p):O.p))}catch(e){}}}
// le voile de la labradorite renvoie une part des coups ; le gabbro empêche de tomber
(function veille696(){try{const D=window.DUEL_EN;if(D&&D.A&&D.B){const t=performance.now();[D.A,D.B].forEach(c=>{const ad=c===D.A?D.B:D.A;
 if(c.voile696>t){if(c.pv696!=null&&c.pv<c.pv696){const d=c.pv696-c.pv;ad.pv=Math.max(1,ad.pv-d*.6);ad.touche=.15}c.pv696=c.pv}else if(c.voile696){c.voile696=0;c.pv696=null}
 if(c.ancre696>t&&c.down>0)c.down=0})}}catch(e){}requestAnimationFrame(veille696)})();
