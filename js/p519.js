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
const ALIAS519={up:'p3',bal:'k1',ret:'k3'};
function kit519(c,m){try{const K=kitDe519(c);if(m==='m')return !!K.m;m=String(m||'').replace(/^(av|ar|b|h)\+/,'');m=ALIAS519[m]||m;const r=/^([pk])([123])$/.exec(m);if(!r)return true;return !!(K[r[1]]&&K[r[1]].includes(+r[2]))}catch(e){return true}}
// les enchaînements suivent l'art : on ne propose plus (ni à l'adversaire ni dans l'aide) une suite avec un coup qu'on n'a pas
const REPLI519={k:[{n:'Bourrante puis talon zirondelle',seq:['k1','k3']},{n:'Talon malgas, talon la roue',seq:['k2','k3']},{n:'Zizo, bourrante, la roue',seq:['k1','k2','k3']}],p:[{n:'Une-deux',seq:['p1','p2']},{n:'Direct puis crochet',seq:['p2','p3']}],pk:[{n:'Poing puis pied',seq:['p2','k2']}]};
function cAvec519(f){const D=window.DUEL_EN;return D&&D.A&&D.A.f===f?D.A:(D&&D.B&&D.B.f===f?D.B:{f})}
if(typeof cmbListe379==='function'){const c0=cmbListe379;cmbListe379=function(f){const L=c0.apply(this,arguments)||[];try{const c=cAvec519(f);const ok=L.filter(x=>x.seq.every(m=>kit519(c,m)));if(ok.length>=3)return ok;const K=kitDe519(c);const R=[];if(K.k&&K.k.length)R.push(...REPLI519.k);if(K.p&&K.p.length)R.push(...REPLI519.p);if(K.k&&K.p)R.push(...REPLI519.pk);const vu=new Set(ok.map(x=>x.seq.join()));return ok.concat(R.filter(x=>!vu.has(x.seq.join())&&x.seq.every(m=>kit519(c,m))))}catch(e){return L}}}
function chOk519(c,ch){return String(ch||'').split(',').every(t=>kit519(c,t.trim()))}
setInterval(()=>{try{const D=window.DUEL_EN;if(!D||!D.A||!D.B||D.G.ch519)return;D.G.ch519=1;[D.A,D.B].forEach(c=>{const f=c.f;if(!f)return;if(!f.chains0)f.chains0=f.chains||[];f.chains=f.chains0.filter(x=>chOk519(c,x.ch))});
 // la vision des enchaînements : ce que VOTRE art permet, toujours sous les yeux
 const L=cmbListe379(D.A.f),C=(D.A.f.chains||[]),NOMK={p1:'4',p2:'5',p3:'6',k1:'1',k2:'2',k3:'3',up:'↓6',bal:'↓3',ret:'←3'};
 const d=document.createElement('div');d.id='cmb519';d.style.cssText='position:fixed;right:10px;top:150px;z-index:100000;max-width:230px;background:#1b1712cc;border:1px solid #8a7450;border-radius:8px;padding:6px 9px;color:#f3e6c4;font:12px/1.4 system-ui;pointer-events:none';
 d.innerHTML='<b style="font:700 12px Georgia,serif;color:#ffe2a0">Vos enchaînements</b><br>'+L.map(x=>x.n+' : <b>'+x.seq.map(m=>typeof nomK528==='function'?nomK528(m):(NOMK[m]||m)).join(' → ')+'</b>').join('<br>')+(C.length?'<br>'+C.map(x=>'★ '+x.n+' : <b>'+String(x.ch).split(',').map(t=>{t=t.trim();const r=/^(av|ar)\+(.*)$/.exec(t);const nk=q=>typeof nomK528==='function'?nomK528(q):(NOMK[q]||q);return r?(r[1]==='av'?'en avançant, ':'en reculant, ')+nk(r[2]):nk(t)}).join(' → ')+'</b>').join('<br>'):'');
 document.querySelectorAll('#cmb519').forEach(x=>x.remove());document.body.appendChild(d);
 const fin=setInterval(()=>{if(!window.DUEL_EN||window.DUEL_EN.G!==D.G||D.G.fini||!document.getElementById('duQ')){d.remove();clearInterval(fin)}},500)}catch(e){}},400);
function force519(c){const K=kitDe519(c);return (K.p?K.p.length:0)+(K.k?K.k.length:0)+(K.m?3:0)}
// l'écran du duel : les coups qu'on n'a pas sont grisés, cadenas ; la victoire apprend une famille
setInterval(()=>{try{const D=window.DUEL_EN;if(!D||!D.G)return;const A=D.A,B=D.B;if(!A||!A.f)return;
 document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;let ok=true;if(/^[pk][123]$/.test(k))ok=kit519(A,k);else if(['s','u','v'].includes(k))ok=kit519(A,'m');b.style.opacity=ok?'':'.28';b.title=ok?'':'Pas dans l’art de ce combattant — une victoire peut l’apprendre';});
 if(D.G.fini&&!D.G.k519){D.G.k519=1;if(D.G.ok&&B&&B.f){const K=kitDe519(A),KB=KIT519[B.f.k]||{};const A2=appris519();const fam=[['p','les poings'],['k','les pieds'],['m','la mystique']].find(([f])=>KB[f]&&!(K[f]&&(f==='m'?K[f]:K[f].length===3))&&!A2[f]);
   if(fam){A2[fam[0]]=1;try{localStorage.setItem('kit519',JSON.stringify(A2))}catch(e){}setTimeout(()=>{try{const t=document.createElement('div');t.style.cssText='position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:99999;background:#1b1712f0;border:1px solid #e8be5a;border-radius:10px;padding:10px 16px;color:#ffe2a0;font:700 16px Georgia,serif;text-align:center';t.innerHTML='Vous avez appris '+fam[1]+' de '+B.f.n+'.<br><small style="font:13px system-ui;color:#f3e6c4">Vos enchaînements gagnent en force.</small>';document.body.appendChild(t);setTimeout(()=>t.remove(),3500)}catch(e){}},1200)}}}}catch(e){}},300);
try{Object.assign(window.TR363=window.TR363||{},{'Vos enchaînements gagnent en force.':'Your combos grow stronger.'})}catch(e){}
