
// ===== p447 : les petits jeux, isolés pour de bon =====
// (1) Des morts « en fond » : un petit jeu monte une partie de décor (an 1735, 24 personnes au camp…). Mais les gens tirés au
//     départ (1663) étaient plus nombreux que ces 24 : la règle « pas plus de gens que la population » retirait les plus vieux,
//     et leurs lettres de décès tombaient pendant le petit jeu. Maintenant la population de décor compte tout le monde, et
//     aucune lettre de décès de la partie de décor ne s'affiche pendant un petit jeu.
// (2) Deux musiques à la fois dans les petits jeux : la musique enregistrée du petit jeu (p237) et la petite musique de synthèse
//     du « moment » (p72) jouaient ensemble. La musique de synthèse se tait tant qu'une musique enregistrée joue.
{const l0=lancerPJ;lancerPJ=function(k){const r=l0.apply(this,arguments);try{if(S&&S.bac&&S.pp){S.gens=Math.max(S.gens||0,S.pp.length);S.morts=[];if(typeof LETT!=='undefined'){LETT.vu=0;LETT.s=S}}}catch(e){}return r}}
{const ld=lettreDeces;lettreDeces=function(){try{if(document.body.classList.contains('pjIso')||(S&&S.bac))return}catch(e){}return ld.apply(this,arguments)}}
try{const mom=['ambJour','ambNuit','ambSurvie','ambCyclone','kabar','cine','genese','jGaleries','jBataille','jCommando','jDuel','jEchecs','jDonjon','jMission','jCourse','jChasse'];
 const P=new Set(mom.map(m=>SONCH[m]).filter(p=>p&&PRE72[p]&&!PROFIL[p]&&!/^bcl/.test(p)));
 P.forEach(p=>{const o=PRE72[p];if(o.__447)return;o.__447=1;const f=o.f;o.f=function(){try{if(ARB444.joue()||(typeof MUS237!=='undefined'&&MUS237.src))return}catch(e){}return f.apply(this,arguments)}})}catch(e){}
