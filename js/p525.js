// ===== p525 : chaque incarnation a le corps et les gestes de son rôle. Avant, des colons et des chefs prenaient des corps du
// camp : Mussard (le chasseur de marrons, un colon créole) avait le corps d'un marron en pagne, Michel Debré celui d'un homme
// en chemise déchirée marchant dans les champs, et le roi élu de l'utopie celui d'un jeune en pagne. Et tous avaient la barre
// des marrons : sagaie, camarons, brume des ancêtres.
//  · les corps : les colons prennent un corps de colon ; les rois et chefs élus portent le lamba des grands, rayé, sur l'épaule ;
//  · les gestes : le député serre des mains, le chasseur relève les traces, le pirate fait le point ;
//  · les lieux : Debré et le gouverneur traversent Saint-Denis par les rues, pas par la savane ; l'habitation Desbassayns est
//    défrichée, pas une forêt fermée ;
//  · le lit de galets suit le creux de la ravine : on ne s'y enfonce plus jusqu'aux chevilles. =====
const ROI525=/Andrianaivo|Le chef élu|roi de tous|Baal/i;
function corps525(d){if(!d||!d.n)return;const n=d.n;
 if(/François Mussard/.test(n))d.m='p7_colon';
 else if(/Michel Debré/.test(n))d.m='depute1960';/* v559 : modèle Meshy, costume des années 1960 */
 else if(/^La Buse$|^Misson$/.test(n))d.m='pirate1720';/* v559 : modèle Meshy, forban du début du XVIIIᵉ */
 else if(/jeune habitant de Saint-Paul/.test(n))d.m='jeune_colon';
 else if(/^Andrianaivo$/.test(n)&&d.m==='jeune_pagne')d.m='homme_chemise'}
try{Object.values(INC287).forEach(E=>(E.ch||[]).forEach(C=>{corps525(C.heros);(C.comp||[]).forEach(corps525);
  if(C.heros&&/Michel Debré|^le gouverneur$/.test(C.heros.n))C.ville=1;
  if(C.heros&&/Madame Desbassayns/.test(C.heros.n)){C.b0=0;C.b1=0}}))}catch(e){console.warn('p525 inc',e)}
try{Object.values(PAS327).forEach(D=>{corps525(D.h);Object.values(D.c||{}).forEach(c=>corps525(c.h))})}catch(e){console.warn('p525 pas',e)}
// les gestes selon le rôle
try{Object.assign(TAL300,{depute525:[['carte','Consulter la carte'],['mains','Serrer des mains'],['discours','Relire son discours']],
 chasseur525:[['pister','Relever les traces'],['carte','Consulter la carte'],['prier','Prier un moment']]})}catch(e){}
{const c0=camp344;camp344=function(I){try{const C=I&&I.C;if(C){if(C.role405==='depute')return 'depute525';if(C.role405==='chasseur'||(C.heros&&/Mussard/.test(C.heros.n)))return 'chasseur525';if(C.role405==='pirate'||(C.heros&&/^La Buse$|^Misson$/.test(C.heros.n)))return 'marin344';if(C.heros&&/^(p7_colon|jeune_colon)$/.test(C.heros.m))return 'colon344'}}catch(e){}return c0.apply(this,arguments)}}
{const t0=talent300;talent300=function(i){try{const I=INC,c=camp344(I);if(I&&I.st&&!I.pause&&(c==='depute525'||c==='chasseur525')){const t=TAL300[c][i];if(!t)return;const now=performance.now();I.cd525=I.cd525||{};
  const cd=(k,s)=>{if(I.cd525[k]&&now<I.cd525[k]){incMsg287('Pas encore ('+Math.ceil((I.cd525[k]-now)/1000)+' s).');return true}I.cd525[k]=now+s*1000;return false};const E=d=>{I.endu=Math.max(0,Math.min(100,(I.endu==null?100:I.endu)+d))};
  if(t[0]==='mains'){if(cd('mains',30))return;E(10);incMsg287(['Une poignée de main, un mot sur la route du littoral : on vous reconnaît.','Un docker du Port vous serre la main sans sourire. Il votera, mais pour qui ?','Une marchande vous tend la main ; derrière elle, quelqu’un crie « autonomie ! ».'][Math.floor(Math.random()*3)]);try{hud290()}catch(e){}return}
  if(t[0]==='discours'){if(cd('discours',45))return;E(8);incMsg287('Vous relisez vos notes : le département, la France, la route, l’école. Les mots de l’adversaire aussi — l’autonomie.');try{hud290()}catch(e){}return}
  if(t[0]==='pister'){if(cd('pister',30))return;E(5);incMsg287(['Une branche cassée à hauteur d’homme : ils sont passés par là.','Des cendres froides, deux jours au moins.','Une trace de pied nu dans la boue de la ravine, vers le haut.'][Math.floor(Math.random()*3)]);I.zoom342=1;try{incCarteMaj287()}catch(e){}return}}}catch(e){console.warn('p525 tal',e)}return t0.apply(this,arguments)}}
