// ===== p619 : « Choisissez votre combattant » — le mode arcade des duels =====
// Demande de l'auteur : « les combats commencent par le choix des joueurs qui s'affichent un peu comme ça (la grille de portraits
// des jeux de combat) ; puis on joue contre 4 personnages tirés au hasard — un hasard orienté selon la classe du personnage (conte,
// histoire, colon contre marron) —, avec certains qui sont bloqués mais que l'on débloque, et qui ouvrent des tournois ».
//  · une grille de portraits : chaque combattant du jeu peint une fois depuis son modèle 3D (tête et épaules) ;
//  · les combattants verrouillés restent dans la grille, grisés avec 🔒 et la façon de les débloquer (songes, tournois gagnés…) ;
//  · quatre adversaires tirés selon la classe : un marron affronte surtout des colons et des chasseurs de marrons, un colon surtout
//    des marrons, un personnage de conte surtout des contes, un champion des champions et des arts venus d'ailleurs ;
//    le quatrième est le plus fort de sa classe ;
//  · gagner les quatre duels compte comme un tournoi gagné : les paliers des champions et des boss s'ouvrent avec ces victoires.
// 🎮 Mode de jeu.
const CL619={marron:'Marrons',colon:'Colons et chasseurs',conte:'Contes',monde:'Arts d’ailleurs',champion:'Champions de l’île',quartier:'Boss de quartier',histoire:'Songes d’histoire',pirate:'Forbans'};
const COUL619={marron:'#7a5a2e',colon:'#6a2a2a',conte:'#3a2a5a',monde:'#2a5a5a',champion:'#8a6a1a',quartier:'#5a3a2a',histoire:'#2a4a6a',pirate:'#2a3a4a'};
const MOD619={desb371:'colone',simangalove:'simangavole',raharianne:'raharianne',milicienFr:'soldat_en',milicienEn:'soldat_en',colon:'p7_colon',gouverneur:'gouverneur',malabar:'indien',malgache:'moraingy',capoeira:'capoeira',chinois:'chinois',dimitile:'p1a_chasseur',heva:'femme_sagaie',cimendef:'jeune_pagne',gardien:'mystique',milicien:'milicien',commandeur:'commandeur',mussard:'p7_colon',anglais:'soldat_en',ombre:'pretre',tijean:'conte_tijean',grandiab:'conte_grandiab',kal:'conte_kal',sitarane:'conte_sitarane',desbassyns:'conte_desbassayns'};
function classe619(k){const f=DUE.F[k]||{};
 if(/^(dimitile|heva|cimendef|simangalove|raharianne|laverdure284|anchaing284|captif437)$/.test(k))return 'marron';
 if(/^(gouverneur|colon|milicienFr|milicienEn|anglais|milicien|commandeur|mussard|desbassyns|marin437|officier437|delacour)$/.test(k))return 'colon';
 if(/^(tijean|grandiab|kal|sitarane|gardien|ombre|mafate282|vampaya)$/.test(k))return 'conte';
 if(/^(malabar|malgache|capoeira|chinois)$/.test(k))return 'monde';
 try{if(CHAMP277.find(c=>c.k===k))return 'champion'}catch(e){}
 try{if(BOSS278.find(c=>c.k===k))return 'quartier'}catch(e){}
 try{if(PERS277.find(p=>p.k===k))return 'histoire'}catch(e){}
 try{if(PIR437.find(p=>p.k===k))return 'pirate'}catch(e){}
 return null}
function modele619(k){const m=(window.MOD3X&&MOD3X[k])||null;return m?m[0]:MOD619[k]||null}
function liste619(){const L=[];for(const k in DUE.F){const c=classe619(k);if(c&&modele619(k)&&DUE.F[k]&&DUE.F[k].n)L.push(k)}const ordre=Object.keys(CL619);return L.sort((a,b)=>ordre.indexOf(classe619(a))-ordre.indexOf(classe619(b)))}
// verrou : les mêmes règles que les menus des tournois (songes vus, tournois gagnés, course du gramoun…)
function verrou619(k){try{if(typeof PERS277!=='undefined'&&PERS277.find(p=>p.k===k)&&!debloque277(k)){const p=PERS277.find(p=>p.k===k);return 'Le voir en songe : '+p.dem}}catch(e){}
 try{const c=CHAMP277.find(c=>c.k===k);if(c&&!champOk277(c))return c.n+' tournoi'+(c.n>1?'s':'')+' gagné'+(c.n>1?'s':'')+' (le mode arcade compte)'}catch(e){}
 try{if(BOSS277.find(b=>b[0]===k)&&!bossOk277(k))return 'Finir la course du gramoun'}catch(e){}
 try{const b=BOSS278.find(b=>b.k===k);if(b&&!bossOk278(b))return 'Le battre au tournoi des boss, ou le voir en songe'}catch(e){}
 return null}
