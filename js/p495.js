// ===== p495 : les duels à deux sur un seul clavier. Dans la liste des duels, un interrupteur « À deux » (gardé d'une partie à l'autre).
// Joueur 1 (à gauche) : Q D pour avancer et reculer, Z sauter, S se baisser, E la garde, 1 2 3 poings, 4 5 6 pieds, 7 8 9 pouvoirs, 0 l'arme.
// Joueur 2 (à droite) : les flèches, Entrée du pavé (ou .) la garde ; au pavé, la place dit le geste : 7 8 9 poings, 1 2 3 pieds, 4 5 6 pouvoirs, 0 l'arme.
// L'adversaire n'est plus joué par l'ordinateur ; l'écran de fin dit lequel des deux a gagné. =====
try{window.DEUX495=localStorage.getItem('deux495')==='1'}catch(e){window.DEUX495=false}
{const m0=menuPJ;menuPJ=function(){const r=m0.apply(this,arguments);try{const e=$('ecran'),h=[...e.querySelectorAll('h2')].find(h=>/Duels de légende/.test(h.textContent));if(h&&!e.querySelector('#deux495')){const d=document.createElement('div');d.id='deux495';d.style.cssText='margin:6px 0 8px';
  const maj=()=>{d.innerHTML='<button class="bt sec" style="margin:0">👥 À deux sur un clavier : <b>'+(window.DEUX495?'oui':'non')+'</b></button><p class="note" style="margin:4px 0 0;font-size:12px">'+(window.DEUX495?'Joueur 1 : Q D · Z sauter · S baisser · E garde · 1-2-3 poings · 4-5-6 pieds · 7-8-9 pouvoirs · 0 arme.<br>Joueur 2 : flèches · Entrée du pavé (ou .) garde · pavé 7-8-9 poings (en haut) · 1-2-3 pieds (en bas) · 4-5-6 pouvoirs · 0 arme.':'Contre l’ordinateur. Activez pour jouer à deux, chacun sa moitié du clavier.')+'</p>';
   d.querySelector('button').onclick=()=>{window.DEUX495=!window.DEUX495;try{localStorage.setItem('deux495',window.DEUX495?'1':'0')}catch(x){}maj()}};maj();h.after(d)}}catch(x){}return r}}
// pendant le duel à deux : le rappel des touches en bas de l'écran
setInterval(()=>{try{const el=document.getElementById('duel');if(!el||!window.DEUX495||el.querySelector('#aide495'))return;const a=document.createElement('div');a.id='aide495';a.style.cssText='position:absolute;left:50%;bottom:6px;transform:translateX(-50%);z-index:6;pointer-events:none;background:#1a1410cc;border:1px solid #6a5a40;border-radius:8px;padding:3px 10px;color:#f2ead6;font:12px system-ui;white-space:nowrap';
 a.innerHTML='<b>J1</b> Q D Z S · E garde · 1–9 · 0 &nbsp;|&nbsp; <b>J2</b> flèches · Entrée garde · pavé 789 poings · 123 pieds · 456 pouvoirs · 0';el.appendChild(a)}catch(e){}},500);
try{Object.assign(window.TR363=window.TR363||{},{"À deux sur un clavier":"Two players, one keyboard"})}catch(e){}
// ===== (v505) le nettoyage des plantes peintes : certaines faces avaient une normale nulle (plus de 10 % sur l'ambaville, le branle,
// le bois de chandelle) — sous la lumière elles sortaient noires : les « éclats noirs » du feuillage, sur la carte, au rallye, dans les
// commandos. On recalcule les normales face par face, on remplace les nulles par la verticale, et le feuillage est éclairé des deux côtés. =====
{const a0=arbGeo153;arbGeo153=function(n){return a0.apply(this,arguments).then(L=>{try{L.forEach(o=>{const g=o.ge;if(g.userData.net495)return;g.userData.net495=1;if(g.index)return;
  g.computeVertexNormals();const N=g.attributes.normal,P=g.attributes.position;for(let t=0;t<P.count;t+=3){let bad=false;for(let k=0;k<3;k++){const i=t+k;if(!(Math.hypot(N.getX(i),N.getY(i),N.getZ(i))>.5))bad=true}if(bad)for(let k=0;k<3;k++)N.setXYZ(t+k,0,1,0)}N.needsUpdate=true;
  (Array.isArray(o.mat)?o.mat:[o.mat]).forEach(m=>{m.side=THREE.DoubleSide;m.needsUpdate=true})})}catch(e){console.warn('p495',e)}return L})}}
