// ===== p530 : les batailles d'escouades (comme les échecs automatiques) montrent les vrais personnages. Avant, tous étaient la même
// petite silhouette dessinée, seule la couleur changeait. Maintenant chaque pièce est le personnage 3D du jeu, peint une fois en
// image — son corps, ses habits, son arme —, en garde au repos, et dans son geste quand il frappe (la sagaie lancée, le fusil épaulé,
// le bâton, la tisane offerte). Les adversaires se font face. Les chiens et le canon gardent leur dessin. =====
const SPRM530={guerrier:['p1a_chasseur','baton_coup'],guet:['jeune_pagne','fusil'],sagaie:['femme_sagaie','sagaie'],gard:['moraingy','garde'],zerbaz:['femme_drapee','soin'],myst:['mystique','offrande'],
 fusilM:['homme_chemise','fusil'],sega:['p1a_chasseur','sagaie'],redcoat:['milicien','fusil',0xb03020],corsaire:['pirate1720','sabre'],garde:['milicien','fusil'],esprit:['mystique','transe_maloya',null,.55],
 pirate:['pirate1720','sabre'],roi:['p1a_chasseur','offrande'],maquis:['homme_chemise','fusil'],boutre:['homme_chemise','baton_coup'],milice:['milicien','fusil'],chasseurM:['p7_colon','fusil'],
 soldat:['milicien','fusil'],officier:['p7_colon','sabre'],cipaye:['indien','fusil']};
const SPR530={};let R530=null,F530=false;
function peindre530(k){const M=SPRM530[k];if(!M||SPR530[k]||typeof p3Charge!=='function')return;SPR530[k]={att:1};const [n,clip,tint,alpha]=M;try{p3Charge(n)}catch(e){}
 const essai=(t)=>{if(!P3.buf[n]){if(P3.ok[n]===0||t>60){SPR530[k]=null;return}setTimeout(()=>essai(t+1),300);return}
  p3Instance(n).then(I=>{try{if(!R530){R530=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R530.setSize(120,160);R530.setClearColor(0,0)}
   const sc=new THREE.Scene();sc.add(new THREE.AmbientLight(0xffffff,.75));const dl=new THREE.DirectionalLight(0xfff2dc,.9);dl.position.set(1.5,3,2.5);sc.add(dl);sc.add(I.g.scene);
   I.g.scene.traverse(m=>{if(m.isMesh&&m.material){m.material=m.material.clone();if(tint&&m.material.color)m.material.color.lerp(new THREE.Color(tint),.35);if(alpha){m.material.transparent=true;m.material.opacity=alpha}}});
   const cam=new THREE.PerspectiveCamera(28,120/160,.05,50);cam.position.set(1.1,1.45,3.6);cam.lookAt(0,.88,0);
   const shot=(cn,f)=>{const a=(I.g.animations||[]).find(c=>c.name===cn)||(I.g.animations||[]).find(c=>c.name==='repos_debout');I.mx.stopAllAction();if(a){const ac=I.mx.clipAction(a);ac.play();I.mx.setTime(a.duration*f)}try{if(typeof p3Range==='function')p3Range(I.g.scene);const L=typeof ARME372!=='undefined'&&ARME372[cn];if(L)I.g.scene.traverse(b=>{if(b.isBone&&L.includes(b.name))b.scale.set(1,1,1)});I.g.scene.updateMatrixWorld(true)}catch(e){}R530.render(sc,cam);const c=document.createElement('canvas');c.width=120;c.height=160;c.getContext('2d').drawImage(R530.domElement,0,0);return c};
   const arme=/fusil|sabre|sagaie|baton_coup|guetteur|garde/.test(clip);/* v562 : au repos aussi, l'arme en main — avant, le fusil n'apparaissait qu'au tir */SPR530[k]={i:arme?shot(clip,.06):shot('repos_debout',.3),a:shot(clip,.48)}}catch(e){SPR530[k]=null;console.warn('p530',e)}}).catch(()=>{SPR530[k]=null})};essai(0)}
function spr530(x,u,px,py,cs){const k=u.k;if(!SPRM530[k])return false;const S=SPR530[k];if(S===undefined){peindre530(k);return false}if(!S||!S.i)return false;
 const act=u.cd!=null&&u.vi!=null&&u.cd>u.vi-.38,img=act?S.a:S.i,h=cs*1.28,w=h*.75;x.save();x.translate(px,py+cs*.18);if(u.s===1)x.scale(-1,1);
 x.globalAlpha=u.pv<=0?.3:1;x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(0,0,cs*.26,cs*.08,0,0,7);x.fill();x.drawImage(img,-w/2,-h*.92,w,h);x.restore();
 if(u.stun>0){x.fillStyle='#ffe27a';x.font=Math.round(cs*.22)+'px system-ui';x.textAlign='center';x.fillText('✶',px,py-cs*.85)}return true}
