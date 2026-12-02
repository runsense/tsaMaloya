// ===== p501 : les images réelles dans les cinématiques. Quand une image existe pour un plan (PHOTOCINE, rempli par p501d),
// elle vient par-dessus la 3D : fondu d'entrée, zoom lent et glissement (Ken Burns), lumière qui passe, braises pour les
// scènes de feu, puis elle s'efface et rend la main à la 3D. Sans image, la cinématique joue comme avant. =====
var PHOTOCINE=window.PHOTOCINE||{};
const REG501=[
 [/1663.*(Payen|débarque)/,['arrivee1663','grotte1663']],
 [/sentiers secrets/,['torches1709'],{feu:1}],
 [/cercle du conseil/,['cercle1709'],{feu:1}],
 [/pose un galet/,['galets1709'],{feu:1}],
 [/corne sonne/,['corne1709']],
 [/(chasseurs? de marrons|détachement|Mussard)/i,['chasse']],
 [/(20 décembre 1848|Sarda)/,['abolition1848']],
 [/engagés.*(arrivent|débarquent)/i,['engages']]
];
function plaque501(el,keys,o){const v=document.createElement('div');v.className='ph501';v.style.cssText='position:absolute;inset:0;overflow:hidden;opacity:0;pointer-events:none;background:#000';
 const L=keys.map((k,i)=>{const d=document.createElement('div');const dir=i%2?1:-1;d.style.cssText='position:absolute;inset:-7%;background:url('+PHOTOCINE[k]+') center/cover;transition:opacity 1.2s;opacity:'+(i?0:1)+';--dx:'+(dir*2.5)+'%';d.style.animation='kb501 '+(o.d/1000+2)+'s ease-in-out forwards';v.appendChild(d);return d});
 const lum=document.createElement('div');lum.style.cssText='position:absolute;inset:0;background:linear-gradient(105deg,transparent 30%,rgba(255,228,170,.28) 46%,transparent 62%);background-size:250% 100%;animation:lu499 7s linear infinite;mix-blend-mode:screen';v.appendChild(lum);
 const vg=document.createElement('div');vg.style.cssText='position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,.55));';v.appendChild(vg);
 if(o.feu)for(let k=0;k<30;k++){const s=document.createElement('i');s.style.cssText='position:absolute;width:3px;height:3px;border-radius:50%;background:#ffd27a;box-shadow:0 0 7px 3px #ff9a3a;left:'+(Math.random()*100)+'%;top:'+(60+Math.random()*35)+'%;animation:mo501 '+(2+Math.random()*3)+'s linear '+(Math.random()*3)+'s infinite';v.appendChild(s)}
 el.insertBefore(v,el.firstChild);return {v,L}}
{const st=document.createElement('style');st.textContent='@keyframes kb501{from{transform:scale(1.02) translate(0,0)}to{transform:scale(1.14) translate(var(--dx),-1.5%)}}@keyframes mo501{0%{transform:translate(0,0);opacity:0}15%{opacity:.9}100%{transform:translate(12px,-160px);opacity:0}}@keyframes lu499{from{background-position:120% 0}to{background-position:-120% 0}}';document.head.appendChild(st)}
{const cj=cineJouer;cineJouer=function(L,done){try{(L||[]).forEach(sh=>{if(!sh||sh.ph501||typeof sh.txt!=='string')return;const R=REG501.find(r=>r[0].test(sh.txt));if(!R)return;const keys=R[1].filter(k=>PHOTOCINE[k]);if(!keys.length)return;
   sh.ph501=1;const o=Object.assign({},R[2]||{});sh.d=Math.max(sh.d||0,keys.length*5200);o.d=sh.d;let P=null;const i0=sh.init,f0=sh.f;
   sh.init=U=>{if(i0)i0(U);try{document.querySelectorAll('#cine .ph501').forEach(x=>x.remove());if(typeof CINE!=='undefined'&&CINE&&CINE.el)P=plaque501(CINE.el,keys,o)}catch(e){}};
   sh.f=(U,k)=>{if(f0)f0(U,k);if(!P)return;P.v.style.opacity=k<.1?k/.1:k>.8?Math.max(0,(1-k)/.2):1;if(P.L.length>1){const j=Math.min(P.L.length-1,Math.floor(k*P.L.length));P.L.forEach((d,i)=>d.style.opacity=i===j?1:0)}if(k>=1){P.v.remove();P=null}}})}catch(e){}return cj.apply(this,arguments)}}
// les visions qui ont leur image (Sarda Garriga = l'abolition) passent par la peinture du songe (p499)
try{if(typeof PHOTO499!=='undefined'&&PHOTOCINE.abolition1848&&!PHOTO499.sarda)PHOTO499.sarda=PHOTOCINE.abolition1848}catch(e){}
