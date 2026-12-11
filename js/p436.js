
// ===== p436 : les gestes des personnages des contes. Leur « assis » n'était pas une pose assise : c'était le même geste que
// « poser » (une révérence penchée, le bassin reste haut). Mesuré sur tous les modèles le 29/11 : Grand-mère Kal, Madame
// Desbassyns, Sitarane et Ti Jean étaient touchés ; Grand Diab n'avait que marcher et courir. Ils ont le même squelette que les
// gens de l'île : ils reçoivent donc les vrais gestes du gramoun (s'asseoir, assis, dormir, offrande, kayamb…), la hauteur du
// bassin convertie à leur taille et à leurs repères. =====
const DON436={cibles:['conte_kal','conte_tijean','conte_desbassayns','conte_sitarane','conte_grandiab'],src:'vieux',clips:null,r:null,att:null};
function rep436(sc){sc.updateMatrixWorld(true);let H=null;sc.traverse(o=>{if(o.isBone&&o.name==='Hips'&&!H)H=o});if(!H)return null;const P=H.parent,pw=new THREE.Vector3(),ps=new THREE.Vector3(),q=new THREE.Quaternion();P.matrixWorld.decompose(pw,q,ps);const hw=H.getWorldPosition(new THREE.Vector3()).y;return {py:pw.y,s:ps.y,hw}}
function donneur436(){if(DON436.att)return DON436.att;DON436.att=p3Charge(DON436.src).then(()=>p3i436(DON436.src)).then(X=>{DON436.r=rep436(X.g.scene);DON436.clips=X.g.animations;return DON436}).catch(()=>null);return DON436.att}
const p3i436=p3Instance;
p3Instance=function(n){const pr=p3i436(n);if(!DON436.cibles.includes(n))return pr;return pr.then(X=>donneur436().then(D=>{try{if(!D||!D.clips||!D.r)return X;const T=rep436(X.g.scene);if(!T)return X;const d=D.r,kw=T.hw/d.hw;
  const doublon=a=>{const v=new Set();return a.tracks.some(t=>{if(v.has(t.name))return true;v.add(t.name);return false})};/* v644 : « Ti Jean marche en écartant les mains » (l'auteur) — sa marche à lui avait trois pistes pour chaque bras (dont une en croix) : un geste aux pistes en double cède la place à celui du gramoun */const garde=X.g.animations.filter(a=>a.name!=='assis'&&!(doublon(a)&&D.clips.some(c=>c.name===a.name)));const noms=new Set(garde.map(a=>a.name));
  D.clips.forEach(c=>{if(noms.has(c.name))return;const cl=c.clone();cl.tracks=cl.tracks.filter(t=>/\.quaternion$/.test(t.name)||t.name==='Hips.position');cl.tracks.forEach(t=>{if(t.name!=='Hips.position')return;const v=t.values;for(let i=0;i<v.length;i+=3){v[i]=kw*d.s*v[i]/T.s;v[i+1]=(kw*(d.py+d.s*v[i+1])-T.py)/T.s;v[i+2]=kw*d.s*v[i+2]/T.s}});garde.push(cl)});
  X.g.animations=garde}catch(e){}return X}))};
