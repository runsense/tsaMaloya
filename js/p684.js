// ===== p684 : plus d'alternance marche / debout qui fait glisser le personnage sur une petite bosse (13/12) =====
// Remarque de l'auteur (capture : Mussard sur une petite butte, debout, qui avance quand même) : « il alterne toujours, glissade,
// comme ça sur petite butte ».
// Cause : p630 met debout quiconque « marche » sans avancer pendant 3 images de suite. Sur une bosse, le héros était tenu une image
// sur deux par la pente (lue sur le seul pas de l'image, quelques centimètres) : il passait debout, repartait, repassait debout…
// et chaque changement lançait un fondu de 0,3 s — on le voyait glisser, raide, sans pas.
// Désormais : il faut rester sur place 0,3 s pour se mettre debout, et avoir de nouveau avancé de 8 cm pour reprendre la marche
// (plus de bascule image par image) ; et p287 lit la pente sur 0,35 m devant soi (v675), si bien qu'une petite bosse ne bloque plus.
surPlace630=function(o,c){if(!/^(marche|course)$/.test(c||'')){if(o){o.t684=null;o.d684=0;o.l684=null}return c}const x=o.x!=null?o.x:o.root&&o.root.position.x,z=o.z!=null?o.z:o.root&&o.root.position.z;if(x==null)return c;
 const now=performance.now(),l=o.l684;o.l684=[x,z];const d=l?Math.hypot(l[0]-x,l[1]-z):0;if(o.t684==null)o.t684=now;if(!l)return c;
 if(d>1e-4)o.t684=now;
 if(o.d684){o.a684=(o.a684||0)+d;if(o.a684<.08)return 'repos_debout';o.d684=0;return c}
 if(now-o.t684>300){o.d684=1;o.a684=0;return 'repos_debout'}return c};
