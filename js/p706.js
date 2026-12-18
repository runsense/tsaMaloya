// ===== p706 (v697) : de nouvelles batailles d'escouades, les épopées remises dans l'ordre des dates, et le décor des marches =====
// Demande de l'auteur (17/12) : « petits jeux par épopée », « batailles d'escouades », « rejouer et corriger ».
// 1. Cinq batailles d'escouades de plus, et un combat naval :
//    · La Bourdonnais : Mahé dégagée (1741) ✅ ;
//    · l'époque de l'île Bonaparte : la Caroline et les vaisseaux des Indes (31 mai 1809, combat naval) ✅, et la chute de l'île de France
//      (décembre 1810) ✅ ;
//    · l'histoire effacée : la nuit de Fort-Dauphin (27 août 1674) ✅, d'où viennent des premiers habitants de Bourbon ;
//    · les contes : Ti Jean et l'armée du roi 🎮 ;
//    · les rois marrons : Laverdure peut tenir l'îlette avec tous les camps (décembre 1752), et Baal reçoit une mission d'espion 🎮.
//    Chaque chapitre dit ce qui est vrai (✅), ce que dit la tradition (🗣), ce qui n'est pas sûr (❓) et ce qui est du jeu (🎮).
// 2. Deux chapitres n'étaient pas à leur date : le combat contre Peyton (6 juillet 1746) était rangé avant 1738, et le message de
//    Sainte-Suzanne (7 juillet 1810) avant le raid de septembre 1809. Ils reprennent leur place.
// 3. En insérant des chapitres (v679), le décor des marches était resté rangé par numéro : la marche vers le Léopard n'avait plus son
//    port, le maquis des Hauts se retrouvait en ville, la nuit de Grand-mère Kal en plein jour… Le décor suit maintenant le chapitre
//    par son titre.
// 5. Avant un duel, 43 combattants sur 68 n'avaient pas de portrait à l'écran « VS » (un disque noir) : ils l'ont tous.
// 4. « ✕ Quitter » et Échap ne faisaient plus rien dans une bataille d'escouades ni dans le combat naval : ils marchent de nouveau.

// l'ordre d'avant, pour que le carnet « Mémoire de Bourbon » (p669, rangé par numéro de chapitre) retrouve ses fiches
const AV706={};try{['bourdonnais','corsaires','archives','contes'].forEach(k=>{if(EPC291[k])AV706[k]=EPC291[k].ch.map(c=>c.t)})}catch(e){}
// ---------- changer l'ordre des chapitres d'une épopée sans décaler ce qui est rangé par numéro ----------
// (les marches PAS327, leurs voix SC581, les conséquences CONS666 ; le décor DEC336 et la rue VILLE335 sont refaits plus bas, par titre)
function refaire706(k,fn){const E=EPC291[k];if(!E||!E.ch)return;const old=E.ch.slice();let nv;try{nv=fn(old.slice())}catch(e){console.warn('p706',k,e);return}if(!nv||nv.length<old.length)return;
 const m=n=>{const j=nv.indexOf(old[n]);return j<0?n:j};
 try{const D=typeof PAS327!=='undefined'&&PAS327[k];if(D&&D.c){const c2={};Object.keys(D.c).forEach(q=>{c2[+q<0?q:m(+q)]=D.c[q]});D.c=c2}}catch(e){console.warn('p706 pas',e)}
 try{if(typeof SC581!=='undefined'){const pre='epc327_'+k+'_',L=Object.keys(SC581).filter(q=>q.startsWith(pre)).map(q=>[+q.slice(pre.length),SC581[q],q]);L.forEach(x=>delete SC581[x[2]]);L.forEach(([n,v])=>{SC581[pre+(n<0?n:m(n))]=v})}}catch(e){console.warn('p706 sc',e)}
 try{if(typeof CONS666!=='undefined'){const L=Object.keys(CONS666).filter(q=>q.split(':')[0]===k).map(q=>[+q.split(':')[1],CONS666[q],q]);L.forEach(x=>delete CONS666[x[2]]);L.forEach(([n,v])=>{CONS666[k+':'+m(n)]=v})}}catch(e){console.warn('p706 cons',e)}
 E.ch.length=0;nv.forEach(c=>E.ch.push(c))}
// poser un chapitre (nouveau ou déjà là) juste après un autre, ou juste avant
function poser706(k,ch,ou,titre){refaire706(k,L=>{if(typeof ch==='string'){const c=L.find(x=>x.t===ch);if(!c)return L;ch=c;L.splice(L.indexOf(c),1)}else if(L.some(x=>x.t===ch.t))return L;
  let i=L.findIndex(x=>x.t===titre);if(i<0)i=L.length-1;L.splice(ou==='avant'?i:i+1,0,ch);return L})}

