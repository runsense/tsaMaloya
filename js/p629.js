// ===== p629 : un seul jeu de commandes pour toutes les incarnations (« même moteur partout »).
// Avant : dans les incarnations (p287), les flèches tournaient le regard ; dans l'espion, le commando, la chasse et la rencontre,
// les flèches font marcher. Maintenant partout : ZQSD/WASD ou ↑↓ marcher, ←→ (ou la souris) tourner, Maj courir, C se baisser,
// E agir, F tirer, Échap quitter. =====
{const b0=incBoucle287;incBoucle287=function(){const I=INC;let tz=0,ts=0;try{if(I&&I.keys){const k=I.keys;if(k.ArrowUp&&!k.z&&!k.w){k.z=1;tz=1}if(k.ArrowDown&&!k.s){k.s=1;ts=1}k._up629=k.ArrowUp;k._dn629=k.ArrowDown;k.ArrowUp=0;k.ArrowDown=0}}catch(e){}
 try{return b0.apply(this,arguments)}finally{try{if(I&&I.keys){const k=I.keys;if(tz)k.z=0;if(ts)k.s=0;if(k._up629!==undefined){k.ArrowUp=k._up629;k.ArrowDown=k._dn629}}}catch(e){}}}}
// la traduction anglaise suit le nouveau texte d'aide
try{for(const f in TR363){if(f.includes('flèches ou souris : regarder')){const n=f.replace('flèches ou souris : regarder','↑↓ : marcher aussi · ←→ ou souris : tourner');if(TR363[n]==null)TR363[n]=String(TR363[f]).replace('arrows or mouse: look','↑↓ also walk · ←→ or mouse: turn')}}
 Object.assign(TR363,{'+3 personnes, 10 vivres, cohésion -8, Jardinières -5. Esclavage +14. Colonie +6.':'+3 people, 10 food, cohesion -8, Gardeners -5. Slavery +14. Colony +6.',
  '+4 personnes, 12 vivres, cohésion -12, Anciens -6. Esclavage +16. Colonie +6.':'+4 people, 12 food, cohesion -12, Elders -6. Slavery +16. Colony +6.',
  'Mystique +2 tout de suite, puis +1 par saison tant que chapelle et temple sont voisins.':'Mystic +2 at once, then +1 per season as long as the chapel and the temple are neighbours.'})}catch(e){}
// ---- Mode Histoire : un monde un peu plus doux que Normal et Expert (avant, seuls les points de départ changeaient).
// Mesuré en partie automatique (le conte joue seul, mode Histoire, côté marron) : à partir de 1790 la santé tombe de 89 à 24 et la
// traque monte de 20 à 81 ; le mode fait pour suivre l'histoire devenait le plus dur à la fin. 🎮 Réglages de jeu, pas des faits.
try{Object.assign(DIFS.histoire,{det:1.35,atk:13,cyc:1.15});}catch(e){}
{const s0=saison;saison=function(){const r=s0.apply(this,arguments);try{if(S&&S.dif==='histoire'&&!S.fin){if(S.sante<45)S.sante=Math.min(45,S.sante+2);if(S.traque>60)S.traque=Math.max(60,S.traque-2)}}catch(e){}return r}}
// ---- Un même cadre pour tous les petits jeux (« harmonise tout le jeu entre petits jeux ») :
//  · le bouton pour quitter est toujours au même endroit (en haut à droite), avec le même aspect (pilule fougère, liseré vacoa,
//    titre en Alegreya) ; les jeux qui n'en avaient pas (les duels : seulement Échap) en reçoivent un, qui fait comme Échap ;
//  · le texte des fenêtres de jeu prend la police du jeu (Alegreya Sans), au lieu des polices système ou Montserrat ;
//  · aucun texte de fenêtre de jeu sous 12 px.
// Les dessins 3D passaient déjà tous par le même filtre aquarelle (p352). =====
const CADRE629={exclu:/^(ecran|modal|drawer|top|side|bas|tuto|q629)$/,quit:/^\s*(✕|×)?\s*(Quitter|Fermer|Sortir|Ressortir|Quit|Close|Leave)\b/i,sortie:/^\s*(✕|×|Quitter|Fermer|Sortir|Ressortir|Abandonner|Retour|Plus tard|Quit|Close|Leave|Give up|Back|Later)/i,vu:new WeakSet()};
(function(){const st=document.createElement('style');st.textContent=
 '.q629{position:fixed!important;top:max(10px,env(safe-area-inset-top,0px))!important;right:max(12px,env(safe-area-inset-right,0px))!important;left:auto!important;bottom:auto!important;margin:0!important;z-index:2147483000!important;'+
 'background:rgba(29,43,40,.92)!important;color:#f3e9d0!important;border:1px solid #e2bd74!important;border-radius:999px!important;padding:6px 16px!important;min-height:34px!important;width:auto!important;height:auto!important;'+
 'font:700 15px \'Alegreya\',Georgia,serif!important;letter-spacing:.02em!important;text-transform:none!important;box-shadow:0 2px 8px #0006!important;cursor:pointer!important;opacity:1!important}'+
 '.q629:hover{background:#e2bd74!important;color:#1a1a12!important}';document.head.appendChild(st)})();
const STQ629={position:'fixed',top:'max(10px, env(safe-area-inset-top, 0px))',right:'max(12px, env(safe-area-inset-right, 0px))',left:'auto',bottom:'auto',margin:'0','z-index':'2147483647',background:'rgba(29,43,40,.92)',color:'#f3e9d0',border:'1px solid #e2bd74','border-radius':'999px',padding:'6px 16px','min-height':'34px',width:'auto',height:'auto',font:"700 15px 'Alegreya', Georgia, serif",'letter-spacing':'.02em','text-transform':'none','box-shadow':'0 2px 8px #0006',opacity:'1',transform:'none',display:'inline-block',visibility:'visible'};
function styleQ629(b){for(const k in STQ629)b.style.setProperty(k,STQ629[k],'important')}
function fond629(){const L=[...document.querySelectorAll('body > div')].filter(d=>{if(CADRE629.exclu.test(d.id||''))return false;const s=getComputedStyle(d);return s.position==='fixed'&&s.display!=='none'&&s.visibility!=='hidden'&&s.pointerEvents!=='none'&&+s.opacity>.05&&d.offsetWidth>innerWidth*.6&&d.offsetHeight>innerHeight*.6&&!!d.querySelector('canvas,button')});
 return L.sort((a,b)=>(+getComputedStyle(b).zIndex||0)-(+getComputedStyle(a).zIndex||0))[0]||null}
function echap629(){const o={key:'Escape',code:'Escape',keyCode:27,which:27,bubbles:true,cancelable:true};try{(document.activeElement||document.body).dispatchEvent(new KeyboardEvent('keydown',o));(document.activeElement||document.body).dispatchEvent(new KeyboardEvent('keyup',o))}catch(e){}}
// v605+ : le bouton commun est un « relais » posé tout en haut de la page (dernier enfant du body, z-index maximal) ; il clique le
// bouton de sortie du jeu, qui reste à sa place mais invisible. Avant, on déplaçait le vrai bouton : dans les galeries et le Ti-Train,
// un calque du jeu passait par-dessus et le bouton, présent, n'était plus visible.
function relais629(lab,cible){let Q=document.getElementById('q629');if(!Q){Q=document.createElement('button');Q.id='q629';Q.className='q629';styleQ629(Q);
  Q.onclick=e=>{e.stopPropagation();const c=Q._cible;if(c&&document.body.contains(c))c.click();else echap629();setTimeout(cadre629,300)}}
 Q._cible=cible||null;if(Q.textContent!==lab)Q.textContent=lab;Q.title=tr363('Quitter (Échap)');if(document.body.lastElementChild!==Q)document.body.appendChild(Q);
 if(Q.style.getPropertyValue('z-index')!=='2147483647'){styleQ629(Q);Q.style.setProperty('z-index','2147483647','important')}
 if(cible&&cible.style.getPropertyValue('visibility')!=='hidden'){cible.style.setProperty('visibility','hidden','important');cible.dataset.q629h='1'}return Q}
function degage629(Q,F){if(!Q||!F)return;const r=Q.getBoundingClientRect();[...F.querySelectorAll(':scope > *, :scope > * > *, button')].forEach(b=>{if(b===Q||b.contains(Q)||b.dataset.q629h||b.offsetWidth>innerWidth*.4||b.offsetHeight>innerHeight*.5)return;const o=b.getBoundingClientRect();if(o.right>r.left&&o.left<r.right&&o.bottom>r.top&&o.top<r.bottom){const c=getComputedStyle(b);if(c.position==='absolute'||c.position==='fixed')b.style.setProperty('top',Math.round(r.bottom+8)+'px','important')}})}
function cadre629(){try{const Q0=document.getElementById('q629');const ote=()=>{if(Q0)Q0.remove()};
 const vis=b=>{if(!b.getClientRects().length)return false;const c=getComputedStyle(b);return c.display!=='none'&&(c.visibility!=='hidden'||b.dataset.q629h)};
 // partie rapide lancée du menu des petits jeux : son « Retour au menu » est la sortie ; les autres boutons Quitter du jeu s'effacent
 const rm=document.getElementById('retM');if(rm&&!rm.hidden&&rm.getClientRects().length){const Q=relais629('✕ '+tr363('Retour au menu'),rm);const F2=fond629();
  if(F2){F2.querySelectorAll('button').forEach(b=>{if(b!==rm&&CADRE629.quit.test(b.textContent||'')&&b.getClientRects().length){b.style.setProperty('display','none','important');b.dataset.cache629='1'}});degage629(Q,F2)}return}
 const F=fond629();if(!F){ote();return}
 const B=[...F.querySelectorAll('button,[data-b="q"]')].filter(vis);
 const q=B.find(b=>CADRE629.quit.test(b.textContent||''))||B.find(b=>/^\s*(Retour|Back)\s*$/i.test(b.textContent||'')&&b.getBoundingClientRect().top<100);
 let Q=null;
 if(q){const t=(q.textContent||'').replace(/^[\s✕×]+/,'').trim();Q=relais629('✕ '+(/^(Quitter|Fermer|Sortir|Quit|Close|Leave)/i.test(t)?tr363('Quitter'):t.slice(0,24)),q)}
 else if(F.querySelector('canvas')&&!B.some(b=>CADRE629.sortie.test(b.textContent||'')))Q=relais629('✕ '+tr363('Quitter'),null);
 else ote();
 degage629(Q,F);
 // la police et la taille du texte
 F.querySelectorAll('div,span,p,small,b,li,label,td,th,button').forEach(e=>{if(CADRE629.vu.has(e))return;CADRE629.vu.add(e);const s=getComputedStyle(e);
  if(/system-ui|sans-serif|Montserrat|Arial|Helvetica|Segoe|Roboto/i.test(s.fontFamily.split(',')[0])&&!/mono/i.test(s.fontFamily))e.style.fontFamily="'Alegreya Sans','Trebuchet MS',sans-serif";
  if(parseFloat(s.fontSize)<12&&e.childElementCount===0&&(e.textContent||'').trim().length>1)e.style.fontSize='12px'})}catch(e){}}
