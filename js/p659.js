// ===== p659 : les batailles d'uchronie (Libertalia et les autres) — icônes, chiffres qui bougent, manques visibles, manche gagnée mise en scène =====
// Remarques de l'auteur du 12/12 : « l'affichage manque d'icônes pour pièces, moral et personnages sur le terrain, d'indication quand le nombre
// évolue, ou de visibilité quand il en manque ; les commandes en bas sont comme une barre » ; « remplacer le simple message « Manche gagnée. »
// par une mise en scène » ; « dans l'esprit du mythe de Libertalia… et selon les épopées ».
// · En haut : quatre pastilles — ⚔ manche, ❤ moral (avec sa jauge), 🪙 pièces, ▦ gens sur le terrain. Quand un nombre change, la pastille
//   saute et le gain ou la perte monte en chiffre flottant (+5 vert, −2 rouge) ; quand les pièces ne suffisent plus pour la moins chère des
//   recrues, la pastille des pièces bat en rouge.
// · Les fiches de recrues : ❤ points de vie, ⚔ dégâts, ◎ portée, en chiffres gras.
// · Les commandes : « Combattre » aux épées croisées, qui bat doucement quand il y a du monde sur le terrain ; « Recruter » à la pièce d'or.
// · Manche gagnée : l'interface s'efface, la lumière dorée monte, secousse, braises, roulement de roulèr, puis le bandeau « Manche gagnée »
//   au centre ; trois secondes avant de rendre la main.
// · Selon l'épopée : Libertalia en parchemin de capitaine, sceau de cire rouge pour fermer ; les marrons en natte de vacoa ; la colonie en
//   papier d'administration au tampon bleu. 🗣 Libertalia : légende née d'un livre de 1724-1728, sans archive qui l'atteste.
(function(){const st=document.createElement('style');st.textContent=`
#btuI659{display:inline-flex;gap:8px;align-items:center;flex-wrap:wrap;margin-left:10px;vertical-align:middle}
#btuI659 .ch{position:relative;display:inline-flex;align-items:center;gap:5px;padding:3px 10px 3px 7px;border-radius:999px;background:rgba(20,16,10,.72);border:1px solid #8a7040;color:#f3e6c4;font:600 13px Georgia,serif;white-space:nowrap}
#btuI659 .ch i{font-style:normal;font-size:15px}#btuI659 .ch b{font:700 14px Georgia,serif}#btuI659 .mo{display:inline-block;width:46px;height:6px;border-radius:3px;background:#3a2020;overflow:hidden}#btuI659 .mo u{display:block;height:100%;background:linear-gradient(90deg,#c0402a,#e8b040,#6ac060);text-decoration:none}
#btuI659 .ch.pop{animation:pop659 .45s ease-out}@keyframes pop659{40%{transform:scale(1.28)}100%{transform:scale(1)}}
#btuI659 .ch.manque{animation:manque659 1s ease-in-out infinite;border-color:#d04a30}@keyframes manque659{50%{box-shadow:0 0 0 4px rgba(208,74,48,.55);background:rgba(90,20,14,.85)}}
#btuI659 .dl{position:absolute;left:50%;top:-4px;transform:translateX(-50%);font:700 15px Georgia,serif;pointer-events:none;animation:monte659 1.3s ease-out forwards;text-shadow:0 1px 3px #000}@keyframes monte659{to{transform:translate(-50%,-34px);opacity:0}}
#btu #btuC{position:relative}#btu #btuC::before{content:"⚔ ";}#btu #btuC.pret659{animation:pret659 1.4s ease-in-out infinite}@keyframes pret659{50%{box-shadow:0 0 0 6px rgba(244,197,66,.35),0 0 18px rgba(244,197,66,.6)}}
#btu .rec659::before{content:"🪙 "}
#btu .st659{display:inline-flex;gap:8px;margin-top:2px;font:12px system-ui}#btu .st659 b{font-weight:800}
#btu.th-lib #btuS .bx{background:radial-gradient(ellipse at 20% 15%,rgba(255,250,235,.6),transparent 55%),radial-gradient(ellipse at 85% 90%,rgba(140,100,50,.3),transparent 50%),linear-gradient(#efe0bf,#dcc59a)!important;color:#2a1a0a!important;border:3px solid #6a4a24!important;border-radius:6px 14px 8px 12px!important;box-shadow:0 0 0 6px rgba(80,50,20,.25),0 18px 50px rgba(0,0,0,.6)!important}
#btu.th-lib #btuS .bx h3{color:#4a1e0e!important;font-family:Georgia,serif!important;letter-spacing:.02em}#btu.th-lib #btuS .bx p{color:#3a2a14!important}
#btu.th-lib #btuS .x{background:radial-gradient(circle at 40% 35%,#d0503a,#8a1e14 70%)!important;border:2px solid #5a1008!important;color:#ffe8d8!important;box-shadow:0 2px 6px rgba(0,0,0,.5)!important}
#btu.th-lib #btuS .cd{background:#f7ecd2!important;color:#2a1a0a!important;border:2px solid #6a4a24!important;border-top:6px solid var(--r659,#3a6a9a)!important}#btu.th-lib #btuS .cd small{color:#5a4428!important}
#btu.th-lib #btuS .pied button{background:#6a4a24!important;color:#fff3dc!important;border:1px solid #3a2410!important;border-left:3px solid #b0301e!important}#btu.th-lib #btuS .pied button:disabled{opacity:.45}
#btu.th-m #btuS .bx{background:repeating-linear-gradient(45deg,rgba(120,90,40,.12) 0 6px,transparent 6px 12px),repeating-linear-gradient(-45deg,rgba(120,90,40,.12) 0 6px,transparent 6px 12px),#e6cf98!important;color:#2a1a0a!important;border:3px solid #7a5a2a!important}
#btu.th-m #btuS .bx h3,#btu.th-m #btuS .bx p{color:#2a1a0a!important}#btu.th-m #btuS .cd{background:#f3e4bc!important;color:#2a1a0a!important;border:2px solid #7a5a2a!important}#btu.th-m #btuS .cd small{color:#5a4428!important}
#btu.th-m #btuS .x{background:#7a5a2a!important;color:#fff3dc!important}#btu.th-m #btuS .pied button{background:#5a4a2a!important;color:#fff3dc!important}
#btu.th-c #btuS .bx{background:linear-gradient(#f6f1e4,#ebe2cc)!important;color:#1a2238!important;border:3px double #2a3a6a!important}#btu.th-c #btuS .bx h3,#btu.th-c #btuS .bx p{color:#1a2238!important}
#btu.th-c #btuS .cd{background:#fffdf6!important;color:#1a2238!important;border:1px solid #2a3a6a!important}#btu.th-c #btuS .cd small{color:#4a5270!important}#btu.th-c #btuS .x{background:#f6f1e4!important;border-color:#2a3a6a!important;color:#2a3a6a!important}
#btu.th-c #btuS .pied button{background:#2a3a6a!important;color:#f6f1e4!important}
#btu.th-lib .bh{background:linear-gradient(#3a2614,#24180c)!important;border-bottom:2px solid #8a6a34}#btu.th-lib #btuP{background:radial-gradient(ellipse at 20% 0%,rgba(255,250,235,.25),transparent 60%),linear-gradient(#e8d6b0,#d2b884)!important;color:#2a1a0a!important;border-top:3px solid #6a4a24}
#btu.th-lib #btuP *{color:inherit}#btu.th-lib #btuP button{background:#6a4a24!important;color:#fff3dc!important;border:1px solid #3a2410!important}#btu.th-lib #btuP #btuC,#btu.th-lib #btuP .rec659{background:#b0301e!important;color:#fff3dc!important}
#btu.th-m .bh{background:linear-gradient(#2a2414,#181408)!important;border-bottom:2px solid #6a5a2a}#btu.th-m #btuP{background:repeating-linear-gradient(45deg,rgba(120,90,40,.14) 0 6px,transparent 6px 12px),repeating-linear-gradient(-45deg,rgba(120,90,40,.14) 0 6px,transparent 6px 12px),#d8c08a!important;color:#2a1a0a!important;border-top:3px solid #7a5a2a}
#btu.th-m #btuP *{color:inherit}#btu.th-m #btuP button{background:#5a4a2a!important;color:#fff3dc!important}
#btu.th-c .bh{background:linear-gradient(#1a2238,#10162a)!important;border-bottom:2px solid #4a5a8a}#btu.th-c #btuP{background:linear-gradient(#f4efe2,#e6dcc4)!important;color:#1a2238!important;border-top:3px double #2a3a6a}
#btu.th-c #btuP *{color:inherit}#btu.th-c #btuP button{background:#2a3a6a!important;color:#f6f1e4!important}
#vic659{position:absolute;inset:0;z-index:30;pointer-events:none;overflow:hidden}#vic659 .lu{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 60%,rgba(255,200,110,.38),rgba(120,60,10,.25) 60%,transparent);opacity:0;transition:opacity .7s}#vic659.on .lu{opacity:1}
#vic659 .ban{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%) scale(.4);opacity:0;padding:14px 44px;background:linear-gradient(#3a2a14,#1e150a);border:2px solid #e2bd74;border-radius:6px;color:#f4d27a;font:700 32px Georgia,serif;letter-spacing:.1em;text-align:center;box-shadow:0 0 40px rgba(226,189,116,.5);transition:transform .6s cubic-bezier(.2,1.6,.4,1),opacity .4s}
#vic659.ban .ban{opacity:1;transform:translate(-50%,-50%) scale(1)}#vic659 .ban small{display:block;font:italic 15px Georgia,serif;letter-spacing:0;color:#e8dcc0;margin-top:4px}
#vic659 i{position:absolute;bottom:-10px;width:5px;height:5px;border-radius:50%;background:#ffcf6a;box-shadow:0 0 8px #ffb040;animation:mo659 2.6s linear forwards}@keyframes mo659{to{transform:translateY(-100vh) translateX(var(--d));opacity:0}}
#btu.sec659 canvas{animation:sec659 .32s linear}@keyframes sec659{20%{transform:translate(4px,-3px)}40%{transform:translate(-4px,2px)}60%{transform:translate(3px,3px)}80%{transform:translate(-2px,-2px)}}`;document.head.appendChild(st)})();
function hud659(el,G,maxP,sc,U){try{const I=el.querySelector('#btuI');if(!I)return;if(!el.dataset.th659){el.dataset.th659=1;el.classList.add(sc&&/Libertalia/.test(sc.n)?'th-lib':sc&&sc.camp==='c'?'th-c':'th-m')}
 let h=document.getElementById('btuI659');if(!h){I.textContent='';h=document.createElement('span');h.id='btuI659';I.appendChild(h);h.innerHTML=['ma','mo','or','te'].map(k=>'<span class="ch" data-k="'+k+'"></span>').join('')}
 const V={ma:Math.min(5,G.manche+1),mo:G.moral,or:G.or,te:G.plateau.length},P=G.p659||{},mp=maxP;
 const txt={ma:'<i>⚔</i>Manche <b>'+V.ma+'</b>/5',mo:'<i>❤</i>Moral <b>'+V.mo+'</b><span class="mo"><u style="width:'+Math.max(0,Math.min(100,V.mo*5))+'%"></u></span>',or:'<i>🪙</i><b>'+V.or+'</b> pièces',te:'<i>▦</i>Terrain <b>'+V.te+'</b>/'+mp};
 Object.keys(V).forEach(k=>{const c=h.querySelector('[data-k="'+k+'"]');if(!c)return;const keep=[...c.querySelectorAll('.dl')];c.innerHTML=txt[k];keep.forEach(d=>c.appendChild(d));
  if(P[k]!=null&&P[k]!==V[k]&&k!=='ma'){const d=V[k]-P[k],s=document.createElement('span');s.className='dl';s.textContent=(d>0?'+':'−')+Math.abs(d);s.style.color=d>0?'#8ae07a':'#ff7a5a';c.appendChild(s);setTimeout(()=>s.remove(),1300);c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}});
 const min=Math.min(...(G.shop||[]).filter(Boolean).map(k=>U&&U[k]?U[k].c:99));const oc=h.querySelector('[data-k="or"]');if(oc)oc.classList.toggle('manque',G.phase==='prep'&&isFinite(min)&&G.or<min);
 G.p659=V;const C=el.querySelector('#btuC');if(C)C.classList.toggle('pret659',G.phase==='prep'&&G.plateau.length>0);el.querySelectorAll('button').forEach(b=>{if(/Recruter/.test(b.textContent)&&!b.classList.contains('rec659'))b.classList.add('rec659')})}catch(e){}}
