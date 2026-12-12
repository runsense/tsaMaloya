// ===== p666 : raccorder les petits jeux à l'histoire (« prends exemple de cette IA et fais évoluer le jeu », 12/12) =====
// · L'abordage 3D a trois modes (p437) : captif (la révolte dans la cale, le moteur d'origine), pirate (on aborde un négrier de
//   l'extérieur : la cale à ouvrir, pas ses propres fers), corsaire (un navire marchand : ni fers ni cale). Il sert maintenant à
//   « La course » (✅ Surcouf prend le Kent le 7 octobre 1800), au « Négrier pris » de Misson, et à Ti-Paul ; le combat naval
//   contre un négrier passe en mode pirate (on commande le sloop, on n'est pas le captif).
// · L'espion des Hauts reçoit quatre missions de chapitre : le greffe (Clémence, 1806), l'alphabet (Nanon, 1736), la geôle
//   (Fatie, 1738) et le plan de la battue (Dimitile, 1758).
// · Les batailles d'escouades entrent dans les épopées : Madras (1746), La Redoute (1810), Dimitile (1758), l'île sans registre
//   (Ti-Paul, 1770), le Léopard (Félicité, 1942). Hors partie, elles se jouent sur une partie de passage, sans toucher à la sauvegarde.
// ---------- l'abordage ----------
const ABO666={
 kent:{mode:'corsaire',heros:'pirate1720',lieu:'Le Kent, navire de la Compagnie anglaise des Indes · près de l’embouchure du Gange, 7 octobre 1800 · ✅',
  msg0:'Les bordées n’ont rien fait. Surcouf voit que les défenseurs du Kent ont peu de sabres et de piques : on aborde ! Les marins vous font face, battez-vous.',
  msg2:'Le pont est à vous. Les officiers du Kent se regroupent à la poupe : battez-vous !',
  capQ:'Le Kent est pris.',cap:[['pl','Mener la prise à Port-Louis','La prise entre à Port-Louis, à l’île de France, en novembre. ✅ C’est ce que fit Surcouf : le Kent, abordé le 7 octobre 1800 près de l’embouchure du Gange, est conduit à l’île de France. Son capitaine, Robert Rivington, a été tué pendant l’abordage. Les chiffres des pertes et des passagers varient selon les sources.']]},
 misson:{mode:'pirate',heros:'pirate1720',lieu:'Un négrier pris par l’équipage de Misson, vers 1700 · 🎮',
  msg0:'Les grappins mordent. Vous sautez à bord du négrier avec l’équipage de Misson : les marins vous font face, battez-vous !',
  capQ:'Le négrier est à vous, et ceux de la cale sont libres.',cap:[['lib','Vers Libertalia : chacun aura sa voix au conseil','Ceux de la cale deviennent des leurs : chacun aura sa voix au conseil de l’équipage. ❓ Misson et Libertalia ne sont connus que par l’Histoire générale des pirates (1724-1728) ; la plupart des historiens les tiennent pour une fiction.'],['mad','Les déposer libres sur la côte de Madagascar','Les chaloupes touchent la côte à l’aube ; ils repartent vers leurs villages. 🎮 Récit inventé. ✅ La piraterie de l’océan Indien, elle, se mêlait souvent à la traite.']]},
 tipaul:{mode:'captif',lieu:'Un négrier mouillé de nuit dans l’archipel, 1750 · 🎮',
  msg0:'Ti-Paul, le mousse, a glissé une lime dans la cale. Les marins ont le dos tourné. Brisez vos fers !',
  capQ:'Le négrier est à vous.',cap:[['ile','Gagner les îles vides de l’archipel, de nuit','De nuit, les chaloupes touchent le sable d’une île sans maître. Ti-Paul montre les sources et les criques. 🎮 Uchronie : en réalité, les premiers à s’installer, en 1770, furent des colons, avec des esclaves.']]},
 naval:{mode:'pirate',lieu:'Le négrier pris à l’abordage · 🎮',msg0:'Les grappins mordent. Vous sautez à bord du négrier : les marins vous font face, battez-vous !'}};
