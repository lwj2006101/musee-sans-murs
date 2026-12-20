import{G as De,a9 as W0,aA as Go,aB as Oo,aC as Ho,aa as vo,ab as Uo,B as Fo,y as He,m as tt,Y as pt,Z as e0,_ as Be,a2 as jo,w as Wo,ar as fe,b as k0,M as $o,a8 as Ze,K as re,at as so,F as m0,ak as Te,al as Je,am as Yo,a0 as ho,aD as Ko,aw as Qo,ax as Xo,a as Zo}from"./three-WDu9lCLB.js";import{s as Jo}from"./index-4nYvZeOU.js";const qt=Math.PI*2,Ao=[0,4.1,0],No=[0,11.82,-120],Po=50,Do=-.42,Ee=.082,Ce=.314,Co=[Math.sin(Ee)*Math.cos(Ce),Math.sin(Ce),-Math.cos(Ee)*Math.cos(Ce)],to=(()=>{const e=Math.hypot(-.2,-.98);return[-.2/e,-.98/e]})(),L0={x:2,z:6,sx:40,sz:32,h:2.13},Re=.2,M0=46,Bo=140,T0=23,ot={x:-25,z:-67,r0:4,r1:2.4,h:10.6,stageY:2.6,stageR:6.2,hubY:11.8,hubOff:3.2,R:7.2};ot.F=(()=>{const e=Math.hypot(.22,1);return[.22/e,1/e]})();ot.yaw=Math.atan2(ot.F[0],ot.F[1]);ot.hub=[ot.x+ot.F[0]*ot.hubOff,ot.hubY,ot.z+ot.F[1]*ot.hubOff];const Rt={x:-100,z:-205,s:1.25,yaw:Math.atan2(.42,1),rot0:.55},Eo={x:-3.2,z:-247,yaw:.06},i0={x:-3.4,z:3.2,yaw:-.18},Nt={a:[46,-2.6],b:[49.4,-10.6],w:1.1,y:.06},ta={x:51.3,z:-9.9,yaw:2.73},c0={x:-72,z:36,yaw:.36},h0={x:-50,z:47},w0={x:-11.6,z:-16.8,yaw:.9},A0={x:-12.6,z:-19.4,yaw:2.4},N0={x:14,z:24,yaw:Math.PI-.15},lo=[[-22,-2400],[-16,-900],[-15,-420],[-13,-300],[-9,-220],[-3,-170],[4,-125],[10,-90],[16,-58],[22,-37],[28,-20],[40,-8],[58,0],[90,6],[150,10],[300,16],[700,30],[2400,80],[2400,-300],[700,-240],[300,-200],[180,-178],[110,-168],[70,-178],[40,-196],[18,-222],[8,-260],[5,-320],[5,-440],[6,-900],[10,-2400]],de=[[-160,60],[-95,28],[-52,8],[-28,-8],[-16,-26],[-15,-45],[-17,-62],[-20,-100],[-22,-140],[-24,-260],[-26,-520],[-30,-2e3]],Ve=[[ot.x,ot.z,12],[i0.x+.4,i0.z-.6,3.4],[44,-1,6],[c0.x,c0.z,24],[h0.x,h0.z,7],[Rt.x,Rt.z,15],[N0.x,N0.z+2,6]],ea=[[44.5,-8.5],[34,-30],[20,-70],[8,-120],[0,-170],[-3,-240],[-6,-330],[-10,-600],[-14,-1e3]],_0=o=>Math.min(1,Math.max(0,o)),x0=(o,t,e)=>{const a=_0((e-o)/(t-o));return a*a*(3-2*a)},p0=(o,t,e)=>o+(t-o)*e,oa=o=>{const t=(+o).toFixed(4);return t.includes(".")?t:t+".0"};function To(o,t,e){let a=(o-e[0][0])**2+(t-e[0][1])**2,d=1;for(let l=0,h=e.length-1;l<e.length;h=l,l++){const p=e[l][0],y=e[l][1],x=e[h][0],n=e[h][1],s=x-p,i=n-y,f=o-p,c=t-y,b=_0((f*s+c*i)/(s*s+i*i)),z=f-s*b,D=c-i*b;a=Math.min(a,z*z+D*D);const A=t>=y,I=t<n,H=s*c>i*f;(A&&I&&H||!A&&!I&&!H)&&(d=-d)}return d*Math.sqrt(a)}const oe=(o,t)=>To(o,t,lo);function Vo(o,t,e){let a=1e9;for(let d=0;d<e.length-1;d++){const l=e[d][0],h=e[d][1],p=e[d+1][0]-l,y=e[d+1][1]-h,x=o-l,n=t-h,s=_0((x*p+n*y)/(p*p+y*y));a=Math.min(a,Math.hypot(x-p*s,n-y*s))}return a}const ue=(o,t)=>Vo(o,t,de);function qo(o,t){const e=(o-L0.x)/L0.sx,a=(t-L0.z)/L0.sz;return L0.h*Math.exp(-.5*(e*e+a*a))}function ve(o,t,e,a){let d=qo(o,t)+.18*Math.sin(o*.021+1.3)*Math.sin(t*.017+.4)+.1*Math.sin((o+t)*.043);return d=p0(-1.2,d,x0(-2.2,2.8,e)),d+=.1*(1-x0(1.3,2.8,a)),d}function _o(o,t){return ve(o,t,oe(o,t),ue(o,t))}function aa(o,t,e){let a=!1;for(let d=0,l=e.length-1;d<e.length;l=d++){const[h,p]=e[d],[y,x]=e[l];p>t!=x>t&&o<(y-h)*(t-p)/(x-p||1e-9)+h&&(a=!a)}return a}const eo=1.65,ge=[.6,-2.2],oo=[-6,-60],Io={type:"polygon",points:[[-330,-380],[330,-380],[330,240],[-330,240]]},na=1700,sa=Object.freeze(Object.defineProperty({__proto__:null,BARROW:w0,BOAT:Eo,BOUNDS:Io,CLEARINGS:Ve,EASEL:i0,EYE:eo,FARM:c0,FARMER:A0,FIELD_A:Re,FLOW_PTS:ea,HAY:h0,HORIZON_R:na,JETTY:Nt,MILL:ot,MILL2:Rt,PATH_PTS:de,PU:Bo,PUNT0:ta,PV:M0,SPAWN:ge,SPAWN_TARGET:oo,SUN_AZ:Ee,SUN_DIR:Co,SUN_EL:Ce,SW:L0,TAU:qt,V0:T0,VIEW_FOV:Po,VIEW_POS:Ao,VIEW_TARGET:No,WATER_PTS:lo,WATER_Y:Do,WILLOW_SEAT:N0,WIND:to,clamp01:_0,fx:oa,groundH:_o,groundHd:ve,mix:p0,pointInPoly:aa,sdLine:Vo,sdPath:ue,sdPoly:To,sdWater:oe,sstep:x0,swellH:qo},Symbol.toStringTag,{value:"Module"}));function la(o){return{uniforms:{uTime:{value:0},uEntrance:{value:1},uWind:{value:new o.Vector4(to[0],to[1],1,0)},uGust:{value:new o.Vector4(-1e4,0,0,0)},uSailAngle:{value:0},uExplore:{value:0}},events:{gust:-1e9,flow:-1e9,sunbreak:-1e9},state:{clock:0,dt:0,camera:null,exploring:!1,motion:!0}}}const po=`
uniform float uTime;
uniform float uEntrance;
uniform vec4 uWind;
uniform vec4 uGust;
uniform float uSailAngle;
uniform float uExplore;
float cmHash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float cmNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = cmHash12(i);
  float b = cmHash12(i + vec2(1.0, 0.0));
  float c = cmHash12(i + vec2(0.0, 1.0));
  float d = cmHash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float cmFbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    s += a * cmNoise(p);
    p = mat2(1.62, 1.18, -1.18, 1.62) * p + 17.3;
    a *= 0.5;
  }
  return s / 0.96875;
}
vec3 cmSafe(vec3 c) {
  c = clamp(c, vec3(0.0), vec3(8.0));
  if (!(c.r == c.r) || !(c.g == c.g) || !(c.b == c.b)) c = vec3(0.0);
  return c;
}
`,a0=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function te(o,t,{uniforms:e={},vertexShader:a,fragmentShader:d,light:l=!0,...h}){const p=l&&t.light?t.light:null;return new o.ShaderMaterial({uniforms:Object.assign({},t.shared.uniforms,p?p.uniforms:{},e),vertexShader:po+a,fragmentShader:po+(p?p.chunk:"")+d,...h})}function io(o,t=[]){const e=new Set,a=new Set,d=new Set;o.traverse(l=>{l.geometry&&!e.has(l.geometry)&&(e.add(l.geometry),l.geometry.dispose());const h=l.material?Array.isArray(l.material)?l.material:[l.material]:[];for(const p of h)if(!a.has(p)){a.add(p);for(const y of Object.values(p.uniforms||{})){const x=y&&y.value;x&&x.isTexture&&!d.has(x)&&!(x.userData&&x.userData.keep)&&(d.add(x),x.dispose())}p.dispose()}});for(const l of t)l&&typeof l.dispose=="function"&&l.dispose()}const ae=o=>Math.min(.1,Math.max(0,Number(o)||0)),Ue=29,ia=1500,ca=8e3,At={res:1024,W:80,H:44,range:700,ahead:110,gap:2,gapHeavy:3,stale:60},mo={dens:1/3e3,h:14},ra=[1*1.62,.84*1.62,.64*1.62],wo=[.15,.22,.4],xo=[.4,.4,.46],yo=[.34,.32,.32],je=.66,fa=[.21,.12,.075],da=1.9,co=o=>Math.min(1,Math.max(0,o)),ao=(o,t,e)=>{const a=co((e-o)/(t-o));return a*a*(3-2*a)},go=(o,t,e,a,d)=>ao(t,e,o)*(1-ao(a,d,o)),X0=o=>Number.isFinite(o)?o:0;function Le(o,t){const e=t*t,a=Math.max(1+e-2*t*o,1e-4);return(1-e)/(a*Math.sqrt(a))}function ua(o,t,e){const a=o[0]*e.L[0]+o[1]*e.L[1]+o[2]*e.L[2],d=Math.max(o[1],0);let l=1-d;l*=l,l*=l;const h=.01*Le(a,.7),p=.022*Le(a,.82)+.035*Le(a,.35),y=.014*Le(a,.72),x=.88+.24*d,n=co(t),s=l*l*.75,i=[0,0,0];for(let f=0;f<3;f++){const c=e.zen[f]*(1-l)+e.hor[f]*l+e.sunE[f]*h,b=e.veil[f]*x+e.sunE[f]*p,z=c*(1-n)+b*n;i[f]=z*(1-s)+(e.hor[f]+e.sunE[f]*y)*s}return i}function va(o,t){const e=o[0]*t.L[0]+o[1]*t.L[1]+o[2]*t.L[2];return ua(o,t.op*.9*(1-t.brk*.55*Math.exp(-(1-e)*22)),t)}function bo(o,t,e=12,a=24){const d=[0,0,0],l=Math.PI/2/e,h=2*Math.PI/a;for(let p=0;p<e;p++){const y=(p+.5)*l,x=Math.cos(y),n=Math.sin(y);for(let s=0;s<a;s++){const i=(s+.5)*h,f=[x*Math.sin(i),n,x*Math.cos(i)],c=f[0]*o[0]+f[1]*o[1]+f[2]*o[2];if(c<=0)continue;const b=va(f,t),z=c*x*l*h/Math.PI;d[0]+=b[0]*z,d[1]+=b[1]*z,d[2]+=b[2]*z}}return d}function ha(o){const t=o.fx,e=o.MILL,a=t(e.h),d=t(e.h+2.1);return`
uniform vec3 uLtSunDir;
uniform vec3 uLtSunE;
uniform vec3 uLtSunRad;
uniform vec3 uLtSkyE;
uniform vec3 uLtCsE;
uniform vec3 uLtGndE;
uniform vec3 uLtZenith;
uniform vec3 uLtHorizon;
uniform vec3 uLtVeilCol;
uniform vec4 uLtVeil;
uniform vec2 uLtVeilOff;
uniform vec4 uLtCloud;
uniform vec4 uLtHaze;
uniform vec4 uLtMist;
uniform vec3 uLtHazeTint;
uniform vec4 uLtSoft;
uniform sampler2D uLtShMap;
uniform mat4 uLtShMat;
uniform vec4 uLtShInfo;
uniform vec4 uLtShRes;
uniform vec4 uLtMillA;
uniform vec4 uLtMillB;
uniform vec3 uLtHub;
uniform vec2 uLtSailF;

const float LT_PI = 3.14159265;
const float LT_CLOUD_H = ${t(ia)};
const float LT_VEIL_H = ${t(ca)};

// direction towards the sun (unit)
vec3 ltSunDir() { return normalize(uLtSunDir); }
float ltSat(float x) { return clamp(x, 0.0, 1.0); }
// Henyey-Greenstein phase, scaled so that isotropic = 1
float ltHG(float mu, float g) {
  float g2 = g * g;
  float d = max(1.0 + g2 - 2.0 * g * mu, 1e-4);
  return (1.0 - g2) / (d * sqrt(d));
}

// ---- sky: clear Rayleigh gradient seen through a veil of given opacity, plus Mie aureoles and the low haze band
vec3 ltSkyLayer(vec3 d, float op) {
  vec3 L = ltSunDir();
  float mu = dot(d, L);
  float e = max(d.y, 0.0);
  float hz = 1.0 - e;
  hz *= hz;
  hz *= hz;
  vec3 clear = mix(uLtZenith, uLtHorizon, hz) + uLtSunE * (0.010 * ltHG(mu, 0.70));
  vec3 veil = uLtVeilCol * (0.88 + 0.24 * e) + uLtSunE * (0.022 * ltHG(mu, 0.82) + 0.035 * ltHG(mu, 0.35));
  vec3 c = mix(clear, veil, ltSat(op));
  vec3 band = uLtHorizon + uLtSunE * (0.014 * ltHG(mu, 0.72));
  return mix(c, band, hz * hz * 0.75);
}
// the sunbreak tears a hole into the veil around the sun
float ltVeilHole(float mu) { return 1.0 - uLtVeil.z * 0.55 * exp(-(1.0 - mu) * 22.0); }
// smooth sky without texture or sun disk (haze colour, ambient, glossy reflections)
vec3 ltSkyBase(vec3 dir) {
  vec3 d = dir / max(length(dir), 1e-5);
  vec3 dh = normalize(vec3(d.x, max(d.y, 0.0) + 1e-4, d.z));
  vec3 c = ltSkyLayer(dh, uLtVeil.x * 0.9 * ltVeilHole(dot(dh, ltSunDir())));
  if (d.y < 0.0) {
    vec3 g = uLtHorizon * 0.72 + uLtGndE * 0.5;
    c = mix(c, g, smoothstep(0.0, 0.25, -d.y));
  }
  return c;
}

// ---- low cumulus deck (shared by the sky and the cloud shadows on the ground)
float ltCumulus(vec2 p, int oct) {
  vec2 q = (p + uLtCloud.xy) * 0.00111;
  float n = 0.0;
  float a = 0.5;
  float s = 0.0;
  for (int i = 0; i < 5; i++) {
    if (i >= oct) break;
    n += a * cmNoise(q);
    s += a;
    q = mat2(1.6, 1.2, -1.2, 1.6) * q + 7.13;
    a *= 0.5;
  }
  n /= max(s, 1e-3);
  float t = 1.0 - uLtCloud.z;
  return smoothstep(t, t + 0.2, n);
}
float ltCloudShadow(vec3 wp) {
  vec3 L = ltSunDir();
  float t = (LT_CLOUD_H - wp.y) / max(L.y, 0.05);
  return 1.0 - uLtCloud.w * ltCumulus(wp.xz + L.xz * t, 3);
}

// ---- full sky (hq = 1 for the dome; 0 = cheaper texture for reflections)
vec3 ltSkyFull(vec3 dir, float hq) {
  vec3 d = dir / max(length(dir), 1e-5);
  if (d.y <= 0.0) return ltSkyBase(d);
  vec3 L = ltSunDir();
  float mu = dot(d, L);
  float e = d.y;
  // high veil: fibrous cirrostratus stretched along the wind
  vec2 W = uWind.xy / max(length(uWind.xy), 1e-4);
  vec2 pv = d.xz * (LT_VEIL_H / max(e, 0.035));
  vec2 q = vec2(dot(pv, W) * 0.00007, dot(pv, vec2(-W.y, W.x)) * 0.00028) + uLtVeilOff;
  float n;
  if (hq > 0.5) {
    vec2 w2 = vec2(cmNoise(q * 0.7 + 3.1), cmNoise(q * 0.7 + 8.7));
    n = cmFbm(q * 1.3 + w2 * 1.2);
  } else {
    n = cmNoise(q * 1.3) * 0.62 + cmNoise(q * 2.7 + 5.3) * 0.38;
  }
  float op = clamp(uLtVeil.x * (0.35 + 1.1 * n), 0.0, 0.97);
  op = mix(op, uLtVeil.x * 0.9, 1.0 - smoothstep(0.0, 0.22, e));
  op *= ltVeilHole(mu);
  vec3 c = ltSkyLayer(d, op);
  float a2 = max(2.0 * (1.0 - mu), 0.0);
  if (hq > 0.5) {
    // faint 22 degree ice halo of the cirrostratus (red inner edge)
    float ang = acos(clamp(mu, -1.0, 1.0));
    vec3 r = (vec3(ang) - vec3(0.380, 0.386, 0.393)) / vec3(0.008, 0.011, 0.016);
    c += uLtSunE * exp(-r * r) * (0.03 * op * (1.0 - 0.6 * uLtVeil.z));
  }
  // low cumulus fragments: dark cores and silver edges against the sun, lit sides away from it
  float occ = 0.0;
  float tc = (LT_CLOUD_H - cameraPosition.y) / max(e, 0.02);
  if (tc > 0.0) {
    vec2 pc = cameraPosition.xz + d.xz * tc;
    float dens = ltCumulus(pc, hq > 0.5 ? 5 : 3);
    float fade = exp(-tc / 16000.0) * smoothstep(0.015, 0.08, e);
    float ca = clamp(dens * 1.1, 0.0, 0.92) * fade;
    if (ca > 0.001) {
      vec3 body = (uLtSkyE * 0.9 + uLtGndE * 0.6 + uLtCsE * 0.8) * mix(1.0, 0.6, dens);
      body += uLtSunE * (0.22 * ltSat(0.35 - 0.65 * mu));
      vec3 silver = uLtSunE * (0.045 * ltHG(mu, 0.78) * (1.0 - 0.85 * dens));
      c = mix(c, body + silver, ca);
      occ = ca;
    }
  }
  // sun disk (r = 0.27 deg) and the veil-blurred core around it
  float disk = 1.0 - smoothstep(1.3e-5, 3.6e-5, a2);
  float core = exp(-a2 * 2500.0);
  float veilT = (1.0 - 0.6 * op) / max(1.0 - 0.54 * uLtVeil.x, 0.2);
  c += uLtSunRad * (disk * veilT + core * 0.22 * (0.6 + 0.4 * op)) * (1.0 - occ * 0.96);
  // crepuscular shafts while the veil is breaking
  if (hq > 0.5 && uLtVeil.z > 0.002) {
    vec3 bx = normalize(cross(L, vec3(0.0, 1.0, 0.0)));
    vec3 by = cross(bx, L);
    vec3 r3 = d - L * mu;
    vec2 rd = vec2(dot(r3, bx), dot(r3, by));
    rd /= max(length(rd), 1e-4);
    float ray = cmNoise(rd * 6.0 + vec2(uTime * 0.05, 1.7)) * 0.6 + cmNoise(rd * 13.0 - vec2(2.3, uTime * 0.04)) * 0.4;
    c += uLtSunE * (((ray - 0.45) * 0.5 + 0.12) * exp(-sqrt(a2) * 3.5) * uLtVeil.z * 0.35 * (1.0 - occ));
  }
  return max(c, vec3(0.0));
}
vec3 ltSky(vec3 dir) { return ltSkyFull(dir, 0.0); }

// ---- analytic shadows: mill tower + cap + gallery deck, and the turning sails
float ltTower(vec3 wp, vec3 L, vec2 m, float base, float s) {
  if (s <= 0.0) return 1.0;
  vec2 lh = L.xz;
  float lh2 = max(dot(lh, lh), 1e-4);
  float t = dot(m - wp.xz, lh) / lh2;
  if (t < 0.0) return 1.0;
  float d = length(wp.xz + lh * t - m) / s;
  // closest approach of the sun ray to the mill axis: beyond the gallery deck (+ widest penumbra) nothing can hit
  if (d > ${t(e.stageR+1.2)}) return 1.0;
  float pen = max(uLtSoft.y + t * uLtSoft.x, 0.02) / s;
  float y = (wp.y + t * L.y - base) / s;
  float rad = 0.0;
  if (y > -0.2 && y < ${a}) rad = mix(${t(e.r0)}, ${t(e.r1)}, ltSat(y / ${a}));
  else if (y >= ${a} && y < ${d}) rad = mix(2.6, 1.4, (y - ${a}) / 2.1);
  float v = rad > 0.0 ? smoothstep(rad - pen, rad + pen, d) : 1.0;
  float ts = (base + ${t(e.stageY)} * s - wp.y) / max(L.y, 0.05);
  if (ts > 0.0) {
    float dd = length(wp.xz + lh * ts - m) / s;
    float pen2 = max(uLtSoft.y + ts * uLtSoft.x, 0.02) / s;
    v = min(v, 0.12 + 0.88 * smoothstep(${t(e.stageR)} - pen2, ${t(e.stageR)} + pen2, dd));
  }
  return v;
}
float ltSails(vec3 wp, vec3 L) {
  vec3 F = vec3(uLtSailF.x, 0.0, uLtSailF.y);
  float den = dot(L, F);
  if (abs(den) < 1e-3) return 1.0;
  float t = dot(uLtHub - wp, F) / den;
  if (t < 0.0) return 1.0;
  vec3 X = wp + L * t - uLtHub;
  vec2 q = vec2(dot(X, vec3(F.z, 0.0, -F.x)), X.y);
  if (length(q) > ${t(e.R+1)}) return 1.0;
  float pen = max(uLtSoft.y + t * uLtSoft.x, 0.02);
  float latOp = mix(0.45, 0.85, ltSat(uLtMillA.w));
  float occ = 0.0;
  for (int k = 0; k < 4; k++) {
    float a = uSailAngle + float(k) * 1.5707963 + 1.5707963;
    vec2 dr = vec2(cos(a), sin(a));
    float al = dot(q, dr);
    float ac = dot(q, vec2(-dr.y, dr.x));
    float inR = smoothstep(-pen, pen, al) * (1.0 - smoothstep(${t(e.R)} - pen, ${t(e.R)} + pen, al));
    float stock = inR * (1.0 - smoothstep(0.15, 0.15 + 2.0 * pen, abs(ac)));
    float lat = inR * smoothstep(1.3, 1.3 + 2.0 * pen, al) * smoothstep(-2.1 - pen, -2.1 + pen, ac) * (1.0 - smoothstep(-0.2 - pen, -0.2 + pen, ac));
    occ = max(occ, max(stock * 0.95, lat * latOp));
  }
  return 1.0 - occ;
}

// ---- sun shadow map (orthographic depth texture, rendered by this module)
float ltPcf(vec2 uv, float z) {
  vec2 st = uv * uLtShRes.xy - 0.5;
  vec2 b = floor(st);
  vec2 f = st - b;
  vec2 t0 = (b + 0.5) * uLtShRes.zw;
  float s00 = step(z, textureLod(uLtShMap, t0, 0.0).r);
  float s10 = step(z, textureLod(uLtShMap, t0 + vec2(uLtShRes.z, 0.0), 0.0).r);
  float s01 = step(z, textureLod(uLtShMap, t0 + vec2(0.0, uLtShRes.w), 0.0).r);
  float s11 = step(z, textureLod(uLtShMap, t0 + uLtShRes.zw, 0.0).r);
  return mix(mix(s00, s10, f.x), mix(s01, s11, f.x), f.y);
}
float ltShadowMap(vec3 wp, vec3 n, float nl, float dist, out float inside) {
  inside = 0.0;
  if (uLtShInfo.x < 0.5) return 1.0;
  float tx = uLtShInfo.y;
  float sg = nl >= 0.0 ? 1.0 : -1.0;
  vec3 p = wp + n * (sg * tx * (0.5 + 1.5 * (1.0 - abs(nl)))) + ltSunDir() * (tx * 0.7);
  vec4 sc = uLtShMat * vec4(p, 1.0);
  vec3 s = sc.xyz / max(abs(sc.w), 1e-5) * 0.5 + 0.5;
  vec2 e2 = min(s.xy, 1.0 - s.xy);
  inside = smoothstep(0.0, 0.04, min(e2.x, e2.y)) * step(0.0, s.z) * step(s.z, 0.999);
  if (inside <= 0.0) return 1.0;
  float z = s.z - uLtShInfo.z;
  float v;
  if (dist < 70.0) {
    // 4 bilinear taps on a diagonal cross; the second pair only where the first pair disagrees (penumbra)
    vec2 o = uLtShRes.zw * 0.9;
    float a = ltPcf(s.xy - o, z);
    float b = ltPcf(s.xy + o, z);
    if (abs(a - b) < 1e-3 && (a < 1e-3 || a > 0.999)) v = a;
    else v = 0.25 * (a + b + ltPcf(s.xy + vec2(o.x, -o.y), z) + ltPcf(s.xy + vec2(-o.x, o.y), z));
  } else {
    v = ltPcf(s.xy, z);
  }
  return mix(1.0, v, inside);
}

// 1 = fully lit by the sun, 0 = fully shadowed (shadow map, mills, sails, cloud shadows)
float ltShadow(vec3 wp, vec3 N) {
  vec3 L = ltSunDir();
  float nlen = length(N);
  vec3 n = nlen > 1e-4 ? N / nlen : vec3(0.0, 1.0, 0.0);
  float nl = dot(n, L);
  float dist = length(wp - cameraPosition);
  float inside = 0.0;
  float vis = ltShadowMap(wp, n, nl, dist, inside);
  bool full = inside > 0.999;
  if (!(full && mod(uLtShInfo.w, 2.0) > 0.5)) vis = min(vis, min(ltTower(wp, L, uLtMillA.xy, uLtMillA.z, 1.0), ltSails(wp, L)));
  if (!(full && uLtShInfo.w > 1.5)) vis = min(vis, ltTower(wp, L, uLtMillB.xy, uLtMillB.z, uLtMillB.w));
  vis *= ltCloudShadow(wp);
  if (!(vis >= 0.0)) vis = 1.0;
  return ltSat(vis);
}

// physically based shading under the veiled April sun
// albedo linear, N world normal, ao 0..1, rough 0..1, spec 0..1 (1 = glossy dielectric, F0 0.04), trans 0..1 (thin petals / leaves)
vec3 ltSurface(vec3 albedo, vec3 N, vec3 wp, float ao, float rough, float spec, float trans) {
  vec3 L = ltSunDir();
  vec3 alb = clamp(albedo, 0.0, 1.0);
  float occl = ltSat(ao);
  float rg = clamp(rough, 0.04, 1.0);
  float sp = ltSat(spec);
  float tr = ltSat(trans);
  vec3 V = cameraPosition - wp;
  float vd = length(V);
  V = vd > 1e-4 ? V / vd : vec3(0.0, 1.0, 0.0);
  float nlen = length(N);
  vec3 n = nlen > 1e-4 ? N / nlen : vec3(0.0, 1.0, 0.0);
  if (tr > 0.001 && dot(n, V) < 0.0) n = -n;
  float nl = dot(n, L);
  // shadow only where the sun can contribute (lit side or thin translucent sheets); elsewhere sunE * max(nl, 0) = 0 anyway
  float sh = (nl > 0.0 || tr > 0.001) ? ltShadow(wp, n) : 1.0;
  vec3 sunE = uLtSunE * sh;
  // behind the veil the sun is a wide bright patch: a cast shadow also hides about half of that circumsolar glow
  float shCs = 0.45 + 0.55 * sh;
  // multi-bounce ambient occlusion (Jimenez 2016): dense foliage keeps its coloured interreflection
  vec3 ka = 2.0404 * alb - 0.3324;
  vec3 kb = -4.7951 * alb + 0.6417;
  vec3 kc = 2.7552 * alb + 0.6903;
  vec3 aoM = max(vec3(occl), ((occl * ka + kb) * occl + kc) * occl);
  // sky dome + bright veil around the sun + bounce from the bulb fields
  float up = n.y * 0.5 + 0.5;
  float cs = ltSat(nl * 0.5 + 0.5);
  vec3 amb = uLtSkyE * up + uLtGndE * (1.0 - up) + uLtCsE * (cs * cs * shCs);
  vec3 col = alb * amb * aoM + alb * sunE * max(nl, 0.0);
  if (sp > 0.0) {
    float nv = max(dot(n, V), 1e-3);
    vec3 hv = L + V;
    vec3 Hh = hv / max(length(hv), 1e-4);
    float nh = ltSat(dot(n, Hh));
    float vh = ltSat(dot(V, Hh));
    float al = rg * rg;
    float a2 = al * al;
    float dd = nh * nh * (a2 - 1.0) + 1.0;
    float D = a2 / (LT_PI * dd * dd + 1e-6);
    float k = (rg + 1.0) * (rg + 1.0) * 0.125;
    float nlc = max(nl, 0.0);
    float G = nlc / (nlc * (1.0 - k) + k) * nv / (nv * (1.0 - k) + k);
    float fv = 1.0 - vh;
    float f5 = fv * fv;
    f5 = f5 * f5 * fv;
    float F = 0.04 + 0.96 * f5;
    col += sunE * (min(D * G * F / (4.0 * nv), 3.0) * sp);
    vec3 R = reflect(-V, n);
    float fe = 1.0 - nv;
    float fe5 = fe * fe;
    fe5 = fe5 * fe5 * fe;
    float Fe = 0.04 + (max(1.0 - rg, 0.04) - 0.04) * fe5;
    vec3 envR = mix(uLtGndE * 0.8, ltSkyBase(R), ltSat(R.y * 4.0 + 1.0));
    col += envR * (Fe * sp * occl * (1.0 - 0.5 * rg));
  }
  if (tr > 0.0) {
    // light through petals and leaves: saturated transmittance, forward-scattering lobe towards the sun
    vec3 tc = min(alb * sqrt(alb) * 1.6, vec3(0.9));
    float fw = ltSat(dot(-V, L));
    fw *= fw;
    fw *= fw;
    float bk = ltSat(-nl);
    float fc = ltSat(dot(-V, L) * 0.5 + 0.5);
    col += tc * (sunE * (0.3 * bk + 1.05 * fw) + uLtSkyE * (0.22 * occl) + uLtCsE * (0.3 * fc * fc * shCs * occl)) * tr;
  }
  return col;
}

// aerial perspective: height-dependent haze, slightly stronger blue extinction (far fields drift to lilac),
// in-scatter = the sky just above the horizon in that direction, and a soft close before the horizon radius
vec3 ltAerial(vec3 col, vec3 wp) {
  vec3 v = wp - cameraPosition;
  float d = length(v);
  if (!(d > 0.01)) return col;
  vec3 dir = v / d;
  float Hs = max(uLtHaze.y, 1.0);
  float dy = v.y;
  float k = abs(dy) > 0.5 ? (1.0 - exp(-dy / Hs)) * Hs / dy : 1.0 - 0.5 * dy / Hs;
  float od = uLtHaze.x * d * exp(-max(cameraPosition.y, 0.0) / Hs) * max(k, 0.0) * uLtHaze.w;
  // thin ground mist (exponential in height above uLtMist.z): low fields sink into it, tree tops and mills stand out
  float Hm = max(uLtMist.y, 1.0);
  float ya = max(cameraPosition.y - uLtMist.z, 0.0);
  float yb = max(wp.y - uLtMist.z, 0.0);
  float ea = exp(-ya / Hm);
  float eb = exp(-yb / Hm);
  float dyc = yb - ya;
  float mm = abs(dyc) > 0.05 ? (ea - eb) * Hm / dyc : 0.5 * (ea + eb);
  od += uLtMist.x * d * max(mm, 0.0) * uLtHaze.w;
  od += 3.0 * smoothstep(0.62, 1.0, d / max(uLtHaze.z, 1.0));
  vec3 T = exp(-od * vec3(0.86, 1.0, 1.16));
  vec3 hd = normalize(vec3(dir.x, clamp(dir.y, 0.0, 0.2) * 0.5 + 0.025, dir.z));
  return col * T + ltSkyBase(hd) * uLtHazeTint * (1.0 - T);
}

// last call before output: NaN / Inf guard, hue-preserving soft shoulder above 1.2 (no white clipping), clamp
vec3 ltFinish(vec3 col) {
  vec3 c = col;
  if (!(abs(c.r) < 1e4) || !(abs(c.g) < 1e4) || !(abs(c.b) < 1e4)) c = vec3(0.0);
  c = max(c, vec3(0.0));
  float m = max(c.r, max(c.g, c.b));
  if (m > 1.2) {
    float k = 1.2 + (m - 1.2) / (1.0 + (m - 1.2) * 0.8);
    c *= k / m;
  }
  return cmSafe(c);
}
`}async function pa(o){const{THREE:t,layout:e,shared:a}=o,d=a.uniforms,l=e.MILL,h=e.MILL2,p=new t.Vector3(...e.SUN_DIR).normalize(),y=new t.Vector3(p.x,0,p.z).normalize(),x=j=>new t.Vector3(j[0],j[1],j[2]),n=X0(e.groundH(l.x,l.z)),s=X0(e.groundH(h.x,h.z)),i={L:[p.x,p.y,p.z],zen:wo,hor:xo,veil:yo,op:je,brk:0,sunE:[0,0,0]},f=new t.WebGLRenderTarget(At.res,At.res,{depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1,minFilter:t.NearestFilter,magFilter:t.NearestFilter,type:t.UnsignedByteType}),c=new t.DepthTexture(At.res,At.res);c.type=t.UnsignedIntType,c.format=t.DepthFormat,c.minFilter=t.NearestFilter,c.magFilter=t.NearestFilter,c.generateMipmaps=!1,c.userData.keep=!0,f.depthTexture=c;const b=new t.MeshDepthMaterial({side:t.DoubleSide});b.colorWrite=!1;const z={uLtSunDir:{value:p},uLtSunE:{value:new t.Vector3},uLtSunRad:{value:new t.Vector3},uLtSkyE:{value:new t.Vector3},uLtCsE:{value:new t.Vector3},uLtGndE:{value:new t.Vector3},uLtZenith:{value:x(wo)},uLtHorizon:{value:x(xo)},uLtVeilCol:{value:x(yo)},uLtVeil:{value:new t.Vector4(je,0,0,1)},uLtVeilOff:{value:new t.Vector2(.37,.81)},uLtCloud:{value:new t.Vector4(0,0,.34,.78)},uLtHaze:{value:new t.Vector4(1/1e3,380,e.HORIZON_R,1)},uLtMist:{value:new t.Vector4(mo.dens,mo.h,X0(e.WATER_Y),0)},uLtHazeTint:{value:new t.Vector3(.97,.95,1.02)},uLtSoft:{value:new t.Vector4(.011,.06,0,0)},uLtShMap:{value:c},uLtShMat:{value:new t.Matrix4},uLtShInfo:{value:new t.Vector4(0,2*At.W/At.res,.06/(At.range-.5),0)},uLtShRes:{value:new t.Vector4(At.res,At.res,1/At.res,1/At.res)},uLtMillA:{value:new t.Vector4(l.x,l.z,n,1)},uLtMillB:{value:new t.Vector4(h.x,h.z,s,h.s)},uLtHub:{value:new t.Vector3(l.hub[0],l.hub[1]+n,l.hub[2])},uLtSailF:{value:new t.Vector2(l.F[0],l.F[1])}},D=ha(e);let A=1,I=-1,H=-1;function O(j,bt){if(!bt&&Math.abs(j-I)<.004&&A===H)return;I=j,H=A;const ht=Math.min(.95,je*(1+.25*(1-A))),dt=(1-.62*(ht*.9*(1-.55*j)))*(.55+.45*A);i.op=ht,i.brk=j,i.sunE=ra.map(Zt=>Zt*dt),z.uLtSunE.value.set(...i.sunE),z.uLtSunRad.value.set(...i.sunE.map(Zt=>Zt*da)),z.uLtVeil.value.set(ht,0,j,A);const st=bo([0,1,0],i),Pt=bo([-y.x,0,-y.z],i),Ot=((1+p.y)/2)**2,u0=.34+.08*j,R=Pt.map(Zt=>2*Zt),Xt=st.map((Zt,v0)=>Math.max(0,(Zt-R[v0])/Ot)),R0=1-.78*.12;z.uLtSkyE.value.set(...R),z.uLtCsE.value.set(...Xt),z.uLtGndE.value.set(...fa.map((Zt,v0)=>Zt*(i.sunE[v0]*p.y*R0+st[v0]))),z.uLtCloud.value.z=u0,z.uLtSoft.value.x=.011*(1-.45*j),z.uLtHaze.value.w=1+.35*(1-A)}O(0,!0);const X=new t.Group;X.name="tulip-light";const Z=te(t,o,{light:!1,uniforms:z,vertexShader:`
varying vec3 vLtDir;
void main() {
  vLtDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  p.z = p.w * 0.999999;
  gl_Position = p;
}`,fragmentShader:D+`
varying vec3 vLtDir;
void main() {
  gl_FragColor = vec4(ltFinish(ltSkyFull(vLtDir, 1.0)), 1.0);
`+a0+"}",side:t.BackSide,depthWrite:!1,depthTest:!1}),rt=new t.Mesh(new t.SphereGeometry(e.HORIZON_R,64,32),Z);rt.name="tulip-sky",rt.frustumCulled=!1,rt.renderOrder=-1e5,rt.userData.noReflect=!1,X.add(rt);const P=new t.OrthographicCamera(-80,At.W,At.H,-44,.5,At.range);P.layers.set(Ue);const k=p.clone().negate(),B=new t.Vector3().crossVectors(k,new t.Vector3(0,1,0)).normalize(),J=new t.Vector3().crossVectors(B,k).normalize();P.up.copy(J);const W=x(e.VIEW_POS),L=new t.Vector3(e.VIEW_TARGET[0]-e.VIEW_POS[0],e.VIEW_TARGET[1]-e.VIEW_POS[1],e.VIEW_TARGET[2]-e.VIEW_POS[2]).normalize(),S=new t.Vector3,N=new t.Vector3,U=new t.Sphere,Y=z.uLtHub.value.clone(),E=new t.Vector3(h.x,s+8*h.s,h.z);let lt=[],ft=0,Dt=0,Bt=!1,_t=0,n0=-1,Tt=-1e9,Vt=-1e9,V=NaN,Gt=!1,ut=!1,r0=!1,Qt=!1;const $0=2*At.W/At.res,Et=2*At.H/At.res;function I0(){let j=L.x,bt=L.z;const ht=Math.hypot(j,bt);ht<1e-4?(j=0,bt=-1):(j/=ht,bt/=ht);const mt=W.x*B.x+W.z*B.z,dt=W.x*J.x+W.z*J.z,st=W.x+j*At.ahead,Pt=W.z+bt*At.ahead,Ot=Math.max(-.55*At.W,Math.min(.55*At.W,st*B.x+Pt*B.z-mt)),u0=Math.max(-.7*At.H,Math.min(.7*At.H,st*J.x+Pt*J.z-dt));return[Math.round((mt+Ot)/$0)*$0,Math.round((dt+u0)/Et)*Et]}function P0(j,bt){const ht=-(B.y*j+J.y*bt)/k.y;N.copy(B).multiplyScalar(j).addScaledVector(J,bt).addScaledVector(k,ht),P.position.copy(N).addScaledVector(k,-350),S.copy(P.position).add(k),P.lookAt(S),P.updateProjectionMatrix(),P.updateMatrixWorld(!0)}function g0(){const j=[];let bt=0,ht=0,mt=!1;o.root.traverse(dt=>{if(!dt.isMesh||!dt.userData||!dt.userData.ltCaster)return;dt.layers.enable(Ue),j.push(dt),dt.userData.ltDepthMaterial&&(mt=!0);const st=dt.geometry;if(!st||!st.attributes||!st.attributes.position)return;const Pt=st.index?st.index.count:st.attributes.position.count;bt+=Pt/3*(dt.isInstancedMesh?dt.count:1);try{dt.updateWorldMatrix(!0,!1),dt.isInstancedMesh?(dt.boundingSphere||dt.computeBoundingSphere(),U.copy(dt.boundingSphere)):(st.boundingSphere||st.computeBoundingSphere(),U.copy(st.boundingSphere)),U.applyMatrix4(dt.matrixWorld),Number.isFinite(U.radius)&&U.radius<30&&(U.center.distanceTo(Y)<U.radius+l.R+1&&(ht|=1),U.center.distanceTo(E)<U.radius+8*h.s&&(ht|=2))}catch{}}),lt=j,ft=bt,Dt=ht,Bt=mt}function S0(j,bt){let ht=X0(d.uSailAngle.value)*1.31+j*7.1+bt*3.3+lt.length*.013;for(let mt=0;mt<lt.length;mt++){const dt=lt[mt],st=dt.matrixWorld.elements;ht+=(st[12]*.37+st[13]*.71+st[14]*.13+st[0]*1.1+st[2]*1.7+st[5]*.3+st[9]*2.3+st[10]*.9)*(1+mt*.001),dt.isInstancedMesh&&(ht+=dt.instanceMatrix.version*.011+dt.count*.007),dt.visible&&(ht+=.5+mt*3e-4)}return Bt&&(ht+=X0(d.uTime.value)*1.7),ht}function f0(j){if(Qt||ut||r0||!j||typeof j.setRenderTarget!="function"||n0===_t)return;if(n0=_t,_t-Tt>=90&&(g0(),Tt=_t),!lt.length){z.uLtShInfo.value.x=0,z.uLtShInfo.value.w=0,Gt=!1;return}const[bt,ht]=I0(),mt=S0(bt,ht),dt=_t-Vt>=At.stale;if(Gt&&mt===V&&!dt||Gt&&!dt&&_t-Vt<(ft>4e5?At.gapHeavy:At.gap))return;ut=!0;const st=j.getRenderTarget(),Pt=j.getActiveCubeFace(),Ot=j.getActiveMipmapLevel(),u0=j.autoClear,R=j.autoClearColor,Xt=j.autoClearDepth,R0=j.autoClearStencil,Zt=j.xr?j.xr.enabled:!1,v0=[];try{P0(bt,ht);for(const t0 of lt)v0.push(t0,t0.material),t0.material=t0.userData.ltDepthMaterial||b;j.xr&&(j.xr.enabled=!1),j.autoClear=!0,j.autoClearColor=!0,j.autoClearDepth=!0,j.autoClearStencil=!1,j.setRenderTarget(f),j.render(o.root,P),z.uLtShMat.value.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),z.uLtShInfo.value.x=1,z.uLtShInfo.value.w=Dt,Gt=!0,V=mt,Vt=_t}catch(t0){r0=!0,z.uLtShInfo.value.x=0,z.uLtShInfo.value.w=0,console.warn("[tulip-light] sun shadow map disabled, analytic shadows only:",t0)}finally{for(let t0=0;t0<v0.length;t0+=2)v0[t0].material=v0[t0+1];j.setRenderTarget(st,Pt,Ot),j.autoClear=u0,j.autoClearColor=R,j.autoClearDepth=Xt,j.autoClearStencil=R0,j.xr&&(j.xr.enabled=Zt),ut=!1}}const b0=new t.BufferGeometry;b0.setAttribute("position",new t.Float32BufferAttribute(new Float32Array(9),3));const D0=new t.MeshBasicMaterial({colorWrite:!1,depthWrite:!1,depthTest:!1}),s0=new t.Mesh(b0,D0);s0.name="tulip-light-shadow-hook",s0.frustumCulled=!1,s0.renderOrder=-1e6,s0.userData.noReflect=!0,s0.onBeforeRender=j=>{f0(j)},X.add(s0);const z0=[{id:"tulip-sunbreak",label:"让阳光破开云纱",position:[0,1,2].map(j=>+(e.VIEW_POS[j]+e.SUN_DIR[j]*140).toFixed(2)),focus:()=>[6,18,-150],run(){return a.events.sunbreak=a.state.clock,"太阳前的云纱被风撕开一道口子，光一束束落下来，花瓣一下子透亮了；云影飞快地掠过花田和湖面，过一会儿云纱又轻轻合上。"}}],l0=new t.Vector2(0,0),Lt=z.uLtVeilOff.value;function d0(j,bt,ht){if(Qt)return;_t++;const mt=ae(bt);ht||(ht=a.state&&a.state.camera),ht&&ht.matrixWorld&&(S.setFromMatrixPosition(ht.matrixWorld),Number.isFinite(S.x+S.y+S.z)&&W.copy(S),typeof ht.getWorldDirection=="function"&&(ht.getWorldDirection(S),Number.isFinite(S.x+S.y+S.z)&&S.lengthSq()>1e-8&&L.copy(S))),rt.position.copy(W);const dt=X0(a.state.clock)-X0(a.events.sunbreak),st=go(dt,0,4,11,16),Pt=go(dt,0,2,12,16),Ot=d.uWind.value,u0=Math.hypot(Ot.x,Ot.y)||1,R=Number.isFinite(Ot.z)?Math.max(0,Ot.z):1,Xt=(5.5+22*Pt)*(.6+.4*R);l0.x-=Ot.x/u0*Xt*mt,l0.y-=Ot.y/u0*Xt*mt,(Math.abs(l0.x)>9e5||Math.abs(l0.y)>9e5)&&l0.set(0,0),z.uLtCloud.value.x=l0.x,z.uLtCloud.value.y=l0.y,Lt.x-=.004*(1+3*Pt)*mt,Math.abs(Lt.x)>1e4&&(Lt.x=0),O(st,!1)}return{group:X,uniforms:z,chunk:D,sunDir:p,view:{exposure:.82,environment:0,bloom:[.08,.4,1.15],background:"#a7a9b3"},actions:z0,details:["太阳藏在画面正前上方的卷层云纱后面，整片平原逆光：花瓣和叶子透着光，风车成了深色剪影","风车塔身和转动的风翼把影子投向画家这边，一下一下扫过花田；低空碎积云的影子顺着风掠过平原","远处的田野一层层没入微紫的空气，一直融进天际"],interactables:[],update:d0,setEntrance(j){j=co(Number.isFinite(j)?j:1),A=ao(0,1,j),O(Math.max(0,I),!0)},setExploring(j){V=NaN,Tt=-1e9},prepareExplore(){Tt=-1e9},dispose(){if(!Qt){Qt=!0,s0.onBeforeRender=()=>{};for(const j of lt)try{j.layers.disable(Ue)}catch{}lt=[],io(X,[b,f,c])}}}}const V0=Math.cos(Re),q0=Math.sin(Re),ma=(o,t)=>o*V0+t*q0,be=(o,t)=>-o*q0+t*V0,wa=(o,t)=>[o*V0-t*q0,o*q0+t*V0],qe=[0,-40],xa=ma(qe[0],qe[1]),ee=be(qe[0],qe[1]),o0={depth:.62,inner:.3,outer:1,vfade0:150,vfade1:180},Ht={A0:{N:[40,25],sp:[.13,1.25/6],R:2.55,fade:.55,ahead:[6.6,1.9]},A:{N:[128,80],sp:[.13,1.25/6],R:8,fade:2.2,ahead:[7.5,5]},B:{N:[264,264],sp:[.26,.26],R:33,fade:9,ahead:[30,24]},G:{N:[128,128],sp:[.14,.14],R:8.6,fade:2.6,ahead:[6.5,5]}},gt={n:640,x0:-420,z0:-480,w:840,d:840};function ya(o,t){let e=1e9;for(let a=0;a<Ve.length;a++){const d=Ve[a];e=Math.min(e,Math.hypot(o-d[0],t-d[1])-d[2])}return e}function ga(o,t){const e=be(o,t)+T0,a=e-Math.floor(e/M0)*M0;return Math.min(a,M0-a)}function ba(o,t,e){return x0(2.5,4.5,t)*x0(3,5,o)*x0(1,3,e)}function no(o,t,e,a,d){const l=ga(o,t);if(l>=o0.outer)return 0;const h=1-x0(o0.vfade0,o0.vfade1,Math.abs(be(o,t)-ee));return h<=0?0:o0.depth*(1-x0(o0.inner,o0.outer,l))*ba(e,a,d)*h}function za(o,t){const e=oe(o,t),a=ue(o,t),d=ya(o,t);return ve(o,t,e,a)-no(o,t,e,a,d)}const ro=Math.sqrt,C0=Float64Array.from(lo.flat()),xe=Float64Array.from(de.flat()),Se=Float64Array.from(Ve.flat());function Fe(o,t){const e=C0.length>>1;let a=(o-C0[0])*(o-C0[0])+(t-C0[1])*(t-C0[1]),d=1;for(let l=0,h=e-1;l<e;h=l,l++){const p=C0[2*l],y=C0[2*l+1],x=C0[2*h],n=C0[2*h+1],s=x-p,i=n-y,f=o-p,c=t-y;let b=(f*s+c*i)/(s*s+i*i);b=b<0?0:b>1?1:b;const z=f-s*b,D=c-i*b,A=z*z+D*D;A<a&&(a=A);const I=t>=y,H=t<n,O=s*c>i*f;(I&&H&&O||!I&&!H&&!O)&&(d=-d)}return d*ro(a)}function We(o,t){let e=1e18;for(let a=0;a<(xe.length>>1)-1;a++){const d=xe[2*a],l=xe[2*a+1],h=xe[2*a+2]-d,p=xe[2*a+3]-l,y=o-d,x=t-l;let n=(y*h+x*p)/(h*h+p*p);n=n<0?0:n>1?1:n;const s=y-h*n,i=x-p*n,f=s*s+i*i;f<e&&(e=f)}return ro(e)}function Ae(o,t){let e=1e9;for(let a=0;a<Se.length;a+=3){const d=o-Se[a],l=t-Se[a+1],h=ro(d*d+l*l)-Se[a+2];h<e&&(e=h)}return e}const Yt={w:8,p:16,c:8},$e=o=>o>Yt.w?Yt.w:o<-8?-8:o,Ye=o=>o>Yt.p?Yt.p:o,Ke=o=>o>Yt.c?Yt.c:o<-8?-8:o,Mt=(()=>{const o=Nt.a[0],t=Nt.a[1],e=Nt.b[0]-o,a=Nt.b[1]-t,d=Math.hypot(e,a);return{ax:o,az:t,ux:e/d,uz:a/d,L:d,yaw:Math.atan2(e,a)}})();function Ro(o,t,e=0){const a=(o-Mt.ax)*Mt.ux+(t-Mt.az)*Mt.uz,d=-(o-Mt.ax)*Mt.uz+(t-Mt.az)*Mt.ux;return a>-1.2-e&&a<Mt.L+e&&Math.abs(d)<Nt.w+e}function Ft(o,t){const e=Number(o),a=Number(t);if(!Number.isFinite(e)||!Number.isFinite(a))return 0;let d=za(e,a);return Number.isFinite(d)||(d=0),Ro(e,a)&&(d=Math.max(d,Nt.y)),d}const Ne=o=>new k0(o[0],o[1],o[2]),nt=o=>new Zo(o),_=(o,t,e,a=0,d=1,l=1,h=1,p=0,y=0)=>new Te().compose(new k0(o,t,e),new Je().setFromEuler(new Yo(p,a,y,"YXZ")),new k0(d,l,h)),g={wood:0,cloth:1,brick:2,paint:3,straw:4,glass:5,thatch:6,skin:7,iron:8,tile:10,bark:11};class _e{constructor(t=null){this.pos=[],this.nor=[],this.col=[],this.kind=[],this.idx=[],this.n=0,this.gfn=t}add(t,e,a,d=0,l=0,h=null,p=null){const y=t.attributes.position,x=t.attributes.normal,n=new Ko().getNormalMatrix(e),s=new k0,i=l&&h?1-l+2*l*h():1,f=p!==null?p:this.gfn?this.gfn(e.elements[12],e.elements[14]):-100;for(let c=0;c<y.count;c++)s.fromBufferAttribute(y,c).applyMatrix4(e),this.pos.push(s.x,s.y,s.z),s.fromBufferAttribute(x,c).applyMatrix3(n),s.lengthSq()>1e-12||s.set(0,1,0),s.normalize(),this.nor.push(s.x,s.y,s.z),this.col.push(a.r*i,a.g*i,a.b*i),this.kind.push(d,f);if(t.index)for(let c=0;c<t.index.count;c++)this.idx.push(t.index.getX(c)+this.n);else for(let c=0;c<y.count;c++)this.idx.push(c+this.n);return this.n+=y.count,t.dispose(),this}box(t,e,a,d,l,h,p,y){return this.add(new tt(t,e,a),d,l,h,p,y)}beam(t,e,a,d,l=0,h=null,p=a){const y=Ne(t),x=Ne(e),n=x.clone().sub(y),s=n.length();if(!(s>1e-5))return this;const i=new Je().setFromUnitVectors(new k0(0,1,0),n.normalize()),f=new Te().compose(y.clone().add(x).multiplyScalar(.5),i,new k0(1,1,1));return h&&f.premultiply(h),this.add(new tt(a,s,p),f,d,l)}cyl(t,e,a,d,l,h=0,p=null,y=6){const x=Ne(t),n=Ne(e),s=n.clone().sub(x),i=s.length();if(!(i>1e-5))return this;const f=new Je().setFromUnitVectors(new k0(0,1,0),s.normalize()),c=new Te().compose(x.clone().add(n).multiplyScalar(.5),f,new k0(1,1,1));return p&&c.premultiply(p),this.add(new pt(d,a,i,y,1),c,l,h)}get tris(){return this.idx.length/3}geometry(){const t=new Fo;return t.setAttribute("position",new m0(this.pos,3)),t.setAttribute("normal",new m0(this.nor,3)),t.setAttribute("aCol",new m0(this.col,3)),t.setAttribute("aK",new m0(this.kind,2)),t.setIndex(this.n>65535?new Qo(this.idx,1):new Xo(this.idx,1)),t.computeBoundingSphere(),this.pos=this.nor=this.col=this.kind=this.idx=null,t}}const w={thatch:nt("#2b2824"),thatch2:nt("#35312b"),moss:nt("#3b4127"),brick:nt("#6a2f22"),brickDark:nt("#4a231b"),wood:nt("#4a3c30"),woodDark:nt("#2b231e"),woodPale:nt("#7d705f"),sailcloth:nt("#6e5a48"),white:nt("#cfcabd"),green:nt("#27463a"),tile:nt("#94452a"),tar:nt("#1c1917"),hay:nt("#9b8550"),straw:nt("#a89060"),dress:nt("#1f2636"),dress2:nt("#3a2a2a"),apron:nt("#bdb6a6"),apronBlue:nt("#5a6a80"),skin:nt("#b08470"),coat:nt("#2e2c30"),coat2:nt("#3a3f48"),trousers:nt("#3b3a40"),clog:nt("#b59b6e"),cap:nt("#d8d4ca"),glass:nt("#26313a"),iron:nt("#262626"),canvasBack:nt("#a59a82"),bark:nt("#3a332b"),barkPale:nt("#5e5548"),sand:nt("#8b7b5c"),rope:nt("#8a7a5a"),sack:nt("#9a8a68")},Ut=o=>{const t=(+o).toFixed(6);return t.includes(".")?t:t+".0"},Ie=["#c0281e","#a51c2c","#d2707c","#d8561c","#dcae1e","#dcd4c0","#6a2a6a","#d88a96","#b4201a"],B0=Ie.map(o=>{const t=nt(o);return"vec3("+Ut(t.r)+", "+Ut(t.g)+", "+Ut(t.b)+")"}),Qe=Ut(Do),y0=`
uniform sampler2D uLdField;
uniform vec4 uLdFieldBox;
uniform vec4 uLdRingA;
uniform vec4 uLdRingB;
uniform vec4 uLdRingG;
uniform vec4 uLdWalk;
uniform vec4 uLdMill;
#define LD_FC ${Ut(V0)}
#define LD_FS ${Ut(q0)}
#define LD_PV ${Ut(M0)}
#define LD_PU ${Ut(Bo)}
#define LD_V0 ${Ut(T0)}
#define LD_GV ${Ut(ee)}
float ldH(vec2 p) { return cmHash12(p); }
vec2 ldToF(vec2 p) { return vec2(dot(p, vec2(LD_FC, LD_FS)), dot(p, vec2(-LD_FS, LD_FC))); }
vec2 ldFromF(vec2 f) { return vec2(f.x * LD_FC - f.y * LD_FS, f.x * LD_FS + f.y * LD_FC); }
vec3 ldSD(vec2 p) {
  vec2 uv = (p - uLdFieldBox.xy) * uLdFieldBox.zw;
  vec4 t = texture2D(uLdField, uv);
  return vec3((t.r - 0.5) * 16.0, t.g * 16.0, (t.b - 0.5) * 16.0);
}
float ldGroundHd(vec2 p, float dw, float dp) {
  vec2 q = (p - vec2(${Ut(L0.x)}, ${Ut(L0.z)})) / vec2(${Ut(L0.sx)}, ${Ut(L0.sz)});
  float h = ${Ut(L0.h)} * exp(-0.5 * dot(q, q));
  h += 0.18 * sin(p.x * 0.021 + 1.3) * sin(p.y * 0.017 + 0.4) + 0.1 * sin((p.x + p.y) * 0.043);
  h = mix(-1.2, h, smoothstep(-2.2, 2.8, dw));
  h += 0.1 * (1.0 - smoothstep(1.3, 2.8, dp));
  return h;
}
float ldDitchDist(vec2 p) {
  float fy = dot(p, vec2(-LD_FS, LD_FC)) + LD_V0;
  float lv = fy - floor(fy / LD_PV) * LD_PV;
  return min(lv, LD_PV - lv);
}
float ldDitchK(vec3 sd) {
  return smoothstep(2.5, 4.5, sd.y) * smoothstep(3.0, 5.0, sd.x) * smoothstep(1.0, 3.0, sd.z);
}
float ldCarve(vec2 p, vec3 sd) {
  float v = dot(p, vec2(-LD_FS, LD_FC));
  float vf = 1.0 - smoothstep(${Ut(o0.vfade0)}, ${Ut(o0.vfade1)}, abs(v - LD_GV));
  return ${Ut(o0.depth)} * (1.0 - smoothstep(${Ut(o0.inner)}, ${Ut(o0.outer)}, ldDitchDist(p))) * ldDitchK(sd) * vf;
}
float ldGround(vec2 p, vec3 sd) { return ldGroundHd(p, sd.x, sd.y) - ldCarve(p, sd); }
vec3 ldTulipCol(float r) {
  if (r < 0.16) return ${B0[0]};
  if (r < 0.27) return ${B0[1]};
  if (r < 0.36) return ${B0[2]};
  if (r < 0.45) return ${B0[3]};
  if (r < 0.62) return ${B0[4]};
  if (r < 0.75) return ${B0[5]};
  if (r < 0.82) return ${B0[6]};
  if (r < 0.90) return ${B0[7]};
  return ${B0[8]};
}
// kind: 0 tulip bed, 1 grass, 2 path, 3 ditch, 4 bare soil, 5 under water
// aux = (lv across the parcel, distance to the ditch line, distance to the parcel end, bed phase)
void ldField(vec2 p, vec3 sd, out float kind, out vec3 fcol, out float vr, out float bedM, out vec4 aux) {
  vec2 f = ldToF(p);
  f.y += LD_V0;
  float kv = floor(f.y / LD_PV);
  float lv = f.y - kv * LD_PV;
  float uo = f.x + ldH(vec2(kv, 4.7)) * LD_PU;
  float ku = floor(uo / LD_PU);
  float lu = uo - ku * LD_PU;
  float ddv = min(lv, LD_PV - lv);
  float ddu = min(lu, LD_PU - lu);
  vec2 pid = vec2(ku, kv);
  float bw = 3.6 + 5.0 * ldH(pid + 1.7);
  float lb = max(lv - 2.2, 0.0);
  float kb = floor(lb / bw);
  float r = ldH(pid * 1.31 + vec2(kb * 0.71, 2.9));
  vec2 wc = p - vec2(-2.0, -22.0);
  float warm = exp(-dot(wc, wc) / 3600.0);
  vec2 yc = (p - vec2(30.0, -32.0)) / vec2(26.0, 18.0);
  float yel = exp(-dot(yc, yc)) * 0.8;
  r = mix(r, r * 0.42, warm);
  r = mix(r, 0.47 + 0.14 * r, yel);
  // the painting's broad bands, seen from the easel: a cream-white band at 30-50 m, the yellow strip along the
  // canal bank, a pink / red band beyond, and the green meadow left of the path at the mill foot (per bed, so the
  // band edges break up bed by bed like the brush strokes)
  float rb = ldH(pid * 2.17 + vec2(kb * 1.37, 8.1));
  float keepB = step(0.86, fract(rb * 7.7));
  vec2 q1 = (p - vec2(-6.0, -37.0)) / vec2(17.0, 9.5);
  vec2 q2 = (p - vec2(12.0, -39.0)) / vec2(12.0, 12.0);
  vec2 q3 = (p - vec2(-2.0, -60.0)) / vec2(34.0, 7.0);
  vec2 q4 = (p - vec2(-34.0, -40.0)) / vec2(16.0, 20.0);
  float zM = exp(-dot(q4, q4)) * smoothstep(-17.0, -22.0, p.x) * 1.3;
  if (rb < exp(-dot(q3, q3)) * 1.2) r = fract(r * 3.1) * 0.36;
  if (rb < exp(-dot(q1, q1)) * 1.6 && keepB < 0.5) r = 0.63 + 0.11 * fract(r * 5.3);
  if (rb < exp(-dot(q2, q2)) * 1.6 && keepB < 0.5) r = 0.47 + 0.14 * fract(r * 2.9);
  vr = r;
  fcol = ldTulipCol(r);
  float ph = fract(lb / 1.25);
  bedM = smoothstep(0.03, 0.1, ph) * (1.0 - smoothstep(0.8, 0.87, ph));
  float pr = ldH(pid + 5.3);
  kind = 0.0;
  if (pr < 0.05 || rb < zM) kind = 1.0;
  else if (pr < 0.085) kind = 4.0;
  float e = min(min(ddv - 2.2, ddu - 1.6), min(sd.y - 2.8, min(sd.x - 3.2, sd.z)));
  if (e < 0.0) kind = 1.0;
  if (ddv < 1.0 && ldDitchK(sd) > 0.3) kind = 3.0;
  if (sd.y < 1.7) kind = 2.0;
  if (sd.x < 0.0) kind = 5.0;
  aux = vec4(lv, ddv, ddu, ph);
}
// lattice wrapped around a centre (field coordinates)
vec2 ldLat(vec2 g, vec2 cenF, vec2 N, vec2 sp) {
  vec2 c = cenF / sp;
  return g + N * floor((c - g) / N + 0.5);
}
// wind displacement (metres at the top of a ~0.42 m plant): breeze, gust patches running downwind, the mill gust wave
vec2 ldWind(vec2 p, float t) {
  vec2 wd = uWind.xy;
  float st = clamp(uWind.z, 0.0, 3.0);
  float g = cmNoise(p * 0.045 - wd * t * 0.55);
  float n = cmNoise(p * 0.13 - wd * t * 1.1 + 3.1);
  vec2 sway = wd * (0.01 + 0.035 * g * g + 0.012 * n) + vec2(-wd.y, wd.x) * 0.008 * sin(t * 2.1 + p.x * 1.7 + p.y * 1.3);
  float age = t - uGust.x;
  float R = 4.0 + max(age - 0.6, 0.0) * 14.0;
  vec2 dm = p - uLdMill.xy;
  float dmL = length(dm);
  float x = (dmL - R) / 7.0;
  float front = exp(-x * x) * smoothstep(0.6, 1.8, age) * (1.0 - smoothstep(7.0, 11.0, age)) * clamp(uGust.y, 0.0, 1.0);
  sway += dm / max(dmL, 0.001) * front * 0.085 + wd * front * 0.03;
  return sway * st;
}
`,Ma=y0+`
attribute vec3 aF;
varying vec3 vW;
varying vec3 vN;
varying vec3 vF;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vF = aF;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,ka=y0+`
varying vec3 vW;
varying vec3 vN;
varying vec3 vF;
vec3 ldSoil(vec2 p, float n1) {
  float m = cmNoise(p * 7.3);
  vec3 c = mix(vec3(0.15, 0.12, 0.09), vec3(0.25, 0.21, 0.155), n1);
  return c * (0.86 + 0.28 * m);
}
vec3 ldGrassCol(vec2 p, float n1, float near) {
  float m = cmNoise(p * 5.1 + 2.3);
  vec3 c = mix(vec3(0.04, 0.078, 0.02), vec3(0.1, 0.14, 0.038), n1);
  c = mix(c, vec3(0.15, 0.14, 0.06), 0.3 * smoothstep(0.62, 0.9, m));
  vec2 q = p * 6.0;
  vec2 fq = fract(q) - 0.5;
  float hc = cmHash12(floor(q) + 9.1);
  float fl = step(0.982, hc) * (1.0 - smoothstep(0.1, 0.2, length(fq))) * near;
  vec3 flc = hc > 0.991 ? vec3(0.62, 0.6, 0.52) : vec3(0.7, 0.46, 0.03);
  return mix(c, flc, fl);
}
vec3 ldWaterSurf(vec3 Vn, vec2 rip) {
  vec3 n = normalize(vec3(rip.x, 1.0, rip.y));
  vec3 R = reflect(-Vn, n);
  R.y = abs(R.y) + 0.02;
  float cs = clamp(dot(n, Vn), 0.0, 1.0);
  float fr = 0.02 + 0.98 * pow(1.0 - cs, 5.0);
  vec3 deep = vec3(0.018, 0.026, 0.02);
  return mix(deep, ltSky(normalize(R)) * 0.9, fr);
}
// close-up soil (k = 0..1): crumbly sandy clods with dark crevices (cellular noise), scattered pebbles with a
// contact shadow, and a few fallen tepals in the colour of the bed, wilting brown at the edges
void ldSoilClose(vec2 p, float k, vec3 petalCol, float petalP, inout vec3 alb, inout vec3 N, inout float ao, inout float rough, inout float spec, inout float trans) {
  vec2 q = p / 0.055;
  vec2 ci = floor(q);
  vec2 cf = fract(q);
  float f1 = 8.0;
  float f2 = 8.0;
  vec2 v1 = vec2(0.0);
  float id1 = 0.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      float h = cmHash12(ci + g + 0.37);
      vec2 r = g + vec2(h, cmHash12(ci + g + 11.9)) - cf;
      float d = dot(r, r);
      if (d < f1) { f2 = f1; f1 = d; v1 = r; id1 = h; } else if (d < f2) { f2 = d; }
    }
  }
  f1 = sqrt(f1);
  f2 = sqrt(f2);
  float crack = 1.0 - smoothstep(0.03, 0.14, f2 - f1);
  float dome = clamp(1.0 - f1 * 1.1, 0.0, 1.0);
  vec3 clod = alb * (0.8 + 0.32 * id1) * (0.88 + 0.22 * dome);
  alb = mix(alb, clod * (1.0 - 0.55 * crack), k);
  ao *= mix(1.0, 1.0 - 0.45 * crack, k);
  vec2 gt = -v1 * 0.5 * k * (1.0 - crack);
  N = normalize(N + vec3(gt.x, 0.0, gt.y));
  vec2 qp = p / 0.13;
  vec2 pc = floor(qp);
  vec2 pf = fract(qp) - 0.5;
  float h1 = cmHash12(pc + 5.1);
  if (h1 > 0.92) {
    vec2 po = (vec2(cmHash12(pc + 2.2), cmHash12(pc + 8.8)) - 0.5) * 0.4;
    vec2 pl = (pf - po) / (0.1 + 0.12 * fract(h1 * 17.0));
    float pr = dot(pl, pl);
    float pm = (1.0 - smoothstep(0.75, 1.0, pr)) * k;
    vec3 pcol = mix(vec3(0.27, 0.25, 0.21), vec3(0.4, 0.37, 0.31), fract(h1 * 31.0));
    ao *= 1.0 - 0.3 * (1.0 - smoothstep(1.0, 1.8, pr)) * (1.0 - pm) * k;
    alb = mix(alb, pcol * (0.85 + 0.25 * sqrt(max(1.0 - pr, 0.0))), pm);
    N = normalize(mix(N, normalize(N + vec3(pl.x, 0.0, pl.y) * 0.9), pm));
    rough = mix(rough, 0.55, pm);
    spec = mix(spec, 0.1, pm);
  }
  vec2 qt = p / 0.21;
  vec2 tc = floor(qt);
  vec2 tf = fract(qt) - 0.5;
  if (cmHash12(tc + 3.7) < petalP) {
    float a = cmHash12(tc + 9.1) * 6.2831853;
    vec2 tl = vec2(cos(a) * tf.x + sin(a) * tf.y, -sin(a) * tf.x + cos(a) * tf.y) - (vec2(cmHash12(tc + 1.3), cmHash12(tc + 4.4)) - 0.5) * 0.3;
    vec2 e = tl / vec2(0.16, 0.085);
    float tr = dot(e, e);
    float tm = (1.0 - smoothstep(0.75, 1.0, tr)) * k;
    vec3 tcol = petalCol * (0.6 + 0.35 * smoothstep(-1.0, 1.0, e.x));
    tcol = mix(tcol, vec3(0.16, 0.08, 0.04), 0.5 * smoothstep(0.45, 1.0, tr) * step(0.5, cmHash12(tc + 6.6)));
    alb = mix(alb, tcol, tm);
    trans = mix(trans, 0.55, tm);
    rough = mix(rough, 0.5, tm);
    spec = mix(spec, 0.08, tm);
  }
}
void main() {
  vec2 p = vW.xz;
  vec3 sd = vF;
  float kind;
  vec3 fcol;
  float vr;
  float bedM;
  vec4 aux;
  ldField(p, sd, kind, fcol, vr, bedM, aux);
  vec3 V = cameraPosition - vW;
  float dist = length(V);
  vec3 Vn = V / max(dist, 0.001);
  vec3 N = normalize(vN);
  vec2 fwp = fwidth(p);
  float fw = max(max(fwp.x, fwp.y), 0.0005);
  vec2 vdir = vec2(-LD_FS, LD_FC);
  float fwv = max(fwidth(dot(p, vdir)), 0.0005);
  float n1 = cmFbm(p * 0.21);
  float n2 = cmNoise(p * 1.9 + 4.7);
  float near = 1.0 - smoothstep(20.0, 60.0, dist);
  float ent = smoothstep(0.0, 1.0, clamp(uEntrance, 0.0, 1.0));
  float inA = 1.0 - smoothstep(uLdRingA.z - uLdRingA.w, uLdRingA.z, length(p - uLdRingA.xy));
  float inB = 1.0 - smoothstep(uLdRingB.z - uLdRingB.w, uLdRingB.z, length(p - uLdRingB.xy));
  float plants = max(inA, inB);
  float graz = clamp(1.0 - Vn.y * 2.4, 0.0, 1.0);
  float covF = mix(0.32, 0.9, graz) * mix(0.25, 1.0, ent);
  vec3 alb = vec3(0.1);
  float ao = 1.0;
  float rough = 0.92;
  float spec = 0.03;
  float trans = 0.0;
  vec2 rip = vec2(cmNoise(p * 3.0 + uTime * 0.3) - 0.5, cmNoise(p * 3.0 + 7.0 - uTime * 0.25) - 0.5) * 0.08;
  if (kind < 0.5) {
    float ph = aux.w;
    float lodB = smoothstep(0.12, 0.5, fw);
    float bm = mix(bedM, 0.8, lodB);
    vec3 soil = ldSoil(p, n1);
    vec3 leaf = mix(vec3(0.045, 0.085, 0.06), vec3(0.085, 0.125, 0.065), n2);
    float lp = cmNoise(p * vec2(9.0, 5.0) + 1.3);
    float leafMix = bm * smoothstep(0.3, 0.7, lp) * 0.8;
    // the furrow bottoms stay damp in the morning (darker, a little glossy); close up the soil breaks into clods
    vec3 sAlb = soil;
    vec3 sN = N;
    float sAo = 1.0;
    float sR = 0.95;
    float sS = 0.04;
    float sT = 0.0;
    float fd = abs(fract(ph - 0.435) - 0.5);
    float wetF = (1.0 - smoothstep(0.02, 0.075, fd)) * (1.0 - lodB);
    sAlb *= mix(1.0, 0.7, wetF);
    sR = mix(sR, 0.55, wetF);
    sS = mix(sS, 0.07, wetF);
    float kd = (1.0 - smoothstep(0.012, 0.05, fw)) * plants;
    if (kd > 0.001) ldSoilClose(p, kd, fcol, 0.02 + 0.07 * bm, sAlb, sN, sAo, sR, sS, sT);
    vec3 under = mix(sAlb, leaf * 0.75, leafMix);
    float gap = smoothstep(0.62, 0.8, cmNoise(p * 0.9 + 7.7));
    float cov = covF * (1.0 - 0.45 * gap);
    vec3 fc = fcol * (0.82 + 0.3 * cmNoise(p * 2.3 + vr * 20.0));
    vec2 rc = floor(p * 1.6);
    float rog = step(0.93, cmHash12(rc + 3.3)) * (1.0 - lodB);
    fc = mix(fc, ldTulipCol(cmHash12(rc + 8.8)), rog * 0.7);
    vec3 carpet = mix(soil, mix(leaf, fc, cov), bm);
    float showCarpet = 1.0 - plants;
    alb = mix(under, carpet, showCarpet);
    trans = mix(sT * (1.0 - leafMix), 0.6 * cov * bm, showCarpet);
    rough = mix(mix(sR, 0.8, leafMix), mix(0.95, 0.6, cov), showCarpet);
    spec = mix(mix(sS, 0.05, leafMix), 0.04, showCarpet);
    ao = mix(1.0, 0.62, plants * bm) * mix(sAo, 1.0, leafMix);
    N = normalize(mix(N, sN, (1.0 - leafMix) * plants));
    float slope = 0.13 * cos(ph * 6.2831853) * (1.0 - lodB);
    N = normalize(N + vec3(vdir.x, 0.0, vdir.y) * slope);
  } else if (kind < 1.5) {
    alb = ldGrassCol(p, n1, near);
    float worn = (1.0 - smoothstep(-3.0, 0.0, sd.z)) * smoothstep(0.55, 0.8, cmNoise(p * 0.7));
    alb = mix(alb, ldSoil(p, n1) * 1.05, worn * 0.6);
    trans = 0.25;
    rough = 0.85;
  } else if (kind < 2.5) {
    float dp = sd.y;
    vec3 sand = mix(vec3(0.21, 0.18, 0.135), vec3(0.3, 0.26, 0.2), n1) * (0.88 + 0.24 * n2);
    float rut = (1.0 - smoothstep(0.1, 0.24, abs(dp - 0.66))) * (1.0 - smoothstep(0.3, 1.5, fw));
    float midS = 1.0 - smoothstep(0.18, 0.32, dp);
    alb = sand * (1.0 - 0.28 * rut);
    alb = mix(alb, ldGrassCol(p, n1, near) * 0.9, midS * 0.55 * smoothstep(0.35, 0.65, cmNoise(p * 3.0)));
    alb = mix(alb, ldGrassCol(p, n1, near), smoothstep(1.2, 1.7, dp) * 0.6);
    rough = 0.9;
    spec = 0.04 + 0.05 * rut;
    ao = 1.0 - 0.15 * rut;
    float kp = (1.0 - smoothstep(0.012, 0.05, fw)) * 0.7;
    if (kp > 0.001) ldSoilClose(p * 1.3, kp, vec3(0.5, 0.1, 0.06), 0.012, alb, N, ao, rough, spec, trans);
  } else if (kind < 3.5) {
    float dd = aux.y;
    vec3 bank = ldGrassCol(p, n1, near) * 0.8;
    vec3 mud = vec3(0.05, 0.045, 0.032);
    alb = mix(mud, bank, smoothstep(0.62, 0.85, dd));
    trans = 0.2;
    ao = 0.78;
  } else if (kind < 4.5) {
    float fp = aux.x * 6.2831853 / 0.42;
    float lodF = 1.0 - smoothstep(0.08, 0.3, fw);
    float fur = mix(0.5, 0.5 + 0.5 * sin(fp), lodF);
    alb = ldSoil(p, n1) * (0.8 + 0.3 * fur);
    alb *= mix(1.0, 0.75, (1.0 - smoothstep(0.0, 0.35, fur)) * lodF);
    N = normalize(N + vec3(vdir.x, 0.0, vdir.y) * 0.25 * cos(fp) * lodF);
    float kb = 1.0 - smoothstep(0.012, 0.05, fw);
    if (kb > 0.001) ldSoilClose(p, kb, vec3(0.5, 0.1, 0.06), 0.0, alb, N, ao, rough, spec, trans);
  } else {
    float dep = clamp(${Qe} - vW.y, 0.0, 2.0);
    alb = mix(vec3(0.17, 0.15, 0.11), vec3(0.04, 0.045, 0.03), smoothstep(0.05, 0.6, dep)) * (0.85 + 0.3 * n2);
    ao = mix(1.0, 0.5, smoothstep(0.0, 0.8, dep));
    rough = 0.8;
    spec = 0.08;
  }
  // far away: blend the narrow bands / verges into a stable field average (no shimmer)
  if (kind < 4.5 && (kind < 1.5 || kind > 2.5)) {
    float lodK = smoothstep(1.5, 6.0, fw);
    vec2 cc = floor(p / 55.0);
    vec3 avgP = mix(ldTulipCol(cmHash12(cc + 1.1)), ldTulipCol(cmHash12(cc + 2.2)), 0.5);
    avgP = mix(avgP, vec3(0.38, 0.16, 0.06), smoothstep(15.0, 60.0, fw));
    vec3 fieldAvg = mix(mix(vec3(0.06, 0.1, 0.05), avgP, covF), vec3(0.07, 0.11, 0.035), 0.12);
    alb = mix(alb, fieldAvg, lodK);
    trans = mix(trans, 0.45 * covF, lodK);
    rough = mix(rough, 0.75, lodK);
  }
  // shore: wet mud and sand towards the water line
  float shore = (1.0 - smoothstep(0.3, 2.2, sd.x)) * step(0.0, sd.x);
  alb = mix(alb, vec3(0.075, 0.068, 0.05), shore * 0.75);
  float wet = 1.0 - smoothstep(${Qe}, ${Qe} + 0.16, vW.y);
  alb *= mix(1.0, 0.6, wet);
  rough = mix(rough, 0.35, max(wet, shore * 0.5));
  spec = mix(spec, 0.14, max(wet, shore * 0.5));
  // ditch water: anti-aliased line, energy preserved when the line gets thinner than a pixel
  float dk = ldDitchK(sd);
  if (kind > 1.5 && kind < 2.5) dk = 0.0;
  if (kind > 4.5) dk = 0.0;
  float lw = 0.55;
  float wl = 1.0 - smoothstep(lw - 0.5 * fwv, lw + 0.5 * fwv, aux.y);
  float wmask = wl * dk * min(1.0, 2.0 * lw / fwv + 0.25) * (1.0 - smoothstep(4.0, 40.0, fwv));
  vec3 c = ltSurface(alb, N, vW, ao, rough, spec, trans);
  if (wmask > 0.001) c = mix(c, ldWaterSurf(Vn, rip), clamp(wmask, 0.0, 1.0));
  c = ltAerial(c, vW);
  gl_FragColor = vec4(ltFinish(c), 1.0);
`+a0+`}
`,zo=y0+`
attribute vec2 aG;
attribute float aPart;
attribute vec3 aA;
uniform vec4 uLdLat;
uniform vec4 uLdRingT;
uniform vec4 uLdRingH;
uniform float uLdMode;
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec3 vP;
varying vec3 vTg;
varying float vSeed;
void main() {
  vec2 cenF = ldToF(uLdRingT.xy);
  vec2 K = ldLat(aG, cenF, uLdLat.xy, uLdLat.zw);
  float h1 = ldH(K * 0.917 + 3.7);
  float h2 = ldH(K * 1.371 + 11.3);
  float h3 = ldH(K.yx * 0.713 + 5.9);
  float h4 = ldH(K * 2.113 + 17.7);
  vec2 fq = (K + vec2(h1 - 0.5, (h2 - 0.5) * 0.4)) * uLdLat.zw;
  vec2 base = ldFromF(fq);
  vec3 sd = ldSD(base);
  float kind;
  vec3 fcol;
  float vr;
  float bedM;
  vec4 aux;
  ldField(base, sd, kind, fcol, vr, bedM, aux);
  float dc = length(base - uLdRingT.xy);
  float fa = 1.0 - smoothstep(uLdRingT.z - uLdRingT.w, uLdRingT.z, dc);
  float live = smoothstep(h3, h3 + 0.2, fa * 1.2);
  // the fine inner ring takes over every plant inside it (hard swap per plant, dithered by a hash, so each plant
  // is drawn by exactly one ring and the switch line breaks up)
  float h5 = ldH(K * 0.531 + 23.1);
  float fh = 1.0 - smoothstep(uLdRingH.z - uLdRingH.w, uLdRingH.z, length(base - uLdRingH.xy));
  float inH = step(h5, fh) * step(0.01, uLdRingH.z);
  live = uLdMode > 0.5 ? inH : live * (1.0 - inH);
  float ok = (kind < 0.5 ? 1.0 : 0.0) * step(0.5, bedM) * live * step(0.035, h4);
  float ent = smoothstep(0.0, 1.0, clamp(uEntrance, 0.0, 1.0));
  float sc = ok * mix(0.25, 1.0, ent);
  float H = (0.3 + 0.16 * fract(vr * 7.31)) * (0.88 + 0.24 * h1);
  float hs = (0.9 + 0.25 * h2) * (vr > 0.62 && vr < 0.75 ? 1.12 : 1.0);
  float yaw = h4 * 6.2831853;
  float cy = cos(yaw);
  float sy = sin(yaw);
  vec2 wd = ldWind(base, uTime) * (H / 0.42);
  if (uLdWalk.z > 0.5) {
    vec2 dv = base - uLdWalk.xy;
    float dl = length(dv);
    wd += dv / max(dl, 0.001) * (1.0 - smoothstep(0.15, uLdWalk.w, dl)) * 0.22;
  }
  vec2 top = wd + (vec2(h1, h3) - 0.5) * 0.06 * H;
  float gy = ldGround(base, sd);
  vec3 lp;
  vec3 ln;
  vec3 tg = vec3(1.0, 0.0, 0.0);
  float bend;
  if (aPart < 0.5) {
    lp = vec3(position.x, position.y * H, position.z);
    ln = normal;
    bend = position.y * position.y;
  } else if (aPart < 1.5) {
    lp = position * (0.85 + 0.3 * h2);
    ln = normal;
    tg = vec3(-sin(aA.z), 0.0, cos(aA.z));
    float lf = clamp(position.y / 0.3, 0.0, 1.0) * 0.35;
    bend = lf * lf;
  } else if (aPart > 3.5) {
    lp = vec3(position.x * hs, H + position.y * hs, position.z * hs);
    ln = normal;
    tg = normalize(vec3(-position.z, 0.0, position.x) + vec3(0.0001, 0.0, 0.0));
    bend = 1.0;
  } else {
    float t = aA.x;
    float s = aA.y;
    float ang = aA.z;
    float inner = step(2.5, aPart);
    float open = clamp(0.08 + 0.5 * h2 * h2 + 0.25 * fract(vr * 3.7), 0.0, 0.8);
    float Lp = mix(0.064, 0.058, inner) * hs;
    float Wd = mix(0.024, 0.02, inner) * hs;
    float w = Wd * sin(3.14159 * (0.12 + 0.8 * t));
    float r = mix(0.009, 0.005, inner) + Lp * (0.36 * sin(t * 2.2) + open * t * t * 0.75);
    vec3 dir = vec3(cos(ang), 0.0, sin(ang));
    vec3 tng = vec3(-sin(ang), 0.0, cos(ang));
    float cup = s * s * w * 0.5;
    lp = dir * (r - cup) + tng * (s * w) + vec3(0.0, H + Lp * t * (1.0 - 0.3 * open * t) - 0.01, 0.0);
    ln = normalize(dir * (1.0 - 0.5 * open * t) + tng * s * 0.55 - vec3(0.0, 0.25 - open * 0.6 * t, 0.0));
    tg = tng;
    bend = 1.0 + 0.4 * t;
  }
  lp = vec3(cy * lp.x + sy * lp.z, lp.y, -sy * lp.x + cy * lp.z);
  ln = vec3(cy * ln.x + sy * ln.z, ln.y, -sy * ln.x + cy * ln.z);
  tg = vec3(cy * tg.x + sy * tg.z, tg.y, -sy * tg.x + cy * tg.z);
  lp *= sc;
  lp.xz += top * bend * sc;
  lp.y -= 0.5 * dot(top, top) / max(H, 0.05) * bend * sc;
  vec3 wp = vec3(base.x, gy - 0.015, base.y) + lp;
  vec3 green = mix(vec3(0.05, 0.1, 0.07), vec3(0.09, 0.14, 0.07), h1);
  vec3 fc = fcol;
  if (h2 > 0.975) fc = ldTulipCol(fract(h1 * 13.1));
  fc *= 0.88 + 0.24 * h3;
  vC = aPart > 1.5 ? fc : green;
  float tt = aPart > 1.5 ? aA.x : (aPart > 0.5 ? clamp(position.y / 0.2, 0.0, 1.0) : position.y);
  if (aPart > 0.5 && aPart < 1.5 && aA.x > 0.001) tt = aA.x;
  vP = vec3(aPart, tt, aA.y);
  vSeed = fract(h1 * 7.0 + h4 * 3.0);
  vTg = normalize(tg);
  vW = wp;
  vN = ln;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`,Mo=y0+`
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec3 vP;
varying vec3 vTg;
varying float vSeed;
// one dew drop per cell in the leaf / tepal parameter space; returns coverage, l = position inside the drop (-1..1)
float ldDew(vec2 q, float dens, float seed, out vec2 l) {
  vec2 cid = floor(q);
  vec2 f = fract(q) - 0.5;
  float h = cmHash12(cid + seed * 31.7);
  float h2 = cmHash12(cid * 1.37 + seed * 7.1 + 3.3);
  vec2 o = (vec2(h2, fract(h2 * 9.17)) - 0.5) * 0.4;
  float rad = 0.1 + 0.22 * fract(h * 13.7);
  l = (f - o) / rad;
  float d = length(l);
  float aa = max(fwidth(d), 0.02);
  return step(1.0 - dens, h) * (1.0 - smoothstep(1.0 - aa, 1.0, d));
}
void main() {
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  float part = vP.x;
  float t = vP.y;
  float s = vP.z;
  vec3 V = cameraPosition - vW;
  float dist = length(V);
  vec3 Vn = V / max(dist, 0.001);
  vec3 alb = vC;
  float trans = 0.3;
  float spec = 0.08;
  float rough = 0.6;
  float ao = mix(0.4, 1.0, t);
  float fine = 1.0 - smoothstep(2.0, 6.0, dist);
  float fres = pow(1.0 - clamp(dot(n, Vn), 0.0, 1.0), 3.0);
  vec2 dq = vec2(0.0);
  float dens = 0.0;
  if (part > 3.5) {
    if (s > 0.5) {
      alb = vSeed > 0.62 ? vec3(0.42, 0.3, 0.04) : vec3(0.03, 0.025, 0.035);
      rough = 0.8;
    } else {
      alb = mix(vec3(0.3, 0.33, 0.16), vec3(0.5, 0.45, 0.22), smoothstep(0.7, 0.85, t));
      rough = 0.5;
      spec = 0.12;
    }
    trans = 0.2;
    ao = 0.55;
  } else if (part > 1.5) {
    // tepal: darker deep base, the base blotch (blue-black or yellow), fine veins, a translucent margin
    float vein = 1.0 - 0.06 * fine * pow(abs(sin(s * 23.0 + sin(t * 4.0 + vSeed * 9.0) * 0.8)), 6.0);
    alb *= mix(0.68, 1.06, smoothstep(0.0, 0.7, t)) * vein;
    float bl = 1.0 - smoothstep(0.05, 0.2 + 0.05 * vSeed, t + 0.08 * abs(s));
    vec3 blotch = vSeed < 0.42 ? vec3(0.025, 0.03, 0.05) + alb * 0.1 : vec3(0.62, 0.42, 0.04);
    alb = mix(alb, blotch, bl * (vSeed < 0.42 ? 0.7 : (vSeed < 0.78 ? 0.55 : 0.0)));
    float edge = smoothstep(0.7, 0.95, abs(s)) * smoothstep(0.4, 0.8, t) * step(0.86, vSeed);
    alb = mix(alb, vec3(0.7, 0.45, 0.03), edge * 0.8);
    float margin = smoothstep(0.82, 1.0, abs(s)) * smoothstep(0.5, 0.95, t);
    alb *= gl_FrontFacing ? 1.0 : 0.86;
    trans = 0.85 + 0.1 * margin;
    spec = 0.1;
    rough = 0.42;
    ao = mix(0.6, 1.0, t);
    dq = vec2(s * 2.6, t * 3.6);
    dens = 0.3;
  } else if (part > 0.5) {
    // leaf: glaucous waxy bloom (bluish at grazing angles), pale midrib, parallel veins, a few dry tips
    alb *= 0.84 + 0.16 * (1.0 - abs(s));
    alb *= mix(0.75, 1.08, t);
    alb = mix(alb, vec3(0.11, 0.14, 0.15), 0.45 * fres + 0.12);
    alb = mix(alb, alb * 1.35 + vec3(0.02, 0.025, 0.0), (1.0 - smoothstep(0.03, 0.12, abs(s))) * fine * 0.6);
    alb *= 1.0 - 0.05 * fine * pow(abs(sin(s * 19.0)), 4.0);
    float dry = smoothstep(0.9, 0.99, t) * step(0.8, fract(vSeed * 5.3));
    alb = mix(alb, vec3(0.3, 0.24, 0.1), dry * 0.7);
    trans = 0.35;
    spec = 0.18;
    rough = 0.36;
    dq = vec2(s * 3.4, t * 13.0);
    dens = 0.55;
  } else {
    alb *= mix(0.7, 1.05, t);
    alb = mix(alb, vec3(0.1, 0.13, 0.13), 0.3 * fres);
    trans = 0.3;
    spec = 0.12;
    rough = 0.45;
  }
  // morning dew: each drop is a little lens. Its domed normal catches the backlit sun as a glint, refraction
  // focuses a bright spot on the side away from the sun and the meniscus rim goes dark. Only close up.
  float dewVis = (1.0 - smoothstep(1.4, 3.6, dist)) * step(0.001, dens);
  if (dewVis > 0.001) {
    vec2 l;
    float m = ldDew(dq, dens, vSeed, l) * dewVis;
    if (m > 0.001) {
      vec3 tg = vTg - n * dot(vTg, n);
      float tl = length(tg);
      tg = tl > 0.001 ? tg / tl : normalize(cross(n, vec3(0.0, 0.0, 1.0)) + vec3(0.0001));
      vec3 bt = cross(n, tg);
      float rr = clamp(dot(l, l), 0.0, 1.0);
      vec3 nd = normalize(n * (sqrt(1.0 - rr) * 0.9 + 0.1) + (tg * l.x + bt * l.y) * 0.95);
      vec3 sd = ltSunDir();
      vec2 cdir = -vec2(dot(sd, tg), dot(sd, bt)) * 0.45;
      vec2 cq = l - cdir;
      float caustic = exp(-dot(cq, cq) * 6.0);
      vec3 albD = alb * (0.55 + 0.8 * caustic) * mix(1.0, 0.35, smoothstep(0.55, 1.0, sqrt(rr)));
      n = normalize(mix(n, nd, m));
      alb = mix(alb, albD, m);
      rough = mix(rough, 0.11, m);
      spec = mix(spec, 0.5, m);
      trans = mix(trans, trans * 0.6, m);
    }
  }
  vec3 c = ltSurface(alb, n, vW, ao, rough, spec, trans);
  c = ltAerial(c, vW);
  gl_FragColor = vec4(ltFinish(c), 1.0);
`+a0+`}
`,La=y0+`
attribute vec2 aG;
uniform vec4 uLdLat;
varying vec3 vW;
varying vec3 vC;
varying vec2 vUv;
varying vec4 vS;
varying vec3 vRt;
varying vec3 vTc;
void main() {
  vec2 cenF = ldToF(uLdRingB.xy);
  vec2 K = ldLat(aG, cenF, uLdLat.xy, uLdLat.zw);
  float h1 = ldH(K * 0.811 + 1.3);
  float h2 = ldH(K * 1.237 + 5.9);
  float h3 = ldH(K.yx * 0.977 + 8.2);
  float h4 = ldH(K * 1.913 + 13.4);
  vec2 fq = (K + (vec2(h1, h2) - 0.5) * vec2(0.9, 0.5)) * uLdLat.zw;
  vec2 base = ldFromF(fq);
  vec3 sd = ldSD(base);
  float kind;
  vec3 fcol;
  float vr;
  float bedM;
  vec4 aux;
  ldField(base, sd, kind, fcol, vr, bedM, aux);
  float fb = 1.0 - smoothstep(uLdRingB.z - uLdRingB.w, uLdRingB.z, length(base - uLdRingB.xy));
  float fa = 1.0 - smoothstep(uLdRingA.z - uLdRingA.w, uLdRingA.z, length(base - uLdRingA.xy));
  float live = smoothstep(h3, h3 + 0.2, (1.0 - fa) * 1.2) * smoothstep(h4 * 0.6, h4 * 0.6 + 0.4, fb);
  float ok = (kind < 0.5 ? 1.0 : 0.0) * step(0.5, bedM) * live;
  float ent = smoothstep(0.0, 1.0, clamp(uEntrance, 0.0, 1.0));
  float sc = ok * mix(0.25, 1.0, ent);
  float H = (0.3 + 0.16 * fract(vr * 7.31)) * (0.88 + 0.24 * h1) + 0.07;
  float W = 0.34 * (0.85 + 0.3 * h2);
  vec2 tc = cameraPosition.xz - base;
  float tl = length(tc);
  tc = tc / max(tl, 0.001);
  vec2 rt = vec2(-tc.y, tc.x);
  float gy = ldGround(base, sd);
  float elev = clamp((cameraPosition.y - gy) / max(tl, 0.5), 0.0, 1.5);
  vec2 wd = ldWind(base, uTime) * (H / 0.42);
  float py = position.y;
  vec3 wp = vec3(base.x, gy - 0.03, base.y);
  wp.xz += rt * position.x * W * sc + (wd - tc * elev * 0.45 * H) * py * sc;
  wp.y += py * H * sc * (1.0 - 0.18 * elev);
  vec3 fc = fcol;
  if (h2 > 0.975) fc = ldTulipCol(fract(h1 * 11.7));
  fc *= 0.88 + 0.24 * h3;
  vC = fc;
  vUv = vec2(position.x + 0.5, py);
  vS = vec4(h1, h2, h3, H);
  vRt = vec3(rt.x, 0.0, rt.y);
  vTc = vec3(tc.x, 0.0, tc.y);
  vW = wp;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`,Sa=y0+`
varying vec3 vW;
varying vec3 vC;
varying vec2 vUv;
varying vec4 vS;
varying vec3 vRt;
varying vec3 vTc;
void main() {
  vec2 uv = vUv;
  float dist = length(cameraPosition - vW);
  float fat = clamp(dist * 0.0012 / 0.03, 0.0, 1.0);
  float H = max(vS.w, 0.1);
  float m = 0.0;
  float part = 0.0;
  vec2 hq = vec2(0.0);
  float hid = 0.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float hx = 0.18 + 0.64 * fract(vS.x * 3.7 + fi * 0.37);
    float hy = 1.0 - (0.075 + 0.1 * fract(vS.y * 5.3 + fi * 0.61)) / H;
    float rw = (0.074 + 0.012 * fi) * (1.0 + 0.7 * fat);
    float rh = (0.068 / H) * (1.0 + 0.5 * fat);
    vec2 q = vec2((uv.x - hx) / rw, (uv.y - hy) / rh);
    float yy = q.y > 0.0 ? q.y * 0.8 : q.y * 1.15;
    float d = length(vec2(q.x, yy));
    float notch = q.y > 0.55 ? 0.12 * (1.0 - abs(sin(q.x * 4.7))) : 0.0;
    if (d < 1.0 - notch && m < 0.5) { m = 1.0; part = 2.0; hq = q; hid = fi; }
    float sx = hx + (uv.y - hy) * 0.12 * (fi - 1.0);
    float sw = (0.012 + 0.02 * fat) * (1.0 + 0.3 * fi);
    if (m < 0.5 && uv.y < hy && abs(uv.x - sx) < sw) { m = 1.0; part = 1.0; hq = vec2((uv.x - sx) / sw, uv.y); }
  }
  for (int j = 0; j < 2; j++) {
    float fj = float(j);
    float lx = 0.25 + 0.5 * fj + (vS.z - 0.5) * 0.15;
    float lh = 0.55 + 0.2 * fract(vS.z * 7.1 + fj);
    float yl = uv.y / lh;
    float curve = (fj - 0.5) * 0.35 * yl * yl;
    float lw = 0.13 * sin(3.14159 * clamp(yl, 0.0, 1.0)) * (1.0 + 0.4 * fat);
    if (m < 0.5 && yl < 1.0 && abs(uv.x - lx - curve) < lw) { m = 1.0; part = 0.5; hq = vec2((uv.x - lx - curve) / max(lw, 0.001), yl); }
  }
  if (m < 0.5) discard;
  vec3 up = vec3(0.0, 1.0, 0.0);
  vec3 n;
  vec3 alb;
  float trans;
  float ao = mix(0.45, 1.0, uv.y);
  if (part > 1.5) {
    float sx = clamp(hq.x, -1.0, 1.0);
    n = normalize(vRt * sx * 0.8 + up * 0.35 + vTc * sqrt(max(1.0 - sx * sx, 0.05)));
    alb = vC * mix(0.72, 1.06, clamp(hq.y * 0.5 + 0.5, 0.0, 1.0)) * (0.9 + 0.2 * fract(vS.y * 11.0 + hid * 0.37));
    float mouth = smoothstep(0.45, 0.9, hq.y) * (1.0 - smoothstep(0.25, 0.7, abs(sx))) * step(0.45, fract(vS.x * 5.1 + hid * 0.29));
    alb *= 1.0 - 0.35 * mouth;
    trans = 0.8;
  } else {
    n = normalize(vTc * 0.6 + up * 0.75 + vRt * clamp(hq.x, -1.0, 1.0) * 0.3);
    alb = mix(vec3(0.05, 0.1, 0.07), vec3(0.09, 0.14, 0.07), vS.z) * (part > 0.75 ? 0.95 : 0.85);
    alb = mix(alb, vec3(0.1, 0.13, 0.14), 0.22);
    trans = 0.35;
  }
  vec3 c = ltSurface(alb, n, vW, ao, 0.55, 0.06, trans);
  c = ltAerial(c, vW);
  gl_FragColor = vec4(ltFinish(c), 1.0);
`+a0+`}
`,Fa=y0+`
attribute vec2 aG;
uniform vec4 uLdLat;
varying vec3 vW;
varying vec3 vC;
varying float vT;
void main() {
  vec2 cenF = ldToF(uLdRingG.xy);
  vec2 K = ldLat(aG, cenF, uLdLat.xy, uLdLat.zw);
  float h1 = ldH(K * 0.71 + 2.1);
  float h2 = ldH(K * 1.17 + 6.6);
  float h3 = ldH(K.yx * 0.93 + 4.4);
  vec2 fq = (K + (vec2(h1, h2) - 0.5) * 0.9) * uLdLat.zw;
  vec2 base = ldFromF(fq);
  vec3 sd = ldSD(base);
  float kind;
  vec3 fcol;
  float vr;
  float bedM;
  vec4 aux;
  ldField(base, sd, kind, fcol, vr, bedM, aux);
  float fade = 1.0 - smoothstep(uLdRingG.z - uLdRingG.w, uLdRingG.z, length(base - uLdRingG.xy));
  float g = (kind > 0.5 && kind < 1.5) ? 1.0 : 0.0;
  float ditchBank = (kind > 2.5 && kind < 3.5) ? smoothstep(0.55, 0.75, aux.y) : 0.0;
  float pathEdge = (kind > 1.5 && kind < 2.5) ? (smoothstep(1.0, 1.5, sd.y) + (1.0 - smoothstep(0.15, 0.3, sd.y)) * 0.7) * step(0.45, h3) : 0.0;
  float reed = (sd.x > -1.6 && sd.x < 1.2) ? step(0.3, h3) : 0.0;
  float weed = (kind < 0.5 && bedM < 0.5) ? step(0.8, h3) : 0.0;
  float ok = clamp(max(max(g, ditchBank), max(pathEdge, max(reed, weed))), 0.0, 1.0) * fade;
  float tall = max(reed, ditchBank * step(0.6, h1));
  float H = mix(0.1 + 0.2 * h1 * h1, 0.55 + 0.6 * h1, tall) * ok;
  float gy = ldGround(base, sd);
  float yaw = h3 * 6.2831853;
  float cy = cos(yaw);
  float sy = sin(yaw);
  vec3 lp = position * vec3(1.0 + tall * 0.3, 1.0, 1.0 + tall * 0.3);
  lp = vec3(cy * lp.x + sy * lp.z, lp.y * H, -sy * lp.x + cy * lp.z);
  vec2 wd = ldWind(base, uTime) * (0.7 + 1.2 * tall);
  if (uLdWalk.z > 0.5) {
    vec2 dv = base - uLdWalk.xy;
    float dl = length(dv);
    wd += dv / max(dl, 0.001) * (1.0 - smoothstep(0.1, uLdWalk.w, dl)) * 0.16;
  }
  lp.xz += wd * position.y * position.y * ok;
  vec3 wp = vec3(base.x, gy - 0.02, base.y) + lp;
  vec3 gc = mix(vec3(0.05, 0.095, 0.025), vec3(0.13, 0.16, 0.045), h2);
  vec3 rc = mix(vec3(0.3, 0.25, 0.14), vec3(0.1, 0.14, 0.05), step(0.7, h2));
  vC = mix(gc, rc, tall);
  if (h1 > 0.95 && tall < 0.5 && position.y > 0.8) vC = vec3(0.66, 0.45, 0.03);
  vT = position.y;
  vW = wp;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`,Wa=y0+`
varying vec3 vW;
varying vec3 vC;
varying float vT;
void main() {
  vec3 Vn = normalize(cameraPosition - vW);
  vec3 n = normalize(vec3(0.0, 1.0, 0.0) + Vn * 0.5);
  vec3 alb = vC * mix(0.55, 1.08, vT);
  vec3 c = ltSurface(alb, n, vW, mix(0.45, 1.0, vT), 0.7, 0.05, 0.45);
  c = ltAerial(c, vW);
  gl_FragColor = vec4(ltFinish(c), 1.0);
`+a0+`}
`,Aa=`
attribute vec3 aCol;
attribute vec2 aK;
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec2 vK;
varying vec3 vL;
varying vec3 vLN;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vC = aCol;
  vK = aK;
  vL = position;
  vLN = normal;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,Na=`
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec2 vK;
varying vec3 vL;
varying vec3 vLN;
vec2 ldPlane(vec3 p, vec3 n) {
  vec3 a = abs(n);
  if (a.y > a.x && a.y > a.z) return p.xz;
  if (a.x > a.z) return vec2(p.z, p.y);
  return vec2(p.x, p.y);
}
void main() {
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 V = cameraPosition - vW;
  float dist = length(V);
  vec3 Vn = V / max(dist, 0.001);
  float kind = floor(vK.x + 0.5);
  vec2 q = ldPlane(vL, normalize(vLN));
  vec2 fq = fwidth(q);
  float fw = max(max(fq.x, fq.y), 0.0001);
  vec3 alb = vC;
  float rough = 0.8;
  float spec = 0.04;
  float trans = 0.0;
  float hgt = vW.y - vK.y;
  float ao = vK.y > -50.0 ? mix(0.55, 1.0, smoothstep(0.0, 1.4, hgt)) : 1.0;
  float n1 = cmNoise(q * 3.1 + vL.y * 0.7);
  float n2 = cmFbm(q * 0.9 + 3.0);
  float glass = 0.0;
  if (kind < 0.5) {
    float grain = cmNoise(vec2(q.x * 3.0, q.y * 28.0) + n2 * 2.0);
    alb *= 0.78 + 0.32 * mix(grain, 0.5, smoothstep(0.004, 0.02, fw)) + 0.12 * (n2 - 0.5);
    rough = 0.82;
  } else if (kind < 1.5) {
    alb *= 0.9 + 0.12 * n1;
    rough = 0.9;
    trans = 0.45;
  } else if (kind < 2.5) {
    vec2 b = q / vec2(0.22, 0.075);
    float row = floor(b.y);
    b.x += 0.5 * mod(row, 2.0);
    vec2 cell = floor(b);
    vec2 f = fract(b);
    float id = cmHash12(cell + 7.0);
    float mx = min(min(f.x, 1.0 - f.x) * 0.22, min(f.y, 1.0 - f.y) * 0.075);
    float brick = smoothstep(0.004, 0.009, mx);
    float lodb = smoothstep(0.006, 0.03, fw);
    brick = mix(brick, 0.82, lodb);
    vec3 bc = alb * (0.78 + 0.4 * mix(id, 0.5, lodb)) * (0.9 + 0.2 * n2);
    vec3 mortar = vec3(0.32, 0.3, 0.26) * (0.8 + 0.3 * n1);
    alb = mix(mortar, bc, brick);
    float green = smoothstep(0.55, 0.8, n2) * (1.0 - smoothstep(0.0, 1.2, hgt));
    alb = mix(alb, vec3(0.06, 0.08, 0.03), green * 0.6);
    rough = 0.88;
  } else if (kind < 3.5) {
    float chip = smoothstep(0.7, 0.82, cmNoise(q * 9.0 + 1.7));
    alb = mix(alb, vec3(0.3, 0.26, 0.2), chip * 0.5) * (0.93 + 0.1 * n1);
    rough = 0.55;
    spec = 0.12;
  } else if (kind < 4.5) {
    float st = cmNoise(vec2(q.x * 30.0, q.y * 2.5));
    alb *= 0.75 + 0.45 * mix(st, 0.5, smoothstep(0.005, 0.03, fw)) + 0.1 * (n2 - 0.5);
    rough = 0.9;
    trans = 0.2;
  } else if (kind < 5.5) {
    glass = 1.0;
  } else if (kind < 6.5) {
    float st = cmNoise(vec2(q.x * 14.0, q.y * 1.2) + n2);
    alb *= 0.72 + 0.5 * mix(st, 0.5, smoothstep(0.01, 0.05, fw));
    float moss = smoothstep(0.58, 0.78, n2) * (1.0 - smoothstep(4.0, 9.0, hgt));
    alb = mix(alb, vec3(0.07, 0.08, 0.035), moss * 0.6);
    rough = 0.95;
  } else if (kind < 7.5) {
    rough = 0.6;
    spec = 0.06;
    trans = 0.25;
  } else if (kind < 8.5) {
    alb *= 0.85 + 0.2 * n1;
    rough = 0.4;
    spec = 0.25;
  } else if (kind < 9.5) {
    alb *= 0.9 + 0.15 * n1;
    rough = 0.45;
    spec = 0.16;
  } else if (kind < 10.5) {
    float rw = fract(q.y / 0.28);
    float wave = 0.5 + 0.5 * sin(q.x * 6.2831853 / 0.3);
    float lodt = smoothstep(0.01, 0.04, fw);
    alb *= mix(0.75 + 0.3 * wave * smoothstep(0.0, 0.25, rw), 0.88, lodt) * (0.85 + 0.25 * n2);
    alb = mix(alb, vec3(0.08, 0.08, 0.05), smoothstep(0.6, 0.85, n2) * 0.4);
    rough = 0.7;
    spec = 0.08;
  } else {
    float bk = cmNoise(vec2(q.x * 6.0, q.y * 1.5));
    alb *= 0.7 + 0.45 * bk;
    rough = 0.92;
  }
  vec3 c;
  if (glass > 0.5) {
    vec3 R = reflect(-Vn, n);
    R.y = abs(R.y) * 0.8 + 0.05;
    float fr = 0.04 + 0.96 * pow(1.0 - clamp(dot(n, Vn), 0.0, 1.0), 5.0);
    c = mix(alb * 0.25, ltSky(normalize(R)) * 0.7, fr * 0.8 + 0.1) * mix(0.4, 1.0, ltShadow(vW, n));
  } else {
    c = ltSurface(alb, n, vW, ao, rough, spec, trans);
  }
  c = ltAerial(c, vW);
  gl_FragColor = vec4(ltFinish(c), 1.0);
`+a0+`}
`,Pa=y0+`
attribute vec4 aI;
attribute vec4 aC;
attribute vec4 aR;
varying vec3 vW;
varying vec3 vC;
varying vec2 vUv;
varying vec4 vR;
varying float vType;
void main() {
  vec3 toC = cameraPosition - aI.xyz;
  float tl = length(toC);
  toC = toC / max(tl, 0.001);
  vec3 rt0 = cross(vec3(0.0, 1.0, 0.0), toC);
  float rl = length(rt0);
  vec3 rt = rl > 0.001 ? rt0 / rl : vec3(1.0, 0.0, 0.0);
  vec3 up = cross(toC, rt);
  vec2 wd = ldWind(aI.xz, uTime);
  float sw = sin(uTime * 1.4 + aR.w * 31.0) * 0.03;
  vec3 wp = aI.xyz + (rt * position.x + up * position.y) * aI.w;
  wp.xz += (wd * 1.6 + vec2(sw, sw * 0.6)) * aI.w * (0.6 + 0.4 * position.y);
  vC = aC.rgb;
  vType = aC.a;
  vR = aR;
  vUv = uv;
  vW = wp;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`,Da=y0+`
varying vec3 vW;
varying vec3 vC;
varying vec2 vUv;
varying vec4 vR;
varying float vType;
void main() {
  vec2 q = vUv * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  float ty = floor(vType + 0.5);
  float dist = length(cameraPosition - vW);
  float px = dist * 0.0011 / max(length(fwidth(vUv)) * 100.0, 0.0001);
  vec2 sc = ty > 0.5 && ty < 1.5 ? vec2(7.0, 2.2) : vec2(5.0, 5.0);
  if (ty > 2.5) sc = vec2(6.0, 6.0);
  vec2 g = q * sc + vR.w * 13.0;
  float cov = 0.0;
  float shade = 0.0;
  for (int k = 0; k < 2; k++) {
    vec2 gg = g + float(k) * vec2(0.5, 0.37);
    vec2 cid = floor(gg);
    vec2 cf = fract(gg) - 0.5;
    float hh = cmHash12(cid + float(k) * 7.0);
    vec2 o = (vec2(hh, fract(hh * 7.31)) - 0.5) * 0.45;
    vec2 lq = cf - o;
    float a = hh * 6.2831853;
    if (ty > 0.5 && ty < 1.5) a = 1.5708 + (hh - 0.5) * 0.5;
    float ca = cos(a);
    float sa = sin(a);
    lq = vec2(ca * lq.x + sa * lq.y, -sa * lq.x + ca * lq.y);
    vec2 ls = ty > 0.5 && ty < 1.5 ? vec2(0.46, 0.12) : vec2(0.42, 0.24);
    if (ty > 2.5) ls = vec2(0.3, 0.3);
    float fatk = 1.0 + clamp(dist / 120.0, 0.0, 1.0) * 0.8;
    float l = length(lq / (ls * fatk));
    float inside = 1.0 - step(1.0, l);
    float keep = step(r2, 1.0 - 0.45 * hh);
    if (inside * keep > 0.5 && cov < 0.5) { cov = 1.0; shade = hh; }
  }
  if (cov < 0.5) discard;
  vec3 tn = normalize(vR.xyz);
  vec3 Vn = normalize(cameraPosition - vW);
  vec3 n = normalize(tn * 0.8 + Vn * 0.35 + vec3(q.x, q.y, 0.0) * 0.15);
  vec3 alb = vC * (0.72 + 0.55 * shade);
  float lit = clamp(dot(tn, ltSunDir()) * 0.5 + 0.5, 0.0, 1.0);
  float ao = mix(0.45, 1.0, lit) * mix(0.7, 1.0, r2);
  vec3 c = ltSurface(alb, n, vW, ao, 0.7, 0.06, ty > 2.5 ? 0.45 : 0.55);
  c = ltAerial(c, vW);
  gl_FragColor = vec4(ltFinish(c), 1.0);
`+a0+`}
`,Ca=`
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,Ba=`
uniform vec4 uLdBand;
varying vec3 vW;
void main() {
  vec2 d = vW.xz - uLdBand.xy;
  float az = atan(d.x, -d.y);
  float y = vW.y;
  float belt = smoothstep(0.3, 0.62, cmNoise(vec2(az * 9.0, 4.1)));
  float trees = (3.0 + 7.0 * cmNoise(vec2(az * 60.0, 1.3)) + 4.0 * cmNoise(vec2(az * 230.0, 7.7))) * belt;
  float grove = 6.0 * smoothstep(0.55, 0.8, cmNoise(vec2(az * 22.0, 9.4))) * (0.6 + 0.4 * cmNoise(vec2(az * 300.0, 2.2)));
  float dune = 19.0 * smoothstep(0.2, 0.55, az) * (1.0 - smoothstep(1.45, 2.05, az)) * (0.55 + 0.45 * cmNoise(vec2(az * 5.0, 2.0)));
  float h = max(max(trees, grove), dune) + 0.8;
  float tower = 0.0;
  float a0 = -0.665;
  float w0 = 0.0042;
  if (abs(az - a0) < w0 && y < 24.0) tower = 1.0;
  if (y >= 24.0 && y < 46.0 && abs(az - a0) < w0 * 0.85 * (1.0 - (y - 24.0) / 22.0)) tower = 1.0;
  float a1 = 0.93;
  if (abs(az - a1) < 0.0035 && y < 17.0) tower = 1.0;
  if (y >= 17.0 && y < 30.0 && abs(az - a1) < 0.003 * (1.0 - (y - 17.0) / 13.0)) tower = 1.0;
  if (y > h && tower < 0.5) discard;
  float isDune = step(trees + 0.5, dune) * step(grove + 0.5, dune);
  vec3 alb = mix(vec3(0.03, 0.045, 0.035), vec3(0.06, 0.07, 0.04), cmNoise(vec2(az * 400.0, y * 0.3)));
  alb = mix(alb, vec3(0.16, 0.15, 0.12), isDune * (1.0 - tower));
  alb = mix(alb, vec3(0.08, 0.05, 0.04), tower);
  vec3 n = normalize(vec3(-d.x, 0.0, -d.y));
  vec3 c = ltSurface(alb, n, vW, 0.8, 0.9, 0.0, 0.1);
  c = ltAerial(c, vW);
  gl_FragColor = vec4(ltFinish(c), 1.0);
`+a0+`}
`,Ta=`
varying vec3 vW;
varying vec3 vN;
varying vec2 vUv;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,Va=`
varying vec3 vW;
varying vec3 vN;
varying vec2 vUv;
void main() {
  vec2 uv = vUv;
  vec2 st = vec2(uv.x * 46.0 + cmNoise(uv * 9.0) * 3.0, uv.y * 120.0);
  float stroke = cmNoise(vec2(floor(st.x) * 0.37, st.y * 0.05 + floor(st.x) * 1.7));
  float hz = 0.43 + 0.01 * sin(uv.x * 7.0);
  vec3 sky = mix(vec3(0.5, 0.52, 0.55), vec3(0.62, 0.58, 0.46), cmNoise(uv * vec2(6.0, 3.0) + stroke));
  sky = mix(sky, vec3(0.42, 0.48, 0.6), 0.35 * smoothstep(0.6, 1.0, uv.y));
  float band = floor((hz - uv.y) * 38.0 + cmNoise(uv * vec2(3.0, 1.0)) * 2.0);
  float bh = cmHash12(vec2(band, 3.1));
  vec3 fld = bh < 0.45 ? vec3(0.5, 0.05, 0.035) : (bh < 0.65 ? vec3(0.62, 0.42, 0.06) : (bh < 0.8 ? vec3(0.62, 0.6, 0.52) : vec3(0.1, 0.16, 0.06)));
  fld = mix(fld, vec3(0.46, 0.05, 0.04), smoothstep(0.25, 0.0, uv.y));
  fld *= 0.8 + 0.35 * stroke;
  vec3 c = uv.y > hz ? sky : fld;
  float lake = step(0.62, uv.x) * step(uv.y, hz) * step(hz - 0.07 + (uv.x - 0.62) * 0.05, uv.y);
  c = mix(c, vec3(0.32, 0.38, 0.48), lake);
  vec2 mq = uv - vec2(0.2, hz + 0.08);
  float body = step(abs(mq.x), 0.035 - mq.y * 0.12) * step(-0.09, mq.y) * step(mq.y, 0.07);
  float ang = 0.6;
  vec2 r1 = vec2(cos(ang) * mq.x + sin(ang) * (mq.y - 0.07), -sin(ang) * mq.x + cos(ang) * (mq.y - 0.07));
  float sail = (step(abs(r1.x), 0.006) + step(abs(r1.y), 0.006)) * step(length(mq - vec2(0.0, 0.07)), 0.14);
  c = mix(c, vec3(0.05, 0.05, 0.06), clamp(body + sail, 0.0, 1.0));
  float edge = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
  float bare = 1.0 - smoothstep(0.015, 0.05 + 0.03 * cmNoise(uv * 20.0), edge);
  c = mix(c, vec3(0.62, 0.58, 0.5), bare);
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) { n = -n; c = vec3(0.45, 0.4, 0.32); }
  vec3 col = ltSurface(c, n, vW, 1.0, 0.5, 0.08, 0.15);
  col = ltAerial(col, vW);
  gl_FragColor = vec4(ltFinish(col), 1.0);
`+a0+`}
`,qa=y0+`
attribute vec4 aP;
attribute vec4 aQ;
uniform vec4 uLdBurst;
varying vec3 vW;
varying vec3 vC;
varying vec2 vUv;
varying float vType;
varying float vFlap;
void main() {
  float seed = aP.w;
  float ty = floor(aQ.x + 0.5);
  vec3 pos = aP.xyz;
  float size = 0.035;
  float vis = 0.0;
  float spin = 0.0;
  vFlap = 0.0;
  if (ty < 0.5) {
    vec2 dm = aP.xz - uLdMill.xy;
    float dl = length(dm);
    float age = uTime - uGust.x - (0.6 + max(dl - 4.0, 0.0) / 14.0);
    float life = 6.0 + 5.0 * seed;
    vis = step(0.0, age) * step(age, life) * clamp(uGust.y, 0.0, 1.0);
    float a = clamp(age, 0.0, life);
    vec2 drift = uWind.xy * a * (2.0 + 1.6 * aQ.y) + dm / max(dl, 0.001) * a * 0.7;
    float up = 2.6 * (1.0 - exp(-a * 0.9)) * (0.5 + aQ.y) - 0.42 * a;
    pos = vec3(aP.x + drift.x + sin(a * 2.0 + seed * 20.0) * 0.4, aP.y + 0.35 + max(up, -0.3), aP.z + drift.y + cos(a * 1.7 + seed * 13.0) * 0.4);
    spin = a * (2.0 + 3.0 * seed);
  } else if (ty < 1.5) {
    float age = uTime - uLdBurst.z;
    float life = 4.5 + 2.0 * seed;
    vis = step(0.0, age) * step(age, life);
    float a = clamp(age, 0.0, life);
    vec2 o = aQ.zw;
    pos = vec3(uLdBurst.x + o.x * a * 1.1 + uWind.x * a * 1.7, uLdBurst.w + max(2.0 * a * (0.6 + aQ.y) - 0.55 * a * a, -1.1), uLdBurst.y + o.y * a * 1.1 + uWind.y * a * 1.7);
    spin = a * (3.0 + 3.0 * seed);
  } else if (ty < 2.5) {
    float ang = uTime * aQ.w + seed * 6.2831853;
    pos = vec3(aP.x + cos(ang) * aQ.z, aP.y + sin(uTime * 0.3 + seed * 9.0) * 1.5, aP.z + sin(ang) * aQ.z);
    size = 0.32;
    vis = 1.0;
    vFlap = sin(uTime * 7.0 + seed * 40.0);
  } else {
    // butterflies: erratic loops over the beds, hugging the flower heads, with quick wing beats and short glides
    float t = uTime * (0.55 + 0.3 * aQ.y) + seed * 40.0;
    vec2 o = vec2(sin(t * 0.73) * aQ.z + sin(t * 2.9 + seed * 5.0) * 0.35, cos(t * 0.51 + seed * 3.0) * aQ.z * 0.7 + cos(t * 3.7) * 0.3);
    vec2 bp = aP.xz + o;
    float gy = ldGround(bp, ldSD(bp));
    float glide = smoothstep(0.55, 0.8, cmNoise(vec2(t * 0.9, seed * 17.0)));
    pos = vec3(bp.x, gy + 0.5 + 0.22 * sin(t * 1.3) + 0.06 * sin(t * 9.0) * (1.0 - glide), bp.y);
    size = 0.03;
    vis = smoothstep(0.0, 1.0, clamp(uEntrance, 0.0, 1.0));
    vFlap = mix(sin(uTime * 31.0 + seed * 40.0), 0.15, glide);
  }
  vec3 rt = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  float cs = cos(spin);
  float sn = sin(spin);
  vec2 c2 = ty > 1.5 ? position.xy : vec2(cs * position.x - sn * position.y, sn * position.x + cs * position.y * 0.6);
  vec3 wp = pos + (rt * c2.x + up * c2.y) * size * vis;
  vC = ty > 2.5 ? (aQ.x > 3.3 ? vec3(0.55, 0.22, 0.05) : (aQ.x > 3.1 ? vec3(0.66, 0.6, 0.16) : vec3(0.7, 0.68, 0.6))) : (ty > 1.5 ? vec3(0.04, 0.045, 0.05) : ldTulipCol(fract(seed * 7.3)));
  vType = ty;
  vUv = uv;
  vW = wp;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`,_a=y0+`
varying vec3 vW;
varying vec3 vC;
varying vec2 vUv;
varying float vType;
varying float vFlap;
void main() {
  vec2 q = vUv * 2.0 - 1.0;
  if (vType > 2.5) {
    // butterfly seen from above / the side: fore- and hindwings foreshortened by the wing beat, thin dark body
    float wf = 0.18 + 0.82 * abs(vFlap);
    vec2 w = vec2(abs(q.x) / wf, q.y);
    vec2 f1 = (w - vec2(0.5, 0.22)) / vec2(0.5, 0.46);
    vec2 f2 = (w - vec2(0.36, -0.36)) / vec2(0.36, 0.34);
    float fore = step(dot(f1, f1), 1.0);
    float hind = step(dot(f2, f2), 1.0);
    float body = step(abs(q.x), 0.06) * step(abs(q.y), 0.62);
    if (fore + hind + body < 0.5) discard;
    vec3 alb = vC;
    float white = step(0.4, vC.b);
    float yellow = step(0.4, vC.g) * (1.0 - white);
    float tip = step(0.25, f1.x) * step(0.2, f1.y) * fore * (1.0 - yellow);
    float spot = step(length(f1 - vec2(0.05, -0.15)), 0.16) * fore;
    alb = mix(alb, vec3(0.06, 0.055, 0.06), clamp(tip * 0.8 + spot * 0.7 * (1.0 - white * 0.4), 0.0, 1.0));
    alb = mix(alb, vec3(0.05, 0.045, 0.04), body);
    vec3 n = normalize(cameraPosition - vW);
    vec3 c = ltSurface(alb, n, vW, 1.0, 0.7, 0.03, 0.7 * (1.0 - body));
    c = ltAerial(c, vW);
    gl_FragColor = vec4(ltFinish(c), 1.0);
  } else if (vType > 1.5) {
    float k = 0.55 * vFlap;
    float wing = abs(q.y - k * abs(q.x) + 0.1);
    float thick = 0.12 * (1.0 - abs(q.x) * 0.7);
    float bodyB = step(length(q * vec2(3.0, 2.5)), 0.6);
    if (wing > thick && bodyB < 0.5) discard;
    vec3 c = ltAerial(vC * 0.6, vW);
    gl_FragColor = vec4(ltFinish(c), 1.0);
  } else {
    vec2 e = q * vec2(1.0, 1.6);
    if (dot(e, e) > 1.0) discard;
    vec3 n = normalize(cameraPosition - vW);
    vec3 c = ltSurface(vC * (0.85 + 0.2 * q.y), n, vW, 1.0, 0.5, 0.05, 0.8);
    c = ltAerial(c, vW);
    gl_FragColor = vec4(ltFinish(c), 1.0);
  }
`+a0+`}
`;function ko(o=!1){const t=[],e=[],a=[],d=[],l=[],h=(x,n,s,i,f,c,b,z=0,D=0,A=0)=>(t.push(x,n,s),e.push(i,f,c),a.push(b),d.push(z,D,A),t.length/3-1),p=(x,n,s)=>{const i=[];for(let f=0;f<x;f++){i.push([]);for(let c=0;c<n;c++)i[f].push(s(f,c))}for(let f=0;f<x-1;f++)for(let c=0;c<n-1;c++)l.push(i[f][c],i[f][c+1],i[f+1][c],i[f][c+1],i[f+1][c+1],i[f+1][c])};if(o){const x=[0,.5,1],n=5;p(x.length,n+1,(i,f)=>{const c=f/n*qt,b=.0036-9e-4*x[i],z=Math.cos(c),D=Math.sin(c);return h(z*b,x[i],D*b,z,0,D,0,0,0,0)});for(const[i,f,c]of[[.4,.25,.05],[3.25,.21,.044]]){const b=Math.cos(i),z=Math.sin(i),D=-z,A=b,I=[0,.16,.36,.56,.78,1],H=[-1,-.4,.4,1],O=(X,Z)=>{const rt=.006+f*(.22*X+.32*X*X),P=f*(1.3*X-.62*X*X),k=c*Math.pow(Math.max(Math.sin(Math.PI*(.08+.92*X)),0),.7),B=.34*k*Z*Z,J=f*(.22+.64*X),W=f*(1.3-1.24*X),L=Math.hypot(J,W)||1,S=-W/L,N=J/L;return[b*(rt+S*B)+D*Z*k,P+N*B,z*(rt+S*B)+A*Z*k]};p(I.length,H.length,(X,Z)=>{const rt=I[X],P=H[Z],k=.01,B=O(rt,P),J=O(Math.min(1,rt+k),P),W=O(Math.max(0,rt-k),P),L=O(rt,P+k),S=O(rt,P-k),N=[J[0]-W[0],J[1]-W[1],J[2]-W[2]],U=[L[0]-S[0],L[1]-S[1],L[2]-S[2]];let Y=N[1]*U[2]-N[2]*U[1],E=N[2]*U[0]-N[0]*U[2],lt=N[0]*U[1]-N[1]*U[0];E<0&&(Y=-Y,E=-E,lt=-lt);const ft=Math.hypot(Y,E,lt)||1;return h(B[0],B[1],B[2],Y/ft,E/ft,lt/ft,1,Math.max(rt,.002),P,i)})}for(let i=0;i<6;i++){const f=i%2,c=i*Math.PI/3,b=f?3:2;p(5,4,(z,D)=>h(0,.4,0,Math.cos(c),0,Math.sin(c),b,[0,.3,.6,.83,1][z],-1+D*2/3,c))}const s=.0028;for(let i=0;i<3;i++){const f=i/3*qt,c=(i+1)/3*qt,b=(f+c)/2,z=Math.cos(b),D=Math.sin(b),A=h(Math.cos(f)*s,-.008,Math.sin(f)*s,z,0,D,4,0,0),I=h(Math.cos(c)*s,-.008,Math.sin(c)*s,z,0,D,4,0,0),H=h(Math.cos(f)*s,.018,Math.sin(f)*s,z,0,D,4,.8,0),O=h(Math.cos(c)*s,.018,Math.sin(c)*s,z,0,D,4,.8,0);l.push(A,I,H,I,O,H);const X=h(0,.02,0,0,1,0,4,1,0),Z=h(Math.cos(f)*.0045,.019,Math.sin(f)*.0045,0,1,0,4,1,0),rt=h(Math.cos(b)*.002,.0175,Math.sin(b)*.002,0,1,0,4,1,0);l.push(X,Z,rt)}for(let i=0;i<6;i++){const f=(i+.5)/6*qt,c=Math.cos(f),b=Math.sin(f),z=.0058,D=.0011,A=-b*D,I=c*D,H=h(c*z-A,.004,b*z-I,c,0,b,4,.5,1),O=h(c*z+A,.004,b*z+I,c,0,b,4,.5,1),X=h(c*z*1.15-A,.016,b*z*1.15-I,c,0,b,4,.5,1),Z=h(c*z*1.15+A,.016,b*z*1.15+I,c,0,b,4,.5,1);l.push(H,O,X,O,Z,X)}}else{for(const[n,s]of[[1,0],[0,1]]){const i=s,f=n,c=h(-.0045*n,0,-.0045*s,i,0,f,0),b=h(.0045*n,0,.0045*s,i,0,f,0),z=h(-.0045*n*.7,1,-.0045*s*.7,i,0,f,0),D=h(.0045*n*.7,1,.0045*s*.7,i,0,f,0);l.push(c,b,z,b,D,z)}for(const[n,s,i]of[[.4,.24,.048],[3.2,.2,.042]]){const f=Math.cos(n),c=Math.sin(n),b=-c,z=f,D=U=>{const Y=.008+s*.42*U,E=s*(1.25*U-.45*U*U);return[f*Y,E,c*Y]},A=Math.hypot(.5,.85),I=-f*.5/A,H=.85/A,O=-c*.5/A,X=D(0),Z=D(.5),rt=D(1),P=i*.35,k=i,B=h(X[0]-b*P,X[1],X[2]-z*P,I,H,O,1,0,-1,n),J=h(X[0]+b*P,X[1],X[2]+z*P,I,H,O,1,0,1,n),W=h(Z[0]-b*k,Z[1]-k*.3,Z[2]-z*k,I-b*.3,H,O-z*.3,1,.5,-1,n),L=h(Z[0],Z[1]+.004,Z[2],I,H,O,1,.5,0,n),S=h(Z[0]+b*k,Z[1]-k*.3,Z[2]+z*k,I+b*.3,H,O+z*.3,1,.5,1,n),N=h(rt[0],rt[1],rt[2],I,H,O,1,1,0,n);l.push(B,W,L,B,L,J,J,L,S,W,N,L,L,N,S)}for(let n=0;n<6;n++){const s=n%2,i=n*Math.PI/3,f=s?3:2,c=Math.cos(i)*.02,b=Math.sin(i)*.02,z=h(0,.4,0,c,0,b,f,0,0,i),D=h(c,.43,b,c,0,b,f,.5,-1,i),A=h(c,.43,b,c,0,b,f,.5,0,i),I=h(c,.43,b,c,0,b,f,.5,1,i),H=h(c,.46,b,c,0,b,f,1,0,i);l.push(z,D,A,z,A,I,D,H,A,A,H,I)}}const y=new so;return y.setAttribute("position",new m0(t,3)),y.setAttribute("normal",new m0(e,3)),y.setAttribute("aPart",new m0(a,1)),y.setAttribute("aA",new m0(d,3)),y.setIndex(l),y}function Xe(o,t,e,a){const d=new so;return d.setAttribute("position",new m0([o,e,0,t,e,0,o,a,0,t,a,0],3)),d.setAttribute("normal",new m0([0,0,1,0,0,1,0,0,1,0,0,1],3)),d.setAttribute("uv",new m0([0,0,1,0,0,1,1,1],2)),d.setIndex([0,1,2,1,3,2]),d}function Ia(){const o=[],t=[];for(let a=0;a<4;a++){const d=a*qt/4+.35,l=Math.cos(d),h=Math.sin(d),p=.06+.05*a,y=.016;o.push(-y*h,0,y*l,y*h,0,-y*l,l*p,1,h*p);for(let x=0;x<3;x++)t.push(l,.3,h)}const e=new so;return e.setAttribute("position",new m0(o,3)),e.setAttribute("normal",new m0(t,3)),e.setIndex([0,1,2,3,4,5,6,7,8,9,10,11]),e}function Ra(o,t){const e=new Float32Array(o*t*2);for(let a=0,d=0;a<t;a++)for(let l=0;l<o;l++)e[d++]=l,e[d++]=a;return new fe(e,2)}function Lo(o,t=1,e=!0){const a=new _e(()=>o),d=new _e,l=P=>P.premultiply(new Te().makeScale(t,t,t)),h=ot.r0,p=ot.r1,y=ot.h,x=2.4,n=(P,k,B,J)=>a.add(P,l(k),B,J,0,null,o),s=(P,k,B,J,W=g.wood)=>a.beam(P.map(L=>L*t),k.map(L=>L*t),B*t,J,W),i=(P,k,B,J,W)=>s(P,k,B,J,W);n(new pt(4.12,4.3,x,8,2),_(0,x/2,0,Math.PI/8),w.brick,g.brick),n(new pt(4.36,4.4,.22,8,1),_(0,.11,0,Math.PI/8),w.brickDark,g.brick),n(new pt(4.33,4.33,.16,8,1),_(0,x,0,Math.PI/8),w.woodDark,g.wood),n(new pt(p,h,y-x,8,e?10:3,!0),_(0,x+(y-x)/2,0,Math.PI/8),w.thatch,g.thatch);for(let P=0;P<8;P++){const k=P/8*qt,B=Math.cos(k),J=Math.sin(k);i([B*(h+.05),x,J*(h+.05)],[B*(p+.05),y,J*(p+.05)],.17,w.woodDark,g.wood)}for(const P of e?[4.4,6.4,8.6]:[6.4]){const k=p0(h,p,(P-x)/(y-x))+.035;n(new pt(k,k+.02,.1,8,1,!0),_(0,P,0,Math.PI/8),w.thatch2,g.thatch)}n(new pt(p+.14,p+.14,.34,16,1),_(0,y+.1,0),w.woodDark,g.wood),n(new e0(1,e?18:10,e?8:5,0,qt,0,Math.PI/2),_(0,y+.22,-.2,0,2.5,2.05,3.15),w.thatch2,g.thatch),n(new tt(5.1,.36,.22),_(0,y+.36,2.88),w.green,g.paint),n(new tt(2.7,1.05,.14),_(0,y+1.02,2.92),w.green,g.paint),n(new tt(2.3,.12,.15),_(0,y+.77,3),w.white,g.paint),n(new tt(1.2,.5,.16),_(0,y+1.45,2.95),w.white,g.paint);const f=[0,ot.hubY,ot.hubOff];i([0,y+1,1.2],f,.52,w.woodDark,g.wood);const c=ot.stageY,b=ot.stageR,z=Math.min(p0(h,p,(c-x)/(y-x))-.05,4.2),D=new ho(z,b,48,1);D.rotateX(-Math.PI/2),n(D,_(0,c+.11,0),w.wood,g.wood);const A=new ho(z,b,32,1);if(A.rotateX(Math.PI/2),n(A,_(0,c-.11,0),w.woodDark,g.wood),n(new pt(b,b,.22,48,1,!0),_(0,c,0),w.woodDark,g.wood),e)for(let P=0;P<40;P++){const k=P/40*qt;s([Math.cos(k)*z,c+.125,Math.sin(k)*z],[Math.cos(k)*b,c+.125,Math.sin(k)*b],.025,w.woodDark)}const I=e?28:16;for(let P=0;P<I;P++){const k=P/I*qt,B=Math.cos(k),J=Math.sin(k),W=(P+1)/I*qt,L=Math.cos(W),S=Math.sin(W),N=b-.08;s([B*N,c+.1,J*N],[B*N,c+1.05,J*N],.075,w.woodDark),s([B*N,c+1.05,J*N],[L*N,c+1.05,S*N],.065,w.woodDark),e&&s([B*N,c+.58,J*N],[L*N,c+.58,S*N],.035,w.woodDark),P%2===0&&s([B*(b-.45),c-.1,J*(b-.45)],[B*4.32,.9,J*4.32],.14,w.woodDark)}const H=-.46+Math.PI/2,O=(P,k,B,J,W,L,S,N=.12)=>{const U=Math.cos(P),Y=Math.sin(P);n(new tt(J,W,N),_(U*k,B,Y*k,Math.PI/2-P),L,S)};O(H,4.26,1.06,1.25,2,w.green,g.paint),O(H,4.3,2.14,1.5,.15,w.white,g.paint),O(H,4.31,1.06,.06,1.9,w.white,g.paint),O(H+.05,3.98,c+1.05,1,1.8,w.green,g.paint);for(const[P,k]of[[H+1.4,6.2],[H-1.1,8.3],[H+2.6,4.6],[H-2.4,7.1]]){const B=p0(h,p,(k-x)/(y-x))+.07;O(P,B,k,.78,.68,w.white,g.paint),O(P,B+.025,k,.58,.5,w.glass,g.glass),e&&(O(P,B+.04,k,.04,.5,w.white,g.paint),O(P,B+.04,k,.58,.035,w.white,g.paint))}s([0,y+.5,-2.6],[0,c+1.4,-(b+.35)],.3,w.woodDark),s([0,y+.9,-1.4],[.9,c+2.5,-(b-.1)],.14,w.woodDark),s([0,y+.9,-1.4],[-.9,c+2.5,-(b-.1)],.14,w.woodDark),s([-.6,c+1.7,-(b-.3)],[.6,c+1.7,-(b-.3)],.12,w.woodDark);const X=new Be(.95,.06,5,e?24:12);X.rotateY(Math.PI/2),n(X,_(.38,c+1.25,-(b+.45)),w.woodDark,g.wood);for(let P=0;P<4;P++){const k=P/4*Math.PI,B=-(b+.45),J=c+1.25;s([.38,J+Math.sin(k)*.95,B+Math.cos(k)*.95],[.38,J-Math.sin(k)*.95,B-Math.cos(k)*.95],.05,w.woodDark)}s([-1.4,y+.3,1.6],[-3.1,c+1.6,3.4],.16,w.woodDark),s([-3.1,c+1.6,3.4],[-3.15,c+.2,3.5],.025,w.rope,g.cloth);const Z=ot.R,rt=-100;d.add(new pt(.42,.46,.75,12),_(0,0,.05,0,t,t,t,Math.PI/2),w.iron,g.iron,0,null,rt);for(let P=0;P<4;P++){const k=_(0,0,0,0,t,t,t,0,P*Math.PI/2),B=(W,L,S,N)=>d.add(W,k.clone().multiply(L),S,N,0,null,rt);B(new tt(Z+.4,.27,.27),_((Z+.4)/2-.4,0,.18),w.woodDark,g.wood),B(new tt(Z-1.6,.09,.09),_((Z+1.6)/2,-2.1,0),w.woodPale,g.wood),B(new tt(Z-1.6,.08,.08),_((Z+1.6)/2,-.3,.04),w.woodPale,g.wood),B(new tt(Z-1.8,.32,.04),_((Z+1.8)/2,.32,.1),w.wood,g.wood);const J=e?15:7;for(let W=0;W<J;W++){const L=1.7+(Z-1.75)*W/(J-1);B(new tt(.06,1.95,.05),_(L,-1.2,.02),w.woodPale,g.wood)}if(e)for(const W of[-.75,-1.2,-1.65])B(new tt(Z-1.75,.03,.03),_((Z+1.75)/2,W,.05),w.woodPale,g.wood);if(P===0||P===2){const W=new Wo(Z-1.8,1.78,e?8:4,3),L=W.attributes.position;for(let S=0;S<L.count;S++)L.setZ(S,-.05-.13*Math.sin(Math.PI*(L.getY(S)/1.78+.5))*(.6+.4*Math.sin(Math.PI*(L.getX(S)/(Z-1.8)+.5))));W.computeVertexNormals(),B(W,_((Z+1.8)/2,-1.2,0),w.sailcloth,g.cloth)}else B(new pt(.11,.11,Z-2,8),_((Z+2)/2,-2,-.06,0,1,1,1,0,Math.PI/2),w.sailcloth,g.cloth),B(new tt(.02,.9,.02),_(Z-.6,-1.5,-.04,0,1,1,1,0,.3),w.rope,g.cloth)}return{body:a,sails:d,hubLocal:f.map(P=>P*t)}}function Ga(o,t,e,a,d,l){const h=Ft(t,e),p=_(t,h,e,a,d,d,d);o.add(new pt(2.2,4,10.5,8,1),p.clone().multiply(_(0,5.25,0)),w.thatch,g.thatch,0,null,h),o.add(new e0(1,8,4,0,qt,0,Math.PI/2),p.clone().multiply(_(0,10.5,0,0,2.3,1.9,2.9)),w.thatch2,g.thatch,0,null,h),o.add(new pt(5.6,5.6,.25,12,1),p.clone().multiply(_(0,3,0)),w.woodDark,g.wood,0,null,h);for(let y=0;y<4;y++){const x=p.clone().multiply(_(0,11.4,3,0,1,1,1,0,l+y*Math.PI/2));o.add(new tt(7.6,.24,.24),x.clone().multiply(_(3.6,0,0)),w.woodDark,g.wood,0,null,h),o.add(new tt(5.6,1.8,.05),x.clone().multiply(_(4.4,-1.1,0)),y%2?w.woodPale:w.sailcloth,y%2?g.wood:g.cloth,0,null,h)}}function U0(o,t,e,a,d,l={}){const h=Ft(t,e),p=_(t,h,e,a),y=l.woman!==!1,x=l.bend||0,n=l.pose||"hang",s=l.dress||(y?w.dress:w.coat),i=(A,I,H,O,X=0)=>o.add(A,I,H,O,X,d,h);for(const A of[-1,1])i(new e0(.06,7,4),p.clone().multiply(_(A*.1,.045,.05,0,.9,.7,2)),w.clog,g.wood);if(y){for(const A of[-1,1])o.cyl([A*.09,.06,0],[A*.09,.3,0],.04,.045,w.dress2,g.cloth,p);i(new pt(.17,.34,.8,14,2),p.clone().multiply(_(0,.5,0)),s,g.cloth,.08),i(new tt(.38,.64,.025),p.clone().multiply(_(0,.54,.23,0,1,1,1,-.24)),l.apron||w.apron,g.cloth)}else for(const A of[-1,1])o.cyl([A*.1,.06,0],[A*.1,.88,0],.075,.088,l.legs||w.trousers,g.cloth,p);const f=p.clone().multiply(_(0,.86,0,0,1,1,1,x)),c=(A,I,H,O=0,X=1,Z=1,rt=1,P=0,k=0)=>f.clone().multiply(_(A,I,H,O,X,Z,rt,P,k)),b=l.top||s;if(i(new pt(.15,.165,.56,12,1),c(0,.28,0,0,1,1,.78),b,g.cloth,.08),i(new e0(.16,10,6),c(0,.55,0,0,1.08,.42,.76),b,g.cloth),o.cyl([0,.58,0],[0,.68,.01],.045,.04,w.skin,g.skin,f),i(new e0(.1,12,9),c(0,.77,.015,0,.92,1.1,1),w.skin,g.skin),i(new e0(.02,5,4),c(0,.76,.11),w.skin,g.skin),y){i(new e0(.113,12,7,0,qt,0,Math.PI*.56),c(0,.8,-.012,0,1,1.02,1.04),w.cap,g.cloth);for(const A of[-1,1])i(new tt(.02,.09,.07),c(A*.1,.74,.01,0,1,1,1,0,A*.15),w.cap,g.cloth)}else l.hat?(i(new pt(.2,.2,.015,14,1),c(0,.85,0),w.straw,g.straw),i(new pt(.1,.11,.1,12,1),c(0,.9,0),w.straw,g.straw)):(i(new pt(.11,.115,.06,12,1),c(0,.865,-.005),l.capC||w.coat2,g.cloth),i(new tt(.15,.012,.08),c(0,.84,.11,0,1,1,1,.2),l.capC||w.coat2,g.cloth));const z=y?b:s,D=(A,I,H)=>{const O=[A*.19,.5,0];o.cyl(O,I,.05,.045,z,g.cloth,f),o.cyl(I,H,.042,.036,z,g.cloth,f),i(new e0(.035,6,5),f.clone().multiply(_(H[0],H[1],H[2])),w.skin,g.skin)};for(const A of[-1,1])n==="reach"?D(A,[A*.17,.26,.17],[A*.09,.06,.36]):n==="basket"&&A<0?D(A,[A*.23,.26,.06],[A*.2,.2,.26]):n==="hip"?D(A,[A*.33,.3,-.04],[A*.17,.12,.06]):n==="spade"&&A>0?D(A,[A*.26,.62,.08],[A*.12,.74,.05]):n==="push"?D(A,[A*.22,.3,.2],[A*.25,.1,.42]):D(A,[A*.21,.23,.02],[A*.2,-.02,.06]);if(n==="basket"){const A=f.clone().multiply(_(-.22,.02,.28));i(new pt(.17,.13,.17,12,1,!0),A,w.straw,g.straw),i(new Be(.15,.012,4,12,Math.PI),A.clone().multiply(_(0,.08,0,Math.PI/2)),w.straw,g.straw);for(let I=0;I<9;I++)i(new e0(.035,5,4),A.clone().multiply(_((d()-.5)*.2,.08,(d()-.5)*.2)),nt(Ie[I%5]),g.cloth)}return n==="spade"&&(o.cyl([.12,.74,.05],[.1,1.3,-.5],.018,.018,w.woodPale,g.wood,f),i(new tt(.17,.26,.02),f.clone().multiply(_(.095,1.38,-.62,0,1,1,1,-.75)),w.iron,g.iron)),h}function Z0(o,t,e,a,d,l,h,p,y,x,n,s,i=0){const f=Co;for(let c=0;c<y;c++){let b,z,D,A;do b=t()*2-1,z=t()*2-1,D=t()*2-1,A=b*b+z*z+D*D;while(A>1||A<.15);const I=1/Math.sqrt(A),H=_0(.5+.5*(b*f[0]+z*f[1]+D*f[2])*I),O=x.clone().lerp(n,_0(H*.75+.25*t()));o.push([e+b*l,a+z*h,d+D*p,s*(.7+.6*t()),O.r,O.g,O.b,i,b*I,z*I,D*I,t()])}}async function Oa(o){const t=o.shared,e=async()=>{typeof o.yieldFrame=="function"&&await o.yieldFrame()},a=typeof o.random=="function"?o.random(1886):(()=>{let r=1886;return()=>(r=r*1664525+1013904223>>>0,r/4294967296)})(),d=new De;d.name="tulip-land";const l={tris:0,draws:0},h=Ft(ot.x,ot.z),p={uLdField:{value:null},uLdFieldBox:{value:new W0(gt.x0,gt.z0,1/gt.w,1/gt.d)},uLdRingA:{value:new W0(0,-Ht.A.ahead[0],Ht.A.R,Ht.A.fade)},uLdRingA0:{value:new W0(0,-Ht.A0.ahead[0],Ht.A0.R,Ht.A0.fade)},uLdRingB:{value:new W0(0,-Ht.B.ahead[0],Ht.B.R,Ht.B.fade)},uLdRingG:{value:new W0(0,-Ht.G.ahead[0],Ht.G.R,Ht.G.fade)},uLdWalk:{value:new W0(0,0,0,.6)},uLdMill:{value:new W0(ot.x,ot.z,h,0)}},y=(r,u,m={},F={})=>te(Ze,o,Object.assign({uniforms:Object.assign({},p,m),vertexShader:r,fragmentShader:u},F)),x=(r,u,m,F={})=>{const M=new $o(r,u);M.name=m,F.caster&&(M.userData.ltCaster=!0),F.noReflect&&(M.userData.noReflect=!0),F.cull===!1&&(M.frustumCulled=!1),(F.parent||d).add(M);const C=r.index?r.index.count/3:r.attributes.position.count/3;return l.tris+=C*(r.isInstancedBufferGeometry?r.instanceCount:1),l.draws++,M},n=new Uint8Array(gt.n*gt.n*4),s=new Float32Array(gt.n*gt.n),i=new Float32Array(gt.n*gt.n),f=new Float32Array(gt.n*gt.n);{const u=gt.w/gt.n,m=gt.d/gt.n,F=Math.hypot(u,m)*8*.5+.01;for(let M=0;M<gt.n;M+=8){for(let C=0;C<gt.n;C+=8){const K=gt.x0+(C+4)*u,G=gt.z0+(M+8*.5)*m,Q=Fe(K,G),q=We(K,G),vt=Ae(K,G),v=Math.abs(Q)>Yt.w+F,T=q>Yt.p+F,$=Math.abs(vt)>Yt.c+F;for(let at=M;at<M+8;at++){const it=gt.z0+(at+.5)*m;for(let et=C;et<C+8;et++){const ct=gt.x0+(et+.5)*u,wt=at*gt.n+et,St=v?Q>0?Yt.w:-8:$e(Fe(ct,it)),xt=T?Yt.p:Ye(We(ct,it)),It=$?vt>0?Yt.c:-8:Ke(Ae(ct,it));s[wt]=St,i[wt]=xt,f[wt]=It;const Jt=wt*4;n[Jt]=Math.round(_0(St/16+.5)*255),n[Jt+1]=Math.round(_0(xt/16)*255),n[Jt+2]=Math.round(_0(It/16+.5)*255),n[Jt+3]=255}}}(M&63)===56&&await e()}}const c=(r,u)=>{const m=Math.floor((r-gt.x0)/gt.w*gt.n),F=Math.floor((u-gt.z0)/gt.d*gt.n);if(m>=1&&F>=1&&m<gt.n-1&&F<gt.n-1){const M=F*gt.n+m,C=s[M],K=i[M],G=f[M];return[Math.abs(C)>=Yt.w-2?C>0?Yt.w:-8:$e(Fe(r,u)),K>=Yt.p-2?Yt.p:Ye(We(r,u)),Math.abs(G)>=Yt.c-2?G>0?Yt.c:-8:Ke(Ae(r,u))]}return[$e(Fe(r,u)),Ye(We(r,u)),Ke(Ae(r,u))]},b=(r,u)=>{const m=c(r,u);let F=ve(r,u,m[0],m[1])-no(r,u,m[0],m[1],m[2]);return Number.isFinite(F)||(F=0),Ro(r,u)&&(F=Math.max(F,Nt.y)),F},z=new Go(n,gt.n,gt.n,Oo,Ho);z.minFilter=vo,z.magFilter=vo,z.wrapS=z.wrapT=Uo,z.generateMipmaps=!1,z.needsUpdate=!0,p.uLdField.value=z;const D=(r,u,m,F,M)=>{const C=[];for(let q=-u;q<=u+1e-6;q+=1)C.push(q);for(let q=u+2.5;q<=m+1e-6;q+=2.5)C.push(q,-q);let K=2.5,G=m;for(;G<F;)K*=1.12,G=Math.min(F,G+K),C.push(G,-G);for(const q of M)C.push(q-r);C.sort((q,vt)=>q-vt);const Q=[];for(const q of C)(!Q.length||q-Q[Q.length-1]>.08)&&Q.push(q);return Q.map(q=>q+r)},A=[];for(let r=Math.ceil((ee-o0.vfade1+T0)/M0);r*M0-T0<=ee+o0.vfade1;r++){const u=r*M0-T0;for(const m of[-1.3,-.95,-.72,-.5,-.3,-.12,0,.12,.3,.5,.72,.95,1.3])A.push(u+m)}const I=D(xa,50,150,2e3,[]),H=D(ee,50,150,2e3,A),O=I.length,X=H.length,Z=new Float32Array(O*X*3),rt=new Float32Array(O*X*3);for(let r=0;r<X;r++){for(let u=0;u<O;u++){const[m,F]=wa(I[u],H[r]),M=(r*O+u)*3,C=c(m,F),K=C[0],G=C[1],Q=C[2];let q=ve(m,F,K,G)-no(m,F,K,G,Q);Number.isFinite(q)||(q=0),Z[M]=m,Z[M+1]=q,Z[M+2]=F,rt[M]=K,rt[M+1]=G,rt[M+2]=Q}(r&31)===31&&await e()}const P=new Uint32Array((O-1)*(X-1)*6);for(let r=0,u=0;r<X-1;r++)for(let m=0;m<O-1;m++){const F=r*O+m,M=F+1,C=F+O,K=C+1;P[u++]=F,P[u++]=C,P[u++]=M,P[u++]=M,P[u++]=C,P[u++]=K}await e();const k=new Fo;k.setAttribute("position",new He(Z,3)),k.setAttribute("aF",new He(rt,3)),k.setIndex(new He(P,1)),k.computeVertexNormals(),await e();{const r=k.attributes.normal.array;for(let u=0;u<r.length;u+=3)(!(Math.abs(r[u])+Math.abs(r[u+1])+Math.abs(r[u+2])>0)||!Number.isFinite(r[u]+r[u+1]+r[u+2]))&&(r[u]=0,r[u+1]=1,r[u+2]=0)}if(await e(),k.computeBoundingSphere(),k.attributes.normal.array[1+3*(Math.floor(X/2)*O+Math.floor(O/2))]<0){for(let u=0;u<P.length;u+=3){const m=P[u+1];P[u+1]=P[u+2],P[u+2]=m}k.index.needsUpdate=!0,k.computeVertexNormals()}x(k,y(Ma,ka),"tulip-land-ground",{cull:!1}),await e();const B=(r,u,m,F,M,C,K={})=>(r.setAttribute("aG",Ra(u.N[0],u.N[1])),r.instanceCount=u.N[0]*u.N[1],x(r,y(m,F,Object.assign({uLdLat:{value:new W0(u.N[0],u.N[1],u.sp[0],u.sp[1])}},K),{side:re}),M,Object.assign({cull:!1},C)));B(ko(!0),Ht.A0,zo,Mo,"tulip-land-tulips-fine",{noReflect:!0},{uLdRingT:p.uLdRingA0,uLdRingH:p.uLdRingA0,uLdMode:{value:1}}),await e(),B(ko(!1),Ht.A,zo,Mo,"tulip-land-tulips-3d",{noReflect:!0},{uLdRingT:p.uLdRingA,uLdRingH:p.uLdRingA0,uLdMode:{value:0}}),B(Xe(-.5,.5,0,1),Ht.B,La,Sa,"tulip-land-tulips-cards",{}),B(Ia(),Ht.G,Fa,Wa,"tulip-land-grass",{noReflect:!0}),await e();const J=y(Aa,Na,{},{side:re}),W=_(ot.x,h,ot.z,ot.yaw),L=Lo(h,1,!0),S=L.body.geometry();S.applyMatrix4(W),x(S,J,"tulip-land-mill",{caster:!0});const N=new De;N.name="tulip-land-mill-sail-pivot",N.position.set(ot.hub[0],ot.hub[1]+h,ot.hub[2]),N.rotation.y=ot.yaw,d.add(N);const U=x(L.sails.geometry(),J,"tulip-land-mill-sails",{caster:!0,parent:N}),Y=Ft(Rt.x,Rt.z),E=Lo(Y,Rt.s,!1),lt=E.body.geometry();lt.applyMatrix4(_(Rt.x,Y,Rt.z,Rt.yaw)),x(lt,J,"tulip-land-mill-2",{caster:!0});const ft=new De,Dt=E.hubLocal;ft.position.set(Rt.x+Math.sin(Rt.yaw)*Dt[2],Y+Dt[1],Rt.z+Math.cos(Rt.yaw)*Dt[2]),ft.rotation.y=Rt.yaw,d.add(ft);const Bt=x(E.sails.geometry(),J,"tulip-land-mill-2-sails",{caster:!0,parent:ft});Bt.rotation.z=Rt.rot0;const _t=(r,u,m,F)=>new k0(u,m,F).applyMatrix4(r),n0=-.46+Math.PI/2,Tt=_t(W,Math.cos(n0)*5.4,0,Math.sin(n0)*5.4),Vt=Math.atan2(Tt.z-ot.z,Tt.x-ot.x);await e();const V=new _e(b),Gt=[],ut=[],r0=[];{const r=ot.x+7.4,u=ot.z-4.2,m=Ft(r,u),F=_(r,m,u,ot.yaw+.3),M=(et,ct,wt,St=0,xt=1,It=1,Jt=1)=>F.clone().multiply(_(et,ct,wt,St,xt,It,Jt));V.add(new tt(3.4,2.4,3),M(0,1.2,0),w.brick,g.brick);const C=new pt(.01,2.62,1.6,4,1);C.rotateY(Math.PI/4),V.add(C,M(0,3.2,0,0,1,1,.86),w.tile,g.tile),V.add(new tt(.9,1.7,.08),M(.6,.85,1.52),w.green,g.paint),V.add(new tt(.62,.52,.06),M(-.9,1.5,1.52),w.white,g.paint),V.add(new tt(.46,.36,.07),M(-.9,1.5,1.53),w.glass,g.glass),r0.push({type:"circle",center:[r,u],radius:2.35,top:m+2.4});const K=Ft(Tt.x,Tt.z),G=_(Tt.x,K,Tt.z,-Vt);for(let et=0;et<3;et++)V.add(new e0(.3,8,6),G.clone().multiply(_(.3+et*.45,.28+(et===1?.05:0),1.2+et%2*.2,0,.75,.95,.55)),w.sack,g.cloth,.08,a);const Q=Vt+.9,q=ot.x+Math.cos(Q)*6.9,vt=ot.z+Math.sin(Q)*6.9,v=ot.x+Math.cos(Q)*6.25,T=ot.z+Math.sin(Q)*6.25,$=Ft(q,vt),at=-Math.sin(Q)*.25,it=Math.cos(Q)*.25;for(const et of[-1,1])V.beam([q+at*et,$,vt+it*et],[v+at*et,h+ot.stageY+1.1,T+it*et],.06,w.woodPale,g.wood);for(let et=1;et<10;et++){const ct=et/10,wt=p0(q,v,ct),St=p0(vt,T,ct),xt=p0($,h+ot.stageY+1.1,ct);V.beam([wt-at,xt,St-it],[wt+at,xt,St+it],.035,w.woodPale,g.wood)}}{const r=Math.round(Mt.L/.36);for(let u=0;u<r;u++){const m=(u+.5)/r,F=Mt.ax+Mt.ux*Mt.L*m,M=Mt.az+Mt.uz*Mt.L*m;V.add(new tt(Nt.w*2,.07,.31),_(F,Nt.y-.035,M,Mt.yaw+(a()-.5)*.02),w.woodPale,g.wood,.15,a)}for(const u of[.04,.5,.97])for(const m of[-1,1]){const F=Mt.ax+Mt.ux*Mt.L*u+Mt.uz*m*(Nt.w-.1),M=Mt.az+Mt.uz*Mt.L*u-Mt.ux*m*(Nt.w-.1);V.add(new pt(.09,.1,1.9,7),_(F,Nt.y-.7,M),w.woodDark,g.wood)}for(const u of[-1,1])V.beam([Mt.ax+Mt.uz*u*(Nt.w-.1),Nt.y-.12,Mt.az-Mt.ux*u*(Nt.w-.1)],[Nt.b[0]+Mt.uz*u*(Nt.w-.1),Nt.y-.12,Nt.b[1]-Mt.ux*u*(Nt.w-.1)],.1,w.woodDark,g.wood);V.add(new pt(.11,.12,1,8),_(Nt.b[0]+.5,Nt.y+.3,Nt.b[1]),w.woodDark,g.wood),V.add(new Be(.13,.02,4,10),_(Nt.b[0]+.5,Nt.y+.55,Nt.b[1],0,1,1,1,Math.PI/2),w.rope,g.cloth)}{const r=i0.x,u=i0.z,m=Ft(r,u),F=_(r,m,u,i0.yaw),M=(q,vt,v,T=0,$=0,at=0)=>F.clone().multiply(_(q,vt,v,T,1,1,1,$,at));for(const[q,vt]of[[-.42,.25],[.42,.25],[0,-.55]])V.beam([q,0,vt],[q*.2,1.75,vt*.15-.05],.035,w.wood,g.wood,F);V.add(new tt(1,.04,.08),M(0,.78,.12),w.wood,g.wood),V.add(new tt(.98,.78,.025),M(0,1.2,.09,0,-.1),w.canvasBack,g.cloth),V.add(new tt(.06,.05,.1),M(0,1.62,.1),w.wood,g.wood),V.beam([0,1.7,-.07],[.15,0,-1.05],.012,w.rope,g.cloth,F),V.add(new tt(.05,.4,.05),M(.15,.12,-1.07),w.woodDark,g.wood);const C=_(r+.9,m,u+.9,0);V.beam([0,0,0],[-.35,2.3,-.55],.03,w.woodPale,g.wood,C);const K=new jo(1.15,.42,16,1,!0);V.add(K,C.clone().multiply(_(-.37,2.36,-.58,0,1,1,1,-.28,.12)),w.white,g.cloth);for(let q=0;q<8;q++){const vt=q/8*qt,v=C.clone().multiply(_(-.37,2.36,-.58,0,1,1,1,-.28,.12));V.beam([0,.2,0],[Math.cos(vt)*1.13,-.2,Math.sin(vt)*1.13],.012,w.woodDark,g.wood,v)}V.add(new tt(.34,.04,.3),M(-.1,.46,.95),w.sailcloth,g.cloth);for(const q of[-1,1])V.beam([q*.15-.1,0,.82],[-q*.15-.1,.45,1.08],.025,w.wood,g.wood,F);V.add(new tt(.42,.09,.3),M(.55,.05,.75,.4),w.woodDark,g.wood),V.add(new tt(.4,.015,.28),M(.55,.1,.75,.4),w.woodPale,g.paint);const G=new pt(.16,.16,.01,14,1);V.add(G,M(.5,.115,.72,.4,0,0),w.woodPale,g.paint);for(let q=0;q<6;q++)V.add(new e0(.018,5,3),M(.42+.03*q,.125,.66+.02*(q%2),0,0,0),nt(["#c0281e","#dcae1e","#e8e4da","#2a4a9a","#a51c2c","#3a6a3a"][q]),g.paint);for(let q=0;q<4;q++)V.beam([.38+q*.03,.11,.86],[.5+q*.03,.115,.92],.008,w.woodDark,g.wood,F);const Q=new Wo(.92,.73);Q.applyMatrix4(M(0,1.2,.104,0,-.1)),x(Q,y(Ta,Va,{},{side:re}),"tulip-land-easel-canvas",{caster:!0,noReflect:!0})}{const r=Ft(w0.x,w0.z),u=_(w0.x,r,w0.z,w0.yaw),m=(M,C,K,G=0,Q=0,q=0)=>u.clone().multiply(_(M,C,K,G,1,1,1,Q,q));V.add(new tt(.75,.05,1),m(0,.42,0,0,.12),w.wood,g.wood);for(const M of[-1,1])V.add(new tt(.04,.3,1),m(M*.37,.56,0,0,.12,M*.12),w.wood,g.wood);V.add(new tt(.75,.3,.04),m(0,.6,.5,0,.12-.3),w.wood,g.wood),V.add(new tt(.75,.3,.04),m(0,.52,-.5,0,.12),w.wood,g.wood);const F=new Be(.24,.04,5,16);F.rotateY(Math.PI/2),V.add(F,m(0,.26,.62),w.woodDark,g.wood);for(let M=0;M<6;M++){const C=M/6*Math.PI;V.beam([0,.26+Math.sin(C)*.22,.62+Math.cos(C)*.22],[0,.26-Math.sin(C)*.22,.62-Math.cos(C)*.22],.02,w.woodDark,g.wood,u)}for(const M of[-1,1])V.beam([M*.3,.45,.62],[M*.34,.66,-1.2],.05,w.woodDark,g.wood,u),V.beam([M*.28,.42,-.35],[M*.3,0,-.4],.045,w.woodDark,g.wood,u);for(let M=0;M<80;M++)V.add(new e0(.045,6,4),m((a()-.5)*.62,.66+a()*.18,(a()-.5)*.88,a()*3),nt(Ie[M%9]),g.cloth,.1,a);for(const[M,C]of[[.95,-.3],[-.9,.45]]){V.add(new pt(.28,.2,.32,12,1,!0),m(M,.16,C),w.straw,g.straw),V.add(new pt(.2,.2,.02,12,1),m(M,.02,C),w.straw,g.straw);for(let K=0;K<16;K++)V.add(new e0(.04,5,4),m(M+(a()-.5)*.36,.3+a()*.06,C+(a()-.5)*.36),nt(Ie[K*3%9]),g.cloth)}for(let M=0;M<4;M++){const C=-1.6+M%2*.05,K=-.2+M%2*.62,G=M<2?.14:.42,Q=(a()-.5)*.2;for(const q of[-1,1])V.add(new tt(.03,.26,.58),m(C+q*.28,G,K,Q),w.woodPale,g.wood,.1,a);for(const q of[-1,1])V.add(new tt(.56,.26,.03),m(C,G,K+q*.28,Q),w.woodPale,g.wood,.1,a);V.add(new tt(.56,.02,.56),m(C,G-.12,K,Q),w.woodPale,g.wood)}r0.push({type:"circle",center:[w0.x,w0.z],radius:.95})}for(const[r,u,m]of[[-10.6,-23.8,.06],[-10.9,-29.5,-.04],[-11.4,-36.2,.1],[-11.6,-43.8,0],[-12.1,-51,-.08],[-13,-58.5,.05],[-19.6,-12,.03],[-25,-4.6,-.05]])V.add(new tt(.16,1.35,.16),_(r,Ft(r,u)+.6,u,a(),1,1,1,m,-m),w.woodDark,g.wood,.2,a),Gt.push({type:"circle",center:[r,u],radius:.22});for(let r=Math.ceil((ee-o0.vfade0+T0)/M0);r*M0-T0<=ee+o0.vfade0;r++){const u=r*M0-T0;for(let m=0;m<de.length-1;m++){const F=de[m],M=de[m+1],C=be(F[0],F[1])-u,K=be(M[0],M[1])-u;if(!(C*K<0))continue;const G=C/(C-K),Q=p0(F[0],M[0],G),q=p0(F[1],M[1],G);for(const vt of[-1,1]){let v=2;for(;v<8&&ue(Q+V0*vt*v,q+q0*vt*v)<3.1;)v+=.25;const T=Q+V0*vt*v,$=q+q0*vt*v,at=ve(T,$,oe(T,$),ue(T,$));V.add(new tt(.4,.75,1.7),_(T,at-.3,$,Math.atan2(-q0,V0)),w.brickDark,g.brick),V.add(new pt(.22,.22,.42,10,1,!0),_(T-V0*vt*.02,at-.38,$-q0*vt*.02,-Re,1,1,1,0,Math.PI/2),w.iron,g.iron)}}}{const r=Ft(N0.x,N0.z),u=_(N0.x,r,N0.z+.4,N0.yaw);V.add(new tt(1.6,.06,.34),u.clone().multiply(_(0,.44,0)),w.woodPale,g.wood);for(const m of[-.65,.65])V.add(new tt(.08,.42,.3),u.clone().multiply(_(m,.21,0)),w.woodDark,g.wood)}U0(V,-15.6,-57.5,.15,a,{pose:"basket"}),U0(V,-20,-66,-1.9,a,{woman:!1,pose:"hip"}),U0(V,-20.4,-99.5,0,a,{woman:!1,dress:w.coat2}),U0(V,-21.1,-101.2,.3,a,{dress:w.dress2,apron:w.apronBlue}),U0(V,-27,-47.5,2.6,a,{bend:.95,pose:"reach"}),U0(V,A0.x,A0.z,A0.yaw,a,{woman:!1,pose:"spade",hat:!0,dress:w.coat2,legs:w.trousers}),U0(V,31.5,-60,-.4,a,{bend:.9,pose:"reach",apron:w.apronBlue}),U0(V,7.5,-41,.5,a,{bend:1,pose:"reach",dress:w.dress2}),await e();const Qt=[];{const r=Ft(c0.x,c0.z),u=_(c0.x,r,c0.z,c0.yaw),m=(G,Q,q,vt=0,v=1,T=1,$=1)=>u.clone().multiply(_(G,Q,q,vt,v,T,$));V.add(new tt(9,3.2,8),m(0,1.6,0),w.brick,g.brick);const F=new pt(.01,6.6,5.4,4,1);F.rotateY(Math.PI/4),V.add(F,m(0,5.9,0,0,1,1,.86),w.thatch,g.thatch),V.add(new tt(.5,.3,8.6),m(0,8.55,0),w.tile,g.tile),V.add(new tt(10,2.4,15),m(0,1.2,-11.2),w.brickDark,g.brick);const M=new pt(.01,7.8,5.4,4,1);M.rotateY(Math.PI/4),V.add(M,m(0,5,-11.2,0,1,1,1.45),w.thatch2,g.thatch),V.add(new tt(.7,2.2,.7),m(2.2,8.2,1.2),w.brickDark,g.brick),V.add(new tt(.85,.12,.85),m(2.2,9.3,1.2),w.brickDark,g.brick);for(const[G,Q]of[[-2.8,1.6],[2.8,1.6],[-2.8,4.6],[2.8,4.6],[0,5.9]])if(V.add(new tt(1.1,1.2,.1),m(G,Q,4.02),w.white,g.paint),V.add(new tt(.86,.96,.12),m(G,Q,4.03),w.glass,g.glass),V.add(new tt(.05,.96,.14),m(G,Q,4.04),w.white,g.paint),V.add(new tt(.86,.05,.14),m(G,Q+.1,4.04),w.white,g.paint),Q<2)for(const q of[-1,1])V.add(new tt(.5,1.2,.06),m(G+q*.82,Q,4.06),w.green,g.paint);V.add(new tt(1.1,2.1,.12),m(0,1.05,4.04),w.green,g.paint),V.add(new tt(1.3,.12,.2),m(0,2.16,4.06),w.white,g.paint);for(let G=0;G<9;G++){const Q=-6+G*1.5;V.add(new tt(.1,1.1,.1),m(Q,.55,8.5),w.woodPale,g.wood)}for(const G of[.45,.9])V.add(new tt(12.2,.06,.04),m(0,G,8.52),w.woodPale,g.wood);for(let G=0;G<4;G++)Z0(Qt,a,c0.x-9+G*1.2+G%2*14,r+6.2,c0.z+8-G*6,2.6,3,2.6,46,nt("#1d2c22"),nt("#4a5a2e"),1.5,0);for(const[G,Q]of[[-5,13],[3,14],[8,11.5]]){const q=_t(u,G,0,Q),vt=Ft(q.x,q.z);V.cyl([q.x,vt,q.z],[q.x+.2,vt+1.6,q.z],.14,.1,w.bark,g.bark);for(let v=0;v<4;v++){const T=v*1.7;V.cyl([q.x+.2,vt+1.5,q.z],[q.x+.2+Math.cos(T)*1,vt+2.4,q.z+Math.sin(T)*1],.07,.04,w.bark,g.bark)}Z0(Qt,a,q.x+.2,vt+2.7,q.z,1.8,1,1.8,30,nt("#b8a8a8"),nt("#efe6e2"),.7,3),ut.push({type:"circle",center:[q.x,q.z],radius:.3})}const C=Math.cos(c0.yaw),K=Math.sin(c0.yaw);for(let G=-18;G<=4;G+=3)r0.push({type:"circle",center:[c0.x+K*G,c0.z+C*G],radius:G>-4?5.2:5.6})}{const r=Ft(h0.x,h0.z);for(const[m,F]of[[-2.4,-2.4],[2.4,-2.4],[-2.4,2.4],[2.4,2.4]])V.add(new pt(.11,.13,8,7),_(h0.x+m,r+4,h0.z+F),w.woodDark,g.wood);const u=new pt(.05,3.9,1.9,4,1);u.rotateY(Math.PI/4),V.add(u,_(h0.x,r+6.2,h0.z),w.thatch2,g.thatch),V.add(new e0(1,16,10,0,qt,0,Math.PI/2),_(h0.x,r,h0.z,0,2.8,4.8,2.8),w.hay,g.straw),r0.push({type:"circle",center:[h0.x,h0.z],radius:3,top:r+2.6})}const $0=[[-6,27],[3,25.2],[N0.x,N0.z+1.6],[23,22.6],[31,23.5],[39,25.6],[-14,29.5]];for(const[r,u]of $0){const m=Ft(r,u),F=2.1+a()*.6;V.add(new pt(.34,.44,F,9,3),_(r,m+F/2,u,a(),1,1,1,(a()-.5)*.12,(a()-.5)*.12),w.bark,g.bark,.15,a),V.add(new e0(.52,9,6),_(r,m+F+.1,u,0,1.15,.7,1.15),w.bark,g.bark);for(let M=0;M<26;M++){const C=a()*qt,K=.25+a()*.25,G=1.4+a()*1.6,Q=.15+a()*.35,q=r+Math.cos(C)*K,vt=u+Math.sin(C)*K,v=m+F+.15;V.beam([q,v,vt],[q+Math.cos(C)*G*Q,v+G,vt+Math.sin(C)*G*Q],.03,w.barkPale,g.bark)}Z0(Qt,a,r,m+F+1.5,u,1.9,1.3,1.9,48,nt("#3e4a2a"),nt("#9aa45a"),.85,1),ut.push({type:"circle",center:[r,u],radius:.55})}for(let r=0;r<10;r++){const u=-134+r*6.2,m=49+r*1.1+(a()-.5),F=Ft(u,m),M=13+a()*5;V.add(new pt(.18,.32,M*.55,7),_(u,F+M*.27,m),w.bark,g.bark),Z0(Qt,a,u,F+M*.56,m,1.5,M*.45,1.5,44,nt("#26301f"),nt("#6a6a3a"),1.1,2),ut.push({type:"circle",center:[u,m],radius:.4})}for(const[r,u,m]of[[-118,-214,1.2],[-86,-224,1],[-110,-186,.9],[-60,-150,.8]]){const F=Ft(r,u);V.add(new pt(.25,.4,4*m,7),_(r,F+2*m,u),w.bark,g.bark),Z0(Qt,a,r,F+6*m,u,3.6*m,3.4*m,3.6*m,50,nt("#1d2a24"),nt("#4f5d38"),1.9*m,0),ut.push({type:"circle",center:[r,u],radius:.6})}x(V.geometry(),J,"tulip-land-props",{caster:!0}),await e();const Et=new _e(b);for(const[r,u,m,F,M]of[[-262,-520,.5,1.1,.3],[-430,-830,.2,1.3,1],[-760,-560,.9,1.2,.6],[212,-980,-.4,1.3,.2],[480,-1120,-.2,1.4,1.2],[-140,-1350,.1,1.5,.8],[820,-700,-.6,1.3,.4],[-560,-1150,.3,1.4,.1]])Ga(Et,r,u,m,F,M);for(const[r,u,m,F]of[[-700,-1250,16,!0],[640,-1320,11,!0],[-980,-760,8,!1]]){for(let M=0;M<m;M++){const C=r+(a()-.5)*120,K=u+(a()-.5)*60,G=7+a()*6,Q=6+a()*5,q=4+a()*3,vt=a()*.6,v=_(C,Ft(C,K),K,vt);Et.add(new tt(G,q,Q),v.clone().multiply(_(0,q/2,0)),a()<.6?w.brick:w.white,g.brick,.2,a);const T=new pt(.01,G*.72,q*.9,4,1);T.rotateY(Math.PI/4),Et.add(T,v.clone().multiply(_(0,q+q*.45,0,0,1,1,Q/G)),w.tile,g.tile,.2,a)}if(F){const M=_(r,Ft(r,u),u,.2);Et.add(new tt(7,22,7),M.clone().multiply(_(0,11,0)),w.brickDark,g.brick),Et.add(new pt(.2,4.6,20,8,1),M.clone().multiply(_(0,32,0)),w.thatch,g.thatch),Et.add(new tt(12,11,30),M.clone().multiply(_(0,5.5,19)),w.brickDark,g.brick)}}for(let r=0;r<26;r++){const u=(a()-.5)*2.4,m=260+a()*700,F=Math.sin(u)*m,M=-Math.cos(u)*m;if(oe(F,M)<20)continue;const C=Ft(F,M),K=a()*qt,G=_(F,C,M,K);Et.add(new tt(8,3,6),G.clone().multiply(_(0,1.5,0)),w.brick,g.brick,.2,a);const Q=new pt(.01,5.4,4.2,4,1);Q.rotateY(Math.PI/4),Et.add(Q,G.clone().multiply(_(0,5.1,0,0,1,1,.8)),w.thatch,g.thatch),Z0(Qt,a,F+7,C+6,M+4,4,3.5,4,6,nt("#18202a"),nt("#3a4636"),4.5,0)}for(let r=0;r<110;r++){const u=(a()-.5)*2.6+(a()<.5?-.6:.2),m=330+a()*900,F=Math.sin(u)*m,M=-Math.cos(u)*m;if(oe(F,M)<12||Math.hypot(F-Rt.x,M-Rt.z)<30)continue;const C=Ft(F,M),K=2.8+a()*3.5,G=4+Math.floor(a()*4);for(let Q=0;Q<G;Q++)Z0(Qt,a,F+(a()-.5)*K*3,C+K*(.9+a()*.6),M+(a()-.5)*K*2,K*.8,K*.7,K*.8,3,nt("#18202a"),nt("#3a4636"),K*1.3,0)}x(Et.geometry(),J,"tulip-land-far");{const r=Qt.length,u=new Float32Array(r*4),m=new Float32Array(r*4),F=new Float32Array(r*4);Qt.forEach((C,K)=>{u.set([C[0],C[1],C[2],C[3]],K*4),m.set([C[4],C[5],C[6],C[7]],K*4),F.set([C[8],C[9],C[10],C[11]],K*4)});const M=Xe(-1,1,-1,1);M.setAttribute("aI",new fe(u,4)),M.setAttribute("aC",new fe(m,4)),M.setAttribute("aR",new fe(F,4)),M.instanceCount=r,x(M,y(Pa,Da,{},{side:re}),"tulip-land-foliage",{cull:!1})}const I0={uLdBand:{value:new W0(0,0,0,0)}},P0=x(new pt(1500,1500,62,320,1,!0),y(Ca,Ba,I0,{side:re}),"tulip-land-horizon",{cull:!1});P0.position.set(0,23,0),await e();const g0=700,S0=220,f0=18,b0=14,D0=g0+S0+f0,s0=D0+b0,ne=new Float32Array(s0*4),z0=new Float32Array(s0*4);for(let r=0;r<D0;r++){const u=r<g0?0:r<g0+S0?1:2;let m=0,F=0,M=0;if(u===0){for(let G=0;G<12&&(m=-42+a()*74,F=-82+a()*80,!(oe(m,F)>3&&ue(m,F)>2));G++);M=Ft(m,F)}else u===2&&(m=-40+a()*90,F=-170+a()*120,M=9+a()*16);ne.set([m,M,F,a()],r*4);const C=a()*qt,K=Math.sqrt(a())*1.6;u===2?z0.set([2,0,12+a()*26,(.12+a()*.14)*(a()<.5?-1:1)],r*4):z0.set([u,a(),Math.cos(C)*K,Math.sin(C)*K],r*4)}{let r=4417;const u=()=>(r=r*1664525+1013904223>>>0,r/4294967296),m=[[-3,-9],[4,-13],[-7,-16],[9,-21],[1,-27],[-12,-11],[2,-4],[-2,1],[6,-7],[-9,-31],[13,-10],[-15,-20],[5,-35],[-5,-5]];for(let F=0;F<b0;F++){const M=D0+F,C=m[F],K=u();ne.set([C[0]+(u()-.5)*2,0,C[1]+(u()-.5)*2,u()],M*4),z0.set([K<.5?3:K<.75?3.2:3.4,u(),1.4+u()*2.6,0],M*4)}}const l0=Xe(-1,1,-1,1);l0.setAttribute("aP",new fe(ne,4)),l0.setAttribute("aQ",new fe(z0,4)),l0.instanceCount=s0;const Lt={uLdBurst:{value:new W0(0,0,-1e4,0)}};x(l0,y(qa,_a,Lt,{side:re}),"tulip-land-particles",{cull:!1,noReflect:!0}),d.userData.ldStats=l;let d0=0,j=!1,bt=.3,ht=Rt.rot0,mt=!1,dt=-1e4;const st=new k0(0,4.1,0),Pt=new k0(0,.064,-1).normalize(),Ot=(r,u,m,F,M)=>x0(u,m,r)*(1-x0(F,M,r));function u0(){const r=Math.hypot(Pt.x,Pt.z),u=j?1:0,m=r>.001?Pt.x/r:0,F=r>.001?Pt.z/r:0,M=Math.min(1,r*1.5),C=(K,G)=>K.value.set(st.x+m*G.ahead[u]*M,st.z+F*G.ahead[u]*M,G.R,G.fade);C(p.uLdRingA,Ht.A),C(p.uLdRingA0,Ht.A0),C(p.uLdRingB,Ht.B),C(p.uLdRingG,Ht.G)}function R(){const r=t.state&&Number.isFinite(t.state.clock)?t.state.clock:d0;t.events.gust=r,t.uniforms.uGust.value.set(r,1,ot.x,ot.z)}function Xt(r,u,m){const F=ae(u);Number.isFinite(r)?d0=r:d0+=F,m&&m.matrixWorld&&(st.setFromMatrixPosition(m.matrixWorld),typeof m.getWorldDirection=="function"&&m.getWorldDirection(Pt),Number.isFinite(st.x+st.y+st.z)||st.set(0,4.1,0),Number.isFinite(Pt.x+Pt.y+Pt.z)||Pt.set(0,0,-1)),u0(),p.uLdWalk.value.set(st.x,st.z,j?1:0,.6),P0.position.set(st.x,23,st.z),I0.uLdBand.value.set(st.x,st.z,0,0);const M=d0-t.events.gust,C=d0-dt,K=Math.max(Number.isFinite(M)?Ot(M,0,3.2,15,24):0,mt?x0(0,3,C):0);bt+=F*(.3+1.45*K),bt>qt*1e3&&(bt-=qt*1e3),U.rotation.z=bt,t.uniforms.uSailAngle.value=bt,ht+=F*.17,ht>qt*1e3&&(ht-=qt*1e3),Bt.rotation.z=ht}function R0(r){}const Zt=()=>[+N.position.x.toFixed(2),+N.position.y.toFixed(2),+N.position.z.toFixed(2)],v0=[{id:"tulip-mill-brake",label:"松开风车的刹车",position:[+N.position.x.toFixed(2),+(N.position.y-2).toFixed(2),+N.position.z.toFixed(2)],focus:Zt,run(){return R(),"磨坊主拉起刹车杆，四片风翼越转越快。一阵风从风车脚下推开，整片花田一垄接一垄地低下头，花瓣被卷上了天。"}}],t0=[{type:"circle",center:[ot.x,ot.z],radius:4.55},{type:"circle",center:[Rt.x,Rt.z],radius:4.4*Rt.s},{type:"circle",center:[i0.x,i0.z],radius:.55},{type:"circle",center:[i0.x+.55,i0.z+.35],radius:.3},{type:"circle",center:[A0.x,A0.z],radius:.4},{type:"circle",center:[-15.6,-57.5],radius:.4},{type:"circle",center:[-20,-66],radius:.4},{type:"circle",center:[-20.4,-99.5],radius:.4},{type:"circle",center:[-21.1,-101.2],radius:.4},{type:"circle",center:[-27,-47.5],radius:.5},{type:"circle",center:[31.5,-60],radius:.5},{type:"circle",center:[7.5,-41],radius:.5},...Gt,...ut,...r0],pe=r=>{const u=r&&r.player&&r.player.position,m=u&&u.length>=3?[Number(u[0]),Number(u[1]),Number(u[2])]:null;return m&&m.every(Number.isFinite)?m:null},Ge=(r,u,m)=>r?[p0(r[0],u[0],m),p0(r[1],u[1],m),p0(r[2],u[2],m)]:u,ze=(r,u)=>Math.atan2(-r,-u),me=(r,u)=>{const m=Number(r&&r[u]);return Number.isFinite(m)?Math.max(-1,Math.min(1,m)):0};let se=0,we=0,le=0;const G0=[{id:"tulip-land-easel",label:"看看画架上的画布",radius:2,position:[i0.x,+(Ft(i0.x,i0.z)+1.2).toFixed(2),i0.z+.6],use(){const r=["画布上的颜料还没干。木框背面用铅笔写着：1886 年 4 月，莱茵斯堡。","画架被一根细绳拴在木桩上——这里的风太大，不拴住，画布会被吹进花田里。","调色板上只剩几种颜色：朱红、胭脂红、镉黄、钴蓝和铅白。整片天空和花田，都是用它们调出来的。"];return r[se++%r.length]}},{id:"tulip-land-mill-stage",label:"登上风车的回廊",radius:2.4,position:[+Tt.x.toFixed(2),+(Ft(Tt.x,Tt.z)+1.1).toFixed(2),+Tt.z.toFixed(2)],use(r){const u=pe(r);let m=0,F=Vt,M=!0;const C=ot.stageR-.9,K=h+ot.stageY+.11+1.6;return{hint:"风车回廊 · A/D 绕着回廊走 · 空格 松开或拉紧刹车 · F 下来",update(G,Q){const q=ae(G);m+=q;const vt=me(Q,"strafe")+me(Q,"forward")*.6;F+=vt*q*(Q&&Q.run?.55:.3);const v=!!(Q&&Q.jump);v&&!M&&(mt=!mt,dt=d0,mt&&R()),M=v;const T=[ot.x+Math.cos(F)*C,K+.004*Math.sin(m*1.4),ot.z+Math.sin(F)*C];return{eye:Ge(u,T,x0(0,.9,m)),yaw:ze(Math.cos(F),Math.sin(F))}},exit(){return{feet:[Tt.x+Math.cos(Vt)*1.4,Tt.z+Math.sin(Vt)*1.4]}}}}},{id:"tulip-land-barrow",label:"抓一把花头抛向风里",radius:1.9,position:[w0.x,+(Ft(w0.x,w0.z)+.9).toFixed(2),w0.z],use(r){const u=pe(r)||[st.x,st.y,st.z],m=Math.atan2(-Pt.x,-Pt.z),F=u[0]-Math.sin(m)*1.2,M=u[2]-Math.cos(m)*1.2;Lt.uLdBurst.value.set(F,M,d0,Ft(F,M)+1.2);const C=["你抓起一把剪下的花头抛向空中，风一下子把花瓣吹散了。","花头剪掉，养分才会留给地下的球茎。花田开得最好的那几天，也就是它们被剪下的那几天。","车里的花头还带着露水，红的、黄的、白的，一捧一捧堆得冒尖。"];return C[we++%C.length]}},{id:"tulip-land-farmer",label:"和花农打招呼",radius:2,position:[A0.x,+(Ft(A0.x,A0.z)+1.5).toFixed(2),A0.z],use(){const r=["「早上好！今年的郁金香开得真旺。」花农把铁锹往肩上一扛，朝你点点头。","「再过几天就要剪花头了。花不值钱，值钱的是地底下的球茎。」","「那个法国画家？天天都来，支起画架一画就是一上午。风大的时候，他拿绳子把画架拴在木桩上。」","「看那边的风车，它一转，排水沟里的水就往运河里走。没有它，这片地早就泡在水里了。」"];return r[le++%r.length]}}];function Me(r){r=!!r,r!==j&&(j=r,mt=!1,dt=-1e4,se=0,we=0,le=0,Lt.uLdBurst.value.set(0,0,-1e4,0),r||(st.set(0,4.1,0),Pt.set(0,7.72,-120).normalize()),u0(),p.uLdWalk.value.z=r?1:0)}function Oe(){}let ie=!1;function ke(){ie||(ie=!0,io(d,[z]))}return Xt(0,0),{group:d,heightAt:Ft,actions:v0,interactables:G0,blockers:t0,hazards:[],details:["四月的球茎田按品种排成红、黄、白、粉的色带，一畦一畦的花垄之间是细沙土的小沟，田与田之间隔着草埂和排水沟","逆光里郁金香的花瓣透着亮，蹲下来能看见花瓣和带蜡粉的宽叶上一颗颗露珠闪着光，花垄上方有粉蝶和蛱蝶在飞；风车一转，一阵风顺着花田的色带一路推过去","黑色的莱茵斯堡回廊风车带着尾杆、绞盘和帆布风翼，远处还有第二座风车、农舍、草垛、截顶柳和地平线上的树带"],update:Xt,setEntrance:R0,setExploring:Me,prepareExplore:Oe,dispose:ke}}const he=Math.PI*2,Ha=9.81,zt=o=>{const e=(Number.isFinite(+o)?+o:0).toFixed(5);return e.includes(".")?e:e+".0"},j0=o=>Math.min(1,Math.max(0,o)),Pe=(o,t,e)=>{const a=j0((e-o)/(t-o));return a*a*(3-2*a)},kt=(o,t,e)=>o+(t-o)*e,yt={x0:-72,x1:360,z0:-600,z1:48},So={x0:-336,x1:768,z0:-1200,z1:96},J0=.75;function Ua(o,t){const e=Math.atan2(t[1],t[0]),a=[],d=14;for(let l=0;l<d;l++){const h=3.2*Math.pow(.6,l*.8),p=he/h,y=Math.sqrt(Ha*p+74e-6*p*p*p),x=l/(d-1),n=kt(.32,1.15,x),s=e+n*(o()*2-1)+(l%5===3?.9*(o()<.5?-1:1):0),i=kt(.062,.05,x)*(.85+.3*o());a.push({lam:h,k:p,w:y,dx:Math.cos(s),dz:Math.sin(s),a:i/p,slope:i,ph:o()*he,short:x,fetch:2+26*h,grp:l<5?"x":l<10?"y":"z"})}return a}function ja(o){let t=`
float wtWaves(vec2 p, float t, float fp, float fetch, float gS, float gL, vec3 env, out vec2 grad, out float lost) {
  float h = 0.0;
  grad = vec2(0.0);
  lost = 0.0;
`;return o.forEach((e,a)=>{t+=`  {
    float m = ${zt(e.a)} * mix(gL, gS, ${zt(e.short)}) * env.${e.grp} * smoothstep(0.0, ${zt(e.fetch)}, fetch);
    float w = 1.0 - smoothstep(0.28, 0.8, fp * ${zt(1/e.lam)});
    float ph = ${zt(e.k)} * dot(vec2(${zt(e.dx)}, ${zt(e.dz)}), p) - ${zt(e.w)} * t + ${zt(e.ph)};
    float sn = sin(ph);
    float cs = cos(ph);
    float mw = m * w;
    h += mw * (sn + 0.18 * sn * sn);
    grad += (mw * ${zt(e.k)} * cs * (1.0 + 0.36 * sn)) * vec2(${zt(e.dx)}, ${zt(e.dz)});
    float sl = m * ${zt(e.k)};
    lost += sl * sl * 0.5 * (1.0 - w * w);
  }
`}),t+=`  return h;
}
`,t}const $t={x0:-480,x1:2448,z0:-2448,z1:96,cs:96},Kt={x0:yt.x0,x1:yt.x1,z0:yt.z0,z1:yt.z1,cs:6};async function $a(o,t){const e=o.WATER_PTS,a=e.length,d=new Float64Array(a),l=new Float64Array(a),h=new Float64Array(a),p=new Float64Array(a),y=new Float64Array(a),x=new Float64Array(a);for(let W=0,L=a-1;W<a;L=W,W++)d[W]=e[W][0],l[W]=e[W][1],h[W]=e[L][1],p[W]=e[L][0]-e[W][0],y[W]=e[L][1]-e[W][1],x[W]=p[W]*p[W]+y[W]*y[W];const n=(W,L,S)=>{const N=L-d[W],U=S-l[W],Y=j0((N*p[W]+U*y[W])/x[W]),E=N-p[W]*Y,lt=U-y[W]*Y;return E*E+lt*lt},s=(W,L,S,N)=>{let U=1;for(let Y=0;Y<N;Y++){const E=S?S[Y]:Y,lt=L>=l[E],ft=L<h[E],Dt=p[E]*(L-l[E])>y[E]*(W-d[E]);(lt&&ft&&Dt||!lt&&!ft&&!Dt)&&(U=-U)}return U},i=Math.ceil(($t.z1-$t.z0)/$t.cs-1e-9),f=[];for(let W=0;W<i;W++){const L=$t.z0+W*$t.cs-1e-6,S=$t.z0+(W+1)*$t.cs+1e-6,N=[];for(let U=0;U<a;U++)Math.min(l[U],h[U])<=S&&Math.max(l[U],h[U])>=L&&N.push(U);f.push(Int32Array.from(N))}const c=(W,L)=>{const S=Math.floor((L-$t.z0)/$t.cs);return S>=0&&S<i?s(W,L,f[S],f[S].length):s(W,L,null,a)},b=W=>{const L=Math.ceil((W.x1-W.x0)/W.cs-1e-9),S=Math.ceil((W.z1-W.z0)/W.cs-1e-9);return{G:W,nx:L,nz:S,r:W.cs*Math.SQRT1_2,off:new Int32Array(L*S+1),cand:[],d:new Float64Array(L*S),sgn:new Int8Array(L*S)}},z=b($t),D=b(Kt),A=Array.from({length:a},(W,L)=>L),I=new Float64Array(a);let H=Date.now();for(let W=0;W<z.nz;W++){for(let L=0;L<z.nx;L++){const S=W*z.nx+L,N=$t.x0+(L+.5)*$t.cs,U=$t.z0+(W+.5)*$t.cs;let Y=1/0;for(let ft=0;ft<a;ft++)I[ft]=n(ft,N,U),I[ft]<Y&&(Y=I[ft]);const E=Math.sqrt(Y),lt=E+2*z.r+1e-6;z.off[S]=z.cand.length;for(let ft=0;ft<a;ft++)Math.sqrt(I[ft])<=lt&&z.cand.push(ft);z.d[S]=E,z.sgn[S]=E>z.r?c(N,U):0}Date.now()-H>20&&(await t.yieldFrame(),H=Date.now())}z.off[z.nx*z.nz]=z.cand.length;const O=(W,L)=>{const S=Math.floor((W-$t.x0)/$t.cs),N=Math.floor((L-$t.z0)/$t.cs);return S>=0&&S<z.nx&&N>=0&&N<z.nz?N*z.nx+S:-1},X=[];for(let W=0;W<D.nz;W++){for(let L=0;L<D.nx;L++){const S=W*D.nx+L,N=Kt.x0+(L+.5)*Kt.cs,U=Kt.z0+(W+.5)*Kt.cs,Y=Kt.cs*.5,E=O(N,U),lt=E>=0&&O(N-Y,U-Y)===E&&O(N+Y-1e-7,U+Y-1e-7)===E,ft=lt?null:A,Dt=lt?z.off[E]:0,Bt=lt?z.off[E+1]:a;let _t=1/0;for(let Vt=Dt;Vt<Bt;Vt++){const V=ft?ft[Vt]:z.cand[Vt],Gt=n(V,N,U);I[V]=Gt,Gt<_t&&(_t=Gt)}const n0=Math.sqrt(_t),Tt=n0+2*D.r+1e-6;D.off[S]=X.length;for(let Vt=Dt;Vt<Bt;Vt++){const V=ft?ft[Vt]:z.cand[Vt];Math.sqrt(I[V])<=Tt&&X.push(V)}D.d[S]=n0,D.sgn[S]=n0>D.r?lt&&z.sgn[E]!==0?z.sgn[E]:c(N,U):0}Date.now()-H>20&&(await t.yieldFrame(),H=Date.now())}D.off[D.nx*D.nz]=X.length,D.cand=X;const Z=Int32Array.from(z.cand),rt=Int32Array.from(X),P=(W,L)=>{const S=Math.floor((W-Kt.x0)/Kt.cs),N=Math.floor((L-Kt.z0)/Kt.cs);return S>=0&&S<D.nx&&N>=0&&N<D.nz?N*D.nx+S:-1};let k=0,B=0;return{sd:(W,L)=>{k++;let S=P(W,L),N=1/0,U;if(S>=0){for(let Y=D.off[S],E=D.off[S+1];Y<E;Y++){const lt=n(rt[Y],W,L);lt<N&&(N=lt)}return U=D.sgn[S]||c(W,L),U*Math.sqrt(N)}if(S=O(W,L),S>=0){for(let Y=z.off[S],E=z.off[S+1];Y<E;Y++){const lt=n(Z[Y],W,L);lt<N&&(N=lt)}return U=z.sgn[S]||c(W,L),U*Math.sqrt(N)}return B++,o.sdWater(W,L)},g1:D,stats:()=>({calls:k,slow:B,cand0:Z.length/(z.nx*z.nz),cand1:rt.length/(D.nx*D.nz)})}}const E0=2;async function Ya(o,t,e){const a=await $a(o,t),d=a.sd,l=Math.round((yt.x1-yt.x0)/J0),h=Math.round((yt.z1-yt.z0)/J0),p=new Float32Array(l*h).fill(NaN);let y=0;const x=(L,S)=>{const N=S*l+L;let U=p[N];return U!==U&&(p[N]=d(yt.x0+(L+.5)*J0,yt.z0+(S+.5)*J0),U=p[N],y++),U},n=Math.round((yt.x1-yt.x0)/E0),s=Math.round((yt.z1-yt.z0)/E0),i=new Float32Array(n*s),f=new Float32Array(n*s);let c=Date.now();for(let L=0;L<s;L++){const S=yt.z0+(L+.5)*E0;for(let N=0;N<n;N++)i[L*n+N]=d(yt.x0+(N+.5)*E0,S);Date.now()-c>20&&(await t.yieldFrame(),c=Date.now())}const b=o.WIND,D=-b[0]/-b[1],A=E0/Math.abs(b[1]);await t.yieldFrame(),c=Date.now();for(let L=s-1;L>=0;L--){for(let S=0;S<n;S++){const N=L*n+S;if(i[N]>.4){f[N]=0;continue}if(L===s-1){f[N]=40;continue}const U=S+D,Y=Math.max(0,Math.min(n-1,Math.floor(U))),E=Math.min(n-1,Y+1),lt=j0(U-Y);f[N]=Math.min(400,kt(f[(L+1)*n+Y],f[(L+1)*n+E],lt)+A)}Date.now()-c>20&&(await t.yieldFrame(),c=Date.now())}await t.yieldFrame(),c=Date.now();const I=new Float32Array(n*s*4);for(let L=0;L<s;L++){const S=L*n,N=Math.max(0,L-1)*n,U=Math.min(s-1,L+1)*n;for(let Y=0;Y<n;Y++){const E=S+Y;let lt=i[S+Math.min(n-1,Y+1)]-i[S+Math.max(0,Y-1)],ft=i[U+Y]-i[N+Y];const Dt=Math.sqrt(lt*lt+ft*ft)||1,Bt=i[E];I[E*4]=Bt<-60?-60:Bt>60?60:Bt,I[E*4+1]=f[E],I[E*4+2]=lt/Dt,I[E*4+3]=ft/Dt}Date.now()-c>20&&(await t.yieldFrame(),c=Date.now())}const H=new e.DataTexture(I,n,s,e.RGBAFormat,e.FloatType);H.minFilter=e.NearestFilter,H.magFilter=e.NearestFilter,H.wrapS=H.wrapT=e.ClampToEdgeWrapping,H.generateMipmaps=!1,H.flipY=!1,H.needsUpdate=!0;const O=(L,S)=>{const N=(L-yt.x0)/J0-.5,U=(S-yt.z0)/J0-.5,Y=Math.max(0,Math.min(l-2,Math.floor(N))),E=Math.max(0,Math.min(h-2,Math.floor(U))),lt=j0(N-Y),ft=j0(U-E),Dt=x(Y,E),Bt=x(Y+1,E),_t=x(Y,E+1),n0=x(Y+1,E+1);return kt(kt(Dt,Bt,lt),kt(_t,n0,lt),ft)},X=(L,S)=>L>yt.x0+1&&L<yt.x1-1&&S>yt.z0+1&&S<yt.z1-1,Z=(L,S)=>X(L,S)?O(L,S):d(L,S),rt=(L,S)=>{if(!X(L,S))return 300;const N=Math.max(0,Math.min(n-1,Math.floor((L-yt.x0)/E0))),U=Math.max(0,Math.min(s-1,Math.floor((S-yt.z0)/E0)));return f[U*n+N]},P=typeof o.groundHd=="function"&&typeof o.sdPath=="function"?(L,S)=>o.groundHd(L,S,d(L,S),o.sdPath(L,S)):(L,S)=>o.groundH(L,S),k=a.g1,B=k.r+J0*Math.SQRT2+.05;return{tex:H,size:[n,s],sdAt:Z,fetchAt:rt,sdExact:d,groundAt:P,blockSide:(L,S,N,U)=>{if(!X(L,S))return 0;const Y=Math.floor((L-Kt.x0)/Kt.cs),E=Math.floor((S-Kt.z0)/Kt.cs);if(Y<0||Y>=k.nx||E<0||E>=k.nz)return 0;const lt=E*k.nx+Y,ft=k.sgn[lt];if(!ft)return 0;const Dt=ft*k.d[lt];return Dt-B>U?1:Dt+B<N?-1:0},blockEnd:L=>Kt.x0+(Math.floor((L-Kt.x0)/Kt.cs)+1)*Kt.cs,stats:()=>Object.assign({lazyTexels:y,gpuTexels:n*s},a.stats())}}class fo{constructor(t){this.T=t,this.P=[],this.N=[],this.C=[],this.M=[]}add(t,e,a,d=.8,l=.1,h=0){const p=t.index?t.toNonIndexed():t;p.attributes.normal||p.computeVertexNormals(),p.applyMatrix4(e);const y=p.attributes.position.array,x=p.attributes.normal.array;for(let n=0;n<y.length;n+=3)this.P.push(y[n],y[n+1],y[n+2]),this.N.push(x[n],x[n+1],x[n+2]),this.C.push(a[0],a[1],a[2]),this.M.push(d,l,h);return p!==t&&p.dispose(),t.dispose(),this}geometry(){const t=this.T,e=new t.BufferGeometry;return e.setAttribute("position",new t.Float32BufferAttribute(this.P,3)),e.setAttribute("normal",new t.Float32BufferAttribute(this.N,3)),e.setAttribute("color",new t.Float32BufferAttribute(this.C,3)),e.setAttribute("aMat",new t.Float32BufferAttribute(this.M,3)),e.computeBoundingSphere(),e}}function Wt(o,t,e,a,d=0,l=1,h=1,p=1,y=0,x=0){const n=new o.Matrix4;return n.compose(new o.Vector3(t,e,a),new o.Quaternion().setFromEuler(new o.Euler(y,d,x,"YXZ")),new o.Vector3(l,h,p)),n}function ye(o,t,e,a,d=6){const l=new o.Vector3(e[0]-t[0],e[1]-t[1],e[2]-t[2]),h=l.length()||.001,p=new o.CylinderGeometry(a*.85,a,h,d,1),y=new o.Quaternion().setFromUnitVectors(new o.Vector3(0,1,0),l.clone().normalize()),x=new o.Matrix4().compose(new o.Vector3((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),y,new o.Vector3(1,1,1));return{g:p,m:x}}const Ct=o=>{const t=parseInt(o.slice(1),16),e=a=>Math.pow(a/255,2.2);return[e(t>>16&255),e(t>>8&255),e(t&255)]};function uo(o){const t=o.SW;return`
uniform sampler2D uWtShore;
uniform vec4 uWtRegA;
uniform vec4 uWtShoreSz;
uniform vec4 uWtWave;
vec4 wtShoreAt(vec2 p, float vsd) {
  vec2 uv = (p - uWtRegA.xy) / (uWtRegA.zw - uWtRegA.xy);
  if (uv.x > 0.002 && uv.x < 0.998 && uv.y > 0.002 && uv.y < 0.998) {
    vec2 f = uv * uWtShoreSz.xy - 0.5;
    vec2 i0 = floor(f);
    vec2 w = f - i0;
    vec2 u0 = (i0 + 0.5) * uWtShoreSz.zw;
    vec4 a = texture2D(uWtShore, u0);
    vec4 b = texture2D(uWtShore, u0 + vec2(uWtShoreSz.z, 0.0));
    vec4 c = texture2D(uWtShore, u0 + vec2(0.0, uWtShoreSz.w));
    vec4 d = texture2D(uWtShore, u0 + uWtShoreSz.zw);
    return mix(mix(a, b, w.x), mix(c, d, w.x), w.y);
  }
  return vec4(vsd, 300.0, 0.0, 0.0);
}
float wtBed(vec2 p, float sd) {
  vec2 q = (p - vec2(${zt(t.x)}, ${zt(t.z)})) / vec2(${zt(t.sx)}, ${zt(t.sz)});
  float h0 = ${zt(t.h)} * exp(-0.5 * dot(q, q)) + 0.18 * sin(p.x * 0.021 + 1.3) * sin(p.y * 0.017 + 0.4) + 0.1 * sin((p.x + p.y) * 0.043);
  return mix(-1.2, h0, smoothstep(-2.2, 2.8, sd));
}
float wtGustField(vec2 p, float t) {
  vec2 q = p * 0.017 - uWind.xy * t * 0.055;
  float n = cmNoise(q) * 0.62 + cmNoise(q * 2.63 + 5.1) * 0.38;
  float g = 0.32 + 1.25 * smoothstep(0.32, 0.78, n);
  float age = t - uGust.x;
  if (age > 0.0 && age < 45.0) {
    float r = length(p - vec2(${zt(o.MILL.x)}, ${zt(o.MILL.z)}));
    float front = age * 9.0;
    float k = uGust.y * exp(-age / 12.0);
    g += k * (1.6 * exp(-pow((r - front) / 16.0, 2.0)) + 0.45 * (1.0 - smoothstep(front - 40.0, front, r)));
  }
  return g;
}
float wtSlick(vec2 p, float t) {
  vec2 W = uWind.xy;
  float across = dot(p, vec2(-W.y, W.x));
  float along = dot(p, W);
  float n = cmNoise(vec2(across * 0.11, along * 0.006 - t * 0.012));
  return smoothstep(0.7, 0.86, n);
}
`}const Ka=`
attribute float aSd;
varying vec3 vW;
varying float vSd;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vSd = aSd;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;function Qa(o,t){const e=zt(o.WATER_Y);return uo(o)+ja(t)+`
varying vec3 vW;
varying float vSd;
uniform sampler2D uWtRefl;
uniform sampler2D uWtReflD;
uniform mat4 uWtReflMat;
uniform mat4 uWtReflPI;
uniform float uWtReflOn;
uniform vec3 uWtPile[7];
uniform vec4 uWtHull[2];
uniform vec4 uWtHullS[2];
uniform vec4 uWtRip[8];
void wtLocal(vec2 p, float t, inout vec2 grad, inout float foam) {
  for (int i = 0; i < 7; i++) {
    vec3 pl = uWtPile[i];
    vec2 d = p - pl.xy;
    float r = length(d);
    if (r < 3.2 && pl.z > 0.0) {
      float rr = max(r - pl.z, 0.0);
      float env = exp(-rr * 1.5);
      float ph = rr * 26.0 - t * 7.5;
      grad += (d / max(r, 0.001)) * (0.0032 * 26.0 * cos(ph) * env);
      foam += (1.0 - smoothstep(0.02, 0.17, rr)) * (0.55 + 0.45 * sin(atan(d.y, d.x + 0.0001) * 5.0 + t * 1.3));
    }
  }
  for (int i = 0; i < 2; i++) {
    vec4 hu = uWtHull[i];
    vec4 hs = uWtHullS[i];
    if (hs.x <= 0.0) continue;
    vec2 d = p - hu.xy;
    float cy = cos(hu.z);
    float sy = sin(hu.z);
    vec2 ax = vec2(cy, -sy);
    vec2 az = vec2(sy, cy);
    vec2 l = vec2(dot(d, ax), dot(d, az));
    vec2 v = l - clamp(l, -hs.xy, hs.xy);
    float e = length(v);
    if (e < 7.0) {
      vec2 dl = e > 0.001 ? v / e : vec2(0.0);
      vec2 wd = dl.x * ax + dl.y * az;
      float ph = e * 22.0 - t * 6.0 - hu.w * 4.0 * l.y;
      grad += wd * (0.0028 * 22.0 * cos(ph) * exp(-e * 1.2) * (1.0 + hu.w));
      foam += (1.0 - smoothstep(0.0, 0.2, e)) * (0.5 + 0.5 * cmNoise(p * 9.0 + t * 0.4));
    }
    float U = hu.w;
    if (U > 0.05) {
      float bz = l.y - hs.y;
      if (bz > 0.0 && bz < 45.0) {
        float a = abs(l.x) / max(bz, 0.3);
        float wedge = (1.0 - smoothstep(0.3, 0.46, a));
        float k = min(9.81 / max(U * U, 0.2), 40.0);
        float amp = 0.011 * min(U, 2.2) * exp(-bz / 14.0);
        grad += az * (amp * k * cos(k * bz) * wedge);
        float div = exp(-pow((a - 0.354) / 0.07, 2.0));
        float kd = k * 1.7;
        grad += (sign(l.x) * ax) * (0.6 * amp * kd * cos(kd * (abs(l.x) * 0.94 + bz * 0.33)) * div);
        foam += 0.7 * (1.0 - smoothstep(0.0, hs.x * 1.1, abs(l.x))) * exp(-bz / 2.6) * min(U, 1.5);
      }
      float fz = -l.y - hs.y;
      if (fz > -0.4 && fz < 1.2 && abs(l.x) < hs.x * 1.6) foam += 0.35 * min(U, 1.5) * (1.0 - smoothstep(0.0, 1.2, fz)) * (1.0 - smoothstep(hs.x * 0.4, hs.x * 1.6, abs(l.x)));
    }
  }
  for (int i = 0; i < 8; i++) {
    vec4 rp = uWtRip[i];
    float age = t - rp.z;
    if (rp.w > 0.0 && age > 0.0 && age < 10.0) {
      vec2 d = p - rp.xy;
      float r = length(d);
      float front = 0.06 + 0.46 * age;
      float wdt = 0.16 + 0.2 * age;
      float env = exp(-pow((r - front) / wdt, 2.0)) * exp(-age * 0.4) * rp.w / (1.0 + 1.6 * r);
      float k = 34.0 / (1.0 + 0.3 * age);
      grad += (d / max(r, 0.001)) * (0.009 * k * cos(k * r - 9.0 * age) * env);
      foam += (1.0 - smoothstep(0.0, 0.3, r)) * exp(-age * 2.2) * rp.w;
    }
  }
}
void main() {
  vec3 toC = cameraPosition - vW;
  float dist = length(toC);
  vec3 V = toC / max(dist, 0.001);
  vec2 p = vW.xz;
  float t = uTime;
  vec4 sh = wtShoreAt(p, vSd);
  float sd = sh.x;
  float fetch = sh.y;
  vec2 sg = sh.zw;
  float bed = wtBed(p, sd);
  float depthT = max(${e} - bed, 0.0);
  float depthO = depthT + 1.8 * smoothstep(3.0, 28.0, -sd);
  float fp = max(max(length(dFdx(p)), length(dFdy(p))), 0.0001);
  float gust = wtGustField(p, t);
  float slick = wtSlick(p, t);
  float wind = max(uWind.z, 0.0) * uWtWave.x;
  float gS = wind * gust * (1.0 - 0.72 * slick);
  float gL = wind * mix(1.0, gust, 0.35);
  vec2 q = p - uWind.xy * t * 0.35;
  vec3 env = 0.4 + 1.2 * vec3(cmNoise(q * 0.043 + 3.1), cmNoise(q * 0.12 + 7.7), cmNoise(q * 0.31 + 1.3));
  env *= smoothstep(0.0, 0.45, depthT + 0.04);
  vec2 grad;
  float lost;
  float wh = wtWaves(p, t, fp, fetch, gS, gL, env, grad, lost);
  float foam = 0.0;
  wtLocal(p, t, grad, foam);
  float glen = length(grad);
  if (glen > 1.2) grad *= 1.2 / glen;
  vec3 N = normalize(vec3(-grad.x, 1.0, -grad.y));
  float nv0 = dot(N, V);
  if (nv0 < 0.03) N = normalize(N + vec3(0.0, 0.03 - nv0, 0.0) / max(V.y, 0.03));
  float mss = 0.0004 + lost;
  float NVe = clamp(dot(N, V), 0.0, 1.0);
  float NVf = min(sqrt(NVe * NVe + 0.35 * mss), 1.0);
  float F = min(0.02 + 0.98 * pow(1.0 - NVf, 5.0), 0.86);
  vec3 Rm = reflect(-V, N);
  Rm.y = max(Rm.y, 0.002);
  vec3 R = normalize(vec3(Rm.x, Rm.y + 0.55 * sqrt(mss), Rm.z));
  vec3 sky = ltSky(R);
  vec3 refl = sky;
  if (uWtReflOn > 0.5) {
    vec4 c0 = uWtReflMat * vec4(vW.x, ${e}, vW.z, 1.0);
    vec2 uv0 = c0.xy / max(c0.w, 0.0001);
    float dz = texture2D(uWtReflD, clamp(uv0, 0.0, 1.0)).r;
    vec4 vp = uWtReflPI * vec4(uv0 * 2.0 - 1.0, dz * 2.0 - 1.0, 1.0);
    float vw = abs(vp.w) > 1e-6 ? vp.w : 1e-6;
    float dObj = clamp(length(vp.xyz / vw) - dist, 0.3, 400.0);
    vec4 c1 = uWtReflMat * vec4(vW + normalize(Rm) * dObj, 1.0);
    vec2 uv = c1.xy / max(c1.w, 0.0001);
    float blur = clamp(sqrt(mss) * 0.17 * dObj / (dist + dObj), 0.0, 0.016);
    vec2 bo = vec2(blur * 0.4, blur * 1.6);
    vec4 rc = texture2D(uWtRefl, uv) * 0.36
      + (texture2D(uWtRefl, uv + vec2(0.0, bo.y)) + texture2D(uWtRefl, uv - vec2(0.0, bo.y))) * 0.2
      + (texture2D(uWtRefl, uv + vec2(bo.x, 0.0)) + texture2D(uWtRefl, uv - vec2(bo.x, 0.0))) * 0.12;
    float edge = smoothstep(0.0, 0.03, uv.x) * (1.0 - smoothstep(0.97, 1.0, uv.x)) * smoothstep(0.0, 0.03, uv.y) * (1.0 - smoothstep(0.97, 1.0, uv.y));
    float a = clamp(rc.a, 0.0, 1.0) * edge;
    vec3 rcol = cmSafe(rc.rgb / max(rc.a, 0.001));
    refl = mix(sky, rcol, a);
  }
  vec3 Ls = ltSunDir();
  vec3 Wsun = ltSurface(vec3(1.0), Ls, vW, 0.0, 1.0, 0.0, 0.0);
  if (dot(Wsun, vec3(1.0)) < 0.0001) Wsun = ltShadow(vW, vec3(0.0, 1.0, 0.0)) * min(ltSky(Ls), vec3(1.5)) * 0.6;
  vec3 Hh = normalize(Ls + V);
  float NH = max(dot(N, Hh), 0.0);
  float NL = max(dot(N, Ls), 0.0);
  float a2 = clamp(mss + 0.0016, 0.0005, 0.5);
  float dd = NH * NH * (a2 - 1.0) + 1.0;
  float Dg = a2 / (3.14159 * dd * dd);
  float vis = 0.5 / max(NL * sqrt(NVe * NVe * (1.0 - a2) + a2) + NVe * sqrt(NL * NL * (1.0 - a2) + a2), 0.0001);
  float Fh = 0.02 + 0.98 * pow(1.0 - max(dot(Hh, V), 0.0), 5.0);
  vec3 spec = Wsun * (3.14159 * Dg * vis * Fh * NL * uWtWave.y);
  float cs = max(fp * 3.0, 0.05);
  vec2 cell = floor(p / cs);
  float hr = cmHash12(cell);
  float tw = cmHash12(cell + floor(t * 5.0 + hr * 9.0) * 1.37);
  spec *= 0.5 + 5.5 * pow(tw, 10.0);
  spec = spec / (1.0 + spec / 1.2);
  vec3 litUp = ltSurface(vec3(1.0), vec3(0.0, 1.0, 0.0), vW, 1.0, 1.0, 0.0, 0.0);
  float deep = smoothstep(0.3, 2.2, depthO);
  vec3 alb = mix(vec3(0.075, 0.072, 0.05), vec3(0.03, 0.045, 0.052), deep) * (0.85 + 0.3 * cmNoise(p * 0.07 + 11.0));
  vec3 body = alb * litUp;
  float sinI2 = max(1.0 - NVe * NVe, 0.0);
  float cosT = sqrt(max(1.0 - sinI2 / 1.77, 0.05));
  float Tr = exp(-1.2 * depthO * (1.0 / cosT + 1.0));
  float cau = 0.0;
  if (depthT < 0.9 && dist < 70.0) {
    vec2 cq = p * 2.3 + N.xz * 0.6;
    float k1 = 1.0 - abs(cmNoise(cq + t * vec2(0.21, -0.17)) * 2.0 - 1.0);
    float k2 = 1.0 - abs(cmNoise(cq * 1.37 - t * vec2(0.13, 0.19) + 4.0) * 2.0 - 1.0);
    cau = pow(k1 * k2, 6.0) * (1.0 - smoothstep(0.15, 0.9, depthT)) * smoothstep(0.0, 0.05, depthT) * (1.0 - smoothstep(25.0, 70.0, dist)) * (1.0 - smoothstep(0.03, 0.2, fp));
  }
  vec3 causC = Wsun * max(Ls.y, 0.0) * cau * 0.4 * vec3(0.32, 0.3, 0.22);
  vec3 Cw = refl * F + (1.0 - F) * ((1.0 - Tr) * body + causC * Tr) + spec;
  float tau = (1.0 - F) * Tr;
  float lee = clamp(dot(sg, uWind.xy), 0.0, 1.0);
  float swash = 0.025 * sin(t * 1.25 + dot(p, vec2(0.21, 0.17))) + 0.015 * sin(t * 2.1 + p.x * 0.5) + wh * 0.6;
  float band = (1.0 - smoothstep(0.0, 0.13, depthT - swash)) * step(0.0005, depthT + 0.03);
  float lace = smoothstep(0.45, 0.8, cmNoise(p * 5.3 + uWind.xy * t * 0.05) * 0.6 + cmNoise(p * 17.0 - t * 0.1) * 0.4);
  lace = mix(lace, 0.3, smoothstep(0.05, 0.3, fp));
  float shoreFoam = band * lace * (0.15 + 0.85 * lee) * min(wind * gust, 1.5);
  float scumN = smoothstep(0.58, 0.86, cmNoise(p * 1.7 + 3.0) * 0.7 + cmNoise(p * 7.0) * 0.3);
  float scum = scumN * (0.1 * slick + 0.35 * lee * (1.0 - smoothstep(0.0, 1.2, depthT))) * (1.0 - smoothstep(0.1, 0.5, fp));
  float fa = clamp(shoreFoam * 0.8 + foam * 0.55 * (1.0 - smoothstep(0.08, 0.4, fp)) + scum, 0.0, 0.82);
  float scumShare = scum / max(fa, 0.001);
  vec3 fcol = mix(vec3(0.6, 0.6, 0.56), vec3(0.46, 0.4, 0.23), clamp(scumShare, 0.0, 1.0)) * litUp;
  Cw = mix(Cw, fcol, fa);
  tau *= 1.0 - fa;
  vec3 col = ltAerial(Cw, vW) - tau * ltAerial(vec3(0.0), vW);
  col = min(max(col, vec3(0.0)), vec3(4.0));
  gl_FragColor = vec4(ltFinish(col), clamp(1.0 - tau, 0.0, 1.0));
`+a0+`}
`}const Xa=`
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;function Za(o){return uo(o)+`
varying vec3 vW;
void main() {
  vec2 p = vW.xz;
  vec3 toC = cameraPosition - vW;
  float dist = length(toC);
  vec3 V = toC / max(dist, 0.001);
  vec4 sh = wtShoreAt(p, 2.0);
  float hA = vW.y - 0.03 - ${zt(o.WATER_Y)};
  float t = uTime;
  float lee = clamp(dot(sh.zw, uWind.xy), 0.0, 1.0);
  float n1 = cmNoise(p * 1.3 + 2.0);
  float n2 = cmNoise(p * 6.0);
  float swash = 0.03 + 0.025 * sin(t * 1.25 + dot(p, vec2(0.21, 0.17))) + 0.015 * sin(t * 2.1 + p.x * 0.5);
  float wetTop = 0.12 + 0.16 * lee + 0.1 * n1;
  float damp = 1.0 - smoothstep(wetTop * 0.5, wetTop, hA);
  float fresh = 1.0 - smoothstep(swash * 0.6, swash + 0.02, hA);
  float fp = length(fwidth(p));
  float fine = 1.0 - smoothstep(0.05, 0.25, fp);
  float drift = exp(-pow((hA - (swash + 0.05 + 0.04 * n1)) / 0.018, 2.0)) * lee * smoothstep(0.4, 0.7, n2) * fine;
  float foamL = exp(-pow((hA - swash) / 0.012, 2.0)) * smoothstep(0.35, 0.75, n2) * (0.2 + 0.8 * lee) * fine;
  float mask = (1.0 - smoothstep(2.6, 3.4, sh.x)) * smoothstep(-0.03, 0.01, hA);
  vec3 Nw = normalize(cross(dFdx(vW), dFdy(vW)));
  if (Nw.y < 0.0) Nw = -Nw;
  float F = 0.02 + 0.98 * pow(1.0 - max(dot(Nw, V), 0.0), 5.0);
  vec3 sheen = ltSky(reflect(-V, Nw)) * F * (0.3 * damp + 0.55 * fresh);
  vec3 litUp = ltSurface(vec3(1.0), Nw, vW, 1.0, 1.0, 0.0, 0.0);
  float a = 0.36 * damp + 0.1 * fresh;
  vec3 src = sheen;
  float fa = clamp(foamL * 0.7, 0.0, 0.7);
  src = src * (1.0 - fa) + vec3(0.6, 0.6, 0.56) * litUp * fa;
  a = a + fa * (1.0 - a);
  float da = clamp(drift * 0.8, 0.0, 0.8);
  src = src * (1.0 - da) + vec3(0.2, 0.15, 0.08) * litUp * da;
  a = a + da * (1.0 - a);
  a *= mask;
  src *= mask;
  vec3 col = ltAerial(src, vW) - (1.0 - a) * ltAerial(vec3(0.0), vW);
  col = min(max(col, vec3(0.0)), vec3(4.0));
  gl_FragColor = vec4(ltFinish(col), clamp(a, 0.0, 1.0));
`+a0+`}
`}const Ja=`
attribute vec3 aCol;
attribute vec3 aMat;
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec3 vM;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vC = aCol;
  vM = aMat;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;function Ea(o){const t=zt(o.WATER_Y);return`
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec3 vM;
void main() {
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  float grain = 0.88 + 0.24 * cmNoise(vec2(vW.x + vW.z, vW.y) * vec2(3.0, 23.0));
  vec3 alb = vC * grain;
  float wl = (1.0 - smoothstep(${t} + 0.02, ${t} + 0.16, vW.y));
  alb = mix(alb, alb * vec3(0.5, 0.58, 0.45), wl);
  float rough = mix(vM.x, 0.32, wl);
  vec3 c = ltSurface(alb, N, vW, mix(1.0, 0.7, wl), rough, vM.y + 0.25 * wl, vM.z);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`+a0+`}
`}const tn=`
attribute vec4 aP;
attribute vec4 aQ;
varying vec3 vW;
varying vec3 vN;
varying float vH;
varying float vK;
void main() {
  float h = aP.w;
  float y01 = position.y;
  float kind = aQ.w;
  float wBase = kind < 0.5 ? 0.013 : (kind < 1.5 ? 0.018 : 0.042);
  float taper = kind < 1.5 ? mix(1.0, 0.35, y01) : (1.0 - y01 * y01 * 0.9);
  float plume = kind < 0.5 ? smoothstep(0.8, 0.9, y01) * (1.0 - smoothstep(0.96, 1.0, y01)) : 0.0;
  vec3 base = aP.xyz;
  vec3 toC = cameraPosition - base;
  float dist = length(toC);
  float width = max(wBase * taper + plume * 0.07, dist * 0.0007 * (1.0 - 0.5 * y01));
  vec3 fwd = vec3(sin(aQ.x), 0.0, cos(aQ.x));
  vec3 side = vec3(fwd.z, 0.0, -fwd.x);
  if (kind < 1.5) {
    vec2 c = toC.xz / max(length(toC.xz), 0.001);
    side = vec3(c.y, 0.0, -c.x);
    fwd = vec3(c.x, 0.0, c.y);
  }
  float g = 0.65 + 0.35 * sin(uTime * 0.55 + base.x * 0.045 + base.z * 0.03) * sin(uTime * 0.23 + base.z * 0.02);
  float age = uTime - uGust.x;
  if (age > 0.0 && age < 30.0) g += uGust.y * 0.8 * exp(-age / 9.0);
  float sway = (0.22 + 0.32 * g) * uWind.z + 0.07 * sin(uTime * (1.5 + aQ.z * 0.6) + aQ.z * 6.283);
  float bend = y01 * y01;
  vec3 off = (vec3(uWind.x, 0.0, uWind.y) * sway + vec3(sin(aQ.x), 0.0, cos(aQ.x)) * aQ.y) * bend * h * 0.32;
  vec3 wp = base + side * (position.x * width) + vec3(0.0, y01 * h - dot(off, off) * 0.35 / max(h, 0.2), 0.0) + off;
  vW = wp;
  vN = normalize(fwd * 0.8 + vec3(0.0, 0.3, 0.0));
  vH = y01;
  vK = kind;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`;function en(o){return`
varying vec3 vW;
varying vec3 vN;
varying float vH;
varying float vK;
void main() {
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 alb;
  float tr;
  if (vK < 0.5) {
    alb = mix(vec3(0.24, 0.17, 0.09), vec3(0.38, 0.29, 0.17), vH);
    if (vH > 0.8) alb = vec3(0.36, 0.27, 0.2);
    tr = 0.35;
  } else if (vK < 1.5) {
    alb = mix(vec3(0.045, 0.085, 0.02), vec3(0.09, 0.16, 0.035), vH);
    tr = 0.6;
  } else {
    alb = mix(vec3(0.04, 0.075, 0.02), vec3(0.08, 0.14, 0.04), vH);
    tr = 0.55;
  }
  alb *= 0.85 + 0.3 * cmNoise(vW.xz * 3.1 + vH * 2.0);
  float foot = (1.0 - smoothstep(${zt(o.WATER_Y-.05)}, ${zt(o.WATER_Y+.25)}, vW.y));
  alb *= mix(1.0, 0.5, foot);
  float ao = mix(0.45, 1.0, smoothstep(0.0, 0.55, vH));
  vec3 c = ltSurface(alb, N, vW, ao, 0.75, 0.12, tr);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`+a0+`}
`}function on(o){const t=o.FLOW_PTS.length,e=o.JETTY,a=o.BOAT;return uo(o)+`
attribute vec4 aH;
uniform vec2 uWtFlow[${t}];
uniform float uWtFlowL[${t}];
uniform vec4 uWtHeads;
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
vec2 wtFlowAt(float s, out vec2 dir) {
  s = clamp(s, 0.0, uWtFlowL[${t-1}]);
  vec2 p = uWtFlow[0];
  dir = normalize(uWtFlow[1] - uWtFlow[0]);
  for (int i = 0; i < ${t-1}; i++) {
    float l0 = uWtFlowL[i];
    float l1 = uWtFlowL[i + 1];
    if (s >= l0 && s <= l1) {
      float k = (s - l0) / max(l1 - l0, 0.001);
      p = mix(uWtFlow[i], uWtFlow[i + 1], k);
      dir = normalize(uWtFlow[i + 1] - uWtFlow[i]);
    }
  }
  return p;
}
void main() {
  float age = uWtHeads.x - aH.x * 7.0;
  float lane = floor(aH.y * 2.999);
  float live = step(0.0, age) * uWtHeads.y * (1.0 - smoothstep(380.0, 420.0, age));
  float ag = max(age, 0.0);
  float s = 1.2 + 0.8 * max(ag - 0.9, 0.0) + 0.0025 * ag * ag;
  vec2 dir;
  vec2 c = wtFlowAt(s, dir);
  vec2 nrm = vec2(-dir.y, dir.x);
  float spread = 0.35 + min(s, 220.0) / 110.0;
  float lat = ((lane - 1.0) * 1.25 + (aH.z - 0.5) * 1.3) * spread + 0.45 * sin(ag * 0.21 + aH.w * 6.283);
  lat = clamp(lat, -4.5, 4.5);
  vec2 along = dir * ((aH.w - 0.5) * (1.5 + min(s, 200.0) * 0.06));
  vec2 xz = c + nrm * lat + along;
  vec4 sh = wtShoreAt(xz, -5.0);
  if (sh.x > -0.8) xz -= sh.zw * (sh.x + 0.8);
  vec2 bd = xz - vec2(${zt(a.x)}, ${zt(a.z)});
  float infl = (1.0 - smoothstep(7.0, 13.0, abs(bd.y)));
  if (abs(bd.x) < 3.2 && infl > 0.0) xz.x = ${zt(a.x)} + sign(bd.x + 0.01) * mix(abs(bd.x), 3.2 + abs(bd.x) * 0.4, infl);
  float bob = 0.012 * sin(uTime * 1.9 + xz.x * 1.3 + xz.y * 0.7) + 0.008 * sin(uTime * 3.1 + xz.y * 2.1);
  vec3 pos = vec3(xz.x, ${zt(o.WATER_Y)} + 0.012 + bob, xz.y);
  float k = clamp(age / 0.9, 0.0, 1.0);
  if (age < 0.9) {
    vec3 hand = vec3(${zt(e.b[0]-1.2)}, ${zt(e.y+1.15)}, ${zt(e.b[1]+1)}) + vec3(aH.z - 0.5, 0.0, aH.w - 0.5) * 0.35;
    pos = mix(hand, pos, k) + vec3(0.0, 1.1 * k * (1.0 - k), 0.0);
  }
  float yaw = aH.w * 6.283 + ag * 0.06 * (aH.z - 0.5);
  float tilt = 0.25 * (aH.y - 0.5) + 0.12 * sin(uTime * 1.7 + aH.x * 20.0);
  float tumble = (1.0 - k) * ag * 9.0;
  float cy = cos(yaw);
  float sy = sin(yaw);
  float ct = cos(tilt + tumble);
  float st = sin(tilt + tumble);
  vec3 lp = position * (0.85 + 0.45 * aH.z) * live;
  lp = vec3(lp.x, lp.y * ct - lp.z * st, lp.y * st + lp.z * ct);
  lp = vec3(lp.x * cy + lp.z * sy, lp.y, -lp.x * sy + lp.z * cy);
  vec3 n = normal;
  n = vec3(n.x, n.y * ct - n.z * st, n.y * st + n.z * ct);
  n = vec3(n.x * cy + n.z * sy, n.y, -n.x * sy + n.z * cy);
  vec3 wp = pos + lp;
  vW = wp;
  vN = n;
  vec3 red = vec3(0.62, 0.035, 0.025);
  vec3 yel = vec3(0.78, 0.5, 0.035);
  vec3 wht = vec3(0.74, 0.62, 0.58);
  vec3 col = lane < 0.5 ? red : (lane < 1.5 ? yel : wht);
  if (aH.y * 17.0 - floor(aH.y * 17.0) < 0.12) col = vec3(0.7, 0.18, 0.32);
  vC = col * (0.85 + 0.3 * aH.x);
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`}const an=`
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
void main() {
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 c = ltSurface(vC, N, vW, 1.0, 0.55, 0.15, 0.55);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`+a0+`}
`;async function nn(o,t,e,a){const d=[],l=[],h=[],p=new Map,y=(i,f)=>{const c=i*100003+f;let b=p.get(c);return b===void 0&&(b=d.length/3,d.push(i,t.WATER_Y,f),l.push(Math.max(-60,Math.min(60,e.sdAt(i,f)))),p.set(c,b)),b},x=(i,f,c)=>f>i.x0&&f<i.x1&&c>i.z0&&c<i.z1,n=async(i,f,c,b)=>{let z=Date.now();for(let D=i.z0;D<i.z1;D+=f){for(let A=i.x0;A<i.x1;A+=f){const I=A+f/2,H=D+f/2;if(b&&x(b,I,H))continue;const O=e.blockSide(I,H,c,c);if(O>0){A=e.blockEnd(I)-f;continue}if(O===0&&e.sdAt(I,H)>c)continue;const X=y(A,D),Z=y(A+f,D),rt=y(A+f,D+f),P=y(A,D+f);h.push(X,P,Z,Z,P,rt)}Date.now()-z>24&&(await a.yieldFrame(),z=Date.now())}};await n(yt,3,4.6,null),await n(So,12,11,yt),await n({x0:-480,x1:2448,z0:-2448,z1:96},48,37,So),await a.yieldFrame();const s=new o.BufferGeometry;return s.setAttribute("position",new o.Float32BufferAttribute(d,3)),s.setAttribute("normal",new o.Float32BufferAttribute(new Float32Array(d.length).map((i,f)=>f%3===1?1:0),3)),s.setAttribute("aSd",new o.Float32BufferAttribute(l,1)),s.setIndex(h),s.computeBoundingSphere(),s}async function sn(o,t,e,a){const d=[],l=[],h=new Map,p=(s,i)=>{const f=s*100003+i;let c=h.get(f);if(c===void 0){c=d.length/3;const b=e.groundAt(s,i);d.push(s,(Number.isFinite(b)?b:0)+.03,i),h.set(f,c)}return c};let y=Date.now();const x=1;for(let s=yt.z0;s<yt.z1;s+=x){for(let i=yt.x0;i<yt.x1;i+=x){const f=i+.5,c=s+.5;if(e.blockSide(f,c,-.1,3.6)!==0){i=e.blockEnd(f)-x;continue}if(Math.hypot(f-20,c+100)>380)continue;const b=e.sdAt(f,c);if(b<-.1||b>3.6)continue;const z=p(i,s),D=p(i+x,s),A=p(i+x,s+x),I=p(i,s+x);l.push(z,I,D,D,I,A)}Date.now()-y>20&&(await a.yieldFrame(),y=Date.now())}const n=new o.BufferGeometry;return n.setAttribute("position",new o.Float32BufferAttribute(d,3)),n.setIndex(l),n.computeVertexNormals(),n.computeBoundingSphere(),n}function ln(o){const t=[0,.45,.8,.9,1],e=[],a=[];t.forEach(l=>{e.push(-.5,l,0,.5,l,0)});for(let l=0;l<t.length-1;l++){const h=l*2;a.push(h,h+1,h+2,h+1,h+3,h+2)}const d=new o.InstancedBufferGeometry;return d.setAttribute("position",new o.Float32BufferAttribute(e,3)),d.setIndex(a),d}async function cn(o,t,e,a,d){const l=[];let h=Date.now();for(let x=0;x<6e3&&l.length<90;x++){const n=kt(yt.x0+4,300,e()),s=kt(-440,30,e()),i=e(),f=e(),c=e();if(t.blockSide(n,s,-1.2,.5)!==0)continue;const b=t.sdAt(n,s);b<-1.2||b>.5||Math.hypot(n,s)<24||a(n,s)<6||Math.hypot(n-o.PUNT0.x,s-o.PUNT0.z)<6||Math.hypot(n-o.BOAT.x,s-o.BOAT.z)<14||s>-30&&i>.22||(l.push([n,s,1.2+f*3.4,16+Math.floor(c*52)]),Date.now()-h>20&&(await d.yieldFrame(),h=Date.now()))}const p=[],y=[];for(const[x,n,s,i]of l){for(let f=0;f<i&&p.length/4<3200;f++){const c=e()*he,b=s*Math.sqrt(e())*(.6+.4*e()),z=x+Math.cos(c)*b,D=n+Math.sin(c)*b*.7,A=e(),I=e(),H=e()*he,O=(e()-.5)*.5,X=e();if(t.blockSide(z,D,-1.7,.9)!==0)continue;const Z=t.sdAt(z,D);if(Z<-1.7||Z>.9)continue;const rt=A<.6?0:A<.88?1:2,P=1-.35*j0(b/s),k=(rt===0?kt(1.5,2.6,I):rt===1?kt(.35,.95,I):kt(.6,1.15,I))*P,B=t.groundAt(z,D);p.push(z,Number.isFinite(B)?B-.05:o.WATER_Y-.4,D,k),y.push(H,O,X,rt)}Date.now()-h>20&&(await d.yieldFrame(),h=Date.now())}return{P:new Float32Array(p),Q:new Float32Array(y),count:p.length/4,clumps:l.length}}function rn(o){const t=[];for(let d=0;d<6;d++){const l=d%2===1,h=d/6*he,p=.5,y=(n,s)=>{const i=h+n*p*(.45+.55*Math.sin(Math.PI*Math.min(1,s*.9+.1))),f=(l?.007:.01)+.022*s+.014*s*s;return[Math.cos(i)*f,.052*s*(l?1.08:1),Math.sin(i)*f]},x=[[y(-1,0),y(1,0)],[y(-1,.5),y(1,.5)],[y(-.6,1),y(.6,1)]];for(let n=0;n<2;n++)t.push(...x[n][0],...x[n][1],...x[n+1][0],...x[n][1],...x[n+1][1],...x[n+1][0])}const e=new o.InstancedBufferGeometry,a=new o.BufferGeometry;return a.setAttribute("position",new o.Float32BufferAttribute(t,3)),a.computeVertexNormals(),e.setAttribute("position",a.attributes.position),e.setAttribute("normal",a.attributes.normal),e}function fn(o){const t=new fo(o),e={tar:Ct("#1d1813"),tarL:Ct("#2a2219"),green:Ct("#2c4628"),wood:Ct("#5a4330"),woodD:Ct("#33261b"),pale:Ct("#8a7458"),sail:Ct("#6e321c"),sailD:Ct("#5b2816"),white:Ct("#cfc8b8"),red:Ct("#8a2a20"),blue:Ct("#2a3d66"),skin:Ct("#b98b6e"),coat:Ct("#25262c")},a=new o.BoxGeometry(4.3,1.5,15,6,3,16),d=a.attributes.position;for(let s=0;s<d.count;s++){const i=d.getZ(s),f=d.getY(s),c=Math.max(0,(Math.abs(i)-4)/3.5),b=1-.6*c*c-(f<0?.2*(.5-f/1.5)*(.6+.4*c):0);d.setX(s,d.getX(s)*Math.max(.1,b)),d.setY(s,f+(i<0?.62:.34)*c*c)}a.computeVertexNormals(),t.add(a,Wt(o,0,.32,0),e.tar,.55,.25);for(const s of[-1,1])t.add(new o.BoxGeometry(.09,.16,9.6),Wt(o,s*2.16,1.02,.3),e.green,.6,.15);t.add(new o.BoxGeometry(3.9,.1,8.6),Wt(o,0,1.08,.5),e.wood,.85,.05);for(let s=0;s<6;s++)t.add(new o.BoxGeometry(2.6,.32,.9),Wt(o,0,1.3,-2.2+s*.98,0,1,1,1,0,0),s%2?e.green:Ct("#344f2e"),.7,.1);t.add(new o.BoxGeometry(2.7,.1,6),Wt(o,0,1.5,.25),e.woodD,.8,.05),t.add(new o.BoxGeometry(2.6,1.05,2.9),Wt(o,0,1.62,4.6),e.woodD,.75,.08),t.add(new o.BoxGeometry(2.9,.12,3.25),Wt(o,0,2.2,4.6),e.green,.6,.12);for(const s of[-1,1])for(const i of[4,5.1])t.add(new o.BoxGeometry(.03,.34,.45),Wt(o,s*1.31,1.75,i),e.white,.3,.4);t.add(new o.CylinderGeometry(.07,.07,.7,6),Wt(o,.8,2.55,5.4),e.tar,.6,.1);for(const s of[-1,1]){const i=new o.CylinderGeometry(1.15,1.15,.08,14,1,!1,0,Math.PI);i.rotateZ(Math.PI/2),t.add(i,Wt(o,s*2.27,.25,-.9,0,1,1.7,1,0,s*.08),e.tarL,.6,.15)}t.add(new o.BoxGeometry(.12,1.6,1),Wt(o,0,.55,7.75),e.tarL,.6,.1),t.add(new o.BoxGeometry(.08,.08,1.8),Wt(o,0,1.45,6.9,0,1,1,1,.15),e.wood,.8,.05);{const s=ye(o,[0,.9,-3],[0,13.6,-3],.2,7);t.add(s.g,s.m,e.woodD,.8,.05)}{const s=ye(o,[0,1.65,-3],[5.9,1.78,-3.2],.12);t.add(s.g,s.m,e.woodD,.8,.05)}{const s=ye(o,[0,9,-3],[4.6,11.4,-3.3],.1);t.add(s.g,s.m,e.woodD,.8,.05)}const l=new o.BufferGeometry,h=[],p=[],y=7,x=(s,i)=>{const f=kt(.1,5.8,s),c=kt(.1,4.5,s),b=kt(1.8,1.9,s),z=kt(9.05,11.3,s);return[kt(f,c,i),kt(b,z,i),-3.15-.6*Math.sin(Math.PI*s)*Math.sin(Math.PI*Math.min(1,i*1.08))]};for(let s=0;s<=y;s++)for(let i=0;i<=y;i++)h.push(...x(i/y,s/y));for(let s=0;s<y;s++)for(let i=0;i<y;i++){const f=s*(y+1)+i;p.push(f,f+1,f+y+1,f+1,f+y+2,f+y+1)}l.setAttribute("position",new o.Float32BufferAttribute(h,3)),l.setIndex(p),l.computeVertexNormals(),t.add(l,new o.Matrix4,e.sail,.85,.05,.5);for(const s of[.3,.55]){const i=x(.02,s),f=x(.98,s),c=ye(o,[i[0],i[1],i[2]-.03],[f[0],f[1],f[2]-.03],.02,4);t.add(c.g,c.m,e.sailD,.9,.02,.3)}const n=new o.BufferGeometry;n.setAttribute("position",new o.Float32BufferAttribute([0,10.6,-3.1,.25,1.7,-7.3,-2.7,1.9,-5],3)),n.computeVertexNormals(),t.add(n,new o.Matrix4,e.sailD,.85,.05,.45);for(const[s,i]of[[[0,13.2,-3],[0,1.2,-7.4]],[[0,12.8,-3],[2,1.1,1]],[[0,12.8,-3],[-2,1.1,1]]]){const f=ye(o,s,i,.018,3);t.add(f.g,f.m,e.woodD,.9,.02)}return t.add(new o.BoxGeometry(.02,.12,.9),Wt(o,0,13.55,-2.5),e.red,.8,.02,.4),t.add(new o.BoxGeometry(.02,.12,.9),Wt(o,0,13.43,-2.5),e.white,.8,.02,.4),t.add(new o.BoxGeometry(.02,.12,.9),Wt(o,0,13.31,-2.5),e.blue,.8,.02,.4),t.add(new o.CylinderGeometry(.17,.22,1.05,8),Wt(o,-.35,1.68,6.2),e.coat,.85,.05),t.add(new o.SphereGeometry(.12,8,6),Wt(o,-.35,2.33,6.2),e.skin,.7,.05),t.add(new o.CylinderGeometry(.13,.15,.1,8),Wt(o,-.35,2.47,6.2),e.coat,.85,.05),t.geometry()}function dn(o,t){const e=new fo(o),a={wood:Ct("#6a5238"),woodD:Ct("#3d2e20"),pale:Ct("#8f7a5c"),tar:Ct("#241d16")};e.add(new o.BoxGeometry(1.3,.1,4.2),Wt(o,0,0,0),a.tar,.7,.1);for(const l of[-1,1])e.add(new o.BoxGeometry(.06,.36,4.2),Wt(o,l*.63,.16,0),a.woodD,.75,.1),e.add(new o.BoxGeometry(.1,.05,4.2),Wt(o,l*.63,.36,0),a.wood,.7,.1);for(const l of[-1,1])e.add(new o.BoxGeometry(1.3,.32,.06),Wt(o,0,.17,l*2.1,0,1,1,1,l*.38),a.woodD,.75,.1);for(const l of[-1,.9])e.add(new o.BoxGeometry(1.2,.05,.32),Wt(o,0,.26,l),a.pale,.8,.05);for(let l=0;l<9;l++)e.add(new o.BoxGeometry(.11,.015,3.9),Wt(o,-.52+l*.13,.06,0),l%2?a.wood:a.pale,.85,.04);const d=[Ct("#b51d12"),Ct("#d99a10"),Ct("#d8c9b8"),Ct("#c13250")];for(let l=0;l<26;l++){const h=(t()-.5)*.8,p=-1.4-t()*.5,y=.1+t()*.12;e.add(new o.SphereGeometry(.05,5,4),Wt(o,h,y,p,t()*3,1,.8,1),d[l%4],.6,.1,.5)}return e.add(new o.BoxGeometry(.5,.18,.35),Wt(o,.2,.17,1.4,.3),Ct("#7d6a48"),.9,.03),e.geometry()}function un(o){const t=new fo(o);return t.add(new o.CylinderGeometry(.022,.028,4.4,6),Wt(o,0,2.2,0),Ct("#7a6448"),.8,.05),t.add(new o.CylinderGeometry(.03,.03,.14,6),Wt(o,0,.05,0),Ct("#2a241c"),.6,.2),t.geometry()}async function vn(o){const{THREE:t,layout:e,shared:a}=o,d=e.WATER_Y,l=new t.Group;l.name="tulip-water";const h=[],p=o.random(18864),y=Ua(p,e.WIND),x=await Ya(e,o,t);h.push(x.tex),await o.yieldFrame();const n=e.JETTY,s=n.a[0],i=n.a[1],f=Math.hypot(n.b[0]-s,n.b[1]-i),c=(n.b[0]-s)/f,b=(n.b[1]-i)/f,z=Math.atan2(n.b[0]-s,n.b[1]-i),D=(v,T,$=0)=>{const at=(v-s)*c+(T-i)*b,it=(v-s)*-b+(T-i)*c;return at>-1.2-$&&at<f+$&&Math.abs(it)<n.w+$},A=(v,T)=>{const $=j0(((v-s)*c+(T-i)*b)/f)*f;return Math.hypot(v-(s+c*$),T-(i+b*$))},I=[];for(const v of[.05,.5,.97])for(const T of[-1,1]){const $=kt(s,n.b[0],v)+Math.cos(z)*T*(n.w-.1),at=kt(i,n.b[1],v)-Math.sin(z)*T*(n.w-.1);I.push(new t.Vector3($,at,x.sdAt($,at)<.3?.1:0))}I.push(new t.Vector3(n.b[0]+.5,n.b[1],x.sdAt(n.b[0]+.5,n.b[1])<.3?.12:0));const H={uWtShore:{value:x.tex},uWtRegA:{value:new t.Vector4(yt.x0,yt.z0,yt.x1,yt.z1)},uWtShoreSz:{value:new t.Vector4(x.size[0],x.size[1],1/x.size[0],1/x.size[1])},uWtWave:{value:new t.Vector4(1,.8,0,0)}},O=Object.assign({},H,{uWtRefl:{value:null},uWtReflD:{value:null},uWtReflMat:{value:new t.Matrix4},uWtReflPI:{value:new t.Matrix4},uWtReflOn:{value:0},uWtPile:{value:I},uWtHull:{value:[new t.Vector4(e.PUNT0.x,e.PUNT0.z,e.PUNT0.yaw,0),new t.Vector4(e.BOAT.x,e.BOAT.z,e.BOAT.yaw,0)]},uWtHullS:{value:[new t.Vector4(.66,2.12,0,0),new t.Vector4(2.05,7.4,0,0)]},uWtRip:{value:Array.from({length:8},()=>new t.Vector4(0,0,-1e4,0))}}),X={transparent:!0,blending:t.CustomBlending,blendEquation:t.AddEquation,blendSrc:t.OneFactor,blendDst:t.OneMinusSrcAlphaFactor,blendSrcAlpha:t.OneFactor,blendDstAlpha:t.OneMinusSrcAlphaFactor},Z=await nn(t,e,x,o);await o.yieldFrame();const rt=te(t,o,{uniforms:O,vertexShader:Ka,fragmentShader:Qa(e,y),depthWrite:!0,...X}),P=new t.Mesh(Z,rt);P.name="tulip-water-surface",P.renderOrder=-2,P.userData.noReflect=!0,l.add(P),await o.yieldFrame();const k=await sn(t,e,x,o),B=te(t,o,{uniforms:H,vertexShader:Xa,fragmentShader:Za(e),depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,...X}),J=new t.Mesh(k,B);J.name="tulip-water-shore",J.renderOrder=-1,J.userData.noReflect=!0,l.add(J),await o.yieldFrame();const W=te(t,o,{vertexShader:Ja,fragmentShader:Ea(e),side:t.DoubleSide}),L=v=>(v.setAttribute("aCol",v.attributes.color),v.deleteAttribute("color"),v),S=new t.Mesh(L(fn(t)),W);S.name="tulip-water-barge",S.position.set(e.BOAT.x,d,e.BOAT.z),S.rotation.y=e.BOAT.yaw,S.userData.ltCaster=!0,l.add(S),await o.yieldFrame();const N=new t.Mesh(L(dn(t,p)),W);N.name="tulip-water-punt",N.userData.ltCaster=!0,l.add(N);const U=new t.Mesh(L(un(t)),W);U.name="tulip-water-pole",N.add(U),await o.yieldFrame();const Y=await cn(e,x,p,A,o),E=ln(t);E.setAttribute("aP",new t.InstancedBufferAttribute(Y.P,4)),E.setAttribute("aQ",new t.InstancedBufferAttribute(Y.Q,4)),E.instanceCount=Y.count;const lt=te(t,o,{vertexShader:tn,fragmentShader:en(e),side:t.DoubleSide}),ft=new t.Mesh(E,lt);ft.name="tulip-water-reeds",ft.frustumCulled=!1,ft.visible=Y.count>0,l.add(ft),await o.yieldFrame();const Dt=e.FLOW_PTS.length,Bt=[0];for(let v=1;v<Dt;v++)Bt.push(Bt[v-1]+Math.hypot(e.FLOW_PTS[v][0]-e.FLOW_PTS[v-1][0],e.FLOW_PTS[v][1]-e.FLOW_PTS[v-1][1]));const _t=900,n0=new Float32Array(_t*4);for(let v=0;v<_t*4;v++)n0[v]=p();const Tt=rn(t);Tt.setAttribute("aH",new t.InstancedBufferAttribute(n0,4)),Tt.instanceCount=_t;const Vt=Object.assign({},H,{uWtFlow:{value:e.FLOW_PTS.map(v=>new t.Vector2(v[0],v[1]))},uWtFlowL:{value:Bt},uWtHeads:{value:new t.Vector4(0,0,0,0)}}),V=te(t,o,{uniforms:Vt,vertexShader:on(e),fragmentShader:an,side:t.DoubleSide}),Gt=new t.Mesh(Tt,V);Gt.name="tulip-water-heads",Gt.frustumCulled=!1,Gt.visible=!1,l.add(Gt),await o.yieldFrame();const ut={rt:null,cam:new t.PerspectiveCamera,busy:!1,key:NaN,last:-1e9,fails:0,renders:0,miss:0,hidden:[]},r0=new t.Vector3,Qt=new t.Vector3,$0=new t.Vector3,Et=new t.Vector3,I0=new t.Matrix4,P0=new t.Vector3(0,1,0),g0=new t.Vector3(0,d,0),S0=new t.Plane,f0=new t.Vector4,b0=new t.Vector4,D0=new t.Vector2,s0=new t.Color,ne=new t.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);let z0=!1;function l0(v,T){if(z0||ut.busy||ut.fails>2||!T||!T.isPerspectiveCamera||T===ut.cam||!v||typeof v.setRenderTarget!="function"||typeof v.getDrawingBufferSize!="function")return;r0.setFromMatrixPosition(T.matrixWorld);const $=a.state.camera;if($&&T!==$&&ut.miss<120){ut.miss++,O.uWtReflOn.value=0;return}if($&&T===$&&(ut.miss=0),O.uWtReflOn.value=ut.renders>0?1:0,!(r0.y>d+.02)){O.uWtReflOn.value=0;return}v.getDrawingBufferSize(D0);const at=Math.max(64,Math.floor(D0.x*.5)),it=Math.max(64,Math.floor(D0.y*.5)),et=T.matrixWorld.elements,ct=T.projectionMatrix.elements;let wt=at*7.13+it*3.31;for(let jt=0;jt<16;jt++)wt+=et[jt]*(jt+1)*.917+ct[jt]*(jt+3)*.371;const St=a.state.clock;if(wt===ut.key&&St-ut.last<1/20&&St>=ut.last)return;ut.rt?(ut.rt.width!==at||ut.rt.height!==it)&&ut.rt.setSize(at,it):(ut.rt=new t.WebGLRenderTarget(at,it,{type:t.HalfFloatType,depthBuffer:!0,generateMipmaps:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter}),ut.rt.depthTexture=new t.DepthTexture(at,it),O.uWtRefl.value=ut.rt.texture,O.uWtReflD.value=ut.rt.depthTexture);const xt=ut.cam;I0.extractRotation(T.matrixWorld),Qt.subVectors(g0,r0).reflect(P0).negate().add(g0),$0.set(0,0,-1).applyMatrix4(I0).add(r0),Et.subVectors(g0,$0).reflect(P0).negate().add(g0),xt.position.copy(Qt),xt.up.set(0,1,0).applyMatrix4(I0).reflect(P0),xt.lookAt(Et),xt.far=T.far,xt.near=T.near,xt.layers.mask=T.layers.mask,xt.updateMatrixWorld(),xt.projectionMatrix.copy(T.projectionMatrix),O.uWtReflMat.value.copy(ne).multiply(xt.projectionMatrix).multiply(xt.matrixWorldInverse),S0.setFromNormalAndCoplanarPoint(P0,g0).applyMatrix4(xt.matrixWorldInverse),f0.set(S0.normal.x,S0.normal.y,S0.normal.z,S0.constant);const It=xt.projectionMatrix.elements;b0.x=(Math.sign(f0.x)+It[8])/It[0],b0.y=(Math.sign(f0.y)+It[9])/It[5],b0.z=-1,b0.w=(1+It[10])/It[14],f0.multiplyScalar(2/f0.dot(b0)),It[2]=f0.x,It[6]=f0.y,It[10]=f0.z+1,It[14]=f0.w,xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),O.uWtReflPI.value.copy(xt.projectionMatrixInverse);const Jt=ut.hidden;Jt.length=0;const F0=jt=>{jt&&jt.visible&&(jt.visible=!1,Jt.push(jt))};F0(P),F0(J),F0(mt),o.light&&o.light.group&&F0(o.light.group),o.root.traverseVisible(jt=>{jt.userData&&jt.userData.noReflect&&F0(jt)});const Y0=v.getRenderTarget(),O0=v.autoClear,ce=v.getClearAlpha(),K0=v.xr?v.xr.enabled:!1,H0=v.shadowMap?v.shadowMap.autoUpdate:!1;v.getClearColor(s0),ut.busy=!0;let Q0=!1;try{v.xr&&(v.xr.enabled=!1),v.shadowMap&&(v.shadowMap.autoUpdate=!1),v.setRenderTarget(ut.rt),v.setClearColor(0,0),v.state&&v.state.buffers&&v.state.buffers.depth.setMask(!0),v.clear(!0,!0,!0),v.autoClear=!1,v.render(o.root,xt),Q0=!0}catch(jt){ut.fails++,ut.fails===1&&console.warn("[tulip water] reflection pass failed, falling back to sky-only reflections",jt)}finally{v.autoClear=O0,v.setClearColor(s0,ce),v.setRenderTarget(Y0),v.xr&&(v.xr.enabled=K0),v.shadowMap&&(v.shadowMap.autoUpdate=H0);for(const jt of Jt)jt.visible=!0;Jt.length=0,ut.busy=!1,T.viewport!==void 0&&v.state&&v.state.viewport(T.viewport)}O.uWtReflOn.value=Q0?1:0,Q0&&(ut.key=wt,ut.last=St,ut.renders++)}P.onBeforeRender=(v,T,$)=>l0(v,$);let Lt=0,d0=1,j=!1,bt=-1e9;const ht=new t.SphereGeometry(.035,6,4),mt=new t.Mesh(ht,W);mt.geometry.setAttribute("aCol",new t.Float32BufferAttribute(new Float32Array(ht.attributes.position.count*3).fill(.12),3)),mt.geometry.setAttribute("aMat",new t.Float32BufferAttribute(new Float32Array(ht.attributes.position.count*3).map((v,T)=>T%3===0?.6:.1),3)),mt.visible=!1,l.add(mt);const dt={t0:-1e9,from:[0,0,0],to:[0,0,0]},st=O.uWtRip.value;let Pt=0;const Ot=(v,T,$,at=0)=>{st[Pt++%st.length].set(v,T,Lt+at,$)},u0=()=>{for(const v of st)v.set(0,0,-1e4,0)},R={x:e.PUNT0.x,z:e.PUNT0.z,yaw:e.PUNT0.yaw,v:0,w:0,riding:!1,stroke:0,lastPush:0};function Xt(v){const T=.018*Math.sin(v*1.3)+.008*Math.sin(v*2.3+1);if(N.position.set(R.x,d-.02+T,R.z),N.rotation.set(.012*Math.sin(v*.9)-.01*R.v,R.yaw,.016*Math.sin(v*1.1)+.05*R.w),R.riding){const $=Math.sin(R.stroke);U.position.set(.62,-.9+.25*$,1.7+.5*$),U.rotation.set(-.32-.22*$,0,-.06)}else U.position.set(.38,.3,2.05),U.rotation.set(-Math.PI/2,0,0)}Xt(0);const R0=O.uWtHull.value,Zt={hw:2.4,hl:7.9},v0=(v,T,$=0)=>{const at=v-e.BOAT.x,it=T-e.BOAT.z,et=Math.cos(e.BOAT.yaw),ct=Math.sin(e.BOAT.yaw);return Math.abs(at*et-it*ct)<Zt.hw+$&&Math.abs(at*ct+it*et)<Zt.hl+$},t0=(v,T,$)=>{const at=-Math.sin($),it=-Math.cos($);for(const et of[-1.9,0,1.9]){const ct=v+at*et,wt=T+it*et;if(x.sdAt(ct,wt)>(et===0?-.9:-.3)||D(ct,wt,.45)||v0(ct,wt,.6))return!1}return!0},pe=(()=>{const v=e.WATER_PTS.map(St=>St.slice());let T=v.findIndex(St=>St[0]===40&&St[1]===-8);T<0&&(T=10);const $=-b,at=c,it=n.w+.15,et=f+.4,ct=(St,xt)=>[s+c*St+$*xt,i+b*St+at*xt],wt=Math.sign($*18+at*8)||1;return v.splice(T+1,0,ct(2.3,-wt*it),ct(et,-wt*it),ct(et,wt*it),ct(2.3,wt*it)),v})(),Ge=[{type:"polygon",points:pe,kind:"water",message:"湖水又深又凉。栈桥边拴着一条平底小船，想到水上去就撑它吧。"}],ze=v=>{const T=v&&v.player&&v.player.position,$=T&&T.length>=3?[Number(T[0]),Number(T[1]),Number(T[2])]:null;return $&&$.every(Number.isFinite)?$:null},me=(v,T,$)=>v?[kt(v[0],T[0],$),kt(v[1],T[1],$),kt(v[2],T[2],$)]:T,se=(v,T)=>{const $=Number(v&&v[T]);return Number.isFinite($)?Math.max(-1,Math.min(1,$)):0},we=Math.sign((e.PUNT0.x-s)*-b+(e.PUNT0.z-i)*c)||1,le=[+(s+c*f*.82+-b*we*(n.w-.25)).toFixed(2),+(n.y+1).toFixed(2),+(i+b*f*.82+c*we*(n.w-.25)).toFixed(2)],G0={id:"tulip-water-punt",label:"撑平底船到湖上去",radius:1.9,position:le.slice(),use(v){const T=ze(v);let $=0;return R.riding=!0,R.v=0,R.w=0,{hint:"撑船 · W/S 前进后退 · A/D 转向 · Shift 用力撑 · F 靠岸上去",update(at,it){const et=ae(at);$+=et;const ct=se(it,"forward"),wt=se(it,"strafe"),St=ct*(it&&it.run?.8:.45);R.v+=(St-.3*R.v-.12*R.v*Math.abs(R.v))*et,R.w+=(-wt*.55*(.35+Math.min(1,Math.abs(R.v)))-1.6*R.w)*et;const xt=R.yaw+R.w*et,It=R.x-Math.sin(xt)*R.v*et,Jt=R.z-Math.cos(xt)*R.v*et;if(t0(It,Jt,xt)?(R.x=It,R.z=Jt,R.yaw=xt):Math.abs(R.v)>.05?(Ot(R.x-Math.sin(R.yaw)*2.1*Math.sign(R.v),R.z-Math.cos(R.yaw)*2.1*Math.sign(R.v),.8),R.v*=-.25,R.w*=.5):(R.v=0,R.w*=.5),Math.abs(ct)>.05&&(R.stroke+=et*(it&&it.run?3.2:2.2),Math.sin(R.stroke)>.95&&Lt-R.lastPush>.8)){R.lastPush=Lt;const K0=Math.cos(R.yaw),H0=Math.sin(R.yaw);Ot(R.x+K0*.75+H0*2.3,R.z-H0*.75+K0*2.3,.7)}Xt(Lt);const F0=Math.cos(R.yaw),Y0=Math.sin(R.yaw),O0=1.25,ce=[R.x+Y0*O0,N.position.y+.3+1.6,R.z+F0*O0];return{eye:me(T,ce,Pe(0,.9,$)),yaw:R.yaw}},exit(){R.riding=!1,R.v=0,R.w=0,Xt(Lt);for(let at=1.5;at<=8;at+=.5)for(let it=0;it<16;it++){const et=it/16*he,ct=R.x+Math.cos(et)*at,wt=R.z+Math.sin(et)*at;if((x.sdAt(ct,wt)>1||D(ct,wt,-.3))&&!e.pointInPoly(ct,wt,pe)&&e.pointInPoly(ct,wt,e.BOUNDS.points)){const St=D(ct,wt)?n.y:e.groundH(ct,wt);return G0.position[0]=+ct.toFixed(2),G0.position[1]=+((Number.isFinite(St)?St:0)+1).toFixed(2),G0.position[2]=+wt.toFixed(2),{feet:[ct,wt]}}}return R.x=e.PUNT0.x,R.z=e.PUNT0.z,R.yaw=e.PUNT0.yaw,G0.position.splice(0,3,...le),Xt(Lt),{feet:[n.b[0]-c*1.5,n.b[1]-b*1.5]}}}}},Me=Math.atan2(-c,-b),Oe={id:"tulip-water-jetty-seat",label:"坐在栈桥尽头看水",radius:1.4,position:[+(n.b[0]-c*.4).toFixed(2),+(n.y+.9).toFixed(2),+(n.b[1]-b*.4).toFixed(2)],use(v){const T=ze(v);let $=0,at=0,it=!0,et=0;const ct=[n.b[0]-c*.15,n.y+1,n.b[1]-b*.15];return{hint:"坐在栈桥尽头 · A/D 转头 · 空格 往水里丢一颗石子 · F 起身",update(wt,St){const xt=ae(wt);$+=xt,at=Math.max(-.9,Math.min(.9,at-se(St,"strafe")*xt*.6));const It=!!(St&&St.jump);if(It&&!it&&Lt-dt.t0>.6){et++;const F0=Me+at,Y0=-Math.sin(F0),O0=-Math.cos(F0),ce=4+3*(et*.618%1),K0=(et*.414%1-.5)*2.4,H0=ct[0]+Y0*ce+O0*K0,Q0=ct[2]+O0*ce-Y0*K0;x.sdAt(H0,Q0)<-.3&&(dt.t0=Lt,dt.from=[ct[0]+Y0*.3,ct[1]-.25,ct[2]+O0*.3],dt.to=[H0,d,Q0],Ot(H0,Q0,1,.75))}it=It;const Jt=[ct[0],ct[1]+.004*Math.sin($*1.2),ct[2]];return{eye:me(T,Jt,Pe(0,.9,$)),yaw:Me+at}},exit(){return{feet:[n.b[0]-c*1.4,n.b[1]-b*1.4]}}}}};let ie=e.BOAT.x-8;for(let v=e.BOAT.x-6;v>e.BOAT.x-22;v-=.5)if(x.sdAt(v,e.BOAT.z)>1.8){ie=v;break}const ke=e.groundH(ie,e.BOAT.z);let r=0;const u={id:"tulip-water-barge",label:"和帆船上的船夫打招呼",radius:2.6,position:[+ie.toFixed(2),+((Number.isFinite(ke)?ke:0)+1.1).toFixed(2),e.BOAT.z],use(){const v=["船夫在舵柄边抬了抬帽子：「早！今天风小，帆鼓不太起来，到哈勒姆得走一整天。」","「这帆是用橡树皮熬的汁浸过的，所以是棕红色。浸过的帆布不怕水，也不容易烂。」","「舱里装的是球茎，不是花。花头早就剪掉了——你看水上漂的那些，就是从田里剪下来的。」","船身两侧那两块扇形大木板叫披水板。运河和湖水都浅，船底是平的，靠它放下去挡住侧风。"];return v[r++%v.length]}},m=[G0,Oe,u],F=v=>{v=Math.max(0,Math.min(Bt[Dt-1],v));for(let T=0;T<Dt-1;T++)if(v<=Bt[T+1]){const $=(v-Bt[T])/Math.max(.001,Bt[T+1]-Bt[T]);return[kt(e.FLOW_PTS[T][0],e.FLOW_PTS[T+1][0],$),kt(e.FLOW_PTS[T][1],e.FLOW_PTS[T+1][1],$)]}return e.FLOW_PTS[Dt-1].slice()},M=v=>1.2+.8*Math.max(v-.9,0)+.0025*v*v,C=[{id:"tulip-canal-flow",label:"让花头顺运河漂走",position:[e.FLOW_PTS[0][0],+(d+.6).toFixed(2),e.FLOW_PTS[0][1]],focus:()=>{const v=Lt-bt-3.5;if(!(v>-3.5&&v<420))return[e.FLOW_PTS[1][0],d+.5,e.FLOW_PTS[1][1]];const T=F(M(Math.max(0,v)));return[T[0],d+.5,T[1]]},run(){bt=Lt,a.events.flow=a.state.clock;for(let v=0;v<4;v++){const T=F(1.2+v*.7);Ot(T[0]+(v-1.5)*.9,T[1]+v%2*.8,.9,.9+v*1.6)}return"花农把一筐剪下的花头倒进湖里。红的、黄的、白的花头连成几条彩带，随着水流和风慢慢漂进运河，从帆船两边绕过去，一直漂向天边。"}}];function K(v,T){if(z0)return;const $=ae(T);Lt=Number.isFinite(v)?v:Lt+$,H.uWtWave.value.x=kt(.3,1,Pe(0,1,d0));const at=Lt-bt;Gt.visible=at>=0&&at<425,Vt.uWtHeads.value.set(Gt.visible?at:0,Gt.visible?1:0,0,0),S.position.y=d+.03*Math.sin(Lt*.8),S.rotation.set(.006*Math.sin(Lt*.6),e.BOAT.yaw,.01*Math.sin(Lt*.7+1)),R.riding||(Math.hypot(R.x-e.PUNT0.x,R.z-e.PUNT0.z)<.5&&(R.yaw=e.PUNT0.yaw+.05*Math.sin(Lt*.13)),R.v*=Math.exp(-$*2)),Xt(Lt),R0[0].set(R.x,R.z,R.yaw,Math.abs(R.v)),R0[1].set(e.BOAT.x,e.BOAT.z,e.BOAT.yaw,0);const it=(Lt-dt.t0)/.75;if(mt.visible=it>=0&&it<1,mt.visible){const et=dt.from,ct=dt.to;mt.position.set(kt(et[0],ct[0],it),kt(et[1],ct[1],it)+1.6*it*(1-it),kt(et[2],ct[2],it))}}function G(v){d0=j0(Number.isFinite(v)?v:1),H.uWtWave.value.x=kt(.3,1,Pe(0,1,d0))}function Q(){R.riding=!1,R.x=e.PUNT0.x,R.z=e.PUNT0.z,R.yaw=e.PUNT0.yaw,R.v=0,R.w=0,R.stroke=0,G0.position.splice(0,3,...le),bt=-1e9,Gt.visible=!1,Vt.uWtHeads.value.set(0,0,0,0),dt.t0=-1e9,mt.visible=!1,u0(),r=0,ut.key=NaN,Xt(Lt)}function q(v){v=!!v,v!==j&&(j=v,a.events.flow===bt&&(a.events.flow=-1e9),Q())}function vt(){if(z0)return;z0=!0,P.onBeforeRender=()=>{};const v=[x.tex];ut.rt&&v.push(ut.rt.depthTexture,ut.rt),io(l,v)}return{group:l,actions:C,interactables:m,blockers:[],hazards:Ge,details:["湖面被四月的风吹皱：迎风的近岸像一面镜子，越往下风处细浪越密，一阵阵风掠过水面时能看见暗色的风纹","逆光下太阳在运河和湖面上拉出一条闪烁的光带；对岸、风车和棕帆平底船的倒影被细浪揉碎","岸边是湿润的泥线、被风推到下风岸的花粉与泡沫和一丛丛芦苇，栈桥木桩脚下有一圈圈细小的涟漪"],update:K,setEntrance:G,setExploring:q,dispose:vt,sdAt:x.sdAt,stats:()=>({reflections:ut.renders,reeds:Y.count,reedClumps:Y.clumps,waterTris:Z.index.count/3,skirtTris:k.index.count/3,shore:x.stats()})}}const hn={"tulip-mill-brake":{duration:10.5,positions:[[-9.5,2.9,-46.5],[-1.5,3.6,-29]],targets:[[-24.3,10.8,-64],[-19,2.6,-52]],fov:50,roll:.03},"tulip-canal-flow":{duration:12,positions:[[47.5,3.7,5],[30,2.6,-38]],targets:[[45.6,.1,-10],[6,1.2,-140]],fov:52,roll:-.025},"tulip-sunbreak":{duration:11,positions:[[2.5,5.6,-5],[9,15,-20]],targets:[[8.5,36,-100],[-8,.5,-110]],fov:56,roll:.02}},pn=["tulip-mill-brake","tulip-canal-flow","tulip-sunbreak"];async function xn(o,t){const e=t&&typeof t.yieldFrame=="function"?t.yieldFrame:null,a=async()=>{e&&await e()};o&&o.isTexture&&(o.userData.keep=!0);const d=new De;d.name="tulip-fields-windmill";const l=la(Ze),h={THREE:Ze,layout:sa,shared:l,glow:o,root:d,yieldFrame:a,random:k=>Jo(k),light:null},p=await pa(h);h.light=p,d.add(p.group),await a();const y=await Oa(h);d.add(y.group),await a();const x=await vn(h);d.add(x.group),await a();const n=[p,y,x],s=new Map;for(const k of n)for(const B of k.actions||[])s.set(B.id,B);const i=pn.map(k=>s.get(k)).filter(Boolean).map(k=>{const B=k.shot||hn[k.id];return B?Object.assign(k,{shot:B}):k}),f=(k,B)=>{let J=y.heightAt?y.heightAt(k,B):_o(k,B);return Number.isFinite(J)||(J=0),J},c=f(ge[0],ge[1])+eo,b={spawn:[ge[0],+c.toFixed(2),ge[1]],eyeHeight:eo,heightAt:f,spawnTarget:[oo[0],+(c-1.2).toFixed(2),oo[1]],speed:2.6,flyCeiling:45,bounds:Io,edge:{style:"wind",width:12},blockers:n.flatMap(k=>k.blockers||[]),hazards:n.flatMap(k=>k.hazards||[]),interactables:n.flatMap(k=>k.interactables||[])};let z=0,D=!0,A=!1,I=1,H=!1;function O(k){k=Math.min(1,Math.max(0,Number.isFinite(k)?k:1)),I=k,l.uniforms.uEntrance.value=k;for(const B of n)B.setEntrance&&B.setEntrance(k)}function X(k,B,J){if(H)return;const W=D?ae(B):0;z+=W,l.state.clock=z,l.state.dt=W,l.state.camera=J||null,l.state.motion=D,l.uniforms.uTime.value=z;for(const L of n)L.update&&L.update(z,W,J)}function Z(k){if(k=!!k,k!==A){A=k,l.state.exploring=k,l.uniforms.uExplore.value=k?1:0;for(const B of n)B.setExploring&&B.setExploring(k);b.blockers=n.flatMap(B=>B.blockers||[]),b.hazards=n.flatMap(B=>B.hazards||[]),b.interactables=n.flatMap(B=>B.interactables||[])}}function rt(){for(const k of n)k.prepareExplore&&k.prepareExplore()}function P(){if(!H){H=!0;for(const k of[...n].reverse())try{k.dispose&&k.dispose()}catch(B){console.error(B)}}}return O(1),X(0,0),{group:d,view:{position:[...Ao],target:[...No],fov:Po,exposure:.85,environment:0,bloom:[.1,.4,1.1],background:"#a3adbc",orbitScale:5,...p.view||{}},details:n.flatMap(k=>k.details||[]).concat(["四月的荷兰球茎田：一块块花田按品种排成红、粉、黄、白的色带，中间隔着草埂和细细的排水沟","黑色的莱茵斯堡风车站在小路边，四片风翼慢慢转着；右边是开阔的湖，运河一直伸向地平线"]).slice(0,8),actions:i,explore:b,get entranceValue(){return I},setEntrance:O,setMotion(k){D=!!k},setExploring:Z,prepareExplore:rt,interact(k){const B=i[k];B&&typeof B.react=="function"&&B.react()},update:X,dispose:P}}const yn={subtitle:"Where the wind paints in tulips.",location:"RIJNSBURG · APRIL 1886",caption:"风车转一圈，风就替画家把整片平原重新上了一遍色。",poem:`把红、黄、白交给风，
让它一垄一垄，铺到天边去。`,action:"让风吹过花田",response:"风已经出发了。愿你心里那片田野，也开满颜色。",transition:"走进，四月荷兰的花田与风。",features:["逆光透亮的郁金香色带与草埂水沟","会转的莱茵斯堡风车与扫过花田的翼影","湖口运河、棕帆平底船与漂流的花头"],chord:[52,59,63,68]};export{xn as createScene,yn as story};
