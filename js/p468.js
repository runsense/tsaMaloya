// ===== p468 : le combat rapproché dans les incarnations, sur place, à l'épaule (suite de p467).
// Face à un chasseur seul — ou à un chasseur et son chien quand on a trouvé l'arme cachée (p464) — on peut désormais se battre
// ici même, sans changer d'écran — au pavé numérique comme les duels et la vue du camp (v482) : 1 = coup léger · 2 = coup lourd
// (lent, interrompu si l'on est touché) · 3 tenu = parer · 0 = rouler ; J K L Espace et la souris marchent aussi. Parer (une parade juste avant le coup fait vaciller le chasseur) · Espace = esquiver en roulant.
// Le chasseur prévient avant de frapper (il lève son arme, une lueur rouge) ; le chien mord de temps en temps si on ne roule pas.
// Le duel de légende reste proposé. Gagner : le chemin est libre ; perdre : on est repris, comme avant. =====
let C468=null;
function choix468(I,o,chien,duel,fuir){I.pause=1;const d=document.createElement('div');d.id='ch468';d.style.cssText='position:fixed;inset:0;z-index:70;display:flex;align-items:center;justify-content:center;background:rgba(10,8,4,.55)';
 d.innerHTML='<div class="bloc" style="max-width:560px;background:#2a2218;color:#f1e6cc;padding:20px;border:1px solid #8a7040;border-radius:10px;font-family:Georgia,serif"><h2 style="margin-top:0">'+(chien?'Un chasseur et son chien':'Un chasseur, seul')+'</h2><p>'+(chien?'Le chien a flairé votre trace ; l’homme arme déjà.':'Il est sans chien. Il vous a vu et lève son arme.')+'</p><p style="font-size:13px;opacity:.85">Corps à corps : <b>4</b> (ou J) coup léger · <b>5</b> (ou K) coup lourd · <b>6</b> tenu (ou L) parer · <b>pavé 0</b> (ou Espace) rouler.</p><button class="bt" data-c="ici">Combattre ici</button> <button class="bt sec" data-c="duel">Duel de légende</button> <button class="bt sec" data-c="fuir">Fuir</button></div>';
 document.body.appendChild(d);d.querySelector('[data-c="ici"]').onclick=()=>{d.remove();combat468(I,o,chien,fuir)};d.querySelector('[data-c="duel"]').onclick=()=>{d.remove();duel()};d.querySelector('[data-c="fuir"]').onclick=()=>{d.remove();I.pause=0;fuir()}}
