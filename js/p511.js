// ===== p511 : les bandes marronnes ne se ressemblent plus. Chaque camp de la carte des toponymes (p251) devient une bande avec sa
// façon de vivre, selon le pays :
//  · 🛖 les camps des cirques (Mafate, Cilaos, Salazie) : cases de bois et de paille sur les îlets, cultures vivrières, nombreux et gardés ;
//  · 🕳 les gens des cavernes (pays de pluie du Sud et de l'Est, le volcan, les remparts) : abris sous roche, peu nombreux, introuvables ;
//  · 👁 les guetteurs des crêtes (Dimitile, Cimendef, la Fenêtre, les pitons) : ils voient venir les détachements et préviennent ;
//  · 👣 les nomades, à mi-hauteur au-dessus des habitations : jamais deux saisons au même endroit, ils descendent la nuit.
// Côté marron : on échange avec elles (l'entente monte, elles ouvrent leur pays). Côté colon : une battue, et chaque bande réagit à sa
// manière — les nomades s'évanouissent, les cavernes restent cachées, les guetteurs évacuent, les cirques se défendent.
// ✅ Camps et noms : carte des toponymes du marronnage (SRA océan Indien). ✅ Nomades et sédentaires, cases et cavernes : archéologie du
// marronnage. 🎮 Le classement de chaque camp, les effectifs et les réactions sont des choix du jeu. =====
const BAN511={L:null,G:null,cle:'',tex:{}};
const TYPES511={cirque:{e:'🛖',n:'camp des cirques',h:'cases de bois et de paille sur un îlet, des cultures',taille:[14,30]},caverne:{e:'🕳',n:'gens des cavernes',h:'un abri sous roche, au pays de la pluie',taille:[5,12]},guet:{e:'👁',n:'guetteurs des crêtes',h:'un poste sur la crête, d’où l’on voit les sentiers',taille:[6,14]},nomade:{e:'👣',n:'nomades',h:'pas de camp : quelques nuits ici, puis ailleurs',taille:[4,10]}};
function type511(n,lo,la){/* Cilaos : abris sous roche (✅ fouilles de la Vallée secrète, de l'Îlet à Cordes et du Tapcal) */if(Math.hypot(lo-55.45,la+21.15)<.05)return 'caverne';if(/Caverne|Koute|Cotte|Fournaise|Pays Brûlé|Grand Pays|Deux Issues|Maron$|Rivière de l’Est|Marovalavou|Villers/.test(n)||lo>55.56)return 'caverne';
 if(/Dimitile|Cimandef|Fenêtre|Piton|Bonnet|Gros Morne|Plateforme|Kelval|Brûlé$/.test(n))return 'guet';
 const cir=[[55.42,-21.06,.065],[55.46,-21.14,.06],[55.51,-21.05,.06]];if(cir.some(([a,b,r])=>Math.hypot(lo-a,la-b)<r))return 'cirque';return 'guet'}
