// p425 : « Devant-derrière », jeu de cartes de veillée. Règle donnée par la tradition orale (racontée pour le jeu) :
// le gagnant garde le paquet ; l'adversaire annonce une carte — un rang (« 10 ») ou une carte précise (« valet de pique ») ;
// le gagnant tire tout le paquet, une carte devant (le tas de l'adversaire), une derrière (le sien), et ainsi de suite jusqu'à la carte
// annoncée. Les autres misent avant le tirage sur devant ou derrière. Si elle tombe devant, l'adversaire gagne et prend le paquet.
// Même mécanique que l'Andar Bahar (« dedans, dehors ») du sud de l'Inde : une origine venue avec les engagés est possible, rien ne le prouve.
const DD425={R:['A','2','3','4','5','6','7','8','9','10','V','D','R'],RN:{A:'as',V:'valet',D:'dame',R:'roi'},C:[['♠','pique','#1c1a18'],['♥','cœur','#b0281e'],['♦','carreau','#b0281e'],['♣','trèfle','#1c1a18']],
 J:[{n:'vous',g:20,moi:1},{n:'Tonton Lucien',g:20},{n:'Madame Payet',g:20},{n:'Ti Paul',g:20}],gag:1,adv:0,el:null,tour:0,anim:0};
function nomCarte425(r,c){return (DD425.RN[r]||r)+(c!=null?' de '+DD425.C[c][1]:'')}
function carte425(r,c,petit){const C=DD425.C[c];return '<div class="dd-c'+(petit?' p':'')+'" style="color:'+C[2]+'"><span>'+r+'</span><b>'+C[0]+'</b></div>'}
// v640 : « le jeu de cartes doit suivre une logique de carte naturelle : mélangé au départ puis coupé, rangé dans l'ordre de celui
// qui distribue, et coupé à chaque fois par celui qui choisit la carte » (l'auteur). Avant, chaque manche tirait un paquet neuf,
// mélangé au hasard. Maintenant le paquet vit toute la partie : mélangé une fois, au début ; à chaque manche, celui qui annonce
// la carte coupe ; le gagnant tire ; puis il ramasse sans remélanger : ce qui lui reste en main dessus, puis le tas de devant,
// puis le tas de derrière, chacun dans l'ordre où les cartes y sont tombées.
function paquetNeuf425(){const P=[];DD425.R.forEach(r=>DD425.C.forEach((_,c)=>P.push([r,c])));for(let i=P.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[P[i],P[j]]=[P[j],P[i]]}return P}
function coupe425(P,n){n=Math.max(1,Math.min(P.length-1,n|0));return P.slice(n).concat(P.slice(0,n))}
function ramasse425(P,k){const dv=[],dr=[];for(let i=0;i<k;i++)(i%2===0?dv:dr).push(P[i]);return P.slice(k).concat(dv,dr)}
// la coupe : par celui qui annonce ; à la main (curseur) s'il est joué par une personne, sinon au hasard, vers le milieu
function couper425(P,quiNom,humain,zone,suite){if(!humain){const n=10+Math.floor(Math.random()*33);zone.insertAdjacentHTML('beforeend','<div class="cp425">✂ '+quiNom+' coupe le paquet : '+n+' cartes passent dessous.</div>');setTimeout(()=>suite(coupe425(P,n)),900);return}
 const z=document.createElement('div');z.className='cp425';z.innerHTML='✂ <b>'+quiNom+'</b>, coupez le paquet : <input type="range" min="4" max="48" value="26" style="vertical-align:middle;width:min(260px,50vw)"> <span>26</span> cartes dessous <button class="bt">Couper</button>';zone.appendChild(z);
 const rg=z.querySelector('input'),sp=z.querySelector('span');rg.oninput=()=>{sp.textContent=rg.value};z.querySelector('button').onclick=()=>{const n=+rg.value;z.innerHTML='✂ '+quiNom+' coupe le paquet : '+n+' cartes passent dessous.';suite(coupe425(P,n))}}
