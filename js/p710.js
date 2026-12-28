// ===== p710 (v703) : le conte montre ce qu'il raconte (remarque de l'auteur du 27/12) =====
// « l'histoire parle d'écrire sur écorce les morts mais ne le montre pas ; rencontre avec la ravanne mais ne le montre pas, juste
//   tourne autour d'un village »
// 1) Après un choix du conte, le film ne se contente plus de survoler le camp ou de faire passer un bateau : il joue la scène avec
//    des personnages, près du camp — la veillée (ravanne, roulèr, kayamb, danseurs autour du feu), la rencontre de deux bandes (on
//    s'avance, on échange, ou l'on se cache pendant que les autres passent), les soins, le rite aux morts, le travail, la chasse,
//    le guet, le conseil. La scène est choisie d'après le texte du choix, puis celui de la carte. 🎮 Mise en scène du jeu.
// 2) La mort d'un marron : l'écorce se voit — une lanière d'écorce, une entaille par mort déjà gravée, et la nouvelle qui se grave.
const TAB710=[
 ['danse',/\bdans(e[rsz]?|ons|ent|é|ée)\b|veillée|maloya|séga\b|kabar|ravann|roulèr|tambour|\bchant(er|ons|ent|e|s)?\b|\bfête|musique/i],
 ['rencontre',/ralli|échang|\btroc|alliance|accueill|\bpacte|passer sans|se montrer|leurs envoyés|messager/i],
 ['soin',/soign|tisane|guér|malade|fièvre|blessé|remède|panser/i],
 ['rite',/ensevel|enterr|ancêtre|prière|prier|offrande|rite|deuil|esprit|razana|sacr|bénir|jurer|serment/i],
 ['travail',/bâtir|constru|case|abri|défrich|planter|semer|cultiv|jardin|récolt|grenier|réparer/i],
 ['chasse',/chass|gibier|cabri|piège|traquer|pister/i],
 ['guet',/guet|sentinelle|cacher|se terrer|fuir|monter plus haut|surveill|éteindre les feux/i],
 ['repas',/partag|vivres|repas|nourri|manger|cuisin|cuire|marmite|\bgrain|\briz\b|maïs/i],
 ['guerre',/\barmes?\b|combatt|attaqu|pill(er|age)|\braid|embuscade|piég|défendre|riposte|se battre|frapper|venger|résister/i],
 ['eau',/rivière|pêch|bichique|camaron|l’eau|\bsource|bassin/i],
 ['cueillette',/cueill|goyav|graines|\bplantes|feuilles|racines|capsules|\bmiel|fruits/i],
 ['depart',/expédition|explor|\bpartir|envoyer|monter (vers|au|à|une|plus)|\broute|sentier|traces|rejoindre|fugitifs|\bsuivre/i],
 ['conseil',/conseil|palabre|décid|élire|raconter|apprendre|enseigner|écouter|garder ce|transmettre|parler|retenir|souvenir|récit/i]];
function cat710(e,o){const ot=(o.n||'')+' '+(o.d||'');let titre='',corps='';try{titre=e.t||'';corps=typeof e.b==='string'?e.b:''}catch(x){}
 if(/^Rencontre/.test(titre))return 'rencontre';for(const [k,re] of TAB710)if(re.test(o.n||''))return k;for(const [k,re] of TAB710)if(re.test(ot))return k;
 /* à défaut, le sujet de la carte elle-même — seulement pour ce qui se reconnaît sans erreur : la veillée, les soins, le rite */
 for(const [k,re] of TAB710)if((k==='danse'||k==='soin'||k==='rite')&&re.test(titre+' '+corps))return k;return null}
