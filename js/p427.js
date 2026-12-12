// p427 : le Devant-derrière en vraie partie, à tour de rôle, en 3D sur le vrai relief (moteur des incarnations).
// Au départ : le lieu (piton d'Anchaing, Grotte des Premiers Français, le Ti-Train à la Grande Chaloupe, le car courant d'air
// sur la route de Cilaos), le nombre de joueurs (2 à 6), leurs noms, leur personnage, et qui est joué par l'ordinateur.
// Les joueurs s'assoient en rond autour d'une natte ; les cartes sont tirées et posées en vrai, devant et derrière.
const LIEUX427={
 anchaing:{n:'Le piton d’Anchaing',route:[[55.4905,-21.0705],[55.4832,-21.0748]],deco:'piton',b0:2,b1:3,
  intro:'Au sommet du piton, au-dessus de Salazie. La tradition y fait vivre Anchaing et Héva, loin des habitations.',v:'🗣 Tradition : Anchaing et Héva sur le piton (Vinson, Leal) ; le piton porte son nom sur les cartes. La partie, elle, est du jeu.'},
 grotte:{n:'La Grotte des Premiers Français',route:[[55.2745,-21.0150],[55.2702,-21.0118]],deco:'grotte',b0:0,b1:1,
  intro:'À Saint-Paul, au pied de la falaise, la grotte où l’on dit qu’ont vécu les premiers habitants de l’île.',v:'✅ La grotte existe et porte ce nom, à Saint-Paul. 🗣 Qu’y aient vécu les douze exilés de 1646, puis les premiers colons de 1663, relève de la tradition.'},
 train:{n:'Le Ti-Train, à la Grande Chaloupe',route:[[55.3850,-20.8935],[55.3800,-20.8955]],deco:'train',b0:0,b1:1,
  intro:'À la gare de la Grande Chaloupe, entre deux tunnels, le train attend. On joue sur le quai.',v:'✅ La ligne de chemin de fer, ouverte en 1882 entre Saint-Benoît et Saint-Pierre, passait par la Grande Chaloupe ; la gare est aujourd’hui un musée.'},
 car:{n:'Le car courant d’air, route de Cilaos',route:[[55.4720,-21.2150],[55.4760,-21.1950]],deco:'car',b0:1,b1:2,
  intro:'Sur la route de Cilaos, le car courant d’air s’est arrêté pour laisser refroidir le moteur. Les passagers sortent les cartes.',v:'✅ Les cars « courant d’air », caisses en bois ouvertes sur châssis de camion, ont roulé des années 1920 aux années 1970 ; la route de Cilaos est ouverte en 1932.'}};
const PERS427=[['-','Gens de la table'],['conte_tijean','Ti Jean'],['conte_kal','Grand-mère Kal'],['vieux','Le gramoun'],['vieille','La gramoune'],['femme_drapee','La tisaneuse'],['indienne','L’engagée indienne'],['indien','L’engagé indien'],
 ['chinois','Le boutiquier chinois'],['simangavole','Simangavole'],['raharianne','Raharianne'],['jeune_pagne','Le jeune du piton'],['moraingy','Le lutteur de moraingy'],['p7_colon','Le petit colon'],['colone','La dame créole'],['servante','La servante'],['pretre','Le curé'],['gouverneur','Le gouverneur'],
 /* v654 : « le jeu de cartes peut être joué par tout personnage présent dans le jeu : héros, mythes et même combattants ».
    Une même silhouette sert parfois à plusieurs personnages (Dimitile et Mussard) : la clé « modèle#qui » les distingue ; seul le modèle est chargé */
 ['-','Héros des incarnations'],['jeune_pagne#anchaing','Anchaing'],['p1a_chasseur#dimitile','Dimitile'],['jeune_pagne#fatie','Fatie'],['jeune_pagne#laverdure','Laverdure'],['p1a_chasseur#cimendef','Cimendef (Tsy-andevo)'],
 ['mystique','Mafate'],['femme_sagaie','Héva'],['femme_travail','Félicité'],['p1a_chasseur#mussard','François Mussard'],['pirate1720','La Buse'],['colone#desbassayns','Madame Desbassayns'],['jeune_colon','Le régisseur'],
 ['homme_chemise','Michel Debré'],
 ['-','Mythes et contes'],['conte_sitarane','L’ombre de Sitarane'],
 ['-','Combattants des tournois'],['indien#malabar','Le lutteur malabar (kalarippayattu)'],['capoeira','Le capoeiriste'],['chinois#kungfu','Le maître de kung-fu'],['mystique#gardien','Le gardien (varma kalai)'],
 ['pretre#ombre','L’ombre'],['milicien','Le milicien'],['commandeur','Le commandeur'],['soldat_en','Le soldat anglais']];
const mod427=k=>String(k||'').split('#')[0];
const OBJ427={piastre:[1,'💰','une piastre'],cafe:[3,'☕','un sac de café'],titre:[8,'📜','un titre d’esclave'],bijou:[4,'💍','une bague d’or'],cierge:[1,'🕯','un cierge'],riz:[1,'🍚','un sac de riz'],
 poule:[3,'🐓','une poule noire'],miel:[2,'🍯','une calebasse de miel'],plumes:[2,'🪶','des plumes de papangue'],solitaire:[6,'🐦','un solitaire'],ody:[4,'🧿','un ody']};
