// p422 : la traque emblématique de 1752 — le détachement de François Mussard monte au Bras de la Plaine, où Laverdure et Sarlave
// seront tués (archives des détachements). On la vit des deux côtés :
//  · traque1752M : Laverdure, Sarlave et Sarcemate devant les chiens (le moteur des incarnations, avec plus de chasseurs) ;
//  · traque1752C : dans le détachement, avec Mussard et le pisteur. On suit des traces que le pisteur lit ; la piste refroidit si
//    l'on traîne ; la bande avance devant. Au contact, le joueur choisit : faire feu (ce que dit l'archive) ou baisser le fusil (le jeu).
Object.assign(INC287,{
 traque1752M:{n:'La traque de 1752 — devant les chiens',sous:'Laverdure, Sarlave et Sarcemate fuient le détachement de Mussard',fin:{f:'libre'},ch:[
  {t:'Le détachement monte',an:'1752',heros:{n:'Laverdure',m:'jeune_pagne'},comp:[{n:'Sarlave',m:'femme_sagaie'},{n:'Sarcemate',m:'p1a_chasseur'}],
   obj:'Échapper au détachement : monter vers les remparts du Piton des Neiges',b0:2,b1:4,chas:5,faux:8,
   route:[[55.556,-21.172],[55.540,-21.150],[55.515,-21.128],[55.492,-21.112]],
   intro:'Le guetteur a vu les fusils dans la vallée. Le détachement de François Mussard remonte le Bras de la Plaine, avec ses chiens. Laverdure, Sarlave et Sarcemate quittent l’îlette : il faut monter plus haut que les chiens ne savent grimper.',
   finT:'Derrière vous, les aboiements s’éloignent dans les remparts. Ici, le jeu vous laisse passer.',
   v:'Archive : en 1752, le détachement de François Mussard tue Laverdure et Sarlave dans les hauts du Bras de la Plaine (rapports des détachements). Leur fuite réussie n’existe que dans le jeu.'}]},
 traque1752C:{n:'La traque de 1752 — avec le détachement',sous:'Dans les pas de Mussard et de son pisteur, sur la piste de Laverdure',fin:{f:'libre'},ch:[
  {t:'Sur la piste de Laverdure',an:'1752',traque422:1,role405:'chasseur',hr405:5.0,heros:{n:'un jeune habitant de Saint-Paul',m:'p7_colon'},comp:[{n:'François Mussard',m:'p1a_chasseur'},{n:'le pisteur',m:'milicien'}],
   obj:'Suivre les traces que lit le pisteur : la piste refroidit si l’on traîne',b0:1,b1:3,chas:0,faux:6,
   route:[[55.470,-21.240],[55.500,-21.215],[55.530,-21.190],[55.556,-21.172]],
   intro:'Vous vous êtes engagé dans le détachement pour la solde et la prime. Devant, François Mussard, qui connaît chaque sentier des cirques ; à côté, le pisteur, qui lit la forêt ; derrière, les chiens. Quelque part au-dessus, la bande de Laverdure, « roi de tous les marrons ».',
   finT:'',
   v:'Archive : les détachements sont organisés par le Conseil supérieur à partir de 1729 (solde, primes à la prise). Mussard commande des détachements dès les années 1740 ; en 1752, il tue Laverdure et Sarlave au Bras de la Plaine. Le jeune engagé et ses choix sont du jeu.'}]}});
try{VIES406.push('traque1752M','traque1752C')}catch(e){}
// ---------- le côté du détachement : traces, piste, bande, contact ----------
const TRACES422=['Une empreinte de pied nu dans la boue, encore nette : ils sont passés ce matin.','Des cendres froides sous une roche, recouvertes de terre : un feu caché.','Une feuille de vacoa coupée au couteau, la sève encore humide.','Des fougères couchées vers le haut : on a monté par ici en courant.','Un brin de toile accroché à une ronce.','Des os de cabri rongés, jetés dans la ravine.','Le pisteur sent l’air : de la fumée, plus haut.','Une branche cassée à hauteur d’homme, pour marquer le chemin des siens.'];
function trace422Init(I){const N=I.N,T={traces:[],found:0,piste:100,fin:0,t0:performance.now(),dir:0,band:{i:Math.floor(N*.2),f:[]},chiens:[]};
 const nT=TRACES422.length;for(let k=0;k<nT;k++){const i=Math.floor((.08+.84*(k+.5)/nT)*(N-1)),p=I.P[i],q=I.P[Math.min(N-1,i+1)];const dx=q[0]-p[0],dz=q[1]-p[1],L=Math.hypot(dx,dz)||1,sg=k%2?1:-1,x=p[0]-dz/L*2.4*sg,z=p[1]+dx/L*2.4*sg;
  const g=new THREE.Group();const cend=new THREE.Mesh(new THREE.CircleGeometry(.55,9),new THREE.MeshLambertMaterial({color:0x3a3028}));cend.rotation.x=-Math.PI/2;g.add(cend);
  const br=new THREE.Mesh(new THREE.CylinderGeometry(.04,.06,1.1,5),new THREE.MeshLambertMaterial({color:0x6a4a2a}));br.rotation.z=1.2;br.position.y=.15;g.add(br);
  g.position.set(x,I.hAt(x,z)+.03,z);I.S3.add(g);T.traces.push({x,z,g,ok:0,txt:TRACES422[k]})}
 [['Laverdure','jeune_pagne'],['Sarlave','femme_sagaie'],['Sarcemate','p1a_chasseur']].forEach(([n,m],j)=>{const o={d:{n,m},x:0,z:0,ang:0,root:null,mx:null,clip:'',dec:j*1.6};p3Charge(m);
  const at=()=>{if(!INC||INC!==I)return;if(!P3.buf[m]){if(P3.ok[m]===0)return;setTimeout(at,300);return}p3Instance(m).then(X=>{if(!INC||INC!==I)return;o.root=X.g.scene;o.anim=X.g.animations;o.mx=X.mx;I.S3.add(o.root);incClip287(o,'course')}).catch(()=>{})};setTimeout(at,40);T.band.f.push(o)});
 for(let c=0;c<2;c++){try{const d=chien121();d.scale.setScalar(.9);I.S3.add(d);T.chiens.push({d,x:I.h.x,z:I.h.z})}catch(e){}}
 I.T422=T;incMsg287('Le pisteur : « Regardez au sol, des deux côtés du sentier. Chaque trace nous rapproche. »')}