setInterval(cadre629,400);
try{Object.assign(TR363,{'Quitter (Échap)':'Quit (Esc)'})}catch(e){}
// ---- le songe du gouverneur n'avait aucune sortie (ni bouton, ni Échap) : il reçoit le bouton commun
{const g0=gouv500Ouvrir;gouv500Ouvrir=function(fin){const r=g0.apply(this,arguments);try{const d=document.getElementById('gouv500');if(d&&!d.__q629){d.__q629=1;let fait=false;const b=document.createElement('button');b.className='q629';b.textContent='✕ '+tr363('Quitter');styleQ629(b);
  b.onclick=e=>{e.stopPropagation();if(fait)return;fait=true;b.remove();try{d.remove()}catch(x){}window.BTUON=0;try{if(fin&&/menuPJ/.test(String(fin)))fin()}catch(x){}/* en partie : quitter le rêve ne rapporte ni ne coûte rien */};
  document.body.appendChild(b);const ob=new MutationObserver(()=>{if(!document.body.contains(d)){b.remove();ob.disconnect()}});ob.observe(document.body,{childList:true});
  const ke=e=>{if(e.key==='Escape'&&document.body.contains(d)){e.preventDefault();b.click()}if(!document.body.contains(d))removeEventListener('keydown',ke)};addEventListener('keydown',ke)}}catch(e){}return r}}
try{Object.assign(TR363,{'ZQSD ou ↑↓ : marcher · ←→ ou clic droit glissé : tourner · Maj : courir · clic au sol : y aller':'WASD or ↑↓: walk · ←→ or right-drag: turn · Shift: run · click the ground: go there',
 'V : vue derrière le personnage (comme dans les incarnations) ou vue du dessus':'V: view from behind the character (as in the incarnations) or from above',
 'Molette : rapprocher ou éloigner la caméra · Échap : quitter':'Wheel: bring the camera closer or further · Esc: quit',
 'Vue derrière le personnage — V : vue du dessus':'View from behind the character — V: view from above','Vue du dessus — V : derrière le personnage':'View from above — V: behind the character'})}catch(e){}
try{Object.assign(TR363,{'ZQSD ou ↑↓ : marcher · ←→ : tourner · Maj : courir · clic au sol : y aller':'WASD or ↑↓: walk · ←→: turn · Shift: run · click the ground: go there','V : vue derrière / du dessus':'V: view from behind / from above','clic droit glissé : tourner · molette : rapprocher':'right-drag: turn · wheel: closer'})}catch(e){}
// ---- la chasse et la rencontre (f.js, à la première personne) : les mêmes commandes et la même caméra que les incarnations —
// ←→ tournent (au lieu d'aller de côté), V passe derrière le personnage (le chasseur marron est montré, animé), comme dans p287.
const V629F={on:false};try{V629F.on=localStorage.getItem('vueF629')==='3p'}catch(e){}
function vueF629(f){if(!f||f.v629)return;const V=f.v629={m:null,mx:null,an:null,clip:'',px:f.x,pz:f.z,t:performance.now()};
 const charge=()=>{if(V.m||V.ch)return;V.ch=1;p3Instance('jeune_pagne').then(X=>{if(F!==f)return;V.m=X.g.scene;V.mx=X.mx;V.an=X.g.animations;V.m.visible=false;f.sc.add(V.m)}).catch(()=>{})};V.charge=charge;if(V629F.on)charge();
 const jouer=c=>{if(!V.mx||V.clip===c)return;const a=(V.an||[]).find(x=>x.name===c)||(V.an||[]).find(x=>x.name==='repos_debout');if(!a)return;V.mx.stopAllAction();V.mx.clipAction(a).reset().play();V.clip=c};
 const r0=f.R2.render.bind(f.R2);f.R2.render=(sc,cam)=>{if(!V629F.on||!V.m){if(V.m)V.m.visible=false;return r0(sc,cam)}
  const now=performance.now(),dt=Math.min(.05,(now-V.t)/1000);V.t=now;const g=f.h(f.x,f.z),vit=Math.hypot(f.x-V.px,f.z-V.pz)/Math.max(dt,1e-3);V.px=f.x;V.pz=f.z;
  V.m.visible=true;V.m.position.set(f.x,g,f.z);V.m.rotation.y=f.yaw+Math.PI;V.m.scale.y=f.acc?.86:1;jouer(vit>4.5?'course':vit>.4?(f.acc?'marche_blesse':'marche'):(f.acc?'cacher':'repos_debout'));if(V.mx)V.mx.update(dt);
  const eye=cam.position.clone(),cp=Math.cos(f.pit),d=3.4;let x=eye.x+Math.sin(f.yaw)*cp*d,y=eye.y-Math.sin(f.pit)*d+.35,z=eye.z+Math.cos(f.yaw)*cp*d;y=Math.max(y,f.h(x,z)+.45);
  cam.position.set(x,y,z);const ch=cam.children.map(c=>[c,c.visible]);ch.forEach(([c])=>c.visible=false);try{return r0(sc,cam)}finally{cam.position.copy(eye);ch.forEach(([c,v])=>c.visible=v)}}}
{const b0=fpsBoucle;fpsBoucle=function(){const f=F;let sl=0,sr=0;try{if(f&&f.keys){vueF629(f);const k=f.keys,dt=Math.min(.05,(performance.now()-f.last)/1000);if(k.ArrowLeft){f.yaw+=dt*1.9;sl=1;k.ArrowLeft=0}if(k.ArrowRight){f.yaw-=dt*1.9;sr=1;k.ArrowRight=0}}}catch(e){}
 try{return b0.apply(this,arguments)}finally{if(f&&f.keys){if(sl)f.keys.ArrowLeft=1;if(sr)f.keys.ArrowRight=1}}}}
addEventListener('keydown',e=>{if(e.code!=='KeyV'||typeof F==='undefined'||!F||!F.v629||e.repeat)return;V629F.on=!V629F.on;try{localStorage.setItem('vueF629',V629F.on?'3p':'yeux')}catch(x){}if(V629F.on)F.v629.charge();try{fpsMsg(V629F.on?'Vue derrière le chasseur — V : par ses yeux':'Par ses yeux — V : vue derrière')}catch(x){}});
try{Object.assign(TR363,{'· ZQSD ou ↑↓ pour marcher, ←→ ou souris pour tourner, V vue derrière, clic pour lancer, E bâton, C se baisser, Maj courir':'· WASD or ↑↓ to walk, ←→ or mouse to turn, V view from behind, click to throw, E staff, C crouch, Shift run',
 'Vue derrière le chasseur — V : par ses yeux':'View from behind the hunter — V: through his eyes','Par ses yeux — V : vue derrière':'Through his eyes — V: view from behind'})}catch(e){}
try{Object.assign(TR363,{'↑ / Z : avancer · ↓ / S : reculer · ← → : tourner · V : par ses yeux · Échap : se réveiller':'↑ / W: forward · ↓ / S: back · ← →: turn · V: through his eyes · Esc: wake up'})}catch(e){}
// ---- Cimendef : un seul sens du nom, celui de la source (Portail de l'esclavage : « Tsi-Mandevi », « non-esclave »).
// « Qui ne se soumet pas » et « cœur contraire » n'avaient pas de source ; « cœur contraire » reste un surnom de dialogue, étiqueté 🎮.
try{Object.assign(TR363,{'Cimendef, « pas esclave »':'Cimendef, « not a slave »',
 'Du nom d’un chef marron, Cimendef ; on rattache son nom au malgache tsy andevo, « pas esclave ».':'From the name of a maroon chief, Cimendef; his name is linked to the Malagasy tsy andevo, « not a slave ».',
 '« Pas esclave » (malgache tsy andevo) ; le pic entre Mafate et Salazie porte son nom.':'« Not a slave » (Malagasy tsy andevo); the peak between Mafate and Salazie bears his name.',
 'Cimendef, chef de la Grande Terre, refuse de partager ses pics. Son nom vient du malgache tsy andevo, « pas esclave ».':'Cimendef, chief of the Grande Terre, refuses to share his peaks. His name comes from the Malagasy tsy andevo, « not a slave ».',
 'Le nom de Cimendef figure sur la carte de Selhausen en 1812 et reste attaché à un piton de Mafate ; on le rattache au malgache tsy andevo, « pas esclave ».':'The name Cimendef appears on Selhausen’s map in 1812 and remains attached to a peak in Mafate; it is linked to the Malagasy tsy andevo, « not a slave ».',
 'Le marron du rempart, « pas esclave ». Lourd et solide, un gourdin de bois de fer.':'The maroon of the rampart, « not a slave ». Heavy and sturdy, an ironwood club.',
 'Les gens d’ici diront de toi : « le cœur contraire ». 🎮':'People here will say of you: « the contrary heart ». 🎮'})}catch(e){}
