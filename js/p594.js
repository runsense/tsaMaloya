// ===== p594 : les épopées historiques parlent (La Bourdonnais, corsaires, traite et abolition, Compagnie et café) =====
// Témoins inventés 🎮 ; ce qu'ils racontent suit les faits (✅ archives et histoire, 🗣 tradition).
const Q594=(t,f,cote,lignes,choix,fx,log)=>({t,f,cote,ecart:8,lignes,choix,fx,log});
const S594=(k,o)=>sc581Def('epc327_'+k,Object.assign({part:.4},o));
// ---------- La Bourdonnais ----------
S594('bourdonnais_0',{pnj:[
 {n:'Un pêcheur de Saint-Denis',m:'vieux',f:.2,cote:1,ecoute:1,lignes:[['Le pêcheur','Tu as vu ? Le grand vaisseau portugais, démâté par la tempête, est venu mouiller en rade pour réparer. On dit qu’il porte l’ancien vice-roi des Indes et l’archevêque de Goa. ✅'],['Le pêcheur','Et ce matin, deux navires sans pavillon sont entrés dans la baie…']],
  choix:[{t:'« Des forbans. Il faut prévenir le gouverneur. »',suite:[['Le pêcheur','Le gouverneur ? Il n’a pas un canon qui porte jusque-là. Regarde plutôt.']]},{t:'« On regarde, et on se tait. »',suite:[['Le pêcheur','Sage. Les forbans paient bien ceux qui se taisent.']]}]},
 {n:'Une femme sur la plage',m:'colone',f:.62,cote:-1,ecoute:1,lignes:[['La femme','C’est La Buse, et l’Anglais Taylor. Ils ont pris le portugais presque sans combat : démâté par la tempête, il ne pouvait ni fuir ni manœuvrer. ✅'],['La femme','On parle d’or, de diamants, d’une grande croix d’or de Goa… On en parlera encore dans trois siècles.']],
  choix:[{t:'« Et nous, qui nous défend contre eux ? »',suite:[['La femme','Personne. La mer est à eux. Il faudra un vrai gouverneur, avec des navires.']],fx:{},log:'1721 : la Vierge du Cap prise en rade de Saint-Denis.'}]}],
 groupes:[{f:.42,cote:1,m:['homme_chemise','servante'],phrases:['Les forbans descendent parfois à Saint-Paul, ils achètent tout au double.','Certains se rangent et cultivent : le gouverneur leur donne l’amnistie.']}],
 quete:Q594('Une piastre dans le sable',.5,-1,[['Le héros','Une pièce d’argent, à moitié dans le sable : une piastre espagnole.']],[{t:'La ramasser',suite:[['Le héros','✅ En 1985, un vrai trésor de piastres espagnoles de cette époque a été trouvé à Saint-Paul.']]}],{},'Une piastre ramassée sur la plage.')});
S594('bourdonnais_1',{pnj:[
 {n:'Un milicien de garde',m:'milicien',f:.2,cote:1,ecoute:1,lignes:[['Le milicien','Reculez ! On l’a pris à Madagascar, on l’a ramené ici pour le juger. Olivier Levasseur, dit La Buse. ✅'],['Le milicien','Le conseil l’a condamné. Aujourd’hui, 7 juillet, il est pendu.']],
  choix:[{t:'« Pourquoi lui, et pas les autres forbans ? »',suite:[['Le milicien','Les autres ont accepté l’amnistie et sont devenus habitants. Lui a continué.']]}]},
 {n:'Une vieille femme',m:'vieille',f:.62,cote:-1,ecoute:1,lignes:[['La vieille','On dit qu’au pied de la potence, il a jeté un papier dans la foule : « Mon trésor à qui saura le prendre ! » 🗣'],['La vieille','Personne ne sait lire ce papier. Des gens chercheront ce trésor pendant des siècles.']],
  choix:[{t:'« Une légende, ou la vérité ? »',suite:[['La vieille','La pendaison, tout le monde l’a vue. Le papier… c’est ce qu’on raconte.']],fx:{},log:'1730 : La Buse pendu à Saint-Paul.'}]}],
 groupes:[{f:.42,cote:1,m:['p7_colon','servante'],phrases:['Sa tombe sera au cimetière marin, au bord de la mer.','Avec lui, c’est la fin des forbans à Bourbon.']}],
 quete:Q594('Le papier',.5,-1,[['La passante','Un bout de papier couvert de signes, tombé dans la poussière.']],[{t:'Le regarder',suite:[['La passante','Des lettres en forme de dessins… Le « cryptogramme de La Buse » circule encore aujourd’hui, sans preuve qu’il soit de lui. 🗣']]}],{},'On a vu le « cryptogramme ».')});