const U710=.11;let N710=0,SUP710=0,LANCE710=0,ZONE710=null,LUM710=null;
try{LUM710=[new THREE.PointLight(0xffc890,0,2.4,1.2),new THREE.HemisphereLight(0xfff0d8,0x6a5a48,0)];scene.add(LUM710[0]);scene.add(LUM710[1])}catch(e){LUM710=null}
function gens710(c,n){let L=[];try{L=sortieModeles(c.i)}catch(e){}const def=S.voieC?['homme_chemise','servante','commandeur','p7_colon','colone','jeune_colon']:['p1a_chasseur','femme_sagaie','jeune_pagne','vieille','vieux','femme_drapee'];for(const m of def){if(L.length>=n)break;if(!L.includes(m)||L.length>=def.length)L.push(m)}while(L.length<n)L.push(def[L.length%def.length]);return L.slice(0,n)}
// chaque scène : la liste des gens ; pour chacun, sa place (en pas), sa direction et son geste selon l'avancement k (0 → 1)
// l'histoire coloniale a ses propres scènes, dans l'habitation : les maîtres, la milice, le prêtre, et les esclaves aux champs et à la case
function sceneC710(cat,o,c){const vers=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z),cer=(a,r)=>[Math.cos(a)*r,Math.sin(a)*r],fixe=(L,txt,extra)=>Object.assign({txt,P:L.map(([m,x,z,ry,clip])=>k=>({m,x,z,ry,clip}))},extra||{});
 const rond=(L,r,txt,extra)=>Object.assign({txt,P:L.map(([m,clip],j)=>k=>{const [x,z]=cer(.4+j*6.283/L.length,r);return {m,x,z,ry:vers(x,z,0,0),clip}})},extra||{});
 if(cat==='danse')return Object.assign(rond([['jeune_pagne','rouler'],['vieux','kayamb'],['femme_travail','sega'],['jeune_pagne','sega'],['femme_travail','transe_maloya']],2,'Le soir, au camp des esclaves, le tambour reprend. De la varangue, on écoute sans descendre.',{feu:1}),{P:rond([['jeune_pagne','rouler'],['vieux','kayamb'],['femme_travail','sega'],['jeune_pagne','sega'],['femme_travail','transe_maloya']],2,'').P.concat([k=>({m:'commandeur',x:4.2,z:-2.6,ry:vers(4.2,-2.6,0,0),clip:'repos_debout'})])});
 if(cat==='rencontre'){const A=['p7_colon','colone','servante'],B=['gouverneur','milicien','pretre'];return {txt:'On reçoit sur le pas de la case : les chapeaux se lèvent, on parle affaires.',P:A.map((m,j)=>k=>{const a=Math.min(1,k/.5),x=-4.5+a*(4.5-1.2-(j===1?0:.5));return {m,x,z:(j-1)*1.1+2.2,ry:Math.PI/2,clip:a<1?'marche':(j===2?'plateau':'repos_debout')}}).concat(B.map((m,j)=>k=>{const a=Math.min(1,k/.5),x=5-a*(5-1.2-(j===1?0:.5));return {m,x,z:(j-1)*1.1+2.2,ry:-Math.PI/2,clip:a<1?'marche':'repos_debout'}}))}}
 if(cat==='soin')return fixe([['p7_colon',-1.2,.6,1.2,'dormir'],['servante',-.5,1.3,vers(-.5,1.3,-1.2,.6),'soin'],['colone',-2,1.4,vers(-2,1.4,-1.2,.6),'eventer']],'On veille le malade : la servante prépare la tisane, on l’évente.');
 if(cat==='rite'){const ox=1.9,oz=-1.5,L=[['pretre',0,1.2,'offrande'],['p7_colon',-.9,2.3,'repos_debout'],['colone',.9,2.3,'repos_debout'],['servante',-1.2,3.5,'repos_debout'],['femme_travail',0,3.6,'repos_debout'],['jeune_pagne',1.2,3.5,'repos_debout']];return {croix:1,dx:ox,dz:oz,txt:'Devant la croix, le prêtre dit la prière. Les maîtres devant, les esclaves derrière.',P:L.map(([m,x,z,clip])=>k=>({m,x:ox+x,z:oz+z,ry:vers(ox+x,oz+z,ox,oz),clip}))}}
 if(cat==='travail')return fixe([['femme_travail',-2.2,2,.4,'houe'],['jeune_pagne',-.8,2.5,1.9,'canne'],['femme_travail',.7,1.9,3.3,'houe'],['jeune_pagne',2.1,2.6,5,'canne'],['commandeur',0,3.9,Math.PI,'commandeur']],'Aux champs, la houe et la canne. Le commandeur passe dans les rangs.');
 if(cat==='cueillette')return fixe([['femme_travail',-2.2,2,.4,'cafe'],['jeune_pagne',-.8,2.5,1.9,'cueillir'],['femme_travail',.7,1.9,3.3,'cueillir_sol'],['commandeur',2.3,3.2,-2.2,'commandeur']],'On cueille le café grain à grain, sous l’œil du commandeur.');
 if(cat==='chasse'){const M=['p7_colon','milicien','homme_chemise'];return {txt:'On part au fusil, les chiens devant.',P:M.map((m,j)=>k=>({m,x:-4+k*7-j*.95,z:2.3+(j-1)*.5,ry:Math.PI/2,clip:'marche'}))}}
 if(cat==='depart'){const M=['milicien','milicien','p7_colon','homme_chemise'];return {txt:'Le détachement se met en route, fusil à l’épaule.',P:M.map((m,j)=>k=>({m,x:-4.2+k*8-j*.95,z:2.3,ry:Math.PI/2,clip:'marche'}))}}
 if(cat==='guet')return fixe([['milicien',-1.6,2.2,0,'garde'],['milicien',1.6,2.2,0,'fusil'],['p7_colon',0,3.2,0,'repos_debout']],'La milice monte la garde autour de l’habitation.');
 if(cat==='guerre')return fixe([['milicien',-2,2.1,0,'fusil'],['milicien',-.7,2.1,0,'sabre'],['p7_colon',.7,2.1,0,'fusil'],['commandeur',2,2.1,0,'garde']],'La milice s’arme : les fusils, les sabres, la poudre comptée.');
 if(cat==='eau')return fixe([['servante',-1.5,2.2,Math.PI,'lavandiere'],['femme_travail',0,2.2,Math.PI,'eau'],['femme_travail',1.5,2.2,Math.PI,'eau_puits']],'Au bassin, le linge et les calebasses.');
 if(cat==='repas')return fixe([['p7_colon',-.8,2,vers(-.8,2,0,2.9),'assis'],['colone',.8,2,vers(.8,2,0,2.9),'assis'],['servante',0,3.4,Math.PI,'plateau'],['servante',-1.9,2.6,vers(-1.9,2.6,-.8,2),'eventer'],['femme_travail',2.6,-.4,vers(2.6,-.4,0,0),'cuisine']],'À la table du maître, on sert. Derrière, la cuisine fume.');
 return rond([['gouverneur','colon_inspecte'],['p7_colon','repos_debout'],['homme_chemise','repos_debout'],['pretre','repos_debout'],['colone','repos_debout']],1.9,'Les habitants s’assemblent. Celui qui tient le registre parle le premier.')}