// ---- deux présentations de suite (le roi cafre : la carte de l'aventure, puis celle du commando qui l'ouvre) : si une présentation
// vient d'être acceptée il y a moins de 4 s, la suivante se lance directement. Les étapes plus tardives de la chaîne gardent la leur.
{const i0=introJeu;let ok629=0;introJeu=function(o,go){if(performance.now()-ok629<4000){ok629=0;window.BTUON=1;setTimeout(()=>go(true),0);return}
 const r=i0.apply(this,arguments);try{const b=document.querySelector('#pjIntro #pjGo');if(b){const c=b.onclick;b.onclick=function(){ok629=performance.now();return c.apply(this,arguments)}}}catch(e){}return r}}
// ---- le plan du commando (M) passe à l'aquarelle : avant, des aplats de couleur sur fond noir, seul écran du jeu hors du style.
// Le fond (sol, murs, eau, cannes, buissons) devient des lavis sur papier, bords irréguliers, pigment plus sombre aux limites, grain ;
// les rondes, les regards des gardes, les héros numérotés et les icônes restent nets par-dessus, pour rester lisibles.
{const p0=plan527;plan527=function(on){const P=CanvasRenderingContext2D.prototype,f0=P.fillRect,rec=[];let cv0=null;
 P.fillRect=function(x,y,w,h){if(w>3&&Math.abs(w-h)<.5&&this.canvas&&this.canvas.width>=w*6){cv0=this.canvas;rec.push([x,y,w,this.fillStyle]);return}return f0.apply(this,arguments)};
 let r;try{r=p0.apply(this,arguments)}finally{P.fillRect=f0}
 try{const d=document.getElementById('plan527');const cv=d&&d.querySelector('canvas');if(cv&&cv===cv0&&rec.length)lavis629(cv,rec)}catch(e){console.warn('p629 plan',e)}return r}}
function lavis629(cv,rec){const W=cv.width,H=cv.height,cs=rec[0][2];let s=1234567;const rnd=()=>((s=(s*1103515245+12345)&0x7fffffff)/0x7fffffff);
 const hx=c=>{c=String(c);if(c[0]!=='#')return [138,122,90];const n=parseInt(c.slice(1,7),16);return [n>>16&255,n>>8&255,n&255]};const PAP=[239,229,204];
 const ton=c=>{const [r,g,b]=hx(c),k=(r+g+b)/3<70?.06:.22;return [r+(PAP[0]-r)*k,g+(PAP[1]-g)*k,b+(PAP[2]-b)*k].map(Math.round)};
 const base=document.createElement('canvas');base.width=W;base.height=H;const x=base.getContext('2d');
 x.fillStyle='rgb('+PAP+')';x.fillRect(0,0,W,H);
 const M=new Map();rec.forEach(([X,Y,w,c])=>M.set(Math.round(X/cs)+','+Math.round(Y/cs),String(c)));
 // deux lavis superposés, bords qui débordent un peu
 for(let pass=0;pass<2;pass++){rec.forEach(([X,Y,w,c])=>{const [r,g,b]=ton(c);x.fillStyle='rgba('+r+','+g+','+b+','+(pass?.5:.82)+')';x.beginPath();const j=()=>(rnd()-.5)*cs*.22;
  x.moveTo(X+j(),Y+j());x.lineTo(X+w+j(),Y+j());x.lineTo(X+w+j(),Y+w+j());x.lineTo(X+j(),Y+w+j());x.closePath();x.fill()})}
 // le lavis se fond
 try{const t=document.createElement('canvas');t.width=W;t.height=H;const tx=t.getContext('2d');tx.filter='blur('+Math.max(1,cs*.09).toFixed(1)+'px)';tx.drawImage(base,0,0);x.drawImage(t,0,0)}catch(e){}
 // le pigment s'accumule au bord des taches
 rec.forEach(([X,Y,w,c])=>{const i=Math.round(X/cs),j=Math.round(Y/cs);const [r,g,b]=hx(c);x.strokeStyle='rgba('+Math.round(r*.7)+','+Math.round(g*.7)+','+Math.round(b*.7)+',.35)';x.lineWidth=Math.max(1,cs*.05);
  [[1,0,X+w,Y,X+w,Y+w],[0,1,X,Y+w,X+w,Y+w],[-1,0,X,Y,X,Y+w],[0,-1,X,Y,X+w,Y]].forEach(([di,dj,a,b2,c2,d2])=>{if(M.get((i+di)+','+(j+dj))===String(c))return;x.beginPath();x.moveTo(a+(rnd()-.5)*2,b2+(rnd()-.5)*2);x.lineTo(c2+(rnd()-.5)*2,d2+(rnd()-.5)*2);x.stroke()})});
 // grain du papier
 const n=Math.round(W*H/26);for(let k=0;k<n;k++){x.fillStyle=rnd()<.5?'rgba(80,60,30,.05)':'rgba(255,255,255,.07)';x.fillRect(rnd()*W,rnd()*H,1+rnd()*1.5,1+rnd()*1.5)}
 // les traits du plan par-dessus
 x.drawImage(cv,0,0);const c=cv.getContext('2d');c.clearRect(0,0,W,H);c.drawImage(base,0,0);cv.dataset.lavis629='1';cv.style.boxShadow='0 6px 30px rgba(0,0,0,.55)';cv.style.borderColor='#c8a050'}
// le rappel des touches (p466) ne reste pas sur le plan : s'il était déjà là quand le plan s'ouvre, il part et reviendra à la fermeture
{const p1=plan527;plan527=function(on){const r=p1.apply(this,arguments);try{if(document.getElementById('plan527')){let vu=false;[...document.body.children].forEach(e=>{if(/^Touches — /.test(e.textContent||'')){e.remove();vu=true}});if(vu&&typeof VU466!=='undefined')delete VU466.cmd441}}catch(e){}return r}}
// ===== v629 : les quatre modèles qui manquaient en ligne trouvent leur place =====
// ---- la lune (cm_lune) dans les scènes de nuit : les incarnations la nuit (19 h – 5 h 30), le songe du curé, les missions de nuit
// de l'infiltration, les étapes de nuit du songe du gramoun. Elle suit la caméra (toujours au même endroit du ciel, à l'est,
// à 30° de hauteur), sans brouillard et sans ombre ; 🎮 sa taille est grossie (≈ 4,5°, la vraie fait ½°) pour qu'on la voie.
function lune629(sc,nuit){if(!sc||sc.userData.lune629)return;sc.userData.lune629=1;mod104('cm_lune').then(T=>{let src=null;T.traverse(o=>{if(!src&&o.isMesh)src=o});if(!src)return;
 const m0=Array.isArray(src.material)?src.material[0]:src.material;const mat=new THREE.MeshStandardMaterial({color:0x000000,emissive:0xfffcf0,emissiveMap:m0&&m0.map||null,emissiveIntensity:2.2,roughness:1,metalness:0,fog:false});/* sa propre lumière, sans dépendre de celle (sombre) de la nuit */const g=src.geometry.clone();g.computeBoundingSphere();const r0=g.boundingSphere.radius||1,c0=g.boundingSphere.center.clone();
 const me=new THREE.Mesh(g,mat);me.frustumCulled=false;me.renderOrder=-1;me.name='lune629';const dir=new THREE.Vector3(.75,.5,-.43).normalize(),P=new THREE.Vector3(),Q=new THREE.Quaternion().setFromEuler(new THREE.Euler(.3,2.2,0)),S=new THREE.Vector3();
 me.onBeforeRender=(R,scene,cam)=>{let on=false;try{on=!!nuit()}catch(e){}const D=Math.min(cam.far*.36,150),k=on?D*.04/r0:1e-6;P.setFromMatrixPosition(cam.matrixWorld).addScaledVector(dir,D).addScaledVector(c0,-k);S.set(k,k,k);me.matrixWorld.compose(P,Q,S);me.modelViewMatrix.multiplyMatrices(cam.matrixWorldInverse,me.matrixWorld);me.normalMatrix.getNormalMatrix(me.modelViewMatrix)};
 sc.add(me)}).catch(()=>{})}
{const b1=incBoucle287;incBoucle287=function(){try{const I=INC;if(I&&I.S3&&!I.S3.userData.lune629)lune629(I.S3,()=>{const h=I.hr405;return h!=null&&(h<5.5||h>=19)})}catch(e){}return b1.apply(this,arguments)}}
setInterval(()=>{try{if(window.SCN629&&!SCN629.userData.lune629)lune629(SCN629,()=>true);const C=typeof INF537!=='undefined'&&INF537.cur;if(C&&C.SC&&C.D&&C.D.nuit&&!C.SC.userData.lune629)lune629(C.SC,()=>true)}catch(e){}},1000);
try{(window.ETH187=window.ETH187||[]).push(o=>{window.ET629=o.ET;const sc=o.ETG&&o.ETG.parent;if(sc&&!sc.userData.lune629)lune629(sc,()=>window.ET629&&(ET629.h==='nuit'||ET629.h==='bleu'))})}catch(e){}

// ---- l'officier à la longue-vue (cm_amiral) sur la dunette de la frégate ennemie, au combat naval. ✅ En 1810, l'escadre anglaise
// qui prend Bourbon est menée par le commodore Josias Rowley, sur la frégate Boadicea : un officier de ce rang, pas un amiral.
// Le modèle est donc présenté comme « le commandant », et seulement sur une frégate (marine de guerre).
(window.NAVH629=window.NAVH629||[]).push(({S3,E,v,T})=>{window.NAV629={S3,E,v};if(!v||v.type!=='fregate')return;mod104('cm_amiral').then(M=>{setTimeout(()=>{try{const piv=E.o.children[0];if(!piv)return;E.o.updateMatrixWorld(true);
 const ray=new THREE.Raycaster(),L=T.l,meil={y:-1e9,z:0};for(const zq of [-L*.36,L*.36]){const o=piv.localToWorld(new THREE.Vector3(0,40,zq));ray.set(o,new THREE.Vector3(0,-1,0));const h=ray.intersectObject(piv,true).find(x=>x.face&&x.face.normal&&x.face.normal.clone().transformDirection(x.object.matrixWorld).y>.7);
  if(h){const p=piv.worldToLocal(h.point.clone());if(p.y>meil.y){meil.y=p.y;meil.z=zq}}}
 if(meil.y<-1e8){meil.y=L*.12;meil.z=-L*.36}const a=clone104(M,L*.13);a.position.set(0,meil.y,meil.z*.92);a.rotation.y=meil.z<0?0:Math.PI;a.name='commandant629';piv.add(a);E.cmd629=1}catch(e){console.warn('p629 commandant',e)}},1200)}).catch(()=>{})});

