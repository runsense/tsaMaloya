// ===== p490 : une carte ouverte ne cache plus ce qu'elle raconte. Quand une carte d'archive ou de conte occupe la droite de l'écran,
// l'image de la carte du monde glisse vers la partie libre (à gauche) : le navire, la ville, les gens dont on parle restent visibles.
// Elle revient au centre quand la carte se ferme. =====
const VO490={s:0};
setInterval(()=>{try{if(typeof cam==='undefined'||!cam||typeof R==='undefined')return;const m=$('modal'),c=m&&!m.hidden&&m.querySelector('.carte');let but=0;
 if(c&&(typeof VP==='undefined'||!VP)&&(typeof INC==='undefined'||!INC)){const r=c.getBoundingClientRect(),W=innerWidth;if(r.width>0&&r.left>W*.35)but=Math.min(W*.3,(W-r.left)/2)}
 VO490.s+=(but-VO490.s)*.25;if(Math.abs(VO490.s)<.5){VO490.s=0;if(cam.view&&cam.view.enabled){cam.clearViewOffset()}return}
 const el=R.domElement,W=el.clientWidth,H=el.clientHeight;cam.setViewOffset(W,H,VO490.s,0,W,H)}catch(e){}},50);
