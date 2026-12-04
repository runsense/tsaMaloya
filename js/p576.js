// ===== p576 : le menu des petits jeux rangé par GENRES, et une recherche sur tout (nom, genre, description, lieu, époque) =====
// Avant : une liste de « collections » (Duels de légende, Commandos d'outre-mer, L'espion des Hauts, La mer des forbans…) au-dessus d'une
// liste en vrac, et une barre de quarante boutons où les genres se mêlaient aux collections : un voyage en car (une cinématique) tombait
// avec les jeux à la première personne. Maintenant, huit genres, chacun avec ses jeux, et une seule barre de genres.
const GEN576=[
 ['combat','Combat','Duels en vue de côté, tournois, la galerie des songes : poings 4 5 6, pieds 1 2 3, pouvoirs 7 8 9.'],
 ['action','Action à la première ou troisième personne','On incarne : la chasse, la rencontre, l’abordage.'],
 ['infil','Infiltration','Cônes de vue, buissons, couteau de dos : commandos, l’espion des Hauts, les missions du roi cafre.'],
 ['strat','Stratégie et tactique','On dirige des escouades, des pièces, des armées : escouades, échecs d’invasion, batailles d’uchronie.'],
 ['aventure','Aventure et plateformes','Explorer, sauter, trouver les clés : le donjon des tunnels de lave, les galeries.'],
 ['naval','Naval','Voiles, bordées et abordage.'],
 ['cartes','Jeux de cartes','Les jeux de la veillée.'],
 ['recit','Récits, songes et voyages','À regarder et à écouter plus qu’à jouer : la naissance de l’île, les songes, les voyages en train et en car, les cartes du monde.']];
function genre576(b){const a=n=>b.hasAttribute(n),t=(b.textContent||'').toLowerCase();if(a('data-s183')||a('data-acc442')||a('data-g'))return null;
 if(a('data-du')||a('data-tz186')||a('data-tch277')||a('data-tb278')||a('data-g277b'))return 'combat';
 if(a('data-cm')||a('data-esp')||a('data-av')&&b.getAttribute('data-av')==='roicafre')return 'infil';
 if(a('data-av'))return 'aventure';if(a('data-ec')||a('data-bu'))return 'strat';
 if(a('data-v453')||a('data-ral')||a('data-cur272')||a('data-gv273'))return 'recit';
 const pj=b.getAttribute('data-pj');if(pj){return {emb:'strat',camp:'strat',epopee:'strat',chasse:'action',colons:'action',naval:'naval',galeries:'aventure',genese:'recit',mythes:'recit',outre:'recit',devder:'cartes'}[pj]||(/carte/.test(t)?'cartes':'action')}
 if(/jeu de pirate|abordage/.test(t))return 'action';if(/tournoi/.test(t))return 'combat';return null}
