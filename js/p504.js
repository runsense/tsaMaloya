// ===== p504 : en vie de personnage (embuscade, défense du camp), le chef du groupe — le roi des Hauts — ne ressemble plus à ses
// guerriers : il porte une couronne de plumes et de fibres, une cape rouge sur les épaules, et un anneau doré au sol le désigne.
// (Les rois marrons portaient, d'après les récits, des marques de rang : 🗣 tradition orale ; la forme exacte est imaginée 🎮.) =====
function insigne504(o){try{if(!o||!o.root||o.root.userData.ins504)return;o.root.userData.ins504=1;let H=null,N=null;o.root.traverse(b=>{if(b.isBone){if(!H&&/head$/i.test(b.name))H=b;if(!N&&/(spine2|neck)$/i.test(b.name))N=b}});
 const g=new THREE.Group();const or=new THREE.MeshLambertMaterial({color:0xd8a838,emissive:0x3a2400});
 const an=new THREE.Mesh(new THREE.TorusGeometry(.105,.022,6,18),or);an.rotation.x=Math.PI/2;g.add(an);
 const pl=new THREE.MeshLambertMaterial({color:0xf2ead6,side:THREE.DoubleSide}),pr=new THREE.MeshLambertMaterial({color:0x7a2a1a,side:THREE.DoubleSide});
 for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const f=new THREE.Mesh(new THREE.PlaneGeometry(.05,.22),i%2?pr:pl);f.position.set(Math.sin(a)*.1,.11,Math.cos(a)*.1);f.rotation.set(-Math.cos(a)*.25,a,0);f.rotation.order='YXZ';f.rotation.y=a;f.rotation.x=-.25;g.add(f)}
 if(H){const s=1/Math.max(1e-3,H.getWorldScale(new THREE.Vector3()).y);g.scale.setScalar(s);g.position.y=.14*s;H.add(g)}else{g.position.y=1.85;o.root.add(g)}
 // la cape
 const cp=new THREE.Mesh(new THREE.CylinderGeometry(.16,.34,.85,12,1,true,Math.PI*.15,Math.PI*1.7),new THREE.MeshLambertMaterial({color:0x9a2a1e,side:THREE.DoubleSide}));
 if(N){const s=1/Math.max(1e-3,N.getWorldScale(new THREE.Vector3()).y);cp.scale.setScalar(s);cp.position.set(0,-.3*s,-.04*s);cp.rotation.y=Math.PI;N.add(cp)}else{cp.position.set(0,1.05,-.05);o.root.add(cp)}
 // l'anneau au sol
 const ri=new THREE.Mesh(new THREE.RingGeometry(.5,.62,32),new THREE.MeshBasicMaterial({color:0xe8be5a,transparent:true,opacity:.7,side:THREE.DoubleSide,depthWrite:false}));ri.rotation.x=-Math.PI/2;ri.position.y=.04;ri.renderOrder=3;o.root.add(ri)}catch(e){}}
function estRoi504(o){try{const V=VP;if(!V||!o)return false;if(V.G&&o.p&&o.p===V.G.chef)return true;const p=o.p;return !!(p&&(p.roi||/^roi/i.test(p.role||'')||/roi des hauts/i.test(p.titre||'')))}catch(e){return false}}
{const v0=vpModele;vpModele=function(o){const r=v0.apply(this,arguments);let n=0;const w=()=>{if(++n>60)return;if(o.root){if(estRoi504(o))insigne504(o)}else setTimeout(w,300)};setTimeout(w,300);return r}}
