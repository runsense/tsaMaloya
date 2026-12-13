// ===== p671 : on montre ce que l'on raconte (12/12 : « quand ça parle de Madagascar, montre Madagascar ! quand ça parle de navires,
// montre au moins des bateaux qui arrivent sur l'île ! suis ce que ça raconte, partout, même dans l'histoire ») =====
// · Cinématiques (prélude, naissance de l'île, interludes) : chaque plan lit son texte. Madagascar, la Grande Île, Fort-Dauphin, les
//   Antanosy, Sainte-Marie… → une carte à l'aquarelle de Madagascar et de Bourbon s'ouvre à gauche, avec ce qui est nommé mis en valeur
//   (les peuples à leur place, Fort-Dauphin, Sainte-Marie, la route vers Bourbon). Navires, débarquement, pirates, marins arabes,
//   Portugais… → des navires en 3D sur la mer : ils ARRIVENT au rivage dont on parle (Saint-Paul par défaut), ou PASSENT au large
//   quand le texte dit qu'ils ne s'arrêtent pas.
// · Dans l'histoire (les fiches d'événement) : la carte de Madagascar s'ouvre de même quand la fiche en parle, et le navire que montrait
//   p418 au large vient maintenant jusqu'à la côte, suivi d'autres quand on parle de flotte ou de convoi.
// Géographie ✅ : le contour de Madagascar est tracé d'après les positions réelles des caps et des ports (à quelques kilomètres près).
const MADA671=[[49.27,-11.95],[49.95,-13.05],[50.17,-14.2],[50.28,-14.9],[50.48,-15.27],[50.2,-15.6],[49.95,-15.95],[49.75,-15.45],[49.6,-15.9],[49.7,-16.6],[49.4,-17.4],[49.4,-18.15],[48.98,-19.33],[48.6,-20.4],[48.35,-21.23],[48.03,-22.15],[47.83,-22.82],[47.6,-23.35],[47.2,-24.3],[46.98,-25.03],[46.2,-25.25],[45.15,-25.6],[44.3,-25.2],[43.95,-24.68],[43.67,-23.35],[43.37,-21.75],[43.75,-20.9],[44.28,-20.28],[44.4,-19.2],[44.03,-18.07],[44.3,-16.9],[44.45,-16.2],[45.3,-15.95],[46.32,-15.72],[47.1,-15.0],[47.75,-14.63],[48.0,-13.9],[48.3,-13.4],[49.05,-13.2],[49.27,-11.95]];
const LIEUX671={sakalava:[44.6,-18.6,'Sakalava','côte ouest'],betsimisaraka:[48.9,-17.2,'Betsimisaraka','côte est'],antanosy:[46.4,-24.6,'Antanosy','le sud'],merina:[47.3,-19.2,'Merina','hautes terres'],
 fortdauphin:[46.98,-25.03,'Fort-Dauphin','1643'],saintemarie:[49.88,-16.95,'Sainte-Marie','île des pirates'],zanzibar:[39.2,-6.16,'Zanzibar',''],bourbon:[55.5,-21.12,'Bourbon',''],maurice:[57.55,-20.25,'Maurice','']};
