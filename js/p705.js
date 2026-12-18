// ===== p705 : l'histoire ne se fige plus devant un jeu que le conte a ouvert lui-même =====
// Remarque de l'auteur : « l'histoire bloque parfois ». En faisant jouer le conte seul, on la retrouve en 1683-1687 : le conte
// choisit « Incarner l'esprit (2D) » dans « L'homme de la grotte », l'écran noir du jeu s'ouvre (« Où va-t-il ? ») et attend un clic,
// pendant que le conte continue derrière à vouloir explorer sans y arriver : plus rien n'avance tant qu'on ne touche à rien.
// Les petits jeux qui passent par leur présentation (pjIntro, p113) avaient déjà leur garde-fou de 45 s ; pas ceux qui s'ouvrent directement.
// Maintenant, en Histoire, quand le conte en marche ouvre un écran de jeu plein écran :
//  · le conte se met en pause derrière (comme pour un petit jeu présenté) et reprend quand l'écran se ferme ;
//  · un bandeau dit qu'il attend : on joue la scène, ou on la laisse passer ;
//  · sans aucun clic ni touche pendant 45 s, le conte laisse passer la scène (il ferme l'écran par sa propre sortie) et reprend.
const A705={on:0,t0:0,el:null};let act705=performance.now();
['pointerdown','keydown','wheel','touchstart'].forEach(ev=>addEventListener(ev,e=>{try{if(e.target&&e.target.closest&&e.target.closest('#ban705'))return}catch(x){}act705=performance.now()},{passive:true,capture:true}));
function ecran705(){const W=innerWidth,H=innerHeight;for(const e of document.body.children){if(e.hidden||['modal','lettreD','ecran','pjIntro','campV','orA','conteSc','ban705','cadre106','alerte106'].includes(e.id))continue;const s=getComputedStyle(e);if(s.position!=='fixed'||s.display==='none'||s.visibility==='hidden'||s.pointerEvents==='none'||+s.opacity<.5||(parseInt(s.zIndex)||0)<900)continue;const r=e.getBoundingClientRect();if(r.width>W*.6&&r.height>H*.6)return e}return null}
function libre705(){try{return !(typeof CINE!=='undefined'&&CINE)&&!window.FILM&&!(typeof F!=='undefined'&&F)&&!(typeof B!=='undefined'&&B)&&!(typeof N!=='undefined'&&N)&&!(typeof INC!=='undefined'&&INC&&INC.S3)&&!$('pjIntro')}catch(e){return false}}
function sortie705(){const el=A705.el;let fait=0;try{if(el&&document.body.contains(el)){const b=[...el.querySelectorAll('button')].filter(b=>b.getClientRects().length).find(b=>/^(Laisser|Renoncer|Quitter|Fermer|Passer|Abandonner|Retour|✕|×)/i.test(b.textContent.trim()));if(b){b.click();fait=1}
  if(!fait||document.body.contains(el)){if(el.id==='g132'){try{G132=null}catch(e){}}if(el.id==='m2'){try{M2V=null}catch(e){}}el.remove();window.BTUON=0}
  const t=(el.querySelector('h2,h3,b')||{}).textContent||'la scène';try{log('Le conte a laissé passer « '+t.trim()+' ».')}catch(e){}try{toast(tr363('Le conte a laissé passer la scène et reprend.'))}catch(e){}}}catch(e){}
 ban705(null)}
function ban705(r){let d=$('ban705');if(r==null){if(d)d.remove();return}if(!d){d=document.createElement('div');d.id='ban705';d.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:99990;background:rgba(30,25,18,.94);color:#f0e6d0;border:1px solid #e8be5a;border-radius:10px;padding:8px 14px;font:13px system-ui,sans-serif;display:flex;gap:12px;align-items:center;box-shadow:0 4px 18px rgba(0,0,0,.5)';
  d.innerHTML='<span id="ban705t"></span><button class="bt sec" id="ban705b" style="padding:4px 10px;font-size:12px"></button>';document.body.appendChild(d);d.querySelector('#ban705b').onclick=()=>sortie705();d.querySelector('#ban705b').textContent=tr363('Laisser passer la scène')}
 const t=d.querySelector('#ban705t');if(t)t.textContent=tr363('Le conte attend : jouez la scène. Sans clic ni touche, il la laisse passer dans')+' '+r+' s.'}
