// ===== p574 : un seul chef d'orchestre — chaque musique appartient à l'endroit du jeu où elle a commencé =====
// Avant : plusieurs systèmes (accueil p203, boucles de la partie p72/p194/p438, petits jeux p237/p285, arbitre p444) se passaient
// la main sans se connaître. D'où : la musique d'accueil relancée à chaque nouvelle partie, la boucle de la partie qui démarrait
// pendant un petit jeu (l'arbitre coupait alors la musique du jeu, puis elle revenait : des trous et des reprises), et, dans une
// épopée ou une incarnation, la musique de la partie d'histoire qui continuait en dessous.
// Maintenant, cinq endroits : l'accueil, la partie, une cinématique, un petit jeu, une incarnation. Chaque musique est marquée de
// l'endroit où elle commence ; quand on change d'endroit, celles de l'endroit quitté s'éteignent (0,6 s) et les programmateurs
// repartent de zéro. Dans un petit jeu, seule la musique du jeu joue ; dans une incarnation, la partie ne joue que son ambiance
// (vent, mer, pluie), plus sa musique. La musique d'accueil ne joue qu'une fois, sur l'écran d'accueil.
const DIR574={env:'',src:new Set(),aud:new Set(),accFait:0};
function env574(){try{
 if(typeof INC!=='undefined'&&INC)return 'inc';
 if(window.BTUON||document.getElementById('pjIntro'))return 'pj';
 if(typeof CINE!=='undefined'&&CINE)return 'cine';
 if(typeof S!=='undefined'&&S&&$('ecran')&&$('ecran').hidden)return 'partie';
 return 'accueil'}catch(e){return 'partie'}}
function pjBuf574(b){try{if(typeof MUS237!=='undefined')for(const k in MUS237.buf)if(MUS237.buf[k]===b)return true}catch(e){}return false}
function eteint574(s,t0){try{const c=s.context,t=c.currentTime;if(s.__g444){const g=s.__g444.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+(t0||.6))}s.stop(t+(t0||.6)+.05)}catch(e){}DIR574.src.delete(s)}
// chaque musique qui commence est marquée ; dans un petit jeu, ce qui n'est pas la musique du jeu ne commence pas
try{const P=AudioBufferSourceNode.prototype,st0=P.start;P.start=function(){const r=st0.apply(this,arguments);try{if(typeof musique444==='function'&&musique444(this)){const e=env574();this.__env574=e;
  if(e==='pj'&&!pjBuf574(this.buffer)&&!(SND.jeu&&!(typeof MUS237!=='undefined'&&MUS237.src))){eteint574(this,.05);return r}
  if(e==='inc'&&this.buffer&&this.buffer.__n==='boucle_intro_jeu'){eteint574(this,.05);return r}
  DIR574.src.add(this);this.addEventListener('ended',()=>DIR574.src.delete(this))}}catch(e){}return r}}catch(e){}
try{const pl=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){try{if(this instanceof HTMLAudioElement){this.__env574=env574();DIR574.aud.add(this)}}catch(e){}return pl.apply(this,arguments)}}catch(e){}
// la partie ne choisit pas la musique pendant un petit jeu ou une incarnation
{const mc=momentCourant;momentCourant=function(){const e=env574();try{if(e==='pj'&&(!SND.jeu||(typeof MUS237!=='undefined'&&MUS237.src)))return 'pjCalme';
  if(e==='inc'&&!SND.jeu){const h=(INC&&INC.hr405)!=null?INC.hr405:12;return (h>=19||h<5)?'ambNuit':'ambJour'}}catch(x){}return mc.apply(this,arguments)}}
// la musique d'accueil : sur l'écran d'accueil, une fois
{const a0=accJoue203;accJoue203=function(){if(env574()!=='accueil'||DIR574.accFait)return;return a0.apply(this,arguments)}}
function change574(de,vers){
 DIR574.src.forEach(s=>{if(s.__env574!==vers)eteint574(s)});
 DIR574.aud.forEach(a=>{try{if(a.__env574!==vers&&!a.paused){const v0=a.volume,t0=performance.now();const f=()=>{const k=(performance.now()-t0)/600;if(k>=1){a.pause();a.volume=v0;return}a.volume=v0*(1-k);requestAnimationFrame(f)};f()}}catch(e){}});
 try{SND.m194=null;SND.m194J=0;SND.kabarJ=0;if(vers!=='pj'&&vers!=='inc')SND.jeu=null}catch(e){}
 try{if(MUS438.k){const k=MUS438.k;MUS438.k=null;if(PRE72[k]&&PRE72[k].reset)PRE72[k].reset()}}catch(e){}
 try{if(de==='accueil'){ACC203.on=false;if(ACC203.joue){DIR574.accFait=1;ACC203.joue.stop(true);ACC203.joue=null}}}catch(e){}
 try{if(de==='pj'&&typeof pjStop285==='function')pjStop285()}catch(e){}}
setInterval(()=>{const e=env574();if(e!==DIR574.env){const de=DIR574.env;DIR574.env=e;if(de)change574(de,e)}},200);

// ===== le clic droit ne sort plus du jeu, et une touche n'est jamais « collée » =====
// Le clic droit ouvrait le menu du navigateur ; le relâchement de la touche de marche se perdait derrière lui, et le héros
// (Ti Jean, les incarnations) avançait seul ou ne repartait plus. Ici : pas de menu du navigateur dans le jeu (les champs de
// texte le gardent) ; et quand la fenêtre perd la main (menu, autre fenêtre, onglet), toutes les touches tenues sont relâchées.
const TOUCHES574=new Map();
addEventListener('keydown',e=>{TOUCHES574.set(e.code||e.key,{key:e.key,code:e.code})},true);
addEventListener('keyup',e=>{TOUCHES574.delete(e.code||e.key)},true);
function relache574(){try{TOUCHES574.forEach(t=>{try{dispatchEvent(new KeyboardEvent('keyup',{key:t.key,code:t.code,bubbles:true}))}catch(e){}});TOUCHES574.clear();if(typeof INC!=='undefined'&&INC&&INC.keys)for(const k in INC.keys)INC.keys[k]=0}catch(e){}}
addEventListener('contextmenu',e=>{const t=e.target;if(t&&t.closest&&t.closest('input,textarea,[contenteditable="true"]'))return;e.preventDefault();relache574()},true);
addEventListener('blur',relache574);document.addEventListener('visibilitychange',()=>{if(document.hidden)relache574()});