function croix710(){const g=new THREE.Group(),u=U710,m=new THREE.MeshLambertMaterial({color:0x4a3424});const a=new THREE.Mesh(new THREE.BoxGeometry(u*.14,u*2.2,u*.14),m);a.position.y=u*1.1;g.add(a);const b=new THREE.Mesh(new THREE.BoxGeometry(u*1,u*.14,u*.14),m);b.position.y=u*1.6;g.add(b);
 const s=new THREE.Mesh(new THREE.CylinderGeometry(u*.5,u*.6,u*.22,8),new THREE.MeshLambertMaterial({color:0x8a8478}));s.position.y=u*.11;g.add(s);return g}
function scene710(cat,o,c){if(S&&S.voieC)return sceneC710(cat,o,c);const on=(o.n||'')+' '+(o.d||''),vers=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z),cer=(a,r)=>[Math.cos(a)*r,Math.sin(a)*r];
 if(cat==='danse'){const M=gens710(c,6),J=['ravane','rouler','kayamb'];return {feu:1,txt:'Le tambour appelle, le cercle se forme autour du feu.',P:M.map((m,j)=>k=>{if(j<3){const [x,z]=cer(3.5+j*.5,2.9);return {m,x,z,ry:vers(x,z,0,0),clip:J[j]}}/* les danseurs dansent sur place : s'ils se déplaçaient, la carte remplacerait leur danse par la marche */const [x,z]=cer(.2+(j-3)*1.15,2.05);return {m,x,z,ry:vers(x,z,0,0)+Math.sin(k*9+j)*.5,clip:j===4?'transe_maloya':'sega'}})}}
 if(cat==='rencontre'){const A=gens710(c,3),B=['jeune_pagne','femme_sagaie','vieux'],cache=/passer sans|cacher|éviter|se montrer/i.test(on),don=/échang|troc|offr|donn|vivres|partag/i.test(on);
  return {txt:cache?'On se couche dans les fougères. Ils passent, sans rien voir.':don?'On pose ce qu’on a apporté. Ils posent le leur.':'Deux bandes se font face, les mains ouvertes.',
   P:A.map((m,j)=>k=>{const z=(j-1)*1.1;if(cache)return {m,x:-2.6,z,ry:Math.PI/2,clip:'cacher'};const a=Math.min(1,k/.5),x=-5+a*(5-1.2-(j===1?0:.5));return {m,x,z:z+2.2,ry:Math.PI/2,clip:a<1?'marche':(don&&j===1?'offrande':'repos_debout')}})
    .concat(B.map((m,j)=>k=>{const z=(j-1)*1.1;if(cache){const x=1.2,zz=-6+k*12+j*.9;return {m,x,z:zz,ry:0,clip:'marche'}}const a=Math.min(1,k/.5),x=5-a*(5-1.2-(j===1?0:.5));return {m,x,z:z+2.2,ry:-Math.PI/2,clip:a<1?'marche':(don&&j===1?'offrande':'repos_debout')}}))}}
 if(cat==='soin'){const M=gens710(c,3);return {feu:1,txt:'On couche le malade près du feu. Les feuilles sont pilées, la tisane chauffe.',P:[k=>({m:M[0],x:-1.2,z:.6,ry:1.2,clip:'dormir'}),k=>({m:M[1],x:-.5,z:1.3,ry:vers(-.5,1.3,-1.2,.6),clip:'soin'}),k=>({m:M[2],x:1.2,z:-.6,ry:vers(1.2,-.6,0,0),clip:'pilon'})]}}
 if(cat==='rite'){/* la pierre est à l'écart du feu, les gens en arc devant elle */const M=gens710(c,4),ox=1.9,oz=-1.5;return {pierre:1,dx:ox,dz:oz,txt:'Devant la pierre, on dépose, on se tait. Les noms sont dits un par un.',P:M.map((m,j)=>k=>{const [x0,z0]=cer(1.9+j*.7,1.45),x=ox+x0,z=oz+z0;return {m,x,z,ry:vers(x,z,ox,oz),clip:j===1?'offrande':j===3?'assis':'repos_debout'}})}}
 if(cat==='travail'){const M=gens710(c,4),J=['houe','paille','bois_tronc','cueillir_sol'];return {txt:'Chacun prend sa part de l’ouvrage.',P:M.map((m,j)=>k=>({m,x:(j-1.5)*1.5,z:Math.sin(j*2.3)*.9,ry:j*1.3,clip:J[j]}))}}
 if(cat==='chasse'){const M=gens710(c,3);return {txt:'Les chasseurs partent, baissés, sous le vent.',P:M.map((m,j)=>k=>({m,x:-4+k*7+j*-.9,z:(j-1)*.9,ry:Math.PI/2,clip:'chasse_traque'}))}}
 if(cat==='guet'){const M=gens710(c,3);return {txt:'Un guetteur sur la roche, les autres tapis en dessous.',P:[k=>({m:M[0],x:0,z:0,ry:.6+Math.sin(k*5)*.7,clip:'garde'}),k=>({m:M[1],x:-1.3,z:.8,ry:.6,clip:'cacher'}),k=>({m:M[2],x:1.1,z:1,ry:.6,clip:'guetteur'})]}}
 if(cat==='repas'){const M=gens710(c,5),J=['cuisine','pilon','plateau','assis','assis'];return {feu:1,txt:'La marmite est sur le feu. Chacun aura sa part.',P:M.map((m,j)=>k=>{const [x,z]=cer(.4+j*1.257,1.85);return {m,x,z,ry:vers(x,z,0,0),clip:J[j]}})}}
 if(cat==='guerre'){const M=gens710(c,4),J=['sagaie','baton_coup','sabre','garde'];return {txt:'Les sagaies sortent des cases. On répète les gestes, sans un mot.',P:M.map((m,j)=>k=>({m,x:(j-1.5)*1.35,z:2.1,ry:0,clip:J[j]}))}}
 if(cat==='eau'){const M=gens710(c,3),J=['eau','lavandiere','bichique'];return {txt:'On descend à l’eau : les calebasses, le linge, les vouves.',P:M.map((m,j)=>k=>({m,x:(j-1)*1.5,z:2.2,ry:Math.PI,clip:J[j]}))}}
 if(cat==='cueillette'){const M=gens710(c,4),J=['cueillir','cueillir_sol','arracher','cueillir'];return {txt:'Les paniers se remplissent : on sait quoi prendre, et quoi laisser.',P:M.map((m,j)=>k=>({m,x:(j-1.5)*1.4,z:2+Math.sin(j*2.3)*.5,ry:j*1.7,clip:J[j]}))}}
 if(cat==='depart'){const M=gens710(c,4);return {txt:'Ils partent en file, sans bruit. Le camp les regarde s’éloigner.',P:M.map((m,j)=>k=>({m,x:-4.2+k*8-j*.95,z:2.3,ry:Math.PI/2,clip:'marche'}))}}
 const M=gens710(c,5);return {feu:1,txt:'On s’assoit en rond. Celui qui parle se lève ; les autres écoutent.',P:M.map((m,j)=>k=>{const [x,z]=cer(j*1.257,1.7);return {m,x,z,ry:vers(x,z,0,0),clip:j===0?'commandeur':'assis'}})}}
