// ===== p697 (v686) : une vie au volcan — Bory de Saint-Vincent monte au Piton de la Fournaise (octobre 1801) =====
// Aucune incarnation ne passait par le volcan : l'océanite et les olivines verte et rouge n'existaient qu'au camp et en duel.
// ✅ Archive : Jean-Baptiste Bory de Saint-Vincent, naturaliste de l'expédition Baudin, resté dans les îles, monte au Piton de la Fournaise
//    en octobre 1801 avec de Jouvancourt ; il en écrit la première description scientifique d'ensemble (Voyage dans les quatre principales
//    îles des mers d'Afrique, 1804). Il donne au mamelon le nom de son ancien professeur, Dolomieu, dont il vient d'apprendre la mort ;
//    le cratère du sommet prend le nom de Bory (le nom est attribué à Jouvancourt dans certains récits).
// ✅ Les ascensions se faisaient avec des porteurs et des guides, surtout des Petits-Blancs, en dormant dans les grottes (Caverne des
//    Lataniers) — Ministère de la Culture, archéologie de l'océan Indien. Les premiers à voir le sommet furent sans doute des marrons et
//    des chasseurs ; la première ascension enregistrée est celle du chevalier de Palmaroux (1751), puis Crémont (1768), Commerson (1771).
// 🎮 Le trajet heure par heure et les tâches sont une reconstitution.
try{Object.assign(INC287,{
 vieBory:{n:'Bory de Saint-Vincent',sous:'Le naturaliste au volcan — octobre 1801',fin:{f:'libre'},ch:[
  {t:'Au sommet du volcan',an:'octobre 1801',role405:'naturaliste',hr405:6,lave697:1,heros:{n:'Bory de Saint-Vincent',m:'jeune_colon'},
   comp:[{n:'de Jouvancourt',m:'p7_colon'},{n:'un guide des Hauts',m:'homme_chemise'}],
   obj:'De la Plaine des Sables jusqu’au cratère du sommet, en ramassant les pierres du volcan',b0:4,b1:4,chas:0,faux:0,
   route:[[55.655,-21.226],[55.672,-21.221],[55.6885,-21.2188],[55.6955,-21.2215],[55.7035,-21.2345],[55.7105,-21.2435]],
   intro:'Octobre 1801. Bory de Saint-Vincent a vingt-trois ans ; naturaliste de l’expédition Baudin, il l’a quittée pour explorer seul les îles. Avec de Jouvancourt et un guide des Hauts, il traverse la Plaine des Sables, descend le rempart et marche sur les coulées vers le sommet du volcan. Sur la lave noire, des grains verts brillent : l’olivine.',
   finT:'Au sommet, Bory nomme un mamelon du nom de son ancien maître, Dolomieu, dont il vient d’apprendre la mort. Le grand cratère portera le sien : le cratère Bory. Son livre, en 1804, donnera la première description scientifique du volcan.',
   v:'Archive : l’ascension d’octobre 1801, Jouvancourt, les noms Dolomieu et Bory, le livre de 1804. Le détail du trajet, les heures et les pierres ramassées sont une reconstitution.'}]}});
 if(typeof VIES406!=='undefined'&&!VIES406.includes('vieBory'))VIES406.push('vieBory')}catch(e){console.warn('p697',e)}
// son état : un naturaliste, avec ses outils
try{Object.assign(OBJ405,{marteau697:['🔨','Marteau','Pour détacher les échantillons de lave.'],sac697:['🎒','Sac à échantillons','Les laves, les cristaux, les plantes séchées, chacun dans son papier.'],crayon697:['✏️','Crayons et papier','Pour dessiner le cratère et les coulées.']});
 Object.assign(INV405,{naturaliste:{carnet:1,marteau697:1,sac697:1,crayon697:1,montre:1}});
 Object.assign(TACHE405,{naturaliste:[{de:6,a:9,t:'Noter le ciel, le vent et le froid du matin',dur:3,ko:()=>'La page du matin restera blanche.'},{de:11,a:14,t:'Dessiner le cratère et les coulées',dur:6,ko:()=>'Il n’y aura pas de dessin du cratère.'},{de:16,a:18,t:'Étiqueter les échantillons avant la nuit',dur:4,ko:()=>'Le soir, on ne sait plus quelle pierre vient d’où.'}]})}catch(e){console.warn('p697',e)}
