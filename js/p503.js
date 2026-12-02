// ===== p503 : dans le Ti-Train, quand on arrive au pied de la falaise ou dans les tunnels, une photographie ancienne de la vraie
// ligne apparaît dans un coin, quelques secondes, comme une carte qu'on vous tend : ce que le jeu montre, et ce qui était. =====
function arch503(k){try{if(typeof ARCH503==='undefined'||!ARCH503[k])return;const box=document.getElementById('trn452');if(!box)return;const L=ARCH503[k],a=L[Math.floor(Math.random()*L.length)];
 const o=document.createElement('div');o.style.cssText='position:absolute;right:16px;top:56px;width:min(230px,38vw);background:#efe6d2;padding:7px 7px 6px;box-shadow:0 8px 24px #000a;transform:rotate(2deg) translateX(120%);transition:transform .8s ease-out;z-index:5;pointer-events:none;color:#2a2116;font:italic 11px/1.3 Georgia,serif';
 o.innerHTML='<img src="'+a[0]+'" style="display:block;width:100%;filter:sepia(.3)"><div style="margin-top:4px">'+a[1]+'</div>';box.appendChild(o);
 requestAnimationFrame(()=>requestAnimationFrame(()=>o.style.transform='rotate(2deg) translateX(0)'));setTimeout(()=>{o.style.transform='rotate(2deg) translateX(130%)';setTimeout(()=>o.remove(),900)},7500)}catch(e){}}