const MARRON427=['simangavole','raharianne','jeune_pagne','femme_drapee','moraingy','conte_kal','conte_tijean','p1a_chasseur#dimitile','p1a_chasseur#cimendef','mystique','femme_sagaie','jeune_pagne#anchaing','jeune_pagne#fatie','jeune_pagne#laverdure'];
const AV427={gouverneur:{piastre:6,cafe:2,titre:3},p7_colon:{piastre:4,cafe:2,titre:1},colone:{piastre:4,bijou:1,titre:1},pretre:{piastre:3,cierge:3},servante:{piastre:1,riz:2},
 indien:{piastre:2,riz:3},indienne:{piastre:2,riz:3},chinois:{piastre:5,riz:2},vieux:{piastre:1,riz:2,poule:1},vieille:{piastre:1,riz:2,poule:1},
 simangavole:{poule:2,miel:2,plumes:2,solitaire:1},raharianne:{poule:2,miel:1,ody:2},jeune_pagne:{poule:1,miel:2,plumes:2,solitaire:1},femme_drapee:{poule:2,miel:2,ody:1},moraingy:{poule:2,plumes:2,miel:1},
 conte_kal:{poule:3,ody:2},conte_tijean:{miel:2,poule:1,piastre:1},
 'p1a_chasseur#dimitile':{poule:1,miel:2,plumes:2},'p1a_chasseur#cimendef':{poule:2,miel:1,plumes:1},mystique:{ody:2,miel:2,poule:1},femme_sagaie:{poule:2,miel:1,plumes:1},femme_travail:{riz:2,poule:1},
 'p1a_chasseur#mussard':{piastre:4,poule:1},pirate1720:{piastre:6,bijou:2},'colone#desbassayns':{piastre:6,bijou:1,titre:3,cafe:2},jeune_colon:{piastre:3,cafe:2,titre:1},homme_chemise:{piastre:5},
 conte_sitarane:{piastre:2,poule:2},capoeira:{piastre:2,riz:1},milicien:{piastre:3,riz:1},commandeur:{piastre:3,cafe:1,titre:1},soldat_en:{piastre:4}};