// ---------- l'espion : les missions des chapitres ----------
try{if(typeof ESP279!=='undefined'&&ESP279.M){const E=ESP279.M;
 E.greffe1806={n:'Le coffre du greffe',lieu:'Saint-Paul, le greffe, 1806 · 🎮',fog:true,her666:{n:'Clémence',mod:'colone'},but:'doc',objEn666:'Vous prenez les papiers…',objFait666:'Les papiers de 1663 sont sous votre châle. Ressortez par la ruelle.',
  t:'Demain, le vieux coffre du greffe sera « allégé ». Cette nuit, Clémence y retourne : la salle des archives est fermée (la porte se crochète). Prenez les papiers de 1663 (✦) et ressortez par la ruelle (X). Les gens du gouverneur font la ronde.',
  map:["########################", "#h..bbbb....KKKK..bbbb.#", "#...bbbb....KKKK..bbbb.#", "#......................#", "#..KKKK...cccccc...KK..#", "#..KKKK...c....c...KK..#", "#.........c..O.c.......#", "#..bbb....ccDccc...bb..#", "#..bbb.................#", "#.......KKK....KKKK....#", "#..KK...KKK....KKKK..b.#", "#..KK................b.#", "#...bbbbb.....bbbb....X#", "########################"],g:[[[1, 3], [22, 3]], [[8, 8], [17, 8], [17, 3], [8, 3]], [[5, 11], [20, 11]]]};
 E.alphabet1736={n:'L’abécédaire de la sacristie',lieu:'Saint-Paul, 1736 · 🎮',fog:true,her666:{n:'Nanon',mod:'servante'},garde666:'homme_chemise',but:'doc',objEn666:'Vous prenez l’abécédaire…',objFait666:'L’abécédaire est sous votre tablier. Rentrez avant l’aube.',
  t:'Le prêtre ferme les yeux, mais le sacristain veille. L’abécédaire dort dans la sacristie, fermée (la porte se crochète). Prenez-le (✦) et rentrez avant l’aube (X).',
  map:["########################", "#h...bbbb.......bbbb...#", "#....bbbb..KKKK.bbbb...#", "#..........KKKK........#", "#..cccccc..KKKK...KKK..#", "#..c..O.c.........KKK..#", "#..c....c..............#", "#..cccDcc....bbbb......#", "#............bbbb..KK..#", "#..KKK.............KK..#", "#..KKK....KKKKK........#", "#.........KKKKK....bb..#", "#..bbbb............bb.X#", "########################"],g:[[[2, 8], [11, 8]], [[9, 3], [9, 9]], [[16, 5], [16, 11]]]};
 if(E.geole)E.geole1738=Object.assign({},E.geole,{n:'Le messager de Fatie',lieu:'Une habitation des Bas, 1738 · 🎮',but:'libre1',
  t:'Le messager de Fatie a été pris avec le message. On l’a enfermé dans la geôle de l’habitation : demain, on le fera parler. Crochetez la porte, délivrez-le (✦), puis fuyez ensemble par la ravine (X). La nuit, on ne voit que ce qui est proche.'});
 if(E.plan)E.plan1758=Object.assign({},E.plan,{n:'Les ravines de la saison',lieu:'Saint-Louis, au pied du Dimitile, 1758 · 🎮',objFait666:'Le papier des ravines est à vous. Rejoignez la sortie.',
  t:'Les grandes chasses reprennent. Le chef de détachement a marqué sur un papier les ravines qu’il fouillera cette saison. Volez-le (✦) et sortez (X) : Dimitile saura où ne pas être.'})}}catch(e){console.warn('p666 esp',e)}
