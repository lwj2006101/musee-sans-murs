import{G as Aa,a8 as wo}from"./three-WDu9lCLB.js";import{s as Sa}from"./index-4nYvZeOU.js";const za=Math.PI*2,Na=(e,t,o)=>e<t?t:e>o?o:e,Kt=e=>e<0?0:e>1?1:e,w0=(e,t,o)=>{const c=Kt((o-e)/(t-e));return c*c*(3-2*c)},La=w0,lt=(e,t,o)=>e+(t-e)*o,Ca=lt,ka=e=>{const t=Kt(e);return t*t*t*(t*(t*6-15)+10)},$e=(e,t=0)=>Number.isFinite(e)?e:t,Fo=e=>{const t=(+e).toFixed(4);return t.includes(".")?t:t+".0"},Oo=(e,t)=>Math.atan2(-(t[0]-e[0]),-(t[2]-e[2])),Bo=(e,t)=>Math.atan2(t[1]-e[1],Math.hypot(t[0]-e[0],t[2]-e[2])),je=32768,Fa=je-1,go=new Int32Array(je).fill(-2147483648),Mo=new Int32Array(je),Ao=new Float64Array(je),So=e=>{const t=e|0;return t>e?t-1:t};function we(e,t){const o=(e*73856093^t*19349663)&Fa;if(go[o]===e&&Mo[o]===t)return Ao[o];const c=Math.sin(e*127.1+t*311.7)*43758.5453123,x=c-Math.floor(c);return go[o]=e,Mo[o]=t,Ao[o]=x,x}function ce(e,t){const o=So(e),c=So(t),x=e-o,i=t-c,b=x*x*(3-2*x),l=i*i*(3-2*i),G=we(o,c),S=we(o+1,c),p=we(o,c+1),R=we(o+1,c+1);return lt(lt(G,S,b),lt(p,R,b),l)}function Gt(e,t,o=4){let c=0,x=.5,i=1;for(let b=0;b<o;b++)c+=x*ce(e*i,t*i),i*=2.03,x*=.5;return c}const Po=e=>{const t=parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255]},Io=e=>e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4),fe=e=>Po(e).map(t=>Io(t/255)),ct=(e,t,o)=>[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o,e[2]+(t[2]-e[2])*o],_o=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Ce=[-1.2,1.65,10.5],ke=[-.2,4.2,-18],Wo=48,Do=9,To="#b9c4cc",Oa=(()=>{const e=ke.map((o,c)=>o-Ce[c]),t=Math.hypot(...e);return e.map(o=>o/t)})(),Ba=Oo(Ce,ke),Pa=Bo(Ce,ke),Ia={exposure:.95,environment:.12,bloom:[.18,.55,.88]},ge=(()=>{const e=[.38,.72,.58],t=1/Math.sqrt(e[0]*e[0]+e[1]*e[1]+e[2]*e[2]);return e.map(o=>o*t)})(),Qe=[ge[0]/ge[1],ge[2]/ge[1]],Eo="#ffe0b4",Vo="#aebee6",Uo="#56663a",_a=3,Wa=1,Da=fe(Eo),Ta=fe(Vo),Ea=fe(Uo),Va=_o(fe("#cdd1c2"),.92),Ua={den:.0095,start:18,max:.84},Ra={zen:[.25,.37,.62],mid:[.44,.54,.7],cloud:[.84,.83,.76],glow:[1,.86,.62]},qa=900,Je=(()=>{const e=Math.hypot(-.86,.34);return[-.86/e,.34/e]})();function Ga(e){const t=.25*Math.sin(e*.05),o=-.86*Math.cos(t)-.34*Math.sin(t),c=.34*Math.cos(t)-.86*Math.sin(t),x=Math.hypot(o,c)||1;return[o/x,c/x]}const io=12,Ro=e=>e<0||e>io?0:w0(0,1.2,e)*(1-w0(6.5,10.5,e)),Ha=13,Yt=-7,lo=.95,le=-2.5,ie=-16.5,xt={x0:-4.5,x1:11.5,z0:-27.6,z1:-18.6,base:3.6,floor:3.9,top:11.3,ridge:14.7},Me={x0:-15.5,x1:-7.8,z0:-19.8,z1:-16},Za=25.2,Ya=[8.4,11.2],Le={x:-5.4,z:13.8},ja={x:-2.2,z:7.6},to={x:2.5,z:12.5},Ka={x:-11.4,z:4},Xa={x:-1.95,z:-1.7},qo=[-10.1,-7.5,-4.9,-2.3,2.3,4.9,7.5,10.1],$a=-21.3,H0=[[0,-2.6],[.35,-.6],[.9,1.2],[2,3.4],[3.6,5.8],[5.6,8.6],[7.6,11.6],[9,15],[9.7,19],[9.8,23.4],[9.8,27.5]];function Go(e,t,o,c,x,i){const b=x-o,l=i-c,G=b*b+l*l||1e-9,S=Kt(((e-o)*b+(t-c)*l)/G);return Math.hypot(e-o-b*S,t-c-l*S)}function Ho(e,t){let o=1e9;for(let c=0;c<H0.length-1;c++)o=Math.min(o,Go(e,t,H0[c][0],H0[c][1],H0[c+1][0],H0[c+1][1]));return o}function Zo(e){for(let t=0;t<H0.length-1;t++){const[o,c]=H0[t],[x,i]=H0[t+1];if(e>=c&&e<=i)return lt(o,x,(e-c)/(i-c||1))}return e<H0[0][1]?H0[0][0]:H0[H0.length-1][0]}const Yo=(()=>{const e=[0];for(let t=1;t<H0.length;t++)e.push(e[t-1]+Math.hypot(H0[t][0]-H0[t-1][0],H0[t][1]-H0[t-1][1]));return e})();function Qa(e){const t=Yo;e=Math.max(0,Math.min(t[t.length-1],e));for(let c=1;c<t.length;c++)if(e<=t[c]){const x=(e-t[c-1])/(t[c]-t[c-1]||1),[i,b]=H0[c-1],[l,G]=H0[c];return{x:lt(i,l,x),z:lt(b,G,x),dx:(l-i)/(t[c]-t[c-1]||1),dz:(G-b)/(t[c]-t[c-1]||1)}}const o=H0.length-1;return{x:H0[o][0],z:H0[o][1],dx:0,dz:1}}function Ke(e,t){const o=Math.abs(e),c=lt(.35,5,w0(12.6,17,o)),x=lt(1.5,c,w0(1,1.6,o)),i=.8*w0(-2.6,-6.8,t),b=1.25+1.25*w0(-7.4,-11,t)+1.4*w0(-12,-16.4,t),l=w0(Yt+x*.5,Yt-x*.5,t);return lt(i,b,l)}function Xe(e,t){e=$e(e),t=$e(t);const o=Math.abs(e);let c=Ke(e,t);if(t<-21){const b=-21-t;c+=.26*b*w0(0,6,b)+2.2*(Gt(e*.03+4.1,t*.03,3)-.5)*w0(4,20,b)}if(o>21){const b=o-21;c+=.05*Math.pow(b,1.4)+1.6*(Gt(e*.04,t*.04+9.3,3)-.5)*w0(2,18,b)}t>24.4&&(c-=.75*w0(24.4,25.8,t),t>30&&(c-=(t-30)*.125*(1-.35*w0(60,110,t))+3.5*w0(108,134,t)),c+=2.4*(Gt(e*.025+7,t*.025-3,3)-.5)*w0(30,60,t));const x=(1-w0(.3,1.2,Math.abs(t-Yt)))*(1-w0(16,18,o)),i=w0(1.2,2.4,o)*(1-x)*w0(-16.6,-15.6,t)*(1-w0(23.6,24.6,t));return c+=.2*(Gt(e*.18+1.7,t*.18-2.9,3)-.5)*i,Number.isFinite(c)?c:0}const eo=(e,t)=>Xe(e,t);function Ja(e,t,o,c,x,i,b){const l=[];for(let I=o;I<=c+1e-6;I+=x)l.push(+I.toFixed(4));const G=[];let S=x,p=o;for(;p>e+1e-6;)S=Math.min(b,S*i),p=Math.max(e,p-S),G.push(p);const R=[];for(S=x,p=l[l.length-1];p<t-1e-6;)S=Math.min(b,S*i),p=Math.min(t,p+S),R.push(p);return[...G.reverse(),...l,...R]}const ts={x:[-110,110,-24,24,.4,1.07,4.5],z:[-80,142,-23,27,.4,1.07,4.5]},es=(e,t)=>Xe(e,t)-(Math.abs(e)<lo+.2&&t<le+.1&&t>ie-.2?.12:0),fo=Ke(5,-7.4)+.36;function os(){const e=l=>Ke(0,l),t=e(le),o=e(ie),c=Math.max(4,Math.round((o-t)/.16)),x=(o-t)/c,i=l=>{let G=ie-.5,S=le+.5;for(let p=0;p<40;p++){const R=(G+S)/2;e(R)>l?G=R:S=R}return(G+S)/2},b=[];for(let l=1;l<=c;l++)b.push({y:t+l*x,zf:i(t+(l-.5)*x)});for(let l=0;l<c;l++)b[l].zb=l<c-1?b[l+1].zf:ie-.6;return{steps:b,rise:x}}const as=[-1,1].map(e=>({x:e*1.2,z:le+.15,h:1.05})),ss=[-1,1].map(e=>({x0:e<0?-16.5:lo+.32,x1:e<0?-1.27:16.5,z:Yt,thick:.45})),ut={lower:{xs:[-2.6,3.2,6.4,9.6],y0:4.55,w:1.05,h:1.9},upper:{xs:[-2.6,0,3.2,6.4,9.6],y0:7.6,w:1,h:1.75}},ns={x0:-.68,x1:.68,h:2.45,pivot:[-.68,xt.floor,xt.z1+.05],openAngle:1.55},rs=[[9.4,-21.5],[-1.6,-25]],jo=(()=>{const e=[];for(const t of ut.lower.xs)for(const o of[-1,1])e.push({hx:t+o*ut.lower.w/2,side:o,w:ut.lower.w,y:ut.lower.y0+ut.lower.h/2,h:ut.lower.h+.08});for(const t of ut.upper.xs)for(const o of[-1,1])e.push({hx:t+o*ut.upper.w/2,side:o,w:ut.upper.w,y:ut.upper.y0+ut.upper.h/2,h:ut.upper.h+.08});return e})(),Ht=Math.atan2(-(0-Le.x),-(-10-Le.z)),cs=[-Math.sin(Ht),-Math.cos(Ht)],is=(()=>{const e=-Math.sin(Ht),t=-Math.cos(Ht),o=Math.cos(Ht),c=-Math.sin(Ht),x=[[-.9,-.3],[.9,-.3],[.9,.3],[-.9,.3]].map(([i,b])=>[Le.x+o*i-e*b,Le.z+c*i-t*b]);return{min:[Math.min(...x.map(i=>i[0])),Math.min(...x.map(i=>i[1]))],max:[Math.max(...x.map(i=>i[0])),Math.max(...x.map(i=>i[1]))]}})(),ls=[.6,2.9],fs=[to.x+.62,to.z+.55],us=2.4,vs=.34,ms={x:-1.66,z:-1.95,yaw:.25,lean:.24},hs={n:3,dx:.24,dy:.95,rise:.45,rate:.35,opacity:.05},Ko=[{id:"old",bark:"old",flare:.5,trunk:[[-5.7,-.3,5.7],[-5.3,1.2,5],[-4.6,3,3.6],[-4,4.8,1.6],[-3.6,6.5,-.4],[-3.3,8,-2.2]],r0:.62,r1:.26,branches:[{pts:[[-4.1,4.6,1.9],[-5.8,6.2,1.2],[-7.6,7.6,.2],[-9,8.4,-.8]],r0:.2,r1:.07},{pts:[[-3.9,5.6,.6],[-2.2,7,-1],[-.4,8.4,-2.8],[1.2,9.2,-4.2]],r0:.2,r1:.06},{pts:[[-3.5,7,-.9],[-3.8,8.6,-3.4],[-4.6,9.8,-5.6]],r0:.15,r1:.05},{pts:[[-4.4,3.8,2.6],[-3.4,5.2,3.2],[-2.2,6.6,2.4],[-1.4,7.4,1.6]],r0:.16,r1:.05},{pts:[[-3.4,7.6,-1.8],[-1.6,8.9,-1],[.2,9.8,-.2]],r0:.12,r1:.045}],crowns:[{c:[-3.5,8.9,-2.6],r:[5.4,2.6,4.4],n:5200,size:.62,dap:1},{c:[.9,9.4,-4],r:[3.6,2.2,3.2],n:2600,size:.58,dap:.95},{c:[-8.2,8.3,-.6],r:[3.8,2.4,3.6],n:2600,size:.6,dap:1},{c:[-1.9,7.6,1.5],r:[3,1.6,2.6],n:1500,size:.52},{c:[-5,10.3,-5.4],r:[3,1.8,2.8],n:1300,size:.6}]},{id:"second",bark:"old",flare:.3,trunk:[[-7.2,-.2,-1.4],[-7,2.5,-1.6],[-7.4,5,-1.4],[-7.9,7.4,-.9]],r0:.24,r1:.1,crowns:[]},{id:"slender1",bark:"sun",flare:.25,trunk:[[.2,-.2,3.6],[1.4,2.5,2.9],[3,5.5,1.8],[4.7,8.5,.4],[6.4,11.4,-1.2],[7.2,12.8,-2]],r0:.15,r1:.055,branches:[{pts:[[4.2,7.6,.8],[5.4,9.4,1.4],[6.6,10.6,1.2]],r0:.05,r1:.02}],crowns:[{c:[6.8,11.8,-1.4],r:[3,1.5,2.4],n:1100,size:.42,gaps:.42,dap:.5},{c:[4.6,12.4,-2.2],r:[2,1.2,1.8],n:500,size:.4,gaps:.4}]},{id:"slender2",bark:"sun",flare:.25,trunk:[[.8,-.2,3.1],[2.2,2.6,2.4],[4,5.6,1.2],[5.8,8.6,0],[7.6,11.2,-.8],[8.6,12.4,-1.2]],r0:.13,r1:.05,crowns:[{c:[8.8,11.6,-.6],r:[2.2,1.3,2],n:600,size:.42,gaps:.4}]},{id:"slender3",bark:"sun",flare:.2,trunk:[[1.4,-.2,4.1],[2,2.8,3.2],[2.9,6,1.6],[3.9,9.2,-.2],[4.8,12,-1.9]],r0:.11,r1:.045,crowns:[]},{id:"over",bark:"old",flare:.45,trunk:[[-4.4,-.3,16.2],[-3.9,2.5,15.8],[-2.8,5.5,15],[-1,8,14]],r0:.55,r1:.24,branches:[{pts:[[-2.6,5.8,14.9],[.5,7.6,13.6],[3.6,8.8,12.2]],r0:.18,r1:.06},{pts:[[-2,7,14.6],[-4.5,8.6,12],[-6,9.2,10]],r0:.15,r1:.05}],crowns:[{c:[1.2,10,13],r:[6.8,2.8,5.8],n:6200,size:.7,dap:1},{c:[-4.8,9.6,10.6],r:[3.2,2,3],n:1500,size:.62}]},{id:"left",bark:"old",flare:.4,trunk:[[-16.5,-.2,6],[-16.4,3,6.2],[-16.1,6,6]],r0:.42,r1:.2,crowns:[{c:[-16,9,6],r:[4.5,3.2,4.5],n:2400,size:.66,dap:1}]},{id:"frontleft",bark:"old",flare:.4,trunk:[[-12,-.2,17],[-11.8,3.4,17.1],[-11.5,6.6,17]],r0:.45,r1:.22,crowns:[{c:[-11.5,9.6,17],r:[5,3,5],n:2400,size:.7,dap:1}]},{id:"frontright",bark:"old",flare:.4,trunk:[[15,-.2,18.5],[14.8,3.2,18.3],[14.5,6.2,18]],r0:.4,r1:.2,crowns:[{c:[14.5,9.2,18],r:[4.5,3,4.5],n:2e3,size:.68,dap:.75}]},{id:"right",bark:"old",flare:.4,trunk:[[14.6,-.2,-3.6],[14.4,3,-3.4],[14.1,5.8,-3.1]],r0:.38,r1:.18,crowns:[{c:[14,8.8,-3],r:[4.2,3.2,4.2],n:2200,size:.64,dap:1}]},{id:"upleft",bark:"old",flare:.4,trunk:[[-11.6,1.6,-10.4],[-11.4,4.4,-10.2],[-11.1,7.2,-10]],r0:.36,r1:.18,crowns:[{c:[-11,10,-10],r:[4.5,3,4.5],n:2200,size:.64,dap:1}]},{id:"backleft",bark:"old",flare:.4,trunk:[[-10.6,4.2,-24.2],[-10.4,7.4,-24.3],[-10.1,10,-24.4]],r0:.48,r1:.22,crowns:[{c:[-10,13,-24.5],r:[5.5,3.6,5],n:2600,size:.72,dap:1}]},{id:"backright",bark:"old",flare:.4,trunk:[[15.6,4.2,-24],[15.4,7,-24],[15.1,9.4,-24]],r0:.42,r1:.2,crowns:[{c:[15,12.2,-24],r:[4.5,3.4,4.5],n:2e3,size:.68,dap:1}]}],Xo=[[-5.5,5.4,.75],[-7.1,-1.5,.32],[.25,3.55,.2],[.85,3.05,.19],[1.45,4.05,.17],[-4.3,16.1,.7],[-16.5,6,.5],[-12,17,.55],[15,18.5,.5],[14.6,-3.6,.45],[-11.6,-10.4,.45]],ds=(e,t,o)=>Xo.some(([c,x,i])=>Math.hypot(e-c,t-x)<i+o),$o=12,ps=(()=>{const e=[];for(const t of Ko)for(const o of t.crowns)o.dap&&e.length<$o&&e.push({g:[o.c[0]-Qe[0]*o.c[1],o.c[2]-Qe[1]*o.c[1]],r:Math.max(o.r[0],o.r[2])*1.12,top:o.c[1]+o.r[1]*.7,k:o.dap,tree:t.id});return e})(),xs=[[-2.6,3.8,.9],[.6,.8,.6],[-4.2,-4.3,1.1],[3,-5.6,.8],[-1.6,6.8,.7],[2.2,6.2,1],[-.9,-9.4,.7],[5.6,-4,.6],[-6.5,1,1.2],[1.2,-11.8,.6],[-3.4,-1,.8],[4.4,1.6,.7]],ys={n:900,nearBox:[-6,6,-14,10],farBox:[-16,16,-20,22]},bs=14,ws=[[-3.5,-4.5],[3.8,-4.8],[6.5,-1.5],[9,2],[-7,-4.2],[5.5,-9],[-5,-13.5],[3,-14],[11,-1],[-9.5,-8.8],[7.5,4.5],[-2.5,-9.5],[8.5,-13],[-12,-3]];function gs(e,t){if(e>=10)return null;const o=ea[e%8],c=e%2?1:-1;return{t0:t+o.delay+.25+(e>>3)*.6,from:[o.x,o.y+.75,o.z],via:[c*.5,3.4,-11],to:[c*(.5+e%4*.45),6+e%3*.5,xt.z1+.6],dur:6.5+e%3*.6}}const Ms=e=>[-2+1.2*Ro(e),7.4,-1],As=e=>[lt(-5,5,Kt(e/2.2)),fo+.4,Yt],Qo=22;function Ss(e){const t=e>=0&&e<Qo;return{on:t,light:t?[1.06*w0(0,6.5,e),w0(0,.6,e)*(1-w0(15,19,e))]:[0,0],shutters:t?w0(5,7,e)*(1-w0(16,20,e)):0,windows:t?.5*w0(5.2,7.2,e)*(1-w0(15,19,e)):0,door:t?w0(6,7.5,e)*(1-w0(15.5,18,e)):0}}const zs=e=>{const t=Kt(e/6.5);return[0,lt(.6,5.6,t),lt(-3,-18.4,t)]},Ns=.32,Ls=1.02,Cs=7,ks={x:-46,z:66},Fs=[[230,-16,20,"#647d5c"],[300,-18,30,"#76889a"],[390,-20,40,"#8f9ab2"],[500,-22,54,"#a8aec0"]],Os=Xe(0,116)+.35,Bs={w:1200,d:150,z:187},Ps=[[-28.6607,-25.4061,3.2898,4.1815,3.6631],[24.6726,-26.013,5.4858,4.2055,3.3758],[-25.9248,-20.5888,3.1794,4.1932,3.9046],[25.8801,-20.7474,4.1862,4.3381,2.6442],[-30.3356,-17.4546,4.1254,3.6486,3.8594],[28.9112,-17.0467,4.2876,3.5862,2.6087],[-26.7222,-11.5668,4.6178,3.1931,2.8042],[25.558,-12.9479,3.5533,4.2906,2.7559],[-24.863,-7.0016,4.3669,3.2401,3.1433],[25.859,-7.1913,5.1203,3.4234,2.691],[-29.7456,-2.0649,3.1905,3.9143,2.8071],[25.5819,-2.4643,4.9263,3.1915,3.5825],[-31.6789,2.5085,4.8471,4.2267,3.3976],[24.6203,1.8271,3.9787,3.873,3.7209],[-24.8814,6.9051,5.3766,4.1283,3.6322],[25.9301,6.5372,5.053,3.968,2.9429],[-25.1709,11.6618,4.9828,3.0393,3.0675],[26.6296,11.2941,3.1906,3.8293,3.849],[-27.3816,16.2077,4.0463,3.8003,3.0821],[30.8882,14.8263,5.089,3.2228,2.7115],[-29.1315,20.0474,3.861,4.056,3.2662],[28.2303,19.8861,3.4146,3.4586,3.5599],[-30.7331,-35.0743,3.9546,3.4402,3.4373],[-25.2058,-32.7982,4.3628,3.2062,3.466],[-20.2972,-31.6198,3.2756,3.5316,3.429],[-15.0869,-38.897,5.0077,3.6566,2.9965],[-8.5671,-35.7392,3.5208,3.0955,3.9073],[-4.43,-38.9888,5.2507,3.9841,3.8026],[1.7927,-31.7909,3.4354,3.9763,3.0142],[7.0478,-38.4122,3.0492,3.4592,3.2454],[12.3106,-37.04,3.5981,3.4753,3.1915],[16.8684,-34.177,3.9836,3.2412,2.7773],[22.9591,-34.4396,4.3881,4.7369,2.8311],[26.5212,-34.5784,3.7874,3.836,3.573],[-19.7799,34.8759,4.9337,3.9603,3.8204],[-24.4323,28.0596,4.8297,4.4849,3.3365],[-32.0815,34.8925,5.4134,4.2775,3.5904],[-37.9097,33.6957,4.9796,3.2151,3.9533],[20.9514,34.3725,3.21,3.257,3.46],[24.0602,30.5711,5.471,3.8479,4.0924],[30.9851,28.3328,4.9154,3.1235,4.1902],[37.1524,34.0901,3.8442,3.8191,2.7371]],Is=[[22.5804,90.4959,0,2.6485,3.4742],[56.9463,40.8778,0,2.6363,2.9993],[46.2727,89.0483,1,1.3,5.8892],[81.912,50.6462,0,3.768,2.5269],[58.7539,80.5441,1,1.3,5.2883],[49.0269,88.6734,0,3.8657,2.7939],[36.0466,38.4295,0,3.9653,2.528],[-72.1652,100.811,0,3.7196,2.7234],[57.2498,58.8379,0,2.8178,2.9352],[65.3444,46.6567,0,3.8196,2.6907],[-35.0055,36.8056,0,2.7914,3.1722],[-34.6083,67.5351,1,1.3,5.0258],[-37.8437,35.0292,0,2.6984,2.9674],[-86.2805,56.9548,1,1.3,6.9514],[78.4582,73.3782,0,2.4873,3.1693],[-36.3135,53.1408,0,3.7165,2.7733],[20.8054,35.063,1,1.3,5.1336],[37.0945,71.9174,1,1.3,6.7153],[-23.6221,77.1758,1,1.3,5.3846],[-49.343,89.7372,0,3.5053,2.7683],[79.7038,85.8248,0,3.0125,2.4411],[-48.8751,85.4581,0,2.9033,2.9952],[-69.5583,68.1453,1,1.3,5.0849],[82.6854,80.0344,1,1.3,5.5356],[-50.2613,39.9843,0,3.7057,3.2963],[81.3351,58.2369,0,3.3543,3.5597],[33.4418,88.6878,1,1.3,5.0148],[48.2169,43.6193,0,3.2626,2.5333],[81.3755,49.8318,1,1.3,5.8106],[-43.8343,71.7572,0,3.4483,3.1908],[60.624,97.1634,0,2.711,2.3695],[-80.0001,89.061,0,3.4987,2.694],[-78.8153,74.7978,0,2.9839,2.9363],[-56.2578,70.3377,0,3.7957,2.6648]],_s=[[-84.2579,112.6371],[-69.7389,111.9915],[-60.2082,112.246],[-46.0179,110.9136],[-36.0608,110.5786],[-23.3096,110.6851],[-13.0603,110.5616],[-2.6517,110.7109],[11.4305,110.0537],[24.6384,113.3522],[35.5109,112.554],[48.1653,111.7255],[61.0988,110.7933],[70.2306,110.2485]],Ws=[[-54.0446,55.5066,6.1047,4.5706,4.5165,.0268,"#d9c8a0","#9a6a50"],[-76.0434,62.9192,5.0538,5.6816,5.0086,-.223,"#e8d2bc","#7b86a0"],[-43.544,57.1804,6.6556,4.3828,4.2376,-.2237,"#d9c8a0","#6f7a92"],[-77.9266,62.1657,8.7481,4.8581,4.9558,.2471,"#d9c8a0","#6f7a92"],[-46.9812,88.7657,6.487,4.5443,4.5591,.0934,"#cdbf9e","#6f7a92"],[-36.0375,55.3706,6.5097,6.2307,3.6651,.2061,"#e8d2bc","#6f7a92"],[-73.218,75.8543,6.3492,6.3469,4.2243,.0502,"#e2cfb0","#9a6a50"],[-26.8173,51.0592,7.0985,4.4366,4.6611,.0329,"#cdbf9e","#9a6a50"],[-52.8057,75.7801,7.3244,6.8202,4.5472,.1529,"#e8d2bc","#6f7a92"],[-26.4587,93.249,6.2317,6.4442,3.805,-.0688,"#e6dab8","#7b86a0"],[-64.1101,85.1191,8.0771,4.9182,3.9437,.1229,"#e6dab8","#7b86a0"],[-29.0317,68.9496,7.8335,4.7401,3.8254,.2106,"#d9c8a0","#7b86a0"],[-73.4364,71.1896,6.1037,4.7075,4.9632,.1784,"#e2cfb0","#6f7a92"],[-56.608,75.6628,5.2849,4.5175,3.8502,.068,"#e8d2bc","#7b86a0"],[-53.1542,59.5519,6.9825,6.5541,3.8197,-.1847,"#d9c8a0","#9a6a50"],[-61.3864,60.8827,6.6742,5.8627,3.9371,-.1313,"#e6dab8","#8f6a58"],[-45.8227,53.5087,5.6241,4.3118,4.9226,.0886,"#d9c8a0","#7b86a0"],[-43.8176,77.5954,8.0467,6.9433,4.6054,-.0722,"#e2cfb0","#9a6a50"],[-66.3154,65.6047,7.5209,6.5089,5.4089,-.1064,"#e2cfb0","#6f7a92"],[-62.7293,91.7794,6.6545,4.1953,3.8672,-.209,"#e6dab8","#7b86a0"],[-57.9453,93.1271,5.9975,6.536,4.6734,.2472,"#e6dab8","#7b86a0"],[-29.4511,69.9052,6.2069,4.5109,4.2583,.0168,"#e6dab8","#8f6a58"],[-64.59,93.6049,7.4604,6.8336,3.9008,.0692,"#d9c8a0","#6f7a92"],[-41.9396,66.4356,6.1204,4.4259,4.8698,-.0435,"#e8d2bc","#8f6a58"],[-78.8163,72.3094,8.6482,4.0796,5.5965,-.0367,"#e2cfb0","#8f6a58"],[-70.9033,87.3255,6.7682,5.3068,5.8791,.0368,"#cdbf9e","#6f7a92"]],Jo=[1.669,2.2246,1.931,1.827,2.16,1.9929,1.6684,2.1148,2.1184,1.6832,1.5938,2.1009,1.6782,2.1158,1.8449,1.7432,2.035,1.8387],ta=[4.6133,1.7467,2.6316,3.8803,5.6,5.5189,4.6562,1.1867,4.1543,3.4308];jo.forEach((e,t)=>{e.base=Jo[t]});const ea=[...qo.map(e=>({x:e,y:fo+.09,z:Yt,delay:[0,.35,.7,1.05][[2.3,4.9,7.5,10.1].indexOf(Math.abs(e))]||0,s:1})),{x:-1.6,y:xt.floor,z:xt.z1+.85,delay:1.7,s:1.1},{x:1.6,y:xt.floor,z:xt.z1+.85,delay:1.7,s:1.1}].map((e,t)=>Object.assign(e,{ry:ta[t]})),Ds=[[0,0],[.17,0],[.19,.03],[.2,.06],[.28,.16],[.33,.28],[.335,.36],[.31,.46],[.26,.53],[.24,.56],[.28,.6],[.29,.63],[.26,.64],[.24,.6],[0,.58]],Ts={agapanthus:[1,6]},oo=1.62,Ae=[-.6,9.2],oa=[0,2.6,-8],aa=2.6,sa=16,na={style:"mist",width:6},uo=[[-18.5,24],[18.5,24],[20.5,18],[20.5,-14],[19,-21],[-19,-21],[-20.5,-14],[-20.5,18]],ao={type:"polygon",points:uo};function Es(e,t,o=uo){let c=!1;for(let x=0,i=o.length-1;x<o.length;i=x++){const[b,l]=o[x],[G,S]=o[i];l>t!=S>t&&e<(G-b)*(t-l)/(S-l)+b&&(c=!c)}return c}const Vs={leafLit:["#d9d77c","#c8cf63","#b5c24f","#e6dc98","#a8bd4a","#cdd486"],leafMid:["#7f9c3b","#6a8a34","#8fa53e","#5f7f3a","#789546"],leafShade:["#3e5f3a","#2f4e36","#355b4e","#44606a","#2a4231","#4a5a72"],leafAccent:["#6f86a8","#5d77a0","#9a7444","#c7884a"],grassLit:["#a7b64c","#bcc65e","#93aa46","#cfcf7a"],grassShade:["#3f6a3e","#2f5a44","#4c6f5c","#3b5f50","#557566","#4f6a86"],red:["#c8402c","#d75a34","#b8352e","#e0663e"],pink:["#e08f96","#e7a4a0","#d47a86","#f0b9ae"],orange:["#e57f2e","#ec9a3c","#d96a2a"],white:["#efe9d8","#f4efe2","#e6e2d4"],yellow:["#e8cf5a","#f0dc78"],blue:["#6f7fc8","#7d8fd6","#5d6db8"],violet:["#8a6fb0","#9b7fbf"]},Us={old:["#6f6678","#8a8294","#5a5568","#b6aa9a","#55607e","#9b8158","#7a8a6a"],oldBase:"#6a6472",sun:["#d0612c","#e6893a","#b84a2a","#6d5a7a","#c9a25e","#e9a24a","#8a5a6a"],sunBase:"#a8583a"},Rs={plaster:"#e2d3aa",plasterVar:["#efe3bf","#d8c896","#cdbf9a","#c4bcb0","#b9b4c8"],facade:"#e4d6ae",window:"#4c5a72",frame:"#f2ead6",pink:"#c98f7f",pinkVar:["#d9a08e","#b7766e","#e0b0a0","#a87a80","#c9a08a"],tile:"#9a5a42",slate:"#7b86a0",cream:"#ddcfa6",creamD:"#bfb294",cap:"#7d7268",brick:"#c98a6a",door:"#45675e",doorPanel:"#58796f",brass:"#c9a24a",shutter:"#6c8a88",shutterRail:"#5e7b79",tread:"#ece2c6",riser:"#d6cbb2",stairSide:"#cbbfa6",curb:"#d9cfb6",rail:"#7f93a8",railD:"#6d8096",wall:"#d3c8ae",wallF:"#c4b9a2",cope:"#e6dcc2",iron:"#3a4a40",potWhite:"#eef0f1",potCobalt:"#2b4aa2",churchStone:"#d8cfb4",churchSlate:"#6c7690"},qs={benchA:"#3f6b4a",benchB:"#365e41",iron:"#2f3a34",straw:"#d9bf7a",ribbon:"#4a5f9a",wood:"#8a6a46",white:"#f1ede2",cloth:"#ece6d8",wicker:"#b89a5e",zinc:"#8f9a98",blueCup:"#3a5cb8",hoop:"#b08a5a",linen:"#d8ccb0"},ra={lawnA:"#5c7f3c",lawnB:"#466f3f",lawnC:"#7d9745",lawnBlue:"#4b6f68",bed:"#46552f",soil:"#6b5a44",sand:"#ddd0aa",sandB:"#cbbd94",field:"#a99c5e",fieldG:"#7d8f48",fieldR:"#b4875a",wood:"#34482c",road:"#bba987",meadow:"#6f8a45"};function ca(e,t){const o=Math.abs(e);let c=w0(-2.4,-3,t)*w0(-6.95,-6.6,t)*w0(1.15,1.45,o)*(1-w0(16.5,17.5,o));const x=(w0(-7.35,-7.7,t)*w0(-11.05,-10.8,t)+w0(-11.95,-12.2,t)*w0(-16.2,-15.95,t))*w0(1.15,1.45,o)*(1-w0(12.2,12.8,o));c=Math.max(c,x);const i=Zo(t),b=w0(i+1,i+1.4,e)*(1-w0(15,16,e))*w0(-3.1,-2.7,t)*(1-w0(5.8,6.6,t)),l=(1-w0(-3.6,-2.9,e))*w0(-16.5,-15.8,e)*w0(-3.1,-2.7,t)*(1-w0(1.6,2.4,t));return Math.max(c,b,l)}function ia(e,t){const o=Math.abs(e),c=ce(e*1.7,t*1.7)-.5;let x=1-w0(.62,.95,Ho(e,t)+c*.25);return x=Math.max(x,(1-w0(.45,.68,Math.abs(t+11.5)+c*.1))*(1-w0(12.6,13.6,o))),x=Math.max(x,w0(-16.25,-16.75,t)*(1-w0(-21.4,-22.2,t))*(1-w0(19.6,20.6,o))),o<1.25&&t<le+.3&&t>ie&&(x=1),Kt(x)}const rt=Object.fromEntries(Object.entries(ra).map(([e,t])=>[e,fe(t)]));function Gs(e,t){const o=Math.abs(e),c=Gt(e*.09+3.1,t*.09-1.3,3),x=ce(e*.5,t*.5),i=Gt(e*.02,t*.02,2);let b=ct(rt.lawnA,rt.lawnB,w0(.35,.7,c));b=ct(b,rt.lawnC,w0(.6,.85,x)*.5),b=ct(b,rt.lawnBlue,w0(.58,.8,i)*.45),b=ct(b,rt.bed,ca(e,t)*.85);const l=ia(e,t);l>0&&(b=ct(b,ct(rt.sand,rt.sandB,x),l));const G=Math.max(w0(20.8,23,o),w0(-21.5,-23.5,t))*(1-w0(24.6,25.4,t));if(G>0&&(b=ct(b,ct(rt.wood,rt.bed,x*.5),G*.85)),t>25.4){const S=w0(25.4,26,t)*(1-w0(29,30,t)),p=ce(e*.045+t*.012,t*.11),R=ce(e*.02-3,t*.05+1);let I=ct(rt.meadow,rt.fieldG,w0(.3,.6,p));I=ct(I,rt.field,w0(.55,.75,p)*.8),I=ct(I,rt.fieldR,w0(.7,.85,R)*.5),b=ct(b,I,w0(29,31,t)),b=ct(b,rt.road,S)}return b}const Hs=(e,t,o=.3)=>e>xt.x0-o&&e<xt.x1+o&&t>xt.z0-o&&t<xt.z1+o||e>Me.x0-o&&e<Me.x1+o&&t>Me.z0-o&&t<Me.z1+o,Zs=Object.freeze(Object.defineProperty({__proto__:null,ARCH_PAL:Rs,BACKGROUND:To,BARK:Us,BENCH:Le,BENCH_BOX:is,BENCH_FWD:cs,BENCH_YAW:Ht,BF_HOMES:ws,BF_N:bs,BOUNDS:uo,CAN:Xa,CANOPY:ps,CAN_YAW:us,CHIMNEYS:rs,CHURCH:ks,DOOR:ns,EASEL:to,EASEL_FULL:Ls,EASEL_IDLE:Ns,EASEL_T:Cs,EDGE:na,EYE:oo,FAR_HILLS:Fs,FLY_CEILING:sa,FRONT_WALL_Z:Za,GATE:Ya,GATE_PILLARS:as,GC:ra,GND_AMB:Ea,GND_HEX:Uo,GUST_LEN:io,HAZE:Ua,HAZE_COL:Va,HEMI_I:Wa,HOOP0:ms,HOOP_R:vs,HORIZON_R:qa,HOUSE:xt,LIE:ja,MOTES:ys,NCAN:$o,OLD_VIEW_LOOK:Ia,PAL:Vs,PATH:H0,PATH_LEN:Yo,PETAL_LEN:Ha,PINK_WALL_X:$a,POPLAR_ROW:_s,POTS:ea,POT_FLOWERS:Ts,POT_PROFILE:Ds,POT_RY:ta,POT_X:qo,PROP_PAL:qs,RETAIN_WALLS:ss,RIVER:Bs,RIVER_Y:Os,SHAFTS:xs,SHED:Me,SHUTTERS:jo,SHUTTER_BASE:Jo,SKY:Ra,SKY_AMB:Ta,SKY_HEX:Vo,SPAWN:Ae,SPAWN_TARGET:oa,SPEED:aa,STAIRS_LEN:Qo,STAIR_HW:lo,STAIR_Z0:le,STAIR_Z1:ie,STEAM:hs,STOOL:fs,SUN_COL:Da,SUN_DIR:ge,SUN_HEX:Eo,SUN_I:_a,SUN_R:Qe,TAU:za,TEA:Ka,TEA_CHAIRS:ls,TERRAIN_AXES:ts,TREE_DEFS:Ko,TRUNK_BLOCK:Xo,VALLEY_TREES:Is,VIEW_DIR:Oa,VIEW_FOV:Wo,VIEW_ORBIT:Do,VIEW_PITCH:Pa,VIEW_POS:Ce,VIEW_TARGET:ke,VIEW_YAW:Ba,VILLAGE:Ws,WALK_BOUNDS:ao,WALL_TOP:fo,WALL_Z:Yt,WIND0:Je,WINDOWS:ut,WOOD_RING:Ps,axisCoords:Ja,bedMask:ca,breezeFocus:Ms,butterflyFlight:gs,clamp:Na,clamp01:Kt,ease:ka,faienceFocus:As,fbm:Gt,fin:$e,fx:Fo,gravelMask:ia,groundColor:Gs,groundH:Xe,gustEnv:Ro,hash2:we,heightAt:eo,hx:Po,inHouse:Hs,insidePoly:Es,lerp:lt,lin3:fe,mix:Ca,mix3:ct,mul3:_o,nearTrunk:ds,pathAt:Qa,pathDist:Ho,pathXAt:Zo,pitchTo:Bo,profile:Ke,s2l:Io,segDist:Go,smooth:w0,sstep:La,stairSteps:os,stairsFocus:zs,stairsTimeline:Ss,terrainMeshY:es,vnoise:ce,windDir:Ga,yawTo:Oo},Symbol.toStringTag,{value:"Module"}));function Ys(e){return{uniforms:{uTime:{value:0},uEntrance:{value:1},uWind:{value:new e.Vector4(Je[0],Je[1],1,0)},uGust:{value:new e.Vector4(-1e4,0,-1e3,io)},uStair:{value:new e.Vector4(0,0,-1e3,0)},uBloom:{value:new e.Vector4(-1e3,-1e3,0,0)},uExplore:{value:0}},events:{breeze:-1e9,bloom:-1e9,faience:-1e9,stairs:-1e9},state:{clock:0,dt:0,camera:null,exploring:!1,motion:!0},anchors:{hoop:null,door:null}}}const jt=`
uniform float uTime;
uniform float uEntrance;
uniform vec4 uWind;
uniform vec4 uGust;
uniform vec4 uStair;
uniform vec4 uBloom;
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
vec2 cmWindPush(vec3 p, float ph, float sway) {
  float g = uGust.y;
  float a = ph * 6.2831853;
  float w1 = sin(uTime * 1.6 + a + p.x * 0.23 + p.z * 0.19);
  float w2 = sin(uTime * 0.57 + a * 1.7 + p.x * 0.07 - p.z * 0.05);
  float w3 = sin(uTime * 4.3 + a * 3.0) * g;
  float amp = (0.035 + 0.28 * g) * sway;
  return uWind.xy * (0.5 * w1 + 0.7 * w2 + 1.5 * g + 0.45 * w3) * amp;
}
float cmBloom(float delay) {
  float bt = uBloom.x - delay;
  return smoothstep(0.0, 1.3, bt) * (1.0 - smoothstep(16.0, 21.0, bt));
}
float cmStairGlow(vec3 w) {
  float ax = abs(w.x);
  if (uStair.y <= 0.001 || ax >= 2.8 || w.z >= -1.5 || w.z <= -20.5) return 0.0;
  float s = (-w.z - 2.3) / 14.5;
  float k = smoothstep(uStair.x + 0.03, uStair.x - 0.06, s) * (1.0 - smoothstep(1.0, 2.8, ax));
  float e = (s - uStair.x) / 0.035;
  float edge = exp(-e * e) * (1.0 - smoothstep(0.9, 2.2, ax));
  return (k * 0.26 + edge * 0.5) * uStair.y;
}
float cmReveal(vec3 w) {
  if (uEntrance >= 0.999) return 1.0;
  float n = cmNoise(w.xz * 0.35 + w.y * 0.21) * 0.5 + cmNoise(w.xz * 1.7 - w.y * 0.9) * 0.32 + cmNoise(vec2(w.x * 7.0 + w.y * 3.0, w.z * 2.0 - w.y * 5.0)) * 0.18;
  float d = clamp(length(w.xz - vec2(0.0, ${Fo(-7)})) / 70.0, 0.0, 1.0);
  return step(n * 0.62 + d * 0.38, uEntrance * 1.06 - 0.03);
}
vec3 cmSafe(vec3 c) {
  c = clamp(c, vec3(0.0), vec3(8.0));
  if (!(c.r == c.r) || !(c.g == c.g) || !(c.b == c.b)) c = vec3(0.0);
  return c;
}
`,tt=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function st(e,t,{uniforms:o={},vertexShader:c,fragmentShader:x,light:i=!0,...b}){const l=i&&t.light?t.light:null;return new e.ShaderMaterial({uniforms:Object.assign({},t.shared.uniforms,l?l.uniforms:{},o),vertexShader:jt+c,fragmentShader:jt+(l?l.chunk:"")+x,...b})}function vo(e,t=[]){const o=new Set,c=new Set,x=new Set;e.traverse(i=>{i.geometry&&!o.has(i.geometry)&&(o.add(i.geometry),i.geometry.dispose());const b=i.material?Array.isArray(i.material)?i.material:[i.material]:[];for(const l of b)if(!c.has(l)){c.add(l);for(const G of Object.values(l.uniforms||{})){const S=G&&G.value;S&&S.isTexture&&!x.has(S)&&!(S.userData&&S.userData.keep)&&(x.add(S),S.dispose())}l.map&&l.map.isTexture&&!x.has(l.map)&&!(l.map.userData&&l.map.userData.keep)&&(x.add(l.map),l.map.dispose()),l.dispose()}});for(const i of t)i&&typeof i.dispose=="function"&&i.dispose()}const so=e=>Math.min(.1,Math.max(0,Number(e)||0)),js=.82,Ks=.1,Xs=[.1,.45,1.4],$s=1.5,zo=.65,No=.55,Qs=[.76,.9,1.12],Js=[.05,.085,.045],tn=1.75,Lo=.045,en=1,on=.03,an=.55,Ue=[1.1,.8],Rt=1024,ye=30,sn=20,Co=16,nn=.042,rn=.5,cn=[.26,.355,.62],la=[.8,.78,.72],ln=[.47,.49,.54],Re=[.9553,-1.2846,1.8585,-1.2385],Bt=(e,t)=>`vec3(${e(t[0])}, ${e(t[1])}, ${e(t[2])})`;function fn(e){const t=e.fx,o=e.NCAN;return`
uniform vec3 uLtSunDir;
uniform vec3 uLtSunCol;
uniform vec3 uLtSkyAmb;
uniform vec3 uLtGndAmb;
uniform vec3 uLtHazeCol;
uniform vec3 uLtHaze;
uniform vec2 uLtSunR;
uniform vec3 uLtAxR;
uniform vec3 uLtAxU;
uniform vec4 uLtCan[${o}];
uniform float uLtCanK[${o}];
uniform float uLtDap;
uniform vec4 uLtDrift;
uniform sampler2D uLtShadowMap;
uniform mat4 uLtShadowMat;
uniform vec4 uLtShadowP;
vec3 ltSunDir() { return uLtSunDir; }
vec3 ltSafeN(vec3 n) {
  float l = length(n);
  if (!(l > 1e-5) || !(l < 1e5)) return vec3(0.0, 1.0, 0.0);
  return n / l;
}
float ltLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float ltLeafDepth(vec3 w, out float hgt) {
  vec2 g = w.xz - uLtSunR * w.y;
  float wob = cmNoise(g * 0.31 + vec2(3.7, 1.9)) - 0.5;
  float dsum = 0.0;
  float top = 0.0;
  vec2 az = uLtSunDir.xz / max(length(uLtSunDir.xz), 0.0001);
  for (int i = 0; i < ${o}; i++) {
    vec4 c = uLtCan[i];
    if (c.z <= 0.0) continue;
    vec2 o = g - c.xy;
    float al = dot(o, az) * ${t(1/1.15)};
    float pe = o.x * az.y - o.y * az.x;
    float d = sqrt(al * al + pe * pe) / c.z * (1.0 + 0.34 * wob);
    float k = (1.0 - smoothstep(0.4, 1.15, d)) * (1.0 - smoothstep(c.w - 3.0, c.w, w.y)) * uLtCanK[i];
    dsum += k;
    top = max(top, k * (c.w - 1.5 - w.y));
  }
  hgt = clamp(top, 0.0, 14.0);
  return dsum * uLtDap;
}
float ltCover(vec3 w) {
  float h;
  float dl = ltLeafDepth(w, h);
  return clamp(1.0 - exp(-1.2 * dl), 0.0, 1.0);
}
float ltCells(vec2 p, float fl, float tt) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float best = 0.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 c = vec2(float(x), float(y));
      vec2 h = vec2(cmHash12(i + c), cmHash12(i + c + 19.19));
      vec2 o = c + 0.15 + 0.7 * h - f;
      float rad = (0.42 + 0.3 * cmHash12(i + c + 7.7)) * (1.0 + fl * sin(tt * (1.3 + 2.0 * h.x) + 6.2831853 * h.y));
      best = max(best, 1.0 - length(o) / max(rad, 0.05));
    }
  }
  return clamp(best, 0.0, 1.0);
}
float ltFleckField(vec2 q, float hgt, float dist) {
  float t = uTime;
  float gu = clamp(uGust.y, 0.0, 1.5);
  float hs = clamp(hgt / 7.0, 0.3, 1.5);
  vec2 sw = vec2(sin(t * 0.83 + q.y * 0.31), cos(t * 0.71 + q.x * 0.27)) * (0.05 + 0.3 * gu);
  sw += vec2(sin(t * 2.6 + q.x * 1.3), cos(t * 2.3 + q.y * 1.1)) * (0.012 + 0.11 * gu);
  sw *= hs;
  vec2 qa = q + uLtDrift.xy + sw;
  vec2 wv = vec2(cmNoise(qa * 1.3 + vec2(5.2, 1.3)), cmNoise(qa * 1.3 + vec2(2.1, 7.7))) - 0.5;
  vec2 p = qa + wv * 0.45;
  float fl = 0.08 + 0.3 * gu;
  float a1 = ltCells(p * 2.0, fl, t);
  float lod = smoothstep(20.0, 28.0, dist);
  float a2 = lod < 0.999 ? ltCells(p * 4.6 + vec2(11.0, 3.0), fl * 1.4, t * 1.3) : 0.0;
  vec2 qb = q + uLtDrift.zw + sw * 0.5;
  float b = 0.65 * cmNoise(qb * 0.45 + vec2(3.1, 1.7)) + 0.35 * cmNoise(qb * 1.1 + vec2(8.3, 2.9));
  float c = cmNoise(p * 6.3 + vec2(t * 0.4 * gu, 0.0));
  return mix(max(a1, a2 * 0.8) * 0.5, a1 * 0.5 + 0.052, lod) + b * 0.72 + c * 0.1;
}
float ltDappleOpen(vec3 w, out float cv, out float hgt) {
  float dl = ltLeafDepth(w, hgt);
  cv = clamp(1.0 - exp(-1.2 * dl), 0.0, 1.0);
  return ${t(Lo)} + ${t(1-Lo)} * exp(-${t(tn)} * dl);
}
float ltDappleFrom(vec3 w, float op, float hgt) {
  if (op > 0.998) return 1.0;
  float dist = length(w - cameraPosition);
  vec2 q = vec2(dot(w, uLtAxR), dot(w, uLtAxU)) * ${t(en)};
  float th = ${t(Re[0])} + op * (${t(Re[1])} + op * (${t(Re[2])} + op * ${t(Re[3])}));
  float wd = 0.022 + 0.009 * hgt + 0.0015 * dist;
  float lit = 0.0;
  if (dist < 60.0) lit = smoothstep(th - wd, th + wd, ltFleckField(q, hgt, dist));
  lit = mix(lit, op, smoothstep(32.0, 58.0, dist));
  lit = mix(lit, 1.0, smoothstep(0.9, 1.0, op));
  return mix(${t(on)}, 1.0, lit);
}
float ltDapple(vec3 wp) {
  float cv;
  float hgt;
  float op = ltDappleOpen(wp, cv, hgt);
  return ltDappleFrom(wp, op, hgt);
}
`}function un(e){const t=e.fx;return`
float ltSunVis(vec3 wp, vec3 N) {
  if (uLtShadowP.x < 0.5) return 1.0;
  vec3 sd = uLtSunDir;
  float ndl = dot(N, sd);
  float tx = uLtShadowP.y;
  vec3 p = wp + N * (tx * (0.8 + 1.6 * (1.0 - abs(ndl)))) + sd * (tx * 0.6);
  vec4 s = uLtShadowMat * vec4(p, 1.0);
  vec3 c = s.xyz / max(abs(s.w), 0.0001) * 0.5 + 0.5;
  if (c.x <= 0.0 || c.x >= 1.0 || c.y <= 0.0 || c.y >= 1.0 || c.z <= 0.0 || c.z >= 1.0) return 1.0;
  float edge = smoothstep(0.0, 0.06, min(min(c.x, 1.0 - c.x), min(c.y, 1.0 - c.y)));
  float a = 6.2831853 * cmHash12(gl_FragCoord.xy + vec2(17.0, 3.0));
  float ca = cos(a);
  float sa = sin(a);
  mat2 rot = mat2(ca, sa, -sa, ca);
  float rad = uLtShadowP.z * 1.7;
  float z = c.z - uLtShadowP.w;
  float acc = 0.0;
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    vec2 o = vec2(cos(fi * 2.3999632), sin(fi * 2.3999632)) * sqrt((fi + 0.5) * 0.125);
    float sz = textureLod(uLtShadowMap, c.xy + rot * o * rad, 0.0).r;
    acc += step(z, sz);
  }
  return mix(1.0, acc * 0.125, edge);
}
float ltShade(vec3 wp, vec3 n, out float cv) {
  float hgt;
  float op = ltDappleOpen(wp, cv, hgt);
  float d = ltDappleFrom(wp, op, hgt);
  float m = ltSunVis(wp, n);
  m = mix(m, 1.0, ${t(an)} * cv);
  float r = d * m;
  return r == r ? clamp(r, 0.0, 1.0) : 1.0;
}
float ltShadow(vec3 wp, vec3 N) {
  float cv;
  return ltShade(wp, ltSafeN(N), cv);
}
vec3 ltSkyBase(vec3 d) {
  float h = d.y;
  vec3 col = mix(uLtHazeCol, ${Bt(t,e.SKY.mid)}, smoothstep(0.0, 0.25, h));
  col = mix(col, ${Bt(t,cn)}, smoothstep(0.25, 0.85, h));
  float sd = max(dot(d, uLtSunDir), 0.0);
  col += ${Bt(t,e.SKY.glow)} * (pow(sd, 6.0) * 0.16 + pow(sd, 64.0) * 0.45);
  return col;
}
vec3 ltSky(vec3 dir) {
  vec3 d = ltSafeN(dir + vec3(0.0, 1e-5, 0.0));
  vec3 col = ltSkyBase(d);
  float band = smoothstep(0.0, 0.08, d.y) * (1.0 - smoothstep(0.3, 0.6, d.y));
  col = mix(col, ${Bt(t,la)}, band * 0.3);
  vec3 below = mix(uLtHazeCol, uLtGndAmb * 1.4 + uLtHazeCol * 0.3, smoothstep(0.0, 0.4, -d.y));
  col = mix(col, below, 1.0 - smoothstep(-0.12, 0.02, d.y));
  return cmSafe(col);
}
vec3 ltAmbientCv(vec3 n, float cv, float ao) {
  float up = clamp(n.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 sky = mix(uLtGndAmb, uLtSkyAmb, up);
  vec3 tint = mix(vec3(1.0), ${Bt(t,Qs)}, cv);
  float occ = mix(1.0, ${t(No)}, cv);
  return (sky * occ * tint + ${Bt(t,Js)} * cv) * ${t(zo)} * clamp(ao, 0.0, 1.0);
}
vec3 ltAmbient(vec3 N, vec3 wp, float ao) {
  return ltAmbientCv(ltSafeN(N), ltCover(wp), ao);
}
vec3 ltSurface(vec3 albedo, vec3 N, vec3 wp, float ao, float rough, float spec, float trans) {
  vec3 a = clamp(albedo, vec3(0.0), vec3(1.0));
  if (!(a.r == a.r) || !(a.g == a.g) || !(a.b == a.b)) a = vec3(0.3);
  vec3 n = ltSafeN(N);
  vec3 Ld = uLtSunDir;
  vec3 V = ltSafeN(cameraPosition - wp);
  float cv;
  float sh = ltShade(wp, n, cv);
  float it = cmStairGlow(wp);
  sh = mix(sh, 1.0, clamp(it * 0.9, 0.0, 0.6));
  float ndl = dot(n, Ld);
  float nl = max(ndl, 0.0);
  float tr = clamp(trans, 0.0, 1.0);
  float wrap = mix(nl, clamp((ndl + 0.45) / 1.45, 0.0, 1.0), tr * 0.6);
  vec3 sunE = uLtSunCol * sh;
  vec3 c = a * (ltAmbientCv(n, cv, ao) + sunE * wrap);
  float vs = max(dot(-V, Ld), 0.0);
  float back = tr * (0.25 * max(-ndl, 0.0) + 0.6 * vs * vs * vs * vs);
  c += a * a * 1.6 * vec3(1.0, 1.0, 0.75) * sunE * back;
  float sp = clamp(spec, 0.0, 1.0);
  if (sp > 0.0001) {
    float rgh = clamp(rough, 0.08, 1.0);
    float al = rgh * rgh;
    vec3 H = ltSafeN(Ld + V);
    float nh = max(dot(n, H), 0.0);
    float nv = max(dot(n, V), 0.001);
    float vh = max(dot(V, H), 0.0);
    float a2 = al * al;
    float dd = nh * nh * (a2 - 1.0) + 1.0;
    float dg = a2 / (3.14159265 * dd * dd + 1e-6);
    float kk = al * 0.5;
    float vis = 0.25 / ((nl * (1.0 - kk) + kk) * (nv * (1.0 - kk) + kk));
    float f5 = pow(1.0 - vh, 5.0);
    float fr = sp + (1.0 - sp) * f5;
    c += uLtSunCol * sh * min(dg * vis * fr * nl, 4.0);
    float fe = sp + (max(1.0 - rgh, sp) - sp) * pow(1.0 - nv, 5.0);
    vec3 R = reflect(-V, n);
    vec3 env = mix(uLtGndAmb, uLtSkyAmb * 1.2, clamp(R.y * 0.5 + 0.5, 0.0, 1.0)) * mix(1.0, ${t(No)}, cv);
    c += env * fe * (1.0 - rgh * 0.85) * clamp(ao, 0.0, 1.0) * ${t(zo)};
  }
  c += a * vec3(1.0, 0.70, 0.36) * it;
  return cmSafe(c);
}
vec3 ltAerial(vec3 col, vec3 wp) {
  vec3 d = wp - cameraPosition;
  float dist = length(d);
  if (!(dist > 0.0001) || !(dist < 1e6)) return col;
  float f = 1.0 - exp(-max(dist - uLtHaze.y, 0.0) * uLtHaze.x);
  f *= 1.0 - 0.3 * smoothstep(10.0, 60.0, wp.y);
  f = clamp(f, 0.0, uLtHaze.z);
  float mu = max(dot(d / dist, uLtSunDir), 0.0);
  vec3 hz = uLtHazeCol * (0.96 + 0.16 * mu * mu * mu * mu);
  float veil = 0.045 * smoothstep(3.0, 26.0, dist) * (1.0 - f);
  return mix(col, hz, clamp(f + veil, 0.0, 0.9));
}
vec3 ltFinish(vec3 col) {
  vec3 c = cmSafe(col);
  float l = ltLuma(c);
  if (l > ${t(Ue[0])}) {
    float e = l - ${t(Ue[0])};
    c *= (${t(Ue[0])} + e / (1.0 + e / ${t(Ue[1])})) / l;
  }
  float k = smoothstep(0.0, 0.18, ltLuma(c));
  c = mix(c * vec3(0.95, 0.99, 1.06), c, k);
  c = max(mix(vec3(ltLuma(c)), c, 1.04), vec3(0.0));
  return cmSafe(c);
}
`}const vn=`varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`;function mn(e){const t=e.fx;return`uniform vec2 uLtCloud;
varying vec3 vDir;
float skCloud(vec2 q) {
  vec2 w = vec2(cmNoise(q * 0.5 + vec2(1.3, 7.1)), cmNoise(q * 0.5 + vec2(6.2, 2.4))) - 0.5;
  return cmFbm(q + w * 1.2);
}
void main() {
  vec3 d = ltSafeN(vDir + vec3(0.0, 1e-5, 0.0));
  float h = d.y;
  vec3 col = ltSkyBase(d);
  float sd = dot(d, uLtSunDir);
  col += vec3(1.0, 0.9, 0.75) * smoothstep(0.99984, 0.99993, sd) * 3.0;
  if (h > -0.02) {
    vec2 q = d.xz / (max(h, 0.0) + 0.12) * 1.15 + uLtCloud;
    float band = smoothstep(0.0, 0.06, h) * (1.0 - smoothstep(0.32, 0.62, h));
    float n = skCloud(q);
    float dens = smoothstep(0.47, 0.72, n) * band;
    if (dens > 0.001) {
      vec2 sx = uLtSunDir.xz / max(length(uLtSunDir.xz), 0.0001);
      float n2 = skCloud(q + sx * 0.22);
      float lit = clamp(0.55 + (n - n2) * 3.2, 0.0, 1.0);
      vec3 cc = mix(${Bt(t,ln)}, ${Bt(t,la)}, lit);
      cc = mix(cc, uLtHazeCol, 1.0 - smoothstep(0.0, 0.18, h));
      cc += ${Bt(t,e.SKY.glow)} * pow(max(sd, 0.0), 8.0) * 0.22 * (1.0 - 0.5 * dens);
      col = mix(col, cc, dens * 0.9);
    }
  }
  vec3 below = mix(uLtHazeCol, uLtGndAmb * 1.4 + uLtHazeCol * 0.3, smoothstep(0.0, 0.4, -h));
  col = mix(col, below, 1.0 - smoothstep(-0.12, 0.02, h));
  gl_FragColor = vec4(ltFinish(col), 1.0);
`+tt+"}"}function hn(e,t,o){const c=e.getRenderTarget(),x=typeof e.getActiveCubeFace=="function"?e.getActiveCubeFace():0,i=typeof e.getActiveMipmapLevel=="function"?e.getActiveMipmapLevel():0,b=e.autoClear,l=e.xr,G=l?l.enabled:!1;try{l&&(l.enabled=!1),e.autoClear=!1,e.setRenderTarget(t),o()}finally{e.autoClear=b,l&&(l.enabled=G),e.setRenderTarget(c,x,i)}}function dn(e,t){try{const o=e.properties&&e.properties.get(t),c=o&&o.currentProgram;return!!(c&&c.diagnostics&&c.diagnostics.runnable===!1)}catch{return!1}}function pn(e,t,o,c){const x=new e.DepthTexture(Rt,Rt);x.type=e.UnsignedIntType,x.format=e.DepthFormat,x.minFilter=e.NearestFilter,x.magFilter=e.NearestFilter,x.generateMipmaps=!1,x.userData.keep=!0;const i=new e.WebGLRenderTarget(Rt,Rt,{depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1,minFilter:e.NearestFilter,magFilter:e.NearestFilter});i.depthTexture=x,i.texture.userData.keep=!0;const b=new e.DataTexture(new Uint8Array([255,255,255,255]),1,1);b.needsUpdate=!0,b.userData.keep=!0,c.uLtShadowMap.value=b;const l=60,G=190,S=120,p=new e.OrthographicCamera(-ye,ye,ye,-ye,l,G);p.up.set(0,1,0),p.position.copy(o).multiplyScalar(S),p.lookAt(0,0,0),p.updateMatrixWorld(!0);const R=new e.Vector3().setFromMatrixColumn(p.matrixWorld,0),I=new e.Vector3().setFromMatrixColumn(p.matrixWorld,1),T=2*ye/Rt;c.uLtShadowP.value.set(0,T,1/Rt,.05/(G-l));const f=new e.Scene;f.name="vetheuil-light-shadow-casters",f.matrixWorldAutoUpdate=!1;const h=new e.MeshBasicMaterial({colorWrite:!1,side:e.DoubleSide}),d=new Map,M=new e.Vector3,g=new e.Vector3,F=new e.Vector3,D=new e.Vector3,$=new e.Vector3(1e9,0,1e9);let e0=-1e9,_=0,E=!1,z=!1;function P(o0){const J=o0.isInstancedMesh?new e.InstancedMesh(o0.geometry,h,0):new e.Mesh(o0.geometry,h);return J.matrixAutoUpdate=!1,J.matrixWorldAutoUpdate=!1,J.frustumCulled=!1,J.name="lt-shadow-proxy",J}function s0(){const o0=new Set;t.root&&typeof t.root.traverse=="function"&&t.root.traverse(J=>{!J.userData||!J.userData.ltCaster||J.traverse(v=>{v.isMesh&&!v.isSkinnedMesh&&!v.isBatchedMesh&&v.geometry&&v.name!=="lt-shadow-proxy"&&o0.add(v)})});for(const[J,v]of d)o0.has(J)||(f.remove(v),d.delete(J));for(const J of o0)if(!d.has(J)){const v=P(J);d.set(J,v),f.add(v)}}function j(){let o0=0;for(const[J,v]of d){let n0=!0,K=J;for(;K&&K!==t.root;K=K.parent)if(!K.visible){n0=!1;break}if(K||(n0=!1),v.visible=n0,!n0)continue;if(v.geometry=J.geometry,v.matrixWorld=J.matrixWorld,J.isInstancedMesh&&(v.instanceMatrix=J.instanceMatrix,v.instanceColor=J.instanceColor||null,v.count=J.count|0,!(v.count>0))){v.visible=!1;continue}const l0=J.material;v.material=J.userData&&J.userData.ltDepthMaterial||(l0&&!Array.isArray(l0)&&l0.isShaderMaterial?l0:h),v.renderOrder=J.renderOrder||0,o0++}return o0}function i0(o0,J,v){if(E)return;const n0=t.shared.state&&t.shared.state.camera||J;if(n0&&n0.matrixWorld?(D.setFromMatrixPosition(n0.matrixWorld),F.set(-n0.matrixWorld.elements[8],0,-n0.matrixWorld.elements[10])):(D.fromArray(t.layout.VIEW_POS),F.set(0,0,-1)),F.lengthSq()>1e-6||F.set(0,0,-1),F.normalize(),M.set(D.x+F.x*Co,0,D.z+F.z*Co),!Number.isFinite(M.x)||!Number.isFinite(M.z))return;const K=t.layout.heightAt(M.x,M.z);M.y=Number.isFinite(K)?K:0;const l0=M.dot(R),W=M.dot(I);g.copy(M).addScaledVector(R,Math.round(l0/T)*T-l0).addScaledVector(I,Math.round(W/T)*T-W);const d0=g.distanceToSquared($)>T*T*.25,Z=v!==e0&&(v-e0>=1/sn||v<e0);if(z&&!d0&&!Z)return;if(_++%90===0&&s0(),j()===0){c.uLtShadowP.value.x=0,z=!1,e0=v;return}e0=v,$.copy(g),p.position.copy(g).addScaledVector(o,S),p.lookAt(g),p.updateMatrixWorld(!0),p.matrixWorldInverse.copy(p.matrixWorld).invert(),c.uLtShadowMat.value.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse);const u0=c.uLtShadowMap,_0=c.uLtShadowP.value;let U0=!1;u0.value=b,_0.x=0;try{hn(o0,i,()=>{const O0=o0.state;O0&&O0.buffers&&(O0.buffers.depth.setMask(!0),O0.buffers.color.setMask(!0)),o0.clear(!0,!0,!1),o0.render(f,p)}),U0=!0}catch(O0){E=!0,console.warn("[vetheuil light] sun shadow disabled:",O0&&O0.message?O0.message:O0)}finally{u0.value=U0?x:b}_0.x=U0?1:0,z=U0}return{render:i0,axR:R,axU:I,disable(){E=!0,c.uLtShadowP.value.x=0,c.uLtShadowMap.value=b},casterCount:()=>d.size,dispose(){E=!0;for(const o0 of d.values())f.remove(o0);d.clear(),h.dispose(),i.dispose(),x.dispose(),b.dispose()}}}function xn(e,t,o,c,x){const i=t.MOTES.n,b=t.MOTES.nearBox,l=t.MOTES.farBox,G=new Float32Array(i*3),S=new Float32Array(i*3);for(let T=0;T<i;T++){const f=o()<.65,h=f?b[0]+o()*(b[1]-b[0]):l[0]+o()*(l[1]-l[0]),d=f?b[2]+o()*(b[3]-b[2]):l[2]+o()*(l[3]-l[2]),M=t.groundH(h,d);G[T*3]=h,G[T*3+1]=(Number.isFinite(M)?M:0)+.3+o()*(f?4.5:7),G[T*3+2]=d,S[T*3]=o(),S[T*3+1]=.6+o()*1.2,S[T*3+2]=o()}const p=new e.BufferGeometry;p.setAttribute("position",new e.BufferAttribute(G,3)),p.setAttribute("aSeed",new e.BufferAttribute(S,3)),p.boundingSphere=new e.Sphere(new e.Vector3(0,3,0),60);const R=new e.ShaderMaterial({name:"vetheuil-motes",uniforms:c,vertexShader:jt+`attribute vec3 aSeed;
varying float vA;
varying vec3 vW;
void main() {
  float ph = aSeed.x * 6.2831853;
  vec3 p = position;
  float t = uTime * (0.25 + 0.5 * aSeed.z);
  float g = clamp(uGust.y, 0.0, 1.5);
  p += vec3(sin(t * 0.7 + ph) * 0.8, sin(t * 0.43 + ph * 1.7) * 0.45, cos(t * 0.61 + ph * 0.6) * 0.8);
  p.xz += uWind.xy * g * (2.5 + 1.5 * sin(uTime * 1.3 + ph));
  p.y += g * 0.6 * sin(uTime * 2.1 + ph);
  vec4 w = modelMatrix * vec4(p, 1.0);
  vec4 mv = viewMatrix * w;
  float dist = max(-mv.z, 0.1);
  gl_PointSize = clamp(aSeed.y * 70.0 / dist, 0.0, 14.0);
  vA = smoothstep(0.6, 1.0, uEntrance) * smoothstep(0.4, 2.0, dist) * (1.0 - smoothstep(30.0, 45.0, dist));
  vW = w.xyz;
  gl_Position = projectionMatrix * mv;
}`,fragmentShader:jt+x+`varying float vA;
varying vec3 vW;
void main() {
  vec2 pc = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(pc, pc);
  if (r2 > 1.0 || vA < 0.002) discard;
  float g = exp(-r2 * 4.0) * (1.0 - r2);
  float sv = ltDapple(vW);
  vec3 V = ltSafeN(vW - cameraPosition);
  float mu = max(dot(V, uLtSunDir), 0.0);
  float ph = 0.55 + 1.6 * mu * mu * mu;
  float tw = 0.7 + 0.3 * sin(uTime * 3.0 + vW.x * 7.0 + vW.z * 5.0);
  float a = g * vA * (0.1 + 0.9 * sv) * tw * ph * ${t.fx(rn)};
  gl_FragColor = vec4(ltFinish(vec3(1.0, 0.9, 0.7) * a), 1.0);
`+tt+"}",transparent:!0,depthWrite:!1,blending:e.AdditiveBlending}),I=new e.Points(p,R);return I.name="vetheuil-motes",I.frustumCulled=!1,I.renderOrder=5,I}function yn(e,t,o,c,x){const i=t.SHAFTS,b=i.length,l=new Float32Array(b*3),G=new Float32Array(b*3);i.forEach(([T,f,h],d)=>{const M=t.groundH(T,f),g=Number.isFinite(M)?M:0;l.set([T,g,f],d*3),G.set([h,Math.max(1,(10.5-g)/Math.max(.2,x.y)),o()],d*3)});const S=new e.PlaneGeometry(1,1),p=new e.InstancedBufferGeometry;p.index=S.index,p.setAttribute("position",S.attributes.position),p.setAttribute("aA",new e.InstancedBufferAttribute(l,3)),p.setAttribute("aP",new e.InstancedBufferAttribute(G,3)),p.instanceCount=b,p.boundingSphere=new e.Sphere(new e.Vector3(0,6,0),60);const R=new e.ShaderMaterial({name:"vetheuil-shafts",uniforms:c,vertexShader:jt+`attribute vec3 aA;
attribute vec3 aP;
uniform vec3 uLtSunDir;
varying vec2 vUv;
varying float vFade;
varying float vPh;
varying vec3 vW;
void main() {
  vec3 axis = normalize(uLtSunDir);
  vec3 toC = cameraPosition - aA;
  vec3 side = cross(axis, toC);
  float sl = length(side);
  side = sl > 0.0001 ? side / sl : vec3(1.0, 0.0, 0.0);
  float t = position.y + 0.5;
  vec3 w = aA + axis * (t * aP.y) + side * (position.x * aP.x * (0.7 + 0.6 * t));
  vec4 wp = modelMatrix * vec4(w, 1.0);
  vUv = vec2(position.x + 0.5, t);
  float cd = length(cameraPosition - wp.xyz);
  vFade = smoothstep(1.2, 5.0, cd) * (1.0 - smoothstep(40.0, 60.0, cd));
  vPh = aP.z;
  vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,fragmentShader:jt+`uniform vec3 uLtSunDir;
varying vec2 vUv;
varying float vFade;
varying float vPh;
varying vec3 vW;
void main() {
  float ac = 1.0 - abs(vUv.x * 2.0 - 1.0);
  ac = ac * ac * (3.0 - 2.0 * ac);
  float al = smoothstep(0.0, 0.15, vUv.y) * (1.0 - smoothstep(0.5, 1.0, vUv.y));
  float n = cmNoise(vec2(vUv.x * 4.0 + vPh * 13.0 + uTime * 0.12, vUv.y * 3.0 - uTime * 0.05));
  float st = 0.6 + 0.4 * cmNoise(vec2(vUv.x * 11.0 + vPh * 7.0, vUv.y * 0.7 + uTime * 0.07));
  float fl = 0.6 + 0.4 * sin(uTime * (0.5 + vPh) + vPh * 21.0) * (1.0 + uGust.y);
  vec3 dv = vW - cameraPosition;
  float dl = length(dv);
  float mu = dl > 0.0001 ? dot(dv / dl, normalize(uLtSunDir)) : 0.0;
  float k = 0.5 + 0.5 * mu;
  float ph = 0.8 + 1.4 * k * k * k * k;
  float a = ac * al * (0.5 + 0.5 * n) * st * clamp(fl, 0.0, 1.5) * vFade * ph * ${t.fx(nn)} * smoothstep(0.8, 1.0, uEntrance);
  vec3 col = cmSafe(vec3(1.0, 0.86, 0.62) * clamp(a, 0.0, 1.0));
  gl_FragColor = vec4(col, 1.0);
`+tt+"}",transparent:!0,depthWrite:!1,blending:e.AdditiveBlending,side:e.DoubleSide}),I=new e.Mesh(p,R);return I.name="vetheuil-shafts",I.frustumCulled=!1,I.renderOrder=6,{mesh:I,base:S}}async function bn(e){const{THREE:t,layout:o,shared:c}=e,x=c.uniforms,i=new t.Vector3(...o.SUN_DIR).normalize(),b=o.NCAN,l={uLtSunDir:{value:i},uLtSunCol:{value:new t.Vector3(...o.SUN_COL).multiplyScalar($s)},uLtSkyAmb:{value:new t.Vector3(...o.SKY_AMB)},uLtGndAmb:{value:new t.Vector3(...o.GND_AMB)},uLtHazeCol:{value:new t.Vector3(...o.HAZE_COL)},uLtHaze:{value:new t.Vector3(o.HAZE.den,o.HAZE.start,o.HAZE.max)},uLtSunR:{value:new t.Vector2(o.SUN_R[0],o.SUN_R[1])},uLtAxR:{value:new t.Vector3(1,0,0)},uLtAxU:{value:new t.Vector3(0,0,1)},uLtCan:{value:Array.from({length:b},(j,i0)=>{const o0=o.CANOPY[i0];return o0?new t.Vector4(o0.g[0],o0.g[1],o0.r,o0.top):new t.Vector4(0,0,0,0)})},uLtCanK:{value:Array.from({length:b},(j,i0)=>o.CANOPY[i0]?o.CANOPY[i0].k:0)},uLtDap:{value:1},uLtDrift:{value:new t.Vector4(0,0,0,0)},uLtShadowMap:{value:null},uLtShadowMat:{value:new t.Matrix4},uLtShadowP:{value:new t.Vector4(0,.06,1/Rt,0)}},G=fn(o)+un(o),S=new t.Group;S.name="vetheuil-light";const p=pn(t,e,i,l);l.uLtAxR.value.copy(p.axR),l.uLtAxU.value.copy(p.axU);const R=Object.assign({},c.uniforms,l),I={uLtCloud:{value:new t.Vector2(3.1,-1.7)}},T=new t.ShaderMaterial({name:"vetheuil-sky",uniforms:Object.assign({},R,I),vertexShader:vn,fragmentShader:jt+G+mn(o),side:t.BackSide,depthWrite:!1}),f=new t.Mesh(new t.SphereGeometry(o.HORIZON_R,48,24),T);f.name="vetheuil-sky",f.frustumCulled=!1,f.renderOrder=-10,S.add(f);const h=e.random(21081),d=xn(t,o,h,R,G);S.add(d);const M=yn(t,o,h,R,i);S.add(M.mesh);let g=!1,F=!1,D=!1;f.onBeforeRender=(j,i0,o0)=>{if(g||F||!j||typeof j.setRenderTarget!="function")return;g=!0;const J=c.state&&Number.isFinite(c.state.clock)?c.state.clock:0;try{p.render(j,o0,J)}catch(v){p.disable(),console.warn("[vetheuil light] shadow pass failed:",v&&v.message?v.message:v)}g=!1},f.onAfterRender=j=>{D||!j||(D=!0,dn(j,T)&&console.warn("[vetheuil light] sky shader failed to compile (background colour shows instead)"))};const $=[{id:"vetheuil-stairs",label:"让光爬上台阶",position:[0,2.6,-10],focus:()=>o.stairsFocus(c.state.clock-c.events.stairs),run(){return c.events.stairs=c.state.clock,"一道暖金色的光一级一级爬上台阶，百叶窗推开，窗里亮起灯，门也开了。"}}],e0=new t.Vector3(...o.VIEW_POS),_=l.uLtDrift.value,E=I.uLtCloud.value,z=p.axR,P=p.axU;function s0(j,i0,o0){const J=Number.isFinite(j)?j:0,v=Number.isFinite(i0)?Math.min(.1,Math.max(0,i0)):0,n0=J-c.events.breeze,K=o.gustEnv(n0),l0=o.windDir(J),W=Number.isFinite(l0[0])?l0[0]:o.WIND0[0],d0=Number.isFinite(l0[1])?l0[1]:o.WIND0[1];x.uWind.value.set(W,d0,1+K,0),x.uGust.value.set(c.events.breeze,K,n0>=0&&n0<o.PETAL_LEN?n0:-1e3,o.GUST_LEN);const Z=J-c.events.stairs,u0=o.stairsTimeline(Z);if(x.uStair.value.set(u0.light[0],u0.light[1],u0.on?Z:-1e3,0),v>0){const _0=W*z.x+d0*z.z,U0=W*P.x+d0*P.z,O0=.018+1.25*K,R0=.008+.55*K;_.x-=v*_0*O0,_.y-=v*U0*O0,_.z-=v*_0*R0,_.w-=v*U0*R0,(!Number.isFinite(_.x+_.y+_.z+_.w)||Math.abs(_.x)+Math.abs(_.y)>4e3)&&_.set(0,0,0,0);const Z0=.0035+.006*K;E.x-=v*W*Z0,E.y-=v*d0*Z0,(!Number.isFinite(E.x+E.y)||Math.abs(E.x)+Math.abs(E.y)>4e3)&&E.set(3.1,-1.7)}o0&&o0.matrixWorld&&e0.setFromMatrixPosition(o0.matrixWorld),Number.isFinite(e0.x)&&Number.isFinite(e0.y)&&Number.isFinite(e0.z)&&f.position.copy(e0)}return s0(c.state&&Number.isFinite(c.state.clock)?c.state.clock:0,0,null),{group:S,uniforms:l,chunk:G,sunDir:i,view:{exposure:js,environment:Ks,bloom:Xs.slice(),background:o.BACKGROUND},actions:$,details:[],interactables:[],update:s0,setEntrance(j){},setExploring(j){},dispose(){F=!0,f.onBeforeRender=()=>{},f.onAfterRender=()=>{},p.dispose(),M.base.dispose(),vo(S)}}}const Mt={cards:{near:17,minF:.1,cut:0},far:{near:34,minF:.16,cut:0},grass:{near:9,minF:0,cut:.07}},be={crown:2.1,shrub:1,grass:38,wild:2600},wn=(e,t)=>{const o=e<=t.near?1:Math.max(t.minF,t.near/e*(t.near/e));return o<t.cut?0:o},Ft=e=>e<0?0:e>1?1:e,Zt=(e,t,o)=>{const c=Ft((o-e)/(t-e));return c*c*(3-2*c)},it=(e,t)=>t[Math.floor(e()*t.length)%t.length],qt=(e,t=0)=>Number.isFinite(e)?e:t;function qe(e,t,o){const c=new Map,x=e.reduce((i,[,b])=>i+b,0);return{stride:x,size:t,count:0,push(i){const b=Math.floor(i[0]/t),l=Math.floor(i[2]/t),G=(b+2048)*4096+(l+2048);let S=c.get(G);S||(S={data:[],n:0,min:[1e9,1e9,1e9],max:[-1e9,-1e9,-1e9]},c.set(G,S));for(let p=0;p<x;p++)S.data.push(qt(i[p]));for(let p=0;p<3;p++){const R=qt(i[p]);R<S.min[p]&&(S.min[p]=R),R>S.max[p]&&(S.max[p]=R)}S.n++,this.count++},async build(i,b,l,G,S,p,R){const I=[];let T=0;for(const f of c.values()){++T%6===0&&await R();const h=new Uint32Array(f.n);for(let $=0;$<f.n;$++)h[$]=$;h.sort(($,e0)=>f.data[$*x+o]-f.data[e0*x+o]);const d=new i.InstancedBufferGeometry;d.index=b.index;for(const $ of Object.keys(b.attributes))d.setAttribute($,b.attributes[$]);let M=0;for(const[$,e0]of e){const _=new Float32Array(f.n*e0);for(let E=0;E<f.n;E++){const z=h[E]*x+M;for(let P=0;P<e0;P++)_[E*e0+P]=f.data[z+P]}d.setAttribute($,new i.InstancedBufferAttribute(_,e0)),M+=e0}d.instanceCount=f.n;const g=new i.Vector3(f.min[0]-S,f.min[1]-S,f.min[2]-S),F=new i.Vector3(f.max[0]+S,f.max[1]+S,f.max[2]+S);d.boundingBox=new i.Box3(g,F),d.boundingSphere=d.boundingBox.getBoundingSphere(new i.Sphere);const D=new i.Mesh(d,l);D.name=G,D.frustumCulled=!0,D.matrixAutoUpdate=!1,p.add(D),I.push({mesh:D,n:f.n,box:[g.x,g.y,g.z,F.x,F.y,F.z],tris:(b.index?b.index.count:b.attributes.position.count)/3}),f.data=null}return c.clear(),I}}}function Ge(e,t,o=[]){let c=0,x=0;const i=t.map(d=>{const M=d.geo;return M.attributes.normal||M.computeVertexNormals(),c+=M.attributes.position.count,x+=M.index?M.index.count:M.attributes.position.count,M}),b=new Float32Array(c*3),l=new Float32Array(c*3),G=new Float32Array(c*2),S=o.map(()=>new Float32Array(c*4)),p=t.some(d=>d.col),R=p?new Float32Array(c*3):null,I=c>65535?new Uint32Array(x):new Uint16Array(x);let T=0,f=0;t.forEach((d,M)=>{const g=i[M],F=g.attributes.position.count;if(b.set(g.attributes.position.array.subarray(0,F*3),T*3),l.set(g.attributes.normal.array.subarray(0,F*3),T*3),g.attributes.uv&&G.set(g.attributes.uv.array.subarray(0,F*2),T*2),o.forEach((D,$)=>{const e0=d.consts&&d.consts[D]||[0,0,0,0];for(let _=0;_<F;_++)S[$].set(e0,(T+_)*4)}),p){const D=d.col||[1,1,1];for(let $=0;$<F;$++)R.set(D,(T+$)*3)}if(g.index){const D=g.index.array;for(let $=0;$<D.length;$++)I[f+$]=D[$]+T;f+=D.length}else{for(let D=0;D<F;D++)I[f+D]=T+D;f+=F}T+=F,g.dispose()});const h=new e.BufferGeometry;return h.setAttribute("position",new e.BufferAttribute(b,3)),h.setAttribute("normal",new e.BufferAttribute(l,3)),h.setAttribute("uv",new e.BufferAttribute(G,2)),o.forEach((d,M)=>h.setAttribute(d,new e.BufferAttribute(S[M],4))),p&&h.setAttribute("color",new e.BufferAttribute(R,3)),h.setIndex(new e.BufferAttribute(I,1)),h.computeBoundingBox(),h.computeBoundingSphere(),h}function He(e,t,o,c,x,i,b=0,l=1.4,G=1){const S=new e.CatmullRomCurve3(t.map(d=>new e.Vector3(d[0],d[1],d[2])),!1,"centripetal"),p=new e.TubeGeometry(S,x,1,i,!1),R=p.attributes.position,I=p.attributes.uv,T=p.attributes.normal,f=S.getLength(),h=new e.Vector3;for(let d=0;d<=x;d++){const M=d/x;S.getPointAt(M,h);const g=(o+(c-o)*Math.pow(M,.8))*(1+b*(1-Zt(0,.12,M)));for(let F=0;F<=i;F++){const D=d*(i+1)+F,$=1+G*(.07*Math.sin(F*2.1+d*.7)+.05*Math.sin(F*4.7-d*1.9));R.setXYZ(D,h.x+T.getX(D)*g*$,h.y+T.getY(D)*g*$,h.z+T.getZ(D)*g*$),I.setXY(D,F/i,M*f/l)}}return p.computeVertexNormals(),{geo:p,curve:S,len:f}}const Ze=[0,1,2,3],Se=4,se=5,fa=6,ze=7,ne=8,no=9,ro=10,Ye=11,ua=12,va=13,co=14,ma=15,ha=1024,kt=256,re=4;function gn(e){const t=ha,o=new Float32Array(t*t*4),c=(S,p)=>{const R=Math.sin(S*12.9898+p*78.233)*43758.5453;return R-Math.floor(R)},x=(S,p,R,I,T,f)=>{if(!(f>.002))return;f=f>1?1:f;const h=(p*t+S)*4,d=1-f;o[h]=R*f+o[h]*d,o[h+1]=I*f+o[h+1]*d,o[h+2]=T*f+o[h+2]*d,o[h+3]=f+o[h+3]*d},i=(S,p,R,I,T,f)=>{const h=S%re*kt,d=Math.floor(S/re)*kt,M=Math.max(3,Math.floor(p)),g=Math.min(kt-4,Math.ceil(I)),F=Math.max(3,Math.floor(R)),D=Math.min(kt-4,Math.ceil(T));for(let $=F;$<=D;$++)for(let e0=M;e0<=g;e0++){const _=f(e0+.5,$+.5);_&&x(h+e0,d+$,_[0],_[1],_[2],_[3])}};function b(S,p,R,I,T,f,h,d={}){const M=Math.cos(I),g=Math.sin(I),F=p+M*T,D=R+g*T,$=f+2,e0=d.shape||.7,_=d.serr||0,E=d.vein===void 0?1:d.vein;i(S,Math.min(p,F)-$,Math.min(R,D)-$,Math.max(p,F)+$,Math.max(R,D)+$,(z,P)=>{const s0=z-p,j=P-R,i0=s0*M+j*g,o0=-s0*g+j*M,J=i0/T;if(J<=0||J>=1)return null;let v=f*Math.pow(Math.sin(Math.PI*Math.pow(J,e0)),.85);_&&(v*=1+.07*Math.sin(J*_*6.2832));const n0=Math.abs(o0),K=Ft(v-n0+.5);if(K<=0)return null;const l0=n0/Math.max(v,.001),W=(i0-n0*.9)/(T*.12),d0=W-Math.floor(W);let Z=(1-.22*l0*l0)*(.82+.22*J)+E*(.2*Math.exp(-o0*o0/1.3)+.07*Zt(.82,1,d0)*(1-l0));return Z*=.93+.12*c(z,P)+(d.lift||0),[h[0]*Z,h[1]*Z,h[2]*Z,K]})}function l(S,p,R,I,T,f,h,d={}){const M=Math.cos(f),g=Math.sin(f),F=Math.max(I,T)+2;i(S,p-F,R-F,p+F,R+F,(D,$)=>{const e0=D-p,_=$-R,E=(e0*M+_*g)/I,z=(-e0*g+_*M)/T;let P=Math.sqrt(E*E+z*z);d.notch&&(P+=d.notch*Math.exp(-((Math.atan2(z,E)-(d.notchAng||0))**2)*30));const s0=Ft((1-P)*Math.min(I,T)+.5);if(s0<=0)return null;let j=.72+.34*P*P-(d.base||0)*Math.exp(-P*P*6)+(d.rim||0)*Zt(.82,1,P);return d.ribs&&(j*=.94+.06*Math.cos(Math.atan2(z,E)*d.ribs)),j*=.94+.1*c(D,$),[h[0]*j,h[1]*j,h[2]*j,s0*(d.alpha||1)]})}function G(S,p,R,I,T,f,h,d){const M=I-p,g=T-R,F=M*M+g*g||1,D=Math.max(f,h)+2;i(S,Math.min(p,I)-D,Math.min(R,T)-D,Math.max(p,I)+D,Math.max(R,T)+D,($,e0)=>{const _=Ft((($-p)*M+(e0-R)*g)/F),E=p+M*_-$,z=R+g*_-e0,P=f+(h-f)*_,s0=Ft(P-Math.sqrt(E*E+z*z)+.5);return s0>0?[d[0],d[1],d[2],s0]:null})}return{buf:o,leaf:b,blob:l,stem:G,rand:e}}async function Mn(e,t,o){const c=gn(t),x=t,{leaf:i,blob:b,stem:l}=c,G=[.09,.07,.045],S=[.11,.15,.05],p=[[.1,.17,.045],[.12,.18,.04],[.08,.15,.055],[.11,.165,.05],[.14,.19,.05]],R=[[.05,.1,.035],[.06,.115,.04],[.045,.09,.04],[.07,.12,.035]];for(let d=0;d<4;d++){const M=128+(x()-.5)*24,g=128+(x()-.5)*44,F=8,D=140+x()*16;l(d,M,F,g,D,3.2,1.3,G);const $=6+Math.floor(x()*4);for(let e0=0;e0<$;e0++){const _=.12+.82*e0/$,E=M+(g-M)*_,z=F+(D-F)*_,P=e0%2?1:-1,s0=Math.PI/2+P*(.5+x()*.7),j=(54+x()*28)*(1-.25*_),i0=j*(d===3?.26:.34+x()*.08),o0=E+Math.cos(s0)*7,J=z+Math.sin(s0)*7;l(d,E,z,o0,J,1.4,1,G),i(d,o0,J,s0+(x()-.5)*.3,j,i0,it(x,p),{shape:d===1?.55:.72,serr:d===2?13:d===0?22:0})}i(d,g,D-2,Math.PI/2+(x()-.5)*.4,66+x()*14,22+x()*6,it(x,p),{shape:.7,serr:d===2?13:0}),await o()}for(let d=0;d<4;d++){const M=Se,g=128+(x()-.5)*36,F=10,D=Math.PI/2+(d-1.5)*.3+(x()-.5)*.2,$=110+x()*60,e0=g+Math.cos(D)*$,_=F+Math.sin(D)*$;l(M,g,F,e0,_,2.2,.8,G);for(let E=0;E<14;E++){const z=.1+.9*E/14,P=g+(e0-g)*z,s0=F+(_-F)*z,j=E%2?1:-1;i(M,P,s0,D+j*(.7+x()*.5),22+x()*10,8+x()*4,it(x,R),{shape:.6,vein:.4,lift:.04})}}{const d=se,M=[[.055,.11,.035],[.065,.12,.04],[.12,.07,.035]],g=120+x()*16;l(d,128,8,g,200,2.6,1.2,[.12,.08,.04]);for(let F=0;F<3;F++){const D=30+F*45,$=F%2?1:-1,e0=Math.PI/2+$*(.6+x()*.3),_=80,E=x()<.25?M[2]:it(x,M.slice(0,2)),z=128+Math.cos(e0)*_,P=D+Math.sin(e0)*_;l(d,128,D,z,P,1.6,1,S);for(let s0=0;s0<2;s0++)for(const j of[-1,1]){const i0=.35+s0*.33;i(d,128+Math.cos(e0)*_*i0,D+Math.sin(e0)*_*i0,e0+j*1,34,14,E,{shape:.6,serr:18,vein:.6})}i(d,z,P,e0,40,16,E,{shape:.6,serr:18,vein:.6})}}await o();{const d=fa,M=[],g=[.085,.165,.04];for(let F=0;F<=20;F++){const D=F/20;M.push([128+26*Math.sin(D*1.6)*D,6+D*236])}for(let F=0;F<20;F++)l(d,M[F][0],M[F][1],M[F+1][0],M[F+1][1],2.4*(1-F/28),2.4*(1-(F+1)/28),[.09,.12,.04]);for(let F=1;F<20;F++){const D=F/20,[$,e0]=M[F],_=74*Math.sin(Math.PI*Math.min(1,D*1.15+.08))*(1-.55*D);for(const E of[-1,1])i(d,$,e0,Math.PI/2-E*(1.2-.4*D),_,5.5+3*(1-D),g,{shape:.5,serr:11,vein:.5,lift:F%2*.06})}}{const d=ze,M=[[90,90,50],[168,100,46],[122,168,46],[186,184,34],[70,184,34]];for(const[g,F]of M)l(d,128,6,g,F,2.4,1.6,S);for(const[g,F,D]of M){b(d,g,F,D,D*.94,x()*6.28,[.1,.18,.055],{ribs:9,rim:.1,notch:.12,notchAng:x()*6-3});for(let $=0;$<9;$++){const e0=$/9*6.2832;l(d,g,F,g+Math.cos(e0)*D*.85,F+Math.sin(e0)*D*.85,.9,.5,[.14,.21,.08])}}}await o();{const d=ne,M=[.86,.8,.8];for(let g=0;g<7;g++){const F=g/7*6.2832+x()*.3;b(d,128+Math.cos(F)*52,128+Math.sin(F)*52,56,46,F,M,{base:.25,rim:.12})}for(let g=0;g<6;g++){const F=g/6*6.2832+.4+x()*.3;b(d,128+Math.cos(F)*32,128+Math.sin(F)*32,44,36,F,M,{base:.3,rim:.18})}for(let g=0;g<5;g++){const F=g/5*6.2832+.9;b(d,128+Math.cos(F)*16,128+Math.sin(F)*16,30,24,F,M,{base:.35,rim:.2})}b(d,128,128,14,14,0,[.6,.5,.5],{base:.2});for(let g=0;g<4;g++){const F=g*1.7;b(d,128+Math.cos(F)*6,128+Math.sin(F)*6,8,5,F+1.2,[.7,.6,.6],{rim:.3})}}{const d=no,M=[];for(let g=0;g<17;g++){const F=g*2.4,D=82*Math.sqrt((g+.5)/17);M.push([128+Math.cos(F)*D,128+Math.sin(F)*D*.9])}for(const[g,F]of M.reverse()){const D=x()*6.28;for(let $=0;$<5;$++){const e0=$/5*6.2832+D;b(d,g+Math.cos(e0)*11,F+Math.sin(e0)*11,13,10,e0,[.9,.86,.86],{base:.3})}b(d,g,F,4,4,0,[.75,.6,.5])}}await o();{const d=ro,M=[.92,.88,.82];for(let g=0;g<5;g++){const F=g/5*6.2832+.3;b(d,128+Math.cos(F)*50,128+Math.sin(F)*50,62,50,F,M,{base:.15,rim:.05});for(let D=0;D<3;D++){const $=F+(D-1)*.18;l(d,128+Math.cos(F)*14,128+Math.sin(F)*14,128+Math.cos($)*48,128+Math.sin($)*48,1.4,.6,[.35,.12,.06])}}b(d,128,128,14,14,0,[.75,.55,.2])}{const d=Ye;for(let M=11;M>=0;M--){const g=M*2.4,F=70*Math.sqrt((M+.5)/12),D=128+Math.cos(g)*F,$=128+Math.sin(g)*F,e0=x()*6.28;for(let _=0;_<5;_++){const E=_/5*6.2832+e0;b(d,D+Math.cos(E)*13,$+Math.sin(E)*13,15,12,E,[.93,.92,.88],{base:.12})}b(d,D,$,4.5,4.5,0,[.8,.55,.62])}}await o();{const d=ua,M=[.9,.86,.86];for(let g=0;g<5;g++){const F=g/5*6.2832;b(d,128+Math.cos(F)*48,128+Math.sin(F)*48,70,62,F,M,{base:.35,ribs:14,rim:.1})}b(d,128,128,30,30,0,[.35,.2,.28],{base:-.2}),b(d,128,128,10,10,0,[.92,.88,.6])}{const d=va;for(let M=0;M<18;M++){const g=M/18*6.2832;i(d,128+Math.cos(g)*18,128+Math.sin(g)*18,g,84,10,[.94,.93,.9],{shape:.5,vein:.2})}b(d,128,128,24,24,0,[.85,.62,.08],{base:-.1})}l(co,128,8,128,32,2.2,1.6,G),i(co,128,30,Math.PI/2,198,62,[.2,.22,.06],{shape:.7,serr:20}),b(ma,128,128,90,104,Math.PI/2,[.9,.84,.84],{base:.3,rim:.1,notch:.25,notchAng:0}),await o();const I=ha,T=c.buf,f=new Uint8Array(I*I*4);for(let d=0;d<re*re;d++){const M=d%re*kt,g=Math.floor(d/re)*kt;let F=0,D=0,$=0,e0=0;for(let P=0;P<kt;P++)for(let s0=0;s0<kt;s0++){const j=((g+P)*I+M+s0)*4;F+=T[j],D+=T[j+1],$+=T[j+2],e0+=T[j+3]}const _=F/(e0||1),E=D/(e0||1),z=$/(e0||1);for(let P=0;P<kt;P++)for(let s0=0;s0<kt;s0++){const j=((g+P)*I+M+s0)*4,i0=T[j+3];let o0=_,J=E,v=z;if(i0>.004){const n0=Math.min(1,i0*3);o0=_+(T[j]/i0-_)*n0,J=E+(T[j+1]/i0-E)*n0,v=z+(T[j+2]/i0-z)*n0}f[j]=Math.round(Math.sqrt(Ft(o0))*255),f[j+1]=Math.round(Math.sqrt(Ft(J))*255),f[j+2]=Math.round(Math.sqrt(Ft(v))*255),f[j+3]=Math.round(Ft(i0)*255)}d%4===3&&await o()}const h=new e.DataTexture(f,I,I,e.RGBAFormat);return h.generateMipmaps=!0,h.minFilter=e.LinearMipmapLinearFilter,h.magFilter=e.LinearFilter,h.wrapS=h.wrapT=e.ClampToEdgeWrapping,h.anisotropy=4,h.needsUpdate=!0,h}const Fe=`
float ldFrac(float d, vec3 q) { float f = d <= q.x ? 1.0 : max(q.y, (q.x / d) * (q.x / d)); return f < q.z ? 0.0 : f; }
vec3 ldBump(vec3 n, vec3 p, float h, float s) {
  vec3 dpx = dFdx(p);
  vec3 dpy = dFdy(p);
  float hx = dFdx(h);
  float hy = dFdy(h);
  vec3 r1 = cross(dpy, n);
  vec3 r2 = cross(n, dpx);
  float det = dot(dpx, r1);
  if (!(abs(det) > 1e-9)) return n;
  vec3 g = sign(det) * (hx * r1 + hy * r2);
  return ltSafeN(abs(det) * n - s * g);
}
float ldCellD(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float d = 8.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(float(x), float(y));
    vec2 r = o + vec2(cmHash12(i + o), cmHash12(i + o + 17.1)) - f;
    d = min(d, dot(r, r));
  }
  return sqrt(d);
}
`,da=`
float ldFracV(float d, vec3 q) { float f = d <= q.x ? 1.0 : max(q.y, (q.x / d) * (q.x / d)); return f < q.z ? 0.0 : f; }
`,mo="gl_Position = vec4(2.0, 2.0, 2.0, 1.0);",An=da+`
attribute vec4 aOff;
attribute vec4 aDim;
attribute vec4 aCol;
attribute vec4 aNrm;
uniform vec3 uLodEye;
uniform vec3 uLod;
uniform float uLodMax;
varying vec2 vUv;
varying vec3 vW;
varying vec3 vN;
varying vec4 vC;
varying float vAo;
void main() {
  vUv = uv; vC = aCol; vAo = aNrm.w; vN = vec3(0.0, 1.0, 0.0); vW = aOff.xyz;
  vec3 c = aOff.xyz;
  float f = ldFracV(length(c - uLodEye), uLod);
  if (aOff.w >= f) { vC.a = -1.0; ${mo} return; }
  float k = min(inversesqrt(max(f, 1e-3)), uLodMax);
  vec3 n = aNrm.xyz;
  float nl = length(n);
  n = nl > 1e-4 ? n / nl : vec3(0.0, 1.0, 0.0);
  vec3 up = abs(n.y) > 0.96 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
  vec3 t = normalize(cross(up, n));
  vec3 b = cross(n, t);
  float ph = fract(aOff.w * 7.13 + c.x * 0.37 + c.z * 0.11);
  float fl = sin(uTime * (2.3 + 2.0 * ph) + ph * 40.0) * (0.06 + 0.22 * uGust.y) * aDim.w;
  float ang = aDim.z + fl;
  float cr = cos(ang);
  float sr = sin(ang);
  vec3 tt = t * cr + b * sr;
  vec3 bb = b * cr - t * sr;
  vec3 w = c + (tt * position.x * aDim.x + bb * position.y * aDim.y) * k;
  vec2 push = cmWindPush(c, ph, aDim.w);
  float tip = clamp(position.y + 0.5, 0.0, 1.0);
  w.xz += push * (0.7 + 0.3 * tip);
  w.y -= dot(push, push) * 0.35;
  vW = w;
  vN = n;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`,Sn=Fe+`
uniform sampler2D uAtlas;
uniform float uTrans;
uniform float uCut;
varying vec2 vUv;
varying vec3 vW;
varying vec3 vN;
varying vec4 vC;
varying float vAo;
void main() {
  if (vC.a < -0.5) discard;
  if (cmReveal(vW) < 0.5) discard;
  float cell = floor(vC.a + 0.5);
  vec2 cuv = (vec2(mod(cell, 4.0), floor(cell / 4.0)) + clamp(vUv, 0.012, 0.988)) * 0.25;
  vec4 tx = texture2D(uAtlas, cuv);
  if (tx.a < uCut) discard;
  vec3 alb = clamp(vC.rgb * tx.rgb * tx.rgb, vec3(0.0), vec3(0.8));
  vec3 n = ltSafeN(vN);
  vec3 v = ltSafeN(cameraPosition - vW);
  float facing = dot(n, v);
  n = ltSafeN(n + v * (0.25 - 0.25 * facing));
  vec3 col = ltSurface(alb, n, vW, clamp(vAo, 0.15, 1.0), 0.6, 0.035, uTrans);
  gl_FragColor = vec4(ltFinish(ltAerial(col, vW)), 1.0);
`+tt+"}",zn=da+`
attribute vec4 aOff;
attribute vec4 aDim;
attribute vec4 aCol;
uniform vec3 uLodEye;
uniform vec3 uLod;
uniform float uLodMax;
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec2 vT;
void main() {
  vC = aCol.rgb; vT = vec2(position.y, aDim.w); vN = vec3(0.0, 1.0, 0.0); vW = aOff.xyz;
  vec3 c = aOff.xyz;
  float f = ldFracV(length(c - uLodEye), uLod);
  if (aOff.w >= f) { vT.x = -1.0; ${mo} return; }
  float k = min(inversesqrt(max(f, 1e-3)), uLodMax);
  float cr = cos(aDim.z);
  float sr = sin(aDim.z);
  vec2 lx = vec2(position.x * cr - position.z * sr, position.x * sr + position.z * cr) * aDim.y * mix(1.0, k, 0.6);
  float hy = position.y;
  vec3 w = vec3(c.x + lx.x, c.y + hy * aDim.x * mix(1.0, 1.15, k - 1.0), c.z + lx.y);
  vec2 lean = vec2(cos(aCol.w), sin(aCol.w)) * 0.22 * aDim.x;
  vec2 push = cmWindPush(c, fract(aOff.w * 5.7), 1.6);
  w.xz += (lean + push) * hy * hy;
  w.y -= dot(push, push) * hy * hy * 0.5;
  vec3 nn = vec3(normal.x * cr - normal.z * sr, normal.y, normal.x * sr + normal.z * cr);
  vN = normalize(mix(nn, vec3(0.0, 1.0, 0.0), 0.45));
  vW = w;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`,Nn=`
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec2 vT;
void main() {
  if (vT.x < -0.5) discard;
  if (cmReveal(vW) < 0.5) discard;
  float t = clamp(vT.x, 0.0, 1.0);
  vec3 base = vC * mix(0.55, 1.0, smoothstep(0.0, 0.35, t));
  vec3 tipc = mix(vC * vec3(1.25, 1.2, 0.85), vec3(0.20, 0.19, 0.07), 0.25 * vT.y);
  vec3 alb = mix(base, tipc, smoothstep(0.35, 1.0, t)) * (0.82 + 0.36 * vT.y);
  vec3 col = ltSurface(clamp(alb, vec3(0.0), vec3(0.6)), vN, vW, mix(0.3, 1.0, t), 0.7, 0.03, 0.5);
  gl_FragColor = vec4(ltFinish(ltAerial(col, vW)), 1.0);
`+tt+"}",Ln=`
attribute vec3 aCol;
attribute vec4 aMask;
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec4 vM;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vC = aCol; vM = aMask;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Cn=Fe+`
uniform vec3 uSoil;
uniform vec3 uLitter;
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec4 vM;
void main() {
  if (cmReveal(vW) < 0.5) discard;
  vec2 p = vW.xz;
  float dist = length(vW - cameraPosition);
  float near = 1.0 - smoothstep(14.0, 40.0, dist);
  float n1 = cmNoise(p * 3.1);
  float n2 = cmFbm(p * 0.7);
  float bed = clamp(vM.x, 0.0, 1.0);
  float grav = clamp(vM.y, 0.0, 1.0);
  float wood = clamp(vM.z, 0.0, 1.0);
  vec3 alb = vC * (0.8 + 0.4 * n2);
  float h = 0.0;
  float lawn = (1.0 - bed) * (1.0 - grav) * (1.0 - wood);
  if (lawn > 0.01 && near > 0.0) {
    float s = cmNoise(p * vec2(38.0, 9.0) + n1 * 3.0) * cmNoise(p * vec2(9.0, 41.0) - n1 * 2.0);
    alb *= mix(1.0, 0.72 + 0.6 * s, lawn * near);
    h += s * 0.6 * lawn;
  }
  if (bed > 0.01) {
    float cl = ldCellD(p * 9.0);
    vec3 soil = uSoil * (0.7 + 0.5 * cmNoise(p * 14.0)) * (0.75 + 0.35 * cl);
    alb = mix(alb, mix(soil, vC, 0.3), bed * 0.75);
    h += bed * cl * 0.8;
  }
  if (grav > 0.01) {
    float c1 = ldCellD(p * 26.0);
    float c2 = ldCellD(p * 61.0 + 3.7);
    float peb = smoothstep(0.25, 0.75, c1);
    vec3 st = vC * (0.82 + 0.3 * cmHash12(floor(p * 26.0))) * mix(1.0, 0.62, peb * near);
    st *= 0.9 + 0.12 * c2;
    float lit = smoothstep(0.55, 0.8, cmNoise(p * 1.3 + 5.0)) * 0.35;
    alb = mix(alb, mix(st, uLitter, lit), grav);
    h += grav * (1.0 - c1) * 0.9 * near;
  }
  if (wood > 0.01) {
    float lf = smoothstep(0.4, 0.7, cmNoise(p * 6.0));
    alb = mix(alb, mix(alb, uLitter * 0.8, lf), wood);
  }
  alb = clamp(alb, vec3(0.0), vec3(0.72));
  vec3 n = ltSafeN(vN);
  if (near > 0.01) n = ldBump(n, vW, h, 0.035 * near);
  float ao = 1.0 - 0.18 * bed;
  vec3 col = ltSurface(alb, n, vW, ao, mix(0.95, 0.85, grav), 0.02 + 0.02 * grav, 0.0);
  gl_FragColor = vec4(ltFinish(ltAerial(col, vW)), 1.0);
`+tt+"}",kn=`
attribute vec4 aBk;
varying vec3 vW;
varying vec3 vN;
varying vec2 vUv;
varying vec4 vB;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vUv = uv; vB = aBk;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Fn=Fe+`
uniform vec3 uOld[4];
uniform vec3 uSun[4];
varying vec3 vW;
varying vec3 vN;
varying vec2 vUv;
varying vec4 vB;
void main() {
  if (cmReveal(vW) < 0.5) discard;
  float kind = vB.x;
  float around = vUv.x * 6.2831853;
  vec2 q = vec2(cos(around), sin(around)) * (1.2 + vB.z * 2.0);
  float yy = vUv.y + vB.y * 13.0;
  float dist = length(vW - cameraPosition);
  float near = 1.0 - smoothstep(12.0, 45.0, dist);
  float rid = cmNoise(vec2(q.x * 3.0 + yy * 0.35, yy * 1.6) + q.y * 2.0);
  float fis = smoothstep(0.42, 0.58, cmNoise(vec2(vUv.x * (10.0 + 14.0 * vB.z), yy * 0.9)));
  float pl = ldCellD(vec2(vUv.x * (7.0 + 9.0 * vB.z), yy * 1.4));
  float m1 = cmFbm(vec2(vUv.x * 5.0, yy * 0.8));
  vec3 alb;
  float h;
  if (kind > 0.5 && kind < 1.5) {
    float hi = smoothstep(1.2, 4.5, vW.y);
    vec3 flake = mix(uSun[0], uSun[1], smoothstep(0.3, 0.7, m1));
    flake = mix(flake, uSun[2], smoothstep(0.62, 0.8, cmNoise(vec2(vUv.x * 9.0, yy * 2.6))) * 0.6);
    vec3 lowc = mix(uSun[3], uOld[1], 0.4);
    alb = mix(lowc, flake, hi) * mix(0.55, 1.0, smoothstep(0.08, 0.3, pl));
    h = pl * 0.8 + rid * 0.3;
  } else {
    alb = mix(uOld[0], uOld[1], smoothstep(0.3, 0.75, m1));
    alb = mix(alb, uOld[2], smoothstep(0.55, 0.8, cmNoise(vec2(vUv.x * 4.0, yy * 0.5) + 3.0)) * 0.55);
    float moss = (1.0 - smoothstep(-0.4, 0.2, vN.y + 0.2 * m1 - 0.25)) * (1.0 - smoothstep(0.3, 2.6, vW.y)) * 0.35;
    float lich = smoothstep(0.68, 0.86, cmNoise(vec2(vUv.x * 16.0, yy * 3.0))) * 0.5;
    alb = mix(alb, uOld[3], lich);
    alb = mix(alb, vec3(0.05, 0.075, 0.03), moss);
    alb *= mix(0.42, 1.0, fis) * (0.85 + 0.3 * rid);
    h = fis * 0.9 + rid * 0.4;
  }
  if (kind > 1.5) { alb = mix(alb, uOld[0], 0.5); h *= 0.3; }
  alb = clamp(alb, vec3(0.0), vec3(0.7));
  vec3 n = ltSafeN(vN);
  if (near > 0.01) n = ldBump(n, vW, h, 0.03 * near);
  float ao = mix(0.55, 1.0, smoothstep(0.0, 0.9, vW.y - 0.2 * kind)) * mix(0.7, 1.0, fis);
  vec3 col = ltSurface(alb, n, vW, ao, 0.92, 0.025, 0.0);
  gl_FragColor = vec4(ltFinish(ltAerial(col, vW)), 1.0);
`+tt+"}",On=`
attribute vec4 aMat;
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec4 vMt;
varying vec3 vL;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vC = color; vMt = aMat; vL = position;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Bn=Fe+`
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec4 vMt;
varying vec3 vL;
void main() {
  if (cmReveal(vW) < 0.5) discard;
  float kind = floor(vMt.z + 0.5);
  vec3 alb = vC;
  float h = 0.0;
  float rough = vMt.x;
  float spec = vMt.y;
  vec3 p = vW * 1.0 + vMt.w * 7.0;
  if (kind == 0.0) {
    float chip = smoothstep(0.72, 0.8, cmNoise(p.xz * 18.0 + p.y * 11.0));
    alb = mix(alb, alb * 0.55 + vec3(0.05, 0.04, 0.03), chip * 0.7);
    h = chip * 0.4;
  } else if (kind == 1.0) {
    float g = cmNoise(vec2((p.x + p.z) * 3.0, p.y * 40.0) + cmNoise(p.xz * 6.0) * 2.0);
    alb *= 0.75 + 0.45 * g;
    h = g * 0.3;
  } else if (kind == 2.0) {
    float w1 = sin((p.x + p.z) * 160.0 + sin(p.y * 160.0) * 1.6);
    float w2 = sin(p.y * 150.0 + sin((p.x - p.z) * 150.0) * 1.6);
    float wv = max(w1, w2) * 0.5 + 0.5;
    alb *= 0.6 + 0.55 * wv;
    h = wv;
  } else if (kind == 3.0) {
    float s = sin(atan(vL.z, vL.x) * 90.0 + length(vL.xz) * 140.0) * 0.5 + 0.5;
    alb *= 0.72 + 0.4 * s;
    h = s * 0.6;
  } else if (kind == 4.0) {
    float wv = sin(p.x * 260.0) * sin(p.z * 260.0 + p.y * 260.0);
    float fold = cmNoise(vec2(atan(vL.z, vL.x) * 3.0, p.y * 2.0));
    alb *= 0.9 + 0.08 * wv + 0.1 * fold;
    h = fold * 0.5 + wv * 0.05;
  } else if (kind == 5.0) {
    float rust = smoothstep(0.6, 0.85, cmNoise(p.xz * 9.0 + p.y * 7.0));
    alb = mix(alb, vec3(0.16, 0.07, 0.03), rust * 0.6);
    rough = mix(rough, 0.95, rust);
  } else if (kind == 7.0) {
    float sp = cmNoise(p.xz * 30.0 + p.y * 25.0);
    alb *= 0.85 + 0.25 * sp;
    rough = mix(rough, 0.75, sp * 0.5);
  }
  alb = clamp(alb, vec3(0.0), vec3(0.8));
  vec3 n = ltSafeN(gl_FrontFacing ? vN : -vN);
  float dist = length(vW - cameraPosition);
  if (h != 0.0 && dist < 18.0) n = ldBump(n, vW, h, 0.004);
  vec3 col = ltSurface(alb, n, vW, 1.0, rough, spec, kind == 4.0 ? 0.25 : 0.0);
  gl_FragColor = vec4(ltFinish(ltAerial(col, vW)), 1.0);
`+tt+"}",Pn=Fe+`
uniform float uEasel;
varying vec3 vW;
varying vec3 vN;
varying vec2 vUv;
vec3 ldScene(vec2 u, float s) {
  vec3 c = mix(vec3(0.05, 0.09, 0.05), vec3(0.16, 0.22, 0.09), smoothstep(0.1, 0.9, u.y + 0.25 * s));
  c = mix(c, vec3(0.32, 0.36, 0.42), smoothstep(0.86, 0.95, u.y) * smoothstep(0.55, 0.75, u.x));
  c = mix(c, vec3(0.62, 0.56, 0.42), smoothstep(0.55, 0.62, u.y) * (1.0 - smoothstep(0.86, 0.9, u.y)) * smoothstep(0.62, 0.68, u.x));
  float st = 1.0 - smoothstep(0.03, 0.05 + 0.03 * (1.0 - u.y), abs(u.x - 0.53 - 0.02 * u.y));
  c = mix(c, vec3(0.6, 0.57, 0.48), st * smoothstep(0.12, 0.3, u.y) * (1.0 - smoothstep(0.62, 0.66, u.y)));
  float pots = step(0.5, fract(u.x * 7.0)) * (1.0 - smoothstep(0.0, 0.02, abs(u.y - 0.52)));
  c = mix(c, vec3(0.12, 0.2, 0.5), pots * 0.7);
  float tr = 1.0 - smoothstep(0.0, 0.025, abs(u.x - 0.62 - (1.0 - u.y) * 0.25 + 0.02 * s));
  c = mix(c, vec3(0.62, 0.2, 0.05), tr * 0.9);
  float fl = smoothstep(0.62, 0.8, cmNoise(u * vec2(40.0, 30.0))) * smoothstep(0.3, 0.45, u.y) * (1.0 - smoothstep(0.6, 0.68, u.y));
  c = mix(c, vec3(0.55, 0.12, 0.06), fl * 0.8);
  return c;
}
void main() {
  if (cmReveal(vW) < 0.5) discard;
  vec2 u = clamp(vUv, 0.0, 1.0);
  float s = cmNoise(u * vec2(46.0, 30.0));
  float en = s * 0.6 + cmNoise(u * vec2(9.0, 7.0)) * 0.4;
  vec3 linen = vec3(0.55, 0.52, 0.45) * (0.92 + 0.08 * sin(u.x * 900.0) * sin(u.y * 900.0));
  float sketch = 1.0 - smoothstep(0.0, 0.006, abs(u.x - 0.53 - 0.02 * u.y) - 0.045) * 1.0;
  linen = mix(linen, vec3(0.2, 0.2, 0.2), (1.0 - sketch) * 0.0 + 0.25 * (1.0 - smoothstep(0.0, 0.004, abs(abs(u.x - 0.53) - 0.05))) * step(0.15, u.y) * step(u.y, 0.65));
  vec3 paint = ldScene(u, s);
  vec3 alb = mix(linen, paint, step(en, uEasel));
  float h = step(en, uEasel) * s;
  vec3 n = ldBump(ltSafeN(vN), vW, h, 0.0015);
  vec3 col = ltSurface(alb, n, vW, 1.0, 0.55, 0.06, 0.0);
  gl_FragColor = vec4(ltFinish(ltAerial(col, vW)), 1.0);
`+tt+"}",ko=`
varying vec3 vW;
varying vec3 vN;
varying vec2 vUv;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,In=`
attribute vec3 aStart;
attribute vec4 aSeed;
attribute vec4 aCol;
attribute float aGround;
varying vec2 vUv;
varying vec4 vC;
varying float vA;
varying vec3 vW;
varying vec3 vN;
void main() {
  float t = uGust.z - aSeed.x * 4.0;
  float life = 7.5;
  vC = aCol; vUv = uv; vA = 0.0; vW = aStart; vN = vec3(0.0, 1.0, 0.0);
  if (t < 0.0 || t > life) { ${mo} return; }
  vec3 p = aStart;
  float sp = 0.7 + 0.6 * aSeed.y;
  p.xz += uWind.xy * (t * 1.5 + 0.1 * t * t) * sp;
  p.x += sin(t * 1.7 + aSeed.y * 20.0) * 0.45;
  p.z += cos(t * 1.3 + aSeed.y * 13.0) * 0.45;
  p.y -= t * (0.55 + 0.45 * aSeed.y);
  float landed = step(p.y, aGround + 0.02);
  p.y = max(p.y, aGround + 0.02);
  float fade = smoothstep(0.0, 0.3, t) * (1.0 - smoothstep(life - 1.6, life, t));
  float a1 = t * (2.0 + 3.0 * aSeed.y) * (1.0 - landed) + aSeed.y * 6.28;
  float a2 = t * (1.3 + 2.0 * aSeed.w) * (1.0 - landed) + aSeed.w * 3.0;
  vec3 ax = vec3(cos(a1), sin(a1) * cos(a2), sin(a1) * sin(a2));
  vec3 ay = normalize(cross(ax, vec3(sin(a2), cos(a2), 0.3)));
  ax = mix(ax, vec3(cos(a1), 0.0, sin(a1)), landed);
  ay = mix(ay, vec3(-sin(a1), 0.0, cos(a1)), landed);
  vec3 w = p + (ax * position.x + ay * position.y) * aSeed.z * fade;
  vN = normalize(cross(ax, ay) + vec3(0.0, 1e-3, 0.0));
  vA = fade;
  vW = w;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`,_n=`
uniform sampler2D uAtlas;
varying vec2 vUv;
varying vec4 vC;
varying float vA;
varying vec3 vW;
varying vec3 vN;
void main() {
  if (vA < 0.01) discard;
  float cell = floor(vC.a + 0.5);
  vec4 tx = texture2D(uAtlas, (vec2(mod(cell, 4.0), floor(cell / 4.0)) + clamp(vUv, 0.02, 0.98)) * 0.25);
  if (tx.a < 0.45) discard;
  vec3 alb = clamp(vC.rgb * tx.rgb * tx.rgb, vec3(0.0), vec3(0.8));
  vec3 n = ltSafeN(gl_FrontFacing ? vN : -vN);
  vec3 col = ltSurface(alb, n, vW, 0.9, 0.6, 0.03, 0.65);
  gl_FragColor = vec4(ltFinish(ltAerial(col, vW)), 1.0);
`+tt+"}",Wn=`
attribute vec3 aBPos;
attribute vec2 aBDir;
attribute float aBPh;
attribute vec3 aBCol;
varying vec2 vUv;
varying vec3 vC;
varying vec3 vW;
varying vec3 vN;
void main() {
  float flap = sin(uTime * 17.0 * aBDir.y + aBPh * 6.2831853) * 0.95 + 0.25;
  float sd = position.x < 0.0 ? -1.0 : 1.0;
  float ca = cos(flap);
  float sa = sin(flap);
  vec3 p = vec3(position.x * ca, abs(position.x) * sa, position.z);
  vec3 nl = vec3(-sd * sa, ca, 0.0);
  float cy = cos(aBDir.x);
  float sy = sin(aBDir.x);
  p = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);
  vN = vec3(nl.x * cy, nl.y, -nl.x * sy);
  vec3 w = aBPos + p;
  vUv = uv; vC = aBCol; vW = w;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`,Dn=`
varying vec2 vUv;
varying vec3 vC;
varying vec3 vW;
varying vec3 vN;
void main() {
  if (cmReveal(vW) < 0.5) discard;
  vec2 u = vUv * 2.0 - 1.0;
  float ax = abs(u.x);
  vec2 fw = vec2(ax - 0.42, u.y + 0.18) / vec2(0.52, 0.62);
  vec2 hw = vec2(ax - 0.36, u.y - 0.42) / vec2(0.4, 0.44);
  float m = max(1.0 - dot(fw, fw), 1.0 - dot(hw, hw));
  if (m < 0.0 || ax < 0.04) discard;
  vec3 alb = vC;
  float tipD = length(vec2(ax - 0.78, u.y + 0.62));
  alb = mix(alb, vec3(0.05, 0.05, 0.055), (1.0 - smoothstep(0.16, 0.24, tipD)) * 0.9);
  float spot = length(vec2(ax - 0.5, u.y + 0.12));
  alb = mix(alb, vec3(0.06, 0.06, 0.065), (1.0 - smoothstep(0.06, 0.09, spot)) * 0.85);
  alb = mix(alb * 0.85, alb, smoothstep(0.04, 0.2, ax));
  vec3 n = ltSafeN(gl_FrontFacing ? vN : -vN);
  vec3 col = ltSurface(alb, n, vW, 1.0, 0.55, 0.04, 0.7);
  gl_FragColor = vec4(ltFinish(ltAerial(col, vW)), 1.0);
`+tt+"}",Tn=`
uniform vec4 uSteam;
varying vec2 vUv;
varying float vK;
varying vec3 vW;
void main() {
  float i = float(gl_InstanceID);
  float k = fract(uTime * 0.35 + i / 3.0);
  vec3 c = uSteam.xyz + vec3(0.05 * sin(uTime * 1.3 + i * 2.0), k * 0.45, 0.04 * cos(uTime + i));
  c.xz += uWind.xy * k * k * 0.12;
  float s = 0.1 + k * 0.22;
  vec4 mv = viewMatrix * vec4(c, 1.0);
  mv.xy += position.xy * s;
  vUv = uv; vK = k; vW = c;
  gl_Position = projectionMatrix * mv;
}`,En=`
uniform vec4 uSteam;
varying vec2 vUv;
varying float vK;
varying vec3 vW;
void main() {
  vec2 u = vUv * 2.0 - 1.0;
  float r = dot(u, u);
  float n = cmNoise(vUv * 5.0 + vec2(0.0, -uTime * 0.6 + vK * 3.0));
  float a = exp(-r * 3.0) * (0.55 + 0.6 * n) * 0.05 * uSteam.w * sin(vK * 3.14159) * smoothstep(0.85, 1.0, uEntrance);
  a = clamp(a, 0.0, 0.3);
  if (a < 0.002) discard;
  vec3 col = ltAmbient(vec3(0.0, 1.0, 0.0), vW, 1.0) * 0.9 + uLtSunCol * 0.25 * ltDapple(vW);
  gl_FragColor = vec4(ltFinish(ltAerial(col, vW)), a);
`+tt+"}",Vn=`
varying vec3 vW;
varying vec3 vN;
varying vec2 vUv;
void main() {
  vec2 p = vW.xz;
  float r1 = cmNoise(p * vec2(0.08, 0.5) + vec2(uTime * 0.05, 0.0));
  float r2 = cmNoise(p * vec2(0.3, 1.8) - vec2(uTime * 0.11, 0.0));
  vec3 n = ltSafeN(vec3((r1 - 0.5) * 0.06 + (r2 - 0.5) * 0.04, 1.0, (r2 - 0.5) * 0.1));
  vec3 v = ltSafeN(cameraPosition - vW);
  float fr = 0.02 + 0.98 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
  vec3 sky = ltSky(reflect(-v, n));
  vec3 deep = vec3(0.035, 0.05, 0.05);
  vec3 col = mix(deep * (ltAmbient(n, vW, 1.0) + uLtSunCol * 0.3), sky, clamp(fr * 0.85 + 0.12, 0.0, 1.0));
  float gl = pow(max(dot(reflect(-uLtSunDir, n), v), 0.0), 220.0) * 2.0;
  col += uLtSunCol * gl;
  gl_FragColor = vec4(ltFinish(ltAerial(cmSafe(col), vW)), 1.0);
`+tt+"}",Un=`
attribute vec3 aCol;
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vC = aCol;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Rn=`
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
void main() {
  if (cmReveal(vW) < 0.5) discard;
  float t = cmFbm(vW.xz * 0.045);
  float fields = smoothstep(0.45, 0.6, cmNoise(vW.xz * vec2(0.012, 0.03) + 4.0));
  vec3 alb = vC * (0.65 + 0.55 * t);
  alb = mix(alb, vC * vec3(1.3, 1.2, 0.8), fields * 0.4);
  vec3 col = ltSurface(clamp(alb, vec3(0.0), vec3(0.5)), ltSafeN(vN), vW, 0.9, 1.0, 0.0, 0.0);
  gl_FragColor = vec4(ltFinish(ltAerial(col, vW)), 1.0);
`+tt+"}",J0=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];async function qn(e){const{THREE:t,layout:o,shared:c}=e,x=new t.Group;x.name="vetheuil-land";const i=o.groundH,b=()=>e.yieldFrame(),l=[],G={value:new t.Vector3(o.VIEW_POS[0],o.VIEW_POS[1],o.VIEW_POS[2])},S=s=>new t.Vector3(s[0],s[1],s[2]),p=s=>o.lin3(s),R=(s,n,r=!1)=>(s.name=n,r&&(s.userData.ltCaster=!0),x.add(s),s),I=await Mn(t,e.random(21001),b);l.push(I);const T=(s,n,r)=>st(t,e,{uniforms:{uAtlas:{value:I},uLodEye:G,uLod:{value:new t.Vector3(s.near,s.minF,s.cut)},uLodMax:{value:2.4},uTrans:{value:n},uCut:{value:r}},vertexShader:An,fragmentShader:Sn,side:t.DoubleSide}),f=T(Mt.cards,.6,.42),h=T(Mt.cards,.45,.4),d=T(Mt.far,.3,.38),M=st(t,e,{uniforms:{uLodEye:G,uLod:{value:new t.Vector3(Mt.grass.near,Mt.grass.minF,Mt.grass.cut)},uLodMax:{value:2}},vertexShader:zn,fragmentShader:Nn,side:t.DoubleSide}),g=st(t,e,{uniforms:{uSoil:{value:S(J0(p(o.GC.soil),.55))},uLitter:{value:S(J0(p("#8a7a52"),.6))}},vertexShader:Ln,fragmentShader:Cn});g.polygonOffset=!0,g.polygonOffsetFactor=1,g.polygonOffsetUnits=1;const F={uOld:{value:[p("#5a5568"),p("#6f6678"),p("#55607e"),p("#9b9a86")].map(s=>S(J0(s,.85)))},uSun:{value:[p("#c0582a"),p("#d9783a"),p("#9a3a22"),p("#6d5a7a")].map(s=>S(J0(s,.82)))}},D=st(t,e,{uniforms:F,vertexShader:kn,fragmentShader:Fn}),$=st(t,e,{vertexShader:On,fragmentShader:Bn,vertexColors:!0,side:t.DoubleSide});{const s=o.axisCoords(...o.TERRAIN_AXES.x),n=o.axisCoords(...o.TERRAIN_AXES.z),r=s.length,A=n.length,q=r*A,O=new Float32Array(q*3),f0=new Float32Array(q*3),v0=new Float32Array(q*4);for(let p0=0;p0<A;p0++){for(let B0=0;B0<r;B0++){const D0=p0*r+B0,T0=s[B0],F0=n[p0],P0=o.groundColor(T0,F0),q0=Math.abs(T0);O[D0*3]=T0,O[D0*3+1]=qt(o.terrainMeshY(T0,F0)),O[D0*3+2]=F0,f0[D0*3]=P0[0],f0[D0*3+1]=P0[1],f0[D0*3+2]=P0[2];const K0=Math.max(Zt(20.8,23,q0),Zt(-21.5,-23.5,F0))*(1-Zt(24.6,25.4,F0)),I0=q0<24&&F0>-24&&F0<27;v0[D0*4]=I0?o.bedMask(T0,F0):0,v0[D0*4+1]=I0?o.gravelMask(T0,F0):0,v0[D0*4+2]=K0,v0[D0*4+3]=0}p0%48===47&&await b()}const m0=new Uint32Array((r-1)*(A-1)*6);let h0=0;for(let p0=0;p0<A-1;p0++)for(let B0=0;B0<r-1;B0++){const D0=p0*r+B0,T0=D0+1,F0=D0+r,P0=F0+1;m0[h0++]=D0,m0[h0++]=F0,m0[h0++]=T0,m0[h0++]=T0,m0[h0++]=F0,m0[h0++]=P0}const M0=new t.BufferGeometry;M0.setAttribute("position",new t.BufferAttribute(O,3)),M0.setAttribute("aCol",new t.BufferAttribute(f0,3)),M0.setAttribute("aMask",new t.BufferAttribute(v0,4)),M0.setIndex(new t.BufferAttribute(m0,1)),M0.computeVertexNormals(),M0.computeBoundingSphere();const b0=R(new t.Mesh(M0,g),"vetheuil-ground");b0.frustumCulled=!1,b0.renderOrder=-1}await b();const e0=e.random(21002),_=[],E=[],z=(s,n)=>({aBk:[s,e0(),Math.min(1,n),0]}),P=(s,n,r)=>[s[0]+(n[0]-s[0])*r,s[1]+(n[1]-s[1])*r,s[2]+(n[2]-s[2])*r],s0=(s,n,r,A,q,O,f0)=>{const v0=He(t,r,A,q,O,f0,0,1,.6);return s.push({geo:v0.geo,consts:z(n,A/.6)}),v0};for(const s of o.TREE_DEFS){const n=s.bark==="sun",r=n?E:_,A=n?1:0,q=s.r0>.3,O=He(t,s.trunk,s.r0,s.r1,q?48:36,q?18:10,s.flare||0,n?.9:1.4,q?1.4:.6);r.push({geo:O.geo,consts:z(A,s.r0/.6)});for(const m0 of s.branches||[])s0(r,A,m0.pts,m0.r0,m0.r1,18,n?6:8);const f0=s.r1,v0=[...s.trunk.slice(Math.floor(s.trunk.length/2)),...(s.branches||[]).flatMap(m0=>m0.pts.slice(1))];for(const m0 of s.crowns){let h0=v0[0],M0=1e9;for(const p0 of v0){const B0=Math.hypot(p0[0]-m0.c[0],(p0[1]-m0.c[1])*1.5,p0[2]-m0.c[2]);B0<M0&&(M0=B0,h0=p0)}const b0=Math.max(3,Math.min(7,Math.round(m0.n/900)));for(let p0=0;p0<b0;p0++){const B0=p0/b0*Math.PI*2+e0()*.8,D0=.25+e0()*.5,T0=[m0.c[0]+Math.cos(B0)*m0.r[0]*(.45+.35*e0()),m0.c[1]+m0.r[1]*(D0-.2),m0.c[2]+Math.sin(B0)*m0.r[2]*(.45+.35*e0())],F0=h0,P0=P(F0,T0,.5);P0[1]+=.35+e0()*.5;const q0=Math.min(f0*.75,.05+m0.r[0]*.022),K0=s0(r,A,[F0,P0,T0],q0,q0*.3,12,n?5:6);for(let I0=0;I0<2;I0++){const V0=K0.curve.getPointAt(.55+I0*.25),et=Math.PI*2*e0(),oe=[V0.x+Math.cos(et)*m0.r[0]*.35,V0.y+.3+e0()*.6,V0.z+Math.sin(et)*m0.r[2]*.35];s0(r,A,[[V0.x,V0.y,V0.z],P([V0.x,V0.y,V0.z],oe,.5),oe],q0*.35,q0*.1,5,4)}}}}await b();const j=(s,n,r,A,q,O)=>{const f0=He(t,r,A,q,O,6,.3,1.4,.3);_.push({geo:f0.geo,consts:z(2,.5)})};for(const[s,n,r,,A]of o.WOOD_RING){const q=i(s,n);j(s,n,[[s,q-.3,n],[s+(e0()-.5)*.4,q+r*.6,n+(e0()-.5)*.4],[s+(e0()-.5)*.6,q+r+A*.5,n]],.3,.14,5)}for(const[s,n]of o.VALLEY_TREES){const r=i(s,n);j(s,n,[[s,r-.3,n],[s,r+1.2,n],[s,r+2.4,n]],.25,.15,2)}for(const[s,n]of o.POPLAR_ROW){const r=i(s,n);j(s,n,[[s,r-.3,n],[s,r+1,n],[s,r+2,n]],.25,.15,2)}R(new t.Mesh(Ge(t,_,["aBk"]),D),"vetheuil-bark",!0),R(new t.Mesh(Ge(t,E,["aBk"]),D),"vetheuil-slender-trunks",!0),await b();const i0=[["aOff",4],["aDim",4],["aCol",4],["aNrm",4]],o0=qe(i0,12,3),J=qe(i0,12,3),v=qe(i0,64,3),n0=o.SUN_DIR,K=Math.PI*2,l0=o.PAL,W=[[1,1,1],[1.16,1.1,.78],[.84,.95,1.12],[.94,.92,.84],[1.06,1.08,.9],[.8,.9,1.02]],d0=[[1.45,1,.55],[.78,.9,1.3],[1.25,.85,.5]],Z=s=>l0[s].map(n=>J0(p(n),s==="white"?.88:1)),u0={red:Z("red"),pink:Z("pink"),orange:Z("orange"),white:Z("white"),yellow:Z("yellow"),blue:Z("blue"),violet:Z("violet")},_0=(s,n,r=.12)=>[s[0]*(1+(n()-.5)*r),s[1]*(1+(n()-.5)*r),s[2]*(1+(n()-.5)*r)],U0=(s,n,r,A,q,O,f0,v0,m0,h0,M0,b0,p0)=>s.push([r,A,q,n(),O,f0,v0,m0,h0[0],h0[1],h0[2],M0,b0[0],b0[1],b0[2],p0]),O0=(s,n,r,A,q,O)=>{const f0=O||[0,0,0];return[n+(s()-.5)*q+f0[0],r+(s()-.5)*q+f0[1],A+(s()-.5)*q+f0[2]]};function R0(s,n,r,A,q,O,f0,v0,m0,h0){const M0=h0.size||.5,b0=h0.sway==null?1:h0.sway,p0=h0.cells||Ze,B0=h0.tints||W;for(let D0=0;D0<m0;D0++){const T0=n()*2-1,F0=n()*K,P0=Math.sqrt(1-T0*T0),q0=P0*Math.cos(F0),K0=P0*Math.sin(F0);let I0=T0;I0<-.55&&n()<.6&&(I0=-I0*.4);const V0=.5+.5*Math.pow(n(),.6),et=.86+.28*o.vnoise(r+q0*3.1,q+K0*3.1+I0*2.3),oe=r+q0*O*V0*et,Ee=A+I0*f0*V0*et+(h0.lift||0),ga=q+K0*v0*V0*et,Ma=Zt(.5,1,V0);let yo=(.42+.58*(.5+.5*I0)*(.45+.55*Ma))*(h0.ao||1);n()<(h0.gaps||.18)&&(yo*=.6);let Ve=_0(it(n,B0),n,.14);n()<(h0.accent||.035)&&(Ve=it(n,d0)),h0.dark&&(Ve=J0(Ve,h0.dark));const bo=M0*(.65+.7*n());U0(s,n,oe,Ee,ga,bo*(h0.w||1),bo*(h0.h||1.15),n()*K,b0*(.45+.55*V0),Ve,it(n,p0),O0(n,q0,I0+(h0.up||0),K0,h0.jit||.9,h0.bias),yo)}}function Z0(s,n,r,A,q,O,f0,v0,m0,h0,M0,b0={}){for(let p0=0;p0<m0;p0++){const B0=.15+n()*.85,D0=n()*K,T0=Math.sqrt(1-B0*B0);let F0=T0*Math.cos(D0),P0=B0,q0=T0*Math.sin(D0);if(n()<.6){F0+=n0[0]*.6,q0+=n0[2]*.6;const et=Math.hypot(F0,P0,q0);F0/=et,P0/=et,q0/=et}const K0=.92+.12*n(),I0=(b0.size||.13)*(.7+.6*n()),V0=Math.floor(n()*h0.length)%h0.length;U0(s,n,r+F0*O*K0,A+P0*f0*K0,q+q0*v0*K0,I0,I0,n()*K,b0.sway==null?.7:b0.sway,_0(it(n,h0[V0]),n),M0[V0%M0.length],O0(n,F0,P0+.3,q0,.6,b0.bias),.75+.25*P0)}}const ot=e.random(21003),mt={old:[0,1],over:[2,0],slender1:[3],slender2:[3],slender3:[3],second:[1]};for(const s of o.TREE_DEFS)for(const n of s.crowns)R0(o0,ot,n.c[0],n.c[1],n.c[2],n.r[0],n.r[1],n.r[2],Math.round(n.n*be.crown),{size:n.size*.95,gaps:n.gaps||.18,sway:1,accent:.045,cells:mt[s.id]||[0,1,2]});await b();const x0=e.random(21004),Pt={rose:{leaf:[se],fc:()=>[x0()<.5?u0.pink:u0.red],cells:[ne],fr:.55},geranium:{leaf:[ze,Se],fc:()=>[u0.red],cells:[no],fr:.7},nasturtium:{leaf:[ze],fc:()=>[u0.orange,u0.yellow],cells:[ro],fr:.6},white:{leaf:[Se,Ze[1]],fc:()=>[u0.white],cells:[Ye],fr:.5},mixed:{leaf:[Ze[1],se],fc:()=>[u0.red,u0.pink,u0.white,u0.orange],cells:[ne,no,Ye,ro],fr:.6},fern:{leaf:[fa],fc:()=>[u0.white],cells:[Ye],fr:.05},hedge:{leaf:[Se],fc:null,fr:0}};function At(s,n,r,A,q){const O=Pt[q],f0=i(s,n),v0=f0+A*.5,m0=q==="hedge",h0=q==="fern",M0=Math.round((14+r*r*A*70)*1.5*be.shrub);R0(J,x0,s,v0,n,r,A*.5,r*(.8+x0()*.4),m0?Math.round(170*be.shrub):M0,{size:m0?.42:.24+r*.1,gaps:.12,sway:m0?.35:.55,cells:O.leaf,w:h0?.75:1,h:h0?1.7:1.15,up:h0?.9:0,dark:m0?.82:0}),O.fc&&Z0(J,x0,s,v0,n,r*1.02,A*.52,r,Math.round(M0*O.fr*.55),O.fc(),O.cells,{size:.09+r*.05})}const _t=s=>{const n=x0();let r=0;for(const[A,q]of s)if(r+=q,n<=r)return A;return s[s.length-1][0]};for(let s=-17.5;s<=17.5;s+=.95){for(let n=-16.4;n<=6.8;n+=.95){const r=s+(x0()-.5)*.7,A=n+(x0()-.5)*.7,q=x0(),O=x0();if(o.bedMask(r,A)<.55||o.gravelMask(r,A)>.3||o.nearTrunk(r,A,.5)||r>o.SHED.x0-.6&&r<o.SHED.x1+.6&&A<o.SHED.z1+.6)continue;let f0,v0,m0;A<-2.9&&A>-6.7?(f0=_t([["geranium",.35],["rose",.25],["nasturtium",.2],["mixed",.2]]),v0=.45+q*.35,m0=.55+O*.45):A<=-7.4?(f0=_t([["rose",.4],["mixed",.3],["white",.15],["geranium",.15]]),v0=.5+q*.35,m0=.7+O*.6):r>0?(f0=_t([["rose",.5],["mixed",.3],["white",.2]]),v0=.55+q*.35,m0=.8+O*.5):(f0=_t([["fern",.6],["white",.2],["geranium",.2]]),v0=.5+q*.4,m0=.5+O*.5),At(r,A,v0,m0,f0)}Math.round((s+17.5)/.95)%8===7&&await b()}for(let s=-21;s<=24;s+=1.5)At(21.8+(x0()-.5)*.5,s,1.1+x0()*.3,2.2+x0()*.6,"hedge"),s>4&&At(-21.8+(x0()-.5)*.5,s,1.1+x0()*.3,2.2+x0()*.6,"hedge");for(let s=-20;s<=21;s+=1.5)s>-5.5&&s<12.8||At(s,-22.7+(x0()-.5)*.4,1.1+x0()*.3,2.3+x0()*.5,"hedge");await b();const Oe=(s,n)=>{const r=i(s,n),A=1.4+x0()*.8,q=it(x0,[u0.pink,u0.red,u0.white,u0.violet,u0.pink]);R0(J,x0,s,r+.35,n,.38,.3,.38,26,{size:.26,cells:[ze],sway:.4});for(let O=0;O<22;O++){const f0=O/21,v0=r+.6+f0*A,m0=x0()*K,h0=.05+(1-f0)*.06,M0=.15*(1-f0*.55),b0=Math.cos(m0),p0=Math.sin(m0);U0(J,x0,s+b0*h0,v0,n+p0*h0,M0,M0,x0()*K,.9+f0*.6,_0(it(x0,q),x0),ua,[b0+n0[0]*.8,.25,p0+n0[2]*.8],.85),O%3===0&&U0(J,x0,s-b0*.1,v0-.05,n-p0*.1,.16,.16,x0()*K,.8,_0(it(x0,W),x0),ze,[-b0,.4,-p0],.7)}};for(const s of[-1,1])for(let n=2.2;n<12;n+=1.25+x0()*.6)Oe(s*n,-15.6-x0()*.4);for(let s=o.SHED.x0+.6;s<o.SHED.x1-.4;s+=1+x0()*.5)Oe(s,o.SHED.z1+.55);const Be=o.stairSteps().steps;for(let s=0;s<Be.length;s+=2){const n=Be[s];for(const r of[-1,1]){const A=r*(o.STAIR_HW+.14),q=(n.zf+n.zb)/2,O=n.y+.6+x0()*.4;R0(J,x0,A,O,q,.22,.32,.4,22,{size:.17,sway:.5,cells:[se]}),Z0(J,x0,A,O,q,.24,.32,.4,7,[x0()<.6?u0.red:u0.pink],[ne],{size:.1})}}const Xt=o.HOUSE.z1;R0(J,x0,-2.9,5.7,Xt+.22,1.5,1.8,.22,260,{size:.21,sway:.4,cells:[se],bias:[0,0,1.2]}),Z0(J,x0,-2.9,5.7,Xt+.24,1.5,1.8,.24,90,[u0.pink],[ne],{size:.12,bias:[0,0,1]}),R0(J,x0,11.2,6,Xt+.25,.6,2.2,.3,160,{size:.22,sway:.4,cells:[Ze[1],Se],bias:[0,0,1],dark:.85});for(let s=-20;s<3;s+=3.2+x0()*2){const n=i(-21,s);R0(J,x0,-20.95,n+1.5,s,.25,.9,1,75,{size:.2,sway:.4,cells:[se],bias:[1.2,0,0]}),Z0(J,x0,-20.9,n+1.5,s,.28,.9,1,24,[x0()<.5?u0.pink:u0.red],[ne],{size:.11,bias:[1,0,0]})}for(let s=0;s<be.wild;s++){const n=(x0()-.5)*40,r=-2+x0()*26,A=x0();if(o.bedMask(n,r)>.3||o.gravelMask(n,r)>.2||o.nearTrunk(n,r,.3))continue;const q=A<.55?u0.white:A<.75?u0.yellow:A<.9?u0.blue:u0.red,O=.05+x0()*.045;U0(J,x0,n,i(n,r)+.07+x0()*.09,r,O,O,x0()*K,.6,_0(it(x0,q),x0),va,[(x0()-.5)*.6,1,(x0()-.5)*.6],.8)}await b();const $t=e.random(21005);for(const[s,n,r,A,q]of o.WOOD_RING){const O=i(s,n);R0(v,$t,s,O+r+q,n,A,q,A*(.85+$t()*.3),300,{size:1.25,gaps:.2,sway:.7,ao:.9,cells:[0,1,2]})}for(const[s,n,r,A,q]of o.VALLEY_TREES){const O=i(s,n);R0(v,$t,s,O+2.2+q,n,A,q,A,r?200:150,{size:1.6,gaps:.15,sway:.5,cells:r?[3]:[0,1,2]})}for(const[s,n]of o.POPLAR_ROW){const r=i(s,n);R0(v,$t,s,r+8,n,1.4,6.5,1.4,220,{size:1.4,gaps:.12,sway:.6,cells:[3]})}await b();const ht=new t.PlaneGeometry(1,1);l.push(ht);const yt=[],Qt=(s,n)=>{for(const r of s)yt.push(Object.assign(r,{p:n}));return s},ue=Qt(await o0.build(t,ht,f,"vetheuil-crowns",1.6,x,b),Mt.cards),St=Qt(await J.build(t,ht,h,"vetheuil-beds",1,x,b),Mt.cards),Pe=Qt(await v.build(t,ht,d,"vetheuil-woods",3,x,b),Mt.far);await b();const Y0=e.random(21006),Wt=(()=>{const s=[],n=[],r=[];for(let q=0;q<5;q++){const O=q/5*K+Y0()*.9,f0=.015+Y0()*.05,v0=Math.cos(O)*f0,m0=Math.sin(O)*f0,h0=O+(Y0()-.5)*1.2,M0=Math.cos(h0),b0=Math.sin(h0),p0=-b0,B0=M0,D0=.62+Y0()*.38,T0=.01+Y0()*.007,F0=.03+Y0()*.05,P0=s.length/3,q0=M0*.9,K0=b0*.9,I0=Math.hypot(q0,.45,K0),V0=(et,oe)=>{const Ee=T0*(1-et*.6)*oe;s.push(v0+M0*F0*et*et+p0*Ee,et*D0,m0+b0*F0*et*et+B0*Ee),n.push(q0/I0,.45/I0,K0/I0)};V0(0,-1),V0(0,1),V0(.5,-1),V0(.5,1),V0(1,0),r.push(P0,P0+1,P0+2,P0+1,P0+3,P0+2,P0+2,P0+3,P0+4)}const A=new t.BufferGeometry;return A.setAttribute("position",new t.Float32BufferAttribute(s,3)),A.setAttribute("normal",new t.Float32BufferAttribute(n,3)),A.setIndex(r),A})();l.push(Wt);const Dt=qe([["aOff",4],["aDim",4],["aCol",4]],9,3);{const s=1/Math.sqrt(be.grass);let n=0;for(let r=-20.5;r<=20.5;r+=s){for(let A=-21;A<=24.6;A+=s){const q=r+(Y0()-.5)*s*.9,O=A+(Y0()-.5)*s*.9,f0=Y0(),v0=Math.abs(q);if(O<-2.6&&O>-16.4&&v0<16.5&&f0>.22||O<=-16.4&&f0>.45||Math.abs(O-o.WALL_Z)<.35&&v0<16.6||v0<o.STAIR_HW+.3&&O<o.STAIR_Z0+.2&&O>o.STAIR_Z1||o.inHouse(q,O)||o.nearTrunk(q,O,.02)||o.bedMask(q,O)>.35||o.gravelMask(q,O)>.25)continue;const m0=o.groundColor(q,O),h0=1.05+Y0()*.35,M0=Y0(),p0=(Y0()<.12?1:0)?[1.5,1.15,1.2]:M0<.3?[.85,1,1.25]:[1,1,1];Dt.push([q,i(q,O)-.01,O,Y0(),.12+Y0()*.2+(O<-16.4?.08:0),.8+Y0()*.7,Y0()*K,M0,m0[0]*h0*p0[0],m0[1]*h0*p0[1],m0[2]*h0*p0[2],Y0()*K])}++n%14===0&&await b()}}const Tt=Qt(await Dt.build(t,Wt,M,"vetheuil-grass",.6,x,b),Mt.grass);await b();const X0=e.random(21007);let ve;{const n=new Float32Array(2160),r=new Float32Array(720*4),A=new Float32Array(720*4),q=new Float32Array(720),O=o.TREE_DEFS.filter(h0=>["old","over","slender1","right"].includes(h0.id)).flatMap(h0=>h0.crowns),f0=o.WIND0;for(let h0=0;h0<720;h0++){let M0,b0,p0,B0,D0;const T0=h0<446.4;if(T0){const I0=O[Math.floor(X0()*O.length)%O.length];M0=I0.c[0]+(X0()-.5)*I0.r[0]*1.6,b0=I0.c[1]-I0.r[1]*.4+X0()*I0.r[1],p0=I0.c[2]+(X0()-.5)*I0.r[2]*1.6,B0=X0()<.6?[1.5,1.35,.8]:it(X0,W),D0=co}else M0=-8+X0()*18,p0=-6+X0()*10,b0=i(M0,p0)+.6+X0()*1.4,B0=it(X0,X0()<.6?u0.pink:u0.red),D0=ma;const F0=.55+.45*X0(),P0=X0(),q0=Math.max(.5,(b0-i(M0,p0))/(.55+.45*P0)),K0=(q0*1.5+.1*q0*q0)*(.7+.6*P0);n.set([M0,b0,p0],h0*3),r.set([X0(),P0,(T0?.1:.055)*(.7+.6*X0()),F0],h0*4),A.set([B0[0],B0[1],B0[2],D0],h0*4),q[h0]=i(M0+f0[0]*K0,p0+f0[1]*K0)}const v0=new t.InstancedBufferGeometry;v0.index=ht.index,v0.setAttribute("position",ht.attributes.position),v0.setAttribute("uv",ht.attributes.uv),v0.setAttribute("aStart",new t.InstancedBufferAttribute(n,3)),v0.setAttribute("aSeed",new t.InstancedBufferAttribute(r,4)),v0.setAttribute("aCol",new t.InstancedBufferAttribute(A,4)),v0.setAttribute("aGround",new t.InstancedBufferAttribute(q,1)),v0.instanceCount=720;const m0=st(t,e,{uniforms:{uAtlas:{value:I}},vertexShader:In,fragmentShader:_n,side:t.DoubleSide});ve=R(new t.Mesh(v0,m0),"vetheuil-petals"),ve.frustumCulled=!1}const dt=e.random(21008),k0=o.BF_N,j0=[],Et=new Float32Array(k0*3),zt=new Float32Array(k0*2),at=new Float32Array(k0),Ie=new Float32Array(k0*3);let z0,Jt;{const s=[],n=[],r=[];for(const O of[-1,1]){const f0=s.length/3;for(const[v0,m0]of[[.004,-.06],[.075,-.06],[.075,.06],[.004,.06]])s.push(O*v0,0,m0),n.push(.5+O*v0/.15,.5-m0/.14);r.push(f0,f0+1,f0+2,f0,f0+2,f0+3)}const A=new t.InstancedBufferGeometry;A.setAttribute("position",new t.Float32BufferAttribute(s,3)),A.setAttribute("uv",new t.Float32BufferAttribute(n,2)),A.setIndex(r),z0=new t.InstancedBufferAttribute(Et,3),Jt=new t.InstancedBufferAttribute(zt,2),z0.setUsage(t.DynamicDrawUsage),Jt.setUsage(t.DynamicDrawUsage),A.setAttribute("aBPos",z0),A.setAttribute("aBDir",Jt),A.setAttribute("aBPh",new t.InstancedBufferAttribute(at,1)),A.setAttribute("aBCol",new t.InstancedBufferAttribute(Ie,3)),A.instanceCount=k0;for(let O=0;O<k0;O++){const[f0,v0]=o.BF_HOMES[O],m0=dt()<.75?J0(p("#f4f1e6"),.86):J0(p("#efe08a"),.86);Ie.set(m0,O*3),at[O]=dt(),zt[O*2+1]=.85+dt()*.3,j0.push({home:[f0,i(f0,v0)+1,v0],a:[.31+dt()*.2,.47+dt()*.2,.27+dt()*.2],p:[dt()*K,dt()*K,dt()*K],pos:[f0,1,v0],prev:[f0,1,v0],yaw:0,fly:null})}const q=st(t,e,{vertexShader:Wn,fragmentShader:Dn,side:t.DoubleSide});R(new t.Mesh(A,q),"vetheuil-butterflies").frustumCulled=!1}await b();const Q0=o.PROP_PAL,L0=s=>p(s),N0={paint:[.5,.06,0],wood:[.78,.03,1],wicker:[.85,.02,2],straw:[.9,.02,3],cloth:[.95,.02,4],iron:[.55,.12,5],glaze:[.16,.5,6],zinc:[.4,.35,7]},bt=new t.Matrix4,Nt=new t.Quaternion,me=new t.Euler,Lt=new t.Vector3,_e=new t.Vector3,G0=(s,n=0,r=0,A=0,q=0,O=0,f0=0,v0=1,m0=1,h0=1)=>s.applyMatrix4(bt.compose(Lt.set(n,r,A),Nt.setFromEuler(me.set(q,O,f0)),_e.set(v0,m0,h0))),C0=(s,n,r,A,q=0)=>(s.push({geo:n,col:r,consts:{aMat:[A[0],A[1],A[2],q]}}),n),Ot=(s,n,r,...A)=>G0(new t.BoxGeometry(s,n,r),...A),nt=(s,n,r,A,...q)=>G0(new t.CylinderGeometry(s,n,r,A),...q),wt=(s,n,r,A,q)=>He(t,s,n,r,A,q,0,1,0).geo,It=(s,n,r,A,q)=>{for(const O of s)G0(O.geo,n,r,A,0,q,0)},pt=[],te=i(o.BENCH.x,o.BENCH.z),he=i(o.TEA.x,o.TEA.z),Vt=i(o.EASEL.x,o.EASEL.z),We=i(o.CAN.x,o.CAN.z),gt=i(o.LIE.x,o.LIE.z);{const s=[],n=J0(L0(Q0.benchA),.9),r=J0(L0(Q0.benchB),.9),A=L0(Q0.iron);for(let O=0;O<4;O++)C0(s,Ot(1.7,.035,.085,0,.45,-.18+O*.12),O%2?n:r,N0.paint,O);for(let O=0;O<3;O++)C0(s,Ot(1.7,.085,.03,0,.62+O*.14,.25+O*.025,-.18,0,0),O%2?r:n,N0.paint,5+O);for(const O of[-.78,.78])C0(s,wt([[O,0,-.24],[O,.2,-.2],[O,.43,-.17]],.028,.024,6,6),A,N0.iron),C0(s,wt([[O,0,.26],[O,.22,.2],[O,.44,.2],[O,.7,.27],[O,.98,.32]],.028,.022,12,6),A,N0.iron),C0(s,wt([[O*1.04,.44,-.24],[O*1.05,.64,-.2],[O*1.05,.66,.05],[O*1.04,.62,.24]],.022,.02,10,6),A,N0.iron),C0(s,Ot(.06,.035,.5,O*1.045,.675,0),r,N0.paint,9),C0(s,G0(new t.TorusGeometry(.05,.012,6,14),O,.12,-.18,0,Math.PI/2,0),A,N0.iron);const q=new t.LatheGeometry([[0,.1],[.1,.098],[.112,.06],[.118,.015],[.16,.01],[.235,0],[.252,-.008],[.246,.004]].map(([O,f0])=>new t.Vector2(O,f0)),28);C0(s,G0(q,.42,.475,-.06,.06,.4,.04),L0(Q0.straw).map(O=>O*.85),N0.straw),C0(s,G0(new t.CylinderGeometry(.119,.12,.028,28,1,!0),.42,.506,-.06,.06,0,.04),L0(Q0.ribbon),N0.cloth),C0(s,Ot(.05,.012,.22,.55,.47,.06,0,.5,.1),L0(Q0.ribbon),N0.cloth),It(s,o.BENCH.x,te,o.BENCH.z,o.BENCH_YAW),pt.push(...s)}{const s=[],n=o.TEA.x,r=he,A=o.TEA.z,q=J0(L0(Q0.white),.86),O=J0(L0(Q0.cloth),.9),f0=L0(Q0.iron),v0=L0(Q0.wicker),m0=L0(Q0.blueCup);C0(s,nt(.55,.55,.03,40,n,r+.745,A),q,N0.cloth);const h0=new t.CylinderGeometry(.585,.66,.28,64,5,!0),M0=h0.attributes.position;for(let b0=0;b0<M0.count;b0++){const p0=M0.getX(b0),B0=M0.getY(b0),D0=M0.getZ(b0),T0=Math.atan2(D0,p0),F0=Ft((.14-B0)/.28),P0=1+F0*(.035*Math.sin(T0*13)+.02*Math.sin(T0*29+1.3));M0.setXYZ(b0,p0*P0,B0-F0*F0*.02*(1+Math.sin(T0*13)),D0*P0)}h0.computeVertexNormals(),C0(s,G0(h0,n,r+.6,A),O,N0.cloth,1),C0(s,nt(.04,.055,.6,12,n,r+.3,A),f0,N0.iron);for(let b0=0;b0<3;b0++){const p0=b0/3*K;C0(s,wt([[n,r+.12,A],[n+Math.cos(p0)*.18,r+.05,A+Math.sin(p0)*.18],[n+Math.cos(p0)*.3,r+.01,A+Math.sin(p0)*.3]],.025,.02,6,6),f0,N0.iron)}for(const b0 of o.TEA_CHAIRS){const p0=[],B0=n+Math.cos(b0)*.95,D0=A+Math.sin(b0)*.95,T0=-b0-Math.PI/2;C0(p0,nt(.25,.24,.06,20,0,.45,0),v0,N0.wicker,b0),C0(p0,G0(new t.CylinderGeometry(.27,.25,.5,20,1,!0,Math.PI*.15,Math.PI*.7),0,.73,.02,-.1,Math.PI,0),v0,N0.wicker,b0+1),C0(p0,G0(new t.TorusGeometry(.27,.018,6,20,Math.PI*.75),0,.98,.02,Math.PI/2,0,Math.PI*.125),v0,N0.wicker);for(const[F0,P0]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])C0(p0,nt(.018,.016,.45,6,F0,.225,P0,P0*.2,0,-F0*.2),v0,N0.wicker);b0===o.TEA_CHAIRS[0]&&C0(p0,wt([[-.2,.98,.04],[0,1,.1],[.12,.8,.18],[.16,.55,.2]],.018,.016,12,4),J0(L0(Q0.ribbon),.9),N0.cloth),It(p0,B0,r,D0,T0),s.push(...p0)}C0(s,G0(new t.SphereGeometry(.09,20,14),n+.12,r+.84,A-.05,0,0,0,1,.85,1),q,N0.glaze),C0(s,wt([[n+.19,r+.82,A-.05],[n+.25,r+.86,A-.05],[n+.27,r+.92,A-.05]],.016,.009,6,8),q,N0.glaze),C0(s,G0(new t.TorusGeometry(.05,.01,6,14,Math.PI*1.2),n+.04,r+.85,A-.05,0,0,Math.PI*.4),q,N0.glaze),C0(s,nt(.035,.04,.025,14,n+.12,r+.92,A-.05),m0,N0.glaze),C0(s,G0(new t.SphereGeometry(.012,8,6),n+.12,r+.94,A-.05),q,N0.glaze);for(const[b0,p0]of[[-.22,.12],[.05,.28]])C0(s,nt(.07,.06,.012,20,n+b0,r+.766,A+p0),q,N0.glaze),C0(s,G0(new t.CylinderGeometry(.042,.03,.055,18,1,!0),n+b0,r+.8,A+p0),q,N0.glaze),C0(s,G0(new t.TorusGeometry(.042,.004,4,18),n+b0,r+.827,A+p0,Math.PI/2,0,0),m0,N0.glaze),C0(s,G0(new t.TorusGeometry(.018,.005,4,10),n+b0+.045,r+.8,A+p0,0,0,0),q,N0.glaze),C0(s,nt(.039,.039,.003,14,n+b0,r+.818,A+p0),J0(L0("#6a4a2a"),.5),N0.glaze);C0(s,G0(new t.SphereGeometry(.05,14,10,0,K,0,Math.PI*.6),n-.18,r+.8,A-.2,Math.PI,0,0),q,N0.glaze),pt.push(...s)}let de;{const s=[],n=o.EASEL.x,r=Vt,A=o.EASEL.z,q=L0(Q0.wood),O=(M0,b0)=>C0(s,wt([M0,[(M0[0]+b0[0])/2,(M0[1]+b0[1])/2,(M0[2]+b0[2])/2],b0],.022,.017,2,6),q,N0.wood,M0[0]);O([n-.34,r,A-.12],[n-.1,r+1.85,A+.02]),O([n+.34,r,A-.12],[n+.1,r+1.85,A+.02]),O([n,r,A+.62],[n,r+1.72,A+.05]),C0(s,Ot(.82,.03,.07,n,r+.95,A-.04,-.1,0,0),q,N0.wood,2),C0(s,Ot(.2,.05,.05,n,r+1.72,A-0),q,N0.wood,3);const f0=o.STOOL[0],v0=o.STOOL[1];C0(s,nt(.17,.17,.04,20,f0,r+.46,v0),q,N0.wood,4);for(let M0=0;M0<3;M0++){const b0=M0/3*K;O([f0+Math.cos(b0)*.15,r,v0+Math.sin(b0)*.15],[f0+Math.cos(b0)*.1,r+.45,v0+Math.sin(b0)*.1])}C0(s,nt(.16,.16,.01,24,f0,r+.487,v0,0,.4,0,1.3,1,1),L0("#b48a5a"),N0.wood,5),["#e8e0c8","#d75a34","#2b4aa2","#c8cf63","#3e5f3a","#e57f2e","#8a6fb0"].forEach((M0,b0)=>{const p0=b0/7*K*.8+.3;C0(s,G0(new t.SphereGeometry(.022,10,6),f0+Math.cos(p0)*.13,r+.495,v0+Math.sin(p0)*.09,0,0,0,1,.35,1),J0(L0(M0),.8),N0.glaze)}),C0(s,wt([[f0-.05,r+.5,v0+.02],[f0+.1,r+.505,v0+.06],[f0+.24,r+.5,v0+.1]],.005,.003,4,5),L0("#7a5a3a"),N0.wood);const m0=new t.Matrix4().compose(Lt.set(n,r+1.33,A-.03),Nt.setFromEuler(me.set(-.1,0,0)),_e.set(1,1,1));C0(s,new t.BoxGeometry(.92,.694,.025).applyMatrix4(m0),J0(L0(Q0.linen),.8),N0.cloth,6),pt.push(...s);const h0=st(t,e,{uniforms:{uEasel:{value:o.EASEL_IDLE}},vertexShader:ko,fragmentShader:Pn});de=R(new t.Mesh(new t.PlaneGeometry(.9,.674).applyMatrix4(new t.Matrix4().makeTranslation(0,0,.0135)).applyMatrix4(m0),h0),"vetheuil-easel-canvas",!0)}{const s=[],n=L0(Q0.zinc),r=J0(L0("#7c8684"),.9);C0(s,nt(.12,.13,.26,28,0,.13,0),n,N0.zinc,1),C0(s,G0(new t.TorusGeometry(.122,.008,6,28),0,.26,0,Math.PI/2,0,0),r,N0.zinc),C0(s,G0(new t.TorusGeometry(.131,.007,6,28),0,.005,0,Math.PI/2,0,0),r,N0.zinc),C0(s,wt([[.1,.06,0],[.24,.18,0],[.36,.32,0]],.022,.014,8,8),n,N0.zinc,2),C0(s,nt(.035,.015,.04,14,.375,.335,0,0,0,-.75),r,N0.zinc),C0(s,G0(new t.TorusGeometry(.11,.012,6,18,Math.PI),-.02,.27,0,0,Math.PI/2,0),r,N0.zinc),It(s,o.CAN.x,We,o.CAN.z,o.CAN_YAW),pt.push(...s)}R(new t.Mesh(Ge(t,pt,["aMat"]),$),"vetheuil-props",!0);const pe=R(new t.Mesh(Ge(t,[{geo:new t.TorusGeometry(o.HOOP_R,.016,8,56),col:L0(Q0.hoop),consts:{aMat:[N0.wood[0],N0.wood[1],N0.wood[2],3]}}],["aMat"]),$),"vetheuil-hoop",!0),De={value:new t.Vector4(o.TEA.x+.24,he+.95,o.TEA.z-.05,1)};{const s=new t.InstancedBufferGeometry;s.index=ht.index,s.setAttribute("position",ht.attributes.position),s.setAttribute("uv",ht.attributes.uv),s.instanceCount=o.STEAM.n;const n=st(t,e,{uniforms:{uSteam:De},vertexShader:Tn,fragmentShader:En,transparent:!0,depthWrite:!1});R(new t.Mesh(s,n),"vetheuil-steam").frustumCulled=!1}await b();{const s=R(new t.Mesh(new t.PlaneGeometry(o.RIVER.w,o.RIVER.d,1,1).rotateX(-Math.PI/2).translate(0,o.RIVER_Y,o.RIVER.z),st(t,e,{vertexShader:ko,fragmentShader:Vn})),"vetheuil-seine");s.frustumCulled=!1;const n=[],r=[],A=[];o.FAR_HILLS.forEach(([O,f0,v0,m0],h0)=>{const b0=n.length/3,p0=J0(p(m0),.62);for(let B0=0;B0<=360;B0++){const D0=B0/360*o.TAU,T0=Math.cos(D0),F0=Math.sin(D0),P0=o.fbm(T0*2.2+h0*7.1+10,F0*2.2+h0*3.3+10,4),q0=o.fbm(T0*9+h0,F0*9-h0,3),K0=f0+v0*(.35+.9*P0)+2.5*(q0-.5)*(1+h0*.5);n.push(T0*O,f0-6,40+F0*O,T0*(O+14),(f0-6+K0)*.5+v0*.12,40+F0*(O+14),T0*(O+25),K0,40+F0*(O+25));for(let I0=0;I0<3;I0++)r.push(p0[0],p0[1],p0[2]);if(B0){const I0=b0+B0*3;for(let V0=0;V0<2;V0++)A.push(I0-3+V0,I0+V0,I0-2+V0,I0-2+V0,I0+V0,I0+1+V0)}}});const q=new t.BufferGeometry;q.setAttribute("position",new t.Float32BufferAttribute(n,3)),q.setAttribute("aCol",new t.Float32BufferAttribute(r,3)),q.setIndex(A),q.computeVertexNormals(),R(new t.Mesh(q,st(t,e,{vertexShader:Un,fragmentShader:Rn,side:t.DoubleSide})),"vetheuil-hills").frustumCulled=!1}const Ct={x:o.HOOP0.x,z:o.HOOP0.z,yaw:o.HOOP0.yaw,lean:o.HOOP0.lean,spin:0,mode:"rest",t0:0,dir:[.15,.99],x0:0,z0:0,D:0,fallLean:0,rolls:0};let a=0;function u(){const s=Ct,n=i(s.x,s.z),r=s.lean;pe.position.set(s.x,n+Math.max(.018,o.HOOP_R*Math.cos(r)+.016*Math.sin(r)),s.z),pe.rotation.set(r,s.yaw,-s.spin,"YXZ")}u();const L={id:"vetheuil-hoop",label:"滚铁环",radius:1.7,position:[Ct.x,i(Ct.x,Ct.z)+.4,Ct.z],use(){return m()}};function m(){const s=Ct;if(s.mode==="roll")return"铁环还在滚呢。";const n=s.rolls%2===0;s.dir=n?[.15,.99]:[-.15,-.99];const r=Math.hypot(s.dir[0],s.dir[1]);return s.dir=[s.dir[0]/r,s.dir[1]/r],s.x0=s.x,s.z0=s.z,s.D=n?7.6:Math.max(2,Math.hypot(s.x- -1.4,s.z- -1.6)-.6),s.yaw=Math.atan2(-s.dir[1],s.dir[0]),s.lean=0,s.mode="roll",s.t0=a,s.rolls++,n?"你用木棍一拨，铁环骨碌碌滚下了草坪——一百多年前，莫奈的孩子们也这样玩。":"铁环又滚了回去，停在台阶脚下。"}function y(s){const n=Ct;if(n.mode==="roll"){const r=2.4+n.D*.35,A=o.clamp01((a-n.t0)/r),q=n.D*(1-(1-A)*(1-A));n.x=n.x0+n.dir[0]*q,n.z=n.z0+n.dir[1]*q,n.spin=q/o.HOOP_R,n.lean=.05*Math.sin((a-n.t0)*7)*A,A>=1&&(n.mode="fall",n.t0=a,n.fallLean=n.lean)}else if(n.mode==="fall"){const r=o.clamp01((a-n.t0)/.9),A=r*r;n.lean=o.lerp(n.fallLean,Math.PI/2,A)-(r>.7?.08*Math.sin((r-.7)/.3*Math.PI):0),r>=1&&(n.mode="lying",n.lean=Math.PI/2)}(n.mode!=="rest"||s===0)&&u(),L.position[0]=n.x,L.position[1]=i(n.x,n.z)+.4,L.position[2]=n.z}const Y=[0,0,0],U=(s,n,r,A,q)=>{const O=1-A;for(let f0=0;f0<3;f0++)q[f0]=O*O*s[f0]+2*O*A*n[f0]+A*A*r[f0];return q};function a0(s,n,r){return r[0]=s.home[0]+Math.sin(n*s.a[0]+s.p[0])*1.3+Math.sin(n*1.9+s.p[1])*.25,r[1]=s.home[1]+Math.sin(n*s.a[1]+s.p[1])*.4+Math.sin(n*6.3+s.p[2])*.06,r[2]=s.home[2]+Math.cos(n*s.a[2]+s.p[2])*1.3+Math.cos(n*1.7+s.p[0])*.25,r}let X=c.events.faience;function r0(){const s=c.events.faience;if(s!==X&&(X=s,Number.isFinite(s)&&s>-1e8))for(let n=0;n<k0;n++){const r=o.butterflyFlight(n,s);r&&(j0[n].fly=r)}for(let n=0;n<k0;n++){const r=j0[n];if(a0(r,a,r.pos),r.fly){const O=(a-r.fly.t0)/r.fly.dur;if(O>=0&&O<1)U(r.fly.from,r.fly.via,r.fly.to,o.smooth(0,1,O),Y),r.pos[0]=Y[0]+Math.sin(a*5.1+n)*.12,r.pos[1]=Y[1]+Math.sin(a*6.7+n*2)*.08,r.pos[2]=Y[2];else if(O>=1&&O<1.8){const f0=o.smooth(1,1.8,O);for(let v0=0;v0<3;v0++)r.pos[v0]=o.lerp(r.fly.to[v0],r.pos[v0],f0)}else(O>=1.8||O<-50)&&(r.fly=null)}const A=r.pos[0]-r.prev[0],q=r.pos[2]-r.prev[2];if(A*A+q*q>1e-8){let O=Math.atan2(-A,-q)-r.yaw;O=Math.atan2(Math.sin(O),Math.cos(O)),r.yaw+=O*.25}r.prev[0]=r.pos[0],r.prev[1]=r.pos[1],r.prev[2]=r.pos[2],Et[n*3]=qt(r.pos[0]),Et[n*3+1]=qt(r.pos[1],1),Et[n*3+2]=qt(r.pos[2]),zt[n*2]=qt(r.yaw)}z0.needsUpdate=!0,Jt.needsUpdate=!0}const B=new t.Vector3;let w=0,k=0;function C(s){const n=s||c.state.camera;n&&n.matrixWorld?B.setFromMatrixPosition(n.matrixWorld):B.set(o.VIEW_POS[0],o.VIEW_POS[1],o.VIEW_POS[2]),(!Number.isFinite(B.x)||!Number.isFinite(B.y)||!Number.isFinite(B.z))&&B.set(o.VIEW_POS[0],o.VIEW_POS[1],o.VIEW_POS[2]),G.value.copy(B),w=0,k=0;for(const r of yt){const A=r.box,q=Math.max(A[0]-B.x,0,B.x-A[3]),O=Math.max(A[1]-B.y,0,B.y-A[4]),f0=Math.max(A[2]-B.z,0,B.z-A[5]),v0=wn(Math.hypot(q,O,f0),r.p),m0=v0>0?Math.min(r.n,Math.ceil(r.n*v0)+1):0;r.mesh.geometry.instanceCount=m0,r.mesh.visible=m0>0,m0>0&&(w+=m0*r.tris,k++)}}const V=[{id:"vetheuil-breeze",label:"唤来一阵夏风",position:[-2.6,8.6,-1.5],focus:()=>o.breezeFocus(c.state.clock-c.events.breeze),run(){return c.events.breeze=c.state.clock,"一阵夏风穿过树冠，满地光斑跟着奔跑，叶片和玫瑰花瓣打着旋落下来。"}}],Q=s=>{const n=s&&s.player&&s.player.position,r=n&&n.length>=3?[Number(n[0]),Number(n[1]),Number(n[2])]:null;return r&&r.every(Number.isFinite)?r:null},N=(s,n,r)=>s?[o.lerp(s[0],n[0],r),o.lerp(s[1],n[1],r),o.lerp(s[2],n[2],r)]:n,[H,y0]=o.BENCH_FWD,c0=o.BENCH,A0=o.LIE,W0=de.material.uniforms.uEasel;let E0=0,ft=0,Ut=0,ee=-1e3,xe=o.EASEL_IDLE,ho=-1e3;const ba=[{id:"vetheuil-bench",label:"在树下长椅坐一会儿",radius:2,position:[c0.x,te+.7,c0.z],use(s){const n=Q(s);let r=0;const A=[c0.x-H*.06,te+1.14,c0.z-y0*.06];return{hint:"坐在长椅上 · 看光斑在台阶上游走 · F 起身",update(q){return r+=so(q),{eye:N(n,[A[0],A[1]+.005*Math.sin(r*1.4),A[2]],o.smooth(0,.9,r)),yaw:o.BENCH_YAW,pitch:.07}},exit(){return{feet:[c0.x+H*1,c0.z+y0*1]}}}}},{id:"vetheuil-lie",label:"躺在树荫里",radius:1.8,position:[A0.x,gt+.4,A0.z],use(s){const n=Q(s);let r=0;return{hint:"躺在草地上 · 看叶隙里漏下来的光 · F 起身",update(A){r+=so(A);const q=o.smooth(0,1.2,r);return{eye:N(n,[A0.x,gt+.32+.006*Math.sin(r*1.1),A0.z],q),yaw:.15*Math.sin(r*.05),pitch:o.lerp(0,1.05,q)}},exit(){return{feet:[A0.x,A0.z+.9]}}}}},{id:"vetheuil-easel",label:"看看画架上的画",radius:1.9,position:[o.EASEL.x,Vt+1.2,o.EASEL.z+.85],use(){return E0++,xe=W0.value,ee=a,E0===1?"画布上，一笔一笔落下的，正是眼前这座花园——你此刻站的地方，就是莫奈支起画架的位置。":"颜料还没干。退后一步，画里的光和眼前的光是同一束。"}},{id:"vetheuil-tea",label:"在茶桌边歇脚",radius:2,position:[o.TEA.x,he+.8,o.TEA.z],use(){return ft++,ho=a,ft===1?"茶还温着，杯沿有一圈淡淡的唇印，椅背上搭着一条蓝色的丝带。":"茶壶里又冒起一缕热气，树影在白桌布上轻轻晃。"}},{id:"vetheuil-can",label:"提起浇水壶",radius:1.6,position:[o.CAN.x,We+.3,o.CAN.z],use(){return Ut++,c.events.bloom=c.state.clock,Ut===1?"你给墙头的天竺葵浇了水，一朵朵红花在叶间张开，瓷盆的釉面闪了一下。":"水珠顺着叶尖滚落，花又开得满了一些。"}},L],Te=o.TRUNK_BLOCK.map(([s,n,r])=>({type:"circle",center:[s,n],radius:r}));Te.push({type:"box",min:o.BENCH_BOX.min.slice(),max:o.BENCH_BOX.max.slice(),top:te+.47}),Te.push({type:"circle",center:[o.TEA.x,o.TEA.z],radius:1.05}),Te.push({type:"circle",center:[o.EASEL.x,o.EASEL.z+.1],radius:.5}),c.anchors.hoop=L.position.slice();function po(s,n,r){a=Number.isFinite(s)?s:0;const A=Number.isFinite(n)?n:0;C(r),y(A);const q=c.anchors.hoop||(c.anchors.hoop=[0,0,0]);q[0]=L.position[0],q[1]=L.position[1],q[2]=L.position[2],W0.value=ee>-999?o.lerp(xe,o.EASEL_FULL,o.smooth(0,o.EASEL_T,a-ee)):o.EASEL_IDLE,De.value.w=1+2.5*(1-o.smooth(0,7,a-ho)),r0()}po(0,0,null);const xo=[];x.traverse(s=>{s.userData&&s.userData.ltCaster&&xo.push(s.name)});const wa={landCardChunks:ue.length+St.length+Pe.length,landGrassChunks:Tt.length,landCards:yt.filter(s=>s.p!==Mt.grass).reduce((s,n)=>s+n.n,0),landTufts:Tt.reduce((s,n)=>s+n.n,0),landViewTris:Math.round(w),landViewChunkDraws:k,landCasters:xo.length};return{group:x,heightAt:(s,n)=>o.heightAt(s,n),actions:V,interactables:ba,blockers:Te,hazards:[],details:[],stats:wa,update:po,setEntrance(){},setExploring(){},lodReport:()=>({tris:w,draws:k,eye:B.toArray()}),dispose(){vo(x,l)}}}const $0={albedo:.8,stoneMax:.6,weather:1,moss:1,bump:1,glazeEnv:.55,potWhite:.7,winGlow:.9,flash:.32,potSeg:48},t0={PLASTER:0,STONE:1,SLATE:2,TILE:3,ZINC:4,IRON:5,WOOD:6,GLASS:7,INTERIOR:8,VILLAGE:9,BRICK:10},vt=Math.PI*2,Gn=[[[1,0,0],[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]]],[[-1,0,0],[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]]],[[0,1,0],[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]]],[[0,-1,0],[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]],[[0,0,1],[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]],[[0,0,-1],[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]]],S0={PX:1,NX:2,PY:4,NY:8,PZ:16,NZ:32};function pa(e,t,o){let c=1/0,x=1/0,i=1/0,b=-1/0,l=-1/0,G=-1/0;for(let T=0;T<o.length;T+=3){const f=o[T],h=o[T+1],d=o[T+2];f<c&&(c=f),f>b&&(b=f),h<x&&(x=h),h>l&&(l=h),d<i&&(i=d),d>G&&(G=d)}b>=c||(c=x=i=0,b=l=G=0);const S=(c+b)/2,p=(x+l)/2,R=(i+G)/2;let I=0;for(let T=0;T<o.length;T+=3){const f=o[T]-S,h=o[T+1]-p,d=o[T+2]-R,M=f*f+h*h+d*d;M>I&&(I=M)}t.boundingBox=new e.Box3(new e.Vector3(c,x,i),new e.Vector3(b,l,G)),t.boundingSphere=new e.Sphere(new e.Vector3(S,p,R),Math.sqrt(I))}function ae(e){const t=[],o=[],c=[],x=[],i=[],b=[];let l=0,G=0;const S=new e.Vector3,p=new e.Vector3,R=new e.Matrix3,I=new e.Matrix4,T=new e.Quaternion,f=new e.Vector3,h=new e.Vector3,d=new e.Vector3,M=new e.Vector3,g=new e.Vector3,F=new e.Vector3(0,1,0),D=(_,E,z,P,s0,j,i0)=>(t.push(_,E,z),o.push(P,s0,j),c.push(i0.c[0],i0.c[1],i0.c[2]),x.push(i0.k,i0.r,i0.b,i0.a),b.push(G),l++),$=(_,E,z)=>{g.set(_,E,z).normalize(),Math.abs(g.y)<.9?d.crossVectors(g,F).normalize():d.set(1,0,0).cross(g).normalize(),M.crossVectors(g,d)},e0={get count(){return l},get tris(){return i.length/3},set seed(_){G=Number.isFinite(_)?_:0},get seed(){return G},xformFrom(_,E){R.getNormalMatrix(E);for(let z=_;z<l;z++)S.set(t[z*3],t[z*3+1],t[z*3+2]).applyMatrix4(E),t[z*3]=S.x,t[z*3+1]=S.y,t[z*3+2]=S.z,p.set(o[z*3],o[z*3+1],o[z*3+2]).applyMatrix3(R).normalize(),o[z*3]=p.x,o[z*3+1]=p.y,o[z*3+2]=p.z},vert:D,tri(_,E,z,P){const s0=E[0]-_[0],j=E[1]-_[1],i0=E[2]-_[2],o0=z[0]-_[0],J=z[1]-_[1],v=z[2]-_[2];let n0=j*v-i0*J,K=i0*o0-s0*v,l0=s0*J-j*o0;const W=Math.hypot(n0,K,l0)||1;n0/=W,K/=W,l0/=W;const d0=D(_[0],_[1],_[2],n0,K,l0,P);D(E[0],E[1],E[2],n0,K,l0,P),D(z[0],z[1],z[2],n0,K,l0,P),i.push(d0,d0+1,d0+2)},quad(_,E,z,P,s0,j){const i0=E[0]-_[0],o0=E[1]-_[1],J=E[2]-_[2],v=P[0]-_[0],n0=P[1]-_[1],K=P[2]-_[2];let l0=o0*K-J*n0,W=J*v-i0*K,d0=i0*n0-o0*v;if(j){if(l0*j[0]+W*j[1]+d0*j[2]<0){const u0=E;E=P,P=u0}l0=j[0],W=j[1],d0=j[2]}else{const u0=Math.hypot(l0,W,d0)||1;l0/=u0,W/=u0,d0/=u0}const Z=D(_[0],_[1],_[2],l0,W,d0,s0);D(E[0],E[1],E[2],l0,W,d0,s0),D(z[0],z[1],z[2],l0,W,d0,s0),D(P[0],P[1],P[2],l0,W,d0,s0),i.push(Z,Z+1,Z+2,Z,Z+2,Z+3)},box(_,E,z=0){R.getNormalMatrix(E);for(let P=0;P<6;P++){if(z&1<<P)continue;const[s0,j]=Gn[P];p.set(s0[0],s0[1],s0[2]).applyMatrix3(R).normalize();const i0=l;for(const o0 of j)S.set(o0[0]*.5,o0[1]*.5,o0[2]*.5).applyMatrix4(E),D(S.x,S.y,S.z,p.x,p.y,p.z,_);i.push(i0,i0+1,i0+2,i0,i0+2,i0+3)}},B(_,E,z,P,s0,j,i0,o0=0,J=0){T.setFromAxisAngle(F,o0),I.compose(f.set(s0,j,i0),T,h.set(E,z,P)),e0.box(_,I,J)},AB(_,E,z,P,s0,j,i0,o0=0){e0.B(_,Math.abs(s0-E),Math.abs(j-z),Math.abs(i0-P),(E+s0)/2,(z+j)/2,(P+i0)/2,0,o0)},beam(_,E,z,P,s0,j=0){g.set(z[0]-E[0],z[1]-E[1],z[2]-E[2]);const i0=g.length();i0<1e-6||(g.multiplyScalar(1/i0),Math.abs(g.y)>.95?M.set(1,0,0):M.set(0,1,0),d.crossVectors(M,g).normalize(),M.crossVectors(g,d),I.makeBasis(d,M,g),I.scale(h.set(P,s0,i0)),I.setPosition((E[0]+z[0])/2,(E[1]+z[1])/2,(E[2]+z[2])/2),e0.box(_,I,j))},cyl(_,E,z,P,s0,j,i0=!1){const o0=z[0]-E[0],J=z[1]-E[1],v=z[2]-E[2],n0=Math.hypot(o0,J,v);if(n0<1e-6)return;$(o0,J,v);const K=l,l0=(P-s0)/n0;for(let W=0;W<2;W++){const d0=W?z:E,Z=W?s0:P;for(let u0=0;u0<j;u0++){const _0=u0/j*vt,U0=Math.cos(_0),O0=Math.sin(_0),R0=d.x*U0+M.x*O0,Z0=d.y*U0+M.y*O0,ot=d.z*U0+M.z*O0;let mt=R0+g.x*l0,x0=Z0+g.y*l0,Pt=ot+g.z*l0;const At=Math.hypot(mt,x0,Pt)||1;D(d0[0]+R0*Z,d0[1]+Z0*Z,d0[2]+ot*Z,mt/At,x0/At,Pt/At,_)}}for(let W=0;W<j;W++){const d0=K+W,Z=K+(W+1)%j,u0=d0+j,_0=Z+j;i.push(d0,Z,_0,d0,_0,u0)}if(i0)for(const[W,d0,Z]of[[z,s0,1],[E,P,-1]]){if(d0<=1e-5)continue;const u0=D(W[0],W[1],W[2],g.x*Z,g.y*Z,g.z*Z,_);for(let _0=0;_0<j;_0++){const U0=_0/j*vt,O0=Math.cos(U0),R0=Math.sin(U0);D(W[0]+(d.x*O0+M.x*R0)*d0,W[1]+(d.y*O0+M.y*R0)*d0,W[2]+(d.z*O0+M.z*R0)*d0,g.x*Z,g.y*Z,g.z*Z,_)}for(let _0=0;_0<j;_0++){const U0=u0+1+_0,O0=u0+1+(_0+1)%j;Z>0?i.push(u0,U0,O0):i.push(u0,O0,U0)}}},tube(_,E,z,P){for(let s0=1;s0<E.length;s0++)e0.cyl(_,E[s0-1],E[s0],z,z,P,!1)},sphere(_,E,z,P,s0,j=1){const i0=l;for(let o0=0;o0<=s0;o0++){const J=o0/s0*Math.PI,v=Math.sin(J),n0=Math.cos(J);for(let K=0;K<=P;K++){const l0=K/P*vt,W=v*Math.cos(l0),d0=v*Math.sin(l0),Z=Math.hypot(W,n0/j,d0)||1;D(E[0]+W*z,E[1]+n0*z*j,E[2]+d0*z,W/Z,n0/j/Z,d0/Z,_)}}for(let o0=0;o0<s0;o0++)for(let J=0;J<P;J++){const v=i0+o0*(P+1)+J,n0=v+P+1;i.push(v,v+1,n0,v+1,n0+1,n0)}},torus(_,E,z,P,s0,j,i0,o0){const J=[i0[1]*o0[2]-i0[2]*o0[1],i0[2]*o0[0]-i0[0]*o0[2],i0[0]*o0[1]-i0[1]*o0[0]],v=l;for(let K=0;K<=s0;K++){const l0=K/s0*vt,W=Math.cos(l0),d0=Math.sin(l0),Z=[i0[0]*W+o0[0]*d0,i0[1]*W+o0[1]*d0,i0[2]*W+o0[2]*d0];for(let u0=0;u0<=j;u0++){const _0=u0/j*vt,U0=Math.cos(_0),O0=Math.sin(_0),R0=Z[0]*U0+J[0]*O0,Z0=Z[1]*U0+J[1]*O0,ot=Z[2]*U0+J[2]*O0;D(E[0]+Z[0]*z+R0*P,E[1]+Z[1]*z+Z0*P,E[2]+Z[2]*z+ot*P,R0,Z0,ot,_)}}const n0=j+1;for(let K=0;K<s0;K++)for(let l0=0;l0<j;l0++){const W=v+K*n0+l0,d0=W+n0;i.push(W,d0,W+1,d0,d0+1,W+1)}},extrudeX(_,E,z,P){let s0=0;for(let v=0;v<E.length;v++){const n0=E[v],K=E[(v+1)%E.length];s0+=n0[0]*K[1]-K[0]*n0[1]}const j=s0<0?E.slice().reverse():E,i0=j.length,o0=[];for(let v=0;v<i0;v++){const n0=j[v],K=j[(v+1)%i0],l0=K[0]-n0[0],W=K[1]-n0[1],d0=Math.hypot(l0,W)||1;o0.push([0,-l0/d0,W/d0])}const J=(v,n0)=>{if(!j[v][2])return o0[n0];const K=o0[(v-1+i0)%i0],l0=o0[v],W=Math.hypot(K[1]+l0[1],K[2]+l0[2])||1;return[0,(K[1]+l0[1])/W,(K[2]+l0[2])/W]};for(let v=0;v<i0;v++){const n0=(v+1)%i0,K=j[v],l0=j[n0],W=J(v,v),d0=J(n0,v),Z=l;D(z,K[1],K[0],0,W[1],W[2],_),D(P,K[1],K[0],0,W[1],W[2],_),D(P,l0[1],l0[0],0,d0[1],d0[2],_),D(z,l0[1],l0[0],0,d0[1],d0[2],_),i.push(Z,Z+1,Z+2,Z,Z+2,Z+3)}},pyr(_,E,z,P,s0,j,i0,o0=0){const J=Math.cos(o0),v=Math.sin(o0),n0=(u0,_0)=>[s0+u0*J+_0*v,j,i0-u0*v+_0*J],K=n0(-E/2,P/2),l0=n0(E/2,P/2),W=n0(E/2,-P/2),d0=n0(-E/2,-P/2),Z=[s0,j+z,i0];e0.tri(K,l0,Z,_),e0.tri(l0,W,Z,_),e0.tri(W,d0,Z,_),e0.tri(d0,K,Z,_)},build(){const _=new e.BufferGeometry;return _.setAttribute("position",new e.Float32BufferAttribute(t,3)),_.setAttribute("normal",new e.Float32BufferAttribute(o,3)),_.setAttribute("aCol",new e.Float32BufferAttribute(c,3)),_.setAttribute("aMat",new e.Float32BufferAttribute(x,4)),_.setAttribute("aSeed",new e.Float32BufferAttribute(b,1)),_.setIndex(l>65535?new e.Uint32BufferAttribute(i,1):new e.Uint16BufferAttribute(i,1)),pa(e,_,t),_}};return e0}const Hn=`attribute vec3 aCol;
attribute vec4 aMat;
attribute float aSeed;
varying vec3 vW;
varying vec3 vN;
varying vec3 vO;
varying vec3 vNo;
varying vec2 vUV;
varying vec3 vCol;
varying vec4 vMat;
void main() {
  mat4 mw = modelMatrix;
#ifdef USE_INSTANCING
  mw = modelMatrix * instanceMatrix;
#endif
  vec4 w = mw * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(mw) * normal);
  vO = position + vec3(aSeed * 13.7, aSeed * 3.1, aSeed * 7.9);
  vNo = normal;
  vec3 an = abs(normal);
  if (an.y >= an.x && an.y >= an.z) vUV = vO.xz;
  else if (an.x >= an.z) vUV = vO.zy;
  else vUV = vO.xy;
  vCol = aCol * (1.0 + (fract(aSeed * 7.31) - 0.5) * 0.14 * step(0.001, aSeed));
  vMat = aMat;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;function Zn(e){return`uniform vec3 uArWin;
uniform float uArDoor;
uniform vec4 uArK;
varying vec3 vW;
varying vec3 vN;
varying vec3 vO;
varying vec3 vNo;
varying vec2 vUV;
varying vec3 vCol;
varying vec4 vMat;
float arF3(vec2 p) { return cmNoise(p) * 0.57 + cmNoise(p * 2.13 + 5.2) * 0.29 + cmNoise(p * 4.41 - 3.7) * 0.14; }
vec3 arBump(vec3 N, vec3 p, float h) {
  vec3 dpx = dFdx(p);
  vec3 dpy = dFdy(p);
  float dhx = dFdx(h);
  float dhy = dFdy(h);
  vec3 r1 = cross(dpy, N);
  vec3 r2 = cross(N, dpx);
  float det = dot(dpx, r1);
  if (abs(det) < 1e-12) return N;
  vec3 g = sign(det) * (dhx * r1 + dhy * r2);
  vec3 n2 = abs(det) * N - g;
  float l = length(n2);
  return l > 1e-12 ? n2 / l : N;
}
vec3 arAshlar(vec2 uv, float ch) {
  float row = floor(uv.y / ch);
  float rh = cmHash12(vec2(row, 7.1));
  float len = ch * (1.7 + 1.5 * rh);
  float u = uv.x / len + rh * 3.7 + mod(row, 2.0) * 0.5;
  float fu = fract(u) * len;
  float fv = fract(uv.y / ch) * ch;
  float d = min(min(fu, len - fu), min(fv, ch - fv));
  return vec3(d, cmHash12(vec2(floor(u), row) + 3.3), row);
}
void main() {
  if (cmReveal(vW) < 0.5) discard;
  int kd = int(vMat.x + 0.5);
  vec3 N = normalize(vN);
  vec2 uv = vUV;
  vec3 alb = vCol;
  float rough = vMat.y;
  float spec = 0.04;
  float ao = 1.0;
  float h = 0.0;
  float hb = vW.y - vMat.z;
  float wea = uArK.x;
  float mos = uArK.y;
  float dist = length(cameraPosition - vW);
  bool lit = true;
  vec3 outc = vec3(0.0);
  if (kd == 0 || kd == 9) {
    float big = arF3(uv * 0.32 + vMat.w);
    float mid = cmNoise(uv * 2.7 + 1.3);
    float fin = cmNoise(uv * 31.0);
    alb *= 0.84 + 0.24 * big + 0.07 * mid;
    alb *= mix(vec3(1.0), vec3(0.94, 0.95, 1.05), smoothstep(0.55, 0.85, cmNoise(uv * 0.8 + 7.0)));
    float sm = arF3(uv * 0.9 + 3.1) + 0.22 * mid;
    float spall = smoothstep(0.71, 0.735, sm) * wea;
    float lip = (smoothstep(0.675, 0.71, sm) - smoothstep(0.71, 0.735, sm)) * wea;
    vec2 rq = uv * 5.5;
    float rs = cmNoise(rq);
    float rj = abs(cmNoise(rq * 1.7 + 4.0) - 0.5);
    vec3 rub = mix(vec3(0.3, 0.27, 0.22), vec3(0.47, 0.42, 0.34), rs) * (1.0 - 0.45 * (1.0 - smoothstep(0.02, 0.07, rj)));
    alb = mix(alb, rub, clamp(spall, 0.0, 1.0));
    ao *= 1.0 - 0.3 * clamp(lip, 0.0, 1.0);
    float st = smoothstep(0.55, 0.95, cmNoise(vec2(uv.x * 5.0, vW.y * 0.22))) * smoothstep(0.3, 0.8, cmNoise(vec2(uv.x * 0.9, 2.0)));
    alb *= 1.0 - 0.16 * st * wea * (1.0 - abs(N.y));
    float dmp = 1.0 - smoothstep(0.1, 0.65 + 0.35 * mid, hb);
    alb = mix(alb, alb * vec3(0.66, 0.68, 0.6), dmp * 0.75 * wea);
    float tq = (hb - 0.62 - 0.3 * mid) / 0.05;
    alb = mix(alb, vec3(0.5, 0.49, 0.45), exp(-tq * tq) * 0.22 * wea);
    alb = mix(alb, vec3(0.09, 0.13, 0.06), (1.0 - smoothstep(0.0, 0.28, hb)) * smoothstep(0.42, 0.68, cmNoise(uv * 3.3)) * 0.65 * mos);
    float cl = abs(cmNoise(uv * 1.6 + 11.0) - 0.5);
    float crack = (1.0 - smoothstep(0.0, 0.01, cl)) * smoothstep(0.55, 0.8, cmNoise(uv * 0.5 + 5.0)) * wea;
    alb *= 1.0 - 0.4 * crack;
    h = 0.0012 * fin + 0.002 * mid - 0.012 * spall + 0.004 * rs * spall - 0.0015 * crack;
    rough = 0.92;
    spec = 0.03;
    if (kd == 9 && abs(vNo.y) < 0.5 && hb > 0.4) {
      float cw = 2.3;
      float fu = fract(uv.x / cw + vMat.w * 0.37);
      float fl = floor(hb / 2.7);
      float fv = hb - fl * 2.7;
      float cid = cmHash12(vec2(floor(uv.x / cw + vMat.w * 0.37), fl) + vMat.w);
      float wx = abs(fu - 0.5) * cw;
      float win = step(wx, 0.42) * step(0.95, fv) * step(fv, 2.15) * step(0.2, cid);
      float door = (1.0 - step(0.5, fl)) * step(cid, 0.16) * step(wx, 0.5) * step(fv, 2.2);
      float shut = step(0.42, wx) * step(wx, 0.86) * step(0.95, fv) * step(fv, 2.15) * step(0.2, cid) * step(0.45, fract(vMat.w * 3.7));
      vec3 shc = mix(vec3(0.16, 0.22, 0.18), vec3(0.2, 0.24, 0.3), step(0.7, fract(vMat.w * 5.3)));
      alb = mix(alb, shc, shut);
      alb = mix(alb, vec3(0.045, 0.05, 0.065), max(win, door * 0.8));
      rough = mix(rough, 0.3, win);
      h *= 1.0 - win;
    }
  } else if (kd == 1) {
    float n1 = arF3(uv * 1.1 + vMat.z * 1.7);
    float n2 = cmNoise(uv * 8.0 + 2.0);
    float n3 = cmNoise(uv * 37.0);
    float joint = 0.0;
    float bid = 0.5;
    if (vMat.w > 0.01 && abs(vNo.y) < 0.6) {
      vec3 ab = arAshlar(uv, vMat.w);
      joint = 1.0 - smoothstep(0.004, 0.012, ab.x);
      bid = ab.y;
      h += 0.004 * smoothstep(0.0, 0.035, ab.x);
    } else if (vMat.w < -0.01) {
      float sl = -vMat.w;
      float f = fract(vO.x / sl) * sl;
      joint = 1.0 - smoothstep(0.002, 0.007, min(f, sl - f));
      bid = cmHash12(vec2(floor(vO.x / sl), 1.7));
    }
    alb *= (0.85 + 0.15 * bid) * (0.86 + 0.22 * n1) * (0.95 + 0.07 * n2);
    float pit = smoothstep(0.74, 0.92, n3);
    alb *= 1.0 - 0.22 * pit;
    float runs = smoothstep(0.55, 0.9, cmNoise(vec2(uv.x * 7.0, vW.y * 0.7)));
    alb *= 1.0 - 0.16 * runs * (1.0 - abs(N.y)) * wea;
    alb *= 1.0 - 0.18 * (1.0 - smoothstep(-0.9, 0.0, N.y)) * wea;
    float lc = smoothstep(0.63, 0.7, arF3(uv * 2.9 + 17.0)) * wea;
    vec3 lcc = mix(vec3(0.42, 0.43, 0.33), vec3(0.5, 0.42, 0.17), step(0.55, cmNoise(uv * 1.2 + 4.0)));
    alb = mix(alb, lcc, clamp(lc, 0.0, 1.0) * 0.5);
    float onSt = (1.0 - step(0.97, abs(vW.x))) * step(vW.z, -2.3) * step(-17.2, vW.z) * step(0.8, N.y) * step(vW.y, 4.05);
    float wear = onSt * (1.0 - smoothstep(0.2, 0.75, abs(vW.x + 0.08 * sin(vW.z * 0.7))));
    alb *= 1.0 + 0.07 * wear;
    rough = mix(rough, 0.55, wear);
    float side = onSt * smoothstep(0.62, 0.94, abs(vW.x));
    float mz = smoothstep(0.58, 0.8, arF3(uv * 2.3 + 9.0) + 0.45 * joint + 0.35 * (1.0 - smoothstep(0.0, 0.22, hb)) + 0.35 * side - 0.3 * wear);
    vec3 mc = mix(vec3(0.07, 0.11, 0.04), vec3(0.16, 0.2, 0.07), n2);
    alb = mix(alb, mc, mz * 0.8 * mos);
    alb = mix(alb, alb * 0.55, joint * 0.7);
    ao *= 1.0 - 0.35 * joint;
    h += 0.0015 * n2 + 0.0006 * n3 - 0.004 * joint - 0.0012 * pit + 0.0015 * mz;
    spec = 0.05 + 0.04 * wear;
  } else if (kd == 2 || kd == 3) {
    bool fz = abs(vNo.z) >= abs(vNo.x);
    float rc = fz ? vO.z : vO.x;
    float cc = fz ? vO.x : vO.z;
    float sg = fz ? sign(vNo.z) : sign(vNo.x);
    float rh = kd == 2 ? 0.085 : 0.3;
    float cwid = kd == 2 ? 0.23 : 0.17;
    float row = floor(rc / rh);
    float cu = cc / cwid + (kd == 2 ? 0.5 * mod(row, 2.0) : 0.0);
    float col = floor(cu);
    float id = cmHash12(vec2(col, row) + vMat.w);
    float fr = fract(rc / rh);
    float t = sg > 0.0 ? fr : 1.0 - fr;
    float fc = fract(cu);
    float n1 = arF3(vO.xz * 0.7 + 3.0);
    float lc = smoothstep(0.7, 0.76, cmNoise(vO.xz * 3.1 + id * 4.0)) * wea;
    float lsel = step(0.5, cmNoise(vO.xz * 0.7));
    float eave = 1.0 - smoothstep(0.0, 0.9 + 0.6 * n1, hb);
    if (kd == 2) {
      float vj = 1.0 - smoothstep(0.0, 0.018, min(fc, 1.0 - fc));
      alb *= (0.72 + 0.4 * id) * mix(vec3(1.0), vec3(1.05, 0.95, 1.08), step(0.7, cmHash12(vec2(col, row) + 2.1)));
      alb *= 0.65 + 0.35 * smoothstep(0.0, 0.22, t);
      alb *= 1.0 - 0.35 * vj;
      alb = mix(alb, vec3(0.55, 0.3, 0.08), lc * 0.6 * lsel);
      alb = mix(alb, vec3(0.36, 0.37, 0.3), lc * 0.4 * (1.0 - lsel));
      alb = mix(alb, vec3(0.08, 0.11, 0.05), smoothstep(0.5, 0.75, n1 + 0.35 * eave + 0.25 * vj) * 0.7 * mos);
      h = 0.006 * t + 0.002 * cmNoise(vO.xz * 20.0) - 0.002 * vj;
      rough = 0.48 + 0.25 * cmNoise(vO.xz * 2.0);
      spec = 0.12;
    } else {
      float barrel = sin(fc * 3.14159);
      alb *= (0.75 + 0.4 * id) * mix(vec3(1.0), vec3(0.85, 0.95, 0.9), step(0.75, cmHash12(vec2(row, col) + 5.0)));
      alb *= (0.7 + 0.3 * barrel) * (0.75 + 0.25 * smoothstep(0.0, 0.18, t));
      alb = mix(alb, vec3(0.42, 0.42, 0.33), lc * 0.45);
      alb = mix(alb, vec3(0.08, 0.11, 0.05), smoothstep(0.55, 0.8, n1 + 0.3 * (1.0 - barrel) + 0.2 * eave) * 0.6 * mos);
      h = 0.02 * barrel + 0.008 * t;
      rough = 0.75;
      spec = 0.05;
    }
  } else if (kd == 4) {
    float n1 = cmNoise(vec2(vO.x * 3.0 + vO.z * 3.0, vO.y * 9.0));
    float ox = smoothstep(0.5, 0.9, cmNoise(vec2((vO.x + vO.z) * 9.0, vO.y * 1.5)));
    alb *= 0.85 + 0.25 * n1;
    alb = mix(alb, vec3(0.5, 0.52, 0.52), ox * 0.35 * wea);
    rough = 0.42 + 0.2 * n1;
    spec = 0.22;
  } else if (kd == 5) {
    vec2 q = vec2(vO.x * 11.0 + vO.y * 7.0, vO.z * 11.0 - vO.y * 5.0);
    float rs = smoothstep(0.68, 0.82, arF3(q)) * wea;
    float chp = smoothstep(0.78, 0.84, cmNoise(q * 3.0));
    alb = mix(alb * (0.9 + 0.2 * cmNoise(q * 0.5)), vec3(0.17, 0.07, 0.03), clamp(rs, 0.0, 1.0) * 0.75);
    alb = mix(alb, vec3(0.08), chp * 0.5);
    rough = mix(0.45, 0.85, clamp(rs, 0.0, 1.0));
    spec = mix(0.2, 0.04, clamp(rs, 0.0, 1.0));
    h = 0.0008 * rs;
  } else if (kd == 6) {
    float ax = mod(vMat.w, 10.0);
    vec2 g = ax < 0.5 ? vec2(vO.x + vO.z, vO.y) : (ax < 1.5 ? vec2(vO.y + vO.z, vO.x) : vec2(vO.y + vO.x, vO.z));
    float gr = cmNoise(vec2(g.x * 70.0, g.y * 1.2)) * 0.6 + cmNoise(vec2(g.x * 210.0, g.y * 3.0)) * 0.4;
    float brush = cmNoise(vec2(g.x * 30.0, g.y * 6.0));
    vec3 bare = vec3(0.3, 0.28, 0.24) * (0.75 + 0.5 * gr);
    float chp = clamp(smoothstep(0.74, 0.78, arF3(vec2(g.x * 9.0, g.y * 4.0) + 3.0)) * wea, 0.0, 1.0);
    if (vMat.w >= 9.5) chp = 1.0;
    alb *= 0.9 + 0.12 * brush + 0.06 * gr;
    alb = mix(alb, bare, chp);
    alb = mix(alb, alb * 1.08 + 0.02, smoothstep(0.3, 1.0, N.y) * 0.4);
    rough = mix(0.5, 0.85, chp);
    spec = mix(0.12, 0.03, chp);
    h = 0.0004 * gr - 0.0008 * chp + 0.0003 * brush;
  } else if (kd == 7) {
    lit = false;
    vec3 V = normalize(cameraPosition - vW);
    float q5 = 1.0 - clamp(dot(N, V), 0.0, 1.0);
    float F = 0.04 + 0.96 * q5 * q5 * q5 * q5 * q5;
    vec2 wob = (vec2(cmNoise(vO.xy * 2.3 + vO.z), cmNoise(vO.xy * 2.3 + 7.0)) - 0.5) * 0.06;
    vec3 R = normalize(reflect(-V, N) + vec3(wob.x, wob.y, 0.0));
    float open = ltShadow(vW, N);
    vec3 env = ltSky(R) * mix(0.25, 0.85, open);
    env = mix(env, vec3(0.04, 0.06, 0.04), (1.0 - smoothstep(-0.05, 0.25, R.y)) * 0.8);
    vec3 room = vCol * 0.35;
    float glow = 0.0;
    if (vMat.w < 0.5) {
      float folds = 0.5 + 0.5 * sin(vO.x * 41.0 + 2.0 * sin(vO.y * 3.0));
      float lace = 0.5 + 0.5 * sin(vO.x * 260.0) * sin(vO.y * 260.0);
      float curtain = (0.55 + 0.45 * folds) * (0.8 + 0.2 * lace);
      room = mix(room, vec3(0.21, 0.2, 0.18), curtain * 0.5);
      glow = 0.6 + 0.4 * curtain;
    }
    vec3 c = ltSurface(room, N, vW, 1.0, 0.9, 0.0, 0.0) * 0.5 + uArWin * glow;
    float sp = pow(max(dot(R, ltSunDir()), 0.0), 300.0);
    outc = mix(c, env, F) + vec3(1.0, 0.92, 0.8) * sp * open * 1.2;
  } else if (kd == 8) {
    lit = false;
    float depth = clamp(${e.fx(e.HOUSE.z1)} - vW.z, 0.0, 6.0);
    vec3 a2 = alb;
    if (vMat.w > 0.5 && N.y > 0.5) {
      vec2 cq = floor(vW.xz / 0.3);
      a2 = mix(vec3(0.05), vec3(0.6, 0.58, 0.52), mod(cq.x + cq.y, 2.0)) * (0.85 + 0.3 * cmNoise(vW.xz * 4.0));
    }
    float k = exp(-depth * 0.55);
    vec3 l = vec3(0.035, 0.037, 0.04) + vec3(1.0, 0.78, 0.52) * (0.22 * uArDoor * k) + uArWin * 0.5 * k + vec3(0.85, 0.9, 1.0) * 0.25 * uArDoor * k;
    outc = a2 * l;
  } else if (kd == 10) {
    float ch = 0.075;
    float row = floor(uv.y / ch);
    float u = uv.x / 0.23 + 0.5 * mod(row, 2.0);
    float fu = fract(u) * 0.23;
    float fv = fract(uv.y / ch) * ch;
    float jt = 1.0 - smoothstep(0.004, 0.009, min(min(fu, 0.23 - fu), min(fv, ch - fv)));
    alb *= 0.75 + 0.4 * cmHash12(vec2(floor(u), row));
    alb = mix(alb, vec3(0.42, 0.4, 0.36), jt);
    alb *= 1.0 - 0.55 * smoothstep(vMat.z - 0.7, vMat.z, vW.y) * (0.6 + 0.4 * cmNoise(uv * 6.0));
    h = -0.004 * jt + 0.001 * cmNoise(uv * 30.0);
    rough = 0.85;
  }
  float fade = 1.0 - smoothstep(12.0, 45.0, dist);
  vec3 Nb = arBump(N, vW, h * 4.0 * uArK.z * fade);
  if (lit) {
    if (kd != 2 && kd != 3 && kd != 10) ao *= mix(0.62, 1.0, smoothstep(-0.05, 0.4, hb));
    alb = clamp(alb, vec3(0.0), vec3(0.8));
    outc = ltSurface(alb, Nb, vW, ao, clamp(rough, 0.05, 1.0), spec, 0.0);
  }
  gl_FragColor = vec4(ltFinish(ltAerial(outc, vW)), 1.0);
`+tt+"}"}const Yn=`attribute float aDelay;
attribute float aIdx;
varying vec3 vW;
varying vec3 vN;
varying vec3 vL;
varying float vD;
varying float vI;
void main() {
  mat4 mw = modelMatrix;
#ifdef USE_INSTANCING
  mw = modelMatrix * instanceMatrix;
#endif
  vec4 w = mw * vec4(position, 1.0);
  vW = w.xyz;
  vL = position;
  vD = aDelay;
  vI = aIdx;
  vN = normalize(mat3(mw) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,jn=`uniform vec3 uPotW;
uniform vec3 uPotB;
uniform vec3 uPotBis;
uniform vec4 uPotK;
varying vec3 vW;
varying vec3 vN;
varying vec3 vL;
varying float vD;
varying float vI;
float ptLine(float v, float c, float w) { return 1.0 - smoothstep(w, w + 0.0035, abs(v - c)); }
void main() {
  if (cmReveal(vW) < 0.5) discard;
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  float y = vL.y;
  float rr = length(vL.xz);
  float ph = atan(vL.z, vL.x + 1e-5);
  float u = ph * 0.15915494 + 0.5;
  float s = u * 2.08;
  float blue = 0.0;
  float tone = 0.75 + 0.45 * cmNoise(vec2(s * 30.0, y * 40.0) + vI * 3.1);
  float bands = ptLine(y, 0.047, 0.011) + ptLine(y, 0.178, 0.003) + ptLine(y, 0.19, 0.0025) + ptLine(y, 0.468, 0.0025) + ptLine(y, 0.48, 0.003) + ptLine(y, 0.612, 0.004);
  blue = max(blue, clamp(bands, 0.0, 1.0));
  if (y > 0.065 && y < 0.17) {
    vec2 cs = vec2(0.052, 0.026);
    vec2 g = vec2(s, y - 0.065) / cs;
    float row = floor(g.y);
    vec2 f = vec2(fract(g.x + 0.5 * mod(row, 2.0)) - 0.5, fract(g.y));
    float d1 = length(vec2(f.x, f.y) * vec2(1.0, 2.0));
    float d2 = length(vec2(f.x - sign(f.x) * 0.5, f.y - 0.5) * vec2(1.0, 2.0));
    float d = f.y > 0.5 ? min(d1, d2) : d1;
    float arcs = 1.0 - smoothstep(0.06, 0.14, abs(fract(d * 3.2) - 0.5));
    blue = max(blue, arcs * 0.85);
  }
  if (y > 0.195 && y < 0.462) {
    float sec = u * 4.0 + 0.125 + vI * 0.071;
    vec2 q = vec2((fract(sec) - 0.5) * 0.52, y - 0.326);
    float d = length(q);
    float a = atan(q.y, q.x + 1e-5);
    if (d < 0.135) {
      float pet = 0.064 + 0.024 * cos(a * 5.0 + vI);
      float flw = 1.0 - smoothstep(pet - 0.003, pet + 0.002, d);
      float eye = 1.0 - smoothstep(0.012, 0.016, d);
      float leaf = smoothstep(0.55, 0.6, cmNoise(q * 60.0 + vI)) * step(0.075, d);
      float ground = 1.0 - smoothstep(0.102, 0.106, d);
      float inner = ground * (1.0 - flw * (1.0 - eye)) * (1.0 - leaf * 0.7);
      inner = max(inner, flw * ptLine(fract(a * 0.7958 + 0.5) * pet, 0.5 * pet, 0.0012) * 0.8);
      float rings = ptLine(d, 0.114, 0.0022) + ptLine(d, 0.127, 0.0035);
      blue = max(blue, clamp(max(inner, rings), 0.0, 1.0));
    } else {
      vec2 sp = vec2(s * 14.0, y * 14.0);
      float br = cmNoise(sp + vec2(vI * 7.0, 0.0)) * 0.6 + cmNoise(sp * 2.7 + 3.0) * 0.4;
      float tend = 1.0 - smoothstep(0.012, 0.03, abs(cmNoise(sp * 0.8 + 11.0) - 0.5));
      float spray = smoothstep(0.62, 0.68, br) + tend * 0.75;
      blue = max(blue, clamp(spray, 0.0, 1.0) * smoothstep(0.135, 0.16, d) * (1.0 - smoothstep(0.455, 0.462, y)) * smoothstep(0.195, 0.205, y));
    }
  }
  if (y > 0.49 && y < 0.565) {
    float t = abs(fract(u * 22.0) - 0.5) * 2.0;
    float k = (y - 0.49) / 0.075;
    float lap = 1.0 - smoothstep(-0.03, 0.03, t - (1.0 - k) * 0.9);
    float edge = ptLine(t - (1.0 - k) * 0.9, -0.08, 0.025);
    blue = max(blue, max(lap * 0.9, edge));
  }
  vec3 alb = mix(uPotW, uPotB * tone, clamp(blue, 0.0, 1.0));
  alb *= 0.97 + 0.05 * cmNoise(vec2(s, y) * 9.0 + vI);
  float cr = abs(cmNoise(vec2(s, y) * 46.0 + vI * 5.0) - 0.5);
  float crk = (1.0 - smoothstep(0.0, 0.025, cr)) * smoothstep(0.45, 0.6, cmNoise(vec2(s, y) * 5.0 + 2.0)) * uPotK.z;
  alb *= 1.0 - 0.14 * crk;
  float rough = 0.1 + 0.08 * crk;
  float spec = 0.5;
  float foot = 1.0 - smoothstep(0.03, 0.036, y);
  alb = mix(alb, uPotBis * (0.85 + 0.3 * cmNoise(vec2(s, y) * 60.0)), foot);
  float grime = (1.0 - smoothstep(0.0, 0.14, y)) * (0.4 + 0.6 * cmNoise(vec2(s * 8.0, y * 3.0))) * uPotK.z;
  alb *= 1.0 - 0.3 * grime;
  rough = mix(rough, 0.85, max(foot, grime * 0.6));
  spec = mix(spec, 0.03, foot);
  bool soil = y > 0.565 && rr < 0.243 && N.y > 0.4;
  if (soil) {
    float pb = cmNoise(vL.xz * 90.0);
    alb = mix(vec3(0.055, 0.04, 0.028), vec3(0.13, 0.11, 0.09), smoothstep(0.7, 0.8, pb));
    rough = 1.0;
    spec = 0.02;
  }
  alb = clamp(alb, vec3(0.0), vec3(0.8));
  vec3 c = ltSurface(alb, N, vW, soil ? 0.55 : 1.0, rough, spec, 0.0);
  if (!soil) {
    vec3 V = normalize(cameraPosition - vW);
    float nv = clamp(dot(N, V), 0.0, 1.0);
    float q5 = 1.0 - nv;
    float F = 0.04 + 0.96 * q5 * q5 * q5 * q5 * q5;
    vec3 R = reflect(-V, N);
    vec3 env = ltSky(R);
    env = mix(env, vec3(0.05, 0.07, 0.04), 1.0 - smoothstep(-0.1, 0.2, R.y));
    float cv = ltCover(vW);
    c += env * F * uPotK.x * (1.0 - foot) * mix(1.0, 0.35, cv);
    float T = uBloom.x - vD;
    float gx = (T - 0.35) / 0.22;
    float gy = (T - 1.3) / 0.7;
    float g = exp(-gx * gx) + 0.3 * exp(-gy * gy);
    float sw = (y - (T - 0.05) * 0.75) / 0.045;
    float glint = exp(-sw * sw) * step(0.0, T) * (1.0 - smoothstep(0.8, 1.2, T)) * (0.4 + 0.6 * F);
    c += vec3(0.30, 0.44, 0.9) * (g + glint * 0.8) * uPotK.y * (1.0 - foot);
  }
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`+tt+"}",Kn=`attribute vec3 aCol;
attribute vec4 aFl;
attribute vec3 aCen;
attribute vec2 aUV;
attribute float aDelay;
attribute float aIdx;
varying vec3 vW;
varying vec3 vN;
varying vec3 vCol;
varying vec4 vFl;
varying vec2 vUV;
varying float vUp;
varying float vI;
void main() {
  float up = cmBloom(aDelay);
  float bt = uBloom.x - aDelay;
  float bounce = 0.12 * sin(clamp(bt, 0.0, 3.1416)) * up;
  vec3 p = position;
  if (aFl.x > 0.5 && aFl.x < 1.5) p = aCen + (p - aCen) * (mix(0.5, 1.0, up) + bounce);
  else if (aFl.x < 0.5) p = aCen + (p - aCen) * (mix(0.92, 1.0, up) + bounce * 0.3);
  mat4 mw = modelMatrix;
#ifdef USE_INSTANCING
  mw = modelMatrix * instanceMatrix;
#endif
  vec4 w = mw * vec4(p, 1.0);
  float hgt = clamp((p.y - 0.6) * 2.2, 0.0, 1.0);
  w.xz += cmWindPush(w.xyz, aFl.w + aIdx * 0.137, 0.55) * hgt;
  vW = w.xyz;
  vN = normalize(mat3(mw) * normal);
  vCol = aCol;
  vFl = aFl;
  vUV = aUV;
  vUp = up;
  vI = aIdx;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Xn=`uniform vec3 uFlRed;
uniform vec3 uFlPink;
uniform vec3 uFlBlue;
varying vec3 vW;
varying vec3 vN;
varying vec3 vCol;
varying vec4 vFl;
varying vec2 vUV;
varying float vUp;
varying float vI;
void main() {
  if (cmReveal(vW) < 0.5) discard;
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 alb = vCol;
  float rough = 0.6;
  float spec = 0.04;
  float trans = 0.45;
  float ao = 1.0;
  if (vFl.x < 0.5) {
    float r = length(vUV);
    float a = atan(vUV.y, vUV.x + 1e-5);
    float zone = smoothstep(0.4, 0.5, r) * (1.0 - smoothstep(0.62, 0.74, r)) * step(0.0, vFl.z);
    alb = mix(alb, alb * vec3(0.75, 0.55, 0.35), zone * 0.75);
    float vein = 1.0 - smoothstep(0.0, 0.05, abs(fract(a * 1.1141 + 0.5) - 0.5) * r * 2.0);
    alb *= 1.0 + 0.3 * vein * (1.0 - r);
    alb *= 0.85 + 0.3 * cmNoise(vUV * 9.0 + vFl.z * 13.0);
    ao = mix(0.45, 1.0, vFl.y);
    rough = 0.5;
    spec = 0.06;
  } else if (vFl.x < 1.5) {
    float h = cmHash12(vec2(vI, floor(abs(vFl.z) * 7.0)));
    vec3 col = vFl.z < 0.0 ? uFlBlue * (0.8 + 0.35 * fract(h * 3.7)) : mix(uFlRed, uFlPink, step(0.72, h)) * (0.85 + 0.25 * fract(h * 5.3));
    float base = 1.0 - smoothstep(0.0, 0.45, vFl.y);
    vec3 eye = vFl.z < 0.0 ? col * vec3(0.7, 0.75, 1.0) : mix(col, vec3(0.75, 0.66, 0.6), 0.45 * step(0.72, h));
    alb = mix(col, eye, base);
    alb *= mix(0.62, 1.0, vUp) * (0.9 + 0.2 * cmNoise(vUV * 12.0 + vI));
    trans = 0.65;
    rough = 0.45;
    spec = 0.05;
    ao = mix(0.6, 1.0, vFl.y);
  } else {
    trans = 0.2;
    ao = 0.8;
  }
  alb = clamp(alb, vec3(0.0), vec3(0.8));
  vec3 c = ltSurface(alb, N, vW, ao, rough, spec, trans);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`+tt+"}",$n=`varying vec3 vW;
void main() {
  mat4 mw = modelMatrix;
#ifdef USE_INSTANCING
  mw = modelMatrix * instanceMatrix;
#endif
  vec4 w = mw * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Qn=`varying vec3 vW;
void main() {
  if (cmReveal(vW) < 0.5) discard;
  gl_FragColor = vec4(1.0);
`+tt+"}";function xa(e){const t=[],o=[],c=[],x=[],i=[],b=[],l=[];let G=0;return{v:(p,R,I,T,f,h)=>(t.push(p[0],p[1],p[2]),o.push(R[0],R[1],R[2]),c.push(I[0],I[1],I[2]),x.push(T[0],T[1],T[2],T[3]),i.push(f[0],f[1],f[2]),b.push(h[0],h[1]),G++),tri(p,R,I){l.push(p,R,I)},get tris(){return l.length/3},build(){const p=new e.BufferGeometry;return p.setAttribute("position",new e.Float32BufferAttribute(t,3)),p.setAttribute("normal",new e.Float32BufferAttribute(o,3)),p.setAttribute("aCol",new e.Float32BufferAttribute(c,3)),p.setAttribute("aFl",new e.Float32BufferAttribute(x,4)),p.setAttribute("aCen",new e.Float32BufferAttribute(i,3)),p.setAttribute("aUV",new e.Float32BufferAttribute(b,2)),p.setIndex(G>65535?new e.Uint32BufferAttribute(l,1):new e.Uint16BufferAttribute(l,1)),pa(e,p,t),p}}}const g0={add:(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],sub:(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],mul:(e,t)=>[e[0]*t,e[1]*t,e[2]*t],cross:(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],norm:e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},basis:e=>{const t=Math.abs(e[1])<.9?[0,1,0]:[1,0,0],o=g0.norm(g0.cross(t,e));return[o,g0.cross(e,o)]}};function Ne(e,t,o,c,x,i,b){for(let l=1;l<t.length;l++){const G=t[l-1],S=t[l],p=g0.norm(g0.sub(S,G)),[R,I]=g0.basis(p),T=o+(c-o)*(l-1)/(t.length-1),f=o+(c-o)*l/(t.length-1),h=[];for(let d=0;d<x;d++){const M=d/x*vt,g=g0.add(g0.mul(R,Math.cos(M)),g0.mul(I,Math.sin(M)));h.push(e.v(g0.add(G,g0.mul(g,T)),g,i,[2,.5,0,b],G,[0,0]),e.v(g0.add(S,g0.mul(g,f)),g,i,[2,.5,0,b],G,[0,0]))}for(let d=0;d<x;d++){const M=(d+1)%x;e.tri(h[d*2],h[M*2],h[M*2+1]),e.tri(h[d*2],h[M*2+1],h[d*2+1])}}}function Jn(e,t,o,c,x,i,b,l,G=14){const[S,p]=g0.basis(o),R=e.v(g0.sub(t,g0.mul(o,c*.18)),o,x,[0,i,b,l],t,[0,0]),I=[];for(let T=0;T<=G;T++){const f=T/G*vt,h=1-.32*Math.exp(-Math.pow(((f+Math.PI)%vt-Math.PI)/.22,2)),d=c*(1+.075*Math.cos(7*f))*h,M=Math.cos(f),g=Math.sin(f),F=g0.add(g0.add(t,g0.add(g0.mul(S,M*d),g0.mul(p,g*d))),g0.mul(o,c*.12*Math.cos(7*f)*.3)),D=g0.norm(g0.add(o,g0.add(g0.mul(S,-M*.35),g0.mul(p,-g*.35))));I.push(e.v(F,D,x,[0,i,b,l],t,[M*d/c,g*d/c]))}for(let T=0;T<G;T++)e.tri(R,I[T],I[T+1])}function ya(e,t,o,c,x,i,b,l,G,S){const[p,R]=g0.basis(o),I=[1,1,1],T=e.v(t,o,I,[1,0,l,G],t,[0,0]);for(let f=0;f<x;f++){const h=S+f/x*vt,d=Math.cos(h),M=Math.sin(h),g=g0.add(g0.mul(p,d),g0.mul(R,M)),F=g0.add(g0.mul(p,-M),g0.mul(R,d)),D=g0.add(t,g0.add(g0.mul(g,c),g0.mul(o,c*b))),$=g0.add(t,g0.add(g0.mul(g,c*.55),g0.mul(o,c*b*.4))),e0=g0.add($,g0.mul(F,c*i)),_=g0.add($,g0.mul(F,-c*i)),E=g0.norm(g0.add(o,g0.mul(g,-b*.6))),z=e.v(e0,E,I,[1,.55,l,G],t,[.55*d,.55*M]),P=e.v(D,E,I,[1,1,l,G],t,[d,M]),s0=e.v(_,E,I,[1,.55,l,G],t,[.55*d,.55*M]);e.tri(T,z,P),e.tri(T,P,s0)}}function tr(e,t,o){const c=xa(e),x=2.39996,i=o("#3c6a2a"),b=o("#55803a"),l=o("#5f7d3c");for(let G=0;G<26;G++){const S=G*x+(t()-.5)*.5,p=.05+.27*Math.sqrt((G+.5)/26),R=p/.32,I=.6+.04+.17*(1-R)*(.6+.4*t())-.09*Math.max(0,R-.75)/.25,T=[Math.cos(S)*p,I,Math.sin(S)*p],f=.25+R*1.4,h=g0.norm([Math.cos(S)*f+(t()-.5)*.3,1,Math.sin(S)*f+(t()-.5)*.3]),d=.042+.03*t(),M=i.map((F,D)=>F+(b[D]-F)*t()),g=t();Ne(c,[[Math.cos(S)*.03,.585,Math.sin(S)*.03],[T[0]*.6,(.6+I)/2+.03,T[2]*.6],T],.004,.003,4,l,g),Jn(c,T,h,d,M,Math.min(1,.35+R),t(),g)}for(let G=0;G<9;G++){const S=G*x*1.3+t()*.6,p=.04+.16*Math.sqrt(t()),R=.8+.19*t(),I=t(),T=(G+.5)/9,f=[Math.cos(S)*p*1.35,R,Math.sin(S)*p*1.35];Ne(c,[[Math.cos(S)*p*.4,.6,Math.sin(S)*p*.4],[Math.cos(S)*p*1,R-.1,Math.sin(S)*p*1],f],.0045,.0035,4,l,I);const h=13+Math.floor(t()*5);for(let d=0;d<h;d++){const M=1-(d+.5)/h*.85,g=Math.sqrt(1-M*M),F=d*x,D=g0.norm([Math.cos(F)*g,M*1.1,Math.sin(F)*g]),$=g0.add(f,g0.mul(D,.036));Ne(c,[f,$],.0016,.0012,3,l,I),ya(c,$,D,.017+.004*t(),5,.5,.18,T,I,t()*vt)}}return c.build()}function er(e,t,o){const c=xa(e),x=2.39996,i=o("#2f5a2c"),b=o("#4a7436"),l=o("#5b7a3a");for(let G=0;G<20;G++){const S=G*x+(t()-.5)*.4,p=.36+.2*t(),R=t(),I=i.map((M,g)=>M+(b[g]-M)*t()),T=[Math.cos(S),0,Math.sin(S)],f=[-Math.sin(S),0,Math.cos(S)],h=7,d=[];for(let M=0;M<=h;M++){const g=M/h,F=[T[0]*(.03+g*p*.8),.59+Math.sin(g*Math.PI*.62)*p*.62-g*g*p*.3,T[2]*(.03+g*p*.8)],D=g0.norm([T[0]*.8,Math.cos(g*Math.PI*.62)*.62*Math.PI*.62-2*g*.3,T[2]*.8]),$=g0.norm(g0.cross(f,D)),e0=.022*(1-.7*g)+.002;d.push([c.v(g0.add(F,g0.mul(f,e0)),$,I,[0,.4+.6*g,-.5,R],[0,.59,0],[1,g]),c.v(g0.add(F,g0.mul(f,-e0)),$,I,[0,.4+.6*g,-.5,R],[0,.59,0],[-1,g])])}for(let M=0;M<h;M++)c.tri(d[M][0],d[M+1][0],d[M+1][1]),c.tri(d[M][0],d[M+1][1],d[M][1])}for(let G=0;G<5;G++){const S=G*x+t()*.5,p=.06+.1*t(),R=1.28+.26*t(),I=t(),T=-(.1+G*.17),f=[Math.cos(S)*p,R,Math.sin(S)*p];Ne(c,[[Math.cos(S)*.02,.6,Math.sin(S)*.02],[Math.cos(S)*p*.5,(.6+R)/2,Math.sin(S)*p*.5],f],.006,.0045,4,l,I);const h=30;for(let d=0;d<h;d++){const M=1-(d+.5)/h*1.7,g=Math.sqrt(Math.max(0,1-M*M)),F=d*x,D=g0.norm([Math.cos(F)*g,M,Math.sin(F)*g]),$=g0.add(f,g0.mul(D,.075+.01*t()));Ne(c,[f,$],.0014,.0011,3,l,I),ya(c,$,D,.026,6,.3,.75,T,I,t()*vt)}}return c.build()}function or(e,t){const o=[new e.Vector2(t[0][0],t[0][1])],c=t.slice(1,12),x=3;o.push(new e.Vector2(c[0][0],c[0][1]));for(let i=0;i<c.length-1;i++){const b=c[Math.max(0,i-1)],l=c[i],G=c[i+1],S=c[Math.min(c.length-1,i+2)];for(let p=1;p<=x;p++){const R=p/x,I=R*R,T=I*R,f=h=>.5*(2*l[h]+(-b[h]+G[h])*R+(2*b[h]-5*l[h]+4*G[h]-S[h])*I+(-b[h]+3*l[h]-3*G[h]+S[h])*T);o.push(new e.Vector2(Math.max(0,f(0)),f(1)))}}for(const i of t.slice(12))o.push(new e.Vector2(i[0],i[1]));return o}async function ar(e){const{THREE:t,layout:o,shared:c}=e,x=new t.Group;x.name="vetheuil-architecture";const i=o.ARCH_PAL,b=o.HOUSE,l=o.SHED,G=o.WINDOWS,S=o.DOOR,p=$0.albedo/.8,R=a=>o.lin3(a),I=(a,u=1)=>R(a).map(L=>Math.min(.8,L*u*p)),T=(a,u)=>{const L=R(a),m=(L[0]+L[1]+L[2])/3,y=L.map(U=>U+(m-U)*.45),Y=Math.max(...y)||1;return y.map(U=>Math.min(.8,U/Y*Math.min(u,$0.stoneMax)*p))},f=(a,u,L=.85,m=0,y=0)=>({k:a,c:u,r:L,b:m,a:y}),h={plaster:I(i.plaster,.86),facade:I(i.facade,.86),sur:I(i.cream,.9),creamD:I(i.creamD,.85),tread:T(i.tread,$0.stoneMax),riser:T(i.riser,$0.stoneMax*.92),curb:T(i.curb,$0.stoneMax*.95),side:T(i.stairSide,$0.stoneMax*.85),wall:T(i.wall,$0.stoneMax*.84),wallF:T(i.wallF,$0.stoneMax*.78),cope:T(i.cope,$0.stoneMax*.97),quoin:T(i.cream,$0.stoneMax*.95),slate:I(i.slate,.62),tile:I(i.tile,.9),zinc:[.26,.28,.29],lead:[.2,.21,.22],rail:I(i.rail,.85),railD:I(i.railD,.85),iron:I(i.iron,.9),ironB:[.035,.04,.045],shutter:I(i.shutter,.9),frame:I(i.frame,.82),door:I(i.door,1),doorP:I(i.doorPanel,1),brass:I(i.brass,.85),pink:I(i.pink,.85),brick:I(i.brick,.75),terracotta:I("#b8653f",.85),room:[.1,.085,.07],hall:[.42,.36,.28],clog:[.5,.33,.16],cap:T(i.cap,.42),gateC:I(i.iron,.9)},d={uArWin:{value:new t.Color(0,0,0)},uArDoor:{value:0},uArK:{value:new t.Vector4($0.weather,$0.moss,$0.bump,0)}},M=st(t,e,{uniforms:d,vertexShader:Hn,fragmentShader:Zn(o)});M.name="vetheuil-arch";const g=st(t,e,{vertexShader:$n,fragmentShader:Qn,light:!1,colorWrite:!1});g.name="vetheuil-arch-depth";const F=[],D=(a,u,L,m,y=x)=>{const Y=new t.Mesh(a,u);return Y.name=L,m&&(Y.userData.ltCaster=!0,Y.userData.ltDepthMaterial=g,F.push(L)),y.add(Y),Y},$=new t.Matrix4,e0=new t.Quaternion,_=new t.Vector3,E=new t.Vector3(1,1,1),z=new t.Vector3(0,1,0),P=(a,u,L,m,y,Y=0)=>a.xformFrom(u,$.compose(_.set(L,m,y),e0.setFromAxisAngle(z,Y),E.set(1,1,1)));function s0(a,u,L,m,y,Y,U,a0,X){const r0=new Set([y,Y]),B=new Set([U,a0]);for(const C of X)r0.add(C.x0),r0.add(C.x1),B.add(C.y0),B.add(C.y1);const w=[...r0].filter(C=>C>=y&&C<=Y).sort((C,V)=>C-V),k=[...B].filter(C=>C>=U&&C<=a0).sort((C,V)=>C-V);for(let C=0;C<w.length-1;C++)for(let V=0;V<k.length-1;V++){const Q=(w[C]+w[C+1])/2,N=(k[V]+k[V+1])/2;X.some(H=>Q>H.x0&&Q<H.x1&&N>H.y0&&N<H.y1)||a.quad([w[C],k[V],L],[w[C+1],k[V],L],[w[C+1],k[V+1],L],[w[C],k[V+1],L],u,[0,0,m])}}function j(a,u,L,m,y,Y=!0){const U=L-y;a.quad([m.x0,m.y0,L],[m.x0,m.y0,U],[m.x0,m.y1,U],[m.x0,m.y1,L],u,[1,0,0]),a.quad([m.x1,m.y0,U],[m.x1,m.y0,L],[m.x1,m.y1,L],[m.x1,m.y1,U],u,[-1,0,0]),a.quad([m.x0,m.y1,L],[m.x0,m.y1,U],[m.x1,m.y1,U],[m.x1,m.y1,L],u,[0,-1,0]),Y&&a.quad([m.x0,m.y0,U],[m.x0,m.y0,L],[m.x1,m.y0,L],[m.x1,m.y0,U],u,[0,1,0])}function i0(a,u,L,m,y){const Y=L.reduce((a0,X)=>a0+X[0],0)/L.length,U=L.reduce((a0,X)=>a0+X[1],0)/L.length;for(const[a0,X]of[[m,-1],[y,1]])for(let r0=0;r0<L.length;r0++){const B=L[r0],w=L[(r0+1)%L.length],k=[a0,U,Y],C=[a0,B[1],B[0]],V=[a0,w[1],w[0]],Q=C[1]-k[1],N=C[2]-k[2],H=V[1]-k[1],y0=V[2]-k[2],c0=Q*y0-N*H;Math.abs(c0)<1e-9||(c0*X>0?a.tri(k,C,V,u):a.tri(k,V,C,u))}}function o0(a,u,L,m,y,Y,U,a0=!0){const X=a.count,r0=L.map(B=>[B[0],B[1],B[2]]);a.extrudeX(u,r0,y,Y),a0&&i0(a,u,r0,y,Y),m==="z+"?P(a,X,0,0,U,0):m==="z-"?(a.xformFrom(X,$.makeScale(1,1,1).makeRotationY(Math.PI)),P(a,X,0,0,U,0)):m==="x+"?(a.xformFrom(X,$.makeRotationY(Math.PI/2)),P(a,X,U,0,0,0)):(a.xformFrom(X,$.makeRotationY(-Math.PI/2)),P(a,X,U,0,0,0))}function J(a,u){const{w:L,h:m}=u,y=L/2,Y=.13,U=.028,a0=f(t0.PLASTER,h.sur,.9,-1,.3),X=f(t0.STONE,h.quoin,.8,-1,0),r0=f(t0.STONE,h.cope,.8,-1,0);if(a.AB(a0,-y-Y,-.02,0,-y,m+Y,U,S0.NZ),a.AB(a0,y,-.02,0,y+Y,m+Y,U,S0.NZ),a.AB(a0,-y,m,0,y,m+Y,U,S0.NZ),a.AB(X,-.095,m-.03,0,.095,m+Y+.07,U+.03,S0.NZ),a.AB(r0,-y-.12,-.075,u.closed?-.02:-.16,y+.12,.012,.13),a.AB(r0,-y-.1,-.1,0,y+.1,-.075,.1,S0.NZ),u.hood){const Q=m+Y+.03,N=[[0,Q],[.15,Q],[.175,Q+.03,1],[.17,Q+.06],[.05,Q+.1],[0,Q+.105]];a.extrudeX(a0,N,-y-.3,y+.3),i0(a,a0,N,-y-.3,y+.3);for(const H of[-1,1])a.AB(a0,H*(y+.2)-.05,m+Y-.18,0,H*(y+.2)+.05,Q,.12,S0.NZ)}if(u.closed){const Q=f(t0.WOOD,h.shutter,.6,-1,0);for(const N of[-1,1]){const H=N<0?-y+.01:.005,y0=N<0?-.005:y-.01;a.AB(Q,H,.02,0,y0,m-.01,.03,S0.NZ);for(let c0=.12;c0<m-.1;c0+=.075)a.AB(f(t0.WOOD,h.shutter,.6,-1,1),H+.05,c0,.03,y0-.05,c0+.03,.042,S0.NZ);a.AB(f(t0.IRON,h.ironB,.5,-1,0),N<0?-y-.04:y-.03,m*.2,0,N<0?-y+.03:y+.04,m*.2+.03,.045,S0.NZ),a.AB(f(t0.IRON,h.ironB,.5,-1,0),N<0?-y-.04:y-.03,m*.8,0,N<0?-y+.03:y+.04,m*.8+.03,.045,S0.NZ)}return}const B=-.17,w=B-.02,k=B+.045,C=f(t0.WOOD,h.frame,.55,-1,0),V=f(t0.WOOD,h.frame,.55,-1,1);a.AB(C,-y,0,w,-y+.06,m,k,S0.NZ),a.AB(C,y-.06,0,w,y,m,k,S0.NZ),a.AB(V,-y,m-.06,w,y,m,k,S0.NZ),a.AB(V,-y,0,w,y,.08,k+.01,S0.NZ),a.AB(C,-.045,.08,w,.045,m-.06,k+.012,S0.NZ);for(const Q of[-1,1]){const N=Q<0?-y+.06:.045,H=Q<0?-.045:y-.06;a.AB(C,Q<0?N:H-.04,.08,B-.01,Q<0?N+.04:H,m-.06,B+.03,S0.NZ),a.AB(V,N,.08,B-.01,H,.15,B+.035,S0.NZ),a.AB(V,N,m-.11,B-.01,H,m-.06,B+.03,S0.NZ);for(const y0 of[1/3,2/3]){const c0=.15+(m-.26)*y0;a.AB(V,N,c0-.011,B-.005,H,c0+.011,B+.02,S0.NZ)}}if(a.quad([-y,0,B],[y,0,B],[y,m,B],[-y,m,B],f(t0.GLASS,h.room,.1,-1,0),[0,0,1]),u.balcon){const Q=f(t0.IRON,h.ironB,.5,-1,0),N=.075,H=-y-.06,y0=y+.06;a.beam(Q,[H,.56,N],[y0,.56,N],.03,.035),a.beam(Q,[H,.06,N],[y0,.06,N],.025,.025),a.beam(Q,[H,.42,N],[y0,.42,N],.015,.015);for(let c0=H;c0<=y0+1e-6;c0+=(y0-H)/13)a.beam(Q,[c0,.06,N],[c0,.56,N],.014,.014);for(const c0 of[H+.02,y0-.02])a.beam(Q,[c0,.5,0],[c0,.5,N],.02,.02);a.torus(Q,[0,.27,N],.09,.008,18,4,[1,0,0],[0,1,0]);for(const c0 of[-1,1])a.torus(Q,[c0*y*.55,.27,N],.06,.007,14,4,[1,0,0],[0,1,0])}}const v=ae(t),{x0:n0,x1:K,z0:l0,z1:W,base:d0,floor:Z,top:u0}=b,_0=[],U0=[];for(const[a,u]of[[G.lower,!0],[G.upper,!1]])for(const L of a.xs)_0.push({x0:L-a.w/2,x1:L+a.w/2,y0:a.y0,y1:a.y0+a.h}),U0.push({x:L,y0:a.y0,w:a.w,h:a.h,lower:u});const O0={x0:S.x0-.04,x1:S.x1+.02,y0:Z,y1:Z+S.h+.02};_0.push(O0);{const a=f(t0.PLASTER,h.facade,.9,Z,0),u=f(t0.PLASTER,h.plaster,.9,Z,1.7),L=f(t0.PLASTER,h.sur,.9,Z,.6);v.seed=.11,s0(v,a,W,1,n0,K,d0,u0,_0),v.quad([K,d0,W],[K,d0,l0],[K,u0,l0],[K,u0,W],u,[1,0,0]),v.quad([n0,d0,l0],[n0,d0,W],[n0,u0,W],[n0,u0,l0],u,[-1,0,0]),v.quad([K,d0,l0],[n0,d0,l0],[n0,u0,l0],[K,u0,l0],u,[0,0,-1]);for(const y of _0)j(v,L,W,y,.32,y!==O0);U0.forEach((y,Y)=>{v.seed=.2+Y*.07;const U=v.count;J(v,{w:y.w,h:y.h,hood:y.lower,balcon:!y.lower}),P(v,U,y.x,y.y0,W,0)});let m=0;for(const y of[G.lower,G.upper]){for(const Y of[-20.9,-25.3])for(const[U,a0]of[[K,Math.PI/2],[n0,-Math.PI/2]]){v.seed=.5+.05*m++;const X=v.count;J(v,{w:y.w,h:y.h,closed:!0}),P(v,X,U,y.y0,Y,a0)}for(const Y of[-1.6,3.5,8.6]){v.seed=.5+.05*m++;const U=v.count;J(v,{w:y.w,h:y.h,closed:!0}),P(v,U,Y,y.y0,l0,Math.PI)}}}{const a=f(t0.STONE,h.wallF,.85,Z,.28),u=Z+.55;v.seed=.31,v.AB(a,n0-.05,d0,W-.2,O0.x0-.2,u,W+.05),v.AB(a,O0.x1+.18,d0,W-.2,K+.05,u,W+.05),v.AB(a,K-.2,d0,l0-.05,K+.05,u,W-.2,S0.PZ),v.AB(a,n0-.05,d0,l0-.05,n0+.2,u,W-.2,S0.PZ),v.AB(a,n0+.2,d0,l0-.05,K-.2,u,l0+.2);const L=f(t0.STONE,h.quoin,.8,Z,0);let m=0;for(let y=u+.02;y+.34<u0-.5;y+=.37,m++){const Y=m%2===0,U=Y?.44:.27,a0=Y?.27:.44;v.seed=.4+m*.031;for(const[X,r0,B,w]of[[n0,W,1,-1],[K,W,-1,-1],[n0,l0,1,1],[K,l0,-1,1]]){const k=r0-w*.03,C=X-B*.03;v.AB(L,Math.min(C,X+B*U),y,Math.min(r0,k),Math.max(C,X+B*U),y+.34,Math.max(r0,k)),v.AB(L,Math.min(C,X),y,Math.min(r0,r0+w*a0),Math.max(C,X),y+.34,Math.max(k,r0+w*a0))}}}{const a=f(t0.PLASTER,h.creamD,.85,Z,2.3),u=.1,L=[[0,7],[.075,7],[.095,7.035,1],[.095,7.12],[.065,7.165],[0,7.165]];v.seed=.61,o0(v,a,L,"z+",n0-u,K+u,W,!1),o0(v,a,L,"z-",-(K+u),-(n0-u),l0,!1),o0(v,a,L,"x+",-(W+u),-(l0-u),K,!1),o0(v,a,L,"x-",l0-u,W+u,n0,!1);const m=u0-.55,y=.47,Y=[[0,m],[.05,m],[.075,m+.04,1],[.075,m+.12],[.13,m+.155],[.13,m+.28],[.36,m+.3],[.43,m+.37,1],[y,m+.45],[y,u0],[0,u0]],U=f(t0.PLASTER,h.sur,.85,Z,3.1);v.seed=.66,o0(v,U,Y,"z+",n0-y,K+y,W,!1),o0(v,U,Y,"z-",-(K+y),-(n0-y),l0,!1),o0(v,U,Y,"x+",-(W+y),-(l0-y),K,!1),o0(v,U,Y,"x-",l0-y,W+y,n0,!1);const a0=f(t0.PLASTER,h.sur,.85,Z,3.4),X=m+.165,r0=m+.285;for(let B=n0-.2;B<=K+.2;B+=.16)v.AB(a0,B-.036,X,W+.12,B+.036,r0,W+.255,S0.NZ|S0.PY),v.AB(a0,B-.036,X,l0-.255,B+.036,r0,l0-.12,S0.PZ|S0.PY);for(let B=l0-.2;B<=W+.2;B+=.16)v.AB(a0,K+.12,X,B-.036,K+.255,r0,B+.036,S0.NX|S0.PY),v.AB(a0,n0-.255,X,B-.036,n0-.12,r0,B+.036,S0.PX|S0.PY)}await e.yieldFrame();const R0=.47,Z0=n0-R0,ot=K+R0,mt=l0-R0,x0=W+R0,Pt=(l0+W)/2,At=b.ridge-u0,_t=(x0-mt)/2,Oe=Z0+_t,Be=ot-_t,Xt=At/(x0-Pt),$t=a=>u0+(x0-a)*Xt;{const a=f(t0.SLATE,h.slate,.6,u0,.37),u=[Z0,u0,x0],L=[ot,u0,x0],m=[Z0,u0,mt],y=[ot,u0,mt],Y=[Oe,b.ridge,Pt],U=[Be,b.ridge,Pt];v.seed=.71,v.quad(u,L,U,Y,a),v.quad(y,m,Y,U,a),v.tri(m,u,Y,a),v.tri(L,y,U,a);const a0=f(t0.ZINC,h.lead,.5,u0,0),X=w=>[w[0],w[1]+.035,w[2]];for(const[w,k]of[[u,Y],[L,U],[m,Y],[y,U],[Y,U]])v.beam(a0,X(w),X(k),.15,.07);for(const w of[Y,U])v.cyl(a0,[w[0],w[1],w[2]],[w[0],w[1]+.32,w[2]],.05,.012,8,!0),v.sphere(a0,[w[0],w[1]+.2,w[2]],.05,8,5);for(const w of[0,6.4]){const k=W-.12,C=$t(k),V=C+1.5,Q=x0-(V-u0)/Xt,N=.72,H=f(t0.PLASTER,h.facade,.9,C,4.2);v.seed=.75+w*.01;const y0={x0:w-.4,x1:w+.4,y0:C+.15,y1:C+1.25};s0(v,H,k,1,w-N,w+N,C-.45,V,[y0]),j(v,H,k,y0,.18),v.quad([w+N,C-.45,k],[w+N,C-.45,Q],[w+N,V,Q],[w+N,V,k],H,[1,0,0]),v.quad([w-N,C-.45,Q],[w-N,C-.45,k],[w-N,V,k],[w-N,V,Q],H,[-1,0,0]);const c0=v.count;J(v,{w:.8,h:1.1}),P(v,c0,w,y0.y0,k,0);const A0=V+.6,W0=N+.12,E0=k+.14,ft=f(t0.SLATE,h.slate,.6,V-.05,.9+w);v.quad([w-W0,V-.06,E0],[w,A0,E0],[w,A0,Q],[w-W0,V-.06,Q],ft,[-.6,.8,0]),v.quad([w,A0,E0],[w+W0,V-.06,E0],[w+W0,V-.06,Q],[w,A0,Q],ft,[.6,.8,0]),v.tri([w-N,V,k],[w+N,V,k],[w,A0-.06,k],H),v.beam(a0,[w,A0+.02,E0+.02],[w,A0+.02,Q],.09,.06),v.beam(f(t0.WOOD,h.frame,.6,V,1),[w-W0,V-.09,E0+.005],[w,A0-.03,E0+.005],.035,.13),v.beam(f(t0.WOOD,h.frame,.6,V,1),[w,A0-.03,E0+.005],[w+W0,V-.09,E0+.005],.035,.13)}for(const[w,k,C,V,Q,N]of[[o.CHIMNEYS[0][0],o.CHIMNEYS[0][1],.9,.7,11.75,15.65],[o.CHIMNEYS[1][0],o.CHIMNEYS[1][1],.8,.7,12.6,15.6]]){v.seed=.8+w*.01,v.AB(f(t0.PLASTER,h.plaster,.9,Q,5.1),w-C/2,Q,k-V/2,w+C/2,N-.55,k+V/2,S0.NY),v.AB(f(t0.BRICK,h.brick,.85,N,0),w-C/2-.02,N-.55,k-V/2-.02,w+C/2+.02,N,k+V/2+.02,S0.NY),v.AB(f(t0.STONE,h.cap,.8,N-.4,0),w-C/2-.08,N,k-V/2-.08,w+C/2+.08,N+.1,k+V/2+.08);for(const H of[-C*.22,C*.22]){const y0=f(t0.BRICK,h.terracotta,.8,N+.6,0);v.cyl(y0,[w+H,N+.1,k],[w+H,N+.5,k],.12,.09,12,!0),v.torus(y0,[w+H,N+.5,k],.09,.018,12,4,[1,0,0],[0,0,1])}}const r0=f(t0.ZINC,h.zinc,.45,Z,0),B=u0-.06;v.cyl(r0,[Z0,B,x0+.05],[ot,B,x0+.05],.075,.075,10),v.cyl(r0,[Z0,B,mt-.05],[ot,B,mt-.05],.075,.075,10),v.cyl(r0,[ot+.05,B,mt],[ot+.05,B,x0],.075,.075,10),v.cyl(r0,[Z0-.05,B,mt],[Z0-.05,B,x0],.075,.075,10);for(const w of[n0+.62,K-.62]){const k=W+.1,C=u0-.62;v.tube(r0,[[w,B-.04,x0+.05],[w,B-.22,x0-.08],[w,C+.12,k+.12],[w,C+.02,k]],.045,8),v.AB(r0,w-.11,C-.02,k-.1,w+.11,C+.2,k+.12),v.cyl(r0,[w,C-.02,k],[w,Z+.28,k],.045,.045,8),v.tube(r0,[[w,Z+.28,k],[w,Z+.14,k+.08],[w,Z+.08,k+.26]],.045,8);for(let V=Z+.8;V<C-.3;V+=1.6)v.cyl(r0,[w,V,k],[w,V+.045,k],.058,.058,8,!0)}}{const a=f(t0.STONE,h.quoin,.8,Z,0),u=O0.x0,L=O0.x1,m=O0.y1;v.seed=.9,v.AB(a,u-.2,Z+.06,W,u,m+.2,W+.05,S0.NZ),v.AB(a,L,Z+.06,W,L+.2,m+.2,W+.05,S0.NZ),v.AB(a,u,m,W,L,m+.2,W+.05,S0.NZ),v.AB(a,-.1,m-.02,W,.08,m+.26,W+.085,S0.NZ);const y=m+.24,Y=[[0,y],[.2,y],[.235,y+.04,1],[.225,y+.09],[.06,y+.15],[0,y+.155]],U=v.count;v.extrudeX(a,Y,u-.36,L+.36),i0(v,a,Y,u-.36,L+.36),P(v,U,0,0,W,0);for(const c0 of[u-.27,L+.27])v.AB(a,c0-.06,y-.42,W,c0+.06,y,W+.15,S0.NZ),v.AB(a,c0-.05,y-.5,W,c0+.05,y-.42,W+.08,S0.NZ);const a0=f(t0.STONE,h.cope,.75,Z-.3,-1.25);v.AB(a0,-1.25,Z-.25,W,1.25,Z+.06,W+1.05),v.AB(a0,u,Z-.25,W-.32,L,Z-.004,W,S0.PZ);const X=f(t0.IRON,h.ironB,.5,Z,0),r0=6.92,B=6.74,w=W+1.3,k=1.4;v.quad([-k,r0,W+.02],[k,r0,W+.02],[k,B,w],[-k,B,w],f(t0.GLASS,[.16,.17,.17],.1,Z,1),[0,.99,.14]),v.quad([-k,B-.004,w],[k,B-.004,w],[k,r0-.004,W+.02],[-k,r0-.004,W+.02],f(t0.IRON,[.05,.055,.06],.6,Z,0),[0,-.99,-.14]);for(let c0=0;c0<=7;c0++){const A0=-k+c0*(2*k/7);v.beam(X,[A0,r0+.02,W+.02],[A0,B+.02,w],.025,.03)}v.beam(X,[-k,B,w],[k,B,w],.04,.05),v.beam(X,[-k,r0,W+.03],[k,r0,W+.03],.04,.05);for(const c0 of[-1,1])v.beam(X,[c0*k,r0,W+.02],[c0*k,B,w],.04,.05);for(let c0=0;c0<19;c0++){const A0=-k+.07+c0*(2*k-.14)/18;v.B(X,.12,.13,.006,A0,B-.085,w+.01),v.sphere(X,[A0,B-.155,w+.01],.02,6,4)}for(const c0 of[-1.15,1.15]){const A0=[];for(let W0=0;W0<=8;W0++){const E0=W0/8*Math.PI/2;A0.push([c0,6.05+Math.sin(E0)*(B-6.05+.25)*.85,W+.03+(1-Math.cos(E0))*(w-W-.15)])}v.tube(X,A0,.02,6),v.torus(X,[c0,6.2,W+.18],.12,.014,16,4,[0,1,0],[0,0,1]),v.torus(X,[c0,6.62,W+.62],.08,.012,14,4,[0,1,0],[0,0,1])}const C=f(t0.INTERIOR,h.hall,1,Z,0),V=f(t0.INTERIOR,h.hall,1,Z,1),Q=W-.32,N=W-4.4,H=1.7,y0=Z+3.1;v.quad([-H,Z,N],[H,Z,N],[H,Z,Q],[-H,Z,Q],V,[0,1,0]),v.quad([-H,y0,Q],[H,y0,Q],[H,y0,N],[-H,y0,N],C,[0,-1,0]),v.quad([-H,Z,Q],[-H,Z,N],[-H,y0,N],[-H,y0,Q],C,[1,0,0]),v.quad([H,Z,N],[H,Z,Q],[H,y0,Q],[H,y0,N],C,[-1,0,0]),v.quad([-H,Z,N],[H,Z,N],[H,y0,N],[-H,y0,N],C,[0,0,1]),s0(v,C,Q,-1,-H,H,Z,y0,[O0]);for(let c0=0;c0<9;c0++)v.AB(f(t0.INTERIOR,[.3,.22,.14],1,Z,0),.2,Z,N+.3+c0*.27,H,Z+.18*(c0+1),N+.57+c0*.27);for(const[c0,A0,W0]of[[-.2,N+1.9,.3],[.02,N+1.86,.1]]){const E0=v.count;v.AB(f(t0.INTERIOR,h.clog,.8,Z,0),-.045,0,-.12,.045,.075,.12),v.AB(f(t0.INTERIOR,h.clog,.8,Z,0),-.04,.075,-.12,.04,.1,-.02),P(v,E0,c0,Z,A0,W0)}}D(v.build(),M,"vetheuil-house",!0);const ht=v.tris;await e.yieldFrame();const yt=new t.Group;yt.name="vetheuil-door-pivot",yt.position.set(S.pivot[0],S.pivot[1],S.pivot[2]),x.add(yt);{const a=ae(t),u=S.x1-S.x0,L=S.h,m=.035,y=f(t0.WOOD,h.door,.55,0,0),Y=f(t0.WOOD,h.door,.55,0,1),U=f(t0.WOOD,h.doorP,.55,0,0),a0=f(t0.WOOD,h.door,.5,0,1);a.seed=.17,a.AB(y,0,0,-m,.14,L,m),a.AB(y,u-.14,0,-m,u,L,m),a.AB(Y,.14,L-.17,-m,u-.14,L,m),a.AB(Y,.14,1.02,-m,u-.14,1.24,m),a.AB(Y,.14,0,-m,u-.14,.26,m),a.AB(y,u/2-.05,.26,-m,u/2+.05,1.02,m);for(const[N,H]of[[.14,u/2-.05],[u/2+.05,u-.14]]){a.AB(U,N,.26,-.018,H,1.02,.012),a.AB(U,N+.07,.33,.012,H-.07,.95,.03),a.AB(U,N+.07,.33,-.03,H-.07,.95,-.012);for(const y0 of[1,-1]){const c0=y0>0?m:-m-.012,A0=y0>0?m+.012:-m;a.AB(a0,N,.26,c0,H,.29,A0),a.AB(a0,N,.99,c0,H,1.02,A0),a.AB(y,N,.29,c0,N+.025,.99,A0),a.AB(y,H-.025,.29,c0,H,.99,A0)}}a.quad([.14,1.24,0],[u-.14,1.24,0],[u-.14,L-.17,0],[.14,L-.17,0],f(t0.GLASS,h.room,.1,0,0),[0,0,1]),a.quad([u-.14,1.24,-.004],[.14,1.24,-.004],[.14,L-.17,-.004],[u-.14,L-.17,-.004],f(t0.GLASS,h.room,.1,0,1),[0,0,-1]);const X=f(t0.IRON,h.ironB,.5,0,0),r0=.16,B=u-.16,w=1.26,k=L-.19,C=.045;a.beam(X,[r0,w,C],[B,w,C],.02,.02),a.beam(X,[r0,k,C],[B,k,C],.02,.02),a.beam(X,[r0,w,C],[r0,k,C],.02,.02),a.beam(X,[B,w,C],[B,k,C],.02,.02);for(let N=-3;N<=5;N++){const H=r0+N*.24;for(const y0 of[1,-1]){let c0=[H,w],A0=[H+y0*(k-w)*.55,k];const W0=(E0,ft)=>{const Ut=E0[0]<r0?(r0-E0[0])/(ft[0]-E0[0]):E0[0]>B?(B-E0[0])/(ft[0]-E0[0]):0;return[E0[0]+(ft[0]-E0[0])*Ut,E0[1]+(ft[1]-E0[1])*Ut]};c0[0]<r0&&A0[0]<r0||c0[0]>B&&A0[0]>B||(c0=W0(c0,A0),A0=W0(A0,c0),Math.hypot(A0[0]-c0[0],A0[1]-c0[1])>.05&&a.beam(X,[c0[0],c0[1],C],[A0[0],A0[1],C],.012,.012))}}a.torus(X,[u/2,(w+k)/2,C+.005],.11,.01,20,4,[1,0,0],[0,1,0]);const V=f(t0.ZINC,h.brass,.3,0,0);for(const N of[1,-1])a.cyl(V,[u-.2,1.13,N*m],[u-.2,1.13,N*(m+.03)],.035,.022,12),a.sphere(V,[u-.2,1.13,N*(m+.055)],.033,12,8),a.AB(V,u-.235,.95,N>0?m:-m-.006,u-.165,1.06,N>0?m+.006:-m);a.AB(V,u/2-.16,.62,m,u/2+.16,.7,m+.012);for(const N of[.32,1.22,2.12])a.cyl(f(t0.IRON,h.ironB,.5,0,0),[0,N,m+.01],[0,N+.13,m+.01],.018,.018,8,!0);const Q=D(a.build(),M,"vetheuil-door",!0,yt);Q.userData.tris=a.tris}const Qt=yt.children[0].userData.tris||0,ue=o.SHUTTERS;let St,Pe=0;{const a=ae(t),u=.0175,L=f(t0.WOOD,h.shutter,.6,-1,0),m=f(t0.WOOD,h.shutter,.6,-1,1),y=f(t0.IRON,h.ironB,.5,-1,0);a.AB(L,-.5,-.5,-u,-.38,.5,u),a.AB(L,.38,-.5,-u,.5,.5,u),a.AB(m,-.38,-.5,-u,.38,-.46,u),a.AB(m,-.38,.46,-u,.38,.5,u),a.AB(m,-.38,-.018,-u,.38,.018,u);const Y=new t.Matrix4,U=new t.Matrix4().makeRotationX(.75),a0=new t.Matrix4;for(const[X,r0]of[[-.455,-.022],[.022,.455]])for(let w=0;w<13;w++){const k=X+(w+.5)*(r0-X)/13;Y.makeTranslation(0,k,0).multiply(U).multiply(a0.makeScale(.765,.03,.006)),a.box(m,Y,S0.PX|S0.NX)}for(const X of[-.36,.36])for(const r0 of[1,-1])a.AB(y,-.5,X-.012,r0>0?u:-u-.004,-.1,X+.012,r0>0?u+.004:-u);Pe=a.tris,St=new t.InstancedMesh(a.build(),M,ue.length),St.name="vetheuil-shutters",St.userData.ltCaster=!0,St.userData.ltDepthMaterial=g,F.push("vetheuil-shutters"),St.frustumCulled=!1,x.add(St)}const Y0=new t.Matrix4,Wt=new t.Vector3,Dt=new t.Quaternion,Tt=new t.Vector3,X0=new t.Vector3(0,1,0);let ve=-1;function dt(a){Math.abs(a-ve)<1e-4||(ve=a,ue.forEach((u,L)=>{const m=o.lerp(u.base,3.06,a),y=u.side<0?Math.cos(m):-Math.cos(m),Y=Math.sin(m);Wt.set(u.hx+y*u.w/4,u.y,b.z1+.04+Y*u.w/4),Dt.setFromAxisAngle(X0,u.side<0?-m:Math.PI+m),Tt.set(u.w/2-.02,u.h,1),St.setMatrixAt(L,Y0.compose(Wt,Dt,Tt))}),St.instanceMatrix.needsUpdate=!0)}dt(0),await e.yieldFrame();const k0=ae(t),{steps:j0,rise:Et}=o.stairSteps(),zt=o.STAIR_HW;{j0.forEach((B,w)=>{const k=B.y,C=B.zf,V=B.zb,Q=k-Et-.25;k0.seed=.13+w*.173;const N=[[V,Q],[C,Q],[C,k-.05],[C+.027,k-.046],[C+.04,k-.028,1],[C+.034,k-.009,1],[C+.015,k,1],[V,k]];k0.extrudeX(f(t0.STONE,w%5===3?h.riser:h.tread,.8,k-Et-.03,-.95),N,-zt,zt)});const a=[[j0[0].zf+.06,j0[0].y+.16]];for(const B of j0)a.push([(B.zf+B.zb)/2,B.y+.16]);a.push([j0[j0.length-1].zb,j0[j0.length-1].y+.16]);const u=B=>{for(let w=1;w<a.length;w++){const k=a[w-1],C=a[w];if(B<=k[0]&&B>=C[0])return o.lerp(k[1],C[1],(k[0]-B)/(k[0]-C[0]||1))}return B>a[0][0]?a[0][1]:a[a.length-1][1]},L=f(t0.STONE,h.curb,.8,0,.42),m=f(t0.STONE,h.cope,.75,0,-1.1);for(const B of[-1,1]){const w=B*zt,k=B*(zt+.22),C=B*(zt+.11);for(let N=1;N<a.length;N++){const H=a[N-1],y0=a[N],c0=H[1]-.04,A0=y0[1]-.04,W0=Math.min(H[1],y0[1])-.75;k0.seed=.5+N*.11+B,L.b=W0+.45,k0.quad([k,W0,H[0]],[k,W0,y0[0]],[k,A0,y0[0]],[k,c0,H[0]],L,[B,0,0]),k0.quad([w,W0,y0[0]],[w,W0,H[0]],[w,c0,H[0]],[w,A0,y0[0]],L,[-B,0,0]),k0.quad([w,c0,H[0]],[k,c0,H[0]],[k,A0,y0[0]],[w,A0,y0[0]],L,[0,1,0]),m.b=W0+.6,k0.beam(m,[C,c0+.03,H[0]+.012],[C,A0+.03,y0[0]-.012],.27,.065)}const V=a[0][0],Q=a[0][1]-.04;k0.quad([w,Q-.75,V],[k,Q-.75,V],[k,Q,V],[w,Q,V],L,[0,0,1]),k0.B(m,.27,.065,.06,C,Q+.03,V+.012)}const y=f(t0.IRON,h.rail,.5,0,0),Y=f(t0.IRON,h.railD,.5,0,0),U=[];for(let B=0;B<j0.length;B+=3)U.push((j0[B].zf+j0[B].zb)/2);U.push((j0[j0.length-1].zf+j0[j0.length-1].zb)/2);const a0=.9,X=B=>u(B)+.025+a0,r0=B=>u(B)+.025+.09;for(const B of[-1,1]){const w=B*(zt+.11);U.forEach((C,V)=>{const Q=u(C)+.025,N=V===0,H=V===U.length-1;if(k0.seed=.3+V*.07,k0.B(y,N||H?.06:.042,a0+.04,N||H?.06:.042,w,Q+(a0+.04)/2,C),k0.B(Y,.075,.04,.075,w,Q+.02,C),(N||H)&&(k0.sphere(Y,[w,Q+a0+.1,C],.04,10,6,1.25),k0.cyl(Y,[w,Q+a0+.04,C],[w,Q+a0+.07,C],.03,.02,8)),V){const y0=U[V-1];k0.beam(Y,[w,X(y0),y0],[w,X(C),C],.048,.04),k0.beam(Y,[w,r0(y0),y0],[w,r0(C),C],.032,.03);const c0=Math.max(2,Math.round((y0-C)/.12));for(let A0=1;A0<c0;A0++){const W0=y0+(C-y0)*A0/c0;k0.beam(y,[w,r0(W0),W0],[w,X(W0)-.02,W0],.016,.016)}}});const k=U[0];k0.torus(Y,[w,X(k)-.1,k+.1],.1,.016,20,5,[0,1,0],[0,0,1]),k0.torus(Y,[w,X(k)-.1,k+.1],.045,.012,14,4,[0,1,0],[0,0,1])}}for(const a of o.GATE_PILLARS){const u=o.groundH(a.x,a.z),L=f(t0.STONE,h.cope,.8,u,.35),m=f(t0.STONE,h.tread,.75,u,0);k0.seed=.77+a.x,k0.AB(L,a.x-.24,u-.3,a.z-.24,a.x+.24,u+.17,a.z+.24),k0.AB(L,a.x-.19,u+.17,a.z-.19,a.x+.19,a.h-.17,a.z+.19,S0.NY),k0.AB(m,a.x-.235,a.h-.17,a.z-.235,a.x+.235,a.h-.08,a.z+.235),k0.AB(m,a.x-.21,a.h-.08,a.z-.21,a.x+.21,a.h,a.z+.21),k0.cyl(m,[a.x,a.h,a.z],[a.x,a.h+.08,a.z],.08,.06,14,!0),k0.sphere(m,[a.x,a.h+.2,a.z],.135,16,10)}const at=o.WALL_TOP;for(const a of o.RETAIN_WALLS){const u=a.z+a.thick/2,L=a.z-a.thick/2,m=a.x1-a.x0,y=Math.max(1,Math.round(m/2.4)),Y=m/y;for(let X=0;X<y;X++){const r0=a.x0+X*Y,B=r0+Y,w=(r0+B)/2,k=o.groundH(w,u+.35);k0.seed=1.3+X*.19+a.x0*.01,k0.AB(f(t0.STONE,h.wall,.85,k,.3),r0,-.6,L,B,at,u,(X>0?S0.NX:0)|(X<y-1?S0.PX:0)|S0.PY),X%2===0&&k0.AB(f(t0.STONE,[.025,.025,.022],1,k,0),w-.05,k+.22,u-.02,w+.05,k+.3,u+.004,S0.NZ)}const U=[[L-.05,at],[u+.06,at],[u+.072,at+.03,1],[u+.058,at+.08,1],[u+.02,at+.09],[L-.02,at+.09],[L-.05,at+.06]];k0.seed=1.9+a.x0*.01;const a0=f(t0.STONE,h.cope,.75,at-.5,-.92);k0.extrudeX(a0,U,a.x0,a.x1),i0(k0,a0,U,a.x0,a.x1);for(const X of[a.x0,a.x1]){const r0=X===a.x0?1:-1,B=X,w=X+r0*.55,k=Math.min(B,w),C=Math.max(B,w),V=o.groundH((k+C)/2,u+.35),Q=f(t0.STONE,h.curb,.8,V,.3);k0.AB(Q,k,-.6,L-.06,C,at+.3,u+.06,S0.PY),k0.AB(f(t0.STONE,h.cope,.75,V,0),k-.05,at+.3,L-.11,C+.05,at+.39,u+.11)}}D(k0.build(),M,"vetheuil-stairs",!0);const Ie=k0.tris;await e.yieldFrame();const z0=ae(t),Jt=(a,u,L,m,y,Y=0)=>{const U=L/2+Y,a0=m/2+Y,X=Math.min(a0,U),r0=Math.max(0,U-X),B=[-U,0,a0],w=[U,0,a0],k=[-U,0,-a0],C=[U,0,-a0],V=[-r0,y,0],Q=[r0,y,0];r0>.001?(a.quad(B,w,Q,V,u),a.quad(C,k,V,Q,u)):(a.tri(B,w,Q,u),a.tri(C,k,V,u)),a.tri(k,B,V,u),a.tri(w,C,Q,u)};{const a=o.groundH((l.x0+l.x1)/2,l.z1)+3,u=a-4.4,L=a-3,m=(l.x0+l.x1)/2,y=(l.z0+l.z1)/2,Y=f(t0.PLASTER,h.pink,.92,L,2.6),U=f(t0.PLASTER,h.pink,.92,o.groundH(m,l.z0),2.9),a0=[{x0:l.x0+1.35,x1:l.x0+2.25,y0:L+.95,y1:L+1.95},{x0:l.x1-2.25,x1:l.x1-1.35,y0:L+.95,y1:L+1.95},{x0:m+.05,x1:m+1.15,y0:L,y1:L+2}];z0.seed=2.1,s0(z0,Y,l.z1,1,l.x0,l.x1,u,a,a0);for(const N of a0)j(z0,Y,l.z1,N,.22,N!==a0[2]);for(const N of a0.slice(0,2)){const H=z0.count;J(z0,{w:N.x1-N.x0,h:N.y1-N.y0}),P(z0,H,(N.x0+N.x1)/2,N.y0,l.z1,0)}{const N=a0[2],H=l.z1-.12,y0=f(t0.WOOD,h.shutter,.7,L,0);for(let c0=N.x0;c0<N.x1-.001;c0+=(N.x1-N.x0)/6)z0.AB(y0,c0+.004,N.y0,H-.03,c0+(N.x1-N.x0)/6-.004,N.y1,H);for(const c0 of[N.y0+.25,N.y0+1,N.y1-.25])z0.AB(f(t0.WOOD,h.shutter,.7,L,1),N.x0+.06,c0-.07,H,N.x1-.06,c0+.07,H+.03);z0.beam(f(t0.WOOD,h.shutter,.7,L,1),[N.x0+.1,N.y0+.3,H+.015],[N.x1-.1,N.y0+.95,H+.015],.1,.03),z0.AB(f(t0.STONE,h.cope,.8,L,0),N.x0-.1,L-.2,l.z1-.22,N.x1+.1,L+.05,l.z1+.3)}z0.quad([l.x1,u,l.z1],[l.x1,u,l.z0],[l.x1,a,l.z0],[l.x1,a,l.z1],Y,[1,0,0]),z0.quad([l.x0,u,l.z0],[l.x0,u,l.z1],[l.x0,a,l.z1],[l.x0,a,l.z0],Y,[-1,0,0]),z0.quad([l.x1,u,l.z0],[l.x0,u,l.z0],[l.x0,a,l.z0],[l.x1,a,l.z0],U,[0,0,-1]);const X=1.5,r0=.38,B=l.x0-r0,w=l.x1+r0,k=l.z0-r0,C=l.z1+r0,V=a+X,Q=f(t0.TILE,h.tile,.75,a,.53);z0.seed=2.3,z0.quad([B,a,C],[w,a,C],[w,V,y],[B,V,y],Q),z0.quad([w,a,k],[B,a,k],[B,V,y],[w,V,y],Q),z0.quad([B,a-.02,C],[B,V-.02,y],[w,V-.02,y],[w,a-.02,C],f(t0.WOOD,[.3,.26,.2],.8,a,10),[0,-.9,-.4]),z0.quad([w,a-.02,k],[w,V-.02,y],[B,V-.02,y],[B,a-.02,k],f(t0.WOOD,[.3,.26,.2],.8,a,10),[0,-.9,.4]),z0.tri([l.x0,a,l.z0],[l.x0,a,l.z1],[l.x0,V-.02,y],Y),z0.tri([l.x1,a,l.z1],[l.x1,a,l.z0],[l.x1,V-.02,y],Y),z0.cyl(Q,[B-.03,V+.02,y],[w+.03,V+.02,y],.11,.11,10,!0);for(const N of[B,w])z0.beam(f(t0.WOOD,[.32,.27,.2],.8,a,11),[N,a-.05,C],[N,V-.02,y],.04,.16),z0.beam(f(t0.WOOD,[.32,.27,.2],.8,a,11),[N,V-.02,y],[N,a-.05,k],.04,.16);z0.cyl(f(t0.ZINC,h.zinc,.45,L,0),[B,a-.05,C+.04],[w,a-.05,C+.04],.06,.06,8)}for(let a=-22,u=0;a<4;a+=2,u++){const L=a+1,m=o.groundH(o.PINK_WALL_X,L),y=o.PINK_WALL_X;z0.seed=2.5+u*.13,z0.AB(f(t0.PLASTER,h.pink,.92,m,3.3+u),y-.2,m-.4,a-.02,y+.2,m+2.4,a+2.02,S0.PY);const Y=f(t0.TILE,h.tile,.75,m+2.4,.7+u);z0.quad([y+.3,m+2.4,a-.03],[y+.3,m+2.4,a+2.03],[y,m+2.56,a+2.03],[y,m+2.56,a-.03],Y,[.47,.88,0]),z0.quad([y-.3,m+2.4,a+2.03],[y-.3,m+2.4,a-.03],[y,m+2.56,a-.03],[y,m+2.56,a+2.03],Y,[-.47,.88,0]),z0.cyl(Y,[y,m+2.57,a-.03],[y,m+2.57,a+2.03],.06,.06,8),u%2===0&&(z0.AB(f(t0.PLASTER,h.pink,.92,m,4.1+u),y-.28,m-.4,a-.22,y+.28,m+2.55,a+.22,S0.PY),z0.AB(f(t0.STONE,h.cope,.8,m,0),y-.34,m+2.55,a-.28,y+.34,m+2.67,a+.28))}{const a=o.FRONT_WALL_Z,u=o.GATE[0],L=o.GATE[1];for(let U=-26,a0=0;U<26;U+=2,a0++){const X=U+1;if(X>u-1&&X<L+1)continue;const r0=o.groundH(X,a-.3);z0.seed=3.1+a0*.07,z0.AB(f(t0.STONE,h.wall,.85,r0,.24),X-1.02,r0-1.35,a-.21,X+1.02,r0+.95,a+.21,S0.PY),z0.AB(f(t0.STONE,h.cope,.75,r0+.5,-1),X-1.04,r0+.95,a-.26,X+1.04,r0+1.03,a+.26)}for(const U of[u-.25,L+.25]){const a0=o.groundH(U,a-.3),X=f(t0.STONE,h.cope,.75,a0,0);z0.AB(f(t0.STONE,h.curb,.8,a0,.3),U-.25,a0-1.35,a-.25,U+.25,a0+1.65,a+.25,S0.PY),z0.AB(X,U-.3,a0+1.65,a-.3,U+.3,a0+1.76,a+.3),z0.cyl(X,[U,a0+1.76,a],[U,a0+1.84,a],.08,.06,12,!0),z0.sphere(X,[U,a0+1.97,a],.14,14,9)}const m=o.groundH((u+L)/2,a-.3),y=f(t0.IRON,h.gateC,.5,m,0),Y=(u+L)/2;z0.seed=3.9;for(const U of[.25,.85,1.42])z0.beam(y,[u+.02,m+U,a],[L-.02,m+U,a],.04,.04);for(const U of[u+.03,Y-.02,Y+.02,L-.03])z0.beam(y,[U,m+.05,a],[U,m+1.6,a],.045,.045);for(let U=u+.12;U<=L-.1;U+=.14){if(Math.abs(U-Y)<.06)continue;const a0=1.52+.12*Math.cos((U-Y)/(L-u)*Math.PI*2);z0.beam(y,[U,m+.08,a],[U,m+a0,a],.022,.022),z0.cyl(y,[U,m+a0,a],[U,m+a0+.1,a],.03,0,4,!0)}for(let U=u+.19;U<L-.1;U+=.28)z0.torus(y,[U,m+1.135,a],.12,.009,14,4,[1,0,0],[0,1,0])}D(z0.build(),M,"vetheuil-garden-walls",!0);const Q0=z0.tris;await e.yieldFrame();const L0=ae(t);{o.VILLAGE.forEach(([C,V,Q,N,H,y0,c0,A0],W0)=>{const E0=o.groundH(C,V),ft=/6f7a92|7b86a0/.test(A0);L0.seed=4+W0*.37,L0.B(f(t0.VILLAGE,I(c0,.78),.92,E0,W0*1.37+.3),Q,H+2,N,C,E0+(H-2)/2,V,y0,S0.NY);const Ut=L0.count;Jt(L0,f(ft?t0.SLATE:t0.TILE,I(A0,ft?.7:.85),.7,E0+H,W0*.71),Q,N,2.2,.28);const ee=(W0%2?.28:-.3)*Q,xe=(W0%3-1)*.2*N;L0.B(f(t0.PLASTER,I(c0,.7),.9,E0+H,6.1+W0),.55,1.9,.55,ee,1,xe,0,S0.NY),L0.B(f(t0.BRICK,h.brick,.85,E0+H+1.95,0),.62,.12,.62,ee,1.98,xe),P(L0,Ut,C,E0+H,V,y0)});const a=o.CHURCH,u=o.groundH(a.x,a.z),L=f(t0.STONE,I(i.churchStone,.78),.9,u,.42),m=f(t0.SLATE,I(i.churchSlate,.75),.65,u+7,2.2);L0.seed=6.1,L0.AB(L,a.x-9,u-2,a.z-4,a.x+9,u+7,a.z+4,S0.NY);for(let C=0;C<5;C++)for(const V of[-1,1])L0.AB(L,a.x-7.6+C*3.6-.3,u-2,a.z+V*4-(V>0?0:.6),a.x-7.6+C*3.6+.3,u+5.2,a.z+V*4+(V>0?.6:0));for(let C=0;C<4;C++)for(const V of[-1,1])L0.AB(f(t0.INTERIOR,[.06,.06,.07],1,u,0),a.x-5.8+C*3.6-.45,u+2.4,a.z+V*4-.02,a.x-5.8+C*3.6+.45,u+5,a.z+V*4+.02);const y=u+7,Y=u+10.6;L0.quad([a.x-9.3,y,a.z+4.3],[a.x+9.3,y,a.z+4.3],[a.x+9.3,Y,a.z],[a.x-9.3,Y,a.z],m),L0.quad([a.x+9.3,y,a.z-4.3],[a.x-9.3,y,a.z-4.3],[a.x-9.3,Y,a.z],[a.x+9.3,Y,a.z],m),L0.tri([a.x+9,y,a.z+4],[a.x+9,y,a.z-4],[a.x+9,Y-.1,a.z],L),L0.tri([a.x-9,y,a.z-4],[a.x-9,y,a.z+4],[a.x-9,Y-.1,a.z],L);const U=14;for(let C=0;C<U;C++){const V=Math.PI/2+C/U*Math.PI,Q=Math.PI/2+(C+1)/U*Math.PI,N=3.9,H=[a.x-9+Math.cos(V)*N,a.z+Math.sin(V)*N],y0=[a.x-9+Math.cos(Q)*N,a.z+Math.sin(Q)*N];L0.quad([H[0],u-2,H[1]],[y0[0],u-2,y0[1]],[y0[0],u+5.6,y0[1]],[H[0],u+5.6,H[1]],L,g0.norm([Math.cos((V+Q)/2),0,Math.sin((V+Q)/2)])),L0.tri([y0[0]+Math.cos(Q)*.3,u+5.6,y0[1]+Math.sin(Q)*.3],[H[0]+Math.cos(V)*.3,u+5.6,H[1]+Math.sin(V)*.3],[a.x-9,u+8.4,a.z],m)}const a0=a.x+8,X=a.z+1;L0.AB(L,a0-2.5,u-2,X-2.5,a0+2.5,u+15,X+2.5,S0.NY|S0.PY),L0.AB(L,a0-2.7,u+9.6,X-2.7,a0+2.7,u+9.85,X+2.7),L0.AB(L,a0-2.7,u+14.8,X-2.7,a0+2.7,u+15.1,X+2.7);for(const[C,V]of[[1,0],[-1,0],[0,1],[0,-1]])for(const Q of[-1,1]){const N=a0+C*2.5+(V?Q:0),H=X+V*2.5+(C?Q:0);L0.B(f(t0.INTERIOR,[.05,.05,.06],1,u,0),C?.06:.7,2.4,V?.06:.7,N,u+12.4,H)}const r0=8,B=9.5,w=2.45,k=[a0,u+15.1+B,X];for(let C=0;C<r0;C++){const V=(C+.5)/r0*vt,Q=(C+1.5)/r0*vt;L0.tri([a0+Math.cos(Q)*w,u+15.1,X+Math.sin(Q)*w],[a0+Math.cos(V)*w,u+15.1,X+Math.sin(V)*w],k,f(t0.SLATE,I(i.churchSlate,.75),.6,u+15.1,3.3))}L0.cyl(f(t0.IRON,h.ironB,.5,u,0),k,[k[0],k[1]+1.2,k[2]],.05,.03,6),L0.beam(f(t0.IRON,h.ironB,.5,u,0),[k[0]-.35,k[1]+.85,k[2]],[k[0]+.35,k[1]+.85,k[2]],.05,.05)}D(L0.build(),M,"vetheuil-village",!1);const N0=L0.tris;await e.yieldFrame();const bt=o.POTS,Nt=new t.LatheGeometry(or(t,o.POT_PROFILE),Math.max(24,Math.round($0.potSeg)));Nt.deleteAttribute("uv"),Nt.setAttribute("aDelay",new t.InstancedBufferAttribute(new Float32Array(bt.map(a=>a.delay)),1)),Nt.setAttribute("aIdx",new t.InstancedBufferAttribute(new Float32Array(bt.map((a,u)=>u)),1));const me=st(t,e,{uniforms:{uPotW:{value:new t.Vector3(...R(i.potWhite).map((a,u)=>Math.min(.8,a*$0.potWhite/.88*[.93,.97,1][u])))},uPotB:{value:new t.Vector3(...R(i.potCobalt).map(a=>a*.85))},uPotBis:{value:new t.Vector3(.42,.33,.24)},uPotK:{value:new t.Vector4($0.glazeEnv,$0.flash,$0.weather,0)}},vertexShader:Yn,fragmentShader:jn,side:t.DoubleSide});me.name="vetheuil-faience";const Lt=new t.InstancedMesh(Nt,me,bt.length);Lt.name="vetheuil-pots",Lt.userData.ltCaster=!0,Lt.userData.ltDepthMaterial=g,F.push("vetheuil-pots"),Lt.frustumCulled=!1,bt.forEach((a,u)=>Lt.setMatrixAt(u,Y0.compose(Wt.set(a.x,a.y,a.z),Dt.setFromAxisAngle(X0,a.ry),Tt.set(a.s,a.s,a.s)))),Lt.instanceMatrix.needsUpdate=!0,x.add(Lt);const _e=Nt.index?Nt.index.count/3:Nt.attributes.position.count/3,G0=e.random(1881021),C0=st(t,e,{uniforms:{uFlRed:{value:new t.Vector3(...R(o.PAL.red[0]).map(a=>a*.85))},uFlPink:{value:new t.Vector3(...R(o.PAL.pink[0]).map(a=>Math.min(.8,a*.85)))},uFlBlue:{value:new t.Vector3(...R(o.PAL.blue[0]).map(a=>a*.78))}},vertexShader:Kn,fragmentShader:Xn,side:t.DoubleSide});C0.name="vetheuil-pot-flowers";const Ot=new Set(o.POT_FLOWERS.agapanthus);let nt=0;for(const[a,u]of[["geranium",bt.map((L,m)=>m).filter(L=>!Ot.has(L))],["agapanthus",[...Ot]]]){const L=a==="geranium"?tr(t,G0,R):er(t,G0,R);L.setAttribute("aDelay",new t.InstancedBufferAttribute(new Float32Array(u.map(y=>bt[y].delay)),1)),L.setAttribute("aIdx",new t.InstancedBufferAttribute(new Float32Array(u),1));const m=new t.InstancedMesh(L,C0,u.length);m.name="vetheuil-pot-"+a,m.frustumCulled=!1,u.forEach((y,Y)=>{const U=bt[y];m.setMatrixAt(Y,Y0.compose(Wt.set(U.x,U.y,U.z),Dt.setFromAxisAngle(X0,U.ry),Tt.set(U.s,U.s,U.s)))}),m.instanceMatrix.needsUpdate=!0,x.add(m),nt+=L.index.count/3*u.length}await e.yieldFrame();const wt=[{id:"vetheuil-faience",label:"唤醒蓝白花盆",position:[0,o.WALL_TOP+.5,o.WALL_Z],focus:()=>o.faienceFocus(c.state.clock-c.events.bloom),run(){return c.events.bloom=c.events.faience=c.state.clock,"墙头的蓝白瓷盆一只接一只亮起釉光，天竺葵开满了，白蝶沿着石阶飞向屋门。"}}];let It=0,pt=0;const te=[{id:"vetheuil-door",label:"推开屋门",radius:1.9,position:[.2,b.floor+1,b.z1+.9],use(){return It=It>.5?0:1,It?"门开了。屋里飘出亚麻窗帘和蜂蜡的气味，楼梯口放着孩子们的小木鞋。":"你轻轻带上了门。"}}],he=[{type:"box",min:[b.x0-.1,b.z0-.1],max:[b.x1+.1,b.z1+.12]},{type:"box",min:[l.x0-.1,l.z0-.1],max:[l.x1+.1,l.z1+.1]},...o.GATE_PILLARS.map(a=>({type:"circle",center:[a.x,a.z],radius:.3,top:a.h})),...o.RETAIN_WALLS.map(a=>({type:"box",min:[a.x0,a.z-.3],max:[a.x1,a.z+.3],top:o.WALL_TOP+.09})),...o.POTS.slice(-2).map(a=>({type:"circle",center:[a.x,a.z],radius:.4,top:a.y+.7}))],Vt=[0,b.floor+1.2,b.z1+.05];c.anchors.door=Vt;const We=new t.Color("#ffc58a"),gt=(a,u=0)=>Number.isFinite(a)?a:u;let de=0,pe=0;x.traverse(a=>{a.isMesh&&(de++,pe+=(a.geometry.index?a.geometry.index.count/3:a.geometry.attributes.position.count/3)*(a.isInstancedMesh?a.count:1))});const De={steps:j0.length,pots:bt.length,archTris:Math.round(pe),archDrawCalls:de,archCasters:F.length,archParts:{house:ht,door:Qt,shutters:Pe*ue.length,stairs:Ie,walls:Q0,village:N0,pots:_e*bt.length,flowers:nt}};function Ct(a,u){const L=gt(a),m=Math.max(0,gt(u));c.uniforms.uBloom.value.set(L-gt(c.events.bloom,-1e9),L-gt(c.events.faience,-1e9),0,0);const y=o.stairsTimeline(L-gt(c.events.stairs,-1e9));dt(o.clamp01(gt(y.shutters))),d.uArWin.value.copy(We).multiplyScalar(o.clamp01(gt(y.windows))*$0.winGlow*.4);const Y=Math.max(It,o.clamp01(gt(y.door)));pt+=(Y-pt)*(1-Math.exp(-m*3.5)),Math.abs(Y-pt)<1e-4&&(pt=Y),yt.rotation.y=S.openAngle*pt,d.uArDoor.value=pt;const U=yt.rotation.y;Vt[0]=S.pivot[0]+Math.cos(U)*.68,Vt[2]=S.pivot[2]-Math.sin(U)*.68,c.anchors.door=Vt}return Ct(0,0),{group:x,actions:wt,interactables:te,blockers:he,hazards:[],details:[],stats:De,update:Ct,setEntrance(){},setExploring(){},dispose(){vo(x,[g])}}}const sr={"vetheuil-breeze":{duration:9,positions:[[-.3,2.15,9.4],[-2.4,2.2,7.2]],targets:[[-3,7.6,.6],[-.6,6.4,-6]],fov:58,roll:.028},"vetheuil-faience":{duration:9,positions:[[-2.2,3.6,-2.2],[.3,3.7,-3.4]],targets:[[-4.6,2.05,-7.2],[4.8,2.05,-7.2]],fov:44,roll:-.018},"vetheuil-stairs":{duration:10,positions:[[-.5,2.45,.9],[0,6.3,-14]],targets:[[0,2.2,-10],[0,5.3,-22]],fov:52,roll:0}},nr=["头顶看不见的树冠把前景压进蓝绿色的阴影，叶隙漏下的光斑随风在草地、石阶与花盆上游走","一道白色石阶穿过花坛，直通奶油色的屋门；挡土墙头排着八只蓝白日本瓷花盆","右侧几根细树斜穿画面，向阳一面是莫奈的纯橙与朱红笔触","树冠、花丛与草地层层叠叠，阴影里是蓝紫色，逆光的叶片透出黄绿","空气里飘着被阳光点亮的花粉，几只白蝶在花丛间打转","前墙外是下坡的韦特伊村与教堂、塞纳河和层层远丘，薄霭把一切融成奶白"],rr=["vetheuil-breeze","vetheuil-faience","vetheuil-stairs"];async function lr(e,t){const o=t&&typeof t.yieldFrame=="function"?t.yieldFrame:null,c=async()=>{o&&await o()};e&&e.isTexture&&(e.userData.keep=!0);const x=new Aa;x.name="garden-vetheuil";const i=Ys(wo),b={THREE:wo,layout:Zs,shared:i,glow:e,root:x,yieldFrame:c,random:z=>Sa(z),light:null},l=await bn(b);b.light=l,x.add(l.group),await c();const G=await qn(b);x.add(G.group),await c();const S=await ar(b);x.add(S.group),await c();const p=[l,G,S],R=new Map;for(const z of p)for(const P of z.actions||[])R.set(P.id,P);const I=rr.map(z=>R.get(z)).filter(Boolean).map(z=>{const P=z.shot||sr[z.id];return P?Object.assign(z,{shot:P}):z}),T=(z,P)=>{let s0=G.heightAt?G.heightAt(z,P):eo(z,P);return Number.isFinite(s0)||(s0=eo(z,P)),s0},f={spawn:[Ae[0],T(Ae[0],Ae[1])+oo,Ae[1]],spawnTarget:oa.slice(),eyeHeight:oo,speed:aa,flyCeiling:sa,heightAt:T,bounds:{type:ao.type,points:ao.points.map(z=>z.slice())},edge:{...na},blockers:p.flatMap(z=>z.blockers||[]),hazards:p.flatMap(z=>z.hazards||[]),interactables:p.flatMap(z=>z.interactables||[])};let h=0,d=!0,M=!1,g=1,F=!1;function D(z){z=Math.min(1,Math.max(0,Number.isFinite(z)?z:1)),g=z,i.uniforms.uEntrance.value=z;for(const P of p)P.setEntrance&&P.setEntrance(z)}function $(z,P,s0){if(F)return;const j=d?so(P):0;h+=j,i.state.clock=h,i.state.dt=j,i.state.camera=s0||null,i.state.motion=d,i.uniforms.uTime.value=h;for(const i0 of p)i0.update&&i0.update(h,j,s0)}function e0(z){if(z=!!z,z!==M){M=z,i.state.exploring=z,i.uniforms.uExplore.value=z?1:0;for(const P of p)P.setExploring&&P.setExploring(z);f.blockers=p.flatMap(P=>P.blockers||[]),f.hazards=p.flatMap(P=>P.hazards||[]),f.interactables=p.flatMap(P=>P.interactables||[])}}function _(){for(const z of p)z.prepareExplore&&z.prepareExplore()}function E(){if(!F){F=!0;for(const z of[...p].reverse())try{z.dispose&&z.dispose()}catch(P){console.error(P)}}}return D(1),$(0,0),{group:x,view:{position:[...Ce],target:[...ke],fov:Wo,exposure:.85,environment:.12,bloom:[.14,.55,.88],background:To,orbitScale:Do,...l.view||{}},details:p.flatMap(z=>z.details||[]).concat(nr).slice(0,8),actions:I,explore:f,get entranceValue(){return g},setEntrance:D,setMotion(z){d=!!z},setExploring:e0,prepareExplore:_,interact(z){i.events.breeze=i.state.clock;const P=I[z];P&&typeof P.react=="function"&&P.react()},update:$,dispose:E,stats:Object.assign({},...p.map(z=>z.stats||{}))}}const fr={subtitle:"Light falls through the leaves like summer rain.",location:"VÉTHEUIL · SUMMER 1881",caption:"树荫把午后碎成一地金币，石阶一路亮到门前。",poem:`把午后交给风，
让光一级一级，替你走上台阶。`,action:"走进叶隙的光",response:"愿你停留的每一个午后，都有光从叶间落下。",transition:"穿过树荫，走进那个夏天的午后。",features:["叶隙光斑与浮动的花粉","蓝白花盆与通往屋门的石阶","斜穿画面的细树与橙色笔触"],chord:[53,60,64,69]};export{lr as createScene,fr as story};
