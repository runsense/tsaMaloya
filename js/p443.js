
// ===== p443 : les batailles d'escouades, à la manière des grandes batailles tactiques (Total War) =====
// Ce qu'on garde de Total War, parce que c'est vrai aussi des combats de l'île : le moral avant le nombre, les flancs et le dos,
// la charge, la fatigue, la pente, les contre-armes, et un DÉPLOIEMENT avant le premier coup.
// Ce qu'on ne garde pas : les monstres et les « vents de magie ». Ici les mystiques restent des croyances (🗣), déjà en place.
// (1) Déploiement : la bataille s'ouvre en pause ; on place ses escouades dans sa bande, on choisit les formations, puis on lance.
// (2) Flanc et dos : frapper de côté fait plus de mal ; frapper dans le dos brise le moral (le carré n'a pas de dos).
// (3) Charge : une escouade de corps à corps qui arrive en courant frappe fort quelques secondes ; plus fort en descendant.
// (4) Contre-armes : les sagaies en ligne ou en carré arrêtent les chiens ; les chiens s'y brisent.
// (5) Fatigue : marcher, monter, combattre épuise ; une escouade épuisée marche et frappe moins. Le repos la remet.
//     Les marrons, chez eux dans la forêt des Hauts, s'y fatiguent moins (🎮 règle de jeu).
const TW443={};
function bande443(){if(!BT)return [0,BH];return BT.hautJ?[20,250]:[BH-250,BH-20]}
function rel443(b,a){const g=Math.atan2(a.y-b.y,a.x-b.x);let d=g-b.ang;d=Math.atan2(Math.sin(d),Math.cos(d));return Math.abs(d)}
function fx443(x,y,t,c){if(!BT)return;(BT.fx443=BT.fx443||[]).push({x,y,t,c:c||'#ffd27a',a:0})}
function fat443(s){const f=s.fat||0;return f>85?.62:f>60?.82:1}
// (1) déploiement
{const x0=btOuvrir;btOuvrir=function(){const r=x0.apply(this,arguments);try{if(BT&&!BT.dep443){BT.dep443=1;BT.dep=1;BT.pause=1;BT.S.forEach(s=>{s.fat=0});
 const b=document.createElement('div');b.id='dep443';b.style.cssText='position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);background:#1d1a16ee;border:1px solid #c9a45a;border-radius:10px;padding:8px 14px;color:#efe9da;font-size:13px;text-align:center;z-index:5;max-width:min(620px,92vw)';
 b.innerHTML='<b>Déploiement</b> · placez vos escouades dans la bande claire : clic sur une escouade, puis sur le terrain. Formations : L, C, K, D.<br><small>Une ligne devant, les tireurs derrière ou en hauteur, une escouade en réserve, et les coutelas ou les chiens sur un flanc pour prendre l’ennemi de côté.</small><br><button id="go443" style="margin-top:6px;background:#c9a45a;color:#1d1a16;border:0;border-radius:6px;padding:6px 16px;font-weight:700;cursor:pointer">⚔️ Lancer la bataille</button>';
 BT.el.appendChild(b);b.querySelector('#go443').onclick=()=>{BT.dep=0;BT.pause=0;b.remove();btMsg('La bataille commence.','#f0c46a')}}}catch(e){console.warn(e)}return r}}
{const x0=btDessin;btDessin=function(){const r=x0.apply(this,arguments);try{if(!BT)return r;
 if(BT.dep){BT.pause=1;const [y0,y1]=bande443();BT.S.forEach(s=>{if(!s.joueur||!s.ord)return;if(s.ord.k==='va'){s.x=clamp(s.ord.x,20,BW-20);s.y=clamp(s.ord.y,y0+10,y1-10);btSlots(s).forEach((q,j)=>{if(s.sold[j]){s.sold[j].x=q.x;s.sold[j].y=q.y}})}s.ord=null});
  const x=$('btc').getContext('2d');x.save();x.setTransform(BT.z,0,0,BT.z,BT.ox,BT.oy);x.fillStyle='rgba(240,210,120,.13)';x.fillRect(0,y0,BW,y1-y0);x.strokeStyle='rgba(240,210,120,.6)';x.setLineDash([8,6]);x.strokeRect(2,y0,BW-4,y1-y0);x.restore()}
 const x=$('btc').getContext('2d');x.save();x.setTransform(BT.z,0,0,BT.z,BT.ox,BT.oy);x.font='bold 13px sans-serif';x.textAlign='center';
 (BT.fx443||[]).forEach(f=>{f.a+=1/60;x.globalAlpha=Math.max(0,1-f.a/1.6);x.fillStyle=f.c;x.strokeStyle='#000';x.lineWidth=3;x.strokeText(f.t,f.x,f.y-24-f.a*18);x.fillText(f.t,f.x,f.y-24-f.a*18)});BT.fx443=(BT.fx443||[]).filter(f=>f.a<1.6);
 // fatigue : une petite barre sous chaque escouade du joueur
 x.globalAlpha=1;BT.S.forEach(s=>{if(!btVivant(s)||s.parti)return;const f=s.fat||0;if(f<25)return;const w=26;x.fillStyle='rgba(0,0,0,.6)';x.fillRect(s.x-w/2,s.y+btRayon(s)+6,w,3);x.fillStyle=f>85?'#e0644a':f>60?'#e0b04a':'#bfb59a';x.fillRect(s.x-w/2,s.y+btRayon(s)+6,w*f/100,3)});
 x.restore()}catch(e){}return r}}
