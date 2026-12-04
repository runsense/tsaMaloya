// ===== p597 : les vies incarnées parlent (La Buse, Mussard, le gouverneur, le fuyard, la mère, la traque de 1752) =====
// Pour les vies de poursuite (le fuyard, la mère, la traque), une seule personne à écouter, au départ : la poursuite reste vive.
const Q597=(t,f,cote,lignes,choix,fx,log)=>({t,f,cote,ecart:8,lignes,choix,fx,log});
// ---------- La Buse ----------
sc581Def('vieBuse:0',{pnj:[
 {n:'John Taylor',m:'homme_chemise',f:.15,cote:1,ecoute:1,lignes:[['Taylor','Levasseur, regarde : le portugais est démâté, il ne peut ni fuir ni se battre. On l’aborde au jour.'],['La Buse','Il porte le vice-roi et l’archevêque de Goa, dit-on. ✅ Pas de massacre : on prend la cargaison, on laisse les gens.']],
  choix:[{t:'« Pas de sang inutile. Une prise, pas une boucherie. »',suite:[['Taylor','Comme tu veux. Mais l’or, on le partage selon nos articles.'],['(Le jeu)','✅ Les équipages pirates partageaient le butin selon des « articles » votés à bord.']]}]},
 {n:'Un habitant de Saint-Denis',m:'p7_colon',f:.6,cote:-1,ecoute:1,lignes:[['L’habitant','Messieurs les forbans… Vous achetez ? Du riz, des bœufs, de l’eau. Nous n’avons pas de navire du roi depuis des mois.'],['La Buse','Nous payons en piastres.']],
  choix:[{t:'« Et vous nous vendez sans poser de questions. »',suite:[['L’habitant','✅ À Bourbon, beaucoup commerçaient avec les forbans, faute d’autres navires.']]}]}],
 groupes:[{f:.4,cote:1,m:['homme_chemise','pirate1720'],phrases:['La Buse… on l’appelle comme ça parce qu’il fond sur ses proies.','Après celle-là, on rentre à Sainte-Marie.']}],
 quete:Q597('La croix de Goa',.5,-1,[['La Buse','Une grande croix d’or, couverte de pierres.']],[{t:'La regarder',suite:[['La Buse','🗣 La « croix de feu de Goa » nourrit encore les légendes de trésor.']]}],{},'La croix de Goa.')});
sc581Def('vieBuse:1',{pnj:[
 {n:'Le geôlier',m:'milicien',f:.15,cote:1,ecoute:1,lignes:[['Le geôlier','On t’a pris à Madagascar, Levasseur, et ramené ici. Le conseil t’a condamné. ✅'],['La Buse','Les autres ont eu l’amnistie, et des terres. Moi, la corde.']],
  choix:[{t:'« Je n’ai pas voulu me ranger. C’est ma faute, et mon choix. »',suite:[['Le geôlier','… Marche, alors. La place est pleine.']]}]},
 {n:'Une femme dans la foule',m:'servante',f:.6,cote:-1,ecoute:1,lignes:[['La femme','On dit que tu vas jeter un papier, pour ton trésor. 🗣'],['La Buse','On dira ce qu’on voudra.']],
  choix:[{t:'Ne rien répondre',suite:[['(Le jeu)','✅ La Buse est pendu à Saint-Paul le 7 juillet 1730. Le papier jeté à la foule est une tradition, sans preuve.']]}]}],
 groupes:[{f:.4,cote:1,m:['colone','homme_chemise'],phrases:['Le dernier forban de Bourbon.','Sa tombe, au cimetière marin, on la montrera encore dans trois siècles.']}],
 quete:Q597('Le dernier regard',.5,-1,[['La Buse','La mer, une dernière fois.']],[{t:'Regarder la mer',suite:[['La Buse','…']]}],{},'La Buse regarde la mer.')});
// ---------- François Mussard ----------
sc581Def('vieMussard:0',{pnj:[
 {n:'Le pisteur du détachement',m:'jeune_pagne',f:.15,cote:1,ecoute:1,lignes:[['Le pisteur','Des traces fraîches, monsieur Mussard. Trois adultes, un enfant. Ils montent vers Cilaos.'],['Mussard','Le conseil paie pour chaque marron ramené. ✅']],
  choix:[{t:'« On les suit. »',suite:[['Le pisteur','(Il baisse les yeux.) Oui, monsieur.'],['(Le jeu)','✅ Les détachements étaient payés à la prise ; on rapportait parfois une main ou une oreille comme preuve. Mussard en fut le chef le plus célèbre.']]}]},
 {n:'Un jeune du détachement',m:'jeune_colon',f:.6,cote:-1,ecoute:1,lignes:[['Le jeune','Monsieur, un enfant… Il faut vraiment ramener l’enfant ?'],['Mussard','La loi est la loi.']],
  choix:[{t:'« La loi est la loi. »',suite:[['Le jeune','(Il ne dit plus rien.)']]},{t:'« Si on trouve l’enfant, on le laisse avec sa mère. »',suite:[['Le jeune','… Merci, monsieur.'],['(Le jeu)','🎮 Ce choix est celui du joueur ; les récits ne prêtent aucune pitié à Mussard.']]}]}],
 groupes:[{f:.4,cote:1,m:['p7_colon','milicien'],phrases:['Mussard aurait eu des terres en récompense, dit-on. 🗣','Dans les Hauts, son nom fait peur aux enfants.']}],
 quete:Q597('Le feu éteint',.5,-1,[['Mussard','Un foyer encore tiède, sous la roche.']],[{t:'Toucher la cendre',suite:[['Mussard','Ils sont passés ce matin. Les marrons faisaient leurs feux sous les roches pour cacher la fumée.']]}],{traque:1},'Le détachement gagne du terrain.')});
