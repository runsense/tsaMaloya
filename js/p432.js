
// ===== p432 : des commandes qui guident au lieu d'encombrer.
// · Les barres des gestes de base (manger, boire, dormir, armes, groupe, talents) restent légères : translucides (36 %),
//   pleines quand la souris passe dessus ; la touche qu'on presse s'illumine sur son bouton.
// · Ce qui demande une touche, Entrée ou un clic s'affiche au centre de l'écran, en touches de clavier — surtout quand on est bloqué.
// · En duel, un enchaînement commencé s'affiche au centre : les touches déjà jouées s'allument, la suivante pulse ;
//   l'enchaînement réussi s'illumine en entier, avec son nom.
// · Dans les petits jeux : une recherche par lettres du nom, et par genre. =====
{const st=document.createElement('style');st.id='css432';st.textContent=
 '#vpMoi,#vpA,#incB300,#incA380{opacity:.36;transition:opacity .25s}#vpMoi:hover,#vpA:hover,#incB300:hover,#incA380:hover{opacity:1}'+
 '.lit432{box-shadow:0 0 0 2px #ffd27a,0 0 16px 4px rgba(255,200,90,.75)!important;filter:brightness(1.35)}'+
 '#inv432{position:fixed;left:50%;top:56%;transform:translate(-50%,-50%);z-index:120;pointer-events:none;text-align:center;font:600 15px Georgia,serif;color:#f6ecd6;text-shadow:0 2px 6px #000;transition:opacity .25s}'+
 '#inv432 .k{display:inline-flex;align-items:center;justify-content:center;min-width:46px;height:46px;padding:0 10px;margin:0 4px;border:2px solid #e8d4a0;border-radius:9px;background:rgba(20,16,10,.78);font:700 20px system-ui;color:#f6ecd6;box-shadow:inset 0 -4px 0 rgba(0,0,0,.45)}'+
 '#inv432 .k.on{background:#e2a83a;color:#1a1208;border-color:#fff2c8;box-shadow:0 0 18px 4px rgba(255,200,90,.8)}#inv432 .k.next{animation:pul432 .6s ease-in-out infinite alternate}#inv432 .s{display:inline-block;margin:0 2px;opacity:.7;font-size:18px}'+
 '#inv432 p{margin:10px 0 0;max-width:min(560px,80vw)}@keyframes pul432{from{box-shadow:0 0 0 rgba(255,210,120,0)}to{box-shadow:0 0 16px 4px rgba(255,210,120,.85)}}'+
 '#pjq432{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:8px 0 12px}#pjq432 input{flex:1 1 220px;min-width:0;padding:8px 10px;border-radius:6px;border:1px solid #8a7a50;background:#1c1712;color:#f2ead6;font:15px system-ui}'+
 '#pjq432 button.g{padding:4px 10px;border-radius:14px;border:1px solid #8a7a50;background:transparent;color:#e8dcc0;font:13px system-ui;cursor:pointer}#pjq432 button.g.on{background:#c89a4a;color:#1a1208;border-color:#c89a4a}';
 document.head.appendChild(st)}
// ---------- l'invite au centre ----------
function invite432(touches,txt,ms,opts){let d=document.getElementById('inv432');if(!d){d=document.createElement('div');d.id='inv432';document.body.appendChild(d)}opts=opts||{};
 d.innerHTML='<div>'+touches.map((t,i)=>t==='+'||t==='→'||t==='›'?'<span class="s">'+t+'</span>':'<span class="k'+(opts.on&&i<opts.on?' on':'')+(opts.next===i?' next':'')+(opts.tout?' on':'')+'">'+t+'</span>').join('')+'</div>'+(txt?'<p>'+txt+'</p>':'');
 d.style.opacity=1;clearTimeout(d.t432);d.t432=setTimeout(()=>{d.style.opacity=0},ms||2600)}
// les messages d'incarnation qui demandent une touche, Entrée ou un clic passent au centre
function touches432(m){const L=[];let r;const s=String(m||'');
 if(/\bEntrée\b/i.test(s))L.push('Entrée');if(/\bEspace\b/i.test(s))L.push('Espace');if(/\bclic(quez|) droit\b/i.test(s))L.push('🖱 droit');else if(/\bclic\b|\bcliquez\b/i.test(s))L.push('🖱');
 const re=/(?:\(|\[|touche\s+)([A-Z0-9])(?:\)|\]|\b)/g;while((r=re.exec(s))){if(!L.includes(r[1]))L.push(r[1])}return L}
{const m0=incMsg287;incMsg287=function(m){const L=touches432(m);if(L.length&&L.length<=4){invite432(L.flatMap((k,i)=>i?['·',k]:[k]).map(x=>x==='·'?'+':x),String(m).replace(/\s*[\(\[]([A-Z0-9])[\)\]]/g,''),5200);try{const d=$('incT');if(d)d.style.opacity=0}catch(e){}return}return m0.apply(this,arguments)}}
// la touche pressée s'illumine sur son bouton, dans les barres de gestes
addEventListener('keydown',e=>{try{const k=(e.key||'').toUpperCase();if(!k||k.length>1)return;
 document.querySelectorAll('#vpMoi button,#vpA button,#incB300 button,#incA380 button').forEach(b=>{const t=(b.textContent||'').trim(),ti=(b.title||'').toUpperCase();
  if(ti===k||new RegExp('\\('+k.replace(/[^A-Z0-9]/g,'')+'\\)').test(t)||t.startsWith(k+' ')){b.classList.add('lit432');const p=b.closest('#vpMoi,#vpA,#incB300,#incA380');if(p)p.style.opacity=1;setTimeout(()=>{b.classList.remove('lit432');if(p)p.style.opacity=''},480)}})}catch(_){}},true);
