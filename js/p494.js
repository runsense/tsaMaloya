// ===== p494 : le corps à corps en incarnation (p468) a aussi ses moments. Chaque coup porté compte dans un enchaînement (moins de
// 1,4 s entre deux coups) : au 3ᵉ, et à chaque coup lourd, la vue se rapproche et pivote un instant, l'écran marque l'impact,
// et le compteur s'affiche (comme dans les duels, p492). =====
const MO494={pv:null,n:0,tl:0,fin:0,t0:0,dir:1,C:null};
function moment494(fort,n){MO494.t0=performance.now();MO494.fin=MO494.t0+(fort?900:650);MO494.dir=-MO494.dir;
 try{let f=document.getElementById('fl494');if(!f){f=document.createElement('div');f.id='fl494';f.style.cssText='position:fixed;inset:0;z-index:71;pointer-events:none;background:radial-gradient(circle,rgba(255,240,200,0) 40%,rgba(255,210,120,.45));opacity:0;transition:opacity .35s';document.body.appendChild(f)}f.style.transition='none';f.style.opacity=1;requestAnimationFrame(()=>{f.style.transition='opacity .45s';f.style.opacity=0})}catch(e){}
 try{let c=document.getElementById('cb494');if(!c){c=document.createElement('div');c.id='cb494';c.style.cssText='position:fixed;left:6%;top:26%;z-index:71;pointer-events:none;font:900 46px Georgia,serif;color:#ffcf4a;text-shadow:0 3px 0 #2a0a04,0 0 12px #000;transition:opacity .6s';document.body.appendChild(c)}
  c.innerHTML=(n>=2?n+' <span style="font-size:.5em">coups</span>':'')+(fort?'<div style="font-size:.45em">Coup lourd !</div>':n>=5?'<div style="font-size:.45em">Enchaînement de légende !</div>':n>=3?'<div style="font-size:.45em">Enchaînement !</div>':'');c.style.opacity=1;clearTimeout(c.h);c.h=setTimeout(()=>c.style.opacity=0,1300)}catch(e){}}
setInterval(()=>{try{const C=typeof C468!=='undefined'?C468:null,I=typeof INC!=='undefined'?INC:null;if(!C||!I){MO494.C=null;if(I&&I.R)I.R.domElement.style.transform='';return}
 if(MO494.C!==C){MO494.C=C;MO494.pv=C.pvC;MO494.n=0}const now=performance.now();
 if(C.pvC<MO494.pv){const d=MO494.pv-C.pvC;MO494.n=now-MO494.tl<1400?MO494.n+1:1;MO494.tl=now;if(d>=15||MO494.n>=3)moment494(d>=15,MO494.n)}MO494.pv=C.pvC;
 const cv=I.R&&I.R.domElement;if(cv){const k=now<MO494.fin?Math.sin((now-MO494.t0)/(MO494.fin-MO494.t0)*Math.PI):0;cv.style.transformOrigin='50% 60%';cv.style.transform=k>.001?'perspective(1200px) rotateY('+(MO494.dir*5*k).toFixed(2)+'deg) scale('+(1+.09*k).toFixed(3)+')':''}}catch(e){}},16);
try{Object.assign(window.TR363=window.TR363||{},{"Coup lourd !":"Heavy blow!","Enchaînement !":"Combo!","Enchaînement de légende !":"Legendary combo!"})}catch(e){}
