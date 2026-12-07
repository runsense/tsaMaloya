// ===== p582 : les épopées des rois marrons deviennent des incarnations qui parlent (moteur p581) =====
// Chaque chapitre : le chemin raccourci (la fin), deux personnes qu'il faut écouter (✦) et à qui l'on répond, un groupe qui parle
// du héros, une quête secondaire (✧). Ce que disent ces personnages est inventé pour le jeu 🎮 ; ce qu'ils racontent du lieu, des gestes
// et de la tradition suit les fiches du jeu (✅ archives, 🗣 tradition orale), et la fiche de fin le redit.
// p581 cherchait la scène par la clé de l'incarnation : ici, une scène par chapitre (clé « épopée:chapitre »).
{const s0=sc581;sc581=function(I){if(I&&I.C&&I.sc581===undefined&&I.k!=null&&SC581[I.k+':'+I.ci]){const d=SC581[I.k+':'+I.ci];I.sc581={d,pnj:[],ok:{},qok:0,bul:[]};return I.sc581}return s0.apply(this,arguments)}}
// le chemin raccourci : on garde la fin de la route (part = la part gardée, mesurée le long du chemin)
function court582(R,part){const L=[0];for(let i=1;i<R.length;i++)L.push(L[i-1]+Math.hypot(R[i][0]-R[i-1][0],R[i][1]-R[i-1][1]));const tot=L[L.length-1],d0=tot*(1-part);
 for(let i=1;i<R.length;i++)if(L[i]>=d0){const u=(d0-L[i-1])/((L[i]-L[i-1])||1),a=R[i-1],b=R[i];return [[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]].concat(R.slice(i))}return R}
{const o0=incOuvrir287;incOuvrir287=function(k,ci){const D=SC581[k+':'+(ci||0)],E=INC287[k],C=E&&E.ch[ci||0];if(!D||!D.part||!C||!C.route)return o0.apply(this,arguments);
  const r0=C.route,o_=C.obj;C.route=court582(r0,D.part);if(D.obj)C.obj=D.obj;try{return o0.apply(this,arguments)}finally{C.route=r0;C.obj=o_}}}
const Q582=(t,f,cote,m,lignes,choix,fx,log)=>({t,f,cote,ecart:8,m,lignes,choix,fx,log});
// ---------- Anchaing et Héva : la fuite (l'Est, la Rivière du Mât) ----------
['anchaing:0','simang:0'].forEach(k=>sc581Def(k,{part:.3,obj:'Remonter la Rivière du Mât jusqu’à la forêt de Bélouve',
 debut:'Deux personnes vous attendent sur la rive (✦) : on ne monte pas sans savoir où l’on va.',
 pnj:[{n:'Le vieux pêcheur de bichiques',m:'vieux',f:.2,cote:1,ecoute:1,lignes:[
   ['Le pêcheur','Chut. La milice garde l’embouchure : elle sait que c’est par la rivière qu’on monte. Moi, on me laisse, je pêche les bichiques quand ils remontent de la mer.'],
   ['Le pêcheur','Le jour, on voit tout sur les galets. La nuit, l’eau couvre les pas, et les chiens perdent l’odeur.']],
   choix:[{t:'« Alors on marchera dans l’eau, de nuit. »',suite:[['Le pêcheur','Tu as la tête d’un homme qui vivra longtemps, Anchaing. Prends ce panier : on dira que tu pêches.']],fx:{traque:-1},log:'Anchaing et Héva remontent la rivière dans l’eau, de nuit.'},
          {t:'« On court, droit par le chemin. »',suite:[['Le pêcheur','Par le chemin ? Ils vous attendent au premier pont. Fais comme tu veux…']],fx:{traque:2},log:'On a vu deux fuyards sur le chemin de la Rivière du Mât.'}]},
  {n:'Une marronne de Bélouve',m:'femme_sagaie',f:.68,cote:-1,ecoute:1,lignes:[
   ['La marronne','Vous venez d’en bas ? Ici commence la forêt. Personne ne vous trouvera sous les tamarins des Hauts.'],
   ['La marronne','Plus haut, au-dessus de Salazie, il y a un piton tout droit, qu’on ne monte que par un seul côté. Celui qui s’y installe voit venir les chasseurs de très loin.'],
   ['Anchaing','Un seul passage… Là-haut, Héva et les enfants seraient à l’abri.']],
   choix:[{t:'« Montre-nous le chemin du piton. »',suite:[['La marronne','Suivez la crête. Et ne faites pas de feu le jour : la fumée se voit de la côte.']],fx:{coh:2},log:'Anchaing et Héva prennent le chemin du piton.'}]}],
 groupes:[{f:.45,cote:1,m:['jeune_pagne','femme_drapee'],phrases:['On dit qu’Héva a tout laissé pour le suivre.','Un piton qu’on ne monte que par un côté… C’est un fou, ou c’est un chef.','Ils sont partis avant la récolte : le maître va lancer les chiens.']}],
 quete:Q582('Les songes de la ravine',.5,-1,null,[['Héva','Des songes (des taros) dans la ravine. On en replantera là-haut : une racine, et on mange toute l’année.']],[{t:'« Prends-en trois, on les plantera au piton. »',suite:[['Héva','Les marrons plantaient ce qu’ils emportaient : songes, patates, maïs, dans les clairières cachées.']]}],{vivres:2},'Héva emporte des songes à replanter.')}));
