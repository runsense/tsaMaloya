// ===== p581 : des incarnations qui parlent — plus courtes, avec des gens à écouter, des choix, une quête secondaire =====
// Demande : « les incarnations doivent être plus courtes, animées, instructives par rapport à leur histoire ; mettre en relief leurs
// traits par des discours autour, des discussions obligatoires, des quêtes secondaires — c'est un jeu ». Le modèle : la chasse à l'homme.
// Ici, le moteur commun, puis la première incarnation refaite : Andrianaivo, le roi élu, monte au conseil des chefs.
//  · Le chemin est raccourci (la fin du trajet seulement : quelques minutes).
//  · Des PERSONNES sur le chemin. Celles marquées « à écouter » arrêtent le héros : on ne passe pas sans les avoir entendues
//    (une flèche ✦ au-dessus d'elles). On répond par des CHOIX ; une réponse juste au personnage le montre tel qu'il est.
//  · Des GROUPES qui parlent entre eux de lui quand on passe (bulles au-dessus d'eux).
//  · Une QUÊTE SECONDAIRE à côté du chemin (✧) : facultative, elle apprend une chose vraie et donne un petit plus.
const SC581={};
function sc581Def(id,def){SC581[id]=def}
function sc581(I){if(!I||!I.C)return null;if(I.sc581!==undefined)return I.sc581;const d=SC581[I.k]||SC581[I.C.sc581]||null;I.sc581=d?{d,pnj:[],ok:{},qok:0,bul:[]}:null;return I.sc581}
function sc581Pos(I,f,cote,ecart){const N=I.N,i=Math.max(0,Math.min(N-2,Math.floor(f*(N-1)))),p=I.P[i],q=I.P[i+1];const tx=q[0]-p[0],tz=q[1]-p[1],l=Math.hypot(tx,tz)||1;return [p[0]-tz/l*cote*ecart,p[1]+tx/l*cote*ecart,Math.atan2(-tx,-tz)]}
function sc581Pose(I,o){try{p3Charge(o.m);const at=()=>{if(INC!==I)return;if(!P3.buf[o.m]){if(P3.ok&&P3.ok[o.m]===0)return;setTimeout(at,300);return}p3Instance(o.m).then(X=>{if(INC!==I)return;o.root=X.g.scene;o.anim=X.g.animations;o.mx=X.mx;I.S3.add(o.root);sc581Clip(o,o.clip||'parler')})};at()}catch(e){}}
function sc581Clip(o,c){if(!o.mx||!o.anim)return;const a=o.anim.find(x=>x.name===c)||o.anim.find(x=>x.name==='repos_debout');if(!a||o.cl===a.name)return;o.mx.stopAllAction();o.mx.clipAction(a).reset().play();o.cl=a.name}
function sc581Marque(I,o,txt,col){const c=document.createElement('canvas');c.width=64;c.height=64;const g=c.getContext('2d');g.fillStyle=col||'#ffd060';g.font='bold 52px serif';g.textAlign='center';g.fillText(txt,32,50);
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false,transparent:true}));s.scale.set(.45,.45,.45);I.S3.add(s);return s}
// --- la fenêtre de dialogue ---
function sc581Dialogue(I,o,fin){I.pause=1;const box=document.createElement('div');box.id='dlg581';box.style.cssText='position:absolute;left:50%;bottom:90px;transform:translateX(-50%);width:min(640px,92%);background:#1d1812f2;border:1px solid #c89a4a;border-radius:12px;padding:14px 18px;color:#f2ead6;font:16px Georgia,serif;z-index:20;box-shadow:0 6px 24px #000a';
 (I.el||document.body).appendChild(box);let i=0;const L=o.lignes||[];
 const montre=()=>{if(i<L.length){const [qui,t]=L[i];box.innerHTML='<div style="font:600 13px system-ui;color:#e8be5a;margin-bottom:4px">'+qui+'</div><div>'+t+'</div><div style="text-align:right;margin-top:10px"><button class="bt" id="dlgS">Suite</button></div>';box.querySelector('#dlgS').onclick=()=>{i++;montre()};return}
  if(o.choix&&o.choix.length&&!o.rep){box.innerHTML='<div style="font:600 13px system-ui;color:#e8be5a;margin-bottom:6px">Que répondez-vous ?</div>'+o.choix.map((c,k)=>'<button class="bt sec" data-k="'+k+'" style="display:block;width:100%;text-align:left;margin:6px 0">'+c.t+'</button>').join('');
   box.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const c=o.choix[+b.dataset.k];o.rep=c;try{if(c.fx&&typeof fx405==='function')fx405(c.fx,c.log||'')}catch(e){}L.push(...(c.suite||[]));montre()});return}
  box.remove();I.pause=0;fin&&fin()};
 montre();const k=e=>{if(!document.getElementById('dlg581')){removeEventListener('keydown',k,true);return}if(e.key==='Enter'||e.key===' '){const b=box.querySelector('#dlgS');if(b){e.preventDefault();e.stopImmediatePropagation();b.click()}}};addEventListener('keydown',k,true)}
