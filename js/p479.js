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
  if(G479.g){scene.remove(G479.g)}const g=new THREE.Group();G479.g=g;G479.cle=cle;g.name='g479';
  let ux=0,uz=-1;{const d=.6,gx=alt(t.x+d,t.z)-alt(t.x-d,t.z),gz=alt(t.x,t.z+d)-alt(t.x,t.z-d),n=Math.hypot(gx,gz);if(n>1){ux=gx/n;uz=gz/n}}
  const px=-uz,pz=ux,cx=t.x+ux*.42,cz=t.z+uz*.42,Y=(x,z)=>Math.max(0,alt(x,z))*VX,roc=new THREE.MeshLambertMaterial({color:0x6e6860,flatShading:true});
  // la falaise : un grand pan de basalte en arc, et un surplomb au-dessus de l'entrée
  for(let k=0;k<9;k++){const f=(k/8)*2-1,x=cx+px*f*.5+ux*(.06+Math.abs(f)*.04),z=cz+pz*f*.5+uz*(.06+Math.abs(f)*.04),h=.13+(1-f*f)*.11;
   const m=new THREE.Mesh(new THREE.DodecahedronGeometry(.13,0),roc);m.scale.set(1.3,h/.13*.55,1);m.position.set(x,Y(x,z)+h*.45,z);m.rotation.y=k*1.7;g.add(m)}
  {const x=cx-ux*.02,z=cz-uz*.02,m=new THREE.Mesh(new THREE.DodecahedronGeometry(.16,0),roc);m.scale.set(1.9,.4,1.1);m.position.set(x,Y(x,z)+.17,z);m.rotation.y=Math.atan2(-ux,-uz);g.add(m)}
  // l'entrée, large et sombre
  {const x=cx-ux*.1,z=cz-uz*.1,m=new THREE.Mesh(new THREE.CircleGeometry(.2,24,0,Math.PI),new THREE.MeshBasicMaterial({color:0x0b0907,side:THREE.DoubleSide}));m.scale.set(1.5,.85,1);m.position.set(x,Y(x,z)+.004,z);m.rotation.y=Math.atan2(-ux,-uz);g.add(m)}
  // le feu devant, et les deux hommes
  const fx=cx-ux*.24+px*.34,fz=cz-uz*.24+pz*.34;{const f=new THREE.Mesh(new THREE.ConeGeometry(.025,.06,7),new THREE.MeshBasicMaterial({color:0xff8a30}));f.position.set(fx,Y(fx,fz)+.03,fz);g.add(f);
   const l=new THREE.PointLight(0xff9a40,.6,.6);l.position.set(fx,Y(fx,fz)+.08,fz);g.add(l)}
  [[.09,0xe8e0cc,1],[-.1,0x5a6a8a,1]].forEach(([o,c,h],i)=>{const x=fx+px*o-ux*.03*i,z=fz+pz*o-uz*.03*i,f=fig479(c,h);f.position.set(x,Y(x,z),z);f.rotation.y=Math.atan2(fx-x,fz-z);g.add(f)});
  scene.add(g)}catch(e){console.warn('p479',e)}return r}}
// la grotte s'efface quand elle n'est plus habitée (après 1665, ou si l'histoire a changé)
setInterval(()=>{try{if(!G479.g)return;const t=T[+G479.cle],o=S&&S.t&&S.t[t.i];const ok=S&&!S.fin&&S.year<1666&&!S.regn386&&t;if(!ok){scene.remove(G479.g);G479.g=null;G479.cle=''}}catch(e){}},2000);
