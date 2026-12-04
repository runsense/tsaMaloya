// ===== p593 : les utopies marronnes parlent aussi (Andrianaivo 2 et 3, Ravaka, Misson) =====
// Mêmes règles que p581/p582 : chemin raccourci, deux personnes à écouter (✦) avec un choix, un groupe qui parle du héros, une quête (✧).
// Personnages et dialogues inventés pour le jeu 🎮 ; ce qu'ils disent du réel est signalé (✅ / 🗣).
const Q593=(t,f,cote,lignes,choix,fx,log)=>({t,f,cote,ecart:8,lignes,choix,fx,log});
// ---------- Andrianaivo 2 : le détachement monte ----------
sc581Def('epc327_roiElu_1',{part:.4,
 pnj:[{n:'Un guetteur essoufflé',m:'p1a_chasseur',f:.15,cote:1,ecoute:1,lignes:[
   ['Le guetteur','Roi ! Une colonne monte par la ravine : vingt fusils, des chiens, des porteurs. Ils seront au col demain matin.'],
   ['Andrianaivo','Combien de camps sur leur chemin ?'],['Le guetteur','Trois. Celui de la Plaine, celui de la cascade, et le nôtre.']],
   choix:[{t:'« On ne les attend pas au camp : on prend les hauteurs, et on les fait tourner en rond. »',suite:[['Le guetteur','Les faire tourner en rond… Comme les vieux le faisaient au temps de Laverdure.']],fx:{traque:-1},log:'Andrianaivo choisit les hauteurs plutôt que l’affrontement.'},
          {t:'« On les attaque de front au col. »',suite:[['Le guetteur','Vingt fusils, roi… Nous avons des sagaies.']],fx:{gens:-1},log:'L’attaque de front coûte un homme.'}]},
  {n:'Raketaka',m:'femme_sagaie',f:.6,cote:-1,ecoute:1,lignes:[
   ['Raketaka','Tu vois, Andrianaivo ? Un roi, ça sert à ça : que les trois camps bougent ensemble, au même cri.'],
   ['Raketaka','Mes gens vident le camp de la Plaine. Les enfants et les vieux montent aux cavernes. Et les tiens ?']],
   choix:[{t:'« Les miens aussi. Personne ne reste derrière. »',suite:[['Raketaka','Alors je n’ai plus peur de ton roi.']],fx:{coh:2},log:'Les trois camps se replient ensemble.'}]}],
 groupes:[{f:.4,cote:1,m:['femme_drapee','p6_enfant'],phrases:['On monte encore ? Mes jambes…','Chut. Le roi a dit : pas un bruit jusqu’aux cavernes.']}],
 quete:Q593('Les traces effacées',.45,-1,[['Andrianaivo','Des traces d’enfants dans la boue, droit vers les cavernes. Les chiens les suivraient.']],[{t:'« On les recouvre de feuilles, et on fait une fausse piste vers la ravine. »',suite:[['Andrianaivo','Une fausse piste vers l’eau : l’eau ne garde pas l’odeur.']]}],{traque:-2},'Une fausse piste trompe les chiens.')});
// ---------- Andrianaivo 3 : au gué ----------
sc581Def('epc327_roiElu_2',{part:.4,
 pnj:[{n:'Ravelo, l’ancien',m:'vieux',f:.2,cote:1,ecoute:1,lignes:[
   ['Ravelo','Trente ans que tu es roi, Andrianaivo. Les colons ne t’ont jamais pris. Aujourd’hui, ils envoient un homme avec un papier.'],
   ['Ravelo','Un traité. Ailleurs, à la Jamaïque, les marrons en ont signé un avec les Anglais : la paix, la terre… et ils devaient rendre les nouveaux fuyards. ✅']],
   choix:[{t:'« Jamais nous ne rendrons ceux qui fuient. Sans ça, pas de traité. »',suite:[['Ravelo','Alors on tiendra le gué. Et ce sera notre condition.']],fx:{coh:3},log:'Le royaume des Hauts refuse de rendre les fuyards.'},
          {t:'« La paix vaut bien quelques fuyards. »',suite:[['Ravelo','… Alors tu seras roi des colons, plus le nôtre.']],fx:{coh:-4},log:'Le roi divise les camps.'}]},
  {n:'L’envoyé de la colonie',m:'p7_colon',f:.65,cote:-1,ecoute:1,lignes:[
   ['L’envoyé','Le gouverneur propose : vous gardez les Hauts, nous gardons les Bas. Personne ne monte, personne ne descend.'],
   ['Andrianaivo','Et ceux qui fuient vos habitations ?']],
   choix:[{t:'« Ceux qui arrivent chez nous sont libres. C’est à prendre ou à laisser. »',suite:[['L’envoyé','… Je porterai votre réponse. Vous savez qu’on reviendra avec plus de fusils.'],['Andrianaivo','Et nous serons encore plus haut.']],fx:{traque:1,coh:2},log:'Pas de traité sans la liberté des fuyards.'}]}],
 groupes:[{f:.45,cote:1,m:['jeune_pagne','femme_sagaie'],phrases:['Un colon qui monte nous parler, sans fusil… Je n’aurais jamais cru le voir.','Le roi a dit non. Ils vont revenir. Mais il a dit non.']}],
 quete:Q593('Les sentinelles du gué',.5,-1,[['Andrianaivo','Chaque passage du gué a sa sentinelle. Il en manque une, en aval.']],[{t:'« J’y place les deux meilleurs frondeurs. »',suite:[['Andrianaivo','À la fronde, un garçon des Hauts tenait tête à un fusil mal chargé.']]}],{traque:-1},'Le gué est gardé partout.')});