// --- la boucle : poser les gens, les écouter, les bulles, la quête ---
{const b0=incBoucle287;incBoucle287=function(){const I=typeof INC!=='undefined'?INC:null;const r=b0.apply(this,arguments);try{const S=sc581(I);if(!S||INC!==I||!I.P||!I.h)return r;
  const now=performance.now(),dt=Math.min(.1,(now-(S.t||now))/1000);S.t=now;const h=I.h,D=S.d;
  if(!S.pose){S.pose=1;(D.pnj||[]).forEach(p=>{const [x,z,a]=sc581Pos(I,p.f,p.cote||1,p.ecart||2.2);const o=Object.assign({x,z,ang:a+(p.tourne||0)},p);o.clip=p.clip||(p.lignes?'parler':'repos_debout');S.pnj.push(o);sc581Pose(I,o);if(p.ecoute)o.mk=sc581Marque(I,o,'✦')});
   if(D.quete){const q=D.quete;const [x,z]=sc581Pos(I,q.f,q.cote||-1,q.ecart||7);S.q={x,z};S.q.mk=sc581Marque(I,S.q,'✧','#9fe0ff');if(q.m){const o={m:q.m,x,z,ang:0,clip:q.clip||'repos_debout',quete:1};S.pnj.push(o);sc581Pose(I,o)}}
   if(D.debut)setTimeout(()=>{try{incMsg287(D.debut)}catch(e){}},1200)}
  S.pnj.forEach(o=>{const y=I.hAt(o.x,o.z);if(o.root){o.root.position.set(o.x,y,o.z);o.root.rotation.y=o.ecoute&&!S.ok[o.n]&&Math.hypot(h.x-o.x,h.z-o.z)<9?Math.atan2(h.x-o.x,h.z-o.z):o.ang;if(o.mx)o.mx.update(dt)}
   if(o.mk){o.mk.visible=!S.ok[o.n];o.mk.position.set(o.x,y+2.3+Math.sin(now/300)*.08,o.z)}});
  if(S.q&&S.q.mk){S.q.mk.visible=!S.qok;S.q.mk.position.set(S.q.x,I.hAt(S.q.x,S.q.z)+2.2+Math.sin(now/280)*.08,S.q.z)}
  if(I.pause)return r;
  // les personnes à écouter : on s'approche, elles parlent ; on ne passe pas sans les avoir entendues
  for(const o of S.pnj){if(!o.lignes||S.ok[o.n])continue;const d=Math.hypot(h.x-o.x,h.z-o.z);
   if(d<2.6){S.ok[o.n]=1;sc581Clip(o,'parler');sc581Dialogue(I,o,()=>{sc581Clip(o,o.apres||'repos_debout');if(o.fin)try{incMsg287(o.fin)}catch(e){}});return r}
   if(o.ecoute&&I.cp>o.f+.05){/* v675 : « bloqué là » — on était ramené de l'autre côté du sentier, à 3,4 m de la personne (il faut être à moins de 2,6 m pour qu'elle parle) : ramené à chaque image, on ne pouvait plus la rejoindre. On est maintenant ramené à 1,6 m d'elle, du même côté : elle parle aussitôt. */const [x,z]=sc581Pos(I,o.f,(o.cote||1),Math.max(0,(o.ecart||2.2)-1.6));h.x=x;h.z=z;if(!S.rappel||now-S.rappel>4000){S.rappel=now;incMsg287(o.n+' vous fait signe : écoutez ce qu’on a à vous dire avant d’aller plus loin (✦).')}}}
  // les groupes qui parlent de lui quand on passe
  (D.groupes||[]).forEach((g,gi)=>{if(S.bul[gi])return;const [x,z]=sc581Pos(I,g.f,g.cote||-1,g.ecart||3.5);if(!(S.gp=S.gp||{})[gi]){S.gp[gi]=1;(g.m||[]).forEach((m,j)=>{const o={m,x:x+(j-.5)*1.1,z:z+(j%2)*.6,ang:j?-1.2:1.2,clip:'parler'};S.pnj.push(o);sc581Pose(I,o)})}
   if(Math.hypot(h.x-x,h.z-z)<9){S.bul[gi]=1;let k=0;const dire=()=>{if(INC!==I||k>=g.phrases.length)return;try{incMsg287('« '+g.phrases[k]+' »')}catch(e){}k++;setTimeout(dire,3800)};dire()}});
  // la quête secondaire
  if(S.q&&!S.qok&&Math.hypot(h.x-S.q.x,h.z-S.q.z)<2.4){S.qok=1;const q=D.quete;sc581Dialogue(I,{lignes:q.lignes,choix:q.choix},()=>{try{if(q.fx&&typeof fx405==='function')fx405(q.fx,q.log||'');incMsg287('Quête faite : '+q.t+'.')}catch(e){}})}
 }catch(e){console.warn('p581',e)}return r}}
