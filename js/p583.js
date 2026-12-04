// ===== p583 : en incarnation, ce qu'on fait se voit, on ne reste plus coincé sans savoir pourquoi, et l'image remplit l'écran =====
// · « Quand je pêche les camarons, il ne se passe rien » : la pêche (et boire, cueillir, ramasser du bois, se reposer) durait 4 s avec
//   pour seul signe une ligne dans le coin. Maintenant le héros fait le geste (accroupi les mains sous les galets…), et une barre au
//   centre montre l'ouvrage qui avance ; bouger l'interrompt.
// · « Je suis bloqué parfois, je ne comprends pas pourquoi » : quand on appuie pour marcher et que le héros ne bouge pas, on dit
//   pourquoi (pente trop raide, rocher, eau profonde, ou quelqu'un à écouter) ; au bout de 3 s, il se dégage vers le sentier.
// · L'image ne couvrait parfois que la moitié de l'écran (fenêtre redimensionnée après l'ouverture) : elle suit la taille de la fenêtre.
const GESTE583=t=>/camaron|galet|racine|plante|cueill|songe|herbe/i.test(t)?'cueillir_sol':/bois|branche|bâton/i.test(t)?'bois':/boi|eau|calebasse/i.test(t)?'eau':/repos|dorm|assi/i.test(t)?'assis':/feu|cui/i.test(t)?'cuisine':'cueillir';
{const o0=occ290;occ290=function(I,t,dur,fin){const r=o0.apply(this,arguments);try{if(I&&I.st&&I.st.occ){I.st.occ.clip=GESTE583(t);I.st.occ.t0=performance.now();I.st.occ.dur=dur*1000;I.st.occ.x=I.h.x;I.st.occ.z=I.h.z}}catch(e){}return r}}
{const c0=incClip287;incClip287=function(h,c){try{const I=INC;if(I&&h===I.h&&I.st&&I.st.occ&&I.st.occ.clip&&!/course|marche|grimper/.test(c))c=I.st.occ.clip}catch(e){}return c0.call(this,h,c)}}
{const b0=incBoucle287;incBoucle287=function(){const I=typeof INC!=='undefined'?INC:null;const r=b0.apply(this,arguments);try{if(!I||INC!==I||!I.h)return r;const now=performance.now(),h=I.h;
  // l'ouvrage en cours : la barre au centre ; s'éloigner l'interrompt
  const o=I.st&&I.st.occ;let bar=document.getElementById('occ583');
  if(o&&o.t0){if(Math.hypot(h.x-o.x,h.z-o.z)>.8){I.st.occ=null;try{hud290()}catch(e){}incMsg287('Vous laissez l’ouvrage en cours.');if(bar)bar.remove()}
   else{if(!bar&&I.el){bar=document.createElement('div');bar.id='occ583';bar.style.cssText='position:absolute;left:50%;top:58%;transform:translateX(-50%);background:#1d1812dd;border:1px solid #c89a4a;border-radius:10px;padding:8px 14px;color:#f2ead6;font:15px Georgia,serif;z-index:12;text-align:center;min-width:240px;pointer-events:none';I.el.appendChild(bar)}
    if(bar){const k=Math.min(1,(now-o.t0)/(o.dur||4000));bar.innerHTML=o.t+'…<div style="height:6px;background:#3a3024;border-radius:3px;margin-top:6px"><div style="height:6px;width:'+Math.round(k*100)+'%;background:#e8be5a;border-radius:3px"></div></div>'}}}
  else if(bar)bar.remove();
  // coincé : on appuie pour marcher et rien ne bouge
  const k=I.keys||{},veut=k.z||k.w||k.s||k.q||k.a||k.d||k.ArrowUp||k.ArrowDown||k.ArrowLeft||k.ArrowRight;
  if(I.pause||!veut||(I.st&&I.st.occ)){I.bl583=null}else{const B=I.bl583;if(!B||Math.hypot(h.x-B.x,h.z-B.z)>.25)I.bl583={x:h.x,z:h.z,t:now,dit:0};
   else{const d=now-B.t;if(d>1200&&!B.dit){B.dit=1;const p=I.proche?I.proche(h.x,h.z):[0,0],surP=p[1]<2.5;
     const S=I.sc581,att=S&&S.pnj.find(x=>x.ecoute&&!S.ok[x.n]&&I.cp>x.f);
     incMsg287(att?att.n+' vous attend : allez l’écouter (✦) avant de continuer.':(I.endu!=null&&I.endu<=2)?'À bout de souffle : reposez-vous un moment.':surP?'Quelque chose barre le passage : contournez, ou sautez (Espace).':'Trop raide par ici : revenez sur le sentier (la flèche en haut), ou grimpez avec G.')}
    if(d>3200&&!B.deg&&I.P&&I.proche){B.deg=1;const [bi]=I.proche(h.x,h.z),q=I.P[Math.min(I.N-1,bi+2)];if(q){h.x=q[0];h.z=q[1];incMsg287('Vous retrouvez le sentier.')}}}}
 }catch(e){}return r}}
// l'image suit la taille de la fenêtre
addEventListener('resize',()=>{try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.R||!I.el)return;const W=I.el.clientWidth||innerWidth,H=I.el.clientHeight||innerHeight;I.R.setSize(W,H);if(I.cam){I.cam.aspect=W/H;I.cam.updateProjectionMatrix()}}catch(e){}});
// Andrianaivo : la première personne à écouter se tient tout près du départ, pour qu'on la voie tout de suite
try{const D=SC581['epc327_roiElu_0'];D.pnj[0].f=.08;D.pnj[1].f=.5;D.groupes[0].f=.3;D.quete.f=.36}catch(e){}