// (2)(3)(4) flanc, dos, charge, contre-armes, pente
{const x0=btMelee;btMelee=function(a,b,dt){let m=fat443(a);try{
 const r=rel443(b,a),cote=b.form==='carre'?0:r>2.1?2:r>1.05?1:0;
 if(cote===1){m*=b.form==='disperse'?1.15:1.35;b.mor-=dt*1.5}
 if(cote===2){m*=1.7;b.mor-=dt*4.5;if(!b.dos443||b.dos443<BT.tps){b.dos443=BT.tps+6;b.mor-=12;fx443(b.x,b.y,'dans le dos !','#ff8a6a');btMsg('Pris à revers : '+b.nom.toLowerCase()+' vacille.',b.joueur?'#ff9a7a':'#9ad08a')}}
 else if(cote===1&&(!b.fl443||b.fl443<BT.tps)){b.fl443=BT.tps+6;fx443(b.x,b.y,'sur le flanc','#ffd27a')}
 // la charge : arriver en courant, au corps à corps
 if(a.eng443!==b.id){a.eng443=b.id;if(a.mv&&a.T.me>=.28&&!a.T.feu){a.chg443=BT.tps+2.5;b.mor-=6;fx443(a.x,a.y,a.y<b.y-20?'charge en descente !':'charge !','#ffe9a0')}}
 if(a.chg443>BT.tps)m*=a.y<b.y-20?1.9:1.6;
 // contre-armes
 if(a.T===BTY.sagaie&&b.T.chien&&(a.form==='ligne'||a.form==='carre'))m*=1.7;
 if(a.T.chien&&b.T===BTY.sagaie&&(b.form==='ligne'||b.form==='carre'))m*=.55;
 if(a.y<b.y-30)m*=1.1}catch(e){}return x0.call(this,a,b,dt*m)}}
// (5) fatigue et pente
{const x0=btMarche;btMarche=function(s,tx,ty,dt,mul){let k=fat443(s);try{if(ty<s.y-2)k*=.88}catch(e){}return x0.call(this,s,tx,ty,dt,(mul||1)*k)}}
{const x0=btPas;btPas=function(dt){const P=new Map();try{BT.S.forEach(s=>P.set(s.id,s.y))}catch(e){}const r=x0.apply(this,arguments);try{BT.S.forEach(s=>{if(!btVivant(s))return;const y0=P.get(s.id),dy=s.y-y0,bouge=Math.abs(dy)>.01||s.mv;
 let g=0;if(s.engage)g+=2.4;if(bouge){g+=s.form==='colonne'?1.1:1.6;if(dy<-.01)g+=1.4;if(btForet(s.x,s.y))g*=s.cote==='m'?.7:1.3}if(s.rout)g+=1;
 if(g>0)s.fat=Math.min(100,(s.fat||0)+g*dt);else s.fat=Math.max(0,(s.fat||0)-dt*(s.hold?4:3));
 if(s.fat>85&&!s.ep443){s.ep443=1;if(s.joueur)btMsg(s.nom+' : épuisés. Retirez-les un moment.','#e0b04a')}if(s.fat<60)s.ep443=0;
 if(s.fat>85&&!s.engage)s.mor=Math.min(s.mor,60)})}catch(e){}return r}}
// les cartes d'escouade : moral et fatigue en mots
{const x0=btUI;btUI=function(){const r=x0.apply(this,arguments);try{document.querySelectorAll('#btSq .btC').forEach(c=>{const s=BT.S[+c.dataset.s];if(!s||c.querySelector('.tw443'))return;const f=s.fat||0,m=s.mor;
 const e=document.createElement('div');e.className='tw443';e.style.cssText='font-size:11px;opacity:.85';e.textContent=(m<20?'⚑ débandade':m<35?'⚑ hésite':m>70?'⚑ ferme':'⚑ tient')+' · '+(f>85?'épuisés':f>60?'fatigués':f>30?'essoufflés':'frais');c.appendChild(e)})}catch(e){}return r}}
// l'aide : les règles en plus
{const x0=btAide;btAide=function(){const r=x0.apply(this,arguments);try{const bx=document.querySelector('#btAide .bx'),bt=bx&&bx.querySelector('button');if(bt){const d=document.createElement('div');d.style.cssText='margin:8px 0;font-size:13px;opacity:.9';
 d.innerHTML='<b>Comme dans les grandes batailles</b><br>• <b>Déploiement</b> : avant le premier coup, placez vos escouades dans votre bande.<br>• <b>Flanc et dos</b> : prendre l’ennemi de côté fait plus de mal ; dans le dos, il se débande vite. Le carré n’a pas de dos.<br>• <b>Charge</b> : coutelas, sagaies, chiens frappent fort en arrivant en courant, plus encore en descendant.<br>• <b>Sagaies contre chiens</b> : en ligne ou en carré, les sagaies arrêtent la meute.<br>• <b>Fatigue</b> (petite barre) : marcher, monter, se battre épuise. Une escouade au repos se remet.';bx.insertBefore(d,bt)}}catch(e){}return r}}
{const s=document.createElement('style');s.textContent='body:has(#bt) #mus438b,body:has(#bt) #radio222{display:none!important}';(document.head||document.documentElement).appendChild(s)}