const MADA_RE=/Madagascar|Grande Île|Fort-Dauphin|Antanosy|Sakalava|Betsimisaraka|Merina|Sainte-Marie|Zana-Malata|Antandroy|Tamatave|Foulpointe/i;
const NAV_RE=/navire|vaisseau|bateau|flotte|escadre|convoi|débarqu|marins|Portugais|pirate|flibust|corsaire|négrier|goélette|frégate|traversée|exilés|fuient vers Bourbon|capitaine y plante|chaloupe/i;
function madaCarte671(cv,tx,t){const g=cv.getContext('2d'),W=cv.width,H=cv.height,lo0=40.6,lo1=58.6,la0=-10.4,la1=-26.9,k=Math.min(W/(lo1-lo0),H/(la0-la1)),ox=(W-(lo1-lo0)*k)/2,oy=(H-(la0-la1)*k)/2;
 const P=(lo,la)=>[ox+(lo-lo0)*k,oy+(la0-la)*k];
 // le papier, la mer au lavis
 g.fillStyle='#efe4cc';g.fillRect(0,0,W,H);const mer=g.createRadialGradient(W*.6,H*.5,10,W*.6,H*.5,W*.8);mer.addColorStop(0,'rgba(120,160,185,.55)');mer.addColorStop(1,'rgba(90,130,160,.75)');g.fillStyle=mer;g.fillRect(6,6,W-12,H-12);
 for(let i=0;i<7;i++){g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=1;g.beginPath();const y=H*(.15+i*.12);g.moveTo(10,y);for(let x=10;x<W-10;x+=20)g.lineTo(x,y+Math.sin(x*.05+i+t*.8)*3);g.stroke()}
 // Madagascar
 const ile=(L,fill)=>{g.beginPath();L.forEach(([lo,la],i)=>{const [x,y]=P(lo,la);i?g.lineTo(x,y):g.moveTo(x,y)});g.closePath();g.fillStyle=fill;g.fill();g.strokeStyle='rgba(90,60,30,.8)';g.lineWidth=1.6;g.stroke()};
 ile(MADA671,'rgba(198,170,110,.95)');
 const pt=(lo,la,r,fill)=>{const [x,y]=P(lo,la);g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=fill;g.fill();g.strokeStyle='rgba(90,60,30,.8)';g.lineWidth=1.2;g.stroke()};
 pt(55.5,-21.12,6,'rgba(150,130,90,.95)');pt(57.55,-20.25,4.5,'rgba(150,130,90,.85)');pt(63.4,-19.7,2.5,'rgba(150,130,90,.8)');
 const txt=(s,lo,la,dx,dy,size,col,it)=>{const [x,y]=P(lo,la);g.font=(it?'italic ':'')+'600 '+size+'px Georgia,serif';g.fillStyle=col||'#3a2810';g.textAlign='center';g.fillText(s,x+(dx||0),y+(dy||0))};
 txt('Madagascar',45.9,-22.6,0,0,Math.round(W/22),'#4a3418');txt('Bourbon',55.5,-21.12,0,-11,Math.round(W/34));txt('Maurice',57.55,-20.25,0,-9,Math.round(W/40));
 // ce qui est nommé dans le texte, mis en valeur
 const pulse=.6+.4*Math.sin(t*3);const vus=[];
 [['sakalava',/Sakalava/i],['betsimisaraka',/Betsimisaraka/i],['antanosy',/Antanosy/i],['merina',/Merina/i],['fortdauphin',/Fort-Dauphin/i],['saintemarie',/Sainte-Marie|pirate|Zana-Malata/i]].forEach(([k,re])=>{if(!re.test(tx))return;const L=LIEUX671[k];vus.push(k);
  const [x,y]=P(L[0],L[1]);g.beginPath();g.arc(x,y,7+5*pulse,0,Math.PI*2);g.fillStyle='rgba(176,52,32,'+(.25+.25*pulse)+')';g.fill();g.beginPath();g.arc(x,y,3.5,0,Math.PI*2);g.fillStyle='#8a2a18';g.fill();
  const droite=L[0]>47.5;g.font='700 '+Math.round(W/30)+'px Georgia,serif';g.textAlign=droite?'left':'right';g.fillStyle='#2a1a08';g.fillText(L[2],x+(droite?11:-11),y+4);if(L[3]){g.font='italic '+Math.round(W/40)+'px Georgia,serif';g.fillStyle='#5a4020';g.fillText(L[3],x+(droite?11:-11),y+4+Math.round(W/30))}});
 // la route vers Bourbon (exil, fuite, traite, débarquement de Malgaches)
 if(/Bourbon|exilés|l’île vide|fuient|débarqu|Malgaches|traite|riz/i.test(tx)){const [a,b]=P(/Sainte-Marie|pirate/i.test(tx)?49.9:46.98,/Sainte-Marie|pirate/i.test(tx)?-16.95:-25.03),[c,d]=P(55.3,-21.0);
  g.setLineDash([6,6]);g.lineDashOffset=-t*30;g.strokeStyle='rgba(60,40,20,.75)';g.lineWidth=2;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo((a+c)/2,Math.min(b,d)-H*.08,c,d);g.stroke();g.setLineDash([]);
  // un petit navire sur la route
  const u=(t*.12)%1,mx=(a+c)/2,my=Math.min(b,d)-H*.08,x=(1-u)*(1-u)*a+2*u*(1-u)*mx+u*u*c,y=(1-u)*(1-u)*b+2*u*(1-u)*my+u*u*d;g.fillStyle='#3a2810';g.beginPath();g.moveTo(x-7,y);g.lineTo(x+7,y);g.lineTo(x+4,y+4);g.lineTo(x-4,y+4);g.closePath();g.fill();g.beginPath();g.moveTo(x,y);g.lineTo(x,y-11);g.lineTo(x+6,y-4);g.closePath();g.fillStyle='#f4ead2';g.fill();g.stroke()}
 if(/800 km/.test(tx)){const [a,b]=P(48.6,-21.0),[c,d]=P(55.2,-21.05);g.strokeStyle='#3a2810';g.lineWidth=1.4;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke();txt('800 km',51.9,-21.0,0,-6,Math.round(W/34),'#3a2810',1)}
 g.strokeStyle='rgba(90,60,30,.6)';g.lineWidth=3;g.strokeRect(3,3,W-6,H-6);return vus}
