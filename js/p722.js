// ===== p722 (v722) : dans le wagon, ce qu'on fait se voit =====
// « tu dis ouvrir et fermer fenêtre, mais rien ne change dans le visuel » ; « charge sac, mais la vue n'évolue pas » (28/12).
//  · Fenêtres (F) : des persiennes de bois descendent devant chaque baie de la voiture, des deux côtés ; on ne voit plus le dehors que
//    par les fentes, et la voiture s'assombrit. Elles remontent quand on rouvre.
//  · Sucre : chaque sac chargé se voit — les sacs s'empilent sur la plate-forme, au bout de la voiture, à mesure qu'on les compte.
const W722={};
(function(){if(typeof init493!=='function')return;const i0=init493;init493=function(o){const R=i0.apply(this,arguments);try{if(!o.CAR&&o.voit&&o.WV&&o.LV)monte722(o)}catch(e){W722.err=String(e&&e.message)}return R}})();
function monte722(o){const T=THREE,WV=o.WV,LV=o.LV,bois=new T.MeshLambertMaterial({color:0xa87242}),bois2=new T.MeshLambertMaterial({color:0x8a5a34});W722.sc=o.sc;W722.voit=o.voit;W722.u=0;W722.n=0;
 // les persiennes : un rideau de lames par côté, sur toute la longueur de notre voiture, entre l'appui (0,92 m) et le haut des baies
 const Y0=.92,Y1=2.12,H=Y1-Y0,N=15;W722.vol=[-1,1].map(c=>{const G=new T.Group();G.position.set(c*(WV/2+.015),Y0,0);o.voit.add(G);for(let i=0;i<N;i++){const l=new T.Mesh(new T.BoxGeometry(.03,H/N-.018,LV-.5),i%2?bois:bois2);l.position.y=(i+.5)*H/N;l.rotation.z=c*.38;G.add(l)}
   [-1,1].forEach(e=>{const m=new T.Mesh(new T.BoxGeometry(.05,H,.07),bois2);m.position.set(0,H/2,e*(LV/2-.25));G.add(m)});G.visible=false;return G});W722.H=H;W722.Y0=Y0;
 // les sacs de sucre : au bout de la voiture, côté fourgon
 W722.sacs=[];const toile=new T.MeshLambertMaterial({color:0xd8c9a0}),toile2=new T.MeshLambertMaterial({color:0xc9b88c}),lien=new T.MeshLambertMaterial({color:0x6a5236});W722.pile=new T.Group();W722.pile.position.set(0,.08,LV/2-.75);o.voit.add(W722.pile);
 for(let i=0;i<18;i++){const S=new T.Group(),c=new T.Mesh(new T.SphereGeometry(.26,10,8),i%2?toile:toile2);c.scale.set(1.45,.55,.95);S.add(c);const n=new T.Mesh(new T.CylinderGeometry(.045,.07,.1,6),lien);n.rotation.z=Math.PI/2;n.position.x=.39;S.add(n);const et=Math.floor(i/6),k=i%6;S.position.set((k%3-1)*.62+(et%2)*.12,.16+et*.27,(k<3?-.26:.26)+(et%2)*.06);S.rotation.y=(i*37%7-3)*.06+(et%2?1.5708:0);S.visible=false;W722.pile.add(S);W722.sacs.push(S)}
 // la lumière de la voiture, pour l'assombrir fenêtres fermées
 o.sc.traverse(l=>{if(l.isHemisphereLight)W722.hm=l})}
(function boucle722(){try{const J=typeof J625!=='undefined'?J625:null,v=W722.vol;if(v&&W722.voit&&W722.voit.parent&&document.getElementById('trn452')){const cible=J&&J.fen?1:0;W722.u+=(cible-W722.u)*.14;const u=W722.u;
   v.forEach(G=>{G.visible=u>.01;/* le rideau descend du haut : seules les lames déjà sorties sont montrées */G.children.forEach((l,i)=>{if(i<15){const t=(i+.5)/15;l.visible=t>1-u-.001;}});G.position.y=W722.Y0});
   const n=J?Math.min(18,J.sacs|0):0;if(n!==W722.n){W722.n=n;W722.sacs.forEach((s,i)=>{s.visible=i<n})}}
  else if(W722.voit&&!document.getElementById('trn452')){W722.vol=null;W722.voit=null}}catch(e){W722.err=String(e&&e.message)}requestAnimationFrame(boucle722)})();
window.W722=W722;