// ---------- les batailles d'escouades ----------
try{if(typeof BSCEN!=='undefined'&&typeof N666==='function')Object.assign(BSCEN,{
 mahe1741:{cote:'c',carte:'hab',def:0,nuit:false,an666:1741,objN:'les retranchements',n:'Mahé dégagée, 1741',
  t:'Le comptoir français de Mahé, sur la côte de Malabar, est assiégé. La Bourdonnais arrive des îles avec une escadre et met ses hommes à terre : soldats de la Compagnie et marins. Enlevez les retranchements qui ferment le comptoir. 🎮',
  moi:()=>[{type:'soldat',cote:'c',nom:'Soldats de la Compagnie',gens:N666(8)},{type:'soldat',cote:'c',nom:'Soldats de la Compagnie',gens:N666(8)},{type:'fusil',cote:'c',nom:'Marins de l’escadre',gens:N666(8)},{type:'fusil',cote:'c',nom:'Marins de l’escadre',gens:N666(6)}],
  eux:()=>[{type:'sagaie',cote:'m',nom:'Guerriers naïrs',gens:N666(8)},{type:'coutelas',cote:'m',nom:'Guerriers naïrs',gens:N666(8)},{type:'fusil',cote:'m',nom:'Fusiliers du prince',gens:N666(6)}],
  finG:'Les retranchements sont enlevés : Mahé respire. ✅ En 1741, La Bourdonnais dégage le comptoir français de Mahé. Le détail de ce combat est 🎮.',
  finP:'Les hommes refluent vers les chaloupes. ✅ Dans l’histoire, La Bourdonnais dégage bien Mahé en 1741.'},
 idf1810:{cote:'c',carte:'hab',def:1,nuit:false,an666:1810,objN:'la route de Port-Louis',n:'Devant Port-Louis, décembre 1810',
  t:'Après Grand Port, les Anglais reviennent en force : une grande flotte met ses régiments à terre au nord de l’île de France, et ils marchent sur Port-Louis. Le capitaine général Decaen a peu de troupes de ligne, des marins, des canonniers et la garde nationale. Tenez la route. 🎮',
  moi:()=>[{type:'soldat',cote:'c',nom:'Troupes de ligne',gens:N666(8)},{type:'fusil',cote:'c',nom:'Marins des frégates',gens:N666(8)},{type:'fusil',cote:'c',nom:'Garde nationale',gens:N666(8)},{type:'fusil',cote:'c',nom:'Canonniers des batteries',gens:N666(6)}],
  eux:()=>[{type:'soldat',cote:'c',nom:'Régiments anglais',gens:N666(8)},{type:'soldat',cote:'c',nom:'Régiments anglais',gens:N666(8)},{type:'soldat',cote:'c',nom:'Cipayes',gens:N666(7)},{type:'fusil',cote:'c',nom:'Marins anglais',gens:N666(5)}],
  finG:'La route tient jusqu’au soir. 🎮 ✅ Dans l’histoire, Decaen, très inférieur en nombre, capitule le 3 décembre 1810 : l’île de France devient Mauritius et reste anglaise.',
  finP:'Les lignes cèdent. ✅ Comme dans l’histoire : Decaen capitule le 3 décembre 1810. L’île de France devient Mauritius ; Bourbon, elle, est rendue à la France par le traité de 1814.'},
 fortdauphin1674:{cote:'c',carte:'hab',def:1,nuit:true,an666:1674,objN:'la porte du fort',n:'Fort-Dauphin, 27 août 1674',
  t:'Fort-Dauphin, l’établissement français du sud de Madagascar. Après trente ans de guerres, les Antanosy attaquent un soir d’août. Ceux qui restent tiennent la porte du fort, le temps de gagner le navire. 🎮',
  moi:()=>[{type:'soldat',cote:'c',nom:'Soldats du fort',gens:N666(7)},{type:'fusil',cote:'c',nom:'Colons armés',gens:N666(7)},{type:'fusil',cote:'c',nom:'Matelots du Blanc-Pignon',gens:N666(6)}],
  eux:()=>[{type:'sagaie',cote:'m',nom:'Guerriers antanosy',gens:N666(8)},{type:'sagaie',cote:'m',nom:'Guerriers antanosy',gens:N666(7)},{type:'coutelas',cote:'m',nom:'Guerriers antanosy',gens:N666(7)},{type:'fusil',cote:'m',nom:'Fusils de traite',gens:N666(3)}],
  finG:'La porte tient jusqu’à la marée. ✅ Dans l’histoire, les survivants abandonnent Fort-Dauphin et gagnent Bourbon sur le Blanc-Pignon. Ce combat est 🎮.',
  finP:'La porte cède. ✅ Le soir du 27 août 1674, une grande partie de la colonie est tuée ; les survivants gagnent Bourbon sur le Blanc-Pignon.'},
 armee365:{cote:'m',carte:'camp',def:1,an666:1700,objN:'la case de Ti Jean',n:'Ti Jean et l’armée du roi',
  t:'Le roi n’a pas digéré le vol de son cheval : il envoie ses soldats prendre Ti Jean dans les Hauts. Ti Jean n’a pas d’armée. Il a les bergers, les coupeurs de bois, les chiens du quartier, et Grand-mère Kal, qui lui doit un service. 🎮',
  moi:()=>[{type:'sagaie',cote:'m',nom:'Les bergers',gens:N666(7)},{type:'coutelas',cote:'m',nom:'Les coupeurs de bois',gens:N666(7)},{type:'chiens',cote:'m',nom:'Les chiens du quartier',gens:N666(5)},{type:'mystique',cote:'m',nom:'Grand-mère Kal et ses oiseaux',gens:N666(3)}],
  eux:()=>[{type:'soldat',cote:'c',nom:'Soldats du roi',gens:N666(8)},{type:'soldat',cote:'c',nom:'Soldats du roi',gens:N666(8)},{type:'fusil',cote:'c',nom:'Gardes du palais',gens:N666(6)}],
  finG:'Les soldats redescendent sans leurs chapeaux. 🎮 Récit inventé à la manière des contes de Ti Jean, où le petit malin l’emporte sur le puissant.',
  finP:'Les soldats prennent la case, mais Ti Jean n’y est déjà plus. 🎮 Récit inventé à la manière des contes de Ti Jean.'},
 ilette1752:{cote:'m',carte:'camp',def:1,an666:1752,objN:'l’îlette',n:'L’îlette, décembre 1752',
  t:'Le détachement de Mussard monte vers les camps de l’îlette. Laverdure, Sarlave et Sarcemate ont rassemblé les trois camps : tenez l’îlette, le temps que les enfants passent la ravine.',
  finG:'Le détachement recule jusqu’à la ravine. 🎮 Dans votre partie, l’îlette a tenu. ✅ Les archives disent que Laverdure et Sarcemate sont tués en décembre 1752, à la prise des camps.',
  finP:'L’îlette est prise. ✅ Comme le disent les archives : Laverdure et Sarcemate sont tués en décembre 1752.'}})}catch(e){console.warn('p706 bscen',e)}

