// ===== p466 : les mêmes touches pour les mêmes gestes, dans tous les modes 3D.
//   E = agir, prendre, entrer · C = se baisser, ramper, se cacher · Espace = sauter (ou l'action principale du jeu)
//   Tab = changer d'équipier · V = changer de vue · Échap = quitter · molette = zoom vers le pointeur · clic-glisser = tourner
// Les jeux gardent leurs touches d'origine ; ce module ajoute les touches communes là où elles manquaient (l'espion se cache
// aussi avec C ; l'esprit de la grotte entre aussi avec E — p458), et un petit rappel « Touches » s'affiche en entrant. =====
const TCH466={esp279:{c:' '}};
addEventListener('keydown',e=>{try{if(e.repeat||!e.isTrusted)return;const c=typeof ctx450==='function'&&ctx450();if(!c)return;const m=TCH466[c.id];if(!m)return;const k=e.key.length===1?e.key.toLowerCase():e.key;const v=m[k];if(!v)return;e.preventDefault();e.stopImmediatePropagation();tape450(v,true)}catch(_){}},true);
addEventListener('keyup',e=>{try{if(!e.isTrusted)return;const c=typeof ctx450==='function'&&ctx450();if(!c)return;const m=TCH466[c.id];if(!m)return;const k=e.key.length===1?e.key.toLowerCase():e.key;const v=m[k];if(!v)return;e.preventDefault();e.stopImmediatePropagation();tape450(v,false)}catch(_){}},true);
// le rappel commun, une fois par mode et par session
const VU466={};
setInterval(()=>{try{const c=typeof ctx450==='function'&&ctx450();const id=c?c.id:(document.getElementById('g458q')?'g458':null);if(!id||VU466[id])return;/* v629 : pas par-dessus le plan (M) ouvert au départ d'une mission : le rappel attend qu'on le ferme */if(document.getElementById('plan527'))return;VU466[id]=1;
 const T={inc287:'E agir · C se baisser · Espace sauter · Maj courir · V vue',cmd441:'Espace compétence · E ouvrir une porte · C ramper · F tirer · Maj courir · V vue · Tab équipier · M plan',esp279:'E agir · C ou Espace se cacher · F signe',abo437:'1 2 3 coups · E trappe · Espace fers',g458:'E ou Espace entrer · flèches ou ZQSD flotter'}[id];
 if(!T)return;const d=document.createElement('div');d.textContent='Touches — '+T+' · Échap quitter · molette zoom';d.style.cssText='position:fixed;left:50%;top:54px;transform:translateX(-50%);max-width:92vw;text-align:center;z-index:99991;background:#0b0d10d9;color:#efe9da;border:1px solid #6a5a40;border-radius:8px;padding:6px 12px;font:600 14px \'Alegreya Sans\',sans-serif;pointer-events:none;transition:opacity .8s';document.body.appendChild(d);setTimeout(()=>d.style.opacity=0,5200);setTimeout(()=>d.remove(),6200)}catch(e){}},700);
{const t0=CTX450.find(c=>c.id==='esp279');if(t0){t0.t=[['e','Agir'],['c','Se cacher'],['f','Signe']]}}
try{Object.assign(window.TR363=window.TR363||{},{"Touches — ":"Keys — "})}catch(e){}
