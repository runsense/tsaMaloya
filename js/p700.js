// ===== p700 (v688) : les abords des cascades à leur place (remarque de l'auteur du 14/12 : « pourquoi un cercle de pierre au-dessus ») =====
// p148 posait le cercle de galets du bassin à la hauteur du point bas lu sur le tracé de la rivière, alors que p147 pose le bassin à la
// vraie hauteur du sol, un peu plus loin : sur les pentes raides des Hauts, le bassin est plus bas et le cercle restait en l'air.
// Les galets (et les fougères des berges) sont maintenant posés à la hauteur du bassin. Le « replat » à mi-hauteur des grandes chutes,
// une planche grise contre le rideau d'eau, devient une corniche de roche : quelques blocs sombres, derrière l'eau.
// Et quand le bassin est bien plus bas que le pied du rideau, l'eau descend jusqu'à lui (avant, elle s'arrêtait en l'air).
function abords700(){try{if(typeof C147==='undefined'||!C147.L)return;C147.L.forEach(G=>{if(!G.userData.ab148||G.userData.ab700)return;G.userData.ab700=1;
 const pool=G.children.find(c=>c.geometry&&c.geometry.type==='CircleGeometry');if(!pool)return;const y=pool.position.y-.006;
 // le bassin peut être bien plus bas que le pied du rideau (sur un à-pic, le sol plonge encore) : l'eau descend alors jusqu'au bassin,
 // et la brume est au pied, sur l'eau du bassin
 const drop=-y;if(drop>.05){const eau=G.children.find(c=>c.material&&c.material.uniforms&&c.geometry.parameters&&c.geometry.parameters.height);if(eau){const H=eau.geometry.parameters.height;eau.scale.y=(H+drop)/H;eau.position.y=-drop}
  if(G.userData.br)G.userData.br.position.y=y+.03}
 G.children.forEach(c=>{if(!c.geometry)return;const t=c.geometry.type;
  // les galets (petits dodécaèdres) et les fougères (plans) des abords : à la hauteur du bassin
  if(t==='DodecahedronGeometry'&&c.geometry.parameters.radius<.02)c.position.y=y+.006;
  else if(t==='PlaneGeometry'&&c.geometry.parameters.height<.1&&c.material&&!c.material.uniforms)c.position.y=y;
  // le replat : une planche → une corniche de blocs sombres, un peu en retrait derrière le rideau
  else if(t==='BoxGeometry'&&c.geometry.parameters.depth<.06){const w=c.geometry.parameters.width,m=new THREE.MeshLambertMaterial({color:0x4a4640});c.visible=false;
   for(let k=0;k<5;k++){const b=new THREE.Mesh(new THREE.DodecahedronGeometry(w*(.18+((k*7)%5)*.03),0),m);b.position.set((k/4-.5)*w*1.1,c.position.y-.004,c.position.z-.012);b.scale.set(1,.45,.7);b.rotation.set(k,k*1.7,0);G.add(b)}}})})}catch(e){console.warn('abords700',e)}}
(function att700(){abords700();setTimeout(att700,2500)})();
