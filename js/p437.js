
// ===== p437 : la mer des forbans.
// · Une histoire inventée pour le jeu (🎮) qui relie un chef marron des Hauts et les pirates de Madagascar : le messager de
//   Sainte-Marie (vers 1720-1730), le choix de l'alliance, puis un songe — et l'utopie de Libertalia qui tient ou se fissure.
// · Les forbans entrent dans « La galerie des songes » : vus en songe, ils deviennent jouables (duels, jeu de pirate).
// · Le jeu de pirate : on choisit d'abord son style — à l'abordage (incarnation 3D, coups enchaînés et gestes guidés au
//   centre de l'écran) ou en duels (comme les duels de légende) —, puis l'on entre dedans. =====
// ---------- les combattants de la mer ----------
const PIR437=[
 {k:'captif437',v:null,f:{n:'Le captif révolté',d:'Enchaîné dans la cale d’un navire de traite, il a brisé ses fers. Personne ne le connaît ; tout le monde le craint.',col:'#6a4a2a',pv:105,vit:230,arme:{n:'La chaîne de ses fers',po:120,d:11},arm:0,sp:'peur',spn:'Le cri de la cale',sp2:'bond',sp2n:'Bond par-dessus le bastingage',sp3:'soin',sp3n:'L’eau douce du tonneau',st:'moraingy'},m:['jeune_pagne','baton_coup']},
 {k:'misson437',v:'forban_misson',songe:'forban',dem:'Le songe du forban : s’allier aux pirates de Sainte-Marie (histoire du messager)',f:{n:'Le capitaine Misson',d:'Le fondateur de Libertalia, tel que le raconte le livre de 1728. Personnage de fiction : aucune archive ne l’atteste.',col:'#2a4a7a',pv:110,vit:210,arme:{n:'Sabre d’abordage',po:130,d:13},arm:.1,sp:'tir',spn:'Pistolet d’arçon',sp2:'coup',sp2n:'L’abordage',sp3:'soin',sp3n:'La charte de Libertalia',st:'escrime'},m:['p7_colon','sabre']},
 {k:'labuse437',v:'forban_labuse',songe:'forban',dem:'Le songe du forban : refuser les pirates mais leur demander les captifs',f:{n:'La Buse',d:'Olivier Levasseur, forban réel : il prend un navire portugais en rade de Saint-Denis en 1721 et finit pendu à Saint-Paul en 1730. Ici, en songe.',col:'#7a2a2a',pv:115,vit:200,arme:{n:'Sabre et coutelas',po:125,d:14},arm:.1,sp:'tir',spn:'Tromblon',sp2:'coup',sp2n:'Le saut de la vergue',sp3:'aveugle',sp3n:'La fumée de poudre',st:'escrime'},m:['homme_chemise','sabre']},
 {k:'ratsimi437',v:'forban_ratsimi',songe:'forban',dem:'Le songe du forban : laisser l’utopie de Libertalia tenir',f:{n:'Ratsimilaho',d:'Fils du pirate Thomas White et d’une princesse malgache ; vers 1712, il unit les Betsimisaraka de la côte est. Personnage réel, ici en songe.',col:'#4a6a2a',pv:110,vit:220,arme:{n:'Sagaie et bouclier',po:140,d:12},arm:.15,sp:'bond',spn:'Le saut des Zana-Malata',sp2:'peur',sp2n:'Le chant de guerre',sp3:'soin',sp3n:'Les ody de la côte',st:'moraingy'},m:['jeune_pagne','sagaie']},
 {k:'marin437',f:{n:'Le marin de la Compagnie',d:'Matelot armé du navire de traite.',col:'#5a5a6a',pv:80,vit:180,arme:{n:'Coutelas',po:110,d:9},arm:0,sp:'coup',spn:'Coup de crosse',sp2:'bond',sp2n:'Esquive',sp3:'soin',sp3n:'Rhum',st:'anglaise'},m:['homme_chemise','sabre']},
 {k:'officier437',f:{n:'L’officier du bord',d:'Il tient le registre des captifs et la clé de la cale.',col:'#8a2a2a',pv:100,vit:190,arme:{n:'Épée',po:125,d:11},arm:.1,sp:'tir',spn:'Pistolet',sp2:'coup',sp2n:'Botte',sp3:'soin',sp3n:'Rhum',st:'escrime'},m:['p7_colon','sabre']},
 {k:'capitaine437',f:{n:'Le capitaine négrier',d:'Le maître du navire de traite.',col:'#3a2a2a',pv:120,vit:185,arme:{n:'Sabre',po:130,d:13},arm:.15,sp:'tir',spn:'Tromblon',sp2:'coup',sp2n:'Le fouet',sp3:'soin',sp3n:'Rhum',st:'escrime'},m:['gouverneur','sabre']}];
