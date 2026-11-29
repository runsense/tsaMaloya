
// ===== p450 : jouer sans clavier — la manette et le tactile — et des touches qu'on ne confond plus =====
// Les jeux à touches (abordage, Commandos, l'espion, l'incarnation, les duels) lisent tous le clavier. Plutôt que de les réécrire,
// la manette et les commandes tactiles « tapent » pour eux les mêmes touches : chaque jeu a sa table, en dessous.
// • Manette (n'importe laquelle, par l'API Gamepad du navigateur) : stick gauche ou croix pour bouger, A B X Y, gâchettes, Start.
//   Quand une manette est branchée, les invites au centre montrent ses boutons à la place des touches.
// • Tactile : sur un écran tactile, un joystick à gauche et les boutons d'action à droite apparaissent seuls ; à l'abordage,
//   un bouton par enchaînement fait toute la suite.
// • Clavier : « 1 » = rangée du haut ou pavé, au choix ; « pavé 1 » (petite grille) quand seul le pavé numérique compte.
const KEY450=k=>({' ':['Space',' '],'Enter':['Enter','Enter'],'Escape':['Escape','Escape'],'Tab':['Tab','Tab'],'ArrowUp':['ArrowUp','ArrowUp'],'ArrowDown':['ArrowDown','ArrowDown'],'ArrowLeft':['ArrowLeft','ArrowLeft'],'ArrowRight':['ArrowRight','ArrowRight']}[k]||[/^\d$/.test(k)?'Digit'+k:'Key'+k.toUpperCase(),k]);
function tape450(k,bas){const [code,key]=KEY450(k);const ev=new KeyboardEvent(bas?'keydown':'keyup',{key,code,bubbles:true,cancelable:true});(document.activeElement&&document.activeElement!==document.body?document.activeElement:document.body).dispatchEvent(ev)}
// le jeu en cours et sa table : bouton → touche
const CTX450=[
 {id:'abo437',n:'abordage',b:{A:['1',' '],B:'2',X:'3',Y:'e',START:'Enter',RB:'Enter'},t:[['1','Rapide'],['2','Lourd'],['3','Long'],['e','Trappe'],['Enter','Barre'],[' ','Fers']],
  combos:[['Moulinet',['1','1','2']],['Drisse',['3','2']],['Rage',['2','2','3']]]},
 {id:'cmd441',n:'commandos',b:{A:' ',B:'c',X:'Tab',Y:'e',RB:'Tab',START:'Enter'},t:[[' ','Action'],['c','Ramper'],['Tab','Équipier'],['e','Prendre']]},
 {id:'esp279',n:'espion',b:{A:'e',B:' ',X:'f',START:'Enter'},t:[['e','Agir'],[' ','Se cacher'],['f','Signe']]},
 {id:'duel',n:'duel',b:{A:'1',B:'2',X:'4',Y:'5',RB:'3',RT:'6',LB:'e',LT:'7',START:'Enter'},t:null},
 {id:'inc287',n:'incarnation',b:{A:' ',B:'c',X:'e',Y:'v',START:'Enter'},t:[[' ','Sauter'],['c','Se baisser'],['e','Agir'],['v','Vue']]}];
const ctx450=()=>CTX450.find(c=>{const e=document.getElementById(c.id);return e&&e.isConnected&&!e.hidden&&getComputedStyle(e).display!=='none'});
const PAD450={on:false,prev:{},dir:{}};
const BT450=['A','B','X','Y','LB','RB','LT','RT','BACK','START','LS','RS','HAUT','BAS','GAUCHE','DROITE'];
function mouv450(dx,dy,src){const D=PAD450.dir,want={z:dy<-.45,s:dy>.45,q:dx<-.45,d:dx>.45};for(const k in want){const id=src+k;if(want[k]&&!D[id]){D[id]=1;tape450(k,true)}else if(!want[k]&&D[id]){D[id]=0;tape450(k,false)}}}
function bouton450(c,b,bas){if(!c)return;let k=c.b[b];if(b==='BACK')k='Escape';if(b==='START'&&!k)k='Enter';if(!k)return;(Array.isArray(k)?k:[k]).forEach(x=>tape450(x,bas))}
(function boucle450(){try{const P=navigator.getGamepads?[...navigator.getGamepads()].filter(Boolean):[];const g=P[0];PAD450.on=!!g;
 if(g){const c=ctx450();const ax=g.axes||[];let dx=ax[0]||0,dy=ax[1]||0;const B=g.buttons||[];if(B[14]&&B[14].pressed)dx=-1;if(B[15]&&B[15].pressed)dx=1;if(B[12]&&B[12].pressed)dy=-1;if(B[13]&&B[13].pressed)dy=1;
  if(c)mouv450(dx,dy,'p');
  BT450.forEach((n,i)=>{const p=!!(B[i]&&(B[i].pressed||B[i].value>.5));if(p!==!!PAD450.prev[n]){PAD450.prev[n]=p;if(i<12)bouton450(c,n,p)}})}}catch(e){}requestAnimationFrame(boucle450)})();