S594('bourdonnais_2',{pnj:[
 {n:'Un ingénieur venu avec lui',m:'jeune_colon',f:.2,cote:1,ecoute:1,lignes:[['L’ingénieur','Le gouverneur général veut tout : un port de guerre à l’île de France, des chantiers, des routes, des moulins. ✅'],['L’ingénieur','Ici, à Bourbon, il veut du blé, du riz, du café : de quoi nourrir l’île sœur et ses navires.']],
  choix:[{t:'« Bourbon, le grenier des Mascareignes. »',suite:[['L’ingénieur','C’est ce qu’il dit, oui. Et ce grenier, ce sont les esclaves qui le remplissent.']]}]},
 {n:'Un esclave porteur',m:'homme_chemise',f:.62,cote:-1,ecoute:1,lignes:[['Le porteur','On porte les malles du nouveau gouverneur depuis le barachois. Il y en a pour toute la journée.'],['Le porteur','Il dit qu’on fera des routes. Ce sont nos bras qui les feront.']],
  choix:[{t:'Le remercier et prendre une malle soi-même',suite:[['Le porteur','… Un gouverneur qui porte ? Je n’avais jamais vu ça.']],fx:{},log:'Un geste rare du gouverneur.'},{t:'Passer sans un mot',suite:[['Le porteur','(Il reprend sa charge.)']]}]}],
 groupes:[{f:.42,cote:1,m:['p7_colon','colone'],phrases:['Mahé de La Bourdonnais… un Malouin, un marin.','Il va tout changer, ou tout épuiser.']}],
 quete:Q594('Le plan du port',.5,-1,[['La Bourdonnais','Un barachois trop étroit : à Saint-Denis, les navires mouillent au large, la mer est dure.']],[{t:'Noter pour le rapport',suite:[['La Bourdonnais','✅ Faute de port abrité, Bourbon reste une île de rades ; le port de guerre sera à Port-Louis.']]}],{},'La Bourdonnais note l’absence de port.')});
S594('bourdonnais_3',{pnj:[
 {n:'Le greffier',m:'pretre',f:.2,cote:1,ecoute:1,lignes:[['Le greffier','Les papiers du conseil quittent Saint-Paul pour Saint-Denis. Désormais, c’est ici, la capitale. ✅ (1738)'],['Le greffier','Les gens de Saint-Paul ne sont pas contents.']],
  choix:[{t:'« Le gouverneur l’a décidé : on s’y fera. »',suite:[['Le greffier','Les gens de Saint-Paul s’en souviendront longtemps.']]}]},
 {n:'Une servante du gouvernement',m:'servante',f:.62,cote:-1,ecoute:1,lignes:[['La servante','Monsieur… une lettre de l’île de France. Elle est bordée de noir.'],['La Bourdonnais','Marie-Anne…']],
  choix:[{t:'Lire la lettre, puis retourner aux chantiers',suite:[['La servante','✅ Sa femme meurt à l’île de France la même année. Il reprend le travail.']],fx:{},log:'1738 : Saint-Denis capitale ; deuil de La Bourdonnais.'}]}],
 groupes:[{f:.42,cote:1,m:['homme_chemise','jeune_pagne'],phrases:['Des magasins, des casernes, un hôpital… on n’arrête plus de bâtir.','Les esclaves du roi font les chantiers.']}],
 quete:Q594('Le chantier des magasins',.5,-1,[['La Bourdonnais','Les magasins de la Compagnie : on y garde le grain pour les navires.']],[{t:'Inspecter',suite:[['La Bourdonnais','✅ Routes, moulins, magasins : son gouvernement transforme les deux îles (1735-1746).']]}],{},'Les magasins sont inspectés.')});