// ---------- Ravaka : les esprits du Dimitile ----------
sc581Def('epc327_gardienne_0',{part:.35,
 pnj:[{n:'Une mère inquiète',m:'femme_travail',f:.18,cote:1,ecoute:1,lignes:[
   ['La mère','Ravaka, mon fils a la fièvre depuis qu’il a coupé le vieux tamarin sans demander. Les anciens sont fâchés ?'],
   ['Ravaka','On ne coupe pas un arbre où les ancêtres se reposent sans leur parler d’abord.']],
   choix:[{t:'« Viens avec du rhum et du riz : on demandera pardon ensemble au doany. »',suite:[['La mère','Merci… Les anciens écoutent, quand c’est toi qui parles.'],['Ravaka','Le doany, c’est la petite maison des ancêtres : on y pose les offrandes. 🗣 Les marrons venus de Madagascar ont gardé ce culte.']],fx:{myst:2,coh:1},log:'Ravaka réconcilie une famille avec ses ancêtres.'}]},
  {n:'Le chef du camp du Dimitile',m:'p1a_chasseur',f:.62,cote:-1,ecoute:1,lignes:[
   ['Le chef','Les chasseurs de Mussard montent. Des esprits, Ravaka, c’est bien beau… il nous faut des bras.'],
   ['Ravaka','Les razana ne remplacent pas les bras. Ils donnent le courage aux bras.']],
   choix:[{t:'« Ce soir, tout le camp au doany. Demain, chacun à son poste, sans peur. »',suite:[['Le chef','… Si ça leur donne le cœur de tenir, fais-le.']],fx:{coh:3},log:'La veillée des ancêtres soude le camp avant la bataille.'}]}],
 groupes:[{f:.42,cote:1,m:['vieille','femme_drapee'],phrases:['Elle parle aux razana comme toi à ta voisine.','Ma grand-mère faisait pareil, à la Grande Île, avant le navire.']}],
 quete:Q593('L’offrande au rocher',.5,-1,[['Ravaka','Le rocher plat, sous le grand arbre : c’est ici qu’on pose le riz pour ceux d’avant.']],[{t:'Poser l’offrande',suite:[['Ravaka','Le culte des ancêtres (razana) a traversé la mer avec les captifs malgaches. ✅']]}],{myst:2},'Ravaka dépose l’offrande aux ancêtres.')});
// ---------- Ravaka : le réveil des anciens ----------
sc581Def('epc327_gardienne_2',{part:.35,
 pnj:[{n:'Un ancien, à moitié réveillé',m:'mystique',f:.25,cote:1,ecoute:1,lignes:[
   ['L’ancien','Qui nous réveille ? … Ah. Une fille de chez nous. Tu parles la langue d’avant.'],
   ['Ravaka','Les vivants ont besoin de vous. Mais si je vous suis trop loin, je ne reviendrai pas.']],
   choix:[{t:'« Je vous mènerai jusqu’au jour, et je rentrerai chez les vivants. »',suite:[['L’ancien','Sage. Les gardiens qui oublient le chemin du retour deviennent des nôtres.']],fx:{myst:2},log:'Ravaka garde le chemin du retour.'}]},
  {n:'La voix sous le Piton',m:'conte_kal',f:.65,cote:-1,ecoute:1,lignes:[
   ['La voix','Gardienne… Pourquoi garder les vivants ? Ils vendent, ils achètent, ils oublient.'],
   ['Ravaka','Pas tous. Ceux des Hauts se souviennent : c’est pour eux que je suis venue.']],
   choix:[{t:'« Tant qu’un seul se souvient, je reviendrai. »',suite:[['La voix','… Passe, alors.']],fx:{coh:2},log:'Ravaka traverse le pays des anciens.'}]}],
 groupes:[{f:.45,cote:1,m:['vieux','vieille'],phrases:['Elle n’a pas peur. Les vivants ont souvent peur, ici.','Elle sent la fumée des feux d’en haut.']}],
 quete:Q593('Le fil du retour',.5,-1,[['Ravaka','Un fil de raphia, noué à chaque pierre : pour retrouver le jour.']],[{t:'Nouer le fil',suite:[['Ravaka','Récit inventé pour le jeu. 🎮']]}],{myst:1},'Ravaka noue le fil du retour.')});