// la fin du chapitre attend qu'on ait écouté ceux qu'il fallait
{const f0=incFinCh287;incFinCh287=function(){const I=typeof INC!=='undefined'?INC:null;const S=sc581(I);if(S){const reste=S.pnj.filter(o=>o.ecoute&&!S.ok[o.n]);if(reste.length){I.fini=0;if(!S.rf||performance.now()-S.rf>4000){S.rf=performance.now();incMsg287('Avant d’arriver : '+reste.map(o=>o.n).join(', ')+' vous attend sur le chemin (✦).')}return}}return f0.apply(this,arguments)}}
// un chemin plus court : on garde la fin du trajet (part = la fraction gardée)
{const m0=marcher327;marcher327=function(k,ci,C,P,suite){try{const id='epc327_'+k+'_'+ci,D=SC581[id];if(D&&D.part&&P&&P.r&&P.r.length>=2&&!P._court581){const r=P.r,a=r[0],b=r[r.length-1],t=1-D.part;P=Object.assign({},P,{r:[[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]].concat(r.slice(1)),_court581:1});if(r.length>2){const mid=r[Math.floor(r.length/2)];P.r=[P.r[0],[ (P.r[0][0]+b[0])/2+(mid[0]-(a[0]+b[0])/2)*.3,(P.r[0][1]+b[1])/2+(mid[1]-(a[1]+b[1])/2)*.3],b]}}}catch(e){}return m0.call(this,k,ci,C,P,suite)}}

