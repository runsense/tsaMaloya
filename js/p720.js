// ===== p720 (v717) : les gares de Saint-Denis et de la Grande Chaloupe, d'après les cartes postales =====
// « l'ancienne gare de Saint-Denis existe encore, c'est un patrimoine historique de l'île » (28/12), puis dix-sept photos d'époque.
// Saint-Denis (cartes « La Gare – vue intérieure / vue extérieure ») : deux pavillons à étage, toit à quatre pans en bardeaux, galerie
// à balcon de fer à l'étage côté quai, murs sombres à chaînes d'angle et encadrements clairs, bandeau « S. DENIS » ; entre les deux,
// un corps central plus bas, à deux pans, avec ses portes en plein cintre. La notice de l'inventaire archéologique confirme : basalte
// taillé, corps central (1882) à deux pans et cinq portes côté quai, ailes (1883) à quatre pans et trois portes chacune, auvent sur six
// colonnes côté rue. 🎮 Le voyage du jeu a lieu en février 1882 : les ailes sont montrées telles qu'on les connaît, un an en avance.
// La Grande Chaloupe (carte « En attendant le train ») : petite gare de moellons de basalte à joints clairs, chaînes d'angle et
// encadrements de pierre claire, pignon sur la voie, toit débordant à lambrequins, plaque « GRANDE CHALOUPE ».
// ❓ Dimensions et teintes : estimées d'après les photos (noir et blanc).
function tex720(w,h,f,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx||1,ry||1);try{t.encoding=THREE.sRGBEncoding}catch(e){}return t}
const M720={};
function mat720(){if(M720.ok)return M720;const T=THREE;M720.ok=1;
 M720.taille=(rx,ry)=>new T.MeshLambertMaterial({map:tex720(256,256,(x,w,h)=>{x.fillStyle='#a9a294';x.fillRect(0,0,w,h);const H=32;for(let r=0;r<8;r++){let X=-(r%2)*30;while(X<w){const L=44+Math.random()*30,v=62+Math.random()*26|0;x.fillStyle='rgb('+v+','+(v+2)+','+(v+6)+')';x.fillRect(X+2,r*H+2,L-4,H-4);for(let i=0;i<12;i++){x.fillStyle='rgba(0,0,0,'+Math.random()*.16+')';x.fillRect(X+2+Math.random()*(L-6),r*H+2+Math.random()*(H-6),2+Math.random()*5,1+Math.random()*3)}X+=L}}},rx,ry)});
 // les moellons : pierres de toutes formes, joints clairs (la Grande Chaloupe)
 M720.moellon=(rx,ry)=>new T.MeshLambertMaterial({map:tex720(256,256,(x,w,h)=>{x.fillStyle='#d8d2c4';x.fillRect(0,0,w,h);for(let i=0;i<150;i++){const cx=Math.random()*w,cy=Math.random()*h,r=10+Math.random()*13,n=5+(Math.random()*3|0),v=52+Math.random()*34|0;x.fillStyle='rgb('+v+','+(v+1)+','+(v+5)+')';for(const [ox,oy] of [[0,0],[w,0],[-w,0],[0,h],[0,-h]]){x.beginPath();for(let k=0;k<n;k++){const a=k/n*6.283+i,rr=r*(.7+((i*7+k*13)%10)/25);x[k?'lineTo':'moveTo'](cx+ox+Math.cos(a)*rr,cy+oy+Math.sin(a)*rr)}x.closePath();x.fill()}}},rx,ry)});
 M720.bard=(rx,ry)=>new T.MeshLambertMaterial({map:tex720(256,256,(x,w,h)=>{x.fillStyle='#6f6558';x.fillRect(0,0,w,h);for(let r=0;r<16;r++)for(let c=0;c<13;c++){const v=96+Math.random()*34|0;x.fillStyle='rgb('+v+','+(v-10)+','+(v-22)+')';x.fillRect(c*22-(r%2)*11+1,r*16+1,20,14);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(c*22-(r%2)*11+1,r*16+13,20,2)}},rx||5,ry||3),side:T.DoubleSide});
 M720.pierre=new T.MeshLambertMaterial({color:0xd9d1bf});M720.bois=new T.MeshLambertMaterial({color:0x4d5a3c});M720.bois2=new T.MeshLambertMaterial({color:0x3e4a30});M720.sombre=new T.MeshLambertMaterial({color:0x2a2622});M720.blanc=new T.MeshLambertMaterial({color:0xe6dfcf});M720.fer=new T.MeshLambertMaterial({color:0x34363a});M720.enduit=new T.MeshLambertMaterial({color:0x6d6a66});M720.enduitS=new T.MeshLambertMaterial({color:0x4a4744});return M720}
// une baie : en plein cintre ou droite, encadrement clair, vantaux ou persiennes
function baie720(G,x,y0,z,sens,o){const T=THREE,m=mat720(),l=o.l||1.4,hd=o.h||2.6,B=new T.Group();B.position.set(x,y0,z);B.rotation.y=sens*Math.PI/2;G.add(B);const f=(L,H,arc)=>{const s=new T.Shape();s.moveTo(-L/2,0);s.lineTo(-L/2,H);if(arc)s.absarc(0,H,L/2,Math.PI,0,true);else s.lineTo(L/2,H);s.lineTo(L/2,0);s.lineTo(-L/2,0);return s};
 const ce=new T.Mesh(new T.ExtrudeGeometry(f(l+.44,hd+(o.arc?0:.22),o.arc),{depth:.1,bevelEnabled:false}),m.pierre);if(!o.porte)ce.position.y=-.2;B.add(ce);const fo=new T.Mesh(new T.ExtrudeGeometry(f(l,hd,o.arc),{depth:.06,bevelEnabled:false}),m.sombre);fo.position.z=.07;B.add(fo);
 [-1,1].forEach(c=>{const v=new T.Mesh(new T.BoxGeometry(l/2-.05,hd-.05,.05),m.bois);v.position.set(c*l/4,hd/2,.15);B.add(v);const n=o.porte?3:2;for(let i=0;i<n;i++){const pn=new T.Mesh(new T.BoxGeometry(l/2-.24,(hd-.4)/n-.1,.03),m.bois2);pn.position.set(c*l/4,.2+(i+.5)*(hd-.3)/n,.185);B.add(pn)}});
 if(o.porte){const se=new T.Mesh(new T.BoxGeometry(l+.6,.16,.5),m.pierre);se.position.set(0,-.08,.25);B.add(se)}else{const ap=new T.Mesh(new T.BoxGeometry(l+.6,.12,.22),m.pierre);ap.position.set(0,-.26,.1);B.add(ap)}}