// ---------- Corsaires et Anglais ----------
S594('corsaires_0',{pnj:[
 {n:'Le second du navire',m:'homme_chemise',f:.2,cote:1,ecoute:1,lignes:[['Le second','Nous avons nos lettres de marque, signées : nous ne sommes pas des pirates. ✅'],['Le second','Un corsaire attaque les navires ennemis avec la permission de son pays, en temps de guerre. Un pirate attaque tout le monde, pour lui seul.']],
  choix:[{t:'« Et si la paix est signée ? »',suite:[['Le second','Alors on rentre. Celui qui continue devient pirate, et on le pend.']]}]},
 {n:'Un vieux corsaire',m:'pirate1720',f:.62,cote:-1,ecoute:1,lignes:[['Le vieux','Tu as entendu ? Surcouf a pris le Kent, un grand vaisseau anglais de la Compagnie des Indes, dans le golfe du Bengale. ✅ (octobre 1800)'],['Le vieux','À l’abordage, à un contre deux. Les prises reviennent vendues à l’île de France et à Bourbon.']],
  choix:[{t:'« Je m’engage. »',suite:[['Le vieux','Alors apprends à monter à l’abordage sans lâcher ton sabre.']],fx:{},log:'Un corsaire de Bourbon s’engage.'}]}],
 groupes:[{f:.42,cote:1,m:['homme_chemise','servante'],phrases:['Les prises anglaises remplissent les magasins de Saint-Paul.','Les Anglais finiront par venir chercher leurs navires…']}],
 quete:Q594('Le sabre d’abordage',.5,-1,[['Le corsaire','Un sabre court, lourd, pour le pont des navires.']],[{t:'Le prendre',suite:[['Le corsaire','Sur un pont encombré, une lame courte vaut mieux qu’une longue.']]}],{},'Un sabre d’abordage.')});
S594('corsaires_1',{pnj:[
 {n:'Un esclave de la batterie',m:'jeune_pagne',f:.2,cote:1,ecoute:1,lignes:[['L’esclave','Les Anglais ! Ils ont débarqué à la Pointe des Galets cette nuit, des centaines. Ils marchent sur Saint-Paul. ✅ (septembre 1809)'],['L’esclave','Les batteries de la baie tombent une à une.']],
  choix:[{t:'« Cours prévenir Saint-Denis par le chemin des Anglais. »',suite:[['L’esclave','Par la Montagne… j’y serai avant la nuit.']]}]},
 {n:'Un officier de milice',m:'milicien',f:.62,cote:-1,ecoute:1,lignes:[['L’officier','Ils viennent pour les navires que nos corsaires ont pris. Ils les reprennent, ils brûlent les magasins, puis ils rembarquent.'],['L’officier','L’an prochain, ils reviendront pour garder l’île. ✅ (1810)']],
  choix:[{t:'« Alors on sauve ce qu’on peut des magasins. »',suite:[['L’officier','Les sacs de riz d’abord : sans eux, la ville a faim.']],fx:{},log:'1809 : le raid anglais sur Saint-Paul.'}]}],
 groupes:[{f:.42,cote:1,m:['colone','servante'],phrases:['Ils disent que des habitants ont guidé les Anglais…','Madame Desbassayns ouvre ses magasins aux blessés, dit-on. 🗣']}],
 quete:Q594('Les sacs de riz',.5,-1,[['Le milicien','Des sacs de riz devant le magasin en feu.']],[{t:'Les mettre à l’abri',suite:[['Le milicien','Bourbon importait du riz de l’Inde et de Madagascar : le perdre, c’était la disette.']]}],{vivres:2},'Le riz est sauvé.')});
// ---------- Traite illégale, 1796, 1848 ----------
S594('traite_0',{pnj:[
 {n:'Un douanier honnête',m:'milicien',f:.2,cote:1,ecoute:1,lignes:[['Le douanier','La traite est interdite depuis 1817. Mais regarde : un navire sans feux au large de l’anse. ✅'],['Le douanier','Ils débarquent les captifs la nuit, et les habitations les déclarent « nés dans l’île ».']],
  choix:[{t:'« On ira constater au matin, avec des témoins. »',suite:[['Le douanier','Avec des témoins… et le tribunal les relâchera peut-être quand même. Mais on essaiera.']]}]},
 {n:'Un captif débarqué',m:'jeune_pagne',f:.62,cote:-1,ecoute:1,lignes:[['Le captif','(Il parle une langue que vous ne comprenez pas. Il montre la mer, puis ses chevilles marquées par les fers.)'],['Le héros','Il vient de l’Afrique de l’Est, ou de Madagascar. Il ne sait pas où il est.']],
  choix:[{t:'Lui donner de l’eau, et le cacher jusqu’au matin',suite:[['Le héros','Au matin, il sera un témoin : la preuve d’une traite interdite.']],fx:{coh:1},log:'Un captif de la traite illégale est mis à l’abri.'}]}],
 groupes:[{f:.42,cote:1,m:['homme_chemise','p7_colon'],phrases:['Tout le monde sait. Personne ne dit rien.','Le sucre demande des bras, et la loi est loin.']}],
 quete:Q594('Le registre du navire',.5,-1,[['Le héros','Un registre oublié sur la plage : des chiffres, des dates, des noms de ports.']],[{t:'Le garder pour le tribunal',suite:[['Le héros','✅ Des milliers de captifs arrivent illégalement à Bourbon entre 1817 et les années 1830.']]}],{},'Une preuve de traite illégale.')});