// ---------- le combat naval de la Caroline ----------
try{if(typeof NAVC679!=='undefined')NAVC679.caroline1809={nav677:{nat:'anglais',type:'marchand',n:'L’Europe et le Streatham, vaisseaux de la Compagnie anglaise',moi:'La Caroline, frégate du capitaine Féretier',pav:'#1c3a8a',coque:12},mode:'corsaire'}}catch(e){console.warn('p706 nav',e)}

// ---------- la mission d'espion de Baal ----------
try{if(typeof ESP279!=='undefined'&&ESP279.M&&ESP279.M.plan)ESP279.M.traitre1732=Object.assign({},ESP279.M.plan,{n:'Le sentier vendu',lieu:'Une habitation des Bas, 1732 · 🎮',her666:{n:'Un guetteur de Baal',mod:'jeune_pagne'},garde666:'milicien',objEn666:'Vous prenez le papier…',objFait666:'Le papier du sentier est à vous. Rejoignez la sortie.',
 t:'Un homme a vendu un sentier de Cilaos aux chasseurs, et le chef du détachement l’a fait dessiner sur un papier. Volez-le (✦) et sortez (X), avant que la colonne ne monte. 🗣 Baal vient de la tradition ; cette mission est 🎮.'})}catch(e){console.warn('p706 esp',e)}

// ---------- les chapitres ----------
try{
 // La Bourdonnais : Mahé à sa date, et le combat contre Peyton juste avant Madras
 poser706('bourdonnais',{t:'Mahé dégagée',an:'1741',jeu:['bt','mahe1741'],b:'La guerre couve en Inde. Le comptoir français de Mahé, sur la côte de Malabar, est assiégé. La Bourdonnais arme une escadre aux îles et part le dégager.',v:'✅ La Bourdonnais dégage Mahé en 1741. Le comptoir, fondé en 1721 avec l’accord du prince du pays, avait déjà été attaqué dans les années 1720. Le détail du combat joué ici est 🎮.'},'apres','Les tortues de Rodrigues');
 poser706('bourdonnais','Le combat contre Peyton','avant','La poudrière de Madras');
 // Corsaires et Anglais : 1800, mai 1809, septembre 1809, 7 juillet 1810, juillet 1810, août 1810, décembre 1810
 poser706('corsaires','Le message de Sainte-Suzanne','avant','La prise de Bourbon');
 poser706('corsaires',{t:'La Caroline et les vaisseaux des Indes',an:'31 mai 1809',jeu:['nav','caroline1809'],b:'Dans le golfe du Bengale, la frégate la Caroline, du capitaine Féretier, aperçoit trois voiles : des vaisseaux de la Compagnie anglaise des Indes, chargés pour l’Angleterre.',v:'✅ Le 31 mai 1809, la Caroline prend le Streatham et l’Europe ; le Lord Keith s’échappe. Féretier ramène ses prises à Saint-Paul : c’est pour les reprendre que les Anglais attaquent la baie le 21 septembre 1809.'},'avant','Le raid sur Saint-Paul');
 poser706('corsaires',{t:'La chute de l’île de France',an:'décembre 1810',jeu:['bt','idf1810'],b:'Bourbon est prise depuis juillet. Reste l’île de France, la base des frégates et des corsaires. Fin novembre, une grande flotte anglaise met ses troupes à terre au nord de l’île.',v:'✅ Le capitaine général Decaen capitule le 3 décembre 1810. L’île de France devient Mauritius et reste anglaise ; Bourbon est rendue à la France par le traité de 1814. Le combat joué ici est 🎮.'},'apres','Grand Port');
 // l'histoire effacée : d'où venaient des premiers habitants
 poser706('archives',{t:'La nuit de Fort-Dauphin',an:'27 août 1674',jeu:['bt','fortdauphin1674'],b:'Dans les papiers du coffre, Clémence lit d’où venaient plusieurs des premiers habitants : de Fort-Dauphin, l’établissement français du sud de Madagascar. Après trente ans de guerres, les Antanosy l’attaquent un soir d’août.',v:'✅ Le soir du 27 août 1674, les Antanosy attaquent Fort-Dauphin ; les récits comptent de 74 à plus de cent morts. Les survivants abandonnent l’établissement et gagnent Bourbon sur le Blanc-Pignon. Le combat joué ici est 🎮.'},'apres','Le premier peuplement');
 // les contes
 poser706('contes',{t:'Ti Jean et l’armée du roi',an:'temps des contes',jeu:['bt','armee365'],b:'Le roi n’a pas digéré le vol de son cheval. Il envoie ses soldats dans les Hauts.',v:'🎮 Récit inventé pour le jeu. 🗣 Dans les contes créoles, Ti Jean l’emporte par la ruse sur le roi comme sur Grand Diab.'},'apres','Ti Jean chez le roi')
}catch(e){console.warn('p706 ch',e)}