function plaque720(txt,L,H){const T=THREE,t=tex720(512,96,(x,w,h)=>{x.fillStyle='#e9e2d0';x.fillRect(0,0,w,h);x.strokeStyle='#3a342c';x.lineWidth=5;x.strokeRect(4,4,w-8,h-8);x.fillStyle='#2a2622';x.font='bold 54px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,w/2,h/2+3)});t.wrapS=t.wrapT=T.ClampToEdgeWrapping;return new T.Mesh(new T.PlaneGeometry(L,H),new T.MeshBasicMaterial({map:t}))}
function toit4_720(G,lx,lz,y,h,dv){const T=THREE,m=mat720(),c=new T.Mesh(new T.ConeGeometry(Math.SQRT1_2,1,4,1),m.bard(3,2));c.rotation.y=Math.PI/4;const g=new T.Group();g.add(c);g.scale.set(lx+2*dv,h,lz+2*dv);g.position.y=y+h/2;G.add(g);return g}
function gareSD720(g){const T=THREE,m=mat720(),G=new T.Group();G.position.set(-10.4,-.25,0);g.add(G);G.userData.gare720=1;const P=7.2;/* profondeur */
 // ---- un pavillon à étage (aile) ----
 const pav=(zc,cote)=>{const L=9,H=7.6,A=new T.Group();A.position.z=zc;G.add(A);const corps=new T.Mesh(new T.BoxGeometry(P,H,L),m.enduitS);corps.position.y=H/2;A.add(corps);
  const sou=new T.Mesh(new T.BoxGeometry(P+.2,.7,L+.2),m.moellon(3,.3));sou.position.y=.35;A.add(sou);
  // chaînes d'angle, bandeau d'étage, corniche : clairs
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{const ch=new T.Mesh(new T.BoxGeometry(.5,H,.5),m.blanc);ch.position.set(a*(P/2-.2),H/2,b*(L/2-.2));A.add(ch)});
  const ban=new T.Mesh(new T.BoxGeometry(P+.12,.55,L+.12),m.blanc);ban.position.y=3.75;A.add(ban);const cor=new T.Mesh(new T.BoxGeometry(P+.3,.3,L+.3),m.blanc);cor.position.y=H;A.add(cor);
  toit4_720(A,P,L,H+.1,3.1,.75);const ep=new T.Mesh(new T.CylinderGeometry(.05,.07,.9,6),m.sombre);ep.position.y=H+3.5;A.add(ep);
  // côté quai : ✅ trois portes en plein cintre au rez-de-chaussée ; à l'étage, la galerie à balcon de fer
  for(let i=0;i<3;i++)baie720(A,P/2,.45,-L/2+L*(i+.5)/3,1,{arc:1,porte:1,l:1.3,h:2.35});
  const bal=new T.Mesh(new T.BoxGeometry(1.25,.14,L-.4),m.sombre);bal.position.set(P/2+.62,4.05,0);A.add(bal);const lis=new T.Mesh(new T.BoxGeometry(.06,.06,L-.4),m.fer);lis.position.set(P/2+1.22,5.05,0);A.add(lis);
  for(let i=0;i<=18;i++){const br=new T.Mesh(new T.BoxGeometry(.04,1,.04),m.fer);br.position.set(P/2+1.22,4.55,-(L-.4)/2+i*(L-.4)/18);A.add(br)}
  for(let i=0;i<5;i++){const z=-(L-.6)/2+i*(L-.6)/4,co=new T.Mesh(new T.BoxGeometry(.07,.07,1.5),m.fer);co.position.set(P/2+.6,3.55,z);co.rotation.y=Math.PI/2;co.rotation.z=.75;A.add(co);const po=new T.Mesh(new T.BoxGeometry(.1,3.3,.1),m.sombre);po.position.set(P/2+1.2,5.75,z);A.add(po)}
  const av=new T.Mesh(new T.BoxGeometry(1.7,.1,L),m.bard(3,1));av.position.set(P/2+.75,7.35,0);av.rotation.z=-.14;A.add(av);
  for(let i=0;i<4;i++)baie720(A,P/2,4.3,-L/2+L*(i+.5)/4,1,{porte:1,l:1.1,h:2.4});
  // pignon du bout : deux fenêtres par niveau, et le nom de la gare sur le bandeau
  [.45+.9,4.6].forEach(y=>[-1.6,1.6].forEach(x=>baie720(A,x,y,cote*L/2,cote>0?0:2,{l:1.1,h:1.9,arc:y<3})));
  const pl=plaque720('S. DENIS',3.4,.5);pl.position.set(0,3.75,cote*(L/2+.08));pl.rotation.y=cote>0?0:Math.PI;A.add(pl);
  // côté rue : fenêtres
  [.45+.9,4.6].forEach(y=>[-2.6,0,2.6].forEach(z=>baie720(A,-P/2,y,z,-1,{l:1.1,h:1.9,arc:y<3})))};
 // ---- le corps central (✅ 1882), plus bas, à deux pans ----
 const Lc=13,Hc=4.4;const cc=new T.Mesh(new T.BoxGeometry(P-.6,Hc,Lc),m.enduitS);cc.position.y=Hc/2;G.add(cc);const sc=new T.Mesh(new T.BoxGeometry(P-.4,.7,Lc),m.moellon(4,.3));sc.position.y=.35;G.add(sc);
 const hT=2.3,dv=.6,W=(P-.6)/2+dv;[-1,1].forEach(c=>{const pan=new T.Mesh(new T.BoxGeometry(Math.hypot(W,hT)+.1,.12,Lc),m.bard(4,2));pan.position.set(c*W/2,Hc+hT/2+.05,0);pan.rotation.z=-c*Math.atan2(hT,W);G.add(pan)});
 for(let i=0;i<5;i++)baie720(G,(P-.6)/2,.45,-Lc/2+Lc*(i+.5)/5,1,{arc:1,porte:1,l:1.3,h:2.5});
 const mq=new T.Mesh(new T.BoxGeometry(2.2,.1,Lc),m.bard(4,1));mq.position.set((P-.6)/2+1,3.75,0);mq.rotation.z=-.16;G.add(mq);for(let i=0;i<5;i++){const co=new T.Mesh(new T.BoxGeometry(.06,.06,1.9),m.fer);co.position.set((P-.6)/2+.8,3.2,-Lc/2+.6+i*(Lc-1.2)/4);co.rotation.y=Math.PI/2;co.rotation.z=.55;G.add(co)}
 // ✅ côté rue : trois portes et deux fenêtres, sous un auvent porté par six colonnes
 [1,0,1,0,1].forEach((p,i)=>baie720(G,-(P-.6)/2,p?.45:1.5,-Lc/2+Lc*(i+.5)/5,-1,{arc:1,porte:!!p,l:1.3,h:p?2.5:1.6}));
 const auv=new T.Mesh(new T.BoxGeometry(3,.1,Lc),m.bard(4,1));auv.position.set(-(P-.6)/2-1.4,3.7,0);auv.rotation.z=.16;G.add(auv);for(let i=0;i<6;i++){const col=new T.Mesh(new T.CylinderGeometry(.1,.12,3.3,10),m.blanc);col.position.set(-(P-.6)/2-2.7,1.8,-(Lc-1)/2+i*(Lc-1)/5);G.add(col)}
 pav(-(Lc/2+4.5),-1);pav(Lc/2+4.5,1);
 // la grille et ses piliers, au bout du quai (carte « vue extérieure »)
 [-1,1].forEach(c=>{for(let i=0;i<4;i++){const pi=new T.Mesh(new T.BoxGeometry(.5,1.9,.5),m.blanc);pi.position.set(P/2+.4-i*2.6,.95,c*(Lc/2+9+1.2));G.add(pi)}const mu=new T.Mesh(new T.BoxGeometry(8.3,.7,.35),m.moellon(3,.25));mu.position.set(P/2-3.5,.35,c*(Lc/2+9+1.2));G.add(mu);for(let i=0;i<26;i++){const b=new T.Mesh(new T.BoxGeometry(.04,1.1,.04),m.fer);b.position.set(P/2+.2-i*.3,1.25,c*(Lc/2+9+1.2));G.add(b)}});
 const degage=()=>{try{g.children.forEach(o=>{if(!o.isInstancedMesh)return;const M=new T.Matrix4(),p=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3();let ch=0;for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);M.decompose(p,q,s);if(Math.max(s.x,s.y,s.z)<2)continue;if(p.x>-10.4-P/2-5&&p.x<-10.4+P/2+2&&Math.abs(p.z)<19){p.x=-10.4-P/2-7-Math.random()*9;M.compose(p,q,s);o.setMatrixAt(i,M);ch++}}if(ch)o.instanceMatrix.needsUpdate=true})}catch(e){}};[600,2000,5000,9000].forEach(d=>setTimeout(degage,d));return G}