// le portrait : le modèle 3D peint une fois, tête et épaules
const POR619={},FILE619=[];let R619=null,occ619=0;
function portrait619(k,cb){if(POR619[k]){if(POR619[k].url)cb(POR619[k].url);else POR619[k].cb.push(cb);return}POR619[k]={cb:[cb]};FILE619.push(k);suite619()}
function suite619(){if(occ619||!FILE619.length)return;occ619=1;const k=FILE619.shift(),n=modele619(k),fin=u=>{POR619[k].url=u;POR619[k].cb.forEach(f=>{try{f(u)}catch(e){}});occ619=0;setTimeout(suite619,30)};
 if(!n||typeof p3Charge!=='function'){fin('');return}try{p3Charge(n)}catch(e){}let essais=0;
 const go=()=>{if(!P3.buf[n]){if(P3.ok[n]===0||essais++>80){fin('');return}setTimeout(go,250);return}
  p3Instance(n).then(I=>{try{if(!R619){R619=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R619.setSize(160,200);R619.setClearColor(0,0)}
   const S=new THREE.Scene();S.add(new THREE.AmbientLight(0xffffff,.7));const d=new THREE.DirectionalLight(0xfff2dc,.9);d.position.set(1.5,2.5,3);S.add(d);const o=I.g.scene;S.add(o);try{if(k==='desb371'&&window.IMG646&&IMG646.complete){const T=new THREE.Texture(IMG646);T.needsUpdate=true;T.flipY=false;T.encoding=THREE.sRGBEncoding;o.traverse(q=>{if(q.isSkinnedMesh&&q.material&&!Array.isArray(q.material)&&q.material.map&&q.material.map.image&&q.material.map.image.width>=1024){const c=q.material.clone();T.wrapS=c.map.wrapS;T.wrapT=c.map.wrapT;c.map=T;q.material=c}})}}catch(e){}/* v655 : Madame Desbassayns en portrait — la colone et sa texture repeinte (p646), pas le modèle de conte jugé caricatural */
   try{const cl=(I.g.animations||[]).find(a=>/garde|repos_debout|repos/.test(a.name));if(cl&&I.mx){I.mx.clipAction(cl).play();I.mx.update(.5)}}catch(e){}
   o.updateMatrixWorld(true);let hd=null,mx=-1e9,mn=1e9;const v=new THREE.Vector3();o.traverse(c=>{if(c.isBone){c.getWorldPosition(v);mx=Math.max(mx,v.y);mn=Math.min(mn,v.y);if(!hd&&/head$/i.test(c.name))hd=v.clone()}});
   const H=isFinite(mx-mn)&&mx-mn>.3?mx-mn:1.7;const cy=hd?hd.y-H*.1:mn+H*.78,cx=hd?hd.x:0,cz=hd?hd.z:0;
   const C=new THREE.PerspectiveCamera(30,160/200,.05,50);C.position.set(cx+H*.12,cy+H*.03,cz+H*.62);C.lookAt(cx,cy,cz);R619.render(S,C);const u=R619.domElement.toDataURL('image/png');
   o.traverse(c=>{if(c.geometry)c.geometry.dispose()});fin(u)}catch(e){fin('')}}).catch(()=>fin(''))};go()}
// le tirage des quatre adversaires, orienté par la classe
const POIDS619={marron:{colon:3,conte:1},colon:{marron:3,pirate:1,monde:1},conte:{conte:2,histoire:1,marron:1,colon:1},monde:{monde:2,champion:2,quartier:1},
 champion:{champion:3,monde:1,quartier:1},quartier:{quartier:2,champion:2},histoire:{histoire:2,colon:1,marron:1},pirate:{colon:3,pirate:1}};
const FORT619=['sitarane','grandiab','desbassyns','ombre','chkarate','chboxe','gouverneur','dimitile','vampaya','labuse437'];
function tirage619(moi){const c=classe619(moi),W=POIDS619[c]||{colon:1,marron:1},L=liste619().filter(k=>k!==moi&&W[classe619(k)]),pris=[];
 for(let i=0;i<3&&L.length;i++){let tot=0;L.forEach(k=>tot+=W[classe619(k)]);let r=Math.random()*tot,j=0;for(;j<L.length;j++){r-=W[classe619(L[j])];if(r<=0)break}pris.push(L.splice(Math.min(j,L.length-1),1)[0])}
 const f=L.filter(k=>FORT619.includes(k)).sort((a,b)=>FORT619.indexOf(a)-FORT619.indexOf(b));const dernier=f[0]||L[Math.floor(Math.random()*L.length)];if(dernier)pris.push(dernier);return pris.slice(0,4)}
