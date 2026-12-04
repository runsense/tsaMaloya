// ===== p595 : Madame Desbassayns et Michel Debré parlent aussi =====
// Mêmes règles (p581) : deux personnes à écouter (✦), un choix, des gens qui parlent d'elle ou de lui, une quête (✧).
// Témoins inventés 🎮 ; ce qu'ils disent suit l'histoire (✅) ou la tradition (🗣).
const Q595=(t,f,cote,lignes,choix,fx,log)=>({t,f,cote,ecart:8,lignes,choix,fx,log});
// ---------- Madame Desbassayns : l'habitation ----------
sc581Def('vieDesbassayns:0',{
 debut:'Le régisseur et le prêtre vous attendent (✦) : sur l’habitation, chaque jour commence par les comptes et par la messe.',
 pnj:[{n:'Le régisseur',m:'jeune_colon',f:.12,cote:1,ecoute:1,lignes:[
   ['Le régisseur','Madame, les comptes de la semaine. La nouvelle machine à vapeur du moulin a broyé deux fois plus de cannes. ✅ Vous êtes la première de l’île à en avoir une.'],
   ['Le régisseur','Mais trois hommes sont partis marrons cette nuit. Le commandeur demande ce qu’il faut faire quand on les reprendra.']],
   choix:[{t:'« Le fouet, comme le veut le règlement. »',suite:[['Le régisseur','Bien, madame.'],['(Le jeu)','✅ Le Code noir et les règlements de l’île autorisent le fouet et les fers. Dans la mémoire des descendants d’esclaves, Madame Desbassayns reste liée à cette dureté.']],fx:{},log:'Madame Desbassayns fait appliquer le règlement.'},
          {t:'« Qu’on les ramène sans les battre, et qu’on sache pourquoi ils sont partis. »',suite:[['Le régisseur','… Comme madame voudra. Le commandeur ne sera pas content.'],['(Le jeu)','🎮 Ce choix est celui du joueur. Ce que l’on sait d’elle tient en deux mémoires opposées.']],fx:{},log:'Madame Desbassayns demande pourquoi ils sont partis.'}]},
  {n:'Le prêtre de Saint-Paul',m:'pretre',f:.55,cote:-1,ecoute:1,lignes:[
   ['Le prêtre','Madame, les pauvres de Saint-Paul vous appellent la « seconde Providence ». ✅ Vous avez aidé les familles ruinées, et Saint-Paul lors de l’attaque anglaise de 1809.'],
   ['Le prêtre','Vous parlez d’une chapelle, ici, pour vos gens.']],
   choix:[{t:'« Elle se fera. »',suite:[['Le prêtre','✅ La Chapelle Pointue sera bâtie sur le domaine en 1841. Et la légende populaire dira, à l’inverse, que son âme brûle dans le volcan. 🗣 Deux mémoires d’une même femme.']],fx:{},log:'La chapelle du domaine.'}]}],
 groupes:[{f:.35,cote:1,m:['servante','servante'],phrases:['Madame veut le thé sur la varangue à quatre heures.','Elle sait tout, elle compte tout, chaque sac, chaque esclave.','Veuve à quarante-cinq ans, elle tient seule tout le domaine. ✅']}],
 quete:Q595('Le jardin',.4,-1,[['Madame Desbassayns','Les letchis sont en fleur. Le jardinier a planté des épices venues de l’île de France.']],[{t:'Faire le tour du jardin',suite:[['Madame Desbassayns','✅ Les jardins des habitations rassemblaient des plantes de toutes les colonies.']]}],{},'Le tour du jardin.')});
// ---------- Michel Debré : la campagne de 1963 ----------
sc581Def('vieDebre:0',{
 debut:'Deux personnes vous attendent sur votre chemin (✦) : en campagne, on écoute avant de parler.',
 pnj:[{n:'Un maire des Hauts',m:'homme_chemise',f:.15,cote:1,ecoute:1,lignes:[
   ['Le maire','Monsieur le député, chez nous il n’y a pas de route goudronnée, pas d’eau courante, et les enfants marchent deux heures pour l’école.'],
   ['Le maire','Vous avez promis la route du Littoral. ✅ Elle est ouverte cette année. Et pour les Hauts ?']],
   choix:[{t:'« Des routes, des écoles, des dispensaires : c’est la départementalisation qui doit les apporter. »',suite:[['Le maire','On l’attend depuis 1946, la départementalisation… ✅'],['(Le jeu)','✅ La Réunion est un département depuis 1946 ; les grands équipements arrivent surtout dans les années 1960-1970.']],fx:{},log:'Le député promet routes et écoles aux Hauts.'}]},
  {n:'Un jeune homme de Saint-Denis',m:'jeune_pagne',f:.58,cote:-1,ecoute:1,lignes:[
   ['Le jeune homme','On dit que vous allez envoyer des jeunes de l’île travailler en métropole. ✅ Le BUMIDOM, ils appellent ça.'],
   ['Le jeune homme','Et les enfants placés dans la Creuse, c’est vrai aussi ? ✅']],
   choix:[{t:'« L’île manque de travail ; la métropole en a. »',suite:[['Le jeune homme','Et nous, on part. Et on ne revient pas.'],['(Le jeu)','✅ Le BUMIDOM (1963-1981) organise l’émigration de dizaines de milliers de Réunionnais. De 1962 à 1984, plus de 2 000 enfants réunionnais sont déplacés vers des départements ruraux de métropole : les « Réunionnais de la Creuse ». En 2014, l’Assemblée nationale reconnaît la responsabilité morale de l’État.']],fx:{},log:'1963 : le BUMIDOM et les enfants de la Creuse.'}]}],
 groupes:[{f:.38,cote:1,m:['femme_travail','homme_chemise'],phrases:['Il vient de Paris, il a été Premier ministre du Général. ✅','Les autonomistes disent qu’il triche aux élections.','Les cases en tôle, la pluie, la boue… il verra.']}],
 quete:Q595('Le chantier du radier',.4,-1,[['Le collaborateur','Un radier coulé en béton, au fond de la ravine : la route passe dans l’eau quand il pleut.']],[{t:'Le regarder',suite:[['Le collaborateur','✅ Radiers et rampes en dalles de béton : les routes des années 1950-1960 dans les ravines.']]}],{},'Le radier en béton.')});