function h511(s){let x=Math.sin(s*12.9898)*43758.5453;return x-Math.floor(x)}
const VIS511={farouche:{n:'farouche',d:'plutôt la mort que le retour : quand on les serre, ils s’enfoncent plus haut'},retour:{n:'du retour',d:'beaucoup redescendent après quelques semaines ; ils gardent un pied à l’habitation'},commerce:{n:'des échanges',d:'ils troquent avec les esclaves des habitations : sel, outils, nouvelles'},mystique:{n:'des ancêtres',d:'gardiens d’un lieu sacré ; ils décident en consultant les razana'},guerre:{n:'de la guerre',d:'ils descendent piller et libérer ; ils attirent les détachements sur tout le monde'}};
const ORI511=['malgaches des Hauts','venus d’Afrique de l’Est','nés dans l’île','venus de l’Inde','mêlés, de toutes origines'];
function bandes511(){if(BAN511.L)return BAN511.L;const L=[];
 (typeof MAR251!=='undefined'?MAR251.camps:[]).forEach(([n,lo,la],i)=>{const ty=type511(n,lo,la),T0=TYPES511[ty];let chef=null,fin=0;
  try{const f=(typeof FIG263!=='undefined'?FIG263:[]).find(f=>f[1]===n);if(f){chef=f[0];fin=f[4]||0}}catch(e){}
  const vk=Object.keys(VIS511),vis=ty==='guet'?(h511(i+3)<.5?'farouche':'guerre'):ty==='caverne'?(h511(i+3)<.5?'mystique':'farouche'):ty==='cirque'?(h511(i+3)<.5?'commerce':'mystique'):vk[Math.floor(h511(i+3)*vk.length)];
  L.push({id:'c'+i,n,lo,la,ty,chef,fin,vis,ori:ORI511[[0,0,0,0,1,1,2,4,3][Math.floor(h511(i+9)*9)]]/* ✅ au XVIIIᵉ siècle, la plupart des esclaves de Bourbon viennent de Madagascar, puis d’Afrique de l’Est ; ceux venus de l’Inde sont peu nombreux */,taille:Math.round(T0.taille[0]+h511(i+1)*(T0.taille[1]-T0.taille[0])),ent:0})});
 // les nomades : cinq bandes sans nom de lieu, à mi-hauteur au-dessus de la côte
 ['de la Ravine','du Bois de Couleurs','des Lianes','de la Source','du Sentier d’en bas'].forEach((s,k)=>L.push({id:'n'+k,n:'Les errants '+s,ty:'nomade',vis:['retour','commerce','farouche','retour','guerre'][k],ori:ORI511[[2,0,1,0,4][k]],taille:Math.round(4+h511(k+50)*6),ent:0,nom:1,place:0}));
 return BAN511.L=L}
// où sont les nomades cette saison : une case entre 250 et 900 m, hors de la zone des cirques, tirée selon la saison
function placeNomade511(b){try{if(typeof T==='undefined'||!T.length)return null;const sai=(S&&(S.year||0)*4+(S.ns||0))||0;const C=T.filter(t=>t.alt>250&&t.alt<900);if(!C.length)return null;const t=C[Math.floor(h511(sai*7+b.id.charCodeAt(1)*13)*C.length)];b.place=t.i;b.x=t.x;b.z=t.z;return t}catch(e){return null}}
function icone511(ty){if(BAN511.tex[ty])return BAN511.tex[ty];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
 x.fillStyle={cirque:'rgba(120,70,30,.92)',caverne:'rgba(40,36,34,.92)',guet:'rgba(54,78,104,.92)'/* v551 : bleu ardoise — le rouge faisait croire à un danger */,nomade:'rgba(70,90,50,.9)'}[ty];x.beginPath();x.arc(32,32,28,0,7);x.fill();x.strokeStyle='rgba(255,235,200,.9)';x.lineWidth=3;x.stroke();
 x.fillStyle='#f3e6c4';x.strokeStyle='#f3e6c4';x.lineWidth=3;
 if(ty==='cirque'){x.beginPath();x.moveTo(14,36);x.lineTo(32,16);x.lineTo(50,36);x.closePath();x.fill();x.fillRect(19,36,26,12)}
 else if(ty==='caverne'){x.beginPath();x.moveTo(12,48);x.quadraticCurveTo(14,14,32,14);x.quadraticCurveTo(50,14,52,48);x.closePath();x.fill();x.fillStyle='#1a1614';x.beginPath();x.moveTo(22,48);x.quadraticCurveTo(24,26,32,26);x.quadraticCurveTo(40,26,42,48);x.closePath();x.fill()}
 else if(ty==='guet'){x.beginPath();x.ellipse(32,32,18,10,0,0,7);x.stroke();x.beginPath();x.arc(32,32,6,0,7);x.fill()}
 else{[[22,42,-.3],[30,30,.2],[38,40,-.2],[44,26,.3]].forEach(([a,b,r])=>{x.beginPath();x.ellipse(a,b,4,6.5,r,0,7);x.fill()})}
 const t=new THREE.CanvasTexture(c);return BAN511.tex[ty]=t}
