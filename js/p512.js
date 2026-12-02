// ===== p512 : la nature répond. Le gibier n'est plus un tas qu'on vide : il vit, saison après saison.
//  · moins on chasse, plus il y en a — et trop, c'est trop : les cochons marrons retournent les champs, mangent les racines qu'on
//    cueillait, les cabris rasent les jeunes pousses ;
//  · trop de chasse, et les bêtes s'en vont : chasseurs les mains vides, il faut monter plus haut ;
//  · les oiseaux de l'île (pigeon rose, râle, solitaire) : épargnés, ils reviennent nicher près du camp et on peut en prendre un peu, avec
//    soin ; massacrés, ils disparaissent pour de bon ;
//  · côté colon, les grandes chasses vident les Hauts — et les marrons doivent choisir : descendre, monter, ou piéger.
// Chaque basculement est raconté par un petit conte inventé (🎮), ramené à l'histoire vraie (✅). =====
// ✅ Cochons et cabris lâchés par les navigateurs pullulaient à l'arrivée des premiers habitants ; ✅ la tangue (tenrec) vient de
// Madagascar ; ✅ le solitaire, le râle de Bourbon et le pigeon rose disparaissent au début du XVIIIᵉ siècle (chasse, rats, chats).
function eco512(){if(!S)return null;return S.eco512=S.eco512||{gib:1.2,ois:1,soin:0,vu:{}}}
function chasseurs512(){try{return (S.pp||[]).filter(p=>!p.mort&&typeof tacheDe==='function'&&tacheDe(p)==='chasse').length}catch(e){return 0}}
function conte512(id,ev){if(!EV[id])EV[id]=ev;if(S.evq&&!S.evq.includes(id)&&!(S.done&&S.done[id]))S.evq.push(id)}
{const ps=ppSaison;ppSaison=function(){const r=ps.apply(this,arguments);try{if(!S||S.fin||(typeof modeHist==='function'&&modeHist()))return r;const E=eco512(),n=chasseurs512(),col=!!S.voieC;
  // le gibier : croissance logistique (capacité 2), moins la chasse du camp, moins les grandes chasses des colons qui s'étendent
  const ville=Math.min(1.2,((S.towns||[]).length)*.08),prise=n*.06+(col?.15:0)+ville*.12;E.gib=Math.max(.05,Math.min(2.4,E.gib+.22*E.gib*(1-E.gib/2)-prise));
  // les oiseaux : fragiles ; la chasse et les villes (rats, chats) les font baisser, le soin les fait remonter
  const pigeonGarde=!!S.pigR111;E.ois=Math.max(0,Math.min(2,E.ois+(pigeonGarde||E.soin?.08:.02)*E.ois*(1-E.ois/2)-(S.oisP106||0)*.015-ville*.05-(E.festin?.3:0)));E.festin=0;
  const y=S.year;
  if(E.gib>1.7&&!E.vu.trop){E.vu.trop=y;conte512('gibTrop512',{y,tag:'Conte',an:String(y),t:'Les cochons dans le champ',
   get b(){return col?'Cette saison, on a peu chassé dans les Hauts. Une nuit, une harde de cochons marrons descend jusqu’aux caféiers et retourne tout : les plants arrachés, la terre comme labourée. Les esclaves de garde ont entendu grogner jusqu’au matin.':'On a laissé les bêtes en paix. Maintenant elles sont partout : les cochons marrons ont retourné le champ de songes et mangé les racines qu’on venait cueillir. Une vieille dit : « Ce qu’on ne prend pas, la forêt le reprend autrement. »'},
   v:'✅ À l’arrivée des premiers habitants, cochons et cabris laissés par les navigateurs pullulaient dans l’île. 🎮 L’histoire de la harde est inventée.',
   get o(){return [{n:'Organiser une grande chasse',d:'Vivres +4, le gibier baisse',fx:{vivres:4},f:()=>{eco512().gib-=.6}},{n:'Clore le champ de pieux',d:'Bois −3, champs protégés',fx:{},f:()=>{try{S.res.bois=Math.max(0,(S.res.bois||0)-3)}catch(e){}eco512().gib-=.2}}]}})}
  if(E.gib<1.2)E.vu.trop=0;
  if(E.gib>1.5&&Math.random()<.4){fx({vivres:-2});journal('🐗 Les cochons marrons ont retourné un champ. Moins à cueillir cette saison.')}
  if(E.gib<.45&&!E.vu.vide){E.vu.vide=y;conte512('gibVide512',{y,tag:'Conte',an:String(y),t:'Les mains vides',
   get b(){return col?'Les grandes chasses des colons ont vidé les Hauts : plus un cabri sur les remparts. Les chasseurs de l’habitation rentrent bredouilles et les marrons, eux, descendent plus souvent la nuit, poussés par la faim.':'Les chasseurs rentrent les mains vides. Les tangues se cachent, les cabris ont fui vers les remparts. Il faut choisir : monter plus haut où il y a encore des bêtes, descendre la nuit vers les habitations, ou poser des pièges et attendre.'},
   v:'✅ La chasse des colons et l’extension des habitations ont fait reculer le gibier vers les Hauts au XVIIIᵉ siècle. 🎮 Le récit est inventé.',
   get o(){return col?[{n:'Interdire la chasse une saison',d:'Le gibier revient',fx:{coh:1},f:()=>{eco512().gib+=.3}},{n:'Doubler la garde des magasins',d:'Traque +2',fx:{traque:2}}]:[{n:'Monter plus haut',d:'Santé −1, le gibier revient plus vite',fx:{sante:-1},f:()=>{eco512().gib+=.35}},{n:'Descendre la nuit',d:'Vivres +3, traque +3',fx:{vivres:3,traque:3}},{n:'Poser des pièges et attendre',d:'Savoir +1',fx:{savoir:1},f:()=>{eco512().gib+=.15}}]}})}
  if(E.gib>.8)E.vu.vide=0;
  if(E.gib<.6&&n>0)fx({vivres:-1});
  // les oiseaux épargnés reviennent nicher près du camp : la chasse avec soin
  if((pigeonGarde||E.ois>1.4)&&!E.vu.nid&&y<1730){E.vu.nid=y;conte512('nids512',{y,tag:'Mythe',an:String(y),t:'Les nids autour du camp',
   get b(){return 'Depuis qu’on a laissé vivre les oiseaux, ils sont revenus. Le pigeon rose niche dans les tamarins au-dessus du camp, un râle court entre les fougères au bord de la source. Les enfants les nourrissent. Les chasseurs les regardent.'},
   v:'✅ Le pigeon rose et le râle de Bourbon étaient peu farouches et ont disparu au tout début du XVIIIᵉ siècle. 🎮 Ici, parce qu’on les a épargnés, ils tiennent encore un peu : c’est l’uchronie du jeu.',
   get o(){return [{n:'En prendre un peu, avec soin',d:'Vivres +1 chaque saison, les oiseaux tiennent',fx:{vivres:1},f:()=>{eco512().soin=1}},{n:'Les laisser : ce sont les esprits du lieu',d:'Mystique +2',fx:{myst:2},f:()=>{eco512().soin=1}},{n:'Un grand festin',d:'Vivres +5, ils ne reviendront plus',fx:{vivres:5},f:()=>{eco512().festin=1;eco512().soin=0}}]}})}
  if(E.soin&&E.ois>.6&&Math.random()<.5)fx({vivres:1});
  if(E.ois<.08&&!E.vu.fin){E.vu.fin=y;journal('🕊 On n’a plus vu de pigeon rose depuis deux saisons. Les anciens disent qu’il est parti chez les ancêtres.')}
 }catch(e){console.warn('p512',e)}return r}}
// les choix des contes : appliquer f() en plus des effets fx habituels
{const ch=choisir;choisir=function(id,k){try{if(/512$/.test(id||'')){const e=EV[id],o=e&&optsDe(id,e)[k];if(o&&o.f)o.f()}}catch(e){}return ch.apply(this,arguments)}}
try{Object.assign(window.TR363=window.TR363||{},{'Les cochons dans le champ':'The pigs in the field','Les mains vides':'Empty-handed','Les nids autour du camp':'The nests around the camp'})}catch(e){}