try{PIR437.forEach(p=>{DUE.F[p.k]=p.f;window.MOD3X=window.MOD3X||{};MOD3X[p.k]=p.m;if(p.v&&typeof PERS277!=='undefined'&&!PERS277.find(x=>x.k===p.k))PERS277.push({k:p.k,v:p.v,songe:p.songe,dem:p.dem,f:p.f,m:p.m})})}catch(e){}
const DISPO437=()=>{const o=(typeof DEB277!=='undefined'?DEB277.lire():{}),V=o.v||{};return PIR437.filter(p=>p.k==='captif437'||(p.v&&V[p.v]))};
function songe437(v,txt){try{const neuf=DEB277.vu(v);const p=PIR437.find(x=>x.v===v);if(neuf&&p){const d=document.createElement('div');d.style.cssText='position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:9500;background:#1e1912;color:#f0e6d0;border:1px solid #e8be5a;border-left:5px solid #e8be5a;border-radius:8px;padding:12px 16px;max-width:min(520px,calc(100% - 32px));font:15px Georgia,serif';d.innerHTML='🌙 <b>'+txt+'</b><br><small>'+p.f.n+' rejoint « La galerie des songes » : jouable en duel et dans le jeu de pirate.</small>';document.body.appendChild(d);setTimeout(()=>d.remove(),7000)}}catch(e){}}
// ---------- l'histoire inventée pour le jeu ----------
Object.assign(EV,{
 forban437a:{tag:'Camp',an:'vers 1725 · histoire inventée pour le jeu',si:()=>S&&!S.voieC&&S.year>=1720&&S.year<1736&&!(S.done&&S.done.forban437a)&&camps().length>=1,t:'Le messager de Sainte-Marie',
  b:'Un homme est monté de la côte, un Zana-Malata de Sainte-Marie, fils d’un forban et d’une femme de la côte est. Il parle malgache. Ses gens, dit-il, ont des fusils, de la poudre et des voiles ; il leur faut des vivres frais et un guide pour l’eau des Hauts. En échange, des armes. Mais tout le camp le sait : ces navires-là vendent aussi des captifs.',
  v:'🎮 Histoire inventée pour le jeu.',
  h:'✅ Sainte-Marie et la baie d’Antongil sont de vrais repaires pirates vers 1690-1720 (le comptoir d’Adam Baldridge à Sainte-Marie, de 1691 à 1697). ✅ Les Zana-Malata, enfants de pirates et de Malgaches, deviennent une élite de la côte est ; Ratsimilaho, fils du pirate Thomas White, y unit les Betsimisaraka vers 1712. ✅ Beaucoup de ces pirates faisaient aussi la traite. 🎮 Aucune alliance entre un camp marron de Bourbon et les pirates de Madagascar n’est attestée : cette rencontre est inventée.',
  o:[{n:'S’allier : des fusils contre des vivres',d:'Fusils +2, traque +4. Un songe viendra.',fx:{traque:4},f:()=>{S.fusils=(S.fusils||0)+2;S.f437='allie';try{S.lib=Math.min(100,(S.lib??50)+8)}catch(e){}}},
     {n:'Refuser, mais exiger les captifs de leurs cales',d:'Cohésion +3. Un songe viendra.',fx:{coh:3},f:()=>{S.f437='exige';try{S.lib=Math.min(100,(S.lib??50)+15)}catch(e){}}},
     {n:'Le renvoyer : ces navires vendent des hommes',d:'Cohésion +2, mystique +1.',fx:{coh:2,myst:1},f:()=>{S.f437='refus';try{S.lib=Math.max(0,(S.lib??50)-10)}catch(e){}}}]},
 forban437b:{tag:'Mémoire',an:'histoire inventée pour le jeu',si:()=>S&&!S.voieC&&S.f437&&S.f437!=='refus'&&!(S.done&&S.done.forban437b)&&S.year>=1727,t:'Le songe du forban',
  b:'Une nuit, au camp, le chef rêve de la mer. Un navire sans pavillon entre dans une baie immense ; sur le pont, des hommes de toutes les couleurs votent à main levée. Une voix dit : « Ici, personne n’appartient à personne. » Puis la baie se remplit de fumée, et l’on ne sait plus si le navire arrive ou s’il brûle.',
  v:'🎮 Le songe est inventé ; Libertalia n’est connue que par un livre de 1728.',
  h:'✅ Libertalia n’existe que dans le second tome de l’Histoire générale des pirates (1728) : le capitaine Misson y est inventé, Thomas Tew est réel ; aucune trace archéologique. ✅ La Buse (Olivier Levasseur) prend un navire portugais en rade de Saint-Denis en 1721 et est pendu à Saint-Paul en 1730. 🎮 Dans le jeu, selon votre choix, l’utopie tient ou se fissure.',
  o:[{n:'Croire au navire qui arrive',d:'Libertalia tient (force +15). Un forban rejoint la galerie des songes.',fx:{myst:1},f:()=>{try{S.lib=Math.min(100,(S.lib??50)+15)}catch(e){}songe437(S.f437==='allie'?'forban_misson':'forban_ratsimi','Le songe du forban')}},
     {n:'Voir le navire qui brûle',d:'Libertalia se fissure : elle vend des captifs (force −15). Un forban rejoint la galerie des songes.',fx:{coh:1},f:()=>{try{S.lib=Math.max(0,(S.lib??50)-15)}catch(e){}songe437(S.f437==='exige'?'forban_labuse':'forban_misson','Le songe du forban')}}]}});
