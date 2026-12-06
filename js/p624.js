// ===== p624 : deux habitants d'aujourd'hui, recolorés à partir des modèles de la communauté Meshy (CC BY 4.0) =====
// « la mésange bleue ressemble à un collet rouge de Madagascar, très présent ici, faut juste le colorier » ;
// « pavots, ça pullule dans l'Ouest maintenant » (🗣 dit par l'auteur) — d'accord pour l'argémone (fleur jaune).
//  · le foudi de Madagascar, « cardinal » (Foudia madagascariensis) : ✅ introduit à La Réunion, très commun dans les jardins, les
//    champs et les bords de route ; le mâle est rouge vif (tête, poitrine), un masque noir autour de l'œil, les ailes et la queue brunes.
//    ❓ La date de son introduction n'est pas établie ici : on ne le montre qu'au XXᵉ siècle et après. Par deux ou trois, au sol,
//    près des champs et des villes, le jour.
//  · l'argémone du Mexique, « pavot épineux » (Argemone mexicana) : fleurs jaune pâle, feuilles bleu-gris piquantes ; ✅ plante
//    introduite des savanes sèches. Le modèle de la communauté est un pavot à opium : on le recolore (fleurs jaunes, feuillage
//    glauque) ; on ne montre jamais de pavot à opium. 🗣 « Ça pullule dans l'Ouest » : dans les savanes de l'Ouest, à partir de 1990.
// La recoloration : la texture d'origine passe en niveaux de gris (on garde le dessin des plumes, des feuilles), et chaque partie du
// modèle reçoit sa couleur selon sa place (la tête, la poitrine, le dos ; les fleurs en haut, les tiges et feuilles en dessous).
function gris624(map,mode){try{const im=map&&map.image;if(!im||!im.width)return null;const c=document.createElement('canvas');const W=Math.min(512,im.width),H=Math.round(im.height*W/im.width);c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(im,0,0,W,H);
  const d=x.getImageData(0,0,W,H),p=d.data;for(let i=0;i<p.length;i+=4){const r=p[i],g=p[i+1],bb=p[i+2],l0=r*.3+g*.55+bb*.15;
   if(mode==='fleur'){/* argémone : les pétales (rouges, roses, blancs) deviennent jaune pâle ; le vert devient glauque */const pet=(r>g+25&&r>=bb)||(l0>205&&Math.abs(r-g)<30);const k=Math.min(1.25,.55+l0/255);
    if(pet){p[i]=Math.min(255,250*k);p[i+1]=Math.min(255,222*k);p[i+2]=Math.min(255,105*k)}else{p[i]=Math.min(255,128*k);p[i+1]=Math.min(255,158*k);p[i+2]=Math.min(255,150*k)}}
   else{const l=150+l0*.42;p[i]=p[i+1]=p[i+2]=Math.min(255,l)}}x.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);t.flipY=map.flipY;t.encoding=THREE.sRGBEncoding;return t}catch(e){return null}}
// colorie(T, f) : f(yy, avant, cote) -> [r,g,b] ; yy = hauteur relative (0 au sol, 1 en haut), avant = position le long de l'axe tête–queue (-1..1)
function colorie624(T,f,mode){const B=new THREE.Box3().setFromObject(T),H=(B.max.y-B.min.y)||1;T.updateMatrixWorld(true);
 // la direction de la tête : le centre des points les plus hauts
 let hx=0,hz=0,n=0;const v=new THREE.Vector3();T.traverse(m=>{if(!m.isMesh)return;const pa=m.geometry.attributes.position;for(let i=0;i<pa.count;i+=3){v.fromBufferAttribute(pa,i).applyMatrix4(m.matrixWorld);if((v.y-B.min.y)/H>.75){hx+=v.x;hz+=v.z;n++}}});
 const cx=(B.min.x+B.max.x)/2,cz=(B.min.z+B.max.z)/2;let dx=n?hx/n-cx:1,dz=n?hz/n-cz:0;const dl=Math.hypot(dx,dz)||1;dx/=dl;dz/=dl;const LH=Math.max(B.max.x-B.min.x,B.max.z-B.min.z)/2||1;
 T.traverse(m=>{if(!m.isMesh)return;m.geometry=m.geometry.clone();const pa=m.geometry.attributes.position,col=new Float32Array(pa.count*3);
  for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i).applyMatrix4(m.matrixWorld);const yy=(v.y-B.min.y)/H,av=((v.x-cx)*dx+(v.z-cz)*dz)/LH,co=((v.x-cx)*-dz+(v.z-cz)*dx)/LH;col.set(f(yy,av,co),i*3)}
  m.geometry.setAttribute('color',new THREE.BufferAttribute(col,3));const mats=Array.isArray(m.material)?m.material:[m.material];
  const nm=mats.map(x=>{const g=gris624(x.map,mode);return new THREE.MeshLambertMaterial({map:g||null,vertexColors:true,color:0xffffff,side:THREE.DoubleSide,alphaTest:x.alphaTest||0,transparent:!!x.transparent})});m.material=Array.isArray(m.material)?nm:nm[0]});return T}
