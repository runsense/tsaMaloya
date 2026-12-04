// ===== p580 : les plages ont leur couleur — sable noir, sable doré des lagons, galets gris de l'Est =====
// Sur la carte, toute la côte avait la même teinte que la terre (ou celle de la photo satellite, trop grossière pour une plage).
// Le bord de mer, sur une bande de rivage (exagérée, comme le relief, pour se voir à l’échelle de la carte), prend maintenant la couleur de sa plage :
//  · noir : la baie de Saint-Paul (le basalte du Piton des Neiges charrié par la Rivière des Galets), l'Étang-Salé, le Sud sauvage ;
//  · doré et clair : au sud du cap La Houssaye, là où commencent les récifs — Boucan Canot, Saint-Gilles, l'Hermitage, La Saline,
//    Saint-Leu, puis Saint-Pierre et Grande Anse : un sable de corail et de coquillages ;
//  · gris : les galets du Nord et de l'Est, de la Rivière des Galets à Saint-Denis et jusqu'à Sainte-Rose, là où il n'y a pas de récif.
// ✅ Le cap La Houssaye sépare le sable noir de la baie de Saint-Paul et le sable corallien des plages de l'Ouest (Réserve marine).
const PL580=[ // lon, lat, sorte : 0 noir, 1 doré, 2 corail clair, 3 galets gris
 [55.270,-20.995,0],[55.255,-21.005,0],[55.245,-21.012,0],
 [55.226,-21.028,1],[55.221,-21.048,2],[55.222,-21.078,2],[55.238,-21.100,2],[55.262,-21.135,1],[55.285,-21.170,1],[55.300,-21.200,0],
 [55.335,-21.268,0],[55.370,-21.280,0],[55.410,-21.300,0],[55.470,-21.340,2],[55.500,-21.355,1],[55.545,-21.372,1],
 [55.600,-21.378,0],[55.700,-21.370,0],[55.790,-21.300,0],[55.820,-21.200,0],
 [55.790,-21.120,3],[55.720,-21.040,3],[55.640,-20.960,3],[55.560,-20.900,3],[55.480,-20.880,3],[55.400,-20.885,3],[55.330,-20.935,3],[55.290,-20.960,3]];
(function plage580(){const go=()=>{try{if(typeof terr==='undefined'||!terr||!terr.material||!terr.material.fragmentShader||typeof xz!=='function'){setTimeout(go,800);return}
  const m=terr.material;if(m.userData&&m.userData.p580)return;m.userData=m.userData||{};
  const A=PL580.map(([lo,la,s])=>{const [x,z]=xz(lo,la);return new THREE.Vector3(x,z,s)});
  m.uniforms.pl580={value:A};
  const N=A.length,fn=`uniform vec3 pl580[${N}];
vec3 plage580(vec3 C,vec3 P,vec3 Nn){float hm=${(22*(typeof VX!=='undefined'?VX:.0022)).toFixed(5)};if(P.y<=0.||P.y>hm||Nn.y<.82)return C;float best=1e9,sorte=0.;for(int i=0;i<${N};i++){float d=length(P.xz-pl580[i].xy);if(d<best){best=d;sorte=pl580[i].z;}}
 float k=(1.-smoothstep(hm*.45,hm,P.y))*smoothstep(.82,.95,Nn.y);float g=sn(P.xz*60.);vec3 S;
 if(sorte<.5)S=vec3(.16,.15,.15)*(.8+.4*g);else if(sorte<1.5)S=vec3(.86,.74,.5)*(.88+.2*g);else if(sorte<2.5)S=vec3(.93,.88,.74)*(.9+.15*g);else{float gal=sn(P.xz*180.);S=mix(vec3(.42,.42,.41),vec3(.66,.65,.62),gal)*(.85+.25*g);}
 return mix(C,S,k*.9);}
void main(){`;
  let f=m.fragmentShader;if(f.indexOf('void main(){')<0||f.indexOf('float fog=d.r;')<0){setTimeout(go,1500);return}
  f=f.replace('void main(){',fn).replace('float fog=d.r;','C=plage580(C,vP,normalize(vN));float fog=d.r;');m.fragmentShader=f;m.needsUpdate=true;m.userData.p580=1}catch(e){console.warn('p580',e)}};setTimeout(go,2500)})();
