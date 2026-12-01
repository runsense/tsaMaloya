// ===== p470 : la naissance de l'île (la cinématique géologique et les mythes, ex-« phase 1 » de genese) se joue au lancement
// du jeu, une seule fois, sur l'ouverture « Hymnes des montagnes » — au lieu d'un texte qui défile pendant le chargement.
// Quand on lance ensuite une histoire, elle ne revient pas : on passe directement au récit (marron : Madagascar, les pirates… ;
// colon : Dina Morgabin, Payen…). Touche Échap ou clic sur « Passer » pour écourter, comme toutes les cinématiques. =====
let LANCE470=0;
addEventListener('lance451',()=>{try{if(LANCE470||(typeof S!=='undefined'&&S))return;const e=$('ecran');if(!e||typeof genese!=='function')return;LANCE470=1;e.hidden=true;genese.phase=1;
 genese(()=>{genese.phase=0;e.hidden=false;try{if(typeof accueil==='function'&&!e.innerHTML.trim())accueil()}catch(_){}})}catch(err){console.warn('p470',err);try{$('ecran').hidden=false}catch(_){}}});
{const p0=prologue;prologue=function(k){if(k===0&&LANCE470&&!prologue.vu)prologue.vu=1;return p0.apply(this,arguments)}}
