// ===== p714 (v709) : des films de trajet qui ne se ressemblent plus =====
// « ils se ressemblent trop » (27/12) : chaque sortie (chasse, cueillette, pêche, reconnaissance) rejouait les deux mêmes plans —
// derrière le groupe au départ, puis au-dessus du milieu du chemin — et chaque navire les trois mêmes. Il y a maintenant sept façons
// de filmer un départ à pied et quatre de filmer un navire ; le film en change à chaque fois, jamais deux fois la même à la suite.
// Le groupe, le chemin, le bateau et les textes restent ceux du jeu : seule la caméra change (d'où, de quelle hauteur, dans quel sens).
const VU714={s:-1,m:-1};
function autre714(k,n){let i=Math.floor(Math.random()*n);if(i===VU714[k])i=(i+1+Math.floor(Math.random()*(n-1)))%n;VU714[k]=i;return i}
function sortie714(sh){const A=sh[0].cam,M=sh[1].cam,a=[A[0],A[1]],m=[M[0],M[1]],b=[2*m[0]-a[0],2*m[1]-a[1]],an=A[3],L=Math.hypot(b[0]-a[0],b[1]-a[1]),t1=sh[0].txt,t2=sh[1].txt,P=Math.PI;
 const pl=(p,d,az,pol,ms,txt)=>({d:ms,cam:[p[0],p[1],d,az,pol],camY:0,txt});
 const F=[
  ()=>null,                                                                                   // derrière le groupe, puis le chemin (le film d'origine)
  ()=>[pl(m,Math.max(6,L*1.5),an,.28,2600,t1),pl(b,3.2,an+.5,1,3400,t2)],                     // d'en haut : tout le chemin, puis on descend sur le lieu
  ()=>[pl(a,3,an+P,1.18,2400,t1),pl(m,8,an+P+.5,.7,3400,t2)],                                 // de face : ils viennent vers nous, puis la caméra s'élève
  ()=>[pl(a,3.6,an+P/2,1.1,2400,t1),pl(m,4.6,an+P/2+.15,1.05,3600,t2)],                       // de côté : le groupe traverse l'image
  ()=>[pl(b,9,an+1.2,.75,2800,t1),pl(a,3.8,an-.4,1,3000,t2)],                                 // le pays d'abord, le groupe ensuite
  ()=>[pl(a,2.3,an+.6,1.3,2600,t1),pl(m,3.2,an-.5,1.22,3200,t2)],                             // au ras du sol, tout près d'eux
  ()=>[pl(a,5,an+2.4,.9,3000,t1),pl(m,6,an+.2,.8,3000,t2)]];                                  // un tour autour du camp, puis le chemin
 return F[autre714('s',F.length)]()}
function mer714(sh){const az=sh[0].cam[3],p=sh.map(s=>[s.cam[0],s.cam[1]]);const V=[null,
  [[2.6,az+1.4,1.25],[3.4,az+1.9,1.2],[3,az+2.3,1.15]],        // au ras de l'eau, le long de la coque
  [[9,az,.2],[11,az,.25],[5,az+.4,.8]],                         // comme sur une carte marine, puis on descend sur l'arrivée
  [[12,az-.8,.7],[8,az+.2,.8],[4,az+.9,.95]]][autre714('m',4)]; // de loin, la côte entière, puis on se rapproche
 if(V)sh.forEach((s,i)=>{s.cam=[p[i][0],p[i][1],V[i][0],V[i][1],V[i][2]]})}
try{const cj=cineJouer;cineJouer=function(shots,done){try{if(Array.isArray(shots)&&!shots.v714&&shots.every(s=>s&&s.cam&&s.camY===0)){
   if(shots.length===2&&shots[0].d===2200&&shots[1].d===3200&&!shots[0].f&&!shots[1].f){shots.v714=1;const N=sortie714(shots);if(N){shots[0]=N[0];shots[1]=N[1]}}
   else if(shots.length===3&&shots[0].d===2600&&shots[1].d===3000&&shots[2].d===2200&&shots[0].f){shots.v714=1;mer714(shots)}}}catch(e){}
  return cj.apply(this,arguments)}}catch(e){console.warn('p714',e)}
