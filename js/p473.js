// ===== p473 : de la carte à l'incarnation en un seul plan. Avant d'ouvrir une incarnation, la caméra de la carte plonge vers
// le point de départ du chemin (au lieu d'un changement d'écran sec), un voile court masque la bascule, puis la caméra de
// l'incarnation arrive d'en haut et se pose sur l'épaule du héros. Le combat, lui, se joue déjà sur place (p468). =====
let PLONGE473=0;
{const o0=incOuvrir287;incOuvrir287=function(k,ci){const self=this,args=arguments;try{
  if(!PLONGE473&&typeof camGo!=='undefined'&&typeof scene!=='undefined'&&typeof xz==='function'&&!(typeof VP!=='undefined'&&VP)){const E=INC287[k],C=E&&E.ch[ci||0],r=C&&C.route&&C.route[0];
   if(r){const [x,z]=xz(r[0],r[1]);let y=0;try{y=Math.max(0,altTri(x,z))*VX}catch(e){}
    const a0=(typeof az==='number')?az:0;camGo={v:new THREE.Vector3(x,y,z),d:1.4,p:1.3,a:a0};
    const v=document.createElement('div');v.style.cssText='position:fixed;inset:0;z-index:69;background:#0b0d10;opacity:0;transition:opacity .45s;pointer-events:none';document.body.appendChild(v);
    PLONGE473=1;setTimeout(()=>{v.style.opacity=1},950);setTimeout(()=>{PLONGE473=0;o0.apply(self,args);setTimeout(()=>{v.style.opacity=0;setTimeout(()=>v.remove(),500)},350);arrivee473()},1450);return}}}catch(e){console.warn('p473',e)}
 const r=o0.apply(this,arguments);arrivee473();return r}}
// la caméra de l'incarnation descend du ciel jusqu'à l'épaule
function arrivee473(){let n=0;const w=()=>{const I=INC;if(!I||!I.cam){if(n++<40)setTimeout(w,200);return}if(I.arr473)return;I.arr473=1;const d1=I.dist||2.8,p1=I.pit==null?.12:I.pit,t0=performance.now();I.dist=16;I.pit=.95;let touche=false;
  const stop=()=>{touche=true};addEventListener('wheel',stop,{once:true,capture:true});
  const f=()=>{if(INC!==I||touche)return;const u=Math.min(1,(performance.now()-t0)/2300),e=1-Math.pow(1-u,3);I.dist=16+(d1-16)*e;I.pit=.95+(p1-.95)*e;if(u<1)requestAnimationFrame(f)};f()};w()}