// ---------- les rois marrons ----------
try{const opt=(k,an,o)=>{const E=EPO284[k];const c=E&&E.ch.find(c=>c[0]===an);if(c&&!c[3].some(x=>x[0]===o[0]))c[3].push(o)};
 opt('laverdure',1752,['Tenir l’îlette, tous les camps ensemble (escouades)','roi',{coh:2,traque:2},'bt:ilette1752']);
 opt('baal',1732,['Reprendre de nuit le papier du sentier, chez les chasseurs (espion)','loi',{traque:-3},'esp:traitre1732'])}catch(e){console.warn('p706 rois',e)}

// ---------- le décor des marches suit le chapitre par son titre ----------
// (DEC336 : la côte, le port, les caféiers, la nuit ; VILLE335 : la marche se fait dans une rue)
try{const idx=(k,t)=>{const E=EPC291[k];return E?E.ch.findIndex(c=>c.t===t):-1};
 const D={bourdonnais:{'La Vierge du Cap':['cote'],'Le gouverneur arrive':['cote','port']},corsaires:{'La course':['cote','port']},
  traite:{'La traite illégale':['cote','nuit'],'Ce qui aurait pu être : 1796':['cote','port']},
  compagnie:{'Le café de Moka':['cafe'],'La fortune du café':['cafe'],'Les comptoirs de l’Inde':['cote','port']},
  maquis:{'Le Léopard':['cote','port']},
  contes:{'Grand-mère Kal, la nuit':['nuit'],'L’âme de Madame Desbassyns':['nuit'],'Sitarane, au cimetière de Saint-Pierre':['nuit']}};
 if(typeof DEC336!=='undefined')Object.keys(D).forEach(k=>{const o=DEC336[k]||{},n={};Object.keys(o).forEach(q=>{if(+q<0)n[q]=o[q]});Object.keys(D[k]).forEach(t=>{const i=idx(k,t);if(i>=0)n[i]=D[k][t]});
  if(Object.getOwnPropertyDescriptor(DEC336,k)&&!Object.getOwnPropertyDescriptor(DEC336,k).writable)Object.defineProperty(DEC336,k,{enumerable:false,configurable:true,value:n});else DEC336[k]=n});
 const V={bourdonnais:['La Vierge du Cap','Le gouverneur arrive','Saint-Denis, capitale'],traite:['Ce qui aurait pu être : 1796','Sarda Garriga'],
  archives:['Le premier peuplement','Sauver les registres','Les Anglais et les caisses'],aurore:['Le fantôme de Payen','La liberté de 1796'],
  compagnie:['Les comptoirs de l’Inde'],corsaires:['La course'],maquis:['Le Léopard'],crypto334:['Le papier dans la foule','Apprendre à lire','Le trésor qui rachète']};
 if(typeof VILLE335!=='undefined')Object.keys(V).forEach(k=>{VILLE335[k]=V[k].map(t=>idx(k,t)).filter(i=>i>=0)})}catch(e){console.warn('p706 decor',e)}