function feu710(pierre){const g=new THREE.Group(),u=U710;if(pierre){const p=new THREE.Mesh(new THREE.DodecahedronGeometry(u*.55,0),new THREE.MeshLambertMaterial({color:0x6a6660}));p.scale.set(.7,1.5,.6);p.position.y=u*.6;g.add(p);return g}
 for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(u*.06,u*.06,u*.8,5),new THREE.MeshLambertMaterial({color:0x3a2616}));b.rotation.z=Math.PI/2;b.rotation.y=i*1.05;b.position.y=u*.07;g.add(b)}
 const f=new THREE.Mesh(new THREE.ConeGeometry(u*.22,u*.7,7),new THREE.MeshBasicMaterial({color:0xffa030,transparent:true,opacity:.9}));f.position.y=u*.42;g.add(f);g.userData.f=f;
 const f2=new THREE.Mesh(new THREE.ConeGeometry(u*.12,u*.45,6),new THREE.MeshBasicMaterial({color:0xffe070}));f2.position.y=u*.32;g.add(f2);return g}
let POSE710=null,KF710=0,PRE710=null,VUE710=0;
function film710(cat,o,c,pre){if((typeof CINE!=='undefined'&&CINE)||(typeof INC!=='undefined'&&INC))return false;try{if(!$('ecran').hidden)return false}catch(e){}
 const u=U710,Y=(x,z)=>Math.max(0,alt(x,z))*VX+.02;let sx=c.x,sz=c.z;
 /* côté colonial, le centre de l'établissement est souvent occupé (la grotte des premiers temps, la case, les champs) : on cherche
    autour une place de terre nue, en regardant d'en haut ce qu'il y a au sol */
 if(S.voieC){try{const L=[];scene.traverse(q=>{if((q.isMesh||q.isInstancedMesh)&&!q.isSkinnedMesh&&q.visible&&q.geometry)L.push(q)});const rc=new THREE.Raycaster(),bas=new THREE.Vector3(0,-1,0);
   const nu=(x,z)=>{rc.set(new THREE.Vector3(x,Y(x,z)+6,z),bas);const h=rc.intersectObjects(L,false)[0];return !h||h.object===terr||Y(x,z)-h.point.y>-.015&&h.point.y-Y(x,z)<.02};
   const libre=(x,z)=>Y(x,z)>.03&&[[0,0],[.2,0],[-.2,0],[0,.2],[0,-.2],[.14,.3],[-.14,.3]].every(([a,b])=>nu(x+a,z+b));
   let ok=libre(sx,sz);for(const r of [.5,.75,1]){if(ok)break;for(let a=0;a<8&&!ok;a++){const x=c.x+Math.cos(a*.785+.4)*r,z=c.z+Math.sin(a*.785+.4)*r;if(libre(x,z)){sx=x;sz=z;ok=1}}}}catch(e){}}
 const T=pre?pre.T:scene710(cat,o,c),cle=pre?pre.cle:'t710_'+(N710++),ys=Y(sx,sz);PRE710=null;T.P.forEach(f=>{try{p3Charge(f(0).m)}catch(e){}});
 let deco=null;if(T.pierre||T.croix){deco=T.croix?croix710():feu710(1);const px=sx+(T.dx||0)*u,pz=sz+(T.dz||0)*u;deco.position.set(px,Y(px,pz),pz);deco.scale.setScalar(T.pierre?.62:.6);scene.add(deco)}
 /* les deux lumières de la scène existent depuis le chargement, éteintes : en ajouter une en cours de partie ferait recalculer toutes les matières (un à-coup) */
 if(LUM710){LUM710[0].position.set(sx,ys+.32,sz);LUM710[0].intensity=2.6;LUM710[1].intensity=.85}ZONE710={x:sx,z:sz,cle};
 const pose=k=>{T.P.forEach((f,j)=>{try{const q=f(k),x=sx+q.x*u,z=sz+q.z*u;mfPoser(cle+'_'+j,q.m,x,Y(x,z),z,q.ry,q.clip);
   /* sur la carte les personnages sont presque en silhouette : ceux de la scène reçoivent leur propre matière, éclaircie (leur texture s'éclaire elle-même) */
   const e=MF.L[cle+'_'+j];if(e&&e.o&&!e.e710){e.e710=1;e.o.traverse(m=>{if(m.isMesh&&m.material&&m.material.emissive){m.material=m.material.clone();m.material.emissive.setRGB(.5,.44,.38);m.material.emissiveMap=m.material.map||null;m.material.needsUpdate=true}})}}catch(e){}});if(deco&&deco.userData.f){const t=performance.now()/90;deco.userData.f.scale.set(1+Math.sin(t)*.12,1+Math.sin(t*1.7)*.2,1+Math.cos(t)*.12)}};
 const a0=(typeof az==='number'?az:0),titre=String(o.n||'').replace(/^./,m=>m.toUpperCase());
 const fin=()=>{POSE710=null;document.body.classList.remove('tab710');ZONE710=null;if(LUM710){LUM710[0].intensity=0;LUM710[1].intensity=0}if(deco)scene.remove(deco);try{sortieLibere({n:T.P,cle})}catch(e){}};
 document.body.classList.add('tab710');
 /* quatre façons de filmer la scène, une autre à chaque fois : on s'approche en tournant ; on part de tout près et l'on recule ;
    on descend d'en haut ; on fait le tour à la même distance */
 const V=[[[1.45,.5,1.05],[.98,1.25,1.12]],[[.95,-1,1.18],[1.5,-1.9,.9]],[[1.7,2.2,.6],[1,2.6,1.1]],[[1.1,3.6,1.15],[1.05,4.9,1.1]]][VUE710=(VUE710+1+Math.floor(Math.random()*3))%4];
 LANCE710=1;try{cineJouer([{d:3400,cam:[sx,sz,V[0][0],a0+V[0][1],V[0][2]],camY:ys,txt:titre,f:(U,k)=>{KF710=k*.45}},{d:5200,cam:[sx,sz,V[1][0],a0+V[1][1],V[1][2]],camY:ys,txt:T.txt,f:(U,k)=>{KF710=.45+k*.55}}],fin)}catch(e){LANCE710=0;fin();return false}LANCE710=0;
 if(typeof CINE==='undefined'||!CINE){fin();return false}KF710=0;POSE710=pose;return true}
{const st=document.createElement('style');st.textContent='body.tab710>*:not(#cine):not(#c):not(#fondu86):not(#pl332):not(script):not(style){opacity:0!important;pointer-events:none!important}';document.head.appendChild(st);
 setInterval(()=>{try{if(document.body.classList.contains('tab710')&&!document.getElementById('cine'))document.body.classList.remove('tab710')}catch(e){}},500)}
