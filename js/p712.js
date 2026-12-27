// ===== p712 (v705) : la nuit se voit en incarnation ; le guet de 1709 dans son vrai décor ; le vaincu encaisse le coup final =====
// 1) « la nuit d'avant l'élection », 21 h 43 à l'horloge… et un plein jour à l'écran : la lumière des incarnations ne suivait pas
//    l'heure. Maintenant le ciel, la brume et les lumières suivent l'horloge (p405) : nuit bleue de 19 h 40 à 4 h 10, aube et
//    crépuscule en fondu. La nuit reste lisible (clair de lune) : on doit pouvoir jouer.
function nuit712(h){if(h==null)return 0;if(h>=19.65||h<4.2)return 1;if(h<5.4)return 1-(h-4.2)/1.2;if(h>18.3)return (h-18.3)/1.35;return 0}
try{const b0=incBoucle287;const NF=new THREE.Color(0x0e1626),NH=new THREE.Color(0x0a1020),NB=new THREE.Color(0x18243a);
 incBoucle287=function(){try{const I=typeof INC!=='undefined'?INC:null;if(I&&I.S3&&I.S3.fog&&I.hr405!=null&&!I.fini){const n=nuit712(I.hr405)*.66;let N=I.n712;
   if(!N){N=I.n712={L:[],f:I.S3.fog.color.clone(),v:-1};I.S3.traverse(o=>{if(o.isLight)N.L.push([o,o.intensity,o.color.clone()])})}
   const P=I.pl301;if(P&&P.fog0){if(!N.pf){N.pf=P.fog0.clone()}P.fog0.copy(N.pf).lerp(NF,n)}else if(Math.abs(n-N.v)>.004){I.S3.fog.color.copy(N.f).lerp(NF,n);try{I.R.setClearColor(I.S3.fog.color)}catch(e){}}
   if(P&&P.cielH0){if(!N.ch){N.ch=P.cielH0.clone();N.cb=P.cielB0.clone()}P.cielH0.copy(N.ch).lerp(NH,n);P.cielB0.copy(N.cb).lerp(NB,n)}
   else if(I.ciel&&I.ciel.material&&I.ciel.material.uniforms&&I.ciel.material.uniforms.h){const u=I.ciel.material.uniforms;if(!N.ch){N.ch=u.h.value.clone();N.cb=u.b.value.clone()}u.h.value.copy(N.ch).lerp(NH,n);u.b.value.copy(N.cb).lerp(NB,n)}
   if(Math.abs(n-N.v)>.004){N.v=n;N.L.forEach(([o,i0,c0])=>{o.intensity=i0*(1-.62*n);o.color.copy(c0).lerp(new THREE.Color(0x8fa8d8),n*.6)})}}}catch(e){}
  return b0.apply(this,arguments)}}catch(e){console.warn('p712 nuit',e)}
// 2) le poste de guet de Mafate : dans la forêt des Hauts, pas au départ d'une habitation des Bas (il y avait une case créole au bord du sentier)
try{const C=INC287.guet1709&&INC287.guet1709.ch[0];if(C){C.b0=2;C.b1=3}}catch(e){}
// 3) le coup final : à chaque coup porté, le vaincu encaisse (sa réaction captée prend le pas sur le vacillement), puis il retombe
//    dans son vacillement jusqu'au coup suivant ; c'est le dernier qui l'abat (p698).
(function coup712(){try{const D=window.DUEL_EN,G=D&&D.G;if(G&&G.fini&&G.ph==='coup'&&G.L&&D.D3&&D.D3.f){const k=G.L===D.A?'A':'B',v=D.D3.f[k],mx=v&&v.mx,now=performance.now();
   if(mx&&mx._actions){const V=mx._actions.find(a=>a.getClip().name==='mx_vac');
    if(G.s712===undefined){G.s712=-1;G.t712=now+170}
    if(!G.abat698&&((G.si!==G.s712&&G.s712!==-1)||(G.s712===-1&&now>G.t712))){G.s712=G.si;const R=mx._actions.find(a=>a.getClip().name==='mx_touche')||mx._actions.find(a=>a.getClip().name==='mx_stun');
     if(R){R.reset();R.setLoop(THREE.LoopOnce,1);R.clampWhenFinished=false;R.setEffectiveTimeScale(1.25);R.setEffectiveWeight(1);R.play();if(V)V.setEffectiveWeight(.08);G.r712=now+430;G.R712=R}}
    else if(G.s712===-1){}else G.s712=G.si;
    if(G.r712&&(now>G.r712||G.abat698)){G.r712=0;if(V)V.setEffectiveWeight(1);try{if(G.R712)G.R712.fadeOut(.12)}catch(e){}}}}}catch(e){}requestAnimationFrame(coup712)})();
