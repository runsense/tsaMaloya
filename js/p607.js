// ===== p607 : les commandos et l'espion entrent DANS les bâtiments =====
// Les pièces fermées des cartes d'infiltration n'étaient que des murs autour de la terre battue. Maintenant chaque pièce a :
//  · un sol (planches dans les maisons de chaux, dalles de basalte dans les batteries et magasins de pierre, paille dans les
//    enclos de pieux) ;
//  · son mobilier, selon le lieu : barils de poudre, piles de boulets et râtelier de fusils dans une batterie ; lit, table,
//    banc et coffre dans une maison ; sacs, caisses et jarres dans un magasin ; nattes, jarres et foyer dans une case ;
//  · un toit, qui s'efface quand l'un des vôtres approche ou entre (on voit alors l'intérieur), et revient quand il s'éloigne ;
//  · la nuit, une chandelle qui éclaire la pièce.
// Le mobilier est posé le long des murs, jamais devant une porte ni sur l'objectif. 🎮 Tout le mobilier.
function pieces607(MP,depart){const RW=MP[0].length,RH=MP.length,mur=c=>c==='#',porte=c=>c==='='||c==='D',vu=new Set(),cle=(x,y)=>x+','+y;
 const file=depart.filter(([x,y])=>MP[y]&&MP[y][x]&&!mur(MP[y][x])).map(p=>p.slice());file.forEach(p=>vu.add(cle(...p)));
 while(file.length){const [x,y]=file.shift();for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=RW||Y>=RH)continue;const c=MP[Y][X];if(mur(c)||porte(c)||vu.has(cle(X,Y)))continue;vu.add(cle(X,Y));file.push([X,Y])}}
 const P=[],pris=new Set();for(let y=0;y<RH;y++)for(let x=0;x<RW;x++){const c=MP[y][x];if(mur(c)||porte(c)||vu.has(cle(x,y))||pris.has(cle(x,y)))continue;
  const T=[],f=[[x,y]];pris.add(cle(x,y));while(f.length){const [a,b]=f.pop();T.push([a,b]);for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=a+u,Y=b+v;if(X<0||Y<0||X>=RW||Y>=RH)continue;const c2=MP[Y][X];if(mur(c2)||porte(c2)||vu.has(cle(X,Y))||pris.has(cle(X,Y)))continue;pris.add(cle(X,Y));f.push([X,Y])}}
  if(T.length>=2&&T.length<=80)P.push(T)}return P}
function tex607(k){tex607.c=tex607.c||{};if(tex607.c[k])return tex607.c[k];const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
 if(k==='planches'){g.fillStyle='#8a6a44';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8){g.fillStyle='hsl(30,32%,'+(30+Math.random()*10)+'%)';g.fillRect(0,y,64,7);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,y+7,64,1);g.fillRect((y*7)%64,y,1,7)}}
 else if(k==='dalles'){g.fillStyle='#4a4642';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=16)for(let x=0;x<64;x+=16){g.fillStyle='hsl(30,4%,'+(26+Math.random()*10)+'%)';g.fillRect(x+1,y+1,14,14)}}
 else{g.fillStyle='#b8a060';g.fillRect(0,0,64,64);g.strokeStyle='rgba(90,70,30,.5)';for(let i=0;i<80;i++){const x=Math.random()*64,y=Math.random()*64,a=Math.random()*3;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*9,y+Math.sin(a)*9);g.stroke()}}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return tex607.c[k]=t}