const val427=j=>Object.entries(j.inv).reduce((a,[k,n])=>a+OBJ427[k][0]*n,0);
const T427={cfg:null,I:null,G:null,cartes:[],tw:[]};
function cfg427(){let c=null;try{c=JSON.parse(localStorage.getItem('dd427')||'null')}catch(e){}if(!c)c={lieu:'grotte',n:4,J:[['Vous','vieux',1],['Tonton Lucien','conte_tijean',0],['Madame Payet','vieille',0],['Ti Paul','jeune_pagne',0],['Marie','femme_drapee',0],['Jacques','indien',0]]};/* v596 : « ce n'est pas Madame Payet en face » — une table enregistrée avant gardait un homme (modèle « chinois ») sous son nom : les joueurs connus reprennent leur modèle */try{const D={'Tonton Lucien':'conte_tijean','Madame Payet':'vieille','Ti Paul':'jeune_pagne','Marie':'femme_drapee','Jacques':'indien'};c.J.forEach(j=>{if(D[j[0]])j[1]=D[j[0]]})}catch(e){}return c}
function menu427(retour){const c=cfg427(),e=document.createElement('div');e.id='m427';e.style.cssText='position:fixed;inset:0;z-index:95;background:#1a120a;color:#f1e6cc;font-family:Georgia,serif;overflow:auto';
 const lig=i=>{const j=c.J[i];return '<div class="l" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:6px 0"><b style="width:22px">'+(i+1)+'</b><input id="n427_'+i+'" value="'+j[0].replace(/"/g,'')+'" maxlength="18" style="flex:1;min-width:120px;font:15px Georgia,serif;padding:4px"><select id="p427_'+i+'" style="font:15px Georgia,serif">'+PERS427.map(([m,n],q)=>m==='-'?(q?'</optgroup>':'')+'<optgroup label="'+n+'">':'<option value="'+m+'"'+(m===j[1]?' selected':'')+'>'+n+'</option>').join('')+'</optgroup>'+'</select><label style="font-size:14px"><input type="checkbox" id="h427_'+i+'"'+(j[2]?' checked':'')+'> joué par une personne</label></div>'};
 e.innerHTML='<div style="max-width:720px;margin:0 auto;padding:18px max(16px,env(safe-area-inset-left,0px))"><h1 style="margin:0 0 6px">Devant-derrière</h1><p style="opacity:.85;margin:0 0 12px">Une vraie partie, à tour de rôle sur le même écran. Choisissez le lieu, puis les joueurs.</p>'+
  '<h3 style="margin:10px 0 6px">Le lieu</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px">'+Object.entries(LIEUX427).map(([k,L])=>'<button class="bt'+(k===c.lieu?'':' sec')+'" data-l="'+k+'" style="text-align:left"><b>'+L.n+'</b></button>').join('')+'</div>'+
  '<h3 style="margin:14px 0 6px">Les joueurs <select id="nb427" style="font:15px Georgia,serif">'+[2,3,4,5,6].map(n=>'<option'+(n===c.n?' selected':'')+'>'+n+'</option>').join('')+'</select></h3><div id="j427"></div>'+
  '<p style="font-size:13px;opacity:.8">Le premier joueur tient le paquet au début. On mise ce qu’on a : le gouverneur et les colons des piastres, du café, des titres d’esclaves ; les marrons une poule noire, du miel, des plumes de papangue, un solitaire, un ody. Un titre d’esclave gagné par un marron libère la personne.</p><p style="font-size:12.5px;opacity:.75">✅ À Bourbon, les lettres patentes de 1723 font des esclaves des « biens meubles » : on pouvait les vendre, les léguer, les mettre en gage. 🎮 Les jouer aux cartes, et les libérer en gagnant, c’est le jeu qui l’imagine.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="bt" id="go427">S’asseoir à la table</button><button class="bt sec" id="vite427">Table rapide, sans 3D</button><button class="bt sec" id="ret427">← Retour</button></div></div>';
 document.body.appendChild(e);const J=()=>{e.querySelector('#j427').innerHTML=Array.from({length:c.n},(_,i)=>lig(i)).join('')};J();
 const lire=()=>{for(let i=0;i<c.n;i++){const n=e.querySelector('#n427_'+i);if(!n)continue;c.J[i]=[n.value.trim()||('Joueur '+(i+1)),e.querySelector('#p427_'+i).value,e.querySelector('#h427_'+i).checked?1:0]}try{localStorage.setItem('dd427',JSON.stringify(c))}catch(x){}};
 e.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{lire();c.lieu=b.dataset.l;e.querySelectorAll('[data-l]').forEach(x=>x.className='bt'+(x===b?'':' sec'))});
 e.querySelector('#nb427').onchange=ev=>{lire();c.n=+ev.target.value;J()};
 e.querySelector('#ret427').onclick=()=>{e.remove();retour&&retour()};
 e.querySelector('#vite427').onclick=()=>{lire();e.remove();try{DD425.J=c.J.slice(0,c.n).map(([n,m,h])=>({n,g:20,moi:h?1:0}));DD425.gag=0}catch(x){}ouvrir425(()=>menu427(retour))};
 e.querySelector('#go427').onclick=()=>{lire();e.remove();table427(c,retour)}}
function table427(c,retour){const L=LIEUX427[c.lieu],J=c.J.slice(0,c.n);T427.cfg=c;
 INC287.table427={n:'Devant-derrière',sous:L.n,fin:{f:'libre'},ch:[{t:L.n,an:'',heros:{n:J[0][0],m:mod427(J[0][1])},comp:J.slice(1).map(j=>({n:j[0],m:mod427(j[1])})),obj:'',b0:L.b0,b1:L.b1,chas:0,faux:0,route:L.route,intro:L.intro+' On sort les cartes.',finT:'',v:L.v}]};
 incOuvrir287('table427',0);if(!INC)return;const back=()=>{try{menu427(retour)}catch(x){}};INC.ret=back;INC.F=back;
 const nh655=J.filter(j=>j[2]).length;let ih655=0;T427.G={J:J.map(([n,k,h])=>{const m=mod427(k);/* v655 : à plusieurs, « Vous » devient le nom du personnage choisi, et chaque joueur humain a son numéro (J01, J02…) */if(h&&nh655>1&&/^vous$/i.test(String(n).trim())){const p=PERS427.find(x=>x[0]===k);if(p)n=p[1]}const jn=h&&nh655>1?++ih655:0;return {n,m,k,h,jn,inv:Object.assign({},AV427[k]||AV427[m]||{piastre:3}),mar:MARRON427.includes(k)||(k===m&&MARRON427.includes(m))}}),gag:0,adv:1,lib:0};T427.I=null}
// ---------- la scène : sièges, natte, lampe, décor du lieu, caméra ----------
function carteTex427(r,c){const cv=document.createElement('canvas');cv.width=128;cv.height=180;const g=cv.getContext('2d');g.fillStyle='#f3e8cf';g.fillRect(0,0,128,180);g.strokeStyle='#8a7a50';g.lineWidth=4;g.strokeRect(3,3,122,174);
 if(r==null){g.fillStyle='#7a2a20';g.fillRect(12,12,104,156);g.strokeStyle='#e8be5a';g.lineWidth=2;for(let i=0;i<10;i++){g.beginPath();g.moveTo(12,12+i*16);g.lineTo(116,28+i*16);g.stroke()}}
 else{const C=DD425.C[c];g.fillStyle=C[2];g.font='bold 34px Georgia';g.fillText(r,10,40);g.font='72px Georgia';g.textAlign='center';g.fillText(C[0],64,125)}
 const t=new THREE.CanvasTexture(cv);t.anisotropy=4;return t}
/* v651 : la place de la natte, calculée en un seul endroit (la route de p515 s'en écarte dès sa création) */
// v652 : la tête de celui qu'on incarne (les yeux, un peu en avant vers la natte) ; null tant que le modèle n'est pas chargé
function tete427(o){if(!o||!o.root)return null;if(o.tete652&&o.tete652.r===o.root&&o.tete652.b.parent)return o.tete652.b;let b=null;o.root.traverse(x=>{if(!b&&x.isBone&&/(^|[^a-z])head$/i.test(x.name.replace(/^mixamorig:?/i,'')))b=x});if(b)o.tete652={r:o.root,b};return b}
function genoux427(o){if(!o||!o.root)return null;if(!o.gen653||o.gen653.r!==o.root||!o.gen653.a.parent){let a=null,b=null;o.root.traverse(x=>{if(!x.isBone)return;const n=x.name.replace(/^mixamorig:?/i,'');if(n==='LeftLeg')a=x;else if(n==='RightLeg')b=x});if(!a||!b)return null;o.gen653={r:o.root,a,b}}return o.gen653.a.getWorldPosition(new THREE.Vector3()).add(o.gen653.b.getWorldPosition(new THREE.Vector3())).multiplyScalar(.5)}
function yeux427(T,k){const o=T.tous&&T.tous[k],b=tete427(o);if(!b)return null;const v=b.getWorldPosition(new THREE.Vector3()),c=T.c;
 /* v653 : certains assis penchent la tête sur le côté (Ti Jean : 16 cm) ; les yeux suivent alors l'axe du bassin, pas la tête : son corps reste au milieu de l'image */
 let x=v.x,z=v.z;try{if(!o.han653||o.han653.r!==o.root||!o.han653.b.parent){let h=null;o.root.traverse(q=>{if(!h&&q.isBone&&q.name.replace(/^mixamorig:?/i,'')==='Hips')h=q});o.han653=h?{r:o.root,b:h}:null}
  if(o.han653){const p=o.han653.b.getWorldPosition(new THREE.Vector3()),dx=c[0]-p.x,dz=c[2]-p.z,dl=Math.hypot(dx,dz)||1,ux=dx/dl,uz=dz/dl,av=(v.x-p.x)*ux+(v.z-p.z)*uz;x=p.x+ux*av;z=p.z+uz*av}}catch(e){}
 const dl=Math.hypot(c[0]-x,c[2]-z)||1;return [x+(c[0]-x)/dl*.1,v.y+.06,z+(c[2]-z)/dl*.1]}
function pos427(P){const i0=Math.min(P.length-3,Math.max(2,6)),q1=P[i0+2],q0=P[i0-2],dl0=Math.hypot(q1[0]-q0[0],q1[1]-q0[1])||1;return [P[i0][0]+(q1[1]-q0[1])/dl0*6,P[i0][1]-(q1[0]-q0[0])/dl0*6]}
function scene427(I){const T=T427,G=T.G,P=I.P,[cx,cz]=pos427(P),y0=I.hAt(cx,cz);
 // la place du rond : on écarte rochers, plantes et touffes autour de la saisie
 try{const V=new THREE.Vector3(),M=new THREE.Matrix4(),Z=new THREE.Matrix4().makeScale(0,0,0);I.S3.updateMatrixWorld(true);I.S3.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh)return;if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const r=o.geometry.boundingSphere.radius*Math.max(o.scale.x,o.scale.z);
  if(o.isInstancedMesh){let ch=0;for(let k=0;k<o.count;k++){o.getMatrixAt(k,M);V.setFromMatrixPosition(M).applyMatrix4(o.matrixWorld);if(Math.hypot(V.x-cx,V.z-cz)<6.5){o.setMatrixAt(k,Z);ch=1}}if(ch)o.instanceMatrix.needsUpdate=true;return}
  if(r>20)return;o.getWorldPosition(V);if(Math.hypot(V.x-cx,V.z-cz)<6.5+Math.min(r,2))o.visible=false})}catch(e){}T.I=I;T.c=[cx,y0,cz];I.fini=1;I.el.classList.add('t427');document.body.classList.add('t427');
 const st=document.createElement('style');st.textContent='#inc287.t427>*:not(#incC):not(#p427):not(#incQ){display:none!important}body.t427 #jour90,body.t427 #aube90,body.t427 #radio222,body.t427 #fig263b{display:none!important}#p427{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);width:min(760px,calc(100% - 24px));background:rgba(24,18,10,.88);color:#f1e6cc;border:1px solid #8a7a50;border-radius:10px;padding:10px 14px;font:15px Georgia,serif;max-height:46vh;overflow:auto}#p427 .js{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0}#p427 .js span{background:rgba(0,0,0,.35);border-radius:6px;padding:3px 7px;font-size:13px}#p427 .js .g{outline:2px solid #e8be5a}#p427 .js .t{outline:2px solid #7ac0e8}#p427 select,#p427 button{font:15px Georgia,serif}#p427 .log{font-size:13px;opacity:.85;margin-top:4px}@media (min-width:760px){#p427{left:auto;right:12px;top:64px;bottom:auto;transform:none;width:310px;max-height:calc(100% - 130px);background:rgba(24,18,10,.82)}#p427 .js span{font-size:12.5px}}';I.el.appendChild(st);
 const n=G.J.length,R=1.55;T.sieges=G.J.map((_,k)=>{const a=k/n*Math.PI*2;return [cx+Math.sin(a)*R,cz+Math.cos(a)*R]});
 const tous=[I.h].concat(I.cps);tous.forEach((o,k)=>{const s=T.sieges[k];o.x=s[0];o.z=s[1];o.ang=Math.atan2(cx-o.x,cz-o.z)});T.tous=tous;try{if(I.man397){I.S3.remove(I.man397.g);I.man397=null}}catch(x){}
 // la natte de vacoa
 const cv=tresse427(512,0);
 const txN=new THREE.CanvasTexture(cv);txN.wrapS=txN.wrapT=THREE.RepeatWrapping;txN.repeat.set(3.2,2.4);const nat=new THREE.Mesh(new THREE.PlaneGeometry(1.9,1.45),new THREE.MeshLambertMaterial({map:txN,color:0xd8ccb0}));
 {const ml=new THREE.MeshLambertMaterial({color:0x6a4a28});[[0,.725,1.94,.05],[0,-.725,1.94,.05],[.95,0,.05,1.5],[-.95,0,.05,1.5]].forEach(([x,z,w,d])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,d,.035),ml);b.position.set(x,z,.012);nat.add(b)})}nat.rotation.x=-Math.PI/2;let yN=y0;for(let a=0;a<6.3;a+=.5)for(const rr of[.5,1.05])yN=Math.max(yN,I.hAt(cx+Math.cos(a)*rr,cz+Math.sin(a)*rr));T.c[1]=yN;nat.position.set(cx,yN+.03,cz);I.S3.add(nat);
 // la lampe
 const lp=new THREE.PointLight(0xffb060,.85,9);lp.position.set(cx,y0+1.6,cz);I.S3.add(lp);const fl=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),new THREE.MeshBasicMaterial({color:0xffc070}));fl.position.set(cx+.6,y0+.35,cz+.3);I.S3.add(fl);
 T.dos=carteTex427(null);T.paquet=new THREE.Mesh(new THREE.BoxGeometry(.2,.05,.28),new THREE.MeshLambertMaterial({map:T.dos}));I.S3.add(T.paquet);
 // le décor du lieu
 const L=LIEUX427[T.cfg.lieu];
 /* v651 : le décor du lieu est fait par p648 */
 // la caméra : derrière celui qui joue, tournée vers la natte
 const r0=I.R.render.bind(I.R);T.camA=0;T.moi=Math.max(0,T.G.J.findIndex(j=>j.h));I.R.render=(s,cam)=>{try{if(T.qui!=null&&T.G.J[T.qui]&&T.G.J[T.qui].h)T.moi=T.qui;const k=T.moi,se=T.sieges[k],dx=se[0]-cx,dz=se[1]-cz,dl=Math.hypot(dx,dz)||1,tx=cx+dx/dl*2.25,tz=cz+dz/dl*2.25,ty=T.c[1]+1.75;
  const oe=yeux427(T,k);let P0=[tx,ty,tz],L0=[cx-dx/dl*.35,T.c[1]+.15,cz-dz/dl*.35];
  /* v652 : on voit par les yeux de celui qu'on incarne — ses bras et ses jambes devant lui ; quand le paquet passe dans ses mains, il baisse la tête vers les cartes (jusqu'au bassin) */
  if(oe){const pit=(T.tir&&T.G.gag===k?56:30)*Math.PI/180,hx=cx-oe[0],hz=cz-oe[2],hd=Math.hypot(hx,hz)||1;P0=oe;L0=[oe[0]+hx/hd,oe[1]-Math.tan(pit),oe[2]+hz/hd];
   /* v653 : « Ti Jean, on ne le voit pas » — un enfant assis a les yeux à 60 cm du sol : à 28° fixes, ses genoux sortaient de l'image. On vise maintenant
      à mi-chemin entre ses genoux et le centre de la natte (ses mains quand il tient le paquet) : grand ou petit, on voit ses jambes et les autres joueurs */
   const gn=genoux427(T.tous[k]);if(gn){const tir=T.tir&&T.G.gag===k,f=tir?.2:.6,ty=T.c[1]+.05;const ax=gn.x+(cx-gn.x)*f,ay=gn.y+(ty-gn.y)*f,az=gn.z+(cz-gn.z)*f;
    const p2=tir?pit:Math.min(.66,Math.max(pit,Math.atan2(oe[1]-ay,Math.hypot(ax-oe[0],az-oe[2])||.01)));L0=[oe[0]+hx/hd,oe[1]-Math.tan(p2),oe[2]+hz/hd]}}/* on regarde à 28° sous l'horizon (les autres joueurs en haut, ses mains et ses jambes en bas), 56° quand les cartes sortent de ses mains */
  const nw=performance.now(),dt=Math.min(.25,(nw-(T.tc||nw))/1000);T.tc=nw;const ka=1-Math.exp(-dt*5),kb=1-Math.exp(-dt*3.5);T.cp=T.cp||P0.slice();T.cl=T.cl||L0.slice();T.cp=T.cp.map((v,q)=>v+(P0[q]-v)*ka);T.cl=T.cl.map((v,q)=>v+(L0[q]-v)*kb);/* au temps réel, pas à l'image : même glissé à 10 ou à 60 images/s */cam.position.set(T.cp[0],oe?T.cp[1]:Math.max(T.cp[1],I.hAt(T.cp[0],T.cp[2])+.6),T.cp[2]);{const fv=oe?76:62;if(Math.abs(cam.fov-fv)>.5){cam.fov=fv;cam.updateProjectionMatrix()}}/* par les yeux : champ plus large (76°), pour voir à la fois ses pieds et la tête des autres */cam.lookAt(T.cl[0],T.cl[1],T.cl[2])}catch(x){}r0(s,cam)};
 const pn=document.createElement('div');pn.id='p427';I.el.appendChild(pn);T.pn=pn;manche427()}
{const b0=incBoucle287;incBoucle287=function(){const I=INC;const r=b0.apply(this,arguments);try{if(!I||INC!==I||I.k!=='table427')return r;if(T427.I!==I){scene427(I);return r}
  const T=T427;T.tous.forEach((o,k)=>{const sg=T.sieges[k];o.x=sg[0];o.z=sg[1];o.ang=Math.atan2(T.c[0]-o.x,T.c[2]-o.z);if(!o.root)return;o.root.position.set(o.x,I.hAt(o.x,o.z),o.z);o.root.rotation.y=o.ang;const A=o.anim||[],has=n=>A.some(x=>x.name===n),a=has('assis')?'assis':has('s_asseoir')?'s_asseoir':'repos_debout';
   if(o.clip!==a){if(a==='s_asseoir'&&o.mx){const c=A.find(x=>x.name===a);o.mx.stopAllAction();const ac=o.mx.clipAction(c);ac.setLoop(THREE.LoopOnce);ac.clampWhenFinished=true;ac.reset().play();o.clip=a;}else incClip287(o,a)}
   // le nom au-dessus de chacun : en or celui qui joue, 🂠 celui qui tient le paquet, 🤖 l'ordinateur
   const j=T.G.J[k];if(j&&k===T.moi){if(o.lab427){I.S3.remove(o.lab427.s);o.lab427=null}}else if(j){const cle=j.n+'|'+(k===T.qui)+'|'+(k===T.G.gag)+'|'+j.h;if(!o.lab427||o.lab427.k!==cle){if(o.lab427)I.S3.remove(o.lab427.s);const sp=lab427(j.n+(j.h?'':' 🤖')+(k===T.G.gag?' · paquet':''),k===T.qui);o.lab427={k:cle,s:sp};I.S3.add(sp)}o.lab427.s.position.set(o.x,I.hAt(o.x,o.z)+(a==='assis'?1.35:a==='s_asseoir'?1.75:2.05),o.z)}});
  // le paquet dans la main du gagnant ; les cartes qui volent vers leur tas
  const se=T.sieges[T.G.gag],c=T.c;T.paquet.position.set(c[0]+(se[0]-c[0])*.62,c[1]+.08,c[2]+(se[1]-c[2])*.62);
  const now=performance.now();T.tw=T.tw.filter(w=>{const u=Math.min(1,(now-w.t0)/320);w.m.position.set(w.a[0]+(w.b[0]-w.a[0])*u,w.a[1]+(w.b[1]-w.a[1])*u+Math.sin(u*Math.PI)*.25,w.a[2]+(w.b[2]-w.a[2])*u);w.m.rotation.y=w.ry*u;return u<1})}catch(e){}return r}}
