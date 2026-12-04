// ===== p573 : le poste de guet de 1709 — avant l'élection, pendant que les chefs montent au piton =====
// Avant : après la cinématique, une marche « rassembler les éclaireurs » sans enjeu. Maintenant, c'est la nuit d'avant l'élection :
// les chefs se rassemblent au piton, et vous tenez le guet sur le sentier d'accès.
//  · Trois postes précis (✦ sur des crêtes au-dessus du sentier, vues plongeantes sur la ravine) ; ailleurs, la forêt cache tout.
//  · Un détachement monte vers le piton, avec ses chiens. Le chien sent selon le vent (p572) ; l'homme voit (cône, debout).
//  · Au poste, baissé (C), T : observer. Quand vous les voyez en contrebas, T : le signal (le cri de l'oiseau, convenu) — tôt, le conseil
//    se déplace à temps ; tard, il se disperse de justesse ; jamais, il est surpris.
// ✅ Les postes de guet des camps marrons, sur des crêtes et des pitons, sont attestés par l'archéologie du marronnage et les récits
// des détachements. 🗣 Les signaux convenus (cris d'oiseaux, sifflets) sont rapportés par la tradition. 🎮 Cette nuit-là est du jeu.
try{INC287.guet1709={n:'Le poste de guet',sous:'Mafate, 1709 — la nuit d’avant l’élection',fin:{f:'libre'},ch:[
 {t:'Le guet',an:'1709',heros:{n:'le guetteur',m:'jeune_pagne'},comp:[],obj:'Repérer le détachement depuis un poste de guet et donner le signal avant qu’il approche du piton',b0:0,b1:0,chas:3,faux:0,guet573:1,
  route:[[55.425,-21.065],[55.418,-21.074],[55.409,-21.084]],
  intro:'Cette nuit, les chefs des Hauts montent au piton pour élire leur chef. On vous a posté au guet. En dessous, le sentier de la ravine : si un détachement monte, il faut le voir avant qu’il vous voie, et prévenir. Trois postes (✦) sur les crêtes regardent le sentier ; ailleurs, la forêt cache tout. Au poste : baissé (C), T pour observer, puis T pour le signal. Le vent est affiché en haut : le chien sent ce qu’il lui porte.',
  finT:'Le cri de l’oiseau a couru de crête en crête. Le conseil s’est déplacé plus haut, dans la brume : l’élection aura lieu.',
  v:'✅ Postes de guet sur crêtes et pitons : archéologie du marronnage. 🗣 Signaux convenus : tradition. 🎮 Cette nuit et ce détachement sont du jeu.'}]};
 Object.assign(window.TR363=window.TR363||{},{'Le poste de guet':'The lookout post','Le guet':'The watch'})}catch(e){}
{const b0=incBoucle287;incBoucle287=function(){const I=typeof INC!=='undefined'?INC:null;const r=b0.apply(this,arguments);try{if(!I||INC!==I||!I.C||!I.C.guet573||!I.P||!I.h)return r;
  const now=performance.now(),dt=Math.min(.1,(now-(I.tg573||now))/1000);I.tg573=now;const N=I.N,h=I.h;
  if(!I.g573){// on ne gagne pas en descendant le sentier : seulement par le signal (voir incFinCh287 plus bas)
   // les postes : trois crêtes au-dessus du sentier, à 25, 45 et 65 % de la descente
   I.g573={post:[],vu:0,sig:0,t0:now};[.25,.45,.65].forEach(f=>{const i=Math.floor(f*(N-1)),p=I.P[i],q=I.P[Math.min(N-1,i+3)];const tx=q[0]-p[0],tz=q[1]-p[1],tl=Math.hypot(tx,tz)||1,nx=-tz/tl,nz=tx/tl;let best=null;
    for(const s of [-1,1])for(let d=12;d<=40;d+=4){const x=p[0]+nx*d*s,z=p[1]+nz*d*s,y=I.hAt(x,z);if(!best||y>best.y)best={x,z,y}}
    if(best&&best.y>I.hAt(p[0],p[1])+3){const g=new THREE.Group(),M=new THREE.MeshLambertMaterial({color:0x8a8070});for(let k=0;k<4;k++){const s=new THREE.Mesh(new THREE.DodecahedronGeometry(.28-k*.05,0),M);s.position.set((k%2)*.1,.2+k*.32,0);g.add(s)}
     const fan=new THREE.Mesh(new THREE.ConeGeometry(.08,1.1,5),new THREE.MeshLambertMaterial({color:0xd8c080}));fan.position.y=1.7;g.add(fan);g.position.set(best.x,best.y,best.z);I.S3.add(g);best.i=i;I.g573.post.push(best)}});
   // le détachement part du bas du sentier
   I.CH.forEach((o,c)=>{o.g573=N-1-c*10})}
  const G=I.g573;
  // le détachement monte (il ne fait plus les cent pas), les chiens devant
  I.CH.forEach(o=>{if(o.hs)return;o.g573=Math.max(0,o.g573-dt*(G.sig?-.6:.75));const i=Math.max(0,Math.min(N-2,Math.floor(o.g573))),p=I.P[i],q=I.P[i+1],u=o.g573-i;o.i=o.g573;o.i0=o.g573;o.dir=-1;
   o.x=p[0]+(q[0]-p[0])*u;o.z=p[1]+(q[1]-p[1])*u;o.ang=Math.atan2(p[0]-q[0],p[1]-q[1]);if(o.root){o.root.position.set(o.x,I.hAt(o.x,o.z),o.z);o.root.rotation.y=o.ang}
   if(o.chien){o.chien.position.set(o.x+Math.sin(o.ang)*1.6,I.hAt(o.x,o.z),o.z+Math.cos(o.ang)*1.6);o.chien.rotation.y=o.ang-Math.PI/2}});
  const tete=Math.min(...I.CH.filter(o=>!o.hs).map(o=>o.g573));
  // au poste ?
  const pst=G.post.find(p=>Math.hypot(h.x-p.x,h.z-p.z)<4.5);I.poste573=pst||null;
  if(pst&&!G.dit){G.dit=1;incMsg287(G.vu?'Le poste. T : le signal.':'Un poste de guet : la vue plonge sur le sentier. Baissez-vous (C), puis T pour observer.')}if(!pst)G.dit=0;
  // surpris : le détachement arrive au piton sans signal
  if(!G.sig&&tete<N*.08&&!G.fin){G.fin=1;I.pause=1;try{fx405({traque:6,coh:-5},'Le détachement a surpris le conseil au piton.')}catch(e){}
   incNarre287('Surpris','Personne n’a crié. Le détachement débouche au piton pendant que les chefs parlent : on fuit dans la nuit, deux hommes sont pris. L’élection attendra.','',()=>{const F=I.F;incFermer287();F&&F()})}}catch(e){}return r}}
