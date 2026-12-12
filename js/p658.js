// ===== p658 : la campagne d'échecs — le lieu de découverte et la pierre de runes deviennent des scènes (remarque de l'auteur du 12/12) =====
// « Sur le lieu de découverte, il n'y a pas de paysage derrière avec les objets à prendre, et au moins le roi qui va les prendre ; comme pour les
//   runes, une sorte d'autel où il faut choisir ses runes. » — et : « quand on gagne à la fin, une petite cinématique de victoire ».
// · Pendant un choix (découverte, runes), une scène peinte s'ouvre au-dessus de la carte : le paysage de la campagne (les Hauts, la côte
//   de l'île de France, l'Inde, le volcan du mythe), et devant, soit une natte avec les objets qui aguerrissent chacun des vôtres, soit un
//   autel de basalte où brillent les pierres de runes. Survoler un choix allume son objet ; le choisir fait marcher le roi jusqu'à lui :
//   il le prend, l'objet monte dans sa main, puis le choix s'applique.
// · Victoire finale : ralenti, l'interface s'efface, bandes noires, la caméra se rapproche du roi, braises dorées qui montent, roulement de
//   roulèr (synthétisé), puis le bandeau doré « Victoire » au centre ; trois secondes, avant l'écran de fin.
const SC658={};
function campagne658(){try{const t=(document.querySelector('#ech .bh b')||{}).textContent||'';return Object.entries(ECH.C).find(([k,c])=>c.n===t)||null}catch(e){return null}}
function pays658(g,W,H,k,t){// un paysage au lavis : ciel, trois plans de relief, sol
 const pal={anciens:['#3a2a2a','#6a3a2e','#8a4a30','#c86a3a','#6a4430'],detache:['#cfe0d8','#7a9a80','#5a7a5e','#3e5e44','#6a5a3c'],grandport:['#d8e6ee','#8aa8b8','#6a8a7a','#3e6a5a','#c8b48a'],madras:['#f0dcb8','#c8a070','#a88050','#7a6040','#c8a878']}[k]||['#dfe8e0','#9ab0a0','#7a9080','#56705c','#7a6a4a'];
 const sky=g.createLinearGradient(0,0,0,H*.7);sky.addColorStop(0,pal[0]);sky.addColorStop(1,'#efe4cc');g.fillStyle=sky;g.fillRect(0,0,W,H);
 const crete=(y,amp,col,seed,al)=>{g.globalAlpha=al;g.fillStyle=col;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=W/40){const n=Math.sin(x*.011+seed)*.6+Math.sin(x*.027+seed*2)*.3+Math.sin(x*.061+seed*3)*.1;g.lineTo(x,y-n*amp)}g.lineTo(W,H);g.closePath();g.fill();g.globalAlpha=1};
 crete(H*.42,H*.16,pal[1],1.3,.55);crete(H*.52,H*.12,pal[2],2.1,.7);if(k==='anciens'){g.fillStyle='rgba(255,140,60,'+(.25+.15*Math.sin(t*2))+')';g.beginPath();g.ellipse(W*.62,H*.34,W*.05,H*.05,0,0,7);g.fill()}
 if(k==='grandport'){g.fillStyle='rgba(70,120,150,.55)';g.fillRect(0,H*.58,W,H*.08)}crete(H*.64,H*.07,pal[3],3.7,.85);
 const sol=g.createLinearGradient(0,H*.66,0,H);sol.addColorStop(0,pal[4]);sol.addColorStop(1,'#5a4a34');g.fillStyle=sol;g.fillRect(0,H*.7,W,H*.3);
 // grain du papier et taches de lavis
 g.globalAlpha=.08;for(let i=0;i<26;i++){g.fillStyle=i%2?'#5a4a30':'#fff6e0';g.beginPath();g.ellipse((i*137)%W,(i*71)%H,30+(i*13)%40,14+(i*7)%20,i,0,7);g.fill()}g.globalAlpha=1}
