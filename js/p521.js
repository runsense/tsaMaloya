// ===== p521 : le songe du gramoun, c'est l'île d'aujourd'hui : la nuit, au-dessus des villes, des feux d'artifice — Saint-Pierre et son
// front de mer, Saint-Paul, Saint-Denis en plein festival, et les petites communes des Hauts sur la 4 voies. Des gerbes qui montent devant,
// s'ouvrent en couronnes de couleur, retombent en pluie dorée ; le bruit arrive un peu après la lumière. =====
const FW521={L:[],t:0};
function fw521(sc,cam,ET){try{if(!sc||!cam||!ET)return;const ville=ET.osm==='sp'||ET.osm==='sd'||ET.osm==='sg'||ET.osm==='voies'||ET.clubs||ET.festival;if(!ville){FW521.L.forEach(f=>sc.remove(f.p));FW521.L=[];return}
 const now=performance.now()/1000,dt=Math.min(.05,now-(FW521.t||now));FW521.t=now;const nuit=ET.h==='nuit';
 if(FW521.L.length<6&&Math.random()<dt*(nuit?1.1:.45)){// une gerbe : devant la voiture, haut dans le ciel
  const f=new THREE.Vector3();cam.getWorldDirection(f);f.y=0;f.normalize();const side=new THREE.Vector3(-f.z,0,f.x);const c=cam.position.clone().addScaledVector(f,90+Math.random()*120).addScaledVector(side,(Math.random()-.5)*160);c.y=cam.position.y+45+Math.random()*45;
  const n=140,pos=new Float32Array(n*3),vel=[],cols=[[1,.45,.2],[1,.85,.3],[.4,.8,1],[1,.3,.6],[.5,1,.5],[1,1,1]],col=cols[Math.floor(Math.random()*cols.length)];
  for(let i=0;i<n;i++){const u=Math.random()*2-1,a=Math.random()*6.283,r=Math.sqrt(1-u*u),sp=14+Math.random()*6;vel.push([Math.cos(a)*r*sp,u*sp,Math.sin(a)*r*sp]);pos[i*3]=c.x;pos[i*3+1]=c.y;pos[i*3+2]=c.z}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));if(!FW521.tex){const cv=document.createElement('canvas');cv.width=cv.height=32;const x=cv.getContext('2d'),gr=x.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.8)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,32,32);FW521.tex=new THREE.CanvasTexture(cv)}const m=new THREE.PointsMaterial({map:FW521.tex,alphaTest:.02,color:new THREE.Color(col[0],col[1],col[2]),size:2.6,transparent:true,opacity:1,depthWrite:false,blending:THREE.AdditiveBlending,fog:false});
  const p=new THREE.Points(g,m);p.frustumCulled=false;sc.add(p);FW521.L.push({p,vel,t:0,c});
  // le boum, un peu après la lumière
  try{const d=c.distanceTo(cam.position);setTimeout(()=>{try{if(typeof sndPret==='function'){const A=sndPret();if(A){const o=A.createBufferSource(),b=A.createBuffer(1,A.sampleRate*.6,A.sampleRate),q=b.getChannelData(0);for(let i=0;i<q.length;i++)q[i]=(Math.random()*2-1)*Math.exp(-i/(A.sampleRate*.12));o.buffer=b;const gn=A.createGain();gn.gain.value=Math.max(.03,.35-d/900);const lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=500;o.connect(lp);lp.connect(gn);gn.connect(SND&&SND.out?SND.out:A.destination);o.start()}}}catch(e){}},Math.min(1500,d*2.9))}catch(e){}}
 FW521.L.forEach(f=>{f.t+=dt;const a=f.p.geometry.attributes.position,q=a.array;for(let i=0;i<f.vel.length;i++){const v=f.vel[i];v[1]-=6*dt;v[0]*=.985;v[2]*=.985;q[i*3]+=v[0]*dt;q[i*3+1]+=v[1]*dt;q[i*3+2]+=v[2]*dt}a.needsUpdate=true;
  f.p.material.opacity=Math.max(0,1-f.t/2.4);if(f.t>1.2)f.p.material.color.lerp(new THREE.Color(1,.8,.35),dt*2)});
 FW521.L=FW521.L.filter(f=>{if(f.t>2.5){sc.remove(f.p);f.p.geometry.dispose();f.p.material.dispose();return false}return true})}catch(e){}}
