// ===== p713 (v708) : des cinématiques qu'on peut lire et mener (le début, les trajets, tous les films de la carte) =====
// Constats en rejouant le début : un plan affichait neuf lignes de texte d'un bloc, par-dessus la moitié de l'image et la carte de
// Madagascar ; on ne pouvait que tout passer, ou tout subir ; et les cartes et bulles de la partie restaient posées sur le film.
// 1) Un texte long se lit en plusieurs temps : le plan garde son image, le texte avance par phrases (trois ou quatre lignes à la fois),
//    et le plan dure le temps de la lecture.
// 2) Un clic sur le film (ou la flèche droite) passe au texte suivant, puis au plan suivant. « Passer » saute toujours tout le film.
// 3) Ce qui était affiché avant le film (cartes, bulles, boutons de la partie) s'efface pendant le film ; ce que le film pose lui-même
//    (cartes anciennes, encarts) reste.
function pages713(txt){if(typeof txt!=='string')return null;const m=/^(\s*<small>[\s\S]*?<\/small>)?([\s\S]*)$/.exec(txt);const tete=m[1]||'',corps=(m[2]||'').trim();
 if(corps.replace(/<[^>]*>/g,'').length<=260||/<(br|div|p|ul|ol|table|img|span|canvas|svg)\b/i.test(corps))return null;
 const S=corps.split(/(?<=[.!?…»]) +(?=[A-ZÀ-ÖØ-Ý«—0-9])/),P=[];let cur='';for(const s of S){if(cur&&cur.length+s.length>235){P.push(cur);cur=s}else cur=cur?cur+' '+s:s}if(cur)P.push(cur);
 if(P.length<2)return null;const bal=x=>['b','i','em','strong','u'].every(t=>(x.match(new RegExp('<'+t+'\\b','gi'))||[]).length===(x.match(new RegExp('</'+t+'>','gi'))||[]).length);
 if(!P.every(bal))return null;return P.map(x=>tete+x)}
// l'accueil est-il affiché ? Alors aucun film n'a à masquer quoi que ce soit ni à prendre les clics (28/12 : l'accueil restait vide)
function accueil713(){try{const e=document.getElementById('ecran');return !!(e&&!e.hidden&&getComputedStyle(e).display!=='none')}catch(x){return false}}
function prepare713(){const C=typeof CINE!=='undefined'?CINE:null;if(!C||!C.shots||C.p713)return;C.p713=1;if(accueil713())return;
 C.shots.forEach(sh=>{try{if(!sh||sh.pg713)return;const P=pages713(sh.txt);if(!P)return;const L=P.map(x=>x.replace(/<[^>]*>/g,'').length),tot=L.reduce((a,b)=>a+b,0);
   sh.pg713=P;sh.pi713=0;sh.txt=P[0];sh.d=Math.max(sh.d||0,tot*46+P.length*900);let s=0;sh.pb713=L.map(l=>(s+=l)/tot);const f0=sh.f;
   sh.f=function(U,k){try{let i=sh.pb713.findIndex(b=>k<b);if(i<0)i=P.length-1;if(i!==sh.pi713&&CINE&&CINE.shots[CINE.i]===sh){sh.pi713=i;const tx=CINE.el.querySelector('.ctx');if(tx){tx.classList.remove('on');setTimeout(()=>{try{if(CINE&&CINE.shots[CINE.i]===sh){tx.innerHTML=P[sh.pi713];tx.classList.add('on')}}catch(e){}},170)}}}catch(e){}if(f0)return f0.apply(this,arguments)}}catch(e){}});
 // ce qui était là avant le film s'efface
 try{[...document.body.children].forEach(e=>{if(e===C.el||e.id==='c'||e.id==='labels'||e.id==='fondu86'||e.id==='pl332'||/^(SCRIPT|STYLE|CANVAS)$/.test(e.tagName))return;const s=getComputedStyle(e);if(e.hidden||s.display==='none'||s.visibility==='hidden')return;e.classList.add('av713');(C.av713=C.av713||[]).push(e)});document.body.classList.add('cine713')}catch(e){}
 try{if(!C.el.querySelector('#cs713')){const h=document.createElement('div');h.id='cs713';h.textContent='clic ou → : la suite';C.el.appendChild(h)}}catch(e){}}
function suite713(){const C=typeof CINE!=='undefined'?CINE:null;if(!C||accueil713()||!document.getElementById('cine'))return false;const n=performance.now();if(n-(C.c713||0)<550)return true;C.c713=n;const sh=C.shots[C.i];if(!sh)return true;
 try{if(sh.pg713&&sh.pi713<sh.pg713.length-1){const k=sh.pb713[sh.pi713]+.002;C.t0=n-sh.d*k;return true}}catch(e){}
 try{if(sh.f)sh.f(C.U,1)}catch(e){}try{cineSuiv()}catch(e){}return true}
try{const cj=cineJouer;cineJouer=function(){const r=cj.apply(this,arguments);try{prepare713()}catch(e){}return r};
 document.addEventListener('pointerdown',e=>{try{if(typeof CINE==='undefined'||!CINE||e.button)return;if(e.target&&e.target.closest&&e.target.closest('button,a,input,select,.bt,.act,[role=button],#modal,#ecran'))return;if(suite713()){e.preventDefault();e.stopPropagation()}}catch(x){}},true);
 addEventListener('keydown',e=>{try{if(e.key==='ArrowRight'&&typeof CINE!=='undefined'&&CINE&&!e.repeat){e.preventDefault();e.stopPropagation();suite713()}}catch(x){}},true);
 /* certains éléments réécrivent leur classe à chaque instant (le cadre du conte) : on leur remet la marque */
 setInterval(()=>{try{if(typeof CINE!=='undefined'&&CINE&&CINE.av713&&!accueil713()&&document.getElementById('cine'))CINE.av713.forEach(e=>{if(!e.classList.contains('av713'))e.classList.add('av713')});if(accueil713())['fps709','tab710','film715'].forEach(c=>{if(document.body.classList.contains(c)&&!document.getElementById(c==='fps709'?'fps':c==='film715'?'inc287':'cine'))document.body.classList.remove(c)});if(document.body.classList.contains('cine713')&&(typeof CINE==='undefined'||!CINE||accueil713()||!document.getElementById('cine'))){document.body.classList.remove('cine713');document.querySelectorAll('.av713').forEach(e=>e.classList.remove('av713'))}}catch(e){}},300);
 const st=document.createElement('style');st.textContent='body.cine713>.av713,body.cine713>#cadre106,body.cine713>#alerte106,body.cine713>#bes106{opacity:0!important;pointer-events:none!important}#cs713{position:absolute;right:16px;bottom:8px;font:600 11px Montserrat,system-ui,sans-serif;color:#f4ead6;opacity:.6;text-shadow:0 1px 3px #000;pointer-events:none;z-index:3}';document.head.appendChild(st)}catch(e){console.warn('p713',e)}
try{if(typeof FRAG363!=='undefined')FRAG363.push(['clic ou → : la suite','click or → : next'])}catch(e){}
