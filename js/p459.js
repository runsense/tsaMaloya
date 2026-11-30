// ===== p459 : les lieux de pouvoir aussi sur la carte de l'île (en bataille, c'est p448). Des lieux réels, qui comptent pour
// les uns ou pour les autres : on les voit quand le pays est découvert, une bulle dit ce qu'on en sait (✅ / 🗣 / ❓ / 🎮).
// Un camp marron établi près d'un lieu des marrons (à 4 cases ou moins) y gagne : mystique +1 chaque année (🎮).
// Côté colon, la croix et la loge comptent pour les colonies qui s'installent à côté : cohésion +1 par an (🎮). =====
const LP459=[
 {n:'Piton d’Anchaing',lo:55.508,la:-21.046,ic:'🪨',t:'m',de:1663,h:'Un piton isolé au milieu du cirque de Salazie. ✅ Il porte le nom d’Anchaing, un marron. 🗣 La tradition dit qu’il y vécut avec sa compagne Héva, cultivant le sommet, hors d’atteinte des détachements.'},
 {n:'Dimitile',lo:55.505,la:-21.193,ic:'🌳',t:'m',de:1663,h:'Les crêtes au-dessus de l’Entre-Deux. ✅ Un lieu de mémoire du marronnage : on y raconte les camps de la montagne. 🗣 Les noms des chefs qui y vécurent passent de bouche en bouche ; ❓ les traces sur place restent discutées.'},
 {n:'Cimetière marin de Saint-Paul',lo:55.266,la:-21.012,ic:'⚰️',t:'m',de:1730,h:'Au bord de la mer, les tombes de la première ville de l’île. ✅ Des sépultures du XVIIIᵉ siècle. 🗣 On y montre la tombe du pirate La Buse (❓ sans preuve). Pour les marrons, 🎮 un champ qui garde ses morts : on y vient la nuit parler aux anciens.'},
 {n:'Église de Saint-Paul',lo:55.270,la:-21.009,ic:'✝️',t:'c',de:1667,h:'✅ Saint-Paul est la première paroisse de l’île ; les prêtres y baptisent, marient et enterrent les colons, et baptisent aussi les esclaves. La croix de mission ancre l’habitation dans la foi du roi.'},
 {n:'Loge de Saint-Denis',lo:55.451,la:-20.880,ic:'📐',t:'c',de:1770,h:'✅ La franc-maçonnerie arrive à Bourbon au XVIIIᵉ siècle, chez les officiers, les négociants et les planteurs. ❓ La date de la première loge varie selon les sources. 🎮 Ses « pouvoirs » au combat (p448) sont inventés.'},
 {n:'Notre-Dame de la Délivrance',lo:55.441,la:-20.887,ic:'✝️',t:'c',de:1893,h:'✅ L’église de la Délivrance, à Saint-Denis, est construite à la fin du XIXᵉ siècle sur la rive gauche de la rivière. On y monte en pèlerinage, et 🗣 on y dépose des ex-voto pour une guérison ou un examen.'}];
const LPV459={G:null,cle:''};
function tex459(ic,c){const k=document.createElement('canvas');k.width=k.height=64;const x=k.getContext('2d');x.fillStyle=c==='m'?'rgba(40,70,40,.92)':'rgba(90,60,30,.92)';x.beginPath();x.arc(32,32,27,0,7);x.fill();x.strokeStyle='#f0d9a0';x.lineWidth=3;x.stroke();x.font='32px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(ic,32,35);return new THREE.CanvasTexture(k)}
setInterval(()=>{try{if(typeof scene==='undefined'||!S||typeof T==='undefined'||!T.length||typeof xz!=='function'||typeof DEM==='undefined'||!DEM||!DEM.kx)return;
 const cache=(typeof K!=='undefined'&&K)||(typeof CV!=='undefined'&&CV.on);if(LPV459.G)LPV459.G.visible=!cache;if(cache)return;
 if(!LPV459.vus)LPV459.vus=LP459.map(l=>{const [x,z]=xz(l.lo,l.la);return Object.assign({x,z,tu:tileAt({x,z})},l)});
 const cle=LPV459.vus.map(l=>l.tu&&seen(l.tu)&&S.year>=l.de?1:0).join('');if(cle===LPV459.cle)return;LPV459.cle=cle;
 if(LPV459.G){scene.remove(LPV459.G);LPV459.G=null}const G=new THREE.Group();
 const dej={};LPV459.vus.forEach(l=>{if(!l.tu||!seen(l.tu)||S.year<l.de)return;const k=dej[l.tu.i]=(dej[l.tu.i]||0)+1;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:l.tx||(l.tx=tex459(l.ic,l.t)),transparent:true,depthWrite:false}));
  s.position.set(l.x+(k-1)*.17,Math.max(0,altTri(l.x,l.z))*VX+.12,l.z);s.scale.set(.15,.15,1);s.renderOrder=7;
  s.userData.tip457='<b>'+l.ic+' '+l.n+'</b> — lieu de pouvoir '+(l.t==='m'?'des marrons':'des colons')+'<br>'+l.h+'<br><small>'+(l.t==='m'?'Un camp marron à 4 cases ou moins : mystique +1 par an (🎮). En bataille, tenir ce genre de lieu remplit la réserve de pouvoirs.':'Une colonie à 4 cases ou moins : cohésion +1 par an (🎮).')+'</small>';G.add(s)});
 scene.add(G);LPV459.G=G}catch(e){}},2600);
{const nv=nouvelle;nouvelle=function(){LPV459.cle='';LPV459.an=null;return nv.apply(this,arguments)}}
// chaque nouvelle année : le bonus des lieux tenus
setInterval(()=>{try{if(!S||typeof T==='undefined'||!T.length||!LPV459.vus)return;if(LPV459.an==null){LPV459.an=S.year;return}const dy=S.year-LPV459.an;if(dy<=0){LPV459.an=S.year;return}LPV459.an=S.year;
 const C=camps();if(!C.length)return;S.lp459=S.lp459||{};const tr=S.voieC?'c':'m';
 LPV459.vus.forEach(l=>{if(!l.tu||S.year<l.de||l.t!==tr)return;if(!C.some(c=>hd(c,l.tu)<=4))return;
  if(tr==='m')S.myst=(S.myst||0)+Math.min(3,dy);else S.coh=Math.min(100,(S.coh||0)+Math.min(3,dy));
  if(!S.lp459[l.n]){S.lp459[l.n]=1;try{journal(tr==='m'?l.ic+' Le camp s’est établi près du lieu « '+l.n+' » : on y monte la nuit, et les anciens y parlent plus fort. Mystique +1 par an.':l.ic+' La colonie vit à l’ombre du lieu « '+l.n+' ». Cohésion +1 par an.')}catch(e){}}})}catch(e){}},1500);
try{Object.assign(window.TR363=window.TR363||{},{"lieu de pouvoir des marrons":"place of power of the maroons","lieu de pouvoir des colons":"place of power of the settlers"})}catch(e){}
