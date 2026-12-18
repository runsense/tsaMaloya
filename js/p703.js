// ===== p703 : parler à n'importe qui (tâche #127) =====
// Demande de l'auteur : « pouvoir discuter avec tout personnage (les esclaves en créole) ».
// Avant, « Discuter » ne servait qu'avec les compagnons, une fois salués. Maintenant, tout personnage à moins de 2,6 m
// (un travailleur des champs, un passant, un domestique, un garde) ouvre le geste « Parler » dans la barre : il se tourne
// vers vous et répond dans une bulle. Qui répond, et comment, dépend de l'époque et de qui il est :
//  · avant 1848, les esclaves (et les marrons) répondent en créole réunionnais, la traduction s'affiche en bas ;
//  · de 1848 aux années 1930, les engagés (Indiens, Chinois, travailleurs) répondent en créole aussi, de leur contrat ;
//  · plus tard, les gens de la rue et des champs parlent créole ; les colons, prêtres, soldats et notables parlent français,
//    et ne répondent pas de la même façon à un colon qu'à un esclave ou un marron.
// 🎮 Les répliques sont écrites pour le jeu ; ✅ les faits qu'elles portent (contrat de cinq ans des engagés, sirdar, coupe
// de la canne, commandeur qui surveille l'atelier) sont ceux des chapitres.
// Graphie du créole : celle des panneaux et des livres d'aujourd'hui (z pour j : « manzé », « zordi »).

// les modèles qu'on fait parler (pas les bêtes, plantes, décors)
const GENS703=/^(jeune_pagne|femme_travail|homme_chemise|femme_drapee|femme_sagaie|vieille|vieux|servante|moraingy|indien|indienne|chinois|enfant_colon|p6_enfant|p7_colon|jeune_colon|colone|commandeur|gouverneur|milicien|soldat_en|pretre|depute1960|pirate1720|mystique|p1a_chasseur|raharianne|capoeira|sk_figurants)/;
const COLON703=/^(p7_colon|jeune_colon|colone|commandeur|gouverneur|milicien|soldat_en|pretre|depute1960)/;
const ENFANT703=/^(enfant_colon|p6_enfant)/;
// [créole, français]
const KR703={
 esclave:[['Bonzour. Mi pé pa arèt, lo komandèr i gèt anou.','Bonjour. Je ne peux pas m’arrêter, le commandeur nous regarde.'],
  ['Dopi granmatin nou lé dan karo.','Depuis le petit matin, nous sommes dans les champs.'],
  ['Lo soir, kan lo travay i fini, nou sant ansanm.','Le soir, quand le travail est fini, nous chantons ensemble.'],
  ['Mon kèr lé lour, mé mi lé touzour la.','Mon cœur est lourd, mais je suis toujours là.'],
  ['Ou la antann ? I di nana inn moun la monté dan lé o.','Tu as entendu ? On dit que quelqu’un est monté dans les Hauts.'],
  ['Manzé lé pa asé, lo ri i ariv pa.','La nourriture ne suffit pas, le riz n’arrive pas.']],
 marron:[['Ou lé ankor la ? Na poin lo tan, bann shasèr i monte.','Tu es encore là ? Pas le temps, les chasseurs montent.'],
  ['Isi lé o, zot i trouv pa nou.','Ici c’est haut, ils ne nous trouvent pas.'],
  ['Nou la ramas brinzèl ek sonz pou manzé.','Nous avons ramassé des brèdes et des songes pour manger.']],
 engage:[['Mon kontra i fini dan sink an.','Mon contrat finit dans cinq ans.'],
  ['Lo bato la amenn amwin dopi Pondichéry.','Le bateau m’a amené de Pondichéry.'],
  ['Lo sirdar i pay pa toultan.','Le sirdar ne paie pas toujours.'],
  ['Granmatin, lo kann ; lo soir, lo kann.','Le matin, la canne ; le soir, la canne.']],
 moun:[['Zordi la koup kann i komans.','Aujourd’hui la coupe de la canne commence.'],
  ['Kosa ou lé la ? Ou lé pa d’isi ?','Qu’est-ce que tu fais là ? Tu n’es pas d’ici ?'],
  ['Lo tan i tourne, siklone i sa ariv.','Le temps tourne, le cyclone va arriver.'],
  ['Alé, mi sava, nana lo travay i atann amwin.','Allez, je m’en vais, il y a du travail qui m’attend.']],
 enfant:[['Ou vé zoué ek nou ?','Tu veux jouer avec nous ?'],['Gèt, mi kour pli vit ki ou !','Regarde, je cours plus vite que toi !']]};
