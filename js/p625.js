// ===== p625 : le voyage en Ti-Train devient un jeu =====
// « y'a pas de game, de jeu d'interaction » — deux gestes de voyageur, notés à l'arrivée :
//  · en gare, on donne la main aux porteurs : charger les sacs de sucre dans le fourgon (C ou le bouton, quand le curseur passe dans
//    la zone verte) ; le train attend que le chargement soit fini, ou que le chef de gare siffle (quinze secondes) ;
//  · avant chaque tunnel, fermer les fenêtres (F) : si on oublie, la fumée de la locomotive envahit la voiture. À la sortie, on rouvre.
// ✅ La ligne transportait surtout le sucre des usines vers les ports ; ✅ dans les tunnels, la fumée de la locomotive à vapeur
// entrait dans les voitures, on fermait les fenêtres. 🎮 Que le voyageur aide à charger est inventé.
const J625={d:null};
function hud625(o){const J=J625;const h=document.createElement('div');h.id='hud625';h.style.cssText='position:absolute;right:12px;top:44px;z-index:4;background:rgba(20,15,10,.82);color:#f2ead6;font:14px/1.4 system-ui;padding:8px 12px;border-radius:10px;border:1px solid #8a7450;pointer-events:auto;min-width:190px';
 h.innerHTML='<div id="s625">🧺 Sucre chargé : <b>0</b> sacs</div><div id="f625">🪟 Fenêtres : <b>ouvertes</b> <button class="bt sec" id="fb625" style="padding:2px 8px;margin-left:4px">F</button></div><div id="t625" style="opacity:.85">🚇 Tunnels : 0 / 0 sans fumée</div>';o.d.appendChild(h);
 h.querySelector('#fb625').onclick=e=>{e.stopPropagation();fen625()};
 const fu=document.createElement('div');fu.id='fum625';fu.style.cssText='position:absolute;inset:0;z-index:3;pointer-events:none;background:radial-gradient(circle at 50% 60%,rgba(70,62,54,.55),rgba(40,34,30,.92));opacity:0;transition:opacity .4s';o.d.appendChild(fu);
 const p=document.createElement('div');p.id='pr625';p.style.cssText='position:absolute;left:50%;top:22%;transform:translateX(-50%);z-index:5;background:rgba(20,15,10,.9);color:#f8e8c4;font:600 17px/1.4 Georgia,serif;padding:10px 16px;border-radius:10px;border:1px solid #c8a060;display:none;text-align:center;max-width:min(620px,92vw)';o.d.appendChild(p);J.pr=p;J.h=h;J.fu=fu}
function dit625(t,ms){const J=J625;if(!J.pr)return;J.pr.innerHTML=t;J.pr.style.display='block';clearTimeout(J.prT);if(ms)J.prT=setTimeout(()=>{J.pr.style.display='none'},ms)}
function majHud625(){const J=J625;if(!J.h)return;J.h.querySelector('#s625 b').textContent=J.sacs;J.h.querySelector('#f625 b').textContent=J.fen?'fermées':'ouvertes';J.h.querySelector('#t625').textContent='🚇 Tunnels : '+J.tunOk+' / '+J.tun+' sans fumée'}
function fen625(){const J=J625;if(!J.on)return;J.fen=!J.fen;majHud625();try{if(typeof SND!=='undefined'&&SND.ctx){const c=SND.ctx,o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=J.fen?140:200;g.gain.setValueAtTime(.06,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.12);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+.13)}}catch(e){}
 if(J.fen&&J.dansTun&&!J.ferméDansTun){J.ferméDansTun=1;dit625('Fenêtres fermées : la fumée se dissipe.',1800)}else if(J.fen&&J.alerte){dit625('Fenêtres fermées. ✅ Dans le tunnel, la fumée de la locomotive à vapeur entrait dans les voitures.',2600);J.alerte=0}else if(!J.fen&&!J.dansTun)J.pr.style.display='none'}
// le chargement des sacs : un curseur va et vient, la zone verte bouge à chaque sac
function charge625(o){const J=J625,a=o.ARR[o.cur];const L={t:0,ok:0,rate:0,n:5,max:15,x:0,v:1,z0:.4,z1:.62};J.L=L;
 const b=document.createElement('div');b.id='ch625';b.style.cssText='position:absolute;left:50%;bottom:90px;transform:translateX(-50%);z-index:6;background:rgba(20,15,10,.92);color:#f2ead6;font:15px/1.4 system-ui;padding:12px 16px;border-radius:12px;border:1px solid #c8a060;width:min(520px,92vw);text-align:center';
 b.innerHTML='<div style="font:600 17px Georgia,serif;margin-bottom:4px">En gare de '+a.n+' : les sacs de sucre</div><div style="opacity:.85;margin-bottom:8px">Aidez les porteurs : appuyez sur <b>C</b> (ou le bouton) quand le curseur est dans la zone verte. Le chef de gare siffle dans <b id="cs625">15</b> s.</div>'+
  '<div style="position:relative;height:22px;background:#3a2e22;border-radius:6px;overflow:hidden"><div id="cz625" style="position:absolute;top:0;bottom:0;background:#4f8a3a"></div><div id="cc625" style="position:absolute;top:-2px;bottom:-2px;width:6px;margin-left:-3px;background:#f8e8c4;border-radius:3px"></div></div>'+
  '<div style="margin-top:8px;display:flex;gap:10px;justify-content:center;align-items:center"><button class="bt" id="cb625">Charger un sac (C)</button><span id="cn625">0 / 5</span></div>';o.d.appendChild(b);J.chEl=b;b.querySelector('#cb625').onclick=e=>{e.stopPropagation();tape625()};pose625()}