// ---- les aristocrates (cm_aristocrates) dans les rues de Saint-Denis. Leurs habits (tricornes, robes à paniers) sont ceux du
// XVIIIᵉ siècle : on ne les montre que de 1730 à 1795 (✅ la robe à paniers et le tricorne disparaissent avec la Révolution),
// pas jusqu'en 1850. Une rue de ville, sur le trottoir ; jamais dans une scène de travail aux champs.
try{CM627.aristocrates=1;H627.aristocrates=1.73}catch(e){}
{const i1=inc627;inc627=function(I){const r=i1.apply(this,arguments);try{if(!I||!I.c627||!I.c627.G||!(I.rue617||I.ville627)||!I.dPiste)return r;const an=typeof an405==='function'?an405(I):0;if(an<1730||an>1795)return r;
  const C=I.C,rt=(C&&C.route&&C.route[0])||null;if(!rt||rt[1]<-20.95||rt[0]<55.38||rt[0]>55.56)return r;/* Saint-Denis */
  const cx=(I.h&&I.h.x)||0,cz=(I.h&&I.h.z)||0,obs=(I.v506&&I.v506.obs)||[],L=[];
  for(let q=0;q<1500&&L.length<2;q++){const a=h506(cx*3+q*1.91)*6.283,d=6+h506(cz*5+q*2.7)*60,x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d,dp=I.dPiste(x,z);if(dp<2.8||dp>6)continue;if(I.hAt(x,z)<-.2)continue;if(obs.some(o=>Math.hypot(x-o[0],z-o[1])<o[2]*.8+.7))continue;if(L.some(p=>Math.hypot(p[0]-x,p[2]-z)<12))continue;
   const gx=I.dPiste(x+.5,z)-I.dPiste(x-.5,z),gz=I.dPiste(x,z+.5)-I.dPiste(x,z-.5);L.push([x,I.hAt(x,z),z,Math.atan2(-gx,-gz),1.73])}/* tournés vers la rue */
  if(L.length){I.c627.n+=L.length;I.c627.arist=L.length;pose627('aristocrates',L,I.c627.G).catch(()=>{})}}catch(e){console.warn('p629 aristocrates',e)}return r}}

// ---- baissé (C) dans les incarnations : « il est baissé, ça le fait trembler et raccourcit sa taille ». Avant, en marchant baissé,
// le modèle était écrasé à 86 % de sa hauteur et penché de 18°, et redressé dès que le clip « se cacher » reprenait : à chaque pas
// la taille et la pente changeaient. Maintenant c'est l'animation qui le baisse : « traque » (la marche courbée du chasseur)
// quand il avance, « se cacher » à l'arrêt ; ni écrasement ni bascule.
{const c1=incClip287;incClip287=function(o,c){try{const I=typeof INC!=='undefined'?INC:null;if(I&&o===I.h&&I.baisse&&!(I.M587&&I.M587.on)){if(/^(marche|marche_blesse|marche_blesse_bras|course)$/.test(c||''))c='chasse_traque';else if(/^repos/.test(c||''))c='cacher'}}catch(e){}return c1.call(this,o,c)}}
// ---- la caverne des marrons (p514) se voyait comme « deux boules grises » : la bouche noire était derrière la face du rocher
// (le rocher avançait jusqu'à z = 1,5, la bouche était à 1,38). On recule la masse, on dégage la bouche et on lui met un seuil :
// deux piliers de roche et un linteau en surplomb, la nuit de l'abri derrière ; un second rocher épaule le tout sur le côté.
{const k0=caverne514;caverne514=function(I,x,z,ang){const g=k0.apply(this,arguments);try{const ms=g.children.filter(o=>o.isMesh);const R=ms[0],R2=ms[1],bouche=ms[2],b2=ms[3];
  if(R&&R.geometry.type==='DodecahedronGeometry'){R.position.set(0,2.6,-6.6);R.scale.set(9.5,6.4,6)}
  if(R2&&R2.geometry.type==='DodecahedronGeometry'){R2.position.set(6.2,1.6,-3.6)}
  if(bouche&&bouche.geometry.type==='CircleGeometry'){bouche.scale.set(1.35,1.4,1);bouche.position.set(0,.02,-.3);bouche.renderOrder=2}
  if(b2&&b2.geometry.type==='BoxGeometry'){b2.position.set(0,1.2,-2.2);b2.scale.set(1.05,1.3,1)}
  const roc=R&&R.material,pr=(sx,sy,sz,px,py,pz,ry)=>{const m=new THREE.Mesh(new THREE.DodecahedronGeometry(1,1),roc);m.scale.set(sx,sy,sz);m.position.set(px,py,pz);m.rotation.y=ry||0;g.add(m);return m};
  if(roc){pr(1.5,2.6,1.6,-3.4,1.3,-.6,.4);pr(1.4,2.4,1.5,3.4,1.2,-.7,-.3);pr(4.3,1.1,2.1,0,3.4,-.7,.1)/* le linteau, en surplomb */;pr(2.2,1.4,1.8,-5.2,.8,-1.6,.8)}
  g.userData.cav629=1}catch(e){console.warn('p629 caverne',e)}return g}}

// ---- la passerelle de bois (cm_pont). Le songe du gramoun n'a pas de rivière dessinée, et dans les incarnations les sentiers ne
// traversent jamais une rivière (mesuré sur 14 chapitres : une seule intersection, en longeant la Rivière des Galets). La seule eau
// à enjamber est la ravine devant le terrain des épopées des Hauts (p622) : une passerelle la traverse, côté droit. 🎮 décor.
{const d1=deco622;deco622=function(C){const r=d1.apply(this,arguments);try{const I=C.deco622;if(!I||!I.h0||C.pont629)return r;C.pont629=1;const MP=C.MP,T=(typeof INF537!=='undefined'&&INF537.T)||2.4,W2=MP[0].length*T/2,H2=MP.length*T/2;
  mod104('cm_pont').then(M=>{if(!C.SC)return;const bb=new THREE.Box3().setFromObject(M),sz=bb.getSize(new THREE.Vector3()),longX=sz.x>=sz.z,Ll=longX?sz.x:sz.z,Lw=longX?sz.z:sz.x;
   const x=W2*.55,zr=H2+9+3*Math.sin(x*.05+.7),span=10,y=Math.max(I.h0(x,zr-span/2),I.h0(x,zr+span/2))-.15;
   const o=M.clone(true);o.scale.set(longX?span/Ll:2.4/Lw,1.15/sz.y,longX?2.4/Lw:span/Ll);const g=new THREE.Group();g.add(o);g.position.set(x,y,zr);g.rotation.y=longX?Math.PI/2:0;g.name='pont629';C.SC.add(g)}).catch(()=>{})}catch(e){console.warn('p629 pont',e)}return r}}

// ---- « si a une caverne, pas besoin de bois » : une caverne sûre (explorée, p160) à deux cases au plus d'un camp loge ses gens
// sous la roche — +12 places, sans case de bois ni paille. La case dit alors qu'elle n'est plus utile là.
// ✅ Des bandes marronnes ont vécu sous la roche (caverne de Cotte, des Lataniers, à Saint-Joseph). 🎮 Le nombre de places est un réglage.
function cav629(){try{if(typeof S==='undefined'||!S||typeof cavOk160!=='function')return 0;const C=Object.keys(cavOk160()).map(Number);if(!C.length)return 0;
  return camps().filter(c=>C.some(i=>T[i]&&hd(c,T[i])<=2)).length*12}catch(e){return 0}}
try{const d0=BAT.case.d;Object.defineProperty(BAT.case,'d',{configurable:true,get(){return cav629()>0?d0+' Le camp près de la caverne n’en a pas besoin : on y vit sous la roche (+12 places, sans bois).':d0}})}catch(e){}
try{Object.assign(TR363,{'+3 places. Le camp près de la caverne n’en a pas besoin : on y vit sous la roche (+12 places, sans bois).':'+3 places. The camp near the cave does not need one: people live under the rock (+12 places, no wood).'})}catch(e){}
// le jour où la caverne devient sûre près d'un camp, on le dit
setInterval(()=>{try{if(typeof S==='undefined'||!S||S.fin)return;const v=cav629();if(v>(S.cav629||0)){S.cav629=v;if(typeof toast==='function')toast('⛰ La caverne est sûre : le camp vit sous la roche, plus besoin de cases de bois (+12 places).');else if(typeof log==='function')log('⛰ La caverne est sûre : le camp vit sous la roche, plus besoin de cases de bois (+12 places).')}else if(v<(S.cav629||0))S.cav629=v}catch(e){}},2000);
try{Object.assign(TR363,{'⛰ La caverne est sûre : le camp vit sous la roche, plus besoin de cases de bois (+12 places).':'⛰ The cave is safe: the camp lives under the rock, no more need for wooden huts (+12 places).'})}catch(e){}

