// ===== p485 : l'habitation coloniale n'est pas une veillée commune. Avant, dans la vue de l'habitation, les colons venaient
// s'asseoir au feu des cases avec les esclaves, comme pour une fête. ✅ Sur une habitation de Bourbon, le maître vit dans sa maison
// (la varangue, d'où il surveille), les esclaves au « camp » de cases de paille, à part ; le Code noir de 1723 défend aux esclaves
// de s'attrouper, et le soir chacun reste près de sa case. → Les libres (maître, famille, engagés libres) restent maintenant
// devant la maison du maître ; le feu des cases est celui des esclaves seuls. =====
let MAI485=null;
{const c0=vpCamp152;vpCamp152=function(V){MAI485=null;try{const b=V.sc.children.find(o=>o.isMesh&&o.geometry&&o.geometry.type==='BoxGeometry'&&o.geometry.parameters&&o.geometry.parameters.width===7);if(b)MAI485={x:b.position.x,z:b.position.z,n:0,pl:{}}}catch(e){}return c0.apply(this,arguments)}}
{const v0=vpPoste;vpPoste=function(p){const r=v0.apply(this,arguments);try{if(!S||!S.voieC||!p||p.st==='esclave'||!MAI485)return r;
 const x=r&&r.x!=null?r.x:null,z=r&&r.z!=null?r.z:null;if(x!=null&&Math.hypot(x,z+30)>5.5)return r;// loin du feu des cases : on ne touche pas
 // une place devant la maison du maître, tournée vers la cour (la varangue)
 const M=MAI485,dx=0-M.x,dz=-30-M.z,l=Math.hypot(dx,dz)||1,ux=dx/l,uz=dz/l,px=-uz,pz=ux;let k=M.pl[p.id];if(k==null){k=M.pl[p.id]=M.n++}
 const off=((k%5)-2)*1.1,av=3.2+Math.floor(k/5)*.9;return {x:M.x+ux*av+px*off,z:M.z+uz*av+pz*off,vers:[M.x+ux*8,M.z+uz*8],k439:'varangue485',i439:0}}catch(e){}return r}}
