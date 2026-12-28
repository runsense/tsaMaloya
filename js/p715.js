// ===== p715 (v710) : les trajets à hauteur d'homme =====
// Choix de l'auteur (28/12) : les films de trajet « ne sont pas assez réels » vus de la carte. Un départ à pied se voit maintenant
// dans le décor des incarnations — le vrai relief entre le camp et le but, la forêt, l'heure et la pluie du moment — avec le groupe
// qui marche devant la caméra, une dizaine de secondes, sans rien à faire. Un clic ou « Passer » y met fin. Si le décor ne peut pas
// s'ouvrir, le film de la carte (p714) reprend sa place. Les navires restent filmés sur la carte.
let FILM715=null;
function fin715(){const F=FILM715;if(!F)return;FILM715=null;try{clearTimeout(F.to)}catch(e){}try{if(typeof INC!=='undefined'&&INC&&INC.k==='traj715')incFermer287()}catch(e){}document.body.classList.remove('film715');try{F.done&&F.done()}catch(e){}}
function film715(a,b,t1,t2,done){try{if(FILM715||(typeof INC!=='undefined'&&INC)||(typeof CINE!=='undefined'&&CINE)||typeof incOuvrir287!=='function')return false;
  const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!(L>.6))return false;const k=Math.min(1,3.2/L),bb=[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];   // on ne construit que le début du chemin
  if(alt(a[0],a[1])<=0||alt(bb[0],bb[1])<=0)return false;
  const rp=incAstar287(a,bb);if(!rp||rp.length<6)return false;
  const bio=h=>S.voieC?(h<350?0:h<900?1:h<1500?2:3):(h<350?1:h<900?2:h<1500?3:4);
  let M=[];try{const c=camps().slice().sort((p,q)=>Math.hypot(p.x-a[0],p.z-a[1])-Math.hypot(q.x-a[0],q.z-a[1]))[0];M=sortieModeles(c.i)}catch(e){}if(!M.length)M=S.voieC?['p7_colon','milicien','homme_chemise']:['p1a_chasseur','jeune_pagne','femme_sagaie'];
  INC287.traj715={n:'',sous:'',ch:[{t:'En route',an:'vers '+(S.year||''),heros:{n:'',m:M[0]},comp:M.slice(1,3).map(m=>({n:'',m})),obj:'',b0:bio(alt(a[0],a[1])),b1:bio(alt(bb[0],bb[1])),chas:0,faux:0,route:[],_rp:rp,intro:'',v:''}]};
  document.body.classList.add('film715');incOuvrir287('traj715',0);const I=INC;if(!I){document.body.classList.remove('film715');return false}
  const el=document.createElement('div');el.id='f715';el.innerHTML='<div class="b h"></div><div class="b bas"></div><div class="tx"></div><button class="bt sec" id="f715p">Passer</button><div class="n"></div>';I.el.appendChild(el);
  const F=FILM715={done,t0:0,I,el,t1:String(t1||''),t2:String(t2||''),j:0,vue:Math.floor(Math.random()*4)};
  el.querySelector('#f715p').onclick=e=>{e.stopPropagation();fin715()};el.addEventListener('pointerdown',e=>{if(e.target.id!=='f715p'&&F.t0&&performance.now()-F.t0>1200)fin715()});
  F.to=setTimeout(()=>{if(FILM715===F&&!F.t0)fin715()},10000);   // garde-fou : si le décor n'est pas prêt en 10 s, on rend la main
  (function tic(){if(FILM715!==F)return;try{const I=typeof INC!=='undefined'?INC:null;if(!I||I!==F.I){fin715();return}
    // l'écran de titre de l'incarnation est passé d'office
    const B=[...document.querySelectorAll('button')].find(x=>/^continuer/i.test(x.textContent.trim())&&!x.c715&&x.parentElement&&/En route/.test(x.parentElement.textContent||''));if(B)B.c715=1;if(B){B.click()}
    if(I.h&&I.h.root&&I.P&&I.P.length){const n=performance.now();if(!F.t0){F.t0=n;setTimeout(()=>{if(FILM715===F)fin715()},16000);try{I.hr405=typeof S.heure==='number'?S.heure:8.5+Math.random()*8}catch(e){}
       const V=[[4.2,-.18],[6.5,-.42],[3.1,-.05],[5.2,-.3]][F.vue];try{I.dist=V[0];I.pit=V[1]}catch(e){}const tx=el.querySelector('.tx');tx.textContent=F.t1;tx.classList.add('on')}
     const t=(n-F.t0)/1000,P=I.P;let bj=F.j,bd=1e9;for(let j=F.j;j<Math.min(P.length,F.j+30);j++){const d=Math.hypot(P[j][0]-I.h.x,P[j][1]-I.h.z);if(d<bd){bd=d;bj=j}}F.j=bj;const q=P[Math.min(P.length-1,bj+5)];
     const yt=Math.atan2(-(q[0]-I.h.x),-(q[1]-I.h.z));let d=yt-I.yaw;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;I.yaw+=d*.08;I.keys.z=1;
     if(t>4.6&&!F.p2){F.p2=1;const tx=el.querySelector('.tx');tx.classList.remove('on');setTimeout(()=>{tx.textContent=F.t2;if(F.t2)tx.classList.add('on')},260)}
     if(t>9.4&&!F.noir){F.noir=1;el.querySelector('.n').classList.add('on');setTimeout(()=>{if(FILM715===F)fin715()},620)}
     if(bj>=P.length-3&&!F.noir){F.noir=1;el.querySelector('.n').classList.add('on');setTimeout(()=>{if(FILM715===F)fin715()},620)}}}catch(e){F.err=String(e&&e.message)}
   requestAnimationFrame(tic)})();return true}catch(e){console.warn('p715',e);try{document.body.classList.remove('film715')}catch(x){}FILM715=null;return false}}
{const st=document.createElement('style');st.textContent='body.film715>*:not(#inc287):not(script):not(style){opacity:0!important;pointer-events:none!important}body.film715 #inc287>*:not(#incC):not(#f715){display:none!important}body.film715>#q629{display:none!important}'+
 '#f715{position:absolute;inset:0;z-index:30}#f715 .b{position:absolute;left:0;right:0;height:9%;background:#000}#f715 .b.h{top:0}#f715 .b.bas{bottom:0}#f715 .tx{position:absolute;left:50%;bottom:12%;transform:translateX(-50%);max-width:74%;padding:9px 18px;background:rgba(250,244,230,.94);color:#1c1814;border-left:4px solid #a8402e;border-radius:3px;font:17px/1.4 Georgia,serif;text-align:center;opacity:0;transition:opacity .3s}#f715 .tx.on{opacity:1}'+
 '#f715p{position:absolute;right:16px;bottom:11%}#f715 .n{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .55s;pointer-events:none}#f715 .n.on{opacity:1}';document.head.appendChild(st)}
// le départ à pied : le film de la carte laisse la place au décor ; s'il ne peut pas s'ouvrir, la carte reprend
try{const cj=cineJouer;cineJouer=function(shots,done){try{if(Array.isArray(shots)&&shots.length===2&&!shots.v715&&shots.every(s=>s&&s.cam&&s.camY===0&&!s.f)&&shots[0].d===2200&&shots[1].d===3200){shots.v715=1;
    const A=shots[0].cam,M=shots[1].cam;if(film715([A[0],A[1]],[2*M[0]-A[0],2*M[1]-A[1]],shots[0].txt,shots[1].txt,done))return}}catch(e){}
  return cj.apply(this,arguments)}}catch(e){console.warn('p715',e)}
