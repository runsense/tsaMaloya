// ===== p592 : le coup final se VOIT, et chacun a le sien =====
// « L'enchaînement visuel n'y était pas, tous étaient pareils » : en 3D, le coup final rejouait les mêmes petits coups de bras
// calculés pour tout le monde. Maintenant chaque pas du coup final joue un mouvement capté propre à sa famille (la rafale du boxeur,
// la balayette et le coup retourné du capoeiriste, les trois coups d'arme, le bond qui retombe…), et le vaincu encaisse chaque coup.
const FINMX592={'L’enchaînement final':['Quad_Punch','Knee_Jabs_To_Uppercut','Uppercut_Jab'],'Balayette et coup retourné':['Leg_Sweep','Chapa-Giratoria','Hurricane_Kick'],
 'Trois coups d’arme':['Two_Hand_Club_Combo','Bayonet_Stab','Two_Hand_Club_Combo'],'Soulevé et plaqué':['Knee_Jabs_To_Uppercut','Big_Hit_To_Head'],
 'Le bond qui retombe':['Saut_Genou','Flying_Knee_Punch_Combo'],'La force de l’esprit':['Mutant_Punch','Elbow_Punch'],'Brûlé par le feu':['Mutant_Punch'],
 'Le croc-en-jambe de Ti Jean':['Leg_Sweep','Cross_Punch']};
{const f0=fin377pas;fin377pas=function(G,Wn,L,dt){try{const Q=G.seq;if(Q&&G.si!==G.si592){G.si592=G.si;const S=Q.p[G.si];if(S){const L0=FINMX592[Q.titre]||(/arme|sabre|sagaie/i.test(Q.titre)?FINMX592['Trois coups d’arme']:['Quad_Punch','Uppercut_Jab']);
   const cl=L0[G.si%L0.length],now=performance.now(),d=Math.max(.7,Math.min(1.6,(S.t||.4)*3));Wn.cmb496={clip:'mx:'+cl,t:now+d*1000,d,n:now|0};
   if(L)L.rx496={clip:'mx:'+(G.si===Q.p.length-1?'Big_Hit_To_Head':G.si%2?'Hit_To_Body':'Medium_Hit_To_Head'),t:now+d*1000+150,d:Math.max(.6,d*.8),n:(now|0)+1}}}}catch(e){}return f0.apply(this,arguments)}}
