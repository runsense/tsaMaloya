
// ===== p445 : le Devant-derrière, lisible =====
// • Le rond tourne : dans le sens des aiguilles d'une montre, comme on joue ici, ou dans l'autre sens — on le dit au début.
// • Au-dessus de chaque joueur : qui tient le paquet, qui annonce, à qui c'est le tour, et ce qu'il a misé (et de quel côté).
// • Après chaque manche : le bilan de chacun, objet par objet, et la règle qui l'explique.
// • Qui n'a plus rien à miser sort du rond. Gagner souvent peut faire gagner un combattant du tournoi (🎮).
// • Bulles, voix, les deux ou rien : au choix, mémorisé.
const PAR445={m:'bv'};try{PAR445.m=localStorage.getItem('par445')||(localStorage.getItem('voix440')==='0'?'b':'bv')}catch(e){}
const PARN445={bv:'💬🗣 Bulles et voix',b:'💬 Bulles seules',v:'🗣 Voix seule','0':'🔇 Ni bulles ni voix'};
function parMaj445(){VOIX440.on=PAR445.m.includes('v');try{localStorage.setItem('par445',PAR445.m)}catch(e){}if(!VOIX440.on)try{speechSynthesis.cancel()}catch(e){}}
parMaj445();
{const d0=dit440;dit440=function(k,i){if(PAR445.m==='0')return;const r=d0.apply(this,arguments);try{if(!PAR445.m.includes('b')){const o=T427.tous&&T427.tous[i];if(o&&o.bul440){T427.I.S3.remove(o.bul440);o.bul440=null}}}catch(e){}return r}}
{const b0=incBoucle287;incBoucle287=function(){const I=INC;const r=b0.apply(this,arguments);try{const b=I&&I.el&&I.el.querySelector('#v440');if(b&&!b.dataset.p445){b.dataset.p445=1;const maj=()=>{b.textContent=PARN445[PAR445.m];b.title='Comment les joueurs parlent : toucher pour changer'};maj();
 b.onclick=()=>{const L=['bv','b','v','0'];PAR445.m=L[(L.indexOf(PAR445.m)+1)%L.length];parMaj445();maj()}}}catch(e){}return r}}
// ---------- le sens du rond ----------
// les sièges sont posés en tournant dans le sens inverse des aiguilles d'une montre (vu d'en haut) : le sens des aiguilles, c'est l'indice qui descend
const pas445=()=>{const G=T427.G;return G.sens==='inv'?1:-1};
const suiv445=(i,n)=>((i+pas445())%n+n)%n;
const dedans445=j=>val427(j)>0;
manche427=function(){const T=T427,G=T.G,pn=T.pn;if(!pn||!T.I)return;
 if(!G.sens){nettoie427();pn.innerHTML=js427()+'<div style="margin:6px 0"><b>Avant de commencer : dans quel sens tourne le rond ?</b><br><small>On donne, on annonce et on mise chacun son tour, en faisant le tour du rond.</small></div><button class="bt" id="sa445">⟳ Sens des aiguilles d’une montre (comme ici)</button> <button class="bt sec" id="si445">⟲ Sens inverse</button>';
  const go=s=>{G.sens=s;manche427()};pn.querySelector('#sa445').onclick=()=>go('aig');pn.querySelector('#si445').onclick=()=>go('inv');
  if(!G.J.some(j=>j.h))setTimeout(()=>{if(!G.sens)go('aig')},1500);return}
 nettoie427();const n=G.J.length;G.adv=suiv445(G.gag,n);let s=0;while(!dedans445(G.J[G.adv])&&s++<n)G.adv=suiv445(G.adv,n);T.qui=G.adv;G.mise={};G.cible=null;
 G.avant=G.J.map(j=>Object.assign({},j.inv));
 const a=G.J[G.adv],g=G.J[G.gag];
 pn.innerHTML=js427()+'<div id="a427"></div><div class="log" id="l427">Le rond tourne '+(G.sens==='inv'?'⟲ dans le sens inverse':'⟳ dans le sens des aiguilles d’une montre')+'. <b>'+g.n+'</b> tient le paquet ; <b>'+a.n+'</b>, son voisin, annonce la carte. Les cartes tombent une devant (côté '+a.n+'), une derrière (côté '+g.n+').</div>';
 const A=pn.querySelector('#a427');
 if(a.h){A.innerHTML='<b>'+a.n+'</b>, annoncez : <select id="r427">'+DD425.R.map(r=>'<option value="'+r+'">'+(DD425.RN[r]||r)+'</option>').join('')+'</select> <select id="c427"><option value="">tout court</option>'+DD425.C.map((c,i)=>'<option value="'+i+'">de '+c[1]+'</option>').join('')+'</select> <button class="bt" id="ok427">Annoncer</button>';
  A.querySelector('#ok427').onclick=()=>{const c=A.querySelector('#c427').value;annonce427(A.querySelector('#r427').value,c===''?null:+c)}}
 else setTimeout(()=>{const r=DD425.R[Math.floor(Math.random()*13)],c=Math.random()<.4?Math.floor(Math.random()*4):null;annonce427(r,c)},1200)};
