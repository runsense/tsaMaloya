// ===== p679 : chaque famille de petit jeu dans chaque groupe d'épopées ; au moins dix combats navals et dix missions d'espion (12/12) =====
// Demande de l'auteur : « pour chaque famille de modèle de jeu du tableau, au moins un jeu de chaque qui y soit lié, si possible
// (les rois marrons n'ont pas de bataille navale, mais les utopies si) ; équilibrer : au moins 10 batailles navales et 10 espions ».
// Les chapitres ajoutés disent toujours ce qui est vrai (✅), ce que dit la tradition (🗣), ce qui n'est pas sûr (❓) et ce qui est du jeu (🎮).
// Le combat naval d'épopée (« nav ») : on barre son navire (p603) ; quand l'ennemi est un négrier, les grappins mènent à l'abordage.
const NAVC679={
 peyton1746:{nav677:{nat:'anglais',type:'fregate',n:'L’escadre du commodore Peyton',moi:'L’Achille, vaisseau de La Bourdonnais',pav:'#f2efe6'},mode:'corsaire'},
 vierge1721:{nav677:{nat:'portugais',type:'negrier',n:'La Vierge du Cap, vaisseau portugais démâté',moi:'Le navire de La Buse',coque:6},mode:'pirate',heros:'pirate1720',
  lieu:'La Vierge du Cap, en rade de Saint-Denis, avril 1721 · ✅',msg0:'Les grappins mordent. Le vaisseau portugais, démâté par la tempête, se défend mal : à l’abordage !',capQ:'Le vaisseau est pris.'},
 croisiere1822:{nav677:{nat:'autre',type:'negrier',n:'Une goélette négrière sans pavillon',moi:'Le brick de la station navale',pav:'#f2efe6'},mode:'corsaire',
  lieu:'Une goélette négrière, au large de la côte au Vent, vers 1822 · 🎮',msg0:'Le brick est bord à bord. Les marins de la goélette tiennent le pont : prenez-le, la cale est pleine.',capQ:'La goélette est prise : les captifs seront débarqués libres. 🎮 ✅ En réalité, à Bourbon, beaucoup de « saisies » finissaient en vente.'},
 sirene365:{nav677:{nat:'autre',type:'fregate',n:'Le navire noir de Grand Diab',moi:'La pirogue de Ti Jean',sir:1,pav:'#f2efe6'},mode:'pirate'},
 sloop1710:{nav677:{nat:'francais',pavE:'#f2efe6',type:'fregate',n:'Le sloop de la Compagnie',moi:'Le navire de Misson',coque:10},mode:'pirate'},
 moussa1747:{nav677:{nat:'francais',pavE:'#f2efe6',type:'fregate',n:'La corvette de la Compagnie',moi:'Le navire libre de Moussa',coque:11},mode:'pirate'},
 mahe1756:{nav677:{nat:'anglais',type:'fregate',n:'Une frégate anglaise',moi:'La goélette de Ti-Paul',coque:12},mode:'pirate'},
 tresor1740:{nav677:{nat:'francais',pavE:'#f2efe6',type:'marchand',n:'La patache de la Compagnie',moi:'La goélette de Nanon'},mode:'pirate'}};