function fin422(I,titre,txt,v){const T=I.T422;if(T.fin)return;T.fin=1;I.fini=1;I.pause=1;incNarre287(titre,txt,v,()=>{const F=I.F||I.ret;incFermer287();try{F&&F()}catch(e){}})}
function contact422(I){const T=I.T422;if(T.fin)return;T.fin=1;I.pause=1;const d=document.createElement('div');d.id='ct422';
 d.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(520px,calc(100% - 32px));background:rgba(24,19,13,.96);color:#f0e6d0;border:1px solid #8a7a50;border-radius:8px;padding:18px 20px;font:15px Georgia,serif;line-height:1.5;z-index:5';
 d.innerHTML='<h3 style="margin:0 0 8px">Au bord de l’îlette</h3><p style="margin:0 0 12px">Les chiens les ont rejoints. Laverdure s’est retourné, la sagaie basse, Sarlave derrière lui. Mussard épaule. Le pisteur vous regarde : votre fusil est chargé.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="bt" id="ct422a">Faire feu</button><button class="bt sec" id="ct422b">Baisser le fusil</button></div>';
 I.el.appendChild(d);const go=(t,x,v)=>{d.remove();T.fin=0;fin422(I,t,x,v)};
 d.querySelector('#ct422a').onclick=()=>go('Le rapport','Les coups partent. Au retour, le détachement rendra compte au greffe : la prime se paie à la prise, et l’on y porte la preuve des morts. Le nom de Laverdure entre dans les archives par ce rapport.','Archive : en 1752, Laverdure et Sarlave sont tués par le détachement de Mussard. Le rapport de Mussard de 1753 mentionne des marrons tués dont les mains gauches sont tranchées et portées au greffe. Ce que l’on sait des camps, on le sait surtout par ceux qui les traquaient.');
 d.querySelector('#ct422b').onclick=()=>go('Le fusil baissé','Vous baissez le fusil. Mussard tire seul et manque ; la bande plonge dans les fougères et disparaît vers les remparts. Au retour, personne ne vous paiera de prime, et Mussard ne vous reprendra plus.','Le jeu invente ce geste et cette fuite. Dans les archives, Laverdure et Sarlave meurent en 1752, au Bras de la Plaine.')}
{const b0=incBoucle287;incBoucle287=function(){const I=INC;const r=b0.apply(this,arguments);try{if(!I||INC!==I||!I.C||!I.C.traque422)return r;if(!I.T422)trace422Init(I);const T=I.T422;if(T.fin)return r;
  const now=performance.now(),dt=Math.min(.05,(now-(T.last||now))/1000);T.last=now;if(I.pause)return r;const h=I.h,N=I.N;
  // les traces
  T.traces.forEach(t=>{if(t.ok)return;if(Math.hypot(h.x-t.x,h.z-t.z)<3.6){t.ok=1;T.found++;T.piste=Math.min(100,T.piste+40);t.g.children[0].material=new THREE.MeshLambertMaterial({color:0x8a7a50});incMsg287('Le pisteur : « '+t.txt+' »')}});
  // la piste refroidit
  T.piste=Math.max(0,T.piste-dt*1.7);if(T.piste<35&&now-(T.dir||0)>14000){T.dir=now;const nx=T.traces.find(t=>!t.ok);if(nx){const a=Math.atan2(-(nx.x-h.x),-(nx.z-h.z))-I.yaw,s=Math.sin(a),c=Math.cos(a);incMsg287('Le pisteur : « La piste refroidit. Par là, '+(c>.7?'tout droit':s>0?'sur la gauche':'sur la droite')+'. »')}}
  if(T.piste<=0)return fin422(I,'La piste perdue','Les traces s’effacent sous la pluie fine des Hauts. Mussard jure : la bande s’est fondue dans les remparts. Le détachement redescend sans prise.','Archive : beaucoup de sorties revenaient sans rien ; les rapports le disent. En 1752 pourtant, Mussard rattrape Laverdure et Sarlave.'),r;
  // la bande, devant : elle monte, et fuit plus vite quand les chiens approchent
  const B=T.band,lead=B.f[0],dB=lead?Math.hypot(h.x-lead.x,h.z-lead.z):99,v=dB<16?2.2:.75+T.found*.02;B.i=Math.min(N-3,B.i+dt*v*(T.piste>20?.8:1.25));
  B.f.forEach((o,j)=>{const fi=Math.max(0,B.i-o.dec),i=Math.floor(fi),p=I.P[i],q=I.P[Math.min(N-1,i+1)],u=fi-i;o.x=p[0]+(q[0]-p[0])*u+(j-1)*.7;o.z=p[1]+(q[1]-p[1])*u;o.ang=Math.atan2(q[0]-p[0],q[1]-p[1]);
   if(o.root){o.root.position.set(o.x,I.hAt(o.x,o.z),o.z);o.root.rotation.y=o.ang;if(o.mx)o.mx.update(dt)}incClip287(o,B.i>=N-3.2?'repos_debout':'course')});
  if(dB<20&&!T.vu){T.vu=1;incMsg287('Les chiens hurlent : ils les ont vus, là-haut ! Courez (Maj).')}
  // les chiens : devant le chasseur, le nez au sol
  T.chiens.forEach((c,j)=>{const tx=h.x+Math.sin(I.yaw+Math.PI)*(3+j*1.5)*-1,tz=h.z+Math.cos(I.yaw+Math.PI)*(3+j*1.5)*-1;c.x+=(tx-c.x)*Math.min(1,dt*2.5);c.z+=(tz-c.z)*Math.min(1,dt*2.5);c.d.position.set(c.x,I.hAt(c.x,c.z),c.z);c.d.rotation.y=I.yaw+Math.PI/2});
  if(dB<6.5)contact422(I)}catch(e){}return r}}