function combat468(I,o,chien,perdu){const niv=typeof incNiv287==='function'?incNiv287():0,arme=I.arme464||(niv>=1?'sagaie':'bâton');
 const C={I,o,chien,pvH:90+niv*20,pvHm:90+niv*20,pvC:chien?95:80,pvCm:chien?95:80,t:0,prochC:1.6,etat:'',tEtat:0,parade:false,tPar:-9,esq:0,lourd:0,chienT:3,vac:0,fin:0};C468=C;I.pause=1;
 // on se fait face, à deux mètres
 const a=Math.atan2(o.x-I.h.x,o.z-I.h.z);I.h.ang=a;o.ang=a+Math.PI;const dx=Math.sin(a),dz=Math.cos(a);o.x=I.h.x+dx*2.3;o.z=I.h.z+dz*2.3;I.yaw=a+Math.PI;I.dist=Math.min(I.dist||3,3);
 try{incClip287(I.h,'repos_debout');incClip287(o,'garde')}catch(e){}
 const hud=document.createElement('div');hud.id='c468';hud.style.cssText='position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:69;width:min(520px,90vw);font:600 12px system-ui;color:#f1e6cc;text-shadow:0 1px 2px #000;pointer-events:none';
 hud.innerHTML='<div>Vous <span id="c468h" style="display:block;height:9px;background:#0008;border-radius:4px"><i style="display:block;height:9px;width:100%;background:#7ac06a;border-radius:4px"></i></span></div><div style="margin-top:6px">'+(chien?'Le chasseur et son chien':'Le chasseur')+' <span id="c468c" style="display:block;height:9px;background:#0008;border-radius:4px"><i style="display:block;height:9px;width:100%;background:#d0603a;border-radius:4px"></i></span></div><div id="c468m" style="margin-top:6px;text-align:center;font-size:14px"></div>';
 document.body.appendChild(hud);
 const cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d'),gr=g.createRadialGradient(32,32,2,32,32,32);gr.addColorStop(0,'rgba(255,60,40,.9)');gr.addColorStop(1,'rgba(255,40,20,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);
 C.lueur=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:0}));C.lueur.scale.set(1.4,1.4,1);I.S3.add(C.lueur);
 C.msg=t=>{const m=document.getElementById('c468m');if(m)m.textContent=t};C.msg('Il approche…');C.last=performance.now();
 const maj=()=>{const h=document.querySelector('#c468h i'),c=document.querySelector('#c468c i');if(h)h.style.width=Math.max(0,C.pvH/C.pvHm*100)+'%';if(c)c.style.width=Math.max(0,C.pvC/C.pvCm*100)+'%'};
 const coup=C.coup=(qui,d)=>{if(qui==='C'){C.pvC-=d;if(C.lourdC){C.lourdC=0}C.msg(d>=15?'Coup lourd !':'Touché.');try{incClip287(o,'marche_blesse');setTimeout(()=>{if(C468===C&&!C.fin)incClip287(o,'garde')},350)}catch(e){}}
  else{if(C.esq>0){C.msg('Esquivé.');return}let dd=d;if(C.parade){const juste=C.t-C.tPar<.28;dd=Math.round(d*(juste?0:.2));if(juste){C.vac=1.1;C.msg('Parade juste : il vacille !')}else C.msg('Paré.')}else C.msg('Il vous touche.');C.pvH-=dd;if(C.lourd&&dd>0){C.lourd=0;C.msg('Votre coup lourd est interrompu.')}}maj();
  if(C.pvC<=0)fin(true);else if(C.pvH<=0)fin(false)};
 const fin=ok=>{if(C.fin)return;C.fin=1;C468=null;setTimeout(()=>{try{hud.remove();I.S3.remove(C.lueur)}catch(e){}if(INC!==I)return;I.pause=0;I.last=performance.now();
  if(ok){try{incClip287(o,'chute_mort')}catch(e){}o.hs=1;setTimeout(()=>{if(o.root)o.root.visible=false;if(o.chien)o.chien.visible=false},1600);incMsg287(chien?'Le chasseur et son chien sont à terre. Le chemin est libre.':'Le chasseur est à terre. Le chemin est libre.')}
  else{o.def464=0;perdu()}},ok?900:400)};
 C.act=k=>{if(C.fin||C.etat)return;if(k==='leger'){C.etat='leger';C.tEtat=.38;try{incClip287(I.h,arme==='fusil'?'fusil':arme==='sagaie'?'sagaie':arme==='sabre'?'sabre':'baton_coup')}catch(e){}}
  else if(k==='lourd'){C.etat='lourd';C.tEtat=.85;C.lourd=1;try{incClip287(I.h,arme==='sagaie'?'sagaie':arme==='sabre'?'sabre':'baton_coup')}catch(e){}C.msg('Coup lourd…')}
  else if(k==='esq'){C.etat='esq';C.tEtat=.55;C.esq=.45;try{incClip287(I.h,'rouler')}catch(e){}const s=Math.random()<.5?1:-1,a2=I.h.ang+Math.PI/2*s;I.h.x+=Math.sin(a2)*1.2;I.h.z+=Math.cos(a2)*1.2}};
 const tick=()=>{if(C468!==C||INC!==I)return;const n=performance.now(),dt=Math.min(.05,(n-C.last)/1000);C.last=n;C.t+=dt;
  // on se regarde
  const a=Math.atan2(o.x-I.h.x,o.z-I.h.z);I.h.ang=a;o.ang=a+Math.PI;const d=Math.hypot(o.x-I.h.x,o.z-I.h.z);if(d>2.4){o.x-=Math.sin(a)*dt*1.6;o.z-=Math.cos(a)*dt*1.6}
  if(C.esq>0)C.esq-=dt;if(C.vac>0)C.vac-=dt;
  // les gestes du héros
  if(C.etat){C.tEtat-=dt;if(C.tEtat<=0){const e=C.etat;C.etat='';if(e==='leger'&&d<3.2)coup('C',arme==='fusil'?11:arme==='sagaie'||arme==='sabre'?10:8);if(e==='lourd'&&C.lourd&&d<3.4){C.lourd=0;coup('C',arme==='sagaie'?20:17)}try{incClip287(I.h,'repos_debout')}catch(e2){}}}
  // le chasseur : il prévient, puis frappe
  if(C.vac<=0){C.prochC-=dt;if(C.prochC<=0&&!C.lourdC){C.lourdC=.75;C.msg('Il lève son arme !');try{incClip287(o,Math.random()<.5?'sabre':'baton_coup')}catch(e){}}
   if(C.lourdC){C.lourdC-=dt;C.lueur.material.opacity=.4+.5*Math.sin(n/60);if(C.lourdC<=0){C.lourdC=0;C.lueur.material.opacity=0;if(d<3.4)coup('H',13+niv*2);C.prochC=1.3+Math.random()*1.1;try{incClip287(o,'garde')}catch(e){}}}}
  else{C.lueur.material.opacity=0;C.lourdC=0}
  C.lueur.position.set(o.x,I.hAt(o.x,o.z)+1.7,o.z);
  // le chien mord si l'on ne roule pas
  if(chien&&o.chien){C.chienT-=dt;const a2=o.ang+1.1;o.chien.position.set(I.h.x+Math.sin(a2)*1.3,I.hAt(I.h.x,I.h.z),I.h.z+Math.cos(a2)*1.3);o.chien.rotation.y=a2+Math.PI/2;if(C.chienT<=0){C.chienT=2.6+Math.random()*1.6;if(C.esq>0)C.msg('Le chien mord dans le vide.');else{C.pvH-=6;C.msg('Le chien vous mord !');maj();if(C.pvH<=0)fin(false)}}}
  // les compagnons aident : un coup de bâton de temps en temps, ou ils détournent le chien (v485)
  if(!C.fin&&I.cps&&I.cps.length){C.compT=(C.compT==null?3:C.compT)-dt;I.cps.forEach((cp,k)=>{if(!cp)return;const a3=I.h.ang+(k%2?-1:1)*(1.9+k*.3);cp.x+=(I.h.x+Math.sin(a3)*1.6-cp.x)*Math.min(1,dt*3);cp.z+=(I.h.z+Math.cos(a3)*1.6-cp.z)*Math.min(1,dt*3);cp.ang=Math.atan2(o.x-cp.x,o.z-cp.z)});
   if(C.compT<=0){C.compT=3.4+Math.random()*1.6;const cp=I.cps[Math.floor(Math.random()*I.cps.length)],nm=(cp&&((cp.d&&cp.d.n)||cp.n))||'votre compagnon';
    if(chien&&Math.random()<.5){C.chienT+=2.5;C.msg(nm+' détourne le chien.')}else{try{incClip287(cp,'baton_coup');setTimeout(()=>{try{incClip287(cp,'garde')}catch(e){}},500)}catch(e){}coup('C',5);if(!C.fin)C.msg(nm+' frappe le chasseur.')}}}
  if(!C.fin)requestAnimationFrame(tick)};tick()}