// T au poste : observer, puis donner le signal
function guetT573(e){try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.C||!I.C.guet573||I.pause||(e&&e.repeat))return;const G=I.g573;if(!G)return;
 if(!I.poste573){incMsg287('D’ici, la forêt cache le sentier : il faut un poste de guet (✦).');return}
 if(!G.vu){if(!I.baisse){incMsg287('Debout sur la crête, on vous verrait de loin : baissez-vous (C) avant d’observer.');return}
  const p=I.poste573,vus=I.CH.filter(o=>!o.hs&&o.g573>p.i&&o.g573-p.i<I.N*.45&&I.hAt(o.x,o.z)<p.y-1);
  if(!vus.length){incMsg287('Le sentier est vide sous la lune. Rien ne bouge… pour l’instant.');return}
  G.vu=1;incMsg287('Là, en contrebas : '+vus.length+' homme'+(vus.length>1?'s':'')+' et leurs chiens montent par la ravine. T : le signal.');return}
 if(!G.sig){G.sig=1;const tete=Math.min(...I.CH.filter(o=>!o.hs).map(o=>o.g573)),tot=tete/I.N;
  try{if(tot>.45)fx405({coh:4,traque:-3},'Le guet a vu venir le détachement de loin.');else fx405({coh:1},'Le signal est venu tard, le conseil s’est dispersé de justesse.')}catch(e){}
  if(tot<=.45)I.C.finT='Le cri de l’oiseau est venu tard : les chefs se sont dispersés de justesse dans la brume, puis retrouvés plus haut. L’élection aura lieu, mais on a eu peur.';
  incMsg287('Vous imitez le cri de l’oiseau, deux fois. Plus haut, un autre lui répond.');setTimeout(()=>{try{if(INC===I){I.pause=1;incFinCh287()}}catch(e){}},2600)}}catch(e){}}
// T est déjà « faire » dans les incarnations (p405), qui arrête la touche : ici, T observe et donne le signal
{const f0=faire405;faire405=function(){if(typeof INC!=='undefined'&&INC&&INC.C&&INC.C.guet573){guetT573();return}return f0.apply(this,arguments)}}
// l'élection : d'abord la nuit du guet, puis le conseil ; après le conseil, plus de marche sans enjeu
{const e0=election498;election498=function(){if(!EL498.guet573&&typeof incOuvrir287==='function'){EL498.guet573=1;try{incOuvrir287('guet1709',0);if(INC)INC.F=()=>{setTimeout(()=>{try{election498()}catch(e){}},400)};return}catch(e){}}return e0.apply(this,arguments)}}
{const o0=incOuvrir287;incOuvrir287=function(k,ci){if(k==='election1709'){try{if(typeof fx405==='function')fx405({coh:3},'Le chef élu prend la corne. Les guetteurs restent à leurs postes jusqu’au jour.')}catch(e){}return}return o0.apply(this,arguments)}}
// arriver au bout du sentier ne termine pas le guet : seul le signal (ou la surprise) le termine. (v573 : I.fini=1 figeait aussi le héros)
{const f0=incFinCh287;incFinCh287=function(){const I=typeof INC!=='undefined'?INC:null;if(I&&I.C&&I.C.guet573&&I.g573&&!I.g573.sig&&!I.g573.fin){I.fini=0;if(!I.g573.bout){I.g573.bout=1;incMsg287('Le sentier descend vers le détachement : remontez à un poste de guet (✦).')}return}return f0.apply(this,arguments)}}
