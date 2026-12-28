// ===== p718 (v714) : les pas suivent le chemin parcouru =====
// « il donne toujours l'impression de glisser […] comme pour les marches de personnages, tourne pas assez vite pour la distance
// parcourue ou fait des mouvements trop lents » (28/12). Les gestes de marche et de course étaient joués à cadence fixe, quelle que
// soit la vitesse à laquelle le jeu déplaçait le personnage : compagnons qui rattrapent, groupes sur la carte, héros des trajets.
// Pour chaque personnage qui marche : on déroule une fois son geste sur place pour savoir quel chemin ses pieds couvrent par cycle,
// puis, à chaque image, la cadence du geste est réglée sur le chemin que le corps vient réellement de faire.
const PAS718={n:0,obj:new WeakMap()};
function vPas718(root,mx,act){const c=mx.v718||(mx.v718={}),nm=act.getClip().name;if(c[nm]!=null)return c[nm];let v=0;try{const F=[];root.traverse(b=>{if(b.isBone&&/^(Left|Right)Foot$/.test(b.name))F.push(b)});
  if(F.length>=2){const T=act.getClip().duration,t0=act.time,N=64,S=[];for(let s=0;s<=N;s++){act.time=s/N*T;mx.update(0);root.updateMatrixWorld(true);S.push([F[0].getWorldPosition(new THREE.Vector3()),F[1].getWorldPosition(new THREE.Vector3())])}act.time=t0;mx.update(0);
   /* la vitesse du pied quand il est posé (près de son point le plus bas) : en course, il y a des temps de vol où aucun pied ne porte */
   let som=0,nb=0;for(const j of [0,1]){let lo=1e9,hi=-1e9;S.forEach(s=>{lo=Math.min(lo,s[j].y);hi=Math.max(hi,s[j].y)});const seuil=lo+(hi-lo)*.15;for(let s=1;s<S.length;s++){if(S[s][j].y<seuil&&S[s-1][j].y<seuil){som+=Math.hypot(S[s][j].x-S[s-1][j].x,S[s][j].z-S[s-1][j].z)/(T/N);nb++}}}v=nb?som/nb:0}}catch(e){v=0}c[nm]=v;return v}
function pas718(root,mx,o){if(!root||!mx||window.PAS718OFF)return;let st=PAS718.obj.get(root);if(!st){st={p:new THREE.Vector3(),ok:0,a:null,t:0};PAS718.obj.set(root,st)}
 const W=root.getWorldPosition(new THREE.Vector3()),d=st.ok?Math.hypot(W.x-st.p.x,W.z-st.p.z):0;st.p.copy(W);st.ok=1;
 const run=mx._actions.filter(a=>a.isRunning()&&a.getEffectiveWeight()>.3),act=run.find(a=>/^(marche|course)/.test(a.getClip().name));
 if(!act){/* il avance sans marcher : il glissait debout */if(o&&o.clip==='repos_debout'&&typeof incClip287==='function'){const r=run[0];if(r){const dtA=st.a===r?(r.time-st.t)/(r.getEffectiveTimeScale()||1):0;st.a=r;st.t=r.time;if(dtA>0&&dtA<.2){st.g=(st.g||0)*.6+(d/dtA)*.4;if(st.H==null){const bx=new THREE.Box3().setFromObject(root);st.H=bx.max.y-bx.min.y}if(st.H>0&&st.g>st.H*.45){incClip287(o,'marche');PAS718.gl=(PAS718.gl||0)+1}}}}else{st.a=null}return}
 const ts0=act.getEffectiveTimeScale()||1,dtA=st.a===act?(act.time-st.t)/ts0:0;st.a=act;st.t=act.time;if(!(dtA>0&&dtA<.2))return;const v=vPas718(root,mx,act);if(!(v>0))return;
 const cible=Math.max(.45,Math.min(2.6,(d/dtA)/v));if(d/dtA<v*.08)return;/* à l'arrêt ou presque : le jeu change de geste de lui-même */
 act.setEffectiveTimeScale(ts0+(cible-ts0)*.4);PAS718.n++}
// l'incarnation : le héros, ses compagnons, les chasseurs
(function tour718(){try{const I=typeof INC!=='undefined'&&INC;if(I&&I.h){PAS718.tours=(PAS718.tours||0)+1;[I.h].concat(I.cps||[],I.CH||[]).forEach(o=>{if(o&&o.root&&o.mx)pas718(o.root,o.mx,o)})}}catch(e){PAS718.err=String(e&&e.message)}requestAnimationFrame(tour718)})();
// la carte : les groupes en route, les détachements, les gens des films de trajet
if(typeof bat==='function'&&typeof MF!=='undefined'){const b0=bat;bat=function(k){const r=b0.apply(this,arguments);try{const L=MF.L||MF.l||MF.f;const each=f=>{const root=f&&(f.o||f.root),mx=f&&(f.mx||f.mixer);if(root&&mx&&root.visible)pas718(root,mx,null)};if(L){if(Array.isArray(L))L.forEach(each);else if(L instanceof Map)L.forEach(each);else Object.values(L).forEach(each)}}catch(e){}return r}}
window.PAS718=PAS718;
