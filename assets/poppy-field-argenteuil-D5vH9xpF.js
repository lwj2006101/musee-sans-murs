import{G as Xa,a8 as Lo}from"./three-WDu9lCLB.js";import{s as Qa}from"./index-4nYvZeOU.js";const la=Math.PI*2,Ja=(o,e,t)=>o<e?e:o>t?t:o,Nt=o=>o<0?0:o>1?1:o,at=(o,e,t)=>{const l=Nt((t-o)/(e-o));return l*l*(3-2*l)},dt=(o,e,t)=>o+(e-o)*t,tn=dt,ua=o=>{const e=Nt(o);return e*e*e*(e*(e*6-15)+10)},en=ua,eo=(o,e=0)=>Number.isFinite(o)?o:e,Ot=o=>{const e=(+o).toFixed(4);return e.includes(".")?e:e+".0"},pa=(o,e)=>Math.atan2(-(e[0]-o[0]),-(e[2]-o[2])),da=(o,e)=>Math.atan2(e[1]-o[1],Math.hypot(e[0]-o[0],e[2]-o[2])),so=32768,on=so-1,Yo=new Int32Array(so).fill(-2147483648),Zo=new Int32Array(so),Xo=new Float64Array(so),Qo=o=>{const e=o|0;return e>o?e-1:e};function Ge(o,e){const t=(o*73856093^e*19349663)&on;if(Yo[t]===o&&Zo[t]===e)return Xo[t];const l=Math.sin(o*127.1+e*311.7)*43758.5453123,u=l-Math.floor(l);return Yo[t]=o,Zo[t]=e,Xo[t]=u,u}function ke(o,e){const t=Qo(o),l=Qo(e),u=o-t,r=e-l,w=u*u*(3-2*u),i=r*r*(3-2*r),p=Ge(t,l),v=Ge(t+1,l),g=Ge(t,l+1),m=Ge(t+1,l+1);return dt(dt(p,v,w),dt(g,m,w),i)}function he(o,e,t=4){let l=0,u=.5,r=1,w=0;for(let i=0;i<t;i++)l+=u*ke(o*r+i*17.3,e*r-i*9.1),w+=u,r*=2.03,u*=.5;return l/w}const fa=o=>{const e=parseInt(o.slice(1),16);return[e>>16&255,e>>8&255,e&255]},an=o=>o<=.04045?o/12.92:Math.pow((o+.055)/1.055,2.4),j0=o=>fa(o).map(e=>an(e/255)),nn=(o,e,t)=>[o[0]+(e[0]-o[0])*t,o[1]+(e[1]-o[1])*t,o[2]+(e[2]-o[2])*t],sn=(o,e)=>[o[0]*e,o[1]*e,o[2]*e],Dt=[2,2.55,13],ve=[-3,2.4,-40],ma=50,ha=10,rn=(()=>{const o=ve.map((t,l)=>t-Dt[l]),e=Math.hypot(...o);return o.map(t=>t/e)})(),cn=pa(Dt,ve),ln=da(Dt,ve),un=-.1501,va="#a9b7c0",ya=(()=>{const o=[.45,.8,.2],e=Math.hypot(...o);return o.map(t=>t/e)})(),pn=[1,.95,.86],dn=[.42,.52,.66],fn=[.3,.29,.2],xa="#a9b7c0",mn=.0036,wa="#5683bd",ga="#8d8372",hn=1200,vn={scale:.0042,off0:[.13,.41],drift:[.0021,.0012],depth:.24,skyDrift:9e-4},Fo=[.62,.3],yn=o=>.85+.25*Math.sin(o*.21)+.15*Math.sin(o*.53+1.3),Po=[-46,-56],Co=[.6,.8],ba=13,Ma=110,Sa=15,xn=24,zo=[-46,0,-56],wn=o=>{const e=Math.min(78,Math.max(8,13*o-6)),t=zo[0]+.6*e,l=zo[2]+.8*e;return[t,ro(t,l)+1.8,l]},wt=[-44,-24],Re=[-8,-76],oo=Math.hypot(Re[0]-wt[0],Re[1]-wt[1]),He=[(Re[0]-wt[0])/oo,(Re[1]-wt[1])/oo],Be=(()=>{let o=[-He[1],He[0]];return(Dt[0]-wt[0])*o[0]+(Dt[2]-wt[1])*o[1]<0&&(o=[-o[0],-o[1]]),o})(),La=(o,e)=>(o-wt[0])*Be[0]+(e-wt[1])*Be[1];function Aa(o,e){const t=o-wt[0],l=e-wt[1],u=(t*He[0]+l*He[1])/oo,r=t*Be[0]+l*Be[1],w=4.5+1.1*Math.min(1.2,Math.max(0,u)),i=Math.pow(Math.max(0,1-Math.max(0,r-3)/36),2.4),p=at(-52,-3,r),v=at(-3,3,r),g=dt(p,i,v)*(1-.03*(1-Math.abs(Nt((r+3)/6)*2-1)));return w*g*at(1.6,.95,u)*at(-2.5,-.8,u)}function ro(o,e){let t=Aa(o,e)+2.3*at(8,-80,e)+1.3*at(30,120,e);t+=.55*(he(o*.022+3.1,e*.022-1.7,3)-.5)+.12*(ke(o*.16,e*.16)-.5);const l=o-5,u=e+15,r=Math.sqrt(l*l+u*u);if(r>200){const w=l/r,i=u/r;t+=at(200,640,r)*(9+34*he(w*2.3+7.7,i*2.3+3.3,3)+10*ke(w*9+1,i*9+2))}return t}const Oo=(o,e)=>eo(ro(eo(o),eo(e))),gn=[5,-15],bn={n:320,cx:5,cz:-15,warp:o=>150*o+850*o*o*o*o*o},Na=[[-31,-47],[-23,-35.9],[-16.5,-25],[-9.5,-14],[-3.5,-4.5],[.8,2.2],[3.3,6.9],[4.4,12.5],[3.6,22],[.5,34],[-4,48]],y0={x0:-70,z0:-84,cell:.5,nx:220,nz:300,d:null,s:null};let Xt=null;function _a(o){if(Xt)return Xt;const e=new o.CatmullRomCurve3(Na.map(([y,f])=>new o.Vector3(y,0,f)),!1,"centripetal");e.arcLengthDivisions=2e3;const t=700,l=[],u=new o.Vector3;for(let y=0;y<=t;y++)e.getPointAt(y/t,u),l.push([u.x,u.z]);const r=e.getLength();y0.d=new Float32Array(y0.nx*y0.nz).fill(99),y0.s=new Float32Array(y0.nx*y0.nz).fill(-1);const w=4.5;for(let y=0;y<t;y++){const[f,b]=l[y],[x,D]=l[y+1],z=Math.floor((Math.min(f,x)-w-y0.x0)/y0.cell),A=Math.ceil((Math.max(f,x)+w-y0.x0)/y0.cell),B=Math.floor((Math.min(b,D)-w-y0.z0)/y0.cell),e0=Math.ceil((Math.max(b,D)+w-y0.z0)/y0.cell),w0=x-f,$=D-b,m0=w0*w0+$*$||1e-9;for(let G=Math.max(0,B);G<=Math.min(y0.nz-1,e0);G++)for(let n0=Math.max(0,z);n0<=Math.min(y0.nx-1,A);n0++){const i0=y0.x0+n0*y0.cell,M0=y0.z0+G*y0.cell,O=Nt(((i0-f)*w0+(M0-b)*$)/m0),Q=i0-f-w0*O,J=M0-b-$*O,T=Math.sqrt(Q*Q+J*J),K=G*y0.nx+n0;T<y0.d[K]&&(y0.d[K]=T,y0.s[K]=(y+O)/t*r)}}const i=(y,f)=>{let b=0,x=1e9;const D=new o.Vector3;for(let z=0;z<=2e3;z++){e.getPointAt(z/2e3,D);const A=Math.hypot(D.x-y,D.z-f);A<x&&(x=A,b=z/2e3*r)}return b},p=i(Do[0],Do[1]),v=i(Wo[0],Wo[1])-1.6,g=Math.max(4,(v-p)/Pa),m=new o.Vector3;return Xt={curve:e,len:r,S_UP:p,S_LOW:v,ECHO_WALK:g,sOf:i,pathAt:y=>(e.getPointAt(Nt(y/r),m),[m.x,ro(m.x,m.z),m.z]),pathDir:y=>{e.getTangentAt(Nt(y/r),m);const f=Math.hypot(m.x,m.z)||1;return[m.x/f,m.z/f]}},Xt}const Mn=()=>{if(!Xt)throw new Error("poppy layout: call buildPath(THREE) first");return Xt};function Fa(o,e){if(!y0.d)return 99;const t=(o-y0.x0)/y0.cell,l=(e-y0.z0)/y0.cell;if(!(t>=0&&l>=0&&t<y0.nx-1&&l<y0.nz-1))return 99;const u=t|0,r=l|0,w=t-u,i=l-r,p=r*y0.nx+u,v=y0.d;return dt(dt(v[p],v[p+1],w),dt(v[p+y0.nx],v[p+y0.nx+1],w),i)}function Sn(o,e){if(!y0.s)return-1;const t=Math.round((o-y0.x0)/y0.cell),l=Math.round((e-y0.z0)/y0.cell);return t>=0&&l>=0&&t<y0.nx&&l<y0.nz?y0.s[l*y0.nx+t]:-1}const Wt=[[-160,-20],[-120,-14],[-47,-3.6],[-11,1.3],[0,2.5],[6,3.1],[14,3.8],[40,1.5],[80,-6],[140,-14]];function Ro(o){if(o<=Wt[0][0])return Wt[0][1];for(let e=1;e<Wt.length;e++)if(o<=Wt[e][0]){const[t,l]=Wt[e-1],[u,r]=Wt[e];return dt(l,r,(o-t)/(u-t))}return Wt[Wt.length-1][1]}function Ln(o,e){const t=Ro(e)+7*(he(o*.06+9.2,e*.06+2.4,3)-.5);let l=at(-1.5,5.5,t-o);l*=.42+.58*at(.3,.64,he(o*.04-3.3,e*.04+8.1,3)),l*=1-.55*at(-6,-40,La(o,e)),l=Math.max(l,.07*at(.7,.86,ke(o*.21+4.4,e*.21-2.2))),l=Math.max(l,.95*Math.exp(-((o-4.2)**2)/16-(e-9.6)**2/7)),l=Math.max(l,.8*Math.exp(-((o-1.6)**2)/5-(e-5.4)**2/4)),l*=.5+.5*at(.2,1.1,Fa(o,e));const u=o-To[0],r=e-To[1];return l*=at(12.25,36,u*u+r*r),Nt(l)}const An=(o,e)=>at(-2,6,o-Ro(e)-3*(he(o*.05+1,e*.05+5,2)-.5)),Nn={c:[3,-58],rx:17,rz:5.5},Wo=[3.3,6.9],_n=[2.3,5.8],Do=[-23,-35.9],Fn=[-24.1,-35.5],Pn=.42,Cn=.2,zn=[-.42,1.2,.22],On=[-.42,0,.82],Wn=[3.0062,1.0568,7.2721],Dn=[-1,0,.25],Tn=-1.1,Gn=15,In=o=>[o,[o[0]-.4,o[1]+1.3,o[2]-.3],[-1,6,-5],[-7.5,9.5,-15],[-13,8,-9],[-7,5.6,-1],[-.6,3.4,4.4],[o[0]+.3,o[1]+.5,o[2]+.4],o.slice()],kn=o=>(o=Nt(o),o*o*(3-2*o)*.35+o*.65),Pa=1.9,Rn={fadeOut:[-.5,2],burstAt:-.3,burstLen:11,trailOut:[8,16],home:9,fadeIn:[9,11.5],end:16},To=[-17.8,-43.3],Hn=[[-30,-48,11,3.6],[-33.5,-42.5,10,3.3],[-27,-53,12,3.8],[-38.5,-37,9,3],[-24,-49.5,10,3.2],[-42,-32,8.5,3],[-45,-47,12,3.9],[-50,-40,11,3.6],[-55,-30,9.5,3.2],[-60,-46,12,4],[-21,-56,9,3]],Bn=[[-36,-40,17,3],[-64,-38,15,2.8]],En=[[-8,-86.192,"poplar",9.7626,3.4143],[2.1023,-85.2563,"round",11.3442,3.7623],[23.0498,-88.2915,"round",10.5745,2.9891],[32.2204,-90.3119,"round",8.0533,3.5996],[40.431,-85.6469,"round",9.499,2.8089],[50.3317,-88.3993,"round",8.0573,4.2787],[59.6158,-89.1337,"round",10.6411,2.9416],[70.6279,-86.2857,"round",10.5117,2.9038],[80.017,-89.3335,"round",11.3235,3.146],[97.7789,-93.1228,"poplar",9.5506,3.1251],[108.0006,-90.6483,"round",9.6667,3.8031],[117.8863,-94.5301,"round",8.928,3.0495]],Un=[[-6.8,5.6,1.4],[-7.4,2,1.1],[13.5,6.6,1.3],[15.8,3.6,1],[-3.6,7.8,.9],[4.2,7.9,.8]],Vn=[[135,-15,"round",12.4332,3.7659],[136.8907,2.7861,"round",8.1956,3.3129],[136.3382,12.1822,"round",12.6682,4.3948],[134.816,20.3284,"round",12.5487,3.0446],[131.6312,29.7372,"round",12.3973,3.7502],[127.4404,37.7976,"round",8.8674,4.2867],[122.6224,44.597,"round",8.2164,3.0058],[115.3496,52.3394,"round",10.5131,3.8461],[106.7279,59.2863,"poplar",11.3022,3.9956],[97.674,64.9706,"round",11.8,3.0342],[88.8413,69.4203,"poplar",8.9199,3.5921],[79.4311,73.2689,"round",12.8029,4.3127],[68.8233,76.7338,"round",8.3464,3.3405],[58.4392,79.3833,"round",8.1357,3.4185],[37.4166,82.8639,"poplar",11.1707,3.1815],[14.4988,84.1122,"round",9.5501,3.2639],[-4.3264,83.1877,"round",8.8155,3.9591],[-15.1343,81.8095,"round",9.6487,4.327],[-25.8625,79.7772,"round",10.903,3.4081],[-35.2359,77.4186,"round",10.6816,3.6276],[-44.9795,74.3472,"round",9.6951,3.2913],[-54.0896,70.8634,"round",10.1827,3.955],[-61.8403,67.401,"round",10.8063,4.6065],[-70.831,62.7658,"round",11.5149,3.5933],[-78.1731,58.443,"round",11.637,3.1787],[-84.814,54.0699,"round",11.7258,4.7609],[-92.9865,47.9956,"round",8.9223,4.3093],[-106.2463,36.046,"round",8.037,3.8977],[-112.0148,29.7126,"round",10.0595,4.5897],[-117.6019,22.5736,"round",8.5413,3.7069],[-122.8918,14.4079,"round",12.8857,3.4185],[-127.079,6.2369,"round",8.334,3.4444],[-129.8654,-.8871,"poplar",12.7371,3.3455],[-131.9638,-8.43,"round",10.6067,4.0376],[-133.2513,-16.4481,"poplar",10.4909,4.0688],[-133.4974,-26.6532,"round",12.4887,4.6527],[-132.1274,-37.1023,"poplar",8.4087,3.3387],[-127.3548,-51.7782,"round",9.7785,4.3318],[-123.7897,-58.8804,"round",8.401,3.7481],[-119.0993,-66.3378,"poplar",9.0835,4.1377],[-113.1074,-74.091,"poplar",10.9744,3.8397],[-98.5624,-88.3808,"round",11.8845,3.8777],[-89.9886,-94.9285,"round",12.1513,3.3679],[-82.8024,-99.6522,"round",9.2189,4.7185],[-74.4442,-104.4113,"round",12.7239,4.7619],[-64.4063,-109.212,"round",10.2404,3.3687],[-47.7936,-115.206,"round",9.9414,4.0355],[-38.0704,-117.6638,"round",12.3547,4.1897],[-29.011,-119.2814,"poplar",12.8708,4.4479],[-19.1374,-120.3179,"round",12.5691,3.1885],[-9.2981,-120.609,"round",8.3867,4.7769],[.3627,-120.1905,"poplar",9.2382,4.7233],[17.4393,-117.824,"round",9.3945,4.5569],[27.4561,-115.5371,"poplar",8.2035,3.3452],[37.6709,-112.5836,"round",12.2759,3.6862],[47.573,-109.1703,"poplar",11.6948,4.7695],[55.8247,-105.9404,"poplar",12.6655,3.9705],[66.987,-101.0386,"round",8.3521,4.5745],[77.6654,-95.7743,"round",9.2157,3.1083],[87.1606,-90.5855,"round",9.0313,3.1629],[96.9251,-84.6696,"poplar",11.354,3.0218],[104.0673,-79.8854,"poplar",8.0025,4.1467],[111.9679,-74.0088,"round",11.1714,3.5445],[120.3691,-66.8231,"round",12.9102,4.3057],[126.6895,-60.4583,"poplar",11.773,4.7581],[132.4682,-53.4523,"round",9.1239,4.2257],[137.5075,-45.6469,"round",12.7336,4.1079],[143.7103,-28.7929,"round",11.6589,3.0807],[144.6209,-20.3981,"round",9.3723,3.406]],qn=[[-109.0603,-294.9047,7.9423],[314.3937,40.4129,5.3569],[-69.3475,204.5742,5.3937],[-204.0614,140.2586,7.1661],[307.3027,-147.3647,8.8903],[266.9263,257.9106,6.0648],[231.1112,-35.6766,8.9005],[94.419,-314.0901,7.0001],[312.7327,-122.9511,5.2877],[386.6183,83.09,7.1887],[-186.5564,304.6849,5.0595],[-207.6037,-7.7266,5.867],[-208.9837,-271.3472,8.1183],[-38.4179,-345.73,6.0407],[12.5464,212.9426,5.0109],[98.5868,203.366,8.2352],[-269.6264,238.5863,6.6787],[193.5861,150.5068,8.2453],[360.9036,117.0316,6.2074],[-317.8735,-44.7559,6.8854],[237.9748,-24.3894,8.5776],[261.5675,102.2803,7.7395],[-304.143,-158.2518,8.4141],[252.1367,121.4132,6.911],[5.6693,-321.4569,7.7364],[-188.9126,99.5324,6.7728],[231.8586,32.9606,5.7085],[-190.2881,70.7812,5.7175],[-237.9114,215.9154,8.389],[352.5201,-169.5688,7.9072],[211.7454,280.3867,6.481],[267.8018,131.5468,5.0234],[235.258,76.4568,5.0819],[-171.7642,214.4477,6.0173],[333.0368,179.3249,5.434],[-382.2349,37.2601,6.8594],[-327.0416,147.7927,6.6739],[-129.8842,142.3743,8.29],[-316.5746,111.5943,7.5827],[199.7673,32.6797,5.5687],[-335.5876,-169.1709,8.3363],[-208.7609,-162.0013,6.2249],[-50.8973,261.5033,8.2548],[268.587,244.5643,7.8072],[331.7386,27.7209,7.5531],[-139.2464,-199.6975,7.6339],[143.0799,124.6558,5.0904],[346.2118,102.0835,8.5429],[57.4347,-293.528,8.1207],[205.8998,53.6269,8.6416],[267.9062,-114.5613,6.0422],[291.6469,180.0513,7.0569],[-60.3927,235.8365,8.1479],[-139.4259,309.9106,5.6851],[167.3419,220.4313,5.3752],[-363.9709,44.0544,6.9422],[-241.4133,60.1255,8.0561],[216.2904,-196.3946,7.5137],[-229.2051,-285.3002,7.6672],[-238.0516,249.8027,8.1046],[-182.9724,-189.2529,6.5793],[157.8756,251.6715,7.1895],[-34.055,-211.0351,7.8082],[256.5538,-185.509,6.7625],[-169.2432,-132.3747,8.7638],[-214.9363,-33.1114,6.0871],[141.2091,289.3695,7.0008],[146.353,237.0125,7.4465],[-164.0879,-213.4514,5.9684],[34.4092,282.3332,5.8934]],fe=[9,-86],jn=[{min:[3.8,-89.7],max:[14.2,-82.3]},{min:[14.4,-87.5],max:[20.8,-82.1]}],$n=fe[1]+7.2,Kn=[[fe[0]-9,fe[0]-1.1],[fe[0]+1.1,fe[0]+14]],Yn=[[74,-22,1],[83,-35,.86],[66,-41,.93]],Zn=[3.6,15.4],Xn=[-5.5,2.5],Qn=[.85,1.25],Jn=[-2.7,.8],ts=[[-70,-330,!0],[-52,-336,!1],[-88,-322,!1],[150,-290,!0],[168,-300,!1]],es=[[8,-2],[12,6],[-4,-10],[20,-20],[30,4],[-14,-26],[6,-40],[40,-30],[-30,-10],[15,25],[-10,20],[55,-10],[64,-30],[-2,3]],Ca=1.62,Ie=[1.2,11.4],za=ve.slice(),Oa=3,Wa=40,Da={style:"wind",width:12},Ht=(()=>{const o=[];for(let e=0;e<28;e++){const t=e/28*la,l=Math.cos(t),u=Math.sin(t),r=112+6*Math.sin(t*3),w=u<0?86:82;o.push([+(5+r*l).toFixed(2),+(-14+w*u*(1+.04*Math.cos(t*2))).toFixed(2)])}return o})(),Go={type:"polygon",points:Ht};function Ta(o,e,t=Ht){let l=!1;for(let u=0,r=t.length-1;u<t.length;r=u++){const[w,i]=t[u],[p,v]=t[r];i>e!=v>e&&o<(p-w)*(e-i)/(v-i||1e-9)+w&&(l=!l)}return l}function Io(o,e){if(Ta(o,e,Ht))return 0;let t=1e9;for(let l=0,u=Ht.length-1;l<Ht.length;u=l++){const[r,w]=Ht[u],[i,p]=Ht[l],v=i-r,g=p-w,m=Nt(((o-r)*v+(e-w)*g)/(v*v+g*g||1e-9)),S=o-r-v*m,N=e-w-g*m;t=Math.min(t,Math.sqrt(S*S+N*N))}return t}const A0={x0:-170,z0:-160,cell:2,nx:180,nz:150,d:null};function os(o,e){if(!A0.d){const g=new Float32Array(A0.nx*A0.nz);for(let m=0;m<A0.nz;m++)for(let S=0;S<A0.nx;S++)g[m*A0.nx+S]=Io(A0.x0+S*A0.cell,A0.z0+m*A0.cell);A0.d=g}const t=(o-A0.x0)/A0.cell,l=(e-A0.z0)/A0.cell;if(!(t>=0&&l>=0&&t<A0.nx-1&&l<A0.nz-1))return Io(o,e);const u=t|0,r=l|0,w=t-u,i=l-r,p=r*A0.nx+u,v=A0.d;return dt(dt(v[p],v[p+1],w),dt(v[p+A0.nx],v[p+A0.nx+1],w),i)}let Ze=null;function Ga(o,e=async()=>{}){return Ze||(Ze=(async()=>{if(_a(o),await e(),!A0.d){const t=new Float32Array(A0.nx*A0.nz);for(let l=0;l<A0.nz;l++){for(let u=0;u<A0.nx;u++)t[l*A0.nx+u]=Io(A0.x0+u*A0.cell,A0.z0+l*A0.cell);l%12===11&&await e()}A0.d||(A0.d=t)}return Xt})(),Ze)}const as={slope:j0("#5f6e30"),slopeLush:j0("#4b5c2a"),slopeSun:j0("#848640"),slopeOchre:j0("#8c7d42"),meadow:j0("#8e8e74"),meadowLilac:j0("#8f849a"),meadowStraw:j0("#a29d74"),meadowGreen:j0("#76845a"),path:j0("#9c8a82"),strip:j0("#a3ad4e"),under:j0("#3b4a2c"),far:j0("#6f7d63"),poppy:[j0("#d8331b"),j0("#e2472a"),j0("#c42716"),j0("#e65a2c"),j0("#cf3a22"),j0("#b8231a")]},ns={pSkyBlue:"#5a8e9c",pSkyBlueHi:"#94bfcd",pCloudLit:"#e0d8cd",pCloudShade:"#d6d5ce",pCloudGrey:"#beb7ab",pHorizon:"#c3c4bd",zenith:wa,haze:xa,canvas:ga,pPoppy:"#ab482f",pPoppyFar:"#a24c35",pSlope:"#454c22",pSlopeMid:"#725a3f",pMeadowLilac:"#7e735d",pMeadowStraw:"#72684e",pMeadowNear:"#67603b",pStrip:"#746f3f",pPath:"#7c6c49",pButtercup:"#999748",poppy:["#d8331b","#e2472a","#c42716","#e65a2c","#cf3a22","#b8231a"],slope:"#5f6e30",meadow:"#8e8e74",meadowLilac:"#8f849a",meadowStraw:"#a29d74",strip:"#a3ad4e",pTreeDark:"#191c0d",pTreeLit:"#5c5538",pRowTree:"#37372f",pRoof:"#a7746b",pWall:"#947a69",treeBase:["#283e2a","#2e4733","#344f30","#2a4237","#3a522e"],treeLit:"#71884a",treeCool:"#2b3d48",trunk:"#4a4036",roof:"#b4544a",roofHi:"#c9716a",wall:"#cbb6a2",wallHi:"#ddc9b4",shutter:"#6b7d6c",stone:"#a99c8a",hay:"#a98f55",hayHi:"#c7ab6a",hayShade:"#7c7a92",village:"#8d909e",villageRoof:"#9a7f7a",pDress:"#4e4940",pJacket:"#261f14",pParasol:"#294755",pHat:"#c9b78d",pChildHat:"#a1704f",pChildSmock:"#847655",pUpperWoman:"#181912",pUpperChild:"#6d6651"},ss={lowWoman:{skirtLo:"#5b6182",skirtHi:"#8e92ab",jacket:"#2f2a28",skin:"#cfae94",hair:"#4a3426",hat:"#ddd5c2",ribbon:"#26262c",flower:"#3e6a92",glove:"#3a3330",collar:"#d8d2c4"},lowChild:{smock:"#d9d1bf",smockShade:"#a6a0a8",skin:"#d3b39a",hair:"#8a6a45",hat:"#d6bf86",band:"#b83a26",stem:"#4c6a2c",poppy:"#d8361d"},lowParasol:{canopy:"#3c63b0",rim:"#7ca2d8",shaft:"#4a3a2c",rib:"#2c3f6e"},upWoman:{skirtLo:"#2a2b35",skirtHi:"#40414e",jacket:"#222228",skin:"#c9a991",hair:"#3a2a20",hat:"#d8d4c8",ribbon:"#1d1d22",flower:"#e2ddd0",glove:"#2a2626",collar:"#c9c4b8"},upChild:{smock:"#d2cdc0",smockShade:"#9d99a2",skin:"#d0b09a",hair:"#7b5e40",hat:"#d4c79e",band:"#9b3524",stem:"#4c6a2c",poppy:"#c9321c"},upParasol:{canopy:"#33403a",rim:"#56645a",shaft:"#3a3028",rib:"#20261f"}},rs=Object.freeze(Object.defineProperty({__proto__:null,BACKGROUND:va,BIG_TREE:To,BOUNDS:Ht,BUTTERFLY_HOMES:es,CANVAS:ga,CLOUD:vn,EASEL:Zn,ECHO:Rn,ECHO_SPEED:Pa,EDGE:Da,EDGE_TAB:Wt,EYE:Ca,FAR_COPSES:qn,FIG_COLORS:ss,FLY_CEILING:Wa,GARDEN_WALL:Kn,GARDEN_WALL_Z:$n,GND_AMB:fn,GROVE:Hn,GUST_DIR:Co,GUST_FROM:zo,GUST_LEN:Sa,GUST_O:Po,GUST_PETALS:xn,GUST_SPEED:ba,GUST_W2:Ma,HAND:zn,HAYSTACKS:Yn,HAY_SEAT_OFF:Jn,HAZE:xa,HAZE_DEN:mn,HEAD_TURN:Tn,HEDGE:Vn,HILL_A:wt,HILL_B:Re,HILL_L:oo,HILL_N:Be,HILL_U:He,HORIZON_R:hn,HOUSE:fe,HOUSE_BOXES:jn,HOUSE_SHRUBS:Un,LIE_SPOT:Xn,LOWC_YAW:Cn,LOWER_CHILD:_n,LOWER_WOMAN:Wo,LOW_YAW:Pn,PAL:ns,PAL_V1:as,PARASOL_DUR:Gn,PARASOL_HAND0:Wn,PARASOL_TILT:On,PATH_PTS:Na,POPLARS:Bn,SKY_AMB:dn,SPAWN:Ie,SPAWN_TARGET:za,SPEED:Oa,STRIP:Nn,SUN_COL:pn,SUN_DIR:ya,TAU:la,TERRAIN_C:gn,TERRAIN_GRID:bn,TREE_ROW:En,TREE_SEAT_OFF:Qn,UPPER_CHILD:Fn,UPPER_WOMAN:Do,UP_CHILD_OFF:Dn,VIEW_DIR:rn,VIEW_FOV:ma,VIEW_GROUND:un,VIEW_ORBIT:ha,VIEW_PITCH:ln,VIEW_POS:Dt,VIEW_TARGET:ve,VIEW_YAW:cn,VILLAGE:ts,WALK_BOUNDS:Go,WIND:Fo,ZENITH:wa,breathe:yn,buildPath:_a,clamp:Ja,clamp01:Nt,ease:ua,edgeX:Ro,fbm:he,fin:eo,fx:Ot,groundH:ro,gustFocusAt:wn,hash2:Ge,heightAt:Oo,hillAt:Aa,hillN:La,hx:fa,insidePoly:Ta,lerp:dt,lin3:j0,meadowness:An,mix:tn,mix3:nn,mul3:sn,outsideDist:os,parasolK:kn,parasolPath:In,path:Mn,pathDist:Fa,pathS:Sn,pitchTo:da,poppyDens:Ln,prepare:Ga,s5:en,sstep:at,vnoise:ke,yawTo:pa},Symbol.toStringTag,{value:"Module"}));function is(o){return{uniforms:{uTime:{value:0},uEntrance:{value:1},uWind:{value:new o.Vector4(Fo[0],Fo[1],1,0)},uGust:{value:new o.Vector4(-1e4,0,Sa,0)},uTrail:{value:new o.Vector4(-100,0,0,0)},uExplore:{value:0}},events:{gust:-1e9,parasol:-1e9,echo:-1e9},state:{clock:0,dt:0,camera:null,exploring:!1,motion:!0},anchors:{parasol:null,upper:null,gust:null}}}const Jo=`
uniform float uTime;
uniform float uEntrance;
uniform vec4 uWind;
uniform vec4 uGust;
uniform vec4 uTrail;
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
const vec2 CM_GUST_O = vec2(${Ot(Po[0])}, ${Ot(Po[1])});
const vec2 CM_GUST_DIR = vec2(${Ot(Co[0])}, ${Ot(Co[1])});
float cmGustBand(vec2 p) {
  float t = uTime - uGust.x;
  float len = max(uGust.z, 0.001);
  float s = dot(p - CM_GUST_O, CM_GUST_DIR) - t * ${Ot(ba)};
  return uGust.y * exp(-s * s / ${Ot(Ma)}) * clamp(t * 1.5, 0.0, 1.0) * clamp(1.0 - t / len, 0.0, 1.0);
}
vec2 cmWindBend(vec2 p) {
  float w1 = sin(dot(p, vec2(0.13, 0.05)) + uTime * 1.25);
  float w2 = sin(dot(p, vec2(-0.04, 0.17)) * 1.3 + uTime * 0.83 + 1.7);
  float w3 = sin(dot(p, vec2(0.021, 0.034)) + uTime * 0.37);
  float gentle = 0.5 + 0.25 * w1 + 0.12 * w2 + 0.25 * w3;
  return uWind.xy * gentle + CM_GUST_DIR * cmGustBand(p) * 2.4;
}
float cmReveal(vec3 wp) {
  if (uEntrance >= 1.0) return 1.0;
  float e = clamp(uEntrance, 0.0, 1.0);
  e = e * e * e * (e * (e * 6.0 - 15.0) + 10.0);
  float r = mix(-30.0, 520.0, e);
  return clamp((r - length(wp.xz - vec2(${Ot(Dt[0])}, ${Ot(Dt[2])}))) / 26.0, 0.0, 1.0);
}
vec3 cmSafe(vec3 c) {
  c = clamp(c, vec3(0.0), vec3(8.0));
  if (!(c.r == c.r) || !(c.g == c.g) || !(c.b == c.b)) c = vec3(0.0);
  return c;
}
`,Qt=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function rt(o,e,{uniforms:t={},vertexShader:l,fragmentShader:u,light:r=!0,...w}){const i=r&&e.light?e.light:null;return new o.ShaderMaterial({uniforms:Object.assign({},e.shared.uniforms,i?i.uniforms:{},t),vertexShader:Jo+l,fragmentShader:Jo+(i?i.chunk:"")+u,...w})}function Ia(o,e=[]){const t=new Set,l=new Set,u=new Set;o.traverse(r=>{r.geometry&&!t.has(r.geometry)&&(t.add(r.geometry),r.geometry.dispose());const w=r.material?Array.isArray(r.material)?r.material:[r.material]:[];for(const i of w)if(!l.has(i)){l.add(i);for(const p of Object.values(i.uniforms||{})){const v=p&&p.value;v&&v.isTexture&&!u.has(v)&&!(v.userData&&v.userData.keep)&&(u.add(v),v.dispose())}i.dispose()}});for(const r of e)r&&typeof r.dispose=="function"&&r.dispose()}const me=o=>Math.min(.1,Math.max(0,Number(o)||0)),Ao=ya,cs=.82,ls=[.1,.4,1.6],us=[.1,.272,.628],ps=[.188,.425,.795],ds=[.548,.642,.699],fs=1.45,ms=1,hs=.85,vs=.47,Xe=[-9.8,-6.1],ys=1.2,xs=[.3,.31,.34],ws=[.15,.16,.21],gs=.28,ta=.0022,bs=.0042,Ms=350,Ss=.1,Yt=[.2,.6],No=12,ea=[9e3,3e4],ka=26e3,Ls=1350,As=1500,Qe=[.0033,.0016],ko=.0062,Ns=.6,Je=[9e-4,700,220,.985],Zt=2048,Te=85,_s=30,ao=4096,no=1024,oa=32,Fs="#b8c1c5",aa=(o,e)=>`vec3(${o(e[0])}, ${o(e[1])}, ${o(e[2])})`;function Ps(o){return`
uniform vec3 uLtSunDir;
uniform vec3 uLtSunCol;
uniform vec3 uLtSkyAmb;
uniform vec3 uLtGndAmb;
uniform vec3 uLtZen;
uniform vec3 uLtMid;
uniform vec3 uLtHor;
uniform vec4 uLtHazeP;
uniform vec2 uLtShadeOff;
uniform float uLtCloudDepth;
uniform sampler2D uLtShadowMap;
uniform mat4 uLtShadowMat;
uniform vec4 uLtShadowP;
const float LT_PI = 3.14159265;
const float LT_SUN_E = ${o(fs)};
vec3 ltSafeN(vec3 n) {
  float l = length(n);
  return l > 0.00001 ? n / l : vec3(0.0, 1.0, 0.0);
}
vec3 ltSunDir() { return ltSafeN(uLtSunDir); }
vec3 ltHorizonCol(vec3 d) {
  vec3 sd = ltSunDir();
  float la = length(d.xz);
  float ls = length(sd.xz);
  float c = (la > 0.0001 && ls > 0.0001) ? dot(d.xz / la, sd.xz / ls) : 0.0;
  float k = pow(max(c, 0.0), 3.0);
  return uLtHor * (0.94 + 0.10 * k) + uLtSunCol * (0.05 * k);
}
vec3 ltSkyClear(vec3 dir) {
  vec3 d = ltSafeN(dir);
  vec3 sd = ltSunDir();
  vec3 hor = ltHorizonCol(d);
  if (d.y <= 0.0) return hor * (1.0 - 0.12 * smoothstep(0.0, 0.3, -d.y));
  float h = clamp(d.y, 0.0, 1.0);
  vec3 c = mix(hor, uLtMid, smoothstep(0.0, 0.22, h));
  c = mix(c, uLtZen, smoothstep(0.12, 0.75, h));
  float mu = dot(d, sd);
  c *= 0.90 + 0.18 * mu * mu;
  float g = 0.78;
  float hg = (1.0 - g * g) / pow(max(1.0 + g * g - 2.0 * g * mu, 0.0001), 1.5);
  c += uLtSunCol * (0.010 * hg * (0.4 + 0.6 * h));
  return c;
}
vec3 ltSunDisc(vec3 dir) {
  float mu = dot(ltSafeN(dir), ltSunDir());
  return uLtSunCol * (24.0 * smoothstep(0.99997, 0.999992, mu));
}
float ltCoverDir(vec3 d) {
  float lx = length(d.xz);
  float r = lx > 0.0001 ? clamp(d.x / lx, -1.0, 1.0) : 0.0;
  float h = clamp(d.y, 0.0, 1.0);
  return ${o(vs)} + 0.12 * smoothstep(-0.3, 0.75, r) - 0.10 * smoothstep(0.25, 0.9, h);
}
vec3 ltSky(vec3 dir) {
  vec3 d = ltSafeN(dir);
  vec3 c = ltSkyClear(d);
  float cov = clamp(ltCoverDir(d) * 1.35, 0.0, 0.9) * smoothstep(-0.02, 0.10, d.y);
  float sl = clamp(0.5 + 0.5 * dot(d, ltSunDir()), 0.0, 1.0);
  vec3 cl = mix(vec3(0.50, 0.52, 0.56), vec3(0.95, 0.90, 0.80), sl);
  c = mix(c, cl, cov);
  if (d.y < 0.0) c = mix(c, uLtGndAmb * 0.9, smoothstep(0.0, 0.25, -d.y));
  return c;
}
float ltCloudShade(vec3 wp) {
  vec3 sd = ltSunDir();
  vec2 p = wp.xz + sd.xz * ((650.0 - wp.y) / max(sd.y, 0.15));
  vec2 q = p * ${o(ko)} - uLtShadeOff;
  vec2 w = vec2(cmNoise(q * 0.37 + vec2(5.2, 1.3)), cmNoise(q * 0.37 + vec2(2.1, 7.7))) - 0.5;
  float n = 0.55 * cmNoise(q + w * 0.9) + 0.30 * cmNoise(q * 2.03 + vec2(3.1, 8.4)) + 0.15 * cmNoise(q * 4.1 + vec2(9.7, 2.2));
  float c = smoothstep(0.56, 0.70, n);
  float pocket = smoothstep(16.0, 55.0, length(wp.xz - vec2(1.0, 4.0)));
  return 1.0 - uLtCloudDepth * c * mix(0.2, 1.0, pocket);
}
float ltSunVis(vec3 wp, vec3 N) {
  if (uLtShadowP.x < 0.5) return 1.0;
  vec3 sd = ltSunDir();
  float ndl = dot(N, sd);
  float tx = uLtShadowP.y;
  vec3 p = wp + N * (tx * (0.8 + 1.6 * (1.0 - abs(ndl)))) + sd * (tx * 0.6);
  vec4 s = uLtShadowMat * vec4(p, 1.0);
  vec3 c = s.xyz / max(abs(s.w), 0.0001) * 0.5 + 0.5;
  if (c.x <= 0.0 || c.x >= 1.0 || c.y <= 0.0 || c.y >= 1.0 || c.z <= 0.0 || c.z >= 1.0) return 1.0;
  float edge = smoothstep(0.0, 0.05, min(min(c.x, 1.0 - c.x), min(c.y, 1.0 - c.y)));
  float a = 6.2831853 * cmHash12(gl_FragCoord.xy + vec2(17.0, 3.0));
  float ca = cos(a);
  float sa = sin(a);
  mat2 rot = mat2(ca, sa, -sa, ca);
  float rad = uLtShadowP.z * 1.6;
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
float ltShadow(vec3 wp, vec3 N) {
  vec3 n = ltSafeN(N);
  return clamp(ltSunVis(wp, n) * ltCloudShade(wp), 0.0, 1.0);
}
vec3 ltSurface(vec3 albedo, vec3 N, vec3 wp, float ao, float rough, float spec, float trans) {
  vec3 n = ltSafeN(N);
  vec3 sd = ltSunDir();
  vec3 V = ltSafeN(cameraPosition - wp);
  vec3 a = clamp(albedo, vec3(0.0), vec3(1.0));
  float occ = clamp(ao, 0.0, 1.0);
  float r = clamp(rough, 0.04, 1.0);
  float sp = clamp(spec, 0.0, 4.0);
  float tr = clamp(trans, 0.0, 1.0);
  float ndl = dot(n, sd);
  float sh = ltShadow(wp, n);
  vec3 E = uLtSunCol * (LT_SUN_E * sh);
  float wrap = 0.35 * tr;
  float dif = clamp((ndl + wrap) / (1.0 + wrap), 0.0, 1.0);
  float up = n.y * 0.5 + 0.5;
  vec3 amb = mix(uLtGndAmb, uLtSkyAmb, up);
  vec2 sxz = normalize(sd.xz + vec2(0.00001, 0.0));
  float nl2 = length(n.xz);
  float side = nl2 > 0.0001 ? dot(n.xz / nl2, sxz) * nl2 : 0.0;
  amb *= (0.92 + 0.10 * side) * occ;
  vec3 H = ltSafeN(sd + V);
  float nh = max(dot(n, H), 0.0);
  float nv = max(dot(n, V), 0.0001);
  float vh = max(dot(V, H), 0.0);
  float nl = max(ndl, 0.0);
  float a2 = r * r * r * r;
  float dd = nh * nh * (a2 - 1.0) + 1.0;
  float D = a2 / (LT_PI * dd * dd + 0.000001);
  float k = (r + 1.0) * (r + 1.0) * 0.125;
  float G = (nl / (nl * (1.0 - k) + k)) * (nv / (nv * (1.0 - k) + k));
  float F = 0.04 + 0.96 * pow(clamp(1.0 - vh, 0.0, 1.0), 5.0);
  float specTerm = min(D * G * F / (4.0 * nv), 6.0) * sp;
  vec3 env = vec3(0.0);
  if (sp > 0.001) {
    vec3 R = reflect(-V, n);
    float Fe = 0.04 + 0.96 * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
    env = ltSky(R) * (Fe * sp * (1.0 - r) * 0.6 * occ);
  }
  vec3 trs = vec3(0.0);
  if (tr > 0.001) {
    float mx = max(max(a.r, a.g), max(a.b, 0.001));
    vec3 tcol = a * mix(vec3(1.0), a / mx, 0.5);
    float back = max(-ndl, 0.0);
    float through = pow(clamp(dot(-V, sd), 0.0, 1.0), 4.0);
    trs = tcol * (tr * (0.55 * back + 0.75 * through));
  }
  return a * (E * dif + amb) + E * (specTerm + trs) + env;
}
vec3 ltAerial(vec3 col, vec3 wp) {
  vec3 dv = wp - cameraPosition;
  float d = length(dv);
  if (!(d > 0.001)) return col;
  vec3 dir = dv / d;
  float hAvg = max(0.5 * (wp.y + cameraPosition.y), 0.0);
  float dens = exp(-hAvg / uLtHazeP.z);
  float od = d * uLtHazeP.x * dens + pow(d / uLtHazeP.y, 2.2) * mix(0.6, 1.0, dens);
  float f = clamp(1.0 - exp(-od), 0.0, uLtHazeP.w);
  return mix(col, ltHorizonCol(dir), f);
}
vec3 ltFinish(vec3 col) {
  vec3 c = cmSafe(col);
  float y = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(y), c, 1.04);
  c *= mix(vec3(0.985, 1.0, 1.03), vec3(1.015, 1.0, 0.975), smoothstep(0.02, 0.5, y));
  return clamp(c, vec3(0.0), vec3(8.0));
}
`}function Ra(o){return`
uniform vec2 uLtCloudOff;
const float LT_CB = ${o(Ls)};
const float LT_CT = ${o(As)};
const float LT_RE = 6360000.0;
const float LT_TB = ${o(Ss)};
float ltFbm4(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * cmNoise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + vec2(5.3, 1.7);
    a *= 0.5;
  }
  return s / 0.9375;
}
float ltFbm2(vec2 p) {
  return cmNoise(p) * 0.6667 + cmNoise(mat2(1.6, 1.2, -1.2, 1.6) * p + vec2(5.3, 1.7)) * 0.3333;
}
float ltCol(vec2 q, float cov, float det) {
  vec2 w = vec2(cmNoise(q * 0.21 + vec2(3.7, 1.3)), cmNoise(q * 0.21 + vec2(9.1, 6.4))) - 0.5;
  vec2 p = q * 0.42 + w * 1.6;
  float n = ltFbm4(p);
  float c = clamp((n - (1.0 - cov)) / 0.30, 0.0, 1.0);
  if (det > 0.001 && c > 0.0 && c < 1.0) {
    float e = ltFbm2(p * 4.3 + vec2(uTime * 0.0035, -uTime * 0.002));
    c = clamp(c - (1.0 - c) * (e - 0.25) * 1.2 * det, 0.0, 1.0);
  }
  return c;
}
float ltTop(float c) {
  return c > 0.0 ? LT_TB + (1.0 - LT_TB) * pow(c, 0.65) : -0.2;
}
float ltShell(float dy, float h) {
  float b = LT_RE * dy;
  float c = 2.0 * LT_RE * max(h, 1.0) + h * h;
  return c / (sqrt(b * b + c) + b);
}
`}function Cs(o){const e=Math.hypot(Ao[0],Ao[2]);return`
uniform vec3 uLtPanoOrigin;
const vec2 LT_PANO = vec2(${o(ao)}, ${o(no)});
const vec3 LT_AMB_HI = ${aa(o,xs)};
const vec3 LT_AMB_LO = ${aa(o,ws)};
const float LT_COSE = ${o(Math.max(.2,e))};
const float LT_TANE = ${o(Ao[1]/Math.max(.2,e))};
void ltAt(vec3 d, float t, out float hr, out vec2 q) {
  vec3 p = uLtPanoOrigin + d * t;
  vec2 rel = d.xz * t;
  hr = (p.y + dot(rel, rel) / (2.0 * LT_RE) - LT_CB) / LT_CT;
  q = p.xz * 0.001 - uLtCloudOff;
}
vec2 ltInside(float ga, float gb, float sb) {
  float dg = gb - ga;
  float sx = abs(dg) > 0.000001 ? -ga / dg : 2.0;
  float lo = ga > 0.0 ? 0.0 : (gb > 0.0 ? clamp(sx, 0.0, 1.0) : 1.0);
  float hi = ga > 0.0 ? (gb > 0.0 ? 1.0 : clamp(sx, 0.0, 1.0)) : (gb > 0.0 ? 1.0 : 0.0);
  lo = max(lo, sb);
  return vec2(max(hi - lo, 0.0), 0.5 * (lo + max(hi, lo)));
}
void main() {
  vec2 uv = gl_FragCoord.xy / LT_PANO;
  float az = (uv.x - 0.5) * 6.2831853;
  float el = uv.y * uv.y * 1.5707963;
  vec3 d = vec3(sin(az) * cos(el), sin(el), -cos(az) * cos(el));
  float dy = max(d.y, 0.0);
  float t0 = ltShell(dy, LT_CB - uLtPanoOrigin.y);
  float t1 = ltShell(dy, LT_CB + LT_CT - uLtPanoOrigin.y);
  t1 = min(t1, t0 + 24000.0);
  float cov = ltCoverDir(d);
  vec3 sd = ltSunDir();
  vec2 sxz = normalize(sd.xz + vec2(0.00001, 0.0));
  float det = 1.0 - smoothstep(${o(ea[0])}, ${o(ea[1])}, t0);
  float jit = cmHash12(gl_FragCoord.xy * 1.37 + vec2(3.1, 7.9));
  float mu = dot(d, sd);
  float ph = 0.78 + 0.55 * pow(max(mu, 0.0), 5.0) + 0.12 * pow(max(-mu, 0.0), 3.0);
  float dt = (t1 - t0) / ${o(No)};
  float T = 1.0;
  vec3 acc = vec3(0.0);
  float tw = 0.0;
  float ws = 0.0;
  float ha;
  vec2 qa;
  ltAt(d, t0, ha, qa);
  float topa = ltTop(ltCol(qa, cov, det));
  float tp = t0;
  for (int i = 0; i < ${No+1}; i++) {
    float tb = i < ${No} ? min(t0 + dt * (float(i) + jit), t1) : t1;
    float seg = max(tb - tp, 0.001);
    float hb;
    vec2 qb;
    ltAt(d, tb, hb, qb);
    float topb = ltTop(ltCol(qb, cov, det));
    float sb = hb - ha > 0.000001 ? clamp(-ha / (hb - ha), 0.0, 1.0) : 0.0;
    vec2 fm = ltInside(topa - ha, topb - hb, sb);
    if (fm.x > 0.0001) {
      float tm = tp + seg * fm.y;
      float hs = clamp(mix(ha, hb, fm.y), 0.0, 1.0);
      float top = mix(topa, topb, fm.y);
      float hm;
      vec2 qm;
      ltAt(d, tm, hm, qm);
      float c1 = ltCol(qm + sxz * ${o(Yt[0])}, cov, 0.0);
      float c2 = ltCol(qm + sxz * ${o(Yt[1])}, cov, 0.0);
      float in1 = smoothstep(-0.05, 0.08, ltTop(c1) - (hs + ${o(Yt[0]*1e3)} * LT_TANE / LT_CT));
      float in2 = smoothstep(-0.05, 0.08, ltTop(c2) - (hs + ${o(Yt[1]*1e3)} * LT_TANE / LT_CT));
      float inT = smoothstep(0.0, 0.25, top - hs);
      float od = (${o(Yt[0]*1e3)} * in1 + ${o((Yt[1]-Yt[0])*1e3)} * in2 * sqrt(in1)) / LT_COSE + inT * ${o(Ms)};
      float es = exp(-${o(ta)} * od) + ${o(gs)} * exp(-${o(ta*.2)} * od);
      float fr = clamp(hs / max(top, 0.05), 0.0, 1.0);
      vec3 amb = mix(LT_AMB_LO, LT_AMB_HI, fr);
      vec3 S = uLtSunCol * (${o(ys)} * ph * es) + amb;
      float tr = exp(-fm.x * ${o(bs)} * seg);
      float wgt = T * (1.0 - tr);
      acc += wgt * S;
      tw += wgt * tm;
      ws += wgt;
      T *= tr;
    }
    ha = hb;
    topa = topb;
    tp = tb;
    if (T < 0.015) break;
  }
  float al = clamp(1.0 - T, 0.0, 1.0);
  float tmean = ws > 0.0001 ? tw / ws : t0;
  float fade = exp(-tmean / ${o(ka)});
  vec3 col = acc * fade + ltHorizonCol(d) * (al * (1.0 - fade));
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(16.0)), al);
`+Qt+`}
`}const zs=`
varying vec3 vLtDir;
void main() {
  vLtDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p;
  gl_Position.z = p.w * 0.99999;
}
`;function Os(o){return`
uniform sampler2D uLtPano;
uniform float uLtPanoOn;
varying vec3 vLtDir;
vec2 ltPanoUV(vec3 d) {
  float lx = length(d.xz);
  float az = lx > 0.00001 ? atan(d.x, -d.z) : 0.0;
  float el = asin(clamp(d.y, 0.0, 1.0));
  return vec2(az / 6.2831853 + 0.5, sqrt(clamp(el / 1.5707963, 0.0, 1.0)));
}
void main() {
  vec3 d = ltSafeN(vLtDir);
  vec3 col = ltSkyClear(d);
  float T = 1.0;
  vec3 cl = vec3(0.0);
  float k = smoothstep(-0.01, 0.004, d.y);
  if (uLtPanoOn > 0.5) {
    vec2 uv = ltPanoUV(d);
    vec2 px = vec2(${o(.75/ao)}, ${o(.75/no)});
    vec4 s = textureLod(uLtPano, uv + vec2(px.x, px.y * 0.35), 0.0);
    s += textureLod(uLtPano, uv + vec2(-px.x * 0.35, px.y), 0.0);
    s += textureLod(uLtPano, uv - vec2(px.x, px.y * 0.35), 0.0);
    s += textureLod(uLtPano, uv - vec2(-px.x * 0.35, px.y), 0.0);
    s *= 0.25;
    cl = max(s.rgb, vec3(0.0)) * k;
    T = 1.0 - clamp(s.a, 0.0, 1.0) * k;
  } else if (d.y > 0.0) {
    float t0 = ltShell(d.y, LT_CB - cameraPosition.y);
    vec2 q = (cameraPosition.xz + d.xz * t0) * 0.001 - uLtCloudOff;
    float c = ltCol(q, ltCoverDir(d), 0.0);
    float al = smoothstep(0.0, 0.45, c) * k;
    vec3 cc = mix(vec3(0.36, 0.38, 0.44), vec3(1.20, 1.10, 0.95), 0.35 + 0.45 * (1.0 - c));
    float fade = exp(-t0 / ${o(ka)});
    cl = mix(ltHorizonCol(d), cc, fade) * al;
    T = 1.0 - al;
  }
  col = col * T + cl + ltSunDisc(d) * T;
  col *= 1.0 + (cmHash12(gl_FragCoord.xy) - 0.5) * 0.01;
  gl_FragColor = vec4(ltFinish(col), 1.0);
`+Qt+`}
`}function Ha(o,e,t){const l=o.getRenderTarget(),u=typeof o.getActiveCubeFace=="function"?o.getActiveCubeFace():0,r=typeof o.getActiveMipmapLevel=="function"?o.getActiveMipmapLevel():0,w=o.autoClear,i=o.xr,p=i?i.enabled:!1;try{i&&(i.enabled=!1),o.autoClear=!1,o.setRenderTarget(e),t()}finally{o.autoClear=w,i&&(i.enabled=p),o.setRenderTarget(l,u,r)}}function Ba(o,e){try{const t=o.properties&&o.properties.get(e),l=t&&t.currentProgram;return!!(l&&l.diagnostics&&l.diagnostics.runnable===!1)}catch{return!1}}function Ws(o,e,t,l){const u=new o.DepthTexture(Zt,Zt);u.type=o.UnsignedIntType,u.format=o.DepthFormat,u.minFilter=o.NearestFilter,u.magFilter=o.NearestFilter,u.generateMipmaps=!1,u.userData.keep=!0;const r=new o.WebGLRenderTarget(Zt,Zt,{depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1,minFilter:o.NearestFilter,magFilter:o.NearestFilter});r.depthTexture=u,r.texture.userData.keep=!0;const w=new o.DataTexture(new Uint8Array([255,255,255,255]),1,1);w.needsUpdate=!0,w.userData.keep=!0,l.uLtShadowMap.value=u;const i=100,p=620,v=350,g=new o.OrthographicCamera(-Te,Te,Te,-Te,i,p);g.up.set(0,1,0),g.position.copy(t).multiplyScalar(v),g.lookAt(0,0,0),g.updateMatrixWorld(!0);const m=new o.Vector3().setFromMatrixColumn(g.matrixWorld,0),S=new o.Vector3().setFromMatrixColumn(g.matrixWorld,1),N=2*Te/Zt;l.uLtShadowP.value.set(0,N,1/Zt,.05/(p-i));const y=new o.Scene;y.name="poppy-light-shadow-casters",y.matrixWorldAutoUpdate=!1;const f=new o.MeshBasicMaterial({colorWrite:!1,side:o.DoubleSide}),b=new Map,x=new o.Vector3,D=new o.Vector3,z=new o.Vector3,A=new o.Vector3,B=new o.Vector3(1e9,0,1e9);let e0=-1e9,w0=0,$=!1,m0=!1;function G(O){const Q=O.isInstancedMesh?new o.InstancedMesh(O.geometry,f,0):new o.Mesh(O.geometry,f);return Q.matrixAutoUpdate=!1,Q.matrixWorldAutoUpdate=!1,Q.frustumCulled=!1,Q.name="lt-shadow-proxy",Q}function n0(){const O=new Set;e.root.traverse(Q=>{!Q.userData||!Q.userData.ltCaster||Q.traverse(J=>{J.isMesh&&!J.isSkinnedMesh&&!J.isBatchedMesh&&J.geometry&&J.name!=="lt-shadow-proxy"&&O.add(J)})});for(const[Q,J]of b)O.has(Q)||(y.remove(J),b.delete(Q));for(const Q of O)if(!b.has(Q)){const J=G(Q);b.set(Q,J),y.add(J)}}function i0(){let O=0;for(const[Q,J]of b){let T=!0,K=Q;for(;K&&K!==e.root;K=K.parent)if(!K.visible){T=!1;break}if(K||(T=!1),J.visible=T,!T)continue;if(J.geometry=Q.geometry,J.matrixWorld=Q.matrixWorld,Q.isInstancedMesh&&(J.instanceMatrix=Q.instanceMatrix,J.instanceColor=Q.instanceColor||null,J.count=Q.count|0,!(J.count>0))){J.visible=!1;continue}const F0=Q.material;J.material=Q.userData&&Q.userData.ltDepthMaterial||(F0&&!Array.isArray(F0)&&F0.isShaderMaterial?F0:f),J.renderOrder=Q.renderOrder||0,O++}return O}function M0(O,Q,J){if($)return;const T=e.shared.state&&e.shared.state.camera||Q;if(T&&T.matrixWorld?(A.setFromMatrixPosition(T.matrixWorld),z.set(-T.matrixWorld.elements[8],0,-T.matrixWorld.elements[10])):(A.fromArray(e.layout.VIEW_POS),z.set(0,0,-1)),z.lengthSq()>1e-6||z.set(0,0,-1),z.normalize(),x.set(A.x+z.x*42,0,A.z+z.z*42),!Number.isFinite(x.x)||!Number.isFinite(x.z))return;x.y=e.layout.heightAt(x.x,x.z);const K=x.dot(m),F0=x.dot(S);D.copy(x).addScaledVector(m,Math.round(K/N)*N-K).addScaledVector(S,Math.round(F0/N)*N-F0);const Y0=D.distanceToSquared(B)>N*N*.25,ft=J!==e0&&(J-e0>=1/_s||J<e0);if(m0&&!Y0&&!ft)return;if(w0++%90===0&&n0(),i0()===0){l.uLtShadowP.value.x=0,m0=!1,e0=J;return}e0=J,B.copy(D),g.position.copy(D).addScaledVector(t,v),g.lookAt(D),g.updateMatrixWorld(!0),g.matrixWorldInverse.copy(g.matrixWorld).invert(),l.uLtShadowMat.value.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse);const $0=l.uLtShadowMap,E0=l.uLtShadowP.value;let V0=!1;$0.value=w,E0.x=0;try{Ha(O,r,()=>{const q0=O.state;q0&&q0.buffers&&(q0.buffers.depth.setMask(!0),q0.buffers.color.setMask(!0)),O.clear(!0,!0,!1),O.render(y,g)}),V0=!0}catch(q0){$=!0,console.warn("[poppy light] sun shadow disabled:",q0&&q0.message?q0.message:q0)}finally{$0.value=u}E0.x=V0?1:0,m0=V0}return{render:M0,disable(){$=!0,l.uLtShadowP.value.x=0},casterCount:()=>b.size,dispose(){$=!0;for(const O of b.values())y.remove(O);b.clear(),f.dispose(),r.dispose(),u.dispose(),w.dispose()}}}function Ds(o,e,t,l,u){const r=new o.WebGLRenderTarget(ao,no,{type:o.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:o.LinearFilter,magFilter:o.LinearFilter});r.texture.wrapS=o.RepeatWrapping,r.texture.wrapT=o.ClampToEdgeWrapping,r.texture.userData.keep=!0;const w=new o.Vector3(...e.layout.VIEW_POS),i=rt(o,e,{light:!1,uniforms:Object.assign({},t,{uLtPanoOrigin:{value:w}}),vertexShader:`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`,fragmentShader:l+Ra(u)+Cs(u),depthTest:!1,depthWrite:!1,toneMapped:!1,blending:o.NoBlending}),p=new o.Mesh(new o.PlaneGeometry(2,2),i);p.frustumCulled=!1;const v=new o.Scene;v.name="poppy-light-cloud-pano",v.add(p);const g=new o.OrthographicCamera(-1,1,1,-1,0,1),m=new o.Vector3,S=ao/oa;let N=!1,y=0,f=NaN,b=!1,x=!1;function D(z,A,B){if(b)return;const e0=!N;if(!e0&&B===f)return;f=B;const w0=e.shared.state&&e.shared.state.camera||A;w0&&w0.matrixWorld&&(m.setFromMatrixPosition(w0.matrixWorld),Number.isFinite(m.x)&&Number.isFinite(m.y)&&Number.isFinite(m.z)&&w.copy(m)),e0?r.scissorTest=!1:(r.scissor.set(y*S,0,S,no),r.scissorTest=!0);try{Ha(z,r,()=>z.render(v,g))}catch($){b=!0,t.uLtPanoOn.value=0,console.warn("[poppy light] cloud panorama disabled:",$&&$.message?$.message:$);return}finally{r.scissorTest=!1}if(!x&&(x=!0,Ba(z,i))){b=!0,t.uLtPanoOn.value=0,console.warn("[poppy light] cloud panorama shader failed, using the simple cloud layer");return}e0?N=!0:y=(y+1)%oa,t.uLtPanoOn.value=1}return{texture:r.texture,render:D,disable(){b=!0,t.uLtPanoOn.value=0},dispose(){b=!0,p.geometry.dispose(),i.dispose(),r.dispose()}}}async function Ts(o){const{THREE:e,layout:t,shared:l}=o,u=t.fx,r=new e.Vector3(...t.SUN_DIR).normalize(),w=O=>new e.Vector3(O[0],O[1],O[2]),i={uLtSunDir:{value:r},uLtSunCol:{value:w(t.SUN_COL)},uLtSkyAmb:{value:w(t.SKY_AMB.map(O=>O*ms))},uLtGndAmb:{value:w(t.GND_AMB.map(O=>O*hs))},uLtZen:{value:w(us)},uLtMid:{value:w(ps)},uLtHor:{value:w(ds)},uLtHazeP:{value:new e.Vector4(Je[0],Je[1],Je[2],Je[3])},uLtShadeOff:{value:new e.Vector2(0,0)},uLtCloudDepth:{value:Ns},uLtShadowMap:{value:null},uLtShadowMat:{value:new e.Matrix4},uLtShadowP:{value:new e.Vector4(0,.083,1/Zt,1e-4)}},p={uLtCloudOff:{value:new e.Vector2(Xe[0],Xe[1])},uLtPano:{value:null},uLtPanoOn:{value:0}},v=Object.assign({},i,p),g=Ps(u),m=Ra(u),S=new e.Group;S.name="poppy-light";const N=Ws(e,o,r,i);await o.yieldFrame();const y=Ds(e,o,v,g,u);p.uLtPano.value=y.texture;const f=rt(e,o,{light:!1,uniforms:v,vertexShader:zs,fragmentShader:g+m+Os(u),side:e.BackSide,depthWrite:!1,depthTest:!1}),b=new e.Mesh(new e.SphereGeometry(t.HORIZON_R,64,32),f);b.name="poppy-sky",b.frustumCulled=!1,b.renderOrder=-10,S.add(b);let x=!1,D=!1,z=!1;b.onBeforeRender=(O,Q,J)=>{if(x||D||!O||typeof O.setRenderTarget!="function")return;x=!0;const T=l.state&&Number.isFinite(l.state.clock)?l.state.clock:0;try{N.render(O,J,T)}catch(K){N.disable(),console.warn("[poppy light] shadow pass failed:",K&&K.message?K.message:K)}try{y.render(O,J,T)}catch(K){y.disable(),console.warn("[poppy light] cloud pass failed:",K&&K.message?K.message:K)}x=!1},b.onAfterRender=O=>{z||!O||(z=!0,Ba(O,f)&&console.warn("[poppy light] sky shader failed to compile (background colour shows instead)"))};const A=new e.Vector3(...t.VIEW_POS),B=p.uLtCloudOff.value,e0=i.uLtShadeOff.value,w0=[Qe[0]*1e3*ko,Qe[1]*1e3*ko];let $=l.events.gust,m0=1,G=!1;const n0=O=>Array.isArray(O)&&O.length>=3&&Number.isFinite(O[0])&&Number.isFinite(O[1])&&Number.isFinite(O[2]),i0=[{id:"poppy-parasol",label:"放飞那把蓝伞",position:[2.71,1.76,7.27],focus:()=>{const O=l.anchors.parasol;return n0(O)?[O[0],O[1],O[2]]:t.PARASOL_HAND0.slice()},run(){const O=l.state&&Number.isFinite(l.state.clock)?l.state.clock:0,Q=O-l.events.parasol;if(Q>=0&&Q<t.PARASOL_DUR)return"那把蓝伞还在风里打着转，等它落回卡米耶手里，再借一阵风吧。";l.events.parasol=O;const J=l.uniforms.uGust.value,T=O-J.x;return T>=0&&T<J.z||J.set(O,.55,t.GUST_LEN,0),"风把卡米耶的蓝伞从手里摘走了。它翻着跟头飞过罂粟坡，像一小片天空，绕了一圈，又落回她的手心。"}}];function M0(O,Q,J){const T=Number.isFinite(O)?O:0,K=Number.isFinite(Q)?Math.min(.25,Math.max(0,Q)):0;l.events.gust!==$&&($=l.events.gust,Number.isFinite($)&&$>-1e8&&l.uniforms.uGust.value.set($,1,t.GUST_LEN,0));const F0=T-l.events.gust;let Y0=1+(F0>=0&&F0<18?2.2*t.sstep(0,2,F0)*(1-t.sstep(10,18,F0)):0);const ft=T-l.events.parasol,$0=ft>=0&&ft<t.PARASOL_DUR?Math.sin(Math.PI*ft/t.PARASOL_DUR):0;Y0+=.8*$0;const E0=t.breathe(T)*(1+1.3*$0);if(l.uniforms.uWind.value.set(t.WIND[0]*E0,t.WIND[1]*E0,E0,0),K>0){const V0=.6+.4*Y0;B.x+=K*Qe[0]*V0,B.y+=K*Qe[1]*V0,e0.x+=K*w0[0]*Y0,e0.y+=K*w0[1]*Y0,Number.isFinite(B.x+B.y)||B.set(Xe[0],Xe[1]),Number.isFinite(e0.x+e0.y)||e0.set(0,0)}J&&J.matrixWorld&&A.setFromMatrixPosition(J.matrixWorld),Number.isFinite(A.x)&&Number.isFinite(A.y)&&Number.isFinite(A.z)&&b.position.copy(A)}return{group:S,uniforms:i,chunk:g,sunDir:r,view:{exposure:cs,environment:.2,bloom:ls.slice(),background:Fs},actions:i0,details:[],interactables:[],update:M0,setEntrance(O){m0=Number.isFinite(O)?Math.min(1,Math.max(0,O)):1},setExploring(O){G=!!O},dispose(){D=!0,b.onBeforeRender=()=>{},b.onAfterRender=()=>{},N.dispose(),y.dispose(),Ia(S)},stats:()=>({casters:N.casterCount(),entrance:m0,exploring:G})}}const pt=Math.PI*2,v0={popHi:[11,4],popLo:[58,12],dab:[50,14,420,520],grassHi:[14,5],grassLo:[58,22],flower:[36,16]},pe={hi:10,lo:40,far:96};function de(o,e){const t=new Map,l=o.reduce((u,[,r])=>u+r,0);return{count:0,stride:l,size:e,push(u){const r=Math.floor(u[0]/e),w=Math.floor(u[2]/e),i=(r+2048)*4096+(w+2048);let p=t.get(i);p||(p={data:[],n:0,min:[1e9,1e9,1e9],max:[-1e9,-1e9,-1e9]},t.set(i,p));for(let v=0;v<l;v++){const g=u[v];p.data.push(Number.isFinite(g)?g:0)}for(let v=0;v<3;v++)u[v]<p.min[v]&&(p.min[v]=u[v]),u[v]>p.max[v]&&(p.max[v]=u[v]);p.n++,this.count++},async build(u,r,w,i,p,v,g=async()=>{}){const m=[];for(const S of t.values()){await g();const N=new u.InstancedBufferGeometry;N.index=r.index;for(const D of Object.keys(r.attributes))N.setAttribute(D,r.attributes[D]);let y=0;for(const[D,z]of o){const A=new Float32Array(S.n*z);for(let B=0;B<S.n;B++)for(let e0=0;e0<z;e0++)A[B*z+e0]=S.data[B*l+y+e0];N.setAttribute(D,new u.InstancedBufferAttribute(A,z)),y+=z}N.instanceCount=S.n;const f=new u.Vector3(S.min[0]-p,S.min[1]-p,S.min[2]-p),b=new u.Vector3(S.max[0]+p,S.max[1]+p*2,S.max[2]+p);N.boundingBox=new u.Box3(f,b),N.boundingSphere=N.boundingBox.getBoundingSphere(new u.Sphere);const x=new u.Mesh(N,w);x.name=i,x.frustumCulled=!0,x.matrixAutoUpdate=!1,v.add(x),m.push({mesh:x,n:S.n,x0:f.x,z0:f.z,x1:b.x,z1:b.z,tris:(r.index?r.index.count:0)/3}),S.data=null}return t.clear(),m}}}const Gs=(o,e,t)=>{const l=Math.max(o.x0-e,0,e-o.x1),u=Math.max(o.z0-t,0,t-o.z1);return Math.sqrt(l*l+u*u)},Is=(o,e,t)=>{const l=Math.max(Math.abs(e-o.x0),Math.abs(e-o.x1)),u=Math.max(Math.abs(t-o.z0),Math.abs(t-o.z1));return Math.sqrt(l*l+u*u)};function ye(o,e,t){const l=new o.BufferGeometry;for(const[u,[r,w]]of Object.entries(e))l.setAttribute(u,new o.Float32BufferAttribute(r,w));return l.setIndex(t),l}function na(o,e){const t=[],l=[],u=[],r=(p,v)=>(t.push(p[0],p[1],p[2]),l.push(v[0],v[1],v[2],v[3]),t.length/3-1);if(e){const g=t.length/3;for(let m=0;m<=6;m++)for(let S=0;S<3;S++){const N=S/3*pt;r([Math.cos(N),m/6,Math.sin(N)],[0,0,0,0])}for(let m=0;m<6;m++)for(let S=0;S<3;S++){const N=g+m*3+S,y=g+m*3+(S+1)%3,f=N+3,b=y+3;u.push(N,f,y,y,f,b)}}else{const p=t.length/3;for(let v=0;v<=2;v++)for(const g of[-1,1])r([g,v/2,0],[4,0,0,0]);for(let v=0;v<2;v++){const g=p+v*2;u.push(g,g+1,g+2,g+1,g+3,g+2)}}const w=e?4:2,i=e?4:1;for(let p=0;p<4;p++){const v=t.length/3;for(let g=0;g<=i;g++)for(let m=0;m<=w;m++)r([m/w*2-1,g/i,p],[1,0,0,0]);for(let g=0;g<i;g++)for(let m=0;m<w;m++){const S=v+g*(w+1)+m,N=S+1,y=S+w+1,f=y+1;u.push(S,y,N,N,y,f)}}if(e){const v=t.length/3;for(let N=0;N<=2;N++)for(let y=0;y<6;y++){const f=(y+.5*N)/6*pt;r([Math.cos(f),N/2,Math.sin(f)],[2,1,0,0])}for(let N=0;N<2;N++)for(let y=0;y<6;y++){const f=v+N*6+y,b=v+N*6+(y+1)%6,x=v+(N+1)*6+y,D=v+(N+1)*6+(y+1)%6;u.push(f,x,b,b,x,D)}const g=r([0,1,0],[2,0,0,0]);for(let N=0;N<6;N++)u.push(g,v+12+(N+1)%6,v+12+N);const m=12,S=t.length/3;for(let N=0;N<m;N++){const y=N/m*pt;r([Math.cos(y),0,Math.sin(y)],[3,0,0,0]),r([Math.cos(y),1,Math.sin(y)],[3,N%2,0,0])}for(let N=0;N<m;N++){const y=S+N*2,f=S+(N+1)%m*2;u.push(y,y+1,f,f,y+1,f+1)}}else{const p=t.length/3;for(const[v,g]of[[-1,-1],[1,-1],[1,1],[-1,1]])r([v,0,g],[5,0,0,0]);u.push(p,p+2,p+1,p,p+3,p+2)}return ye(o,{position:[t,3],aP:[l,4]},u)}function sa(o,e,t){const l=[],u=[],r=[],w=[],i=(g,m,S)=>(l.push(g[0],g[1],g[2]),u.push(m[0],m[1],m[2],m[3]),r.push(S[0],S[1]),l.length/3-1),p=e?9:5;for(let g=0;g<p;g++){const m=t()*pt,S=Math.sqrt(t()),N=Math.cos(m)*S,y=Math.sin(m)*S,f=m+(t()-.5)*1.2,b=.55+.45*t(),x=.15+.55*t();if(e){const D=l.length/3;for(let A=0;A<3;A++)for(const B of[-1,1])i([N,A/3,y],[B,f,b,x],[0,g]);const z=i([N,1,y],[0,f,b,x],[0,g]);for(let A=0;A<2;A++){const B=D+A*2;w.push(B,B+1,B+2,B+1,B+3,B+2)}w.push(D+4,D+5,z)}else{const D=l.length/3;i([N,0,y],[-1,f,b,x],[0,g]),i([N,0,y],[1,f,b,x],[0,g]),i([N,1,y],[0,f,b,x],[0,g]),w.push(D,D+1,D+2)}}const v=e?2:1;for(let g=0;g<v;g++){const m=t()*pt,S=.5*Math.sqrt(t()),N=Math.cos(m)*S,y=Math.sin(m)*S,f=.85+.3*t(),b=(t()-.5)*.6,x=t()*pt,D=20+g,z=l.length/3;if(e){for(let B=0;B<=2;B++)for(const e0 of[-1,1])i([N,B/2*.78,y],[e0,x,f,b],[1,D]);for(let B=0;B<2;B++){const e0=z+B*2;w.push(e0,e0+1,e0+2,e0+1,e0+3,e0+2)}const A=l.length/3;for(let B=0;B<=2;B++)for(const e0 of[-1,1])i([N,.72+B/2*.28,y],[e0,x,f,b],[2,D]);for(let B=0;B<2;B++){const e0=A+B*2;w.push(e0,e0+1,e0+2,e0+1,e0+3,e0+2)}}else{i([N,0,y],[-1,x,f,b],[1,D]),i([N,0,y],[1,x,f,b],[1,D]),i([N,.78,y],[0,x,f,b],[1,D]),w.push(z,z+1,z+2);const A=l.length/3;i([N,.72,y],[-1,x,f,b],[2,D]),i([N,.72,y],[1,x,f,b],[2,D]),i([N,1,y],[-1,x,f,b],[2,D]),i([N,1,y],[1,x,f,b],[2,D]),w.push(A,A+1,A+2,A+1,A+3,A+2)}}return ye(o,{position:[l,3],aG:[u,4],aK:[r,2]},w)}function ks(o){const e=[],t=[],l=[],u=(p,v)=>(e.push(p[0],p[1],p[2]),t.push(v[0],v[1],v[2],v[3]),e.length/3-1);for(let p=0;p<=1;p++)for(const v of[-1,1])u([v,p,0],[0,0,0,0]);l.push(0,1,2,1,3,2);const r=16,w=u([0,0,0],[1,-1,0,0]),i=e.length/3;for(let p=0;p<r;p++){const v=p/r*pt;u([Math.cos(v),0,Math.sin(v)],[1,p%2?0:1,p/r,0])}for(let p=0;p<r;p++)l.push(w,i+(p+1)%r,i+p);return ye(o,{position:[e,3],aP:[t,4]},l)}function Rs(o){return ye(o,{position:[[-1,-1,0,1,-1,0,1,1,0,-1,1,0],3]},[0,1,2,0,2,3])}function Hs(o){const e=[],t=[];for(let l=0;l<=2;l++)for(let u=0;u<=2;u++)e.push(u-1,l/2,0);for(let l=0;l<2;l++)for(let u=0;u<2;u++){const r=l*3+u;t.push(r,r+3,r+1,r+1,r+3,r+4)}return ye(o,{position:[e,3]},t)}function Bs(o){const e=[],t=[],l=[],u=(y,f)=>(e.push(y[0],y[1],y[2]),t.push(f[0],f[1],f[2],f[3]),e.length/3-1),r=u([-.004,0,-.012],[0,2,0,0]),w=u([.004,0,-.012],[0,2,1,0]),i=u([.003,0,.016],[0,2,1,1]),p=u([-.003,0,.016],[0,2,0,1]);l.push(r,i,w,r,p,i);const v=u([0,-.004,-.012],[0,2,0,0]),g=u([0,.004,-.012],[0,2,1,0]),m=u([0,.003,.016],[0,2,1,1]),S=u([0,-.003,.016],[0,2,0,1]);l.push(v,m,g,v,S,m);for(const y of[-1,1]){const f=[[0,-.008],[.012,-.02],[.03,-.022],[.034,-.012],[.026,0],[0,.002]],b=e.length/3;f.forEach(([z,A],B)=>u([z*y,0,A],[y,0,z/.034,(A+.022)/.024]));for(let z=1;z<f.length-1;z++)l.push(b,b+z,b+z+1);const x=[[0,0],[.022,0],[.026,.01],[.018,.02],[.006,.019],[0,.012]],D=e.length/3;x.forEach(([z,A])=>u([z*y,0,A],[y,1,z/.026,A/.02]));for(let z=1;z<x.length-1;z++)l.push(D,D+z,D+z+1)}return ye(o,{position:[e,3],aW:[t,4]},l)}const it=`
mat3 ldRotY(float a) { float c = cos(a); float s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
mat3 ldRotX(float a) { float c = cos(a); float s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
mat3 ldAlign(vec3 up) {
  vec3 y = normalize(up);
  vec3 x = normalize(cross(y, vec3(0.0, 0.0, 1.0)));
  vec3 z = cross(x, y);
  return mat3(x, y, z);
}
float ldH1(float n) { return fract(sin(n * 12.9898 + 4.1414) * 43758.5453); }
float ldGrow(vec3 base) { return cmReveal(base); }
vec3 ldSafeN(vec3 n) { float l = length(n); return l > 1e-5 ? n / l : vec3(0.0, 1.0, 0.0); }
`,Jt=`
  col = ltFinish(ltAerial(cmSafe(col), vW));
  gl_FragColor = vec4(clamp(col, 0.0, 64.0), 1.0);
`+Qt,Es=it+`
attribute vec3 aCol;
attribute vec4 aD;
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec4 vD;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vC = aCol;
  vD = aD;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,Us=it+`