function ouvrir425(fin){fermer425();DD425.P=null;DD425.coupe=0;const d=document.createElement('div');d.id='dd425';DD425.el=d;DD425.fin=fin;
 d.style.cssText='position:fixed;inset:0;z-index:90;background:radial-gradient(ellipse at 50% 40%,#3a2a18,#120c06);color:#f1e6cc;font-family:Georgia,serif;overflow:auto';
 const st=document.createElement('style');st.textContent='#dd425 .tb{max-width:860px;margin:0 auto;padding:16px max(16px,env(safe-area-inset-left,0px))}#dd425 h2{margin:4px 0}#dd425 .tas{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:12px 0}#dd425 .tas>div{background:rgba(60,90,50,.35);border:1px solid #8a7a50;border-radius:10px;padding:10px;min-height:150px}#dd425 .tas h3{margin:0 0 6px;font-size:16px}#dd425 .pile{display:flex;flex-wrap:wrap;gap:3px}#dd425 .dd-c{width:46px;height:66px;background:#f4ead2;border-radius:5px;box-shadow:0 1px 3px #000;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:700;animation:dd425 .25s}#dd425 .dd-c.p{width:30px;height:44px;font-size:12px}#dd425 .dd-c b{font-size:22px;line-height:1}#dd425 .dd-c.p b{font-size:15px}#dd425 .dd-c.ok{outline:3px solid #e8be5a}@keyframes dd425{from{transform:translateY(-14px) rotate(-6deg);opacity:0}}#dd425 .js{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}#dd425 .js span{background:rgba(0,0,0,.35);border-radius:6px;padding:4px 8px;font-size:14px}#dd425 .js .g{outline:2px solid #e8be5a}#dd425 select,#dd425 button{font:15px Georgia,serif}#dd425 .ctl{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}#dd425 .note{font-size:12.5px;opacity:.85;line-height:1.45}@media (prefers-reduced-motion:reduce){#dd425 .dd-c{animation:none}}';d.appendChild(st);
 const b=document.createElement('div');b.className='tb';d.appendChild(b);document.body.appendChild(d);manche425()}
function fermer425(){if(DD425.el){DD425.el.remove();DD425.el=null}}
function joueurs425(){return '<div class="js">'+DD425.J.map((j,i)=>'<span class="'+(i===DD425.gag?'g':'')+'">'+(i===DD425.gag?'🂠 ':'')+j.n+' : '+j.g+' grains</span>').join('')+'</div>'}
function manche425(){const D=DD425,b=D.el.querySelector('.tb');D.anim=0;const neuf=!D.P;if(neuf)D.P=paquetNeuf425();
 // l'adversaire du gagnant : le suivant autour de la table
 D.adv=(D.gag+1)%D.J.length;const moiGag=D.J[D.gag].moi,moiAdv=D.J[D.adv].moi;
 b.innerHTML='<h2>Devant-derrière</h2><p class="note">'+D.J[D.gag].n+(moiGag?' tenez':' tient')+' le paquet : '+(moiGag?'vous êtes':'c’est')+' le gagnant. '+(moiAdv?'Vous êtes':D.J[D.adv].n+' est')+' l’adversaire : '+(moiAdv?'annoncez':'il annonce')+' la carte. Devant, c’est le tas de l’adversaire ; derrière, celui du gagnant.</p>'+joueurs425()+
  (neuf?'<p class="note">🂠 Le paquet est mélangé, une seule fois, pour toute la partie.</p>':'')+'<div class="ctl" id="dd-ann"></div><div class="ctl" id="dd-mise"></div><div class="tas"><div><h3>Devant · '+D.J[D.adv].n+'</h3><div class="pile" id="dd-d"></div></div><div><h3>Derrière · '+D.J[D.gag].n+'</h3><div class="pile" id="dd-r"></div></div></div><div class="ctl" id="dd-fin"></div>'+
  '<p class="note">🗣 Tradition : un jeu de veillée réunionnais ; la règle vient de la tradition orale, il n’en existe pas de version écrite connue. ❓ La même mécanique existe dans le sud de l’Inde (l’Andar Bahar) : une origine venue avec les engagés indiens est possible, sans preuve. Ici, on mise des grains de maïs.</p><button class="bt sec" id="dd-q">Quitter la table</button>';
 b.querySelector('#dd-q').onclick=()=>{const f=D.fin;fermer425();f&&f()};
 const A=b.querySelector('#dd-ann');
 if(moiAdv){A.innerHTML='Vous annoncez : <select id="dd-r1">'+D.R.map(r=>'<option value="'+r+'">'+(D.RN[r]||r)+'</option>').join('')+'</select> <select id="dd-c1"><option value="">tout court (n’importe quelle couleur)</option>'+D.C.map((c,i)=>'<option value="'+i+'">de '+c[1]+'</option>').join('')+'</select> <button class="bt" id="dd-ok">Annoncer</button>';
  A.querySelector('#dd-ok').onclick=()=>{const r=A.querySelector('#dd-r1').value,c=A.querySelector('#dd-c1').value;mises425(r,c===''?null:+c)}}
 else{const r=D.R[Math.floor(Math.random()*13)],c=Math.random()<.4?Math.floor(Math.random()*4):null;A.innerHTML=D.J[D.adv].n+' annonce : <b>« '+nomCarte425(r,c)+(c==null?' tout court':'')+' »</b>';mises425(r,c)}}
