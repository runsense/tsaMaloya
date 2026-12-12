// ===== p669 : « Mémoire de Bourbon » — l'almanach qui se remplit en jouant (piste 3 de l'autre IA, 12/12) =====
// Chaque chapitre joué (épopées, contes, utopies, marches des rois, vies incarnées, défis en partie) ouvre sa fiche : ce que vous avez fait
// dans votre partie, à côté de ce que l'histoire a retenu (le texte « v » du chapitre, déjà étiqueté ✅ 🗣 ❓ 🎮). Des textes d'époque
// s'ouvrent aussi : ✅ l'article XXXI des lettres patentes de décembre 1723 (le « Code noir » des îles de France et de Bourbon) et
// ✅ l'article 1er du décret du 27 avril 1848. Rien n'est inventé ici : l'almanach ne fait que rassembler les fiches du jeu.
// Le carnet se garde dans le navigateur (localStorage « memoire669 »), d'une partie à l'autre.
const MEM669={cur:null};
function memLire669(){try{return JSON.parse(localStorage.getItem('memoire669')||'{}')||{}}catch(e){return {}}}
function memMarque669(cle,r){if(!cle)return;try{const M=memLire669(),o=M[cle]||{};const rang={vu:1,partie:2,perdu:3,gagne:4};if(!o.r||(rang[r]||0)>=(rang[o.r]||0))o.r=r;o.t=o.t||Date.now();M[cle]=o;localStorage.setItem('memoire669',JSON.stringify(M))}catch(e){}}
const TEXTES669=[
 {cle:'txt:1723',fam:'Textes d’époque',titre:'Lettres patentes de décembre 1723, article XXXI',an:'1723',
  texte:'« L’esclave fugitif qui aura été en fuite pendant un mois à compter du jour que son maître l’aura dénoncé à justice » aura les oreilles coupées et sera marqué d’une fleur de lys sur une épaule ; en récidive, le jarret coupé et une seconde marque ; la troisième fois, la mort.',
  v:'✅ Les lettres patentes de décembre 1723 (dites « Code noir » des îles de France et de Bourbon), article XXXI : le début est cité mot pour mot, la suite est résumée. (Département de La Réunion, exposition sur les lettres patentes.)',ouvre:c=>/^(inc|epo):/.test(c)},
 {cle:'txt:1848',fam:'Textes d’époque',titre:'Décret du 27 avril 1848, article 1er',an:'1848',
  texte:'« L’esclavage sera entièrement aboli dans toutes les colonies et possessions françaises, deux mois après la promulgation du présent décret dans chacune d’elles. »',
  v:'✅ Décret du gouvernement provisoire, 27 avril 1848. À Bourbon, Sarda Garriga proclame la liberté le 20 décembre 1848.',ouvre:c=>/^epc:traite:/.test(c)||/^epc:engages:/.test(c)}];
function memCatalogue669(){const L=[];
 try{const ks=Object.keys(EPC291);if(EPC291.contes&&!ks.includes('contes'))ks.push('contes');ks.forEach(k=>{const E=EPC291[k];(E.ch||[]).forEach((C,i)=>L.push({cle:'epc:'+k+':'+i,fam:E.fic?'Utopies (fiction)':k==='contes'?'Contes et légendes':'Épopées coloniales',sous:E.n,titre:C.t,an:C.an||'',v:C.v||''}))})}catch(e){}
 try{Object.keys(EPO284).forEach(k=>{const E=EPO284[k];L.push({cle:'epo:'+k,fam:'Rois marrons',sous:E.n,titre:'La fin de '+E.n.split(',')[0],an:String(E.y0||''),v:(E.fin&&E.fin[E.a[0]])||''})})}catch(e){}
 try{Object.keys(INC287).forEach(k=>{if(k==='table427'||/^libre|hub/.test(k))return;const E=INC287[k];(E.ch||[]).forEach((C,i)=>{if(!C.v)return;L.push({cle:'inc:'+k+':'+i,fam:/^vie|traque|fers|guet/.test(k)?'Vies incarnées':'Rois marrons',sous:E.n,titre:C.t,an:C.an||'',v:C.v})})})}catch(e){}
 return L.concat(TEXTES669)}
