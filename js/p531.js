// ===== p531 : une seule barre de gestes, des touches simples ; la cour se tient à distance ; la maison de maître a sa porte.
//  · Avant, deux barres se disputaient les chiffres : en haut les gestes du moment (Maj + 1…9), en bas « 1 Boire, 4 Puiser l'eau… »
//    toujours affichés, même sans calebasse ni rivière. Maintenant : 1 à 6 jouent les gestes possibles ici (barre du haut),
//    0 jette un bois, 7-8-9 restent les talents du rôle, Alt + 1-2-3 les pouvoirs. Les gestes impossibles ne s'affichent pas.
//  · La cour et les compagnons qui suivent gardent leur place : un pas derrière, de côté, jamais l'un dans l'autre ; à l'arrêt,
//    ils se tournent vers le personnage.
//  · L'habitation de départ (une boîte de pierre sans porte ni fenêtre) devient la maison de maître du jeu, avec varangue et porte. =====
function cle531(n){try{const I=typeof INC!=='undefined'?INC:null;if(!I||!I.st||I.pause||I.duel)return false;const d=document.getElementById('incA380');if(!d)return false;
 if(n===0){if(typeof ACT380!=='undefined'&&ACT380.jeter){joue380('jeter');return true}return false}
 if(n>=1&&n<=6){const b=d.querySelectorAll('button')[n-1];if(b)joue380(b.dataset.a);else{try{incMsg287('Aucun geste à cette place.')}catch(e){}}return true}}catch(e){}return false}
try{const s=document.createElement('style');s.textContent='#incB300 [data-b^="g"]{display:none!important}';document.head.appendChild(s)}catch(e){}
// la cour : séparation douce
function sep531(I,c,i){try{const h=I.h;let dx=c.x-h.x,dz=c.z-h.z,d=Math.hypot(dx,dz);const mn=1.1;
 if(d<mn){if(d<.01){const a=(i+1)*2.1;dx=Math.cos(a);dz=Math.sin(a);d=1}c.x=h.x+dx/d*mn;c.z=h.z+dz/d*mn}
 (I.cps||[]).forEach(o=>{if(o===c)return;let ex=c.x-o.x,ez=c.z-o.z,e=Math.hypot(ex,ez);if(e<.9){if(e<.01){ex=Math.cos(i*1.7);ez=Math.sin(i*1.7);e=1}const k=(.9-e)/2;c.x+=ex/e*k;c.z+=ez/e*k;o.x-=ex/e*k;o.z-=ez/e*k}});
 const t=I.trace&&I.trace[0];const moving=I.vit531>.3;if(!moving)c.ang=Math.atan2(h.x-c.x,h.z-c.z)}catch(e){}}
setInterval(()=>{try{const I=typeof INC!=='undefined'&&INC;if(!I||!I.h)return;const p=I.p531||{x:I.h.x,z:I.h.z};I.vit531=Math.hypot(I.h.x-p.x,I.h.z-p.z)/.2;I.p531={x:I.h.x,z:I.h.z}}catch(e){}},200);
// la maison de maître
function maison531(I){if(!I||!I.S3||I.m531)return;I.m531=1;const B=[],C=[];I.S3.children.forEach(o=>{if(!o.isMesh||!o.geometry||!o.visible)return;const p=o.geometry.parameters||{};if(o.geometry.type==='BoxGeometry'&&p.width===9&&p.height===3.2)B.push(o);else if(o.geometry.type==='ConeGeometry'&&p.radius>4&&p.radius<6.5)C.push(o)});
 B.forEach(o=>{const x=o.position.x,z=o.position.z;if(typeof mod104!=='function')return;mod104('bat_habitation').then(T=>{if(INC!==I)return;const m=clone104(T,6.5);m.position.set(x,I.hAt(x,z),z);const f=I.P[0];m.rotation.y=Math.atan2(f[0]-x,f[1]-z);I.S3.add(m);o.visible=false;C.forEach(c=>{if(Math.hypot(c.position.x-x,c.position.z-z)<2)c.visible=false})}).catch(()=>{})})}
{const o=incOuvrir287;incOuvrir287=function(){const r=o.apply(this,arguments);try{const I=INC;if(I)setTimeout(()=>{try{if(INC===I)maison531(I)}catch(e){console.warn('p531 maison',e)}},1500)}catch(e){}return r}}
try{Object.assign(window.TR363=window.TR363||{},{'Aucun geste à cette place.':'No action in that slot.'})}catch(e){}