function meuble607(k,T){const g=new THREE.Group(),L=c=>new THREE.MeshLambertMaterial({color:c}),bois=L(0x6a4a2a),add=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};const s=T/2.4;
 if(k==='baril'){add(new THREE.CylinderGeometry(.32*s,.36*s,.8*s,10),bois,0,.4*s,0);[.15,.65].forEach(y=>add(new THREE.TorusGeometry(.35*s,.025*s,4,12),L(0x2a2a2a),0,y*s,0).rotation.x=Math.PI/2)}
 else if(k==='boulets'){const m=L(0x1e1e20);let n=0;for(let l=0;l<3;l++)for(let i=0;i<3-l;i++)for(let j=0;j<3-l;j++){add(new THREE.SphereGeometry(.13*s,7,5),m,(i-(2-l)/2)*.27*s,(.13+l*.22)*s,(j-(2-l)/2)*.27*s);n++}}
 else if(k==='ratelier'){add(new THREE.BoxGeometry(1.4*s,.08*s,.25*s),bois,0,1*s,0);add(new THREE.BoxGeometry(1.4*s,.08*s,.25*s),bois,0,.3*s,0);for(let i=0;i<5;i++){const f=add(new THREE.CylinderGeometry(.025*s,.035*s,1.3*s,5),L(0x3a3a3a),-.55*s+i*.27*s,.75*s,0);f.rotation.z=.08}}
 else if(k==='caisse'){add(new THREE.BoxGeometry(.7*s,.6*s,.7*s),L(0x8a6a40),0,.3*s,0);add(new THREE.BoxGeometry(.72*s,.06*s,.72*s),bois,0,.6*s,0)}
 else if(k==='sacs'){for(let i=0;i<3;i++){const o=add(new THREE.SphereGeometry(.3*s,8,6),L(0xc8b48a),(i-1)*.45*s,.22*s,0);o.scale.y=.65}const o=add(new THREE.SphereGeometry(.3*s,8,6),L(0xc8b48a),0,.6*s,0);o.scale.y=.65}
 else if(k==='jarre'){add(new THREE.SphereGeometry(.3*s,10,8),L(0x9a5a34),0,.35*s,0).scale.y=1.2;add(new THREE.CylinderGeometry(.13*s,.16*s,.15*s,8),L(0x8a4a28),0,.75*s,0)}
 else if(k==='table'){add(new THREE.BoxGeometry(1.3*s,.08*s,.8*s),bois,0,.78*s,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>add(new THREE.BoxGeometry(.07*s,.76*s,.07*s),bois,a*.58*s,.38*s,b*.33*s));add(new THREE.CylinderGeometry(.05*s,.06*s,.16*s,6),L(0xf0e8d0),.3*s,.9*s,0);add(new THREE.CylinderGeometry(.18*s,.18*s,.03*s,10),L(0xd8d0c0),-.3*s,.83*s,.1*s)}
 else if(k==='banc'){add(new THREE.BoxGeometry(1.3*s,.06*s,.32*s),bois,0,.42*s,0);[-1,1].forEach(a=>add(new THREE.BoxGeometry(.06*s,.4*s,.28*s),bois,a*.55*s,.2*s,0))}
 else if(k==='lit'){add(new THREE.BoxGeometry(1.0*s,.35*s,1.9*s),bois,0,.25*s,0);add(new THREE.BoxGeometry(.92*s,.12*s,1.8*s),L(0xe8e0cc),0,.48*s,0);add(new THREE.BoxGeometry(.6*s,.1*s,.3*s),L(0xf4f0e4),0,.58*s,-.7*s);add(new THREE.BoxGeometry(1.0*s,.8*s,.08*s),bois,0,.5*s,-.95*s)}
 else if(k==='coffre'){add(new THREE.BoxGeometry(.9*s,.5*s,.55*s),L(0x5a3820),0,.25*s,0);add(new THREE.CylinderGeometry(.28*s,.28*s,.9*s,10,1,false,0,Math.PI),L(0x5a3820),0,.5*s,0).rotation.z=Math.PI/2;add(new THREE.BoxGeometry(.12*s,.14*s,.04*s),L(0xc8a040),0,.45*s,.29*s)}
 else if(k==='natte'){add(new THREE.BoxGeometry(1.0*s,.03*s,1.8*s),new THREE.MeshLambertMaterial({map:tex607('paille'),color:0xd8c088}),0,.02*s,0)}
 else if(k==='foyer'){for(let i=0;i<3;i++)add(new THREE.DodecahedronGeometry(.16*s),L(0x3a3632),Math.cos(i*2.1)*.25*s,.1*s,Math.sin(i*2.1)*.25*s);add(new THREE.ConeGeometry(.15*s,.35*s,6),new THREE.MeshBasicMaterial({color:0xff9a40}),0,.2*s,0)}
 return g}
