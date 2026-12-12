
// ===== p449 : les forbans et les mystiques de leurs pays =====
// Les équipages de l'océan Indien venaient de partout : déserteurs de la Compagnie hollandaise passés par Le Cap (Hollandais,
// Allemands, Flamands), huguenots français, Bretons, Malgaches de Sainte-Marie, « Malais » du Cap. Chacun garde les croyances de
// chez lui : ce sont elles qui deviennent ses pouvoirs. Les croyances sont réelles (🗣) ; les personnages et leurs effets sont 🎮.
// Ils se gagnent en songe : chaque abordage réussi en amène un ; on peut aussi en gagner un au Devant-derrière (p445).
const PIR449=[
 {k:'hollandais449',v:'forban_hollandais',n:'Le déserteur hollandais',d:'Matelot de la Compagnie des Indes orientales (VOC), déserteur au Cap, passé aux forbans de Sainte-Marie. 🗣 Au Cap des Tempêtes, les marins racontent le Hollandais volant, le capitaine condamné à croiser sans jamais toucher terre. 🎮 personnage du jeu.',
  col:'#3a4a5a',pv:105,vit:205,arme:{n:'Sabre court',po:120,d:12},arm:.05,sp:'aveugle',spn:'La brume du vaisseau fantôme',sp2:'vent',sp2n:'Le vent du Cap des Tempêtes',sp3:'soin',sp3n:'Le genièvre du bord',st:'escrime',m:['homme_chemise','sabre']},
 {k:'allemand449',v:'forban_allemand',n:'Le lansquenet allemand',d:'Soldat allemand recruté par la Compagnie, comme beaucoup au Cap, puis mutin. 🗣 Chez lui on craint la Chasse sauvage qui passe dans le ciel d’hiver, et l’on guérit en murmurant des formules (le « Brauchen »). 🎮 personnage du jeu.',
  col:'#4a3a2a',pv:120,vit:185,arme:{n:'Hallebarde',po:150,d:14},arm:.15,sp:'peur',spn:'La Chasse sauvage',sp2:'coup',sp2n:'Le coup de hampe',sp3:'soin',sp3n:'La formule murmurée',st:'anglaise',m:['p7_colon','sabre']},
 {k:'huguenot449',v:'forban_huguenot',n:'Le huguenot',d:'Protestant chassé de France après 1685, passé par Le Cap où s’installent les réfugiés en 1688, puis par la mer. ✅ Dans les Cévennes vers 1700, des « prophètes » inspirés tombaient en transe et prêchaient. 🗣 ici leur souffle le porte. 🎮 personnage du jeu.',
  col:'#2a2a2a',pv:100,vit:210,arme:{n:'Rapière',po:130,d:12},arm:.05,sp:'soin',spn:'Le psaume du Désert',sp2:'peur',sp2n:'Le prophète inspiré',sp3:'bond',sp3n:'La fuite par les toits',st:'escrime',m:['p7_colon','sabre']},
 {k:'breton449',v:'forban_breton',n:'Le gabier breton',d:'Marin de Saint-Malo ou de Lorient, port de la Compagnie française des Indes. 🗣 En Bretagne, l’Ankou, l’ouvrier de la mort, mène sa charrette ; le marin qui l’a vue n’a plus peur de rien. 🎮 personnage du jeu.',
  col:'#2a3a6a',pv:110,vit:215,arme:{n:'Épissoir et coutelas',po:115,d:11},arm:.05,sp:'peur',spn:'La charrette de l’Ankou',sp2:'bond',sp2n:'Le saut du gabier',sp3:'soin',sp3n:'Le cidre du bord',st:'anglaise',m:['homme_chemise','sabre']},
 {k:'ombiasy449',v:'forban_ombiasy',n:'L’ombiasy de Sainte-Marie',d:'Devin-guérisseur malgache embarqué avec les forbans de l’île Sainte-Marie. 🗣 Il lit le sikidy, les graines posées en figures, et porte ses ody. 🎮 personnage du jeu.',
  col:'#5a4a2a',pv:95,vit:225,arme:{n:'Bâton d’ombiasy',po:125,d:10},arm:0,sp:'aveugle',spn:'Les graines du sikidy',sp2:'plante',sp2n:'Les feuilles de l’ody',sp3:'soin',sp3n:'Le remède des ancêtres',st:'moraingy',m:['vieux','baton_coup']},
 {k:'doekoem449',v:'forban_doekoem',n:'Le doekoem du Cap',d:'Esclave venu d’Indonésie au Cap, puis libre sur un navire. ✅ Au Cap, les « doekoems » étaient les guérisseurs des communautés musulmanes venues d’Asie. 🗣 ici sa prière le protège. 🎮 personnage du jeu.',
  col:'#3a5a4a',pv:100,vit:220,arme:{n:'Kriss',po:110,d:12},arm:0,sp:'soin',spn:'La prière du guérisseur',sp2:'vent',sp2n:'Le souffle de la mousson',sp3:'bond',sp3n:'Le pas du silat',st:'',m:['indien','sabre']}];
try{PIR449.forEach(p=>{const f={n:p.n,d:p.d,col:p.col,pv:p.pv,vit:p.vit,arme:p.arme,arm:p.arm,sp:p.sp,spn:p.spn,sp2:p.sp2,sp2n:p.sp2n,sp3:p.sp3,sp3n:p.sp3n,st:p.st};
 DUE.F[p.k]=f;window.MOD3X=window.MOD3X||{};MOD3X[p.k]=p.m;const o={k:p.k,v:p.v,songe:'forban',dem:'Un abordage réussi, ou une table gagnée au Devant-derrière',f,m:p.m};PIR437.push(o);if(typeof PERS277!=='undefined'&&!PERS277.find(x=>x.k===p.k))PERS277.push(o)})}catch(e){console.warn('p449',e)}
// un abordage réussi : un forban d'ailleurs rejoint la galerie des songes
{const a0=abordage437;abordage437=function(fin,opt){return a0.call(this,function(r){try{const ok=r&&(r.ok||r.gagne||r===true);if(ok){const V=(DEB277.lire().v)||{},L=PIR449.filter(p=>!V[p.v]);if(L.length)songe437(L[Math.floor(Math.random()*L.length)].v)}}catch(e){}return fin&&fin.apply(this,arguments)},opt)}}