// ===== v630 : « des incarnations sont vides parfois, la tour de guet n'a pas de fougères, de buissons… » =====
// Deux causes trouvées :
//  1) la région se lisait sur la fiche (b0 = 0 « au bord de mer ») et non sur le vrai relief : la tour de guet de 1709 est sur les
//     remparts de Mafate à 1 180 – 1 360 m (altitude réelle sous la route), mais elle recevait la savane sèche de l'Ouest (herbes
//     sèches, buissons secs). Pareil pour l'élection de 1709, Dimitile, Mafate… Maintenant la bande vient de l'altitude réelle du départ.
//  2) la nature de la communauté n'était posée qu'une fois, à 70 m autour du départ : plus loin sur le sentier, plus rien. Elle se pose
//     maintenant par lots, à mesure qu'on avance, avec la région du lieu où l'on est (l'altitude réelle sous ce point du parcours).
//  (et si l'incarnation changeait juste au moment de poser, rien ne se posait : on rattrape.)
const BANDE630=a=>a>=1300?3:a>=500?2:a>=250?1:0;
{const r0=region337;region337=function(C){try{if(C&&C.route&&C.route[0]&&typeof alt==='function'&&typeof xz==='function'&&!C.r630){const a=alt(...xz(C.route[0][0],C.route[0][1])),b=BANDE630(a);if(b>(C.b0||0))return r0.call(this,Object.assign({},C,{b0:b,r630:1}))}}catch(e){}return r0.apply(this,arguments)}}
function regionIci630(I,x,z){try{let bi=0,bd=1e18;for(let i=0;i<I.P.length;i++){const p=I.P[i],d=(p[0]-x)*(p[0]-x)+(p[1]-z)*(p[1]-z);if(d<bd){bd=d;bi=i}}const q=I.P[bi];if(q[2]==null)return null;const a=alt(q[2],q[3]);
  return region337({route:[[q[2]/DEM.kx+DEM.lo0,DEM.la1-q[3]/DEM.ky]],b0:BANDE630(a),r630:1})}catch(e){return null}}
function natLot630(I,cx,cz){const V=I.v506,C6=I.c627;if(!V||!C6||!C6.G)return 0;const R=regionIci630(I,cx,cz)||(typeof region337==='function'&&I.C?region337(I.C):{n:'mi'}),an=typeof an405==='function'?an405(I):1750;
 const libre=(x,z,m)=>{try{if(I.hAt(x,z)<-.3)return false;if(I.dPiste&&I.dPiste(x,z)<2+(m||0)+(I.rue617?2.5:0))return false;if(I.surPlage616&&I.surPlage616(x,z))return false}catch(e){}for(const o of V.obs)if(Math.hypot(x-o[0],z-o[1])<o[2]+(m||0))return false;if(I.riv)for(const r of I.riv)if(Math.hypot(r[0]-x,r[1]-z)<(r[2]||3)+1.5)return false;return true};
 const liste=(I.rue617?[['touffe',1],['feuillages',1],['fleurs',.4],['bananier',.3],['songe',.3]]:(NAT627[R.n]||NAT627.mi)).filter(e=>an>=1850||!/agave|raquette/.test(e[0]));let tot=0;liste.forEach(e=>tot+=e[1]);
 const lot=(C6.lots630=C6.lots630||[]).length+1,s0=Math.floor(cx*13+cz*7)+lot*101,P={},ctr=C6.ctr630;let n=0;
 for(let q=0,NQ=I.rue617?110:420;q<NQ;q++){const a=h506(s0+q*1.37)*6.283,d=6+Math.sqrt(h506(s0+q*2.91))*64,x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d;if(ctr.some(c=>c!==ctr[ctr.length-1]&&Math.hypot(x-c[0],z-c[1])<64))continue;/* déjà garni par un lot précédent */
  let u=h506(s0+q*5.3)*tot,ch=liste[0][0];for(const e of liste){u-=e[1];if(u<=0){ch=e[0];break}}const big=/bambou|bananier|monolithe|palmiste|arete/.test(ch);if(!libre(x,z,big?2:.8))continue;
  const t=(H627[ch].L||H627[ch])*(.75+h506(s0+q*7.7)*.5);(P[ch]=P[ch]||[]).push([x,I.hAt(x,z)-.05,z,h506(s0+q*9.1)*6.283,t]);n++}
 const L=[];C6.lots630.push({cx,cz,reg:R.n,n,G:L});Object.entries(P).forEach(([k,Lp])=>{C6.n+=Lp.length;pose627(k,Lp,C6.G).then(g=>{if(!g)return;g.userData.lot630=lot;L.push(g);if(INC!==I||!C6.lots630.some(o=>o.G===L))C6.G.remove(g)}).catch(()=>{})});
 // au plus 7 lots à la fois : le plus ancien s'en va (le chemin parcouru est loin derrière)
 while(C6.lots630.length>7){const o=C6.lots630.shift();o.G.forEach(g=>C6.G.remove(g));const i=ctr.findIndex(c=>c[0]===o.cx&&c[1]===o.cz);if(i>=0)ctr.splice(i,1)}
 return n}
{const i0=inc627;inc627=function(I){const dej=!!(I&&I.c627);const r=i0.apply(this,arguments);try{if(!dej&&I&&I.c627&&I.h&&!I.c627.ctr630)I.c627.ctr630=[[I.h.x,I.h.z]]}catch(e){}return r}}
function verif630(){try{if(typeof INC==='undefined'||!INC||!INC.S3||!INC.v506||INC.fini)return;const I=INC;if(!I.c627){inc627(I);return}if(!I.h||!I.P)return;const C6=I.c627;
  if(!C6.ctr630){C6.ctr630=[[I.h.x,I.h.z]];return}
  if(C6.ctr630.every(c=>Math.hypot(I.h.x-c[0],I.h.z-c[1])>42)){C6.ctr630.push([I.h.x,I.h.z]);natLot630(I,I.h.x,I.h.z)}}catch(e){console.warn('v630',e)}}
setInterval(verif630,1500);

// ===== v630 : « les personnages changent d'un état à un autre sans transitions, marchent sur place parfois » =====
// 1) un fondu enchaîné de 0,3 s entre deux gestes (au camp, dans les incarnations) : l'ancien geste s'efface pendant que le nouveau
//    monte, au lieu de sauter d'une pose à l'autre (les coups de combat, plus vifs : 0,12 s) ;
// 2) quelqu'un qui « marche » sans avancer (bloqué contre une case, un rocher, la foule) s'arrête : après trois images sur place, il
//    se tient debout ; il repart dès qu'il avance de nouveau.
function fondu630(o,c,run){const mx=o&&o.mx;if(!mx||!mx._actions||o.clip===c)return run();
 const avant=mx._actions.filter(x=>x.isRunning()&&x.getEffectiveWeight()>.001).map(x=>[x,x.time,x.getEffectiveWeight()]);const r=run();
 try{if(o.root&&!o.root.visible)return r;const apres=mx._actions.filter(x=>x.isRunning());if(!apres.length||!avant.length)return r;const d=/sagaie|sabre|baton|coup|chute/.test(c||'')?.12:.3;
  apres.forEach(n=>{if(avant.some(e=>e[0]===n))return;n.fadeIn(d)});
  avant.forEach(([x,t,w])=>{if(apres.includes(x))return;x.reset();x.time=t;x.setEffectiveWeight(w);x.play();x.fadeOut(d);x.f630=1});
  const k=o.k630=(o.k630||0)+1;setTimeout(()=>{try{if(o.k630!==k)return;mx._actions.forEach(x=>{if(x.f630&&x.getEffectiveWeight()<=.02){x.f630=0;x.stop()}})}catch(e){}},d*1000+400)}catch(e){}return r}
function surPlace630(o,c){if(!/^(marche|course)$/.test(c||''))return c;const x=o.x!=null?o.x:o.root&&o.root.position.x,z=o.z!=null?o.z:o.root&&o.root.position.z;if(x==null)return c;
 const l=o.l630;o.l630=[x,z];if(l&&Math.abs(l[0]-x)<1e-4&&Math.abs(l[1]-z)<1e-4){o.n630=(o.n630||0)+1;if(o.n630>=3)return 'repos_debout'}else o.n630=0;return c}
{const i0=incClip287;incClip287=function(o,c){try{c=surPlace630(o,c)}catch(e){}const a=arguments;a[1]=c;return fondu630(o,c,()=>i0.apply(this,a))}}
{const v0=vpClip;vpClip=function(o,c){try{c=surPlace630(o,c)}catch(e){}const a=arguments;a[1]=c;return fondu630(o,c,()=>v0.apply(this,a))}}

// ===== v630 : « il reste des vannes qui flottent dans les airs » (camp du mode Histoire, sur la carte) =====
// Les nattes posées devant les abris (p433/p478) et le saisie (p567) sont à l'échelle de la carte : une natte y couvre ~100 m de
// relief. Elle restait plate : d'un côté elle flottait (jusqu'à ~20 m au-dessus du sol), de l'autre elle s'enfonçait — d'où ces
// « disques » beiges en l'air, découpés par la pente. Maintenant chaque natte épouse le sol, sommet par sommet (drape440), et les
// objets posés autour (calebasses, bols, bûches) se posent sur le sol sous eux.
function sol630(G){if(!G||G.userData.sol630)return;G.userData.sol630=1;const H=(x,z)=>Math.max(0,alt(x,z))*VX,wp=new THREE.Vector3();
 if(G.userData.sous413)return;/* sous l'auvent de la grotte : le plancher de l'abri, déjà plat */
 G.updateMatrixWorld(true);const k=G.scale.y||1;
 if(G.userData.saisie567){const y0=H(G.position.x,G.position.z)+.0004;const d=y0-G.position.y;G.position.y=y0;G.updateMatrixWorld(true);
  G.children.forEach(c=>{if(c.isMesh&&c.userData.drape440)return;c.getWorldPosition(wp);c.position.y+=(H(wp.x,wp.z)-H(G.position.x,G.position.z))/k});G.updateMatrixWorld(true)}
 G.traverse(m=>{if(m.isMesh&&(m.userData.drape440||(m.geometry&&m.geometry.type==='PlaneGeometry'&&m.geometry.attributes.position.count>=60))){try{drape440(m,H,.0004)}catch(e){}}})}
{const vb=viv108Bati;viv108Bati=function(){const g=vb.apply(this,arguments);try{if(g&&typeof alt==='function')g.children.forEach(G=>{if(G.isGroup&&Math.abs(G.scale.x-1/7.8)<1e-3)sol630(G)})}catch(e){console.warn('v630 sol',e)}return g}}
// … et les personnages de la carte (le camp vu de près en mode Histoire) : fondu entre deux gestes ; qui « marche » sans bouger
// pendant plus de 0,4 s se tient debout (les pas sur la carte sont minuscules : on compare la position toutes les 0,2 s)
{const m0=mfJouer;mfJouer=function(f,clip){try{if(f&&f.o&&/^(marche|course)$/.test(clip||'')){const p=f.o.position,t=performance.now(),l=f.l630;
   if(!l){f.l630=[p.x,p.z,t];f.n630=0}else if(t-l[2]>=200){if(p.x===l[0]&&p.z===l[1])f.n630=(f.n630||0)+1;else f.n630=0;f.l630=[p.x,p.z,t]}
   if(f.n630>=2&&(f.o.userData.anim||[]).some(a=>a.name==='repos_debout'))clip='repos_debout'}}catch(e){}
  const a=arguments;a[1]=clip;const o=f&&{mx:f.mx,clip:f.clip,root:f.o};if(!o||!o.mx)return m0.apply(this,a);return fondu630(o,clip,()=>m0.apply(this,a))}}

