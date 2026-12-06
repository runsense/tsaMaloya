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
const STQ629={position:'fixed',top:'max(10px, env(safe-area-inset-top, 0px))',right:'max(12px, env(safe-area-inset-right, 0px))',left:'auto',bottom:'auto',margin:'0','z-index':'2147483000',background:'rgba(29,43,40,.92)',color:'#f3e9d0',border:'1px solid #e2bd74','border-radius':'999px',padding:'6px 16px','min-height':'34px',width:'auto',height:'auto',font:"700 15px 'Alegreya', Georgia, serif",'letter-spacing':'.02em','text-transform':'none','box-shadow':'0 2px 8px #0006',opacity:'1',transform:'none',display:'inline-block',visibility:'visible'};
function styleQ629(b){for(const k in STQ629)b.style.setProperty(k,STQ629[k],'important')}
function fond629(){const L=[...document.querySelectorAll('body > div')].filter(d=>{if(CADRE629.exclu.test(d.id||''))return false;const s=getComputedStyle(d);return s.position==='fixed'&&s.display!=='none'&&s.visibility!=='hidden'&&s.pointerEvents!=='none'&&+s.opacity>.05&&d.offsetWidth>innerWidth*.6&&d.offsetHeight>innerHeight*.6&&!!d.querySelector('canvas,button')});
 return L.sort((a,b)=>(+getComputedStyle(b).zIndex||0)-(+getComputedStyle(a).zIndex||0))[0]||null}
function echap629(){const o={key:'Escape',code:'Escape',keyCode:27,which:27,bubbles:true,cancelable:true};try{(document.activeElement||document.body).dispatchEvent(new KeyboardEvent('keydown',o));(document.activeElement||document.body).dispatchEvent(new KeyboardEvent('keyup',o))}catch(e){}}
function cadre629(){try{let inj=document.getElementById('q629');
 // partie rapide lancée du menu des petits jeux : son « Retour au menu » est la sortie, à la place commune
 const rm=document.getElementById('retM');if(rm&&!rm.hidden&&rm.getClientRects().length){if(inj)inj.remove();if(rm.style.getPropertyValue('position')!=='fixed'||rm.style.getPropertyValue('right')===''){styleQ629(rm);rm.classList.add('q629')}if(!/^✕/.test(rm.textContent))rm.textContent='✕ '+tr363('Retour au menu');return}
 const F=fond629();
 if(!F){if(inj)inj.remove();return}
 const vis=b=>{if(!b.getClientRects().length)return false;const c=getComputedStyle(b);return c.display!=='none'&&c.visibility!=='hidden'};const B=[...F.querySelectorAll('button,[data-b="q"]')].filter(vis);
 const q=B.find(b=>CADRE629.quit.test(b.textContent||''))||B.find(b=>/^\s*(Retour|Back)\s*$/i.test(b.textContent||'')&&b.getBoundingClientRect().top<100);
 if(q){if(inj)inj.remove();if(!q.classList.contains('q629')||q.style.getPropertyValue('position')!=='fixed'){if(!q.classList.contains('q629')){const c=getComputedStyle(q);if(c.position==='static'||c.position==='relative'){const r=q.getBoundingClientRect(),sp=document.createElement('span');sp.className='qp629';sp.style.cssText='display:inline-block;flex:none;width:'+Math.round(r.width)+'px;height:'+Math.round(r.height)+'px;margin:'+c.margin;q.parentNode.insertBefore(sp,q)}}q.classList.add('q629');styleQ629(q);if(/^\s*(Quitter|Fermer|Sortir)\s*$/i.test(q.textContent))q.textContent='✕ '+tr363('Quitter')}}
 else if(F.querySelector('canvas')&&!B.some(b=>CADRE629.sortie.test(b.textContent||''))){if(!inj){inj=document.createElement('button');inj.id='q629';inj.className='q629';inj.textContent='✕ '+tr363('Quitter');inj.title=tr363('Quitter (Échap)');inj.onclick=e=>{e.stopPropagation();echap629();setTimeout(cadre629,300)};document.body.appendChild(inj);styleQ629(inj)}}
 else if(inj)inj.remove();
 // ce que le bouton commun recouvrirait descend d'un cran (ex. « Passer ⏭ » du songe du curé)
 {const Q=document.querySelector('.q629');if(Q){const r=Q.getBoundingClientRect();B.forEach(b=>{if(b===Q||b.classList.contains('q629'))return;const o=b.getBoundingClientRect();if(o.right>r.left&&o.left<r.right&&o.bottom>r.top&&o.top<r.bottom){const c=getComputedStyle(b);if(c.position==='absolute'||c.position==='fixed'){b.style.setProperty('top',Math.round(r.bottom+8)+'px','important')}}})}}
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
