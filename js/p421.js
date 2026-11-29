// p421 : 1663-1664, le groupe de Payen. Ni maître, ni esclaves, ni Compagnie : deux Français et dix Malgaches au bord de l'étang
// de Saint-Paul, puis les Malgaches qui partent dans la montagne. L'incarnation à cette date ne parle plus d'atelier, de commandeur,
// de registre de la Compagnie ni de chasseurs de marrons (les premières recherches viennent avec Regnault, en 1665).
function payen421(I){try{const J=I||(typeof INC!=='undefined'?INC:null);return an405(J)<1665}catch(e){return false}}
{const T0={colon:TACHE405.colon,marron:TACHE405.marron};
 const colon1663=[{de:6,a:9,t:'Défricher un coin de terre près de l’étang',dur:5,ko:()=>'Le bois n’a pas reculé : rien ne sera semé cette lune.'},
  {de:9,a:12,t:'Semer avec les Malgaches : tabac, patates, riz',dur:5,ko:()=>'Rien n’est semé : on mangera ce que la forêt donne.'},
  {de:15,a:17,t:'Pêcher dans l’étang ou chasser la tortue',dur:4,ko:()=>{fx405({vivres:-2},'Pas de pêche ce soir : on partage le peu qui reste.');return 'Le repas est maigre.'}},
  {de:17,a:19,t:'Guetter une voile dans la baie',dur:3,ko:()=>'Aucun guet : si un navire passe, il ne s’arrêtera pas.'}];
 const garde1663={de:21,a:24,t:'Monter la garde au-dessus de l’étang',dur:6,ko:()=>{fx405({coh:-2},'Personne au guet. Personne ne vous cherche encore ; mais en bas, Payen sait que vous êtes partis.');return 'Une nuit sans guet.'}};
 Object.defineProperty(TACHE405,'colon',{configurable:true,enumerable:true,get:()=>payen421()?colon1663:T0.colon});
 Object.defineProperty(TACHE405,'marron',{configurable:true,enumerable:true,get:()=>payen421()?T0.marron.slice(0,4).concat([garde1663]):T0.marron})}
{const I0=INV405.colon;Object.defineProperty(INV405,'colon',{configurable:true,enumerable:true,get:()=>payen421()?{fusil:1,couteau:1,bourse:4}:I0})}
{const s0=statut405;statut405=function(I){const o=s0.apply(this,arguments);try{if(!payen421(I))return o;
  if(o.r==='colon')Object.assign(o,{titre:'Premier habitant',anc:'Avec Louis Payen, au bord de l’étang de Saint-Paul — sans maître ni esclaves, ni Compagnie',ep:'avant la colonie'});
  else if(o.r==='marron')Object.assign(o,{titre:'Malgache de Fort-Dauphin',anc:'Venu avec Payen, parti dans la montagne — aucune loi d’esclavage ne vous réclame encore',ep:'avant la colonie'});
 }catch(e){}return o}}
// le couteau : en 1663 il n'y a ni cannes ni habitation à qui le prendre
{const c0=OBJ405.couteau;Object.defineProperty(OBJ405,'couteau',{configurable:true,enumerable:true,get:()=>payen421()?['🔪','Couteau','Apporté de Fort-Dauphin. Il coupe, taille, et frappe le silex.']:c0})}
// le panneau de statut (P) ajoute ce qu'on sait et ce qu'on ignore
const NOTE421='✅ Fait attesté : Louis Payen, un autre Européen, sept hommes et trois femmes de Madagascar débarquent en novembre 1663 ; les Malgaches partent bientôt dans les hauteurs. ❓ À vérifier : leur statut exact (compagnons engagés, domestiques ou captifs) n’est pas fixé par les archives connues ; aucun texte ne les dit esclaves. L’esclavage ne prend forme dans l’île qu’avec la colonie de la Compagnie, à partir de 1665.';
{const p0=statutPan405;statutPan405=function(){const r=p0.apply(this,arguments);try{if(payen421()){const d=document.getElementById('stat405');if(d&&!d.querySelector('.n421')){const n=document.createElement('p');n.className='n421';n.style.cssText='font-size:12.5px;line-height:1.45;opacity:.9;margin:10px 0 0;max-width:420px';n.textContent=NOTE421;d.appendChild(n)}}}catch(e){}return r}}
try{Object.assign(window.TR363=window.TR363||{},{'Premier habitant':'First settler','Malgache de Fort-Dauphin':'Malagasy from Fort-Dauphin',
 'Avec Louis Payen, au bord de l’étang de Saint-Paul — sans maître ni esclaves, ni Compagnie':'With Louis Payen, by the Saint-Paul pond — no masters, no slaves, no Company',
 'Venu avec Payen, parti dans la montagne — aucune loi d’esclavage ne vous réclame encore':'Came with Payen, gone to the mountains — no slavery law claims you yet',
 'Défricher un coin de terre près de l’étang':'Clear a patch of land by the pond','Semer avec les Malgaches : tabac, patates, riz':'Sow with the Malagasy: tobacco, sweet potatoes, rice',
 'Pêcher dans l’étang ou chasser la tortue':'Fish in the pond or hunt tortoises','Guetter une voile dans la baie':'Watch the bay for a sail','Monter la garde au-dessus de l’étang':'Keep watch above the pond'})}catch(e){}