setInterval(()=>{try{if(!S||S.fin||typeof modeHist!=='function'||!modeHist()){if(A705.on){A705.on=0;ban705(null)}return}const now=performance.now();
 if(!A705.on){if(!S.autoD||!libre705()||(typeof PJ113!=='undefined'&&PJ113.on))return;const el=ecran705();if(!el)return;
  A705.on=1;A705.el=el;A705.t0=now;(window.LOG705=window.LOG705||[]).push((el.id||el.className||el.tagName)+' @'+S.year);act705=now;if(typeof PJ113!=='undefined'){PJ113.on=1;PJ113.vide=0;PJ113.a=S.autoD}S.autoD=0;try{autoBtn()}catch(e){}return}
 if(!A705.el||!document.body.contains(A705.el)||A705.el.hidden){A705.on=0;A705.el=null;ban705(null);return}
 const r=Math.max(0,Math.ceil(45-(now-Math.max(A705.t0,act705))/1000));ban705(r);if(r<=0){A705.on=0;sortie705()}}catch(e){}},500);
try{Object.assign(window.TR363=window.TR363||{},{'Le conte a laissé passer la scène et reprend.':'The tale let the scene pass and goes on.','Laisser passer la scène':'Let the scene pass','Le conte attend : jouez la scène. Sans clic ni touche, il la laisse passer dans':'The tale is waiting: play the scene. With no click or key, it lets it pass in'})}catch(e){}
// La vraie cause du blocage après un petit jeu : depuis la v664, le calque des chiffres qui s'envolent (#dl664L) reste posé sur
// tout l'écran, transparent aux clics. Le garde-fou des petits jeux (p113) le prenait pour un jeu encore ouvert : le conte
// restait en pause pour toujours et les cartes ne s'affichaient plus (modal() masqué tant que le « jeu » dure).
// Un écran de jeu, c'est un écran qu'on peut cliquer : les calques transparents aux clics (ou presque invisibles) n'en sont pas.
pjEcran113=function(){if($('pjIntro')||$('galeries')||$('pjApo'))return true;const W=innerWidth,H=innerHeight;for(const e of document.body.children){if(['modal','lettreD','ecran','pjIntro','ban705'].includes(e.id)||e.hidden)continue;const s=getComputedStyle(e);if(s.position!=='fixed'||s.display==='none'||s.visibility==='hidden'||s.pointerEvents==='none'||+s.opacity<.5||(parseInt(s.zIndex)||0)<900)continue;const r=e.getBoundingClientRect();if(r.width>W*.6&&r.height>H*.6)return true}return false};
// Le blocage « après une annonce, au départ d'une saison » (trouvé par le robot, histoire coloniale, 1725) : l'annonce se ferme,
// la file est vide, la fenêtre se cache. Puis une carte arrive en arrière-plan sans que la fenêtre soit rouverte : la bascule vers
// une utopie (p321, « Suivre l'île des comptoirs ») ou une carte gardée et rendue à la saison suivante (p317). Une carte ordinaire,
// le conte la choisit même cachée ; mais un choix décisif attend le joueur… dans une fenêtre invisible : plus rien n'avance.
// Filet : une carte en attente, fenêtre cachée, rien d'autre à l'écran → on affiche la carte (une seule tentative par carte).
{let vu=null,n=0;setInterval(()=>{try{const m=$('modal');if(!S||S.fin||!S.evq||!S.evq.length||!m||!m.hidden){n=0;if(!S||!S.evq||!S.evq.length)vu=null;return}
 if(!$('ecran').hidden||(typeof CINE!=='undefined'&&CINE)||window.FILM||(typeof F!=='undefined'&&F)||(typeof B!=='undefined'&&B)||(typeof N!=='undefined'&&N)||(typeof INC!=='undefined'&&INC&&INC.S3)||(typeof PJ113!=='undefined'&&PJ113.on)||A705.on||pjEcran113()){n=0;return}
 const k=S.evq[0]+'|'+S.evq.length+'|'+(S.ns||0);if(k===vu)return;if(++n<3)return;n=0;vu=k;modal();if(!m.hidden){window.MOD705=(window.MOD705||0)+1}}catch(e){}},700)}