// la mission dit qui l'on incarne et qui garde (Clémence et Nanon ne sont pas « l'espion » en pagne)
try{if(typeof mission537==='function'){const m0=mission537;mission537=function(src,k){const r=m0.apply(this,arguments);try{const D=src==='esp'&&typeof ESP279!=='undefined'&&ESP279.M[k];if(r&&D){if(D.her666)r.her=[{k:'espion',n:D.her666.n,sk:'couteau',mod:D.her666.mod}];if(D.garde666)r.garde=D.garde666;if(D.objFait666)r.objFait=D.objFait666;if(D.objEn666)r.objEn=D.objEn666}}catch(e){}return r}}}catch(e){}
// ---------- les batailles d'escouades des épopées ----------
const N666=k=>Array(k).fill(null);
try{if(typeof BSCEN!=='undefined')Object.assign(BSCEN,{
 surprise1758:{cote:'m',carte:'camp',def:0,an666:1758,objN:'le bivouac',n:'Frapper le détachement, 1758',
  t:'Les grandes chasses reprennent. Le détachement bivouaque sous le Dimitile, de l’autre côté de la ravine. À l’aube, avant qu’il ne monte, prenez son bivouac. La ravine ne se passe qu’aux gués.',
  finG:'Le bivouac est pris, et ses fusils avec. 🗣 « On ne prend jamais Dimitile » : dans les récits, ce sont les chasseurs qu’on surprend.',
  finP:'Le détachement tient son bivouac. Dimitile rappelle les siens dans le brouillard. ✅ Les grandes chasses des années 1750 sont réelles.'},
 madras1746:{cote:'c',carte:'hab',def:0,nuit:false,an666:1746,objN:'les abords du fort',n:'Le débarquement devant Madras, septembre 1746',
  t:'L’escadre de La Bourdonnais a mis ses troupes à terre devant Madras : soldats, marins et cipayes. La garnison anglaise du fort Saint-George est faible. Prenez les abords du fort avant qu’elle ne s’y retranche.',
  moi:()=>[{type:'soldat',cote:'c',nom:'Soldats de la Compagnie',gens:N666(8)},{type:'soldat',cote:'c',nom:'Soldats de la Compagnie',gens:N666(8)},{type:'fusil',cote:'c',nom:'Marins de l’escadre',gens:N666(8)},{type:'soldat',cote:'c',nom:'Cipayes',gens:N666(6)}],
  eux:()=>[{type:'soldat',cote:'c',nom:'Garnison anglaise',gens:N666(6)},{type:'fusil',cote:'c',nom:'Milice de Madras',gens:N666(6)},{type:'fusil',cote:'c',nom:'Canonniers du fort',gens:N666(4)}],
  finG:'Les abords sont tenus ; le bombardement peut commencer. ✅ Madras capitule le 21 septembre 1746, avec très peu de morts.',
  finP:'Les troupes refluent vers la plage. ✅ Dans l’histoire, Madras capitule quand même le 21 septembre 1746.'},
 ile1770:{cote:'m',carte:'camp',def:1,an666:1770,objN:'les jardins de l’île',n:'L’île sans registre, 1770',
  t:'Des chaloupes accostent : des colons, avec des soldats, viennent prendre l’île et ceux qui y vivent. Les gens libres de l’archipel tiennent leurs jardins, en haut de la ravine. 🎮',
  moi:()=>[{type:'sagaie',cote:'m',nom:'Les pêcheurs',gens:N666(8)},{type:'coutelas',cote:'m',nom:'Ceux des jardins',gens:N666(8)},{type:'fusil',cote:'m',nom:'Les fusils du négrier',gens:N666(4)},{type:'sagaie',cote:'m',nom:'Les gens de Ti-Paul',gens:N666(6)}],
  eux:()=>[{type:'soldat',cote:'c',nom:'Soldats',gens:N666(8)},{type:'fusil',cote:'c',nom:'Colons armés',gens:N666(8)},{type:'chiens',cote:'c',nom:'Chiens',gens:N666(4)}],
  finG:'Les chaloupes repartent. L’île reste sans registre. 🎮 Uchronie : en 1770, les premiers à s’installer furent des colons, avec des esclaves.',
  finP:'Les soldats tiennent la crique. 🎮 Uchronie ; ✅ dans l’histoire, l’archipel est peuplé en 1770 par des colons et leurs esclaves.'},
 leopard1942:{cote:'c',carte:'hab',def:0,nuit:false,an666:1942,objN:'la batterie du Port',n:'Le Léopard, 28 novembre 1942',
  t:'Le Léopard, contre-torpilleur de la France libre, a mis une soixantaine d’hommes à terre et le palais du gouvernement est pris. Au Port, la batterie côtière tire encore sur le navire. Félicité et les réfractaires des Hauts rejoignent les marins : faites taire la batterie. 🎮',
  moi:()=>[{type:'fusil',cote:'c',nom:'Marins du Léopard',gens:N666(6)},{type:'fusil',cote:'c',nom:'Volontaires',gens:N666(6)},{type:'fusil',cote:'c',nom:'Les réfractaires de Félicité',gens:N666(5)}],
  eux:()=>[{type:'soldat',cote:'c',nom:'Artilleurs de la batterie',gens:N666(6)},{type:'soldat',cote:'c',nom:'Troupes du gouverneur',gens:N666(6)}],
  finG:'La batterie se tait. ✅ Dans l’histoire, l’ingénieur Raymond Decugis est tué en voulant faire cesser le feu ; le gouverneur Aubert se rend le 30 novembre, et l’île se rallie à la France libre.',
  finP:'La batterie tire encore. ✅ Dans l’histoire, le Léopard riposte, et le gouverneur Aubert se rend le 30 novembre 1942.'}})}catch(e){console.warn('p666 bscen',e)}
