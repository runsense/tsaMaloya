// ===== p664 : la gestion vit à l'écran, à toutes les époques (remarque de l'auteur du 12/12 : « pas que pour 1663 ») =====
// · Quand un chiffre du bandeau change (vivres, gens, santé, cohésion, traque, bois…), le gain ou la perte monte au-dessus de lui
//   (+2 en vert, −3 en rouge) et la valeur saute un instant.
// · Le cyclone s'annonce : à trois saisons ou moins, une spirale tourne près du bandeau, plus vite à mesure qu'il approche ; quand
//   il frappe, une grande spirale de nuages et de pluie balaie l'écran.
// · Les bras disponibles se voient : un halo doré pulse sous les pieds de ceux qui n'ont rien à faire, au camp ; la case « Bras »
//   du bandeau s'allume tant qu'il en reste de libres.
(function(){const st=document.createElement('style');st.textContent=`
#dl664L{position:fixed;inset:0;pointer-events:none;z-index:9000}#dl664L .dl664{position:absolute;transform:translateX(-50%);font:700 14px Georgia,serif;pointer-events:none;white-space:nowrap;text-shadow:0 1px 3px #000,0 0 6px rgba(0,0,0,.6);animation:dl664 1.5s ease-out forwards;z-index:5}
@keyframes dl664{0%{opacity:0;transform:translate(-50%,6px) scale(.7)}15%{opacity:1;transform:translate(-50%,-4px) scale(1.15)}100%{opacity:0;transform:translate(-50%,-30px) scale(1)}}
#dl664L .hal664{position:absolute;border-radius:8px;box-shadow:0 0 0 1px rgba(232,190,90,.55),0 0 12px rgba(232,190,90,.45);animation:halo664 1.6s ease-in-out infinite}
@keyframes halo664{50%{box-shadow:0 0 0 2px rgba(232,190,90,.8),0 0 18px rgba(232,190,90,.7)}}
#cyc664{position:fixed;z-index:70;right:14px;top:120px;display:flex;align-items:center;gap:8px;padding:6px 10px 6px 6px;border-radius:24px;background:rgba(20,26,34,.82);border:1px solid #6a8aa8;color:#e6eef6;font:12px Georgia,serif;pointer-events:none}
#cyc664 svg{width:34px;height:34px;animation:rot664 var(--v,3s) linear infinite}@keyframes rot664{to{transform:rotate(-360deg)}}
#cycF664{position:fixed;inset:0;z-index:95;pointer-events:none;overflow:hidden;background:radial-gradient(ellipse at 50% 50%,rgba(40,50,60,.15),rgba(10,16,24,.75));opacity:0;transition:opacity .6s}#cycF664.on{opacity:1}
#cycF664 svg{position:absolute;left:50%;top:50%;width:150vmax;height:150vmax;margin:-75vmax 0 0 -75vmax;animation:rot664 2.4s linear infinite;opacity:.85}
#cycF664 i{position:absolute;top:-10%;width:2px;height:22%;background:linear-gradient(transparent,rgba(200,220,240,.7));transform:rotate(18deg);animation:pl664 .5s linear infinite}@keyframes pl664{to{transform:translate(-120px,130vh) rotate(18deg)}}
#cycF664 b{position:absolute;left:50%;bottom:16%;transform:translateX(-50%);font:700 30px Georgia,serif;color:#e6eef6;letter-spacing:.08em;text-shadow:0 2px 10px #000}`;document.head.appendChild(st)})();
function spirale664(n,col){let p='';for(let b=0;b<n;b++){let d='';for(let i=0;i<=60;i++){const a=i/60*Math.PI*3.2+b*Math.PI*2/n,r=4+i*.75;d+=(i?'L':'M')+(50+Math.cos(a)*r).toFixed(1)+' '+(50+Math.sin(a)*r).toFixed(1)}p+='<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+(3.2-b*.3)+'" stroke-linecap="round" opacity="'+(.9-b*.12)+'"/>'}
 return '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="6" fill="'+col+'" opacity=".7"/>'+p+'</svg>'}
// ---------- les chiffres qui bougent ----------
const DL664={S:null,v:{}};
const VAL664={'Personnes':()=>S.gens,'Bras':()=>S.bras,'Gens libres':()=>S.bras,'Vivres':()=>Math.floor(S.vivres),'Santé':()=>Math.round(S.sante),'Cohésion':()=>Math.round(S.coh),'Traque':()=>Math.round(S.traque),'Menace marronne':()=>Math.round(S.ins||0),
 'Mystique':()=>S.myst||0,'Bétail':()=>S.bet||0,'Fusils':()=>S.fu||0,'Savoir':()=>S.savoir,'Bois · Paille · Pierre':()=>(S.res?S.res.bois+S.res.paille+S.res.pierre:0)};
const MAUV664={'Traque':1,'Menace marronne':1};
setInterval(()=>{try{const sd=document.getElementById('stats');if(typeof S==='undefined'||!S||S.fin||!sd||!sd.offsetParent){const h=document.getElementById('hal664');if(h)h.remove();return}
 if(DL664.S!==S){DL664.S=S;DL664.v={};for(const k in VAL664){try{DL664.v[k]=VAL664[k]()}catch(e){}}return}
 const cases=[...sd.querySelectorAll('.st')];
 for(const k in VAL664){let v;try{v=VAL664[k]()}catch(e){continue}if(typeof v!=='number'||isNaN(v))continue;const a=DL664.v[k];DL664.v[k]=v;if(a==null||a===v)continue;
  const c=cases.find(x=>(x.querySelector('small')||{}).textContent===k);if(!c)continue;const R=c.getBoundingClientRect();if(!R.width)continue;const d=v-a,bon=MAUV664[k]?d<0:d>0,s=document.createElement('span');s.className='dl664';
  s.textContent=(d>0?'+':'−')+(Math.abs(d)%1?Math.abs(d).toFixed(1):Math.abs(d));s.style.color=bon?'#8ae07a':'#ff7a5a';s.style.left=(R.left+R.width/2)+'px';s.style.top=(R.top-4)+'px';calque664().appendChild(s);setTimeout(()=>s.remove(),1600)}
 // la case « Bras » s'allume tant qu'il reste des bras libres : un halo posé par-dessus (la case elle-même est redessinée sans cesse)
 const b=cases.find(x=>/^(Bras|Gens libres)$/.test((x.querySelector('small')||{}).textContent||''));let h=document.getElementById('hal664');
 if(b&&(S.bras||0)>0){const R=b.getBoundingClientRect();if(!h){h=document.createElement('i');h.id='hal664';h.className='hal664';calque664().appendChild(h)}h.style.left=(R.left-2)+'px';h.style.top=(R.top-2)+'px';h.style.width=(R.width+4)+'px';h.style.height=(R.height+4)+'px'}else if(h)h.remove()}catch(e){}},250);
function calque664(){let L=document.getElementById('dl664L');if(!L){L=document.createElement('div');L.id='dl664L';document.body.appendChild(L)}return L}
// le bandeau est redessiné souvent : la valeur gardée évite de rejouer le chiffre ; le halo est remis au tour suivant
// ---------- le cyclone ----------
setInterval(()=>{try{let d=document.getElementById('cyc664');const c=typeof S!=='undefined'&&S&&!S.fin&&S.cyc,n=c&&c.in;
 if(!c||n==null||n>3||n<0){if(d)d.remove();return}
 if(!d){d=document.createElement('div');d.id='cyc664';d.innerHTML=spirale664(4,'#bcd4ea')+'<span></span>';document.body.appendChild(d)}
 d.style.setProperty('--v',(n<=0?.8:n===1?1.2:n===2?2:3)+'s');d.querySelector('span').innerHTML=n<=0?'<b>Le cyclone arrive</b>':'Cyclone dans <b>'+n+'</b> saison'+(n>1?'s':'')+(S.abri?' · abri prêt':' · <b style="color:#ffb070">pas d’abri</b>')}catch(e){}},500);
{const cy=cyclone;cyclone=function(){const r=cy.apply(this,arguments);try{if(!document.getElementById('cycF664')){const f=document.createElement('div');f.id='cycF664';
  f.innerHTML=spirale664(5,'rgba(220,232,244,.75)')+Array.from({length:40},(_,i)=>'<i style="left:'+(Math.random()*110)+'%;animation-delay:'+(-Math.random()*.5)+'s;animation-duration:'+(.35+Math.random()*.3)+'s"></i>').join('')+'<b>Cyclone</b>';
  document.body.appendChild(f);requestAnimationFrame(()=>f.classList.add('on'));setTimeout(()=>{f.classList.remove('on');setTimeout(()=>f.remove(),700)},2600)}}catch(e){}return r}}
// ---------- les halos des bras disponibles, au camp (vue 3D) ----------
{const cb=cvBoucle;cvBoucle=function(){const r=cb.apply(this,arguments);try{if(typeof P3!=='undefined'&&P3.on&&P3.M&&typeof inactifs233==='function'){const L=new Set(inactifs233().map(p=>p.id)),t=performance.now()/1000;
  for(const id in P3.M){const m=P3.M[id];if(!m||!m.o)continue;const sc=m.o.g.scene;if(!m.halo664){const h=new THREE.Mesh(new THREE.RingGeometry(.42,.6,32).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xf0c860,transparent:true,opacity:.7,depthWrite:false,side:THREE.DoubleSide}));h.position.y=.05;h.renderOrder=3;sc.add(h);m.halo664=h}
   const h=m.halo664,on=L.has(+id);h.visible=on;if(on){const k=(1/(sc.scale.x||1))*(1+.12*Math.sin(t*4+(+id)));h.scale.set(k,k,k);h.material.opacity=.45+.3*Math.sin(t*4+(+id))}}}}catch(e){}return r}}