function gareGC720(g){const T=THREE,m=mat720(),G=new T.Group();G.position.set(-9.6,-.25,0);g.add(G);G.userData.gare720=2;const L=7,P=6,H=4.6,hT=2.6,dv=1.3;
 // le pignon donne sur la voie : le faîtage est perpendiculaire au quai
 const corps=new T.Mesh(new T.BoxGeometry(P,H,L),m.moellon(2,1.5));corps.position.y=H/2;G.add(corps);
 const s=new T.Shape();s.moveTo(-L/2,0);s.lineTo(0,hT);s.lineTo(L/2,0);s.lineTo(-L/2,0);const pg=new T.ExtrudeGeometry(s,{depth:P,bevelEnabled:false});const pig=new T.Mesh(pg,new T.MeshLambertMaterial({color:0x5f6066}));pig.rotation.y=Math.PI/2;pig.position.set(-P/2,H,0);G.add(pig);
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{for(let i=0;i<9;i++){const ch=new T.Mesh(new T.BoxGeometry(i%2?.62:.42,H/9-.03,i%2?.42:.62),m.pierre);ch.position.set(a*(P/2-.12),(i+.5)*H/9,b*(L/2-.12));G.add(ch)}});
 const W=L/2+dv;[-1,1].forEach(c=>{const pan=new T.Mesh(new T.BoxGeometry(P+2*dv,.12,Math.hypot(W,hT+hT*dv/(L/2))+.1),m.bard(3,2));pan.position.set(0,H+hT/2-hT*dv/(L/2)/2+.12,c*W/2);pan.rotation.x=c*Math.atan2(hT,L/2);G.add(pan);
  // les lambrequins : une frise de petites dents de bois sous la rive, côté voie et côté cour
  [-1,1].forEach(f=>{for(let i=0;i<14;i++){const t=(i+.5)/14,d=new T.Mesh(new T.ConeGeometry(.13,.3,3),m.blanc);d.rotation.x=Math.PI;d.position.set(f*(P/2+dv-.03),H+hT*(1-t)-hT*dv/(L/2)*t-.12,c*W*t);G.add(d)}})});
 // sur le pignon côté voie : la porte, la plaque, la petite fenêtre du comble
 baie720(G,P/2,.3,0,1,{porte:1,l:1.5,h:2.7,arc:0});const pl=plaque720('GRANDE CHALOUPE',3.6,.46);pl.rotation.y=Math.PI/2;pl.position.set(P/2+.07,3.75,0);G.add(pl);baie720(G,P/2,H+.35,0,1,{l:1.2,h:.8,arc:1});
 [-1,1].forEach(c=>{baie720(G,0,1.3,c*L/2,c>0?0:2,{l:1.1,h:1.7});});
 // la remise, derrière (visible sur la carte) : même pierre, toit à deux pans
 const R=new T.Group();R.position.set(-1.5,0,-L/2-6.5);G.add(R);const rc=new T.Mesh(new T.BoxGeometry(5,2.8,7),m.moellon(2,1));rc.position.y=1.4;R.add(rc);[-1,1].forEach(c=>{const pan=new T.Mesh(new T.BoxGeometry(3.3,.1,7.6),m.bard(3,1));pan.position.set(c*1.45,3.45,0);pan.rotation.z=-c*.5;R.add(pan)});baie720(R,2.5,.1,0,1,{porte:1,l:1.3,h:2.1});
 const degage=()=>{try{g.children.forEach(o=>{if(!o.isInstancedMesh)return;const M=new T.Matrix4(),p=new T.Vector3(),q=new T.Quaternion(),s2=new T.Vector3();let ch=0;for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);M.decompose(p,q,s2);if(Math.max(s2.x,s2.y,s2.z)<2)continue;if(p.x>-18&&p.x<-5&&Math.abs(p.z)<16){p.x=-20-Math.random()*8;M.compose(p,q,s2);o.setMatrixAt(i,M);ch++}}if(ch)o.instanceMatrix.needsUpdate=true})}catch(e){}};[600,2000,5000,9000].forEach(d=>setTimeout(degage,d));return G}