// les touches du combat (en capture : rien d'autre ne bouge pendant le corps à corps)
const PAR468=(k,c)=>k==='l'||k==='shift'||c==='Numpad6'||c==='Digit6';
addEventListener('keydown',e=>{const C=C468;if(!C)return;const k=(e.key||'').toLowerCase(),c=e.code||'';let a=null;if(k==='j'||c==='Numpad4'||c==='Digit4')a='leger';else if(k==='k'||c==='Numpad5'||c==='Digit5')a='lourd';else if(k===' '||c==='Numpad0'||c==='Digit0')a='esq';else if(PAR468(k,c)){if(!C.parade){C.parade=true;C.tPar=C.t}}else return;e.preventDefault();e.stopImmediatePropagation();if(a)C.act(a)},true);
addEventListener('keyup',e=>{const C=C468;if(!C)return;const k=(e.key||'').toLowerCase();if(PAR468(k,e.code||'')){C.parade=false;e.stopImmediatePropagation()}},true);
addEventListener('mousedown',e=>{const C=C468;if(!C||!e.target||e.target.tagName!=='CANVAS')return;e.preventDefault();e.stopImmediatePropagation();C.act(e.button===2?'lourd':'leger')},true);
addEventListener('contextmenu',e=>{if(C468)e.preventDefault()},true);
// brancher : le chasseur seul (p287) et le chasseur avec son chien quand on a l'arme (p464)
function legende468(I,o,chien,perdu){const adv=(parseInt(((I.C&&I.C.an)||'').match(/\d{4}/)||[0],10)||0)>=1742?'mussard':(I.ci===0&&I.cp<.2?'commandeur':'milicien');const k=typeof incCombattant287==='function'&&incCombattant287();
 if(!k||typeof ouvrirDuel!=='function'){I.pause=0;perdu();return}if(chien){try{const f=DUE.F[k];f.pv=Math.round(f.pv*.8)}catch(e){}}I.duel=1;if(chien)window.CHIEN630=1;/* v630 : le chasseur vient avec son chien : le chien est aussi dans le duel */
 ouvrirDuel(k,adv,r=>{setTimeout(()=>{if(!INC)return;I.duel=0;window.BTUON=1;I.last=performance.now();if(r&&r.ok){o.hs=1;if(o.root)o.root.visible=false;if(o.chien)o.chien.visible=false;I.pause=0;incMsg287('Le chasseur est à terre. Le chemin est libre.')}else{I.pause=0;perdu()}},200)})}
{const d0=incDefi287;incDefi287=function(o){const I=INC;if(!I)return d0.apply(this,arguments);
  choix468(I,o,false,()=>legende468(I,o,false,()=>incPris287(o)),()=>{incPris287(o)})}}
{const p0=incPris287;incPris287=function(o){const I=INC;try{if(I&&o&&!o.seul&&I.arme464&&!o.hs&&!o.def468&&!o.def464){o.def468=1;const self=this;
  choix468(I,o,true,()=>legende468(I,o,true,()=>{o.def464=1;p0.call(self,o);setTimeout(()=>{o.def464=0},4000)}),()=>{o.def464=1;p0.call(self,o);setTimeout(()=>{o.def464=0},4000)});return}}catch(e){console.warn('p468',e)}
  if(o)o.def468=0;return p0.apply(this,arguments)}}
try{Object.assign(window.TR363=window.TR363||{},{"Combattre ici":"Fight here","Duel de légende":"Legend duel","Fuir":"Flee"})}catch(e){}
// la manette pendant le corps à corps : RB coup léger, RT coup lourd, LB parer, A rouler (déjà Espace)
try{const t=CTX450.find(c=>c.id==='inc287');if(t){t.b.RB='1';t.b.RT='2';t.b.LB='3'}}catch(e){}
