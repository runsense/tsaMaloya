// ===== p460 : cinq vies tirées des dossiers d'archives d'Alliance Vivant Réunion (AVR), fournis par l'auteur le 30/11/2026.
// Soya (1753), Azor (1775-1782), les dix marrons de l'atelier du domaine (1782), Bonne et Zavelle, mère de Mangalle,
// Janvier (1819-1824). Les faits sont ceux des dossiers (✅ selon AVR, avec leurs cotes quand elles sont données) ; les choix
// proposés au joueur sont 🎮. Côté colon, les mêmes faits sont vus depuis l'habitation ou l'administration. =====
try{
const nd=k=>!(S&&S.done&&S.done[k]);
EV.soya460={tag:'Archive',an:'février 1753',si:()=>S&&S.year>=1745&&S.year<1762&&nd('soya460'),t:'Soya',
 b:'Entre la Rivière Saint-Étienne et le Bras de la Plaine, une femme tient la montagne depuis dix ou douze ans. On l’appelle Soya — Soa, Soua, Soye selon qui écrit. Elle vit avec Grégoire et leur petit garçon, près de camps où vivent des dizaines de personnes. Un certificat la dit déjà morte. Elle ne l’est pas.',
 v:'Les rapports écrits pour toucher une prime ne disent pas tout.',
 h:'✅ Selon le dossier d’Alliance Vivant Réunion, à partir de la déclaration du chasseur François Mussard du 27 février 1753 (Archives départementales, C° 996) : Soya, marronne depuis dix à douze ans, est rattachée à Noël Hoareau (Joseph Hoareau selon une autre notice). ✅ Le 14 février 1753, un certificat la donne pour morte, alors qu’Henry Hoareau avait tué une autre femme malgache, Phililambe. ✅ Le 27 février, repérée avec Grégoire et leur enfant, Soya est abattue sur place, sans jugement ; Grégoire est blessé et interrogé ; le petit garçon est pris vivant par Antoine Cerveau et remis en esclavage.',
 get o(){return S.voieC?[{n:'Relire le certificat de décès',d:'Un nom porté mort alors qu’elle vivait : les primes mentent. Savoir +2.',fx:{savoir:2}},{n:'Payer la prime sans poser de question',d:'Colonie +2, cohésion −2.',fx:{ami:2,coh:-2}}]
  :[{n:'Garder son nom dans les chants',d:'On dit « Soya » autour du feu, et l’enfant pris aussi. Cohésion +4, mystique +1.',fx:{coh:4,myst:1}},{n:'Déplacer le camp plus haut',d:'Les chasseurs connaissent maintenant ces ravines. Traque −4, vivres −2.',fx:{traque:-4,vivres:-2}}]}};
EV.azor460={tag:'Archive',an:'1775',si:()=>S&&S.year>=1774&&S.year<1784&&nd('azor460'),t:'Azor',
 b:'Décembre 1774 : un homme de vingt-neuf ans, venu d’Afrique de l’Est, est vendu au gouvernement par son maître « pour indiscipline ». On le met à la brigade du génie de Saint-Denis : chaussées, bâtiments, fortifications. Le 2 juin 1775, moins de six mois plus tard, Azor s’en va. Sept ans après, on le cherche encore.',
 v:'Celui qui a bâti les routes sait où elles ne vont pas.',
 h:'✅ Selon le dossier d’Alliance Vivant Réunion (registres de l’administration coloniale et procédures de police, AD974) : Azor, « Cafre » de 29 ans, vendu au gouvernement par le sieur Beaumont en décembre 1774, affecté à la brigade du génie civil de Saint-Denis, s’évade le 2 juin 1775 et reste libre au moins jusqu’à la fin de 1782. ❓ On ne sait pas s’il vécut seul ou dans un camp des cirques.',
 get o(){return S.voieC?[{n:'Lancer un détachement',d:'Sept ans de battues pour un seul homme. Traque +4, vivres −3.',fx:{traque:4,vivres:-3}},{n:'Le rayer des registres',d:'Colonie −1, savoir +1.',fx:{ami:-1,savoir:1}}]
  :[{n:'L’accueillir au camp',d:'Il connaît les chantiers et les chemins de l’administration. Savoir +3, traque +2.',fx:{savoir:3,traque:2}},{n:'Lui laisser sa solitude',d:'Il passe parfois, laisse du gibier, repart. Vivres +2, mystique +1.',fx:{vivres:2,myst:1}}]}};
EV.domaine460={tag:'Archive',an:'1er janvier 1782',si:()=>S&&S.year>=1778&&S.year<1790&&nd('domaine460'),t:'Les dix marrons du domaine',
 b:'Au recensement de l’atelier royal, sur 930 esclaves, dix seulement sont déclarés marrons. Mais la moitié sont des « Noirs du domaine », ceux des brigades du génie : ceux qui ouvrent les routes, creusent les fossés, entretiennent les chemins et les ports. À force de bâtir l’île, ils la connaissent mieux que personne.',
 v:'Le savoir-faire imposé devient un chemin vers la liberté.',
 h:'✅ Selon le dossier d’Alliance Vivant Réunion : recensement de l’atelier colonial royal du 1er janvier 1782, 930 esclaves, 10 déclarés marrons, dont la moitié affectés aux brigades du génie royal. ✅ Les interrogatoires donnent les mêmes raisons de fuir : nourriture insuffisante, coups excessifs, corvées même malade. ✅ Profil : hommes adultes, souvent de Madagascar ou créoles, spécialisés dans les travaux publics. ✅ Le chasseur François Mussard reconnaissait qu’il existait « tant de passages connus seulement des marrons » qu’il ne savait comment les atteindre.',
 get o(){return S.voieC?[{n:'Mieux nourrir l’atelier du domaine',d:'Moins de fuites, mais la caisse souffre. Colonie −1, traque −2.',fx:{ami:-1,traque:-2}},{n:'Doubler les gardiens sur les chantiers',d:'Colonie +1, la menace marronne monte.',fx:{ami:1,traque:2}}]
  :[{n:'Apprendre leurs passages',d:'Gués, ravines, sentiers des Hauts : ce que les chasseurs ne trouvent pas. Savoir +3, traque −3.',fx:{savoir:3,traque:-3}},{n:'Les envoyer guider les nouveaux',d:'Cohésion +3.',fx:{coh:3}}]}};
EV.zavelle460={tag:'Archive',an:'XVIIIᵉ siècle',si:()=>S&&S.year>=1730&&S.year<1770&&nd('zavelle460')&&!S.voieC,t:'Bonne et Zavelle',
 b:'Les rapports d’expédition comptent des « pièces » prises ou tuées. Derrière, il y a des noms. Bonne. Zavelle, la mère de Mangalle. Des femmes tuées ou capturées quand les détachements montent sur un camp, et des enfants que les mères essaient de cacher jusqu’au bout.',
 v:'Nommer, c’est refuser que l’archive réduise des vies à des lignes.',
 h:'✅ Selon le dossier d’Alliance Vivant Réunion, tiré des rapports d’expéditions contre les camps de marrons : Bonne et Zavelle, mère de Mangalle, tuées ou capturées lors d’attaques de camps. ❓ Les dates et les lieux précis de ces attaques ne sont pas donnés dans le résumé que l’auteur a transmis.',
 o:[{n:'Cacher les enfants plus haut',d:'Un abri à part, loin du camp, pour les petits. Vivres −2, cohésion +4.',fx:{vivres:-2,coh:4}},{n:'Poster des guetteurs sur les crêtes',d:'Traque −3.',fx:{traque:-3}}]};
EV.janvier460={tag:'Archive',an:'1819',si:()=>S&&S.year>=1819&&S.year<1826&&nd('janvier460'),t:'Janvier',
 b:'La traite est interdite depuis 1817, mais les négriers arrivent encore. Le 21 septembre 1819, on saisit La Joséphine. À bord, un jeune homme de vingt-deux ans, venu d’Afrique de l’Est, que les registres appellent Janvier. Saisi, il n’est pas libre : on l’envoie aux Ponts et Chaussées. Le 22 mai 1820, il s’évade.',
 v:'Saisi sur un négrier illégal, insaisissable dans les Hauts.',
 h:'✅ Selon le dossier d’Alliance Vivant Réunion : Janvier, « Cafre » de 22 ans, saisi le 21 septembre 1819 sur le navire négrier La Joséphine, versé à la brigade des Ponts et Chaussées, s’évade le 22 mai 1820 ; au 1er janvier 1824, il n’a toujours pas été repris. ✅ Les « noirs de traite » saisis sur les navires illégaux restaient sous la main de l’administration, au travail forcé.',
 get o(){return S.voieC?[{n:'Le porter « en fuite » et l’oublier',d:'Colonie +1.',fx:{ami:1}},{n:'Faire juger le négrier',d:'Le capitaine de La Joséphine devant le tribunal. Savoir +2, colonie −2.',fx:{savoir:2,ami:-2}}]
  :[{n:'Lui apprendre la montagne',d:'Il ne connaît l’île que depuis huit mois. Cohésion +2, vivres −1.',fx:{coh:2,vivres:-1}},{n:'Suivre la route qu’il a bâtie, à l’envers',d:'Savoir +2.',fx:{savoir:2}}]}};
}catch(e){console.warn('p460',e)}
try{Object.assign(window.TR363=window.TR363||{},{
"Soya":"Soya","Azor":"Azor","Janvier":"Janvier","Les dix marrons du domaine":"The ten maroons of the royal estate","Bonne et Zavelle":"Bonne and Zavelle",
"Les rapports écrits pour toucher une prime ne disent pas tout.":"Reports written to collect a bounty do not tell everything.",
"Celui qui a bâti les routes sait où elles ne vont pas.":"Whoever built the roads knows where they do not go.",
"Le savoir-faire imposé devient un chemin vers la liberté.":"Forced know-how becomes a road to freedom.",
"Nommer, c’est refuser que l’archive réduise des vies à des lignes.":"To name them is to refuse that the archive reduce lives to lines.",
"Saisi sur un négrier illégal, insaisissable dans les Hauts.":"Seized on an illegal slave ship, never caught in the Heights.",
"Garder son nom dans les chants":"Keep her name in the songs","Déplacer le camp plus haut":"Move the camp higher","Relire le certificat de décès":"Reread the death certificate","Payer la prime sans poser de question":"Pay the bounty without asking",
"Lancer un détachement":"Send a detachment","Le rayer des registres":"Strike him from the registers","L’accueillir au camp":"Welcome him to the camp","Lui laisser sa solitude":"Leave him his solitude",
"Mieux nourrir l’atelier du domaine":"Feed the estate gang better","Doubler les gardiens sur les chantiers":"Double the guards on the work sites","Apprendre leurs passages":"Learn their passages","Les envoyer guider les nouveaux":"Send them to guide newcomers",
"Cacher les enfants plus haut":"Hide the children higher up","Poster des guetteurs sur les crêtes":"Post lookouts on the ridges",
"Le porter « en fuite » et l’oublier":"Mark him “runaway” and forget him","Faire juger le négrier":"Have the slaver tried","Lui apprendre la montagne":"Teach him the mountain","Suivre la route qu’il a bâtie, à l’envers":"Follow the road he built, backwards"})}catch(e){}