try{Object.assign(window.TR363=window.TR363||{},{'La loi du 20 mai 1802':'The law of 20 May 1802','La police des habitations':'Policing the estates','Monter plus haut':'Climb higher','Garder les sentiers connus':'Keep to the known paths','Appliquer ses règlements':'Enforce his regulations','Fermer les yeux sur les billets':'Turn a blind eye to the passes','Le cyclone arrive':'The cyclone is coming','Cyclone':'Cyclone','Planteur et botaniste de Saint-Benoît (1747 – 1825)':'Planter and botanist of Saint-Benoît (1747 – 1825)'})}catch(e){}
// ---------- les textures varient dans tous les jeux (pas seulement les incarnations) ----------
// La variation sans répétition visible (p629 : solsVaries653) passe sur toute scène rendue — épopées, utopies, batailles, camp,
// infiltration, abordage… — une fois toutes les trois secondes par scène ; elle ne touche que les sols texturés répétés.
/* THREE arrive après ce script : on attend qu'il soit là pour poser le relais */
(function pose664(){if(typeof THREE==='undefined'||!THREE.WebGLRenderer){setTimeout(pose664,500);return}if(THREE.WebGLRenderer.v664)return;const W0=THREE.WebGLRenderer,vu=new WeakMap();
 const W1=function(...a){const r=new W0(...a),r0=r.render;r.render=function(sc,cam){try{if(sc&&sc.isScene&&typeof solsVaries653==='function'){const t=performance.now(),d=vu.get(sc)||0;if(t-d>3000){vu.set(sc,t);solsVaries653(sc)}}}catch(e){}return r0.call(this,sc,cam)};return r};
 W1.prototype=W0.prototype;Object.setPrototypeOf(W1,W0);W1.v664=1;try{THREE.WebGLRenderer=W1}catch(e){}})();
