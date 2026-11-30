
// ===== p451 : on ne lance plus le jeu à moitié chargé =====
// Défaut vu au lancement : pendant le chargement, les boutons de l'écran d'accueil répondaient déjà. En lançant tout de suite,
// les personnages 3D et les sons n'étaient pas encore là : le jeu montrait ses formes de secours (des cônes, des silhouettes),
// comme une ancienne version. Maintenant, l'accueil attend que la page, les sons et les personnages principaux soient prêts,
// et dit où en est le chargement (au plus 40 s : passé ce délai, on peut lancer quand même).
(function(){const st=document.createElement('style');st.textContent='body:not(.pret451) #ecran button,body:not(.pret451) #ecran .bt{pointer-events:none!important;opacity:.4!important;filter:grayscale(.6)}#ch451{position:fixed;left:50%;bottom:max(18px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:99999;background:#1d1a16ee;border:1px solid #8a7450;border-radius:10px;padding:8px 14px;color:#f2ead6;font:13px system-ui;min-width:260px;text-align:center}#ch451 .b{height:6px;background:#0007;border-radius:3px;margin-top:6px;overflow:hidden}#ch451 .b i{display:block;height:6px;width:0;background:#e8be5a;transition:width .3s}';(document.head||document.documentElement).appendChild(st)})();
(function(){const PRINC=['jeune_pagne','femme_drapee','vieux','vieille','homme_chemise','p7_colon','colone','pretre','femme_travail','indien'];let fait=0,total=PRINC.length+2,fini=false;
 const box=()=>{let d=document.getElementById('ch451');if(!d&&document.body){d=document.createElement('div');d.id='ch451';d.innerHTML='<span class="t">Chargement de l’île…</span><div class="b"><i></i></div>';document.body.appendChild(d)}return d};
 const maj=t=>{const d=box();if(!d)return;d.querySelector('.t').textContent=t||('Chargement des personnages et des sons… '+Math.round(fait/total*100)+' %');const I=d.querySelector('i');I.classList.remove('ind');I.style.transform='';I.style.width=Math.round(fait/total*100)+'%'};
 const pret=()=>{if(fini)return;fini=true;document.body.classList.add('pret451');const d=box();if(d){maj('L’île est prête.');setTimeout(()=>d.remove(),900)}};
 const attendSons=()=>new Promise(ok=>{const t0=performance.now();(function v(){try{if(typeof SON193!=='undefined'&&Object.keys(SON193).length>20)return ok()}catch(e){}if(performance.now()-t0>30000)return ok();setTimeout(v,300)})()});
 const go=()=>{maj();const pageOK=new Promise(ok=>{if(document.readyState==='complete')ok();else addEventListener('load',()=>ok())}).then(()=>{fait++;maj()});
  const sons=attendSons().then(()=>{fait++;maj()});
  const mods=PRINC.map(m=>{try{return Promise.resolve(p3Charge(m)).catch(()=>{}).then(()=>{fait++;maj()})}catch(e){fait++;return Promise.resolve()}});
  Promise.race([Promise.all([pageOK,sons,...mods]),new Promise(ok=>setTimeout(ok,40000))]).then(pret)};
 if(document.body)go();else addEventListener('DOMContentLoaded',go)})();
// ===== (p451, suite) le riz cultivé à Bourbon, avant la canne =====
try{Object.assign(EV,{riz451:{tag:'Archive',an:'XVIIIᵉ siècle',si:()=>S&&S.year>=1715&&S.year<1815&&!(S.done&&S.done.riz451),t:'Les rizières de Saint-Paul',
 b:'Autour de l’étang de Saint-Paul et dans les bas humides, on a planté du riz : des grains venus de Madagascar et de l’Inde. Pilé au pilon, vanné sur le saisie, il nourrit les familles et les esclaves. Mais il n’en vient jamais assez : chaque année, des navires vont en chercher à Madagascar.',
 v:'Bourbon a cultivé son riz pendant plus d’un siècle, avant que la canne ne prenne les terres.',
 h:'✅ Le riz est introduit à Bourbon au XVIIIᵉ siècle (graines de Madagascar et de l’Inde) ; des rizières sont mentionnées notamment autour de Saint-Paul. ✅ En 1822, l’île en produit encore environ 2 372 tonnes, mais en importe déjà 1 818 de Madagascar et des Indes (chiffres rapportés par Lettres Océan, « La bataille du riz »). ✅ Tout le XVIIIᵉ siècle, Madagascar ravitaille les Mascareignes en riz et en bœufs (Foulpointe, Tamatave). ✅ Après 1815, la canne à sucre gagne les terres basses : la culture du riz recule jusqu’à presque disparaître, et l’île vit du riz importé — environ 50 kg par habitant et par an aujourd’hui. ✅ Depuis 2019, des riziculteurs péi tentent de la relancer.',
 o:[{n:'Planter du riz dans les bas',d:'Vivres +2.',fx:{vivres:2}},{n:'Acheter le riz de Madagascar',d:'Vivres +1, la colonie +1.',fx:{vivres:1,ami:1}}]}})}catch(e){}