// ---------- Simangavole : vers les Trois Salazes ----------
sc581Def('simang:1',{part:.35,obj:'Rejoindre les cavernes des Trois Salazes',
 debut:'On ne trouve pas Matouté sans qu’on vous mène à lui : deux personnes vous attendent (✦).',
 pnj:[{n:'Le guetteur de Matouté',m:'p1a_chasseur',f:.25,cote:1,ecoute:1,lignes:[
   ['Le guetteur','Halte. Qui es-tu, toi qui montes seule par le chemin des remparts ?'],
   ['Simangavole','Simangavole, fille d’Anchaing et d’Héva, du piton de Salazie.']],
   choix:[{t:'« Je viens rejoindre Matouté, et je sais me battre. »',suite:[['Le guetteur','La fille d’Anchaing ! Passe. Matouté dit qu’une femme qui a grandi sur ce piton vaut deux guerriers.']],fx:{coh:2},log:'Simangavole est reçue chez Matouté.'},
          {t:'« Laisse-moi passer, ça ne te regarde pas. »',suite:[['Le guetteur','Ici, tout le monde répond au guet. Même toi. … Bon, passe, mais on te surveille.']]}]},
  {n:'Une femme des cavernes',m:'femme_drapee',f:.7,cote:-1,ecoute:1,lignes:[
   ['La femme','Les Trois Salazes, ce sont trois pointes de roche : on les voit de partout, mais on ne voit pas les cavernes dessous.'],
   ['La femme','Matouté écoute ses conseillers. Si tu restes, tu parleras au conseil : ici, une femme peut conseiller un chef.']],
   choix:[{t:'« Alors je conseillerai. »',suite:[['La femme','Les anciens racontent la même chose : Simangavole, guerrière et conseillère. 🗣']],fx:{coh:1},log:'Simangavole entre au conseil de Matouté.'}]}],
 groupes:[{f:.5,cote:1,m:['jeune_pagne','raharianne'],phrases:['Elle est montée seule, par les remparts. Seule !','Le piton d’Anchaing est trop petit pour tous ses enfants : ils partent, un à un.']}],
 quete:Q582('L’eau des cavernes',.48,-1,null,[['Simangavole','Une source sous la roche. Dans les cavernes, il faut de l’eau qui ne se voit pas d’en bas.']],[{t:'« Je remplis les calebasses. »',suite:[['Simangavole','Une source cachée valait plus qu’un mur : on pouvait tenir un siège.']]}],{sante:2},'De l’eau fraîche pour les cavernes.')});