// le panneau de la carte
const C671={el:null,cv:null,tx:'',raf:0};
function carteOuvre671(tx,src){C671.src=src||'';if(!C671.el){const d=document.createElement('div');d.id='mada671';d.style.cssText='position:fixed;left:max(14px,2vw);top:7vh;transform:scale(.96);width:min(40vw,52vh);aspect-ratio:1;z-index:9700;pointer-events:none;opacity:0;transition:opacity .7s,transform .7s;box-shadow:0 10px 40px rgba(0,0,0,.55);border-radius:4px';
  const cv=document.createElement('canvas');cv.width=840;cv.height=840;cv.style.cssText='width:100%;height:100%;display:block;border-radius:4px';d.appendChild(cv);document.body.appendChild(d);C671.el=d;C671.cv=cv}
 C671.tx=tx;requestAnimationFrame(()=>{if(C671.el){C671.el.style.opacity=1;C671.el.style.transform='scale(1)'}});
 if(!C671.raf){const t0=performance.now();const pas=()=>{if(!C671.el){C671.raf=0;return}madaCarte671(C671.cv,C671.tx,(performance.now()-t0)/1000);C671.raf=requestAnimationFrame(pas)};C671.raf=requestAnimationFrame(pas)}}
function carteFerme671(src){const d=C671.el;if(!d)return;if(src&&C671.src&&C671.src!==src)return;C671.el=null;d.style.opacity=0;setTimeout(()=>d.remove(),700)}
// les navires en 3D
const N671={L:[]};
function naviresFin671(src){if(src&&N671.src&&N671.src!==src)return;N671.L.forEach(n=>{try{scene.remove(n.g)}catch(e){}});N671.L=[]}
function navires671(tx,duree,cible,ech,src){try{if(typeof bateauMesh!=='function'||typeof scene==='undefined')return;naviresFin671();N671.src=src||'';
 const passe=/passent sans|sans s’arrêter|la connaissent déjà|au large/i.test(tx),n=/flotte|escadre|convoi|navires|pirates|Portugais/i.test(tx)?3:1;
 const [cx,cz]=cible||xz(55.27,-21.01),c=typeof PNx!=='undefined'?[PNx,PNz]:[cx+5,cz];let a=Math.atan2(cz-c[1],cx-c[0]);
 // un point de mer devant la côte visée
 let r=Math.hypot(cx-c[0],cz-c[1]);for(let i=0;i<80&&alt(c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r)>-1;i++)r+=.3;const R=r+.4*(ech||1);
 for(let i=0;i<n;i++){const g=bateauMesh();g.scale.setScalar(ech||1);scene.add(g);const da=(i-(n-1)/2)*.06;
  const de=passe?{a:a-.5+da,r:R+5*(ech||1)}:{a:a+da,r:R+9*(ech||1)+i*1.5*(ech||1)},vers=passe?{a:a+.5+da,r:R+5*(ech||1)}:{a:a+da*.6,r:R+i*.6*(ech||1)};
  N671.L.push({g,de,vers,c,t0:performance.now()+i*350,d:duree,ech:ech||1})}
 const pas=()=>{if(!N671.L.length)return;const now=performance.now();N671.L.forEach(s=>{const u=Math.max(0,Math.min(1,(now-s.t0)/s.d)),e=1-Math.pow(1-u,2),A=s.de.a+(s.vers.a-s.de.a)*e,Rr=s.de.r+(s.vers.r-s.de.r)*e;
   const x=s.c[0]+Math.cos(A)*Rr,z=s.c[1]+Math.sin(A)*Rr,px=s.g.position.x,pz=s.g.position.z;s.g.position.set(x,.02*s.ech+Math.sin(now/300+s.t0)*.012*s.ech,z);if(Math.hypot(x-px,z-pz)>1e-4)s.g.rotation.y=Math.atan2(-(z-pz),x-px);s.g.rotation.z=Math.sin(now/500+s.t0)*.05});
  requestAnimationFrame(pas)};requestAnimationFrame(pas)}catch(e){console.warn('p671 nav',e)}}
