// ===== p670 : le cyclone qui frappe, sans icône — le vent, la pluie, la visibilité qui tombe, les éclairs et le tonnerre (12/12) =====
// Demande de l'auteur : « l'animation du cyclone est trop un icône animé ; joue sur le vent, la visibilité, la pluie, les éblouissements
// de l'orage avec le son ; affiche les fanjan puis des cocotiers, mais en gris ». Remplace la grande spirale de p664 (#cycF664) :
// une toile plein écran, quelques secondes — d'abord les fanjan des Hauts, puis les cocotiers du bord de mer, en silhouettes grises
// qui plient sous le vent ; la pluie en biais qui s'épaissit, la brume qui mange le fond, des éclairs suivis du tonnerre (synthétisé,
// comme tous les sons du jeu). Le jeu reste jouable dessous (rien n'intercepte la souris).
const CYC670={on:0};
function cycSon670(T){const c=typeof sndPret==='function'?sndPret():null;if(!c||!SND.bruit)return;try{const t0=c.currentTime,src=c.createBufferSource();src.buffer=SND.bruit;src.loop=true;
 const vent=c.createBiquadFilter();vent.type='bandpass';vent.frequency.value=420;vent.Q.value=.7;const gv=c.createGain();gv.gain.setValueAtTime(0,t0);gv.gain.linearRampToValueAtTime(.55,t0+1.2);gv.gain.linearRampToValueAtTime(.7,t0+T-1.5);gv.gain.linearRampToValueAtTime(0,t0+T);
 // le vent hurle : la fréquence monte et descend par rafales
 for(let k=0;k<T;k+=.7)vent.frequency.linearRampToValueAtTime(320+380*Math.random(),t0+k);
 const pl=c.createBiquadFilter();pl.type='highpass';pl.frequency.value=2600;const gp=c.createGain();gp.gain.setValueAtTime(0,t0);gp.gain.linearRampToValueAtTime(.32,t0+2);gp.gain.linearRampToValueAtTime(0,t0+T);
 src.connect(vent);vent.connect(gv);gv.connect(SND.out);src.connect(pl);pl.connect(gp);gp.connect(SND.out);src.start(t0);src.stop(t0+T+.1)}catch(e){}}
function cycTonnerre670(delai){setTimeout(()=>{try{if(typeof PRE72!=='undefined'&&PRE72.tonnerre&&sndPret())PRE72.tonnerre.f()}catch(e){}},delai)}
// les silhouettes
function fanjan670(g,x,y,h,v,t,seed){const tx=x+v*h*.10,ty=y-h;g.lineWidth=Math.max(2,h*.045);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+v*h*.03,y-h*.55,tx,ty);g.stroke();
 for(let i=0;i<11;i++){const a=-Math.PI/2+(i-5)*.3+v*.55+Math.sin(t*6+i+seed)*.05*(1+Math.abs(v)),L=h*.48*(1-.12*Math.abs(i-5)/5);
  const ex=tx+Math.cos(a)*L,ey=ty+Math.sin(a)*L*.55+L*.38,cx=tx+Math.cos(a)*L*.55,cy=ty+Math.sin(a)*L*.5-L*.05;g.lineWidth=Math.max(1,h*.012);g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(cx,cy,ex,ey);g.stroke();
  for(let j=1;j<7;j++){const u=j/7,px=(1-u)*(1-u)*tx+2*u*(1-u)*cx+u*u*ex,py=(1-u)*(1-u)*ty+2*u*(1-u)*cy+u*u*ey,ll=L*.11*(1-u*.6);g.beginPath();g.moveTo(px,py);g.lineTo(px+ll*.7+v*ll,py+ll);g.moveTo(px,py);g.lineTo(px-ll*.7+v*ll,py+ll);g.stroke()}}}
