// ===== p474 : les objets de La Buse, dans sa vie à incarner (p406).
// · Le sabre et le tromblon servent au corps à corps (p468) : le sabre frappe comme une sagaie (10) ; le tromblon (pavé 4, ou 4)
//   tire de la mitraille — gros dégâts, mais il faut huit secondes pour le recharger.
// · Le cryptogramme : la légende 🗣 veut qu'au pied de la potence, le 7 juillet 1730, La Buse ait lancé à la foule un papier codé :
//   « Mon trésor à qui saura le comprendre ». ❓ Le document qu'on montre aujourd'hui n'apparaît qu'au XXᵉ siècle et son
//   authenticité est discutée. ✅ Il est écrit dans un alphabet en grilles et en croix (le « chiffre des francs-maçons », pigpen).
//   Dans le jeu (🎮), on le déchiffre avec la clé : le message est la phrase de la légende, pas le texte du document réel. =====
Object.assign(OBJ405,{tromblon:['🔫','Tromblon','Un gros pistolet à bouche évasée qui crache de la mitraille. Redoutable de près ; long à recharger. Au corps à corps : pavé 4.'],
 crypto:['📜','Le cryptogramme','Un papier couvert de grilles et de croix. La légende dit qu’il mène au trésor. Touche Y pour l’étudier.']});
