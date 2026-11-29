
// ===== p435 : les sols ne se répètent plus en carreaux. Les textures de sol (roche, terre, coulées, détail du relief) étaient
// posées en tuiles régulières : de près, on voyait le même motif revenir. Chaque lecture se mélange maintenant à une copie
// tournée et agrandie d'elle-même, dans une proportion qui varie lentement sur le terrain : le motif ne revient plus. =====
{const FN='vec4 aT435(sampler2D s,vec2 u){vec2 v=mat2(.8,-.6,.6,.8)*u*.37+vec2(.173,.531);float n=sin(u.x*.071+sin(u.y*.053)*2.3)*.5+.5;float m=sin(u.y*.067+sin(u.x*.049)*1.9)*.5+.5;return mix(texture2D(s,u),texture2D(s,v),.25+.5*n*m);}\n';
 const RE=/texture2D\(\s*(det|gR|tS|tF|tR|tH|st305|t)\s*,\s*((?:vP\.xz|uv|p\.(?:zy|xz|xy))[^)]*)\)/g;
 const fix=src=>{if(typeof src!=='string'||src.indexOf('void main')<0)return src;RE.lastIndex=0;if(!RE.test(src))return src;RE.lastIndex=0;
  if(/aT435/.test(src))return src;let out=src.replace(RE,(m,a,b)=>'aT435('+a+','+b+')');const u=out.indexOf('aT435(');const re2=/\n\s*(?:highp\s+|mediump\s+|lowp\s+)?(?:vec[234]|float|void|mat[234]|int|bool)\s+\w+\s*\([^;{]*\)\s*\{/g;let i=out.indexOf('void main'),m;while((m=re2.exec(out))&&m.index<u)i=m.index;if(i>u)i=out.indexOf('void main');return out.slice(0,i)+'\n'+FN+out.slice(i)};
 [window.WebGLRenderingContext,window.WebGL2RenderingContext].forEach(C=>{if(!C||C.prototype.ss435)return;const o=C.prototype.shaderSource;C.prototype.ss435=1;
  C.prototype.shaderSource=function(sh,src){try{if(this.getShaderParameter(sh,this.SHADER_TYPE)===this.FRAGMENT_SHADER)src=fix(src)}catch(e){}return o.call(this,sh,src)}})}