function stats659(u){return '<span class="st659">❤ <b>'+u.pv+'</b> ⚔ <b>'+u.at+'</b> ◎ <b>'+u.po+'</b></span>'}
function manche659(el,G,sc){try{if(!el||el.querySelector('#vic659'))return;try{if(typeof B367!=='undefined'&&B367.on)B367.cine={t0:performance.now()}}catch(e){}const v=document.createElement('div');v.id='vic659';v.innerHTML='<div class="lu"></div><div class="ban">MANCHE GAGNÉE<small>'+(sc?sc.n:'')+' · manche '+Math.min(5,G.manche)+'/5</small></div>';el.appendChild(v);
 el.classList.add('sec659');setTimeout(()=>el.classList.remove('sec659'),400);const hud=[...el.querySelectorAll('.bh,#btuP,#btuS')];hud.forEach(h=>{h.style.transition='opacity .4s';h.style.opacity=0;h.style.pointerEvents='none'});
 requestAnimationFrame(()=>v.classList.add('on'));try{if(typeof roulement658==='function')roulement658()}catch(e){}
 for(let i=0;i<50;i++)setTimeout(()=>{const p=document.createElement('i');p.style.left=(10+Math.random()*80)+'%';p.style.setProperty('--d',((Math.random()-.5)*140)+'px');p.style.animationDuration=(1.8+Math.random()*1.4)+'s';v.appendChild(p)},200+Math.random()*1800);
 setTimeout(()=>v.classList.add('ban'),700);setTimeout(()=>{hud.forEach(h=>{h.style.opacity='';h.style.pointerEvents=''});v.style.transition='opacity .6s';v.style.opacity=0;setTimeout(()=>v.remove(),700)},3000)}catch(e){}}