// ===== v630 : le wai kru des boxeurs thaïs se joue vraiment (à genoux, mains jointes, il s'incline) — le mouvement capté « Praying »
// est ajouté aux combattants dont un pouvoir s'appelle « wai kru » (v.js le joue à la place des bras levés de l'offrande)
{const m0=mx188Ajoute;mx188Ajoute=function(o,f){try{if(f&&[f.spn,f.sp2n,f.sp3n].some(n=>/wai k/i.test(n||''))&&!(f.moves||[]).some(m=>m&&m.clip==='mx:Praying'))f.moves=(f.moves||[]).concat([{clip:'mx:Praying'}])}catch(e){}return m0.apply(this,arguments)}}

// ===== v630 : « et pour les autres personnages, tous leurs coups sont bons ? » — non : tous les pouvoirs sans arme jouaient le même
// geste d'offrande (les bras levés), qu'ils soignent, effraient, aveuglent ou soufflent ; les bonds jouaient le coup de bâton (poignets
// tordus). Chaque pouvoir prend maintenant un geste capté qui lui ressemble, selon sa famille et son nom (les variantes de p395).
const GESTE630={
 soin:{rhum:'Warming_Up',lent:'Kneeling',lave:'Praying',draine:'Ceremonie_Mystique',force:'Chest_Thump','':'Warming_Up'},
 peur:{cri:'Standing_Taunt_Battlecry',regard:'Standing_Taunt_Battlecry',loi:'Salut',maudit:'Ceremonie_Mystique',seisme:'Stomping',pose:'Chest_Thump','':'Standing_Taunt_Battlecry'},
 aveugle:{nuit:'Ceremonie_Mystique',eclair:'Ceremonie_Mystique',cendre:'Picking_Up','':'Picking_Up'},
 vent:{volcan:'Ceremonie_Mystique',pare:'Dodging',chant:'Ceremonie_Mystique',souffle:'Ceremonie_Mystique','':'Ceremonie_Mystique'},
 bond:{fuite:'Dodging_Back',pardessus:'Ginga_Sideways_To_Au'},
 brulure:{'':'Ceremonie_Mystique'},plante:{'':'Picking_Up'},chien:{'':'Standing_Taunt_Battlecry'},chienM:{'':'Standing_Taunt_Battlecry'}};
function geste630(sp,nom){try{if(/wai k/i.test(nom||''))return 'mx:Praying';const N=nom||'';if(/boule de feu/i.test(N))return 'mx:Ceremonie_Mystique';if(sp==='tir'||sp==='sagaie'||sp==='coup')return null;
 if(/psaume|prière|prier/i.test(N))return 'mx:Praying';if(/éventail/i.test(N))return 'mx:Blow_A_Kiss';if(/brume|fumée|brouillard/i.test(N))return 'mx:Ceremonie_Mystique';const T=GESTE630[sp];if(!T)return null;const v=(typeof var395==='function'&&var395(sp,nom))||'';const n=T[v]||T[''];return n?'mx:'+n:null}catch(e){return null}}
// les gestes des pouvoirs du combattant sont ajoutés à ses mouvements captés (une fois)
{const m0=mx188Ajoute;mx188Ajoute=function(o,f){try{if(f){const L=[[f.sp,f.spn],[f.sp2,f.sp2n],[f.sp3,f.sp3n]].map(([s,n])=>s&&geste630(s,n)).filter(Boolean);f.moves=(f.moves||[]).slice();L.forEach(c=>{if(!f.moves.some(m=>m&&m.clip===c))f.moves.push({clip:c})})}}catch(e){}return m0.apply(this,arguments)}}

// ===== v630 : « la musique d'intro bugue quand tu la mets en prélude — juste au début de l'histoire, comme au départ » =====
// Plus de voile ni de musique au chargement (la musique lancée au voile continuait dans les petits jeux en se coupant). L'ouverture
// « Hymnes des montagnes » démarre quand on lance l'Histoire (le prologue, avec la naissance de l'île) ; elle s'éteint d'elle-même
// quand la partie s'affiche (p477). Le menu reste silencieux : rien ne la relance par un clic.
function ouverture630(n){try{if(ACC203.joue)return;n=n||0;/* v630b : « la musique d'intro essaie de se jouer en incarnation » — si les sons n'étaient pas encore prêts, elle réessayait toutes les 0,6 s et partait trop tard, en pleine partie ou en incarnation (puis se faisait couper). Elle ne part plus que tant que le prologue ou la naissance de l'île sont à l'écran, et renonce après 20 s */
 if(n>33)return;const e=$('ecran'),dansProl=(typeof genese!=='undefined'&&genese.phase===1)||(e&&!e.hidden);if(!dansProl||(typeof INC!=='undefined'&&INC)||(typeof VP!=='undefined'&&VP)||(typeof jeuOuvert477==='function'&&jeuOuvert477()))return;const c=typeof sndCtx==='function'&&sndCtx();if(!c)return;if(c.state!=='running')c.resume();const B=sons193(c);if(!B.boucle_intro_jeu){setTimeout(()=>ouverture630(n+1),600);return}
 ACC203.joue=boucle194(c,SND.out,'intro_jeu',.75,1);try{DEJA477=1}catch(e){}ACC203.deja614=1;try{DIR574.accFait=1}catch(e){}}catch(e){console.warn('v630 ouverture',e)}}
accJoue203=function(){};/* le menu ne la lance plus */
{const p0=prologue;prologue=function(k){const r=p0.apply(this,arguments);try{if(k===0&&typeof DIFC!=='undefined'&&DIFC==='histoire')ouverture630()}catch(e){}return r}}

// ===== v630 : « le chasseur et le chien, rencontre !! » — rattrapé par un chasseur et son chien, le duel se fait contre les deux :
// le chien de l'adversaire est lâché dès le début du combat (la morsure d'avant le duel reste comptée dans vos forces).
setInterval(()=>{try{if(!window.CHIEN630)return;const D=window.DUEL_EN;if(!D||!D.G||D.G.st381||!D.A||!D.B)return;window.CHIEN630=0;
 D.G.chiens=D.G.chiens||[];if(!D.G.chiens.some(c=>c.o===D.B))D.G.chiens.push({o:D.B,x:D.B.x,pv:22,cd:0,t:9,dir:D.B.s})}catch(e){}},300);

// ===== v630 : « la caverne elle-même n'est pas assez enfoncée » — l'entrée était un disque sombre plaqué sur la face du rocher. On creuse :
// la bouche recule de 1,6 m, deux parois de roche bordent le couloir jusqu'à elle, et la caverne s'adosse au versant : la roche
// s'enfonce vers l'amont, l'entrée ouvre vers l'aval, au niveau du sol (sur une pente, elle était tournée vers le sentier et la terre
// montait devant, cachant la bouche).
{const k1=caverne514;caverne514=function(I,x,z,ang){const g=k1.apply(this,arguments);try{if(!g||g.userData.cav630)return g;g.userData.cav630=1;const ms=g.children.filter(o=>o.isMesh);const R=ms[0],bouche=ms[2],b2=ms[3];
  if(bouche&&bouche.geometry.type==='CircleGeometry')bouche.position.z=-1.9;
  if(b2&&b2.geometry.type==='BoxGeometry'){b2.position.z=-3.6;b2.scale.z=2.2}
  const roc=R&&R.material;if(roc){const pr=(sx,sy,sz,px,py,pz,ry)=>{const m=new THREE.Mesh(new THREE.DodecahedronGeometry(1,1),roc);m.scale.set(sx,sy,sz);m.position.set(px,py,pz);m.rotation.y=ry||0;g.add(m);return m};
   pr(1.1,2.5,2.4,-2.6,1.2,-1.4,.15);pr(1.1,2.4,2.4,2.6,1.1,-1.4,-.15)/* les parois du couloir */}
  /* adossée à la pente : le dos de la roche s'enfonce dans le versant (vers l'amont), l'entrée ouvre vers l'aval, de plain-pied */
  const H=(a,b)=>I.hAt(a,b),gx=H(x+1.5,z)-H(x-1.5,z),gz=H(x,z+1.5)-H(x,z-1.5);if(Math.hypot(gx,gz)>.12){const th=Math.atan2(-gx,-gz);g.rotation.y=th;g.position.y=H(x+Math.sin(th)*1.6,z+Math.cos(th)*1.6)-.3}else g.position.y-=.35}catch(e){console.warn('v630 caverne',e)}return g}}

