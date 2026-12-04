// ===== p538 : les gestes refaits d'après les notes du 3 décembre (« Gestes de TsaMaloya »).
// Les mains vont maintenant exactement sur les objets (fusil à deux mains, hache et houe tenues à deux mains, pilon au centre du mortier,
// kayamb, ravane, triangle qui se touchent…), les pieds ne s'enfoncent plus. Les modèles portent de nouveaux objets :
// ils restent cachés en dehors du geste qui les montre. =====
['houe','demi_d','demi_g','brin','fruit','cerises','linge','linge_tors','verre','pierre_m','racine','botte','poignee','cuillere','legume','cannes','cannes_m','natte','pot_huile',
 'panier','fagot','verre_p','pilon_s','van','van_grains','calebasse','cafeier','panier_h','corde','paille_sol','tas_paille','plante','trou','marmite','planche','fagot_sol','rocher3','tabouret','carcan']
 .forEach(n=>{if(!P3OBJ.includes(n))P3OBJ.push(n)});
// Le geste « fusil » jouait une capture Mixamo (p188) : la main gauche restait à 26 cm du fusil. Les personnages ont maintenant
// leur propre geste « fusil », crosse à l'épaule et main gauche sous le fût : c'est lui qui joue.
try{if(typeof MXGESTE188!=='undefined')delete MXGESTE188.fusil}catch(e){}
// v566 : la course refaite (bras qui s'ouvre en arrière, genoux hauts, buste penché) remplace la course Mixamo
try{if(typeof MXGESTE188!=='undefined')delete MXGESTE188.course}catch(e){}
// Les modèles portent maintenant une soixantaine d'objets. Cachés par leur os (échelle 0), ils étaient quand même envoyés à la carte
// graphique : on ne dessine que ceux dont l'os est visible (beaucoup moins d'appels quand il y a du monde dans la scène).
// Chaque personnage du jeu est une copie du modèle chargé (p209) : on lie les objets de chaque copie à leur os. La visibilité est lue
// sur l'os au moment du dessin (le moteur de rendu de cette version de three.js ne se laisse pas envelopper : render est propre à
// chaque instance). Les maillages d'objets s'appellent « o_<os> » (avant : même nom que l'os, et le chargeur en renommait un, « pilon_p_2 »).
var VIS538={n:0};
(function(){const base=s=>String(s||'').replace(/^o_/,'').replace(/_\d+$/,'').replace(/\d{3}$/,'');/* v567 : « lance001 » (doublon de nom renuméroté par Blender) se lie à l'os « lance » */
 VIS538.lie=sc=>{try{sc.traverse(o=>{if(!o.isSkinnedMesh||!o.skeleton||o.__os538)return;const n=base(o.name),m=base(o.parent&&o.parent.name);
  const b=o.skeleton.bones.find(x=>P3OBJ.includes(x.name)&&(x.name===n||x.name===m));if(!b)return;
  // v567 (« cube en l'air ») : au repos, l'os d'objet est à l'échelle 1 ; un geste qui ne le cache pas par une piste (capture Mixamo, geste où l'objet
  // n'apparaît jamais) le laissait visible, flottant. Repos à 0 : seul un geste qui le montre le fait apparaître.
  if(b.name!=='couteau_ceinture'&&!b.__rest538){b.__rest538=1;b.scale.set(0,0,0)}
  let v=o.visible!==false;o.__os538=b;VIS538.n++;Object.defineProperty(o,'visible',{get(){return v&&b.scale.x>.01},set(x){v=x},configurable:true})})}catch(e){}};
 if(typeof p3Instance==='function'){const pi=p3Instance;p3Instance=function(n){const r=pi.apply(this,arguments);if(!r||!r.then)return r;
  return r.then(I=>{try{if(I&&I.g&&I.g.scene)VIS538.lie(I.g.scene)}catch(e){}return I})}}
})();
