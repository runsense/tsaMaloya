// ===== p488 : dans une incarnation, on voit son personnage même au milieu des herbes hautes. La caméra à l'épaule (p467) est basse et
// proche : dans les sous-bois des Hauts, elle passait dans les touffes et les fougères, qui couvraient tout l'écran (« un fouillis »,
// des triangles qui scintillent et semblent bouger quand on tourne). Comme dans les jeux à la troisième personne : toute plante posée
// entre la caméra et le personnage, ou collée à l'objectif, s'efface le temps qu'on passe ; et dans la végétation la caméra monte
// un peu, pour regarder par-dessus. Le décor ne change pas : il revient dès qu'on s'éloigne. =====
const VEG488={I:null,L:[]};
function prep488(I){VEG488.I=I;VEG488.L=[];const M=new THREE.Matrix4();I.S3.traverse(o=>{if(!o.isInstancedMesh||o.count<20||!o.geometry)return;if(o===I.sol||o.userData.sol)return;
 const n=o.count,P=new Float32Array(n*2),Y=new Float32Array(n),orig=new Float32Array(o.instanceMatrix.array),cach=new Uint8Array(n);
 for(let i=0;i<n;i++){P[i*2]=orig[i*16+12];P[i*2+1]=orig[i*16+14];Y[i]=orig[i*16+13]}VEG488.L.push({o,P,Y,orig,cach,n})})}
setInterval(()=>{try{const I=typeof INC!=='undefined'&&INC;if(!I||!I.S3||!I.cam||!I.h){VEG488.I=null;return}if(VEG488.I!==I){if(!I.veg337&&performance.now()-(I.t0488||(I.t0488=performance.now()))<3000)return;prep488(I)}
 I.S3.updateMatrixWorld();const C=I.cam.position,hx=I.h.x,hz=I.h.z;let dens=0;
 VEG488.L.forEach(V=>{const o=V.o,mw=o.matrixWorld,inv=new THREE.Matrix4().copy(mw).invert();const cl=new THREE.Vector3(C.x,C.y,C.z).applyMatrix4(inv),hl=new THREE.Vector3(hx,0,hz).applyMatrix4(inv);
  const ax=cl.x,az=cl.z,bx=hl.x,bz=hl.z,dx=bx-ax,dz=bz-az,L2=dx*dx+dz*dz||1e-6,sc=Math.max(.3,new THREE.Vector3().setFromMatrixScale(mw).x),R=1.1/sc,Rc=1.7/sc;let ch=false;const a=o.instanceMatrix.array;
  for(let i=0;i<V.n;i++){const x=V.P[i*2],z=V.P[i*2+1];let t=((x-ax)*dx+(z-az)*dz)/L2;t=Math.max(0,Math.min(1,t));const qx=ax+dx*t-x,qz=az+dz*t-z,d=Math.sqrt(qx*qx+qz*qz),dc=Math.hypot(x-ax,z-az);
   const cache=(d<R&&t<.93)||dc<Rc;if(Math.hypot(x-bx,z-bz)<2.2/sc)dens++;
   if(cache!==!!V.cach[i]){V.cach[i]=cache?1:0;ch=true;if(cache){for(let k=0;k<16;k++)a[i*16+k]=0}else{for(let k=0;k<16;k++)a[i*16+k]=V.orig[i*16+k]}}}
  if(ch)o.instanceMatrix.needsUpdate=true});
 // dans la végétation dense, la caméra monte un peu et regarde par-dessus
 I.haut488=dens>40?Math.min(1,(I.haut488||0)+.15):Math.max(0,(I.haut488||0)-.1)}catch(e){}},120);
{let lk=null;setInterval(()=>{try{const I=INC;if(!I||!I.cam||I.cam.p488)return;I.cam.p488=1;const l0=I.cam.lookAt.bind(I.cam);I.cam.lookAt=function(x,y,z){if(typeof x==='number'&&I.haut488>0){this.position.y+=I.haut488*1.3}return l0(x,y,z)}}catch(e){}},300)}
