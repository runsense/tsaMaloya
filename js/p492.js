// ===== p492 : les duels qu'on sent. (1) Un enchaînement réussi devient un moment : arrêt sur le coup, ralenti, la caméra pivote
// un peu sur le côté et se rapproche ; pendant ce temps on ne peut pas frapper par-dessus — l'enchaînement se finit d'abord.
// Le super coup a le même moment, plus marqué. (2) Le décor peint prend du relief : il est découpé en trois plans (le fond — ciel et
// montagnes —, le milieu — bâtiments, champs —, le devant — cannes et terre), qui glissent chacun à leur vitesse quand les
// combattants se déplacent, et pendant le pivot de la caméra. (Le petit rectangle brun du chien en 2D est retiré dans v.js quand le
// vrai chien en 3D est là : il n'y avait qu'un chien, dessiné deux fois.) =====
const MO492={t:0,fin:0,dir:1,fort:0,ang:0,zo:1};
function moment492(moi,fort){const D=window.DUEL_EN;if(!D||!D.G)return;const G=D.G;MO492.t=performance.now();MO492.fin=MO492.t+(fort?1300:850);MO492.dir=moi?1:-1;MO492.fort=fort?1:0;
 try{const a=moi?D.A:D.B;a.cd=Math.max(a.cd||0,fort?.9:.55);a.buf=null}catch(e){}
 // arrêt sur le coup, puis ralenti : le duel avance une image sur trois
 G.pause=true;setTimeout(()=>{let n=0;const id=setInterval(()=>{if(G.inter||G.fini){clearInterval(id);return}if(performance.now()>MO492.fin){clearInterval(id);G.pause=false;return}G.pause=(n++%3)!==0},16)},fort?160:90)}
{const f0=flash381;flash381=function(c,moi){const r=f0.apply(this,arguments);try{moment492(moi,false)}catch(e){}return r}}
// le super coup : quand un bandeau « super » s'affiche dans le duel
new MutationObserver(ms=>{try{const el=document.getElementById('duel');if(!el)return;for(const m of ms)for(const n of m.addedNodes){if(n.nodeType===1&&/super coup|coup de légende/i.test(n.textContent||'')&&performance.now()>MO492.fin)moment492(true,true)}}catch(e){}}).observe(document.body,{childList:true,subtree:true});
// la caméra : un pivot de côté et un rapprochement pendant le moment (perspective CSS sur la scène du duel)
setInterval(()=>{try{const el=document.getElementById('duel');if(!el)return;const now=performance.now(),on=now<MO492.fin,k=on?Math.sin(Math.min(1,(now-MO492.t)/(MO492.fin-MO492.t))*Math.PI):0;
 MO492.ang=MO492.dir*(MO492.fort?9:6)*k;MO492.zo=1+(MO492.fort?.16:.1)*k;
 const cv=[...el.children].filter(c=>c.tagName==='CANVAS');if(!el.dataset.p492){el.dataset.p492=1;el.style.perspective='1200px';el.style.overflow='hidden'}
 cv.forEach((c,i)=>{if(i===0)return;c.style.transformOrigin='50% 75%';c.style.transform=k?'rotateY('+MO492.ang.toFixed(2)+'deg) scale('+MO492.zo.toFixed(3)+')':''})}catch(e){}},16);
