// ===== p668 : l'incarnation comme carrefour des petits jeux (piste 2 de l'autre IA, 12/12) =====
// Au lieu d'un menu, le monde 3D les propose :
// · un poste de guet sur une hauteur du chemin des marrons (années 1735-1800) : d'en haut, on voit une habitation ; on y descend en
//   espion (une mission de l'espion des Hauts, à l'année de l'incarnation). Réussie : on sait où passera la battue, un chasseur s'en va.
// · un feu de veillée, pour un engagé ou après 1850 : on s'assoit, une partie de Devant-derrière (❓ jeu venu peut-être avec les engagés).
// Chaque point ne sert qu'une fois par chapitre. Le petit jeu met l'incarnation en pause, puis la rend.
const HUB668={on:null};
function hubJeu668(I,ouvre){I.pause=1;I.duel=1;const rend=()=>{if(!INC||INC!==I)return;I.duel=0;window.BTUON=1;I.last=performance.now();I.pause=0};ouvre(r=>{rend();setTimeout(rend,250)})}
function hubPoints668(I){const L=[];try{if(I.k==='table427'||/^libre/.test(I.k||''))return L;const y=typeof an405==='function'?an405(I):1700,r=typeof role405==='function'?role405(I):'marron',P=I.P||[];if(P.length<6)return L;
 const colon=typeof colon644==='function'&&colon644(I);
 if(r==='marron'&&!colon&&y>=1735&&y<=1800&&typeof espionOuvrir==='function'&&typeof ESP279!=='undefined'){
  // la hauteur du chemin, entre le tiers et les quatre cinquièmes
  let best=null,bh=-1e9;for(let i=Math.floor(P.length*.33);i<Math.floor(P.length*.8);i++){const p=P[i],hh=I.hAt(p[0],p[1]);if(hh>bh){bh=hh;best=p}}
  if(best)L.push({k:'guet',x:best[0],z:best[1],t:'👁 Du poste de guet, on voit une habitation en bas : y descendre en espion'})}
 if((r==='engage'||y>=1850)&&!colon&&typeof ouvrir425==='function'){const p=P[Math.min(P.length-1,3)];L.push({k:'feu',x:p[0]+2,z:p[1]-1.5,t:'🂠 S’asseoir au feu : une partie de Devant-derrière'})}}catch(e){console.warn('p668',e)}return L}