// ---------- les menus ont des vignettes ----------
// Le choix de l'histoire montre un tableau : la ravine des Hauts (marronnage), les exilés de 1646 (colonie), les roches des Hauts dans la brume
// (épopées marronnes), la flotte de 1598 (épopées coloniales), la carte d'al-Idrisi (contes et légendes), l'établissement de 1654 et la prise de 1649 (utopies).
(function(){const st=document.createElement('style');st.textContent='#ecran .bloc button.op.vg664{display:grid;grid-template-columns:96px 1fr;grid-template-rows:auto auto;column-gap:12px;align-items:center;text-align:left}#ecran .bloc button.op.vg664>i{grid-row:1/3;width:96px;height:64px;border-radius:6px;background-size:cover;background-position:center;box-shadow:0 2px 8px rgba(0,0,0,.45);border:1px solid rgba(232,190,90,.45)}@media (max-width:520px){#ecran .bloc button.op.vg664{grid-template-columns:64px 1fr}#ecran .bloc button.op.vg664>i{width:64px;height:48px}}';document.head.appendChild(st)})();
{const cv=choixVoie;choixVoie=function(){const r=cv.apply(this,arguments);try{if(typeof PEINT306==='undefined')return r;const M={'v-m':'1200','v-c':'1646','v-epo':'1663','v-epc':'1598','v-epk':'1153','ut-m':'1654','ut-c':'1649'};[...document.querySelectorAll('#ecran button.op')].forEach(b=>{if(!b.id&&/utopies marronnes/i.test(b.textContent))b.dataset.vg='ut-m';if(!b.id&&/utopies coloniales/i.test(b.textContent))b.dataset.vg='ut-c'});for(const id in M){const b=document.getElementById(id)||document.querySelector('#ecran button.op[data-vg="'+id+'"]');if(!b||b.classList.contains('vg664')||!PEINT306[M[id]])continue;const i=document.createElement('i');i.style.backgroundImage='url('+PEINT306[M[id]]+')';b.prepend(i);b.classList.add('vg664')}}catch(e){}return r}}
