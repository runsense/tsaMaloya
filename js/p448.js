
// ===== p448 : les lieux de pouvoir, à la place des « vents de magie » de Total War =====
// Sur le champ de bataille, des lieux nourrissent une réserve de pouvoir pour qui les tient (une escouade à moins de 70 pas, et
// personne d'en face) :
//  côté marron — 🪨 la pierre levée, 🌳 l'arbre ancien, ⚰️ le champ qui garde ses morts (🗣 croyances des Hauts ; effets 🎮) ;
//  côté colon — ✝️ la croix de mission (la foi des saints), 📐 la loge (✅ la franc-maçonnerie a existé à Bourbon dès le
//  XVIIIᵉ siècle ; ses « pouvoirs » sont 🎮 inventés : la science qui règle le tir, le serment qui tient les rangs).
// Un lieu de sa propre tradition remplit vite la réserve ; tenir celui de l'autre ne fait que l'en priver.
// Chaque camp a trois pouvoirs, l'adversaire s'en sert aussi. Pas de Ku Klux Klan : c'est un groupe terroriste américain réel,
// absent de l'île — la terreur des colons reste ce qu'elle était, la chaîne, les chiens et la prime (déjà dans le moral).
const LIEU448={pierre:{ic:'🪨',n:'Pierre levée',t:'m'},arbre:{ic:'🌳',n:'Arbre ancien',t:'m'},morts:{ic:'⚰️',n:'Champ qui garde ses morts',t:'m'},croix:{ic:'✝️',n:'Croix de mission',t:'c'},loge:{ic:'📐',n:'Loge',t:'c'}};
const POUV448={
 m:[{k:'cache',ic:'🌳',n:'L’arbre qui cache',c:30,d:'Vos escouades choisies disparaissent aux yeux de l’ennemi pendant 15 s.'},
    {k:'razana',ic:'⚰️',n:'L’appel des razana',c:50,d:'Les morts se lèvent dans les têtes : moral +25 pour les vôtres, −20 pour l’ennemi près des champs des morts.'},
    {k:'gronde',ic:'🪨',n:'La pierre qui gronde',c:40,d:'La terre tremble sous l’escouade ennemie la plus proche d’une pierre : des hommes tombent, le moral chute.'}],
 c:[{k:'benir',ic:'✝️',n:'Bénédiction des armes',c:30,d:'Le prêtre bénit les fusils : tir plus juste pendant 20 s.'},
    {k:'teDeum',ic:'✝️',n:'Procession et Te Deum',c:45,d:'Moral +25 pour tous les vôtres ; les escouades débandées se reprennent.'},
    {k:'serment',ic:'📐',n:'Le serment de la loge',c:40,d:'Les rangs tiennent : aucune débandade pendant 20 s, la fatigue retombe.'},
    {k:'carte',ic:'📐',n:'La carte juste',c:30,d:'Tout l’ennemi se montre pendant 20 s, même caché en forêt.'},
    {k:'terreur',ic:'⛓',n:'La terreur',c:45,d:'Les chiens, la prime, le châtiment public : moral −25 pour l’ennemi proche de vos escouades. Mais ceux qui tiennent bon s’endurcissent (+15).'}]};
// p448b : « La terreur » des maîtres — ✅ chiens de chasse aux marrons, ✅ prime de capture, ✅ châtiments du Code noir de 1723
// (oreilles coupées, fleur de lys au fer). Effet 🎮 : peur près des escouades coloniales ; ceux qui ne cassent pas en sortent plus durs.
function trad448(j){const L=BT.S.filter(s=>s.joueur===j);const m=L.filter(s=>s.cote==='m').length;return m>=L.length/2?'m':'c'}
{const x0=btOuvrir;btOuvrir=function(){const r=x0.apply(this,arguments);try{if(BT&&!BT.lieux448){const tJ=trad448(1),tE=trad448(0),pick=t=>Object.keys(LIEU448).filter(k=>LIEU448[k].t===t);
 const types=[...new Set([tJ,tE])].flatMap(t=>pick(t)),N=Math.min(5,Math.max(3,types.length)),L=[];
 for(let i=0;i<N;i++){const k=types[i%types.length];let x,y,ok=0;for(let n=0;n<30&&!ok;n++){x=120+Math.random()*760;y=190+Math.random()*260;ok=L.every(o=>Math.hypot(o.x-x,o.y-y)>150)}L.push({k,x,y,own:null})}
 BT.lieux448=L;BT.res448={1:20,0:20};BT.tr448={1:tJ,0:tE};ui448()}}catch(e){console.warn(e)}return r}}