// ---------- « ✕ Quitter » et Échap marchent dans les batailles d'escouades et dans le combat naval ----------
// Trouvé en rejouant : depuis le bouton Quitter commun (p629, v605), le bouton ne faisait plus rien dans une bataille d'escouades (son
// vrai bouton attend un appui « pointerdown », le relais lui envoyait un « click », et la barre du haut est redessinée toutes les
// 0,4 s) ni dans le combat naval en temps réel (qui n'avait aucune sortie : ni bouton, ni Échap). On ne pouvait qu'aller au bout.
//  · bataille d'escouades : Quitter ordonne la retraite (comme l'ancien bouton) ; sur l'écran de fin, il ferme ;
//  · combat naval d'un chapitre : Quitter rompt le combat (le défi est perdu) ; en partie, il rend le combat par tours, où l'on choisit.
function quitter706(){try{
 if(typeof NAV603!=='undefined'&&NAV603.on){if(typeof NAV677!=='undefined'&&NAV677.on){try{NAV603.quitter()}catch(e){}try{window.__jeu.navFin('fuite')}catch(e){console.warn('p706 nav',e)}}
  else{const t=document.getElementById('nv603tour');if(t)t.click();else try{NAV603.quitter()}catch(e){}}return true}
 if(typeof BT!=='undefined'&&BT&&document.getElementById('bt')){const a=document.querySelector('#btAide button');if(a){a.click();return true}
  if(!BT.fin)btFin(false,'Vous ordonnez la retraite.');else{const b=document.querySelector('#btFin button');if(b)b.click();else btFermer()}return true}
 }catch(e){console.warn('p706 quitter',e)}return false}
addEventListener('click',e=>{try{const t=e.target;if(t&&t.id==='q629'&&quitter706()){e.stopImmediatePropagation();e.preventDefault()}}catch(x){}},true);
addEventListener('keydown',e=>{try{if(e.key==='Escape'&&!e.repeat&&quitter706()){e.stopImmediatePropagation();e.preventDefault()}}catch(x){}},true);

// ---------- l'écran « VS » montre le portrait de tous les combattants ----------
// Trouvé en rejouant : avant un duel, Sarda Garriga n'avait qu'un disque noir. L'écran « VS » (p662) ne cherchait un portrait que pour
// les 25 combattants de la première liste (MOD619) ; les 43 autres — Laverdure, Mafate, Anchaing, Bonaparte, La Buse, Misson, les
// champions… — ont pourtant leur portrait peint (p635) ou leur modèle. La liste est complétée d'après le modèle de chacun.
function portraits706(){try{if(typeof MOD619==='undefined'||typeof DUE==='undefined'||typeof modele619!=='function')return;for(const k in DUE.F){if(!MOD619[k]){const m=modele619(k);if(m)MOD619[k]=m}}}catch(e){}}
portraits706();
{const d0=window.ouvrirDuel;if(typeof d0==='function'){window.ouvrirDuel=ouvrirDuel=function(){portraits706();return d0.apply(this,arguments)}}}

// Les combattants sans portrait peint (Baal, Fatie, la dame) prennent un portrait tiré de leur modèle 3D : le cadrage visait la poitrine
// quand un os du modèle (une arme, un pan de tissu) faussait sa hauteur. Il se règle maintenant sur la tête et le bassin.
try{if(typeof suite619==='function'&&typeof POR619!=='undefined'&&typeof FILE619!=='undefined'){suite619=function(){if(occ619||!FILE619.length)return;occ619=1;const k=FILE619.shift(),n=modele619(k),fin=u=>{POR619[k].url=u;POR619[k].cb.forEach(f=>{try{f(u)}catch(e){}});occ619=0;setTimeout(suite619,30)};
 if(!n||typeof p3Charge!=='function'){fin('');return}try{p3Charge(n)}catch(e){}let essais=0;
 const go=()=>{if(!P3.buf[n]){if(P3.ok[n]===0||essais++>80){fin('');return}setTimeout(go,250);return}
  p3Instance(n).then(I=>{try{if(!R619){R619=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R619.setSize(160,200);R619.setClearColor(0,0)}
   const S=new THREE.Scene();S.add(new THREE.AmbientLight(0xffffff,.7));const d=new THREE.DirectionalLight(0xfff2dc,.9);d.position.set(1.5,2.5,3);S.add(d);const o=I.g.scene;S.add(o);
   try{if(k==='desb371'&&window.IMG646&&IMG646.complete){const T=new THREE.Texture(IMG646);T.needsUpdate=true;T.flipY=false;T.encoding=THREE.sRGBEncoding;o.traverse(q=>{if(q.isSkinnedMesh&&q.material&&!Array.isArray(q.material)&&q.material.map&&q.material.map.image&&q.material.map.image.width>=1024){const c=q.material.clone();T.wrapS=c.map.wrapS;T.wrapT=c.map.wrapT;c.map=T;q.material=c}})}}catch(e){}
   try{const cl=(I.g.animations||[]).find(a=>/repos_debout|repos/.test(a.name))||(I.g.animations||[]).find(a=>/garde/.test(a.name));if(cl&&I.mx){I.mx.clipAction(cl).play();I.mx.update(.5)}}catch(e){}
   o.updateMatrixWorld(true);let hd=null,hp=null,mx=-1e9,mn=1e9;const v=new THREE.Vector3();o.traverse(c=>{if(c.isBone){c.getWorldPosition(v);mx=Math.max(mx,v.y);mn=Math.min(mn,v.y);if(!hd&&/(^|[^a-z])head$/i.test(c.name))hd=v.clone();if(!hp&&/(^|[^a-z])hips$/i.test(c.name))hp=v.clone()}});
   const C=new THREE.PerspectiveCamera(30,160/200,.05,50);
   if(hd&&hp&&hd.y-hp.y>.05){const t=Math.max(.5,hd.y-hp.y),cy=hd.y+t*.06;C.position.set(hd.x+t*.3,cy+t*.08,hd.z+t*1.95);C.lookAt(hd.x,cy,hd.z)}
   else{const H=isFinite(mx-mn)&&mx-mn>.3?mx-mn:1.7;const cy=hd?hd.y-H*.1:mn+H*.78,cx=hd?hd.x:0,cz=hd?hd.z:0;C.position.set(cx+H*.12,cy+H*.03,cz+H*.62);C.lookAt(cx,cy,cz)}
   R619.render(S,C);const u=R619.domElement.toDataURL('image/png');o.traverse(c=>{if(c.geometry)c.geometry.dispose()});fin(u)}catch(e){fin('')}}).catch(()=>fin(''))};go()}}}catch(e){console.warn('p706 portrait',e)}