try{const cj=cineJouer;cineJouer=function(shots,done){/* pendant la scène jouée, un autre film (départ d'un groupe, navire) ne vient pas la couper */if(SUP710||(document.body.classList.contains('tab710')&&typeof CINE!=='undefined'&&CINE&&!LANCE710)){try{if(done)done()}catch(e){}return}return cj.apply(this,arguments)};
 const ch=choisir;choisir=function(id,k){let e=null,o=null,cat=null,c=null;try{e=EV[id];o=optsDe(id,e)[k];if(o&&S&&!S.bac&&!S.fin&&!(typeof CINE!=='undefined'&&CINE)){c=camps()[0];
    const ot=(o.n||'')+' '+(o.d||'');if(c&&!(typeof CONTE_RE!=='undefined'&&(CONTE_RE.descente.test(ot)||CONTE_RE.reste.test(ot))))cat=cat710(e,o);
    /* les scènes sont celles d'un camp ou d'une habitation d'avant 1850 : plus tard, le conte garde ses films d'avant */
    if(cat&&(S.year||0)>=1850)cat=null;
    /* les scènes de tous les jours (conseil, départ, repas, ouvrage, cueillette, eau) : une par saison au plus, jamais deux fois la même à la suite */
    if(cat&&/^(conseil|depart|repas|travail|cueillette|eau)$/.test(cat)&&(S.ns710===S.ns||S.cat710===cat))cat=null;
    if(cat){S.ns710=S.ns;S.cat710=cat}}}catch(x){}
  SUP710=cat?1:0;let r;try{r=ch.apply(this,arguments)}finally{SUP710=0}
  try{if(cat&&S&&!S.fin){const S0=S,T=scene710(cat,o,c),cle='t710_'+(N710++),L=T.P.map(f=>f(0).m);L.forEach(m=>{try{p3Charge(m)}catch(x){}});PRE710={T,cle,x:c.x,z:c.z};let n=0;
    const pret=()=>L.every(m=>P3.ok[m]!==undefined)&&T.P.every((f,j)=>{const e=MF.L[cle+'_'+j];return e&&e.o&&e.mx});
    const moi=PRE710,lache=()=>{if(PRE710===moi)PRE710=null;try{sortieLibere({n:T.P,cle})}catch(x){}};
    /* si les personnages ne sont pas prêts en 4 s, ou si un autre choix est fait entre-temps, la scène est abandonnée : un film en retard passerait après le choix suivant */
    const go=()=>{try{if(S!==S0||S.fin||PRE710!==moi){lache();return}if(!pret()){if(n++<20){setTimeout(go,200);return}lache();return}if(!film710(cat,o,c,{T,cle}))lache()}catch(x){lache();console.warn('p710',x)}};go()}}catch(x){console.warn('p710',x)}return r}}catch(e){console.warn('p710',e)}
