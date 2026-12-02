// ===== p502 : les duels se jouent devant une vraie aquarelle du lieu (p502d). L'image est calée pour que son sol tombe sous les
// pieds des combattants ; chaque duel la tire un peu autrement (miroir, heure du jour, cadrage), pour qu'aucun ne ressemble au
// précédent. Sans image pour le lieu, le décor peint par le code reste. =====
const SOLIMG502={mafate:.80,canne:.84,usine:.80,bebour:.83,chaloupe:.80,fournaise:.80};const IM502={};
function im502(sc){if(typeof DUELIMG502==='undefined'||!DUELIMG502[sc])return null;let i=IM502[sc];if(!i){i=IM502[sc]=new Image();i.onload=()=>{try{DUEL184.cle=null}catch(e){}try{PL492.cle=null}catch(e){}};i.src=DUELIMG502[sc]}return i.complete&&i.naturalWidth?i:null}
try{for(const k in DUELIMG502)im502(k)}catch(e){}
{const p0=peint184;peint184=function(sc,W,H,sol){const im=im502(sc);if(!im)return p0.apply(this,arguments);
 const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const iw=im.naturalWidth,ih=im.naturalHeight;
 const mx=.05,my=.04,sw=iw*(1-2*mx),z=1+Math.random()*.12,s=W/sw*z,gy=SOLIMG502[sc]||.8;
 const dx=-(sw*s-W)*Math.random(),dy=sol-(gy-my)*ih*s,mir=Math.random()<.5&&sc!=='usine';
 x.fillStyle='#efe8da';x.fillRect(0,0,W,H);x.save();if(mir){x.translate(W,0);x.scale(-1,1)}
 // le ciel et le bas, prolongés si le cadrage ne couvre pas tout
 if(dy>0)x.drawImage(im,iw*mx,ih*my,sw,4,dx,0,sw*s,dy+2);
 const bas=dy+(1-2*my)*ih*s;if(bas<H)x.drawImage(im,iw*mx,ih*(1-my)-6,sw,6,dx,bas-2,sw*s,H-bas+2);
 x.drawImage(im,iw*mx,ih*my,sw,ih*(1-2*my),dx,dy,sw*s,ih*(1-2*my)*s);x.restore();
 // l'heure du jour : matin, plein jour, fin d'après-midi, crépuscule
 const h=[null,null,'rgba(255,170,90,.16)','rgba(70,60,130,.22)','rgba(255,210,150,.10)'][Math.floor(Math.random()*5)];if(h){x.fillStyle=h;x.fillRect(0,0,W,H)}
 return c}}