// ===== v630 : « en incarnation c'est plus dense que sur la carte autour du sentier ; sur la carte, bien vide d'arbres » =====
// Le lieu vu de près ne posait qu'une essence (tamarins dans les Hauts, « arbre » ailleurs), et un tri par bruit en retirait plus de
// la moitié (159 arbres posés sur 300 tirés autour du camp). Une seconde passe plante le sous-bois : bois de couleurs, benjoins et
// bois de chandelle en mi-pente, palmistes dans l'Est humide, arbres feuillus sous les tamarins des Hauts — sauf en savane, au bord
// de mer et sur le camp lui-même.
{const r1=remplirLieu;remplirLieu=function(){const r=r1.apply(this,arguments);try{const t=lieu;if(!t||t.bare||/Savane/.test(t.biome||''))return r;const o=S.t[t.i]||{},ra=o.b==='camp'?1.3:0;if(o.clr||o.c)return r;
 const hau=t.alt>1100,est=/humide|Est|pluie/i.test(t.biome||''),L=hau?['arbre','bois_chandelle']:est?['palmiste','arbre','benjoin']:['benjoin','bois_chandelle','arbre'];const C=new THREE.Color();
 for(let k=0;k<420;k++){const a=rndH(k*5.7+t.i*1.3)*6.283,d=Math.sqrt(rndH(k*5.7+11))*3.15,x=t.x+Math.cos(a)*d,z=t.z+Math.sin(a)*d;if(alt(x,z)<8||Math.hypot(x-t.x,z-t.z)<ra)continue;if(bruit(x,z)<.3)continue;
  const m=MOD[L[k%L.length]];if(!m||m.userData.n>=m.userData.max)continue;const v=.72+rndH(k+9)*.5;C.setRGB(v,.82+rndH(k+4)*.3,v);poseM(m,x,alt(x,z)*VX+.03,z,a,0,0,.6+rndH(k+6)*.8,C)}
 L.forEach(k=>{const m=MOD[k];if(m){m.count=m.userData.n;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}})}catch(e){console.warn('v630 arbres',e)}return r}}

// ===== v631 : « dans les camps, les personnages changent d'action au hasard, aucun rapport avec leur place ni leur fonction » =====
// Sur la carte (camp du mode Histoire), p429 + p569 tiraient une tâche au hasard toutes les 5 à 9 s, à l'endroit où l'on se
// trouvait : porter une charge sur place, jouer du kayamb au milieu du champ. Maintenant chaque tâche a sa place, et l'on y
// marche avant d'agir : la houe, l'arrachage et la cueillette dans les champs ; le pilon et la cuisine près des cases et du
// feu ; le bois et les pierres à la lisière ; l'eau et le linge au point bas (là où l'eau descend) ; le guet sur le point
// haut ; l'offrande devant l'abri. Les charges se portent en marchant, des champs (ou de la lisière) vers l'abri, la case ou le
// feu, où on les pose. De temps en temps, le jour, on se réunit autour du feu ; le soir, c'est la veillée : on s'assoit en
// rond, les anciens et quelques hommes jouent (kayamb, ravane, jembe) — la musique, seulement là. 🎮 Disposition reconstituée.
const P631={L:{},lieux:{},reu:{}};
const MARCHE631=/^(porter_tete|chasse_traque|milicien|captifs|course|marche|marche_blesse|marche_blesse_bras)$/;
function genre631(n){n=n||'';return /commandeur|milicien|soldat/.test(n)?'garde':/colon|gouverneur|pretre/.test(n)?'colon':/servante/.test(n)?'servante':/enfant/.test(n)?'enfant':/vieux|vieille|conte_kal/.test(n)?'vieux':/femme|indienne|simangavole|raharianne/.test(n)?'femme':'homme'}
function lieux631(t,pts){let X=P631.lieux[t.i];if(X&&X.n===pts.length)return X;const ok=(x,z)=>solOk429(x,z);
 X=P631.lieux[t.i]={n:pts.length,maisons:pts.map(b=>[b[0],b[1]]),champs:[],feu:null,abri:null,abriV:null,eau:null,guet:null,lisiere:[]};
 try{if(typeof grottes567==='function'&&grottes567().some(g=>g.i===t.i)){const [ux,uz]=grotteU567(t),mx=-ux,mz=-uz,sx=-uz,sz=ux;const g4=typeof scene!=='undefined'&&scene.getObjectByName('g413_'+t.i),s4=!!(g4&&g4.visible);
   const k0=s4?.055:.5,kf=s4?-.045:.33;X.abriV=[t.x+ux*k0,t.z+uz*k0];X.abri=[X.abriV[0]+mx*.18,X.abriV[1]+mz*.18];X.feu=[t.x+ux*kf+sx*.12,t.z+uz*kf+sz*.12];
   X.champs=[[t.x+sx*.46-ux*.08,t.z+sz*.46-uz*.08,mx,mz],[t.x-sx*.46-ux*.08,t.z-sz*.46-uz*.08,mx,mz],[t.x-ux*.62,t.z-uz*.62,sx,sz]];X.grotte=1}}catch(e){}
 if(!X.feu&&typeof FEU135!=='undefined'&&FEU135.L){let b=null,bd=.8;FEU135.L.forEach(f=>{const d=Math.hypot(f.position.x-t.x,f.position.z-t.z);if(d<bd){bd=d;b=f}});if(b)X.feu=[b.position.x,b.position.z]}
 if(!X.feu)X.feu=[t.x+.16,t.z+.1];if(!X.abri){X.abri=X.maisons[0];X.abriV=X.maisons[0]}
 if(!X.champs.length){X.maisons.forEach(m=>{const dx=m[0]-t.x,dz=m[1]-t.z,d=Math.hypot(dx,dz);if(d<.1)return;const x=m[0]+dx/d*.28,z=m[1]+dz/d*.28;if(ok(x,z))X.champs.push([x,z,-dz/d,dx/d])});
  for(let a=.3;a<6.28&&X.champs.length<2;a+=.9){const x=t.x+Math.cos(a)*.45,z=t.z+Math.sin(a)*.45;if(ok(x,z))X.champs.push([x,z,Math.cos(a),Math.sin(a)])}}
 let lo=null,hi=null;for(let a=0;a<6.28;a+=.26)for(const r of [.62,.76,.9]){const x=t.x+Math.cos(a)*r,z=t.z+Math.sin(a)*r;if(!ok(x,z))continue;const h=alt(x,z);if(!(h>0))continue;
  if(!lo||h<lo[2])lo=[x,z,h];if(!hi||h>hi[2])hi=[x,z,h];if(r>.7&&X.lisiere.length<14&&!X.champs.some(c=>Math.hypot(c[0]-x,c[1]-z)<.3))X.lisiere.push([x,z])}
 X.eau=lo;X.guet=hi;X.c=[t.x,t.z];return X}
function spot631(X,lieu,sx,sz){const ok=(x,z)=>solOk429(x,z)&&cheminOk429(sx,sz,x,z),R=Math.random,out=(p)=>[p[0]+(p[0]-X.c[0])*3,p[1]+(p[1]-X.c[1])*3];
 for(let k=0;k<14;k++){let x,z,v;const lax=k>9;
  if(lieu==='champ'&&X.champs.length){const c=X.champs[Math.floor(R()*X.champs.length)];const a=(R()-.5)*.34,b=(R()-.5)*.2;x=c[0]+c[2]*a-c[3]*b;z=c[1]+c[3]*a+c[2]*b;v=[x+c[2],z+c[3]]}
  else if(lieu==='feu'){const a=R()*6.28,r=.11+R()*.06;x=X.feu[0]+Math.cos(a)*r;z=X.feu[1]+Math.sin(a)*r;v=X.feu}
  else if(lieu==='abri'){x=X.abri[0]+(R()-.5)*.08;z=X.abri[1]+(R()-.5)*.08;v=X.abriV}
  else if((lieu==='eau'&&X.eau)||(lieu==='guet'&&X.guet)){const p=X[lieu];x=p[0]+(R()-.5)*.08;z=p[1]+(R()-.5)*.08;v=out(p)}
  else if(lieu==='lisiere'&&X.lisiere.length){const p=X.lisiere[Math.floor(R()*X.lisiere.length)];x=p[0]+(R()-.5)*.08;z=p[1]+(R()-.5)*.08;v=out(p)}
  else{const m=X.maisons[Math.floor(R()*X.maisons.length)],a=R()*6.28,r=.13+R()*.08;x=m[0]+Math.cos(a)*r;z=m[1]+Math.sin(a)*r;v=m}
  if(lax?solOk429(x,z):ok(x,z))return [x,z,v]}
 return null}
const TACHES631={femme:[['champ','cueillir'],['champ','arracher'],['champ','houe'],['maison','pilon'],['feu','cuisine'],['eau','eau'],['eau','lavandiere'],['porte','champ'],['porte','champ']],
 servante:[['maison','pilon'],['feu','cuisine'],['eau','eau'],['eau','lavandiere'],['maison','cueillir_sol']],
 homme:[['lisiere','bois'],['lisiere','bois_tronc'],['lisiere','pierre'],['champ','houe'],['champ','arracher'],['guet','guetteur'],['porte','lisiere'],['porte','champ'],['chasse','lisiere']],
 enfant:[['champ','cueillir_sol'],['eau','eau'],['maison','assis'],['champ','paille'],['porte','champ']],
 vieux:[['maison','assis'],['feu','pilon'],['abri','offrande'],['maison','soin'],['feu','cuisine'],['feu','assis']],
 colon:[['maison','colon_inspecte'],['maison','assis'],['maison','repos_debout'],['guet','garde']],
 garde:[['guet','garde'],['guet','guetteur'],['maison','garde'],['lisiere','guetteur']]};
