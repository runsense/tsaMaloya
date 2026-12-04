// ===== p598 : les corrections de gestes faites dans l'Atelier des gestes entrent dans le jeu =====
// CORR598[geste][os] = {mode:'moment'|'geste', cles:[[t,x,y,z,w],…]} : écart (quaternion local) ajouté à la pose du geste.
// « moment » : l'écart s'efface en 0,3 s avant la première clé et après la dernière ; « geste » : il tient tout le geste.
// On réécrit les pistes des os corrigés, échantillonnées à 30 images/s, au chargement de chaque modèle.
const CORR598={"plateau":{"LeftHand":{"mode":"moment","cles":[[0.63333,0.0,0.25616,0.0,0.96663]],"souple":1},"LeftDoigts":{"mode":"moment","cles":[[0.63333,0.57153,0.0,0,0.82058]]},"LeftPouce":{"mode":"moment","cles":[[0.63333,-0.0,-0.0,-0.97325,0.22974]]},"RightHand":{"mode":"moment","cles":[[0.63333,-0.05522,0.23537,-0.07802,0.96719]],"souple":1},"LeftForeArm":{"mode":"moment","cles":[[0.63333,-0.13757,0.33475,-0.11207,0.92545]]},"RightForeArm":{"mode":"moment","cles":[[0.63333,0.0741,0.24718,0.23716,0.93657]]}},"cafe":{"LeftHand":{"mode":"moment","cles":[[1.36667,-0.15665,-0.10052,-0.24443,0.95164],[3.46667,0.09442,-0.11386,-0.19952,0.96867]],"souple":1},"LeftArm":{"mode":"moment","cles":[[1.36667,0.0,-0.0,-0.12381,0.99231],[3.46667,-0.26384,0.00359,-0.09324,0.96004]]},"LeftForeArm":{"mode":"moment","cles":[[1.36667,0.06084,-0.14468,0.00883,0.98757],[3.46667,0.06621,-0.16138,0.00773,0.98464]]}},"lavandiere":{"Spine01":{"mode":"moment","cles":[[4.66667,0.15572,-0.0,0.0,0.9878]]},"Hips":{"mode":"moment","cles":[[4.66667,-0.03577,0.00016,-0.00475,0.99935]]},"Spine02":{"mode":"moment","cles":[[4.66667,0.16071,-0.0,-0.0,0.987]]}},"guetteur":{"RightForeArm":{"mode":"moment","cles":[[2.13333,0.04865,0.02206,-0.03999,0.99777]]},"RightShoulder":{"mode":"moment","cles":[[2.13333,-0.0668,0.17534,-0.01192,0.98217],[4.03333,-0.15006,0.28863,0.04576,0.9445]]},"Spine01":{"mode":"moment","cles":[[2.13333,0.03529,0.0,0,0.99938]]},"LeftShoulder":{"mode":"moment","cles":[[4.03333,0.0,-0.02397,0,0.99971]]}}};
function delta598(o,tt,out){const K=o.cles,F=.3,qa=new THREE.Quaternion(),qb=new THREE.Quaternion(),ID=new THREE.Quaternion();out.identity();if(!K.length)return;
 const q=(k,d)=>d.set(k[1],k[2],k[3],k[4]);
 if(tt<=K[0][0]){q(K[0],out);if(o.mode!=='geste'){const u=1-Math.min(1,(K[0][0]-tt)/F);out.copy(ID).slerp(q(K[0],qa),u)}return}
 const L=K[K.length-1];if(tt>=L[0]){q(L,out);if(o.mode!=='geste'){const u=1-Math.min(1,(tt-L[0])/F);out.copy(ID).slerp(q(L,qa),u)}return}
 for(let i=0;i<K.length-1;i++)if(tt>=K[i][0]&&tt<=K[i+1][0]){const u=(tt-K[i][0])/Math.max(1e-6,K[i+1][0]-K[i][0]);out.copy(q(K[i],qa)).slerp(q(K[i+1],qb),u);return}}
function corrige598(gl){try{if(!gl||!gl.animations||!gl.scene)return;
 for(const clip of gl.animations){const C=CORR598[clip.name];if(!C||clip.userData598)continue;clip.userData598=1;const D=clip.duration,N=Math.max(2,Math.round(D*30)+1);
  const T=new Float32Array(N);for(let i=0;i<N;i++)T[i]=Math.min(D,i/30);T[N-1]=D;
  for(const n in C){const os=gl.scene.getObjectByName(n);if(!os)continue;const nom=os.name+'.quaternion';
   const i0=clip.tracks.findIndex(k=>k.name===nom);const it=i0>=0?clip.tracks[i0].createInterpolant():null;
   const V=new Float32Array(N*4),b=new THREE.Quaternion(),d=new THREE.Quaternion();
   for(let i=0;i<N;i++){if(it){const v=it.evaluate(T[i]);b.set(v[0],v[1],v[2],v[3]).normalize()}else b.copy(os.quaternion);delta598(C[n],T[i],d);b.multiply(d);V[i*4]=b.x;V[i*4+1]=b.y;V[i*4+2]=b.z;V[i*4+3]=b.w}
   const tr=new THREE.QuaternionKeyframeTrack(nom,T,V);if(i0>=0)clip.tracks[i0]=tr;else clip.tracks.push(tr)}
  clip.resetDuration&&(clip.duration=D)}}catch(e){console.warn('p598',e)}}
(function(){const P=THREE.GLTFLoader&&THREE.GLTFLoader.prototype;if(!P||P.parse598)return;const o=P.parse;P.parse598=1;
 P.parse=function(data,path,onLoad,onError){return o.call(this,data,path,g=>{corrige598(g);onLoad&&onLoad(g)},onError)}})();
