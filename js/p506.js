// ===== p506 : le décor des incarnations ne s'arrête plus au bord du lieu de départ. Autour du personnage, où qu'il marche, la
// végétation se pose case par case (16 m), toujours la même au même endroit : touffes d'herbe peintes, fougères, arbustes,
// fanjans, et les arbres de la région (les Hauts, les mi-pentes, l'Ouest sec, le Sud, l'Est). Pas dans l'eau, pas dans les cases.
// Et rien ne vient plus se coller devant la caméra : à moins de deux mètres d'elle, feuilles et troncs s'effacent. =====
const VEG506={};
// --- les textures peintes (canvas, fond transparent) ---
function tex506(k,col){const key=k+col.join(',');if(VEG506[key])return VEG506[key];const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');let se=k.length*131+col[0];const R=()=>{se=(se*16807)%2147483647;return se/2147483647};
 const hx=n=>'#'+n.toString(16).padStart(6,'0');
 if(k==='herbe'){for(let i=0;i<46;i++){const x0=40+R()*176,h=120+R()*120,cb=(R()-.5)*90;g.strokeStyle=hx(col[i%col.length]);g.globalAlpha=.75+R()*.25;g.lineWidth=2+R()*4;g.lineCap='round';g.beginPath();g.moveTo(x0,256);g.quadraticCurveTo(x0+cb*.3,256-h*.6,x0+cb,256-h);g.stroke()}}
 else if(k==='fougere'){g.translate(128,250);for(let f=0;f<7;f++){g.save();g.rotate(-1.1+f*.37+(R()-.5)*.1);const L=150+R()*70;g.strokeStyle=hx(col[2]);g.lineWidth=3;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(10,-L*.5,22,-L);g.stroke();
   for(let t=.12;t<1;t+=.07){const y=-L*t,x=22*t*t,w=(1-t)*34+6;g.fillStyle=hx(col[(f+Math.floor(t*10))%2]);g.globalAlpha=.9;g.beginPath();g.ellipse(x-w*.55,y,w*.6,4.5,-.5,0,6.283);g.fill();g.beginPath();g.ellipse(x+w*.55,y,w*.6,4.5,.5,0,6.283);g.fill()}g.restore()}}
 else if(k==='arbuste'){for(let i=0;i<70;i++){const a=R()*6.283,r=R()*92;const x=128+Math.cos(a)*r,y=120+Math.sin(a)*r*.75;g.fillStyle=hx(col[i%col.length]);g.globalAlpha=.55+R()*.4;g.beginPath();g.ellipse(x,y,14+R()*16,10+R()*12,R()*3,0,6.283);g.fill()}g.globalAlpha=1;g.fillStyle='#4a3420';g.fillRect(122,170,12,86)}
 else if(k==='fanjan'){g.fillStyle='#3a2a1a';g.fillRect(121,96,14,160);for(let i=0;i<9;i++){g.save();g.translate(128,100);g.rotate(-2.2+i*.55);const L=95+R()*20;g.strokeStyle=hx(col[2]);g.lineWidth=2.5;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(L*.5,-14,L,12);g.stroke();
   for(let t=.15;t<1;t+=.08){const x=L*t,y=-14*4*t*(1-t)+12*t*t,w=(1-t)*16+4;g.fillStyle=hx(col[i%2]);g.globalAlpha=.9;g.beginPath();g.ellipse(x,y-w*.5,3.5,w*.6,0,0,6.283);g.fill();g.beginPath();g.ellipse(x,y+w*.5,3.5,w*.6,0,0,6.283);g.fill()}g.restore()}}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return VEG506[key]=t}
// deux plans croisés, pied à l'origine, hauteur 1
const CROIX506=(()=>{const a=new THREE.PlaneGeometry(1,1);a.translate(0,.5,0);const b=a.clone();b.rotateY(Math.PI/2);const g=THREE.BufferGeometryUtils&&THREE.BufferGeometryUtils.mergeBufferGeometries?THREE.BufferGeometryUtils.mergeBufferGeometries([a,b]):null;
 if(g)return g;const p=[...a.attributes.position.array,...b.attributes.position.array],u=[...a.attributes.uv.array,...b.attributes.uv.array],n=[...a.attributes.normal.array,...b.attributes.normal.array],ix=[...a.index.array,...Array.from(b.index.array).map(i=>i+4)];
 const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.Float32BufferAttribute(p,3));m.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));m.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));m.setIndex(ix);return m})();
