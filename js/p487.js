// ===== p487 : dans une incarnation, la petite carte montre l'eau. La tâche du matin (« Puiser l'eau à la ravine pour le camp ») ne
// disait pas où était la ravine : il fallait deviner. Maintenant les ruisseaux et ravines du lieu sont tracés en bleu sur la petite
// carte, la plus proche est marquée d'une goutte « eau », et le bandeau de la tâche dit à combien de pas elle est, et dans quel sens. =====
{const c0=incCarteMaj287;incCarteMaj287=function(){const r=c0.apply(this,arguments);try{const I=INC,m=I&&I.minimap;if(!m||!I.riv||!I.riv.length)return r;
 const g=m.g,W=g.canvas.width,H=g.canvas.height,z=I.zoom342||1,X0=I.o0[0]+I.h.x/I.sc,Z0=I.o0[1]+I.h.z/I.sc,px=m.ox+(X0-m.ax)*m.k,py=m.oz+(Z0-m.az)*m.k;
 let sx=0,sy=0,sw=W,sh=H;if(z>1){sw=W/z;sh=H/z;sx=Math.max(0,Math.min(W-sw,px-sw/2));sy=Math.max(0,Math.min(H-sh,py-sh/2))}
 const P=(x,zz)=>{const X=I.o0[0]+x/I.sc,Z=I.o0[1]+zz/I.sc;return[(m.ox+(X-m.ax)*m.k-sx)*W/sw,(m.oz+(Z-m.az)*m.k-sy)*H/sh]};
 g.save();g.fillStyle='rgba(70,150,220,.85)';const pas=Math.max(1,Math.floor(I.riv.length/600));for(let i=0;i<I.riv.length;i+=pas){const[q,w]=P(I.riv[i][0],I.riv[i][1]);if(q<-2||w<-2||q>W+2||w>H+2)continue;g.fillRect(q-1,w-1,2.2,2.2)}
 let best=null,bd=1e9;I.riv.forEach(p=>{const d=Math.hypot(p[0]-I.h.x,p[1]-I.h.z)-(p[2]||0);if(d<bd){bd=d;best=p}});
 if(best){let[q,w]=P(best[0],best[1]);q=Math.max(8,Math.min(W-8,q));w=Math.max(10,Math.min(H-6,w));const R=W/45;g.fillStyle='#3a9ae8';g.strokeStyle='#fff';g.lineWidth=1.5;
  g.beginPath();g.moveTo(q,w-R*2);g.quadraticCurveTo(q+R*1.4,w-R*.2,q,w+R);g.quadraticCurveTo(q-R*1.4,w-R*.2,q,w-R*2);g.fill();g.stroke();g.fillStyle='#fff';g.font='bold '+Math.round(W/18)+'px sans-serif';g.fillText('eau',q+R*1.3,w)}
 g.restore();I.eau487=best?{d:bd,x:best[0],z:best[1]}:null}catch(e){}return r}}
// le bandeau de la tâche : la distance et le sens de l'eau, tant que la tâche parle d'eau
const DIR487=['au nord','au nord-est','à l’est','au sud-est','au sud','au sud-ouest','à l’ouest','au nord-ouest'];
setInterval(()=>{try{const I=INC;if(!I||!I.eau487||!I.el)return;const el=[...I.el.querySelectorAll('b,div,span')].find(e=>/À faire : Puiser l/.test(e.textContent)&&e.children.length===0);if(!el)return;
 let n=el.parentNode.querySelector('.eau487');if(!n){n=document.createElement('div');n.className='eau487';n.style.cssText='font-size:12px;color:#8ec8f0';el.after(n)}
 const e=I.eau487;if(e.d<2.5){n.textContent='💧 Vous êtes au bord de l’eau : 4 pour puiser.';return}
 const a=Math.atan2(e.x-I.h.x,-(e.z-I.h.z)),k=((Math.round(a/(Math.PI/4))%8)+8)%8;n.textContent='💧 L’eau la plus proche : '+Math.round(e.d*1.4)+' pas, '+DIR487[k]+'.'}catch(x){}},700);
try{Object.assign(window.TR363=window.TR363||{},{"eau":"water"})}catch(e){}