function dur631(s){return 1000*(s.tp==='paisible'?18+Math.random()*12:s.tp==='actif'?11+Math.random()*7:14+Math.random()*9)}
function planifier631(s,t,X,nu,now){const gr=genre631(s.n),R=P631.reu[t.i],P=[];let x0=s.x,z0=s.z;
 const va=(lieu,clip,dur,porte)=>{const sp=spot631(X,lieu,x0,z0);if(!sp)return false;P.push({x:sp[0],z:sp[1],vers:sp[2],clip,dur:dur==null?dur631(s):dur,porte:porte||null,lieu});x0=sp[0];z0=sp[1];return true};
 if(nu){// la veillée : en rond autour du feu, chacun à sa place ; la musique, les anciens et un homme sur trois
  if(gr==='colon'||gr==='garde'){va(gr==='garde'?'guet':'maison',gr==='garde'?'garde':'assis',60000)}
  else if(gr==='enfant'&&s.i%2){va('abri','dormir',60000)}
  else{const N=Math.max(4,(LG.L||[]).length),a=s.i/N*6.283,r=.14+(s.i%2)*.05;let x=X.feu[0]+Math.cos(a)*r,z=X.feu[1]+Math.sin(a)*r;if(!solOk429(x,z)){const sp=spot631(X,'feu',x0,z0);if(sp){x=sp[0];z=sp[1]}}
   const clip=gr==='vieux'?['kayamb','ravane'][s.i%2]:gr==='homme'&&s.i%3===0?['jembe','ravane','kayamb'][s.i%3===0?(s.i/3|0)%3:0]:'assis';P.push({x,z,vers:X.feu,clip,dur:60000,lieu:'veillee'})}}
 else if(R&&now>R.pro&&now<R.pro+22000&&gr!=='colon'&&gr!=='garde'){// réunion du jour autour du feu
  const N=Math.max(4,(LG.L||[]).length),a=s.i/N*6.283+R.a0,r=.17;let x=X.feu[0]+Math.cos(a)*r,z=X.feu[1]+Math.sin(a)*r;if(!solOk429(x,z)){const sp=spot631(X,'feu',x0,z0);if(sp){x=sp[0];z=sp[1]}}
  P.push({x,z,vers:X.feu,clip:gr==='vieux'?'assis':'repos_debout',dur:Math.max(3000,R.pro+22000-now),lieu:'reunion'});s.reu=R.pro}
 else{let L=TACHES631[gr]||TACHES631.homme;if(L.length>1)L=L.filter(q=>q.join()!==s.der);const q=L[Math.floor(Math.random()*L.length)];s.der=q.join();
  if(q[0]==='porte'){// cueillir (ou couper du bois), porter la charge en marchant, la poser à l'abri, à la case ou au feu
   const dest=q[1]==='lisiere'?'feu':(X.grotte&&Math.random()<.6?'abri':'maison');if(va(q[1],q[1]==='lisiere'?'bois':'cueillir',7000+Math.random()*3000)&&va(dest,'cueillir_sol',2600,'porter_tete'))P[P.length-1].pose=1}
  else if(q[0]==='chasse'){va('lisiere','guetteur',8000,'chasse_traque');va('feu','cueillir_sol',3000)}
  else va(q[0],q[1])}
 if(!P.length)P.push({x:s.x,z:s.z,clip:'repos_debout',dur:2500,lieu:'ici'});s.plan=P}
function pose631(cle,n,x0,z0){const now=performance.now(),m=/^L(\d+)_(\d+)$/.exec(cle),t=T[+m[1]];if(!t||typeof LG==='undefined')return null;
 let s=P631.L[cle];if(!s||s.n!==n)s=P631.L[cle]={n,i:+m[2],x:x0,z:z0,ry:0,tp:['actif','paisible','curieux'][Math.floor(Math.random()*3)],plan:[],fin:0,t:now,nuit:null};
 const dt=window.PAUSEJ?0:Math.min(.1,(now-s.t)/1000);s.t=now;const g=(LG.L||[]).find(q=>q.cle===cle),X=lieux631(t,g&&g.pts||[[t.x,t.z]]),nu=nuit429();
 let R=P631.reu[t.i];if(!R)R=P631.reu[t.i]={pro:now+35000+Math.random()*45000,a0:Math.random()*6.28};if(now>R.pro+22000){R.pro=now+70000+Math.random()*60000;R.a0=Math.random()*6.28}
 if(s.nuit!==nu){s.nuit=nu;s.plan=[];s.fin=0}
 // la réunion commence : qui n'a pas de charge sur la tête la rejoint
 if(!nu&&now>R.pro&&s.reu!==R.pro&&!/colon|garde/.test(genre631(n))&&!(s.plan[0]&&s.plan[0].porte)){s.reu=R.pro;s.plan=[];s.fin=0}
 if(!s.plan.length&&now>=s.fin)planifier631(s,t,X,nu,now);
 const C=clips429(cle),a=c=>!C||C.includes(c);let st=s.plan[0],clip='repos_debout';
 if(st){const dx=st.x-s.x,dz=st.z-s.z,d=Math.hypot(dx,dz);
  if(!st.arr&&d>.012){const k=Math.min((st.porte==='porter_tete'?.21:.25)*dt,d),nx=s.x+dx/d*k,nz=s.z+dz/d*k;
   if(solOk429(nx,nz)||!solOk429(s.x,s.z)){s.x=nx;s.z=nz;s.ry=Math.atan2(dx,dz);clip=st.porte&&a(st.porte)?st.porte:'marche'}else if(d<.07&&!st.porte){st.x=s.x;st.z=s.z;st.arr=1;st.fin=now+st.dur}
    // un obstacle (le saisie, une case) : on le contourne par un détour, au lieu de piétiner sur place
    else{let w=null;s.bloc=(s.bloc||0)+1;const th=Math.atan2(dx,dz);for(const da of [.6,-.6,1.1,-1.1,1.6,-1.6]){const A=th+da,X2=s.x+Math.sin(A)*.07,Z2=s.z+Math.cos(A)*.07;if(solOk429(X2,Z2)&&cheminOk429(s.x,s.z,X2,Z2)){w=[X2,Z2];break}}
     if(w&&s.bloc<6)s.plan.unshift({x:w[0],z:w[1],clip:'repos_debout',dur:0,porte:st.porte,lieu:st.lieu,detour:1});else if(!st.porte){st.x=s.x;st.z=s.z;st.arr=1;st.fin=now+st.dur;s.bloc=0}else{s.plan=[];s.fin=now+700;s.bloc=0}}}
  else if(st.detour){s.plan.shift();clip=st.porte&&a(st.porte)?st.porte:'marche'}
  else{if(!st.arr){st.arr=1;st.fin=now+st.dur;s.bloc=0}clip=a(st.clip)&&!MARCHE631.test(st.clip)?st.clip:'repos_debout';if(st.vers)s.ry=Math.atan2(st.vers[0]-s.x,st.vers[1]-s.z);
   if(now>st.fin){s.plan.shift();if(!s.plan.length)s.fin=now+400+Math.random()*900}}}
 s.clip=clip;s.lieu=st&&st.lieu;return [s.x,Math.max(0,alt(s.x,s.z))*VX+.02,s.z,s.ry,clip]}
{const mp=mfPoser;mfPoser=function(cle,n,x,y,z,ry,clip){try{if(typeof cle==='string'&&/^L\d+_\d+$/.test(cle)){const r=pose631(cle,n,x,z);
   // une clé objet : p429 (qui tirait la tâche au hasard) la laisse passer, les autres couches la lisent comme le texte
   // p97 devinait le geste à la vitesse (tout geste devenait « marche » tant que la vitesse lissée n'était pas retombée) : ici on sait
   // qui marche et qui travaille ; la charge sur la tête et la traque se gardent en marchant
   if(r){const w=MF.w97;MF.w97=1;try{return mp.call(this,new String(cle),n,r[0],r[1],r[2],r[3],r[4])}finally{MF.w97=w}}}}catch(e){console.warn('v631',e)}return mp.apply(this,arguments)}}
{const lg=typeof lgLibere==='function'?lgLibere:null;if(lg){lgLibere=function(){Object.keys(P631.L).forEach(k=>delete P631.L[k]);Object.keys(P631.lieux).forEach(k=>delete P631.lieux[k]);return lg.apply(this,arguments)}}}
// en incarnation, autour de vous (p428/p569) : même règle. On marche jusqu'à l'ouvrage avant de s'y mettre ; la charge se porte
// en marchant, puis se pose ; la traque se fait en marchant ; la musique attend la veillée ; un ouvrage dure 12 à 25 s.
{const c0=choix428;choix428=function(I,o,force){const r=c0.apply(this,arguments);try{const s=o.t428;if(!s||force)return r;const nu=typeof nuit429==='function'&&nuit429();
  if(!nu&&/^(kayamb|ravane|jembe|triangle)$/.test(s.tache)){const L=role428(o.d&&o.d.m).filter(c=>clipOK428(o,c)&&!/^(kayamb|ravane|jembe|triangle)$/.test(c));s.tache=L.length?L[Math.floor(Math.random()*L.length)]:'repos_debout'}
  s.porte=null;let R=2.5+Math.random()*2.5;if(MARCHE631.test(s.tache)&&s.tache!=='marche'){s.porte=s.tache;s.tache=s.tache==='porter_tete'?'cueillir_sol':'guetteur';R=6+Math.random()*3}
  // vers où : un peu au hasard, mais sans s'éloigner de plus de 12 m de vous
  let best=null;for(let k=0;k<8;k++){let a=Math.random()*6.283;const hx=I.h.x-s.x,hz=I.h.z-s.z;if(Math.hypot(hx,hz)>9)a=Math.atan2(hz,hx)+(Math.random()-.5)*1.2;const x=s.x+Math.cos(a)*R,z=s.z+Math.sin(a)*R;
   if(Math.hypot(x-I.h.x,z-I.h.z)>12)continue;try{if(incBloque287(x,z))continue}catch(e){}best=[x,z];break}
  if(best){s.tx=best[0];s.tz=best[1]}else s.porte=null;
  s.fin=performance.now()+(s.tp==='paisible'?18+Math.random()*7:12+Math.random()*8)*1000}catch(e){}return r}}
{const i0=incClip287;incClip287=function(o,c){try{const s=o&&o.t428;if(s&&s.porte&&c==='marche'&&clipOK428(o,s.porte))c=s.porte;
  // un geste de marche (charge, traque) ne se joue jamais sur place
  else if(s&&c!=='marche'&&MARCHE631.test(c||''))c='repos_debout'}catch(e){}const a=arguments;a[1]=c;return i0.apply(this,a)}}