// le bandeau : la chaleur de la piste et les traces relevées
{const h0=incHud287;incHud287=function(){const r=h0.apply(this,arguments);try{const I=INC;if(I&&I.T422){const d=$('incH');if(d){const p=Math.round(I.T422.piste),n=10,b='█'.repeat(Math.round(p/10))+'░'.repeat(n-Math.round(p/10));d.innerHTML+='<br><span style="font-family:monospace">Piste '+b+' '+p+' %</span> · traces '+I.T422.found+'/'+I.T422.traces.length}}}catch(e){}return r}}
// la mini-carte : la prochaine trace, et la bande quand on l'a vue
{const c0=incCarteMaj287;incCarteMaj287=function(){const r=c0.apply(this,arguments);try{const I=INC,m=I&&I.minimap,T=I&&I.T422;if(!m||!T)return r;const g=m.g,W=g.canvas.width,H=g.canvas.height,z=I.zoom342||1;
  const pxy=(x,zz)=>[m.ox+(I.o0[0]+x/I.sc-m.ax)*m.k,m.oz+(I.o0[1]+zz/I.sc-m.az)*m.k];const [hx,hy]=pxy(I.h.x,I.h.z);let sx=0,sy=0,sw=W,sh=H;if(z>1){sw=W/z;sh=H/z;sx=Math.max(0,Math.min(W-sw,hx-sw/2));sy=Math.max(0,Math.min(H-sh,hy-sh/2))}
  const pt=(x,zz,col,rr)=>{const [a,b]=pxy(x,zz);g.fillStyle=col;g.beginPath();g.arc((a-sx)*W/sw,(b-sy)*H/sh,rr,0,7);g.fill()};
  const nx=T.traces.find(t=>!t.ok);if(nx)pt(nx.x,nx.z,'#e8be5a',W/70);if(T.vu&&T.band.f[0])pt(T.band.f[0].x,T.band.f[0].z,'#d04030',W/60)}catch(e){}return r}}
try{Object.assign(window.TR363=window.TR363||{},{'La traque de 1752 — devant les chiens':'The 1752 hunt — ahead of the dogs','La traque de 1752 — avec le détachement':'The 1752 hunt — with the detachment',
 'Le détachement monte':'The detachment climbs','Sur la piste de Laverdure':'On Laverdure’s trail','Faire feu':'Fire','Baisser le fusil':'Lower the musket','Au bord de l’îlette':'At the edge of the îlette','La piste perdue':'The trail lost','Le rapport':'The report','Le fusil baissé':'The lowered musket'})}catch(e){}