// ---------- Laverdure ----------
sc581Def('laverdure:0',{part:.35,obj:'Remonter la Rivière Saint-Étienne vers le Bras de la Plaine',
 pnj:[{n:'Un esclave de l’habitation voisine',m:'homme_chemise',f:.22,cote:1,ecoute:1,lignes:[
   ['L’esclave','Tu pars ? Moi, je ne peux pas : ma femme et mon fils sont sur l’habitation. Si je pars, c’est eux qu’on punit.'],
   ['L’esclave','Prends au moins ce couteau. Et souviens-toi : on te donnera un nom de maître, là-bas aussi on t’appellera Laverdure.']],
   choix:[{t:'« Un jour, je reviendrai chercher les tiens. »',suite:[['L’esclave','Ne promets pas. Survis, ça suffira.']],fx:{coh:1},log:'Laverdure part avec le couteau d’un compagnon resté en bas.'}]},
  {n:'Un vieux marron du Bras de la Plaine',m:'vieux',f:.68,cote:-1,ecoute:1,lignes:[
   ['Le vieux','La rivière se partage en haut : le Bras de la Plaine, le Bras de Cilaos. Ceux qui montent le Bras de la Plaine trouvent des îlettes, des replats cachés entre les remparts.'],
   ['Le vieux','Seul, tu dures un an. À plusieurs camps, on dure toute une vie.']],
   choix:[{t:'« Alors il faut rassembler les camps. »',suite:[['Le vieux','Rassembler… Celui qui saura faire ça, on l’appellera roi.']],fx:{coh:2},log:'Laverdure parle déjà de rassembler les camps.'}]}],
 groupes:[{f:.47,cote:1,m:['jeune_pagne','femme_travail'],phrases:['Il ne dit pas son vrai nom. Il dit qu’il le gardera pour Madagascar.','Il est grand, il ne parle pas beaucoup, mais quand il parle, on se tait.']}],
 quete:Q582('Les galets du gué',.5,-1,null,[['Laverdure','Des pas dans le sable du gué : on peut les effacer, et mettre des galets pour passer sans laisser de trace.']],[{t:'« J’efface nos pas. »',suite:[['Laverdure','Les marrons passaient de pierre en pierre pour ne pas laisser d’empreintes aux pisteurs.']]}],{traque:-2},'Les pas du gué sont effacés.')});
sc581Def('laverdure:1',{part:.4,obj:'Rallier les camps du haut du Bras de la Plaine',
 pnj:[{n:'Le chef d’un camp du haut',m:'p1a_chasseur',f:.3,cote:1,ecoute:1,lignes:[
   ['Le chef','Un rassemblement à l’îlette ? Et pourquoi j’y descendrais, moi ? Mon camp est bien caché.'],
   ['Tsaralava','Parce que les détachements montent chaque année plus haut. Seul, ton camp tombera.']],
   choix:[{t:'« Chaque camp garde son chef. On se réunit seulement pour se défendre. »',suite:[['Le chef','Chacun son chef… et tous ensemble contre la milice. Ça, je peux le dire aux miens.']],fx:{coh:3},log:'Un camp du haut rejoint le rassemblement de l’îlette.'},
          {t:'« Tu obéiras à Laverdure. »',suite:[['Le chef','Obéir ? J’ai fui pour ne plus obéir. Va-t’en.']],fx:{coh:-2},log:'Un camp du haut refuse de rejoindre Laverdure.'}]},
  {n:'Sarcemate',m:'jeune_pagne',f:.66,cote:-1,ecoute:1,lignes:[
   ['Sarcemate','Les autres camps viennent. Il y aura plus de cent personnes à l’îlette, peut-être.'],
   ['Sarcemate','Il faudra un chef de tous. Toi, Laverdure. Les archives des colons le diront plus tard : « Laverdure, roi des marrons ». ✅ Pour nous, c’est celui qui a rassemblé.']],
   choix:[{t:'« Pas un roi au-dessus des chefs : celui qui les rassemble. »',suite:[['Sarcemate','C’est pour ça qu’ils te suivent.']],fx:{coh:1},log:'Laverdure rassemble les camps sans les soumettre.'}]}],
 groupes:[{f:.5,cote:1,m:['femme_drapee','vieux'],phrases:['Tsaralava ne le quitte pas d’une semelle.','Cent personnes à l’îlette… les colons vont l’apprendre.']}],
 quete:Q582('Le feu sans fumée',.45,-1,null,[['Tsaralava','Le feu, on le fait sous la roche, avec du bois sec, et seulement la nuit.']],[{t:'« Je ramasse le bois sec. »',suite:[['Tsaralava','Un feu au bois sec fume peu ; la fumée d’un bois vert se voit de la côte.']]}],{traque:-1},'Le camp fait ses feux sans fumée.')});
