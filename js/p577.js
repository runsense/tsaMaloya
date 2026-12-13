// ===== p577 : les utopies marronnes restent des incarnations — pas de commando d'entrée =====
// Dans les utopies du côté marron (Misson, le roi élu, la gardienne), un chapitre sans marche qui s'ouvrait sur un petit jeu de
// commando (le négrier pris, le sanctuaire des siddhar) commence maintenant par l'histoire racontée ; le commando reste là, en second,
// pour qui le demande (« Jouer ce moment en commando »). Les batailles et les échecs gardent leur choix habituel.
{const ej=epcJouer291;epcJouer291=function(k,ci){const r=ej.apply(this,arguments);try{ci=ci||0;const E=EPC291[k],C=E&&E.ch[ci],D=typeof PAS327!=='undefined'&&PAS327[k];
  if(!E||!C||!E.fic||E.voie!=='m'||!C.jeu||!['cmd','abo','esp','bt','nav','dd'].includes(C.jeu[0]))return r;
  const g=$('epcG'),L=$('epcL327');if(!g||!L)return r;const jouer=g.onclick;L.click();
  const d=$('epc291'),bl=d&&d.querySelector('.bloc');if(!bl||!jouer)return r;const b=document.createElement('button');b.className='bt sec';b.id='epcG';b.textContent='Jouer ce moment '+({cmd:'en commando',abo:'à l’abordage',esp:'en espion',bt:'en bataille d’escouades',nav:'en combat naval',dd:'aux cartes'})[C.jeu[0]];
  const S0=$('epcS');(S0?S0.parentNode:bl).appendChild(document.createTextNode(' '));(S0?S0.parentNode:bl).appendChild(b);
  // le texte complet (le récit, puis ce que l'histoire a retenu) et le commando à la demande
  const p=bl.querySelector('p');if(p&&C.b&&!p.dataset.b577){p.dataset.b577=1;p.insertAdjacentHTML('beforebegin','<p style="font-size:16px">'+C.b+'</p>')}
  b.onclick=()=>{try{bl.innerHTML='<small style="opacity:.7">'+E.n+'</small><h2>'+C.t+'</h2><p>…</p><button id="epcG" style="display:none"></button>';const g2=$('epcG');g2.onclick=jouer;g2.click()}catch(e){console.warn('p577',e)}}}catch(e){console.warn('p577',e)}return r}}
