// ===== p484 : les îles fantômes (p402) ont un vrai relief. Elles étaient faites de trois formes posées l'une sur l'autre (un disque
// de sable, un cône, une boule verte aplatie) : de loin, des pièces montées. Maintenant chaque île est un relief : une côte découpée,
// une plage, un récif turquoise, des pentes vertes ravinées, une crête de roche nue. Elles gardent leur scintillement de mirage :
// 🎮 dans le jeu, on les voit jusqu'au cyclone de 1730 ; ✅ en vrai, elles n'ont jamais existé. =====
function bruit484(x,y,s){const f=(a,b)=>{const n=Math.sin(a*127.1+b*311.7+s*74.7)*43758.5453;return n-Math.floor(n)};const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
 return (f(xi,yi)*(1-u)+f(xi+1,yi)*u)*(1-v)+(f(xi,yi+1)*(1-u)+f(xi+1,yi+1)*u)*v}
function fbm484(x,y,s){let t=0,a=.5,f=1;for(let i=0;i<4;i++){t+=a*bruit484(x*f,y*f,s+i*13);a*=.5;f*=2.1}return t}
ile402=function(r,haut,vert){const g=new THREE.Group(),graine=r*97.3,N=110,R=r*1.15,H=haut*.5;
 const geo=new THREE.PlaneGeometry(2*R,2*R,N,N).rotateX(-Math.PI/2),pos=geo.attributes.position,col=new Float32Array(pos.count*3),C=new THREE.Color(),U=new Float32Array(pos.count);
 const cv=new THREE.Color(vert),sable=new THREE.Color(0xdcc898),roc=new THREE.Color(0x6a6258),recif=new THREE.Color(0x4fb0a8);
 const pics=[[0,0,1],[.35,-.2,.7],[-.3,.3,.6]].map(([a,b,k])=>[a+.2*(fbm484(a+7,b,graine)-.5),b+.2*(fbm484(a,b+7,graine)-.5),k]);
 for(let i=0;i<pos.count;i++){const x=pos.getX(i)/r,z=pos.getZ(i)/r,th=Math.atan2(z,x),d=Math.hypot(x,z);
  const bord=.78+.5*(fbm484(Math.cos(th)*1.6+3,Math.sin(th)*1.6+3,graine)-.5);const u=d/bord;U[i]=u;let h;
  if(u>=.97)h=H*.004*Math.max(0,1.06-u);else{let m=0;pics.forEach(([px,pz,k])=>{const dd=Math.hypot(x-px,z-pz)/bord;m=Math.max(m,k*Math.max(0,1-dd*1.25))});
   const rav=fbm484(x*4.5,z*4.5,graine+9),ar=1-Math.abs(fbm484(x*1.8,z*1.8,graine+5)-.5)*2;h=H*(.03+Math.pow(Math.min(1,(1-u)*1.6),1.2)*(.25+.75*Math.pow(m,1.3))*(.65+.45*rav)*(.8+.25*ar))}
  pos.setY(i,h);
  if(u>.97)C.copy(recif);else if(u>.86)C.copy(sable);else{const k=h/H;C.copy(cv).lerp(roc,Math.min(1,Math.max(0,(k-.5)*2.2)));C.multiplyScalar(.82+.35*fbm484(x*6,z*6,graine+2))}
  col[i*3]=C.r;col[i*3+1]=C.g;col[i*3+2]=C.b}
 // on ne garde que l'île et son récif : plus de carré de mer autour
 const idx=geo.index.array,keep=[];for(let t=0;t<idx.length;t+=3){const a=idx[t],b=idx[t+1],c=idx[t+2];if(Math.min(U[a],U[b],U[c])<1.05)keep.push(a,b,c)}geo.setIndex(keep);
 geo.setAttribute('color',new THREE.BufferAttribute(col,3));geo.computeVertexNormals();
 const m=new THREE.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.92,flatShading:true});g.add(new THREE.Mesh(geo,m));
 g.userData.mat=[m];return g};
