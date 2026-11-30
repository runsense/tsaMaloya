
// ===== p456 : un seul bouton pour le son =====
// Il y avait trois boutons : « 🔊 Son » (tout couper), 🎵 en bas à gauche (la musique seule) et 📻 (la radio SoundCloud).
// Tout passe maintenant par « 🔊 Son », à côté de Carte : un clic ouvre un petit panneau — le son du jeu, le volume, la musique
// (l'ambiance reste quand on la coupe), et la radio. Les boutons 🎵 et 📻 du bas disparaissent ; le volume est retenu.
try{const v=parseFloat(localStorage.getItem('tsa-vol'));if(v>=0&&v<=1&&typeof SND!=='undefined')SND.vol=v}catch(e){}
{const st=document.createElement('style');st.textContent='#radio222,#mus438b{display:none!important}#son456{position:fixed;z-index:10050;background:#1d1a16f2;border:1px solid #8a7450;border-radius:12px;padding:12px 14px;color:#f2ead6;font:14px system-ui;min-width:250px;box-shadow:0 6px 24px #000a}#son456 h4{margin:0 0 8px;font-size:15px;color:#e8be5a}#son456 .l{display:flex;align-items:center;gap:10px;margin:8px 0}#son456 .l span{flex:1}#son456 button{background:#2a241c;color:#f2ead6;border:1px solid #6a5a40;border-radius:8px;padding:5px 10px;cursor:pointer;font:inherit}#son456 button.on{background:#e8be5a;color:#1d1a16;border-color:#e8be5a}#son456 input[type=range]{flex:1}#son456 small{opacity:.65;display:block;margin-top:2px}';document.head.appendChild(st)}
function panneau456(ancre){let p=document.getElementById('son456');if(p){p.remove();return}p=document.createElement('div');p.id='son456';
 const musOff=()=>typeof MUS438!=='undefined'&&MUS438.off,radioOn=()=>typeof RADIO222!=='undefined'&&!!RADIO222.el;
 const rend=()=>{p.innerHTML='<h4>Son</h4>'+
  '<div class="l"><span>Son du jeu</span><button id="s456on" class="'+(SND.on?'on':'')+'">'+(SND.on?'🔊 Allumé':'🔇 Coupé')+'</button></div>'+
  '<div class="l"><span>Volume</span><input id="s456v" type="range" min="0" max="1" step="0.05" value="'+(SND.vol||.5)+'"></div>'+
  '<div class="l"><span>Musique<small>Coupée, l’ambiance reste : mer, vent, pluie, oiseaux.</small></span><button id="s456m" class="'+(musOff()?'':'on')+'">'+(musOff()?'🔇 Coupée':'🎵 Allumée')+'</button></div>'+
  '<div class="l"><span>Radio lontan<small>Une playlist SoundCloud en fond.</small></span><button id="s456r" class="'+(radioOn()?'on':'')+'">📻 '+(radioOn()?'En cours':'Choisir')+'</button></div>';
  p.querySelector('#s456on').onclick=()=>{try{sndBasculer()}catch(e){}rend()};
  p.querySelector('#s456v').oninput=e=>{const v=+e.target.value;SND.vol=v;try{localStorage.setItem('tsa-vol',String(v))}catch(_){}const c=SND.ctx;if(c&&SND.out&&SND.on)SND.out.gain.setTargetAtTime(v*(radioOn()?.3:1),c.currentTime,.05)};
  p.querySelector('#s456m').onclick=()=>{const b=document.getElementById('mus438b');if(b)b.click();else if(typeof MUS438!=='undefined')MUS438.off=!MUS438.off;rend()};
  p.querySelector('#s456r').onclick=()=>{p.remove();try{panneau222()}catch(e){}}};
 rend();document.body.appendChild(p);const r=ancre.getBoundingClientRect();p.style.top=Math.min(innerHeight-260,r.bottom+6)+'px';p.style.left=Math.max(8,Math.min(innerWidth-p.offsetWidth-8,r.left))+'px';
 setTimeout(()=>{const ferme=e=>{if(!p.contains(e.target)&&!(e.target.closest&&e.target.closest('.sndP'))){p.remove();removeEventListener('pointerdown',ferme,true)}};addEventListener('pointerdown',ferme,true)},0)}
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.sndP');if(!b)return;e.preventDefault();e.stopImmediatePropagation();panneau456(b)},true);
// ===== (p456, suite) la musique de bataille : un bouton qui change de style, au hasard =====
// Pendant une bataille, un bouton en haut à droite : chaque clic tire un autre style au hasard — malbar, kabar (kabaré, kasse, maligasse,
// maloya), comptoirs (maloya au mode « oriental », la valiha), moringue, électro, dancehall. Trois clics rapprochés coupent la musique
// de bataille (retenu) ; un clic de plus la rallume. L'électro et le dancehall sont calculés ici : rythmes originaux, aucun emprunt.
// 🎮 Électro et dancehall sont des anachronismes voulus, au choix du joueur ; les autres styles sont des musiques de l'île.
const BTM456={cur:null,k:'',off:false,clics:[]};const enBat456=()=>!!((typeof BT!=='undefined'&&BT&&BT.el&&document.body.contains(BT.el)&&!BT.fin)||document.getElementById('btu'));try{BTM456.off=localStorage.getItem('btm456')==='0'}catch(e){}
const STY456={malbar:{n:'Malbar',b:['malbar','malbar2']},kabar:{n:'Kabar',b:['kabare','kasse','maligasse','maloya1']},comptoirs:{n:'Comptoirs',b:['maloya2']},moring:{n:'Moringue',b:['moring']},electro:{n:'Électro',s:'electro'},dancehall:{n:'Dancehall',s:'dancehall'}};
function synth456(c,dest,k){// boucle calculée : un pas de 16e, programmé un peu en avance
 const bpm=k==='electro'?124:94,pas=60/bpm/4,bus=c.createGain();bus.gain.value=0;bus.gain.setTargetAtTime(.55,c.currentTime,.4);bus.connect(dest);
 const kick=t=>{const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(42,t+.16);g.gain.setValueAtTime(.9,t);g.gain.exponentialRampToValueAtTime(.001,t+.32);o.connect(g);g.connect(bus);o.start(t);o.stop(t+.35)};
 const bruit=(t,d,f,v,type)=>{const s=c.createBufferSource();s.buffer=SND.bruit;const F=c.createBiquadFilter();F.type=type||'highpass';F.frequency.value=f;const g=c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(F);F.connect(g);g.connect(bus);s.start(t,Math.random());s.stop(t+d+.02)};
 const note=(t,f,d,v,type,fl)=>{const o=c.createOscillator(),g=c.createGain(),F=c.createBiquadFilter();o.type=type;o.frequency.value=f;F.type='lowpass';F.frequency.setValueAtTime(fl,t);F.frequency.exponentialRampToValueAtTime(Math.max(120,fl*.25),t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(F);F.connect(g);g.connect(bus);o.start(t);o.stop(t+d+.05)};
 const hz=m=>440*Math.pow(2,(m-69)/12);
 // électro : la mineur, la-do-mi-sol en arpège ; dancehall : basse ronde ré mineur, accord piqué sur le contretemps
 const ARP=[45,48,52,55,57,55,52,48],BAS_D=[38,38,41,43],ACC=[62,65,69];
 let i=0,t0=c.currentTime+.1,stop=false;const h=setInterval(()=>{if(stop)return;while(t0<c.currentTime+.25){const s=i%16,mes=Math.floor(i/16);
   if(k==='electro'){if(s%4===0)kick(t0);if(s%4===2)bruit(t0,.06,7000,.25);if(s===4||s===12)bruit(t0,.18,1800,.35,'bandpass');note(t0,hz(ARP[(i+(mes%4===3?2:0))%8]),pas*.9,.18,'sawtooth',2400+1200*Math.sin(i/9))}
   else{if(s===0||s===8)kick(t0);if(s===3||s===6||s===11||s===14)bruit(t0,.12,2500,.45,'bandpass');if(s%2===0)bruit(t0,.03,8000,.12);
    if(s===0||s===6||s===8||s===14)note(t0,hz(BAS_D[mes%4]),pas*2.2,.38,'sine',600);if(s===2||s===10)ACC.forEach(m=>note(t0,hz(m+(mes%4===2?-2:0)),.09,.07,'square',3000))}
   t0+=pas;i++}},50);
 return {stop(){stop=true;clearInterval(h);try{bus.gain.setTargetAtTime(0,c.currentTime,.4);setTimeout(()=>bus.disconnect(),2000)}catch(e){}}}}
function joue456(k){try{if(BTM456.cur){BTM456.cur.stop();BTM456.cur=null}const c=typeof sndPret==='function'&&sndPret();if(!c||!k)return;BTM456.k=k;const S_=STY456[k];
 BTM456.cur=S_.s?synth456(c,SND.out,S_.s):boucle194(c,SND.out,S_.b[Math.floor(Math.random()*S_.b.length)],.8)}catch(e){}majB456()}
function hasard456(){const ks=Object.keys(STY456).filter(k=>k!==BTM456.k);return ks[Math.floor(Math.random()*ks.length)]}
function majB456(){const b=document.getElementById('btm456');if(!b)return;b.textContent=BTM456.off?'🔇 Musique':'🎶 '+(STY456[BTM456.k]?STY456[BTM456.k].n:'Musique');b.title=BTM456.off?'Musique de bataille coupée — cliquez pour la rallumer':'Cliquez : un autre style, au hasard · trois clics rapprochés : couper'}
// la musique de combat d'origine se tait tant qu'un style joue
try{const t0=PRE72.tambGuerre.f;PRE72.tambGuerre.f=function(){if(enBat456()&&(BTM456.cur||BTM456.off))return;return t0.apply(this,arguments)}}catch(e){}
try{const m0=mus237;mus237=function(k){if(k==='combat'&&enBat456()&&(BTM456.cur||BTM456.off))return {stop(){}};return m0.apply(this,arguments)}}catch(e){}
setInterval(()=>{try{const enB=enBat456();let b=document.getElementById('btm456');
 if(!enB){if(b)b.remove();if(BTM456.cur){BTM456.cur.stop();BTM456.cur=null;BTM456.k=''}return}
 if(!b){b=document.createElement('button');b.id='btm456';b.className='bt sec';b.style.cssText='position:fixed;top:12px;right:12px;z-index:10040;font:600 14px system-ui;padding:6px 12px';
  b.onclick=e=>{e.stopPropagation();const n=performance.now();BTM456.clics=BTM456.clics.filter(x=>n-x<1500);BTM456.clics.push(n);
   if(BTM456.off){BTM456.off=false;BTM456.clics=[];try{localStorage.setItem('btm456','1')}catch(_){}joue456(hasard456());return}
   if(BTM456.clics.length>=3){BTM456.off=true;BTM456.clics=[];try{localStorage.setItem('btm456','0')}catch(_){}if(BTM456.cur){BTM456.cur.stop();BTM456.cur=null}majB456();return}
   joue456(hasard456())};document.body.appendChild(b);majB456()}
 if(!BTM456.off&&!BTM456.cur)joue456(hasard456())}catch(e){}},700);
