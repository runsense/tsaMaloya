// ===== p519 : chaque combattant a SON art. Trois familles de coups : les poings (1-2-3), les pieds (4-5-6), la mystique (les pouvoirs).
// La plupart n'en maîtrisent que deux, parfois en partie (des poings faibles, mais pas les pieds faibles…) ; seuls les grands boss ont
// les trois, complètes. Plus un art a de coups, plus ses enchaînements sont forts. Le joueur commence avec l'art de son combattant ;
// chaque victoire lui apprend une famille de l'adversaire qu'il n'avait pas — qui débloque tout peut enchaîner comme un boss. =====
const KIT519={
 // les marrons
 // ✅ Le moring de Bourbon (Sudel Fuma, portail de l'esclavage) : venu du moraingy malgache, c'est un art de PIEDS — bourrante,
 // talon zirondelle, talon malgas, coup de pied zizo, talon la roue — et de tête (« coup de tête cinq mètres ») ; les coups de poing
 // sont rares (un témoignage de 1839) puis interdits dans les derniers combats. Dimitile et Cimendef le pratiquent : les pieds d'abord.
 // Dimitile garde la mystique des anciens ; Cimendef, un poing faible. Simangalove, venue de l'Est : le moraingy malgache, surtout des poings.
 dimitile:{k:[1,2,3],m:1},cimendef:{k:[1,2,3],p:[1]},heva:{k:[1,2,3],m:1},simangalove:{p:[1,2,3],m:1},raharianne:{p:[1,2,3],k:[2,3]},tijean:{p:[1],k:[2,3],m:1},
 // la colonie : l'arme (poings) et ses « pouvoirs » (pistolet, chien, ordres)
 milicien:{p:[1,2,3],m:1},milicienFr:{p:[1,2,3],m:1},milicienEn:{p:[1,2,3],m:1},commandeur:{p:[1,2,3],m:1},colon:{p:[2,3],m:1},gouverneur:{p:[1,2,3],m:1},anglais:{p:[1,2,3],k:[3],m:1},
 // les arts de combat de l'océan Indien et d'ailleurs
 malgache:{p:[1,2,3],k:[1,2,3]},chinois:{p:[1,2,3],k:[1,2,3]},capoeira:{k:[1,2,3],m:1},malabar:{p:[1,2],k:[1,2,3],m:1},
 // les grands boss : les trois familles, complètes
 grandiab:{p:[1,2,3],k:[1,2,3],m:1},ombre:{p:[1,2,3],k:[1,2,3],m:1},mussard:{p:[1,2,3],k:[1,2,3],m:1},gardien:{p:[1,2,3],k:[1,2,3],m:1}};
function appris519(){try{return JSON.parse(localStorage.getItem('kit519')||'{}')}catch(e){return {}}}
function kitDe519(c){const k=(c&&c.f&&c.f.k)||'',K=KIT519[k]||{p:[1,2,3],k:[1,2,3],m:1};const D=window.DUEL_EN;if(D&&c===D.A){const A=appris519();return {p:A.p?[1,2,3]:K.p,k:A.k?[1,2,3]:K.k,m:A.m||K.m}}return K}
function kit519(c,m){try{const K=kitDe519(c);if(m==='m')return !!K.m;const r=/^([pk])([123])$/.exec(m||'');if(!r)return true;return !!(K[r[1]]&&K[r[1]].includes(+r[2]))}catch(e){return true}}
function force519(c){const K=kitDe519(c);return (K.p?K.p.length:0)+(K.k?K.k.length:0)+(K.m?3:0)}
// l'écran du duel : les coups qu'on n'a pas sont grisés, cadenas ; la victoire apprend une famille
setInterval(()=>{try{const D=window.DUEL_EN;if(!D||!D.G)return;const A=D.A,B=D.B;if(!A||!A.f)return;
 document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;let ok=true;if(/^[pk][123]$/.test(k))ok=kit519(A,k);else if(['s','u','v'].includes(k))ok=kit519(A,'m');b.style.opacity=ok?'':'.28';b.title=ok?'':'Pas dans l’art de ce combattant — une victoire peut l’apprendre';});
 if(D.G.fini&&!D.G.k519){D.G.k519=1;if(D.G.ok&&B&&B.f){const K=kitDe519(A),KB=KIT519[B.f.k]||{};const A2=appris519();const fam=[['p','les poings'],['k','les pieds'],['m','la mystique']].find(([f])=>KB[f]&&!(K[f]&&(f==='m'?K[f]:K[f].length===3))&&!A2[f]);
   if(fam){A2[fam[0]]=1;try{localStorage.setItem('kit519',JSON.stringify(A2))}catch(e){}setTimeout(()=>{try{const t=document.createElement('div');t.style.cssText='position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:99999;background:#1b1712f0;border:1px solid #e8be5a;border-radius:10px;padding:10px 16px;color:#ffe2a0;font:700 16px Georgia,serif;text-align:center';t.innerHTML='Vous avez appris '+fam[1]+' de '+B.f.n+'.<br><small style="font:13px system-ui;color:#f3e6c4">Vos enchaînements gagnent en force.</small>';document.body.appendChild(t);setTimeout(()=>t.remove(),3500)}catch(e){}},1200)}}}}catch(e){}},300);
try{Object.assign(window.TR363=window.TR363||{},{'Vos enchaînements gagnent en force.':'Your combos grow stronger.'})}catch(e){}
