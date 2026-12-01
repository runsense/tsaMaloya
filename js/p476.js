// ===== p476 : les cartes d'archives restent à leur taille, et leurs images se voient en entier.
// · La carte ne dépasse plus les trois quarts de la hauteur de l'écran (560 px au plus) ; la zone des choix ne garde plus de vide.
// · Les photographies (Georgi, etc.) sortent du texte : elles forment un bandeau de vignettes, chacune ENTIÈRE ; un clic l'ouvre en
//   grand, entière aussi, avec sa légende et sa cote ; un clic ou Échap la referme. Le texte, libéré, garde une taille lisible. =====
{const st=document.createElement('style');st.textContent=
 '#modal .carte.fx180{height:auto!important;max-height:min(560px,76vh)!important}'+
 '#modal .carte.fx180 .tx180{flex:0 1 auto!important}'+
 '#modal .carte.fx180 .op180{height:auto!important;max-height:var(--h180,206px)}'+
 '#modal .carte.img476 .tx180{font-size:15px!important}'+
 '.gal476{flex:0 0 auto;display:flex;gap:8px;overflow-x:auto;padding:4px 0 8px;scrollbar-width:thin}'+
 '.gal476 button{flex:0 0 auto;padding:0;border:1px solid #6a5838;background:#120e0a;border-radius:4px;cursor:zoom-in;height:96px}'+
 '.gal476 img{height:100%;width:auto;display:block;object-fit:contain;filter:sepia(.15);border-radius:3px}'+
 '#lb476{position:fixed;inset:0;z-index:200;background:rgba(6,5,4,.9);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;cursor:zoom-out;padding:16px}'+
 '#lb476 img{max-width:92vw;max-height:82vh;object-fit:contain;filter:sepia(.15);box-shadow:0 8px 30px #000}'+
 '#lb476 p{color:#efe3c8;font:13px Georgia,serif;max-width:min(900px,92vw);text-align:center;margin:0}';
 document.head.appendChild(st)}
function grand476(src,cap){const old=document.getElementById('lb476');if(old)old.remove();const d=document.createElement('div');d.id='lb476';
 const im=document.createElement('img');im.src=src;const p=document.createElement('p');p.textContent=cap||'';d.append(im,p);
 const fin=e=>{if(e&&e.type==='keydown'&&e.key!=='Escape')return;if(e&&e.type==='keydown'){e.stopImmediatePropagation();e.preventDefault()}d.remove();removeEventListener('keydown',fin,true)};
 d.onclick=()=>fin();addEventListener('keydown',fin,true);const ku=e=>{if(e.key==='Escape'){e.stopImmediatePropagation();removeEventListener('keyup',ku,true)}};addEventListener('keyup',ku,true);document.body.appendChild(d)}
function range476(){const m=document.getElementById('modal');if(!m||m.hidden)return;const c=m.querySelector('.carte');if(!c)return;
 const figs=[...c.querySelectorAll('figure')].filter(f=>!f.closest('.gal476'));if(!figs.length)return;
 let g=c.querySelector('.gal476');if(!g){g=document.createElement('div');g.className='gal476';const tx=c.querySelector('.tx180')||c.querySelector('.in>p');if(tx&&tx.parentNode)tx.parentNode.insertBefore(g,tx.nextSibling);else (c.querySelector('.in')||c).appendChild(g)}
 const vus=new Set([...g.querySelectorAll('img')].map(i=>i.src));
 figs.forEach(f=>{const im=f.querySelector('img'),cap=(f.querySelector('figcaption')||{}).textContent||'';f.remove();if(!im||vus.has(im.src))return;vus.add(im.src);
  const b=document.createElement('button');b.type='button';b.title=cap;const i2=document.createElement('img');i2.src=im.src;i2.alt=im.alt||'';b.appendChild(i2);b.onclick=e=>{e.stopPropagation();grand476(im.src,cap)};g.appendChild(b)});
 c.classList.add('img476')}
{let att=0;const go=()=>{const m=document.getElementById('modal');if(!m){if(att++<100)setTimeout(go,300);return}new MutationObserver(()=>{try{range476()}catch(e){}}).observe(m,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']})};go()}
try{Object.assign(window.TR363=window.TR363||{},{})}catch(e){}
