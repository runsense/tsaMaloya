// ===== p478 : ce que montre la carte quand le conte parle du camp.
// (1) Devant les abris du camp (p433), la natte, les calebasses, les bols et le bois de feu étaient tournés VERS le feu : ils
//     tombaient sur le foyer, posés à plat sur la pente (flottant d'un côté, enfoncés de l'autre). Ils se posent maintenant
//     entre le feu et les abris, et chaque objet sur le vrai sol.
// (2) La personne montrée au moment d'une carte (p461) s'asseyait parfois dans le vide : quand son geste est assis, une bûche
//     vient sous elle.
// (3) Quand la carte dit qu'il pleut maintenant (« une grosse pluie s'abat », « toute la nuit », « il pleut »…), la pluie tombe
//     sur la carte tout de suite, pendant la lecture et un peu après, au lieu d'attendre la saison suivante. =====
{const vb=viv108Bati;viv108Bati=function(){const g=vb.apply(this,arguments);try{if(!g||typeof alt!=='function')return g;const wp=new THREE.Vector3();
 g.children.forEach(G=>{if(!G.isGroup||Math.abs(G.scale.x-1/7.8)>1e-3||G.userData.p478)return;G.userData.p478=1;try{const t=camps().map(c=>T[c.i]).sort((a,b)=>Math.hypot(a.x-G.position.x,a.z-G.position.z)-Math.hypot(b.x-G.position.x,b.z-G.position.z))[0];const dx=G.position.x-t.x,dz=G.position.z-t.z,l=Math.hypot(dx,dz)||1;G.position.x=t.x+dx/l*.55;G.position.z=t.z+dz/l*.55}catch(e){}G.updateMatrixWorld(true);
  G.children.forEach(c=>{c.getWorldPosition(wp);const gy=Math.max(0,alt(wp.x,wp.z))*VX;c.position.y+= (gy-G.position.y)/G.scale.y})})}catch(e){console.warn('p478',e)}return g}}
// (2) la bûche sous qui s'assoit
{const a0=acteur461;acteur461=function(){const r=a0.apply(this,arguments);const A=ACT461.o;let n=0;const w=()=>{try{if(ACT461.o!==A||!A)return;if(!A.mx||!A.g.children.length){if(n++<60)setTimeout(w,200);return}
  const ac=(A.mx._actions||[])[0],nm=ac&&ac._clip&&ac._clip.name||'';if(!/assis|asseoir|sit/i.test(nm))return;
  setTimeout(()=>{try{if(ACT461.o!==A)return;let hips=null;A.g.traverse(o=>{if(!hips&&o.isBone&&/hip|pelvis|bassin/i.test(o.name))hips=o});if(!hips)return;A.g.updateMatrixWorld(true);
   const p=new THREE.Vector3();hips.getWorldPosition(p);const gy=Math.max(0,altTri(p.x,p.z))*VX,h=Math.max(.008,p.y-gy-.006);
   const b=new THREE.Mesh(new THREE.CylinderGeometry(.008,.009,.05,7),new THREE.MeshLambertMaterial({color:0x5a3e24}));b.rotation.z=Math.PI/2;b.rotation.y=A.g.rotation.y;
   b.position.set(p.x,gy+Math.min(h,.03)-.004,p.z);scene.add(b);const t=setInterval(()=>{if(ACT461.o!==A){scene.remove(b);clearInterval(t)}},500)}catch(e){}},500)}catch(e){}};w();return r}}
// (3) la pluie au moment où on la raconte
const PL478={fin:0};
const RX478=/(pluie|averse|orage|vent|déluge|cyclone)[^.]{0,50}(s[’']abat|tomb|toute la nuit|couche tout|éclate|frappe|noie)|il pleut|pleut à verse|trombes? d[’']eau/i;
setInterval(()=>{try{const m=$('modal');if(!m||m.hidden)return;const c=m.querySelector('.carte');if(!c)return;const tx=(c.textContent||'').slice(0,1500);if(RX478.test(tx))PL478.fin=performance.now()+25000}catch(e){}},700);
const fort478=()=>performance.now()<PL478.fin;
{const f0=pluieF106;pluieF106=function(){const v=f0.apply(this,arguments);return fort478()?Math.max(v,.85):v}}
try{const f0=averse174;averse174=function(){const v=f0.apply(this,arguments);return fort478()?Math.max(v,.8):v}}catch(e){}
try{const f0=grossePluie179;grossePluie179=function(z0){const v=f0.apply(this,arguments);return fort478()&&(z0==='centre'||z0==='vent'||z0==='sudSauvage')?Math.max(v,.5):v}}catch(e){}