// les icônes sur la carte (à la place des petites cases rouges toutes pareilles)
setInterval(()=>{try{if(typeof scene==='undefined'||!S||typeof T==='undefined'||!T.length||typeof xz!=='function'||S.year<1690)return;const L=bandes511();
 const cache=(typeof K!=='undefined'&&K)||(typeof CV!=='undefined'&&CV.on);if(BAN511.G)BAN511.G.visible=!cache;if(typeof MAR251!=='undefined'&&MAR251.G)MAR251.G.visible=false;if(cache)return;
 L.forEach(b=>{if(b.ty==='nomade'){if(b.sai!==(S.year*4+(S.ns||0))){b.sai=S.year*4+(S.ns||0);placeNomade511(b)}}else if(b.x==null){const [x,z]=xz(b.lo,b.la);b.x=x;b.z=z;b.t=tileAt({x,z})}});
 const vis=b=>{if(b.fin&&S.year>b.fin)return false;if(b.detruit)return false;const t=b.ty==='nomade'?T[b.place]:b.t;return !!(t&&S.t[t.i]&&S.t[t.i].s)};
 const cle=L.map(b=>vis(b)?b.id+(b.place||''):'').join(',');if(cle===BAN511.cle)return;BAN511.cle=cle;if(BAN511.G){scene.remove(BAN511.G);BAN511.G=null}const G=new THREE.Group();
 L.forEach(b=>{if(!vis(b))return;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:icone511(b.ty),transparent:true,opacity:b.ty==='caverne'?.6:.85,depthWrite:false}));s.position.set(b.x,Math.max(0,altTri(b.x,b.z))*VX+.1,b.z);s.scale.set(.2,.2,1);s.renderOrder=6;s.userData.b511=b.id;s.userData.tip457=b.n+' — '+(TYPES511[b.ty]?TYPES511[b.ty].n:'')+' (bande marronne)';G.add(s)});
 scene.add(G);BAN511.G=G}catch(e){}},2500);
// chaque saison : les nomades bougent ; une bande qui s'entend bien avec nous partage un peu ; côté colon, les bandes descendent parfois
{const ps=ppSaison;ppSaison=function(){const r=ps.apply(this,arguments);try{if(!S||S.fin||S.year<1700)return r;const L=bandes511();
  try{const V=L.filter(b=>!b.detruit&&!(b.fin&&S.year>b.fin));if(V.length>1&&Math.random()<.55){const a1=V[Math.floor(Math.random()*V.length)];let a2=V[Math.floor(Math.random()*V.length)];if(a2===a1)a2=V[(V.indexOf(a1)+1)%V.length];
   const E=(x,y)=>(x.vis===y.vis)||(x.vis==='commerce'||y.vis==='commerce')||(x.vis==='mystique'&&y.vis==='farouche')||(y.vis==='mystique'&&x.vis==='farouche');
   const H=[
    ()=>a1.vis==='retour'?'↩ '+a1.n+' : trois hommes redescendent à l’habitation après un mois dans les bois. Ils disent qu’ils avaient faim ; on dit qu’ils reviendront.':null,
    ()=>a1.vis==='farouche'?'⛰ '+a1.n+' : serrés par une battue, ils ne redescendent pas — ils montent plus haut, là où même les chiens renoncent. « Plutôt la mort », a dit une femme.':null,
    ()=>a1.vis==='mystique'?'🕯 '+a1.n+' : avant de déplacer le camp, on a consulté les ancêtres trois nuits de suite. La réponse est venue en rêve.':null,
    ()=>a1.vis==='guerre'?'🔥 '+a1.n+' est descendue cette nuit : une case brûlée, deux esclaves emmenés — ou libérés, selon qui raconte. Les détachements vont monter, pour tout le monde.':null,
    ()=>E(a1,a2)?'🤝 '+a1.n+' et '+a2.n+' : un mariage entre les deux bandes. On partage le sel et les sentiers.':'⚔ '+a1.n+' et '+a2.n+' : une querelle pour un champ de songes et une source. Chacun garde ses guetteurs tournés vers l’autre.',
    ()=>a1.ty==='nomade'?'👣 '+a1.n+' ('+a1.ori+') a changé de ravine. Ils ont laissé un feu éteint et des feuilles tressées : pour ceux qui savent lire.':null];
   const L2=H.map(f=>f()).filter(Boolean);if(L2.length)journal(L2[Math.floor(Math.random()*L2.length)]+' 🎮')}}catch(e){}
  if(!S.voieC){const amies=L.filter(b=>(S.ban511&&S.ban511[b.id]||0)>=2);if(amies.length&&Math.random()<.35){const b=amies[Math.floor(Math.random()*amies.length)];fx({vivres:2});journal((TYPES511[b.ty].e)+' '+b.n+' fait monter des vivres jusqu’au camp.')}}
  else{const v=L.filter(b=>b.ty==='nomade');if(Math.random()<.3){const b=v[Math.floor(Math.random()*v.length)];journal('👣 Une habitation des Hauts signale des vols de nuit : maïs, sel, une marmite. '+b.n+', dit-on.')}}}catch(e){}return r}}
