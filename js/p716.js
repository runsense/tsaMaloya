// ===== p716 (v711) : en duel, chaque coup reçu se voit =====
// « des coups qui ne sont pas interprétés par celui qui reçoit, il manque un synchronisme » (28/12). Mesuré sur un moringue joué :
// 18 coups reçus, 7 sans aucune réaction — celui qui encaissait continuait de marcher ou de frapper. Maintenant, dès que la vie d'un
// combattant baisse, sa réaction captée part aussitôt et prend le dessus un quart de seconde sur ce qu'il faisait.
(function vu716(){try{const D=window.DUEL_EN,G=D&&D.G,F3=D&&D.D3&&D.D3.f;if(G&&F3&&!G.fini){const now=performance.now();for(const k of ['A','B']){const f=D[k],v=F3[k];if(!f||!v||!v.mx)continue;const pv=f.pv;v.mx.ko711=pv<=0;
    if(v.pv716!=null&&pv<v.pv716-1.5&&pv>0){const A=v.mx._actions,re=/^mx[_:](stun|touche|Hit|Reaction|React)/i;let R=A.find(a=>re.test(a.getClip().name)&&a.isRunning()&&a.getEffectiveWeight()>.5&&a.time<.25);
     if(!R){R=A.find(a=>/^mx_touche$/.test(a.getClip().name))||A.find(a=>/^mx_stun$/.test(a.getClip().name))||A.find(a=>re.test(a.getClip().name));
      if(!R){const C=((v.g&&v.g.animations)||v.anim||[]).find(c=>c&&re.test(c.name||''));if(C)R=v.mx.clipAction(C)}
      if(R){R.stopFading();R.enabled=true;R.reset();R.setLoop(THREE.LoopOnce,1);R.clampWhenFinished=false;R.setEffectiveTimeScale(1.2);R.setEffectiveWeight(1);R.play();v.r716={R,t:now+320,L:A.filter(a=>a!==R&&a.isRunning())};v.r716.L.forEach(a=>a.setEffectiveWeight(.12))}}}
    v.pv716=pv;if(v.r716&&now>v.r716.t){const r=v.r716;v.r716=null;try{r.L.forEach(a=>a.setEffectiveWeight(1));r.R.fadeOut(.12)}catch(e){}}}}}catch(e){}requestAnimationFrame(vu716)})();