let PCARD624=null,PARG624=null;
function cardinal624(){if(PCARD624)return PCARD624;PCARD624=mod104('cm_mesange').then(T0=>{const T=T0.clone(true);T.userData=Object.assign({},T0.userData);
  colorie624(T,(yy,av,co)=>{if(yy<.2)return [.32,.26,.22];/* pattes */if(av>.78&&yy>.5)return [.18,.16,.15];/* bec */
   if(yy>.68&&av>.46&&av<.66&&Math.abs(co)>.2)return [.08,.07,.07];/* le masque noir autour de l'œil */
   if(yy>.58)return [.92,.12,.08];/* la tête rouge */if(av>-.05&&!(yy>.4&&av<.38&&Math.abs(co)>.15))return [.88,.15,.1];/* la poitrine ; l'aile (sur le côté, au-dessus) reste brune *//* la poitrine rouge */return [.46,.36,.22]/* ailes, dos, queue : brun */});return T});return PCARD624}
function argemone624(){if(PARG624)return PARG624;PARG624=mod104('cm_pavot').then(T0=>{const T=T0.clone(true);T.userData=Object.assign({},T0.userData);
  colorie624(T,()=>[1,1,1],'fleur');return T});return PARG624}
// ---- sur la grande carte : les cardinaux près des champs et des villes ; l'argémone dans les savanes de l'Ouest ----
const NB624={card:[],arg:[],att:{}};
function pool624(L,n,k,prom,h){while(L.length+(NB624.att[k]||0)<n&&(NB624.att[k]||0)<99){NB624.att[k]=(NB624.att[k]||0)+1;prom().then(T=>{const w=clone104(T,h);w.traverse(o=>{if(o.isMesh)o.frustumCulled=false});scene.add(w);L.push(w);NB624.att[k]--}).catch(()=>{NB624.att[k]=99})}L.forEach((w,i)=>w.visible=i<n)}
{const b0=bat;bat=function(){const r=b0.apply(this,arguments);try{if(!S||typeof scene==='undefined'||typeof T==='undefined')return r;const now=performance.now()/1000,on=dist<12&&!S.fin,ph=typeof jourPh==='function'?jourPh():.4,nuit=ph>.72||ph<.05,an=S.year||1700;
  const R2=dist*.8+3,proche=on?T.filter(t=>{const dx=t.x-camT.x,dz=t.z-camT.z;return dx*dx+dz*dz<=R2*R2&&S.t[t.i]&&S.t[t.i].s}):[],h=(t,s)=>rndH(t.i*2.9+s),Y=(x,z)=>Math.max(0,alt(x,z))*VX;
  if(!NB624.ouest){let a=1e9,b=-1e9;T.forEach(t=>{a=Math.min(a,t.x);b=Math.max(b,t.x)});NB624.ouest=a+(b-a)*.32}
  // cardinaux : au sol, par deux ou trois, près des champs et des villes (XXᵉ siècle et après), le jour
  let Q=[];if(on&&!nuit&&an>=1900)proche.forEach(t=>{const o=S.t[t.i];if(Q.length<9&&(o.c||o.b)&&!t.forest&&t.alt<1200&&h(t,31)<.55){Q.push(t);if(h(t,32)<.6)Q.push(Object.assign({},t,{x:t.x+.04,z:t.z-.03,i:t.i+.37}))}});
  pool624(NB624.card,Q.length,'card',cardinal624,.045);Q.forEach((t,i)=>{const w=NB624.card[i];if(!w)return;const k=now*.7+i*1.9,fk=k-Math.floor(k),hop=fk<.18?Math.sin(fk/.18*Math.PI)*.012:0,u=Math.floor(k)*.9+i;
   const x=t.x+.14*Math.sin(u)+(h(t,33)-.5)*.3,z=t.z+.12*Math.cos(u*1.3)+(h(t,34)-.5)*.3,px=w.position.x,pz=w.position.z;w.position.set(x,Y(x,z)+hop,z);if(Math.hypot(x-px,z-pz)>1e-4)w.rotation.y=Math.atan2(x-px,z-pz)});
  // argémone : touffes dans les savanes sèches de l'Ouest (à partir de 1990)
  Q=[];if(on&&an>=1990)proche.forEach(t=>{const o=S.t[t.i];if(Q.length<14&&t.x<NB624.ouest&&t.alt<500&&!t.forest&&!o.c&&h(t,41)<.6)Q.push(t)});
  pool624(NB624.arg,Q.length*2,'arg',argemone624,.05);Q.forEach((t,i)=>{for(let q=0;q<2;q++){const w=NB624.arg[i*2+q];if(!w)continue;const x=t.x+(h(t,42+q)-.5)*.6,z=t.z+(h(t,44+q)-.5)*.6;w.position.set(x,Y(x,z),z);w.rotation.y=h(t,46+q)*6.28}})}catch(e){}return r}}