// ---------- v660 : sur le terrain, en préparation ----------
// · Au lieu de la phrase « L'ennemi viendra par le haut » : trois fanions d'alerte rouges plantés au bord du haut, qui claquent au vent,
//   et des chevrons qui descendent vers vos lignes.
// · Les cases où l'on peut poser quelqu'un : des cercles tracés dans le sable (pointillés), qui respirent doucement.
function alarme659(x,ox,oy,cs,COLS,ROWS,G){try{const t=performance.now()/1000;x.save();
 // les cercles de placement, sur vos rangs (les trois du bas)
 const pris={};(G.plateau||[]).forEach(u=>{pris[u.cx+','+u.cy]=1});
 for(let i=0;i<COLS;i++)for(let j=3;j<ROWS;j++){if(pris[i+','+j])continue;const X=ox+(i+.5)*cs,Y=oy+(j+.55)*cs,r=cs*(.3+.015*Math.sin(t*2+i+j));
  x.fillStyle='rgba(90,60,30,.12)';x.beginPath();x.ellipse(X,Y,r,r*.62,0,0,7);x.fill();x.setLineDash([4,4]);x.lineDashOffset=-t*6;x.strokeStyle='rgba(255,236,190,.55)';x.lineWidth=1.5;x.beginPath();x.ellipse(X,Y,r,r*.62,0,0,7);x.stroke();x.setLineDash([])}
 // trois fanions d'alerte au bord du haut
 [.18,.5,.82].forEach((f,k)=>{const X=ox+cs*COLS*f,Y=oy+cs*.15,h=cs*.9;x.strokeStyle='#3a2a1a';x.lineWidth=2.5;x.beginPath();x.moveTo(X,Y+h);x.lineTo(X,Y);x.stroke();
  x.fillStyle='#c8321e';x.beginPath();x.moveTo(X,Y);for(let q=0;q<=8;q++){const u=q/8;x.lineTo(X+u*cs*.62,Y+cs*.08*u+Math.sin(t*7+k+u*4)*cs*.05*u)}for(let q=8;q>=0;q--){const u=q/8;x.lineTo(X+u*cs*.62,Y+cs*.36-cs*.1*u+Math.sin(t*7+k+u*4)*cs*.05*u)}x.closePath();x.fill();
  x.strokeStyle='rgba(60,10,5,.6)';x.lineWidth=1;x.stroke();x.fillStyle='#e8d8b0';x.beginPath();x.arc(X,Y+h,cs*.05,0,7);x.fill();
  // les chevrons qui descendent
  for(let c=0;c<3;c++){const u=((t*.8+c/3)%1),cy=oy+cs*(1.2+u*1.3),a=(1-u)*.55;x.strokeStyle='rgba(220,60,40,'+a+')';x.lineWidth=3;x.beginPath();x.moveTo(X-cs*.16,cy-cs*.08);x.lineTo(X,cy+cs*.06);x.lineTo(X+cs*.16,cy-cs*.08);x.stroke()}});
 x.restore()}catch(e){}}