function hubDecor668(I,pt){const g=new THREE.Group(),h=I.hAt(pt.x,pt.z);g.position.set(pt.x,h,pt.z);
 if(pt.k==='guet'){const m=new THREE.MeshLambertMaterial({color:0x6f6a62});[[.55,0],[.42,.5],[.3,.92]].forEach(([s,yy])=>{const c=new THREE.Mesh(new THREE.DodecahedronGeometry(s),m);c.position.y=yy+.3;g.add(c)});
  const mat=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,2.2,5),new THREE.MeshLambertMaterial({color:0x5a3d22}));mat.position.set(.5,1.1,0);g.add(mat);
  const tis=new THREE.Mesh(new THREE.PlaneGeometry(.5,.32),new THREE.MeshLambertMaterial({color:0xb8452e,side:THREE.DoubleSide}));tis.position.set(.76,1.95,0);g.add(tis)}
 else{const bm=new THREE.MeshLambertMaterial({color:0x4a2e18});for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.9,5),bm);b.rotation.z=Math.PI/2;b.rotation.y=i*Math.PI/3;b.position.y=.1;g.add(b)}
  const f=new THREE.Mesh(new THREE.ConeGeometry(.22,.55,7),new THREE.MeshBasicMaterial({color:0xffa53a,transparent:true,opacity:.85}));f.position.y=.42;g.add(f);g.userData.flamme=f;
  const l=new THREE.PointLight(0xff9a40,1.4,7);l.position.y=.8;g.add(l)}
 g.userData.hub668=pt.k;I.S3.add(g);return g}
{const o0=incOuvrir287;incOuvrir287=function(){const r=o0.apply(this,arguments);try{const I=INC;if(!I||I.hub668)return r;I.hub668=hubPoints668(I).map(pt=>Object.assign(pt,{g:hubDecor668(I,pt),fait:0}))}catch(e){console.warn('p668',e)}return r}}
function hubBouton668(I,pt){let b=document.getElementById('hub668');if(!pt){if(b)b.remove();HUB668.on=null;return}if(b&&HUB668.on===pt)return;if(!b){b=document.createElement('button');b.id='hub668';b.className='bt';b.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:60;font:600 14px Georgia,serif;box-shadow:0 4px 18px #0009'}
 (I.el||document.body).appendChild(b);b.textContent=pt.t;HUB668.on=pt;b.onclick=()=>{b.remove();HUB668.on=null;pt.fait=1;hubLance668(I,pt)}}
function hubLance668(I,pt){if(pt.k==='guet'){const y=typeof an405==='function'?an405(I):1750,M=ESP279.M,base=['registre','fusils','plan','messager','geole'].filter(k=>M[k]).map(k=>[k,+((M[k].lieu.match(/\d{4}/)||[1750])[0])]).sort((a,b)=>Math.abs(a[1]-y)-Math.abs(b[1]-y))[0];if(!base)return;
  M.hub668=Object.assign({},M[base[0]],{lieu:M[base[0]].lieu.replace(/\d{4}/,String(y))+' · vue du poste de guet'});if(base[0]==='geole')M.hub668.but='libre1';else if(base[0]==='fusils')M.hub668.but='rite';else if(base[0]==='messager')M.hub668.but='mot';
  hubJeu668(I,fin=>espionOuvrir('hub668',r=>{try{if(r&&r.ok){const c=(I.CH||[]).find(o=>!o.hs&&!o.parti668);if(c){c.parti668=1;c.hs=1;if(c.root)c.root.visible=false}incMsg287('Vous savez par où passera la battue : un chasseur cherche ailleurs.')}else incMsg287('On remonte au poste de guet sans rien rapporter.')}catch(e){}fin(r)}))}
 else hubJeu668(I,fin=>ouvrir425(()=>{try{incMsg287('La partie finie, on reste un moment au feu.')}catch(e){}fin({ok:true})}))}
{const b0=incBoucle287;incBoucle287=function(){const r=b0.apply(this,arguments);try{const I=INC;if(!I||!I.hub668||!I.hub668.length){hubBouton668(null,null);return r}
 const t=performance.now()/1000;I.hub668.forEach(p=>{const f=p.g&&p.g.userData.flamme;if(f){f.scale.y=1+.18*Math.sin(t*9+p.x);f.scale.x=1+.1*Math.sin(t*7)}});
 if(I.pause||I.duel){hubBouton668(null,null);return r}const h=I.h,pt=I.hub668.find(p=>!p.fait&&Math.hypot(p.x-h.x,p.z-h.z)<2.6);hubBouton668(I,pt||null)}catch(e){}return r}}
{const f0=incFermer287;incFermer287=function(){try{hubBouton668(null,null)}catch(e){}return f0.apply(this,arguments)}}
try{Object.assign(window.TR363=window.TR363||{},{'👁 Du poste de guet, on voit une habitation en bas : y descendre en espion':'👁 From the lookout, an estate is visible below: go down as a spy','🂠 S’asseoir au feu : une partie de Devant-derrière':'🂠 Sit by the fire: a game of Front-and-back','Vous savez par où passera la battue : un chasseur cherche ailleurs.':'You know where the hunt will pass: one hunter searches elsewhere.','On remonte au poste de guet sans rien rapporter.':'You climb back to the lookout with nothing.','La partie finie, on reste un moment au feu.':'The game over, you stay a while by the fire.'})}catch(e){}