// ---------- Misson : l'aiguade, et l'anse des boutres ----------
sc581Def('epc327_misson_-1',{part:.4,
 pnj:[{n:'Caraccioli',m:'pretre',f:.2,cote:1,ecoute:1,lignes:[
   ['Caraccioli','Capitaine, l’équipage vote ce soir : qui veut rester à terre, qui veut repartir. Chacun a une voix, même le mousse.'],
   ['Misson','Et les hommes que nous avons tirés de la cale du négrier ?'],['Caraccioli','Ils votent aussi. C’est notre loi.']],
   choix:[{t:'« Alors on fera de l’eau pour tous, et on partira tous ensemble. »',suite:[['Caraccioli','Libertalia commence là : une voix par homme, et personne n’est à vendre.']],fx:{coh:2},log:'L’équipage de Misson vote à égalité.'}]},
  {n:'Un habitant méfiant',m:'p7_colon',f:.62,cote:-1,ecoute:1,lignes:[
   ['L’habitant','Des forbans, dans ma ravine ! Le gouverneur offre l’amnistie à ceux qui se rangent et cultivent, vous savez. ✅'],
   ['Misson','Nous ne voulons pas de terre où il faut des esclaves pour la cultiver.']],
   choix:[{t:'« Gardez votre amnistie. Nous prenons l’eau, et nous payons. »',suite:[['L’habitant','Payer ? … Bon. Mais partez avant la milice.']]}]}],
 groupes:[{f:.45,cote:1,m:['homme_chemise','jeune_pagne'],phrases:['Ici, personne ne demande d’où tu viens.','Le capitaine a dit : pas de fouet sur ce navire. Jamais.']}],
 quete:Q593('Les barriques d’eau',.5,-1,[['Misson','Une source fraîche : on remplit les barriques avant le soir.']],[{t:'Remplir les barriques',suite:[['Misson','✅ Les navires faisaient de l’eau aux ravines de Bourbon : l’aiguade était la raison même de l’escale.']]}],{vivres:1},'Les barriques sont pleines.')});
sc581Def('epc327_misson_2',{part:.4,
 pnj:[{n:'Un marchand gujarati',m:'indien',f:.22,cote:1,ecoute:1,lignes:[
   ['Le marchand','Toiles de Surate, riz, épices. Je prends l’or, ou l’argent d’Espagne. ✅ Les piastres couraient dans toute la mer des Indes.'],
   ['Misson','Et des hommes ? On nous en a proposé, plus au nord.']],
   choix:[{t:'« Pas d’hommes. Jamais. Seulement des toiles et du riz. »',suite:[['Le marchand','Vous êtes des forbans étranges, capitaine.']],fx:{coh:2},log:'Libertalia refuse la traite, même au marché des boutres.'}]},
  {n:'Un guetteur de l’anse',m:'jeune_pagne',f:.62,cote:-1,ecoute:1,lignes:[
   ['Le guetteur','Capitaine ! Des cavaliers sur la crête. La milice sait pour l’anse.'],
   ['Misson','Qui l’a dit ?']],
   choix:[{t:'« Peu importe. On charge et on lève l’ancre avant la nuit. »',suite:[['Le guetteur','Les boutres partent aussi. On se retrouvera à Sainte-Marie.']],fx:{traque:-1},log:'Misson quitte l’anse avant la milice.'}]}],
 groupes:[{f:.45,cote:1,m:['homme_chemise','indienne'],phrases:['Des boutres de Zanzibar, de Surate… La mer entière vient ici.','Le capitaine paie tout. Un forban qui paie !']}],
 quete:Q593('Le cap du retour',.5,-1,[['Misson','Le pilote swahili connaît les vents : la mousson tourne bientôt.']],[{t:'Écouter le pilote',suite:[['Misson','✅ Les boutres suivaient la mousson : vers l’Afrique avec la mousson du nord-est (novembre-mars), retour avec celle du sud-ouest (avril-septembre).']]}],{},'Misson apprend la route de la mousson.')});
// Andrianaivo portait le modèle « homme_chemise », dont le lamba blanc pend raide devant lui comme une planche (il n'est pas animé
// avec le corps) : il prend le modèle des chefs marrons (pagne et baudrier), qui bouge avec lui.
try{PAS327.roiElu.h.m='p1a_chasseur'}catch(e){}
