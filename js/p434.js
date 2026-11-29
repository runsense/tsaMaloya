
// ===== p434 : un petit lexique dans tout le jeu — les mots créoles et malgaches (razana, ody, saisie, kabar…) sont soulignés en
// pointillé ; le survol (ou le doigt) donne leur sens, et ce qu'on dit aujourd'hui en créole réunionnais.
// Et le saisie de vacoa : une fiche (✅ / 🗣 / ❓), et le « tressage qui parle » comme ruse du messager marron (🎮). =====
const LEX434={
 razana:'malgache : les ancêtres, les morts de la famille, qu’on honore et qu’on consulte. En créole réunionnais d’aujourd’hui on dit plutôt « zansèt » (nout zansèt) ou « lé mor » ; on leur fait un « servis » (servis kabaré, servis malgas).',
 zansèt:'créole : les ancêtres (de « les ancêtres »). On les honore par un servis.',
 ody:'malgache : un charme, un objet de protection préparé par le devin-guérisseur.',
 fady:'malgache : un interdit sacré (un geste, un aliment, un lieu), propre à une famille ou à un lieu.',
 hasina:'malgache : la force sacrée, la bénédiction qui passe des ancêtres aux vivants.',
 ombiasy:'malgache : le devin-guérisseur, qui lit les graines (sikidy) et prépare les ody.',
 sikidy:'malgache : la divination par les graines disposées en figures.',
 tromba:'malgache : le culte où l’esprit d’un ancêtre (souvent royal) prend possession d’un vivant pour parler.',
 famadihana:'malgache : le « retournement des morts », sur les Hautes Terres : on rouvre le tombeau et l’on change les linceuls.',
 tsihy:'malgache : la natte tressée — le saisie des Réunionnais.',
 saisie:'créole (sézi) : la natte de vacoa tressée — pour dormir, s’asseoir, faire sécher le café, emballer.',
 sézi:'créole : le saisie, natte de vacoa tressée.',
 vacoa:'le Pandanus utilis, arbre du littoral ; ses longues feuilles, épluchées de leurs épines, séchées et fendues, se tressent.',
 kabar:'créole : le rassemblement du soir, où l’on joue le maloya, chante, danse, et honore les ancêtres.',
 servis:'créole : le service rituel aux ancêtres (servis kabaré, servis malgas) : offrandes, chants, repas partagé.',
 gramoun:'créole : un ancien, une personne âgée (de « grand monde »).',
 gramoune:'créole : une ancienne.',
 tisaneur:'créole : le guérisseur par les plantes.',
 tisaneuse:'créole : la guérisseuse par les plantes.',
 roulèr:'créole : le grand tambour du maloya, un tonneau tendu d’une peau, joué assis à califourchon.',
 kayamb:'créole : le hochet plat du maloya, en tiges de fleurs de canne, rempli de graines.',
 marron:'un esclave enfui dans les Hauts, qui vit libre (de l’espagnol cimarrón).',
 lontan:'créole : autrefois, le temps d’avant.'};
{const st=document.createElement('style');st.textContent='abbr.lex434{text-decoration:underline dotted rgba(232,200,120,.85);text-underline-offset:3px;cursor:help}';document.head.appendChild(st)}
function lex434(root){for(let i=0;i<14;i++)if(!lex1434(root))break}
function lex1434(root){let fait=0;try{const mots=Object.keys(LEX434),re=new RegExp('(^|[^\\p{L}])('+mots.join('|')+')(?=[^\\p{L}]|$)','iu');
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||p.closest('abbr,script,style,textarea,input,select,option,button,canvas,#lex434x'))return NodeFilter.FILTER_REJECT;return re.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});
 const L=[];while(w.nextNode())L.push(w.currentNode);
 L.slice(0,200).forEach(n=>{const m=n.nodeValue.match(re);if(!m)return;const i=m.index+m[1].length,mot=m[2],d=LEX434[mot.toLowerCase()];if(!d)return;
  const a=document.createElement('abbr');a.className='lex434';a.textContent=mot;a.title=d;a.dataset.bulle=d;const r=n.splitText(i);r.nodeValue=r.nodeValue.slice(mot.length);n.parentNode.insertBefore(a,r);fait++})}catch(e){}return fait}
{const Q=new Set();let t=null;const go434=()=>(window.OBS434=new MutationObserver(rs=>{rs.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===3)n=n.parentElement;if(n&&n.nodeType===1&&!(n.classList&&n.classList.contains('lex434')))Q.add(n)}));if(!Q.size||t)return;t=setTimeout(()=>{t=null;const L=[...Q];Q.clear();L.forEach(n=>{if(n.isConnected)lex434(n)})},120)})).observe(document.body,{childList:true,subtree:true});if(document.body)go434();else addEventListener('DOMContentLoaded',go434)}
// ---------- le saisie : la fiche ----------
Object.assign(EV,{saisie434:{tag:'Mémoire',an:'vers 1665',si:()=>S&&!S.voieC&&S.year>=1666&&S.year<1720&&!(S.done&&S.done.saisie434),t:'Le saisie',
 b:'Une femme du camp tresse une natte de vacoa : elle a épluché les longues feuilles de leurs épines, les a fait sécher trois jours, fendues en lanières, et ses doigts vont vite. Ce soir on dormira dessus ; demain on y fera sécher les graines ; un jour, on y déposera les offrandes aux ancêtres.',
 v:'Le tressage est venu avec les premiers Malgaches de l’île.',
 h:'✅ Le savoir-faire du tressage arrive avec les premiers Malgaches, dès les années 1660 ; à Bourbon, les feuilles du vacoa (Pandanus utilis) remplacent les joncs de Madagascar. ✅ Avec le café, à partir de 1715, nattes et sacs de vacoa servent à faire sécher et à emballer les grains. 🗣 Le saisie reste d’usage quotidien jusqu’aux années 1950-1960 (matelas, tapis, tentes — les paniers souples à deux anses —, cloisons), puis cède au jute et au plastique. 🗣 À Madagascar, la natte (tsihy) accompagne la vie jusqu’à la tombe, et l’on y dépose les offrandes aux ancêtres ; à La Réunion, le servis malgas la garde. ❓ Le mot créole « saisie » (sézi) viendrait du malgache tsihy : c’est l’étymologie proposée, non établie. ❓ À Madagascar, on parle de nattes dont le motif « parle » (rary miteny) ; rien ne l’atteste chez les marrons de Bourbon.',
 o:[{n:'Apprendre à tresser',d:'Cohésion +1, savoir +1.',fx:{coh:1,savoir:1}},{n:'La garder pour les ancêtres',d:'Mystique +1.',fx:{myst:1}}]}});