// ---------- les enchaînements du duel, en touches ----------
const CAP432={p1:'1',p2:'2',p3:'3',k1:'4',k2:'5',k3:'6',up:'→↓→+1',bal:'balayette',ret:'retourné',j:'0'};
{const c0=cmb379;cmb379=function(a,k,now,dire,moi){const H0=(a.h379||[]).slice();const r=c0.apply(this,arguments);try{if(!moi)return r;const L=cmbListe379(a.f);
  if(a.cmbK379){const c=L.find(c=>c.seq[c.seq.length-1]===k&&H0.concat([{k}]).slice(-c.seq.length).every((x,i)=>x.k===c.seq[i]));if(c)invite432(c.seq.flatMap((s,i)=>i?['›',CAP432[s]||s]:[CAP432[s]||s]),c.n+' !',1200,{tout:1});return r}
  const H=a.h379||[];let best=null,n=0;for(const c of L){for(let q=Math.min(H.length,c.seq.length-1);q>=1;q--){if(H.slice(-q).every((x,i)=>x.k===c.seq[i])){if(q>n){n=q;best=c}break}}}
  if(best){const caps=[];best.seq.forEach((s,i)=>{if(i)caps.push('›');caps.push(CAP432[s]||s)});invite432(caps,best.n+' — enchaînez',1000,{on:n*2,next:n*2})}}catch(e){}return r}}
// ---------- la recherche dans les petits jeux ----------
const PJQ432={q:'',g:''};try{const v=JSON.parse(localStorage.getItem('pj432')||'{}');PJQ432.q=v.q||'';PJQ432.g=v.g||''}catch(e){}
function norm432(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function genre432(b,sec){const t=b.textContent||'';if(sec)return sec;
 if(/Tactique/i.test(t))return 'Tactique';if(/première personne/i.test(t))return 'Première personne';if(/Cinématique/i.test(t))return 'Cinématique';if(/cartes?\b/i.test(t)&&/jeu/i.test(t))return 'Cartes';
 if(/Plateformes/i.test(t))return 'Plateformes';if(/naval|sloop|navire/i.test(t))return 'Naval';if(/songe/i.test(t))return 'Songes';if(/Épopée|escouades/i.test(t))return 'Épopée';if(/carte des mythes|océan Indien/i.test(t))return 'Cartes du monde';return ''}
function filtre432(){const e=$('ecran');if(!e)return;const q=norm432(PJQ432.q),g=PJQ432.g;const els=[...e.querySelectorAll('h2,button')].filter(x=>!x.closest('#pjq432'));let sec='',cur=null;const secs=[];
 els.forEach(x=>{if(x.tagName==='H2'){sec=x.textContent.replace(/^[^A-Za-zÀ-ÿ]+/,'').trim();cur={h:x,n:0};secs.push(cur);return}if(/^(Retour|Français|English)$/.test(x.textContent.trim())){x.style.display='';return}
  const gen=genre432(x,sec),okQ=!q||norm432(x.textContent+' '+gen).includes(q),okG=!g||gen===g||(!sec&&!gen&&false);const nav=!sec&&!gen;
  x.style.display=(nav?(!q&&!g):(okQ&&okG))?'':'none';if(cur&&x.style.display!=='none')cur.n++});
 secs.forEach(s=>{s.h.style.display=s.n?'':'none';let p=s.h.nextElementSibling;if(p&&p.tagName==='P'&&p.classList.contains('note'))p.style.display=s.n?'':'none'})}
{const mp=menuPJ;menuPJ=function(){const r=mp.apply(this,arguments);try{const e=$('ecran');if(!e||e.querySelector('#pjq432'))return r;
  const els=[...e.querySelectorAll('h2,button')];let sec='';const G=new Set();els.forEach(x=>{if(x.tagName==='H2'){sec=x.textContent.replace(/^[^A-Za-zÀ-ÿ]+/,'').trim();return}const g=genre432(x,sec);if(g)G.add(g)});
  const d=document.createElement('div');d.id='pjq432';d.innerHTML='<input type="search" placeholder="Chercher un jeu : quelques lettres du nom…" value="'+PJQ432.q.replace(/"/g,'&quot;')+'"><div style="flex-basis:100%;display:flex;gap:6px;flex-wrap:wrap"><button class="g'+(PJQ432.g?'':' on')+'" data-g="">Tous les genres</button>'+[...G].map(g=>'<button class="g'+(PJQ432.g===g?' on':'')+'" data-g="'+g+'">'+g+'</button>').join('')+'</div>';
  const h=e.querySelector('h1');(h&&h.parentNode?h.parentNode.insertBefore(d,h.nextSibling):e.insertBefore(d,e.firstChild));
  const save=()=>{try{localStorage.setItem('pj432',JSON.stringify(PJQ432))}catch(_){}};
  d.querySelector('input').oninput=ev=>{PJQ432.q=ev.target.value;save();filtre432()};
  d.querySelectorAll('button.g').forEach(b=>b.onclick=()=>{PJQ432.g=b.dataset.g;d.querySelectorAll('button.g').forEach(x=>x.classList.toggle('on',x===b));save();filtre432()});
  setTimeout(filtre432,0);setTimeout(filtre432,400)}catch(_){}return r}}