// ---------- Le gouverneur, 1738 ----------
sc581Def('vieGouv:0',{pnj:[
 {n:'Le secrétaire du Conseil',m:'jeune_colon',f:.15,cote:1,ecoute:1,lignes:[['Le secrétaire','Monsieur, l’ordre du jour : les chemins, le grain pour l’île de France, et une requête des habitants contre les marrons. ✅ Le Conseil supérieur siège à Saint-Denis désormais.'],['Le gouverneur','Et les plaintes contre la Compagnie ?']],
  choix:[{t:'« On les lira aussi. »',suite:[['Le secrétaire','Elles sont longues, monsieur.']]}]},
 {n:'Un habitant ruiné',m:'homme_chemise',f:.6,cote:-1,ecoute:1,lignes:[['L’habitant','Monsieur le gouverneur, la Compagnie paie le café moins cher chaque année, et nous vend tout plus cher. ✅'],['L’habitant','Comment vivre ?']],
  choix:[{t:'« J’écrirai à la Compagnie. »',suite:[['L’habitant','On vous a déjà écrit, monsieur. Cent fois.']]},{t:'« Plantez du vivrier : du riz, du blé, pour l’île de France. »',suite:[['L’habitant','Le grenier… toujours le grenier.']]}]}],
 groupes:[{f:.4,cote:1,m:['colone','p7_colon'],phrases:['Le Conseil à Saint-Denis, maintenant. Saint-Paul n’est plus rien.','Le gouverneur arrive toujours à l’heure, lui.']}],
 quete:Q597('Le registre des requêtes',.5,-1,[['Le gouverneur','Les requêtes des habitants, à signer avant la séance.']],[{t:'Les signer',suite:[['Le gouverneur','✅ Le Conseil supérieur juge et administre l’île au nom de la Compagnie.']]}],{},'Les requêtes sont signées.')});
// ---------- Les vies de poursuite : une seule voix, au départ ----------
sc581Def('vieFuyard:0',{pnj:[
 {n:'Une vieille du camp des esclaves',m:'vieille',f:.05,cote:1,ecoute:1,lignes:[['La vieille','Tu pars cette nuit ? Écoute-moi : marche dans l’eau de la ravine, les chiens perdent l’odeur. Ne fais pas de feu.'],['La vieille','Si on te reprend, c’est le fouet, les oreilles coupées, la fleur de lys. ✅ Pars quand même. Moi, je suis trop vieille.']],
  choix:[{t:'« Viens avec moi. »',suite:[['La vieille','Mes jambes ne monteront pas. Porte mon nom là-haut.']]}]}],
 quete:Q597('Les songes',.3,-1,[['Le fuyard','Une touffe de songes au bord de l’eau : de quoi manger deux jours.']],[{t:'Les arracher',suite:[['Le fuyard','Les marrons vivaient de songes, de cœurs de palmiste, de camarons et de miel sauvage.']]}],{vivres:1},'Des songes pour la route.')});
sc581Def('vieBebe:0',{pnj:[
 {n:'La grand-mère du camp',m:'vieille',f:.05,cote:1,ecoute:1,lignes:[['La grand-mère','Ton enfant est né ici, libre. Le premier de la famille qui n’a jamais eu de maître.'],['La grand-mère','Un détachement fouille les sentiers en dessous. Monte à l’abri sous roche. Et s’il pleure, regarde ce qu’il veut : la faim, le froid, le mouillé.']],
  choix:[{t:'« Je le garderai en vie, et en silence. »',suite:[['La grand-mère','Alors va. Les ancêtres le regardent.']]}]}],
 quete:Q597('Le lamba sec',.3,-1,[['La mère','Un lamba sec, laissé sur une branche par une autre mère.']],[{t:'Le prendre',suite:[['La mère','Un enfant au sec pleure moins.']]}],{sante:1},'Un lamba sec pour l’enfant.')});
sc581Def('traque1752M:0',{pnj:[
 {n:'Tsaralava',m:'femme_sagaie',f:.05,cote:1,ecoute:1,lignes:[['Tsaralava','Ils sont nombreux cette fois, avec des chiens et des pisteurs. Ils veulent ta tête, Laverdure.'],['Laverdure','Alors on monte, vers les remparts. Là-haut, un homme seul en vaut dix.']],
  choix:[{t:'« Toi, emmène les enfants par l’autre ravine. »',suite:[['Tsaralava','Et toi, tu les attires vers toi… Ne te fais pas prendre.']]}]}]});
sc581Def('traque1752C:0',{pnj:[
 {n:'Le pisteur',m:'jeune_pagne',f:.05,cote:1,ecoute:1,lignes:[['Le pisteur','La piste est fraîche. Mais si on traîne, la pluie l’efface.'],['Le jeune habitant','Tu les connais, ceux qu’on suit ?'],['Le pisteur','… On ne pose pas ces questions dans un détachement.']],
  choix:[{t:'« Alors avance. »',suite:[['(Le jeu)','✅ Les détachements emmenaient des pisteurs, souvent esclaves eux-mêmes, forcés de traquer d’autres esclaves.']]}]}]});