// ---------- Dimitile ----------
sc581Def('dimitile:0',{part:.35,obj:'Monter sur les hauteurs de l’Entre-Deux, d’où l’on voit tout',
 pnj:[{n:'Une vieille marronne',m:'vieille',f:.25,cote:1,ecoute:1,lignes:[
   ['La vieille','Petit Dimy, tu as de bons yeux. Ici, les bons yeux valent plus que les fusils.'],
   ['La vieille','Le jour, regarde la fumée et les oiseaux qui s’envolent d’un coup : c’est qu’on marche dessous. La nuit, regarde les feux, et écoute les chiens.']],
   choix:[{t:'« Je monterai le plus haut possible, pour voir venir. »',suite:[['La vieille','Alors tu seras le guetteur de tous les camps. Un jour, la montagne portera ton nom. 🗣']],fx:{coh:2},log:'Dimy devient le guetteur des camps.'}]},
  {n:'Un jeune du camp',m:'jeune_pagne',f:.68,cote:-1,ecoute:1,lignes:[
   ['Le jeune','Comment tu préviens, toi, quand tu les vois ? Tu cours jusqu’au camp ?'],
   ['Dimy','Trop lent.']],
   choix:[{t:'« Un cri d’oiseau, convenu. Il passe de crête en crête plus vite que n’importe qui. »',suite:[['Le jeune','Un cri d’oiseau… Les chasseurs n’y verront que du feu !']],fx:{coh:1},log:'Les camps conviennent d’un cri d’alerte.'},
          {t:'« Un grand feu, pour qu’on le voie de loin. »',suite:[['Le jeune','Un grand feu… que les chasseurs verront aussi, non ?']],fx:{traque:1},log:'Un feu d’alerte trahit un camp.'}]}],
 groupes:[{f:.5,cote:1,m:['femme_drapee','p6_enfant'],phrases:['Il ne dort jamais, ce Dimy. Il est toujours sur une crête.','Il a vu le détachement deux jours avant qu’il arrive.']}],
 quete:Q582('Le meilleur poste',.45,1,null,[['Dimy','D’ici, on voit la ravine, le chemin de l’Entre-Deux et la mer. Et d’en bas, on ne me voit pas : le rocher me cache.']],[{t:'« Ce sera mon poste. »',suite:[['Dimy','Les postes de guet des camps étaient sur des crêtes et des pitons, invisibles d’en bas. ✅']]}],{traque:-2},'Dimy trouve le poste d’où l’on voit tout.')});
