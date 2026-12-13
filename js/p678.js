// ===== p678 : le combat naval rejoint les épopées ; la carte « comment jouer » n'arrive plus au milieu d'une chasse (12/12) =====
// 1. Question de l'auteur : « naval : rien toujours ? ». Le combat naval en temps réel (p603) ne servait à aucune épopée : on n'y
//    arrivait que par la mer des forbans. Maintenant, deux abordages d'épopée commencent en mer : on barre, on tire ses bordées, on
//    lance les grappins, et l'abordage suit (le même que celui du chapitre) :
//    · La course (corsaires, 1800) : la Confiance de Surcouf contre le Kent ✅ (pris à l'abordage le 7 octobre 1800 près de l'embouchure du Gange) ;
//    · Le négrier pris (utopie de Misson, vers 1700) 🎮.
//    Pour le Kent, le pavillon de la Confiance est bleu (✅ un corsaire français porte le pavillon national, pas le pavillon noir).
// 2. La carte « Vie · comment jouer » (p115) se posait 4 à 7 s après le début d'une partie, même si l'on venait d'ouvrir une chasse,
//    une incarnation ou une bataille : elle passait par-dessus. Elle attend maintenant que l'on soit revenu sur la carte.
const NAV677={on:0,cfg:null};
try{if(typeof ABO666!=='undefined'){
 ABO666.kent.nav677={nat:'anglais',n:'Le Kent, vaisseau de la Compagnie anglaise des Indes',pav:'#1c3a8a',moi:'La Confiance'};
 ABO666.misson.nav677={nat:'portugais',n:'Un navire négrier',pav:null,moi:'Le navire de Misson'}}}catch(e){}
function navEpo678(fin,opt){const J=window.__jeu,c=opt.nav677;let tmp=0;
 const rend=ok=>{NAV677.on=0;NAV677.cfg=null;try{if(sv)ABO666.naval=sv.naval;J.navFin=sv.navFin;if(S)S.voile=sv.voile}catch(e){}try{const d=document.getElementById('nav');if(d)d.hidden=true}catch(e){}try{N=null}catch(e){}if(tmp)S=null;try{fin&&fin(!!ok)}catch(e){console.warn('p678',e)}};
 if(!S){tmp=1;S={bac:1,year:1750,pp:[],myst:12,vivres:60,traque:20,coh:80,fu:2,gens:30,fin:0,jour:[],voieC:false,camps:[],res:{bois:0},dec:{},out:{},sv:{},evq:[],done:{},rel:{}}}
 var sv={naval:ABO666.naval,navFin:J.navFin,voile:S.voile};NAV677.on=1;NAV677.cfg=c;
 // l'abordage qui suit les grappins est celui du chapitre
 ABO666.naval=Object.assign({},opt,{nav677:null});S.voile={nat:c.nat,type:c.type||'negrier',cap:0};if(c.sir)S.sirN=1;
 J.navFin=k=>rend(k==='prise');
 try{J.navOuvrir();try{N.e.n=c.n;N.dist=2;if(c.coque){N.e.c=N.e.cM=c.coque}if(c.eq){N.e.q=N.e.qM=c.eq}}catch(e){}naval603()}catch(e){console.warn('p678 naval',e);rend(false);return}
 if(!NAV603.on){rend(false)}}
{const a0=abordage437;abordage437=function(fin,opt){if(!opt||!opt.nav677||NAV677.on||!window.__jeu||typeof naval603!=='function'||typeof NAV603==='undefined'||NAV603.on)return a0.apply(this,arguments);return navEpo678(fin,opt)}}
// les pavillons de l'époque : on remplace le pavillon noir du joueur (et celui de l'ennemi si l'époque le demande)
try{(window.NAVH629=window.NAVH629||[]).push(({P,E})=>{const c=NAV677.cfg;if(!c||typeof drap403!=='function')return;
 const swap=(O,y,coul)=>{if(!O||!O.o||!coul)return;const old=O.o.children.find(o=>Math.abs(o.position.y-y)<.01);const nv=drap403(coul);if(old){nv.position.copy(old.position);nv.scale.copy(old.scale);nv.rotation.copy(old.rotation);O.o.remove(old)}else{nv.position.set(0,y,0);nv.scale.setScalar(y===9?5:6)}O.o.add(nv)};
 swap(P,9,c.pav);swap(E,13,c.pavE)})}catch(e){}
// le nom de son navire dans le bandeau : p603 le lit dans NAV677.cfg.moi
// 2. la carte « comment jouer » attend qu'on soit revenu sur la carte
function occupe678(){try{return !!((typeof F!=='undefined'&&F)||(typeof INC!=='undefined'&&INC)||(typeof VP!=='undefined'&&VP)||(typeof BT!=='undefined'&&BT)||(typeof CINE!=='undefined'&&CINE)||(typeof DUEL_EN!=='undefined'&&DUEL_EN)||(typeof NAV603!=='undefined'&&NAV603.on)||document.getElementById('trn452')||document.getElementById('nav603'))}catch(e){return false}}
{const c0=comment115;comment115=function(){if(occupe678()){setTimeout(()=>{try{if(typeof S!=='undefined'&&S&&!S.fin)comment115()}catch(e){}},4000);return}return c0.apply(this,arguments)}}
try{Object.assign(window.TR363=window.TR363||{},{'Le Kent, vaisseau de la Compagnie anglaise des Indes':'The Kent, an English East India Company ship','Un navire négrier':'A slave ship','La Confiance':'The Confiance','Le navire de Misson':'Misson’s ship'})}catch(e){}
