// ===== p596 : les utopies coloniales parlent aussi (Aurore, Félicité, Clémence, Nanon) =====
// Personnages et dialogues inventés 🎮 ; le décor historique qu'ils évoquent est signalé (✅ / 🗣).
const Q596=(t,f,cote,lignes,choix,fx,log)=>({t,f,cote,ecart:8,lignes,choix,fx,log});
const S596=(k,o)=>sc581Def('epc327_'+k,Object.assign({part:.4},o));
// ---------- Aurore Lebon ----------
S596('aurore_0',{pnj:[
 {n:'Le vieux bedeau',m:'vieux',f:.2,cote:1,ecoute:1,lignes:[['Le bedeau','Le fantôme de Louis Payen ? Mademoiselle, il est mort depuis cent ans. On dit qu’il erre au bord de l’étang, là où les premiers ont vécu dans la grotte. 🗣'],['Le bedeau','On dit aussi qu’il cherche les Malgaches partis dans la montagne.']],
  choix:[{t:'« Il les cherche, ou il leur demande pardon ? »',suite:[['Le bedeau','… Voilà une question qu’on ne pose pas à l’église.']]}]},
 {n:'Un officier de marine',m:'jeune_colon',f:.6,cote:-1,ecoute:1,lignes:[['L’officier','Vous lisez Raynal ? L’« Histoire des deux Indes » ? ✅ À Paris, on la brûlera bientôt. Il y écrit que l’esclavage est un crime.'],['L’officier','Je vous en prête un tome, si vous le cachez bien.']],
  choix:[{t:'« Je le lirai, et je le prêterai à mon tour. »',suite:[['L’officier','✅ L’ouvrage sera condamné et brûlé en 1781. Il circulera d’autant plus.']],fx:{},log:'Aurore lit Raynal.'}]}],
 groupes:[{f:.42,cote:1,m:['colone','servante'],phrases:['La petite Lebon lit des livres de Paris…','Elle parle aux esclaves comme à des voisins.']}],
 quete:Q596('Le cimetière marin',.5,-1,[['Aurore','Les tombes au bord de la mer, et plus loin, celles qu’on ne nomme pas.']],[{t:'S’y arrêter',suite:[['Aurore','✅ Le cimetière marin de Saint-Paul garde, dit-on, la tombe de La Buse ; en 2007, un cimetière d’esclaves a été découvert sur ce rivage.']]}],{},'Aurore au cimetière marin.')});
S596('aurore_1',{pnj:[
 {n:'Un affranchi armé',m:'homme_chemise',f:.2,cote:1,ecoute:1,lignes:[['L’affranchi','Mademoiselle Lebon, la milice des planteurs se rassemble sur la place. Ils veulent rétablir l’ordre ancien.'],['L’affranchi','Vous êtes avec nous ?']],
  choix:[{t:'« Je suis avec la loi de 1794 : personne n’appartient à personne. »',suite:[['L’affranchi','Alors venez : il faut parler aux soldats avant qu’ils tirent.']],fx:{coh:2},log:'Aurore prend le parti des affranchis.'}]},
 {n:'Son père',m:'p7_colon',f:.6,cote:-1,ecoute:1,lignes:[['Son père','Aurore, rentre ! Tu nous ruines. Sans esclaves, plus de café, plus rien.'],['Aurore','Il y aura des salaires, des contrats. Les autres pays y arriveront.']],
  choix:[{t:'« Je ne rentrerai pas. »',suite:[['Son père','… Alors ne reviens pas.'],['(Le jeu)','🎮 Utopie : dans l’histoire réelle, la colonie refuse l’abolition de 1794, et l’esclavage dure jusqu’en 1848. ✅']]}]}],
 groupes:[{f:.42,cote:1,m:['jeune_pagne','femme_travail'],phrases:['Libres depuis trois mois… et déjà ils veulent nous reprendre.','La demoiselle des livres est venue avec nous.']}],
 quete:Q596('Le texte de la loi',.5,-1,[['Aurore','Une copie du décret, à lire sur la place.']],[{t:'La lire à voix haute',suite:[['Aurore','✅ Le décret du 16 pluviôse an II (4 février 1794).']]}],{coh:1},'Aurore lit le décret.')});