// ---------- la partie ----------
function inv427(j){return Object.entries(j.inv).filter(([,n])=>n>0).map(([k,n])=>OBJ427[k][1]+(n>1?n:'')).join(' ')||'—'}
function js427(){const G=T427.G;return '<div class="js">'+G.J.map((j,i)=>'<span class="'+(i===G.gag?'g':i===T427.qui?'t':'')+'">'+(i===G.gag?'🂠 ':'')+j.n+(j.h?'':' 🤖')+' : '+inv427(j)+'</span>').join('')+(G.lib?'<span>⛓ libérés : '+G.lib+'</span>':'')+'</div>'}
function donne427(de,a,k){const G=T427.G;if(!de.inv[k])return '';de.inv[k]--;if(k==='titre'&&a.mar){G.lib++;return ' '+a.n+' déchire le titre : la personne est libre, elle monte vers les Hauts.'}a.inv[k]=(a.inv[k]||0)+1;return ''}
function paye427(de,a,v){const L=Object.keys(de.inv).filter(k=>de.inv[k]>0).sort((x,y)=>OBJ427[x][0]-OBJ427[y][0]);const k=L.find(k=>OBJ427[k][0]>=v)||L[L.length-1];if(!k)return ' ('+de.n+' n’a plus rien.)';return ' '+de.n+' donne '+OBJ427[k][2]+' à '+a.n+'.'+donne427(de,a,k)}
function nettoie427(){const T=T427;T.cartes.forEach(m=>{T.I.S3.remove(m);m.material.map&&m.material.map.dispose();m.material.dispose();m.geometry.dispose()});T.cartes=[]}
function manche427(){const T=T427,G=T.G,pn=T.pn;if(!pn||!T.I)return;nettoie427();G.adv=(G.gag+1)%G.J.length;let s=0;while(val427(G.J[G.adv])<=0&&s++<G.J.length)G.adv=(G.adv+1)%G.J.length;T.qui=G.adv;
 const a=G.J[G.adv],g=G.J[G.gag];pn.innerHTML=js427()+'<div id="a427"></div><div class="log" id="l427">'+g.n+' tient le paquet. '+a.n+' annonce la carte. Devant, le tas de '+a.n+' ; derrière, celui de '+g.n+'.</div>';
 const A=pn.querySelector('#a427');
 if(a.h){A.innerHTML='<b>'+a.n+'</b>, annoncez : <select id="r427">'+DD425.R.map(r=>'<option value="'+r+'">'+(DD425.RN[r]||r)+'</option>').join('')+'</select> <select id="c427"><option value="">tout court</option>'+DD425.C.map((c,i)=>'<option value="'+i+'">de '+c[1]+'</option>').join('')+'</select> <button class="bt" id="ok427">Annoncer</button>';
  A.querySelector('#ok427').onclick=()=>{const c=A.querySelector('#c427').value;annonce427(A.querySelector('#r427').value,c===''?null:+c)}}
 else setTimeout(()=>{const r=DD425.R[Math.floor(Math.random()*13)],c=Math.random()<.4?Math.floor(Math.random()*4):null;annonce427(r,c)},1200)}
