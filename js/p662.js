// ===== p662 : le Tournoi des Hauts du Sud et les duels, habillés (brief de l'auteur, 12/12) =====
// · Avant le combat, un écran « VS » au lieu des quatorze lignes de règles : les deux portraits qui entrent de chaque côté, les noms,
//   une ligne sur chacun, le « VS » à l'encre ; les touches restent à un clic (« Les touches »), repliées.
// · La boîte « Vos enchaînements » disparaît : les enchaînements de votre art passent sous les barres de vie, en une ligne, touches
//   en couleur — rouge ocre pour les poings, bleu pour les pieds, violet pour les pouvoirs.
// · En bas, les trois familles de touches prennent leur couleur ; les pouvoirs deviennent des médaillons avec leur recharge en cadran.
const VS662={};
{const d0=window.ouvrirDuel;if(typeof d0==='function'){window.ouvrirDuel=ouvrirDuel=function(a,b,fin){VS662.a=a;VS662.b=b;VS662.t=performance.now();return d0.apply(this,arguments)}}}
{const i0=introJeu;introJeu=function(o,go){const r=i0.apply(this,arguments);try{if(o&&o.sur==='Duel de légende'&&VS662.a&&performance.now()-VS662.t<3000&&typeof DUE!=='undefined'){const d=document.getElementById('pjIntro');if(d&&d.querySelector('#pjGo'))vs662(d,o)}}catch(e){}return r}}
/* l'écran « VS » reprend l'écran d'avant-jeu déjà ouvert (ses boutons gardent leurs actions) */
function vs662(d,o){const A=DUE.F[VS662.a],B=DUE.F[VS662.b];if(!A||!B)return;const bGo=d.querySelector('#pjGo'),bNon=d.querySelector('#pjNon');d.className='vs662';
 const cote=(F,s)=>'<div class="cv662 '+s+'" style="--c:'+(F.col||'#8a6a44')+'"><div class="po662"><img alt=""></div><h3>'+F.n+'</h3><p>'+(F.d||'')+'</p></div>';
 d.innerHTML='<div class="fd662"></div>'+cote(A,'g')+'<div class="x662"><b>VS</b><small>'+(o.but?'Pour gagner : '+o.but:'')+'</small></div>'+cote(B,'d')+
  '<div class="pied662"><button class="bt sec" id="vsT662">Les touches ▾</button></div><div class="to662" hidden><ul>'+o.cmd.map(c=>'<li>'+c+'</li>').join('')+'</ul></div>';
 const P=d.querySelector('.pied662');P.prepend(bNon);P.append(bGo);bGo.textContent='Au combat !';
 [[VS662.a,'.g'],[VS662.b,'.d']].forEach(([k,s])=>{try{if(typeof portrait619==='function'&&typeof MOD619!=='undefined'&&MOD619[k])portrait619(k,u=>{const im=d.querySelector(s+' img');if(im&&u){im.src=u;im.parentElement.classList.add('ok')}})}catch(e){}});
 d.querySelector('#vsT662').onclick=()=>{const t=d.querySelector('.to662');t.hidden=!t.hidden;d.querySelector('#vsT662').textContent=t.hidden?'Les touches ▾':'Les touches ▴'}}
