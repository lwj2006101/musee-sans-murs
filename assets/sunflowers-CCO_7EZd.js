import{G as Gt,b as $0,a9 as dt,V as yt,a as D0,S as Ot,o as ao,M as Y0,Z as co,a5 as ro,aj as vi,B as De,y as ve,ak as yo,am as uo,I as ut,w as ho,F as ye,ar as Bt,A as po,a6 as mo,K as $e,p as vo,n as xo,aw as Mo,ax as wo,av as vt,au as Li,al as bo,ap as go,aF as xi,aA as So,aB as zo,H as Fo,aa as Mi,ab as ko,aI as wi}from"./three-WDu9lCLB.js";import{s as qe}from"./index-4nYvZeOU.js";const e0=Math.PI*2,D=[0,10],Te=-38,Ee=560,He=.36,Co=-.035,Ls=.082,Re=[.6,24],A0=[-48,100],U0=[-21.5,87],N0=[-6.6,-55],It=[[-2.3,17.4,2.02,-.15],[2.9,15.1,1.86,-.05],[-4.9,13.2,2.2,.1],[4.6,18.6,1.7,0]],bi=40,et=[-4,-6];function _0(n,y){let i=Math.imul(n|0,374761393)^Math.imul(y|0,668265263);return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}function fe(n,y){const i=Math.floor(n),x=Math.floor(y),m=n-i,w=y-x,h=m*m*(3-2*m),k=w*w*(3-2*w),z=_0(i,x),S=_0(i+1,x),O=_0(i,x+1),B=_0(i+1,x+1);return z+(S-z)*h+(O-z)*k+(z-S-O+B)*h*k}function We(n,y,i=4){let x=0,m=.5,w=1,h=0;for(let k=0;k<i;k++)x+=m*fe(n*w+k*17.3,y*w-k*9.1),h+=m,w*=2.03,m*=.5;return x/h}function Di(n,y){let i=0,x=.5,m=1,w=0;for(let h=0;h<3;h++){const k=1-Math.abs(2*fe(n*m+h*5.7,y*m+h*3.1)-1);i+=x*k*k,w+=x,m*=2.1,x*=.5}return i/w}const _e=n=>Math.min(1,Math.max(0,n)),E=(n,y,i)=>{const x=_e((i-n)/(y-n));return x*x*(3-2*x)},M0=(n,y,i)=>n+(y-n)*i,A=n=>new D0(n);function L0(n){const y=Math.cos(n),i=Math.sin(n),x=Math.max(0,-i);return 121-40*Math.pow(x,1.6)+16*(fe(y*2.2+7.1,i*2.2+3.3)-.5)+6*(fe(y*6+1.7,i*6-4.2)-.5)}function st(n,y){const i=n-D[0],x=y-D[1];return Math.hypot(i,x)-L0(Math.atan2(x,i))}function Ti(n,y){let i=3+.045*(y-D[1]);const x=n+28,m=y-92,w=n-55,h=y-30;return i+=9*Math.exp(-(x*x+m*m)/1800),i+=3*Math.exp(-(w*w+h*h)/1250),i+=1.8*(We(n*.017+3.1,y*.017-1.7,3)-.5),i+=.22*(fe(n*.31,y*.31)-.5),i}function Ts(n,y,i){return _i(Ti(n,y),n,y,i)}function _i(n,y,i,x){if(x>-18){const m=E(-18,0,x);n-=3.2*m*Math.sqrt(m),n-=62*E(-1.5,26,x),n-=.35*Math.max(0,x-26);const w=E(-2,5,x)*(1-E(40,90,x));w>0&&(n+=w*(9*(Di(y*.05,i*.05)-.5)+2.5*(fe(y*.25,i*.25)-.5)))}return n}function w0(n,y){return Ts(n,y,st(n,y))}const xe=[[-.1,80,.85],[Math.PI+.2,80,.85],[1.3,66,.62]];function Z0(n){let y=0;for(const[i,x,m]of xe){let w=n-i;for(;w>Math.PI;)w-=e0;for(;w<-Math.PI;)w+=e0;const h=w/m;if(h>-1&&h<1){const k=1-h*h;y+=x*k*k}}return y}function ws(n){let y=-1,i=0;return xe.forEach(([x,m,w],h)=>{let k=n-x;for(;k>Math.PI;)k-=e0;for(;k<-Math.PI;)k+=e0;const z=k/w,S=z>-1&&z<1?m*(1-z*z)*(1-z*z):0;S>i&&(i=S,y=h)}),y}function bs(n,y){const i=n-D[0],x=y-D[1],m=Math.atan2(x,i);return Math.hypot(i,x)-L0(m)-Z0(m)}function Ri(n,y,i,x){const m=L0(i),w=Z0(i);if(!(w>0))return Ts(n,y,x-m);const h=Math.min(Math.max(x-m,0),w+30);return _i(Ti(n,y)-.055*h*E(0,12,w),n,y,x-m-w)}function F0(n,y){const i=n-D[0],x=y-D[1];return Ri(n,y,Math.atan2(x,i),Math.hypot(i,x))}function Vt(n){return-10+10*E(-58,24,n)-26*E(24,96,n)+2.2*Math.sin(n*.07)}function it(n,y){const i=Math.min(92,Math.max(-54,y)),x=Vt(i+.5)-Vt(i-.5);return Math.hypot((n-Vt(i))/Math.sqrt(1+x*x),y-i)}function ze(n,y,i){if(i>-9)return 0;const x=n+3,m=y+18;let w=E(.4,.66,We(n*.024+11.3,y*.024-4.1,3));w=Math.max(w,.95*Math.exp(-(x*x)/5e3-m*m/3872)),w*=E(-9,-16,i),w*=1-.85*E(80,120,y);const h=n-A0[0],k=y-A0[1];return w*=E(11,20,Math.hypot(h,k)),w*=E(.9,2.6,it(n,y)),_e(w)}const oe={grass:A("#55642a"),lush:A("#3f5520"),dry:A("#8b7d42"),under:A("#2f3c18"),soil:A("#6e5a40"),worn:A("#6f6b3c"),rock:A("#7a7166"),rockDark:A("#4b4642"),lichen:A("#8c8858"),ledge:A("#4f5b29"),deep:A("#5d6270")},Et=new D0;function gi(n,y,i,x,m,w){const h=We(n*.05+2.3,y*.05-7.7,3),k=fe(n*.4,y*.4);w.copy(oe.grass).lerp(oe.lush,E(.35,.7,h)),w.lerp(oe.dry,E(.55,.85,We(n*.013-5,y*.013+9,2))*.7);const z=ze(n,y,m);w.lerp(oe.under,z*.75);const S=it(n,y);S<2.2&&(Et.copy(oe.worn).lerp(oe.soil,E(.9,.25,S)*(.6+.4*k)),w.lerp(Et,E(2.2,.6,S)));const O=E(.86,.6,x);if(O>0||m>-3){Et.copy(oe.rock).lerp(oe.rockDark,E(.3,.8,k)*.6).lerp(oe.lichen,E(.62,.8,h)*.5);const B=Math.max(O,E(-3,2,m)*.6);w.lerp(Et,B),x>.72&&m>0&&w.lerp(oe.ledge,.6)}return w.lerp(oe.deep,E(Te+16,Te-10,i)),w.multiplyScalar(.92+.16*k),w}function Si(n,y){return y.set(Math.sin(He)*Math.cos(n),Math.sin(n),-Math.cos(He)*Math.cos(n))}const Yt=`
float sfHash(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float sfNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = sfHash(i);
  float b = sfHash(i + vec2(1.0, 0.0));
  float c = sfHash(i + vec2(0.0, 1.0));
  float d = sfHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float sfFbm3(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) { s += a * sfNoise(p); p = p * 2.03 + vec2(17.3, -9.1); a *= 0.5; }
  return s / 0.875;
}
float sfFbm5(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) { s += a * sfNoise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + vec2(17.3, -9.1); a *= 0.5; }
  return s / 0.96875;
}
`,Ut=`
uniform vec3 sfHaze;
uniform vec3 sfHazeSun;
uniform vec3 sfSunDir;
uniform float sfFogK;
uniform float sfCloudY;
uniform vec3 sfMistCol;
vec3 sfAntiTint(vec3 dir) {
  float an = clamp(-dot(dir, sfSunDir), 0.0, 1.0);
  return mix(vec3(1.0), vec3(0.87, 0.91, 0.97), smoothstep(0.0, 0.85, an));
}
vec3 sfHazeColor(vec3 dir) {
  float s = max(dot(dir, sfSunDir), 0.0);
  float s2 = s * s;
  float s8 = s2 * s2;
  s8 *= s8;
  return mix(sfHaze, sfHazeSun, clamp(s8 * 0.75 + s2 * 0.2, 0.0, 1.0)) * sfAntiTint(dir);
}
float sfFogAmount(vec3 wp, float dist) {
  float hk = exp(-max(wp.y - sfCloudY, 0.0) / 90.0);
  return clamp(1.0 - exp(-dist * sfFogK * (0.55 + 0.9 * hk)), 0.0, 1.0);
}
// per channel: blue is scattered out first, mean extinction about the same as sfFogAmount
vec3 sfFogAmount3(vec3 wp, float dist) {
  float hk = exp(-max(wp.y - sfCloudY, 0.0) / 90.0);
  vec3 k = vec3(0.8, 0.96, 1.2) * (dist * sfFogK * (0.55 + 0.9 * hk));
  return clamp(vec3(1.0) - exp(-k), vec3(0.0), vec3(1.0));
}
`,Ao=Ut+`
varying vec3 vSfW;
`+Yt+`
vec3 sfPerturb(vec3 surfPos, vec3 n, vec2 dh, float fd) {
  vec3 sx = dFdx(surfPos);
  vec3 sy = dFdy(surfPos);
  sx = sx / max(length(sx), 1e-7);
  sy = sy / max(length(sy), 1e-7);
  vec3 r1 = cross(sy, n);
  vec3 r2 = cross(n, sx);
  float det = dot(sx, r1) * fd;
  vec3 g = sign(det) * (dh.x * r1 + dh.y * r2);
  vec3 o = abs(det) * n - g;
  float ol = length(o);
  return ol > 1e-6 ? o / ol : n;
}
uniform sampler2D sfLM;
uniform vec4 sfLMX;
uniform vec2 sfLMS;
uniform vec4 sfCan0;
uniform vec4 sfCan1;
uniform vec4 sfCanV;
// sun transmittance through a leafy ellipsoid canopy (centre xyz, horizontal radius w; vertical radius rv)
float sfCanT(vec3 wp, vec4 cv, float rv) {
  if (cv.w <= 0.0) return 1.0;
  vec3 sc = vec3(cv.w, max(rv, 0.1), cv.w);
  vec3 q = (wp - cv.xyz) / sc;
  vec3 dd = sfSunDir / sc;
  float a = max(dot(dd, dd), 1e-6);
  float b = dot(q, dd);
  float c = dot(q, q) - 1.0;
  float disc = b * b - a * c;
  if (disc <= 0.0) return 1.0;
  float sq = sqrt(disc);
  float t1 = (-b + sq) / a;
  float t0 = max((-b - sq) / a, 0.0);
  return exp(-max(t1 - t0, 0.0) * sfCanV.z);
}
`,Po=`
{
  vec3 sfD = vSfW - cameraPosition;
  float sfL = max(length(sfD), 0.001);
  vec3 sfC = gl_FragColor.rgb;
  float sfLow = smoothstep(sfCloudY + 24.0, sfCloudY - 2.0, vSfW.y);
  sfC = mix(sfC, sfMistCol, sfLow * 0.94);
  sfC = mix(sfC, sfHazeColor(sfD / sfL), sfFogAmount3(vSfW, sfL));
  sfC = (sfC == sfC) ? sfC : vec3(0.0);
  gl_FragColor.rgb = clamp(sfC, vec3(0.0), vec3(16.0));
}
`,Lo=`
vec4 sfWp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
sfWp = instanceMatrix * sfWp;
#endif
vSfW = (modelMatrix * sfWp).xyz;
`,_s=`
vec3 sfRotX(vec3 v, float a) { float c = cos(a); float s = sin(a); return vec3(v.x, v.y * c - v.z * s, v.y * s + v.z * c); }
vec3 sfRotY(vec3 v, float a) { float c = cos(a); float s = sin(a); return vec3(v.x * c + v.z * s, v.y, -v.x * s + v.z * c); }
`,Do=`
float sfPd = length(vSfW - cameraPosition);
float sfPn = sfNoise(vSfW.xz * 2.3 + vSfW.y * 1.7) * 0.6 + sfNoise(vec2(vSfW.x + vSfW.z, vSfW.y) * 7.0) * 0.4;
float sfPf = 1.0 - smoothstep(25.0, 120.0, sfPd);
diffuseColor.rgb *= 1.0 + (sfPn - 0.5) * 0.3 * sfPf;
vec3 sfPw = normalize((vec4(vNormal, 0.0) * viewMatrix).xyz + vec3(0.0, 1e-5, 0.0));
float sfLich = smoothstep(0.6, 0.78, sfNoise(vSfW.xz * 1.7 + vSfW.y * 1.1)) * smoothstep(0.1, 0.7, sfPw.y) * sfPf;
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.333))) * vec3(0.95, 1.0, 0.72), sfLich * 0.35);
float sfPh = (sfNoise(vSfW.xz * 9.0 + vSfW.y * 5.0) + sfNoise(vec2(vSfW.x - vSfW.z, vSfW.y) * 21.0) * 0.5) * 0.012 * sfPf;
`,To=`
normal = sfPerturb(-vViewPosition, normal, vec2(dFdx(sfPh), dFdy(sfPh)), faceDirection);
`,_o=`
float sfSunVis = 1.0;
float sfSkyOcc = 1.0;
{
  vec2 sfLd = vSfW.xz - sfLMX.xy;
  vec2 sfLuv = vec2(dot(sfLd, sfLMS), dot(sfLd, vec2(-sfLMS.y, sfLMS.x))) * sfLMX.z + 0.5;
  float sfIn = step(0.002, sfLuv.x) * step(sfLuv.x, 0.998) * step(0.002, sfLuv.y) * step(sfLuv.y, 0.998);
  vec4 sfLm = texture2D(sfLM, clamp(sfLuv, vec2(0.0), vec2(1.0)));
  float sfSv = smoothstep(-0.32, 0.32, vSfW.y - sfLm.r);
  sfSunVis = mix(1.0, sfSv, sfIn) * sfCanT(vSfW, sfCan0, sfCanV.x) * sfCanT(vSfW, sfCan1, sfCanV.y);
  float sfCd = clamp((sfLm.g - sfLm.b) / 1.2, 0.0, 1.0);
  float sfUnder = smoothstep(0.0, 1.1, sfLm.g - vSfW.y) * sfCd;
  float sfCont = clamp(sfLm.a, 0.0, 1.0) * (1.0 - smoothstep(0.05, 1.1, vSfW.y - sfLm.b));
  sfSkyOcc = 1.0 - sfIn * clamp(0.5 * sfUnder + 0.55 * sfCont, 0.0, 0.72);
  sfSunVis = (sfSunVis == sfSunVis) ? clamp(sfSunVis, 0.0, 1.0) : 1.0;
  sfSkyOcc = (sfSkyOcc == sfSkyOcc) ? clamp(sfSkyOcc, 0.28, 1.0) : 1.0;
}
`,Ro=`
reflectedLight.indirectDiffuse *= sfSkyOcc;
reflectedLight.indirectSpecular *= mix(1.0, sfSkyOcc, 0.7);
`,gs="getDirectionalLightInfo( directionalLight, directLight );",Wo=(()=>{const n=wi&&wi.lights_fragment_begin||"";return n.includes(gs)?`vec3 sfLvS = normalize((viewMatrix * vec4(sfSunDir, 0.0)).xyz);
`+n.replace(gs,gs+`
		directLight.color *= dot(directLight.direction, sfLvS) > 0.995 ? sfSunVis : sfSkyOcc;`):"#include <lights_fragment_begin>"})(),No=["#include <common>","#include <beginnormal_vertex>","#include <begin_vertex>","#include <project_vertex>"],Go=["#include <common>","#include <color_fragment>","#include <roughnessmap_fragment>","#include <normal_fragment_maps>","#include <emissivemap_fragment>","#include <lights_fragment_begin>","#include <lights_fragment_end>","#include <fog_fragment>"];function Pe(n,y,i,x={}){return n.onBeforeCompile=m=>{Object.assign(m.uniforms,{sfHaze:i.haze,sfHazeSun:i.hazeSun,sfSunDir:i.sunDir,sfFogK:i.fogK,sfCloudY:i.cloudY,sfMistCol:i.mist,sfLM:i.lm,sfLMX:i.lmX,sfLMS:i.lmS,sfCan0:i.can0,sfCan1:i.can1,sfCanV:i.canV},x.uniforms||{});let w=m.vertexShader,h=m.fragmentShader;for(const k of No)w.includes(k)||console.warn("sunflowers: missing vertex chunk",k,y);for(const k of Go)h.includes(k)||console.warn("sunflowers: missing fragment chunk",k,y);w=w.replace("#include <common>",`#include <common>
varying vec3 vSfW;
`+(x.vpars||"")),x.vnormal&&(w=w.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+x.vnormal)),x.vbegin&&(w=w.replace("#include <begin_vertex>",`#include <begin_vertex>
`+x.vbegin)),w=w.replace("#include <project_vertex>",`#include <project_vertex>
`+Lo),h=h.replace("#include <common>",`#include <common>
`+Ao+(x.fpars||"")),x.fcolor&&(h=h.replace("#include <color_fragment>",`#include <color_fragment>
`+x.fcolor)),x.frough&&(h=h.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+x.frough)),x.fnormal&&(h=h.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+x.fnormal)),h=h.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+_o+(x.femit||"")),h=h.replace("#include <lights_fragment_begin>",Wo),h=h.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Ro),h=h.replace("#include <fog_fragment>",`#include <fog_fragment>
`+Po),m.vertexShader=w,m.fragmentShader=h},n.customProgramCacheKey=()=>"sunflowers-clouds-"+y,n}const Le=(n={})=>new xo(Object.assign({vertexColors:!0,roughness:.85,metalness:0,envMapIntensity:.35},n)),Oo=`
attribute vec4 aSf;
attribute vec4 aSfI;
uniform float sfTime;
uniform float sfWind;
uniform vec2 sfWindDir;
uniform float sfWakeZ;
uniform float sfBreezeZ;
uniform float sfBreezeAmp;
uniform float sfPush;
uniform float sfCalm;
uniform float sfNear;
varying vec4 vSfA;
varying vec4 vSfB;
const vec3 SF_HC = vec3(0.0, 0.985, 0.05);
const float SF_P0 = 0.45;
`+_s,Bo=`
vec3 sfIP = vec3(0.0);
float sfS = 1.0;
float sfYaw = 0.0;
#ifdef USE_INSTANCING
sfIP = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.0)).xyz;
sfS = max(length(instanceMatrix[0].xyz), 0.001);
sfYaw = atan(-instanceMatrix[0].z, instanceMatrix[0].x + 1e-6);
#endif
float sfPart = aSf.x;
float sfHead = step(0.5, sfPart) * (1.0 - step(2.5, sfPart)) + step(3.5, sfPart);
float sfRnd = aSfI.w;
float sfPh = sfRnd * 6.2831;
float sfWake = smoothstep(0.0, 1.0, clamp((sfWakeZ - sfIP.z) / 22.0, 0.0, 1.0));
float sfOpen = aSfI.y * mix(0.86, 1.0, sfWake);
float sfAge = aSfI.z;
float sfWv = 0.5 + 0.5 * sin(sfTime * 0.7 - dot(sfIP.xz, sfWindDir) * 0.075);
float sfGust = sfWv * sfWv;
float sfWk = sfWind * (1.0 - sfCalm);
vec2 sfBend = sfWindDir * sfWk * (0.02 + 0.05 * sfGust);
sfBend += vec2(sin(sfTime * 1.7 + sfPh), cos(sfTime * 1.3 + sfPh * 1.3)) * 0.008 * sfWk;
float sfBw = (sfIP.z - sfBreezeZ) / 7.0;
float sfBr = sfBreezeAmp * exp(-sfBw * sfBw);
sfBend += vec2(0.12, -1.0) * sfBr * 0.24;
vec2 sfCd = sfIP.xz - cameraPosition.xz;
float sfCl = length(sfCd);
float sfTop = sfIP.y + sfS;
float sfCv = 1.0 - smoothstep(sfTop + 0.2, sfTop + 1.6, cameraPosition.y);
float sfCk = max(1.0 - sfCl / 1.9, 0.0);
sfCk = sfPush * sfCv * sfCk * sfCk;
sfBend += (sfCd / max(sfCl, 0.0001)) * sfCk * 1.2;
float sfBl = length(sfBend);
sfBend *= min(1.0, 0.7 / max(sfBl, 0.0001));
vec3 sfBendL = sfRotY(vec3(sfBend.x, 0.0, sfBend.y), -sfYaw) / sfS;
float sfDrop = 0.35 * dot(sfBend, sfBend) / sfS;
float sfPitch = SF_P0 + aSfI.x + (1.0 - sfWake) * 0.34 + sfAge * 0.45 + sfBr * 0.4 + sfCk * 0.4 + 0.03 * sin(sfTime * 0.8 + sfPh) * sfWk + 0.05 * sfGust * sfWk;
if (sfHead > 0.5) objectNormal = sfRotX(objectNormal, sfPitch);
`,Io=`
vSfA = aSf;
float sfY = transformed.y;
if (sfHead > 0.5) {
  vec3 sfL = transformed;
  if (sfPart > 1.5 && sfPart < 2.5) {
    float sfRad = length(sfL.xy);
    float sfT = max(sfRad - 0.045, 0.0);
    vec2 sfDir = sfL.xy / max(sfRad, 0.0001);
    float sfF = (1.0 - sfOpen) * 1.35 - sfAge * 0.9;
    sfL.xy = sfDir * (min(sfRad, 0.045) + sfT * cos(sfF));
    sfL.z += sfT * sin(sfF);
    sfL.z += sin(sfTime * 6.0 + sfPh + aSf.w * 9.0) * 0.0012 * aSf.y * sfWk;
  }
  sfL *= mix(0.62, 1.0, aSfI.y);
  transformed = SF_HC + sfBendL - vec3(0.0, sfDrop, 0.0) + sfRotX(sfL, sfPitch);
  sfY = 1.0;
} else {
  float sfY2 = clamp(sfY, 0.0, 1.0);
  if (sfPart < 0.5) {
    float sfAw = smoothstep(0.86, 0.96, sfY);
    transformed += (sfRotX(vec3(0.0, 0.0, -0.02), sfPitch) - sfRotX(vec3(0.0, 0.0, -0.02), SF_P0)) * sfAw;
  }
  transformed += sfBendL * sfY2 * sfY2;
  transformed.y -= sfDrop * sfY2;
  // explore only: sink the stem foot so it never floats over the faceted ground mesh
  if (sfPart < 0.5 && sfY < 0.01) transformed.y -= 0.1 * sfNear / sfS;
}
vSfB = vec4(sfOpen, sfAge, sfRnd, sfY);
`,Eo=`
uniform vec3 sfSunCol;
uniform float sfTrans;
uniform float sfDew;
varying vec4 vSfA;
varying vec4 vSfB;
const float SF_N = 1100.0;
float sfFibA(float f) { float x = f * 2.39996323; return x - 6.28318531 * floor(x / 6.28318531 + 0.5); }
// nearest seed of a Vogel (golden angle) spiral in constant time: the seeds form a lattice in
// (angle, index) space, a pair of consecutive Fibonacci parastichies is a reduced basis there.
vec4 sfPhyllo(vec2 q) {
  float r = max(length(q), 1e-4);
  float th = atan(q.y, q.x + 1e-7);
  float s = r * r * SF_N;
  float tt = 1.5 * r * sqrt(3.14159265 * SF_N);
  float fa = 13.0;
  float fb = 21.0;
  if (tt > 27.0) { fa = 21.0; fb = 34.0; }
  if (tt > 44.0) { fa = 34.0; fb = 55.0; }
  if (tt > 72.0) { fa = 55.0; fb = 89.0; }
  if (tt > 116.0) { fa = 89.0; fb = 144.0; }
  vec2 b1 = vec2(sfFibA(fa), fa);
  vec2 b2 = vec2(sfFibA(fb), fb);
  float det = b1.x * b2.y - b2.x * b1.y;
  det = abs(det) < 1e-4 ? 6.28318531 : det;
  float u = (th * b2.y - b2.x * s) / det;
  float v = (b1.x * s - b1.y * th) / det;
  float u0 = floor(u + 0.5);
  float v0 = floor(v + 0.5);
  float best = 1e6;
  float bn = 0.0;
  for (int i = -1; i <= 1; i++) {
    for (int j = -1; j <= 1; j++) {
      float ii = u0 + float(i);
      float jj = v0 + float(j);
      float lt = ii * b1.x + jj * b2.x;
      float ls = ii * b1.y + jj * b2.y;
      if (ls < 0.0 || ls > SF_N) continue;
      float dt = (th - lt) * r;
      float ds = (s - ls) / (2.0 * r * SF_N);
      float dd = dt * dt + ds * ds;
      if (dd < best) { best = dd; bn = ls; }
    }
  }
  return vec4(sqrt(best) / 0.0534, bn / SF_N, fract(sin(bn * 12.9898 + 4.1) * 43758.5453), 1.0);
}
`,jo=`
float sfPartF = vSfA.x;
float sfDist = length(vSfW - cameraPosition);
float sfDet = 1.0 - smoothstep(7.0, 26.0, sfDist);
float sfH = 0.0;
float sfRough = 0.8;
float sfTk = 0.0;
float sfFz = 0.0;
float sfAo = mix(0.4, 1.0, smoothstep(0.05, 0.78, vSfB.w));
vec3 sfAlb = diffuseColor.rgb;
if (sfPartF > 0.5 && sfPartF < 1.5) {
  vec2 q = vSfA.yz;
  float r = length(q);
  vec4 ph = sfPhyllo(q);
  float dome = clamp(1.0 - ph.x * ph.x * 3.4, 0.0, 1.0);
  float rb = mix(0.76, 0.42, fract(vSfB.z * 3.7));
  float band = smoothstep(rb - 0.15, rb - 0.04, r) * (1.0 - smoothstep(rb + 0.03, rb + 0.13, r));
  vec3 cIn = mix(vec3(0.13, 0.15, 0.03), vec3(0.05, 0.032, 0.011), smoothstep(0.07, 0.26, r));
  vec3 cOut = vec3(0.042, 0.02, 0.012);
  vec3 seedC = mix(cIn, cOut, smoothstep(rb, rb + 0.07, r)) * (0.72 + 0.56 * ph.z);
  vec3 pollen = vec3(0.6, 0.38, 0.05) * (0.8 + 0.35 * ph.z);
  vec3 dcol = mix(seedC, pollen, band * smoothstep(0.15, 0.85, dome));
  dcol *= mix(0.5, 1.0, dome);
  dcol = mix(dcol, vec3(0.28, 0.12, 0.02), smoothstep(0.93, 1.0, r) * 0.6);
  vec3 avg = mix(vec3(0.055, 0.032, 0.013), vec3(0.26, 0.17, 0.03), band * 0.55);
  sfAlb = mix(avg, dcol, sfDet);
  sfAlb = mix(vec3(0.09, 0.14, 0.03), sfAlb, smoothstep(0.25, 0.7, vSfB.x));
  sfAlb *= 1.0 - 0.45 * vSfB.y;
  sfH = (dome * 0.0016 + band * dome * 0.0005) * sfDet;
  sfRough = 0.8 - band * 0.18;
  sfAo = 1.0;
} else if (sfPartF > 1.5 && sfPartF < 2.5) {
  float pu = vSfA.y;
  float pv = vSfA.z;
  vec3 pc = mix(vec3(0.45, 0.16, 0.01), vec3(0.74, 0.42, 0.03), smoothstep(0.0, 0.32, pu));
  pc = mix(pc, vec3(0.8, 0.55, 0.07), smoothstep(0.45, 1.0, pu) * 0.75);
  float vein = abs(sin(pv * 12.0 + sin(pu * 3.0 + vSfB.z * 9.0) * 0.7));
  float vm = smoothstep(0.0, 0.3, vein);
  pc *= mix(0.84, 1.0, vm);
  pc *= 0.9 + 0.2 * sfNoise(vec2(pv * 5.0 + vSfB.z * 31.0, pu * 2.5 + vSfA.w * 7.0));
  float hue = fract(vSfB.z * 7.13);
  pc *= mix(vec3(1.0), vec3(1.05, 0.86, 0.62), hue * hue * 0.6);
  pc = mix(pc, vec3(0.24, 0.11, 0.03), vSfB.y * 0.8);
  pc = mix(vec3(0.11, 0.16, 0.035), pc, smoothstep(0.2, 0.65, vSfB.x));
  sfAlb = pc;
  sfH = -(1.0 - vm) * 0.00035 * sfDet;
  sfTk = 0.62 * mix(0.68, 1.0, vm) * (0.55 + 0.45 * pu);
  sfRough = 0.6;
  sfFz = 0.12;
  sfAo = mix(0.72, 1.0, smoothstep(0.0, 0.4, pu));
  sfH -= (1.0 - abs(pv)) * 0.0006 * sfDet;
} else if (sfPartF > 2.5 && sfPartF < 3.5) {
  float lu = vSfA.y;
  float lv = vSfA.z;
  float av = abs(lv);
  vec3 lc = mix(vec3(0.07, 0.115, 0.02), vec3(0.115, 0.165, 0.03), sfNoise(vec2(lu * 6.0, lv * 3.0) + vSfB.z * 17.0));
  float mid = 1.0 - smoothstep(0.02, 0.07, av);
  float lat = abs(fract(lu * 7.0 - av * 1.5 + vSfA.w) - 0.5);
  float latv = (1.0 - smoothstep(0.02, 0.06, lat)) * smoothstep(0.05, 0.15, av) * (1.0 - smoothstep(0.75, 0.95, av));
  float net = sfNoise(vec2(lu * 40.0, lv * 22.0));
  lc = mix(lc, vec3(0.19, 0.24, 0.07), mid * 0.8 + latv * 0.35);
  lc *= 0.92 + 0.16 * net;
  float yel = smoothstep(0.32, 0.05, vSfB.w) * step(0.6, fract(vSfA.w * 5.3));
  lc = mix(lc, vec3(0.3, 0.23, 0.05), yel * smoothstep(0.4, 1.0, av + 0.3 * lu));
  float sfUnder = gl_FrontFacing ? 0.0 : 1.0;
  lc = mix(lc, vec3(0.16, 0.19, 0.085), 0.45 * sfUnder);
  sfAlb = lc * mix(1.0, 0.86, smoothstep(0.82, 1.0, av));
  sfH = ((mid * 0.0015 + latv * 0.0006) * mix(-1.0, 1.0, sfUnder) + net * 0.00015) * sfDet;
  sfTk = 0.4;
  sfRough = 0.72;
  sfFz = 0.5;
} else {
  float hair = sfNoise(vec2(vSfA.y * 60.0, vSfA.z * 400.0));
  sfAlb = diffuseColor.rgb * (0.9 + 0.2 * hair);
  sfH = hair * 0.0003 * sfDet;
  sfRough = 0.78;
  sfFz = 1.0;
  sfTk = 0.06;
}
float sfDewK = 0.0;
if (sfDew > 0.001 && sfPartF > 1.5 && sfPartF < 3.5 && sfDist < 10.0) {
  vec2 dg = vSfA.yz * (sfPartF < 2.5 ? vec2(9.0, 3.0) : vec2(14.0, 7.0));
  vec2 dc = floor(dg);
  vec2 dfr = fract(dg) - 0.5;
  float dh = sfHash(dc + vSfB.z * 37.0);
  vec2 jo = (vec2(sfHash(dc + 3.1), sfHash(dc + 7.7)) - 0.5) * 0.4;
  float rr = 0.12 + 0.18 * sfHash(dc + 1.3);
  float dd = length(dfr - jo) / rr;
  float on = step(1.0 - sfDew * 0.3, dh) * (1.0 - smoothstep(6.0, 10.0, sfDist));
  float drop = on * clamp(1.0 - dd * dd, 0.0, 1.0);
  sfDewK = on * (1.0 - smoothstep(0.85, 1.0, dd));
  sfH += sqrt(drop) * 0.0012;
  sfRough = mix(sfRough, 0.12, sfDewK);
}
diffuseColor.rgb = sfAlb * sfAo * mix(1.0, 0.82, sfDewK);
`,qo=`
roughnessFactor = sfRough;
`,Ho=`
normal = sfPerturb(-vViewPosition, normal, vec2(dFdx(sfH), dFdy(sfH)), faceDirection);
`,zi=`
{
  vec3 sfLv = normalize((viewMatrix * vec4(sfSunDir, 0.0)).xyz);
  vec3 sfVv = normalize(vViewPosition);
  float sfBack = max(dot(-normal, sfLv), 0.0);
  float sfFwd = max(dot(-sfVv, sfLv), 0.0);
  float sfF2 = sfFwd * sfFwd;
  float sfF8 = sfF2 * sfF2;
  sfF8 *= sfF8;
  float sfTr = sfBack * (0.2 + 0.5 * sfF2 + 0.6 * sfF8);
  totalEmissiveRadiance += diffuseColor.rgb * sfSunCol * sfTr * sfTk * sfTrans * mix(0.12, 1.0, sfSunVis);
  float sfRim = 1.0 - max(dot(normal, sfVv), 0.0);
  sfRim = sfRim * sfRim * sfRim;
  totalEmissiveRadiance += sfSunCol * vec3(0.9, 0.85, 0.6) * sfRim * sfFz * (0.02 + 0.1 * sfF2) * sfTrans * mix(0.3, 1.0, sfSunVis) * sfSkyOcc;
}
`,Vo=`
uniform float sfTime;
uniform float sfWind;
uniform vec2 sfWindDir;
uniform float sfBreezeZ;
uniform float sfBreezeAmp;
uniform float sfPush;
uniform float sfCalm;
varying float vSfGy;
`+_s,Yo=`
vec3 sfGp = vec3(0.0);
float sfGs = 1.0;
float sfGsx = 1.0;
float sfGyaw = 0.0;
#ifdef USE_INSTANCING
sfGp = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.0)).xyz;
sfGs = max(length(instanceMatrix[1].xyz), 0.001);
sfGsx = max(length(instanceMatrix[0].xyz), 0.001);
sfGyaw = atan(-instanceMatrix[0].z, instanceMatrix[0].x + 1e-6);
#endif
float sfGy = clamp(transformed.y / 0.6, 0.0, 1.0);
vSfGy = sfGy;
float sfGk = sfWind * (1.0 - sfCalm);
float sfGw = 0.5 + 0.5 * sin(sfTime * 1.1 - dot(sfGp.xz, sfWindDir) * 0.12);
vec2 sfGb = sfWindDir * sfGk * (0.05 + 0.08 * sfGw * sfGw);
sfGb += vec2(sin(sfTime * 2.3 + sfGp.x * 1.7), cos(sfTime * 1.9 + sfGp.z * 1.3)) * 0.02 * sfGk;
float sfGbw = (sfGp.z - sfBreezeZ) / 7.0;
sfGb += vec2(0.12, -1.0) * sfBreezeAmp * exp(-sfGbw * sfGbw) * 0.18;
vec2 sfGc = sfGp.xz - cameraPosition.xz;
float sfGcl = length(sfGc);
float sfGck = max(1.0 - sfGcl / 0.9, 0.0) * sfPush * (1.0 - smoothstep(sfGp.y + 0.5, sfGp.y + 2.0, cameraPosition.y));
sfGb += (sfGc / max(sfGcl, 0.0001)) * sfGck * 0.4;
vec3 sfGbl = sfRotY(vec3(sfGb.x, 0.0, sfGb.y), -sfGyaw);
transformed.xz += sfGbl.xz * sfGy * sfGy / sfGsx;
transformed.y -= dot(sfGb, sfGb) * 0.3 * sfGy / sfGs;
`,Uo=`
uniform vec3 sfSunCol;
uniform float sfTrans;
uniform vec4 sfOakAo;
uniform float sfOakY;
varying float vSfGy;
`,Zo=`
float sfTk = 0.35;
float sfFz = 0.2;
diffuseColor.rgb *= 0.93 + 0.1 * sfHash(floor(vSfW.xz * 2.0 + 0.5));
diffuseColor.rgb *= mix(0.4, 1.0, smoothstep(0.0, 0.85, vSfGy));
vec2 sfOg = (vSfW.xz - sfOakAo.xy) * sfOakAo.z;
diffuseColor.rgb *= 1.0 - sfOakAo.w * 0.8 * exp(-dot(sfOg, sfOg)) * (1.0 - smoothstep(sfOakY + 1.0, sfOakY + 3.0, vSfW.y));
`,Xo=`
uniform vec4 sfOakAo;
`,Ko=`
float sfTd = length(vSfW - cameraPosition);
float sfTf = 1.0 - smoothstep(30.0, 160.0, sfTd);
vec3 sfWn0 = normalize((vec4(vNormal, 0.0) * viewMatrix).xyz + vec3(0.0, 1e-5, 0.0));
float sfSteep = 1.0 - smoothstep(0.55, 0.85, sfWn0.y);
float sfTn = sfFbm3(vSfW.xz * 0.9);
float sfTg = sfNoise(vSfW.xz * 7.0) * 0.6 + sfNoise(vSfW.xz * 23.0) * 0.4;
float sfRk = sfFbm3(vec2(vSfW.x + vSfW.z, vSfW.y * 2.5) * 0.35);
diffuseColor.rgb *= 1.0 + ((sfTn - 0.5) * 0.35 + (sfTg - 0.5) * 0.3 * (1.0 - sfSteep)) * sfTf;
float sfStrata = 0.5 + 0.5 * sin(vSfW.y * 1.7 + sfRk * 5.0);
diffuseColor.rgb *= 1.0 - sfSteep * (0.25 * sfStrata * sfStrata + 0.2 * (1.0 - sfRk));
float sfTh = (sfTn * 0.05 + sfTg * 0.015) * sfTf * (1.0 - sfSteep) + sfSteep * (sfRk * 0.6 + sfStrata * 0.12) * (1.0 - smoothstep(60.0, 400.0, sfTd));
float sfTnr = (1.0 - smoothstep(4.0, 14.0, sfTd)) * (1.0 - sfSteep);
float sfPeb = sfNoise(vSfW.xz * 38.0);
diffuseColor.rgb *= 1.0 - 0.08 * sfTnr * (1.0 - sfPeb);
sfTh += (smoothstep(0.62, 0.85, sfPeb) * 0.012 + sfNoise(vSfW.xz * 90.0) * 0.003) * sfTnr;
vec2 sfOq = (vSfW.xz - sfOakAo.xy) * sfOakAo.z;
diffuseColor.rgb *= 1.0 - sfOakAo.w * exp(-dot(sfOq, sfOq));
`,Qo=`
normal = sfPerturb(-vViewPosition, normal, vec2(dFdx(sfTh), dFdy(sfTh)), faceDirection);
`,Jo=`
vec3 sfMn = normalize((vec4(vNormal, 0.0) * viewMatrix).xyz + vec3(0.0, 1e-5, 0.0));
float sfMs = sfNoise(vSfW.xz * 0.012) * 70.0 + sfNoise(vSfW.xz * 0.05) * 20.0;
float sfSnow = smoothstep(sfCloudY + 150.0 + sfMs, sfCloudY + 210.0 + sfMs, vSfW.y) * smoothstep(0.42, 0.7, sfMn.y);
float sfMr = sfNoise(vSfW.xz * 0.03 + vSfW.y * 0.02);
diffuseColor.rgb *= 0.8 + 0.4 * sfMr;
float sfMl = dot(sfMn, sfSunDir);
diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.46, 0.52, 0.64), vec3(0.6, 0.62, 0.68), smoothstep(-0.25, 0.35, sfMl)), sfSnow);
diffuseColor.rgb *= mix(0.86, 1.0, smoothstep(760.0, 1000.0, length(vSfW.xz)));
`,$o=`
float sfMh = (sfFbm3(vSfW.xz * 0.006) * 34.0 + sfNoise(vSfW.xz * 0.03) * 7.0) * (1.0 - 0.5 * sfSnow);
normal = sfPerturb(-vViewPosition, normal, vec2(dFdx(sfMh), dFdy(sfMh)), faceDirection);
`,en=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 wp = vec4(position + cameraPosition, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
  gl_Position.z = gl_Position.w * 0.99999;
}
`,tn=Ut+Yt+`
uniform vec3 sfZenith;
uniform vec3 sfMid;
uniform vec3 sfSunCol;
uniform vec3 sfCloudLit;
uniform vec3 sfCloudShade;
uniform vec3 sfAnti;
uniform float sfTime;
uniform float sfSunGlow;
varying vec3 vDir;
void main() {
  float L = length(vDir);
  vec3 d = L > 0.0001 ? vDir / L : vec3(0.0, 1.0, 0.0);
  float h = d.y;
  float hp = max(h, 0.0);
  vec3 haze = sfHazeColor(d);
  vec3 sky = mix(sfMid, sfZenith, pow(smoothstep(0.0, 0.85, hp), 0.7));
  float cs = clamp(dot(d, sfSunDir), -1.0, 1.0);
  float sa = acos(cs);
  sky = mix(sky, sfHazeSun, exp(-sa * 2.4) * 0.45 * (1.0 - smoothstep(0.0, 0.5, hp)));
  float anti = max(-cs, 0.0);
  sky = mix(sky, sfAnti, anti * (1.0 - smoothstep(0.02, 0.24, hp)) * 0.45);
  vec2 sp = d.xz / (hp + 0.12);
  float ci = sfFbm5(vec2(sp.x * 0.9 + sp.y * 0.35, sp.y * 3.2 - sp.x * 0.6) + vec2(sfTime * 0.003, 0.0));
  float cm = smoothstep(0.54, 0.8, ci) * smoothstep(0.03, 0.12, h) * (1.0 - smoothstep(0.35, 0.7, h));
  vec3 ccol = mix(sfCloudShade, sfCloudLit, exp(-sa * 1.6) * 0.8 + 0.2 * smoothstep(0.6, 0.9, ci));
  sky = mix(sky, ccol, cm * 0.55);
  sky *= mix(vec3(1.0), sfAntiTint(d), 1.0 - smoothstep(0.0, 0.35, hp));
  vec3 c = mix(haze, sky, smoothstep(-0.01, 0.06, h));
  float disc = 1.0 - smoothstep(0.0085, 0.0105, sa);
  float halo = exp(-sa * 26.0) * 0.5 + exp(-sa * 7.0) * 0.12;
  c += sfSunCol * (disc * 3.0 + halo * sfSunGlow);
  c = (c == c) ? c : vec3(0.0);
  gl_FragColor = vec4(clamp(c, vec3(0.0), vec3(16.0)), 1.0);
}
`,sn=`
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,on=Ut+Yt+`
uniform float sfTime;
uniform vec3 sfCloudLit;
uniform vec3 sfCloudShade;
uniform vec3 sfSunCol;
uniform float sfSunUp;
varying vec3 vW;
void main() {
  vec3 dv = vW - cameraPosition;
  float dist = max(length(dv), 0.001);
  vec3 vd = dv / dist;
  vec2 p = vW.xz * 0.0045 + vec2(sfTime * 0.0016, sfTime * 0.0006);
  vec2 sxz = sfSunDir.xz / max(length(sfSunDir.xz), 1e-4);
  float h0 = sfFbm5(p);
  float hs = sfFbm5(p + sxz * 0.06);
  float lit = clamp(0.5 + (h0 - hs) * 6.0, 0.0, 1.0);
  float shadow = smoothstep(0.02, 0.12, hs - h0);
  float top = smoothstep(0.35, 0.8, h0);
  float farK = smoothstep(500.0, 1800.0, dist);
  lit = mix(lit, 0.55, farK);
  shadow *= 1.0 - farK;
  float k = clamp(lit * 0.7 + top * 0.45 - shadow * 0.5, 0.0, 1.0);
  vec3 c = mix(sfCloudShade, sfCloudLit, k * sfSunUp + 0.22 * (1.0 - sfSunUp));
  c = mix(c, c * vec3(0.9, 0.95, 1.04), (1.0 - top) * 0.35 * (1.0 - farK));
  c *= mix(vec3(1.0), sfAntiTint(vd), 0.6);
  float fwd = max(dot(vd, sfSunDir), 0.0);
  float f2 = fwd * fwd;
  float f8 = f2 * f2;
  f8 *= f8;
  c += sfSunCol * f8 * 0.3 * (0.4 + 0.6 * (1.0 - top)) * sfSunUp;
  float w = sfNoise(vW.xz * 0.05 + sfTime * 0.02);
  c *= 0.95 + 0.1 * w * (1.0 - smoothstep(150.0, 700.0, dist));
  vec3 fog = sfFogAmount3(vW, dist);
  float far = smoothstep(1800.0, 3800.0, length(vW.xz));
  c = mix(c, sfHazeColor(vd), max(fog, vec3(far)));
  c = (c == c) ? c : vec3(0.0);
  gl_FragColor = vec4(clamp(c, vec3(0.0), vec3(16.0)), 1.0);
}
`,nn=`
attribute vec3 aC;
attribute vec2 aS;
attribute float aR;
uniform float sfTime;
varying vec2 vUv;
varying float vR;
varying vec3 vW;
void main() {
  vec3 c = aC;
  c.x += sin(sfTime * 0.02 + aR * 6.0) * 8.0;
  c.z += cos(sfTime * 0.017 + aR * 4.0) * 5.0;
  vec2 dxz = cameraPosition.xz - c.xz;
  float l = length(dxz);
  vec2 n = l > 1e-4 ? dxz / l : vec2(0.0, 1.0);
  vec3 right = vec3(n.y, 0.0, -n.x);
  vec3 w = c + right * position.x * aS.x + vec3(0.0, position.y * aS.y, 0.0);
  vUv = vec2(position.x * 0.5 + 0.5, position.y);
  vR = aR;
  vW = w;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}
`,fn=Ut+Yt+`
uniform float sfTime;
uniform float sfMistOp;
uniform vec3 sfCloudLit;
varying vec2 vUv;
varying float vR;
varying vec3 vW;
void main() {
  vec2 q = vUv;
  float n = sfFbm3(vec2(q.x * 3.0 + vR * 17.0 + sfTime * 0.02, q.y * 2.0 - sfTime * 0.01));
  float edge = smoothstep(0.0, 0.25, q.x) * (1.0 - smoothstep(0.75, 1.0, q.x)) * smoothstep(0.0, 0.45, q.y) * (1.0 - smoothstep(0.55, 1.0, q.y));
  vec3 dv = vW - cameraPosition;
  float dist = max(length(dv), 0.001);
  float a = smoothstep(0.32, 0.78, n) * edge * sfMistOp * smoothstep(8.0, 40.0, dist);
  if (a < 0.003) discard;
  vec3 vd = dv / dist;
  float fwd = max(dot(vd, sfSunDir), 0.0);
  vec3 c = mix(sfMistCol, sfCloudLit, 0.25 + 0.35 * fwd * fwd * fwd);
  c = mix(c, sfHazeColor(vd), sfFogAmount3(vW, dist));
  c = (c == c) ? c : vec3(0.0);
  gl_FragColor = vec4(clamp(c, vec3(0.0), vec3(4.0)), clamp(a, 0.0, 1.0));
}
`,ln=`
attribute float aSeed;
uniform float sfTime;
uniform float sfScale;
uniform float sfLift;
uniform vec2 sfMoteC;
uniform vec3 sfSunDir;
uniform vec2 sfMoteO;
uniform float sfMoteDy;
uniform vec2 sfMoteFade;
uniform sampler2D sfLM;
uniform vec4 sfLMX;
uniform vec2 sfLMS;
varying float vA;
void main() {
  vec3 p = position;
  float t = sfTime * (0.12 + aSeed * 0.18) + aSeed * 40.0;
  p.x += sin(t * 1.3 + aSeed * 7.0) * 1.0 + sfTime * 0.18;
  p.y += sin(t * 0.9 + aSeed * 3.0) * 0.5 + sfLift * (1.0 + aSeed * 2.0);
  p.z += cos(t * 1.1 + aSeed * 5.0) * 1.0 - sfTime * 0.08;
  p.x = mod(p.x - sfMoteO.x + 30.0, 60.0) - 30.0 + sfMoteO.x;
  p.z = mod(p.z - sfMoteO.y + 30.0, 60.0) - 30.0 + sfMoteO.y;
  vec3 w = p + vec3(sfMoteC.x, sfMoteDy, sfMoteC.y);
  vec4 mv = viewMatrix * vec4(w, 1.0);
  float dz = max(-mv.z, 0.1);
  gl_PointSize = clamp(sfScale * (0.5 + aSeed) / dz, 1.0, 9.0);
  vec3 vd = w - cameraPosition;
  vd = vd / max(length(vd), 0.001);
  float bl = max(dot(vd, sfSunDir), 0.0);
  vA = (0.12 + 0.88 * bl * bl * bl) * (1.0 - smoothstep(sfMoteFade.x, sfMoteFade.y, dz)) * smoothstep(0.4, 1.5, dz) * (0.55 + 0.45 * sin(t * 3.0 + aSeed * 11.0));
  vec2 ld = w.xz - sfLMX.xy;
  vec2 luv = vec2(dot(ld, sfLMS), dot(ld, vec2(-sfLMS.y, sfLMS.x))) * sfLMX.z + 0.5;
  float lin = step(0.002, luv.x) * step(luv.x, 0.998) * step(0.002, luv.y) * step(luv.y, 0.998);
  float lv = smoothstep(-0.4, 0.4, w.y - texture2D(sfLM, clamp(luv, vec2(0.0), vec2(1.0))).r);
  vA *= mix(1.0, mix(0.25, 1.0, lv), lin);
  gl_Position = projectionMatrix * mv;
}
`,an=`
uniform vec3 sfColor;
uniform float sfOpacity;
varying float vA;
void main() {
  vec2 q = gl_PointCoord - 0.5;
  float r = length(q);
  float a = (1.0 - smoothstep(0.08, 0.5, r)) * vA * sfOpacity;
  if (a < 0.003) discard;
  gl_FragColor = vec4(min(sfColor * a, vec3(2.0)), 1.0);
}
`,cn=`
attribute vec4 aSeed;
uniform float sfDriftT;
uniform vec3 sfDriftC;
`+_s,rn=`
float sfDt = max(sfDriftT - aSeed.z * 1.8, 0.0);
float sfDu = clamp(sfDt / 12.0, 0.0, 1.0);
float sfDe = sfDu * sfDu * (3.0 - 2.0 * sfDu);
float sfDa = aSeed.x + sfDt * (0.8 + aSeed.w * 0.7);
float sfDr = 0.5 + aSeed.y * (0.6 + sfDu * 2.6);
float sfDs = smoothstep(0.0, 0.5, sfDt) * (1.0 - smoothstep(0.82, 1.0, sfDu)) * step(0.001, sfDriftT);
vec3 sfDc = sfDriftC + vec3(-16.0, 9.0, -150.0) * sfDe + vec3(0.0, 2.2 * sin(sfDu * 3.14159), 0.0);
vec3 sfDo = vec3(cos(sfDa), 0.45 * sin(sfDa * 0.7 + aSeed.x), sin(sfDa)) * sfDr;
float sfTa = sfDt * (2.0 + aSeed.w * 3.0) + aSeed.x;
objectNormal = sfRotX(sfRotY(objectNormal, sfTa * 1.3), sfTa * 0.9);
`,dn=`
transformed = sfDc + sfDo + sfRotX(sfRotY(transformed, sfTa * 1.3), sfTa * 0.9) * sfDs;
`,yn=`
uniform float sfTime;
uniform float sfFlapRate;
uniform float sfFlapAmp;
`,un=`
float sfFp = 0.0;
#ifdef USE_INSTANCING
sfFp = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453) * 6.2831;
#endif
float sfFa = sin(sfTime * sfFlapRate + sfFp) * sfFlapAmp * clamp(abs(transformed.x) * 4.0, 0.0, 1.0);
float sfFs = transformed.x < 0.0 ? -1.0 : 1.0;
float sfFc = cos(sfFa);
float sfFn = sin(sfFa);
transformed = vec3(transformed.x * sfFc, transformed.y + abs(transformed.x) * sfFn, transformed.z);
`,Q=(n,y)=>[n[0]+y[0],n[1]+y[1],n[2]+y[2]],je=(n,y)=>[n[0]-y[0],n[1]-y[1],n[2]-y[2]],x0=(n,y)=>[n[0]*y,n[1]*y,n[2]*y],Me=(n,y)=>[n[1]*y[2]-n[2]*y[1],n[2]*y[0]-n[0]*y[2],n[0]*y[1]-n[1]*y[0]],I0=(n,y=[0,1,0])=>{const i=Math.hypot(n[0],n[1],n[2]);return i>1e-12?[n[0]/i,n[1]/i,n[2]/i]:y.slice()};function ne(n,y,i,x,m){const w=1-m,h=w*w*w,k=3*w*w*m,z=3*w*m*m,S=m*m*m;return[n[0]*h+y[0]*k+i[0]*z+x[0]*S,n[1]*h+y[1]*k+i[1]*z+x[1]*S,n[2]*h+y[2]*k+i[2]*z+x[2]*S]}class R0{constructor(y){this.p=[],this.n=[],this.c=[],this.s=y?[]:null,this.i=[]}get count(){return this.p.length/3}v(y,i,x,m){return this.p.push(y[0],y[1],y[2]),this.n.push(i[0],i[1],i[2]),this.c.push(x.r,x.g,x.b),this.s&&this.s.push(m?m[0]:0,m?m[1]:0,m?m[2]:0,m?m[3]:0),this.count-1}t(y,i,x){this.i.push(y,i,x)}*gridGen(y,i,x,m){const w=[];for(let z=0;z<=y;z++){for(let S=0;S<=i;S++)w.push(x(z/y,S/i));(z&63)===63&&(yield 0)}const h=(z,S)=>w[Math.min(y,Math.max(0,z))*(i+1)+Math.min(i,Math.max(0,S))],k=this.count;for(let z=0;z<=y;z++){for(let S=0;S<=i;S++){const O=I0(Me(je(h(z+1,S),h(z-1,S)),je(h(z,S+1),h(z,S-1)))),B=m(z/y,S/i);this.v(h(z,S),O,B.c,B.s)}(z&63)===63&&(yield 0)}for(let z=0;z<y;z++)for(let S=0;S<i;S++){const O=k+z*(i+1)+S,B=O+i+1;this.q(O,B,B+1,O+1)}}q(y,i,x,m){this.i.push(y,i,x,y,x,m)}grid(y,i,x,m){const w=[];for(let z=0;z<=y;z++)for(let S=0;S<=i;S++)w.push(x(z/y,S/i));const h=(z,S)=>w[Math.min(y,Math.max(0,z))*(i+1)+Math.min(i,Math.max(0,S))],k=this.count;for(let z=0;z<=y;z++)for(let S=0;S<=i;S++){const O=I0(Me(je(h(z+1,S),h(z-1,S)),je(h(z,S+1),h(z,S-1)))),B=m(z/y,S/i);this.v(h(z,S),O,B.c,B.s)}for(let z=0;z<y;z++)for(let S=0;S<i;S++){const O=k+z*(i+1)+S,B=O+i+1;this.q(O,B,B+1,O+1)}}tube(y,i,x,m,w,h=[1,0,0]){const k=this.count;for(let z=0;z<=x;z++){const S=z/x,O=y(S),B=I0(je(y(Math.min(1,S+.01)),y(Math.max(0,S-.01)))),K=I0(Me(B,h),[0,0,1]),q=Me(K,B),U=i(S);for(let $=0;$<=m;$++){const n0=$/m*e0,c0=Q(x0(q,Math.cos(n0)),x0(K,Math.sin(n0))),R=w(S,$/m);this.v(Q(O,x0(c0,U)),c0,R.c,R.s)}}for(let z=0;z<x;z++)for(let S=0;S<m;S++){const O=k+z*(m+1)+S,B=O+m+1;this.q(O,O+1,B+1,B)}}box(y,i,x,m=0,w=0){const h=Math.cos(m),k=Math.sin(m),z=Math.cos(w),S=Math.sin(w),O=K=>{const q=K[1]*z-K[2]*S,U=K[1]*S+K[2]*z;return[y[0]+K[0]*h+U*k,y[1]+q,y[2]-K[0]*k+U*h]},B=[[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,1,0],[0,0,-1]],[[0,1,0],[0,0,1],[1,0,0]],[[0,-1,0],[0,0,-1],[1,0,0]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]];for(const[K,q,U]of B){const $=[i[0]/2,i[1]/2,i[2]/2],n0=(X,i0)=>O([K[0]*$[0]+q[0]*$[0]*X+U[0]*$[0]*i0,K[1]*$[1]+q[1]*$[1]*X+U[1]*$[1]*i0,K[2]*$[2]+q[2]*$[2]*X+U[2]*$[2]*i0]),c0=I0(je(O(K),O([0,0,0]))),R=this.v(n0(-1,-1),c0,x),G=this.v(n0(1,-1),c0,x),t0=this.v(n0(1,1),c0,x),Z=this.v(n0(-1,1),c0,x);this.q(R,G,t0,Z)}}build(){const y=new De;return y.setAttribute("position",new ye(this.p,3)),y.setAttribute("normal",new ye(this.n,3)),y.setAttribute("color",new ye(this.c,3)),this.s&&y.setAttribute("aSf",new ye(this.s,4)),y.setIndex(this.count>65535?new Mo(this.i,1):new wo(this.i,1)),y.computeBoundingSphere(),y}}const J0=.045,hn=[0,.985+.02*Math.sin(.45),.05-.02*Math.cos(.45)],jt=[[0,0,0],[0,.55,-.012],[0,.9,-.035],hn],Ss=n=>ne(jt[0],jt[1],jt[2],jt[3],n);function zs(n){const y=new R0(!0),i=qe(77+n*13),x=new D0,m=A("#26330f"),w=A("#5d7829"),h=A("#3e5a1c"),k=A("#3d5518"),z=A("#2f4712"),S=A("#ffffff");if(n<2)y.tube(Ss,R=>.0125*(1-.38*R)*(1+.25*Math.exp(-R*30)),n===0?10:6,n===0?7:5,(R,G)=>({c:x.copy(m).lerp(w,E(0,.45,R)).clone(),s:[0,G,R,0]}));else for(const[R,G]of[[1,0],[0,1]]){const Z=Ss(1),X=y.v([-R*.016,0,-G*.016],[G,0,-R],m,[0,0,0,0]),i0=y.v([R*.016,0,G*.016],[G,0,-R],m,[0,1,0,0]),L=y.v([Z[0]+R*.016*.6,Z[1],Z[2]+G*.016*.6],[G,0,-R],w,[0,1,1,0]),I=y.v([Z[0]-R*.016*.6,Z[1],Z[2]-G*.016*.6],[G,0,-R],w,[0,0,1,0]);y.q(X,i0,L,I)}const O=n===0?7:n===1?4:2;for(let R=0;R<O;R++){const G=.2+.6*(R/Math.max(1,O-1))+(i()-.5)*.04,t0=R*2.4+.6,Z=Ss(G),X=i(),i0=(.2-.085*G)*(.85+i()*.3),L=i0*.42,I=.8+i()*.5,J=[Math.cos(t0),0,Math.sin(t0)],y0=[-J[2],0,J[0]],s0=[0,1,0],r0=.05*(1-.4*G),V=.55-.3*G,l0=Q(Z,Q(x0(J,r0*Math.cos(V)),x0(s0,r0*Math.sin(V))));n===0&&y.tube(v0=>Q(Z,Q(x0(J,r0*Math.cos(V)*v0),x0(s0,r0*Math.sin(V)*v0-.008*v0*(1-v0)))),()=>.0032,2,3,(v0,k0)=>({c:w,s:[0,k0,G,0]}),[0,1,0]);const S0=n===0?5:n===1?3:2,P0=n===0?3:2;y.grid(S0,P0,(v0,k0)=>{const G0=1-2*k0,le=L*Math.pow(Math.sin(Math.PI*Math.pow(Math.max(v0,.001),.75)),.8),ae=i0*v0*(1-.15*v0),ce=i0*(.25*v0-.55*v0*v0)*I,W0=Math.abs(G0)*le*.25+(n===0?Math.sin(v0*16+R)*.004*G0*G0:0);return Q(l0,Q(Q(x0(J,ae),x0(y0,G0*le)),x0(s0,ce+W0)))},(v0,k0)=>({c:h,s:[3,v0,1-2*k0,X]}))}const B=n===0?5:n===1?3:1,K=n===0?36:n===1?18:8,q=R=>.004*(1-R/J0*(R/J0))+.0015,U=y.v([0,0,q(0)],[0,0,1],S,[1,0,0,0]);let $=null;for(let R=1;R<=B;R++){const G=J0*R/B,t0=[];for(let Z=0;Z<K;Z++){const X=Z/K*e0,i0=Math.cos(X)*G,L=Math.sin(X)*G;t0.push(y.v([i0,L,q(G)],I0([i0/J0*.18,L/J0*.18,1]),S,[1,i0/J0,L/J0,0]))}for(let Z=0;Z<K;Z++){const X=(Z+1)%K;$?y.q($[Z],t0[Z],t0[X],$[X]):y.t(U,t0[Z],t0[X])}$=t0}const n0=n===0?[[21,0,0],[13,.5,.0024]]:n===1?[[21,0,0]]:[];for(const[R,G,t0]of n0)for(let Z=0;Z<R;Z++){const X=(Z+G+(i()-.5)*.3)/R*e0,i0=Math.cos(X),L=Math.sin(X),I=.047*(.85+.3*i())*(t0>0?.92:1),J=.0088*(.85+.3*i()),y0=.12+i()*.18,s0=(i()-.5)*.6,r0=i();y.grid(n===0?4:2,2,(V,l0)=>{const S0=l0*2-1,P0=J0*.9+V*I,v0=J*(.35+.65*Math.sin(Math.PI*.5*Math.min(1,V*2.2)))*(1-.8*V*V*V),k0=s0*V,G0=S0*v0,le=t0+.08*I*V-y0*I*V*V-(1-Math.abs(S0))*.0012+G0*Math.sin(k0);return[i0*P0-L*G0*Math.cos(k0),L*P0+i0*G0*Math.cos(k0),le]},(V,l0)=>({c:S,s:[2,V,l0*2-1,r0]}))}if(n===2)for(let R=0;R<13;R++){const G=R/13*e0,t0=G-.2,Z=G+.2,X=i(),i0=y.v([Math.cos(t0)*J0*.9,Math.sin(t0)*J0*.9,.001],[0,0,1],S,[2,0,-1,X]),L=y.v([Math.cos(Z)*J0*.9,Math.sin(Z)*J0*.9,.001],[0,0,1],S,[2,0,1,X]),I=y.v([Math.cos(G)*(J0+.045),Math.sin(G)*(J0+.045),-.006],[0,0,1],S,[2,1,0,X]);y.t(i0,L,I)}if(n<2&&y.grid(n===0?4:2,n===0?24:12,(R,G)=>{const t0=G*e0,Z=J0*1.04*Math.pow(Math.cos(R*Math.PI/2),.8),X=-.02*Math.sin(R*Math.PI/2)-5e-4;return[Math.cos(t0)*Z,Math.sin(t0)*Z,X]},(R,G)=>({c:k,s:[4,G,R,0]})),n===0)for(let R=0;R<26;R++){const G=R/26*e0+R%2*.12,t0=Math.cos(G),Z=Math.sin(G),X=R%2;y.grid(2,1,(i0,L)=>{const I=L*2-1,J=J0*(.95+.48*i0),y0=.0062*(1-i0)*(1-i0*.3),s0=-.0035-X*.0015-.011*i0+.006*i0*i0;return[t0*J-Z*I*y0,Z*J+t0*I*y0,s0]},(i0,L)=>({c:z,s:[4,i0,L*2-1,0]}))}const c0=y.build();return c0.boundingSphere=new vt(new $0(0,.55,.02),.74),c0.boundingBox=new Li(new $0(-.3,-.05,-.3),new $0(.3,1.12,.32)),c0}function qt(n){const y=new R0(!1),i=qe(5+n*7),x=new D0,m=A("#1c260b"),w=A("#66782c"),h=A("#a39448"),k=n===0?11:4,z=n===0?3:2;for(let O=0;O<k;O++){const B=i()*e0,K=.26+i()*.34,q=.12+i()*.38,U=.005+i()*.005,$=i()<.22,n0=i()*.07,c0=Math.cos(B+1.3)*n0,R=Math.sin(B+1.3)*n0,G=[Math.cos(B),0,Math.sin(B)],t0=[-G[2],0,G[0]],Z=I0([G[0]*.35,.9,G[2]*.35]);let X=null;for(let i0=0;i0<=z;i0++){const L=i0/z,I=c0+G[0]*q*K*L*L,J=K*L*(1-.18*L*L),y0=R+G[2]*q*K*L*L,s0=U*(1-L*.92);x.copy(m).lerp($?h:w,Math.pow(L,.7));const r0=y.v([I-t0[0]*s0,J,y0-t0[2]*s0],Z,x),V=y.v([I+t0[0]*s0,J,y0+t0[2]*s0],Z,x);X&&y.q(X[0],X[1],V,r0),X=[r0,V]}}const S=y.build();return S.boundingSphere=new vt(new $0(0,.25,0),.6),S}function Ht(n,y,i,x,m,w,h=0){const k=I0([0,1,h]),z=n.v(Q(y,[0,.004,0]),k,w);for(let S=0;S<x;S++){const O=S/x*e0,B=O-Math.PI/x*.8,K=O+Math.PI/x*.8,q=n.v(Q(y,[Math.cos(B)*i*.25,0,Math.sin(B)*i*.25]),k,m),U=n.v(Q(y,[Math.cos(O)*i,-i*.15,Math.sin(O)*i]),k,m),$=n.v(Q(y,[Math.cos(K)*i*.25,0,Math.sin(K)*i*.25]),k,m);n.t(z,$,U),n.t(z,U,q)}}function ot(n,y,i,x,m){const w=I0(je(i,y)),h=I0(Me(w,[0,0,1]),[1,0,0]),k=I0(Me(h,w)),z=n.v(Q(y,x0(h,-x)),k,m),S=n.v(Q(y,x0(h,x)),k,m),O=n.v(Q(i,x0(h,x*.6)),k,m),B=n.v(Q(i,x0(h,-x*.6)),k,m);n.q(z,S,O,B);const K=I0(Me(w,h)),q=n.v(Q(y,x0(K,-x)),h,m),U=n.v(Q(y,x0(K,x)),h,m),$=n.v(Q(i,x0(K,x*.6)),h,m),n0=n.v(Q(i,x0(K,-x*.6)),h,m);n.q(q,U,$,n0)}function Fi(n){const y=new R0(!1),i=qe(31+n*5),x=A("#3d5420");if(n===0){const w=[0,.72,0];ot(y,[0,0,0],w,.004,x);for(let h=0;h<4;h++){const k=h*2.2,z=.36+h*.1,S=[Math.cos(k)*.07,z,Math.sin(k)*.07];ot(y,[0,z-.08,0],S,.0025,x),Ht(y,S,.018+i()*.006,12,A("#6f8fdc"),A("#5a6cb8"),.4)}Ht(y,w,.02,12,A("#7d9be2"),A("#5a6cb8"),.3)}else if(n===1){ot(y,[0,0,0],[0,.5,0],.0035,x);for(let h=0;h<9;h++){const k=i()*e0,z=Math.sqrt(i())*.04;Ht(y,[Math.cos(k)*z,.5+i()*.01,Math.sin(k)*z],.008,5,A("#e6e1cf"),A("#cfc5a4"))}}else for(let w=0;w<2;w++){const h=w*2.7+.4,k=[Math.cos(h)*.04,.3+w*.07,Math.sin(h)*.04];ot(y,[0,0,0],k,.0025,x),Ht(y,k,.017,14,A("#d8ad1d"),A("#b9860f"),.5)}const m=y.build();return m.boundingSphere=new vt(new $0(0,.35,0),.5),m}function Fs(n,y,i){return(fe(n+3.1,y)+fe(y-1.7,i)+fe(i+5.3,n))/3}function ks(n,y=3){const i=new go(1,y),x=i.attributes.position,m=new Map,w=[],h=[];for(let U=0;U<x.count;U++){const $=x.getX(U),n0=x.getY(U),c0=x.getZ(U),R=Math.round($*1e4)+","+Math.round(n0*1e4)+","+Math.round(c0*1e4);let G=m.get(R);G===void 0&&(G=w.length/3,m.set(R,G),w.push($,n0,c0)),h.push(G)}i.dispose();const k=[],z=new D0,S=A("#7b7468"),O=A("#47423d"),B=A("#9a9460"),K=A("#c9c0a0");for(let U=0;U<w.length;U+=3){let $=w[U],n0=w[U+1],c0=w[U+2];const R=Fs($*1.6+n,n0*1.6,c0*1.6)*.7+Fs($*4.1,n0*4.1+n,c0*4.1)*.3,G=Math.abs(Math.sin($*3.1+n)*Math.cos(c0*2.7-n))*.08,t0=.72+.55*R-G;$*=t0,n0*=t0*.62,c0*=t0,n0<-.25&&(n0=-.25+(n0+.25)*.2),w[U]=$,w[U+1]=n0,w[U+2]=c0;const Z=Fs($*3+9,n0*3,c0*3-n);z.copy(S).lerp(O,E(.55,.3,R)*.8+E(0,-.25,n0)*.5),n0>-.05&&z.lerp(Z>.62?K:B,E(.52,.7,Z)*.75),k.push(z.r,z.g,z.b)}const q=new De;return q.setAttribute("position",new ye(w,3)),q.setAttribute("color",new ye(k,3)),q.setIndex(h),q.computeVertexNormals(),q.computeBoundingSphere(),q}function pn(n){const y=new R0(!1),i=A("#4a4037"),x=A("#2f2925"),m=new D0,w=[],h=S=>({c:m.copy(x).lerp(i,.3+.5*n()).clone()}),k=[[0,-.4,0],[.3,1.6,.1],[.2,3.2,-.2],[.6,4.4,.1]];y.tube(S=>ne(k[0],k[1],k[2],k[3],S),S=>.78*(1-.45*S)+.25*Math.exp(-S*12),10,14,h);const z=(S,O,B,K,q)=>{const U=I0(O),$=I0(Me(U,[0,1,0]),[1,0,0]),n0=Q(Q(S,x0(U,B*.35)),[0,B*.08,0]),c0=Q(Q(S,x0(U,B*.7)),x0($,(n()-.5)*B*.3)),R=Q(Q(S,x0(U,B)),[0,-B*.05*q,0]);if(y.tube(G=>ne(S,n0,c0,R,G),G=>K*(1-.65*G),6,q===0?8:5,h,[0,1,0]),q<1)for(let G=0;G<3;G++){const t0=.45+G*.22,Z=ne(S,n0,c0,R,t0),X=n()*e0;z(Z,Q(U,[Math.cos(X)*.8,.5+n()*.4,Math.sin(X)*.8]),B*(.45+n()*.2),K*.45,q+1)}w.push(R)};for(let S=0;S<6;S++){const O=S*1.05+n()*.4,B=.35+n()*.45;z([.5,3.6+n()*.8,0],[Math.cos(O),B,Math.sin(O)],5.5+n()*2.5,.32,0)}return{geo:y.build(),tips:w}}function ki(){const n=new R0(!1),y=qe(404),i=A("#2f4219"),x=A("#4e6427");for(let w=0;w<6;w++){const h=y()*e0,k=(y()-.3)*1.2,z=.11+y()*.05,S=z*.38,O=I0([Math.cos(h),k,Math.sin(h)]),B=I0(Me(O,[0,1,0]),[1,0,0]),K=I0(Me(B,O)),q=x0(O,.05),U=new D0().copy(i).lerp(x,y()),$=n.v(q,K,U),n0=n.v(Q(q,Q(x0(O,z*.45),x0(B,S))),K,U),c0=n.v(Q(q,x0(O,z)),K,U),R=n.v(Q(q,Q(x0(O,z*.45),x0(B,-S))),K,U);n.q($,n0,c0,R)}const m=n.build();return m.boundingSphere=new vt(new $0(0,0,0),.25),m}function Ci(){const n=new R0(!1),y=A("#776b5b"),i=A("#5c5248"),x=A("#2b2826");n.box([0,.45,.06],[1.8,.045,.16],y),n.box([0,.452,-.12],[1.8,.045,.16],i),n.box([0,.72,-.24],[1.8,.12,.035],y,0,-.18),n.box([0,.9,-.27],[1.8,.1,.035],i,0,-.18);for(const m of[-.78,.78])n.box([m,.22,.08],[.06,.44,.06],x),n.box([m,.22,-.16],[.06,.44,.06],x),n.box([m,.66,-.25],[.05,.5,.05],x,0,-.18),n.box([m,.62,-.02],[.05,.04,.42],x);return n.build()}function mn(n){const y=new R0(!1),i=new D0,x=A("#857d70"),m=A("#5a554e");let w=0;for(let h=0;h<7;h++){const k=.62-h*.075,z=.16+n()*.06;y.box([(n()-.5)*.08,w+z/2,(n()-.5)*.08],[k*1.3,z,k],i.copy(x).lerp(m,n()).clone(),n()*e0,(n()-.5)*.12),w+=z*.92}return y.build()}function vn(){const n=new R0(!1),y=A("#b98a1c"),i=A("#1c160e"),x=A("#c8ccd0");n.grid(6,6,(m,w)=>{const h=w*e0,k=(m-.5)*.017,z=.0058*Math.sin(Math.PI*Math.max(.04,m))+4e-4;return[Math.cos(h)*z,Math.sin(h)*z,k]},m=>({c:Math.floor(m*6)%2===0||m>.8?i:y}));for(const m of[-1,1]){const w=n.v([0,.004,.002],[0,1,0],x),h=n.v([m*.013,.006,.006],[0,1,0],x),k=n.v([m*.012,.005,-.004],[0,1,0],x);n.t(w,h,k)}return n.build()}function xn(){const n=new R0(!1),y=A("#24201a"),i=A("#ffffff");ot(n,[0,0,-.012],[0,0,.012],.0016,y);for(const x of[-1,1]){const m=n.v([0,0,.004],[0,1,0],i),w=n.v([x*.026,0,.018],[0,1,0],i),h=n.v([x*.03,0,0],[0,1,0],i),k=n.v([0,0,-.002],[0,1,0],i);n.q(m,w,h,k);const z=n.v([0,0,-.002],[0,1,0],i),S=n.v([x*.024,0,-.004],[0,1,0],i),O=n.v([x*.014,0,-.02],[0,1,0],i),B=n.v([0,0,-.01],[0,1,0],i);n.q(z,S,O,B)}return n.build()}function Mn(){const n=new R0(!1),y=A("#1d1b1e");ot(n,[0,0,-.09],[0,0,.08],.012,y);for(const i of[-1,1]){const x=n.v([0,0,.03],[0,1,0],y),m=n.v([i*.13,.01,-.02],[0,1,0],y),w=n.v([i*.2,0,-.07],[0,1,0],y),h=n.v([0,0,-.03],[0,1,0],y);n.q(x,m,w,h)}return n.build()}const Wi=w0(Re[0],Re[1])+2.7,ht=[Re[0],+Wi.toFixed(2),Re[1]],tt=[-5,+(Wi-5.3).toFixed(2),-76],Cs={haze:["#4f5672","#a8979b"],hazeSun:["#8f5a63","#d89470"],zenith:["#0b1430","#1d3a6e"],mid:["#434d70","#7f8fb2"],sunCol:["#ff7f55","#ffd09a"],cloudLit:["#7a7290","#e2b495"],cloudShade:["#343b58","#827f9e"],anti:["#4f4560","#a68c9c"]},wn=512,Ds=470,Ni=Math.tan(Ls),pt=Math.sin(He),mt=-Math.cos(He);function*Ai(n,y,i,x){const m=wn,w=Ds/m,h=m/Ds,k=m*m,z=-1e3,S=(L,I)=>((L-D[0])*pt+(I-D[1])*mt)*h+m/2,O=(L,I)=>(-(L-D[0])*mt+(I-D[1])*pt)*h+m/2,B=(L,I)=>D[0]+((L+.5-m/2)*pt-(I+.5-m/2)*mt)*w,K=(L,I)=>D[1]+((L+.5-m/2)*mt+(I+.5-m/2)*pt)*w,q=64,U=new Float32Array((q+1)*(q+1));for(let L=0;L<=q;L++){for(let I=0;I<=q;I++){const J=I*m/q-.5,y0=L*m/q-.5,s0=x(B(J,y0),K(J,y0));U[L*(q+1)+I]=Number.isFinite(s0)?s0:0}L%16===15&&(yield)}const $=new Float32Array(k);for(let L=0;L<m;L++){(L&127)===127&&(yield);for(let I=0;I<m;I++){const J=(I+.5)*q/m,y0=(L+.5)*q/m,s0=Math.min(q-1,Math.floor(J)),r0=Math.min(q-1,Math.floor(y0)),V=J-s0,l0=y0-r0,S0=U[r0*(q+1)+s0]*(1-V)+U[r0*(q+1)+s0+1]*V,P0=U[(r0+1)*(q+1)+s0]*(1-V)+U[(r0+1)*(q+1)+s0+1]*V;$[L*m+I]=S0*(1-l0)+P0*l0}}yield;const n0=new Float32Array(k).fill(z),c0=new Float32Array(k),R=new Float32Array(k),G=new Float32Array(k);for(const L of n){for(let I=0;I+15<L.length;I+=16){const J=Math.hypot(L[I+4],L[I+5],L[I+6]);if(!(J>.05))continue;const y0=L[I+12],s0=L[I+13],r0=L[I+14],V=Math.floor(S(y0,r0)),l0=Math.floor(O(y0,r0));if(!(V>=1&&l0>=1&&V<=m-2&&l0<=m-2))continue;const S0=l0*m+V;s0+.93*J>n0[S0]&&(n0[S0]=s0+.93*J),c0[S0]+=.6,R[S0]+=s0+.98*J}yield}for(const L of y){if(!(Number.isFinite(L.x)&&Number.isFinite(L.z)&&Number.isFinite(L.top)))continue;const I=L.r*1.6+.6,J=S(L.x,L.z),y0=O(L.x,L.z),s0=Math.ceil(I*h)+1,r0=Math.floor(J),V=Math.floor(y0);for(let l0=V-s0;l0<=V+s0;l0++)for(let S0=r0-s0;S0<=r0+s0;S0++){if(S0<1||l0<1||S0>m-2||l0>m-2)continue;const P0=l0*m+S0,v0=Math.hypot(S0+.5-J,l0+.5-y0)*w;v0<Math.max(L.r*.85,S0===r0&&l0===V?1e9:0)&&(n0[P0]=Math.max(n0[P0],L.top));const k0=_e(1-(v0-L.r*.6)/(L.r+.6)),G0=L.ao*k0*k0;G0>G[P0]&&(G[P0]=G0,Number.isFinite(L.g)&&($[P0]=M0($[P0],L.g,Math.min(1,k0*2))))}}yield;const t0=new Uint16Array(k*4),Z=xi.toHalfFloat,X=w*Ni;for(let L=0;L<m;L++){let I=z;for(let J=m-1;J>=0;J--){const y0=L*m+J,s0=$[y0];let r0=Math.max(I-X,s0-2.5);I=Math.max(n0[y0],I-X,z);let V=0,l0=0,S0=0;for(let G0=-1;G0<=1;G0++)for(let le=-1;le<=1;le++){const ae=J+le,ce=L+G0;if(ae<0||ce<0||ae>=m||ce>=m)continue;const W0=ce*m+ae;V+=c0[W0],c0[W0]>0&&(l0+=R[W0],S0+=c0[W0]/.6)}const P0=Math.min(1,V/9),v0=S0>0&&P0>.01?s0+P0*(l0/S0-s0):s0-2.5;let k0=G[y0];(J===0||L===0||J===m-1||L===m-1)&&(r0=s0-2.5,k0=0),t0[y0*4]=Z(r0),t0[y0*4+1]=Z(v0),t0[y0*4+2]=Z(s0),t0[y0*4+3]=Z(k0)}L%48===47&&(yield)}for(const L of i){const I=S(L.x,L.z),J=O(L.x,L.z),y0=Z(L.y-.45),s0=xi.fromHalfFloat;for(let r0=Math.floor(J)-3;r0<=Math.floor(J)+3;r0++)for(let V=Math.floor(I)-3;V<=Math.floor(I)+3;V++){if(V<1||r0<1||V>m-2||r0>m-2||Math.hypot(V+.5-I,r0+.5-J)*w>1.8)continue;const l0=(r0*m+V)*4;s0(t0[l0])>L.y-.45&&(t0[l0]=y0)}}const i0=new So(t0,m,m,zo,Fo);return i0.minFilter=Mi,i0.magFilter=Mi,i0.generateMipmaps=!1,i0.wrapS=i0.wrapT=ko,i0.name="sunflowers-lightmap",i0.needsUpdate=!0,i0}const Pi=Math.PI+.12,bn=10,As=()=>typeof performance<"u"&&performance.now?performance.now():Date.now();let f=0;function gn(n){let y=n.next();for(;!y.done;)y=n.next();return y.value}function Sn(n,y){const i=y&&typeof y.yieldFrame=="function"?y.yieldFrame:null;return i?(async()=>{let x=As(),m=n.next();for(;!m.done;)As()-x>=bn&&(await i(),x=As()),m=n.next();return m.value})():gn(n)}function zn(n,y){const i=y&&y.parent;i&&(n.push([y,i,i.children.indexOf(y)]),i.remove(y))}function Ps(n){for(;n.length;){const[y,i,x]=n.pop();i.add(y);const m=i.children.indexOf(y);x>=0&&x<i.children.length&&m!==x&&(i.children.splice(m,1),i.children.splice(x,0,y))}}function An(n,y){return Sn(Fn(n,y),y)}function*Fn(n,y){yield 1512;const i=qe(1889);yield 1513;const x=new Gt;yield 1514,x.name="sunflowers",yield 1515;const m=new $0(...ht);yield 1516;const w={};yield 1517;for(const t of Object.keys(Cs))w[t]=[A(Cs[t][0]),A(Cs[t][1])];yield 1518;const h={haze:{value:w.haze[1].clone()},hazeSun:{value:w.hazeSun[1].clone()},sunDir:{value:Si(Ls,new $0)},fogK:{value:9e-4},cloudY:{value:Te},mist:{value:new D0},time:{value:0},wind:{value:1},windDir:{value:new yt(.3,-.954)},wakeZ:{value:1e5},breezeZ:{value:-1e4},breezeAmp:{value:0},push:{value:1},calm:{value:0},sunCol:{value:w.sunCol[1].clone()},trans:{value:1},dew:{value:.35},cloudLit:{value:w.cloudLit[1].clone()},cloudShade:{value:w.cloudShade[1].clone()},zenith:{value:w.zenith[1].clone()},mid:{value:w.mid[1].clone()},anti:{value:w.anti[1].clone()},sunUp:{value:1},sunGlow:{value:.6},mistOp:{value:.42},driftT:{value:0},driftC:{value:new $0(et[0],w0(et[0],et[1])+1.6,et[1])},near:{value:0},oakAo:{value:new dt(A0[0]+.4,A0[1]+1.2,1/7.5,0)},oakY:{value:w0(A0[0],A0[1])},lm:{value:null},lmX:{value:new dt(D[0],D[1],1/Ds,Ni)},lmS:{value:new yt(pt,mt)},can0:{value:new dt(0,0,0,0)},can1:{value:new dt(0,0,0,0)},canV:{value:new dt(3.4,3,.32,0)}};yield 1531;const k={sfHaze:h.haze,sfHazeSun:h.hazeSun,sfSunDir:h.sunDir,sfFogK:h.fogK,sfCloudY:h.cloudY,sfMistCol:h.mist};yield 1534;const z=new Ot({uniforms:Object.assign({sfZenith:h.zenith,sfMid:h.mid,sfSunCol:h.sunCol,sfCloudLit:h.cloudLit,sfCloudShade:h.cloudShade,sfAnti:h.anti,sfTime:h.time,sfSunGlow:h.sunGlow},k),vertexShader:en,fragmentShader:tn,side:ao,depthWrite:!1});yield 1538;const S=new Y0(new co(1500,48,24),z);yield 1539,S.renderOrder=-10,yield 1540,S.frustumCulled=!1,yield 1541,S.name="sunflowers-sky",yield 1542,S.onBeforeRender=(t,o,e)=>{e&&e.matrixWorld&&m.setFromMatrixPosition(e.matrixWorld)},yield 1543,x.add(S),yield 1546;const O=new ro(10466006,4931888,.9);yield 1547;const B=new vi(16765082,2.4);yield 1548,B.position.copy(h.sunDir.value).multiplyScalar(300),yield 1549;const K=new vi(13153476,.4);yield 1550,K.position.set(-20,40,160),yield 1551,x.add(O,B,B.target,K,K.target),yield 1554;let q=null;yield 1555;const U=Pe(Le({roughness:.95}),"terrain",h,{uniforms:{sfOakAo:h.oakAo},fpars:Xo,fcolor:Ko,fnormal:Qo});yield 1556;{yield 1557;const t=600,o=[0];yield 1558;let e=.85;for(;e<160;)(++f&1023)===0&&(yield 1559),o.push(e),(++f&1023)===0&&(yield 1559),e+=.85;for(;e<220;)yield 1560,o.push(e),yield 1560,e+=1.6;for(;e<Ee;)yield 1561,o.push(e),yield 1561,e*=1.04;yield 1562,o.push(Ee),yield 1563;const s=o.length,l=s*(t+1);yield 1564;const u=new Float32Array(l*3),c=new Float32Array(l);yield 1565;let v=0;yield 1566;for(let F=0;F<s;F++)for(let C=0;C<=t;C++,v++){(++f&255)===0&&(yield 1567);const _=C/t*e0,T=D[0]+Math.cos(_)*o[F],W=D[1]+Math.sin(_)*o[F];(++f&255)===0&&(yield 1568);const j=o[F]-L0(_);(++f&1023)===0&&(yield 1569),u[v*3]=T,(++f&1023)===0&&(yield 1569),u[v*3+1]=Ts(T,W,j),(++f&1023)===0&&(yield 1569),u[v*3+2]=W,(++f&1023)===0&&(yield 1569),c[v]=j}yield 1571;const d=new Uint32Array((s-1)*t*6);yield 1572;let r=0;yield 1573;for(let F=0;F<s-1;F++)for(let C=0;C<t;C++){(++f&1023)===0&&(yield 1574);const _=F*(t+1)+C,T=_+t+1;(++f&1023)===0&&(yield 1575),d[r++]=_,(++f&1023)===0&&(yield 1575),d[r++]=_+1,(++f&1023)===0&&(yield 1575),d[r++]=T,(++f&1023)===0&&(yield 1576),d[r++]=_+1,(++f&1023)===0&&(yield 1576),d[r++]=T+1,(++f&1023)===0&&(yield 1576),d[r++]=T}yield 1578;const a=new De;yield 1579,a.setAttribute("position",new ve(u,3)),yield 1580,a.setIndex(new ve(d,1)),yield 1581,a.computeVertexNormals(),yield 1582;const p=a.attributes.normal.array,M=new Float32Array(l*3),b=new D0;yield 1583;for(let F=0;F<l;F++)(++f&127)===0&&(yield 1584),gi(u[F*3],u[F*3+2],u[F*3+1],p[F*3+1],c[F],b),(++f&511)===0&&(yield 1585),M[F*3]=b.r,(++f&511)===0&&(yield 1585),M[F*3+1]=b.g,(++f&511)===0&&(yield 1585),M[F*3+2]=b.b;yield 1587,a.setAttribute("color",new ve(M,3)),yield 1588,a.computeBoundingSphere(),yield 1589;const g=new Y0(a,U);yield 1590,g.frustumCulled=!1,yield 1591,g.name="sunflowers-plateau",yield 1592,x.add(g),yield 1593,q=g}yield 1597;const $=new Ot({uniforms:Object.assign({sfTime:h.time,sfCloudLit:h.cloudLit,sfCloudShade:h.cloudShade,sfSunCol:h.sunCol,sfSunUp:h.sunUp},k),vertexShader:sn,fragmentShader:on});yield 1601;{yield 1602;const t=220,o=[];yield 1603;for(let d=50;d<1650;d*=1.055)o.push(d);yield 1604,o.push(1650),yield 1605;const e=o.length,s=new Float32Array(e*(t+1)*3);yield 1606;let l=0;yield 1607;for(let d=0;d<e;d++)for(let r=0;r<=t;r++,l++){(++f&511)===0&&(yield 1608);const a=r/t*e0,p=D[0]+Math.cos(a)*o[d],M=D[1]+Math.sin(a)*o[d];(++f&511)===0&&(yield 1609);const b=9*(1-E(700,1500,o[d]));(++f&1023)===0&&(yield 1610),s[l*3]=p,(++f&1023)===0&&(yield 1610),s[l*3+1]=Te+b*(We(p*.0045,M*.0045,3)-.5)*2,(++f&1023)===0&&(yield 1610),s[l*3+2]=M}yield 1612;const u=[];yield 1613;for(let d=0;d<e-1;d++)for(let r=0;r<t;r++){(++f&1023)===0&&(yield 1614);const a=d*(t+1)+r,p=a+t+1;(++f&1023)===0&&(yield 1615),u.push(a,a+1,p,a+1,p+1,p)}yield 1617;const c=new De;yield 1618,c.setAttribute("position",new ve(s,3)),yield 1619,c.setIndex(u),yield 1620,c.computeBoundingSphere(),yield 1621;const v=new Y0(c,$);yield 1622,v.frustumCulled=!1,yield 1623,v.name="sunflowers-cloud-sea",yield 1624,x.add(v)}yield 1628;const n0=Pe(Le({roughness:.92,envMapIntensity:.15}),"ridges",h,{fcolor:Jo,fnormal:$o});yield 1629;{yield 1630;const t=new R0(!1),o=A("#2a3434"),e=A("#3f4148"),s=A("#5a5a62"),l=new D0;yield 1631;const u=[[640,190,55,.25,5,2.3],[1040,280,175,.7,7,4.1],[1380,240,300,.9,9,6.7]];yield 1632;for(const[v,d,r,a,p,M]of u){yield 1633;const b=g=>{const F=g*e0,C=Math.cos(F),_=Math.sin(F);let T=Math.pow(Di(C*p+M,_*p-M),1.6)*.75+We(C*p*2.3+M,_*p*2.3,2)*.35,W=F-He;return W=Math.atan2(Math.sin(W),Math.cos(W)),T*=1-a*Math.exp(-(W/.24)*(W/.24)),T};yield 1640,yield*t.gridGen(720,6,(g,F)=>{const C=g*e0,_=F*2-1,T=b(g)*r*Math.pow(Math.max(0,1-_*_),1.3)*(.85+.3*fe(g*90,F*6+M)),W=v+_*d*.5+60*(fe(Math.cos(C)*4+M,Math.sin(C)*4)-.5);return[D[0]+Math.sin(C)*W,Te-30+T,D[1]-Math.cos(C)*W]},(g,F)=>{const C=F*2-1,_=b(g)*Math.pow(Math.max(0,1-C*C),1.3);return{c:l.copy(o).lerp(e,E(.1,.45,_)).lerp(s,E(.5,.9,_)).clone()}})}yield 1649;const c=new Y0(t.build(),n0);yield 1650,c.frustumCulled=!1,yield 1651,c.name="sunflowers-ridges",yield 1652,x.add(c)}yield 1656;const c0=new yo,R=new bo,G=new $0,t0=new $0,Z=new uo;yield 1657;const X=(t,o,e,s,l,u,c,v=0,d=0)=>(c0.compose(G.set(t,o,e),R.setFromEuler(Z.set(v,s,d)),t0.set(l,u??l,c??l)),Float32Array.from(c0.elements));yield 1661;const i0=t=>{const o=new De;for(const[e,s]of Object.entries(t.attributes))o.setAttribute(e,s);return o.setIndex(t.index),o.boundingSphere=t.boundingSphere?t.boundingSphere.clone():null,o.boundingBox=t.boundingBox?t.boundingBox.clone():null,o};yield 1669;const L=[];yield 1671;function I(...t){const o=J(...t);for(;;){const e=o.next();if(e.done)return e.value}}yield 1675;function*J(t,o,e,s,l,u=1.5,c=x){const v=new Map;for(const r of e){const a=Math.floor(r.x/s)+":"+Math.floor(r.z/s);let p=v.get(a);p||(p={list:[],cx:0,cz:0,cy:0},v.set(a,p)),p.list.push(r),p.cx+=r.x,p.cz+=r.z,p.cy+=r.y||0}const d=[];for(const r of v.values()){const a=r.list.length,p=new Float32Array(a*16),M=r.list[0].c?new Float32Array(a*3):null,b=r.list[0].i?new Float32Array(a*4):null;r.list.forEach((N,f0)=>{p.set(N.m,f0*16),M&&(M[f0*3]=N.c.r,M[f0*3+1]=N.c.g,M[f0*3+2]=N.c.b),b&&b.set(N.i,f0*4)});const g=new Bt(p,16),F=M?new Bt(M,3):null,C=b?new Bt(b,4):null,_=t.map((N,f0)=>{let d0=N;C&&(d0=i0(N),d0.setAttribute("aSfI",C),L.push(d0));const a0=new ut(d0,o,a);return a0.instanceMatrix=g,F&&(a0.instanceColor=F),a0.computeBoundingSphere(),a0.boundingSphere&&(a0.boundingSphere.radius+=u),a0.frustumCulled=!0,a0.name=l+(t.length>1?"-lod"+f0:""),a0.visible=t.length===1,c.add(a0),a0});let T=1/0,W=-1/0,j=1/0,H=-1/0;for(const N of r.list)N.x<T&&(T=N.x),N.x>W&&(W=N.x),N.z<j&&(j=N.z),N.z>H&&(H=N.z);const Y={cx:r.cx/a,cz:r.cz/a,cy:r.cy/a,meshes:_,lod:-2,x0:T,x1:W,z0:j,z1:H,attr:g,orig:null,alt:null};r.list.some(N=>N.alt)&&(Y.orig=p.slice(),Y.alt=p.slice(),r.list.forEach((N,f0)=>{N.alt&&Y.alt.set(N.alt,f0*16)})),d.push(Y),yield}return d}yield 1720;const y0=Pe(Le({side:$e,roughness:.8}),"flower",h,{uniforms:{sfTime:h.time,sfWind:h.wind,sfWindDir:h.windDir,sfWakeZ:h.wakeZ,sfBreezeZ:h.breezeZ,sfBreezeAmp:h.breezeAmp,sfPush:h.push,sfCalm:h.calm,sfSunCol:h.sunCol,sfTrans:h.trans,sfDew:h.dew,sfNear:h.near},vpars:Oo,vnormal:Bo,vbegin:Io,fpars:Eo,fcolor:jo,frough:qo,fnormal:Ho,femit:zi});yield 1728;const s0=[zs(0),zs(1),zs(2)];yield 1729;const r0=[];yield 1730;const V=Re[0],l0=Re[1];yield 1731;const S0=[tt[0]-V,tt[2]-l0].map((t,o,e)=>t/Math.hypot(e[0],e[1]));yield 1732;const P0=[];yield 1733;for(const[t,o,e,s]of It){yield 1734;const l=w0(t,o)-.03,u=Math.atan2(V-t,l0-o),c=.45+s;yield 1735,r0.push({x:t,z:o,y:l,m:X(t,l,o,u,e),i:[s,1,0,_0(t*100|0,o*100|0)]}),yield 1736;const v=Math.sin(u)*.05*e,d=Math.cos(u)*.05*e;yield 1737,P0.push({p:new $0(t+v,l+.985*e,o+d),n:new $0(Math.sin(u)*Math.cos(c),-Math.sin(c),Math.cos(u)*Math.cos(c)),s:e})}yield 1739;{yield 1740;const t=.7;yield 1741;for(let o=-134;o<=134;o+=t)for(let e=-122;e<=142;e+=t){(++f&255)===0&&(yield 1742);const s=Math.round(o/t),l=Math.round(e/t);(++f&255)===0&&(yield 1743);const u=_0(s*3+1,l*7+2),c=_0(s*5-3,l*11+5),v=_0(s+91,l-37),d=_0(s*13+7,l*3-11);(++f&255)===0&&(yield 1744);const r=o+(u-.5)*t*.9,a=e+(c-.5)*t*.9;if((++f&255)===0&&(yield 1745),Math.hypot(r-D[0],a-D[1])>132)continue;(++f&127)===0&&(yield 1746);const p=st(r,a),M=ze(r,a,p);if((++f&127)===0&&(yield 1747),v>M*.7)continue;(++f&31)===0&&(yield 1748);const b=Math.hypot(r-V,a-l0);if((++f&31)===0&&(yield 1749),b<2.4)continue;(++f&31)===0&&(yield 1750);let g=!1;(++f&31)===0&&(yield 1751);for(let Y=0;Y<It.length;Y++)Math.hypot(r-It[Y][0],a-It[Y][1])<(Y===0?1.25:.55)&&(g=!0);if((++f&31)===0&&(yield 1752),g)continue;(++f&31)===0&&(yield 1753);const F=d<.1?1:d>.88?2:0;(++f&31)===0&&(yield 1754);let C=(1.45+1.05*c)*(.85+.2*M);(++f&31)===0&&(yield 1755),b<7&&(C=Math.min(C,1.55+.06*b)),(++f&31)===0&&(yield 1756),F===1&&(C*=.82),(++f&31)===0&&(yield 1757);const _=a<l0+6?M0(Math.atan2(V-r,l0-a),.32,.35)+(u-.5)*.9:.32+(u-.5)*1.1;(++f&31)===0&&(yield 1758);const T=F===1?.15+.2*u:.9+.1*v;(++f&31)===0&&(yield 1759);const W=F===2?.45+.5*u:0;(++f&31)===0&&(yield 1760);const j=w0(r,a)-.03;(++f&31)===0&&(yield 1761);const H={x:r,z:a,y:j,m:X(r,j,a,_,C),i:[(c-.5)*.36-(F===1?.15:0),T,W,_0(s*17+3,l*19-1)]};if((++f&31)===0&&(yield 1763),a<l0+6){(++f&31)===0&&(yield 1764);const Y=E(.643,.259,((r-V)*S0[0]+(a-l0)*S0[1])/b);(++f&31)===0&&(yield 1765),Y>.001&&(H.alt=X(r,j,a,M0(_,.32+(u-.5)*1.1,Y),C))}(++f&31)===0&&(yield 1767),r0.push(H)}}yield 1770;const v0=yield*J(s0,y0,r0,11,"sunflowers-meadow",2);yield 1773;const k0=Pe(Le({side:$e,roughness:.85}),"grass",h,{uniforms:{sfTime:h.time,sfWind:h.wind,sfWindDir:h.windDir,sfBreezeZ:h.breezeZ,sfBreezeAmp:h.breezeAmp,sfPush:h.push,sfCalm:h.calm,sfSunCol:h.sunCol,sfTrans:h.trans,sfOakAo:h.oakAo,sfOakY:h.oakY},vpars:Vo,vbegin:Yo,fpars:Uo,fcolor:Zo,fnormal:`normal = normalize(vNormal);
`,femit:zi});yield 1780;const G0=[],le=[[],[],[]];yield 1781;{yield 1782;const t=.8,o=new D0(1.25,1.05,.62);yield 1783;for(let e=-130;e<=130;e+=t)for(let s=-118;s<=140;s+=t){(++f&255)===0&&(yield 1784);const l=Math.round(e/t),u=Math.round(s/t);(++f&255)===0&&(yield 1785);const c=_0(l*7+5,u*3-2),v=_0(l*11+1,u*5+7),d=_0(l-41,u+23);(++f&255)===0&&(yield 1786);const r=e+(c-.5)*t,a=s+(v-.5)*t;if((++f&255)===0&&(yield 1787),Math.hypot(r-D[0],a-D[1])>130)continue;(++f&127)===0&&(yield 1788);const p=st(r,a);if((++f&127)===0&&(yield 1789),p>-2.5)continue;(++f&127)===0&&(yield 1790);const M=ze(r,a,p),b=it(r,a);if((++f&127)===0&&(yield 1791),d>.8-.45*M||b<.45)continue;(++f&63)===0&&(yield 1792);const g=(.75+.6*c)*(b<1.4?.7:1);(++f&63)===0&&(yield 1793);const F=new D0(.85+.3*v,.85+.25*c,.7+.3*d).lerp(o,E(.55,.8,We(r*.03+4,a*.03-2,2))*.8);(++f&63)===0&&(yield 1794),F.multiplyScalar(1-.35*M),(++f&63)===0&&(yield 1795);const C=w0(r,a)-.02;(++f&63)===0&&(yield 1796),G0.push({x:r,z:a,y:C,m:X(r,C,a,c*e0,g,g*(.8+.5*v),g),c:F})}yield 1798;for(let e=0,s=0;e<2600&&s<24e3;s++){(++f&127)===0&&(yield 1799);const l=i()*e0,u=Math.sqrt(i())*125,c=D[0]+Math.cos(l)*u,v=D[1]+Math.sin(l)*u;(++f&127)===0&&(yield 1800);const d=st(c,v);if((++f&127)===0&&(yield 1801),d>-3)continue;(++f&127)===0&&(yield 1802);const r=ze(c,v,d),a=it(c,v);if((++f&127)===0&&(yield 1803),a<.7||((++f&127)===0&&(yield 1804),!(a>.8&&a<3||r<.25||d>-12)&&i()>.15))continue;(++f&63)===0&&(yield 1805);const p=i()<.45?0:i()<.6?1:2,M=.8+i()*.5,b=w0(c,v)-.02;(++f&63)===0&&(yield 1806),le[p].push({x:c,z:v,y:b,m:X(c,b,v,i()*e0,M)}),(++f&63)===0&&(yield 1807),e++}}yield 1810;const ae=yield*J([qt(0),qt(1)],k0,G0,12,"sunflowers-grass",.6);yield 1811;const ce=[0,1,2].flatMap(t=>I([Fi(t)],k0,le[t],24,"sunflowers-wild-"+t,.6));yield 1814;const W0=Pe(Le({roughness:.9}),"prop",h,{fcolor:Do,fnormal:To});yield 1815;const O0=[],xt=[],Zt=[],nt=[];yield 1816;let Mt=null,Ve=null;yield 1817;const Gi=(t,o,e=0)=>st(t,o)<-7.5+e;yield 1818;{yield 1819;const t=[ks(1.3,3),ks(4.7,3),ks(8.1,2)],o=[[],[],[]];yield 1820,Mt=t,yield 1821;let e=0;yield 1822;const s=(u,c,v,d=.25)=>{const r=w0(u,c)-v*d,a=i()*e0,p=v*(1+i()*.4),M=v*(.7+i()*.5),b=v*(1+i()*.3),g=(i()-.5)*.25,F=(i()-.5)*.25;xt.push({x:u,z:c,y:r,sx:p,sy:M,sz:b,k:e%3}),o[e++%3].push({x:u,z:c,y:r,m:X(u,r,c,a,p,M,b,g,F)})};(++f&255)===0&&(yield 1830);for(let u=0;u<46;u++){(++f&255)===0&&(yield 1830);const c=i()*e0,v=L0(c)-4-i()*8;(++f&255)===0&&(yield 1830),s(D[0]+Math.cos(c)*v,D[1]+Math.sin(c)*v,.5+i()*i()*2.2)}(++f&255)===0&&(yield 1831);for(let u=0;u<34;u++){(++f&255)===0&&(yield 1831);const c=i()*e0,v=L0(c)+3+i()*22;(++f&255)===0&&(yield 1831),s(D[0]+Math.cos(c)*v,D[1]+Math.sin(c)*v,2+i()*3.5,.4)}yield 1832;for(let u=0,c=0;u<16&&c<200;c++){(++f&127)===0&&(yield 1833);const v=-70+i()*140,d=-50+i()*120;(++f&127)===0&&(yield 1834),!(it(v,d)<2.5||Math.hypot(v-V,d-l0)<9||!Gi(v,d,-5))&&((++f&255)===0&&(yield 1835),s(v,d,.3+i()*.5),(++f&255)===0&&(yield 1835),u++)}(++f&255)===0&&(yield 1837);for(let u=0;u<12;u++){(++f&255)===0&&(yield 1837);const c=i()*e0,v=4+i()*10;(++f&255)===0&&(yield 1837),s(-28+Math.cos(c)*v,92+Math.sin(c)*v,.4+i()*1.1)}yield 1838,t.forEach((u,c)=>Zt.push(...I([u],W0,o[c],1e3,"sunflowers-rocks-"+c,1))),yield 1839;const l=new Y0(mn(i),W0);yield 1840,l.position.set(U0[0],w0(U0[0],U0[1])-.05,U0[1]),yield 1841,l.name="sunflowers-cairn",yield 1842,x.add(l),yield 1843,Ve=l,yield 1844,O0.push({type:"circle",center:[...U0],radius:.8})}yield 1846;{yield 1847;const t=pn(i),o=.6;yield 1848;const e=new Y0(t.geo,W0);yield 1849;const s=w0(A0[0],A0[1])-.2;yield 1850,e.position.set(A0[0],s,A0[1]),yield 1851,e.rotation.y=o,yield 1852,e.name="sunflowers-oak",yield 1853,x.add(e),yield 1854,O0.push({type:"circle",center:[...A0],radius:1.4}),yield 1855;const l=Math.cos(o),u=Math.sin(o),c=[],v=new D0;yield 1856;const d=a=>[A0[0]+a[0]*l+a[2]*u,s+a[1],A0[1]-a[0]*u+a[2]*l];yield 1857;const r=a=>{const p=d(a),M=1.5+i()*1.1;v.setRGB(.8+i()*.35,.85+i()*.3,.75+i()*.3),c.push({x:p[0],z:p[2],y:p[1],m:X(p[0],p[1],p[2],i()*e0,M,M,M,(i()-.5)*1.2),c:v.clone()})};yield 1862;for(const a of t.tips)for(let p=0;p<55;p++){(++f&1023)===0&&(yield 1863);const M=i()*e0,b=(i()-.35)*2,g=Math.cbrt(i())*2.5;(++f&1023)===0&&(yield 1864),r([a[0]+Math.cos(M)*g,a[1]+b*.9+.5,a[2]+Math.sin(M)*g])}yield 1866;for(let a=0;a<700;a++){(++f&1023)===0&&(yield 1867);const p=i()*e0,M=Math.sqrt(i())*8.5;(++f&1023)===0&&(yield 1868),r([.5+Math.cos(p)*M,7.2+(i()-.4)*3.2*(1-M/12),Math.sin(p)*M])}yield 1870;{yield 1871;let a=0,p=0,M=0,b=0,g=0;yield 1872;const F=Math.max(1,c.length);(++f&1023)===0&&(yield 1873);for(const C of c)(++f&1023)===0&&(yield 1873),a+=C.x/F,(++f&1023)===0&&(yield 1873),p+=C.y/F,(++f&1023)===0&&(yield 1873),M+=C.z/F;(++f&1023)===0&&(yield 1874);for(const C of c)(++f&1023)===0&&(yield 1874),b+=((C.x-a)**2+(C.z-M)**2)/F,(++f&1023)===0&&(yield 1874),g+=(C.y-p)**2/F;yield 1875,h.can0.value.set(a,p,M,Math.sqrt(b)*1.45+1),yield 1876,h.canV.value.x=Math.sqrt(g)*1.6+.9}yield 1878,yield*J([ki()],k0,c,1e3,"sunflowers-oak-leaves",3)}yield 1880;{yield 1881;const t=new Y0(Ci(),W0);yield 1882,t.position.set(N0[0],w0(N0[0],N0[1])-.03,N0[1]),yield 1883,t.rotation.y=Pi,yield 1884,t.name="sunflowers-bench",yield 1885,x.add(t),yield 1886,O0.push({type:"box",min:[N0[0]-1.05,N0[1]-.55],max:[N0[0]+1.05,N0[1]+.55]}),yield 1888;const o=new R0(!1),e=A("#6d6356"),s=A("#4e463e"),l=A("#3a3634"),u=[];yield 1889;for(let v=-36;v<=22;v+=2.6+i()*.5){(++f&7)===0&&(yield 1890);let d=-40;for(;st(v,d)<-5.5&&d>-110;)d-=.4;if((++f&15)===0&&(yield 1892),i()<.14){(++f&15)===0&&(yield 1892),u.push(null),(++f&15)===0&&(yield 1892);continue}(++f&7)===0&&(yield 1893);const r=1+i()*.15,a=w0(v,d),p=(i()-.5)*.12;(++f&7)===0&&(yield 1894),o.box([v,a+r/2-.1,d],[.09,r,.09],i()<.5?e:s,i()*.5,p),(++f&7)===0&&(yield 1895),u.push([v,a+r-.1,d,a])}yield 1897;for(let v=0;v+1<u.length;v++){(++f&63)===0&&(yield 1898);const d=u[v],r=u[v+1];if((++f&63)===0&&(yield 1899),!(!d||!r)){(++f&63)===0&&(yield 1900);for(const a of[.42,.82]){(++f&127)===0&&(yield 1901);const p=[d[0],d[3]+(d[1]-d[3])*a,d[2]],M=[r[0],r[3]+(r[1]-r[3])*a,r[2]];(++f&127)===0&&(yield 1902),o.tube(b=>[M0(p[0],M[0],b),M0(p[1],M[1],b)-.08*Math.sin(Math.PI*b),M0(p[2],M[2],b)],()=>.0045,6,3,()=>({c:l}),[0,1,0])}}}yield 1905,nt.push(...u),yield 1906;const c=new Y0(o.build(),W0);yield 1907,c.name="sunflowers-fence",yield 1908,x.add(c)}yield 1912;const Oi=Mt.map(t=>(t.computeBoundingBox(),t.boundingBox.max.y));yield 1913;const Rs=(t,o)=>{const e=[];xt.forEach((c,v)=>{const d=t?t(v):0;d!==null&&e.push({x:c.x,z:c.z,r:Math.max(c.sx,c.sz)*.9,top:c.y+d+c.sy*Oi[c.k],g:o(c.x,c.z),ao:.75})});const s=new Li().setFromBufferAttribute(Ve.geometry.attributes.position);e.push({x:U0[0],z:U0[1],r:.9,top:Ve.position.y+s.max.y,g:w0(U0[0],U0[1]),ao:.8});const l=w0(A0[0],A0[1]);e.push({x:A0[0],z:A0[1],r:.8,top:l+4.2,g:l,ao:.9});const u=w0(N0[0],N0[1]);e.push({x:N0[0],z:N0[1],r:.9,top:u+.85,g:u,ao:.55});for(const c of nt)c&&e.push({x:c[0],z:c[2],r:.1,top:c[1],g:c[3],ao:.3});return e};yield 1929;const Ws=P0.map(t=>({x:t.p.x,z:t.p.z,y:t.p.y}));yield 1930;const Xt=yield*Ai(v0.map(t=>t.orig||t.attr.array),Rs(null,w0),Ws,w0);yield 1931;let ft=null;yield 1932,h.lm.value=Xt,yield 1935;const Bi=Pe(Le({side:$e,roughness:.55}),"bee",h);yield 1936;const Ns=(t,o,e)=>Pe(Le({side:$e,roughness:.7}),e,h,{uniforms:{sfTime:h.time,sfFlapRate:{value:t},sfFlapAmp:{value:o}},vpars:yn,vbegin:un});yield 1939;const Gs=14,Kt=10,Qt=12;yield 1940;const wt=new ut(vn(),Bi,Gs);yield 1941;const Ye=new ut(xn(),Ns(14,1,"butterfly"),Kt);yield 1942;const Ue=new ut(Mn(),Ns(9,.5,"swift"),Qt);yield 1943,wt.name="sunflowers-bees",yield 1943,Ye.name="sunflowers-butterflies",yield 1943,Ue.name="sunflowers-swifts",yield 1944;for(const t of[wt,Ye,Ue])yield 1944,t.frustumCulled=!1,yield 1944,x.add(t);yield 1945;const Os=["#f2efe2","#efd772","#e39a4a","#f2efe2","#8aa2dc"].map(A),Bs=[],Is=[];(++f&255)===0&&(yield 1946);for(let t=0;t<Kt;t++)(++f&255)===0&&(yield 1946),Bs.push({x:-16+i()*32,z:-26+i()*40,p:i()*e0,q:i()*e0,s:.9+i()*.5}),(++f&255)===0&&(yield 1946),Ye.setColorAt(t,Os[t%Os.length]);yield 1947;for(let t=0;t<Qt;t++)yield 1947,Is.push({r:30+i()*50,y:6+i()*30,w:(.16+i()*.14)*(i()<.5?-1:1),p:i()*e0,cx:-10+i()*30,cz:-125+i()*40}),yield 1947,Ue.setColorAt(t,A("#ffffff"));yield 1948,Ye.instanceColor.needsUpdate=!0,yield 1949,Ue.instanceColor.needsUpdate=!0,yield 1952;const Jt=900;yield 1953;const bt=new ho(.03,.075,1,2);yield 1954;{yield 1955;const t=[],o=A("#d99a1c"),e=A("#f0c54a"),s=new D0,l=bt.attributes.position;yield 1956;for(let c=0;c<l.count;c++)yield 1956,s.copy(o).lerp(e,_e(l.getY(c)/.075+.5)),yield 1956,t.push(s.r,s.g,s.b);yield 1957,bt.setAttribute("color",new ye(t,3)),yield 1958;const u=new Float32Array(Jt*4);(++f&1023)===0&&(yield 1959);for(let c=0;c<Jt;c++)(++f&1023)===0&&(yield 1959),u[c*4]=i()*e0,(++f&1023)===0&&(yield 1959),u[c*4+1]=Math.sqrt(i())*4,(++f&1023)===0&&(yield 1959),u[c*4+2]=i()*2.5,(++f&1023)===0&&(yield 1959),u[c*4+3]=i();yield 1960,bt.setAttribute("aSeed",new Bt(u,4))}yield 1962;const Ii=Pe(Le({side:$e,roughness:.6,emissive:1838592}),"drift",h,{uniforms:{sfDriftT:h.driftT,sfDriftC:h.driftC},vpars:cn,vnormal:rn,vbegin:dn});yield 1965;const lt=new ut(bt,Ii,Jt);yield 1966,lt.frustumCulled=!1,yield 1967,lt.visible=!1,yield 1968,lt.name="sunflowers-petal-drift",yield 1969,x.add(lt),yield 1972;const $t=700;yield 1973;const at=(()=>{const t=new De,o=new Float32Array($t*3),e=new Float32Array($t);for(let u=0;u<$t;u++){const c=-30+i()*60,v=-30+i()*60;o[u*3]=c,o[u*3+1]=w0(V+c,l0-10+v)+.3+i()*6,o[u*3+2]=v,e[u]=i()}t.setAttribute("position",new ve(o,3)),t.setAttribute("aSeed",new ve(e,1));const s=new Ot({uniforms:{sfTime:h.time,sfScale:{value:70},sfLift:{value:0},sfMoteC:{value:new yt(V,l0-10)},sfSunDir:h.sunDir,sfColor:{value:A("#ffcf8a")},sfOpacity:{value:.45},sfMoteO:{value:new yt(0,0)},sfMoteDy:{value:0},sfMoteFade:{value:new yt(16,36)},sfLM:h.lm,sfLMX:h.lmX,sfLMS:h.lmS},vertexShader:ln,fragmentShader:an,transparent:!0,depthWrite:!1,blending:po}),l=new mo(t,s);return l.frustumCulled=!1,l.renderOrder=5,l.name="sunflowers-motes",l})();yield 1992,x.add(at),yield 1995;const es=(()=>{const t=[],o=[],e=[],s=[],l=[],u=(r,a,p,M,b)=>{const g=t.length/3,F=i();for(const[C,_]of[[-1,0],[1,0],[1,1],[-1,1]])t.push(C,_,0),o.push(r,a,p),e.push(M,b),s.push(F);l.push(g,g+1,g+2,g,g+2,g+3)};for(let r=0;r<18;r++){const a=-Math.PI/2+(i()-.5)*4.4,p=L0(a)+12+i()*55;u(D[0]+Math.cos(a)*p,Te+4+i()*28,D[1]+Math.sin(a)*p,50+i()*70,18+i()*22)}for(let r=0;r<8;r++){const a=-Math.PI/2+(i()-.5)*1.8,p=260+i()*420;u(D[0]+Math.cos(a)*p,Te+10+i()*34,D[1]+Math.sin(a)*p,150+i()*150,26+i()*24)}for(let r=0;r<4;r++){const a=Math.PI/2+(i()-.5)*2,p=L0(a)+20+i()*40;u(D[0]+Math.cos(a)*p,Te+6+i()*20,D[1]+Math.sin(a)*p,60+i()*60,20+i()*16)}const c=new De;c.setAttribute("position",new ye(t,3)),c.setAttribute("aC",new ye(o,3)),c.setAttribute("aS",new ye(e,2)),c.setAttribute("aR",new ye(s,1)),c.setIndex(l);const v=new Ot({uniforms:Object.assign({sfTime:h.time,sfMistOp:h.mistOp,sfCloudLit:h.cloudLit},k),vertexShader:nn,fragmentShader:fn,transparent:!0,depthWrite:!1,side:$e}),d=new Y0(c,v);return d.frustumCulled=!1,d.renderOrder=2,d.name="sunflowers-mist",d})();yield 2021,x.add(es),yield 2024;let Es=!0,ee=0,ts=1,gt=1;yield 2025;let ss=-1e9,is=-1e9,os=-1e9,js=-1e9;yield 2026;const we=P0[0];yield 2027;let St=!1,qs=0,re=!1;yield 2028;const Ei=w0(V,l0-10),Ze=new $0;yield 2032;const zt=1;yield 2033;const Xe=(t,o,e)=>Math.hypot(Math.max(t.x0-o,0,o-t.x1),Math.max(t.z0-e,0,e-t.z1));yield 2034;const Ke=(t,o,e,s)=>{let l=o<e?0:o<s?1:2;const u=t.lod;if(u>=0&&u<=2&&l!==u){const c=u===0?-1e9:u===1?e:s,v=u===0?e:u===1?s:1e9;o>c-zt&&o<v+zt&&(l=u)}return l};yield 2043;function ji(){const t=m.x,o=m.y,e=m.z;for(const s of v0){const l=Ke(s,Math.hypot(Xe(s,t,e),Math.max(0,o-s.cy-4)*.7),6.5,28);l!==s.lod&&(s.lod=l,s.meshes.forEach((u,c)=>{u.visible=c===l}))}for(const s of ae){const l=Ke(s,Math.hypot(Xe(s,t,e),Math.max(0,o-s.cy-3)),13,44);l!==s.lod&&(s.lod=l,s.meshes.forEach((u,c)=>{u.visible=c===l}))}for(const s of ce){const l=Ke(s,Math.hypot(Xe(s,t,e),Math.max(0,o-s.cy-3)),64,1e9);l!==s.lod&&(s.lod=l,s.meshes[0].visible=l===0)}for(const s of At){const l=Math.hypot(Xe(s,t,e),Math.max(0,o-s.cy-4)*.7),u=l>210+(s.lod===3?-zt:zt)?3:Ke(s,l,5.5,21);u!==s.lod&&(s.lod=u,s.meshes.forEach((c,v)=>{c.visible=v===u}))}for(const s of ys){const l=Ke(s,Math.hypot(Xe(s,t,e),Math.max(0,o-s.cy-3)),13,44);l!==s.lod&&(s.lod=l,s.meshes.forEach((u,c)=>{u.visible=c===l}))}for(const s of us){const l=Ke(s,Math.hypot(Xe(s,t,e),Math.max(0,o-s.cy-3)),64,1e9);l!==s.lod&&(s.lod=l,s.meshes[0].visible=l===0)}}yield 2085;function Hs(){if(St){ji();return}const t=m.x,o=m.y,e=m.z;for(const s of v0){const l=Math.max(0,Math.hypot(s.cx-t,s.cz-e,Math.max(0,o-s.cy-4)*.7)-4),u=l<10?0:l<34?1:2;u!==s.lod&&(s.lod=u,s.meshes.forEach((c,v)=>{c.visible=v===u}))}for(const s of ae){const l=Math.max(0,Math.hypot(s.cx-t,s.cz-e,Math.max(0,o-s.cy-3))-6),u=l<16?0:l<46?1:-1;u!==s.lod&&(s.lod=u,s.meshes.forEach((c,v)=>{c.visible=v===u}))}for(const s of ce){const l=Math.hypot(s.cx-t,s.cz-e,Math.max(0,o-s.cy-3))<75;s.meshes[0].visible=l}}yield 2108;const Ft=new $0;yield 2109;function qi(){const t=ee-is;return t<0||t>12?0:E(1.5,5,t)*(1-E(9.5,11.5,t))}yield 2114;const X0=new vo;yield 2115,X0.rotation.order="YXZ",yield 2116;function Vs(){const t=ee,o=qi();for(let e=0;e<Gs;e++){const s=P0[e%P0.length],l=e*.618034%1,u=e*2.4,c=1.4+l*1.6,v=.25+l*.45,d=t*c+u;let r=s.p.x+Math.cos(d)*v+s.n.x*.25,a=s.p.y+.12+Math.sin(t*2.1+u)*.12,p=s.p.z+Math.sin(d)*v+s.n.z*.25;e===0&&o>0&&(Ft.copy(we.p).addScaledVector(we.n,.012*we.s).add(G.set(Math.sin(t*.7)*.01,.004,Math.cos(t*.6)*.01)),r=M0(r,Ft.x,o),a=M0(a,Ft.y,o),p=M0(p,Ft.z,o));const M=gt*(1+l*.3);X0.position.set(r,a,p),X0.rotation.set(e===0?-.9*o:0,d+Math.PI/2,0),X0.scale.set(M,M,M),X0.updateMatrix(),wt.setMatrixAt(e,X0.matrix)}wt.instanceMatrix.needsUpdate=!0;for(let e=0;e<Kt;e++){const s=Bs[e],l=t*.5+s.p,u=s.x+3.2*Math.sin(l*.5)+.7*Math.sin(l*2.9+s.q),c=s.z+2.6*Math.cos(l*.43+s.q)+.6*Math.cos(l*3.3),v=1.6*Math.cos(l*.5)+2.03*Math.cos(l*2.9+s.q),d=-1.12*Math.sin(l*.43+s.q)-1.98*Math.sin(l*3.3);X0.position.set(u,w0(u,c)+2.5+.4*Math.sin(l*2.1+s.q)+.3*s.s,c),X0.rotation.set(.2*Math.sin(l*3),Math.atan2(v,d),0);const r=s.s*gt;X0.scale.set(r,r,r),X0.updateMatrix(),Ye.setMatrixAt(e,X0.matrix)}Ye.instanceMatrix.needsUpdate=!0;for(let e=0;e<Qt;e++){const s=Is[e],l=s.p+t*s.w,u=s.r*(1+.25*Math.sin(t*.3+s.p*2)),c=s.cx+Math.cos(l)*u,v=s.cz+Math.sin(l)*u*.6,d=s.y+3*Math.sin(t*.4+s.p),r=-Math.sin(l)*u*s.w,a=Math.cos(l)*u*.6*s.w;X0.position.set(c,d,v),X0.rotation.set(0,Math.atan2(r,a),(s.w>0?-1:1)*.5);const p=1.5*gt;X0.scale.set(p,p,p),X0.updateMatrix(),Ue.setMatrixAt(e,X0.matrix)}Ue.instanceMatrix.needsUpdate=!0}yield 2161;function Ys(t,o,e){const s=Es?Math.min(.1,Math.max(0,Number(o)||0)):0;e&&e.isObject3D&&(e.parent&&typeof e.getWorldPosition=="function"?e.getWorldPosition(Ze):Ze.copy(e.position),Number.isFinite(Ze.x)&&Number.isFinite(Ze.y)&&Number.isFinite(Ze.z)&&m.copy(Ze)),ee+=s,h.time.value=ee;const l=ee-ss;l>=0&&l<13?(h.breezeZ.value=bi-l*9.5,h.breezeAmp.value=E(0,1.2,l)*(1-E(9,13,l))):(h.breezeZ.value=-1e4,h.breezeAmp.value=0);const u=ee-js,c=u>=0&&u<5?Math.sin(Math.PI*_e(u/5)):0;h.wind.value=1+.8*c+.6*h.breezeAmp.value;const v=ee-is,d=v>=0&&v<13?E(0,1.5,v)*(1-E(10.5,13,v)):0;h.calm.value=.85*d,h.dew.value=.35+.65*d;const r=ee-os,a=r>=0&&r<15;if(h.driftT.value=a?r:0,lt.visible=a,at.material.uniforms.sfLift.value=.6*h.breezeAmp.value+(a?1.2*Math.sin(Math.PI*_e(r/15)):0),St){const p=at.material.uniforms,M=F0(m.x,m.z);p.sfMoteO.value.set(m.x-V,m.z-(l0-10)),Number.isFinite(M)&&(p.sfMoteDy.value=M-Ei),C0&&!Qe&&(E0!==0||j0!==0)&&oi(Math.min(.1,Math.max(0,Number(o)||0)),0,0),Ge.swingPivot&&!rt&&ai(Math.min(.1,Math.max(0,Number(o)||0)),0,0,.05*Math.sin(ee*1.37)*h.wind.value)}else if(!C0&&!re&&ts>=1&&(qs+=Math.min(.1,Math.max(0,Number(o)||0)),qs>4))try{io(2.5)}catch(p){re=!0,console.warn("sunflowers: explore extension failed",p)}Vs(),Hs()}yield 2210;function Us(t){t=_e(Number.isFinite(t)?t:1),ts=t;const o=E(.02,.92,t),e=1-o;Si(M0(Co,Ls,E(0,.95,t)),h.sunDir.value),B.position.copy(h.sunDir.value).multiplyScalar(300);for(const s of["haze","hazeSun","zenith","mid","sunCol","cloudLit","cloudShade","anti"])h[s].value.copy(w[s][1]).lerp(w[s][0],e);h.mist.value.copy(h.cloudShade.value).lerp(h.cloudLit.value,.42),h.sunUp.value=E(.05,.7,t),h.trans.value=E(.1,.75,t),h.sunGlow.value=M0(.25,.6,o),h.mistOp.value=M0(.75,.42,o),h.wakeZ.value=t>=.999?1e5:M0(-95,190,E(.15,.95,t)),B.color.copy(h.sunCol.value),B.intensity=2.4*E(.08,.7,t),O.intensity=M0(.35,.9,o),K.intensity=M0(.15,.4,o),gt=E(.55,.95,t),at.material.uniforms.sfOpacity.value=.45*E(.35,.9,t),Vs()}yield 2235;const Hi=()=>{const t=Math.min(11,Math.max(0,ee-ss)),o=Math.max(-72,bi-22-t*9.5),e=-3+(o-10)*.08;return[e,w0(e,o)+2,o]};yield 2239;const Vi=()=>[we.p.x,we.p.y,we.p.z];yield 2240;const Yi=()=>{const t=_e(Math.max(0,ee-os-.6)/12),o=t*t*(3-2*t),e=h.driftC.value;return[e.x-16*o,e.y+9*o+2.2*Math.sin(t*Math.PI),e.z-150*o]};yield 2244;const Ui=[{id:"meadow-breeze",label:"唤来一阵晨风",position:[-2,+(w0(-2,4)+2.6).toFixed(2),4],focus:Hi,run(){return ss=ee,"晨风从身后的山顶吹下来，成片的花盘依次低头又抬起，金色的波纹一路涌向崖边的云海。"}},{id:"dew-macro",label:"凑近一朵带露的花",position:[+we.p.x.toFixed(2),+we.p.y.toFixed(2),+we.p.z.toFixed(2)],focus:Vi,run(){return is=ee,"风停了。螺旋排列的花籽、透光的花瓣和细细的露珠都看得清，一只蜜蜂落在花盘上。"}},{id:"cloud-drift",label:"把花粉交给云海",position:[et[0],+(h.driftC.value.y+1.4).toFixed(2),et[1]],focus:Yi,run(){return os=ee,"一阵上升的气流卷起花瓣和花粉，旋转着越过崖边，朝着刚升起的太阳飘向云海。"}}];yield 2259;function Zi(){Ps(Tt);const t=new Set,o=new Set;x.traverse(e=>{e.geometry&&!t.has(e.geometry)&&(t.add(e.geometry),e.geometry.dispose()),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(s=>{o.has(s)||(o.add(s),s.dispose())}),e.isInstancedMesh&&e.dispose()});for(const e of s0)e.dispose();for(const e of L)e.dispose();Xt.dispose(),ft&&ft.dispose()}yield 2278;const Zs=(t,o)=>{const e=Number(t)||0,s=Number(o)||0,l=F0(e,s);return Number.isFinite(l)?Qs(e,s,0)?Math.max(l,o0.deck.top):l:0};yield 2283;const b0=qe(7177);yield 2284;const ns=(t,o,e)=>{const s=xe[t][0],l=L0(s)+Z0(s)*o-e;return[D[0]+Math.cos(s)*l,D[1]+Math.sin(s)*l]};yield 2288;const fs=(t,o)=>Math.atan2(-t,-o);yield 2289;const K0=ns(0,.4,0),Fe=ns(1,1,3.4),be=ns(2,1,3.6);yield 2290;const ls=fs(Math.cos(xe[1][0]),Math.sin(xe[1][0]));yield 2291;const Xi=fs(Math.sin(He),-Math.cos(He));yield 2292;const g0={x:A0[0]+.6,z:A0[1]-4.4,L:4.5};yield 2293,g0.gy=w0(g0.x,g0.z),yield 2294,g0.top=g0.gy+5.05,yield 2295;const as=Mt.map(t=>(t.computeBoundingBox(),t.boundingBox.max.y));yield 2296;const ue=(t,o,e,s)=>(t-e[0])*(t-e[0])+(o-e[1])*(o-e[1])<s*s;yield 2297;const kt=(t,o,e)=>ue(t,o,K0,e+1.6)||ue(t,o,Fe,e+1.8)||ue(t,o,be,e+1.2);yield 2300;const cs=xt.map(t=>{const o=Math.atan2(t.z-D[1],t.x-D[0]);if(!(Z0(o)>0))return 0;const e=F0(t.x,t.z)-w0(t.x,t.z);return e>4?null:e});yield 2306;const Xs=(t,o,e,s,l,u,c)=>{const v=F0(t,o),d=e+l*as[c],r=d-v,a=Math.max(s,u)*1.02;if(!(r>.14)||bs(t,o)>a+1.5)return;const p={type:"circle",center:[+t.toFixed(2),+o.toFixed(2)],radius:+a.toFixed(2)};r<1.05&&(p.top=+d.toFixed(2)),O0.push(p)};yield 2313,xt.forEach((t,o)=>{cs[o]!==null&&Xs(t.x,t.z,t.y+cs[o],t.sx,t.sy,t.sz,t.k)}),yield 2315,O0.forEach(t=>{t.type==="box"&&(t.top=+(w0(N0[0],N0[1])+.47).toFixed(2))}),yield 2317;for(let t=0;t+1<nt.length;t++){(++f&255)===0&&(yield 2318);const o=nt[t],e=nt[t+1];if((++f&255)===0&&(yield 2319),!o||!e)continue;(++f&127)===0&&(yield 2320);const s=Math.max(2,Math.ceil(Math.hypot(e[0]-o[0],e[2]-o[2])/.45));(++f&127)===0&&(yield 2321);for(let l=0;l<=s;l++)O0.push({type:"circle",center:[+M0(o[0],e[0],l/s).toFixed(2),+M0(o[2],e[2],l/s).toFixed(2)],radius:.26})}yield 2325;const ge=[];yield 2326;const Ct=(t,o,e,s=.25,l=ge.length%3,u=null)=>{const c=b0()*e0,v=u?u[0]:e*(1+b0()*.4),d=u?u[1]:e*(.7+b0()*.5),r=u?u[2]:e*(1+b0()*.3),a=(b0()-.5)*.2,p=(b0()-.5)*.2,M=F0(t,o)-e*s;ge.push({x:t,z:o,y:M,k:l,m:X(t,M,o,c,v,d,r,a,p)}),Xs(t,o,M,v,d,r,l)};yield 2333;{yield 2334;const t=(e,s,l)=>{const[u,,c]=xe[e],v=u+(b0()*2-1)*c*.92,d=Z0(v),r=L0(v);return{a:v,b:d,rO:r,r:r+M0(s(d),l(d),b0())}};yield 2338;const o=(e,s)=>[D[0]+Math.cos(e)*s,D[1]+Math.sin(e)*s];yield 2339;for(let e=0;e<54;e++){(++f&127)===0&&(yield 2340);const s=t(e%3,c=>c-12,c=>c-3);if((++f&127)===0&&(yield 2341),s.b<8)continue;(++f&63)===0&&(yield 2342);const[l,u]=o(s.a,s.r);(++f&63)===0&&(yield 2343),!kt(l,u,2)&&((++f&63)===0&&(yield 2344),Ct(l,u,.45+b0()*b0()*2.1))}yield 2346;for(let e=0;e<21;e++){(++f&63)===0&&(yield 2347);const s=t(e%3,c=>c+3,c=>c+24);if((++f&63)===0&&(yield 2348),s.b<10)continue;(++f&63)===0&&(yield 2349);const[l,u]=o(s.a,s.r);(++f&63)===0&&(yield 2350),Ct(l,u,2+b0()*3.2,.4)}yield 2352;for(let e=0,s=0;e<30&&s<300;s++){(++f&127)===0&&(yield 2353);const l=s%3,u=t(l,d=>-4,d=>d-14);if((++f&127)===0&&(yield 2354),u.b<16)continue;(++f&63)===0&&(yield 2355);const[c,v]=o(u.a,u.r);(++f&63)===0&&(yield 2356),!(kt(c,v,3)||bs(c,v)>-9)&&((++f&63)===0&&(yield 2357),Ct(c,v,l===1&&e%3===0?1.1+b0()*.9:.3+b0()*.6),(++f&63)===0&&(yield 2358),e++)}yield 2361,Ct(Fe[0],Fe[1],1,.12,0,[1.45,.62,1.15])}yield 2363;const Ki=ge[ge.length-1];yield 2364;const Ks=Ki.y+.62*as[0];yield 2365;const Qi=h.canV.value.y;yield 2372;const m0=qe(5309);yield 2373;const rs=(t,o)=>{const e=xe[t][0]+o*xe[t][2],s=L0(e)+Z0(e),l=.003,u=L0(e+l)+Z0(e+l),c=D[0]+Math.cos(e)*s,v=D[1]+Math.sin(e)*s,d=D[0]+Math.cos(e+l)*u-c,r=D[1]+Math.sin(e+l)*u-v,a=Math.hypot(d,r)||1;let p=r/a,M=-d/a;return p*Math.cos(e)+M*Math.sin(e)<0&&(p=-p,M=-M),{x:c,z:v,nx:p,nz:M,tx:-M,tz:p,yaw:Math.atan2(p,M),look:fs(p,M)}};yield 2382;const de=(t,o,e)=>[t.x-t.nx*o+t.tx*e,t.z-t.nz*o+t.tz*e];yield 2383;const o0={};yield 2384;{yield 2385;const t=rs(0,-.45),o=de(t,1.8,0),e=de(t,4.7,1.7),s=3.6,l=F0(o[0],o[1]);yield 2386,o0.swing={lip:t,x:o[0],z:o[1],gy:l,L:s,top:l+.62+s,tx:e[0],tz:e[1],tg:F0(e[0],e[1])},yield 2387;const u=rs(1,.3),c=de(u,3,0),v=4.8,d=3.2;yield 2388;let r=-1e9,a=1e9;yield 2389;for(let g=-2;g<=2;g++)for(let F=-2;F<=2;F++){(++f&255)===0&&(yield 2390);const C=de(u,3-F*d/4,g*v/4),_=F0(C[0],C[1]);(++f&511)===0&&(yield 2391),r=Math.max(r,_),(++f&511)===0&&(yield 2391),a=Math.min(a,_)}yield 2393,o0.deck={lip:u,x:c[0],z:c[1],W:v,D:d,top:r+.16,gmin:a,chairs:[-1.05,1.05].map(g=>{const F=de(u,2.75,g);return{x:F[0],z:F[1],s:g}})},yield 2394;const p=rs(2,-.6),M=de(p,2.4,0),b=de(p,3.4,2);yield 2395,o0.bench={lip:p,x:M[0],z:M[1],gy:F0(M[0],M[1]),px:b[0],pz:b[1],pg:F0(b[0],b[1])}}yield 2398;function Ji(){const t=o0.deck,o=t.W/2-.06,e=t.D/2-.06,s=[];for(let l=0,u=Math.ceil(2*o/.35);l<=u;l++)s.push([-o+2*o*l/u,e]);for(const l of[-o,o])for(let u=1,c=Math.ceil((e+.4)/.35);u<=c;u++)s.push([l,e-(e+.4)*u/c]);return s}yield 2404;const Qs=(t,o,e)=>{const s=o0.deck,l=s.lip,u=t-s.x,c=o-s.z,v=u*l.tx+c*l.tz,d=u*l.nx+c*l.nz;return Math.abs(v)<s.W/2+e&&Math.abs(d)<s.D/2+e};yield 2410;const ds=(t,o,e)=>ue(t,o,[o0.swing.tx,o0.swing.tz],1.1+e)||ue(t,o,[o0.swing.x,o0.swing.z],1+e)||Qs(t,o,.05+e)||ue(t,o,[o0.bench.x,o0.bench.z],1.25+e)||ue(t,o,[o0.bench.px,o0.bench.pz],.35+e);yield 2412;{yield 2414;const t=[[o0.swing.x,o0.swing.z,4.2],[o0.swing.tx,o0.swing.tz,3],[o0.swing.x+o0.swing.lip.nx*4,o0.swing.z+o0.swing.lip.nz*4,4.5],[o0.deck.x,o0.deck.z,4.4],[o0.bench.x,o0.bench.z,3],[o0.bench.px,o0.bench.pz,1.6]];yield 2416;const o=new Set;yield 2417;for(let u=ge.length-2;u>=0;u--){(++f&1023)===0&&(yield 2418);const c=ge[u],v=c.m,d=Math.max(Math.hypot(v[0],v[1],v[2]),Math.hypot(v[8],v[9],v[10]));(++f&1023)===0&&(yield 2419),t.some(r=>ue(c.x,c.z,r,r[2]+d))&&(yield 2420,o.add(+c.x.toFixed(2)+":"+ +c.z.toFixed(2)),yield 2421,ge.splice(u,1))}yield 2423;for(let u=O0.length-1;u>=0;u--){(++f&1023)===0&&(yield 2424);const c=O0[u];(++f&1023)===0&&(yield 2425),c.type==="circle"&&o.has(c.center[0]+":"+c.center[1])&&O0.splice(u,1)}yield 2428;const e=o0.swing,s=o0.deck,l=o0.bench;yield 2429,O0.push({type:"circle",center:[+e.tx.toFixed(2),+e.tz.toFixed(2)],radius:.62}),yield 2430,O0.push({type:"circle",center:[+e.x.toFixed(2),+e.z.toFixed(2)],radius:.42,top:+(e.top-e.L+.03).toFixed(2)}),yield 2432;for(const[u,c]of Ji()){yield 2432;const v=de(s.lip,3-c,-u);yield 2432,O0.push({type:"circle",center:[+v[0].toFixed(2),+v[1].toFixed(2)],radius:.12})}yield 2433;for(const u of s.chairs)O0.push({type:"circle",center:[+u.x.toFixed(2),+u.z.toFixed(2)],radius:.44,top:+(s.top+.38).toFixed(2)});yield 2434;for(const u of[-.6,0,.6]){yield 2435;const c=de(l.lip,2.4,u);yield 2436,O0.push({type:"circle",center:[+c[0].toFixed(2),+c[1].toFixed(2)],radius:.42,top:+(l.gy+.47).toFixed(2)})}yield 2438,O0.push({type:"circle",center:[+l.px.toFixed(2),+l.pz.toFixed(2)],radius:.16})}yield 2441,O0.push({type:"circle",center:[+(be[0]+.9).toFixed(2),+be[1].toFixed(2)],radius:.24}),yield 2442,O0.push({type:"circle",center:[+g0.x.toFixed(2),+g0.z.toFixed(2)],radius:.42,top:+(g0.top-g0.L+.03).toFixed(2)}),yield 2445;const Js=[];yield 2446;for(let t=0;t<180;t++){(++f&511)===0&&(yield 2447);const o=t/180*e0,e=L0(o)+Z0(o)+5;(++f&511)===0&&(yield 2448),Js.push([+(D[0]+Math.cos(o)*e).toFixed(2),+(D[1]+Math.sin(o)*e).toFixed(2)])}yield 2450;const $i=["再往前一步就是云海了。风把你轻轻推回了崖边的草地上。","脚下的碎石滚了下去，好久才听不见。你退回花丛边，心还怦怦地跳。","崖下只有翻涌的云，没有路。晨风托了你一把，你又站回了草地上。"];yield 2455;const $s=[];yield 2456;for(let t=0;t<48;t++){(++f&63)===0&&(yield 2457);const o=[];(++f&511)===0&&(yield 2458);for(let e=0;e<=4;e++){(++f&511)===0&&(yield 2458);const s=(t+e/4)/48*e0,l=L0(s)+Z0(s)+1.2;(++f&511)===0&&(yield 2458),o.push([+(D[0]+Math.cos(s)*l).toFixed(2),+(D[1]+Math.sin(s)*l).toFixed(2)])}(++f&511)===0&&(yield 2459);for(let e=4;e>=0;e--){(++f&511)===0&&(yield 2459);const s=(t+e/4)/48*e0,l=L0(s)+Z0(s)+70;(++f&511)===0&&(yield 2459),o.push([+(D[0]+Math.cos(s)*l).toFixed(2),+(D[1]+Math.sin(s)*l).toFixed(2)])}(++f&63)===0&&(yield 2460),$s.push({type:"polygon",points:o,kind:"cliff",message:$i[t%3]})}yield 2464;let C0=null;yield 2465;const At=[],ys=[],us=[];yield 2466;const ei=[];yield 2467;const Ne=[];yield 2468;const hs={canR:0};yield 2469;let ke=null,ti=null;yield 2470;function*Pt(t,o){let e=0;for(const s of t){const l=s.orig||s.attr.array,u=l.length/16;let c=null,v=0;for(let d=0;d<u;d++){++e>1500&&(e=0,yield);const r=d*16,a=l[r+12],p=l[r+14],M=Math.atan2(p-D[1],a-D[0]);if(!(Z0(M)>0)||Math.hypot(a-D[0],p-D[1])<L0(M)-18.2)continue;e+=6;const b=F0(a,p)-w0(a,p);if(Math.abs(b)>1e-4)if(c||(s.orig||(s.orig=l.slice()),s.alt||(s.alt=s.orig.slice()),c=s.alt),o!==void 0&&b>o)for(let g=0;g<12;g++)c[r+g]=0;else c[r+13]+=b,v=Math.max(v,b)}c&&(s.liftR=v+.5,s.sphR0=s.meshes.map(d=>d.boundingSphere?d.boundingSphere.radius:0),ei.push(s))}}yield 2491;const Ge={swingPivot:null,leaves:[]};yield 2492;const Ce={x:0,y:0,z:0,rv:3};yield 2493;function eo(t,o,e,s,l,u){const c=o.attributes.position.array,v=o.attributes.normal.array,d=o.attributes.color.array,r=o.index.array,a=Math.cos(u),p=Math.sin(u),M=t.count,b=new D0;for(let g=0;g<c.length;g+=3)b.setRGB(d[g],d[g+1],d[g+2]),t.v([e+c[g]*a+c[g+2]*p,s+c[g+1],l-c[g]*p+c[g+2]*a],[v[g]*a+v[g+2]*p,v[g+1],-v[g]*p+v[g+2]*a],b);for(let g=0;g<r.length;g+=3)t.t(M+r[g],M+r[g+1],M+r[g+2])}yield 2503;const he=(t,o,e,s,l)=>[t[0]+e*Math.cos(o)+l*Math.sin(o),t[1]+s,t[2]-e*Math.sin(o)+l*Math.cos(o)];yield 2504;const pe=(t,o)=>A(t).multiplyScalar(.86+.22*m0()).lerp(A("#5c5248"),o||0);yield 2506;function to(t,o,e,s){const l=(c,v,d,r,a,p)=>t.box(he(o,e,c,v,d),r,a,e,p||0),u=()=>A(s).multiplyScalar(.84+.2*m0()).lerp(A("#6f6658"),.25*m0());for(const c of[-.31,.31])l(c,.29,.03,[.04,.08,.68],u(),-.17),l(c*1.08,.28,.27,[.05,.56,.07],u()),l(c,.13,-.24,[.05,.26,.06],u()),l(c*1.17,.565,.03,[.13,.024,.74],u());for(let c=0;c<5;c++){const v=-.21+c*.11;l(0,.33+.09*(v+.25)/.53,v,[.6,.022,.085],u(),-.17)}for(let c=0;c<5;c++){const v=(c-2)*.112,d=.86-.05*(c-2)*(c-2),r=.5*d;l(v,.3+r*Math.cos(.5),-.24-r*Math.sin(.5),[.09,d,.022],u(),-.5)}l(0,.3+.36*Math.cos(.5),-.25-.36*Math.sin(.5),[.6,.05,.03],u(),-.5)}yield 2522;function*so(t){yield 2523;const o=(e,s)=>{const l=new Y0(e,W0);return l.name=s,t.add(l),l};yield 2525;{yield 2526;const e=o0.swing,s=e.lip,l=new R0(!1),u=A("#4a4037"),c=A("#2f2925"),v=new D0;yield 2527;const d=()=>({c:v.copy(c).lerp(u,.25+.5*m0()).clone()});yield 2529;const r=(P,u0,h0)=>[e.tx+s.tx*P+s.nx*h0,e.tg+u0,e.tz+s.tz*P+s.nz*h0];yield 2530;const a=[r(0,-.35,0),r(.15,1.5,.35),r(-.25,3,1),r(.2,4.3,1.75)];yield 2531,l.tube(P=>ne(a[0],a[1],a[2],a[3],P),P=>.42*(1-.5*P)+.22*Math.exp(-P*11),12,12,d),yield 2532;for(let P=0;P<5;P++){yield 2533;const u0=P*1.26+m0()*.5,h0=1.1+m0()*.7,p0=r(0,.25,0),q0=r(Math.cos(u0)*h0,-.25,Math.sin(u0)*h0);yield 2534,l.tube(H0=>ne(p0,Q(p0,[0,-.15,0]),Q(q0,[0,.18,0]),q0,H0),H0=>.2*(1-.8*H0),5,6,d,[0,1,0])}yield 2537;const p=ne(a[0],a[1],a[2],a[3],.86),M=[e.x,e.top+.12,e.z];yield 2538;const b=Math.hypot(M[0]-p[0],M[2]-p[2])||1,g=[(M[0]-p[0])/b,0,(M[2]-p[2])/b];yield 2539;const F=Q(M,[g[0]*1.9-s.tx*.4,.5,g[2]*1.9-s.tz*.4]);yield 2540,l.tube(P=>ne(p,Q(p,[g[0]*b*.35,.28,g[2]*b*.35]),Q(M,[-g[0]*b*.3,.16,-g[2]*b*.3]),M,P),P=>.21-.08*P,10,8,d,[0,1,0]),yield 2541,l.tube(P=>ne(M,Q(M,[g[0]*.7,.04,g[2]*.7]),Q(F,[-g[0]*.5,-.12,-g[2]*.5]),F,P),P=>.13-.09*P,6,6,d,[0,1,0]),yield 2542;const C=[F];yield 2543;const _=a[3];yield 2544;for(let P=0;P<6;P++){(++f&63)===0&&(yield 2545);const u0=P===5,h0=(P-2.2)*.75+(m0()-.5)*.4,p0=u0?1.4:2.6+m0()*1.6;(++f&63)===0&&(yield 2546);const q0=[Math.sin(h0)*(u0?-.4:1),.45+m0()*.35,u0?-1:.6+Math.cos(h0)*.6];(++f&63)===0&&(yield 2547);const H0=I0([s.tx*q0[0]+s.nx*q0[2],q0[1],s.tz*q0[0]+s.nz*q0[2]]);(++f&63)===0&&(yield 2548);const T0=Q(_,[0,-.25*m0(),0]),V0=Q(T0,x0(H0,p0));(++f&63)===0&&(yield 2549),l.tube(Ae=>ne(T0,Q(T0,x0(H0,p0*.4)),Q(V0,[0,-.25,0]),V0,Ae),Ae=>.16*(1-.7*Ae),6,5,d,[0,1,0]),(++f&63)===0&&(yield 2550),C.push(V0)}yield 2552,o(l.build(),"sunflowers-x-lone-tree"),yield 2553,yield,yield 2554;const T=[];yield 2555;const W=(P,u0,h0)=>{const p0=1.25+m0()*.9;v.setRGB(.8+m0()*.35,.85+m0()*.3,.75+m0()*.3),T.push({x:P,y:u0,z:h0,m:X(P,u0,h0,m0()*e0,p0,p0,p0,(m0()-.5)*1.2),c:v.clone()})};yield 2560;for(const P of C)for(let u0=0;u0<48;u0++){(++f&1023)===0&&(yield 2561);const h0=m0()*e0,p0=Math.cbrt(m0())*1.5;(++f&1023)===0&&(yield 2562),W(P[0]+Math.cos(h0)*p0,P[1]+(m0()-.3)*1.3,P[2]+Math.sin(h0)*p0)}yield 2564;const j=r(0,4.9,2.3);yield 2565;for(let P=0;P<420;P++){(++f&1023)===0&&(yield 2566);const u0=m0()*e0,h0=Math.sqrt(m0())*3.4,p0=Math.cos(u0)*h0,q0=Math.sin(u0)*h0*1.15+.3;(++f&1023)===0&&(yield 2567);const H0=[j[0]+s.tx*p0+s.nx*q0,j[1]+(m0()-.45)*1.7*(1-h0/5)+.12*q0,j[2]+s.tz*p0+s.nz*q0];(++f&1023)===0&&(yield 2568),W(H0[0],H0[1],H0[2])}yield 2570;let H=0,Y=0,N=0,f0=0,d0=0;(++f&1023)===0&&(yield 2571);for(const P of T)(++f&1023)===0&&(yield 2571),H+=P.x/T.length,(++f&1023)===0&&(yield 2571),Y+=P.y/T.length,(++f&1023)===0&&(yield 2571),N+=P.z/T.length;(++f&1023)===0&&(yield 2572);for(const P of T)(++f&1023)===0&&(yield 2572),f0+=((P.x-H)**2+(P.z-N)**2)/T.length,(++f&1023)===0&&(yield 2572),d0+=(P.y-Y)**2/T.length;yield 2573,Ce.x=H,yield 2573,Ce.y=Y,yield 2573,Ce.z=N,yield 2573,Ce.rv=Math.sqrt(d0)*1.6+.8,yield 2574,hs.canR=Math.sqrt(f0)*1.4+.8,yield 2575,Ge.leaves=yield*J([ki()],k0,T,1e3,"sunflowers-x-lone-leaves",2.5,t),yield 2577;const a0=new R0(!1),B0=A("#8a7a5c"),z0=e.L;yield 2578;for(const P of[-.3,.3])yield 2578,a0.box([P,-z0/2+.06,0],[.032,z0-.06,.032],B0),yield 2578,a0.box([P,.02,0],[.09,.07,.09],A("#6a5c46"));yield 2579,a0.box([0,-z0,0],[.76,.05,.27],pe("#6f5f4c")),yield 2580,a0.box([0,-z0+.03,.1],[.72,.012,.03],A("#55493c")),yield 2581;for(const P of[-.3,.3])a0.box([P,-z0+.045,0],[.06,.05,.3],B0);yield 2582;const Q0=new Gt;yield 2583,Q0.position.set(e.x,e.top,e.z),yield 2584,Q0.rotation.order="YXZ",yield 2585,Q0.rotation.y=s.look,yield 2586;const te=new Y0(a0.build(),W0);yield 2587,te.name="sunflowers-x-lone-swing",yield 2588,Q0.add(te),yield 2589,t.add(Q0),yield 2590,Ge.swingPivot=Q0,yield 2591,Ne.push({x:e.tx,z:e.tz,r:.55,top:e.tg+3.4,g:e.tg,ao:.9}),yield 2592,Ne.push({x:e.x,z:e.z,r:.45,top:e.gy+.35,g:e.gy,ao:.35})}yield 2594,yield,yield 2596;{yield 2597;const e=o0.deck,s=e.lip,l=new R0(!1),u=s.yaw,c=[e.x,e.top,e.z];yield 2598;const v=(d,r,a,p,M,b)=>l.box(he(c,u,d,r,a),p,M,u,b||0);yield 2600;for(let d=0;d<10;d++){(++f&127)===0&&(yield 2601);const r=-e.D/2+.16+d*.32;(++f&127)===0&&(yield 2602),v((m0()-.5)*.05,-.0225+(m0()-.5)*.008,r,[e.W+(m0()-.5)*.06,.045,.295],pe("#7d705e",.25*m0()))}yield 2604;for(const d of[-2.15,0,2.15])v(d,-.12,0,[.12,.15,e.D-.1],pe("#4e463e"));yield 2605;for(const d of[-2.15,0,2.15])for(const r of[-1.4,1.4]){yield 2606;const a=he(c,u,d,0,r),p=F0(a[0],a[2]),M=Math.max(.2,e.top-.18-p+.35);yield 2607,v(d,-.18-M/2,r,[.12,M,.12],pe("#4e463e"))}yield 2609,v(0,-.06,e.D/2-.02,[e.W,.1,.04],pe("#5c5248")),yield 2611;for(const d of[-2.15,0,2.15]){(++f&15)===0&&(yield 2612);const r=he(c,u,d,0,1.4),a=F0(r[0],r[2]),p=Math.max(a+.2,e.top-.25-.75*(e.top-a)),M=-.2,b=1.38,g=.35;(++f&15)===0&&(yield 2613);const F=p-e.top,C=M-F,_=g-b,T=Math.hypot(C,_);(++f&15)===0&&(yield 2614),T>.3&&v(d+.08,(F+M)/2,(b+g)/2,[.05,T,.09],pe("#4e463e"),Math.atan2(_,C))}yield 2617;{yield 2618;const d=e.W/2-.06,r=e.D/2-.06,a=()=>pe("#6d6356",.15*m0());yield 2619;for(const p of[-d,-d/2,0,d/2,d])v(p,.31,r,[.07,.62,.07],a());yield 2620;for(const p of[-d,d])for(const M of[r-1.3,-.35])v(p,.31,M,[.07,.62,.07],a());yield 2621;for(const p of[.6,.32]){yield 2622,v(0,p,r,[2*d+.06,p>.5?.05:.035,p>.5?.11:.03],a()),yield 2623;for(const M of[-d,d])v(M,p,(r-.35)/2,[p>.5?.11:.03,p>.5?.05:.035,r+.35],a())}}yield 2626,e.chairs.forEach((d,r)=>to(l,[d.x,e.top,d.z],u+(r?.12:-.12),r?"#9a7a4a":"#5d7a78")),yield 2628;{yield 2629;const d=de(s,2.95,0),r=[d[0],e.top,d[1]],a=u+.3;yield 2630;const p=(g,F,C,_,T)=>l.box(he(r,a,g,F,C),_,T,a,0);yield 2631,p(0,.455,0,[.42,.03,.42],pe("#6d6356")),yield 2632;for(const g of[-.17,.17])for(const F of[-.17,.17])p(g,.22,F,[.035,.44,.035],pe("#4e463e"));yield 2633,p(-.06,.485,.05,[.15,.03,.21],A("#6b3a30")),yield 2634,p(-.06,.502,.05,[.13,.004,.19],A("#a89a7c")),yield 2635;const M=he(r,a,.1,.47,-.08),b=A("#58708a");yield 2636,l.tube(g=>[M[0],M[1]+.1*g,M[2]],()=>.04,2,10,()=>({c:b}),[1,0,0]),yield 2637,l.tube(g=>[M[0],M[1]+.1-.004*g,M[2]],g=>.04*(1-g),1,10,()=>({c:A("#3a2a20")}),[1,0,0])}yield 2640;{yield 2641;const d=e.chairs[0],r=u-.12,a=[d.x,e.top,d.z];yield 2642;const p=A("#8a3f34"),M=A("#cdbf9c").multiplyScalar(.82),b=A("#5d6b48");yield 2643,l.box(he(a,r,.37,.585,.02),[.2,.025,.46],p,r,0),yield 2644,l.box(he(a,r,.47,.42,.02),[.02,.33,.44],p,r,0),yield 2645;for(const g of[-.12,.12])l.box(he(a,r,.471,.42,g),[.022,.33,.05],M,r,0);yield 2646,l.box(he(a,r,.472,.3,.02),[.024,.04,.44],b,r,0)}yield 2648,o(l.build(),"sunflowers-x-deck"),yield 2649;for(const d of[-1.6,0,1.6]){yield 2650;const r=de(s,3,d);yield 2651,Ne.push({x:r[0],z:r[1],r:1.2,top:e.top-.3,g:e.gmin,ao:.22})}yield 2653;for(const d of e.chairs)Ne.push({x:d.x,z:d.z,r:.42,top:e.top+.62,g:e.top,ao:.45})}yield 2655,yield,yield 2657;{yield 2658;const e=o0.bench,s=e.lip,l=new R0(!1);yield 2659,eo(l,Ci(),e.x,e.gy-.03,e.z,s.yaw),yield 2660;const u=A("#6d6356"),c=A("#4e463e"),v=e.pg;yield 2661,l.box([e.px,v+.92,e.pz],[.12,2,.12],c,m0()*.4,(m0()-.5)*.05),yield 2662,l.box([e.px,v+1.94,e.pz],[.17,.05,.17],u),yield 2663;const d=[[o0.swing.x,o0.swing.z],[o0.deck.x,o0.deck.z],[U0[0],U0[1]]];yield 2664,d.forEach((r,a)=>{const p=r[0]-e.px,M=r[1]-e.pz,b=Math.hypot(p,M)||1,g=Math.atan2(-M/b,p/b),F=e.px+p/b*.34,C=e.pz+M/b*.34,_=v+1.72-a*.24;l.box([F,_,C],[.6,.13,.028],pe("#7a6d5a",.2*m0()),g,(m0()-.5)*.06)}),yield 2669,o(l.build(),"sunflowers-x-bay-bench"),yield 2670,Ne.push({x:e.x,z:e.z,r:.9,top:e.gy+.6,g:e.gy,ao:.55}),yield 2671,Ne.push({x:e.px,z:e.pz,r:.12,top:e.pg+1.6,g:e.pg,ao:.3})}}yield 2674;let Se=null;yield 2675;function ct(){if(!C0)for(Se||(Se=ps());!Se.next().done;);}yield 2681;const si=()=>typeof performance<"u"&&performance.now?performance.now():Date.now();yield 2682;function io(t){if(C0)return;Se||(Se=ps());const o=si();do if(Se.next().done)return;while(si()-o<t)}yield 2688;function*ps(){yield 2689;const t=new Gt;yield 2690,t.name="sunflowers-explore-extension",yield 2691,t.visible=!1,yield 2692,x.add(t),yield 2694;let o;yield 2695;{yield 2696;const d=600,r=[0],a=[0];yield 2697;let p=.85;for(;p<160;)(++f&1023)===0&&(yield 2698),r.push(p),(++f&1023)===0&&(yield 2698),a.push(p),(++f&1023)===0&&(yield 2698),p+=.85;yield 2699;const M=p;for(;p<220;)yield 2700,r.push(p),yield 2700,p+=1.6;for(;p<Ee;)yield 2701,r.push(p),yield 2701,p*=1.04;for(yield 2702,r.push(Ee),yield 2703,p=M;p<250;)yield 2704,a.push(p),yield 2704,p+=1.6;for(;p<Ee;)yield 2705,a.push(p),yield 2705,p*=1.04;yield 2706,a.push(Ee),yield 2707;let b=0;for(;b<r.length&&b<a.length&&r[b]===a[b];)b++;yield 2709;const g=q.geometry,F=g.attributes.position.array,C=g.attributes.color.array;yield 2710;const _=a.length,T=_*(d+1);yield 2711;const W=new Float32Array(T*3),j=new Float32Array(T*3),H=new Float32Array(T),Y=new Uint8Array(T);yield 2712;for(let P=0;P<=d;P++){yield 2713,P%6===5&&(yield),yield 2714;const u0=P/d*e0,h0=L0(u0),p0=Z0(u0),q0=Math.cos(u0),H0=Math.sin(u0);yield 2715;for(let T0=0;T0<_;T0++){(++f&255)===0&&(yield 2716);const V0=T0*(d+1)+P;if((++f&255)===0&&(yield 2717),T0<b&&(!(p0>0)||a[T0]<h0-18.5)){(++f&127)===0&&(yield 2718);const me=(T0*(d+1)+P)*3;(++f&511)===0&&(yield 2719),W[V0*3]=F[me],(++f&511)===0&&(yield 2719),W[V0*3+1]=F[me+1],(++f&511)===0&&(yield 2719),W[V0*3+2]=F[me+2],(++f&511)===0&&(yield 2720),j[V0*3]=C[me],(++f&511)===0&&(yield 2720),j[V0*3+1]=C[me+1],(++f&511)===0&&(yield 2720),j[V0*3+2]=C[me+2],(++f&127)===0&&(yield 2721);continue}(++f&127)===0&&(yield 2723);const Ae=D[0]+q0*a[T0],Je=D[1]+H0*a[T0];(++f&511)===0&&(yield 2724),W[V0*3]=Ae,(++f&511)===0&&(yield 2724),W[V0*3+1]=Ri(Ae,Je,u0,a[T0]),(++f&511)===0&&(yield 2724),W[V0*3+2]=Je,(++f&255)===0&&(yield 2725),H[V0]=a[T0]-h0-p0,(++f&255)===0&&(yield 2725),Y[V0]=1}}yield 2728;const N=new Uint32Array((_-1)*d*6);yield 2729;let f0=0;yield 2730;for(let P=0;P<_-1;P++){(++f&1)===0&&(yield 2731),P%40===39&&(yield),(++f&1)===0&&(yield 2732);for(let u0=0;u0<d;u0++){(++f&1023)===0&&(yield 2733);const h0=P*(d+1)+u0,p0=h0+d+1;(++f&1023)===0&&(yield 2734),N[f0++]=h0,(++f&1023)===0&&(yield 2734),N[f0++]=h0+1,(++f&1023)===0&&(yield 2734),N[f0++]=p0,(++f&1023)===0&&(yield 2735),N[f0++]=h0+1,(++f&1023)===0&&(yield 2735),N[f0++]=p0+1,(++f&1023)===0&&(yield 2735),N[f0++]=p0}}yield 2739;const d0=new Float32Array(T*3),a0=g.attributes.normal.array;yield 2740;const B0=(P,u0)=>(Math.min(_-1,Math.max(0,P))*(d+1)+u0)*3;yield 2741;const z0=new D0,Q0=oe.under;yield 2742;for(let P=0,u0=0;P<T;P++)if((++f&1023)===0&&(yield 2743),!Y[P]){(++f&1023)===0&&(yield 2743);const h0=Math.floor(P/(d+1)),p0=(h0*(d+1)+P%(d+1))*3;(++f&1023)===0&&(yield 2743),d0[P*3]=a0[p0],(++f&1023)===0&&(yield 2743),d0[P*3+1]=a0[p0+1],(++f&1023)===0&&(yield 2743),d0[P*3+2]=a0[p0+2]}yield 2745,yield,yield 2746;for(let P=0,u0=0;P<T;P++){if((++f&255)===0&&(yield 2747),!Y[P])continue;(++f&127)===0&&(yield 2748),++u0%700===0&&(yield),(++f&127)===0&&(yield 2749);{(++f&127)===0&&(yield 2750);const H0=Math.floor(P/(d+1)),T0=P%(d+1),V0=T0===0?d-1:T0-1,Ae=T0===d?1:T0+1;(++f&127)===0&&(yield 2751);const Je=B0(H0,V0),me=B0(H0,Ae),xs=B0(H0-1,T0),Ms=B0(H0+1,T0);(++f&127)===0&&(yield 2752);const di=W[me]-W[Je],yi=W[me+1]-W[Je+1],ui=W[me+2]-W[Je+2];(++f&127)===0&&(yield 2753);const hi=W[Ms]-W[xs],pi=W[Ms+1]-W[xs+1],mi=W[Ms+2]-W[xs+2];(++f&127)===0&&(yield 2754);let _t=yi*mi-ui*pi,Rt=ui*hi-di*mi,Wt=di*pi-yi*hi;(++f&127)===0&&(yield 2755);const Nt=Math.hypot(_t,Rt,Wt);(++f&511)===0&&(yield 2756),Nt>1e-9?((++f&511)===0&&(yield 2756),_t/=Nt,(++f&511)===0&&(yield 2756),Rt/=Nt,(++f&511)===0&&(yield 2756),Wt/=Nt):((++f&511)===0&&(yield 2756),_t=0,(++f&511)===0&&(yield 2756),Rt=1,(++f&511)===0&&(yield 2756),Wt=0),(++f&511)===0&&(yield 2757),d0[P*3]=_t,(++f&511)===0&&(yield 2757),d0[P*3+1]=Rt,(++f&511)===0&&(yield 2757),d0[P*3+2]=Wt}(++f&127)===0&&(yield 2759);const h0=W[P*3],p0=W[P*3+2];(++f&127)===0&&(yield 2760),gi(h0,p0,W[P*3+1],d0[P*3+1],H[P],z0),(++f&127)===0&&(yield 2761);const q0=Math.exp(-((h0-K0[0])**2+(p0-K0[1])**2)/200);(++f&127)===0&&(yield 2762),q0>.01&&z0.lerp(Q0,q0*.5),(++f&511)===0&&(yield 2763),j[P*3]=z0.r,(++f&511)===0&&(yield 2763),j[P*3+1]=z0.g,(++f&511)===0&&(yield 2763),j[P*3+2]=z0.b}yield 2765;const te=new De;yield 2766,te.setAttribute("position",new ve(W,3)),yield 2767,te.setAttribute("normal",new ve(d0,3)),yield 2768,te.setIndex(new ve(N,1)),yield 2769,te.setAttribute("color",new ve(j,3)),yield 2770,te.boundingSphere=new vt(new $0(D[0],0,D[1]),Ee+80),yield 2771,o=new Y0(te,U),yield 2772,o.frustumCulled=!1,yield 2773,o.name="sunflowers-plateau-explore",yield 2774,t.add(o)}yield 2776,yield,yield 2778;const e=xe.map((d,r)=>{let a=1e9,p=-1e9,M=1e9,b=-1e9;for(let g=0;g<=40;g++){const F=d[0]+(g/20-1)*d[2];if(ws(F)!==r)continue;const C=L0(F),_=Z0(F);for(const T of[C-19,C+_]){const W=D[0]+Math.cos(F)*T,j=D[1]+Math.sin(F)*T;a=Math.min(a,W),p=Math.max(p,W),M=Math.min(M,j),b=Math.max(b,j)}}return[a-2,p+2,M-2,b+2]});yield 2789;function*s(d,r,a,p){let M=0;for(let b=0;b<e.length;b++){const[g,F,C,_]=e[b];for(let T=Math.ceil((g-d)/a);d+T*a<=F;T++){T%4===0&&(yield);for(let W=Math.ceil((C-r)/a);r+W*a<=_;W++){const j=d+T*a,H=r+W*a;p(j,H,b)&&++M%500===0&&(yield)}}}}yield 2803;const l=(d,r,a)=>{const p=Math.atan2(r-D[1],d-D[0]);return ws(p)===a&&Math.hypot(d-D[0],r-D[1])-L0(p)>=-19.5};yield 2807;const u=(d,r)=>{const a=(d-K0[0])**2+(r-K0[1])**2;return a<2.4*2.4?-1:.8*Math.exp(-a/200)};yield 2811;{yield 2812;const d=Re[0],r=Re[1],a=.7,p=[];yield 2813,yield*s(-134,-122,a,(M,b,g)=>{const F=Math.round(M/a),C=Math.round(b/a),_=_0(F+91,C-37);if(_>.7||!l(M,b,g))return!1;const T=_0(F*3+1,C*7+2),W=_0(F*5-3,C*11+5),j=_0(F*13+7,C*3-11),H=M+(T-.5)*a*.9,Y=b+(W-.5)*a*.9,N=u(H,Y);if(N<0||kt(H,Y,0)||ds(H,Y,0))return!0;const f0=Math.atan2(Y-D[1],H-D[0]),d0=L0(f0),a0=Math.hypot(H-D[0],Y-D[1]),B0=a0-d0-Z0(f0),z0=Math.max(ze(H,Y,B0)*(1-.45*E(0,30,a0-d0)),B0<-9?N:0);if(_>z0*.7||a0<=132&&!(_>ze(H,Y,a0-d0)*.7)&&Math.hypot(H-d,Y-r)>=2.4)return!0;const Q0=j<.1?1:j>.88?2:0;let te=(1.45+1.05*W)*(.85+.2*z0);Q0===1&&(te*=.82);const P=.32+(T-.5)*1.1,u0=Q0===1?.15+.2*T:.9+.1*_,h0=Q0===2?.45+.5*T:0,p0=F0(H,Y)-.03;return p.push({x:H,z:Y,y:p0,m:X(H,p0,Y,P,te),i:[(W-.5)*.36-(Q0===1?.15:0),u0,h0,_0(F*17+3,C*19-1)]}),!0}),yield 2833,yield,yield 2834,At.push(...yield*J(s0,y0,p,14,"sunflowers-x-meadow",2,t)),yield 2835,t.userData.flowers=p.length}yield 2837;{yield 2838;const d=.8,r=new D0(1.25,1.05,.62),a=[];yield 2839,yield*s(-130,-118,d,(M,b,g)=>{const F=Math.round(M/d),C=Math.round(b/d),_=_0(F-41,C+23);if(_>.8||!l(M,b,g))return!1;const T=_0(F*7+5,C*3-2),W=_0(F*11+1,C*5+7),j=M+(T-.5)*d,H=b+(W-.5)*d,Y=Math.atan2(H-D[1],j-D[0]),N=L0(Y),f0=Math.hypot(j-D[0],H-D[1]),d0=f0-N-Z0(Y);if(d0>-2.5||ue(j,H,K0,1.3)||ue(j,H,Fe,1.5)||ds(j,H,-.25))return!0;const a0=ze(j,H,d0),B0=it(j,H);if(_>.8-.45*a0||B0<.45||f0<=130&&f0-N<=-2.5&&!(_>.8-.45*ze(j,H,f0-N)))return!0;const z0=(.75+.6*T)*(B0<1.4?.7:1),Q0=new D0(.85+.3*W,.85+.25*T,.7+.3*_).lerp(r,E(.55,.8,We(j*.03+4,H*.03-2,2))*.8);Q0.multiplyScalar(1-.35*a0);const te=F0(j,H)-.02;return a.push({x:j,z:H,y:te,m:X(j,te,H,T*e0,z0,z0*(.8+.5*W),z0),c:Q0}),!0}),yield 2856,yield,yield 2857,ys.push(...yield*J([qt(0),qt(1)],k0,a,14,"sunflowers-x-grass",.6,t)),yield 2858,t.userData.grass=a.length,yield 2859;const p=[[],[],[]];yield 2860;for(let M=0,b=0;M<1700&&b<16e3;b++){(++f&127)===0&&(yield 2861),b%300===299&&(yield),(++f&127)===0&&(yield 2862);const g=b%3,[F,C,_]=xe[g],T=F+(b0()*2-1)*_,W=L0(T),j=Z0(T);(++f&127)===0&&(yield 2863);const H=W-10+b0()*(j+10),Y=D[0]+Math.cos(T)*H,N=D[1]+Math.sin(T)*H;(++f&127)===0&&(yield 2864);const f0=bs(Y,N);if((++f&127)===0&&(yield 2865),f0>-3||ws(T)!==g||kt(Y,N,.3))continue;(++f&127)===0&&(yield 2866);const d0=ze(Y,N,f0);if((++f&127)===0&&(yield 2867),d0>.3&&b0()>.2)continue;(++f&63)===0&&(yield 2868);const a0=g===1?b0()<.55?0:1:b0()<.4?0:b0()<.5?1:2,B0=.8+b0()*.5,z0=F0(Y,N)-.02;(++f&63)===0&&(yield 2869),p[a0].push({x:Y,z:N,y:z0,m:X(Y,z0,N,b0()*e0,B0)}),(++f&63)===0&&(yield 2870),M++}yield 2872;for(const M of p)for(let b=M.length-1;b>=0;b--)ds(M[b].x,M[b].z,.2)&&M.splice(b,1);yield 2873;for(let M=0;M<3;M++)us.push(...yield*J([Fi(M)],k0,p[M],24,"sunflowers-x-wild-"+M,.6,t))}yield 2875,yield,yield 2877;{yield 2878;const d=[[],[],[]];yield 2879;for(const r of ge)d[r.k].push(r);yield 2880,Mt.forEach((r,a)=>{d[a].length&&I([r],W0,d[a],1e3,"sunflowers-x-rocks-"+a,1,t)})}yield 2882,yield,yield 2884;let c;yield 2885;{yield 2886;const d=new R0(!1),r=A("#4a4037"),a=A("#2f2925"),p=new D0;yield 2887;const M=()=>({c:p.copy(a).lerp(r,.3+.5*b0()).clone()});yield 2888;const b=w0(A0[0],A0[1])-.2;yield 2889;const g=[A0[0]+.3,b+3.7,A0[1]-.2],F=[g0.x,g0.top+.13,g0.z],C=[g0.x+.5,g0.top+.55,g0.z-2.2];yield 2890,d.tube(N=>ne(g,Q(g,[.1,.9,-1.3]),Q(F,[-.1,.12,1.4]),F,N),N=>.27-.13*N,8,8,M,[0,1,0]),yield 2891,d.tube(N=>ne(F,Q(F,[.1,.02,-.7]),Q(C,[-.2,-.1,.6]),C,N),N=>.14-.09*N,6,6,M,[0,1,0]),yield 2892;const _=new Y0(d.build(),W0);yield 2893,_.name="sunflowers-x-swing-limb",yield 2894,t.add(_),yield 2895;const T=new R0(!1),W=A("#8a7a5c"),j=A("#6f5f4c"),H=g0.L;yield 2896;for(const N of[-.3,.3])T.box([N,-H/2+.06,0],[.032,H-.06,.032],W);yield 2897,T.box([0,-H,0],[.74,.05,.26],j),yield 2898,T.box([0,-H+.03,.1],[.7,.012,.03],A("#55493c")),yield 2899,c=new Gt,yield 2900,c.position.set(g0.x,g0.top,g0.z),yield 2901;const Y=new Y0(T.build(),W0);yield 2902,Y.name="sunflowers-x-swing",yield 2903,c.add(Y),yield 2904,t.add(c)}yield 2907;{yield 2908;const d=new R0(!1),r=A("#8a3f34"),a=A("#cdbf9c"),p=A("#5d6b48"),M=.5,b=Math.cos(M),g=Math.sin(M);yield 2909,d.grid(12,10,(N,f0)=>{const d0=(N-.5)*1.7,a0=(f0-.5)*2.1,B0=K0[0]+d0*b+a0*g,z0=K0[1]-d0*g+a0*b;return[B0,F0(B0,z0)+.03+.012*Math.sin(N*9+f0*7),z0]},(N,f0)=>{const d0=Math.floor(N*12)%3===0,a0=Math.floor(f0*10)%3===0;return{c:d0&&a0?p:d0||a0?r:a}}),yield 2916;const F=new Y0(d.build(),W0);yield 2917,F.name="sunflowers-x-blanket",yield 2918,t.add(F),yield 2919;const C=new R0(!1),_=A("#6d6356"),T=A("#4e463e"),W=be[0]+.9,j=be[1],H=F0(W,j);yield 2920,C.box([W,H+.55,j],[.15,1.2,.15],_,.3,.05),yield 2921,C.box([W,H+1,j],[.5,.07,.05],T,.3+Math.PI/2,.05),yield 2922;const Y=new Y0(C.build(),W0);yield 2923,Y.name="sunflowers-x-echo-post",yield 2924,t.add(Y)}yield 2927;const v=[];yield 2928;{yield 2929,Ve.geometry.computeBoundingBox(),yield 2930;let d=Ve.position.y+Ve.geometry.boundingBox.max.y-.02;yield 2931;for(let r=0;r<4;r++){(++f&31)===0&&(yield 2932);const a=new R0(!1),p=.09+b0()*.04,M=.3-r*.05;(++f&31)===0&&(yield 2933),a.box([0,p/2,0],[M*1.3,p,M],new D0("#857d70").lerp(A("#5a554e"),b0()),b0()*e0,(b0()-.5)*.15),(++f&31)===0&&(yield 2934);const b=new Y0(a.build(),W0);yield 2935,b.position.set(U0[0]+(b0()-.5)*.06,d,U0[1]+(b0()-.5)*.06),yield 2936,b.visible=!1,yield 2937,b.name="sunflowers-x-cairn-stone",yield 2938,t.add(b),yield 2939,v.push(b),yield 2940,d+=p*.9}}yield 2943,yield*so(t),yield 2945,yield,yield 2946,yield*Pt(v0),yield 2947,yield*Pt(ae),yield 2948,yield*Pt(ce),yield 2949,yield*Pt(Zt,4),yield 2951;{yield 2952;const d=es.geometry.attributes.aC;yield 2953,ti=d.array.slice(),yield 2954,ke=d.array.slice(),yield 2955;for(let r=0;r<ke.length;r+=3){(++f&1023)===0&&(yield 2956);const a=ke[r],p=ke[r+2],M=Math.atan2(p-D[1],a-D[0]),b=Z0(M);if((++f&1023)===0&&(yield 2957),!(b>0))continue;(++f&1023)===0&&(yield 2958);const g=Math.hypot(a-D[0],p-D[1])+b;(++f&1023)===0&&(yield 2959),ke[r]=D[0]+Math.cos(M)*g,(++f&1023)===0&&(yield 2959),ke[r+2]=D[1]+Math.sin(M)*g}}yield 2962,yield,yield 2963;{yield 2964;const d=v0.map(a=>a.alt||a.orig||a.attr.array).concat(At.map(a=>a.attr.array));yield 2965;const r=Rs(a=>cs[a],F0);yield 2966;for(const a of ge){(++f&255)===0&&(yield 2967);const p=a.m,M=Math.hypot(p[0],p[1],p[2]),b=Math.hypot(p[4],p[5],p[6]),g=Math.hypot(p[8],p[9],p[10]);(++f&255)===0&&(yield 2968),r.push({x:a.x,z:a.z,r:Math.max(M,g)*.9,top:a.y+b*as[a.k],g:F0(a.x,a.z),ao:.75})}yield 2970;for(const a of Ne)r.push(a);yield 2971,ft=yield*Ai(d,r,Ws,F0)}yield 2973,C0={group:t,terr:o,swingPivot:c,cairnStones:v}}yield 2977;const Oe=t=>Math.min(.1,Math.max(0,Number(t)||0));yield 2978;const Be=t=>{const o=t&&t.player&&t.player.position,e=o&&o.length>=3?[Number(o[0]),Number(o[1]),Number(o[2])]:null;return e&&e.every(Number.isFinite)?e:null};yield 2983;const Ie=(t,o,e)=>t?[M0(t[0],o[0],e),M0(t[1],o[1],e),M0(t[2],o[2],e)]:o;yield 2984;let E0=0,j0=0,Qe=!1,Lt=0,ii=0;yield 2985;function oi(t,o,e){const s=Math.max(1,Math.ceil(t/.01)),l=t/s;for(let u=0;u<s;u++){let c=-2.18*Math.sin(E0)-(Qe?.16:.55)*j0;o>0&&(c+=1.25*o*(Math.abs(j0)>.04?Math.sign(j0):1)*Math.cos(E0)),e>0&&(c-=1.8*e*j0),j0+=c*l,E0+=j0*l,E0>1.05&&(E0=1.05,j0=Math.min(j0,0)*.4),E0<-1.05&&(E0=-1.05,j0=Math.max(j0,0)*.4)}(!Number.isFinite(E0)||!Number.isFinite(j0))&&(E0=0,j0=0),!Qe&&Math.abs(E0)<2e-4&&Math.abs(j0)<2e-4&&(E0=0,j0=0),C0&&(C0.swingPivot.rotation.x=E0)}yield 3e3;const ni=w0(N0[0],N0[1])-.03;yield 3001;const ms=[N0[0],ni+1.17,N0[1]];yield 3002;const fi=[{id:"sunflowers-bench",label:"坐下看云海",radius:2.1,position:[N0[0],+(ni+.8).toFixed(2),N0[1]],use(t){const o=Be(t);let e=0;return{hint:"坐在长椅上 · 看云海 · F 起身",update(s){e+=Oe(s);const l=[ms[0],ms[1]+.006*Math.sin(e*1.5),ms[2]];return{eye:Ie(o,l,E(0,.9,e)),yaw:Pi-Math.PI}},exit(){return{}}}}},{id:"sunflowers-swing",label:"荡秋千",radius:2,position:[g0.x,+(g0.gy+.9).toFixed(2),g0.z],use(t){!C0&&!re&&ct();const o=Be(t);let e=0;return Qe=!0,E0=0,j0=0,{hint:"荡秋千 · W 用力荡 · S 脚尖点地慢下来 · F 下来",update(s,l){const u=Oe(s);e+=u;const c=E(0,.7,e),v=Number(l&&l.forward),d=Number.isFinite(v)?Math.max(-1,Math.min(1,v)):0;oi(u,c>=1?Math.max(0,d):0,c>=1?Math.max(0,-d):0);const r=g0.L-.8,a=[g0.x,g0.top-r*Math.cos(E0),g0.z-r*Math.sin(E0)];return{eye:Ie(o,a,c),yaw:0}},exit(){return Qe=!1,{feet:[g0.x,g0.z+1.3]}}}}},{id:"sunflowers-cliff-seat",label:"在崖边坐下",radius:2.3,position:[+Fe[0].toFixed(2),+(Ks+.6).toFixed(2),+Fe[1].toFixed(2)],use(t){const o=Be(t),e=-Math.sin(ls),s=-Math.cos(ls);let l=0,u=0,c=0;return{hint:"坐在崖边 · W 向后躺下看天 · S 坐起来 · F 起身",update(v,d){const r=Oe(v);l+=r;const a=Number(d&&d.forward);a>.4?c=1:a<-.4&&(c=0),u+=(c-u)*(1-Math.exp(-r*2.2));const p=E(0,1,u),M=M0(.15,-.6,p),b=[Fe[0]+e*M,Ks+M0(.84,.3,p)+.005*Math.sin(l*1.4),Fe[1]+s*M];return{eye:Ie(o,b,E(0,.9,l)),yaw:ls}},exit(){return{}}}}},{id:"sunflowers-nest",label:"躺进花海",radius:2.6,position:[+K0[0].toFixed(2),+(F0(K0[0],K0[1])+.6).toFixed(2),+K0[1].toFixed(2)],use(t){const o=Be(t),e=F0(K0[0],K0[1]);let s=0;return{hint:"躺在花海里 · 抬头看花盘和天空 · F 起身",update(l){s+=Oe(l);const u=[K0[0],e+.3+.008*Math.sin(s*1.2),K0[1]];return{eye:Ie(o,u,E(0,1.2,s)),yaw:Xi}},exit(){return{}}}}},{id:"sunflowers-cairn",label:"添一块石头",radius:2,position:[U0[0],+(w0(U0[0],U0[1])+1).toFixed(2),U0[1]],use(){!C0&&!re&&ct();const t=["你从脚边拣起一块扁平的石头，轻轻放在石堆顶上。","又添了一块。山顶的风吹过来，石堆稳稳的。","石堆又高了一点，像是替你记下了今天的日出。","最后一块放上去，石堆晃了一晃，又站住了。","石堆已经够高了，就让它这样迎着风吧。"];return C0&&Lt<C0.cairnStones.length&&(C0.cairnStones[Lt].visible=!0),t[Math.min(Lt++,t.length-1)]}},{id:"sunflowers-echo",label:"朝云海喊一声",radius:2.4,position:[+be[0].toFixed(2),+(F0(be[0],be[1])+1.2).toFixed(2),+be[1].toFixed(2)],use(){const t=["你朝云海喊了一声。过了好一会儿，回声才从远处的雪峰那边慢慢传回来。","这一次喊得更响，崖下的雨燕一齐掠了出去。","云海很安静，只是把你的声音轻轻还给了你。"];return t[ii++%t.length]}}];yield 3110;let se=0,ie=0,rt=!1,li=0;yield 3111;function ai(t,o,e,s){const l=o0.swing,u=Math.max(1,Math.ceil(t/.01)),c=t/u,v=9.81/l.L;for(let d=0;d<u;d++){let r=-v*Math.sin(se)-(rt?.14:.5)*ie+s;o>0&&(r+=1.2*o*(Math.abs(ie)>.04?Math.sign(ie):1)*Math.cos(se)),e>0&&(r-=1.8*e*ie),ie+=r*c,se+=ie*c,se>.95&&(se=.95,ie=Math.min(ie,0)*.4),se<-.75&&(se=-.75,ie=Math.max(ie,0)*.4)}(!Number.isFinite(se)||!Number.isFinite(ie))&&(se=0,ie=0),Ge.swingPivot&&(Ge.swingPivot.rotation.x=se)}{yield 3126;const t=o0.swing,o=o0.deck,e=o0.bench;yield 3127;const s=[e.x-e.lip.nx*.1,e.gy+1.14,e.z-e.lip.nz*.1];yield 3128,fi.push({id:"sunflowers-sunrise-swing",label:"荡秋千看日出",radius:2.2,position:[+t.x.toFixed(2),+(t.gy+.9).toFixed(2),+t.z.toFixed(2)],use(l){!C0&&!re&&ct();const u=Be(l),c=t.lip.nx,v=t.lip.nz,d=t.L-.8;let r=0;return rt=!0,se=0,ie=0,{hint:"崖边秋千 · W 用力荡向云海 · S 脚尖点地慢下来 · F 下来",update(a,p){const M=Oe(a);r+=M;const b=E(0,.7,r),g=Number(p&&p.forward),F=Number.isFinite(g)?Math.max(-1,Math.min(1,g)):0;ai(M,b>=1?Math.max(0,F):0,b>=1?Math.max(0,-F):0,0);const C=d*Math.sin(se),_=[t.x+c*C,t.top-d*Math.cos(se),t.z+v*C];return{eye:Ie(u,_,b),yaw:t.lip.look}},exit(){return rt=!1,{}}}}},{id:"sunflowers-deck-loungers",label:"躺椅上看云海",radius:2.9,position:[+o.x.toFixed(2),+(o.top+.8).toFixed(2),+o.z.toFixed(2)],use(l){const u=Be(l),c=o.lip;let v=0;u&&(v=(u[0]-o.x)*c.tx+(u[2]-o.z)*c.tz>0?1:0);let d=0,r=0,a=0,p=v,M=v,b=0;const g=(F,C)=>{const _=o.chairs[F],T=M0(.12,.42,C);return[_.x-c.nx*T,o.top+M0(1.06,.84,C),_.z-c.nz*T]};return{hint:"躺椅 · W 往后躺 · S 坐起来 · A/D 换一张躺椅 · F 起身",update(F,C){const _=Oe(F);d+=_;const T=Number(C&&C.forward),W=Number(C&&C.strafe);T>.4?a=1:T<-.4&&(a=0);const j=Number.isFinite(W)?W:0;j>.5&&b<=.5&&(p=1),j<-.5&&b>=-.5&&(p=0),b=j,r+=(a-r)*(1-Math.exp(-_*2.2)),M+=(p-M)*(1-Math.exp(-_*3)),Math.abs(p-M)<1e-4&&(M=p);const H=E(0,1,r),Y=g(0,H),N=g(1,H),f0=E(0,1,M),d0=Math.sin(Math.PI*f0)*.25,a0=[M0(Y[0],N[0],f0)-c.nx*d0,M0(Y[1],N[1],f0)+d0*.6+.004*Math.sin(d*1.3),M0(Y[2],N[2],f0)-c.nz*d0];return{eye:Ie(u,a0,E(0,.9,d)),yaw:c.look+M0(-.12,.12,f0)}},exit(){return{}}}}},{id:"sunflowers-bay-bench",label:"坐下看云湾",radius:2.1,position:[+e.x.toFixed(2),+(e.gy+.8).toFixed(2),+e.z.toFixed(2)],use(l){const u=Be(l);let c=0;return{hint:"坐在长椅上 · 隔着云湾看东边的花海 · F 起身",update(v){c+=Oe(v);const d=[s[0],s[1]+.006*Math.sin(c*1.5),s[2]];return{eye:Ie(u,d,E(0,.9,c)),yaw:e.lip.look}},exit(){return{}}}}},{id:"sunflowers-finger-post",label:"看路牌",radius:1.7,position:[+e.px.toFixed(2),+(e.pg+1.5).toFixed(2),+e.pz.toFixed(2)],use(){const l=["路牌被风吹得发白，三块木牌指着三个方向：日出秋千、看云台、山顶石堆。","最下面一块牌子背后有人用小刀刻了一行字：在这里等一次日出。","风从云湾那边吹上来，木牌轻轻磕着柱子，咔哒，咔哒。"];return l[li++%l.length]}})}yield 3218;const Dt=19,vs=Vt(Dt);yield 3219;const ci=1.65,ri=Zs(vs,Dt)+ci;yield 3221;const oo=[+(vs+tt[0]-ht[0]).toFixed(2),+(ri+(tt[1]-ht[1])*.6).toFixed(2),+(Dt+tt[2]-ht[2]).toFixed(2)];yield 3222;const no={spawn:[+vs.toFixed(2),+ri.toFixed(2),Dt],eyeHeight:ci,heightAt:Zs,spawnTarget:oo,speed:2.4,bounds:{type:"polygon",points:Js},edge:{style:"wind",width:8},blockers:O0,hazards:$s,interactables:fi};yield 3229;const Tt=[];yield 3230;function fo(){if(Ps(Tt),!(C0||re))try{ct()}catch(t){re=!0,console.warn("sunflowers: explore extension failed",t)}}yield 3236;function lo(t){if(Ps(Tt),t=!!t,t===St)return;if(t&&!C0&&!re)try{ct()}catch(e){re=!0,console.warn("sunflowers: explore extension failed",e)}St=t;for(const e of v0)e.alt&&(e.attr.array.set(t?e.alt:e.orig),e.attr.needsUpdate=!0);for(const e of[ae,ce,Zt])for(const s of e)s.alt&&(s.attr.array.set(t?s.alt:s.orig),s.attr.needsUpdate=!0);for(const e of ei)e.meshes.forEach((s,l)=>{s.boundingSphere&&(s.boundingSphere.radius=e.sphR0[l]+(t?e.liftR:0))});if(ke){const e=es.geometry.attributes.aC;e.array.set(t?ke:ti),e.needsUpdate=!0}if(C0){C0.group.visible=t,q.visible=!t,E0=0,j0=0,Qe=!1,C0.swingPivot.rotation.x=0,se=0,ie=0,rt=!1,Ge.swingPivot&&(Ge.swingPivot.rotation.x=0);for(const e of C0.cairnStones)e.visible=!1}Lt=0,ii=0,li=0,h.near.value=t?1:0,h.oakAo.value.w=t?.42:0,h.lm.value=t&&ft?ft:Xt,t&&C0&&hs.canR>0?(h.can1.value.set(Ce.x,Ce.y,Ce.z,hs.canR),h.canV.value.y=Ce.rv):(h.can1.value.set(0,0,0,0),h.canV.value.y=Qi);const o=at.material.uniforms;t?o.sfMoteFade.value.set(10,24):(o.sfMoteFade.value.set(16,36),o.sfMoteO.value.set(0,0),o.sfMoteDy.value=0);for(const e of[v0,ae,ce,At,ys,us])for(const s of e)s.lod=-2;Hs()}if(yield 3278,Us(1),yield 3279,Ys(0,0),yield 3281,y&&y.yieldFrame&&!C0&&!re){yield 3282,Se||(Se=ps()),yield 3283;try{yield 3283,yield*Se}catch(t){yield 3283,re=!0,yield 3283,console.warn("sunflowers: explore extension failed",t)}yield 3284,C0&&zn(Tt,C0.group)}return yield 3287,{group:x,view:{position:[...ht],target:[...tt],fov:52,exposure:.9,environment:.12,bloom:[.26,.55,.92],background:"#9b8f98",orbitScale:6},details:["高原上的一片野生向日葵花田，花丛自然成片，没有田垄；崖边之外是一望无际的云海","近处的花盘按黄金角螺旋排列着上千粒花籽，一圈刚开的小花托着花粉，花瓣逆光透亮，能看见细细的脉络","花茎和叶片带着绒毛与叶脉，清晨的露珠挂在花瓣和叶面上，凑近时会闪光","太阳从云海里升起，远处的山脊一层层没入蓝色的薄霭，雪峰被晨光染成淡淡的粉色","身后的小路通向长满青草的山顶，那里有石堆和一棵老橡树，崖边有一张旧长椅和歪斜的木栅栏","蜜蜂围着花盘打转，蝴蝶在花海上方翻飞，雨燕掠过崖边，光尘只在逆光里若隐若现","入场时镜头从山顶上空俯冲而下，晨光从崖边漫过花田，花盘依次抬头迎向太阳"],actions:Ui,explore:no,get entranceValue(){return ts},setEntrance:Us,setMotion(t){Es=!!t},setExploring:lo,prepareExplore:fo,interact(){js=ee},update:Ys,dispose:Zi}}export{An as createScene};
