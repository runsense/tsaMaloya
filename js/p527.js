// ===== p527 : le plan du commando. Avant d'agir, on étudie le terrain : la carte vue d'en haut, les rondes des gardes (le chemin
// qu'ils répètent), ce qu'ils voient (les cônes), les buissons où se cacher, l'objectif ✦ et la sortie. Le jeu est en pause tant
// que le plan est ouvert ; touche M (ou le bouton) pour l'ouvrir et le refermer à tout moment. Il s'ouvre seul au début.
// v660 (remarque de l'auteur, Marrons du Morne) : le plan devient un croquis au charbon sur papier froissé — quadrillage sépia,
// murs hachurés, eau en vaguelettes, buissons griffonnés ; sur les rondes, des empreintes de pas qui avancent ; une onde sur
// l'objectif et la sortie ; une légende en six pictogrammes ; on referme d'un coup de cachet de cire. =====
function rng527(s){return ()=>{s=(s*16807)%2147483647;return s/2147483647}}
function papier527(x,W,H,r){// papier crème, taches de lavis, plis du froissé
 const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#efe3c6');g.addColorStop(1,'#e2d2ae');x.fillStyle=g;x.fillRect(0,0,W,H);
 for(let i=0;i<14;i++){const cx=r()*W,cy=r()*H,R=40+r()*Math.max(W,H)*.25,gr=x.createRadialGradient(cx,cy,0,cx,cy,R);gr.addColorStop(0,'rgba(150,115,70,'+(.05+r()*.08)+')');gr.addColorStop(1,'rgba(150,115,70,0)');x.fillStyle=gr;x.fillRect(0,0,W,H)}
 for(let i=0;i<9;i++){const a=r()*W,b=r()*H,an=r()*Math.PI,l=Math.max(W,H)*(.3+r()*.5),dx=Math.cos(an)*l,dy=Math.sin(an)*l;
  x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1.2;x.beginPath();x.moveTo(a-dx/2,b-dy/2);x.lineTo(a+dx/2,b+dy/2);x.stroke();
  x.strokeStyle='rgba(110,85,50,.16)';x.lineWidth=1;x.beginPath();x.moveTo(a-dx/2+1.5,b-dy/2+1.5);x.lineTo(a+dx/2+1.5,b+dy/2+1.5);x.stroke()}
 const im=x.getImageData(0,0,W,H),d=im.data;for(let i=0;i<d.length;i+=4){const n=(r()-.5)*14;d[i]+=n;d[i+1]+=n;d[i+2]+=n}x.putImageData(im,0,0)}
function trait527(x,a,b,c,d,r,w,col,passes){// un trait de charbon : plusieurs passages tremblés
 for(let p=0;p<(passes||2);p++){x.strokeStyle=col;x.lineWidth=w*(.6+r()*.6);x.globalAlpha=.55+r()*.35;x.beginPath();const n=Math.max(2,Math.ceil(Math.hypot(c-a,d-b)/6));
  for(let i=0;i<=n;i++){const t=i/n,j=(r()-.5)*w*.9;x[i?'lineTo':'moveTo'](a+(c-a)*t+j,b+(d-b)*t+(r()-.5)*w*.9)}x.stroke()}x.globalAlpha=1}
