// p424 : les cartes à jouer de la République (Jaume et Dugourc, Paris, 1793). Plus de rois ni de dames : des Génies, des Libertés,
// des Égalités, et la Loi à la place de l'as. Chaque carte se retourne : devant la figure, derrière ce qu'elle veut dire.
// La dernière, « Égalité de couleurs », tombe l'année où la Convention abolit l'esclavage (4 février 1794) ; à Bourbon,
// l'assemblée coloniale refuse de l'appliquer et renvoie en 1796 les agents chargés de le faire.
const CARTES424=[
 ['a0','La Loi (as de cœur)','L’as devient la Loi, entourée de faisceaux : « la Loi seule est au-dessus d’eux ». On dit « quatorze de Loi » au lieu de « quatorze d’as ».'],
 ['c00','Génie de la Guerre','À la place du roi de cœur. Sa vertu : la Force. Il tient le bouclier « Pour la République française ».'],
 ['c01','Liberté des Cultes','À la place de la dame de cœur. Sa vertu : la Fraternité. À ses pieds, le Talmud, le Coran et l’Évangile, côte à côte.'],
 ['c02','Égalité de Devoirs','À la place du valet de cœur : un soldat de la République. Sa vertu : la Sécurité.'],
 ['a1','La Loi (as de trèfle)','Les quatre as portent le même cadre de faisceaux, avec « Rép. Fra. » de part et d’autre.'],
 ['c10','Génie de la Paix','Roi de trèfle. Sa vertu : la Prospérité.'],
 ['c11','Liberté de Mariage','Dame de trèfle. Sa vertu : la Pudeur. Sa pique porte le mot « Divorce », permis par la loi de 1792.'],
 ['c12','Égalité de Droits','Valet de trèfle : un juge en costume de son temps. Sa vertu : la Justice ; son rouleau dit « Loi pour tous ».'],
 ['a2','La Loi (as de pique)','Le joueur garde ses habitudes : seuls les noms changent. Les anciens jeux à figures royales doivent disparaître.'],
 ['c20','Génie des Arts','Roi de pique. Sa vertu : le Goût. Une lyre, un buste : la République veut ses artistes.'],
 ['c21','Liberté de la Presse','Dame de pique. Sa vertu : la Lumière. Elle tient une liste : morale, religion, philosophie, politique, musique, histoire.'],
 ['c22','Égalité de Rangs','Valet de pique : un sans-culotte, le pied sur des titres de noblesse. Sa vertu : la Puissance. La pierre rappelle la démolition de la Bastille.'],
 ['a3','La Loi (as de carreau)','Le jeu a peu servi : les joueurs préféraient leurs figures. Sous l’Empire, les rois, dames et valets reviennent.'],
 ['c30','Génie du Commerce','Roi de carreau. Sa vertu : la Richesse. Un caducée, des ballots de marchandises.'],
 ['c31','Liberté des Professions','Dame de carreau. Sa vertu : l’Industrie, c’est-à-dire le travail habile.'],
 ['c32','Égalité de Couleurs','Valet de carreau : un homme noir, libre et armé, assis sur une balle marquée « Caffé ». Sa vertu : le Courage. Le 4 février 1794, la Convention abolit l’esclavage dans les colonies. À Bourbon, l’assemblée coloniale refuse ; en juin 1796, les agents Baco et Burnel venus l’appliquer sont renvoyés au bout de quatre jours. L’esclavage dure dans l’île jusqu’en 1848.']];
EV.cartes424={y:1794,tag:'Archive',an:'1793 – 1796',si:()=>S&&S.voieC&&S.year>=1794&&S.year<=1798&&rnd()<.7,t:'Les cartes sans rois',
 b:'Un navire de Lorient apporte, avec les décrets de la Convention, des jeux de cartes d’un genre nouveau : plus de rois, plus de dames, plus de valets. Retournez les cartes : derrière chaque figure, ce qu’elle veut dire.',
 h:'✅ Fait attesté : le jeu « Nouvelles cartes de la République française », dessiné par Jean-Démosthène Dugourc et édité par Urbain Jaume et Dugourc à Paris en 1793 (BnF, collection Hennin n° 11839). ✅ L’abolition du 4 février 1794 et le renvoi des agents Baco et Burnel à Bourbon en 1796. ❓ À vérifier : qu’un de ces jeux soit vraiment arrivé dans l’île ; c’est ici le jeu qui l’imagine.',
 o:[{n:'Garder un jeu, par curiosité',d:'',fx:{}},{n:'Le jeter au feu : ici, on joue avec des rois',d:'',fx:{}}]};
try{if(typeof PH417!=='undefined')PH417.cartes424=[]}catch(e){}// la carte reste visible derrière la fiche
{const st=document.createElement('style');st.textContent='.c424{display:flex;gap:6px;margin:8px 0 6px;overflow-x:auto;padding-bottom:6px;scroll-snap-type:x proximity}.c424 .k{flex:0 0 118px;height:175px;perspective:700px;cursor:pointer;scroll-snap-align:start}.c424 .i{position:relative;width:100%;height:100%;transition:transform .5s;transform-style:preserve-3d}.c424 .k.r .i{transform:rotateY(180deg)}.c424 .f,.c424 .d{position:absolute;inset:0;backface-visibility:hidden;border-radius:4px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.5)}.c424 .f img{width:100%;height:100%;object-fit:cover;display:block}.c424 .d{transform:rotateY(180deg);background:#efe4c8;color:#2a2016;padding:5px;font:10.5px/1.3 Georgia,serif;overflow:auto}.c424 .d b{display:block;font-size:11.5px;margin-bottom:3px}@media (prefers-reduced-motion:reduce){.c424 .i{transition:none}}';document.head.appendChild(st)}
{const m0=modal;modal=function(){const r=m0.apply(this,arguments);try{if(S&&S.evq&&S.evq[0]==='cartes424'&&!document.querySelector('#modal .c424')){const h=document.querySelector('#modal h2');if(h){const d=document.createElement('div');d.className='c424';
  d.innerHTML=CARTES424.map(([k,t,x])=>'<div class="k" tabindex="0" title="Retourner la carte"><div class="i"><div class="f"><img src="'+IMG424[k]+'" alt="'+t+'"></div><div class="d"><b>'+t+'</b>'+x+'</div></div></div>').join('');
  window.F424=window.F424||{};d.querySelectorAll('.k').forEach((c,i)=>{if(F424[i])c.classList.add('r');const tg=()=>{c.classList.toggle('r');F424[i]=c.classList.contains('r')};c.onclick=tg;c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}}});
  const cap=document.createElement('p');cap.style.cssText='font-size:12px;opacity:.8;margin:0 0 8px';cap.textContent='Nouvelles cartes de la République française, Jaume et Dugourc, Paris, 1793 (gravure sur bois coloriée au pochoir). Faites défiler les cartes ; cliquez sur une carte pour la retourner.';
  const pb=h.nextElementSibling;(pb&&pb.tagName==='P'?pb:h).after(d);d.after(cap);if(window.SL424)d.scrollLeft=SL424;d.addEventListener('scroll',()=>{window.SL424=d.scrollLeft})}}}catch(e){}return r}}
try{Object.assign(window.TR363=window.TR363||{},{'Les cartes sans rois':'Cards without kings','Garder un jeu, par curiosité':'Keep a deck, out of curiosity','Le jeter au feu : ici, on joue avec des rois':'Throw it in the fire: here, we play with kings'})}catch(e){}
