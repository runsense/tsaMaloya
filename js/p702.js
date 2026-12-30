// ===== p702 (v692) : des personnages qui vivent seuls — suites d'actions, interruptions, rencontres (demande de l'auteur) =====
// « Chaque personnage a une suite d'actions liée à son rôle et à son environnement ; une interférence déclenche une suite qui le ramène
//   à son rôle ; des rencontres rapides, avec des discussions sur les événements de la ville ou du camp. »
// En incarnation, ceux qui vaquent à leur tâche (p428) ne font plus un seul geste en boucle :
//  · une SUITE selon la tâche : on fait du bois, puis on porte le fagot sur la tête jusqu'au tas, on le pose, on souffle, on revient ;
//    on puise l'eau et on la rapporte ; la garde fait sa ronde, s'arrête au guet et revient ; celui qui guette se tourne vers l'autre côté ;
//    la houe avance le long du rang ; le colon inspecte un point, puis un autre. Le fagot posé reste au tas (trois au plus).
//  · une INTERRUPTION : si vous leur rentrez dedans, ils s'écartent, vous le disent, puis reprennent là où ils en étaient.
//  · des RENCONTRES : deux des vôtres qui se croisent s'arrêtent, se tournent l'un vers l'autre et échangent deux phrases — sur ce
//    qui se passe cette année-là (✅ des faits datés : le café en 1715, La Bourdonnais, les Anglais à Saint-Paul en 1809, la liberté
//    du 20 décembre 1848…), sur le chef, sur le but du jour —, puis chacun repart.
// Au camp (vue du camp, p516), les gens qui se croisent disent aussi deux mots de ce qui arrive : le cyclone, la traque, les vivres.
// 🎮 Les phrases sont écrites pour le jeu ; les faits qu'elles citent sont datés et vrais.
const SUITE702={
 bois:[['w',12],['porte','fagot'],['w',2,'repos_debout'],['retour']],
 cueillir:[['w',10],['porte','panier'],['w',3,'repos_debout'],['retour']],
 cueillir_sol:[['w',8],['porte','panier'],['retour']],
 eau:[['w',6],['porte','jarre'],['w',2,'repos_debout'],['retour']],
 pierre:[['w',8],['porte','panier'],['retour']],
 lavandiere:[['w',12],['porte','panier'],['w',2,'repos_debout'],['retour']],
 houe:[['w',12],['w',3,'repos_debout'],['pas',2.2],['w',12],['pas',2.2]],
 garde:[['w',10],['ronde',4],['w',5,'guetteur'],['retour']],
 guetteur:[['w',9],['tourne'],['w',7],['w',3,'repos_debout'],['tourne']],
 colon_inspecte:[['w',8],['ronde',5],['w',6],['retour']],
 cuisine:[['w',12],['w',8,'pilon'],['w',3,'repos_debout']]};
// ce qui se dit, année par année (✅ faits datés)
const EVT702=[[1663,1690,['Les premiers venus de Madagascar et de France vivent à Saint-Paul, autour de l’étang.','Le navire de la Compagnie n’est pas revenu cette année.']],
 [1690,1715,['On dit que les forbans mouillent à Saint-Paul et paient en piastres.','La Compagnie veut qu’on plante plus de vivres.']],
 [1715,1735,['Le café de Moka prend partout : on en plante jusque dans les Hauts.','Le café rapporte, alors les colons veulent encore plus de bras.']],
 [1735,1747,['Le gouverneur La Bourdonnais fait bâtir à Saint-Denis.','La Bourdonnais veut faire de l’île le grenier de l’Île de France.']],
 [1730,1770,['Les détachements montent dans les Hauts chercher les marrons.','On parle encore de François Mussard et de ses battues.']],
 [1793,1803,['On dit qu’en France, ils ont coupé la tête du roi.','Ici, on dit « île de la Réunion », maintenant.']],
 [1809,1811,['Les Anglais ont débarqué à Saint-Paul : la ville est tombée en septembre.','Les Anglais sont à Saint-Denis : l’île est à eux.']],
 [1815,1830,['L’île est rendue à la France : les Anglais sont partis.','La canne remplace le café : les usines poussent sur la côte.']],
 [1845,1849,['On dit que la liberté va venir : la République l’a promise.','Le commissaire Sarda Garriga a proclamé la liberté, le 20 décembre.']],
 [1849,1882,['Des engagés arrivent de l’Inde pour couper la canne.','Les engagés indiens ont leurs fêtes, avec le feu et les tambours.']],
 [1882,1946,['Le train va de Saint-Benoît à Saint-Pierre, maintenant.','Le chemin de fer passe par le tunnel de la Grande Chaloupe.']],
 [1946,1960,['L’île est un département, depuis mars.','On dit que les routes et les dispensaires vont venir.']],
 [1960,1975,['Michel Debré fait campagne dans toute l’île.','La route du littoral avance sous la falaise.']]];