// ---------- l'espion : le tressage qui parle ----------
try{const M=ESP279.M.messager;M.t='Une femme des cases attend le mot du royaume des Hauts : le jour et le chemin de la fuite. Vous lui portez un saisie : le motif de son bord dit la lune et la ravine, et le maître n’y verra qu’une natte. Atteignez sa case (✦) sans être reconnu, puis repartez. Un déguisement de cafre de maison est caché près des cuisines. 🎮 Le « tressage qui parle » est une idée du jeu : à Madagascar on parle de nattes dont le motif porte un message (rary miteny), mais rien ne l’atteste chez les marrons de Bourbon.'}catch(e){}
try{Object.assign(window.TR363=window.TR363||{},{'Le saisie':'The saisie (woven mat)','Apprendre à tresser':'Learn to weave','La garder pour les ancêtres':'Keep it for the ancestors','Une femme du camp tresse une natte de vacoa : elle a épluché les longues feuilles de leurs épines, les a fait sécher trois jours, fendues en lanières, et ses doigts vont vite. Ce soir on dormira dessus ; demain on y fera sécher les graines ; un jour, on y déposera les offrandes aux ancêtres.':'A woman of the camp is weaving a vacoa mat: she has stripped the long leaves of their thorns, dried them for three days, split them into strips, and her fingers move fast. Tonight people will sleep on it; tomorrow grain will dry on it; one day, offerings to the ancestors will be laid on it.','✅ Le savoir-faire du tressage arrive avec les premiers Malgaches, dès les années 1660 ; à Bourbon, les feuilles du vacoa (Pandanus utilis) remplacent les joncs de Madagascar. ✅ Avec le café, à partir de 1715, nattes et sacs de vacoa servent à faire sécher et à emballer les grains. 🗣 Le saisie reste d’usage quotidien jusqu’aux années 1950-1960 (matelas, tapis, tentes — les paniers souples à deux anses —, cloisons), puis cède au jute et au plastique. 🗣 À Madagascar, la natte (tsihy) accompagne la vie jusqu’à la tombe, et l’on y dépose les offrandes aux ancêtres ; à La Réunion, le servis malgas la garde. ❓ Le mot créole « saisie » (sézi) viendrait du malgache tsihy : c’est l’étymologie proposée, non établie. ❓ À Madagascar, on parle de nattes dont le motif « parle » (rary miteny) ; rien ne l’atteste chez les marrons de Bourbon.':'✅ The weaving skill arrives with the first Malagasy people, from the 1660s; on Bourbon, vacoa leaves (Pandanus utilis) replace the rushes of Madagascar. ✅ With coffee, from 1715, vacoa mats and bags are used to dry and pack the beans. 🗣 The saisie stays in daily use until the 1950s-1960s (mattress, rug, “tentes” — soft two-handled baskets —, partitions), then gives way to jute and plastic. 🗣 In Madagascar the mat (tsihy) accompanies life to the grave, and offerings to the ancestors are laid on it; in Réunion, the servis malgas keeps it. ❓ The Creole word “saisie” (sézi) is said to come from Malagasy tsihy: a proposed etymology, not established. ❓ In Madagascar people speak of mats whose pattern “speaks” (rary miteny); nothing attests it among the maroons of Bourbon.','Le tressage est venu avec les premiers Malgaches de l’île.':'Weaving came with the island’s first Malagasy people.'})}catch(e){}