// le nom de l'objectif et le jour (Madras, le Léopard) suivent le scénario
let SC666=null,BT666=null;
try{const c0=btCarte;btCarte=function(k){const C=c0.apply(this,arguments);try{if(SC666&&SC666.objN&&C.obj)C.obj.n=SC666.objN}catch(e){}return C}}catch(e){}
try{const f0=btFond;btFond=function(){try{if(BT&&BT.sc&&BT.sc.nuit!=null)BT.nuit=BT.sc.nuit}catch(e){}return f0.apply(this,arguments)}}catch(e){}
try{const o0=btOuvrir;btOuvrir=function(k){SC666=(typeof BSCEN!=='undefined'&&BSCEN[k])||null;try{return o0.apply(this,arguments)}finally{SC666=null}}}catch(e){}
// une bataille d'escouades lancée par un chapitre : on rend la main au chapitre à la fermeture ; hors partie, une partie de passage
function btEpo666(k,fin){const sc=typeof BSCEN!=='undefined'&&BSCEN[k];if(!sc||typeof btOuvrir!=='function'||BT){try{fin&&fin({ok:false})}catch(e){}return}
 let tmp=0;if(!S){tmp=1;S={bac:1,year:sc.an666||1750,pp:[],myst:30,vivres:60,traque:20,coh:80,fu:2,fin:0,jour:[],voieC:sc.cote==='c',camps:[],res:{},dec:{},out:{},sv:{},evq:[],done:{}}}
 BT666={cb:fin,tmp,ok:false,g:0};try{btOuvrir(k)}catch(e){console.warn('p666',e)}
 if(!BT){const t=BT666;BT666=null;if(t.tmp)S=null;try{fin&&fin({ok:false})}catch(e){}}}
try{const bf=btFin;btFin=function(g){const b=BT,t=BT666;const r=bf.apply(this,arguments);try{if(b&&t&&!t.g){t.g=1;t.ok=!!g;const sc=b.sc,bx=b.el&&b.el.querySelector('#btFin .bx');
 if(bx){const bt=bx.querySelector('button');const txt=g?sc.finG:sc.finP;if(txt){const p=document.createElement('p');p.className='fin666';p.textContent=txt;bx.insertBefore(p,bt)}if(bt&&t.tmp)bt.textContent='Continuer'}}}catch(e){console.warn('p666',e)}return r}}catch(e){}
try{const bq=btFermer;btFermer=function(){const t=BT666;const r=bq.apply(this,arguments);try{if(t&&!BT){BT666=null;if(t.tmp)S=null;t.cb&&t.cb({ok:!!t.ok})}}catch(e){console.warn('p666',e)}return r}}catch(e){}
// ---------- « Corsaires et Anglais » : la marche de la Grande Chaloupe précède La prise de Bourbon, pas le raid de 1809 ----------
// (p508 a inséré le raid sur Saint-Paul avant La prise de Bourbon ; la marche du milicien, rangée par numéro de chapitre, glissait sur le raid)
try{if(typeof PAS327!=='undefined'&&PAS327.corsaires&&typeof EPC291!=='undefined'){const L=EPC291.corsaires.ch,c=PAS327.corsaires.c,i=L.findIndex(x=>/prise de Bourbon/.test(x.t));
 if(i>1&&c[1]&&!c[i]&&L[1]&&L[1].r508){c[i]=c[1];delete c[1];/* les voix de la marche la suivent */if(typeof SC581!=='undefined'&&SC581.epc327_corsaires_1&&!SC581['epc327_corsaires_'+i]){SC581['epc327_corsaires_'+i]=SC581.epc327_corsaires_1;delete SC581.epc327_corsaires_1}}}}catch(e){console.warn('p666 pas',e)}
