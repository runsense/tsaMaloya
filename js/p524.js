// ===== p524 : vivre avec une bande. Dans le panneau des bandes (⛺), côté marron, chaque bande connue propose ses petits jeux,
// selon sa façon de vivre : descendre sur une habitation (bataille), tenir le camp quand le détachement monte (bataille),
// redescendre chercher les siens (commando). ✅ Les « descentes » sur les habitations pour prendre vivres, outils et sel, et les
// détachements de chasseurs qui montent aux camps, sont dans les archives (registres de Mussard et des chasseurs, déclarations de
// marronnage). ✅ Des marrons sont revenus aux habitations pour emmener une femme, un enfant, un frère. ❓ Aucune archive ne
// raconte l'attaque d'une ville par une bande : la grande marche vers un bourg, c'est la révolte de Saint-Leu (1811), une révolte
// d'esclaves, jouable dans les épopées. 🎮 La bande, ses effectifs et la carte des missions sont du jeu. =====
try{if(typeof CMD!=='undefined'&&CMD.M&&!CMD.M.retour524)CMD.M.retour524={n:'Chercher les siens',sur:'Les bandes marronnes',lieu:'Une habitation des Bas, la nuit',but:'free',
 t:'Il est redescendu des Hauts pour emmener les siens : sa femme et ses enfants sont restés dans la case du fond. Le commandeur fait sa ronde. Entrez dans la case sans être vus, puis remontez par le sentier en bas à gauche.',her:['guet','lame'],
 map:['######################','#h..bb.......bb......#','#h..bb...........c...#','#.......#####....c...#','#..bb...#.O.#........#','#.......#...#...bb...#','#.......##=##........#','#bb..................#','#bb.....cc.....####..#','#.......cc.....#..#..#','#..bb..........=..#..#','#..bb..........####..#','#X.........bb........#','######################'],
 g:[[[13,6],[19,6],[19,7],[13,7]],[[6,7],[12,7]],[[19,1],[19,4]]]}}catch(e){console.warn('p524 cmd',e)}
const MIS524={
 descente:b=>({base:'descente',e:'⚔',n:'La descente',d:'Une nuit, la bande descend sur une habitation des Bas : vivres, outils, sel.',
  t:'La nuit, '+b.n+' descend sur une habitation des Bas pour prendre au grenier du maïs, des outils et du sel. Tenez le grenier quelques instants, puis remontez.'}),
 defCamp:b=>({base:'defCamp',e:'🛡',n:'Le détachement monte',d:b.ty==='caverne'?'Un chien a trouvé l’entrée de l’abri.':'Les chasseurs ont trouvé le sentier du camp.',
  t:(b.ty==='caverne'?'Un chien des chasseurs a trouvé l’entrée de l’abri de '+b.n+'. ':'Un détachement a trouvé le sentier de '+b.n+'. ')+'Il monte avec ses fusils et ses chiens. Tenez le camp.'}),
 retour:b=>({cmd:'retour524',e:'🗡',n:'Chercher les siens',d:'Redescendre à l’habitation pour emmener une famille.'})};
function mis524(b){const ty=b.ty;return ty==='cirque'?['descente','defCamp','retour']:ty==='caverne'?['defCamp','descente','retour']:ty==='guet'?['retour','descente','defCamp']:['retour','descente']}
function jouer524(b,k){const M=MIS524[k](b);document.getElementById('ban511')&&document.getElementById('ban511').remove();
 const fin=ok=>{try{S.ban511=S.ban511||{};if(ok){S.ban511[b.id]=Math.min(3,(S.ban511[b.id]||0)+1);if(k==='retour')b.taille=(b.taille||0)+3;journal(M.e+' '+b.n+' : '+(k==='retour'?'la famille est montée avec eux. Trois de plus au camp.':k==='defCamp'?'le camp a tenu ; le détachement est redescendu.':'la descente a réussi ; on partage le grenier.'))}
  else{if(k==='defCamp'){b.taille=Math.max(0,Math.floor((b.taille||0)*.6));if(b.taille<3)b.detruit=1}journal(M.e+' '+b.n+' : '+(k==='retour'?'l’alerte est donnée ; il remonte seul.':k==='defCamp'?'le camp est pris ; les survivants montent plus loin.':'les chiens ont aboyé ; la bande remonte les mains vides.'))}
  if(typeof peindre==='function')peindre()}catch(e){console.warn('p524 fin',e)}};
 if(M.cmd){try{ouvrirCommando(M.cmd,r=>fin(!!(r&&r.ok)))}catch(e){console.warn(e)}return}
 const key='b524_'+M.base;BSCEN[key]=Object.assign({},BSCEN[M.base],{n:M.n+' — '+b.n,t:M.t,b524:{b,k,base:M.base,fin}});try{btOuvrir(key)}catch(e){console.warn(e)}}
{const bf=btFin;btFin=function(gagne){const X=BT&&BT.sc&&BT.sc.b524;if(X&&!BT.fin){BT.k=X.base;const r=bf.apply(this,arguments);X.fin(!!gagne);return r}return bf.apply(this,arguments)}}
{const pn=panneau511;panneau511=function(){const r=pn.apply(this,arguments);try{const p=document.getElementById('ban511');if(!p||S.voieC)return r;const L=bandes511();
  p.querySelectorAll('[data-b]').forEach(bt=>{const b=L.find(x=>x.id===bt.dataset.b);if(!b)return;const v=document.createElement('button');v.className='bt';v.textContent='Vivre avec';v.title='Jouer avec cette bande';v.style.marginLeft='4px';bt.after(v);
   v.onclick=()=>{const old=document.getElementById('viv524');if(old)old.remove();const d=document.createElement('div');d.id='viv524';d.style.cssText='margin:4px 0 8px 32px;padding:6px 10px;border-left:2px solid #c8a050;background:#ffffff0a';
    d.innerHTML='<small style="opacity:.75">'+b.n+' — '+TYPES511[b.ty].n+'</small>'+mis524(b).map(k=>{const M=MIS524[k](b);return '<div style="display:flex;gap:8px;align-items:center;margin-top:4px"><span style="font-size:18px">'+M.e+'</span><div style="flex:1"><b>'+M.n+'</b> <small style="opacity:.75">'+M.d+'</small></div><button class="bt sec" data-m524="'+k+'">Jouer</button></div>'}).join('')+'<p style="font-size:11px;opacity:.6;margin:6px 0 0">✅ Descentes, détachements et retours chercher les siens sont dans les archives. 🎮 Les missions sont du jeu.</p>';
    bt.closest('div[style*="border-top"]').after(d);d.querySelectorAll('[data-m524]').forEach(m=>m.onclick=()=>jouer524(b,m.dataset.m524))}})}catch(e){console.warn('p524',e)}return r}}
try{Object.assign(window.TR363=window.TR363||{},{'Chercher les siens':'Bringing their own','La descente':'The raid','Le détachement monte':'The detachment climbs','Vivre avec':'Live with'})}catch(e){}
try{const b=document.getElementById('ban511b');if(b)b.onclick=()=>panneau511()}catch(e){}
// l'aide des batailles passe devant le bandeau de déploiement (ils se chevauchaient)
try{const s=document.createElement('style');s.textContent='#btAide{z-index:20!important}';document.head.appendChild(s)}catch(e){}