// ---------- Félicité, 1940-1942 ----------
S596('maquis_0',{pnj:[
 {n:'Une boulangère',m:'femme_travail',f:.2,cote:1,ecoute:1,lignes:[['La boulangère','Plus de farine, Félicité. Le blocus des Anglais : plus un navire n’entre. ✅ On fait du pain de manioc.'],['La boulangère','Et le gouverneur fait arrêter ceux qui écoutent la radio de Londres.']],
  choix:[{t:'« Donne-moi ce que tu peux. C’est pour des gens qui se cachent. »',suite:[['La boulangère','Je n’ai rien entendu. Prends.']],fx:{vivres:1},log:'Félicité porte du pain aux réfractaires.'}]},
 {n:'Un gendarme',m:'milicien',f:.6,cote:-1,ecoute:1,lignes:[['Le gendarme','Où allez-vous si tôt, madame l’institutrice ?'],['Félicité','Voir une famille d’élèves, dans les Hauts.']],
  choix:[{t:'Rester calme et montrer le cahier d’école',suite:[['Le gendarme','… Passez. Mais le gouverneur Aubert a l’œil sur les instituteurs. ✅']]},{t:'Partir en courant',suite:[['Le gendarme','Halte !']],fx:{traque:2},log:'Félicité est repérée.'}]}],
 groupes:[{f:.42,cote:1,m:['homme_chemise','p6_enfant'],phrases:['On dit que l’île de France… non, Maurice, est restée avec les Anglais.','Maîtresse, pourquoi on n’a plus de riz ?']}],
 quete:Q596('Le poste de radio',.5,-1,[['Félicité','Un poste de radio caché sous un sac de grains, chez un planteur ami.']],[{t:'Écouter Londres, bas',suite:[['Félicité','✅ Écouter la BBC est interdit par le régime de Vichy.']]}],{},'Félicité écoute la radio de Londres.')});
S596('maquis_1',{pnj:[
 {n:'Un réfractaire',m:'jeune_pagne',f:.2,cote:1,ecoute:1,lignes:[['Le réfractaire','Ils ont pris Paul hier. Les gendarmes montent par la route des Plaines.'],['Le réfractaire','Il faut changer de cachette avant ce soir.']],
  choix:[{t:'« La forêt de Bébour. Personne n’y va sans guide. »',suite:[['Le réfractaire','Bébour… Les marrons s’y cachaient déjà. 🗣']],fx:{traque:-1},log:'Les réfractaires gagnent la forêt.'}]},
 {n:'Un vieux des Hauts',m:'vieux',f:.6,cote:-1,ecoute:1,lignes:[['Le vieux','Mon grand-père disait : dans les Hauts, on ne trouve que ceux qui veulent être trouvés.'],['Le vieux','Prenez le chemin des bœufs, il ne laisse pas de traces.']],
  choix:[{t:'« Merci. On reviendra vous dire. »',suite:[['Le vieux','Revenez libres, c’est tout ce que je demande.']]}]}],
 groupes:[{f:.42,cote:1,m:['femme_travail','homme_chemise'],phrases:['Le maquis des Hauts, comme au temps des marrons.','Il paraît qu’un navire de la France libre viendra.']}],
 quete:Q596('Le message caché',.5,-1,[['Félicité','Un papier roulé dans une tige de bambou : les noms de ceux qu’il faut prévenir.']],[{t:'Le brûler après l’avoir lu',suite:[['Félicité','On n’écrit rien qui puisse être pris.']]}],{traque:-1},'Le message est détruit.')});
S596('maquis_2',{pnj:[
 {n:'Un marin du port',m:'homme_chemise',f:.2,cote:1,ecoute:1,lignes:[['Le marin','Le Léopard, un contre-torpilleur de la France libre, devant Saint-Denis ! ✅ (28 novembre 1942)'],['Le marin','Ça a tiré un peu à la Pointe des Galets. Le gouverneur va céder.']],
  choix:[{t:'« Alors on descend le voir. »',suite:[['Le marin','Toute la ville descend au barachois.']]}]},
 {n:'Un ancien réfractaire',m:'jeune_pagne',f:.6,cote:-1,ecoute:1,lignes:[['L’ancien réfractaire','Félicité ! On est libres de descendre. Plus besoin de se cacher.'],['Félicité','Et ceux qui sont morts ? On dira leurs noms.']],
  choix:[{t:'« On dira leurs noms, à l’école. »',suite:[['L’ancien réfractaire','✅ Le 30 novembre 1942, La Réunion se rallie à la France libre.']],fx:{coh:2},log:'1942 : l’île se rallie à la France libre.'}]}],
 groupes:[{f:.42,cote:1,m:['femme_travail','servante'],phrases:['La Marseillaise sur le barachois !','Le riz va revenir, maintenant ?']}],
 quete:Q596('Le drapeau',.5,-1,[['Félicité','Un drapeau à croix de Lorraine, cousu en cachette.']],[{t:'Le hisser',suite:[['Félicité','La croix de Lorraine, signe de la France libre. ✅']]}],{coh:1},'Le drapeau de la France libre.')});