try{Object.assign(window.TR363=window.TR363||{},{'Le messager de Sainte-Marie':'The messenger from Sainte-Marie','Le songe du forban':'The pirate’s dream','🎮 Histoire inventée pour le jeu.':'🎮 Story invented for the game.','S’allier : des fusils contre des vivres':'Ally: muskets for food','Refuser, mais exiger les captifs de leurs cales':'Refuse, but demand the captives in their holds','Le renvoyer : ces navires vendent des hommes':'Send him away: these ships sell people','Croire au navire qui arrive':'Believe in the arriving ship','Voir le navire qui brûle':'See the burning ship'})}catch(e){}
// ---------- le jeu de pirate : le choix du style ----------
function pirate437(){const e=$('ecran');e.hidden=false;const L=DISPO437();
 e.innerHTML='<div class="bloc"><h1>🏴‍☠️ La mer des forbans</h1><p class="note">Un navire de traite de la Compagnie, au large de Sainte-Marie, vers 1722. 🎮 L’histoire est inventée ; les navires, la traite et les pirates de Madagascar sont réels.</p>'+
 '<h2>Choisissez le style</h2><button class="bt" data-s="abord" style="display:block;width:100%;text-align:left;margin:8px 0"><b>À l’abordage</b> — incarnation 3D<br><small>Vous êtes le captif révolté : brisez vos fers, enchaînez les coups, ouvrez la cale, prenez la barre.</small></button>'+
 '<button class="bt sec" data-s="duel" style="display:block;width:100%;text-align:left;margin:8px 0"><b>En duels</b> — comme les duels de légende<br><small>Trois combats de suite : le marin, l’officier, le capitaine. Combattants jouables : '+L.map(p=>p.f.n).join(', ')+'.</small></button>'+
 '<p class="note">Les autres forbans (Misson, La Buse, Ratsimilaho) se gagnent en songe, dans l’histoire du messager de Sainte-Marie.</p><button class="bt sec" id="pq437">Retour</button></div>';
 e.querySelector('#pq437').onclick=()=>menuPJ();
 e.querySelector('[data-s="abord"]').onclick=()=>{e.hidden=true;abordage437(()=>pirate437())};
 e.querySelector('[data-s="duel"]').onclick=()=>{e.innerHTML='<div class="bloc"><h1>En duels</h1><p class="note">Choisissez votre combattant.</p>'+L.map(p=>'<button class="bt sec" data-k="'+p.k+'" style="display:block;width:100%;text-align:left;margin:6px 0"><b>'+p.f.n+'</b><br><small>'+p.f.d+'</small></button>').join('')+'<button class="bt sec" id="pr437">Retour</button></div>';
  e.querySelector('#pr437').onclick=()=>pirate437();e.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{e.hidden=true;serie437(b.dataset.k,['marin437','officier437','capitaine437'],0)})}}
