// ===== p462 : les longues archives se lisent en deux ou trois fois.
// Au-delà d'environ 60 mots, le récit d'une carte d'histoire est coupé en parties (aux fins de phrase, 3 au plus).
// En mode conte, chaque partie reste le temps de la lire (≈ 4 mots par seconde, 4,5 s au moins), puis la suivante vient ;
// les choix n'apparaissent qu'avec la dernière, et le conte ne choisit qu'après. Un clic sur le texte passe tout de suite à la
// suite, sans mettre le conte en pause ; hors conte, un bouton « Suite ▸ ». La base historique reste dépliable à la fin. =====
const PG462={id:null,p:0,n:1,parts:null,t:0};
function coupe462(b){const txt=String(b||''),mots=txt.replace(/<[^>]+>/g,' ').trim().split(/\s+/).length;if(mots<60)return null;
 const ph=txt.match(/[^.!?…]+(?:[.!?…]+[»”"’)]*\s*|$)/g)||[txt];const n=Math.min(3,Math.ceil(mots/50)),cible=mots/n,P=[];let cur='',cm=0;
 ph.forEach(s=>{const w=s.replace(/<[^>]+>/g,' ').trim().split(/\s+/).filter(Boolean).length;if(cm>0&&cm+w/2>cible&&P.length<n-1){P.push(cur.trim());cur='';cm=0}cur+=s;cm+=w});if(cur.trim())P.push(cur.trim());return P.length>1?P:null}
const mots462=s=>String(s||'').replace(/<[^>]+>/g,' ').trim().split(/\s+/).filter(Boolean).length;
function montre462(){const m=$('modal');if(!m||m.hidden||!PG462.parts)return;const c=m.querySelector('.carte .in');if(!c)return;const last=PG462.p>=PG462.n-1;
 const pp=c.querySelector('p.pg462');if(pp){pp.innerHTML=PG462.parts[PG462.p]+(last?'':' <span class="pg462s">…</span>');}
 const nb=c.querySelector('.pg462n');if(nb)nb.textContent=(PG462.p+1)+' / '+PG462.n;
 c.querySelectorAll('.op,.vrai,details.base,.astn').forEach(x=>x.style.display=last?'':'none');const su=c.querySelector('.pg462b');if(su)su.style.display=last?'none':'';
 PG462.t=performance.now()+Math.max(4500,mots462(PG462.parts[PG462.p])*250);
 // le conte attend la fin : il ne choisit qu'après la lecture de la dernière partie et des choix
 try{if(last&&typeof proch!=='undefined'&&proch){const ops=[...c.querySelectorAll('.op')].reduce((s,o)=>s+mots462(o.textContent),0);proch=Math.max(proch,performance.now()+Math.max(4000,mots462(PG462.parts[PG462.p])*250+ops*120+1500))}}catch(e){}}
function suite462(){if(!PG462.parts||PG462.p>=PG462.n-1)return;PG462.p++;montre462()}
{const m0=modal;modal=function(){const r=m0.apply(this,arguments);try{if(!S||!S.evq||!S.evq.length)return r;const id=S.evq[0],e=EV[id];if(!e)return r;
  const m=$('modal'),c=m.querySelector('.carte .in');if(!c)return r;
  // le paragraphe du récit : le premier <p> qui n'est ni « vrai », ni la note (déjà traduit s'il le faut)
  const p=[...c.querySelectorAll(':scope > p')].find(x=>!x.className);if(!p)return r;
  if(PG462.id!==id){PG462.id=id;PG462.p=0;PG462.parts=coupe462(p.innerHTML);PG462.n=PG462.parts?PG462.parts.length:1}
  if(!PG462.parts)return r;p.classList.add('pg462');p.title='Cliquez pour lire la suite';
  if(!c.querySelector('.pg462n')){const n=document.createElement('small');n.className='pg462n';p.before(n);const b=document.createElement('button');b.className='bt sec pg462b';b.textContent='Suite ▸';b.onclick=ev=>{ev.stopPropagation();suite462()};p.after(b)}
  p.onclick=()=>suite462();montre462()}catch(err){console.warn('p462',err)}return r}}
// en mode conte : les parties défilent seules ; le conte ne choisit pas tant que la dernière n'est pas lue
setInterval(()=>{try{if(!PG462.parts||!S||!S.evq||S.evq[0]!==PG462.id)return;const m=$('modal');if(!m||m.hidden)return;const last=PG462.p>=PG462.n-1;
 if(!last&&typeof proch!=='undefined'&&proch)proch=Math.max(proch,performance.now()+3000);
 if(!last&&typeof autoD==='function'&&autoD()&&performance.now()>PG462.t)suite462()}catch(e){}},400);
// cliquer sur le texte pour lire la suite ne met pas le conte en pause
{const c0=conteStop;conteStop=function(){try{const ev=window.event,t=ev&&ev.target;if(t&&t.closest&&t.closest('.pg462,.pg462b'))return}catch(e){}return c0.apply(this,arguments)}}
{const st=document.createElement('style');st.textContent='.pg462{cursor:pointer}.pg462s{opacity:.6}.pg462n{display:block;opacity:.55;font-size:11px;letter-spacing:.06em;margin-bottom:-4px}.pg462b{margin:2px 0 8px}';document.head.appendChild(st)}
try{Object.assign(window.TR363=window.TR363||{},{"Suite ▸":"Next ▸","Cliquez pour lire la suite":"Click to read on"})}catch(e){}