function objet658(g,o,x,y,s,lum){g.save();g.translate(x,y);if(lum){g.shadowColor='#ffd27a';g.shadowBlur=18}
 if(o.rune){g.fillStyle=lum?'#5a5a66':'#44444e';g.beginPath();g.ellipse(0,0,s*.55,s*.42,0,0,7);g.fill();g.fillStyle=lum?'#ffe7a8':'#e2bd74';g.font='700 '+Math.round(s*.6)+'px serif';g.textAlign='center';g.textBaseline='middle';g.fillText('ᚱ',0,1)}
 else{g.strokeStyle='#3a2a18';g.lineWidth=Math.max(2,s*.08);g.lineCap='round';const f=o.f;
  if(f==='sagaie'){g.beginPath();g.moveTo(-s*.6,s*.2);g.lineTo(s*.6,-s*.2);g.stroke();g.fillStyle='#8a8a90';g.beginPath();g.moveTo(s*.6,-s*.2);g.lineTo(s*.35,-s*.22);g.lineTo(s*.45,-s*.06);g.closePath();g.fill()}
  else if(f==='bouclier'){g.fillStyle='#a8844a';g.beginPath();g.ellipse(0,0,s*.38,s*.5,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(0,-s*.5);g.lineTo(0,s*.5);g.stroke()}
  else if(f==='grisgris'){g.beginPath();g.arc(0,-s*.1,s*.3,Math.PI*.15,Math.PI*.85,true);g.stroke();g.fillStyle='#c8a040';g.beginPath();g.arc(0,s*.25,s*.16,0,7);g.fill()}
  else if(f==='sandales'){g.fillStyle='#8a6a3a';g.beginPath();g.ellipse(-s*.18,0,s*.14,s*.38,0,0,7);g.fill();g.beginPath();g.ellipse(s*.18,0,s*.14,s*.38,0,0,7);g.fill()}
  else if(f==='filet'){g.beginPath();for(let i=-2;i<=2;i++){g.moveTo(i*s*.15,-s*.35);g.lineTo(i*s*.15,s*.35);g.moveTo(-s*.35,i*s*.15);g.lineTo(s*.35,i*s*.15)}g.stroke()}
  else {g.fillStyle='#6a5a48';g.beginPath();g.arc(0,0,s*.3,0,7);g.fill()}}
 g.restore()}
function objetDe658(t){return {g:'sagaie',l:'sagaie',e:'sandales',m:'grisgris',p:'filet',f:'sagaie',L:'sagaie',a:'grisgris',y:'grisgris',H:'bouclier',A:'grisgris',t:'sandales',K:'grisgris'}[t]||'bouclier'}
function scene658(){const E=window.__E,el=document.getElementById('ech');let s=document.getElementById('sc658');
 const ch=E&&E.G&&E.G.vue==='choix'&&E.G.choix;if(!el||!ch||!/^(decouv|rune)$/.test(ch.t)){if(s)s.remove();SC658.ch=null;return}
 if(!s){s=document.createElement('div');s.id='sc658';const W0=innerWidth>900;s.style.cssText='position:absolute;z-index:3;left:'+(W0?'3%':'2%')+';top:64px;width:'+(W0?'60%':'96%')+';height:'+(W0?'58%':'42%')+';border-radius:14px;overflow:hidden;border:1px solid #b8a27a;box-shadow:0 10px 30px rgba(0,0,0,.55)';
  s.innerHTML='<canvas style="width:100%;height:100%;display:block"></canvas>';el.appendChild(s)}
 if(SC658.ch!==ch){SC658.ch=ch;SC658.roi={x:.12,y:.8};SC658.marche=null;SC658.pris=null;SC658.h=-1;
  const L=ch.t==='rune'?ch.l.map(q=>({rune:1,k:q})):ch.l.map(u=>({f:objetDe658(u.t),u}));SC658.obj=L.map((o,i)=>Object.assign(o,{x:.42+(i+.5)/Math.max(1,L.length)*.5,y:ch.t==='rune'?.6:.82}))}
 const cv=s.firstChild,W=cv.clientWidth*Math.min(2,devicePixelRatio||1),H=cv.clientHeight*Math.min(2,devicePixelRatio||1);if(cv.width!==W){cv.width=W;cv.height=H}const g=cv.getContext('2d'),t=performance.now()/1000,c=campagne658(),k=c&&c[0],D=c&&c[1];
 pays658(g,W,H,k,t);
 if(ch.t==='rune'){// l'autel de basalte
  const bz=g.createLinearGradient(0,H*.64,0,H*.9);bz.addColorStop(0,'#7a7a84');bz.addColorStop(.12,'#4a4a54');bz.addColorStop(1,'#2a2a30');g.fillStyle=bz;g.beginPath();g.moveTo(W*.38,H*.7);g.lineTo(W*.4,H*.64);g.lineTo(W*.94,H*.64);g.lineTo(W*.96,H*.7);g.closePath();g.fill();g.fillStyle='#55555e';g.fillRect(W*.38,H*.7,W*.58,H*.05);g.fillStyle='#3e3e46';g.fillRect(W*.43,H*.75,W*.09,H*.15);g.fillRect(W*.82,H*.75,W*.09,H*.15);g.strokeStyle='rgba(226,189,116,.35)';g.lineWidth=2;g.font=Math.round(H*.04)+'px serif';g.fillStyle='rgba(226,189,116,.4)';g.textAlign='center';['ᚠ','ᚢ','ᚦ','ᚨ','ᚱ','ᚲ','ᚷ'].forEach((r,i)=>g.fillText(r,W*(.42+i*.08),H*.74));g.fillStyle='rgba(255,210,120,.12)';g.beginPath();g.ellipse(W*.67,H*.6,W*.3,H*.12,0,0,7);g.fill()}
 else{// la natte où l'on a posé de quoi s'aguerrir
  g.fillStyle='#b89a62';g.beginPath();g.moveTo(W*.38,H*.9);g.lineTo(W*.96,H*.9);g.lineTo(W*.9,H*.74);g.lineTo(W*.44,H*.74);g.closePath();g.fill();g.strokeStyle='rgba(90,60,30,.35)';g.lineWidth=2;for(let i=0;i<12;i++){g.beginPath();g.moveTo(W*(.4+i*.046),H*.9);g.lineTo(W*(.45+i*.038),H*.74);g.stroke()}}
 SC658.obj.forEach((o,i)=>{if(SC658.pris===o&&SC658.marche&&SC658.marche.ph>1)return;const bob=Math.sin(t*2+i)*(o.rune?H*.01:0);objet658(g,o,o.x*W,o.y*H-(o.rune?H*.06:0)+bob,Math.min(W,H)*(o.rune?.13:.1),SC658.h===i||SC658.pris===o);
  const lab=o.rune?RELIQ658(o.k):(ECH.P[o.u.t]||{}).n||'',nO=SC658.obj.length,ly=o.rune?o.y*H+H*.02:(nO>3&&i%2?o.y*H-H*.075:o.y*H+H*.09);g.font='600 '+Math.round(Math.min(H*.038,(nO>3?1.9:1)*W*.5/nO/Math.max(4,lab.length)*1.7))+'px Georgia,serif';g.textAlign='center';g.textBaseline='alphabetic';g.lineWidth=5;g.lineJoin='round';g.strokeStyle='rgba(248,240,220,.9)';g.strokeText(lab,o.x*W,ly);g.fillStyle='#2a2016';g.fillText(lab,o.x*W,ly)});
 // le roi : il marche jusqu'à l'objet choisi, le prend, revient
 const M=SC658.marche;if(M){const u=Math.min(1,(performance.now()-M.t0)/M.d);if(M.ph===1){SC658.roi.x=M.x0+(M.x1-M.x0)*u;SC658.roi.y=M.y0+(M.y1-M.y0)*u;if(u>=1){M.ph=2;M.t0=performance.now();M.d=500}}
  else if(M.ph===2){if(u>=1){M.ph=3;M.t0=performance.now();M.d=700}}else if(M.ph===3){SC658.roi.x=M.x1+(M.x0-M.x1)*u;SC658.roi.y=M.y1+(M.y0-M.y1)*u;if(u>=1){SC658.marche=null;const f=M.fin;setTimeout(f,120)}}}
 const R=SC658.roi,pas=M&&M.ph!==2?Math.abs(Math.sin(t*9))*H*.015:0,roiS=(D&&ECH.P[D.roi]&&ECH.P[D.roi].s)||'♚';g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(R.x*W,R.y*H+H*.05,W*.035,H*.015,0,0,7);g.fill();
 roi658(g,R.x*W,R.y*H+H*.05-pas,H*.2,!!M);
 if(M&&M.ph>=2&&SC658.pris)objet658(g,SC658.pris,R.x*W+W*.03,R.y*H-H*.1-pas,Math.min(W,H)*.07,true);
 g.fillStyle='#2a2016';g.font='italic '+Math.round(H*.04)+'px Georgia,serif';g.textAlign='left';g.fillText(ch.t==='rune'?'La pierre de runes : choisissez celle que le roi prendra.':'Un lieu de découverte : de quoi aguerrir l’un des vôtres.',W*.03,H*.08)}
// la silhouette du roi, dessinée plutôt que tirée d'une police (♚ s'affiche très différemment selon les machines : masque, émoji…)
const ROI658='M46 2h8v8h8v8h-8v8h-8v-8h-8v-8h8z M50 28c-18 0-30 10-30 22 0 6 3 11 8 16l-2 4h48l-2-4c5-5 8-10 8-16 0-12-12-22-30-22z M24 72h52v8H24z M30 82h40l6 22H24z M16 106h68v12H16z';
function roi658(g,x,y,h,lum){const k=h/120;g.save();g.translate(x-50*k,y-120*k);g.scale(k,k);const P=new Path2D(ROI658);if(lum){g.shadowColor='rgba(255,200,90,.8)';g.shadowBlur=24/k}g.fillStyle='#f8f2e2';g.fill(P);g.shadowBlur=0;g.lineWidth=3.5;g.lineJoin='round';g.strokeStyle='#2a2016';g.stroke(P);g.restore()}
function roiSVG658(){return '<svg viewBox="-4 -4 108 128" width="100%" height="100%"><path d="'+ROI658+'" fill="#f8f2e2" stroke="#2a2016" stroke-width="3.5" stroke-linejoin="round"/></svg>'}
function RELIQ658(q){const m={grisgris:'Gris-gris',brume:'Brume des esprits',lave:'Pierre de lave',tambour:'Tambour du kabar'};return m[q]||q}
// les clics sur les choix : le roi va d'abord chercher l'objet, puis le choix s'applique
addEventListener('click',e=>{try{const b=e.target.closest&&e.target.closest('#echP .act[data-x]');if(!b||b.dataset.ok658)return;const E=window.__E,ch=E&&E.G&&E.G.choix;if(!ch||!/^(decouv|rune)$/.test(ch.t)||!SC658.obj)return;
 e.stopPropagation();e.preventDefault();if(SC658.marche)return;const v=b.dataset.x,o=ch.t==='rune'?SC658.obj.find(o=>o.k===v):SC658.obj[+v];if(!o)return;SC658.pris=o;
 SC658.marche={ph:1,t0:performance.now(),d:900,x0:SC658.roi.x,y0:SC658.roi.y,x1:o.x-.04,y1:Math.min(.86,o.y+.04),fin:()=>{b.dataset.ok658=1;b.click()}}}catch(_){}},true);
addEventListener('mouseover',e=>{try{const b=e.target.closest&&e.target.closest('#echP .act[data-x]');if(!b||!SC658.obj)return;const E=window.__E,ch=E&&E.G&&E.G.choix;if(!ch)return;const v=b.dataset.x;SC658.h=ch.t==='rune'?SC658.obj.findIndex(o=>o.k===v):+v}catch(_){}});
(function boucle658(){try{scene658();victoire658()}catch(e){}requestAnimationFrame(boucle658)})();
// ---------- la cinématique de victoire finale ----------
function roulement658(){try{const A=new (window.AudioContext||window.webkitAudioContext)(),o=A.destination,now=A.currentTime;const coup=(t,f,v)=>{const os=A.createOscillator(),ga=A.createGain();os.type='sine';os.frequency.setValueAtTime(f,t);os.frequency.exponentialRampToValueAtTime(f*.5,t+.18);ga.gain.setValueAtTime(v,t);ga.gain.exponentialRampToValueAtTime(.001,t+.22);os.connect(ga).connect(o);os.start(t);os.stop(t+.25)};
 let t=now;for(let i=0;i<26;i++){coup(t,95+Math.random()*12,.25+i*.012);t+=Math.max(.045,.16-i*.005)}coup(t+.05,70,.9);// puis le coup final, et trois notes de kayamb
 [0,.18,.36].forEach((d,i)=>{const n=A.createBufferSource(),bf=A.createBuffer(1,A.sampleRate*.12,A.sampleRate),dd=bf.getChannelData(0);for(let j=0;j<dd.length;j++)dd[j]=(Math.random()*2-1)*(1-j/dd.length);n.buffer=bf;const ga=A.createGain();ga.gain.value=.18;n.connect(ga).connect(o);n.start(t+.4+d)});setTimeout(()=>A.close(),5000)}catch(e){}}
function victoire658(){const E=window.__E,G=E&&E.G;if(!G||!G.fini||!G.ok||G.cine658)return;G.cine658=1;const el=document.getElementById('ech');if(!el)return;
 const c=campagne658(),D=c&&c[1],roiS=(D&&ECH.P[D.roi]&&ECH.P[D.roi].s)||'♚';const v=document.createElement('div');v.id='vic658';v.style.cssText='position:absolute;inset:0;z-index:20;pointer-events:none;overflow:hidden';
 v.innerHTML='<style>#vic658 .bd{position:absolute;left:0;right:0;height:0;background:#000;transition:height .6s}#vic658 .h{top:0}#vic658 .b{bottom:0}#vic658.on .bd{height:12%}'+
  '#vic658 .roi{position:absolute;left:50%;top:52%;transform:translate(-50%,-50%) scale(.6);width:150px;height:180px;filter:drop-shadow(0 0 24px rgba(255,200,90,.75));opacity:0;transition:transform 2.6s ease-out,opacity .8s}#vic658.on .roi{opacity:1;transform:translate(-50%,-50%) scale(1.25)}'+
  '#vic658 .ban{position:absolute;left:50%;top:24%;transform:translate(-50%,-50%) scale(.4);opacity:0;padding:14px 40px;background:linear-gradient(#3a2a14,#1e150a);border:2px solid #e2bd74;border-radius:6px;color:#f4d27a;font:700 34px Georgia,serif;letter-spacing:.12em;text-align:center;box-shadow:0 0 40px rgba(226,189,116,.5);transition:transform .6s cubic-bezier(.2,1.6,.4,1),opacity .4s}#vic658.ban .ban{opacity:1;transform:translate(-50%,-50%) scale(1)}'+
  '#vic658 .ban small{display:block;font:italic 15px Georgia,serif;letter-spacing:0;color:#e8dcc0;margin-top:4px}#vic658 i{position:absolute;bottom:-10px;width:5px;height:5px;border-radius:50%;background:#ffcf6a;box-shadow:0 0 8px #ffb040;animation:mo658 2.8s linear forwards}@keyframes mo658{to{transform:translateY(-110vh) translateX(var(--d));opacity:0}}</style>'+
  '<div class="bd h"></div><div class="bd b"></div><div class="roi">'+roiSVG658()+'</div><div class="ban">VICTOIRE<small>'+(D?D.n:'')+'</small></div>';
 el.appendChild(v);const hud=[...el.querySelectorAll('.bh,#echP,#echV')];hud.forEach(h=>{h.style.transition='opacity .5s';h.style.opacity=0});
 requestAnimationFrame(()=>v.classList.add('on'));roulement658();
 for(let i=0;i<70;i++)setTimeout(()=>{const p=document.createElement('i');p.style.left=(10+Math.random()*80)+'%';p.style.setProperty('--d',((Math.random()-.5)*160)+'px');p.style.animationDuration=(2+Math.random()*1.6)+'s';v.appendChild(p)},300+Math.random()*2200);
 setTimeout(()=>v.classList.add('ban'),1500);setTimeout(()=>{hud.forEach(h=>h.style.opacity='');v.style.transition='opacity .8s';v.style.opacity=0;setTimeout(()=>v.remove(),900)},4600)}