// ---------- Andrianaivo, le roi élu : monter au conseil des chefs (vers 1755) ----------
sc581Def('epc327_roiElu_0',{part:.35,
 debut:'Deux personnes vous attendent sur le chemin (✦). Écoutez-les : au conseil, on vous demandera ce qu’elles savent.',
 pnj:[
  {n:'Ravelo, l’ancien de Cilaos',m:'vieux',f:.22,cote:1,ecoute:1,lignes:[
   ['Ravelo','Te voilà, Andrianaivo. Tu sais pourquoi ils montent tous, cette nuit ? Laverdure est mort. Son camp n’a plus de chef, et les détachements le savent.'],
   ['Ravelo','Chaque camp a son chef, et chaque chef se méfie des autres. Quand la milice monte, chacun se cache de son côté. On se fait prendre un par un.'],
   ['Andrianaivo','Alors il faut que les camps parlent d’une seule voix.'],
   ['Ravelo','Une seule voix… Les anciens de la Grande Île avaient des rois. Mais ici, beaucoup ont fui un maître : un roi leur fait peur.']],
   choix:[{t:'« Un roi que le conseil choisit, et qui lui rend des comptes. »',suite:[['Ravelo','Choisi, et qui rend des comptes… Ça, ils pourront l’entendre. Garde ces mots pour le conseil.']],fx:{coh:2},log:'Andrianaivo trouve les mots : un roi élu, qui rend des comptes.'},
          {t:'« Un roi fort, que tout le monde suit. »',suite:[['Ravelo','C’est ce que disent les maîtres, mon fils. Si tu dis ça là-haut, ils te tourneront le dos.']]}],
   fin:'Ravelo : « Monte. Et écoute Raketaka avant d’arriver : c’est elle qui parle le plus fort contre un roi. »'},
  {n:'Raketaka, cheffe du camp de la Plaine',m:'femme_sagaie',f:.62,cote:-1,ecoute:1,lignes:[
   ['Raketaka','Alors c’est toi, le jeune qui veut un roi ? J’ai fui une habitation, moi. Je n’ai pas grimpé jusqu’ici pour qu’un homme me commande encore.'],
   ['Raketaka','Et puis, un roi, les colons le chercheront. Prends le roi, et tu prends tous les camps.']],
   choix:[{t:'« S’il trahit, le conseil le défait. Et il ne sait pas où sont tous les camps : chacun garde son secret. »',suite:[['Raketaka','… Un roi qui ne sait pas tout, et qu’on peut défaire. Je n’y avais pas pensé. Je t’écouterai, au conseil.']],fx:{coh:3},log:'Raketaka, la plus méfiante, accepte d’écouter Andrianaivo.'},
          {t:'« Sans roi, nous mourrons tous séparés. »',suite:[['Raketaka','Peut-être. Mais tu ne m’as pas dit pourquoi ton roi ne deviendrait pas un maître. Je voterai contre toi.']],fx:{coh:-1},log:'Raketaka votera contre le roi.'}],
   fin:'Le sentier monte encore un peu jusqu’au cercle du conseil.'}],
 groupes:[{f:.45,cote:-1,m:['femme_drapee','jeune_pagne'],phrases:['On dit qu’à Cilaos il a parlé trois nuits de suite, sans dormir, et que personne ne s’est levé.','Mon père dit que les chefs ne s’entendent jamais. Qu’est-ce qu’un jeune y changera ?','Il écoute plus qu’il ne parle. C’est peut-être ça, un chef.']}],
 quete:{t:'Le guetteur oublié',f:.5,cote:1,ecart:9,m:'p1a_chasseur',lignes:[
   ['Le guetteur','Personne ne m’a relevé depuis hier. Si tous les chefs sont au conseil, qui surveille le sentier ?'],
   ['Andrianaivo','Je le dirai au conseil : pendant qu’on parle, les guetteurs se relaient.']],
   choix:[{t:'« Descends dormir. Je demande qu’on te remplace. »',suite:[['Le guetteur','Que les ancêtres te gardent, Andrianaivo.']]}],
   fx:{coh:1,traque:-1},log:'Au conseil, Andrianaivo fait relever les guetteurs.'}});
try{const C=EPC291.roiElu.ch[0];C.b='Après la mort de Laverdure, les chefs des camps se réunissent au cœur de l’île. Andrianaivo, un jeune chef de Cilaos, vient leur proposer une chose nouvelle : élire un roi pour tous, qui rende des comptes au conseil.';
 C.v=(C.v||'')+' 🎮 Andrianaivo, Ravelo et Raketaka sont des personnages du jeu. ✅ Ailleurs, des marrons ont bâti de vrais États : Palmares au Brésil (XVIIᵉ siècle), les marrons de la Jamaïque qui signent un traité avec les Anglais en 1739. 🗣 À Bourbon, les récits recueillis au XIXᵉ siècle parlent de chefs et de « rois » des camps.'}catch(e){}