const PJQ576={g:''};try{PJQ576.g=JSON.parse(localStorage.getItem('pj576')||'{}').g||''}catch(e){}
{const mp=menuPJ;menuPJ=function(){const r=mp.apply(this,arguments);try{range576()}catch(e){console.warn('p576',e)}return r}}
function range576(){const e=$('ecran');if(!e||e.querySelector('#gen576'))return;const bloc=e.querySelector('.bloc')||e;
 const boutons=[...bloc.querySelectorAll('button')].filter(b=>!b.closest('#pjq432'));const par={};GEN576.forEach(([k])=>par[k]=[]);const vus=new Set();
 // l'embuscade et la défense du camp se jouent maintenant en infiltration (p570) : un seul bouton chacune
 if(bloc.querySelector('[data-cm="embuscade"]'))bloc.querySelectorAll('[data-pj="emb"],[data-pj="camp"]').forEach(b=>{b.remove()});
 boutons.forEach(b=>{if(!b.isConnected)return;const g=genre576(b);if(!g)return;const cle=b.textContent.replace(/\s+/g,' ').trim()+'|'+[...b.attributes].map(a=>a.name+a.value).join();if(vus.has(cle)){b.remove();return}vus.add(cle);b.dataset.gen576=g;par[g].push(b)});
 // ce qui n'est plus utile : les anciens titres de collection, leurs notes, les boutons de collection (s183) et l'ancienne barre de genres
 bloc.querySelectorAll('[data-s183]').forEach(x=>x.remove());const q0=bloc.querySelector('#pjq432');if(q0)q0.querySelectorAll('div').forEach(x=>x.remove());
 [...bloc.querySelectorAll('h2,h3,p.note')].forEach(x=>{if(!x.closest('#gen576'))x.remove()});
 // les jeux sont déplacés (pas recopiés) : leurs actions restent attachées
 const zone=document.createElement('div');zone.id='gen576';
 const bar=document.createElement('div');bar.id='genb576';bar.style.cssText='display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 4px';
 bar.innerHTML='<button class="g'+(PJQ576.g?'':' on')+'" data-gg="">Tous</button>'+GEN576.filter(([k])=>par[k].length).map(([k,n])=>'<button class="g'+(PJQ576.g===k?' on':'')+'" data-gg="'+k+'">'+n+' <small style="opacity:.6">'+par[k].length+'</small></button>').join('');zone.appendChild(bar);
 GEN576.forEach(([k,n,d])=>{if(!par[k].length)return;const s=document.createElement('section');s.dataset.sec576=k;s.innerHTML='<h2 style="font-size:22px;margin:18px 0 2px">'+n+'</h2><p class="note" style="margin:0 0 6px">'+d+'</p>';
  par[k].forEach(b=>{b.style.display='block';b.style.width='100%';b.style.textAlign='left';b.style.margin='6px 0';s.appendChild(b)});zone.appendChild(s)});
 const ref=bloc.querySelector('#pjq432');if(ref){ref.after(zone);bar.style.flexBasis='100%';ref.appendChild(bar)}else{const h=bloc.querySelector('h1');h?h.after(zone):bloc.prepend(zone)}
 // en bas : retour et langues
 [...bloc.querySelectorAll('button')].filter(b=>/^(Retour|Français|English)$/.test(b.textContent.trim())).forEach(b=>bloc.appendChild(b));
 const acc=bloc.querySelector('[data-acc442]');if(acc)zone.before(acc);
 const inp=bloc.querySelector('#pjq432 input');if(inp){inp.placeholder='Chercher : un nom, un genre, un lieu, une époque, un art (capoeira, 1709, Maurice, infiltration…)';inp.oninput=ev=>{try{PJQ432.q=ev.target.value;localStorage.setItem('pj432',JSON.stringify(PJQ432))}catch(_){}filtre576()}}
 bar.querySelectorAll('button').forEach(b=>b.onclick=()=>{PJQ576.g=b.dataset.gg;try{localStorage.setItem('pj576',JSON.stringify(PJQ576))}catch(_){}bar.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));filtre576()});
 filtre576()}
function filtre576(){const z=document.getElementById('gen576');if(!z)return;const q=norm432((document.querySelector('#pjq432 input')||{}).value||''),g=PJQ576.g;
 const mots=q.split(/\s+/).filter(Boolean);
 z.querySelectorAll('section[data-sec576]').forEach(s=>{const k=s.dataset.sec576,nom=norm432((GEN576.find(x=>x[0]===k)||[])[1]+' '+(GEN576.find(x=>x[0]===k)||[])[2]);let n=0;
  s.querySelectorAll('button').forEach(b=>{const txt=norm432(b.textContent+' '+nom+' '+[...b.attributes].map(a=>a.value).join(' '));const ok=(!g||g===k)&&mots.every(m=>txt.includes(m));b.style.display=ok?'block':'none';if(ok)n++});s.style.display=n?'':'none'})}
// le filtre de p432 ne doit plus cacher les titres des genres
{const f0=filtre432;filtre432=function(){if(document.getElementById('gen576')){filtre576();return}return f0.apply(this,arguments)}}
try{const st=document.createElement('style');st.textContent='#gen576 section button{font-size:14px}#gen576 section button small{font-size:12.5px}';document.head.appendChild(st)}catch(e){}