// ---------- Clémence Rivière, l'archiviste ----------
S596('archives_0',{pnj:[
 {n:'Le greffier',m:'pretre',f:.2,cote:1,ecoute:1,lignes:[['Le greffier','Ce vieux coffre ? Des papiers du premier peuplement. Personne ne les lit plus.'],['Clémence','Des mariages entre Français et Malgaches… Des Malgaches venus libres avec Payen.']],
  choix:[{t:'« Ces papiers disent que tout aurait pu commencer autrement. »',suite:[['Le greffier','✅ Les premiers registres de Bourbon mentionnent des mariages mixtes, avant que l’esclavage ne s’impose.']]}]},
 {n:'Une vieille Malgache affranchie',m:'vieille',f:.6,cote:-1,ecoute:1,lignes:[['La vieille','Ma grand-mère était de ceux de 1663. Elle disait qu’on leur avait promis d’être des « serviteurs », pas des esclaves.'],['La vieille','Mais les papiers, c’est vous qui les gardez.']],
  choix:[{t:'« Je recopierai tout, pour que ça reste. »',suite:[['La vieille','Recopie mon nom aussi.']],fx:{coh:1},log:'Clémence recopie les premiers registres.'}]}],
 groupes:[{f:.42,cote:1,m:['colone','homme_chemise'],phrases:['Elle passe ses jours dans la poussière du greffe.','Ces papiers-là, certains aimeraient qu’ils brûlent.']}],
 quete:Q596('L’encre',.5,-1,[['Clémence','Il faut de l’encre : de la noix de galle et du fer, ou de la suie et de la gomme.']],[{t:'En préparer',suite:[['Clémence','L’encre ferro-gallique, celle des archives anciennes. ✅']]}],{},'Clémence prépare l’encre.')});
S596('archives_1',{pnj:[
 {n:'Un fonctionnaire impérial',m:'jeune_colon',f:.2,cote:1,ecoute:1,lignes:[['Le fonctionnaire','L’île s’appelle maintenant île Bonaparte. ✅ (1806) On range, on trie. Ce vieux coffre sera « allégé ».'],['Clémence','Alléger, c’est brûler.']],
  choix:[{t:'« Laissez-moi d’abord tout recopier. »',suite:[['Le fonctionnaire','Vous avez un mois.']]}]},
 {n:'Son allié des Hauts',m:'homme_chemise',f:.6,cote:-1,ecoute:1,lignes:[['L’allié','Donne-moi les copies. Dans les Hauts, personne ne viendra les chercher.'],['Clémence','Si on les trouve chez toi…']],
  choix:[{t:'« Prends-les. Cache-les dans la paille du toit. »',suite:[['L’allié','Les cases des Hauts gardent bien les secrets.']],fx:{coh:1},log:'Les copies partent dans les Hauts.'}]}],
 groupes:[{f:.42,cote:1,m:['colone','p7_colon'],phrases:['Île Bonaparte… on ne s’y fera jamais.','Le préfet veut des archives « propres ».']}],
 quete:Q596('La copie',.5,-1,[['Clémence','Une page de plus, avant la nuit.']],[{t:'Recopier',suite:[['Clémence','🎮 Clémence et son coffre sont inventés ; les archives coloniales, elles, ont souffert des déménagements et des cyclones. ✅']]}],{},'Une page recopiée.')});
S596('archives_2',{pnj:[
 {n:'Un soldat anglais',m:'soldat_en',f:.2,cote:1,ecoute:1,lignes:[['Le soldat','Halt! What’s in the crate? … Papers? Old papers?'],['Clémence','Des registres. Rien qui vous intéresse.']],
  choix:[{t:'« Des registres de baptême. Pour les familles. »',suite:[['Le soldat','… Go on, then.'],['(Le jeu)','✅ Les Anglais occupent l’île de 1810 à 1815.']]}]},
 {n:'Un batelier du barachois',m:'jeune_pagne',f:.6,cote:-1,ecoute:1,lignes:[['Le batelier','On dit que des caisses de papiers partent vers l’île de France sur les navires anglais, et que certaines ne reviendront jamais. 🗣'],['Clémence','Alors celles-ci restent ici.']],
  choix:[{t:'« Aide-moi à les cacher sous les sacs de sel. »',suite:[['Le batelier','Les Anglais ne fouillent pas le sel.']],fx:{coh:1},log:'Des caisses d’archives restent dans l’île.'}]}],
 groupes:[{f:.42,cote:1,m:['colone','servante'],phrases:['Les Anglais sont polis, mais ils comptent tout.','Le café, le sucre, les papiers : tout part.']}],
 quete:Q596('La caisse cachée',.5,-1,[['Clémence','La dernière caisse, sous les sacs.']],[{t:'Vérifier',suite:[['Clémence','Tout y est.']]}],{},'La caisse est cachée.')});