const REP702=['Ah bon ?','C’est ce qu’on dit.','Faut voir.','On verra bien.','Moi aussi, je l’ai entendu.','Pas si fort…'];
const GENE702=['Pardon !','Attention, je travaille.','Passe, passe.','Oh ! Tu m’as fait peur.','Doucement…'];
function an702(I){try{return an405(I)}catch(e){return (typeof S!=='undefined'&&S&&S.year)||1700}}
function dit702(I){const an=an702(I),L=[];EVT702.forEach(([a,b,p])=>{if(an>=a&&an<b)L.push(...p)});
 try{const ch=(I.chef681&&I.chef681.d&&I.chef681.d.n)||(I.h&&I.h.d&&I.h.d.n);if(ch){const en=typeof LANG363!=='undefined'&&LANG363==='en';L.push(en?ch+' isn’t saying much today.':ch+' ne dit pas grand-chose aujourd’hui.',en?ch+' knows where he’s going, I hope.':ch+' sait où il va, j’espère.')}}catch(e){}
 try{const ob=String((I.C&&I.C.obj)||'').replace(/[.!]$/,'');if(ob&&ob.length<90&&!(typeof LANG363!=='undefined'&&LANG363==='en'))L.push('Il paraît qu’il faut '+ob.charAt(0).toLowerCase()+ob.slice(1)+'.')}catch(e){}
 if(!L.length)L.push('Il fait chaud aujourd’hui.','La route est longue.');return L[Math.floor(Math.random()*L.length)]}
// une bulle de texte au-dessus d'un personnage
function bulleTxt702(o,txt,ms){try{if(!o||!o.root||!txt)return;try{if(typeof tr363==='function')txt=tr363(txt)}catch(e){}if(o.b702){try{o.root.remove(o.b702)}catch(e){}o.b702=null}
 const c=document.createElement('canvas'),x=c.getContext('2d'),F='700 30px Georgia,serif';x.font=F;const mots=String(txt).split(' '),L=[];let l='';mots.forEach(m=>{const t=l?l+' '+m:m;if(x.measureText(t).width>450&&l){L.push(l);l=m}else l=t});if(l)L.push(l);
 c.width=480;c.height=24+L.length*36;x.font=F;x.fillStyle='rgba(250,244,228,.94)';x.strokeStyle='rgba(90,60,30,.8)';x.lineWidth=3;x.beginPath();x.roundRect?x.roundRect(2,2,476,c.height-4,14):x.rect(2,2,476,c.height-4);x.fill();x.stroke();
 x.fillStyle='#3a2410';x.textAlign='center';x.textBaseline='top';L.forEach((t,i)=>x.fillText(t,240,12+i*36));
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,depthTest:false,fog:false,toneMapped:false,sizeAttenuation:false/* v729 : la bulle d'un passant collé à la caméra (« Pardon ! ») barrait tout l'écran — elle mesurait 3,1 m dans la scène. Elle garde maintenant la même taille à l'écran, près ou loin. */}));const sc=(o.root.scale&&o.root.scale.y)||1,w=.36/sc;s.scale.set(w,w*c.height/480,1);s.position.y=2.35/sc;s.renderOrder=999;s.name='b702';s.userData.txt=txt;
 o.root.add(s);o.b702=s;setTimeout(()=>{try{if(o.b702===s){o.root.remove(s);o.b702=null}}catch(e){}},ms||2600)}catch(e){}}
