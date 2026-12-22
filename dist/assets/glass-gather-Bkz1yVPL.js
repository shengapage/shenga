import{M as J,T as le,aF as ue,U as E}from"./core-CEshDm1A.js";const u={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},he=120,fe=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,ce=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px
uniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    // (A box of room around what was pressed lets the picture go softly, over its room: light
    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)
    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,y=.19;function pe(r,t,f,l){const p=e=>e*r*Math.exp(-e/f)+t*Math.exp(-2*e/f);if(r*f/Math.E+t*Math.exp(-96/f)<y)return 0;if(p(l)>=y)return l;let o=Math.min(f,l);if(p(o)<y)return o;let n=l;for(let e=0;e<24;e++){const a=(o+n)/2;p(a)>=y?o=a:n=a}return n}let M;function Q(){if(M!==void 0)return M;M=null;const r=document.createElement("canvas"),t=r.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),f=document.createElement("canvas"),l=f.getContext("2d");if(!t||!l)return null;const p=(d,x)=>{const c=t.createShader(d);return c?(t.shaderSource(c,x),t.compileShader(c),c):null},o=p(t.VERTEX_SHADER,fe),n=p(t.FRAGMENT_SHADER,ce),e=t.createProgram();if(!o||!n||!e)return null;if(t.attachShader(e,o),t.attachShader(e,n),t.linkProgram(e),!t.getProgramParameter(e,t.LINK_STATUS)){for(const d of[o,n])t.getShaderParameter(d,t.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",t.getShaderInfoLog(d));return null}t.useProgram(e),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);const a=t.getAttribLocation(e,"aPos");t.enableVertexAttribArray(a),t.vertexAttribPointer(a,2,t.FLOAT,!1,0,0),t.uniform1i(t.getUniformLocation(e,"uPage"),0);const s={};for(const d of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR","uKeepSoft"])s[d]=t.getUniformLocation(e,d);return r.setAttribute("aria-hidden","true"),r.setAttribute("data-glass-skip",""),r.setAttribute("data-glass-gather",""),r.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",r.addEventListener("webglcontextlost",()=>{g==null||g.end(),M=null}),M={canvas:r,gl:t,at:s,tex:null,tw:0,th:0,picture:f,ctx:l},M}let g=null;const I=r=>r*r*(3-2*r);function Z(r,t,f,l){if(!de())return null;const p=J(),o=Q();if(!p||!o)return null;const{canvas:n,gl:e,at:a,picture:s,ctx:d}=o,x=Math.max(120,t.span??u.span),c=x*u.reach,v=Math.max(0,Math.floor(r.x-c)),w=Math.max(0,Math.ceil(t.above??0),Math.floor(r.y-c)),C=Math.min(innerWidth,Math.ceil(r.x+c)),L=Math.min(innerHeight,Math.ceil(r.y+c)),A=C-v,_=L-w;if(A<8||_<8)return null;const S=Math.min(2,devicePixelRatio||1),W=(g==null?void 0:g.gather)??0;g==null||g.end();const K=i=>{var h;return i.hasAttribute("data-glass-skip")||!!((h=t.skip)!=null&&h.call(t,i))};let P=!1;const U=()=>{P=!1,d.setTransform(S,0,0,S,0,0),d.fillStyle=le(document.body),d.fillRect(0,0,A,_),ue(d,document.body,{origin:{left:v,top:w},region:{left:v,top:w,right:C,bottom:L},skip:K,onStale:()=>void(P=!0)}),e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,s),e.generateMipmap(e.TEXTURE_2D)},ee=()=>document.getAnimations().some(i=>{var R;if(i.playState!=="running")return!1;const h=(R=i.effect)==null?void 0:R.target;if(!h)return!1;for(let T=h;T;T=T.parentElement)if(K(T))return!1;const m=h.getBoundingClientRect();return m.width>0&&m.height>0&&m.right>v&&m.left<C&&m.bottom>w&&m.top<L});s.width=Math.round(A*S),s.height=Math.round(_*S),n.width=s.width,n.height=s.height,n.style.left=`${v}px`,n.style.top=`${w}px`,n.style.width=`${A}px`,n.style.height=`${_}px`,e.viewport(0,0,n.width,n.height),e.activeTexture(e.TEXTURE0),!o.tex||o.tw!==s.width||o.th!==s.height?(o.tex&&e.deleteTexture(o.tex),o.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,o.tex),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texStorage2D(e.TEXTURE_2D,Math.floor(Math.log2(Math.max(s.width,s.height)))+1,e.RGBA8,s.width,s.height),o.tw=s.width,o.th=s.height):e.bindTexture(e.TEXTURE_2D,o.tex),U();let O=performance.now();const G=E(x/600,.25,1),te=.5*c/Math.sqrt(u.tight);e.uniform2f(a.uRes,A,_),e.uniform1f(a.uDpr,S),e.uniform2f(a.uO,r.x-v,r.y-w),e.uniform1f(a.uSpan,x),e.uniform1f(a.uReach,c),e.uniform1f(a.uScale,G),e.uniform1f(a.uWidth,te);const X=u.pull,ae=u.falloff*x,re=(t.haze??u.haze)*G;e.uniform2f(a.uLean,X,u.falloff),e.uniform4f(a.uWave,t.haze??u.haze,u.crest,u.trough,u.wake),e.uniform1f(a.uSplit,u.split);const ne=t.keep&&parseFloat(getComputedStyle(t.keep).borderTopLeftRadius)||0,oe=Math.max(0,t.soft??0);let B="";const H=()=>{var R;const i=(R=t.keep)==null?void 0:R.getBoundingClientRect(),h=i?`${i.left},${i.top},${i.width},${i.height}`:"";if(!i||h===B)return;B=h,e.uniform4f(a.uKeep,i.left+i.width/2-v,i.top+i.height/2-w,i.width/2,i.height/2),e.uniform1f(a.uKeepR,Math.min(i.width/2,i.height/2,ne));const m=t.keep instanceof HTMLElement&&t.keep.offsetWidth?i.width/t.keep.offsetWidth:1;e.uniform1f(a.uKeepSoft,oe*m)};e.uniform4f(a.uKeep,0,0,0,0),e.uniform1f(a.uKeepR,0),e.uniform1f(a.uKeepSoft,0),H();const ie=performance.now();let k=!1,N=()=>{};const b=()=>{k||(k=!0,N(),removeEventListener("scroll",V,{capture:!0}),removeEventListener("resize",b),n.remove(),g===D&&(g=null))},V=()=>{l!=null&&l()||b()},D={end:b,gather:W};g=D;let z=!0;const se=()=>{var Y;if(k)return!1;const i=performance.now();l!=null&&l()||(P?U():i-O>=he&&(O=i,ee()&&U())),(Y=t.keep)!=null&&Y.isConnected&&!(l!=null&&l())&&H();const h=f(i-ie,W,c);if(!h)return b(),!1;D.gather=h.gather;const m=h.ring>0?c:pe(Math.abs(h.gather)*X,Math.abs(h.haze)*re,ae,c);if(m<=0)return z||(z=!0,e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)),!0;z=!1,e.uniform1f(a.uGather,h.gather),e.uniform1f(a.uHaze,h.haze),e.uniform1f(a.uFront,h.front),e.uniform1f(a.uRing,h.ring),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT);const R=Math.max(0,Math.floor((r.x-v-m-1)*S)),T=Math.min(n.width,Math.ceil((r.x-v+m+1)*S)),$=Math.max(0,Math.floor((r.y-w-m-1)*S)),F=Math.min(n.height,Math.ceil((r.y-w+m+1)*S)),q=T-R<n.width||F-$<n.height;return q&&(e.enable(e.SCISSOR_TEST),e.scissor(R,n.height-F,Math.max(0,T-R),Math.max(0,F-$))),e.drawArrays(e.TRIANGLES,0,3),q&&e.disable(e.SCISSOR_TEST),!0};return addEventListener("scroll",V,{capture:!0,passive:!0}),addEventListener("resize",b),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),document.body.appendChild(n),N=p.drive(se),{end:b,canvas:n}}function de(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!J()&&!!Q()}function ge(r,t={}){let f=1;const l=Z(r,t,(p,o,n)=>{if(p<u.in){const c=p/u.in;return f=o+(1-o)*I(c)*c,{gather:f,haze:f,front:0,ring:0}}const e=p-u.in,a=E(e/u.run);if(a>=1)return null;const s=f*Math.max(0,1-e/u.release)**2,d=(u.peek+(1-u.peek)*(1-(1-a)**2.4))*n,x=(1-a)**1.2*I(E(e/u.ramp))*I(E(e/u.ringIn));return{gather:s,haze:s,front:d,ring:x}});return l&&l.end}const j=2;function ve(r,t={}){let f=0,l=0,p=0,o=0,n=!1;const e=Z(r,t,(a,s,d)=>({gather:f,haze:l,front:p*d,ring:o}),()=>n);return e&&{lean:(a,s=a)=>{f=E(a,0,j),l=E(s)},ripple:(a,s)=>{p=E(a),o=E(s,0,j)},still:()=>void(n=!0),end:e.end,canvas:e.canvas}}export{u as G,de as c,ge as g,ve as l};