// ---------- Mafate ----------
sc581Def('mafate:0',{part:.35,obj:'Remonter les gorges de la Rivière des Galets jusqu’au cirque',
 pnj:[{n:'Une femme malade, au bord de la rivière',m:'femme_travail',f:.25,cote:1,ecoute:1,lignes:[
   ['La femme','Mafate… on m’a dit que tu soignes. J’ai la fièvre depuis trois jours, je ne peux plus monter.'],
   ['Mafate','Il y a des feuilles pour la fièvre, et d’autres qui endorment. Il faut savoir lesquelles.']],
   choix:[{t:'« Je te fais une tisane, et je te porte jusqu’au cirque. »',suite:[['La femme','Les anciens disaient vrai : tu soignes les marrons comme un père.']],fx:{sante:2,coh:1},log:'Mafate soigne une fuyarde sur la route du cirque.'},
          {t:'« Je n’ai pas le temps. Bois de l’eau et attends. »',suite:[['La femme','… Va, alors.']],fx:{coh:-2},log:'Mafate laisse une malade au bord de la rivière.'}]},
  {n:'Un vieux du cirque',m:'vieux',f:.7,cote:-1,ecoute:1,lignes:[
   ['Le vieux','Le cirque est fermé de tous côtés par des remparts. On n’y entre que par les gorges, ou par les cols.'],
   ['Le vieux','On dit que ton nom vient du malgache : mahafaty, « qui tue ». D’autres disent que c’est toi qui donneras ton nom au cirque. 🗣']],
   choix:[{t:'« Celui qui sait ce qui tue sait aussi ce qui guérit. »',suite:[['Le vieux','Alors tu es bien le guérisseur qu’on attendait.']],fx:{myst:2},log:'Mafate, guérisseur du grand cirque.'}]}],
 groupes:[{f:.5,cote:1,m:['jeune_pagne','femme_drapee'],phrases:['Il porte des colliers d’os, il parle aux ancêtres.','Il sait quelle liane endort les poissons dans la rivière.']}],
 quete:Q582('Les plantes de la ravine',.45,-1,null,[['Mafate','Ici poussent les feuilles qu’on cherchait. Une partie pour la fièvre, une partie pour les plaies.']],[{t:'« J’en cueille pour le camp. »',suite:[['Mafate','La pharmacopée des marrons venait de Madagascar et de ce qu’ils apprirent des plantes de l’île. 🗣']]}],{sante:2},'Mafate rapporte des plantes qui soignent.')});
// ---------- Cimendef ----------
sc581Def('cimendef:0',{part:.35,obj:'Gagner les pics entre Mafate et Salazie',
 pnj:[{n:'Un commandeur en patrouille',m:'commandeur',f:.22,cote:1,ecoute:1,lignes:[
   ['Le commandeur','Hé, toi ! Je te connais. Tu es de l’habitation du Nord. Comment tu t’appelles ?'],
   ['Le héros','…']],
   choix:[{t:'« Tsy-andevo. Celui qui n’est pas esclave. » (et fuir)',suite:[['Le commandeur','Tsy… quoi ? Reviens ici !']],fx:{traque:1,coh:2},log:'Il a dit son nom choisi : Tsy-andevo. Les colons l’écriront Cimendef.'},
          {t:'Baisser la tête et dire son nom d’esclave',suite:[['Le commandeur','C’est bien. Retourne au travail.'],['Le héros','(Il ne retourne pas au travail. Mais ce nom-là, il ne le dira plus jamais.)']],fx:{coh:-1}}]},
  {n:'Une marronne des pics',m:'femme_sagaie',f:.68,cote:-1,ecoute:1,lignes:[
   ['La marronne','Tsy-andevo, « pas esclave »… Les colons n’arrivent pas à le dire : ils écriront « Cimendef ».'],
   ['La marronne','Un nom, c’est la première chose qu’on reprend. Après, on reprend sa vie.']],
   choix:[{t:'« Et le cœur contraire, c’est de dire non. »',suite:[['La marronne','Les gens d’ici diront de toi : « le cœur contraire ». 🎮']],fx:{coh:1},log:'Tsy-andevo, le cœur contraire.'}]}],
 groupes:[{f:.5,cote:1,m:['jeune_pagne','vieux'],phrases:['Il a dit son nom au commandeur, en face !','Les pics, là-haut, porteront son nom.']}],
 quete:Q582('Le bois de fer',.45,-1,null,[['Tsy-andevo','Un bois de fer, si dur que la hache rebondit. On en fera un gourdin.']],[{t:'« Je le taille. »',suite:[['Tsy-andevo','Le bois de fer, très dense, servait aux manches et aux armes.']]}],{coh:1},'Tsy-andevo taille son gourdin de bois de fer.')});