S594('traite_1',{pnj:[
 {n:'Un habitant furieux',m:'p7_colon',f:.2,cote:1,ecoute:1,lignes:[['L’habitant','Les envoyés de Paris, Baco et Burnel, viennent nous annoncer la fin de l’esclavage. ✅ (1796) L’assemblée coloniale ne les laissera pas faire.'],['L’habitant','On va les rembarquer, de force s’il le faut.']],
  choix:[{t:'« La loi de la République vaut ici aussi. »',suite:[['L’habitant','Pas ici. Pas tant que nous tenons l’assemblée.']]},{t:'Se taire',suite:[['L’habitant','Vous verrez : ils ne resteront pas trois jours.']]}]},
 {n:'Une esclave du port',m:'servante',f:.62,cote:-1,ecoute:1,lignes:[['L’esclave','Ils disent que Paris nous a faits libres depuis deux ans. Personne ici ne nous l’a dit.'],['L’esclave','Et s’ils rembarquent les envoyés, est-ce qu’on reste libres quand même ?']],
  choix:[{t:'« La loi existe. Il faut qu’elle arrive jusqu’à vous. »',suite:[['L’esclave','… Alors on attendra encore. Mais on sait, maintenant.']],fx:{},log:'1796 : l’abolition de 1794 n’est pas appliquée.'}]}],
 groupes:[{f:.42,cote:1,m:['homme_chemise','colone'],phrases:['Rembarqués en quelques jours ! ✅','À Paris, ils sont furieux, mais Paris est loin.']}],
 quete:Q594('Le décret affiché',.5,-1,[['Le héros','Un placard arraché du mur : « Décret du 16 pluviôse an II »…']],[{t:'Le recoller',suite:[['Le héros','✅ Le 4 février 1794 (16 pluviôse an II), la Convention abolit l’esclavage. Bourbon et l’île de France refusent de l’appliquer.']]}],{},'Le décret de 1794 est relu.')});
S594('traite_2',{pnj:[
 {n:'Un homme affranchi',m:'homme_chemise',f:.2,cote:1,ecoute:1,lignes:[['L’homme','Le commissaire Sarda Garriga est arrivé le 13 octobre. Il dit : la liberté le 20 décembre. ✅'],['L’homme','Mais il dit aussi : il faudra un contrat de travail, chez un patron. Sinon, vagabond.']],
  choix:[{t:'« Libre… et obligé de signer. »',suite:[['L’homme','Oui. La liberté, avec une chaîne plus longue. On verra.']]}]},
 {n:'Une femme de Saint-Denis',m:'femme_travail',f:.62,cote:-1,ecoute:1,lignes:[['La femme','Ce matin, sur la place, il a lu le décret. 62 000 personnes libres d’un coup. ✅ Ma mère a pleuré.'],['La femme','Elle a dit : « Mon nom, je le choisirai moi-même. »']],
  choix:[{t:'« Quel nom ? »',suite:[['La femme','✅ Les nouveaux libres reçoivent un nom de famille à l’état civil, souvent choisi par l’officier : certains portent encore aujourd’hui ces noms inventés.']],fx:{coh:2},log:'20 décembre 1848 : l’abolition.'}]}],
 groupes:[{f:.42,cote:1,m:['servante','jeune_pagne'],phrases:['Le 20 décembre ! On fêtera ça chaque année.','Les colons ont eu une indemnité. Nous, rien. ✅']}],
 quete:Q594('Le registre d’état civil',.5,-1,[['La femme','Le bureau de l’état civil : une file qui ne finit pas.']],[{t:'Attendre avec eux',suite:[['La femme','✅ Le 20 décembre est aujourd’hui un jour férié à La Réunion : la Fèt Kaf.']]}],{},'La file de l’état civil.')});