// le relief du décor : trois plans tirés de la peinture
const PL492={cle:'',L:null};
function plans492(src,W,H,sol){const mk=(a0,a1)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(src,0,0);if(a0!=null){g.globalCompositeOperation='destination-in';const gr=g.createLinearGradient(0,H*a0,0,H*a1);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,1)');g.fillStyle=gr;g.fillRect(0,0,W,H)}return c};
 // v502 : le sol (sous la ligne où posent les pieds) est un plan à part, qui ne glisse pas et ne grossit pas : les combattants restent dessus
 const so=document.createElement('canvas');so.width=W;so.height=H;{const g=so.getContext('2d');g.drawImage(src,0,0);g.globalCompositeOperation='destination-in';g.fillStyle='#000';g.fillRect(0,sol-3,W,H);
  /* v508 : le sol se fond dans la peinture — il prend la couleur du bas du tableau (moyenne mesurée juste au-dessus de la ligne), et une bande de lavis
     adoucit la couture (avant : une bande brune posée sous l'image, qui ne s'y raccordait pas) */
  try{const x0=src.getContext?src.getContext('2d'):null;if(x0){const d=x0.getImageData(0,Math.max(0,sol-40),W,30).data;let r=0,gg=0,b=0,n=0;for(let i=0;i<d.length;i+=16){r+=d[i];gg+=d[i+1];b+=d[i+2];n++}r=r/n|0;gg=gg/n|0;b=b/n|0;const c='rgb('+r+','+gg+','+b+')';
   g.globalCompositeOperation='source-atop';g.globalAlpha=.45;g.fillStyle=c;g.fillRect(0,sol-3,W,H);g.globalAlpha=1;g.globalCompositeOperation='source-over';
   const gr=g.createLinearGradient(0,sol-46,0,sol+60);gr.addColorStop(0,'rgba('+r+','+gg+','+b+',0)');gr.addColorStop(.42,'rgba('+r+','+gg+','+b+',.7)');gr.addColorStop(1,'rgba('+r+','+gg+','+b+',0)');g.fillStyle=gr;g.fillRect(0,sol-46,W,106);
   for(let i=0;i<W/5;i++){const X=Math.random()*W,h=6+Math.random()*16;g.strokeStyle='rgba('+(r*.7|0)+','+(gg*.75|0)+','+(b*.6|0)+','+(.35+Math.random()*.35)+')';g.lineWidth=1+Math.random();g.beginPath();g.moveTo(X,sol+Math.random()*6);g.quadraticCurveTo(X+(Math.random()-.5)*6,sol-h*.5,X+(Math.random()-.5)*10,sol-h);g.stroke()}}}catch(e){}}
 return [mk(null),mk(.30,.48),mk(.62,.78),so]}
{const f0=fondDuel184;fondDuel184=function(x,W,H,sol,lk,t){try{const cle=lk+W+'x'+H+'s'+sol,now=performance.now();if(PL492.cle!==cle){PL492.t0=now}if(PL492.cle!==cle||(now-PL492.t0<9000&&now-(PL492.tb||0)>600)){PL492.tb=now;const off=document.createElement('canvas');off.width=W;off.height=H;f0.call(this,off.getContext('2d'),W,H,sol,lk,t);PL492.L=plans492(off,W,H,sol);PL492.cle=cle}
  const D=window.DUEL_EN;let mid=W/2;try{mid=(D.A.x+D.B.x)/2}catch(e){}const d=(mid-W/2)/W,cam=MO492.ang/9;
  const K=[.03,.07,.15],S=1.12*(1+(MO492.zo-1)*.6);x.save();x.fillStyle='#000';x.fillRect(0,0,W,H);
  PL492.L.forEach((c,i)=>{if(i===3){x.drawImage(c,0,0);return}const ox=-(d*K[i]+cam*K[i]*.6)*W,dw=W*S,dh=H*S;x.drawImage(c,(W-dw)/2+ox,sol-sol*S,dw,dh)});x.restore();return}catch(e){}return f0.apply(this,arguments)}}
// v502 : les manches se voient — sous le chrono, la manche en cours et le score, avec une pastille par manche gagnée
setInterval(()=>{try{const el=document.getElementById('duel'),D=window.DUEL_EN;if(!el||!D||!D.G)return;let b=el.querySelector('#duM492');if(!b){b=document.createElement('div');b.id='duM492';b.style.cssText='position:absolute;top:96px;left:50%;transform:translateX(-50%);z-index:6;pointer-events:none;background:#1a1410cc;border:1px solid #e8be5a;border-radius:12px;padding:3px 14px;color:#f2ead6;font:600 14px Georgia,serif;white-space:nowrap;text-align:center';el.appendChild(b)}
 const G=D.G,p=n=>[0,1].map(i=>'<span style="display:inline-block;width:11px;height:11px;border-radius:50%;margin:0 2px;vertical-align:middle;border:1px solid #e8be5a;background:'+(i<n?'#e8be5a':'transparent')+'"></span>').join('');
 const h='Manche '+Math.min(3,G.r||1)+' &nbsp; '+p(G.ga||0)+' <b>'+(G.ga||0)+' – '+(G.gb||0)+'</b> '+p(G.gb||0);if(b.dataset.h!==h){b.dataset.h=h;b.innerHTML=h}}catch(e){}},250);