const FR703={
 colonAColon:['Bonjour. La récolte sera bonne si le temps tient.','Le gouverneur a encore fait publier un arrêté.','On dit que des marrons rôdent du côté des Hauts.','Les nouvelles de France mettent des mois à venir.'],
 colonAEsclave:['Que fais-tu là ? Retourne au travail.','Pas de bavardage dans les champs.','Où est ton commandeur ?'],
 apres:['Bonjour. Vous cherchez quelqu’un ?','Il fait chaud aujourd’hui.','Bonne journée à vous.'],
 enfant:['Bonjour ! Vous venez de loin ?','Mon père dit qu’il ne faut pas parler aux inconnus.']};
function nomModele703(root){try{let m=root.userData&&root.userData.m703;if(m)return m;root.traverse(o=>{if(!m&&o.userData&&o.userData.m703)m=o.userData.m703});return m||''}catch(e){return ''}}
// le p3Instance garde le nom du modèle sur la scène (pour savoir qui parle)
{const pi=p3Instance;p3Instance=function(n){const r=pi.apply(this,arguments);if(!r||!r.then)return r;return r.then(X=>{try{if(X&&X.g&&X.g.scene)X.g.scene.userData.m703=String(n)}catch(e){}return X})}}
// le personnage le plus proche qui n'est ni le héros ni un compagnon
function fig703(I){try{if(!I||!I.S3||!I.h)return null;const h=I.h,moi=new Set([h.root].concat((I.cps||[]).map(o=>o.root)).filter(Boolean));let best=null,bd=2.6;
 const voir=o=>{if(!o||moi.has(o)||!o.visible)return;const m=o.userData&&o.userData.m703;if(!m||!GENS703.test(m))return;const p=new THREE.Vector3();o.getWorldPosition(p);const d=Math.hypot(p.x-h.x,p.z-h.z);if(d<bd){bd=d;best={root:o,m,x:p.x,z:p.z,d}}};
 I.S3.children.forEach(o=>{voir(o);if(o.children&&!(o.userData&&o.userData.m703))o.children.forEach(voir)});return best}catch(e){return null}}
function qui703(I,f){let an=1700;try{an=an405(I)}catch(e){}const m=f.m,col=COLON703.test(m),enf=ENFANT703.test(m);let heroCol=false;try{heroCol=colon644(I)}catch(e){}
 if(enf)return /enfant_colon/.test(m)?{fr:'enfant'}:{kr:'enfant'};
 if(col){if(an>=1848)return {fr:'apres'};return {fr:heroCol?'colonAColon':'colonAEsclave'}}
 if(an<1848){const marron=!heroCol&&!!I.C&&/marron/i.test((I.C.t||'')+' '+(I.C.obj||'')+' '+(I.k||''));return {kr:marron?'marron':'esclave'}}
 if(an<1935&&/^(indien|indienne|chinois|homme_chemise|femme_travail|jeune_pagne)/.test(m))return {kr:'engage'};
 return {kr:'moun'}}
const DIT703={};
function parle703(I){const f=fig703(I);if(!f)return 'Personne à qui parler ici.';const q=qui703(I,f);const cle=f.m+':'+(q.kr||q.fr);DIT703[cle]=(DIT703[cle]||0)+1;
 try{f.root.rotation.y=Math.atan2(I.h.x-f.x,I.h.z-f.z)}catch(e){}try{const a=Math.atan2(f.x-I.h.x,f.z-I.h.z);I.h.ang=a;if(I.h.root)I.h.root.rotation.y=a}catch(e){}
 try{geste382('parler',1.6)}catch(e){}
 const o={root:f.root};let bulle,msg;
 if(q.kr){const L=KR703[q.kr],l=L[(DIT703[cle]-1+Math.floor(Math.random()*2))%L.length];bulle='«\u00a0'+l[0]+'\u00a0»';msg='«\u00a0'+l[0]+'\u00a0» — '+tr703(l[1])}
 else{const L=FR703[q.fr],l=L[(DIT703[cle]-1)%L.length];bulle='«\u00a0'+tr703(l)+'\u00a0»';msg=null}
 // la bulle : le créole reste en créole (pas de traduction automatique)
 try{if(q.kr){const t0=window.tr363;window.tr363=s=>s;try{bulleTxt702(o,bulle,4200)}finally{window.tr363=t0}}else bulleTxt702(o,bulle,3600)}catch(e){}
 I.parle703=(I.parle703||0)+1;I.dit703={m:f.m,kr:q.kr||null,fr:q.fr||null,txt:bulle};
 return msg||null}