// Quitter pendant le déploiement : la carte « Déploiement » restait posée sur l'écran de fin. Et une bataille de chapitre n'a ni grenier
// ni camp à piller : ses lignes de conséquences de partie (« le grenier est pillé », « traque en hausse »…) ne s'affichent plus.
try{const f0=btFin;btFin=function(){const epo=typeof BT666!=='undefined'&&BT666&&BT666.tmp;try{const d=document.getElementById('dep443');if(d)d.remove();if(BT)BT.dep=0}catch(e){}const r=f0.apply(this,arguments);
 try{if(epo&&BT&&BT.el){const bx=BT.el.querySelector('#btFin .bx');if(bx)[...bx.querySelectorAll('p')].forEach(p=>{if(!p.classList.contains('fin666')&&/grenier est pillé|camp est pillé|traque en hausse|l’ordre de l’habitation tient|cohésion \+5|vivres du grenier/.test(p.textContent))p.remove()})}}catch(e){}return r}}catch(e){console.warn('p706 fin',e)}

// ---------- le carnet « Mémoire de Bourbon » suit les chapitres déplacés (une seule fois) ----------
try{if(!localStorage.getItem('mem706')){const M=JSON.parse(localStorage.getItem('memoire669')||'{}')||{},M2={};let n=0;
 Object.keys(M).forEach(q=>{const m=/^epc:([^:]+):(\d+)$/.exec(q);let q2=q;if(m&&AV706[m[1]]){const t=AV706[m[1]][+m[2]],j=t==null?-1:EPC291[m[1]].ch.findIndex(c=>c.t===t);if(j>=0&&j!==+m[2]){q2='epc:'+m[1]+':'+j;n++}}if(!M2[q2]||q2===q)M2[q2]=M[q]});
 if(n)localStorage.setItem('memoire669',JSON.stringify(M2));localStorage.setItem('mem706','1')}}catch(e){}