// ===== le pont de la rivière Saint-Denis (v718), d'après les cartes postales « Pont du Chemin de fer » / « Pont métallique […] à
// l'embouchure de la Rivière St-Denis » =====
// Ce qu'on y voit : le train roule SUR les poutres (le treillis est sous la voie, pas de part et d'autre) ; poutres de fer à croix de
// Saint-André, peintes clair ; piles de pierre à chaperon pointu ; une arche de maçonnerie à un bout ; un lit large de galets presque
// à sec, un filet d'eau, des lavandières et leur linge étendu sur les pierres ; à l'embouchure, un cordon de galets puis la mer.
// ❓ Portées, hauteurs et teintes : estimées.
const PONT720={mx:[],t:0};
(function anim720(){const n=performance.now(),dt=Math.min(.05,(n-(PONT720.t||n))/1000);PONT720.t=n;if(PONT720.mx.length){if(!document.getElementById('trn452'))PONT720.mx.length=0;else PONT720.mx.forEach(m=>{try{m.update(dt)}catch(e){}})}requestAnimationFrame(anim720)})();
function pontSD720(g,TUI,pos){pos=pos||'m1';const deb=pos==='d',fin=pos==='f',T=THREE,m=mat720(),G=new T.Group();g.add(G);G.userData.gare720=3;const LIT=-6.6,fer=new T.MeshLambertMaterial({color:0xc4c9c4}),ferS=new T.MeshLambertMaterial({color:0x8d938f});
 const galets=(rx,ry)=>new T.MeshLambertMaterial({map:tex720(256,256,(x,w,h)=>{x.fillStyle='#8f8a80';x.fillRect(0,0,w,h);for(let i=0;i<420;i++){const cx=Math.random()*w,cy=Math.random()*h,r=3+Math.random()*9,v=120+Math.random()*90|0;x.fillStyle='rgb('+v+','+(v-4)+','+(v-12)+')';x.beginPath();x.ellipse(cx,cy,r,r*(.55+Math.random()*.4),Math.random()*3,0,6.3);x.fill();x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(cx+1,cy+r*.45,r*.9,r*.25,0,0,6.3);x.fill()}},rx,ry)});
 // le lit : large, plat, de galets ; il remonte vers la mer en cordon de galets (l'embouchure est presque fermée)
 const lit=new T.Mesh(new T.PlaneGeometry(112,TUI),galets(14,8));lit.rotation.x=-Math.PI/2;lit.position.set(-52,LIT,0);G.add(lit);
 const cg=new T.PlaneGeometry(16,TUI,8,6),cp=cg.attributes.position;for(let i=0;i<cp.count;i++){const u=(cp.getX(i)+8)/16;cp.setZ(i,(LIT+.0)+(-.55-LIT)*Math.min(1,Math.pow(u*1.5,1.4))+Math.sin(cp.getY(i)*.4+u*3)*.12*u)}cg.computeVertexNormals();const cordon=new T.Mesh(cg,galets(3,8));cordon.rotation.x=-Math.PI/2;cordon.position.set(11.9,0,0);G.add(cordon);
 // le filet d'eau, qui serpente, et une flaque
 const eau=new T.MeshLambertMaterial({color:0x2c5f66});/* v721 : opaque — en transparence elle sortait presque blanche */const eg=new T.PlaneGeometry(9,TUI,2,24),ep=eg.attributes.position;for(let i=0;i<ep.count;i++){ep.setX(i,ep.getX(i)*(1+.35*Math.sin(ep.getY(i)*.21+1))+3.2*Math.sin(ep.getY(i)*Math.PI*2/TUI))}const e1=new T.Mesh(eg,eau);e1.rotation.x=-Math.PI/2;e1.position.set(-15,LIT+.07,0);G.add(e1);
 const fl=new T.Mesh(new T.CircleGeometry(5,18),eau);fl.rotation.x=-Math.PI/2;fl.scale.set(1.6,1,1);fl.position.set(-38,LIT+.06,9);G.add(fl);
 // les gros galets et blocs roulés
 const im=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),new T.MeshLambertMaterial({color:0xa9a59c}),150),M=new T.Matrix4(),Q=new T.Quaternion();for(let i=0;i<150;i++){const s=.2+Math.random()*Math.random()*.9,x=-100+Math.random()*104;Q.setFromEuler(new T.Euler(Math.random()*3,Math.random()*3,Math.random()*3));M.compose(new T.Vector3(x,LIT+s*.25,(Math.random()-.5)*TUI),Q,new T.Vector3(s*1.3,s*.6,s));im.setMatrixAt(i,M)}G.add(im);
 // les deux rives : des murs de quai en moellons, de part et d'autre du lit (les tuiles voisines sont au niveau de la ville)
 [-1,1].forEach(c=>{if(!((c>0&&deb)||(c<0&&fin)))return;const mur=new T.Mesh(new T.BoxGeometry(124,-LIT+.1,1.2),m.moellon(22,1.2));mur.position.set(-46,LIT/2-.25,c*(TUI/2-.6));G.add(mur);const cour=new T.Mesh(new T.BoxGeometry(124,.25,1.5),m.pierre);cour.position.set(-46,-.42,c*(TUI/2-.6));G.add(cour)});
 // les piles de pierre, à chaperon pointu, et leurs avant-becs
 const zp=[-22.5,-7.5,7.5,22.5].filter(z=>!(deb&&z>20));zp.forEach(z=>{const H=-LIT-2.95,pi=new T.Mesh(new T.BoxGeometry(4.6,H,2.3),m.taille(2,2.4));pi.position.set(0,LIT+H/2,z);G.add(pi);const so=new T.Mesh(new T.BoxGeometry(5,.5,2.7),m.taille(2,.3));so.position.set(0,LIT+.25,z);G.add(so);
  const ch=new T.Mesh(new T.BoxGeometry(4.9,.28,2.6),m.pierre);ch.position.set(0,LIT+H+.14,z);G.add(ch);[-1,1].forEach(c=>{const bec=new T.Mesh(new T.CylinderGeometry(1.15,1.15,H,3),m.taille(1,2.4));bec.rotation.y=c>0?-Math.PI/2:Math.PI/2;bec.scale.z=.9;bec.position.set(c*2.85,LIT+H/2,z);G.add(bec);const cap=new T.Mesh(new T.ConeGeometry(1.3,1.1,3),m.pierre);cap.rotation.y=c>0?-Math.PI/2:Math.PI/2;cap.position.set(c*2.85,LIT+H+.55,z);G.add(cap)})});
 // l'arche de maçonnerie, au bout (côté ville)
 if(deb){const s=new T.Shape();s.moveTo(-6,0);s.lineTo(-6,-LIT-.9);s.lineTo(6,-LIT-.9);s.lineTo(6,0);s.lineTo(4,0);s.lineTo(4,2.2);s.absarc(0,2.2,4,0,Math.PI,false);s.lineTo(-4,0);s.lineTo(-6,0);const ar=new T.Mesh(new T.ExtrudeGeometry(s,{depth:4.4,bevelEnabled:false}),new T.MeshLambertMaterial({color:0x5c5d62}));ar.rotation.y=Math.PI/2;ar.position.set(-2.2,LIT,TUI/2-1.2-6);G.add(ar);const fa=new T.Mesh(new T.BoxGeometry(4.5,.3,12.4),m.pierre);fa.position.set(0,-.95,TUI/2-7.2);G.add(fa)}
 // les poutres en treillis, SOUS la voie : membrures, montants, croix de Saint-André
 const z0=-TUI/2,z1=deb?TUI/2-13.4:TUI/2,Ht=2.0,yh=-.78,pas=2.6,n=Math.round((z1-z0)/pas),pz=(z1-z0)/n;[-1.25,1.25].forEach(x=>{[yh,yh-Ht].forEach(y=>{const mb=new T.Mesh(new T.BoxGeometry(.2,.2,z1-z0),fer);mb.position.set(x,y,(z0+z1)/2);G.add(mb)});
  for(let i=0;i<=n;i++){const mo=new T.Mesh(new T.BoxGeometry(.1,Ht,.1),fer);mo.position.set(x,yh-Ht/2,z0+i*pz);G.add(mo)}
  const ld=Math.hypot(Ht,pz),an=Math.atan2(pz,Ht);for(let i=0;i<n;i++)[-1,1].forEach(c=>{const d=new T.Mesh(new T.BoxGeometry(.07,ld,.07),fer);d.position.set(x,yh-Ht/2,z0+(i+.5)*pz);d.rotation.x=c*an;G.add(d)})});
 for(let i=0;i<=n;i+=2){const en=new T.Mesh(new T.BoxGeometry(2.5,.14,.14),ferS);en.position.set(0,yh-Ht,z0+i*pz);G.add(en)}
 // le tablier : platelage de bois sous les rails, et un garde-corps léger de chaque côté
 const pl=new T.Mesh(new T.BoxGeometry(3.7,.12,TUI),new T.MeshLambertMaterial({color:0x6a5a48}));pl.position.set(0,-.6,0);G.add(pl);[-1.8,1.8].forEach(x=>{const li=new T.Mesh(new T.BoxGeometry(.06,.06,TUI),ferS);li.position.set(x,.45,0);G.add(li);const li2=new T.Mesh(new T.BoxGeometry(.05,.05,TUI),ferS);li2.position.set(x,-.05,0);G.add(li2);for(let i=0;i<=24;i++){const po=new T.Mesh(new T.BoxGeometry(.06,1.05,.06),ferS);po.position.set(x,-.07,-TUI/2+i*TUI/24);G.add(po)}});
 // le linge étendu à sécher sur les galets, et les lavandières au bord de l'eau
 const drap=new T.MeshLambertMaterial({color:0xf1eee6,side:T.DoubleSide});for(let i=0;i<16;i++){const d=new T.Mesh(new T.PlaneGeometry(1.1+Math.random()*1.3,.8+Math.random()*.9),i%5===0?new T.MeshLambertMaterial({color:[0xc7d3e0,0xe6d4c0,0xd9c2c2][i%3],side:T.DoubleSide}):drap);d.rotation.x=-Math.PI/2+(Math.random()-.5)*.25;d.rotation.z=Math.random()*3;d.position.set(-6-Math.random()*5,LIT+.22+Math.random()*.15,-14+Math.random()*30);G.add(d)}
 if(pos==='m1'||pos==='m3')[['femme_travail',-10.6,-6,1.9],['femme_drapee',-10.2,-2.5,1.6],['femme_travail',-10.9,2,1.4],['femme_drapee',-10.4,6.5,1.8],['enfant_colon',-7.5,0,.3]].forEach(([nm,x,z,ry])=>{try{p3Charge(nm).then(()=>p3Instance(nm)).then(X=>{const o=X.g.scene;o.position.set(x,LIT+.05,z);o.rotation.y=-ry;G.add(o);const a=X.g.animations.find(c=>c.name===(nm==='enfant_colon'?'repos_debout':'lavandiere'))||X.g.animations.find(c=>c.name==='repos_debout');if(a){const A=X.mx.clipAction(a);A.time=Math.random()*2;A.play()}PONT720.mx.push(X.mx)}).catch(()=>{})}catch(e){}});
 // la mer du jeu est une grande nappe à −0,6 m qui passe jusque sous la voie : sans rien faire, elle noierait le lit. Tout ce qui est
 // sous ce niveau est dessiné d'abord, puis un cache invisible posé juste au-dessus de la nappe l'empêche de s'afficher ici.
 const avant=()=>G.traverse(o=>{if(o.isMesh&&!o.userData.cache720)o.renderOrder=-2});avant();[1500,4000,8000].forEach(d=>setTimeout(avant,d));
 const cache=new T.Mesh(new T.PlaneGeometry(27,TUI),new T.MeshBasicMaterial({colorWrite:false}));cache.rotation.x=-Math.PI/2;cache.position.set(2.5,-.5,0);cache.renderOrder=-1;cache.userData.cache720=1;G.add(cache);
 return G}

