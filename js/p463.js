// ===== p463 : plus de saisie en « tapis volant ». Certaines nattes sont posées après la construction du camp (postes, repas,
// soins déplacés hors du feu…) : elles échappaient au drapé de p440 et restaient planes au-dessus d'un sol en pente.
// Pendant les 25 premières secondes du camp, on redrape toutes les nattes sur le relief, et une natte restée sur le foyer
// (à moins de 2,2 m du centre du camp) part au bord. =====
let V463=null;
{const c0=vpCamp152;vpCamp152=function(V){const r=c0.apply(this,arguments);try{V463={V,t0:performance.now()}}catch(e){}return r}}
const estNatte463=o=>{if(!o.isMesh||!o.geometry||o.geometry.type!=='PlaneGeometry')return false;if(o.userData.drape440)return true;try{const m=o.material,map=m&&m.map;return !!(map&&typeof T350!=='undefined'&&map===T350.natte)}catch(e){return false}};
setInterval(()=>{try{const W=V463;if(!W||!W.V||!W.V.sc||performance.now()-W.t0>25000)return;const V=W.V;V.sc.updateMatrixWorld(true);const p=new THREE.Vector3();
 V.sc.traverse(o=>{if(!estNatte463(o))return;
  // une natte sur le foyer : son groupe part au bord, sur une place libre
  o.getWorldPosition(p);if(Math.hypot(p.x-0,p.z+30)<2.2&&!o.userData.bord463){let g=o;while(g.parent&&g.parent!==V.sc)g=g.parent;if(g!==o&&g.parent===V.sc){o.userData.bord463=1;g.position.x+= -2.4;g.position.z+=3.4;g.position.y=V.h(g.position.x,g.position.z);g.updateMatrixWorld(true)}}
  // le drapé : chaque sommet sur le sol
  if(o.geometry.attributes.position.count<20){const pa=o.geometry.parameters||{};o.geometry.dispose();o.geometry=new THREE.PlaneGeometry(pa.width||1.6,pa.height||1.1,16,12);if(!o.userData.rot463){o.userData.rot463=1;o.geometry.rotateX(-Math.PI/2);o.rotation.x=0;o.rotation.z=0}o.material.side=THREE.DoubleSide;o.updateMatrixWorld(true)}
  drape440(o,(x,z)=>V.h(x,z),.035)})}catch(e){}},2000);