function prop702(I,o,k){try{if(o.p702){o.root.remove(o.p702);o.p702=null}if(!k||!o.root||typeof charge516!=='function')return;const g=charge516(k);const sc=(o.root.scale&&o.root.scale.y)||1;g.position.y=1.78/sc;g.scale.setScalar(1/sc);g.name='p702';o.root.add(g);o.p702=g}catch(e){}}
function tas702(I,o,x,z,k){try{if(!I.S3||typeof charge516!=='function')return;I.tas702=I.tas702||[];const g=charge516(k);g.position.set(x,I.hAt(x,z)+.12,z);g.rotation.y=Math.random()*6.28;I.S3.add(g);I.tas702.push(g);while(I.tas702.length>3){const v=I.tas702.shift();try{v.parent.remove(v)}catch(e){}}}catch(e){}}
function libre702(I,x,z){try{return typeof incBloque287!=='function'||!incBloque287(x,z)}catch(e){return true}}
function vers702(I,s,r){for(let k=0;k<8;k++){const a=Math.random()*6.28,x=s.x+Math.cos(a)*r,z=s.z+Math.sin(a)*r;if(libre702(I,x,z))return [x,z]}return [s.x,s.z]}
function pose702(s,clip){s.tache=clip;s.cur702=clip}
function etape702(I,o,s,now){const su=s.su702,E=SUITE702[su.t][su.i%SUITE702[su.t].length];su.e=E;
 if(E[0]==='w'){pose702(s,E[2]||su.t);su.fin=now+E[1]*1000*(.8+Math.random()*.4);s.tx=s.x;s.tz=s.z}
 else if(E[0]==='porte'){su.dep=su.dep||vers702(I,{x:su.home[0],z:su.home[1]},6);s.tx=su.dep[0];s.tz=su.dep[1];prop702(I,o,E[1]);pose702(s,su.t)}
 else if(E[0]==='retour'){s.tx=su.home[0];s.tz=su.home[1];pose702(s,su.t)}
 else if(E[0]==='ronde'){const p=vers702(I,{x:su.home[0],z:su.home[1]},E[1]);s.tx=p[0];s.tz=p[1];pose702(s,su.t)}
 else if(E[0]==='pas'){const a=su.dir!=null?su.dir:(su.dir=Math.random()*6.28),x=s.x+Math.cos(a)*E[1],z=s.z+Math.sin(a)*E[1];if(libre702(I,x,z)){s.tx=x;s.tz=z}else{su.dir+=Math.PI;s.tx=s.x;s.tz=s.z}pose702(s,su.t)}
 else if(E[0]==='tourne'){s.ang=(s.ang||0)+Math.PI*(.6+Math.random()*.6);su.fin=now+400;pose702(s,su.t)}
 // la tâche du jour ne s'arrête pas au milieu d'un trajet (un fagot sur la tête, une ronde)
 if(E[0]!=='w'&&E[0]!=='tourne')s.fin=Math.max(s.fin||0,now+25000)}
