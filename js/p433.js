
// ===== p433 : le même camp, qu'on le regarde depuis la carte ou qu'on y marche en incarnation.
// · Dans la vue du camp (incarnation) : les figurines des crèches que la carte montre autour du camp — la statue du roi marron
//   (ou Joseph et Marie côté colonie, le roi indien après 1850), les poules noires, le cabri. Des statues : elles ne marchent pas.
// · Sur la carte, devant les abris du camp : ce que l'incarnation y montre — natte, calebasses, bols, bois de feu empilé.
// · Depuis la carte, on peut s'approcher davantage du camp. =====
{const v0=vpCamp152;vpCamp152=function(V){const r=v0.apply(this,arguments);try{if(!S||typeof M393==='undefined')return r;const sc=V.sc,Y=(x,z)=>V.h(x,z),cx=0,cz=-30,y=S.year||1663;
  const pose=(n,a,d,h)=>{const T=M393[n];if(!T)return;const o=clone104(T,h),x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d;o.position.set(x,Y(x,z),z);o.rotation.y=Math.atan2(cx-x,cz-z);o.userData.statue433=1;sc.add(o)};
  pose('creche_poule_noire',.4,5.2,.42);pose('creche_poule_noire',.9,5.8,.38);if(y>=1665)pose('creche_cabri',2.2,6.4,.7);
  if(!S.voieC){pose('creche_roi_marron',3.4,3.8,1.75)}else if(y>=1700){pose('creche_joseph',3.4,4,1.75);pose('creche_marie',3.7,3.8,1.55)}
  if(y>=1850)pose('creche_roi_indien',4.6,4.4,1.75)}catch(e){console.warn('p433 vp',e)}return r}}
// sur la carte : le petit monde devant les abris (à l'échelle de la carte : environ 7,8 m par unité)
{const vb=viv108Bati;viv108Bati=function(){const g=vb.apply(this,arguments);try{if(!S||typeof devant350!=='function'||!g)return g;const proche=t=>Math.hypot(t.x-camT.x,t.z-camT.z)<Math.max(9,dist*1.3);/* v567 : la natte et les calebasses restent quand on regarde autour */
  camps().forEach((c,ci)=>{const t=T[c.i];if(!t||!proche(t))return;[0,1].forEach(j=>{const a=ci*1.7+j*2.6+.8,d=.26+j*.06,x=t.x+Math.cos(a)*d,z=t.z+Math.sin(a)*d,ang=Math.atan2(t.x-x,t.z-z);
    const G=new THREE.Group();devant350(G,()=>0,0,0,0,ci*2+j);G.scale.setScalar(1/7.8);G.position.set(x,Math.max(0,alt(x,z))*VX+.003,z);G.rotation.y=ang;g.add(G)})})}catch(e){}return g}}
try{CADRE.hist.min=1.8;CADRE.jeu.min=1.8}catch(e){}