function tenir448(dt){const R=BT.res448;BT.lieux448.forEach(l=>{const pres=j=>BT.S.some(s=>s.joueur===j&&btVivant(s)&&!s.rout&&!s.parti&&Math.hypot(s.x-l.x,s.y-l.y)<70);const a=pres(1),b=pres(0);
  if(a&&!b)l.own=1;else if(b&&!a)l.own=0;if(l.own!=null){const j=l.own;R[j]=Math.min(100,R[j]+dt*(LIEU448[l.k].t===BT.tr448[j]?2.2:.4))}});
 [0,1].forEach(j=>R[j]=Math.min(100,R[j]+dt*.25))}
function pouvoir448(j,k){const P=POUV448[BT.tr448[j]].find(p=>p.k===k);if(!P||BT.res448[j]<P.c)return false;BT.res448[j]-=P.c;const t=BT.tps,eux=BT.S.filter(s=>s.joueur!==j&&btVivant(s)),nous=BT.S.filter(s=>s.joueur===j&&btVivant(s));
 const sel=j===1?btChoisies():[];const cible=sel.length?sel:nous;
 if(k==='cache')cible.forEach(s=>s.inv448=t+15);
 if(k==='razana'){nous.forEach(s=>s.mor=Math.min(100,s.mor+25));const M=BT.lieux448.filter(l=>l.k==='morts');eux.forEach(s=>{if(!M.length||M.some(l=>Math.hypot(l.x-s.x,l.y-s.y)<220))s.mor-=20})}
 if(k==='gronde'){const P2=BT.lieux448.filter(l=>l.k==='pierre');let best=null,bd=1e9;eux.forEach(s=>P2.concat(P2.length?[]:[{x:s.x,y:s.y}]).forEach(l=>{const d=Math.hypot(l.x-s.x,l.y-s.y);if(d<bd){bd=d;best=s}}));if(best){for(let i=0;i<3&&best.sold.length;i++)btTue(best,null,'me');best.mor-=15;fx443&&fx443(best.x,best.y,'la terre gronde','#d8a060')}}
 if(k==='benir')nous.forEach(s=>s.ben448=t+20);
 if(k==='teDeum')nous.forEach(s=>{s.mor=Math.min(100,s.mor+25);if(s.rout&&s.mor>30)s.rout=0});
 if(k==='serment')nous.forEach(s=>{s.loge448=t+20;s.fat=Math.max(0,(s.fat||0)-40)});
 if(k==='carte')BT.rev448={j,t:t+20};
 if(k==='terreur')eux.forEach(s=>{if(!nous.some(o=>Math.hypot(o.x-s.x,o.y-s.y)<260))return;s.mor-=25;if(s.mor>=40){s.mor=Math.min(100,s.mor+15);fx443&&fx443(s.x,s.y,'tient bon','#9fd08a')}else fx443&&fx443(s.x,s.y,'la peur','#c05040')});
 btMsg((j===1?'Vous : ':'En face : ')+P.ic+' '+P.n+'.',j===1?'#f0c46a':'#ff9a7a');ui448();return true}
{const v0=btVisible;btVisible=function(s){try{if(s.inv448>BT.tps)return false;if(BT.rev448&&BT.rev448.t>BT.tps&&s.joueur!==BT.rev448.j)return true}catch(e){}return v0.apply(this,arguments)}}
{const t0=btTirer;btTirer=function(s){if(s.ben448>BT.tps){const sv=s.salve;s.salve=1;const r=t0.apply(this,arguments);s.salve=sv;return r}return t0.apply(this,arguments)}}
{const x0=btPas;btPas=function(dt){const r=x0.apply(this,arguments);try{if(!BT||!BT.lieux448)return r;tenir448(dt);BT.S.forEach(s=>{if(s.loge448>BT.tps){s.mor=Math.max(s.mor,26);if(s.rout)s.rout=0}});
 // l'adversaire se sert aussi de ses pouvoirs
 const L=POUV448[BT.tr448[0]].filter(p=>BT.res448[0]>=p.c);if(L.length&&Math.random()<dt*.06)pouvoir448(0,L[Math.floor(Math.random()*L.length)].k);
 BT.u448=(BT.u448||0)+dt;if(BT.u448>.5){BT.u448=0;ui448()}}catch(e){}return r}}