function serie437(mk,L,i){if(i>=L.length){const e=$('ecran');e.hidden=false;e.innerHTML='<div class="bloc"><h1>Le navire est à vous</h1><p>Le capitaine négrier est tombé. La cale s’ouvre ; ceux qu’on emmenait montent sur le pont, et c’est vous qu’ils regardent. 🎮</p><button class="bt" id="pf437">Continuer</button></div>';e.querySelector('#pf437').onclick=()=>pirate437();return}
 DUE.ouvrir(mk,L[i],r=>{if(r&&r.ok)setTimeout(()=>serie437(mk,L,i+1),400);else{const e=$('ecran');e.hidden=false;e.innerHTML='<div class="bloc"><h1>Repris</h1><p>On vous remet aux fers. La traversée continue.</p><button class="bt" id="pa437">Recommencer</button> <button class="bt sec" id="pb437">Retour</button></div>';e.querySelector('#pa437').onclick=()=>{e.hidden=true;serie437(mk,L,0)};e.querySelector('#pb437').onclick=()=>pirate437()}})}
{const mp=menuPJ;menuPJ=function(){const r=mp.apply(this,arguments);try{const e=$('ecran');if(!e||e.querySelector('[data-pir437]'))return r;const d=document.createElement('div');d.dataset.pir437=1;d.innerHTML='<h2 style="font-size:18px;margin-top:14px">🏴‍☠️ La mer des forbans</h2><button class="bt sec" style="display:block;width:100%;text-align:left;margin:6px 0"><b>Le jeu de pirate</b><br><small>Abordage d’un navire de traite : en incarnation 3D ou en duels. Les forbans gagnés en songe y sont jouables.</small></button>';
  const ret=[...e.querySelectorAll('button')].find(b=>/^Retour$/.test(b.textContent.trim()));(ret&&ret.parentNode?ret.parentNode.insertBefore(d,ret):e.appendChild(d));d.querySelector('button').onclick=()=>pirate437()}catch(_){}return r}}