INV405.pirate=Object.assign({},INV405.pirate,{tromblon:1});
// le cryptogramme n'existe que le dernier jour
{const i0=init405;init405=function(I){const r=i0.apply(this,arguments);try{if(I&&I.inv405&&role405(I)==='pirate'&&/1730/.test((I.C&&I.C.an)||''))I.inv405.crypto=1}catch(e){}return r}}
// ----- l'alphabet en grilles et en croix -----
function glyphe474(c){c=c.toUpperCase();const i='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.indexOf(c);if(i<0)return '<span style="display:inline-block;width:14px"></span>';
 const s=26,w=2.2,L=(x1,y1,x2,y2)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="#2a1a0c" stroke-width="'+w+'" stroke-linecap="round"/>',P=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="2.4" fill="#2a1a0c"/>';let g='';
 if(i<18){const k=i%9,dot=i>=9,col=k%3,row=Math.floor(k/3),a=4,b=22;// grille : on trace les côtés présents
  if(col>0)g+=L(a,a,a,b);if(col<2)g+=L(b,a,b,b);if(row>0)g+=L(a,a,b,a);if(row<2)g+=L(a,b,b,b);if(dot)g+=P(13,13)}
 else{const k=(i-18)%4,dot=i>=22,m=13;// croix : un V tourné
  const V=[[4,4,m,m,22,4],[22,4,m,m,22,22],[4,22,m,m,22,22],[4,4,m,m,4,22]][k];g+=L(V[0],V[1],V[2],V[3])+L(V[2],V[3],V[4],V[5]);if(dot)g+=P([13,17,13,9][k],[9,13,17,13][k])}
 return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 26 26" style="vertical-align:middle;margin:1px">'+g+'</svg>'}
function crypto474(){const I=INC;if(!I||document.getElementById('cr474'))return;I.pause=1;const MSG='MON TRESOR A QUI SAURA LE COMPRENDRE';
 const enc=MSG.split('').map(glyphe474).join(''),cle='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(c=>'<span style="display:inline-block;text-align:center;margin:2px 3px">'+glyphe474(c)+'<br><b style="font-size:11px">'+c+'</b></span>').join('');
 const d=document.createElement('div');d.id='cr474';d.style.cssText='position:fixed;inset:0;z-index:72;display:flex;align-items:center;justify-content:center;background:rgba(10,8,4,.6)';
 d.innerHTML='<div style="max-width:min(720px,94vw);background:#e9dcc0;color:#2a1a0c;border-radius:8px;padding:18px 20px;font-family:Georgia,serif;box-shadow:0 10px 40px #000a"><h3 style="margin:0 0 6px">Le cryptogramme</h3><p style="font-size:13px;margin:0 0 10px">Au pied de la potence, dit la légende, il l’a lancé à la foule. Voici le papier — et, griffonnée au dos, la clé.</p>'+
  '<div style="background:#f6eedb;border:1px solid #b89a60;border-radius:4px;padding:10px;line-height:1.9">'+enc+'</div><details style="margin:10px 0"><summary style="cursor:pointer">La clé (au dos du papier)</summary><div style="margin-top:6px">'+cle+'</div></details>'+
  '<input id="cr474i" placeholder="Votre lecture…" style="width:100%;box-sizing:border-box;padding:8px;font:15px Georgia,serif;border:1px solid #8a7040;border-radius:4px;background:#fffaf0!important;color:#2a1a0c!important"> <p id="cr474m" style="font-size:13px;min-height:18px;margin:6px 0"></p><button class="bt" id="cr474v">Lire</button> <button class="bt sec" id="cr474q" style="color:#2a1a0c;border-color:#8a7040;background:transparent">Ranger le papier</button>'+
  '<p style="font-size:11px;opacity:.75;margin:10px 0 0">🗣 Légende ; ❓ le document réel n’apparaît qu’au XXᵉ siècle et son authenticité est discutée ; ✅ l’alphabet est le chiffre en grilles et en croix (pigpen). Le message ici est celui de la légende.</p></div>';
 document.body.appendChild(d);const fin=()=>{d.remove();I.pause=0;I.last=performance.now()};
 const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase().replace(/[^A-Z]/g,'');
 d.querySelector('#cr474q').onclick=fin;d.querySelector('#cr474i').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')d.querySelector('#cr474v').click()});
 d.querySelector('#cr474v').onclick=()=>{const v=norm(d.querySelector('#cr474i').value),m=d.querySelector('#cr474m');if(v===norm(MSG)){m.textContent='« Mon trésor à qui saura le comprendre. » La foule se presse ; personne ne comprend. Depuis trois siècles, on cherche.';I.crypto474=1;try{S.myst=(S.myst||0)+1}catch(e){}setTimeout(fin,4200)}else{const ok=[...v].filter((c,k)=>c===norm(MSG)[k]).length;m.textContent='Pas encore : '+ok+' lettres justes à leur place sur '+norm(MSG).length+'.'}}}
addEventListener('keydown',e=>{try{const I=INC;if(!I||I.pause||(e.key||'').toLowerCase()!=='y'||!I.inv405||!I.inv405.crypto)return;e.preventDefault();e.stopImmediatePropagation();crypto474()}catch(_){}},true);
setInterval(()=>{try{const I=INC;if(!I||I.msg474||!I.inv405||!I.inv405.crypto)return;I.msg474=1;setTimeout(()=>{try{incMsg287('Dans votre poche, un papier couvert de grilles et de croix. Touche Y pour l’étudier.')}catch(e){}},4000)}catch(e){}},1000);
// ----- au corps à corps : le sabre (p468 le connaît : 10 de dégâts, geste « sabre ») et le tromblon -----
{const c0=combat468;combat468=function(I,o,chien,perdu){const pir=I&&I.inv405&&role405(I)==='pirate';if(pir&&!I.arme464)I.arme464='sabre';const r=c0.apply(this,arguments);try{const C=C468;if(!C||!pir)return r;C.pirate474=1;C.tromb=0;
  const a0=C.act;C.act=k=>{if(k!=='tromb')return a0(k);if(C.fin||C.etat)return;if(C.tromb>0){C.msg('Le tromblon n’est pas rechargé ('+Math.ceil(C.tromb)+' s).');return}C.etat='tromb';C.tEtat=.6;C.tromb=8;try{incClip287(I.h,'fusil')}catch(e){}C.msg('Le tromblon !');
   setTimeout(()=>{if(C468!==C||C.fin)return;if(Math.hypot(o.x-I.h.x,o.z-I.h.z)<5){C.msg('La mitraille le jette en arrière.');try{C.coup('C',26)}catch(e){}}else C.msg('Trop loin : la mitraille se perd dans les feuilles.')},600)};
  const t0=setInterval(()=>{if(C468!==C){clearInterval(t0);return}if(C.tromb>0)C.tromb=Math.max(0,C.tromb-.25)},250)}catch(e){console.warn('p474',e)}return r}}
addEventListener('keydown',e=>{const C=C468;if(!C||!C.pirate474)return;const c=e.code||'';if(c==='Numpad4'||c==='Digit4'){e.preventDefault();e.stopImmediatePropagation();C.act('tromb')}},true);
try{Object.assign(window.TR363=window.TR363||{},{"Le cryptogramme":"The cryptogram","Tromblon":"Blunderbuss","Lire":"Read","Ranger le papier":"Put the paper away"})}catch(e){}
