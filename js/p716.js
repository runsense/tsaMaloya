// ===== p716 (v711) : en duel, chaque coup reçu se voit =====
// « des coups qui ne sont pas interprétés par celui qui reçoit, il manque un synchronisme » (28/12). Mesuré sur un moringue joué :
// 18 coups reçus, 7 sans aucune réaction — celui qui encaissait continuait de marcher ou de frapper. Maintenant, dès que la vie d'un
// combattant baisse, sa réaction captée part aussitôt et prend le dessus un quart de seconde sur ce qu'il faisait.
// v715 — correction d'une faute de la v711 : pour faire passer la réaction devant, je baissais le poids des autres gestes puis je le
// remettais à 1 un tiers de seconde plus tard. Remettre un poids à 1 RALLUME un geste que le jeu avait éteint entre-temps (la garde,
// la marche) : il se mêlait ensuite à tout, moitié-moitié — le vaincu restait « assis en l'air » au lieu de tomber, et les coups
// enchaînés vite semblaient se bloquer. La réaction se pose maintenant PAR-DESSUS, sans toucher aux autres gestes, et jamais sur un
// combattant qui est lui-même en train de frapper, ni une fois le combat fini.
(function vu716(){try{const D=window.DUEL_EN,G=D&&D.G,F3=D&&D.D3&&D.D3.f;if(G&&F3){const now=performance.now();for(const k of ['A','B']){const f=D[k],v=F3[k];if(!f||!v||!v.mx)continue;const pv=f.pv;
    if(v.r716&&(now>v.r716.t||G.fini||pv<=0)){const r=v.r716;v.r716=null;try{r.R.fadeOut(G.fini||pv<=0?.05:.12)}catch(e){}}
    if(!G.fini&&v.pv716!=null&&pv<v.pv716-1.5&&pv>0&&!f.act&&!v.r716){const A=v.mx._actions,re=/^mx[_:](stun|touche|Hit|Reaction|React)/i;const deja=A.find(a=>re.test(a.getClip().name)&&a.isRunning()&&a.getEffectiveWeight()>.5&&a.time<.25);
     if(!deja){let R=A.find(a=>/^mx_touche$/.test(a.getClip().name))||A.find(a=>/^mx_stun$/.test(a.getClip().name))||A.find(a=>re.test(a.getClip().name));
      if(!R){const C=(v.clips||(v.g&&v.g.animations)||[]).find(c=>c&&re.test(c.name||''));if(C)R=v.mx.clipAction(C)}
      if(R&&!(R.isRunning()&&R.getEffectiveWeight()>.5)){R.stopFading();R.enabled=true;R.reset();R.setLoop(THREE.LoopOnce,1);R.clampWhenFinished=false;R.setEffectiveTimeScale(1.2);R.setEffectiveWeight(2.2);R.play();v.r716={R,t:now+300};window.RX716=(window.RX716||0)+1}}}
    v.pv716=pv}}}catch(e){}requestAnimationFrame(vu716)})();
// ===== double clic (28/12 : « l'accueil bloqué, c'est un double clic du retour depuis le combat ») =====
// Le premier clic ferme l'écran ; le second tombait sur ce qui se trouvait dessous, au même endroit, et lançait autre chose en plein
// retour. Un second clic arrivé moins de 0,45 s après un premier dont le bouton a disparu est maintenant ignoré.
(function(){let t0=0,c0=null;const vu=e=>{try{return !!(e&&e.isConnected&&e.getClientRects().length)}catch(x){return false}};
 addEventListener('click',e=>{const n=performance.now();if(e.isTrusted!==false&&c0&&n-t0<450&&!vu(c0)){e.stopImmediatePropagation();e.preventDefault();window.DBL716=(window.DBL716||0)+1;return}t0=n;c0=e.target&&e.target.closest?e.target.closest('button,.bt,[onclick],a')||e.target:e.target},true);
 addEventListener('dblclick',e=>{if(c0&&!vu(c0)){e.stopImmediatePropagation();e.preventDefault()}},true)})();