// ===== la rue de l'Embarcadère et la halte de la place du Gouvernement (v719), d'après les cartes postales =====
// Carte « Rue de l'Embarcadère » : la voie longe un long mur de pierre enduit, percé de portes et d'une baie cintrée, avec de grands
// toits derrière ; de l'autre côté de la rue, des murs de clôture à piliers. Carte « Viaduc du Chemin de fer » : la voie court sur un
// muret, des entrepôts à pignon derrière. Cartes « Halte, place du Gouvernement » : une place plantée, des charrettes bâchées rangées
// en file, des voitures à cheval, un kiosque, un mât de pavillon, la foule en blanc. 🎮 Le jeu garde la mer à droite du train.
function rue720(g,TUI,j){const T=THREE,m=mat720(),G=new T.Group();g.add(G);const place=j===2;G.userData.gare720=place?6:5;
 const terre=new T.MeshLambertMaterial({map:tex720(128,128,(x,w,h)=>{x.fillStyle='#b3a48c';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){const v=150+Math.random()*50|0;x.fillStyle='rgba('+v+','+(v-14)+','+(v-40)+',.5)';x.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2)}},6,14)});
 // la chaussée de terre battue, et le muret qui porte la voie côté mer
 const ch=new T.Mesh(new T.PlaneGeometry(place?34:13,TUI),terre);ch.rotation.x=-Math.PI/2;ch.position.set(place?-15.4:-4.9,-.42,0);G.add(ch);
 const mu=new T.Mesh(new T.BoxGeometry(.5,.75,TUI),m.enduit);mu.position.set(2.1,-.2,0);G.add(mu);const cm=new T.Mesh(new T.BoxGeometry(.62,.1,TUI),m.pierre);cm.position.set(2.1,.2,0);G.add(cm);
 const enduitV=new T.MeshLambertMaterial({map:tex720(256,128,(x,w,h)=>{x.fillStyle='#8d877c';x.fillRect(0,0,w,h);for(let i=0;i<260;i++){x.fillStyle='rgba('+(Math.random()<.5?'40,38,34':'190,184,170')+','+(Math.random()*.16)+')';x.fillRect(Math.random()*w,Math.random()*h,4+Math.random()*30,2+Math.random()*14)}for(let i=0;i<14;i++){x.fillStyle='rgba(30,28,24,.12)';x.fillRect(Math.random()*w,0,2+Math.random()*4,h*(.3+Math.random()*.7))}},8,1)});
 const case_=(x,z,L,P,H,ry)=>{const C=new T.Group();C.position.set(x,-.45,z);C.rotation.y=ry||0;G.add(C);const b=new T.Mesh(new T.BoxGeometry(P,H,L),Math.random()<.5?m.blanc:m.enduit);b.position.y=H/2;C.add(b);toit4_720(C,P,L,H,H*.55,.5);return C};
 if(!place){// le long mur, côté ville : enduit patiné, bandeau, portes et baie cintrée, et les grands toits derrière
  const X=-11.6;const mur=new T.Mesh(new T.BoxGeometry(.6,3.6,TUI),enduitV);mur.position.set(X,1.35,0);G.add(mur);const ba=new T.Mesh(new T.BoxGeometry(.72,.18,TUI),m.pierre);ba.position.set(X,2.5,0);G.add(ba);const cr=new T.Mesh(new T.BoxGeometry(.8,.2,TUI),m.pierre);cr.position.set(X,3.2,0);G.add(cr);
  [-22,-9,6,19].forEach((z,i)=>{if(i%2)baie720(G,X+.3,-.4,z,1,{porte:1,l:1.5,h:2.5});else baie720(G,X+.3,.9,z,1,{arc:1,l:1.3,h:1.1})});
  case_(-19,-14+(j%2)*6,16,9,6.5);case_(-20,17-(j%2)*5,10,8,4.2);
  // en face : rien que la voie sur son muret, puis la grève. Des passants, une charrette.
  charrette720(G,-6,(j*17)%40-20,.2+j);
  [['homme_chemise',-7.5,8],['femme_drapee',-4,-12],['vieux',-9.5,-3]].slice(0,2+(j%2)).forEach(([nm,x,z])=>gens720(G,nm,x,-.42,z+j*3,Math.random()*6,'repos_debout'))
 }else{// la halte, place du Gouvernement : la place plantée, la file des charrettes bâchées, le kiosque, le mât
  for(let i=0;i<7;i++)charrette720(G,-9-(i%2)*.4,-24+i*4.6,Math.PI/2+.05*(i%3),1);
  for(let i=0;i<3;i++)charrette720(G,-15,6+i*6,.3*i,0);
  for(let i=0;i<9;i++){const x=-14-Math.random()*16,z=(Math.random()-.5)*(TUI-6),tr=new T.Mesh(new T.CylinderGeometry(.22,.3,3.4,7),new T.MeshLambertMaterial({color:0x5a4634}));tr.position.set(x,1.25,z);G.add(tr);const fe=new T.Mesh(new T.IcosahedronGeometry(2.6+Math.random(),1),new T.MeshLambertMaterial({color:[0x3f6a3a,0x4d7a40,0x35582f][i%3]}));fe.scale.y=.75;fe.position.set(x,4.4,z);G.add(fe)}
  const ki=new T.Group();ki.position.set(-20,-.45,-20);G.add(ki);for(let i=0;i<8;i++){const a=i/8*6.283,po=new T.Mesh(new T.CylinderGeometry(.07,.07,2.8,6),m.blanc);po.position.set(Math.cos(a)*2.2,1.4,Math.sin(a)*2.2);ki.add(po)}const kt=new T.Mesh(new T.ConeGeometry(2.9,1.3,8),m.bard(3,1));kt.position.y=3.45;ki.add(kt);const ks=new T.Mesh(new T.CylinderGeometry(2.4,2.5,.4,8),m.pierre);ks.position.y=.2;ki.add(ks);
  const mat_=new T.Mesh(new T.CylinderGeometry(.06,.09,11,7),m.blanc);mat_.position.set(-7.5,5,16);G.add(mat_);const pav=new T.Group();pav.position.set(-7.5,9.6,16);G.add(pav);[[0x2a4a9a,0],[0xf2f0ea,.6],[0xc23a34,1.2]].forEach(([c,o])=>{const b=new T.Mesh(new T.PlaneGeometry(.6,1.1),new T.MeshLambertMaterial({color:c,side:T.DoubleSide}));b.position.set(0,0,.3+o);b.rotation.y=Math.PI/2;pav.add(b)});
  // le petit quai de la halte, sa pancarte, la foule qui attend
  const q=new T.Mesh(new T.BoxGeometry(2.6,.32,26),m.pierre);q.position.set(-3.1,-.3,0);G.add(q);const pl=plaque720('PLACE DU GOUVERNEMENT',4.6,.5);pl.rotation.y=Math.PI/2;pl.position.set(-4.6,2.3,-9);G.add(pl);[-11.2,-6.8].forEach(z=>{const p=new T.Mesh(new T.CylinderGeometry(.05,.05,2.6,6),m.sombre);p.position.set(-4.6,.9,z);G.add(p)});
  [['femme_drapee',-3.2,3,1.5],['homme_chemise',-3.6,-2,1.7],['vieux',-3,7,1.4],['enfant_colon',-2.8,-5,1.6],['p7_colon',-3.5,10,1.6],['indien',-6.5,-14,.4],['femme_travail',-10.5,2,4.5]].forEach(([nm,x,z,ry])=>gens720(G,nm,x,nm==='indien'||nm==='femme_travail'?-.42:-.14,z,ry,'repos_debout'));
  case_(-38,-12,14,10,6.8);case_(-40,14,12,9,6.2);const gv=plaque720('GOUVERNEMENT',0.01,0.01);gv.visible=false;G.add(gv)}
 // les arbres semés au hasard par la tuile (ils arrivent après coup) : ceux qui tombent dans la rue sont repoussés derrière le mur
 const degage=()=>{try{g.children.forEach(o=>{if(!o.isInstancedMesh)return;const M=new T.Matrix4(),p=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3();let c=0;for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);M.decompose(p,q,s);const gd=Math.max(s.x,s.y,s.z)>=2;if(gd?(p.x>(place?-13:-24)&&p.x<3):(p.x>(place?-32:-11.2)&&p.x<2.4)){p.x=(place?-36:-27)-Math.random()*10;M.compose(p,q,s);o.setMatrixAt(i,M);c++}}if(c)o.instanceMatrix.needsUpdate=true})}catch(e){}};[600,2000,5000,9000].forEach(d=>setTimeout(degage,d));return G}
