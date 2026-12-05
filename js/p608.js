// ===== p608 : la carte ne clignote plus le long des côtes =====
// La bande d'écume qui fait le tour de l'île (p148) était posée à 8 mm au-dessus du niveau zéro, là où le terrain du rivage est
// lui aussi à zéro, et sa houle la faisait monter et descendre de ±12 mm : à chaque image, elle passait au-dessus puis au-dessous
// du sol du rivage — le trait de côte scintillait. On la pose plus haut, sa houle ne descend plus sous sa base, et elle est
// dessinée avec un décalage de profondeur (elle gagne toujours contre le sol qu'elle touche).
{const b0=typeof houleBatir148==='function'?houleBatir148:null;if(b0){houleBatir148=function(){const m=b0.apply(this,arguments);try{if(m&&m.geometry){const P=m.geometry.attributes.position;for(let i=0;i<P.count;i++)P.setY(i,.035);P.needsUpdate=true;
  const mt=m.material;mt.polygonOffset=true;mt.polygonOffsetFactor=-2;mt.polygonOffsetUnits=-6;mt.depthWrite=false;
  if(mt.vertexShader&&!mt.p608){mt.vertexShader=mt.vertexShader.replace('p.y+=sin(uv.y*18.-t*1.6+uv.x*40.)*.012*force*(1.-uv.y);','p.y+=(sin(uv.y*18.-t*1.6+uv.x*40.)+1.)*.006*force*(1.-uv.y);');mt.p608=1;mt.needsUpdate=true}}}catch(e){console.warn('p608',e)}return m}}}