uniform sampler2D uLdField;
uniform vec4 uLdFieldR;
uniform vec3 uLdPal[10];
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec4 vD;
float ldN2(vec2 p) { return cmNoise(p) * 0.65 + cmNoise(p * 2.7 + 3.1) * 0.35; }
void main() {
  vec3 N = ldSafeN(vN);
  float d = length(vW - cameraPosition);
  vec2 fuv = (vW.xz - uLdFieldR.xy) / uLdFieldR.zw;
  vec4 f = vD;
  float inF = step(0.0, fuv.x) * step(fuv.x, 1.0) * step(0.0, fuv.y) * step(fuv.y, 1.0);
  if (inF > 0.5) f = texture2D(uLdField, fuv);
  float dens = f.r;
  float mead = f.g;
  float pth = f.b * 3.0;
  float strip = f.a;
  vec2 p = vW.xz;
  float n1 = cmFbm(p * 0.045 + vec2(2.3, -7.7));
  float n2 = cmNoise(p * 0.012 + vec2(-5.0, 9.0));
  float nearK = 1.0 - smoothstep(18.0, 70.0, d);
  float fine = nearK * (ldN2(p * 1.7) - 0.5);
  float micro = (1.0 - smoothstep(4.0, 22.0, d)) * (ldN2(p * 7.0 + 11.0) - 0.5);
  // slope: lush green under the poppies, sunlit olive and ochre patches
  vec3 slope = mix(uLdPal[0], uLdPal[1], smoothstep(0.38, 0.7, n1));
  slope = mix(slope, uLdPal[2], smoothstep(0.5, 0.78, n2) * 0.5);
  slope = mix(slope, uLdPal[3], smoothstep(0.66, 0.9, cmNoise(p * 0.3)) * 0.22);
  // meadow: grey-lilac, straw and grass green in long drifts
  vec3 mcol = mix(uLdPal[4], uLdPal[5], smoothstep(0.4, 0.72, n1));
  mcol = mix(mcol, uLdPal[6], smoothstep(0.5, 0.8, n2) * 0.7);
  mcol = mix(mcol, uLdPal[7], smoothstep(0.55, 0.85, cmNoise(p * 0.21 + 5.0)) * 0.45);
  vec3 alb = mix(slope, mcol, mead);
  alb = mix(alb, uLdPal[8], strip * (0.7 + 0.3 * n1));
  // the unresolved poppy mass: red speckles near, a red veil far away
  float speck = smoothstep(0.64, 0.74, ldN2(p * 2.4 + vec2(7.0, 3.0))) * dens * nearK;
  float veil = dens * smoothstep(30.0, 140.0, d) * 0.55;
  vec3 red = vec3(0.56, 0.06, 0.025);
  alb = mix(alb, red, clamp(speck * 0.6 + veil, 0.0, 0.8));
  // under-canopy near the eye: darker, mossier soil with litter
  float under = nearK * (0.35 + 0.25 * dens);
  alb *= 1.0 - under * 0.45 + fine * 0.35 + micro * 0.25;
  // trodden path: compacted pale earth with a grassy crown strip
  float worn = (1.0 - smoothstep(0.22, 0.8, pth + 0.12 * (cmNoise(p * 1.9) - 0.5)));
  vec3 soil = uLdPal[9] * (0.92 + 0.25 * (ldN2(p * 3.3) - 0.5));
  alb = mix(alb, soil, clamp(worn * (0.85 - 0.3 * strip), 0.0, 0.9));
  // micro relief: bend the normal with a little noise gradient near the eye
  float e = 0.15;
  float h0 = ldN2(p * 1.3);
  vec2 g = vec2(ldN2((p + vec2(e, 0.0)) * 1.3) - h0, ldN2((p + vec2(0.0, e)) * 1.3) - h0) / e;
  N = ldSafeN(N + vec3(-g.x, 0.0, -g.y) * 0.08 * nearK);
  float ao = mix(1.0, 0.72, nearK * (0.6 + 0.4 * dens) * (1.0 - worn * 0.7));
  vec3 col = ltSurface(clamp(alb, 0.0, 1.0), N, vW, ao, 0.92, 0.015, 0.0);
`+Jt+`}
`,Vs=it+`
attribute vec4 aP;
attribute vec3 iPos;
attribute vec4 iA;
attribute vec4 iB;
attribute vec3 iCol;
uniform vec4 uLdLod;
uniform float uLdHi;
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec4 vM;
vec3 ldPetal(float k, float u, float v, float op, float sd, float crin) {
  float inner = mod(k, 2.0);
  float R = mix(1.0, 0.84, inner);
  float az = k * 1.5708 + (cmHash12(vec2(sd * 7.1, k)) - 0.5) * 0.32;
  float span = mix(0.86, mix(1.0, 0.9, inner), op);
  float wr = sin(u * 6.3 + sd * 17.0 + k * 3.0) * sin(v * 7.4 + sd * 9.0 + k);
  float re = R * (1.0 - 0.2 * u * u) * (1.0 + 0.07 * sin(u * 9.0 + sd * 31.0 + k * 5.0));
  float s = v * re;
  float phi0 = mix(1.42, mix(0.42, 0.74, inner), op);
  float kap = mix(2.4, mix(0.62, 0.5, inner), op);
  float ang = phi0 + kap * s;
  float h = (sin(ang) - sin(phi0)) / kap + 0.1;
  float y = (cos(phi0) - cos(ang)) / kap;
  y += 0.13 * u * u * v * op + 0.055 * crin * wr * v;
  h *= 1.0 + 0.045 * crin * wr;
  float a = az + u * span;
  return vec3(cos(a) * h, y, sin(a) * h);
}
void main() {
  vec3 base = (modelMatrix * vec4(iPos, 1.0)).xyz;
  float dist = distance(base, cameraPosition);
  float sd = iB.w;
  float thr = uLdLod.x + uLdLod.y * ldH1(sd * 3.7);
  float keep = uLdHi > 0.5 ? step(dist, thr) : step(thr, dist) * (1.0 - smoothstep(uLdLod.z, uLdLod.z + uLdLod.w, dist + uLdLod.w * ldH1(sd * 5.3)));
  float trail = 0.0;
  if (iB.x >= uTrail.z && iB.x >= 0.0) {
    float ds = uTrail.x - iB.x;
    trail = smoothstep(0.0, 2.2, ds) * exp(-max(ds, 0.0) / 60.0) * uTrail.y;
  }
  float extra = step(0.5, iB.y);
  float grow = mix(1.0, trail, extra) * ldGrow(base) * keep;
  if (grow < 0.001) { vW = base; vN = vec3(0.0, 1.0, 0.0); vC = vec3(0.0); vM = vec4(0.0); gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float type = iB.z;
  float isBud = 1.0 - step(0.5, abs(type - 1.0));
  float isSpent = 1.0 - step(0.5, abs(type - 2.0));
  float isHalf = 1.0 - step(0.5, abs(type - 3.0));
  float op = mix(0.82 + 0.18 * ldH1(sd), 0.0, isBud);
  op = mix(op, 0.38, isHalf);
  op = mix(op, 1.0, trail * (1.0 - isSpent));
  float bloomS = 1.0 + 0.3 * trail;
  float stemH = iA.x * mix(0.35, 1.0, grow) * step(0.001, grow);
  float headS = iA.y * grow * bloomS * mix(1.0, 0.62, isBud * (1.0 - trail));
  // wind: shared breeze + gust front, plus a quick per-flower tremble
  vec2 wb = cmWindBend(base.xz);
  float wl = length(wb);
  vec2 bend = wb * 0.16 * iA.x + vec2(sin(uTime * 2.7 + sd * 40.0), cos(uTime * 2.3 + sd * 33.0)) * 0.012 * wl * iA.x;
  float la = sd * 19.0;
  vec2 lean = vec2(cos(la), sin(la)) * 0.09 * iA.x * ldH1(sd * 2.1);
  vec2 off = lean + bend;
  vec3 top = vec3(off.x, stemH - dot(off, off) * 0.4, off.y);
  vec3 axis = vec3(2.0 * off.x, max(stemH, 0.02), 2.0 * off.y);
  float part = aP.x;
  vec3 p;
  vec3 n;
  vec3 col = iCol;
  vec4 m = vec4(part, 0.0, 0.0, 0.0);
  if (part < 0.5 || part > 3.5 && part < 4.5) {
    float t = position.y;
    vec3 c = vec3(off.x * t * t, stemH * t - dot(off, off) * t * t * 0.4, off.y * t * t);
    float r = 0.0032 * (1.0 - 0.3 * t) * step(0.001, grow);
    if (part < 0.5) {
      vec3 rd = vec3(position.x, 0.0, position.z);
      p = c + rd * r;
      n = rd;
    } else {
      vec3 vd = normalize(cameraPosition - (base + c));
      vec3 sx = ldSafeN(cross(vec3(0.0, 1.0, 0.0), vd));
      float lodStem = 1.0 - step(32.0, dist);
      p = c + sx * position.x * r * 1.6 * lodStem;
      n = vd;
    }
    col = vec3(0.055, 0.085, 0.03) * (0.75 + 0.5 * t);
    m.y = t;
  } else {
    mat3 Hm = ldAlign(axis) * ldRotY(iA.z) * ldRotX(iA.w * mix(1.0, 0.35, trail) + bend.y * 0.6);
    vec3 lp;
    vec3 ln;
    if (part < 1.5) {
      float k = position.z;
      float u = position.x;
      float v = position.y;
      float crin = 1.0 + isHalf * 1.4;
      float vis = 1.0 - isSpent;
      vec3 p0 = ldPetal(k, u, v, op, sd, crin);
      vec3 pu = ldPetal(k, u + 0.06, v, op, sd, crin);
      vec3 pv = ldPetal(k, u, v + 0.06, op, sd, crin);
      ln = ldSafeN(cross(pv - p0, pu - p0));
      float fl = 0.035 * v * v * wl * sin(uTime * 7.0 + sd * 50.0 + k * 1.7);
      lp = (p0 + vec3(0.0, fl, 0.0)) * vis;
      m.yz = vec2(u, v);
      m.w = step(0.45, ldH1(sd * 9.1)) * (1.0 - isBud);
      col = mix(iCol, vec3(0.075, 0.115, 0.035), isBud * (1.0 - trail));
      col *= 1.0 + 0.22 * trail;
    } else if (part < 2.5) {
      float t = position.y;
      float rr = aP.y * (0.15 * sin(3.1416 * (0.12 + 0.8 * t)) + 0.03);
      float ps = 1.0 + 0.8 * isSpent;
      lp = vec3(position.x * rr, 0.02 + 0.34 * t, position.z * rr) * ps * (1.0 - isBud);
      ln = ldSafeN(vec3(position.x, 0.6 * (t - 0.4) + step(aP.y, 0.5) * 2.0, position.z));
      col = mix(vec3(0.16, 0.2, 0.1), vec3(0.05, 0.035, 0.06), step(0.95, t));
      m.y = t;
    } else if (part < 3.5) {
      float t = position.y;
      float rr = mix(0.15, 0.34 + 0.08 * aP.y, t);
      lp = vec3(position.x * rr, 0.07 + 0.16 * t, position.z * rr) * (1.0 - isBud) * (1.0 - isSpent);
      ln = ldSafeN(vec3(position.x * 0.6, 1.0, position.z * 0.6));
      col = mix(vec3(0.02, 0.015, 0.025), vec3(0.09, 0.08, 0.1), t * aP.y);
      m.y = t;
    } else {
      lp = vec3(position.x * 0.16, 0.12, position.z * 0.16) * (1.0 - isBud);
      ln = vec3(0.0, 1.0, 0.0);
      col = vec3(0.03, 0.025, 0.03);
    }
    p = top + Hm * (lp * headS);
    n = Hm * ln;
  }
  vec3 w = base + p;
  vW = w;
  vN = n;
  vC = col;
  vM = m;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}
`,qs=it+`
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec4 vM;
void main() {
  vec3 N = ldSafeN(vN);
  vec3 V = ldSafeN(cameraPosition - vW);
  if (dot(N, V) < 0.0) N = -N;
  float part = vM.x;
  vec3 alb = vC;
  float ao = 1.0;
  float rough = 0.75;
  float spec = 0.03;
  float trans = 0.0;
  float fuzz = 0.0;
  if (part > 0.5 && part < 1.5) {
    float u = vM.y;
    float v = vM.z;
    float vein = 0.5 + 0.5 * sin(u * 38.0 + v * 4.0);
    alb *= 0.92 + 0.08 * vein;
    alb = mix(alb * vec3(0.6, 0.45, 0.62), alb, smoothstep(0.04, 0.42, v));
    alb = mix(alb, alb * vec3(1.08, 1.25, 1.1), smoothstep(0.8, 1.0, v) * 0.5);
    float blot = vM.w * (1.0 - smoothstep(0.1, 0.18, v + 0.035 * sin(u * 5.0)));
    alb = mix(alb, vec3(0.012, 0.01, 0.014), blot);
    ao = mix(0.5, 1.0, smoothstep(0.0, 0.55, v));
    rough = 0.5;
    spec = 0.09;
    trans = 0.85 * (1.0 - blot);
    fuzz = step(alb.r, alb.g * 1.5) * 0.5;
  } else if (part < 0.5 || part > 3.5 && part < 4.5) {
    ao = mix(0.45, 1.0, vM.y);
    fuzz = 0.6;
    trans = 0.3;
  } else if (part < 2.5) {
    rough = 0.45;
    spec = 0.06;
    fuzz = 0.25;
  }
  vec3 col = ltSurface(clamp(alb, 0.0, 1.0), N, vW, ao, rough, spec, trans);
  if (trans > 0.0) col += ltSurface(clamp(alb * alb * 2.4, 0.0, 1.0), -N, vW, 0.0, 1.0, 0.0, 0.0) * trans * 0.6;
  float rim = pow(1.0 - abs(dot(N, V)), 3.0);
  col += alb * rim * fuzz * 0.9 + vec3(0.02, 0.025, 0.015) * rim * fuzz;
`+Jt+`}
`,js=it+`
attribute vec4 aG;
attribute vec2 aK;
attribute vec3 iPos;
attribute vec4 iA;
attribute vec4 iC;
uniform vec4 uLdLod;
uniform float uLdHi;
uniform vec3 uLdGP[6];
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec2 vT;
void main() {
  vec3 base = (modelMatrix * vec4(iPos, 1.0)).xyz;
  float dist = distance(base, cameraPosition);
  float sd = iC.x;
  float thr = uLdLod.x + uLdLod.y * ldH1(sd * 3.3);
  float keep = uLdHi > 0.5 ? step(dist, thr) : step(thr, dist) * (1.0 - smoothstep(uLdLod.z, uLdLod.z + uLdLod.w, dist));
  float g = ldGrow(base) * keep;
  if (g < 0.001) { vW = base; vN = vec3(0.0, 1.0, 0.0); vC = vec3(0.0); vT = vec2(0.0); gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float kind = aK.x;
  float t = position.y;
  float H = iA.x * aG.z * g;
  mat3 R = ldRotY(iA.z);
  vec3 root = base + R * vec3(position.x, 0.0, position.z) * (0.055 + 0.06 * iA.w) * step(0.001, g);
  vec2 wb = cmWindBend(root.xz) * 0.3;
  float fl = sin(uTime * 2.1 + sd * 30.0 + aK.y * 1.9) * 0.05 * (0.4 + length(wb));
  vec3 p;
  vec3 n;
  float wide = uLdHi > 0.5 ? 1.0 : 1.8;
  vec3 col;
  float hue = ldH1(sd * 7.0 + aK.y * 1.3);
  if (kind < 0.5) {
    float yaw = iA.z + aG.y;
    vec2 dir = vec2(sin(yaw), cos(yaw));
    vec2 perp = vec2(dir.y, -dir.x);
    float cv = aG.w;
    float w = iA.y * wide * pow(max(1.0 - t, 0.0), 0.8) * aG.x;
    p = vec3(dir.x * cv * H * t * t + perp.x * w, H * t * (1.0 - 0.22 * cv * t), dir.y * cv * H * t * t + perp.y * w);
    n = ldSafeN(mix(vec3(perp.x, 0.0, perp.y), vec3(dir.x * 0.3, 1.0, dir.y * 0.3), 0.6));
    vec3 green = mix(uLdGP[0], uLdGP[1], hue);
    green = mix(green, uLdGP[2], iA.w * 0.6);
    col = mix(green, uLdGP[3], clamp(iC.y * smoothstep(0.35, 1.0, t) + 0.15 * iA.w * t, 0.0, 1.0));
  } else {
    float Hs = iA.x * aG.z * 1.35 * g * step(0.05, iC.w);
    vec3 vd = normalize(cameraPosition - root);
    vec3 sx = ldSafeN(cross(vec3(0.0, 1.0, 0.0), vd));
    vec2 ln = vec2(cos(aG.y), sin(aG.y)) * aG.w * 0.25;
    float wdt;
    if (kind < 1.5) {
      wdt = 0.0022 * wide;
      col = mix(uLdGP[1], uLdGP[3], 0.5 + 0.4 * iC.y);
    } else {
      float lt = clamp((t - 0.72) / 0.28, 0.0, 1.0);
      wdt = (uLdHi > 0.5 ? sin(3.1416 * (0.08 + 0.84 * lt)) : 0.75) * (0.011 + 0.008 * iA.w) * wide;
      col = mix(uLdGP[3], uLdGP[4], iC.z);
      col = mix(col, uLdGP[5], iC.y * 0.5) * (0.85 + 0.3 * hue);
    }
    p = vec3(ln.x * Hs * t * t, Hs * t, ln.y * Hs * t * t) + sx * aG.x * wdt * step(0.001, Hs);
    n = ldSafeN(vd + vec3(0.0, 0.8, 0.0));
    H = Hs;
  }
  p.xz += (wb + vec2(fl, fl * 0.6)) * H * t * t;
  p.y -= dot(wb, wb) * H * t * t * 0.3;
  vec3 w = root + p;
  vW = w;
  vN = n;
  vC = col;
  vT = vec2(t, kind);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}
`,$s=it+`
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec2 vT;
void main() {
  vec3 N = ldSafeN(vN);
  vec3 V = ldSafeN(cameraPosition - vW);
  if (dot(N, V) < 0.0) N = -N;
  N = ldSafeN(N + vec3(0.0, 0.25, 0.0));
  float t = vT.x;
  float ao = mix(0.28, 1.0, pow(clamp(t, 0.0, 1.0), 0.7));
  float head = step(1.5, vT.y);
  vec3 col = ltSurface(clamp(vC, 0.0, 1.0), N, vW, ao, 0.7, 0.05 * (1.0 - head), mix(0.45, 0.25, head));
`+Jt+`}
`,Ks=it+`
attribute vec4 aP;
attribute vec3 iPos;
attribute vec4 iA;
attribute vec4 iB;
attribute vec3 iCol;
uniform vec2 uLdFade;
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec4 vM;
void main() {
  vec3 base = (modelMatrix * vec4(iPos, 1.0)).xyz;
  float dist = distance(base, cameraPosition);
  float sd = iB.x;
  float g = ldGrow(base) * (1.0 - smoothstep(uLdFade.x, uLdFade.x + uLdFade.y, dist + 6.0 * ldH1(sd)));
  vec2 bend = cmWindBend(base.xz) * 0.2 * iA.x + vec2(sin(uTime * 2.9 + sd * 21.0), 0.0) * 0.01;
  float sh = iA.x * g;
  vec3 top = vec3(bend.x, sh - dot(bend, bend) * 0.4, bend.y);
  vec3 p;
  vec3 n;
  vec3 col = iCol;
  float type = iA.w;
  vec4 m = vec4(aP.x, 0.0, type, 0.0);
  if (aP.x < 0.5) {
    float t = position.y;
    vec3 c = vec3(bend.x * t * t, sh * t - dot(bend, bend) * t * t * 0.4, bend.y * t * t);
    vec3 vd = normalize(cameraPosition - (base + c));
    vec3 sx = ldSafeN(cross(vec3(0.0, 1.0, 0.0), vd));
    p = c + sx * position.x * 0.0018 * step(0.001, g) * (1.0 - step(28.0, dist));
    n = vd;
    col = vec3(0.06, 0.09, 0.03);
    m.y = t;
  } else {
    float tip = aP.y;
    float a = aP.z * 6.2832;
    float r;
    float y;
    if (type < 0.5) { r = mix(0.8, 1.0, step(0.5, tip)); r *= 0.9 + 0.1 * cos(a * 5.0); y = 0.3 * r * r; }
    else if (type < 1.5) { r = tip > 0.5 ? 1.0 : 0.3; y = 0.05 * r; }
    else if (type < 2.5) { r = tip > 0.5 ? 1.0 : 0.62; r *= 0.85 + 0.3 * ldH1(sd * 13.0 + a); y = 0.35 * r; }
    else { r = tip > 0.5 ? 0.92 : 0.8; y = 0.32 * (1.0 - r * r) + 0.12; }
    if (tip < -0.5) { r = 0.0; y = type > 2.5 ? 0.45 : 0.06; }
    vec3 lp = vec3(position.x * r, y, position.z * r);
    mat3 Hm = ldRotY(iA.z) * ldRotX(iB.y + bend.y * 0.5);
    p = top + Hm * (lp * iA.y * g);
    n = Hm * ldSafeN(vec3(position.x * r * 0.5, 1.0, position.z * r * 0.5));
    m.y = r;
  }
  vec3 w = base + p;
  vW = w;
  vN = n;
  vC = col;
  vM = m;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}
`,Ys=it+`
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec4 vM;
void main() {
  vec3 N = ldSafeN(vN);
  vec3 V = ldSafeN(cameraPosition - vW);
  if (dot(N, V) < 0.0) N = -N;
  vec3 alb = vC;
  float spec = 0.04;
  float rough = 0.6;
  if (vM.x > 0.5) {
    float r = vM.y;
    float type = vM.z;
    if (type < 0.5) { spec = 0.35; rough = 0.25; alb = mix(alb * 0.7, alb, smoothstep(0.1, 0.5, r)); }
    else if (type < 1.5) { alb = mix(vec3(0.62, 0.42, 0.04), alb, smoothstep(0.22, 0.34, r)); alb = mix(alb, alb * vec3(1.0, 0.82, 0.86), smoothstep(0.85, 1.0, r) * 0.6); }
    else if (type < 2.5) { alb = mix(vec3(0.06, 0.03, 0.12), alb, smoothstep(0.25, 0.6, r)); }
    else { alb = mix(alb * 1.15, alb * 0.8, r); }
  }
  vec3 col = ltSurface(clamp(alb, 0.0, 1.0), N, vW, 1.0, rough, spec, 0.4);
`+Jt+`}
`,Zs=it+`
attribute vec3 iPos;
attribute vec4 iA;
attribute vec3 iCol;
uniform vec4 uLdDab;
varying vec3 vW;
varying vec3 vC;
varying vec3 vQ;
void main() {
  vec3 base = (modelMatrix * vec4(iPos, 1.0)).xyz;
  float dist = distance(base, cameraPosition);
  float hs = ldH1(iA.w * 7.0 + base.x * 0.37 + base.z * 0.11);
  float dNear = smoothstep(uLdDab.x + uLdDab.y * hs, uLdDab.x + uLdDab.y * hs + 6.0, dist);
  float dFar = 1.0 - smoothstep(uLdDab.z, uLdDab.w, dist);
  float s = dNear * dFar * ldGrow(base);
  vec2 wb = cmWindBend(base.xz) * 0.05;
  vec3 vd = normalize(cameraPosition - base);
  vec3 sx = ldSafeN(cross(vec3(0.0, 1.0, 0.0), vd));
  vec3 sy = vec3(0.0, 1.0, 0.0);
  float c = cos(iA.z);
  float sn = sin(iA.z);
  vec2 q = vec2(position.x * c - position.y * sn, position.x * sn + position.y * c);
  vec3 w = base + (sx * q.x * iA.x + sy * q.y * iA.y) * 0.5 * s + vec3(wb.x, 0.0, wb.y);
  vW = w;
  vC = iCol;
  vQ = vec3(position.xy, iA.w);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}
`,Xs=it+`
varying vec3 vW;
varying vec3 vC;
varying vec3 vQ;
void main() {
  vec2 q = vQ.xy;
  float sh = vQ.z;
  vec2 o1 = vec2(-0.35, -0.1 + 0.1 * sh);
  vec2 o2 = vec2(0.3, 0.15);
  vec2 o3 = vec2(0.05 * sh, -0.3);
  float m = max(max(1.0 - length((q - o1) * 1.7), 1.0 - length((q - o2) * 1.9)), 1.0 - length((q - o3) * 2.1));
  if (m < 0.05) discard;
  vec3 N = ldSafeN(vec3(q.x * 0.4, 1.0, q.y * 0.4));
  vec3 alb = vC * (0.8 + 0.3 * m);
  vec3 col = ltSurface(clamp(alb, 0.0, 1.0), N, vW, 0.9, 0.7, 0.02, 0.5);
`+Jt+`}
`,Qs=it+`
attribute vec4 iH;
attribute vec4 iR;
attribute vec3 iCol;
uniform vec4 uLdPM;
uniform vec3 uLdPO;
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec2 vU;
vec3 ldRotA(vec3 p, vec3 ax, float a) {
  float c = cos(a);
  float s = sin(a);
  return p * c + cross(ax, p) * s + ax * dot(ax, p) * (1.0 - c);
}
void main() {
  vec3 home = iH.xyz;
  float sd = iH.w;
  float T = uLdPM.y;
  float mode = uLdPM.x;
  vec3 c;
  float s;
  float tau;
  vec2 wd = uWind.xy;
  if (mode < 0.5) {
    float arr = dot(home.xz - CM_GUST_O, CM_GUST_DIR) / 13.0;
    tau = T - arr - iR.x * 0.6;
    float tt = max(tau, 0.0);
    float up = 3.8 * (1.0 - exp(-tt / 1.3)) + 1.2 * iR.y + 0.8 * sin(tt * 0.9 + sd * 6.0) - 0.12 * pow(max(tt - 7.0, 0.0), 1.3);
    float along = (9.0 + 5.0 * iR.z) * (1.0 - exp(-tt / 2.4)) + 1.6 * tt;
    vec2 pr = vec2(-CM_GUST_DIR.y, CM_GUST_DIR.x) * sin(tt * 1.3 + sd * 9.0) * 0.9 * iR.w;
    c = home + vec3(CM_GUST_DIR.x * along + pr.x + wd.x * tt * 0.5, up * smoothstep(0.0, 0.4, tt), CM_GUST_DIR.y * along + pr.y + wd.y * tt * 0.5);
    s = step(0.0, tau) * smoothstep(0.0, 0.25, tau) * (1.0 - smoothstep(13.0, 17.0, tau + 3.0 * iR.x)) * (1.0 - smoothstep(20.0, 24.0, T));
  } else if (mode < 1.5) {
    tau = T;
    vec3 dir = normalize(vec3(iR.x - 0.5, iR.y * 0.8 + 0.35, iR.z - 0.5));
    float sp = 2.2 + 3.0 * iR.w;
    c = uLdPO + dir * sp * (1.0 - exp(-1.3 * tau)) / 1.3 + vec3(wd.x, 0.0, wd.y) * tau * 0.7;
    c += vec3(sin(tau * 1.7 + sd * 11.0), 0.0, cos(tau * 1.3 + sd * 7.0)) * 0.25 * min(tau, 1.0);
    c.y -= 0.09 * tau * tau / (1.0 + 0.25 * tau);
    s = smoothstep(0.0, 0.15, tau) * (1.0 - smoothstep(8.5, 11.0, tau));
  } else {
    float P = 16.0 + 10.0 * iR.x;
    tau = mod(uTime + sd * P, P);
    float u = tau / P;
    vec2 wn = normalize(wd + vec2(1e-4));
    c = home + vec3(wn.x * 9.0 * u, (2.2 + 1.2 * iR.y) * (1.0 - u) + 0.25 + 0.3 * sin(tau * 0.8 + sd * 5.0), wn.y * 9.0 * u);
    c.xz += vec2(sin(tau * 1.1 + sd * 3.0), cos(tau * 0.9 + sd * 4.0)) * 0.4;
    s = smoothstep(0.0, 0.08, u) * (1.0 - smoothstep(0.85, 1.0, u));
  }
  s *= ldGrow(c);
  float S = uLdPM.z * (0.75 + 0.5 * iR.z);
  float a = position.x * 0.8;
  float r = (0.15 + position.y) * S;
  vec3 lp = vec3(sin(a) * r, (position.x * position.x * 0.3 + position.y * position.y * 0.2) * S, cos(a) * r - 0.5 * S);
  vec3 ax = normalize(vec3(iR.z - 0.5, iR.w + 0.1, 0.5 - iR.x));
  float ang = tau * (2.0 + 3.0 * iR.y) + sd * 6.0;
  vec3 w = c + ldRotA(lp, ax, ang) * s;
  vW = w;
  vN = ldRotA(vec3(0.0, 1.0, 0.0), ax, ang);
  vC = iCol;
  vU = position.xy;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}
`,Js=it+`
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec2 vU;
void main() {
  vec3 N = ldSafeN(vN);
  vec3 V = ldSafeN(cameraPosition - vW);
  if (dot(N, V) < 0.0) N = -N;
  vec3 alb = vC * (0.92 + 0.08 * sin(vU.x * 30.0)) * mix(0.7, 1.0, smoothstep(0.0, 0.4, vU.y));
  vec3 col = ltSurface(clamp(alb, 0.0, 1.0), N, vW, 1.0, 0.5, 0.08, 0.85);
  col += ltSurface(clamp(alb * alb * 2.4, 0.0, 1.0), -N, vW, 0.0, 1.0, 0.0, 0.0) * 0.5;
`+Jt+`}
`,tr=it+`
attribute vec4 aW;
attribute vec2 iF;
varying vec3 vW;
varying vec3 vN;
varying vec4 vM;
void main() {
  float side = aW.x;
  float fa = 0.25 + 1.0 * (0.5 + 0.5 * sin(uTime * iF.y + iF.x));
  vec3 p = position;
  vec3 n = vec3(0.0, 1.0, 0.0);
  if (abs(side) > 0.5) {
    float ax = abs(p.x);
    p = vec3(side * ax * cos(fa), ax * sin(fa), p.z);
    n = vec3(-side * sin(fa), cos(fa), 0.0);
  }
  vec4 w = modelMatrix * instanceMatrix * vec4(p, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * n);
  vM = aW;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,er=it+`
varying vec3 vW;
varying vec3 vN;
varying vec4 vM;
void main() {
  vec3 N = ldSafeN(vN);
  vec3 V = ldSafeN(cameraPosition - vW);
  float under = 0.0;
  if (dot(N, V) < 0.0) { N = -N; under = 1.0; }
  vec3 alb = mix(vec3(0.78, 0.78, 0.7), vec3(0.74, 0.72, 0.5), under);
  float u = vM.z;
  float v = vM.w;
  if (vM.y < 0.5) {
    float apex = smoothstep(0.62, 0.8, u) * (1.0 - smoothstep(0.25, 0.5, v)) * (1.0 - under);
    float spot = 1.0 - smoothstep(0.07, 0.1, length(vec2(u - 0.58, v - 0.55)));
    alb = mix(alb, vec3(0.06, 0.06, 0.065), max(apex, spot * 0.9));
  }
  alb = mix(vec3(0.28, 0.28, 0.27), alb, smoothstep(0.0, 0.18, u));
  if (vM.y > 1.5) alb = vec3(0.07, 0.07, 0.07);
  vec3 col = ltSurface(alb, N, vW, 1.0, 0.6, 0.03, 0.6);
`+Jt+`}
`;async function or(o){const{THREE:e,layout:t,shared:l}=o,u=t.path(),r=new e.Group;r.name="poppy-land";const w=t.groundH,i=t.PAL_V1,p=()=>o.yieldFrame();let v=Date.now();const g=async(d=28)=>{Date.now()-v>d&&(await p(),v=Date.now())},m=d=>new e.Vector3(d[0],d[1],d[2]),S=(d,M)=>{let P=Math.floor(d);return M()<d-P&&P++,P},N=(d,M,P)=>{const W=1+(M()-.5)*P;return[d[0]*W*(1+(M()-.5)*P*.5),d[1]*W,d[2]*W]},y=(d,M)=>t.HOUSE_BOXES.some(P=>d>P.min[0]-.6&&d<P.max[0]+.6&&M>P.min[1]-.6&&M<P.max[1]+.6),f=(d,M)=>t.HAYSTACKS.some(([P,W,I])=>(d-P)**2+(M-W)**2<(2.3*I)**2),b=(d,M)=>{const P=(d-t.STRIP.c[0])/t.STRIP.rx,W=(M-t.STRIP.c[1])/t.STRIP.rz;return Math.exp(-(P*P+W*W))*.85},x=t.VIEW_POS,D=[[t.LOWER_WOMAN,.55],[t.LOWER_CHILD,.24],[t.EASEL,.65]],z=(d,M)=>D.some(([P,W])=>(d-P[0])**2+(M-P[1])**2<W*W),A={x0:-115,z0:-105,w:240,h:180,nx:448,nz:336},B=new Uint8Array(A.nx*A.nz*4),e0=new Float32Array(A.nx*A.nz);for(let d=0;d<A.nz;d++){const M=A.z0+(d+.5)/A.nz*A.h;for(let P=0;P<A.nx;P++){const W=A.x0+(P+.5)/A.nx*A.w,I=(d*A.nx+P)*4;B[I]=Math.round(t.poppyDens(W,M)*255),B[I+1]=Math.round(t.meadowness(W,M)*255),B[I+2]=Math.round(Math.min(1,t.pathDist(W,M)/3)*255),B[I+3]=Math.round(Math.min(1,b(W,M))*255),e0[I>>2]=w(W,M)}(d&7)===7&&await g()}const w0=new e.DataTexture(B,A.nx,A.nz,e.RGBAFormat,e.UnsignedByteType);w0.magFilter=e.LinearFilter,w0.minFilter=e.LinearFilter,w0.wrapS=w0.wrapT=e.ClampToEdgeWrapping,w0.generateMipmaps=!1,w0.flipY=!1,w0.needsUpdate=!0;const $=[0,0,0,0,0],m0=(d,M)=>{const P=(d-A.x0)/A.w*A.nx-.5,W=(M-A.z0)/A.h*A.nz-.5;if(!(P>=0&&W>=0&&P<A.nx-1&&W<A.nz-1))return $[0]=t.poppyDens(d,M),$[1]=t.meadowness(d,M),$[2]=Math.min(3,t.pathDist(d,M)),$[3]=Math.min(1,b(d,M)),$[4]=w(d,M),$;const I=P|0,s0=W|0,j=P-I,V=W-s0,t0=s0*A.nx+I,d0=(1-j)*(1-V),h0=j*(1-V),Y=(1-j)*V,u0=j*V;for(let S0=0;S0<4;S0++){const C0=t0*4+S0,_0=C0+A.nx*4;$[S0]=(B[C0]*d0+B[C0+4]*h0+B[_0]*Y+B[_0+4]*u0)/255}return $[2]*=3,$[4]=e0[t0]*d0+e0[t0+1]*h0+e0[t0+A.nx]*Y+e0[t0+A.nx+1]*u0,$},G=(d,M)=>m0(d,M)[4];await p(),v=Date.now();const n0=t.TERRAIN_GRID,i0=320,M0=(i0+1)*(i0+1),O=new Float32Array(M0*3),Q=new Float32Array(M0*3),J=new Float32Array(M0*4);for(let d=0;d<=i0;d++){const M=n0.cz+n0.warp(d/i0*2-1);for(let P=0;P<=i0;P++){const W=n0.cx+n0.warp(P/i0*2-1),I=d*(i0+1)+P;O[I*3]=W,O[I*3+1]=w(W,M),O[I*3+2]=M;const s0=Math.hypot(W-5,M+15);let j,V=0,t0=1,d0=1,h0=0;if(s0>330)j=t.mix3(i.far,i.meadowGreen,t.sstep(.35,.7,t.fbm(W*.01+4,M*.01-2,2))*.5),t0=1;else{const Y=m0(W,M);V=Y[0],t0=Y[1],d0=Math.min(1,Y[2]/3),h0=Y[3]}if(s0<=330&&W>A.x0&&W<A.x0+A.w&&M>A.z0&&M<A.z0+A.h)j=t.mix3(t.mix3(i.slope,i.under,V*.3),i.meadow,t0);else if(s0<=330){const Y=t.fbm(W*.045+2.3,M*.045-7.7,3);let u0=t.mix3(i.slope,i.slopeLush,t.sstep(.38,.7,Y)),S0=t.mix3(i.meadow,i.meadowLilac,t.sstep(.4,.72,Y));j=t.mix3(t.mix3(u0,i.under,V*.3),S0,t0),j=t.mix3(j,i.strip,h0),j=t.mix3(j,[.56,.06,.025],V*.3*t.sstep(40,140,Math.hypot(W-x[0],M-x[2]))),j=t.mix3(j,i.far,t.sstep(140,330,s0)*.7)}Q[I*3]=j[0],Q[I*3+1]=j[1],Q[I*3+2]=j[2],J[I*4]=V,J[I*4+1]=t0,J[I*4+2]=d0,J[I*4+3]=h0}(d&7)===7&&await g()}const T=new Uint32Array(i0*i0*6);let K=0;for(let d=0;d<i0;d++)for(let M=0;M<i0;M++){const P=d*(i0+1)+M,W=P+1,I=P+i0+1,s0=I+1;T[K++]=P,T[K++]=I,T[K++]=W,T[K++]=W,T[K++]=I,T[K++]=s0}const F0=new e.BufferGeometry;F0.setAttribute("position",new e.BufferAttribute(O,3)),F0.setAttribute("aCol",new e.BufferAttribute(Q,3)),F0.setAttribute("aD",new e.BufferAttribute(J,4)),F0.setIndex(new e.BufferAttribute(T,1)),await g(10);const Y0=new Float32Array(M0*3);for(let d=0;d<=i0;d++){const M=Math.max(0,d-1),P=Math.min(i0,d+1);for(let W=0;W<=i0;W++){const I=Math.max(0,W-1),s0=Math.min(i0,W+1),j=(d*(i0+1)+I)*3,V=(d*(i0+1)+s0)*3,t0=(M*(i0+1)+W)*3,d0=(P*(i0+1)+W)*3,h0=O[V]-O[j],Y=O[V+1]-O[j+1],u0=O[V+2]-O[j+2],S0=O[d0]-O[t0],C0=O[d0+1]-O[t0+1],_0=O[d0+2]-O[t0+2];let z0=C0*u0-_0*Y,R0=_0*h0-S0*u0,U0=S0*Y-C0*h0;R0<0&&(z0=-z0,R0=-R0,U0=-U0);const Q0=Math.hypot(z0,R0,U0)||1,J0=(d*(i0+1)+W)*3;Y0[J0]=z0/Q0,Y0[J0+1]=R0/Q0,Y0[J0+2]=U0/Q0}(d&15)===15&&await g()}F0.setAttribute("normal",new e.BufferAttribute(Y0,3)),await p(),v=Date.now();const ft=[i.slope,i.slopeLush,i.slopeSun,i.slopeOchre,i.meadow,i.meadowLilac,i.meadowStraw,i.meadowGreen,i.strip,i.path],$0=rt(e,o,{uniforms:{uLdField:{value:w0},uLdFieldR:{value:new e.Vector4(A.x0,A.z0,A.w,A.h)},uLdPal:{value:ft.map(m)}},vertexShader:Es,fragmentShader:Us}),E0=new e.Mesh(F0,$0);E0.name="poppy-terrain",E0.frustumCulled=!1,E0.renderOrder=-1,r.add(E0);const V0={terrain:i0*i0*2};await p(),v=Date.now();const q0={popLod:{value:new e.Vector4(v0.popHi[0],v0.popHi[1],v0.popLo[0],v0.popLo[1])},grassLod:{value:new e.Vector4(v0.grassHi[0],v0.grassHi[1],v0.grassLo[0],v0.grassLo[1])},dab:{value:new e.Vector4(v0.dab[0],v0.dab[1],v0.dab[2],v0.dab[3])},flower:{value:new e.Vector2(v0.flower[0],v0.flower[1])}},X0=[],k0=[["iPos",3],["iA",4],["iB",4],["iCol",3]],Et=de(k0,pe.hi),yt=de(k0,pe.lo),x0=o.random(202),Z0=t.PAL_V1.poppy,te=d=>{Et.push(d),yt.push(d)};for(let d=-126;d<70;d++){for(let M=-124;M<44;M++){const P=M+.5,W=d+.5,I=t.outsideDist(P,W);if(I>30)continue;const s0=m0(P,W),j=s0[0];if(j<.02)continue;const V=P-x[0],t0=W-x[2],d0=s0[1],h0=s0[2]<2.95,Y=S(j*3*(1+2.4*Math.exp(-(V*V+t0*t0)/400))*t.sstep(30,8,I),x0);for(let u0=0;u0<Y;u0++){const S0=M+x0(),C0=d+x0(),_0=d0,z0=x0(),R0=z0<.075?1:z0<.105?3:z0<.135?2:0,U0=(.36+x0()*.32)*(1+.4*_0),Q0=R0===1?.03:.028+x0()*.017,J0=R0===1?1.9+x0()*.6:R0===3?.4+x0()*.4:R0===2?x0()*.3:-.15+x0()*.55,vt=N(Z0[x0()*Z0.length|0],x0,.14),xt=h0&&t.pathDist(S0,C0)<3.5?t.pathS(S0,C0):-1;z(S0,C0)||te([S0,G(S0,C0)-.02,C0,U0,Q0,x0()*pt,J0,xt,0,R0,x0()*97.3,vt[0],vt[1],vt[2]])}}await g()}for(let d=u.S_UP;d<u.S_LOW+1;d+=.3){const M=u.pathAt(d),[P,W]=u.pathDir(d);for(let I=0;I<2;I++){const s0=(x0()-.5)*2.4,j=M[0]-W*s0,V=M[2]+P*s0,t0=N(Z0[x0()*Z0.length|0],x0,.1);te([j,w(j,V)-.02,V,.34+x0()*.22,.032+x0()*.012,x0()*pt,-.2+x0()*.5,d+x0()*.6,1,0,x0()*97.3,t0[0],t0[1],t0[2]])}}const xe=Et.count,we=d=>rt(e,o,{uniforms:{uLdLod:q0.popLod,uLdHi:{value:d?1:0}},vertexShader:Vs,fragmentShader:qs,side:e.DoubleSide}),Ee=na(e,!0),ee=na(e,!1);X0.push({name:"poppyHi",list:await Et.build(e,Ee,we(!0),"poppy-flowers-near",1,r,()=>g()),kind:"hi",near:v0.popHi[0]+v0.popHi[1]+.5}),await g(10),X0.push({name:"poppyLo",list:await yt.build(e,ee,we(!1),"poppy-flowers-mid",1,r,()=>g()),kind:"lo",from:v0.popHi[0]-.5,near:v0.popLo[0]+v0.popLo[1]+.5}),await p(),v=Date.now();const oe=[["iPos",3],["iA",4],["iC",4]],ge=de(oe,pe.hi),ae=de(oe,pe.lo),g0=o.random(303);let p0=0;for(let d=-100;d<68;d++){for(let M=-112;M<122;M++){const P=M+.5,W=d+.5,I=t.outsideDist(P,W);if(I>14)continue;const s0=m0(P,W),j=s0[1],V=s0[2],t0=s0[3],d0=t.sstep(.35,.75,t.fbm(P*.045+2.3,W*.045-7.7,2))*j,h0=.25+.5*j*t.vnoise(P*.07+3,W*.07),Y=(5.2+2.4*j)*t.sstep(14,3,I)*(.55+.45*t.sstep(.15,.9,V))*(.8+.4*t.vnoise(P*.13,W*.13)),u0=I<=2,S0=S(u0?Y:Y/3,g0);for(let C0=0;C0<S0;C0++){const _0=M+g0(),z0=d+g0();if(y(_0,z0)||f(_0,z0)||z(_0,z0)){g0(),g0(),g0(),g0(),g0(),g0();continue}const R0=j,U0=V<2.5?m0(_0,z0)[2]:V,Q0=t.lerp(.26+.22*g0(),.45+.42*g0(),R0)*(.35+.65*t.sstep(.1,1.1,U0))*(1-.35*t0),J0=(.006+.004*g0())*(1+.3*R0),vt=t.clamp01(h0+.25*(g0()-.5)),xt=t.clamp01(d0+.2*(g0()-.5)),We=g0()<.25+.6*R0?1:0,De=[_0,G(_0,z0)-.01,z0,Q0,J0,g0()*pt,R0,g0()*91.7,vt,xt,We];u0?(ge.push(De),p0++%3===0&&ae.push(De)):ae.push(De)}}await g()}const ne=ge.count,io={value:[i.slopeLush,i.slope,i.meadowGreen,i.meadowStraw,i.meadowLilac,t.lin3("#b8a98a")].map(m)},Ue=d=>rt(e,o,{uniforms:{uLdLod:q0.grassLod,uLdHi:{value:d?1:0},uLdGP:io},vertexShader:js,fragmentShader:$s,side:e.DoubleSide}),q=o.random(304),W0=sa(e,!0,q),b0=sa(e,!1,q);X0.push({name:"grassHi",list:await ge.build(e,W0,Ue(!0),"poppy-grass-near",1.2,r,()=>g()),kind:"hi",near:v0.grassHi[0]+v0.grassHi[1]+.5}),await g(10),X0.push({name:"grassLo",list:await ae.build(e,b0,Ue(!1),"poppy-grass-mid",1.2,r,()=>g()),kind:"lo",from:v0.grassHi[0]-.5,near:v0.grassLo[0]+v0.grassLo[1]+.5}),await p(),v=Date.now();const N0=de([["iPos",3],["iA",4],["iB",4],["iCol",3]],pe.lo),mt=o.random(404),co=[t.lin3("#d9bd2e"),t.lin3("#e6e2d6"),t.lin3("#3d5fc4"),t.lin3("#9a8cc0")],se=[.011,.018,.015,.017];for(let d=-120;d<90;d++){for(let M=-118;M<128;M++){const P=t.outsideDist(M+.5,d+.5);if(P>20)continue;const W=m0(M+.5,d+.5)[1],I=M-x[0],s0=d-x[2],j=S((.2+.3*W)*(1+1.5*Math.exp(-(I*I+s0*s0)/500))*t.sstep(20,4,P)*(.5+t.vnoise(M*.11,d*.11)),mt);for(let V=0;V<j;V++){const t0=M+mt(),d0=d+mt();if(y(t0,d0)||f(t0,d0)||z(t0,d0))continue;const h0=mt(),Y=W>.5?h0<.45?1:h0<.7?3:h0<.85?0:2:h0<.6?0:h0<.85?1:2,u0=N(co[Y],mt,.12);N0.push([t0,G(t0,d0)-.01,d0,.2+mt()*(.22+.32*W),se[Y]*(.8+.45*mt()),mt()*pt,Y,mt()*61.3,-.25+mt()*.6,0,0,u0[0],u0[1],u0[2]])}}await g()}const lo=N0.count,uo=rt(e,o,{uniforms:{uLdFade:q0.flower},vertexShader:Ks,fragmentShader:Ys,side:e.DoubleSide});X0.push({name:"flowers",list:await N0.build(e,ks(e),uo,"poppy-wildflowers",.8,r,()=>g()),kind:"one",near:v0.flower[0]+v0.flower[1]+7}),await p(),v=Date.now();const be=de([["iPos",3],["iA",4],["iCol",3]],pe.far);for(let d=-280;d<130;d+=1.5){for(let M=-280;M<45;M+=1.5){const P=M+.75,W=d+.75,I=m0(P,W)[0];if(I<.04)continue;const s0=Math.hypot(P-x[0],W-x[2]),j=S(I*2/(1+s0/90),x0);for(let V=0;V<j;V++){const t0=M+x0()*1.5,d0=d+x0()*1.5,h0=(.3+x0()*.22)*(1+Math.max(0,s0-40)/75),Y=t.mul3(N(Z0[x0()*Z0.length|0],x0,.15),.85+x0()*.2);be.push([t0,G(t0,d0)+.28+x0()*.22,d0,h0,h0*(.42+x0()*.26),(x0()-.5)*1.2,x0()*4|0,Y[0],Y[1],Y[2]])}}await g()}const po=be.count,fo=rt(e,o,{uniforms:{uLdDab:q0.dab},vertexShader:Zs,fragmentShader:Xs,side:e.DoubleSide});X0.push({name:"dabs",list:await be.build(e,Rs(e),fo,"poppy-far-dabs",2,r,()=>g()),kind:"far",from:v0.dab[0]-.5,near:v0.dab[3]+10}),await p(),v=Date.now();const nt=Hs(e),Me=(d,M,P,W,I,s0)=>{const j=o.random(I),V=new e.InstancedBufferGeometry;V.index=nt.index,V.setAttribute("position",nt.attributes.position);const t0=new Float32Array(d*4),d0=new Float32Array(d*4),h0=new Float32Array(d*3);for(let S0=0;S0<d;S0++){const C0=M(j);t0.set([C0[0],C0[1],C0[2],j()*50],S0*4),d0.set([j(),j(),j(),j()],S0*4);const _0=N(Z0[j()*Z0.length|0],j,.16);h0.set(_0,S0*3)}V.setAttribute("iH",new e.InstancedBufferAttribute(t0,4)),V.setAttribute("iR",new e.InstancedBufferAttribute(d0,4)),V.setAttribute("iCol",new e.InstancedBufferAttribute(h0,3)),V.instanceCount=d;const Y=rt(e,o,{uniforms:{uLdPM:{value:new e.Vector4(P,-1,W,0)},uLdPO:{value:new e.Vector3(0,-50,0)}},vertexShader:Qs,fragmentShader:Js,side:e.DoubleSide}),u0=new e.Mesh(V,Y);return u0.name=s0,u0.frustumCulled=!1,u0.visible=P===2,r.add(u0),u0},Se=d=>{for(let M=0;M<40;M++){const P=t.lerp(-46,14,d()),W=t.lerp(-60,14,d()),I=m0(P,W);if(d()<I[0])return[P,I[4]+.42,W]}return[-10,w(-10,-10)+.42,-10]},Ut=d=>{for(let M=0;M<40;M++){const P=d()*pt,W=4+28*Math.sqrt(d()),I=x[0]-6+Math.sin(P)*W,s0=x[2]-14+Math.cos(P)*W*1.3,j=m0(I,s0);if(d()<.25+j[0])return[I,j[4],s0]}return[t.LIE_SPOT[0],w(t.LIE_SPOT[0],t.LIE_SPOT[1]),t.LIE_SPOT[1]]},re=Me(1400,Se,0,.042,505,"poppy-gust-petals"),Vt=Me(220,()=>[0,0,0],1,.036,506,"poppy-meeting-petals");Me(160,Ut,2,.034,507,"poppy-drifting-petals"),await g(10);const qt=t.BUTTERFLY_HOMES,ct=qt.length,c0=Bs(e),st=o.random(606),Tt=qt.map(()=>({ph:st()*pt,sp:.7+.5*st(),rx:2.5+3*st(),rz:2+3*st(),hy:.5+.5*st(),sc:.85+.35*st()})),Ft=new Float32Array(ct*2);Tt.forEach((d,M)=>{Ft[M*2]=d.ph*3,Ft[M*2+1]=15+8*st()}),c0.setAttribute("iF",new e.InstancedBufferAttribute(Ft,2));const lt=rt(e,o,{vertexShader:tr,fragmentShader:er,side:e.DoubleSide}),Pt=new e.InstancedMesh(c0,lt,ct);Pt.name="poppy-butterflies",Pt.frustumCulled=!1,r.add(Pt);const Le=new e.Matrix4,Ve=new e.Quaternion,Ae=new e.Euler,Ne=new e.Vector3,Ct=new e.Vector3,ie=(d,M,P)=>{const W=P*.31*d.sp+d.ph,I=P*.47*d.sp+d.ph*1.7,s0=M[0]+Math.sin(W)*d.rx+Math.sin(I*2.3)*.6,j=M[1]+Math.cos(W*.8)*d.rz+Math.cos(I*1.9)*.5,V=w(s0,j)+d.hy+.35*Math.sin(I*1.6)+.12*Math.sin(P*5.1+d.ph);return[s0,V,j]},ce=d=>{for(let M=0;M<ct;M++){const P=Tt[M],W=ie(P,qt[M],d),I=ie(P,qt[M],d+.05),s0=Math.atan2(-(I[0]-W[0]),-(I[2]-W[2]));Ae.set(.25*Math.sin(d*3+P.ph),s0,.2*Math.sin(d*2.2+P.ph),"YXZ"),Le.compose(Ct.set(W[0],W[1],W[2]),Ve.setFromEuler(Ae),Ne.set(P.sc,P.sc,P.sc)),Pt.setMatrixAt(M,Le)}Pt.instanceMatrix.needsUpdate=!0};ce(0);const gt=t.gustFocusAt(3);l.anchors.gust=gt;const _e=d=>{const M=d-l.events.gust;return M>=0&&M<=t.GUST_PETALS?M:null},Fe=[{id:"poppy-gust",label:"吹起一阵夏风",position:[-12,3.5,-22],focus:()=>gt.slice(),run(){return l.events.gust=l.state.clock,"一阵风从坡顶压下来，整面罂粟一层层伏倒又扬起，千百片花瓣被卷上天空，云影也跟着跑了起来。"}}],qe=d=>{const M=Number(d);return Number.isFinite(M)?Math.max(-1,Math.min(1,M)):0},je=d=>{const M=d&&d.player&&d.player.position,P=M&&M.length>=3?[Number(M[0]),Number(M[1]),Number(M[2])]:null;return P&&P.every(Number.isFinite)?P:null},mo=(d,M,P)=>d?[t.lerp(d[0],M[0],P),t.lerp(d[1],M[1],P),t.lerp(d[2],M[2],P)]:M,ht=t.LIE_SPOT,bt=w(ht[0],ht[1]),$e=[{id:"poppy-lie",label:"躺进罂粟花丛",radius:2.4,position:(d=>d.map(M=>+M.toFixed(2)))([ht[0],bt+.5,ht[1]]),use(d){const M=je(d);let P=0,W=0,I=1;const s0=t.yawTo([ht[0],0,ht[1]],[-20,0,-30]);return{hint:"躺在花里看云 · S 坐起来 · W 躺下 · F 起身",update(j,V){const t0=me(j);P+=t0;const d0=qe(V&&V.forward);d0>.4?I=1:d0<-.4&&(I=0),W+=(I-W)*(1-Math.exp(-t0*(P<1?1.2:2)));const h0=t.ease(W),Y=[ht[0],bt+t.lerp(.86,.3,h0)+.004*Math.sin(P*1.1),ht[1]];return{eye:mo(M,Y,t.sstep(0,.9,P)),yaw:s0,pitch:t.lerp(-.12,1.05,h0)}},exit(){return{feet:[ht[0]+.9,ht[1]+.4]}}}}}];for(const d of X0)for(const M of d.list){const P=M.mesh.geometry.boundingBox;M.y0=P.min.y,M.y1=P.max.y}const Gt=(d,M,P)=>{for(const W of X0)for(const I of W.list){const s0=M<I.y0?I.y0-M:M>I.y1?M-I.y1:0,j=Math.max(Math.abs(M-I.y0),Math.abs(M-I.y1)),V=Gs(I,d,P);let d0=Math.sqrt(V*V+s0*s0)<W.near;if(d0&&(W.kind==="lo"||W.kind==="far")){const h0=Is(I,d,P);d0=Math.sqrt(h0*h0+j*j)>W.from}I.mesh.visible=d0}};Gt(x[0],x[1],x[2]);const Ce=(d=t.VIEW_POS,M=t.VIEW_TARGET,P=t.VIEW_FOV,W=16/9)=>{const I=new e.PerspectiveCamera(P,W,.1,3e3);I.position.set(d[0],d[1],d[2]),I.lookAt(M[0],M[1],M[2]),I.updateMatrixWorld(!0);const s0=new e.Frustum().setFromProjectionMatrix(new e.Matrix4().multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse));Gt(d[0],d[1],d[2]);const j={poppyHi:Y=>Y<v0.popHi[0]+v0.popHi[1]/2,poppyLo:Y=>Y>=v0.popHi[0]+v0.popHi[1]/2&&Y<v0.popLo[0]+v0.popLo[1]/2,grassHi:Y=>Y<v0.grassHi[0]+v0.grassHi[1]/2,grassLo:Y=>Y>=v0.grassHi[0]+v0.grassHi[1]/2&&Y<v0.grassLo[0]+v0.grassLo[1]/2,flowers:Y=>Y<v0.flower[0]+v0.flower[1]/2+3,dabs:Y=>Y>v0.dab[0]+v0.dab[1]/2&&Y<(v0.dab[2]+v0.dab[3])/2},V={draws:1,tris:V0.terrain,submitted:V0.terrain,sets:{}},t0=new e.Sphere(new e.Vector3,.6);for(const Y of X0){let u0=0,S0=0,C0=0;for(const _0 of Y.list){if(!_0.mesh.visible||!s0.intersectsBox(_0.mesh.geometry.boundingBox))continue;u0++,C0+=_0.n*_0.tris;const z0=_0.mesh.geometry.attributes.iPos.array;let R0=0;for(let U0=0;U0<z0.length;U0+=3){const Q0=z0[U0]-d[0],J0=z0[U0+1]-d[1],vt=z0[U0+2]-d[2],xt=Math.sqrt(Q0*Q0+J0*J0+vt*vt);j[Y.name](xt)&&(t0.center.set(z0[U0],z0[U0+1]+.3,z0[U0+2]),s0.intersectsSphere(t0)&&R0++)}S0+=R0*_0.tris}V.sets[Y.name]={draws:u0,tris:S0,submitted:C0},V.draws+=u0,V.tris+=S0,V.submitted+=C0}const d0=nt.index.count/3,h0=c0.index.count/3;return V.tris+=160*d0,V.draws+=2,V.sets.petals={idle:160*d0,gust:1400*d0,burst:220*d0},V.sets.butterflies=ct*h0,V.tris+=ct*h0,Gt(x[0],x[1],x[2]),V};r.userData.ldBudget=Ce;let ze=null;const It=(d,M)=>t.heightAt(d,M),Oe={poppies:xe,grassClumps:ne,wildflowers:lo,farDabs:po,petals:1780,butterflies:ct,terrainTris:V0.terrain,chunks:X0.reduce((d,M)=>d+M.list.length,0),pathLength:+u.len.toFixed(1)};return{group:r,heightAt:It,actions:Fe,interactables:$e,blockers:[],hazards:[],details:[],stats:Oe,budget:Ce,update(d,M,P){const W=Number.isFinite(d)?d:0,I=P&&P.position;I&&Number.isFinite(I.x)&&Number.isFinite(I.y)&&Number.isFinite(I.z)?Gt(I.x,I.y,I.z):Gt(x[0],x[1],x[2]);const s0=_e(W),j=t.gustFocusAt(s0===null?3:s0);gt[0]=j[0],gt[1]=j[1],gt[2]=j[2],l.anchors.gust=gt,re.visible=s0!==null,re.material.uniforms.uLdPM.value.y=s0===null?-1:s0;const V=l.events.echo,t0=W-V-(u.ECHO_WALK+t.ECHO.burstAt);if(Number.isFinite(t0)&&t0>0&&t0<t.ECHO.burstLen){if(ze!==V){const d0=l.anchors.upper,h0=d0&&d0.length>=3&&d0.every(Number.isFinite)?d0:(()=>{const Y=u.pathAt(u.S_LOW);return[Y[0],Y[1]+1.15,Y[2]]})();Vt.material.uniforms.uLdPO.value.set(h0[0],h0[1],h0[2]),ze=V}Vt.visible=!0,Vt.material.uniforms.uLdPM.value.y=t0}else Vt.visible=!1;ce(W)},setEntrance(){},setExploring(){},dispose(){Ia(r,[nt,Ee,ee,W0,b0,w0])}}}const Bt={leafDensity:1.3,leafSway:.09,coreSway:.05,cloth:.055,leafTrans:.42,leafSpec:.07,farWoods:150,echoDither:!0},L0=Math.PI*2,At=()=>Date.now(),ra=o=>(o=(o+Math.PI)%L0,o<0&&(o+=L0),o-Math.PI),to=(o,e)=>{if(e<=o[0][0])return o[0][1];for(let t=1;t<o.length;t++)if(e<=o[t][0]){const[l,u]=o[t-1],[r,w]=o[t],i=(e-l)/(r-l);return u+(w-u)*i*i*(3-2*i)}return o[o.length-1][1]};function Rt(o){const e=[],t=[],l=[],u=[],r=[];let w=0;const i=new o.Vector3,p=new o.Vector3,v=new o.Vector3,g=new o.Matrix3;return{add(m,S,N,y){m.attributes.normal||m.computeVertexNormals();const f=m.attributes.position,b=m.attributes.normal;S&&g.getNormalMatrix(S);for(let x=0;x<f.count;x++){v.fromBufferAttribute(f,x),i.copy(v),S&&i.applyMatrix4(S),p.fromBufferAttribute(b,x),S&&p.applyMatrix3(g),p.lengthSq()>1e-12||p.set(0,1,0),p.normalize(),e.push(i.x,i.y,i.z),t.push(p.x,p.y,p.z);const D=typeof N=="function"?N(v,i,p,x):N;l.push(D[0],D[1],D[2]);const z=typeof y=="function"?y(v,i,p,x):y;u.push(z[0],z[1],z[2],z[3])}if(m.index){const x=m.index;for(let D=0;D<x.count;D++)r.push(w+x.getX(D))}else for(let x=0;x<f.count;x++)r.push(w+x);w+=f.count,m.dispose()},get vertices(){return w},get triangles(){return r.length/3},build(){const m=new o.BufferGeometry;return m.setAttribute("position",new o.Float32BufferAttribute(e,3)),m.setAttribute("normal",new o.Float32BufferAttribute(t,3)),m.setAttribute("aCol",new o.Float32BufferAttribute(l,3)),m.setAttribute("aMat",new o.Float32BufferAttribute(u,4)),m.setIndex(w>65e3?new o.Uint32BufferAttribute(r,1):new o.Uint16BufferAttribute(r,1)),m.computeBoundingSphere(),m}}}function ot(o,e,t,l,u=!0){const r=u?e:e+1,w=new Float32Array(r*(t+1)*3),i=new Float32Array(r*(t+1)*2);let p=0;for(let m=0;m<=t;m++)for(let S=0;S<r;S++){const N=l(S/e,m/t);w[p*3]=N[0],w[p*3+1]=N[1],w[p*3+2]=N[2],i[p*2]=S/e,i[p*2+1]=m/t,p++}const v=[];for(let m=0;m<t;m++)for(let S=0;S<e;S++){const N=u?(S+1)%r:S+1,y=m*r+S,f=m*r+N,b=(m+1)*r+S,x=(m+1)*r+N;v.push(y,f,b,f,x,b)}const g=new o.BufferGeometry;return g.setAttribute("position",new o.BufferAttribute(w,3)),g.setAttribute("uv",new o.BufferAttribute(i,2)),g.setIndex(v),g.computeVertexNormals(),g}function I0(o,e,t,l,u,r=6,w=!0){const i=new o.Vector3(e[0],e[1],e[2]),p=new o.Vector3(t[0]-e[0],t[1]-e[1],t[2]-e[2]),v=Math.max(1e-4,p.length()),g=new o.CylinderGeometry(u,l,v,r,1,w);return g.translate(0,v/2,0),g.applyQuaternion(new o.Quaternion().setFromUnitVectors(new o.Vector3(0,1,0),p.normalize())),g.translate(i.x,i.y,i.z),g}function Ea(o,e,t){const l=[],u=new o.Vector3,r=new o.Vector3,w=new o.Vector3,i=new o.Vector3,p=new o.Vector3,v=new o.Vector3(...t);for(const[m,S,N]of e){u.set(...m),r.set(...S),w.set(...N),i.subVectors(r,u),p.subVectors(w,u),i.cross(p);const y=u.clone().add(r).add(w).multiplyScalar(1/3).sub(v);i.dot(y)<0?l.push(...m,...N,...S):l.push(...m,...S,...N)}const g=new o.BufferGeometry;return g.setAttribute("position",new o.Float32BufferAttribute(l,3)),g.computeVertexNormals(),g}function _o(o,e,t,l){const u=e/2,r=t/2,w=Math.max(0,(e-t)/2),i=[-u,0,r],p=[u,0,r],v=[u,0,-r],g=[-u,0,-r],m=[-w,l,0],S=[w,l,0];return Ea(o,[[i,p,S],[i,S,m],[v,g,m],[v,m,S],[g,i,m],[p,v,S],[i,g,v],[i,v,p]],[0,l*.3,0])}function ia(o,e,t,l){const u=e/2,r=t/2,w=[-u,0,r],i=[u,0,r],p=[u,0,-r],v=[-u,0,-r],g=[-u,l,0],m=[u,l,0];return Ea(o,[[w,i,m],[w,m,g],[p,v,g],[p,g,m],[v,w,g],[i,p,m],[w,v,p],[w,p,i]],[0,l*.3,0])}async function ar(o,e,t){const r=new Uint8Array(4194304);for(let y=0;y<1024*1024*4;y+=4)r[y]=140,r[y+2]=128,r[y+3]=255;let w=At();const i=async()=>{At()-w>12&&(await t(),w=At())},p=[new Float32Array(258),new Float32Array(258)];for(let y=0;y<=257;y++){const f=Math.min(1,y/256);p[0][y]=Math.pow(Math.sin(Math.PI*Math.pow(f,.85)),.95),p[1][y]=Math.pow(Math.sin(Math.PI*Math.pow(f,.62)),.7)}await t(),w=At();const v=(y,f,b,x,D,z)=>{if(y<0||f<0||y>=1024||f>=1024||z<=0)return;const A=(f*1024+y)*4;r[A]=r[A]+(b-r[A])*z,r[A+2]=r[A+2]+(D-r[A+2])*z;const B=Math.max(r[A+1],x*z);r[A+1]=B},g=(y,f,b,x,D,z,A)=>{const B=Math.floor(Math.min(b,D)-A-1),e0=Math.ceil(Math.max(b,D)+A+1),w0=Math.floor(Math.min(x,z)-A-1),$=Math.ceil(Math.max(x,z)+A+1),m0=D-b,G=z-x,n0=m0*m0+G*G||1;for(let i0=Math.max(0,w0);i0<=Math.min(511,$);i0++)for(let M0=Math.max(0,B);M0<=Math.min(511,e0);M0++){const O=Math.max(0,Math.min(1,((M0-b)*m0+(i0-x)*G)/n0)),Q=M0-b-m0*O,J=i0-x-G*O,T=Math.sqrt(Q*Q+J*J),K=A*(1-.55*O),F0=Math.max(0,Math.min(1,K-T+.5));F0>0&&v(y+M0,f+i0,52,255,90,F0)}},m=(y,f,b,x,D,z,A,B,e0,w0)=>{const $=Math.cos(D),m0=Math.sin(D),G=b+$*z,n0=x+m0*z,i0=Math.floor(Math.min(b,G)-A-2),M0=Math.ceil(Math.max(b,G)+A+2),O=Math.floor(Math.min(x,n0)-A-2),Q=Math.ceil(Math.max(x,n0)+A+2),J=p[w0?1:0],T=A+1;for(let K=Math.max(0,O);K<=Math.min(511,Q);K++)for(let F0=Math.max(0,i0);F0<=Math.min(511,M0);F0++){const Y0=F0-b,ft=K-x,$0=(Y0*$+ft*m0)/z,E0=-Y0*m0+ft*$;if($0<=0||$0>=1||E0>T||E0<-T)continue;const V0=A*J[$0*256|0],q0=V0-Math.abs(E0),X0=Math.max(0,Math.min(1,q0+.5))*Math.max(0,Math.min(1,Math.min($0,1-$0)*z+.5));if(X0<=0)continue;const k0=V0>.01?Math.abs(E0)/V0:1,Et=1-.32*Math.max(0,1-E0*E0*.45)*(1-$0*.6),yt=($0*7+k0*2.2)%1,x0=1-.08*(1-Math.abs(yt*2-1))*(1-k0),Z0=B*(.7+.3*(1-k0*k0))*Et*x0*(.88+.12*$0);v(y+F0,f+K,Math.min(255,Z0*255),255,e0*255,X0)}},S=[{n:34,len:[80,122],wid:[.34,.42],rad:[.38,.4],round:!1},{n:64,len:[34,50],wid:[.5,.58],rad:[.27,.43],round:!0},{n:17,len:[56,86],wid:[.32,.4],rad:[.4,.42],round:!1},{n:84,len:[32,50],wid:[.42,.5],rad:[.41,.41],round:!1}];for(let y=0;y<4;y++){const f=S[y],b=y%2*512,x=(y>>1)*512,D=512/2,z=512/2,A=[];let B=0;for(let $=0;$<f.n&&!(++B>f.n*30);$++){const m0=e()*L0,G=Math.sqrt(e());let n0=D+Math.cos(m0)*G*f.rad[0]*512,i0=z+Math.sin(m0)*G*f.rad[1]*512;const M0=f.len[0]+e()*(f.len[1]-f.len[0]),O=Math.atan2(i0-z*.75,n0-D)+(e()-.5)*1.1,Q=Math.max(M0*.2+6,Math.min(512-M0*.2-6,n0-Math.cos(O)*M0*.45)),J=Math.max(M0*.2+6,Math.min(512-M0*.2-6,i0-Math.sin(O)*M0*.45)),T=Q+Math.cos(O)*M0,K=J+Math.sin(O)*M0;if(T<3||K<3||T>509||K>509){$--;continue}A.push([Q,J,O,M0,M0*(f.wid[0]+e()*(f.wid[1]-f.wid[0])),.55+e()*.45,e(),e()])}const e0=D+(e()-.5)*20;y!==3&&g(b,x,e0,14,D,z*.9,y===2?4.2:3.2);for(const $ of A)(y===2||e()<.45)&&(g(b,x,D+($[0]-D)*.35,z*.9+($[1]-z*.9)*.35,$[0],$[1],1.6),await i());A.sort(($,m0)=>$[7]-m0[7]);for(const $ of A)m(b,x,$[0],$[1],$[2],$[3],$[4],$[5],$[6],f.round),await i()}const N=new o.DataTexture(r,1024,1024,o.RGBAFormat,o.UnsignedByteType);return N.generateMipmaps=!0,N.minFilter=o.LinearMipmapLinearFilter,N.magFilter=o.LinearFilter,N.wrapS=N.wrapT=o.ClampToEdgeWrapping,N.anisotropy=4,N.colorSpace=o.NoColorSpace,N.needsUpdate=!0,N}async function nr(o,e,t){const r=new Float32Array(589824),w=f=>{const b=parseInt(f.slice(1),16);return[(b>>16&255)/255,(b>>8&255)/255,(b&255)/255]},i=w("#d8cfbd");for(let f=0;f<512*384;f++)r[f*3]=i[0],r[f*3+1]=i[1],r[f*3+2]=i[2];const p=(f,b,x,D,z,A,B)=>{const e0=Math.cos(z),w0=Math.sin(z),$=Math.max(x,D)+1;for(let m0=Math.max(0,Math.floor(b-$));m0<=Math.min(383,Math.ceil(b+$));m0++)for(let G=Math.max(0,Math.floor(f-$));G<=Math.min(511,Math.ceil(f+$));G++){const n0=G-f,i0=m0-b,M0=(n0*e0+i0*w0)/x,O=(-n0*w0+i0*e0)/D,Q=M0*M0+O*O;if(Q>=1)continue;const J=.75+.25*Math.sin(O*9+f*.37),T=B*Math.min(1,(1-Q)*3)*J,K=(m0*512+G)*3;r[K]+=(A[0]-r[K])*T,r[K+1]+=(A[1]-r[K+1])*T,r[K+2]+=(A[2]-r[K+2])*T}},v=(f,b)=>f.map(x=>Math.max(0,Math.min(1,x+(e()-.5)*b)));let g=At();const m=async()=>{At()-g>12&&(await t(),g=At())},S=384*.56;for(let f=0;f<230;f++){(f&15)===0&&await m();const b=S+e()*(384-S);p(e()*512*.9,b,16+e()*14,7+e()*5,-.3+e()*.2,v(w(b>384*.8?"#6f97c8":"#9cb8cf"),.08),.7)}await t();for(let f=0;f<260;f++){(f&15)===0&&await m();const b=S+20+e()*(384-S-30),x=.86+e()*.1;p(e()*512*.9,b,12+e()*16,6+e()*6,-.4+e()*.3,[x,x-.02,x-.06],e()<.3?.4:.75)}await t();for(let f=0;f<90;f++){(f&15)===0&&await m();const b=e()*512*.9;p(b,S+e()*10,9+e()*9,6+e()*6,0,v(w("#3c5236"),.06),.9)}for(let f=0;f<70;f++)(f&15)===0&&await m(),p(512*.3+(e()-.5)*50,S+12+e()*60,8+e()*6,7+e()*5,0,v(w(e()<.7?"#2f4228":"#5a6a3a"),.05),.92);p(512*.82,S+4,10,6,0,w("#c98a80"),.9),await t();for(let f=0;f<520;f++){(f&15)===0&&await m();const b=e()*S,x=e()*512*.9,D=x<512*(.62-(1-b/S)*.1)-(S-b)*.35;p(x,b,8+e()*9,3+e()*4,-.2+e()*.2,v(w(D?"#6f8a3c":"#a39f8a"),.08),.8)}await t();for(let f=0;f<260;f++){(f&15)===0&&await m();const b=e()*S*.95,x=e()*512*(.62-(1-b/S)*.1)-(S-b)*.35,D=1.5+(1-b/S)*5;p(x,b,D*(.8+e()*.6),D*(.6+e()*.5),e()*3,v(w("#d83a20"),.1),.95)}p(512*.72,384*.2,6,26,.05,w("#5d6283"),.95),p(512*.72,384*.29,5,7,0,w("#2b2b33"),.95),p(512*.68,384*.27,13,9,-.4,w("#3f6fb8"),.95),p(512*.6,384*.18,5,8,0,w("#e2dccb"),.9),p(512*.2,S-2,2.5,8,0,w("#2b2b33"),.95),p(512*.18,S-4,2,5,0,w("#d8d0c0"),.9),await t(),await m();for(let f=0;f<384;f++)for(let b=Math.floor(512*.9);b<512;b++){const x=(f*512+b)*3,D=Math.min(1,(b-512*.9)/10)*.9;for(let z=0;z<3;z++)r[x+z]+=(i[z]-r[x+z])*D}for(let f=0;f<6;f++){const b=e()*384;for(let x=Math.floor(512*.9);x<508;x++){const D=Math.round(b+(x-460.8)*(e()-.5)*.2);if(D>=0&&D<384){const z=(D*512+x)*3;for(let A=0;A<3;A++)r[z+A]*=.7}}}await t();const N=new Uint8Array(512*384*4);for(let f=0;f<384;f++){for(let b=0;b<512;b++){const x=f*512+b,D=255*(.97+.03*(b&1^f&1)),z=r[x*3]*D,A=r[x*3+1]*D,B=r[x*3+2]*D;N[x*4]=z<0?0:z>255?255:z,N[x*4+1]=A<0?0:A>255?255:A,N[x*4+2]=B<0?0:B>255?255:B,N[x*4+3]=255}(f&31)===31&&await m()}const y=new o.DataTexture(N,512,384,o.RGBAFormat,o.UnsignedByteType);return y.colorSpace=o.SRGBColorSpace,y.generateMipmaps=!0,y.minFilter=o.LinearMipmapLinearFilter,y.magFilter=o.LinearFilter,y.anisotropy=4,y.needsUpdate=!0,y}const sr=o=>`
attribute vec3 aCol;
attribute vec4 aMat;
uniform float uFgWind;
varying vec3 vFgW;
varying vec3 vFgN;
varying vec3 vFgC;
varying vec4 vFgM;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  float wk = aMat.z * uFgWind;
  if (wk > 0.001) {
    vec2 b = cmWindBend(w.xz);
    float ph = dot(w.xyz, vec3(3.1, 1.7, 2.3));
    float fl = sin(uTime * 4.7 + ph * 2.0) * 0.6 + sin(uTime * 7.9 + ph * 3.1) * 0.4;
    vec2 d = b * wk * ${o(Bt.cloth)} * (1.0 + 0.35 * fl);
    float dl = length(d);
    d *= min(1.0, 0.5 / max(dl, 0.0001));
    w.xz += d;
    w.y += 0.22 * length(d) * (0.6 + 0.4 * fl);
  }
  vFgW = w.xyz;
  vFgN = normalize(mat3(modelMatrix) * normal);
  vFgC = aCol;
  vFgM = aMat;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,rr=`
uniform float uFgFade;
uniform float uFgDither;
varying vec3 vFgW;
varying vec3 vFgN;
varying vec3 vFgC;
varying vec4 vFgM;
float fgIgn(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}
void main() {
  if (uFgDither > 0.5 && uFgFade < 0.999) {
    if (fgIgn(floor(gl_FragCoord.xy)) >= clamp(uFgFade, 0.0, 1.0)) discard;
  }
  vec3 N = normalize(vFgN);
  if (!gl_FrontFacing) N = -N;
  vec3 p = vFgW;
  vec3 V = normalize(cameraPosition - p);
  vec3 alb = clamp(vFgC, vec3(0.0), vec3(1.0));
  float ao = clamp(vFgM.x, 0.0, 1.0);
  float rough = clamp(vFgM.y, 0.04, 1.0);
  float ty = floor(vFgM.w + 0.5);
  float spec = 0.04;
  float trans = 0.0;
  float gloss = 0.0;
  if (ty < 0.5) {
    float wv = cmNoise(p.xz * 61.0 + p.y * 53.0) * 0.5 + cmNoise(vec2(p.x + p.z, p.y) * 23.0) * 0.5;
    alb *= 0.93 + 0.12 * wv;
    spec = 0.03; trans = 0.06;
  } else if (ty < 1.5) {
    spec = 0.07; trans = 0.22; rough = 0.55;
  } else if (ty < 2.5) {
    float f = cmFbm(vec2((p.x + p.z) * 5.0 + 2.0 * cmNoise(p.xz * 2.0), p.y * 1.1));
    float furrow = smoothstep(0.35, 0.68, cmNoise(vec2((p.x - p.z) * 11.0, p.y * 0.9)));
    alb *= 0.6 + 0.7 * f;
    alb *= 1.0 - 0.45 * furrow;
    float moss = smoothstep(0.52, 0.8, cmFbm(p.xz * 1.3 + p.y * 0.7)) * clamp(0.6 - dot(N, ltSunDir()), 0.0, 1.0);
    alb = mix(alb, vec3(0.06, 0.08, 0.03), moss * 0.55);
    ao *= 0.75 + 0.25 * (1.0 - furrow);
    spec = 0.02; rough = 0.95;
  } else if (ty < 3.5) {
    float st = cmFbm(p.xy * 0.9 + p.z * 0.7 + vec2(3.1, 1.7));
    alb *= 0.9 + 0.18 * st;
    alb *= 1.0 - 0.08 * smoothstep(0.5, 0.9, cmNoise(vec2((p.x + p.z) * 3.0, p.y * 0.35)));
    spec = 0.02; rough = 0.92;
  } else if (ty < 4.5) {
    float cy = p.y / 0.16;
    float row = floor(cy);
    float along = (abs(N.x) > abs(N.z) ? p.z : p.x) / 0.21 + 0.5 * mod(row, 2.0);
    float col = floor(along);
    float fy = fract(cy);
    float fa = fract(along);
    float th = cmHash12(vec2(row, col));
    float aa = clamp(1.0 - fwidth(cy) * 1.6, 0.0, 1.0);
    float shade = mix(0.7, 1.0, smoothstep(0.0, 0.4, fy)) * mix(0.84, 1.0, smoothstep(0.0, 0.1, min(fa, 1.0 - fa)));
    alb *= mix(0.92, (0.84 + 0.28 * th) * shade, aa);
    float lich = smoothstep(0.6, 0.86, cmFbm(p.xz * 0.9 + p.y));
    alb = mix(alb, vec3(0.30, 0.26, 0.12), lich * 0.3);
    ao *= mix(1.0, 0.85 + 0.15 * smoothstep(0.0, 0.4, fy), aa);
    spec = 0.05; rough = 0.72;
  } else if (ty < 5.5) {
    float n1 = cmNoise(vec2((p.x + p.z) * 14.0, p.y * 2.4));
    float n2 = cmNoise(vec2((p.x - p.z) * 15.0, p.y * 2.1 + 7.0));
    float n3 = cmNoise(p.xz * 3.0 + p.y * 2.0);
    alb *= 0.7 + 0.42 * mix(n1, n2, 0.5) + 0.1 * n3;
    alb = mix(alb, vec3(0.20, 0.19, 0.20), smoothstep(0.45, 0.95, N.y) * 0.45 * cmFbm(p.xz * 0.6));
    ao *= 0.8 + 0.2 * n1;
    spec = 0.02; trans = 0.12; rough = 0.97;
  } else if (ty < 6.5) {
    float g = cmNoise(vec2(p.y * 2.0 + (p.x + p.z) * 0.5, (p.x - p.z) * 30.0));
    alb *= 0.8 + 0.35 * g;
    spec = 0.04; rough = 0.7;
  } else if (ty < 7.5) {
    float cy = p.y / 0.22;
    float row = floor(cy);
    float along = (abs(N.x) > abs(N.z) ? p.z : p.x) / 0.38 + 0.5 * mod(row, 2.0) + 0.3 * cmHash12(vec2(row, 3.0));
    float col = floor(along);
    float m = smoothstep(0.0, 0.09, min(min(fract(cy), 1.0 - fract(cy)), min(fract(along), 1.0 - fract(along)) * 1.6));
    float aa = clamp(1.0 - fwidth(cy) * 1.6, 0.0, 1.0);
    if (N.y > 0.7) m = 1.0;
    float sv = 0.8 + 0.36 * cmHash12(vec2(row * 1.3, col * 0.7));
    alb *= mix(1.0, mix(1.12, sv, m), aa) * (0.9 + 0.15 * cmNoise(p.xz * 4.0 + p.y * 3.0));
    ao *= mix(1.0, mix(0.7, 1.0, m), aa);
    spec = 0.03; rough = 0.9;
  } else if (ty < 8.5) {
    spec = 0.35; rough = 0.14; gloss = 1.0;
  } else if (ty < 9.5) {
    float wv = cmNoise(p.xz * 140.0 + p.y * 90.0);
    alb *= 0.94 + 0.08 * wv;
    spec = 0.12; trans = 0.55; rough = 0.45;
  } else if (ty < 10.5) {
    float wv = cmNoise(vec2(length(p.xz) * 160.0, p.y * 160.0)) * 0.6 + cmNoise(p.xz * 90.0) * 0.4;
    alb *= 0.86 + 0.2 * wv;
    spec = 0.04; trans = 0.15; rough = 0.8;
  } else if (ty < 11.5) {
    spec = 0.02; rough = 0.9;
  } else {
    alb *= 0.9 + 0.2 * cmNoise(vec2(p.x * 120.0 + p.z * 40.0, p.y * 300.0));
    spec = 0.1; rough = 0.42;
  }
  vec3 c = ltSurface(alb, N, p, ao, rough, spec, trans);
  if (gloss > 0.5) c = mix(c, c * 0.92 + alb * 0.08 * ao, 0.5);
  c = ltAerial(c, p);
  gl_FragColor = vec4(ltFinish(c), uFgDither > 0.5 ? 1.0 : clamp(uFgFade, 0.0, 1.0));
`+Qt+`}
`,ca=`
attribute vec4 iC;
attribute vec4 iN;
attribute vec4 iP;
uniform float uFgSway;
varying vec2 vFgUv;
varying vec3 vFgW;
varying vec4 vFgC;
varying vec3 vFgN;
void main() {
  mat4 im = mat4(1.0);
#ifdef USE_INSTANCING
  im = instanceMatrix;
#endif
  vec3 c = (modelMatrix * vec4(im[3].xyz, 1.0)).xyz;
  float sw = length(im[0].xyz);
  float sh = length(im[1].xyz);
  float rnd = iP.z;
  vec2 b = cmWindBend(c.xz);
  float fl = sin(uTime * (1.3 + rnd * 1.7) + rnd * 40.0);
  float fl2 = sin(uTime * (3.1 + rnd * 2.3) + rnd * 17.0);
  float sway = iN.w * uFgSway;
  c.xz += b * sway * (0.75 + 0.35 * fl);
  c.y += sway * 0.12 * fl2;
  float r = iP.x + (0.1 * fl2 + 0.08 * length(b)) * clamp(sway * 8.0, 0.0, 1.0);
  float cr = cos(r);
  float sr = sin(r);
  vec2 q = vec2(position.x * cr - position.y * sr, position.x * sr + position.y * cr) * vec2(sw, sh);
  vec3 camR = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 camU = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 w = c + camR * q.x + camU * q.y;
  vFgW = w;
  float cell = iP.y;
  vec2 off = vec2(mod(cell, 2.0), floor(cell * 0.5 + 0.01)) * 0.5;
  vFgUv = off + (uv * 0.96 + 0.02) * 0.5;
  vFgC = iC;
  vFgN = iN.xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}
`,ir=o=>`
uniform sampler2D uFgLeaf;
varying vec2 vFgUv;
varying vec3 vFgW;
varying vec4 vFgC;
varying vec3 vFgN;
void main() {
  vec4 t = texture2D(uFgLeaf, vFgUv);
  float lod = log2(max(max(fwidth(vFgUv.x), fwidth(vFgUv.y)) * 1024.0, 0.0001));
  float thr = 0.5 - 0.07 * clamp(lod, 0.0, 4.0);
  if (t.g < thr) discard;
  vec3 camR = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 camU = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 camF = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
  vec3 N = vFgN;
  if (dot(N, N) < 0.0001) N = vec3(0.0, 1.0, 0.0);
  N = normalize(N);
  vec3 jit = camR * (t.b - 0.5) + camU * (t.r - 0.62) * 0.7;
  N = normalize(N + jit * 0.6 + camF * 0.12);
  float lum = clamp(t.r, 0.0, 1.0);
  vec3 alb = max(vFgC.rgb, vec3(0.0)) * (0.62 + 1.0 * lum);
  alb *= mix(vec3(0.92, 0.98, 1.07), vec3(1.1, 1.04, 0.84), t.b);
  float ao = clamp(vFgC.a * (0.72 + 0.38 * lum), 0.0, 1.0);
  vec3 col = ltSurface(alb, N, vFgW, ao, 0.6, ${o(Bt.leafSpec)}, ${o(Bt.leafTrans)});
  col = ltAerial(col, vFgW);
  gl_FragColor = vec4(ltFinish(col), 1.0);
`+Qt+`}
`,cr=`
uniform sampler2D uFgLeaf;
varying vec2 vFgUv;
void main() {
  vec4 t = texture2D(uFgLeaf, vFgUv);
  if (t.g < 0.42) discard;
  gl_FragColor = vec4(vec3(1.0 - gl_FragCoord.z), 1.0);
}
`,lr=o=>`
attribute vec4 iC;
attribute vec4 iN;
varying vec3 vFgW;
varying vec3 vFgN;
varying vec4 vFgC;
void main() {
  mat4 im = mat4(1.0);
#ifdef USE_INSTANCING
  im = instanceMatrix;
#endif
  vec3 c0 = im[3].xyz;
  vec3 dir = normalize(position);
  float n = cmNoise(dir.xy * 2.3 + c0.xz * 0.37) * 0.6 + cmNoise(dir.yz * 4.1 + c0.zx * 0.21) * 0.4;
  vec3 lp = dir * (0.84 + 0.32 * n);
  vec4 w = modelMatrix * im * vec4(lp, 1.0);
  vec2 b = cmWindBend(w.xz);
  w.xz += b * iN.w * ${o(Bt.coreSway)} * clamp(dir.y + 0.6, 0.0, 1.6);
  vec3 s = vec3(length(im[0].xyz), length(im[1].xyz), length(im[2].xyz));
  vFgN = normalize(mat3(modelMatrix) * (mat3(im) * (dir / max(s * s, vec3(0.0001)))));
  vFgW = w.xyz;
  vFgC = iC;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,ur=`
varying vec3 vFgW;
varying vec3 vFgN;
varying vec4 vFgC;
void main() {
  vec3 N = normalize(vFgN);
  float n = cmNoise(vFgW.xy * 1.7 + vFgW.z * 0.9) * 0.6 + cmNoise(vFgW.zy * 3.3 + vFgW.x * 0.4) * 0.4;
  vec3 alb = max(vFgC.rgb, vec3(0.0)) * (0.6 + 0.55 * n);
  vec3 col = ltSurface(alb, N, vFgW, clamp(vFgC.a, 0.0, 1.0), 0.85, 0.02, 0.18);
  col = ltAerial(col, vFgW);
  gl_FragColor = vec4(ltFinish(col), 1.0);
`+Qt+`}
`,pr=`
varying vec2 vFgUv;
varying vec3 vFgW;
varying vec3 vFgN;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vFgW = w.xyz;
  vFgUv = uv;
  vFgN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,dr=`
uniform sampler2D uFgMap;
varying vec2 vFgUv;
varying vec3 vFgW;
varying vec3 vFgN;
void main() {
  vec3 alb = clamp(texture2D(uFgMap, vFgUv).rgb, vec3(0.0), vec3(1.0)) * 0.9;
  vec3 N = normalize(vFgN);
  if (!gl_FrontFacing) N = -N;
  vec3 col = ltSurface(alb, N, vFgW, 1.0, 0.55, 0.08, 0.0);
  col = ltAerial(col, vFgW);
  gl_FragColor = vec4(ltFinish(col), 1.0);
`+Qt+`}
`;async function fr(o){const{THREE:e,layout:t,shared:l}=o,u=t.path(),r=t.groundH,w=t.fx,i=a=>t.lin3(a),p=new e.Group;p.name="poppy-figures";let v=At(),g=0;const m=async()=>{await o.yieldFrame(),g++,v=At()},S=async(a=24)=>{At()-v>a&&await m()},N=[],y={cards:0,cores:0,solidTris:0,figureTris:0},f=await ar(e,o.random(4111),m),b=(a={})=>rt(e,o,{uniforms:{uFgWind:{value:a.wind?1:0},uFgFade:{value:1},uFgDither:{value:a.dither?1:0}},vertexShader:sr(w),fragmentShader:rr,side:a.side===void 0?e.FrontSide:a.side,...a.transparent?{transparent:!0}:{}}),x={uFgLeaf:{value:f},uFgSway:{value:Bt.leafSway}},D=rt(e,o,{uniforms:x,vertexShader:ca,fragmentShader:ir(w),side:e.DoubleSide}),z=rt(e,o,{uniforms:x,vertexShader:ca,fragmentShader:cr,light:!1,side:e.DoubleSide});N.push(z);const A=rt(e,o,{uniforms:{},vertexShader:lr(w),fragmentShader:ur});D.name="poppy-fig-leaf",A.name="poppy-fig-core";const B=a=>({name:a,n:0,pos:[],sc:[],c:[],nn:[],p:[]}),e0=(a,n,s,c,L,h,_,E,R,F,C,k,U,X,H)=>{a.n++,a.pos.push(n,s,c),a.sc.push(L,h),a.c.push(R[0],R[1],R[2],F),a.nn.push(C,k,U,X),a.p.push(_,E,H,0)},w0=[],$=[],m0=(a,n,s,c,L,h,_,E,R,F,C)=>a.push([n,s,c,L,h,_,E,R[0],R[1],R[2],F,C]),G=new e.Matrix4,n0=new e.Quaternion,i0=new e.Vector3,M0=new e.Vector3,O=new e.Vector3(0,1,0);function Q(a,n=!0){if(!a.n)return null;const s=new e.PlaneGeometry(1,1);s.setAttribute("iC",new e.InstancedBufferAttribute(new Float32Array(a.c),4)),s.setAttribute("iN",new e.InstancedBufferAttribute(new Float32Array(a.nn),4)),s.setAttribute("iP",new e.InstancedBufferAttribute(new Float32Array(a.p),4));const c=new e.InstancedMesh(s,D,a.n);for(let L=0;L<a.n;L++)G.makeScale(a.sc[2*L],a.sc[2*L+1],1),G.setPosition(a.pos[3*L],a.pos[3*L+1],a.pos[3*L+2]),c.setMatrixAt(L,G);return c.instanceMatrix.needsUpdate=!0,c.computeBoundingSphere(),c.boundingSphere&&(c.boundingSphere.radius+=1.5),c.name=a.name,c.userData.ltCaster=n,n&&(c.userData.ltDepthMaterial=z),y.cards+=a.n,p.add(c),c}function J(a,n,s,c=!0){if(!a.length)return null;const L=new e.IcosahedronGeometry(1,s),h=a.length,_=new Float32Array(h*4),E=new Float32Array(h*4),R=new e.InstancedMesh(L,A,h);return a.forEach((F,C)=>{n0.setFromAxisAngle(O,F[6]),G.compose(i0.set(F[0],F[1],F[2]),n0,M0.set(F[3],F[4],F[5])),R.setMatrixAt(C,G),_.set([F[7],F[8],F[9],F[10]],C*4),E.set([0,1,0,F[11]],C*4)}),L.setAttribute("iC",new e.InstancedBufferAttribute(_,4)),L.setAttribute("iN",new e.InstancedBufferAttribute(E,4)),R.instanceMatrix.needsUpdate=!0,R.computeBoundingSphere(),R.boundingSphere&&(R.boundingSphere.radius+=2),R.name=n,R.userData.ltCaster=c,y.cores+=h,p.add(R),R}const T=o.random(3030),K=t.PAL.treeBase.map(i),F0=i("#6c8a44"),Y0=i("#2a3c46"),ft=i("#7d8a3a"),$0=i("#5a5046"),E0=i("#3e3730"),V0=Rt(e),q0=a=>t.mix3(E0,$0,.5+.5*t.vnoise(a.x*1.3+a.y*.4,a.z*1.3)),X0=a=>(n,s)=>[Math.max(.35,Math.min(1,a)),.95,0,2],k0=(a,n,s,c,L,h=.7)=>V0.add(I0(e,a,n,s,c,L),null,(_,E)=>q0(E),X0(h)),Et=(a,n)=>[a[0]*(1+(T()-.5)*n),a[1]*(1+(T()-.5)*n),a[2]*(1+(T()-.5)*n)];function yt(a,n,s,c,L,h,_,E,R,F){E=Math.max(4,Math.round(E*Bt.leafDensity));const C=F.tc||[n,s,c],k=F.trx||L,U=F.try_||h;for(let X=0;X<E;X++){const H=T()*2-1,Z=T()*L0,o0=Math.sqrt(1-H*H),f0=o0*Math.cos(Z),H0=o0*Math.sin(Z);let P0=H;P0<-.45&&(P0=-.45-(P0+.45)*.35);const K0=F.shell+(1-F.shell)*Math.sqrt(T()),B0=n+f0*L*K0,et=s+P0*h*K0,zt=c+H0*_*K0;let Lt=(B0-C[0])/k,l0=(et-C[1])/U*1.1,r0=(zt-C[2])/k,a0=Math.hypot(Lt,l0,r0)||1;Lt=Lt/a0+f0,l0=l0/a0+P0,r0=r0/a0+H0,a0=Math.hypot(Lt,l0,r0)||1,Lt/=a0,l0/=a0,r0/=a0;const O0=Math.hypot((B0-C[0])/k,(et-C[1])/U,(zt-C[2])/k),T0=t.clamp(.3+.7*t.clamp01(O0)*K0,.25,1)*(.74+.26*(l0*.5+.5));let G0=t.mix3(R,F0,(F.lit||0)+T()*.22+.08*t.clamp01(l0));T()<.12&&(G0=t.mix3(G0,ft,.35)),G0=t.mix3(G0,Y0,.12*T()),G0=Et(G0,.18);const ut=F.size*(.72+T()*.56),Mo=t.clamp01((et-F.g)/Math.max(4,F.h))*(.55+.45*K0),So=T()<(F.altP||0)?F.alt:F.cell;e0(a,B0,et,zt,ut,ut*(.85+T()*.3),(T()-.5)*1.3,So,G0,T0,Lt,l0,r0,Mo,T())}}const x0=(a,n,s)=>(a*n+n*s+a*s)/3,Z0=B("poppy-crest-foliage"),te=B("poppy-row-foliage"),xe=B("poppy-far-copses"),we=[0,1,2,3].map(a=>B("poppy-hedge-foliage-"+a));function Ee(a,n){const s=r(a,n)-.15,c=K[T()*K.length|0],L=[.5,0,.15];V0.add(I0(e,[a,s-.3,n],[a+.02,s+1.2,n],.78,.44,12),null,(k,U)=>q0(U),(k,U)=>[.45+.4*t.clamp01((U.y-s)/1.2),.95,0,2]);for(let k=0;k<5;k++){const U=k/5*L0+.3;k0([a+Math.cos(U)*.25,s+.7,n+Math.sin(U)*.25],[a+Math.cos(U)*1.1,s-.15,n+Math.sin(U)*1.1],.2,.06,6,.5)}const h=[a+L[0]*.25,s+4.5,n+L[2]*.25],_=[a+L[0]*.6,s+9,n+L[2]*.6],E=[a+L[0]*.82,s+12.6,n+L[2]*.82],R=[a+L[0],s+15.6,n+L[2]];k0([a+.02,s+1.1,n],h,.45,.36,12,.75),k0(h,_,.36,.24,10,.7),k0(_,E,.24,.15,8,.8),k0(E,R,.15,.05,7,.85);for(let k=0;k<8;k++){const U=k/8*L0+.4+(T()-.5)*.4,X=s+3.9+k*.62,H=2.1+T()*1.2,Z=Math.cos(U),o0=Math.sin(U),f0=a+L[0]*(X-s)/15.5,H0=n+L[2]*(X-s)/15.5,P0=[f0+Z*H*.5,X+.8+T()*.4,H0+o0*H*.5],K0=[f0+Z*H,X+1.3+T()*.8,H0+o0*H];k0([f0,X,H0],P0,.17,.11,6,.6),k0(P0,K0,.11,.04,5,.6);for(let B0=0;B0<2;B0++){const et=U+(B0?.7:-.7);k0(P0,[P0[0]+Math.cos(et)*.9,P0[1]+.6+T()*.4,P0[2]+Math.sin(et)*.9],.06,.02,4,.6)}}for(let k=0;k<5;k++){const U=k/5*L0+1.1,X=s+12.4+k*.55,H=.9+T()*.7,Z=a+L[0]*(X-s)/15.5,o0=n+L[2]*(X-s)/15.5;k0([Z,X,o0],[Z+Math.cos(U)*H,X+.9+T()*.6,o0+Math.sin(U)*H],.07,.02,4,.8)}const F=[a,s+8.2,n];for(const[k,U,X,H,Z,o0]of[[0,7.6,0,3.6,2.6,3.4],[-2.6,7,1,2.6,2.1,2.5],[2.8,7.3,-.6,2.7,2.2,2.6],[.6,9.2,-1.6,2.6,2,2.4],[-1,9,2,2.4,1.9,2.2],[1.6,6,2.2,2.2,1.6,2],[-2,5.8,-2,2,1.5,2]])yt(Z0,a+k,s+U,n+X,H,Z,o0,34*x0(H,Z,o0),c,{g:s,h:15.5,shell:.45,cell:0,alt:2,altP:.12,size:1.05,tc:F,trx:4.6,try_:3.6}),m0(w0,a+k,s+U-.1,n+X,H*.64,Z*.62,o0*.64,T()*L0,t.mul3(c,.62),.42,t.clamp01(U/15.5));const C=[a+L[0],s+14,n+L[2]];for(const[k,U,X,H,Z,o0]of[[0,0,0,2.6,2.4,2.4],[-1,-1.2,.6,1.8,1.6,1.7],[1.1,.9,-.4,1.7,1.6,1.6]])yt(Z0,C[0]+k,C[1]+U,C[2]+X,H,Z,o0,15*x0(H,Z,o0),t.mix3(c,F0,.28),{g:s,h:15.5,shell:.3,cell:2,alt:0,altP:.35,size:1,tc:C,trx:2.8,try_:2.6,lit:.1});m0(w0,C[0],C[1]-.2,C[2],1,.95,.95,0,t.mul3(c,.7),.5,.9)}function ee(a,n,s,c,L,h){const _=r(n,s)-.15,E=K[T()*K.length|0],R=_+c*.58,F=c*.4,C=L*1.08,k=[n+(T()-.5)*.4,_+c*.55,s+(T()-.5)*.4];if(h.trunk){const H=.16+c*.018;if(k0([n,_-.2,s],[n*.7+k[0]*.3,_+c*.22,s*.7+k[2]*.3],H*1.25,H,h.seg||7,.6),k0([n*.7+k[0]*.3,_+c*.22,s*.7+k[2]*.3],k,H,.08,h.seg||7,.55),h.limbs)for(let Z=0;Z<3;Z++){const o0=Z/3*L0+T(),f0=_+c*(.3+.06*Z);k0([n,f0,s],[n+Math.cos(o0)*C*.42,f0+c*.15,s+Math.sin(o0)*C*.42],H*.45,.04,5,.5)}}const U=3+(T()*3|0),X=[n,R,s];for(let H=0;H<U;H++){const Z=T()*L0,o0=n+Math.cos(Z)*C*.45,f0=R+(T()-.4)*F*.5,H0=s+Math.sin(Z)*C*.45,P0=C*(.62+T()*.2),K0=F*(.6+T()*.2),B0=C*(.62+T()*.2);yt(a,o0,f0,H0,P0,K0,B0,h.dens*26*x0(P0,K0,B0)/Math.max(1,U/3.5),E,{g:_,h:c,shell:.42,cell:0,alt:h.alt===void 0?2:h.alt,altP:.1,size:h.size||1.15+L*.06,tc:X,trx:C,try_:F}),m0(h.cores||w0,o0,f0-.15,H0,P0*.66,K0*.64,B0*.66,T()*L0,t.mul3(E,.6),.42,t.clamp01((f0-_)/c))}}function oe(a,n,s,c,L,h){const _=r(n,s)-.15,E=K[T()*K.length|0],R=_+c*.55,F=c*.47,C=L*.45,k=.16+c*.018,U=[n+(T()-.5)*.3,_+c*.92,s+(T()-.5)*.3];h.trunk&&(k0([n,_-.2,s],[n,_+c*.3,s],k*1.2,k*.8,h.seg||7,.6),k0([n,_+c*.3,s],U,k*.8,.04,h.seg||6,.5));const X=[n,R,s],H=4;for(let Z=0;Z<H;Z++){const o0=(Z+.5)/H,f0=R-F*.75+o0*F*1.5,H0=Math.sin(Math.PI*(.12+.8*o0))*.9+.1,P0=C*(.55+.5*H0),K0=F*.36,B0=(T()-.5)*C*.3,et=(T()-.5)*C*.3;yt(a,n+B0,f0,s+et,P0,K0,P0,h.dens*44*x0(P0,K0,P0),E,{g:_,h:c,shell:.4,cell:1,alt:0,altP:.08,size:h.size||.9,tc:X,trx:C,try_:F}),m0(h.cores||w0,n+B0,f0,s+et,P0*.62,K0*.7,P0*.62,0,t.mul3(E,.58),.4,t.clamp01((f0-_)/c))}}function ge(a,n,s,c){const L=r(n,s)-.15,h=K[T()*K.length|0];yt(a,n,L+c*.7,s,c,c*.65,c,30*x0(c,c*.65,c),h,{g:L-1,h:3,shell:.4,cell:3,alt:0,altP:.2,size:.5+c*.22,tc:[n,L+c*.6,s]}),m0(w0,n,L+c*.62,s,c*.7,c*.5,c*.7,T()*L0,t.mul3(h,.6),.4,.3)}function ae(a,n,s,c){const L=r(n,s)-.15,h=K[T()*K.length|0];yt(a,n,L+c*.85,s,c,c*.8,c,46,h,{g:L,h:c*2,shell:.55,cell:0,alt:3,altP:.4,size:c*.55,tc:[n,L+c*.85,s]}),m0($,n,L+c*.8,s,c*.74,c*.66,c*.74,T()*L0,t.mul3(h,.62),.45,.4)}Ee(t.BIG_TREE[0],t.BIG_TREE[1]),await S();for(const[a,n,s,c]of t.GROVE)ee(Z0,a,n,s,c,{dens:.82,trunk:!0,limbs:!0}),await S();for(const[a,n,s,c]of t.POPLARS)oe(Z0,a,n,s,c,{dens:1,trunk:!0}),await S();for(const[a,n,s,c,L]of t.TREE_ROW)(s==="poplar"?oe:ee)(te,a,n,c,L,{dens:.75,trunk:!0,limbs:!0}),await S();for(const[a,n,s]of t.HOUSE_SHRUBS)ge(te,t.HOUSE[0]+a,t.HOUSE[1]+n,s);await S();for(const[a,n,s,c,L]of t.HEDGE){const h=Math.atan2(n-t.TERRAIN_C[1],a-t.TERRAIN_C[0]),_=(Math.floor((h+Math.PI)/(L0/4))%4+4)%4;(s==="poplar"?oe:ee)(we[_],a,n,c,L,{dens:.4,trunk:!0,limbs:!1,seg:5,size:1.55,alt:3}),await S()}for(const[a,n,s]of t.FAR_COPSES)ae(xe,a,n,s),await S();const g0=o.random(7071);for(const[a,n]of t.VILLAGE)for(let s=0;s<5;s++)ae(xe,a+(g0()-.5)*60,n+(g0()-.5)*34,3+g0()*2.5);for(let a=0;a<Bt.farWoods;a++){const n=g0()*L0,s=430+g0()*320,c=t.TERRAIN_C[0]+Math.cos(n)*s,L=t.TERRAIN_C[1]+Math.sin(n)*s,h=14+g0()*24,_=5+g0()*6,E=h*(.3+g0()*.3),R=K[g0()*K.length|0];m0($,c,r(c,L)+_*.15,L,h,_,E,-n+Math.PI/2+(g0()-.5)*.5,t.mul3(R,.75),.5,.15)}await S(),Q(Z0),await S(10),Q(te),await S(10);for(const a of we)Q(a,!1),await S(10);Q(xe,!1),await S(10),J(w0,"poppy-crown-cores",1),J($,"poppy-far-woods",1,!1),await m();const p0=Rt(e),ne=Rt(e),_t=Rt(e),io=new e.Quaternion,Ue=new e.Euler,q=(a,n,s,c=0,L=1,h=1,_=1,E=0,R=0)=>new e.Matrix4().compose(new e.Vector3(a,n,s),io.setFromEuler(Ue.set(E,c,R,"YXZ")),new e.Vector3(L,h,_)),W0=(a,n,s,c,L,h,_)=>a.add(new e.BoxGeometry(n,s,c),L,h,_),[b0,D0]=t.HOUSE,N0=r(b0,D0)-.1,mt=i("#d6c0aa"),co=i("#c5a994"),se=i("#b2a48e"),lo=i("#9c8f7c"),uo=i("#b86a5a"),be=i("#c98172"),po=i("#6c7f6e"),fo=i("#262d34"),nt=i("#e2dacb"),Me=i("#5d4a3a"),Se=i("#7a6248"),Ut=i("#5e4a37"),re=(a,n)=>t.mix3(co,mt,.5+.5*t.vnoise(n.x*.6+n.z*.4,n.y*.7)),Vt=(a,n)=>[.5+.5*t.sstep(N0-.2,N0+1.8,n.y),.92,0,3],qt=(a,n)=>t.mix3(uo,be,t.vnoise(n.x*.9+n.y*1.3,n.z*.9)*.8),ct=(a,n)=>t.mix3(lo,se,t.vnoise(n.x*1.5,n.y*3+n.z)),c0=(a,n,s,c=0)=>[a,n,c,s];function st(a,n,s,c,L,h=.86,_=1.26){const E=(F,C,k)=>{const U=Math.cos(L),X=Math.sin(L);return[n+F*U+k*X,s+C,c-F*X+k*U]},R=(F,C,k,U,X,H,Z,o0)=>{const f0=E(U,X,H);W0(a,F,C,k,q(f0[0],f0[1],f0[2],L),Z,o0)};R(h,_,.05,0,0,.01,fo,c0(.8,.12,8)),R(h+.24,.13,.1,0,_/2+.065,.04,nt,c0(.85,.9,7)),R(h+.3,.08,.2,0,-_/2-.04,.08,nt,c0(.8,.9,7)),R(.11,_,.09,-h/2-.055,0,.035,nt,c0(.85,.9,7)),R(.11,_,.09,h/2+.055,0,.035,nt,c0(.85,.9,7)),R(.04,_,.04,0,0,.045,nt,c0(.9,.7,6));for(const F of[-1/6,1/6])R(h,.035,.035,0,_*F,.045,nt,c0(.9,.7,6));for(const F of[-1,1]){const C=E(F*(h/2+.36),0,.03);a.add(new e.BoxGeometry(.44,_+.08,.04),q(C[0],C[1],C[2],L),k=>t.mul3(po,.82+.18*((k.y+1)*14%1>.25?1:0)),c0(.8,.75,6))}}W0(p0,10,6.8,7,q(b0,N0+2.8,D0),re,Vt),W0(p0,10.14,1.05,7.14,q(b0,N0-.075,D0),ct,c0(.6,.9,7));for(const[a,n]of[[-1,1],[1,1],[-1,-1],[1,-1]])for(let s=0;s<12;s++){const c=N0+.7+s*.46,L=s%2===0;W0(p0,L?.5:.3,.42,.06,q(b0+a*(5-(L?.25:.15)),c,D0+n*3.52),ct,c0(.85,.9,7)),W0(p0,.06,.42,L?.3:.5,q(b0+a*5.02,c,D0+n*(3.5-(L?.15:.25))),ct,c0(.85,.9,7))}W0(p0,10.3,.22,7.3,q(b0,N0+6.1,D0),nt,c0(.75,.9,3)),p0.add(_o(e,10.7,7.7,3.1),q(b0,N0+6.2,D0),qt,a=>[.72+.28*t.clamp01(a.y/1.2),.75,0,4]);for(const a of[-1,1])p0.add(I0(e,[b0-5.35,N0+6.14,D0+a*3.86],[b0+5.35,N0+6.14,D0+a*3.86],.07,.07,6),null,i("#7d7466"),c0(.7,.5,11));p0.add(I0(e,[b0+5.08,N0-.2,D0+3.6],[b0+5.08,N0+6.1,D0+3.6],.05,.05,6),null,i("#7d7466"),c0(.7,.5,11));for(const a of[-2.6,2.8])W0(p0,.62,2.1,.62,q(b0+a,N0+8.15,D0-.6),re,c0(.8,.92,3)),W0(p0,.8,.12,.8,q(b0+a,N0+9.25,D0-.6),se,c0(.8,.9,7)),p0.add(new e.CylinderGeometry(.09,.11,.28,8),q(b0+a+.12,N0+9.45,D0-.6),i("#9a5a48"),c0(.75,.8,11));for(const a of[-3.4,-1.15,1.15,3.4])for(const n of[1.7,4.4])n<2&&Math.abs(a)<1.5||st(p0,b0+a,N0+n,D0+3.5,0);for(const a of[-3,0,3])for(const n of[1.7,4.4])st(p0,b0+a,N0+n,D0-3.5,Math.PI);for(const a of[-1.4,1.4])st(p0,b0-5,N0+4.4,D0+a,-Math.PI/2,.8,1.15),st(p0,b0+5,N0+4.4,D0+a,Math.PI/2,.8,1.15);st(p0,b0-5,N0+1.7,D0,-Math.PI/2,.8,1.15),W0(p0,1.1,2.2,.08,q(b0,N0+1.1,D0+3.52),a=>t.mul3(Me,.85+.15*((a.x+1)*5%1>.12?1:0)),c0(.75,.7,6)),W0(p0,1.4,.16,.12,q(b0,N0+2.28,D0+3.55),nt,c0(.85,.9,7));for(const a of[-1,1])W0(p0,.14,2.3,.1,q(b0+a*.63,N0+1.15,D0+3.54),nt,c0(.85,.9,7));W0(p0,1.6,.18,.62,q(b0,N0+0,D0+3.82),ct,c0(.7,.9,7));const Tt=b0+8.6,Ft=D0+1.2;W0(p0,6,4.2,5,q(Tt,N0+1.5,Ft),re,Vt),p0.add(_o(e,6.5,5.5,2),q(Tt,N0+3.6,Ft),qt,a=>[.72+.28*t.clamp01(a.y/.9),.75,0,4]),W0(p0,2,2.4,.08,q(Tt,N0+1.2,Ft+2.52),a=>t.mul3(Ut,.82+.18*((a.x+2)*6%1>.1?1:0)),c0(.7,.75,6)),W0(p0,2.2,.12,.1,q(Tt,N0+2.46,Ft+2.55),Se,c0(.75,.75,6)),st(p0,Tt+2,N0+2,Ft+2.5,0,.6,.7),await S();const lt=t.GARDEN_WALL_Z;for(const[a,n]of t.GARDEN_WALL){const s=Math.max(1,Math.round((n-a)/2));for(let c=0;c<s;c++){const L=a+(n-a)*c/s,h=a+(n-a)*(c+1)/s,_=(L+h)/2,E=r(_,lt);W0(p0,h-L+.02,1.05,.38,q(_,E+.18,lt),ct,(R,F)=>[.55+.45*t.sstep(E-.3,E+.6,F.y),.9,0,7]),W0(p0,h-L+.04,.08,.46,q(_,E+.74,lt),t.mul3(se,1.05),c0(.85,.9,7))}}for(const a of[-1.1,1.1]){const n=r(b0+a,lt);W0(p0,.38,1.7,.38,q(b0+a,n+.55,lt),ct,c0(.8,.9,7)),p0.add(new e.ConeGeometry(.3,.24,4),q(b0+a,n+1.52,lt,Math.PI/4),se,c0(.85,.9,7))}{const a=r(b0,lt),n=q(b0-.93,a,lt+.05,-1.1),s=(c,L,h,_,E,R,F=0)=>p0.add(new e.BoxGeometry(c,L,h),n.clone().multiply(q(_,E,R,0,1,1,1,0,F)),(C,k)=>t.mul3(Se,.8+.25*t.vnoise(k.x*7,k.y*2)),c0(.75,.75,6));for(let c=0;c<5;c++)s(.33,1.05+.04*Math.sin(c*2.1),.035,.2+c*.36,.6,0);s(1.8,.1,.04,.92,.32,.035),s(1.8,.1,.04,.92,.92,.035),s(1.9,.08,.035,.92,.62,.07,.33)}{const a=D0+5.4,n=[b0-8.3,r(b0-8.3,a),a],s=[b0-4.6,r(b0-4.6,a),a],c=Math.max(n[1],s[1])+1.85;for(const h of[n,s])p0.add(I0(e,[h[0],h[1]-.2,h[2]],[h[0],c+.1,h[2]],.045,.04,6),null,Ut,c0(.7,.8,6));ne.add(I0(e,[n[0],c,a],[s[0],c,a],.006,.006,3),null,i("#d8d2c4"),c0(.8,.8,0,.1));const L=(h,_,E,R)=>ne.add(ot(e,12,9,(F,C)=>{const k=h+(_-h)*F,U=.05*Math.sin(Math.PI*F);return[k,c-U-E*(1-C)+0,a+.03*Math.sin(F*9+C*2)*(1-C)]},!1),null,R,(F,C,k,U)=>{const X=Math.floor(U/13)/9;return[.85,.85,2.2*Math.pow(1-X,1.3),0]});L(b0-8,b0-5.9,1.35,i("#e6e2d8")),L(b0-5.7,b0-4.95,.7,i("#9fb0c4"))}await S();const Pt=i("#b39a5c"),Le=i("#cbb172"),Ve=i("#8d8672"),Ae=a=>to([[0,2.05],[.5,2.15],[1.5,2.08],[2.2,1.85],[2.85,1.35],[3.3,.7],[3.55,.08],[3.56,0]],a);for(const[a,n,s]of t.HAYSTACKS){const c=r(a,n)-.1,L=T()*L0,h=s*(.95+T()*.1),_=q(a,c,n,L,s,h,s),E=(F,C)=>{const k=t.vnoise(C.x*2.3+C.y*3.1,C.z*2.3);return t.mix3(t.mix3(Pt,Le,k),Ve,.25*t.sstep(2.4,3.4,F.y))};p0.add(ot(e,40,16,(F,C)=>{const k=F*L0,U=-.25+3.81*(1-Math.pow(1-C,1.25)),X=Ae(Math.max(0,U))*(1+.028*(t.vnoise(F*18,U*2.2)-.5)+.02*Math.sin(k*3+U));return[Math.sin(k)*X,Math.min(U,3.56),Math.cos(k)*X]}),_,E,F=>[.42+.58*t.sstep(-.2,1.1,F.y),.97,0,5]);const R=F=>.14*t.hash2(Math.floor(F*40),7);p0.add(ot(e,40,7,(F,C)=>{const k=F*L0,U=2.22-R(F),X=U+(3.63-U)*C,H=(Ae(Math.min(3.56,X))+.07*(1-C*.6))*(1+.03*(t.vnoise(F*22,C*3)-.5));return[Math.sin(k)*H,X,Math.cos(k)*H]}),_,(F,C)=>t.mix3(Ve,Pt,.35+.4*t.vnoise(C.x*3,C.z*3+C.y)),F=>[.7+.3*t.sstep(2.3,3,F.y),.97,0,5]),p0.add(ot(e,40,2,(F,C)=>{const k=F*L0,U=2.05+(.45+.25*t.hash2(Math.floor(F*40),11))*C;return[Math.sin(k)*U,.16*(1-C)-.02,Math.cos(k)*U]}),_,(F,C)=>t.mix3(Pt,Le,.3+.5*t.vnoise(C.x*4,C.z*4)),c0(.55,.97,5))}await S();const Ne=r(t.EASEL[0],t.EASEL[1]);let Ct=null;{const[a,n]=t.EASEL,s=Ne,c=(F,C)=>t.mul3(Se,.82+.3*t.vnoise(C.y*6,C.x*3+C.z*3));p0.add(I0(e,[a,s+1.95,n-.05],[a-.42,s-.05,n+.3],.022,.018,6),null,c,c0(.8,.7,6)),p0.add(I0(e,[a,s+1.95,n-.05],[a+.42,s-.05,n+.3],.022,.018,6),null,c,c0(.8,.7,6)),p0.add(I0(e,[a,s+1.9,n-.08],[a,s-.05,n-.75],.02,.017,6),null,c,c0(.8,.7,6)),W0(p0,.92,.04,.09,q(a,s+1,n+.13,0,1,1,1,-.17),c,c0(.8,.7,6)),W0(p0,.84,.64,.03,q(a,s+1.36,n+.08,0,1,1,1,-.17),i("#cfc6b4"),c0(.85,.85,0)),W0(p0,.2,.05,.08,q(a,s+1.705,n+.03,0,1,1,1,-.17),c,c0(.8,.7,6)),W0(p0,.5,.12,.32,q(a+.55,s+.04,n+.6,.4),t.mul3(Ut,.9),c0(.6,.7,6)),W0(p0,.5,.02,.32,q(a+.55+.06,s+.16,n+.6-.14,.4,1,1,1,-1.2),Ut,c0(.7,.7,6)),p0.add(new e.CylinderGeometry(.17,.17,.008,20),q(a+.5,s+.105,n+.66,.4,1.35,1,1),i("#a07c58"),c0(.8,.6,6)),["#e8e4d8","#d8361d","#3f6fb8","#d9b84a","#4d6b35","#2b2b33","#c98a80"].forEach((F,C)=>{const k=.4+C*.5;p0.add(new e.SphereGeometry(.018,6,4),q(a+.5+Math.cos(k)*.15,s+.112,n+.66+Math.sin(k)*.09,0,1,.45,1),i(F),c0(.9,.3,11))});const h=a-.75,_=n+.9;for(let F=0;F<3;F++){const C=F/3*L0;p0.add(I0(e,[h+Math.cos(C)*.2,s-.03,_+Math.sin(C)*.2],[h,s+.44,_],.014,.012,5),null,c,c0(.7,.7,6))}p0.add(new e.CylinderGeometry(.17,.17,.025,16),q(h,s+.46,_),i("#6b4f3a"),c0(.8,.7,0)),p0.add(new e.CylinderGeometry(.045,.04,.13,10),q(a+.25,s+.06,n+.75),i("#8a8c80"),c0(.7,.3,8));for(let F=0;F<5;F++)p0.add(I0(e,[a+.25,s+.03,n+.75],[a+.25+(T()-.5)*.12,s+.32+T()*.06,n+.75+(T()-.5)*.12],.004,.003,4),null,Ut,c0(.8,.6,6));const E=await nr(e,o.random(73),m),R=rt(e,o,{uniforms:{uFgMap:{value:E}},vertexShader:pr,fragmentShader:dr,side:e.DoubleSide});Ct=new e.Mesh(new e.PlaneGeometry(.8,.6),R),Ct.position.set(a,s+1.36+.003,n+.098),Ct.rotation.x=-.17,Ct.name="poppy-easel-canvas",p.add(Ct)}await S();const ie=[i("#d3c6ae"),i("#c8b79c"),i("#bfb6a8"),i("#d9cdb8")],ce=[i("#a36a5a"),i("#8e6656"),i("#6e7076"),i("#9a7f7a")];for(const[a,n,s]of t.VILLAGE){const c=(g0()-.5)*.6;if(s){const h=r(a,n)-.8;_t.add(new e.BoxGeometry(4.6,18,4.6),q(a,h+9,n,c),ie[1],c0(.8,.9,3)),_t.add(new e.ConeGeometry(3.4,11,4),q(a,h+23.5,n,c+Math.PI/4),ce[2],c0(.85,.8,11)),_t.add(new e.BoxGeometry(18,9,8.5),q(a+Math.cos(c)*11,h+4.5,n-Math.sin(c)*11,c),ie[0],c0(.75,.9,3)),_t.add(ia(e,18.6,9.1,4.6),q(a+Math.cos(c)*11,h+9,n-Math.sin(c)*11,c),ce[0],c0(.85,.75,4))}const L=s?10:7;for(let h=0;h<L;h++){const _=(g0()-.5)*62,E=(g0()-.5)*30,R=a+_*Math.cos(c)+E*Math.sin(c),F=n-_*Math.sin(c)+E*Math.cos(c);if(s&&Math.hypot(R-a,F-n)<7)continue;const C=7+g0()*7,k=6+g0()*3.5,U=5+g0()*3.5,X=c+(g0()<.3?Math.PI/2:0)+(g0()-.5)*.15,H=r(R,F)-.8;_t.add(new e.BoxGeometry(C,U+.8,k),q(R,H+(U+.8)/2,F,X),ie[g0()*4|0],c0(.8,.9,3));const Z=2.6+g0()*2,o0=g0()<.6;_t.add(o0?ia(e,C+.5,k+.6,Z):_o(e,Math.max(C,k)+.5,Math.min(C,k)+.6,Z),q(R,H+U+.8,F,o0||C>=k?X:X+Math.PI/2),ce[g0()*4|0],c0(.85,.75,4))}}const gt=new e.Mesh(V0.build(),b());gt.name="poppy-tree-trunks",gt.userData.ltCaster=!0;const _e=new e.Mesh(p0.build(),b());_e.name="poppy-farm-solids",_e.userData.ltCaster=!0;const Fe=new e.Mesh(ne.build(),b({wind:!0,side:e.DoubleSide}));Fe.name="poppy-farm-washing",Fe.userData.ltCaster=!0;const qe=new e.Mesh(_t.build(),b());qe.name="poppy-far-village",p.add(gt,_e,Fe,qe),y.solidTris=V0.triangles+p0.triangles+ne.triangles+_t.triangles,await m();const je=[0,1.455,0],mo=(a,n,s)=>{let c=a;if(s.z>.55){for(const h of[-.36,.36]){const _=Math.hypot((s.x-h)/.15,(s.y-.1)/.085);_<1&&(c=t.mix3(c,i("#4a3428"),.75*(1-_*_)));const E=Math.hypot((s.x-h*1.05)/.2,(s.y-.3)/.04);E<1&&(c=t.mix3(c,n,.6*(1-E)))}const L=Math.hypot(s.x/.2,(s.y+.46)/.06);L<1&&(c=t.mix3(c,i("#a8605a"),.7*(1-L*L)));for(const h of[-.48,.48]){const _=Math.hypot((s.x-h)/.25,(s.y+.12)/.2);_<1&&(c=t.mix3(c,i("#d99a8c"),.28*(1-_)))}}return c},ht=a=>.95-.3*t.sstep(-.5,-.95,a.y)-(a.z>.55&&Math.hypot(Math.abs(a.x)-.36,a.y-.1)<.12?.25:0),bt=(a,n=0)=>[a,.85,n,0];function Pe(a,n,s,c,L){for(let h=0;h<n.length-1;h++)a.add(I0(e,n[h],n[h+1],s[h],s[h+1],9),null,c,bt(.8));for(let h=1;h<n.length-1;h++)a.add(new e.SphereGeometry(s[h],9,6),q(n[h][0],n[h][1],n[h][2]),c,bt(.8));if(L){const h=n[n.length-2],_=n[n.length-1],E=[_[0]-h[0],_[1]-h[1],_[2]-h[2]],R=Math.hypot(...E)||1;a.add(I0(e,[_[0]-E[0]/R*.035,_[1]-E[1]/R*.035,_[2]-E[2]/R*.035],[_[0]+E[0]/R*.008,_[1]+E[1]/R*.008,_[2]+E[2]/R*.008],s[s.length-1]+.008,s[s.length-1]+.012,10),null,L,bt(.85,.15))}}function $e(a,n){const{y:s,s:c,SKIN:L,HAIR:h}=n;a.add(new e.SphereGeometry(1,22,16),q(0,s,.012*c,0,.083*c,.104*c,.093*c),_=>mo(L,h,_),_=>[ht(_),.55,0,1]),a.add(new e.SphereGeometry(1,8,6),q(0,s-.01*c,.1*c,0,.015*c,.028*c,.022*c,-.25),L,[.9,.55,0,1]);for(const _ of[-1,1])a.add(new e.SphereGeometry(1,8,6),q(_*.083*c,s,-.005*c,0,.012*c,.026*c,.018*c),L,[.8,.55,0,1]);if(a.add(new e.SphereGeometry(1,20,12,0,L0,0,1.75),q(0,s+.007*c,-.004*c,0,.089*c,.107*c,.099*c,-.55),h,[.8,.42,0,12]),n.bun){a.add(new e.SphereGeometry(.058*c,12,8),q(0,s+.015*c,-.1*c),h,[.75,.42,0,12]),a.add(new e.SphereGeometry(.04*c,10,6),q(0,s-.03*c,-.095*c),h,[.7,.42,0,12]);for(let _=0;_<5;_++)a.add(new e.SphereGeometry(.017*c,6,4),q((_-2)*.03*c,s+.072*c,.072*c-Math.abs(_-2)*.008*c),h,[.85,.42,0,12])}}function Gt(a){const n=Rt(e),s=Rt(e),c=t.mix3(i(a.skirtLo),i(a.skirtHi),.62),L=t.mix3(i(a.skirtLo),i(a.skirtHi),.42),h=i(a.jacket),_=i(a.skin),E=i(a.hair),R=i(a.hat),F=i(a.ribbon),C=i(a.flower),k=i(a.glove),U=i(a.collar),X=(l0,r0)=>{const a0=ra(r0-Math.PI);return .148+.315*Math.pow(1-l0,1.4)+.085*Math.exp(-a0*a0/.55)*t.sstep(.45,.82,l0)*(1-t.sstep(.9,1,l0))},H=(l0,r0)=>Math.pow(1-l0,1.15)*(.016*Math.sin(9*r0+.7+l0*1.2)+.01*Math.sin(15*r0+2.1-l0)+.006*Math.sin(23*r0+4)),Z=l0=>.035*Math.pow(1-l0,2),o0=72,f0=26;n.add(ot(e,o0,f0,(l0,r0)=>{const a0=l0*L0,O0=X(r0,a0)+H(r0,a0),T0=.015+.985*r0+Math.pow(1-r0,4)*(.03*Math.sin(2*a0+1)+.012*Math.sin(5*a0));return[Math.sin(a0)*O0+Z(r0),T0,Math.cos(a0)*O0*.86+.02*(1-r0)]}),null,(l0,r0)=>t.mul3(c,.94+.12*t.vnoise(l0.x*9+3,l0.y*7)),(l0,r0,a0,O0)=>{const T0=O0%o0/o0,G0=Math.floor(O0/o0)/f0,ut=H(G0,T0*L0)/.03;return[t.clamp(.8+.28*ut,.45,1)*(.84+.16*G0),.88,Math.pow(1-G0,1.7),0]});const H0=8;n.add(ot(e,o0,H0,(l0,r0)=>{const a0=l0*L0,O0=.6-.09*Math.cos(2*a0)+.025*Math.sin(5*a0),T0=O0+(1-O0)*r0,G0=(T0-.015)/.985,ut=X(G0,a0)+.6*H(G0,a0)+.014*Math.sin(7*a0+1.3)*(1-r0)+.02+.012*(1-r0);return[Math.sin(a0)*ut+Z(G0),T0,Math.cos(a0)*ut*.86+.02*(1-G0)]}),null,(l0,r0,a0,O0)=>Math.floor(O0/o0)/H0<.13?t.mul3(L,.62):L,(l0,r0,a0,O0)=>{const T0=Math.floor(O0/o0)/H0;return[.78+.22*T0,.85,.55*Math.pow(1-T0,1.5),0]});const P0=[[0,.128],[.3,.15],[.5,.16],[.72,.168],[.86,.158],[.94,.11],[1,.05]],K0=[[0,.098],[.3,.118],[.5,.13],[.72,.118],[.86,.1],[.94,.072],[1,.046]];n.add(ot(e,40,14,(l0,r0)=>{const a0=l0*L0,O0=.018*Math.exp(-((r0-.5)**2)/.02)*Math.max(0,Math.cos(a0))**2;return[Math.sin(a0)*to(P0,r0),.98+.49*r0,Math.cos(a0)*(to(K0,r0)+O0)-.005]}),null,h,bt(.8)),n.add(ot(e,56,10,(l0,r0)=>{const a0=l0*L0,O0=ra(a0-Math.PI),T0=1+.05*Math.cos(a0)-.07*Math.exp(-O0*O0/.8),G0=T0+(1.405-T0)*r0,ut=Math.pow(r0,.8),Mo=t.lerp(.27,.19,ut),So=t.lerp(.22,.135,ut),Ko=(1-r0)*(.012*Math.sin(8*a0+.4)+.007*Math.sin(13*a0+1.9));return[Math.sin(a0)*(Mo+Ko),G0,Math.cos(a0)*(So+Ko)-.005]}),null,t.mul3(h,1.05),(l0,r0,a0,O0)=>{const T0=Math.floor(O0/56)/10;return[.68+.32*T0,.75,.4*Math.pow(1-T0,1.5),0]}),n.add(ot(e,56,4,(l0,r0)=>{const a0=l0*L0;return[Math.sin(a0)*t.lerp(.19,.06,r0),1.405+.05*Math.sin(r0*Math.PI/2),Math.cos(a0)*t.lerp(.135,.055,r0)-.005]}),null,h,bt(.85)),n.add(new e.TorusGeometry(.055,.014,6,20),q(0,1.452,.004,0,1,1,1,Math.PI/2),U,bt(.9)),n.add(new e.SphereGeometry(.014,8,6),q(0,1.43,.062),C,[.9,.4,0,11]),Pe(n,[[-.16,1.37,0],[-.27,1.16,.08],[-.385,1.19,.19]],[.052,.044,.036],h,U),Pe(n,[[.16,1.37,0],[.25,1.11,.05],[.295,.91,.125]],[.052,.044,.036],h,U),n.add(new e.SphereGeometry(1,10,8),q(t.HAND[0],t.HAND[1],t.HAND[2],.4,.03,.026,.04),k,[.8,.5,0,0]),n.add(new e.SphereGeometry(1,10,8),q(.305,.875,.15,0,.026,.034,.03),k,[.8,.5,0,0]),s.add(I0(e,[0,1.41,-.005],[0,1.53,.008],.044,.04,10),null,_,[.85,.55,0,1]),$e(s,{y:1.585,s:1,SKIN:_,HAIR:E,bun:!0});const B0=q(0,1.672,.018,0,1,1,1,-.18,.06);s.add(ot(e,36,3,(l0,r0)=>{const a0=l0*L0,O0=.088+.1*r0;return[Math.sin(a0)*O0,.004+.014*r0*r0*(1-Math.cos(2*a0))/2+.005*Math.sin(3*a0)*r0,Math.cos(a0)*O0]}),B0,R,[.85,.8,.12,10]),s.add(new e.CylinderGeometry(.078,.088,.075,18).translate(0,.04,0),B0,R,[.9,.8,0,10]),s.add(new e.CylinderGeometry(.0895,.0895,.024,18,1,!0).translate(0,.014,0),B0,F,[.85,.6,0,0]);for(const l0 of[-1,1])s.add(new e.SphereGeometry(1,8,6),B0.clone().multiply(q(l0*.028,.02,-.092,0,.03,.018,.012)),F,[.8,.6,0,0]);const et=(l0,r0,a0,O0,T0)=>{for(let G0=0;G0<5;G0++){const ut=G0/5*L0;s.add(new e.SphereGeometry(T0,6,4),B0.clone().multiply(q(l0+Math.cos(ut)*T0,r0,a0+Math.sin(ut)*T0,0,1,.55,1)),O0,[.9,.6,.05,0])}s.add(new e.SphereGeometry(T0*.6,6,4),B0.clone().multiply(q(l0,r0+.004,a0)),i("#d9c27a"),[.9,.6,0,0])};et(.045,.08,.035,C,.014),et(.01,.083,.06,U,.012),et(.07,.07,-.005,C,.013),et(-.03,.08,.05,t.mul3(C,.6),.012);let zt=[.05,.075,0];for(let l0=0;l0<4;l0++){const r0=[zt[0]+.01,zt[1]+.035-l0*.004,zt[2]-.022*l0];s.add(I0(e,zt,r0,.007-l0*.0013,.006-l0*.0013,5),B0,F,[.85,.6,.3+l0*.3,0]),zt=r0}for(const l0 of[-1,1])s.add(ot(e,1,10,(r0,a0)=>[l0*.02+(r0-.5)*.032+l0*.012*a0+.008*Math.sin(a0*6+l0),1.672-.33*a0,-.09-.06*a0-.04*Math.sin(a0*Math.PI)],!1),null,F,(r0,a0,O0,T0)=>[.85,.6,.35+3.65*(Math.floor(T0/2)/10),0]);const Lt=s.build();return Lt.translate(-0,-1.455,-0),Lt.computeBoundingSphere(),{body:n.build(),head:Lt,tris:n.triangles+s.triangles}}function Ce(a){const n=Rt(e),s=i(a.smock),c=i(a.smockShade),L=i(a.skin),h=i(a.hair),_=i(a.hat),E=i(a.band),R=i(a.stem),F=i(a.poppy),C=[[0,.205],[.15,.2],[.45,.17],[.7,.15],[.85,.135],[.93,.1],[1,.05]],k=(H,Z)=>Math.pow(1-H,1.1)*(.012*Math.sin(7*Z+.5)+.007*Math.sin(12*Z+2));n.add(ot(e,48,14,(H,Z)=>{const o0=H*L0,f0=to(C,Z)+k(Z,o0);return[Math.sin(o0)*f0,.645*Z,Math.cos(o0)*f0*.85]}),null,(H,Z,o0,f0)=>{const H0=Math.floor(f0/48)/14,P0=k(H0,f0%48/48*L0)/.019;return t.mix3(c,s,t.clamp01(.75+.35*P0))},(H,Z,o0,f0)=>{const H0=Math.floor(f0/48)/14;return[.8+.2*H0,.88,.6*Math.pow(1-H0,2),0]}),n.add(new e.CylinderGeometry(.163,.168,.035,24,1,!0),q(0,.4,0,0,1,1,.85),c,bt(.8)),n.add(ot(e,30,2,(H,Z)=>{const o0=H*L0,f0=.05+.075*Z;return[Math.sin(o0)*f0,.648-.035*Z,Math.cos(o0)*f0*.9]}),null,i("#ece6d8"),[.9,.85,.15,0]),Pe(n,[[-.115,.6,0],[-.135,.5,.075],[-.035,.475,.15]],[.036,.03,.026],s,null),Pe(n,[[.115,.6,0],[.135,.5,.075],[.035,.475,.15]],[.036,.03,.026],s,null);for(const H of[-1,1])n.add(new e.SphereGeometry(.026,8,6),q(H*.026,.475,.155),L,[.85,.55,0,1]);n.add(I0(e,[0,.62,0],[0,.7,.006],.034,.032,8),null,L,[.85,.55,0,1]),$e(n,{y:.765,s:.86,SKIN:L,HAIR:h,bun:!1});const U=q(0,.836,.006,0,1,1,1,-.22,-.05);n.add(ot(e,30,3,(H,Z)=>{const o0=H*L0,f0=.07+.078*Z;return[Math.sin(o0)*f0,.003+.006*Z*Math.sin(2*o0+1),Math.cos(o0)*f0]}),U,_,[.85,.8,.08,10]),n.add(new e.CylinderGeometry(.066,.071,.055,16).translate(0,.03,0),U,_,[.9,.8,0,10]),n.add(new e.CylinderGeometry(.0725,.0725,.02,16,1,!0).translate(0,.012,0),U,E,[.85,.6,0,0]);const X=o.random(5150);for(let H=0;H<9;H++){const Z=H*2.4,o0=.025+H%3*.014,f0=[Math.cos(Z)*o0*1.6,.6+H%3*.032+X()*.02,.16+Math.sin(Z)*o0];n.add(I0(e,[0,.47,.155],f0,.0035,.0028,4),null,R,[.8,.7,.4,0]);const H0=q(f0[0],f0[1],f0[2],X()*L0,1,1,1,Math.PI+(X()-.5)*.7,(X()-.5)*.7);n.add(new e.SphereGeometry(.03,9,3,0,L0,0,1.3).translate(0,-.03,0).scale(1,.62,1),H0,P0=>t.mix3(i("#3a0e0b"),t.mul3(F,.92+.16*X()),t.sstep(-.001,-.006,P0.y)),[.85,.55,.6,9]),n.add(new e.SphereGeometry(.008,6,4),q(f0[0],f0[1]+.006,f0[2]),i("#1e1a16"),[.8,.6,0,0])}for(let H=0;H<2;H++){const Z=[.05-H*.1,.57,.19];n.add(I0(e,[0,.47,.155],Z,.003,.0025,4),null,R,[.8,.7,.4,0]),n.add(new e.SphereGeometry(1,7,5),q(Z[0],Z[1]-.012,Z[2]+.008,0,.011,.02,.011,.9),t.mix3(R,i("#8a9a5a"),.4),[.8,.8,.4,0])}for(let H=0;H<3;H++)n.add(I0(e,[0,.47,.155],[(H-1)*.06,.66+H*.02,.17-H*.02],.002,8e-4,3),null,t.mix3(R,i("#b8b070"),.4),[.85,.7,.8,0]);return{body:n.build(),tris:n.triangles}}function ze(a){const n=Rt(e),s=i(a.canopy),c=i(a.rim),L=i(a.shaft),h=i(a.rib),_=8,E=48,R=12,F=(C,k)=>{const U=C*L0,X=C*_%1,H=.03+.97*k,Z=Math.sin(Math.PI*X),o0=.5*H*(1-.035*Z*H),f0=.745-.168*Math.pow(H,1.3)-.012*Z*H+.022*Z*t.sstep(.84,1,H);return[Math.sin(U)*o0,f0,Math.cos(U)*o0]};n.add(ot(e,E,R,F),null,(C,k,U,X)=>{const H=X%E/E,Z=Math.floor(X/E)/R,o0=H*_%1;return t.mul3(Z>.9?c:s,.92+.08*Math.sin(Math.PI*o0))},(C,k,U,X)=>{const H=Math.floor(X/E)/R;return[.9,.5,.35*H*H,9]});for(let C=0;C<_;C++){const k=C/_,U=F(k,.5),X=F(k,1);U[1]-=.006,X[1]-=.004,n.add(I0(e,[0,.742,0],U,.0035,.0035,4),null,h,[.7,.5,.05,11]),n.add(I0(e,U,X,.0035,.003,4),null,h,[.7,.5,.15,11]),n.add(I0(e,[0,.5,0],U,.0025,.0025,3),null,h,[.6,.5,.05,11]),n.add(new e.SphereGeometry(.0065,6,4),q(X[0],X[1],X[2]),L,[.8,.5,.2,11])}return n.add(new e.CylinderGeometry(.013,.013,.03,10),q(0,.5,0),h,[.7,.5,0,11]),n.add(I0(e,[0,-.13,0],[0,.8,0],.0075,.0068,8),null,L,[.8,.6,0,6]),n.add(new e.ConeGeometry(.011,.045,8).translate(0,.822,0),null,L,[.85,.5,0,6]),n.add(new e.SphereGeometry(1,10,8),q(0,-.155,0,0,.016,.04,.016),L,[.8,.5,0,6]),{body:n.build(),tris:n.triangles}}const It=t.FIG_COLORS;await m();const Oe=Gt(Object.assign({},It.lowWoman,{skin:"#d8b8a0"}));await m();const d=Ce(Object.assign({},It.lowChild,{skin:"#dcbca4"})),M=ze(It.lowParasol);await m();const P=Gt(It.upWoman);await m();const W=Ce(It.upChild),I=ze(It.upParasol);y.figureTris=Oe.tris+d.tris+M.tris+P.tris+W.tris+I.tris,await S();const s0=b({wind:!0,side:e.DoubleSide}),j=b({wind:!0,side:e.DoubleSide,dither:Bt.echoDither,transparent:!1}),V=a=>(a.userData.ltCaster=!0,a),t0=V(new e.Mesh(Oe.body,s0));t0.name="poppy-camille",t0.position.set(t.LOWER_WOMAN[0],r(t.LOWER_WOMAN[0],t.LOWER_WOMAN[1])-.02,t.LOWER_WOMAN[1]),t0.rotation.y=t.LOW_YAW;const d0=V(new e.Mesh(Oe.head,s0));d0.name="poppy-camille-head",d0.position.set(...je),t0.add(d0);const h0=V(new e.Mesh(d.body,s0));h0.name="poppy-jean",h0.position.set(t.LOWER_CHILD[0],r(t.LOWER_CHILD[0],t.LOWER_CHILD[1])-.02,t.LOWER_CHILD[1]),h0.rotation.y=t.LOWC_YAW;const Y=V(new e.Mesh(M.body,s0));Y.name="poppy-blue-parasol",p.add(t0,h0,Y);const u0=new e.Group;u0.name="poppy-upper-pair";const S0=V(new e.Mesh(P.body,j)),C0=V(new e.Mesh(P.head,j));C0.position.set(...je),S0.add(C0);const _0=V(new e.Mesh(W.body,j)),z0=V(new e.Mesh(I.body,j));S0.name="poppy-upper-woman",_0.name="poppy-upper-child",z0.name="poppy-upper-parasol";const R0=new e.Vector3(...t.HAND),U0=new e.Euler(...t.PARASOL_TILT,"YXZ"),Q0=new e.Vector3(...t.UP_CHILD_OFF);z0.position.copy(R0),z0.rotation.copy(U0),S0.add(z0),_0.position.copy(Q0),u0.add(S0,_0),p.add(u0);const J0=()=>{const[a,n]=u.pathDir(u.S_UP);u0.position.set(t.UPPER_WOMAN[0],r(t.UPPER_WOMAN[0],t.UPPER_WOMAN[1])-.02,t.UPPER_WOMAN[1]),u0.rotation.set(0,Math.atan2(a,n),0),S0.position.set(0,0,0),S0.rotation.set(0,0,0),_0.position.copy(Q0)},vt=new e.Vector3,xt=()=>{u0.updateMatrixWorld(!0),_0.getWorldPosition(vt),_0.position.y=r(vt.x,vt.z)-u0.position.y-.02};J0(),xt();const We=new e.Vector3,De=new e.Quaternion,Ho=new e.Quaternion,Ua=new e.Euler,ho=()=>{t0.updateMatrixWorld(!0),We.copy(R0).applyMatrix4(t0.matrixWorld),Y.position.copy(We),Y.quaternion.copy(t0.quaternion).multiply(De.setFromEuler(U0))};ho();const Bo=Y.position.toArray(),le=[u0.position.x,u0.position.y+1.15,u0.position.z];l.anchors.parasol=Bo,l.anchors.upper=le;const vo=a=>{j.uniforms.uFgFade.value=t.clamp01(a)},Mt=t.ECHO,tt=u.ECHO_WALK,jt=l.uniforms.uTrail.value;jt.set(-100,0,u.S_UP-.5,0);let Eo=l.events.parasol,Ke=null,yo=!1;const $t=a=>a.map(n=>+n.toFixed(2)),Va=[{id:"poppy-echo",label:"让两个午后相遇",position:$t([t.UPPER_WOMAN[0],r(t.UPPER_WOMAN[0],t.UPPER_WOMAN[1])+1.9,t.UPPER_WOMAN[1]]),focus:()=>le.every(Number.isFinite)?le.slice():[t.UPPER_WOMAN[0],6,t.UPPER_WOMAN[1]],run(){return l.events.echo=l.state.clock,J0(),xt(),vo(1),u0.visible=!0,u0.userData.home=!1,jt.x=u.S_UP,jt.y=0,"坡顶那对母子沿着花间小路走下来，脚边的罂粟一朵朵开得更盛。走到你面前时，她们和这一对重合了 —— 原来是同一个下午。"}}];function Uo(a,n){l.events.parasol!==Eo&&(Eo=l.events.parasol,ho(),Ke=new e.CatmullRomCurve3(t.parasolPath(We.toArray()).map(h=>new e.Vector3(...h)),!1,"centripetal"));const s=a-l.events.parasol;if(Ke&&s>=0&&s<t.PARASOL_DUR){const h=t.clamp01(s/t.PARASOL_DUR),_=Math.sin(Math.PI*h);Ke.getPoint(t.parasolK(h),Y.position),Ho.setFromEuler(Ua.set(-.42+_*.6*Math.sin(s*1.7),_*s*2.3,.82+_*.9*Math.sin(s*1.1+.6),"YXZ")),Y.quaternion.copy(t0.quaternion).multiply(Ho)}else Ke=null,ho(),Y.rotateX(.025*Math.sin(a*1.3)),Y.rotateZ(.012*Math.sin(a*.9+.4));Y.position.toArray(Bo);const c=a-l.events.echo;let L=0;if(c>=0&&c<=tt+Mt.end){yo=!0;const h=t.lerp(u.S_UP,u.S_LOW,t.clamp01(c/tt));if(c<=tt){const R=u.pathAt(h),[F,C]=u.pathDir(h);u0.position.set(R[0],R[1]-.02+.022*Math.abs(Math.sin(c*5.2)),R[2]),u0.rotation.y=t.lerp(u0.rotation.y,Math.atan2(F,C),1-Math.exp(-n*4)),S0.rotation.z=.025*Math.sin(c*5.2),C0.rotation.y=.12*Math.sin(c*.7),_0.position.set(Q0.x,0,Q0.z+.12*Math.sin(c*6.1)),_0.rotation.z=.04*Math.sin(c*6.1),xt()}jt.x=h,jt.y=t.sstep(0,.8,c)*(1-t.sstep(tt+Mt.trailOut[0],tt+Mt.trailOut[1],c));const _=t.sstep(tt+Mt.fadeOut[0],tt+Mt.fadeOut[1],c),E=t.sstep(tt+Mt.fadeIn[0],tt+Mt.fadeIn[1],c);c>tt+Mt.home&&u0.userData.home!==!0&&(J0(),xt(),u0.userData.home=!0),c<=tt+Mt.home&&(u0.userData.home=!1),vo(c<tt+Mt.home?1-_:E),u0.visible=j.uniforms.uFgFade.value>.001,L=t.sstep(14,3,Math.hypot(u0.position.x-t.LOWER_WOMAN[0],u0.position.z-t.LOWER_WOMAN[1]))*(1-t.sstep(tt+1,tt+4,c))}else yo&&(yo=!1,J0(),xt(),vo(1),u0.visible=!0,jt.x=-100,jt.y=0),S0.rotation.z=.008*Math.sin(a*1.1),C0.rotation.y=.15*Math.sin(a*.23);t0.rotation.y=t.LOW_YAW+t.HEAD_TURN*.25*L,d0.rotation.y=t.HEAD_TURN*.35*L+.06*Math.sin(a*.37)*(1-L),d0.rotation.x=.03*Math.sin(a*.29+1.2),le[0]=u0.position.x,le[1]=u0.position.y+1.15,le[2]=u0.position.z,t0.position.y=r(t.LOWER_WOMAN[0],t.LOWER_WOMAN[1])-.02+.004*Math.sin(a*1.4),h0.rotation.y=t.LOWC_YAW+.12*Math.sin(a*.5),h0.rotation.x=.03*Math.sin(a*.8+.5)}const St=[];for(const[a,n,s,c,L]of[[t.BIG_TREE[0],t.BIG_TREE[1],"big",0,0],...t.GROVE.map(([h,_,E,R])=>[h,_,"round",E,R]),...t.POPLARS.map(([h,_,E,R])=>[h,_,"poplar",E,R]),...t.TREE_ROW,...t.HOUSE_SHRUBS.map(([h,_,E])=>[t.HOUSE[0]+h,t.HOUSE[1]+_,"bush",0,E]),...t.HEDGE]){const h=r(a,n)-.15;s==="big"?St.push({type:"circle",center:[a,n],radius:.75}):s==="bush"?St.push({type:"circle",center:[a,n],radius:L*.75,top:h+L*1.25}):t.outsideDist(a,n)<6&&St.push({type:"circle",center:[a,n],radius:.35+c*.02})}for(const a of t.HOUSE_BOXES)St.push({type:"box",min:a.min.slice(),max:a.max.slice()});for(const[a,n]of t.GARDEN_WALL){const s=r((a+n)/2,lt);St.push({type:"box",min:[a,lt-.22],max:[n,lt+.22],top:+(s+.7).toFixed(2)})}for(const[a,n,s]of t.HAYSTACKS)St.push({type:"circle",center:[a,n],radius:2.15*s});St.push({type:"circle",center:[t.EASEL[0],t.EASEL[1]],radius:.55}),St.push({type:"circle",center:[...t.LOWER_WOMAN],radius:.45}),St.push({type:"circle",center:[...t.LOWER_CHILD],radius:.3});const qa=a=>{const n=Number(a);return Number.isFinite(n)?Math.max(-1,Math.min(1,n)):0},xo=a=>{const n=a&&a.player&&a.player.position,s=n&&n.length>=3?[Number(n[0]),Number(n[1]),Number(n[2])]:null;return s&&s.every(Number.isFinite)?s:null},wo=(a,n,s)=>a?[t.lerp(a[0],n[0],s),t.lerp(a[1],n[1],s),t.lerp(a[2],n[2],s)]:n,ja=(a,n,s)=>[t.lerp(a[0],n[0],s),t.lerp(a[1],n[1],s),t.lerp(a[2],n[2],s)],ue=t.EASEL,Vo=t.VIEW_POS,qo=t.VIEW_TARGET,jo=r(t.BIG_TREE[0],t.BIG_TREE[1]),Kt=[t.BIG_TREE[0]+t.TREE_SEAT_OFF[0],jo,t.BIG_TREE[1]+t.TREE_SEAT_OFF[1]],$o=t.GARDEN_WALL_Z,Ye=t.HAYSTACKS[0],kt=[Ye[0]+t.HAY_SEAT_OFF[0],r(Ye[0]+t.HAY_SEAT_OFF[0],Ye[1]+t.HAY_SEAT_OFF[1]),Ye[1]+t.HAY_SEAT_OFF[1]];let $a=0,go=0,Ka=0;const Ya=[{id:"poppy-easel",label:"站到莫奈的画架后",radius:2.2,position:$t([ue[0],Ne+1.2,ue[1]+.9]),use(a){const n=xo(a);let s=0,c=0,L=0;const h=[ue[0]-.32,Ne+1.62,ue[1]+1.45];return{hint:"画家的位置 · W 走进画里 · S 退回画架后 · F 离开",update(_,E){const R=me(_);s+=R;const F=qa(E&&E.forward);F>.4?L=1:F<-.4&&(L=0),c+=(L-c)*(1-Math.exp(-R*1.4));const C=t.ease(c),k=ja(h,Vo,C);return{eye:wo(n,k,t.sstep(0,.9,s)),yaw:t.yawTo(k,qo),pitch:t.lerp(-.1,t.pitchTo(Vo,qo),C)}},exit(){return{feet:[ue[0]-.4,ue[1]+1.7]}}}}},{id:"poppy-tree",label:"在坡顶大树下坐一会儿",radius:2.4,position:$t([Kt[0],jo+.9,Kt[2]]),use(a){const n=xo(a);let s=0;const c=[Kt[0],Kt[1]+1.02,Kt[2]],L=[6,1.2,-4];return{hint:"靠着树干坐下 · 整面罂粟坡在脚下 · F 起身",update(h){return s+=me(h),{eye:wo(n,[c[0],c[1]+.004*Math.sin(s*1.3),c[2]],t.sstep(0,.9,s)),yaw:t.yawTo(c,L),pitch:-.05}},exit(){return{feet:[Kt[0]+.8,Kt[2]+.8]}}}}},{id:"poppy-camille",label:"向撑蓝伞的夫人问好",radius:2,position:$t([t.LOWER_WOMAN[0],t0.position.y+1.2,t.LOWER_WOMAN[1]]),use(){const a=["她把蓝伞往肩后一偏，笑着说：「让在前面摘花呢，别走太快。」","「克劳德在那边画画，说今天的云太好了，不能浪费。」","「风一吹，整面坡都在动。你看，罂粟比昨天又多了。」","她低头看了看小让手里那一把红花：「够了，够了，再摘就拿不住了。」"];return a[$a++%a.length]}},{id:"poppy-jean",label:"和小让一起摘罂粟",radius:1.8,position:$t([t.LOWER_CHILD[0],h0.position.y+.7,t.LOWER_CHILD[1]]),use(){return go++,go===1?"你帮小让摘了一朵最红的。他把它插进花束最中间，认真地数了一遍。":`你又帮他摘了一朵。他的小手里已经有 ${7+go} 朵罂粟了，说要带回去给爸爸。`}},{id:"poppy-gate",label:"推开农舍的院门",radius:2.2,position:$t([t.HOUSE[0],r(t.HOUSE[0],$o)+1,$o+.6]),use(){const a=["院门吱呀一声开了。院子里晒着白床单，鸡在墙根下打盹，屋里没有人。","粉红色的屋顶在树影里很安静，窗台上摆着一罐刚摘的罂粟。","你把门轻轻带上了。"];return a[Ka++%a.length]}},{id:"poppy-haystack",label:"靠着草垛晒太阳",radius:2.4,position:$t([kt[0],kt[1]+.8,kt[2]]),use(a){const n=xo(a);let s=0;const c=[kt[0],kt[1]+.95,kt[2]],L=[10,1.5,-10];return{hint:"背靠暖烘烘的草垛 · 远处是罂粟坡和那棵大树 · F 起身",update(h){return s+=me(h),{eye:wo(n,c,t.sstep(0,.9,s)),yaw:t.yawTo(c,L),pitch:-.02}},exit(){return{feet:[kt[0]-.9,kt[2]]}}}}}];Uo(0,0);let bo=!1;const Za=[f,Ct&&Ct.material.uniforms.uFgMap.value].filter(Boolean);return{group:p,actions:Va,interactables:Ya,blockers:St,hazards:[],details:["坡顶那棵高树：下部浓密的深绿树冠，中间一段细细的树干，顶上一团稀疏透光的叶子，风来时整棵树都在轻轻摇","地平线上一排圆树和粉红瓦顶的农舍，院墙里晒着白床单；更远处，阿让特伊的两座尖塔溶在蓝灰的薄霭里"],stats:{echoWalk:+tt.toFixed(1),trees:t.GROVE.length+t.POPLARS.length+t.TREE_ROW.length+t.HEDGE.length+t.FAR_COPSES.length+1,leafCards:y.cards,crownCores:y.cores,figureTris:y.figureTris,figSolidTris:y.solidTris,figYields:g},update(a,n){bo||Uo(Number.isFinite(a)?a:0,me(n))},setEntrance(a){t.clamp01(Number.isFinite(a)?a:1)},setExploring(){},dispose(){if(bo)return;bo=!0;const a=new Set,n=new Set;p.traverse(s=>{s.geometry&&!a.has(s.geometry)&&(a.add(s.geometry),s.geometry.dispose());const c=s.material?Array.isArray(s.material)?s.material:[s.material]:[];for(const L of c)n.has(L)||(n.add(L),L.dispose())});for(const s of N)s&&typeof s.dispose=="function"&&!n.has(s)&&s.dispose();for(const s of Za)s.dispose()}}}const mr={"poppy-gust":{duration:10,positions:[[-4.5,2.4,8.5],[-2,3.6,4]],targets:[[-30,5,-42],[-6,1.8,-8]],fov:54,roll:.015},"poppy-parasol":{duration:14,positions:[[5.4,1.75,10.4],[3,4.6,12]],targets:[[2.7,1.6,7.2],[-6.5,7,-10]],fov:50,roll:-.015},"poppy-echo":{duration:18,positions:[[-9.5,6.8,-24.5],[2.4,3,-3]],targets:[[-22.5,5,-35.5],[-5.5,1.3,-8]],fov:46,roll:0}},hr=["斜落画面的罂粟坡：近处是会随风弯腰的整朵罂粟，远处退成一颗颗朱红厚涂色点","灰紫、草青、麦黄交织的长草甸，一直铺到那排圆树和粉红屋顶的农舍","整幅漂移的油彩积云，云影一片片从田野上走过，地平线溶进蓝灰薄霭","坡顶与身前的两对母子、那把蓝伞；路边有毛茛、雏菊、矢车菊和白粉蝶","画家身后的画架上，是一张还没画完的同一个下午","漫步可登上坡顶大树、躺进花丛、推开农舍院门、去草垛边晒太阳"],vr=["poppy-gust","poppy-parasol","poppy-echo"];async function gr(o,e){const t=e&&typeof e.yieldFrame=="function"?e.yieldFrame:null,l=async()=>{t&&await t()};o&&o.isTexture&&(o.userData.keep=!0);const u=new Xa;u.name="poppy-field-argenteuil";const r=is(Lo),w={THREE:Lo,layout:rs,shared:r,glow:o,root:u,yieldFrame:l,random:G=>Qa(G),light:null},i=await Ga(Lo,l);await l();const p=await Ts(w);w.light=p,u.add(p.group),await l();const v=await or(w);u.add(v.group),await l();const g=await fr(w);u.add(g.group),await l();const m=[p,v,g],S=new Map;for(const G of m)for(const n0 of G.actions||[])S.set(n0.id,n0);const N=vr.map(G=>S.get(G)).filter(Boolean).map(G=>{const n0=G.shot||mr[G.id];return n0?Object.assign(G,{shot:n0}):G}),y=(G,n0)=>{let i0=v.heightAt?v.heightAt(G,n0):Oo(G,n0);return Number.isFinite(i0)||(i0=Oo(G,n0)),i0},f={spawn:[Ie[0],+y(Ie[0],Ie[1]).toFixed(3),Ie[1]],eyeHeight:Ca,heightAt:y,spawnTarget:za.slice(),speed:Oa,flyCeiling:Wa,bounds:{type:Go.type,points:Go.points.map(G=>G.slice())},edge:{...Da},blockers:m.flatMap(G=>G.blockers||[]),hazards:m.flatMap(G=>G.hazards||[]),interactables:m.flatMap(G=>G.interactables||[])};let b=0,x=!0,D=!1,z=1,A=!1;function B(G){G=Math.min(1,Math.max(0,Number.isFinite(G)?G:1)),z=G,r.uniforms.uEntrance.value=G;for(const n0 of m)n0.setEntrance&&n0.setEntrance(G)}function e0(G,n0,i0){if(A)return;const M0=x?me(n0):0;b+=M0,r.state.clock=b,r.state.dt=M0,r.state.camera=i0||null,r.state.motion=x,r.uniforms.uTime.value=b;for(const O of m)O.update&&O.update(b,M0,i0)}function w0(G){if(G=!!G,G!==D){D=G,r.state.exploring=G,r.uniforms.uExplore.value=G?1:0;for(const n0 of m)n0.setExploring&&n0.setExploring(G);f.blockers=m.flatMap(n0=>n0.blockers||[]),f.hazards=m.flatMap(n0=>n0.hazards||[]),f.interactables=m.flatMap(n0=>n0.interactables||[])}}function $(){for(const G of m)G.prepareExplore&&G.prepareExplore()}function m0(){if(!A){A=!0;for(const G of[...m].reverse())try{G.dispose&&G.dispose()}catch(n0){console.error(n0)}}}return B(1),e0(0,0),{group:u,view:{position:[...Dt],target:[...ve],fov:ma,exposure:.85,environment:.2,bloom:[.14,.4,.97],background:va,orbitScale:ha,...p.view||{}},details:m.flatMap(G=>G.details||[]).concat(hr).slice(0,8),actions:N,explore:f,get entranceValue(){return z},setEntrance:B,setMotion(G){x=!!G},setExploring:w0,prepareExplore:$,interact(G){const n0=N[G];n0&&typeof n0.react=="function"&&n0.react()},update:e0,dispose:m0,stats:Object.assign({pathLength:+i.len.toFixed(1),echoWalk:+i.ECHO_WALK.toFixed(1)},...m.map(G=>G.stats||{}))}}const br={subtitle:"The same afternoon, walking toward you.",location:"ARGENTEUIL · SUMMER 1873",caption:"风从坡顶吹下来，一整面山坡的罂粟都亮了。",poem:`同一个下午走了两遍：
一遍在坡顶，一遍在你面前。`,action:"让两个午后相遇",response:"愿你记得的每一个午后，都还在花田里慢慢走着。",transition:"走进，六月风里的罂粟坡。",features:["斜落画面的罂粟坡与灰紫长草甸","漂移的油彩积云与掠过田野的云影","坡顶与身前的两对母子、那把蓝伞"],chord:[53,60,64,69]};export{gr as createScene,br as story};