function navEpo679(k,fin){const o=NAVC679[k];if(!o||typeof abordage437!=='function'){try{fin&&fin({ok:false})}catch(e){}return}abordage437(ok=>{try{fin&&fin({ok:!!ok})}catch(e){}},o)}
// ---------- les missions d'espion des nouveaux chapitres ----------
try{if(typeof ESP279!=='undefined'&&ESP279.M){const E=ESP279.M,base=(k,o)=>E[k]?Object.assign({},E[k],o):null;
 E.registre1822=base('registre',{n:'Le registre du négrier',lieu:'Saint-Denis, la maison d’un armateur, vers 1822 · 🎮',her666:{n:'Le commis',mod:'jeune_colon'},garde666:'homme_chemise',objEn666:'Vous prenez le registre…',objFait666:'Le faux registre est sous votre veste. Sortez par la cour.',
  t:'La goélette a débarqué ses captifs de nuit, à la côte au Vent ; sur le papier, elle ne transportait que du riz. Le vrai registre de bord est chez l’armateur. Prenez-le (✦) et sortez par la cour (X).'});
 E.ordres1810=base('messager',{n:'Le message de Sainte-Suzanne',lieu:'Saint-Denis, juillet 1810 · 🎮',her666:{n:'Le messager',mod:'jeune_colon'},garde666:'soldat_en',objEn666:'Vous remettez le message…',objFait666:'Le poste a le message. Repartez avant la patrouille.',
  t:'Les Anglais ont débarqué. Le commandant fait porter un message au poste de la Redoute, à travers une ville où patrouillent déjà les tuniques rouges. Atteignez le poste (✦), puis repartez (X).'});
 E.roi365=base('geole',{n:'Ti Jean chez le roi',lieu:'Le palais du roi, au temps des contes · 🗣',her666:{n:'Ti Jean',mod:'conte_tijean'},garde666:'soldat_en',objEn666:'Ti Jean défait la chaîne…',objFait666:'Le cheval du roi est à Ti Jean. Filez avant le jour !',
  t:'Le roi a promis sa fille à qui lui volerait son cheval sans être vu. Ti Jean entre de nuit dans l’écurie, fermée (la porte se crochète). Détachez le cheval (✦) et filez (X).'});
 E.conseil1785=base('messager',{n:'L’oreille du roi élu',lieu:'Saint-Paul, la maison du conseil, 1785 · 🎮',her666:{n:'Une servante',mod:'servante'},garde666:'milicien',objEn666:'Vous écoutez à la porte…',objFait666:'Vous savez quand la colonne partira. Remontez avant l’aube.',
  t:'Le conseil de la colonie prépare une colonne contre le royaume des Hauts. Une servante de la maison écoute pour le roi élu. Approchez de la salle (✦) sans être vue, puis ressortez (X).'});
 E.codes1942=base('registre',{n:'Les codes du gouverneur',lieu:'Saint-Denis, l’hôtel du gouvernement, 1942 · 🎮',her666:{n:'Félicité',mod:'femme_travail'},garde666:'soldat_en',objEn666:'Vous copiez les codes…',objFait666:'Les codes sont copiés. Ressortez par l’office.',
  t:'Le gouverneur du régime de Vichy chiffre ses télégrammes. Le cahier des codes dort dans son cabinet, fermé à clé. Félicité, qui fait le ménage le soir, le copie (✦) et ressort par l’office (X).'})}}catch(e){console.warn('p679 esp',e)}
// ---------- un commando pour les utopies coloniales ----------
try{if(typeof CMD!=='undefined'&&CMD.M&&CMD.M.embuscade)CMD.M.sentier1942=Object.assign({},CMD.M.embuscade,{n:'Le sentier des réfractaires',lieu:'Les Hauts de Saint-Denis, 1942 · 🎮',
 t:'Les gendarmes du gouverneur montent vers la cabane où se cachent les réfractaires. Félicité et les siens doivent les retarder dans le sentier, sans tirer les premiers.'})}catch(e){}