function tr703(s){try{return typeof tr363==='function'?tr363(s):s}catch(e){return s}}
try{ACT380.parler703={cons:()=>true,n:'Parler',ic:'💬',ok:(c)=>!c.cp&&!!fig703(c.I),f:(c)=>parle703(c.I)};if(!ORD380.includes('parler703')){const i=ORD380.indexOf('saluer');ORD380.splice(i>=0?i:ORD380.length-1,0,'parler703')}}catch(e){}
try{Object.assign(window.TR363=window.TR363||{},{'Parler':'Talk','Personne à qui parler ici.':'Nobody to talk to here.',
 'Bonjour. Je ne peux pas m’arrêter, le commandeur nous regarde.':'Hello. I can’t stop, the overseer is watching us.',
 'Depuis le petit matin, nous sommes dans les champs.':'We have been in the fields since first light.',
 'Le soir, quand le travail est fini, nous chantons ensemble.':'In the evening, when work is done, we sing together.',
 'Mon cœur est lourd, mais je suis toujours là.':'My heart is heavy, but I am still here.',
 'Tu as entendu ? On dit que quelqu’un est monté dans les Hauts.':'Did you hear? They say someone went up into the Hauts.',
 'La nourriture ne suffit pas, le riz n’arrive pas.':'There is not enough food, the rice is not coming.',
 'Tu es encore là ? Pas le temps, les chasseurs montent.':'Still here? No time, the hunters are coming up.',
 'Ici c’est haut, ils ne nous trouvent pas.':'It is high up here, they cannot find us.',
 'Nous avons ramassé des brèdes et des songes pour manger.':'We gathered greens and taro to eat.',
 'Mon contrat finit dans cinq ans.':'My contract ends in five years.',
 'Le bateau m’a amené de Pondichéry.':'The ship brought me from Pondicherry.',
 'Le sirdar ne paie pas toujours.':'The sirdar does not always pay.',
 'Le matin, la canne ; le soir, la canne.':'In the morning, cane; in the evening, cane.',
 'Aujourd’hui la coupe de la canne commence.':'The cane harvest starts today.',
 'Qu’est-ce que tu fais là ? Tu n’es pas d’ici ?':'What are you doing here? You are not from here?',
 'Le temps tourne, le cyclone va arriver.':'The weather is turning, the cyclone is coming.',
 'Allez, je m’en vais, il y a du travail qui m’attend.':'Right, I am off, there is work waiting for me.',
 'Tu veux jouer avec nous ?':'Do you want to play with us?','Regarde, je cours plus vite que toi !':'Look, I run faster than you!',
 'Bonjour. La récolte sera bonne si le temps tient.':'Good day. The harvest will be good if the weather holds.',
 'Le gouverneur a encore fait publier un arrêté.':'The governor has issued another decree.',
 'On dit que des marrons rôdent du côté des Hauts.':'They say maroons are prowling up in the Hauts.',
 'Les nouvelles de France mettent des mois à venir.':'News from France takes months to arrive.',
 'Que fais-tu là ? Retourne au travail.':'What are you doing here? Back to work.',
 'Pas de bavardage dans les champs.':'No chatter in the fields.','Où est ton commandeur ?':'Where is your overseer?',
 'Bonjour. Vous cherchez quelqu’un ?':'Hello. Are you looking for someone?','Il fait chaud aujourd’hui.':'It is hot today.',
 'Bonne journée à vous.':'Have a good day.','Bonjour ! Vous venez de loin ?':'Hello! Have you come far?',
 'Mon père dit qu’il ne faut pas parler aux inconnus.':'My father says not to talk to strangers.'})}catch(e){}