function plan527(on){const el=document.getElementById('cmd441'),C=window.__cmd441;if(!el||!C)return;let d=document.getElementById('plan527');if(on===undefined)on=!d;
 if(!on){if(d)d.remove();C.G.plan=0;return}C.G.plan=1;if(d)d.remove();d=document.createElement('div');d.id='plan527';d.style.cssText='position:absolute;inset:0;z-index:20;background:rgba(14,12,9,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#f2ead6;font:14px system-ui;overflow:auto';
 const MP=C.MP,G=C.G,H=MP.length,W=MP[0].length,lg=innerWidth>760,cs=Math.floor(Math.min(innerWidth*(lg?.68:.92)/W,innerHeight*.7/H));const cim=C.D&&C.D.decor==='cimetiere';
 const cv=document.createElement('canvas'),dpr=Math.min(2,devicePixelRatio||1);cv.width=W*cs*dpr;cv.height=H*cs*dpr;cv.dataset.fusain660='1';cv.style.cssText='width:'+(W*cs)+'px;height:'+(H*cs)+'px;max-width:94vw;border-radius:3px;box-shadow:0 12px 40px rgba(0,0,0,.6);transform:rotate(-.6deg)';
 const fond=document.createElement('canvas');fond.width=cv.width;fond.height=cv.height;const x=fond.getContext('2d');x.scale(dpr,dpr);const r=rng527(7),Wp=W*cs,Hp=H*cs;
 papier527(x,Wp,Hp,r);
 // quadrillage sépia
 x.strokeStyle='rgba(120,80,40,.22)';x.lineWidth=.7;for(let j=0;j<=H;j++){x.beginPath();x.moveTo(0,j*cs);x.lineTo(Wp,j*cs);x.stroke()}for(let i=0;i<=W;i++){x.beginPath();x.moveTo(i*cs,0);x.lineTo(i*cs,Hp);x.stroke()}
 const CH='#2a241e';
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const c=MP[j][i],X=i*cs,Y=j*cs;
  if(c==='#'||c==='M'||c==='E'||c==='K'){/* murs et bâtiments : contour appuyé, hachures à 45° */const t=tile=>(MP[tile[1]]&&MP[tile[1]][tile[0]])||'.',same=q=>q===c;
   if(!same(t([i,j-1])))trait527(x,X,Y,X+cs,Y,r,2.4,CH,2);if(!same(t([i,j+1])))trait527(x,X,Y+cs,X+cs,Y+cs,r,2.4,CH,2);if(!same(t([i-1,j])))trait527(x,X,Y,X,Y+cs,r,2.4,CH,2);if(!same(t([i+1,j])))trait527(x,X+cs,Y,X+cs,Y+cs,r,2.4,CH,2);
   x.save();x.beginPath();x.rect(X,Y,cs,cs);x.clip();for(let k=-cs;k<cs;k+=c==='#'?4:7)trait527(x,X+k,Y+cs,X+k+cs,Y,r,c==='#'?1.1:.8,c==='M'?'#6a4a3a':CH,1);x.restore()}
  else if(c==='~'){x.fillStyle='rgba(90,120,140,.25)';x.fillRect(X,Y,cs,cs);x.strokeStyle='rgba(50,80,100,.7)';x.lineWidth=1.1;for(let k=0;k<3;k++){x.beginPath();const yy=Y+cs*(.25+k*.25);for(let q=0;q<=8;q++){const xx=X+q*cs/8;x[q?'lineTo':'moveTo'](xx,yy+Math.sin(q*1.6+i)*cs*.05)}x.stroke()}}
  else if(c==='b'){if(cim){trait527(x,X+cs*.28,Y+cs*.15,X+cs*.28,Y+cs*.85,r,1.4,CH,1);trait527(x,X+cs*.72,Y+cs*.15,X+cs*.72,Y+cs*.85,r,1.4,CH,1);trait527(x,X+cs*.28,Y+cs*.15,X+cs*.72,Y+cs*.15,r,1.4,CH,1)}
   else{x.strokeStyle='rgba(50,70,40,.75)';x.lineWidth=1.1;x.beginPath();for(let q=0;q<26;q++){const a=q*.9+r(),R=cs*(.22+r()*.2);x[q?'lineTo':'moveTo'](X+cs/2+Math.cos(a)*R,Y+cs/2+Math.sin(a)*R)}x.stroke()}}
  else if(c==='c'){x.strokeStyle=CH;x.lineWidth=1.2;x.strokeRect(X+cs*.18,Y+cs*.18,cs*.64,cs*.64);trait527(x,X+cs*.18,Y+cs*.18,X+cs*.82,Y+cs*.82,r,.8,CH,1);trait527(x,X+cs*.82,Y+cs*.18,X+cs*.18,Y+cs*.82,r,.8,CH,1)}
  else if(c==='='||c==='D'){trait527(x,X+cs*.1,Y+cs*.5,X+cs*.9,Y+cs*.5,r,3,'#5a3a1a',2)}}
 const P=(a,b)=>[a*cs,b*cs];
 const ic=(t,X,Y,s,col)=>{x.fillStyle=col||CH;x.font='700 '+Math.round(s)+'px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,X,Y)};
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const c=MP[j][i],t={'=':'🔒',D:'🔒',V:'👕',F:'🔫'}[c];if(t)ic(t,i*cs+cs/2,j*cs+cs/2,cs*.5)}
 // les rondes : un trait fin pointillé (le chemin), les empreintes viendront dessus
 G.g.forEach(g=>{if(g.ko||!g.p||g.p.length<2)return;x.strokeStyle='rgba(150,40,30,.45)';x.lineWidth=1.2;x.setLineDash([3,4]);x.beginPath();g.p.forEach((q,i)=>{const [X,Y]=P(q[0]+.5,q[1]+.5);i?x.lineTo(X,Y):x.moveTo(X,Y)});if(g.p.length>2)x.closePath();x.stroke();x.setLineDash([])});
 // les rondes à parcourir pour les empreintes
 const rondes=G.g.filter(g=>!g.ko&&g.p&&g.p.length>1).map(g=>{const pts=g.p.map(q=>[q[0]+.5,q[1]+.5]);if(pts.length>2)pts.push(pts[0]);const seg=[];let L=0;for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push([pts[i-1],pts[i],L,l]);L+=l}return {g,seg,L}});
 const at=(R,s)=>{s=((s%R.L)+R.L)%R.L;for(const [a,b,l0,l] of R.seg)if(s<=l0+l){const u=(s-l0)/(l||1);return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,Math.atan2(b[1]-a[1],b[0]-a[0])]}const z=R.seg[R.seg.length-1];return [z[1][0],z[1][1],0]};
 const y=cv.getContext('2d');let fin=false;
 function anime(){if(fin||!d.isConnected)return;const t=performance.now()/1000;y.setTransform(1,0,0,1,0,0);y.drawImage(fond,0,0);y.setTransform(dpr,0,0,dpr,0,0);
  // les cônes de vue, au lavis ocre
  G.g.forEach(g=>{if(g.ko)return;const [X,Y]=P(g.x,g.y),R=((g.m?6:5.5)*(G.alerteG?1.15:1))*cs;y.fillStyle=g.m?'rgba(190,60,40,.22)':'rgba(200,150,60,.24)';y.beginPath();y.moveTo(X,Y);y.arc(X,Y,R,g.dir-.62,g.dir+.62);y.closePath();y.fill()});
  // les empreintes : sept pas qui avancent le long de la ronde, les plus vieux s'effacent
  rondes.forEach(R=>{for(let k=0;k<7;k++){const s=t*1.2-k*.55,[a,b,an]=at(R,s),cote=(Math.floor(s/.55)%2?1:-1),ox=Math.cos(an+Math.PI/2)*.13*cote,oy=Math.sin(an+Math.PI/2)*.13*cote;
   y.save();y.translate((a+ox)*cs,(b+oy)*cs);y.rotate(an);y.globalAlpha=(1-k/7)*.8;y.fillStyle=R.g.m?'#7a1a10':'#3a2a1e';y.beginPath();y.ellipse(0,0,cs*.13,cs*.065,0,0,7);y.fill();y.beginPath();y.ellipse(cs*.12,0,cs*.05,cs*.05,0,0,7);y.fill();y.restore()}});
  y.globalAlpha=1;
  // les gardes : un rond rouge cerné de charbon
  G.g.forEach(g=>{if(g.ko)return;const [X,Y]=P(g.x,g.y);y.fillStyle=g.m?'#8a1a10':'#c8402a';y.beginPath();y.arc(X,Y,cs*.28,0,7);y.fill();y.strokeStyle=CH;y.lineWidth=1.4;y.stroke()});
  // les vôtres : médaillon doré numéroté
  G.h.forEach((h,i)=>{const [X,Y]=P(h.x,h.y);y.fillStyle='#e8be5a';y.beginPath();y.arc(X,Y,cs*.32,0,7);y.fill();y.strokeStyle=CH;y.lineWidth=1.4;y.stroke();y.fillStyle='#1d1a16';y.font='bold '+Math.round(cs*.4)+'px Georgia,serif';y.textAlign='center';y.textBaseline='middle';y.fillText(String(i+1),X,Y+1)});
  // une onde sur l'objectif et la sortie
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const c=MP[j][i];if(c!=='O'&&c!=='X')continue;const X=i*cs+cs/2,Y=j*cs+cs/2,col=c==='O'?'200,150,40':'60,120,60';
   for(let k=0;k<2;k++){const u=((t*.7+k*.5)%1);y.strokeStyle='rgba('+col+','+(1-u)*.8+')';y.lineWidth=2;y.beginPath();y.arc(X,Y,cs*(.35+u*1.1),0,7);y.stroke()}
   y.fillStyle=c==='O'?'#9a6a10':'#2a5a2a';y.font='700 '+Math.round(cs*.72)+'px Georgia,serif';y.textAlign='center';y.textBaseline='middle';y.fillText(c==='O'?'✦':'⇲',X,Y)}
  requestAnimationFrame(anime)}
 // l'en-tête et la légende en pictogrammes
 const t=document.createElement('div');t.style.cssText='max-width:min(860px,94vw);margin:0 0 10px;text-align:center';t.innerHTML='<b style="font:700 20px Georgia,serif;letter-spacing:.04em">Le plan</b> — <i style="font:italic 15px Georgia,serif;opacity:.85">'+(C.D.n||'')+'</i>'+
  '<div style="margin-top:4px;font:italic 12px Georgia,serif;opacity:.75">Le jeu attend pendant que vous lisez. Un premier cri n’est pas la fin ; au second, c’est l’échec.</div>';
 const pic=(svg,lab)=>'<div style="display:flex;align-items:center;gap:7px;font:12.5px Georgia,serif;color:#2a2016"><svg width="30" height="22" viewBox="0 0 30 22">'+svg+'</svg>'+lab+'</div>';
 const leg=document.createElement('div');leg.style.cssText='display:grid;grid-template-columns:repeat('+(lg?1:2)+',auto);gap:8px 14px;padding:12px 14px;border-radius:4px;background:linear-gradient(#efe3c6,#e2d2ae);box-shadow:0 8px 24px rgba(0,0,0,.5);transform:rotate(.8deg);align-self:center';
 leg.innerHTML='<b style="font:700 13px Georgia,serif;color:#2a2016;grid-column:1/-1">Légende</b>'+
  pic('<circle cx="15" cy="11" r="6" fill="#c8402a" stroke="#2a241e" stroke-width="1.4"/>','Un garde'+(G.g.some(g=>g.m)?' (sombre : le maître, qui reconnaît les déguisés)':''))+
  pic('<ellipse cx="7" cy="14" rx="4" ry="2" fill="#3a2a1e"/><ellipse cx="15" cy="8" rx="4" ry="2" fill="#3a2a1e" opacity=".75"/><ellipse cx="23" cy="14" rx="4" ry="2" fill="#3a2a1e" opacity=".5"/>','Sa ronde, qu’il répète')+
  pic('<path d="M3 11 L27 3 A14 14 0 0 1 27 19 Z" fill="rgba(200,150,60,.45)"/>','Ce qu’il voit')+
  pic(cim?'<rect x="10" y="3" width="10" height="16" fill="none" stroke="#2a241e" stroke-width="1.4"/>':'<path d="M15 4c-6 0-9 4-7 8s9 6 12 2 1-10-5-10z" fill="none" stroke="#32462a" stroke-width="1.3"/>',cim?'Les tombes : on n’y est vu que de tout près':'Buissons, cannes : on n’y est vu que de tout près')+
  pic('<text x="15" y="16" font-size="14" text-anchor="middle">🔒</text>','Une porte fermée (E pour l’ouvrir)')+
  pic('<text x="9" y="17" font-size="15" text-anchor="middle" fill="#9a6a10" font-weight="700">✦</text><text x="23" y="17" font-size="15" text-anchor="middle" fill="#2a5a2a" font-weight="700">⇲</text>','L’objectif, puis la sortie');
 const row=document.createElement('div');row.style.cssText='display:flex;gap:18px;align-items:center;justify-content:center;flex-wrap:wrap;'+(lg?'':'flex-direction:column');row.append(cv,leg);
 // refermer d'un coup de cachet de cire
 const b=document.createElement('button');b.id='cachet527';b.title='Au travail (M)';b.innerHTML='<span>M</span><small>Au travail</small>';
 b.style.cssText='margin-top:14px;width:78px;height:78px;border-radius:50%;border:0;cursor:pointer;color:#ffe8d8;font:700 22px Georgia,serif;background:radial-gradient(circle at 38% 32%,#d8604a,#9a2418 62%,#6a120a);box-shadow:inset 0 0 0 5px rgba(120,20,10,.6),inset 0 0 0 7px rgba(255,180,150,.25),0 6px 16px rgba(0,0,0,.6);display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;transition:transform .15s';
 b.querySelector('small').style.cssText='font:italic 10.5px Georgia,serif;margin-top:3px';b.onmouseenter=()=>b.style.transform='scale(1.06) rotate(-4deg)';b.onmouseleave=()=>b.style.transform='';
 b.onclick=()=>{fin=true;plan527(false)};d.append(t,row,b);el.appendChild(d);anime()/* une fois le plan dans la page : avant, d.isConnected était faux et le dessin s'arrêtait au premier tour */}