// l'ordre des mises : on remplace la liste avant que la première ne parte
{const m0=mise427;mise427=function(){try{const T=T427,G=T.G;if(T.parieurs&&!T.parieurs.o445){const n=G.J.length,L=[];let i=G.adv;for(let s=0;s<n;s++){i=suiv445(i,n);if(i!==G.gag&&i!==G.adv&&dedans445(G.J[i]))L.push(i)}L.o445=1;T.parieurs=L}}catch(e){}return m0.apply(this,arguments)}}
// ---------- qui fait quoi, et qui a misé quoi : dans le bandeau et au-dessus des têtes ----------
js427=function(){const G=T427.G,T=T427;return '<div class="js">'+G.J.map((j,i)=>{const hors=!dedans445(j),m=G.mise&&G.mise[i];
  const role=hors?'❌ hors du rond':i===G.gag?'🂠 tient le paquet':i===G.adv?'📣 annonce':'';
  return '<span class="'+(i===G.gag?'g':i===T.qui?'t':'')+'"'+(hors?' style="opacity:.5;text-decoration:line-through"':'')+'>'+(i===T.qui&&!hors?'👉 ':'')+'<b>'+j.n+'</b>'+(j.h?(j.jn?' (J'+String(j.jn).padStart(2,'0')+')':' (vous)'):' 🤖')+(role?' · '+role:'')+(m?' · mise '+OBJ427[m.k][1]+' '+(m.cote==='d'?'devant':'derrière'):'')+'<br><small>'+inv427(j)+'</small></span>'}).join('')+(G.lib?'<span>⛓ libérés : '+G.lib+'</span>':'')+(G.sens?'<span>'+(G.sens==='inv'?'⟲ sens inverse':'⟳ sens des aiguilles')+'</span>':'')+'</div>'};
function tag445(lignes,coul){const cv=document.createElement('canvas');cv.width=512;cv.height=40+lignes.length*44;const x=cv.getContext('2d');x.font='600 34px Georgia,serif';const w=Math.min(500,Math.max(...lignes.map(l=>x.measureText(l).width))+40);
 x.fillStyle='rgba(20,16,10,.82)';x.strokeStyle=coul;x.lineWidth=4;const X0=(512-w)/2;x.beginPath();x.roundRect?x.roundRect(X0,6,w,cv.height-12,16):x.rect(X0,6,w,cv.height-12);x.fill();x.stroke();
 x.fillStyle='#fff3d8';x.textAlign='center';x.textBaseline='middle';lignes.forEach((l,k)=>x.fillText(l,256,26+k*44));return {cv,h:cv.height}}
setInterval(()=>{try{const T=T427,G=T.G,I=T.I;if(!I||INC!==I||!T.tous||!G)return;T.tag445=T.tag445||{};
 T.tous.forEach((o,i)=>{const j=G.J[i];if(!j||(j.h&&i===T.moi))return;const m=G.mise&&G.mise[i],L=[];if(!dedans445(j))L.push('❌ hors du rond');else{if(i===G.gag)L.push('🂠 le paquet');if(i===G.adv&&G.cible)L.push('📣 « '+nomCarte425(G.cible[0],G.cible[1])+' »');if(m)L.push(OBJ427[m.k][1]+' misé '+(m.cote==='d'?'devant':'derrière'));if(i===T.qui)L.unshift('👉 à son tour')}
  const cle=L.join('|');let t=T.tag445[i];if(t&&t.cle===cle)return;if(t){I.S3.remove(t.s);t.s.material.map.dispose();t.s.material.dispose()}if(!L.length){delete T.tag445[i];return}
  const c=tag445(L,i===T.qui?'#f0c46a':'#8a7a50'),s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c.cv),transparent:true,depthTest:false,sizeAttenuation:false}));s.scale.set(.3,.3*c.h/512,1);s.renderOrder=5;s.position.set(o.x,I.hAt(o.x,o.z)+1.65,o.z);I.S3.add(s);T.tag445[i]={s,cle}})}catch(e){}},300);
