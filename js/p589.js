// ===== p589 : les fanjans autour du camp =====
// La fiche « Autour du camp, les fanjans » (p225) le disait, la vue du camp ne le montrait pas. Maintenant, en cercle autour du camp,
// des fanjans : le mâle au tronc net et droit (Cyathea borbonica), la femelle plus large (C. excelsa, C. glauca).
// ✅ Les fanjans (fougères arborescentes) des forêts humides des Hauts ; 🗣 l'usage de les garder autour des camps.
function fanjan589(male){const g=new THREE.Group(),h=male?3.4+Math.random()*1.4:2.4+Math.random()*1.2;
 const t=new THREE.Mesh(new THREE.CylinderGeometry(male?.13:.2,male?.17:.26,h,7),new THREE.MeshLambertMaterial({color:male?0x4a3a2a:0x5a4430}));t.position.y=h/2;g.add(t);
 const mf=new THREE.MeshLambertMaterial({color:male?0x3f7a2f:0x4f8a35,side:THREE.DoubleSide}),n=male?11:14;
 for(let i=0;i<n;i++){const f=new THREE.Mesh(new THREE.PlaneGeometry(.55,male?2.2:2.6,1,4),mf);const P=f.geometry.attributes.position;for(let k=0;k<P.count;k++){const y=P.getY(k);P.setZ(k,-Math.pow((y+1.1)/2.2,2)*.9)}f.geometry.computeVertexNormals();
  const a=i/n*Math.PI*2;const pv=new THREE.Group();pv.position.y=h;pv.rotation.y=a;f.position.set(0,0,(male?1.1:1.3));f.rotation.x=-Math.PI/2+.35;pv.add(f);g.add(pv)}
 return g}
{const v0=vpCamp152;vpCamp152=function(V){const r=v0.apply(this,arguments);try{const sc=V&&V.sc;if(!sc||sc.userData.fanjan589)return r;sc.userData.fanjan589=1;
  const cx=0,cz=-30,hy=typeof V.h==='function'?V.h:(()=>0);for(let i=0;i<12;i++){const a=i/12*Math.PI*2+Math.random()*.3,d=11+Math.random()*4,x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d;const f=fanjan589(i%3!==2);f.position.set(x,hy(x,z),z);f.rotation.y=Math.random()*6;f.scale.setScalar(.9+Math.random()*.3);sc.add(f)}}catch(e){console.warn('p589',e)}return r}}