addEventListener('gamepadconnected',()=>{PAD450.on=true;try{invite432(['🎮'],'Manette branchée : stick gauche pour bouger, A B X Y pour agir, Start pour valider.',3200)}catch(e){}});
// les invites au centre : les boutons de la manette quand elle est là ; « pavé » marqué d'une petite grille
{const i0=invite432;invite432=function(T,txt,ms,o){try{if(PAD450.on){const c=ctx450();if(c){const inv={};for(const b in c.b){const v=c.b[b];(Array.isArray(v)?v:[v]).forEach(k=>{const lab=k===' '?'Espace':k==='Enter'?'Entrée':k.length===1?k.toUpperCase():k;if(!inv[lab])inv[lab]=b})}
   T=T.map(t=>inv[String(t).toUpperCase()]||inv[t]?'🎮 '+(inv[String(t).toUpperCase()]||inv[t]):t)}}}catch(e){}const r=i0.call(this,T,txt,ms,o);
  try{document.querySelectorAll('#inv432 .k').forEach(s=>{if(/^pavé /i.test(s.textContent)){s.classList.add('pave450');s.textContent=s.textContent.replace(/^pavé /i,'')}})}catch(e){}return r}}
{const st=document.createElement('style');st.textContent='#inv432 .k.pave450{position:relative;padding-left:22px!important}#inv432 .k.pave450::before{content:"";position:absolute;left:6px;top:50%;width:11px;height:11px;transform:translateY(-50%);background:linear-gradient(90deg,transparent 3px,currentColor 3px 4px,transparent 4px 7px,currentColor 7px 8px,transparent 8px),linear-gradient(transparent 3px,currentColor 3px 4px,transparent 4px 7px,currentColor 7px 8px,transparent 8px);border:1px solid currentColor;opacity:.75}'+
 '#tc450{position:fixed;inset:auto 0 0 0;height:0;z-index:99990;pointer-events:none;font:600 13px system-ui;color:#f2ead6}#tc450 .joy{position:fixed;left:max(18px,env(safe-area-inset-left));bottom:max(64px,env(safe-area-inset-bottom));width:130px;height:130px;border-radius:50%;background:#0006;border:2px solid #f2ead655;pointer-events:auto;touch-action:none}#tc450 .joy i{position:absolute;left:40px;top:40px;width:50px;height:50px;border-radius:50%;background:#f2ead6aa}'+
 '#tc450 .bts{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:max(64px,env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(3,64px);gap:8px;pointer-events:auto}#tc450 button{height:56px;border-radius:14px;border:1px solid #f2ead666;background:#1d1a16cc;color:#f2ead6;font:600 12px system-ui;touch-action:none;padding:2px}#tc450 button b{display:block;font-size:17px}#tc450 button.cb{background:#3a2a10cc;border-color:#e8be5a99}';document.head.appendChild(st)}