// ---------- les cinématiques ----------
{const s0=cineSuiv;cineSuiv=function(){const r=s0.apply(this,arguments);try{const C=CINE;if(!C){carteFerme671('cine');naviresFin671('cine');return r}const sh=C.shots[C.i]||{},tx=String(sh.txt||'').replace(/<[^>]+>/g,' ')+' '+(sh.journal?(sh.journal.une+' '+sh.journal.texte+' '+sh.journal.titre):'');
  if(MADA_RE.test(tx))carteOuvre671(tx,'cine');else carteFerme671('cine');
  if(NAV_RE.test(tx)){let cible=null;try{if(/Saint-Denis|barachois/i.test(tx))cible=xz(55.45,-20.87);else if(sh.ll)cible=xz(sh.ll[0],sh.ll[1])}catch(e){}navires671(tx,Math.max(2500,(sh.d||6000)*.9),cible,5,'cine')}else naviresFin671('cine')}catch(e){console.warn('p671',e)}return r}}
{const f0=cineFin;cineFin=function(){try{carteFerme671('cine');naviresFin671('cine')}catch(e){}return f0.apply(this,arguments)}}
// ---------- dans l'histoire : les fiches d'événement ----------
{const d0=debut418;debut418=function(id,e){const r=d0.apply(this,arguments);try{let tx='';try{tx=(e.t||'')+' '+(typeof e.b==='string'?e.b:'')}catch(x){}
  if(MADA_RE.test(tx))carteOuvre671(tx,'ev');else carteFerme671('ev');
  // (12/12) le navire que p418 pose au large reste (un départ, une arrivée) ; quand on parle de flotte, d'escadre, de convoi ou de navires,
  // d'autres arrivent à côté de lui
  const bt=typeof SC418!=='undefined'&&SC418.feu;if(bt&&bt.isGroup&&/flotte|escadre|convoi|navires/i.test(tx)){const p=bt.position;navires671(tx,5200,[p.x,p.z],1,'ev')}}catch(x){console.warn('p671 ev',x)}return r}}
{const f0=fin418;fin418=function(){try{carteFerme671('ev');naviresFin671('ev')}catch(e){}return f0.apply(this,arguments)}}