function gens720(G,nm,x,y,z,ry,clip){try{p3Charge(nm).then(()=>p3Instance(nm)).then(X=>{const o=X.g.scene;o.position.set(x,y,z);o.rotation.y=ry;G.add(o);const a=X.g.animations.find(c=>c.name===clip)||X.g.animations.find(c=>c.name==='repos_debout');if(a){const A=X.mx.clipAction(a);A.time=Math.random()*2;A.play()}PONT720.mx.push(X.mx)}).catch(()=>{})}catch(e){}}
// une charrette à deux grandes roues, bâchée ou non (carte « Halte, place du Gouvernement »)
function charrette720(G,x,z,ry,bache){const T=THREE,m=mat720(),C=new T.Group();C.position.set(x,-.42,z);C.rotation.y=ry||0;G.add(C);const bo=new T.MeshLambertMaterial({color:0x6b4f36});
 const ca=new T.Mesh(new T.BoxGeometry(1.5,.5,2.6),bo);ca.position.y=1.05;C.add(ca);[-1,1].forEach(c=>{const r=new T.Mesh(new T.TorusGeometry(.72,.06,6,18),m.sombre);r.rotation.y=Math.PI/2;r.position.set(c*.9,.76,0);C.add(r);for(let i=0;i<4;i++){const ra=new T.Mesh(new T.BoxGeometry(.04,1.4,.05),bo);ra.rotation.x=i*Math.PI/4;ra.position.set(c*.9,.76,0);C.add(ra)}const br=new T.Mesh(new T.BoxGeometry(.07,.07,2.4),bo);br.position.set(c*.55,.9,2.3);br.rotation.x=.12;C.add(br)});
 if(bache){const b=new T.Mesh(new T.CylinderGeometry(.85,.85,2.5,10,1,false,0,Math.PI),new T.MeshLambertMaterial({color:0x4a463e,side:T.DoubleSide}));b.rotation.x=Math.PI/2;b.rotation.y=Math.PI/2;b.position.y=1.3;C.add(b)}else{for(let i=0;i<4;i++){const s=new T.Mesh(new T.BoxGeometry(.9,.36,.55),new T.MeshLambertMaterial({color:0xcbbd9c}));s.position.set((i%2-.5)*.5,1.48+(i>1?.3:0),-.6+i*.35);s.rotation.y=i*.4;C.add(s)}}return C}