// ---------- en anglais ----------
try{Object.assign(window.TR363=window.TR363||{},{
 'un abordage':'a boarding','une mission d’espion':'a spy mission','une bataille d’escouades':'a squad battle','abordage':'boarding','espion':'spy','escouades':'squads',
 'Jouer ce moment à l’abordage':'Play this moment as a boarding','Jouer ce moment en espion':'Play this moment as a spy','Jouer ce moment en bataille d’escouades':'Play this moment as a squad battle',
 'Une mission d’espion.':'A spy mission.','Une bataille d’escouades, avec les vrais gens du camp.':'A squad battle, with the camp’s real people.','Des échecs d’invasion.':'Invasion chess.',
 'Aller le délivrer (espion)':'Go and free him (spy)','Frapper un détachement par surprise (escouades)':'Strike a detachment by surprise (squads)','Disparaître une saison entière (espion)':'Vanish for a whole season (spy)',
 'le sabre':'the sabre','Continuer':'Continue',
 'Le débarquement devant Madras':'The landing before Madras','L’escadre de La Bourdonnais arrive devant Madras, comptoir anglais.':'La Bourdonnais’s squadron arrives off Madras, an English trading post.','Avant de bombarder le fort Saint-George, il faut mettre les troupes à terre et tenir ses abords : soldats, marins et cipayes.':'Before bombarding Fort St George, the troops must be landed and its approaches held: soldiers, sailors and sepoys.',
 'La nuit d’avant, elle retourne seule au greffe, où les gens du gouverneur font la ronde.':'The night before, she goes back alone to the registry, where the governor’s men patrol.',
 'Le coffre du greffe':'The registry chest','L’abécédaire de la sacristie':'The sacristy primer','Le messager de Fatie':'Fatie’s messenger','Les ravines de la saison':'The season’s ravines',
 'Demain, le vieux coffre du greffe sera « allégé ».':'Tomorrow the old registry chest will be “lightened”.','Cette nuit, Clémence y retourne : la salle des archives est fermée (la porte se crochète).':'Tonight Clémence goes back: the archive room is locked (the door can be picked).','Prenez les papiers de 1663 (✦) et ressortez par la ruelle (X).':'Take the papers of 1663 (✦) and leave by the lane (X).','Les gens du gouverneur font la ronde.':'The governor’s men are on patrol.',
 'Le prêtre ferme les yeux, mais le sacristain veille.':'The priest looks the other way, but the sacristan keeps watch.','L’abécédaire dort dans la sacristie, fermée (la porte se crochète).':'The primer sleeps in the locked sacristy (the door can be picked).','Prenez-le (✦) et rentrez avant l’aube (X).':'Take it (✦) and get back before dawn (X).',
 'Le messager de Fatie a été pris avec le message.':'Fatie’s messenger has been caught with the message.','On l’a enfermé dans la geôle de l’habitation : demain, on le fera parler.':'He is locked in the estate jail: tomorrow they will make him talk.','Crochetez la porte, délivrez-le (✦), puis fuyez ensemble par la ravine (X).':'Pick the lock, free him (✦), then flee together down the ravine (X).',
 'Les grandes chasses reprennent.':'The great hunts resume.','Le chef de détachement a marqué sur un papier les ravines qu’il fouillera cette saison.':'The detachment leader has marked on a paper the ravines he will search this season.','Volez-le (✦) et sortez (X) : Dimitile saura où ne pas être.':'Steal it (✦) and get out (X): Dimitile will know where not to be.',
 'Frapper le détachement, 1758':'Strike the detachment, 1758','Le débarquement devant Madras, septembre 1746':'The landing before Madras, September 1746','L’île sans registre, 1770':'The island without a register, 1770','Le Léopard, 28 novembre 1942':'The Léopard, 28 November 1942',
 'le bivouac':'the bivouac','les abords du fort':'the fort’s approaches','les jardins de l’île':'the island’s gardens','la batterie du Port':'the Le Port battery',
 'Mener la prise à Port-Louis':'Take the prize to Port-Louis','Vers Libertalia : chacun aura sa voix au conseil':'To Libertalia: everyone will have a voice in the council','Les déposer libres sur la côte de Madagascar':'Set them ashore, free, on the coast of Madagascar','Gagner les îles vides de l’archipel, de nuit':'Reach the empty islands of the archipelago by night',
 'Le Kent est pris.':'The Kent is taken.','Le négrier est à vous, et ceux de la cale sont libres.':'The slaver is yours, and those in the hold are free.','Le négrier est à vous.':'The slaver is yours.','Que faire du navire ?':'What to do with the ship?',
 'Les grappins mordent : vous sautez sur le pont. Les marins vous font face, battez-vous !':'The grapnels bite: you leap onto the deck. The sailors face you, fight!',
 'Le pont est à vous. Les officiers du Kent se regroupent à la poupe : battez-vous !':'The deck is yours. The Kent’s officers gather at the stern: fight!',
 'Ti-Paul, le mousse, a glissé une lime dans la cale.':'Ti-Paul, the ship’s boy, has slipped a file into the hold.','Les marins ont le dos tourné.':'The sailors have their backs turned.','Brisez vos fers !':'Break your chains!'})}catch(e){}