function annonce427(r,c){const T=T427,G=T.G;G.cible=[r,c];G.mise={};T.pn.querySelector('#a427').innerHTML='« '+nomCarte425(r,c)+(c==null?' tout court':'')+' »';
 T.parieurs=G.J.map((_,i)=>i).filter(i=>i!==G.gag&&i!==G.adv&&val427(G.J[i])>0);mise427()}
function mise427(){const T=T427,G=T.G,A=T.pn.querySelector('#a427'),lg=T.pn.querySelector('#l427');const i=T.parieurs.shift();
 if(i==null){T.qui=G.gag;const g=G.J[G.gag];T.pn.querySelector('.js').outerHTML=js427();if(g.h){A.innerHTML+=' — <b>'+g.n+'</b>, tirez le paquet : <button class="bt" id="t427">Tirer les cartes</button>';A.querySelector('#t427').onclick=()=>{A.querySelector('#t427').remove();tirage427()}}else setTimeout(tirage427,900);return}
 T.qui=i;T.pn.querySelector('.js').outerHTML=js427();const j=G.J[i];
 if(j.h){const z=document.createElement('div');z.innerHTML='<b>'+j.n+'</b>, vous misez <select id="m427">'+Object.keys(j.inv).filter(k=>j.inv[k]>0).map(k=>'<option value="'+k+'">'+OBJ427[k][1]+' '+OBJ427[k][2]+'</option>').join('')+'</select> sur <button class="bt" data-c="d">Devant</button> <button class="bt" data-c="r">Derrière</button> <button class="bt sec" data-c="">Passer</button>';A.appendChild(z);
  z.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.c)G.mise[i]={cote:b.dataset.c,k:z.querySelector('#m427').value};z.remove();lg.textContent=j.n+(b.dataset.c?' mise '+OBJ427[G.mise[i].k][2]+' sur '+(b.dataset.c==='d'?'devant':'derrière'):' passe')+'. '+lg.textContent;mise427()})}
 else setTimeout(()=>{const ks=Object.keys(j.inv).filter(k=>j.inv[k]>0);if(ks.length&&Math.random()<.85){G.mise[i]={cote:Math.random()<.5?'d':'r',k:ks[Math.floor(Math.random()*ks.length)]};lg.textContent=j.n+' mise '+OBJ427[G.mise[i].k][2]+' sur '+(G.mise[i].cote==='d'?'devant':'derrière')+'. '+lg.textContent}else lg.textContent=j.n+' passe. '+lg.textContent;mise427()},900)}
