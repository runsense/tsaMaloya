
// ===== p453 : au Devant-derrière, le voisin ne bouche plus la vue =====
// La caméra est derrière son propre joueur ; le voisin du rond (et son siège) se retrouvait entre la caméra et le saisie,
// énorme au premier plan. Tout joueur ou siège trop près de la caméra, ou posé entre elle et le centre du rond, devient
// transparent — on le voit encore, en filigrane.
(function(){const V=new THREE.Vector3(),C=new THREE.Vector3(),P=new THREE.Vector3();
 const fondu=(obj,a)=>{if(!obj)return;obj.traverse(m=>{if(!m.isMesh&&!m.isSkinnedMesh)return;const L=Array.isArray(m.material)?m.material:[m.material];
  if(!m.userData.mat453){m.userData.mat453=L;const cl=L.map(x=>{const c=x.clone();c.transparent=true;c.depthWrite=false;return c});m.userData.cl453=cl}
  const use=a<1?m.userData.cl453:m.userData.mat453;use.forEach(x=>{if(a<1)x.opacity=a});m.material=Array.isArray(m.material)?use:use[0]})};
 setInterval(()=>{try{const T=T427,I=T&&T.I;if(!I||INC!==I||!T.tous||!I.cam)return;const cam=I.cam;cam.getWorldPosition(C);
  const ctr=T.centre||(T.sieges&&T.sieges.length?(()=>{let x=0,z=0;T.sieges.forEach(s=>{x+=s[0];z+=s[1]});return [x/T.sieges.length,z/T.sieges.length]})():null);if(!ctr)return;
  P.set(ctr[0],C.y-.6,ctr[1]);const dir=P.clone().sub(C),L=dir.length();dir.normalize();
  T.tous.forEach((o,i)=>{if(i===T.moi||!o.root)return;o.root.getWorldPosition(V);V.y+=.7;const t=Math.max(0,Math.min(L,V.clone().sub(C).dot(dir))),pr=C.clone().add(dir.clone().multiplyScalar(t)),dd=pr.distanceTo(V),dc=V.distanceTo(C);
   const gene=dc<2.4||(dd<1.2&&t<L-.6);const a=gene?.22:1;if(o.a453!==a){o.a453=a;fondu(o.root,a);if(o.sg440)fondu(o.sg440,a)}})}catch(e){}},150)})();