// (c.js : « des bêtes chassées des hauteurs » — l'accord était au masculin ; le fragment anglais correspondant)
try{if(window.FRAG363)FRAG363.push(["chassées des hauteurs ravagées se montrent vers","driven from the ravaged heights appear near"])}catch(e){}
// ---------- en anglais ----------
try{Object.assign(window.TR363=window.TR363||{},{
 'Mahé dégagée':'Mahé relieved','Mahé dégagée, 1741':'Mahé relieved, 1741','les retranchements':'the entrenchments','Guerriers naïrs':'Nair warriors','Fusiliers du prince':'The prince’s musketeers',
 'La guerre couve en Inde. Le comptoir français de Mahé, sur la côte de Malabar, est assiégé. La Bourdonnais arme une escadre aux îles et part le dégager.':'War is brewing in India. The French trading post of Mahé, on the Malabar Coast, is under siege. La Bourdonnais fits out a squadron in the islands and sails to relieve it.',
 '✅ La Bourdonnais dégage Mahé en 1741. Le comptoir, fondé en 1721 avec l’accord du prince du pays, avait déjà été attaqué dans les années 1720. Le détail du combat joué ici est 🎮.':'✅ La Bourdonnais relieved Mahé in 1741. The post, founded in 1721 with the consent of the local prince, had already been attacked in the 1720s. The detail of the fight played here is 🎮.',
 'Le comptoir français de Mahé, sur la côte de Malabar, est assiégé. La Bourdonnais arrive des îles avec une escadre et met ses hommes à terre : soldats de la Compagnie et marins. Enlevez les retranchements qui ferment le comptoir. 🎮':'The French trading post of Mahé, on the Malabar Coast, is under siege. La Bourdonnais arrives from the islands with a squadron and lands his men: Company soldiers and sailors. Carry the entrenchments that shut in the post. 🎮',
 'Les retranchements sont enlevés : Mahé respire. ✅ En 1741, La Bourdonnais dégage le comptoir français de Mahé. Le détail de ce combat est 🎮.':'The entrenchments are carried: Mahé can breathe. ✅ In 1741, La Bourdonnais relieved the French post of Mahé. The detail of this fight is 🎮.',
 'Les hommes refluent vers les chaloupes. ✅ Dans l’histoire, La Bourdonnais dégage bien Mahé en 1741.':'The men fall back to the boats. ✅ In history, La Bourdonnais did relieve Mahé in 1741.',
 'La Caroline et les vaisseaux des Indes':'The Caroline and the Indiamen','L’Europe et le Streatham, vaisseaux de la Compagnie anglaise':'The Europe and the Streatham, English Company ships','La Caroline, frégate du capitaine Féretier':'The Caroline, Captain Féretier’s frigate',
 'Dans le golfe du Bengale, la frégate la Caroline, du capitaine Féretier, aperçoit trois voiles : des vaisseaux de la Compagnie anglaise des Indes, chargés pour l’Angleterre.':'In the Bay of Bengal, the frigate Caroline, under Captain Féretier, sights three sails: ships of the English East India Company, laden for England.',
 '✅ Le 31 mai 1809, la Caroline prend le Streatham et l’Europe ; le Lord Keith s’échappe. Féretier ramène ses prises à Saint-Paul : c’est pour les reprendre que les Anglais attaquent la baie le 21 septembre 1809.':'✅ On 31 May 1809, the Caroline took the Streatham and the Europe; the Lord Keith escaped. Féretier brought his prizes to Saint-Paul: it was to retake them that the English attacked the bay on 21 September 1809.',
 'La chute de l’île de France':'The fall of Isle de France','Devant Port-Louis, décembre 1810':'Before Port-Louis, December 1810','la route de Port-Louis':'the road to Port-Louis','Troupes de ligne':'Line troops','Marins des frégates':'Frigate sailors','Garde nationale':'National guard','Canonniers des batteries':'Battery gunners','Régiments anglais':'English regiments','Cipayes':'Sepoys','Marins anglais':'English sailors',
 'Bourbon est prise depuis juillet. Reste l’île de France, la base des frégates et des corsaires. Fin novembre, une grande flotte anglaise met ses troupes à terre au nord de l’île.':'Bourbon has been taken since July. There remains Isle de France, the base of the frigates and privateers. At the end of November, a large English fleet lands its troops in the north of the island.',
 '✅ Le capitaine général Decaen capitule le 3 décembre 1810. L’île de France devient Mauritius et reste anglaise ; Bourbon est rendue à la France par le traité de 1814. Le combat joué ici est 🎮.':'✅ Captain-General Decaen capitulated on 3 December 1810. Isle de France became Mauritius and stayed English; Bourbon was returned to France by the treaty of 1814. The fight played here is 🎮.',
 'Après Grand Port, les Anglais reviennent en force : une grande flotte met ses régiments à terre au nord de l’île de France, et ils marchent sur Port-Louis. Le capitaine général Decaen a peu de troupes de ligne, des marins, des canonniers et la garde nationale. Tenez la route. 🎮':'After Grand Port, the English come back in force: a large fleet lands its regiments in the north of Isle de France, and they march on Port-Louis. Captain-General Decaen has few line troops, some sailors, gunners and the national guard. Hold the road. 🎮',
 'La route tient jusqu’au soir. 🎮 ✅ Dans l’histoire, Decaen, très inférieur en nombre, capitule le 3 décembre 1810 : l’île de France devient Mauritius et reste anglaise.':'The road holds until evening. 🎮 ✅ In history, Decaen, heavily outnumbered, capitulated on 3 December 1810: Isle de France became Mauritius and stayed English.',
 'Les lignes cèdent. ✅ Comme dans l’histoire : Decaen capitule le 3 décembre 1810. L’île de France devient Mauritius ; Bourbon, elle, est rendue à la France par le traité de 1814.':'The lines give way. ✅ As in history: Decaen capitulated on 3 December 1810. Isle de France became Mauritius; Bourbon was returned to France by the treaty of 1814.',
 'La nuit de Fort-Dauphin':'The night of Fort-Dauphin','Fort-Dauphin, 27 août 1674':'Fort-Dauphin, 27 August 1674','la porte du fort':'the fort gate','Soldats du fort':'Fort soldiers','Colons armés':'Armed settlers','Matelots du Blanc-Pignon':'Sailors of the Blanc-Pignon','Guerriers antanosy':'Antanosy warriors','Fusils de traite':'Trade muskets',
 'Dans les papiers du coffre, Clémence lit d’où venaient plusieurs des premiers habitants : de Fort-Dauphin, l’établissement français du sud de Madagascar. Après trente ans de guerres, les Antanosy l’attaquent un soir d’août.':'In the papers from the chest, Clémence reads where several of the first inhabitants came from: Fort-Dauphin, the French settlement in the south of Madagascar. After thirty years of wars, the Antanosy attacked it one August evening.',
 '✅ Le soir du 27 août 1674, les Antanosy attaquent Fort-Dauphin ; les récits comptent de 74 à plus de cent morts. Les survivants abandonnent l’établissement et gagnent Bourbon sur le Blanc-Pignon. Le combat joué ici est 🎮.':'✅ On the evening of 27 August 1674, the Antanosy attacked Fort-Dauphin; accounts give from 74 to more than a hundred dead. The survivors abandoned the settlement and reached Bourbon aboard the Blanc-Pignon. The fight played here is 🎮.',
 'Fort-Dauphin, l’établissement français du sud de Madagascar. Après trente ans de guerres, les Antanosy attaquent un soir d’août. Ceux qui restent tiennent la porte du fort, le temps de gagner le navire. 🎮':'Fort-Dauphin, the French settlement in the south of Madagascar. After thirty years of wars, the Antanosy attack one August evening. Those who remain hold the fort gate, long enough to reach the ship. 🎮',
 'La porte tient jusqu’à la marée. ✅ Dans l’histoire, les survivants abandonnent Fort-Dauphin et gagnent Bourbon sur le Blanc-Pignon. Ce combat est 🎮.':'The gate holds until the tide. ✅ In history, the survivors abandoned Fort-Dauphin and reached Bourbon aboard the Blanc-Pignon. This fight is 🎮.',
 'La porte cède. ✅ Le soir du 27 août 1674, une grande partie de la colonie est tuée ; les survivants gagnent Bourbon sur le Blanc-Pignon.':'The gate gives way. ✅ On the evening of 27 August 1674, a large part of the colony was killed; the survivors reached Bourbon aboard the Blanc-Pignon.',
 'Ti Jean et l’armée du roi':'Ti Jean and the king’s army','la case de Ti Jean':'Ti Jean’s hut','Les bergers':'The herdsmen','Les coupeurs de bois':'The woodcutters','Les chiens du quartier':'The neighbourhood dogs','Grand-mère Kal et ses oiseaux':'Grand-mère Kal and her birds','Soldats du roi':'The king’s soldiers','Gardes du palais':'Palace guards',
 'Le roi n’a pas digéré le vol de son cheval. Il envoie ses soldats dans les Hauts.':'The king has not got over the theft of his horse. He sends his soldiers into the Heights.',
 '🎮 Récit inventé pour le jeu. 🗣 Dans les contes créoles, Ti Jean l’emporte par la ruse sur le roi comme sur Grand Diab.':'🎮 A story invented for the game. 🗣 In Creole tales, Ti Jean gets the better of the king, as of Grand Diab, by cunning.',
 'Le roi n’a pas digéré le vol de son cheval : il envoie ses soldats prendre Ti Jean dans les Hauts. Ti Jean n’a pas d’armée. Il a les bergers, les coupeurs de bois, les chiens du quartier, et Grand-mère Kal, qui lui doit un service. 🎮':'The king has not got over the theft of his horse: he sends his soldiers to seize Ti Jean in the Heights. Ti Jean has no army. He has the herdsmen, the woodcutters, the neighbourhood dogs, and Grand-mère Kal, who owes him a favour. 🎮',
 'Les soldats redescendent sans leurs chapeaux. 🎮 Récit inventé à la manière des contes de Ti Jean, où le petit malin l’emporte sur le puissant.':'The soldiers go back down without their hats. 🎮 A story invented in the manner of the Ti Jean tales, where the clever little one gets the better of the mighty.',
 'Les soldats prennent la case, mais Ti Jean n’y est déjà plus. 🎮 Récit inventé à la manière des contes de Ti Jean.':'The soldiers take the hut, but Ti Jean is already gone. 🎮 A story invented in the manner of the Ti Jean tales.',
 'L’îlette, décembre 1752':'The îlette, December 1752','l’îlette':'the îlette','Tenir l’îlette, tous les camps ensemble (escouades)':'Hold the îlette, all the camps together (squads)',
 'Le détachement de Mussard monte vers les camps de l’îlette. Laverdure, Sarlave et Sarcemate ont rassemblé les trois camps : tenez l’îlette, le temps que les enfants passent la ravine.':'Mussard’s detachment is climbing towards the camps of the îlette. Laverdure, Sarlave and Sarcemate have gathered the three camps: hold the îlette, long enough for the children to cross the ravine.',
 'Le sentier vendu':'The path that was sold','Un guetteur de Baal':'One of Baal’s lookouts','Vous prenez le papier…':'You take the paper…','Le papier du sentier est à vous. Rejoignez la sortie.':'The paper of the path is yours. Get to the way out.','Reprendre de nuit le papier du sentier, chez les chasseurs (espion)':'Take back the paper of the path by night, from the hunters (spy)',
 'Un homme a vendu un sentier de Cilaos aux chasseurs, et le chef du détachement l’a fait dessiner sur un papier. Volez-le (✦) et sortez (X), avant que la colonne ne monte. 🗣 Baal vient de la tradition ; cette mission est 🎮.':'A man has sold a path into Cilaos to the hunters, and the head of the detachment has had it drawn on a paper. Steal it (✦) and get out (X), before the column climbs. 🗣 Baal comes from tradition; this mission is 🎮.'})}catch(e){}
