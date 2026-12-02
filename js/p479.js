// ===== p479 : la Grotte des Premiers Français se voit sur la carte, et on y vit.
// Côté marron, en 1663-1665, Saint-Paul n'est pas un bourg : c'est l'abri sous roche où vivent Louis Payen et un autre Français ✅
// (les dix Malgaches venus avec eux sont partis dans les Hauts : ce sont vos marrons). Avant, l'abri n'était qu'une tache sombre
// de la taille d'une case : la paroi est maintenant haute et large, l'entrée profonde, et devant brûle un feu, avec les deux
// hommes (figurines simples, chapeau et chemise, à l'échelle des autres personnages de la carte). =====
const G479={g:null,cle:''};
function fig479(col,chap){const g=new THREE.Group(),L=c=>new THREE.MeshLambertMaterial({color:c});
 const jb=new THREE.Mesh(new THREE.CylinderGeometry(.006,.008,.03,6),L(0x4a3a2a));jb.position.y=.015;g.add(jb);
 const co=new THREE.Mesh(new THREE.CylinderGeometry(.009,.008,.03,7),L(col));co.position.y=.044;g.add(co);
 const te=new THREE.Mesh(new THREE.SphereGeometry(.0075,8,6),L(0xd8b08a));te.position.y=.066;g.add(te);
 if(chap){const c=new THREE.Mesh(new THREE.CylinderGeometry(.006,.012,.006,10),L(0x2a2018));c.position.y=.074;g.add(c)}
 g.scale.setScalar(3);return g}
{const d0=grotteDessin387;grotteDessin387=function(t){const r=d0.apply(this,arguments);try{if(!t||typeof alt!=='function')return r;const cle=t.i+'';if(G479.g&&G479.cle===cle&&G479.g.parent)return r;
  if(G479.g){scene.remove(G479.g)}G479.mx=[];const g=new THREE.Group();G479.g=g;G479.cle=cle;g.name='g479';
  let ux=0,uz=-1;{const d=.6,gx=alt(t.x+d,t.z)-alt(t.x-d,t.z),gz=alt(t.x,t.z+d)-alt(t.x,t.z-d),n=Math.hypot(gx,gz);if(n>1){ux=gx/n;uz=gz/n}}
  const px=-uz,pz=ux,cx=t.x+ux*.42,cz=t.z+uz*.42,Y=(x,z)=>Math.max(0,alt(x,z))*VX,roc=new THREE.MeshLambertMaterial({color:0x6e6860,flatShading:true});
  // la falaise : un grand pan de basalte en arc, et un surplomb au-dessus de l'entrée
  for(let k=0;k<9;k++){const f=(k/8)*2-1,x=cx+px*f*.5+ux*(.06+Math.abs(f)*.04),z=cz+pz*f*.5+uz*(.06+Math.abs(f)*.04),h=.13+(1-f*f)*.11;
   const m=new THREE.Mesh(new THREE.DodecahedronGeometry(.13,0),roc);m.scale.set(1.3,h/.13*.55,1);m.position.set(x,Y(x,z)+h*.45,z);m.rotation.y=k*1.7;g.add(m)}
  {const x=cx-ux*.02,z=cz-uz*.02,m=new THREE.Mesh(new THREE.DodecahedronGeometry(.16,0),roc);m.scale.set(1.9,.4,1.1);m.position.set(x,Y(x,z)+.17,z);m.rotation.y=Math.atan2(-ux,-uz);g.add(m)}
  // l'entrée, large et sombre
  // v496 (refait) : l'entrée est debout contre la paroi, dégradée du brun-gris au bord jusqu'au noir au fond, encadrée de deux blocs
  // sous le surplomb : on lit une ouverture dans la roche (avant : un demi-disque noir posé devant, comme une ombre collée).
  {const x=cx-ux*.05,z=cz-uz*.05,geo=new THREE.CircleGeometry(.2,28,0,Math.PI),pos=geo.attributes.position,col=new Float32Array(pos.count*3);
   for(let i=0;i<pos.count;i++){const r=Math.hypot(pos.getX(i),pos.getY(i))/.2,c=.03+.2*Math.pow(r,2.2);col[i*3]=c*1.08;col[i*3+1]=c;col[i*3+2]=c*.88}
   geo.setAttribute('color',new THREE.BufferAttribute(col,3));const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}));
   m.scale.set(1.25,.9,1);m.rotation.y=Math.atan2(-ux,-uz);m.position.set(x,Y(x,z)+.002,z);g.add(m);
   [-1,1].forEach(sg=>{const bx=x+px*sg*.27,bz=z+pz*sg*.27,b=new THREE.Mesh(new THREE.DodecahedronGeometry(.08,0),roc);b.scale.set(.9,1.7,.9);b.position.set(bx,Y(bx,bz)+.1,bz);b.rotation.y=sg;g.add(b)})}
  // le feu devant, et les deux hommes
  const fx=cx-ux*.24+px*.34,fz=cz-uz*.24+pz*.34;{const f=new THREE.Mesh(new THREE.ConeGeometry(.025,.06,7),new THREE.MeshBasicMaterial({color:0xff8a30}));f.position.set(fx,Y(fx,fz)+.03,fz);g.add(f);
   const l=new THREE.PointLight(0xff9a40,.6,.6);l.position.set(fx,Y(fx,fz)+.08,fz);g.add(l)}
  // v492 : les deux hommes sont les vrais personnages du jeu (avant : des figurines en blocs). L'un debout près du feu, l'autre assis sur une pierre.
  [[.09,'repos_debout'],[-.11,'assis']].forEach(([o,clip],i)=>{const x=fx+px*o-ux*.03*i,z=fz+pz*o-uz*.03*i,f=new THREE.Group();f.position.set(x,Y(x,z),z);f.rotation.y=Math.atan2(fx-x,fz-z);g.add(f);
   if(typeof p3Charge!=='function'||typeof p3Instance!=='function'){f.add(fig479(i?0x5a6a8a:0xe8e0cc,1));return}
   p3Charge('homme_chemise').then(()=>p3Instance('homme_chemise')).then(I=>{if(G479.g!==g)return;const sc=I.g.scene;sc.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(sc),hh=(b.max.y-b.min.y)>.3?b.max.y-b.min.y:1.75,k=.16/hh;
    sc.scale.setScalar(k);sc.position.y=-b.min.y*k;f.add(sc);const L=I.g.animations||[],a=L.find(x=>x.name===clip)||L.find(x=>/repos/i.test(x.name))||L[0];if(a)I.mx.clipAction(a).play();
    if(clip==='assis'){const p=new THREE.Mesh(new THREE.DodecahedronGeometry(.03,0),new THREE.MeshLambertMaterial({color:0x6a665e,flatShading:true}));p.scale.set(1.2,.75,1);p.position.set(0,.02,-.012);f.add(p)}
    G479.mx=G479.mx||[];G479.mx.push(I.mx)}).catch(()=>{f.add(fig479(i?0x5a6a8a:0xe8e0cc,1))})});
  scene.add(g)}catch(e){console.warn('p479',e)}return r}}
// la grotte s'efface quand elle n'est plus habitée (après 1665, ou si l'histoire a changé)
setInterval(()=>{try{if(!G479.g)return;const t=T[+G479.cle],o=S&&S.t&&S.t[t.i];const ok=S&&!S.fin&&S.year<1666&&!S.regn386&&t;if(!ok){scene.remove(G479.g);G479.g=null;G479.cle=''}}catch(e){}},2000);

{let l=performance.now();(function a479(){requestAnimationFrame(a479);const n=performance.now(),dt=Math.min(.05,(n-l)/1000);l=n;try{if(G479.g&&G479.mx)G479.mx.forEach(m=>m.update(dt))}catch(e){}})()}
