
// ---------- p429 : sur la carte, personne ne tourne en rond ----------
// Les habitants (p29), les ouvriers des chantiers (p131), les colons sous l'arbre (p137) et les colons du camp (p159)
// suivaient des cercles ou erraient au hasard. Chacun a maintenant un poste, une tâche selon son rôle et son tempérament,
// et ne marche que pour aller d'un ouvrage à un autre, en ligne droite.
const P429={L:{}};
function clips429(cle){const f=MF.L[cle];return f&&f.o&&f.o.userData&&f.o.userData.anim?f.o.userData.anim.map(a=>a.name):null}
function role429(n){if(typeof role428==='function')return role428(n);return ['repos_debout','assis']}
function tache429(s,cle,L){const C=clips429(cle);if(!C){s.fin=performance.now()+800;return 'repos_debout'}// modèle pas encore chargé : on attend sans geste
 const ok=L.filter(c=>C.includes(c));return ok.length?ok[Math.floor(Math.random()*ok.length)]:(C.includes('repos_debout')?'repos_debout':'marche')}
function duree429(s){return 1000*(s.tp==='actif'?18+Math.random()*22:s.tp==='paisible'?50+Math.random()*60:28+Math.random()*30)}
function solOk429(x,z){return typeof solOk29!=='function'||solOk29(x,z)}
function cheminOk429(a,b,c,d){return typeof cheminOk29!=='function'||cheminOk29(a,b,c,d)}
function nuit429(){try{const p=jourPh();return p<.2||p>.86}catch(e){return false}}
// avance vers la cible ; rend le clip et l'orientation
function avance429(s,dt,v){const dx=s.tx-s.x,dz=s.tz-s.z,d=Math.hypot(dx,dz);if(d<.02)return false;const st=Math.min(d,v*dt);s.x+=dx/d*st;s.z+=dz/d*st;s.ry=Math.atan2(dx,dz);return true}
{const mp=mfPoser;mfPoser=function(cle,n,x,y,z,ry,clip){try{if(typeof cle!=='string')return mp.apply(this,arguments);
 const now=performance.now();let s=P429.L[cle];const pause=!!window.PAUSEJ;
 // --- habitants du lieu (p29) : poste près d'une maison, tâche du rôle, changement rare et en ligne droite
 if(/^L\d+_\d+$/.test(cle)){
  if(!s||s.n!==n){const g=(typeof LG!=='undefined'&&LG.L||[]).find(q=>q.cle===cle);s=P429.L[cle]={n,x,z,hx:x,hz:z,tx:x,tz:z,ry:ry||0,tp:['actif','paisible','curieux'][Math.floor(Math.random()*3)],pts:g&&g.pts||[[x,z]],clip:'repos_debout',fin:0,t:now}}
  const dt=pause?0:Math.min(.1,(now-s.t)/1000);s.t=now;
  if(now>s.fin){const nu=nuit429();let X=s.hx,Z=s.hz;
   if(!nu){const b=s.pts[Math.floor(Math.random()*s.pts.length)];for(let k=0;k<10;k++){const A=b[0]+(Math.random()-.5)*.9,B=b[1]+(Math.random()-.5)*.9;if(solOk429(A,B)&&cheminOk429(s.x,s.z,A,B)){X=A;Z=B;break}}
    // le paisible reste souvent au même endroit et change seulement d'ouvrage
    if(s.tp==='paisible'&&Math.random()<.5){X=s.x;Z=s.z}}
   s.tx=X;s.tz=Z;s.clip=nu?tache429(s,cle,['assis','repos_debout']):tache429(s,cle,role429(n));if(s.fin<now)s.fin=now+duree429(s)}
  const m=avance429(s,dt,.25);
  return mp.call(this,cle,n,s.x,Math.max(0,alt(s.x,s.z))*VX+.02,s.z,s.ry,m?'marche':s.clip)}
 // --- ouvriers d'un chantier (p131) : à leur place, au travail, sans tourner autour
 if(/^ch131_/.test(cle)){if(!s||s.n!==n){s=P429.L[cle]={n,x,z,ry,clip:'',fin:0}}
  if(now>s.fin){s.clip=tache429(s,cle,['bois','pierre','cueillir_sol','paille']);if(s.fin<now)s.fin=now+30000+Math.random()*30000}
  return mp.call(this,cle,n,s.x,y,s.z,s.ry,s.clip)}
 // --- colons sous l'arbre (p137) : arrivés, ils guettent sur place
 if(/^col137_/.test(cle)){if(clip!=='chasse_traque'){delete P429.L[cle];return mp.apply(this,arguments)}
  if(!s||s.n!==n){s=P429.L[cle]={n,x,z,ry,clip:'',fin:0}}
  if(now>s.fin){s.clip=tache429(s,cle,['guetteur','chasse_traque','repos_debout']);if(s.fin<now)s.fin=now+25000}
  return mp.call(this,cle,n,s.x,y,s.z,s.ry,s.clip)}
 // --- colons du camp (p159) : chacun son poste, il en change de temps en temps, en marchant droit
 if(/^cf159_\d+$/.test(cle)){const i=+cle.slice(6),c=(typeof camps==='function'&&camps()[0])||{x,z};
  const post=k=>{const a=k*1.57+.4,r=.2+(k%2)*.1;return [c.x+Math.cos(a)*r,c.z+Math.sin(a)*r]};
  if(!s||s.n!==n){const p=post(i);s=P429.L[cle]={n,x:p[0],z:p[1],tx:p[0],tz:p[1],ry:Math.atan2(c.x-p[0],c.z-p[1]),k:i,tp:'actif',clip:'',fin:0,t:now}}
  const dt=pause?0:Math.min(.1,(now-s.t)/1000);s.t=now;
  if(now>s.fin){if(s.clip&&Math.random()<.4){let k=Math.floor(Math.random()*4);const p=post(k);if(solOk429(p[0],p[1])){s.k=k;s.tx=p[0];s.tz=p[1]}}
   s.clip=nuit429()?tache429(s,cle,['assis','repos_debout']):tache429(s,cle,['colon_inspecte','repos_debout','garde','assis']);if(s.fin<now)s.fin=now+45000+Math.random()*55000}
  const m=avance429(s,dt,.2);if(!m)s.ry=Math.atan2(c.x-s.x,c.z-s.z)+(s.k%2?.6:-.6);
  return mp.call(this,cle,n,s.x,Math.max(0,alt(s.x,s.z))*VX+.01,s.z,s.ry,m?'marche':s.clip)}
}catch(e){}return mp.apply(this,arguments)}}
// les états des figurines retirées sont oubliés avec elles
{const lg=typeof lgLibere==='function'?lgLibere:null;if(lg){lgLibere=function(){Object.keys(P429.L).forEach(k=>{if(/^L\d/.test(k))delete P429.L[k]});return lg.apply(this,arguments)}}}