// ---------- les chapitres ----------
// insérer sans fausser les conséquences déjà rangées par numéro de chapitre (CONS666)
function ins679(k,apres,ch){const E=EPC291[k];if(!E||E.ch.some(c=>c.t===ch.t))return;let i=typeof apres==='number'?apres:E.ch.findIndex(c=>c.t===apres)+1;if(i<=0)i=E.ch.length;
 try{if(typeof CONS666!=='undefined'){const m={};Object.keys(CONS666).forEach(q=>{const [a,b]=q.split(':');if(a===k&&+b>=i){m[a+':'+(+b+1)]=CONS666[q];delete CONS666[q]}});Object.assign(CONS666,m)}}catch(e){}
 // les marches à pied (PAS327) et leurs dialogues (SC581) sont rangés par numéro de chapitre : on les décale aussi
 try{const D=typeof PAS327!=='undefined'&&PAS327[k];if(D&&D.c){const c2={};Object.keys(D.c).forEach(q=>{c2[+q>=i?+q+1:+q]=D.c[q]});D.c=c2}}catch(e){}
 try{if(typeof SC581!=='undefined'){const L=Object.keys(SC581).filter(q=>q.startsWith('epc327_'+k+'_')).map(q=>[q,+q.slice(('epc327_'+k+'_').length)]).filter(([,n])=>n>=i).sort((a,b)=>b[1]-a[1]);L.forEach(([q,n])=>{SC581['epc327_'+k+'_'+(n+1)]=SC581[q];delete SC581[q]})}}catch(e){}
 E.ch.splice(i,0,ch)}