// ---------- ce qui remplit le carnet ----------
{const e0=epcJouer291;epcJouer291=function(k,ci){try{ci=ci||0;if(ci>0)memMarque669('epc:'+k+':'+(ci-1),'vu');MEM669.cur={k,ci}}catch(e){}return e0.apply(this,arguments)}}
{const f0=epcFin291;epcFin291=function(k){try{const E=EPC291[k];if(E)memMarque669('epc:'+k+':'+(E.ch.length-1),'vu')}catch(e){}return f0.apply(this,arguments)}}
setInterval(()=>{try{const h=document.querySelector('#epc291 h2'),c=MEM669.cur;if(!h||!c)return;const t=h.textContent;if(/^Défi relevé/.test(t))memMarque669('epc:'+c.k+':'+c.ci,'gagne');else if(/^Défi perdu/.test(t))memMarque669('epc:'+c.k+':'+c.ci,'perdu')}catch(e){}},700);/* un coup d'œil toutes les 0,7 s, plutôt qu'un observateur sur tout le document */
{const f0=incFinCh287;incFinCh287=function(){try{const I=INC;if(I)memMarque669('inc:'+I.k+':'+I.ci,'vu')}catch(e){}return f0.apply(this,arguments)}}
{const c0=choisir;choisir=function(id,k){try{if(id==='epoF284'&&S&&S.epo284)memMarque669('epo:'+S.epo284.k,'vu');const m=/^def294_(.+)_(\d+)$/.exec(id||'');if(m)memMarque669('epc:'+m[1]+':'+m[2],'partie')}catch(e){}return c0.apply(this,arguments)}}
// ---------- l'almanach ----------
{const st=document.createElement('style');st.textContent='.mem669{max-width:min(980px,96vw)!important}.mem669 .ong{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.mem669 .ong button{font:600 12px system-ui;border:1px solid #8a7040;background:transparent;color:inherit;border-radius:999px;padding:4px 10px;cursor:pointer}.mem669 .ong button.on{background:#8a704033}'+
 '.mem669 .grille{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:10px}.mem669 .f{border:1px solid #6a5a40;border-radius:8px;padding:10px 12px;background:#00000022;text-align:left}.mem669 .f.ferme{opacity:.5}.mem669 .f h3{margin:0 0 2px;font:700 15px Georgia,serif}.mem669 .f small{opacity:.7}.mem669 .f p{margin:6px 0 0;font-size:13px;line-height:1.45}.mem669 .f .moi{color:#e8be5a}.mem669 .f q{font-style:italic}';document.head.appendChild(st)}
function memoire669(retour){const e=$('ecran');e.hidden=false;const M=memLire669(),L=memCatalogue669();
 L.forEach(f=>{if(f.ouvre)f.ok=Object.keys(M).some(c=>f.ouvre(c));else f.ok=!!M[f.cle]});const n=L.filter(f=>f.ok).length;
 const fams=[...new Set(L.map(f=>f.fam))];let ong=MEM669.ong||'';
 const peindre=()=>{const vis=L.filter(f=>!ong||f.fam===ong);e.innerHTML='<div class="bloc mem669"><h1>📜 Mémoire de Bourbon</h1><p class="note">Chaque chapitre joué ouvre sa fiche : ce que vous avez fait, à côté de ce que l’histoire a retenu. '+n+' fiche'+(n>1?'s':'')+' ouverte'+(n>1?'s':'')+' sur '+L.length+'.</p>'+
  '<div class="ong"><button data-o=""'+(ong?'':' class="on"')+'>Toutes</button>'+fams.map(f=>'<button data-o="'+f+'"'+(ong===f?' class="on"':'')+'>'+f+' <small>'+L.filter(x=>x.fam===f&&x.ok).length+'/'+L.filter(x=>x.fam===f).length+'</small></button>').join('')+'</div>'+
  '<div class="grille">'+vis.map(f=>{const r=M[f.cle]&&M[f.cle].r;const moi={vu:'Vous avez joué ce chapitre.',partie:'Ce défi est venu dans votre partie.',gagne:'Dans votre partie : défi relevé.',perdu:'Dans votre partie : défi perdu.'}[r]||'';
   return f.ok?'<div class="f"><small>'+f.fam+(f.sous?' · '+f.sous:'')+(f.an?' · '+f.an:'')+'</small><h3>'+f.titre+'</h3>'+(f.texte?'<p><q>'+f.texte+'</q></p>':'')+(moi?'<p class="moi">'+moi+'</p>':'')+'<p><b>Ce que l’histoire a retenu :</b> '+f.v+'</p></div>'
    :'<div class="f ferme"><small>'+f.fam+(f.sous?' · '+f.sous:'')+'</small><h3>'+f.titre+'</h3><p>'+(f.ouvre?'S’ouvre en jouant.':'Jouez ce chapitre pour ouvrir la fiche.')+'</p></div>'}).join('')+'</div><button class="bt sec" id="memR">Retour</button></div>';
  e.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{ong=MEM669.ong=b.dataset.o;peindre()});$('memR').onclick=()=>{try{(retour||choixVoie)()}catch(x){}}};peindre()}
{const cv=choixVoie;choixVoie=function(){const r=cv.apply(this,arguments);try{const e=$('ecran'),bl=e&&e.querySelector('.bloc');if(bl&&!bl.querySelector('#mem669')){const b=document.createElement('button');b.className='bt sec';b.id='mem669';b.textContent='📜 Mémoire de Bourbon';b.style.cssText='display:block;margin:10px auto 0';b.onclick=()=>memoire669(()=>choixVoie());const ret=[...bl.querySelectorAll('button')].filter(x=>/^Retour/.test(x.textContent.trim())).pop();if(ret)ret.before(b);else bl.appendChild(b)}}catch(x){}return r}}
try{Object.assign(window.TR363=window.TR363||{},{'📜 Mémoire de Bourbon':'📜 Memory of Bourbon','Vous avez joué ce chapitre.':'You played this chapter.','Ce défi est venu dans votre partie.':'This challenge came up in your game.','Dans votre partie : défi relevé.':'In your game: challenge won.','Dans votre partie : défi perdu.':'In your game: challenge lost.','Ce que l’histoire a retenu :':'What history remembers:','Jouez ce chapitre pour ouvrir la fiche.':'Play this chapter to open the card.','S’ouvre en jouant.':'Opens as you play.','Textes d’époque':'Period texts','Toutes':'All'})}catch(e){}