// ---------- les galeries souterraines (plateformes 2D) depuis la partie : sous une caverne explorée et sûre ----------
// Elles n'étaient ouvertes que par le menu des petits jeux. Une caverne fouillée à la torche (p160) mène maintenant plus bas :
// les tubes de lave, différents sous chaque lieu-dit (g.js). ✅ Les tunnels de lave existent sous les coulées de l'île ;
// 🎮 ce qu'on y trouve (fresques, savoirs anciens) appartient au mythe du jeu.
try{const a0=actions;actions=function(t){const A=a0.apply(this,arguments);try{if(S&&!S.voieC&&t&&S.cav97&&S.cav97[t.i]&&typeof cavOk160==='function'&&cavOk160()[t.i]&&!(S.gal666&&S.gal666[t.i])&&typeof ouvrirGaleries==='function'&&Array.isArray(A))
 A.push({id:'gal666',n:'⛏ Descendre dans les galeries',c:1,d:'Petit jeu (plateformes) : sous la caverne, les tubes de lave descendent loin. Sauter, se baisser, ramper. Les zéolithes et les fresques qu’on y trouve restent au camp.'})}catch(e){}return A}}catch(e){}
try{const g0=agir;agir=function(t,id,l){if(id!=='gal666')return g0.apply(this,arguments);if(!l){if((S.bras||0)<1)return false;try{snap()}catch(e){}S.bras-=1}
 const lp=(typeof lieuProche==='function'&&lieuProche(t))||'',lieu='la caverne'+(lp?' '+lp:'');
 setTimeout(()=>{try{ouvrirGaleries(r=>{try{r=r||{};S.gal666=S.gal666||{};if(!r.abandon)S.gal666[t.i]=1;try{galRetour(r)}catch(e){}
  journal(r.abandon?'On remonte des galeries sans être allé au bout.':'Sous '+lieu+', les galeries : '+(r.zeo||0)+' zéolithe'+((r.zeo||0)>1?'s':'')+', '+(r.fresques||0)+' fresque'+((r.fresques||0)>1?'s':'')+(r.savoir?', et des savoirs anciens':'')+'.');
  sauve();rafraichir();panneau()}catch(e){console.warn('p666 gal',e)}},{lieu,hanuman:!!S.leg,grisgris:S.grisgris||0})}catch(e){console.warn('p666 gal',e)}},60);return true}}catch(e){}
try{Object.assign(window.TR363=window.TR363||{},{'⛏ Descendre dans les galeries':'⛏ Go down into the galleries','On remonte des galeries sans être allé au bout.':'We climb back out of the galleries without reaching the end.'})}catch(e){}
// ---------- ce que les défis de l'histoire changent à la partie (au-delà de « cohésion +3, savoir +2 ») ----------
// Clé : épopée:numéro du chapitre (tel qu'il est quand les défis sont posés, p294). Les effets durables passent par S.dur666 :
// chaque saison, tant que l'année n'est pas dépassée, ils s'appliquent ; le chiffre qui monte s'affiche (p664).
function dur666(k,o,ans,t){if(!S)return;S.dur666=(S.dur666||[]).filter(d=>d.k!==k);S.dur666.push({k,o,fin:(S.year||0)+ans,t});try{log('⏳ '+t)}catch(e){}}
const CONS666={
 'compagnie:0':{d:'Gagné : le café de Moka se vend, et l’on achète du riz avec — vivres +1 à chaque saison pendant 12 ans. Perdu : rien ne change.',g:{coh:2},gf:()=>dur666('moka',{vivres:1},12,'Le café de Moka se vend : on achète du riz (vivres +1 par saison, 12 ans).')},
 'compagnie:1':{d:'Gagné : cohésion +3, savoir +2. Perdu : le grenier est pillé, vivres −10.',p:{vivres:-10}},
 'compagnie:2':{d:'Gagné : le riz des comptoirs arrive — vivres +1 à chaque saison pendant 8 ans. Perdu : rien ne change.',g:{savoir:2},gf:()=>dur666('comptoirs',{vivres:1},8,'Le riz des comptoirs de l’Inde arrive (vivres +1 par saison, 8 ans).')},
 'corsaires:0':{d:'Gagné : la prise est vendue au port, vivres +15. Perdu : l’histoire suit son cours.',g:{coh:3,vivres:15}}};