// ---------- Baal ----------
sc581Def('baal:0',{part:.35,obj:'Remonter le Bras de Cilaos jusqu’au cirque',
 pnj:[{n:'La veuve de Pitre',m:'vieille',f:.25,cote:1,ecoute:1,lignes:[
   ['La veuve','Pitre est mort. Les nôtres te suivront, Baal, si tu sais où aller.'],
   ['Baal','Il y a un cirque fermé, avec des sources chaudes. On dit que celui qui y entre ne veut plus en sortir.']],
   choix:[{t:'« Nous irons tous ensemble, les vieux et les enfants d’abord. »',suite:[['La veuve','Pitre aurait dit la même chose. Ils te suivront.']],fx:{coh:3},log:'Baal mène les gens de Pitre vers Cilaos.'},
          {t:'« Les guerriers d’abord ; les autres suivront s’ils peuvent. »',suite:[['La veuve','Un chef qui laisse les siens derrière… Pitre ne faisait pas ça.']],fx:{coh:-2}}]},
  {n:'Un garçon du cirque',m:'p6_enfant',f:.7,cote:-1,ecoute:1,lignes:[
   ['Le garçon','L’eau est chaude, là-bas ! Elle sort de la roche, et elle sent l’œuf pourri.'],
   ['Baal','C’est le feu de la montagne, sous la terre. ✅ Les sources de Cilaos viennent du volcan endormi.']],
   choix:[{t:'« Montre-moi. »',suite:[['Le garçon','On dit que le nom du cirque vient du malgache : tsy laosana, « l’endroit qu’on ne quitte pas ». 🗣']],fx:{sante:1},log:'Les gens de Baal découvrent les sources chaudes.'}]}],
 groupes:[{f:.5,cote:1,m:['femme_drapee','jeune_pagne'],phrases:['Baal partagera les sommets entre ses meilleurs hommes, il l’a dit.','Grand roi… c’est la tradition qui le dit, les papiers des colons n’en savent rien.']}],
 quete:Q582('La source chaude',.45,-1,null,[['Baal','Ici, l’eau fume. On s’y lave, et les blessures ferment mieux.']],[{t:'« On installe le camp près de la source. »',suite:[['Baal','Les thermes de Cilaos ont été aménagés au XIXᵉ siècle ; les marrons connaissaient ces sources avant. 🗣']]}],{sante:2},'Le camp s’installe près des sources.')});
// ---------- Fatie ----------
sc581Def('fatie:0',{part:.35,obj:'Monter de Cilaos au sommet du Piton des Neiges',
 pnj:[{n:'Baal',m:'p1a_chasseur',f:.22,cote:1,ecoute:1,lignes:[
   ['Baal','Fatie, je te donne le plus haut de tous : le Piton des Neiges. Personne n’y montera te chercher.'],
   ['Fatie','Personne n’y vit, non plus. Il y fait froid comme dans aucun autre endroit de l’île.']],
   choix:[{t:'« Alors je serai le roi des Nuages. »',suite:[['Baal','C’est ce que dira la tradition : Fatie, le roi des Nuages. 🗣']],fx:{coh:2},log:'Fatie reçoit le Piton des Neiges.'}]},
  {n:'Une femme qui redescend',m:'femme_drapee',f:.66,cote:-1,ecoute:1,lignes:[
   ['La femme','Là-haut, la nuit, l’eau gèle dans les calebasses. Il faut du bois, beaucoup de bois, et des peaux.'],
   ['La femme','Mais d’en haut, on voit toute l’île : les trois cirques, la mer de tous les côtés.']],
   choix:[{t:'« On montera du bois avant chaque hiver. »',suite:[['La femme','Tu tiendras, alors. Le sommet est à plus de 3 000 mètres. ✅']]}]}],
 groupes:[{f:.5,cote:1,m:['jeune_pagne','vieux'],phrases:['Le roi des Nuages… il faudra une couverture de nuages, oui.','D’en haut, il voit les trois cirques à la fois.']}],
 quete:Q582('Le bois pour la nuit',.45,-1,null,[['Fatie','Les derniers arbres, avant la roche nue. Après, plus rien ne pousse.']],[{t:'« Je ramasse le bois. »',suite:[['Fatie','Au-dessus de 2 500 mètres, on ne trouve plus que des bruyères et la roche.']]}],{vivres:1},'Fatie monte du bois pour la nuit au sommet.')});
