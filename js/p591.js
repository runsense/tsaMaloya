// ===== p591 : le donjon des tunnels de lave se joue dans le moteur du commando (3D, cônes de vue, ombre, compétences) =====
// « Donjon, des tunnels ! bien ?? mais pourquoi pas comme le commando ?? » : l'aventure des tunnels de lave était un petit jeu 2D vu de
// dessus (salles, clés). Elle devient une mission d'infiltration du même moteur que les commandos : sous le Piton des Neiges, les
// gardiens du chemin d'Hanuman veillent dans les galeries ; une mystique, seule (l'histoire le veut : on descend seul au chemin d'Hanuman), doit
// atteindre la pierre gravée (rester 3 s sur ✦), avec la brume pour seule arme. La lave luit au fond des fissures : on ne la traverse pas.
// ✅ Les tunnels de lave existent sous les coulées de l'île (Piton de la Fournaise, Piton des Neiges). 🎮 Le chemin d'Hanuman, ses
// gardiens et la pierre gravée sont un mythe du jeu.
try{CMD.M.tunnels591={n:'Les tunnels de lave',lieu:'Sous le Piton des Neiges, les tunnels de lave (conte)',but:'rite',sur:'Aventure',
 t:'Sous le Piton des Neiges, des galeries de lave refroidie. Les gardiens du chemin d’Hanuman y veillent, lanterne à la main. Seule, une mystique des Hauts descend jusqu’à la pierre gravée (restez trois secondes sur ✦). Sa seule arme : la brume des esprits (Espace, quatre secondes invisible). Ne marchez pas dans la lave.',
 her:['myst'],mod:{myst:'mystique'},ennemi:null,
 map:['######################',
      '#h....#.....~~.......#',
      '#h....#.b...~~..b....#',
      '#..####.....~~...###.#',
      '#.......b.......#....#',
      '###..#####..b...#..b.#',
      '#....#...#......#....#',
      '#.b..#.O.#..~~~.####.#',
      '#....#...#..~~~......#',
      '#....##.##..~~~...b..#',
      '#.b..........b.......#',
      '####...#####....###..#',
      '#X.....#.........b...#',
      '######################'],
 g:[[[3,4],[10,4],[10,10],[3,10]],[[14,1],[20,1],[20,2],[14,2]],[[13,10],[19,10],[19,12],[13,12]]]};
 Object.assign(NOMS441,{tunnels591:{myst:['La mystique des Hauts','brume']}});
 Object.assign(window.TR363=window.TR363||{},{'Les tunnels de lave':'The lava tunnels'})}catch(e){console.warn('p591',e)}
// le décor de grotte : voûte sombre, piliers de basalte (ils cachent), lave qui luit
{const m0=mission537;mission537=function(src,k){const D=m0.apply(this,arguments);if(D&&k==='tunnels591'){D.decor='grotte';D.nuit=true;D.th='lave';D.garde='indien'}/* v587 : gardiens du chemin d’Hanuman (et non des miliciens colons) ; : parois de roche, plus de murs maçonnés */return D}}
{const i0=infil537;infil537=function(src,k,fin){const C=i0.apply(this,arguments);try{if(k==='tunnels591'&&C&&C.SC){const SC=C.SC,MP=C.MP,T=INF537.T||2.4,RW=MP[0].length,RH=MP.length,wx=x=>(x-RW/2)*T,wz=y=>(y-RH/2)*T;
  SC.background=new THREE.Color(0x07060a);if(SC.fog){SC.fog.color.setHex(0x07060a);SC.fog.near=14;SC.fog.far=46}
  const basalte=new THREE.MeshLambertMaterial({color:0x2e2a28}),lave=new THREE.MeshBasicMaterial({color:0xff5a10});
  for(let j=0;j<RH;j++)for(let i=0;i<RW;i++){const c=MP[j][i],X=wx(i+.5),Z=wz(j+.5);
   if(c==='b'){/* v587 : des éboulis de basalte (plus de colonnes) */for(let q=0;q<3;q++){const p=new THREE.Mesh(new THREE.DodecahedronGeometry(.45+Math.random()*.35,1),basalte);p.material.flatShading=true;p.scale.set(1.2+Math.random()*.4,.6+Math.random()*.35,1+Math.random()*.4);p.position.set(X+(Math.random()-.5)*1.1,.35,Z+(Math.random()-.5)*1.1);p.rotation.y=Math.random()*3;SC.add(p)}}
   if(c==='~'){const l=new THREE.Mesh(new THREE.PlaneGeometry(T,T).rotateX(-Math.PI/2),lave);l.position.set(X,.06,Z);SC.add(l);if((i+j)%3===0){const L=new THREE.PointLight(0xff6a20,1.4,9);L.position.set(X,1.2,Z);SC.add(L)}}}
  // (pas de voûte : la caméra regarde d'en haut) ; un peu de lumière chaude de la lave partout
  SC.add(new THREE.AmbientLight(0x6a4a3a,.55));}}catch(e){console.warn('p591 grotte',e)}return C}}
// la lave ne se traverse pas, même à la nage : la mystique n'a pas la nage, c'est déjà le cas ; le menu ouvre cette mission
{const mp=menuPJ;menuPJ=function(){const r=mp.apply(this,arguments);try{const e=$('ecran'),b=e&&e.querySelector('[data-av="lave"]');if(b&&!b.dataset.p591){b.dataset.p591=1;const s=b.querySelector('small');if(s)s.textContent='Sous le Piton des Neiges : les galeries de lave, en 3D, comme les commandos — seule, avec la brume des esprits contre les cônes de vue des gardiens.';
   b.onclick=ev=>{ev.stopImmediatePropagation();e.hidden=true;try{ouvrirCommando('tunnels591',()=>menuPJ())}catch(x){console.warn(x)}};
   const v2=document.createElement('button');v2.className='bt sec';v2.style.cssText='display:block;width:100%;text-align:left;margin:6px 0';v2.innerHTML='<b>Le donjon des tunnels (vue de dessus)</b><br><small style="opacity:.8">L’ancienne version : salles, clés et portes scellées.</small>';v2.onclick=()=>{e.hidden=true;ouvrirAventure({mode:'lave',lieu:'le Piton des Neiges',hanuman:true},()=>menuPJ())};v2.dataset.av='lave2';b.after(v2)}}catch(e){}return r}}
// une mission, autant d'équipiers que l'histoire en compte : le père qui revient chercher les siens est seul ; Ravaka part seule
// en songe au sanctuaire ; à Moka, un seul marin de la Compagnie se glisse dans le jardin. Les vrais coups de main restent en équipe.
try{CMD.M.retour524.her=['lame'];CMD.M.sanct.her=['myst'];CMD.M.moka.her=['lame'];
 Object.assign(NOMS441,{retour524:Object.assign({},NOMS441.retour524||{},{lame:['Le père','couteau']}),moka:Object.assign({},NOMS441.moka||{},{lame:['Le marin de la Compagnie','couteau']}),sanct:Object.assign({},NOMS441.sanct||{},{myst:['Ravaka, en songe','brume']})});
 CMD.M.sanct.t='Un songe mène Ravaka, seule, dans un temple de l’Inde du Sud gardé par les soldats du comptoir : les siddhar y gardent une tablette venue, dit-on, du pays englouti. Atteindre l’autel et y rester trois secondes ; la brume des ancêtres est sa seule arme.'}catch(e){console.warn('p591 équipes',e)}
