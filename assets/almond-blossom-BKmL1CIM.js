import{g as rl,s as bt}from"./index-4nYvZeOU.js";import{G as b0,a9 as Nt,V as xo,n as gt,K as Yt,ak as Le,b as H,a as j,I as ut,al as Ze,m as Xo,M as Bt,$ as Sl,s as kl,a5 as vs,aj as ws,w as Fo,B as xt,F as ve,am as Co,S as k0,o as gs,Z as vo,W as bs,H as Al,aa as Ko,ah as Bl,az as Ms,t as Fl,x as Cl,at as Tl,ar as Yo,Y as wi,A as gi,a6 as zs,av as Wl,a2 as Ss,aA as Nl,aB as Hl,aC as ks,ab as ui,aD as As,y as yo,_ as bi,aE as Bs,aF as cl}from"./three-WDu9lCLB.js";const q=Math.PI*2,Rt=e=>Math.min(1,Math.max(0,e)),ge=(e,t,a)=>{const i=Rt((a-e)/(t-e));return i*i*(3-2*i)},Z0=(e,t,a)=>e+(t-e)*a,D={x:0,z:-25,ax:70,az:62},Qe={x:-16,z:33},dt={x:2,z:-18},ne={ax:7.2,az:45.5,bx:1.4,bz:25.2,y:.92,w:2.1},o0=new H(-.5,.22,-1).normalize(),Ve=new xo(.32,.5),Eo={sun:3.4,hemi:.5},Ot={uAlmLSun:{value:null},uAlmLSunM:{value:new Le},uAlmLSunOn:{value:0},uAlmLAO:{value:null},uAlmLBox:{value:new Nt(0,0,0,0)},uAlmLOn:{value:0},uAlmLXp:{value:0}},Fs=[[-50,56],[-54,30],[-36,2],[-14,-34],[16,-36],[42,-6],[52,22],[48,50],[30,64],[6,66],[-24,66]];function dl(e){const t=e.shadow.camera,a=new Le,i=new Le,l=new H;a.lookAt(e.position,e.target.position,new H(0,1,0)),i.makeTranslation(e.position.x,e.position.y,e.position.z).multiply(a).invert();let u=1e9,r=-1e9,n=1e9,f=-1e9,p=1e9,m=-1e9;for(const[d,c]of Fs)for(const x of[-1,22])l.set(d,x,c).applyMatrix4(i),u=Math.min(u,l.x),r=Math.max(r,l.x),n=Math.min(n,l.y),f=Math.max(f,l.y),p=Math.min(p,l.z),m=Math.max(m,l.z);return Object.assign(t,{left:u-2,right:r+2,bottom:n-2,top:f+2,near:Math.max(.5,-m-30),far:-p+10}),t.updateProjectionMatrix(),{w:r-u+4,h:f-n+4,depth:t.far-t.near}}function Xe(e,t){const a=Math.sin(e*127.1+t*311.7)*43758.5453;return a-Math.floor(a)}function Mt(e,t){const a=Math.floor(e),i=Math.floor(t),l=e-a,u=t-i,r=l*l*(3-2*l),n=u*u*(3-2*u),f=Xe(a,i),p=Xe(a+1,i),m=Xe(a,i+1),d=Xe(a+1,i+1);return f+(p-f)*r+(m-f)*n+(f-p-m+d)*r*n}function E0(e,t,a=4){let i=0,l=.5,u=1;for(let r=0;r<a;r++)i+=l*Mt(e*u+r*17.3,t*u-r*9.1),u*=2.03,l*=.5;return i}function p0(e,t){const a=(e-D.x)/D.ax,i=(t-D.z)/D.az,l=Math.atan2(i,a);return Math.hypot(a,i)*(1+.055*Math.sin(l*3+1.3)+.03*Math.sin(l*7+.4)+.08*(E0(e*.025,t*.025,3)-.44))}function bo(e,t,a){let i=a;const l=e-Qe.x,u=t-Qe.z;i+=.12*Math.exp(-(l*l+u*u)/90);const r=e-dt.x,n=t-dt.z;return i+=1.25*Math.exp(-(r*r+n*n)/125),i}function Dt(e,t){return bo(e,t,p0(e,t))}const J0=.14,mi=(e,t)=>p0(e,t)-1-J0;function At(e,t,a=Dt,i=.95,l=3.2){const u=Math.cos(e),r=Math.sin(e);for(let n=0;n<18;n++){const f=(i+l)/2;a(D.x+u*D.ax*f,D.z+r*D.az*f)-1<t?i=f:l=f}return[D.x+u*D.ax*l,D.z+r*D.az*l]}const y0={reflect:!1},pt=[12,3.1,47.5],Ja=[-2.5,5.4,0],Pl=[[2.5,2.4,33.5],[-1.5,5.6,36.5],[13.5,2.2,32],[12.5,5.6,13],[22,4,22],[24,7.2,2],[26,1.25,4],[15,1.05,15],[4.5,1.6,21.5],[-2.2,4.6,25.4],[-5.6,10.4,25.2],[-2.6,15,30.5],[5.5,8.6,41],pt],Cs=100,Io=(e,t)=>Math.hypot(e-pt[0],t-pt[2])>Cs,ei=new H;function Rl(e,t,a){ei.setFromMatrixPosition(e.matrixWorld);const i=Math.hypot(ei.x-t,ei.z-a);return Number.isFinite(i)?i:0}function wo(e,t,a,i,l=1){const u=e.count;return e.onBeforeRender=(r,n,f)=>{const p=Math.max(0,Rl(f,t.x,t.z)-t.r),m=(1-ge(a,i,p))*(y0.reflect?l:1);e.count=Math.min(u,Math.ceil(u*m))},e}function go(e,t,a,i,l=1e9,u=!1,r=!1){const n=Array.isArray(e)?e:[e],f=n.map(d=>d.count),p=t.count,m=(d,c,x)=>{const w=Math.max(0,Rl(x,a.x,a.z)-a.r),v=!y0.reflect&&w<i;for(let b=0;b<n.length;b++)n[b].count=v?f[b]:0;t.count=!v&&w<l&&!(u&&y0.reflect)?p:0};for(const d of n)d.onBeforeRender=m;t.onBeforeRender=m,r&&(n.forEach((d,c)=>{d.castShadow=!0,d.onBeforeShadow=()=>{d.count=f[c]}}),t.castShadow=!0,t.onBeforeShadow=()=>{t.count=0})}function S0(e,t){for(let a=e.length-1;a>0;a--){const i=Math.floor(t()*(a+1)),l=e[a];e[a]=e[i],e[i]=l}return e}function M0(e,t){return Math.hypot(e-D.x,t-D.z)<190?"n"+Math.floor(e/64)+"_"+Math.floor(t/64):"f"+Math.floor(e/240)+"_"+Math.floor(t/240)}function R0(e,t){const a=new Map;for(const i of e){const l=t(i);let u=a.get(l);u||(u=[],a.set(l,u)),u.push(i)}return a}function Kt(e,t=0){let a=0,i=0;for(const u of e)a+=u.x,i+=u.z;a/=Math.max(1,e.length),i/=Math.max(1,e.length);let l=0;for(const u of e)l=Math.max(l,Math.hypot(u.x-a,u.z-i));return{x:a,z:i,r:l+t}}function D0(e,t){const a=new ut(e,t,1);return a.setMatrixAt(0,new Le),a.computeBoundingSphere(),a}function L0(){return{pos:[],nor:[],col:[],idx:[]}}const fl=new As;function n0(e,t,a,i){const l=e.pos.length/3,u=t.attributes.position.count,r=t.attributes.position.array,n=t.attributes.normal?t.attributes.normal.array:null,f=t.attributes.color?t.attributes.color.array:null;fl.getNormalMatrix(a);const p=a.elements,m=fl.elements,d=i?i.r:1,c=i?i.g:1,x=i?i.b:1,{pos:w,nor:v,col:b}=e;for(let h=0;h<u;h++){const g=h*3,A=r[g],F=r[g+1],y=r[g+2];if(w.push(p[0]*A+p[4]*F+p[8]*y+p[12],p[1]*A+p[5]*F+p[9]*y+p[13],p[2]*A+p[6]*F+p[10]*y+p[14]),n){const s=n[g],M=n[g+1],k=n[g+2],S=m[0]*s+m[3]*M+m[6]*k,B=m[1]*s+m[4]*M+m[7]*k,P=m[2]*s+m[5]*M+m[8]*k,W=Math.hypot(S,B,P)||1;v.push(S/W,B/W,P/W)}else v.push(0,1,0);f?b.push(f[g]*d,f[g+1]*c,f[g+2]*x):b.push(d,c,x)}if(t.index){const h=t.index.array;for(let g=0;g<h.length;g++)e.idx.push(h[g]+l)}else for(let h=0;h<u;h++)e.idx.push(l+h)}function G0(e){const t=new xt;return t.setAttribute("position",new ve(e.pos,3)),t.setAttribute("normal",new ve(e.nor,3)),t.setAttribute("color",new ve(e.col,3)),t.setIndex(e.idx),t.computeBoundingSphere(),t}function hi(e,t){let a=0,i=0;for(const c of e){const x=t(c);a+=x.pos.length/3,i+=x.idx.length}const l=new Float32Array(a*3),u=new Float32Array(a*3),r=new Float32Array(a*3),n=new Float32Array(a*2),f=a>65535?new Uint32Array(i):new Uint16Array(i);let p=0,m=0;for(const c of e){const x=t(c),w=x.pos,v=x.nor,b=x.idx,h=w.length/3,g=Math.cos(c.yaw),A=Math.sin(c.yaw),F=c.scale;for(let y=0;y<h;y++){const s=y*3,M=(p+y)*3;l[M]=(w[s]*g-w[s+2]*A)*F+c.x,l[M+1]=w[s+1]*F+c.y,l[M+2]=(w[s]*A+w[s+2]*g)*F+c.z,u[M]=v[s]*g-v[s+2]*A,u[M+1]=v[s+1],u[M+2]=v[s]*A+v[s+2]*g}r.set(x.col,p*3),n.set(x.bark,p*2);for(let y=0;y<b.length;y++)f[m+y]=b[y]+p;p+=h,m+=b.length}const d=new xt;return d.setAttribute("position",new yo(l,3)),d.setAttribute("normal",new yo(u,3)),d.setAttribute("color",new yo(r,3)),d.setAttribute("aBark",new yo(n,2)),d.setIndex(new yo(f,1)),d.computeBoundingSphere(),d}const h0=new H,t0=new H,va=new H,ho=new H;function ti(e,t,a,i,l){const u=t.length,r=e.pos.length/3;for(let n=0;n<u;n++){n<u-1?h0.subVectors(t[n+1],t[n]):h0.subVectors(t[n],t[n-1]),h0.lengthSq()<1e-12&&h0.set(0,1,0),h0.normalize(),n===0&&(t0.set(0,1,0),Math.abs(h0.y)>.9&&t0.set(1,0,0)),t0.addScaledVector(h0,-t0.dot(h0)),t0.lengthSq()<1e-10&&(t0.set(1,0,0).addScaledVector(h0,-h0.x),t0.lengthSq()<1e-10&&t0.set(0,0,1)),t0.normalize(),va.crossVectors(h0,t0);for(let f=0;f<=i;f++){const p=f/i*q,m=Math.cos(p),d=Math.sin(p),c=a[n];ho.set(t0.x*m+va.x*d,t0.y*m+va.y*d,t0.z*m+va.z*d);const x=t[n].x+ho.x*c,w=t[n].y+ho.y*c,v=t[n].z+ho.z*c;e.pos.push(x,w,v),e.nor.push(ho.x,ho.y,ho.z),e.col.push(l.r,l.g,l.b),e.puf&&e.puf.push(x,w,v,-1)}}for(let n=0;n<u-1;n++)for(let f=0;f<i;f++){const p=r+n*(i+1)+f,m=p+i+1;e.idx.push(p,p+1,m,p+1,m+1,m)}}function Ts(){const e=[0,1,0],t=[],a=[],i=new j("#d9768e"),l=new j("#f2c2cc"),u=new j("#6e2f2a");t.push(i.r,i.g,i.b);for(let n=0;n<4;n++){const f=n/4*q;e.push(Math.cos(f)*.3,.38,Math.sin(f)*.3),t.push(l.r,l.g,l.b)}for(let n=0;n<4;n++){const f=(n+.5)/4*q;e.push(Math.cos(f)*.24,.08,Math.sin(f)*.24),t.push(u.r,u.g,u.b)}e.push(0,-.06,0),t.push(u.r*.8,u.g*.8,u.b*.8);for(let n=0;n<4;n++){const f=1+n,p=1+(n+1)%4,m=5+n,d=5+(n+3)%4,c=5+(n+1)%4;a.push(0,p,f,f,p,m,d,f,m,9,m,c)}const r=new xt;return r.setAttribute("position",new ve(e,3)),r.setAttribute("color",new ve(t,3)),r.setIndex(a),r.computeVertexNormals(),r}function Mi(e,t){const a=e.attributes.position,i=new Float32Array(a.count*3),l=new j;for(let u=0;u<a.count;u++)t(l,a.getX(u),a.getY(u),a.getZ(u),u),i[u*3]=l.r,i[u*3+1]=l.g,i[u*3+2]=l.b;return e.setAttribute("color",new yo(i,3)),e}function Ws(e){const a=new Map;let i=0;const l=(r,n)=>r*100003+n,u={add(r,n,f){const p={x:r,z:n,r:f};i=Math.max(i,f);const m=l(Math.floor(r/10),Math.floor(n/10));let d=a.get(m);d||(d=[],a.set(m,d)),d.push(p)},blocked(r,n,f){const p=Math.ceil((i+f)/10),m=Math.floor(r/10),d=Math.floor(n/10);for(let c=m-p;c<=m+p;c++)for(let x=d-p;x<=d+p;x++){const w=a.get(l(c,x));if(w){for(const v of w)if(Math.hypot(v.x-r,v.z-n)<v.r+f)return!0}}return!1}};for(const r of e)u.add(r.x,r.z,r.r);return u}function Mo(e,t,a){let i=a<0?-4.2*(1-Math.exp(a*5)):6.2*a/(1+.16*a);return a>.2&&(i+=(E0(e*.011+3.1,t*.011-1.7,4)-.45)*30*ge(.2,1.6,a)),a>-.04&&(i+=(E0(e*.09,t*.09,3)-.44)*.8*ge(-.04,.25,a)),i}function Ge(e,t){return Mo(e,t,Dt(e,t)-1)}const jt={N:170,A:288,cx:2,cz:10},yi=e=>.9*e+900*Math.pow(e/jt.N,3.2),wa=new Map;function ga(e,t){t=(t%jt.A+jt.A)%jt.A;const a=e*jt.A+t;let i=wa.get(a);if(i)return i;const l=t/jt.A*q,u=yi(e),r=jt.cx+Math.cos(l)*u,n=jt.cz+Math.sin(l)*u;return i=[r,Mo(r,n,bo(r,n,p0(r,n))-1),n],wa.size>4e4&&wa.clear(),wa.set(a,i),i}function ul(e,t,a,i){const l=(a[2]-i[2])*(t[0]-i[0])+(i[0]-a[0])*(t[2]-i[2]);if(Math.abs(l)<1e-9)return null;const u=((a[2]-i[2])*(e[0]-i[0])+(i[0]-a[0])*(e[1]-i[2]))/l,r=((i[2]-t[2])*(e[0]-i[0])+(t[0]-i[0])*(e[1]-i[2]))/l,n=1-u-r;return{m:Math.min(u,r,n),h:u*t[1]+r*a[1]+n*i[1]}}function s0(e,t){const a=e-jt.cx,i=t-jt.cz,l=Math.hypot(a,i);if(!(l<yi(jt.N)-1))return Ge(e,t);let u=0,r=jt.N;for(let A=0;A<22;A++){const F=(u+r)/2;yi(F)<l?u=F:r=F}const n=Math.min(jt.N-1,Math.floor(u));let f=Math.atan2(i,a);f<0&&(f+=q);const p=Math.floor(f/q*jt.A)%jt.A,m=ga(n,p),d=ga(n,p+1),c=ga(n+1,p),x=ga(n+1,p+1),w=[e,t],v=ul(w,m,d,c),b=ul(w,d,x,c),h=v&&(!b||v.m>=b.m)?v:b,g=h?h.h:NaN;return Number.isFinite(g)?g:Ge(e,t)}const X={uTime:{value:0},uFx:{value:0},uEntrance:{value:1},uHaze:{value:new j("#dce6e1")},uHazeSun:{value:new j("#ffd9b0").multiplyScalar(1.15)},uSunDir:{value:o0.clone()},uHazeDensity:{value:.0026},uSunCol:{value:new j(1,.83,.63)},uSkyCol:{value:new j(.35,.51,.57)},uBloom:{value:1},uWaveR:{value:-1},uWaveAmp:{value:0},uDensity:{value:1},uWindBase:{value:Ve.clone()},uGust:{value:new Nt(0,1,-100,0)},uBurstT:{value:-100},uRibbonT:{value:-100},uMist:{value:1},uRipples:{value:Array.from({length:6},()=>new Nt(0,0,-100,0))},uSwans:{value:[new Nt(0,1e3,0,1),new Nt(0,1e3,0,1)]},uExplore:{value:0},uMistNear:{value:new xo(3,20)},uMistX:{value:0}};Ot.uAlmLXp=X.uExplore;const eo=`
float almHash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float almNoise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  float a = almHash(i); float b = almHash(i + vec2(1.0, 0.0));
  float c = almHash(i + vec2(0.0, 1.0)); float d = almHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float almFbm(vec2 p){
  float s = 0.0; float a = 0.5;
  for (int i = 0; i < 5; i++) { s += a * almNoise(p); p = p * 2.03 + vec2(17.1, 9.2); a *= 0.5; }
  return s;
}
`,to=`
uniform vec3 uHaze; uniform vec3 uHazeSun; uniform vec3 uSunDir; uniform float uHazeDensity;
// Henyey-Greenstein forward scattering, normalised to 1 when looking straight into the sun
float almHgN(float cs, float g){
  float g2 = g * g;
  float den = max(1.0 + g2 - 2.0 * g * clamp(cs, -1.0, 1.0), 0.0001);
  return (1.0 - g2) / (den * sqrt(den)) * (1.0 - g) * (1.0 - g) / (1.0 + g);
}
// haze colour seen along dir: cool veil, warm towards the sun, plus a soft forward-scatter aureole.
// almondLight: the anti-solar half of the veil is a little dimmer and bluer (less single scattering away from the sun).
vec3 almHazeCol(vec3 dir){
  float cs = dot(dir, uSunDir);
  vec3 hz = mix(uHaze, uHazeSun, pow(max(cs, 0.0), 5.0));
  hz *= mix(vec3(1.0), vec3(0.87, 0.91, 0.97), 1.0 - smoothstep(-0.75, 0.15, cs));
  return hz + uHazeSun * almHgN(cs, 0.72) * 0.12;
}
// aerial perspective: wavelength dependent extinction (blue is lost and scattered in first) plus in-scatter of the veil.
// Far away it converges to almHazeCol exactly as before, so sky, mountains and terrain still meet at the horizon.
vec3 almondHaze(vec3 col, vec3 wp){
  vec3 dv = wp - cameraPosition; float dist = length(dv); vec3 dir = dv / max(dist, 0.0001);
  float fall = exp(-max(wp.y, 0.0) * 0.011);
  float od = clamp(dist * uHazeDensity * fall, 0.0, 40.0);
  vec3 tr = exp(-od * vec3(0.8, 0.96, 1.2));
  vec3 o = col * tr + almHazeCol(dir) * (1.0 - tr);
  if (any(isnan(o)) || any(isinf(o))) o = uHaze;
  return clamp(o, vec3(0.0), vec3(16.0));
}
`,Ns={terrain:1,grass:1,wildflower:1,rock:1,bench:.6,reed:.5,wood:.5},Hs={flower:1,card:1,"shore-blossom":1},Dl=e=>`
uniform sampler2D uAlmLSun; uniform mat4 uAlmLSunM; uniform float uAlmLSunOn;
uniform sampler2D uAlmLAO; uniform vec4 uAlmLBox; uniform float uAlmLOn; uniform float uAlmLXp;
const float almLGround = ${(Ns[e]||0).toFixed(2)};
const float almLCanopy = ${(Hs[e]||0).toFixed(1)};
float almLCmp(vec2 uv, float z){
  float d = unpackRGBAToDepth(texture2D(uAlmLSun, uv));
  #ifdef USE_REVERSED_DEPTH_BUFFER
  return step(d, z + 0.004);
  #else
  return step(z - 0.004, d);
  #endif
}
// soft sun visibility of a world point from the sun shadow map: 1 = sunlit, 0 = shadowed; outside the map = sunlit
float almLSunVis(vec3 wp){
  if (uAlmLSunOn < 0.5) return 1.0;
  vec4 sc = uAlmLSunM * vec4(wp, 1.0);
  vec3 c = sc.xyz / max(abs(sc.w), 0.0001);
  if (c.x <= 0.002 || c.y <= 0.002 || c.x >= 0.998 || c.y >= 0.998 || c.z <= 0.0 || c.z >= 1.0) return 1.0;
  vec2 tx = 1.5 / max(vec2(textureSize(uAlmLSun, 0)), vec2(1.0));
  float s = almLCmp(c.xy + vec2(-tx.x, -tx.y), c.z) + almLCmp(c.xy + vec2(tx.x, -tx.y), c.z)
          + almLCmp(c.xy + vec2(-tx.x, tx.y), c.z) + almLCmp(c.xy + vec2(tx.x, tx.y), c.z);
  float v = s * 0.25;
  return isnan(v) ? 1.0 : clamp(v, 0.0, 1.0);
}
// sky occlusion (canopy overhead) and contact occlusion (trunks, stones, walls) from the baked top-down map
float almLSkyOcc(vec3 wp){
  if (uAlmLOn < 0.5) return 1.0;
  vec2 uv = (wp.xz - uAlmLBox.xy) * uAlmLBox.zw;
  if (uv.x <= 0.0 || uv.y <= 0.0 || uv.x >= 1.0 || uv.y >= 1.0) return 1.0;
  vec4 t = texture2D(uAlmLAO, uv);
  float can = max(t.r, t.b * uAlmLXp);
  float con = max(t.g, t.a * uAlmLXp) * almLGround;
  float o = (1.0 - 0.5 * can * mix(0.55, 1.0, almLGround)) * (1.0 - 0.62 * con);
  return isnan(o) ? 1.0 : clamp(o, 0.2, 1.0);
}
`,Ps=`
{
  float almLSv = 1.0;
  #if ( NUM_DIR_LIGHTS > 0 )
  vec3 almLc0 = directionalLights[0].color;
  float almLRef = max(max(almLc0.r, almLc0.g), max(almLc0.b, 0.0001));
  almLSv = clamp(max(max(directLight.color.r, directLight.color.g), directLight.color.b) / almLRef, 0.0, 1.0);
  #endif
  if (almLCanopy > 0.5) {
    float almLCv = almLSunVis(vHzW + uSunDir * 0.55);
    almLSv *= mix(0.5, 1.0, almLCv);
    reflectedLight.directDiffuse *= mix(0.5, 1.0, almLCv);
    reflectedLight.directSpecular *= mix(0.2, 1.0, almLCv);
  }
  float almLSky = almLSkyOcc(vHzW);
  reflectedLight.indirectDiffuse *= almLSky;
  reflectedLight.indirectSpecular *= mix(1.0, almLSky, 0.7);
  totalEmissiveRadiance += max(almTrans, vec3(0.0)) * almLSv;
}
`;function Wt(e,t,a={}){return e.onBeforeCompile=i=>{for(const l of["uTime","uFx","uEntrance","uHaze","uHazeSun","uSunDir","uHazeDensity","uSunCol","uBloom","uWaveR","uWaveAmp"])i.uniforms[l]=X[l];a.uniforms&&Object.assign(i.uniforms,a.uniforms),Object.assign(i.uniforms,Ot),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform float uFx; uniform float uEntrance; uniform float uBloom; uniform float uWaveR; uniform float uWaveAmp;
varying vec3 vHzW;
${eo}
${a.vertexHead||""}`).replace("#include <project_vertex>",`${a.vertex||""}
#include <project_vertex>
vec4 hzW = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
hzW = instanceMatrix * hzW;
#endif
vHzW = (modelMatrix * hzW).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform float uFx; uniform float uEntrance; uniform vec3 uSunCol;
varying vec3 vHzW;
${eo}
${to}
${a.fragmentHead||""}`).replace("#include <color_fragment>",`#include <color_fragment>
${a.color||""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${a.normal||""}`).replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
${Dl(t)}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
vec3 almTrans = vec3(0.0);
${a.emissive||""}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${Ps}`).replace("#include <fog_fragment>","gl_FragColor.rgb = almondHaze(gl_FragColor.rgb, vHzW);")},e.customProgramCacheKey=()=>"almond-lake-"+t,e}const z0={near:58,far:84},Rs={value:new xo(z0.near,z0.far)};function Aa(e){const t=e.clone(),a=e.onBeforeCompile,i=e.customProgramCacheKey();return t.onBeforeCompile=(l,u)=>{a.call(e,l,u),l.uniforms.uXFade=Rs,l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 uXFade;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
float almXd = length(vHzW.xz - cameraPosition.xz);
if (almHash(floor(gl_FragCoord.xy)) < smoothstep(uXFade.x, uXFade.y, almXd)) discard;`)},t.customProgramCacheKey=()=>i+"-xfade",t}const Zo=`
// almondLand: derivative bump (screen-space, no tangents needed); k = height scale in metres
vec3 almLandBump(vec3 n, float h, float k, float fd){
  vec3 dx = dFdx(-vViewPosition); vec3 dy = dFdy(-vViewPosition);
  vec2 dh = vec2(dFdx(h), dFdy(h)) * k;
  vec3 r1 = cross(dy, n); vec3 r2 = cross(n, dx);
  float det = dot(dx, r1) * fd;
  vec3 g = sign(det) * (dh.x * r1 + dh.y * r2);
  vec3 o = abs(det) * n - g;
  float l = length(o);
  return (l > 1e-30 && !(isnan(l) || isinf(l))) ? o / l : n;
}
`,ml=`
vec3 almVd0 = vHzW - cameraPosition;
vec3 almV = almVd0 / max(length(almVd0), 0.0001);
float almBack = pow(max(dot(almV, uSunDir), 0.0), 3.0);
almTrans += diffuseColor.rgb * uSunCol * (almBack * 0.36 + 0.045);
totalEmissiveRadiance += diffuseColor.rgb * vec3(0.35, 0.51, 0.57) * 0.02;
`,pi=`
vec3 almFd = vHzW - cameraPosition;
vec3 almFv = almFd / max(length(almFd), 0.0001);
float almFb = pow(max(dot(almFv, uSunDir), 0.0), 3.0);
vec3 almFn = vCanopyN / max(length(vCanopyN), 0.0001);
float almFr = 1.0 - abs(dot(almFn, almFv));
almFr = almFr * almFr * almFr;
almTrans += diffuseColor.rgb * uSunCol * (almFb * (0.3 + 0.34 * almFr) + 0.035);
totalEmissiveRadiance += diffuseColor.rgb * vec3(0.35, 0.51, 0.57) * 0.03;
`,hl=`
normal = normalize(mix(normal, normalize((viewMatrix * vec4(vCanopyN, 0.0)).xyz), 0.5));
`;function Ds(){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d"),a=bt(77);t.clearRect(0,0,512,512),t.lineCap="round";for(let u=0;u<3;u++)t.strokeStyle=u===0?"rgba(86,48,38,1)":"rgba(112,62,46,1)",t.lineWidth=u===0?9:4.5,t.beginPath(),t.moveTo(60+a()*50,450-a()*50),t.bezierCurveTo(150+a()*80,360-a()*80,270+a()*60,250-a()*80,400+a()*50,80+a()*90),t.stroke();const i=(u,r,n,f,p,m)=>{t.save(),t.translate(u,r),t.rotate(f),t.scale(1,p);for(let d=0;d<5;d++){t.save(),t.rotate(d*q/5+(a()-.5)*.3);const c=t.createLinearGradient(0,0,0,n);c.addColorStop(0,"rgba(232,160,176,1)"),c.addColorStop(.32,"rgba(250,232,234,1)"),c.addColorStop(1,"rgba(255,252,250,1)"),t.fillStyle=c,t.beginPath(),t.ellipse(0,n*.5*m,Math.max(.01,n*.36),Math.max(.01,n*.52*m),0,0,q),t.fill(),t.strokeStyle="rgba(205,182,190,0.4)",t.lineWidth=1,t.beginPath(),t.moveTo(0,n*.12),t.lineTo(0,n*.86*m),t.stroke(),t.restore()}t.fillStyle="rgba(168,62,84,1)",t.beginPath(),t.arc(0,0,Math.max(.01,n*.17),0,q),t.fill();for(let d=0;d<14;d++){const c=a()*q,x=n*(.22+a()*.18);t.strokeStyle="rgba(244,220,160,1)",t.lineWidth=1,t.beginPath(),t.moveTo(0,0),t.lineTo(Math.cos(c)*x,Math.sin(c)*x),t.stroke(),t.fillStyle="rgba(232,190,84,1)",t.beginPath(),t.arc(Math.cos(c)*x,Math.sin(c)*x,Math.max(.01,1.7),0,q),t.fill()}t.restore()};for(let u=0;u<40;u++){const r=a()*q,n=Math.sqrt(a())*188,f=256+Math.cos(r)*n,p=256+Math.sin(r)*n*.92;if(a()<.2){t.fillStyle="rgba(226,150,166,1)",t.beginPath(),t.ellipse(f,p,Math.max(.01,9+a()*5),Math.max(.01,13+a()*6),a()*q,0,q),t.fill();continue}i(f,p,28+a()*22,a()*q,.5+a()*.5,.8+a()*.2)}const l=new Fl(e);return l.colorSpace=Cl,l.anisotropy=4,l}function Ls(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const a=t.createLinearGradient(0,64,128,64);a.addColorStop(0,"rgba(196,230,240,1)"),a.addColorStop(.65,"rgba(248,253,255,1)"),a.addColorStop(1,"rgba(150,210,234,1)"),t.fillStyle=a,t.beginPath(),t.moveTo(4,62),t.bezierCurveTo(28,8,92,0,122,14),t.bezierCurveTo(120,40,96,58,58,64),t.closePath(),t.fill(),t.beginPath(),t.moveTo(4,66),t.bezierCurveTo(42,70,98,80,102,104),t.bezierCurveTo(92,124,40,122,10,82),t.closePath(),t.fill(),t.strokeStyle="rgba(84,126,150,0.5)",t.lineWidth=1.2;for(let l=0;l<7;l++){const u=-.95+l*.3;t.beginPath(),t.moveTo(5,64),t.quadraticCurveTo(50,64+Math.sin(u)*30,5+Math.cos(u)*110,64+Math.sin(u)*58),t.stroke()}t.fillStyle="rgba(64,104,136,0.85)";for(const[l,u,r]of[[112,18,5],[98,14,3.2],[92,100,4]])t.beginPath(),t.arc(l,u,Math.max(.01,r),0,q),t.fill();t.fillStyle="rgba(40,46,52,1)",t.fillRect(0,50,5,30);const i=new Fl(e);return i.colorSpace=Cl,i}function Gs(){const e=new k0({side:gs,depthWrite:!1,uniforms:{uTime:X.uTime,uHaze:X.uHaze,uHazeSun:X.uHazeSun,uSunDir:X.uSunDir,uHazeDensity:X.uHazeDensity,uZenith:{value:new j("#2b7894")},uMid:{value:new j("#7cbfc7")},uSunGain:{value:1}},vertexShader:`varying vec3 vW;
void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float uTime; uniform vec3 uZenith; uniform vec3 uMid; uniform float uSunGain;
varying vec3 vW;
${eo}
${to}
void main(){
  vec3 d = normalize(vW - cameraPosition);
  float y = d.y;
  float sd = max(dot(d, uSunDir), 0.0);
  vec3 horizon = almHazeCol(d);
  float t = max(y, 0.0);
  vec3 col = mix(horizon, uMid, smoothstep(0.0, 0.3, t));
  col = mix(col, uZenith, smoothstep(0.22, 0.95, t));
  col += uHazeSun * (pow(sd, 12.0) * 0.165 + pow(sd, 90.0) * 0.315) * uSunGain;
  vec2 cp = d.xz / (t + 0.09);
  float c1 = almFbm(cp * 0.8 + vec2(uTime * 0.006, uTime * 0.002));
  float c2 = almFbm(cp * vec2(0.3, 2.2) + vec2(uTime * 0.004, 0.0) + 7.0);
  float cloud = smoothstep(0.52, 0.84, c1) * 0.55 + smoothstep(0.56, 0.86, c2) * 0.4;
  cloud *= smoothstep(0.015, 0.16, t) * (1.0 - 0.5 * smoothstep(0.5, 0.9, t));
  vec3 cloudCol = mix(vec3(0.9, 0.93, 0.93), uHazeSun * 1.3, pow(sd, 4.0));
  col = mix(col, cloudCol, clamp(cloud, 0.0, 1.0) * 0.7);
  col += vec3(1.0, 0.93, 0.82) * smoothstep(0.99955, 0.99982, sd) * 9.0 * uSunGain;
  col = mix(col, horizon, 1.0 - smoothstep(-0.015, 0.035, y));
  if (any(isnan(col)) || any(isinf(col))) col = uHaze;
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(16.0)), 1.0);
}`}),t=new Bt(new vo(1500,48,24),e);return t.frustumCulled=!1,t.renderOrder=-10,t}function*Es(){yield 713;const e=[{r:330,base:30,amp:52,k:2.6,low:"#55807f",top:"#93b3aa",seed:1},{r:540,base:58,amp:92,k:1.9,low:"#6f9aa2",top:"#adc6c3",seed:2},{r:830,base:95,amp:150,k:1.4,low:"#8fb2bb",top:"#c6d8d7",seed:3}];yield 718;const t=420,a=[0,.5,.82,1];yield 719;const i=[],l=[],u=[],r=[];yield 720;const n=Math.atan2(o0.z,o0.x);yield 721,e.forEach((d,c)=>{const x=new j(d.low),w=new j(d.top),v=i.length/3;for(let b=0;b<=t;b++){const h=b/t*q,g=Math.cos(h)*d.k+d.seed*11,A=Math.sin(h)*d.k+d.seed*5;let F=E0(g,A,5);F=1-Math.abs(2*F-1);let y=d.base+d.amp*Math.pow(F,1.7)+d.amp*.25*E0(g*4,A*4,3),s=Math.atan2(Math.sin(h-n),Math.cos(h-n));c<2&&(y*=1-.42*Math.exp(-(s*s)/.05));for(const M of a){const k=d.r*(1-.07*M)+(E0(g*3,A*3,2)-.4)*30,S=-25+(y+25)*M;i.push(Math.cos(h)*k,S,Math.sin(h)*k);const B=x.clone().lerp(w,M*M);l.push(B.r,B.g,B.b),u.push(M,c,h)}}for(let b=0;b<t;b++)for(let h=0;h<a.length-1;h++){const g=v+b*a.length+h,A=g+a.length;r.push(g,A,g+1,g+1,A,A+1)}}),yield 746;const f=new xt;yield 747,f.setAttribute("position",new ve(i,3)),yield 748,f.setAttribute("color",new ve(l,3)),yield 749,f.setAttribute("aMt",new ve(u,3)),yield 750,f.setIndex(r),yield 751;const p=new k0({side:Yt,uniforms:{uHaze:X.uHaze,uHazeSun:X.uHazeSun,uSunDir:X.uSunDir,uHazeDensity:X.uHazeDensity},vertexShader:`attribute vec3 color; attribute vec3 aMt; varying vec3 vC; varying vec3 vW; varying vec3 vMt;
void main(){ vC = color; vMt = aMt; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec3 vC; varying vec3 vW; varying vec3 vMt;
${eo}
${to}
void main(){
  float t = vMt.x;
  float gully = almFbm(vec2(vMt.z * (90.0 - vMt.y * 25.0), vW.y * 0.045));
  vec3 c = vC * (0.78 + 0.4 * gully);
  vec3 dir = normalize(vW - cameraPosition);
  float sd = pow(max(dot(dir, uSunDir), 0.0), 4.0);
  c += uHazeSun * sd * pow(t, 5.0) * 0.45;
  // almondLight: slope shading from screen derivatives. The sun sits behind the range, so faces turned to the camera
  // stay in their own shade and only sunward slopes catch a little warm light; the nearest ridge reads darkest.
  vec3 almMn = cross(dFdx(vW), dFdy(vW));
  float almMl = length(almMn);
  almMn = almMl > 0.000001 ? almMn / almMl : vec3(0.0, 0.0, 1.0);
  if (dot(almMn, cameraPosition - vW) < 0.0) almMn = -almMn;
  float almMs = clamp(dot(almMn, uSunDir), 0.0, 1.0);
  c *= mix(0.86, 1.0, clamp(vMt.y * 0.5, 0.0, 1.0)) * (0.95 + 0.1 * almMs);
  c += uHazeSun * almMs * 0.025;
  c = mix(c, uHaze, 0.12 + vMt.y * 0.16);
  gl_FragColor = vec4(almondHaze(c, vW), 1.0);
}`});yield 779;const m=new Bt(f,p);return yield 780,m.frustumCulled=!1,yield 781,m}function*Vs(e,t){yield 786;const a=170,i=288,l=2,u=10;yield 787;const r=[],n=[],f=[],p=[],m=[],d=[];yield 788;const c=new j("#5c7d33"),x=new j("#8fa64a"),w=new j("#3e5c2a");yield 789;const v=new j("#9b9d62"),b=new j("#857a62"),h=new j("#4f4b3e"),g=new j("#4a5745"),A=new j("#6d8a6d");yield 790;const F=new j;yield 791;for(let k=0;k<=a;k++){yield 792;const S=.9*k+900*Math.pow(k/a,3.2);yield 793;for(let B=0;B<i;B++){(++o&127)===0&&(yield 794);const P=B/i*q;(++o&127)===0&&(yield 795);const W=l+Math.cos(P)*S,C=u+Math.sin(P)*S;(++o&127)===0&&(yield 796);const G=p0(W,C);(++o&127)===0&&(yield 797);const L=Mo(W,C,bo(W,C,G)-1);(++o&127)===0&&(yield 798),r.push(W,L,C),(++o&127)===0&&(yield 799);const $=E0(W*.05,C*.05,3),ee=Mt(W*.31,C*.31);(++o&127)===0&&(yield 800),F.copy(c).lerp(x,ge(.3,.65,$)).lerp(w,ge(.55,.9,ee)*.6),(++o&127)===0&&(yield 801),F.lerp(v,ge(.6,.85,E0(W*.013+5,C*.013,2))*.5),(++o&127)===0&&(yield 802),L<.55&&F.lerp(b,ge(.55,.12,L)),(++o&127)===0&&(yield 803),L<.16&&F.lerp(h,ge(.16,-.05,L)),(++o&127)===0&&(yield 804),L<-.05&&F.copy(g),(++o&127)===0&&(yield 805),F.lerp(A,ge(140,520,S)*.55),(++o&127)===0&&(yield 806),n.push(F.r,F.g,F.b),(++o&127)===0&&(yield 807),f.push(e(W,C)),(++o&127)===0&&(yield 808),p.push(t?t(W,C):0),(++o&127)===0&&(yield 809),m.push(S<260?Math.max(-1,Math.min(1,G-1-J0)):1)}}yield 812;for(let k=0;k<a;k++)for(let S=0;S<i;S++){(++o&1023)===0&&(yield 813);const B=k*i+S,P=k*i+(S+1)%i,W=B+i,C=P+i;(++o&1023)===0&&(yield 814),d.push(B,P,W,P,C,W)}yield 816;const y=new xt;yield 817,y.setAttribute("position",new ve(r,3)),yield 818,y.setAttribute("color",new ve(n,3)),yield 819,y.setAttribute("aCover",new ve(f,1)),yield 820,y.setAttribute("aCoverX",new ve(p,1)),yield 821,y.setAttribute("aPath",new ve(m,1)),yield 822,y.setIndex(d),yield 823,y.computeVertexNormals(),yield 824;const s=Wt(new gt({vertexColors:!0,roughness:.95,metalness:0}),"terrain",{uniforms:{uExplore:X.uExplore},vertexHead:"attribute float aCover; attribute float aCoverX; attribute float aPath; varying float vCover; varying float vCoverX; varying float vPath;",vertex:"vCover = aCover; vCoverX = aCoverX; vPath = aPath;",normal:`vec3 almGv = (viewMatrix * vec4(almGw.x, 0.0, almGw.y, 0.0)).xyz;
vec3 almGn = normal - almGv;
float almGl = length(almGn);
normal = (almGl > 1e-6 && !(isnan(almGl) || isinf(almGl))) ? almGn / almGl : normal;`,fragmentHead:`varying float vCover; varying float vCoverX; varying float vPath; uniform float uExplore;
// almondLand: wind-combed grass grain (two octaves; the fine one is faded by the pixel footprint)
float almGrain(vec2 q, float w2){ return almNoise(q * vec2(3.0, 22.0)) * 0.6 + mix(0.5, almNoise(q * vec2(7.0, 47.0) + 3.7), w2) * 0.4; }`,color:`
float almDist = length(vHzW - cameraPosition);
float almNear = 1.0 - smoothstep(25.0, 95.0, almDist);
// explore only: petal carpet under the trees that regrow around the walker (uExplore = 0 keeps the main view unchanged)
float almCv = max(vCover, vCoverX * uExplore * (1.0 - smoothstep(70.0, 92.0, almDist)));
float almN1 = almFbm(vHzW.xz * 0.35);
diffuseColor.rgb *= 0.8 + 0.4 * almN1;
diffuseColor.rgb *= mix(1.0, 0.82 + 0.36 * almNoise(vHzW.xz * 4.0), almNear);
float almPw = vPath + (almNoise(vHzW.xz * 0.9) - 0.5) * 0.006;
float almPath = (1.0 - smoothstep(0.0045, 0.012, abs(almPw))) * (1.0 - smoothstep(0.3, 0.75, almCv)) * smoothstep(0.35, 0.7, vHzW.y);
float almRut = 1.0 - smoothstep(0.0006, 0.0018, abs(abs(almPw) - 0.0042));
vec3 almDirt = vec3(0.45, 0.39, 0.3) * (0.78 + 0.34 * almNoise(vHzW.xz * 5.0)) * (1.0 - 0.18 * almRut);
almDirt = mix(almDirt, vec3(0.62, 0.58, 0.5), step(0.94, almHash(floor(vHzW.xz * 9.0))) * 0.6 * almNear);
diffuseColor.rgb = mix(diffuseColor.rgb, almDirt, almPath * 0.82);
// ---- almondLand: near-field ground detail. Fades with distance and with the pixel footprint
// (no shimmer); multiplicative terms average to about 1 so the ground does not get brighter.
vec2 almP = vHzW.xz;
vec2 almGw = vec2(0.0);
float almPx = max(length(fwidth(almP)), 1e-5);
vec3 almWn = inverseTransformDirection(normalize(vNormal), viewMatrix);
float almLand = smoothstep(0.1, 0.42, vHzW.y);
float almFine = 1.0 - smoothstep(10.0, 48.0, almDist);
float almOpen = almLand * (1.0 - almPath) * (1.0 - smoothstep(0.3, 0.75, almCv));
// macro tint: sun-warmed yellow-green swells, cool lush hollows (30-60 m)
float almM = almFbm(almP * 0.03 + vec2(7.0, 3.0));
diffuseColor.rgb *= mix(vec3(1.0), mix(vec3(0.9, 1.0, 0.93), vec3(1.04, 1.0, 0.85), smoothstep(0.3, 0.72, almM)), almOpen);
// clover / low herb cushions (darker, bluer green) and wind-dried straw
float almCl = smoothstep(0.6, 0.78, almNoise(almP * 0.55 + 11.0) * 0.65 + almNoise(almP * 2.6 + 4.0) * 0.35);
diffuseColor.rgb *= mix(vec3(1.0), vec3(0.8, 0.93, 0.78), almCl * almOpen * 0.8);
// slopes of the hills: thinner sward, a touch of earth
float almSl = smoothstep(0.16, 0.34, length(almWn.xz) + (almNoise(almP * 0.9) - 0.5) * 0.1) * almLand;
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.13, 0.09) * (0.8 + 0.4 * almNoise(almP * 3.0)), almSl * 0.35);
// moss carpet in the damp shade under the old trees (petal carpet is laid over it later)
float almMs = smoothstep(0.12, 0.45, almCv) * almLand * (1.0 - almPath) * smoothstep(0.35, 0.65, almNoise(almP * 1.1 + 2.0));
diffuseColor.rgb *= mix(vec3(1.0), vec3(0.74, 0.9, 0.62), almMs * 0.6);
vec2 almWd = vec2(0.5392, 0.8422);
vec2 almQ = vec2(dot(almP, almWd), dot(almP, vec2(-almWd.y, almWd.x)));
float almAa1 = clamp(1.5 - almPx * 25.0, 0.0, 1.0);
float almAa2 = clamp(1.5 - almPx * 60.0, 0.0, 1.0);
float almShB = smoothstep(-0.25, 0.02, vHzW.y) * (1.0 - smoothstep(0.14, 0.5, vHzW.y + (almNoise(almP * 0.8) - 0.5) * 0.2));
float almPw2 = clamp(max(almShB, almPath * 0.85), 0.0, 1.0);
if (almDist < 50.0) {
  float almGk = almOpen * almFine * almAa1;
  float almGr = almGrain(almQ, almAa2);
  diffuseColor.rgb *= mix(1.0, 0.8 + 0.38 * almGr, almGk);
  float almStraw = smoothstep(0.72, 0.92, almNoise(almQ * vec2(0.9, 5.0) + 5.0)) * almGk;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.17, 0.08), almStraw * 0.35);
  if (almGk > 0.001) {
    float almE = 0.02;
    vec2 almGq = vec2(almGrain(almQ + vec2(almE, 0.0), almAa2) - almGr, almGrain(almQ + vec2(0.0, almE), almAa2) - almGr) / almE;
    almGw += (almGq.x * almWd + almGq.y * vec2(-almWd.y, almWd.x)) * 0.012 * almGk;
  }
  // gravel and pebbles on the shore band and in the path (two sizes, each a domed ellipse)
  if (almPw2 > 0.01) {
    for (int almK = 0; almK < 2; almK++) {
      float almSc = almK == 0 ? 2.3 : 7.0;
      vec2 almC = almP * almSc + float(almK) * 17.3;
      vec2 almI = floor(almC); vec2 almF = fract(almC) - 0.5;
      vec2 almO = (vec2(almHash(almI + 1.3), almHash(almI + 8.1)) - 0.5) * 0.36;
      float almR = (almK == 0 ? 0.2 : 0.24) + 0.16 * almHash(almI + 4.7);
      vec2 almD = (almF - almO) / almR;
      almD.y *= 1.0 + 0.6 * almHash(almI + 3.3);
      float almL = length(almD);
      float almOn = step(almHash(almI + 2.9), (almK == 0 ? 0.28 : 0.6) * almPw2);
      float almAaP = clamp(1.5 - almPx * almSc * 1.2, 0.0, 1.0);
      float almPm = (1.0 - smoothstep(0.78, 1.0, almL)) * almOn * almAaP;
      vec3 almPcol = mix(vec3(0.24, 0.22, 0.19), vec3(0.3, 0.25, 0.17), almHash(almI + 6.6)) * (0.6 + 0.5 * almHash(almI + 9.2));
      float almDome = sqrt(max(1.0 - almL * almL, 0.0));
      diffuseColor.rgb *= 1.0 - 0.28 * almOn * almAaP * smoothstep(0.8, 1.0, almL) * (1.0 - smoothstep(1.0, 1.35, almL));
      diffuseColor.rgb = mix(diffuseColor.rgb, almPcol * (0.72 + 0.28 * almDome), almPm);
      almGw -= almD / max(almDome, 0.3) * almPm * 0.45;
    }
  }
}
float almPc = almCv * smoothstep(0.32, 0.62, almNoise(vHzW.xz * 1.7) * 0.55 + almNoise(vHzW.xz * 7.0) * 0.45 + almCv * 0.3);
// almondLand: up close the white carpet breaks into single fallen petals (two jittered layers,
// each an oriented ellipse with a pink base); far away it stays the smooth carpet.
float almCarpet = clamp(almPc, 0.0, 1.0) * 0.85;
vec3 almPetC = vec3(0.93, 0.85, 0.86);
if (almDist < 16.0) {
  float almDen = clamp(almCv * 1.1, 0.0, 0.9) + 0.03 * almLand * (1.0 - almPath);
  float almSp = 0.0; vec3 almSpc = vec3(0.0);
  for (int almJ = 0; almJ < 2; almJ++) {
    vec2 almSc2 = almP * 40.0 + float(almJ) * vec2(0.5, 0.37);
    vec2 almSi = floor(almSc2) + float(almJ) * 57.0; vec2 almSf = fract(almSc2) - 0.5;
    float almSa = almHash(almSi + 3.3) * 6.2831853;
    vec2 almSd = almSf - (vec2(almHash(almSi + 1.1), almHash(almSi + 5.7)) - 0.5) * 0.3;
    almSd = vec2(cos(almSa) * almSd.x + sin(almSa) * almSd.y, -sin(almSa) * almSd.x + cos(almSa) * almSd.y);
    float almSe = length(almSd / vec2(0.42, 0.32));
    float almOne = (1.0 - smoothstep(0.75, 1.0, almSe)) * step(almHash(almSi + 7.7), almDen);
    vec3 almOc = mix(vec3(0.93, 0.87, 0.87), vec3(0.86, 0.6, 0.66), (1.0 - smoothstep(-0.7, 0.2, almSd.x / 0.42)) * 0.55) * (0.88 + 0.12 * almHash(almSi + 2.2));
    almSpc = mix(almSpc, almOc, almOne * (1.0 - almSp));
    almSp = max(almSp, almOne);
  }
  float almNearP = clamp(1.6 - almPx * 40.0, 0.0, 1.0) * (1.0 - smoothstep(5.0, 14.0, almDist));
  almPetC = mix(almPetC, almSpc / max(almSp, 0.001), almNearP * step(0.001, almSp));
  almCarpet = mix(almCarpet, almSp * 0.95, almNearP);
}
diffuseColor.rgb = mix(diffuseColor.rgb, almPetC, almCarpet);
float almWf = step(0.962, almHash(floor(vHzW.xz * 5.0))) * almNear * smoothstep(0.5, 1.1, vHzW.y);
diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.95, 0.93, 0.8), vec3(0.92, 0.8, 0.35), almHash(floor(vHzW.xz * 5.0) + 3.0)), almWf * 0.75);
float almWet = 1.0 - smoothstep(0.02, 0.26 + 0.12 * almNoise(vHzW.xz * 0.7), vHzW.y);
diffuseColor.rgb *= 1.0 - 0.24 * almWet;
`});yield 941;const M=new Bt(y,s);return yield 942,M.receiveShadow=!0,yield 943,M.frustumCulled=!1,yield 944,M}function*Is(e){yield 953;const t=150,a=256,i=1.2;yield 954;const l=[],u=[],r=[];yield 955;for(let S=0;S<=t;S++){(++o&1)===0&&(yield 956);const B=i*Math.pow(S/t,.85);(++o&1)===0&&(yield 957);for(let P=0;P<a;P++){(++o&511)===0&&(yield 958);const W=P/a*q;(++o&511)===0&&(yield 959);const C=D.x+Math.cos(W)*D.ax*B,G=D.z+Math.sin(W)*D.az*B;(++o&511)===0&&(yield 960),l.push(C,0,G),(++o&511)===0&&(yield 961),u.push(Math.max(0,-Ge(C,G)))}}yield 964;for(let S=0;S<t;S++)for(let B=0;B<a;B++){(++o&1023)===0&&(yield 965);const P=S*a+B,W=S*a+(B+1)%a,C=P+a,G=W+a;(++o&1023)===0&&(yield 966),r.push(P,W,C,W,G,C)}yield 968;const n=new xt;yield 969,n.setAttribute("position",new ve(l,3)),yield 970,n.setAttribute("aDepth",new ve(u,1)),yield 971,n.setIndex(r),yield 972;const f=new bs(512,512,{type:Al,depthBuffer:!0});yield 973,f.texture.generateMipmaps=!1,yield 974,f.texture.minFilter=Ko,yield 975;const p=new Le;yield 976;const m=yield*_s(u,t,a,i);yield 977;const d=new k0({uniforms:{tReflect:{value:f.texture},uTexMat:{value:p},uReflectOK:{value:0},uTime:X.uTime,uFx:X.uFx,uSunCol:X.uSunCol,uSkyCol:X.uSkyCol,uRipples:X.uRipples,uSwans:X.uSwans,uHaze:X.uHaze,uHazeSun:X.uHazeSun,uSunDir:X.uSunDir,uHazeDensity:X.uHazeDensity,uDeep:{value:new j("#1b4950")},uShallow:{value:new j("#5a654a")},uBed:{value:new j("#57533f")},uAbsorb:{value:new H(.62,.3,.34)},uReflTexel:{value:new xo(1/512,1/512)},uWindBase:X.uWindBase,tWData:{value:m.tex},uWBox:{value:m.box},uGusts:{value:[new Nt(0,0,-100,0),new Nt(0,0,-100,0),new Nt(0,0,-100,0)]},uBoat:{value:new Nt(0,1e3,1,0)},uBoatV:{value:new xo(0,0)},uBoatTr:{value:Array.from({length:12},()=>new Nt(0,0,99,0))},uBoatTrN:{value:0},uBoatTrB:{value:new Nt(0,0,0,0)},uOarP:{value:Array.from({length:8},()=>new Nt(0,0,99,0))},...Ot},vertexShader:`uniform mat4 uTexMat; attribute float aDepth; varying vec4 vRefl; varying vec3 vW; varying float vDepth;
void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vDepth = aDepth; vRefl = uTexMat * vec4(position, 1.0); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform sampler2D tReflect; uniform float uReflectOK; uniform float uTime; uniform float uFx; uniform vec2 uReflTexel; uniform vec2 uWindBase;
uniform vec3 uSunCol; uniform vec3 uSkyCol; uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uBed; uniform vec3 uAbsorb; uniform vec4 uRipples[6]; uniform vec4 uSwans[2];
uniform sampler2D tWData; uniform vec4 uWBox; uniform vec4 uGusts[3]; uniform vec4 uBoat; uniform vec2 uBoatV;
varying vec4 vRefl; varying vec3 vW; varying float vDepth;
#include <packing>
${eo}
${to}
${Dl("")}
vec3 almNoiseD(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f); vec2 du = 6.0 * f * (1.0 - f);
  float a = almHash(i); float b = almHash(i + vec2(1.0, 0.0));
  float c = almHash(i + vec2(0.0, 1.0)); float d = almHash(i + vec2(1.0, 1.0));
  float k = a - b - c + d;
  return vec3(a + (b - a) * u.x + (c - a) * u.y + k * u.x * u.y, du * (vec2(b - a, c - a) + k * u.yx));
}
vec2 almRot(vec2 p, float c, float s){ return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
vec2 almRotT(vec2 g, float c, float s){ return vec2(c * g.x + s * g.y, -s * g.x + c * g.y); }
// lake data map: R depth, G distance to emergent objects, B wind exposure, A reed density
vec4 wData(vec2 p){ return texture2D(tWData, clamp((p - uWBox.xy) * uWBox.zw, vec2(0.0005), vec2(0.9995))); }
// deep water gravity-capillary dispersion  w^2 = g k + (sigma / rho) k^3
float wDisp(float k){ return sqrt(9.81 * k + 0.0000728 * k * k * k); }
// slope of one wind wave train  h = amp * (2 * ((1 + sin th) / 2)^sh - 1), crests sharpen for sh > 1
vec2 wTrain(vec2 p, float t, vec2 dir, float lam, float amp, float sh, float ph){
  float k = 6.2831853 / lam;
  float th = dot(p, dir) * k - wDisp(k) * t + ph;
  float b = max(0.5 + 0.5 * sin(th), 0.0);
  return dir * (amp * k * sh * pow(b + 0.0001, sh - 1.0) * cos(th));
}
vec2 wDir(vec2 wd, vec2 wp, float a){ return wd * cos(a) + wp * sin(a); }
// moving gust fronts from uGusts (angle, -, start fx, amp): a band of darker, rougher water sweeps across the lake at 11 m/s
float wGustFront(vec2 p){
  float s = 0.0;
  for (int i = 0; i < 3; i++) {
    vec4 g = uGusts[i];
    vec2 gd = vec2(cos(g.x), sin(g.x));
    float tl = uFx - g.z - (dot(p, gd) + 90.0) / 11.0;
    if (tl > 0.0 && tl < 7.0) { float e = sin(3.14159265 * tl / 7.0); s += g.w * e * e; }
  }
  return clamp(s, 0.0, 2.5);
}
// Wind sea. Everything travels with the wind (spread +-55 deg) at its own dispersion speed; long trains respond to fetch
// (expo), the short / capillary ones to the local wind (gust patches = cat's paws). Returns the slope, rough = local roughness.
vec2 wWaves(vec2 p, float t, float dist, float expo, float calm, out float rough){
  vec2 wd = uWindBase / max(length(uWindBase), 0.0001); vec2 wp = vec2(-wd.y, wd.x);
  float gm = almNoise(p * 0.03 - wd * t * 0.055) * 0.65 + almNoise(p * 0.071 + vec2(t * 0.013, -t * 0.02)) * 0.35;
  float front = wGustFront(p) * (0.55 + 0.45 * almNoise(p * 0.09 - wd * t * 0.3));
  float gust = mix(0.42, 1.3, smoothstep(0.3, 0.72, gm)) + front * 0.6;
  float longK = mix(0.18, 1.0, expo) * calm;
  float shortK = mix(0.45, 1.0, expo) * calm * gust;
  vec2 g = vec2(0.0);
  g += wTrain(p, t, wDir(wd, wp, -0.25), 4.6, 0.0042, 1.0, 0.0) * longK;
  g += wTrain(p, t, wDir(wd, wp, 0.38), 2.9, 0.0036, 1.0, 1.7) * longK;
  g += wTrain(p, t, wDir(wd, wp, -0.62), 1.75, 0.0031, 1.3, 4.1) * longK;
  g += wTrain(p, t, wDir(wd, wp, 0.14), 1.12, 0.0025, 1.45, 2.3) * mix(longK, shortK, 0.5);
  // noise layers break the periodicity; advected downwind at about 0.6 of their phase speed
  vec3 n1 = almNoiseD(almRot(p - wd * (t * 0.9), 0.8, 0.6) * 0.62);
  g += almRotT(n1.yz, 0.8, 0.6) * (0.62 * 0.024) * mix(longK, shortK, 0.6);
  vec3 n2 = almNoiseD(almRot(p - wDir(wd, wp, 0.3) * (t * 0.6), 0.36, 0.93) * 1.47 + vec2(5.3, 1.7));
  g += almRotT(n2.yz, 0.36, 0.93) * (1.47 * 0.0082) * shortK;
  float fine = 1.0 - smoothstep(14.0, 70.0, dist);
  if (fine > 0.001) {
    g += wTrain(p, t, wDir(wd, wp, 0.78), 0.72, 0.0017, 1.2, 0.6) * shortK * fine;
    g += wTrain(p, t, wDir(wd, wp, -0.96), 0.47, 0.0011, 1.0, 3.3) * shortK * fine;
    vec3 n3 = almNoiseD(almRot(p - wDir(wd, wp, -0.5) * (t * 0.45), -0.5, 0.87) * 3.4);
    g += almRotT(n3.yz, -0.5, 0.87) * (3.4 * 0.0034) * fine * shortK;
    vec3 n4 = almNoiseD(almRot(p - wDir(wd, wp, 0.45) * (t * 0.26), 0.97, -0.24) * 7.9 + vec2(2.1, 8.4));
    g += almRotT(n4.yz, 0.97, -0.24) * (7.9 * 0.001) * fine * shortK;
  }
  rough = clamp((gust - 0.42) / 1.4 * mix(0.4, 1.0, expo) * calm, 0.0, 1.5);
  return g;
}
vec2 almPetalRings(vec2 p, float t){
  vec2 acc = vec2(0.0); float cs = 2.6; vec2 gc = floor(p / cs);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 c = gc + vec2(float(i), float(j));
      float h = almHash(c); float h2 = almHash(c + 3.7);
      vec2 ctr = (c + 0.2 + 0.6 * vec2(h, h2)) * cs;
      float period = 3.5 + 4.0 * h2;
      float age = mod(t + h * 23.0, period);
      vec2 dv = p - ctr; float d = length(dv);
      float w = d - age * 0.42;
      float amp = exp(-age * 1.1) * exp(-w * w * 26.0) * sin(w * 34.0) * step(0.35, almHash(c + 9.1));
      acc += dv / max(d, 0.001) * amp;
    }
  }
  return acc * 0.04;
}
vec2 almondSwanWake(vec2 p, float t){
  vec2 g = vec2(0.0);
  for (int i = 0; i < 2; i++) {
    vec4 s = uSwans[i];
    vec2 dv = p - s.xy;
    float dd = dot(dv, dv);
    if (dd < 900.0) {
      vec2 fw = s.zw;
      vec2 sd = vec2(-fw.y, fw.x);
      float along = -dot(dv, fw);
      float lat = dot(dv, sd);
      float ab = max(along, 0.0);
      float arm = abs(lat) - ab * 0.36;
      float env = exp(-arm * arm * 2.5) * exp(-ab * 0.085) * smoothstep(-0.8, 0.8, along);
      vec2 an = normalize(sd * sign(lat) + fw * 0.36 + vec2(0.0001, 0.0001));
      g += an * cos(along * 5.2 - t * 2.1) * env * 0.022;
      float r = sqrt(dd);
      float rr = r - 0.8;
      g += dv / max(r, 0.001) * exp(-rr * rr * 5.0) * sin(r * 8.0 - t * 2.6) * 0.015;
    }
  }
  return g;
}
vec3 almRefl(vec2 uv){ return texture2D(tReflect, clamp(uv, vec2(0.001), vec2(0.999))).rgb; }
// ---- sun on the water: one energy budget split into a soft road and broken stars.
// Beckmann lobe of the slope distribution (variance grows with gust roughness and with distance, where waves are unresolved)
// gives the long narrow road under the low sun. Inside it the energy is concentrated into sparse twinkling facets
// (about 1/3 of the road stays as a soft base, the rest is redistributed into the stars, so the road is not brighter). Star cells are stretched along the view so they stay ~round on screen.
float wStars(vec2 p, vec3 V, float cs, float t, float seed){
  vec2 vd = V.xz / max(length(V.xz), 0.0001); vec2 vp = vec2(-vd.y, vd.x);
  float sq = clamp(abs(V.y) * 2.2, 0.12, 1.0);
  vec2 q = vec2(dot(p, vd) * sq, dot(p, vp)) / cs;
  vec2 ci = floor(q); vec2 f = q - ci;
  float h1 = almHash(ci + seed); float h2 = almHash(ci + seed + 17.3); float h3 = almHash(ci + seed + 41.9);
  vec2 c = vec2(0.25) + 0.5 * vec2(h2, h3);
  float pix = max(length(fwidth(q)), 0.0001);
  float r = clamp(pix * 0.9, 0.16, 0.48);
  float m = 1.0 - smoothstep(r * 0.25, r, length(f - c));
  float on = smoothstep(0.2, 1.0, sin(t * (4.0 + 8.0 * h1) + h2 * 60.0));
  float live = step(0.3, h1);
  // peak ~20 x the road; star area shrinks back to the 0.16 cell footprint when far cells grow to the pixel size
  float e = 0.0256 / (r * r);
  return m * on * live * e * 20.0;
}
vec3 wGlint(vec3 N, vec3 V, vec2 p, float dist, float rough, float lod, float vis, float t){
  vec3 H = uSunDir + V; H /= max(length(H), 0.0001);
  float nh = clamp(dot(N, H), 0.0001, 1.0); float vh = clamp(dot(V, H), 0.0, 1.0);
  float ndv = clamp(dot(N, V), 0.04, 1.0);
  float Fh = 0.02 + 0.98 * pow(1.0 - vh, 5.0);
  float m2 = 0.0011 + rough * 0.0018 + (1.0 - lod) * 0.0022;
  float c2 = nh * nh; float tan2 = (1.0 - c2) / c2;
  float D = exp(-tan2 / m2) / (3.14159265 * m2 * c2 * c2);
  float road = D * Fh / (4.0 * ndv) * 0.0021;
  float spNear = 1.0 - smoothstep(22.0, 80.0, dist);
  float st = wStars(p, V, 0.16, t, 3.1) * (1.0 - smoothstep(9.0, 28.0, dist));
  st += wStars(p, V, 0.55, t * 0.8, 9.7) * smoothstep(6.0, 18.0, dist) * (1.0 - smoothstep(45.0, 95.0, dist));
  float broken = mix(1.0, 0.35 + 0.65 * st, spNear * 0.85);
  // resolved facets: the geometric normal itself hits the half vector (sharp, close range)
  float facet = pow(nh, 2200.0) * 1.6 * lod * (1.0 - smoothstep(30.0, 70.0, dist));
  float gl = (road * broken + facet * Fh * 4.0) * vis;
  return uSunCol * clamp(gl, 0.0, 2.6);
}
// ---- shore: wind waves that reach the shallows refract until their crests follow the depth contours
// (phase ~ sqrt(depth): shallow-water speed sqrt(g h)), shorten and steepen (Green's law H ~ h^-1/4), break up along the crest,
// and are strongest on the shore the wind blows onto. crest = crest-ness for foam; shoreN points to deeper water.
vec2 wShoreWaves(vec2 p, float dT, vec2 gD, float t, float expo, out float crest, out float shoreFace){
  vec2 wd = uWindBase / max(length(uWindBase), 0.0001);
  float gl = length(gD); vec2 n = gD / max(gl, 0.0001);
  shoreFace = clamp(0.5 - 0.5 * dot(n, wd), 0.0, 1.0);
  float sq = sqrt(max(dT, 0.0));
  float ph = sq * 28.0;
  float tang = dot(p, vec2(-n.y, n.x));
  float brk = 0.55 + 0.45 * almNoise(vec2(tang * 0.3, sq * 2.0 - t * 0.07));
  float th = ph + 3.6959914 * t + almNoise(vec2(tang * 0.05, 1.3)) * 6.2831853;
  float env = smoothstep(0.012, 0.07, dT) * (1.0 - smoothstep(0.3, 0.85, dT)) * step(0.0005, gl);
  float shoal = pow(max(dT, 0.03) / 0.3, -0.25);
  float amp = 0.0055 * env * shoal * mix(0.2, 1.0, shoreFace) * mix(0.5, 1.0, expo) * brk;
  float dph = min(14.0 / max(sq, 0.06) * gl, 12.0);
  float b = max(0.5 + 0.5 * sin(th), 0.0);
  crest = pow(b + 0.0001, 3.0) * env * shoreFace * brk;
  return n * (amp * 1.8 * pow(b + 0.0001, 0.8) * cos(th) * dph);
}
// ---- emergent objects (pier posts, rocks, reed clumps): small rings that the bobbing and the breeze send out, stronger on the
// upwind face where the wind sea is reflected; a little turbulent wash just downwind. The calm lee itself lives in the data map.
vec2 wObjects(vec2 p, float dO, vec2 gO, float t, float expo){
  vec2 wd = uWindBase / max(length(uWindBase), 0.0001);
  float go = length(gO); vec2 n = gO / max(go, 0.0001);
  float up = clamp(-dot(n, wd), 0.0, 1.0);
  float env = exp(-dO * 1.3) * smoothstep(0.02, 0.12, dO) * step(0.0005, go) * (1.0 - step(7.5, dO));
  float k = 17.95;
  float th = dO * k - wDisp(k) * t * 0.55 + almNoise(p * 0.7) * 2.0;
  vec2 g = n * (cos(th) * 0.0011 * k * env * (0.3 + 0.7 * up) * mix(0.5, 1.0, expo));
  float down = clamp(dot(n, wd), 0.0, 1.0) * exp(-dO * 1.6) * step(0.0005, go);
  vec3 tb = almNoiseD((p - wd * t * 0.5) * 5.0);
  g += tb.yz * (5.0 * 0.0016) * down;
  return g;
}
// sand bed near the shore: ripple marks parallel to the contours, pebbles, darker silt in the hollows
vec3 wBedDetail(vec3 bed, vec2 bq, float dT, float lod){
  float sq = sqrt(max(dT, 0.0));
  float rip = sin(sq * 210.0 + almNoise(bq * 0.8) * 4.0);
  float near = (1.0 - smoothstep(0.08, 1.1, dT)) * lod;
  bed *= 1.0 + rip * 0.07 * near;
  vec2 ci = floor(bq * 7.0); vec2 f = fract(bq * 7.0) - 0.5;
  float h = almHash(ci + 4.2);
  float peb = (1.0 - smoothstep(0.18, 0.34, length(f + (vec2(almHash(ci + 1.7), almHash(ci + 8.3)) - 0.5) * 0.3))) * step(0.72, h);
  bed = mix(bed, bed * mix(0.6, 1.35, almHash(ci + 2.9)), peb * near * 0.8);
  return bed;
}
${qs}
// ---- the rowing boat (uBoat = x, z, hull axis; uBoatV = signed speed along the axis m/s, hull origin height).
// Hull plan and waterline width use the same formulas as hullGeometry (length 4, beam 1.36), so the water is cut exactly
// inside the waterline and the boat no longer looks swamped. Around it: bobbing rings, a Kelvin wake (19.5 deg arms,
// stationary in the boat frame, transverse wavelength 2 pi v^2 / g), a small bow wave and stern wash.
float wHullHalf(float lx, float yB){
  float tt = clamp(lx / 4.0 + 0.5, 0.0, 1.0);
  float bow = smoothstep(0.55, 1.0, tt);
  float halfW = 0.68 * pow(max(sin(3.14159265 * (0.14 + 0.86 * tt)), 0.0) + 0.0001, 0.62);
  float top = 0.15 + 0.2 * bow * bow; float dep = 0.55 * (0.82 + 0.18 * sin(3.14159265 * tt));
  float sn = pow(clamp((top + yB) / dep, 0.0, 1.0) + 0.0001, 1.6666667);
  return halfW * sqrt(max(1.0 - sn * sn, 0.0));
}
vec2 wBoat(vec2 p, float t, out float inside, out float dHull){
  inside = 0.0; dHull = 99.0;
  vec2 gw = wWake(p, t) + wOar(p);
  vec2 ax = uBoat.zw; vec2 sd = vec2(-ax.y, ax.x);
  vec2 dv = p - uBoat.xy; float lx = dot(dv, ax); float lz = dot(dv, sd);
  if (abs(lx) > 30.0 || abs(lz) > 30.0) return gw;
  float ww = wHullHalf(clamp(lx, -2.0, 2.0), uBoatV.y);
  if (abs(lx) < 1.98 && abs(lz) < ww * 0.96) inside = 1.0;
  // approximate distance to the waterline outline (capsule-like blend of the side and the ends)
  float dSide = abs(lz) - ww; float dEnd = abs(lx) - 2.0;
  dHull = length(max(vec2(dEnd, dSide), vec2(0.0))) + min(max(dEnd, dSide), 0.0);
  vec2 n = normalize(ax * (step(0.0, dEnd) * sign(lx) * max(dEnd, 0.0) + 0.0001) + sd * sign(lz + 0.0001) * max(dSide, 0.02));
  float dh = max(dHull, 0.0);
  vec2 g = n * cos(dh * 9.0 - t * 5.4) * exp(-dh * 0.7) * smoothstep(-0.02, 0.1, dHull) * 0.009;
  float v = uBoatV.x; float sp = abs(v);
  if (sp > 0.04) {
    // bow wave pushed ahead and to the sides, and a cushion of white water at the stem (live speed; the wake is wWake)
    float dirS = v >= 0.0 ? 1.0 : -1.0;
    float amt = clamp(sp * 0.8, 0.0, 1.3);
    float ahead = lx * dirS - 1.6;
    g += n * exp(-dh * 3.0) * smoothstep(-1.0, 0.4, ahead) * amt * 0.03;
    wBoatFm += exp(-dh * 5.0) * smoothstep(0.0, 0.5, ahead) * clamp(sp - 0.3, 0.0, 1.0) * 0.35;
  }
  g += gw;
  return g;
}
// ---- floating petals. Wind piles them into windrows (Langmuir lines parallel to the wind, ~7 m apart, meandering and broken),
// rafts on the lee shore and in the reeds; elsewhere a sparse scatter. Petal-laden slicks also damp the short ripples.
float wSlick(vec2 p, float t, float dT, float shoreFace, float reed){
  vec2 wd = uWindBase / max(length(uWindBase), 0.0001); vec2 wp = vec2(-wd.y, wd.x);
  float across = dot(p, wp) + (almNoise(p * 0.05 + 3.0) - 0.5) * 6.0;
  float along = dot(p, wd);
  float row = 1.0 - abs(fract(across / 7.0) * 2.0 - 1.0);
  row = smoothstep(0.84, 0.98, row) * smoothstep(0.35, 0.7, almNoise(vec2(along * 0.08 - t * 0.02, across * 0.3)));
  float raft = (1.0 - smoothstep(0.06, 0.55, dT)) * smoothstep(0.35, 0.8, shoreFace) * smoothstep(0.3, 0.65, almNoise(p * 0.4 + 7.0));
  return clamp(row * 0.7 + raft + reed * 0.45, 0.0, 1.0) * smoothstep(0.004, 0.02, dT);
}
// one layer of petals in world cells of size cs; returns coverage (anti-aliased, fading to the mean coverage once the
// petal is smaller than a pixel) and the petal tint in tint
float wPetalLayer(vec2 q, float cs, float prob, float pix, float seed, out float tint){
  vec2 ci = floor(q / cs); vec2 f = q / cs - ci;
  float h1 = almHash(ci + seed); tint = almHash(ci + seed + 5.3);
  float L = 0.0125 * (0.8 + 0.4 * tint);
  float meanCov = prob * 2.36 * L * L / (cs * cs);
  float far = smoothstep(0.6 * L, 2.5 * L, pix);
  float shape = 0.0;
  if (h1 < prob && far < 0.999) {
    vec2 c = vec2(0.3) + 0.4 * vec2(almHash(ci + seed + 1.7), almHash(ci + seed + 9.1));
    float a = h1 * 40.0; float ca = cos(a); float sa = sin(a);
    vec2 d = (f - c) * cs; d = vec2(ca * d.x + sa * d.y, -sa * d.x + ca * d.y);
    vec2 e = d / vec2(L, L * 0.72);
    e.y *= 1.0 + 0.35 * clamp(e.x, -1.0, 1.0);
    float notch = 0.18 * (1.0 - smoothstep(0.0, 0.25, abs(e.y))) * step(0.6, e.x);
    float sd = (length(e) - 1.0 + notch) * L * 0.72;
    shape = 1.0 - smoothstep(-pix * 0.5, pix * 0.5, sd);
  }
  return mix(shape, meanCov, far);
}
vec4 wPetals(vec2 p, float t, float slick, float pix, float sunVis){
  vec2 wd = uWindBase / max(length(uWindBase), 0.0001);
  vec2 q = p - wd * (t * 0.05) + vec2(sin(t * 0.07 + p.y * 0.2), cos(t * 0.06 + p.x * 0.2)) * 0.15;
  float t1; float t2;
  float c1 = wPetalLayer(q, 0.42, 0.05 + 0.25 * slick, pix, 13.1, t1);
  float c2 = wPetalLayer(q + vec2(3.1, 7.7), 0.1, 0.8 * slick, pix, 29.7, t2);
  float cov = clamp(c1 + c2 * (1.0 - c1), 0.0, 1.0);
  float tint = mix(t1, t2, c2 / max(c1 + c2, 0.0001));
  vec3 base = mix(vec3(0.97, 0.94, 0.93), vec3(0.93, 0.7, 0.76), tint * 0.7);
  vec3 lit = base * (uSkyCol * 1.0 + uSunCol * (max(uSunDir.y, 0.0) * 0.75 * mix(0.25, 1.0, sunVis))) * 0.9;
  return vec4(lit, cov * 0.92);
}
void main(){
  vec3 V = cameraPosition - vW; float dist = length(V); V /= max(dist, 0.0001);
  float lod = 1.0 - smoothstep(30.0, 160.0, dist);
  float depth = max(vDepth, 0.0);
  float shore = smoothstep(0.0, 0.45, depth);
  // the boat: no water inside its waterline (the hull interior shows instead of a flooded boat)
  float bIn; float bD;
  vec2 gB = wBoat(vW.xz, uTime, bIn, bD);
  if (bIn > 0.5) discard;
  vec4 wdat = wData(vW.xz);
  float expo = clamp(wdat.b, 0.0, 1.0);
  float reed = clamp(wdat.a, 0.0, 1.0);
  // bottom friction: long waves die in the shallows, the reed beds damp everything
  float calm = mix(0.3, 1.0, smoothstep(0.02, 0.6, depth)) * (1.0 - 0.7 * reed);
  float rough;
  // sun visibility from almondLight's shadow map: tree shadows on the lake kill the glints and dim the sunlit bed
  float sunVis = almLSunVis(vW + uSunDir * 0.05);
  float glintVis = sunVis;
  vec2 g = wWaves(vW.xz, uTime, dist, expo, calm, rough) * mix(0.4, 1.0, lod);
  vec4 wdx = wData(vW.xz + vec2(0.5, 0.0)); vec4 wdz = wData(vW.xz + vec2(0.0, 0.5));
  vec2 gD = vec2(wdx.r - wdat.r, wdz.r - wdat.r) * 2.0;
  vec2 gO = vec2(wdx.g - wdat.g, wdz.g - wdat.g) * 2.0;
  float crest = 0.0; float shoreFace = 0.0;
  float nearK = 1.0 - smoothstep(45.0, 110.0, dist);
  if (nearK > 0.001) g += wShoreWaves(vW.xz, wdat.r, gD, uTime, expo, crest, shoreFace) * nearK;
  //@SHORE_GRAD@
  g += almPetalRings(vW.xz, uTime) * (1.0 - smoothstep(16.0, 55.0, dist));
  g += almondSwanWake(vW.xz, uTime) * (1.0 - smoothstep(70.0, 170.0, dist));
  for (int i = 0; i < 6; i++) {
    vec4 r = uRipples[i];
    float age = uFx - r.z;
    if (age > 0.0 && age < 10.0) {
      vec2 dv = vW.xz - r.xy; float d = length(dv);
      float w = d - age * 2.6;
      float amp = r.w * exp(-age * 0.42) * exp(-w * w * 0.3) * sin(w * 3.2);
      g += dv / max(d, 0.001) * amp * 0.08;
    }
  }
  float objK = 1.0 - smoothstep(35.0, 80.0, dist);
  if (objK > 0.001) g += wObjects(vW.xz, wdat.g, gO, uTime, expo) * objK;
  g += gB * (1.0 - smoothstep(60.0, 140.0, dist));
  // petal-laden slicks (windrows, lee-shore rafts, reeds) damp the short ripples
  float slick = wSlick(vW.xz, uTime, wdat.r, shoreFace, reed) * (1.0 - smoothstep(60.0, 120.0, dist));
  g *= 1.0 - 0.35 * slick;
  //@OBJ_GRAD@
  g *= mix(0.45, 1.0, shore);
  g = clamp(g, vec2(-0.6), vec2(0.6));
  vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  // Schlick Fresnel, F0 = 0.02 for water. Far away the unresolved slopes average the mirror down a little (no white horizon).
  float fres = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);
  fres *= mix(1.0, 0.86, smoothstep(40.0, 220.0, dist));
  // reflection: slope pushed into view space distorts the mirror; the 5-tap kernel widens (mostly vertically) with
  // roughness and distance, so gust patches blur the trees while sheltered water stays crisp. Same RT, same 5 taps.
  float rw = abs(vRefl.w) < 0.0001 ? 0.0001 : vRefl.w;
  vec2 rbase = vRefl.xy / rw;
  vec2 vOff = (viewMatrix * vec4(g.x, 0.0, g.y, 0.0)).xy;
  vec2 ruv = rbase + vOff * (0.02 + 1.1 / (dist + 8.0));
  float spread = 1.15 + 1.6 * rough + 1.2 * (1.0 - lod);
  vec2 tx = uReflTexel * spread;
  vec3 rs = almRefl(ruv) * 0.36;
  rs += almRefl(ruv + vec2(0.6, 1.9) * tx) * 0.16;
  rs += almRefl(ruv + vec2(-0.6, -1.9) * tx) * 0.16;
  rs += almRefl(ruv + vec2(-1.1, 0.7) * tx) * 0.16;
  rs += almRefl(ruv + vec2(1.1, -0.7) * tx) * 0.16;
  vec3 skyGuess = mix(uSkyCol * 1.6, uHaze, 0.5);
  vec3 refl = mix(skyGuess, min(rs, vec3(6.0)), uReflectOK);
  // cat's paws: rough patches mirror a wider, higher (darker, bluer) cone of sky -> the dark wind streaks seen on lakes
  float paw = smoothstep(0.35, 1.1, rough) * lod;
  refl = mix(refl, uSkyCol * 1.22 + uHaze * 0.08, paw * 0.32);
  // water body: Beer-Lambert along the refracted path; the shallows are clearer (less suspended matter) and show the bed
  float ct = sqrt(max(1.0 - (1.0 - ndv * ndv) / 1.7689, 0.0));
  float path = depth * (1.0 + 1.0 / max(ct, 0.25));
  vec3 trans = exp(-uAbsorb * mix(0.62, 1.0, smoothstep(0.15, 1.6, depth)) * path);
  vec2 bq = vW.xz - V.xz * (depth / (1.33 * max(ct, 0.25))) + g * depth * 4.0;
  vec3 bed = uBed * (0.75 + 0.5 * almFbm(bq * 0.45));
  bed = wBedDetail(bed, bq, wdat.r, lod);
  //@BED@
  bed = mix(bed, uShallow, smoothstep(0.2, 1.4, depth) * 0.6);
  float c1 = almNoise(bq * 1.6 + vec2(uTime * 0.21, uTime * 0.13));
  float c2 = almNoise(bq * 2.3 - vec2(uTime * 0.17, -uTime * 0.11) + 7.3);
  float caus = pow(clamp(1.0 - abs(c1 - c2) * 3.2, 0.0, 1.0), 4.0);
  caus *= (1.0 - smoothstep(0.3, 2.2, depth)) * smoothstep(0.02, 0.18, depth) * lod * mix(0.6, 1.0, expo);
  vec3 bedLit = bed * (uSkyCol * 0.55 + uSunCol * (0.24 + caus * 0.4) * mix(0.3, 1.0, sunVis));
  vec3 scatter = uDeep * (uSkyCol * 0.9 + uSunCol * 0.2);
  // light through thin wave crests when looking towards the sun: a faint green-gold glow on the backs of the waves
  float toSun = clamp(dot(-V.xz, normalize(uSunDir.xz + vec2(0.0001))), 0.0, 1.0);
  float crestT = clamp(dot(g, normalize(-V.xz + vec2(0.0001))) * 6.0, 0.0, 1.0);
  scatter += uDeep * uSunCol * (toSun * toSun * crestT * 0.55 * lod * sunVis);
  vec3 body = bedLit * trans + scatter * (1.0 - trans);
  // the submerged part of the hull seen through the surface (refracted lookup ~0.12 m down), tinted by the water above it
  if (bD < 3.0) {
    vec2 hq = vW.xz - V.xz * (0.12 / (1.33 * max(ct, 0.25))) + g * 0.4 - uBoat.xy;
    float hlx = dot(hq, uBoat.zw); float hlz = dot(hq, vec2(-uBoat.w, uBoat.z));
    float hw = wHullHalf(clamp(hlx, -2.0, 2.0), uBoatV.y + 0.12);
    float hs = (1.0 - smoothstep(1.8, 1.98, abs(hlx))) * (1.0 - smoothstep(0.85, 1.0, abs(hlz) / max(hw, 0.01)));
    vec3 hullC = vec3(0.23, 0.13, 0.1) * (uSkyCol * 0.6 + uSunCol * 0.18 * sunVis);
    vec3 tr2 = exp(-uAbsorb * 0.3);
    body = mix(body, hullC * tr2 + scatter * (1.0 - tr2), hs * 0.85);
  }
  // soft waterline: the thin film fades the mirror in over about a metre of bank, no hard edge
  float film = smoothstep(0.0, 0.35, depth + (almNoise(vW.xz * 1.3) - 0.5) * 0.08);
  vec3 col = mix(body, refl * 0.96, fres * mix(0.18, 1.0, film));
  // floating petals sit on the surface: they hide the mirror and the glints under them
  float pix = max(length(fwidth(vW.xz)), 0.0005);
  vec4 pet = vec4(0.0);
  if (dist < 70.0) { pet = wPetals(vW.xz, uTime, slick, pix, sunVis); pet.a *= 1.0 - smoothstep(45.0, 70.0, dist); }
  col = mix(col, pet.rgb, pet.a);
  glintVis *= (1.0 - pet.a) * (1.0 - 0.3 * slick);
  //@SURFACE@
  // sun glints (shared light colour uSunCol owned by almondLight)
  col += wGlint(N, V, vW.xz + g * 14.0, dist, rough, lod, film * glintVis, uTime);
  // swash: the waterline breathes with the arriving crests (same 1.7 s period and phase as the wet film on the bank)
  float swT = uTime * 3.6959914 + almNoise(vW.xz * 0.35) * 6.2831853;
  float lap = depth - (0.03 - 0.022 * sin(swT) * mix(0.4, 1.0, shoreFace));
  // foam: a thin broken bubble line at the swash edge, lace left by each crest, and residue that drifts along the shore
  // (longshore return flow, direction set by the wind), plus a few bubbles at the foot of posts and rocks
  vec2 tn = normalize(vec2(-gD.y, gD.x) + vec2(0.00001, 0.0));
  float lsd = dot(tn, uWindBase) >= 0.0 ? 1.0 : -1.0;
  vec2 fp = vW.xz - tn * (lsd * uTime * 0.12);
  float bub = almNoise(fp * 9.0) * 0.6 + almNoise(fp * 23.0 + 3.1) * 0.4;
  float edge = exp(-lap * lap * 2200.0) * smoothstep(0.35, 0.65, bub);
  float lace = crest * smoothstep(0.5, 0.8, almNoise(fp * 3.2) * 0.55 + bub * 0.45);
  float resid = smoothstep(0.62, 0.85, almNoise(fp * 1.7 + 5.0) * 0.6 + bub * 0.4) * (1.0 - smoothstep(0.05, 0.4, depth)) * shoreFace;
  float objF = exp(-wdat.g * 4.0) * smoothstep(0.55, 0.8, bub) * 0.6 * (1.0 - 0.6 * reed);
  // boat: contact foam along the waterline, a little white water at the bow and in the stern wash when rowing
  float bdh = max(bD, 0.0);
  float boatF = exp(-bdh * 7.0) * smoothstep(0.4, 0.75, bub) * (0.35 + 0.5 * clamp(abs(uBoatV.x), 0.0, 1.0)) + clamp(wBoatFm, 0.0, 0.6);
  col *= 1.0 - 0.22 * exp(-bdh * 16.0) * step(bD, 30.0);
  float foam = clamp(edge * 0.7 + lace * 0.5 + resid * 0.18 + objF + boatF, 0.0, 0.6) * mix(0.35, 1.0, lod) * smoothstep(0.0, 0.01, depth);
  vec3 foamCol = (uSkyCol * 1.05 + uSunCol * (0.3 + 0.25 * toSun)) * 0.85;
  col = mix(col, foamCol, foam);
  //@FOAM@
  col = almondHaze(col, vW);
  if (any(isnan(col)) || any(isinf(col))) col = vec3(0.0);
  gl_FragColor = vec4(clamp(col, 0.0, 16.0), 1.0);
}`});yield 1417;const c=new Bt(n,d);yield 1418,c.frustumCulled=!1,yield 1419;const x=new Bl;yield 1420;const w=new Ms,v=new Nt,b=new Nt;yield 1421;const h=new H(0,1,0),g=new H,A=new H;yield 1422;const F=new H,y=new Le,s=new H,M=new H;yield 1423;const k=new xo;return yield 1424,c.onBeforeRender=(S,B,P)=>{const W=c.userData.boat;if(W){const $e=Number.isFinite(W.rotation.y)?W.rotation.y:0,U=W.position.x,re=W.position.z;Number.isFinite(U+re)&&d.uniforms.uBoat.value.set(U,re,Math.cos($e),-Math.sin($e));const K=W.userData.wV,O=W.position.y;d.uniforms.uBoatV.value.set(Number.isFinite(K)?K:0,Number.isFinite(O)?O:_o.y)}if(!P.isPerspectiveCamera||(g.setFromMatrixPosition(c.matrixWorld),A.setFromMatrixPosition(P.matrixWorld),M.subVectors(g,A),M.dot(h)>0))return;M.reflect(h).negate().add(g),y.extractRotation(P.matrixWorld),F.set(0,0,-1).applyMatrix4(y).add(A),s.subVectors(g,F).reflect(h).negate().add(g),x.position.copy(M),x.up.set(0,1,0).applyMatrix4(y).reflect(h),x.lookAt(s),x.far=P.far,x.updateMatrixWorld(),x.projectionMatrix.copy(P.projectionMatrix),p.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),p.multiply(x.projectionMatrix).multiply(x.matrixWorldInverse).multiply(c.matrixWorld),w.setFromNormalAndCoplanarPoint(h,g).applyMatrix4(x.matrixWorldInverse),v.set(w.normal.x,w.normal.y,w.normal.z,w.constant);const C=x.projectionMatrix.elements;b.x=(Math.sign(v.x)+C[8])/C[0],b.y=(Math.sign(v.y)+C[9])/C[5],b.z=-1,b.w=(1+C[10])/C[14],v.multiplyScalar(2/v.dot(b)),C[2]=v.x,C[6]=v.y,C[10]=v.z+1,C[14]=v.w,x.projectionMatrixInverse.copy(x.projectionMatrix).invert(),S.getDrawingBufferSize(k);const G=Math.max(64,Math.round(k.x*.5)),L=Math.max(64,Math.round(k.y*.5));(f.width!==G||f.height!==L)&&f.setSize(G,L),d.uniforms.uReflTexel.value.set(1/G,1/L),c.visible=!1;const $=[];for(const $e of e)$e.visible&&($e.visible=!1,$.push($e));const ee=S.getRenderTarget(),me=S.xr.enabled,be=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(f),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),y0.reflect=!0;try{S.render(B,x)}finally{y0.reflect=!1}S.xr.enabled=me,S.shadowMap.autoUpdate=be,S.setRenderTarget(ee);const Re=P.viewport;Re!==void 0&&S.state.viewport(Re);for(const $e of $)$e.visible=!0;c.visible=!0,d.uniforms.uReflectOK.value=1},yield 1484,c.userData.rt=f,yield 1485,c.userData.waterTex=m.tex,yield 1485,c.userData.waterData=m,yield 1486,c}function*_s(e,t,a,i){yield 1496;const l=384,u=D.x-D.ax*i,r=D.z-D.az*i;yield 1497;const n=2*D.ax*i/l,f=2*D.az*i/l;yield 1498;const p=(y,s)=>{const M=(y-D.x)/D.ax,k=(s-D.z)/D.az,S=Math.hypot(M,k);if(!(S<i*.999))return 0;const B=t*Math.pow(S/i,1/.85);let P=Math.atan2(k,M);P<0&&(P+=q);const W=P/q*a,C=Math.min(t-1,Math.floor(B)),G=Math.min(1,B-C),L=Math.floor(W),$=W-L,ee=L%a,me=(ee+1)%a,be=e[C*a+ee]*(1-$)+e[C*a+me]*$,Re=e[(C+1)*a+ee]*(1-$)+e[(C+1)*a+me]*$,$e=be*(1-G)+Re*G;return Number.isFinite($e)?$e:0};yield 1510;const m=new Float32Array(l*l*4);yield 1511;for(let y=0;y<l;y++)for(let s=0;s<l;s++){(++o&1023)===0&&(yield 1512);const M=(y*l+s)*4;(++o&1023)===0&&(yield 1513),m[M]=Math.min(8,p(u+(s+.5)*n,r+(y+.5)*f)),(++o&1023)===0&&(yield 1514),m[M+1]=8,(++o&1023)===0&&(yield 1514),m[M+2]=1,(++o&1023)===0&&(yield 1514),m[M+3]=0}yield 1517;const d=(y,s)=>{const M=Math.floor((y-u)/n),k=Math.floor((s-r)/f);return M<0||k<0||M>=l||k>=l?0:m[(k*l+M)*4]};yield 1518;const c=128,x=new Float32Array(c*c),w=Math.max(1e-6,Math.hypot(Ve.x,Ve.y)),v=-Ve.x/w,b=-Ve.y/w;yield 1519;for(let y=0;y<c;y++)for(let s=0;s<c;s++){(++o&511)===0&&(yield 1520);const M=u+(s+.5)/c*l*n,k=r+(y+.5)/c*l*f;(++o&511)===0&&(yield 1521);let S=0;if((++o&511)===0&&(yield 1522),d(M,k)>.005)for(;S<64&&d(M+v*(S+2),k+b*(S+2))>.005;)S+=2;(++o&511)===0&&(yield 1523),x[y*c+s]=Math.min(1,Math.sqrt(S/64))}yield 1525;for(let y=0;y<l;y++)for(let s=0;s<l;s++){(++o&1023)===0&&(yield 1526);const M=Math.min(c-1.001,Math.max(0,(s+.5)/l*c-.5)),k=Math.min(c-1.001,Math.max(0,(y+.5)/l*c-.5));(++o&1023)===0&&(yield 1527);const S=Math.floor(M),B=Math.floor(k),P=M-S,W=k-B;(++o&1023)===0&&(yield 1528);const C=(x[B*c+S]*(1-P)+x[B*c+S+1]*P)*(1-W)+(x[(B+1)*c+S]*(1-P)+x[(B+1)*c+S+1]*P)*W;(++o&1023)===0&&(yield 1529),m[(y*l+s)*4+2]=Math.max(.12,C)}yield 1531;const h=new Uint16Array(l*l*4);yield 1532;const g=new Nl(h,l,l,Hl,Al);yield 1533,g.magFilter=Ko,yield 1533,g.minFilter=Ko,yield 1533,g.generateMipmaps=!1,yield 1534,g.wrapS=g.wrapT=ui,yield 1535;const A=()=>{for(let y=0;y<m.length;y++)h[y]=cl.toHalfFloat(m[y]);g.needsUpdate=!0};yield 1536;function*F(){for(let y=0;y<m.length;y++)h[y]=cl.toHalfFloat(m[y]),(y&65535)===65535&&(yield 0);g.needsUpdate=!0}return yield 1537,yield*F(),yield 1538,{tex:g,f:m,N:l,x0:u,z0:r,sx:n,sz:f,pack:A,packGen:F,box:new Nt(u,r,1/(l*n),1/(l*f))}}const qs=`
uniform vec4 uBoatTr[12]; uniform float uBoatTrN; uniform vec4 uBoatTrB; uniform vec4 uOarP[8];
float wBoatFm = 0.0;
// almondBoat: the wake is laid along the boat's recent track (newest first: x, z, age s, speed m/s), so it bends with the turns,
// keeps spreading after the boat stops and dies away in about ten seconds. Kelvin arms: half-width 0.55 + 0.354 * v * age (19.5 deg).
vec2 wWake(vec2 p, float t){
  if (uBoatTrN < 1.5) return vec2(0.0);
  if (p.x < uBoatTrB.x || p.y < uBoatTrB.y || p.x > uBoatTrB.z || p.y > uBoatTrB.w) return vec2(0.0);
  float bd = 1000000.0; vec2 bq = uBoatTr[0].xy; vec2 bfw = vec2(1.0, 0.0); float ba = 99.0; float bv = 0.0;
  vec2 e0 = uBoatTr[0].xy - uBoatTr[1].xy; vec2 fw0 = e0 / max(length(e0), 0.001);
  for (int i = 0; i < 11; i++) {
    if (float(i) + 1.5 > uBoatTrN) break;
    vec4 A = uBoatTr[i]; vec4 B = uBoatTr[i + 1];
    vec2 e = B.xy - A.xy; float ee = dot(e, e);
    float s = ee > 0.000001 ? clamp(dot(p - A.xy, e) / ee, 0.0, 1.0) : 0.0;
    vec2 q = A.xy + e * s; vec2 dq = p - q; float dd = dot(dq, dq);
    if (dd < bd) { bd = dd; bq = q; bfw = ee > 0.000001 ? -e * inversesqrt(ee) : bfw; ba = mix(A.z, B.z, s); bv = mix(A.w, B.w, s); }
  }
  float lead = dot(p - uBoatTr[0].xy, fw0);
  float gate = mix(1.0, 1.0 - smoothstep(-0.5, 0.6, lead), exp(-ba * 1.5));
  float lat = sqrt(bd); float ab = ba * bv;
  float amt = clamp(bv * 0.8, 0.0, 1.3) * exp(-ba * 0.24) * gate;
  if (amt < 0.002) return vec2(0.0);
  float arm = lat - 0.55 - ab * 0.354;
  float k = clamp(9.81 / max(bv * bv, 0.25), 4.0, 16.0);
  vec2 sd = vec2(-bfw.y, bfw.x); float sg = dot(p - bq, sd) >= 0.0 ? 1.0 : -1.0;
  float wenv = exp(-arm * arm * 1.4 / (1.0 + 0.2 * ba)) * amt;
  vec2 an = normalize(sd * sg + bfw * 0.354);
  vec2 g = an * cos(ab * k * 0.94 - arm * 3.0) * wenv * 0.024;
  float inArms = (1.0 - smoothstep(-0.3, 0.3, arm)) * exp(-ab * 0.12) * amt;
  g += -bfw * cos(ab * k) * inArms * 0.012;
  // stern wash: churned water right behind the hull, a narrow band that settles in a few seconds
  vec3 tb = almNoiseD((p + bfw * t * 0.3) * 4.0);
  float wash = exp(-ba * 0.55) * exp(-lat * lat * 1.5) * amt;
  g += tb.yz * 0.016 * wash;
  wBoatFm += wash * smoothstep(0.55, 0.8, tb.x) * 0.3 * clamp(bv - 0.2, 0.0, 1.0);
  return g;
}
// almondBoat: oar strokes (x, z, age s, strength): > 0 catch = splash and a ring train; < 0 release = the oar puddle,
// a small dimpled vortex that stays where the blade left the water and slowly spins down
vec2 wOar(vec2 p){
  vec2 g = vec2(0.0);
  for (int i = 0; i < 8; i++) {
    vec4 o = uOarP[i];
    float s = abs(o.w); float age = o.z;
    if (s < 0.001 || age < 0.0 || age > 7.0) continue;
    vec2 dv = p - o.xy; float d = length(dv);
    if (d > 3.2) continue;
    vec2 dn = dv / max(d, 0.001);
    float R = 0.06 + 0.3 * age; float w = d - R;
    g += dn * sin(w * 26.0) * exp(-w * w * 50.0 / (1.0 + age * 1.5)) * exp(-age * 0.75) * s * 0.03;
    if (o.w > 0.0) {
      wBoatFm += s * exp(-age * 3.0) * exp(-d * d * 22.0) * 0.6;
    } else {
      float sw = exp(-age * 0.45) * s; float core = exp(-d * d * 60.0);
      g += (dn * 120.0 * d + vec2(-dn.y, dn.x) * 50.0 * d) * core * sw * 0.0012;
      wBoatFm += sw * core * 0.12;
    }
  }
  return g;
}
`,_o={y:.2,bob:.008},Os=[[-.25,4.6,.0042,1,0],[.38,2.9,.0036,1,1.7],[-.62,1.75,.0031,1.3,4.1],[.14,1.12,.0025,1.45,2.3]];function ba(e,t,a){const i=Math.max(1e-6,Math.hypot(Ve.x,Ve.y)),l=Ve.x/i,u=Ve.y/i;let r=0;for(const[n,f,p,m,d]of Os){const c=l*Math.cos(n)-u*Math.sin(n),x=u*Math.cos(n)+l*Math.sin(n),w=q/f,v=(e*c+t*x)*w-Math.sqrt(9.81*w+728e-7*w*w*w)*a+d;r+=p*(2*Math.pow(Math.max(0,.5+.5*Math.sin(v))+1e-4,m)-1)}return r}function js(e,t,a){if(!e)return;const i=e.userData;e.rotation.order!=="YXZ"&&(e.rotation.order="YXZ");const l=Number.isFinite(t)?t:0,u=Number.isFinite(a)?Math.max(0,Math.min(.1,a)):0,r=Number.isFinite(e.rotation.y)?e.rotation.y:0,n=Math.cos(r),f=-Math.sin(r),p=e.position.x,m=e.position.z;let d=0,c=!1;if(Number.isFinite(i.wPx)&&u>1e-4){const S=p-i.wPx,B=m-i.wPz;Math.hypot(S,B)<1?d=(S*n+B*f)/u:c=!0}i.wPx=p,i.wPz=m,u>1e-4&&(i.wV=(Number.isFinite(i.wV)?i.wV:0)+(Math.max(-4,Math.min(4,d))-(Number.isFinite(i.wV)?i.wV:0))*Math.min(1,u*4)),(!Number.isFinite(i.wV)||c||Math.abs(i.wV)<.002)&&(i.wV=0);const x=1.6,w=.5,v=ba(p+n*x,m+f*x,l),b=ba(p-n*x,m-f*x,l),h=ba(p-f*w,m+n*w,l),g=ba(p+f*w,m-n*w,l),A=Math.abs(i.wV),F=A<.05?1:0,y=(Math.sin(l*.9)+.4*Math.sin(l*1.37+1.1))*_o.bob*(F?.7:1),s=_o.y+(v+b+h+g)*.25+y-Math.min(.03,A*.012),M=Math.atan((v-b)/(2*x))+Math.sin(l*.7)*.01+Math.max(-.025,Math.min(.025,i.wV*.01))+(i.rig&&Number.isFinite(i.rig.rowPitch)?i.rig.rowPitch:0),k=-Math.atan((h-g)/(2*w))*.6+Math.sin(l*.55+1)*(F?.008:.012);e.position.y=Number.isFinite(s)?s:_o.y,e.rotation.z=Number.isFinite(M)?M:0,e.rotation.x=Number.isFinite(k)?k:0}function*Us(e,t){yield 1647;const a=e&&e.userData.waterData;if(yield 1648,!a||!t)return;yield 1649;const i=e.material.uniforms;yield 1650,Array.isArray(t.gusts)&&t.gusts.length>=3&&(i.uGusts.value=t.gusts),yield 1651,t.boat&&(yield 1651,e.userData.boat=t.boat,yield 1651,t.boat.userData.rig&&(t.boat.userData.rig.waterU=i)),yield 1652,t.terrain&&t.terrain.material&&Xs(t.terrain.material),yield 1653;const{f:l,N:u,x0:r,z0:n,sx:f,sz:p}=a;yield 1654;const m=Math.max(1e-6,Math.hypot(Ve.x,Ve.y)),d=Ve.x/m,c=Ve.y/m;yield 1655;const x=(y,s,M,k,S,B,P)=>{if(!Number.isFinite(y+s+M))return;const W=Math.max(0,Math.floor((y-P-r)/f)),C=Math.min(u-1,Math.ceil((y+P-r)/f)),G=Math.max(0,Math.floor((s-P-n)/p)),L=Math.min(u-1,Math.ceil((s+P-n)/p));for(let $=G;$<=L;$++)for(let ee=W;ee<=C;ee++){const me=r+(ee+.5)*f-y,be=n+($+.5)*p-s,Re=($*u+ee)*4,$e=Math.hypot(me,be);if(B){const U=Math.max(0,$e-M);U<l[Re+1]&&(l[Re+1]=U)}if(k>0){const U=me*d+be*c,re=-me*c+be*d;if(U>-M){const K=M+.3+Math.max(0,U)*.16,O=k*Math.exp(-(re*re)/(K*K))*Math.exp(-Math.max(0,U)/(5+9*M));O>.01&&(l[Re+2]*=1-Math.min(.85,O))}}S>0&&$e<2.4&&(l[Re+3]=Math.min(1,l[Re+3]+S*Math.exp(-$e*$e/1.1)))}};yield 1674;const w=new Le,v=w.elements;yield 1675;const b=(y,s)=>{if(!(!y||!y.isInstancedMesh))for(let M=0;M<y.count;M++)y.getMatrixAt(M,w),s(v)};yield 1676;function*h(y,s){if(!(!y||!y.isInstancedMesh))for(let M=0;M<y.count;M++)y.getMatrixAt(M,w),s(v),(++o&15)===0&&(yield 0)}yield 1677;let g=0,A=0,F=0;if(yield 1679,t.pier&&t.pier.group&&t.pier.group.children.forEach(y=>{!y.geometry||y.geometry.type!=="CylinderGeometry"||b(y,s=>{const M=s[12],k=s[14];Ge(M,k)<.02&&(x(M,k,.12,.55,0,!0,6),g++)})}),yield 1684,t.rocks&&t.rocks.isInstancedMesh){yield 1685,t.rocks.geometry.boundingSphere||t.rocks.geometry.computeBoundingSphere(),yield 1686;const y=t.rocks.geometry.boundingSphere?t.rocks.geometry.boundingSphere.radius:1;yield 1687,b(t.rocks,s=>{const M=s[12],k=s[13],S=s[14],B=.5*(Math.hypot(s[0],s[1],s[2])+Math.hypot(s[8],s[9],s[10])),P=Math.hypot(s[4],s[5],s[6]),W=Ge(M,S);W<.04&&W>-1.2&&k+y*P*.6>.02&&(x(M,S,Math.max(.12,y*B*.62),.7,0,!0,6),A++)})}yield 1694;for(const y of t.reeds||[])yield*h(y,s=>{const M=s[12],k=s[14],S=s[13]<-.03;x(M,k,.08,S?.22:.12,S?.28:0,S,S?3.5:2.5),S&&F++});yield 1699;for(let y=2;y<l.length;y+=4)l[y]=Math.max(.08,l[y]);yield 1700,yield*a.packGen(),yield 1701,e.userData.waterStats={posts:g,rocks:A,reedsInWater:F}}function Xs(e){if(!e||e.userData.waterShore)return;e.userData.waterShore=!0;const t=e.onBeforeCompile;e.onBeforeCompile=(a,i)=>{t&&t.call(e,a,i),a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
float wShY = vHzW.y;
float wSw = 0.012 + 0.016 * (0.5 + 0.5 * sin(uTime * 3.6959914 + almNoise(vHzW.xz * 0.35) * 6.2831853));
float wFilm = (1.0 - smoothstep(wSw - 0.01, wSw, wShY)) * step(-0.25, wShY);
float wDamp = 1.0 - smoothstep(0.0, 0.16 + 0.1 * almNoise(vHzW.xz * 0.9), wShY);
roughnessFactor = mix(roughnessFactor, 0.45, wDamp * 0.55 * step(-0.25, wShY));
roughnessFactor = clamp(mix(roughnessFactor, 0.1, wFilm * 0.9), 0.06, 1.0);`)}}const Ks=new Ze,Vo=new H,yl=new H;function Ba(e,t){const a=[],i=[],l=new H(t.bias?t.bias[0]:0,0,t.bias?t.bias[1]:0);function u(r,n,f,p,m){const d=m===0?7:m<3?5:3,c=[r.clone()],x=[p],w=n.clone();let v=r.clone();for(let h=1;h<=d;h++)w.x+=(e()-.5)*t.gnarl,w.y+=(e()-.5)*t.gnarl*.5,w.z+=(e()-.5)*t.gnarl,w.y+=m<2?t.rise:t.rise*.35-(m>=t.depth-1?t.droop:0),w.normalize(),v=v.clone().addScaledVector(w,f/d),c.push(v),x.push(p*(1-.38*h/d));if(a.push({pts:c,radii:x,depth:m}),m>=t.depth-2)for(let h=1;h<=d;h++){const g=c[h-1],A=c[h],F=Math.max(1,Math.round(g.distanceTo(A)*t.siteDensity*(m>=t.depth-1?1:.45)));for(let y=0;y<F;y++)i.push({p:g.clone().lerp(A,(y+e())/F),dir:A.clone().sub(g).normalize(),depth:m})}if(m>=t.depth)return;const b=m===0?t.trunkKids:e()<t.triple?3:2;for(let h=0;h<b;h++){const g=h===0&&m>0,A=m===0?d-(h>0&&e()<.6?1:0):g?d:Math.max(2,Math.min(d,Math.round((.45+e()*.55)*d))),F=c[A].clone().sub(c[A-1]).normalize(),y=g?t.mainAng*(.5+e()):t.spreadAng*(.75+e()*.5);let s;if(m===0){const B=h/b*q+e()*.9;s=new H(Math.cos(B),0,Math.sin(B))}else s=new H(e()-.5,e()-.5,e()-.5);Vo.crossVectors(F,s),Vo.lengthSq()<1e-6&&Vo.set(1,0,0),Vo.normalize();const M=F.clone().applyQuaternion(Ks.setFromAxisAngle(Vo,y)),k=c[A].clone();k.y=0,k.lengthSq()>1e-4&&M.addScaledVector(k.normalize(),t.outward),M.addScaledVector(l,t.biasAmt||0).normalize();const S=x[A]*(g?.86:.64);u(c[A],M,f*(g?t.mainLen:t.sideLen)*(.85+e()*.3),S,m+1)}}return u(new H(0,0,0),new H(t.lean[0],1,t.lean[1]).normalize(),t.trunkLen,t.trunkR,0),{branches:a,sites:i}}const Ma={base:new j("#3d332c"),dark:new j("#231d19"),lichen:new j("#7c876b"),twig:new j("#6b3427")};function qo(){return{pos:[],nor:[],col:[],bark:[],idx:[]}}function Oo(e,t,a,i,l,u,r=!1){const n=new H,f=new H,p=new H,m=new H,d=new H,c=new j,x=Math.cos(l),w=Math.sin(l),v=(b,h)=>h.set((b.x*x-b.z*w)*u+i.x,b.y*u+i.y,(b.x*w+b.z*x)*u+i.z);for(const b of t){const h=r===2?[5,4,3,3,3][Math.min(4,b.depth)]:r?[7,6,5,4,3][Math.min(4,b.depth)]:[12,9,7,5,4][Math.min(4,b.depth)],g=b.pts,A=g.length,F=e.pos.length/3;let y=0;for(let s=0;s<A;s++){s<A-1?n.subVectors(g[s+1],g[s]):n.subVectors(g[s],g[s-1]),s>0&&s<A-1&&n.add(yl.subVectors(g[s],g[s-1])),n.normalize(),s===0&&(f.set(0,1,0),Math.abs(n.y)>.9&&f.set(1,0,0)),f.sub(yl.copy(n).multiplyScalar(f.dot(n))).normalize(),p.crossVectors(n,f),s>0&&(y+=g[s].distanceTo(g[s-1]));let M=b.radii[s];b.depth===0&&(M*=1+.9*Math.exp(-y*2.2));for(let k=0;k<=h;k++){const S=k/h*q,B=Math.cos(S),P=Math.sin(S);let W=M*(b.depth===0?1+.24*Math.exp(-y*1.5)*Math.max(0,Math.sin(S*5+1))+.06*Math.sin(S*3+y*2):1+.07*Math.sin(S*3+y*3));m.set(f.x*B+p.x*P,f.y*B+p.y*P,f.z*B+p.z*P),d.copy(g[s]).addScaledVector(m,W),v(d,d),e.pos.push(d.x,d.y,d.z),e.nor.push(m.x*x-m.z*w,m.y,m.x*w+m.z*x);const C=Mt(d.x*1.7+k*.3,d.y*1.3+d.z);c.copy(Ma.base).lerp(Ma.dark,ge(.35,.8,C)*.7),c.lerp(Ma.lichen,ge(.2,.8,m.y)*ge(.5,.78,Mt(d.x*.9,d.z*.9+d.y))*(b.depth<3?.7:.2)),b.depth>=a-1&&c.lerp(Ma.twig,.55+.3*(b.depth-a+1)),e.col.push(c.r,c.g,c.b),e.bark.push(k/h,y)}}for(let s=0;s<A-1;s++)for(let M=0;M<h;M++){const k=F+s*(h+1)+M,S=k+h+1;e.idx.push(k,k+1,S,k+1,S+1,S)}}}function Fa(e){const t=new xt;return t.setAttribute("position",new ve(e.pos,3)),t.setAttribute("normal",new ve(e.nor,3)),t.setAttribute("color",new ve(e.col,3)),t.setAttribute("aBark",new ve(e.bark,2)),t.setIndex(e.idx),t.computeBoundingSphere(),t}function Ys(){const e=[],t=[],a=[],i=new j("#c25a72"),l=new j("#f6d6dc"),u=new j("#fffaf6"),r=new j("#f0cf72");for(let p=0;p<5;p++){const m=p/5*q,d=Math.cos(m),c=Math.sin(m),x=(v,b,h)=>[d*v-c*b,h,c*v+d*b],w=e.length/3;[[x(.06,0,0),i],[x(.5,.36,.12),l],[x(.94,.2,.3),u],[x(.94,-.2,.3),u],[x(.5,-.36,.12),l]].forEach(([v,b])=>{e.push(...v),t.push(b.r,b.g,b.b)}),a.push(w,w+1,w+2,w,w+2,w+3,w,w+3,w+4)}const n=e.length/3;e.push(0,.28,0),t.push(r.r,r.g,r.b);for(let p=0;p<3;p++){const m=p/3*q;e.push(Math.cos(m)*.13,.04,Math.sin(m)*.13),t.push(i.r,i.g,i.b)}a.push(n,n+2,n+1,n,n+3,n+2,n,n+1,n+3);const f=new xt;return f.setAttribute("position",new ve(e,3)),f.setAttribute("color",new ve(t,3)),f.setIndex(a),f.computeVertexNormals(),f}const po={hero:{depth:6,trunkLen:4.6,trunkR:.66,trunkKids:4,gnarl:.55,rise:.06,droop:.04,spreadAng:.78,mainAng:.32,mainLen:.84,sideLen:.76,outward:.5,triple:.42,siteDensity:7,lean:[.5,-.42],bias:[.72,-.62],biasAmt:.32},isle:{depth:6,trunkLen:2.8,trunkR:.45,trunkKids:3,gnarl:.5,rise:.08,droop:.08,spreadAng:.72,mainAng:.3,mainLen:.8,sideLen:.7,outward:.36,triple:.38,siteDensity:6,lean:[.1,.12]},side:{depth:5,trunkLen:2.5,trunkR:.36,trunkKids:3,gnarl:.5,rise:.08,droop:.1,spreadAng:.75,mainAng:.3,mainLen:.8,sideLen:.72,outward:.38,triple:.4,siteDensity:6,lean:[-.15,-.1]},grove:{depth:4,trunkLen:2,trunkR:.24,trunkKids:3,gnarl:.5,rise:.1,droop:.08,spreadAng:.8,mainAng:.3,mainLen:.82,sideLen:.74,outward:.4,triple:.45,siteDensity:2.2,lean:[0,0]}};function Xt(e,t){const a=ne.ax,i=ne.az,l=ne.bx,u=ne.bz,r=l-a,n=u-i,f=Rt(((e-a)*r+(t-i)*n)/(r*r+n*n));return Math.hypot(e-a-r*f,t-i-n*f)}let za=null;function Ta(){if(za)return za;const e=new Bl(58,2.2,.5,2e3);e.position.set(pt[0],pt[1],pt[2]),e.lookAt(Ja[0],Ja[1],Ja[2]),e.updateMatrixWorld(),e.updateProjectionMatrix();const t=new Bs().setFromProjectionMatrix(new Le().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),a=new Wl;return za=(i,l,u,r,n)=>{if(a.center.set(i,l,u),a.radius=r,Math.hypot(i-pt[0],u-pt[2])<n&&t.intersectsSphere(a))return!0;for(const f of Pl)if(Math.hypot(i-f[0],l-f[1],u-f[2])<r+3.5)return!0;return!1},za}function Zs(e){const t=Math.atan2((-92-D.z)/D.az,(27-D.x)/D.ax);let a=null;for(let u=0;u<15&&!a;u++){const r=t+(u%2?1:-1)*Math.ceil(u/2)*.035,[n,f]=At(r,.2);(u===14||!e.blocked(n,f,9))&&(a=[n,f])}const[i,l]=a;return{mx:i,mz:l,yaw:Math.atan2(D.x-i,D.z-l)*.25}}function $s(e){const t=Zs(e);return e.add(t.mx,t.mz,9),e.add(t.mx+9.6,t.mz,5),t}function Qs(e){const t=(a,i,l,u)=>{if(e(),e(),!l)return;const r=i>5?2:1,n=Math.max(1,Math.round(a/3.2));for(let f=0;f<r;f++)for(let p=0;p<n;p++)u&&f===r-1&&p===Math.floor(n/2)||(e(),e())};t(12,5.8,!0,!0),t(7,4.2,!1,!0);for(let a=0;a<7;a++){e(),e(),e(),e();const i=7+e()*5;e();const l=4.5+e()*2;e(),e(),t(i,l,!0,e()<.6)}for(let a=0;a<5;a++)e(),e(),e()}function*Js(e,t){yield 1923;const a=[{key:"hero",x:Qe.x,z:Qe.z,yaw:0,scale:1,seed:19,flowers:7600,cards:820,cardSize:1.05,flowerSize:.085,wave:1},{key:"isle",x:dt.x,z:dt.z,yaw:.8,scale:1.35,seed:23,flowers:2600,cards:430,cardSize:1.15,flowerSize:.09,wave:0},{key:"side",x:-36,z:47,yaw:-.6,scale:1.1,seed:41,flowers:1500,cards:320,cardSize:1.05,flowerSize:.085,wave:0}];yield 1928,a.forEach(s=>{s.y=Ge(s.x,s.z)-.12}),yield 1929;const i=a.map(s=>({x:s.x,z:s.z,r:9}));yield 1930;const l=[];yield 1931;let u=0;for(;l.length<125&&u++<8e3;){(++o&127)===0&&(yield 1933);const s=e()*q,M=1.02+e()*.6;(++o&127)===0&&(yield 1934);const k=D.x+Math.cos(s)*D.ax*M,S=D.z+Math.sin(s)*D.az*M;(++o&127)===0&&(yield 1935);const B=Dt(k,S)-1;(++o&127)===0&&(yield 1936),!(B<.035||B>.8)&&((++o&127)===0&&(yield 1937),!(Xt(k,S)<6||Math.hypot(k-12,S-47.5)<10)&&((++o&127)===0&&(yield 1938),!(S>28&&k>-7&&k<34)&&((++o&127)===0&&(yield 1939),!i.some(P=>Math.hypot(P.x-k,P.z-S)<P.r+3.3)&&((++o&63)===0&&(yield 1940),i.push({x:k,z:S,r:3.3}),(++o&63)===0&&(yield 1941),l.push({x:k,z:S,y:Ge(k,S)-.1,yaw:e()*q,scale:.85+e()*.45,tpl:Math.floor(e()*4)})))))}yield 1943;const r=[];yield 1944;for(let s=0;s<10;s++){(++o&1)===0&&(yield 1945);const M=e()*q,k=1.7+e()*2.6;(++o&1)===0&&(yield 1946);const S=D.x+Math.cos(M)*D.ax*k,B=D.z+Math.sin(M)*D.az*k;(++o&1)===0&&(yield 1947);const P=5+Math.floor(e()*6),W=8+Math.floor(e()*8),C=7+e()*2.5,G=e()*q;(++o&1)===0&&(yield 1948);for(let L=0;L<P;L++)for(let $=0;$<W;$++){(++o&127)===0&&(yield 1949);const ee=($-W/2)*C+(e()-.5)*1.5,me=(L-P/2)*C*1.1+(e()-.5)*1.5;(++o&127)===0&&(yield 1950);const be=S+ee*Math.cos(G)-me*Math.sin(G),Re=B+ee*Math.sin(G)+me*Math.cos(G);(++o&127)===0&&(yield 1951),!(Dt(be,Re)-1<.55||Math.hypot(be-12,Re-47.5)<60||e()<.08)&&((++o&127)===0&&(yield 1952),r.push({x:be,z:Re,y:Ge(be,Re)-.2,scale:.8+e()*.45}))}}yield 1955;for(let s=0;s<380;s++){(++o&127)===0&&(yield 1956);const M=e()*q,k=1.45+e()*3.4;(++o&127)===0&&(yield 1957);const S=D.x+Math.cos(M)*D.ax*k,B=D.z+Math.sin(M)*D.az*k;(++o&127)===0&&(yield 1958),!(Dt(S,B)-1<.45||Math.hypot(S-12,B-47.5)<55)&&((++o&127)===0&&(yield 1959),r.push({x:S,z:B,y:Ge(S,B)-.2,scale:.75+e()*.6}))}yield 1962;const n=Ta();yield 1963;const f=Ws(i);yield 1964;for(const s of r)(++o&511)===0&&(yield 1965),!(Dt(s.x,s.z)-1>.95)&&((++o&63)===0&&(yield 1966),!(l.some(M=>Math.hypot(M.x-s.x,M.z-s.z)<3.2)||a.some(M=>Math.hypot(M.x-s.x,M.z-s.z)<8))&&((++o&255)===0&&(yield 1967),s.full=!0,(++o&255)===0&&(yield 1967),s.tpl=Math.floor(t()*4),(++o&255)===0&&(yield 1967),s.yaw=t()*q,(++o&63)===0&&(yield 1968),f.add(s.x,s.z,3)));yield 1970;const p=[];yield 1971;for(let s=0;p.length<175&&s<9e3;s++){(++o&255)===0&&(yield 1972);const M=t()*q,k=1.03+t()*.78;(++o&255)===0&&(yield 1973);const S=D.x+Math.cos(M)*D.ax*k,B=D.z+Math.sin(M)*D.az*k;(++o&255)===0&&(yield 1974);const P=p0(S,B),W=bo(S,B,P)-1;if((++o&255)===0&&(yield 1975),W<.05||W>.92||((++o&255)===0&&(yield 1976),Math.abs(P-1-J0)<.03||Xt(S,B)<6)||((++o&255)===0&&(yield 1977),B>28&&B<57&&S>-9&&S<36)||((++o&255)===0&&(yield 1978),f.blocked(S,B,3.6)))continue;(++o&7)===0&&(yield 1979);const C=Mo(S,B,W);(++o&7)===0&&(yield 1980),!n(S,C+4,B,5,85)&&((++o&7)===0&&(yield 1981),f.add(S,B,3.4),(++o&7)===0&&(yield 1982),p.push({x:S,z:B,y:C-.1,yaw:t()*q,scale:.8+t()*.5,tpl:Math.floor(t()*4)}))}yield 1985,$s(f),yield 1987;const m=ln();yield 1989;for(const s of l)s.cut=Io(s.x,s.z);yield 1990;for(const s of p)s.cut=Io(s.x,s.z);yield 1991;for(const s of r)s.cut=!s.full||Io(s.x,s.z);yield 1993;const d=330,c=2,x=-330,w=-330,v=new Float32Array(d*d),b=new Float32Array(d*d);yield 1994;const h=(s,M,k,S,B=v)=>{const P=Math.max(0,Math.floor((s-k-x)/c)),W=Math.min(d-1,Math.ceil((s+k-x)/c)),C=Math.max(0,Math.floor((M-k-w)/c)),G=Math.min(d-1,Math.ceil((M+k-w)/c));for(let L=C;L<=G;L++)for(let $=P;$<=W;$++){const ee=x+$*c-s,me=w+L*c-M,be=S*Math.exp(-(ee*ee+me*me)/(k*k*.45));be>B[L*d+$]&&(B[L*d+$]=be)}};yield 2002,a.forEach(s=>h(s.x+(s.key==="hero"?4:0),s.z+(s.key==="hero"?2:0),13,1)),yield 2004,l.forEach(s=>{s.cut||h(s.x+Ve.x*2,s.z+Ve.y*2,5.5*s.scale,.8)}),yield 2005,p.forEach(s=>{s.cut||h(s.x+Ve.x*2,s.z+Ve.y*2,5.5*s.scale,.8)}),yield 2006,r.forEach(s=>{s.cut||h(s.x,s.z,4*s.scale,.55)}),yield 2008,m.forEach(s=>h(s.x+Ve.x*2.5,s.z+Ve.y*2.5,6.2*s.k,.72)),yield 2010,l.forEach(s=>{s.cut&&h(s.x+Ve.x*2,s.z+Ve.y*2,5.5*s.scale,.8,b)}),yield 2011,p.forEach(s=>{s.cut&&h(s.x+Ve.x*2,s.z+Ve.y*2,5.5*s.scale,.8,b)}),yield 2012,r.forEach(s=>{s.full&&s.cut&&h(s.x,s.z,4*s.scale,.55,b)}),yield 2013;const g=s=>(M,k)=>{const S=Math.round((M-x)/c),B=Math.round((k-w)/c);return S<0||B<0||S>=d||B>=d?0:s[B*d+S]};yield 2017;const A=g(v),F=g(b);yield 2018;const y={grove:l.filter(s=>s.cut).length,extra:p.filter(s=>s.cut).length,farFull:r.filter(s=>s.full&&s.cut).length,farOrchard:r.filter(s=>!s.full).length};return yield 2019,{specials:a,grove:l,far:r,extra:p,occ:f,coverAt:A,coverXAt:F,cutStats:y,shore:m}}function*en(e,t,a,i){yield 2023;const l={meshes:[],noReflect:[],heroSites:[],isleSites:[],allSites:[],heroCenter:new H,isleCenter:new H};yield 2024;const u=Wt(new gt({vertexColors:!0,roughness:.92,metalness:0}),"bark",{vertexHead:"attribute vec2 aBark; varying vec2 vBark;",vertex:"vBark = aBark;",fragmentHead:"varying vec2 vBark;"+Zo,color:`float almA = vBark.x * 6.2831853;
vec2 almBq = vec2(cos(almA), sin(almA)) * 1.3 + vec2(vBark.y * 1.6, 0.0);
float almF = almNoise(almBq) * 0.6 + almNoise(almBq * 3.1 + 4.0) * 0.4;
diffuseColor.rgb *= 0.58 + 0.62 * smoothstep(0.28, 0.72, almF);
// ---- almondLand: almond bark = dark fissured plates; pale crustose lichen and a few Xanthoria spots
vec2 almBs = vec2(cos(almA), sin(almA));
float almPl = almNoise(vec2(almBs.x * 3.0 + vBark.y * 0.35, vBark.y * 2.6 + almBs.y * 3.0)) * 0.55 + almNoise(vec2(almBs.y * 6.5 - vBark.y * 0.8, vBark.y * 5.5 + almBs.x * 6.5)) * 0.45;
float almFis = 1.0 - smoothstep(0.03, 0.13, abs(almPl - 0.5));
float almBd = length(vHzW - cameraPosition);
float almBn = 1.0 - smoothstep(6.0, 40.0, almBd);
diffuseColor.rgb *= 1.0 - 0.42 * almFis * mix(0.5, 1.0, almBn);
float almBh = (1.0 - almFis) * (0.65 + 0.35 * almNoise(almBq * 7.0));
vec3 almBw = inverseTransformDirection(normalize(vNormal), viewMatrix);
float almUpB = smoothstep(-0.2, 0.6, almBw.y);
float almLc = smoothstep(0.6, 0.74, almNoise(vHzW.xz * 2.2 + vHzW.y * 1.7) * 0.6 + almNoise(almBq * 4.0 + 9.0) * 0.4) * almUpB;
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.27, 0.29, 0.24), almLc * 0.5 * (1.0 - almFis));
float almXs = smoothstep(0.78, 0.84, almNoise(vHzW.xz * 7.0 - vHzW.y * 5.0 + 13.0)) * almUpB * almBn;
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.36, 0.2, 0.05), almXs * 0.4);`,normal:"normal = almLandBump(normal, almBh, 0.016 * almBn, faceDirection);"});yield 2046;const r=Wt(new gt({vertexColors:!0,roughness:.6,metalness:0,side:Yt}),"flower",{vertexHead:"attribute vec2 aBloom; attribute vec3 aCanopyN; varying vec3 vCanopyN; varying float vGlow;",vertex:`float almBl = smoothstep(aBloom.x * 0.7, aBloom.x * 0.7 + 0.25, uBloom);
float almDw = (aBloom.x - uWaveR) * 6.0;
float almWv = exp(-almDw * almDw) * uWaveAmp * aBloom.y;
vec3 almT = transformed; float almRr = length(almT.xz);
almT.y += (1.0 - almBl) * almRr * 1.3;
almT.xz *= mix(0.3, 1.0, almBl);
almT.y += sin(uTime * 2.6 + aBloom.x * 50.0 + almRr * 3.0) * 0.06 * almRr;
transformed = almT * mix(0.12, 1.0, almBl) * (1.0 + almWv * 0.6);
vCanopyN = aCanopyN; vGlow = almWv;`,fragmentHead:"varying vec3 vCanopyN; varying float vGlow;",normal:hl,emissive:pi+"totalEmissiveRadiance += vec3(1.0, 0.82, 0.88) * vGlow * 0.8;"});yield 2061;const n=Wt(new gt({map:a,alphaTest:.38,side:Yt,roughness:.62,metalness:0}),"card",{vertexHead:"attribute vec2 aBloom; attribute vec3 aCanopyN; varying vec3 vCanopyN; varying float vGlow;",vertex:`float almBl = smoothstep(aBloom.x * 0.7, aBloom.x * 0.7 + 0.3, uBloom);
float almDw = (aBloom.x - uWaveR) * 6.0;
float almWv = exp(-almDw * almDw) * uWaveAmp * aBloom.y;
transformed *= mix(0.04, 1.0, almBl) * (1.0 + almWv * 0.25);
transformed.z += sin(uTime * 1.7 + aBloom.x * 60.0 + position.x * 3.0) * 0.025;
vCanopyN = aCanopyN; vGlow = almWv;`,fragmentHead:"varying vec3 vCanopyN; varying float vGlow;",normal:hl,emissive:pi+"totalEmissiveRadiance += vec3(1.0, 0.85, 0.9) * vGlow * 0.5;"});yield 2073,l.materials=[u,r,n],yield 2074;const f=[],p=[],m=[],d=[];yield 2075;const c=new H(0,1,0),x=new H,w=new H,v=new Ze,b=new Ze;yield 2076;const h=(U,re)=>new H((U.x*Math.cos(re.yaw)-U.z*Math.sin(re.yaw))*re.scale+re.x,U.y*re.scale+re.y,(U.x*Math.sin(re.yaw)+U.z*Math.cos(re.yaw))*re.scale+re.z);yield 2077;const g=(U,re)=>new H(U.x*Math.cos(re.yaw)-U.z*Math.sin(re.yaw),U.y,U.x*Math.sin(re.yaw)+U.z*Math.cos(re.yaw));yield 2078;const A=qo();yield 2079;for(const U of t.specials){yield 2080;const re=po[U.key];yield 2081;const K=Ba(bt(U.seed),re);yield 2082,Oo(A,K.branches,re.depth,new H(U.x,U.y,U.z),U.yaw,U.scale),yield 2083;const O=K.sites.map(Me=>({p:h(Me.p,U),dir:g(Me.dir,U)}));yield 2084;const ae=new H;yield 2085,O.forEach(Me=>ae.add(Me.p)),yield 2086,ae.divideScalar(Math.max(1,O.length)),yield 2087;let ke=.001;yield 2088,O.forEach(Me=>{Me.dist=Math.hypot(Me.p.x-U.x,Me.p.y-U.y,Me.p.z-U.z),ke=Math.max(ke,Me.dist)}),yield 2089,U.key==="hero"&&(yield 2089,l.heroSites=O,yield 2089,l.heroCenter.copy(ae)),yield 2090,U.key==="isle"&&(yield 2090,l.isleSites=O,yield 2090,l.isleCenter.copy(ae)),yield 2091,l.allSites.push(...O),yield 2092;const Fe=U.flowers/Math.max(1,O.length);yield 2093;for(const Me of O){(++o&127)===0&&(yield 2094);const lt=Math.floor(Fe)+(e()<Fe%1?1:0);(++o&127)===0&&(yield 2095),w.subVectors(Me.p,ae).normalize(),(++o&127)===0&&(yield 2096);for(let je=0;je<lt;je++){(++o&255)===0&&(yield 2097),x.set(e()-.5,e()-.5,e()-.5),(++o&255)===0&&(yield 2098),x.addScaledVector(Me.dir,-x.dot(Me.dir)).normalize().addScaledVector(c,.45).addScaledVector(w,.55).normalize(),(++o&255)===0&&(yield 2099);const V0=Me.p.clone().addScaledVector(Me.dir,(e()-.5)*.14).addScaledVector(x,.03);(++o&255)===0&&(yield 2100),v.setFromUnitVectors(c,x).multiply(b.setFromAxisAngle(c,e()*q)),(++o&255)===0&&(yield 2101),f.push({p:V0,q:v.clone(),s:U.flowerSize*(.75+e()*.5)*U.scale,bloom:Rt(Me.dist/ke*.92+e()*.06),wave:U.wave,n:w.clone().addScaledVector(c,.4).normalize()})}}yield 2104;const pe=O.length/U.cards;yield 2105;for(let Me=0;Me<U.cards;Me++){(++o&63)===0&&(yield 2106);const lt=O[Math.min(O.length-1,Math.floor(Me*pe+e()*pe))];(++o&63)===0&&(yield 2107),w.subVectors(lt.p,ae).normalize(),(++o&63)===0&&(yield 2108),x.set(e()-.5,e()-.5,e()-.5).normalize().addScaledVector(w,.9).normalize(),(++o&63)===0&&(yield 2109);const je=lt.p.clone().addScaledVector(x,.12);(++o&63)===0&&(yield 2110),v.setFromUnitVectors(new H(0,0,1),x).multiply(b.setFromAxisAngle(new H(0,0,1),e()*q)),(++o&63)===0&&(yield 2111),p.push({p:je,q:v.clone(),s:U.cardSize*(.7+e()*.6)*U.scale,bloom:Rt(lt.dist/ke*.92+e()*.06),wave:U.wave,n:w.clone().addScaledVector(c,.4).normalize()})}yield 2114;const Ee=U.key==="hero"?2400:U.key==="side"?500:650,ce=U.key==="hero"?2600:U.key==="side"?520:700;yield 2115;for(let Me=0;Me<Ee+ce&&O.length;Me++){(++o&255)===0&&(yield 2116);const lt=O[Math.floor(i()*O.length)];(++o&255)===0&&(yield 2117),w.subVectors(lt.p,ae).normalize(),(++o&255)===0&&(yield 2118),x.set(i()-.5,i()-.5,i()-.5),(++o&255)===0&&(yield 2119),x.addScaledVector(lt.dir,-x.dot(lt.dir)).normalize().addScaledVector(c,.45).addScaledVector(w,.55).normalize(),(++o&255)===0&&(yield 2120),x.lengthSq()<1e-6&&x.copy(c),(++o&255)===0&&(yield 2121);const je=Me>=Ee;(++o&255)===0&&(yield 2122);const V0=lt.p.clone().addScaledVector(lt.dir,(i()-.5)*.16).addScaledVector(x,je?.015:.03);(++o&255)===0&&(yield 2123),v.setFromUnitVectors(c,x).multiply(b.setFromAxisAngle(c,i()*q)),(++o&255)===0&&(yield 2124),(je?m:f).push({p:V0,q:v.clone(),s:U.flowerSize*(je?.75+i()*.35:.7+i()*.5)*U.scale,bloom:Rt(lt.dist/ke*.92+i()*.06),wave:U.wave,n:w.clone().addScaledVector(c,.4).normalize()})}}yield 2127;const F=new Bt(Fa(A),u);yield 2128,F.castShadow=!0,yield 2128,F.receiveShadow=!0,yield 2129,F.name="special-bark",yield 2130,l.meshes.push(F),yield 2132;const y=new Le,s=new H,M=new H;yield 2133;const k=[],S=[],B=[];yield 2134;let P=0;yield 2135;for(let U=0;U<4;U++){yield 2136;const re=Ba(bt(101+U*13),po.grove);yield 2137;const K=qo(),O=qo();yield 2138,Oo(K,re.branches,po.grove.depth,new H,0,1,!0),yield 2139,Oo(O,re.branches.filter(ce=>ce.depth<=2),po.grove.depth,new H,0,1,2),yield 2140,S[U]=Fa(K),yield 2141;const ae=t.grove.filter(ce=>ce.tpl===U);yield 2142;let ke=new H,Fe=.001;yield 2143,re.sites.forEach(ce=>ke.add(ce.p)),yield 2144,ke.divideScalar(Math.max(1,re.sites.length)),yield 2145,re.sites.forEach(ce=>{Fe=Math.max(Fe,ce.p.length())}),yield 2146;const pe=[];yield 2147;for(let ce=0;ce<58;ce++){(++o&7)===0&&(yield 2148);const Me=re.sites[Math.floor(e()*re.sites.length)];(++o&7)===0&&(yield 2149),w.subVectors(Me.p,ke).normalize(),(++o&7)===0&&(yield 2150),x.set(e()-.5,e()-.5,e()-.5).normalize().addScaledVector(w,.9).normalize(),(++o&7)===0&&(yield 2151),pe.push({p:Me.p.clone().addScaledVector(x,.15),f:x.clone(),roll:e()*q,s:1.15+e()*.55,d:Me.p.length()/Fe,o:w.clone()})}yield 2153,l.groveTpl=l.groveTpl||[],yield 2154,l.groveTpl[U]={lo:O,local:pe},yield 2155;const Ee=ae.concat(t.extra.filter(ce=>ce.tpl===U),t.far.filter(ce=>ce.full&&ce.tpl===U).map(ce=>({x:ce.x,y:ce.y,z:ce.z,yaw:ce.yaw,scale:ce.scale*1.05,cut:ce.cut})));yield 2156;for(const ce of Ee){(++o&7)===0&&(yield 2157);const Me={x:ce.x,y:ce.y,z:ce.z,yaw:ce.yaw,scale:ce.scale};(++o&7)===0&&(yield 2159),ce.cut?B.push({x:ce.x,y:ce.y,z:ce.z,yaw:ce.yaw,scale:ce.scale,lo:O,tpl:U}):k.push({x:ce.x,y:ce.y,z:ce.z,yaw:ce.yaw,scale:ce.scale,lo:O,tpl:U}),(++o&7)===0&&(yield 2161);const lt=Math.min(1,Math.hypot(ce.x-Qe.x,ce.z-Qe.z)/170);(++o&7)===0&&(yield 2162);for(const je of pe){(++o&511)===0&&(yield 2163);const V0=g(je.f,Me);(++o&511)===0&&(yield 2164),v.setFromUnitVectors(new H(0,0,1),V0).multiply(b.setFromAxisAngle(new H(0,0,1),je.roll)),(++o&511)===0&&(yield 2165),d.push({p:h(je.p,Me),q:v.clone(),s:je.s*ce.scale,bloom:Rt(lt*.8+je.d*.2),wave:0,n:g(je.o,Me).addScaledVector(c,.4).normalize(),ti:P++,inf:!!ce.inf,cut:!!ce.cut})}}}yield 2171;const W=new Map;yield 2172;for(const U of t.far){(++o&127)===0&&(yield 2173);for(let re=0;re<6;re++){(++o&1023)===0&&(yield 2174),w.set(e()-.5,(e()-.35)*.8,e()-.5).normalize(),(++o&1023)===0&&(yield 2175);const K=U.x+w.x*2*U.scale,O=U.z+w.z*2*U.scale;(++o&1023)===0&&(yield 2176);for(let ae=0;ae<5;ae++)e();if((++o&1023)===0&&(yield 2177),!U.full){(++o&1023)===0&&(yield 2177);const ae=M0(K,O);(++o&1023)===0&&(yield 2177),W.set(ae,(W.get(ae)||0)+1)}}(++o&511)===0&&(yield 2179),U.full||((++o&511)===0&&(yield 2179),i(),(++o&511)===0&&(yield 2179),i())}yield 2181;const C=(U,re,K,O)=>{const ae=new ut(U,re,K.length),ke=new Float32Array(K.length*2),Fe=new Float32Array(K.length*3),pe=new j;return K.forEach((Ee,ce)=>{ae.setMatrixAt(ce,y.compose(Ee.p,Ee.q,s.setScalar(Ee.s))),ke[ce*2]=Ee.bloom,ke[ce*2+1]=Ee.wave,Fe[ce*3]=Ee.n.x,Fe[ce*3+1]=Ee.n.y,Fe[ce*3+2]=Ee.n.z,O&&ae.setColorAt(ce,O(pe,ce))}),U.setAttribute("aBloom",new Yo(ke,2)),U.setAttribute("aCanopyN",new Yo(Fe,3)),ae.computeBoundingSphere(),ae.castShadow=!0,ae};yield 2196,S0(f,i),yield 2197;const G=C(Ys(),r,f);yield 2198;const L=f.length;yield 2200,G.onBeforeRender=()=>{G.count=y0.reflect?Math.ceil(L*.5):L},yield 2201,G.onBeforeShadow=()=>{G.count=Math.ceil(L*.5)},yield 2202;const $=C(new Fo(1,1),n,p,(U,re)=>U.setRGB(.92+Xe(re,1)*.08,.86+Xe(re,2)*.12,.88+Xe(re,3)*.1));yield 2203;const ee=C(Ts(),r,m);yield 2204,ee.castShadow=!1,yield 2205,G.name="tree-flowers",yield 2205,$.name="special-cards",yield 2205,ee.name="buds",yield 2206,l.meshes.push(G,$,ee),yield 2207,l.noReflect.push(ee),yield 2209;const me=d;yield 2210,me.forEach(U=>{U.x=U.p.x,U.z=U.p.z}),yield 2212;const be=(U,re)=>{for(let K=Math.max(0,U-1)-Math.max(0,re-1);K>0;K--)i()};yield 2213;const Re=R0(me,U=>M0(U.x,U.z));yield 2214;for(const[U,re]of W)Re.has(U)||be(re,0);yield 2215;for(const[U,re]of Re){(++o&3)===0&&(yield 2217);const K=re.filter(Fe=>!Fe.inf&&!Fe.cut),O=re.filter(Fe=>!Fe.inf).length;if((++o&3)===0&&(yield 2218),S0(K,i),(++o&3)===0&&(yield 2219),be(O+(W.get(U)||0),K.length),(++o&3)===0&&(yield 2220),!K.length)continue;(++o&1)===0&&(yield 2221);const ae=C(new Fo(1,1),n,K,(Fe,pe)=>Fe.setRGB(.92+Xe(K[pe].ti+2e3,1)*.08,.86+Xe(K[pe].ti+2e3,2)*.12,.88+Xe(K[pe].ti+2e3,3)*.1));(++o&1)===0&&(yield 2222);const ke=Kt(K,4);(++o&1)===0&&(yield 2224),ae.castShadow=!0,(++o&1)===0&&(yield 2225),ae.name="grove-cards",(++o&1)===0&&(yield 2226),wo(ae,ke,1e8,2e8,Math.hypot(ke.x-D.x,ke.z-D.z)>190?0:.6),(++o&1)===0&&(yield 2227),l.meshes.push(ae)}yield 2230;const $e=new Ze;yield 2231;for(const U of R0(k,re=>M0(re.x,re.z)).values()){yield 2232;const re=Kt(U,6);yield 2233;const K=D0(hi(U,ae=>ae.lo),u),O=[];yield 2234;for(let ae=0;ae<4;ae++){(++o&3)===0&&(yield 2235);const ke=U.filter(pe=>pe.tpl===ae);if((++o&3)===0&&(yield 2236),!ke.length)continue;(++o&3)===0&&(yield 2238);const Fe=new ut(S[ae],u,ke.length);(++o&3)===0&&(yield 2239),ke.forEach((pe,Ee)=>Fe.setMatrixAt(Ee,y.compose(M.set(pe.x,pe.y,pe.z),$e.setFromAxisAngle(c,-pe.yaw),s.setScalar(pe.scale)))),(++o&3)===0&&(yield 2240),Fe.computeBoundingSphere(),(++o&3)===0&&(yield 2241),O.push(Fe)}(++o&1)===0&&(yield 2243),K.name="grove-bark-lo",(++o&1)===0&&(yield 2243),O.forEach(ae=>{ae.name="grove-bark-hi"}),yield 2244,go(O,K,re,45,1e9,Math.hypot(re.x-D.x,re.z-D.z)>190,!0),yield 2245,l.meshes.push(K,...O)}if(yield 2247,l.groveTrees=k,yield 2250,l.exploreMeshes=[],yield 2251,l.cutTrees=B,yield 2253,l.hiGeo=S,yield 2253,l.mkInst=C,yield 2254,B.length){yield 2255;const U=bt(60601);yield 2256;const re=Aa(u),K=Aa(n);yield 2257,l.materials.push(re,K),yield 2258,l.xMat={bark:re,card:K},yield 2259;for(const O of R0(d.filter(ae=>ae.cut&&!ae.inf),ae=>M0(ae.x,ae.z)).values()){(++o&1)===0&&(yield 2260),S0(O,U),(++o&1)===0&&(yield 2261);const ae=C(new Fo(1,1),K,O,(ke,Fe)=>ke.setRGB(.92+Xe(O[Fe].ti+2e3,1)*.08,.86+Xe(O[Fe].ti+2e3,2)*.12,.88+Xe(O[Fe].ti+2e3,3)*.1));(++o&1)===0&&(yield 2262),ae.castShadow=!0,(++o&1)===0&&(yield 2263),ae.name="explore-grove-cards",(++o&1)===0&&(yield 2264),wo(ae,Kt(O,4),z0.far,z0.far+2,.6),(++o&1)===0&&(yield 2265),l.exploreMeshes.push(ae)}yield 2267;for(const O of R0(B,ae=>M0(ae.x,ae.z)).values()){yield 2268;const ae=Kt(O,6);yield 2269;const ke=D0(hi(O,pe=>pe.lo),re),Fe=[];yield 2270;for(let pe=0;pe<4;pe++){(++o&1)===0&&(yield 2271);const Ee=O.filter(Me=>Me.tpl===pe);if((++o&1)===0&&(yield 2272),!Ee.length)continue;(++o&1)===0&&(yield 2273);const ce=new ut(S[pe],re,Ee.length);(++o&1)===0&&(yield 2274),Ee.forEach((Me,lt)=>ce.setMatrixAt(lt,y.compose(M.set(Me.x,Me.y,Me.z),$e.setFromAxisAngle(c,-Me.yaw),s.setScalar(Me.scale)))),(++o&1)===0&&(yield 2275),ce.computeBoundingSphere(),(++o&1)===0&&(yield 2276),Fe.push(ce)}yield 2278,ke.name="explore-bark-lo",yield 2278,Fe.forEach(pe=>{pe.name="explore-bark-hi"}),yield 2279,go(Fe,ke,ae,45,z0.far+2,!1,!0),yield 2280,l.exploreMeshes.push(ke,...Fe)}}return yield 2283,l.flowerCount=f.length,yield 2284,l.cardCount=p.length,yield 2285,l}const Ll={depth:5,trunkLen:2.1,trunkR:.27,trunkKids:4,gnarl:.52,rise:.1,droop:.1,spreadAng:.7,mainAng:.34,mainLen:.8,sideLen:.74,outward:.3,triple:.5,siteDensity:4,lean:[0,0],biasAmt:.14},tn=[.2,.12,.085,.06,.04,.028],on=[[3.62,.13,1],[3.78,.24,1.15],[3.92,.11,.9],[4.08,.16,1.1],[4.2,.1,.92],[4.29,.27,1.12],[4.68,.2,1],[4.84,.11,1.15],[4.97,.17,1.2],[5.08,.1,.95],[5.18,.22,.85],[5.3,.1,1.05],[5.43,.17,1.2],[5.56,.12,.95]],pl=1.75,an=2.3;function ln(){const e=bt(51122);return on.map(([t,a,i],l)=>{const u=t+(e()-.5)*.024,r=a+(e()-.5)*.04,[n,f]=At(u,r),p=pl*i*(.94+e()*.12),m=e()*q,d=[(e()-.5)*.3,(e()-.5)*.3],c=D.x-n,x=D.z-f,w=Math.max(1e-6,Math.hypot(c,x)),v=Math.cos(m),b=Math.sin(m),h=[(c*v+x*b)/w,(-c*b+x*v)/w];return{x:n,z:f,y:Ge(n,f)-.3,yaw:m,scale:p,k:p/pl,seed:700+l*17,lean:d,bias:h,r:Ll.trunkR*p*1.3}})}const oi=(()=>{const e=(1+Math.sqrt(5))/2;return{v:[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]].map(i=>{const l=Math.hypot(i[0],i[1],i[2]);return[i[0]/l,i[1]/l,i[2]/l]}),f:[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1]}})(),sn=new j("#fff6ee"),nn=new j("#cbb7c3"),rn=new j("#f7dfe5"),Sa=new j;function $0(e,t,a,i,l,u,r,n,f){const p=e.pos.length/3;for(const m of oi.v){const d=l*(.8+n()*.34)*(m[1]<0?.86:1),c=t+m[0]*d,x=a+m[1]*d,w=i+m[2]*d;let v=c-r.x,b=x-r.y+r.h*.25,h=w-r.z;const g=Math.max(1e-6,Math.hypot(v,b,h));v/=g,b/=g,h/=g;const A=(m[0]*o0.x+m[1]*o0.y+m[2]*o0.z)*.6+(v*o0.x+b*o0.y+h*o0.z)*.4,F=(.76+.24*ge(-.4,.7,m[0]*v+m[1]*b+m[2]*h))*(.84+.16*ge(0,.75,(x-r.y0)/Math.max(.5,r.h)));Sa.copy(nn).lerp(sn,ge(-.35,.55,A)).multiply(f).multiplyScalar(F),e.pos.push(c,x,w),e.nor.push(m[0],m[1],m[2]),e.col.push(Sa.r,Sa.g,Sa.b),e.clump.push(u[0],u[1],u[2],u[3]),e.cn.push(v,b,h)}for(let m=0;m<oi.f.length;m++)e.idx.push(p+oi.f[m])}function xl(e){const t=new xt,a=e.pos.length/3;return t.setAttribute("position",new ve(e.pos,3)),t.setAttribute("normal",new ve(e.nor,3)),t.setAttribute("color",new ve(e.col,3)),t.setAttribute("aClump",new ve(e.clump,4)),t.setAttribute("aCanopyN",new ve(e.cn,3)),t.setIndex(new yo(a>65535?new Uint32Array(e.idx):new Uint16Array(e.idx),1)),t.computeBoundingSphere(),t}function*cn(e,t){yield 2364;const a=Wt(new gt({vertexColors:!0,roughness:.72,metalness:0}),"shore-blossom",{vertexHead:"attribute vec4 aClump; attribute vec3 aCanopyN; varying vec3 vCanopyN;",vertex:`float almBl = smoothstep(aClump.w * 0.7, aClump.w * 0.7 + 0.3, uBloom);
transformed = aClump.xyz + (transformed - aClump.xyz) * mix(0.04, 1.0, almBl);
vCanopyN = aCanopyN;`,fragmentHead:"varying vec3 vCanopyN;",normal:`vec3 almCnv = (viewMatrix * vec4(vCanopyN, 0.0)).xyz;
almCnv = almCnv / max(length(almCnv), 0.0001);
vec3 almNm = mix(normal, almCnv, 0.35);
normal = almNm / max(length(almNm), 0.0001);`,emissive:pi});yield 2376;const i=qo(),l=qo();yield 2377;const u={pos:[],nor:[],col:[],clump:[],cn:[],idx:[]},r={pos:[],nor:[],col:[],clump:[],cn:[],idx:[]};yield 2378;const n=new H;yield 2379;let f=0,p=0;yield 2380;const m=[];yield 2381;for(const g of e){yield 2382;const A=bt(g.seed+5);yield 2383;const F=Object.assign({},Ll,{lean:g.lean,bias:g.bias});yield 2384;const y=Ba(bt(g.seed),F);yield 2386;for(const K of y.branches){(++o&31)===0&&(yield 2387);const O=tn[Math.min(5,K.depth)],ae=K.radii.length;(++o&31)===0&&(yield 2388);for(let ke=0;ke<ae;ke++)K.radii[ke]=Math.max(K.radii[ke],O*(1-.35*ke/Math.max(1,ae-1)))}yield 2390,n.set(g.x,g.y,g.z),yield 2391,Oo(i,y.branches,F.depth,n,g.yaw,g.scale,!0),yield 2392,Oo(l,y.branches.filter(K=>K.depth<=2),F.depth,n,g.yaw,g.scale,2),yield 2393;const s=Math.cos(g.yaw),M=Math.sin(g.yaw);yield 2394;const k=K=>[(K.x*s-K.z*M)*g.scale+g.x,K.y*g.scale+g.y,(K.x*M+K.z*s)*g.scale+g.z];yield 2395;const S=y.sites.map(K=>({p:k(K.p),d:K.depth}));if(yield 2396,!S.length)continue;yield 2397;const B={x:0,y:0,z:0,y0:1e9,y1:-1e9,h:1};(++o&511)===0&&(yield 2398);for(const K of S)(++o&511)===0&&(yield 2398),B.x+=K.p[0],(++o&511)===0&&(yield 2398),B.y+=K.p[1],(++o&511)===0&&(yield 2398),B.z+=K.p[2],(++o&511)===0&&(yield 2398),B.y0=Math.min(B.y0,K.p[1]),(++o&511)===0&&(yield 2398),B.y1=Math.max(B.y1,K.p[1]);yield 2399,B.x/=S.length,yield 2399,B.y/=S.length,yield 2399,B.z/=S.length,yield 2399,B.h=Math.max(1,B.y1-B.y0),yield 2400;let P=.001;yield 2401;for(const K of S)P=Math.max(P,Math.hypot(K.p[0]-g.x,K.p[1]-g.y,K.p[2]-g.z));yield 2402;const W=Math.min(1,Math.hypot(g.x-Qe.x,g.z-Qe.z)/170)*.8;yield 2403;const C=g.k,G=an*C,L=[];yield 2404;const $=(K,O)=>{let ae=K[0]-B.x,ke=K[1]-B.y+B.h*.3,Fe=K[2]-B.z;const pe=Math.max(1e-6,Math.hypot(ae,ke,Fe));return[K[0]+ae/pe*O,K[1]+ke/pe*O,K[2]+Fe/pe*O]};yield 2411;const ee=(K,O)=>Math.hypot(K[0]-O[0],K[1]-O[1],K[2]-O[2]);yield 2412;const me=S0(S.filter(K=>K.d>=F.depth-2),A),be=[];yield 2413;const Re=K=>Rt(W+.2*Math.hypot(K[0]-g.x,K[1]-g.y,K[2]-g.z)/P);yield 2414;for(const K of me){if((++o&63)===0&&(yield 2415),L.length>=48)break;(++o&63)===0&&(yield 2416);const O=$(K.p,.2*C);if((++o&63)===0&&(yield 2417),O[1]+=.1*C,(++o&63)===0&&(yield 2418),L.some(pe=>ee(pe,O)<G))continue;(++o&1)===0&&(yield 2419),L.push(O),(++o&1)===0&&(yield 2420);const ae=[O[0],O[1],O[2],Re(O)],ke=ai(A);(++o&1)===0&&(yield 2421),$0(u,O[0],O[1],O[2],(.42+A()*.08)*C,ae,B,A,ke),(++o&1)===0&&(yield 2422);const Fe=[O];(++o&1)===0&&(yield 2423);for(const pe of S0(S.filter(Ee=>Ee.d>=F.depth-1&&ee(Ee.p,O)<.72*C),A)){if((++o&15)===0&&(yield 2424),Fe.length>=9)break;(++o&15)===0&&(yield 2425);const Ee=$(pe.p,.1*C);(++o&15)===0&&(yield 2426),!Fe.some(ce=>ee(ce,Ee)<.36*C)&&((++o&3)===0&&(yield 2427),Fe.push(Ee),(++o&3)===0&&(yield 2428),$0(u,Ee[0],Ee[1],Ee[2],(.24+A()*.12)*C,ae,B,A,ke))}for(;Fe.length<5;){(++o&3)===0&&(yield 2431);let pe=A()-.5,Ee=A()-.5+.3,ce=A()-.5;(++o&3)===0&&(yield 2432);const Me=Math.max(1e-6,Math.hypot(pe,Ee,ce)),lt=(.34+A()*.2)*C;(++o&3)===0&&(yield 2433);const je=[O[0]+pe/Me*lt,O[1]+Ee/Me*lt,O[2]+ce/Me*lt];(++o&3)===0&&(yield 2434),Fe.push(je),(++o&3)===0&&(yield 2435),$0(u,je[0],je[1],je[2],(.24+A()*.1)*C,ae,B,A,ke)}(++o&1)===0&&(yield 2437),$0(r,O[0],O[1]+.05*C,O[2],.85*C,ae,B,A,ke),(++o&1)===0&&(yield 2438),f++}yield 2441;for(const K of me){if((++o&63)===0&&(yield 2442),be.length>=40)break;(++o&63)===0&&(yield 2443);const O=$(K.p,.15*C);if((++o&63)===0&&(yield 2444),L.some(pe=>ee(pe,O)<1.75*C)||be.some(pe=>ee(pe,O)<1.25*C))continue;(++o&1)===0&&(yield 2445),be.push(O),(++o&1)===0&&(yield 2446);const ae=[O[0],O[1],O[2],Re(O)],ke=ai(A),Fe=3+Math.floor(A()*2);(++o&1)===0&&(yield 2447),$0(u,O[0],O[1],O[2],(.28+A()*.06)*C,ae,B,A,ke),(++o&1)===0&&(yield 2448);for(let pe=1;pe<Fe;pe++){(++o&3)===0&&(yield 2449);let Ee=A()-.5,ce=A()-.5+.2,Me=A()-.5;(++o&3)===0&&(yield 2450);const lt=Math.max(1e-6,Math.hypot(Ee,ce,Me)),je=(.24+A()*.1)*C;(++o&3)===0&&(yield 2451),$0(u,O[0]+Ee/lt*je,O[1]+ce/lt*je,O[2]+Me/lt*je,(.19+A()*.07)*C,ae,B,A,ke)}(++o&1)===0&&(yield 2453),$0(r,O[0],O[1],O[2],.5*C,ae,B,A,ke),(++o&1)===0&&(yield 2454),f++}yield 2457;const $e=S0(S.filter(K=>K.d>=F.depth),A),U=[];yield 2458;for(const K of $e){if((++o&63)===0&&(yield 2459),U.length>=50)break;(++o&63)===0&&(yield 2460);const O=$(K.p,.08*C);(++o&63)===0&&(yield 2461),!(L.some(ae=>ee(ae,O)<1.4*C)||be.some(ae=>ee(ae,O)<.95*C)||U.some(ae=>ee(ae,O)<.7*C))&&((++o&1)===0&&(yield 2462),U.push(O),(++o&1)===0&&(yield 2463),$0(u,O[0],O[1],O[2],(.14+A()*.08)*C,[O[0],O[1],O[2],Re(O)],B,A,ai(A)),(++o&1)===0&&(yield 2464),p++)}yield 2466;let re=0;yield 2467;for(const K of S)re=Math.max(re,Math.hypot(K.p[0]-B.x,K.p[2]-B.z));yield 2468,m.push({x:+g.x.toFixed(1),z:+g.z.toFixed(1),h:+(B.y1-g.y).toFixed(1),w:+(re*2).toFixed(1),big:L.length,mid:be.length,sats:U.length})}yield 2470;const d=D0(Fa(i),t),c=D0(Fa(l),t);yield 2471;const x=D0(xl(u),a),w=D0(xl(r),a);yield 2472,d.name="shore-almond-bark-hi",yield 2472,c.name="shore-almond-bark-lo",yield 2472,x.name="shore-almond-blossom-hi",yield 2472,w.name="shore-almond-blossom-lo",yield 2473;for(const g of[d,c,x,w])yield 2473,g.castShadow=!1,yield 2473,g.receiveShadow=!1;yield 2475;const v=Kt(e,12);yield 2476,go(d,c,v,400),yield 2477,go(x,w,v,400),yield 2478;const b=g=>g.geometry.attributes.position.count,h=g=>g.geometry.index.count/3;return yield 2479,{meshes:[d,c,x,w],material:a,trees:e,stats:{trees:e.length,clumps:f,sats:p,barkHiV:b(d),blossomHiV:b(x),barkLoV:b(c),blossomLoV:b(w),hiTris:h(d)+h(x),loTris:h(c)+h(w),perTree:m}}}function ai(e){const t=e();return t<.22?rn:t<.3?fn:dn}const dn=new j(1,1,1),fn=new j(1,.97,.93);function vl(e,t,a,i){const l=[0,.3,.65,1],u=[.15,.78,1,.55],r=[],n=[],f=[];l.forEach((m,d)=>{for(const c of[-1,0,1])r.push(c*u[d]*t*.5,i*(.25*t*c*c+.18*e*m*m),(m-.5)*e),n.push(m,(c+1)*.5)});for(let m=0;m<l.length-1;m++)for(let d=0;d<2;d++){const c=m*3+d,x=c+3;f.push(c,x,c+1,c+1,x,x+1)}const p=new Tl;return p.setAttribute("position",new ve(r,3)),p.setAttribute("uv",new ve(n,2)),p.setIndex(f),p.computeVertexNormals(),p}function un(e,t){const a=[0,0,-.5*e,-.5*t,0,-.05*e,.5*t,0,-.05*e,-.3*t,.004,.38*e,.3*t,.004,.38*e,0,.006,.5*e],i=[0,.5,.45,0,.45,1,.88,.2,.88,.8,1,.5],l=new Tl;return l.setAttribute("position",new ve(a,3)),l.setAttribute("uv",new ve(i,2)),l.setIndex([0,1,2,1,3,2,2,3,4,3,5,4]),l.computeVertexNormals(),l}const mn=`uniform vec3 uSunCol; uniform vec3 uSkyCol;
varying vec3 vW; varying vec3 vN; varying vec2 vUv; varying float vTint;
${to}
void main(){
  vec3 n = normalize(vN); vec3 V = normalize(cameraPosition - vW);
  if (dot(n, V) < 0.0) n = -n;
  float ndl = dot(n, uSunDir);
  float bm = (1.0 - smoothstep(0.0, 0.5, vUv.x)) * (0.45 + 0.55 * vTint);
  vec3 base = mix(vec3(1.0, 0.965, 0.955), vec3(0.96, 0.7, 0.77), bm);
  // almondLand: faint veins fanning out from the petal base
  float almVn = abs(fract((vUv.y - 0.5) / max(vUv.x, 0.15) * 2.2 + 0.5) - 0.5);
  base *= 1.0 - 0.06 * (1.0 - smoothstep(0.03, 0.12, almVn)) * smoothstep(0.1, 0.4, vUv.x);
  float back = pow(max(dot(-V, uSunDir), 0.0), 4.0);
  vec3 col = base * (uSkyCol * 0.9 + uSunCol * (max(ndl, 0.0) * 0.85 + max(-ndl, 0.0) * 0.5 + back * 0.38));
  gl_FragColor = vec4(almondHaze(col, vW), 1.0);
}`;function ii(e,t){return new k0({side:Yt,defines:{ALM_MODE:e},uniforms:{uTime:X.uTime,uFx:X.uFx,uDensity:X.uDensity,uSize:{value:t},uWindBase:X.uWindBase,uGusts:{value:[new Nt(0,0,-100,0),new Nt(0,0,-100,0),new Nt(0,0,-100,0)]},uBurstT:X.uBurstT,uRibbonT:X.uRibbonT,uSunCol:X.uSunCol,uSkyCol:X.uSkyCol,uHaze:X.uHaze,uHazeSun:X.uHazeSun,uSunDir:X.uSunDir,uHazeDensity:X.uHazeDensity},vertexShader:`attribute vec4 aA; attribute vec4 aB;
uniform float uTime; uniform float uFx; uniform float uDensity; uniform float uSize;
uniform vec2 uWindBase; uniform vec4 uGusts[3]; uniform float uBurstT; uniform float uRibbonT;
varying vec3 vW; varying vec3 vN; varying vec2 vUv; varying float vTint;
float almGustI(float s, float D){ s = clamp(s, 0.0, D); return 0.5 * s - D / 12.5663706 * sin(6.2831853 * s / D); }
vec2 almBreezeI(float t){
  vec2 b = uWindBase; vec2 pr = vec2(-b.y, b.x);
  float a = t - 0.45 * cos(0.23 * t) / 0.23 - 0.25 * cos(0.61 * t + 1.7) / 0.61;
  float c = -0.6 * cos(0.17 * t + 0.6) / 0.17;
  return b * a + pr * c;
}
mat3 almRot(vec3 a){
  float cx = cos(a.x); float sx = sin(a.x); float cy = cos(a.y); float sy = sin(a.y); float cz = cos(a.z); float sz = sin(a.z);
  mat3 rx = mat3(1.0, 0.0, 0.0, 0.0, cx, sx, 0.0, -sx, cx);
  mat3 ry = mat3(cy, 0.0, -sy, 0.0, 1.0, 0.0, sy, 0.0, cy);
  mat3 rz = mat3(cz, sz, 0.0, -sz, cz, 0.0, 0.0, 0.0, 1.0);
  return rz * ry * rx;
}
vec3 almRibbon(float s){
  return vec3(6.0 - 10.0 * s + 7.0 * sin(s * 7.854), 1.4 + 6.5 * sin(s * 3.1416) + 1.2 * sin(s * 9.42), 19.0 - 36.0 * s + 5.0 * cos(s * 7.854));
}
void main(){
  vec3 center; float sc; float life;
#if ALM_MODE == 0
  float span = max(aA.w - aA.z, 1.0);
  float speed = mix(0.45, 0.95, aB.x);
  float cyc = span / speed;
  life = mod(uTime + aB.y * cyc, cyc);
  float k = life / cyc;
  float y = aA.w - span * k + sin(life * (1.3 + aB.z) + aB.w * 6.2831) * 0.3;
  vec2 drift = almBreezeI(uTime) - almBreezeI(uTime - life);
  for (int i = 0; i < 3; i++) {
    vec4 g = uGusts[i];
    drift += vec2(cos(g.x), sin(g.x)) * g.w * mix(0.6, 1.4, aB.z) * (almGustI(uFx - g.z, 6.0) - almGustI(uFx - g.z - life, 6.0));
  }
  float fl = life * (1.6 + aB.w * 1.4) + aB.x * 6.2831;
  vec2 flut = vec2(sin(fl), cos(fl * 0.8)) * (0.3 + 0.45 * aB.z);
  center = vec3(aA.x + drift.x + flut.x, y, aA.y + drift.y + flut.y);
  sc = smoothstep(0.0, 0.05, k) * (1.0 - smoothstep(0.93, 1.0, k)) * step(aB.w, uDensity);
#elif ALM_MODE == 1
  life = uFx - uBurstT - aB.y * 0.8;
  float on = step(0.0, life) * (1.0 - step(16.0, life));
  life = max(life, 0.0);
  vec3 vel = vec3(aB.z - 0.5, 0.25 + aB.x * 0.6, aB.w - 0.5) * 3.0 + vec3(1.5, 0.0, -0.6);
  float e = (1.0 - exp(-life * 1.3)) / 1.3;
  center = aA.xyz + vel * e + vec3(uWindBase.x, 0.0, uWindBase.y) * life * 1.2;
  center.y -= 0.5 * life;
  float fl = life * (1.8 + aB.w) + aB.x * 6.2831;
  center.xz += vec2(sin(fl), cos(fl * 0.8)) * 0.35 * smoothstep(0.0, 1.5, life);
  sc = on * smoothstep(0.0, 0.3, life) * (1.0 - smoothstep(12.0, 16.0, life)) * smoothstep(aA.w, aA.w + 0.35, center.y);
#else
  float T = uFx - uRibbonT;
  float on = step(0.0, T) * (1.0 - step(13.0, T));
  vec3 start = vec3(aA.x, 0.03, aA.y);
  float join = smoothstep(0.0, 1.0, (T - aB.y * 1.4) / 1.6);
  float head = clamp((T - 1.6) / 5.2, 0.0, 1.0) * 1.35;
  float s = clamp(head - aB.x * 0.35, 0.0, 1.0);
  vec3 c0 = almRibbon(s);
  vec3 tg = normalize(almRibbon(min(s + 0.01, 1.0)) - almRibbon(max(s - 0.01, 0.0)) + vec3(0.0, 0.0001, 0.0));
  vec3 bx = normalize(cross(tg, vec3(0.0, 1.0, 0.0)) + vec3(0.0001, 0.0, 0.0));
  vec3 by = cross(bx, tg);
  float ang = T * (2.2 + aB.z * 2.0) + aB.w * 6.2831;
  float rad = (0.12 + aB.z * 0.75) * (0.6 + 0.4 * sin(s * 12.0 + T));
  vec3 onCurve = c0 + (bx * cos(ang) + by * sin(ang)) * rad;
  vec3 lift = start + vec3(sin(T * 2.0 + aB.w * 6.0) * 0.4, join * 1.2, cos(T * 2.0 + aB.z * 6.0) * 0.4);
  center = mix(lift, onCurve, smoothstep(0.15, 1.0, join));
  float rel = clamp((T - 7.2 - aB.w * 1.6) / 4.2, 0.0, 1.0);
  center.y = mix(center.y, 0.03, rel * rel);
  center.xz += vec2(sin(T + aB.x * 9.0), cos(T * 0.9 + aB.y * 7.0)) * rel * 1.5;
  life = T;
  sc = on * smoothstep(0.0, 0.3, T) * (1.0 - smoothstep(11.5, 13.0, T));
#endif
  float flr = life * (0.9 + aB.z) + aB.y * 6.0;
  mat3 R = almRot(vec3(flr * 1.3 + aB.w * 6.0, life * (0.7 + aB.x) + aB.z * 3.0, sin(flr) * 0.9));
  sc *= uSize * mix(0.75, 1.3, aB.x);
  vW = center + R * (position * sc);
  vN = R * normal; vUv = uv; vTint = aB.z;
  gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
}`,fragmentShader:mn})}function H0(e,t,a,i){const l=e.clone();l.setAttribute("aA",new Yo(a,4)),l.setAttribute("aB",new Yo(i,4)),l.instanceCount=a.length/4;const u=new Bt(l,t);return u.frustumCulled=!1,u}function hn(){return new k0({side:Yt,uniforms:{uTime:X.uTime,uFx:X.uFx,uEntrance:X.uEntrance,uRipples:X.uRipples,uSunCol:X.uSunCol,uSkyCol:X.uSkyCol,uHaze:X.uHaze,uHazeSun:X.uHazeSun,uSunDir:X.uSunDir,uHazeDensity:X.uHazeDensity},vertexShader:`attribute vec4 aA; attribute vec4 aB;
uniform float uTime; uniform float uFx; uniform float uEntrance; uniform vec4 uRipples[6];
varying vec3 vW; varying vec2 vUv; varying float vTint; varying float vWet;
void main(){
  vec3 c = aA.xyz; float rot = aA.w; vWet = aB.w > 0.5 ? 1.0 : 0.0;
  if (aB.w > 0.5) {
    float t = uTime * 0.05;
    c.x += sin(t * (0.6 + aB.y) + aB.z * 6.2831) * 0.9;
    c.z += cos(t * (0.5 + aB.z) + aB.y * 6.2831) * 0.9;
    for (int i = 0; i < 6; i++) {
      vec4 r = uRipples[i]; float age = uFx - r.z;
      if (age > 0.0 && age < 10.0) {
        vec2 dv = c.xz - r.xy; float d = max(length(dv), 0.001);
        float w = d - age * 2.6;
        c.xz += dv / d * exp(-w * w * 0.3) * exp(-age * 0.4) * r.w * 0.5;
      }
    }
    c.y = 0.012 + sin(c.x * 0.9 + uTime * 0.9) * 0.004 + sin(c.z * 1.3 + uTime * 1.1) * 0.003;
    rot += uTime * 0.03 * (aB.y - 0.5);
  }
  float sc = aB.x * smoothstep(aB.y * 0.75, aB.y * 0.75 + 0.25, uEntrance);
  float cr = cos(rot); float sr = sin(rot);
  vec3 p = position * sc;
  p = vec3(p.x * cr - p.z * sr, p.y, p.x * sr + p.z * cr);
  vec4 w = modelMatrix * vec4(c + p, 1.0);
  vW = w.xyz; vUv = uv; vTint = aB.z;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,fragmentShader:`uniform vec3 uSunCol; uniform vec3 uSkyCol;
varying vec3 vW; varying vec2 vUv; varying float vTint; varying float vWet;
${to}
void main(){
  vec3 V = normalize(cameraPosition - vW);
  float bm = (1.0 - smoothstep(0.0, 0.5, vUv.x)) * (0.4 + 0.6 * vTint);
  vec3 base = mix(vec3(0.98, 0.95, 0.94), vec3(0.94, 0.68, 0.75), bm);
  // almondLand: faint veins, and petals lying in the grass a touch darker at the base (contact)
  float almVn = abs(fract((vUv.y - 0.5) / max(vUv.x, 0.15) * 2.2 + 0.5) - 0.5);
  base *= (1.0 - 0.06 * (1.0 - smoothstep(0.03, 0.12, almVn)) * smoothstep(0.1, 0.4, vUv.x)) * mix(0.9 + 0.1 * smoothstep(0.0, 0.35, vUv.x), 1.0, vWet);
  float back = pow(max(dot(-V, uSunDir), 0.0), 3.0);
  vec3 col = base * (uSkyCol * 1.05 + uSunCol * (max(uSunDir.y, 0.0) * 0.8 + back * 0.26));
  col *= mix(1.0, 0.8, smoothstep(0.75, 1.0, vTint));
  float wetF = pow(1.0 - clamp(abs(V.y), 0.0, 1.0), 4.0);
  col = mix(col, col * 0.86 + uSkyCol * 0.2 * wetF, vWet);
  col = almondHaze(col, vW);
  if (any(isnan(col)) || any(isinf(col))) col = vec3(0.0);
  gl_FragColor = vec4(clamp(col, 0.0, 16.0), 1.0);
}`})}function yn(e){const t=[],a=[],i=[],l=new j("#2e421f"),u=new j("#5b782d"),r=new j("#a9b95e");for(let f=0;f<4;f++){const p=e()*q,m=e()*.12,d=.3+e()*.32,c=.1+e()*.2,x=.022+e()*.012,w=Math.cos(p)*m,v=Math.sin(p)*m,b=e()*q,h=Math.cos(b),g=Math.sin(b),A=t.length/3;for(let F=0;F<=3;F++){const y=F/3,s=x*(1-y*.85),M=w+h*c*y*y,k=v+g*c*y*y,S=d*y;F<3?t.push(M-g*s,S,k+h*s,M+g*s,S,k-h*s):t.push(M,S,k);const B=l.clone().lerp(u,Math.min(1,y*1.6)).lerp(r,Math.max(0,y*1.4-.4));for(let P=0;P<(F<3?2:1);P++)a.push(B.r,B.g,B.b)}for(let F=0;F<2;F++){const y=A+F*2;i.push(y,y+1,y+2,y+1,y+3,y+2)}i.push(A+4,A+5,A+6)}const n=new xt;return n.setAttribute("position",new ve(t,3)),n.setAttribute("color",new ve(a,3)),n.setIndex(i),n.computeVertexNormals(),n}const li=`float almH = max(position.y, 0.0);
vec3 almOrg = vec3(0.0);
#ifdef USE_INSTANCING
almOrg = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
#endif
vec2 almWp = (modelMatrix * vec4(almOrg, 1.0)).xz;
float almG = 0.55 + 0.45 * sin(uTime * 1.3 + almWp.x * 0.25 + almWp.y * 0.18) + 0.5 * almNoise(almWp * 0.07 + uTime * 0.3);
vec3 almBend = vec3(normalize(uWindBase), 0.0).xzy * almH * almH * almG * 0.55;
#ifdef USE_INSTANCING
mat3 almIm = mat3(instanceMatrix);
transformed += transpose(almIm) * almBend / max(dot(almIm[0], almIm[0]), 0.0001);
#else
transformed += almBend;
#endif`;function pn(){const e=[],t=[],a=[],i=new j("#3f5a28"),l=new j("#4a6a2c"),u=new j("#ffffff"),r=new j("#e6e1d4"),n=new j("#e8b830"),f=new j("#a8701a"),p=(v,b,h,g)=>(e.push(v,b,h),t.push(g.r,g.g,g.b),e.length/3-1);for(const[v,b]of[[1,0]]){const h=p(-.004*v,0,-.004*b,i),g=p(.004*v,0,.004*b,i),A=p(-.003*v+.006,.12,-.003*b,i),F=p(.003*v+.006,.12,.003*b,i),y=p(-.0025*v,.226,-.0025*b,i),s=p(.0025*v,.226,.0025*b,i);a.push(h,g,A,g,F,A,A,F,y,F,s,y)}for(const v of[.4,2.9]){const b=Math.cos(v),h=Math.sin(v),g=-h,A=b,F=p(0,.004,0,l),y=p(b*.05+g*.012,.03,h*.05+A*.012,l),s=p(b*.05-g*.012,.03,h*.05-A*.012,l),M=p(b*.09,.02,h*.09,l);a.push(F,y,s,y,M,s)}const m=.232,d=11;for(let v=0;v<d;v++){const b=v/d*q+v%2*.05,h=Math.cos(b),g=Math.sin(b),A=-g,F=h,y=.0065,s=.011,M=.044,k=.05,S=v%3*.002,B=p(h*s+A*y*.6,m,g*s+F*y*.6,r),P=p(h*s-A*y*.6,m,g*s-F*y*.6,r),W=p(h*M+A*y,m+.006+S,g*M+F*y,u),C=p(h*M-A*y,m+.006+S,g*M-F*y,u),G=p(h*k,m+.003+S,g*k,u);a.push(B,W,P,P,W,C,W,G,C)}const c=p(0,m+.007,0,n),x=[];for(let v=0;v<7;v++){const b=v/7*q;x.push(p(Math.cos(b)*.012,m+.002,Math.sin(b)*.012,f))}for(let v=0;v<7;v++)a.push(c,x[(v+1)%7],x[v]);const w=new xt;return w.setAttribute("position",new ve(e,3)),w.setAttribute("color",new ve(t,3)),w.setIndex(a),w.computeVertexNormals(),w}function wl(e,t,a){const i=bt(e),l=[],u=[],r=[],n=new j("#24361a"),f=new j("#557329"),p=new j("#a3b25a"),m=new j("#a39a62"),d=new j("#4d6e3a"),c=new j,x=new j,w=Math.max(2,a);for(let b=0;b<t;b++){const h=i()*q,g=Math.sqrt(i())*.13,A=.18+i()*.36,F=.08+i()*.26,y=.011+i()*.011,s=Math.cos(h)*g,M=Math.sin(h)*g,k=h+(i()-.5)*1.6,S=Math.cos(k),B=Math.sin(k),P=(i()-.5)*1.2,W=i();x.copy(p),W<.13?x.copy(m):W<.35&&x.lerp(d,.6);const C=l.length/3;for(let G=0;G<=w;G++){const L=G/w,$=y*(1-Math.pow(L,1.6)*.92),ee=F*L*L,me=s+S*ee,be=M+B*ee,Re=A*L*(1-.2*F*L),$e=k+Math.PI/2+P*L,U=Math.cos($e)*$,re=Math.sin($e)*$;G<w?l.push(me-U,Re,be-re,me+U,Re,be+re):l.push(me,Re,be),c.copy(n).lerp(f,Math.min(1,L*1.7)).lerp(x,Math.max(0,L*1.5-.45));for(let K=0;K<(G<w?2:1);K++)u.push(c.r,c.g,c.b)}for(let G=0;G<w-1;G++){const L=C+G*2;r.push(L,L+1,L+2,L+1,L+3,L+2)}r.push(C+(w-1)*2,C+(w-1)*2+1,C+w*2)}{const b=.42+i()*.12,h=(i()-.5)*.12,g=(i()-.5)*.12,A=new j("#7d8a4a"),F=new j("#9c8f5e"),y=l.length/3;l.push(-.0015,0,0,.0015,0,0,h*.5-.0012,b*.6,g*.5,h*.5+.0012,b*.6,g*.5,h,b,g);for(let s=0;s<5;s++)u.push(A.r,A.g,A.b);r.push(y,y+1,y+2,y+1,y+3,y+2,y+2,y+3,y+4);for(let s=0;s<4;s++){const M=.68+s*.08,k=s*2.1,S=h*M*M,B=b*M,P=g*M*M,W=l.length/3;l.push(S,B,P,S+Math.cos(k)*.035,B-.012,P+Math.sin(k)*.035,S+Math.cos(k+.35)*.03,B-.004,P+Math.sin(k+.35)*.03);for(let C=0;C<3;C++)u.push(F.r,F.g,F.b);r.push(W,W+1,W+2)}}const v=new xt;return v.setAttribute("position",new ve(l,3)),v.setAttribute("color",new ve(u,3)),v.setIndex(r),v.computeVertexNormals(),v}function xn(e){const t=bt(e),a=[],i=[],l=[],u=(w,v,b,h)=>(a.push(w,v,b),i.push(h.r,h.g,h.b),a.length/3-1),r=new j("#4e6a2c"),n=new j("#3f5c27"),f=new j("#2b2f86"),p=new j("#4a55c0"),m=new j("#8f9be0"),d=new j("#dfe4f2"),c=new j;for(let w=0;w<3;w++){const v=t()*q,b=.012+t()*.03,h=Math.cos(v)*b,g=Math.sin(v)*b,A=.1+t()*.07,F=(t()-.5)*.03,y=(t()-.5)*.03;l.push(u(h-.002,0,g,r),u(h+.002,0,g,r),u(h+F*.5,A*.55,g+y*.5,r));const s=7;for(let M=0;M<s;M++){const k=M/(s-1),S=A*(.5+.5*k),B=M*2.4+w*1.3,P=.011*(1-.6*k),W=h+F*k+Math.cos(B)*P,C=g+y*k+Math.sin(B)*P,G=.0065*(1-.35*k);c.copy(f).lerp(p,k*.8).lerp(m,Math.max(0,k-.65)*2);const L=u(W,S+G*.9,C,c),$=u(W,S-G*1.1,C,d),ee=[];for(let me=0;me<3;me++){const be=me/3*q+B;ee.push(u(W+Math.cos(be)*G,S-G*.25,C+Math.sin(be)*G,c))}for(let me=0;me<3;me++)l.push(L,ee[me],ee[(me+1)%3],$,ee[(me+1)%3],ee[me])}}for(let w=0;w<4;w++){const v=t()*q,b=Math.cos(v),h=Math.sin(v),g=-h,A=b,F=.13+t()*.08,y=.0035,s=u(g*y,0,A*y,n),M=u(-g*y,0,-A*y,n),k=u(b*F*.45+g*y,.07,h*F*.45+A*y,n),S=u(b*F*.45-g*y,.07,h*F*.45-A*y,n),B=u(b*F,.025,h*F,n);l.push(s,M,k,M,S,k,k,S,B)}const x=new xt;return x.setAttribute("position",new ve(a,3)),x.setAttribute("color",new ve(i,3)),x.setIndex(l),x.computeVertexNormals(),x}function vn(){const e=new vo(1,22,14),t=e.attributes.position,a=[],i=new j,l=new j("#9b978a"),u=new j("#57544c"),r=new j("#5d6c38"),n=new j("#a39478"),f=[[.62,.35,.7,.78],[-.75,.25,.3,.8],[.1,.3,-.95,.83]].map(([p,m,d,c])=>{const x=Math.hypot(p,m,d);return[p/x,m/x,d/x,c]});for(let p=0;p<t.count;p++){let m=t.getX(p),d=t.getY(p),c=t.getZ(p);const x=1+.32*(E0(m*1.3+4,c*1.3+d*1.1,4)-.47)+.08*(Mt(m*5,d*5+c*3)-.5)+.03*(Mt(m*11+2,d*11+c*7)-.5);m*=x,c*=x,d=d*x*.62;for(const[w,v,b,h]of f){const g=m*w+d*v*1.6+c*b-h;g>0&&(m-=w*g*.85,d-=v*g*.85/1.6,c-=b*g*.85)}d>.46&&(d=.46+(d-.46)*.4),d<-.25&&(d=-.25+(d+.25)*.3),t.setXYZ(p,m,d,c),i.copy(l).lerp(n,ge(.5,.8,Mt(m*1.6+9,c*1.6-d))*.35),i.lerp(u,ge(.45,.8,Mt(m*3+1,c*3+d*2))*.6),i.multiplyScalar(.93+.07*Math.sin(d*21+Mt(m*2,c*2)*3)),i.lerp(r,ge(.15,.5,d)*ge(.45,.7,Mt(m*2.2,c*2.2))),a.push(i.r,i.g,i.b)}return e.setAttribute("color",new ve(a,3)),e.computeVertexNormals(),e}function gl(e,t,a,i,l){let u=.2,r=1.6;for(let n=0;n<22;n++){const f=(u+r)/2,p=t+Math.cos(e)*i*f,m=a+Math.sin(e)*l*f;Ge(p,m)<0?u=f:r=f}return[t+Math.cos(e)*i*r,a+Math.sin(e)*l*r]}function wn(e,t){const a=[];for(let p=0;p<190;p++){const[m,d]=gl(e()*q,D.x,D.z,D.ax,D.az),c=m+(e()-.5)*3,x=d+(e()-.5)*3;Xt(c,x)<2||Math.hypot(c-12,x-47.5)<3||a.push([c,x,.25+Math.pow(e(),2.2)*1.5])}for(let p=0;p<46;p++){const[m,d]=gl(e()*q,dt.x,dt.z,3,3);a.push([m+(e()-.5)*1.6,d+(e()-.5)*1.6,.2+Math.pow(e(),2)*1.1])}for(let p=0;p<16;p++)a.push([Qe.x+3+(e()-.5)*9,Qe.z-3+(e()-.5)*7,.3+e()*.9]);const i=new ut(vn(),t,a.length),l=new Le,u=new Ze,r=new Co,n=new H,f=new H;return a.forEach(([p,m,d],c)=>{r.set((e()-.5)*.4,e()*q,(e()-.5)*.4),i.setMatrixAt(c,l.compose(f.set(p,Ge(p,m)-.12*d,m),u.setFromEuler(r),n.set(d*(.8+e()*.6),d*(.7+e()*.5),d*(.8+e()*.6))))}),i.computeBoundingSphere(),i.receiveShadow=!0,i.userData.list=a,i}function gn(e,t){const a=new b0,i=ne.bx-ne.ax,l=ne.bz-ne.az,u=Math.hypot(i,l),r=i/u,n=l/u,f=Math.atan2(r,n),p=new Ze,m=new Co,d=new Le,c=new H,x=new H,w=new j,v=["#7a6a58","#8b7a66","#6a5b4b","#93856f","#5f5244"].map(s=>new j(s)),b=Math.floor(u/.27),h=new ut(new Xo(ne.w,.06,.24),t,b);let g=0;for(let s=0;s<b;s++){if(s>3&&e()<.04)continue;const M=(s+.5)*.27;m.set((e()-.5)*.03,f+(e()-.5)*.04,(e()-.5)*.04),h.setMatrixAt(g,d.compose(c.set(ne.ax+r*M+(e()-.5)*.04,ne.y+(e()-.5)*.015,ne.az+n*M),p.setFromEuler(m),x.set(1-e()*.06,1,1))),h.setColorAt(g,w.copy(v[Math.floor(e()*v.length)]).multiplyScalar(.9+e()*.2)),g++}h.count=g;const A=new ut(new wi(.1,.12,1,9),t,64);let F=0;for(let s=.6;s<u;s+=2.3)for(const M of[-1,1]){const k=ne.ax+r*s+n*M*(ne.w*.5-.05),S=ne.az+n*s-r*M*(ne.w*.5-.05),B=Math.min(-.2,Ge(k,S)-.4),P=ne.y+(s>u-2.5?1.1:.05);A.setMatrixAt(F,d.compose(c.set(k,(B+P)/2,S),p.identity(),x.set(1,P-B,1))),A.setColorAt(F,w.copy(v[F%v.length]).multiplyScalar(.8)),F++}A.count=F;const y=new ut(new Xo(.14,.16,u),t,2);[-1,1].forEach((s,M)=>{y.setMatrixAt(M,d.compose(c.set((ne.ax+ne.bx)/2+n*s*.75,ne.y-.11,(ne.az+ne.bz)/2-r*s*.75),p.setFromAxisAngle(new H(0,1,0),f),x.set(1,1,1))),y.setColorAt(M,v[4])});for(const s of[h,A,y])s.castShadow=!0,s.receiveShadow=!0,s.computeBoundingSphere(),a.add(s);return{group:a,ux:r,uz:n,yaw:f,len:u}}const at={L:4,B:1.36,strakes:6,lap:.011,skin:.022,lockX:-.3,lockY:.235,lockZ:.668};function r0(e){const t=ge(.55,1,e);return{halfW:at.B/2*Math.pow(Math.max(0,Math.sin(Math.PI*(.14+.86*e))),.62),top:.15+.2*t*t,depth:.55*(.82+.18*Math.sin(Math.PI*e))}}function P0(e,t,a,i){const l=r0(e),u=Math.max(0,Math.sin(t)),r=Math.cos(t),n=-l.depth*.6*Math.pow(Math.max(u,1e-4),-.4)*r;let p=-l.halfW*Math.sin(t),m=-n;const d=Math.hypot(p,m);return d>1e-9?(p/=d,m/=d):(p=-1,m=0),i[0]=(e-.5)*at.L,i[1]=l.top-l.depth*Math.pow(u,.6)+p*a,i[2]=l.halfW*r+m*a,i[3]=0,i[4]=p,i[5]=m,i}function Gl(e,t){const a=r0(e),i=Math.min(1,Math.abs(t)/Math.max(a.halfW-at.skin,.001));return a.top-a.depth*Math.pow(Math.sqrt(Math.max(0,1-i*i)),.6)+at.skin}function si(e,t){const a=r0(e),i=Math.min(1,Math.max(0,(a.top-t)/a.depth));return a.halfW*Math.cos(Math.asin(Math.min(1,Math.pow(i,1/.6))))-at.skin}const xi=[[-.26,.2,.72],[-.13,.15,.79],[0,.14,.81],[.13,.15,.79],[.26,.2,.72]];function vi(e,t){let a=-9;for(const i of[-.045,0,.045])a=Math.max(a,Gl(e,t+i)+.022);return a}function $o(){const e=[],t=[],a=[],i=[];return{v(l,u,r,n,f,p,m,d){return e.push(l,u,r),t.push(n,f,p,m),a.push(d),e.length/3-1},grid(l,u,r){for(let n=0;n<u-1;n++)for(let f=0;f<r-1;f++){const p=l[n*r+f],m=l[(n+1)*r+f],d=l[n*r+f+1],c=l[(n+1)*r+f+1];i.push(p,m,d,d,m,c)}},tri(l,u,r){i.push(l,u,r)},sweep(l,u,r,n,f,p,m,d){const c=l.length,x=n.length,w=[];for(let v=0;v<c;v++){const b=[];for(const[h,g]of n)b.push([l[v][0]+u[v][0]*h+r[v][0]*g,l[v][1]+u[v][1]*h+r[v][1]*g,l[v][2]+u[v][2]*h+r[v][2]*g]);w.push(b)}for(let v=0;v<x;v++){const b=(v+1)%x,h=[];for(let g=0;g<c;g++)for(const A of[v,b]){const F=w[g][A];h.push(this.v(F[0],F[1],F[2],m(g),A*.37+v*.11,f,p,-1))}this.grid(h,c,2)}if(d)for(const v of[0,c-1]){const b=this.v(l[v][0],l[v][1],l[v][2],m(v),.5,f,p,-1),h=w[v].map((g,A)=>this.v(g[0],g[1],g[2],m(v)+A*.05,A*.2,f,p,-1));for(let g=0;g<x;g++)this.tri(b,h[g],h[(g+1)%x])}},box(l,u,r,n,f,p,m,d,c){const x=[],w=[],v=[],b=n/2;c?(x.push([l,u,r-p/2],[l,u,r+p/2]),w.push([1,0,0],[1,0,0])):(x.push([l-b,u,r],[l+b,u,r]),w.push([0,0,1],[0,0,1])),v.push([0,1,0],[0,1,0]);const h=c?n/2:p/2,g=f/2;this.sweep(x,w,v,[[-h,-g],[h,-g],[h,g],[-h,g]],m,d,A=>A*(c?p:n)+l*3.1+r*1.7,!0)},geo(){const l=new xt;return l.setAttribute("position",new ve(e,3)),l.setAttribute("aBw",new ve(t,4)),l.setAttribute("aBe",new ve(a,1)),l.setIndex(i),l.computeVertexNormals(),l.computeBoundingSphere(),l}}}function bn(e){const t=$o(),a=[0,0,0,0,0,0],i=40,l=at.strakes,u=4,r=Math.PI/2,n=[];for(let f=0;f<l*2;f++)n.push(e());for(const f of[1,-1])for(let p=0;p<l;p++){const m=[];for(let d=0;d<u;d++){const c=d/(u-1),x=(p+c)/l,w=f>0?x*r:Math.PI-x*r;for(let v=0;v<=i;v++)P0(v/i,w,at.lap*c,a),m.push(t.v(a[0],a[1],a[2],a[0],x*.9*f,0,n[p+(f>0?0:l)],p+c*.999))}if(t.grid(m,u,i+1),p<l-1){const d=[],c=(p+1)/l,x=f>0?c*r:Math.PI-c*r;for(const w of[at.lap,0])for(let v=0;v<=i;v++)P0(v/i,x,w,a),d.push(t.v(a[0],a[1],a[2],a[0],c*.9*f,0,n[p],p+.999));t.grid(d,2,i+1)}}{const p=[];for(let m=0;m<=24;m++){const d=m/24*Math.PI,c=d<r?d/r:(Math.PI-d)/r;for(let x=0;x<=i;x++)P0(x/i,d,-.022,a),p.push(t.v(a[0],a[1],a[2],a[0],c*.9,11,.5,c*l))}t.grid(p,25,i+1)}{const p=[],m=[],d=r0(0),c=d.top-d.depth*.45;for(let y=0;y<=24;y++)P0(0,y/24*Math.PI,at.lap,a),p.push([a[1],a[2]]),P0(0,y/24*Math.PI,-.022,a),m.push([a[1],a[2]]);const x=-4/2-.014,w=-4/2+.02,v=t.v(x,c,0,0,0,0,.3,-1),b=t.v(w,c,0,0,0,11,.4,-1),h=p.map(y=>t.v(x,y[0],y[1],y[1],y[0],0,.3,-1)),g=m.map(y=>t.v(w,y[0],y[1],y[1],y[0],11,.4,-1));for(let y=0;y<=24;y++){const s=(y+1)%25;t.tri(v,h[s],h[y]),t.tri(b,g[y],g[s])}const A=d.top+.03,F=d.halfW+.01;t.box(-4/2+.003,A-.012,0,.05,.03,F*2,12,.6,!0)}{const f=[],p=[],m=[],d=[];for(let h=0;h<=26;h++){const g=h/26;P0(g,r,0,a),f.push([a[0],a[1],0])}for(let h=1;h<=7;h++)f.push([at.L/2,r0(1).top-r0(1).depth+h/7*(r0(1).depth+.045),0]);for(let h=0;h<f.length;h++){const g=f[Math.max(0,h-1)],A=f[Math.min(f.length-1,h+1)],F=A[0]-g[0],y=A[1]-g[1],s=Math.hypot(F,y)||1;p.push([0,0,1]),m.push([y/s,-F/s,0]);const M=Math.min(1,f[h][0]/at.L+.5);d.push(.05+.065*(1-ge(0,.32,M)))}const c=h=>f[h][0]+f[h][1];for(let h=0;h<f.length-1;h++){const g=h>26?.026:.035;t.sweep([f[h],f[h+1]],[p[h],p[h+1]],[m[h],m[h+1]],[[-g,-.012],[g,-.012],[g,d[h]],[-g,d[h]]],0,.5,A=>c(h+A),h===0)}const x=f.slice(22),w=p.slice(22),v=m.slice(22),b=x.map((h,g)=>d[22+g]);for(let h=0;h<x.length-1;h++)t.sweep([x[h],x[h+1]],[w[h],w[h+1]],[v[h],v[h+1]],[[-.009,b[h]-.002],[.009,b[h]-.002],[.009,b[h]+.006],[-.009,b[h]+.006]],3,.5,g=>c(h+g),!1)}return{A:t,o:a,NX:i,H:r}}function Mn(e,t){const{A:a,o:i,NX:l}=e;for(const r of[1,-1]){const n=[],f=[],p=[],m=[],d=[],c=[],x=[],w=[];for(let v=0;v<=l;v++){const b=v/l;P0(b,r>0?0:Math.PI,-.022/2,i);const h=Math.min(1,b+.01),g=Math.max(0,b-.01),A=r0(h).halfW-r0(g).halfW,F=(h-g)*at.L,y=Math.hypot(F,A)||1,s=[-A/y*r*0,0,0];if(s[0]=-A/y*r,s[2]=F/y*r,n.push([i[0],i[1],i[2]]),f.push(s),p.push([0,1,0]),P0(b,r>0?.02:Math.PI-.02,at.lap+.012,i),m.push([i[0],r0(b).top-.03,i[2]]),d.push(s),b>.06&&b<.93){const k=si(b,-.014)-.011;k>.05&&(c.push([i[0],-.014,k*r]),x.push(s),w.push([0,1,0]))}}a.sweep(n,f,p,[[-.036,-.012],[.036,-.012],[.032,.026],[-.032,.026]],12,.35+.2*r,v=>n[v][0],!0),a.sweep(m,d,p,[[-.012,-.018],[.014,-.016],[.014,.016],[-.012,.018]],2,.55,v=>m[v][0],!0),c.length>1&&a.sweep(c,x,w,[[-.011,-.026],[.011,-.026],[.011,0],[-.011,0]],12,.45,v=>c[v][0],!0)}for(let r=0;r<11;r++){const n=.06+r*.083,f=[],p=[],m=[];for(let d=0;d<=22;d++)P0(n,.05+d/22*(Math.PI-.1),-.022-.011,i),f.push([i[0],i[1],i[2]]),p.push([1,0,0]),m.push([0,-i[4],-i[5]]);a.sweep(f,p,m,[[-.017,-.011],[.017,-.011],[.017,.011],[-.017,.011]],11,.4+t()*.3,d=>d*.06+r*1.3,!0)}for(const[r,n,f]of xi){const p=[],m=[],d=[];for(let c=0;c<=18;c++){const x=n+(f-n)*c/18;p.push([(x-.5)*at.L,vi(x,r),r]),m.push([0,0,1]),d.push([0,1,0])}a.sweep(p,m,d,[[-.046,0],[.046,0],[.044,.016],[-.044,.016]],17,t(),c=>p[c][0]+r*7,!0)}const u=(r,n,f,p,m)=>{const d=r/at.L+.5,c=Math.min(si(d-n/2/at.L,f-p),si(d+n/2/at.L,f-p));a.box(r,f-p/2,0,n,p,c*2-.004,12,m,!0)};u(-.86,.24,.032,.032,.3),u(.98,.2,.05,.03,.7);for(const r of[-1.86,-1.69,-1.52])u(r,.155,.045,.026,t());{const r=-.86/at.L+.5,n=vi(r,0)+.016;a.box(-.86,(n+0)/2,0,.045,-n,.045,12,.5,!1)}{const r=r0(.955);a.box(1.84,r.top-.01,0,.26,.026,Math.max(.06,(r.halfW-at.skin)*1.6),12,.6,!1)}for(const r of[1,-1]){const n=r0(at.lockX/at.L+.5),f=(n.halfW-at.skin/2)*r;a.box(at.lockX,n.top+.035,f,.2,.022,.07,2,.8,!1),a.box(at.lockX,n.top+.048,f,.07,.005,.05,3,.5,!1)}{const r=new bi(.026,.0055,5,12);r.rotateY(Math.PI/2),r.translate(1.85,.32,0);const n=r.attributes.position,f=[];for(let m=0;m<n.count;m++)f.push(a.v(n.getX(m),n.getY(m),n.getZ(m),m*.01,.2,13,.5,-1));const p=r.index.array;for(let m=0;m<p.length;m+=3)a.tri(f[p[m]],f[p[m+1]],f[p[m+2]]);r.dispose()}return a.geo()}function zn(){const e=$o(),t=12,a=[[-.552,.008,.008,6],[-.548,.016,.016,6],[-.43,.018,.018,6],[-.415,.022,.022,6],[-.13,.025,.025,6],[-.13,.025,.025,4],[-.125,.029,.029,4],[.125,.029,.029,4],[.13,.025,.025,4],[.13,.025,.025,6],[.6,.023,.023,6],[1.08,.02,.02,6],[1.18,.028,.016,6],[1.3,.055,.011,6],[1.42,.066,.009,6],[1.42,.066,.009,5],[1.62,.07,.008,5],[1.685,.06,.007,5],[1.7,.03,.005,5]],i=[];for(const[l,u,r,n]of a)for(let f=0;f<=t;f++){const p=f/t*q,m=Math.cos(p),d=Math.sin(p),c=u>.04?Math.pow(Math.abs(d),.6)*Math.sign(d):d;i.push(e.v(l,m*u,c*r,l,f/t*.12,n,.5,-1))}e.grid(i,a.length,t+1);for(const l of[0,a.length-1]){const u=e.v(a[l][0],0,0,a[l][0],0,a[l][3],.5,-1);for(let r=0;r<t;r++)e.tri(u,i[l*(t+1)+r],i[l*(t+1)+r+1])}return e.geo()}function Sn(){const e=$o(),t=new bi(.031,.006,5,10,Math.PI);t.rotateX(Math.PI),t.rotateY(Math.PI/2);const a=new wi(.008,.008,.08,6);a.translate(0,-.074,0);for(const i of[t,a]){const l=i.attributes.position,u=[];for(let n=0;n<l.count;n++)u.push(e.v(l.getX(n),l.getY(n),l.getZ(n),n*.013,.3,3,.5,-1));const r=i.index.array;for(let n=0;n<r.length;n+=3)e.tri(u[r[n]],u[r[n+1]],u[r[n+2]]);i.dispose()}return e.geo()}const kn=`
uniform vec3 uBoatSun;
varying vec4 vBw; varying vec3 vBo; varying float vBe;
float almBoatHalf(float x){ float t = clamp(x / 4.0 + 0.5, 0.0, 1.0); return 0.68 * pow(max(sin(3.14159265 * (0.14 + 0.86 * t)), 0.0) + 0.0001, 0.62); }
float almBoatTop(float x){ float t = clamp(x / 4.0 + 0.5, 0.0, 1.0); float b = smoothstep(0.55, 1.0, t); return 0.15 + 0.2 * b * b; }
`,An=`
float bK = mod(vBw.z + 0.25, 10.0) - 0.25; float bIn = step(9.5, vBw.z);
vec2 bG = vBw.xy; float bT = vBw.w; float bY = vBo.y;
float bFw = length(fwidth(bG)) + 1e-5;
float bAaF = 1.0 - smoothstep(0.003, 0.015, bFw); float bAaM = 1.0 - smoothstep(0.015, 0.06, bFw);
float bWarp = almNoise(vec2(bG.x * 1.3, bG.y * 5.0 + bT * 17.0)) * 2.2;
float bGr = almNoise(vec2(bG.x * 2.2 + bWarp, bG.y * 38.0 + bWarp * 2.0 + bT * 31.0));
float bFi = almNoise(vec2(bG.x * 9.0, bG.y * 150.0 + bT * 13.0));
float bRing = mix(0.5, bGr, bAaM) * 0.7 + mix(0.5, bFi, bAaF) * 0.3;
float bSp = almNoise(bG * vec2(7.0, 11.0) + bT * 9.0) * 0.6 + mix(0.5, almNoise(bG * vec2(31.0, 47.0) + 3.0), bAaM) * 0.4;
float bEf = fract(max(vBe, 0.0)); float bHasE = step(0.0, vBe);
float bNear = 1.0 - smoothstep(2.0, 18.0, length(vHzW - cameraPosition));
vec3 bWoodG = mix(vec3(0.27, 0.245, 0.21), vec3(0.39, 0.355, 0.31), bRing);
vec3 bC = vec3(0.4); float bR = 0.7; float bM = 0.0; float bH = 0.0;
if (bK < 0.5) {
  float sheerS = bHasE * (1.0 - step(1.0, vBe));
  vec3 pc = mix(vec3(0.16, 0.29, 0.31) * (0.92 + 0.16 * bT), vec3(0.47, 0.44, 0.38), sheerS);
  pc = mix(pc, pc * 1.1 + 0.015, smoothstep(-0.05, 0.25, bY) * 0.5 * (0.6 + 0.4 * bSp));
  pc = mix(pc, vec3(0.44, 0.43, 0.39), step(-0.19, bY) * (1.0 - step(-0.155, bY)));
  float af = 1.0 - step(-0.19, bY);
  pc = mix(pc, vec3(0.24, 0.125, 0.095) * (0.85 + 0.3 * bSp), af);
  float wear = 0.25 + 0.45 * smoothstep(0.75, 1.0, bEf) * bHasE + 0.3 * smoothstep(1.2, 1.9, bG.x) + 0.3 * smoothstep(0.1, 0.18, bY);
  float chip = smoothstep(0.66, 0.72, bSp + wear * 0.25) * (1.0 - af);
  bC = mix(pc, bWoodG, chip); bR = mix(0.58, 0.84, chip); bH = (1.0 - chip) * 0.6 + bRing * 0.3 * chip;
  bC *= mix(0.7, 1.0, mix(1.0, smoothstep(0.0, 0.14, bEf), bHasE));
  float wet = 1.0 - smoothstep(-0.2, -0.07, bY + (almNoise(vec2(bG.x * 3.0, 1.7)) - 0.5) * 0.05);
  bC *= mix(1.0, 0.62, wet); bR = mix(bR, 0.3, wet);
  bC = mix(bC, vec3(0.11, 0.13, 0.075), smoothstep(-0.25, -0.21, bY) * (1.0 - smoothstep(-0.2, -0.17, bY)) * 0.45);
} else if (bK < 1.5) {
  float low = 1.0 - smoothstep(-0.36, -0.12, bY);
  float chip = smoothstep(0.6, 0.7, bSp + (0.3 + 0.5 * low) * 0.25);
  bC = mix(vec3(0.42, 0.39, 0.325) * (0.94 + 0.12 * bT), bWoodG * vec3(1.0, 0.95, 0.88), chip);
  bC *= mix(0.78, 1.0, mix(1.0, smoothstep(0.0, 0.16, bEf), bHasE));
  bC *= mix(1.0, 0.55, low * 0.8); bR = mix(mix(0.72, 0.86, chip), 0.42, low * 0.6);
  bH = (1.0 - chip) * 0.5 + bRing * 0.35;
} else if (bK < 2.5) {
  float worn = smoothstep(0.55, 0.75, bSp);
  bC = mix(mix(vec3(0.21, 0.12, 0.055), vec3(0.39, 0.25, 0.13), bRing) * (0.9 + 0.2 * bT), bWoodG * 1.04, worn * 0.7);
  bR = mix(0.38, 0.8, worn); bH = bRing;
} else if (bK < 3.5) {
  float vg = smoothstep(0.45, 0.7, bSp);
  bC = mix(vec3(0.34, 0.235, 0.13), vec3(0.19, 0.28, 0.235), vg); bM = mix(0.85, 0.1, vg); bR = mix(0.4, 0.8, vg); bH = bSp;
} else if (bK < 4.5) {
  bC = vec3(0.16, 0.095, 0.055) * (0.85 + 0.3 * bSp); bR = 0.72; bH = bSp;
} else if (bK < 5.5) {
  float chip = smoothstep(0.6, 0.7, bSp + 0.25 * smoothstep(1.55, 1.7, bG.x));
  bC = mix(vec3(0.44, 0.41, 0.345), vec3(0.37, 0.3, 0.22) * (0.7 + 0.4 * bRing), chip); bR = mix(0.55, 0.82, chip); bH = 1.0 - chip;
} else if (bK < 6.5) {
  vec3 sw = mix(vec3(0.34, 0.235, 0.13), vec3(0.52, 0.4, 0.26), bRing) * (0.92 + 0.16 * bT);
  float grip = 1.0 - smoothstep(-0.44, -0.4, bG.x);
  bC = mix(sw, sw * 0.55, grip); bR = mix(0.42, 0.62, grip); bH = bRing;
} else {
  bC = bWoodG * vec3(1.02, 0.97, 0.9) * (0.9 + 0.2 * bT) * mix(1.0, 0.8, smoothstep(0.55, 0.8, bSp)); bR = 0.84; bH = bRing;
}
diffuseColor.rgb = clamp(bC, 0.0, 1.0);`,Bn=`
if (bIn > 0.5) {
  vec3 bSd = normalize(uBoatSun + vec3(0.0, 1e-4, 0.0));
  float bDy = max(almBoatTop(vBo.x) + 0.02 - vBo.y, 0.0);
  vec2 bHit = vBo.xz + bSd.xz * (bDy / max(bSd.y, 0.06));
  float bHw = almBoatHalf(bHit.x); float bPen = 0.015 + 0.06 * bDy;
  float bLit = (1.0 - smoothstep(bHw - bPen, bHw + bPen, abs(bHit.y))) * smoothstep(-2.0 - bPen, -2.0 + bPen, bHit.x) * (1.0 - smoothstep(2.0 - bPen, 2.0 + bPen, bHit.x));
  bLit = mix(1.0, bLit, smoothstep(0.0, 0.03, bDy));
  reflectedLight.directDiffuse *= bLit; reflectedLight.directSpecular *= bLit;
  float bSkyO = mix(0.5, 1.0, smoothstep(-0.42, 0.12, vBo.y));
  reflectedLight.indirectDiffuse *= bSkyO; reflectedLight.indirectSpecular *= bSkyO;
}`;function Fn(e){const t=Wt(new gt({color:"#ffffff",roughness:.7,metalness:0,side:Yt}),"boat",{vertexHead:"attribute vec4 aBw; attribute float aBe; varying vec4 vBw; varying vec3 vBo; varying float vBe;",vertex:"vBw = aBw; vBo = position; vBe = aBe;",fragmentHead:Zo+kn,color:An,normal:"normal = almLandBump(normal, bH, 0.0012 * bNear, faceDirection);",uniforms:{uBoatSun:e}}),a=t.onBeforeCompile;return t.onBeforeCompile=(i,l)=>{a.call(t,i,l),i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(bR, 0.05, 1.0);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = clamp(bM, 0.0, 1.0);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Bn)},t}function Cn(e,t,a,i,l){const u=new b0,r=bt(41077),n={value:new H(0,1,0)},f=Fn(n),p=new Bt(Mn(bn(r),r),f);p.castShadow=!0,p.name="boat-hull";const m=new ut(zn(),f,2),d=new ut(Sn(),f,2);m.castShadow=!0,m.frustumCulled=!1,d.frustumCulled=!1,m.name="boat-oars",d.name="boat-locks",u.add(p,m,d);const c=420,x=new Float32Array(c*4),w=new Float32Array(c*4);for(let h=0;h<c;h++){const g=(l()-.5)*3,A=.5*Math.pow(Math.sin(Math.PI*(.14+.86*(g/4+.5))),.62)*.75,F=l(),y=(l()-.5)*2*A,s=l()*q,M=Math.min(.78,Math.max(.16,g/at.L+.5)),k=Math.max(-.31,Math.min(.31,y));let S=xi[0],B=9;for(const C of xi)Math.abs(C[0]-k)<B&&(B=Math.abs(C[0]-k),S=C);const W=B<.046&&M>S[1]&&M<S[2]?vi(M,S[0])+.019:Gl(M,k)+.006;x.set([(M-.5)*at.L,W+F*.002,k,s],h*4),w.set([.55+l()*.5,l(),l(),0],h*4)}u.add(H0(a,i,x,w));const v=ne.bx-e.ux*2.2+e.uz*1.95,b=ne.bz-e.uz*2.2-e.ux*1.95;return u.position.set(v,_o.y,b),u.rotation.y=e.yaw-Math.PI/2+.16,u.userData.rig=Wn(m,d,n),Il(u),u}const ft={df:.42,psiC:.58,psiF:-.46,eIn:.39,eOut:.16,psiRest:-.95,eRest:.31,rate:.6,rateRun:.8};function Tn(e,t){if(e<ft.df){const a=e/ft.df;t.psi=ft.psiC+(ft.psiF-ft.psiC)*(.5-.5*Math.cos(Math.PI*a)),t.lift=0,t.fe=0,t.drive=Math.sin(Math.PI*a),t.lean=.5-.5*Math.cos(Math.PI*a)}else{const a=(e-ft.df)/(1-ft.df);t.psi=ft.psiF+(ft.psiC-ft.psiF)*(.5-.5*Math.cos(Math.PI*a)),t.lift=ge(0,.12,a)*(1-ge(.86,1,a)),t.fe=ge(.08,.3,a)*(1-ge(.62,.85,a)),t.drive=0,t.lean=.5+.5*Math.cos(Math.PI*a)}return t}function Wn(e,t,a){return{oars:e,locks:t,sunU:a,waterU:null,ripple:null,cmd:{f:0,sx:0,run:!1,on:0,age:9},ph:0,w:0,ampP:0,ampS:0,pulse:1,rowPitch:0,eye:{s:0,h:0},blade:[new H,new H],trail:[],trT:0,sgn:1,lastX:NaN,lastZ:NaN,pud:Array.from({length:8},()=>({x:0,z:0,t0:-99,s:0})),pslot:0,idle:!1,tmp:{m:new Le,q:new Ze,q2:new Ze,e:new Co,p:new H,one:new H(1,1,1),Y:new H(0,1,0),o:{},v:new H}}}function El(e){const t=e.tmp,a=(ft.psiC+ft.psiF)/2;let i=0,l=0,u=-1;for(let r=0;r<2;r++){const n=r?e.ampS:e.ampP,f=Math.min(1,Math.abs(n)),p=e.ph-Math.floor(e.ph),m=n<0?(1-p)%1:p,d=Tn(m,t.o),c=.55+.45*f,x=e.w;let w=a+(d.psi-a)*c,v=ft.eIn+(ft.eOut-ft.eIn)*d.lift,b=d.fe*Math.PI/2;w=ft.psiRest+(w-ft.psiRest)*x,v=ft.eRest+(v-ft.eRest)*x,b=Math.PI/2+(b-Math.PI/2)*x,f>u&&(u=f,i=d.drive*f*x,l=d.lean*x*(.4+.6*f));const h=r?1:-1,g=h>0?w-Math.PI/2:Math.PI/2-w;t.p.set(at.lockX,at.lockY,h*at.lockZ),t.e.set(b*h,g,-v,"YZX"),t.q.setFromEuler(t.e),t.m.compose(t.p,t.q,t.one),e.oars.setMatrixAt(r,t.m),e.blade[r].set(1.48,0,0).applyMatrix4(t.m),t.q2.setFromAxisAngle(t.Y,g),t.m.compose(t.p,t.q2,t.one),e.locks.setMatrixAt(r,t.m)}e.oars.instanceMatrix.needsUpdate=!0,e.locks.instanceMatrix.needsUpdate=!0,e.pulse=Math.min(2,Math.max(.5,1+.3*e.w*(i/.267-1))),e.eye.s=.035*l,e.eye.h=-.005*i,e.rowPitch=e.w*(-.006*l+.004*i)}function Vl(e,t){const a=e.waterU;if(!a||!a.uBoatTr)return;const i=a.uBoatTr.value,l=e.trail;let u=0,r=1e9,n=1e9,f=-1e9,p=-1e9;for(const m of l){if(u>=12)break;const d=Math.max(0,t-m.t);i[u++].set(m.x,m.z,d,m.v);const c=3+Math.min(12,.36*m.v*d);r=Math.min(r,m.x-c),n=Math.min(n,m.z-c),f=Math.max(f,m.x+c),p=Math.max(p,m.z+c)}for(let m=u;m<12;m++)i[m].set(0,0,99,0);a.uBoatTrN.value=u>=2?u:0,u>=2?a.uBoatTrB.value.set(r,n,f,p):a.uBoatTrB.value.set(0,0,0,0),e.pud.forEach((m,d)=>{const c=t-m.t0;m.s!==0&&c>=0&&c<7?a.uOarP.value[d].set(m.x,m.z,c,m.s):a.uOarP.value[d].set(0,0,99,0)})}function Il(e){const t=e&&e.userData.rig;t&&(Object.assign(t.cmd,{f:0,sx:0,run:!1,on:0,age:9}),t.ph=0,t.w=0,t.ampP=0,t.ampS=0,t.trail.length=0,t.trT=0,t.sgn=1,t.lastX=NaN,t.lastZ=NaN,t.pud.forEach(a=>{a.x=0,a.z=0,a.t0=-99,a.s=0}),t.pslot=0,El(t),t.idle=!0,Vl(t,0))}function Nn(e,t,a){const i=e&&e.userData.rig;if(!i)return;const l=i.tmp;l.q.copy(e.quaternion).invert(),i.sunU.value.copy(X.uSunDir.value).applyQuaternion(l.q),Number.isFinite(i.sunU.value.x+i.sunU.value.y+i.sunU.value.z)||i.sunU.value.set(0,1,0);const u=i.cmd;u.age+=t;const r=u.on&&u.age<.3,n=r?u.f:0,f=r?u.sx:0,p=Math.max(-1,Math.min(1,n+.8*f)),m=Math.max(-1,Math.min(1,n-.8*f)),d=Math.max(Math.abs(p),Math.abs(m))>.05?1:0,c=e.userData,x=Number.isFinite(c.wV)?c.wV:0,w=Math.abs(x);if(i.idle&&!d&&!i.trail.length&&i.pud.every(S=>S.s===0))return;i.idle=!1,i.w<.001&&d&&(i.ph=ft.df+.05),i.ampP+=(p-i.ampP)*Math.min(1,t*3),i.ampS+=(m-i.ampS)*Math.min(1,t*3),i.w+=(d-i.w)*Math.min(1,t*(d?2.2:1.4));const v=i.ph,b=(u.run&&r?ft.rateRun:ft.rate)*(.75+.25*Math.min(1,Math.max(Math.abs(i.ampP),Math.abs(i.ampS))));if(i.w>.001?i.ph+=t*b:d||(i.w=0,i.ampP=0,i.ampS=0,i.ph=0),El(i),i.w>.5){e.updateMatrixWorld();for(let S=0;S<2;S++){const B=S?i.ampS:i.ampP;if(Math.abs(B)<.08)continue;const P=$=>Math.floor(i.ph-$)>Math.floor(v-$),W=B>=0?P(0):P(1-ft.df),C=B>=0?P(ft.df):P(0);if(!W&&!C||(l.v.copy(i.blade[S]),e.localToWorld(l.v),!Number.isFinite(l.v.x+l.v.z)))continue;const G=(.55+.45*Math.min(1,Math.abs(B)))*i.w,L=i.pud[i.pslot];L.x=l.v.x,L.z=l.v.z,L.t0=a,L.s=W?G:-G,i.pslot=(i.pslot+1)%i.pud.length,W&&i.ripple&&i.ripple(l.v.x,l.v.z,.14*G)}}i.pud.forEach(S=>{S.s!==0&&a-S.t0>7&&(S.s=0)});const h=e.rotation.y,g=Math.cos(h),A=-Math.sin(h),F=e.position.x,y=e.position.z,s=i.trail;Number.isFinite(i.lastX)&&Math.hypot(F-i.lastX,y-i.lastZ)>1.5&&(s.length=0),i.lastX=F,i.lastZ=y,w>.1&&(i.sgn=x>=0?1:-1);const M=F-g*1.75*i.sgn,k=y-A*1.75*i.sgn;for(s.length&&(s[0].x=M,s[0].z=k,s[0].t=a,s[0].v=w),i.trT+=t,w>.06&&(s.length<2||i.trT>.8||Math.hypot(M-s[1].x,k-s[1].z)>1.6)&&(s.length||s.push({x:M,z:k,t:a,v:w}),s.splice(1,0,{x:M,z:k,t:a,v:w}),i.trT=0,s.length>12&&(s.length=12));s.length>1&&a-s[s.length-1].t>12;)s.pop();s.length===1&&w<.06&&(s.length=0),Vl(i,a),!d&&i.w===0&&!s.length&&i.pud.every(S=>S.s===0)&&(i.idle=!0)}function bl(e,t,a){return new k0({transparent:!0,depthWrite:!1,side:Yt,uniforms:{uTime:X.uTime,uMist:X.uMist,uOpacity:{value:t},uFlat:{value:e?1:0},uNrm:{value:a||new H(0,1,0)},uMistNear:X.uMistNear,uMistX:X.uMistX,uHaze:X.uHaze,uHazeSun:X.uHazeSun,uSunDir:X.uSunDir,uHazeDensity:X.uHazeDensity},vertexShader:"varying vec3 vW; varying vec2 vUv; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uTime; uniform float uMist; uniform float uOpacity; uniform float uFlat; uniform vec3 uNrm; uniform vec2 uMistNear; uniform float uMistX;
varying vec3 vW; varying vec2 vUv;
${eo}
${to}
void main(){
  vec2 p = (uFlat > 0.5 ? vW.xz : vec2(vW.x + vW.z * 0.3, vW.y * 2.2)) * 0.022 + vec2(uTime * 0.012, uTime * 0.004);
  float n = almFbm(p + almFbm(p * 1.7 + uTime * 0.01) * 0.6);
  float a = smoothstep(0.33, 0.8, n);
  vec2 e = min(vUv, 1.0 - vUv);
  a *= smoothstep(0.0, 0.22, e.x) * smoothstep(0.0, 0.22, e.y);
  if (uFlat < 0.5) a *= smoothstep(0.0, 0.3, vUv.y) * (1.0 - smoothstep(0.35, 1.0, vUv.y));
  a *= smoothstep(uMistNear.x, uMistNear.y, length(vW - cameraPosition));
  // explore only: a flat veil fades out when the walker's eye is near its height (no edge-on sheet at eye level)
  if (uFlat > 0.5) a *= mix(1.0, smoothstep(0.0, 0.7, abs(cameraPosition.y - vW.y)), uMistX);
  if (uFlat < 0.5) {
    vec3 almMv = cameraPosition - vW;
    a *= smoothstep(0.06, 0.3, abs(dot(uNrm, almMv / max(length(almMv), 0.001))));
  }
  vec3 almMd = vW - cameraPosition;
  vec3 almMdir = almMd / max(length(almMd), 0.0001);
  float almCs = dot(almMdir, uSunDir);
  float sd = pow(max(almCs, 0.0), 4.0);
  // forward scattering: the veil glows when you look through it towards the low sun
  float almPh = almHgN(almCs, 0.68);
  vec3 col = mix(uHaze * 0.97, uHazeSun * 1.05, sd) + uHazeSun * almPh * 0.3;
  a *= 1.0 + almPh * 0.225;
  col = clamp(col, vec3(0.0), vec3(4.0));
  if (any(isnan(col))) col = uHaze;
  gl_FragColor = vec4(col, clamp(a * uOpacity * uMist, 0.0, 0.95));
}`})}function Hn(){const e=new b0,t=(i,l,u,r,n,f)=>{const p=new Bt(new Fo(i,l),bl(!0,f));return p.rotation.x=-Math.PI/2,p.position.set(u,r,n),e.add(p),p},a=(i,l,u,r,n,f,p)=>{const m=new Bt(new Fo(i,l),bl(!1,p,new H(Math.sin(f),0,Math.cos(f))));return m.position.set(u,r,n),m.rotation.y=f,e.add(m),m};return t(240,110,-5,.8,-60,.32),t(170,90,12,2.5,-62,.26),t(70,46,-2,.45,-12,.22),a(440,34,0,14,-110,0,.5),a(560,46,0,20,-150,0,.55),a(700,60,0,26,-210,0,.6),a(320,40,-118,16,-10,Math.PI/2,.45),a(320,40,122,16,-10,-Math.PI/2,.45),e}const Pn=.0105;function Rn(e){const l=[],u=[],r=[];for(let m=0;m<20;m++){const d=2.5*Math.pow(38,m/20),c=2.5*Math.pow(95/2.5,(m+1)/20),x=l.length/3;for(const[w,v]of[[-1,-1],[1,-1],[1,1],[-1,1]])l.push(w*1.06,v*1.06,0),u.push(d,c-d,m/20);r.push(x,x+1,x+2,x,x+2,x+3)}const n=new xt;n.setAttribute("position",new ve(l,3)),n.setAttribute("aSlice",new ve(u,3)),n.setIndex(r),n.boundingSphere=new Wl(new H,1e5);const f=new k0({transparent:!0,depthWrite:!1,depthTest:!0,blending:gi,side:Yt,uniforms:{uTime:X.uTime,uMist:X.uMist,uSunDir:X.uSunDir,uSunCol:X.uSunCol,uEntrance:X.uEntrance,uShadowMap:{value:null},uShadowMatrix:{value:e.shadow.matrix},uHasShadow:{value:0},uGain:{value:Pn},uBeam:{value:.9},uG:{value:.62}},vertexShader:`attribute vec3 aSlice;
varying vec3 vW; varying float vD0; varying float vSeg;
void main(){
  // a screen-covering quad at view distance d (works for any perspective camera, incl. view offsets)
  float d = aSlice.x + aSlice.y * 0.5;
  float px = max(abs(projectionMatrix[0][0]), 0.0001);
  float py = max(abs(projectionMatrix[1][1]), 0.0001);
  vec3 vp = vec3(d * (position.x + projectionMatrix[2][0]) / px, d * (position.y + projectionMatrix[2][1]) / py, -d);
  vW = cameraPosition + vp * mat3(viewMatrix);
  vD0 = aSlice.x; vSeg = aSlice.y;
  gl_Position = projectionMatrix * vec4(vp, 1.0);
}`,fragmentShader:`#include <packing>
uniform float uTime; uniform float uMist; uniform float uEntrance; uniform vec3 uSunDir; uniform vec3 uSunCol;
uniform sampler2D uShadowMap; uniform mat4 uShadowMatrix; uniform float uHasShadow;
uniform float uGain; uniform float uBeam; uniform float uG;
varying vec3 vW; varying float vD0; varying float vSeg;
${eo}
float almRayHg(float cs, float g){
  float g2 = g * g;
  float den = max(1.0 + g2 - 2.0 * g * clamp(cs, -1.0, 1.0), 0.0001);
  return (1.0 - g2) / (den * sqrt(den)) * (1.0 - g) * (1.0 - g) / (1.0 + g);
}
// 1.0 where the point in the air sees the sun, 0.0 inside a canopy shadow; y = inside the shadow box
vec2 almSunVis(vec3 wp){
  vec4 sc = uShadowMatrix * vec4(wp, 1.0);
  vec3 c = sc.xyz / max(abs(sc.w), 0.0001);
  float edge = smoothstep(0.0, 0.07, c.x) * smoothstep(0.0, 0.07, c.y) * smoothstep(0.0, 0.07, 1.0 - c.x) * smoothstep(0.0, 0.07, 1.0 - c.y);
  edge *= step(0.0, c.z) * step(c.z, 1.0);
  if (edge <= 0.0) return vec2(1.0, 0.0);
  float dep = unpackRGBAToDepth(texture2D(uShadowMap, c.xy));
  float z = c.z - 0.0015;
  #ifdef USE_REVERSED_DEPTH_BUFFER
  float lit = step(dep, z + 0.003);
  #else
  float lit = step(z, dep);
  #endif
  return vec2(mix(0.8, lit, uHasShadow), edge);
}
void main(){
  vec3 rd = vW - cameraPosition;
  float rl = length(rd);
  vec3 dir = rd / max(rl, 0.0001);
  // the slice spans [vD0, vD0 + vSeg] in view depth; along this pixel's ray that is vSeg / cos(off-axis angle)
  vec3 fwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
  float segL = vSeg / max(dot(dir, fwd), 0.2);
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  vec3 sa = cross(uSunDir, vec3(0.0, 1.0, 0.0));
  sa /= max(length(sa), 0.0001);
  vec3 sb = cross(sa, uSunDir);
  float phase = 0.1 + almRayHg(dot(dir, uSunDir), uG);
  float acc = 0.0;
  for (int k = 0; k < 2; k++) {
    float t = (float(k) + ign) * 0.5;
    vec3 wp = vW + dir * ((t - 0.5) * segL);
    float vd = rl + (t - 0.5) * segL;
    float h = wp.y;
    float dens = exp(-max(h, 0.0) * 0.085) * (1.0 - smoothstep(15.0, 28.0, h)) * smoothstep(2.5, 9.0, vd);
    if (dens <= 0.0) continue;
    vec2 sv = almSunVis(wp);
    if (sv.y <= 0.0) continue;
    vec2 q = vec2(dot(wp, sa), dot(wp, sb));
    float al = dot(wp, uSunDir);
    float n1 = almNoise(q * 0.42 + vec2(uTime * 0.045, uTime * 0.018));
    float n2 = almNoise(q * 1.35 + vec2(-uTime * 0.08, uTime * 0.05) + al * 0.015);
    float n3 = almNoise(vec2(al * 0.07 - uTime * 0.16, q.x * 0.25 + q.y * 0.1));
    float beam = mix(1.0, smoothstep(0.28, 0.78, n1 * 0.62 + n2 * 0.38), uBeam);
    float breathe = 0.78 + 0.22 * n3;
    acc += dens * beam * breathe * sv.x * sv.y;
  }
  float a = acc * 0.5 * segL * phase * uGain * (0.85 + 0.15 * uMist) * (0.35 + 0.65 * uEntrance);
  if (!(a > 0.00002)) discard;
  vec3 col = uSunCol * min(a, 1.5);
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(2.0)), 1.0);
}`}),p=new Bt(n,f);return p.frustumCulled=!1,p.renderOrder=5,p.name="god-rays",p.onBeforeRender=()=>{const m=e.shadow&&e.shadow.map?e.shadow.map.texture:null;f.uniforms.uShadowMap.value=m,f.uniforms.uHasShadow.value=m?1:0},p}function Dn(e,t){const i=new Float32Array(7200),l=new Float32Array(2400);for(let f=0;f<2400;f++){const p=e()<.55;i[f*3]=p?-24+e()*40:-45+e()*90,i[f*3+1]=.4+e()*(p?11:18),i[f*3+2]=p?14+e()*38:-40+e()*95,l[f]=e()}const u=new xt;u.setAttribute("position",new ve(i,3)),u.setAttribute("aSeed",new ve(l,1));const r=new k0({transparent:!0,depthWrite:!1,blending:gi,uniforms:{uTime:X.uTime,uGlow:{value:t},uScale:{value:1100},uSunDir:X.uSunDir,uEntrance:X.uEntrance},vertexShader:`attribute float aSeed; uniform float uTime; uniform float uScale; uniform vec3 uSunDir; uniform float uEntrance; varying float vA;
void main(){
  vec3 p = position;
  p.x += sin(uTime * 0.13 + aSeed * 31.0) * 1.3 + sin(uTime * 0.05 + aSeed * 7.0) * 2.0;
  p.y += sin(uTime * 0.09 + aSeed * 17.0) * 0.9;
  p.z += cos(uTime * 0.11 + aSeed * 23.0) * 1.3;
  vec4 w = modelMatrix * vec4(p, 1.0);
  vec4 mv = viewMatrix * w;
  float back = pow(max(dot(normalize(w.xyz - cameraPosition), uSunDir), 0.0), 3.0);
  float tw = 0.5 + 0.5 * sin(uTime * (1.0 + aSeed * 2.0) + aSeed * 40.0);
  vA = (0.15 + back * 0.95) * tw * smoothstep(0.8, 4.0, -mv.z) * (0.3 + 0.7 * uEntrance);
  gl_PointSize = min(48.0, uScale * (0.05 + 0.07 * fract(aSeed * 7.3)) / max(-mv.z, 0.1));
  gl_Position = projectionMatrix * mv;
}`,fragmentShader:`uniform sampler2D uGlow; varying float vA;
void main(){ vec4 t = texture2D(uGlow, gl_PointCoord); gl_FragColor = vec4(vec3(1.0, 0.9, 0.74), t.a * t.r * vA); }`}),n=new zs(u,r);return n.frustumCulled=!1,n}function Ln(){const a=[0,0,-.1,.13,0,-.1,.13,0,.1,0,0,.1,0,0,-.1,-.13,0,-.1,-.13,0,.1,0,0,.1],i=[0,0,1,0,1,1,0,1,0,0,1,0,1,1,0,1],l=new xt;return l.setAttribute("position",new ve(a,3)),l.setAttribute("uv",new ve(i,2)),l.setIndex([0,1,2,0,2,3,4,6,5,4,7,6]),l}function Gn(e,t,a){const i=Ln(),l=new Float32Array(a*3);for(let f=0;f<a;f++)l.set([e()*q,14+e()*9,e()],f*3);i.setAttribute("aFlap",new Yo(l,3));const u=new k0({side:Yt,uniforms:{uFx:X.uFx,uWing:{value:t},uGlowAmt:{value:.4},uSunCol:X.uSunCol,uSkyCol:X.uSkyCol,uHaze:X.uHaze,uHazeSun:X.uHazeSun,uSunDir:X.uSunDir,uHazeDensity:X.uHazeDensity},vertexShader:`attribute vec3 aFlap; uniform float uFx; varying vec2 vUv; varying float vGlow; varying vec3 vW;
void main(){
  vec3 p = position;
  float a = 0.2 + 1.05 * (0.5 + 0.5 * sin(uFx * aFlap.y + aFlap.x));
  float ax = abs(p.x);
  p = vec3(sign(p.x) * ax * cos(a), ax * sin(a), p.z);
  vec4 w = vec4(p, 1.0);
#ifdef USE_INSTANCING
  w = instanceMatrix * w;
#endif
  w = modelMatrix * w;
  vW = w.xyz; vUv = uv; vGlow = aFlap.z;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,fragmentShader:`uniform sampler2D uWing; uniform float uGlowAmt; uniform vec3 uSunCol; uniform vec3 uSkyCol;
varying vec2 vUv; varying float vGlow; varying vec3 vW;
${to}
void main(){
  vec4 t = texture2D(uWing, vUv);
  if (t.a < 0.45) discard;
  vec3 V = normalize(cameraPosition - vW);
  float back = pow(max(dot(-V, uSunDir), 0.0), 3.0);
  vec3 col = t.rgb * (uSkyCol * 1.1 + uSunCol * (0.45 + back * 0.8)) + t.rgb * vec3(0.6, 0.85, 1.0) * (0.3 + vGlow) * uGlowAmt;
  gl_FragColor = vec4(almondHaze(col, vW), 1.0);
}`}),r=new ut(i,u,a);r.frustumCulled=!1;const n=new Le().makeScale(0,0,0);for(let f=0;f<a;f++)r.setMatrixAt(f,n);return r}const jo=new H(-6,8,23.5),Uo=new H(-1,7.6,-15.5);function Q0(e,t){t.lerpVectors(jo,Uo,e);const a=Math.sin(Math.PI*e);return t.y+=8.5*a,t.x+=3.2*a,t}function En(){const t=[],a=[],i=[],l=new H,u=new H,r=new H,n=new H().subVectors(Uo,jo).setY(0).normalize();n.set(-n.z,0,n.x);for(let d=0;d<2;d++){const c=t.length/3;for(let x=0;x<=140;x++){const w=x/140;Q0(w,l),Q0(Math.min(1,w+.005),u),r.subVectors(u,l).normalize(),w>=1&&(Q0(w-.005,u),r.subVectors(l,u).normalize());const v=d===0?new H().crossVectors(r,n).normalize():n.clone(),b=.55+.25*Math.sin(Math.PI*w);t.push(l.x-v.x*b,l.y-v.y*b,l.z-v.z*b,l.x+v.x*b,l.y+v.y*b,l.z+v.z*b),a.push(w,0,w,1)}for(let x=0;x<140;x++){const w=c+x*2;i.push(w,w+1,w+2,w+1,w+3,w+2)}}const f=new xt;f.setAttribute("position",new ve(t,3)),f.setAttribute("uv",new ve(a,2)),f.setIndex(i);const p=new k0({transparent:!0,depthWrite:!1,blending:gi,side:Yt,uniforms:{uTime:X.uTime,uReveal:{value:0},uFade:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime; uniform float uReveal; uniform float uFade; varying vec2 vUv;
${eo}
void main(){
  float across = 1.0 - abs(vUv.y * 2.0 - 1.0);
  float a = pow(across, 2.5) * smoothstep(vUv.x - 0.06, vUv.x, uReveal) * uFade;
  a *= 0.65 + 0.35 * sin(vUv.x * 60.0 - uTime * 3.0);
  a *= 0.5 + 0.5 * almNoise(vec2(vUv.x * 30.0 - uTime * 0.8, vUv.y * 4.0));
  gl_FragColor = vec4(vec3(0.85, 0.95, 1.0) * 1.6, clamp(a * 0.55, 0.0, 1.0));
}`}),m=new Bt(f,p);return m.frustumCulled=!1,m.renderOrder=6,m}const ni=e=>`
vec3 almVd = vHzW - cameraPosition;
vec3 almV = almVd / max(length(almVd), 0.0001);
float almBack = pow(max(dot(almV, uSunDir), 0.0), 3.0);
almTrans += diffuseColor.rgb * uSunCol * (almBack * ${e.toFixed(3)});
`;function Ca(e){const t=L0(),a=new Le,i=new Ze,l=new H,u=new H,r=new H(0,1,0),n=new j("#1b3022"),f=new j("#2f4f2e"),p=new j("#5a7642"),m=new j("#4a3b30"),d=new j,c=y=>(.55+.45*ge(.02,.22,y))*Math.pow(Math.max(0,1-y),.85)*(.82+.7*y*(1-y)),x=y=>.2*Math.pow(y,2.2),w=new wi(.08,.12,.15,e?6:4,1,!0).translate(0,.045,0);n0(t,w,a.identity(),m),w.dispose();const v=e?8:6,b=e?10:6,h=t.pos.length/3,g=Math.hypot(1,.25);for(let y=0;y<=b;y++){const s=.05+.95*y/b,M=y===b?0:c(s)*.8;for(let k=0;k<=v;k++){const S=k/v*q+s*2.6;t.pos.push(Math.cos(S)*M+x(s),s,Math.sin(S)*M),t.nor.push(Math.cos(S)/g,.25/g,Math.sin(S)/g),d.copy(n).lerp(f,.3+.3*s),t.col.push(d.r,d.g,d.b)}}for(let y=0;y<b;y++)for(let s=0;s<v;s++){const M=h+y*(v+1)+s,k=M+v+1;t.idx.push(M,k,M+1,M+1,k,k+1)}const A=e?20:9,F=e?1:1.28;for(let y=0;y<=A;y++){const s=y===A,M=s?.93:.1+.8*(y+.5)/A+(Xe(y,7.1)-.5)*.04,k=y*2.39996+Xe(y,3.3)*.6,S=c(M),B=s?0:S*(.5+.3*Xe(y,5.5)),P=s?.12:(S*.5+.07)*F,W=s?.06:(.045+.06*(1-M))*F,C=new vo(1,e?6:5,e?5:3),G=C.attributes.position;for(let $=0;$<G.count;$++){const ee=G.getX($),me=G.getY($),be=G.getZ($),Re=1+.28*(Mt(ee*2.2+y*1.7,be*2.2+me*1.9+y)-.5);G.setXYZ($,ee*Re,(me>0?me*1.3:me*.8)*Re,be*Re)}C.computeVertexNormals();const L=.45+.35*Xe(y,9.9);Mi(C,($,ee,me)=>$.copy(n).lerp(f,ge(-1,.2,me)).lerp(p,ge(.1,1.2,me)*L)),a.compose(u.set(Math.cos(k)*B+x(M),M,Math.sin(k)*B),i.setFromAxisAngle(r,k),l.set(P,W,P*.8)),n0(t,C,a),C.dispose()}return G0(t)}const Vn=new j("#1f3221"),In=new j("#4a6536"),ri=new j("#5e4a3e");function ka(e,t){const a=bt(t),i=L0(),l=new Le,u=new Ze,r=new H,n=new H,f=new H(0,1,0),p=H,m=(a()-.5)*.12,d=(a()-.5)*.06,c=new p(m*.9,.52,d),x=[];for(let h=0;h<4;h++){const g=h/4*q+a()*.9,A=.13+a()*.09,F=.7+a()*.07,y=new p(c.x+Math.cos(g)*A,F,c.z+Math.sin(g)*A),s=c.clone().lerp(y,.5);s.y+=.03;const M=g+(a()-.5)*1.4,k=.07+a()*.05,S=new p(s.x+Math.cos(M)*k,s.y+.07,s.z+Math.sin(M)*k);x.push({a:g,end:y,midp:s,subE:S,rx:.12+a()*.05,subR:.08+a()*.03})}const w=.16+a()*.04;ti(i,[new p(0,-.01,0),new p(m*.3,.26,d*.3),c],[.034,.027,.021],e?7:5,ri);const v=[],b=e?x:[x[0],x[2]];for(const h of b)ti(i,[c,h.midp,h.end],[.016,.012,.007],e?5:3,ri),v.push([h.end,e?h.rx:h.rx*1.45,h.a]),e&&(ti(i,[h.midp,h.subE],[.009,.005],3,ri),v.push([h.subE,h.subR,h.a+1]));return v.push([new p(c.x,.79,c.z),e?w:w*1.5,.3]),v.forEach(([h,g,A],F)=>{const y=new vo(1,e?9:6,e?5:4),s=y.attributes.position;for(let M=0;M<s.count;M++){const k=s.getX(M),S=s.getY(M),B=s.getZ(M),P=1+.24*(Mt(k*2.1+F*5+t,B*2.1+S*1.3)-.5);s.setXYZ(M,k*P,(S>0?S*.9:S*.45)*P,B*P)}y.computeVertexNormals(),Mi(y,(M,k,S)=>M.copy(Vn).lerp(In,ge(-.3,.8,S))),l.compose(n.copy(h),u.setFromAxisAngle(f,A),r.set(g,g*.34,g*(.85+.3*Xe(F,t)))),n0(i,y,l),y.dispose()}),G0(i)}function*_n(e,t,a,i){yield 3815;const l=Ta(),u=t.occ,r=i.slice();yield 3816;const n=(y,s,M)=>!u.blocked(y,s,M);yield 3817;for(let y=0;y<16;y++){(++o&1)===0&&(yield 3818);const s=e()*q,M=.26+e()*.34,k=.74+e()*.12;(++o&1)===0&&(yield 3819);const[S,B]=At(s,k);(++o&1)===0&&(yield 3820);const P=2.8/Math.max(20,Math.hypot(S-D.x,B-D.z));(++o&1)===0&&(yield 3821);for(let W=s;W<s+M;W+=P*(.85+e()*.35)){if((++o&31)===0&&(yield 3822),e()<.07)continue;(++o&31)===0&&(yield 3823);const[C,G]=At(W,k+(e()-.5)*.012);(++o&31)===0&&(yield 3824);const L=9+e()*5.5,$=Ge(C,G);(++o&31)===0&&(yield 3825),!(l(C,$+L*.5,G,L*.5,90)||!n(C,G,1.3))&&((++o&7)===0&&(yield 3826),r.push({x:C,y:$-.3,z:G,kind:0,h:L,w:L*(.085+e()*.03),yaw:e()*q}),(++o&7)===0&&(yield 3827),u.add(C,G,1.1))}}yield 3830;for(let y=0,s=0;s<46&&y<4e3;y++){(++o&511)===0&&(yield 3831);const M=e()*q,k=1.35+e()*.7;(++o&511)===0&&(yield 3832);const S=D.x+Math.cos(M)*D.ax*k,B=D.z+Math.sin(M)*D.az*k;(++o&511)===0&&(yield 3833);const P=p0(S,B),W=bo(S,B,P)-1;if((++o&511)===0&&(yield 3834),W<.4||W>1.05||Math.abs(P-1-J0)<.04||!n(S,B,5))continue;(++o&3)===0&&(yield 3835);const C=11+e()*5,G=Mo(S,B,W);(++o&3)===0&&(yield 3836),!l(S,G+C*.75,B,C*.5,95)&&((++o&3)===0&&(yield 3837),r.push({x:S,y:G-.2,z:B,kind:1,h:C,w:C,yaw:e()*q}),(++o&7)===0&&(yield 3838),u.add(S,B,4.5),(++o&7)===0&&(yield 3838),s++)}yield 3840;for(let y=0;y<16;y++){(++o&7)===0&&(yield 3841);const s=e()*q,M=2.1+e()*2.6;(++o&7)===0&&(yield 3842);const k=D.x+Math.cos(s)*D.ax*M,S=D.z+Math.sin(s)*D.az*M,B=e()*q,P=10+Math.floor(e()*14);(++o&7)===0&&(yield 3843);for(let W=0;W<P;W++){(++o&127)===0&&(yield 3844);const C=k+Math.cos(B)*(W-P/2)*3.3,G=S+Math.sin(B)*(W-P/2)*3.3;if((++o&127)===0&&(yield 3845),Dt(C,G)-1<.9||e()<.08)continue;(++o&127)===0&&(yield 3846);const L=8+e()*5;(++o&127)===0&&(yield 3847),r.push({x:C,y:Ge(C,G)-.3,z:G,kind:0,h:L,w:L*.09,yaw:e()*q,far:!0})}}yield 3850;for(let y=0;y<34;y++){(++o&127)===0&&(yield 3851);const s=e()*q,M=2+e()*3;(++o&127)===0&&(yield 3852);const k=D.x+Math.cos(s)*D.ax*M,S=D.z+Math.sin(s)*D.az*M;if((++o&127)===0&&(yield 3853),Dt(k,S)-1<.9)continue;(++o&127)===0&&(yield 3854);const B=10+e()*5;(++o&127)===0&&(yield 3855),r.push({x:k,y:Ge(k,S)-.2,z:S,kind:1,h:B,w:B,yaw:e()*q,far:!0})}yield 3858;const f=r.filter(y=>!y.far&&!Io(y.x,y.z));yield 3860;const p=r.filter(y=>!y.far&&Io(y.x,y.z));yield 3863;{yield 3864;const y=bt(60629),s=f.concat(p),M=[];yield 3865;const k=t.shore||[];yield 3866;const S=(B,P,W,C)=>B.some(G=>Math.hypot(G.x-P,G.z-W)<C);yield 3867;for(let B=0;B<q;){(++o&31)===0&&(yield 3868);const P=.79+(y()-.5)*.05;(++o&31)===0&&(yield 3869);const[W,C]=At(B,P);(++o&31)===0&&(yield 3870);const G=Math.max(20,Math.hypot(W-D.x,C-D.z));(++o&31)===0&&(yield 3871),B+=3.1/G*(.85+y()*.35),(++o&31)===0&&(yield 3872);const L=9+y()*5.5,$=L*(.085+y()*.03),ee=y()*q,me=y()<.1;if((++o&31)===0&&(yield 3873),me||S(s,W,C,7.5)||S(M,W,C,2.6)||S(k,W,C,7)||u.blocked(W,C,1.3))continue;(++o&3)===0&&(yield 3874);const be=Ge(W,C);(++o&3)===0&&(yield 3875),Number.isFinite(be)&&((++o&3)===0&&(yield 3876),M.push({x:W,y:be-.3,z:C,kind:0,h:L,w:$,yaw:ee,fill:!0}))}yield 3878,p.push(...M)}yield 3880;const m=[!1,!1,!1];yield 3881;const d=[[Ca(!0),Ca(!1)],[ka(!0,7),ka(!1,7)],[ka(!0,13),ka(!1,13)]];yield 3882;const c=[],x=new Le,w=new Ze,v=new H,b=new H,h=new H(0,1,0),g=new j;yield 3883;const A=(y,s,M,k)=>{for(const S of R0(y,B=>M0(B.x,B.z)).values()){const B=L0(),P=[[],[],[]];for(const L of S){const $=L.kind===0?0:Xe(L.x,L.z)<.5?1:2;m[$]=!0,x.compose(b.set(L.x,L.y,L.z),w.setFromAxisAngle(h,L.yaw),L.kind===0?v.set(L.w,L.h,L.w):v.setScalar(L.h)),g.setRGB(.9+Xe(L.x,L.z)*.2,.92+Xe(L.z,L.x)*.14,.9+Xe(L.x+3,L.z)*.16),n0(B,d[$][1],x,g),P[$].push([x.clone(),g.clone()])}const W=Kt(S,8),C=D0(G0(B),s),G=[];P.forEach((L,$)=>{if(!L.length)return;const ee=new ut(d[$][0],s,L.length);L.forEach(([me,be],Re)=>{ee.setMatrixAt(Re,me),ee.setColorAt(Re,be)}),ee.computeBoundingSphere(),G.push(ee)}),C.name="evergreen-lo",G.forEach(L=>{L.name="evergreen-hi"}),go(G,C,W,60,M,Math.hypot(W.x-D.x,W.z-D.z)>190,!0),k.push(C,...G)}};yield 3907,A(f,a,1e9,c),yield 3908;const F=[];return yield 3909,p.length&&A(p,Aa(a),z0.far+2,F),yield 3910,d.forEach((y,s)=>{y[1].dispose(),m[s]||y[0].dispose()}),yield 3911,{meshes:c,items:f,cut:r.length-f.length,xMeshes:F,xItems:p}}function qn(e){const t=[],a=[],i=[],l=new j("#58613a"),u=new j("#9c8758"),r=new j("#cdb98c"),n=new j("#ddcba3"),f=new j("#b39c6c"),p=new j("#6f6548"),m=new j;for(let c=0;c<10;c++){const x=e()*q,w=e()*.22,v=.7+e()*.85,b=.18+e()*.4,h=.016+e()*.012,g=e()<.2,A=e(),F=Math.cos(x)*w,y=Math.sin(x)*w,s=e()*q,M=Math.cos(s),k=Math.sin(s),S=4,B=t.length/3;for(let P=0;P<=S;P++){const W=P/S,C=h*(1-W*.85);let G=F+M*b*W*W,L=y+k*b*W*W,$=v*W;if(g&&W>.6){const ee=(W-.6)/.4;G=F+M*(b*.36+.12*ee),L=y+k*(b*.36+.12*ee),$=v*(.6-.3*ee)}P<S?t.push(G-k*C,$,L+M*C,G+k*C,$,L-M*C):t.push(G,$,L),m.copy(l).lerp(u,Math.min(1,W*1.8)).lerp(r,Math.max(0,W*1.5-.5)).lerp(p,A<.3?.45*W:0);for(let ee=0;ee<(P<S?2:1);ee++)a.push(m.r,m.g,m.b)}for(let P=0;P<S-1;P++){const W=B+P*2;i.push(W,W+1,W+2,W+1,W+3,W+2)}i.push(B+(S-1)*2,B+(S-1)*2+1,B+S*2)}for(let c=0;c<4;c++){const x=e()*q,w=e()*.12,v=1.45+e()*.75,b=Math.cos(x)*w,h=Math.sin(x)*w,g=e()*q,A=Math.cos(g),F=Math.sin(g),y=.1+e()*.15,s=.008,M=t.length/3;for(let P=0;P<=2;P++){const W=P/2,C=b+A*y*W*W,G=h+F*y*W*W,L=s*(1-.4*W);t.push(C-F*L,v*W,G+A*L,C+F*L,v*W,G-A*L);for(let $=0;$<2;$++)a.push(f.r,f.g,f.b)}i.push(M,M+1,M+2,M+1,M+3,M+2,M+2,M+3,M+4,M+3,M+5,M+4);const k=b+A*y,S=h+F*y,B=.26+e()*.12;for(let P=0;P<3;P++){const W=g+(P-1)*.55,C=Math.cos(W),G=Math.sin(W),L=B*(P===1?1:.75),$=.03+e()*.015,ee=t.length/3,me=P===1?1:.93;t.push(k,v-.01,S,k+C*L*.55-G*$,v+.035,S+G*L*.55+C*$,k+C*L*.55+G*$,v+.035,S+G*L*.55-C*$,k+C*L,v-.09-.03*P,S+G*L);for(let be=0;be<4;be++){const Re=be===0?.85*me:me;a.push(n.r*Re,n.g*Re,n.b*Re)}i.push(ee,ee+1,ee+2,ee+1,ee+3,ee+2)}}const d=new xt;return d.setAttribute("position",new ve(t,3)),d.setAttribute("color",new ve(a,3)),d.setIndex(i),d.computeVertexNormals(),d}function On(e,t,a,i,l,u){let r=u?.05:.6,n=u?2.5:1.5;const f=Math.cos(e),p=Math.sin(e);for(let m=0;m<16;m++){const d=(r+n)/2,c=Dt(t+f*i*d,a+p*l*d)>1;(u?c:!c)?r=d:n=d}return[t+f*i*r,a+p*l*r]}function*jn(e,t){yield 3971;const a=qn(bt(911)),i=[];yield 3972;const l=(x,w)=>Pl.some(v=>Math.hypot(x-v[0],w-v[2])<(v===pt?18:9)&&v[1]<6);yield 3973;const u=[[D.x,D.z,D.ax,D.az,1100,.42,!1],[dt.x,dt.z,8,8,120,.3,!0]];yield 3974;for(const[x,w,v,b,h,g,A]of u){yield 3975;for(let F=0;F<h;F++){(++o&63)===0&&(yield 3976);const y=(F+e())/h*q;if((++o&63)===0&&(yield 3977),Mt(y*7+x*.1,3.3)+(e()-.5)*.15<g)continue;(++o&31)===0&&(yield 3978);const[s,M]=On(y,x,w,v,b,A);(++o&31)===0&&(yield 3979);let k=(s-x)/(v*v),S=(M-w)/(b*b);(++o&127)===0&&(yield 3980);const B=Math.max(1e-6,Math.hypot(k,S));(++o&127)===0&&(yield 3980),k/=B,(++o&127)===0&&(yield 3980),S/=B,(++o&31)===0&&(yield 3981);const P=1+Math.floor(e()*3.5);(++o&31)===0&&(yield 3982);for(let W=0;W<P;W++){(++o&63)===0&&(yield 3983);const C=-1.7+e()*2.6,G=(e()-.5)*1.6;(++o&63)===0&&(yield 3984);const L=s+k*C-S*G,$=M+S*C+k*G,ee=Ge(L,$);(++o&63)===0&&(yield 3985),!(ee<-.38||ee>.32)&&((++o&63)===0&&(yield 3986),!(Xt(L,$)<4.5||Math.hypot(L-Qe.x,$-Qe.z)<13||l(L,$))&&((++o&63)===0&&(yield 3987),i.push({x:L,y:Math.max(ee,-.38)-.04,z:$,s:(.75+e()*.5)*(ee<-.1?.85:1),yaw:e()*q,t:e()})))}}}yield 3991;const r=[],n=new Le,f=new Ze,p=new H,m=new H,d=new H(0,1,0),c=new j;yield 3992;for(const x of R0(i,w=>M0(w.x,w.z)).values()){(++o&7)===0&&(yield 3993),S0(x,e),(++o&7)===0&&(yield 3994);const w=new ut(a,t,x.length);(++o&7)===0&&(yield 3995),x.forEach((v,b)=>{w.setMatrixAt(b,n.compose(m.set(v.x,v.y,v.z),f.setFromAxisAngle(d,v.yaw),p.set(v.s,v.s*(.85+v.t*.3),v.s))),w.setColorAt(b,c.setRGB(.92+v.t*.14,.9+v.t*.1,.86+v.t*.08))}),(++o&15)===0&&(yield 3999),w.computeBoundingSphere(),(++o&15)===0&&(yield 4e3),w.name="reeds",(++o&15)===0&&(yield 4001),wo(w,Kt(x,2),35,175,0),(++o&15)===0&&(yield 4002),r.push(w)}return yield 4004,{meshes:r,count:i.length,geo:a}}const Un=new j;function*Xn(e,t,a,i,l){yield 4010;const u=32,r=new Map,n=new Map;yield 4011;const f=["#ffffff","#fff6d6","#f3e1ff","#ffe3ea","#fff0a8"].map(h=>new j(h));yield 4012;for(let h=-136;h<136;h+=u)for(let g=-150;g<96;g+=u){yield 4013;const A=p0(h+u/2,g+u/2)-1;if(yield 4014,A<-.42||A>1.32)continue;yield 4015;const F=Math.round(u*u*.38);yield 4016;for(let y=0;y<F;y++){(++o&255)===0&&(yield 4017);const s=h+e()*u,M=g+e()*u;if((++o&255)===0&&(yield 4018),Math.hypot(s-pt[0],M-pt[2])<30||Math.hypot(s-Qe.x,M-Qe.z)<13||Math.hypot(s-dt.x,M-dt.z)<14||Xt(s,M)<1.3)continue;(++o&255)===0&&(yield 4019);const k=p0(s,M),S=bo(s,M,k)-1;if((++o&255)===0&&(yield 4020),S<.03||S>.95||Math.abs(k-1-J0)<.011)continue;(++o&127)===0&&(yield 4021);const B=Mo(s,M,S);if((++o&127)===0&&(yield 4022),B<.18)continue;(++o&127)===0&&(yield 4023);const P=h+"_"+g,W=e()<.2,C=W?n:r;(++o&255)===0&&(yield 4024);let G=C.get(P);(++o&255)===0&&(yield 4024),G||((++o&255)===0&&(yield 4024),G=[],(++o&255)===0&&(yield 4024),C.set(P,G)),(++o&127)===0&&(yield 4025),G.push({x:s,y:B-.03,z:M,yaw:e()*q,s:.8+e()*.75,c:Math.floor(e()*f.length)})}}yield 4028;const p=[],m=new Le,d=new Ze,c=new H,x=new H,w=new H(0,1,0);yield 4029;let v=0,b=0;yield 4030;for(const[h,g,A,F,y,s]of[[r,t,i,26,105,!1],[n,a,l,18,70,!0]]){yield 4031;for(const M of h.values()){if((++o&7)===0&&(yield 4032),M.length<4)continue;(++o&7)===0&&(yield 4033),S0(M,e),(++o&7)===0&&(yield 4034);const k=new ut(g,A,M.length);(++o&7)===0&&(yield 4035),M.forEach((S,B)=>{if(k.setMatrixAt(B,m.compose(x.set(S.x,S.y,S.z),d.setFromAxisAngle(w,S.yaw),c.setScalar(S.s))),s)k.setColorAt(B,f[S.c]);else{const P=Mt(S.x*.11+3,S.z*.11),W=Xe(S.x*7.1,S.z*3.3);k.setColorAt(B,Un.setRGB(.88+.14*P+.04*W,.9+.08*W,.86+.1*(1-P)))}}),(++o&7)===0&&(yield 4040),k.computeBoundingSphere(),(++o&7)===0&&(yield 4041),k.receiveShadow=!0,(++o&7)===0&&(yield 4042),k.name=s?"meadow-wild":"meadow-grass",(++o&7)===0&&(yield 4043),wo(k,Kt(M,1),F,y,0),(++o&7)===0&&(yield 4044),p.push(k),(++o&7)===0&&(yield 4045),s?b+=M.length:v+=M.length}}return yield 4048,{meshes:p,nGrass:v,nWild:b}}function Kn(){const e=new vo(1,8,5),t=e.attributes.position,a=new j("#a39d8b"),i=new j("#5e5a50"),l=new j("#627039"),u=new j,r=[];for(let n=0;n<t.count;n++){const f=t.getX(n),p=t.getY(n),m=t.getZ(n),d=1+.22*(Mt(f*2.3+7,m*2.3+p*1.9)-.5);t.setXYZ(n,Math.sign(f)*Math.pow(Math.abs(f),.7)*d,p*.8*d,Math.sign(m)*Math.pow(Math.abs(m),.7)*d),u.copy(a).lerp(i,ge(.4,.8,Mt(f*3+2,m*3+p))*.55).lerp(l,ge(.3,.9,p)*.45),r.push(u.r,u.g,u.b)}return e.setAttribute("color",new ve(r,3)),e.computeVertexNormals(),e}function Yn(e,t){const a=Ta(),i=Kn(),l=[],u=[],r=Math.atan2((pt[2]-D.z)/D.az,(pt[0]-D.x)/D.ax),n=[[r+.04,.2,.42],[r+.62,.15,.5],[2.75,.16,.4],[3.55,.18,.47],[4.55,.14,.42],[5.35,.16,.5],[.45,.15,.46]],f=new Le,p=new Ze,m=new Co,d=new H,c=new H,x=new j;for(const[w,v,b]of n){const h=[],[g,A]=At(w,b),F=.4/Math.max(20,Math.hypot(g-D.x,A-D.z));let y=1e9,s=1e9,[M,k]=At(w-v,b+.012*Math.sin((w-v)*40));for(let B=w-v;B<w+v;B+=F){const[P,W]=At(B+F,b+.012*Math.sin((B+F)*40)),C=M,G=k;M=P,k=W;const L=Math.atan2(P-C,W-G)+Math.PI/2,$=Ge(C,G);if(a(C,$+.5,G,.6,60)||Math.abs(mi(C,G))<.02)continue;const ee=.5+.5*Math.sin(B*23+w*5)<.12?1:3;for(let me=0;me<ee;me++){if(e()<.04*(me+1))continue;const be=me===2;h.push({x:C+(e()-.5)*.06,y:$+(be?.7:.15+me*.3),z:G+(e()-.5)*.06,yaw:L+(e()-.5)*.4,sx:(be?.3:.24)*(.8+e()*.45),sy:(be?.1:.17)*(.8+e()*.4),sz:(be?.32:.26)*(.8+e()*.4),t:e()})}Math.hypot(C-y,G-s)>1.1&&(u.push({type:"circle",center:[+C.toFixed(2),+G.toFixed(2)],radius:.6,top:+($+(ee===3?.78:.26)).toFixed(2)}),y=C,s=G)}if(h.length<8)continue;const S=new ut(i,t,h.length);h.forEach((B,P)=>{m.set((e()-.5)*.3,B.yaw,(e()-.5)*.3),S.setMatrixAt(P,f.compose(c.set(B.x,B.y,B.z),p.setFromEuler(m),d.set(B.sx,B.sy,B.sz))),S.setColorAt(P,x.setRGB(.88+B.t*.2,.86+B.t*.18,.82+B.t*.16))}),S.computeBoundingSphere(),S.receiveShadow=!0,S.name="stone-wall",wo(S,Kt(h,1),165,170,0),l.push(S)}return{meshes:l,blockers:u,geo:i}}function Zn(){const e=L0(),t=new Le,a=new Ze,i=new H,l=new H,u=new j(.9,.9,.87),r=new j(.72,.74,.74),n=new vo(1,16,10),f=n.attributes.position;for(let h=0;h<f.count;h++){const g=f.getX(h),A=f.getY(h),F=f.getZ(h),y=Math.max(0,-F);let s=g*.27*(1-.45*y*y),M=A*.19,k=F*.56;M+=.13*y*y*Math.max(0,A+.3),M+=.07*Math.max(0,A)*(1-F*F)*Math.min(1,Math.abs(g)*2.2),k>0&&(M+=.03*F),M=Math.max(M,-.07),f.setXYZ(h,s,M+.06,k)}n.computeVertexNormals(),Mi(n,(h,g,A)=>h.copy(r).lerp(u,ge(0,.1,A))),n0(e,n,t.identity());const p=new kl([new H(0,.12,.4),new H(0,.36,.5),new H(0,.58,.43),new H(0,.72,.47),new H(0,.76,.55)]),m=16,d=6,c=new Sl(p,m,.05,d,!1),x=c.attributes.position,w=new H;for(let h=0;h<x.count;h++){const g=Math.floor(h/(d+1)),A=g/m;p.getPointAt(A,w);const F=1-.42*A;x.setXYZ(h,w.x+(x.getX(h)-w.x)*F,w.y+(x.getY(h)-w.y)*F,w.z+(x.getZ(h)-w.z)*F)}c.computeVertexNormals(),n0(e,c,t.identity(),u);const v=new vo(1,8,6);n0(e,v,t.compose(l.set(0,.765,.57),a.setFromAxisAngle(new H(1,0,0),.35),i.set(.045,.048,.075)),u);const b=new Ss(.026,.11,6);n0(e,b,t.compose(l.set(0,.735,.665),a.setFromAxisAngle(new H(1,0,0),Math.PI/2+.35),i.set(1,1,.8)),new j(.85,.42,.13)),n0(e,v,t.compose(l.set(0,.762,.618),a.identity(),i.set(.02,.022,.024)),new j(.05,.05,.05));for(const h of[n,c,v,b])h.dispose();return G0(e)}const Bo={x:-13,z:-2,rx:8,rz:5};function $n(e){const t=Ta(),a=new Xo(1,1,1),i=L0(),l=[],u=new Le,r=new Le,n=new Ze,f=new H,p=new H,m=new H(0,1,0),d=new j("#8a7660"),c=new j("#3a3632"),x=Math.atan2((pt[2]-D.z)/D.az,(pt[0]-D.x)/D.ax);let w=0;for(const b of[x+.2,x+.75,x+1.6,x+2.7,x-1.2,x-2.4]){if(w>=4)break;const[h,g]=At(b,J0+.03,p0),A=Ge(h,g);if(!Number.isFinite(A)||A<.3||t(h,A+.5,g,1.2,70)||Xt(h,g)<3)continue;const F=Math.atan2(D.x-h,D.z-g);u.compose(p.set(h,A-.04,g),n.setFromAxisAngle(m,F),f.set(1,1,1));const y=(s,M,k,S,B,P,W)=>{r.compose(p.set(s,M,k),n.identity(),f.set(S,B,P)),n0(i,a,r.premultiply(u),W)};for(let s=0;s<3;s++)y(0,.46,-.13+s*.14,1.75,.045,.12,d);for(let s=0;s<2;s++)y(0,.72+s*.17,-.27,1.75,.1,.035,d);for(const s of[-.78,.78])y(s,.23,.12,.06,.46,.06,c),y(s,.45,-.27,.06,.9,.06,c);l.push({type:"circle",center:[+h.toFixed(2),+g.toFixed(2)],radius:1}),w++}a.dispose();const v=new Bt(G0(i),e);return v.castShadow=!1,v.receiveShadow=!0,{mesh:v,blockers:l}}function*Qn(e){yield 4175;const t=1.5,a=D.x-D.ax*1.25,i=D.z-D.az*1.25;yield 4176;const l=Math.ceil(D.ax*2.5/t),u=Math.ceil(D.az*2.5/t),r=l*u;yield 4177;const n=new Uint8Array(r),f=new Float32Array(r),p=new Uint8Array(r);yield 4178;for(let x=0;x<u;x++)for(let w=0;w<l;w++){(++o&255)===0&&(yield 4179);const v=a+(w+.5)*t,b=i+(x+.5)*t,h=x*l+w;(++o&255)===0&&(yield 4180),n[h]=Ge(v,b)<-.06&&Xt(v,b)>ne.w*.5+.3?1:0,(++o&255)===0&&(yield 4181),f[h]=n[h]?1e6:0}yield 4183;const m=t,d=t*Math.SQRT2;yield 4184;for(let x=0;x<u;x++)for(let w=0;w<l;w++){(++o&1023)===0&&(yield 4185);const v=x*l+w;if((++o&1023)===0&&(yield 4185),!n[v])continue;(++o&511)===0&&(yield 4186);let b=f[v];(++o&511)===0&&(yield 4187),w>0&&(b=Math.min(b,f[v-1]+m)),(++o&1023)===0&&(yield 4188),x>0&&((++o&1023)===0&&(yield 4188),b=Math.min(b,f[v-l]+m),(++o&1023)===0&&(yield 4188),w>0&&(b=Math.min(b,f[v-l-1]+d)),(++o&1023)===0&&(yield 4188),w<l-1&&(b=Math.min(b,f[v-l+1]+d))),(++o&511)===0&&(yield 4189),(w===0||x===0||w===l-1||x===u-1)&&(b=Math.min(b,m)),(++o&511)===0&&(yield 4190),f[v]=b}yield 4192;for(let x=u-1;x>=0;x--)for(let w=l-1;w>=0;w--){(++o&1023)===0&&(yield 4193);const v=x*l+w;if((++o&1023)===0&&(yield 4193),!n[v])continue;(++o&511)===0&&(yield 4194);let b=f[v];(++o&511)===0&&(yield 4195),w<l-1&&(b=Math.min(b,f[v+1]+m)),(++o&1023)===0&&(yield 4196),x<u-1&&((++o&1023)===0&&(yield 4196),b=Math.min(b,f[v+l]+m),(++o&1023)===0&&(yield 4196),w<l-1&&(b=Math.min(b,f[v+l+1]+d)),(++o&1023)===0&&(yield 4196),w>0&&(b=Math.min(b,f[v+l-1]+d))),(++o&511)===0&&(yield 4197),f[v]=b}yield 4199;const c=[];yield 4200;for(let x=0;x<900;x++){(++o&15)===0&&(yield 4201);let w=-1,v=0;(++o&255)===0&&(yield 4202);for(let s=0;s<r;s++)n[s]&&!p[s]&&f[s]>v&&((++o&255)===0&&(yield 4202),v=f[s],(++o&255)===0&&(yield 4202),w=s);if((++o&15)===0&&(yield 4203),w<0||v<1.6)break;(++o&7)===0&&(yield 4204);const b=w%l,h=(w-b)/l,g=a+(b+.5)*t,A=i+(h+.5)*t,F=v-.9;(++o&7)===0&&(yield 4205),c.push({type:"circle",center:[+g.toFixed(2),+A.toFixed(2)],radius:+F.toFixed(2)}),(++o&7)===0&&(yield 4206);const y=Math.ceil((F+.6)/t);(++o&7)===0&&(yield 4207);for(let s=Math.max(0,h-y);s<=Math.min(u-1,h+y);s++)for(let M=Math.max(0,b-y);M<=Math.min(l-1,b+y);M++)(++o&1023)===0&&(yield 4208),Math.hypot(M-b,s-h)*t<=F+.6&&(p[s*l+M]=1)}yield 4211;for(let x=0;x<=e.len;x+=.6)for(const w of[-1,1]){(++o&511)===0&&(yield 4212);const v=ne.ax+e.ux*x+e.uz*w*(ne.w*.5+.35),b=ne.az+e.uz*x-e.ux*w*(ne.w*.5+.35);(++o&511)===0&&(yield 4213),Ge(v,b)<-.05&&c.push({type:"circle",center:[+v.toFixed(2),+b.toFixed(2)],radius:.35})}return yield 4215,c}function*Jn(e,t){yield 4220;const a=6,i=new Map,l=[];yield 4221;const u=(b,h)=>Math.floor(b/a)*100003+Math.floor(h/a);yield 4222;const r=b=>{const h=b.radius+.31;for(let g=Math.floor((b.center[0]-h)/a);g<=Math.floor((b.center[0]+h)/a);g++)for(let A=Math.floor((b.center[1]-h)/a);A<=Math.floor((b.center[1]+h)/a);A++){const F=g*100003+A;let y=i.get(F);y||(y=[],i.set(F,y)),y.push(b)}};yield 4228,e.forEach(r),yield 4229;const n=(b,h)=>{const g=i.get(u(b,h));if(g){for(const A of g)if(Math.hypot(b-A.center[0],h-A.center[1])<A.radius+.3)return!0}return!1};yield 4230;const f=(b,h)=>{const g=(b-ne.ax)*t.ux+(h-ne.az)*t.uz,A=Math.abs((b-ne.ax)*t.uz-(h-ne.az)*t.ux);return g>-1&&g<t.len+.2&&A<ne.w*.5+.1};yield 4234;const p=.8,m=D.x-D.ax*1.3,d=D.z-D.az*1.3;yield 4235;const c=Math.ceil(D.ax*2.6/p),x=Math.ceil(D.az*2.6/p);yield 4236;const w=new Float32Array(c*x);yield 4237;for(let b=0;b<x;b++)for(let h=0;h<c;h++){(++o&511)===0&&(yield 4238);const g=m+(h+.5)*p,A=d+(b+.5)*p,F=Dt(g,A)-1;(++o&511)===0&&(yield 4239),w[b*c+h]=F>.12?1:F<-.45?-5:s0(g,A)}yield 4241;const v=[];yield 4242;for(let b=0;b<x;b++)for(let h=0;h<c;h++){(++o&1023)===0&&(yield 4243);const g=w[b*c+h];if((++o&1023)===0&&(yield 4244),!(g<-.12)||g<=-5)continue;(++o&511)===0&&(yield 4245);const A=m+(h+.5)*p,F=d+(b+.5)*p;if((++o&511)===0&&(yield 4246),f(A,F)||n(A,F))continue;(++o&15)===0&&(yield 4247);let y=9;(++o&15)===0&&(yield 4248);for(let s=-4;s<=4;s++)for(let M=-4;M<=4;M++){(++o&1023)===0&&(yield 4249);const k=h+M,S=b+s;(++o&1023)===0&&(yield 4250),!(k<0||S<0||k>=c||S>=x||!(w[S*c+k]>-.04))&&((++o&511)===0&&(yield 4251),y=Math.min(y,Math.hypot(M,s)*p))}(++o&15)===0&&(yield 4253),v.push([A,F,y])}yield 4255,v.sort((b,h)=>h[2]-b[2]),yield 4256;for(const[b,h,g]of v){if((++o&1023)===0&&(yield 4257),n(b,h))continue;(++o&511)===0&&(yield 4259);const A=(b-ne.ax)*t.ux+(h-ne.az)*t.uz,F=Math.abs((b-ne.ax)*t.uz-(h-ne.az)*t.ux);(++o&511)===0&&(yield 4260);const y=Math.max(0,-.6-A,A-t.len-.3),s=Math.max(0,F-ne.w*.5),M=Math.hypot(y,s);(++o&511)===0&&(yield 4261);const k={type:"circle",center:[+b.toFixed(2),+h.toFixed(2)],radius:+Math.min(2.6,M-.4,Math.max(.45,g-.35)).toFixed(2)};(++o&511)===0&&(yield 4262),k.radius>=.3&&((++o&1023)===0&&(yield 4263),l.push(k),(++o&1023)===0&&(yield 4263),r(k))}return yield 4265,l}const Ml=(e,t)=>t.set(6-10*e+7*Math.sin(e*7.854),1.4+6.5*Math.sin(e*3.1416)+1.2*Math.sin(e*9.42),19-36*e+5*Math.cos(e*7.854)),yt={x0:-170,z0:-175,sx:340,sz:320,n:512};function*er(e){yield 4276;const t=yt.n,a=t*t,i=[new Float32Array(a),new Float32Array(a),new Float32Array(a),new Float32Array(a)];yield 4277;const l=t/yt.sx,u=t/yt.sz;yield 4278;const r=(c,x,w,v,b)=>{if(!(Number.isFinite(x)&&Number.isFinite(w)&&v>.05&&b>0))return;const h=v*1.6,g=i[c],A=1/(v*v),F=Math.max(0,Math.floor((x-h-yt.x0)*l)),y=Math.min(t-1,Math.ceil((x+h-yt.x0)*l)),s=Math.max(0,Math.floor((w-h-yt.z0)*u)),M=Math.min(t-1,Math.ceil((w+h-yt.z0)*u));for(let k=s;k<=M;k++){const S=yt.z0+(k+.5)/u-w;for(let B=F;B<=y;B++){const P=yt.x0+(B+.5)/l-x,W=(P*P+S*S)*A;W<2.56&&(g[k*t+B]+=b*Math.exp(-2.2*W))}}};yield 4291;const n=c=>Number.isFinite(c)?c:0;yield 4292;for(const c of e.sites||[])c&&c.p&&r(0,c.p.x,c.p.z,1.5,.16);yield 4293;for(const c of e.specials||[]){yield 4293;const x=po[c.key];yield 4293,r(1,c.x,c.z,(x?x.trunkR:.4)*n(c.scale||1)*2.8,1.6)}yield 4294;const f=(c,x,w,v)=>{const b=n(w.scale)||1;r(c,w.x,w.z,2.6*b*v,1.1),r(x,w.x,w.z,.9*b*v,1.3)};yield 4295;for(const c of e.grove||[])f(0,1,c,1);(++o&127)===0&&(yield 4296);for(const c of e.shore||[])(++o&127)===0&&(yield 4296),r(0,c.x,c.z,2.2*(n(c.scale)||1),.9),(++o&127)===0&&(yield 4296),r(1,c.x,c.z,Math.max(.4,n(c.r))*2.5,1.2);yield 4297;const p=(c,x,w)=>{const v=n(w.h)||8,b=n(w.w)||1;w.kind===0?(r(c,w.x,w.z,b*1.2,.9),r(x,w.x,w.z,Math.max(.5,b*.9),1.1)):(r(c,w.x,w.z,v*.3,.9),r(x,w.x,w.z,.8,1.1))};yield 4302;for(const c of e.ever||[])p(0,1,c);yield 4303;for(const c of e.rocks||[])r(1,c[0],c[1],.75*n(c[2])+.3,1);yield 4304;for(const c of e.walls||[])c&&c.center&&r(1,c.center[0],c.center[1],.9,.55);yield 4305;for(const c of e.cut||[])f(2,3,c,1);yield 4306;for(const c of e.everX||[])p(2,3,c);yield 4307;for(const c of e.benches||[])c&&c.center&&r(3,c.center[0],c.center[1],1.1,.9);yield 4308;const m=new Uint8Array(a*4);yield 4309;for(let c=0;c<a;c++)for(let x=0;x<4;x++){(++o&1023)===0&&(yield 4310);const w=1-Math.exp(-i[x][c]);(++o&1023)===0&&(yield 4311),m[c*4+x]=Number.isFinite(w)?Math.round(Math.min(1,Math.max(0,w))*255):0}yield 4313;const d=new Nl(m,t,t,Hl,ks);return yield 4314,d.magFilter=Ko,yield 4314,d.minFilter=Ko,yield 4314,d.generateMipmaps=!1,yield 4315,d.wrapS=ui,yield 4315,d.wrapT=ui,yield 4316,d.needsUpdate=!0,yield 4317,d.name="almond-light-ao",yield 4318,d}const tr=`
float iK = vBw.z; vec2 iG = vBw.xy; float iT = vBw.w;
float iFw = length(fwidth(iG)) + 1e-5;
float iAaF = 1.0 - smoothstep(0.003, 0.015, iFw); float iAaM = 1.0 - smoothstep(0.015, 0.06, iFw);
float iWarp = almNoise(vec2(iG.x * 1.3, iG.y * 5.0 + iT * 17.0)) * 2.2;
float iGr = almNoise(vec2(iG.x * 2.2 + iWarp, iG.y * 38.0 + iWarp * 2.0 + iT * 31.0));
float iFi = almNoise(vec2(iG.x * 9.0, iG.y * 150.0 + iT * 13.0));
float iRing = mix(0.5, iGr, iAaM) * 0.7 + mix(0.5, iFi, iAaF) * 0.3;
float iSp = almNoise(iG * vec2(7.0, 11.0) + iT * 9.0) * 0.6 + mix(0.5, almNoise(iG * vec2(31.0, 47.0) + 3.0), iAaM) * 0.4;
vec3 iWn = inverseTransformDirection(normalize(vNormal), viewMatrix);
float iUp = smoothstep(0.5, 0.95, iWn.y);
float iNear = 1.0 - smoothstep(2.0, 18.0, length(vHzW - cameraPosition));
vec3 iWood = mix(vec3(0.25, 0.225, 0.195), vec3(0.4, 0.365, 0.315), iRing) * (0.9 + 0.2 * iT);
iWood = mix(iWood, vec3(dot(iWood, vec3(0.3, 0.59, 0.11))) * vec3(0.98, 0.99, 1.02), iUp * 0.4);
vec3 iC = iWood; float iR = 0.86; float iM = 0.0; float iH = iRing;
if (iK < 0.5) {
  float chk = 1.0 - smoothstep(0.015, 0.05, abs(almNoise(vec2(iG.x * 3.0, iG.y * 2.0 + iT * 7.0)) - 0.5));
  iC *= 1.0 - 0.32 * chk * iAaM;
  iC = mix(iC, vec3(0.19, 0.22, 0.12), smoothstep(0.7, 0.88, iSp) * 0.3 * (1.0 - iUp));
  iH = iRing * 0.7 + (1.0 - chk) * 0.3;
} else if (iK < 1.5) {
  float tw = fract(iG.x * 52.0 + iG.y * 3.0);
  float str = smoothstep(0.0, 0.3, tw) * (1.0 - smoothstep(0.55, 1.0, tw));
  str = mix(0.55, str, iAaM);
  float fz = mix(0.5, almNoise(vec2(iG.x * 240.0, iG.y * 9.0)), iAaF);
  iC = mix(vec3(0.19, 0.16, 0.115), vec3(0.47, 0.415, 0.315), str * 0.8 + fz * 0.2) * (0.86 + 0.24 * iSp);
  iR = 0.95; iH = str;
} else if (iK < 2.5) {
  float chip = smoothstep(0.64, 0.7, iSp + 0.16 * iUp + 0.1 * iT);
  vec3 paint = mix(vec3(0.23, 0.37, 0.39), vec3(0.35, 0.46, 0.45), iUp * 0.7 + 0.3 * iSp) * (0.93 + 0.12 * iT);
  paint *= 0.94 + 0.08 * mix(0.5, iRing, iAaM);
  iC = mix(paint, iWood, chip); iR = mix(0.72, 0.88, chip); iH = (1.0 - chip) * 0.6 + iRing * 0.3;
} else {
  float rust = smoothstep(0.58, 0.8, iSp);
  iC = mix(vec3(0.05, 0.048, 0.046), vec3(0.19, 0.105, 0.058), rust); iM = mix(0.4, 0.0, rust); iR = mix(0.6, 0.9, rust); iH = iSp;
}
float iGrime = clamp(vBe, 0.0, 1.0);
iC = mix(iC, iC * vec3(0.6, 0.62, 0.5), iGrime * 0.7);
diffuseColor.rgb = clamp(iC, 0.0, 1.0);`;function or(){const e=Wt(new gt({color:"#ffffff",roughness:.85,metalness:0}),"isle-prop",{vertexHead:"attribute vec4 aBw; attribute float aBe; varying vec4 vBw; varying vec3 vBo; varying float vBe;",vertex:"vBw = aBw; vBo = position; vBe = aBe;",fragmentHead:Zo+`varying vec4 vBw; varying vec3 vBo; varying float vBe;
`,color:tr,normal:"normal = almLandBump(normal, iH, 0.0012 * iNear, faceDirection);"}),t=e.onBeforeCompile;return e.onBeforeCompile=(a,i)=>{t.call(e,a,i),a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(iR, 0.05, 1.0);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = clamp(iM, 0.0, 1.0);`)},e}function ar(e,t,a,i,l,u,r=0){const n=new H,f=new H,p=new H,m=new H(0,1,0),d=new H,c=[];let x=0;for(let w=0;w<t.length;w++){const v=t[w],b=t[Math.min(t.length-1,w+1)],h=t[Math.max(0,w-1)];n.subVectors(b,h),n.lengthSq()<1e-10&&n.set(0,1,0),n.normalize(),f.crossVectors(n,Math.abs(n.y)>.9?d.set(1,0,0):m).normalize(),p.crossVectors(n,f),w>0&&(x+=v.distanceTo(t[w-1]));const g=Array.isArray(a)?a[w]:a;for(let A=0;A<=i;A++){const F=-A/i*q,y=Math.cos(F)*g,s=Math.sin(F)*g;c.push(e.v(v.x+f.x*y+p.x*s,v.y+f.y*y+p.y*s,v.z+f.z*y+p.z*s,x,A/i,l,u,r))}}e.grid(c,t.length,i+1)}function ci(e,t,a,i,l,u,r,n,f,p=0,m=null){const d=Math.cos(a),c=Math.sin(a),x=Math.cos(p),w=Math.sin(p),v=(y,s,M)=>{const k=s*x-M*w,S=s*w+M*x,B=i[0]+y,P=i[1]+k,W=i[2]+S;return[t[0]+B*d+W*c,t[1]+P,t[2]-B*c+W*d,P]},b=l/2,h=u/2,g=r/2,A=l>=r&&l>=u?0:r>=u?2:1,F=[[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]];for(const y of F){const s=y[0]?0:y[1]?1:2,M=(s+1)%3,k=(s+2)%3,S=[b,h,g],B=[];for(const P of[-1,1])for(const W of[-1,1]){const C=[0,0,0];C[s]=(y[0]+y[1]+y[2])*S[s],C[M]=P*S[M],C[k]=W*S[k],y[0]+y[1]+y[2]<0&&(C[k]=-C[k]);const G=v(C[0],C[1],C[2]),L=C[A]+i[A]*3.1+f*5,$=(A===0?C[2]:C[0])*2+C[1]*1.3+(s===A?.37:0);B.push(e.v(G[0],G[1],G[2],L,$,n,f,m?m(G[3]):0))}e.grid(B,2,2)}}function zl(e,t,a,i,l,u,r=q){const n=new bi(a,i,6,14,r),f=n.attributes.position,p=n.attributes.uv,m=[],d=new H;for(let x=0;x<f.count;x++)d.fromBufferAttribute(f,x).applyMatrix4(t),m.push(e.v(d.x,d.y,d.z,p.getX(x)*r*a,p.getY(x),l,u,0));const c=n.index.array;for(let x=0;x<c.length;x+=3)e.tri(m[c[x]],m[c[x+1]],m[c[x+2]]);n.dispose()}const ir=10,di=()=>typeof performance<"u"&&performance.now?performance.now():Date.now();let o=0;function lr(e){let t=e.next();for(;!t.done;)t=e.next();return t.value}function sr(e,t){const a=t&&typeof t.yieldFrame=="function"?t.yieldFrame:null;return a?(async()=>{let i=di(),l=e.next();for(;!l.done;)di()-i>=ir&&(await a(),i=di()),l=e.next();return l.value})():lr(e)}function nr(e,t){const a=t&&t.parent;a&&(e.push([t,a,a.children.indexOf(t)]),a.remove(t))}function fi(e){for(;e.length;){const[t,a,i]=e.pop();a.add(t);const l=a.children.indexOf(t);i>=0&&i<a.children.length&&l!==i&&(a.children.splice(l,1),a.children.splice(i,0,t))}}function fr(e,t){return sr(rr(e,t),t)}function*rr(e,t){yield 4455;const a=bt(20261122);yield 4456;const i=bt(4402);yield 4457;const l=new b0;yield 4458,l.name="almond-blossom-mirror-lake",yield 4459,X.uTime.value=0,yield 4459,X.uFx.value=0,yield 4459,X.uWaveAmp.value=0,yield 4459,X.uWaveR.value=-1,yield 4460,X.uBurstT.value=-100,yield 4460,X.uRibbonT.value=-100,yield 4461,X.uRipples.value.forEach(z=>z.set(0,0,-100,0)),yield 4462,X.uSwans.value.forEach(z=>z.set(0,1e3,0,1)),yield 4463,X.uExplore.value=0,yield 4463,X.uMistX.value=0,yield 4463,X.uMistNear.value.set(3,20),yield 4464,y0.reflect=!1,yield 4465;const u=[];yield 4466;const r=yield*Js(a,i);yield 4467;const n=Gs();yield 4468,l.add(n,yield*Es(),yield*Vs(r.coverAt,r.coverXAt)),yield 4469;const f=yield*Is(u);yield 4470,l.add(f),yield 4471;const p=Ds(),m=Ls();yield 4472;const d=yield*en(a,r,p,i);yield 4473,d.meshes.forEach(z=>l.add(z)),yield 4474,u.push(...d.noReflect),yield 4476;const c=yield*cn(r.shore,d.materials[0]);yield 4477,c.meshes.forEach(z=>l.add(z)),yield 4479;const x=new b0;yield 4480,x.name="explore-only",yield 4481,x.visible=!1,yield 4482,d.exploreMeshes.forEach(z=>x.add(z)),yield 4483,l.add(x),yield 4486;const w=vl(.075,.062,3,1),v=un(.07,.06);yield 4487;const b=ii(0,1.5);yield 4488;const h=16e3,g=new Float32Array(h*4),A=new Float32Array(h*4),F=d.allSites;yield 4489;for(let z=0;z<h;z++){(++o&255)===0&&(yield 4490);let T,I,se;(++o&255)===0&&(yield 4491);const Q=a();if((++o&1023)===0&&(yield 4492),Q<.5&&F.length){(++o&1023)===0&&(yield 4492);const he=F[Math.floor(a()*F.length)];(++o&1023)===0&&(yield 4492),T=he.p.x+a()-.5,(++o&1023)===0&&(yield 4492),I=he.p.z+a()-.5,(++o&1023)===0&&(yield 4492),se=he.p.y}else Q<.8?((++o&255)===0&&(yield 4493),T=-55+a()*100-Ve.x*8,(++o&255)===0&&(yield 4493),I=-45+a()*105-Ve.y*8,(++o&255)===0&&(yield 4493),se=9+a()*14):((++o&127)===0&&(yield 4494),T=-14+a()*34-Ve.x*5,(++o&127)===0&&(yield 4494),I=16+a()*38-Ve.y*5,(++o&127)===0&&(yield 4494),se=6+a()*9);(++o&255)===0&&(yield 4495);const J=Math.max(0,Ge(T+Ve.x*6,I+Ve.y*6));(++o&255)===0&&(yield 4496),g.set([T,I,J,Math.max(se,J+1.5)],z*4),(++o&255)===0&&(yield 4497),A.set([a(),a(),a(),a()],z*4)}yield 4499;const y=H0(w,b,g,A);yield 4500,y.name="falling-petals",yield 4502,y.onBeforeRender=()=>{y.geometry.instanceCount=y0.reflect?Math.ceil(h*.4):h},yield 4503;const s=b.uniforms.uGusts.value;yield 4505;const M=2600,k=new Float32Array(M*4),S=new Float32Array(M*4),B=d.heroSites.length?d.heroSites:F;yield 4506;for(let z=0;z<M;z++){(++o&511)===0&&(yield 4507);const T=B[Math.floor(a()*B.length)];(++o&511)===0&&(yield 4508),k.set([T.p.x,T.p.y,T.p.z,Math.max(0,Ge(T.p.x,T.p.z))],z*4),(++o&511)===0&&(yield 4509),S.set([a(),a(),a(),a()],z*4)}yield 4511;const P=H0(w,ii(1,1.6),k,S);yield 4513;const W=2e3,C=new Float32Array(W*4),G=new Float32Array(W*4);yield 4514;for(let z=0;z<W;z++){(++o&511)===0&&(yield 4515);let T=6,I=24;(++o&1023)===0&&(yield 4516);for(let se=0;se<8&&((++o&1023)===0&&(yield 4516),T=6+(a()-.5)*10,(++o&1023)===0&&(yield 4516),I=24+(a()-.5)*8,(++o&1023)===0&&(yield 4516),!(Ge(T,I)<-.2&&Xt(T,I)>1.4));se++);(++o&511)===0&&(yield 4517),C.set([T,I,0,0],z*4),(++o&511)===0&&(yield 4518),G.set([a(),a(),a(),a()],z*4)}yield 4520;const L=H0(w,ii(2,1.7),C,G);yield 4521,l.add(y,P,L),yield 4523;const $=d.cutTrees||[];if(yield 4524,$.length){yield 4525;const z=bt(60617),T=Math.min(9e3,$.length*40),I=new Float32Array(T*4),se=new Float32Array(T*4);yield 4526;for(let J=0;J<T;J++){(++o&255)===0&&(yield 4527);const he=$[Math.floor(z()*$.length)];(++o&255)===0&&(yield 4528);const et=z()*q,ht=3.2*he.scale*Math.sqrt(z());(++o&255)===0&&(yield 4529);const st=he.x+Math.cos(et)*ht,Ht=he.z+Math.sin(et)*ht,Ft=he.y+(3.5+z()*3)*he.scale;(++o&255)===0&&(yield 4530);const Lt=Math.max(0,Ge(st+Ve.x*6,Ht+Ve.y*6));(++o&255)===0&&(yield 4531),I.set([st,Ht,Lt,Math.max(Ft,Lt+1.5)],J*4),(++o&255)===0&&(yield 4532),se.set([z(),z(),z(),z()],J*4)}yield 4534;const Q=H0(w,b,I,se);yield 4535,Q.name="explore-falling-petals",yield 4536,Q.onBeforeRender=()=>{Q.geometry.instanceCount=y0.reflect?Math.ceil(T*.3):T},yield 4537,x.add(Q)}yield 4539,P.visible=!1,yield 4539,L.visible=!1,yield 4542;const ee=[];yield 4543;const me=(z,T,I,se,Q)=>ee.push([z,T,I,a()*q,Q*(.8+a()*.5),a(),a(),se]);yield 4544;for(let z=0;ee.length<23e3&&z<2e5;z++){(++o&255)===0&&(yield 4545);const T=D.x+(a()*2-1)*D.ax*1.05,I=D.z+(a()*2-1)*D.az*1.05,se=Ge(T,I);if((++o&255)===0&&(yield 4546),se>-.03)continue;(++o&255)===0&&(yield 4547);let Q=.12+.85*Math.exp(se*1.1);if((++o&255)===0&&(yield 4548),Mt(T*.045+I*.02,I*.16)>.62&&(Q+=.8),(++o&255)===0&&(yield 4549),Math.hypot(T+8,I-26)<14&&(Q+=.6),(++o&255)===0&&(yield 4550),Xt(T,I)<4.5&&(Q+=.5),(++o&255)===0&&(yield 4551),Math.hypot(T-dt.x,I-dt.z)<10&&(Q+=.4),(++o&255)===0&&(yield 4552),a()>Q*.45)continue;(++o&63)===0&&(yield 4553);const J=1+Math.floor(a()*4);(++o&63)===0&&(yield 4554);for(let he=0;he<J;he++)me(T+(a()-.5)*.5,.012,I+(a()-.5)*.5,1,1.25)}yield 4556;for(let z=0;z<7e3;z++){(++o&255)===0&&(yield 4557);let T,I;(++o&255)===0&&(yield 4558);const se=a();if((++o&511)===0&&(yield 4559),se<.45){(++o&511)===0&&(yield 4559);const J=a()*q,he=13*Math.sqrt(a());(++o&511)===0&&(yield 4559),T=Qe.x+3+Math.cos(J)*he,(++o&511)===0&&(yield 4559),I=Qe.z-1+Math.sin(J)*he}else if(se<.6){(++o&127)===0&&(yield 4560);const J=a()*q,he=6*Math.sqrt(a());(++o&127)===0&&(yield 4560),T=dt.x+Math.cos(J)*he,(++o&127)===0&&(yield 4560),I=dt.z+Math.sin(J)*he}else if(se<.75){(++o&255)===0&&(yield 4561);const J=a()*20,he=(a()-.5)*1.9;(++o&255)===0&&(yield 4561),T=ne.ax+(ne.bx-ne.ax)/20.7*J+he*.96,(++o&255)===0&&(yield 4561),I=ne.az+(ne.bz-ne.az)/20.7*J-he*.27,(++o&255)===0&&(yield 4561),Xt(T,I)<.95&&((++o&255)===0&&(yield 4561),me(T,ne.y+.035,I,0,1.1)),(++o&255)===0&&(yield 4561);continue}else{(++o&255)===0&&(yield 4562);const J=a()*q,he=2+26*Math.pow(a(),1.4);(++o&255)===0&&(yield 4562),T=12+Math.cos(J)*he,(++o&255)===0&&(yield 4562),I=47.5+Math.sin(J)*he}(++o&255)===0&&(yield 4563);const Q=Ge(T,I);(++o&255)===0&&(yield 4564),!(Q<.05)&&((++o&127)===0&&(yield 4565),me(T,Q+.03,I,0,1.1))}yield 4567;const be=new Float32Array(ee.length*4),Re=new Float32Array(ee.length*4);yield 4568,ee.forEach((z,T)=>{be.set(z.slice(0,4),T*4),Re.set(z.slice(4,8),T*4)}),yield 4569;const $e=hn();yield 4570;const U=H0(v,$e,be,Re);yield 4571,U.name="flat-petals",yield 4572,l.add(U),yield 4575;const re=Wt(new gt({vertexColors:!0,roughness:.85,metalness:0,side:Yt}),"grass",{uniforms:{uWindBase:X.uWindBase},vertexHead:"uniform vec2 uWindBase;",vertex:li,normal:"normal = normalize(mix(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz, 0.6));",emissive:ml});yield 4579;const K=Wt(new gt({vertexColors:!0,roughness:.7,metalness:0,side:Yt}),"wildflower",{uniforms:{uWindBase:X.uWindBase},vertexHead:"uniform vec2 uWindBase;",vertex:li,emissive:ml});yield 4582;const O=new Le,ae=new Ze,ke=new H,Fe=new H,pe=new H(0,1,0),Ee=new j;yield 4583;const ce=(z,T,I)=>{const se=[];for(let Q=0;se.length<z&&Q<z*6;Q++){const[J,he]=T(),et=Ge(J,he);et<I||Xt(J,he)<1.3||Math.hypot(J-12,he-47.5)<.9||se.push([J,et,he])}return se};yield 4593;const Me=()=>{const z=a();if(z<.62){const T=a()*q,I=1.2+36*Math.pow(a(),1.7);return[12+Math.cos(T)*I,47.5+Math.sin(T)*I]}if(z<.85){const T=a()*q,I=14*Math.sqrt(a());return[Qe.x+2+Math.cos(T)*I,Qe.z+Math.sin(T)*I]}if(z<.93){const T=a()*q,I=6*Math.sqrt(a());return[dt.x+Math.cos(T)*I,dt.z+Math.sin(T)*I]}return[-40+a()*90,30+a()*40]};yield 4600;const lt=ce(7600,Me,.18);yield 4602;const je=new ut((yn(a).dispose(),wl(88001,8,3)),re,lt.length);yield 4603,lt.forEach(([z,T,I],se)=>{je.setMatrixAt(se,O.compose(Fe.set(z,T-.03,I),ae.setFromAxisAngle(pe,a()*q),ke.setScalar((.8+a()*.75)*(Math.abs(mi(z,I))<.009?.35:1))));const Q=Mt(z*.11+3,I*.11),J=Xe(z*7.1,I*3.3);je.setColorAt(se,Ee.setRGB(.88+.14*Q+.04*J,.9+.08*J,.86+.1*(1-Q)))}),yield 4609,je.receiveShadow=!0,yield 4610,je.name="grass",yield 4611,je.computeBoundingSphere(),yield 4612;const V0=ce(3200,Me,.25);yield 4613;const zi=["#ffffff","#fff6d6","#f3e1ff","#ffe3ea","#fff0a8"].map(z=>new j(z));yield 4614;const oo=new ut(pn(),K,V0.length);yield 4615,V0.forEach(([z,T,I],se)=>{oo.setMatrixAt(se,O.compose(Fe.set(z,T-.02,I),ae.setFromAxisAngle(pe,a()*q),ke.setScalar((.8+a()*.8)*(Math.abs(mi(z,I))<.009?.3:1)))),oo.setColorAt(se,Ee.copy(zi[Math.floor(a()*zi.length)]))}),yield 4619,oo.computeBoundingSphere(),yield 4620;const Si=Wt(new gt({vertexColors:!0,roughness:.9,metalness:0}),"rock",{fragmentHead:Zo,color:`diffuseColor.rgb *= mix(0.48, 1.0, smoothstep(-0.05, 0.28, vHzW.y)); diffuseColor.rgb *= 0.85 + 0.3 * almNoise(vHzW.xz * 3.0 + vHzW.y * 2.0);
// ---- almondLand: weathered limestone - grain, hairline cracks, lichen rosettes, moss in the cracks
float almRd = length(vHzW - cameraPosition);
float almRn = 1.0 - smoothstep(5.0, 45.0, almRd);
vec3 almRw = inverseTransformDirection(normalize(vNormal), viewMatrix);
vec3 almRp = vHzW;
float almRc = almNoise(almRp.xz * 4.0 + almRp.y * 3.1) * 0.5 + almNoise(almRp.xz * 11.0 - almRp.y * 7.3) * 0.3 + almNoise(almRp.zx * 27.0 + almRp.y * 19.0) * 0.2;
float almCrk = 1.0 - smoothstep(0.012, 0.05, abs(almNoise(almRp.xz * 2.6 + vec2(almRp.y * 2.0, -almRp.y * 1.3)) - 0.5));
diffuseColor.rgb *= (0.84 + 0.3 * almRc) * (1.0 - 0.42 * almCrk * almRn);
float almUp = smoothstep(0.1, 0.7, almRw.y) * smoothstep(0.08, 0.35, vHzW.y);
float almLi = smoothstep(0.62, 0.7, almNoise(almRp.xz * 6.0 + almRp.y * 4.0 + 31.0)) * almUp;
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.4, 0.4, 0.35), almLi * 0.45);
float almXa = smoothstep(0.76, 0.82, almNoise(almRp.xz * 9.0 - almRp.y * 5.0 + 13.0)) * almUp;
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.38, 0.21, 0.05), almXa * 0.4);
float almMo = smoothstep(0.55, 0.8, almNoise(almRp.xz * 3.0 + almRp.y * 5.0 + 7.0) + almCrk * 0.3) * smoothstep(0.05, 0.3, vHzW.y) * (0.4 + 0.6 * smoothstep(0.2, 0.9, almRw.y));
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.07, 0.1, 0.03) * (0.8 + 0.4 * almRc), almMo * 0.55);
float almRh = almRc * 0.55 + (1.0 - almCrk) * 0.45;`,normal:"normal = almLandBump(normal, almRh, 0.03 * almRn, faceDirection);"});yield 4642;const A0=wn(a,Si);yield 4643,l.add(je,oo,A0),yield 4644,u.push(je,oo,U),yield 4647;const _l=yield*(function*(){yield 4648;const z=bt(88011),T={muscari:0,driftPetals:0,tiles:0};yield 4649;const I=xn(88012),se=new Map;yield 4650;const Q=(De,Ne)=>{const tt=p0(De,Ne),Pt=bo(De,Ne,tt)-1;if(!(Pt>.025&&Pt<.98)||Math.abs(tt-1-J0)<.012||Xt(De,Ne)<1.5||Math.hypot(De-12,Ne-47.5)<1.2)return;const c0=Mo(De,Ne,Pt);if(!(c0>.22))return;const mt=Math.floor(De/32)+"_"+Math.floor(Ne/32);let ot=se.get(mt);ot||(ot=[],se.set(mt,ot)),ot.push({x:De,y:c0-.015,z:Ne,yaw:z()*q,s:.75+z()*.6,t:z()})};yield 4659;for(let De=0;De<520;De++){(++o&31)===0&&(yield 4660);let Ne,tt;(++o&31)===0&&(yield 4661);const Pt=z();if((++o&63)===0&&(yield 4662),Pt<.35){(++o&63)===0&&(yield 4662);const ot=z()*q,$t=3+34*Math.pow(z(),1.3);(++o&63)===0&&(yield 4662),Ne=12+Math.cos(ot)*$t,(++o&63)===0&&(yield 4662),tt=47.5+Math.sin(ot)*$t}else if(Pt<.5){(++o&15)===0&&(yield 4663);const ot=z()*q,$t=4+12*z();(++o&15)===0&&(yield 4663),Ne=Qe.x+Math.cos(ot)*$t,(++o&15)===0&&(yield 4663),tt=Qe.z+Math.sin(ot)*$t}else{(++o&63)===0&&(yield 4664);const ot=z()*q,$t=1+z()*.75;(++o&63)===0&&(yield 4664),Ne=D.x+Math.cos(ot)*D.ax*$t,(++o&63)===0&&(yield 4664),tt=D.z+Math.sin(ot)*D.az*$t}(++o&31)===0&&(yield 4665);const c0=3+Math.floor(z()*9),mt=.6+z()*1.6;(++o&511)===0&&(yield 4666);for(let ot=0;ot<c0;ot++){(++o&511)===0&&(yield 4666);const $t=z()*q,Qt=mt*Math.sqrt(z());(++o&511)===0&&(yield 4666),Q(Ne+Math.cos($t)*Qt,tt+Math.sin($t)*Qt)}}yield 4668;const J=[],he=new Le,et=new Ze,ht=new H,st=new H,Ht=new j;yield 4669;for(const De of se.values()){(++o&31)===0&&(yield 4670),S0(De,z),(++o&31)===0&&(yield 4671);const Ne=new ut(I,K,De.length);(++o&31)===0&&(yield 4672),De.forEach((tt,Pt)=>{Ne.setMatrixAt(Pt,he.compose(st.set(tt.x,tt.y,tt.z),et.setFromAxisAngle(pe,tt.yaw),ht.setScalar(tt.s))),Ne.setColorAt(Pt,Ht.setRGB(.86+tt.t*.2,.88+tt.t*.12,.96+tt.t*.04))}),(++o&31)===0&&(yield 4676),Ne.computeBoundingSphere(),(++o&31)===0&&(yield 4677),Ne.receiveShadow=!0,(++o&31)===0&&(yield 4678),Ne.name="land-muscari",(++o&31)===0&&(yield 4679),wo(Ne,Kt(De,1),12,42,0),(++o&63)===0&&(yield 4680),J.push(Ne),(++o&63)===0&&(yield 4680),l.add(Ne),(++o&63)===0&&(yield 4681),T.muscari+=De.length,(++o&63)===0&&(yield 4681),T.tiles++}yield 4683;const Ft=[];yield 4684;for(let De=0;De<9e3;De++){(++o&127)===0&&(yield 4685);let Ne,tt;(++o&127)===0&&(yield 4686);const Pt=z();if((++o&255)===0&&(yield 4687),Pt<.42){(++o&255)===0&&(yield 4687);const mt=z()*q,ot=2+13*Math.sqrt(z());(++o&255)===0&&(yield 4687),Ne=Qe.x+3+Ve.x*3+Math.cos(mt)*ot,(++o&255)===0&&(yield 4687),tt=Qe.z-1+Ve.y*3+Math.sin(mt)*ot*.85}else if(Pt<.74){(++o&127)===0&&(yield 4688);const mt=z()*q,ot=1.2+22*Math.pow(z(),1.6);(++o&127)===0&&(yield 4688),Ne=12+Math.cos(mt)*ot,(++o&127)===0&&(yield 4688),tt=47.5+Math.sin(mt)*ot}else{(++o&127)===0&&(yield 4689);const mt=z()*q,ot=(z()<.5?-1:1)*(.0055+z()*.0045);(++o&127)===0&&(yield 4689),[Ne,tt]=At(mt,J0+ot,p0),(++o&127)===0&&(yield 4689),Ne+=(z()-.5)*.6,(++o&127)===0&&(yield 4689),tt+=(z()-.5)*.6}(++o&127)===0&&(yield 4690);const c0=Ge(Ne,tt);(++o&127)===0&&(yield 4691),!(!(c0>.12)||Xt(Ne,tt)<1.2)&&((++o&63)===0&&(yield 4692),Ft.push([Ne,c0+.028,tt,z()*q],[1.05*(.75+z()*.5),z(),z(),0]))}yield 4694;const Lt=Ft.length/2,fo=new Float32Array(Lt*4),_0=new Float32Array(Lt*4);(++o&1023)===0&&(yield 4695);for(let De=0;De<Lt;De++)(++o&1023)===0&&(yield 4695),fo.set(Ft[De*2],De*4),(++o&1023)===0&&(yield 4695),_0.set(Ft[De*2+1],De*4);if(yield 4696,T.driftPetals=Lt,yield 4697,Lt){yield 4698;const De=H0(v,$e,fo,_0);yield 4699,De.name="land-drift-petals",yield 4700,De.onBeforeRender=()=>{De.geometry.instanceCount=y0.reflect?0:Lt},yield 4701,l.add(De),yield 4701,J.push(De),yield 4701,u.push(De)}return yield 4703,{meshes:J,stats:T}})();yield 4708;const Wa={fragmentHead:Zo,color:`vec2 almWdir = vec2(-0.2747, -0.9616);
float almWa = dot(vHzW.xz, almWdir); float almWc = dot(vHzW.xz, vec2(-almWdir.y, almWdir.x));
vec3 almWwn = inverseTransformDirection(normalize(vNormal), viewMatrix);
float almVert = 1.0 - abs(almWwn.y);
float almWarp = almNoise(vec2(almWa * 3.0, almWc * 0.7)) * 2.5;
float almGh = almNoise(vec2(almWa * 55.0 + almWarp, almWc * 1.3));
float almGv2 = almNoise(vec2((vHzW.x + vHzW.z) * 38.0 + almNoise(vHzW.xy * 2.0) * 2.0, vHzW.y * 1.4));
float almGrw = mix(almGh, almGv2, smoothstep(0.3, 0.8, almVert));
float almWn2 = 1.0 - smoothstep(4.0, 30.0, length(vHzW - cameraPosition));
diffuseColor.rgb *= mix(0.97, 0.72 + 0.5 * almGrw, 0.45 + 0.55 * almWn2);
float almLum = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(almLum) * vec3(0.97, 0.98, 1.0), smoothstep(0.6, 0.95, almWwn.y) * 0.45);
float almChk = 1.0 - smoothstep(0.02, 0.07, abs(almNoise(vec2(almWa * 9.0, almWc * 0.6) + 4.0) - 0.5));
diffuseColor.rgb *= 1.0 - 0.35 * almChk * almWn2 * (1.0 - almVert);
float almWh = almGrw * 0.6 + (1.0 - almChk) * 0.4;
diffuseColor.rgb *= mix(0.42, 1.0, smoothstep(-0.1, 0.4, vHzW.y)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.2, 0.12), (1.0 - smoothstep(-0.25, 0.08, vHzW.y)) * 0.5);`,normal:"normal = almLandBump(normal, almWh, 0.004 * almWn2, faceDirection);"};yield 4728;const ki=Wt(new gt({color:"#ffffff",roughness:.86,metalness:0}),"wood",Wa);yield 4729;const ql=Wt(new gt({color:"#7a6450",roughness:.85,metalness:0}),"wood-boat",Wa);yield 4730;const _e=gn(a,ki);yield 4731,l.add(_e.group),yield 4732;const zt=Cn(_e,ql,v,$e,a);yield 4733,l.add(zt),yield 4735;const x0={t0:-.5,t1:-.06,top:.74};yield 4736;{yield 4737;const z=(x0.t0+x0.t1)/2,T=ne.ax+_e.ux*x0.t0,I=ne.az+_e.uz*x0.t0;yield 4738;const se=Math.min(x0.top-.12,Ge(T,I)-.12),Q=x0.top-se;yield 4739;const J=new ut(new Xo(ne.w*.96,1,x0.t1-x0.t0),ki,1);yield 4740,J.setMatrixAt(0,new Le().compose(new H(ne.ax+_e.ux*z,se+Q/2,ne.az+_e.uz*z),new Ze().setFromAxisAngle(new H(0,1,0),_e.yaw),new H(1,Q,1))),yield 4741,J.setColorAt(0,new j("#6a5b4b")),yield 4742,J.computeBoundingSphere(),yield 4743,J.castShadow=!0,yield 4743,J.receiveShadow=!0,yield 4743,J.name="explore-pier-step",yield 4744,x.add(J)}yield 4746,zt.updateMatrixWorld(!0),yield 4747;const Na=new H(ne.bx-_e.ux*1.5+_e.uz*1,ne.y+.95,ne.bz-_e.uz*1.5-_e.ux*1);yield 4748;const Ha=zt.localToWorld(new H(1.85,.32,0));yield 4749;const Ai=Na.clone().lerp(Ha,.5);yield 4749,Ai.y=Math.min(Na.y,Ha.y)-.35,yield 4750;const Qo=new Bt(new Sl(new kl([Na,Ai,Ha]),24,.018,5),new gt({color:"#5b5040",roughness:.95}));yield 4751,l.add(Qo),yield 4754;const Ol=Hn();yield 4755,l.add(Ol),yield 4756;const Pa=[];yield 4757;for(let z=0;z<11&&d.heroSites.length;z++){yield 4757;const T=d.heroSites[Math.floor(a()*d.heroSites.length)];yield 4757,T.p.y>3&&Pa.push(T.p.clone())}yield 4758;for(let z=0;z<5&&d.isleSites.length;z++){yield 4758;const T=d.isleSites[Math.floor(a()*d.isleSites.length)];yield 4758,T.p.y>3&&Pa.push(T.p.clone())}yield 4760;for(let z=0;z<Pa.length*2;z++)a();yield 4761;const jl=Dn(a,e);yield 4762,l.add(jl),yield 4763;const Ul=rl(l,e,"#ffd3a0",o0.clone().multiplyScalar(1300).toArray(),720,.16);yield 4764,rl(l,e,"#fff2dc",o0.clone().multiplyScalar(1300).toArray(),190,.54),yield 4767;const Jo=12,Bi=170,ea=Jo+Bi;yield 4768;const ta=Gn(a,m,ea);yield 4769;const To=En();yield 4770,l.add(ta,To),yield 4771,To.visible=!1,yield 4772;const oa=new H().subVectors(Uo,jo).setY(0).normalize();yield 4773,oa.set(-oa.z,0,oa.x),yield 4774;const Wo=Array.from({length:ea},(z,T)=>({seed:a(),s:(T-Jo+.5)/Bi,lat:(a()-.5)*2,up:(a()-.5)*1.2,start:new H,out:new H(a()-.5,.6+a()*.6,a()-.5).normalize(),pos:new H,prev:new H,ready:!1}));yield 4782;const Fi=new vs("#b7d3dc","#4f5d3f",Eo.hemi);yield 4783;const Ue=new ws("#ffd8ae",Eo.sun);yield 4784,Ue.target.position.set(-4,0,22),yield 4785,Ue.position.copy(Ue.target.position).addScaledVector(o0,130),yield 4786,Ue.castShadow=!0,yield 4787,Ue.shadow.mapSize.set(2048,2048),yield 4788,dl(Ue),yield 4789,Ue.shadow.bias=-4e-4,yield 4790,Ue.shadow.normalBias=.05,yield 4791,l.add(Fi,Ue,Ue.target),yield 4794,oo.receiveShadow=!0,yield 4795,A0.castShadow=!0,yield 4796,Ot.uAlmLSunM.value=Ue.shadow.matrix,yield 4797,Ot.uAlmLSun.value=null,yield 4797,Ot.uAlmLSunOn.value=0,yield 4800;const Xl=Ue.position.clone();yield 4801;const aa=50,Ci=new Le,Ti=new Le,ao=new H,Zt=new H;yield 4802;let No=null,ia=null;yield 4803;const Kl=z=>{if(!z||!z.matrixWorld)return;const T=z.matrixWorld.elements;Zt.set(T[12],T[13],T[14]);const I=-T[8],se=-T[10];if(!Number.isFinite(Zt.x+Zt.z+I+se))return;const Q=Math.hypot(I,se);if(Q>1e-4&&(Zt.x+=I/Q*aa*.4,Zt.z+=se/Q*aa*.4),No&&Math.hypot(No[0]-Zt.x,No[1]-Zt.z)<2.5)return;No=[Zt.x,Zt.z];const J=Math.max(0,Ge(Zt.x,Zt.z));if(!Number.isFinite(J))return;Ti.lookAt(Ue.position,Ue.target.position,pe),Ci.makeTranslation(Ue.position.x,Ue.position.y,Ue.position.z).multiply(Ti).invert();let he=1e9,et=-1e9,ht=1e9,st=-1e9,Ht=1e9,Ft=-1e9;for(const tt of[-1,1])for(const Pt of[-1,1])for(const c0 of[J-10,J+26])ao.set(Zt.x+tt*aa,c0,Zt.z+Pt*aa).applyMatrix4(Ci),he=Math.min(he,ao.x),et=Math.max(et,ao.x),ht=Math.min(ht,ao.y),st=Math.max(st,ao.y),Ht=Math.min(Ht,ao.z),Ft=Math.max(Ft,ao.z);ia||(ia=[et-he+4,st-ht+4]);const Lt=ia[0],fo=ia[1],_0=Lt/Ue.shadow.mapSize.x,De=fo/Ue.shadow.mapSize.y,Ne=Ue.shadow.camera;Ne.left=Math.floor((he-2)/_0)*_0,Ne.right=Ne.left+Lt,Ne.bottom=Math.floor((ht-2)/De)*De,Ne.top=Ne.bottom+fo,Ne.near=Math.max(.5,-Ft-60),Ne.far=-Ht+20,Ne.updateProjectionMatrix()};yield 4830;const Wi=Rn(Ue);yield 4831,l.add(Wi),yield 4832,u.push(Wi),yield 4836;const Ni=Wt(new gt({vertexColors:!0,roughness:.93,metalness:0}),"evergreen",{color:"diffuseColor.rgb *= (0.7 + 0.45 * almNoise(vHzW.xz * 1.9 + vHzW.y * 1.4)) * (0.82 + 0.28 * almNoise(vHzW.xz * 6.0 - vHzW.y * 4.0));",emissive:ni(.1)});yield 4840,Qs(i),yield 4841;const a0=yield*_n(i,r,Ni,[]);yield 4842,a0.meshes.forEach(z=>l.add(z)),yield 4843,a0.xMeshes.forEach(z=>x.add(z)),yield 4844;const Yl=Wt(new gt({vertexColors:!0,roughness:.8,metalness:0,side:Yt}),"reed",{uniforms:{uWindBase:X.uWindBase},vertexHead:"uniform vec2 uWindBase;",vertex:li.replace("almG * 0.55","almG * 0.07"),normal:"normal = normalize(mix(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz, 0.4));",emissive:ni(.26)});yield 4848;const Ra=yield*jn(i,Yl);yield 4849,Ra.meshes.forEach(z=>l.add(z)),yield 4851,yield*Us(f,{gusts:s,pier:_e,rocks:A0,reeds:Ra.meshes,boat:zt,terrain:l.children.find(z=>z.isMesh&&z.material&&z.material.customProgramCacheKey&&z.material.customProgramCacheKey()==="almond-lake-terrain")}),yield 4852;const Da=yield*Xn(i,wl(88002,7,3),oo.geometry,re,K);yield 4853,Da.meshes.forEach(z=>l.add(z)),yield 4854;const la=Yn(i,Si);yield 4855,la.meshes.forEach(z=>l.add(z)),yield 4856;const io=$n(Wt(new gt({vertexColors:!0,roughness:.85,metalness:0}),"bench",Wa));yield 4857,l.add(io.mesh),yield 4858,u.push(io.mesh),yield 4859;const Zl=Wt(new gt({vertexColors:!0,roughness:.78,metalness:0}),"swan",{emissive:ni(.14)});yield 4860;const Ho=new ut(Zn(),Zl,2);yield 4861,Ho.frustumCulled=!1,yield 4862,Ho.name="swans",yield 4863,l.add(Ho),yield 4864;const Hi=new Le,$l=new H,Ql=new Ze,Jl=new H;yield 4865;const Pi=()=>{for(let z=0;z<2;z++){const T=no*.03-z*.32,I=1+z*.14,se=Bo.x+Math.cos(T)*Bo.rx*I,Q=Bo.z+Math.sin(T)*Bo.rz*I;let J=-Math.sin(T)*Bo.rx,he=Math.cos(T)*Bo.rz;const et=Math.max(1e-6,Math.hypot(J,he));J/=et,he/=et,Hi.compose($l.set(se,Math.sin(no*.8+z*2)*.012,Q),Ql.setFromAxisAngle(pe,Math.atan2(J,he)+Math.sin(no*.25+z)*.06),Jl.setScalar(z?.93:1)),Ho.setMatrixAt(z,Hi),X.uSwans.value[z].set(se,Q,J,he)}Ho.instanceMatrix.needsUpdate=!0};yield 4879;const lo=yield*er({sites:d.allSites,specials:r.specials,grove:d.groveTrees,shore:c.trees,ever:a0.items,rocks:A0.userData.list,walls:la.blockers,cut:d.cutTrees,everX:a0.xItems,benches:io.blockers});yield 4884,Ot.uAlmLAO.value=lo,yield 4885,Ot.uAlmLBox.value.set(yt.x0,yt.z0,1/yt.sx,1/yt.sz),yield 4886,Ot.uAlmLOn.value=1,yield 4888;const B0=(z,T,I)=>({type:"circle",center:[+z.toFixed(2),+T.toFixed(2)],radius:+Math.max(.2,I).toFixed(2)});yield 4889;const so=[B0(Qe.x,Qe.z,1.3),B0(-36,47,.8)];yield 4890;for(const z of d.groveTrees)Dt(z.x,z.z)-1<.85&&so.push(B0(z.x,z.z,.5*z.scale));yield 4891;for(const z of c.trees)so.push(B0(z.x,z.z,z.r));yield 4894;for(const z of d.cutTrees||[])Dt(z.x,z.z)-1<1.14&&so.push(B0(z.x,z.z,.5*z.scale));yield 4895;for(const z of a0.xItems||[])Dt(z.x,z.z)-1<1.14&&so.push(B0(z.x,z.z,z.kind===0?z.w*.75:.5));yield 4896;for(const z of a0.items)Dt(z.x,z.z)-1<1.14&&so.push(B0(z.x,z.z,z.kind===0?z.w*.75:.5));yield 4898;let La=0;yield 4899;{yield 4899;const z=A0.geometry.attributes.position.array;yield 4899;for(let T=1;T<z.length;T+=3)La=Math.max(La,z[T])}yield 4900;const Ri=new Le,Di=new H,es=new Ze,Li=new H;yield 4901,(A0.userData.list||[]).forEach(([z,T,I],se)=>{if(!(I>.7&&Ge(z,T)>-.2))return;const Q=B0(z,T,I*.8);A0.getMatrixAt(se,Ri),Ri.decompose(Di,es,Li);const J=Di.y+Li.y*La;Number.isFinite(J)&&J-Ge(z,T)<1.25&&(Q.top=+J.toFixed(2)),so.push(Q)}),yield 4909;const Gi=[];(++o&63)===0&&(yield 4910);for(let z=0;z<72;z++){(++o&63)===0&&(yield 4910);const[T,I]=At(z/72*q,.7);(++o&63)===0&&(yield 4910),Gi.push([+T.toFixed(2),+I.toFixed(2)])}yield 4913;const Ei=(z,T)=>{const I=(z-ne.ax)*_e.ux+(T-ne.az)*_e.uz;return Math.abs((z-ne.ax)*_e.uz-(T-ne.az)*_e.ux)<ne.w*.5?I:-1e9};yield 4917;const Vi=(z,T)=>{const I=Ei(z,T);return I>-.06&&I<_e.len+.02};yield 4918;const Ii=(z,T)=>{const I=Ei(z,T);return I>x0.t0&&I<=-.06};yield 4919;const _i=[];yield 4920;for(const z of[-1.4,-.7,0,.7,1.4]){yield 4920;const T=_e.len+.55;yield 4920,_i.push(B0(ne.ax+_e.ux*T+_e.uz*z,ne.az+_e.uz*T-_e.ux*z,.42))}yield 4922;const qi=(z,T)=>{if(z=Number(z),T=Number(T),!Number.isFinite(z)||!Number.isFinite(T))return 0;let I=s0(z,T);return Number.isFinite(I)||(I=0),I=Math.max(0,I),Vi(z,T)?I=Math.max(I,ne.y+.03):Ii(z,T)&&(I=Math.max(I,x0.top)),I};yield 4932;const F0={spawn:[pt[0],+(qi(pt[0],pt[2])+1.6).toFixed(3),pt[2]],spawnTarget:[-2.5,3.4,0],speed:2.4,eyeHeight:1.6,heightAt:qi,bounds:{type:"polygon",points:Gi},blockers:null};yield 4942;const Ga=yield*Qn(_e);yield 4943,F0.blockers=Ga.concat(yield*Jn(Ga,_e),_i,so,la.blockers,io.blockers),yield 4944;const Oi={land:_l.stats,reeds:Ra.count,grass:Da.nGrass,wild:Da.nWild,evergreens:a0.items.length,groveTrees:d.groveTrees.length,shoreAlmonds:c.stats,cutTrees:Object.assign({evergreens:a0.cut},r.cutStats)};yield 4947;let ji=!0,no=0,Je=0,Ea=1,Va=!1,Ia=Eo.sun,Vt=!1;yield 4948;let _a=-100,Ui=-100,Po=-100,Ro=0;yield 4949;const sa=[];yield 4950;const It=new H,C0=new H,ro=new H,zo=new H,Xi=new H,Ki=new Le;yield 4951;const v0=(z,T,I)=>{X.uRipples.value[Ro].set(z,T,Je,I),Ro=(Ro+1)%6};yield 4952;const Yi=(z,T,I)=>{const se=s[z];Je-se.z<40||se.set(T,0,Je,I)};yield 4953;const Do=(z,T)=>sa.push({at:Je+z,fn:T});yield 4954;const co=d.heroCenter.clone();yield 4955;const Zi=new H(1,0,-.8).normalize();yield 4961;const I0=yield*(function*(){yield 4962;const z=bt(70723);yield 4963;const T=(N,E=0)=>Number.isFinite(N)?N:E;yield 4964;const I=(N,E,V)=>Math.min(V,Math.max(E,N));yield 4965;const se=new b0;yield 4966,se.name="explore-r7",yield 4967,x.add(se),yield 4968;const Q=[],J=[],he={};yield 4969;const et=Math.atan2((pt[2]-D.z)/D.az,(pt[0]-D.x)/D.ax);yield 4970;const ht=[];yield 4971;for(const N of d.cutTrees||[])ht.push([N.x,N.z]);yield 4972;for(const N of d.groveTrees)ht.push([N.x,N.z]);yield 4973;for(const N of(a0.xItems||[]).concat(a0.items))ht.push([N.x,N.z]);yield 4974;for(const N of c.trees)ht.push([N.x,N.z]);yield 4975;for(const N of r.specials)ht.push([N.x,N.z]);yield 4976;const st=(N,E,V,_)=>N.some(ue=>Math.hypot(ue[0]-E,ue[1]-V)<_);yield 4977;const Ht=(N,E)=>{const V=Ge(N,E),_=s0(N,E);return Math.min(Number.isFinite(V)?V:0,Number.isFinite(_)?_:0)};yield 4978;const Ft=(N,E,V,_)=>{const ue={type:"circle",center:[+N.toFixed(2),+E.toFixed(2)],radius:+Math.max(.2,V).toFixed(2)};return Number.isFinite(_)&&(ue.top=+_.toFixed(2)),ue};yield 4979;const Lt=new gt({vertexColors:!0,roughness:.9,metalness:0});yield 4980;const fo=new Xo(1,1,1);yield 4981;const _0=new Le,De=new Le,Ne=new Ze,tt=new H,Pt=new H,c0=new j;yield 4983;const mt=(N,E,V,_,ue,Ce,Se,ye,qe,He,Ie,Pe,ze=0)=>{_0.compose(Pt.set(E,V,_),Ne.setFromAxisAngle(pe,ue),tt.set(1,1,1)),De.compose(Pt.set(Ce,Se,ye),Ne.setFromEuler(new Co(0,0,ze)),tt.set(qe,He,Ie)),n0(N,fo,De.premultiply(_0),c0.set(Pe))};yield 4990;const ot=1.06,$t=1.12;yield 4991;const[Qt,w0]=At(et,ot),[os,as]=At(et+.004,ot);yield 4992;const q0=Math.atan2(os-Qt,as-w0),is=Math.sin(q0),ls=Math.cos(q0),ra=Ht(Qt,w0);yield 4993;const ca=[];yield 4994;for(let N=0;N<q;){(++o&15)===0&&(yield 4995);const[E,V]=At(N,ot+(z()-.5)*.004);(++o&15)===0&&(yield 4996);const _=Math.max(20,Math.hypot(E-D.x,V-D.z));(++o&15)===0&&(yield 4997),N+=1.2/_,(++o&15)===0&&(yield 4998);const ue=4.4+z()*1.9,Ce=.5+z()*.16,Se=z()*q;if((++o&15)===0&&(yield 4999),Math.hypot(E-Qt,V-w0)<2.05||((++o&15)===0&&(yield 5e3),Q.push(Ft(E,V,.72)),(++o&15)===0&&(yield 5001),st(ht,E,V,1.7)))continue;(++o&15)===0&&(yield 5002);const ye=Ht(E,V);(++o&15)===0&&(yield 5003),Number.isFinite(ye)&&((++o&15)===0&&(yield 5004),ca.push({x:E,y:ye-.25,z:V,h:ue,w:Ce,yaw:Se}))}yield 5007;for(let N=.01;N<q;){(++o&15)===0&&(yield 5008);const[E,V]=At(N,ot+.03+z()*.02);(++o&15)===0&&(yield 5009);const _=Math.max(20,Math.hypot(E-D.x,V-D.z));(++o&15)===0&&(yield 5010),N+=(3.4+z()*2.4)/_,(++o&15)===0&&(yield 5011);const ue=7+z()*4,Ce=ue*(.085+z()*.03),Se=z()*q;if((++o&15)===0&&(yield 5012),z()<.18||Math.hypot(E-Qt,V-w0)<5||st(ht,E,V,2))continue;(++o&15)===0&&(yield 5013);const ye=Ht(E,V);(++o&15)===0&&(yield 5014),Number.isFinite(ye)&&ca.push({x:E,y:ye-.3,z:V,h:ue,w:Ce,yaw:Se})}yield 5016,he.hedge=ca.length,yield 5017;{yield 5018;const N=Ca(!0),E=Ca(!1);yield 5019;const V=a0.xMeshes[0]&&a0.xMeshes[0].material||Aa(Ni);yield 5020;const _=new Le,ue=new Ze,Ce=new H,Se=new H,ye=new j;yield 5021;for(const qe of R0(ca,He=>M0(He.x,He.z)).values()){yield 5022;const He=L0(),Ie=new ut(N,V,qe.length);yield 5023,qe.forEach((ze,Ke)=>{_.compose(Se.set(ze.x,ze.y,ze.z),ue.setFromAxisAngle(pe,ze.yaw),Ce.set(ze.w,ze.h,ze.w)),ye.setRGB(.76+Xe(ze.x,ze.z)*.16,.82+Xe(ze.z,ze.x)*.12,.78+Xe(ze.x+3,ze.z)*.14),n0(He,E,_,ye),Ie.setMatrixAt(Ke,_),Ie.setColorAt(Ke,ye)}),yield 5029,Ie.computeBoundingSphere(),yield 5030;const Pe=D0(G0(He),V);yield 5031,Ie.name="r7-hedge-hi",yield 5031,Pe.name="r7-hedge-lo",yield 5032,go(Ie,Pe,Kt(qe,6),60,z0.far+2,!1,!0),yield 5033,se.add(Pe,Ie)}yield 5035,E.dispose()}yield 5038;const Oa=L0(),da=L0();yield 5039;for(const N of[-1,1]){yield 5040,mt(Oa,Qt,ra,w0,q0,0,.75,N*1.62,.5,1.6,.5,"#8d857a"),yield 5041,mt(Oa,Qt,ra,w0,q0,0,1.6,N*1.62,.6,.12,.6,"#7b746a"),yield 5042;for(let E=0;E<6;E++)mt(da,0,0,0,0,0,.66+E%2*.04,N*(.16+E*.215),.045,1.08+E%2*.08,.19,E%3?"#5e5043":"#54483c");yield 5043;for(const E of[.34,.96])mt(da,0,0,0,0,.04,E,N*.7,.05,.09,1.3,"#4f4337");yield 5044,mt(da,0,0,0,0,.06,.65,N*.7,.04,.08,1.42,"#4f4337")}yield 5046;for(let N=-4;N<=4;N++)Q.push(Ft(Qt+is*N*.42,w0+ls*N*.42,.42));yield 5047;const fa=new Bt(G0(Oa),Lt);yield 5048,fa.name="r7-gate",yield 5048,fa.castShadow=!0,yield 5048,fa.receiveShadow=!0,yield 5049;const O0=new Bt(G0(da),Lt);yield 5050,O0.name="r7-gate-leaf",yield 5050,O0.castShadow=!0,yield 5051,O0.position.set(Qt,ra,w0),yield 5051,O0.rotation.set(0,q0,0),yield 5052,se.add(fa,O0),yield 5053;let j0=-1;yield 5056;const ja=d.groveTpl||[],i0=[];yield 5057;const Qi=(N,E,V)=>!st(ht,N,E,V)&&!i0.some(_=>Math.hypot(_.x-N,_.z-E)<V)&&Math.hypot(N-Qt,E-w0)>6.5;if(yield 5058,ja.length===4&&d.xMat&&d.mkInst){yield 5059;for(const te of r.far){if((++o&511)===0&&(yield 5060),te.full)continue;(++o&511)===0&&(yield 5061);const R=Dt(te.x,te.z)-1;(++o&511)===0&&(yield 5062),!(R<.84||R>1||!Qi(te.x,te.z,3.6))&&((++o&7)===0&&(yield 5063),i0.push({x:te.x,z:te.z,yaw:Xe(te.z,te.x)*q,scale:I(te.scale,.8,1.2),tpl:Math.floor(Xe(te.x*1.7,te.z)*4)%4}))}yield 5065,he.orchardRevived=i0.length,yield 5066;for(const[te,R]of[[et,.55],[.18,.32],[-1.8,.3],[2.55,.28],[-.75,.22]])for(const rt of[.875,.975]){(++o&1)===0&&(yield 5067);for(let oe=te-R;oe<te+R;){(++o&15)===0&&(yield 5068);const[Gt,Ut]=At(oe,rt);(++o&15)===0&&(yield 5069);const wt=Math.max(20,Math.hypot(Gt-D.x,Ut-D.z));(++o&15)===0&&(yield 5070),oe+=(6.8+z()*1.4)/wt,(++o&15)===0&&(yield 5071);const U0=Gt+(z()-.5)*1.2,X0=Ut+(z()-.5)*1.2,pa=.82+z()*.34,T0=z()*q,d0=Math.floor(z()*4)%4;(++o&15)===0&&(yield 5072),!(te===et&&Math.abs(oe-et)*wt<4.5||!Qi(U0,X0,4.2))&&((++o&7)===0&&(yield 5073),i0.push({x:U0,z:X0,yaw:T0,scale:pa,tpl:d0}))}}yield 5076,he.orchard=i0.length,yield 5077,i0.forEach(te=>{te.y=Ht(te.x,te.z)-.12,te.lo=ja[te.tpl].lo}),yield 5078;const N=pe,E=new H(0,0,1),V=new Ze,_=new Ze;yield 5079;const ue=(te,R)=>new H((te.x*Math.cos(R.yaw)-te.z*Math.sin(R.yaw))*R.scale+R.x,te.y*R.scale+R.y,(te.x*Math.sin(R.yaw)+te.z*Math.cos(R.yaw))*R.scale+R.z);yield 5080;const Ce=(te,R)=>new H(te.x*Math.cos(R.yaw)-te.z*Math.sin(R.yaw),te.y,te.x*Math.sin(R.yaw)+te.z*Math.cos(R.yaw));yield 5081;const Se=[];yield 5082;let ye=0;yield 5083;for(const te of i0){(++o&15)===0&&(yield 5084);for(const R of ja[te.tpl].local){(++o&1023)===0&&(yield 5085),V.setFromUnitVectors(E,Ce(R.f,te)).multiply(_.setFromAxisAngle(E,R.roll)),(++o&1023)===0&&(yield 5086);const rt=ue(R.p,te);(++o&1023)===0&&(yield 5087),Se.push({p:rt,x:rt.x,z:rt.z,q:V.clone(),s:R.s*te.scale,bloom:Rt(.12+R.d*.2),wave:0,n:Ce(R.o,te).addScaledVector(N,.4).normalize(),ti:5e3+ye++})}(++o&15)===0&&(yield 5089),Q.push(Ft(te.x,te.z,.5*te.scale))}yield 5091;for(const te of R0(Se,R=>M0(R.x,R.z)).values()){(++o&7)===0&&(yield 5092),S0(te,z),(++o&7)===0&&(yield 5093);const R=d.mkInst(new Fo(1,1),d.xMat.card,te,(rt,oe)=>rt.setRGB(.92+Xe(te[oe].ti,1)*.08,.86+Xe(te[oe].ti,2)*.12,.88+Xe(te[oe].ti,3)*.1));(++o&15)===0&&(yield 5094),R.castShadow=!0,(++o&15)===0&&(yield 5094),R.name="r7-orchard-cards",(++o&7)===0&&(yield 5095),wo(R,Kt(te,4),z0.far,z0.far+2,.6),(++o&7)===0&&(yield 5096),se.add(R)}yield 5098;const qe=new Le,He=new H,Ie=new H,Pe=new Ze;yield 5099;for(const te of R0(i0,R=>M0(R.x,R.z)).values()){(++o&1)===0&&(yield 5100);const R=D0(hi(te,oe=>oe.lo),d.xMat.bark),rt=[];(++o&1)===0&&(yield 5101);for(let oe=0;oe<4;oe++){(++o&7)===0&&(yield 5102);const Gt=te.filter(wt=>wt.tpl===oe);if((++o&7)===0&&(yield 5103),!Gt.length)continue;(++o&7)===0&&(yield 5104);const Ut=new ut(d.hiGeo[oe],d.xMat.bark,Gt.length);(++o&7)===0&&(yield 5105),Gt.forEach((wt,U0)=>Ut.setMatrixAt(U0,qe.compose(He.set(wt.x,wt.y,wt.z),Pe.setFromAxisAngle(N,-wt.yaw),Ie.setScalar(wt.scale)))),(++o&7)===0&&(yield 5106),Ut.computeBoundingSphere(),(++o&7)===0&&(yield 5107),rt.push(Ut)}(++o&3)===0&&(yield 5109),R.name="r7-orchard-bark-lo",(++o&3)===0&&(yield 5109),rt.forEach(oe=>{oe.name="r7-orchard-bark-hi"}),(++o&1)===0&&(yield 5110),go(rt,R,Kt(te,6),45,z0.far+2,!1,!0),(++o&1)===0&&(yield 5111),se.add(R,...rt)}yield 5114;const ze=i0.length*34,Ke=new Float32Array(ze*4),St=new Float32Array(ze*4);yield 5115;let vt=0;yield 5116;for(const te of i0)for(let R=0;R<34;R++){(++o&127)===0&&(yield 5117);const rt=z()*q,oe=3.6*te.scale*Math.sqrt(z()),Gt=te.x+Math.cos(rt)*oe+Ve.x*1.5,Ut=te.z+Math.sin(rt)*oe+Ve.y*1.5;(++o&127)===0&&(yield 5118),Ke.set([Gt,Ht(Gt,Ut)+.03,Ut,z()*q],vt*4),(++o&127)===0&&(yield 5119),St.set([1.1*(.8+z()*.5),z(),z(),0],vt*4),(++o&127)===0&&(yield 5120),vt++}if(yield 5122,vt){yield 5123;const te=H0(v,$e,Ke.subarray(0,vt*4),St.subarray(0,vt*4));yield 5124,te.name="r7-orchard-petals",yield 5125,te.onBeforeRender=()=>{te.geometry.instanceCount=y0.reflect?0:vt},yield 5126,se.add(te)}}yield 5131;const uo=L0(),ua=[];yield 5132;const Ji=["#a99d86","#8f9a9c","#a8977c","#99a18d"];yield 5133;const el=(N,E,V)=>{for(let _=0;_<40;_++){const ue=N+(z()-.5)*_*.8,Ce=E+(z()-.5)*_*.8,Se=z()*q,ye=Math.sin(Se),qe=Math.cos(Se),He=[];for(let Pe=0;Pe<V;Pe++)He.push([ue+ye*(Pe-(V-1)/2)*1.05,Ce+qe*(Pe-(V-1)/2)*1.05]);if(He.some(([Pe,ze])=>st(ht,Pe,ze,2.2)||i0.some(Ke=>Math.hypot(Ke.x-Pe,Ke.z-ze)<2)||Dt(Pe,ze)-1>1||Dt(Pe,ze)-1<.75))continue;const Ie=He.map(([Pe,ze])=>Ht(Pe,ze));if(!(Math.max(...Ie)-Math.min(...Ie)>.6))return He.forEach(([Pe,ze],Ke)=>{const St=Ie[Ke]-.02,vt=Ji[(Ke+ua.length)%Ji.length];for(const[te,R]of[[-.18,-.15],[.18,-.15],[-.18,.15],[.18,.15]])mt(uo,Pe,St,ze,Se,te,.07,R,.05,.14,.05,"#4f4438");mt(uo,Pe,St,ze,Se,0,.32,0,.46,.36,.42,vt),mt(uo,Pe,St,ze,Se,0,.6,0,.47,.2,.43,vt),mt(uo,Pe,St,ze,Se,0,.17,.215,.12,.025,.012,"#2a241e"),mt(uo,Pe,St,ze,Se,0,.73,0,.56,.06,.52,"#6c6050"),Q.push(Ft(Pe,ze,.38,St+.76))}),ua.push([ue,Ce,Ie[0]]),!0}return!1};yield 5155;{yield 5156;const[N,E]=At(et+.1,.925);yield 5157,el(N,E,4),yield 5158;const V=i0.filter(_=>_.x<-105);if(yield 5159,V.length){yield 5159;const _=Kt(V,0);yield 5159,el(_.x+3,_.z+2,3)}}if(yield 5161,uo.pos.length){yield 5162;const N=new Bt(G0(uo),Lt);yield 5163,N.name="r7-beehives",yield 5163,N.castShadow=!0,yield 5163,N.receiveShadow=!0,yield 5164,se.add(N)}yield 5166,he.hives=ua.length,yield 5169;for(const N of io.blockers){yield 5169;const E=Ge(N.center[0],N.center[1])-.04;yield 5169,N.top=+(E+.5).toFixed(2)}yield 5170,Q.push(Ft(dt.x,dt.z,.85)),yield 5173;const Ua=[];yield 5174;for(const N of Ga)N.radius>=3&&Ua.push({type:"circle",center:N.center.slice(),radius:+(N.radius-.8).toFixed(2),kind:"water",message:"湖水一下没过了膝盖，凉得透骨。你退回了岸上。"});yield 5177;const Xa=[];(++o&63)===0&&(yield 5178);for(let N=0;N<96;N++){(++o&63)===0&&(yield 5178);const[E,V]=At(N/96*q,$t);(++o&63)===0&&(yield 5178),Xa.push([+E.toFixed(2),+V.toFixed(2)])}yield 5179;const ss=(N,E,V)=>{let _=!1;for(let ue=0,Ce=V.length-1;ue<V.length;Ce=ue++){const[Se,ye]=V[ue],[qe,He]=V[Ce];ye>E!=He>E&&N<(qe-Se)*(E-ye)/(He-ye)+Se&&(_=!_)}return _};yield 5180;const ns=(N,E,V,_)=>N.type==="circle"?Math.hypot(E-N.center[0],V-N.center[1])<N.radius+_:E>N.min[0]-_&&E<N.max[0]+_&&V>N.min[1]-_&&V<N.max[1]+_;yield 5181;const tl=()=>F0.blockers;yield 5182;const g0=(N,E,V)=>{if(!Number.isFinite(N)||!Number.isFinite(E)||!ss(N,E,Xa)||!Vi(N,E)&&!Ii(N,E)&&!(s0(N,E)>-.1))return!1;for(const _ of V||tl())if(ns(_,N,E,.36))return!1;for(const _ of Ua)if(Math.hypot(N-_.center[0],E-_.center[1])<_.radius+.3)return!1;return!0};yield 5189;const Ka=(N,E,V)=>tl().filter(_=>_.type==="circle"?Math.hypot(_.center[0]-N,_.center[1]-E)<_.radius+V:N>_.min[0]-V&&N<_.max[0]+V&&E>_.min[1]-V&&E<_.max[1]+V);yield 5190;const ma=(N,E,V,_)=>Math.atan2(-(V-N),-(_-E));yield 5191;const ha=(N,E)=>{try{N&&typeof N.toast=="function"&&N.toast(E)}catch{}};yield 5194;const nt={ripples:null,slot:0,gust2:null,events:[],mode:""};yield 5195;const rs=(N,E)=>nt.events.push({at:Je+N,fn:E});yield 5198;const Jt={x:zt.position.x,z:zt.position.z,ry:zt.rotation.y};yield 5199,zt.userData.rig&&(zt.userData.rig.ripple=v0),yield 5200;const fe={x:Jt.x,z:Jt.z,ry:Jt.ry,v:0,w:0,t:0,rip:0,rowing:!1};yield 5201;const Ya=[+Jt.x.toFixed(2),1.25,+Jt.z.toFixed(2)];yield 5202;const cs=(N,E,V)=>{const _=(N-ne.ax)*_e.ux+(E-ne.az)*_e.uz,ue=Math.abs((N-ne.ax)*_e.uz-(E-ne.az)*_e.ux);return _>-1.5&&_<_e.len+.7&&ue<ne.w*.5+V};yield 5203;const ds=[[0,0],[1.85,0],[-1.85,0],[.9,.55],[.9,-.55],[-.9,.6],[-.9,-.6]];yield 5204;const Za=(N,E,V)=>{const _=Math.cos(V),ue=-Math.sin(V);let Ce=0;for(const[Se,ye]of ds){const qe=N+_*Se-ue*ye,He=E+ue*Se+_*ye;(!(s0(qe,He)<-.2)||cs(qe,He,.12))&&Ce++}return Ce};yield 5213;const ol=()=>Math.hypot(fe.x-Jt.x,fe.z-Jt.z)<.05&&Math.abs(fe.ry-Jt.ry)<.001;yield 5214;const al=()=>{zt.position.x=fe.x,zt.position.z=fe.z,zt.rotation.y=fe.ry,Ya[0]=+fe.x.toFixed(2),Ya[2]=+fe.z.toFixed(2),Qo.visible=ol()};yield 5219;const Lo=()=>{fe.x=Jt.x,fe.z=Jt.z,fe.ry=Jt.ry,fe.v=0,fe.w=0,al(),Il(zt)};yield 5220;const il=()=>{const N=_e.len-1.3;return[ne.ax+_e.ux*N,ne.az+_e.uz*N]};yield 5221;const fs=()=>{if(Math.hypot(fe.x-Jt.x,fe.z-Jt.z)<3.5){const _=il();if(g0(_[0],_[1]))return _}const N=Ka(fe.x,fe.z,11.5),E=Math.cos(fe.ry),V=-Math.sin(fe.ry);for(const _ of[1.6,2.3,3,3.8,4.8,6,7.5,9.5]){let ue=null,Ce=1e9;for(let Se=0;Se<36;Se++){const ye=Se/36*q,qe=Math.cos(ye),He=Math.sin(ye),Ie=fe.x+qe*_,Pe=fe.z+He*_;if(!g0(Ie,Pe,N))continue;const ze=-(qe*E+He*V);ze<Ce&&(Ce=ze,ue=[Ie,Pe])}if(ue)return ue}Lo();for(let _=_e.len-1.3;_>1;_-=.7){const ue=ne.ax+_e.ux*_,Ce=ne.az+_e.uz*_;if(g0(ue,Ce))return[ue,Ce]}return il()};yield 5238,J.push({id:"almond-boat",label:"划船",position:Ya,radius:3.4,use(N){return Number.isFinite(fe.x+fe.z+fe.ry)||Lo(),fe.v=0,fe.w=0,fe.rowing=!0,nt.mode="boat",Qo.visible=!1,{hint:"划船中 · W/S 划桨 · A/D 转向 · Shift 用力划 · F 上岸",update(E,V){const _=I(T(E),0,.1),ue=V||{},Ce=I(T(ue.forward),-1,1),Se=I(T(ue.strafe),-1,1),ye=zt.userData.rig;ye&&(ye.cmd.f=Ce,ye.cmd.sx=Se,ye.cmd.run=!!ue.run,ye.cmd.on=1,ye.cmd.age=0);const qe=ye&&Number.isFinite(ye.pulse)?ye.pulse:1;fe.v+=(Ce*(ue.run?2.5:1.5)*qe-fe.v)*Math.min(1,_*1.1),fe.w+=(-Se*.7*(.45+.55*Math.min(1,Math.abs(fe.v)/.8))-fe.w)*Math.min(1,_*2.2),fe.t+=_;const He=fe.ry+fe.w*_,Ie=fe.x+Math.cos(He)*fe.v*_,Pe=fe.z-Math.sin(He)*fe.v*_,ze=Za(fe.x,fe.z,fe.ry),Ke=Za(Ie,Pe,He);if(Ke===0||ze>0&&Ke<=ze)fe.x=Ie,fe.z=Pe,fe.ry=He;else{const Gt=Za(fe.x,fe.z,He);(Gt===0||ze>0&&Gt<=ze)&&(fe.ry=He),fe.v*=-.3,fe.w*=.5}Number.isFinite(fe.x+fe.z+fe.ry+fe.v+fe.w)||Lo(),al(),fe.rip-=_;const St=Math.cos(fe.ry),vt=-Math.sin(fe.ry),te=ye?ye.eye:null,R=te?T(te.s,0):0,rt=te?T(te.h,0):0,oe=T(zt.position.y,0);return{eye:[fe.x-St*(.88-R),.84+oe+rt,fe.z-vt*(.88-R)],yaw:fe.ry-Math.PI/2}},exit(){fe.rowing=!1,fe.v=0,fe.w=0,nt.mode="",zt.userData.rig&&(zt.userData.rig.cmd.on=0);const E=fs();return{feet:[+E[0].toFixed(3),+E[1].toFixed(3)]}}}}}),yield 5281,io.blockers.forEach((N,E)=>{const[V,_]=N.center,ue=Ge(V,_)-.04,Ce=Math.atan2(D.x-V,D.z-_),Se=Math.sin(Ce),ye=Math.cos(Ce);J.push({id:"almond-bench-"+E,label:"坐下",position:[V,+(ue+.9).toFixed(2),_],radius:1.9,use(qe){let He=0,Ie=!1;return nt.mode="bench",{hint:"坐在湖边的长椅上 · 看湖、看花 · F 起身",update(Pe){return He+=I(T(Pe),0,.1),!Ie&&He>3.5&&(Ie=!0,Yi(2,Math.atan2(Se,ye),1.2),ha(qe,"一阵风从身后吹过，杏花瓣落了你一肩。")),{eye:[V+Se*.06,ue+1.2+.006*Math.sin(He*1.4),_+ye*.06],yaw:ma(V,_,V+Se,_+ye)}},exit(){nt.mode="";for(const Pe of[1.25,1.6,-1.35]){const ze=V+Se*Pe,Ke=_+ye*Pe;if(g0(ze,Ke))return{feet:[+ze.toFixed(3),+Ke.toFixed(3)]}}return{}}}}})}),yield 5306;const ya=yield*(function*(){yield 5307;const N=bt(51207);yield 5308;const E={keep:()=>!1,reset(){},tick(){},stats:{swing:!1,bench:!1}};yield 5309;const V=r.specials.find(Y=>Y.key==="isle");if(yield 5310,!V||!po.isle)return E;yield 5312;const _=Ba(bt(V.seed),po.isle);yield 5313;const ue=Math.cos(V.yaw),Ce=Math.sin(V.yaw);yield 5314;const Se=Y=>new H((Y.x*ue-Y.z*Ce)*V.scale+V.x,Y.y*V.scale+V.y,(Y.x*Ce+Y.z*ue)*V.scale+V.z);yield 5315;const ye=[];yield 5316,_.branches.forEach(Y=>{const le=Y.pts.map(Se);for(let de=1;de<le.length;de++)ye.push({a:le[de-1],b:le[de],r:Y.radii[de-1]*V.scale})}),yield 5317;const qe=new H,He=new H,Ie=new H;yield 5318;const Pe=(Y,le)=>{qe.subVectors(le.b,le.a);const de=Rt(He.subVectors(Y,le.a).dot(qe)/Math.max(1e-8,qe.lengthSq()));return He.copy(le.a).addScaledVector(qe,de).distanceTo(Y)};yield 5319;const ze=(Y,le)=>{const de=s0(Y,le);return Number.isFinite(de)?Math.max(0,de):0};yield 5320;const Ke=new xo(-4-V.x,30-V.z).normalize();yield 5322;const St=Y=>{const le=[];for(const de of[-.29,.29])for(let Z=1;Z<=8;Z++)le.push([de,Z/8*Y,0,.05]);return le.push([-.33,Y,0,.06],[.33,Y,0,.06],[0,Y-.12,-.05,.2],[0,Y-.55,-.05,.22],[0,Y-.88,-.02,.14],[0,Y-.06,.42,.1],[0,Y+.38,.52,.08]),le};yield 5328;const vt=(Y,le,de,Z,ie,xe,Be)=>{const we=Math.sin(xe),We=Math.cos(xe);return Be.set(Y.x+de*le.ax+(Z*we+ie*We)*le.fx,Y.y-Z*We+ie*we,Y.z+de*le.az+(Z*we+ie*We)*le.fz)};yield 5332;const te=(Y,le,de,Z,ie,xe)=>{const Be=Math.min(Y.p.y-Y.r,le.p.y-le.r)-.01,we=new H((Y.p.x+le.p.x)/2,Be,(Y.p.z+le.p.z)/2),We=s0(we.x,we.z);if(!(We>.3))return null;const Te=Be-(We+.52);if(!(Te>2.3&&Te<3.8))return null;const Oe={ax:de,az:Z,fx:ie,fz:xe},it=ye.filter(Ye=>Math.min(Ye.a.distanceTo(we),Ye.b.distanceTo(we))<Te+2&&Math.min(Ye.a.distanceTo(Y.p),Ye.b.distanceTo(Y.p),Ye.a.distanceTo(le.p),Ye.b.distanceTo(le.p))>.42),ct=St(Te);for(const Ye of[-.95,-.62,-.3,0,.3,.62,.95])for(const[Ct,e0,f0,_t]of ct){vt(we,Oe,Ct,e0,f0,Ye,Ie);const qt=e0>Te+.2;if(Ie.y<ze(Ie.x,Ie.z)+(qt?.05:.22))return null;for(const Tt of it)if(Pe(Ie,Tt)<Tt.r+_t+.06)return null}return{P:we,L:Te,c:Oe,A:Y.p.clone(),B:le.p.clone(),rA:Y.r,rB:le.r,g0:We}};yield 5350;let R=null;yield 5351;for(const Y of _.branches){if((++o&15)===0&&(yield 5352),Y.depth<1||Y.depth>2)continue;yield 5353;const le=Y.pts.map(Se),de=Y.radii.map(ie=>ie*V.scale),Z=[];(++o&3)===0&&(yield 5354);for(let ie=1;ie<le.length;ie++){(++o&3)===0&&(yield 5354);const xe=Math.max(1,Math.ceil(le[ie-1].distanceTo(le[ie])/.06));(++o&3)===0&&(yield 5354);for(let Be=0;Be<xe;Be++)Z.push({p:le[ie-1].clone().lerp(le[ie],Be/xe),r:Z0(de[ie-1],de[ie],Be/xe)})}yield 5355;for(let ie=0;ie<Z.length;ie+=2){(++o&3)===0&&(yield 5356);const xe=Z[ie],Be=Math.hypot(xe.p.x-V.x,xe.p.z-V.z);if((++o&3)===0&&(yield 5357),Be<1.2||Be>2.8||xe.r<.085)continue;(++o&1)===0&&(yield 5358);let we=ie+1;for(;we<Z.length&&Z[we].p.distanceTo(xe.p)<.54;)we++;if((++o&1)===0&&(yield 5359),we>=Z.length)continue;(++o&1)===0&&(yield 5360);const We=Z[we];if((++o&1)===0&&(yield 5361),Math.abs(xe.p.y-We.p.y)>.16||We.r<.07)continue;yield 5362;const Te=We.p.x-xe.p.x,Oe=We.p.z-xe.p.z,it=Math.hypot(Te,Oe);if(yield 5363,it<.42)continue;yield 5364;const ct=Te/it,Ye=Oe/it;yield 5365;for(const Ct of[1,-1]){yield 5366;const e0=-Ye*Ct,f0=ct*Ct,_t=e0*Ke.x+f0*Ke.y;if(yield 5367,_t<.2)continue;yield 5368;const qt=te(xe,We,ct,Ye,e0,f0);if(yield 5369,!qt)continue;yield 5370;const Tt=_t*1.2+Math.min(xe.r,.2)*3-Math.abs(xe.p.y-We.p.y)*2-Math.abs(qt.L-3)*.3-Math.abs(Be-1.8)*.3;yield 5371,(!R||Tt>R.score)&&(yield 5371,R=qt,yield 5371,R.score=Tt,yield 5371,R.half=it/2)}}}yield 5375;const rt=(Y,le,de=0)=>{if(!R)return!1;const Z=Y-R.P.x,ie=le-R.P.z,xe=Z*R.c.ax+ie*R.c.az,Be=Z*R.c.fx+ie*R.c.fz;return Math.abs(xe)<1.2+de&&Math.abs(Be)<R.L*.82+.7+de};yield 5381;let oe=null;yield 5382;const Gt=Ka(V.x,V.z,9);yield 5383;for(const Y of[3.4,3.9,4.4,3,4.9])for(let le=0;le<48;le++){(++o&31)===0&&(yield 5384);const de=le/48*q,Z=V.x+Math.cos(de)*Y,ie=V.z+Math.sin(de)*Y;(++o&31)===0&&(yield 5385);const xe=s0(Z,ie);if((++o&31)===0&&(yield 5386),!(xe>.35))continue;(++o&31)===0&&(yield 5387);let Be=Math.cos(de)*.45+Ke.x*.55,we=Math.sin(de)*.45+Ke.y*.55;(++o&63)===0&&(yield 5388);const We=Math.hypot(Be,we)||1;(++o&63)===0&&(yield 5388),Be/=We,(++o&63)===0&&(yield 5388),we/=We,(++o&31)===0&&(yield 5389);const Te=we,Oe=-Be;(++o&31)===0&&(yield 5390);let it=!0,ct=[];(++o&31)===0&&(yield 5391);for(const[qt,Tt]of[[-.78,-.3],[.78,-.3],[-.78,.3],[.78,.3],[0,0],[-.5,.95],[0,1],[.5,.95]]){(++o&127)===0&&(yield 5392);const ko=Z+Te*qt+Be*Tt,W0=ie+Oe*qt+we*Tt;if((++o&127)===0&&(yield 5393),!g0(ko,W0,Gt)||rt(ko,W0,-.1)||!(s0(ko,W0)>.2)){(++o&127)===0&&(yield 5393),it=!1,(++o&127)===0&&(yield 5393);break}(++o&127)===0&&(yield 5394),Tt<.5&&ct.push(s0(ko,W0))}if((++o&31)===0&&(yield 5396),!it||Math.max(...ct)-Math.min(...ct)>.17)continue;yield 5397;for(const qt of ye)for(const Tt of[.5,1,1.4])if(Pe(Ie.set(Z,xe+Tt,ie),qt)<qt.r+.8){yield 5397,it=!1,yield 5397;break}if(yield 5398,!it)continue;yield 5399;const Ye=Z-(R?R.P.x:0),Ct=ie-(R?R.P.z:0),e0=R?Math.abs(Ye*R.c.ax+Ct*R.c.az):9,f0=R?Ye*R.c.fx+Ct*R.c.fz:-9;yield 5400;const _t=Be*Ke.x+we*Ke.y-Math.abs(Y-3.9)*.15+(Math.cos(de)*Ke.x+Math.sin(de)*Ke.y)*.3-(e0<2.6&&f0>0?.6:0)-(Math.max(...ct)-Math.min(...ct))*2;yield 5401,(!oe||_t>oe.score)&&(oe={x:Z,z:ie,g:Math.max(...ct),fx:Be,fz:we,tx:Te,tz:Oe,score:_t})}if(yield 5403,E.stats.swing=!!R,yield 5403,E.stats.bench=!!oe,yield 5404,E.keep=(Y,le)=>rt(Y,le,.3)||!!oe&&Math.hypot(Y-oe.x,le-oe.z)<1.9,yield 5405,R&&Q.push(Ft(R.P.x,R.P.z,.42)),yield 5406,oe)for(const Y of[-.55,0,.55])Q.push(Ft(oe.x+oe.tx*Y-oe.fx*.02,oe.z+oe.tz*Y-oe.fz*.02,.38,oe.g+.46));yield 5408;const Ut=or();yield 5409;const wt=new b0;yield 5409,wt.name="isl-props",yield 5409,se.add(wt),yield 5410;const U0=$o(),X0=$o();yield 5411;const pa=(Y,le,de,Z)=>{const ie=lo&&lo.image&&lo.image.data,xe=yt.n;if(!ie||!Number.isFinite(Y)||!Number.isFinite(le))return;const Be=xe/yt.sx,we=xe/yt.sz,We=de*1.6,Te=1/(de*de);for(let Oe=Math.max(0,Math.floor((le-We-yt.z0)*we));Oe<=Math.min(xe-1,Math.ceil((le+We-yt.z0)*we));Oe++)for(let it=Math.max(0,Math.floor((Y-We-yt.x0)*Be));it<=Math.min(xe-1,Math.ceil((Y+We-yt.x0)*Be));it++){const ct=yt.x0+(it+.5)/Be-Y,Ye=yt.z0+(Oe+.5)/we-le,Ct=(ct*ct+Ye*Ye)*Te;if(Ct>=2.56)continue;const e0=(Oe*xe+it)*4+3,f0=Math.min(.996,ie[e0]/255),_t=-Math.log(1-f0)+Z*Math.exp(-2.2*Ct);ie[e0]=Math.round(Rt(1-Math.exp(-_t))*255)}lo.needsUpdate=!0};yield 5424;let T0=null,d0=null,K0=0;if(yield 5425,R){yield 5426,K0=Math.atan2(R.c.fx,R.c.fz),yield 5427;const Y=[Math.cos(K0),-Math.sin(K0)];yield 5428;const le=kt=>[(kt.x-R.P.x)*Y[0]+(kt.z-R.P.z)*Y[1],kt.y-R.P.y];yield 5429;const[de,Z]=le(R.A),[ie,xe]=le(R.B);yield 5430;const Be=R.L,we=(de+ie)/2,We=Math.abs(ie-de)+.15;yield 5431,R.cx=we,yield 5431,R.len=We,yield 5433;const Te=new H().subVectors(R.B,R.A).normalize(),Oe=new Ze().setFromUnitVectors(new H(0,0,1),Te),it=new Le,ct=new H(1,1,1);yield 5434;for(const[kt,u0]of[[R.A,R.rA],[R.B,R.rB]])for(let Et=-1;Et<=1;Et++){(++o&15)===0&&(yield 5435);const m0=kt.clone().addScaledVector(Te,Et*.034),N0=new Ze().setFromAxisAngle(Te,Et*.6+N()*.3);(++o&15)===0&&(yield 5436),zl(U0,it.compose(m0,N0.multiply(Oe),ct),u0+.009,.0125,1,.3+N()*.4)}(++o&31)===0&&(yield 5438),T0=new b0,(++o&31)===0&&(yield 5438),T0.name="isl-swing",(++o&31)===0&&(yield 5438),T0.position.copy(R.P),(++o&31)===0&&(yield 5438),T0.rotation.y=K0,yield 5439,d0=new b0,yield 5439,d0.name="isl-swing-pend",yield 5439,T0.add(d0),yield 5439,wt.add(T0),yield 5441;for(const[kt,u0]of[[de,Z],[ie,xe]]){yield 5442;const Et=[];(++o&511)===0&&(yield 5443);for(let N0=0;N0<=10;N0++){(++o&511)===0&&(yield 5443);const Ao=N0/10;(++o&511)===0&&(yield 5443),Et.push(new H(Z0(kt,we+Math.sign(kt-we)*(We/2-.07),Ao),Z0(u0+.004,-Be-.07,Ao),0))}yield 5444,ar(X0,Et,.0165,8,1,.4+N()*.3),yield 5445;const m0=we+Math.sign(kt-we)*(We/2-.07);yield 5446,zl(X0,new Le().compose(new H(m0,-Be-.072,0),new Ze().setFromAxisAngle(new H(1,0,0),Math.PI/2),ct),.02,.014,1,.5)}yield 5449,ci(X0,[0,0,0],0,[we,-Be-.02,0],We,.04,.21,0,.55),yield 5450;for(const kt of[-1,1])ci(X0,[0,0,0],0,[we+kt*(We/2-.16),-Be-.055,0],.045,.03,.19,0,.35);(++o&15)===0&&(yield 5451);const Ye=new Bt(X0.geo(),Ut);(++o&15)===0&&(yield 5451),Ye.name="isl-swing-mesh",(++o&15)===0&&(yield 5451),Ye.castShadow=!0,(++o&15)===0&&(yield 5451),Ye.receiveShadow=!0,yield 5452,d0.add(Ye),yield 5454;const Ct=[],e0=[],f0=[],_t=6,qt=12;yield 5455;for(let kt=0;kt<=qt;kt++)for(let u0=0;u0<=_t;u0++){(++o&255)===0&&(yield 5456);const Et=(u0/_t-.5)*.95,m0=(kt/qt-.5)*2.7,N0=R.P.x+Et*Y[0]+m0*R.c.fx,Ao=R.P.z+Et*Y[1]+m0*R.c.fz;(++o&255)===0&&(yield 5457);const ps=(1-Math.pow(Math.abs(m0)/1.35,2))*(1-Math.pow(Math.abs(Et)/.475,2)),xs=Mt(N0*3.1,Ao*3.1);(++o&511)===0&&(yield 5458),Ct.push(N0,ze(N0,Ao)+.018,Ao),(++o&511)===0&&(yield 5458),e0.push(.21,.165,.115,Rt(ps*(.35+.35*xs)*1.2)*.62)}yield 5460;for(let kt=0;kt<qt;kt++)for(let u0=0;u0<_t;u0++){yield 5460;const Et=kt*(_t+1)+u0,m0=Et+_t+1;yield 5460,f0.push(Et,m0,Et+1,Et+1,m0,m0+1)}yield 5461;const Tt=new xt;yield 5462,Tt.setAttribute("position",new ve(Ct,3)),yield 5462,Tt.setAttribute("color",new ve(e0,4)),yield 5463,Tt.setIndex(f0),yield 5463,Tt.computeVertexNormals(),yield 5463,Tt.computeBoundingSphere(),yield 5464;const ko=Wt(new gt({vertexColors:!0,transparent:!0,depthWrite:!1,roughness:1,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),"isle-scuff");yield 5465;const W0=new Bt(Tt,ko);yield 5465,W0.name="isl-swing-scuff",yield 5465,W0.receiveShadow=!0,yield 5465,W0.renderOrder=1,yield 5466,wt.add(W0),yield 5467,pa(R.P.x,R.P.z,.6,.35)}yield 5470;let xa=0;if(yield 5471,oe){yield 5472,xa=Math.atan2(oe.fx,oe.fz),yield 5473;const Y=[oe.x,oe.g-.02,oe.z],le=Te=>1-ge(0,.28,Te),de=()=>.25+N()*.6;yield 5474;const Z=(Te,Oe,it,ct,Ye=2,Ct=0)=>ci(U0,Y,xa,Te,Oe,it,ct,Ye,de(),Ct,le);yield 5475;for(const Te of[-.155,-.05,.055,.16])Z([0,.445+.04*Te,Te],1.44,.028,.088,2,-.04);yield 5476;for(const Te of[.6,.72,.84])Z([0,Te,-.215-(Te-.46)*.18],1.44,.074,.024,2,-.18);yield 5477,Z([0,.935,-.3],1.52,.05,.05,2,-.18),yield 5478;for(const Te of[-1,1]){yield 5479;const Oe=Te*.68;yield 5480;const it=Ct=>Math.min(0,ze(oe.x+oe.tx*Oe+oe.fx*Ct,oe.z+oe.tz*Oe+oe.fz*Ct)-Y[1]-.03);yield 5481;const ct=it(-.19),Ye=it(.17);yield 5482,Z([Oe,(.44+ct)/2,-.19],.05,.44-ct,.05),yield 5483,Z([Oe,.69,-.24],.05,.52,.05,2,-.18),yield 5484,Z([Oe,(.64+Ye)/2,.17],.05,.64-Ye,.05),yield 5485,Z([Te*.72,.655,0],.065,.03,.48),yield 5486,Z([Oe,.39,-.01],.03,.06,.36),yield 5487,Z([Oe,.12,-.01],.03,.045,.34)}yield 5489,Z([0,.39,.175],1.36,.06,.025),yield 5489,Z([0,.39,-.19],1.36,.06,.025),yield 5490,Z([0,.12,-.01],1.36,.04,.03),yield 5491,pa(oe.x,oe.z,1,.9),yield 5493;const ie=30,xe=new Float32Array(ie*4),Be=new Float32Array(ie*4);yield 5494;for(let Te=0;Te<ie;Te++){(++o&255)===0&&(yield 5495);let Oe,it,ct;if((++o&1023)===0&&(yield 5496),Te<26){(++o&1023)===0&&(yield 5496);const Ye=[-.155,-.05,.055,.16][Math.floor(N()*4)];(++o&1023)===0&&(yield 5496),Oe=(N()-.5)*1.3,(++o&1023)===0&&(yield 5496),it=Ye+(N()-.5)*.06,(++o&1023)===0&&(yield 5496),ct=.459+.04*it+.004+N()*.002}else{yield 5497;const Ye=Te%2?1:-1;yield 5497,Oe=Ye*.72+(N()-.5)*.03,yield 5497,it=(N()-.5)*.4,yield 5497,ct=.67+.003+N()*.002}(++o&511)===0&&(yield 5498),xe.set([Oe,ct,it,N()*q],Te*4),(++o&511)===0&&(yield 5498),Be.set([.55+N()*.45,N()*.2,N(),0],Te*4)}yield 5500;const we=new b0;yield 5500,we.name="isl-bench-petal-frame",yield 5500,we.position.set(Y[0],Y[1],Y[2]),yield 5500,we.rotation.y=xa,yield 5501;const We=H0(v,$e,xe,Be);yield 5501,We.name="isl-bench-petals",yield 5502,we.add(We),yield 5502,wt.add(we)}if((++o&15)===0&&(yield 5504),R||oe){(++o&15)===0&&(yield 5504);const Y=new Bt(U0.geo(),Ut);(++o&15)===0&&(yield 5504),Y.name="isl-static",(++o&15)===0&&(yield 5504),Y.castShadow=!0,(++o&15)===0&&(yield 5504),Y.receiveShadow=!0,(++o&15)===0&&(yield 5504),wt.add(Y)}yield 5506;const Qa=36,mo=[];yield 5507;let l0=null;if(yield 5508,R){yield 5509;const Y=vl(.075,.062,3,1),le=new xt;yield 5510;for(const ie of["position","uv","normal"])Y.attributes[ie]&&le.setAttribute(ie,Y.attributes[ie]);yield 5511,le.setIndex(Y.index),yield 5511,Y.dispose(),yield 5512;const de=Wt(new gt({color:"#efdcdc",roughness:.62,metalness:0,side:Yt}),"isle-petal");yield 5513,l0=new ut(le,de,Qa),yield 5513,l0.name="isl-swing-petals",yield 5513,l0.count=0,yield 5513,l0.frustumCulled=!1,yield 5514;const Z=new j;yield 5515;for(let ie=0;ie<Qa;ie++)yield 5515,Z.setRGB(1,.93+N()*.07,.94+N()*.06),yield 5515,l0.setColorAt(ie,Z),yield 5515,mo.push({p:new H,v:new H,ax:new H(N()-.5,N()-.5,N()-.5).normalize(),ph:N()*q,s:1.1+N()*.5,life:0,land:-1});yield 5516,wt.add(l0)}yield 5518;let Y0=0,So=0;yield 5519;const ll=new Ze,us=new H,ms=new Le;yield 5520;const sl=(Y,le)=>{if(l0){for(So+=Y*le;So>=1&&Y0<Qa;){So-=1;const de=mo[Y0++],Z=(N()-.5)*2.4,ie=(N()-.5)*1.8;de.p.set(R.P.x+Z*Math.cos(K0)+ie*R.c.fx,R.P.y+.15+N()*1.1,R.P.z-Z*Math.sin(K0)+ie*R.c.fz),de.v.set(Ve.x*.45,-(.42+N()*.3),Ve.y*.45),de.life=0,de.land=-1}So>1&&(So=1);for(let de=Y0-1;de>=0;de--){const Z=mo[de];if(Z.life+=Y,Z.land<0){const ie=Z.life*2.1+Z.ph;Z.p.x+=(Z.v.x+Math.sin(ie)*.35)*Y,Z.p.y+=(Z.v.y+Math.cos(ie*1.3)*.12)*Y,Z.p.z+=(Z.v.z+Math.cos(ie*.8)*.3)*Y;const xe=ze(Z.p.x,Z.p.z)+.008;Z.p.y<xe&&(Z.p.y=xe,Z.land=0)}else Z.land+=Y;if(Z.life>16||Z.land>2.5||!Number.isFinite(Z.p.x+Z.p.y+Z.p.z)){const ie=mo[--Y0];mo[Y0]=Z,mo[de]=ie;continue}}for(let de=0;de<Y0;de++){const Z=mo[de],ie=Z.land<0?Z.life*(2.2+Z.s):0,xe=Z.s*Math.min(1,Z.life*3)*(Z.land<0?1:1-ge(1.5,2.5,Z.land));ll.setFromAxisAngle(Z.ax,Z.land<0?ie:Z.ph),l0.setMatrixAt(de,ms.compose(Z.p,ll,us.set(xe,xe,xe)))}l0.count=Y0,l0.instanceMatrix.needsUpdate=!0}};yield 5549;const Ae={th:0,om:0,ride:!1,fwd:0,said:!1,clock:0};yield 5550;const hs=()=>{d0&&d0.rotation.set(-Ae.th,Ae.ride?0:.035*Math.sin(Ae.clock*.53)*ge(0,6,Ae.clock),0)};yield 5551;const nl=(Y,le)=>{if(!R)return;const de=9.81/R.L,Z=Math.sqrt(de),ie=de*(1-Math.cos(.98));for(let xe=Math.max(1,Math.ceil(Y/.01)),Be=Y/xe,we=0;we<xe;we++){const We=.5*Ae.om*Ae.om+de*(1-Math.cos(Ae.th));let Te=0,Oe=Ae.ride?.07:.22;Ae.ride&&le>0&&We<ie&&(Te=Math.abs(Ae.om)>.08?1.25*le*Math.sign(Ae.om)*Math.cos(Ae.th):.9*le),Ae.ride&&le<0&&(Oe+=1.1*-le),We>ie&&(Oe+=2.5),Ae.ride||(Te=.011*(.6+Mt(Ae.clock*.21,3.7))*Math.sin(Z*Ae.clock)),Ae.om+=(-de*Math.sin(Ae.th)-Oe*Ae.om+Te)*Be,Ae.th+=Ae.om*Be,Ae.clock+=Be}(!Number.isFinite(Ae.th)||!Number.isFinite(Ae.om)||Math.abs(Ae.th)>1.3)&&(Ae.th=I(T(Ae.th),-1.2,1.2),Ae.om=Number.isFinite(Ae.om)?Ae.om*.5:0),hs()};yield 5566;const ys=()=>R?Math.acos(I(Math.cos(Ae.th)-.5*Ae.om*Ae.om*R.L/9.81,-1,1)):0;yield 5567;const Go=new H;if(yield 5568,R){yield 5569;const Y=ze(R.P.x,R.P.z),le=ma(0,0,R.c.fx,R.c.fz);yield 5570,J.push({id:"almond-isle-swing",label:"荡秋千",position:[+R.P.x.toFixed(2),+(Y+.9).toFixed(2),+R.P.z.toFixed(2)],radius:1.9,use(de){return Ae.ride=!0,Ae.said=!1,Ae.om*=.3,nt.mode="swing",{hint:"荡秋千 · W 用力荡 · S 慢下来 · F 下来",update(Z,ie){const xe=I(T(Z),0,.1),Be=I(T(ie&&ie.forward),-1,1);nl(xe,Be);const we=ys();sl(xe,2.6*ge(.3,.85,we)),!Ae.said&&we>.62&&(Ae.said=!0,ha(de,"秋千荡到最高处，整面湖和对岸的古杏一下子扑到眼前，花瓣跟着落了下来。")),T0.updateWorldMatrix(!0,!0),Go.set(R.cx,-R.L+.8,-.06),d0.localToWorld(Go);const We=[Go.x,Go.y,Go.z];return We.every(Number.isFinite)?{eye:We,yaw:le}:{eye:[R.P.x,Y+1.3,R.P.z],yaw:le}},exit(){Ae.ride=!1,Ae.om*=.35,nt.mode="";const Z=Math.cos(K0),ie=-Math.sin(K0),xe=R.len/2+.6;for(const[Be,we]of[[xe,.3],[-xe,.3],[xe,-.4],[-xe,-.4],[0,1.4],[0,-1.4]]){const We=R.P.x+Z*Be+R.c.fx*we,Te=R.P.z+ie*Be+R.c.fz*we;if(g0(We,Te))return{feet:[+We.toFixed(3),+Te.toFixed(3)]}}return{}}}}})}if(yield 5601,oe){yield 5602;const Y=oe.g+.45,le=ma(0,0,oe.fx,oe.fz);yield 5603,J.push({id:"almond-isle-bench",label:"坐下",position:[+oe.x.toFixed(2),+(oe.g+.9).toFixed(2),+oe.z.toFixed(2)],radius:1.9,use(de){let Z=0,ie=!1;return nt.mode="isle-bench",{hint:"坐在湖心岛的旧长椅上 · 看湖、看对岸的古杏 · F 起身",update(xe){return Z+=I(T(xe),0,.1),!ie&&Z>4&&(ie=!0,ha(de,"岛上很静，只听得见水拍着岸。对岸的古杏白成一片，水边泊着你划来的小船。")),{eye:[oe.x+oe.fx*.02,Y+.78+.005*Math.sin(Z*1.3),oe.z+oe.fz*.02],yaw:le}},exit(){nt.mode="";for(const[xe,Be]of[[.95,0],[1.25,.4],[1.25,-.4],[.3,1.15],[.3,-1.15],[-.9,0]]){const we=oe.x+oe.fx*xe+oe.tx*Be,We=oe.z+oe.fz*xe+oe.tz*Be;if(g0(we,We))return{feet:[+we.toFixed(3),+We.toFixed(3)]}}return{}}}}})}return yield 5627,E.tick=(Y,le)=>{if(!R)return;let de=!1;if(le&&le.matrixWorld){const Z=le.matrixWorld.elements,ie=Math.hypot(Z[12]-R.P.x,Z[14]-R.P.z);de=Number.isFinite(ie)&&ie>160}!Ae.ride&&!de&&nl(Y,0),Ae.ride||sl(Y,0)},yield 5634,E.reset=()=>{Ae.th=0,Ae.om=0,Ae.ride=!1,Ae.fwd=0,Ae.said=!1,Ae.clock=0,So=0,Y0=0,l0&&(l0.count=0),d0&&d0.rotation.set(0,0,0)},yield 5639,E.stats.swingAt=R?[+R.P.x.toFixed(2),+R.P.y.toFixed(2),+R.P.z.toFixed(2),+R.L.toFixed(2)]:null,yield 5640,E.stats.benchAt=oe?[+oe.x.toFixed(2),+oe.g.toFixed(2),+oe.z.toFixed(2),+xa.toFixed(2)]:null,yield 5641,E})();yield 5645;let $a=null;yield 5646;{yield 5647;const N=d.isleCenter,E=Ka(dt.x,dt.z,8);yield 5648;let V=-1e9;yield 5649;for(const _ of[2.6,3.1,3.6,2.2])for(let ue=0;ue<24;ue++){(++o&127)===0&&(yield 5650);const Ce=ue/24*q,Se=dt.x+Math.cos(Ce)*_,ye=dt.z+Math.sin(Ce)*_;if((++o&127)===0&&(yield 5651),!(s0(Se,ye)>.12)||!g0(Se,ye,E)||ya.keep(Se,ye))continue;(++o&63)===0&&(yield 5652);const qe=Math.cos(Ce-Math.atan2(Qe.z-dt.z,Qe.x-dt.x))-_*.05;(++o&127)===0&&(yield 5653),qe>V&&((++o&127)===0&&(yield 5653),V=qe,(++o&127)===0&&(yield 5653),$a=[Se,ye])}if(yield 5655,$a){yield 5656;const[_,ue]=$a,Ce=Math.max(0,s0(_,ue)),Se=ma(_,ue,N.x,N.z);yield 5657,J.push({id:"almond-isle-lie",label:"躺在杏花下",position:[+_.toFixed(2),+(Ce+.6).toFixed(2),+ue.toFixed(2)],radius:2.2,use(ye){let qe=0,He=!1;return nt.mode="lie",{hint:"躺在湖心岛的杏花下 · 移动鼠标仰望花冠 · F 起身",update(Ie){return qe+=I(T(Ie),0,.1),!He&&qe>5&&(He=!0,ha(ye,"花冠在头顶轻轻摇，湖水拍着小岛。对岸的古杏白得像一场雪。")),{eye:[_,Ce+.34+.004*Math.sin(qe*.9),ue],yaw:Se,pitch:.75}},exit(){return nt.mode="",{feet:[+_.toFixed(3),+ue.toFixed(3)]}}}}})}}yield 5677;{yield 5678;let N=null;yield 5679;for(const E of[-.06,-.1,-.03,-.14,-.18,.06,.1]){yield 5680;for(const V of[.035,.05,.025]){yield 5681;const[_,ue]=At(et+E,V);if((++o&15)===0&&(yield 5682),Xt(_,ue)>3.5&&g0(_,ue)){(++o&15)===0&&(yield 5682),N=[_,ue],(++o&15)===0&&(yield 5682);break}}if(yield 5684,N)break}if(yield 5686,N){yield 5687;const[E,V]=N,_=Ht(E,V),ue=Math.max(1e-6,Math.hypot(D.x-E,D.z-V)),Ce=(D.x-E)/ue,Se=(D.z-V)/ue;yield 5688;const ye=new ut(A0.geometry,A0.material,7),qe=new Le,He=new Ze,Ie=new Co,Pe=new H,ze=new H;yield 5689;for(let Ke=0;Ke<7;Ke++){yield 5690;const St=E-Ce*.8+(z()-.5)*.7,vt=V-Se*.8+(z()-.5)*.7,te=.07+z()*.06;yield 5691,Ie.set((z()-.5)*.3,z()*q,(z()-.5)*.3),yield 5692,ye.setMatrixAt(Ke,qe.compose(ze.set(St,Ht(St,vt)+.01,vt),He.setFromEuler(Ie),Pe.set(te*1.3,te*.35,te)))}yield 5694,ye.computeBoundingSphere(),yield 5694,ye.receiveShadow=!0,yield 5694,ye.name="r7-skip-stones",yield 5695,se.add(ye),yield 5696,J.push({id:"almond-skip-stone",label:"打个水漂",position:[+E.toFixed(2),+(_+.5).toFixed(2),+V.toFixed(2)],radius:2.2,use(Ke){const St=3+Math.floor(z()*4),vt=(z()-.5)*.3;let te=.25,R=2.6;for(let rt=0;rt<St;rt++){const oe=R,Gt=.75-rt*.09,Ut=Ce+vt*Se*.5,wt=Se-vt*Ce*.5;rs(te,()=>v0(E+Ut*oe,V+wt*oe,Math.max(.25,Gt))),te+=.34-rt*.03,R+=3.4-rt*.42}return"石片贴着湖面跳了"+"三四五六"[St-3]+"下，涟漪一圈套着一圈，把倒影里的杏花摇碎了。"}})}}return yield 5713,J.push({id:"almond-old-tree",label:"摸摸古杏",position:[Qe.x,+(Math.max(0,Ge(Qe.x,Qe.z))+1.3).toFixed(2),Qe.z],radius:2.9,use(){return"树皮粗糙而温热，裂纹里嵌着去年的青苔。它斜卧在湖岬上，把一生的花都开给了这面湖。"}}),yield 5715,ua.forEach(([N,E,V],_)=>J.push({id:"almond-beehive-"+_,label:"听一听蜂箱",position:[+N.toFixed(2),+(V+.9).toFixed(2),+E.toFixed(2)],radius:2.4,use(){return _===0?"蜂箱里嗡嗡作响。杏花一开，蜜蜂比人先知道春天来了。":"箱口进进出出的蜜蜂腿上沾满了花粉，整片杏园都是它们的。"}})),yield 5717,J.push({id:"almond-gate",label:"推一推柴门",position:[+Qt.toFixed(2),+(ra+1.1).toFixed(2),+w0.toFixed(2)],radius:2.6,use(){return j0=0,"柴门从外面闩上了，门缝里是通往阿尔的土路。今天就在杏园里走走吧。"}}),yield 5719,he.isle=ya.stats,yield 5720,he.interactables=J.length,yield 5721,he.blockers=Q.length,yield 5723,{blk:Q,items:J,hazards:Ua,bPts:Xa,stats:he,standable:g0,snapshot(){nt.ripples=X.uRipples.value.map(N=>N.clone()),nt.slot=Ro,nt.gust2=s[2].clone()},reset(){nt.events.length=0,nt.mode="",fe.rowing=!1,Lo(),Qo.visible=!0,ya.reset(),j0=-1,O0.rotation.set(0,q0,0),nt.ripples&&(X.uRipples.value.forEach((N,E)=>N.copy(nt.ripples[E])),Ro=nt.slot,nt.ripples=null),nt.gust2&&(s[2].copy(nt.gust2),nt.gust2=null)},tick(N,E){try{ya.tick(N,E)}catch{}for(let V=nt.events.length-1;V>=0;V--)Je>=nt.events[V].at&&nt.events.splice(V,1)[0].fn();if(j0>=0&&(j0+=N,O0.rotation.y=q0+Math.sin(j0*17)*.035*Math.exp(-j0*3.2),j0>1.6&&(j0=-1,O0.rotation.y=q0)),!fe.rowing&&!ol()&&E&&E.matrixWorld){const V=E.matrixWorld.elements,_=Math.hypot(V[12]-fe.x,V[14]-fe.z);Number.isFinite(_)&&_>55&&Lo()}}}})();yield 5754,F0.bounds={type:"polygon",points:I0.bPts},yield 5755,F0.edge={style:"mist",width:5},yield 5756,F0.blockers=F0.blockers.concat(I0.blk),yield 5757,F0.hazards=I0.hazards,yield 5758,F0.interactables=I0.items,yield 5759,Oi.r7=I0.stats,yield 5761;const ts=()=>{const z=ge(.55,.85,Ea),T=Je-Po,I=T>=0&&T<13.5;ta.material.uniforms.uGlowAmt.value=I?.4+1.1*ge(0,1.5,T)*(1-ge(9,12,T)):.4;for(let se=0;se<ea;se++){const Q=Wo[se];let J=0;if(Q.prev.copy(Q.pos),se<Jo){const he=no*.22+Q.seed*20,et=se%3===2?d.isleCenter:co;Q.pos.set(et.x+Math.sin(he*1.3)*6+Math.sin(he*.7)*3,et.y+.5+Math.sin(he*1.7)*1.5+Math.sin(he*.5)*2,et.z+Math.cos(he*1.1)*5+Math.cos(he*.6)*2),J=z}else if(I){const he=.4+Q.s*3.2+Q.seed*.5,et=he-1.8,ht=8.6+Q.s*.8;if(Q0(Q.s,It).addScaledVector(oa,Q.lat).addScaledVector(pe,Q.up),It.x+=Math.sin(Je*2.1+Q.seed*10)*.22,It.y+=Math.sin(Je*2.7+Q.seed*7)*.18,T<et)J=0;else if(T<he){const st=ge(0,1,(T-et)/1.8);C0.copy(Q.start).lerp(It,.35),C0.y+=2.5,Q.pos.copy(Q.start).multiplyScalar((1-st)*(1-st)).addScaledVector(C0,2*st*(1-st)).addScaledVector(It,st*st),J=ge(0,.35,st)}else if(T<ht)Q.pos.copy(It),J=1;else{const st=T-ht;Q.pos.copy(It).addScaledVector(Q.out,st*1.8),Q.pos.y+=st*st*.3,J=1-ge(1.5,3.6,st)}}Q.ready||(Q.prev.copy(Q.pos),Q.ready=!0),ro.subVectors(Q.pos,Q.prev),ro.lengthSq()<1e-8&&ro.set(Math.sin(Q.seed*9),0,Math.cos(Q.seed*9)),ro.normalize(),zo.crossVectors(ro,pe),zo.lengthSq()<1e-6&&zo.set(1,0,0),zo.normalize(),Xi.crossVectors(zo,ro).normalize(),Ki.makeBasis(zo,Xi,ro).scale(ke.setScalar(Math.max(0,J)*1.15)).setPosition(Q.pos),ta.setMatrixAt(se,Ki)}ta.instanceMatrix.needsUpdate=!0,To.material.uniforms.uReveal.value=I?Rt((T-.4)/3.8):0,To.material.uniforms.uFade.value=I?ge(.3,1.2,T)*(1-ge(8.8,11.5,T)):0};yield 5807;const qa=[{id:"almond-awaken",label:"唤醒古杏",position:[co.x+2,co.y+2,co.z-1],focus:()=>{const z=Rt((Je-_a)/4.5);return[co.x+Zi.x*3*z,co.y+1+1.5*z,co.z+Zi.z*3*z]},run(){return _a=Je,X.uBurstT.value=Je,Yi(1,Math.atan2(.35,1),2.2),v0(-7,25,1),Do(1.6,()=>v0(-2,21,.8)),Do(3.2,()=>v0(2,28,.6)),"春风一过，古杏千枝同时醒来，花瓣如雪，倾向镜湖。"}},{id:"almond-petal-letter",label:"花笺随风",position:[6,1.6,24],focus:()=>{const z=Je-Ui;if(z<0||z>13)return[6,1.6,24];const T=Rt(Rt((z-1.6)/5.2)*1.35-.12);return Ml(T,It),z>7.5&&(It.y=Z0(It.y,.5,ge(7.5,11,z))),[It.x,It.y,It.z]},run(){Ui=Je,X.uRibbonT.value=Je,v0(6,24,1.2);for(const[z,T]of[[8.4,.3],[9.2,.62],[10.1,.95]])Do(z,()=>{Ml(T,C0),v0(C0.x,C0.z,.8)});return"湖面的落花被风拾起，写成一封寄往湖心岛的信。"}},{id:"almond-butterfly-bridge",label:"蝶影成桥",position:Q0(.5,new H).toArray(),focus:()=>{const z=Je-Po;return z<0||z>13?Q0(.5,It).toArray():Q0(z<4.6?.1+.8*Rt((z-.4)/3.8):.5,It).toArray()},run(){Po=Je;const z=d.heroSites.length?d.heroSites:F;for(let T=Jo;T<ea;T++)Wo[T].start.copy(z[Math.floor(a()*z.length)].p),Wo[T].pos.copy(Wo[T].start),Wo[T].ready=!1;return v0(jo.x+1,jo.z-2,.7),Do(2.2,()=>{Q0(.5,C0),v0(C0.x,C0.z,.9)}),Do(4,()=>v0(Uo.x,Uo.z+3,.8)),"千只白蝶自花间飞起，在湖上架起一座通往小岛的光之桥。"}}];yield 5856;const na=[];yield 5857,t&&t.yieldFrame&&nr(na,x),yield 5858;const $i={group:l,view:{position:[12,3.1,47.5],target:[-2.5,5.4,0],fov:52,exposure:1.05,environment:.16,bloom:[.26,.5,.92],background:"#dce6e1",orbitScale:44},details:["斜卧湖岬的古杏（繁花与花蕾）与湖岸杏林","镜湖倒影、落英花筏、逆光花雨与一对白天鹅的尾迹","晨雾远山、林间斜照的丁达尔光柱与水面碎金","金色枯苇、近岸柏树、干砌石墙与环湖踏痕小径","远岸一排春杏，晨雾前成组错落、枝干与花团分明","白蝶光桥与湖面花笺"],actions:qa,explore:F0,expansionStats:Oi,get entranceValue(){return Ea},setEntrance(z){const T=Rt(Number.isFinite(z)?z:1);Ea=T,X.uEntrance.value=T,X.uBloom.value=ge(.04,.8,T),X.uDensity.value=.4+.6*ge(0,.45,T),X.uMist.value=1+.5*(1-ge(.2,.95,T)),Ia=Z0(1.36,Eo.sun,ge(0,.8,T)),Ue.intensity=Ia+.6*X.uWaveAmp.value,Fi.intensity=Z0(.3,Eo.hemi,ge(0,.7,T)),n.material.uniforms.uSunGain.value=Z0(.55,1,ge(0,.7,T)),Ul.material.opacity=.16*Z0(.6,1,T),T<.02?(s[0].set(0,0,-100,0),Va=!1):T>.1&&!Va&&(Va=!0,s[0].set(Math.atan2(.9,.42),0,Je,1.5))},setMotion(z){ji=!!z},get exploring(){return Vt},prepareExplore(){fi(na)},setExploring(z){fi(na);const T=Vt;Vt=!!z,Vt&&!T&&I0.snapshot(),Vt||I0.reset(),x.visible=Vt,X.uExplore.value=Vt?1:0,X.uMistX.value=Vt?1:0,X.uMistNear.value.set(Vt?10:3,Vt?48:20),io.mesh.castShadow=Vt,la.meshes.forEach(I=>{I.castShadow=Vt}),No=null,Vt?Ue.position.copy(Ue.target.position).addScaledVector(o0,450):Ue.position.copy(Xl),Ue.updateMatrixWorld(),dl(Ue)},interact(z){return qa[Math.abs(Math.floor(Number(z)||0))%qa.length].run()},update(z,T,I){const se=Math.min(.1,Math.max(0,Number.isFinite(T)?T:0));if(Vt&&I)try{Kl(I)}catch{}{const J=Ue.shadow&&Ue.shadow.map?Ue.shadow.map.texture:null;Ot.uAlmLSun.value=J,Ot.uAlmLSunOn.value=J?1:0,Ot.uAlmLSunM.value=Ue.shadow.matrix}ji&&(no+=se),Je+=se,X.uTime.value=no,X.uFx.value=Je;for(let J=sa.length-1;J>=0;J--)Je>=sa[J].at&&sa.splice(J,1)[0].fn();if(Vt)try{I0.tick(se,I)}catch{}const Q=Je-_a;Q>=0&&Q<6?(X.uWaveR.value=-.15+Q*.36,X.uWaveAmp.value=ge(0,.4,Q)*(1-ge(3,4.5,Q))):X.uWaveAmp.value=0,Ue.intensity=Ia+.6*X.uWaveAmp.value,ts(),P.visible=Je-X.uBurstT.value>=0&&Je-X.uBurstT.value<17,L.visible=Je-X.uRibbonT.value>=0&&Je-X.uRibbonT.value<13.5,To.visible=Je-Po>=0&&Je-Po<13.5,Nn(zt,se,Je),js(zt,no,se),Pi()},dispose(){fi(na),l.traverse(z=>{z.geometry&&!z.isSprite&&z.geometry.dispose(),(Array.isArray(z.material)?z.material:z.material?[z.material]:[]).forEach(I=>{I.map&&I.map!==e&&I.map.dispose(),I.dispose()})}),p.dispose(),m.dispose(),lo.dispose(),Ot.uAlmLAO.value===lo&&(Ot.uAlmLAO.value=null,Ot.uAlmLOn.value=0),f.userData.rt.dispose(),f.userData.waterTex&&f.userData.waterTex.dispose();for(const z of[w,v])z.dispose()}};return yield 5943,Pi(),yield 5944,$i.setEntrance(1),yield 5945,$i}export{fr as createScene};