// ---------- Nanon, la fille du cryptogramme ----------
S596('crypto334_0',{pnj:[
 {n:'Une autre servante',m:'servante',f:.2,cote:1,ecoute:1,lignes:[['La servante','Nanon, reste à côté de moi. Les maîtres ont dit qu’on verrait comment finissent ceux qui volent le roi.'],['La servante','C’est La Buse. Le forban. ✅ (7 juillet 1730)']],
  choix:[{t:'« Je veux voir. »',suite:[['La servante','Ne regarde pas trop. Ça te restera.']]}]},
 {n:'Un vieux pêcheur',m:'vieux',f:.6,cote:-1,ecoute:1,lignes:[['Le pêcheur','Tu as ramassé le papier qu’il a jeté ? 🗣 Cache-le. Si le juge le sait, il te le prend.'],['Nanon','Je ne sais pas lire.']],
  choix:[{t:'« Alors j’apprendrai. »',suite:[['Le pêcheur','Apprendre à lire, toi ? … Ça serait le plus grand trésor de tous.']],fx:{},log:'Nanon garde le papier.'}]}],
 groupes:[{f:.42,cote:1,m:['colone','homme_chemise'],phrases:['Il a crié quelque chose en tombant…','Un trésor ! Il a parlé d’un trésor !']}],
 quete:Q596('Le papier',.5,-1,[['Nanon','Le papier, plié dans le tablier.']],[{t:'Le cacher',suite:[['Nanon','🎮 Nanon est inventée. Le cryptogramme attribué à La Buse circule encore, sans preuve qu’il soit de lui. 🗣']]}],{},'Le papier est caché.')});
S596('crypto334_1',{pnj:[
 {n:'Le prêtre',m:'pretre',f:.2,cote:1,ecoute:1,lignes:[['Le prêtre','Le soir, après les vêpres. Une lettre par nuit. Et tu n’en parles à personne.'],['Nanon','Pourquoi m’apprenez-vous, mon père ?']],
  choix:[{t:'« Parce que vous croyez que je peux. »',suite:[['Le prêtre','Parce que Dieu n’a pas fait les lettres pour les seuls maîtres.']]}]},
 {n:'Sa mère',m:'femme_travail',f:.6,cote:-1,ecoute:1,lignes:[['Sa mère','Si le maître apprend que tu lis, ce sera le fouet. Pour toi, et pour le prêtre.'],['Nanon','Alors il ne l’apprendra pas.']],
  choix:[{t:'« Un jour, je lirai pour toi aussi. »',suite:[['Sa mère','… Lis-moi d’abord mon nom.']],fx:{coh:1},log:'Nanon apprend à lire.'}]}],
 groupes:[{f:.42,cote:1,m:['servante','vieille'],phrases:['Elle sort la nuit, la petite Nanon…','On dit qu’elle va à l’église. La nuit ?']}],
 quete:Q596('L’alphabet',.5,-1,[['Nanon','Des lettres tracées dans la cendre, effacées au matin.']],[{t:'Réciter',suite:[['Nanon','A, B, C… et les chiffres du papier.']]}],{},'Nanon récite l’alphabet.')});
S596('crypto334_2',{pnj:[
 {n:'Le notaire',m:'p7_colon',f:.2,cote:1,ecoute:1,lignes:[['Le notaire','Racheter la liberté de trois personnes ? Il faut payer le prix au maître, et l’autorisation du gouverneur. ✅'],['Le notaire','Et une taxe. D’où vient cet or, mademoiselle ?']],
  choix:[{t:'« D’un héritage. »',suite:[['Le notaire','… Un héritage. Bien. Signez ici.']]}]},
 {n:'Une femme rachetée',m:'femme_drapee',f:.6,cote:-1,ecoute:1,lignes:[['La femme','Libre… avec un papier qui le dit. Nanon, pourquoi moi ?'],['Nanon','Parce que je te connaissais. Et demain, ce sera un autre.']],
  choix:[{t:'« Le gouverneur veut saisir l’or : il faut faire vite. »',suite:[['La femme','Alors cours chez le notaire. Moi, je préviens les autres.']],fx:{coh:2},log:'Nanon rachète des libertés.'}]}],
 groupes:[{f:.42,cote:1,m:['servante','homme_chemise'],phrases:['Une servante qui rachète des esclaves !','D’où sort son or ? Le gouverneur veut le savoir.']}],
 quete:Q596('L’acte',.5,-1,[['Nanon','L’acte d’affranchissement, signé, scellé.']],[{t:'Le lire à voix haute',suite:[['Nanon','✅ À Bourbon, l’affranchissement demandait l’accord des autorités ; il restait rare avant 1848.']]}],{},'Un acte de liberté.')});
