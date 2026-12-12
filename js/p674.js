// ===== p674 : les îles-relais — la genèse montre le chemin du point chaud et les îles englouties (12/12) =====
// Demande de l'auteur : « quand parle de…, montre ! » ; puis ses notes sur les îles englouties et les ancêtres du dodo.
// ✅ le point chaud de La Réunion brûle depuis plus de 65 millions d'années (Deccan) ; la plaque passe au-dessus et laisse une chaîne :
//    Laquedives, Maldives, Chagos, puis le plateau des Mascareignes (Saya de Malha, Nazareth, Cargados-Carajos), Maurice (~8 Ma), La Réunion (~2-3 Ma)
// ✅ Saya de Malha : un banc de l'ordre de 40 000 km², à quelques dizaines de mètres sous la surface ; au dernier maximum glaciaire la mer était ~120 m plus bas
// ✅ dodo (Maurice) et solitaire de Rodrigues : cousins, des pigeons ; l'ADN place leur séparation vers 20-26 millions d'années (Shapiro et al. 2002)
// 🗣 hypothèse des « îles-relais » : leurs ancêtres auraient vécu sur ces îles aujourd'hui englouties — c'est une hypothèse, dite comme telle
// ✅ Rodrigues émerge vers 1,5 Ma (son origine exacte est discutée ❓) ; le « solitaire de Bourbon » des récits était un ibis (Threskiornis solitarius)
const ILES674={
 banc:[['Saya de Malha',61,-10.4,2.2,1.6],['Nazareth',60.6,-14.8,.8,1.5],['Cargados-Carajos',59.7,-16.6,.5,.6]],
 ile:[['Maldives',73.3,3.5],['Laquedives',72.6,11],['Chagos',72,-6.6],['Maurice',57.55,-20.25],['La Réunion',55.5,-21.12],['Rodrigues',63.4,-19.7]],
 piste:[[74.5,19],[72.6,11],[73.3,3.5],[72,-6.6],[61,-10.4],[60.6,-14.8],[59.7,-16.6],[57.55,-20.25],[55.5,-21.12]],
 el:null,raf:0,ph:0};
