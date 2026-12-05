// ===== p588 : les rues ont leur revêtement d'époque (Saint-Denis, Saint-Paul, Saint-Pierre) =====
// « Saint-Denis 1963 ?? du sable jaune en plus ! » : le chemin des incarnations était partout de la terre ocre, même en ville en 1963.
// Maintenant, en ville, selon l'année :
//  · avant 1767 : terre battue ;
//  · 1767-1850 : à Saint-Denis, rues pavées de basalte (l'ordonnateur Crémont fait paver la route de La Possession, le « chemin
//    des Anglais », et les principales rues de Saint-Denis) ; ailleurs, terre ;
//  · 1850-1950 : l'empierrement (macadam) gris-beige de la route royale et des rues ;
//  · après 1950 : le goudron sombre (premiers essais à Saint-Denis entre les deux guerres, généralisé après la départementalisation),
//    les radiers et rampes en dalles de béton.
// ✅ Chemin Crémont / des Anglais pavé de basalte (1767-1775, monument historique) ; route royale empierrée au milieu du XIXᵉ siècle ;
// asphalte à Saint-Denis dès les années 1920-1930, puis partout après 1946. 🎮 Les teintes, et la largeur de rue.
const VILLES588=[[55.4505,-20.8790,2.2],[55.2700,-21.0090,1.6],[55.4780,-21.3400,1.6]]; // lon, lat, rayon (km)
function rev588(an,sd){if(an>=1950)return [.24,.24,.25,.06];if(an>=1850)return [.55,.52,.46,.1];if(an>=1767&&sd)return [.30,.30,.31,.16];return null}
{const b0=incBoucle287;incBoucle287=function(){const I=typeof INC!=='undefined'?INC:null;try{if(I&&I.S3&&I.P&&I.dPiste&&(I.rev588=(I.rev588||0)+1)&&[3,90,300].includes(I.rev588)){
  const an=annee532(I.C)||0;if(an<1767)return b0.apply(this,arguments);
  // la route passe-t-elle en ville ?
  const r=(I.C&&I.C.route)||[];let ville=-1;r.forEach(([lo,la])=>VILLES588.forEach(([vl,va,rk],i)=>{if(Math.hypot((lo-vl)*104,(la-va)*111)<rk)ville=i}));if(ville<0)return b0.apply(this,arguments);
  const col=rev588(an,ville===0);if(!col)return b0.apply(this,arguments);
  let T=null,n=0;I.S3.traverse(o=>{if(o.isMesh&&o.geometry&&o.geometry.attributes.color&&o.geometry.attributes.position.count>n){n=o.geometry.attributes.position.count;T=o}});if(!T)return b0.apply(this,arguments);
  /* v595 : la chaussée (ruban de p361) porte le revêtement ; le sol de la grille (mailles de 2,6 m), lui, devient un bas-côté de terre poussiéreuse — avant, il prenait la couleur du goudron et dessinait des pointes grises en dents de scie hors de la rue */const vg=an>=1950?[.34,.32,.27]:an>=1850?[.44,.39,.31]:[.40,.34,.27];const P=T.geometry.attributes.position,C=T.geometry.attributes.color,v=new THREE.Vector3();T.updateMatrixWorld(true);
  for(let i=0;i<P.count;i++){v.set(P.getX(i),P.getY(i),P.getZ(i)).applyMatrix4(T.matrixWorld);const d=I.dPiste(v.x,v.z),r0=C.getX(i),g0=C.getY(i),b0_=C.getZ(i),ocre=g0>0&&b0_>0&&Math.abs(r0/g0-1.243)<.06&&Math.abs(g0/b0_-1.423)<.08;if(d<2.6||ocre){const k=ocre||d<1.7?1:(2.6-d)/.9,bruit=(Math.random()-.5)*col[3];
    C.setXYZ(i,C.getX(i)*(1-k)+(vg[0]+bruit)*k,C.getY(i)*(1-k)+(vg[1]+bruit)*k,C.getZ(i)*(1-k)+(vg[2]+bruit)*k)}}
  C.needsUpdate=true;
  // les sols de terre posés à part (cours, sentes des villages) : même revêtement, s'ils sont plats et ocre
  const B=new THREE.Box3(),hsl={};I.S3.traverse(o=>{if(!o.isMesh||o===T||!o.material||!o.material.color||o.isSkinnedMesh)return;o.material.color.getHSL(hsl);if(hsl.h<.04||hsl.h>.13||hsl.s<.25||hsl.l<.2||hsl.l>.7)return;B.setFromObject(o);if(B.max.y-B.min.y>.35)return;o.material=o.material.clone();o.material.color.setRGB(col[0],col[1],col[2]);if(o.material.map)o.material.map=null;o.material.needsUpdate=true});
  // les cours et les rues posées en dalles texturées (sable) : même revêtement — béton clair après 1950
  {const cour=an>=1950?[.62,.62,.6]:col;I.S3.traverse(o=>{if(!o.isMesh||o.userData.rev588||!o.geometry||o.geometry.type!=='PlaneGeometry'||!o.material||!o.material.map||o.isSkinnedMesh)return;const n=new THREE.Vector3(0,0,1).applyQuaternion(o.getWorldQuaternion(new THREE.Quaternion()));if(Math.abs(n.y)<.85)return;
   const im=o.material.map.image;if(!im||!im.width)return;try{const c=document.createElement('canvas');c.width=c.height=8;const g=c.getContext('2d');g.drawImage(im,0,0,8,8);const d=g.getImageData(0,0,8,8).data;let r=0,gg=0,b=0;for(let i=0;i<d.length;i+=4){r+=d[i];gg+=d[i+1];b+=d[i+2]}if(!(r>gg*1.08&&gg>b*1.08))return}catch(e){return}
   o.userData.rev588=1;o.material=o.material.clone();o.material.map=null;o.material.color.setRGB(cour[0],cour[1],cour[2]);o.material.needsUpdate=true})}
  // le ruban des chemins (maillage ocre texturé posé sur le sol, p. ex. couleur 9a8670)
  {const hs={};I.S3.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||o.userData.rib588||!o.material||!o.material.color||o.geometry.type!=='BufferGeometry')return;o.material.color.getHSL(hs);if(hs.h<.04||hs.h>.14||hs.s<.1||hs.l<.3||hs.l>.7)return;
   o.userData.rib588=1;o.material=o.material.clone();if(an>=1850){o.material.map=null;o.material.color.setRGB(col[0]*1.15,col[1]*1.15,col[2]*1.15)}else o.material.color.setRGB(col[0]*1.6,col[1]*1.6,col[2]*1.6);o.material.needsUpdate=true})}
  I.revT588=an>=1950?'goudron':an>=1850?'empierrement':'pavés de basalte'}}catch(e){console.warn('p588',e)}return b0.apply(this,arguments)}}