try{
 // les épopées coloniales
 ins679('bourdonnais','Le gouverneur arrive',{t:'Le combat contre Peyton',an:'6 juillet 1746',jeu:['nav','peyton1746'],b:'Au large de Negapatam, l’escadre de La Bourdonnais, faite en hâte à l’île de France, rencontre l’escadre anglaise du commodore Peyton. On se canonne jusqu’au soir.',v:'✅ Le 6 juillet 1746, les deux escadres se canonnent au large de Negapatam ; Peyton se retire, et la route de Madras est ouverte.'});
 // la Vierge du Cap existe déjà dans l'épopée de La Bourdonnais (p334) : elle se joue maintenant en mer
 try{const c=EPC291.bourdonnais.ch.find(c=>c.t==='La Vierge du Cap');if(c&&!c.jeu)c.jeu=['nav','vierge1721']}catch(e){}
 ins679('corsaires','La course',{t:'Le message de Sainte-Suzanne',an:'7 juillet 1810',jeu:['esp','ordres1810'],b:'Les Anglais ont débarqué à la Grande Chaloupe et à la Rivière des Pluies. Dans Saint-Denis, il faut porter les ordres d’un poste à l’autre.',v:'✅ Les Anglais débarquent le 7 juillet 1810 ; le 8, le colonel de Sainte-Suzanne signe la capitulation de l’île. Le messager est 🎮.'});
 ins679('traite','La traite illégale',{t:'La croisière',an:'vers 1822',jeu:['nav','croisiere1822'],b:'Une goélette sans pavillon file de nuit vers la côte au Vent. Le brick de la station navale lui donne la chasse.',v:'✅ La traite est interdite en 1817, et des navires de la Marine croisent autour de l’île ; elle continue pourtant vers Bourbon jusque dans les années 1830, souvent couverte sur place. Ce combat est 🎮.'});
 ins679('traite','La croisière',{t:'Le registre du négrier',an:'vers 1822',jeu:['esp','registre1822'],b:'Sur le papier, la goélette ne portait que du riz. Le vrai registre de bord dit autre chose.',v:'✅ Des procès pour traite illégale ont été jugés à Bourbon (Archives départementales, série U). Le commis est 🎮.'});
 // les contes
 ins679('contes','Ti Jean et Grand Diab',{t:'Ti Jean chez le roi',an:'temps des contes',jeu:['esp','roi365'],b:'Le roi a promis sa fille à qui volerait son cheval sans être vu. Ti Jean se présente.',v:'🗣 Dans les contes créoles, Ti Jean ruse avec le roi comme avec Grand Diab. Cette mission est 🎮.'});
 ins679('contes','Ti Jean chez le roi',{t:'Ti Jean et la sirène',an:'temps des contes',jeu:['nav','sirene365'],b:'Grand Diab a pris la mer sur un navire noir. Ti Jean le suit dans une pirogue. Une sirène, que Ti Jean a sauvée d’un filet, lui donne le vent.',v:'🎮 Récit inventé pour le jeu, à la manière des contes de Ti Jean.'});
 ins679('contes','Ti Jean et la sirène',{t:'Les cartes de Grand Diab',an:'temps des contes',jeu:['dd'],b:'Grand Diab propose une partie de cartes : s’il gagne, il garde l’ombre de Ti Jean.',v:'🎮 Récit inventé pour le jeu ; le Devant-derrière est un jeu de cartes réunionnais.'});
 // les utopies marronnes
 ins679('misson','Les boutres du nord',{t:'Le sloop de la Compagnie',an:'1710',jeu:['nav','sloop1710'],b:'Un sloop de la Compagnie croise devant l’anse où relâchent les boutres. Misson sort à sa rencontre.',v:'🎮 Combat inventé. ✅ Les navires de la Compagnie des Indes donnaient bien la chasse aux pirates de l’océan Indien au début du XVIIIᵉ siècle.'});
 ins679('roiElu','Le détachement monte',{t:'L’oreille du roi élu',an:'1785',jeu:['esp','conseil1785'],b:'À Saint-Paul, le conseil de la colonie prépare une colonne. Une servante de la maison écoute pour le roi élu.',v:'🎮 Mission inventée. ✅ Des esclaves de maison ont réellement porté des nouvelles aux camps marrons.'});
 ins679('roiElu','L’oreille du roi élu',{t:'Le chasseur de la colonne',an:'1789',jeu:['duel','malgache','mussard'],b:'Un chasseur de marrons marche en tête de la colonne. Le roi élu l’attend seul, sur le sentier.',v:'🎮 Duel inventé. ✅ Les chasseurs de marrons étaient payés à la prise.'});
 ins679('gardienne','Les esprits du Dimitile',{t:'La veillée du doany',an:'1753',jeu:['dd'],b:'Après le combat, on veille au doany. Pour passer la nuit, on sort les cartes ; Ravaka lit dans le jeu ce que disent les razana.',v:'🎮 Veillée inventée. ✅ Le doany est le lieu sacré des ancêtres à Madagascar.'});
 // les utopies coloniales
 ins679('aurore','Le fantôme de Payen',{t:'Le salon de lecture',an:'1772',jeu:['dd'],b:'Chez Aurore, on lit Raynal à voix basse, puis on joue aux cartes, pour que les visiteurs ne se doutent de rien.',v:'🎮 Scène inventée. ✅ L’Histoire des deux Indes de Raynal paraît en 1770.'});
 ins679('maquis','L’île sous Vichy',{t:'Les codes du gouverneur',an:'1941',jeu:['esp','codes1942'],b:'Félicité fait le ménage le soir à l’hôtel du gouvernement. Le cahier des codes dort dans le cabinet.',v:'✅ De 1940 à 1942, La Réunion est gouvernée au nom du régime de Vichy. Félicité est 🎮.'});
 ins679('maquis','Le maquis des Hauts',{t:'Le sentier des réfractaires',an:'1942',jeu:['cmd','sentier1942'],b:'Les gendarmes montent vers la cabane des réfractaires. Il faut les retarder dans le sentier.',v:'🎮 Combat inventé. ✅ Des opposants au régime de Vichy ont été arrêtés ou internés à La Réunion.'});
 ins679('charp334','Le marché du charpentier',{t:'Les navires partent pour Madras',an:'1746',jeu:['ech','madras'],b:'Les navires sortis du chantier partent pour Madras. Moussa embarque comme charpentier : il faut tenir la ligne devant la ville.',v:'✅ L’escadre de La Bourdonnais part de l’île de France en 1746 et prend Madras le 21 septembre. Moussa est 🎮.'});
 ins679('charp334','Les gens du port',{t:'Le navire libre',an:'1747',jeu:['nav','moussa1747'],b:'Moussa et les charpentiers ont gréé un navire à eux. Une corvette de la Compagnie les rattrape au large.',v:'🎮 Uchronie. ✅ Le chantier de Port-Louis, développé par La Bourdonnais, construisait réellement des navires.'});
 ins679('mousse334','Ceux qui débarquent la nuit',{t:'La frégate au large de Mahé',an:'1756',jeu:['nav','mahe1756'],b:'Une frégate anglaise rôde autour de l’archipel. La goélette de Ti-Paul doit la tenir au large.',v:'✅ En 1756, les Français posent la pierre de possession de Mahé. Le combat est 🎮.'});
 ins679('crypto334','Apprendre à lire',{t:'La goélette du trésor',an:'1740',jeu:['nav','tresor1740'],b:'Le cryptogramme mène à une île. Une patache de la Compagnie surveille la passe.',v:'🗣 La légende du trésor de La Buse et de son cryptogramme. Le combat est 🎮.'})
}catch(e){console.warn('p679 ch',e)}
// ---------- les rois marrons : un commando, des échecs, une partie de cartes ----------
try{const opt=(k,an,o)=>{const E=EPO284[k];const c=E&&E.ch.find(c=>c[0]===an);if(c&&!c[3].some(x=>x[0]===o[0]))c[3].push(o)};
 opt('cimendef',1748,['Tendre une embuscade dans les pics (commando)','fier',{},'cmd:embuscade']);
 opt('mafate',1751,['Retenir le détachement dans les sentiers (échecs)','guérisseur',{},'ech:detache']);
 opt('anchaing',1736,['Le soir, une partie de cartes avec les premiers venus (cartes)','famille',{coh:1},'dd:'])}catch(e){console.warn('p679 rois',e)}