function iles674Peint(cv,ph,t){const g=cv.getContext('2d'),W=cv.width,H=cv.height,lo0=40,lo1=82,la0=22,la1=-26,k=Math.min(W/(lo1-lo0),H/(la0-la1)),ox=(W-(lo1-lo0)*k)/2,oy=(H-(la0-la1)*k)/2;
 const P=(lo,la)=>[ox+(lo-lo0)*k,oy+(la0-la)*k];
 g.fillStyle='#efe4cc';g.fillRect(0,0,W,H);const mer=g.createRadialGradient(W*.55,H*.55,10,W*.55,H*.55,W*.85);mer.addColorStop(0,'rgba(110,150,178,.55)');mer.addColorStop(1,'rgba(70,108,140,.8)');g.fillStyle=mer;g.fillRect(6,6,W-12,H-12);
 // l'Inde et Madagascar, en silhouettes simples (repères)
 const poly=(L,fill)=>{g.beginPath();L.forEach(([lo,la],i)=>{const [x,y]=P(lo,la);i?g.lineTo(x,y):g.moveTo(x,y)});g.closePath();g.fillStyle=fill;g.fill();g.strokeStyle='rgba(90,60,30,.7)';g.lineWidth=1.4;g.stroke()};
 poly([[68.5,23.5],[70.2,22.6],[72.8,21.2],[72.9,19],[73.4,16],[74.5,13.5],[75.7,11],[76.5,8.5],[77.5,8.1],[78.2,8.9],[79.3,10.3],[80.2,13],[80.3,15.5],[81.5,16.6],[82,22],[82,23.5]],'rgba(198,170,110,.95)');
 if(typeof MADA671!=='undefined')poly(MADA671,'rgba(198,170,110,.95)');
 const txt=(s,lo,la,dx,dy,size,col,it,al)=>{const [x,y]=P(lo,la);g.font=(it?'italic ':'')+'600 '+size+'px Georgia,serif';g.fillStyle=col||'#2a1a08';g.textAlign=al||'left';g.fillText(s,x+(dx||0),y+(dy||0))};
 txt('Inde',77.5,17,0,0,Math.round(W/26),'#4a3418',0,'center');txt('Madagascar',46.9,-16.2,0,0,Math.round(W/34),'#4a3418',0,'center');txt('Deccan',75.6,20.3,0,0,Math.round(W/44),'#5a4020',1,'center');
 // le chemin du point chaud : un trait qui se dessine du nord au sud
 const L=ILES674.piste,u=Math.min(1,t/7);let tot=0;const seg=[];for(let i=1;i<L.length;i++){const a=P(...L[i-1]),b=P(...L[i]);const d=Math.hypot(b[0]-a[0],b[1]-a[1]);seg.push([a,b,d]);tot+=d}
 g.save();g.setLineDash([9,7]);g.strokeStyle='rgba(176,52,32,.85)';g.lineWidth=3;g.beginPath();let reste=tot*u,fin=null;seg.forEach(([a,b,d],i)=>{if(reste<=0)return;if(!i)g.moveTo(a[0],a[1]);const f=Math.min(1,reste/d);const x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f;g.lineTo(x,y);fin=[x,y];reste-=d});g.stroke();g.restore();
 if(fin){g.beginPath();g.arc(fin[0],fin[1],8+4*Math.sin(t*4),0,Math.PI*2);g.fillStyle='rgba(230,120,40,.55)';g.fill()}
 // les bancs engloutis : un ovale pâle en pointillés, qui « respire » (île à marée basse des glaciations)
 const pl=.5+.5*Math.sin(t*1.6);ILES674.banc.forEach(([n,lo,la,rx,ry])=>{const [x,y]=P(lo,la);g.save();g.translate(x,y);g.beginPath();g.ellipse(0,0,rx*k,ry*k,-.5,0,Math.PI*2);g.fillStyle='rgba(150,200,205,'+(.35+.25*pl)+')';g.fill();g.setLineDash([4,4]);g.strokeStyle='rgba(30,70,90,.8)';g.lineWidth=1.4;g.stroke();g.restore();
  txt(n,lo+rx+.4,la+.3,0,0,Math.round(W/38),'#13303e',1)});
 // les îles d'aujourd'hui
 ILES674.ile.forEach(([n,lo,la])=>{const [x,y]=P(lo,la);g.beginPath();g.arc(x,y,5,0,Math.PI*2);g.fillStyle='#c6aa6e';g.fill();g.strokeStyle='#5a3c1e';g.lineWidth=1.2;g.stroke();
  const pos={'La Réunion':[-9,2,'right'],'Maurice':[0,-24,'center'],'Rodrigues':[9,2,'left']}[n]||[9,4,'left'];txt(n,lo,la,pos[0],pos[1],Math.round(W/36),'#2a1a08',0,pos[2])});
 // les âges, en italique
 const fa=Math.round(W/46);txt('8 millions d’années',57.55,-20.25,0,-9,fa,'#4a3418',1,'center');txt('2 à 3 millions d’années',55.5,-21.12,-9,2+fa+2,fa,'#4a3418',1,'right');txt('1,5 million d’années',63.4,-19.7,9,2+fa+2,fa,'#4a3418',1);
 // second plan : un oiseau (un pigeon qui vole encore) saute d'île en île, du nord vers les Mascareignes
 if(ph===1){const S=[[72,-6.6],[61,-10.4],[60.6,-14.8],[59.7,-16.6],[57.55,-20.25],[63.4,-19.7]],v=(t*.35)%(S.length-1),i=Math.floor(v),f=v-i,a=P(...S[i]),b=P(...S[i+1]);
  const x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f-Math.sin(f*Math.PI)*k*1.6,ai=Math.sin(t*14)*.6;g.save();g.translate(x,y);g.fillStyle='#3a3a44';g.beginPath();g.ellipse(0,0,9,5,0,0,Math.PI*2);g.fill();
  g.beginPath();g.moveTo(-2,0);g.lineTo(-14,-10*ai-2);g.lineTo(2,-1);g.closePath();g.fill();g.beginPath();g.moveTo(2,0);g.lineTo(14,-10*ai-2);g.lineTo(-2,-1);g.closePath();g.fill();g.beginPath();g.arc(8,-2,3.5,0,Math.PI*2);g.fill();g.restore();
  txt('le dodo',57.55,-20.25,0,24,Math.round(W/40),'#6a1e10',1,'center');txt('le solitaire',63.4,-19.7,9,2+2*Math.round(W/46)+8,Math.round(W/40),'#6a1e10',1)}
 g.strokeStyle='rgba(90,60,30,.6)';g.lineWidth=3;g.strokeRect(3,3,W-6,H-6);
 g.font='700 '+Math.round(W/30)+'px Georgia,serif';g.textAlign='left';g.fillStyle='#2a1a08';g.fillText(ph?'Les îles-relais':'Le chemin du point chaud',18,38)}