// ===== la gare de La Possession (v721), d'après la photo « Embarquement en gare de La Possession » =====
// Un corps à étage, enduit clair, pignon vers la voie avec le nom sous le toit ; en avant, un bâtiment bas de pierre sombre dont le toit
// se prolonge en auvent au-dessus du quai, sur des poteaux ; une palissade de bois le long de la voie. ❓ Dimensions et teintes estimées.
function gareLP720(g){const T=THREE,m=mat720(),G=new T.Group();G.position.set(-10.2,-.25,0);g.add(G);G.userData.gare720=7;
 const L=9,P=7,H=7.2,hT=2.4;const corps=new T.Mesh(new T.BoxGeometry(P,H,L),m.blanc);corps.position.set(-1,H/2,-4);G.add(corps);
 const s=new T.Shape();s.moveTo(-L/2-.6,0);s.lineTo(0,hT);s.lineTo(L/2+.6,0);s.lineTo(-L/2-.6,0);const pg=new T.Mesh(new T.ExtrudeGeometry(s,{depth:P,bevelEnabled:false}),m.blanc);pg.rotation.y=Math.PI/2;pg.position.set(-1-P/2,H,-4);G.add(pg);
 [-1,1].forEach(c=>{const pan=new T.Mesh(new T.BoxGeometry(P+1.6,.12,Math.hypot(L/2+.8,hT)+.2),m.bard(3,2));pan.position.set(-1,H+hT/2+.02,-4+c*(L/2+.8)/2);pan.rotation.x=c*Math.atan2(hT,L/2+.8);G.add(pan)});
 const pl=plaque720('LA POSSESSION',3.8,.5);pl.rotation.y=Math.PI/2;pl.position.set(-1+P/2+.07,H-.5,-4);G.add(pl);
 [-2,2].forEach(z=>baie720(G,-1+P/2,4.2,-4+z,1,{l:1.1,h:1.9}));baie720(G,-1+P/2,.35,-4,1,{porte:1,l:1.4,h:2.6});
 // le bâtiment bas, en avant, pierre sombre, et son toit qui devient l'auvent du quai
 const Lb=13,Pb=5.4,Hb=3.6;const bas=new T.Mesh(new T.BoxGeometry(Pb,Hb,Lb),m.moellon(4,1.2));bas.position.set(-.2,Hb/2,7.2);G.add(bas);
 const tb=new T.Mesh(new T.BoxGeometry(Pb+4.6,.12,Lb+.8),m.bard(4,2));tb.position.set(1.7,Hb+.75,7.2);tb.rotation.z=-.24;G.add(tb);const tb2=new T.Mesh(new T.BoxGeometry(3.4,.12,Lb+.8),m.bard(4,1));tb2.position.set(-3.6,Hb+.72,7.2);tb2.rotation.z=.42;G.add(tb2);
 for(let i=0;i<5;i++){const po=new T.Mesh(new T.BoxGeometry(.14,3.2,.14),m.sombre);po.position.set(4.05,1.6,7.2-Lb/2+.5+i*(Lb-1)/4);G.add(po);const lam=new T.Mesh(new T.BoxGeometry(.05,.3,(Lb-1)/4),m.blanc);if(i<4){lam.position.set(4.05,3.05,7.2-Lb/2+.5+(i+.5)*(Lb-1)/4);G.add(lam)}}
 [3.6,7.2,10.8].forEach(z=>baie720(G,-.2+Pb/2,.35,z,1,{porte:1,l:1.2,h:2.3}));
 // la palissade de bois, le long de la voie
 for(let i=0;i<34;i++){const pk=new T.Mesh(new T.BoxGeometry(.06,1.25,.16),m.sombre);pk.position.set(5.6,.6,-22+i*.32);G.add(pk)}[.35,1.0].forEach(y=>{const li=new T.Mesh(new T.BoxGeometry(.05,.07,11),m.sombre);li.position.set(5.58,y,-16.6);G.add(li)});
 const degage=()=>{try{g.children.forEach(o=>{if(!o.isInstancedMesh)return;const M=new T.Matrix4(),p=new T.Vector3(),q=new T.Quaternion(),s2=new T.Vector3();let c=0;for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);M.decompose(p,q,s2);if(Math.max(s2.x,s2.y,s2.z)<2)continue;if(p.x>-18&&p.x<-3&&Math.abs(p.z)<18){p.x=-21-Math.random()*8;M.compose(p,q,s2);o.setMatrixAt(i,M);c++}}if(c)o.instanceMatrix.needsUpdate=true})}catch(e){}};[600,2000,5000,9000].forEach(d=>setTimeout(degage,d));return G}
