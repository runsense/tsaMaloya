// ===== p681 : en incarnation, quand on prend la main sur un autre que le chef, le groupe reste avec le chef (13/12) =====
// Remarque de l'auteur (détachement Mussard) : « au changement, tous s'arrêtent et suivent le milicien » — « c'est pas Mussard le
// milicien, il peut demander mais les autres doivent pas le suivre !! peut avoir une tâche ».
// Cause : Tab (change302) échange le héros et le premier compagnon ; ceux qui suivaient le héros (mode « suit » de p428/p567)
// suivaient alors la trace du nouveau joueur, quel qu'il soit.
// Désormais : le chef est le personnage du chapitre (le premier héros). Quand on joue un autre que lui,
//  · le chef vaque à sa tâche (relever les traces s'il en a le geste, sinon le guet), là où il est ;
//  · ceux qui le suivaient restent autour de lui (mode « chef681 ») ; une fois à leur place, chacun fait la tâche de son rôle
//    (garde, guet, bois…) ; si le chef se déplace, ils le rejoignent ;
//  · le joueur peut toujours demander à quelqu'un de le suivre (touche O, « Me suivre ») ;
//  · revenir au chef (Tab) : tout le groupe le suit de nouveau.
// (p287 : la trace du joueur ne mène plus que ceux qui le suivent ; ceux qui sont à une tâche ne sont plus tirés vers elle chaque
//  image — ce qui faisait aussi alterner leur geste entre « marche » et la tâche.)
function tacheChef681(I,o){for(const t of['chasse_traque','guetteur','colon_inspecte','repos_debout'])if(clipOK428(o,t))return t;return 'repos_debout'}
function placeChef681(I,c,s){s.mode='tache';s.x=s.tx=c.x;s.z=s.tz=c.z;try{choix428(I,c,tacheChef681(I,c))}catch(e){}s.x=s.tx=c.x;s.z=s.tz=c.z;s.fin=performance.now()+120000}
function bascule681(I){const chef=I.chef681;if(!chef)return;
 if(I.h===chef){I.cps.forEach(o=>{if(o.t428&&o.t428.mode==='chef681'){o.t428.mode='suit';o.k681=0}})}
 else{I.cps.forEach((o,i)=>{const s=etat428(I,o,i);if(o===chef){placeChef681(I,o,s);return}if(s.mode==='suit'){s.mode='chef681';s.x=s.tx=o.x;s.z=s.tz=o.z;o.k681=0}});
  setTimeout(()=>{try{if(INC===I&&I.h!==chef)incMsg287('Le détachement reste avec '+((chef.d&&chef.d.n)||'le chef')+'. O : demander à quelqu’un de vous suivre.')}catch(e){}},2200)}}
{const b0=incBoucle287;incBoucle287=function(){const I=INC;const r=b0.apply(this,arguments);try{
  if(!I||INC!==I||!I.h||!I.cps||I.duel||typeof libre428!=='function'||!libre428(I))return r;
  if(I.chef681===undefined)I.chef681=I.cps.length?I.h:null;const chef=I.chef681;if(!chef)return r;
  if(I.hPrev681!==I.h){const prem=I.hPrev681===undefined;I.hPrev681=I.h;if(!prem)bascule681(I)}
  if(I.h===chef)return r;const now=performance.now(),dt=Math.min(.1,(now-(I.t681||now))/1000);I.t681=now;
  const F=I.cps.filter(o=>o!==chef&&o.t428&&o.t428.mode==='chef681'),n=F.length,ca=chef.ang||0;
  F.forEach((o,k)=>{const s=o.t428,a=ca+Math.PI+(k-(n-1)/2)*.75,rr=1.7+.35*(k%2),tx=chef.x+Math.sin(a)*rr,tz=chef.z+Math.cos(a)*rr,dx=tx-o.x,dz=tz-o.z,d=Math.hypot(dx,dz);let clip;
   if(d>.25){const run=d>4,v=(run?3.2:1.3)*dt,st=Math.min(v,d);let nx=o.x+dx/d*st,nz=o.z+dz/d*st;try{if(incBloque287(nx,nz)){nx=o.x;nz=o.z}}catch(e){}o.x=nx;o.z=nz;o.ang=Math.atan2(dx,dz);clip=run?'course':'marche';o.k681=0}
   else{o.k681=(o.k681||0)+dt;if(!o.t681){const L=role428(o.d&&o.d.m).filter(c=>clipOK428(o,c));o.t681=L[Math.floor(Math.random()*L.length)]||'repos_debout'}
    clip=o.k681>2.5?o.t681:'repos_debout';if(o.k681<2.5)o.ang=Math.atan2(chef.x-o.x,chef.z-o.z)}
   s.x=s.tx=o.x;s.z=s.tz=o.z;s.tache=clip===o.t681?o.t681:s.tache;if(o.clip!==clip)incClip287(o,clip);
   if(o.root){o.root.position.set(o.x,I.hAt(o.x,o.z)+(o.yo||0),o.z);o.root.rotation.y=o.ang}})}catch(e){}return r}}
try{Object.assign(window.TR363=window.TR363||{},{'O : demander à quelqu’un de vous suivre.':'O: ask someone to follow you.','Le détachement reste avec François Mussard.':'The detachment stays with François Mussard.'})}catch(e){}