if(typeof statut405==='function'){const s0=statut405;statut405=function(I){if(role405(I)!=='naturaliste')return s0.apply(this,arguments);const o=s0.call(this,Object.assign({},I,{C:Object.assign({},I.C,{role405:'colon'})}));
 return Object.assign(o,{r:'naturaliste',titre:'Naturaliste',anc:'Officier et savant, venu avec l’expédition Baudin, resté dans les îles',q:{'Connaissance du pays':25,'Discrétion':20,'Autorité':50,'Endurance':70,'Science':90}})}}
function lave697(){try{if(window.LAVE697)return true;return typeof INC!=='undefined'&&INC&&INC.C&&INC.C.lave697}catch(e){return false}}
// la lave : un sol noir et presque sans arbres (quelques fougères et bruyères des Hauts sur les vieilles coulées)
if(typeof incBiome287==='function'){const b0=incBiome287;incBiome287=function(b){if(lave697())return {sol:[.16,.15,.14],tr:.08,fo:0x5d6a48,d:.004}/* 60 000 tirages : à .05, c'était encore 3 000 arbres */;return b0.apply(this,arguments)}}
if(typeof incOuvrir287==='function'){const o0=incOuvrir287;incOuvrir287=function(k,ci){try{const E=INC287[k],C=E&&E.ch[ci||0];window.LAVE697=!!(C&&C.lave697)}catch(e){window.LAVE697=false}try{const r=o0.apply(this,arguments);/* pas de rivière sur le volcan : l'incarnation en trace toujours une le long du chemin ; ici on l'efface (l'eau, et les galets et gués qui s'y posent ensuite) */try{if(typeof INC!=='undefined'&&INC&&INC.C&&INC.C.lave697){INC.riv=[];INC.S3.traverse(m=>{if(m.isMesh&&m.material&&m.material.color&&m.material.color.getHex()===0x3f6a72&&m.material.opacity===.8)m.visible=false})}}catch(e){}return r}finally{window.LAVE697=false}}}
try{Object.assign(window.TR363=window.TR363||{},{'Bory de Saint-Vincent':'Bory de Saint-Vincent','Le naturaliste au volcan — octobre 1801':'The naturalist on the volcano — October 1801','Au sommet du volcan':'At the top of the volcano','Naturaliste':'Naturalist'})}catch(e){}
// la texture de sol des incarnations (herbe, terre) éclaircit tout : sur la lave, pas de texture, le noir reste noir
if(typeof solInc632==='function'){const s0=solInc632;solInc632=function(C){if(C&&C.lave697)return null;return s0.apply(this,arguments)}}
// la végétation des incarnations (p337, p506, p627) se règle par région : au volcan, presque rien — quelques branles (bruyères) sur les
// vieilles coulées, des touffes rases et grises. ✅ Branles et ambavilles colonisent les coulées anciennes des Hauts du volcan.
if(typeof region337==='function'){const r0=region337;region337=function(C){if(C&&C.lave697)return {n:'volcan',arb:['plante_branle'],k:.08,herbe:[0x5d5a48,0x4a4838,0x6a6450]};return r0.apply(this,arguments)}}
// v687 : la nature des modèles de la communauté (p627) se choisit aussi par région ; une région inconnue retombait sur la « mi-pente »
// (bananiers, songes, bambous, palmistes) — c'étaient les arbres et la grande feuille restés sur la lave. Au volcan : des blocs de lave,
// des tas de pierres, quelques touffes rases.
try{if(typeof NAT627!=='undefined')NAT627.volcan=[['rochers',1],['tasrochers',.8],['rocherplat',.6],['carex',.25],['brindilles',.3]]}catch(e){}