function pose625(){const J=J625,L=J.L;if(!J.chEl)return;const z=J.chEl.querySelector('#cz625');z.style.left=(L.z0*100)+'%';z.style.width=((L.z1-L.z0)*100)+'%'}
function tape625(){const J=J625,L=J.L;if(!L||L.fini)return;if(L.x>=L.z0&&L.x<=L.z1){L.ok++;J.sacs++;const w=.22-Math.min(.1,L.ok*.02);L.z0=.08+Math.random()*(.84-w);L.z1=L.z0+w;L.v*=1.12;pose625();majHud625()}else{L.rate++;dit625('Le sac glisse… recommencez quand le curseur est dans le vert.',1200)}
 J.chEl.querySelector('#cn625').textContent=L.ok+' / '+L.n;if(L.ok>=L.n)fin625()}
function fin625(){const J=J625,L=J.L;if(!L||L.fini)return;L.fini=1;const ok=L.ok;dit625(ok>=L.n?'Le fourgon est chargé. Le chef de gare siffle : en voiture !':'Coup de sifflet : '+ok+' sac'+(ok>1?'s':'')+' chargé'+(ok>1?'s':'')+'. En voiture !',2600);try{J.chEl.remove()}catch(e){}J.chEl=null;J.L=null}
window.JEU625={maj(dt,o){const J=J625;if(!o||o.CAR||(o.cfg&&o.cfg.veh&&o.cfg.veh!=='train')){return null}
  if(J.d!==o.d){Object.assign(J,{d:o.d,on:1,sacs:0,tun:0,tunOk:0,fen:false,dansTun:0,faits:new Set([0]),L:null,chEl:null,alerte:0,fumee:0,fini:0,vu:new Set()});hud625(o);majHud625()}
  // les tunnels : prévenir avant, juger à l'entrée, la fumée tant qu'on reste fenêtres ouvertes
  const T=o.tuiles||[],TUI=o.TUI||60,dans=T.some(t=>t.p.k==='tunnel'&&Math.abs(t.g.position.z)<TUI*.6),avant=T.find(t=>t.p.k==='tunnel'&&t.g.position.z<-TUI*.6&&t.g.position.z>-TUI*2.6);
  if(avant&&!dans&&!J.vu.has(avant.p.a)){J.vu.add(avant.p.a);if(!J.fen){J.alerte=1;dit625('🚇 Un tunnel devant ! Fermez les fenêtres : <b>F</b>',0)}}
  if(dans&&!J.dansTun){J.dansTun=1;J.ferméDansTun=0;J.tun++;if(J.fen){J.tunOk++;dit625('Fenêtres fermées à temps : l’air reste respirable. ✓',2200)}else dit625('La fumée de la locomotive envahit la voiture ! Fermez : <b>F</b>',0);J.alerte=0;majHud625()}
  if(!dans&&J.dansTun){J.dansTun=0;if(J.fen)dit625('On sort du tunnel. Il fait chaud : rouvrez les fenêtres (F).',3200);else J.pr.style.display='none'}
  J.fumee+=(((dans&&!J.fen)?.85:0)-J.fumee)*Math.min(1,dt*(dans&&!J.fen?.6:1.5));if(J.fu)J.fu.style.opacity=J.fumee.toFixed(2);
  // en gare : charger le sucre (pas au départ, pas au terminus)
  const a=o.ARR[o.cur];if(o.arret===2&&a&&a.k==='gare'&&!o.fin&&!J.faits.has(o.cur)){J.faits.add(o.cur);charge625(o)}
  if(J.L&&!J.L.fini){const L=J.L;L.t+=dt;L.x+=L.v*dt*.9*(L.dir||1);if(L.x>1){L.x=1;L.dir=-1}if(L.x<0){L.x=0;L.dir=1}if(J.chEl){J.chEl.querySelector('#cc625').style.left=(L.x*100)+'%';J.chEl.querySelector('#cs625').textContent=Math.max(0,Math.ceil(L.max-L.t))}if(L.t>=L.max)fin625();return {tenir:true}}
  // au terminus : le bilan
  if(o.fin&&o.arret===2&&!J.fini){J.fini=1;const nG=[...J.faits].length-1;dit625('Le voyage : <b>'+J.sacs+'</b> sacs de sucre chargés en '+nG+' gare'+(nG>1?'s':'')+', <b>'+J.tunOk+'</b> tunnel'+(J.tunOk>1?'s':'')+' sur '+J.tun+' sans fumée.',9000)}
  return null}};
addEventListener('keydown',e=>{try{if(!J625.on||!document.getElementById('trn452'))return;const k=(e.key||'').toLowerCase();if(e.repeat)return;if(k==='f'){e.preventDefault();fen625()}else if(k==='c'&&J625.L){e.preventDefault();tape625()}}catch(x){}},true);
try{Object.assign(window.TR363=window.TR363||{},{'Sucre chargé : ':'Sugar loaded: ','Fenêtres : ':'Windows: ','ouvertes':'open','fermées':'closed'})}catch(e){}
