
// ===== p444 : une seule musique à la fois =====
// Les musiques viennent de plusieurs systèmes (boucles de maloya, chants, morceaux des petits jeux, variantes d'époque…) qui ne
// se connaissent pas : d'où les chevauchements. Ici, un arbitre unique, posé sur le son lui-même : chaque fois qu'une musique
// enregistrée commence, celles qui jouaient encore s'effacent en une seconde et demie. L'ambiance (mer, vent, pluie, rivière,
// oiseaux, feu, forge…) n'est jamais touchée.
const ARB444={act:new Set(),amb:new Set(['mer','vent','pluie','cascade','riviere','grillon','galets','feu','forge','charrette','train','martins','voilier','clochebord','clocheglise','conque','hache1','hache3','hache5'])};
try{const s0=sons193;sons193=function(){const B=s0.apply(this,arguments);try{if(B)for(const k in B){const b=B[k];if(b&&b.__n===undefined)try{b.__n=k}catch(e){}}}catch(e){}return B}}catch(e){}
function musique444(s){const b=s.buffer;if(!b||b.duration<8)return false;if(b.__n&&ARB444.amb.has(b.__n))return false;return true}
try{const P=AudioBufferSourceNode.prototype,c0=P.connect,st0=P.start;
 P.connect=function(dest){try{if(arguments.length===1&&dest&&!(dest instanceof AudioParam)&&!this.__g444&&musique444(this)){const g=this.context.createGain();this.__g444=g;c0.call(this,g);g.connect(dest);return dest}}catch(e){}return c0.apply(this,arguments)};
 P.start=function(){const r=st0.apply(this,arguments);try{if(this.__g444){const me=this,t=this.context.currentTime;
  ARB444.act.forEach(o=>{if(o===me||o.context!==me.context)return;try{o.__g444.gain.cancelScheduledValues(t);o.__g444.gain.setValueAtTime(o.__g444.gain.value,t);o.__g444.gain.linearRampToValueAtTime(0,t+1.5);o.stop(t+1.7)}catch(e){}ARB444.act.delete(o)});
  ARB444.act.add(me);ARB444.der=performance.now();me.addEventListener('ended',()=>ARB444.act.delete(me))}}catch(e){}return r}}catch(e){}
ARB444.joue=()=>{for(const o of ARB444.act){try{if(o.__g444.gain.value>.05)return true}catch(e){}}return false};
// ===== la carte de l'océan Indien ouverte depuis les petits jeux restait vide : la règle « vie » (p115) refermait l'onglet
// faute de clic récent ; dans ce petit jeu, l'onglet outre-mer est le jeu lui-même =====
try{const v0=vie115;vie115=function(){try{if(document.body.classList.contains('pjOut'))return false}catch(e){}return v0.apply(this,arguments)}}catch(e){}
// les noms de la carte outre-mer : plus de nom coupé au bord droit, et seulement le nom court sur la carte (le détail reste dans la liste)
{const dr=drawer;drawer=function(){const r=dr.apply(this,arguments);try{const sv=document.querySelector('#drawer svg[aria-label="Océan Indien"]');if(sv&&!sv.dataset.n444){sv.dataset.n444=1;sv.querySelectorAll('text').forEach(t=>{const x=+t.getAttribute('x');if(t.textContent!=='Votre île')t.textContent=t.textContent.split(',')[0].replace(/ l’île sœur$/,'');if(x>290){t.setAttribute('text-anchor','end');t.setAttribute('x',x-18)}t.setAttribute('font-size','11');t.setAttribute('paint-order','stroke');t.setAttribute('stroke','#123041');t.setAttribute('stroke-width','3')})}}catch(e){}return r}}