function cocotier670(g,x,y,h,v,t,seed){const lean=.18+v*.22,tx=x+h*lean,ty=y-h;g.lineWidth=Math.max(2,h*.035);g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+h*lean*.1,y-h*.4,tx-h*.05,y-h*.8,tx,ty);g.stroke();
 for(let i=0;i<9;i++){// les palmes partent sous le vent
  const base=(i/9)*Math.PI*2,a=Math.atan2(Math.sin(base),Math.cos(base)+1.6*v)+Math.sin(t*9+i*1.7+seed)*.12*(.5+Math.abs(v)),L=h*.42;
  const ex=tx+Math.cos(a)*L,ey=ty+Math.sin(a)*L*.45+L*.32,cx=tx+Math.cos(a)*L*.5,cy=ty+Math.sin(a)*L*.3-L*.12;g.lineWidth=Math.max(1,h*.012);g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(cx,cy,ex,ey);g.stroke();
  for(let j=1;j<9;j++){const u=j/9,px=(1-u)*(1-u)*tx+2*u*(1-u)*cx+u*u*ex,py=(1-u)*(1-u)*ty+2*u*(1-u)*cy+u*u*ey,ll=L*.14*(1-u*.5);g.beginPath();g.moveTo(px,py);g.lineTo(px+v*ll*.9,py+ll*.9);g.stroke()}}}