function iles674Ouvre(ph){let d=ILES674.el;if(!d){d=document.createElement('div');d.id='iles674';d.style.cssText='position:fixed;left:max(14px,2vw);top:7vh;width:min(42vw,52vh);aspect-ratio:1;z-index:9700;pointer-events:none;opacity:0;transition:opacity .8s;box-shadow:0 10px 40px rgba(0,0,0,.55);border-radius:4px';
  const cv=document.createElement('canvas');cv.width=900;cv.height=900;cv.style.cssText='width:100%;height:100%;display:block;border-radius:4px';d.appendChild(cv);document.body.appendChild(d);ILES674.el=d;requestAnimationFrame(()=>d.style.opacity=1)}
 ILES674.ph=ph;const cv=d.firstChild,t0=performance.now();cancelAnimationFrame(ILES674.raf);const pas=()=>{if(!ILES674.el)return;iles674Peint(cv,ILES674.ph,(performance.now()-t0)/1000);ILES674.raf=requestAnimationFrame(pas)};ILES674.raf=requestAnimationFrame(pas)}
function iles674Ferme(){const d=ILES674.el;if(!d)return;ILES674.el=null;cancelAnimationFrame(ILES674.raf);d.style.opacity=0;setTimeout(()=>d.remove(),800)}
// deux plans glissés juste avant « Plus de 4 000 mètres sous la mer »
{const cj=cineJouer;cineJouer=function(shots,done){try{if(Array.isArray(shots)&&!shots.k674&&typeof genese!=='undefined'&&genese.phase!==2){const i=shots.findIndex(s=>/sous la mer<\/small>/.test(s.txt||''));
  const s60=shots.find(s=>/60 millions/.test(s.txt||''));if(i>=0){shots.k674=1;const c=(s60&&s60.cam)||shots[i].cam||[0,0,95,.3,.55],cam=[c[0],c[1],150,5.6,.35];
   shots.splice(i,0,
    {d:16000,cam,i674:0,init:()=>{try{fin407()}catch(e){}iles674Ouvre(0)},txt:'<small>Pendant des dizaines de millions d’années</small>Le point chaud brûle depuis plus de 65 millions d’années. La plaque glisse au-dessus : chaque volcan devient une île, vieillit, s’enfonce, et un autre naît plus au sud. Saya de Malha, Nazareth, Cargados : ces bancs, aujourd’hui à quelques dizaines de mètres sous la mer, ont été des îles.'},
    {d:16000,cam,i674:1,init:()=>iles674Ouvre(1),txt:'<small>Les îles-relais</small>Le dodo de Maurice et le solitaire de Rodrigues sont cousins, deux pigeons géants. Leurs lignées se séparent il y a plus de 20 millions d’années, bien avant que leurs îles existent. On pense que leurs ancêtres, qui volaient, ont sauté d’île en île sur ces terres aujourd’hui englouties. Le « solitaire » de La Réunion, lui, était un ibis.'})}}}catch(e){console.warn('p674',e)}return cj.apply(this,arguments)}}
{const s0=cineSuiv;cineSuiv=function(){const r=s0.apply(this,arguments);try{const C=CINE,sh=C&&C.shots[C.i];if(!sh||sh.i674==null)iles674Ferme()}catch(e){}return r}}
{const f0=cineFin;cineFin=function(){try{iles674Ferme()}catch(e){}return f0.apply(this,arguments)}}
try{Object.assign(window.TR363=window.TR363||{},{
 '<small>Pendant des dizaines de millions d’années</small>Le point chaud brûle depuis plus de 65 millions d’années. La plaque glisse au-dessus : chaque volcan devient une île, vieillit, s’enfonce, et un autre naît plus au sud. Saya de Malha, Nazareth, Cargados : ces bancs, aujourd’hui à quelques dizaines de mètres sous la mer, ont été des îles.':'<small>For tens of millions of years</small>The hotspot has been burning for more than 65 million years. The plate slides over it: each volcano becomes an island, ages, sinks, and another is born further south. Saya de Malha, Nazareth, Cargados: these banks, now a few tens of metres under the sea, were islands.',
 '<small>Les îles-relais</small>Le dodo de Maurice et le solitaire de Rodrigues sont cousins, deux pigeons géants. Leurs lignées se séparent il y a plus de 20 millions d’années, bien avant que leurs îles existent. On pense que leurs ancêtres, qui volaient, ont sauté d’île en île sur ces terres aujourd’hui englouties. Le « solitaire » de La Réunion, lui, était un ibis.':'<small>The stepping-stone islands</small>The dodo of Mauritius and the solitaire of Rodrigues are cousins, two giant pigeons. Their lineages split more than 20 million years ago, long before their islands existed. Their ancestors, who could still fly, are thought to have hopped from island to island on lands now drowned. The “solitaire” of Réunion was an ibis.',
 'Les îles-relais':'The stepping-stone islands','Le chemin du point chaud':'The hotspot track'})}catch(e){}
