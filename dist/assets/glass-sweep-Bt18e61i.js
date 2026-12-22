var St=Object.defineProperty;var Pt=(t,e,n)=>e in t?St(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var W=(t,e,n)=>Pt(t,typeof e!="symbol"?e+"":e,n);import{M as Ft,U as O,T as lt,aF as Ct}from"./core-BnnnDq1i.js";import{G as Ze,l as kt}from"./glass-gather-DQBOAzV_.js";const He={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}},mt={colorful:{colors:[[255,186,0],[70,160,255],[180,40,230],[235,90,150],[255,140,80],[120,110,255],[40,190,220]],ahead:[235,90,150],behind:[70,160,255]},green:{colors:[[53,186,0],[40,160,60],[0,196,110],[90,210,40],[0,150,70],[60,200,120],[70,180,20]],ahead:[53,186,0],behind:[0,150,70]},ocean:{colors:[[40,120,255],[20,80,200],[60,150,255],[0,140,220],[30,70,220],[90,130,255],[0,160,230]],ahead:[60,150,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[240,150,40],[240,70,90],[255,120,80],[220,90,200],[235,100,60]],ahead:[255,140,60],behind:[200,60,160]},mono:{colors:[[150,154,162],[120,124,134],[175,178,186],[105,109,118],[140,144,152],[165,168,176],[128,132,140]],ahead:[175,178,186],behind:[100,104,112]}};function Lt(t){for(const e in He)if(He[e]===t)return mt[e];return t}const Pe={colour:.6,blur:.35,trail:.5};function _t(t){const e={...t};return e.strength*=Pe.colour,e.rimStrength*=Pe.colour,e.hairlineOpacity*=Pe.colour,e.gatherGlow*=Pe.colour,e.blur*=Pe.blur,e.blurBehind*=Pe.trail,(t.palette===He.mono||t.palette===mt.mono)&&(e.hairlineOpacity=0),e.palette=Lt(t.palette),e}function Dt(t){const e={type:t,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:He.colorful};return t!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:He.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function pt(t){return t.anticipation+Math.max(t.travel*.6,t.linger+t.rimFade,t.linger+t.hairlineLinger+t.hairlineFade,t.particleLife)}function rt(t,e,n,i){const a=(r,l,h)=>{const o=1-r;return 3*o*o*r*l+3*o*r*r*h+r*r*r};return r=>{if(r<=0)return 0;if(r>=1)return 1;let l=0,h=1;for(let o=0;o<24;o++){const s=(l+h)/2;a(s,t,n)<r?l=s:h=s}return a((l+h)/2,e,i)}}const gt=rt(.22,1,.36,1);let qe=[.22,1,.36,1],ct=gt;function Bt(t){const e=t.easeX1??.22,n=t.easeY1??1,i=t.easeX2??.36,a=t.easeY2??1;return e===.22&&n===1&&i===.36&&a===1?gt:((e!==qe[0]||n!==qe[1]||i!==qe[2]||a!==qe[3])&&(qe=[e,n,i,a],ct=rt(Math.min(Math.max(e,0),1),n,Math.min(Math.max(i,0),1),a)),ct)}const ut=rt(.42,0,.58,1),K=(t,e,n)=>{const i=Math.min(Math.max((n-t)/(e-t),0),1);return i*i*(3-2*i)};function vt(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}const Qe=60,Ut=1.4,zt=.22,It=.5,Ot=100,Nt=.45,qt=.2,Wt=.55;function Ht(t,e,n,i,a,r,l){const h=pt(a),o=Math.min(Math.max(t,0),1)*h,s=o-a.anticipation,R=K(0,Math.max(a.anticipation,.001),o),u=Math.min(Math.max(s/a.travel,0),1),x=Bt(a)(u),M=a.type==="center",z=a.type==="horizontal",L=M?1:Ut,k=e.x+e.w/2,g=e.y+e.h/2,_=Math.min(e.w,e.h)/2,f=z?e.h:e.w,c=M?0:Math.max(0,f/2-_),p=z?Math.PI/2:0,S=Math.cos(p),D=Math.sin(p);let b=0;const N=b*f/2*a.orientation,P=b*a.orientation*Nt,j=p+P,ae=K(0,.45,x),ie=Math.cos(j),fe=Math.sin(j);let H=0;for(let re=0;re<4;re++){const ee=(re&1?n:0)-k-N*S,B=(re&2?i:0)-g-N*D;H=Math.max(H,Math.hypot((ie*ee+fe*B)*L,-fe*ee+ie*B))}const $=H+(a.swell+Qe)*L,E=1-K(qt,Wt,u),Z=_+Math.max(a.launchGap,0),te=s<0?Z+a.inhale*(1-R):Z+($+Ot-Z)*x,Y=Math.min(It*Math.max(a.gatherGlow,0),1),oe=_-a.rimSoftness,ue=H+(a.rimSoftness+a.swell)*L,d=l??vt(),ne=K(0,.1,x);return d.ox=k+N*ne*S,d.oy=g+N*ne*D,d.tilt=p+P*ne,d.spine=c*(1-ae),d.radius=te,d.moved=x,d.squash=1+(L-1)*K(0,.5,x),d.time=o,d.energy=K(0,.05,u)*E,d.swell=a.swell*K(0,.3,x),d.width=n,d.height=i,d.gravity=a.pull*R*(1-K(0,zt,s)),d.glow=s<0?Y*R:(Y+(1-Y)*K(0,.07,u))*E,d.clearRadius=oe+(ue-oe)*ut((s-a.linger)/Math.max(a.rimFade,.01)),d.hairClearRadius=oe+(ue-oe)*ut((s-a.linger-a.hairlineLinger)/Math.max(a.hairlineFade,.01)),d.rim=a.rimStrength*K(0,.1,u)*(1-K(.9,1,o/h)),d.sparkle=K(0,Math.max(a.anticipation,.001)*.35,o),d.flying=Math.max(s,0),d.launched=s>0,d.hasCleared=te>$,d.ring=M,d.sideways=z,d.hold=M?_:0,d}const Ce=7,Gt=new Float32Array(Ce*3),at=(t,e,n)=>{const i=Math.sin(t*e+n)*43758.5453;return i-Math.floor(i)};function Xt(t,e,n,i,a){const r=Math.max(e/2-i,0),l=Math.max(n/2-i,0),h=4*(r+l+.5*Math.PI*i),o=Gt;for(let s=0;s<Ce;s++){const R=at(s,12.9898,1.3),u=at(s,78.233,4.1),x=at(s,39.425,2.7),M=h*(s+.35*R)/Ce+t*(-22+44*u)*(1+2*a),z=h/Ce*(.2+.25*x),L=(.25+.3*a)*Math.sin(t*(1.1+1.2*R)*(1+a)+s*2.4);o[s*3]=M,o[s*3+1]=z,o[s*3+2]=(.2+2.6*u)*(1+L)}return o}const $t=.22,Yt=.3,Ve=(t,e,n)=>{const i=Math.sin(t*12.9898+e*78.233+n*37.719)*43758.5453;return i-Math.floor(i)};function Vt(t){const e=[];for(let n=0;n<Math.round(t.particleCount);n++){const i=n+1,a=l=>i*l%1,r=a(.5497004779);e.push({index:i,column:(a(.7548776662)*2-1)*.92,heading:a(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(a(.8191725134)),drift:15+50*a(.6710436067),sway:3+11*a(.4142135624),swayRate:2.5+3.5*a(.7320508076),twinkleRate:8+12*a(.2360679775),phase:a(.6180339887)*2*Math.PI,life:t.particleLife*(.4+.6*a(.6457513111)),size:t.particleSize*(.55+.45*r*r),brightness:.3+.7*a(.6055512755),hop:.16+.14*a(.1231056256),hopOffset:a(.472135955)})}return e}function Kt(t,e,n,i,a={x:0,y:0,a:0}){const r=.5+.5*Math.sin(e.time*t.twinkleRate+t.phase),l=t.brightness*(.7+.3*r),h=Math.min(Math.max(i.particleSpread,0),1),o=n.x+n.w/2,s=n.y+n.h/2;if(!e.launched){const f=e.time/t.hop+t.hopOffset,c=Math.floor(f),p=f-c,S=K(0,.25,p)*(1-K(.55,1,p)),D=1-K(i.anticipation*.75,i.anticipation,e.time),b=e.sparkle*S*D*l*i.gatherDots;if(e.ring){const d=Ve(t.index,c,1)*2*Math.PI,ne=Math.min(n.w,n.h)/2+i.particleGap+i.particleFlight,ee=ne+Math.max(i.particleReach-ne,0)*Ve(t.index,c,2)-i.particleFlight*p*p;return a.x=o+Math.cos(d)*ee,a.y=s+Math.sin(d)*ee,a.a=b,a}const N=(e.sideways?n.h:n.w)/2,P=(e.sideways?n.w:n.h)/2,j=(Ve(t.index,c,1)*2-1)*(N+24),ae=i.particleGap+i.particleFlight,ie=ae+Math.max(i.particleReach-ae,0)*Ve(t.index,c,2),fe=Math.min(n.w,n.h)/2,H=P+ie,$=Math.min(Math.max(j,-N+fe),N-fe),E=e.sideways?o+H:o+j,Z=e.sideways?s+j:s-H,te=(e.sideways?o+P:o+$)-E,Y=(e.sideways?s+$:s-P)-Z,oe=Math.max(Math.hypot(te,Y),1),ue=i.particleFlight*p*p;return a.x=E+te/oe*ue,a.y=Z+Y/oe*ue,a.a=b,a}const u=(1-K(t.life*.55,t.life,e.flying))*l,x=t.sway*Math.sin(t.swayRate*e.flying+t.phase)*Math.min(e.flying/.25,1);if(e.ring){const f=Math.min(n.w,n.h)/2,c=f+((e.radius-f)*t.pace+t.drift*e.flying)*h,p=Math.cos(t.heading),S=Math.sin(t.heading);return a.x=e.ox+p*c-S*x,a.y=e.oy+S*c+p*x,a.a=u,a}const M=Math.min(n.w,n.h)/2,z=1+$t*e.moved*t.pace*h,L=t.column*(e.sideways?n.h:n.w)/2*z+x,k=(M+(e.radius-M)*t.pace*h)*(1-Yt*t.column*t.column)+t.drift*e.flying*h,g=Math.cos(e.tilt),_=Math.sin(e.tilt);return a.x=e.ox+g*L+_*k,a.y=e.oy+_*L-g*k,a.a=u,a}function it(t){const e=o=>{const s=o/255;return s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)},[n,i,a]=[e(t[0]),e(t[1]),e(t[2])],r=Math.cbrt(.4122214708*n+.5363325363*i+.0514459929*a),l=Math.cbrt(.2119034982*n+.6806995451*i+.1073969566*a),h=Math.cbrt(.0883024619*n+.2817188376*i+.6299787005*a);return[.2104542553*r+.793617785*l-.0040720468*h,1.9779984951*r-2.428592205*l+.4505937099*h,.0259040371*r+.7827717662*l-.808675766*h]}const ot=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,jt=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,Zt=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,Qt=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform float uLight;
uniform vec3 uLumps[${Ce}];
out vec4 outColor;

const float coverZone = ${Qe.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${Ce}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  // the near-white core just behind the front: a glow on a dark screen, a milky ring on a light one
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * (1.0 - uLight) * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    // the edge line leans to white on a dark surface, to near-black on a light one
    vec3 hair = mix(oklabToSRGB(rimLab), mix(vec3(1.0), vec3(0.05), uLight), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,Jt=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,en=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
uniform float uLight;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  // white particles on a dark surface, near-black on a light one
  outColor = vec4(mix(vec3(1.0), vec3(0.05), uLight) * a * cov, a * cov);
}`;function ht(t,e,n){const i=t.createShader(e);if(t.shaderSource(i,n),t.compileShader(i),!t.getShaderParameter(i,t.COMPILE_STATUS))throw new Error(`${e===t.VERTEX_SHADER?"vertex":"fragment"} shader: ${t.isContextLost()?"context lost":t.getShaderInfoLog(i)}`);return i}function Ke(t,e,n){const i=t.createProgram();if(t.attachShader(i,ht(t,t.VERTEX_SHADER,e)),t.attachShader(i,ht(t,t.FRAGMENT_SHADER,n)),t.bindAttribLocation(i,0,"aPos"),t.bindAttribLocation(i,0,"aDot"),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(i)||"link");const a=new Map;return{p:i,loc:l=>(a.has(l)||a.set(l,t.getUniformLocation(i,l)),a.get(l))}}const tn=["uC0","uC1","uC2","uR0","uR1","uR2"],Ae=7;function ft(t){const e=t;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}class nn{constructor(e,n={}){W(this,"gl");W(this,"quad");W(this,"dots");W(this,"main");W(this,"blur");W(this,"copy");W(this,"dot");W(this,"screens",{content:null,revealed:null});W(this,"blank",null);W(this,"sizePt",{w:1,h:1});W(this,"farBlur",-1);W(this,"field",new Float32Array(19));W(this,"dotsSize",0);W(this,"pal",new Float32Array(27));W(this,"palKey",null);W(this,"ahead",new Float32Array(3));W(this,"behind",new Float32Array(3));W(this,"alpha");W(this,"ok");W(this,"scratches",new Map);this.canvas=e,this.alpha=!!n.alpha;const i=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!i,this.gl=i,!i){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Ke(i,ot,Qt),this.blur=Ke(i,ot,jt),this.copy=Ke(i,ot,Zt),this.dot=Ke(i,Jt,en),this.quad=i.createBuffer(),i.bindBuffer(i.ARRAY_BUFFER,this.quad),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),i.STATIC_DRAW),this.dots=i.createBuffer()}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,n,i,a=!1){const r=this.gl,l=r.createTexture();return r.bindTexture(r.TEXTURE_2D,l),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i?r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,i):r.texImage2D(r.TEXTURE_2D,0,r.RGBA,e,n,0,r.RGBA,r.UNSIGNED_BYTE,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,a?r.LINEAR_MIPMAP_LINEAR:r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),a&&r.generateMipmap(r.TEXTURE_2D),l}target(e,n){const i=this.gl,a=this.texture(e,n),r=i.createFramebuffer();return i.bindFramebuffer(i.FRAMEBUFFER,r),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,a,0),{tex:a,fb:r,w:e,h:n}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){const n=this.gl;n.useProgram(e.p),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.drawArrays(n.TRIANGLE_STRIP,0,4)}blurred(e,n,i,a,r){const l=this.gl,h=n/this.sizePt.w,o=a*h,s=Math.max(1,Math.round(o/5)),R=Math.max(1,Math.round(n/s)),u=Math.max(1,Math.round(i/s));let x=r;(!x||x.w!==R||x.h!==u)&&(this.drop(x),x=this.target(R,u));const M=this.scratch(R,u);l.viewport(0,0,R,u),l.bindFramebuffer(l.FRAMEBUFFER,x.fb),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,e),l.useProgram(this.copy.p),l.uniform1i(this.copy.loc("uTex"),0),l.uniform1f(this.copy.loc("uLod"),Math.log2(s)),this.quadDraw(this.copy);const z=o/s;return l.useProgram(this.blur.p),l.uniform1i(this.blur.loc("uTex"),0),l.uniform1f(this.blur.loc("uSigma"),Math.max(z,.01)),l.bindFramebuffer(l.FRAMEBUFFER,M.fb),l.bindTexture(l.TEXTURE_2D,x.tex),l.uniform2f(this.blur.loc("uStep"),1/R,0),this.quadDraw(this.blur),l.bindFramebuffer(l.FRAMEBUFFER,x.fb),l.bindTexture(l.TEXTURE_2D,M.tex),l.uniform2f(this.blur.loc("uStep"),0,1/u),this.quadDraw(this.blur),l.bindFramebuffer(l.FRAMEBUFFER,null),x}scratch(e,n){const i=`${e}x${n}`;let a=this.scratches.get(i);return a||(a=this.target(e,n),this.scratches.set(i,a)),a}setScreen(e,n,i,a,r="content"){if(!this.ok)return;const l=this.gl,{w:h,h:o}=ft(e);this.sizePt.w=n,this.sizePt.h=i;let s=this.screens[r];s&&(s.w!==h||s.h!==o)&&(this.dropScreen(s),s=null),s?(l.bindTexture(l.TEXTURE_2D,s.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,e),l.generateMipmap(l.TEXTURE_2D)):s={sharp:this.texture(h,o,e,!0),near:null,far:null,w:h,h:o},s.near=this.blurred(s.sharp,s.w,s.h,Ae,s.near),s.far=this.blurred(s.sharp,s.w,s.h,Math.max(a,Ae),s.far),this.screens[r]=s,this.farBlur=a}setSize(e,n){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(n,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,n,i,a){if(!this.ok)return;const r=this.screens[e];if(!r)return;const{w:l,h}=ft(n);if(i<0||a<0||i+l>r.w||a+h>r.h)return;const o=this.gl;o.bindTexture(o.TEXTURE_2D,r.sharp),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.texSubImage2D(o.TEXTURE_2D,0,i,a,o.RGBA,o.UNSIGNED_BYTE,n),o.generateMipmap(o.TEXTURE_2D)}reblur(e){if(!this.ok)return;const n=this.screens[e];n&&(n.near=this.blurred(n.sharp,n.w,n.h,Ae,n.near),n.far=this.blurred(n.sharp,n.w,n.h,Math.max(this.farBlur,Ae),n.far))}setBlur(e){if(!(!this.ok||e===this.farBlur)){this.farBlur=e;for(const n of[this.screens.content,this.screens.revealed])n&&(n.far=this.blurred(n.sharp,n.w,n.h,Math.max(e,Ae),n.far))}}clear(){if(!this.ok)return;const e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){const e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,n,i,a,r={}){if(!this.ok)return;const l=this.screens.content;if(!l&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}const h=r.same?l:this.screens.revealed??l,o=this.gl,s=this.canvas.width,R=this.canvas.height;o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,s,R),o.disable(o.BLEND);const u=this.main;o.useProgram(u.p);const x=l?null:this.blankTexture();for(let c=0;c<6;c++){const p=c<3?l:h,S=p?c%3===0?p.sharp:c%3===1?p.near.tex:p.far.tex:x;o.activeTexture(o.TEXTURE0+c),o.bindTexture(o.TEXTURE_2D,S),o.uniform1i(u.loc(tn[c]),c)}o.uniform2f(u.loc("uSize"),this.sizePt.w,this.sizePt.h),o.uniform2f(u.loc("uPx"),s,R);const M=!!e;if(o.uniform1i(u.loc("uLive"),M?1:0),!e){o.uniform1i(u.loc("uRevealed"),0),this.quadDraw(u);return}const z=l?Math.min(Math.max(r.gain??1,0),1):0,L=e.energy*z,k=e.gravity*z,g=this.field;g[0]=e.ox,g[1]=e.oy,g[2]=e.spine,g[3]=e.radius,g[4]=e.squash,g[5]=e.time,g[6]=L,g[7]=e.swell,g[8]=e.width,g[9]=e.height,g[10]=k,g[11]=e.glow,g[12]=e.clearRadius,g[13]=e.rim,g[14]=e.tilt,g[15]=e.ring?1:0,g[16]=e.hold,g[17]=e.launched?1:0,g[18]=e.hairClearRadius,o.uniform1fv(u.loc("uF"),g);const _=L>0;o.uniform1i(u.loc("uContent"),e.hasCleared?0:1),o.uniform1i(u.loc("uRevealed"),e.launched?1:0),o.uniform1i(u.loc("uLens"),_||k>0?1:0),o.uniform1i(u.loc("uSame"),r.same||h===l?1:0),o.uniform1i(u.loc("uRound"),r.round?1:0),o.uniform1f(u.loc("uFloor"),Math.min(Math.max(r.floor??(this.alpha?0:1),0),1)),o.uniform1f(u.loc("uRelease"),Math.max(r.release??0,0)),o.uniform1f(u.loc("uAmplitude"),n.amplitude),o.uniform1f(u.loc("uLensWidth"),n.lensWidth),o.uniform1f(u.loc("uAberration"),n.aberration),o.uniform1f(u.loc("uBlur"),_?Math.max(n.blur,Ae):0),o.uniform1f(u.loc("uBlurAhead"),n.blurAhead),o.uniform1f(u.loc("uBlurBehind"),n.blurBehind),o.uniform1f(u.loc("uNear"),Ae);const f=Math.min(n.palette.colors.length,9);if(this.palKey!==n.palette){this.palKey=n.palette;for(let c=0;c<f;c++)this.pal.set(it(n.palette.colors[c]),c*3);this.ahead.set(it(n.palette.ahead)),this.behind.set(it(n.palette.behind))}if(o.uniform3fv(u.loc("uPal"),this.pal),o.uniform1i(u.loc("uPalCount"),Math.max(f,1)),o.uniform3fv(u.loc("uAhead"),this.ahead),o.uniform3fv(u.loc("uBehind"),this.behind),o.uniform1f(u.loc("uLead"),n.lead),o.uniform1f(u.loc("uTail"),n.tail),o.uniform1f(u.loc("uStrength"),n.strength),o.uniform1f(u.loc("uRimWidth"),n.rimWidth),o.uniform1f(u.loc("uRimSoftness"),n.rimSoftness),o.uniform1f(u.loc("uCorner"),n.cornerRadius),o.uniform1f(u.loc("uUneven"),n.rimUnevenness),o.uniform1f(u.loc("uPulse"),n.rimPulse),o.uniform1f(u.loc("uHairW"),n.hairlineWidth),o.uniform1f(u.loc("uHairO"),n.hairlineOpacity),o.uniform1f(u.loc("uHairWhite"),n.hairlineWhite),o.uniform1f(u.loc("uLight"),r.light?1:0),o.uniform3fv(u.loc("uLumps"),i),this.quadDraw(u),a&&a.count>0){const c=this.dot;o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.useProgram(c.p),o.uniform2f(c.loc("uSize"),this.sizePt.w,this.sizePt.h);const p=s/this.sizePt.w;o.uniform1f(c.loc("uScale"),p),o.uniform1f(c.loc("uLight"),r.light?1:0),o.uniform1f(c.loc("uPoint"),Math.ceil((n.particleSize+1)*p)+2),o.bindBuffer(o.ARRAY_BUFFER,this.dots),this.dotsSize<a.data.length&&(o.bufferData(o.ARRAY_BUFFER,a.data.byteLength,o.DYNAMIC_DRAW),this.dotsSize=a.data.length),o.bufferSubData(o.ARRAY_BUFFER,0,a.data,0,a.count*3),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,3,o.FLOAT,!1,0,0),o.drawArrays(o.POINTS,0,a.count),o.disable(o.BLEND)}}prime(e,n,i,a,r={}){if(!this.ok)return;const l=this.gl;l.enable(l.SCISSOR_TEST),l.scissor(0,0,1,1),this.render(e,n,i,a,r),l.disable(l.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;const e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(const n of this.scratches.values())this.drop(n);this.scratches.clear();for(const n of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(n.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}}const an=["top","bottom","left","right","center"],xt={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},on=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,wt=200,Je=["pointerdown","wheel","keydown"],rn=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,sn=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`;let Fe;function ln(){if(Fe!==void 0)return Fe;Fe=null;const t=document.createElement("canvas"),e=t.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0,depth:!1,stencil:!1});if(!e)return null;const n=(o,s)=>{const R=e.createShader(o);return R?(e.shaderSource(R,s),e.compileShader(R),R):null},i=n(e.VERTEX_SHADER,rn),a=n(e.FRAGMENT_SHADER,sn),r=e.createProgram();if(!i||!a||!r)return null;if(e.attachShader(r,i),e.attachShader(r,a),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",e.getShaderInfoLog(a)),null;e.useProgram(r),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const l=e.getAttribLocation(r,"a");e.enableVertexAttribArray(l),e.vertexAttribPointer(l,2,e.FLOAT,!1,0,0);const h={};for(const o of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])h[o]=e.getUniformLocation(r,o);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{t.remove(),Fe=void 0}),bt(),Fe={canvas:t,gl:e,at:h,hue:Math.random()*.4,born:performance.now()},Fe}function bt(){if(document.querySelector("style[data-sweep-css]"))return;const t=document.createElement("style");t.setAttribute("data-sweep-css",""),t.textContent=on,document.head.appendChild(t)}function et(t){const e=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT);let n=e.nextNode();for(;n;){let i=!0;if(!t.has(n)&&!n.hasAttribute("data-glass-gather")&&!n.hasAttribute("data-sweep-band")){const a=getComputedStyle(n),r=a.getPropertyValue("view-transition-name");r&&r!=="none"&&(n.setAttribute("data-sweep-unnamed",""),t.add(n)),i=a.display!=="none"}n=i?e.nextNode():cn(e)}}function cn(t){do if(t.nextSibling())return t.currentNode;while(t.parentNode());return null}function yt(t){for(const e of t)e.removeAttribute("data-sweep-unnamed");t.clear()}let We;const un=393*852,hn=9e6,fn={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function dn(){if(We!==void 0)return We;We=null;const t=document.createElement("canvas"),e=new nn(t,{alpha:!0});if(!e.ok)return null;t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";const n=()=>{const a=document.createElement("canvas");return a.setAttribute("aria-hidden","true"),a.setAttribute("data-glass-skip",""),a.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",a},i={canvas:t,renderer:e,pictures:[n(),n()],cut:null};t.addEventListener("webglcontextlost",()=>{t.remove();for(const a of i.pictures)a.remove();We=void 0}),bt();try{const a=document.createElement("style");a.setAttribute("data-sweep-cut",""),document.head.appendChild(a);const r=a.sheet;r&&(r.insertRule("html[data-sweep]::view-transition-old(root) {}",0),r.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),i.cut=[r.cssRules[0],r.cssRules[1]])}catch{}return We=i,i}const mn=t=>{const[e,n,i]=At(t);return[e*255,n*255,i*255]},je=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n];function pn(t,e){if(t){const[i,a,r,l]=[0,1,2,3].map(h=>mn(t[h%t.length]));return{colors:[a,r,i,l,a,je(r,l,.5),je(a,i,.5)],ahead:l,behind:i}}const n=i=>[0,1,2].map(a=>O(e.a[a]+e.b[a]*Math.cos(2*Math.PI*(e.c[a]*i+e.d[a])))*255);return{colors:[0,1,2,3,4,5,6].map(i=>n(i/7)),ahead:je(n(.2),[255,255,255],.45),behind:je(n(.7),[0,0,0],.3)}}let Te=null;function gn(t){if(!Te){const r=document.createElement("canvas");r.width=r.height=1,Te=r.getContext("2d",{willReadFrequently:!0})}if(!Te)return!1;Te.clearRect(0,0,1,1),Te.fillStyle=t,Te.fillRect(0,0,1,1);const[e,n,i]=Te.getImageData(0,0,1,1).data,a=r=>(r/=255)<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4);return .2126*a(e)+.7152*a(n)+.0722*a(i)>.3}function vn({point:t,keep:e,under:n,span:i,above:a,work:r,change:l,S:h,from:o,colors:s,taken:R,engine:u,w:x}){Ee=!0;const M=e instanceof HTMLElement?e:null,z=M!=null&&M.contains(document.activeElement)?document.activeElement:null;M&&(M.inert=!0);const L=()=>{!M||!M.inert||(M.inert=!1,z!=null&&z.isConnected&&document.activeElement===document.body&&z.focus({preventScroll:!0}))},{canvas:k,renderer:g,pictures:_}=x,f=document.documentElement,c=innerWidth,p=innerHeight,S=R!=null&&R.lean.canvas.isConnected?R:null,D=!S;let b=S?S.lean:D?null:Et(t,i,e,a);const N=(S==null?void 0:S.gather)??0,P=(S==null?void 0:S.haze)??0,j=Mt(e,t,h.sink,N),ae=()=>h.beat>0?ke(h.beat):void 0,ie=o==="center",fe=ie?"center":o==="left"||o==="right"?"horizontal":"vertical",H=o==="right",$=o==="top",E=O(Math.sqrt(c*p/un),.6,2.2),Z=c/E,te=p/E,Y=Dt(fe),oe=Y;for(const[m,T]of Object.entries({...ie&&!D?fn:null,...h.wave}))typeof T=="number"&&Number.isFinite(T)&&(oe[m]=T);Y.palette=pn(s,h.palette),Y.cornerRadius=0,Y.hairlineWidth/=Math.sqrt(E),Y.particleSize/=Math.sqrt(E);const ue=gn(lt(document.body)),d=ue?_t(Y):Y,ne=pt(d),re=Vt(d),ee={data:new Float32Array(re.length*3),count:0},B=vt(),pe={x:0,y:0,a:0},U=ie&&(n!=null&&n.isConnected)?n.getBoundingClientRect():null,tt=H?c-t.x:t.x,Q=$?p-t.y:t.y;let de;if(ie)de=U&&U.width>0?{x:U.left,y:U.top,w:U.width,h:U.height}:{x:tt-29*E,y:Q-29*E,w:58*E,h:58*E};else if(fe==="horizontal"){const m=p-48*E;de={x:-20*E,y:(p-m)/2,w:40*E,h:m}}else{const m=c-48*E;de={x:(c-m)/2,y:p-20*E,w:m,h:40*E}}const Le={x:de.x/E,y:de.y/E,w:de.w/E,h:de.h/E},se=Math.min(2,devicePixelRatio||1,Math.sqrt(hn/(c*p))),Me=Math.max(1,Math.round(c*se)),ve=Math.max(1,Math.round(p*se)),_e=m=>m.hasAttribute("data-glass-skip")||m===e,xe=(m,T)=>{const A=_[m];A.isConnected||document.body.appendChild(A),(A.width!==Me||A.height!==ve)&&(A.width=Me,A.height=ve);const y=A.getContext("2d");return y?(y.setTransform(H?-se:se,0,0,$?-se:se,H?Me:0,$?ve:0),y.globalAlpha=1,y.fillStyle=lt(document.body),y.fillRect(0,0,c,p),Ct(y,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:c,bottom:p},skip:_e}),g.setScreen(A,Z,te,d.blur,T),!0):!1};k.width=Me,k.height=ve,k.style.width=`${c}px`,k.style.height=`${p}px`,k.style.transform=H||$?`scale(${H?-1:1}, ${$?-1:1})`:"",g.clear();const Se=(m=0,T=0)=>{const A=B.radius-Qe;if(A<=0)return"none";const y=[],w=(q,me)=>y.push(`${(q-m).toFixed(1)}px ${(me-T).toFixed(1)}px`);for(const[q,me]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])w(q*c,me*p);const F=Math.cos(B.tilt),C=Math.sin(B.tilt);for(let q=0;q<=56;q++){const me=q/56*Math.PI*2,Ie=((Math.cos(me)>=0?B.spine:-B.spine)+A*Math.cos(me))/B.squash,Oe=A*Math.sin(me),Ye=(B.ox+F*Ie-C*Oe)*E,Ne=(B.oy+C*Ie+F*Oe)*E;w(H?c-Ye:Ye,$?p-Ne:Ne)}return`polygon(evenodd, ${y.join(", ")})`},Ge=Qe+d.swell+12;let G="waiting";const nt=performance.now();let De=0,he=0,Be=0,be=1,ge={gather:N,haze:P},le=!1,X=null,J=null;const ye=new Set,we=()=>{for(const m of x.cut??[])m.style.clipPath=""},Re=()=>{const m=!!X&&!B.hasCleared;X==null||X.skipTransition(),b==null||b.end(),b=null,L(),m&&le&&(le=!1,xe(1,"content"))},Xe=m=>{Re(),m instanceof PointerEvent&&m.isPrimary&&m.button===0&&Tt(m)},Ue=()=>{X=null,J==null||J.cancel(),J=null,we();for(const m of Je)removeEventListener(m,Xe,!0);f.removeAttribute("data-sweep"),yt(ye),e==null||e.removeAttribute("data-sweep-kept"),G==="run"&&Re()},$e=()=>{Be=performance.now(),be=ge.gather,G="run"},ze=m=>m.catch(()=>{}).then(()=>{Re(),le=!1,xe(0,"content"),requestAnimationFrame($e)}),v=()=>{G="turn",b==null||b.still(),xe(0,"content"),document.body.appendChild(k),et(ye),f.setAttribute("data-sweep",""),U&&(e==null||e.setAttribute("data-sweep-kept",""));let m=Promise.resolve(),T=!1;const A=document.startViewTransition(async()=>{m=Promise.resolve().then(l),T=!await Promise.race([m.then(()=>!0,()=>!0),ke(wt).then(()=>!1)]),T||(le=xe(1,"revealed"),et(ye))});X=A,A.finished.catch(()=>{}).then(Ue),A.ready.then(()=>{if(T){A.skipTransition(),ze(m);return}if(U)try{J=f.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),J.pause()}catch{}for(const y of Je)addEventListener(y,Xe,{capture:!0,passive:!0});$e()},()=>void ze(m))},I=()=>{b==null||b.end(),b=null,j.end(),X==null||X.skipTransition(),we(),g.lost||g.clear(),k.remove(),Ee=!1,L()};Promise.all([r,ke(D?0:h.gather)]).then(ae).then(()=>{De=performance.now(),he=ge.gather,G="snap"},I);const V=U?Math.max(...[U.left,U.right].flatMap(m=>[U.top,U.bottom].map(T=>Math.hypot(m-(U.left+U.width/2),T-(U.top+U.height/2))))):0;return u.drive(()=>{if(!Ee)return!1;const m=performance.now();let{gather:T,haze:A}=ge;if(D&&G==="snap")return v(),!0;if(D&&G==="waiting")return!0;if(G==="waiting"||G==="snap"){const y=O((m-nt)/(h.gather+h.beat));if(T=N+Math.max(0,h.hold-N)*ce(y)*y,A=P,G==="snap"){const w=Math.max(h.strike,he),F=w>0?h.snap*(1-he/w):0,C=F>0?O((m-De)/F):1;if(T=he+(w-he)*Rt(C),A=P+(1-P)*ce(C),C>=1)return ge={gather:T,haze:A},b==null||b.lean(T,A),j.to(T),v(),!0}}else if(G==="run"){if(g.lost)return I(),!1;const y=m-Be,w=O(y/(ne*1e3)),F=Math.max(0,1-Math.max(0,y-d.anticipation*1e3)/Math.max(1,h.letGo))**2;if(T=be*F,A=Math.min(1,be)*F,w>=1)return I(),!1;if(Ht(w,Le,Z,te,d,null,B),X){if(B.hasCleared)Re();else if(x.cut){x.cut[0].style.clipPath=Se();const q=b==null?void 0:b.canvas.getBoundingClientRect();x.cut[1].style.clipPath=q?Se(q.left,q.top):""}J&&(J.currentTime=ce(O((B.radius*E-V-24)/(.3*p)))*1e3)}let C=0;for(const q of re)Kt(q,B,Le,d,pe),!(pe.a<=.002)&&(ee.data[C*3]=pe.x,ee.data[C*3+1]=pe.y,ee.data[C*3+2]=Math.floor(q.size*10)+Math.min(pe.a,.999),C++);ee.count=C,g.setSize(Z,te),g.setBlur(d.blur),g.render(B,d,Xt(w*ne,Z,te,0,d.rimPulse),ee,{floor:0,gain:1,round:!0,same:!le,light:ue,release:le?Ge:0})}return ge={gather:T,haze:A},b==null||b.lean(T,A),j.to(T),!0}),!0}const ce=t=>t*t*(3-2*t),Rt=t=>1-(1-t)**3,At=t=>{const e=t.replace("#",""),n=parseInt(e.length===3?e.replace(/./g,"$&$&"):e,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},ke=t=>new Promise(e=>setTimeout(e,t));function Tt(t){const e=a=>{var l;if(i(),a.target!==document.documentElement)return;const r=document.elementFromPoint(t.clientX,t.clientY);!(r instanceof HTMLElement)||r===document.documentElement||(a.stopImmediatePropagation(),(l=r.closest("a[href], button, input, select, textarea, summary, [tabindex]"))==null||l.focus({preventScroll:!0}),r.click())},n=setTimeout(()=>i(),1500),i=()=>{clearTimeout(n),removeEventListener("click",e,!0)};addEventListener("click",e,!0)}function xn({zone:t,along:e,lag:n,center:i,sideways:a,far:r}){var k;const o=n+t,s=Math.ceil((o+t+1.5*e)/4),R=s*4,u=document.createElement("canvas");u.width=a?s:96,u.height=a?96:s;const x=u.getContext("2d");if(!x)return null;const M=x.createImageData(u.width,u.height);for(let g=0;g<96;g++){const _=O(((g+.5)/96-i)/.5,-1,1),f=o-n*_*_;for(let c=0;c<s;c++){const p=O(((c+.5)*4-f+t)/(2*t)),S=r?s-1-c:c;M.data[(a?g*u.width+S:S*u.width+g)*4+3]=Math.round(255*p*p*(3-2*p))}}x.putImageData(M,0,0);const z=u.toDataURL("image/png"),L=new Image;return L.src=z,(k=L.decode)==null||k.call(L).catch(()=>{}),{url:z,length:R,crest:o,read:L}}let Ee=!1;const wn=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,Et=(t,e,n,i)=>kt(t,{span:e??Math.min(innerWidth,innerHeight),keep:n,soft:bn(n),above:i,skip:n&&(a=>a===n)}),bn=t=>{if(!(t!=null&&t.hasAttribute("data-sweep-keep")))return 0;const e=getComputedStyle(t);return Math.max(0,Math.min(parseFloat(e.paddingTop),parseFloat(e.paddingRight),parseFloat(e.paddingBottom),parseFloat(e.paddingLeft))||0)};function Mt(t,e,n,i){const a=n>0&&t instanceof HTMLElement?t:null;if(!a)return{to:h=>{},end:()=>{}};const r=a.getBoundingClientRect(),l={origin:a.style.transformOrigin,transform:a.style.transform};return a.style.transformOrigin=`${e.x-r.left}px ${e.y-r.top}px`,{to:h=>void(a.style.transform=`scale(${(1/(1+n*Ze.pull*Math.max(0,h-i))).toFixed(4)})`),end:()=>{a.style.transformOrigin=l.origin,a.style.transform=l.transform}}}let dt=null;function Tn({at:t,keep:e,under:n=e,span:i,above:a,tune:r,work:l,change:h,...o}){const s={...xt,...r},R=o.from??s.from,u=o.colors!==void 0?o.colors:s.colors,x=dt;dt=null;const M=wn()&&!Ee?Ft():null,z=M&&s.look==="wave"?dn():null;if(M&&z)return vn({point:t,keep:e,under:n,span:i,above:a,work:l,change:h,S:s,from:R,colors:u!=null&&u.length?u:null,taken:x,engine:M,w:z});const L=M&&ln();if(!M||!L)return x==null||x.lean.end(),!1;Ee=!0;const k=e instanceof HTMLElement?e:null,g=k!=null&&k.contains(document.activeElement)?document.activeElement:null;k&&(k.inert=!0);const{canvas:_,gl:f,at:c}=L,p=document.documentElement,S=innerWidth,D=innerHeight,b=Math.min(2,devicePixelRatio||1),N=x!=null&&x.lean.canvas.isConnected?x:null;let P=N?N.lean:Et(t,i,e,a);const j=(N==null?void 0:N.gather)??0,ae=(N==null?void 0:N.haze)??0,ie=Mt(e,t,s.sink,j),fe=()=>s.beat>0?ke(s.beat):void 0,H=u!=null&&u.length?u:null,$=R==="center",E=R==="left"||R==="right",Z=R==="bottom"||R==="right",te=s.wake>0&&!!H,Y=Math.max(.2,s.linger),oe=te?Y:Math.max(.2,Math.sqrt(4.6/s.tight)),ue=Math.hypot(Math.max(t.x,S-t.x),Math.max(t.y,D-t.y))/D,d=$?{start:0,end:ue+oe}:{start:-.2,end:1+oe+s.curve},ne=O(E?t.y/D:t.x/S),re=(v,I)=>{const V=Z?1-I:I;return E?[V*S,v*D]:[v*S,V*D]},ee=(v,I=0,V=0)=>{const m=d.start+(d.end-d.start)*v,T=[],A=(y,w)=>T.push(`${(y-I).toFixed(1)}px ${(w-V).toFixed(1)}px`);if($){const y=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(const[w,F]of y)A(w*S,F*D);for(let w=0;w<=48;w++){const F=w/48*Math.PI*2;A(t.x+Math.cos(F)*m*D,t.y+Math.sin(F)*m*D)}return`polygon(evenodd, ${T.join(", ")})`}for(let y=0;y<=32;y++){const w=-.02+1.04*y/32,F=O((w-ne)/.5,-1,1);A(...re(w,m-s.curve*F*F))}return A(...re(1.02,m+3)),A(...re(-.02,m+3)),`polygon(${T.join(", ")})`},B=E?S:D,pe=$?0:Math.max(0,s.soft)*.5*B/Math.sqrt(s.tight),U=pe>0?xn({zone:pe,along:B,lag:s.curve*B,center:ne,sideways:E,far:Z}):null,tt=(($?ue:1+s.curve+pe/B)-d.start)/(d.end-d.start);_.width=Math.round(S*b),_.height=Math.round(D*b),_.style.width=`${S}px`,_.style.height=`${D}px`,f.viewport(0,0,_.width,_.height),f.uniform2f(c.uRes,_.width,_.height),f.uniform1f(c.uTight,s.tight),f.uniform2f(c.uTravel,d.start,d.end),f.uniform1f(c.uHue,L.hue),f.uniform1f(c.uBrightness,p.getAttribute("data-theme")==="dark"?s.dim:s.brightness),f.uniform1f(c.uSwell,s.swell),f.uniform1f(c.uCurve,s.curve),f.uniform1f(c.uCenter,ne),f.uniform1f(c.uFrom,an.indexOf(R)),f.uniform2f(c.uOrigin,t.x*b,t.y*b),f.uniform1f(c.uEdge,s.edge*b),f.uniform1f(c.uTones,s.tones),f.uniform1f(c.uWake,s.wake*b),f.uniform1f(c.uLine,Math.max(.5,s.line)*b),f.uniform1f(c.uDots,s.dots),f.uniform1f(c.uDpr,b),f.uniform1f(c.uLinger,Y);const Q=$&&n?n.getBoundingClientRect():null,de=()=>{const v=n!=null&&n.isConnected?n.getBoundingClientRect():null;if(!n||!v||v.width<=0)return;const I=Math.min(v.width/2,v.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);f.uniform4f(c.uUnder,(v.left+v.width/2)*b,(v.top+v.height/2)*b,v.width/2*b,v.height/2*b),f.uniform1f(c.uUnderR,I*b)};f.uniform4f(c.uUnder,0,0,0,0),Q&&de();const Le=Q?Math.max(Math.hypot(Q.left-t.x,Q.top-t.y),Math.hypot(Q.right-t.x,Q.top-t.y),Math.hypot(Q.left-t.x,Q.bottom-t.y),Math.hypot(Q.right-t.x,Q.bottom-t.y)):0,se=[(Le+24)/(d.end*D),(Le+24)/(d.end*D)+.3/d.end].map(v=>O(v,0,.98)),Me=v=>1-ce(O((v-se[0])/Math.max(.001,se[1]-se[0])));if(f.uniform1f(c.uStops,H?1:0),H)for(let v=0;v<4;v++)f.uniform3f(c[`uC${v}`],...At(H[v%H.length]));const{a:ve,b:_e,c:xe,d:Se}=s.palette;f.uniform3f(c.uPalA,ve[0],ve[1],ve[2]),f.uniform3f(c.uPalB,_e[0],_e[1],_e[2]),f.uniform3f(c.uPalC,xe[0],xe[1],xe[2]),f.uniform3f(c.uPalD,Se[0],Se[1],Se[2]),f.clearColor(0,0,0,0),f.clear(f.COLOR_BUFFER_BIT),document.body.appendChild(_);const Ge=s.hold>=s.strike;let G="waiting";const nt=performance.now();let De=0,he=0,Be=0,be=1,ge=1,le={gather:j,haze:ae,progress:0,strength:0},X=null,J=[];const ye=new Set,we=()=>{X==null||X.skipTransition(),P==null||P.end(),P=null},Re=v=>{we(),v instanceof PointerEvent&&v.isPrimary&&v.button===0&&Tt(v)},Xe=()=>{X=null;for(const v of J)v.cancel();J=[];for(const v of Je)removeEventListener(v,Re,!0);p.removeAttribute("data-sweep"),yt(ye),e==null||e.removeAttribute("data-sweep-kept"),G==="run"&&we()},Ue=()=>{Be=performance.now(),be=le.strength,ge=le.gather,G="run"},$e=()=>{G="turn",P==null||P.still(),et(ye),p.setAttribute("data-sweep",""),Q&&(e==null||e.setAttribute("data-sweep-kept",""));let v=Promise.resolve(),I=!1;const V=document.startViewTransition(async()=>{v=Promise.resolve().then(h),I=!await Promise.race([v.then(()=>!0,()=>!0),ke(wt).then(()=>!1)]),I||et(ye)});X=V,V.finished.catch(()=>{}).then(Xe),V.ready.then(()=>{if(I){V.skipTransition(),v.catch(()=>{}).then(()=>{we(),requestAnimationFrame(Ue)});return}const m=(w,F=0,C=0)=>{try{const q=p.animate({clipPath:[ee(0,F,C),ee(1,F,C)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:w});q.pause(),J.push(q)}catch{}},T=(w,F=0,C=0)=>{if(!U)return!1;try{const q=Ye=>{const Ne=(d.start+(d.end-d.start)*Ye)*B-U.crest,st=Z?B-Ne-U.length:Ne;return E?`${(st-F).toFixed(1)}px ${-C}px`:`${-F}px ${(st-C).toFixed(1)}px`},me=E?`${U.length}px ${D}px`:`${S}px ${U.length}px`,Ie=`url("${U.url}")`,Oe=p.animate({maskImage:[Ie,Ie],maskSize:[me,me],maskRepeat:["no-repeat","no-repeat"],maskPosition:[q(0),q(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:w});return Oe.pause(),J.push(Oe),!0}catch{return!1}},A=(w,F=0,C=0)=>void(T(w,F,C)||m(w,F,C));A("::view-transition-old(root)");const y=P==null?void 0:P.canvas.getBoundingClientRect();if(y&&A("::view-transition-new(sweep-lean)",y.left,y.top),Q)try{const w=p.animate({opacity:[1,1,0,0],offset:[0,se[0],se[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});w.pause(),J.push(w)}catch{}for(const w of Je)addEventListener(w,Re,{capture:!0,passive:!0});Ue()},()=>v.catch(()=>{}).then(()=>{we(),Ue()}))},ze=()=>{P==null||P.end(),P=null,ie.end(),X==null||X.skipTransition(),_.remove(),Ee=!1,k&&(k.inert=!1,g!=null&&g.isConnected&&document.activeElement===document.body&&g.focus({preventScroll:!0}))};return Promise.all([l,ke(s.gather)]).then(fe).then(()=>{De=performance.now(),he=le.gather,G="snap"},ze),M.drive(()=>{if(!Ee)return!1;const v=performance.now();let{gather:I,haze:V,progress:m,strength:T}=le,A={along:0,ring:0};if(G==="waiting"||G==="snap"){const y=O((v-nt)/(s.gather+s.beat));if(I=j+Math.max(0,s.hold-j)*ce(y)*y,V=Ge?Math.max(ae,Math.min(1,I)):ae,T=(Ge?1:.55)*ce(y),m=s.peek*ce(y),G==="snap"){const w=Math.max(s.strike,he),F=w>0?s.snap*(1-he/w):0,C=F>0?O((v-De)/F):1;I=he+(w-he)*Rt(C),V=ae+(1-ae)*ce(C),T=Math.max(T,ce(C)),C>=1&&$e()}}else if(G==="run"){const y=v-Be,w=O(y/s.run),F=Math.max(0,1-y/s.release)**2;I=ge*F,V=Math.min(1,ge)*F;const C=s.rippleRun>0?O(y/s.rippleRun):1;A={along:Ze.peek+(1-Ze.peek)*(1-(1-C)**2.4),ring:s.ripple*(1-C)**1.2*ce(O(y/s.ramp))},m=s.peek+(1-s.peek)*(1-(1-w)**2.4),T=(te?1-ce(O((w-.7)/.3)):(1-w)**1.2)*(be+(1-be)*ce(O(y/s.ramp)));for(const q of J)q.currentTime=O(m)*1e3;if(X&&m>=tt&&we(),w>=1)return ze(),!1}return le={gather:I,haze:V,progress:m,strength:T},P==null||P.lean(I,V),ie.to(I),P==null||P.ripple(A.along,A.ring),f.uniform1f(c.uTime,(v-L.born)/1e3),f.uniform1f(c.uProgress,m),f.uniform1f(c.uAlpha,O(T*s.alpha,0,1.5)),f.uniform1f(c.uUnderA,G==="run"?Me(m):1),f.uniform1f(c.uDusk,O(s.dusk)*O(I)),Q&&de(),f.clear(f.COLOR_BUFFER_BIT),f.drawArrays(f.TRIANGLE_STRIP,0,4),!0}),!0}function En(t,e=xt.from){const n=t.getBoundingClientRect(),i=e==="center"&&t.matches('[role="slider"]'),a={x:i?n.right-n.height/2:n.left+n.width/2,y:n.top+n.height/2};let r=0;for(const R of document.querySelectorAll("[data-sweep-above]"))r=Math.max(r,R.getBoundingClientRect().bottom);const l=r<a.y?r:0,h=e==="top"?{x:a.x,y:l}:e==="bottom"?{x:a.x,y:innerHeight}:e==="left"?{x:0,y:a.y}:e==="right"?{x:innerWidth,y:a.y}:a,o=e==="center"&&r<a.y?(a.y-r)/Ze.reach:1/0,s=i&&t.querySelector('[data-glass-slide="disc"]')||t;return{at:h,keep:t.closest("[data-sweep-keep]")??t,under:s,span:Math.min(innerWidth,innerHeight,o),above:l,from:e}}export{xt as SWEEP,on as SWEEP_CSS,En as sweepFrom,Tn as sweepPage};