// ---------- à l'abordage : l'incarnation 3D ----------
function abordage437(fin){window.BTUON=1;const el=document.createElement('div');el.id='abo437';el.style.cssText='position:fixed;inset:0;z-index:96;background:#000;color:#f2ead6;font:14px system-ui;user-select:none';
 el.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;display:block"></canvas><div style="position:absolute;left:0;right:0;top:0;padding:8px 12px;background:#14110ddd;display:flex;gap:10px;align-items:center;flex-wrap:wrap"><b>🏴‍☠️ À l’abordage</b><small style="opacity:.75">Navire de traite, au large de Sainte-Marie, vers 1722 · 🎮</small><span id="aboV" style="margin-left:auto"></span><button class="bt sec" id="aboQ" style="margin:0">Quitter</button></div><div id="aboP" style="position:absolute;left:0;right:0;bottom:0;padding:8px 12px;background:#14110ddd"></div>';
 document.body.appendChild(el);const stl=document.createElement('style');stl.textContent='#radio222,#radio222p,#fig263b,#jour90,#aube90,#mus438b{display:none!important}';document.head.appendChild(stl);
 const cv=el.querySelector('canvas');let R;try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){el.remove();stl.remove();window.BTUON=0;return serie437('captif437',['marin437','officier437','capitaine437'],0)}
 R.setPixelRatio(Math.min(devicePixelRatio||1,1.5));const S3=new THREE.Scene(),ciel=0x9ab8c8;R.setClearColor(ciel);S3.fog=new THREE.Fog(ciel,60,170);const cam=new THREE.PerspectiveCamera(55,1,.1,500);
 S3.add(new THREE.HemisphereLight(0xe8f0f4,0x2a3a44,.9));const sun=new THREE.DirectionalLight(0xfff0d0,.85);sun.position.set(-30,50,20);S3.add(sun);const mat=c=>new THREE.MeshLambertMaterial({color:c});
 // la mer
 const mg=new THREE.PlaneGeometry(400,400,60,60).rotateX(-Math.PI/2),mer=new THREE.Mesh(mg,new THREE.MeshLambertMaterial({color:0x2a5a78}));mer.position.y=-1.1;S3.add(mer);const mp0=Float32Array.from(mg.attributes.position.array);
 // le navire : pont, coque, bastingage, mâts, voiles, cale, barre, tonneaux
 const nav=new THREE.Group();S3.add(nav);const box=(w,h,d,c,x,y,z)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));b.position.set(x,y,z);nav.add(b);return b};
 box(30,.3,8,0x8a6a44,0,0,0);box(31,2.4,8.4,0x3a2a1a,0,-1.3,0);for(const z of [-4.1,4.1])box(30,.9,.2,0x5a3a22,0,.6,z);for(const x of [-15,15])box(.2,.9,8.2,0x5a3a22,x,.6,0);
 for(let i=0;i<32;i++){const x=-14.5+i*.95;box(.06,.08,8,0x6a4a2c,x,.16,0)}
 [[-6,15],[5,17]].forEach(([x,h])=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.18,.25,h,8),mat(0x5a3a22));m.position.set(x,h/2,0);nav.add(m);const v=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,7.5,6),mat(0x5a3a22));v.rotation.x=Math.PI/2;v.position.set(x,h*.72,0);nav.add(v);
  const s=new THREE.Mesh(new THREE.PlaneGeometry(7,h*.45,8,4),new THREE.MeshLambertMaterial({color:0xe8dcc0,side:THREE.DoubleSide}));s.rotation.y=Math.PI/2;s.position.set(x+.35,h*.48,0);nav.add(s)});
 const cale=box(2.6,.35,2.6,0x4a3020,-2,.32,0);const grille=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.4,6,6),new THREE.MeshBasicMaterial({color:0x1a1008,wireframe:true}));grille.rotation.x=-Math.PI/2;grille.position.set(-2,.51,0);nav.add(grille);
 const barre=new THREE.Mesh(new THREE.TorusGeometry(.55,.06,6,16),mat(0x6a4a2a));barre.position.set(12.5,1.3,0);barre.rotation.y=Math.PI/2;nav.add(barre);box(.2,1.1,.2,0x5a3a22,12.5,.6,0);
 [[-11,2.6],[-10.2,3],[8,-3],[9,-2.8],[-13,-2.5]].forEach(([x,z])=>{const t=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.95,10),mat(0x7a5232));t.position.set(x,.62,z);nav.add(t)});
 // l'île au loin : Sainte-Marie
 {const il=new THREE.Mesh(new THREE.ConeGeometry(40,9,24),mat(0x3a5a32));il.position.set(-40,-1,-140);S3.add(il)}
 // les personnages
 const pose=(o,m)=>{try{p3Charge(m);const at=()=>{if(stop)return;if(!P3.buf[m]){if(P3.ok[m]===0)return;setTimeout(at,250);return}p3Instance(m).then(X=>{if(stop)return;o.root=X.g.scene;o.anim=X.g.animations;o.mx=X.mx;S3.add(o.root)}).catch(()=>{})};at()}catch(e){}};
 const jouer=(o,c,once)=>{if(!o.mx||o.clip===c)return;const a=(o.anim||[]).find(x=>x.name===c)||(o.anim||[]).find(x=>x.name==='repos_debout');if(!a)return;o.mx.stopAllAction();const ac=o.mx.clipAction(a);if(once){ac.setLoop(THREE.LoopOnce);ac.clampWhenFinished=true}ac.reset().play();o.clip=c};
 let stop=false;const H={x:-2,z:0,dir:0,pv:100,fers:0,att:0,cl:'',mv:0,seq:[],t:0};pose(H,'jeune_pagne');
 const ENN=[];const vague=n=>n.forEach(([m,x,z,pv])=>{const o={m,x,z,dir:Math.PI,pv,pv0:pv,cd:1+Math.random(),att:0,mort:0};pose(o,m);ENN.push(o)});
 const CAPT=[];const G={ph:'fers',msg:'Vous êtes enchaîné dans la cale ouverte. Les marins ont le dos tourné. Brisez vos fers !',fini:0,ok:0,mash:0};
 // les enchaînements (touches 1, 2, 3)
 const COMBO=[{seq:['1','1','2'],n:'Le moulinet du forban',m:2.2,zone:1},{seq:['3','2'],n:'La drisse tranchée',m:1.8},{seq:['2','2','3'],n:'La rage de la cale',m:2.6,zone:1}];
 // interface
 function ui(){const P=el.querySelector('#aboP');el.querySelector('#aboV').innerHTML='❤ '+Math.max(0,Math.round(H.pv))+' · ennemis : '+ENN.filter(o=>!o.mort).length;
  P.innerHTML='<p style="margin:0 0 6px">'+G.msg+'</p>'+(G.fini?'<button class="bt" id="aboF">Continuer</button>':'<small style="opacity:.65">ZQSD ou flèches : marcher · 1 coup · 2 coup fort · 3 coup d’estoc · enchaînez-les · E : ouvrir · Entrée : la barre · clic droit glissé : tourner la vue · molette : zoom</small>');
  const f=P.querySelector('#aboF');if(f)f.onclick=()=>quit()}
 function centre(t,touches,ms,o){try{invite432(touches,t,ms||1800,o)}catch(e){}}
 const K={};const kd=e=>{const q=(e.key||'').toLowerCase();if(q==='escape'){quit();return}if(G.fini)return;
  if(G.ph==='fers'){if(q===' '&&typeof ACC442!=='undefined'&&ACC442.tenir){e.preventDefault();K[' ']=1;centre('Maintenez Espace',['Espace'],600,{on:1});return}if(q===' '){e.preventDefault();G.mash+=1;centre('Brisez vos fers !',['Espace'],600,{tout:1});if(G.mash>=14){G.ph='combat';G.msg='Les fers cèdent. Trois marins se retournent : battez-vous ! (1, 2, 3 et leurs enchaînements)';vague([['homme_chemise',4,2,3],['homme_chemise',6,-1.5,3],['homme_chemise',9,1,3]]);ui()}}return}
  if(['1','2','3'].includes(q)){frappe(q);return}if(q==='e'){ouvrir();return}if(q==='enter'){barreP();return}K[q]=1};
 const ku=e=>{K[(e.key||'').toLowerCase()]=0};addEventListener('keydown',kd);addEventListener('keyup',ku);
 let yaw=Math.PI,pitch=.36,dist=5.2;let drag=null;cv.oncontextmenu=e=>e.preventDefault();cv.onmousedown=e=>{if(e.button===2){drag=[e.clientX,e.clientY,yaw,pitch];e.preventDefault()}};addEventListener('mouseup',()=>drag=null);
 cv.onmousemove=e=>{if(!drag)return;yaw=drag[2]-(e.clientX-drag[0])*.006;pitch=Math.max(.2,Math.min(1.3,drag[3]+(e.clientY-drag[1])*.004))};cv.addEventListener('wheel',e=>{e.preventDefault();dist=Math.max(3,Math.min(26,dist*Math.exp(e.deltaY*.0012)))},{passive:false});
 // les coups
 function frappe(k){if(G.ph!=='combat'&&G.ph!=='cale2'||H.att>0)return;const now=performance.now();if(H.seq.length&&now-H.t>1000)H.seq=[];H.seq.push(k);H.t=now;H.seq=H.seq.slice(-3);
  let cmb=null;for(const c of COMBO){if(H.seq.length>=c.seq.length&&H.seq.slice(-c.seq.length).join()===c.seq.join()){cmb=c;break}}
  const dm=(k==='2'?1.6:1)*(cmb?cmb.m:1),po=k==='3'?2.3:1.7;H.att=k==='2'?.6:.4;jouer(H,k==='3'?'sagaie':k==='2'?'baton_coup':'sabre');H.cl='';
  ENN.forEach(o=>{if(o.mort)return;const dx=o.x-H.x,dz=o.z-H.z,d=Math.hypot(dx,dz);let da=Math.atan2(dz,dx)-H.dir;da=Math.atan2(Math.sin(da),Math.cos(da));if(d<=po&&(Math.abs(da)<.9||(cmb&&cmb.zone&&d<2.4))){o.pv-=dm;o.cd=Math.max(o.cd,.8);if(o.pv<=0){o.mort=1;jouer(o,'chute_mort',1)}}});
  if(cmb){H.seq=[];centre(cmb.n+' !',cmb.seq.flatMap((s,i)=>i?['›',s]:[s]),1300,{tout:1})}else{let best=null,n=0;for(const c of COMBO){for(let q=Math.min(H.seq.length,c.seq.length-1);q>=1;q--){if(H.seq.slice(-q).join()===c.seq.slice(0,q).join()){if(q>n){n=q;best=c}break}}}if(best)centre(best.n+' — enchaînez',best.seq.flatMap((s,i)=>i?['›',s]:[s]),1000,{on:n*2,next:n*2})}
  ui()}
 function ouvrir(){if(G.ph!=='cale')return;if(Math.hypot(H.x+2,H.z)>2.2){centre('Approchez de la grille de la cale',['E'],1500);return}G.ph='cale_o';G.ouv=0}
 function barreP(){if(G.ph!=='barre')return;if(Math.hypot(H.x-12.5,H.z)>2.2){centre('Allez à la barre, à la poupe',['Entrée'],1500);return}G.ph='cap';cap()}
 function cap(){const P=el.querySelector('#aboP');P.innerHTML='<p style="margin:0 0 6px"><b>Vous tenez la barre.</b> Où mener le navire ?</p><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="bt" data-c="sm">Vers Sainte-Marie, chez les forbans</button><button class="bt" data-c="haut">Vers Bourbon, et les Hauts</button><button class="bt" data-c="mer">Vers la haute mer</button></div>';
  P.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const c=b.dataset.c;G.fini=1;G.ok=1;G.msg={sm:'À Sainte-Marie, on vous reçoit en héros… et l’on vous demande déjà combien vaut la cargaison. La liberté a ses marchands. 🎮 Sainte-Marie fut un vrai repaire pirate ; beaucoup de ces pirates faisaient aussi la traite.',haut:'De nuit, vous mouillez sous les falaises de Bourbon. Les captifs gagnent les ravines ; d’en haut, un feu répond. 🎮 Une telle évasion par mer est inventée.',mer:'Le navire n’a plus de port. Vous élisez un capitaine à main levée, comme dans le livre de 1728. 🎮 Libertalia n’est connue que par ce livre.'}[c]+' ✅ Les navires de traite de l’océan Indien, eux, sont bien réels, et des révoltes à bord ont eu lieu.';ui()})}
 // la boucle
 const libre=(x,z)=>Math.abs(x)<14.3&&Math.abs(z)<3.6&&!(Math.abs(x+2)<1.4&&Math.abs(z)<1.4&&G.ph!=='fers');
 function maj(dt){const now=performance.now()/1000;mer.position.y=-1.1;{const rl=typeof acc442==='function'?acc442().roulis:1;nav.position.y=Math.sin(now*.8)*.12*rl;nav.rotation.z=Math.sin(now*.6)*.025*rl;nav.rotation.x=Math.sin(now*.7)*.015*rl}
  {const a=mg.attributes.position;for(let i=0;i<a.count;i++){const x=mp0[i*3],z=mp0[i*3+2];a.setY(i,Math.sin(x*.08+now)*.35+Math.cos(z*.07+now*.8)*.3)}a.needsUpdate=true}
  if(G.ph==='fers'&&typeof ACC442!=='undefined'&&ACC442.tenir&&K[' ']){G.mash+=dt*7;if(G.mash>=14){G.ph='combat';G.msg='Les fers cèdent. Trois marins se retournent : battez-vous ! (1, 2, 3 et leurs enchaînements)';vague([['homme_chemise',4,2,3],['homme_chemise',6,-1.5,3],['homme_chemise',9,1,3]]);ui()}}
  if(G.fini)return;H.att=Math.max(0,H.att-dt);
  let ix=0,iz=0;if(K.z||K.w||K.arrowup)iz-=1;if(K.s||K.arrowdown)iz+=1;if(K.q||K.a||K.arrowleft)ix-=1;if(K.d||K.arrowright)ix+=1;H.mv=0;
  if((ix||iz)&&G.ph!=='fers'&&H.att<=0){const L=Math.hypot(ix,iz),c=Math.cos(yaw),s=Math.sin(yaw),mx=(ix*c+iz*s)/L,mz=(-ix*s+iz*c)/L,st=3.2*dt;if(libre(H.x+mx*st,H.z))H.x+=mx*st;if(libre(H.x,H.z+mz*st))H.z+=mz*st;H.dir=Math.atan2(mz,mx);H.mv=1}
  // ennemis
  {const V=ENN.filter(o=>!o.mort);let act=null,bd=99;V.forEach(o=>{const d=Math.hypot(H.x-o.x,H.z-o.z);if(d<bd){bd=d;act=o}});
  // un seul attaque à la fois ; les autres tournent autour, à distance
  V.forEach((o,i)=>{const dx=H.x-o.x,dz=H.z-o.z,d=Math.hypot(dx,dz)||.01;o.dir=Math.atan2(dz,dx);o.cd-=dt;o.mv=0;const veut=o===act?1.25:2.8;
   if(d>veut+.15){const st=1.6*dt;const nx=o.x+dx/d*st,nz=o.z+dz/d*st;if(Math.abs(nx)<14.3&&Math.abs(nz)<3.6){o.x=nx;o.z=nz}o.mv=1}else if(o!==act){const a=Math.atan2(o.z-H.z,o.x-H.x)+dt*.5*(i%2?1:-1),nx=H.x+Math.cos(a)*veut,nz=H.z+Math.sin(a)*veut;if(Math.abs(nx)<14.3&&Math.abs(nz)<3.6){o.x=nx;o.z=nz;o.mv=1}}
   else if(o.cd<=0){o.cd=2.2+Math.random()*.7;o.att=.5;jouer(o,'sabre');H.pv-=6*(typeof acc442==='function'?acc442().deg:1);centre('Il frappe ! Ripostez',['1'],700)}o.att=Math.max(0,o.att-dt)})}
  if(H.pv<=0&&!G.fini){G.fini=1;G.ok=0;G.msg='Vous tombez sur le pont. On vous remet aux fers.';jouer(H,'chute_mort',1);ui();return}
  const vivants=ENN.filter(o=>!o.mort).length;
  if(G.ph==='combat'&&vivants===0){G.ph='cale';G.msg='Le pont est à vous. La grille de la cale est fermée : allez-y et ouvrez-la (E).';ui()}
  if(G.ph==='cale'&&Math.hypot(H.x+2,H.z)<2.2)centre('Ouvrir la cale',['E'],400);
  if(G.ph==='cale_o'){G.ouv+=dt;centre('Vous forcez la grille…',['E'],300,{on:1});if(G.ouv>=2){grille.visible=false;G.ph='cale2';[['femme_travail',-1,1.6],['vieux',-3,1.8],['p6_enfant',-1.5,-1.8],['jeune_pagne',-3.2,-1.4]].forEach(([m,x,z])=>{const o={x,z,dir:0};pose(o,m);CAPT.push(o)});
   G.msg='Ils montent de la cale, éblouis. Mais l’officier sort de sa cabine avec deux marins : défendez-les !';vague([['p7_colon',10,1,5],['homme_chemise',8,-2,3],['homme_chemise',11,-1,3]]);ui()}}
  if(G.ph==='cale2'&&vivants===0){G.ph='barre';G.msg='Le navire est à vous. Prenez la barre, à la poupe (Entrée).';ui()}
  if(G.ph==='barre'&&Math.hypot(H.x-12.5,H.z)<2.2)centre('Prendre la barre',['Entrée'],400)}
 function poseM(o,x,z,dir,clip){if(!o.root)return;o.root.position.set(x,nav.position.y+.15,z);o.root.rotation.y=Math.atan2(Math.cos(dir),Math.sin(dir));if(clip)jouer(o,clip)}
 function taille(){const W=innerWidth,Hh=innerHeight;R.setSize(W,Hh,false);cam.aspect=W/Hh;cam.updateProjectionMatrix()}taille();addEventListener('resize',taille);
 let t0=performance.now();function boucle(t){if(stop)return;const dt=Math.min(.1,(t-t0)/1000);t0=t;maj(dt);
  poseM(H,H.x,H.z,H.dir,G.ph==='fers'?'cacher':H.pv<=0?null:H.att>0?null:H.mv?'course':'garde');if(H.mx)H.mx.update(dt);
  ENN.forEach(o=>{poseM(o,o.x,o.z,o.dir,o.mort?null:o.att>0?null:o.mv?'marche':'garde');if(o.mx)o.mx.update(dt)});
  CAPT.forEach((o,i)=>{poseM(o,o.x,o.z,Math.PI/2,G.fini&&G.ok?'victoire':'repos_debout');if(o.mx)o.mx.update(dt)});
  if(!drag&&H.mv){let d=(H.dir+Math.PI)-yaw;d=Math.atan2(Math.sin(d),Math.cos(d));yaw+=d*Math.min(1,dt*2.2)}const tx=H.x-Math.sin(yaw)*.55,tz=H.z+Math.cos(yaw)*.55,ty=nav.position.y+1.45;cam.position.set(tx+Math.cos(yaw)*Math.cos(pitch)*dist,ty+Math.sin(pitch)*dist,tz+Math.sin(yaw)*Math.cos(pitch)*dist);cam.lookAt(tx,ty,tz);R.render(S3,cam);requestAnimationFrame(boucle)}
 function quit(){if(stop)return;stop=true;window.BTUON=0;removeEventListener('keydown',kd);removeEventListener('keyup',ku);removeEventListener('resize',taille);try{R.dispose()}catch(e){}el.remove();stl.remove();if(G.ok)try{songe437('forban_misson','Le navire libre')}catch(e){}if(fin)fin(G.ok)}
 el.querySelector('#aboQ').onclick=()=>quit();ui();centre('Brisez vos fers !',['Espace','Espace','Espace'],3000);requestAnimationFrame(boucle);ABO437={G,H,ENN};return {quit,G}}
let ABO437=null;