// ---- dans le songe du gramoun : l'argémone au bord de la route de Saint-Gilles ; des cardinaux sur le trottoir de Saint-Pierre et de Saint-Denis ----
(window.ETH187=window.ETH187||[]).push(function(E){const {ET,ETG,RP,RN,NP,HS,larg}=E,w=larg/2;if(!ET||!ETG)return;
 if(ET.osm==='sg'||ET.osm==='laves')argemone624().then(T=>{if(!ETG.parent)return;let n=0;for(let i=20;i<NP-10&&n<70;i+=9){for(const c of [-1,1]){const p=RP[i],nn=RN[i];if(!p||!nn)continue;const d=w+1.2+Math.random()*3.5,x=p.x+nn.x*c*d,z=p.z+nn.z*c*d;
   const o=clone104(T,.8+Math.random()*.5);o.position.set(x,HS(x,z),z);o.rotation.y=Math.random()*6.28;o.traverse(m=>{m.userData.partage=1});o.name='argemone624';ETG.add(o);n++}}ETG.userData.arg624=n}).catch(()=>{});
 // les jardins fleuris de la Plaine des Cafres : des carrés de tulipes devant les cases (« ça pousse ici » 🗣 ; ✅ il leur faut un hiver
 // frais : les Hauts s'y prêtent, en petits jardins, pas en champs)
 if(ET.osm==='plaines')mod104('cm_tulipes').then(T=>{if(!ETG.parent)return;let n=0;const B=ETG.userData.box||[];for(let i=40;i<NP-20&&n<8;i+=Math.floor(NP/9)){const p=RP[i],nn=RN[i];if(!p||!nn)continue;const c=n%2?1:-1,d=w+4+Math.random()*3,x=p.x+nn.x*c*d,z=p.z+nn.z*c*d;
   if(B.some(b=>Math.hypot(b[0]-x,b[1]-z)<Math.max(b[2],b[3])+2))continue;const o=clone104(T,3.2,true);o.position.set(x,HS(x,z),z);o.rotation.y=Math.random()*6.28;o.traverse(m=>{m.userData.partage=1});o.name='tulipes624';ETG.add(o);n++}ETG.userData.tul624=n}).catch(()=>{});
 if(ET.osm==='sp'||ET.osm==='sd')cardinal624().then(T=>{if(!ETG.parent)return;let n=0;for(let i=30;i<NP-10&&n<10;i+=Math.floor(NP/6)){const p=RP[i],nn=RN[i];if(!p||!nn)continue;for(let q=0;q<2;q++){const x=p.x+nn.x*(w+1.3+q*.4),z=p.z+nn.z*(w+1.3+q*.3);
   const o=clone104(T,.14);o.position.set(x,HS(x,z),z);o.rotation.y=Math.random()*6.28;o.traverse(m=>{m.userData.partage=1});o.name='cardinal624';ETG.add(o);n++}}ETG.userData.card624=n}).catch(()=>{})});
try{Object.assign(window.TR363=window.TR363||{},{'cardinal':'red fody'})}catch(e){}
// crédits : les modèles publics de la communauté Meshy (CC BY 4.0) ; les noms des auteurs sont à relever sur meshy.ai
try{[['Berline blanche (sedan white)'],['Fourgon (sprinter van)'],['4×4 Baja (Matte Black Baja Truck)'],['Camion à caisse (box truck)'],['Semi-remorque (Truck 3D Design), logo de marque effacé'],['4×4 blanc, d’après un 4×4 de police (Youngstown Police SUV), inscriptions effacées'],['Autocar blanc (White Coach Bus)'],['Car jaune (Yellow 3 Door Bus)'],['Tram (SolarLeaf Tram)'],['Villa moderne (Modern Haven Villa)'],['Immeuble (residential building)'],['Distributeur de boissons (Snack and Beverage Vending Machine)'],['Cardinal, d’après une mésange bleue (blue tit bird), recoloré'],['Argémone, d’après un pavot (poppy plants), recoloré'],['Carrés de tulipes (Field of Colorful Tulips)']].forEach(([n])=>CRED144.push([n+' — modèle 3D, licence CC BY 4.0','communauté Meshy']))}catch(e){}
