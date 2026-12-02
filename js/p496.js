// ===== p496 : les enchaînements ont leurs vrais gestes. Les mouvements captés (Mixamo, déjà dans le jeu, sans frais) existaient pour
// les coups spéciaux et les super coups ; un enchaînement réussi (une-deux, une-deux-uppercut, pied bas-pied haut…) ne jouait
// que des coups séparés. Maintenant, quand il réussit, le combattant le déroule d'un seul geste pendant le ralenti (p492) :
// celui de son style (« Pluie de poings » du moraingy, « Genoux et uppercut » de la boxe thaï, « Chassé-fouetté » de la savate…),
// sinon une série de poings, ou genoux et uppercut s'il y a des pieds dans la suite ; et l'adversaire encaisse — tête qui part,
// coup au corps, ou il vacille au dernier coup d'une longue suite. =====
const CMB496={poings:'Quad_Punch',mixte:'Knee_Jabs_To_Uppercut',long:'Flying_Knee_Punch_Combo',rx:['Big_Hit_To_Head','Hit_To_Body','Medium_Hit_To_Head']};
function geste496(f){try{const s=f&&f.st&&typeof CHS395!=='undefined'&&CHS395[f.st];if(s&&s.clip)return s.clip.replace(/^mx:/,'')}catch(e){}return null}
{const a0=mx188Ajoute;mx188Ajoute=function(o,f){const r=a0.apply(this,arguments);try{if(!o||!o.g||typeof mxRecible!=='function')return r;const repos=[];o.g.scene.traverse(b=>{if(b.isBone)repos.push([b,b.quaternion.clone(),b.position.clone()])});
  const L=[CMB496.poings,CMB496.mixte,CMB496.long,...CMB496.rx];const g=geste496(f);if(g)L.unshift(g);
  [...new Set(L)].forEach(n=>{const nom='mx:'+n;if(o.clips.find(x=>x.name===nom))return;const c=mxDec188(n);if(!c)return;try{const cl=mxRecible(o.g.scene,c,{nom,surPlace:true,repos});if(cl)o.clips.push(cl)}catch(e){}})}catch(e){console.warn('p496',e)}return r}}
{const f0=flash381;flash381=function(c,moi){const r=f0.apply(this,arguments);try{const D=window.DUEL_EN;if(!D)return r;const a=moi?D.A:D.B,b=moi?D.B:D.A;if(!a||!b)return r;const now=performance.now(),seq=(c&&c.seq)||[];
  const pieds=seq.some(k=>/^(k|bal|ret)/.test(k)),g=geste496(a.f);const clip='mx:'+(g||(seq.length>=4?CMB496.long:pieds?CMB496.mixte:CMB496.poings));
  a.cmb496={clip,t:now+1350,d:1.35,n:now|0};b.rx496={clip:'mx:'+CMB496.rx[seq.length>=4?0:pieds?1:2],t:now+1100,d:1.05,n:now|0}}catch(e){}return r}}