function mises425(r,c){const D=DD425,M=D.el.querySelector('#dd-mise');D.cible=[r,c];D.mise={};
 // les autres joueurs misent
 D.J.forEach((j,i)=>{if(i===D.gag||i===D.adv||j.moi||j.g<=0)return;D.mise[i]={cote:Math.random()<.5?'d':'r',n:Math.min(j.g,1+Math.floor(Math.random()*3))}});
 const moi=D.J.findIndex(j=>j.moi);const autres=Object.keys(D.mise).map(i=>D.J[i].n+' mise '+D.mise[i].n+' sur '+(D.mise[i].cote==='d'?'devant':'derrière')).join(' · ');
 if(moi!==D.gag&&moi!==D.adv&&D.J[moi].g>0){M.innerHTML=(autres?autres+'. ':'')+'Votre mise : <select id="dd-n">'+[1,2,3,5].filter(n=>n<=D.J[moi].g).map(n=>'<option>'+n+'</option>').join('')+'</select> grains sur <button class="bt" data-c="d">Devant</button><button class="bt" data-c="r">Derrière</button><button class="bt sec" data-c="">Ne pas miser</button>';
  M.querySelectorAll('button').forEach(bt=>bt.onclick=()=>{if(bt.dataset.c)D.mise[moi]={cote:bt.dataset.c,n:+M.querySelector('#dd-n').value};M.innerHTML=autres+(bt.dataset.c?' · vous misez '+D.mise[moi].n+' sur '+(bt.dataset.c==='d'?'devant':'derrière'):' · vous regardez');tirage425()})}
 else{M.innerHTML=(autres||'Personne d’autre ne mise.')+(moi===D.gag?' Tirez le paquet.':'');if(moi===D.gag){const bt=document.createElement('button');bt.className='bt';bt.textContent='Tirer les cartes';bt.onclick=()=>{bt.remove();tirage425()};M.appendChild(bt)}else setTimeout(tirage425,900)}}
