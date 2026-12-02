// ===== p482 : le pétrel bat des ailes, le pigeon rose marche.
// · Pétrel noir de Bourbon (p167) : il planait presque tout le temps, et ses battements, trop faibles, ne se voyaient pas. Il fait
//   maintenant des séries de vrais coups d'ailes (tous les 8-9 s environ), puis plane, les ailes frémissant un peu.
// · Pigeon rose (p111) : le modèle n'a pas d'animation, il glissait sur le sol. Quand il avance, il sautille à petits pas en
//   hochant la tête d'avant en arrière, comme un pigeon ; quand il s'arrête, il picore. =====
try{AIL167.P.oi_petrel={f:6,a:.95,plane:.8,ph:.08}}catch(e){}
(function b482(){requestAnimationFrame(b482);try{if(!VIV108.g||!VIV108.g.visible)return;const s=performance.now()/1000;
 VIV108.b.forEach(b=>{if(b.k!=='pigeonR'||!b.o)return;const o=b.o,c=o.children[0];if(!c)return;
  const x=o.position.x,z=o.position.z,lx=b.lx482==null?x:b.lx482,lz=b.lz482==null?z:b.lz482;b.lx482=x;b.lz482=z;
  const v=Math.hypot(x-lx,z-lz);b.v482=(b.v482||0)*.85+v*.15;const marche=b.v482>.00015;
  const sol=Math.max(0,alt(x,z))*VX;
  if(marche){const k=s*13+b.ph;o.position.y=sol+Math.abs(Math.sin(k))*.006;c.rotation.z=.16*Math.sin(k*2)+.05;c.rotation.x=.05*Math.sin(k)}
  else{o.position.y=sol;c.rotation.x=0}})}catch(e){}})();
// · Rat (p144) : il glissait sur le sol. Il trotte maintenant comme un rat : de petites courses rapides, le corps qui sautille,
//   puis un arrêt pour flairer, et il repart. (✅ À La Réunion ce sont des rats noirs, arrivés avec les navires ; pas de mulot.)
(function r482(){requestAnimationFrame(r482);try{if(typeof NB144==='undefined')return;const s=performance.now()/1000;
 NB144.rat.forEach((w,i)=>{if(!w||!w.parent)return;const u=w.userData,tx=w.position.x,tz=w.position.z;if(u.rx==null){u.rx=tx;u.rz=tz;u.run=0}
  const dx=tx-u.rx,dz=tz-u.rz,d=Math.hypot(dx,dz);if(!u.run&&d>.025+((i*37)%10)*.002)u.run=1;
  if(u.run){const st=Math.min(d,.0045);if(d>1e-5){u.rx+=dx/d*st;u.rz+=dz/d*st;u.ry=Math.atan2(dx,dz)}if(d<.002)u.run=0}
  const sol=Math.max(0,alt(u.rx,u.rz))*VX;w.position.set(u.rx,sol+(u.run?Math.abs(Math.sin(s*34+i))*.0025:0),u.rz);
  if(u.ry!=null)w.rotation.y=u.ry+(u.run?0:Math.sin(s*5+i)*.25);w.rotation.x=u.run?Math.sin(s*34+i)*.08:0})}catch(e){}})();