function interieurs607(C){try{const D=C.D,MP=C.MP,SC=C.SC,T=INF537.T,RW=MP[0].length,RH=MP.length,wx=x=>(x-RW/2)*T,wz=y=>(y-RH/2)*T,lieu=(D.lieu||'')+' '+(D.t||D.n||''),th=D.th||'chaux';
 const dep=C.G.h.map(h=>[Math.floor(h.x),Math.floor(h.y)]);MP.forEach((r,y)=>r.forEach((c,x)=>{if(c==='X')dep.push([x,y])}));const P=pieces607(MP,dep);const toits=[];
 const style=/batterie|poudr|canon|fort|redoute/i.test(lieu)?'batterie':th==='pieux'?'case':/magasin|entrep|négrier|negrier|port|douane|moka|café|cale/i.test(lieu)?'magasin':th==='pierre'?'magasin':'maison';
 const sol={batterie:'dalles',magasin:'dalles',case:'paille',maison:'planches'}[style],LISTE={batterie:['baril','baril','boulets','ratelier','caisse','baril','boulets'],magasin:['sacs','caisse','baril','jarre','sacs','caisse','jarre'],case:['natte','jarre','foyer','natte','jarre'],maison:['lit','table','banc','coffre','jarre','table']}[style];
 P.forEach((Tl,pi)=>{const g=new THREE.Group();g.userData.int607=1;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
  Tl.forEach(([x,y])=>{x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);const f=new THREE.Mesh(new THREE.PlaneGeometry(T,T),new THREE.MeshLambertMaterial({map:tex607(sol)}));f.rotation.x=-Math.PI/2;f.position.set(wx(x)+T/2,.03,wz(y)+T/2);g.add(f)});
  // le mobilier contre les murs : une case libre ('.'), qui touche un mur, pas devant une porte
  const libre=([x,y])=>MP[y][x]==='.'&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>(MP[y+b]||[])[x+a]==='#')&&![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>/[=D]/.test((MP[y+b]||[])[x+a]||''));
  const C2=Tl.filter(libre);let n=0;for(let i=0;i<C2.length&&n<Math.min(LISTE.length,Math.ceil(Tl.length*.45));i+=1+(i%2)){const [x,y]=C2[i],k=LISTE[(n+pi)%LISTE.length],m=meuble607(k,T);
   let ax=0,az=0;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{if((MP[y+b]||[])[x+a]==='#'){ax+=a;az+=b}});m.position.set(wx(x)+T/2+ax*T*.22,0,wz(y)+T/2+az*T*.22);m.rotation.y=Math.atan2(-ax,-az);g.add(m);n++}
  if(D.nuit){const l=new THREE.PointLight(0xffb060,1.2,T*4);l.position.set(wx((x0+x1)/2)+T/2,2.2,wz((y0+y1)/2)+T/2);g.add(l)}
  // le toit, sur toute la pièce (murs compris)
  const W=(x1-x0+3)*T,Dp=(y1-y0+3)*T,cx=wx((x0+x1)/2)+T/2,cz=wz((y0+y1)/2)+T/2,mt=new THREE.MeshLambertMaterial({map:style==='case'?tex607('paille'):null,color:style==='case'?0xd0b070:style==='maison'?0x8a3a26:0x5a5650,transparent:true,opacity:.95,depthWrite:true});
  const toit=new THREE.Mesh(new THREE.ConeGeometry(1,1,4,1),mt);toit.rotation.y=Math.PI/4;toit.scale.set(W*.72,1.8,Dp*.72);toit.position.set(cx,3.6,cz);g.add(toit);toits.push({m:toit,mat:mt,x0:wx(x0)-T,x1:wx(x1)+2*T,z0:wz(y0)-T,z1:wz(y1)+2*T,o:.95});
  SC.add(g)});
 C.int607={n:P.length,style};
 // le toit s'efface quand l'un des vôtres est dedans ou tout près
 const tick=()=>{if(INF537.cur!==C||C.G.fini&&!C.G.h)return;try{toits.forEach(t=>{const pres=C.G.h.some(h=>{const X=wx(h.x),Z=wz(h.y);return X>t.x0-T*1.5&&X<t.x1+T*1.5&&Z>t.z0-T*1.5&&Z<t.z1+T*1.5});const cible=pres?.08:.95;t.o+=(cible-t.o)*.15;t.mat.opacity=t.o;t.m.visible=t.o>.04;t.mat.depthWrite=t.o>.9})}catch(e){}requestAnimationFrame(tick)};requestAnimationFrame(tick)}catch(e){console.warn('p607',e)}}
{const i0=infil537;infil537=function(src,k,fin){const C=i0.apply(this,arguments);try{if(C&&C.SC&&C.MP&&C.G)interieurs607(C)}catch(e){console.warn('p607',e)}return C}}