// ---------- le tactile ----------
const TACT450=('ontouchstart' in window)||(matchMedia&&matchMedia('(pointer:coarse)').matches);
let TC450=null;
function tactile450(){const c=ctx450();if(!TACT450||!c||c.n==='duel'){if(TC450){TC450.el.remove();TC450=null}return}if(TC450&&TC450.c===c)return;if(TC450)TC450.el.remove();
 const el=document.createElement('div');el.id='tc450';el.innerHTML='<div class="joy"><i></i></div><div class="bts">'+(c.t||[]).map(([k,n])=>'<button data-k="'+k+'"><b>'+(k===' '?'␣':k==='Enter'?'⏎':k==='Tab'?'⇥':k.toUpperCase())+'</b>'+n+'</button>').join('')+(c.combos||[]).map(([n,s],i)=>'<button class="cb" data-c="'+i+'"><b>'+s.join('›')+'</b>'+n+'</button>').join('')+'</div>';document.body.appendChild(el);TC450={el,c};
 el.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();tape450(k,true)});['pointerup','pointercancel','pointerleave'].forEach(t=>b.addEventListener(t,()=>tape450(k,false)))});
 el.querySelectorAll('[data-c]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();const s=c.combos[+b.dataset.c][1];s.forEach((k,i)=>setTimeout(()=>{tape450(k,true);setTimeout(()=>tape450(k,false),60)},i*330))}));
 const J=el.querySelector('.joy'),pt=J.querySelector('i');let id=null;const maj=e=>{const r=J.getBoundingClientRect(),x=(e.clientX-r.left-65)/55,y=(e.clientY-r.top-65)/55,n=Math.min(1,Math.hypot(x,y))/Math.max(1e-6,Math.hypot(x,y));pt.style.left=(40+x*n*40)+'px';pt.style.top=(40+y*n*40)+'px';mouv450(x*n,y*n,'t')};
 J.addEventListener('pointerdown',e=>{id=e.pointerId;J.setPointerCapture(id);maj(e)});J.addEventListener('pointermove',e=>{if(e.pointerId===id)maj(e)});['pointerup','pointercancel'].forEach(t=>J.addEventListener(t,()=>{id=null;pt.style.left=pt.style.top='40px';mouv450(0,0,'t')}))}
setInterval(tactile450,700);
// l'aide de l'abordage le dit
try{Object.assign(window.TR363=window.TR363||{},{'Manette branchée : stick gauche pour bouger, A B X Y pour agir, Start pour valider.':'Gamepad connected: left stick to move, A B X Y to act, Start to confirm.'})}catch(e){}
// ===== (p450, suite) la fiche « Prendre par la force » : le même geste, des noms différents selon qui écrit =====
try{Object.assign(EV,{force450:{tag:'Mémoire',an:'1721-1730',si:()=>S&&S.year>=1721&&S.year<1740&&!(S.done&&S.done.force450),t:'Prendre par la force',
 b:'En rade de Saint-Denis, des forbans prennent un navire portugais chargé d’or. Au même moment, dans les Hauts, une bande de marrons descend prendre des vivres sur une habitation ; et à l’Île de France, on parle déjà des navires que le roi autorisera à piller en temps de guerre. Le même geste — prendre par la force — et trois noms : pirate, brigand, corsaire.',
 v:'Les faits d’abord, puis le nom que leur donnait le pouvoir.',
 h:'✅ Les faits : en 1721, La Buse et John Taylor prennent la Nossa Senhora do Cabo en rade de Saint-Denis ; La Buse est pendu à Saint-Paul le 7 juillet 1730. Des forbans amnistiés se sont installés à Bourbon et y ont fait souche. Les marrons faisaient des « descentes » sur les habitations, et certains ont volé des pirogues pour fuir vers Madagascar. Les corsaires (Surcouf, Lemême, Dutertre) prennent des navires anglais depuis l’Île de France, avec une lettre de marque, jusqu’en 1810. ✅ Les buts : le forban pille par profit, et vend souvent des captifs ; le corsaire pille pour son roi, qui touche sa part ; le marron prend pour survivre et rester libre. ✅ Les noms : la colonie appelait les marrons « brigands » ; la France appelait Surcouf corsaire et le décorait, les Anglais l’appelaient pirate. Bien avant les Européens, l’océan Indien avait ses « pirates » : la côte de Malabar, les Orang Laut de Malacca, Socotra — souvent des souverains qui levaient un droit de passage. « Pirate » est un mot du pouvoir ; les faits, eux, se jugent.',
 o:[{n:'Juger sur les faits',d:'Savoir +1, cohésion +1.',fx:{savoir:1,coh:1}},{n:'Retenir le nom des vainqueurs',d:'Colonie +2.',fx:{ami:2}}]}})}catch(e){}
