// ===== p579 : dans les chapitres d'épopée à pied (le roi élu, Misson, la gardienne, La Bourdonnais…), on sait d'emblée quoi faire =====
// · Le récit d'archive était seul à l'écran : il dit maintenant, en dernier et en gras, ce qu'il faut faire.
// · La petite carte s'ouvrait sur toute l'île, le chemin tenant en un trait : elle s'ouvre zoomée sur le chemin (molette ou +/− pour
//   s'éloigner). Vaut pour toutes les incarnations.
// · Les tâches du jour du camp (« puiser l'eau à la ravine », p405) se mêlaient à l'objectif du chapitre : elles se taisent pendant une
//   marche d'épopée et pendant le guet de 1709, où l'on a une seule chose à faire.
{const m0=marcher327;marcher327=function(k,ci,C,P,suite){const r=m0.apply(this,arguments);try{const I=INC;if(I&&I.C&&P&&P.o){I.C.mis577=1;
   const intro=I.el&&[...I.el.querySelectorAll('p,div')].find(x=>x.children.length<3&&/Personnage de fiction|Après|Une anse|Le/.test(x.textContent)&&x.textContent.length>60);
   const ajout='<br><br><b>Ce qu’il faut faire :</b> '+P.o.charAt(0).toLowerCase()+P.o.slice(1)+'. Suivez le sentier : la flèche en haut indique la direction, et la petite carte montre le chemin en jaune.';
   if(intro&&!intro.dataset.o579){intro.dataset.o579=1;intro.innerHTML+=ajout}else I.C.intro+=' — Ce qu’il faut faire : '+P.o+'.'}}catch(e){}return r}}
// le récit d'entrée : si le texte est déjà écrit avant notre passage, on le complète au moment où la fenêtre s'affiche
{const n0=incNarre287;incNarre287=function(t,b,v,ok){try{const I=INC;if(I&&I.C&&I.C.mis577&&I.C.obj&&b===I.C.intro&&!/Ce qu’il faut faire/.test(b))b=b+'<br><br><b>Ce qu’il faut faire :</b> '+I.C.obj.charAt(0).toLowerCase()+I.C.obj.slice(1)+'. Suivez le sentier : la flèche en haut indique la direction, et la petite carte montre le chemin en jaune.'}catch(e){}return n0.call(this,t,b,v,ok)}}
// la petite carte s'ouvre sur le chemin
{const c0=incCarteMaj287;incCarteMaj287=function(){try{const I=INC,m=I&&I.minimap;if(m&&!I.zi579&&I.RP&&I.RP.length>1){I.zi579=1;let ax=1e9,bx=-1e9,az=1e9,bz=-1e9;I.RP.forEach(p=>{ax=Math.min(ax,p[0]);bx=Math.max(bx,p[0]);az=Math.min(az,p[1]);bz=Math.max(bz,p[1])});
   const W=m.g.canvas.width,H=m.g.canvas.height,ext=Math.max(bx-ax,bz-az)*m.k;if(ext>0)I.zoom342=Math.max(1,Math.min(8,Math.min(W,H)*.6/ext))}}catch(e){}return c0.apply(this,arguments)}}
// une seule chose à faire : pas de tâches du jour pendant une marche d'épopée ou le guet
{const c0=courante405;courante405=function(I){if(I&&I.C&&(I.C.mis577||I.C.guet573))return [null,-1,0];return c0.apply(this,arguments)}}
{const b0=bande405;bande405=function(I){const r=b0.apply(this,arguments);try{if(I&&I.C&&(I.C.mis577||I.C.guet573)){const d=$('band405');if(d)d.style.display='none'}}catch(e){}return r}}
