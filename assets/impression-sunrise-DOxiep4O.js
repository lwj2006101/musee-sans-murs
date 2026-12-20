import{G as no,a8 as De}from"./three-WDu9lCLB.js";import{s as ro}from"./index-4nYvZeOU.js";const re=Math.PI*2,Ue=[0,6.4,24],qe=[9,4.2,-80],Ye=50,Me=.262,ze=-.045,Fe=.168,lo=.021,je=n=>[Math.sin(Me)*Math.cos(n),Math.sin(n),-Math.cos(Me)*Math.cos(n)],io=je(Fe),co=n=>ze+(Fe-ze)*le(.02,.92,n),Se=(()=>{const x=Math.hypot(.55,-.45);return[.55/x,-.45/x]})(),uo=0,ye=-1.1,de=-47,Xe=2.4,fo=-96.6,Ze=-420,Ke=124,se={x0:-47,x1:-7,z0:27,z1:33},Wt={x0:-7,x1:7,z0:22,z1:38,top:1.3},Qt={x0:-104,x1:22,z0:-134,z1:84},po=-40.6,mo=[-35,-80,-125],ho=[2,-8],vo=[9.35,30],xo=[-50.6,8],wo=[-50.4,41.5],yo=[-5.4,36.4],bo={x0:-125,x1:-46,z0:104,z1:125},Jt=n=>Math.min(1,Math.max(0,n));function le(n,e,x){const O=Jt((x-n)/(e-n));return O*O*(3-2*O)}const ae=(n,e,x)=>n+(e-n)*x,Tt=(n,e=0)=>Number.isFinite(n)?n:e,mt=n=>{const e=(+n).toFixed(4);return e.includes(".")?e:e+".0"},Ge=(n,e,x,O,_,f)=>n>=x&&n<=O&&e>=_&&e<=f,He=n=>n<-20?2.35:ae(2.35,Wt.top,Jt((n+20)/13));function Ie(n,e){const x=Tt(Number(n)),O=Tt(Number(e));return Ge(x,O,Wt.x0,Wt.x1,Wt.z0,Wt.z1)?Wt.top:x<=de&&O>=Ze&&O<=Ke?Xe:Ge(x,O,se.x0,se.x1,se.z0,se.z1)?He(x):ye}const go=(n,e)=>Ie(n,e)===ye,Mo=[{type:"box",min:[de+.1,-150],max:[40,Wt.z0-.05]},{type:"box",min:[de+.1,Wt.z0-.05],max:[Wt.x0-.05,se.z0-.05]},{type:"box",min:[de+.1,se.z1+.05],max:[Wt.x0-.05,100]},{type:"box",min:[Wt.x0-.05,Wt.z1+.05],max:[40,100]},{type:"box",min:[Wt.x1+.05,Wt.z0-.05],max:[40,Wt.z1+.05]}],ke=1.62,pe=[0,30],Qe=[10,3.2,-40],Ee={type:"polygon",points:[[Qt.x0,Qt.z0],[Qt.x1,Qt.z0],[Qt.x1,Qt.z1],[Qt.x0,Qt.z1]]},$e={style:"mist",width:8},Je=2.6,to=36,zo=1700,So=Object.freeze(Object.defineProperty({__proto__:null,BELL:yo,BENCH:xo,BOUNDS:Qt,EASEL:wo,EDGE:$e,EYE:ke,FLY_CEILING:to,HORIZON_R:zo,HOTEL:bo,ICON_HOME:ho,JETTY:se,LANDING:Wt,MOOR:vo,QUAY_TOP:Xe,QUAY_X:de,QUAY_Z0:Ze,QUAY_Z1:Ke,SEABED_Y:ye,SHIPS_Z:mo,SHIP_X:po,SPAWN:pe,SPAWN_TARGET:Qe,SPEED:Je,SUN_AZ:Me,SUN_DIR:io,SUN_EL0:ze,SUN_EL1:Fe,SUN_R:lo,TAU:re,VIEW_FOV:Ye,VIEW_POS:Ue,VIEW_TARGET:qe,WALK_BOUNDS:Ee,WARE_X:fo,WATER_HAZARDS:Mo,WATER_Y:uo,WIND:Se,clamp01:Jt,fin:Tt,fx:mt,groundH:Ie,isWater:go,jettyH:He,mix:ae,sstep:le,sunDirFor:je,sunElAt:co},Symbol.toStringTag,{value:"Module"}));function ko(n){return{uniforms:{uTime:{value:0},uEntrance:{value:1},uWind:{value:new n.Vector4(Se[0],Se[1],1,0)},uGust:{value:new n.Vector4(-1e4,0,0,0)},uSunEl:{value:.168},uExplore:{value:0}},events:{scull:-1e9,breeze:-1e9,gulls:-1e9,bell:-1e9},state:{clock:0,dt:0,camera:null,exploring:!1,motion:!0}}}const we=`
uniform float uTime;
uniform float uEntrance;
uniform vec4 uWind;
uniform vec4 uGust;
uniform float uSunEl;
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
`,Yt=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function te(n,e,{uniforms:x={},vertexShader:O,fragmentShader:_,light:f=!0,...o0}){const H=f&&e.light?e.light:null;return new n.ShaderMaterial({uniforms:Object.assign({},e.shared.uniforms,H?H.uniforms:{},x),vertexShader:we+O,fragmentShader:we+(H?H.chunk:"")+_,...o0})}function Pe(n,e=[]){const x=new Set,O=new Set,_=new Set;n.traverse(f=>{f.geometry&&!x.has(f.geometry)&&(x.add(f.geometry),f.geometry.dispose());const o0=f.material?Array.isArray(f.material)?f.material:[f.material]:[];for(const H of o0)if(!O.has(H)){O.add(H);for(const J of Object.values(H.uniforms||{})){const A=J&&J.value;A&&A.isTexture&&!_.has(A)&&!(A.userData&&A.userData.keep)&&(_.add(A),A.dispose())}H.dispose()}});for(const f of e)f&&typeof f.dispose=="function"&&f.dispose()}const ie=n=>Math.min(.1,Math.max(0,Number(n)||0)),Le={skyLow:[.85,.42,.3],skyHigh:[.7,.36,.33],peach:[1.05,.5,.32],lilac:[.44,.39,.52],streak:[.34,.35,.47],haze:[.155,.33,.53],ambUp:[.42,.37,.44],ambHor:[.19,.31,.46],ambDown:[.07,.12,.17],ambSun:[.2,.12,.09],smoke:[.16,.21,.25]},Lo={skyLow:[.22,.14,.2],skyHigh:[.13,.11,.2],peach:[.36,.18,.18],lilac:[.12,.12,.22],streak:[.1,.1,.17],haze:[.05,.09,.16],ambUp:[.11,.1,.16],ambHor:[.05,.08,.13],ambDown:[.02,.035,.05],ambSun:[.04,.02,.02],smoke:[.05,.07,.09]},ht={kA:.0135,HA:12,kB:6e-4,HB:100,kC:2e-5,bankAmp:.5,bankScale:1/110,bankSpeed:1.1},Ao=1700,Wo=6,fe=[1.45,.13,.06],No=[1,.62,.75],xe=16,st={res:1024,W:64,H:34,ahead:60,range:1300,stale:240,gap:4,gapHeavy:10,minEl:.035},_e=13,Ht=12,$t=16,Fo=[[95,16.2,-138.1,1.3,1],[175.3,14.6,-137.1,1.2,0],[-60,34.5,-318,1.6,0],[40,38.5,-326,1.6,0],[118,30.5,-320,1.6,0],[210,36.5,-330,1.6,0],[-210,28.5,-322,1.6,0]],Io=n=>Math.min(1,Math.max(0,n)),Et=(n,e,x)=>{const O=Io((x-n)/(e-n));return O*O*(3-2*O)},me=(n,e,x)=>n+(e-n)*x,Po=(n,e,x)=>[me(n[0],e[0],x),me(n[1],e[1],x),me(n[2],e[2],x)],Ot=(n,e=0)=>Number.isFinite(n)?n:e;function Ve(n,e,x,O){const _=Math.min(4e3,Math.max(0,n))/O,f=Math.min(4e3,Math.max(0,e))/O,o0=f-_,H=Math.exp(-Math.min(_,60)),J=Math.exp(-Math.min(f,60));return x*(Math.abs(o0)>.001?(H-J)/o0:Math.exp(-Math.min(.5*(_+f),60)))}function Bo(n,e,x){const O=n+e*x;return(Ve(n,O,ht.kA,ht.HA)+Ve(n,O,ht.kB,ht.HB)+ht.kC)*x}function Co(n,e){const x=Math.max(Math.sin(e),.025);return(ht.kA*ht.HA*Math.exp(-8/ht.HA)+ht.kB*ht.HB*Math.exp(-8/ht.HB))/x}function Oe(n){const e=Math.max(-.06,n),x=e*180/Math.PI,_=1/Math.max(.01,Math.sin(e)+.50572*Math.pow(Math.max(.05,x+6.07995),-1.6364)),f=[.042,.097,.24],o0=[.17,.21,.27];return[0,1,2].map(H=>Math.exp(-(f[H]+o0[H])*_))}const Ae=n=>Et(-.012,.03,n);function Do(n,e){const x=Et(n.SUN_EL0,n.SUN_EL1,e),O={};for(const n0 of Object.keys(Le))O[n0]=Po(Lo[n0],Le[n0],x);const _=Oe(e),f=Ae(e),o0=_.map(n0=>Wo*Math.pow(n0,.75)*f),H=Math.exp(-Math.min(40,Co(8,e))),J=o0.map((n0,T)=>n0*H*No[T]),A=Oe(n.SUN_EL1)[0],C=Math.exp(-Bo(n.VIEW_POS[1],Math.sin(n.SUN_EL1),Ao)),i0=Et(0,n.SUN_EL1,e),j0=fe[0]/Math.max(.05,C)*Math.pow(Math.max(_[0],1e-6)/A,.6)*Et(-.03,0,e),M0=[j0,j0*me(.06,fe[1]/fe[0],i0),j0*me(.025,fe[2]/fe[0],i0)];return{pal:O,sunAbove:o0,hazeWarm:J,disc:M0,shadowK:Et(st.minEl,.09,e)}}const Go=`
uniform vec3 uLtSunDir;
uniform vec3 uLtSunCol;
uniform vec3 uLtSunDisc;
uniform float uLtSunR;
uniform vec3 uLtSkyLow;
uniform vec3 uLtSkyHigh;
uniform vec3 uLtPeach;
uniform vec3 uLtLilac;
uniform vec3 uLtStreak;
uniform vec3 uLtHaze;
uniform vec3 uLtHazeWarm;
uniform vec3 uLtAmbUp;
uniform vec3 uLtAmbHor;
uniform vec3 uLtAmbDown;
uniform vec3 uLtAmbSun;
uniform vec4 uLtFog;
uniform vec4 uLtFog2;
uniform vec4 uLtClear;
uniform vec4 uLtBank;
uniform sampler2D uLtShMap;
uniform mat4 uLtShMat;
uniform vec4 uLtShInfo;
uniform vec4 uLtShRes;

float ltSat(float x) { return clamp(x, 0.0, 1.0); }

vec3 ltSunDir() {
  float l = length(uLtSunDir);
  return l > 1e-5 ? uLtSunDir / l : vec3(0.2553, 0.1672, -0.9523);
}

// mean of k * exp(-y / H) along a straight segment between heights ya and yb (closed form)
float ltLayer(float ya, float yb, float k, float H) {
  float hh = max(H, 0.01);
  float a = clamp(ya, 0.0, 4000.0) / hh;
  float b = clamp(yb, 0.0, 4000.0) / hh;
  float dy = b - a;
  float ea = exp(-min(a, 60.0));
  float eb = exp(-min(b, 60.0));
  float m = abs(dy) > 1e-3 ? (ea - eb) / dy : exp(-min(0.5 * (a + b), 60.0));
  return k * m;
}

// the sea breeze: 0 = untouched mist, 1 = torn open (a front sweeping along x)
float ltBreeze(vec2 xz) {
  return uLtClear.x * smoothstep(uLtClear.y, uLtClear.y + max(uLtClear.z, 1.0), xz.x);
}

// slow fog banks drifting with the wind (density multiplier around 1)
float ltBank(vec2 xz) {
  float n = cmNoise(xz * uLtFog2.z + uLtBank.xy);
  return 1.0 + uLtFog2.y * (2.0 * n - 1.0);
}

// optical depth of the harbour air between ro and ro + dir * d
float ltTau(vec3 ro, vec3 dir, float d) {
  float ye = ro.y + dir.y * d;
  float dA = ltLayer(ro.y, ye, uLtFog.x, uLtFog.y);
  float dB = ltLayer(ro.y, ye, uLtFog.z, uLtFog.w);
  vec2 q1 = ro.xz + dir.xz * (min(d, 150.0) * 0.55);
  vec2 q2 = ro.xz + dir.xz * (min(d, 1100.0) * 0.7);
  float bank = 0.5 * (ltBank(q1) + ltBank(q2));
  float clr = 0.5 * (ltBreeze(q1) + ltBreeze(q2));
  float t = (dA * bank * (1.0 - 0.72 * clr) + dB * (1.0 - 0.35 * clr) + uLtFog2.x) * d;
  return clamp(t, 0.0, 60.0);
}

// Henyey-Greenstein phase (unnormalised by 4 pi, peak (1 + g) / (1 - g)^2)
float ltHG(float mu, float g) {
  float g2 = g * g;
  return (1.0 - g2) / pow(max(1.0 + g2 - 2.0 * g * mu, 1e-4), 1.5);
}

// colour the mist scatters towards the eye: blue-grey skylight + a peach forward lobe around the sun
vec3 ltFogColor(vec3 dir) {
  vec3 L = ltSunDir();
  float mu = clamp(dot(dir, L), -1.0, 1.0);
  vec3 c = mix(uLtHaze, uLtLilac, smoothstep(0.02, 0.3, dir.y) * 0.3);
  c += uLtHazeWarm * (0.006 * ltHG(mu, 0.8) + 0.010 * ltHG(mu, 0.3));
  return c;
}

// transmittance of the air between the camera and wp
float ltFogT(vec3 wp) {
  vec3 v = wp - cameraPosition;
  float d = length(v);
  if (!(d > 1e-3)) return 1.0;
  return exp(-ltTau(cameraPosition, v / d, d));
}

// aerial perspective / harbour mist towards the camera
vec3 ltAerial(vec3 col, vec3 wp) {
  vec3 v = wp - cameraPosition;
  float d = length(v);
  if (!(d > 1e-3)) return col;
  vec3 dir = v / d;
  float T = exp(-ltTau(cameraPosition, dir, d));
  return col * T + ltFogColor(dir) * (1.0 - T);
}

// sky above the mist: apricot low towards the sun, salmon higher, lilac-grey zenith and anti-sun side
vec3 ltSkyAbove(vec3 d) {
  vec3 L = ltSunDir();
  float el = d.y;
  vec2 h = d.xz;
  vec2 s = L.xz;
  float hl = length(h);
  float sl = length(s);
  float ca = (hl > 1e-4 && sl > 1e-4) ? dot(h, s) / (hl * sl) : 0.0;
  float warm = pow(max(ca, 0.0), 4.0);
  vec3 low = mix(uLtSkyLow, uLtPeach, warm * 0.85);
  vec3 c = mix(low, uLtSkyHigh, smoothstep(0.08, 0.55, el));
  c = mix(c, uLtLilac, smoothstep(0.45, 1.0, el) * 0.55);
  c = mix(c, uLtLilac * 0.9, (1.0 - warm) * (1.0 - smoothstep(-0.8, 0.0, ca)) * 0.4);
  return c;
}

// the small low sun: slightly oblate near the horizon (refraction), limb-darkened; soft = 1 for reflections
// returns coverage (0..1, limb darkening included)
float ltSunMask(vec3 d, float soft) {
  vec3 L = ltSunDir();
  float mu = dot(d, L);
  if (mu < 0.99) return 0.0;
  vec3 tx = cross(L, vec3(0.0, 1.0, 0.0));
  float txl = length(tx);
  tx = txl > 1e-4 ? tx / txl : vec3(1.0, 0.0, 0.0);
  vec3 ty = cross(tx, L);
  float ox = dot(d, tx);
  float oy = dot(d, ty);
  float squash = mix(0.84, 1.0, smoothstep(0.0, 0.12, L.y));
  float r = length(vec2(ox, oy / squash));
  float R = max(uLtSunR, 1e-4);
  float e = R * mix(0.05, 0.6, ltSat(soft));
  float disc = 1.0 - smoothstep(R - e, R + e, r);
  float q = ltSat(r / R);
  float limb = 1.0 - 0.4 * (1.0 - sqrt(max(1.0 - q * q, 0.0)));
  float hz = smoothstep(-0.0035, 0.0015, d.y);
  return disc * limb * hz;
}
vec3 ltSunDiscAt(vec3 d, float soft) {
  return uLtSunDisc * ltSunMask(d, soft);
}

// sky seen through the whole depth of the harbour air (same fog as the geometry: seamless horizon)
vec3 ltSkyCompose(vec3 d, vec3 above) {
  float T = exp(-ltTau(cameraPosition, d, 1700.0));
  return above * T + ltFogColor(d) * (1.0 - T);
}

// sky radiance (also for reflections): no cloud detail, soft-edged disc
vec3 ltSky(vec3 dir) {
  float l = length(dir);
  vec3 d = l > 1e-5 ? dir / l : vec3(0.0, 1.0, 0.0);
  vec3 above = ltSkyAbove(d) + ltSunDiscAt(d, 1.0) * 0.8;
  return ltSkyCompose(d, above);
}

// very cheap sky / mist colour for glossy surfaces (no noise)
vec3 ltSkyLite(vec3 R) {
  float y = R.y;
  vec3 c = mix(uLtHaze, mix(uLtSkyLow, uLtSkyHigh, smoothstep(0.15, 0.6, y)), smoothstep(0.02, 0.35, y));
  c = mix(c, uLtAmbDown, smoothstep(0.0, 0.3, -y));
  vec3 L = ltSunDir();
  float mu = max(dot(R, L), 0.0);
  c += uLtHazeWarm * (0.25 * pow(mu, 24.0) + 0.06 * pow(mu, 4.0));
  return c;
}

// skylight + mist irradiance (as a radiance multiplier for albedo), brighter on the sunrise side
vec3 ltAmbient(vec3 n) {
  float up = clamp(n.y, -1.0, 1.0);
  vec3 a = mix(uLtAmbHor, uLtAmbUp, smoothstep(0.0, 1.0, up));
  a = mix(a, uLtAmbDown, smoothstep(0.0, 1.0, -up));
  vec3 L = ltSunDir();
  vec2 lh = L.xz;
  float ll = length(lh);
  float side = ll > 1e-4 ? dot(n.xz, lh / ll) : 0.0;
  return a + uLtAmbSun * max(side, 0.0);
}

// direct sun radiance reaching wp: reddened by the air mass (uniform) and dimmed by the mist above wp
vec3 ltSunAt(vec3 wp) {
  vec3 L = ltSunDir();
  float up = smoothstep(-0.012, 0.03, L.y);
  if (up <= 0.0) return vec3(0.0);
  float s = max(L.y, 0.025);
  float y = clamp(wp.y, 0.0, 4000.0);
  float clr = ltBreeze(wp.xz);
  float hA = max(uLtFog.y, 0.01);
  float hB = max(uLtFog.w, 0.01);
  float t = (uLtFog.x * hA * exp(-y / hA) * (1.0 - 0.72 * clr) + uLtFog.z * hB * exp(-y / hB) * (1.0 - 0.35 * clr)) / s;
  return uLtSunCol * (exp(-min(t, 40.0)) * up);
}

// one bilinear 2x2 depth comparison
float ltShTap(vec2 uv, float z) {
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

// 1 = fully lit, 0 = fully shadowed. Soft (the mist and the low sun blur every edge); 1.0 when no map.
float ltShadow(vec3 wp, vec3 N) {
  if (uLtShInfo.x < 0.5 || uLtShInfo.w <= 0.0) return 1.0;
  vec3 dv = wp - cameraPosition;
  if (dot(dv, dv) > 48400.0) return 1.0;
  vec3 L = ltSunDir();
  float nlen = length(N);
  vec3 n = nlen > 1e-5 ? N / nlen : vec3(0.0, 1.0, 0.0);
  float nl = dot(n, L);
  float tx = uLtShInfo.y;
  float sg = nl >= 0.0 ? 1.0 : -1.0;
  vec3 p = wp + n * (sg * tx * (0.8 + 2.0 * (1.0 - abs(nl)))) + L * (tx * 1.5);
  vec4 sc = uLtShMat * vec4(p, 1.0);
  vec3 s = sc.xyz / max(abs(sc.w), 1e-5) * 0.5 + 0.5;
  vec2 e2 = min(s.xy, 1.0 - s.xy);
  float inside = smoothstep(0.0, 0.05, min(e2.x, e2.y)) * step(0.0, s.z) * step(s.z, 0.999);
  if (inside <= 0.0) return 1.0;
  float z = s.z - uLtShInfo.z;
  vec2 o = uLtShRes.zw * 1.5;
  float v = 0.25 * (ltShTap(s.xy + vec2(-o.x, -0.5 * o.y), z) + ltShTap(s.xy + vec2(o.x, 0.5 * o.y), z)
                  + ltShTap(s.xy + vec2(0.5 * o.x, -o.y), z) + ltShTap(s.xy + vec2(-0.5 * o.x, o.y), z));
  float vis = mix(1.0, v, inside * ltSat(uLtShInfo.w));
  return vis >= 0.0 ? ltSat(vis) : 1.0;
}

// full surface response: ambient (skylight + mist), sun through the mist (wrapped Lambert, GGX),
// glossy sky reflection, back-lit translucency (sails, smoke, rigging) and a back-lit rim
vec3 ltSurface(vec3 albedo, vec3 N, vec3 wp, float ao, float rough, float spec, float trans) {
  vec3 L = ltSunDir();
  float nlen = length(N);
  vec3 n = nlen > 1e-5 ? N / nlen : vec3(0.0, 1.0, 0.0);
  vec3 vv = cameraPosition - wp;
  float vl = length(vv);
  vec3 V = vl > 1e-5 ? vv / vl : vec3(0.0, 0.0, 1.0);
  vec3 al = clamp(albedo, vec3(0.0), vec3(1.0));
  float occ = ltSat(ao);
  float r = clamp(rough, 0.04, 1.0);
  float sp = ltSat(spec);
  float tr = ltSat(trans);
  float nl = dot(n, L);
  float nlp = max(nl, 0.0);
  float nv = max(dot(n, V), 1e-3);
  float sh = ltShadow(wp, n);
  vec3 Es = ltSunAt(wp) * sh;
  float dif = ltSat((nl + 0.08) / 1.08);
  vec3 col = al * (ltAmbient(n) * occ + Es * dif);
  vec3 hv = L + V;
  float hl = length(hv);
  vec3 H = hl > 1e-4 ? hv / hl : n;
  float nh = max(dot(n, H), 0.0);
  float vh = max(dot(V, H), 0.0);
  float a = r * r;
  float a2 = a * a;
  float dd = nh * nh * (a2 - 1.0) + 1.0;
  float D = a2 / max(3.14159265 * dd * dd, 1e-6);
  float k = a * 0.5 + 1e-3;
  float G = 1.0 / max((nlp * (1.0 - k) + k) * (nv * (1.0 - k) + k), 1e-4);
  float F0 = 0.02 + 0.06 * sp;
  float F = F0 + (1.0 - F0) * pow(max(1.0 - vh, 0.0), 5.0);
  float spc = min(D * G * F * 0.25, 24.0) * nlp;
  col += Es * (sp * spc);
  vec3 R = reflect(-V, n);
  float Fv = F0 + (1.0 - F0) * pow(max(1.0 - nv, 0.0), 5.0);
  col += ltSkyLite(R) * (sp * Fv * (1.0 - r) * (1.0 - r) * occ);
  float bl = max(dot(-V, L), 0.0);
  float fwd = 0.6 * pow(bl, 8.0) + 0.2 * bl * bl;
  col += al * Es * (tr * (fwd + 0.3 * max(-nl, 0.0)));
  float rim = pow(max(1.0 - nv, 0.0), 4.0) * bl * bl * bl;
  col += (uLtAmbSun * 0.5 + Es * 0.15) * (rim * occ * (0.35 + 0.65 * sp + 0.5 * tr));
  return max(col, vec3(0.0));
}

// last call before output: NaN / Inf guard and clamp (half-float bloom must never see garbage)
vec3 ltFinish(vec3 col) {
  vec3 c = col;
  if (!(c.r == c.r) || !(c.g == c.g) || !(c.b == c.b)) c = vec3(0.0);
  return clamp(c, vec3(0.0), vec3(6.0));
}
`,_o=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = vec4(p.xy, p.w * 0.99999, p.w);
}
`,Vo=`
varying vec3 vDir;
// a stratus deck 1.5 km up, torn into long east-west streaks, lit pink from below near the sun
vec3 ltSkyClouds(vec3 d, vec3 c) {
  float el = d.y;
  float vis = smoothstep(0.025, 0.12, el) * (1.0 - smoothstep(0.75, 0.98, el));
  if (vis <= 0.0) return c;
  vec2 p = d.xz / max(el, 0.03) * 1500.0;
  vec2 q = vec2(p.x * 0.00042, p.y * 0.0021) + vec2(uTime * 0.0006 * uWind.x, uTime * 0.0006 * uWind.y);
  float f = cmFbm(q);
  float f2 = cmNoise(q * vec2(3.0, 5.0) + 3.7);
  float cov = smoothstep(0.42, 0.72, f + 0.12 * (f2 - 0.5));
  vec3 L = ltSunDir();
  float mu = max(dot(d, L), 0.0);
  float lit = 0.35 + 0.65 * mu * mu * mu;
  vec3 cloud = mix(uLtStreak, uLtPeach * 1.2, lit * smoothstep(-0.02, 0.1, L.y + 0.04));
  return mix(c, cloud * (0.95 + 0.1 * f2), cov * vis * 0.7);
}
void main() {
  float l = length(vDir);
  vec3 d = l > 1e-5 ? vDir / l : vec3(0.0, 1.0, 0.0);
  vec3 c = ltSkyCompose(d, ltSkyClouds(d, ltSkyAbove(d)));
  // the disc outshines the veil of mist in front of it (no dark hole while it is still dim)
  float m = ltSunMask(d, 0.0);
  if (m > 0.0) {
    vec3 sd = uLtSunDisc * exp(-ltTau(cameraPosition, d, 1700.0));
    float w = smoothstep(0.0, 1.0, sd.r / max(c.r, 0.05));
    c = c * (1.0 - m * 0.65 * w) + sd * m;
  }
  c += (cmHash12(gl_FragCoord.xy + fract(uTime * 7.0) * 61.0) - 0.5) * 0.004;
  gl_FragColor = vec4(ltFinish(c), 1.0);
`+Yt+`}
`,Oo=`
attribute vec4 aMist;
attribute vec4 aSize;
attribute vec4 aZone;
uniform vec4 uLtVeil;
uniform vec4 uLtClear;
varying vec2 vUv;
varying vec3 vW;
varying float vSeed;
varying float vOp;
void main() {
  vec3 c = aMist.xyz;
  float s = aMist.w;
  float drift = uLtVeil.x * (0.7 + 0.6 * fract(s * 5.3));
  vec2 zw = max(aZone.zw, vec2(1.0));
  vec2 xz = mod(c.xz + uWind.xy * drift - aZone.xy, zw);
  float ex = min(xz.x, zw.x - xz.x) / zw.x;
  float ez = min(xz.y, zw.y - xz.y) / zw.y;
  float edge = smoothstep(0.0, 0.12, ex) * smoothstep(0.0, 0.12, ez);
  c.xz = xz + aZone.xy;
  c.x += sin(uTime * 0.018 + s * 6.283) * 6.0;
  c.y += sin(uTime * 0.05 + s * 11.0) * 0.6;
  float pass = uLtClear.x * smoothstep(uLtClear.y, uLtClear.y + max(uLtClear.z, 1.0), c.x);
  c.x -= pass * (30.0 + 40.0 * fract(s * 3.3));
  vec3 toC = c - cameraPosition;
  vec3 right = normalize(vec3(-toC.z, 0.0, toC.x) + vec3(1e-4, 0.0, 0.0));
  vec3 wp = c + right * (position.x * aSize.x) + vec3(0.0, position.y * aSize.y, 0.0);
  vUv = position.xy + 0.5;
  vW = wp;
  vSeed = s;
  vOp = aSize.z * edge * (1.0 - 0.8 * pass) * uLtVeil.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`,Ro=`
varying vec2 vUv;
varying vec3 vW;
varying float vSeed;
varying float vOp;
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float n1 = cmNoise(vec2(p.x * 2.6 + vSeed * 17.0 + uTime * 0.01, p.y * 1.4 + vSeed * 3.0));
  float n2 = cmNoise(vec2(p.x * 1.2 + vSeed * 5.0, p.y * 6.0 + vSeed * 9.0 - uTime * 0.02));
  float yy = p.y + (n1 - 0.5) * 0.7 * (1.0 - p.x * p.x);
  float vert = smoothstep(-1.0, -0.35, yy) * (1.0 - smoothstep(-0.1, 0.9, yy));
  float hor = 1.0 - smoothstep(0.45, 1.0, abs(p.x) + (n2 - 0.5) * 0.3);
  float m = vert * hor * (0.6 + 0.4 * n2);
  vec3 V = vW - cameraPosition;
  float dist = max(length(V), 1e-3);
  vec3 dir = V / dist;
  float a = m * vOp * smoothstep(5.0, 30.0, dist) * (1.0 - smoothstep(650.0, 1100.0, dist));
  a *= smoothstep(0.0, 2.2, vW.y);
  if (a < 0.003) discard;
  vec3 col = ltFogColor(dir) * (0.95 + 0.1 * n1);
  gl_FragColor = vec4(ltFinish(col), clamp(a, 0.0, 1.0));
`+Yt+`}
`,To=`
attribute vec4 aBase;
attribute vec4 aPuff;
uniform vec4 uLtBurst;
varying vec2 vUv;
varying vec3 vW;
varying float vA;
varying float vSeed;
varying float vAge;
void main() {
  float sc = aBase.w;
  float boost = aPuff.z > 0.5 ? uLtBurst.x : 0.0;
  float rate = aPuff.y * (1.0 + boost * 1.5);
  float age = fract(uTime * rate + aPuff.x);
  float rise = 22.0 * sc * (1.0 + boost * 0.5);
  vec3 c = aBase.xyz;
  c.y += rise * (1.0 - exp(-age * 2.2)) / (1.0 - exp(-2.2));
  c.xz += uWind.xy * (age * age * 26.0 * sc * max(uWind.z, 0.2) + age * 4.0);
  c.x += sin(age * 6.0 + aPuff.w * 20.0) * 1.4 * age * sc;
  c.z += cos(age * 5.0 + aPuff.w * 13.0) * 1.0 * age * sc;
  float size = mix(1.4, 8.5 + boost * 5.0, sqrt(age)) * sc * (0.8 + 0.4 * fract(aPuff.w * 7.0));
  vec3 rt = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 wp = c + (rt * position.x + up * position.y) * size;
  vUv = position.xy + 0.5;
  vW = wp;
  vSeed = aPuff.w;
  vAge = age;
  vA = smoothstep(0.0, 0.07, age) * (1.0 - smoothstep(0.4, 1.0, age)) * (0.42 + boost * 0.3) * step(0.001, sc);
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`,Uo=`
uniform vec3 uLtSmokeCol;
varying vec2 vUv;
varying vec3 vW;
varying float vA;
varying float vSeed;
varying float vAge;
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float n = cmNoise(p * 2.2 + vec2(vSeed * 31.0, vSeed * 7.0 - vAge * 2.0));
  float n2 = cmNoise(p * 4.7 + vec2(vSeed * 17.0, vSeed * 3.0));
  float r = length(p) + (n - 0.5) * 0.5 + (n2 - 0.5) * 0.18;
  float m = 1.0 - smoothstep(0.2, 1.0, r);
  float a = m * vA;
  if (a < 0.003) discard;
  vec3 V = vW - cameraPosition;
  float dist = max(length(V), 1e-3);
  vec3 dir = V / dist;
  vec3 L = ltSunDir();
  float mu = max(dot(dir, L), 0.0);
  float thin = 1.0 - m;
  vec3 Es = ltSunAt(vW);
  vec3 amb = mix(uLtAmbHor, uLtAmbUp, 0.55);
  vec3 col = uLtSmokeCol * (amb * (0.75 + 0.25 * n2) + Es * 0.2);
  col += Es * uLtSmokeCol * ((1.6 * pow(mu, 6.0) + 0.25) * (0.3 + 0.7 * thin));
  col = ltAerial(col, vW);
  gl_FragColor = vec4(ltFinish(col), clamp(a, 0.0, 1.0));
`+Yt+`}
`;async function qo(n){const{THREE:e,layout:x,shared:O}=n,_=O.uniforms,f=W=>new e.Vector3(W[0],W[1],W[2]),o0=new e.Vector3(...x.SUN_DIR).normalize(),H=[],J=new e.WebGLRenderTarget(st.res,st.res,{depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1,minFilter:e.NearestFilter,magFilter:e.NearestFilter,type:e.UnsignedByteType}),A=new e.DepthTexture(st.res,st.res);A.type=e.UnsignedIntType,A.format=e.DepthFormat,A.minFilter=e.NearestFilter,A.magFilter=e.NearestFilter,A.generateMipmaps=!1,A.userData.keep=!0,J.depthTexture=A;const C=new e.MeshDepthMaterial({side:e.DoubleSide});C.colorWrite=!1,H.push(J,A,C);const i0={uLtSunDir:{value:o0},uLtSunCol:{value:new e.Vector3},uLtSunDisc:{value:new e.Vector3},uLtSunR:{value:x.SUN_R},uLtSkyLow:{value:new e.Vector3},uLtSkyHigh:{value:new e.Vector3},uLtPeach:{value:new e.Vector3},uLtLilac:{value:new e.Vector3},uLtStreak:{value:new e.Vector3},uLtHaze:{value:new e.Vector3},uLtHazeWarm:{value:new e.Vector3},uLtAmbUp:{value:new e.Vector3},uLtAmbHor:{value:new e.Vector3},uLtAmbDown:{value:new e.Vector3},uLtAmbSun:{value:new e.Vector3},uLtFog:{value:new e.Vector4(ht.kA,ht.HA,ht.kB,ht.HB)},uLtFog2:{value:new e.Vector4(ht.kC,ht.bankAmp,ht.bankScale,1)},uLtClear:{value:new e.Vector4(0,1e4,120,0)},uLtBank:{value:new e.Vector4(0,0,0,0)},uLtShMap:{value:A},uLtShMat:{value:new e.Matrix4},uLtShInfo:{value:new e.Vector4(0,2*Math.max(st.W,st.H)/st.res,.3/st.range,0)},uLtShRes:{value:new e.Vector4(st.res,st.res,1/st.res,1/st.res)}},j0=Go,M0={uLtVeil:{value:new e.Vector4(0,1,0,0)}},n0={uLtBurst:{value:new e.Vector4(0,0,0,0)},uLtSmokeCol:{value:new e.Vector3(...Le.smoke)}},T={el:NaN};function _0(W){const s0=Ot(W,x.SUN_EL1);if(_.uSunEl.value=s0,o0.set(...x.sunDirFor(s0)).normalize(),s0===T.el)return;T.el=s0;const w0=Do(x,s0),j=w0.pal,u0=i0;u0.uLtSunCol.value.set(...w0.sunAbove),u0.uLtSunDisc.value.set(...w0.disc),u0.uLtSkyLow.value.set(...j.skyLow),u0.uLtSkyHigh.value.set(...j.skyHigh),u0.uLtPeach.value.set(...j.peach),u0.uLtLilac.value.set(...j.lilac),u0.uLtStreak.value.set(...j.streak),u0.uLtHaze.value.set(...j.haze),u0.uLtHazeWarm.value.set(...w0.hazeWarm),u0.uLtAmbUp.value.set(...j.ambUp),u0.uLtAmbHor.value.set(...j.ambHor),u0.uLtAmbDown.value.set(...j.ambDown),u0.uLtAmbSun.value.set(...j.ambSun.map((C0,Q0)=>C0*(.25+.75*Ae(s0))+.02*w0.hazeWarm[Q0])),u0.uLtFog2.value.w=Ae(s0),u0.uLtShInfo.value.w=w0.shadowK,n0.uLtSmokeCol.value.set(...j.smoke)}_0(x.SUN_EL1);const D0=new e.Group;D0.name="impression-light";const k0=(W,s0,w0,j)=>new e.ShaderMaterial({uniforms:Object.assign({},_,i0,w0||{}),vertexShader:we+W,fragmentShader:we+j0+s0,...j}),tt=k0(_o,Vo,null,{side:e.BackSide,depthWrite:!1,depthTest:!0}),S0=new e.Mesh(new e.SphereGeometry(1e3,64,32),tt);S0.name="impression-light-sky",S0.frustumCulled=!1,S0.renderOrder=-1e5,D0.add(S0);const r0=n.random(18721113),t0=[];for(let W=0;W<90;W++){const s0=-50-Math.pow(r0(),.8)*380;t0.push([-200+r0()*560,1+Math.pow(r0(),1.6)*21,s0,r0(),30+r0()*80,5+r0()*9,.1+r0()*.16+Math.min(.12,-s0/3e3),-200,-430,560,380])}for(let W=0;W<22;W++)t0.push([-320+r0()*760,3+r0()*15,-260-r0()*160,r0(),90+r0()*130,8+r0()*12,.2+r0()*.18,-320,-420,760,160]);for(let W=0;W<18;W++)t0.push([-120+r0()*170,2+r0()*7,-150+r0()*250,r0(),22+r0()*28,3+r0()*4,.06+r0()*.08,-120,-150,170,250]);{const W=new e.InstancedBufferGeometry,s0=new e.PlaneGeometry(1,1);W.index=s0.index,W.setAttribute("position",s0.attributes.position),s0.dispose();const w0=t0.length,j=new Float32Array(w0*4),u0=new Float32Array(w0*4),C0=new Float32Array(w0*4);t0.forEach((ct,It)=>{j.set([ct[0],ct[1],ct[2],ct[3]],It*4),u0.set([ct[4],ct[5],ct[6],0],It*4),C0.set([ct[7],ct[8],ct[9],ct[10]],It*4)}),W.setAttribute("aMist",new e.InstancedBufferAttribute(j,4)),W.setAttribute("aSize",new e.InstancedBufferAttribute(u0,4)),W.setAttribute("aZone",new e.InstancedBufferAttribute(C0,4)),W.instanceCount=w0;const Q0=new e.Mesh(W,k0(Oo,Ro,M0,{transparent:!0,depthWrite:!1,side:e.DoubleSide}));Q0.name="impression-light-veils",Q0.frustumCulled=!1,Q0.renderOrder=3,D0.add(Q0)}const N=new Float32Array(Ht*$t*4),p0=new Float32Array(Ht*$t*4),N0=new e.InstancedBufferAttribute(N,4),l=new e.InstancedBufferAttribute(p0,4),v0=n.random(4471872),M=[];for(let W=0;W<Ht;W++)M.push(1/(12+v0()*6));for(let W=0;W<Ht;W++)for(let s0=0;s0<$t;s0++){const w0=W*$t+s0;p0.set([s0/$t+v0()*.02,M[W],0,v0()],w0*4)}function D(W){N.fill(0),W.slice(0,Ht).forEach((s0,w0)=>{for(let j=0;j<$t;j++){const u0=w0*$t+j;N.set([Ot(s0[0]),Ot(s0[1]),Ot(s0[2]),Math.min(3,Math.max(0,Ot(s0[3],1)))],u0*4),p0[u0*4+2]=s0[4]?1:0}}),N0.needsUpdate=!0,l.needsUpdate=!0}D(Fo);{const W=new e.InstancedBufferGeometry,s0=new e.PlaneGeometry(1,1);W.index=s0.index,W.setAttribute("position",s0.attributes.position),s0.dispose(),W.setAttribute("aBase",N0),W.setAttribute("aPuff",l),W.instanceCount=Ht*$t;const w0=new e.Mesh(W,k0(To,Uo,n0,{transparent:!0,depthWrite:!1}));w0.name="impression-light-smoke",w0.frustumCulled=!1,w0.renderOrder=2,D0.add(w0)}const V=/chimney|funnel|smokestack|smoke-stack/i,l0=new e.Matrix4,q=new e.Vector3,P=new e.Box3;function k(){const W=[],s0=[];try{n.root.traverse(j=>{if(!j||j===D0||j.name&&j.name.indexOf("impression-light")===0)return;const u0=j.userData||{};if(u0.ltSmoke){const bt=u0.ltSmoke;Array.isArray(bt)&&typeof bt[0]=="number"?W.push(bt.slice(0,5)):Array.isArray(bt)?bt.forEach(kt=>{Array.isArray(kt)&&typeof kt[0]=="number"&&W.push(kt.slice(0,5))}):(j.updateWorldMatrix(!0,!1),P.setFromObject(j),P.isEmpty()||W.push([(P.min.x+P.max.x)/2,P.max.y+.3,(P.min.z+P.max.z)/2,1,0]));return}if(!j.isMesh||!V.test(j.name||"")||!j.geometry)return;const C0=j.geometry;C0.boundingBox||C0.computeBoundingBox();const Q0=C0.boundingBox;if(!Q0||Q0.isEmpty())return;j.updateWorldMatrix(!0,!1);const ct=/funnel/i.test(j.name)?1:0,It=[(Q0.min.x+Q0.max.x)/2,Q0.max.y,(Q0.min.z+Q0.max.z)/2];if(j.isInstancedMesh){const bt=Math.min(j.count,64);for(let kt=0;kt<bt;kt++)j.getMatrixAt(kt,l0),q.set(...It).applyMatrix4(l0).applyMatrix4(j.matrixWorld),s0.push([q.x,q.y+.3,q.z,1.2,ct&&kt===0?1:0])}else P.copy(Q0).applyMatrix4(j.matrixWorld),P.max.x-P.min.x<16&&P.max.z-P.min.z<16&&s0.push([(P.min.x+P.max.x)/2,P.max.y+.3,(P.min.z+P.max.z)/2,1.2,ct])})}catch{return}let w0=W.length?W:s0;if(w0=w0.filter(j=>j.slice(0,3).every(Number.isFinite)),!!w0.length){if(w0.length>Ht){const j=w0.length/Ht;w0=Array.from({length:Ht},(u0,C0)=>w0[Math.floor(C0*j)])}D(w0)}}const Z=new e.OrthographicCamera(-64,st.W,st.H,-34,.5,st.range);Z.layers.set(_e);const a0=new e.Vector3,b0=new e.Vector3,x0=new e.Vector3,g0=new e.Vector3(0,1,0),K=f(x.VIEW_POS),P0=new e.Vector3(x.VIEW_TARGET[0]-x.VIEW_POS[0],0,x.VIEW_TARGET[2]-x.VIEW_POS[2]).normalize(),Y=new e.Vector3,t=new e.Vector3;let a=[],E0=0,F0=!1,Z0=0,c0=-1,h0=-1e9,d0=-1e9,H0=NaN,U0=!1,et=!1,J0=!1,L0=!1,B=!1,V0=0;const A0=2*st.W/st.res,B0=2*st.H/st.res;function nt(){a0.copy(o0).negate(),b0.crossVectors(a0,g0),b0.lengthSq()<1e-8?b0.set(1,0,0):b0.normalize(),x0.crossVectors(b0,a0).normalize()}function Nt(){const W=K.x*b0.x+K.z*b0.z,s0=K.x*x0.x+K.z*x0.z,w0=K.x+P0.x*st.ahead,j=K.z+P0.z*st.ahead,u0=Math.max(-.55*st.W,Math.min(.55*st.W,w0*b0.x+j*b0.z-W)),C0=Math.max(-.7*st.H,Math.min(.7*st.H,w0*x0.x+j*x0.z-s0));return[Math.round((W+u0)/A0)*A0,Math.round((s0+C0)/B0)*B0]}function vt(W,s0){const w0=Math.min(-.001,a0.y),j=-(b0.y*W+x0.y*s0)/w0;t.copy(b0).multiplyScalar(W).addScaledVector(x0,s0).addScaledVector(a0,j),Z.position.copy(t).addScaledVector(a0,-650),Z.up.copy(x0),Y.copy(Z.position).add(a0),Z.lookAt(Y),Z.updateProjectionMatrix(),Z.updateMatrixWorld(!0)}function St(){const W=[];let s0=0,w0=!1;n.root.traverse(j=>{if(!j.isMesh||!j.userData||!j.userData.ltCaster)return;j.layers.enable(_e),W.push(j),j.userData.ltDepthMaterial&&(w0=!0);const u0=j.geometry;if(!u0||!u0.attributes||!u0.attributes.position)return;const C0=u0.index?u0.index.count:u0.attributes.position.count;s0+=C0/3*(j.isInstancedMesh?j.count:1)}),a=W,E0=s0,F0=w0}function Bt(W,s0){let w0=o0.x*1913.1+o0.y*7717.3+W*7.1+s0*3.3+a.length*.013;for(let j=0;j<a.length;j++){const u0=a[j],C0=u0.matrixWorld.elements;w0+=(C0[12]*.37+C0[13]*.71+C0[14]*.13+C0[0]*1.1+C0[2]*1.7+C0[5]*.3+C0[9]*2.3+C0[10]*.9)*(1+j*.001),u0.isInstancedMesh&&(w0+=u0.instanceMatrix.version*.011+u0.count*.007),u0.visible&&(w0+=.5+j*3e-4)}return F0&&(w0+=Ot(_.uTime.value)*1.7),w0}function Ct(W){if(L0||et||J0||!W||typeof W.setRenderTarget!="function"||c0===Z0)return;if(c0=Z0,i0.uLtShInfo.value.w<=0){i0.uLtShInfo.value.x=0,U0=!1;return}if(Z0-h0>=120&&(St(),h0=Z0),!a.length){i0.uLtShInfo.value.x=0,U0=!1;return}nt();const[s0,w0]=Nt(),j=Bt(s0,w0),u0=Z0-d0>=st.stale;if(U0&&j===H0&&!u0||U0&&!u0&&Z0-d0<(E0>3e5?st.gapHeavy:st.gap))return;et=!0;const C0=W.getRenderTarget(),Q0=W.getActiveCubeFace(),ct=W.getActiveMipmapLevel(),It=W.autoClear,bt=W.autoClearColor,kt=W.autoClearDepth,p=W.autoClearStencil,w=W.xr?W.xr.enabled:!1,L=[];try{vt(s0,w0);for(const F of a)L.push(F,F.material),F.material=F.userData.ltDepthMaterial||C;W.xr&&(W.xr.enabled=!1),W.autoClear=!0,W.autoClearColor=!0,W.autoClearDepth=!0,W.autoClearStencil=!1,W.setRenderTarget(J),W.render(n.root,Z),i0.uLtShMat.value.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),i0.uLtShInfo.value.x=1,U0=!0,H0=j,d0=Z0}catch(F){J0=!0,i0.uLtShInfo.value.x=0,console.warn("[impression-light] sun shadow map disabled, soft unshadowed light only:",F)}finally{for(let F=0;F<L.length;F+=2)L[F].material=L[F+1];W.setRenderTarget(C0,Q0,ct),W.autoClear=It,W.autoClearColor=bt,W.autoClearDepth=kt,W.autoClearStencil=p,W.xr&&(W.xr.enabled=w),et=!1}}const z0=new e.BufferGeometry;z0.setAttribute("position",new e.Float32BufferAttribute(new Float32Array(9),3));const z=new e.MeshBasicMaterial({colorWrite:!1,depthWrite:!1,depthTest:!1}),xt=new e.Mesh(z0,z);xt.name="impression-light-shadow-hook",xt.frustumCulled=!1,xt.renderOrder=-1e6,xt.userData.noReflect=!0,xt.onBeforeRender=W=>{Ct(W)},D0.add(xt);const Dt=W=>250-36*W,Ft=()=>Ot(O.state.clock)-Ot(O.events.breeze,-1e9),Lt=[{id:"impression-breeze",label:"吹开一层晨雾",position:[60,16,-140],focus:()=>{const W=Ft();return[W>=0&&W<xe?Math.max(-100,Math.min(220,Dt(W)+60)):60,14,-150]},run(){return(Ft()>xe||Ft()<0)&&(O.events.breeze=Ot(O.state.clock)),"一阵海风贴着水面吹过，晨雾被撕开一道口子，远处的起重机、烟囱和桅杆一下子露了出来，又慢慢沉回蓝色的雾里。"}}],lt=["晨雾贴着水面最浓，越往上越薄：甲板和码头还沉在蓝灰的雾里，桅杆顶已经染上一点橙色的阳光","太阳隔着雾只剩一个不刺眼的橙红圆盘，四周的雾被它透成淡淡的杏色，远处的轮廓一层比一层淡"];let pt=0;function gt(W,s0,w0){if(L0)return;Z0++;const j=Ot(W,pt);pt=j;const u0=w0||O.state.camera;if(u0&&u0.matrixWorld){Y.setFromMatrixPosition(u0.matrixWorld),Number.isFinite(Y.x)&&Number.isFinite(Y.y)&&Number.isFinite(Y.z)&&K.copy(Y);const kt=u0.matrixWorld.elements,p=-kt[8],w=-kt[10],L=Math.hypot(p,w);L>1e-4&&Number.isFinite(L)&&P0.set(p/L,0,w/L)}const C0=Ft(),Q0=C0>=0&&C0<xe?Et(0,1.5,C0)*(1-Et(10,xe,C0)):0;i0.uLtClear.value.set(Q0,Q0>0?Dt(C0):1e4,120,0),_.uGust.value.set(Q0>0?Ot(O.events.breeze,-1e4):-1e4,Q0,Q0>0?Dt(C0):1e4,_.uGust.value.w),_.uWind.value.z=1+.6*Q0;const ct=_.uWind.value,It=j*ht.bankSpeed;i0.uLtBank.value.set(-ct.x*It*ht.bankScale,-ct.y*It*ht.bankScale,j,0),M0.uLtVeil.value.set(j*.9,1,Q0,0);const bt=Ot(O.state.clock)-Ot(O.events.gulls,-1e9);n0.uLtBurst.value.x=bt>=0&&bt<9?Et(0,.5,bt)*(1-Et(3,9,bt)):0,V0<2&&(Z0===1||Z0===45)&&(V0++,k())}function Mt(W){const s0=Math.min(1,Math.max(0,Ot(Number(W),1)));_0(x.sunElAt(s0))}function Xt(W){B=!!W,H0=NaN}function Gt(){L0||(L0=!0,xt.onBeforeRender=()=>{},a=[],Pe(D0,H))}return Mt(1),{group:D0,uniforms:i0,chunk:j0,sunDir:o0,view:{exposure:.82,environment:0,bloom:[.1,.42,.92],background:"#7a93a6"},actions:Lt,details:lt,interactables:[],update:gt,setEntrance:Mt,setExploring:Xt,dispose:Gt,get exploring(){return B}}}const ne=22,Yo=12,jo=.32,Xo=`
attribute vec3 aCol;
attribute vec4 aK;
attribute vec4 aUV;
uniform float uSailAngle;
varying vec3 vW;
varying vec3 vN;
varying vec3 vCol;
varying vec4 vK;
varying vec4 vUV;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  if (abs(aK.x - 9.0) < 0.5 && aK.w > 0.001) {
    float ph = uTime * 1.6 + w.x * 0.27 + w.z * 0.21 + aUV.x * 0.8;
    float amp = aK.w * (0.09 + 0.05 * abs(uSailAngle) * 10.0);
    vec3 wd = vec3(uWind.x, 0.0, uWind.y);
    w.xyz += wd * (sin(ph) + 0.45 * sin(ph * 2.3 + 1.7)) * amp + vec3(0.0, 1.0, 0.0) * sin(ph * 0.7) * amp * 0.3;
  }
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vCol = aCol;
  vK = aK;
  vUV = aUV;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,Zo=`
uniform float uLamp;
uniform float uCanvas;
uniform float uDS;
varying vec3 vW;
varying vec3 vN;
varying vec3 vCol;
varying vec4 vK;
varying vec4 vUV;

float lnVis(float px, float s) { return 1.0 - smoothstep(0.25 * s, 0.7 * s, px); }
float lnSoft(float d, float px) { return smoothstep(-px, px, d); }

vec3 lnCanvas(vec2 p, float prog) {
  vec3 primed = vec3(0.62, 0.58, 0.5);
  vec3 sky = mix(vec3(0.36, 0.46, 0.55), vec3(0.78, 0.42, 0.3), smoothstep(0.55, 1.0, p.y));
  vec3 sea = mix(vec3(0.12, 0.25, 0.32), vec3(0.34, 0.45, 0.52), smoothstep(0.0, 0.46, p.y));
  vec3 pic = p.y > 0.46 ? sky : sea;
  float st = cmNoise(vec2(p.x * 16.0, p.y * 64.0));
  pic *= 0.82 + 0.34 * st;
  float mast = step(abs(fract(p.x * 11.0) - 0.5), 0.05) * step(p.x, 0.38) * step(0.36, p.y) * step(p.y, 0.92 - p.x * 0.4);
  pic = mix(pic, vec3(0.2, 0.3, 0.38), mast * 0.6);
  float sd = length((p - vec2(0.63, 0.69)) * vec2(1.25, 1.0));
  pic = mix(pic, vec3(0.92, 0.22, 0.07), 1.0 - smoothstep(0.03, 0.04, sd));
  float dash = step(abs(p.x - 0.63 + 0.025 * sin(p.y * 61.0)), 0.04) * step(0.06, p.y) * step(p.y, 0.44);
  dash *= step(0.52, cmNoise(vec2(p.x * 38.0, p.y * 44.0)));
  pic = mix(pic, vec3(0.9, 0.3, 0.1), dash);
  float boat = step(abs(p.x - 0.45), 0.055) * step(abs(p.y - 0.2), 0.016);
  boat = max(boat, step(abs(p.x - 0.47), 0.006) * step(abs(p.y - 0.245), 0.035));
  pic = mix(pic, vec3(0.04, 0.07, 0.09), boat);
  float order = cmHash12(floor(p * vec2(23.0, 37.0)));
  float rev = step(order, prog * 1.02);
  return mix(primed, pic, rev);
}

void main() {
  vec3 N = normalize(vN);
  if (uDS > 0.5 && !gl_FrontFacing) N = -N;
  vec3 dpx = dFdx(vW);
  vec3 dpy = dFdy(vW);
  float px = max(max(length(dpx), length(dpy)), 1e-5);
  float kind = floor(vK.x + 0.5);
  vec3 al = vCol;
  float rough = vK.y;
  float spec = vK.z;
  float ex = vK.w;
  float ao = 1.0;
  float tr = 0.0;
  vec3 emi = vec3(0.0);
  float h = 0.0;
  float bs = 0.0;
  vec2 uv = vUV.xy;
  float n1 = cmNoise(vW.xz * 0.73 + vec2(vW.y * 0.41, -vW.y * 0.29));

  if (kind == 1.0) {
    // granite setts in rows along x, puddles, dark joints
    vec2 q = vec2(vW.z / 0.21, vW.x / 0.13);
    float row = floor(q.y);
    q.x += cmHash12(vec2(row, 7.1)) * 0.9;
    vec2 cell = floor(q);
    vec2 f = fract(q) - 0.5;
    float e = min((0.5 - abs(f.x)) * 0.21, (0.5 - abs(f.y)) * 0.13);
    float vis = lnVis(px, 0.13);
    float j = 1.0 - smoothstep(0.003, 0.013, e);
    float r = cmHash12(cell + row * 1.73);
    al *= mix(0.95 + 0.1 * n1, 0.72 + 0.5 * r, vis);
    al = mix(al, al * 0.42 + vec3(0.006, 0.008, 0.006), j * vis);
    h = (sqrt(clamp(e / 0.03, 0.0, 1.0)) * 0.011 + (cmNoise(vW.xz * 9.0) - 0.5) * 0.002) * vis;
    bs = 1.0;
    float pd = smoothstep(0.6, 0.66, cmFbm(vW.xz * 0.055 + 3.1) + 0.05 * j);
    al *= 1.0 - 0.5 * pd;
    rough = mix(mix(rough, 0.97, j * vis), 0.1, pd);
    spec = mix(spec, 0.45, pd);
    h *= 1.0 - 0.95 * pd;
    ao *= 1.0 - 0.25 * j * vis;
  } else if (kind == 2.0) {
    // ashlar quay wall
    vec2 q = vec2(uv.x / 1.35, uv.y / 0.62);
    float row = floor(q.y);
    q.x += mod(row, 2.0) * 0.5 + (cmHash12(vec2(row, 2.3)) - 0.5) * 0.3;
    vec2 cell = floor(q);
    vec2 f = fract(q) - 0.5;
    float e = min((0.5 - abs(f.x)) * 1.35, (0.5 - abs(f.y)) * 0.62);
    float vis = lnVis(px, 0.35);
    float j = 1.0 - smoothstep(0.006, 0.024, e);
    float r = cmHash12(cell * 1.31 + 5.0);
    al *= mix(1.0, 0.78 + 0.38 * r, vis);
    al = mix(al, al * 0.5, j * vis);
    h = (smoothstep(0.0, 0.07, e) * 0.022 + (cmNoise(uv * 5.0 + r * 9.0) - 0.5) * 0.012) * vis;
    bs = 1.0;
    al *= 0.82 + 0.3 * cmNoise(vec2(uv.x * 3.0, uv.y * 0.18));
    ao *= 1.0 - 0.3 * j * vis;
  } else if (kind == 3.0 || kind == 4.0) {
    // timber: grain along the plank axis (ex: 0 = x, 1 = z, 2 = vertical)
    float along = ex < 0.5 ? vW.x : (ex < 1.5 ? vW.z : vW.y);
    float across = ex < 0.5 ? vW.z * 1.0 + vW.y : (ex < 1.5 ? vW.x + vW.y : vW.x + vW.z);
    float vis = lnVis(px, 0.03);
    float g = cmNoise(vec2(along * 0.6, across * 36.0));
    float g2 = cmNoise(vec2(along * 2.7, across * 95.0));
    float knot = smoothstep(0.86, 0.95, cmNoise(vec2(along * 1.9, across * 7.0)));
    al *= mix(0.95 + 0.1 * n1, 0.72 + 0.36 * g + 0.14 * g2 - 0.3 * knot, vis);
    h = (g * 0.0025 + g2 * 0.0012 - knot * 0.002) * vis;
    bs = 1.0;
    if (kind == 4.0) {
      float sl = smoothstep(0.35, 0.8, cmNoise(vec2(across * 3.0, along * 0.5)));
      al = mix(al, al * vec3(0.7, 0.8, 0.7), sl * 0.6);
    }
  } else if (kind == 5.0) {
    // tarred hull planking, painted band with ports, copper below the waterline
    float vis = lnVis(px, 0.1);
    float sf = abs(fract(uv.y / 0.19) - 0.5);
    float seam = smoothstep(0.43, 0.5, sf);
    al *= 1.0 - 0.4 * seam * vis;
    h = -seam * 0.003 * vis + cmNoise(vec2(uv.x * 0.5, uv.y * 5.2)) * 0.001;
    bs = 1.0;
    float band = smoothstep(0.52, 0.56, uv.y) * (1.0 - smoothstep(1.12, 1.16, uv.y)) * step(0.5, ex);
    vec3 bc = ex > 1.5 ? vec3(0.42, 0.4, 0.36) : vec3(0.32, 0.22, 0.09);
    float port = step(abs(fract(uv.x / 2.3) - 0.5), 0.17) * smoothstep(0.62, 0.66, uv.y) * (1.0 - smoothstep(1.02, 1.06, uv.y));
    al = mix(al, mix(bc, vec3(0.02), port), band);
    al *= 0.86 + 0.3 * cmNoise(vec2(uv.x * 2.3, uv.y * 0.25));
    float cu = 1.0 - smoothstep(0.1, 0.25, vW.y);
    al = mix(al, vec3(0.11, 0.09, 0.05), cu);
    rough = mix(rough, 0.5, cu);
  } else if (kind == 6.0) {
    // painted iron with rust streaks
    float rs = smoothstep(0.55, 0.85, cmNoise(vec2((vW.x + vW.z) * 2.1, vW.y * 0.6)));
    al = mix(al * (0.85 + 0.3 * n1), vec3(0.15, 0.065, 0.03), rs * 0.55);
    rough = mix(rough, 0.85, rs);
  } else if (kind == 7.0) {
    // plaster / stone facade with windows, shutters, doors (uv: u centred, v from the ground)
    float bay = 3.3;
    float fl = 3.6;
    float bi = floor(uv.x / bay + 0.5);
    float lu = uv.x - bi * bay;
    float fi = floor(uv.y / fl);
    float lv = uv.y - fi * fl;
    float vis = lnVis(px, 0.3);
    float inside = step(abs(uv.x), max(vUV.z - 1.0, 0.0)) * step(uv.y, vUV.w - 1.3) * step(0.0, uv.y);
    float ws = cmHash12(vec2(bi, fi) + ex * 13.17);
    float wx = 0.55;
    float wy0 = 0.95;
    float wy1 = 2.75;
    if (fi < 0.5) { wx = 0.95; wy0 = 0.0; wy1 = 2.85; }
    float dx = wx - abs(lu);
    float dy = min(lv - wy0, wy1 - lv);
    float win = lnSoft(min(dx, dy), px) * inside;
    float fr = win * (1.0 - smoothstep(0.035, 0.075, min(dx, dy)));
    float mull = win * (1.0 - smoothstep(0.012, 0.03, abs(lu))) * step(0.5, fi);
    mull = max(mull, win * (1.0 - smoothstep(0.012, 0.03, abs(lv - 0.6 * wy1 - 0.4 * wy0))) * step(0.5, fi));
    float sill = inside * step(0.5, fi) * step(abs(lu), wx + 0.12) * step(wy0 - 0.13, lv) * step(lv, wy0);
    float shut = inside * step(0.5, fi) * step(wx + 0.03, abs(lu)) * step(abs(lu), 2.0 * wx + 0.06) * step(wy0, lv) * step(lv, wy1) * step(0.42, ws);
    float closed = step(0.86, ws) * step(0.5, fi);
    vec3 plaster = al * (0.84 + 0.3 * cmNoise(uv * 0.55 + ex));
    float stain = inside * step(0.5, fi) * step(abs(lu), wx) * step(lv, wy0) * (1.0 - smoothstep(0.0, 1.7, wy0 - lv)) * cmNoise(vec2(uv.x * 9.0, lv));
    plaster *= 1.0 - 0.35 * stain;
    float course = (1.0 - smoothstep(0.0, 0.16, lv)) * step(0.5, fi) * step(abs(uv.x), vUV.z);
    plaster *= 1.0 - 0.12 * course;
    float corn = smoothstep(vUV.w - 0.7, vUV.w - 0.5, uv.y);
    plaster *= 1.0 - 0.3 * corn;
    vec3 shc = ws > 0.7 ? vec3(0.13, 0.17, 0.15) : vec3(0.2, 0.18, 0.15);
    vec3 glass = mix(vec3(0.015, 0.02, 0.025), vec3(0.06, 0.05, 0.045), smoothstep(0.3, 0.8, cmNoise(uv * 3.0)));
    vec3 door = vec3(0.05, 0.036, 0.026) * (0.8 + 0.4 * ws);
    vec3 opening = fi < 0.5 ? (ws > 0.6 ? vec3(0.008) : door) : glass;
    if (closed > 0.5) opening = shc;
    vec3 c = plaster;
    c = mix(c, shc * (0.85 + 0.3 * cmNoise(vec2(lv * 12.0, lu))), shut * vis);
    c = mix(c, opening, win * vis);
    c = mix(c, plaster * 0.75, (fr + mull) * vis);
    c = mix(c, plaster * 1.12, sill * vis);
    al = c;
    float glz = win * (1.0 - fr) * (1.0 - mull) * step(0.5, fi) * (1.0 - closed) * vis;
    rough = mix(rough, 0.06, glz);
    spec = mix(spec, 0.7, glz);
    float lit = step(0.955, fract(ws * 7.31)) * glz;
    emi += vec3(1.0, 0.55, 0.22) * (0.09 * uLamp) * lit;
    h = (-0.12 * win + 0.08 * fr + 0.03 * sill + 0.04 * shut - 0.02 * course + 0.03 * corn) * vis;
    bs = 1.0;
    ao *= 1.0 - 0.45 * win * smoothstep(wy1 - 0.5, wy1, lv) * vis;
  } else if (kind == 8.0) {
    // slates / tiles (uv: u along the ridge, v up the slope)
    vec2 q = vec2(uv.x / 0.3, uv.y / 0.21);
    float row = floor(q.y);
    q.x += mod(row, 2.0) * 0.5;
    vec2 cell = floor(q);
    vec2 f = fract(q);
    float vis = lnVis(px, 0.12);
    float r = cmHash12(cell + 9.0);
    al *= mix(0.95 + 0.1 * n1, 0.78 + 0.36 * r, vis);
    float gap = smoothstep(0.44, 0.5, abs(f.x - 0.5));
    al *= 1.0 - 0.45 * gap * vis;
    h = ((1.0 - f.y) * 0.012 - gap * 0.003) * vis;
    bs = 1.0;
    float moss = smoothstep(0.55, 0.8, cmFbm(uv * 0.35 + ex));
    al = mix(al, vec3(0.1, 0.1, 0.06), moss * 0.5);
    al *= 0.85 + 0.25 * cmNoise(vec2(uv.x * 1.7, uv.y * 0.2));
  } else if (kind == 9.0) {
    // sail canvas: cloths, seams, dirt; translucent when back-lit
    float vis = lnVis(px, 0.15);
    float sm = 1.0 - smoothstep(0.0, 0.05, abs(fract(uv.x / 0.62) - 0.5) - 0.44);
    al *= 1.0 - 0.18 * sm * vis;
    al *= 0.86 + 0.22 * cmNoise(uv * vec2(0.9, 2.4));
    h = sm * 0.002 * vis;
    bs = 1.0;
    tr = 0.55;
  } else if (kind == 10.0) {
    // brick chimney, soot at the top (ex = top height)
    vec2 q = vec2(uv.x / 0.23, uv.y / 0.077);
    float row = floor(q.y);
    q.x += mod(row, 2.0) * 0.5;
    vec2 cell = floor(q);
    vec2 f = fract(q) - 0.5;
    float e = min((0.5 - abs(f.x)) * 0.23, (0.5 - abs(f.y)) * 0.077);
    float vis = lnVis(px, 0.08);
    float j = 1.0 - smoothstep(0.004, 0.009, e);
    al *= mix(1.0, 0.75 + 0.4 * cmHash12(cell), vis);
    al = mix(al, vec3(0.2, 0.19, 0.17), j * vis);
    h = -j * 0.004 * vis;
    bs = 1.0;
    float soot = smoothstep(ex - 2.2, ex, vW.y);
    al = mix(al, vec3(0.015), soot * 0.85);
  } else if (kind == 11.0) {
    al *= 0.86 + 0.24 * cmNoise(vW.xz * 23.0 + vW.y * 17.0);
    tr = 0.08;
  } else if (kind == 12.0) {
    emi += vec3(1.0, 0.6, 0.28) * (${jo.toFixed(3)} * uLamp) * (0.7 + 0.3 * vK.w);
    tr = 0.3;
  } else if (kind == 14.0) {
    al = lnCanvas(clamp(uv, 0.0, 1.0), uCanvas);
  } else if (kind == 15.0) {
    float tw = 0.5 + 0.5 * sin(uv.x * 55.0 + uv.y * 18.85);
    al *= 0.78 + 0.3 * tw;
    tr = 0.2;
  } else if (kind == 16.0) {
    float pat = smoothstep(0.45, 0.8, cmNoise(vW.xz * 11.0 + vW.y * 7.0));
    al = mix(al, vec3(0.08, 0.16, 0.12), pat * 0.6);
    rough = mix(rough, 0.8, pat);
  } else if (kind == 17.0) {
    tr = 0.25;
  } else if (kind == 18.0) {
    float wear = smoothstep(0.62, 0.82, cmNoise(vW.xz * 3.1 + vec2(vW.y * 5.0)));
    al = mix(al, vec3(0.16, 0.13, 0.1), wear * 0.7);
    rough = mix(rough, 0.9, wear);
  } else if (kind == 13.0) {
    al *= 0.92 + 0.16 * n1;
  } else {
    al *= 0.9 + 0.2 * n1;
  }

  // waterline: wet stone / timber / hulls darken, weed and barnacles at the foot
  if (kind >= 2.0 && kind <= 6.0) {
    float tide = 0.85 + 0.3 * cmNoise(vec2((vW.x + vW.z) * 0.35, 0.5));
    float wet = 1.0 - smoothstep(tide - 0.55, tide + 0.15, vW.y);
    al *= mix(1.0, 0.55, wet);
    rough = mix(rough, 0.28, wet);
    spec = max(spec, 0.55 * wet);
    float weed = 1.0 - smoothstep(-0.15, 0.5, vW.y + 0.22 * cmNoise(vW.xz * 2.2 + vW.y));
    al = mix(al, vec3(0.025, 0.04, 0.022), weed * 0.8);
    h += weed * cmNoise(vW.xz * 13.0 + vec2(vW.y * 11.0)) * 0.006 * lnVis(px, 0.04);
  }

  float hx = dFdx(h);
  float hy = dFdy(h);
  if (bs > 0.0) {
    vec3 r1 = cross(dpy, N);
    vec3 r2 = cross(N, dpx);
    float det = dot(dpx, r1);
    vec3 g = (det >= 0.0 ? 1.0 : -1.0) * (hx * r1 + hy * r2);
    vec3 nb = abs(det) * N - bs * g;
    float lb = length(nb);
    if (lb > 1e-10 && abs(det) > 1e-12) N = nb / lb;
  }
  vec3 c = ltSurface(clamp(al, vec3(0.0), vec3(1.0)), N, vW, ao, rough, spec, tr) + emi;
  c = ltAerial(c, vW);
  gl_FragColor = vec4(ltFinish(c), 1.0);
`+Yt+`
}
`,Ko=`
attribute vec3 aCol;
attribute float aR;
varying vec3 vW;
varying vec3 vCol;
varying float vR;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vCol = aCol;
  vR = aR;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,Ho=`