// ---------- l'écorce des morts ----------
let ECO710=null;
function ecorce710(){if(ECO710)return ECO710;const c=document.createElement('canvas');c.width=420;c.height=300;const x=c.getContext('2d');let s=7;const R=()=>((s=(s*9301+49297)%233280)/233280);
 x.fillStyle='#b08a5c';x.fillRect(0,0,420,300);for(let i=0;i<260;i++){const px=R()*420,w=1+R()*5,l=40+R()*220,py=R()*300-40;x.fillStyle='rgba('+(70+R()*70|0)+','+(45+R()*45|0)+','+(22+R()*26|0)+','+(.10+R()*.22).toFixed(2)+')';x.fillRect(px,py,w,l)}
 for(let i=0;i<34;i++){x.strokeStyle='rgba(58,36,18,'+(.25+R()*.3).toFixed(2)+')';x.lineWidth=.6+R()*1.4;x.beginPath();const px=R()*420;let py=R()*300;x.moveTo(px,py);for(let q=0;q<5;q++){py+=12+R()*24;x.lineTo(px+(R()-.5)*7,py)}x.stroke()}
 for(let i=0;i<9;i++){x.fillStyle='rgba(236,214,170,'+(.12+R()*.16).toFixed(2)+')';x.beginPath();x.ellipse(R()*420,R()*300,8+R()*22,3+R()*6,R()*.6-.3,0,6.3);x.fill()}return ECO710=c.toDataURL('image/jpeg',.82)}
{const st=document.createElement('style');st.textContent='#lettreD.lt111-papyrus .lt{background-size:cover!important;border:0!important;border-radius:3px 9px 4px 11px!important;box-shadow:0 10px 34px rgba(0,0,0,.6),inset 0 0 26px rgba(40,22,8,.55)!important;color:#2a180a!important;clip-path:polygon(0 3%,4% 0,31% 1.5%,58% 0,83% 2%,100% 0,99% 34%,100% 71%,98.5% 100%,72% 98.5%,44% 100%,17% 98%,1% 100%,1.5% 62%,0 29%)}'+
 '#lettreD.lt111-papyrus h3,#lettreD.lt111-papyrus p,#lettreD.lt111-papyrus small,#lettreD.lt111-papyrus i{color:#2a180a!important;text-shadow:0 1px 0 rgba(255,232,190,.35)}#lettreD.lt111-papyrus h3,#lettreD.lt111-papyrus p{animation:grave710 2.2s steps(26) both}#lettreD.lt111-papyrus p{animation-delay:.7s}'+
 '@keyframes grave710{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}#eco710{display:block;margin:10px 0 2px;width:100%;height:34px}#eco710 line{stroke:#2a180a;stroke-width:2.2;stroke-linecap:round;opacity:.82}#eco710 line.n{stroke-dasharray:40;stroke-dashoffset:40;animation:ent710 1.1s 2.6s ease-out forwards;stroke:#5a1c0c;opacity:1}@keyframes ent710{to{stroke-dashoffset:0}}#eco710t{font:italic 12px Georgia,serif;opacity:.75}';document.head.appendChild(st)}