addEventListener('keydown',e=>{if(e.code==='KeyM'&&document.getElementById('cmd441')&&window.__cmd441&&!e.repeat){e.preventDefault();plan527()}},true);
setInterval(()=>{try{const el=document.getElementById('cmd441');if(!el){window.__cmd441=null;return}if(!window.__cmd441)return;if(!el.querySelector('#plan527b')){const b=document.createElement('button');b.id='plan527b';b.className='bt sec';b.textContent='🗺 Plan (M)';b.style.cssText='position:absolute;right:12px;top:56px;z-index:6';b.onclick=()=>plan527();el.appendChild(b)}
 if(!el.plan527vu&&window.__cmd441.G&&!window.__cmd441.G.fini){el.plan527vu=1;plan527(true)}}catch(e){}},400);
try{Object.assign(window.TR363=window.TR363||{},{'Le plan':'The plan','Au travail (M)':'To work (M)','Au travail':'To work','Légende':'Legend','Un garde':'A guard','Sa ronde, qu’il répète':'His round, which he repeats','Ce qu’il voit':'What he sees','Une porte fermée (E pour l’ouvrir)':'A closed door (E to open it)','L’objectif, puis la sortie':'The objective, then the exit','Buissons, cannes : on n’y est vu que de tout près':'Bushes, canes: you are only seen from very close','Les tombes : on n’y est vu que de tout près':'Graves: you are only seen from very close','Le jeu attend pendant que vous lisez. Un premier cri n’est pas la fin ; au second, c’est l’échec.':'The game waits while you read. A first cry is not the end; at the second, the mission fails.'})}catch(e){}