function tirage425(){const D=DD425;if(!D.el)return;if(!D.coupe){const zone=D.el.querySelector('#dd-mise');couper425(D.P||paquetNeuf425(),D.J[D.adv].n,!!D.J[D.adv].moi,zone,P2=>{D.P=P2;D.coupe=1;tirage425()});return}D.coupe=0;const P=D.P.slice();
 const [r,c]=D.cible,dv=D.el.querySelector('#dd-d'),dr=D.el.querySelector('#dd-r');let k=0;const tok=++D.anim;
 const pas=()=>{if(!D.el||tok!==D.anim)return;const x=P[k],cote=k%2===0?'d':'r';const ok=x[0]===r&&(c==null||x[1]===c);const t=document.createElement('div');t.innerHTML=carte425(x[0],x[1],1);const n=t.firstChild;if(ok)n.classList.add('ok');(cote==='d'?dv:dr).appendChild(n);k++;
  if(ok){D.P=ramasse425(P,k);return setTimeout(()=>regle425(cote,x),500)}if(k<P.length)setTimeout(pas,matchMedia('(prefers-reduced-motion:reduce)').matches?60:230)};pas()}
function regle425(cote,x){const D=DD425,F=D.el.querySelector('#dd-fin'),g=D.J[D.gag],a=D.J[D.adv];let txt='La carte annoncée sort '+(cote==='d'?'devant':'derrière')+' : '+nomCarte425(x[0],x[1])+'. ';
 Object.keys(D.mise).forEach(i=>{const m=D.mise[i],j=D.J[i];if(m.cote===cote){j.g+=m.n;g.g-=m.n}else{j.g-=m.n;g.g+=m.n}});
 if(cote==='d'){a.g+=2;g.g-=2;txt+=a.n+(a.moi?' gagnez':' gagne')+' et '+(a.moi?'prenez':'prend')+' le paquet.';D.gag=D.adv}else{g.g+=2;a.g-=2;txt+=g.n+(g.moi?' gardez':' garde')+' le paquet.'}
 D.J.forEach(j=>{if(j.g<0)j.g=0});F.innerHTML='<span>'+txt+'</span>';const bt=document.createElement('button');bt.className='bt';bt.textContent='Manche suivante';bt.onclick=()=>{if(D.J[D.gag].g<=0)D.gag=D.J.findIndex(j=>j.g>0);manche425()};F.appendChild(bt);
 D.el.querySelector('.js').outerHTML=joueurs425()}
// dans le menu des petits jeux
try{PJ.push(['devder','Devant-derrière','Jeu de cartes de veillée : le gagnant tire le paquet, une carte devant, une derrière, jusqu’à la carte annoncée. On mise sur le bon tas.'])}catch(e){}
{const l0=lancerPJ;lancerPJ=function(k){if(k==='devder'){ouvrir425(()=>{try{menuPJ()}catch(e){}});return}return l0.apply(this,arguments)}}
// et pendant la partie, à une veillée, après l'arrivée des engagés
EV.devder425={y:1860,tag:'Mémoire',an:'XIXᵉ – XXᵉ siècle',noScene:true,si:()=>S&&S.year>=1850&&rnd()<.25,t:'Devant-derrière',
 b:'Le soir, sous la varangue, une lampe et un paquet de cartes. Celui qui a gagné la dernière manche tire les cartes, une devant, une derrière, jusqu’à celle qu’on a annoncée. Autour, on mise des grains de maïs.',
 h:'🗣 Tradition : jeu de veillée réunionnais, règle de tradition orale. ❓ Origine : la même mécanique existe dans le sud de l’Inde (Andar Bahar) ; un apport des engagés indiens est possible, sans preuve écrite.',
 o:[{n:'S’asseoir à la table',d:'Jouer quelques manches',fx:{coh:1},jeu425:1},{n:'Aller dormir',d:'',fx:{}}]};
{const c0=choisir;choisir=function(id,k){try{if(id==='devder425'&&k===0)setTimeout(()=>ouvrir425(()=>{}),80)}catch(e){}return c0.apply(this,arguments)}}
try{Object.assign(window.TR363=window.TR363||{},{'Devant-derrière':'Front-and-back','Couper':'Cut','🂠 Le paquet est mélangé, une seule fois, pour toute la partie.':'🂠 The deck is shuffled once, for the whole game.','S’asseoir à la table':'Sit at the table','Aller dormir':'Go to sleep'})}catch(e){}