uniform float uPix;
varying vec3 vW;
varying vec3 vCol;
varying float vR;
void main() {
  vec3 v = cameraPosition - vW;
  float d = max(length(v), 1e-3);
  float cov = clamp(2.0 * vR / max(d * uPix, 1e-6), 0.0, 1.0);
  if (cov < 0.004) discard;
  vec3 V = v / d;
  vec3 c = ltSurface(clamp(vCol, vec3(0.0), vec3(1.0)), V, vW, 1.0, 0.85, 0.12, 0.4);
  c = ltAerial(c, vW);
  gl_FragColor = vec4(ltFinish(c), clamp(cov, 0.0, 1.0));
`+Yt+`
}
`,Qo=`
attribute float aSpan;
attribute float aTip;
attribute vec4 aHome;
attribute float aMode;
uniform vec3 uFlockC;
uniform vec3 uFlockV;
uniform float uFlyT;
uniform float uFauna;
uniform float uGullDur;
varying vec3 vW;
varying vec3 vN;
varying float vTip;
void main() {
  float sd = aHome.w;
  float ph = sd * 6.2831853;
  float t = uTime;
  vec3 pos;
  vec3 fwd;
  float flap;
  float spread;
  if (aMode > 0.5) {
    vec3 gc = vec3(-20.0 + 70.0 * sd, 26.0 + 16.0 * fract(sd * 7.3), -95.0 - 70.0 * fract(sd * 3.7));
    float ga = t * (0.07 + 0.05 * fract(sd * 5.1)) + ph;
    float gr = 22.0 + 22.0 * fract(sd * 11.3);
    pos = gc + vec3(cos(ga) * gr, 2.5 * sin(ga * 2.0 + sd * 5.0), sin(ga) * gr);
    fwd = normalize(vec3(-sin(ga), 0.1 * cos(ga * 2.0 + sd * 5.0), cos(ga)));
    float beat = step(0.7, fract(t * 0.05 + sd * 3.1));
    flap = 0.15 + 0.75 * beat;
    spread = 1.0;
  } else {
    float d0 = fract(sd * 3.9) * 1.8;
    float f = smoothstep(d0, d0 + 1.1, uFlyT) * (1.0 - smoothstep(uGullDur - 4.5 + d0 * 0.6, uGullDur - 0.3, uFlyT));
    float sw = uFlyT * (0.8 + 0.5 * sd);
    vec3 off = vec3(sin(ph * 3.0 + sw) * (5.0 + 6.0 * sd), sin(ph * 5.0 + sw * 1.3) * 2.6, cos(ph * 2.0 + sw * 0.8) * (5.0 + 6.0 * fract(sd * 3.1)));
    vec3 fp = uFlockC + off;
    vec3 fv = uFlockV + vec3(cos(ph * 3.0 + sw), 0.0, -sin(ph * 2.0 + sw * 0.8)) * 4.0;
    vec3 hp = aHome.xyz;
    float arc = sin(clamp(f, 0.0, 1.0) * 3.14159) * 3.0;
    pos = mix(hp, fp, f) + vec3(0.0, arc * (1.0 - f), 0.0);
    vec3 rest = vec3(cos(ph * 7.0), 0.0, sin(ph * 7.0));
    float fl = length(fv);
    vec3 fvn = fl > 1e-4 ? fv / fl : rest;
    fwd = normalize(mix(rest, fvn, smoothstep(0.0, 0.25, f)) + vec3(0.0, 0.0001, 0.0));
    flap = f > 0.002 ? 0.65 + 0.35 * sin(uFlyT * 0.9 + ph) : 0.0;
    spread = smoothstep(0.0, 0.2, f);
    float bob = (1.0 - spread) * sin(t * 2.1 + ph * 9.0) * 0.015;
    pos.y += bob;
  }
  vec3 up0 = vec3(0.0, 1.0, 0.0);
  vec3 rt = cross(fwd, up0);
  float rl = length(rt);
  rt = rl > 1e-4 ? rt / rl : vec3(1.0, 0.0, 0.0);
  vec3 upv = cross(rt, fwd);
  vec3 lp = position;
  float s = abs(aSpan);
  lp.z *= mix(0.22, 1.0, spread);
  lp.x -= (1.0 - spread) * s * 0.28;
  float beatA = sin(t * 8.5 + ph * 3.0) * flap;
  lp.y += beatA * s * 0.42 * spread - (1.0 - spread) * s * 0.03;
  float sc = uFauna;
  vec3 wp = pos + (fwd * lp.x + upv * lp.y + rt * lp.z) * sc;
  vW = wp;
  vN = normalize(upv - rt * (beatA * sign(aSpan) * 0.4 * spread) + fwd * 0.05);
  vTip = aTip;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`,Eo=`
varying vec3 vW;
varying vec3 vN;
varying float vTip;
void main() {
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 al = mix(vec3(0.56, 0.57, 0.57), vec3(0.04, 0.04, 0.05), clamp(vTip, 0.0, 1.0));
  vec3 c = ltSurface(al, N, vW, 1.0, 0.8, 0.05, 0.5);
  c = ltAerial(c, vW);
  gl_FragColor = vec4(ltFinish(c), 1.0);
`+Yt+`
}
`,$o=`
varying vec3 vW;
varying vec2 vUv2;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vUv2 = uv;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;function Jo(n){const e=new n.Euler,x=new n.Quaternion,O=new n.Vector3,_=new n.Vector3,f=new n.Vector3,o0=new n.Vector3,H=new n.Vector3,J=new n.Vector3(0,1,0),A=(M,D,V,l0=0,q=1,P=1,k=1,Z=0,a0=0)=>(e.set(Z,l0,a0,"YXZ"),x.setFromEuler(e),new n.Matrix4().compose(O.set(M,D,V),x,_.set(q,P,k))),C=(M,D)=>new n.Matrix4().multiplyMatrices(M,D),i0=(M,D,V,l0)=>(O.set(D,V,l0).applyMatrix4(M),[O.x,O.y,O.z]),j0=[],M0=M=>(j0.push(M),M),n0=(M,D)=>M0(new n.LatheGeometry(M.map(([V,l0])=>new n.Vector2(V,l0)),D)),T={box:M0(new n.BoxGeometry(1,1,1)),c5:M0(new n.CylinderGeometry(1,1,1,5,1,!0)),c6:M0(new n.CylinderGeometry(1,1,1,6,1)),c8:M0(new n.CylinderGeometry(1,1,1,8,1)),c12:M0(new n.CylinderGeometry(1,1,1,12,1)),c16:M0(new n.CylinderGeometry(1,1,1,16,1)),taper:M0(new n.CylinderGeometry(.62,1,1,12,1)),taper6:M0(new n.CylinderGeometry(.55,1,1,6,1)),cone8:M0(new n.ConeGeometry(1,1,8,1)),cone12:M0(new n.ConeGeometry(1,1,12,1)),sph6:M0(new n.SphereGeometry(1,8,6)),sph12:M0(new n.SphereGeometry(1,14,10)),hemi:M0(new n.SphereGeometry(1,12,6,0,Math.PI*2,0,Math.PI/2)),torus:M0(new n.TorusGeometry(1,.18,6,20)),torusT:M0(new n.TorusGeometry(1,.08,4,14)),plane:M0(new n.PlaneGeometry(1,1))};T.bollard=n0([[0,0],[.21,0],[.2,.07],[.15,.16],[.135,.42],[.2,.5],[.225,.56],[.18,.63],[.06,.66],[0,.66]],14),T.bell=n0([[0,.45],[.07,.44],[.11,.38],[.13,.27],[.15,.14],[.2,.04],[.23,0],[.21,-.005],[.17,.02],[0,.03]],18),T.barrel=n0([[0,0],[.27,0],[.31,.2],[.33,.46],[.31,.72],[.27,.92],[0,.92]],14),T.post=n0([[0,0],[.16,0],[.16,.08],[.11,.14],[.1,.5],[.07,.62],[.06,3.7],[.08,3.78],[.05,3.85],[0,3.85]],10),T.capstan=n0([[0,0],[.42,0],[.42,.12],[.3,.2],[.26,.55],[.36,.62],[.36,.72],[.2,.78],[0,.8]],14),T.urn=n0([[0,0],[.12,0],[.12,.05],[.06,.08],[.06,.16],[.16,.24],[.2,.42],[.18,.5],[0,.5]],12);function _0(){let M=4096,D=8192,V=0,l0=0,q=new Float32Array(M*3),P=new Float32Array(M*3),k=new Float32Array(M*3),Z=new Float32Array(M*4),a0=new Float32Array(M*4),b0=new Uint32Array(D);const x0=(c0,h0)=>{const d0=new c0.constructor(h0);return d0.set(c0),d0},g0=(c0,h0)=>{if(V+c0>M){for(;V+c0>M;)M*=2;q=x0(q,M*3),P=x0(P,M*3),k=x0(k,M*3),Z=x0(Z,M*4),a0=x0(a0,M*4)}if(l0+h0>D){for(;l0+h0>D;)D*=2;b0=x0(b0,D)}},K=new n.Matrix3;let P0=1/0,Y=1/0,t=1/0,a=-1/0,E0=-1/0,F0=-1/0;const Z0={get count(){return V},get tris(){return l0/3},add(c0,h0,d0,H0,U0=null){const et=c0.attributes.position.array,J0=c0.attributes.normal.array,L0=c0.attributes.uv?c0.attributes.uv.array:null,B=c0.attributes.position.count,V0=c0.index?c0.index.array:null;g0(B,V0?V0.length:B);const A0=h0.elements;K.getNormalMatrix(h0);const B0=K.elements,nt=U0&&U0.su!==void 0?U0.su:1,Nt=U0&&U0.sv!==void 0?U0.sv:1,vt=U0&&U0.uz||0,St=U0&&U0.uw||0,Bt=U0&&U0.wfn,Ct=U0&&U0.cfn,z0=U0&&U0.uvfn;for(let z=0;z<B;z++){const xt=et[z*3],Dt=et[z*3+1],Ft=et[z*3+2],Lt=(V+z)*3,lt=(V+z)*4,pt=A0[0]*xt+A0[4]*Dt+A0[8]*Ft+A0[12],gt=A0[1]*xt+A0[5]*Dt+A0[9]*Ft+A0[13],Mt=A0[2]*xt+A0[6]*Dt+A0[10]*Ft+A0[14];q[Lt]=pt,q[Lt+1]=gt,q[Lt+2]=Mt,pt<P0&&(P0=pt),pt>a&&(a=pt),gt<Y&&(Y=gt),gt>E0&&(E0=gt),Mt<t&&(t=Mt),Mt>F0&&(F0=Mt);const Xt=J0[z*3],Gt=J0[z*3+1],W=J0[z*3+2],s0=B0[0]*Xt+B0[3]*Gt+B0[6]*W,w0=B0[1]*Xt+B0[4]*Gt+B0[7]*W,j=B0[2]*Xt+B0[5]*Gt+B0[8]*W,u0=Math.hypot(s0,w0,j)||1;P[Lt]=s0/u0,P[Lt+1]=w0/u0,P[Lt+2]=j/u0;const C0=Ct?Ct(pt,gt,Mt):d0;if(k[Lt]=C0[0],k[Lt+1]=C0[1],k[Lt+2]=C0[2],Z[lt]=H0[0],Z[lt+1]=H0[1],Z[lt+2]=H0[2],Z[lt+3]=Bt?Bt(xt,Dt,Ft):H0[3],z0){const Q0=z0(z,xt,Dt,Ft);a0[lt]=Q0[0],a0[lt+1]=Q0[1],a0[lt+2]=Q0[2],a0[lt+3]=Q0[3]}else L0?(a0[lt]=L0[z*2]*nt,a0[lt+1]=L0[z*2+1]*Nt,a0[lt+2]=vt,a0[lt+3]=St):(a0[lt]=0,a0[lt+1]=0,a0[lt+2]=vt,a0[lt+3]=St)}if(V0){for(let z=0;z<V0.length;z++)b0[l0+z]=V+V0[z];l0+=V0.length}else{for(let z=0;z<B;z++)b0[l0+z]=V+z;l0+=B}V+=B},box(c0,h0,d0,H0,U0,et,J0,L0,B,V0=0,A0=0,B0=0){const nt=A(h0,d0,H0,V0,U0,et,J0,A0,B0),Nt=c0?C(c0,nt):nt,vt=T.box.attributes.uv.array,St=[0,0,0,0];Z0.add(T.box,Nt,L0,B,{uvfn:Bt=>{const Ct=Bt>>2,z0=Ct<2?J0:U0,z=Ct<2?et:Ct<4?J0:et;return St[0]=(vt[Bt*2]-.5)*z0,St[1]=vt[Bt*2+1]*z,St[2]=z0/2,St[3]=z,St}})},cyl(c0,h0,d0,H0,U0,et,J0,L0,B,V0=0,A0=0,B0=0,nt=et){const Nt=A(d0,H0,U0,V0,et,J0,nt,A0,B0);Z0.add(h0,c0?C(c0,Nt):Nt,L0,B,{su:6.283*et,sv:J0})},beam(c0,h0,d0,H0,U0,et,J0,L0){f.set(d0[0],d0[1],d0[2]),o0.set(H0[0],H0[1],H0[2]),c0&&(f.applyMatrix4(c0),o0.applyMatrix4(c0)),H.subVectors(o0,f);const B=H.length();if(!(B>1e-5))return;x.setFromUnitVectors(J,H.multiplyScalar(1/B));const V0=new n.Matrix4().compose(O.addVectors(f,o0).multiplyScalar(.5),x,_.set(U0,B,et));Z0.add(h0,V0,J0,L0,{su:6.283*U0,sv:B})},geometry(){const c0=new n.BufferGeometry;return c0.setAttribute("position",new n.BufferAttribute(q.slice(0,V*3),3)),c0.setAttribute("normal",new n.BufferAttribute(P.slice(0,V*3),3)),c0.setAttribute("aCol",new n.BufferAttribute(k.slice(0,V*3),3)),c0.setAttribute("aK",new n.BufferAttribute(Z.slice(0,V*4),4)),c0.setAttribute("aUV",new n.BufferAttribute(a0.slice(0,V*4),4)),c0.setIndex(new n.BufferAttribute(V>65535?b0.slice(0,l0):Uint16Array.from(b0.subarray(0,l0)),1)),c0.boundingBox=new n.Box3(new n.Vector3(P0,Y,t),new n.Vector3(a,E0,F0)),c0.boundingSphere=c0.boundingBox.getBoundingSphere(new n.Sphere),q=P=k=Z=a0=null,b0=null,c0}};return Z0}function D0(){const M=[],D=[],V=[],l0={get count(){return M.length/6},seg(q,P,k,Z=.02){M.push(q[0],q[1],q[2],P[0],P[1],P[2]),D.push(k[0],k[1],k[2],k[0],k[1],k[2]),V.push(Z,Z)},sag(q,P,k,Z,a0,b0=.02){let x0=q;for(let g0=1;g0<=Z;g0++){const K=g0/Z,P0=-4*k*K*(1-K),Y=[q[0]+(P[0]-q[0])*K,q[1]+(P[1]-q[1])*K+P0,q[2]+(P[2]-q[2])*K];l0.seg(x0,Y,a0,b0),x0=Y}},geometry(){const q=new n.BufferGeometry;return q.setAttribute("position",new n.Float32BufferAttribute(M,3)),q.setAttribute("aCol",new n.Float32BufferAttribute(D,3)),q.setAttribute("aR",new n.Float32BufferAttribute(V,1)),q.computeBoundingSphere(),q}};return l0}function k0(M,D,V){const l0=new n.BufferGeometry;return l0.setAttribute("position",new n.Float32BufferAttribute(M,3)),V&&l0.setAttribute("uv",new n.Float32BufferAttribute(V,2)),l0.setIndex(D),l0.computeVertexNormals(),l0}function tt(M,D,V,l0,q,P,k,Z=.12){const a0=[],b0=[],x0=[],g0=[];for(let t=0;t<=q;t++){const a=t/q,E0=D*Math.pow(Math.max(.002,Math.sin(Math.PI*(k+(1-k)*a))),.6),F0=V*(.6+.4*Math.pow(Math.max(0,Math.sin(Math.PI*(.06+.94*a))),.45)),Z0=l0*Math.pow(2*a-1,2)*(a>.5?1.25:1);g0.push([a,E0,F0,Z0]);let c0=0,h0=null;for(let d0=0;d0<=P;d0++){const H0=Math.PI*d0/P,U0=Math.sin(H0),et=Math.pow(U0,.7),J0=Z*M*Math.pow(Math.max(0,(a-.82)/.18),1.6)*et,L0=Z*.6*M*Math.pow(Math.max(0,(.1-a)/.1),1.5)*et,B=-Math.cos(H0)*E0*(1-.18*et*et),V0=[(a-.5)*M-J0+L0,Z0-F0*et,B];h0&&(c0+=Math.hypot(V0[0]-h0[0],V0[1]-h0[1],V0[2]-h0[2])),h0=V0,a0.push(V0[0],V0[1],V0[2]),x0.push(a*M,(d0<=P/2,c0))}}for(let t=0;t<=q;t++){const a=t*(P+1),E0=x0[(a+P)*2+1];for(let F0=0;F0<=P;F0++){const Z0=x0[(a+F0)*2+1];x0[(a+F0)*2+1]=Math.min(Z0,E0-Z0)}}for(let t=0;t<q;t++)for(let a=0;a<P;a++){const E0=t*(P+1)+a,F0=E0+P+1;b0.push(E0,F0,E0+1,F0,F0+1,E0+1)}const K=a0.length/3,P0=g0[0];a0.push(-M/2,P0[3]-P0[2]*.35,0),x0.push(0,1.5);for(let t=0;t<P;t++)b0.push(K,t+1,t);const Y=k0(a0,b0,x0);return Y.userData.prof=g0,Y}function S0(M,D,V,l0){const q=[],P=[],k=[];return M.forEach(([Z,a0,,b0],x0)=>{const g0=Math.max(.05,a0*l0);if(q.push((Z-.5)*D,b0-V,-g0,(Z-.5)*D,b0-V,g0),k.push(Z*D,-g0,Z*D,g0),x0){const K=(x0-1)*2;P.push(K,K+1,K+2,K+1,K+3,K+2)}}),k0(q,P,k)}function r0(M,D,V,l0){const q=M/2+l0,P=D/2+l0,k=l0*V/(M/2),Z=Math.hypot(q,V+k),a0=[-q,-k,-P,-q,-k,P,0,V,P,0,V,-P,q,-k,P,q,-k,-P,0,V,-P,0,V,P],b0=[-P,0,P,0,P,Z,-P,Z,P,0,-P,0,-P,Z,P,Z];return k0(a0,[0,1,2,0,2,3,4,5,6,4,6,7],b0)}function t0(M,D,V){const l0=M/2,q=D/2,P=[-l0,0,q,l0,0,q,0,V,q,l0,0,-q,-l0,0,-q,0,V,-q],k=[-l0,0,l0,0,0,V,-l0,0,l0,0,0,V];return k0(P,[0,1,2,3,4,5],k)}function N(M,D,V,l0){const q=M/2,P=D/2,k=Math.max(.01,q-l0),Z=Math.max(.01,P-l0),a0=[],b0=[],x0=[],g0=(Y,t,a,E0,F0,Z0)=>{const c0=a0.length/3;a0.push(...Y,...t,...a,...E0),x0.push(-F0/2,0,F0/2,0,F0/2,Z0,-F0/2,Z0),b0.push(c0,c0+1,c0+2,c0,c0+2,c0+3)},K=Math.hypot(l0,V);g0([-q,0,P],[q,0,P],[k,V,Z],[-k,V,Z],M,K),g0([q,0,-P],[-q,0,-P],[-k,V,-Z],[k,V,-Z],M,K),g0([q,0,P],[q,0,-P],[k,V,-Z],[k,V,Z],D,K),g0([-q,0,-P],[-q,0,P],[-k,V,Z],[-k,V,-Z],D,K);const P0=a0.length/3;return a0.push(-k,V,Z,k,V,Z,k,V,-Z,-k,V,-Z),x0.push(-k,-Z,k,-Z,k,Z,-k,Z),b0.push(P0,P0+1,P0+2,P0,P0+2,P0+3),k0(a0,b0,x0)}function p0(M,D,V,l0,q,P,k){const Z=[],a0=[],b0=[];for(let x0=0;x0<=P;x0++)for(let g0=0;g0<=q;g0++){const K=M+(D-M)*g0/q,P0=V+(l0-V)*x0/P;Z.push(K,k(K,P0),P0),b0.push(K,P0)}for(let x0=0;x0<P;x0++)for(let g0=0;g0<q;g0++){const K=x0*(q+1)+g0,P0=K+q+1;a0.push(K,P0,K+1,P0,P0+1,K+1)}return k0(Z,a0,b0)}function N0(M,D,V,l0,q=14){const P=[];for(let k=0;k<=q;k++){const Z=k/q;P.push(new n.Vector3(M[0]+(D[0]-M[0])*Z,M[1]+(D[1]-M[1])*Z-4*V*Z*(1-Z),M[2]+(D[2]-M[2])*Z))}return new n.TubeGeometry(new n.CatmullRomCurve3(P),q,l0,5,!1)}function l(M,D,V,l0,q,P,k){const Z=[],a0=[],b0=[];for(let x0=0;x0<=P;x0++)for(let g0=0;g0<=q;g0++){const K=g0/q,P0=x0/P,Y=M+(D-M)*P0,t=(K-.5)*Y,a=Math.sin(K*Math.PI*(5+k%3))*.18*P0+Math.sin(K*Math.PI)*l0*Math.sin(Math.min(1,P0*1.2)*Math.PI*.85);Z.push(a,-V*P0*(1-.06*Math.sin(K*Math.PI)),t),b0.push(t,V*P0)}for(let x0=0;x0<P;x0++)for(let g0=0;g0<q;g0++){const K=x0*(q+1)+g0,P0=K+q+1;a0.push(K,P0,K+1,P0,P0+1,K+1)}return k0(Z,a0,b0)}function v0(M,D,V,l0,q,P,k={}){const Z=(k.h||1.74)/1.74,a0=C(D||new n.Matrix4,A(V,l0,q,P,Z,Z,Z)),b0=k.coat||[.05,.055,.065],x0=k.legs||[.035,.035,.04],g0=k.skin||[.32,.2,.15],K=[11,.92,.05,0],P0=[17,.7,.2,0],Y=k.pose||"stand",t=Y==="sit",a=t?.46:.9;if(k.dress)M.cyl(a0,T.taper,0,a*.5+.02,0,.33,a+.06,b0,K,0,0,0,.3),M.cyl(a0,T.c8,0,a+.02,0,.17,.08,b0,K);else if(t)for(const h0 of[-1,1])M.cyl(a0,T.c8,h0*.095,a,-.22,.075,.46,x0,K,0,Math.PI/2),M.cyl(a0,T.c8,h0*.095,a*.5,-.44,.06,a,x0,K),M.box(a0,h0*.095,.04,-.5,.1,.08,.26,[.02,.018,.016],[6,.5,.3,0]);else{const h0=Y==="walk"?.22:Y==="haul"?.12:.03;for(const d0 of[-1,1])M.cyl(a0,T.taper6,d0*.095,a/2,0,.075,a,x0,K,0,Math.PI+d0*h0,0),M.box(a0,d0*.095,.04,-.05-d0*h0*.35,.1,.08,.27,[.02,.018,.016],[6,.5,.3,0])}const F0=C(a0,A(0,a,0,0,1,1,1,Y==="lean"?.22:Y==="haul"?-.28:0));M.cyl(F0,T.taper,0,.3,0,.2,.62,b0,K,0,Math.PI,0,.135),k.frock&&M.cyl(F0,T.taper,0,-.16,0,.24,.42,b0,K,0,0,0,.18),M.cyl(F0,T.c8,0,.64,0,.05,.08,g0,P0),M.cyl(F0,T.sph12,0,.75,0,.1,.12,g0,P0,0,0,0,.1);const Z0=Y==="haul"?-1.1:Y==="lean"?-.9:Y==="walk"?.25:.08;for(const h0 of[-1,1]){const d0=C(F0,A(h0*.215,.56,0,0,1,1,1,h0<0&&Y==="walk"?-Z0:Z0,h0*.1));M.cyl(d0,T.taper6,0,-.28,0,.058,.58,b0,K,0,Math.PI),M.cyl(d0,T.sph6,0,-.6,0,.045,.06,g0,P0)}const c0=k.hat||"cap";c0==="top"?(M.cyl(F0,T.c12,0,.93,0,.1,.19,[.02,.02,.022],K),M.cyl(F0,T.c12,0,.84,0,.16,.015,[.02,.02,.022],K)):c0==="cap"?(M.cyl(F0,T.hemi,0,.8,0,.115,.07,b0,K),M.box(F0,0,.805,-.11,.17,.012,.08,[.02,.02,.02],K)):c0==="beret"?M.cyl(F0,T.c12,0,.84,0,.13,.04,[.04,.05,.08],K):c0==="bonnet"&&M.cyl(F0,T.hemi,0,.78,.02,.13,.12,k.hatCol||[.2,.17,.14],K),k.umbrella&&(M.cyl(F0,T.c5,.3,.9,-.1,.012,1,[.02,.02,.02],[6,.5,.3,0]),M.cyl(F0,T.cone8,.3,1.45,-.1,.55,.25,k.umbrella,K))}return{M:A,mul:C,at:i0,T,own:M0,geos:j0,builder:_0,lines:D0,rawGeo:k0,hullGeo:tt,deckGeo:S0,gableGeo:r0,gableEnds:t0,hipGeo:N,terrainGeo:p0,ropeGeo:N0,clothGeo:l,figure:v0}}async function ta(n){const{THREE:e,layout:x,shared:O}=n,{QUAY_X:_,QUAY_TOP:f,WARE_X:o0,QUAY_Z0:H,QUAY_Z1:J,JETTY:A,LANDING:C,SHIP_X:i0,SHIPS_Z:j0,BENCH:M0,EASEL:n0,BELL:T,HOTEL:_0,TAU:D0,sstep:k0,mix:tt,clamp01:S0,jettyH:r0}=x,t0=Jo(e),{M:N,mul:p0,at:N0,T:l,own:v0}=t0,M=new e.Group;M.name="impression-land";const D=async()=>{n&&typeof n.yieldFrame=="function"&&await n.yieldFrame()},V=O.uniforms;V.uSailAngle||(V.uSailAngle={value:0});const l0={uLamp:{value:1},uCanvas:{value:.42}},q=o=>te(e,n,{uniforms:{uLamp:l0.uLamp,uCanvas:l0.uCanvas,uDS:{value:o?1:0},uSailAngle:V.uSailAngle},vertexShader:Xo,fragmentShader:Zo,side:o?e.DoubleSide:e.FrontSide}),P=q(!1),k=q(!0),Z={uPix:{value:2*Math.tan(25*Math.PI/180)/1e3}},a0=te(e,n,{uniforms:Z,vertexShader:Ko,fragmentShader:Ho,transparent:!0,depthWrite:!1}),b0=[P,k,a0],x0=[],g0={tris:0,lines:0,draws:0},K=(o,h,u,m={})=>{if(!o.count)return null;const b=new e.Mesh(o.geometry(),h);return b.name=u,m.caster!==!1&&(b.userData.ltCaster=!0),m.noReflect&&(b.userData.noReflect=!0),(m.parent||M).add(b),g0.tris+=o.tris,g0.draws++,b},P0=(o,h,u=M)=>{if(!o.count)return null;const m=new e.LineSegments(o.geometry(),a0);return m.name=h,m.renderOrder=1,u.add(m),g0.lines+=o.count,g0.draws++,m},Y=(o,h,u=.1)=>[o[0]*(1+(h()-.5)*u),o[1]*(1+(h()-.5)*u),o[2]*(1+(h()-.5)*u)],t={sett:[.17,.17,.17],granite:[.23,.22,.21],ashlar:[.2,.195,.185],flag:[.25,.24,.22],wood:[.2,.16,.115],woodG:[.19,.18,.16],woodWet:[.085,.07,.055],woodD:[.1,.075,.05],iron:[.045,.05,.055],ironG:[.05,.075,.065],rail:[.12,.11,.1],hull:[.022,.024,.028],hullG:[.025,.04,.036],hullR:[.08,.03,.02],deck:[.24,.2,.15],spar:[.15,.11,.075],sparB:[.025,.025,.028],sail:[.46,.43,.36],sailD:[.32,.29,.24],rope:[.055,.045,.035],ropeL:[.2,.16,.11],wall:[.33,.3,.26],wallW:[.38,.34,.28],wallG:[.29,.29,.28],wallB:[.26,.27,.29],wallR:[.3,.22,.17],slate:[.075,.085,.095],tile:[.2,.1,.065],zinc:[.17,.18,.19],brick:[.24,.11,.075],hill:[.07,.085,.07],tree:[.04,.06,.05],green:[.06,.1,.08],bronze:[.34,.22,.09]},a={sett:[1,.72,.25,0],ashlar:[2,.85,.15,0],woodX:[3,.8,.1,0],woodZ:[3,.8,.1,1],woodY:[3,.8,.1,2],pile:[4,.75,.15,2],pileX:[4,.75,.15,0],pileZ:[4,.75,.15,1],iron:[6,.5,.45,0],ironP:[6,.3,.8,0],sail:[9,.92,.05,0],cloth:[11,.95,.05,0],lamp:[12,.08,1,1],far:[13,.9,.05,0],canvas:[14,.55,.35,0],rope:[15,.9,.05,0],bronze:[16,.35,1,0],paint:[18,.65,.25,0],gen:[0,.8,.1,0],glass:[0,.08,1,0]},E0=o=>[7,.9,.1,o],F0=o=>[8,.65,.35,o],Z0=o=>[10,.9,.05,o],c0=o=>[5,.42,.45,o],h0=[],d0=[],H0=[],U0=.12,et=3,J0=t0.builder(),L0=t0.builder(),B=t0.builder(),V0=t0.lines();{const o=n.random(101),h=(u,m,b,g,d=f)=>{const y=t0.rawGeo([u,d,b,u,d,g,m,d,g,m,d,b],[0,1,2,0,2,3],[u,b,u,g,m,g,m,b]);J0.add(y,new e.Matrix4,t.sett,a.sett),y.dispose()};h(-1300,_-.9,H,J),h(_-.9,420,112.9,J),h(-1300,420,J,420),J0.box(null,(_-1+_)/2,(-3.5+f-.34)/2,(H+J)/2,1,f-.34+3.5,J-H,t.ashlar,a.ashlar);for(let u=H;u<J-.3;){const m=1.1+o()*.5;J0.box(null,_-.45,f-.17,u+m/2,.9+o()*.04,.34,m-.012,Y(t.granite,o,.16),a.ashlar),u+=m}J0.box(null,o0+et/2,f+U0/2,(H+96)/2,et,U0,96-H,t.flag,a.ashlar),J0.box(null,186,(-3.5+f-.34)/2,113,466,f-.34+3.5,2,t.ashlar,a.ashlar,Math.PI);for(let u=_;u<419;){const m=1.1+o()*.5;J0.box(null,u+m/2,f-.17,112.45,m-.012,.34,.9,Y(t.granite,o,.16),a.ashlar),u+=m}J0.box(null,60,(f-.05-3.5)/2,-352,720,f-.05+3.5,68,t.ashlar,a.ashlar),J0.box(null,182,(f-.05-3.5)/2,-191,275,f-.05+3.5,82,t.ashlar,a.ashlar),J0.box(null,195,(3.2-3.5)/2,-256,270,3.2+3.5,12,t.granite,a.ashlar),h(_-.9,420,H,-318.05),h(-1300,420,-560,H),h(44.5,319.5,-232,-150);for(const u of[-62,-63.435,-70.5,-71.935])J0.box(null,u,f+.006,(H+100)/2,.075,.03,100-H,t.rail,a.ironP);await D();for(let u=H+3;u<J;u+=6.2)u>26&&u<34||L0.box(null,_+.16,(f-.36-1.4)/2,u,.3,f-.36+1.4,.3,Y(t.woodWet,o,.2),a.pile);for(let u=H+18;u<J;u+=38)if(!(u>18&&u<40)){for(const m of[-.24,.24])B.cyl(null,l.c6,_+.18,(f+.6-2.6)/2,u+m,.025,f+.6+2.6,t.iron,a.iron);for(let m=-2.3;m<f;m+=.3)B.cyl(null,l.c6,_+.18,m,u,.018,.48,t.iron,a.iron,0,Math.PI/2);for(const m of[-.24,.24])B.cyl(null,l.c6,_-.2,f+.6,u+m,.025,.8,t.iron,a.iron,0,0,Math.PI/2)}for(let u=H+8;u<J;u+=12.5)B.cyl(null,l.torus,_+.06,f-.75,u,.16,.16,t.iron,a.iron,Math.PI/2,0,0,.16);for(let u=-400;u<=104;u+=u>-150&&u<100?7.5:15){if(u>23&&u<37)continue;const m=_-.95;B.add(l.bollard,N(m,f,u,o()*D0,1.15,1.15,1.15),Y(t.iron,o,.2),a.iron),u>-140&&u<100&&h0.push({type:"circle",center:[m,u],radius:.3,top:+(f+.76).toFixed(2)}),o()<.25&&H0.push([m,f+.78,u])}}await D();{const o=n.random(202),h=(A.z0+A.z1)/2,u=.22,m=.014;for(let y=A.x0+u/2;y<A.x1-.01;y+=u+m){const v=r0(y),i=Math.atan2(r0(y+.05)-r0(y-.05),.1);L0.box(null,y,v-.035,h+(o()-.5)*.04,u,.07,A.z1-A.z0-.1+(o()-.5)*.08,Y(t.woodG,o,.22),a.woodZ,0,0,i)}for(const y of[27.3,28.9,31.1,32.7])for(let v=A.x0;v<A.x1-.5;v+=3){const i=Math.min(A.x1,v+3),r=r0(v)-.22,s=r0(i)-.22;L0.beam(null,l.box,[v,r,y],[i,s,y],.18,.26,Y(t.woodWet,o,.2),a.pileX)}for(let y=A.x0+1.5;y<=A.x1-.5;y+=3){const v=r0(y);for(const i of[27.25,30,32.75])L0.cyl(null,l.c12,y,(v-.38-3.4)/2,i+(o()-.5)*.05,.16+o()*.03,v-.38+3.4,Y(t.woodWet,o,.25),a.pile,o()*D0);L0.box(null,y,v-.47,30,.26,.24,6.3,Y(t.woodWet,o,.2),a.pileZ),v>1.6&&(L0.beam(null,l.box,[y,v-.6,27.3],[y,-.6,32.7],.12,.16,t.woodWet,a.pile),L0.beam(null,l.box,[y,v-.6,32.7],[y,-.6,27.3],.12,.16,t.woodWet,a.pile))}for(const y of[27.05,32.95]){for(let v=A.x0+.5;v<=A.x1-.2;v+=2.6)L0.box(null,v,r0(v)+.52,y,.13,1.04,.13,Y(t.woodG,o,.15),a.woodY);for(let v=A.x0+.5;v<A.x1-1.4;v+=2.6){const i=Math.min(A.x1-.2,v+2.6);L0.beam(null,l.box,[v,r0(v)+1.06,y],[i,r0(i)+1.06,y],.14,.09,t.woodG,a.woodX),L0.beam(null,l.box,[v,r0(v)+.56,y],[i,r0(i)+.56,y],.09,.07,t.woodG,a.woodX)}}h0.push({type:"box",min:[A.x0+.2,26.85],max:[A.x1-.05,27.2]}),h0.push({type:"box",min:[A.x0+.2,32.8],max:[A.x1-.05,33.15]});const b=C.top,g=(C.x0+C.x1)/2,d=(C.z0+C.z1)/2;L0.box(null,g,(b-.36-.55)/2,d,13.4,b-.36+.55,15.4,t.iron,a.iron);for(let y=C.x0+.11;y<C.x1;y+=.234)L0.box(null,y,b-.04,d+(o()-.5)*.03,.22,.08,15.96,Y(t.woodG,o,.22),a.woodZ);for(const[y,v,i,r]of[[g,C.z0+.05,14.2,0],[g,C.z1-.05,14.2,0],[C.x0+.05,d,16.2,1],[C.x1-.05,d,16.2,1]])L0.box(null,y,b-.3,v,r?.24:i,.42,r?i:.24,Y(t.woodWet,o,.2),r?a.pileZ:a.pileX);for(const[y,v]of[[6.5,26.5],[6.5,33.5],[-3,22.5],[3,22.5],[2.5,37.5]])B.box(null,y,b+.09,v,.12,.1,.12,t.iron,a.iron),B.box(null,y,b+.16,v,Math.abs(y)>6?.14:.62,.06,Math.abs(y)>6?.62:.14,t.iron,a.iron);for(const[y,v,i,r]of[[-6.8,22.2,-4,-6],[6.8,22.2,4,-6],[6.8,37.8,4,6],[-6.8,37.8,-3,6]])V0.sag([y,.4,v],[y+i,-2.5,v+r],.6,6,t.iron,.03);{for(const[S,I]of[[3.6,35.4],[6.4,35.4],[3.6,37.7],[6.4,37.7]])L0.box(null,S,b+2.5/2,I,.12,2.5,.12,t.woodD,a.woodY);L0.box(null,(3.6+6.4)/2,b+1.05,37.7-.03,6.4-3.6,2.1,.05,Y(t.woodD,o,.1),a.woodY),L0.box(null,6.4-.03,b+1.05,(35.4+37.7)/2,.05,2.1,37.7-35.4,Y(t.woodD,o,.1),a.woodY),L0.box(null,(3.6+6.4)/2,b+.45,37.7-.35,6.4-3.6-.2,.06,.4,t.woodG,a.woodX);const c=t0.gableGeo(37.7-35.4+.1,6.4-3.6+.1,.55,.25);L0.add(c,N((3.6+6.4)/2,b+2.5,(35.4+37.7)/2,Math.PI/2),t.zinc,F0(3.1)),c.dispose(),h0.push({type:"box",min:[3.6-.15,35.4-.15],max:[6.4+.15,37.7+.15]})}L0.box(null,-6.3,b+.7,23.2,.12,1.4,.12,t.woodWet,a.woodY),B.cyl(null,l.torus,-6.3,b+1,23.12,.36,.36,[.4,.15,.1],a.paint,0,0,0,.6),h0.push({type:"circle",center:[-6.3,23.2],radius:.2});for(let y=0;y<4;y++)B.cyl(null,l.torus,5.6,b+.04+y*.05,26.2,.34-y*.035,.34-y*.035,t.ropeL,a.rope,0,Math.PI/2,0,.34-y*.035);B.beam(null,l.c6,[3.2,b+.05,24],[6.6,b+.05,24.4],.025,.025,t.woodD,a.woodX)}await D();const A0=t0.builder(),B0=t0.builder(),nt=t0.lines(),Nt=[t.wall,t.wallW,t.wallG,t.wallB,t.wallR];function vt(o,h,u,m,b,g,d,y,v={}){const i=n.random(y),r=v.y0!==void 0?v.y0:f-.2,s=Y(v.wall||Nt[Math.floor(i()*Nt.length)],i,.14),c=y%89+i();o.box(null,h,r+g/2,u,m,g,b,s,E0(c)),v.far||(o.box(null,h,r+.45,u,m+.16,.9,b+.16,Y(t.granite,i,.1),a.ashlar),o.box(null,h,r+g-.18,u,m+.5,.36,b+.5,s.map(Q=>Q*.85),a.gen));const S=d?m:b,I=d?b:m,E=v.rh!==void 0?v.rh:S*(.28+i()*.16),$=Y(v.roofCol||(i()<.72?t.slate:t.tile),i,.22);let G;if(v.hip?G=t0.hipGeo(d?m+.6:b+.6,d?b+.6:m+.6,E,Math.min(S*.5,E*1.3)):G=t0.gableGeo(S,I,E,v.far?.2:.45),o.add(G,N(h,r+g,u,d?0:Math.PI/2),$,F0(c)),G.dispose(),!v.hip){const Q=t0.gableEnds(S,I,E);o.add(Q,N(h,r+g,u,d?0:Math.PI/2),s,E0(c)),Q.dispose()}const f0=v.chimneys!==void 0?v.chimneys:i()<.6?2:1;for(let Q=0;Q<f0;Q++){const T0=(i()-.5)*I*.7,K0=(i()-.5)*S*.35,y0=h+(d?K0:T0),e0=u+(d?T0:K0),O0=1.4+i()*2.2,dt=r+g+E*.8+O0;if(o.box(null,y0,(r+g+dt)/2,e0,.7+i()*.5,dt-r-g,.55+i()*.3,Y(t.brick,i,.2),Z0(dt)),o.box(null,y0,dt+.08,e0,.95,.16,.8,Y(t.brick,i,.2),Z0(dt+1)),!v.far)for(let _t=0;_t<3;_t++)o.cyl(null,l.c8,y0-.2+_t*.2,dt+.3,e0,.07,.36,[.12,.07,.05],Z0(dt+1));v.smoke&&Q===0&&d0.push([y0,dt+.4,e0,v.smoke,0])}return v.perch&&H0.push([h,r+g+E+.05,u+(i()-.5)*I*.6]),{wall:s,rh:E,y0:r}}{const o=n.random(303);let h=H+6,u=0;for(;h<96;){const m=Math.min(96-h,16+o()*16);if(m<8)break;const b=(h>40?12:10)+o()*7,g=24,d=vt(A0,o0-g/2,h+m/2,g,m-.5,b,!0,300+u,{hip:o()<.3,perch:o()<.3,smoke:u===9||u===17?1:0}),y=m>22?2:1;for(let v=0;v<y;v++){const i=h+m*(y===1?.5:v?.72:.28)+1.65;for(let c=1;c*3.6+2.6<b;c++)A0.box(null,o0+.04,d.y0+c*3.6+1.3,i,.12,2.5,1.8,Y([.11,.09,.07],o,.25),a.paint);const r=d.y0+b-.9;A0.box(null,o0+.65,r,i,1.4,.32,.3,t.woodD,a.woodX),A0.cyl(null,l.c8,o0+1.25,r-.25,i,.16,.08,t.iron,a.iron,0,Math.PI/2);const s=f+1.2+o()*(b-4);V0.seg([o0+1.3,r-.3,i],[o0+1.3,s+.7,i],t.rope,.012),o()<.6&&B.box(null,o0+1.3,s+.35,i,.8,.7,.8,Y(t.wood,o,.3),a.woodY,o())}if(A0.box(null,o0+.06,d.y0+3.9,h+m/2,.08,.6,Math.min(m-3,9),Y([.05,.07,.06],o,.3),a.paint),h>20){const v=Math.min(m-2,10),i=o()<.5?[.2,.08,.06]:[.1,.14,.12];for(let r=0;r<8;r++){const s=h+m/2-v/2+(r+.5)*v/8;B.box(null,o0+1.25,f+3,s,2.6,.03,v/8,r%2?i:t.sail,a.sail,0,0,-.32)}B.box(null,o0+2.5,f+2.6,h+m/2,.05,.25,v,i,a.sail)}h+=m+(o()<.25?3:0),u++}for(let m=0;m<6;m++){const b=o0+4.6+m%2*2.2,g=58+Math.floor(m/2)*3.1+m%2*1.2;B.add(l.urn,N(b,f,g,0,.8,1.5,.8),t.iron,a.iron),B.cyl(null,l.c16,b,f+.76,g,.36,.03,[.32,.3,.27],a.ashlar);for(const d of[.4,2.5,4.4]){const y=b+Math.cos(d+m)*.62,v=g+Math.sin(d+m)*.62;B.box(null,y,f+.45,v,.4,.04,.4,t.woodD,a.paint,-(d+m)),B.box(null,y+Math.cos(d+m)*.19,f+.68,v+Math.sin(d+m)*.19,.04,.46,.38,t.woodD,a.paint,-(d+m));for(const[i,r]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]])B.box(null,y+i,f+.22,v+r,.03,.44,.03,t.iron,a.iron)}h0.push({type:"circle",center:[b,g],radius:.9})}await D();for(let m=0;m<4;m++){const b=-150-m*48;for(let g=0;g<28;g++){const d=H+8+g*19+o()*6;m<2&&Math.abs(d+30)<30||vt(m<2?A0:B0,b-o()*20,d,18+o()*14,13+o()*6,11+o()*11+m*1.5,o()<.5,400+m*40+g,{far:m>=2,perch:m===0&&o()<.3,smoke:m===1&&g%9===4?1:0})}}A0.box(null,-172,f+9,-24,14,18,40,t.wallB,E0(7.3));{const m=t0.gableGeo(14,40,8,.4);A0.add(m,N(-172,f+18,-24,0),t.slate,F0(7.3)),m.dispose()}A0.box(null,-172,f+16,-48,9,32,9,t.wallB,E0(8.1)),A0.cyl(null,l.cone8,-172,f+32+11,-48,5.6,22,t.slate,F0(8.1),Math.PI/8),H0.push([-172,f+54,-48])}await D();{const o=n.random(404),h=_0.x0,u=_-.6,m=_0.z0,b=_0.z1,g=18.6,d=f-.2,y=(h+u)/2,v=(m+b)/2,i=u-h,r=b-m;A0.box(null,y,d+g/2,v,i,g,r,t.wallW,E0(31.7)),A0.box(null,y,d+.55,v,i+.2,1.1,r+.2,t.granite,a.ashlar);for(let c=1;c<=5;c++)A0.box(null,y,d+c*3.6+.05,v,i+.22,.16,r+.22,[.33,.3,.26],a.gen);A0.box(null,y,d+g-.2,v,i+.7,.4,r+.7,[.3,.27,.23],a.gen);const s=t0.hipGeo(i+.6,r+.6,5.2,2.2);A0.add(s,N(y,d+g,v),t.slate,F0(31.7)),s.dispose();for(let c=h+3;c<u-2;c+=3.3)for(const S of[-1,1]){const I=S<0?m+.45:b-.45;A0.box(null,c,d+g+1.9,I,1.3,2,1.1,t.wallW,E0(40+c));const E=t0.gableGeo(1.5,1.5,.55,.08);A0.add(E,N(c,d+g+2.9,I,0),t.zinc,F0(2)),E.dispose()}A0.box(null,y,d+3.75,m-.55,i-4,.16,1.1,[.3,.28,.25],a.ashlar);for(let c=h+2.2;c<u-2;c+=.16)V0.seg([c,d+3.83,m-1.06],[c,d+4.85,m-1.06],t.iron,.009);A0.box(null,y,d+4.86,m-1.06,i-4,.05,.06,t.iron,a.iron);for(let c=h+3;c<u-2;c+=4.5)A0.box(null,c,d+3.45,m-.45,.16,.45,.8,[.3,.28,.25],a.ashlar);A0.box(null,y,d+3.2,m-.08,i-2,.12,.2,t.ironG,a.paint);try{const c=document.createElement("canvas");c.width=1024,c.height=96;const S=c.getContext("2d");S.fillStyle="#000",S.fillRect(0,0,1024,96),S.fillStyle="#fff",S.font='bold 58px Georgia, "Times New Roman", serif',S.textAlign="center",S.textBaseline="middle",S.fillText("HOTEL DE L’AMIRAUTE",512,50);const I=new e.CanvasTexture(c);I.anisotropy=4,x0.push(I);const E=te(e,n,{uniforms:{uSign:{value:I}},vertexShader:$o,fragmentShader:`
uniform sampler2D uSign;
varying vec3 vW;
varying vec2 vUv2;
void main() {
  float t = texture2D(uSign, vUv2).r;
  vec3 al = mix(vec3(0.025, 0.05, 0.04), vec3(0.42, 0.3, 0.1), t);
  vec3 c = ltSurface(al, vec3(0.0, 0.0, -1.0), vW, 1.0, mix(0.8, 0.35, t), mix(0.1, 0.9, t), 0.0);
  c = ltAerial(c, vW);
  gl_FragColor = vec4(ltFinish(c), 1.0);
`+Yt+`
}
`});b0.push(E);const $=v0(new e.PlaneGeometry(14,1.3)),G=new e.Mesh($,E);G.position.set(y+6,d+6.1,m-.06),G.rotation.y=Math.PI,G.name="impression-hotel-sign",G.userData.noReflect=!0,M.add(G),g0.tris+=2,g0.draws++}catch{}A0.box(null,y+6,d+6.1,m-.02,14.3,1.5,.06,[.025,.05,.04],a.paint),H0.push([y-10,d+g+5.25,v],[y+14,d+g+5.25,v]);for(let c=-40;c<300;){const S=16+o()*12;vt(c<120?A0:B0,c+S/2,132+o()*6,S-.4,16,11+o()*9,!1,500+(c|0),{far:c>=120,chimneys:2,smoke:c>40&&c<70?1:0}),c+=S}for(let c=0;c<40;c++)vt(B0,-300+o()*650,170+o()*240,16+o()*14,12+o()*8,9+o()*12,o()<.5,520+c,{far:!0,chimneys:1})}await D();{const o=n.random(505);for(let s=-290;s<410;){const c=12+o()*18;vt(B0,s+c/2,-334-o()*26,c-.5,14+o()*10,7+o()*16,!1,700+(s|0),{far:!0,perch:!1}),s+=c+o()*4}for(let s=0;s<150;s++){const c=-290+o()*980,S=-380-o()*180;vt(B0,c,S,12+o()*16,10+o()*12,9+o()*18,o()<.5,760+s,{far:!0,chimneys:o()<.5?1:0})}await D(),B0.box(null,-150,f+12,-342,13,24,36,t.wallB,E0(17.2)),B0.box(null,-150,f+20,-321,9,40,9,t.wallB,E0(17.9)),B0.cyl(null,l.cone8,-150,f+40+9,-321,5,18,t.slate,F0(3),Math.PI/8);for(const[s,c,S]of[[-60,-323,34],[40,-326,38],[118,-320,30],[210,-330,36],[-210,-322,28],[330,-340,32]])B0.cyl(null,l.taper,s,f+S/2,c,1.5,S,Y(t.brick,o,.15),Z0(f+S),0,0,0,1.5),B0.cyl(null,l.c12,s,f+S,c,1.12,.8,[.05,.04,.035],Z0(f+S+1)),B0.box(null,s+6,f+4,c-3,14,8,10,Y(t.wallR,o,.2),E0(s)),d0.push([s,f+S+.6,c,1.6,0]);for(let s=70;s<312;){const c=26+o()*10;vt(B0,s+c/2,-206-o()*6,c-1,18,9+o()*5,!1,900+(s|0),{far:!0,hip:o()<.5,chimneys:o()<.4?1:0,roofCol:o()<.5?t.zinc:t.slate}),s+=c+4+o()*6}B0.cyl(null,l.taper,318,3.2+11,-256,3.2,22,t.wall,E0(5.5),0,0,0,3.2),B0.cyl(null,l.c12,318,3.2+22.8,-256,2.2,1.6,t.iron,a.iron),B0.cyl(null,l.c12,318,3.2+24.4,-256,1.5,1.6,[.3,.26,.2],a.glass),B0.cyl(null,l.cone8,318,3.2+25.8,-256,1.7,1.4,t.iron,a.iron);const h=(s,c)=>Math.sin(s*.0061+Math.sin(c*.0043)*2.1)*.5+Math.sin(c*.0083-s*.0027)*.35+Math.sin(s*.019+c*.023)*.15,u=(s,c)=>{const S=S0((c-4)/90);return[tt(.075,.06,S),tt(.085,.08,S),tt(.07,.065,S)]},m=(s,c=0)=>2.7+78*k0(-600,-950,s)*(1-k0(560,940,c)),b=s=>2.7+96*k0(-500,-1150,s),g=(s,c)=>Math.max(m(c,s),s<-500?b(s):0)+Math.max(0,m(c,s)-3)*.14*h(s,c),d=(s,c)=>b(s)+Math.max(0,b(s)-3)*.12*h(s,c)-30*k0(-1350,-1650,s),y=(s,c)=>2.7+34*k0(480,1150,c)+8*k0(480,1150,c)*h(s,c),v=(s,c)=>-4+36*k0(980,1520,s)*(.75+.25*h(s,c)),i=(s,c,S,I,E,$,G)=>{const f0=t0.terrainGeo(s,c,S,I,E,$,G);B0.add(f0,new e.Matrix4,t.hill,a.far,{cfn:u}),f0.dispose()};i(-1300,980,-1500,-560,56,30,g),i(-1700,-500,-560,520,30,40,d),i(-1300,980,420,1450,56,26,y),i(980,1700,-1500,1450,18,60,v),await D();const r=(s,c,S,I,E)=>{for(let $=0;$<s;$++){const G=c(),f0=S(),Q=I(G,f0);if(o()<.62){const T0=4+o()*7;B0.cyl(null,l.sph6,G,Q+T0*.9,f0,T0,T0*.85,Y(t.tree,o,.3),a.far,o()*D0,0,0,T0*(.8+o()*.3))}else vt(B0,G,f0,9+o()*8,8+o()*6,7+o()*6,o()<.5,E+$,{far:!0,y0:Q-.5,chimneys:1})}};r(150,()=>-900+o()*1700,()=>-640-o()*420,g,1100),r(110,()=>-560-o()*700,()=>-500+o()*950,d,1300),r(60,()=>-1e3+o()*1800,()=>560+o()*500,y,1500);for(const s of[-310,-250]){const c=d(-1290,s);B0.box(null,-1290,c+12,s,6,24,6,t.wall,E0(s)),B0.cyl(null,l.c12,-1290,c+25.5,s,2,3,t.iron,a.iron)}}await D();const St=t0.builder(),Bt=t0.builder(),Ct=t0.lines(),z0=t0.builder(),z=t0.builder(),xt=[],Dt=(o,h)=>{const u=o.length-1,m=(b,g)=>{const d=S0(b/h+.5)*u,y=Math.min(u-1,Math.floor(d)),v=d-y;return o[y][g]*(1-v)+o[y+1][g]*v};return{hw:b=>m(b,1),top:b=>m(b,3)}},Ft=(o,h,u,m,b,g,d,y=8,v=0,i=0)=>{const r=i||b,s=[],c=[],S=[];for(let E=0;E<=y;E++){const $=v+b*E/y,G=g*(1-.7*($/r)*(r>2*g?1:0));if(s.push($,0,0,$,-G,0),S.push($,0,$,G),E){const f0=(E-1)*2;c.push(f0,f0+1,f0+2,f0+1,f0+3,f0+2)}}const I=t0.rawGeo(s,c,S);o.add(I,N(h,u,m,Math.atan2(-x.WIND[1],x.WIND[0])),d,[9,.9,.05,0],{wfn:E=>.6*S0(E/r)}),I.dispose()};function Lt(o,h,u,m,b){const g=n.random(m),d=b.b,y=b.d,v=b.ln,i=b.detail,r=p0(N(o,0,h,Math.PI/2),new e.Matrix4().makeScale(u,u,u)),s=b.L||40,c=b.W||4.4,S=4.1,I=t0.hullGeo(s,c,6.6,1.1,i?48:24,i?16:10,.16),E=I.userData.prof,$=Dt(E,s);y.add(I,p0(r,N(0,S,0)),Y(g()<.5?t.hull:t.hullG,g,.2),c0(b.band||0)),I.dispose();const G=X=>S+$.top(X),f0=X=>G(X)-.95,Q=X=>$.hw(X),T0=t0.deckGeo(E,s,.95,.93);d.add(T0,p0(r,N(0,S,0)),t.deck,a.woodZ),T0.dispose();const K0=(X,At,it)=>N0(r,X,At,it),y0=(X,At,it,X0)=>v.seg(K0(...X),K0(...At),it,X0*u),e0=(X,At,it,X0,at,Kt)=>v.sag(K0(...X),K0(...At),it,X0,at,Kt*u),O0=i?24:10;for(let X=0;X<O0;X++){const At=-s/2+.3+(s-1.2)*X/O0,it=-s/2+.3+(s-1.2)*(X+1)/O0;for(const X0 of[-1,1])d.beam(r,l.box,[At,G(At)+.05,X0*Q(At)*.99],[it,G(it)+.05,X0*Q(it)*.99],.22,.12,t.spar,a.woodZ)}const dt=Y([.3,.28,.24],g,.15);if(d.box(r,-s/2+5.2,f0(-s/2+5)+.5,0,7.8,1,Q(-s/2+5)*1.75,t.deck,a.woodZ),d.box(r,s/2-5,f0(s/2-5)+.45,0,6,.9,Q(s/2-5)*1.6,t.deck,a.woodZ),d.box(r,-3.2,f0(-3)+1.05,0,6.5,2.1,3.4,dt,a.paint),d.box(r,-3.2,f0(-3)+2.15,0,7,.12,3.9,t.woodD,a.woodZ),i){for(const X0 of[-1,1])for(let at=0;at<3;at++)d.box(r,-5.4+at*2.2,f0(-3)+1.25,X0*1.71,.5,.45,.04,[.02,.025,.03],a.glass);for(const[X0,at]of[[6.5,3],[16,2],[-8.4,1.8]])d.box(r,X0,f0(X0)+.25,0,at,.5,2.2,t.woodD,a.woodZ),d.box(r,X0,f0(X0)+.52,0,at-.1,.06,2.1,[.06,.06,.055],a.cloth);d.add(l.capstan,p0(r,N(17.6,f0(17.6),0,0,1.1,1.1,1.1)),t.woodD,a.paint),d.cyl(r,l.c12,s/2-4.4,f0(s/2-4.4)+1.35,0,.32,2.6,t.woodD,a.woodX,0,Math.PI/2);const X=-s/2+3.2,At=f0(X)+1+1.1;d.cyl(r,l.torus,X,At,0,.62,.62,t.woodD,a.paint,Math.PI/2,0,0,.62);for(let X0=0;X0<4;X0++){const at=X0*Math.PI/4;y0([X,At+Math.sin(at)*.78,Math.cos(at)*.78],[X,At-Math.sin(at)*.78,-Math.cos(at)*.78],t.woodD,.03)}d.box(r,X+.35,At-.55,0,.3,1.1,.5,t.woodD,a.paint),d.add(l.urn,p0(r,N(X+1.6,f0(X)+1,0,0,1.6,2.4,1.6)),t.bronze,a.bronze);const it=t0.hullGeo(6.2,.95,.75,.25,12,6,.3,.05);y.add(it,p0(r,N(-3.2,f0(-3)+2.95,0,0,1,1,1,0,Math.PI)),t.hullR,c0(0)),it.dispose();for(const X0 of[-.9,.9])d.add(l.barrel,p0(r,N(9.2,f0(9.2),X0,0,1,1,1)),t.woodD,a.woodY);d.cyl(r,l.c8,-1,f0(-3)+2.8,.9,.12,1.4,t.iron,a.iron);for(const X0 of[12,1,-11])for(const at of[-1,1])d.box(r,X0-1.4,f0(X0)+.45,at*.9,.25,.9,.25,t.woodD,a.woodY);for(const X0 of[-1,1]){const at=s/2-3.4,Kt=X0*(Q(at)+.45);d.box(r,at,G(at)+.15,X0*Q(at),.4,.3,1.6,t.woodD,a.woodX),d.box(r,at+.4,G(at)-1.3,Kt,.16,2.6,.16,t.iron,a.iron),d.box(r,at+.4,G(at)-2.5,Kt,1.5,.16,.16,t.iron,a.iron,0,0,.25);const m0=-s/2+2.6;if(d.beam(r,l.c6,[m0,G(m0),X0*Q(m0)],[m0+.4,G(m0)+1.8,X0*(Q(m0)+1.2)],.07,.07,t.iron,a.iron),d.beam(r,l.c6,[m0+3.2,G(m0+3),X0*Q(m0+3)],[m0+3.6,G(m0+3)+1.8,X0*(Q(m0+3)+1.2)],.07,.07,t.iron,a.iron),X0>0){const ee=t0.hullGeo(4.8,.8,.6,.2,10,6,.3,.05);y.add(ee,p0(r,N(m0+1.8,G(m0)+.9,X0*(Q(m0)+1.2),0)),t.hullR,c0(0)),ee.dispose()}}d.cyl(r,l.sph12,s/2-.4,G(s/2)-.6,0,.45,1,[.3,.27,.22],a.paint,0,0,-.4,.3);for(let X0=0;X0<4;X0++)d.box(r,-s/2+.05,G(-s/2)-.85,-1.2+X0*.8,.06,.45,.4,[.02,.025,.03],a.glass)}const _t=[s/2-2,G(s/2)-.2,0],ce=[s/2+11,G(s/2)+3.3,0],ue=[s/2+18,G(s/2)+5.2,0];d.beam(r,l.taper,ce,_t,.38,.38,t.spar,a.woodZ),d.beam(r,l.taper,ue,[s/2+7,G(s/2)+2.2,.2],.18,.18,t.spar,a.woodZ),d.beam(r,l.c8,[s/2+5,G(s/2)+2,0],[s/2+16.5,G(s/2)+4.9,0],.22,.22,t.sail,a.sail);const he=[s/2+9.5,G(s/2)+.4,0];d.beam(r,l.c6,[s/2+9.5,G(s/2)+2.8,0],he,.08,.08,t.spar,a.woodY),y0(ue,he,t.rope,.03),y0(ce,he,t.rope,.03),y0(he,[s/2+.2,S-3,0],t.rope,.035),y0(ce,[s/2,S-2.2,0],t.rope,.04);for(const X of[-1,1])y0(ce,[s/2-1.5,G(s/2)-.6,X*Q(s/2-1.5)],t.rope,.03),y0(ue,[s/2-1,G(s/2)-.2,X*Q(s/2-1)],t.rope,.02);const eo=[[12,29.5,!0],[1,33,!0],[-11,24,!1]],be=[],Be=[[.4,.66,.2],[.53,.58,.17],[.63,.5,.15],[.775,.38,.11],[.885,.27,.085]];eo.forEach(([X,At,it],X0)=>{const at=f0(X),Kt=At*(b.hScale||1),m0=ut=>at+ut*Kt,ee=it?5:3;d.cyl(r,l.taper,X,(at-.6+m0(.5))/2,0,.42,m0(.5)-at+.6,t.spar,a.woodY),d.box(r,X+.2,m0(.465),0,2.9,.16,3.5,t.woodD,a.woodZ),d.box(r,X+.25,m0(.5)+.12,0,1.3,.26,.72,t.sparB,a.paint),d.cyl(r,l.taper,X+.5,(m0(.42)+m0(it?.78:.97))/2,0,.27,m0(it?.78:.97)-m0(.42),t.spar,a.woodY),it&&(d.box(r,X+.5,m0(.765),0,1,.1,2.7,t.woodD,a.woodZ),d.cyl(r,l.taper,X+.62,(m0(.72)+m0(1))/2,0,.16,m0(1)-m0(.72),t.spar,a.woodY)),d.cyl(r,l.sph6,X+(it?.62:.5),it?m0(1)+.08:m0(.97)+.08,0,.17,.12,t.sparB,a.paint);const ao=m0(it?1:.97);be.push({mx:X,y0:at,mh:Kt,Y:m0,lower:[X,m0(.455),0],topm:[X+.5,m0(it?.76:.95),0],tg:[X+.62,m0(.93),0],truck:[X+.62,ao,0],top:[X+.2,m0(.465),0]});for(const ut of[-1,1]){const Pt=[X,m0(.455),ut*.32],Rt=[];for(let W0=0;W0<ee;W0++)Rt.push([X-(ee-1)*.55+W0*1.1,G(X)+.15,ut*(Q(X)+.38)]);if(Rt.forEach(W0=>y0(Pt,W0,t.rope,.035)),d.box(r,X,G(X)-.45,ut*(Q(X)+.26),ee*1.15+.4,.14,.52,t.woodD,a.woodZ),i){for(const W0 of Rt)d.cyl(r,l.c8,W0[0],W0[1]+.12,W0[2],.12,.08,t.woodD,a.woodZ,0,Math.PI/2),y0([W0[0],W0[1],W0[2]],[W0[0],G(X)-1.4,ut*(Q(X)+.05)],t.iron,.03);for(let W0=Rt[0][1]+.7;W0<Pt[1]-1.6;W0+=.42){const wt=(W0-Rt[0][1])/(Pt[1]-Rt[0][1]);for(let zt=0;zt<ee-1;zt++){const yt=Rt[zt],Ut=Rt[zt+1];y0([yt[0]+(Pt[0]-yt[0])*wt,W0,yt[2]+(Pt[2]-yt[2])*wt],[Ut[0]+(Pt[0]-Ut[0])*wt,W0,Ut[2]+(Pt[2]-Ut[2])*wt],t.rope,.011)}}}for(let W0=0;W0<3;W0++)y0([X-.6+W0*.6,m0(.465),ut*1.65],[X,m0(.4),ut*.4],t.rope,.025);const rt=[X+.5,m0(it?.76:.95),ut*.22],ft=[0,1,2].map(W0=>[X-.8+W0*.9,m0(.465),ut*1.68]);if(ft.forEach(W0=>y0(rt,W0,t.rope,.028)),i)for(let W0=m0(.465)+.5;W0<rt[1]-1.2;W0+=.42){const wt=(W0-m0(.465))/(rt[1]-m0(.465));for(let zt=0;zt<2;zt++)y0([ft[zt][0]+(rt[0]-ft[zt][0])*wt,W0,ft[zt][2]+(rt[2]-ft[zt][2])*wt],[ft[zt+1][0]+(rt[0]-ft[zt+1][0])*wt,W0,ft[zt+1][2]+(rt[2]-ft[zt+1][2])*wt],t.rope,.01)}if(it)for(const W0 of[-.3,.3])y0([X+.62,m0(.93),ut*.12],[X+.5+W0,m0(.765),ut*1.32],t.rope,.02);for(let W0=0;W0<2;W0++)y0(rt,[X-4.4-W0*1.3,G(X-4.4)+.15,ut*(Q(X-4.4)+.38)],t.rope,.03);it&&y0([X+.62,m0(.93),ut*.1],[X-7.2,G(X-7.2)+.15,ut*(Q(X-7.2)+.38)],t.rope,.025)}if(!it){const ut=[X-10.2,m0(.64)+4.4,0];d.beam(r,l.taper6,ut,[X-.4,m0(.62),0],.15,.15,t.spar,a.woodZ),d.beam(r,l.taper6,[X-13.2,m0(0)+3.3,0],[X-.4,m0(0)+2.7,0],.17,.17,t.spar,a.woodZ),d.beam(r,l.c8,[X-12.5,m0(0)+3.55,0],[X-.9,m0(0)+3,0],.32,.27,t.sail,a.sail),y0([X+.5,m0(.95),0],ut,t.ropeL,.015),y0([X+.5,m0(.8),0],[X-5,m0(.64)+2.2,0],t.ropeL,.015);for(const Pt of[-1,1])y0(ut,[X-11,G(X-11)+.1,Pt*Q(X-11)],t.ropeL,.012);if(i){const Pt=K0(ut[0],ut[1]-.3,ut[2]),Rt=[[.06,.1,.26],[.42,.41,.38],[.36,.04,.03]];for(let rt=0;rt<3;rt++)Ft(y,Pt[0],Pt[1]-.1,Pt[2],.7*u,1.35*u,Rt[rt],2,rt*.7*u,2.1*u)}return}Be.forEach(([ut,Pt,Rt],rt)=>{const ft=m0(ut),W0=Pt*Kt,wt=X+.42+(rt>2?.15:0);for(const yt of[-1,1])d.cyl(r,l.taper,wt,ft,yt*W0/4,Rt,W0/2,t.spar,a.woodX,0,yt*Math.PI/2);const zt=b.loose&&X0===1&&(rt===2||rt===3);if(zt){const yt=rt===0?m0(.12):m0(Be[rt-1][0])+.2,Ut=Math.max(2,(ft-yt)*.93),ve=t0.clothGeo(W0*.86,W0*(rt===0?1:.95),Ut,.55+g()*.3,i?12:6,i?9:5,m+rt);y.add(ve,p0(r,N(wt+.12,ft-.12,0)),Y(t.sail,g,.08),[9,.92,.05,0],{wfn:(ge,so)=>S0(-so/Ut)*.9}),ve.dispose();for(const ge of[-1,1])y0([wt+.1,ft,ge*W0*.45],[wt+.25,ft-Ut,ge*W0*.47],t.ropeL,.012)}else d.cyl(r,l.c8,wt+.12,ft+.17,0,.3,W0*.84,Y(t.sail,g,.1),a.sail,0,Math.PI/2,0,.23),d.cyl(r,l.sph6,wt+.2,ft+.06,0,.5,.42,t.sail,a.sail,0,0,0,1.15);for(const yt of[-1,1]){const Ut=[wt,ft,yt*W0/2*.97];y0(Ut,[X+.5,ft+Kt*.085,yt*.2],t.ropeL,.014);const ve=X0===0?[(be[0],1),ft-3.5,yt*.3]:[rt===0?-s/2+6:-11,rt===0?G(-s/2+6)+.5:m0(.5)-rt*1.5,yt*(rt===0?Q(-s/2+6):.3)];y0(Ut,ve,t.ropeL,.013),i&&e0([wt+.3,ft-.25,yt*W0/2*.92],[wt+.3,ft-.3,yt*.6],.55,4,t.rope,.012)}if(rt>=2&&!zt)for(let yt=0;yt<3;yt++)H0.push(K0(wt+.15,ft+.42,(yt-1)*W0*.3+(g()-.5)))})});const[Vt,Zt,Ce]=be;y0(Vt.lower,[s/2+.5,G(s/2)-.1,0],t.rope,.045),y0(Vt.topm,ce,t.rope,.035),y0(Vt.tg,ue,t.rope,.025),y0(Vt.truck,ue,t.rope,.018),y0([Vt.mx+.5,Vt.Y(.7),0],[s/2+14,G(s/2)+4.2,0],t.rope,.022),y0(Zt.lower,[Vt.mx+1.4,f0(Vt.mx)+.4,0],t.rope,.045),y0(Zt.topm,Vt.top,t.rope,.035),y0(Zt.tg,[Vt.mx+.5,Vt.Y(.765),0],t.rope,.025),y0(Zt.truck,Vt.tg,t.rope,.018),y0(Ce.lower,[Zt.mx-1.2,f0(Zt.mx)+.6,0],t.rope,.035),y0(Ce.topm,Zt.top,t.rope,.025);{const X=K0(Zt.truck[0],Zt.truck[1]-.25,0);Ft(y,X[0],X[1],X[2],5.5*u,.32*u,[.3,.06,.04],10)}if(i){t0.figure(d,r,-s/2+4.6,f0(-s/2+4)+1,.6,Math.PI/2+.4,{coat:[.04,.05,.07],hat:"cap"}),t0.figure(d,r,5,f0(5),-Q(5)+.7,0,{coat:[.07,.08,.1],pose:"lean",hat:"beret"});const X=Vt.Y(.53);t0.figure(d,r,Vt.mx-.05,X-1.75,3.2,-Math.PI/2,{coat:[.1,.1,.11],pose:"lean",hat:"cap"})}const oo=Q(0);return{x:o,z:h,P:K0,gun:G,hw:Q,Lh:s,sc:u,hwm:oo}}{const o=n.random(606);for(let u=0;u<j0.length;u++)xt.push(Lt(i0,j0[u],u===2?.94:1,41+u,{b:St,d:Bt,ln:Ct,detail:!0,loose:u===1,band:u===0?1:u===2?2:0})),await D();const h=[[-41.2,-172,.92],[-41.5,-218,.96],[-41.4,-264,.88],[-42.2,-299,.72]];for(let u=0;u<h.length;u++){const[m,b,g]=h[u];Lt(m,b,g,51+u,{b:z0,d:z,ln:nt,detail:!1,band:u%2?2:0,hScale:.95+o()*.1})}await D(),xt.forEach((u,m)=>{const{P:b,gun:g,hw:d,Lh:y,sc:v,z:i}=u,r=[[y/2-3.2,i-y/2*v-7],[8,i+3],[-8,i-3],[-y/2+3,i+y/2*v+7]];for(const[s,c]of r){const S=b(s,g(s)+.15,-d(s)-.05),I=[_-.95,f+.55,c],E=t0.ropeGeo(S,I,.5+Math.abs(S[0]-I[0])*.05,.045);L0.add(E,new e.Matrix4,t.ropeL,a.rope,{su:1,sv:1}),E.dispose(),B.add(l.bollard,N(I[0],f,c,o()*D0,1.15,1.15,1.15),t.iron,a.iron),c>-140&&c<100&&h0.push({type:"circle",center:[I[0],c],radius:.3,top:+(f+.76).toFixed(2)})}for(let s=0;s<3;s++){const c=-8+s*8,S=b(c,1.6,-d(c)-.35);B.cyl(null,l.c8,S[0],S[1],S[2],.3,1.2,t.ropeL,a.rope),V0.seg([S[0],S[1]+.6,S[2]],b(c,g(c),-d(c)),t.rope,.015)}if(m<2){const s=i+4.5*(m?-1:1),c=b(m?4.5:-4.5,g(4.5)+.05,-d(4.5)),S=[_-1.25,f+.05],I=c[0]-S[0],E=c[1]-S[1],$=Math.hypot(I,E);L0.box(null,(S[0]+c[0])/2,(S[1]+c[1])/2,s,$,.08,.72,t.woodG,a.woodX,0,0,Math.atan2(E,I));for(let G=0;G<6;G++){const f0=(G+.5)/6;L0.box(null,S[0]+I*f0,S[1]+E*f0+.05,s,.05,.04,.7,t.woodD,a.woodZ,0,0,Math.atan2(E,I))}for(const G of[-.36,.36])V0.sag([S[0],S[1]+1,s+G],[c[0],c[1]+1,s+G],.12,5,t.ropeL,.015),V0.seg([S[0],S[1],s+G],[S[0],S[1]+1,s+G],t.woodD,.025);h0.push({type:"box",min:[_-1.5,s-.45],max:[_,s+.45]})}})}await D();function lt(o,h,u,m,b,g,d){const y=n.random(b),v=p0(N(o,0,h,u),new e.Matrix4().makeScale(m,m,m)),i=56,r=4.8,s=4.4,c=t0.hullGeo(i,r,7.2,.6,28,10,.22,.05),S=Dt(c.userData.prof,i);z.add(c,p0(v,N(0,s,0)),Y(t.hull,y,.2),c0(2));const I=t0.deckGeo(c.userData.prof,i,.9,.94);z0.add(I,p0(v,N(0,s,0)),t.deck,a.woodX),I.dispose(),c.dispose();const E=e0=>s+S.top(e0),$=e0=>E(e0)-.9,G=(e0,O0,dt)=>N0(v,e0,O0,dt),f0=(e0,O0,dt,_t)=>nt.seg(G(...e0),G(...O0),dt,_t*m),Q=Y([.32,.3,.27],y,.1);z0.box(v,5,$(5)+1.5,0,12,3,6.6,Q,a.paint),z0.box(v,-13,$(-13)+1.25,0,15,2.5,6,Q,a.paint),z0.box(v,5,$(5)+3.1,0,13,.16,7.4,t.woodD,a.woodX),z0.box(v,9.5,$(5)+4.4,0,2.6,2.4,3.6,Q,a.paint),z0.box(v,9.5,$(5)+5.7,0,1.6,.14,10,t.woodD,a.woodX);for(let e0=0;e0<8;e0++)for(const O0 of[-1,1])z0.box(v,0+e0*1.35,$(5)+1.9,O0*3.31,.6,.55,.04,[.02,.025,.03],a.glass);const T0=-2.5,K0=$(T0)+3,y0=9.5;z0.cyl(v,l.c16,T0,K0+y0/2,0,1.45,y0,t.iron,a.iron,0,0,.06,1.3),z0.cyl(v,l.c16,T0+.07,K0+y0-1.4,0,1.49,1.3,[.22,.06,.03],a.paint,0,0,.06,1.34),z0.cyl(v,l.c6,T0+1.6,K0+y0-1.2,0,.12,2,t.bronze,a.bronze),d0.unshift([...G(T0+.4,K0+y0+.2,0),1.3*m,g?1:0]);for(const e0 of[-1,1])for(const O0 of[T0-1.5,T0+1.5])f0([O0,K0+y0-.5,e0*.9],[O0+(O0>T0?2.5:-2.5),$(O0),e0*4.4],t.rope,.02);for(const[e0,O0]of[[2,2.6],[2,-2.6],[-8,2.4],[-8,-2.4]])z0.cyl(v,l.c8,e0,$(e0)+.9,O0,.24,1.8,t.iron,a.iron),z0.cyl(v,l.sph6,e0+.15,$(e0)+1.9,O0,.42,.4,[.22,.06,.03],a.paint);for(const[e0,O0]of[[19,19],[-22,16]]){z0.cyl(v,l.taper,e0,$(e0)+O0/2,0,.28,O0,t.spar,a.woodY),z0.beam(v,l.c8,[e0-7.5,$(e0)+3.2,0],[e0-.4,$(e0)+2.4,0],.26,.24,t.sail,a.sail),z0.beam(v,l.taper6,[e0-6.5,$(e0)+O0*.7,0],[e0-.3,$(e0)+O0*.56,0],.12,.12,t.spar,a.woodX),e0>0&&(z0.cyl(v,l.taper,e0+.3,$(e0)+O0*.78,3.2,.13,6.4,t.spar,a.woodZ,0,Math.PI/2),z0.cyl(v,l.taper,e0+.3,$(e0)+O0*.78,-3.2,.13,6.4,t.spar,a.woodZ,0,-Math.PI/2),z0.cyl(v,l.c8,e0+.42,$(e0)+O0*.78+.16,0,.24,10.6,t.sail,a.sail,0,Math.PI/2,0,.2)),f0([e0,$(e0)+O0,0],[e0>0?i/2+.5:-i/2,E(e0>0?i/2:-i/2)+.3,0],t.rope,.03);for(const dt of[-1,1])for(let _t=0;_t<3;_t++)f0([e0,$(e0)+O0*.72,dt*.2],[e0-1.6+_t*1.6,E(e0)+.1,dt*r*.98],t.rope,.025)}f0([19,$(19)+19,0],[T0,K0+y0,0],t.rope,.02),f0([-22,$(-22)+16,0],[T0,K0+y0,0],t.rope,.02);for(const e0 of[-1,1])for(const O0 of[-6,11]){const dt=t0.hullGeo(6.5,.95,.8,.25,10,6,.3,.05);z.add(dt,p0(v,N(O0,$(O0)+2.6,e0*(r+.4))),[.3,.29,.26],c0(0)),dt.dispose();for(const _t of[-2.6,2.6])z0.beam(v,l.c6,[O0+_t,$(O0),e0*r*.95],[O0+_t,$(O0)+3.4,e0*(r+.4)],.06,.06,t.iron,a.iron)}if(d)for(const e0 of[-1,1])z0.cyl(v,l.c16,1,s-.6,e0*(r+1.25),4.2,2.3,[.2,.19,.17],a.paint,0,Math.PI/2,0,4.2),z0.box(v,1,s+3.6,e0*(r+1.25),6,.2,2.4,t.woodD,a.woodX);for(let e0=0;e0<3;e0++)H0.push(G(-6+e0*8,$(5)+3.3,(e0-1)*2))}lt(98,-144.6,.04,1,61,!0,!1),lt(184,-144.2,-.03,.9,62,!1,!0),lt(262,-309,3.12,.8,63,!1,!1),lt(-22,-150,.9,.42,64,!1,!1),await D();{const o=n.random(707),h=t0.hullGeo(14,2.3,2.6,.5,14,8,.25,.06),u=t0.hullGeo(18,2.8,2,.15,10,6,.6,.02),m=[[-22,-150],[-22,-141],[-22,-159]],b=(d,y,v)=>m.every(([i,r])=>Math.hypot(i-d,r-y)>v);let g=0;for(;m.length<44&&g++<900;){let d,y;const v=o();if(v<.55?(d=-34+o()*70,y=-160-o()*140):v<.75?(d=-30+o()*50,y=-100-o()*60):v<.9?(d=60+o()*250,y=-240-o()*6):(d=o()<.5?-30+o()*60:100+o()*120,y=-312+o()*4),d>(24-y)*.27-16&&d<(24-y)*.27+22&&y>-300||d<-35&&y>-310||!b(d,y,13))continue;m.push([d,y]);const i=(o()-.5)*(v>=.75?.3:.9)+(o()<.5?0:Math.PI),r=.75+o()*.5,s=p0(N(d,0,y,i),new e.Matrix4().makeScale(r,r,r));if(o()<.22){z.add(u,p0(s,N(0,1.4,0)),Y(t.hullG,o,.3),c0(0)),z0.box(s,0,1,0,15,.1,4.2,t.woodD,a.woodX),o()<.6&&z0.box(s,0,1.55,0,9+o()*4,1,3.4,[.07,.07,.065],a.cloth);continue}z.add(h,p0(s,N(0,1.6,0)),Y(o()<.5?t.hull:t.hullG,o,.3),c0(o()<.3?1:0)),z0.box(s,0,1.35,0,12,.1,3.6,t.deck,a.woodX);const c=o()<.55?2:1,S=[.2,.09,.055];for(let I=0;I<c;I++){const E=c===1?1.5:I?-3.2:3,$=11+o()*8;if(z0.cyl(s,l.taper6,E,1.2+$/2,0,.19,$,t.spar,a.woodY),o()<.2){const G=$*.6,f0=[-1.6,0,0,2.2,0,0,3,-G,0,-2.4,-G,0],Q=t0.rawGeo(f0,[0,1,2,0,2,3],[-1.6,0,2.2,0,3,G,-2.4,G]);z.add(Q,p0(s,N(E+.3,1.2+$*.85,0,0,1,1,1,0,.08)),Y(S,o,.2),[9,.92,.05,0],{wfn:(T0,K0)=>S0(-K0/G)*.7}),Q.dispose()}else z0.cyl(s,l.c8,E+.25,1.2+$*.6,0,.2,$*.42,Y(o()<.5?S:t.sailD,o,.2),a.sail,0,0,Math.PI/2-.25);nt.seg(N0(s,E,1.2+$,0),N0(s,7.5,1.9,0),t.rope,.02*r),nt.seg(N0(s,E,1.2+$,0),N0(s,-7,1.9,0),t.rope,.02*r);for(const G of[-1,1])nt.seg(N0(s,E,1.2+$*.8,0),N0(s,E-.5,1.8,G*2.1),t.rope,.015*r);I===0&&o()<.5&&H0.push(N0(s,E,1.2+$+.1,0))}o()<.5&&z0.beam(s,l.c6,[6.5,1.9,0],[11,2.5,0],.09,.09,t.spar,a.woodX)}h.dispose(),u.dispose()}await D();function pt(o,h,u,m,b,g,d,y=f){const v=n.random(d);z0.box(null,o,y+.6,h,6,1.2,6,Y(t.granite,v),a.ashlar);for(const[Q,T0]of[[-1,-1],[1,-1],[-1,1],[1,1]])z0.box(null,o+Q*1.15,y+1.2+u/2,h+T0*1.15,.34,u,.34,t.iron,a.iron);for(let Q=0;Q<Math.floor(u/3);Q++){const T0=y+1.6+Q*3;for(const[K0,y0]of[[[-1.15,-1.15],[1.15,-1.15]],[[1.15,-1.15],[1.15,1.15]],[[1.15,1.15],[-1.15,1.15]],[[-1.15,1.15],[-1.15,-1.15]]])nt.seg([o+K0[0],T0,h+K0[1]],[o+y0[0],T0+3,h+y0[1]],t.iron,.06),nt.seg([o+K0[0],T0+3,h+K0[1]],[o+y0[0],T0+3,h+y0[1]],t.iron,.05)}const i=y+1.2+u;z0.box(null,o,i+.2,h,4.2,.4,4.2,t.iron,a.iron,b);const r=Math.sin(b),s=Math.cos(b);z0.box(null,o-r*.8,i+1.7,h-s*.8,3,2.6,3.4,Y(t.wallB,v,.2),a.paint,b);{const Q=t0.gableGeo(3.4,3,.7,.15);z0.add(Q,N(o-r*.8,i+3,h-s*.8,b+Math.PI/2),t.zinc,F0(d)),Q.dispose()}z0.cyl(null,l.c8,o-r*1.6,i+4.2,h-s*1.6,.2,2.6,t.iron,a.iron),d===72&&d0.push([o-r*1.6,i+5.6,h-s*1.6,.7,0]);const c=[r*Math.cos(m),Math.sin(m),s*Math.cos(m)],S=[o+r*1.6,i+.8,h+s*1.6],I=[S[0]+c[0]*g,S[1]+c[1]*g,S[2]+c[2]*g],E=[s*.55,0,-r*.55];for(const Q of[-1,1])z0.beam(null,l.box,[S[0]+E[0]*Q,S[1],S[2]+E[2]*Q],[I[0]+E[0]*Q*.3,I[1],I[2]+E[2]*Q*.3],.26,.26,t.iron,a.iron);for(let Q=0;Q<10;Q++){const T0=Q/10,K0=(Q+1)/10,y0=Q%2?1:-1,e0=1-.7*T0,O0=1-.7*K0;nt.seg([S[0]+c[0]*g*T0+E[0]*y0*e0,S[1]+c[1]*g*T0,S[2]+c[2]*g*T0+E[2]*y0*e0],[S[0]+c[0]*g*K0-E[0]*y0*O0,S[1]+c[1]*g*K0,S[2]+c[2]*g*K0-E[2]*y0*O0],t.iron,.05)}const $=[o-r*5.5,i+.6,h-s*5.5];z0.box(null,$[0],$[1],$[2],2.4,2,1.8,t.iron,a.iron,b);const G=[o,i+7.2,h];z0.beam(null,l.box,[o-r*.4,i+3,h-s*.4],G,.22,.22,t.iron,a.iron),nt.seg(G,I,t.rope,.04),nt.seg(G,$,t.rope,.04);const f0=I[1]-8-v()*8;nt.seg(I,[I[0],f0,I[2]],t.rope,.03),z0.box(null,I[0],f0-.3,I[2],.25,.5,.25,t.iron,a.iron),v()<.6&&z0.box(null,I[0],f0-1.2,I[2],1.6,1.2,1.2,Y(t.wood,v,.3),a.woodY,v()),H0.push([I[0],I[1]+.25,I[2]])}pt(70,-160,22,.62,-2.3,26,71),pt(96,-168,25,.55,2.7,30,72),pt(128,-161,20,.75,-1.95,22,73),pt(160,-172,24,.55,.6,28,74),pt(214,-164,21,.62,-2.4,24,75),pt(262,-170,23,.5,.45,26,76),pt(-10,-324,18,.7,.2,20,77),pt(150,-326,20,.6,-.3,22,78),await D();{const o=n.random(808),h=(i,r,s)=>{B.add(l.post,N(i,r,s,o()*D0,1,1,1),t.ironG,a.iron),B.box(null,i,r+3.9,s,.3,.05,.3,t.ironG,a.iron),B.box(null,i,r+4.18,s,.32,.5,.32,[.42,.34,.22],a.lamp);for(const[c,S]of[[-1,-1],[1,-1],[-1,1],[1,1]])B.box(null,i+c*.17,r+4.18,s+S*.17,.035,.54,.035,t.ironG,a.iron);B.cyl(null,l.cone8,i,r+4.62,s,.3,.34,t.ironG,a.iron,Math.PI/8),B.cyl(null,l.sph6,i,r+4.84,s,.05,.07,t.ironG,a.iron),B.box(null,i,r+3.45,s,.75,.04,.05,t.ironG,a.iron,o()*D0),h0.push({type:"circle",center:[i,s],radius:.22})};for(let i=-118;i<=80;i+=22)h(_-3.2,f,i);h(-44.5,r0(-44.5),32.55),h(5.9,C.top,22.9);for(let i=-400;i<-130;i+=22)h(_-3.2,f,i);const u=(i,r,s)=>{let c=0,S=1e9,I=-1e9,E=1e9,$=-1e9;for(let f0=0;f0<s;f0++){const Q=.85+o()*.5,T0=i+(o()-.5)*3,K0=r+(o()-.5)*3,y0=f0>2&&o()<.5?1:0,e0=f+Q/2+y0*Q,O0=(o()-.5)*.4;B.box(null,T0,e0,K0,Q,Q,Q,Y(t.wood,o,.35),a.woodY,O0);for(const dt of[-.38,.38])B.box(null,T0,e0+dt*Q,K0,Q+.02,.06,Q+.02,t.woodD,a.woodX,O0);c=Math.max(c,e0+Q/2),S=Math.min(S,T0-Q/2),I=Math.max(I,T0+Q/2),E=Math.min(E,K0-Q/2),$=Math.max($,K0+Q/2)}const G={type:"box",min:[+(S-.15).toFixed(2),+(E-.15).toFixed(2)],max:[+(I+.15).toFixed(2),+($+.15).toFixed(2)]};c-f<1.45&&(G.top=+c.toFixed(2)),h0.push(G),H0.push([i,c+.02,r])},m=(i,r,s)=>{for(let c=0;c<s;c++){const S=c/s*D0+o()*.4,I=c===0?0:.75+o()*.35,E=i+Math.cos(S)*I,$=r+Math.sin(S)*I;B.add(l.barrel,N(E,f,$,o()*D0,1,1,1),Y([.11,.075,.05],o,.3),a.woodY);for(const G of[.14,.78])B.cyl(null,l.c16,E,f+G,$,.3,.05,t.iron,a.iron)}s>3&&B.add(l.barrel,N(i+.4,f+.92,r,0,1,1,1,Math.PI/2),[.11,.075,.05],a.woodY),h0.push({type:"circle",center:[i,r],radius:1.45,top:+(f+.92).toFixed(2)})},b=(i,r,s)=>{for(let c=0;c<s;c++)B.cyl(null,l.sph12,i+c%3*.62-.6,f+.2+Math.floor(c/3)*.32,r+(o()-.5)*.2,.34,.22,Y([.28,.24,.17],o,.2),a.cloth,o()*.4,0,0,.5);h0.push({type:"box",min:[i-1.1,r-.6],max:[i+1.1,r+.6]})};[[-90,-100,6],[-88,-58,5],[-66,-44,4],[-91,-12,7],[-86,22,5],[-76,62,6],[-58,-112,4],[-80,76,3]].forEach(i=>u(...i)),[[-92,-80,7],[-66.5,-72,5],[-89,50,6],[-57,70,5],[-75,-22,6],[-55,-30,4]].forEach(i=>m(...i)),[[-84,-40,7],[-92,32,5],[-78,6,6]].forEach(i=>b(...i));for(const[i,r,s]of[[-80,-31,.3],[-67,49,-1.1]]){const c=N(i,f,r,s);B.box(c,0,.75,0,2.2,.12,1.2,t.wood,a.woodX);for(const S of[-1,1]){B.box(c,0,.95,S*.58,2.2,.35,.06,t.wood,a.woodX),B.cyl(c,l.torus,-.3,.45,S*.68,.42,.42,t.woodWet,a.woodY,0,0,0,.3);for(let I=0;I<4;I++)B.box(c,-.3,.45,S*.68,.84,.04,.04,t.woodWet,a.woodY,0,0,I*Math.PI/4);B.box(c,1.6,.75,S*.4,1.4,.07,.07,t.wood,a.woodX,0,0,-.35)}h0.push({type:"circle",center:[i,r],radius:1.4})}for(const i of[0,70]){const r=o0-2.4+et+.4;for(const s of[-3,3])B.box(null,r,f+1.3,i+s,.12,2.6,.12,t.woodWet,a.woodY);B.box(null,r,f+2.55,i,.1,.1,6.4,t.woodWet,a.woodZ),B.box(null,r,f+1.62,i,.04,1.75,5.8,[.05,.075,.075],a.cloth);for(let s=0;s<5;s++)B.cyl(null,l.sph6,r+.05,f+.85,i-2.4+s*1.2,.07,.07,[.3,.26,.18],a.paint);h0.push({type:"box",min:[r-.4,i-3.3],max:[r+.4,i+3.3]})}{const i=N(-62,f,77,.6);B.box(i,0,1.4,0,.22,2.8,.22,t.iron,a.iron),B.box(i,0,2.5,0,1.6,.16,.16,t.iron,a.iron),B.cyl(i,l.torus,0,.75,0,.9,.9,t.iron,a.iron,0,0,0,.5),B.box(i,0,.05,0,2.4,.1,1.6,t.granite,a.ashlar),h0.push({type:"circle",center:[-62,77],radius:1.3})}for(const[i,r]of[[-62.72,-62],[-62.72,-54.6],[-71.22,12]]){B.box(null,i,f+1.75,r,2.5,1.9,6.2,Y([.16,.1,.07],o,.2),a.paint),B.box(null,i,f+2.78,r,2.7,.16,6.5,t.zinc,a.iron),B.box(null,i,f+.72,r,2.2,.26,6.6,t.iron,a.iron);for(const s of[-1,1]){for(const c of[-1.8,1.8])B.cyl(null,l.c16,i+s*.72,f+.45,r+c,.45,.1,t.iron,a.iron,0,0,Math.PI/2);for(const c of[-3.4,3.4])B.cyl(null,l.c8,i+s*.8,f+.95,r+c,.13,.3,t.iron,a.iron,0,Math.PI/2);B.box(null,i+s*1.26,f+1.65,r,.04,1.6,1.6,[.1,.065,.045],a.woodY)}h0.push({type:"box",min:[i-1.4,r-3.5],max:[i+1.4,r+3.5]})}for(const[i,r,s]of[[_-1.8,-58,.25],[_-1.8,-103,-.3]]){B.cyl(null,l.c12,i,f+.3,r,1,.6,t.granite,a.ashlar),B.cyl(null,l.taper,i,f+2.6,r,.32,4.4,t.iron,a.iron,0,Math.PI);let c=[i,f+4.6,r];for(let I=1;I<=6;I++){const E=I/6,$=6.5*Math.sin(E*Math.PI*.5),G=f+4.6+3.2*Math.sin(E*Math.PI*.8),f0=[i+Math.cos(s)*$,G,r+Math.sin(s)*$];B.beam(null,l.box,c,f0,.22-I*.018,.3-I*.025,t.iron,a.iron),I<6&&V0.seg([i,f+1.4+I*.5,r],f0,t.iron,.03),c=f0}B.box(null,i-Math.cos(s)*.7,f+1,r-Math.sin(s)*.7,.6,.8,.4,t.iron,a.iron,-s),B.cyl(null,l.c12,i-Math.cos(s)*.7,f+1,r-Math.sin(s)*.7+.3,.35,.08,t.iron,a.iron,0,Math.PI/2);const S=f+1.2+(r>-80?2.2:3.6);V0.seg(c,[c[0],S+.3,c[2]],t.rope,.02),B.box(null,c[0],S,c[2],.18,.4,.18,t.iron,a.iron),H0.push([c[0],c[1]+.2,c[2]]),h0.push({type:"circle",center:[i,r],radius:1.1})}const g=(i,r,s,c,S=f,I=!0)=>{t0.figure(B,null,i,S,r,s,c),I&&h0.push({type:"circle",center:[i,r],radius:.32})},d=[.075,.095,.13],y=[.03,.03,.035],v=[.08,.06,.045];g(-88.6,-98.4,1.2,{coat:d,pose:"haul",hat:"cap"}),g(-89.5,-60.2,-2.1,{coat:d,pose:"stand",hat:"cap"}),g(-83.2,-41.2,.4,{coat:v,pose:"haul",hat:"beret"}),g(-78.6,-29.6,1.9,{coat:d,pose:"haul",hat:"cap"}),g(-90.2,-79,3,{coat:v,pose:"stand",hat:"none"}),g(-64.6,-68.8,-.6,{coat:d,pose:"lean",hat:"cap"}),g(-55.2,14.2,-.9,{coat:y,pose:"walk",hat:"top",frock:!0}),g(-54.5,14.9,-.9,{coat:[.07,.05,.07],dress:!0,pose:"walk",hat:"bonnet",umbrella:[.09,.05,.06]}),g(-90.5,-6,1.6,{coat:[.06,.06,.08],dress:!0,hat:"bonnet",hatCol:[.24,.22,.2]}),g(-70.4,91.6,.3,{coat:y,hat:"top",frock:!0}),g(-62.8,94.6,2.6,{coat:[.05,.06,.09],dress:!0,hat:"bonnet"}),g(-80.5,88.2,-1.2,{coat:d,pose:"walk",hat:"cap"}),g(-90,61,1.1,{coat:y,pose:"sit",hat:"top"},f,!1),g(-60.1,-120,0,{coat:d,pose:"stand",hat:"cap"});{const i=_-.95,r=-5;B.add(l.bollard,N(i,f,r,0,1.15,1.15,1.15),t.iron,a.iron),t0.figure(B,null,i,f+.3,r,-Math.PI/2,{coat:v,pose:"sit",hat:"beret"});const s=[i+4.6,f+2.3,r-.6];B.beam(null,l.c5,[i+.45,f+1.05,r-.1],s,.018,.018,t.woodD,a.woodX),V0.sag(s,[s[0]+.6,0,s[2]-.3],.15,4,[.15,.14,.12],.003),h0.push({type:"circle",center:[i,r],radius:.45,top:+(f+.76).toFixed(2)})}g(-30,27.5,-.26,{coat:y,pose:"lean",hat:"top",frock:!0},r0(-30)),g(-21.5,31.6,1.5,{coat:d,pose:"walk",hat:"cap"},r0(-21.5)),g(4.6,34.2,2.4,{coat:[.06,.05,.07],dress:!0,hat:"bonnet"},C.top),g(2.9,34.9,-2.6,{coat:y,hat:"top",frock:!0},C.top),g(6.2,25.4,-1.3,{coat:d,pose:"haul",hat:"cap"},C.top);{const i=N(M0[0],f,M0[1],0);for(let r=0;r<4;r++)B.box(i,-.12+r*.14,.46,0,.12,.04,1.9,Y(t.green,o,.15),a.paint);for(let r=0;r<3;r++)B.box(i,-.35,.67+r*.15,0,.04,.11,1.9,Y(t.green,o,.15),a.paint,0,0,-.18);for(const r of[-.82,.82]){B.box(i,.04,.23,r,.55,.06,.06,t.iron,a.iron);for(const s of[-.2,.25])B.box(i,s,.22,r,.06,.44,.06,t.iron,a.iron);B.box(i,-.32,.62,r,.06,.82,.06,t.iron,a.iron,0,0,-.18),B.box(i,.05,.62,r,.5,.05,.06,t.iron,a.iron)}h0.push({type:"box",min:[M0[0]-.45,M0[1]-1],max:[M0[0]+.4,M0[1]+1],top:+(f+.48).toFixed(2)})}{const[i,r]=n0,s=N(i,f,r,-.93);for(const[c,S,I,E]of[[-.35,.12,.12,.1],[.35,.12,.12,-.1],[0,-.3,-.32,0]])B.box(s,c,.85,S,.045,1.8,.045,t.wood,a.woodY,0,I,E);B.box(s,0,1.06,.2,1,.05,.07,t.wood,a.woodX),B.box(s,0,1.47,.215,.98,.76,.025,[.4,.36,.3],a.woodY,0,-.1),B.add(l.plane,p0(s,N(0,1.47,.232,0,.92,.72,1,-.1)),[1,1,1],a.canvas),B.cyl(s,l.c8,.2,.25,1,.18,.5,t.wood,a.woodY),B.box(s,.7,.1,.6,.5,.18,.34,t.wood,a.woodX,.4),B.cyl(s,l.c16,.68,.21,.6,.2,.012,[.42,.34,.26],a.paint,.4,0,0,.15);for(let c=0;c<6;c++)B.cyl(s,l.sph6,.6+c%3*.07,.225,.55+Math.floor(c/3)*.08,.022,.012,[[.6,.15,.05],[.12,.25,.32],[.55,.5,.4],[.5,.3,.12],[.2,.3,.35],[.62,.4,.3]][c],a.paint);B.beam(s,l.c5,[-.75,0,.75],[-.6,1.8,.62],.015,.015,t.woodD,a.woodY),B.cyl(s,l.cone8,-.6,1.75,.62,.22,.95,[.35,.32,.27],a.cloth,0,.1,-.08),h0.push({type:"circle",center:[i,r],radius:.6})}}await D();const gt=new e.Group;gt.name="impression-bell-pivot";{const[o,h]=T,u=C.top;for(const b of[-.55,.55])L0.box(null,o,u+1.25,h+b,.16,2.5,.16,t.woodWet,a.woodY);for(const b of[-.55,.55])L0.beam(null,l.box,[o-.55,u,h+b],[o,u+1.6,h+b],.1,.1,t.woodWet,a.woodY);L0.box(null,o,u+2.38,h,.2,.2,1.5,t.woodWet,a.woodZ);const m=t0.builder();m.box(null,0,-.06,0,.16,.14,.36,t.woodD,a.woodZ),m.add(l.bell,N(0,-.58,0,0,1,1,1),t.bronze,a.bronze),m.cyl(null,l.sph6,0,-.56,0,.055,.055,t.iron,a.iron),m.cyl(null,l.c5,0,-.98,0,.012,.85,t.ropeL,a.rope),gt.position.set(o,u+2.26,h),M.add(gt),K(m,P,"impression-bell",{parent:gt,noReflect:!0}),h0.push({type:"circle",center:[o,h],radius:.75})}const Mt={uFlockC:{value:new e.Vector3(-40,24,-80)},uFlockV:{value:new e.Vector3(1,0,0)},uFlyT:{value:1e4},uFauna:{value:1},uGullDur:{value:ne}},Xt=new e.CatmullRomCurve3([[-40.6,24,-80],[-30,31,-98],[-8,37,-128],[18,37,-152],[44,34,-142],[40,30,-112],[10,28,-90],[-22,26,-80],[-40.6,24,-80]].map(o=>new e.Vector3(...o)),!1,"centripetal");let Gt=null;{const o=n.random(909),h=[],u=[],m=[],b=(I,E,$)=>{for(const G of[I,E,$])h.push(G[0],G[1],G[2]),u.push(G[2]/.78),m.push(Math.abs(G[2])>.6?1:0)},g=[.24,.01,0],d=[-.3,.015,0],y=[[0,.065,0],[0,0,.065],[0,-.05,0],[0,0,-.065]];for(let I=0;I<4;I++)b(g,y[I],y[(I+1)%4]),b(d,y[(I+1)%4],y[I]);b(d,[-.43,.02,.075],[-.43,.02,-.075]);for(const I of[1,-1]){const E=[.07,.02,.05*I],$=[-.09,.02,.05*I],G=[.05,.035,.38*I],f0=[-.12,.03,.36*I],Q=[-.17,.02,.78*I],T0=[-.2,.025,.55*I];b(E,G,$),b($,G,f0),b(G,Q,f0),b(f0,Q,T0)}const v=new e.InstancedBufferGeometry;v.setAttribute("position",new e.Float32BufferAttribute(h,3)),v.setAttribute("aSpan",new e.Float32BufferAttribute(u,1)),v.setAttribute("aTip",new e.Float32BufferAttribute(m,1));const i=[],r=H0.slice();for(;i.length<64&&r.length;)i.push(r.splice(Math.floor(o()*r.length),1)[0]);const s=i.length+9,c=new Float32Array(s*4),S=new Float32Array(s);for(let I=0;I<s;I++){const E=I<i.length?i[I]:[0,30,-120];c.set([E[0]+(o()-.5)*.3,E[1]+.06,E[2]+(o()-.5)*.3,o()],I*4),S[I]=I<i.length?0:1}v.setAttribute("aHome",new e.InstancedBufferAttribute(c,4)),v.setAttribute("aMode",new e.InstancedBufferAttribute(S,1)),v.instanceCount=s,v.boundingSphere=new e.Sphere(new e.Vector3(0,30,-100),400),Gt=new e.Mesh(v,te(e,n,{uniforms:Mt,vertexShader:Qo,fragmentShader:Eo,side:e.DoubleSide})),Gt.frustumCulled=!1,Gt.name="impression-gulls",Gt.userData.noReflect=!0,M.add(Gt),b0.push(Gt.material),g0.tris+=h.length/9*s,g0.draws++}await D(),K(J0,P,"impression-land-quay",{caster:!1}),K(L0,P,"impression-land-timber"),await D(),K(B,P,"impression-land-props",{noReflect:!0}),await D(),K(A0,P,"impression-land-buildings"),K(St,P,"impression-land-barques"),K(Bt,k,"impression-land-barque-hulls"),await D(),K(B0,P,"impression-land-far",{caster:!1}),await D(),K(z0,P,"impression-land-harbour",{caster:!1}),K(z,k,"impression-land-harbour-hulls",{caster:!1}),P0(Ct,"impression-land-rigging"),P0(V0,"impression-land-ropes"),P0(nt,"impression-land-rigging-far"),M.userData.ltSmoke=d0.slice(0,12).map(o=>o.map(h=>+(+h).toFixed(2))),M.userData.landStats=g0,await D();const W=(o,h)=>{const u=Number(o),m=Number(h);if(!Number.isFinite(u)||!Number.isFinite(m))return x.SEABED_Y;let b=x.groundH(u,m);return b===f&&u>=o0&&u<=o0+et&&m>=H&&m<=96&&(b=f+U0),Number.isFinite(b)?b:x.SEABED_Y};h0.push({type:"box",min:[-125,H],max:[o0,J]}),h0.push({type:"box",min:[_0.x0,_0.z0],max:[_0.x1,_0.z1]});let s0=0,w0=!1,j=!1;const u0=O.events,C0=()=>Number.isFinite(O.state&&O.state.clock)?O.state.clock:s0,Q0=o=>{const h=o&&o.player&&o.player.position,u=h&&h.length>=3?[Number(h[0]),Number(h[1]),Number(h[2])]:null;return u&&u.every(Number.isFinite)?u:null},ct=(o,h,u)=>o?[tt(o[0],h[0],u),tt(o[1],h[1],u),tt(o[2],h[2],u)]:h,It=(o,h)=>Math.atan2(-o,-h),bt=()=>!(C0()-u0.gulls>=0&&C0()-u0.gulls<ne),kt=[n0[0]+1.25*Math.sin(-.93),f+1.62,n0[1]+1.25*Math.cos(-.93)],p=[{id:"impression-bench",label:"坐在码头长椅上看日出",radius:2,position:[M0[0],f+.8,M0[1]],use(o){const h=Q0(o);let u=0;const m=It(.82,-.57);return{hint:"坐在长椅上 · 看太阳一点点从雾里升起 · F 起身",update(b){u+=ie(b);const g=[M0[0]-.05,f+1.2+.004*Math.sin(u*1.2),M0[1]];return{eye:ct(h,g,k0(0,.9,u)),yaw:m}},exit(){return{}}}}},{id:"impression-easel",label:"在莫奈的画架前眯起眼睛",radius:2.2,position:[n0[0],f+1.3,n0[1]],use(o){const h=Q0(o);let u=0;j=!0;const m=It(Math.sin(.93),-Math.cos(.93));return{hint:"站在画架后 · 眯起眼睛，画布上的日出一笔一笔浮现 · F 离开",update(b){return u+=ie(b),j=!0,{eye:ct(h,kt,k0(0,1,u)),yaw:m}},exit(){return j=!1,{}}}}},{id:"impression-bell",label:"敲响雾钟",radius:2,position:[T[0],C.top+1.3,T[1]],use(){return u0.bell=C0(),bt()&&(u0.gulls=C0()),"当——钟声贴着水面荡开，桅杆和帆桁上的海鸥被惊起，绕着太阳飞了一圈。"}}],w=new e.Vector3,L=new e.Vector3,F=(o,h)=>Xt.getPointAt(k0(0,1,S0(o/(ne-1))),h),R=[{id:"impression-gulls",label:"惊起一群海鸥",position:[i0,30,-80],focus:()=>{const o=C0()-u0.gulls;return o>=0&&o<ne?(F(o,w),[w.x,w.y,w.z]):[i0,26,-80]},run(){return bt()&&(u0.gulls=C0()),"汽船拉响了汽笛，一团白汽冲出烟囱，帆桁上的海鸥齐齐起飞，从桅杆间穿过，绕着太阳盘旋了一圈。"}}];function U(o){const h=S0(Number.isFinite(o)?o:1);l0.uLamp.value=tt(1,.45,k0(.3,1,h)),Mt.uFauna.value=k0(.55,.95,h)}function I0(o,h,u){const m=Number(o);s0=Number.isFinite(m)?m:s0+ie(h);const b=V.uWind&&V.uWind.value?V.uWind.value.z:1;V.uSailAngle.value=(.03*Math.sin(s0*.31)+.012*Math.sin(s0*.83+1.3))*(Number.isFinite(b)?b:1),u&&u.isPerspectiveCamera&&Number.isFinite(u.fov)&&(Z.uPix.value=2*Math.tan(u.fov*Math.PI/360)/1e3);const g=s0-u0.gulls;g>=0&&g<ne?(Mt.uFlyT.value=g,F(g,w),F(Math.min(ne-1,g+.25),L),Mt.uFlockC.value.copy(w),L.sub(w).multiplyScalar(4),L.lengthSq()>1e-6&&Mt.uFlockV.value.copy(L)):Mt.uFlyT.value=1e4;const d=s0-u0.bell;gt.rotation.z=d>=0&&d<Yo?.42*Math.exp(-d*.32)*Math.sin(d*3.4):0,j&&w0&&(l0.uCanvas.value=Math.min(1,l0.uCanvas.value+ie(h)*.035))}function G0(){}function R0(o){w0=!!o,w0||(j=!1)}let ot=!1;function $0(){if(!ot){ot=!0,Pe(M,t0.geos);for(const o of b0)o&&o.dispose&&o.dispose();for(const o of x0)o&&o.dispose&&o.dispose()}}return U(1),I0(0,0,null),{group:M,heightAt:W,actions:R,interactables:p,blockers:h0,hazards:[],details:["左边大码头外泊着三艘三桅帆船：船壳、帆桁、收拢的帆和一根根索具，越往远处越被晨雾吞没，只剩桅杆的轮廓","右边东堤上停着汽船和蒸汽起重机，烟囱冒着青烟；远处是城市、教堂尖塔和圣阿德雷斯的山坡"],update:I0,setEntrance:U,setExploring:R0,prepareExplore:G0,dispose:$0}}const qt={glint:.62,glintCap:1.55,waveSlope:1,reflRes:.5,reflMaxW:1280,reflIdleEvery:3,reflWarp:.55,body:[.03,.064,.07]},We=32,Ne=6;function oe(n){const e=[],x=[],O=[],_=[],f=[],o0=new n.Matrix3,H=new n.Vector3;return{add(J,A,C,i0){const j0=J.attributes.position,M0=J.attributes.normal,n0=e.length/3;o0.getNormalMatrix(A);for(let T=0;T<j0.count;T++){if(H.fromBufferAttribute(j0,T).applyMatrix4(A),e.push(Tt(H.x),Tt(H.y),Tt(H.z)),M0){H.fromBufferAttribute(M0,T).applyMatrix3(o0);const _0=H.length();_0>1e-8?H.multiplyScalar(1/_0):H.set(0,1,0),x.push(H.x,H.y,H.z)}else x.push(0,1,0);O.push(C[0],C[1],C[2]),_.push(i0[0],i0[1],i0[2])}if(J.index)for(let T=0;T<J.index.count;T++)f.push(n0+J.index.getX(T));else for(let T=0;T<j0.count;T++)f.push(n0+T)},get tris(){return f.length/3},build(){const J=new n.BufferGeometry;return J.setAttribute("position",new n.Float32BufferAttribute(e,3)),J.setAttribute("normal",new n.Float32BufferAttribute(x,3)),J.setAttribute("aCol",new n.Float32BufferAttribute(O,3)),J.setAttribute("aPar",new n.Float32BufferAttribute(_,3)),J.setIndex(f),J.computeBoundingSphere(),J.computeBoundingBox(),J}}}const Y0={paint:[.42,.55,0],wood:[.7,.2,1],woodWet:[.45,.45,1],cloth:[.85,.08,2],skin:[.6,.15,3],iron:[.5,.45,4],rope:[.9,.05,5]},q0={hull:[.034,.048,.058],hullG:[.036,.056,.05],hullB:[.05,.045,.042],inner:[.13,.095,.07],rail:[.075,.06,.05],wood:[.15,.11,.08],woodWet:[.07,.058,.048],oar:[.2,.155,.11],coat:[.03,.032,.04],coatB:[.04,.036,.034],trousers:[.024,.026,.03],skin:[.21,.135,.1],hat:[.022,.022,.026],buoyR:[.15,.035,.025],buoyK:[.03,.032,.035],rope:[.13,.11,.08],iron:[.04,.042,.045]},jt=(n,e,x=.12)=>n.map(O=>Math.max(0,O*(1+(e()-.5)*2*x)));function ea(n){const e={cyl:new n.CylinderGeometry(1,1,1,8,1),cylT:new n.CylinderGeometry(.82,1,1,8,1),cyl6:new n.CylinderGeometry(1,1,1,6,1),box:new n.BoxGeometry(1,1,1),sph:new n.SphereGeometry(1,12,9),sphL:new n.SphereGeometry(1,8,6)};return e.dispose=()=>{for(const x of Object.keys(e))e[x]&&e[x].dispose&&e[x].dispose()},e}function oa(n,e){const{len:x,beam:O,fb:_,sheer:f,th:o0}=e,H=e.su,J=e.sv,A=2*J,C=(N,p0)=>{const N0=Math.max(.012,O*Math.pow(Math.max(0,Math.sin(Math.PI*(.15+.85*N))),.55)-p0),l=_+f*(2*N-1)*(2*N-1)+.05*N*N-p0*.2,v0=-.2*(1-.62*Math.pow(N,4))*(N<.1?.84+.16*N/.1:1);return{x:-x/2+N*x,hw:N0,top:l,bot:v0+p0}},i0=(N,p0)=>{const N0=p0<.5?-1:1,l=(1-Math.abs(2*p0-1))*Math.PI/2;return[N.x,N.top-(N.top-N.bot)*Math.pow(Math.sin(l),.9),N0*N.hw*Math.pow(Math.cos(l),.42)]},j0=N=>{const p0=[];for(let N0=0;N0<=H;N0++){const l=C(N0/H,N);for(let v0=0;v0<=A;v0++)p0.push(i0(l,v0/A))}return p0},M0=(N,p0)=>{const N0=[];for(let v0=0;v0<H;v0++)for(let M=0;M<A;M++){const D=v0*(A+1)+M,V=D+A+1;p0?N0.push(D,D+1,V,V,D+1,V+1):N0.push(D,V,D+1,V,V+1,D+1)}const l=new n.BufferGeometry;return l.setAttribute("position",new n.Float32BufferAttribute(N.flat(),3)),l.setIndex(N0),l.computeVertexNormals(),l},n0=j0(0),T=j0(o0),_0=M0(n0,!1),D0=M0(T,!0),k0=[],tt=[],S0=(N,p0,N0,l)=>{const v0=k0.length/3;k0.push(...N,...p0,...N0,...l),tt.push(v0,v0+1,v0+2,v0,v0+2,v0+3)};for(let N=0;N<H;N++)for(const p0 of[0,A]){const N0=n0[N*(A+1)+p0],l=n0[(N+1)*(A+1)+p0],v0=T[N*(A+1)+p0],M=T[(N+1)*(A+1)+p0],D=.018;S0([N0[0],N0[1]+D,N0[2]],[l[0],l[1]+D,l[2]],[M[0],M[1]+D,M[2]],[v0[0],v0[1]+D,v0[2]]),S0(N0,l,[l[0],l[1]+D,l[2]],[N0[0],N0[1]+D,N0[2]])}const r0=[n0[0][0],0,0];for(let N=0;N<A;N++){const p0=n0[N],N0=n0[N+1],l=k0.length/3;k0.push(...r0,...p0,...N0),tt.push(l,l+1,l+2)}const t0=new n.BufferGeometry;return t0.setAttribute("position",new n.Float32BufferAttribute(k0,3)),t0.setIndex(tt),t0.computeVertexNormals(),{outer:_0,inner:D0,cap:t0,prof:N=>C(N,0),dispose(){_0.dispose(),D0.dispose(),t0.dispose()}}}function aa(n,e){const x=new n.Vector3(0,1,0),O=new n.Vector3,_=new n.Vector3,f=new n.Quaternion,o0=new n.Matrix4,H=new n.Vector3;return(J,A,C,i0,j0,M0,n0=!0,T=e.cyl)=>{O.set(C[0]-A[0],C[1]-A[1],C[2]-A[2]);const _0=O.length();_0<1e-5||(f.setFromUnitVectors(x,O.multiplyScalar(1/_0)),_.set((A[0]+C[0])/2,(A[1]+C[1])/2,(A[2]+C[2])/2),J.add(T,o0.compose(_,f,H.set(i0,_0,i0)),j0,M0),n0&&(J.add(e.sphL,o0.compose(_.set(A[0],A[1],A[2]),f.identity(),H.set(i0,i0,i0)),j0,M0),J.add(e.sphL,o0.compose(_.set(C[0],C[1],C[2]),f.identity(),H.set(i0,i0,i0)),j0,M0)))}}function sa(n,e,x){const O=new n.Matrix4,_=new n.Quaternion,f=new n.Euler,o0=new n.Vector3,H=new n.Vector3,J=new n.LatheGeometry([[.001,0],[.17,.02],[.2,.16],[.19,.42],[.215,.6],[.2,.68],[.13,.75],[.06,.79],[.001,.8]].map(([n0,T])=>new n.Vector2(n0,T)),12),A=new n.LatheGeometry([[.001,0],[.24,0],[.22,.2],[.2,.36],[.19,.4]].map(([n0,T])=>new n.Vector2(n0,T)),12),C=(n0,T,_0,D0,k0,tt,S0,r0,t0,N,p0,N0=0,l=0)=>{f.set(0,N0,l),_.setFromEuler(f),O.compose(o0.set(D0,k0,tt),_,H.set(S0,r0,t0)),n0.add(T,O.premultiply(_0),N,p0)},i0=(n0,T)=>(o0.set(T[0],T[1],T[2]).applyMatrix4(n0),[o0.x,o0.y,o0.z]);function j0(n0,T,_0,D0,k0,tt=q0.coat){for(const S0 of[-.1,.1])x(n0,i0(_0,[0,.06,S0]),i0(_0,[0,.84,S0*.9]),.075,q0.trousers,Y0.cloth);for(const S0 of[-.1,.1])C(n0,e.box,_0,.06,.04,S0,.26,.08,.1,q0.hat,Y0.cloth);C(T,A,D0,0,-.34,0,1,1,.78,tt,Y0.cloth),C(T,J,D0,0,-.04,0,1,1,.74,tt,Y0.cloth),C(T,e.sph,D0,.02,.86,0,.1,.115,.095,q0.skin,Y0.skin),C(T,e.cyl,D0,.02,.95,0,.165,.018,.16,q0.hat,Y0.cloth),C(T,e.cylT,D0,.015,1,0,.1,.09,.098,q0.hat,Y0.cloth);for(let S0=0;S0<2;S0++){const r0=S0?.2:-.2,t0=[0,.64,r0],N=k0[S0],p0=[(t0[0]+N[0])*.5-.04,(t0[1]+N[1])*.5-.1,(t0[2]+N[2])*.5+r0*.25];x(T,i0(D0,t0),i0(D0,p0),.058,tt,Y0.cloth),x(T,i0(D0,p0),i0(D0,N),.048,tt,Y0.cloth),C(T,e.sphL,D0,N[0],N[1],N[2],.05,.05,.05,q0.skin,Y0.skin)}}function M0(n0,T,_0,D0=.12,k0=null,tt=q0.coat){for(const r0 of[-.1,.1])x(n0,i0(T,[0,_0+.02,r0]),i0(T,[.42,_0+.06,r0*1.1]),.075,q0.trousers,Y0.cloth),x(n0,i0(T,[.42,_0+.06,r0*1.1]),i0(T,[.47,Math.max(-.05,_0-.42),r0*1.1]),.062,q0.trousers,Y0.cloth);const S0=new n.Matrix4().makeRotationZ(-D0).premultiply(new n.Matrix4().makeTranslation(0,_0,0)).premultiply(T);C(n0,J,S0,0,0,0,1,.92,.74,tt,Y0.cloth),C(n0,e.sph,S0,.02,.86,0,.1,.115,.095,q0.skin,Y0.skin),C(n0,e.cyl,S0,.02,.95,0,.15,.016,.15,q0.hat,Y0.cloth),C(n0,e.cylT,S0,.015,.99,0,.095,.07,.094,q0.hat,Y0.cloth);for(let r0=0;r0<2;r0++){const t0=r0?.19:-.19,N=k0?k0[r0]:[.38,.22,t0*.6],p0=[N[0]*.45,.4,t0*1.15];x(n0,i0(S0,[0,.62,t0]),i0(S0,p0),.056,tt,Y0.cloth),x(n0,i0(S0,p0),i0(S0,N),.046,tt,Y0.cloth)}}return{standing:j0,seated:M0,dispose(){J.dispose(),A.dispose()}}}const na=`
uniform mat4 uWReflMat;
varying vec3 vW;
varying vec4 vRP;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vRP = uWReflMat * w;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;function ra(n,e){const x=n.map(_=>`vec4(${mt(_.dx)}, ${mt(_.dz)}, ${mt(_.k)}, ${mt(_.s)})`).join(`,
  `),O=n.map(_=>`vec2(${mt(_.ph)}, ${mt(_.short)})`).join(", ");return`