function ui448(){if(!BT||!BT.el)return;let p=document.getElementById('pw448');if(!p){p=document.createElement('div');p.id='pw448';p.style.cssText='position:absolute;right:10px;top:46px;width:230px;background:#1d1a16dd;border:1px solid #6a5a40;border-radius:8px;padding:6px 8px;font-size:12px;z-index:4';BT.el.appendChild(p);
  p.addEventListener('click',e=>{const b=e.target.closest('[data-p448]');if(b&&!b.disabled)pouvoir448(1,b.dataset.p448)})}
 const R=BT.res448,tr=BT.tr448[1],bar=(v,c)=>'<div style="height:6px;background:#0006;border-radius:3px"><div style="height:6px;width:'+v+'%;background:'+c+';border-radius:3px"></div></div>';
 p.innerHTML='<b>'+(tr==='m'?'Le souffle des lieux':'La grâce et la loge')+'</b> '+Math.floor(R[1])+'<br>'+bar(R[1],tr==='m'?'#7ec08a':'#e0c070')+'<small style="opacity:.7">En face : '+Math.floor(R[0])+'</small>'+bar(R[0],'#c0705a')+
  POUV448[tr].map(P=>'<button data-p448="'+P.k+'" '+(R[1]<P.c?'disabled ':'')+'title="'+P.d+'" data-bulle="'+P.d+'" style="display:block;width:100%;margin-top:4px;text-align:left;background:#2a241c;color:#efe9da;border:1px solid #6a5a40;border-radius:5px;padding:3px 5px;cursor:pointer;opacity:'+(R[1]<P.c?.45:1)+'">'+P.ic+' '+P.n+' <span style="float:right">'+P.c+'</span></button>').join('')+
  '<small style="opacity:.7;display:block;margin-top:4px">Tenez les lieux de votre tradition pour remplir la réserve.</small>'}
{const x0=btDessin;btDessin=function(){const r=x0.apply(this,arguments);try{if(!BT||!BT.lieux448)return r;const x=$('btc').getContext('2d');x.save();x.setTransform(BT.z,0,0,BT.z,BT.ox,BT.oy);x.textAlign='center';x.textBaseline='middle';
 BT.lieux448.forEach(l=>{const c=l.own===1?'rgba(240,196,106,.9)':l.own===0?'rgba(255,120,100,.9)':'rgba(230,230,230,.5)';x.strokeStyle=c;x.lineWidth=2;x.setLineDash([4,4]);x.beginPath();x.arc(l.x,l.y,70,0,6.283);x.stroke();x.setLineDash([]);
  x.fillStyle='rgba(20,16,10,.75)';x.beginPath();x.arc(l.x,l.y,15,0,6.283);x.fill();x.font='18px serif';x.fillText(LIEU448[l.k].ic,l.x,l.y+1);x.font='600 10px sans-serif';x.fillStyle='#fff3d8';x.fillText(LIEU448[l.k].n,l.x,l.y+26)});
 BT.S.forEach(s=>{if(!btVivant(s))return;const f=[s.inv448>BT.tps?'🌫':'',s.ben448>BT.tps?'✝':'',s.loge448>BT.tps?'📐':''].join('');if(f){x.font='13px serif';x.fillText(f,s.x,s.y-btRayon(s)-12)}});x.restore()}catch(e){}return r}}
{const x0=btAide;btAide=function(){const r=x0.apply(this,arguments);try{const bx=document.querySelector('#btAide .bx'),bt=bx&&bx.querySelector('button');if(bt){const d=document.createElement('div');d.style.cssText='margin:8px 0;font-size:13px;opacity:.9';
 d.innerHTML='<b>Les lieux de pouvoir</b> (panneau à droite) : pierre levée, arbre ancien, champ des morts pour les marrons ; croix de mission et loge pour les colons (les maîtres ont aussi ⛓ la terreur : elle brise les faibles, endurcit ceux qui tiennent). Tenez-les pour remplir votre réserve, puis lancez un pouvoir. Celui de l’arbre qui cache agit sur les escouades choisies.';bx.insertBefore(d,bt)}}catch(e){}return r}}
try{Object.assign(window.TR363=window.TR363||{},{"La terreur":"Terror","Les chiens, la prime, le châtiment public : moral −25 pour l’ennemi proche de vos escouades. Mais ceux qui tiennent bon s’endurcissent (+15).":"The dogs, the bounty, public punishment: morale −25 for enemies near your squads. But those who hold firm grow harder (+15).","tient bon":"holds firm","la peur":"fear"})}catch(e){}
