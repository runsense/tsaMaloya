// ===== p621 : « Devant-derrière » — chaque lieu a son décor, et la table ne montre plus les défauts signalés =====
// « décors similaires entre les choix ?? et d'autres erreurs » (captures : la grotte et le piton d'Anchaing se ressemblaient ;
// sa propre tête rouge bouchait le bas de l'écran ; les joueurs assis sur un cube traversé par une bûche ; des herbes à travers la natte).
//  · la caméra est derrière soi : on ne dessine plus sa propre tête (vue à la première personne, comme assis à la natte) ;
//  · un seul siège par joueur : celui de p440, posé sous les cuisses (les billots carrés de p613/p614 en plus disparaissent) ;
//  · plus d'herbe ni de buisson sur la natte et autour (rayon 2,6 m) ;
//  · un décor propre à chaque lieu : le piton d'Anchaing (rochers de basalte, brume, vue sur le vide), la grotte (voûte et lampe à huile,
//    déjà là), la gare de la Grande Chaloupe (quai de pierre, rails, lampadaire), la route de Cilaos (bitume, borne, parapet).
// 🎮 Mise en scène.
{const s0=scene427;scene427=function(I){const r=s0.apply(this,arguments);try{deco621(I)}catch(e){console.warn('p621',e)}return r}}
function deco621(I){const T=T427;if(!T||!T.c||T.d621===I)return;T.d621=I;const [cx,y0,cz]=T.c,S3=I.S3,L=LIEUX427[T.cfg.lieu]||{};
 // pas de végétation sur la natte
 try{if(I.v506){I.v506.obs.push([cx,cz,2.6]);I.v506.cell=null}}catch(e){}
 // sa propre silhouette n'est pas dessinée (la caméra est juste derrière sa tête)
 try{const r1=I.R.render.bind(I.R);I.R.render=(sc,cam)=>{let b=null,sv=null;try{const o=T.tous[T.moi];b=tete427(o);if(b){sv=b.scale.clone();b.scale.setScalar(.001);b.updateMatrixWorld(true)}}catch(e){}r1(sc,cam);try{if(b){b.scale.copy(sv);b.updateMatrixWorld(true)}}catch(e){}}}catch(e){}/* v652 : on voit par ses yeux — seule sa tête n'est pas dessinée : ses bras, ses jambes, son siège restent visibles */
 const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));const G=new THREE.Group();G.userData.deco621=L.deco;S3.add(G);
 const h=(x,z)=>I.hAt(x,z);
 /* v651 : les décors de lieu sont faits par p648 (un seul décor par lieu) */
}
// ---- « j'ai du mal à lire » (le menu des petits jeux, écrit en petit, directement sur la carte de l'île) : le menu a maintenant son
// fond sombre et opaque, un texte plus grand et plus contrasté, et chaque jeu de la liste a sa ligne séparée. La règle de p21 « rien ne
// défile, on resserre » réduisait la liste à 60 % (texte de 8 px) : dans les menus, on fait défiler plutôt que de rétrécir.
{const st=document.createElement('style');st.id='lis621';st.textContent='#arcE619{text-transform:none!important;letter-spacing:0!important;font-family:Georgia,serif!important}#arcE619 b{font-size:17px}#arcE619 small{color:#2a1e12!important;opacity:1!important;font-weight:normal}#ecran .bloc>*{zoom:1!important}#ecran .bloc{overflow-y:auto!important;max-height:100%;background:rgba(18,13,9,.93);border-radius:12px;box-shadow:0 10px 40px #000a;padding-left:max(16px,1.2em);padding-right:max(16px,1.2em)}#ecran .bloc small{font-size:13.5px;line-height:1.35;opacity:.92!important;color:#efe4cc}#ecran .bloc p,#ecran .bloc .note{font-size:15px;line-height:1.45;color:#f3e9d4}#ecran .bloc [data-pj],#ecran .bloc [data-av],#ecran .bloc [data-du],#ecran .bloc [data-ec],#ecran .bloc [data-cm]{background:rgba(255,240,210,.06);border-radius:8px;padding:8px 10px!important;margin:5px 0!important;font-size:15px}#ecran .bloc [data-pj]:hover,#ecran .bloc [data-av]:hover,#ecran .bloc [data-du]:hover,#ecran .bloc [data-ec]:hover,#ecran .bloc [data-cm]:hover{background:rgba(255,240,210,.14)}';document.head.appendChild(st)}
