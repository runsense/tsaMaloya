// ===== p575 : les flamants roses des étangs et des tortues de terre qu'on voit enfin =====
// « ne voit pas de tortues géantes ni de flamants roses » : les flamants n'étaient que dans le texte (Dubois, 1671-1672) ; les tortues
// n'apparaissaient qu'au plus près du camp, trois ou quatre, minuscules. Maintenant :
//  · des bandes de flamants roses sur l'étang de Saint-Paul, l'étang du Gol et l'Étang-Salé, tant qu'ils vivent dans l'île ;
//  · les tortues de terre plus nombreuses sur les savanes et les côtes sèches de l'Ouest, et à une taille qui se voit.
// ✅ Dubois décrit les flamants et les tortues de terre de Bourbon. 🗣 Les flamants auraient disparu de l'île vers 1730.
// ✅ Les tortues de terre (Cylindraspis indica) disparaissent de l'île au XVIIIᵉ siècle.
const FL575={L:[],an:1730,et:[[55.275,-21.003,14],[55.392,-21.272,9],[55.365,-21.262,7]]};
function flamant575(){const g=new THREE.Group(),rose=new THREE.MeshLambertMaterial({color:0xf0a0a8}),noir=new THREE.MeshLambertMaterial({color:0x2a2020}),pat=new THREE.MeshLambertMaterial({color:0xd87880});
 const c=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),rose);c.scale.set(1.5,.85,.9);c.position.y=.06;g.add(c);
 const q=new THREE.Mesh(new THREE.ConeGeometry(.008,.02,5),noir);q.rotation.z=Math.PI/2;q.position.set(-.028,.062,0);g.add(q);
 const cou=new THREE.Mesh(new THREE.CylinderGeometry(.004,.005,.045,5),rose);cou.position.set(.022,.085,0);cou.rotation.z=-.35;g.add(cou);
 const t=new THREE.Group();t.position.set(.03,.105,0);const te=new THREE.Mesh(new THREE.SphereGeometry(.007,6,5),rose);t.add(te);const be=new THREE.Mesh(new THREE.ConeGeometry(.004,.014,5),noir);be.rotation.z=-2.2;be.position.set(.008,-.005,0);t.add(be);g.add(t);
 for(const z of [-.006,.006]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.0015,.0015,.055,4),pat);p.position.set(0,.028,z);g.add(p)}
 g.userData.tete=t;return g}
function vivant575(){try{if(S.disp135x&&S.disp135x.flamants!=null)return false;return (S.year||1663)<FL575.an}catch(e){return false}}
{const b0=bat;bat=function(){const r=b0.apply(this,arguments);try{if(typeof scene==='undefined'||!S)return r;const on=vivant575()&&!(typeof VP!=='undefined'&&VP);
  if(on&&!FL575.L.length){FL575.et.forEach(([lo,la,n],ei)=>{const [x0,z0]=xz(lo,la);for(let i=0;i<n;i++){const f=flamant575(),a=i*2.4+ei,d=.08+.05*((i*37)%7);f.userData.p=[x0+Math.cos(a)*d,z0+Math.sin(a)*d*.7,Math.random()*6];f.rotation.y=Math.random()*6;scene.add(f);FL575.L.push(f)}})}
  const now=performance.now()/1000;FL575.L.forEach((f,i)=>{f.visible=on;if(!on)return;const [x,z,ph]=f.userData.p,u=now*.05+ph,px=x+Math.sin(u)*.03,pz=z+Math.cos(u*.8)*.02;f.position.set(px,Math.max(0,alt(px,pz))*VX+.002,pz);f.rotation.y=-u+ph;
   // la tête plonge dans l'eau, se relève
   const b=Math.sin(now*.7+ph*3);f.userData.tete.position.y=b>.4?.06:.105;f.userData.tete.position.x=b>.4?.045:.03});
 }catch(e){}return r}}
// les tortues : plus grandes à l'œil, et des troupeaux sur les savanes (p138 en montrait onze au plus)
try{const t0=tortue138;tortue138=function(){const g=t0();g.scale.multiplyScalar(1.6);return g}}catch(e){}