/* v640 : le paquet naturel (voir p425) — mélangé une fois au début de la partie, coupé à chaque manche par celui qui annonce, ramassé sans remélanger */
function tirage427(){const T=T427,G=T.G,I=T.I,c=T.c;if(!G.P){G.P=paquetNeuf425();const lg=T.pn&&T.pn.querySelector('#l427');if(lg)lg.textContent='🂠 Le paquet est mélangé, une seule fois, pour toute la partie. '+lg.textContent}
 if(!G.coupe){const zone=T.pn&&T.pn.querySelector('#a427');if(!zone)return;T.qui=G.adv;couper425(G.P,G.J[G.adv].n,!!G.J[G.adv].h,zone,P2=>{G.P=P2;G.coupe=1;T.qui=G.gag;tirage427()});return}G.coupe=0;const P=G.P.slice();
 const sa=T.sieges[G.adv],sg=T.sieges[G.gag],pos=(s,k)=>[c[0]+(s[0]-c[0])*.3+(Math.random()-.5)*.05,c[1]+.04+k*.004,c[2]+(s[1]-c[2])*.3+(Math.random()-.5)*.05];const [r,cc]=G.cible;let k=0,nd=0,nr=0;T.tir=1;
 const pas=()=>{if(INC!==I)return;const x=P[k],dv=k%2===0;const ok=x[0]===r&&(cc==null||x[1]===cc);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(.2,.28),new THREE.MeshLambertMaterial({map:carteTex427(x[0],x[1]),side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;if(ok)m.material.emissive=new THREE.Color(0x553300);m.userData.t427=1;I.S3.add(m);T.cartes.push(m);
  const a=T.paquet.position.toArray(),b=pos(dv?sa:sg,dv?nd++:nr++);T.tw.push({m,a,b,t0:performance.now(),ry:(Math.random()-.5)*.6});k++;
  if(ok){G.P=ramasse425(P,k);return setTimeout(()=>fin427(dv?'d':'r',x),700)}if(k<P.length)setTimeout(pas,matchMedia('(prefers-reduced-motion:reduce)').matches?120:380)};pas()}
function fin427(cote,x){const T=T427;T.tir=0;const G=T.G,g=G.J[G.gag],a=G.J[G.adv];let txt='La carte sort '+(cote==='d'?'devant':'derrière')+' : '+nomCarte425(x[0],x[1])+'. ';
 Object.keys(G.mise).forEach(i=>{const m=G.mise[i],j=G.J[i];if(m.cote===cote)txt+=paye427(g,j,OBJ427[m.k][0]);else txt+=' '+j.n+' perd '+OBJ427[m.k][2]+'.'+donne427(j,g,m.k)});
 if(cote==='d'){txt+=' '+a.n+' gagne le tirage et prend le paquet.'+paye427(g,a,1);G.gag=G.adv}else{txt+=' '+g.n+' garde le paquet.'+paye427(a,g,1)}
 if(val427(G.J[G.gag])<=0)G.gag=G.J.findIndex(j=>val427(j)>0);const restants=G.J.filter(j=>val427(j)>0).length;T.qui=G.gag;
 T.pn.innerHTML=js427()+'<div>'+txt+'</div>'+(restants>1?'<button class="bt" id="s427">Manche suivante</button>':'<div><b>'+G.J[G.gag].n+'</b> a tout gagné.'+(G.lib?' '+G.lib+' personne(s) libérée(s) pendant la partie.':'')+'</div>')+' <button class="bt sec" id="q427">Quitter la table</button>';
 const s=T.pn.querySelector('#s427');if(s)s.onclick=manche427;T.pn.querySelector('#q427').onclick=()=>incQuitter287()}
// le menu des petits jeux ouvre désormais le choix du lieu et des joueurs
{const l0=lancerPJ;lancerPJ=function(k){if(k==='devder'){menu427(()=>{try{menuPJ()}catch(e){}});return}return l0.apply(this,arguments)}}
try{const e=EV.devder425;if(e){const c0=choisir;choisir=function(id,k){if(id==='devder425'&&k===0){const r=c0.apply(this,arguments);setTimeout(()=>{try{document.getElementById('dd425')&&fermer425()}catch(x){}menu427(()=>{})},120);return r}return c0.apply(this,arguments)}}}catch(e){}
try{Object.assign(window.TR363=window.TR363||{},{'S’asseoir à la table':'Sit at the table','Table rapide, sans 3D':'Quick table, no 3D','Manche suivante':'Next round','Quitter la table':'Leave the table'})}catch(e){}
{const f0=incFermer287;incFermer287=function(){const I=INC;try{if(I&&I.k==='table427'){document.body.classList.remove('t427');T427.I=null;T427.pn=null;T427.tw=[];T427.cartes=[]}}catch(e){}return f0.apply(this,arguments)}}

function lab427(t,on){const c=document.createElement('canvas');c.width=512;c.height=96;const x=c.getContext('2d');x.font='600 40px Georgia,serif';const w=Math.min(500,x.measureText(t).width+36);
 x.fillStyle=on?'rgba(226,168,58,.92)':'rgba(20,16,10,.72)';x.beginPath();x.roundRect?x.roundRect((512-w)/2,14,w,68,18):x.rect((512-w)/2,14,w,68);x.fill();x.fillStyle=on?'#1a1208':'#f6ecd6';x.textAlign='center';x.textBaseline='middle';x.fillText(t,256,49);
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false,sizeAttenuation:false}));s.scale.set(.34,.064,1);s.renderOrder=5;return s}