try{const s0=saison;saison=function(){const r=s0.apply(this,arguments);try{if(S&&Array.isArray(S.dur666)&&S.dur666.length){const o={};S.dur666=S.dur666.filter(d=>{if((S.year||0)>d.fin)return false;for(const q in d.o)o[q]=(o[q]||0)+d.o[q];return true});if(Object.keys(o).length)fx(o)}}catch(e){console.warn('p666 dur',e)}return r}}catch(e){}
try{Object.assign(window.TR363=window.TR363||{},{'Gagné : le café de Moka se vend, et l’on achète du riz avec — vivres +1 à chaque saison pendant 12 ans. Perdu : rien ne change.':'Won: Moka coffee sells and buys rice — food +1 every season for 12 years. Lost: nothing changes.','Gagné : cohésion +3, savoir +2. Perdu : le grenier est pillé, vivres −10.':'Won: cohesion +3, knowledge +2. Lost: the granary is looted, food −10.','Gagné : le riz des comptoirs arrive — vivres +1 à chaque saison pendant 8 ans. Perdu : rien ne change.':'Won: rice from the trading posts arrives — food +1 every season for 8 years. Lost: nothing changes.','Gagné : la prise est vendue au port, vivres +15. Perdu : l’histoire suit son cours.':'Won: the prize is sold in port, food +15. Lost: history runs its course.','Le détachement passe le col : le camp est pillé, les vivres baissent d’un tiers.':'The detachment crosses the pass: the camp is looted, food drops by a third.'})}catch(e){}
// ---------- les deux visages des rois marrons comptent dans le duel ----------
// Le visage qu'on a le plus choisi (S.epo284.a) donne un avantage au combat final ; l'option le dit avant qu'on la prenne.
const VIS666={roi:['force','le roi frappe plus fort'],capitaine:['force','le capitaine frappe plus fort'],loi:['force','la loi donne la force du nombre'],fier:['force','la fierté frappe plus fort'],
 époux:['soin','Sarlave veille : plus de souffle'],guérisseur:['soin','les plantes donnent plus de souffle'],refuge:['soin','le piton donne plus de souffle'],famille:['soin','les siens donnent plus de souffle'],ancêtres:['soin','les ancêtres donnent plus de souffle'],veilleur:['soin','le veilleur tient plus longtemps'],allié:['soin','les alliés donnent plus de souffle'],
 fantôme:['vif','le fantôme est plus vif'],messager:['vif','le messager est plus vif'],sorcier:['esprits','les esprits frappent avec lui']};
function visageDom666(){try{if(!S||!S.epo284)return null;const E=EPO284[S.epo284.k],A=S.epo284.a||{},[p,q]=E.a;const a=A[p]||0,b=A[q]||0;if(!a&&!b)return null;return a>=b?p:q}catch(e){return null}}
function visageTxt666(){const v=visageDom666(),P=v&&VIS666[v];return P?' Votre visage « '+v+' » : '+P[1]+'.':''}
function visage666(A){const v=visageDom666(),P=v&&VIS666[v],F=typeof DUE!=='undefined'&&DUE.F&&DUE.F[A];if(!P||!F)return ()=>{};const av={pv:F.pv,vit:F.vit,d:F.arme&&F.arme.d};
 try{if(P[0]==='force'&&F.arme)F.arme.d=Math.round(F.arme.d*1.2);else if(P[0]==='soin')F.pv=Math.round(F.pv*1.2);else if(P[0]==='vif')F.vit=Math.round((F.vit||200)*1.12);else{F.pv=Math.round(F.pv*1.1);if(F.arme)F.arme.d=Math.round(F.arme.d*1.1)}}catch(e){}
 try{log('Le visage « '+v+' » : '+P[1]+'.')}catch(e){}return ()=>{try{F.pv=av.pv;F.vit=av.vit;if(F.arme&&av.d!=null)F.arme.d=av.d}catch(e){}}}