// le panneau
function panneau511(){let p=document.getElementById('ban511');if(p){p.remove();return}if(!S)return;const L=bandes511();S.ban511=S.ban511||{};
 p=document.createElement('div');p.id='ban511';p.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(640px,94vw);max-height:84vh;overflow:auto;background:#1b1712f2;border:1px solid #8a7450;border-radius:10px;padding:12px 14px;color:#f2ead6;font:13.5px/1.45 system-ui;z-index:9998;box-shadow:0 10px 40px #000c';
 const vus=L.filter(b=>{if(b.fin&&S.year>b.fin)return false;if(b.detruit)return false;const t=b.ty==='nomade'?(typeof T!=='undefined'&&T[b.place]):b.t;return !!(t&&S.t[t.i]&&S.t[t.i].s)});
 const ent=b=>S.ban511[b.id]||0,mot=e=>e>=2?'alliée':e>=1?'confiante':e<=-1?'méfiante':'neutre';
 p.innerHTML='<div style="display:flex;align-items:center;gap:8px"><b style="font:700 18px Georgia,serif">Les bandes marronnes</b><span style="opacity:.7">· '+S.year+'</span><button class="bt sec" id="ban511x" style="margin-left:auto">Fermer</button></div>'+
  '<p style="opacity:.8;margin:4px 0 8px">'+Object.values(TYPES511).map(t=>t.e+' '+t.n).join(' · ')+'</p>'+(vus.length?'':'<p><i>Aucune bande connue : il faut d’abord découvrir le pays.</i></p>')+
  vus.map(b=>{const T0=TYPES511[b.ty];return '<div style="border-top:1px solid #4a3e2e;padding:6px 0;display:flex;gap:10px;align-items:center"><span style="font-size:22px">'+T0.e+'</span><div style="flex:1;min-width:0"><b>'+b.n+'</b> <small style="opacity:.7">'+T0.n+'</small><br><small>'+T0.h+' · '+b.taille+' personnes · '+b.ori+' · <i>bande '+VIS511[b.vis].n+'</i> : '+VIS511[b.vis].d+(b.chef?' · 🗣 '+b.chef:'')+(S.voieC?'':' · entente : '+mot(ent(b)))+'</small></div><button class="bt'+(S.voieC?'':' sec')+'" data-b="'+b.id+'">'+(S.voieC?'Battue':'Échanger')+'</button></div>'}).join('')+
  '<p style="opacity:.6;font-size:11.5px;margin-top:8px">✅ Les camps et leurs noms : carte des toponymes du marronnage (Service régional de l’archéologie). 🗣 Les chefs : archives ou tradition (voir les grandes figures). 🎮 Le classement des bandes, leurs effectifs et leurs réactions sont des choix du jeu.</p>';
 document.body.appendChild(p);p.querySelector('#ban511x').onclick=()=>p.remove();
 p.querySelectorAll('[data-b]').forEach(bt=>bt.onclick=()=>{const b=L.find(x=>x.id===bt.dataset.b);if(!b)return;
  if(!S.voieC){S.ban511[b.id]=Math.min(3,ent(b)+1);fx({vivres:-1});journal(TYPES511[b.ty].e+' Échange avec '+b.n+' : du sel et un couteau contre '+(b.ty==='cirque'?'du maïs et des patates':b.ty==='caverne'?'des racines et du miel':b.ty==='guet'?'des nouvelles des sentiers':'du gibier')+'.');
   if(S.ban511[b.id]>=2&&b.t&&typeof ouvrir==='function'){try{ouvrir(b.t,b.ty==='guet'?4:2);peindre()}catch(e){}journal('Leurs guetteurs vous montrent leur pays.')}}
  else{const r=Math.random();let m;
   if(b.ty==='nomade'){m='👣 La battue trouve un feu encore tiède. Les errants ont filé ; ils seront ailleurs la saison prochaine.';b.sai=null;fx({traque:1})}
   else if(b.ty==='caverne'){if(r<.6){m='🕳 Les chasseurs fouillent les remparts sans trouver l’abri. La pluie efface les traces.';fx({traque:1})}else{m='🕳 Un chien trouve l’entrée de la caverne. '+Math.ceil(b.taille/2)+' marrons sont repris.';b.taille=Math.floor(b.taille/2);fx({traque:3});if(b.taille<3)b.detruit=1}}
   else if(b.ty==='guet'){m='👁 Les guetteurs ont vu monter le détachement : le poste est vide quand il arrive. Ils se sont repliés plus haut.';fx({traque:1})}
   else{if(r<.5){m='🛖 Le camp des cirques se défend : pierres roulées du rempart, sagaies. Le détachement redescend avec des blessés.';fx({traque:-1,coh:-1})}else{m='🛖 Le camp est pris et brûlé, les cultures arrachées. Les survivants montent plus loin dans le cirque.';b.taille=Math.floor(b.taille*.4);fx({traque:4});if(b.taille<4)b.detruit=1}}
   journal(m)}
  p.remove();panneau511()})}
{const b=document.createElement('button');b.id='ban511b';b.textContent='⛺';b.title='Les bandes marronnes';b.style.cssText='position:fixed;width:36px;height:36px;border-radius:50%;border:1px solid #6a5a40;background:#1d1a16e6;color:#f3e8d2;font-size:17px;cursor:pointer;z-index:9997';b.onclick=panneau511;b.hidden=true;document.body.appendChild(b);
 setInterval(()=>{try{const f=document.getElementById('fig263b');const ok=typeof S!=='undefined'&&S&&S.year>=1700&&!S.fin&&f&&f.offsetParent&&!f.hidden;b.hidden=!ok;if(ok){const r=f.getBoundingClientRect();b.style.left=(r.left)+'px';b.style.top=(r.top-r.height-6)+'px'}}catch(e){}},800)}
// l'entrée : dans l'onglet « Factions » (plus de bouton flottant qui chevauchait la barre du bas)
new MutationObserver(()=>{try{document.querySelectorAll('h3').forEach(h=>{if(h.textContent.trim()!=='Factions'||h.parentNode.querySelector('.ban511'))return;if(!S||S.year<1700)return;const b=document.createElement('button');b.className='act ban511';b.textContent='⛺ Les bandes marronnes de l’île';b.style.margin='4px 0 8px';b.onclick=ev=>{ev.stopPropagation();panneau511()};h.after(b)})}catch(e){}}).observe(document.body,{childList:true,subtree:true});
try{Object.assign(window.TR363=window.TR363||{},{'Les bandes marronnes':'The maroon bands','Échanger':'Trade','Battue':'Hunt'})}catch(e){}