try{Object.assign(window.TR363=window.TR363||{},{
 'Le combat contre Peyton':'The battle against Peyton','La Vierge du Cap':'The Virgin of the Cape','Le message de Sainte-Suzanne':'Sainte-Suzanne’s message','La croisière':'The patrol','Le registre du négrier':'The slave ship’s register',
 'Ti Jean chez le roi':'Ti Jean at the king’s','Ti Jean et la sirène':'Ti Jean and the mermaid','Les cartes de Grand Diab':'Grand Diab’s cards','Le sloop de la Compagnie':'The Company sloop','L’oreille du roi élu':'The elected king’s ear',
 'Le chasseur de la colonne':'The column’s hunter','La veillée du doany':'The vigil at the doany','Le salon de lecture':'The reading room','Les codes du gouverneur':'The governor’s codes','Le sentier des réfractaires':'The draft-dodgers’ path',
 'Les navires partent pour Madras':'The ships sail for Madras','Le navire libre':'The free ship','La frégate au large de Mahé':'The frigate off Mahé','La goélette du trésor':'The treasure schooner',
 'Tendre une embuscade dans les pics (commando)':'Set an ambush on the peaks (commando)','Retenir le détachement dans les sentiers (échecs)':'Hold the detachment on the paths (chess)','Le soir, une partie de cartes avec les premiers venus (cartes)':'In the evening, a card game with the first arrivals (cards)',
 'L’escadre du commodore Peyton':'Commodore Peyton’s squadron','La Vierge du Cap, vaisseau portugais démâté':'The Virgin of the Cape, a dismasted Portuguese ship','Une goélette négrière sans pavillon':'A slave schooner flying no flag','Le navire noir de Grand Diab':'Grand Diab’s black ship',
 'La corvette de la Compagnie':'The Company corvette','Une frégate anglaise':'An English frigate','La patache de la Compagnie':'The Company patrol boat','Le brick de la station navale':'The naval station’s brig','La pirogue de Ti Jean':'Ti Jean’s canoe','Le navire libre de Moussa':'Moussa’s free ship','La goélette de Ti-Paul':'Ti-Paul’s schooner','La goélette de Nanon':'Nanon’s schooner','L’Achille, vaisseau de La Bourdonnais':'The Achille, La Bourdonnais’s ship','Le navire de La Buse':'La Buse’s ship',
 'Le registre du négrier':'The slave ship’s register','Le message de Sainte-Suzanne':'Sainte-Suzanne’s message','L’oreille du roi élu':'The elected king’s ear','Les codes du gouverneur':'The governor’s codes'})}catch(e){}