function banc427(){const g=new THREE.Group(),m=new THREE.MeshLambertMaterial({color:0x6a4a2a});const p=new THREE.Mesh(new THREE.BoxGeometry(1.1,.07,.32),m);p.position.y=.44;g.add(p);for(const x of[-.45,.45]){const l=new THREE.Mesh(new THREE.BoxGeometry(.07,.42,.26),m);l.position.set(x,.21,0);g.add(l)}return g}

// le tressage de vacoa, d'après les photos de saisies : un sergé (deux dessus, deux dessous, décalé d'un cran à chaque rang),
// des lanières larges et plates, claires (crème, paille) avec quelques lanières brunes ; l'ourlet tressé sur le bord
function tresse427(N,bord){const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),w=N/16;let s=29;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};
 const col=()=>{const v=r();return v<.1?[150,108,72]:v<.25?[178,146,106]:v<.62?[206,190,152]:[214,200,164]};const CH=[],CV=[];for(let i=0;i<16;i++){CH.push(col());CV.push(col())}
 g.fillStyle='#4a3a24';g.fillRect(0,0,N,N);
 for(let j=0;j<16;j++)for(let i=0;i<16;i++){const hor=((i+j)%4)<2,C=hor?CH[j]:CV[i],x=i*w,y=j*w,k=.88+r()*.18;
  const gr=hor?g.createLinearGradient(x,y,x,y+w):g.createLinearGradient(x,y,x+w,y);gr.addColorStop(0,'rgba('+(C[0]*k*.86|0)+','+(C[1]*k*.86|0)+','+(C[2]*k*.86|0)+',1)');gr.addColorStop(.5,'rgba('+(C[0]*k|0)+','+(C[1]*k|0)+','+(C[2]*k|0)+',1)');gr.addColorStop(1,'rgba('+(C[0]*k*.84|0)+','+(C[1]*k*.84|0)+','+(C[2]*k*.84|0)+',1)');
  g.fillStyle=gr;g.fillRect(x+.8,y+.8,w-1.6,w-1.6);g.strokeStyle='rgba(90,70,40,.22)';g.lineWidth=.8;for(let f=1;f<6;f++){g.beginPath();if(hor){g.moveTo(x+1,y+f*w/6);g.lineTo(x+w-1,y+f*w/6)}else{g.moveTo(x+f*w/6,y+1);g.lineTo(x+f*w/6,y+w-1)}g.stroke()}
  g.fillStyle='rgba(40,28,14,.35)';hor?g.fillRect(x+w-2,y,2,w):g.fillRect(x,y+w-2,w,2)}
 if(bord){const b=N*.035;g.fillStyle='#7a5a32';for(const [x,y,ww,hh] of [[0,0,N,b],[0,N-b,N,b],[0,0,b,N],[N-b,0,b,N]])g.fillRect(x,y,ww,hh);g.strokeStyle='rgba(230,210,170,.5)';g.lineWidth=1.5;for(let t=0;t<N;t+=b*.9){[[t,b*.5,t+b*.6,b*.2],[t,N-b*.5,t+b*.6,N-b*.8],[b*.5,t,b*.2,t+b*.6],[N-b*.5,t,N-b*.8,t+b*.6]].forEach(([a1,a2,a3,a4])=>{g.beginPath();g.moveTo(a1,a2);g.lineTo(a3,a4);g.stroke()})}}
 return c}
// les nattes du camp prennent le même tressage
try{const t=new THREE.CanvasTexture(tresse427(256,1));t.wrapS=t.wrapT=THREE.RepeatWrapping;if(typeof T350!=='undefined')T350.natte=t}catch(e){}
