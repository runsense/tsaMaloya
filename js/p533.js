// ===== p533 : sur la carte, chaque bande marronne a son installation, pas seulement une pastille.
//  · 🕳 les gens des cavernes : une bouche d'ombre dans la paroi du rempart le plus raide autour du lieu (la pastille s'y pose aussi),
//    des rochers en arc, un petit champ devant ;
//  · 👁 les guetteurs : un poste sur la crête — quatre poteaux, une plateforme couverte de paille, un foyer couvert ;
//  · 🛖 les camps des cirques : trois ou quatre cases de paille sur l'îlet, et des cultures ;
//  · 👣 les nomades : rien de bâti (c'est leur façon de vivre), quelques braises seulement.
// En 1794, les camps du joueur qui passent sous la roche sont ceux qui touchent un rempart (pente forte) près du premier camp,
// et pas un camp en terrain doux. ✅ Abris sous roche, cases sur les îlets, postes de guet : archéologie du marronnage.
// 🎮 Formes et tailles sur la carte. =====
const INST533={g:null,cle:''};
function mat533(c){return new THREE.MeshLambertMaterial({color:c})}
const M533={roc:mat533(0x6f6862),roc2:mat533(0x5c5650),noir:new THREE.MeshBasicMaterial({color:0x0b0907,side:THREE.DoubleSide}),paille:mat533(0xb59a5a),bois:mat533(0x5a3e26),champ:mat533(0x6f8a3a),braise:new THREE.MeshBasicMaterial({color:0xff8a30})};
function y533(x,z){return Math.max(0,altTri(x,z))*VX}
function amont533(x,z){let ux=0,uz=-1;try{const d=.4,gx=altTri(x+d,z)-altTri(x-d,z),gz=altTri(x,z+d)-altTri(x,z-d),n=Math.hypot(gx,gz);if(n>1){ux=gx/n;uz=gz/n}}catch(e){}return [ux,uz]}
// le rempart le plus raide autour d'un lieu
function rempart533(b){if(b.rx!=null)return;let best=null,bs=-1;try{T.forEach(t=>{if(t.bare||t.alt<250)return;const d=Math.hypot(t.x-b.x,t.z-b.z);if(d>1.1)return;const s=(t.slope||0)-d*6;if(s>bs){bs=s;best=t}})}catch(e){}
 if(best&&(best.slope||0)>=15){b.rx=best.x;b.rz=best.z}else{b.rx=b.x;b.rz=b.z}}
function caverne533(g,x,z){const [ux,uz]=amont533(x,z),px=-uz,pz=ux,ry=Math.atan2(-ux,-uz);const cx=x+ux*.12,cz=z+uz*.12;
 for(let k=0;k<9;k++){const f=(k/8)*2-1,hx=cx+px*f*.2,hz=cz+pz*f*.2,s=.05+(1-f*f)*.05;const r=new THREE.Mesh(new THREE.DodecahedronGeometry(1,0),k%2?M533.roc:M533.roc2);r.scale.set(s,s*(1.2+(1-f*f)),s);r.position.set(hx,y533(hx,hz)+s*.6,hz);r.rotation.y=k*1.3;g.add(r)}
 const m=new THREE.Mesh(new THREE.CircleGeometry(.07,16,0,Math.PI),M533.noir);m.position.set(cx-ux*.05,y533(cx-ux*.05,cz-uz*.05)+.002,cz-uz*.05);m.rotation.y=ry;m.scale.set(1.3,1,1);g.add(m);
 for(let r=0;r<3;r++){const fx=x-ux*(.16+r*.05),fz=z-uz*(.16+r*.05);const c=new THREE.Mesh(new THREE.BoxGeometry(.16,.008,.025),M533.champ);c.position.set(fx,y533(fx,fz)+.006,fz);c.rotation.y=ry+Math.PI/2;g.add(c)}}
function guet533(g,x,z){const y=y533(x,z);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,c])=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(.004,.005,.11,5),M533.bois);p.position.set(x+a*.03,y+.055,z+c*.03);g.add(p)});
 const pl=new THREE.Mesh(new THREE.BoxGeometry(.075,.006,.075),M533.bois);pl.position.set(x,y+.07,z);g.add(pl);const t=new THREE.Mesh(new THREE.ConeGeometry(.06,.045,4),M533.paille);t.position.set(x,y+.135,z);t.rotation.y=Math.PI/4;g.add(t);
 const f=new THREE.Mesh(new THREE.SphereGeometry(.008,6,4),M533.braise);f.position.set(x+.06,y+.006,z+.04);g.add(f)}
function cases533(g,x,z,n){for(let k=0;k<n;k++){const a=k*2.2+.4,hx=x+Math.cos(a)*.09,hz=z+Math.sin(a)*.09,y=y533(hx,hz);const w=new THREE.Mesh(new THREE.CylinderGeometry(.026,.028,.03,7),M533.bois);w.position.set(hx,y+.015,hz);g.add(w);const t=new THREE.Mesh(new THREE.ConeGeometry(.04,.045,7),M533.paille);t.position.set(hx,y+.05,hz);g.add(t)}
 for(let r=0;r<3;r++){const fx=x+.05+r*.035,fz=z-.12;const c=new THREE.Mesh(new THREE.BoxGeometry(.025,.008,.12),M533.champ);c.position.set(fx,y533(fx,fz)+.006,fz);g.add(c)}}
setInterval(()=>{try{if(typeof BAN511==='undefined'||!BAN511.G||typeof scene==='undefined'||!S)return;const G=BAN511.G;if(G.userData.i533)return;G.userData.i533=1;const L=bandes511();
 G.children.slice().forEach(s=>{const b=L.find(x=>x.id===s.userData.b511);if(!b||b.x==null)return;
  if(b.ty==='caverne'){rempart533(b);s.position.set(b.rx,y533(b.rx,b.rz)+.22,b.rz);caverne533(G,b.rx,b.rz)}
  else{s.position.y=y533(b.x,b.z)+.22;if(b.ty==='guet')guet533(G,b.x,b.z);else if(b.ty==='cirque')cases533(G,b.x,b.z,3+(b.taille>20?1:0));else if(b.ty==='nomade'){const f=new THREE.Mesh(new THREE.SphereGeometry(.007,6,4),M533.braise);f.position.set(b.x,y533(b.x,b.z)+.005,b.z);G.add(f)}}})}catch(e){console.warn('p533',e)}},700);
// 1794 : les camps sous la roche sont ceux qui touchent un rempart (pente forte). Les camps de 1794 se posent après le départ :
// on décide trois secondes plus tard. Un camp en terrain doux garde ses cases (avant, le premier camp, en pente douce, devenait grotte).
{const d0=depart1794;depart1794=function(){const r=d0.apply(this,arguments);try{if(S&&!S.voieC){S.grotteI=[];const s0=S;setTimeout(()=>{try{if(S!==s0)return;const C=camps();S.grotteI=C.filter(c=>(c.slope||0)>=18).map(c=>c.i);
  if(S.grotteI.length)log('🕳 '+(S.grotteI.length>1?'Des camps vivent':'Un camp vit')+' sous la roche, dans la paroi du rempart : les cultures devant, l’entrée dans l’ombre.');if(typeof peindre==='function')peindre()}catch(e){console.warn('p533 1794',e)}},3000)}}catch(e){console.warn('p533 1794',e)}return r}}