function fini702(o,s,now){const su=s.su702,E=su.e;if(!E)return true;if(E[0]==='w'||E[0]==='tourne')return now>su.fin;return Math.hypot(s.tx-s.x,s.tz-s.z)<.2}
function vie702(I,now){const C=I.cps||[];
 C.forEach(o=>{const s=o.t428;if(!s)return;
  if(s.mode!=='tache'){if(s.su702){prop702(I,o,null);s.su702=null}return}
  // une rencontre en cours
  if(s.ren702){if(now>s.ren702.fin){s.tx=s.ren702.tx;s.tz=s.ren702.tz;pose702(s,s.ren702.t);s.ren702=null}else{s.ang=Math.atan2(s.ren702.o.x-s.x,s.ren702.o.z-s.z);return}}
  // on vous a heurté : on s'écarte, on le dit, puis on reprend
  if(s.gen702){if(now>s.gen702.fin){s.tx=s.gen702.tx;s.tz=s.gen702.tz;pose702(s,s.gen702.t);s.gen702=null}else return}
  const dh=I.h?Math.hypot(I.h.x-s.x,I.h.z-s.z):99;
  if(dh<1.05&&now-(s.gc702||0)>8000){s.gc702=now;const ax=s.x-I.h.x,az=s.z-I.h.z,L=Math.hypot(ax,az)||1;s.gen702={fin:now+2600,tx:s.tx,tz:s.tz,t:s.tache};const x=s.x+ax/L*1.5,z=s.z+az/L*1.5;if(libre702(I,x,z)){s.tx=x;s.tz=z}
   bulleTxt702(o,GENE702[Math.floor(Math.random()*GENE702.length)],2200);return}
  // la suite de sa tâche
  const base=s.cur702&&s.tache===s.cur702&&s.su702?s.su702.t:s.tache;
  if(!SUITE702[base]){if(s.su702){prop702(I,o,null);s.su702=null}return}
  if(!s.su702||s.su702.t!==base){prop702(I,o,null);if(Math.hypot(s.tx-s.x,s.tz-s.z)>.2)return;s.su702={t:base,i:0,home:[s.x,s.z]};etape702(I,o,s,now);return}
  if(fini702(o,s,now)){const E=s.su702.e;if(E&&E[0]==='porte'){prop702(I,o,null);tas702(I,o,s.x,s.z,E[1])}s.su702.i++;etape702(I,o,s,now)}});
 // deux des vôtres qui se croisent
 for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const a=C[i],b=C[j],sa=a.t428,sb=b.t428;if(!sa||!sb||sa.mode!=='tache'||sb.mode!=='tache'||sa.ren702||sb.ren702||sa.gen702||sb.gen702)continue;
  const bouge=Math.hypot(sa.tx-sa.x,sa.tz-sa.z)>.3||Math.hypot(sb.tx-sb.x,sb.tz-sb.z)>.3;if(!bouge||Math.hypot(sa.x-sb.x,sa.z-sb.z)>1.8)continue;if(now-(sa.rc702||0)<40000||now-(sb.rc702||0)<40000)continue;
  sa.rc702=sb.rc702=now;const fin=now+4200;[[a,sa,b],[b,sb,a]].forEach(([o,s,v])=>{s.ren702={fin,o:v,tx:s.tx,tz:s.tz,t:s.tache};s.tx=s.x;s.tz=s.z;pose702(s,clipOK428(o,'parler')?'parler':'repos_debout')});
  const phrase=dit702(I);bulleTxt702(a,phrase,2300);setTimeout(()=>{try{if(INC===I)bulleTxt702(b,REP702[Math.floor(Math.random()*REP702.length)],1800)}catch(e){}},2200);I.ren702=(I.ren702||0)+1;I.dit702=phrase}}
{const b0=incBoucle287;incBoucle287=function(){const r=b0.apply(this,arguments);try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.cps||!I.cps.length||I.duel||typeof libre428!=='function'||!libre428(I))return r;vie702(I,performance.now())}catch(e){}return r}}
// au camp : la rencontre de p516 dit deux mots de ce qui arrive
function camp702(){const L=[];try{if(S.cyc&&S.cyc.in<=3)L.push('Le vent tourne : un cyclone arrive, il faut amarrer les toits.');if(S.traque>60)L.push('Les chasseurs sont dans les Hauts : pas de feu ce soir.');else if(S.traque>25)L.push('On a vu des traces de chiens, en bas.');
 if(S.vivres!=null&&S.vivres<10)L.push('Les vivres baissent : il faudra cueillir plus loin.');else if(S.vivres>40)L.push('Les greniers sont pleins, cette saison.');if(S.gens>cap?.())L.push('On est serrés dans les cases.');}catch(e){}
 try{const an=S.year;EVT702.forEach(([a,b,p])=>{if(an>=a&&an<b)L.push(p[0])})}catch(e){}if(!L.length)L.push('Belle journée pour l’ouvrage.');return L[Math.floor(Math.random()*L.length)]}
