// ===== p489 : le prélude a deux voies. Les pages qu'on lit avant de jouer étaient les mêmes pour le colon et le marron ; les pirates
// n'apparaissaient que dans le film final (qu'on peut passer). Côté marron, le prélude raconte maintenant aussi d'où viennent les
// premiers marrons : la Grande Île et ses peuples, Fort-Dauphin, les dix Malgaches de 1663, et les pirates de la zone. =====
const PRO_C489=PRO.slice();
const PRO_M489=[
 ['XVIᵉ – XVIIᵉ siècle','Sur la Grande Île, Madagascar, des royaumes : les Sakalava à l’ouest, les Merina sur les hautes terres, les Antanosy au sud-est. On y commerce le riz, les bœufs — et des captifs, vendus aux navires arabes, puis européens.','h'],
 ['1643 – 1674','Les Français bâtissent Fort-Dauphin chez les Antanosy. Alliances, guerres, razzias de bœufs et de captifs. En 1674, après un massacre, les derniers Français s’enfuient vers Bourbon avec ceux qui les suivent, de gré ou de force.','h'],
 ['1663 – 1664','Louis Payen débarque dans la baie de Saint-Paul avec un autre Français et dix Malgaches, dont trois femmes. Ils vivent dans une grotte au pied de la falaise, au bord de l’étang. Le groupe se divise vite. Les femmes ne sont que trois ; les Malgaches veulent vivre libres ; ils se méfient de ces Français qu’ils ont vus à l’œuvre à Fort-Dauphin ; et les huit autres Français attendus ne sont jamais venus — ils sont les plus nombreux. Quelques mois plus tard, ils quittent la grotte et partent dans les montagnes : ce sont les premiers marrons de l’île. (La grotte s’appelle aujourd’hui « grotte des Premiers Français ».)','h'],
 ['1690 – 1730','Les pirates tiennent les baies de Madagascar : l’île Sainte-Marie, la baie d’Antongil. Ils commercent avec les rois de la côte — des captifs contre des armes. Leurs enfants, les Zana-Malata, comptent dans l’histoire de la côte est. Certains viennent finir leurs jours à Bourbon. En 1721, devant Saint-Denis, La Buse et Taylor prennent un vaisseau portugais chargé de trésors.','h']];
function remplirPRO489(){const L=(typeof VOIEC!=='undefined'&&VOIEC==='m')?PRO_C489.filter(a=>!/^1663$|^1646$/.test(a[0])).concat(PRO_M489):PRO_C489;PRO.length=0;L.forEach(a=>PRO.push(a))}
{const p0=prologue;prologue=function(k){if(k===0)remplirPRO489();return p0.apply(this,arguments)}}
try{Object.assign(window.TR363=window.TR363||{},{"XVIᵉ – XVIIᵉ siècle":"16th – 17th century"})}catch(e){}
