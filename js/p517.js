// ===== p517 : à la chasse (vue à la première personne), plus d'écran bouché par un tronc ou une palme collés à l'œil. Les feuillages
// et les troncs à moins d'un mètre et demi de la caméra s'effacent (sur une copie de leur matière, pour ne pas toucher la carte), et le
// chasseur ne commence jamais la partie dans un arbre : s'il y en a un sur sa place de départ, il fait trois pas de côté. =====
{const of=ouvrirFPS;ouvrirFPS=function(){const r=of.apply(this,arguments);try{if(typeof F==='undefined'||!F||!F.sc)return r;const fait=new Map();
  const patch=()=>{try{F.sc.traverse(o=>{if(!o.isMesh||o.userData.p517)return;const g=o.geometry;if(g&&g.type==='PlaneGeometry'&&(g.parameters.width||0)>=60)return;if(g&&g.type==='SphereGeometry'&&(g.parameters.radius||0)>100)return;
    o.userData.p517=1;const conv=m=>{if(!m||m.isShaderMaterial)return m;let c=fait.get(m);if(!c){c=m.clone();if(typeof pres506==='function')pres506(c,1.5);fait.set(m,c)}return c};o.material=Array.isArray(o.material)?o.material.map(conv):conv(o.material)})}catch(e){}};
  patch();setTimeout(patch,1500);setTimeout(patch,5000);
  if(F.arb)for(let k=0;k<8;k++){const a=F.arb.find(a=>Math.hypot(a.x-F.x,a.z-F.z)<a.r+1.5);if(!a)break;const dx=F.x-a.x,dz=F.z-a.z,L=Math.hypot(dx,dz)||1;F.x=a.x+dx/L*(a.r+1.8);F.z=a.z+dz/L*(a.r+1.8)}}catch(e){console.warn('p517',e)}return r}}
