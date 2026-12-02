
// ===== p455 : le conte montre ce qu'il raconte =====
// Avant, pendant le conte, la caméra tournait autour du camp quoi que dise le texte. Maintenant, quand une carte s'ouvre en mode conte,
// la caméra va là où le texte se passe :
//  · une personne du jeu nommée dans le texte → sa case (le lieu où elle travaille, sinon son camp), au plus près ;
//  · un débarquement (navire, engagés, Indiens, Malbars, Chinois, Comoriens…) → le navire arrive par la mer jusqu'au port nommé (Saint-Denis par défaut) ;
//  · un lieu de l'île nommé (Saint-Paul, Cilaos, la Plaine des Sables…) → ce lieu ;
//  · un paysage : fanjans, tamarins, volcan et lave, savane, rivière ou ravine → la case de ce paysage la plus proche du camp, de près ;
//  · un cyclone → vue large de l'île.
// Sinon la caméra reste où elle est. Rien ne bouge quand on joue soi-même (hors conte).
const REG455={id:null,der:0};
function regCible455(e){if(!e||typeof T==='undefined')return null;const tx=((e.t||'')+' '+(typeof e.b==='string'?e.b:'')).replace(/<[^>]+>/g,' ');
 const c=(typeof camps==='function'&&camps()[0])||T[typeof TSTART!=='undefined'?TSTART.i:0];/* v529 : seulement ce que le joueur a déjà découvert — la caméra n'allait plus montrer une région encore masquée */const vu=t=>{try{return typeof connu75!=='function'||connu75(t.i)}catch(e){return true}};const pres=(f)=>T.filter(t=>f(t)&&vu(t)).sort((a,b)=>Math.hypot(a.x-c.x,a.z-c.z)-Math.hypot(b.x-c.x,b.z-c.z))[0];
 // 1. une personne du jeu, nommée
 try{const p=(S.pp||[]).filter(p=>p&&p.n&&!p.mort).find(p=>{const pn=p.n.split(/[ ,]/)[0];return pn.length>2&&new RegExp('(^|[^\\wÀ-ÿ])'+pn+'([^\\wÀ-ÿ]|$)').test(tx)});
  if(p){const t=(p.lieu!=null&&T[p.lieu])||(typeof campDe==='function'&&T[campDe(p)])||c;return {k:'pers',t,d:2.6,n:p.n}}}catch(_){}
 // 2. un débarquement
 const ici=(typeof lieuNomme==='function'&&lieuNomme(tx))||/Bourbon|la Réunion|l[’']île\b|nos côtes/i.test(tx);
 const ailleurs=/Madagascar|Anjouan|Comores|Karthala|Mayotte|Maurice|Isle de France|Rodrigues|île de Sable|Inde\b|Pondichéry|Chine|Birmanie|Mékong|Malaisie|Java|Afrique|Mozambique|Zanzibar|Antilles|France\b|Bordeaux|Nantes|Lorient|Europe/i.test(tx);
 if(ailleurs&&!ici)return null;
 if((/débarqu|accost|arriv/i.test(tx)&&(ici||/engagés?\b|coolies?/i.test(tx)))||/engagés? (indiens|arriv|débarqu)|coolies? (arriv|débarqu)/i.test(tx)){
  const port=(typeof lieuNomme==='function'&&lieuNomme(tx))||(LIEUX.find(l=>l.n===(S.year>=1886?'Pointe des Galets':'Saint-Denis'))||{}).t;if(port)return {k:'mer',t:port}}
 // 3. un lieu nommé
 const l=typeof lieuNomme==='function'&&lieuNomme(tx);if(l)return {k:'lieu',t:l,d:6};
 // 4. un paysage
 const B=[[/fanjan/i,t=>/fanjans/.test(t.biome)],[/tamarin/i,t=>/tamarins/.test(t.biome)],[/volcan|Fournaise|éruption|\blave\b|coulée/i,t=>/lave|Scories/.test(t.biome)],[/savane/i,t=>/Savane/.test(t.biome)],[/rivière|ravine|bassin|cascade/i,t=>!!t.riv],[/branles|altitude/i,t=>/branles/.test(t.biome)]];
 for(const [re,f] of B)if(re.test(tx)){const t=pres(f);if(t)return {k:'pays',t,d:2.4}}
 if(/cyclone|tempête|avalasse/i.test(tx))return {k:'large'};return null}
function regVoir455(r){try{if(r.k==='large'){conteVoir(null);return}
 if(r.k==='mer'){// le navire arrive du large ; la caméra le suit, puis se pose sur le port
  const P=r.t,A=pointMer(P.x,P.z,9),x0=PNx+Math.cos(A.a)*A.r,z0=PNz+Math.sin(A.a)*A.r;const bt=bateauMesh();bt.scale.setScalar(1.6);scene.add(bt);const B=pointMer(P.x,P.z,.5),x1=PNx+Math.cos(B.a)*B.r,z1=PNz+Math.sin(B.a)*B.r;
  const t0=performance.now(),D=9000;conteVoir({x:x0,z:z0,alt:0},5);const tick=()=>{const k=Math.min(1,(performance.now()-t0)/D),u=k*k*(3-2*k),x=x0+(x1-x0)*u,z=z0+(z1-z0)*u;bt.position.set(x,.03+Math.sin(performance.now()/300)*.015,z);bt.rotation.y=Math.atan2(-(z1-z0),x1-x0);bt.rotation.z=Math.sin(performance.now()/500)*.06;
   if(k<.85){camGo={v:new THREE.Vector3(x,0,z),d:4.5,p:1.0,a:az}}else if(!tick.f){tick.f=1;conteVoir(P,4)}if(k<1)requestAnimationFrame(tick);else setTimeout(()=>scene.remove(bt),6000)};tick();return}
 conteVoir(r.t,r.d||5)}catch(e){}}
{const m0=modal;modal=function(){const r=m0.apply(this,arguments);try{if(!S||!S.evq||!S.evq.length||S.bac||S.fin)return r;const id=S.evq[0];if(id===REG455.id)return r;REG455.id=id;
 if(typeof autoD==='function'&&autoD()&&(typeof CINE==='undefined'||!CINE)){const c=regCible455(EV[id]);if(c){REG455.der=performance.now();regVoir455(c)}}}catch(e){}return r}}
// ===== (p455, suite) le camp : plus de statues de crèche figées, plus de saisie sur le feu =====
// Les figurines humaines des crèches (roi marron, Joseph et Marie, roi indien, roi français) se tenaient au camp et sur la carte,
// inertes sur leur socle. On les retire ; les poules noires et le cabri restent.
try{['creche_roi_marron','creche_joseph','creche_marie','creche_roi_indien','creche_roi_francais'].forEach(k=>{delete M393[k];Object.defineProperty(M393,k,{get:()=>undefined,set:()=>{},configurable:true})})}catch(e){}
// Le saisie des soins (natte, herbes, calebasses) était posé sur le foyer, au centre du camp : il part au bord, sur une place libre.
{const p0=postes439;postes439=function(V){const P=p0.apply(this,arguments);try{const N=[-1.8,-26.4];V.sc.children.forEach(g=>{if(g.isGroup&&Math.abs(g.position.x-0)<.01&&Math.abs(g.position.z+29.5)<.01){g.position.x=N[0];g.position.z=N[1];g.position.y=V.h(N[0],N[1])}});
 if(P.soin)P.soin={c:N,s:[[N[0],N[1]+.9],[N[0]-.8,N[1]-.1]]}}catch(e){}return P}}
// ===== (p455, suite) le conte ne reste plus coupé après un petit jeu =====
// Un calque plein écran devenu invisible (opacité 0, comme le fondu de sortie) restait au premier plan : le garde des petits jeux le prenait
// pour un jeu encore ouvert et recoupait le conte toutes les demi-secondes, sans fin. Un calque invisible ou masqué ne compte plus.
pjEcran113=function(){if(($('pjIntro')&&!$('pjIntro').hidden&&getComputedStyle($('pjIntro')).display!=='none')||$('galeries')||$('pjApo'))return true;const W=innerWidth,H=innerHeight;
 for(const e of document.body.children){if(['modal','lettreD','ecran','pjIntro'].includes(e.id)||e.hidden)continue;const s=getComputedStyle(e);if(s.position!=='fixed'||s.display==='none'||s.visibility==='hidden'||(parseFloat(s.opacity)||0)<.05||(parseInt(s.zIndex)||0)<900)continue;
  const r=e.getBoundingClientRect();if(r.width>W*.6&&r.height>H*.6)return true}return false};
// ===== (p455, suite) la caverne de lave : on voit enfin ses cœurs, ses clés, et ce qu'il faut faire =====
// Le bandeau du haut (cœurs, clés, zéolithes, Quitter) avait la classe « bh » mais son style visait « gh » : il restait caché sous le dessin.
{const st=document.createElement('style');st.textContent='#avt .bh{position:absolute;top:10px;left:12px;right:12px;display:flex;gap:10px;align-items:center;color:#f3e9d0;font:15px sans-serif;z-index:3;text-shadow:0 1px 3px #000}#avt .bh b{font:700 18px var(--titre,Georgia)}#avt .bh .bt{margin-left:auto}#avt #avI{font-size:17px;letter-spacing:.5px}#avBut{position:absolute;left:12px;top:46px;z-index:3;max-width:330px;background:#1d1a14dd;border:1px solid #e2bd7466;border-radius:10px;padding:8px 12px;color:#f3e9d0;font:13px/1.45 sans-serif}#avBut b{color:#e8be5a}#avBut .x{float:right;cursor:pointer;opacity:.6;margin-left:8px}';document.head.appendChild(st)}
{const o0=ouvrirAventure;ouvrirAventure=function(opt,fin){const r=o0.apply(this,arguments);try{const go=()=>{const el=document.getElementById('avt');if(!el){if((go.n=(go.n||0)+1)<40)setTimeout(go,250);return}if(el.querySelector('#avBut'))return;const m=(opt&&opt.mode)||'lave';
  const d=document.createElement('div');d.id='avBut';d.innerHTML='<span class="x" title="Replier">✕</span><b>But</b> · '+(m==='lave'?'trouver les <b>clés de basalte</b> 🗝, ouvrir les portes scellées, et battre <b>le gardien de lave</b> au fond du donjon.':'traverser les salles et atteindre <b>le chef du détachement</b>.')+
   '<br>♥ votre vie (en haut) · <b style="color:#e8683a">orange : la lave</b>, n’y marchez pas · ramassez fruits, provisions, gris-gris.<br>La petite carte (en haut à droite) montre les salles vues.<br><small>Bouger : flèches ou ZQSD · Frapper : Espace ou 1 · Sagaie : K ou 2</small>';
  d.querySelector('.x').onclick=()=>d.remove();el.appendChild(d)};go()}catch(e){}return r}}
// ===== (p455, suite) pendant un petit jeu, les boutons ronds (radio, musique, grandes figures, journal) ne passent plus par-dessus =====
{const st=document.createElement('style');st.textContent='body.pj455 #radio222,body.pj455 #mus438b,body.pj455 #fig263b,body.pj455 #fig263,body.pj455 .rond263{visibility:hidden!important;pointer-events:none!important}';document.head.appendChild(st);
 setInterval(()=>{try{const on=!!(document.getElementById('avt')||document.getElementById('cav160')||document.getElementById('pjIntro')||document.body.classList.contains('pjIso')||(typeof PJ113!=='undefined'&&PJ113.on&&pjEcran113()));document.body.classList.toggle('pj455',on);if(on){const f=document.getElementById('fig263');if(f&&!f.hidden&&f.offsetParent)f.hidden=true}}catch(e){}},400)}