// ---------- le bilan de la manche ----------
{const f0=fin427;fin427=function(cote,x){const T=T427,G=T.G,gag0=G.gag,adv0=G.adv,mises=Object.assign({},G.mise);const r=f0.apply(this,arguments);try{
 const lignes=G.J.map((j,i)=>{const av=G.avant&&G.avant[i]||{},ap=j.inv,ks=new Set([...Object.keys(av),...Object.keys(ap)]),plus=[],moins=[];
  ks.forEach(k=>{const d=(ap[k]||0)-(av[k]||0);if(d>0)plus.push(OBJ427[k][1]+(d>1?'×'+d:''));if(d<0)moins.push(OBJ427[k][1]+(d<-1?'×'+(-d):''))});
  const pq=i===gag0?'tenait le paquet':i===adv0?'annonçait':mises[i]?'a misé '+OBJ427[mises[i].k][1]+' '+(mises[i].cote==='d'?'devant':'derrière')+(mises[i].cote===cote?' : bon côté':' : mauvais côté'):'n’a pas misé';
  const bil=(plus.length?'<span style="color:#9ad08a">gagne '+plus.join(' ')+'</span>':'')+(plus.length&&moins.length?' · ':'')+(moins.length?'<span style="color:#ff9a7a">perd '+moins.join(' ')+'</span>':'')||'rien ne bouge';
  return '<tr'+(j.h?' style="font-weight:700"':'')+'><td>'+j.n+(j.h?' (vous)':'')+'</td><td>'+pq+'</td><td>'+bil+'</td><td>'+(dedans445(j)?'':'❌ sort du rond')+'</td></tr>'}).join('');
 const regle='<small style="opacity:.85">La règle : la carte annoncée est sortie <b>'+(cote==='d'?'devant':'derrière')+'</b>. Qui avait misé de ce côté est payé par celui qui tient le paquet, au moins la valeur de sa mise ; qui avait misé de l’autre côté donne sa mise au teneur du paquet. Si la carte sort devant, l’annonceur prend le paquet et le teneur lui paie une piastre ; si elle sort derrière, le teneur le garde et l’annonceur lui paie une piastre. Un titre d’esclave qui passe à un joueur marron est déchiré : la personne est libre.</small>';
 const d=document.createElement('div');d.innerHTML='<b>Bilan de la manche</b><table style="width:100%;font-size:13px;border-collapse:collapse;margin:4px 0">'+lignes+'</table>'+regle;T.pn.insertBefore(d,T.pn.querySelector('#s427')||T.pn.querySelector('#q427'));
 // vous n'avez plus rien
 const moi=G.J.findIndex(j=>j.h);const restants=G.J.filter(dedans445).length;
 if(moi>=0&&!dedans445(G.J[moi])&&G.J.filter(j=>j.h&&dedans445(j)).length===0&&!G.out445){G.out445=1;const e=document.createElement('div');e.style.cssText='margin:6px 0;color:#ff9a7a';e.innerHTML='<b>Vous n’avez plus rien à miser : vous sortez du rond.</b> Vous pouvez regarder les autres finir, ou quitter la table.';T.pn.insertBefore(e,d)}
 // gagner souvent : un combattant du tournoi
 if(moi>=0){const j=G.J[moi],av=G.avant&&G.avant[moi]||{},gain=val427(j)-Object.entries(av).reduce((a,[k,n])=>a+OBJ427[k][0]*n,0);G.serie445=gain>0?(G.serie445||0)+1:0;
  const tout=restants===1&&dedans445(j);if(tout||(G.serie445>=3&&Math.random()<.4)){G.serie445=0;gagne445(T.pn,tout)}}
}catch(e){console.warn(e)}return r}}
function gagne445(pn,tout){try{const deja=(DEB277.lire().v)||{},L=PERS277.filter(p=>!deja[p.v]);if(!L.length)return;const p=L[Math.floor(Math.random()*L.length)];DEB277.vu(p.v);
 const e=document.createElement('div');e.style.cssText='margin:8px 0;padding:8px 10px;border:1px solid #f0c46a;border-radius:8px;background:rgba(240,196,106,.12)';
 e.innerHTML='🏆 '+(tout?'Vous avez tout gagné à la table.':'Trois manches gagnées de suite.')+' Un perdant n’a plus de quoi payer… sauf en vous présentant quelqu’un : <b>'+p.f.n+'</b> vous rejoint pour le <b>Tournoi de l’océan Indien</b> (🎮 invention du jeu).<br><small>'+p.f.d+' Il vous attend dans « La galerie des songes » et dans le tournoi.</small>';pn.appendChild(e)}catch(x){}}
try{Object.assign(window.TR363=window.TR363||{},{'Bilan de la manche':'Round summary','Avant de commencer : dans quel sens tourne le rond ?':'Before starting: which way does the circle turn?','hors du rond':'out of the circle','tient le paquet':'holds the deck','annonce':'calls'})}catch(e){}