// ce qui est trop près de la caméra s'efface (au lieu d'un grand triangle plein écran)
function pres506(m,d){if(!m||m.userData.p506)return m;m.userData.p506=1;const o=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{if(o)o(s,r);s.fragmentShader=s.fragmentShader.replace('void main() {','void main() {\n  if(1.0/gl_FragCoord.w<'+(d||2.2).toFixed(1)+') discard;');};m.customProgramCacheKey=()=>'p506'+(d||2.2);m.needsUpdate=true;return m}
function mat506(k,col){return pres506(new THREE.MeshLambertMaterial({map:tex506(k,col),alphaTest:.45,side:THREE.DoubleSide,transparent:false}),1.6)}
function h506(s){let x=Math.sin(s)*43758.5453;return x-Math.floor(x)}
function veg506(I){if(!I||!I.S3||!I.hAt||I.v506)return;const R=typeof region337==='function'&&I.C?region337(I.C):{n:'mi',arb:['plante_arbre','plante_palmiste'],k:1,herbe:[0x5a8a3a,0x4a7a30,0x6a9a44]};
 const H=R.herbe||[0x5a8a3a,0x4a7a30,0x6a9a44],sec=R.n==='ouest';const V=I.v506={cell:null,obs:[],pools:{}};
 // les obstacles : cases, murs, rochers (gros objets qui ne sont pas de la végétation)
 try{const b=new THREE.Box3(),c=new THREE.Vector3(),s=new THREE.Vector3();I.S3.children.forEach(o=>{if(o.isInstancedMesh||o.isLight||o.userData.v506)return;b.setFromObject(o);if(b.isEmpty())return;b.getSize(s);if(s.x>60||s.z>60||Math.max(s.x,s.z)<1.2)return;b.getCenter(c);V.obs.push([c.x,c.z,Math.max(s.x,s.z)*.6+1])})}catch(e){}
 const libre=(x,z,m)=>{try{if(I.hAt&&I.hAt(x,z)<-.2)return false/* v602 : rien ne pousse dans la mer (La Buse : des arbustes flottaient au large) */;if(I.dPiste&&I.dPiste(x,z)<1.6+(m||0)+(I.rue617?2:0))return false/* v595 : en ville, pas d'herbe sur la chaussée (3,2 m de demi-largeur) */;if(I.surPlage616&&I.surPlage616(x,z))return false/* v595 : ni herbe ni arbuste sur la plage */}catch(e){}for(const o of V.obs)if(Math.hypot(x-o[0],z-o[1])<o[2]+(m||0))return false;if(I.riv)for(const r of I.riv)if(Math.hypot(r[0]-x,r[1]-z)<(r[2]||3)+1.2)return false;return true};
 const pool=(k,geo,mat,n)=>{const im=new THREE.InstancedMesh(geo,mat,n);im.count=0;im.userData.v506=1;im.frustumCulled=false;I.S3.add(im);return V.pools[k]={im,n,L:[]}};
 pool('herbe',CROIX506,mat506('herbe',sec?[0xb8b068,0xa89a50,0xc8c07a]:H),9000);
 pool('fougere',CROIX506,mat506('fougere',sec?[0x8a9a4a,0x7a8a3a,0x5a6a2a]:[0x4a8a3a,0x3a7a2e,0x2e5a22]),1800);
 pool('arbuste',CROIX506,mat506('arbuste',sec?[0x8a9450,0x6e7a3a,0xa0a060]:[0x3e6e2e,0x4e8a3a,0x2e5a24]),1400);
 if(!sec)pool('fanjan',CROIX506,mat506('fanjan',[0x4a7a32,0x5a8a3e,0x2e4a1e]),260);
 // les arbres de la région (sans le fanjan en 3D, trop lourd : il est peint)
 const ess=(R.arb||[]).filter(n=>n!=='plante_fanjan').slice(0,3);V.arb=[];
 ess.forEach(n=>{arbGeo153(n).then(G=>{if(INC!==I)return;const parts=G.map(o=>{const ms=(Array.isArray(o.mat)?o.mat:[o.mat]).map(m=>pres506(m.clone(),2.4));const im=new THREE.InstancedMesh(o.ge,ms.length>1?ms:ms[0],400);im.count=0;im.userData.v506=1;im.frustumCulled=false;I.S3.add(im);return im});V.arb.push({n,parts});V.cell=null}).catch(()=>{})});
 // les plantes posées par les autres passes, elles aussi, s'effacent près de la caméra
 try{I.S3.traverse(o=>{if(o.isInstancedMesh&&!o.userData.v506&&o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>pres506(m,2.2))})}catch(e){}
 const C=16,RAY=5,M=new THREE.Matrix4(),P=new THREE.Vector3(),Q=new THREE.Quaternion(),S=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0);
 const pose=(pl,x,z,h,w,r)=>{if(!pl||pl.im.count>=pl.n)return;M.compose(P.set(x,I.hAt(x,z)-.06,z),Q.setFromAxisAngle(Y,r),S.set(w,h,w));pl.im.setMatrixAt(pl.im.count++,M)};
 V.maj=()=>{const hr=I.h;if(!hr||hr.x==null)return;const cx=Math.floor(hr.x/C),cz=Math.floor(hr.z/C),key=cx+','+cz;if(V.cell===key)return;V.cell=key;
  for(const k in V.pools)V.pools[k].im.count=0;const AR=V.arb.map(a=>({a,L:[]}));
  for(let i=-RAY;i<=RAY;i++)for(let j=-RAY;j<=RAY;j++){if(i*i+j*j>RAY*RAY+1)continue;const gx=cx+i,gz=cz+j,s0=gx*7919+gz*104729;const loin=Math.hypot(i,j);
   const DN=I.dens506||1,nh=Math.round((loin>3.5?14:30)*DN);for(let q=0;q<nh;q++){const x=(gx+h506(s0+q*3.1))*C,z=(gz+h506(s0+q*5.7))*C;if(!libre(x,z,0))continue;const t=.5+h506(s0+q*9.3)*.7;pose(V.pools.herbe,x,z,t*(sec?1.1:.9),t*1.3,q)}
   const nf=Math.floor(h506(s0+.7)*(sec?3:7)*DN);for(let q=0;q<nf;q++){const x=(gx+h506(s0+q*11.3+1))*C,z=(gz+h506(s0+q*13.9+2))*C;if(!libre(x,z,.5))continue;const t=.8+h506(s0+q*2.2)*.9;pose(V.pools.fougere,x,z,t,t*1.6,q)}
   const na=Math.floor(h506(s0+.3)*(sec?5:4)*DN);for(let q=0;q<na;q++){const x=(gx+h506(s0+q*17.3+3))*C,z=(gz+h506(s0+q*19.1+4))*C;if(!libre(x,z,.8))continue;const t=1.3+h506(s0+q*4.4)*1.4;pose(V.pools.arbuste,x,z,t,t*1.1,q)}
   if(V.pools.fanjan){const nj=h506(s0+.9)<(R.n==='hauts'?.8:.45)?1+Math.floor(h506(s0+1.9)*2):0;for(let q=0;q<nj;q++){const x=(gx+h506(s0+q*23.3+5))*C,z=(gz+h506(s0+q*29.7+6))*C;if(!libre(x,z,1))continue;const t=3.5+h506(s0+q*6.1)*2.5;pose(V.pools.fanjan,x,z,t,t*.9,q)}}
   if(AR.length){const nt=Math.floor(h506(s0+.5)*(sec?2:3.2)*Math.sqrt(DN));for(let q=0;q<nt;q++){const x=(gx+h506(s0+q*31.1+7))*C,z=(gz+h506(s0+q*37.3+8))*C;if(!libre(x,z,2.5))continue;const A=AR[(q+gx+gz+999)%AR.length];A.L.push([x,z,(sec?5:6.5)*(.75+h506(s0+q*8.8)*.6),q*2.3+gx])}}}
  AR.forEach(({a,L})=>a.parts.forEach(im=>{im.count=0;L.forEach(([x,z,t,r])=>{if(im.count>=400)return;M.compose(P.set(x,I.hAt(x,z)-.08,z),Q.setFromAxisAngle(Y,r),S.set(t,t,t));im.setMatrixAt(im.count++,M)});im.instanceMatrix.needsUpdate=true}));
  for(const k in V.pools)V.pools[k].im.instanceMatrix.needsUpdate=true};
 V.maj()}
setInterval(()=>{try{if(typeof INC==='undefined'||!INC||!INC.S3)return;if(!INC.v506){if(INC.h&&INC.h.root)veg506(INC);return}INC.v506.maj()}catch(e){}},400);