// ---------- Café, Compagnie et comptoirs ----------
S594('compagnie_0',{pnj:[
 {n:'Un agent de la Compagnie',m:'jeune_colon',f:.2,cote:1,ecoute:1,lignes:[['L’agent','Des plants de caféier, venus de Moka, au Yémen. ✅ (1715) La Compagnie veut que l’île devienne l’île du café.'],['L’agent','Chaque habitant devra en planter. Et pour planter, il faudra des bras.']],
  choix:[{t:'« Des bras… des esclaves. »',suite:[['L’agent','Oui. Beaucoup. La Compagnie en fera venir de Madagascar, d’Afrique, de l’Inde.']]}]},
 {n:'Un vieux colon des premiers temps',m:'vieux',f:.62,cote:-1,ecoute:1,lignes:[['Le vieux colon','Quand je suis arrivé, la forêt descendait jusqu’à la mer. Pour le café, on la brûle : le bois de couleur, les benjoins… tout part en fumée.'],['Le vieux colon','Et chaque navire amène des esclaves pour défricher. Nous n’étions qu’une poignée ; ils seront bientôt bien plus nombreux que nous.']],
  choix:[{t:'Écouter, sans rien dire',suite:[['Le vieux colon','✅ Avec le café, la population servile dépasse vite celle des colons.']],fx:{},log:'1715 : le café arrive, la traite s’emballe.'}]}],
 groupes:[{f:.42,cote:1,m:['p7_colon','colone'],phrases:['Le café de Bourbon se vendra à Paris !','Il faut des esclaves pour tout ça.']}],
 quete:Q594('Le premier plant',.5,-1,[['L’habitant','Un petit caféier dans une calebasse, à mettre en terre à l’ombre.']],[{t:'Le planter',suite:[['L’habitant','✅ Plus tard naîtra le « Bourbon pointu », une variété propre à l’île.']]}],{},'Le premier caféier est planté.')});
S594('compagnie_1',{pnj:[
 {n:'Un planteur de Saint-Leu',m:'p7_colon',f:.2,cote:1,ecoute:1,lignes:[['Le planteur','Les cyclones couchent les caféiers, les prix baissent. On dit qu’il faudra planter du girofle, ou des épices. ✅'],['Le planteur','Et les marrons descendent voler le grain.']],
  choix:[{t:'« Ils descendent parce qu’ils ont faim. »',suite:[['Le planteur','Ils descendent parce qu’ils sont marrons. … Enfin. Peut-être aussi.']]}]},
 {n:'Un petit habitant des Hauts',m:'homme_chemise',f:.62,cote:-1,ecoute:1,lignes:[['Le petit habitant','Moi, je n’ai que trois arpents et deux esclaves. Les grands domaines prennent toutes les bonnes terres.'],['Le petit habitant','Et quand un esclave part marron, la loi est dure : le fouet, et la fleur de lys au fer sur l’épaule. ✅ Beaucoup partent quand même.']],
  choix:[{t:'« Ils partent parce que la loi est dure. »',suite:[['Le petit habitant','… Peut-être. Mais ne le dites pas trop fort ici.']],fx:{},log:'La dure loi des caféières.'}]}],
 groupes:[{f:.42,cote:1,m:['p7_colon','colone'],phrases:['Le prix du café a encore baissé à Lorient.','La nuit, on entend le tambour dans les Hauts.']}],
 quete:Q594('Le grain qui sèche',.5,-1,[['Le planteur','L’aire de séchage, l’argamasse : on y étale le café au soleil.']],[{t:'Retourner le grain',suite:[['Le planteur','✅ L’argamasse : une aire maçonnée où le café sèche.']]}],{},'Le café sèche sur l’argamasse.')});
S594('compagnie_2',{pnj:[
 {n:'Un marchand de Pondichéry',m:'indien',f:.2,cote:1,ecoute:1,lignes:[['Le marchand','Des toiles bleues de Pondichéry, du riz du Bengale. Bourbon ne produit pas assez pour se nourrir. ✅'],['Le marchand','Et bientôt, on parle d’envoyer des travailleurs de l’Inde.']],
  choix:[{t:'« Des engagés. »',suite:[['Le marchand','✅ Après 1848, des dizaines de milliers d’engagés indiens arriveront sous contrat.']]}]},
 {n:'Un capitaine de la rade',m:'homme_chemise',f:.62,cote:-1,ecoute:1,lignes:[['Le capitaine','La guerre avec les Anglais rend la route des Indes dangereuse. On passe de nuit.'],['Le capitaine','Les corsaires de l’île de France nous protègent… quand ils ne sont pas eux-mêmes en chasse.']],
  choix:[{t:'« Je charge le riz, et je pars avant l’aube. »',suite:[['Le capitaine','Bon vent.']],fx:{vivres:1},log:'Le riz de l’Inde arrive.'}]}],
 groupes:[{f:.42,cote:1,m:['indienne','servante'],phrases:['Les toiles bleues, tout le monde en porte, ici.','Pondichéry, Mahé, Chandernagor : les comptoirs de France en Inde.']}],
 quete:Q594('Les balles de toile',.5,-1,[['Le marchand','Des balles de toile à compter avant de les porter au magasin.']],[{t:'Compter',suite:[['Le marchand','✅ Les « toiles bleues » de l’Inde servaient aussi de monnaie de traite.']]}],{},'Les toiles sont comptées.')});
