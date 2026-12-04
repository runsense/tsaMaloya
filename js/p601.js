// ===== p601 : les forbans de l'océan Indien portent leur butin =====
// « l'extravagance des pirates de l'océan Indien » : leurs habits venaient des prises faites sur les navires moghols, portugais
// et des marchands de l'Inde — soieries, cotonnades peintes, brocart. Le modèle du forban (pirate1720) reçoit :
//  · une large écharpe de soie nouée à la taille, ses deux pans qui pendent sur la hanche ;
//  · une ceinture de brocart doré par-dessus ;
//  · un foulard de soie noué au cou.
// ✅ Soieries et cotonnades de l'Inde dans les cargaisons prises (Quedagh Merchant 1698, Ganj-i-Sawai 1695, Vierge du Cap 1721).
// 🎮 Couleurs, formes, et le fait que chaque forban en porte.
const SOIE601=[0xb0242a,0x2c3f8c,0x1f6a4a,0x8a2a6a,0xd06a1a];
function tx601brocart(){if(tx601brocart.t)return tx601brocart.t;const c=document.createElement('canvas');c.width=64;c.height=16;const g=c.getContext('2d');g.fillStyle='#a8781e';g.fillRect(0,0,64,16);g.fillStyle='#f0cc5a';
 for(let x=0;x<64;x+=8){g.beginPath();g.moveTo(x,8);g.lineTo(x+4,2);g.lineTo(x+8,8);g.lineTo(x+4,14);g.closePath();g.fill()}g.fillStyle='#6a3a10';g.fillRect(0,0,64,1);g.fillRect(0,15,64,1);
 const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.repeat.set(6,1);return tx601brocart.t=t}
function habille601(scene,k){try{scene.updateMatrixWorld(true);let hips=null,cou=null;scene.traverse(o=>{if(o.isBone&&o.name==='Hips'&&!hips)hips=o;if(o.isBone&&(o.name==='Neck'||o.name==='Spine')&&!cou)cou=o});if(!hips)return;
 const soie=new THREE.MeshLambertMaterial({color:SOIE601[k%SOIE601.length],side:THREE.DoubleSide}),soie2=new THREE.MeshLambertMaterial({color:SOIE601[(k+2)%SOIE601.length],side:THREE.DoubleSide});
 const pose=(m,os)=>{scene.add(m);m.updateMatrixWorld(true);os.attach(m)};
 // l'écharpe : un anneau elliptique plat autour de la taille
 const e=new THREE.Mesh(new THREE.CylinderGeometry(1,1.03,.1,22,1,true),soie);e.scale.set(.172,1,.148);e.position.set(0,.985,.03);pose(e,hips);
 const br=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.032,22,1,true),new THREE.MeshLambertMaterial({map:tx601brocart(),side:THREE.DoubleSide}));br.scale.set(.176,1,.152);br.position.set(0,1.045,.03);pose(br,hips);
 // les deux pans de l'écharpe, sur la hanche gauche
 [[.13,.0],[.16,.05]].forEach(([x,dz],i)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(.075,.32),soie);p.position.set(x,.82-i*.03,.12+dz);p.rotation.set(-.08,.5,.06*(i?1:-1));pose(p,hips)});
 // le foulard du cou
 if(cou){const f=new THREE.Mesh(new THREE.CylinderGeometry(1,1.15,.05,14,1,true),soie2);f.scale.set(.075,1,.072);f.position.set(0,1.545,.03);pose(f,cou);
  const n=new THREE.Mesh(new THREE.ConeGeometry(.045,.1,3),soie2);n.scale.z=.3;n.position.set(0,1.45,.15);n.rotation.x=Math.PI-.25;pose(n,cou)}
 scene.userData.habit601=1}catch(e){console.warn('p601',e)}}
{let k601=0;const p0=p3Instance;p3Instance=function(n){const r=p0.apply(this,arguments);return /^pirate/.test(n)?r.then(o=>{if(o&&o.g&&o.g.scene&&!o.g.scene.userData.habit601)habille601(o.g.scene,k601++);return o}):r}}