try{const ls=lettreSuivante;lettreSuivante=function(){const r=ls.apply(this,arguments);try{const d=document.getElementById('lettreD');if(d&&d.classList.contains('lt111-papyrus')&&!d.querySelector('#eco710')){const lt=d.querySelector('.lt');lt.style.backgroundImage='url('+ecorce710()+')';
   const n=Math.max(1,Math.min(40,((typeof S!=='undefined'&&S&&S.lettres)||[]).filter(l=>l.st==='papyrus').length));let h='';for(let i=0;i<n;i++){const x=8+i*9.2+Math.floor(i/5)*5,dern=i===n-1;h+=(i%5===4)?'<line'+(dern?' class="n"':'')+' x1="'+(x-36)+'" y1="27" x2="'+(x+2)+'" y2="7"/>':'<line'+(dern?' class="n"':'')+' x1="'+x+'" y1="6" x2="'+(x+1.5)+'" y2="28"/>'}
   const box=lt.querySelector('div')||lt;const w=document.createElement('div');w.innerHTML='<svg id="eco710" viewBox="0 0 420 34" preserveAspectRatio="xMinYMid meet">'+h+'</svg><span id="eco710t">'+(n>1?'Une entaille par mort. Celle-ci est la '+n+'ᵉ.':'La première entaille de l’écorce.')+'</span>';const pied=box.querySelector('i');if(pied)box.insertBefore(w,pied);else box.appendChild(w)}}catch(e){}return r}}catch(e){console.warn('p710 écorce',e)}