if(typeof bulle516==='function'){const b0=bulle516;bulle516=function(o){const r=b0.apply(this,arguments);try{bulleTxt702(o,camp702(),2600)}catch(e){}return r}}
try{Object.assign(window.TR363=window.TR363||{},{'Pardon !':'Sorry!','Attention, je travaille.':'Careful, I’m working.','Passe, passe.':'Go on, go on.','Oh ! Tu m’as fait peur.':'Oh! You scared me.','Doucement…':'Easy…','Ah bon ?':'Really?','C’est ce qu’on dit.':'So they say.','Faut voir.':'We’ll see.','On verra bien.':'Time will tell.','Moi aussi, je l’ai entendu.':'I heard it too.','Pas si fort…':'Not so loud…'})}catch(e){}
try{Object.assign(window.TR363=window.TR363||{},{
 'Les premiers venus de Madagascar et de France vivent à Saint-Paul, autour de l’étang.':'The first settlers from Madagascar and France live in Saint-Paul, around the pond.','Le navire de la Compagnie n’est pas revenu cette année.':'The Company ship did not come back this year.',
 'On dit que les forbans mouillent à Saint-Paul et paient en piastres.':'They say the pirates anchor at Saint-Paul and pay in piastres.','La Compagnie veut qu’on plante plus de vivres.':'The Company wants us to plant more food.',
 'Le café de Moka prend partout : on en plante jusque dans les Hauts.':'Mocha coffee takes everywhere: they plant it right up into the Highlands.','Le café rapporte, alors les colons veulent encore plus de bras.':'Coffee pays, so the settlers want even more hands.',
 'Le gouverneur La Bourdonnais fait bâtir à Saint-Denis.':'Governor La Bourdonnais is building in Saint-Denis.','La Bourdonnais veut faire de l’île le grenier de l’Île de France.':'La Bourdonnais wants the island to be the granary of Île de France.',
 'Les détachements montent dans les Hauts chercher les marrons.':'The detachments go up into the Highlands looking for maroons.','On parle encore de François Mussard et de ses battues.':'People still talk of François Mussard and his hunts.',
 'On dit qu’en France, ils ont coupé la tête du roi.':'They say that in France they cut off the king’s head.','Ici, on dit « île de la Réunion », maintenant.':'Here they say “Île de la Réunion” now.',
 'Les Anglais ont débarqué à Saint-Paul : la ville est tombée en septembre.':'The English landed at Saint-Paul: the town fell in September.','Les Anglais sont à Saint-Denis : l’île est à eux.':'The English are in Saint-Denis: the island is theirs.',
 'L’île est rendue à la France : les Anglais sont partis.':'The island is handed back to France: the English have left.','La canne remplace le café : les usines poussent sur la côte.':'Cane is replacing coffee: sugar mills are springing up on the coast.',
 'On dit que la liberté va venir : la République l’a promise.':'They say freedom is coming: the Republic has promised it.','Le commissaire Sarda Garriga a proclamé la liberté, le 20 décembre.':'Commissioner Sarda Garriga proclaimed freedom on 20 December.',
 'Des engagés arrivent de l’Inde pour couper la canne.':'Indentured workers are arriving from India to cut the cane.','Les engagés indiens ont leurs fêtes, avec le feu et les tambours.':'The Indian workers have their festivals, with fire and drums.',
 'Le train va de Saint-Benoît à Saint-Pierre, maintenant.':'The train runs from Saint-Benoît to Saint-Pierre now.','Le chemin de fer passe par le tunnel de la Grande Chaloupe.':'The railway goes through the Grande Chaloupe tunnel.',
 'L’île est un département, depuis mars.':'The island has been a département since March.','On dit que les routes et les dispensaires vont venir.':'They say roads and clinics are coming.',
 'Michel Debré fait campagne dans toute l’île.':'Michel Debré is campaigning all over the island.','La route du littoral avance sous la falaise.':'The coast road is creeping along under the cliff.',
 'Il fait chaud aujourd’hui.':'It’s hot today.','La route est longue.':'It’s a long road.',
 'Le vent tourne : un cyclone arrive, il faut amarrer les toits.':'The wind is turning: a cyclone is coming, the roofs must be tied down.','Les chasseurs sont dans les Hauts : pas de feu ce soir.':'The hunters are in the Highlands: no fire tonight.','On a vu des traces de chiens, en bas.':'Dog tracks were seen, down below.',
 'Les vivres baissent : il faudra cueillir plus loin.':'Food is running low: we’ll have to gather further away.','Les greniers sont pleins, cette saison.':'The granaries are full this season.','On est serrés dans les cases.':'We’re crowded in the huts.','Belle journée pour l’ouvrage.':'A fine day for work.'})}catch(e){}