(function(){const st=document.createElement('style');st.textContent=`
#pjIntro.vs662,.vs662#pjIntro{position:fixed;inset:0;z-index:9000;display:grid;grid-template-columns:1fr auto 1fr;grid-template-rows:1fr auto auto;align-items:center;gap:10px;padding:max(20px,4vh) max(16px,3vw);background:#120d08;color:#f3e6c4;overflow:auto}
.vs662 .fd662{position:absolute;inset:0;z-index:0;background:radial-gradient(ellipse at 20% 50%,rgba(160,90,40,.35),transparent 55%),radial-gradient(ellipse at 80% 50%,rgba(60,70,110,.35),transparent 55%),linear-gradient(100deg,transparent 49.6%,rgba(232,190,90,.5) 49.8%,rgba(232,190,90,.5) 50.2%,transparent 50.4%)}
.vs662>*{position:relative;z-index:1}.vs662 .cv662{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;animation:in662 .7s cubic-bezier(.2,1.2,.4,1) both}.vs662 .cv662.d{animation-name:in662d}
@keyframes in662{from{transform:translateX(-60vw);opacity:0}}@keyframes in662d{from{transform:translateX(60vw);opacity:0}}
.vs662 .po662{width:min(30vw,230px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--c) 55%,#f3e6c4),var(--c) 70%);border:4px solid #1e140a;box-shadow:0 0 0 3px var(--c),0 10px 40px rgba(0,0,0,.6);overflow:hidden;display:grid;place-items:center}
.vs662 .po662 img{width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .5s}.vs662 .po662.ok img{opacity:1}.vs662 .d .po662 img{transform:scaleX(-1)}
.vs662 h3{margin:4px 0 0;font:700 clamp(20px,3vw,32px) Georgia,serif;letter-spacing:.03em;text-shadow:0 2px 0 #000}.vs662 .cv662 p{margin:0;max-width:34ch;font:italic 14px Georgia,serif;opacity:.85}
.vs662 .x662{display:flex;flex-direction:column;align-items:center;gap:8px}.vs662 .x662 b{font:900 clamp(56px,10vw,120px)/1 Georgia,serif;color:#e8be5a;text-shadow:3px 3px 0 #5a1a0a,0 0 30px rgba(232,190,90,.5);transform:rotate(-8deg);animation:vs662 .5s .55s cubic-bezier(.2,1.8,.4,1) both}@keyframes vs662{from{transform:rotate(-8deg) scale(3);opacity:0}}
.vs662 .x662 small{font:13px Georgia,serif;opacity:.8;max-width:22ch;text-align:center}
.vs662 .pied662{grid-column:1/-1;display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.vs662 #pjGo{font-size:17px;padding:10px 28px}
.vs662 .to662{grid-column:1/-1;max-width:860px;justify-self:center;background:rgba(0,0,0,.35);border:1px solid rgba(232,190,90,.3);border-radius:10px;padding:6px 14px;font:13px/1.5 system-ui}
@media (max-width:640px){#pjIntro.vs662,.vs662#pjIntro{grid-template-columns:1fr;grid-template-rows:auto}.vs662 .x662 b{font-size:56px}}
#cmb519{display:none!important}
#gd662{position:fixed;left:50%;top:var(--top662,160px);transform:translateX(-50%);z-index:100000;display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:center;max-width:min(900px,96vw);pointer-events:none;font:12px Georgia,serif;color:#f3e6c4;text-shadow:0 1px 3px #000}
#gd662 span{display:inline-flex;align-items:center;gap:3px;background:rgba(20,14,8,.55);border-radius:12px;padding:2px 8px}#gd662 i{font-style:normal;opacity:.9;margin-right:3px}
#gd662 kbd,#duel .gpad .tk{display:inline-block;min-width:16px;padding:0 4px;border-radius:4px;font:700 11px system-ui;line-height:16px;text-align:center;color:#fff;background:#555;box-shadow:0 1px 0 rgba(0,0,0,.5)}
#gd662 kbd.p,#duel .gpad .gp662 .tk{background:#b4452c}#gd662 kbd.k,#duel .gpad .gk662 .tk{background:#2f6a9a}#gd662 kbd.m,#duel .gpad .gm662 .tk{background:#7a4aa8}#gd662 kbd.a{background:#6a6a6a}
#duel .gpad .gp662{border-color:rgba(180,69,44,.7)!important;background:rgba(80,24,12,.4)!important}#duel .gpad .gp662>small{color:#ff9a7a!important}
#duel .gpad .gk662{border-color:rgba(47,106,154,.75)!important;background:rgba(14,36,60,.4)!important}#duel .gpad .gk662>small{color:#8ac4f0!important}
#duel .gpad .gm662{border-color:rgba(122,74,168,.75)!important;background:rgba(40,20,60,.45)!important}#duel .gpad .gm662>small{color:#d0a8ff!important}
#duel .gpad .gm662 button{position:relative;border-radius:999px!important;background:radial-gradient(circle at 40% 30%,#5a3a7a,#24123a)!important;border:2px solid #a07ad0!important;overflow:hidden}
#duel .gpad .gm662 button::after{content:"";position:absolute;inset:0;border-radius:inherit;background:conic-gradient(rgba(0,0,0,.65) calc(var(--cd662,0)*1turn),transparent 0);pointer-events:none}
#duel .gpad .gm662 button.pret186{box-shadow:0 0 10px rgba(200,150,255,.7)}`;document.head.appendChild(st)})();
// les groupes de touches en couleur, la recharge en cadran, le guide des enchaînements sous les barres de vie
setInterval(()=>{try{const el=document.getElementById('duel');if(!el){const g=document.getElementById('gd662');if(g)g.remove();return}{const g=document.getElementById('gd662'),D0=window.DUEL_EN;if(g)g.style.display=D0&&D0.G&&D0.G.fini?'none':''}
 el.querySelectorAll('.gpad .grp').forEach(g=>{if(g.dataset.c662)return;const t=(g.querySelector('small')||{}).textContent||'';g.dataset.c662=1;g.classList.add(/Poings/i.test(t)?'gp662':/Pieds/i.test(t)?'gk662':'gm662')});
 const D=window.DUEL_EN;if(D&&D.A){el.querySelectorAll('.gpad .gm662 button').forEach(bt=>{const k=bt.dataset.k,f=D.A.f||{},sp=k==='s'?f.sp:k==='u'?f.sp2:f.sp3,r=(D.A.cds&&D.A.cds[sp])||0,mx=bt.dataset.mx662=Math.max(+bt.dataset.mx662||0,r);bt.style.setProperty('--cd662',mx>0?Math.min(1,r/mx).toFixed(3):0);if(r<=0)bt.dataset.mx662=0})}
 // le guide : une seule fois par duel
 if(D&&D.A&&D.G&&!D.G.gd662&&typeof cmbListe379==='function'){D.G.gd662=1;document.querySelectorAll('#gd662').forEach(x=>x.remove());const L=(cmbListe379(D.A.f)||[]).slice(0,4);if(!L.length)return;
  const cl=m=>/^p/.test(m)?'p':/^k|bal|ret/.test(m)?'k':/^(s|u|v)$/.test(m)?'m':'a',nom=m=>({p1:'4',p2:'5',p3:'6',k1:'1',k2:'2',k3:'3',up:'↓6',bal:'↓3',ret:'←3',s:'7',u:'8',v:'9',j:'0'}[m]||m),tit=m=>String(typeof nomK528==='function'?nomK528(m):nom(m)).replace(/<[^>]*>/g,'').replace(/"/g,'');
  const g=document.createElement('div');g.id='gd662';g.innerHTML=L.map(x=>'<span><i>'+x.n+'</i>'+x.seq.map(m=>'<kbd class="'+cl(m)+'" title="'+tit(m)+'">'+nom(m)+'</kbd>').join('<small>›</small>')+'</span>').join('');document.body.appendChild(g);
  /* juste sous les barres de vie (dessinées en haut du canevas) et les pastilles de la manche */}}catch(e){}},300);
try{Object.assign(window.TR363=window.TR363||{},{'Plus tard':'Later','Les touches ▾':'The keys ▾','Les touches ▴':'The keys ▴','Au combat !':'Fight!'})}catch(e){}
// · Les coups qui portent : une tache d'encre et de lavis rouge à l'endroit du choc, des gouttes qui partent, et un court arrêt sur
//   image (v.js : G.hs662, plus long pour un coup fort).
const INK662={};
function encre662(){try{const el=document.getElementById('duel'),D=window.DUEL_EN;if(!el||!D||!D.A){INK662.cv=null;return}
 let cv=el.querySelector('#ink662');if(!cv){cv=document.createElement('canvas');cv.id='ink662';cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;mix-blend-mode:multiply';el.appendChild(cv);INK662.T=[]}
 if(cv.width!==innerWidth||cv.height!==innerHeight){cv.width=innerWidth;cv.height=innerHeight}const x=cv.getContext('2d'),W=cv.width,H=cv.height,GP=el.querySelector('.gpad'),SOL=Math.round(Math.min(H*.78,(GP&&GP.offsetTop>H*.4?GP.offsetTop:H)-14)),now=performance.now();
 [D.A,D.B].forEach(c=>{if(!c)return;if(c.touche>.1&&!c.tk662){c.tk662=1;const px=c.x+(c.s||1)*14,py=SOL-(c.y||0)-105,n=7+Math.floor(Math.random()*5),fort=(D.G.hs662||0)-now>100;
   INK662.n=(INK662.n||0)+1;INK662.T.push({x:px,y:py,t0:now,fort,b:Array.from({length:n},()=>({a:Math.random()*6.28,r:8+Math.random()*(fort?34:22),s:4+Math.random()*(fort?16:10)})),g:Array.from({length:fort?14:8},()=>({a:-(c.s||1)*.3+(Math.random()-.5)*2.4,v:120+Math.random()*260}))})}
  if(c.touche<=0)c.tk662=0});
 x.clearRect(0,0,W,H);INK662.T=INK662.T.filter(T=>{const u=(now-T.t0)/650;if(u>=1)return false;const al=1-u;
  x.save();x.translate(T.x,T.y);x.globalAlpha=al*.85;x.fillStyle=T.fort?'#7a1a10':'#2a1a14';T.b.forEach(b=>{x.beginPath();x.arc(Math.cos(b.a)*b.r*(.6+u*.6),Math.sin(b.a)*b.r*(.6+u*.6),b.s*(1-u*.3),0,7);x.fill()});
  x.globalAlpha=al*.35;x.fillStyle=T.fort?'#b4452c':'#5a4a3a';x.beginPath();x.arc(0,0,(T.fort?46:30)*(.7+u*.6),0,7);x.fill();
  x.globalAlpha=al*.9;x.fillStyle='#1a100a';T.g.forEach(g=>{const d=g.v*u*.45;x.beginPath();x.arc(Math.cos(g.a)*d,Math.sin(g.a)*d+u*u*40,3*(1-u),0,7);x.fill()});x.restore();return true})}catch(e){}}
(function b662(){encre662();requestAnimationFrame(b662)})();
// · Avant chaque manche, le panneau des quatorze règles devient un face-à-face : les deux portraits, « VS », et le bouton pour commencer ;
//   les touches et les coups restent dans le même panneau, repliés (« Les touches et les coups »). La pause (H) garde tout ouvert.
{const p0=panneau381;panneau381=function(G,A,el,depart){const d=p0.apply(this,arguments);try{if(depart&&d)vsManche662(d,A,G&&G.B)}catch(e){}return d}}
function cle662(f){if(!f||typeof DUE==='undefined')return null;for(const k in DUE.F){if(DUE.F[k]===f)return k}for(const k in DUE.F){if(DUE.F[k].n===f.n)return k}return null}
/* l'adversaire vient de G.B : à la première manche, DUEL_EN n'existe pas encore */
function vsManche662(d,A,B){const fa=A&&A.f,fb=B&&B.f;if(!fa||!fb)return;const tete=d.firstElementChild,h3=d.querySelector('h3'),c=d.querySelector('.c381');
 const box=document.createElement('div');box.className='vm662';const cote=(f,s)=>'<div class="cv '+s+'"><i style="--c:'+(f.col||'#8a6a44')+'"><img alt=""></i><b>'+f.n+'</b></div>';
 box.innerHTML=cote(fa,'g')+'<div class="vs">VS</div>'+cote(fb,'d');tete.after(box);
 const det=document.createElement('details');det.className='rg662';det.innerHTML='<summary>Les touches et les coups</summary>';if(h3)det.appendChild(h3);if(c)det.appendChild(c);box.after(det);
 d.style.maxWidth='min(620px,94vw)';d.style.textAlign='center';
 [[fa,'.g'],[fb,'.d']].forEach(([f,s])=>{try{const k=cle662(f);if(k&&typeof portrait619==='function'&&typeof MOD619!=='undefined'&&MOD619[k])portrait619(k,u=>{const im=box.querySelector(s+' img');if(im&&u){im.src=u;im.parentElement.classList.add('ok')}})}catch(e){}})}
(function(){const st=document.createElement('style');st.textContent=`
#st381 .vm662{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;margin:6px 0 10px}
#st381 .vm662 .cv{display:flex;flex-direction:column;align-items:center;gap:6px;animation:in662 .6s cubic-bezier(.2,1.2,.4,1) both}#st381 .vm662 .cv.d{animation-name:in662d}
#st381 .vm662 i{width:110px;height:110px;border-radius:50%;background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--c) 55%,#f3e6c4),var(--c) 70%);border:3px solid #1e140a;box-shadow:0 0 0 2px var(--c),0 6px 20px rgba(0,0,0,.6);overflow:hidden;display:block}
#st381 .vm662 img{width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .4s}#st381 .vm662 i.ok img{opacity:1}#st381 .vm662 .d img{transform:scaleX(-1)}
#st381 .vm662 b{font:700 18px Georgia,serif}#st381 .vm662 .vs{font:900 54px/1 Georgia,serif;color:#e8be5a;text-shadow:2px 2px 0 #5a1a0a;transform:rotate(-8deg)}
#st381 details.rg662{text-align:left;margin-top:6px}#st381 details.rg662>summary{cursor:pointer;text-align:center;font:13px Georgia,serif;color:#e8be5a;opacity:.85;list-style:none}#st381 details.rg662>summary::after{content:" ▾"}#st381 details.rg662[open]>summary::after{content:" ▴"}`;document.head.appendChild(st)})();
// · L'entrée en scène : à la première manche, pendant le face-à-face, les deux combattants arrivent chacun de son bord, en marchant,
//   et prennent leur place (le moteur anime la marche à partir du déplacement). « Commencer » avant la fin les pose aussitôt.
{const p1=panneau381;panneau381=function(G,A,el,depart){const d=p1.apply(this,arguments);try{if(depart&&G&&G.r===1&&!G.ent662&&G.A&&G.B){G.ent662=1;const a=G.A,b=G.B,ax=a.x,bx=b.x,W=innerWidth,t0=performance.now();a.x=-W*.06;b.x=W*1.06;
  (function pas(){const u=Math.min(1,(performance.now()-t0)/1600),e=1-Math.pow(1-u,2);if(!G.st381||G.fini){a.x=ax;b.x=bx;return}a.x=-W*.06+(ax+W*.06)*e;b.x=W*1.06+(bx-W*1.06)*e;if(u<1)requestAnimationFrame(pas)})()}}catch(e){}return d}}
// (le coup de grâce existe déjà : à la victoire, le jeu propose « Coup final », avec le geste propre à chaque combattant, ou « Épargner »)