#define WT_NW ${n.length}
#define WT_RIPN ${We}
#define WT_BOATN ${Ne}
uniform sampler2D uWRefl;
uniform float uWReflOn;
uniform vec2 uWReflK;
uniform float uWReflWarp;
uniform vec4 uWRip[WT_RIPN];
uniform vec4 uWBoatA[WT_BOATN];
uniform vec4 uWBoatB[WT_BOATN];
uniform float uWWave;
uniform float uWGlint;
uniform float uWGlintCap;
uniform vec3 uWBody;
varying vec3 vW;
varying vec4 vRP;
const vec4 WT_W[WT_NW] = vec4[WT_NW](
  ${x}
);
const vec2 WT_P[WT_NW] = vec2[WT_NW](${O});

vec3 wtNoiseD(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  float a = cmHash12(i);
  float b = cmHash12(i + vec2(1.0, 0.0));
  float c = cmHash12(i + vec2(0.0, 1.0));
  float d = cmHash12(i + vec2(1.0, 1.0));
  float k = a - b - c + d;
  return vec3(a + (b - a) * u.x + (c - a) * u.y + k * u.x * u.y, du.x * (b - a + k * u.y), du.y * (c - a + k * u.x));
}
float wtRectSd(vec2 p, vec2 c, vec2 h) {
  vec2 d = abs(p - c) - h;
  return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0);
}
float wtSq(float x) { return x * x; }
float wtLambda(float mu, float s2) {
  float m = clamp(mu, 0.02, 0.9999);
  float nu = m / (sqrt(2.0 * max(s2, 1e-5)) * sqrt(1.0 - m * m));
  if (nu >= 1.6) return 0.0;
  return (1.0 - 1.259 * nu + 0.396 * nu * nu) / (3.535 * nu + 2.181 * nu * nu);
}

