// ===== p570 : l'Embuscade et Défendre le camp se jouent dans le jeu d'infiltration (p537), en 3D, avec ses règles =====
// Avant : deux petites batailles en 2D (placer des pions sur un schéma). Maintenant, deux missions du même moteur que l'espion et les
// commandos : mêmes touches, cônes de vue, buissons qui cachent, couteau de dos, fronde, un premier cri qui n'est pas la fin.
//  · L'embuscade : le détachement a fait halte sur le sentier, les fusils et la poudre sur le mulet. Les prendre (rester 2 s sur ✦)
//    sans être vus, puis redescendre par la ravine.
//  · Défendre le camp : le détachement monte. Au col, les gardiens ont préparé un tas de pierres que seul le rouleur sait lâcher
//    (rester sur ✦) ; passer derrière les éclaireurs, faire rouler les pierres, puis remonter au camp.
// Les marrons faisaient rouler des pierres sur les détachements depuis les crêtes ; les embuscades visaient d'abord les armes. ✅
try{Object.assign(CMD.M,{
 embuscade:{n:'L’embuscade',lieu:'Les Hauts, sentier du détachement',but:'vol',sur:'Le camp',
  t:'Le détachement a fait halte sur le sentier. Les fusils et la poudre sont sur le mulet. Approchez par les buissons, prenez-les (restez deux secondes sur ✦) sans donner l’alerte, puis redescendez par la ravine.',
  her:['guet','lame'],mod:{guet:'p1a_chasseur',lame:'jeune_pagne'},ennemi:null,
  map:['######################','#h.bbbb....bbbbbb....#','#h.bbbb.............b#','#..bb....######..bbbb#','#.......bb........bb.#','#..bbb..bb....bb.....#','#..bbb.......O.......#','#.......bbb.....bbb..#','#..bb...bbb..bb.bbb..#','#..bb.........bb.....#','#.........bb.........#','#.~~~.....bb....bbb..#','#X..~..........bbb...#','######################'],
  g:[[[20,9],[14,9],[9,6],[5,4]],[[12,5]],[[16,4],[20,4],[20,7],[15,7]],[[6,10],[12,10]]]},
 defcamp:{n:'Défendre le camp',lieu:'Les Hauts, le col sous le camp',but:'sabot',sur:'Le camp',
  t:'Le détachement monte par le sentier. Au col, les gardiens ont préparé un tas de pierres : seul le rouleur sait le lâcher. Passez derrière les éclaireurs, restez sur ✦ le temps de faire rouler les pierres, puis remontez au camp.',
  her:['sapeur','lame','guet'],mod:{sapeur:'jeune_pagne',lame:'femme_sagaie',guet:'p1a_chasseur'},ennemi:null,
  map:['######################','#bbbb.....XX.....bbbb#','#bbbb............bbbb#','#..bb....####....bb..#','#........#O.#........#','#..bbb.......bb...bb.#','#..bbb.......bb...bb.#','#........bb..........#','#.h..bb..bb....bbb...#','#.h..bb........bbb...#','#.h.......bb.........#','#..bbb....bb...bb....#','#..bbb.........bb....#','######################'],
  g:[[[8,12],[11,9],[11,6]],[[14,10],[14,7],[16,5]],[[6,4]],[[18,9],[18,3]]]}});
 Object.assign(NOMS441,{embuscade:{guet:['Le guetteur','fronde'],lame:['La lame du camp','lame']},defcamp:{sapeur:['Le rouleur de pierres','pierres'],lame:['La gardienne','lame'],guet:['Le guetteur','fronde']}});
 if(window.TR363)Object.assign(TR363,{'L’embuscade':'The ambush','Défendre le camp':'Defend the camp','Le rouleur de pierres':'The stone roller','La gardienne':'The guardian','La lame du camp':'The camp’s blade',
  'Le détachement a fait halte sur le sentier. Les fusils et la poudre sont sur le mulet. Approchez par les buissons, prenez-les (restez deux secondes sur ✦) sans donner l’alerte, puis redescendez par la ravine.':'The detachment has halted on the trail. The muskets and powder are on the mule. Creep up through the bushes, take them (stay two seconds on ✦) without raising the alarm, then slip back down the ravine.',
  'Le détachement monte par le sentier. Au col, les gardiens ont préparé un tas de pierres : seul le rouleur sait le lâcher. Passez derrière les éclaireurs, restez sur ✦ le temps de faire rouler les pierres, puis remontez au camp.':'The detachment is climbing the trail. At the pass, the guards have stacked stones that only the roller knows how to release. Slip behind the scouts, stay on ✦ while the stones roll, then climb back to the camp.'})}catch(e){console.warn('p570',e)}
// la bataille de la carte (embuscade tendue, camp attaqué) ouvre la mission ; le résultat suit le même chemin qu'avant (finBat)
{const o0=ouvrirBat;ouvrirBat=function(i,mode){if(typeof ouvrirCommando!=='function')return o0.apply(this,arguments);const k=mode==='camp'?'defcamp':'embuscade';
  ouvrirCommando(k,r=>{try{const win=!!(r&&r.ok);const pertes=win?0:(r&&r.alerte?2:1);S.bpg=0;
   if(S.bac){finPJ((win?'Victoire':'Défaite')+(pertes?' · '+pertes+' perte'+(pertes>1?'s':''):''));return}
   if(mode==='camp'){S.bats.shift();fx({gens:-pertes});combat(T[i],null,win)}else finEmb(win,pertes);
   if(S.gens<=0){fin('mort');return}sauve();peindre();rafraichir()}catch(e){console.warn('p570 fin',e)}})}}
// la défense du camp racontée (p106) : la même mission
{const b0=typeof btOuvrir==='function'?btOuvrir:null;if(b0)btOuvrir=function(k){if(k==='defCamp'&&typeof ouvrirCommando==='function'){ouvrirCommando('defcamp',r=>{try{if(r&&r.ok){S.traque=Math.max(0,(S.traque||0)-15);log('Les pierres roulent au col : le détachement redescend, deux hommes ne remontent pas.')}else{const p=(S.pp||[])[0];if(p&&typeof mourirP==='function')mourirP(p,'en défendant le camp');else fx({gens:-1});/* v666 : comme la bataille qu'il remplace, un camp perdu est pillé */S.vivres=Math.round((S.vivres||0)*.7);S.traque=Math.min(100,(S.traque||0)+6);log('Le détachement passe le col : le camp est pillé, les vivres baissent d’un tiers.')}if(typeof peindre==='function')peindre()}catch(e){}});return}return b0.apply(this,arguments)}}
// dans « Défendre le camp », la compétence du rouleur se nomme « pierres » (la mèche est celle du sapeur des commandos)
{const i0=infil537;infil537=function(src,k){const r=i0.apply(this,arguments);if(k==='defcamp'){let n=0;const t=setInterval(()=>{try{document.querySelectorAll('button,div,span,small').forEach(e=>{if(e.children.length===0&&/Mèche|mèche/.test(e.textContent))e.textContent=e.textContent.replace(/Mèche/g,'Pierres').replace(/la mèche/g,'les pierres').replace(/mèche/g,'pierres')})}catch(e){}if(++n>20)clearInterval(t)},300)}return r}}
