// ===== p513 : les incarnations se jouent mieux.
//  (1) on sait où aller : une colonne de lumière marque le prochain but sur le sentier, et une boussole en haut de l'écran indique
//      la direction et la distance (« Le piton · 140 m ↗ ») ;
//  (2) on n'est plus jamais coincé : immobile 3 s en voulant avancer (rivière, rocher, fourré), ou trop loin du sentier, le personnage
//      retrouve le sentier un peu en arrière, sans perdre sa progression ;
//  (3) dans les épopées (l'élection, les grandes figures), l'objectif de l'histoire passe avant les corvées du jour : la carte des
//      tâches se range, l'objectif reste. Les vies de personnages (la mère, Madame Desbassayns…) gardent leurs tâches.
//  (4) l'aide des touches se replie au bout de 12 s (H la rouvre). =====
const J513={};
function hud513(I){let d=document.getElementById('obj513');if(!d){d=document.createElement('div');d.id='obj513';d.style.cssText='position:absolute;left:50%;top:10px;transform:translateX(-50%);z-index:6;pointer-events:none;background:#1a1410cc;border:1px solid #c9a24a;border-radius:20px;padding:4px 14px;color:#f3e6c4;font:600 13px system-ui;display:flex;gap:8px;align-items:center;white-space:nowrap';(I.el||document.body).appendChild(d)}return d}
function balise513(I){if(I.bal513)return I.bal513;const g=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(.35,.6,40,12,1,true),new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide}));c.position.y=20;g.add(c);
 const r=new THREE.Mesh(new THREE.RingGeometry(1.2,1.6,32),new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:.6,depthWrite:false,side:THREE.DoubleSide}));r.rotation.x=-Math.PI/2;r.position.y=.15;g.add(r);g.renderOrder=5;I.S3.add(g);return I.bal513=g}
setInterval(()=>{try{const I=typeof INC!=='undefined'&&INC;if(!I||!I.P||!I.h||I.fini||I.duel){const d=document.getElementById('obj513');if(d)d.style.display='none';return}
 const h=I.h,N=I.N,epo=I.E&&I.E.fin&&I.E.fin.f==='epo'||/^election/.test(I.k||'');
 // (1) le but : quarante pas plus loin sur le sentier, ou la fin
 const [bi,dd]=I.proche(h.x,h.z);const j=Math.min(N-1,Math.max(bi,Math.floor((I.cp||0)*(N-1)))+40),p=I.P[j],b=balise513(I);b.position.set(p[0],I.hAt(p[0],p[1]),p[1]);b.children[0].material.opacity=.16+.1*Math.sin(performance.now()/400);
 const dx=p[0]-h.x,dz=p[1]-h.z,dist=Math.hypot(dx,dz);let rel=Math.atan2(dx,dz)-(I.yaw||0)-Math.PI;rel=Math.atan2(Math.sin(rel),Math.cos(rel));
 const fl=['↑','↗','→','↘','↓','↙','←','↖'][((Math.round(-rel/(Math.PI/4))%8)+8)%8];const d=hud513(I);d.style.display='flex';
 const but=j>=N-1?(I.C&&I.C.obj?String(I.C.obj).replace(/<[^>]+>/g,'').slice(0,60):'le but'):'le sentier';d.innerHTML='<span style="font-size:17px">'+fl+'</span><span>'+but+' · '+Math.round(dist*(I.sc?1:1))+' m</span><span style="opacity:.7">· '+Math.round((I.cp||0)*100)+' %</span>';
 // (2) jamais coincé
 const K=I.keys||{},pousse=K.z||K.w||K.q||K.d||K.s||K.a||K.ArrowUp||K.ArrowDown;const pos=h.x+','+h.z;
 if(pousse){if(J513.pos!==pos){J513.pos=pos;J513.t=performance.now()}else if(performance.now()-J513.t>3000){J513.t=performance.now();retour513(I,bi)}}else{J513.pos=pos;J513.t=performance.now()}
 if(dd>45&&!I.libre316){retour513(I,bi)}
 // (3) dans les épopées, l'objectif avant les corvées
 const band=document.getElementById('band405');if(band)band.style.display=epo?'none':'';
 // (4) l'aide des touches se replie
 if(!I.t513)I.t513=performance.now();if(performance.now()-I.t513>12000&&!I.aide513){I.aide513=1;[...(I.el||document).querySelectorAll('div')].filter(e=>/ZQSD : marcher/.test(e.textContent)&&e.children.length<3&&e.textContent.length<400).forEach(e=>{e.dataset.a513=e.innerHTML;e.innerHTML='<span style="opacity:.75">H : les touches</span>'})}
}catch(e){}},250);
function retour513(I,bi){try{const i=Math.max(0,bi-3),p=I.P[i];I.h.x=p[0];I.h.z=p[1];I.trace=[];I.saut=1;if(typeof incMsg287==='function')incMsg287('Vous retrouvez le sentier.')}catch(e){}}
addEventListener('keydown',e=>{try{if((e.key==='h'||e.key==='H')&&typeof INC!=='undefined'&&INC&&(INC.aide513||(INC.el||document).querySelector('[data-h655]'))){[...(INC.el||document).querySelectorAll('[data-a513]')].forEach(x=>{const t=x.innerHTML;x.innerHTML=x.dataset.a513;x.dataset.a513=t})}}catch(_){}});

// v655 : l'aide des touches s'ouvre aussi d'un clic (dans le bandeau du bas)
addEventListener('click',e=>{try{const t=e.target.closest&&e.target.closest('[data-h655]');if(!t)return;const h=t.innerHTML;t.innerHTML=t.dataset.a513;t.dataset.a513=h}catch(_){}});