void main() {
  vec3 Vd = vW - cameraPosition;
  float dist = max(length(Vd), 1e-3);
  vec3 dir = Vd / dist;
  vec2 p = vW.xz;
  float t = uTime;
  vec2 dX = dFdx(p);
  vec2 dY = dFdy(p);
  float fp = max(max(length(dX), length(dY)), 1e-4);
  vec2 wnd = uWind.xy / max(length(uWind.xy), 1e-4);
  vec2 wsd = vec2(-wnd.y, wnd.x);

  // calm slicks and cat's-paw patches drifting with the wind
  vec2 pa = p - wnd * t * 0.6;
  float patchN = cmNoise(pa * 0.011 + 3.7) * 0.65 + cmNoise(pa * 0.037 + 1.3) * 0.35;
  float rough = mix(0.42, 1.38, smoothstep(0.22, 0.82, patchN));
  float slick = smoothstep(0.78, 0.97, cmNoise(vec2(dot(p, wsd) * 0.085, dot(p, wnd) * 0.0045 + 2.0)));
  rough *= 1.0 - 0.6 * slick;

  // ---- structures: quay wall, landing stage, jetty (layout, frozen)
  float dQ = vW.x - (${mt(e.QUAY_X)});
  float inQ = step(${mt(e.QUAY_Z0)}, p.y) * step(p.y, ${mt(e.QUAY_Z1)});
  dQ = mix(1e3, dQ, inQ);
  float dL = wtRectSd(p, vec2(${mt((e.LANDING.x0+e.LANDING.x1)/2)}, ${mt((e.LANDING.z0+e.LANDING.z1)/2)}), vec2(${mt((e.LANDING.x1-e.LANDING.x0)/2)}, ${mt((e.LANDING.z1-e.LANDING.z0)/2)}));
  float dJ = wtRectSd(p, vec2(${mt((e.JETTY.x0+e.JETTY.x1)/2)}, ${mt((e.JETTY.z0+e.JETTY.z1)/2)}), vec2(${mt((e.JETTY.x1-e.JETTY.x0)/2)}, ${mt((e.JETTY.z1-e.JETTY.z0)/2)}));
  float dS = min(max(dQ, 0.0), max(dL, 0.0));
  float shelter = smoothstep(0.0, 9.0, dS);

  // ---- resolved wave slopes (footprint filtered) + unresolved variance
  vec2 g = vec2(0.0);
  float varU = 0.0;
  float amp = uWWave;
  for (int i = 0; i < WT_NW; i++) {
    vec4 w = WT_W[i];
    vec2 wd = w.xy;
    float k = w.z;
    float fpk = abs(dot(wd, dX)) + abs(dot(wd, dY));
    float f = exp(-wtSq(k * fpk * 0.42));
    float s = w.w * amp * mix(1.0, rough, WT_P[i].y) * mix(0.55, 1.0, shelter);
    float ph = k * dot(wd, p) - sqrt(9.81 * k) * t + WT_P[i].x;
    g += wd * (s * f * cos(ph));
    varU += 0.5 * s * s * (1.0 - f * f);
  }
  // capillaries: two octaves of analytic-derivative noise advected by the wind
  {
    float s1 = 0.042 * amp * rough;
    vec2 q1 = p * 3.1 + wnd * t * 1.9;
    vec3 n1 = wtNoiseD(q1);
    float f1 = exp(-wtSq(3.1 * fp * 1.6));
    g += n1.yz * (s1 * f1 * 0.9);
    float s2 = 0.03 * amp * rough;
    vec2 q2 = mat2(0.8, 0.6, -0.6, 0.8) * p * 7.3 + wnd * t * 3.1 + 5.2;
    vec3 n2 = wtNoiseD(q2);
    float f2 = exp(-wtSq(7.3 * fp * 1.6));
    g += n2.yz * (s2 * f2 * 0.9);
    varU += 0.5 * (s1 * s1 * (1.0 - f1 * f1) + s2 * s2 * (1.0 - f2 * f2)) + 0.0014 * rough * amp;
  }
  // clapotis at the quay wall and the landing stage (reflected waves standing against the wall)
  {
    float kq = 5.2;
    float cq = exp(-dQ / 5.0) * step(0.0, dQ);
    g += vec2(1.0, 0.0) * (0.05 * amp * cq * sin(kq * dQ) * sin(t * 2.2 + p.y * 0.21));
    float cl = exp(-max(dL, 0.0) / 3.0) * step(0.0, dL);
    g += normalize(vec2(sign(p.x - ${mt((e.LANDING.x0+e.LANDING.x1)/2)}) * step(abs(p.y - ${mt((e.LANDING.z0+e.LANDING.z1)/2)}), ${mt((e.LANDING.z1-e.LANDING.z0)/2)}) + 1e-3, 1e-3)) * (0.035 * amp * cl * sin(6.0 * dL - t * 2.6));
  }

  // ---- ripple emitters: wakes, oar puddles, fish rises (expanding damped rings)
  float foam = 0.0;
  for (int i = 0; i < WT_RIPN; i++) {
    vec4 e = uWRip[i];
    float age = t - e.z;
    if (e.w <= 0.0 || age < 0.0 || age > 9.0) continue;
    vec2 d = p - e.xy;
    float r = length(d);
    float front = 0.25 + 0.42 * age;
    if (r > front + 2.5) continue;
    float wdt = 0.28 + 0.2 * age;
    float x = (r - front) / wdt;
    float env = exp(-x * x) * exp(-age * 0.42) / sqrt(1.0 + r * 1.2);
    float k = 12.5 - 4.0 * smoothstep(0.0, 6.0, age);
    float f = exp(-wtSq(k * fp * 0.42));
    float sl = e.w * 0.12 * env;
    g += (d / max(r, 1e-3)) * (sl * f * cos(k * (r - 0.85 * age)));
    varU += 0.5 * sl * sl * (1.0 - f * f);
    float bub = e.w * exp(-age * 0.75) * exp(-r * r / (0.3 + 0.5 * age));
    foam += bub * 0.55;
  }

  // ---- boats: contact shade, bow wave and stern foam
  float aoB = 1.0;
  for (int i = 0; i < WT_BOATN; i++) {
    vec4 a = uWBoatA[i];
    vec4 b = uWBoatB[i];
    if (b.w <= 0.0) continue;
    vec2 d = p - a.xy;
    vec2 q = vec2(dot(d, a.zw), dot(d, vec2(-a.w, a.z)));
    float e = length(q / vec2(b.x, b.y));
    if (e > 3.0) continue;
    aoB *= mix(0.62, 1.0, smoothstep(0.95, 1.7, e));
    float sp = b.z;
    float bow = smoothstep(0.2, 1.0, q.x / b.x) * exp(-wtSq((e - 1.05) / 0.16));
    float stern = (1.0 - smoothstep(-1.15, -0.6, q.x / b.x)) * exp(-wtSq(q.y / (b.y * (1.0 + 0.4 * max(-q.x / b.x - 1.0, 0.0))))) * exp(-max(-q.x - b.x, 0.0) * 0.7);
    float lap = exp(-wtSq((e - 1.02) / 0.08)) * (0.35 + 0.65 * cmNoise(q * 6.0 + t * 1.3));
    foam += lap * (0.18 + 0.5 * sp) + (bow * 0.9 + stern * 0.6) * sp;
    varU += 0.01 * stern * sp;
  }

  // lapping foam lines at the wall and the landing stage, shade under the decks
  float alongQ = p.y;
  foam += exp(-max(dQ, 0.0) / 0.22) * (0.25 + 0.75 * cmNoise(vec2(alongQ * 1.7 - t * 0.35, t * 0.6))) * 0.9 * inQ;
  foam += exp(-max(dL, 0.0) / 0.18) * (0.3 + 0.7 * cmNoise(vec2((p.x + p.y) * 2.1 + t * 0.3, t * 0.5))) * 0.7;
  float under = max(1.0 - smoothstep(-0.2, 1.2, dL), 1.0 - smoothstep(-0.3, 1.6, dJ));
  float ao = aoB * mix(1.0, 0.32, under) * mix(0.72, 1.0, smoothstep(0.0, 3.5, max(dQ, 0.0)));
  foam *= 0.55 + 0.45 * smoothstep(0.35, 0.75, cmNoise(p * 4.3 + vec2(t * 0.21, -t * 0.17)));
  foam = clamp(foam, 0.0, 1.0) * (1.0 - smoothstep(60.0, 160.0, dist));

  // ---- normal, Fresnel, reflections
  g = clamp(g, vec2(-0.6), vec2(0.6));
  vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 V = -dir;
  float nv = clamp(dot(N, V), 1e-3, 1.0);
  float F = 0.02 + 0.98 * pow(1.0 - nv, 5.0);
  vec3 R = reflect(dir, N);
  R.y = max(abs(R.y), 0.002);
  R = normalize(R);
  vec3 Ls = ltSunDir();
  vec3 sky = ltSky(R);
  if (dot(R, Ls) > 0.995) {
    sky -= ltSunDiscAt(R, 1.0) * 0.8 * ltFogT(cameraPosition + R * 1700.0);
    sky = max(sky, vec3(0.0));
  }
  vec3 refl = sky;
  if (uWReflOn > 0.5 && vRP.w > 1e-4) {
    vec2 uv = vRP.xy / vRP.w;
    vec2 fwd = dir.xz / max(length(dir.xz), 1e-4);
    float sa = dot(g, fwd);
    float sc = dot(g, vec2(-fwd.y, fwd.x));
    float dep = clamp(-dir.y, 0.0, 1.0);
    vec2 off = vec2(sc * dep * uWReflK.x, sa * uWReflK.y) * (2.0 * uWReflWarp);
    off = clamp(off, vec2(-0.06, -0.12), vec2(0.06, 0.12));
    vec2 u0 = uv + off;
    vec4 r0 = texture2D(uWRefl, clamp(u0, vec2(0.001), vec2(0.999)));
    vec4 r1 = texture2D(uWRefl, clamp(u0 + vec2(0.0, off.y * 0.5 + 0.004), vec2(0.001), vec2(0.999)));
    vec4 rr = mix(r0, r1, 0.35);
    rr = clamp(rr, vec4(0.0), vec4(6.0, 6.0, 6.0, 1.0));
    float inside = step(0.0, u0.x) * step(u0.x, 1.0) * step(0.0, u0.y) * step(u0.y, 1.0);
    refl = mix(sky, rr.rgb + sky * (1.0 - rr.a), inside);
  }

  // ---- upwelling light from the water body (dark harbour green-teal)
  vec3 Es = ltSunAt(vW);
  float sh = ltShadow(vW, vec3(0.0, 1.0, 0.0));
  vec3 body = uWBody * (ltAmbient(vec3(0.0, 1.0, 0.0)) * ao + Es * (0.12 * sh * max(Ls.y, 0.0) + 0.05 * sh));

  vec3 col = body * (1.0 - F) + refl * F * mix(1.0, ao, 0.6);

  // ---- sun glitter: Beckmann lobe over the unresolved slopes, Fresnel, Smith masking
  {
    float s2 = clamp(varU, 6e-4, 0.05);
    vec3 H = normalize(Ls + V);
    float ch = clamp(dot(N, H), 1e-3, 1.0);
    float ch2 = ch * ch;
    float tan2 = (1.0 - ch2) / ch2;
    float m2 = 2.0 * s2;
    float D = exp(-tan2 / m2) / (3.14159265 * m2 * ch2 * ch2);
    float vh = clamp(dot(V, H), 0.0, 1.0);
    float Fh = 0.02 + 0.98 * pow(1.0 - vh, 5.0);
    float nl = dot(N, Ls);
    float G = 1.0 / (1.0 + wtLambda(nv, s2) + wtLambda(max(nl, 0.0), s2));
    float spec = D * Fh * G / (4.0 * nv) * step(0.0, nl) * step(0.0, Ls.y + 0.01);
    float spk = cmNoise(p / max(0.14, fp * 1.6) + vec2(t * 0.9, -t * 0.65));
    spec *= 0.38 + 2.3 * spk * spk * spk;
    vec3 disc = ltSunDiscAt(Ls, 1.0);
    vec3 hueD = disc / max(disc.r, 1e-4);
    vec3 hueE = Es / max(Es.r, 1e-4);
    vec3 hue = clamp(mix(hueE, hueD, 0.7), vec3(0.0), vec3(1.0));
    float e = dot(Es, vec3(0.6, 0.3, 0.1)) * spec * sh * uWGlint * ao;
    float cap = max(uWGlintCap, 0.1);
    float r = cap * (1.0 - exp(-e / cap));
    col += hue * r;
  }

  // ---- foam (diffuse, lit by the sky and the low sun)
  vec3 foamC = vec3(0.62, 0.65, 0.66) * (ltAmbient(vec3(0.0, 1.0, 0.0)) + Es * (0.25 * sh));
  col = mix(col, foamC, foam * 0.75);

  col = ltAerial(col, vW);
  gl_FragColor = vec4(ltFinish(cmSafe(col)), 1.0);
`}const Re=`
uniform float uBtBob;
attribute vec3 aPar;
attribute vec3 aCol;
varying vec3 vW;
varying vec3 vN;
varying vec3 vL;
varying vec3 vCol;
varying vec3 vPar;
void main() {
  vec4 lp = vec4(position, 1.0);
  vec3 ln = normal;
  vL = position;
#ifdef USE_INSTANCING
  lp = instanceMatrix * lp;
  ln = mat3(instanceMatrix) * ln;
  vec3 ctr = instanceMatrix[3].xyz;
  float ph = dot(ctr.xz, vec2(0.37, 0.61));
  float rx = sin(uTime * 1.13 + ph * 1.7) * 0.06 * uBtBob;
  float rz = sin(uTime * 0.91 + ph) * 0.05 * uBtBob;
  vec3 rel = lp.xyz - ctr;
  mat3 mx = mat3(1.0, 0.0, 0.0, 0.0, cos(rx), sin(rx), 0.0, -sin(rx), cos(rx));
  mat3 mz = mat3(cos(rz), sin(rz), 0.0, -sin(rz), cos(rz), 0.0, 0.0, 0.0, 1.0);
  rel = mz * (mx * rel);
  ln = mz * (mx * ln);
  lp.xyz = ctr + rel + vec3(0.0, sin(uTime * 1.25 + ph) * 0.035 * uBtBob, 0.0);
#endif
  vec4 w = modelMatrix * lp;
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * ln);
  vCol = aCol;
  vPar = aPar;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,Te=`
varying vec3 vW;
varying vec3 vN;
varying vec3 vL;
varying vec3 vCol;
varying vec3 vPar;
void main() {
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 alb = vCol;
  float rough = vPar.x;
  float spec = vPar.y;
  float kind = vPar.z;
  float ao = 1.0;
  if (kind < 0.5) {
    float st = abs(fract(vL.y * 8.5 + 0.25) - 0.5) * 2.0;
    alb *= mix(0.78, 1.0, smoothstep(0.0, 0.16, st));
    alb *= 0.85 + 0.3 * cmNoise(vL.xy * vec2(3.0, 20.0));
  } else if (kind < 1.5) {
    float gr = cmNoise(vec2(vL.x * 2.5, (vL.y + vL.z) * 40.0));
    alb *= 0.75 + 0.5 * gr;
    float rib = abs(fract(vL.x * 3.1) - 0.5) * 2.0;
    alb *= mix(0.8, 1.0, smoothstep(0.0, 0.2, rib));
    ao = mix(0.55, 1.0, smoothstep(-0.2, 0.35, vL.y));
  } else if (kind > 3.5 && kind < 4.5) {
    alb *= 0.85 + 0.3 * cmNoise(vL.xy * 9.0);
  }
  float wet = 1.0 - smoothstep(0.0, 0.22, vW.y);
  float sub = 1.0 - smoothstep(-0.02, 0.05, vW.y);
  alb *= mix(1.0, 0.55, wet);
  alb = mix(alb, alb * vec3(0.7, 0.95, 0.8), sub * 0.6);
  rough = mix(rough, 0.18, wet * 0.8);
  spec = mix(spec, 0.9, wet * 0.7);
  vec3 c = ltSurface(alb, N, vW, ao, rough, spec, kind > 1.5 && kind < 2.5 ? 0.12 : 0.0);
  c = ltAerial(c, vW);
  gl_FragColor = vec4(ltFinish(cmSafe(c)), 1.0);
`,la=`
varying vec3 vW;
varying vec3 vN;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,ia=`
uniform float uWStrip;
varying vec3 vW;
varying vec3 vN;
void main() {
  float along = vW.z;
  float t = uTime;
  float wl = 0.05 * sin(t * 1.1 + along * 0.45) + 0.035 * sin(t * 1.9 - along * 0.9 + 1.3) + 0.04 * (cmNoise(vec2(along * 0.6, t * 0.5)) - 0.5);
  float hi = 0.34 + 0.14 * cmNoise(vec2(along * 0.07, 3.1)) + 0.05 * cmNoise(vec2(along * 0.9, 7.7));
  float y = vW.y;
  float wet = 1.0 - smoothstep(hi - 0.14, hi + 0.08, y);
  float film = 1.0 - smoothstep(wl, wl + 0.14, y);
  float algae = (1.0 - smoothstep(0.0, 0.24, y - wl * 0.5)) * (0.55 + 0.45 * cmNoise(vec2(along * 1.7, y * 9.0)));
  vec3 alb = mix(vec3(0.05, 0.053, 0.05), vec3(0.024, 0.044, 0.028), algae);
  alb *= 0.8 + 0.4 * cmNoise(vec2(along * 5.0, y * 14.0));
  float fl = exp(-abs(y - wl - 0.01) / 0.022) * (0.35 + 0.65 * cmNoise(vec2(along * 2.3 - t * 0.4, t * 0.7)));
  vec3 N = normalize(vN);
  vec3 c = ltSurface(alb, N, vW, 0.75, mix(0.55, 0.16, film), mix(0.3, 0.95, film), 0.0);
  vec3 cf = ltSurface(vec3(0.6, 0.62, 0.62), vec3(0.0, 1.0, 0.0), vW, 0.85, 0.8, 0.1, 0.0);
  c = mix(c, cf, clamp(fl, 0.0, 1.0) * 0.8);
  float a = clamp(max(wet * 0.8, fl * 0.85), 0.0, 1.0) * uWStrip * step(-0.08, y - wl);
  c = ltAerial(c, vW);
  gl_FragColor = vec4(ltFinish(cmSafe(c)), a);
`;function ca(n,e,x,O){const _=[0,0,0],f=[],o0=1.5;for(let A=0;A<x;A++){const C=o0*Math.pow(e/o0,A/(x-1));for(let i0=0;i0<O;i0++){const j0=i0/O*re;_.push(Math.cos(j0)*C,0,Math.sin(j0)*C)}}for(let A=0;A<O;A++)f.push(0,1+(A+1)%O,1+A);for(let A=0;A<x-1;A++)for(let C=0;C<O;C++){const i0=1+A*O+C,j0=1+A*O+(C+1)%O,M0=i0+O,n0=j0+O;f.push(i0,j0,M0,j0,n0,M0)}const H=new n.BufferGeometry;H.setAttribute("position",new n.Float32BufferAttribute(_,3));const J=new Float32Array(_.length);for(let A=1;A<J.length;A+=3)J[A]=1;return H.setAttribute("normal",new n.BufferAttribute(J,3)),H.setIndex(f),H.computeBoundingSphere(),H}async function ua(n){const{THREE:e,layout:x,shared:O}=n;O.uniforms;const _=new e.Group;_.name="impression-water";const f=ea(e),o0=aa(e,f),H=sa(e,f,o0),J=(p,w,L)=>new e.Vector3(p,w,L),A=()=>new e.Matrix4,C=(p,w,L,F=0,R=1,U=1,I0=1,G0=0,R0=0)=>new e.Matrix4().compose(J(p,w,L),new e.Quaternion().setFromEuler(new e.Euler(R0,F,G0,"YXZ")),J(R,U,I0));await n.yieldFrame();const i0=n.random(7301),j0=[],M0=Math.atan2(x.WIND[1],x.WIND[0]);for(let p=0;p<12;p++){const w=10*Math.pow(.74,p),L=re/w,F=p<4,R=F?Math.PI/2+.12+(i0()-.5)*.7:M0+(i0()-.5)*1.8,U=F?42e-5:62e-5*(p>9?.8:1);j0.push({dx:Math.cos(R),dz:Math.sin(R),k:L,s:Math.sqrt(2*U)*qt.waveSlope,ph:i0()*re,short:F?0:1})}const n0=new e.DataTexture(new Uint8Array([0,0,0,0]),1,1);n0.needsUpdate=!0;const T=Array.from({length:We},()=>new e.Vector4(0,0,-1e4,0)),_0=Array.from({length:Ne},()=>new e.Vector4(0,0,1,0)),D0=Array.from({length:Ne},()=>new e.Vector4(1,.5,0,0)),k0={uWRefl:{value:n0},uWReflMat:{value:new e.Matrix4},uWReflOn:{value:0},uWReflK:{value:new e.Vector2(1,1)},uWReflWarp:{value:qt.reflWarp},uWRip:{value:T},uWBoatA:{value:_0},uWBoatB:{value:D0},uWWave:{value:1},uWGlint:{value:qt.glint},uWGlintCap:{value:qt.glintCap},uWBody:{value:new e.Vector3(...qt.body)}},tt=te(e,n,{uniforms:k0,vertexShader:na,fragmentShader:ra(j0,x)+Yt+"}"});tt.name="impression-water";const S0=new e.Mesh(ca(e,x.HORIZON_R+60,80,200),tt);S0.position.set(x.VIEW_POS[0],x.WATER_Y,x.VIEW_POS[2]-4),S0.name="impression-water-surface",S0.renderOrder=1,S0.userData.noReflect=!0,_.add(S0),await n.yieldFrame();const r0=te(e,n,{uniforms:{uBtBob:{value:0}},vertexShader:Re,fragmentShader:Te+Yt+"}",side:e.DoubleSide});r0.name="impression-boat";const t0=te(e,n,{uniforms:{uBtBob:{value:1}},vertexShader:Re,fragmentShader:Te+Yt+"}",side:e.DoubleSide});t0.name="impression-float";const N={len:4.6,beam:.8,fb:.36,sheer:.16,th:.028,su:28,sv:9},p0=oa(e,N),N0=p=>p0.prof(Jt((p+N.len/2)/N.len)).hw,l=p=>p0.prof(Jt((p+N.len/2)/N.len)).top;function v0(p,w,L,F){o0(p,w,L,F,q0.oar,Y0.wood,!1);const R=J(L[0]-w[0],L[1]-w[1],L[2]-w[2]),U=R.length();R.multiplyScalar(1/U);const I0=new e.Quaternion().setFromUnitVectors(J(0,1,0),R),G0=J(L[0]-R.x*.34,L[1]-R.y*.34,L[2]-R.z*.34);p.add(f.box,A().compose(G0,I0,J(.15,.68,.022)),q0.oar,Y0.woodWet),p.add(f.cyl6,A().compose(J(w[0]+R.x*.12,w[1]+R.y*.12,w[2]+R.z*.12),I0,J(F*1.25,.24,F*1.25)),q0.woodWet,Y0.wood)}function M(p,w,L=1){const F=n.random(w),R=new e.Group;R.name="impression-boat-"+p;const U=oe(e),I0=A(),G0=jt(p==="pair"&&F()<.5?q0.hullG:F()<.3?q0.hullB:q0.hull,F,.18);U.add(p0.outer,I0,G0,Y0.paint),U.add(p0.inner,I0,jt(q0.inner,F,.15),Y0.wood),U.add(p0.cap,I0,q0.rail,Y0.wood);for(const $0 of[-1,1])for(let o=0;o<12;o++){const h=-2.1999999999999997+o*.36,u=h+.36;o0(U,[h,l(h)-.05,$0*(N0(h)+.012)],[u,l(u)-.05,$0*(N0(u)+.012)],.02,q0.rail,Y0.wood,!1,f.cyl6)}o0(U,[N.len/2-.02,-.08,0],[N.len/2-.01,l(N.len/2)+.06,0],.03,q0.rail,Y0.wood,!1,f.box),U.add(f.box,C(-.1,-.075,0,0,3.2,.03,.7),jt(q0.wood,F),Y0.wood);for(const $0 of[-.55,.3,1.25]){const o=N0($0)*2-.1,h=l($0)-.15;U.add(f.box,C($0,h,0,0,.24,.035,o),jt(q0.wood,F,.2),Y0.wood);for(const u of[-1,1])U.add(f.box,C($0,h+.05,u*(o/2-.03),0,.2,.08,.035),q0.rail,Y0.wood)}U.add(f.box,C(-1.78,l(-1.78)-.16,0,0,.62,.035,N0(-1.78)*2-.1),jt(q0.wood,F),Y0.wood),U.add(f.box,C(1.95,l(1.95)-.06,0,0,.42,.03,N0(1.95)*1.6),jt(q0.wood,F),Y0.wood);const R0={group:R,kind:p,scale:L,oars:[],upper:null,len:N.len*L,beam:N.beam*L};if(p==="scull"){const o=l(-2.27)+.01;U.add(f.box,C(-2.27+.03,o-.02,0,0,.08,.06,.22),q0.iron,Y0.iron);const h=oe(e),u=-1.04,m=-.06,b=.8;H.standing(U,h,C(u,m,0,Math.PI),A(),[[.43,.27,-.07],[.47,.25,.07]],jt(q0.coat,F,.2));const g=new e.Mesh(h.build(),r0);g.position.set(u,b,0),g.rotation.y=Math.PI,g.name="impression-sculler",g.userData.ltCaster=!0,R.add(g),R0.upper=g,H.seated(U,C(.42,0,0,Math.PI),l(.3)-.13,.22,[[.3,.25,-.12],[.32,.27,.12]],jt(q0.coatB,F,.2));const d=new e.Group;d.position.set(-2.27,o,0);const y=oe(e);v0(y,[.79,.55,0],[-2.13,-1.49,0],.03);const v=new e.Mesh(y.build(),r0);v.userData.ltCaster=!0,v.name="impression-scull-oar",d.add(v),R.add(d),R0.oars.push(d),R0.figX=u}else{p==="pair"&&(H.seated(U,C(.3,0,0,Math.PI),l(.3)-.13,.18,[[.32,.27,-.2],[.32,.27,.2]],jt(q0.coat,F,.2)),H.seated(U,C(-1.62,0,0),l(-1.7)-.14,.05,null,jt(q0.coatB,F,.25)));for(const $0 of[-1,1]){const h=l(-.05)+.02,u=$0*N0(-.05);U.add(f.cyl6,C(-.05,h+.04,u,0,.022,.1,.022),q0.iron,Y0.iron);const m=new e.Group;m.position.set(-.05,h+.06,u);const b=oe(e);v0(b,[.1,.1,-$0*.62],[-.12,-.42,$0*2.35],.028);const g=new e.Mesh(b.build(),r0);g.userData.ltCaster=!0,m.add(g),R.add(m),R0.oars.push(m)}R0.figX=.3}const ot=new e.Mesh(U.build(),r0);return ot.name="impression-boat-body",ot.userData.ltCaster=!0,R.add(ot),R0.body=ot,R.scale.setScalar(L),R0}const D=[];for(const[p,w,L,F,R]of[["scull",81,1,x.ICON_HOME.slice(),0],["pair",82,1,[-12.2,-21.4],.32],["pair",83,.9,[-28,-50],-.55],["scull",84,.95,[27,-96],2.7]]){const U=Object.assign(M(p,w,L),{home:F,yaw0:R});D.push(U),_.add(U.group),await n.yieldFrame()}const V=Object.assign(M("empty",85),{home:x.MOOR.slice(),yaw0:Math.PI/2});_.add(V.group),await n.yieldFrame();{const p=oe(e),w=new e.LatheGeometry([[.001,-.5],[.3,-.5],[.4,-.36],[.42,.12]].map(([ot,$0])=>new e.Vector2(ot,$0)),16),L=new e.LatheGeometry([[.42,.12],[.42,.52],[.36,.62],[.1,.67],[.001,.67]].map(([ot,$0])=>new e.Vector2(ot,$0)),16),F=new e.TorusGeometry(.09,.022,6,14);p.add(w,A(),q0.buoyK,Y0.iron),p.add(L,A(),q0.buoyR,Y0.iron),p.add(F,C(0,.76,0),q0.iron,Y0.iron),w.dispose(),L.dispose(),F.dispose();const R=[[-18,-42],[31,-60],[-33,-12],[40,-112],[-4,-140]],U=new e.InstancedMesh(p.build(),t0,R.length);R.forEach(([ot,$0],o)=>U.setMatrixAt(o,C(ot,0,$0,o*1.3))),U.instanceMatrix.needsUpdate=!0,U.computeBoundingSphere(),U.name="impression-buoys",_.add(U);const I0=oe(e);I0.add(f.box,C(0,0,0,0,1.8,.07,.22),q0.woodWet,Y0.woodWet);const G0=[[-44.6,-3,.2],[-43.4,12.5,1.4],[-41.8,-64,.7],[-38.5,41,2.2],[-45.1,20,1.62],[-30,44,.4]],R0=new e.InstancedMesh(I0.build(),t0,G0.length);G0.forEach(([ot,$0,o],h)=>R0.setMatrixAt(h,C(ot,.01,$0,o,1-.25*(h%3)/2,1,1))),R0.instanceMatrix.needsUpdate=!0,R0.computeBoundingSphere(),R0.name="impression-timber",_.add(R0)}const l0=(()=>{const p=oe(e),w=x.LANDING.x1-.05,L=x.LANDING.top+.03,F=[[[x.MOOR[0],.47,x.MOOR[1]-2.25],[w,L,x.MOOR[1]-3]],[[x.MOOR[0],.5,x.MOOR[1]+2.2],[w,L,x.MOOR[1]+3]]];for(const[U,I0]of F){const G0=J((U[0]+I0[0])/2,Math.min(U[1],I0[1])-.32,(U[2]+I0[2])/2),R0=new e.TubeGeometry(new e.QuadraticBezierCurve3(J(...U),G0,J(...I0)),20,.017,5,!1);p.add(R0,A(),q0.rope,Y0.rope),R0.dispose(),p.add(f.cyl6,C(I0[0],I0[1]-.02,I0[2],0,.035,.07,.035),q0.iron,Y0.iron)}const R=new e.Mesh(p.build(),r0);return R.name="impression-mooring-lines",R})();_.add(l0);const q=te(e,n,{uniforms:{uWStrip:{value:1}},vertexShader:la,fragmentShader:ia+Yt+"}",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});q.name="impression-wet-band";const P=(()=>{const p=x.QUAY_X+.015,w=-.3,L=.95,F=x.QUAY_Z0,R=x.QUAY_Z1,U=40,I0=[],G0=[],R0=[];for(let o=0;o<=U;o++){const h=ae(F,R,o/U);if(I0.push(p,w,h,p,L,h),G0.push(1,0,0,1,0,0),o<U){const u=o*2;R0.push(u,u+2,u+1,u+1,u+2,u+3)}}const ot=new e.BufferGeometry;ot.setAttribute("position",new e.Float32BufferAttribute(I0,3)),ot.setAttribute("normal",new e.Float32BufferAttribute(G0,3)),ot.setIndex(R0),ot.computeBoundingSphere();const $0=new e.Mesh(ot,q);return $0.name="impression-quay-wet-band",$0.renderOrder=2,$0.userData.noReflect=!0,$0})();_.add(P),f.dispose(),H.dispose(),p0.dispose(),await n.yieldFrame();const k={rt:null,cam:new e.PerspectiveCamera,frame:0,last:-1,busy:!1,fail:0,idle:0,list:null,listAge:1e9,enabled:!0};k.cam.name="impression-water-mirror";const Z=J(),a0=J(),b0=J(),x0=J(),g0=A(),K=new e.Plane,P0=J(0,1,0),Y=new e.Vector4,t=new e.Vector4,a=new e.Vector2,E0=new e.Color,F0=A(),Z0=A();function c0(){const p=[];return n.root.traverse(w=>{w!==S0&&w.userData&&w.userData.noReflect&&p.push(w)}),p}function h0(p,w){if(k.busy||!k.enabled||!p||!w||!w.isPerspectiveCamera||w===k.cam||k.last===k.frame)return;if(k.last=k.frame,a0.setFromMatrixPosition(w.matrixWorld),Z.setFromMatrixPosition(S0.matrixWorld),a0.y-Z.y<.05){k0.uWReflOn.value=0;return}if(!(!F0.equals(w.matrixWorld)||!Z0.equals(w.projectionMatrix))&&k0.uWReflOn.value>.5&&++k.idle<qt.reflIdleEvery)return;k.idle=0,F0.copy(w.matrixWorld),Z0.copy(w.projectionMatrix),p.getDrawingBufferSize(a);let F=Math.max(64,Math.round(a.x*qt.reflRes)),R=Math.max(64,Math.round(a.y*qt.reflRes));F>qt.reflMaxW&&(R=Math.max(64,Math.round(R*qt.reflMaxW/F)),F=qt.reflMaxW),k.rt?(k.rt.width!==F||k.rt.height!==R)&&k.rt.setSize(F,R):(k.rt=new e.WebGLRenderTarget(F,R,{type:e.HalfFloatType,format:e.RGBAFormat,minFilter:e.LinearFilter,magFilter:e.LinearFilter,generateMipmaps:!1,depthBuffer:!0}),k.rt.texture.name="impression-water-reflection");const U=k.cam;U.position.set(a0.x,2*Z.y-a0.y,a0.z),g0.extractRotation(w.matrixWorld),b0.set(0,0,-1).applyMatrix4(g0).add(a0),x0.set(b0.x,2*Z.y-b0.y,b0.z),U.up.set(0,1,0).applyMatrix4(g0),U.up.y=-U.up.y,U.lookAt(x0),U.near=w.near,U.far=w.far,U.updateMatrixWorld(!0),U.projectionMatrix.copy(w.projectionMatrix),U.layers.mask=w.layers.mask,k0.uWReflMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(U.projectionMatrix).multiply(U.matrixWorldInverse);const I0=.5/Math.max(.05,Math.tan(e.MathUtils.degToRad(w.fov||50)*.5)/Math.max(.05,w.zoom||1));k0.uWReflK.value.set(I0/Math.max(.2,w.aspect||1),I0),K.setFromNormalAndCoplanarPoint(P0,Z).applyMatrix4(U.matrixWorldInverse),Y.set(K.normal.x,K.normal.y,K.normal.z,K.constant);const G0=U.projectionMatrix.elements;t.set((Math.sign(Y.x)+G0[8])/G0[0],(Math.sign(Y.y)+G0[9])/G0[5],-1,(1+G0[10])/G0[14]),Y.multiplyScalar(2/Y.dot(t)),G0[2]=Y.x,G0[6]=Y.y,G0[10]=Y.z+1-.003,G0[14]=Y.w,U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),(!k.list||k.listAge++>240)&&(k.list=c0(),k.listAge=0);const R0=[],ot=d=>{d&&d.visible&&(d.visible=!1,R0.push(d))};ot(S0);for(const d of k.list)ot(d);n.light&&n.light.group&&ot(n.light.group);const $0=p.getRenderTarget(),o=p.getActiveCubeFace(),h=p.getActiveMipmapLevel(),u=p.xr?p.xr.enabled:!1,m=p.shadowMap?p.shadowMap.autoUpdate:!1,b=p.autoClear;p.getClearColor(E0);const g=p.getClearAlpha();k.busy=!0;try{p.xr&&(p.xr.enabled=!1),p.shadowMap&&(p.shadowMap.autoUpdate=!1),p.setRenderTarget(k.rt),p.setClearColor(0,0),p.autoClear=!1,p.state.buffers.depth.setMask(!0),p.clear(!0,!0,!0),p.render(n.root,U),k0.uWRefl.value=k.rt.texture,k0.uWReflOn.value=1}finally{k.busy=!1;for(const d of R0)d.visible=!0;p.setClearColor(E0,g),p.autoClear=b,p.xr&&(p.xr.enabled=u),p.shadowMap&&(p.shadowMap.autoUpdate=m),p.setRenderTarget($0,o,h),w.viewport!==void 0&&p.state.viewport(w.viewport)}}S0.onBeforeRender=(p,w,L)=>{try{h0(p,L)}catch(F){k.busy=!1,k0.uWReflOn.value=0,++k.fail>2&&(k.enabled=!1,console.warn("[impression-water] reflection disabled:",F&&F.message))}};let d0=0,H0=1,U0=!1,et=!1,J0=0;const L0=(p,w,L)=>{Number.isFinite(p)&&Number.isFinite(w)&&Number.isFinite(L)&&(T[J0].set(p,w,d0,L),J0=(J0+1)%We)};let B=918273;const V0=()=>(B=Math.imul(B,1664525)+1013904223>>>0)/4294967296,A0={scull:0,scullIdle:0,far:0,pair1:0,pair2:0,amb:0,ambNext:3,ride:0},B0=(p,w)=>(d0<A0[p]&&(A0[p]=d0),d0-A0[p]>=w?(A0[p]=d0,!0):!1),nt=30,Nt=new e.CatmullRomCurve3([[0,0],[8,-2.5],[16,-4.5],[21,-8],[15,-12],[5,-9.5],[-4,-4.5],[-6.5,-1]].map(([p,w])=>J(x.ICON_HOME[0]+p,0,x.ICON_HOME[1]+w)),!0,"centripetal");{const p=Nt.getTangentAt(0);D[0].yaw0=Math.atan2(-p.z,p.x)}const vt=J(),St=J(),Bt=()=>{const p=d0-O.events.scull;let w,L,F,R;if(p>=0&&p<nt){const G0=le(0,1,p/nt);Nt.getPointAt(G0,vt),Nt.getTangentAt(G0,St),w=vt.x,L=vt.z,F=Math.atan2(-St.z,St.x),R=Math.sin(Math.PI*Jt(p/nt))}else w=x.ICON_HOME[0]+Math.sin(d0*.07)*.3,L=x.ICON_HOME[1]+Math.sin(d0*.05+1)*.2,F=D[0].yaw0+Math.sin(d0*.06)*.03,R=.08;const U=1-le(.12,1,H0),I0=9*U*U;return w-=Math.cos(F)*I0,L+=Math.sin(F)*I0,R=Math.min(1,R+.7*U),{x:w,z:L,yaw:F,speed:R}},Ct=(p,w,L,F,R,U)=>{_0[p].set(L,F,Math.cos(R),-Math.sin(R)),D0[p].set(w.len*.5,w.beam*1,Jt(U),w.group.visible?1:0)};function z0(){const p=Bt();return D.forEach((w,L)=>{const F=w.group;let R,U,I0,G0;L===0?{x:R,z:U,yaw:I0,speed:G0}=p:(R=w.home[0]+Math.sin(d0*.03+L)*1.2,U=w.home[1]+Math.cos(d0*.025+L*2)*.8,I0=w.yaw0+Math.sin(d0*.02+L)*.1,G0=w.kind==="scull"?.15:.05),F.position.set(R,Math.sin(d0*1.2+L*1.7)*.03,U),F.rotation.set(Math.sin(d0*.8+L)*.025,I0,Math.sin(d0*1.05+L*2.3)*.02,"YXZ");const R0=d0*(w.kind==="scull"?1.5+G0*1.3:1.05)+L*1.9;w.oars.forEach((ot,$0)=>{if(w.kind==="scull")ot.rotation.set(.25*Math.cos(R0),(.1+.12*G0)*Math.sin(R0),0);else{const o=$0?1:-1;ot.rotation.set(0,-o*(.12+.3*G0)*Math.sin(R0),o*(.06+.06*Math.cos(R0)))}}),w.upper&&w.upper.rotation.set(0,Math.PI+.16*Math.sin(R0),.05*Math.cos(R0)-.04),w.pose={x:R,z:U,yaw:I0,speed:G0,ph:R0},Ct(L,w,R,U,I0,G0)}),p}const z={x:x.MOOR[0],z:x.MOOR[1],yaw:Math.PI/2,v:0,w:0,stroke:0,t:0,riding:!1},xt=(p,w,L,F,R,U)=>p>=L&&p<=F&&w>=R&&w<=U,Dt=[[23.41,-220.72,2.731,.779,1],[-23.32,-174.52,-.403,.905,0],[15.35,-152.11,3.328,.987,1],[17.58,-188.9,3.274,1.207,1],[5.04,-216.68,.103,.875,1],[19.21,-175.23,.45,.849,0],[-10.27,-192.51,.264,1.197,1],[-9.46,-136.71,.433,1.03,1],[-23.22,-215.44,.128,1.222,1],[-10.21,-239.7,2.945,1.202,1],[.18,-124.32,.369,1.112,1],[-21.53,-231.63,.115,.807,0],[19,-122.44,3.257,1.226,0],[-2.43,-155.18,.12,.885,1],[5.91,-201.19,2.766,1.057,0],[3.34,-141.01,-.06,.774,1],[-29.37,-201.64,3.445,1.043,0],[-1.69,-106.66,2.889,1.142,1]],Ft=[...x.SHIPS_Z.map((p,w)=>({x:x.SHIP_X,z:p,hx:5*(w===2?.94:1),hz:21.5*(w===2?.94:1)})),{x:-41.2,z:-172,hx:4.9,hz:19.8},{x:-41.5,z:-218,hx:5.1,hz:20.6},{x:98,z:-144.6,hx:29.6,hz:5.6,yaw:.04},{x:184,z:-144.2,hx:26.8,hz:5.2,yaw:-.03},{x:-22,z:-150,hx:12.6,hz:2.8,yaw:.9},...Dt.map(([p,w,L,F,R])=>R?{x:p,z:w,yaw:L,cx:1.75*F,hx:9.25*F+.6,hz:2.3*F+.6}:{x:p,z:w,yaw:L,cx:0,hx:9*F+.6,hz:2.8*F+.6})],Lt=(p,w,L)=>{const F=p-L.x,R=w-L.z;if(!L.yaw)return Math.abs(F)<L.hx&&Math.abs(R)<L.hz;const U=Math.cos(L.yaw),I0=Math.sin(L.yaw);return Math.abs(F*U-R*I0-(L.cx||0))<L.hx&&Math.abs(F*I0+R*U)<L.hz},lt=(p,w)=>{if(p<x.QUAY_X+2.2||p>230||w<-235||w>80)return!1;const L=x.LANDING,F=x.JETTY;if(xt(p,w,L.x0-1.6,L.x1+1.3,L.z0-1.6,L.z1+1.6)||xt(p,w,F.x0,F.x1+1,F.z0-1.6,F.z1+1.6)||xt(p,w,44,330,-232,-146))return!1;for(const R of Ft)if(Lt(p,w,R))return!1;for(const R of D){const U=R.group.position;if(Math.hypot(p-U.x,w-U.z)<3.2*R.scale)return!1}return!0};function pt(){const p=V.group;p.position.set(z.x,Math.sin(d0*1.3+2)*.03,z.z),p.rotation.set(Math.sin(d0*.9)*.025,z.yaw,Math.sin(d0*1.1+1)*.02,"YXZ");const w=z.riding?Math.sin(z.stroke):0;V.oars.forEach((L,F)=>{const R=F?1:-1;L.rotation.set(0,(z.riding?.12+.42*w:1.05)*-R,z.riding?.12*Math.cos(z.stroke)*R:.28*R)}),l0.visible=!z.riding,Ct(4,V,z.x,z.z,z.yaw,Math.min(1,Math.abs(z.v)/2.3))}const gt=()=>{z.riding=!1,z.x=x.MOOR[0],z.z=x.MOOR[1],z.yaw=Math.PI/2,z.v=0,z.w=0,z.t=0,pt()},Mt=p=>{const w=p&&p.player&&p.player.position,L=w&&w.length>=3?[Number(w[0]),Number(w[1]),Number(w[2])]:null;return L&&L.every(Number.isFinite)?L:null},Xt=(p,w,L)=>p?[ae(p[0],w[0],L),ae(p[1],w[1],L),ae(p[2],w[2],L)]:w,Gt=(p,w)=>Math.atan2(-p,-w),W=[{id:"impression-rowboat",label:"划着小船出港",radius:2.3,position:[x.MOOR[0]-2.6,x.LANDING.top+.6,x.MOOR[1]],use(p){const w=Mt(p);return z.x=x.MOOR[0],z.z=x.MOOR[1],z.yaw=Math.PI/2,z.v=0,z.w=0,z.t=0,z.riding=!0,{hint:"划船 · W/S 向前划 / 倒桨 · A/D 转向 · Shift 用力划 · F 靠岸",update(L,F){const R=ie(L);z.t+=R;const U=le(0,.8,z.t),I0=Math.max(-1,Math.min(1,Tt(Number(F&&F.forward)))),G0=Math.max(-1,Math.min(1,Tt(Number(F&&F.strafe)))),R0=F&&F.run?1.65:1;U>=1&&(z.v+=(I0*2.3*R0-z.v)*(1-Math.exp(-R*(Math.abs(I0)>.1?.9:.35))),z.w+=(-G0*.6-z.w)*(1-Math.exp(-R*1.8))),z.yaw+=z.w*R*(.35+Math.min(1,Math.abs(z.v)/1.4));const ot=z.x+Math.cos(z.yaw)*z.v*R,$0=z.z-Math.sin(z.yaw)*z.v*R;lt(ot,$0)?(z.x=ot,z.z=$0):z.v*=-.25;const o=z.stroke;if(z.stroke+=(Math.abs(I0)>.1?3.2*R0:0)*R+Math.abs(z.v)*R*.4,Number.isFinite(z.x+z.z+z.yaw+z.v+z.stroke)||(z.x=x.MOOR[0],z.z=x.MOOR[1],z.yaw=Math.PI/2,z.v=0,z.w=0,z.stroke=0),Math.floor(o/re)!==Math.floor(z.stroke/re)&&Math.abs(I0)>.1){const b=Math.cos(z.yaw),g=-Math.sin(z.yaw);for(const d of[-1,1])L0(z.x-b*.2-g*d*2.3,z.z-g*.2+b*d*2.3,.45+.2*R0)}pt();const h=Math.cos(z.yaw),u=-Math.sin(z.yaw),m=[z.x-h*.35,1.22+Math.sin(d0*1.3+2)*.03+Math.sin(z.stroke*2)*.012,z.z-u*.35];return{eye:Xt(w,m,U),yaw:Gt(h,u)}},exit(){return gt(),{feet:[4.4,30]}}}}}],s0=[{id:"impression-scull",label:"随小舟摇过日光",position:[x.ICON_HOME[0],3.2,x.ICON_HOME[1]],focus:()=>{const p=Bt();return[Tt(p.x,x.ICON_HOME[0]),1,Tt(p.z,x.ICON_HOME[1])]},run(){return d0-O.events.scull>nt&&(O.events.scull=d0),"船尾的人站起来摇橹，小船缓缓滑进太阳的倒影，橙色的碎光在船头散开，又在身后的波纹里合拢。"}}],w0="晨雾里的海水还很凉——你被轻轻送回了码头上。",j=x.WATER_HAZARDS.map(p=>({...p,min:p.min.slice(),max:p.max.slice(),kind:"water",message:w0})),u0=["水面的光按真实规律走：低日照在细浪的每个小斜面上，聚成一道碎开的橙色光带；桅杆和船身的倒影被波纹拉成竖向的长条，越远越融进雾里"];function C0(){const p=D[0].pose;if(p){const L=Math.cos(p.yaw),F=-Math.sin(p.yaw);p.speed>.2&&B0("scull",.42)&&L0(p.x+L*2,p.z+F*2,.25+.85*p.speed),B0("scullIdle",1.7)&&L0(p.x-L*4.1+Math.sin(p.ph)*.5*-F,p.z-F*4.1+Math.sin(p.ph)*.5*L,.22+.2*p.speed)}const w=D[3].pose;w&&B0("far",1.9)&&L0(w.x-Math.cos(w.yaw)*3.9,w.z+Math.sin(w.yaw)*3.9,.22);for(const[L,F]of[["pair1",1],["pair2",2]]){const R=D[F].pose;if(R&&B0(L,3.4+F*.5)){const U=Math.cos(R.yaw),I0=-Math.sin(R.yaw),G0=D[F].scale;for(const R0 of[-1,1])L0(R.x-U*.3*G0-I0*R0*2.4*G0,R.z-I0*.3*G0+U*R0*2.4*G0,.2)}}if(z.riding&&Math.abs(z.v)>.2&&B0("ride",.4)&&L0(z.x+Math.cos(z.yaw)*2.1,z.z-Math.sin(z.yaw)*2.1,Math.min(1,Math.abs(z.v)/2.3)*.95),B0("amb",A0.ambNext)){A0.ambNext=2.5+V0()*4;const L=U0&&V0()<.5,F=L?-10+V0()*30:-30+V0()*70,R=L?8+V0()*36:-70+V0()*76;x.isWater(F,R)&&L0(F,R,.25+V0()*.2)}}function Q0(p,w){if(et)return;const L=d0;d0=Tt(O.state.clock,Tt(Number(p),d0)),k.frame++,z0(),z.riding||pt(),d0>L&&C0()}function ct(p){H0=Jt(Number.isFinite(p)?p:1),k0.uWWave.value=ae(.7,1,le(0,.9,H0)),z0()}function It(p){p=!!p,p!==U0&&(U0=p,gt(),T.forEach(w=>w.set(0,0,-1e4,0)),z0())}function bt(){}function kt(){if(et)return;et=!0,S0.onBeforeRender=()=>{};const p=[n0];k.rt&&p.push(k.rt),k0.uWRefl.value=n0,Pe(_,p),k.rt=null,k.list=null}return gt(),z0(),{group:_,actions:s0,interactables:W,blockers:[],hazards:j,details:u0,update:Q0,setEntrance:ct,setExploring:It,prepareExplore:bt,dispose:kt}}const fa={"impression-scull":{duration:10.5,positions:[[-4.5,2.6,6.5],[7.5,2.2,3]],targets:[[1.5,1.2,-9],[4.5,1.4,-11]],fov:38,roll:-.018},"impression-breeze":{duration:11,positions:[[3.5,7.6,16],[12.5,10.4,8.6]],targets:[[22,9,-150],[34,11,-190]],fov:42,roll:.014},"impression-gulls":{duration:11,positions:[[-15.5,4.6,-6],[-6,7.2,-16]],targets:[[-36,22,-44],[10,17,-110]],fov:52,roll:.02}},pa=["勒阿弗尔港的清晨：蓝灰色的雾把桅杆、起重机和烟囱一层层吞进去，越远越淡，只剩下轮廓","一轮小小的橙红色太阳刚从雾里升起，水面上它的倒影碎成一道道橙色的横向笔触","整片水面都是用笔触画出来的：青绿、浅蓝和天光的短横笔一笔一笔排开，桅杆和小船的倒影也被笔触打碎","天空是一层层抹上去的鲑鱼粉、杏色和淡紫灰，近水的地方化成一条蓝色的雾带","近处三条小船的剪影，船尾站着摇橹的人；左边泊着三桅帆船，右边是汽船、起重机和远处的防波堤与灯塔","烟囱和汽船冒着青蓝色的烟，雾幔在港湾上缓缓漂移，帆桁上停着海鸥","漫游时可以走上大码头的石板路、木栈桥和浮码头：长椅、画架、雾钟、煤气灯，还能解开小船划出港去"],da=["impression-scull","impression-breeze","impression-gulls"];async function va(n,e){const x=e&&typeof e.yieldFrame=="function"?e.yieldFrame:null,O=async()=>{x&&await x()};n&&n.isTexture&&(n.userData.keep=!0);const _=new no;_.name="impression-sunrise";const f=ko(De),o0={THREE:De,layout:So,shared:f,glow:n,root:_,yieldFrame:O,random:l=>ro(l),light:null},H=await qo(o0);o0.light=H,_.add(H.group),await O();const J=await ta(o0);_.add(J.group),await O();const A=await ua(o0);_.add(A.group),await O();const C=[H,J,A],i0=new Map;for(const l of C)for(const v0 of l.actions||[])i0.set(v0.id,v0);const j0=da.map(l=>i0.get(l)).filter(Boolean).map(l=>{const v0=l.shot||fa[l.id];return v0?Object.assign(l,{shot:v0}):l}),M0=(l,v0)=>{let M=J.heightAt?J.heightAt(l,v0):Ie(l,v0);return Number.isFinite(M)||(M=ye),M},n0=M0(pe[0],pe[1])+ke,T={spawn:[pe[0],+n0.toFixed(2),pe[1]],eyeHeight:ke,heightAt:M0,spawnTarget:Qe.slice(),speed:Je,flyCeiling:to,bounds:Ee,edge:{...$e},blockers:C.flatMap(l=>l.blockers||[]),hazards:C.flatMap(l=>l.hazards||[]),interactables:C.flatMap(l=>l.interactables||[])};let _0=0,D0=!0,k0=!1,tt=1,S0=!1;function r0(l){l=Math.min(1,Math.max(0,Number.isFinite(l)?l:1)),tt=l,f.uniforms.uEntrance.value=l;for(const v0 of C)v0.setEntrance&&v0.setEntrance(l)}function t0(l,v0,M){if(S0)return;const D=D0?ie(v0):0;_0+=D,f.state.clock=_0,f.state.dt=D,f.state.camera=M||null,f.state.motion=D0,f.uniforms.uTime.value=_0;for(const V of C)V.update&&V.update(_0,D,M)}function N(l){if(l=!!l,l!==k0){k0=l,f.state.exploring=l,f.uniforms.uExplore.value=l?1:0;for(const v0 of C)v0.setExploring&&v0.setExploring(l);T.blockers=C.flatMap(v0=>v0.blockers||[]),T.hazards=C.flatMap(v0=>v0.hazards||[]),T.interactables=C.flatMap(v0=>v0.interactables||[])}}function p0(){for(const l of C)l.prepareExplore&&l.prepareExplore()}function N0(){if(!S0){S0=!0;for(const l of[...C].reverse())try{l.dispose&&l.dispose()}catch(v0){console.error(v0)}}}return r0(1),t0(0,0),{group:_,view:{position:[...Ue],target:[...qe],fov:Ye,exposure:.82,environment:0,bloom:[.12,.45,.9],background:"#7f97a6",orbitScale:6,...H.view||{}},details:C.flatMap(l=>l.details||[]).concat(pa).slice(0,8),actions:j0,explore:T,get entranceValue(){return tt},setEntrance:r0,setMotion(l){D0=!!l},setExploring:N,prepareExplore:p0,interact(l){const v0=j0[l];v0&&typeof v0.react=="function"&&v0.react()},update:t0,dispose:N0}}const xa={subtitle:"The minute the sun clears the mist.",location:"LE HAVRE · NOVEMBER 1872",caption:"雾还没散，太阳已经替你画下了第一笔。",poem:`不必看清每一根桅杆，
记住这一刻的光，就够了。`,action:"让太阳穿过晨雾",response:"愿你记住的，不是轮廓，而是那一瞬间的光。",transition:"划进，晨雾与橙色的日光。",features:["晨雾中的勒阿弗尔港与三桅帆船","水面碎成笔触的橙色日光倒影","摇橹小舟、汽笛与盘旋的海鸥"],chord:[50,57,64,69]};export{va as createScene,xa as story};