// les petites particules (poussière du train, braises, cendres) étaient dessinées en petits carrés blancs : on leur donne un point
// rond et doux par défaut, partout où aucun dessin n'est fourni
try{const PM0=THREE.PointsMaterial;let T530=null;const rond=()=>{if(T530)return T530;const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.45,'rgba(255,255,255,.6)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32);T530=new THREE.CanvasTexture(c);return T530};
 const PM=function(p){const m=new PM0(p);if(!m.map){m.map=rond();m.transparent=true;m.alphaTest=.01;m.needsUpdate=true}return m};PM.prototype=PM0.prototype;THREE.PointsMaterial=PM}catch(e){console.warn('p530 points',e)}
// le sol trop répétitif, partout : quand une texture est répétée en mosaïque (sols, herbe, galets, rochers), on mêle à la première
// une seconde lecture, tournée et à une autre échelle, selon de grandes taches douces, et on fait varier un peu la lumière — le
// motif ne revient plus en carreaux réguliers. Les textures posées une seule fois (personnages, objets) ne changent pas.
try{const SC=THREE.ShaderChunk;if(!/anti530/.test(SC.map_fragment)){SC.map_pars_fragment=SC.map_pars_fragment.replace('uniform sampler2D map;','uniform sampler2D map;\n\tuniform mat3 uvTransform;');
 SC.map_fragment='#ifdef USE_MAP\n\tvec4 texelColor = texture2D( map, vUv );\n\t/* anti530 */\n\tfloat rep530 = length( uvTransform[ 0 ].xy );\n\tif ( rep530 > 3.5 ) {\n\t\tvec2 u530 = mat2( 0.8, -0.6, 0.6, 0.8 ) * vUv * 0.43 + vec2( 0.37, 0.11 );\n\t\tvec4 t530 = texture2D( map, u530 );\n\t\tfloat n530 = 0.5 + 0.5 * sin( vUv.x * 0.29 + sin( vUv.y * 0.23 ) * 2.1 ) * sin( vUv.y * 0.31 + 1.7 + sin( vUv.x * 0.17 ) );\n\t\ttexelColor = mix( texelColor, t530, smoothstep( 0.3, 0.7, n530 ) );\n\t\ttexelColor.rgb *= 0.88 + 0.24 * n530;\n\t}\n\ttexelColor = mapTexelToLinear( texelColor );\n\tdiffuseColor *= texelColor;\n#endif'}}catch(e){console.warn('p530 anti',e)}
// le titre « 🏆 Les tournois » restait affiché quel que soit le filtre (on le voyait au-dessus des commandos) et ne réagissait pas au
// clic : il ne paraît plus qu'avec les tournois, et un clic dessus montre les tournois
try{const f0=filtre432;filtre432=function(){const r=f0.apply(this,arguments);try{const e=$('ecran');if(!e)return r;const g=(typeof PJQ432!=='undefined'&&PJQ432.g)||'',q=(typeof PJQ432!=='undefined'&&PJQ432.q)||'';
 e.querySelectorAll('h3.rang457t').forEach(h=>{const vis=(!g&&!q)||g==='Tournois'||/tournoi/i.test(q);h.style.display=vis?'':'none';h.style.cursor='pointer';h.title='Voir les tournois';h.onclick=()=>{try{PJQ432.g='Tournois';const R=e.querySelector('#pjq432');if(R)R.querySelectorAll('button.g').forEach(x=>x.classList.toggle('on',x.dataset.g==='Tournois'));filtre432()}catch(x){}}})}catch(x){}return r}}catch(e){}
// et les cartes du marché de recrutement montrent aussi le personnage, pas seulement son nom
const NOM530={'Guerrier':'guerrier','Guetteur':'guet','Lanceur de sagaie':'sagaie','Gardien':'gard','Tisaneuse':'zerbaz','Mystique':'myst','Chasseur au fusil':'fusilM','Marron du Morne':'sega','Habit rouge':'redcoat','Corsaire':'corsaire','Garde de la liberté':'garde','Esprit des anciens':'esprit','Pirate de Libertalia':'pirate','Roi des Hauts':'roi','Résistant':'maquis','Marin de boutre':'boutre','Milicien':'milice','Chasseur de marrons':'chasseurM','Soldat':'soldat','Officier':'officier','Cipaye':'cipaye'};
setInterval(()=>{try{document.querySelectorAll('button.cd[data-s]').forEach(b=>{if(b.querySelector('.img530'))return;const n=((b.querySelector('b')||{}).textContent||'').trim(),k=NOM530[n];if(!k)return;const S=SPR530[k];if(S===undefined){peindre530(k);return}if(!S||!S.i)return;
  const im=document.createElement('img');im.className='img530';im.src=S.a.toDataURL();im.style.cssText='float:right;width:46px;height:62px;object-fit:contain;margin:-4px -4px 0 6px;filter:drop-shadow(0 2px 3px #0008)';b.insertBefore(im,b.firstChild)})}catch(e){}},500);
// la fiche d'aide des batailles : son bouton « Au combat » perdait son action quand une autre partie du jeu réécrivait la fiche —
// on restait bloqué derrière. Le clic est maintenant attrapé au niveau de la page, quel que soit le bouton qui reste.
addEventListener('click',e=>{try{const b=e.target&&e.target.closest&&e.target.closest('#btAide button');if(!b||!/Au combat/i.test(b.textContent))return;const d=document.getElementById('btAide');if(d)d.remove();if(typeof BT!=='undefined'&&BT&&!BT.dep)BT.pause=0;try{localStorage.setItem('tsa-tuto-bat','1')}catch(x){}}catch(x){}},true);
// les noms des rivières se posent sur la rivière telle qu'elle est tracée (le nom « Rivière des Pluies » flottait sur une case
// voisine, la rivière passait plus loin) : on accroche chaque nom au point du tracé le plus proche de sa place prévue
setInterval(()=>{try{if(!window.RIV126||typeof LIEUX==='undefined')return;LIEUX.forEach(l=>{if(l.k!=='r'||l.p530||!l.t)return;const nom=String(l.n).replace(/^(la|le|les)\s+/i,'').toLowerCase();
 const R=RIV126.filter(r=>String(r.n).toLowerCase().replace(/^(la|le|les)\s+/,'')===nom);if(!R.length){l.p530=1;return}let b=null,bd=1e9;R.forEach(r=>(r.P||[]).forEach(q=>{const d=(q[0]-l.t.x)**2+(q[1]-l.t.z)**2;if(d<bd){bd=d;b=q}}));if(b)l.p=[b[0],b[1]];l.p530=1})}catch(e){}},1500);
// en 1794, côté marron, au moins un camp vit sous la roche : le plus escarpé des camps devient un camp de caverne
{const d0=depart1794;depart1794=function(){const r=d0.apply(this,arguments);try{if(S&&!S.voieC){const C=camps();if(C.length){const tri=C.slice().sort((a,b)=>((b.slope||0)+b.alt/60)-((a.slope||0)+a.alt/60)),nb=C.length>=5?3:C.length>=3?2:1;S.grotteI=S.grotteI||[];tri.slice(0,nb).forEach(c=>{if(!S.grotteI.includes(c.i))S.grotteI.push(c.i)});try{log('🕳 Plusieurs camps vivent sous la roche : des abris au pied des remparts, les cultures devant.')}catch(e){}}}}catch(e){console.warn('p530 caverne',e)}return r}}
// vue du personnage : personne ne suit le chef sans qu'on le demande (touche 4 « Groupe : me suivre », ou l'ordre « Suivre ») —
// avant, tout le groupe lui collait aux talons dès l'arrivée
setInterval(()=>{try{const V=typeof VP!=='undefined'&&VP;if(!V||!V.cp||!V.cp.length||V.att530)return;if(V.fight)return;V.att530=1;V.cp.forEach(o=>{o.ax=o.x;o.az=o.z});V.ordre='attendre'}catch(e){}},400);
// combat dans la vue du personnage : quand le panneau « Le combat — donnez un rôle à chacun » s'ouvre, la souris est libérée
// (avant, elle restait captée par la caméra : impossible de cliquer sur Bouclier / Tireur / Combattant sans Échap)
setInterval(()=>{try{const r=document.getElementById('vpR');if(r&&r.offsetParent&&document.pointerLockElement){document.exitPointerLock()}}catch(e){}},250);
// incarnations : avancer en tenant les deux boutons de la souris (comme dans beaucoup de jeux), en plus de Z / flèche haut
{let deux530=0;const maj=e=>{try{const I=typeof INC!=='undefined'&&INC;if(!I||!I.keys)return;const both=(e.buttons&3)===3;if(both&&!deux530){deux530=1;I.keys.z=1}else if(!both&&deux530){deux530=0;I.keys.z=0}}catch(x){}};
 addEventListener('mousedown',maj,true);addEventListener('mouseup',maj,true);addEventListener('blur',()=>{try{if(deux530&&INC&&INC.keys)INC.keys.z=0}catch(x){}deux530=0})}
// la carte de l'incarnation montre le chemin à suivre (en jaune) et le but (✦), pas seulement « vous »
{const c0=incCarteMaj287;incCarteMaj287=function(){const r=c0.apply(this,arguments);try{const I=INC,m=I&&I.minimap;if(!m||!I.P||I.P.length<2)return r;const g=m.g,T=(x,z)=>[m.ox+(I.o0[0]+x/I.sc-m.ax)*m.k,m.oz+(I.o0[1]+z/I.sc-m.az)*m.k];
  g.save();g.strokeStyle='rgba(255,214,90,.95)';g.lineWidth=2.5;g.setLineDash([4,3]);g.beginPath();I.P.forEach((p,i)=>{const [a,b]=T(p[0],p[1]);i?g.lineTo(a,b):g.moveTo(a,b)});g.stroke();g.setLineDash([]);
  const f=I.P[I.P.length-1],[fa,fb]=T(f[0],f[1]);g.fillStyle='#ffd65a';g.font='bold 13px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('✦',fa,fb);g.restore()}catch(e){}return r}}
