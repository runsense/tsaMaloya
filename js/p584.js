// ===== p584 : la maison de maître (p532) se parcourt : on marche SUR la varangue et le perron, on ne traverse plus les murs =====
// Avant : le personnage restait au niveau du terrain, enfoncé dans le soubassement de basalte (on ne voyait que son chapeau), et passait
// à travers les murs du corps de logis. Maintenant le sol des galeries et le perron portent le personnage, la caméra et les compagnons ;
// les murs arrêtent (on longe la galerie, comme sur une vraie varangue).
{const m0=maison532;maison532=function(t,o){const g=m0.apply(this,arguments);try{const W=t==='villele'?14:12;g.userData.maison584={W,D:7,G:2.4,SB:.9}}catch(e){}return g}}
function local584(M,x,z){const dx=x-M.position.x,dz=z-M.position.z,a=-M.rotation.y,c=Math.cos(a),s=Math.sin(a);return [dx*c+dz*s,-dx*s+dz*c]}
function sol584(I,x,z){let y=-1e9;for(const M of I.mais584||[]){const d=M.userData.maison584,[lx,lz]=local584(M,x,z),ex=d.W/2+.6,ez=d.D/2+d.G+.6;
  if(Math.abs(lx)<=ex&&Math.abs(lz)<=ez)y=Math.max(y,M.position.y+d.SB);
  else if(Math.abs(lx)<=1.6&&lz>ez&&lz<ez+1.8)y=Math.max(y,M.position.y+d.SB*(1-(lz-ez)/1.8))}return y}
{const b0=incBoucle287;incBoucle287=function(){const I=typeof INC!=='undefined'?INC:null;try{if(I&&I.S3&&!I.h584){const L=[];I.S3.children.forEach(o=>{if(o.userData&&o.userData.maison584)L.push(o)});
  if(L.length||(I.t584=(I.t584||0)+1)>120){I.h584=1;I.mais584=L;if(L.length){const h0=I.hAt;I.hAt=(x,z)=>Math.max(h0(x,z),sol584(I,x,z))}}}}catch(e){}return b0.apply(this,arguments)}}
{const k0=incBloque287;incBloque287=function(x,z){const I=typeof INC!=='undefined'?INC:null;try{if(I&&I.mais584)for(const M of I.mais584){const d=M.userData.maison584,[lx,lz]=local584(M,x,z);if(Math.abs(lx)<d.W/2+.25&&Math.abs(lz)<d.D/2+.25)return true}}catch(e){}return k0.apply(this,arguments)}}
