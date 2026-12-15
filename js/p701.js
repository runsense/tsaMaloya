// ===== p701 (v689) : le pagne rouge du jako (pépète), et Lucie la karatéka sans gants (remarques de l'auteur du 14/12) =====
// « un vrai pagne rouge pour le jako » : la peinture du pagne sur le corps (p699) n'a pas pris — les positions du modèle sont
// compressées et la bande ne tombait jamais au bon endroit. Le pagne est donc une vraie pièce de toile rouge, riggée sur le
// squelette comme la morès (p690) : nouée à la taille, elle tombe à mi-cuisse et suit les jambes quand le jako bondit.
// « oui pour les gants » (enlever les gants de la karatéka) : les mitaines rouges étaient peintes dans la texture du modèle Meshy ;
// la texture est repeinte couleur peau sur les mains seulement (modeles/karateka682.txt) — la ceinture rouge reste.
function pagne701(scene,coul){try{if(scene.userData.pagne701)return;let body=null;scene.traverse(o=>{if(o.isSkinnedMesh&&o.geometry&&o.geometry.attributes.position&&(!body||o.geometry.attributes.position.count>body.geometry.attributes.position.count))body=o});if(!body)return;
 const sk=body.skeleton,B=sk.bones,ix=n=>B.findIndex(b=>b.name===n),P=n=>{const i=ix(n);return i<0?null:new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().copy(sk.boneInverses[i]).invert())};
 const H=P('Hips'),LU=P('LeftUpLeg'),RU=P('RightUpLeg'),LK=P('LeftLeg'),RK=P('RightLeg');if(!H||!LU||!RU||!LK||!RK)return;
 const h=ix('Hips'),il=ix('LeftUpLeg'),ir=ix('RightUpLeg'),w=LU.distanceTo(RU),mi=LU.clone().add(RU).multiplyScalar(.5),cuisse=(LU.distanceTo(LK)+RU.distanceTo(RK))/2;
 const sx=Math.sign(LU.x-RU.x)||1;/* de quel côté est la jambe gauche, dans l'espace du corps */
 const pos=[],sIdx=[],sW=[],ind=[],SEG=20,ROWS=6,yHaut=H.y+w*.28,yBas=mi.y-cuisse*.5;
 for(let k=0;k<=ROWS;k++){const t=k/ROWS,y=yHaut+(yBas-yHaut)*t,r=w*(.88+.42*t);
  for(let s=0;s<SEG;s++){const a=s/SEG*Math.PI*2,x=mi.x+Math.cos(a)*r,z=mi.z+Math.sin(a)*r*.8;pos.push(x,y,z);
   // en haut, la toile tient au bassin ; plus bas, chaque côté suit sa cuisse (devant et derrière, un peu des deux)
   const cote=Math.cos(a)*sx,fl=Math.min(1,t*1.4),jl=Math.max(0,cote)*fl,jr=Math.max(0,-cote)*fl,mid=(1-Math.abs(cote))*fl*.5;
   const wl=jl+mid,wr=jr+mid,wh=Math.max(0,1-wl-wr);sIdx.push(h,il,ir,0);sW.push(wh,wl,wr,0)}}
 for(let r=0;r<ROWS;r++)for(let s=0;s<SEG;s++){const a=r*SEG+s,b=r*SEG+(s+1)%SEG,c=a+SEG,d=b+SEG;ind.push(a,c,b,b,c,d)}
 // l'ourlet : une bande plus sombre en bas, pour qu'on lise le tissu
 const col=[];for(let k=0;k<=ROWS;k++)for(let s=0;s<SEG;s++){const f=k===ROWS?.62:k===0?.8:1;col.push(f,f,f)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(sIdx,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sW,4));g.setIndex(ind);g.computeVertexNormals();
 const m=new THREE.MeshLambertMaterial({color:coul||0x8a0b12,vertexColors:true,side:THREE.DoubleSide});m.skinning=true;const M=new THREE.SkinnedMesh(g,m);M.name='pagne701';M.frustumCulled=false;
 body.parent.add(M);M.position.copy(body.position);M.quaternion.copy(body.quaternion);M.scale.copy(body.scale);M.bind(sk,body.bindMatrix);scene.userData.pagne701=1}catch(e){console.warn('pagne701',e)}}
try{if(typeof LOOK687!=='undefined'&&LOOK687.pepete&&!LOOK687.pepete.par.some(x=>x[0]==='pagne701'))LOOK687.pepete.par.push(['pagne701',0x8a0b12])}catch(e){}
if(typeof signes687==='function'){const s2=signes687;signes687=function(scene,L){const p=(L||[]).find(x=>x[0]==='pagne701');const r=s2.call(this,scene,(L||[]).filter(x=>x[0]!=='pagne701'));if(p)pagne701(scene,p[1]);return r}}