try{if(typeof FRAG363!=='undefined')FRAG363.push(['Le tambour appelle, le cercle se forme autour du feu.','The drum calls; the circle forms around the fire.'],['Deux bandes se font face, les mains ouvertes.','Two bands face each other, hands open.'],['On se couche dans les fougères. Ils passent, sans rien voir.','We lie down in the ferns. They pass by and see nothing.'],['On pose ce qu’on a apporté. Ils posent le leur.','We set down what we brought. They set down theirs.'],['La première entaille de l’écorce.','The first notch on the bark.'])}catch(e){}
setInterval(()=>{try{if(typeof S==='undefined'||!S||S.fin||S.pre710===S.voieC+1)return;if(typeof CINE!=='undefined'&&CINE)return;S.pre710=S.voieC+1;gens710(camps()[0]||{i:null},6).forEach((m,j)=>setTimeout(()=>{try{p3Charge(m)}catch(e){}},1500*j))}catch(e){}},4000);
// pendant la scène jouée, les habitants du camp qui se trouvent dans la cour s'effacent : on ne voit que ceux de la scène
try{const mp=mfPoser;mfPoser=function(cle,n,x,y,z){const r=mp.apply(this,arguments);try{const Z=ZONE710;if(Z&&String(cle).indexOf(Z.cle)!==0){const f=MF.L[cle];/* la place réelle du personnage : d'autres modules le déplacent après la demande */if(f&&f.o&&Math.hypot(f.o.position.x-Z.x,f.o.position.z-Z.z)<.6)f.o.visible=false}}catch(e){}return r}}catch(e){}
try{const b0=bat;bat=function(k){const r=b0.apply(this,arguments);try{if(POSE710){POSE710(KF710);const Z=ZONE710;if(Z)for(const k in MF.L){if(k.indexOf(Z.cle)===0)continue;const f=MF.L[k];if(f&&f.o&&f.o.visible&&Math.hypot(f.o.position.x-Z.x,f.o.position.z-Z.z)<.6)f.o.visible=false}}else if(PRE710){const P=PRE710;P.T.P.forEach((f,j)=>{const q=f(0);mfPoser(P.cle+'_'+j,q.m,P.x,-40,P.z,0,q.clip)})}}catch(e){}return r}}catch(e){console.warn('p710 bat',e)}
