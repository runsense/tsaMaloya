// ===== p499 : dans le songe du curé, chaque tableau qui a son image devient un puzzle. Les pièces sont mélangées ; on en
// échange deux en cliquant l'une puis l'autre. Quand la scène est reconstituée, elle s'anime (la lumière glisse, les bougies
// scintillent, la caméra avance lentement), puis viennent le texte et ce que ressent le curé. =====
function puzzle499(box,src,fini){const N=3,W=Math.min(600,(box.clientWidth||560)),H=Math.round(W*616/1104),cw=W/N,ch=H/N;
 const z=document.createElement('div');z.style.cssText='position:relative;width:'+W+'px;max-width:100%;height:'+H+'px;margin:0 auto 8px;border-radius:6px;overflow:hidden;background:#000;user-select:none';
 const info=document.createElement('div');info.style.cssText='text-align:center;font:13px system-ui;opacity:.8;margin:0 0 6px';info.textContent='Reconstituez la scène : cliquez une pièce, puis celle avec qui l’échanger.';box.appendChild(info);box.appendChild(z);
 let ord=[...Array(N*N).keys()];do{ord.sort(()=>Math.random()-.5)}while(ord.every((v,i)=>v===i));let sel=-1,coups=0;
 const P=[];const draw=()=>{P.forEach((p,i)=>{const v=ord[i],x=v%N,y=Math.floor(v/N);p.style.backgroundPosition=(-x*cw)+'px '+(-y*ch)+'px';p.style.outline=i===sel?'3px solid #e8be5a':'1px solid #0006'})};
 for(let i=0;i<N*N;i++){const p=document.createElement('div');p.style.cssText='position:absolute;left:'+(i%N*cw)+'px;top:'+(Math.floor(i/N)*ch)+'px;width:'+cw+'px;height:'+ch+'px;background-image:url('+src+');background-size:'+W+'px '+H+'px;cursor:pointer;transition:filter .2s;outline-offset:-2px';
  p.onclick=()=>{if(sel<0){sel=i}else if(sel===i){sel=-1}else{[ord[sel],ord[i]]=[ord[i],ord[sel]];sel=-1;coups++;try{if(typeof bip==='function')bip(660,.05)}catch(e){}}draw();if(ord.every((v,k)=>v===k))gagne()};z.appendChild(p);P.push(p)}
 draw();
 /* v524 : on peut toujours passer le puzzle, ou regarder l'image entière un instant */
 const bar=document.createElement('div');bar.style.cssText='display:flex;gap:8px;justify-content:center;margin:0 0 6px';
 const bA=document.createElement('button');bA.className='bt sec';bA.textContent='👁 Voir l’image';const bP=document.createElement('button');bP.className='bt sec';bP.textContent='Passer ⏭';bar.appendChild(bA);bar.appendChild(bP);box.appendChild(bar);
 let ap=null;bA.onclick=()=>{if(ap)return;ap=document.createElement('div');ap.style.cssText='position:absolute;inset:0;background:url('+src+') center/cover;z-index:2;transition:opacity .4s';z.appendChild(ap);setTimeout(()=>{if(ap){ap.style.opacity=0;setTimeout(()=>{ap&&ap.remove();ap=null},400)}},1800)};
 let fait=false;bP.onclick=()=>{if(fait)return;bar.remove();gagne()};
 function gagne(){if(fait)return;fait=true;try{bar.remove()}catch(e){}info.textContent='La scène est reconstituée ('+coups+' échanges).';z.innerHTML='';const img=document.createElement('div');img.style.cssText='position:absolute;inset:-6%;background:url('+src+') center/cover;animation:kb499 16s ease-in-out infinite alternate';z.appendChild(img);
  const lum=document.createElement('div');lum.style.cssText='position:absolute;inset:0;background:linear-gradient(105deg,transparent 30%,rgba(255,230,170,.35) 45%,transparent 60%);background-size:250% 100%;animation:lu499 6s linear infinite;mix-blend-mode:screen';z.appendChild(lum);
  for(let k=0;k<26;k++){const s=document.createElement('i');s.style.cssText='position:absolute;width:4px;height:4px;border-radius:50%;background:#ffd27a;box-shadow:0 0 8px 3px #ffb84a;left:'+(Math.random()*100)+'%;top:'+(55+Math.random()*40)+'%;opacity:.0;animation:sc499 '+(1.5+Math.random()*2)+'s ease-in-out '+(Math.random()*2)+'s infinite alternate';z.appendChild(s)}
  setTimeout(fini,900)}}
{const st=document.createElement('style');st.textContent='@keyframes kb499{from{transform:scale(1) translate(0,0)}to{transform:scale(1.08) translate(-2%,-1%)}}@keyframes lu499{from{background-position:120% 0}to{background-position:-120% 0}}@keyframes sc499{from{opacity:.05}to{opacity:.85}}';document.head.appendChild(st)}
// la vision qui a son image (le pape saint) : l'image, qui vit — zoom lent, lumière qui passe, cierges qui scintillent
const IMG499={};
{const p0=peint276;peint276=function(g,k,W,H,t){try{if(typeof PHOTO499!=='undefined'&&PHOTO499[k]){let im=IMG499[k];if(!im){im=IMG499[k]=new Image();im.src=PHOTO499[k]}if(im.complete&&im.naturalWidth){const z=1.04+.04*Math.sin(t*.12),w=W*z,h=w*im.naturalHeight/im.naturalWidth;g.drawImage(im,(W-w)/2-Math.sin(t*.09)*8,(H-h)/2,w,h);
  const x=((t*.18)%1.6-.3)*W,gr=g.createLinearGradient(x-W*.2,0,x+W*.2,0);gr.addColorStop(0,'rgba(255,230,170,0)');gr.addColorStop(.5,'rgba(255,230,170,.22)');gr.addColorStop(1,'rgba(255,230,170,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
  for(let i=0;i<30;i++){const a=.3+.7*Math.abs(Math.sin(t*2+i*1.7));g.fillStyle='rgba(255,210,120,'+(a*.6)+')';g.beginPath();g.arc((i*97)%W,H*.55+((i*53)%Math.floor(H*.4)),1.6,0,7);g.fill()}return}}}catch(e){}return p0.apply(this,arguments)}}
try{Object.assign(window.TR363=window.TR363||{},{'👁 Voir l’image':'👁 See the picture','Reconstituez la scène : cliquez une pièce, puis celle avec qui l’échanger.':'Rebuild the scene: click a piece, then the one to swap it with.'})}catch(e){}
