// ===== p680 : le chemin du parcours, en pointillés jaunes au sol (13/12) =====
// Demande de l'auteur (incarnation, détachement Mussard) : « chemin du parcours en pointillés jaunes à 36 % au sol ».
// En incarnation, le tracé du chapitre (I.P, la route réelle remise à l'échelle) est posé au sol : un point jaune tous les 1,6 m,
// opacité 0,36, qui épouse le relief. Pas dans les chapitres de pistage (fausses pistes : C.faux>0), où trouver la bonne trace
// est le jeu lui-même. Les points déjà dépassés (6 m derrière le héros) s'effacent.
// (Une première version de p680 corrigeait des allures « collées » : la mesure était faussée par le navigateur de test à 1,5 image/s ;
//  en pas fixes, les fondus de sortie vont bien à zéro en 0,75 s. Elle a été retirée.)
const PT680={op:.36,pas:1.6};
// hauteur exacte du sol affiché : le maillage du terrain est une grille (PlaneGeometry) dont les triangles passent au-dessus de hAt
// entre deux sommets ; on interpole donc sur le bon triangle de la grille (sans quoi les points restaient sous le sol)
function solY680(I){const m=I.S3.children.find(o=>o.isMesh&&o.geometry&&o.geometry.type==='PlaneGeometry'&&o.geometry.attributes.color);if(!m)return(x,z)=>I.hAt(x,z);
 const G=m.geometry,pa=G.attributes.position,P=G.parameters,gx=P.widthSegments,gz=P.heightSegments,g1=gx+1,X0=pa.getX(0),Z0=pa.getZ(0),cx=P.width/gx,cz=P.height/gz;
 return(x,z)=>{const u=(x-X0)/cx,v=(z-Z0)/cz;if(u<0||v<0||u>=gx||v>=gz)return I.hAt(x,z);const i=Math.floor(u),j=Math.floor(v),fx=u-i,fz=v-j;
  const ya=pa.getY(j*g1+i),yb=pa.getY((j+1)*g1+i),yc=pa.getY((j+1)*g1+i+1),yd=pa.getY(j*g1+i+1);
  return fx+fz<=1?ya+(yd-ya)*fx+(yb-ya)*fz:yc+(yb-yc)*(1-fx)+(yd-yc)*(1-fz)}}
function chemin680(I){if(!I||!I.S3||!I.P||I.P.length<2||!I.hAt)return null;if(I.C&&I.C.faux>0)return null;
 const L=[];let rest=0;for(let i=0;i<I.P.length-1;i++){const a=I.P[i],b=I.P[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]);let t=rest;while(t<d){const u=t/d;L.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,i]);t+=PT680.pas}rest=t-d}
 const g=new THREE.CircleGeometry(.13,10).rotateX(-Math.PI/2),m=new THREE.MeshBasicMaterial({color:0xffd23c,transparent:true,opacity:PT680.op,depthWrite:false});
 const im=new THREE.InstancedMesh(g,m,L.length),M=new THREE.Matrix4(),hy=solY680(I);L.forEach((p,k)=>{M.makeTranslation(p[0],Math.max(hy(p[0],p[1]),I.hAt(p[0],p[1]))+.05,p[1]);im.setMatrixAt(k,M)});
 im.instanceMatrix.needsUpdate=true;im.renderOrder=2;im.frustumCulled=false;im.userData.chemin680=1;im.userData.L=L;I.S3.add(im);return im}
(function boucle680(){requestAnimationFrame(boucle680);try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.S3)return;
 if(I.pt680===undefined)I.pt680=chemin680(I);const im=I.pt680;if(!im)return;im.visible=!I.duel;
 const h=I.h;if(!h)return;I.k680=(I.k680||0)+1;if(I.k680%20)return;let best=0,bd=1e9;const L=im.userData.L;for(let j=0;j<L.length;j+=3){const d=Math.hypot(L[j][0]-h.x,L[j][1]-h.z);if(d<bd){bd=d;best=j}}
 const lim=Math.max(0,best-Math.round(6/PT680.pas)),n0=im.userData.n0||0;if(lim>n0){const M=new THREE.Matrix4().makeScale(0,0,0);for(let j=n0;j<lim;j++)im.setMatrixAt(j,M);im.instanceMatrix.needsUpdate=true;im.userData.n0=lim}}catch(e){}})();
