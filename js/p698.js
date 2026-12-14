// ===== p698 (v686) : le combat de près, et un coup final qui frappe quelqu'un (remarques de l'auteur du 14/12) =====
// « Sur tous mes finish, l'adversaire était déjà à terre : toujours dans le vide le faisait ! Et dans les combats, les personnages sont
//   trop éloignés : taille Street Fighter, avec un petit gros plan en ralentissement. »
// 1) Le vaincu ne tombe plus au K.O. quand c'est le joueur qui gagne : il reste debout et vacille (un pas d'ivrogne sur place, capté),
//    encaisse chaque coup de l'enchaînement final (une réaction capturée), et c'est le dernier coup — balayette, plaquage, croc-en-jambe,
//    coup qui projette — qui le met à terre. Quand c'est le joueur qui perd, il tombe tout de suite, comme avant.
// 2) La caméra resserre le cadre sur les deux combattants : ils font à peu près les deux cinquièmes de la hauteur de l'écran, le cadre
//    suit leur milieu, s'élargit quand ils s'écartent ou sautent ; le sol reste à sa place à l'écran. Le dessin 2D (décor, ombres,
//    projectiles) et la 3D suivent le même cadre.
// 3) Le gros plan au ralenti : au K.O., le cadre se resserre sur le vaincu ; au coup final qui abat, la caméra du coup de grâce s'approche
//    et le temps ralentit un instant.
try{if(typeof MXBASE188!=='undefined')Object.assign(MXBASE188,{vac:'Drunk_Walk'})}catch(e){}
// ---------- 1) le coup final frappe un homme debout ----------
if(typeof fin377pas==='function'){const f0=fin377pas;fin377pas=function(G,Wn,L,dt){const si=G.si,Q=G.seq,S=Q&&Q.p&&Q.p[si];const r=f0.apply(this,arguments);
 try{if(L.tch698>0)L.tch698-=dt||0;if(G.si!==si&&S){if(S.chute||S.plaque||S.trip||S.vx){abat698(G)}else{L.tch698=.45;L.nT698=(L.nT698||0)+1}}}catch(e){}return r}}
function abat698(G){if(G.abat698)return;G.abat698=1;const n=performance.now();G.gros698=n+1300;G.lent=Math.max(G.lent||0,n+900)}
// sans enchaînement (coup final par défaut) ou quand un autre module fait voler le vaincu : dès qu'il est frappé (G.frap), il tombe
(function veille698(){try{const D=window.DUEL_EN,G=D&&D.G;if(G&&G.fini&&G.ph==='coup'&&!G.abat698&&G.frap)abat698(G)}catch(e){}requestAnimationFrame(veille698)})();
// ---------- 2) le cadre ----------
function cam698(G,A,B,W,H,SOL){if(!A||!B||!W||!H)return null;const n=performance.now(),C=G.cam698||(G.cam698={z:1,cx:(A.x+B.x)/2,t:n});const dt=Math.min(.1,(n-C.t)/1000);C.t=n;
 const zMax=Math.max(1,Math.min(2.6,H*.42/165)),haut=Math.max(A.y+(A.yF||0),B.y+(B.yF||0));
 let zt=Math.min(zMax,W/(Math.abs(A.x-B.x)+240),(SOL-24)/(165+haut+40)),cx=(A.x+B.x)/2;
 // le gros plan : au K.O., sur le vaincu
 if(G.fini&&G.ph==='ko'&&G.L){zt=Math.min(zMax*1.45,(SOL-24)/205);cx=G.L.x-(G.L.s||1)*20}
 zt=Math.max(1,zt);const k=Math.min(1,dt*(G.fini?2.2:3.2));C.z+=(zt-C.z)*k;C.cx+=(cx-C.cx)*k;
 const z=C.z,w=W/z,h=H/z;const x0=Math.max(0,Math.min(W-w,C.cx-w/2)),y0=Math.max(0,Math.min(H-h,SOL*(1-1/z)));C.x0=x0;C.y0=y0;return {z,x0,y0}}
// la 3D suit le même cadre (caméra orthographique) ; pendant le coup de grâce (caméra en perspective), le gros plan approche
if(typeof boss370==='function'){const b0=boss370;boss370=function(D3,A,B,G,W,H,sol,dt){const cam=b0.apply(this,arguments);try{
 if(!cam&&D3&&D3.C&&D3.C.isOrthographicCamera&&G&&G.cam698){const Z=G.cam698,C=D3.C;C.left=Z.x0;C.right=Z.x0+W/Z.z;C.top=H-Z.y0;C.bottom=H-Z.y0-H/Z.z;C.updateProjectionMatrix();return C}
 // les combats de boss (caméra en perspective) : la caméra reste plus près — avant, elle reculait jusqu'à ce que les combattants ne fassent plus qu'un quart de l'écran
 if(cam&&G&&!G.fini&&!G.ph&&!(D3.in370>0)&&cam.isPerspectiveCamera){const mid=(A.x+B.x)/2,sep=Math.abs(A.x-B.x),d=Math.max(380,sep*.95+230),cible=new THREE.Vector3(mid,sol+120,0),v=cam.position.clone().sub(cible);v.y=0;const L=v.length()||1;cam.position.set(cible.x+v.x/L*d,sol+200,cible.z+v.z/L*d);cam.lookAt(mid,sol+105,0)}
 if(cam&&G&&G.fini&&G.gros698&&performance.now()<G.gros698&&G.L&&G.Wn){/* de profil, de trois quarts, assez près pour que les deux remplissent l'écran : on voit le coup arriver et l'autre tomber */const mid=(G.L.x+G.Wn.x)/2,d=Math.max(330,Math.abs(G.L.x-G.Wn.x)*1.3+200);
  cam.position.set(mid+Math.sin(.38)*d,sol+125,Math.cos(.38)*d);cam.lookAt(mid,sol+85,0)}}catch(e){}return cam}}
// au retour à un duel neuf, la caméra orthographique reprend tout l'écran (d3Taille la remet à chaque redimensionnement)
