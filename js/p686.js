// ===== p686 : les combats réglés par l'auteur dans l'Atelier des combats passent dans le jeu (13/12) =====
// Pour chaque combattant réglé là-bas (COMB686, écrit par p686d à partir de l'atelier) :
//  · le coup final : son nom et sa suite de gestes captés, chacun avec sa durée et ce que subit l'adversaire ;
//  · le super coup : son nom, son geste et sa durée ;
//  · ses enchaînements propres : nom, touches, et le geste du coup qui les termine.
// Les gestes deviennent des mouvements du combattant (clés f686_*, recalées sur son squelette comme les autres) ;
// la durée d'un geste passe par la table des coups (FORGE366.ATK), que le duel relit à son ouverture.
const FX686={tete:{kb:50},corps:{kb:50},flanc:{kb:50},ventre:{kb:60},uppercut:{kb:60},gros:{kb:90},bouscule:{kb:110},balaye:{chute:1},leve:{levite:1,fx:'200,170,255'},feu:{vx:1000,vy:900,spin:13,fx:'255,90,20'},ko:{vx:950,vy:420,spin:9,fx:'255,235,190'}};
// l'arme qui apparaît dans la main pendant le geste (le sabre pour les coups de sabre, etc.)
function arme686(a,g){try{if(typeof ARME372==='undefined')return;const L=/* v681 : la savate deux-doigts et la bouteille de sirop apparaissent en main pendant leur geste */g==='Savate_Deux_Doigts'?['acc690_savate']:g==='Gorgee'?['acc690_bouteille']:/Sword|Bayonet/.test(g)?['machette','acc692_main','-couteau_ceinture','-acc692_lame']:/Axe/.test(g)?['hache']:/Club/.test(g)?['baton']:/Rifle/.test(g)?['fusil']:null;if(L)ARME372['mx_'+a]=L}catch(e){}}
function applique686(){try{if(typeof COMBDEP686!=='undefined'&&typeof COMB686!=='undefined')for(const k in COMBDEP686)if(!COMB686[k])COMB686[k]=COMBDEP686[k];if(typeof COMB686==='undefined'||typeof DUE==='undefined'||!DUE.F)return;const F=window.FORGE366=window.FORGE366||{};F.ATK=F.ATK||{};
 for(const k in COMB686){const f=DUE.F[k],C=COMB686[k];if(!f||!C)continue;const mx=f.mx=Object.assign({},f.mx||{});
  // le coup final
  if(C.fin&&C.fin.p&&C.fin.p.length){f.fin686={titre:C.fin.n||'Coup final',p:C.fin.p.map((s,i,L)=>{/* v681 : une clé par combattant (« f686_0 » était partagée : l'arme montrée au pas 0 était celle du dernier combattant lu) */const a='f686_'+k+'_'+i;mx[a]=s.g;arme686(a,s.g);const e=Object.assign({},FX686[s.fx]||{});if(i===L.length-1&&!e.vx&&!e.chute&&!e.levite)Object.assign(e,FX686.ko);return Object.assign({a,t:Math.max(.08,+s.t||.3),fx686:s.fx},e)})}}
  // le super coup
  if(C.sup&&C.sup.p&&C.sup.p.length){const s=C.sup.p[0],a='S686_'+k;mx[a]=s.g;arme686(a,s.g);const t=Math.max(.5,+s.t||1);F.ATK[a]={d:(f.sup&&f.sup.d)||28,po:120,dur:Math.max(.2,t-.3),cd:1.2};f.sup={n:C.sup.n||'Coup de légende',k:a,clip:'mx_'+a,d:(f.sup&&f.sup.d)||28}}
  // ses enchaînements
  if(C.ch&&C.ch.length){const L=C.ch.filter(c=>c.o!=='style'&&c.touches&&c.touches.filter(x=>!/^(av|ar|h|b)$/.test(x)).length>=2);if(L.length){f.chains=L.map((c,i)=>{const T=c.touches.slice(),der=c.p&&c.p[c.p.length-1],a='C686_'+k+'_'+i;if(der){mx[a]=der.g;arme686(a,der.g);F.ATK[a]={d:20,po:110,dur:Math.max(.12,(+der.t||.3)-.1),cd:.9}}
    const dir=(T[T.length-1].match(/^(av|ar|h|b)\+/)||[])[0]||'';return {n:c.n,ch:T.join(','),k:der?a:undefined,clip:der?'mx_'+a:undefined,d:20,lourd:1,cd:2.5,fx:der&&FX686[der.fx]&&FX686[der.fx].chute?{chute:1}:undefined}})}}}}catch(e){console.warn('p686',e)}}
applique686();
// le coup final de l'atelier passe avant le modèle par caractère (p377)
{const f0=fin377;fin377=function(f){try{if(f&&f.fin686)return {titre:f.fin686.titre,loin:f.fin686.p.some(s=>s.levite),p:f.fin686.p.map(x=>Object.assign({},x))}}catch(e){}return f0.apply(this,arguments)}}
// le nom du coup final : celui de l'atelier, s'il y en a un
try{window.COUPF686={};for(const k in COMB686){const C=COMB686[k];if(C.fin&&C.fin.n)COUPF686[k]=C.fin.n}}catch(e){}
// pendant le coup final, le geste en cours porte aussi son arme (arme372 la montre le temps du geste)
{const p0=fin377pas;fin377pas=function(G,Wn,L,dt){const r=p0.apply(this,arguments);try{if(/^f686_/.test(Wn.act||'')){if(!Wn.mv372||Wn.mv372.f686!==Wn.act)Wn.mv372={k:Wn.act,clip:'mx_'+Wn.act,f686:Wn.act}}else if(Wn.mv372&&Wn.mv372.f686)Wn.mv372=null}catch(e){}return r}}
// « doit posséder un sabre au lieu du couteau » (Dimitile) : pendant un coup de sabre, le couteau de ceinture disparaît (c'est lui qu'il a
// tiré) et le sabre est dans la main droite. Les noms précédés de « - » sont des objets à cacher pendant le geste.
{const a0=arme372;arme372=function(D3,G){const r=a0.apply(this,arguments);try{[[G.A,D3.f&&D3.f.A],[G.B,D3.f&&D3.f.B]].forEach(([c,o])=>{if(!c||!o||!o.g)return;const L=(c.mv372&&c.act&&ARME372[c.mv372.clip])||[];const cache=L.filter(n=>n[0]==='-').map(n=>n.slice(1));const k=cache.join();if(o.cache686===k)return;
  o.g.scene.traverse(b=>{if(!b.isBone)return;if(cache.includes(b.name))b.scale.set(0,0,0);else if(o.cache686&&o.cache686.split(',').includes(b.name))b.scale.set(1,1,1)});o.cache686=k})}catch(e){}return r}}