function cycScene670(){if(CYC670.on)return;CYC670.on=1;const T=9;const cv=document.createElement('canvas');cv.id='cycS670';cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:95;pointer-events:none;opacity:0;transition:opacity .8s';document.body.appendChild(cv);
 const g=cv.getContext('2d');let W,H;const taille=()=>{W=cv.width=Math.round(innerWidth*Math.min(1.5,devicePixelRatio||1));H=cv.height=Math.round(innerHeight*Math.min(1.5,devicePixelRatio||1))};taille();addEventListener('resize',taille);
 const r=(a,b)=>a+Math.random()*(b-a);
 const F=Array.from({length:9},(_,i)=>({x:r(-.05,1.05),h:r(.28,.62),z:r(0,1),s:r(0,9)})).sort((a,b)=>a.z-b.z);
 const C=Array.from({length:7},(_,i)=>({x:r(-.05,1.05),h:r(.35,.7),z:r(0,1),s:r(0,9)})).sort((a,b)=>a.z-b.z);
 const P=Array.from({length:520},()=>({x:r(-.3,1.1),y:r(-.2,1),v:r(.9,1.6),l:r(.03,.08)}));
 let eclair=0,bolt=null,prochain=r(.8,1.6);const t0=performance.now();cycSon670(T);requestAnimationFrame(()=>cv.style.opacity=1);
 const pas=()=>{const t=(performance.now()-t0)/1000;if(t>T+.9){cv.remove();removeEventListener('resize',taille);CYC670.on=0;return}if(t>T)cv.style.opacity=0;
  const force=Math.min(1,t/3.2),rafale=Math.sin(t*1.3)*.5+Math.sin(t*3.1)*.3+Math.sin(t*.7)*.2,v=.25+force*(.55+.3*rafale);
  // le ciel bas, gris-bleu, qui avale le fond
  const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#2b323a');sky.addColorStop(.6,'#4a535c');sky.addColorStop(1,'#59626a');g.fillStyle=sky;g.fillRect(0,0,W,H);
  for(let k=0;k<4;k++){g.fillStyle='rgba(30,36,44,'+(.18+k*.06)+')';g.beginPath();const yb=H*(.12+k*.09),dec=((t*(60+k*35))%W);for(let x=-W;x<=W*2;x+=W/6){g.ellipse(x+dec,yb+Math.sin(x*.01+k)*H*.02,W*.16,H*.05,0,0,Math.PI*2)}g.fill()}
  const cote=t>4.2,mel=Math.max(0,Math.min(1,(t-3.8)/1.2));
  // la mer, au bord, quand viennent les cocotiers
  if(mel>0){g.fillStyle='rgba(70,82,92,'+(mel*.9)+')';g.fillRect(0,H*.6,W,H*.2);g.strokeStyle='rgba(210,220,228,'+(mel*.5)+')';g.lineWidth=2;for(let k=0;k<6;k++){g.beginPath();const yy=H*(.62+k*.03),o=(t*120*(1+k*.3))%140;for(let x=-140;x<W+140;x+=140){g.moveTo(x+o,yy);g.quadraticCurveTo(x+o+35,yy-8,x+o+70,yy)}g.stroke()}
   // la plage, sombre et mouillée, où plient les cocotiers
   g.fillStyle='rgba(52,56,60,'+mel+')';g.beginPath();g.moveTo(0,H*.8);for(let x=0;x<=W;x+=W/12)g.lineTo(x,H*(.79+.012*Math.sin(x*.013)));g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.fill()}
  const arbres=(L,fn,alpha,sol)=>L.forEach(a=>{const gris=Math.round(34+(1-a.z)*58),voile=(1-a.z)*.45;g.strokeStyle='rgba('+gris+','+(gris+4)+','+(gris+8)+','+alpha*(1-voile*.6)+')';g.lineCap='round';
    fn(g,a.x*W,H*sol+a.z*H*.08,a.h*H*(.6+a.z*.5),v*(.7+a.z*.5)+Math.sin(t*2+a.s)*.08,t,a.s)});
  if(mel<1)arbres(F,fanjan670,1-mel,.86);if(mel>0)arbres(C,cocotier670,mel,.8);
  // la brume : la visibilité tombe à mesure que le vent forcit
  const br=g.createLinearGradient(0,H*.3,0,H);br.addColorStop(0,'rgba(150,160,168,'+(.12+force*.25)+')');br.addColorStop(1,'rgba(120,130,138,'+(.12+force*.2)+')');g.fillStyle=br;g.fillRect(0,0,W,H);
  // la pluie, en biais, de plus en plus serrée
  g.strokeStyle='rgba(205,215,225,.55)';g.lineWidth=Math.max(1,W/1400);g.beginPath();const n=Math.floor(P.length*(.35+.65*force));for(let i=0;i<n;i++){const p=P[i];p.y+=p.v*.035;p.x+=v*.022;if(p.y>1.05){p.y=r(-.2,0);p.x=r(-.3,1)}if(p.x>1.1)p.x-=1.4;
   const x=p.x*W,y=p.y*H,l=p.l*H;g.moveTo(x,y);g.lineTo(x+v*l*.9,y+l)}g.stroke();
  // les éclairs : un éblouissement, parfois l'arc, puis le tonnerre
  if(t>prochain&&t<T-.5){eclair=1;prochain=t+r(.9,2.4);const d=r(.25,1.3);cycTonnerre670(d*1000);if(Math.random()<.6){bolt=[];let x=r(.15,.85)*W,y=0;while(y<H*.65){bolt.push([x,y]);x+=r(-.05,.05)*W;y+=r(.04,.09)*H}}}
  if(eclair>0){if(bolt&&eclair>.6){g.strokeStyle='rgba(245,248,255,'+eclair+')';g.lineWidth=3;g.beginPath();bolt.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}g.fillStyle='rgba(235,240,250,'+(eclair*.55)+')';g.fillRect(0,0,W,H);eclair-=.09;if(eclair<=0)bolt=null}
  // un liseré sombre sur les bords, comme une aquarelle mouillée
  const vg=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(10,14,20,.55)');g.fillStyle=vg;g.fillRect(0,0,W,H);
  requestAnimationFrame(pas)};requestAnimationFrame(pas)}
// le cyclone qui frappe : la scène au lieu de la spirale
{const st=document.createElement('style');st.textContent='#cycF664{display:none!important}';document.head.appendChild(st)}
{const cy=cyclone;cyclone=function(){const r=cy.apply(this,arguments);try{cycScene670()}catch(e){console.warn('p670',e)}return r}}
