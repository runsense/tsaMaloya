// ===== p682 : un enchaînement réussi dure moins d'une seconde, et son geste colle aux coups (13/12) =====
// Remarque de l'auteur : « toujours un décalage entre enchaînement et coup !! peut faire d'autres coups avant de finir
// l'enchaînement ? doivent durer 1 s à peine ».
// Cause : quand un enchaînement réussissait, p492 lançait son « moment » (arrêt sur image 90 ms, puis ralenti jusqu'à 0,85 s),
// mais p496 faisait rejouer au combattant le geste capté de tout l'enchaînement (série de poings, genoux et uppercut…) pendant
// 1,35 s — APRÈS que les coups avaient déjà porté ; et le joueur pouvait frapper de nouveau vers 0,85 s alors que ce geste
// continuait (ce geste passant avant les coups dans l'animation 3D, les nouveaux coups ne se voyaient pas).
// Désormais : le geste de l'enchaînement et la réaction de l'adversaire se terminent avec le moment (0,8 s en tout) ;
// l'arrêt sur image est plus court (60 ms) ; on ne peut pas frapper par-dessus pendant le moment, et la main revient
// exactement à sa fin ; un nouveau coup après le moment joue son propre geste.
const ENCH682={dur:800,arret:60};
{const m0=moment492;moment492=function(moi,fort){if(fort)return m0.apply(this,arguments);const D=window.DUEL_EN;if(!D||!D.G)return;const G=D.G;
  MO492.t=performance.now();MO492.fin=MO492.t+ENCH682.dur;MO492.dir=moi?1:-1;MO492.fort=0;
  // pendant le ralenti, le duel n'avance qu'une image sur trois : 0,25 s de temps du duel couvrent les 0,8 s du moment
  try{const a=moi?D.A:D.B;a.cd=.25;a.buf=null;a.fin682=MO492.fin}catch(e){}
  G.pause=true;setTimeout(()=>{let n=0;const id=setInterval(()=>{if(G.inter||G.fini){clearInterval(id);G.pause=false;return}if(performance.now()>MO492.fin){clearInterval(id);G.pause=false;return}G.pause=(n++%3)!==0},16)},ENCH682.arret)}}
{const f0=flash381;flash381=function(c,moi){const r=f0.apply(this,arguments);try{const D=window.DUEL_EN;if(!D)return r;const a=moi?D.A:D.B,b=moi?D.B:D.A,fin=(MO492&&MO492.fin>performance.now())?MO492.fin:performance.now()+ENCH682.dur,d=Math.max(.3,(fin-performance.now())/1000);
  if(a&&a.cmb496){a.cmb496.t=fin;a.cmb496.d=d;a.cmb496.nA682=a.nA||0}if(b&&b.rx496){b.rx496.t=fin;b.rx496.d=Math.min(d,b.rx496.d)}}catch(e){}return r}}
// un coup lancé après le moment coupe ce qui resterait du geste de l'enchaînement
setInterval(()=>{try{const D=window.DUEL_EN;if(!D)return;[D.A,D.B].forEach(c=>{if(!c||!c.cmb496)return;const C=c.cmb496;if(C.nA682!=null&&(c.nA||0)!==C.nA682&&performance.now()>=(c.fin682||0))C.t=0})}catch(e){}},30);