// l'écran
function arcade619(retour){retour=retour||(()=>menuPJ());let el=document.getElementById('arc619');if(el)el.remove();el=document.createElement('div');el.id='arc619';
 el.style.cssText='position:fixed;inset:0;z-index:9000;overflow:auto;background:radial-gradient(ellipse at 50% 20%,#3a2a1a,#0e0a08 70%);color:#f3e7cf;font:15px Georgia,serif;padding:14px max(14px,env(safe-area-inset-left,0px)) 24px';
 document.body.appendChild(el);const L=liste619();let sel=null;
 const carte=k=>{const f=DUE.F[k],c=classe619(k),lk=verrou619(k);return '<button class="c619'+(lk?' lk':'')+'" data-k="'+k+'" title="'+(f.n+(lk?' — 🔒 '+lk:'')).replace(/"/g,'&quot;')+'" style="border-color:'+COUL619[c]+'"><span class="im"><img alt="" data-p="'+k+'"></span><span class="nm">'+(lk?'🔒 ':'')+f.n.replace(/^(Le |La |L’)/,'')+'</span></button>'};
 const groupes=Object.keys(CL619).map(c=>{const K=L.filter(k=>classe619(k)===c);return K.length?'<h3 style="margin:14px 0 6px;font-size:14px;letter-spacing:.08em;text-transform:uppercase;color:#e8be5a">'+CL619[c]+'</h3><div class="g619">'+K.map(carte).join('')+'</div>':''}).join('');
 el.innerHTML='<style>#arc619 .g619{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}#arc619 .c619{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;background:#1c140e;border:3px solid;border-radius:6px;overflow:hidden;transition:transform .12s}#arc619 .c619:hover,#arc619 .c619.on{transform:scale(1.06);box-shadow:0 0 0 3px #f0c860}#arc619 .c619 .im{display:block;width:100%;aspect-ratio:4/5;background:linear-gradient(#5a4632,#2a1e14)}#arc619 .c619 img{width:100%;height:100%;object-fit:cover;display:block}#arc619 .c619 img:not([src]){visibility:hidden}#arc619 .c619 .nm{font-size:11px;line-height:1.15;padding:4px 3px;text-align:center;min-height:2.3em}#arc619 .c619.lk img{filter:grayscale(1) brightness(.45)}#arc619 .c619.lk .nm{opacity:.6}#arc619 .bt619{font:bold 15px Georgia,serif;padding:10px 18px;border-radius:8px;border:0;background:#e8be5a;color:#1c140e;cursor:pointer}#arc619 .bt619.sec{background:#3a2c20;color:#f3e7cf}</style>'+
  '<div style="max-width:980px;margin:0 auto"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><h1 style="margin:0;font-size:clamp(22px,5vw,38px);letter-spacing:.06em;text-transform:uppercase;color:#f0c860;text-shadow:0 2px 0 #000">Choisissez votre combattant</h1><span style="margin-left:auto"></span><button class="bt619 sec" id="a619Q">Retour</button></div>'+
  '<p style="opacity:.8;margin:6px 0 10px">Quatre duels à la suite, contre des adversaires tirés selon votre camp. Les quatre gagnés comptent comme un tournoi : de nouveaux combattants s’ouvrent.</p>'+
  '<div id="a619D" style="position:sticky;top:0;z-index:2;background:#140e0aee;border:1px solid #6a5a40;border-radius:8px;padding:8px 12px;margin-bottom:6px;min-height:44px">Survolez ou touchez un portrait.</div>'+groupes+'</div>';
 el.querySelector('#a619Q').onclick=()=>{el.remove();retour()};
 el.querySelectorAll('img[data-p]').forEach(im=>portrait619(im.dataset.p,u=>{if(u)im.src=u;else im.style.visibility='hidden'}));
 const D=el.querySelector('#a619D');const montre=k=>{const f=DUE.F[k],lk=verrou619(k),c=classe619(k);D.innerHTML='<b style="font-size:17px">'+f.n+'</b> <small style="color:#e8be5a">· '+CL619[c]+(f.st&&DUE.STY&&DUE.STY[f.st]?' · '+DUE.STY[f.st]:'')+'</small><br><small style="opacity:.85">'+(f.d||'')+'</small>'+(lk?'<br><b style="color:#e8be5a">🔒 Pour le débloquer : '+lk+'</b>':'<div style="margin-top:6px"><button class="bt619" id="a619G">Combattre avec '+f.n+' ▶</button></div>');const g=D.querySelector('#a619G');if(g)g.onclick=()=>{el.remove();parcours619(k,retour)}};
 el.querySelectorAll('.c619').forEach(b=>{b.onmouseenter=()=>{if(!sel)montre(b.dataset.k)};b.onclick=()=>{el.querySelectorAll('.c619.on').forEach(x=>x.classList.remove('on'));b.classList.add('on');sel=b.dataset.k;montre(sel)}})}
function parcours619(moi,retour){const adv=tirage619(moi);let n=0,perdu=0;const e=$('ecran');
 const etape=msg=>{e.hidden=false;const pt=k=>'<span style="display:inline-flex;flex-direction:column;align-items:center;width:84px;margin:4px"><img data-p="'+k+'" alt="" style="color:transparent;width:76px;height:95px;object-fit:cover;border-radius:6px;border:2px solid '+COUL619[classe619(k)]+';background:#2a1e14"><small style="text-align:center;line-height:1.1;margin-top:2px">'+DUE.F[k].n+'</small></span>';
  e.innerHTML='<div class="bloc"><h1>'+DUE.F[moi].n+' — mode arcade</h1>'+(msg?'<p>'+msg+'</p>':'')+'<div style="display:flex;align-items:center;flex-wrap:wrap;gap:4px">'+pt(moi)+'<b style="font-size:22px;margin:0 6px">VS</b>'+adv.map((k,i)=>'<span style="opacity:'+(i<n?.4:1)+';position:relative">'+pt(k)+(i<n?'<b style="position:absolute;top:30px;left:30px;font-size:26px">✔</b>':'')+'</span>').join('')+'</div>'+
   (n<adv.length&&!perdu?'<button class="bt" id="a619C">Duel '+(n+1)+' sur '+adv.length+' : '+DUE.F[adv[n]].n+'</button> ':'')+(perdu?'<button class="bt" id="a619Re">Rejouer ce duel</button> ':'')+'<button class="bt sec" id="a619Ch">Choisir un autre combattant</button> <button class="bt sec" id="a619Qu">Retour aux petits jeux</button></div>';
  e.querySelectorAll('img[data-p]').forEach(im=>portrait619(im.dataset.p,u=>{if(u)im.src=u}));
  const c=$('a619C');if(c)c.onclick=()=>{e.hidden=true;ouvrirDuel(moi,adv[n],r=>{if(r&&r.annule){etape('');return}if(r&&r.ok){n++;if(n>=adv.length){try{PALM186.gagne('arcade',moi)}catch(x){}}etape(n>=adv.length?'🏆 <b>'+DUE.F[moi].n+' a gagné ses quatre duels !</b> Cela compte comme un tournoi gagné : regardez quels combattants se sont ouverts.':'Victoire contre '+DUE.F[adv[n-1]].n+'. Au suivant.')}else{perdu=1;etape('Défaite contre '+DUE.F[adv[n]].n+'.')}})};
  const re=$('a619Re');if(re)re.onclick=()=>{perdu=0;etape('Revanche contre '+DUE.F[adv[n]].n+'.')};$('a619Ch').onclick=()=>{e.hidden=true;arcade619(retour)};$('a619Qu').onclick=()=>retour()};
 etape('')}
// l'entrée, en tête des duels de légende
{const m0=menuPJ;menuPJ=function(){const r=m0.apply(this,arguments);try{const e=$('ecran');if(e&&!e.querySelector('#arcE619')){const h=[...e.querySelectorAll('h2')].find(h=>/Duels de légende/.test(h.textContent));const b=document.createElement('button');b.id='arcE619';b.className='bt';b.style.cssText='display:block;width:100%;text-align:left;margin:8px 0';b.innerHTML='<b>🎮 Choisissez votre combattant</b> — mode arcade<br><small style="opacity:.85">La grille de tous les combattants, puis quatre duels contre des adversaires tirés selon votre camp.</small>';b.onclick=()=>{e.hidden=true;arcade619(()=>menuPJ())};
  if(h)h.after(b);else{const bl=e.querySelector('.bloc');if(bl)bl.insertBefore(b,bl.children[2]||null)}}}catch(x){}return r}}
try{Object.assign(window.TR363=window.TR363||{},{'Choisissez votre combattant':'Choose your fighter','Retour':'Back','Marrons':'Maroons','Colons et chasseurs':'Settlers and hunters','Contes':'Tales','Arts d’ailleurs':'Arts from elsewhere','Champions de l’île':'Island champions','Boss de quartier':'Neighbourhood bosses','Songes d’histoire':'History dreams','Forbans':'Pirates'})}catch(e){}