// le lamba des grands, pour les rois et chefs élus
function lamba525(o){try{if(!o||!o.root||o.root.userData.lamba525)return;let sp=null;o.root.traverse(b=>{if(b.isBone&&!sp&&/^Spine01$|^Spine02$/.test(b.name))sp=b});if(!sp)o.root.traverse(b=>{if(b.isBone&&!sp&&/Spine/.test(b.name))sp=b});if(!sp)return;o.root.userData.lamba525=1;
  const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');x.fillStyle='#e8dcc0';x.fillRect(0,0,64,128);['#8a1e1a','#2a2a2a','#8a1e1a'].forEach((col,i)=>{x.fillStyle=col;x.fillRect(0,96+i*9,64,5)});for(let i=0;i<64;i+=4){x.fillStyle='rgba(0,0,0,.05)';x.fillRect(i,0,1,128)}
  const t=new THREE.CanvasTexture(c);const m=new THREE.Mesh(new THREE.CylinderGeometry(.17,.25,.62,16,1,true,-.4,Math.PI*1.55),new THREE.MeshLambertMaterial({map:t,side:THREE.DoubleSide}));
  sp.updateWorldMatrix(true,false);const ws=new THREE.Vector3();sp.getWorldScale(ws);const rs=new THREE.Vector3();o.root.getWorldScale(rs);const k=rs.y/(ws.y||1);m.scale.setScalar(k);m.position.set(0,-.06*k,0);m.rotation.z=.12;sp.add(m)}catch(e){}}
setInterval(()=>{try{const I=typeof INC!=='undefined'&&INC;if(!I||!I.C)return;[I.h].concat(I.cps||[]).forEach(o=>{if(o&&o.d&&ROI525.test(o.d.n||''))lamba525(o)})}catch(e){}},800);
// Saint-Denis par les rues : les incarnations marquées « ville » hors épopées s'habillent comme les épopées en ville
{const o=incOuvrir287;incOuvrir287=function(){const r=o.apply(this,arguments);try{const I=INC;if(I&&I.C&&I.C.ville&&!String(I.k).startsWith('epc327_')&&typeof habiller335==='function'&&!I.hab525){I.hab525=1;setTimeout(()=>{try{if(INC===I)habiller335(I,String(I.k),I.ci|0)}catch(e){console.warn('p525 ville',e)}},300)}}catch(e){}return r}}
try{Object.assign(window.TR363=window.TR363||{},{'Serrer des mains':'Shake hands','Relire son discours':'Read over the speech','Relever les traces':'Read the tracks'})}catch(e){}
// la cour : un haut personnage ne marche jamais seul. Ceux qui l'entourent sont des gens libres de son monde (famille, officiers,
// secrétaire, régisseur, élus) — jamais de maîtres et d'esclaves dans la même scène. Ils marchent dans ses pas dès le départ.
// Exception voulue : les domestiques de la maison (« cafres de salon »), esclaves eux aussi, mais attachés à la grande case — ménage,
// cuisine, rangement — vêtus propre, et qui vivaient autour des maîtres. Ils ne sont pas les esclaves des champs.
// ✅ Le gouverneur préside le Conseil supérieur, entouré d'officiers et de conseillers ; Madame Desbassayns dirige l'habitation avec ses
// fils et un régisseur ; le député en campagne va avec ses collaborateurs et les élus de sa majorité. 🎮 Le nombre et les visages.
const COUR525={'le gouverneur':[['un officier de la garnison','milicien'],['le secrétaire du Conseil','jeune_colon'],['un conseiller','p7_colon']],
 'La Bourdonnais':[['un officier de la garnison','milicien'],['son secrétaire','jeune_colon']],
 'Madame Desbassayns':[['un de ses fils','jeune_colon'],['le régisseur','p7_colon'],['une de ses filles','colone'],['une servante de la maison','servante']],
 'Michel Debré':[['un collaborateur','depute1960'],['un élu de la majorité','depute1960']]/* v559 : le gendarme de 1963 attend son modèle ; un milicien du XVIIIᵉ n'avait rien à faire là */};
function cour525(h,comp){const L=COUR525[h&&h.n];if(!L)return comp||[];const c=(comp||[]).slice();L.forEach(([n,m])=>{if(!c.some(x=>x.n===n))c.push({n,m,cour525:1})});return c}
try{Object.values(INC287).forEach(E=>(E.ch||[]).forEach(C=>{if(C.heros&&COUR525[C.heros.n])C.comp=cour525(C.heros,C.comp)}))}catch(e){console.warn('p525 cour',e)}
{const m0=marcher327;marcher327=function(k,ci,C,P,suite){const r=m0.apply(this,arguments);try{const E=INC287['epc327_'+k+'_'+ci],c=E&&E.ch[0];if(c&&c.heros&&COUR525[c.heros.n]&&INC&&INC.C===c&&!INC.cour525){/* l'incarnation est déjà ouverte : on ajoute la cour dans la scène */INC.cour525=1;const I=INC;cour525(c.heros,[]).forEach((d,i)=>{const o={d,x:I.h.x-1-i,z:I.h.z-1.5-i,ang:0,root:null,mx:null,clip:''};p3Charge(d.m);const at=()=>{if(INC!==I)return;if(!P3.buf[d.m]){if(P3.ok[d.m]===0)return;setTimeout(at,300);return}p3Instance(d.m).then(Q=>{if(INC!==I)return;o.root=Q.g.scene;o.anim=Q.g.animations;o.mx=Q.mx;I.S3.add(o.root);incClip287(o,'repos_debout')}).catch(()=>{})};setTimeout(at,40);I.cps.push(o)})}}catch(e){console.warn('p525 cour327',e)}return r}}
setInterval(()=>{try{const I=typeof INC!=='undefined'&&INC;if(!I||!I.cps)return;I.cps.forEach(o=>{if(o.d&&o.d.cour525&&!o.cour525){o.cour525=1;/* une seule fois : ensuite le joueur peut les envoyer à une tâche */if(o.t428)o.t428.mode='suit';else o.t428={mode:'suit',tp:'paisible',x:o.x,z:o.z,tx:o.x,tz:o.z,tache:null,fin:0}}})}catch(e){}},300);
