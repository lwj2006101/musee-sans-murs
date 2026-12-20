import{s as Ta,b as yo,G as Ba,a8 as Po}from"./three-WDu9lCLB.js";import{s as Ca}from"./index-4nYvZeOU.js";const Uo=Math.PI*2,Me=o=>Math.min(1,Math.max(0,o)),Mt=(o,t,e)=>{const c=Me((e-o)/(t-o));return c*c*(3-2*c)},Pa=Mt,Ne=(o,t,e)=>o+(t-o)*e,Ia=Ne,Oa=(o,t=0)=>Number.isFinite(o)?o:t,Da=o=>(o=Me(o),o*o*o*(o*(o*6-15)+10)),Va=(o,t)=>Math.atan2(-o,-t);function Ra(o,t){const e=Math.sin(o*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Ce(o,t){let e=Math.imul(o|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),e^=e>>>16,(e>>>0)/4294967296}function Ko(o,t){const e=Math.floor(o),c=Math.floor(t),u=o-e,l=t-c,h=u*u*(3-2*u),y=l*l*(3-2*l),k=Ce(e,c),I=Ce(e+1,c),L=Ce(e,c+1),D=Ce(e+1,c+1);return k+(I-k)*h+(L-k)*y+(k-I-L+D)*h*y}function Ve(o,t,e=4){let c=0,u=.5,l=1;for(let h=0;h<e;h++)c+=u*Ko(o*l+h*17.3,t*l-h*9.1),l*=2.03,u*=.5;return c}const te=[0,2.75,.4],Je=[-3.2,3.55,-80],qo=Je,jo=50,Yo=30,Xo={exposure:.9,environment:.12,bloom:[.14,.5,.86],background:"#8d8a95"},Pe=Math.atan2(-(Je[0]-te[0]),-(Je[2]-te[2])),Xe=(()=>{const o=[.32,.2,-.93],t=Math.hypot(o[0],o[1],o[2]);return o.map(e=>e/t)})(),Ea=[1,.88,.8],Ga=[.66,.64,.71],Ha=[.5,.49,.55],Ua={base:.0035,den:.0076,fall:.105},Ka={horizon:[.262,.256,.298],zenith:[.318,.302,.344],low:[.232,.23,.27],glow:[.42,.34,.29]},qa=1500,ja=[0,0,-50],Ya=0,po=(()=>{const o=Math.hypot(1,-.28);return[1/o,-.28/o]})(),Xa=[-po[1],po[0]],Za=[.55,-.35],Jt={x:-10,z:-62,rx:27,rz:9.5,ang:-.2},Ot=[-4.5,.02,-51.6],gt={x0:-16.2,x1:-7,z0:15.15,z1:16.85,top:.74},ye={x:-14.6,z:18.55,heading:Math.PI/2},Nt={x:4.4,z:6.8},Zo=[[22,24,1],[28.6,30.8,.9]],$t={x0:-160,x1:330,z0:-80,z1:170},Qo={x0:-300,z0:-262,step:2,nx:312,nz:214},Jo=[[-120,300],[-75,170],[-52,110],[-30,62],[-16,30],[-8.6,14],[-4.4,5],[-2.7,-1.2],[-1.3,-6.4],[2.2,-12.2],[7.6,-16.2],[15.5,-18.9],[28,-22.4],[48,-27.8],[80,-35.6],[125,-45.5],[190,-60],[280,-82],[380,-108],[520,-146]],it=(()=>{const o=Jo,t=[];for(let e=0;e<o.length-1;e++){const c=o[Math.max(0,e-1)],u=o[e],l=o[e+1],h=o[Math.min(o.length-1,e+2)],y=Math.max(2,Math.min(10,Math.round(Math.hypot(l[0]-u[0],l[1]-u[1])/4)));for(let k=0;k<y;k++){const I=k/y,L=I*I,D=L*I,K=(B,C,F,R)=>.5*(2*C+(-B+F)*I+(2*B-5*C+4*F-R)*L+(-B+3*C-3*F+R)*D);t.push([K(c[0],u[0],l[0],h[0]),K(c[1],u[1],l[1],h[1])])}}return t.push(o[o.length-1].slice()),t})(),ke=(()=>{const o=it.length,t=[];for(let e=0;e<o-1;e++){let[c,u]=it[e],[l,h]=it[e+1],y=l-c,k=h-u;e===0&&(c-=y*40,u-=k*40,y=l-c,k=h-u),e===o-2&&(y*=41,k*=41),t.push([c,u,y,k,y*y+k*k||1e-9])}return t})();function $e(o,t,e){let c=((t-o[0])*o[2]+(e-o[1])*o[3])/o[4];c=c<0?0:c>1?1:c;const u=o[0]+o[2]*c-t,l=o[1]+o[3]*c-e;return u*u+l*l}const Qa=(()=>{const l=new Array(3900),h=20*Math.SQRT1_2;for(let y=0;y<50;y++)for(let k=0;k<78;k++){const I=-720+(k+.5)*20,L=-680+(y+.5)*20,D=ke.map(C=>Math.sqrt($e(C,I,L)));let K=1e9;for(const C of D)C<K&&(K=C);const B=[];D.forEach((C,F)=>{C<=K+2*h+.01&&B.push(F)}),l[y*78+k]=B}return{x0:-720,z0:-680,cs:20,nx:78,nz:50,cells:l}})();function Ee(o,t){const e=Qa,c=Math.floor((o-e.x0)/e.cs),u=Math.floor((t-e.z0)/e.cs),l=c>=0&&u>=0&&c<e.nx&&u<e.nz?e.cells[u*e.nx+c]:null;let h=1e9,y=0;if(l)for(let I=0;I<l.length;I++){const L=$e(ke[l[I]],o,t);L<h&&(h=L,y=l[I])}else for(let I=0;I<ke.length;I++){const L=$e(ke[I],o,t);L<h&&(h=L,y=I)}const k=ke[y];return Math.sqrt(h)*(k[2]*(t-k[1])-k[3]*(o-k[0])>0?1:-1)}function $o(o,t){const e=o-Jt.x,c=t-Jt.z,u=Math.cos(Jt.ang),l=Math.sin(Jt.ang);return[e*u-c*l,e*l+c*u]}function to(o,t){const[e,c]=$o(o,t),u=Math.atan2(c/Jt.rz,e/Jt.rx);return Math.hypot(e/Jt.rx,c/Jt.rz)*(1+.07*Math.sin(u*3+.8)+.05*Math.sin(u*5+2.1))}const bo=(o,t)=>(1-to(o,t))*10,So=o=>-150-18*Math.sin(o*.011+.7)-10*Math.sin(o*.027)+34*Math.exp(-(((o-75)/48)**2))+8*Math.exp(-(((o+60)/40)**2)),ta=o=>-215+15*Math.sin(o*.013)+6*Math.sin(o*.041+1),eo=(o,t)=>Math.max(So(o)-t,ta(t)-o);function Ut(o,t,e=Ee(o,t)){const c=.95*Mt(-.6,2.8,e),u=e<0?-Math.min(2.4,-e*.33):0,l=(Ve(o*.045,t*.045,3)-.45)*.95*Mt(2,14,e),h=.26*(Ve(o*.13+3.1,t*.13-1.7,2)-.4)*Mt(1,6,e),y=.016*Math.max(0,e-18)-4e-5*Math.max(0,e-18)**2;return c+u+l+h+Math.max(0,y)-.25}function ea(o,t){const e=to(o,t),c=1.85*Mt(0,.55,1-e)+.35*(Ve(o*.09,t*.09,2)-.4)*Mt(.2,.6,1-e);return e<1?c-.22:-.22-Math.min(1.4,(e-1)*6)}function Lo(o,t){const e=eo(o,t);return e<0?-.3-Math.min(2,-e*.1):-.25+1.2*Mt(0,7,e)+4.5*Ve(o*.008,t*.008,3)*Mt(6,60,e)}function zo(o,t,e=0){return o>$t.x0+e&&o<$t.x1-e&&t>$t.z0+e&&t<$t.z1-e}const Ao=(o,t)=>{const e=Ut(o,t);return Number.isFinite(e)?Math.max(-2.6,e):0},Ja=Ao;function oa(o,t){const e=o>-260&&t>-200?Ee(o,t):-60,c=bo(o,t),u=eo(o,t);let l=-2.5;return e>-8&&zo(o,t)&&(l=Math.max(l,Ut(o,t,e))),c>-4&&(l=Math.max(l,ea(o,t))),u>-10&&(l=Math.max(l,Lo(o,t))),l}function aa(o,t){const e=o>-260&&t>-200?Ee(o,t):-60;return Math.max(e,bo(o,t),eo(o,t))}function $a(o,t){if(zo(o,t,5))return-4;let e=Lo(o,t);return o>-260&&(e=Math.max(e,Ut(o,t))),e}function ts(o,t,e=.1){const c=o-te[0],u=t-te[2],l=-Math.sin(Pe)*c-Math.cos(Pe)*u;if(l<.5)return!1;const h=Math.cos(Pe)*c-Math.sin(Pe)*u;return Math.abs(h)/l<.88+e}function es(o,t,e,c,u,l){const h=[];let y=o;for(;y<t-1e-6;){h.push(y);let k=y>=e-1e-6&&y<c-1e-6?u:l;y<e&&y+k>e&&(k=e-y),y+k>t&&(k=t-y),y+=Math.max(.05,k)}return h.push(t),h}const os={x:[$t.x0,$t.x1,-48,120,.85,3.6],z:[$t.z0,$t.z1,-36,92,.85,3.6]},as={x:[-720,820,0,0,8,8],z:[-660,280,0,0,8,8]},ss={rings:22,segs:72,reach:1.32,pow:1.15};let We=null,qe=null;function sa(o){return We?Promise.resolve(We):qe||(qe=(async()=>{const{nx:t,nz:e,x0:c,z0:u,step:l}=Qo,h=new Float32Array(t*e),y=new Float32Array(t*e);for(let L=0;L<e;L++){(L&15)===15&&o&&await o();for(let D=0;D<t;D++){const K=c+D*l,B=u+L*l;h[L*t+D]=aa(K,B),y[L*t+D]=oa(K,B)}}const k=new Uint8Array(t*e*4);for(let L=0;L<t*e;L++)k[L*4]=Math.round(Me((h[L]+24)/48)*255),k[L*4+1]=Math.round(Me((y[L]+4)/20)*255),k[L*4+2]=0,k[L*4+3]=255;const I=(L,D,K,B)=>{const C=(D-c)/l,F=(K-u)/l;if(!(C>=0&&F>=0&&C<t-1&&F<e-1))return B;const R=Math.floor(C),t0=Math.floor(F),U=C-R,r0=F-t0,Z=t0*t+R;return(L[Z]*(1-U)+L[Z+1]*U)*(1-r0)+(L[Z+t]*(1-U)+L[Z+t+1]*U)*r0};return We={nx:t,nz:e,x0:c,z0:u,step:l,sd:h,gh:y,rgba:k,box:[c,u,1/(t*l),1/(e*l)],sdAt:(L,D)=>I(h,L,D,-40),groundAt:(L,D)=>I(y,L,D,-2.5)},We})(),qe)}function na(){if(!We)throw new Error("layout.buildGrid() has not finished");return We}const ns={isle:[[.205,.192,.262],[.262,.205,.238],[.262,.228,.172],[.188,.215,.212],[.232,.222,.29]],far:[[.215,.205,.27],[.24,.215,.25],[.22,.225,.25]],willow:[[.4,.25,.13],[.36,.22,.16],[.28,.22,.27],[.42,.3,.16]],poplar:[[.23,.21,.27],[.29,.22,.2],[.27,.25,.2],[.21,.22,.24]],reed:[[.4,.33,.21],[.36,.3,.22],[.44,.37,.25]],bark:[.2,.18,.19],barkDark:[.12,.11,.12]},is={skyTop:"#9d95a0",skyMid:"#a19aa1",mistHorizon:"#9d9ca4",isleTrees:"#857a88",isleTrunks:"#7c7a8f",farTreesLeft:"#757086",farTreesRight:"#797c81",floesFar:"#87848f",waterMid:"#7a7685",waterNear:"#5f6a7e",isleReflection:"#7e6a6c",waterRight:"#827c86",snowLit:"#c2b8c1",snowShade:"#a09194",snowMid:"#868291"},cs=[[-8.9285,1.635,-62.2196,23.6726],[-26.8007,1.3813,-65.0371,22.1162],[-9.1721,1.644,-63.7882,24.795],[-12.2324,1.6183,-65.1262,27.0995],[-15.7727,1.6274,-65.3167,28.9523],[-10.2134,1.6302,-63.3295,26.8624],[-25.3668,1.4965,-64.3948,23.1166],[-5.8849,1.6208,-60.5489,23.8762],[-2.2838,1.5819,-56.8891,20.0524],[-5.669,1.593,-57.4477,24.4095],[-11.8573,1.6244,-66.4178,25.8368],[-24.6958,1.452,-63.4629,22.5893],[-5.7379,1.601,-58.1935,22.7409],[-2.3345,1.5898,-59.6779,19.2643],[-14.0051,1.619,-64.7087,25.9263],[-6.1392,1.6494,-63.0897,24.0763],[-6.7594,1.6646,-65.1155,23.1961],[-6.0832,1.6435,-62.5683,24.887],[-12.2658,1.6068,-60.8658,25.7725],[-11.7806,1.6041,-59.2517,27.7108]],rs=[[-22.659,1.2356,-67.876,11.8107,3.0409],[6.5637,.8804,-57.9538,10.3709,4.115],[-19.8475,.6986,-57.9945,11.3675,3.5382],[7.8882,.3449,-54.7844,11.0356,4.4337],[-5.5529,1.4247,-56.0139,8.8102,4.4437],[-14.8419,1.261,-56.9032,11.8745,3.1539],[5.0115,1.3047,-60.428,10.9192,3.4472],[-26.0227,1e-4,-59.9405,10.8944,3.4434],[2.1678,1.1131,-65.0459,10.132,3.3517]],ls=[[4.4655,.0816,-52.8897,1.4159],[11.8066,0,-57.6558,1.7403],[13.9315,0,-61.0836,1.6143],[4.9014,0,-67.1905,1.2232],[-15.3982,0,-71.8301,1.2001],[-1.0949,0,-52.1069,1.1923],[-25.2855,0,-72.0442,1.6795],[-3.7012,.1404,-68.2746,1.3167],[-21.2507,0,-56.4111,1.6957],[15.1729,0,-59.2604,1.4501],[-16.826,.014,-71.1643,1.2931],[1.8175,0,-51.8103,1.3592],[11.1723,.0316,-57.9087,1.1323],[-6.818,.1694,-53.0447,1.9199],[-6.6421,.4253,-53.6269,1.1501],[-16.6609,0,-71.723,1.8655],[-2.2146,0,-69.635,1.2221],[10.5598,.0273,-55.2706,1.1488],[-19.3195,.093,-55.8964,1.7945],[15.4467,0,-59.4834,1.5537],[5.6707,.4053,-54.0644,1.1851],[10.1167,.1889,-63.8768,1.8134],[-12.3962,0,-71.9319,1.3183],[15.911,0,-58.205,1.9375],[-5.9902,0,-69.5809,1.5681],[-31.7506,0,-70.6646,1.3584],[13.0142,0,-55.181,1.8155],[-19.7585,0,-71.7476,1.7998],[6.1632,0,-52.7464,1.6526],[-.076,.1912,-67.4227,1.3259],[10.222,0,-54.1044,1.551],[-15.2931,0,-72.1165,1.3488],[-26.9422,0,-71.0981,1.2407],[-29.8526,0,-59.7129,1.1483],[-28.557,0,-60.3542,1.4718],[-14.2066,.2344,-70.2853,1.8298]],fs=[[12.1032,0,-57.1384],[14.3004,0,-61.159],[4.2039,0,-67.6978],[-1.0068,0,-52.5539],[-3.0466,0,-67.4229],[-17.3718,0,-70.8063],[1.4029,0,-50.992],[11.0643,0,-58.3024],[-7.3541,0,-53.9637],[-16.2515,0,-70.9365],[-1.2645,0,-70.6035],[-19.9049,0,-55.8934],[5.9307,0,-53.8315],[9.3793,0,-64.2957],[-12.975,0,-71.4532],[-6.1386,0,-69.4753],[13.5089,0,-54.7566],[6.6409,0,-53.014],[-14.5747,0,-73.113],[-27.4372,0,-71.9211],[-14.6897,0,-71.0099]],us=[["r",-307.9401,2.9107,-151.0937,10.282,5.5718,34,2.2,1],["p",-289.5781,2.6357,-135.1028,10.9686,0,55,1.9,1.4],["r",-269.671,2.3279,-134.6114,12.532,4.5408,34,2.2,1],["r",-207.2406,1.089,-155.2487,12.935,5.8319,34,2.2,1],["r",-192.8128,.9855,-152.1825,12.2078,4.1949,34,2.2,1],["r",-120.4495,.3964,-143.4377,14.2957,4.3328,34,2.2,1],["r",-109.7885,.9552,-145.5253,16.6245,5.1023,34,2.2,1],["p",-98.3351,1.1078,-151.3071,19.6833,0,55,1.9,1.4],["r",-93.0737,.8099,-139.8638,21.2889,6.1171,34,2.2,1],["r",-79.5911,1.0844,-147.4683,23.5281,6.1297,34,2.2,1],["r",-70.1343,.9664,-141.0227,25.8951,5.8194,34,2.2,1],["r",-61.6614,1.0727,-147.7491,22.7086,5.5307,34,2.2,1],["p",-53.3264,1.2985,-156.4757,23.0548,0,55,1.9,1.4],["r",-47.7759,1.3246,-158.9847,19.8334,5.4344,34,2.2,1],["r",-36.7879,.2688,-144.1817,19.765,4.8023,34,2.2,1],["r",-28.3239,1.4978,-171.7962,15.4224,6.1544,34,2.2,1],["p",-15.6143,1.4539,-177.2818,14.2753,0,55,1.9,1.4],["r",-3.0305,1.0044,-168.9207,11.5283,6.7534,34,2.2,1],["r",1.9961,1.3781,-183.7026,11.3719,6.8884,34,2.2,1],["p",33.1575,.341,-161.0749,16.1255,0,55,1.9,1.4],["r",50.5841,1.5968,-178.2933,18.2039,5.419,34,2.2,1],["r",61.1625,1.5649,-173.4521,21.2532,5.7151,34,2.2,1],["p",66.2228,1.5131,-170.5594,20.2564,0,55,1.9,1.4],["p",74.6325,1.3551,-164.603,25.2894,0,55,1.9,1.4],["p",85.6019,1.2512,-162.0861,21.5574,0,55,1.9,1.4],["p",96.0536,1.0367,-157.666,19.5756,0,55,1.9,1.4],["r",109.1606,1.2611,-167.8481,16.6114,4.6603,34,2.2,1],["r",129.3726,.9515,-159.3655,12.2145,6.7369,34,2.2,1],["p",152.7831,1.5258,-172.5633,11.4378,0,55,1.9,1.4],["r",205.187,1.3015,-169.0873,12.6675,4.7025,34,2.2,1],["r",306.8288,.379,-148.2338,11.1425,4.413,34,2.2,1],["r",314.3805,.9761,-153.3297,12.2069,4.0054,34,2.2,1],["p",337.6368,.9521,-143.1245,10.3079,0,55,1.9,1.4],["p",17,.7121,-165.2916,31,0,70,1.6,1],["r",-230.2165,.8051,-126.7575,15.4525,4.0995,28,2.4,1],["r",-239.4534,.9718,-101.5369,13.9071,5.0588,28,2.4,1],["r",-245.6548,1.0311,-73.7022,18.038,4.515,28,2.4,1],["r",-246.8374,1.1896,-48.5592,14.9002,4.2041,28,2.4,1],["r",-212.3975,.4938,5.318,14.6674,4.9952,28,2.4,1],["r",-221.0185,1.1111,20.8353,16.9143,4.684,28,2.4,1],["r",-216.7794,1.0135,36.1395,12.4129,4.6928,28,2.4,1],["r",-208.3912,.3163,45.7934,10.0032,5.37,28,2.4,1],["r",-223.4649,1.0968,64.3028,14.1488,4.471,28,2.4,1],["r",-229.0995,1.3122,91.5162,18.634,4.7612,28,2.4,1],["r",-206.9176,.2987,113.4268,17.6468,5.3828,28,2.4,1],["r",-212.5579,1.0198,134.9505,15.0808,4.5314,28,2.4,1],["r",-202.9901,.9411,151.7376,17.8198,4.9392,28,2.4,1],["r",-200.9877,.3025,173.9793,10.1382,4.6042,28,2.4,1],["r",-214.2805,.9525,203.2784,18.2437,5.7883,28,2.4,1],["r",-235.1388,1.0358,253.1471,12.1969,4.3239,28,2.4,1],["r",-233.9251,1.0003,264.6233,17.216,4.9619,28,2.4,1],["r",-244.6254,1.555,278.9297,16.5159,5.0003,28,2.4,1]],vs={x0:28,x1:60,step:2.2,zAt:o=>So(o)+9+(o-28)*.05,rails:[.9,1.9],postTop:2.3},ia=[[8.8243,.6616,9.7633,2.4004,8.794957462605089,3.0619496530192105,9.624544694949872],[15.1394,.7222,8.3465,2.5561,15.192925686505623,3.2782796865191255,8.482432731660083],[22.3447,.8444,7.062,2.7313,22.43364526615478,3.575635707942844,7.140748246083967],[29.4842,.8577,6.7541,2.7743,29.370315624284558,3.632018386460416,6.668614213168621],[36.5624,.7534,5.0672,2.332,36.419877717085186,3.0854146160653544,5.111133172945119],[44.3861,.6087,4.8353,2.5909,44.525868759327565,3.1995514084609904,4.950721679581329],[-7.7918,.7299,25.0952,3.1469,-7.88522856370546,3.8767828431380056,25.179100129730067],[-10.6034,.7325,33.0149,2.5939,-10.721749418810942,3.3263931386263756,33.00275567723438],[-13.8263,.6366,44.3255,2.4116,-13.761093573551625,3.0482209532390225,44.47358594064135],[-18.7257,.7756,55.4933,3.1556,-18.859226990561,3.9311967313158434,55.34763840907254]],xo=[[-21.61772240465507,.7125,60.08652746677399,26.8113],[-14.732876731269062,.8347,61.231020310986786,26.6658],[-8.201386371068656,.7984,59.622832890320566,23.1667],[-.8590565734542892,.7085,58.52920694258064,26.9747],[7.460094712395222,.8836,59.22328560091555,27.811],[13.509547248482704,1.0481,57.60591661883518,27.4963],[20.735092285368594,1.1271,57.35843910053372,22.9479],[29.21171895051375,1.1088,57.75823984593153,26.9551],[35.553679942991586,1.3572,55.7792440129444,23.8383],[43.5995637380518,1.5572,55.90321662127972,25.356],[49.14961382560432,1.4957,54.42519997572526,23.3852],[58.16076386561616,1.4264,54.34555070530623,25.7797],[65.2035958451219,1.4472,53.64623746015131,27.6415],[70.9098144917749,1.5113,52.63905753921718,24.1678],[78.49122827937826,1.5408,52.823868052475156,26.3265],[85.59948096657172,1.4693,52.52801873534918,27.5728]],hs=[[48,1.458,76,17,5.4043],[70,1.5254,70,19,6.1877],[58,1.4359,96,16,5.9303],[-2,.8909,82,15,6.4132]],ms=[[99.3719,1.5581,55.8125,.7229],[63.69,.5018,-12.2641,1.0191],[13.3511,.5806,4.3233,1.073],[54.4007,1.3169,52.1989,1.227],[34.3241,1.3093,70.3094,.8476],[24.7922,1.0212,38.079,.8506],[34.2918,.6826,4.7809,1.2624],[40.6895,.4276,-17.0285,.8017],[30.2765,.6913,-12.4927,.8131],[26.0407,1.0255,35.0398,.9211],[79.7141,1.5712,69.3625,.889],[95.6475,1.6313,77.3695,.7997],[86.4104,.4923,-6.6096,.7],[99.1007,.6596,-14.9733,.7101],[21.9236,.7877,18.7643,.9444],[11.174,.7995,25.8687,1.1845],[-9.9957,.6248,26.7079,1.0102],[-12.0392,.7048,62.885,1.2994],[32.5857,.6362,-11.283,1.0879],[4.2059,.7036,25.186,1.1248],[-14.6311,.7535,63.0323,.9631],[69.3314,1.4058,67.6773,1.2507],[102.8515,1.7494,75.2549,1.0064],[109.7231,.8943,-.4317,1.0606],[52.7083,.5268,-22.7055,.8717],[49.2652,1.2808,48.0892,1.0159],[50.4256,1.6149,67.7556,1.1157],[86.8409,.4661,-15.0543,.7568],[-13.605,.5603,40.7363,.7031],[20.3019,.9474,62.7368,1.1007],[67.8065,1.4045,49.7654,.7465],[35.1237,1.1701,44.1591,1.1296],[44.4769,1.4849,57.7979,1.1988],[64.1215,1.3753,78.1241,.911],[93.3947,.5608,-6.3923,.9143],[40.1594,.4527,-17.9216,1.2954],[56.7817,1.3577,54.2819,.9816],[27.7769,.639,-5.6339,.9661],[19.6448,1.0207,49.9919,1.138],[100.8582,1.4684,54.1994,1.1557],[90.6544,1.6433,75.0818,.6784],[34.835,1.1788,49.22,1.2315],[86.5517,.4585,-18.2345,1.1512],[37.4458,1.2447,33.922,.703],[51.2941,1.6,67.1413,1.2451],[68.6373,.6258,-.3992,1.2439],[24.1882,1.0007,58.8442,1.2454],[26.1837,1.0191,54.0433,.6978],[69.949,1.4204,79.8991,1.0926],[42.3953,1.3122,33.103,.8121],[98.4784,1.3319,40.8792,1.085],[82.1905,.7832,3.6379,.7943],[101.764,.6505,-7.3627,.6491],[86.2917,.8201,5.669,.914],[107.9372,1.2825,41.2582,1.0908],[30.5276,.5929,-1.4947,1.2183],[-10.7656,.6352,36.1533,1.2825],[-6.3117,.6828,66.3576,.9304],[61.4317,1.337,79.924,.6691],[96.6264,1.5882,55.8095,1.0719],[-8.2702,.6995,68.2298,.8895],[15.6422,1.0073,58.3383,1.0327],[62.7525,1.1968,62.7803,.8581]],ps=[[-62.1281,-.05,134.3348],[-61.0937,-.05,131.2437],[-59.5356,-.05,128.9734],[-58.5278,-.05,125.9808],[-57.0883,-.0058,123.742],[-56.4182,-.0456,121.799],[-55.3466,-.05,117.4029],[-53.476,-.05,114.4593],[-52.7925,-.05,111.7057],[-48.2301,-.05,102.0104],[-46.1229,-.05,97.3988],[-42.8244,-.0071,90.5923],[-41.9097,.0857,89.1866],[-39.6141,-.0176,83.6688],[-36.9029,.029,78.2347],[-35.2181,.1349,75.3008],[-35.4601,-.05,73.0183],[-33.9375,-.05,70.7909],[-33.8013,-.05,69.4997],[-30.8187,-.05,64.1628],[-29.7773,-.05,60.5322],[-27.1921,-.05,56.6369],[-27.0259,-.05,55.1417],[-24.5517,-.05,50.1018],[-24.5083,-.05,49.3899],[-18.9159,.0896,38.6039],[-16.82,.0658,33.6289],[-16.7017,-.05,32.0491],[-15.9695,-.05,29.5712],[-13.73,-.05,25.7527],[-12.9886,-.05,24.0483],[-12.4852,-.05,21.5346],[-5.9855,.1731,10.8116],[22.4189,.0825,-20.0882],[30.1962,-.05,-22.5919],[31.1734,-.05,-23.8777],[35.4565,-.05,-24.9811],[38.517,-.05,-25.1705],[43.1129,.0967,-25.7181],[43.7764,.0463,-26.0219],[46.4126,.162,-26.4091],[49.1235,.1672,-27.0925],[50.9995,-.05,-28.4243],[55.8598,-.05,-29.6683],[57.5903,.0565,-29.5056],[61.1008,-.0138,-30.5666],[64.84,-.05,-32.4365],[68.2105,-.05,-33.1673],[70.0047,-.023,-32.7592],[75.2313,-.05,-35.0777],[79.2722,-.05,-35.1673],[81.2527,.1387,-34.9692],[85.2413,-.05,-37.3426],[91.5185,-.05,-38.776],[93.1315,-.05,-38.98],[96.3619,-.05,-39.1116],[100.5239,-.05,-39.91],[109.1757,-.05,-42.3092],[113.1361,.1681,-41.9054],[115.0077,-.05,-43.6019],[119.5968,-.0155,-43.7933],[120.7231,-.05,-44.9032],[124.5448,-.0024,-44.8496],[126.4471,-.05,-46.1764],[131.7367,-.05,-47.0179],[134.0581,-.0499,-47.0759],[137.7423,.1505,-47.3521]],ds=36,xs=[[-14,6],[12,58]],Re=Math.atan2(-(-30-Nt.x),-(-45-Nt.z)),be=[-Math.sin(Re),-Math.cos(Re)],wo=[Math.cos(Re),-Math.sin(Re)],ko=Ut(Nt.x,Nt.z),ws=[Nt.x+be[0]*.118,ko+1.24,Nt.z+be[1]*.118],gs=[Nt.x-be[0]*1+wo[0]*.2,Nt.z-be[1]*1+wo[1]*.2],Ms=[[.01,-.25],[2.2,-.25],[2.36,.5],[2.42,1.3],[2.3,2.05],[2.62,2.32],[2.56,2.48],[2.05,2.86],[1.45,3.42],[.82,3.95],[.3,4.32],[.02,4.42]],we={x:62,z:92,rot:.35,size:[7,3.4,5.2]},ca=Ut(we.x,we.z),ra=(o,t,e)=>{const c=Math.cos(we.rot),u=Math.sin(we.rot);return[we.x+o*c+e*u,ca+t,we.z-o*u+e*c]},ys=ra(1.8,6.1,.8),bs=[62+-1.2*Math.cos(.35)+-2.75*Math.sin(.35),Ut(62,92)+1.6,92- -1.2*Math.sin(.35)+-2.75*Math.cos(.35)],Ss=[[[Nt.x-.8,Nt.z+.6],[2,9.2],[-1.6,12],[-4.6,14.6],[-7.6,16]],[[Nt.x+.6,Nt.z+.8],[9,12.5],[14,16.5],[19.5,21.2]]],Ls={a:[gt.x0+1.2,gt.top+.5,gt.z1-.12],b:[ye.x+1.6,.75,ye.z-.95]},la=[{type:"circle",center:[8.82,9.76],radius:.62},{type:"circle",center:[15.14,8.35],radius:.62},{type:"circle",center:[22.34,7.06],radius:.62},{type:"circle",center:[29.48,6.75],radius:.62},{type:"circle",center:[36.56,5.07],radius:.62},{type:"circle",center:[44.39,4.84],radius:.62},{type:"circle",center:[-7.79,25.1],radius:.62},{type:"circle",center:[-10.6,33.01],radius:.62},{type:"circle",center:[-13.83,44.33],radius:.62},{type:"circle",center:[-18.73,55.49],radius:.62},{type:"circle",center:[-21.62,60.09],radius:.7},{type:"circle",center:[-14.73,61.23],radius:.7},{type:"circle",center:[-8.2,59.62],radius:.7},{type:"circle",center:[-.86,58.53],radius:.7},{type:"circle",center:[7.46,59.22],radius:.7},{type:"circle",center:[13.51,57.61],radius:.7},{type:"circle",center:[20.74,57.36],radius:.7},{type:"circle",center:[29.21,57.76],radius:.7},{type:"circle",center:[35.55,55.78],radius:.7},{type:"circle",center:[43.6,55.9],radius:.7},{type:"circle",center:[49.15,54.43],radius:.7},{type:"circle",center:[58.16,54.35],radius:.7},{type:"circle",center:[65.2,53.65],radius:.7},{type:"circle",center:[70.91,52.64],radius:.7},{type:"circle",center:[78.49,52.82],radius:.7},{type:"circle",center:[85.6,52.53],radius:.7},{type:"circle",center:[48,76],radius:1},{type:"circle",center:[70,70],radius:1},{type:"circle",center:[58,96],radius:1},{type:"circle",center:[-2,82],radius:1},{type:"box",min:[-16.2,15.15],max:[-7,16.85],top:.74},{type:"box",min:[-14.1,35.85],max:[6.1,36.15]},{type:"box",min:[11.9,35.85],max:[58.1,36.15]},{type:"circle",center:[4.4,6.8],radius:.55},{type:"circle",center:[5.119822561283751,7.522395653549287],radius:.32},{type:"circle",center:[22,24],radius:2.45},{type:"circle",center:[28.6,30.8],radius:2.205}];function ro(o,t,e){const c=[];for(let u=t;u<=e;u++){const l=it[Math.max(0,u-1)],h=it[Math.min(it.length-1,u+1)],y=h[0]-l[0],k=h[1]-l[1],I=Math.hypot(y,k)||1;c.push([it[u][0]+-k/I*o,it[u][1]+y/I*o])}return c}function je(o,t){for(let e=0;e<o.length-1;e++){const[c,u]=o[e],[l,h]=o[e+1];if((u-t)*(h-t)<=0&&u!==h)return c+(l-c)*(t-u)/(h-u)}return o[0][0]}function Io(o,t,e,c){const u=[];let l=!1;for(let h=0;h<o.length;h++){const[y,k]=o[h];k<t&&k>e&&y<-4||(!l&&h>0&&o[h-1][1]>=t&&k<=e?(u.push([je(o,t),t],[c,t],[c,e],[je(o,e),e]),l=!0):!l&&k<=e&&u.length&&u[u.length-1][1]>=t&&(u.push([je(o,t),t],[c,t],[c,e],[je(o,e),e]),l=!0),u.push([y,k]))}return u}function fa(o,t,e){let c=!1;for(let u=0,l=e.length-1;u<e.length;l=u++){const[h,y]=e[u],[k,I]=e[l];y>t!=I>t&&o<(k-h)*(t-y)/(I-y||1e-9)+h&&(c=!c)}return c}const Wo=(()=>{let o=0,t=it.length-1;for(;o<it.length-1&&it[o][1]>88;)o++;for(;t>0&&it[t][0]>110;)t--;const c=Io(ro(-1,o,t),gt.z1+.2,gt.z0-.2,gt.x0-.25).concat([[118,-26],[114,28],[98,64],[64,88],[20,94],[-32,94]]).map(([y,k])=>[+y.toFixed(2),+k.toFixed(2)]),u=Io(ro(.3,Math.max(0,o-2),Math.min(it.length-1,t+2)),gt.z1+.15,gt.z0-.15,gt.x0-.15),l=ro(-9,Math.max(0,o-2),Math.min(it.length-1,t+2)).reverse(),h=u.concat(l).map(([y,k])=>[+y.toFixed(2),+k.toFixed(2)]);return{bounds:c,hazard:h}})(),go={type:"polygon",points:Wo.bounds},zs=[{type:"polygon",points:Wo.hazard,kind:"water",message:"冰水刺骨，浮冰在脚边打转——还是回到雪岸上看吧。"}],Mo=1.65,Ie=[1.6,2.5],ua=[-4,3.2,-60],va=3,ha=18,ma={style:"mist",width:9},pa=(o,t)=>fa(o,t,Wo.bounds),da=(o,t)=>pa(o,t)&&Ee(o,t)>1.2&&!la.some(e=>e.type==="circle"?Math.hypot(o-e.center[0],t-e.center[1])<e.radius+.4:o>e.min[0]-.4&&o<e.max[0]+.4&&t>e.min[1]-.4&&t<e.max[1]+.4),As=(o,t)=>{for(let e=1.5;e<=18;e+=1.5)for(let c=0;c<24;c++){const u=c/24*Uo,l=o+Math.cos(u)*e,h=t+Math.sin(u)*e;if(da(l,h))return[+l.toFixed(2),+h.toFixed(2)]}return null},ks=(o,t)=>na().sdAt(o,t)<-1.7&&Math.hypot(o-ye.x,t-ye.z)<170&&to(o,t)>1.12&&!(o>gt.x0-1.4&&o<gt.x1&&t>gt.z0-1.3&&t<gt.z1+1.3),Ws=[gt.x0+.9,(gt.z0+gt.z1)/2],Ze=(()=>{const[o,t,e]=Zo[0],c=Math.hypot(-8-o,-40-t),u=[(-8-o)/c,(-40-t)/c],l=o+u[0]*(2.45*e+.5),h=t+u[1]*(2.45*e+.5);return{x:l,z:h,y:Ut(l,h),yaw:Math.atan2(-u[0],-u[1]),dir:u}})(),Oe=(()=>{let o=0,t=1e9;it.forEach(([D,K],B)=>{const C=Math.hypot(D+2.7,K+1.2);C<t&&(t=C,o=B)});const e=it[Math.max(0,o-1)],c=it[o+1],u=Math.hypot(c[0]-e[0],c[1]-e[1])||1,l=-(c[1]-e[1])/u,h=(c[0]-e[0])/u,y=it[o][0]+l*1.4,k=it[o][1]+h*1.4,I=it[o][0]-l*2.6,L=it[o][1]-h*2.6;return{kx:y,kz:k,wx:I,wz:L,nx:l,nz:h}})(),Qe=ia.map(o=>[o[4],o[5],o[6]]).sort((o,t)=>Math.hypot(o[0]-1.6,o[2]-2.5)-Math.hypot(t[0]-1.6,t[2]-2.5))[0],De=(()=>{const o=xo[Math.floor(xo.length/2)];return[o[0],o[2]]})(),Ns={"ice-studio-boat":{label:"登上画舫",radius:3,position:[ye.x,1,ye.z],hint:"W/S 划桨 · A/D 转向 · Shift 用力划 · F 上岸"},"ice-easel":{label:"看看画架上的画",radius:2.3,position:[Nt.x-be[0]*.6,ko+1.2,Nt.z-be[1]*.6],text:"画布上只有几道淡紫和灰白的横笔——浮冰、雾、一点点光，左上角还露着画布的本色。颜料没干，画家大概刚回屋里喝口热咖啡。"},"ice-grainstack":{label:"靠着麦草垛坐一会儿",radius:2.4,position:[Ze.x,Ze.y+1,Ze.z],hint:"移动鼠标环顾 · F 起身"},"ice-knock":{label:"敲一敲岸边的冰",radius:2.4,position:[+Oe.kx.toFixed(2),+(Ut(Oe.kx,Oe.kz)+.5).toFixed(2),+Oe.kz.toFixed(2)],text:"“咔”的一声脆响，岸冰裂开一道细缝。近处的几块浮冰轻轻一晃，慢吞吞地让开了。"},"ice-willow":{label:"摇一摇柳枝",radius:2.4,position:[Qe[0],Qe[1]-1,Qe[2]],text:"枝上的霜花簌簌落下，落在肩上，落进雪里，一点声音也没有。"},"ice-poplars":{label:"数一数白杨",radius:2.8,position:[De[0],Ut(De[0],De[1])+1.4,De[1]-1.2],text:"一排白杨沿着看不见的小河站进雾里。三年前莫奈画它们的时候，还出钱请木材商晚些再砍。"}},xa=["ice-studio-boat","ice-easel","ice-grainstack","ice-knock","ice-willow","ice-poplars"],Fs={lift:1.4,size:[3.4,1.8,3.4],dur:6.5},wa=["ice-sun-veil","ice-heron","ice-diamond-dust"],ge=[te[0]+Xe[0]*70,te[1]+Xe[1]*70,te[2]+Xe[2]*70],_s={"ice-sun-veil":{label:"雾开见日",position:[14,11,-52],text:"雾薄了一层，一枚苍白的太阳从白杨后面渗出来，浮冰的边缘染上淡淡的玫瑰色——这就是莫奈等了一整个早晨的那一刻。"},"ice-heron":{label:"苍鹭掠雾",position:[Ot[0],1.3,Ot[2]],text:"岛边的苍鹭收起一条腿，忽然振翅——灰色的翅膀贴着冰河掠过，翼尖在水面点出几圈涟漪，绕河一周，又落回雾里的浅滩。",busy:"苍鹭还在雾里盘旋，翅膀一下一下压着冰冷的空气。"},"ice-diamond-dust":{label:"钻石尘",position:[-3,3.2,-14],text:"空气冷到了极处，雾里的水汽凝成细小的冰晶，迎着微光一闪一闪地飘落；浮冰轻轻相碰，河面一圈一圈地应和。"}},Ts=(o,t)=>{const e=o-t;return e>=0&&e<15.5?o-Math.min(e,4):o},Bs=(o,t)=>{const e=o-t;return e>=0&&e<16?o-Math.min(e,2.5):o},Cs=o=>o>=0?Mt(0,4,o)*(1-Mt(10,15.5,o)):0,Ps=o=>o>=0?Mt(0,2.5,o)*(1-Mt(11,16,o)):0,Is=(o,t)=>Math.max(o,t*.22),Os=o=>1+.75*(1-Mt(0,.85,o)),Ds=o=>Mt(.05,.6,o),Vs=o=>Mt(.45,1,o),Rs=o=>{const t=o>=0&&o<16?Mt(0,5,o):0;return[Ne(-3,ge[0]*.7,t),Ne(4.2,ge[1]*.75,t),Ne(-60,ge[2],t)]},Es=o=>[-3,3.2+Me(o/10)*1.5,-14],Gs=[{delay:2.5,x:6,z:-30,amp:.35,snap:{r:40,n:3,all:!0}}],Hs=[1.6,3.1,4.4,5.9,7.2].map((o,t)=>({delay:o,x:-4,z:-12-t*3,amp:.5,snap:{r:26,n:5,k:t%5}})),ga=[Ot,[-7.2,1.3,-46],[-13,2.1,-36],[-13.4,1.35,-25.5],[-8.6,1.05,-17.5],[-1.6,1.25,-13.4],[5.6,1.9,-17.6],[14.5,3,-25],[21,4.3,-36],[16,4.7,-46.5],[6,3.4,-49.2],[.2,1.6,-49.8],[-3,.5,-51],[Ot[0],.05,Ot[2]]],Ge=21,fe=.7,Ma=.86*1.25*.74;let Oo=null;const No=()=>Oo||(Oo=new Ta(ga.map(o=>new yo(...o)),!1,"centripetal")),Fo=o=>{const t=Me((o-fe)/(Ge-fe));return Ne(t,t*t*(3-2*t),.6)},ya=o=>{let t=fe,e=Ge;for(let c=0;c<30;c++){const u=(t+e)/2;Fo(u)<o?t=u:e=u}return(t+e)/2},ba=o=>o>=fe&&o<=Ge,Ye=new yo;function Us(o){if(!ba(o)){const t=o>=0&&o<fe?Math.sin(o/fe*Math.PI)*.08:0;return[Ot[0],Ot[1]+Ma-t,Ot[2]]}return No().getPointAt(Fo(o),Ye),[Ye.x,Math.max(Ye.y,.25),Ye.z]}const Ks=(()=>{const o=No(),t=new yo,e=[{delay:fe+.05,x:Ot[0],z:Ot[2],amp:.9}];for(const c of[.27,.33,.4])o.getPointAt(c,t),e.push({delay:ya(c),x:t.x+.6,z:t.z,amp:.55});return e.push({delay:Ge,x:Ot[0],z:Ot[2],amp:.7}),e})(),Do=Object.freeze(Object.defineProperty({__proto__:null,ACTIONS:_s,ACTION_ORDER:wa,BLOCKERS:la,BOAT_HOME:ye,BOAT_LANDING:Ws,CANVAS_POS:ws,CHIMNEY:ys,DUST_RIPPLES:Hs,EASEL:Nt,EASEL_FACE:Re,EASEL_FW:be,EASEL_RT:wo,EASEL_Y:ko,EDGE:ma,ELMS:hs,EYE:Mo,FAR_AXES:as,FAR_TREES:us,FENCES:xs,FENCE_Z:ds,FLOW:po,FLOW_N:Xa,FLY_CEILING:ha,FOG:Ua,FOOT_PATHS:Ss,FROST:Fs,GND_AMB:Ha,GRID:Qo,HERON_DUR:Ge,HERON_LIFT:fe,HERON_PATH:ga,HERON_PERCH:Ot,HERON_RIPPLES:Ks,HERON_STAND_H:Ma,HORIZON_R:qa,HOUSE:we,HOUSE_Y:ca,INTERACT:Ns,INTERACT_ORDER:xa,ISLE:Jt,ISLE_MESH:ss,ISLE_POPLARS:cs,ISLE_REEDS:fs,ISLE_ROUNDS:rs,ISLE_SHRUBS:ls,JETTY:gt,KNOCK:Oe,NEAR_AXES:os,NEAR_RECT:$t,NEAR_SHRUBS:ms,OLD_VIEW_LOOK:Xo,ORBIT_SCALE:Yo,PAINT:is,PAL:ns,POPLAR_MID:De,POPLAR_ROW:xo,ROPE:Ls,SEAT:Ze,SEGS:ke,SHORE:it,SHORE_CTRL:Jo,SHORE_REEDS:ps,SKY:Ka,SKY_AMB:Ga,SKY_CENTER:ja,SPAWN:Ie,SPAWN_TARGET:ua,SPEED:va,STACKS:Zo,STACK_PROFILE:Ms,STOOL:gs,SUN_COL:Ea,SUN_DIR:Xe,SUN_FOCUS:ge,SUN_RIPPLES:Gs,TAU:Uo,VIEW_FOV:jo,VIEW_POS:te,VIEW_TARGET:qo,VIEW_TGT:Je,VIEW_YAW:Pe,WALK_BOUNDS:go,WATER_HAZARDS:zs,WATER_Y:Ya,WEIR:vs,WILLOWS:ia,WILLOW_HEAD:Qe,WIND:Za,WINDOW_GLOW:bs,axisCoords:es,boatOK:ks,buildGrid:sa,clamp01:Me,dustEnv:Ps,dustFocus:Es,dustRestart:Bs,dustShowAt:Vs,farHeight:Lo,farMeshH:$a,farSD:eo,fbm:Ve,fin:Oa,floeShowAt:Ds,freeAt:da,gridSync:na,groundH:Ja,hash2:Ra,heightAt:Ao,heronCurve:No,heronFlying:ba,heronPos:Us,heronS:Fo,heronTOfS:ya,houseLocal:ra,ihash:Ce,inBounds:pa,inNearRect:zo,inView:ts,isleE:to,isleHeight:ea,isleLocal:$o,isleSD:bo,lerp:Ne,mistBaseAt:Os,mix:Ia,nearHeight:Ut,nearestLand:As,northZ:So,pointInPoly:fa,s5:Da,segD2:$e,shoreSD:Ee,smooth:Mt,sstep:Pa,sunBreakOf:Is,sunEnv:Cs,sunFocus:Rs,sunRestart:Ts,vnoise:Ko,westX:ta,worldH:oa,worldSD:aa,yawTo:Va},Symbol.toStringTag,{value:"Module"}));function qs(o,t){const e=t.gridSync(),c=new o.DataTexture(e.rgba,e.nx,e.nz,o.RGBAFormat,o.UnsignedByteType);c.magFilter=o.LinearFilter,c.minFilter=o.LinearFilter,c.wrapS=c.wrapT=o.ClampToEdgeWrapping,c.generateMipmaps=!1,c.needsUpdate=!0;const u={uTime:{value:0},uEntrance:{value:1},uWind:{value:new o.Vector4(t.WIND[0],t.WIND[1],.15,0)},uMistAmt:{value:1},uSunBreak:{value:0},uDust:{value:.22},uGrid:{value:c},uGridBox:{value:new o.Vector4(...e.box)},uExplore:{value:0}};c.userData.keep=!0;const l={sun:-1e4,heron:-1e4,dust:-1e4,knock:-1e4,frost:-1e4},h={clock:0,dt:0,camera:null,exploring:!1,motion:!0},y={heron:null,boat:null},k=[],I={uniforms:u,events:l,state:h,anchors:y,ripples:k,grid:e};return I.ripple=L=>{L&&Number.isFinite(L.x)&&Number.isFinite(L.z)&&k.push({amp:.5,...L,at:h.clock+(Number(L.delay)||0)})},I.dispose=()=>c.dispose(),I}const Vo=`
uniform float uTime;
uniform float uEntrance;
uniform vec4 uWind;
uniform float uMistAmt;
uniform float uSunBreak;
uniform float uDust;
uniform sampler2D uGrid;
uniform vec4 uGridBox;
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
// old icGrid: x = signed shore distance (land +, -40 outside the grid), y = ground / river-bed height (-2.5 outside)
vec2 cmGrid(vec2 xz) {
  vec2 uv = (xz - uGridBox.xy) * uGridBox.zw;
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return vec2(-40.0, -2.5);
  vec4 t = texture2D(uGrid, uv);
  return vec2(t.r * 48.0 - 24.0, t.g * 20.0 - 4.0);
}
vec3 cmSafe(vec3 c) {
  c = clamp(c, vec3(0.0), vec3(8.0));
  if (!(c.r == c.r) || !(c.g == c.g) || !(c.b == c.b)) c = vec3(0.0);
  return c;
}
`,Vt=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function le(o,t,{uniforms:e={},vertexShader:c,fragmentShader:u,light:l=!0,...h}){const y=l&&t.light?t.light:null;return new o.ShaderMaterial({uniforms:Object.assign({},t.shared.uniforms,y?y.uniforms:{},e),vertexShader:Vo+c,fragmentShader:Vo+(y?y.chunk:"")+u,...h})}function Sa(o,t=[]){const e=new Set,c=new Set,u=new Set;o.traverse(l=>{l.geometry&&!e.has(l.geometry)&&(e.add(l.geometry),l.geometry.dispose());const h=l.material?Array.isArray(l.material)?l.material:[l.material]:[];for(const y of h)if(!c.has(y)){c.add(y);for(const k of Object.values(y.uniforms||{})){const I=k&&k.value;I&&I.isTexture&&!u.has(I)&&!(I.userData&&I.userData.keep)&&(u.add(I),I.dispose())}y.map&&y.map.isTexture&&!u.has(y.map)&&!(y.map.userData&&y.map.userData.keep)&&(u.add(y.map),y.map.dispose()),y.dispose()}});for(const l of t)l&&typeof l.dispose=="function"&&l.dispose()}const La=o=>Math.min(.1,Math.max(0,Number(o)||0)),ce=1024,Ro=27,re={cx:-6,cz:-22,hx:74,hz:64},ze={ahead:24,h:62},lo=16,fo=60;async function js(o){const{THREE:t,layout:e,shared:c}=o,u=c.uniforms,l=new t.Vector3(...e.SUN_DIR).normalize(),h=n0=>new t.Color(n0[0],n0[1],n0[2]),y=new t.DataTexture(new Uint8Array([255,255,255,255]),1,1,t.RGBAFormat,t.UnsignedByteType);y.needsUpdate=!0,y.userData.keep=!0;const k={uLtSunDir:{value:l},uLtSunCol:{value:h(e.SUN_COL)},uLtSkyAmb:{value:h(e.SKY_AMB)},uLtGndAmb:{value:h(e.GND_AMB)},uLtHorizon:{value:h(e.SKY.horizon).multiply(new t.Color(1.07,1.075,1.05))},uLtZenith:{value:h(e.SKY.zenith)},uLtLow:{value:h(e.SKY.low)},uLtGlow:{value:h(e.SKY.glow)},uLtRose:{value:new t.Color(1,.71,.69)},uLtSkyTint:{value:new t.Vector3(1.05,.985,.982)},uLtTopTint:{value:new t.Vector3(1.025,.96,1.015)},uLtFog:{value:new t.Vector3(e.FOG.base,e.FOG.den,e.FOG.fall)},uLtFogX:{value:new t.Vector4(.0095,.16,.011,.0035)},uLtLight:{value:new t.Vector4(1,.06,.1,1)},uLtGrade:{value:new t.Vector4(.92,.55,1.2,.006)},uLtShadowMap:{value:y},uLtShadowMat:{value:new t.Matrix4},uLtShadowP:{value:new t.Vector4(1/ce,.001,1,0)},uLtShaft:{value:new t.Vector4(.55,160,0,.3)},uLtMist:{value:new t.Vector4(.965,.3,.6,.22)},uLtSkyX:{value:new t.Vector4(.06,1,.0016,.5)},uLtAmbX:{value:new t.Vector4(.7,.6,1,0)},uLtTone:{value:new t.Vector4(.035,.03,0,0)}},I=`
uniform vec3 uLtSunDir;
uniform vec3 uLtSunCol;
uniform vec3 uLtSkyAmb;
uniform vec3 uLtGndAmb;
uniform vec3 uLtHorizon;
uniform vec3 uLtZenith;
uniform vec3 uLtLow;
uniform vec3 uLtGlow;
uniform vec3 uLtRose;
uniform vec3 uLtSkyTint;
uniform vec3 uLtTopTint;
uniform vec3 uLtFog;
uniform vec4 uLtFogX;
uniform vec4 uLtLight;
uniform vec4 uLtGrade;
uniform sampler2D uLtShadowMap;
uniform mat4 uLtShadowMat;
uniform vec4 uLtShadowP;
uniform vec4 uLtShaft;
uniform vec4 uLtMist;
uniform vec4 uLtSkyX;
uniform vec4 uLtAmbX;
uniform vec4 uLtTone;
vec3 ltSunDir() {
  vec3 d = uLtSunDir;
  return dot(d, d) > 1e-8 ? normalize(d) : normalize(vec3(0.32, 0.2, -0.93));
}
float ltLuma(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}
// Henyey-Greenstein phase normalised to 1 at c = 1 (c = cos of the angle to the sun)
float ltHG(float c, float g) {
  float g2 = g * g;
  float a = (1.0 + g2 - 2.0 * g) / max(1.0 + g2 - 2.0 * g * clamp(c, -1.0, 1.0), 1e-4);
  return a * sqrt(a);
}
// sun shadow map: 1 = lit, 0 = shadowed. Fog day: weak and very soft at rest, firmer when the mist opens.
float ltShadow(vec3 wp, vec3 N) {
  if (uLtShadowP.w < 0.5 || uLtShadowP.z <= 0.0) return 1.0;
  vec3 L = ltSunDir();
  vec3 n = dot(N, N) > 1e-10 ? normalize(N) : vec3(0.0, 1.0, 0.0);
  float nl = dot(n, L);
  vec3 p = wp + L * 0.22 + n * (0.04 + 0.06 * (1.0 - clamp(abs(nl), 0.0, 1.0)));
  vec3 s = (uLtShadowMat * vec4(p, 1.0)).xyz * 0.5 + 0.5;
  if (s.x <= 0.002 || s.y <= 0.002 || s.x >= 0.998 || s.y >= 0.998 || s.z >= 0.999 || s.z <= 0.0) return 1.0;
  float sbk = clamp(uSunBreak, 0.0, 1.0);
  float rad = uLtShadowP.x * mix(4.6, 2.5, sbk);
  float bias = uLtShadowP.y * 0.10;
  float a0 = cmHash12(gl_FragCoord.xy) * 6.2831853;
  vec2 dr = vec2(cos(a0), sin(a0));
  mat2 rot = mat2(-0.7373688, 0.6754903, -0.6754903, -0.7373688);
  int taps = sbk > 0.05 ? 12 : 6;
  float ftaps = float(taps);
  float lit = 0.0;
  float cnt = 0.0;
  for (int i = 0; i < 12; i++) {
    if (i >= taps) break;
    float rr = sqrt((float(i) + 0.5) / ftaps);
    float z = texture2D(uLtShadowMap, s.xy + dr * (rr * rad)).r;
    lit += step(s.z - bias, z);
    cnt += 1.0;
    dr = rot * dr;
  }
  lit /= max(cnt, 1.0);
  lit = smoothstep(0.0, 1.0, lit);
  float edge = smoothstep(0.0, 0.08, min(min(s.x, s.y), min(1.0 - s.x, 1.0 - s.y)));
  float k = clamp(uLtShadowP.z * (0.35 + 0.65 * sbk), 0.0, 1.0) * edge;
  return mix(1.0, lit, k);
}
// pearl fog sky split into the smooth body (base) and the sun-side forward scattering (lobe)
void ltSkyParts(vec3 d, out vec3 base, out vec3 lobe) {
  float up = clamp(d.y, -1.0, 1.0);
  float sbk = clamp(uSunBreak, 0.0, 1.0);
  vec3 L = ltSunDir();
  vec2 dh = d.xz;
  float dhl = length(dh);
  dh = dhl > 1e-5 ? dh / dhl : vec2(0.0, -1.0);
  vec2 lh = normalize(L.xz + vec2(1e-6));
  float azc = dot(dh, lh);
  float az = max(azc, 0.0);
  vec3 c;
  if (up >= 0.0) {
    float a = smoothstep(0.0, 0.9, up);
    c = mix(uLtHorizon, uLtZenith, a * a);
    float bq = (up - 0.2) / 0.2;
    float band = exp(-bq * bq) * (0.55 + 0.45 * az);
    c *= mix(vec3(1.0), uLtSkyTint * 1.045, band);
    c *= mix(vec3(1.0), uLtTopTint, smoothstep(0.22, 0.8, up));
    float anti = max(-azc, 0.0) * (1.0 - smoothstep(0.3, 0.9, up));
    c *= mix(vec3(1.0), vec3(0.972, 0.982, 1.034), anti);
    c = mix(c, c * vec3(0.985, 0.996, 1.03), exp(-up * 24.0));
  } else {
    c = mix(uLtHorizon, uLtLow, smoothstep(0.0, 0.25, -up));
  }
  float s = dot(d, L);
  float pch = pow(az, 6.0) * exp(-abs(up - L.y) * 5.0);
  vec3 wideC = uLtGlow * vec3(1.0, 0.93, 0.99);
  vec3 lb = wideC * (ltHG(s, 0.6) * 0.07) + uLtGlow * (ltHG(s, 0.92) * 0.075);
  lb *= 1.0 + 1.5 * sbk;
  lb += uLtGlow * (pch * (0.035 + 0.05 * sbk));
  lb += vec3(0.020, 0.010, 0.005) * (sbk * (1.0 - abs(up)));
  lb += uLtRose * (0.012 * sbk * ltHG(s, 0.5));
  base = c;
  lobe = lb;
}
// fog colour (no sun disc, no billows): downward directions are flattened so the mist on the water stays pearl
vec3 ltFogCol(vec3 dir) {
  float dl = length(dir);
  vec3 d = dl > 1e-6 ? dir / dl : vec3(0.0, 0.0, -1.0);
  d.y = d.y > 0.0 ? d.y : d.y * 0.5;
  d = normalize(d + vec3(0.0, 1e-5, 0.0));
  vec3 b;
  vec3 l;
  ltSkyParts(d, b, l);
  return b + l;
}
vec3 ltSky(vec3 dir) {
  float dl = length(dir);
  vec3 d = dl > 1e-6 ? dir / dl : vec3(0.0, 1.0, 0.0);
  vec3 b;
  vec3 l;
  ltSkyParts(d, b, l);
  float up = d.y;
  float sbk = clamp(uSunBreak, 0.0, 1.0);
  vec2 q = d.xz / (max(up, 0.0) + 0.16) * uLtSkyX.y;
  vec2 dr = uWind.xy * (uTime * uLtSkyX.z);
  vec2 wq = vec2(cmNoise(q * 0.9 + dr + vec2(3.7, 1.9)), cmNoise(q * 0.9 - dr + vec2(-2.3, 6.1))) - 0.5;
  float n1 = cmFbm(q * 1.2 + wq * 1.6 + dr * 1.3);
  float n2 = cmNoise(q * 4.2 - dr * 1.7 + vec2(-5.1, 8.3));
  float fade = smoothstep(0.01, 0.14, up) * (1.0 - smoothstep(0.7, 1.0, up));
  float dens = clamp((n1 - 0.5) * 2.4, -1.0, 1.0);
  float m = (dens * 0.75 + (n2 - 0.5) * 0.5) * uLtSkyX.x * fade;
  float thin = clamp(-dens, 0.0, 1.0);
  vec3 c = b * (1.0 + m) + l * (1.0 + fade * (uLtSkyX.w * thin - 0.35 * max(dens, 0.0)));
  c *= mix(vec3(1.0), vec3(0.985, 0.99, 1.02), clamp(dens, 0.0, 1.0) * fade);
  c += uLtRose * (0.006 * sbk * thin * fade * ltHG(dot(d, ltSunDir()), 0.75));
  float s = dot(d, ltSunDir());
  float x = max(1.0 - s, 0.0);
  float blob = exp(-x * 260.0);
  float core = exp(-x * 900.0);
  float disc = smoothstep(0.99955, 0.99985, s);
  float veil = 1.0 - 0.5 * fade * max(dens, 0.0) * (1.0 - sbk);
  c += uLtGlow * (blob * (0.05 + 0.10 * sbk) * veil);
  c += vec3(0.30, 0.245, 0.225) * (core * (0.05 + 0.20 * sbk) * veil);
  c += vec3(0.50, 0.44, 0.41) * (disc * (0.02 + 0.42 * sbk * sbk) * veil);
  return max(c, vec3(0.0));
}
// optical depth of the morning mist from the camera to wp
float ltMistOD(vec3 wp) {
  vec3 v = wp - cameraPosition;
  float d = length(v);
  if (!(d > 1e-4)) return 0.0;
  vec3 dir = v / d;
  float k = max(uLtFog.z, 1e-4);
  float y0 = max(cameraPosition.y, -1.0);
  float y1 = max(wp.y, -1.0);
  float e0 = exp(-k * y0);
  float e1 = exp(-k * y1);
  float dy = y1 - y0;
  float hf = abs(dy) > 0.05 ? (e0 - e1) / (k * dy) : e0;
  float ym = 0.5 * (y0 + y1);
  float t0 = smoothstep(6.0, 30.0, y0) * (1.0 - smoothstep(50.0, 95.0, y0));
  float tm = smoothstep(6.0, 30.0, ym) * (1.0 - smoothstep(50.0, 95.0, ym));
  float t1 = smoothstep(6.0, 30.0, y1) * (1.0 - smoothstep(50.0, 95.0, y1));
  float top = (t0 + 4.0 * tm + t1) / 6.0;
  float k2 = 0.62;
  float g0 = exp(-k2 * max(y0, 0.0));
  float g1 = exp(-k2 * max(y1, 0.0));
  float dyg = max(y1, 0.0) - max(y0, 0.0);
  float hg = abs(dyg) > 0.05 ? (g0 - g1) / (k2 * dyg) : g0;
  vec2 drift = uWind.xy * (uTime * 0.0045) + vec2(uTime * 0.0021, -uTime * 0.0006);
  float d1 = min(d, 14.0);
  float d2 = min(d, 45.0);
  vec3 p0 = cameraPosition + dir * (d1 * 0.6);
  vec3 p1 = cameraPosition + dir * (0.5 * (d1 + d2));
  vec3 p2 = cameraPosition + dir * (0.5 * (d2 + d));
  vec2 q0 = p0.xz * 0.06 + p0.y * vec2(0.09, -0.05) + drift * 4.0;
  float n0 = cmNoise(q0) * 0.65 + cmNoise(q0 * 2.4 + vec2(3.1, 7.7)) * 0.35;
  vec2 q1 = p1.xz * (uLtFogX.z * 2.2) + p1.y * vec2(0.05, -0.03) + drift * 1.6;
  float n1 = cmNoise(q1) * 0.7 + cmNoise(q1 * 2.3 + vec2(5.2, 1.3)) * 0.3;
  vec2 q2 = p2.xz * uLtFogX.z + p2.y * vec2(0.02, -0.012) + drift;
  float n2 = cmNoise(q2) * 0.7 + cmNoise(q2 * 2.3 + vec2(5.2, 1.3)) * 0.3;
  float m0 = 1.0 + uLtMist.w * (n0 - 0.5) * 2.0;
  float m1 = 1.0 + uLtFogX.y * (n1 - 0.5) * 2.0;
  float m2 = 1.0 + uLtFogX.y * (n2 - 0.5) * 2.0;
  float patchy = (d1 * m0 + (d2 - d1) * m1 + (d - d2) * m2) / d;
  float hgm = 0.45 + 1.1 * smoothstep(0.3, 0.75, n2 * 0.6 + n1 * 0.4);
  float od = d * (uLtFog.x + uLtFog.y * hf + uLtFogX.x * top + uLtFogX.w * hg * hgm) * patchy * uMistAmt;
  return max(od, 0.0);
}
float ltMistF(vec3 wp) {
  return clamp(1.0 - exp(-ltMistOD(wp)), 0.0, 1.0);
}
// fraction of the segment a -> b that the pale sun reaches (shadow map march, jittered)
float ltShaftLit(vec3 a, vec3 b) {
  vec3 sa = (uLtShadowMat * vec4(a, 1.0)).xyz * 0.5 + 0.5;
  vec3 sz = (uLtShadowMat * vec4(b, 1.0)).xyz * 0.5 + 0.5;
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float acc = 0.0;
  for (int i = 0; i < 8; i++) {
    vec3 s = mix(sa, sz, (float(i) + j) / 8.0);
    float inside = step(0.0, s.x) * step(s.x, 1.0) * step(0.0, s.y) * step(s.y, 1.0) * step(s.z, 0.999);
    float z = texture2D(uLtShadowMap, clamp(s.xy, 0.0, 1.0)).r;
    acc += mix(1.0, step(s.z - uLtShadowP.y * 0.3, z), inside);
  }
  return acc / 8.0;
}
// aerial perspective = the morning mist (old icMist + upper haze + water mist + drifting patches + faint sun shafts)
vec3 ltAerial(vec3 col, vec3 wp) {
  vec3 v = wp - cameraPosition;
  float d = length(v);
  if (!(d > 1e-3)) return col;
  vec3 dir = v / d;
  float od = ltMistOD(wp);
  float f = clamp(1.0 - exp(-od), 0.0, 1.0);
  vec3 fd = vec3(dir.x, dir.y > 0.0 ? dir.y : dir.y * 0.5, dir.z);
  fd = normalize(fd + vec3(0.0, 1e-5, 0.0));
  vec3 b;
  vec3 l;
  ltSkyParts(fd, b, l);
  float sbk = clamp(uSunBreak, 0.0, 1.0);
  float s = dot(dir, ltSunDir());
  float shK = uLtShaft.x * mix(uLtShaft.w, 1.0, sbk);
  float sMin = mix(0.7, 0.45, sbk);
  if (shK > 0.01 && uLtShadowP.w > 0.5 && d > 6.0 && s > sMin) {
    float dm = min(d, uLtShaft.y);
    float lit = ltShaftLit(cameraPosition, cameraPosition + dir * dm);
    float f1 = 1.0 - exp(-od * dm / d);
    float w = clamp(f1 / max(f, 1e-3), 0.0, 1.0);
    l *= 1.0 - clamp(shK * (1.0 - lit) * w * smoothstep(sMin, sMin + 0.25, s), 0.0, 0.9);
  }
  vec3 fogC = (b + l) * uLtMist.x;
  fogC *= mix(vec3(1.0), vec3(0.985, 0.968, 1.022), uLtMist.z * smoothstep(50.0, 260.0, d));
  float yl = ltLuma(fogC);
  float cap = uLtMist.y * (1.0 + 0.25 * sbk);
  float ys = yl > cap ? cap + (yl - cap) * 0.35 : yl;
  fogC *= ys / max(yl, 1e-4);
  return mix(col, fogC, f);
}
vec3 ltSurface(vec3 albedo, vec3 N, vec3 wp, float ao, float rough, float spec, float trans) {
  vec3 n = dot(N, N) > 1e-10 ? normalize(N) : vec3(0.0, 1.0, 0.0);
  vec3 L = ltSunDir();
  vec3 vv = cameraPosition - wp;
  float vl = length(vv);
  vec3 V = vl > 1e-5 ? vv / vl : vec3(0.0, 0.0, 1.0);
  float sbk = clamp(uSunBreak, 0.0, 1.0);
  float occ = clamp(ao, 0.0, 1.0);
  float rgh = clamp(rough, 0.04, 1.0);
  float spc = clamp(spec, 0.0, 1.0);
  float trn = clamp(trans, 0.0, 1.0);
  vec3 alb = clamp(albedo, vec3(0.0), vec3(1.0));
  vec3 lh3 = normalize(vec3(L.x, 0.0, L.z) + vec3(1e-6));
  float hemi = 0.5 + 0.5 * n.y;
  vec3 skyA = uLtSkyAmb * mix(vec3(1.0), vec3(0.965, 0.985, 1.06), uLtAmbX.x);
  vec3 amb = mix(uLtGndAmb, skyA, hemi) * uLtAmbX.z;
  float side = clamp(0.5 + 0.5 * dot(n, lh3), 0.0, 1.0);
  amb += uLtGlow * (uLtLight.y * side * side * (1.0 + 1.2 * sbk));
  vec3 occT = mix(vec3(1.0), vec3(0.93, 0.955, 1.07), (1.0 - occ) * uLtAmbX.x * 0.6);
  vec3 ambL = amb * occ * occT;
  float ndl = dot(n, L);
  float nl = clamp(ndl, 0.0, 1.0);
  float wrapd = clamp((ndl + 0.3) / 1.3, 0.0, 1.0);
  float sh = ltShadow(wp, n);
  float thick = 0.82 + 0.36 * cmNoise(wp.xz * 0.018 + uWind.xy * (uTime * 0.012));
  thick = mix(thick, 1.0, sbk * 0.6);
  vec3 sunC = mix(uLtSunCol, uLtRose, 0.18 + 0.30 * sbk) * mix(vec3(1.0), vec3(1.03, 0.99, 0.965), uLtAmbX.y);
  float sunI = (0.17 + 0.42 * sbk) * uLtLight.x * thick;
  vec3 diff = alb * (ambL + sunC * (sunI * wrapd * sh * mix(1.0, occ, 0.5)));
  float ndv = clamp(dot(n, V), 1e-3, 1.0);
  float gate = clamp(spc * 25.0, 0.0, 1.0);
  float r1 = 1.0 - rgh;
  float fr = (spc + (1.0 - spc) * pow(1.0 - ndv, 5.0) * r1 * r1) * gate;
  vec3 R = reflect(-V, n);
  vec3 rd = normalize(mix(R, n, rgh * rgh) + vec3(0.0, 1e-4, 0.0));
  vec3 env = ltFogCol(rd);
  float hor = clamp(1.0 + 1.3 * dot(rd, n), 0.0, 1.0);
  env *= mix(0.72, 1.0, hor * hor);
  float so = clamp(pow(ndv + occ, exp2(-16.0 * rgh - 1.0)) - 1.0 + occ, 0.0, 1.0);
  vec3 H = normalize(L + V);
  float ndh = clamp(dot(n, H), 0.0, 1.0);
  float a1 = rgh * rgh;
  float a2 = max(a1 * a1, 0.002);
  float dd = ndh * ndh * (a2 - 1.0) + 1.0;
  float D = min(a2 / (3.14159 * dd * dd + 1e-5), 40.0);
  float kk = a1 * 0.5;
  float vis = min(0.25 / max((nl * (1.0 - kk) + kk) * (ndv * (1.0 - kk) + kk), 0.05), 1.5);
  float fh = (spc + (1.0 - spc) * pow(1.0 - clamp(dot(H, V), 0.0, 1.0), 5.0)) * gate;
  vec3 specSun = sunC * (sunI * sh * D * vis * nl * fh);
  float sl = ltLuma(specSun);
  specSun *= min(1.0, 0.45 / max(sl, 1e-4));
  vec3 c = diff * (1.0 - fr) + env * (fr * so) + specSun;
  float back = pow(clamp(dot(-V, L), 0.0, 1.0), 5.0);
  float thinT = trn * (0.4 + 0.6 * (1.0 - abs(ndl)));
  c += alb * sunC * (thinT * back * (0.08 + 0.42 * sbk) * uLtLight.w * mix(1.0, sh, 0.7));
  float rim = pow(1.0 - ndv, 3.0) * smoothstep(-0.25, 0.7, dot(n, lh3));
  c += uLtRose * (rim * sbk * uLtLight.z * (0.35 + 0.65 * trn) * (0.4 + 0.6 * sh) * (0.5 + 0.5 * dot(alb, vec3(0.3333))));
  return max(c, vec3(0.0));
}
// last call before output: NaN guard, pearl grading with a split tone, soft shoulder (never white), luma-scaled dither
vec3 ltFinish(vec3 col) {
  vec3 c = cmSafe(col);
  float y = ltLuma(c);
  vec3 g = mix(vec3(y) * vec3(1.0, 0.985, 1.035), c, uLtGrade.x);
  float t = smoothstep(0.02, 0.42, y);
  vec3 coolT = vec3(1.0 - uLtTone.x * 0.45, 1.0 - uLtTone.x * 0.35, 1.0 + uLtTone.x);
  vec3 warmT = vec3(1.0 + uLtTone.y, 1.0 - uLtTone.y * 0.35, 1.0 - uLtTone.y * 0.1);
  g *= mix(coolT, warmT, t);
  vec3 over = max(g - vec3(uLtGrade.y), vec3(0.0));
  g = min(g, vec3(uLtGrade.y)) + over / (vec3(1.0) + over * uLtGrade.z);
  float h = cmHash12(gl_FragCoord.xy * 0.7071 + vec2(3.1, 9.7));
  g += vec3((h - 0.5) * uLtGrade.w * pow(max(y, 0.0) + 0.002, 0.58));
  return clamp(g, vec3(0.0), vec3(8.0));
}
`,L=new t.Group;L.name="floes-light";const D=[],K=(n0,y0,Q,b0)=>le(t,o,{light:!1,uniforms:Object.assign({},k,n0||{}),vertexShader:y0,fragmentShader:I+Q,...b0||{}}),B=K(null,`
varying vec3 vLtW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vLtW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,`
varying vec3 vLtW;
void main() {
  vec3 v = vLtW - cameraPosition;
  float dl = length(v);
  vec3 dir = dl > 1e-4 ? v / dl : vec3(0.0, 0.0, -1.0);
  vec3 c = ltSky(dir);
  float sbk = clamp(uSunBreak, 0.0, 1.0);
  float s = dot(dir, ltSunDir());
  float shK = uLtShaft.x * mix(uLtShaft.w, 1.0, sbk);
  float sMin = mix(0.7, 0.45, sbk);
  if (shK > 0.01 && uLtShadowP.w > 0.5 && s > sMin && dir.y > -0.05) {
    vec3 b;
    vec3 l;
    ltSkyParts(dir, b, l);
    float lit = ltShaftLit(cameraPosition, cameraPosition + dir * uLtShaft.y);
    c -= l * clamp(shK * (1.0 - lit) * smoothstep(sMin, sMin + 0.25, s), 0.0, 0.9);
  }
  gl_FragColor = vec4(ltFinish(max(c, vec3(0.0))), 1.0);
`+Vt+"}",{side:t.BackSide,depthWrite:!1}),C=new t.Mesh(new t.SphereGeometry(e.HORIZON_R,64,32),B);C.frustumCulled=!1,C.renderOrder=-10,C.name="floes-sky",C.position.set(...e.SKY_CENTER),L.add(C),await o.yieldFrame();const F=`
uniform float uLtY;
varying vec3 vLtW;
void main() {
  vec3 p = position + vec3(floor(cameraPosition.x / 8.0) * 8.0, uLtY, floor(cameraPosition.z / 8.0) * 8.0);
  vLtW = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,R=`
uniform float uLtY;
uniform float uLtThick;
uniform float uLtScale;
uniform float uLtSpeed;
uniform float uLtLayerAmt;
varying vec3 vLtW;
void main() {
  vec3 v = vLtW - cameraPosition;
  float d = max(length(v), 1e-3);
  vec3 dir = v / d;
  float sbk = clamp(uSunBreak, 0.0, 1.0);
  vec2 drift = vec2(uTime * uLtSpeed, uTime * uLtSpeed * 0.35) + uWind.xy * (uTime * uLtSpeed * 0.6);
  vec2 p = vLtW.xz * uLtScale + drift;
  vec2 wq = vec2(cmNoise(p * 0.7 + vec2(1.7, 9.2) - drift * 0.5), cmNoise(p * 0.7 + vec2(8.3, 2.8) + drift * 0.3)) - 0.5;
  float n = cmFbm(p + wq * 1.3) + 0.25 * (cmNoise(p * 4.0 - uTime * 0.02) - 0.5);
  float m = smoothstep(0.34, 0.78, n);
  float graze = 1.0 / max(abs(v.y) / d, 0.06);
  vec2 gr = cmGrid(vLtW.xz);
  float soft = smoothstep(0.0, 1.1, uLtY - gr.y);
  float a = 1.0 - exp(-uLtThick * m * graze * 0.06);
  a *= smoothstep(5.0, 26.0, d) * soft;
  a *= 1.0 - smoothstep(330.0, 440.0, length(vLtW.xz - cameraPosition.xz));
  a *= uLtLayerAmt * uMistAmt * (1.0 - 0.45 * sbk);
  a = clamp(a, 0.0, 0.78);
  if (!(a == a)) a = 0.0;
  float s = dot(dir, ltSunDir());
  vec3 col = ltFogCol(dir) * uLtMist.x + vec3(0.008, 0.006, 0.009);
  col += uLtGlow * (ltHG(s, 0.7) * (0.025 + 0.045 * sbk) * (1.0 - 0.5 * m));
  col *= 1.0 - 0.04 * m;
  float yl = ltLuma(col);
  float cap = uLtMist.y * (1.0 + 0.25 * sbk);
  col *= (yl > cap ? cap + (yl - cap) * 0.35 : yl) / max(yl, 1e-4);
  gl_FragColor = vec4(ltFinish(col), a);
`+Vt+"}",t0=new t.PlaneGeometry(900,900,1,1);t0.rotateX(-Math.PI/2),[[.42,.98,.017,.0045],[1.55,.68,.011,.0034],[4.3,.4,.0075,.0024]].map(([n0,y0,Q,b0],D0)=>{const T0=new t.Mesh(t0,K({uLtY:{value:n0},uLtThick:{value:y0},uLtScale:{value:Q},uLtSpeed:{value:b0},uLtLayerAmt:{value:1}},F,R,{transparent:!0,depthWrite:!1,side:t.DoubleSide}));return T0.frustumCulled=!1,T0.renderOrder=3+D0,T0.name="floes-mist-layer-"+D0,T0.userData.noReflect=!0,L.add(T0),T0}),await o.yieldFrame();const r0=46,Z=o.random(909),w0=c.grid,M0=()=>({value:new t.Vector2(e.FLOW[0],e.FLOW[1])}),m0=new t.PlaneGeometry(1,1),_=new Float32Array(r0*4),u0=K({uLtVeilAmt:{value:1},uLtFlow:M0()},`
attribute vec4 aLtVeil;
uniform vec2 uLtFlow;
varying vec3 vLtW;
varying vec2 vLtUv;
varying vec4 vLtVeil;
void main() {
  vec3 c = vec3(0.0);
  float w = 1.0;
  float h = 1.0;
  #ifdef USE_INSTANCING
  c = instanceMatrix[3].xyz;
  w = length(instanceMatrix[0].xyz);
  h = length(instanceMatrix[1].xyz);
  #endif
  float span = 520.0;
  float u = dot(c.xz, uLtFlow);
  float shift = mod(u + uTime * aLtVeil.y + span * 0.5, span) - span * 0.5 - u;
  c.xz += uLtFlow * shift;
  c.xz += uWind.xy * (sin(uTime * 0.021 + aLtVeil.x * 6.2831) * 3.0 * uWind.z / 0.15);
  vec3 tc = cameraPosition - c;
  tc.y = 0.0;
  float l = length(tc);
  tc = l > 1e-4 ? tc / l : vec3(0.0, 0.0, 1.0);
  vec3 right = vec3(tc.z, 0.0, -tc.x);
  float breathe = 1.0 + 0.06 * sin(uTime * 0.05 + aLtVeil.w * 6.2831);
  vec3 wp = c + right * (position.x * w * breathe) + vec3(0.0, position.y * h, 0.0);
  vLtW = wp;
  vLtUv = uv;
  vLtVeil = aLtVeil;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`,`
uniform float uLtVeilAmt;
varying vec3 vLtW;
varying vec2 vLtUv;
varying vec4 vLtVeil;
void main() {
  vec2 q = vLtUv * 2.0 - 1.0;
  float sbk = clamp(uSunBreak, 0.0, 1.0);
  float topN = cmNoise(vec2(vLtUv.x * 5.0 + vLtVeil.w * 9.0 + uTime * 0.008, 2.0 + vLtVeil.x * 7.0));
  float topE = 0.12 + 0.4 * topN;
  float edge = (1.0 - smoothstep(0.35, 1.0, abs(q.x))) * (1.0 - smoothstep(topE, 1.0, q.y)) * smoothstep(-1.0, -0.55, q.y);
  vec2 p = vec2(vLtUv.x * 3.2, vLtUv.y * 1.3) + vLtVeil.x * 17.0 + vec2(uTime * 0.012, uTime * 0.004);
  float n = cmFbm(p);
  float streak = cmNoise(vec2(vLtUv.x * 11.0 + vLtVeil.x * 31.0 + uTime * 0.01, vLtUv.y * 1.2 - uTime * 0.006));
  float m = smoothstep(0.30, 0.72, n * (0.82 + 0.36 * streak)) * edge;
  vec2 gr = cmGrid(vLtW.xz);
  m *= smoothstep(0.0, 2.6, vLtW.y - gr.y);
  vec3 v = vLtW - cameraPosition;
  float d = max(length(v), 1e-3);
  vec3 dir = v / d;
  m *= smoothstep(7.0, 30.0, d);
  float a = clamp(m * vLtVeil.z * uLtVeilAmt * uMistAmt * (1.0 - 0.55 * sbk), 0.0, 0.66);
  if (!(a == a)) a = 0.0;
  float s = dot(dir, ltSunDir());
  vec3 col = ltFogCol(dir) * (uLtMist.x * (1.01 + vLtVeil.w * 0.025));
  col += uLtGlow * (ltHG(s, 0.72) * (0.02 + 0.04 * sbk) * (1.0 - 0.6 * m));
  col += uLtRose * (0.012 * sbk * (1.0 - m) * ltHG(s, 0.8));
  col *= mix(vec3(1.0), vec3(0.985, 0.968, 1.022), uLtMist.z * smoothstep(50.0, 260.0, d));
  float yl = ltLuma(col);
  float cap = uLtMist.y * (1.0 + 0.25 * sbk);
  col *= (yl > cap ? cap + (yl - cap) * 0.35 : yl) / max(yl, 1e-4);
  gl_FragColor = vec4(ltFinish(col), a);
`+Vt+"}",{transparent:!0,depthWrite:!1,side:t.DoubleSide}),N=new t.InstancedMesh(m0,u0,r0);{const n0=new t.Matrix4;for(let y0=0;y0<r0;y0++){const Q=y0<32,b0=Q?22+Math.pow(Z(),1.25)*200:15+Z()*90,D0=e.VIEW_YAW+(Q?(Z()-.5)*1.6:Z()*e.TAU),T0=e.VIEW_POS[0]-Math.sin(D0)*b0,J0=e.VIEW_POS[2]-Math.cos(D0)*b0,j0=26+b0*.22+Z()*28,ot=6+Z()*9+b0*.035,St=Math.max(0,w0.groundAt(T0,J0));n0.makeScale(j0,ot,1).setPosition(T0,St+ot*.4,J0),N.setMatrixAt(y0,n0),_.set([Z(),.12+Z()*.3,.2+Z()*.3,Z()],y0*4)}}m0.setAttribute("aLtVeil",new t.InstancedBufferAttribute(_,4)),N.instanceMatrix.needsUpdate=!0,N.frustumCulled=!1,N.renderOrder=6,N.name="floes-mist-veils",L.add(N);const H=o.random(2525),i0=new t.PlaneGeometry(1,1),p0=new Float32Array(lo*4),L0=K({uLtBankAmt:{value:1},uLtFlow:M0()},`
attribute vec4 aLtBank;
uniform vec2 uLtFlow;
varying vec3 vLtW;
varying vec2 vLtUv;
varying vec4 vLtBank;
void main() {
  vec3 c = vec3(0.0);
  float w = 1.0;
  float h = 1.0;
  #ifdef USE_INSTANCING
  c = instanceMatrix[3].xyz;
  w = length(instanceMatrix[0].xyz);
  h = length(instanceMatrix[1].xyz);
  #endif
  c.xz += uLtFlow * (sin(uTime * 0.013 + aLtBank.x * 6.2831) * 7.0);
  vec3 tc = cameraPosition - c;
  tc.y = 0.0;
  float l = length(tc);
  tc = l > 1e-4 ? tc / l : vec3(0.0, 0.0, 1.0);
  vec3 right = vec3(tc.z, 0.0, -tc.x);
  vec3 wp = c + right * (position.x * w) + vec3(0.0, position.y * h, 0.0);
  vLtW = wp;
  vLtUv = uv;
  vLtBank = aLtBank;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`,`
uniform float uLtBankAmt;
varying vec3 vLtW;
varying vec2 vLtUv;
varying vec4 vLtBank;
void main() {
  vec2 q = vLtUv * 2.0 - 1.0;
  float sbk = clamp(uSunBreak, 0.0, 1.0);
  float edgeX = 1.0 - smoothstep(0.4, 1.0, abs(q.x));
  float topN = cmNoise(vec2(vLtUv.x * 7.0 + vLtBank.z * 11.0 + uTime * 0.004, 5.0));
  float prof = smoothstep(-1.0, -0.62, q.y) * (1.0 - smoothstep(-0.45 + 0.3 * vLtBank.w + 0.25 * (topN - 0.5), 1.0, q.y));
  vec2 p = vec2(vLtUv.x * 5.5, vLtUv.y * 1.1) + vLtBank.x * 23.0 + vec2(uTime * 0.005, -uTime * 0.0015);
  float n = cmFbm(p);
  float m = (0.35 + 0.65 * smoothstep(0.25, 0.75, n)) * edgeX * prof;
  vec2 gr = cmGrid(vLtW.xz);
  m *= smoothstep(0.0, 2.2, vLtW.y - gr.y);
  vec3 v = vLtW - cameraPosition;
  float d = max(length(v), 1e-3);
  vec3 dir = v / d;
  m *= smoothstep(18.0, 42.0, d);
  float a = clamp(m * vLtBank.y * uLtBankAmt * uMistAmt * (1.0 - 0.6 * sbk), 0.0, 0.5);
  if (!(a == a)) a = 0.0;
  float s = dot(dir, ltSunDir());
  vec3 col = ltFogCol(dir) * (uLtMist.x * (1.0 + 0.02 * vLtBank.z));
  col += uLtGlow * (ltHG(s, 0.65) * (0.015 + 0.03 * sbk) * (1.0 - 0.5 * m));
  col *= mix(vec3(1.0), vec3(0.985, 0.968, 1.022), uLtMist.z * smoothstep(50.0, 260.0, d));
  col *= 1.0 - 0.03 * (1.0 - smoothstep(-0.8, 0.0, q.y));
  float yl = ltLuma(col);
  float cap = uLtMist.y * (1.0 + 0.25 * sbk);
  col *= (yl > cap ? cap + (yl - cap) * 0.35 : yl) / max(yl, 1e-4);
  gl_FragColor = vec4(ltFinish(col), a);
`+Vt+"}",{transparent:!0,depthWrite:!1,side:t.DoubleSide}),l0=new t.InstancedMesh(i0,L0,lo);{const n0=new t.Matrix4;for(let y0=0;y0<lo;y0++){const Q=46+y0*15.5+H()*10,b0=e.VIEW_YAW+(H()-.5)*(1.7-y0*.035),D0=e.VIEW_POS[0]-Math.sin(b0)*Q,T0=e.VIEW_POS[2]-Math.cos(b0)*Q,J0=70+Q*.75+H()*50,j0=4.5+H()*4+Q*.035,ot=Math.max(0,w0.groundAt(D0,T0));n0.makeScale(J0,j0,1).setPosition(D0,ot+j0*.36,T0),l0.setMatrixAt(y0,n0),p0.set([H(),.085+H()*.12+Math.min(y0,9)*.0075,H(),H()],y0*4)}}i0.setAttribute("aLtBank",new t.InstancedBufferAttribute(p0,4)),l0.instanceMatrix.needsUpdate=!0,l0.frustumCulled=!1,l0.renderOrder=2,l0.name="floes-mist-banks",L.add(l0),await o.yieldFrame();const C0=o.random(1951),x0=new t.PlaneGeometry(1,1),A0=new Float32Array(fo*4),H0=K({uLtPuffAmt:{value:1},uLtFlow:M0()},`
attribute vec4 aLtPuff;
uniform vec2 uLtFlow;
varying vec3 vLtW;
varying vec2 vLtUv;
varying vec4 vLtPuff;
varying float vLtLife;
void main() {
  vec3 c = vec3(0.0);
  float w = 1.0;
  float h = 1.0;
  #ifdef USE_INSTANCING
  c = instanceMatrix[3].xyz;
  w = length(instanceMatrix[0].xyz);
  h = length(instanceMatrix[1].xyz);
  #endif
  float ph = fract(uTime * aLtPuff.y + aLtPuff.x);
  float life = sin(3.14159 * ph);
  c.xz += uLtFlow * ((ph - 0.5) * aLtPuff.w);
  c.xz += uWind.xy * (sin(uTime * 0.03 + aLtPuff.x * 6.2831) * 1.5);
  vec3 tc = cameraPosition - c;
  tc.y = 0.0;
  float l = length(tc);
  tc = l > 1e-4 ? tc / l : vec3(0.0, 0.0, 1.0);
  vec3 right = vec3(tc.z, 0.0, -tc.x);
  float swell = 0.85 + 0.3 * life;
  vec3 wp = c + right * (position.x * w * swell) + vec3(0.0, position.y * h * (0.8 + 0.25 * life), 0.0);
  vLtW = wp;
  vLtUv = uv;
  vLtPuff = aLtPuff;
  vLtLife = life;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`,`
uniform float uLtPuffAmt;
varying vec3 vLtW;
varying vec2 vLtUv;
varying vec4 vLtPuff;
varying float vLtLife;
void main() {
  vec2 q = vLtUv * 2.0 - 1.0;
  float sbk = clamp(uSunBreak, 0.0, 1.0);
  float r = length(vec2(q.x, q.y * 1.15 + 0.15));
  float body = 1.0 - smoothstep(0.25, 1.0, r);
  vec2 p = vec2(vLtUv.x * 2.6, vLtUv.y * 1.4) + vLtPuff.x * 13.0 + vec2(uTime * 0.01, -uTime * 0.004);
  float n = cmFbm(p);
  float m = smoothstep(0.2, 0.8, body * (0.55 + 0.9 * n));
  vec2 gr = cmGrid(vLtW.xz);
  m *= smoothstep(0.0, 0.7, vLtW.y - max(gr.y, 0.0));
  m *= 1.0 - smoothstep(0.5, 3.0, gr.x);
  vec3 v = vLtW - cameraPosition;
  float d = max(length(v), 1e-3);
  vec3 dir = v / d;
  m *= smoothstep(8.0, 22.0, d) * (1.0 - smoothstep(170.0, 230.0, d));
  float a = clamp(m * vLtPuff.z * vLtLife * uLtPuffAmt * uMistAmt * (1.0 - 0.5 * sbk), 0.0, 0.42);
  if (!(a == a)) a = 0.0;
  float s = dot(dir, ltSunDir());
  vec3 col = ltFogCol(dir) * uLtMist.x;
  col += uLtGlow * (ltHG(s, 0.7) * (0.025 + 0.045 * sbk) * (1.0 - 0.5 * m));
  col *= mix(0.955, 1.015, vLtUv.y);
  float yl = ltLuma(col);
  float cap = uLtMist.y * (1.0 + 0.25 * sbk);
  col *= (yl > cap ? cap + (yl - cap) * 0.35 : yl) / max(yl, 1e-4);
  gl_FragColor = vec4(ltFinish(col), a);
`+Vt+"}",{transparent:!0,depthWrite:!1,side:t.DoubleSide}),R0=new t.InstancedMesh(x0,H0,fo);{const n0=new t.Matrix4,y0=typeof w0.sdAt=="function"?(Q,b0)=>w0.sdAt(Q,b0):()=>-5;for(let Q=0;Q<fo;Q++){let b0=0,D0=0,T0=0;for(let St=0;St<8;St++){T0=13+Math.pow(C0(),1.35)*140;const Pt=e.VIEW_YAW+(C0()-.5)*1.5;b0=e.VIEW_POS[0]-Math.sin(Pt)*T0,D0=e.VIEW_POS[2]-Math.cos(Pt)*T0;const $0=y0(b0,D0);if(Number.isFinite($0)&&$0<-2)break}const J0=6+T0*.08+C0()*8,j0=1.5+C0()*2.2+T0*.012,ot=Math.max(0,w0.groundAt(b0,D0));n0.makeScale(J0,j0,1).setPosition(b0,ot+j0*.42,D0),R0.setMatrixAt(Q,n0),A0.set([C0(),1/(90+C0()*90),.16+C0()*.16,12+C0()*18],Q*4)}}x0.setAttribute("aLtPuff",new t.InstancedBufferAttribute(A0,4)),R0.instanceMatrix.needsUpdate=!0,R0.frustumCulled=!1,R0.renderOrder=7,R0.name="floes-mist-puffs",R0.userData.noReflect=!0,L.add(R0),await o.yieldFrame();const W0=new t.WebGLRenderTarget(ce,ce,{depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1,minFilter:t.NearestFilter,magFilter:t.NearestFilter});W0.depthTexture=new t.DepthTexture(ce,ce),W0.depthTexture.type=t.UnsignedIntType,W0.depthTexture.minFilter=t.NearestFilter,W0.depthTexture.magFilter=t.NearestFilter,W0.depthTexture.userData.keep=!0,W0.texture.userData.keep=!0,D.push(W0,W0.depthTexture,y);const F0=new t.OrthographicCamera(-1,1,1,-1,.1,1e3);F0.layers.set(Ro);const st=new t.MeshBasicMaterial({colorWrite:!1,side:t.DoubleSide});D.push(st);const q0=new Map,K0=()=>{},ct=n0=>{const y0=n0.userData||{};if(y0.ltDepthMaterial&&y0.ltDepthMaterial.isMaterial)return y0.ltDepthMaterial;const Q=Array.isArray(n0.material)?n0.material[0]:n0.material;if(Q&&Q.map&&Q.map.isTexture&&Q.alphaTest>0){let b0=q0.get(Q);return b0||(b0=new t.MeshBasicMaterial({map:Q.map,alphaTest:Q.alphaTest,colorWrite:!1,side:t.DoubleSide}),q0.set(Q,b0)),b0}return st},zt=()=>{const n0=[],y0=(Q,b0)=>{if(Q===L)return;const D0=b0||!!(Q.userData&&Q.userData.ltCaster);D0&&Q.isMesh&&Q.geometry&&(Q.layers.enable(Ro),n0.push(Q));const T0=Q.children;for(let J0=0;J0<T0.length;J0++)y0(T0[J0],D0)};return o.root&&y0(o.root,!1),n0},dt=new t.Vector3,vt=new t.Vector3,Ft=(n0,y0,Q,b0)=>{vt.set((n0+y0)/2,8,(Q+b0)/2),F0.position.copy(vt).addScaledVector(l,400),F0.up.set(0,1,0),F0.lookAt(vt),F0.updateMatrixWorld(!0);const D0=F0.matrixWorldInverse;let T0=1/0,J0=-1/0,j0=1/0,ot=-1/0,St=1/0,Pt=-1/0;for(const tt of[n0,y0])for(const Tt of[-3,34])for(const I0 of[Q,b0])dt.set(tt,Tt,I0).applyMatrix4(D0),T0=Math.min(T0,dt.x),J0=Math.max(J0,dt.x),j0=Math.min(j0,dt.y),ot=Math.max(ot,dt.y),St=Math.min(St,dt.z),Pt=Math.max(Pt,dt.z);const $0=(J0-T0)/ce,It=(ot-j0)/ce;T0=Math.floor(T0/$0)*$0,J0=T0+Math.ceil((J0-T0)/$0+1)*$0,j0=Math.floor(j0/It)*It,ot=j0+Math.ceil((ot-j0)/It+1)*It,F0.left=T0,F0.right=J0,F0.bottom=j0,F0.top=ot,F0.near=Math.max(.1,-Pt-220),F0.far=-St+10,F0.updateProjectionMatrix(),k.uLtShadowMat.value.multiplyMatrices(F0.projectionMatrix,F0.matrixWorldInverse),k.uLtShadowP.value.x=1/ce,k.uLtShadowP.value.y=1/Math.max(1,F0.far-F0.near)},xt=()=>{const n0=c.state.camera;if(c.state.exploring&&n0&&n0.position){const y0=new t.Vector3;n0.getWorldDirection(y0),y0.y=0,y0.lengthSq()<1e-6&&y0.set(0,0,-1),y0.normalize();const Q=Math.round((n0.position.x+y0.x*ze.ahead)/4)*4,b0=Math.round((n0.position.z+y0.z*ze.ahead)/4)*4;return[Q-ze.h,Q+ze.h,b0-ze.h,b0+ze.h]}return[re.cx-re.hx,re.cx+re.hx,re.cz-re.hz,re.cz+re.hz]};let yt=!0,At=-1e9,ee=!1,Rt=0;const oe=n0=>{const y0=zt(),[Q,b0,D0,T0]=xt();Ft(Q,b0,D0,T0);const J0=[];for(const tt of y0)J0.push([tt,tt.material,tt.onBeforeRender,tt.onAfterRender]),tt.material=ct(tt),tt.onBeforeRender=K0,tt.onAfterRender=K0;const j0=n0.getRenderTarget(),ot=n0.getActiveCubeFace?n0.getActiveCubeFace():0,St=n0.getActiveMipmapLevel?n0.getActiveMipmapLevel():0,Pt=n0.autoClear,$0=n0.xr,It=$0?$0.enabled:!1;try{$0&&($0.enabled=!1),n0.autoClear=!1,n0.setRenderTarget(W0),n0.clear(!1,!0,!1),y0.length&&n0.render(o.root,F0),k.uLtShadowMap.value=W0.depthTexture,k.uLtShadowP.value.w=1,Rt=0}catch(tt){Rt++,k.uLtShadowP.value.w=0,k.uLtShadowMap.value=y,Rt===1&&console.warn("[floes-light] shadow pass failed",tt)}finally{for(const[tt,Tt,I0,at]of J0)tt.material=Tt,tt.onBeforeRender=I0,tt.onAfterRender=at;n0.setRenderTarget(j0,ot,St),n0.autoClear=Pt,$0&&($0.enabled=It)}},qt=new t.BufferGeometry;qt.setAttribute("position",new t.BufferAttribute(new Float32Array(9),3));const jt=new t.MeshBasicMaterial({colorWrite:!1,depthWrite:!1,depthTest:!1}),bt=new t.Mesh(qt,jt);bt.name="floes-shadow-hook",bt.frustumCulled=!1,bt.renderOrder=-1e3,bt.userData.noReflect=!0,bt.onBeforeRender=(n0,y0,Q)=>{if(!yt||ee||Rt>3||Q===F0)return;const b0=c.state.camera;if(!(b0&&Q!==b0&&c.state.clock-At<2)&&!(n0.xr&&n0.xr.isPresenting)){ee=!0;try{oe(n0)}finally{ee=!1,yt=!1,At=c.state.clock}}},L.add(bt);const _t=e.ACTIONS["ice-sun-veil"],ae=[{id:"ice-sun-veil",label:_t.label,position:_t.position.slice(),focus:()=>e.sunFocus(c.state.clock-c.events.sun),run(){const n0=c.state.clock;c.events.sun=e.sunRestart(n0,c.events.sun);for(const y0 of e.SUN_RIPPLES)c.ripple({...y0});return _t.text}}];let ue=1,Et=1,ve=!1;const Dt=n0=>{const y0=e.sunEnv(n0-c.events.sun),Q=e.dustEnv(n0-c.events.dust),b0=e.sunBreakOf(y0,Q);u.uSunBreak.value=b0,u.uMistAmt.value=ue*(1-.34*y0);const D0=u.uWind.value;return D0.x=e.WIND[0],D0.y=e.WIND[1],D0.z=.15*(1+.08*Math.sin(n0*.07)+.05*Math.sin(n0*.19+1.3))+.04*y0,D0.w=0,k.uLtShaft.value.z=b0,b0};return Dt(0),{group:L,uniforms:k,chunk:I,sunDir:l,view:{exposure:.82,environment:.12,bloom:[.1,.45,.88],background:e.OLD_VIEW_LOOK.background},actions:ae,details:[],interactables:[],update(n0,y0,Q){const b0=Number.isFinite(n0)?n0:c.state.clock,T0=Dt(b0)>.02?.12:ve?.25:.5;(b0-At>=T0||b0<At)&&(yt=!0)},setEntrance(n0){Et=Math.min(1,Math.max(0,Number.isFinite(n0)?n0:1)),ue=e.mistBaseAt(Et),Dt(c.state.clock),yt=!0},setExploring(n0){ve=!!n0,yt=!0},prepareExplore(){yt=!0},dispose(){bt.onBeforeRender=K0;for(const n0 of q0.values())n0.dispose();q0.clear(),k.uLtShadowMap.value=y,Sa(L,D)}}}const X0=Math.PI*2,Y0={snowLit:[.78,.748,.772],snowShade:[.6,.635,.775],sparkle:.55,frost:.22,grass:2600,tallGrass:700,nearFine:.4,cardMul:.5,twigMul:.85,twigPx:.62,mistletoe:1,rubble:380,smoke:.3,windowGlow:.1,barkAlb:1,groundDetail:1,screenPx:1e3},Z0=o=>Math.min(1,Math.max(0,o)),z0=(o,t,e)=>o+(t-o)*e,Ae=(o,t)=>t[Math.min(t.length-1,Math.floor(o()*t.length))],Xt=(o,t,e)=>t.map(c=>Math.max(0,c+(o()-.5)*e)),pt=(o,t,e)=>{const c=Z0((e-o)/(t-o));return c*c*(3-2*c)};class Ht{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.u=[],this.idx=[]}get count(){return this.p.length/3}get tris(){return this.idx.length/3}vert(t,e,c,u,l,h,y,k,I=0,L=0){return this.p.push(t,e,c),this.n.push(u,l,h),this.c.push(y[0],y[1],y[2]),this.m.push(k?k[0]:0,k?k[1]:0,k?k[2]:0,k?k[3]:0),this.u.push(I,L),this.count-1}tri(t,e,c){this.idx.push(t,e,c)}tube(t,e,c,u,l,h,y,k=0,I=0){const L=t.length;if(L<2)return;const D=this.count;let K=null,B=0;for(let F=0;F<L;F++){const R=t[Math.max(0,F-1)],t0=t[Math.min(L-1,F+1)];let U=t0[0]-R[0],r0=t0[1]-R[1],Z=t0[2]-R[2];const w0=Math.hypot(U,r0,Z)||1;U/=w0,r0/=w0,Z/=w0,F>0&&(B+=Math.hypot(t[F][0]-t[F-1][0],t[F][1]-t[F-1][1],t[F][2]-t[F-1][2]));let M0,m0,_;K?(M0=K[0],m0=K[1],_=K[2]):Math.abs(r0)<.9?(M0=0,m0=1,_=0):(M0=1,m0=0,_=0);const u0=M0*U+m0*r0+_*Z;let N=M0-U*u0,H=m0-r0*u0,i0=_-Z*u0,p0=Math.hypot(N,H,i0);p0<1e-5&&(N=r0,H=-U,i0=0,p0=Math.hypot(N,H)||1),N/=p0,H/=p0,i0/=p0,K=[N,H,i0];const L0=r0*i0-Z*H,l0=Z*N-U*i0,C0=U*H-r0*N,x0=F/(L-1),A0=[z0(u[0],l[0],x0),z0(u[1],l[1],x0),z0(u[2],l[2],x0)],H0=[z0(h[0],y[0],x0),z0(h[1],y[1],x0),z0(h[2],y[2],x0),h[3]],R0=(e[Math.min(L-1,F+1)]-e[Math.max(0,F-1)])/w0,W0=t[F];for(let F0=0;F0<=c;F0++){const st=F0/c*X0,q0=Math.cos(st),K0=Math.sin(st),ct=N*q0+L0*K0,zt=H*q0+l0*K0,dt=i0*q0+C0*K0;let vt=e[F];k&&(vt*=1+k*(Math.sin(st*3+F*1.7+I)*.6+Math.sin(st*5-F*.9+I*2)*.4));let Ft=ct-U*R0,xt=zt-r0*R0,yt=dt-Z*R0;const At=Math.hypot(Ft,xt,yt)||1;this.vert(W0[0]+ct*vt,W0[1]+zt*vt,W0[2]+dt*vt,Ft/At,xt/At,yt/At,A0,H0,F0/c,B)}}const C=c+1;for(let F=0;F<L-1;F++)for(let R=0;R<c;R++){const t0=D+F*C+R,U=t0+1,r0=t0+C,Z=r0+1;this.idx.push(t0,U,r0,U,Z,r0)}}rod(t,e,c,u,l,h,y,k,I,L=1,D=0,K=0){const B=[],C=[];for(let F=0;F<=L;F++){const R=F/L;B.push([z0(t[0],e[0],R),z0(t[1],e[1],R),z0(t[2],e[2],R)]),C.push(z0(c,u,R))}this.tube(B,C,l,h,y||h,k,I||k,D,K)}box(t,e,c,u=0,l=0,h=null){const y=Math.cos(u),k=Math.sin(u),I=Math.cos(l),L=Math.sin(l),D=(R,t0,U)=>{const r0=t0*I-U*L,Z=t0*L+U*I;return[R*y+Z*k,r0,-R*k+Z*y]},K=e[0]/2,B=e[1]/2,C=e[2]/2,F=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]];for(const[R,t0,U]of F){const r0=D(R[0],R[1],R[2]),Z=this.count;for(const[w0,M0]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const m0=(R[0]+t0[0]*w0+U[0]*M0)*K,_=(R[1]+t0[1]*w0+U[1]*M0)*B,u0=(R[2]+t0[2]*w0+U[2]*M0)*C,N=D(m0,_,u0);this.vert(t[0]+N[0],t[1]+N[1],t[2]+N[2],r0[0],r0[1],r0[2],c,h,(w0+1)*.5*e[0],(M0+1)*.5*e[1])}this.idx.push(Z,Z+1,Z+2,Z,Z+2,Z+3)}}ell(t,e,c,u,l=10,h=7){const y=this.count;for(let k=0;k<=h;k++)for(let I=0;I<=l;I++){const L=k/h*Math.PI,D=I/l*X0,K=Math.sin(L)*Math.cos(D),B=Math.cos(L),C=Math.sin(L)*Math.sin(D),F=K/e[0],R=B/e[1],t0=C/e[2],U=Math.hypot(F,R,t0)||1;this.vert(t[0]+K*e[0],t[1]+B*e[1],t[2]+C*e[2],F/U,R/U,t0/U,c,u,I/l,k/h)}for(let k=0;k<h;k++)for(let I=0;I<l;I++){const L=y+k*(l+1)+I,D=L+1,K=L+l+1,B=K+1;this.idx.push(L,D,K,D,B,K)}}leaf(t,e,c,u,l,h,y,k,I){const L=this.count,D=[c[1]*e[2]-c[2]*e[1],c[2]*e[0]-c[0]*e[2],c[0]*e[1]-c[1]*e[0]];for(let K=0;K<=h;K++){const B=K/h,C=u*Math.sin(Math.PI*Math.min(1,.15+B*.9))*(1-.6*B),F=-y*B*B*l,R=t[0]+e[0]*l*B,t0=t[1]+e[1]*l*B+F,U=t[2]+e[2]*l*B;this.vert(R-c[0]*C,t0-c[1]*C,U-c[2]*C,D[0],D[1],D[2],k,I,0,B),this.vert(R+c[0]*C,t0+c[1]*C,U+c[2]*C,D[0],D[1],D[2],k,I,1,B)}for(let K=0;K<h;K++){const B=L+K*2;this.idx.push(B,B+1,B+2,B+1,B+3,B+2)}}geometry(t){const e=new t.BufferGeometry;return e.setAttribute("position",new t.Float32BufferAttribute(this.p,3)),e.setAttribute("normal",new t.Float32BufferAttribute(this.n,3)),e.setAttribute("aCol",new t.Float32BufferAttribute(this.c,3)),e.setAttribute("aMisc",new t.Float32BufferAttribute(this.m,4)),e.setAttribute("aUv",new t.Float32BufferAttribute(this.u,2)),e.setIndex(this.count>65535?new t.Uint32BufferAttribute(this.idx,1):new t.Uint16BufferAttribute(this.idx,1)),e.computeBoundingSphere(),e}}class Eo{constructor(){this.p=[],this.t=[],this.a=[],this.c=[],this.idx=[],this.n=0}get count(){return this.n}get tris(){return this.idx.length/3}line(t,e,c,u,l,h,y,k,I,L,D){const K=t.length;if(K<2)return;const B=this.n;for(let C=0;C<K;C++){const F=t[Math.max(0,C-1)],R=t[Math.min(K-1,C+1)],t0=R[0]-F[0],U=R[1]-F[1],r0=R[2]-F[2],Z=Math.hypot(t0,U,r0)||1,w0=C/(K-1),M0=Math.max(8e-4,e[C]),m0=t[C],_=z0(c[0],u[0],w0),u0=z0(c[1],u[1],w0),N=z0(c[2],u[2],w0),H=z0(l,h,w0),i0=z0(y,k,w0),p0=z0(I,L,w0);for(const L0 of[-1,1])this.p.push(m0[0],m0[1],m0[2]),this.t.push(t0/Z,U/Z,r0/Z,L0*M0),this.a.push(H,i0,p0,D),this.c.push(_,u0,N);this.n+=2}for(let C=0;C<K-1;C++){const F=B+C*2;this.idx.push(F,F+1,F+2,F+1,F+3,F+2)}}geometry(t){const e=new t.BufferGeometry;return e.setAttribute("position",new t.Float32BufferAttribute(this.p,3)),e.setAttribute("aTw",new t.Float32BufferAttribute(this.t,4)),e.setAttribute("aTm",new t.Float32BufferAttribute(this.a,4)),e.setAttribute("aCol",new t.Float32BufferAttribute(this.c,3)),e.setIndex(this.n>65535?new t.Uint32BufferAttribute(this.idx,1):new t.Uint16BufferAttribute(this.idx,1)),e.computeBoundingSphere(),e.boundingSphere&&(e.boundingSphere.radius+=2),e}}class uo{constructor(){this.p=[],this.k=[],this.s=[],this.f=[],this.c=[],this.n=[],this.count=0}add(t,e,c,u,l,h,y,k,I,L,D,K,B){const C=Math.hypot(D,K,B)||1;for(const[F,R]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])this.p.push(t,e,c),this.k.push(F,R),this.s.push(u,l),this.f.push(h,y,k,I),this.c.push(L[0],L[1],L[2]),this.n.push(D/C,K/C,B/C);this.count++}geometry(t){const e=new t.BufferGeometry,c=this.count,u=c*4>65535?new Uint32Array(c*6):new Uint16Array(c*6);for(let l=0;l<c;l++){const h=l*4,y=l*6;u[y]=h,u[y+1]=h+1,u[y+2]=h+2,u[y+3]=h,u[y+4]=h+2,u[y+5]=h+3}return e.setAttribute("position",new t.Float32BufferAttribute(this.p,3)),e.setAttribute("aCorner",new t.Float32BufferAttribute(this.k,2)),e.setAttribute("aSize",new t.Float32BufferAttribute(this.s,2)),e.setAttribute("aInfo",new t.Float32BufferAttribute(this.f,4)),e.setAttribute("aCol",new t.Float32BufferAttribute(this.c,3)),e.setAttribute("aNrm",new t.Float32BufferAttribute(this.n,3)),e.setIndex(new t.BufferAttribute(u,1)),e.computeBoundingSphere(),e.boundingSphere&&(e.boundingSphere.radius+=6),e}}function Ys(o,t){const u=new Float32Array(262144),l=new Float32Array(512*512),h=new Float32Array(512*512),y=(B,C,F,R,t0,U,r0,Z,w0)=>{const M0=B%2*256,m0=Math.floor(B/2)*256,_=M0+C*256,u0=m0+F*256,N=M0+R*256,H=m0+t0*256,i0=Math.max(U,r0)*.5+1.5,p0=Math.max(M0+2,Math.floor(Math.min(_,N)-i0)),L0=Math.min(M0+256-3,Math.ceil(Math.max(_,N)+i0)),l0=Math.max(m0+2,Math.floor(Math.min(u0,H)-i0)),C0=Math.min(m0+256-3,Math.ceil(Math.max(u0,H)+i0)),x0=N-_,A0=H-u0,H0=x0*x0+A0*A0||1e-6,R0=.5+(t()-.5)*.7;for(let W0=l0;W0<=C0;W0++)for(let F0=p0;F0<=L0;F0++){const st=F0+.5-_,q0=W0+.5-u0;let K0=(st*x0+q0*A0)/H0;K0=K0<0?0:K0>1?1:K0;const ct=st-x0*K0,zt=q0-A0*K0,dt=Math.sqrt(ct*ct+zt*zt),vt=(U+(r0-U)*K0)*.5,Ft=Math.min(1,Math.max(0,vt+.5-dt))*Math.min(1,vt*2+.3);if(Ft<=0)continue;const xt=W0*512+F0;Ft>u[xt]&&(u[xt]=Ft,l[xt]=Z0(Z+(w0-Z)*K0),h[xt]=R0)}},k=(B,C,F,R,t0,U,r0)=>{const Z=B+Math.sin(F)*R,w0=C+Math.cos(F)*R;if(y(0,B,C,Z,w0,t0,t0*.55,r0,r0+.35),U<=0||R<.03)return;const M0=2+Math.floor(t()*3);for(let m0=0;m0<M0;m0++){const _=.2+t()*.75,u0=B+(Z-B)*_,N=C+(w0-C)*_,H=t()<.5?-1:1;k(u0,N,F*.5+H*(.16+t()*.3),R*(.3+t()*.3)*(1.15-_*.5),t0*.6,U-1,r0+.3)}};for(let B=0;B<6;B++)k(.5+(t()-.5)*.3,.03,(t()-.5)*.22,.7+t()*.25,3.4,3,0);const I=(B,C,F,R,t0,U,r0)=>{const Z=B+Math.sin(F)*R,w0=C+Math.cos(F)*R;if(y(1,B,C,Z,w0,t0,t0*.7,r0,r0+.2),U<=0)return;const M0=2+(t()<.4?1:0);for(let m0=0;m0<M0;m0++)I(Z,w0,F+(m0-(M0-1)/2)*(.5+t()*.35)+(t()-.5)*.3,R*(.62+t()*.18),t0*.68,U-1,r0+.2)};I(.5,.03,0,.25,4.2,5,0),I(.42,.03,-.55,.2,3.2,4,.1),I(.58,.03,.55,.2,3.2,4,.1);for(let B=0;B<48;B++){let C=.5+(t()-.5)*.12,F=.03,R=(t()-.5)*1.25*.75;const t0=.45+t()*.5;for(let U=0;U<3;U++){const r0=t0/3,Z=C+Math.sin(R)*r0,w0=F+Math.cos(R)*r0;if(y(2,C,F,Z,w0,2.3-U*.6,1.7-U*.5,U/3,(U+1)/3),t()<.3){const M0=R+(t()<.5?-1:1)*(.3+t()*.3),m0=r0*.6;y(2,Z,w0,Z+Math.sin(M0)*m0,w0+Math.cos(M0)*m0,1,.6,.7,1)}C=Z,F=w0,R=R*.88+(t()-.5)*.12}}y(3,.5,0,.53,.5,2.6,2,0,.2);const L=B=>[.53+.1*B*B,.5+.46*B];for(let B=0;B<10;B++){const C=L(B/10),F=L((B+1)/10);y(3,C[0],C[1],F[0],F[1],1.9,1.6,.3,.4)}for(let B=0;B<90;B++){const C=t(),[F,R]=L(C),t0=.5+t()*1.4*(t()<.75?1:-.6),U=.05+t()*.16*(1-C*.5);y(3,F,R,F+Math.sin(t0)*U,R+Math.cos(t0)*U-U*.3,1.1,.6,.6,1)}const D=new Uint8Array(512*512*4);for(let B=0;B<512*512;B++)D[B*4]=255,D[B*4+1]=Math.round(l[B]*255),D[B*4+2]=Math.round(h[B]*255),D[B*4+3]=Math.round(u[B]*255);const K=new o.DataTexture(D,512,512,o.RGBAFormat,o.UnsignedByteType);return K.generateMipmaps=!0,K.minFilter=o.LinearMipmapLinearFilter,K.magFilter=o.LinearFilter,K.wrapS=K.wrapT=o.ClampToEdgeWrapping,K.anisotropy=4,K.needsUpdate=!0,K}async function Xs(o,t,e){const c={x0:-64,z0:-40,x1:112,z1:104},u=.16,l=Math.ceil((c.x1-c.x0)/u),h=Math.ceil((c.z1-c.z0)/u),y=new Float32Array(l*h).fill(1),k=new Float32Array(l*h),I=new Float32Array(l*h),L=new Float32Array(l*h),D=Math.hypot(t.WIND[0],t.WIND[1])||1,K=t.WIND[0]/D,B=t.WIND[1]/D,C=(_,u0,N,H)=>{const i0=Math.max(0,Math.floor((_-N-c.x0)/u)),p0=Math.min(l-1,Math.ceil((_+N-c.x0)/u)),L0=Math.max(0,Math.floor((u0-N-c.z0)/u)),l0=Math.min(h-1,Math.ceil((u0+N-c.z0)/u));for(let C0=L0;C0<=l0;C0++)for(let x0=i0;x0<=p0;x0++)H(C0*l+x0,c.x0+(x0+.5)*u-_,c.z0+(C0+.5)*u-u0)},F=(_,u0,N,H,i0,p0)=>{C(_,u0,N+Math.max(H*2.2,p0*1.6),(L0,l0,C0)=>{const x0=Math.hypot(l0,C0),A0=Math.max(0,x0-N);y[L0]=Math.min(y[L0],1-.5*Math.exp(-A0/(H*.4))),k[L0]-=i0*Math.exp(-((x0/(N+.8*H))**2));const H0=l0*K+C0*B,R0=-l0*B+C0*K;H0>0&&p0>0?k[L0]+=.34*Math.exp(-((R0/(N*1.2+H0*.22))**2))*Math.exp(-H0/p0)*pt(0,N*1.5+.2,H0):H0<=0&&(k[L0]-=.12*Math.exp(-((R0/(N*1.5+.2))**2))*Math.exp(H0/(N*2+.5)))})},R=(_,u0,N,H)=>C(_,u0,N,(i0,p0,L0)=>{const l0=Math.hypot(p0,L0)/N;l0<1&&(I[i0]=Math.max(I[i0],H*(1-l0*l0)))});for(const _ of t.WILLOWS)F(_[0],_[2],.4,1.3,.22,3),R(_[4],_[6],2.4,.35);for(const _ of t.POPLAR_ROW)F(_[0],_[2],.5,1.8,.3,4),R(_[0],_[2],3.8,.5);for(const _ of t.ELMS)F(_[0],_[2],.55,2.2,.32,4.5),R(_[0],_[2],_[4]*.95,.6);for(const _ of t.NEAR_SHRUBS)F(_[0],_[2],.3*_[3],1.1*_[3],.14,2.4*_[3]),R(_[0],_[2],1.2*_[3],.3);for(const[_,u0,N]of t.STACKS)F(_,u0,2.25*N,1.5,.05,6*N);await e();const t0=t.FENCE_Z,U=Math.sign(B)||-1;for(const[_,u0]of t.FENCES){for(let i0=_;i0<=u0+1e-6;i0+=2.5)F(i0,t0,.07,.45,.05,0);const N=(_+u0)/2,H=(u0-_)/2+1;C(N,t0,Math.max(H,4),(i0,p0,L0)=>{if(Math.abs(p0)>H-.6)return;const l0=L0*U,C0=pt(H-.6,H-2.2,Math.abs(p0));y[i0]=Math.min(y[i0],1-.28*Math.exp(-Math.abs(L0)/.22)*C0),l0>0?k[i0]+=.32*Math.exp(-l0/1.7)*pt(0,.45,l0)*C0:k[i0]-=.08*Math.exp(l0/.7)*C0})}const r0=t.EASEL;F(r0.x,r0.z,.3,.55,.04,1),F(t.STOOL[0],t.STOOL[1],.22,.5,.03,.8);{const _=t.JETTY;C((_.x0+_.x1)/2,(_.z0+_.z1)/2,(_.x1-_.x0)/2+2,(u0,N,H)=>{const i0=Math.max(0,Math.abs(N)-(_.x1-_.x0)/2),p0=Math.max(0,Math.abs(H)-(_.z1-_.z0)/2),L0=Math.hypot(i0,p0);y[u0]=Math.min(y[u0],1-.42*Math.exp(-L0/.45))})}F(t.HOUSE.x,t.HOUSE.z,3.6,2.4,.1,7);for(const _ of t.FOOT_PATHS)for(let u0=1;u0<_.length;u0++){const[N,H]=_[u0-1],[i0,p0]=_[u0],L0=i0-N,l0=p0-H,C0=L0*L0+l0*l0||1e-6;C((N+i0)/2,(H+p0)/2,Math.hypot(L0,l0)/2+1,(x0,A0,H0)=>{const R0=(N+i0)/2+A0-N,W0=(H+p0)/2+H0-H,F0=Z0((R0*L0+W0*l0)/C0),st=Math.hypot(R0-L0*F0,W0-l0*F0);L[x0]=Math.max(L[x0],1-pt(.28,.75,st))})}await e();for(let _=0;_<h;_++){(_&63)===63&&await e();const u0=c.z0+(_+.5)*u;for(let N=0;N<l;N++){const H=c.x0+(N+.5)*u,i0=_*l+N,p0=t.fbm(H*.08+11.3,u0*.08-4.1,3),L0=t.inView(H,u0,.25)?.22:1;k[i0]-=.42*pt(.42,.66,p0)*L0}}const Z=new Float32Array(l*h),w0=_=>{for(let u0=0;u0<h;u0++)for(let N=0;N<l;N++){const H=u0*l+N;Z[H]=(_[H]*2+_[N>0?H-1:H]+_[N<l-1?H+1:H])*.25}for(let u0=0;u0<h;u0++)for(let N=0;N<l;N++){const H=u0*l+N;_[H]=(Z[H]*2+Z[u0>0?H-l:H]+Z[u0<h-1?H+l:H])*.25}};for(let _=0;_<3;_++)w0(k),w0(y),await e();const M0=new Uint8Array(l*h*4);for(let _=0;_<l*h;_++)M0[_*4]=Math.round(Z0(y[_])*255),M0[_*4+1]=Math.round(Z0(.5+k[_])*255),M0[_*4+2]=Math.round(Z0(I[_])*255),M0[_*4+3]=Math.round(Z0(L[_])*255);const m0=new o.DataTexture(M0,l,h,o.RGBAFormat,o.UnsignedByteType);return m0.generateMipmaps=!1,m0.minFilter=o.LinearFilter,m0.magFilter=o.LinearFilter,m0.wrapS=m0.wrapT=o.ClampToEdgeWrapping,m0.needsUpdate=!0,{tex:m0,box:[c.x0,c.z0,1/(l*u),1/(h*u)]}}function Zs(o,t,e){const c={x0:-9.5,z0:4.5,x1:21.5,z1:23},u=.03,l=Math.ceil((c.x1-c.x0)/u),h=Math.ceil((c.z1-c.z0)/u),y=new Float32Array(l*h),k=new Float32Array(l*h),I=[];let L=0;for(const R of t.FOOT_PATHS)for(let t0=0;t0<R.length-1;t0++){const[U,r0]=R[t0],[Z,w0]=R[t0+1],M0=Math.hypot(Z-U,w0-r0),m0=Math.floor(M0/.36),_=(Z-U)/M0,u0=(w0-r0)/M0;for(let N=0;N<m0;N++){const H=(L%2?1:-1)*.13,i0=N*.36,p0=U+_*i0-u0*H+(e()-.5)*.04,L0=r0+u0*i0+_*H+(e()-.5)*.04;I.push([p0,L0,Math.atan2(_,u0)+(e()-.5)*.15,.85+e()*.3,1]),L++}}for(let R=0;R<30;R++){const t0=e()*X0,U=.45+e()*1.2;I.push([t.STOOL[0]+Math.cos(t0)*U,t.STOOL[1]+Math.sin(t0)*U,e()*X0,.55+e()*.4,0])}const D=(R,t0,U,r0,Z)=>{const w0=Math.sin(U),M0=Math.cos(U),m0=Math.cos(U),_=-Math.sin(U),u0=Math.max(0,Math.floor((R-.32-c.x0)/u)),N=Math.min(l-1,Math.ceil((R+.32-c.x0)/u)),H=Math.max(0,Math.floor((t0-.32-c.z0)/u)),i0=Math.min(h-1,Math.ceil((t0+.32-c.z0)/u));for(let p0=H;p0<=i0;p0++)for(let L0=u0;L0<=N;L0++){const l0=c.x0+(L0+.5)*u-R,C0=c.z0+(p0+.5)*u-t0,x0=l0*w0+C0*M0,A0=l0*m0+C0*_,H0=Math.hypot((x0-.055)/.11,A0/(.048*(1-.18*Z0((x0-.05)/.12)))),R0=Math.hypot((x0+.1)/.046,A0/.041),W0=Math.hypot((x0+.02)/.175,A0/.062);let F0=Math.max(1-pt(.72,1,H0),1-pt(.72,1,R0))*r0;if(F0=Math.max(F0,(1-pt(.8,1,W0))*.35*r0),Z){const ct=x0-.2;ct>-.04&&ct<.14&&(F0=Math.max(F0,.2*(1-pt(.006,.022,Math.abs(A0)))*(1-ct/.14)))}const st=Math.min(H0,R0,W0*1.08),q0=st>.95&&st<1.8?(1-Math.abs(st-1.3)/.5)*.7*r0:0,K0=p0*l+L0;F0>y[K0]&&(y[K0]=F0),q0>k[K0]&&(k[K0]=q0)}};for(const R of I)D(R[0],R[1],R[2],R[3],R[4]);const K=new Float32Array(l*h),B=new Float32Array(l*h);for(let R=1;R<h-1;R++)for(let t0=1;t0<l-1;t0++){const U=R*l+t0;K[U]=(y[U]*4+y[U-1]+y[U+1]+y[U-l]+y[U+l])/8,B[U]=(k[U]*4+k[U-1]+k[U+1]+k[U-l]+k[U+l])/8}const C=new Uint8Array(l*h*4);for(let R=0;R<l*h;R++)C[R*4]=Math.round(Z0(K[R])*255),C[R*4+1]=Math.round(Z0(B[R]*(1-K[R]))*255),C[R*4+2]=0,C[R*4+3]=255;const F=new o.DataTexture(C,l,h,o.RGBAFormat,o.UnsignedByteType);return F.generateMipmaps=!1,F.minFilter=o.LinearFilter,F.magFilter=o.LinearFilter,F.wrapS=F.wrapT=o.ClampToEdgeWrapping,F.needsUpdate=!0,{tex:F,box:[c.x0,c.z0,1/(l*u),1/(h*u)],prints:I.length}}function Qs(o,t){const u=new Float32Array(519168),l=(D,K,B,C)=>{if(D<0||K<0||D>=512||K>=338||C<=0)return;const F=((337-K)*512+D)*3;u[F]+=(B[0]-u[F])*C,u[F+1]+=(B[1]-u[F+1])*C,u[F+2]+=(B[2]-u[F+2])*C},h=(D,K,B)=>{let C=!1;for(let F=0,R=B.length-1;F<B.length;R=F++){const[t0,U]=B[F],[r0,Z]=B[R];U>K!=Z>K&&D<(r0-t0)*(K-U)/(Z-U||1e-9)+t0&&(C=!C)}return C},y=[217,205,180];for(let D=0;D<338;D++)for(let K=0;K<512;K++){const B=((337-D)*512+K)*3,C=D/338,F=C<.5?[z0(166,150,C*2),z0(160,148,C*2),z0(172,160,C*2)]:[z0(150,112,C*2-1),z0(148,110,C*2-1),z0(160,124,C*2-1)],t0=!h(K,D,[[40,0],[512,0],[512,338],[0,338],[0,60]])?y:F.map((U,r0)=>z0(y[r0],U,.95));u[B]=t0[0],u[B+1]=t0[1],u[B+2]=t0[2]}const k=(D,K,B,C,F,R,t0=0)=>{const U=Math.cos(t0),r0=Math.sin(t0),Z=B/2,w0=C/2,M0=Z+w0+1;for(let m0=Math.floor(K-M0);m0<=Math.ceil(K+M0);m0++)for(let _=Math.floor(D-M0);_<=Math.ceil(D+M0);_++){const u0=_+.5-D,N=m0+.5-K,H=u0*U+N*r0,i0=-u0*r0+N*U,p0=Math.max(0,Math.abs(H)-Z),L0=Math.hypot(p0,i0),l0=Z0(w0+.5-L0)*(.75+.25*Math.sin(H*.9+i0*3.1));l(_,m0,F,l0*R)}};for(let D=0;D<90;D++)k(140+t()*170,40+t()*120,18+t()*30,3+t()*4,[110+t()*30,105+t()*25,125+t()*25],.7,Math.PI/2+(t()-.5)*.3);for(let D=0;D<40;D++)k(20+t()*120,110+t()*50,12+t()*18,3+t()*3,[120,118,138],.55,Math.PI/2);for(let D=0;D<160;D++)k(t()*512,175+Math.pow(t(),1.4)*120,10+t()*26,2+t()*3,[215+t()*30,212+t()*30,225+t()*25],.55+t()*.4);for(let D=250;D<338;D++)for(let K=260;K<512;K++)h(K,D,[[512,250],[330,300],[270,338],[512,338]])&&l(K,D,[230,226,236],.92);k(300,302,70,3,[70,120,118],.8,-.62);for(let D=0;D<9;D++)k(404+D*9+t()*3,322+Math.sin(D*1.7)*3,7,1.6,[80,60,60],.55,.9+t());const I=new Uint8Array(512*338*4);for(let D=0;D<512*338;D++)I[D*4]=Z0(u[D*3]/255)*255,I[D*4+1]=Z0(u[D*3+1]/255)*255,I[D*4+2]=Z0(u[D*3+2]/255)*255,I[D*4+3]=255;const L=new o.DataTexture(I,512,338,o.RGBAFormat,o.UnsignedByteType);return L.generateMipmaps=!1,L.minFilter=o.LinearFilter,L.magFilter=o.LinearFilter,L.needsUpdate=!0,L}const Kt=`
uniform vec3 uLdSnowLit;
uniform vec3 uLdSnowShade;
uniform float uLdFrost;
uniform float uLdBark;
vec3 ldSnowAlb(vec3 N) {
  return mix(uLdSnowShade, uLdSnowLit, clamp(dot(N, ltSunDir()) * 1.6 + 0.45, 0.0, 1.0));
}
`,vo=`
varying vec3 vW;
varying vec3 vN;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,ho=Kt+`
uniform float uLdKind;
uniform sampler2D uLdFoot;
uniform vec4 uLdFootBox;
uniform sampler2D uLdGround;
uniform vec4 uLdGroundBox;
uniform vec2 uLdDitch[12];
uniform float uLdSparkle;
uniform float uLdDetail;
varying vec3 vW;
varying vec3 vN;
float ldSegD(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-4), 0.0, 1.0);
  return length(pa - ba * h);
}
float ldDitch(vec2 p) {
  float d = 1e3;
  for (int i = 0; i < 6; i++) d = min(d, ldSegD(p, uLdDitch[i], uLdDitch[i + 1]));
  for (int i = 7; i < 11; i++) d = min(d, ldSegD(p, uLdDitch[i], uLdDitch[i + 1]));
  return d;
}
// snow micro relief in metres: wind dunes across the wind, sastrugi ripples, grain; lod fades the small octaves
float ldSnowH(vec2 p, float lod) {
  vec2 wd = normalize(uWind.xy + vec2(1e-4, 0.0));
  vec2 q = vec2(dot(p, wd), dot(p, vec2(-wd.y, wd.x)));
  float h = (cmNoise(vec2(q.x * 0.21, q.y * 0.065)) - 0.5) * 0.085;
  float warp = cmNoise(p * 0.45) * 1.6;
  float rp = cmNoise(vec2(q.x * 1.85 + warp, q.y * 0.34));
  h += (rp - 0.5) * 0.017 * lod;
  h += (cmNoise(p * 6.3) - 0.5) * 0.0045 * lod * lod;
  return h;
}
float ldFootH(vec2 uv) {
  vec4 t = texture2D(uLdFoot, uv);
  return -t.r * 0.045 + t.g * 0.012;
}
float ldCrack(vec2 p) {
  vec2 ip = floor(p);
  vec2 fp = fract(p);
  float d1 = 8.0;
  float d2 = 8.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 o = vec2(cmHash12(ip + g), cmHash12(ip + g + 17.3));
      float d = length(g + o - fp);
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
    }
  }
  return d2 - d1;
}
void main() {
  vec3 Ng = normalize(vN);
  vec2 p = vW.xz;
  float h = vW.y;
  vec3 V = cameraPosition - vW;
  float dist = length(V);
  V = V / max(dist, 1e-3);
  float isNear = 1.0 - step(0.5, uLdKind);
  float isIsle = step(0.5, uLdKind) * (1.0 - step(1.5, uLdKind));
  float lod = (1.0 - smoothstep(12.0, 70.0, dist)) * uLdDetail;
  // ground helper map (contact AO, snow depth, litter, trodden path)
  vec4 gm = vec4(1.0, 0.5, 0.0, 0.0);
  {
    vec2 guv = (p - uLdGroundBox.xy) * uLdGroundBox.zw;
    float inb = smoothstep(0.0, 0.015, guv.x) * smoothstep(1.0, 0.985, guv.x) * smoothstep(0.0, 0.015, guv.y) * smoothstep(1.0, 0.985, guv.y);
    if (inb > 0.0) gm = mix(gm, texture2D(uLdGround, clamp(guv, vec2(0.001), vec2(0.999))), inb);
  }
  float thin = clamp((0.5 - gm.g) * 2.0, 0.0, 1.0);
  float deep = clamp((gm.g - 0.5) * 2.0, 0.0, 1.0);
  float trod = gm.a * isNear;
  // micro relief normal (trodden snow is flatter, drifts are smoother but taller)
  vec3 N = Ng;
  float rel = 0.0;
  float relK = (1.0 - 0.7 * trod) * (0.8 + 0.5 * deep);
  if (lod > 0.002) {
    float e = 0.05;
    float r0 = ldSnowH(p, lod);
    float rx = ldSnowH(p + vec2(e, 0.0), lod);
    float rz = ldSnowH(p + vec2(0.0, e), lod);
    vec2 g = vec2(rx - r0, rz - r0) / e * relK;
    N = normalize(N + vec3(-g.x, 0.0, -g.y) * min(1.0, lod * 1.4));
    rel = r0 * relK;
    if (dist < 9.0) {
      vec2 gq = vec2(cmNoise(p * 37.0), cmNoise(p * 37.0 + 9.1)) - 0.5;
      N = normalize(N + vec3(gq.x, 0.0, gq.y) * 0.06 * (1.0 - dist / 9.0));
    }
  } else {
    rel = (cmNoise(p * 0.15) - 0.5) * 0.04;
  }
  // footprints: one-step parallax into the depth map, then the gradient as normal
  float fp = 0.0;
  if (isNear > 0.5 && dist < 48.0) {
    vec2 fuv = (p - uLdFootBox.xy) * uLdFootBox.zw;
    if (fuv.x > 0.001 && fuv.y > 0.001 && fuv.x < 0.999 && fuv.y < 0.999) {
      float d0 = texture2D(uLdFoot, fuv).r;
      vec2 off = -V.xz / max(V.y, 0.3) * d0 * 0.036;
      fuv = (p + off - uLdFootBox.xy) * uLdFootBox.zw;
      vec2 tx = vec2(uLdFootBox.z * 0.03, 0.0);
      vec2 tz = vec2(0.0, uLdFootBox.w * 0.03);
      float c0 = ldFootH(fuv);
      float cx = ldFootH(fuv + tx);
      float cz = ldFootH(fuv + tz);
      vec2 g = vec2(cx - c0, cz - c0) / 0.03;
      N = normalize(N + vec3(-g.x, 0.0, -g.y) * (1.0 - smoothstep(22.0, 48.0, dist)));
      fp = texture2D(uLdFoot, fuv).r;
    }
  }
  float g0 = cmFbm(p * 0.021 + 3.1);
  float g1 = cmFbm(p * 0.09);
  float g2 = cmNoise(p * 0.8);
  // snow albedo: lit / shade split, slow macro tone (no visible repeat), cavities go blue
  vec3 alb = ldSnowAlb(N);
  alb *= 0.965 + 0.06 * g2 + 0.03 * (g0 - 0.5);
  alb = mix(alb, alb * vec3(1.03, 0.98, 1.0), smoothstep(0.45, 0.7, g1));
  float cav = clamp(0.5 - rel * 14.0, 0.0, 1.0);
  alb = mix(alb, alb * vec3(0.9, 0.95, 1.07), cav * 0.45 * lod);
  alb = mix(alb, uLdSnowShade * vec3(0.93, 0.97, 1.04), clamp(fp * 0.8, 0.0, 1.0));
  alb = mix(alb, alb * vec3(0.93, 0.94, 0.97), trod * 0.7);
  float ao = gm.r * (1.0 - fp * 0.3) * (1.0 - cav * 0.12 * lod);
  float spec = 0.03 + trod * 0.02;
  float rough = 0.75 - trod * 0.15;
  float trans = 0.32;
  // thin snow: dry grass, dark soil and frozen crumbs show through in broken patches
  float brk = cmNoise(p * 3.3) * 0.6 + cmNoise(p * 11.0) * 0.4;
  float slope = 1.0 - Ng.y;
  float ex = smoothstep(0.42, 0.8, thin + (brk - 0.5) * 0.55 + slope * 0.6 - deep * 0.5) * (1.0 - fp) * (1.0 - trod * 0.6);
  float grassOld = smoothstep(0.66, 0.8, g1 + g2 * 0.14 + isIsle * 0.06) * smoothstep(0.5, 1.4, h) * (1.0 - fp) * (1.0 - isNear * 0.5);
  ex = max(ex * isNear, grassOld * (0.42 + 0.3 * isIsle));
  if (ex > 0.001) {
    float st = cmNoise(vec2(p.x * 42.0, p.y * 7.0) + vec2(cmNoise(p * 2.0) * 3.0, 0.0));
    vec3 straw = mix(vec3(0.21, 0.165, 0.10), vec3(0.30, 0.245, 0.15), st);
    vec3 soil = mix(vec3(0.085, 0.072, 0.064), vec3(0.15, 0.14, 0.14), cmNoise(p * 5.0));
    vec3 gnd = mix(straw, soil, smoothstep(0.55, 0.85, brk) * 0.7);
    gnd = mix(gnd, mix(vec3(0.15, 0.13, 0.13), vec3(0.19, 0.155, 0.10), 0.5), isIsle * 0.6);
    float hoar = smoothstep(0.5, 0.9, cmNoise(p * 23.0)) * 0.35;
    gnd = mix(gnd, vec3(0.5, 0.52, 0.57), hoar);
    alb = mix(alb, gnd, ex);
    trans = mix(trans, 0.1, ex);
    rough = mix(rough, 0.9, ex);
    ao *= 1.0 - 0.15 * ex * (1.0 - st);
  }
  // fallen leaves and twig litter under the trees
  float lf = gm.b * smoothstep(0.6, 0.72, cmNoise(p * 8.5) * 0.7 + cmNoise(p * 31.0) * 0.3) * (1.0 - deep * 0.7) * isNear;
  alb = mix(alb, mix(vec3(0.24, 0.15, 0.08), vec3(0.17, 0.12, 0.09), g2), lf * 0.8);
  // rock / steep banks
  alb = mix(alb, vec3(0.14, 0.12, 0.12), smoothstep(0.45, 0.75, slope) * 0.5);
  // frozen ditch: dark clear ice with white crack lines and trapped frost
  if (isNear > 0.5) {
    float dd = ldDitch(p) + (g2 - 0.5) * 0.35;
    float dk = 1.0 - smoothstep(0.22, 0.65, dd);
    if (dk > 0.001) {
      vec3 iceD = mix(vec3(0.20, 0.25, 0.30), vec3(0.36, 0.39, 0.45), cmNoise(p * 3.1));
      float cr = dist < 40.0 ? ldCrack(p * 2.2) : 1.0;
      float crk = (1.0 - smoothstep(0.0, 0.06, cr)) * (1.0 - smoothstep(20.0, 40.0, dist));
      iceD = mix(iceD, vec3(0.5, 0.52, 0.56), crk * 0.7);
      alb = mix(alb, iceD, dk * 0.7);
      N = normalize(mix(N, Ng, dk * 0.8));
      ao *= 1.0 - dk * 0.12;
      spec += dk * 0.22 * (1.0 - crk);
      rough = mix(rough, 0.12, dk * (1.0 - crk));
      trans = mix(trans, 0.0, dk);
    }
  }
  // waterline: wet grey snow, a slushy mud-ice band, the dark lip and the teal rim
  float wet = 1.0 - smoothstep(0.08, 0.5, h + (g2 - 0.5) * 0.12);
  alb = mix(alb, alb * vec3(0.74, 0.77, 0.8), wet * 0.6);
  float band = smoothstep(0.03, 0.1, h) * (1.0 - smoothstep(0.18, 0.42, h + (brk - 0.5) * 0.2));
  vec3 mudIce = mix(vec3(0.17, 0.165, 0.16), vec3(0.28, 0.3, 0.32), cmNoise(vec2(p.x * 3.0, p.y * 9.0)));
  alb = mix(alb, mudIce, band * 0.55);
  float lip = 1.0 - smoothstep(0.02, 0.3, h + (g2 - 0.5) * 0.06);
  float teal = smoothstep(-0.1, 0.06, h) * (1.0 - smoothstep(0.1, 0.28, h));
  alb = mix(alb, vec3(0.07, 0.1, 0.095), lip * 0.85);
  alb = mix(alb, vec3(0.085, 0.16, 0.145), teal * 0.6);
  alb = mix(alb, vec3(0.06, 0.065, 0.075), smoothstep(-0.05, -0.6, h));
  spec += lip * 0.22 + band * 0.05 + wet * 0.02;
  rough = mix(rough, 0.35, max(lip, band * 0.5));
  trans *= 1.0 - max(lip, wet * 0.5);
  vec3 c = ltSurface(alb, N, vW, ao, rough, spec, trans);
  // restrained near-field glitter (view dependent cells, only on clean lit snow)
  if (dist < 24.0 && lip < 0.5) {
    vec2 cell = floor(p * 24.0);
    float hs = cmHash12(cell + floor(V.xz * 7.0) * 17.0);
    float tw = 0.6 + 0.4 * sin(uTime * 1.3 + cmHash12(cell + 5.0) * 40.0);
    float clean = (1.0 - fp) * (1.0 - ex) * (1.0 - lf) * (1.0 - trod * 0.5);
    float spk = step(0.9975, hs) * tw * (1.0 - smoothstep(6.0, 24.0, dist)) * clean * Ng.y;
    c += vec3(0.3, 0.29, 0.33) * spk * uLdSparkle * (0.35 + 0.65 * uSunBreak);
  }
  c = min(c, vec3(2.5));
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`,Js=`
attribute vec2 aIce;
varying vec3 vW;
varying vec3 vN;
varying vec2 vIce;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vIce = aIce;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,$s=Kt+`
varying vec3 vW;
varying vec3 vN;
varying vec2 vIce;
float ldIceCrack(vec2 p) {
  vec2 ip = floor(p);
  vec2 fq = fract(p);
  float d1 = 8.0;
  float d2 = 8.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 o = vec2(cmHash12(ip + g), cmHash12(ip + g + 17.3));
      float d = length(g + o - fq);
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
    }
  }
  return d2 - d1;
}
float ldIceH(vec2 p) {
  return cmNoise(p * 3.0) * 0.6 + cmNoise(p * 11.0) * 0.4;
}
void main() {
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  float t = vIce.x;
  vec3 V = cameraPosition - vW;
  float dist = length(V);
  V = V / max(dist, 1e-3);
  float lod = 1.0 - smoothstep(10.0, 60.0, dist);
  float n1 = cmNoise(vW.xz * 1.7);
  float n2 = cmNoise(vW.xz * 7.0);
  if (lod > 0.002) {
    float e = 0.04;
    float h0 = ldIceH(vW.xz);
    float hx = ldIceH(vW.xz + vec2(e, 0.0));
    float hz = ldIceH(vW.xz + vec2(0.0, e));
    N = normalize(N + vec3(-(hx - h0), 0.0, -(hz - h0)) / e * 0.006 * lod);
  }
  float cr = dist < 35.0 ? ldIceCrack(vW.xz * 1.3) : 1.0;
  float crk = (1.0 - smoothstep(0.0, 0.05, cr)) * lod;
  vec3 iceC = mix(vec3(0.06, 0.11, 0.105), vec3(0.13, 0.215, 0.2), n1);
  iceC = mix(iceC, vec3(0.2, 0.235, 0.245), (1.0 - t) * 0.35);
  float bub = step(0.985, cmHash12(floor(vW.xz * 40.0))) * lod * (1.0 - 0.5 * t);
  iceC = mix(iceC, vec3(0.42, 0.46, 0.5), clamp(bub * 0.5 + crk * 0.55, 0.0, 0.8));
  float dusting = 1.0 - smoothstep(0.15, 0.6, t + (n1 - 0.5) * 0.4);
  dusting = max(dusting, smoothstep(0.58, 0.82, cmNoise(vW.xz * 0.9 + 4.0)) * 0.45 * (1.0 - vIce.y));
  vec3 alb = mix(iceC, ldSnowAlb(N) * 0.9, dusting * 0.85);
  alb = mix(alb, vec3(0.16, 0.27, 0.25), vIce.y * 0.8);
  alb *= 0.9 + 0.2 * n2;
  float spec = mix(0.25, 0.04, dusting) * (1.0 - 0.5 * crk);
  vec3 c = ltSurface(alb, N, vW, 1.0, mix(0.1, 0.7, max(dusting, crk)), spec, 0.6);
  float fr = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 5.0);
  c = mix(c, ltSky(reflect(-V, N)), fr * 0.45 * (1.0 - dusting));
  c = min(c, vec3(2.5));
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`,Go=`
attribute vec3 aCol;
attribute vec4 aMisc;
varying vec3 vW;
varying vec3 vN;
varying vec3 vCol;
varying vec4 vMisc;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  float sw = aMisc.x;
  if (sw > 0.0) {
    float ph = uTime * 0.85 + w.x * 0.21 + w.z * 0.17;
    vec2 d = uWind.xy * (sin(ph) * 0.6 + sin(ph * 2.3 + 1.7) * 0.25 + 0.35);
    w.xz += d * uWind.z * sw * 0.35;
  }
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vCol = aCol;
  vMisc = aMisc;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,tn=Kt+`
varying vec3 vW;
varying vec3 vN;
varying vec3 vCol;
varying vec4 vMisc;
void main() {
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  float n1 = cmNoise(vec2((vW.x + vW.z) * 7.0 + vMisc.w * 13.0, vW.y * 1.2));
  float n2 = cmNoise(vW.xz * 2.3 + vW.y * 0.7);
  vec3 alb = vCol * uLdBark * (0.82 + 0.3 * n1);
  float catchK = vMisc.y;
  float sn = clamp(smoothstep(0.25, 0.8, N.y) * catchK * (0.65 + 0.5 * n2), 0.0, 1.0);
  alb = mix(alb, ldSnowAlb(N), sn);
  alb = mix(alb, vec3(0.56, 0.56, 0.62), clamp(uLdFrost * catchK * 0.35 * (0.5 + n2), 0.0, 0.5));
  vec3 c = ltSurface(alb, N, vW, 1.0, 0.85, 0.02 + sn * 0.02, sn * 0.25);
  c += vCol * vMisc.z;
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`,en=Kt+`
varying vec3 vW;
varying vec3 vN;
varying vec3 vCol;
varying vec4 vMisc;
void main() {
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  float f = cmNoise(vW.xz * 40.0 + vW.y * 23.0);
  vec3 alb = vCol * (0.92 + 0.14 * f);
  vec3 c = ltSurface(alb, N, vW, 1.0, 0.7, 0.03, 0.2);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`,on=`
attribute vec2 aCorner;
attribute vec2 aSize;
attribute vec4 aInfo;
attribute vec3 aCol;
attribute vec3 aNrm;
varying vec3 vW;
varying vec2 vUv;
varying vec3 vCol;
varying vec3 vNrm;
varying vec2 vTR;
void main() {
  vec3 c = (modelMatrix * vec4(position, 1.0)).xyz;
  vec3 tc = cameraPosition - c;
  tc.y = 0.0;
  float tl = length(tc);
  vec3 fw = tl > 1e-4 ? tc / tl : vec3(0.0, 0.0, 1.0);
  vec3 rt = vec3(fw.z, 0.0, -fw.x);
  float cr = cos(aInfo.x);
  float sr = sin(aInfo.x);
  vec2 k = vec2(aCorner.x * cr - aCorner.y * sr, aCorner.x * sr + aCorner.y * cr) * aSize;
  float top = aCorner.y + 0.5;
  float ph = uTime * 0.8 + c.x * 0.13 + c.z * 0.11;
  vec2 sway = uWind.xy * uWind.z * (0.08 + 0.3 * aInfo.z) * top * (sin(ph) * 0.7 + sin(ph * 2.1 + 1.3) * 0.3 + 0.2);
  vec3 w = c + rt * k.x + vec3(sway.x, k.y, sway.y);
  vW = w;
  float cell = aInfo.y;
  vec2 co = vec2(mod(cell, 2.0), floor(cell * 0.5 + 0.01)) * 0.5;
  vUv = co + 0.006 + (aCorner + 0.5) * 0.488;
  vCol = aCol;
  vNrm = aNrm;
  vTR = aInfo.zw;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`,an=Kt+`
uniform sampler2D uLdAtlas;
varying vec3 vW;
varying vec2 vUv;
varying vec3 vCol;
varying vec3 vNrm;
varying vec2 vTR;
void main() {
  vec4 t = texture2D(uLdAtlas, vUv);
  float dist = length(vW - cameraPosition);
  float th = mix(0.45, 0.13, smoothstep(10.0, 260.0, dist));
  if (t.a < th) discard;
  vec3 alb = vCol * uLdBark * (0.78 + 0.44 * t.b);
  float fr = clamp(uLdFrost * (0.3 + 0.7 * t.g) * (0.5 + 0.5 * vTR.x), 0.0, 0.7);
  alb = mix(alb, vec3(0.58, 0.58, 0.64), fr);
  vec3 N = normalize(vNrm);
  float ao = mix(0.6, 1.0, clamp(vTR.y, 0.0, 1.0)) * mix(0.78, 1.0, clamp(vTR.x, 0.0, 1.0));
  vec3 c = ltSurface(alb, N, vW, ao, 0.9, 0.0, 0.5);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`,sn=`
attribute vec3 aCol;
attribute vec4 aMisc;
attribute vec2 aUv;
varying vec3 vW;
varying vec3 vN;
varying vec3 vCol;
varying vec4 vMisc;
varying vec2 vUv;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  float sw = aMisc.x;
  if (sw > 0.0) {
    float ph = uTime * 0.85 + w.x * 0.21 + w.z * 0.17;
    vec2 d = uWind.xy * (sin(ph) * 0.6 + sin(ph * 2.3 + 1.7) * 0.25 + 0.35);
    w.xz += d * uWind.z * sw * 0.35;
  }
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vCol = aCol;
  vMisc = aMisc;
  vUv = aUv;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,nn=Kt+`
varying vec3 vW;
varying vec3 vN;
varying vec3 vCol;
varying vec4 vMisc;
varying vec2 vUv;
void main() {
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 V = cameraPosition - vW;
  float dist = length(V);
  V = V / max(dist, 1e-3);
  float kind = floor(vMisc.z + 0.5);
  float sd = vMisc.w;
  float lod = 1.0 - smoothstep(8.0, 90.0, dist);
  vec2 uv = vUv;
  float n2 = cmNoise(vW.xz * 2.3 + vW.y * 0.7);
  float ao = 1.0;
  float rough = 0.85;
  float spec = 0.02;
  float trans = 0.0;
  vec3 alb = vCol * uLdBark;
  if (kind < 2.5) {
    float f1 = cmNoise(vec2(uv.x * 9.0 + sd * 3.1, uv.y * 0.9));
    float f2 = cmNoise(vec2(uv.x * 23.0 + sd, uv.y * 2.6 + f1 * 2.0));
    float ridge = 1.0 - abs(f1 * 0.65 + f2 * 0.35 - 0.5) * 2.0;
    float fis = smoothstep(0.72, 0.95, ridge) * lod;
    float upper = smoothstep(0.12, 0.6, vMisc.x);
    if (kind < 0.5) {
      fis *= 1.0 - 0.8 * upper;
      float len = step(0.82, cmNoise(vec2(uv.x * 34.0 + sd, uv.y * 14.0))) * upper * lod;
      alb *= mix(1.0, 1.12, upper);
      alb = mix(alb, alb * 0.45, len * 0.7);
    } else if (kind < 1.5) {
      float cut = smoothstep(0.8, 0.95, cmNoise(vec2(uv.x * 7.0 + sd * 2.0, uv.y * 3.2))) * lod;
      fis = max(fis, cut * 0.6);
    } else {
      fis *= 0.2;
      spec = 0.035;
      rough = 0.55;
    }
    float tone = 0.82 + 0.3 * cmNoise(vec2(uv.x * 4.0 + sd * 5.0, uv.y * 0.35));
    alb *= tone * (1.0 - 0.5 * fis);
    ao *= 1.0 - 0.38 * fis;
    vec3 sh = normalize(vec3(-ltSunDir().x, 0.0, -ltSunDir().z) + vec3(1e-4));
    float shady = smoothstep(0.1, 0.85, dot(N, sh));
    float alg = shady * (1.0 - upper) * smoothstep(0.45, 0.7, cmNoise(vec2(uv.x * 5.0, uv.y * 1.1) + sd)) * step(kind, 1.5);
    alb = mix(alb, vec3(0.1, 0.13, 0.075), alg * 0.55);
    ao *= mix(0.72, 1.0, smoothstep(0.0, 0.9, uv.y));
  } else if (kind < 3.5) {
    float tw = cmNoise(vW.xz * 26.0 + vW.y * 21.0);
    float rim = 1.0 - abs(dot(N, V));
    if (tw < rim * 0.95 - 0.25) discard;
    alb = mix(vec3(0.11, 0.13, 0.06), vec3(0.2, 0.21, 0.09), tw) * uLdBark;
    ao = 0.6 + 0.4 * tw;
    trans = 0.3;
  } else {
    float vein = smoothstep(0.42, 0.5, 0.5 - abs(uv.x - 0.5));
    alb = vCol * (0.75 + 0.35 * cmNoise(vW.xz * 40.0 + vW.y * 30.0)) * (0.92 + 0.08 * vein);
    trans = 0.6;
    rough = 0.75;
  }
  float catchK = vMisc.y;
  float sn = clamp(smoothstep(0.25, 0.8, N.y) * catchK * (0.65 + 0.5 * n2), 0.0, 1.0) * step(kind, 2.5);
  alb = mix(alb, ldSnowAlb(N), sn);
  float tipK = clamp(vMisc.x, 0.0, 1.5);
  alb = mix(alb, vec3(0.56, 0.56, 0.62), clamp(uLdFrost * catchK * (0.2 + 0.35 * tipK) * (0.5 + n2), 0.0, 0.55));
  vec3 c = ltSurface(alb, N, vW, ao, rough, spec + sn * 0.01, max(trans, sn * 0.25));
  c = min(c, vec3(2.5));
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`,cn=`
attribute vec4 aTw;
attribute vec4 aTm;
attribute vec3 aCol;
uniform float uLdPx;
uniform float uLdTwigPx;
varying vec3 vW;
varying vec3 vCol;
varying vec4 vTm;
varying vec3 vSide;
varying vec3 vView;
varying float vS;
varying float vCov;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  float sw = aTm.x;
  if (sw > 0.0) {
    float ph = uTime * 0.85 + w.x * 0.21 + w.z * 0.17;
    float fl = sin(uTime * 2.7 + aTm.w * 9.0 + w.y * 0.6) * 0.18;
    vec2 d = uWind.xy * (sin(ph) * 0.6 + sin(ph * 2.3 + 1.7) * 0.25 + 0.35 + fl * aTm.y);
    w.xz += d * uWind.z * sw * 0.35;
  }
  vec3 T = mat3(modelMatrix) * aTw.xyz;
  T = dot(T, T) > 1e-10 ? normalize(T) : vec3(0.0, 1.0, 0.0);
  vec3 vd = cameraPosition - w.xyz;
  float dl = length(vd);
  vd = dl > 1e-4 ? vd / dl : vec3(0.0, 0.0, 1.0);
  vec3 sdv = cross(T, vd);
  float sl = length(sdv);
  sdv = sl > 1e-5 ? sdv / sl : vec3(1.0, 0.0, 0.0);
  float r = abs(aTw.w);
  float pxw = dl * 2.0 / (max(abs(projectionMatrix[1][1]), 1e-3) * max(uLdPx, 64.0));
  float hw = max(r, pxw * uLdTwigPx * 0.5);
  vCov = clamp(r / max(hw, 1e-6), 0.0, 1.0);
  float s = aTw.w < 0.0 ? -1.0 : 1.0;
  w.xyz += sdv * (s * hw);
  vW = w.xyz;
  vCol = aCol;
  vTm = aTm;
  vSide = sdv;
  vView = vd;
  vS = s;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,rn=Kt+`
varying vec3 vW;
varying vec3 vCol;
varying vec4 vTm;
varying vec3 vSide;
varying vec3 vView;
varying float vS;
varying float vCov;
void main() {
  float a = clamp(pow(vCov, 0.8) * 1.1, 0.0, 1.0);
  if (a < 0.02) discard;
  float s = clamp(vS, -1.0, 1.0);
  vec3 N = normalize(normalize(vSide) * s + normalize(vView) * sqrt(max(0.0, 1.0 - s * s)) + vec3(0.0, 0.15, 0.0));
  vec3 alb = vCol * uLdBark;
  float n2 = cmNoise(vW.xz * 2.3 + vW.y * 0.7);
  float fr = clamp(uLdFrost * (0.35 + 0.9 * vTm.y) * (0.6 + 0.6 * n2), 0.0, 0.75);
  alb = mix(alb, vec3(0.58, 0.58, 0.64), fr);
  float ao = mix(0.62, 1.0, clamp(vTm.z, 0.0, 1.0));
  vec3 c = ltSurface(alb, N, vW, ao, 0.85, 0.02, 0.35);
  c = min(c, vec3(2.5));
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), a);
`,ln=`
attribute vec3 aICol;
attribute float aIBend;
varying vec3 vW;
varying vec3 vN;
varying vec3 vCol;
varying float vH;
varying float vU;
void main() {
  mat4 m = modelMatrix;
#ifdef USE_INSTANCING
  m = modelMatrix * instanceMatrix;
#endif
  vec4 w = m * vec4(position, 1.0);
  float hgt = max(position.y, 0.0);
  float ph = uTime * 1.1 + w.x * 0.7 + w.z * 0.5;
  w.xz += uWind.xy * uWind.z * hgt * hgt * (0.5 + 0.5 * sin(ph)) * (0.6 + aIBend);
  vW = w.xyz;
  vN = normalize(mat3(m) * normal);
  vCol = aICol;
  vH = uv.y;
  vU = uv.x;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,fn=Kt+`
varying vec3 vW;
varying vec3 vN;
varying vec3 vCol;
varying float vH;
varying float vU;
void main() {
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  float tip = smoothstep(0.5, 1.0, vH);
  vec3 alb = vCol * uLdBark * (0.62 + 0.5 * vH);
  alb = mix(alb, vec3(0.44, 0.40, 0.31), tip * 0.35);
  float streak = cmNoise(vec2(vU * 6.0 + vW.x * 3.0 + vW.z * 2.0, vH * 30.0));
  alb *= 0.88 + 0.24 * streak;
  alb = mix(alb, vec3(0.55, 0.55, 0.6), clamp(uLdFrost * 0.6 * vH, 0.0, 0.5));
  alb = mix(alb, ldSnowAlb(vec3(0.0, 1.0, 0.0)) * 0.85, (1.0 - smoothstep(0.0, 0.12, vH)) * 0.7);
  float ao = mix(0.4, 1.0, smoothstep(0.0, 0.6, vH));
  vec3 c = ltSurface(alb, N, vW, ao, 0.85, 0.02, 0.55);
  c = min(c, vec3(2.5));
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`,un=`
varying vec3 vW;
varying vec3 vN;
void main() {
  mat4 m = modelMatrix;
#ifdef USE_INSTANCING
  m = modelMatrix * instanceMatrix;
#endif
  vec4 w = m * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(m) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,vn=Kt+`
varying vec3 vW;
varying vec3 vN;
void main() {
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vW);
  float top = smoothstep(0.55, 0.9, N.y);
  vec3 ice = mix(vec3(0.12, 0.2, 0.2), vec3(0.3, 0.37, 0.4), cmNoise(vW.xz * 9.0 + vW.y * 5.0));
  vec3 alb = mix(ice, ldSnowAlb(N) * 0.92, top * 0.8);
  float spec = mix(0.2, 0.03, top);
  vec3 c = ltSurface(alb, N, vW, 1.0, mix(0.12, 0.7, top), spec, 0.7);
  float fr = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 5.0);
  c = mix(c, ltSky(reflect(-V, N)), fr * 0.35 * (1.0 - top));
  c = min(c, vec3(2.5));
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`,hn=`
attribute vec3 aLoc;
varying vec3 vW;
varying vec3 vN;
varying vec3 vLoc;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vLoc = aLoc;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,mn=Kt+`
varying vec3 vW;
varying vec3 vN;
varying vec3 vLoc;
void main() {
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  float u = vLoc.x;
  float y = vLoc.y;
  float f1 = cmNoise(vec2(u * 6.0, y * 2.2));
  float f2 = cmNoise(vec2(u * 23.0 + y * 3.0, y * 9.0));
  float strands = f1 * 0.6 + f2 * 0.4;
  vec3 straw = mix(vec3(0.25, 0.185, 0.11), vec3(0.41, 0.32, 0.185), strands);
  float cap = smoothstep(2.25, 2.6, y);
  straw = mix(straw, straw * vec3(0.8, 0.79, 0.82), cap);
  float eave = smoothstep(1.7, 2.2, y) * (1.0 - smoothstep(2.2, 2.35, y));
  float ao = 1.0 - eave * 0.35 - (1.0 - smoothstep(0.0, 0.5, y)) * 0.2;
  float nn = cmNoise(vec2(u * 1.7, y * 3.0));
  float sn = smoothstep(0.35, 0.75, N.y + (nn - 0.5) * 0.3) * smoothstep(2.2, 2.4, y);
  sn = max(sn, 1.0 - smoothstep(0.05, 0.35 + nn * 0.3, y));
  vec3 alb = mix(straw, ldSnowAlb(N), clamp(sn, 0.0, 1.0));
  vec3 c = ltSurface(alb, N, vW, ao, 0.9, 0.01, 0.15 + sn * 0.15);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`,pn=`
varying vec3 vW;
varying vec3 vN;
varying vec2 vUv;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,dn=Kt+`
uniform sampler2D uLdPaint;
varying vec3 vW;
varying vec3 vN;
varying vec2 vUv;
void main() {
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 s = texture2D(uLdPaint, vUv).rgb;
  vec3 alb = pow(clamp(s, vec3(0.0), vec3(1.0)), vec3(2.2)) * 0.85;
  float wet = cmNoise(vUv * vec2(90.0, 60.0));
  vec3 c = ltSurface(alb, N, vW, 1.0, 0.6, 0.04 + 0.05 * wet, 0.05);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`,xn=`
attribute vec4 aSeed;
uniform vec4 uLdBurst;
uniform vec3 uLdBurstSize;
uniform float uLdBurstDur;
uniform float uLdViewH;
varying float vA;
varying vec3 vW;
void main() {
  float age = uTime - uLdBurst.w;
  vec3 p = uLdBurst.xyz + (aSeed.xyz - 0.5) * uLdBurstSize + vec3(sin(age * 0.8 + aSeed.w * 9.0) * 0.3, -age * (0.25 + aSeed.w * 0.3), cos(age * 0.7 + aSeed.x * 6.0) * 0.3);
  vA = (age > 0.0 && age < uLdBurstDur) ? smoothstep(0.0, 0.35, age) * (1.0 - smoothstep(uLdBurstDur * 0.58, uLdBurstDur, age)) : 0.0;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  float d = max(-mv.z, 0.05);
  vW = p;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(0.03 * uLdViewH * projectionMatrix[1][1] * 0.5 / d, 1.0, 8.0);
  if (vA <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`,wn=`
varying float vA;
varying vec3 vW;
void main() {
  vec2 q = gl_PointCoord - 0.5;
  float r = dot(q, q) * 4.0;
  float g = exp(-r * 3.0) * (1.0 - step(1.0, r));
  vec3 col = vec3(0.6, 0.59, 0.66) * 0.42 * vA * g;
  col = max(ltAerial(col, vW) - ltAerial(vec3(0.0), vW), vec3(0.0));
  gl_FragColor = vec4(ltFinish(col), 1.0);
`,gn=`
attribute vec4 aPuff;
uniform vec3 uLdChimney;
uniform float uLdSmoke;
varying vec2 vQ;
varying float vA;
varying vec3 vW;
varying float vSeed;
void main() {
  float life = 11.0;
  float age = mod(uTime + aPuff.z * life, life);
  float k = age / life;
  vec3 c = uLdChimney + vec3(uWind.x, 0.0, uWind.y) * (age * 0.55 + age * age * 0.03) + vec3(0.0, age * 0.42 - age * age * 0.008, 0.0);
  c.x += sin(age * 0.7 + aPuff.w * 6.0) * 0.25 * k;
  float sz = 0.5 + 2.6 * k;
  vec3 tc = cameraPosition - c;
  vec3 fw = tc / max(length(tc), 1e-3);
  vec3 rt = normalize(cross(vec3(0.0, 1.0, 0.0), fw) + vec3(1e-4, 0.0, 0.0));
  vec3 up = cross(fw, rt);
  vec3 w = c + (rt * aPuff.x + up * aPuff.y) * sz;
  vA = smoothstep(0.0, 0.08, k) * (1.0 - smoothstep(0.45, 1.0, k)) * uLdSmoke;
  vQ = aPuff.xy;
  vW = w;
  vSeed = aPuff.w;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`,Mn=`
varying vec2 vQ;
varying float vA;
varying vec3 vW;
varying float vSeed;
void main() {
  float r = length(vQ) * 2.0;
  float n = cmNoise(vQ * 3.0 + vSeed * 7.0 + uTime * 0.05);
  float a = (1.0 - smoothstep(0.35, 1.0, r + (n - 0.5) * 0.5)) * vA;
  if (a < 0.003) discard;
  vec3 col = ltSurface(vec3(0.5, 0.49, 0.53), vec3(0.0, 1.0, 0.0), vW, 1.0, 1.0, 0.0, 0.5);
  gl_FragColor = vec4(ltFinish(ltAerial(col, vW)), clamp(a, 0.0, 1.0));
`,yn=`
uniform vec3 uLdGlowPos;
varying vec2 vQ;
void main() {
  vec3 tc = cameraPosition - uLdGlowPos;
  vec3 fw = tc / max(length(tc), 1e-3);
  vec3 rt = normalize(cross(vec3(0.0, 1.0, 0.0), fw) + vec3(1e-4, 0.0, 0.0));
  vec3 up = cross(fw, rt);
  vec3 w = uLdGlowPos + (rt * position.x + up * position.y) * 2.2;
  vQ = position.xy;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`,bn=`
uniform vec3 uLdGlowPos;
uniform float uLdGlow;
varying vec2 vQ;
void main() {
  float r = dot(vQ, vQ) * 4.0;
  vec3 col = vec3(1.0, 0.7, 0.4) * exp(-r * 4.0) * uLdGlow;
  col = max(ltAerial(col, uLdGlowPos) - ltAerial(vec3(0.0), uLdGlowPos), vec3(0.0));
  gl_FragColor = vec4(ltFinish(col), 1.0);
`;async function Sn(o){const{THREE:t,layout:e,shared:c}=o,u=new t.Group;u.name="floes-land";const l=async()=>{o.yieldFrame&&await o.yieldFrame()},h=[],y={tris:0,meshes:0},k={uLdSnowLit:{value:new t.Vector3(...Y0.snowLit)},uLdSnowShade:{value:new t.Vector3(...Y0.snowShade)},uLdFrost:{value:Y0.frost},uLdBark:{value:Y0.barkAlb},uLdSparkle:{value:Y0.sparkle}},I=(s,r,f={},a={})=>le(t,o,{uniforms:Object.assign({},k,f),vertexShader:s,fragmentShader:r+Vt+"}",...a}),L=(s,r,f,a={})=>{const w=new t.Mesh(s,r);return w.name=f,a.caster&&(w.userData.ltCaster=!0),a.noReflect&&(w.userData.noReflect=!0),a.noCull&&(w.frustumCulled=!1),a.order!==void 0&&(w.renderOrder=a.order),(a.parent||u).add(w),y.meshes++,y.tris+=s.index?s.index.count/3:s.attributes.position.count/3,w},D=Ys(t,o.random(25101));h.push(D),await l();const K=Zs(t,e,o.random(25102));h.push(K.tex),await l();const B=Qs(t,o.random(25103));h.push(B),await l();const C=await Xs(t,e,l);h.push(C.tex),await l();const F=e.WILLOWS,R=[[3.5,10.6],...F.slice(0,6).map(s=>[s[0],s[2]-1.3]),...F.slice(6,10).map(s=>[s[0]+1.3,s[2]]),[-20.6,61.5]],t0={uLdFoot:{value:K.tex},uLdFootBox:{value:new t.Vector4(...K.box)},uLdGround:{value:C.tex},uLdGroundBox:{value:new t.Vector4(...C.box)},uLdDitch:{value:R.map(([s,r])=>new t.Vector2(s,r))},uLdDetail:{value:Y0.groundDetail}},U=I(vo,ho,{...t0,uLdKind:{value:0}}),r0=I(vo,ho,{...t0,uLdKind:{value:1}}),Z=I(vo,ho,{...t0,uLdKind:{value:2}}),w0=(s,r,f,a)=>{const w=[];let v=s;const g=d=>{for(const[p,T,b]of f)if(d>=p-1e-6&&d<T-1e-6)return b;return a};for(;v<r-1e-6;){w.push(v);let d=g(v);for(const[p]of f)v<p-1e-6&&v+d>p&&(d=p-v);v+d>r&&(d=r-v),v+=Math.max(.05,d)}return w.push(r),w},M0=async(s,r,f,a)=>{const w=s.length,v=r.length,g=new Float32Array(w*v*3);for(let b=0;b<v;b++){b%10===9&&await l();for(let S=0;S<w;S++){const W=(b*w+S)*3;g[W]=s[S],g[W+1]=e.fin(f(s[S],r[b]),-2),g[W+2]=r[b]}}const d=w*v>65535?new Uint32Array((w-1)*(v-1)*6):new Uint16Array((w-1)*(v-1)*6);let p=0;for(let b=0;b<v-1;b++)for(let S=0;S<w-1;S++){const W=b*w+S,A=W+w,E=W+1,P=A+1;d[p++]=W,d[p++]=A,d[p++]=E,d[p++]=E,d[p++]=A,d[p++]=P}const T=new t.BufferGeometry;return T.setAttribute("position",new t.BufferAttribute(g,3)),T.setIndex(new t.BufferAttribute(d,1)),a&&(a.pos=g),await l(),T.computeVertexNormals(),T.computeBoundingSphere(),T},m0={xs:null,zs:null,pos:null},_=(s,r)=>{let f=0,a=s.length-2;for(;f<a;){const w=f+a+1>>1;s[w]<=r?f=w:a=w-1}return f},u0=(s,r)=>{const{xs:f,zs:a,pos:w}=m0;if(!w||!(s>=f[0]&&s<=f[f.length-1]&&r>=a[0]&&r<=a[a.length-1]))return e.heightAt(s,r);const v=_(f,s),g=_(a,r),d=f.length,p=Z0((s-f[v])/(f[v+1]-f[v])),T=Z0((r-a[g])/(a[g+1]-a[g])),b=w[(g*d+v)*3+1],S=w[((g+1)*d+v)*3+1],W=w[(g*d+v+1)*3+1],A=w[((g+1)*d+v+1)*3+1];return p+T<=1?b+(W-b)*p+(S-b)*T:A+(S-A)*(1-p)+(W-A)*(1-T)};{const s=e.NEAR_RECT,r=Y0.nearFine,f=w0(s.x0,s.x1,[[-48,-20,.85],[-20,40,r],[40,120,.85]],3.6),a=w0(s.z0,s.z1,[[-36,-22,.85],[-22,40,r],[40,92,.85]],3.6);m0.xs=f,m0.zs=a,L(await M0(f,a,(w,v)=>e.nearHeight(w,v),m0),U,"floes-land-near",{caster:!1})}await l();{const s=e.ISLE_MESH.rings*2,r=e.ISLE_MESH.segs*2,f=e.ISLE_MESH.reach,a=e.ISLE_MESH.pow,w=[],v=[],g=Math.cos(-e.ISLE.ang),d=Math.sin(-e.ISLE.ang);for(let S=0;S<=s;S++){const W=(S/s)**a*f;for(let A=0;A<r;A++){const E=A/r*X0,P=Math.cos(E)*e.ISLE.rx*W,X=Math.sin(E)*e.ISLE.rz*W,Y=e.ISLE.x+P*g-X*d,j=e.ISLE.z+P*d+X*g;w.push(Y,e.fin(e.isleHeight(Y,j),-1.6),j)}}for(let S=0;S<s;S++)for(let W=0;W<r;W++){const A=S*r+W,E=S*r+(W+1)%r;v.push(A,E,A+r,E,E+r,A+r)}const p=new t.BufferGeometry;p.setAttribute("position",new t.Float32BufferAttribute(w,3)),p.setIndex(v),p.computeVertexNormals();const T=p.attributes.normal;let b=0;for(let S=0;S<T.count;S++)b+=T.getY(S);if(b<0){const S=p.index.array;for(let W=0;W<S.length;W+=3){const A=S[W+1];S[W+1]=S[W+2],S[W+2]=A}p.computeVertexNormals()}p.computeBoundingSphere(),L(p,r0,"floes-land-isle")}await l();{const s=w0(-720,820,[[-260,260,4]],8),r=w0(-660,280,[[-200,-110,4]],8);L(await M0(s,r,e.farMeshH),Z,"floes-land-far")}await l();{const s=e.SHORE,r=[];for(let d=0;d<s.length-1;d++){const[p,T]=s[d],[b,S]=s[d+1],W=Math.hypot(b-p,S-T)||1;if(Math.hypot((p+b)/2,(T+S)/2)>165)continue;const A=Math.max(1,Math.ceil(W/.4));for(let E=0;E<A;E++){const P=E/A;r.push([p+(b-p)*P,T+(S-T)*P])}}const f=r.length,a={p:[],nm:[],a:[],idx:[]};let w=0;const v=[];for(let d=0;d<f;d++){const p=r[Math.max(0,d-1)],T=r[Math.min(f-1,d+1)];let b=T[0]-p[0],S=T[1]-p[1];const W=Math.hypot(b,S)||1;b/=W,S/=W;const A=S,E=-b;d>0&&(w+=Math.hypot(r[d][0]-r[d-1][0],r[d][1]-r[d-1][1]));const P=.3+1.7*Z0((e.fbm(w*.06,3.7,3)-.3)*2.2)+.25*(e.vnoise(w*.9,1.3)-.5);v.push([r[d][0],r[d][1],A,E,Math.max(.22,P)])}for(let d=0;d<f;d++){const[p,T,b,S,W]=v[d],A=[[-1,.03,0,0],[-.5,.03,.1,0],[0,.028,.3,0],[.45*W,.026,.55,0],[W-.08,.024,.85,0],[W,.018,1,1],[W+.02,-.05,1,1]];for(let E=0;E<A.length;E++){const[P,X,Y,j]=A[E];a.p.push(p+b*P,X,T+S*P),E===6?a.nm.push(b,.15,S):E===5?a.nm.push(b*.6,.8,S*.6):a.nm.push(0,1,0),a.a.push(Y,j)}}const g=7;for(let d=0;d<f-1;d++)for(let p=0;p<g-1;p++){const T=d*g+p,b=(d+1)*g+p,S=d*g+p+1,W=(d+1)*g+p+1;a.idx.push(T,b,S,b,W,S)}if(f>1){const d=new t.BufferGeometry;d.setAttribute("position",new t.Float32BufferAttribute(a.p,3)),d.setAttribute("normal",new t.Float32BufferAttribute(a.nm,3)),d.setAttribute("aIce",new t.Float32BufferAttribute(a.a,2)),d.setIndex(a.idx),d.computeBoundingSphere(),L(d,I(Js,$s,{},{side:t.DoubleSide}),"floes-shore-ice",{noReflect:!0})}}await l();{const s=o.random(25311),r=e.JETTY,f=[],a=[];{const T=[];for(let A=0;A<6;A++){const E=A/6*X0+(s()-.5)*.7,P=.7+s()*.5;T.push([Math.cos(E)*P,(s()-.5)*.25,Math.sin(E)*P])}const b=[(s()-.5)*.2,.55,(s()-.5)*.2],S=[0,-.45,0],W=(A,E,P)=>{const X=E[0]-A[0],Y=E[1]-A[1],j=E[2]-A[2],f0=P[0]-A[0],e0=P[1]-A[1],v0=P[2]-A[2];let h0=Y*v0-j*e0,G=j*f0-X*v0,o0=X*e0-Y*f0;const J=Math.hypot(h0,G,o0)||1;h0/=J,G/=J,o0/=J;for(const N0 of[A,E,P])f.push(N0[0],N0[1],N0[2]),a.push(h0,G,o0)};for(let A=0;A<6;A++){const E=T[A],P=T[(A+1)%6];W(b,P,E),W(S,E,P)}}const w=new t.BufferGeometry;w.setAttribute("position",new t.Float32BufferAttribute(f,3)),w.setAttribute("normal",new t.Float32BufferAttribute(a,3));const v=e.SHORE,g=[];let d=0;for(let p=0;p<v.length-1;p++)d+=Math.hypot(v[p+1][0]-v[p][0],v[p+1][1]-v[p][1]);for(let p=0;g.length<Y0.rubble&&p<Y0.rubble*6;p++){let T=s()*d,b=0;const S=s(),W=s(),A=s(),E=s(),P=s(),X=s();for(;b<v.length-2;b++){const lt=Math.hypot(v[b+1][0]-v[b][0],v[b+1][1]-v[b][1]);if(T<=lt)break;T-=lt}const[Y,j]=v[b],[f0,e0]=v[b+1],v0=Math.hypot(f0-Y,e0-j)||1,h0=Z0(T/v0),G=(f0-Y)/v0,o0=(e0-j)/v0,J=o0,N0=-G,S0=S<.35?-.2-W*.9:.4+W*2.2,E0=Y+(f0-Y)*h0+J*S0,d0=j+(e0-j)*h0+N0*S0;if(Math.hypot(E0,d0)>165||e.inView(E0,d0,.25)||E0>r.x0-1&&E0<r.x1+1&&d0>r.z0-1&&d0<r.z1+1)continue;const G0=.05+Math.pow(A,2.2)*.32,et=S0<0?u0(E0,d0)+G0*.08:.02+G0*.12;g.push([E0,et,d0,G0,E*X0,(P-.5)*.5,(X-.5)*.5])}if(g.length){const p=new t.InstancedMesh(w,I(un,vn),g.length),T=new t.Matrix4,b=new t.Quaternion,S=new t.Euler,W=new t.Vector3,A=new t.Vector3;g.forEach(([E,P,X,Y,j,f0,e0],v0)=>{S.set(f0,j,e0),b.setFromEuler(S),W.set(Y*(1+f0),Y*.32,Y*(1-e0)),A.set(E,P,X),T.compose(A,b,W),p.setMatrixAt(v0,T)}),p.instanceMatrix.needsUpdate=!0,p.computeBoundingSphere(),p.name="floes-ice-chips",p.userData.noReflect=!0,u.add(p),y.meshes++,y.tris+=f.length/9*g.length}else w.dispose()}await l();const N=I(Go,tn,{},{side:t.DoubleSide}),H=I(sn,nn,{},{side:t.DoubleSide}),i0={uLdPx:{value:Y0.screenPx},uLdTwigPx:{value:Y0.twigPx}},p0=I(cn,rn,i0,{side:t.DoubleSide,transparent:!0,depthWrite:!0}),L0=I(on,an,{uLdAtlas:{value:D}},{side:t.DoubleSide}),l0=[.15,.137,.14],C0=[.215,.19,.185],x0=[.175,.155,.158],A0=[.25,.22,.225],H0=(s,r)=>[s[0]*r,s[1]*r,s[2]*r],R0=(s,r,f)=>[z0(s[0],r[0],f),z0(s[1],r[1],f),z0(s[2],r[2],f)],W0=s=>{const r=Math.hypot(s[0],s[1],s[2])||1;return[s[0]/r,s[1]/r,s[2]/r]},F0=(s,r,f=1)=>[s[0]+r[0]*f,s[1]+r[1]*f,s[2]+r[2]*f],st=(s,r)=>[s[1]*r[2]-s[2]*r[1],s[2]*r[0]-s[0]*r[2],s[0]*r[1]-s[1]*r[0]],q0=(s,r)=>{const f=Z0(r)*(s.length-1),a=Math.min(s.length-2,Math.floor(f)),w=f-a,v=s[a],g=s[a+1];return[z0(v[0],g[0],w),z0(v[1],g[1],w),z0(v[2],g[2],w)]},K0=(s,r)=>{const f=Math.min(s.length-2,Math.floor(Z0(r)*(s.length-1))),a=s[f],w=s[f+1];return W0([w[0]-a[0],w[1]-a[1],w[2]-a[2]])},ct=(s,r,f,a,w,v,g)=>{const d=[r.slice()];let p=W0(f),T=r.slice();for(let b=1;b<=w;b++)p=W0([p[0]+(s()-.5)*g,p[1]+v+(s()-.5)*g*.5,p[2]+(s()-.5)*g]),T=F0(T,p,a/w),d.push(T);return d},zt=(s,r,f,a,w,v,g,d,p,T,b,S,W)=>{const A=ct(r,f,a,w,2,S,.3);s.line(A,[v,v*.55,.0015],g,d,p,p+.5,.25,1,T,T+.03,b);for(let E=0;E<W;E++){const P=q0(A,.35+r()*.4),X=W0([a[0]+(r()-.5)*1.4,a[1]+S*2+(r()-.5)*.6,a[2]+(r()-.5)*1.4]),Y=w*(.3+r()*.25);s.line([P,F0(P,X,Y)],[v*.4,.0012],g,d,p+.3,p+.7,.6,1,T,T+.02,b)}},dt=(s,r,f,a,w)=>{s.ell(f,[a,a*.85,a],[.15,.17,.08],[.6,.2,3,w],9,6),s.rod(F0(f,[0,-a*.9,0]),f,.02,.012,3,l0,l0,[.6,0,1,w],[.6,0,1,w])},vt=(s,r,f,a)=>{const w=W0([(r()-.5)*1.2,-.6-r()*.4,(r()-.5)*1.2]),v=W0(st(w,[0,1,0])),g=R0([.3,.19,.1],[.22,.14,.09],r());s.leaf(f,w,v,.022+r()*.012,.06+r()*.04,2,.4,g,[1.2,0,4,a])},Ft=(s,r,f,a,w,v,g,d,p,T)=>{const b=!!T.near,S=d*(.085+a()*.03)*(T.wide||1),W=a()*10,A=(a()-.5)*.012*d,E=(a()-.5)*.012*d,P=e0=>[w+A*e0,v+d*e0,g+E*e0],X=.16+d*.012,Y=e0=>X*Math.max(.12,1-e0*1.05)*(1+.35*Math.max(0,.05-e0)*20),j=T.twigCol?T.twigCol[0]:x0,f0=T.twigCol?T.twigCol[1]:A0;if(s){const e0=[],v0=[],h0=b?12:6;for(let o0=0;o0<=h0;o0++){const J=-.03+.91*o0/h0;e0.push(P(J)),v0.push(Y(Math.max(0,J)))}if(s.tube(e0,v0,b?10:6,l0,C0,[0,.35,0,W],[1,.5,0,W],.06,W),b)for(let o0=0;o0<5;o0++){const J=o0/5*X0+a()*.8,N0=Math.cos(J),S0=Math.sin(J),E0=X*(2.2+a()*1.2);s.rod([w+N0*X*.5,v+.35+a()*.2,g+S0*X*.5],[w+N0*E0,v-.12,g+S0*E0],X*.42,.03,6,l0,l0,[0,.6,0,W],[0,.9,0,W],3)}const G=b?44:22;for(let o0=0;o0<G;o0++){const J=.1+.78*(o0+a()*.8)/G,N0=o0*2.39996+a()*.5,S0=(.14+a()*.26)*(1.1-J*.5),E0=Math.pow(Math.sin(Math.PI*(.08+.92*J)),.6);let d0=Math.min(d*.4,S*.9/Math.sin(S0)*(.55+.45*E0));if(d0=Math.min(d0,(d*1-J*d)/Math.cos(S0)),d0<.6)continue;const G0=Math.cos(N0),et=Math.sin(N0),lt=P(J),Bt=[lt[0]+G0*Y(J)*.8,lt[1],lt[2]+et*Y(J)*.8],Zt=[G0*Math.sin(S0*2.2),Math.cos(S0*2.2),et*Math.sin(S0*2.2)],Q0=ct(a,Bt,Zt,d0,b?4:3,.18,.12),O=Math.max(.025,Y(J)*.33);if(s.tube(Q0,Q0.map((ut,Lt)=>z0(O,.008,Lt/(Q0.length-1))),b?5:4,l0,C0,[J*J*1.2,.8,0,W],[1.4,1,0,W]),r){const ut=Math.round((b?7:5)*Y0.twigMul);for(let Lt=0;Lt<ut;Lt++){const wt=.22+.78*(Lt+a())/ut,rt=q0(Q0,wt),V0=K0(Q0,wt),mt=W0([V0[0]+(a()-.5)*.7,V0[1]+.9,V0[2]+(a()-.5)*.7]);zt(r,a,rt,mt,.35+d0*(.1+a()*.14),Math.max(.0035,O*z0(.35,.15,wt)),j,f0,1.2+wt*.5,J+wt*.08,W,.12,b?2:1)}}if(b)for(let ut=0;ut<3;ut++){const Lt=.3+a()*.5,wt=q0(Q0,Lt),rt=N0+(a()<.5?-1:1)*(.4+a()*.5),V0=[Math.cos(rt)*Math.sin(S0*1.2),Math.cos(S0*.8),Math.sin(rt)*Math.sin(S0*1.2)],mt=ct(a,wt,V0,d0*(.22+a()*.15),2,.2,.15);if(s.tube(mt,[O*.4,O*.25,.005],4,C0,C0,[1.2,1,0,W],[1.6,1,0,W]),r)for(let Qt=0;Qt<1;Qt++)zt(r,a,q0(mt,.4+a()*.6),W0([V0[0],V0[1]+.8,V0[2]]),.25+a()*.35,.004,j,f0,1.6,J+.05,W,.1,1)}if(T.mist&&J>.45&&a()<.05*Y0.mistletoe&&dt(s,a,q0(Q0,.4+a()*.4),.3+a()*.35,W),f){const ut=Math.round((b?6:5)*Y0.cardMul);for(let Lt=0;Lt<ut;Lt++){const wt=.35+.65*(Lt+a())/ut,rt=Q0[Math.min(Q0.length-1,Math.round(wt*(Q0.length-1)))],V0=S*(.5+a()*.35)*(b?.85:1),mt=V0*(1.8+a()*.6),Qt=H0(Xt(a,Ae(a,p),.035),T.alb||1);f.add(rt[0],rt[1]+mt*.25,rt[2],V0,mt,(a()-.5)*.25,0,(rt[1]-v)/d,Z0(Math.hypot(rt[0]-w,rt[2]-g)/S),Qt,rt[0]-w,S*.4,rt[2]-g)}}}}if(f){const e0=Math.round((T.cards||130)*(d/22)*(s?Y0.cardMul*.8:1)),v0=v+d*.14;for(let h0=0;h0<e0;h0++){const G=Math.pow(a(),.85),o0=Math.pow(Math.sin(Math.PI*(.06+.94*G)),.7)*(1-.3*G),J=S*o0*Math.sqrt(.25+a()*.75),N0=a()*X0,S0=w+A*G+Math.cos(N0)*J,E0=g+E*G+Math.sin(N0)*J,d0=v0+G*(d*.86),G0=(T.size||1)*(.9+a()*.6)*(d/22),et=H0(Xt(a,Ae(a,p),.035).map((lt,Bt)=>lt+G*.03+(Bt===2?.01:0)),T.alb||1);f.add(S0,d0,E0,1.25*G0,2.5*G0*(.85+a()*.4),(a()-.5)*.3,a()<.75?0:2,G,J/Math.max(.001,S),et,S0-w,S*.35,E0-g)}}},xt=(s,r,f,a,w,v,g,d,p,T,b)=>{const S=!!b.near,W=v+d-p*.95,A=a()*10,E=b.twigCol?b.twigCol[0]:x0,P=b.twigCol?b.twigCol[1]:A0;if(s){const X=.18+d*.014,Y=v+d*.42;if(s.rod([w,v-.4,g],[w,Y,g],X*1.3,X*.7,S?10:6,l0,C0,[0,.4,1,A],[.2,.6,1,A],S?6:3,.08,A),S)for(let e0=0;e0<5;e0++){const v0=e0/5*X0+a()*.8,h0=Math.cos(v0),G=Math.sin(v0),o0=X*(2.4+a()*1.2);s.rod([w+h0*X*.55,v+.45+a()*.2,g+G*X*.55],[w+h0*o0,v-.12,g+G*o0],X*.5,.035,6,l0,l0,[0,.6,1,A],[0,.9,1,A],3)}const j=(e0,v0,h0,G,o0)=>{const J=ct(a,e0,v0,h0,S?4:2,.1,.25),N0=Z0((J[J.length-1][1]-v)/d);s.tube(J,J.map((d0,G0)=>z0(G,G*.55,G0/(J.length-1))),o0>=2?S?7:4:S?4:3,l0,C0,[N0*.5,.7,1,A],[N0*1.2,.9,1,A]);const S0=J[J.length-1];if(r&&o0===1)for(let d0=0;d0<2;d0++){const G0=.3+a()*.5,et=K0(J,G0);zt(r,a,q0(J,G0),W0([et[0]+(a()-.5)*1.4,et[1]+.3,et[2]+(a()-.5)*1.4]),h0*.35,G*.3,E,P,N0+.4,N0,A,.06,1)}if(o0<=0){if(r){const d0=Math.round((S?6:4)*Y0.twigMul);for(let G0=0;G0<d0;G0++){const et=W0([v0[0]+(a()-.5)*1.3,v0[1]+.3+(a()-.5)*.6,v0[2]+(a()-.5)*1.3]);zt(r,a,q0(J,.6+a()*.4),et,.3+h0*(.45+a()*.4),Math.max(.003,G*.5),E,P,N0*1.2+.2,N0,A,.08,S?2:1)}}if(S&&a()<.3)for(let d0=0;d0<3;d0++)vt(s,a,F0(S0,[(a()-.5)*.5,(a()-.5)*.3,(a()-.5)*.5]),A);if(f&&a()<Y0.cardMul+.25){const d0=p*(.32+a()*.2);f.add(S0[0],S0[1]+d0*.2,S0[2],d0*1.2,d0*1.1,(a()-.5)*1,1,N0,1,H0(Xt(a,Ae(a,T),.04),b.alb||1),S0[0]-w,S0[1]-W+p*.3,S0[2]-g)}return}b.mist&&o0===1&&a()<.12*Y0.mistletoe&&dt(s,a,q0(J,.7),.3+a()*.3,A);const E0=2+(a()<.5?1:0);for(let d0=0;d0<E0;d0++){const G0=.55+a()*.45,et=J[Math.min(J.length-1,Math.round(G0*(J.length-1)))],lt=W0([v0[0]+(a()-.5)*1.1,v0[1]+.25+(a()-.5)*.5,v0[2]+(a()-.5)*1.1]);j(et,lt,h0*(.55+a()*.15),G*.55,o0-1)}},f0=S?7:5;for(let e0=0;e0<f0;e0++){const v0=e0/f0*X0+a()*.6,h0=v+d*(.3+a()*.14),G=[w+Math.cos(v0)*p*.75,W+(a()*.6-.1)*p,g+Math.sin(v0)*p*.75],o0=W0([G[0]-w,G[1]-h0,G[2]-g]);j([w,h0,g],o0,Math.hypot(G[0]-w,G[1]-h0,G[2]-g)*.62,X*.5,S?3:2)}}if(f){const X=Math.round((b.cards||60)*(s?Y0.cardMul*.85:1));for(let Y=0;Y<X;Y++){const j=a()*2-1,f0=a()*X0,e0=Math.sqrt(1-j*j),v0=Math.pow(a(),.4),h0=w+Math.cos(f0)*e0*p*v0,G=g+Math.sin(f0)*e0*p*v0,o0=W+j*p*.75*v0,J=(b.size||1)*(.9+a()*.7);f.add(h0,o0,G,2.2*J,2.2*J,(a()-.5)*1.2,a()<.7?1:0,Z0((o0-v)/d),v0,H0(Xt(a,Ae(a,T),.04),b.alb||1),h0-w,o0-W+p*.25,G-g)}}},yt=[.3,.19,.11],At=[.4,.29,.16],ee=(s,r,f,a,w)=>{const[v,g,d,,p,T,b]=w,S=a()*10,W=[],A=[];for(let P=0;P<=8;P++){const X=P/8;W.push([z0(v,p,X)+(a()-.5)*.06,z0(g-.35,T,X),z0(d,b,X)+(a()-.5)*.06]),A.push(.34*(1+.35*Math.pow(1-X,3))*(1+.25*pt(.7,1,X)))}s.tube(W,A,12,H0(l0,.9),C0,[0,.45,1,S],[0,.6,1,S],.16,S),s.ell([p,T+.1,b],[.5,.3,.48],[.2,.175,.165],[0,.95,1,S],10,7);for(let P=0;P<3;P++){const X=a()*X0;s.ell([p+Math.cos(X)*.32,T+.05+a()*.12,b+Math.sin(X)*.32],[.16,.12,.16],[.19,.17,.16],[0,.9,1,S],7,5)}const E=26+Math.floor(a()*10);for(let P=0;P<E;P++){const X=a()*X0,Y=.22+a()*.2,j=.1+a()*.55,f0=1.4+a()*2.3,e0=[p+Math.cos(X)*Y,T+.18+a()*.14,b+Math.sin(X)*Y],v0=[Math.cos(X)*Math.sin(j),Math.cos(j),Math.sin(X)*Math.sin(j)],h0=ct(a,e0,v0,f0,3,-.02*f0,.05);if(s.tube(h0,[.028,.02,.012,.005],4,yt,At,[.5,1,2,S],[1.6,1,2,S]),f&&P%3===0){const G=h0[2];f.add(G[0],G[1]+.3,G[2],.9+a()*.4,1.5+a()*.5,(a()-.5)*.4,2,.8,1,Xt(a,[.33,.23,.14],.05),G[0]-p,.6,G[2]-b)}}if(r){const P=Math.round(44*Y0.twigMul);for(let X=0;X<P;X++){const Y=a()*X0,j=.18+a()*.25,f0=.05+a()*.7,e0=.8+a()*1.8,v0=[p+Math.cos(Y)*j,T+.15+a()*.15,b+Math.sin(Y)*j],h0=ct(a,v0,[Math.cos(Y)*Math.sin(f0),Math.cos(f0),Math.sin(Y)*Math.sin(f0)],e0,3,-.03*e0,.06);r.line(h0,[.008,.006,.004,.0018],yt,At,.5,1.8,.3,1,.8,.95,S)}}return[p,T,b]},Rt=(s,r,f,a,w,v,g,d,p,T)=>{const b=a()*10;if(s){const W=6+Math.floor(a()*4);for(let A=0;A<W;A++){const E=a()*X0,P=.2+a()*.6,X=w+Math.cos(E)*.12*d,Y=g+Math.sin(E)*.12*d,j=(T?T(X,Y):v)-.1,f0=ct(a,[X,j,Y],[Math.cos(E)*Math.sin(P),Math.cos(P),Math.sin(E)*Math.sin(P)],(.7+a()*.8)*d,3,.05,.2);if(s.tube(f0,[.022*d,.015*d,.009*d,.004],4,l0,C0,[.2,1,1,b],[1.2,1,1,b]),r)for(let e0=0;e0<3;e0++){const v0=.4+a()*.6,h0=K0(f0,v0);zt(r,a,q0(f0,v0),W0([h0[0]+(a()-.5)*1.5,h0[1]+.4,h0[2]+(a()-.5)*1.5]),(.25+a()*.3)*d,.004,x0,A0,1.2,.6,b,.06,1)}a()<.5&&vt(s,a,q0(f0,.6+a()*.4),b)}}const S=Math.round((7+Math.floor(a()*5))*(s?.6:1));for(let W=0;W<S;W++){const A=a()*X0,E=a()*.8*d,P=w+Math.cos(A)*E,X=g+Math.sin(A)*E,Y=v+.45*d+a()*.45*d;f.add(P,Y,X,1.25*d,1.25*d*(.8+a()*.4),(a()-.5)*.8,a()<.6?2:1,.6,.4+.6*E/d,Xt(a,Ae(a,p),.04),P-w,.5,X-g)}},oe=(s,r,f,a,w,v,g,d)=>{const p=f()*10;for(let T=0;T<g;T++){const b=f()*X0,S=f()*.55,W=.95+f()*.9,A=a+Math.cos(b)*S,E=v+Math.sin(b)*S,P=[A,(d?d(A,E):w)-.05,E],X=[(f()-.5)*.22,(f()-.5)*.22],Y=[P[0]+X[0]*W,P[1]+W,P[2]+X[1]*W],j=[z0(P[0],Y[0],.55)-X[0]*.08,z0(P[1],Y[1],.55),z0(P[2],Y[2],.55)-X[1]*.08];if(s){s.tube([P,j,Y],[.0075,.005,.003],4,[.33,.27,.16],[.44,.37,.24],[0,.3,0,p],[1.5,.6,0,p]);for(let f0=0;f0<2;f0++){const e0=.15+f()*.45,v0=[z0(P[0],Y[0],e0),z0(P[1],Y[1],e0),z0(P[2],Y[2],e0)],h0=f()*X0,G=W0([Math.cos(h0),.5+f()*.5,Math.sin(h0)]),o0=W0(st(G,[0,1,0]));s.leaf(v0,G,o0,.011+f()*.006,.3+f()*.25,3,.9+f()*.6,Xt(f,[.4,.33,.21],.06),[.6+e0,.3,0,p])}}r&&r.add(Y[0],Y[1]-.05,Y[2],.32+f()*.12,.7+f()*.2,(f()-.5)*.35,3,.9,1,Xt(f,[.42,.37,.3],.05),Y[0]-a,.8,Y[2]-v)}},qt=new Ht,jt=new Ht,bt=new Eo,_t=new uo;{const s=o.random(25201),r=e.PAL.isle.map(v=>H0(v,.82)),f=[R0(x0,r[0],.35),R0(A0,r[4],.35)];for(const[v,g,d,p]of e.ISLE_POPLARS)Ft(qt,bt,_t,s,v,g,d,p,r,{cards:150,size:1.15,near:!0,mist:!0,twigCol:f});await l();for(const[v,g,d,p,T]of e.ISLE_ROUNDS)xt(qt,bt,_t,s,v,g,d,p,T,r,{cards:70,size:1.1,near:!0,mist:!0,twigCol:f});await l();for(const[v,g,d,p]of e.ISLE_SHRUBS)Rt(null,null,_t,s,v,g,d,p,r);for(const[v,g,d]of e.ISLE_REEDS)oe(null,_t,s,v,g,d,5+Math.floor(s()*4));const a=e.WEIR,w=[.13,.115,.11];for(let v=a.x0;v<=a.x1+1e-6;v+=a.step){const g=a.zAt(v);jt.rod([v,-.5,g],[v+(s()-.5)*.08,a.postTop+(s()-.5)*.2,g],.12,.1,5,w,w,[0,1,0,1],[0,1,0,1]),jt.rod([v,-.02,g],[v,.07,g],.2,.17,6,[.42,.44,.48],[.5,.51,.55],[0,1,0,2],[0,1,0,2])}for(const v of a.rails)jt.rod([a.x0,v,a.zAt(a.x0)],[a.x1,v,a.zAt(a.x0)+(a.zAt(a.x1)-a.zAt(a.x0))],.07,.07,4,w,w,[0,1,0,3],[0,1,0,3],6)}L(qt.geometry(t),H,"floes-wood-isle",{caster:!0}),L(jt.geometry(t),N,"floes-weir",{caster:!0}),L(bt.geometry(t),p0,"floes-twigs-isle",{order:1}),L(_t.geometry(t),L0,"floes-cards-isle",{noCull:!0}),await l();const ae=new uo;{const s=o.random(25202),r=e.PAL.far.map(f=>H0(f,.85));for(const f of e.FAR_TREES){const[a,w,v,g,d,p,T,b,S]=f;a==="p"?Ft(null,null,ae,s,w,v,g,d,r,{cards:T*1.6,size:b,wide:S}):xt(null,null,ae,s,w,v,g,d,p,r,{cards:Math.round(T*1.6),size:b})}for(let f=-330;f<340;f+=2.6+s()*3){const a=e.northZ(f)-1.5-s()*6,w=e.farHeight(f,a),v=2.2+s()*2.2;ae.add(f,w+v*.4,a,v*2.2,v*1.3,(s()-.5)*.4,s()<.5?1:2,.3,.8,H0(Xt(s,Ae(s,e.PAL.far),.03),.8),0,1,.3)}}L(ae.geometry(t),L0,"floes-cards-far",{noCull:!0}),await l();const ue=new Ht,Et=new Ht,ve=new Ht,Dt=new Eo,n0=new uo,y0=[];{const s=o.random(25203),r=e.PAL.poplar.map(a=>H0(a,.78));for(const[a,w,v,g]of e.POPLAR_ROW)Ft(ue,Dt,n0,s,a,w,v,g,r,{cards:140,size:1,near:!0});await l();for(const[a,w,v,g,d]of e.ELMS)xt(Et,Dt,n0,s,a,w,v,g,d,r,{cards:150,size:1.25,near:!0});await l();for(const a of e.WILLOWS)y0.push(ee(Et,Dt,n0,s,a));const f=e.PAL.willow.concat(e.PAL.poplar).map(a=>H0(a,.8));for(const[a,w,v,g]of e.NEAR_SHRUBS)Rt(Et,Dt,n0,s,a,w,v,g,f,u0);for(const[a,w,v]of e.SHORE_REEDS)oe(ve,n0,s,a,w,v,10+Math.floor(s()*7),u0)}L(ue.geometry(t),H,"floes-wood-poplars",{caster:!0}),L(Et.geometry(t),H,"floes-wood-near",{caster:!0}),L(ve.geometry(t),N,"floes-reeds"),L(Dt.geometry(t),p0,"floes-twigs-near",{order:1}),L(n0.geometry(t),L0,"floes-cards-near",{noCull:!0}),await l();{const s=o.random(25301),r=(b,S,W,A,E,P,X)=>{const Y=[],j=[],f0=[],e0=[];for(let h0=0;h0<b;h0++){const G=h0/b*X0+s()*.6,o0=E+s()*P,J=W+s()*A,N0=X*(.8+s()*.5),S0=.02+s()*.05,E0=Math.cos(G)*S0,d0=Math.sin(G)*S0,G0=Math.cos(G),et=Math.sin(G),lt=-et,Bt=G0,Zt=Y.length/3;for(let Q0=0;Q0<=S;Q0++){const O=Q0/S,ut=o0*O*O,Lt=E0+G0*ut*J,wt=J*O*(1-.25*o0*O),rt=d0+et*ut*J,V0=N0*(1-O*.88),mt=W0([G0*(.3+ut),1,et*(.3+ut)]);Y.push(Lt-lt*V0,wt,rt-Bt*V0,Lt+lt*V0,wt,rt+Bt*V0),j.push(mt[0]-lt*.45,mt[1],mt[2]-Bt*.45,mt[0]+lt*.45,mt[1],mt[2]+Bt*.45),f0.push(0,O,1,O)}for(let Q0=0;Q0<S;Q0++){const O=Zt+Q0*2;e0.push(O,O+1,O+2,O+1,O+3,O+2)}}const v0=new t.BufferGeometry;return v0.setAttribute("position",new t.Float32BufferAttribute(Y,3)),v0.setAttribute("normal",new t.Float32BufferAttribute(j,3)),v0.setAttribute("uv",new t.Float32BufferAttribute(f0,2)),v0.setIndex(e0),{g:v0,tris:e0.length/3}},f=e.FOOT_PATHS,a=(b,S)=>f.some(W=>W.some((A,E)=>{if(E===0)return!1;const P=W[E-1],X=A[0]-P[0],Y=A[1]-P[1],j=X*X+Y*Y||1e-6,f0=Z0(((b-P[0])*X+(S-P[1])*Y)/j);return Math.hypot(b-P[0]-X*f0,S-P[1]-Y*f0)<.55})),w=(b,S)=>e.BLOCKERS.some(W=>W.type==="circle"?Math.hypot(b-W.center[0],S-W.center[1])<W.radius+.25:b>W.min[0]-.3&&b<W.max[0]+.3&&S>W.min[1]-.3&&S<W.max[1]+.3),v=e.JETTY,g=(b,S)=>b>v.x0-.8&&b<v.x1+.8&&S>v.z0-.8&&S<v.z1+.8,d=[[.3,.24,.14],[.26,.21,.13],[.34,.28,.17],[.22,.19,.14]],p=[[.36,.29,.17],[.31,.25,.15],[.4,.33,.2],[.27,.22,.15]],T=[{n:Y0.grass,geo:r(7,3,.2,.36,.15,.45,.012),cols:d,name:"floes-grass",ok:(b,S,W,A)=>{const E=e.fbm(b*.08+11.3,S*.08-4.1,3);return W<=pt(.38,.62,E)*.9+.05&&A>=1.6},sMin:.6,sR:.8},{n:Y0.tallGrass,geo:r(9,4,.45,.45,.25,.55,.009),cols:p,name:"floes-sedge",ok:(b,S,W,A)=>A>=.8&&A<7&&W<.75*(1-pt(3.5,7,A))+.1,sMin:.7,sR:.6}];for(const b of T){const S=[];for(let h0=0;S.length<b.n&&h0<b.n*10;h0++){(h0&2047)===2047&&await l();const G=-40+s()*160,o0=-30+s()*125,J=s(),N0=s(),S0=s(),E0=s(),d0=s();e.inView(G,o0,.25)||w(G,o0)||a(G,o0)||g(G,o0)||b.ok(G,o0,J,e.shoreSD(G,o0))&&S.push([G,u0(G,o0)-.03,o0,b.sMin+N0*b.sR,S0*X0,E0,d0])}const W=b.geo.g;if(!S.length){W.dispose();continue}const A=I(ln,fn,{},{side:t.DoubleSide}),E=new t.InstancedMesh(W,A,S.length),P=new Float32Array(S.length*3),X=new Float32Array(S.length),Y=new t.Matrix4,j=new t.Quaternion,f0=new t.Vector3,e0=new t.Vector3,v0=new t.Vector3(0,1,0);S.forEach(([h0,G,o0,J,N0,S0,E0],d0)=>{j.setFromAxisAngle(v0,N0),f0.set(J,J*(.8+S0*.5),J),e0.set(h0,G,o0),Y.compose(e0,j,f0),E.setMatrixAt(d0,Y);const G0=b.cols[Math.floor(S0*b.cols.length)%b.cols.length];P[d0*3]=G0[0],P[d0*3+1]=G0[1],P[d0*3+2]=G0[2],X[d0]=E0}),W.setAttribute("aICol",new t.InstancedBufferAttribute(P,3)),W.setAttribute("aIBend",new t.InstancedBufferAttribute(X,1)),E.instanceMatrix.needsUpdate=!0,E.computeBoundingSphere(),E.name=b.name,E.userData.noReflect=!0,u.add(E),y.meshes++,y.tris+=b.geo.tris*S.length}}await l();const Q=new Ht,b0=I(pn,dn,{uLdPaint:{value:B}},{side:t.DoubleSide});{const s=o.random(25401),r=e.JETTY,f=[.19,.155,.13],a=[.13,.11,.1],w=[.46,.5,.55],v=[0,1,0,5],g=[0,.8,0,6];for(let G=r.x0+.15;G<r.x1;G+=.32)Q.box([G,r.top-.04,(r.z0+r.z1)/2],[.28,.07,r.z1-r.z0+(s()-.5)*.12],Xt(s,f,.04),(s()-.5)*.03,0,v);for(const G of[r.z0+.15,r.z1-.15]){Q.box([(r.x0+r.x1)/2,r.top-.15,G],[r.x1-r.x0,.14,.16],a,0,0,g);for(let o0=r.x0+.3;o0<r.x1-.2;o0+=.35+s()*.3){if(s()<.45)continue;const J=.05+s()*.24;Q.rod([o0,r.top-.22,G],[o0+(s()-.5)*.01,r.top-.22-J,G],.014,.001,4,w,w,[0,0,0,7],[0,0,0,7])}}for(let G=r.x0+.2;G<r.x1;G+=2.3)for(const o0 of[r.z0+.12,r.z1-.12])Q.rod([G,-1.6,o0],[G,r.top+(G<r.x0+1?.55:-.02),o0],.11,.1,7,a,f,g,g,3,.05,G),Q.rod([G,-.03,o0],[G,.06,o0],.19,.16,8,w,w,v,v),G<r.x0+1&&Q.ell([G,r.top+.56,o0],[.11,.04,.11],[.7,.7,.75],v,8,4);const d=e.FENCE_Z;for(const[G,o0]of e.FENCES){for(let J=G;J<=o0+1e-6;J+=2.5){const N0=e.nearHeight(J,d);Q.rod([J,N0-.3,d],[J+(s()-.5)*.04,N0+1.15,d],.07,.06,6,a,f,g,g,2,.06,J),Q.ell([J,N0+1.16,d],[.08,.035,.08],[.7,.7,.75],v,7,4)}for(const J of[.55,1])for(let N0=G;N0<o0-1e-6;N0+=2.5){const S0=Math.min(o0,N0+2.5);Q.rod([N0,e.nearHeight(N0,d)+J,d+(s()-.5)*.06],[S0,e.nearHeight(S0,d)+J,d],.04,.04,5,f,f,v,v)}for(let J=G;J<o0-1e-6;J+=2.5){const N0=Math.min(o0,J+2.5),S0=e.nearHeight(J,d),E0=e.nearHeight(N0,d);for(let d0=0;d0<4;d0++){const G0=.63+d0*.09,et=[],lt=s()*X0;for(let Bt=0;Bt<=6;Bt++){const Zt=Bt/6,Q0=z0(J,N0,Zt);et.push([Q0,z0(S0,E0,Zt)+G0,d+Math.sin(Zt*Math.PI*5+d0*Math.PI+lt)*.035])}Q.tube(et,et.map(()=>.012),3,[.24,.18,.12],[.3,.22,.14],[0,1,0,d0],[0,1,0,d0])}}}const p=e.EASEL,T=e.EASEL_Y,b=e.EASEL_FW,S=e.EASEL_RT,W=e.EASEL_FACE,A=[.26,.2,.14],E=(G,o0,J)=>[p.x+S[0]*G+b[0]*o0,J,p.z+S[1]*G+b[1]*o0],P=E(0,.26,T+1.82);for(const G of[-.42,.42])Q.rod(E(G,.02,T-.05),P,.024,.019,5,A,A,g,g,2);Q.rod(E(0,.62,T-.05),P,.022,.018,5,A,A,g,g,2),Q.box(E(0,.09,T+.86),[.95,.035,.12],A,W,0,v),Q.box(E(0,.2,T+1.62),[.5,.03,.05],A,W,0,v);const X=e.CANVAS_POS,Y=[Math.sin(W)*Math.cos(.1),Math.sin(.1),Math.cos(W)*Math.cos(.1)];Q.box([X[0]-Y[0]*.016,X[1]-Y[1]*.016,X[2]-Y[2]*.016],[1.04,.7,.028],[.6,.56,.48],W,-.1,[0,.3,0,8]);const j=e.STOOL,f0=e.nearHeight(j[0],j[1]);for(const[G,o0]of[[-.16,-.16],[.16,.16],[-.16,.16],[.16,-.16]])Q.rod([j[0]+G,f0-.05,j[1]+o0],[j[0]-G*.6,f0+.45,j[1]-o0*.6],.016,.016,4,[.24,.19,.14],null,g,g);Q.box([j[0],f0+.47,j[1]],[.38,.03,.34],[.3,.22,.15],W,0,v);const e0=[j[0]+S[0]*.55,f0+.11,j[1]+S[1]*.55];Q.box(e0,[.46,.14,.3],[.27,.19,.12],W+.4,0,v),Q.box([e0[0]-Math.sin(W+.4)*.2,e0[1]+.16,e0[2]-Math.cos(W+.4)*.2],[.46,.012,.3],[.25,.18,.11],W+.4,-1.25,[0,.4,0,8]);const v0=[e0[0],e0[1]+.08,e0[2]];Q.ell(v0,[.17,.008,.12],[.34,.25,.15],g,10,3);const h0=[[.62,.6,.66],[.42,.38,.5],[.55,.42,.45],[.12,.22,.2],[.66,.62,.55],[.3,.3,.38]];h0.forEach((G,o0)=>{const J=o0/h0.length*Math.PI*1.2-.6;Q.ell([v0[0]+Math.cos(J)*.11,v0[1]+.01,v0[2]+Math.sin(J)*.075],[.018,.008,.016],G,[0,0,0,o0],6,3)});for(let G=0;G<3;G++)Q.rod([e0[0]-.12+G*.05,e0[1]+.08,e0[2]+.05],[e0[0]-.08+G*.05,e0[1]+.09,e0[2]-.17],.005,.003,3,[.3,.2,.12],null,g,g)}L(Q.geometry(t),N,"floes-props",{caster:!0});{const s=new t.PlaneGeometry(1,.66),r=L(s,b0,"floes-easel-painting",{caster:!0});r.position.set(e.CANVAS_POS[0],e.CANVAS_POS[1],e.CANVAS_POS[2]),r.rotation.order="YXZ",r.rotation.set(-.1,e.EASEL_FACE,0)}await l();{const s=e.STACK_PROFILE,r=[];for(let p=0;p<s.length-1;p++){const T=s[Math.max(0,p-1)],b=s[p],S=s[p+1],W=s[Math.min(s.length-1,p+2)];for(let A=0;A<4;A++){const E=A/4,P=E*E,X=P*E,Y=(j,f0,e0,v0)=>.5*(2*f0+(-j+e0)*E+(2*j-5*f0+4*e0-v0)*P+(-j+3*f0-3*e0+v0)*X);r.push([Math.max(.005,Y(T[0],b[0],S[0],W[0])),Y(T[1],b[1],S[1],W[1])])}}r.push(s[s.length-1].slice());const f=56,a=[],w=[],v=[],g=[];for(const[p,T,b]of e.STACKS){const S=e.nearHeight(p,T),W=a.length/3;for(let A=0;A<r.length;A++){const[E,P]=r[A],X=r[Math.max(0,A-1)],Y=r[Math.min(r.length-1,A+1)],j=Y[0]-X[0],f0=Y[1]-X[1],e0=A===0||A>=r.length-2?0:1;for(let v0=0;v0<=f;v0++){const h0=v0/f*X0,G=Math.sin(h0),o0=Math.cos(h0),J=e.vnoise(o0*3+7.1+p,G*3+P*2.2)-.5,N0=e.vnoise(o0*9+P*5,G*9-3.3)-.5,S0=E*(1+e0*(.05*J+.025*N0)*(E>.3?1:.3));a.push(p+G*S0*b,S+P*b,T+o0*S0*b);const E0=Math.hypot(f0,j)||1;w.push(G*f0/E0,-j/E0,o0*f0/E0),v.push(h0*2.3,P,b)}}for(let A=0;A<r.length-1;A++)for(let E=0;E<f;E++){const P=W+A*(f+1)+E,X=P+1,Y=P+f+1,j=Y+1;g.push(P,X,Y,X,j,Y)}}const d=new t.BufferGeometry;d.setAttribute("position",new t.Float32BufferAttribute(a,3)),d.setAttribute("normal",new t.Float32BufferAttribute(w,3)),d.setAttribute("aLoc",new t.Float32BufferAttribute(v,3)),d.setIndex(g),d.computeBoundingSphere(),L(d,I(hn,mn,{},{side:t.DoubleSide}),"floes-grainstacks",{caster:!0})}await l();{const s=new Ht,r=e.HOUSE,f=r.rot,a=e.houseLocal,w=[.36,.31,.25],v=[.2,.185,.2],g=[0,1,0,9],d=[0,.3,0,9];s.box(a(0,1.5,0),[7,3.4,5.2],w,f,0,d);const p=Math.hypot(2.9,2.15)+.35,T=Math.atan2(2.15,2.9);s.box(a(0,4.24,-1.45-.08),[7.5,.18,p],v,f,-T,g),s.box(a(0,4.24,1.45+.08),[7.5,.18,p],v,f,T,g);const b=A=>{const E=a(A,3.2,-2.6),P=a(A,3.2,2.6),X=a(A,5.2,0),Y=[Math.cos(f)*Math.sign(A),0,-Math.sin(f)*Math.sign(A)],j=s.vert(E[0],E[1],E[2],Y[0],Y[1],Y[2],w,d),f0=s.vert(P[0],P[1],P[2],Y[0],Y[1],Y[2],w,d),e0=s.vert(X[0],X[1],X[2],Y[0],Y[1],Y[2],w,d);A>0?s.tri(j,e0,f0):s.tri(j,f0,e0)};b(-3.5),b(3.5),s.box(a(1.8,5.3,.8),[.6,1.7,.6],[.3,.24,.22],f,0,d),s.box(a(1.8,6.2,.8),[.72,.1,.72],[.26,.21,.2],f,0,g);const S=.22*Y0.windowGlow/.1;for(const A of[-1.2,1.4]){s.box(a(A,1.6,-2.62),[.9,1,.05],[.62,.45,.24],f,0,[0,0,S,9]),s.box(a(A,1.6,-2.64),[.06,1,.04],[.18,.15,.13],f,0,d),s.box(a(A,1.6,-2.64),[.9,.06,.04],[.18,.15,.13],f,0,d);for(const E of[-1,1])s.box(a(A+E*.62,1.6,-2.65),[.32,1.08,.04],[.2,.26,.24],f,0,d);s.box(a(A,1.06,-2.68),[1,.06,.14],[.4,.38,.36],f,0,g)}s.box(a(-2.8,.95,-2.63),[.95,1.9,.06],[.17,.13,.1],f,0,d);const W=o.random(25501);for(const A of[-3.05,3.05])for(let E=-3.6;E<=3.6;E+=.22+W()*.2){if(W()<.4)continue;const P=a(E,3.05,A),X=.06+W()*.32;s.rod(P,[P[0],P[1]-X,P[2]],.02,.001,4,[.46,.5,.55],null,[0,0,0,9],[0,0,0,9])}L(s.geometry(t),N,"floes-house",{caster:!0})}const D0={uLdGlowPos:{value:new t.Vector3(...e.WINDOW_GLOW)},uLdGlow:{value:Y0.windowGlow}},T0={uLdChimney:{value:new t.Vector3(...e.CHIMNEY)},uLdSmoke:{value:Y0.smoke}};{const r=new Float32Array(108),f=[],a=[];for(let v=0;v<9;v++){for(const[d,p]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])f.push(d,p,v/9,v*.618%1);const g=v*4;a.push(g,g+1,g+2,g,g+2,g+3)}const w=new t.BufferGeometry;w.setAttribute("position",new t.BufferAttribute(r,3)),w.setAttribute("aPuff",new t.Float32BufferAttribute(f,4)),w.setIndex(a),w.boundingSphere=new t.Sphere(new t.Vector3(...e.CHIMNEY),40),L(w,I(gn,Mn,T0,{transparent:!0,depthWrite:!1,side:t.DoubleSide}),"floes-smoke",{noReflect:!0,noCull:!0,order:6})}{const s=new t.BufferGeometry;s.setAttribute("position",new t.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),s.setIndex([0,1,2,0,2,3]),s.boundingSphere=new t.Sphere(new t.Vector3(...e.WINDOW_GLOW),3),L(s,I(yn,bn,D0,{transparent:!0,depthWrite:!1,blending:t.AdditiveBlending,side:t.DoubleSide}),"floes-window-glow",{noReflect:!0,noCull:!0,order:7})}await l();const J0=I(Go,en,{},{side:t.DoubleSide}),j0=[.3,.31,.34],ot=[.6,.6,.62],St=[.05,.05,.06],Pt=[.55,.42,.16],$0=[.28,.22,.13],It=[.33,.34,.37],tt=[.16,.16,.18],Tt=[.07,.07,.08],I0=[0,0,0,3],at=new t.Group;at.name="floes-heron",u.add(at);const Gt=(s,r,f,a)=>{const w=s.p,v=w[f*3]-w[r*3],g=w[f*3+2]-w[r*3+2],d=w[a*3]-w[r*3],p=w[a*3+2]-w[r*3+2];g*d-v*p>=0?s.tri(r,f,a):s.tri(r,a,f)},ht=(s,r,f)=>L(s.geometry(t),J0,r,{caster:!0,parent:f});{const s=new Ht;s.ell([0,0,0],[.28,.12,.115],j0,I0,14,9),s.ell([-.1,.05,0],[.2,.07,.1],[.36,.37,.4],I0,12,6),s.ell([.15,-.06,0],[.1,.085,.075],ot,I0,10,6),s.rod([-.24,.01,0],[-.4,-.025,0],.06,.018,6,j0,[.2,.2,.23],I0,I0,2);for(const r of[-1,1])s.rod([-.05,.07,r*.05],[-.36,0,r*.03],.012,.003,3,[.5,.5,.53],null,I0,I0,2);ht(s,"floes-heron-body",at)}const He=(s,r,f,a)=>{const w=new Ht,v=s[0],g=p=>[p[0]-v[0],p[1]-v[1],p[2]-v[2]];w.tube(s.map(g),r,7,j0,ot,I0,I0),w.tube(s.slice(1).map(p=>g([p[0]+.03,p[1]-.01,p[2]])),r.slice(1).map(p=>p*.25),4,St,St,I0,I0),w.ell(g(f),[.065,.045,.04],ot,I0,10,6),w.rod(g([f[0]-.03,f[1]+.025,0]),g([f[0]-.2,f[1]-.01,0]),.012,.003,4,St,null,I0,I0,2),w.rod(g([f[0]+.045,f[1]-.005,0]),g(a),.019,.002,6,Pt,[.45,.35,.12],I0,I0,2);for(const p of[-1,1])w.ell(g([f[0]+.03,f[1]+.01,p*.034]),[.009,.009,.006],[.6,.52,.12],I0,6,4);const d=new t.Group;return d.position.set(v[0],v[1],v[2]),at.add(d),ht(w,"floes-heron-neck",d),d},he=He([[.22,.05,0],[.3,.2,0],[.25,.33,0],[.29,.46,0],[.34,.52,0]],[.055,.045,.04,.036,.034],[.37,.535,0],[.58,.515,0]),me=He([[.22,.04,0],[.3,.09,0],[.28,.13,0],[.37,.14,0]],[.055,.045,.04,.035],[.41,.145,0],[.62,.13,0]),Fe=(s,r,f,a,w)=>{const v=new Ht,g=r.length,d=[];for(let p=0;p<g;p++){const T=[];for(let b=0;b<=2;b++){const S=b/2,W=z0(r[p][0],f[p][0],S),A=z0(r[p][1],f[p][1],S)*s,E=.016*Math.sin(Math.PI*S)*(1-p/g*.5);T.push(v.vert(W,E,A,0,1,0,S<.5?a[0]:a[1],I0))}d.push(T)}for(let p=0;p<g-1;p++)for(let T=0;T<2;T++)Gt(v,d[p][T],d[p+1][T],d[p][T+1]),Gt(v,d[p+1][T],d[p+1][T+1],d[p][T+1]);if(w){const p=r[g-1],T=f[g-1];for(let b=0;b<6;b++){const S=b/5,W=z0(p[0],T[0],S),A=z0(p[1],T[1],S),E=.35-S*1,P=.14-Math.abs(S-.3)*.08,X=Math.sin(E)*P,Y=Math.cos(E)*P,j=v.vert(W+.016,0,A*s,0,1,0,Tt,I0),f0=v.vert(W-.016,0,A*s,0,1,0,Tt,I0),e0=v.vert(W+X+.006,0,(A+Y)*s,0,1,0,Tt,I0),v0=v.vert(W+X-.006,0,(A+Y)*s,0,1,0,Tt,I0);Gt(v,j,f0,e0),Gt(v,f0,v0,e0)}}return v},oo=[1,-1].map(s=>{const r=new t.Group;r.position.set(.1,.06,s*.105),at.add(r),ht(Fe(s,[[.06,0],[.06,.14],[.05,.28],[.03,.42]],[[-.24,0],[-.25,.14],[-.23,.28],[-.2,.42]],[It,tt],!1),"floes-heron-wing",r);const f=new t.Group;return f.position.set(0,0,s*.42),r.add(f),ht(Fe(s,[[.03,0],[.01,.1],[-.02,.2],[-.05,.28]],[[-.2,0],[-.2,.1],[-.18,.2],[-.15,.28]],[tt,Tt],!0),"floes-heron-hand",f),{piv:r,wrist:f,s}}),Se=new t.Group;Se.position.set(-.02,-.09,0),at.add(Se);{const s=new Ht,r=-(e.HERON_STAND_H-.09);for(const f of[-1,1]){s.rod([0,0,f*.035],[0,-.3,f*.04],.016,.011,5,$0,null,I0,I0,2),s.rod([0,-.3,f*.04],[.015,r,f*.045],.011,.009,5,$0,null,I0,I0,3);for(const a of[-.45,0,.45])s.rod([.015,r,f*.045],[.015+Math.cos(a)*.08,r-.004,f*.045+Math.sin(a)*.08],.006,.003,3,$0,null,I0,I0);s.rod([.015,r,f*.045],[-.03,r-.004,f*.045],.006,.003,3,$0,null,I0,I0)}ht(s,"floes-heron-legs",Se)}const pe=e.HERON_PATH,de=W0([pe[1][0]-pe[0][0],0,pe[1][2]-pe[0][2]]),se={p:new t.Vector3,t:new t.Vector3,t2:new t.Vector3,up:new t.Vector3,r:new t.Vector3,f:new t.Vector3,m:new t.Matrix4},Yt=e.heronCurve(),_e=s=>{const r=s-c.events.heron,f=e.heronPos(r),{p:a,t:w,t2:v,up:g,r:d,f:p,m:T}=se,b=e.heronFlying(r);let S=0,W=1,A=0,E=0,P=!0;if(a.set(f[0],f[1],f[2]),b){const j=e.heronS(r);Yt.getTangentAt(j,w),Yt.getTangentAt(Math.min(1,j+.01),v);const f0=w.x*v.z-w.z*v.x;E=Math.max(-.55,Math.min(.55,-f0*22)),p.copy(w),p.y=Math.max(-.25,Math.min(.3,p.y)),p.normalize(),g.set(0,1,0).applyAxisAngle(p,E),P=j<.035||j>.965,A=pt(0,.06,j)*(1-pt(.9,.97,j)),W=Math.max(.28,pt(0,.45,r-e.HERON_LIFT)*(1-.72*pt(.985,1,j))),j<.12||j>.88?S=Math.sin(r*X0*2.5)*.95:S=r%5.2<3.2?Math.sin(r*X0*1.8)*.75:.12}else{const j=r>e.HERON_DUR&&r<e.HERON_DUR+1.2?1-(r-e.HERON_DUR)/1.2:0;p.set(de[0],0,de[2]),W=j>0?.28+.72*j:.28,S=j>0?Math.sin(r*14)*.5*j:r>=0&&r<e.HERON_LIFT?.3*r/e.HERON_LIFT:-.05,g.set(0,1,0)}d.crossVectors(p,g).normalize(),g.crossVectors(d,p).normalize(),T.makeBasis(p,g,d),at.quaternion.setFromRotationMatrix(T),at.position.copy(a);const X=Z0((W-.28)/.72),Y=Math.sin((b?r:0)*X0*1.8-.9)*.3;for(const j of oo){const f0=j.s;j.piv.rotation.set(z0(-f0*Math.PI/2,-f0*S,X),-f0*1.45*(1-X),0),j.wrist.rotation.set(-f0*Y*X,-f0*2.6*(1-X),0)}Se.rotation.set(0,0,-1.35*A),he.visible=P,me.visible=!P,he.rotation.set(0,P&&!b?Math.sin(s*.37)*.12:0,P&&!b?Math.sin(s*.23+1)*.04:0),c.anchors.heron=f};_e(Number.isFinite(c.state.clock)?c.state.clock:0);const ne={uLdBurst:{value:new t.Vector4(e.WILLOW_HEAD[0],e.WILLOW_HEAD[1]+e.FROST.lift,e.WILLOW_HEAD[2],c.events.frost)},uLdBurstSize:{value:new t.Vector3(...e.FROST.size)},uLdBurstDur:{value:e.FROST.dur},uLdViewH:{value:900}};{const r=o.random(25601),f=new Float32Array(700*4);for(let g=0;g<700*4;g++)f[g]=r();const a=new t.BufferGeometry;a.setAttribute("position",new t.BufferAttribute(new Float32Array(700*3),3)),a.setAttribute("aSeed",new t.BufferAttribute(f,4)),a.boundingSphere=new t.Sphere(new t.Vector3(e.WILLOW_HEAD[0],e.WILLOW_HEAD[1],e.WILLOW_HEAD[2]),12);const w=new t.Points(a,I(xn,wn,ne,{transparent:!0,depthWrite:!1,blending:t.AdditiveBlending}));w.name="floes-frost-fall",w.frustumCulled=!1,w.renderOrder=8,w.userData.noReflect=!0;const v=new t.Vector2;w.onBeforeRender=g=>{g&&g.getDrawingBufferSize&&(g.getDrawingBufferSize(v),v.y>0&&(ne.uLdViewH.value=v.y))},u.add(w),y.meshes++}u.userData.ldStats=y;const ie=e.ACTIONS["ice-heron"],Te=[{id:"ice-heron",label:ie.label,position:ie.position.slice(),focus:()=>{const s=c.anchors.heron||e.heronPos(c.state.clock-c.events.heron);return[s[0],s[1]+.4,s[2]]},run(){const s=c.state.clock,r=s-c.events.heron;if(r>=0&&r<e.HERON_DUR+1.2)return ie.busy;c.events.heron=s;for(const f of e.HERON_RIPPLES)c.ripple({...f});return ie.text}}],nt=e.INTERACT,kt=e.SEAT,ao=[{id:"ice-easel",label:nt["ice-easel"].label,position:nt["ice-easel"].position.slice(),radius:nt["ice-easel"].radius,use(){return nt["ice-easel"].text}},{id:"ice-grainstack",label:nt["ice-grainstack"].label,position:nt["ice-grainstack"].position.slice(),radius:nt["ice-grainstack"].radius,use(){return{hint:nt["ice-grainstack"].hint,update(){return{eye:[kt.x,kt.y+1.02+Math.sin(c.state.clock*.8)*.004,kt.z],yaw:kt.yaw,pitch:-.035}},exit(){return{feet:[+(kt.x+kt.dir[0]*.8).toFixed(2),+(kt.z+kt.dir[1]*.8).toFixed(2)]}}}}},{id:"ice-willow",label:nt["ice-willow"].label,position:nt["ice-willow"].position.slice(),radius:nt["ice-willow"].radius,use(){return c.events.frost=c.state.clock,nt["ice-willow"].text}},{id:"ice-poplars",label:nt["ice-poplars"].label,position:nt["ice-poplars"].position.slice(),radius:nt["ice-poplars"].radius,use(){return nt["ice-poplars"].text}}];return{group:u,heightAt:e.heightAt,actions:Te,interactables:ao,blockers:e.BLOCKERS.map(s=>JSON.parse(JSON.stringify(s))),hazards:[],details:[],update(s,r,f){const a=Number.isFinite(s)?s:c.state.clock;_e(a),ne.uLdBurst.value.w=c.events.frost,typeof window<"u"&&window.innerHeight&&(i0.uLdPx.value=window.innerHeight*Math.min(2,window.devicePixelRatio||1))},setEntrance(s){const r=Number.isFinite(s)?Z0(s):1;T0.uLdSmoke.value=Y0.smoke*pt(.3,1,r),D0.uLdGlow.value=Y0.windowGlow*pt(.4,1,r)},setExploring(){},dispose(){const s=new Set,r=new Set;u.traverse(f=>{f.geometry&&s.add(f.geometry),f.material&&(Array.isArray(f.material)?f.material:[f.material]).forEach(a=>r.add(a))}),s.forEach(f=>f.dispose()),r.forEach(f=>f.dispose()),h.forEach(f=>f.dispose()),h.length=0}}}const O0={reflScale:.5,reflMaxW:1280,reflStaticHz:12,reflGain:.92,reflStretch:1,streakBreak:1,floeReflect:!0,waterDeep:[.046,.05,.064],waterTeal:[.046,.104,.094],capillary:1,ripple:1,glint:.6,slush:.35,pancake:1,skim:1,crack:1,floes:1500,nearMax:240,nearDist:58,nearSeg:18,farSeg:8,brash:800,brashDist:110,floeSnow:[.7,.685,.72],iceGlow:1,floeSpeed:.24,dust:4200},Ho=12,Ct=Math.PI*2,Ln=o=>Math.min(1,Math.max(0,o)),mo=(o,t,e)=>{const c=Ln((e-o)/(t-o));return c*c*(3-2*c)},zn=`
uniform mat4 uWtReflMat;
varying vec3 vW;
varying vec4 vR;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vR = uWtReflMat * w;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,An=`
uniform sampler2D uWtRefl;
uniform float uWtReflOn;
uniform vec4 uWtRip[12];
uniform float uWtGlint;
uniform vec2 uWtFlow;
uniform vec4 uWtBoat;
uniform vec3 uWtDeep;
uniform vec3 uWtTeal;
uniform vec4 uWtK;
uniform vec4 uWtK2;
uniform vec4 uWtK3;
varying vec3 vW;
varying vec4 vR;
// slope field of the still winter river: long streaks along the current, wind lanes, a rare cat's paw of air
vec2 wtSlope(vec2 p, vec2 q, float dist, float lane) {
  vec2 fl = uWtFlow;
  vec2 fp = vec2(-fl.y, fl.x);
  float t = uTime;
  float n1 = cmNoise(vec2(q.x * 0.06 - t * 0.04, q.y * 0.62));
  float n2 = cmNoise(vec2(q.x * 0.19 - t * 0.07, q.y * 1.9 + 4.0));
  float n3 = cmNoise(vec2(q.x * 0.55 - t * 0.12, q.y * 5.1 - 2.0));
  vec2 s = vec2((n1 - 0.5) * 0.020 + (n2 - 0.5) * 0.016 + (n3 - 0.5) * 0.010,
                (n1 - 0.5) * 0.050 + (n2 - 0.5) * 0.048 + (n3 - 0.5) * 0.030);
  float nearF = 1.0 - smoothstep(10.0, 60.0, dist);
  float paw = smoothstep(0.56, 0.86, cmNoise(p * 0.035 + uWind.xy * (t * 0.02) + vec2(3.1, 7.7)));
  paw = max(paw, lane * 0.45);
  float m1 = cmNoise(vec2(q.x * 1.6 - t * 0.2, q.y * 9.0 + 7.0)) - 0.5;
  float m2 = cmNoise(vec2(q.x * 1.3 + t * 0.15, q.y * 7.0 - 3.0)) - 0.5;
  s += vec2(m1, m2) * 0.05 * paw * clamp(uWind.z * 4.0, 0.0, 1.5) * nearF;
  s *= (1.0 - 0.65 * smoothstep(15.0, 180.0, dist)) * (1.0 + lane * 0.35);
  return fl * s.x + fp * s.y;
}
// 4 directional capillary-gravity trains, w^2 = g k + (sigma / rho) k^3; each fades out once its wavelength
// drops under a few pixels and its slope variance is handed to the roughness (lost) instead of aliasing
vec2 wtCapillary(vec2 p, float dist, float lane, out float lost) {
  lost = 0.0;
  vec2 s = vec2(0.0);
  vec2 wd = length(uWind.xy) > 1e-4 ? normalize(uWind.xy) : vec2(0.8, 0.6);
  float wz = clamp(uWind.z * 4.0, 0.2, 1.5) * (0.55 + 0.9 * lane) * uWtK2.x;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float k = 5.5 * pow(1.62, fi);
    float om = sqrt(9.81 * k + 7.4e-5 * k * k * k);
    float an = (fi - 1.5) * 0.55 + sin(fi * 2.3) * 0.2;
    float ca = cos(an);
    float sa = sin(an);
    vec2 dv = vec2(wd.x * ca - wd.y * sa, wd.x * sa + wd.y * ca);
    float ak = 0.016 / (1.0 + fi * 0.35);
    float fade = 1.0 - smoothstep(0.35, 1.0, dist * k / 700.0);
    float grp = 0.45 + 0.55 * cmNoise(p * (0.07 + fi * 0.03) + dv * (uTime * 0.06) + vec2(fi * 3.1, fi * 1.7));
    float ph = dot(dv, p) * k - om * uTime + fi * 1.7;
    s += dv * (cos(ph) * ak * fade * grp * wz);
    lost += ak * ak * (1.0 - fade) * grp * wz * 0.5;
  }
  return s;
}
// expanding rings (12 slots of x, z, start, amp): a short capillary packet, damped with age and radius
vec2 wtRipples(vec2 p) {
  vec2 s = vec2(0.0);
  for (int i = 0; i < 12; i++) {
    vec4 r = uWtRip[i];
    float age = uTime - r.z;
    if (age > 0.0 && age < 8.0 && r.w > 0.0) {
      vec2 dd = p - r.xy;
      float rr = length(dd);
      float ring = age * 1.45 + 0.15;
      float x = rr - ring;
      float env = exp(-x * x * 1.6) * exp(-age * 0.5) * r.w / (1.0 + rr * 0.35);
      float wave = sin(x * 9.0) + 0.45 * sin(x * 15.0 + 1.1) * exp(-age * 0.8);
      s += dd / max(rr, 1e-3) * (wave * env * 0.16);
    }
  }
  return s;
}
// Kelvin wake behind the studio boat (x, z, heading, speed); stationary in the boat frame
vec2 wtWake(vec2 p) {
  float sp = abs(uWtBoat.w);
  if (sp < 0.05) return vec2(0.0);
  vec2 f = vec2(-sin(uWtBoat.z), -cos(uWtBoat.z)) * (uWtBoat.w < 0.0 ? -1.0 : 1.0);
  vec2 d = p - uWtBoat.xy;
  float b = -dot(d, f) - 2.4;
  if (b < -6.0 || b > 70.0) return vec2(0.0);
  vec2 sd = vec2(-f.y, f.x);
  float l = dot(d, sd);
  float al = abs(l);
  float bb = max(b, 0.0);
  float wedge = 0.354 * bb + 1.0;
  float inside = 1.0 - smoothstep(wedge * 0.85, wedge * 1.08, al);
  float k = min(9.81 / max(sp * sp, 0.25), 6.0);
  float amp = min(sp, 3.0) * 0.03 * exp(-bb * 0.055) * smoothstep(-3.0, 1.0, b);
  float tr = cos(bb * k) * inside * 0.6;
  float ed = al - wedge;
  float dv = sin((bb * 0.33 - al) * k * 1.6) * exp(-ed * ed * 0.9);
  float hull = exp(-(al - 1.2) * (al - 1.2) * 3.0) * (1.0 - smoothstep(-3.6, 3.6, abs(b + 2.4) - 2.0)) * 0.8;
  vec2 dir = -f * tr + (sd * (l < 0.0 ? -1.0 : 1.0) * 0.94 - f * 0.34) * (dv + hull * sin(al * 7.0 - b * 2.0));
  return dir * amp;
}
// grease ice / slush patches drifting with the current (damp the small waves, matte)
float wtSlush(vec2 q) {
  vec2 r = q;
  r.x -= uTime * 0.2;
  float n = cmNoise(r * vec2(0.045, 0.16)) * 0.65 + cmNoise(r * vec2(0.14, 0.5) + vec2(3.7, 1.1)) * 0.35;
  return smoothstep(0.58, 0.74, n) * uWtK.z;
}
// cellular noise: x = F1, y = F2 - F1 (crack / rim distance), z = cell id
vec3 wtVor(vec2 x) {
  vec2 ip = floor(x);
  vec2 fp = fract(x);
  float d1 = 8.0;
  float d2 = 8.0;
  float id = 0.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 b = vec2(float(i), float(j));
      vec2 h = vec2(cmHash12(ip + b), cmHash12(ip + b + vec2(17.3, 41.9)));
      vec2 r = b + 0.1 + h * 0.8 - fp;
      float dd = dot(r, r);
      if (dd < d1) { d2 = d1; d1 = dd; id = h.x; } else if (dd < d2) { d2 = dd; }
    }
  }
  float a = sqrt(d1);
  return vec3(a, sqrt(d2) - a, id);
}
`,kn=An+`
void main() {
  vec3 V = vW - cameraPosition;
  float dist = max(length(V), 1e-3);
  vec3 vd = V / dist;
  vec2 p = vW.xz;
  vec2 fl = uWtFlow;
  vec2 fp = vec2(-fl.y, fl.x);
  vec2 q = vec2(dot(p, fl), dot(p, fp));
  vec2 g = cmGrid(p);
  float sd = g.x;
  float depth = max(-g.y, 0.0);
  float nearK = 1.0 - smoothstep(40.0, 95.0, dist);
  // wind lanes: long dull strips where the breeze touches the water
  float lane = smoothstep(0.55, 0.82, cmNoise(vec2(q.x * 0.006 - uTime * 0.004, q.y * 0.034 + 1.3)));
  lane *= clamp(uWind.z * 5.0, 0.3, 1.0);
  // shore skim ice (nilas): a band 0.8 - 3.6 m wide along the waterline
  float skimW = 0.8 + 2.8 * cmNoise(p * 0.045 + vec2(5.1, 2.7));
  float skim = smoothstep(-skimW - 0.45, -skimW + 0.12, sd) * uWtK2.y;
  float slush = wtSlush(q) * (1.0 - smoothstep(-6.0, -1.0, sd)) * (1.0 - skim);
  float lost = 0.0;
  vec2 sw = wtSlope(p, q, dist, lane) * (1.0 - 0.7 * slush);
  sw += wtCapillary(p, dist, lane, lost) * (1.0 - 0.85 * slush);
  sw += (wtRipples(p) * uWtK.x + wtWake(p)) * (1.0 - 0.5 * slush);
  sw *= mix(0.45, 1.0, 1.0 - smoothstep(-4.0, 0.0, sd));
  sw *= 1.0 - 0.9 * skim;
  lost *= 1.0 - 0.9 * skim;
  vec3 n = normalize(vec3(-sw.x, 1.0, -sw.y));
  float cosT = clamp(dot(-vd, n), 0.0, 1.0);
  float F = 0.02 + 0.98 * pow(1.0 - cosT, 5.0);
  vec3 rd = reflect(vd, n);
  rd.y = abs(rd.y) + 1e-4;
  vec3 refl = vec3(0.0);
  if (uWtReflOn < 0.5) {
    refl = ltSky(rd);
  } else {
    vec2 ruv = vR.xy / max(vR.w, 1e-4);
    vec2 off = sw * vec2(0.9, 0.35) / (1.0 + dist * 0.03);
    // reflections break row by row along the flow streaks (the misty Monet smear)
    float rowN = cmNoise(vec2(q.y * 1.7 + 3.0, q.x * 0.02 - uTime * 0.05)) - 0.5;
    off.x += rowN * 0.010 * uWtK3.x * (1.0 - smoothstep(30.0, 220.0, dist)) * (1.0 - skim);
    float spread = mix(0.0014, 0.0075, smoothstep(4.0, 80.0, dist)) * (1.0 + 18.0 * length(sw) + 60.0 * sqrt(lost) + 0.8 * lane);
    spread = min(spread * uWtK3.y * (1.0 - 0.6 * skim), 0.022);
    vec3 acc = vec3(0.0);
    float wsum = 0.0;
    for (int i = -4; i <= 4; i++) {
      float fi = float(i);
      float w = exp(-fi * fi * 0.2);
      vec2 uv = clamp(ruv + off + vec2(0.0, fi * spread), vec2(0.001), vec2(0.999));
      acc += texture2D(uWtRefl, uv).rgb * w;
      wsum += w;
    }
    refl = cmSafe(acc / max(wsum, 1e-4));
  }
  refl *= uWtK.y;
  // water body: deep violet grey, teal over the shallows, the river bed faintly seen through the shallowest
  float shallow = exp(-depth * 0.85) * smoothstep(-9.0, -0.4, sd);
  vec3 inSc = ltFogCol(normalize(vec3(vd.x, 0.02, vd.z))) * 0.16;
  vec3 body = mix(uWtDeep, uWtTeal, clamp(shallow * 1.1, 0.0, 1.0)) + inSc;
  if (depth < 2.5 && nearK > 0.0) {
    float bedN = cmFbm((p + sw * (2.0 + depth * 3.0)) * 1.3);
    vec3 bed = vec3(0.062, 0.066, 0.056) * (0.6 + 0.8 * bedN);
    body = mix(body, bed + inSc * 0.5, exp(-depth * 2.2) * 0.5 * nearK);
  }
  float band = smoothstep(-2.8, -0.5, sd) * (1.0 - smoothstep(0.2, 0.8, sd));
  body = mix(body, uWtTeal * 1.15 + inSc * 0.6, band * 0.55);
  float Fm = clamp(F * 0.92 + 0.05, 0.0, 1.0) * (1.0 - 0.35 * band);
  vec3 col = mix(body, refl, Fm);
  float iceM = 0.0;
  // slush and pancake ice (rounded discs with raised white rims, near only)
  if (slush > 0.002) {
    vec3 slushC = ltSurface(vec3(0.34, 0.34, 0.38), vec3(0.0, 1.0, 0.0), vW, 1.0, 0.8, 0.02, 0.3);
    float pan = 0.0;
    float rim = 0.0;
    if (dist < 50.0 && uWtK2.w > 0.0) {
      vec3 v = wtVor((q - vec2(uTime * 0.2, 0.0)) * vec2(1.25, 1.4));
      float rad = 0.34 + 0.12 * v.z;
      pan = (1.0 - smoothstep(rad - 0.05, rad, v.x)) * smoothstep(0.04, 0.09, v.y) * uWtK2.w;
      rim = smoothstep(rad - 0.12, rad - 0.04, v.x) * pan;
      pan *= (1.0 - smoothstep(30.0, 50.0, dist)) * smoothstep(0.15, 0.6, slush / max(uWtK.z, 1e-3));
    }
    vec3 panN = normalize(vec3(-sw.x * 0.3, 1.0, -sw.y * 0.3));
    vec3 panC = ltSurface(mix(vec3(0.36, 0.37, 0.40), vec3(0.52, 0.53, 0.56), rim), panN, vW, 1.0, 0.75, 0.02, 0.35);
    col = mix(col, mix(slushC, refl, Fm * 0.35), slush * 0.55 * (1.0 - pan));
    col = mix(col, panC, pan * slush * 0.9);
    iceM = max(iceM, slush * 0.55);
  }
  // nilas along the shore: dark thin ice outside, greyer near the bank, polygon cracks, frost flowers, a bright rafted rim
  if (skim > 0.002) {
    float th = smoothstep(-skimW, 0.2, sd);
    vec3 alb = mix(vec3(0.15, 0.17, 0.19), vec3(0.30, 0.32, 0.35), th);
    float ck = 0.0;
    float frost = 0.0;
    if (dist < 90.0) {
      vec3 v = wtVor(p * 0.9 + vec2(11.0, 3.0));
      vec3 v2 = wtVor(p * 3.1 + vec2(2.0, 9.0));
      ck = (1.0 - smoothstep(0.015, 0.05, v.y)) + 0.5 * (1.0 - smoothstep(0.01, 0.035, v2.y)) * (0.4 + 0.6 * th);
      ck = clamp(ck, 0.0, 1.0) * uWtK2.z * (1.0 - smoothstep(35.0, 90.0, dist));
      float fh = cmHash12(floor(p * 14.0));
      frost = step(0.93, fh) * (1.0 - smoothstep(0.1, 0.42, length(fract(p * 14.0) - 0.5))) * (0.3 + 0.7 * th);
      frost *= uWtK2.z * (1.0 - smoothstep(8.0, 30.0, dist));
      alb *= 0.92 + 0.16 * v.z;
    }
    alb = mix(alb, alb * 0.55, ck);
    alb = mix(alb, vec3(0.55, 0.56, 0.59), frost * 0.8);
    float eo = (sd + skimW) * 4.5;
    float edgeL = exp(-eo * eo) * 0.5;
    alb = mix(alb, vec3(0.44, 0.46, 0.49), edgeL);
    vec2 isl = sw * 0.2 + (vec2(cmNoise(p * 2.0), cmNoise(p * 2.0 + 7.3)) - 0.5) * 0.02;
    vec3 iceN = normalize(vec3(-isl.x, 1.0, -isl.y));
    vec3 iceC = ltSurface(alb, iceN, vW, 1.0, mix(0.35, 0.6, th), 0.03, 0.55);
    float Fi = clamp(F * 0.75 + 0.03, 0.0, 1.0) * (1.0 - frost) * (1.0 - 0.5 * th);
    iceC = mix(iceC, refl * 0.85, Fi);
    col = mix(col, iceC, skim * 0.9);
    iceM = max(iceM, skim * 0.9);
  }
  // GGX sun glint (energy capped; in the mist it is only a soft smear)
  vec3 Ls = ltSunDir();
  vec3 Vv = -vd;
  vec3 H = normalize(Ls + Vv);
  float NoL = max(dot(n, Ls), 0.0);
  float NoV = max(dot(n, Vv), 1e-3);
  float NoH = max(dot(n, H), 0.0);
  float VoH = max(dot(Vv, H), 0.0);
  float ga = clamp(0.035 + sqrt(lost) * 1.6 + lane * 0.03 + slush * 0.25 + skim * 0.2, 0.03, 0.4);
  float ga2 = ga * ga;
  float dn = NoH * NoH * (ga2 - 1.0) + 1.0;
  float Dg = ga2 / (3.14159 * dn * dn + 1e-6);
  float kv = ga * 0.5;
  float Vis = 0.25 / ((NoL * (1.0 - kv) + kv) * (NoV * (1.0 - kv) + kv) + 1e-4);
  float Fh = 0.02 + 0.98 * pow(1.0 - VoH, 5.0);
  float specS = min(Dg * Vis * Fh * NoL, 24.0);
  float rl = max(dot(rd, Ls), 0.0);
  float spark = smoothstep(0.55, 0.85, cmNoise(p * vec2(0.9, 2.6) + vec2(uTime * 0.3)));
  float shd = ltShadow(vW + vec3(0.0, 0.03, 0.0), n);
  float gk = uWtGlint * uWtK.w * (1.0 - slush * 0.7) * (1.0 - skim * 0.6);
  col += vec3(1.0, 0.85, 0.74) * (specS * 0.012 * (0.5 + 0.5 * spark) + pow(rl, 18.0) * 0.006) * gk * shd;
  // diamond dust glitter on the water
  vec2 fc = fract(p * 3.0) - 0.5;
  float hc = cmHash12(floor(p * 3.0) + vec2(floor(uTime * 2.0), 0.0));
  float dsp = step(0.997, hc) * (1.0 - smoothstep(0.0, 0.14, length(fc))) * clamp(uDust, 0.0, 1.2) * (1.0 - smoothstep(4.0, 26.0, dist));
  col += vec3(0.55, 0.55, 0.60) * dsp * 0.25;
  vec3 cF = ltAerial(col, vW);
  col = mix(cF, col, Fm * 0.8 * uWtReflOn * (1.0 - iceM));
  gl_FragColor = vec4(ltFinish(col), 1.0);
`,Wn=`
attribute vec3 aIce;
attribute vec4 aInst;
varying vec3 vW;
varying vec3 vN;
varying vec3 vIce;
varying vec4 vInst;
varying vec3 vL;
varying vec2 vP;
void main() {
  mat4 m = modelMatrix * instanceMatrix;
  vec4 w = m * vec4(position, 1.0);
  vec3 sc = vec3(length(m[0].xyz), length(m[1].xyz), length(m[2].xyz));
  sc = max(sc, vec3(1e-4));
  vW = w.xyz;
  vN = normalize(mat3(m) * (normal / (sc * sc)));
  vIce = aIce;
  vInst = aInst;
  vL = position;
  vP = position.xz * sc.xz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Nn=`
uniform vec3 uWtSnow;
uniform float uWtGlow;
varying vec3 vW;
varying vec3 vN;
varying vec3 vIce;
varying vec4 vInst;
varying vec3 vL;
varying vec2 vP;
void main() {
  vec3 n = normalize(vN);
  float top = clamp(vIce.x, 0.0, 1.0);
  float edge = clamp(vIce.y, 0.0, 1.0);
  float hgt = clamp(vIce.z, 0.0, 1.0);
  float tint = vInst.x;
  float seed = vInst.y;
  float wet = clamp(vInst.z, 0.0, 1.0);
  float dist = length(vW - cameraPosition);
  float nearK = 1.0 - smoothstep(18.0, 45.0, dist);
  vec2 lp = vP + vec2(seed * 31.0, seed * 17.0);
  // snow cover vs bare ice: wind-scoured patches, thinner towards the rim, wetter when stranded
  float sn = cmFbm(lp * 0.9);
  float cover = smoothstep(0.16, 0.55, edge + (sn - 0.5) * 0.8 - wet * 0.25 - 0.06 * cmNoise(lp * 3.3));
  vec3 snow = uWtSnow * mix(vec3(1.0, 0.985, 1.0), vec3(1.012, 0.97, 0.985), tint);
  snow *= 0.93 + 0.07 * cmNoise(lp * 7.0);
  float drift = smoothstep(0.45, 0.8, cmNoise(lp * vec2(2.6, 0.7)));
  snow = mix(snow, snow * vec3(0.88, 0.90, 0.99), drift * 0.35);
  // bare ice: grey teal, darker where thin, white air bubbles, fine cracks
  vec3 iceTop = mix(vec3(0.22, 0.27, 0.30), vec3(0.36, 0.42, 0.46), smoothstep(0.0, 0.6, edge) * (0.6 + 0.4 * sn));
  float ckN = abs(cmNoise(lp * 1.4 + 5.0) - 0.5);
  float crack = (1.0 - smoothstep(0.0, 0.035, ckN)) * (1.0 - cover) * (0.4 + 0.6 * nearK);
  iceTop *= 1.0 - 0.4 * crack;
  float bub = step(0.965, cmHash12(floor(lp * 22.0))) * (1.0 - smoothstep(0.15, 0.45, length(fract(lp * 22.0) - 0.5)));
  iceTop += vec3(0.10, 0.11, 0.12) * bub * nearK * (1.0 - cover);
  vec3 slush = vec3(0.25, 0.29, 0.33);
  vec3 albTop = mix(mix(slush, iceTop, smoothstep(0.0, 0.22, edge)), snow, cover);
  // side wall: stacked bubbly layers, deep teal under the waterline, pale near the top lip
  float hy = clamp(vL.y / 0.16, -1.0, 1.0);
  float lay = 0.5 + 0.5 * sin(hy * 26.0 + cmNoise(vec2(atan(vL.z, vL.x) * 3.0 + seed * 9.0, hy * 3.0)) * 4.0);
  vec3 side = mix(vec3(0.075, 0.145, 0.165), vec3(0.30, 0.40, 0.44), smoothstep(-0.2, 0.9, hy));
  side *= 0.88 + 0.12 * lay;
  side *= 0.9 + 0.2 * cmNoise(vec2(atan(vL.z, vL.x) * 6.0 + seed * 9.0, vL.y * 40.0));
  vec3 alb = mix(side, albTop, top);
  // micro normal on the top surface (near only)
  if (nearK > 0.0 && top > 0.5) {
    float e0 = cmNoise(lp * 4.0);
    float ex = cmNoise(lp * 4.0 + vec2(0.07, 0.0));
    float ez = cmNoise(lp * 4.0 + vec2(0.0, 0.07));
    vec3 pn = vec3(-(ex - e0), 0.0, -(ez - e0)) * mix(1.6, 0.7, cover) * nearK;
    n = normalize(n + pn);
  }
  float rough = mix(0.2, mix(0.3, 0.85, cover), top);
  float spec = mix(0.05, mix(0.045, 0.02, cover), top);
  float trans = mix(0.95, mix(0.8, 0.3, cover), top);
  float wl = 1.0 - smoothstep(0.0, 0.045, vW.y);
  alb *= 1.0 - 0.35 * wl;
  rough = mix(rough, 0.12, wl);
  vec3 c = ltSurface(alb, n, vW, mix(0.82, 1.0, top) * (1.0 - 0.15 * crack), rough, spec, trans);
  // skylight through the ice body (cyan), strongest on thin rims and the side lip
  float pipe = (1.0 - top) * smoothstep(0.1, 0.9, hy) * (0.5 + 0.5 * hgt) + top * (1.0 - smoothstep(0.0, 0.12, edge)) * (1.0 - cover);
  c += vec3(0.018, 0.036, 0.042) * pipe * uWtGlow * (0.8 + 0.4 * lay);
  // sparse snow glints (tiny, capped)
  float gh = cmHash12(floor(lp * 30.0) + vec2(seed * 7.0, 0.0));
  float glt = step(0.992, gh) * cover * top * nearK * (1.0 - smoothstep(0.1, 0.35, length(fract(lp * 30.0) - 0.5)));
  float sunF = max(dot(normalize(reflect(normalize(vW - cameraPosition), n)), ltSunDir()), 0.0);
  c += vec3(0.30, 0.29, 0.28) * glt * (0.3 + 0.7 * sunF);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`,Fn=`
attribute float aA;
attribute vec4 aInst;
varying vec3 vW;
varying float vA;
varying float vS;
void main() {
  mat4 m = modelMatrix * instanceMatrix;
  vec4 w = m * vec4(position, 1.0);
  vW = w.xyz;
  vA = aA;
  vS = aInst.w;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,_n=`
varying vec3 vW;
varying float vA;
varying float vS;
void main() {
  float a = 1.0 - smoothstep(0.0, 1.0, vA);
  a = a * a * 0.42 * clamp(vS, 0.0, 1.0);
  a *= 0.75 + 0.5 * cmNoise(vW.xz * 2.2);
  vec3 c = vec3(0.10, 0.19, 0.195) + ltFogCol(vec3(0.0, 1.0, 0.0)) * 0.1;
  c = ltAerial(c, vW);
  gl_FragColor = vec4(ltFinish(c), clamp(a, 0.0, 1.0));
`,Tn=`
attribute vec3 aCol;
attribute vec4 aMat;
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec4 vM;
varying vec3 vL;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vC = aCol;
  vM = aMat;
  vL = position;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Bn=`
uniform vec3 uWtSnow;
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec4 vM;
varying vec3 vL;
void main() {
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  float kind = vM.w;
  float hullK = step(0.5, kind) * (1.0 - step(1.5, kind));
  float glass = step(1.5, kind);
  vec3 alb = vC;
  float grain = cmNoise(vec2(vL.z * 2.0 + vL.x * 0.5, vL.y * 34.0 + vL.x * 9.0));
  alb *= 0.88 + 0.24 * grain;
  float up = smoothstep(0.55, 0.9, n.y) * vM.x;
  float sn = smoothstep(0.3, 0.6, cmNoise(vW.xz * 6.0) * 0.6 + up * 0.7);
  alb = mix(alb, uWtSnow * 0.97, sn * up);
  float wl = (1.0 - smoothstep(0.02, 0.16, vW.y)) * hullK;
  alb *= 1.0 - 0.3 * wl;
  float line = (1.0 - smoothstep(0.0, 0.025, abs(vW.y - 0.2))) * hullK;
  alb = mix(alb, vec3(0.30, 0.28, 0.24), line * 0.8);
  vec3 c = ltSurface(alb, n, vW, 1.0, mix(vM.y, 0.2, wl), vM.z, 0.04 + sn * up * 0.3);
  c += vec3(1.0, 0.62, 0.30) * glass * (0.2 + 0.02 * sin(uTime * 7.3) * sin(uTime * 3.1));
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`,Cn=`
varying vec3 vW;
varying vec3 vN;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Pn=`
uniform vec3 uWtAlb;
varying vec3 vW;
varying vec3 vN;
void main() {
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 c = ltSurface(uWtAlb, n, vW, 1.0, 0.85, 0.02, 0.1);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`,In=`
attribute vec4 aSeed;
uniform vec3 uWtSun;
uniform float uWtViewH;
uniform vec3 uWtBox;
varying float vGlint;
varying float vAlpha;
varying vec3 vWp;
void main() {
  float t = uTime;
  vec3 base = aSeed.xyz * uWtBox;
  vec3 drift = vec3(sin(t * 0.21 + aSeed.w * 9.0) * 0.8 + t * 0.12, -t * (0.10 + aSeed.w * 0.16), cos(t * 0.17 + aSeed.x * 7.0) * 0.8);
  vec3 rel = base + drift - cameraPosition;
  rel.xz = mod(rel.xz + uWtBox.xz * 0.5, uWtBox.xz) - uWtBox.xz * 0.5;
  vec3 wp = vec3(cameraPosition.x + rel.x, 0.15 + mod(base.y + drift.y, uWtBox.y), cameraPosition.z + rel.z);
  vWp = wp;
  vec4 mv = viewMatrix * vec4(wp, 1.0);
  float d = max(-mv.z, 0.05);
  vec3 vd = normalize(wp - cameraPosition);
  float fwd = pow(max(dot(vd, uWtSun), 0.0), 3.0);
  float tw = pow(max(sin(t * (1.2 + aSeed.w * 2.6) + aSeed.x * 47.0), 0.0), 18.0);
  vGlint = tw * (0.35 + 0.65 * fwd);
  float keep = step(aSeed.y, 0.25 + 0.75 * clamp(uDust, 0.0, 1.0));
  vAlpha = keep * smoothstep(0.6, 2.0, d) * (1.0 - smoothstep(18.0, 32.0, d)) * clamp(uDust, 0.0, 1.5);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp((0.035 + 0.05 * vGlint) * uWtViewH / d, 1.0, 7.0);
}`,On=`
varying float vGlint;
varying float vAlpha;
varying vec3 vWp;
void main() {
  vec2 q = gl_PointCoord - vec2(0.5);
  float r2 = dot(q, q);
  float core = exp(-r2 * 60.0);
  float spike = exp(-abs(q.x) * 40.0) * exp(-abs(q.y) * 7.0) + exp(-abs(q.y) * 40.0) * exp(-abs(q.x) * 7.0);
  float g = core + spike * 0.35 * vGlint;
  vec3 col = vec3(0.60, 0.59, 0.66) * (0.05 + vGlint * 0.75) * vAlpha * g;
  col *= mix(vec3(1.0), vec3(1.0, 0.92, 0.95), clamp(uSunBreak, 0.0, 1.0));
  col *= 1.0 - 0.7 * ltMistF(vWp);
  col = clamp(cmSafe(col), vec3(0.0), vec3(1.0));
  gl_FragColor = vec4(col, 1.0);
`;async function Dn(o){const{THREE:t,layout:e,shared:c}=o,u=c.grid,l=new t.Group;l.name="floes-water";let h=0,y=!1,k=null;const I=[],L=e.WATER_Y,D=Array.from({length:Ho},()=>new t.Vector4(0,0,-1e4,0));let K=0;const B=(n,i,x)=>{!Number.isFinite(n)||!Number.isFinite(i)||(D[K].set(n,i,h,Number.isFinite(x)?Math.max(0,Math.min(2,x)):.5),K=(K+1)%Ho)},C=new t.DataTexture(new Uint8Array([60,58,70,255]),1,1);C.needsUpdate=!0,I.push(C);const F={uWtRefl:{value:C},uWtReflOn:{value:0},uWtReflMat:{value:new t.Matrix4},uWtRip:{value:D},uWtGlint:{value:.05},uWtFlow:{value:new t.Vector2(e.FLOW[0],e.FLOW[1])},uWtBoat:{value:new t.Vector4(e.BOAT_HOME.x,e.BOAT_HOME.z,e.BOAT_HOME.heading,0)},uWtDeep:{value:new t.Vector3(...O0.waterDeep)},uWtTeal:{value:new t.Vector3(...O0.waterTeal)},uWtK:{value:new t.Vector4(O0.ripple,O0.reflGain,O0.slush,O0.glint)},uWtK2:{value:new t.Vector4(O0.capillary,O0.skim,O0.crack,O0.pancake)},uWtK3:{value:new t.Vector4(O0.streakBreak,O0.reflStretch,0,0)}},R=le(t,o,{uniforms:F,vertexShader:zn,fragmentShader:kn+Vt+"}"}),t0=new t.PlaneGeometry(3400,3400,1,1);t0.rotateX(-Math.PI/2);const U=new t.Mesh(t0,R);U.name="floes-river",U.frustumCulled=!1,U.position.set(0,L,-50),U.userData.noReflect=!0,l.add(U);const r0=new t.WebGLRenderTarget(2,2,{type:t.HalfFloatType,minFilter:t.LinearFilter,magFilter:t.LinearFilter,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});r0.texture.generateMipmaps=!1,I.push(r0);const Z=new t.PerspectiveCamera;Z.name="floes-reflection-camera";const w0=new t.Vector3(0,1,0),M0=new t.Vector3(0,L,0),m0=new t.Plane,_=new t.Vector4,u0=new t.Vector4,N=new t.Vector3,H=new t.Matrix4,i0=new t.Vector3,p0=new t.Vector2,L0=F.uWtReflMat.value,l0={busy:!1,last:-1e9,cam:null,pose:new Float32Array(16),proj:new Float32Array(16),cache:[],scanAt:-1e9,fails:0},C0=n=>{const i=[];return n.traverse(x=>{x.userData&&x.userData.noReflect&&i.push(x)}),i};U.onBeforeRender=(n,i,x)=>{if(l0.busy||!x||x===Z||!x.isPerspectiveCamera||!n||!n.getDrawingBufferSize||!i)return;if(l0.fails>3||n.xr&&n.xr.isPresenting){F.uWtReflOn.value=0;return}if(N.setFromMatrixPosition(x.matrixWorld),!(N.y>L+.04)){F.uWtReflOn.value=0;return}n.getDrawingBufferSize(p0);let M=Math.max(2,Math.floor(p0.x*O0.reflScale)),z=Math.max(2,Math.floor(p0.y*O0.reflScale));M>O0.reflMaxW&&(z=Math.max(2,Math.round(z*O0.reflMaxW/M)),M=O0.reflMaxW);const q=r0.width!==M||r0.height!==z,m=x.matrixWorld.elements,V=x.projectionMatrix.elements;let a0=l0.cam!==x;for(let U0=0;U0<16&&!a0;U0++)(Math.abs(m[U0]-l0.pose[U0])>1e-4||Math.abs(V[U0]-l0.proj[U0])>1e-5)&&(a0=!0);const $=c.state.clock;if(!a0&&!q&&F.uWtReflOn.value>.5&&$>=l0.last&&$-l0.last<1/O0.reflStaticHz)return;q&&r0.setSize(M,z),H.extractRotation(x.matrixWorld),i0.set(0,0,-1).applyMatrix4(H).add(N),Z.position.set(N.x,2*L-N.y,N.z),Z.up.set(0,1,0).applyMatrix4(H).reflect(w0),Z.lookAt(i0.x,2*L-i0.y,i0.z),Z.near=x.near,Z.far=x.far,Z.layers.mask=x.layers.mask,Z.updateMatrixWorld(),Z.projectionMatrix.copy(x.projectionMatrix),L0.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),L0.multiply(Z.projectionMatrix).multiply(Z.matrixWorldInverse),m0.setFromNormalAndCoplanarPoint(w0,M0).applyMatrix4(Z.matrixWorldInverse),_.set(m0.normal.x,m0.normal.y,m0.normal.z,m0.constant);const s0=Z.projectionMatrix.elements;u0.set((Math.sign(_.x)+s0[8])/s0[0],(Math.sign(_.y)+s0[9])/s0[5],-1,(1+s0[10])/s0[14]);const B0=_.dot(u0);Math.abs(B0)>1e-9&&Number.isFinite(B0)&&(_.multiplyScalar(2/B0),s0[2]=_.x,s0[6]=_.y,s0[10]=_.z+1-.003,s0[14]=_.w),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),(!l0.cache.length||$-l0.scanAt>3||$<l0.scanAt)&&(l0.cache=C0(i),l0.scanAt=$),l0.busy=!0;const c0=[];for(const U0 of l0.cache)U0.visible&&(U0.visible=!1,c0.push(U0));const g0=n.getRenderTarget(),k0=n.getActiveCubeFace?n.getActiveCubeFace():0,_0=n.getActiveMipmapLevel?n.getActiveMipmapLevel():0,P0=n.xr?n.xr.enabled:!1,ft=n.shadowMap?n.shadowMap.autoUpdate:!1;try{n.xr&&(n.xr.enabled=!1),n.shadowMap&&(n.shadowMap.autoUpdate=!1),n.setRenderTarget(r0),n.state&&n.state.buffers&&n.state.buffers.depth.setMask(!0),n.autoClear===!1&&n.clear(),n.render(i,Z),F.uWtRefl.value=r0.texture,F.uWtReflOn.value=1,l0.last=$,l0.cam=x,l0.pose.set(m),l0.proj.set(V),l0.fails=0}catch{F.uWtReflOn.value=0,l0.fails++}finally{n.xr&&(n.xr.enabled=P0),n.shadowMap&&(n.shadowMap.autoUpdate=ft),n.setRenderTarget(g0,k0,_0),x.viewport!==void 0&&n.state&&n.state.viewport(x.viewport);for(const U0 of c0)U0.visible=!0;l0.busy=!1}},await o.yieldFrame();const x0=o.random(18940203),A0=o.random(18940311),H0=4;for(let n=0,i=H0*109;n<i;n++)x0();const R0=5,W0=n=>{const i=n||5+Math.floor(A0()*4)%4,x=[],M=[];for(let m=0;m<i;m++){const V=(m+.5+(A0()-.5)*.6)/i*Ct,a0=.82+A0()*.36;x.push(V),M.push([Math.cos(V)*a0,Math.sin(V)*a0])}const z={a:A0()*Math.PI,o:(A0()-.5)*.6,h:.02+A0()*.05,w:.1+A0()*.1,on:A0()<.7},q=[];for(let m=0;m<3;m++)q.push([(A0()-.5)*1.1,(A0()-.5)*1.1,.25+A0()*.35,.008+A0()*.022]);return{cs:x,V:M,ridge:z,mounds:q}},st=(n,i)=>{const x=Math.cos(i),M=Math.sin(i),z=n.V,q=z.length;for(let m=0;m<q;m++){const V=z[m],a0=z[(m+1)%q],$=a0[0]-V[0],s0=a0[1]-V[1],B0=x*s0-M*$;if(Math.abs(B0)<1e-9)continue;const c0=(V[0]*s0-V[1]*$)/B0,g0=(V[0]*M-V[1]*x)/B0;if(c0>0&&g0>=-1e-6&&g0<=1+1e-6)return Math.max(.55,c0)}return 1},q0=(n,i)=>{const x=n.cs.length;let M=[];if(i>=2*x)for(const z of n.cs)M.push(z-.06,z+.06);else if(i>=x)M=n.cs.slice();else for(let z=0;z<i;z++)M.push(n.cs[Math.floor(z*x/i)]);for(M=M.map(z=>(z%Ct+Ct)%Ct).sort((z,q)=>z-q);M.length<i;){let z=0,q=-1;for(let m=0;m<M.length;m++){const V=(m+1<M.length?M[m+1]:M[0]+Ct)-M[m];V>q&&(q=V,z=m)}M.splice(z+1,0,(M[z]+q*.5)%Ct),M=M.sort((m,V)=>m-V)}return M},K0=(n,i,x)=>{let M=0;for(const[q,m,V,a0]of n.mounds)M+=a0*Math.exp(-((i-q)**2+(x-m)**2)/(V*V));const z=n.ridge;if(z.on){const q=Math.abs(i*Math.cos(z.a)+x*Math.sin(z.a)-z.o),m=-i*Math.sin(z.a)+x*Math.cos(z.a);M+=z.h*Math.exp(-((q/z.w)**2))*(.65+.35*Math.sin(m*9+z.a*5))}return M},ct=[[.32,.158,1,.7],[.64,.15,1,.38],[.88,.136,1,.1],[.985,.104,1,0],[1,.058,0,.75],[.94,-.13,0,0]],zt=[[.88,.14,1,.12],[1,.085,1,0],[.95,-.12,0,0]],dt=[[1,.07,1,0],[.92,-.08,0,0]],vt=(n,i,x)=>{const M=[],z=[],q=[],m=(c0,g0,k0,_0,P0,ft)=>(M.push(c0,g0,k0),z.push(_0,P0,ft),z.length/3-1),V=m(0,x[0][1]+.008+K0(n,0,0)+A0()*.01,0,1,1,1),a0=q0(n,i),$=x.map(([c0,g0,k0,_0],P0)=>a0.map(ft=>{const U0=st(n,ft)*c0,Wt=Math.cos(ft)*U0,Be=Math.sin(ft)*U0,Ue=k0?c0<.95?1:.3:0,Le=k0?(A0()-.5)*(P0<2?.014:.006):0;return m(Wt,g0+Le+Ue*K0(n,Wt,Be),Be,k0,k0?_0:0,k0?1:_0)}));for(let c0=0;c0<i;c0++){const g0=(c0+1)%i;q.push(V,$[0][g0],$[0][c0])}for(let c0=0;c0<$.length-1;c0++){const g0=$[c0],k0=$[c0+1];for(let _0=0;_0<i;_0++){const P0=(_0+1)%i;q.push(g0[_0],g0[P0],k0[_0],g0[P0],k0[P0],k0[_0])}}const s0=new t.BufferGeometry;if(s0.setAttribute("position",new t.Float32BufferAttribute(M,3)),s0.setAttribute("aIce",new t.Float32BufferAttribute(z,3)),s0.setIndex(q),s0.computeVertexNormals(),s0.attributes.normal.getY(V)<0){const c0=s0.index.array;for(let g0=0;g0<c0.length;g0+=3){const k0=c0[g0+1];c0[g0+1]=c0[g0+2],c0[g0+2]=k0}s0.index.needsUpdate=!0,s0.computeVertexNormals()}return s0.computeBoundingSphere(),s0},Ft=(n,i)=>{const x=[],M=[],z=[];for(let m=0;m<i;m++){const V=m/i*Ct,a0=st(n,V);x.push(Math.cos(V)*a0*.96,0,Math.sin(V)*a0*.96),M.push(0);const $=a0*(1.3+.12*Math.sin(V*3+a0*7));x.push(Math.cos(V)*$,0,Math.sin(V)*$),M.push(1)}for(let m=0;m<i;m++){const V=(m+1)%i,a0=m*2,$=V*2;z.push(a0,$,a0+1,$,$+1,a0+1)}const q=new t.BufferGeometry;return q.setAttribute("position",new t.Float32BufferAttribute(x,3)),q.setAttribute("aA",new t.Float32BufferAttribute(M,1)),q.setIndex(z),q.computeVertexNormals(),q.computeBoundingSphere(),q},xt=[],yt=[],At=[];for(let n=0;n<R0;n++){const i=W0();xt.push(vt(i,O0.nearSeg,ct)),yt.push(vt(i,O0.farSeg,zt)),At.push(Ft(i,O0.nearSeg))}const ee=vt(W0(5),5,dt),Rt=e.FLOW[0],oe=e.FLOW[1],qt=e.FLOW_N[0],jt=e.FLOW_N[1],bt=-250,_t=250,ae=_t-bt,ue=(n,i)=>n*Rt+i*oe,Et=(n,i)=>[Rt*n+qt*i,oe*n+jt*i],ve=(n,i)=>.18+.82*e.smooth(.38,.72,e.vnoise(i*.085+3.1,.5))*(.55+.45*e.vnoise(n*.018,i*.04+7)),Dt=e.VIEW_POS[0],n0=e.VIEW_POS[2],y0=(n,i,x)=>Math.hypot(n-e.BOAT_HOME.x,i-e.BOAT_HOME.z)<5.5+x,Q=[],b0=(n,i,x)=>{const M=x*(.85+x0()*.45),z=x*(.6+x0()*.4);return{x:n,z:i,r:x,sx:M,sz:z,sy:.7+x0()*.6,rc:.5*(M+z)*.92,yaw:x0()*Ct,spin:(x0()-.5)*.05,ph:x0()*Ct,vx:0,vz:0,v:Math.floor(x0()*R0)%R0,lift:x0()*.02,tint:x0(),seed:x0(),stag:x0(),strand:0,gx:0,gz:0,hide:1,chip:!1,rb:0}},D0=O0.floes,T0=6;let J0=0;for(;Q.length<D0-40-T0&&J0++<D0*40;){const n=bt+x0()*ae,i=-165+x0()*175,[x,M]=Et(n,i),z=.45+2.3*Math.pow(x0(),2.3);u.sdAt(x,M)>-(z+.6)||y0(x,M,z)||Math.hypot(x-Dt,M-n0)<8&&x0()<.7||x0()>ve(n,i)||Q.push(b0(x,M,z))}{const n=e.SHORE,i=[];for(let M=1;M<n.length-1;M++){const z=Math.hypot(n[M][0]-Dt,n[M][1]-n0);z>6&&z<90&&i.push(M)}let x=0;for(;Q.length<D0-T0&&i.length&&x++<400;){const M=i[Math.floor(x0()*i.length)%i.length],z=n[M-1],q=n[M+1];let m=q[0]-z[0],V=q[1]-z[1];const a0=Math.hypot(m,V)||1;m/=a0,V/=a0;const $=V,s0=-m,B0=.45+1.3*Math.pow(x0(),1.6),c0=b0(n[M][0],n[M][1],B0);let g0=!1;for(let k0=.6;k0<9;k0+=.3){const _0=n[M][0]+$*k0,P0=n[M][1]+s0*k0;if(u.sdAt(_0,P0)<-(c0.rc*.85+.9)){c0.x=_0,c0.z=P0,g0=!0;break}}!g0||y0(c0.x,c0.z,B0)||(c0.strand=.6+x0()*.4,c0.gx=-$,c0.gz=-s0,Q.push(c0))}}const j0=[];for(let n=0;n<T0;n++){const i=b0(e.KNOCK.wx,e.KNOCK.wz,.22+x0()*.25);i.chip=!0,i.hide=0,i.want=0,i.sy*=.7,j0.push(i),Q.push(i)}await o.yieldFrame();const ot=le(t,o,{uniforms:{uWtSnow:{value:new t.Vector3(...O0.floeSnow)},uWtGlow:{value:O0.iceGlow}},vertexShader:Wn,fragmentShader:Nn+Vt+"}"}),St=le(t,o,{uniforms:{},vertexShader:Fn,fragmentShader:_n+Vt+"}",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Pt=[];for(let n=0;n<R0;n++)Pt.push(Q.filter(i=>i.v===n).length);const $0=(n,i,x,M,z,q)=>{const m=n.clone(),V=new Float32Array(Math.max(1,x)*4),a0=new t.InstancedBufferAttribute(V,4);a0.setUsage(t.DynamicDrawUsage),m.setAttribute("aInst",a0);const $=new t.InstancedMesh(m,i,Math.max(1,x));return $.count=0,$.name=M,$.frustumCulled=!1,$.renderOrder=z,$.instanceMatrix.setUsage(t.DynamicDrawUsage),$.userData.noReflect=!q,l.add($),{im:$,arr:V,at:a0,n:0}},It=[],tt=[],Tt=[];for(let n=0;n<R0;n++)It.push($0(xt[n],ot,O0.nearMax,"floes-ice-near-"+n,0,O0.floeReflect)),tt.push($0(yt[n],ot,Pt[n]+T0,"floes-ice-far-"+n,0,!1)),Tt.push($0(At[n],St,O0.nearMax,"floes-ice-apron-"+n,3,!1));const I0=[];{const n=Q.filter(i=>!i.chip);for(let i=0;i<O0.brash&&n.length;i++){const x=n[Math.floor(A0()*n.length)%n.length];I0.push({h:x,a:A0()*Ct,o:1.04+A0()*.32,s:.12+Math.pow(A0(),1.8)*.4,sy:.6+A0()*.6,yaw:A0()*Ct,ph:A0()*Ct,tint:A0(),seed:A0()})}}const at=$0(ee,ot,Math.max(1,I0.length),"floes-ice-brash",0,!1);for(const n of[...xt,...yt,...At,ee])n.dispose();const Gt=[{x:0,z:0,r:1.5},{x:0,z:0,r:1.5}],ht=e.JETTY,He=(n,i)=>{const x=u.sdAt(n+.8,i)-u.sdAt(n-.8,i),M=u.sdAt(n,i+.8)-u.sdAt(n,i-.8),z=Math.hypot(x,M);return z>1e-5?[x/z,M/z]:null},he=7,me=new Map,Fe=n=>{me.clear();for(let i=0;i<Q.length;i++){const x=Q[i];if(x.hide<.05)continue;const M=(Math.floor(x.x/he)+2048)*4096+(Math.floor(x.z/he)+2048);let z=me.get(M);z||(z=[],me.set(M,z)),z.push(i)}for(let i=0;i<Q.length;i++){const x=Q[i];if(x.hide<.05)continue;const M=Math.floor(x.x/he),z=Math.floor(x.z/he);for(let q=-1;q<=1;q++)for(let m=-1;m<=1;m++){const V=me.get((M+q+2048)*4096+(z+m+2048));if(V)for(const a0 of V){if(a0<=i)continue;const $=Q[a0];if($.hide<.05)continue;const s0=$.x-x.x,B0=$.z-x.z,c0=Math.hypot(s0,B0),g0=(x.rc+$.rc)*.86;if(c0>=g0||c0<1e-4)continue;const k0=x.rc*x.rc,_0=$.rc*$.rc,P0=k0+_0,ft=(g0-c0)*n,U0=s0/c0,Wt=B0/c0,Be=(1-x.strand*.85)*_0/P0,Ue=(1-$.strand*.85)*k0/P0;x.x-=U0*ft*Be,x.z-=Wt*ft*Be,$.x+=U0*ft*Ue,$.z+=Wt*ft*Ue;const Le=($.vx-x.vx)*U0+($.vz-x.vz)*Wt;if(Le<0){x.kick=Math.min(.05,(x.kick||0)-Le*.05),$.kick=Math.min(.05,($.kick||0)-Le*.05);const Ke=Le*.6;x.vx+=U0*Ke*_0/P0,x.vz+=Wt*Ke*_0/P0,$.vx-=U0*Ke*k0/P0,$.vz-=Wt*Ke*k0/P0}const Co=(e.hash2(x.ph,$.ph)-.5)*.02*ft;x.spin+=Co,$.spin-=Co}}}},oo=(n,i)=>{let x=!1;for(let M=0;M<6&&!x;M++){const z=M===0&&Number.isFinite(n.w0)?n.w0:-165+e.hash2(n.ph*13+M,h)*175,[q,m]=Et(bt+Math.max(0,e.fin(i,_t)-_t)*.2,z);u.sdAt(q,m)<-(n.rc+.6)&&(n.x=q,n.z=m,n.w0=z,x=!0)}if(!x){const[M,z]=Et(bt,-60);n.x=M,n.z=z}n.vx=n.vz=0,n.strand=0,n.chip&&(n.hide=0,n.want=0)},Se=n=>{for(const i of Q){if(i.chip&&i.hide<.01&&i.want<.5)continue;let x=u.sdAt(i.x,i.z);const M=O0.floeSpeed*(.32+.68*mo(-1,-16,x))*(1-.92*i.strand),z=Math.sin(h*.05+i.ph)*.025*(1-i.strand);i.x+=(Rt*M+qt*z+i.vx)*n,i.z+=(oe*M+jt*z+i.vz)*n;const q=Math.exp(-n*.5);i.vx*=q,i.vz*=q,i.spin*=Math.exp(-n*.05),i.kick=(i.kick||0)*Math.exp(-n*1.5),i.yaw+=(i.spin*(1-i.strand)+(Math.abs(i.vx)+Math.abs(i.vz))*.15)*n;for(const a0 of Gt){const $=i.x-a0.x,s0=i.z-a0.z,B0=Math.hypot($,s0),c0=a0.r+i.rc*.8;if(B0<c0&&B0>1e-4){const g0=(c0-B0)/B0;i.x+=$*g0*Math.min(1,n*4),i.z+=s0*g0*Math.min(1,n*4),i.vx+=$/B0*1.5*n,i.vz+=s0/B0*1.5*n,i.strand*=Math.exp(-n*2)}}if(i.x>ht.x0-i.rc&&i.x<ht.x1+i.rc&&i.z>ht.z0-i.rc&&i.z<ht.z1+i.rc){const a0=Math.min(i.x-(ht.x0-i.rc),ht.x1+i.rc-i.x),$=Math.min(i.z-(ht.z0-i.rc),ht.z1+i.rc-i.z);$<a0?i.z+=(i.z<(ht.z0+ht.z1)/2?-$:$)*Math.min(1,n*4):i.x+=(i.x<(ht.x0+ht.x1)/2?-a0:a0)*Math.min(1,n*4)}x=u.sdAt(i.x,i.z);const m=-(i.rc*.85+.3);if(x>m){const a0=He(i.x,i.z);if(a0){const $=Math.min(2,x-m)*Math.min(1,n*3);i.x-=a0[0]*$,i.z-=a0[1]*$,i.gx=a0[0],i.gz=a0[1]}i.vx*=.9,i.vz*=.9,i.strand=Math.min(1,i.strand+n*.6)}else i.strand=Math.max(0,i.strand-n*(x<m-2.5?.2:.012));const V=ue(i.x,i.z);(V>_t||!Number.isFinite(V)||!Number.isFinite(i.x)||!Number.isFinite(i.z))&&oo(i,V)}Fe(Math.min(1,n*6))};for(const n of Q)n.w0=n.x*qt+n.z*jt;for(let n=0;n<8;n++)Fe(.8);await o.yieldFrame();let pe=1,de=!0;const se=new t.Matrix4,Yt=new t.Quaternion,_e=new t.Quaternion,ne=new t.Euler(0,0,0,"YXZ"),ie=new t.Vector3,Te=new t.Vector3,nt=new t.Vector3,kt=[],ao=n=>{const i=pe,x=.35*n.stag;return(i>=1?1:mo(0,1,(i-x)/(1-x)))*n.hide},s=n=>{let i=0;for(const x of D){const M=h-x.z;if(!(M>0&&M<8&&x.w>0))continue;const z=Math.hypot(n.x-x.x,n.z-x.y),q=z-(M*1.45+.15);Math.abs(q)>2.5||(i+=Math.sin(q*4)*Math.exp(-q*q*1.2)*Math.exp(-M*.5)*x.w/(1+z*.35)/(.6+n.rc*.5))}return i},r=()=>{const n=k||c.state.camera;let i=e.VIEW_POS[0],x=e.VIEW_POS[1],M=e.VIEW_POS[2];if(n&&n.matrixWorld){const m=n.matrixWorld.elements;Number.isFinite(m[12])&&(i=m[12],x=m[13],M=m[14])}const z=O0.nearDist+Math.max(0,x-3)*.6;for(const m of[...It,...tt,...Tt,at])m.n=0;kt.length=0;for(const m of Q){if(m.k=ao(m),m.k<.002){m.lod=-1;continue}m.dc=Math.hypot(m.x-i,m.z-M),m.lod=1,m.dc<z&&kt.push(m)}kt.length>O0.nearMax&&(kt.sort((m,V)=>m.dc-V.dc),kt.length=O0.nearMax);for(const m of kt)m.lod=0;for(const m of Q){if(m.lod<0)continue;const V=m.k;m.rb+=(s(m)-m.rb)*.35;const a0=Math.sin(h*.9+m.ph)*.012*(1-.6*m.strand)+m.rb*.012,$=L+a0+m.lift+m.strand*.016-(1-V)*.35,s0=m.kick||0;ne.set(Math.sin(h*.7+m.ph)*.01+m.rb*.01+s0*Math.sin(h*4.1+m.ph),m.yaw,Math.cos(h*.6+m.ph*1.3)*.01+s0*.6*Math.cos(h*3.7+m.ph),"YXZ"),Yt.setFromEuler(ne),m.strand>.01&&(nt.set(-m.gz,0,m.gx),nt.lengthSq()>1e-6&&(nt.normalize(),_e.setFromAxisAngle(nt,m.strand*.035),Yt.premultiply(_e)));const B0=Math.max(.001,V);se.compose(Te.set(m.x,$,m.z),Yt,ie.set(m.sx*B0,m.sy*(.5+.5*B0),m.sz*B0));const c0=m.lod===0?It[m.v]:tt[m.v];if(c0.n>=c0.im.instanceMatrix.count)continue;c0.im.setMatrixAt(c0.n,se);const g0=c0.n*4;if(c0.arr[g0]=m.tint,c0.arr[g0+1]=m.seed,c0.arr[g0+2]=m.strand*.6+(m.chip?.5:0),c0.arr[g0+3]=V,c0.n++,m.lod===0){const k0=Tt[m.v];if(k0.n<k0.im.instanceMatrix.count){Yt.setFromAxisAngle(nt.set(0,1,0),m.yaw),se.compose(Te.set(m.x,L+.006,m.z),Yt,ie.set(m.sx*B0,1,m.sz*B0)),k0.im.setMatrixAt(k0.n,se);const _0=k0.n*4;k0.arr[_0]=m.tint,k0.arr[_0+1]=m.seed,k0.arr[_0+2]=0,k0.arr[_0+3]=V*V*(1-mo(z*.55,z,m.dc)),k0.n++}}}const q=O0.brashDist;for(const m of I0){const V=m.h;if(V.lod<0||!(V.k>.05))continue;const a0=Math.cos(m.a+V.yaw),$=Math.sin(m.a+V.yaw),s0=V.x+a0*V.rc*m.o,B0=V.z+$*V.rc*m.o;if(Math.abs(s0-i)>q||Math.abs(B0-M)>q||Math.hypot(s0-i,B0-M)>q||u.sdAt(s0,B0)>-.25)continue;let c0=!1;for(const P0 of Gt)Math.hypot(s0-P0.x,B0-P0.z)<P0.r+.35&&(c0=!0);if(c0)continue;if(at.n>=at.im.instanceMatrix.count)break;const g0=V.k,k0=L+Math.sin(h*1.3+m.ph)*.01+V.rb*.01-(1-g0)*.2;ne.set(Math.sin(h*1.1+m.ph)*.03,m.yaw+V.yaw*.6,Math.cos(h*.9+m.ph)*.03,"YXZ"),Yt.setFromEuler(ne),se.compose(Te.set(s0,k0,B0),Yt,ie.set(m.s*g0,m.sy*(.5+.5*g0),m.s*g0*.8)),at.im.setMatrixAt(at.n,se);const _0=at.n*4;at.arr[_0]=m.tint,at.arr[_0+1]=m.seed,at.arr[_0+2]=.15,at.arr[_0+3]=g0,at.n++}for(const m of[...It,...tt,...Tt,at])m.im.count=m.n,m.im.instanceMatrix.needsUpdate=!0,m.at.needsUpdate=!0;de=!1},f=()=>Q.filter(n=>n.hide>.05),a=(n,i,x,M)=>f().map(z=>[Math.hypot(z.x-n,z.z-i),z]).filter(z=>z[0]<(Number(x)||30)).sort((z,q)=>z[0]-q[0]).slice(0,Math.max(1,Number(M)||6)).map(z=>z[1]),w=(n,i,x,M)=>{for(const z of Q){if(z.hide<.05)continue;const q=z.x-n,m=z.z-i,V=Math.hypot(q,m);if(V<x&&V>.001){const a0=M*(1-V/x);z.vx+=q/V*a0,z.vz+=m/V*a0,z.spin+=(e.hash2(z.ph,V)-.5)*.05*a0,z.strand*=.5}}};r(),await o.yieldFrame();const v={p:[],n:[],c:[],m:[],i:[]},g=()=>v.p.length/3,d=(n,i,x,M,z,q,m,V)=>(v.p.push(n,i,x),v.n.push(M,z,q),v.c.push(m[0],m[1],m[2]),v.m.push(V[0],V[1],V[2],V[3]),g()-1),p=(n,i,x,M,z,q)=>{const m=i[0]-n[0],V=i[1]-n[1],a0=i[2]-n[2],$=M[0]-n[0],s0=M[1]-n[1],B0=M[2]-n[2];let c0=V*B0-a0*s0,g0=a0*$-m*B0,k0=m*s0-V*$;const _0=Math.hypot(c0,g0,k0)||1;c0/=_0,g0/=_0,k0/=_0;const P0=d(...n,c0,g0,k0,z,q),ft=d(...i,c0,g0,k0,z,q),U0=d(...x,c0,g0,k0,z,q),Wt=d(...M,c0,g0,k0,z,q);v.i.push(P0,ft,U0,P0,U0,Wt)},T=(n,i,x,M)=>{const[z,q,m]=n,V=i[0]/2,a0=i[1]/2,$=i[2]/2,s0=(B0,c0,g0)=>[z+B0*V,q+c0*a0,m+g0*$];p(s0(-1,-1,1),s0(1,-1,1),s0(1,1,1),s0(-1,1,1),x,M),p(s0(1,-1,-1),s0(-1,-1,-1),s0(-1,1,-1),s0(1,1,-1),x,M),p(s0(1,-1,1),s0(1,-1,-1),s0(1,1,-1),s0(1,1,1),x,M),p(s0(-1,-1,-1),s0(-1,-1,1),s0(-1,1,1),s0(-1,1,-1),x,M),p(s0(-1,1,1),s0(1,1,1),s0(1,1,-1),s0(-1,1,-1),x,M),p(s0(-1,-1,-1),s0(1,-1,-1),s0(1,-1,1),s0(-1,-1,1),x,M)},b=(n,i,x,M,z,q,m)=>{const V=new t.Vector3(...n),a0=new t.Vector3(...i),$=a0.clone().sub(V),s0=$.length()||1;$.divideScalar(s0);const B0=Math.abs($.y)<.9?new t.Vector3(0,1,0):new t.Vector3(1,0,0),c0=new t.Vector3().crossVectors($,B0).normalize(),g0=new t.Vector3().crossVectors($,c0).normalize(),k0=g();for(let _0=0;_0<=z;_0++){const P0=_0/z*Ct,ft=c0.x*Math.cos(P0)+g0.x*Math.sin(P0),U0=c0.y*Math.cos(P0)+g0.y*Math.sin(P0),Wt=c0.z*Math.cos(P0)+g0.z*Math.sin(P0);d(V.x+ft*x,V.y+U0*x,V.z+Wt*x,ft,U0,Wt,q,m),d(a0.x+ft*M,a0.y+U0*M,a0.z+Wt*M,ft,U0,Wt,q,m)}for(let _0=0;_0<z;_0++){const P0=k0+_0*2;v.i.push(P0,P0+2,P0+1,P0+1,P0+2,P0+3)}},S=7.2,W=28,A=12,E=[.04,.066,.058],P=[.3,.27,.22],X=[.2,.16,.13],Y=[.25,.42,.04,1],j=[.6,.7,.025,0],f0=[1,.8,.02,0],e0=[0,.1,.06,2],v0=[.8,.9,.01,0],h0=n=>1.18*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*n-1),3.2)),.55),G=n=>.72+.28*Math.pow(2*n-1,2),o0=n=>.62*(1-.35*Math.pow(2*n-1,2));{const n=g();for(let i=0;i<=W;i++){const x=i/W,M=(x-.5)*S,z=h0(x);for(let q=0;q<=A;q++){const m=q/A*Math.PI,V=Math.cos(m)*z,a0=G(x)-o0(x)*Math.sin(m)-.3;d(V,a0,M,Math.cos(m),-Math.sin(m),0,q===0||q===A?P:E,Y)}}for(let i=0;i<W;i++)for(let x=0;x<A;x++){const M=n+i*(A+1)+x,z=M+1,q=M+A+1,m=q+1;v.i.push(M,q,z,z,q,m)}for(const i of[-1,1])for(let x=0;x<W;x++){const M=x/W,z=(x+1)/W,q=(M-.5)*S,m=(z-.5)*S,V=h0(M),a0=h0(z),$=G(M)-.3,s0=G(z)-.3;i>0?p([V-.07,$+.03,q],[a0-.07,s0+.03,m],[a0+.02,s0+.03,m],[V+.02,$+.03,q],P,j):p([-V-.02,$+.03,q],[-a0-.02,s0+.03,m],[-a0+.07,s0+.03,m],[-V+.07,$+.03,q],P,j)}for(let i=0;i<W;i++){const x=i/W,M=(i+1)/W,z=(x-.5)*S,q=(M-.5)*S,m=G(x)-.38,V=G(M)-.38,a0=h0(x)*.96,$=h0(M)*.96;p([-a0,m,z],[-$,V,q],[$,V,q],[a0,m,z],X,j)}}T([0,.95,.7],[1.75,1.25,2.9],[.4,.41,.37],[.3,.75,.02,0]),T([0,1.62,.7],[2,.1,3.3],[.16,.15,.15],f0);for(const n of[-1,1])for(const i of[-.2,.75,1.7])T([n*.885,1.05,i],[.03,.42,.55],[.05,.06,.07],e0.map((x,M)=>M===3?0:x)),T([n*.89,1.29,i],[.04,.05,.62],[.3,.29,.26],j);T([0,1,-.76],[.6,.95,.03],[.09,.09,.1],j),T([.5,1.95,1.3],[.12,.55,.12],[.12,.11,.11],[.5,.6,.03,0]);for(let n=0;n<8;n++)T([-.95+n*.27+.135,1.95,-1.55],[.27,.04,1.9],n%2?[.44,.43,.4]:[.17,.28,.24],v0);for(const n of[-1,1])for(const i of[-2.4,-.7])b([n*.9,.5,i],[n*.9,1.95,i],.03,.03,5,[.15,.13,.11],j);for(const n of[-1,1])b([n*1.05,.62,2.2],[n*1.9,-.05,3.3],.03,.03,5,[.24,.19,.14],j),T([n*1.92,-.06,3.34],[.05,.02,.4],[.24,.19,.14],j);b([0,.4,3.25],[0,1.8,3.25],.03,.03,5,[.15,.13,.11],j),T([0,1.68,3.25],[.16,.22,.16],[.55,.42,.24],e0),T([0,1.82,3.25],[.2,.04,.2],[.1,.09,.09],f0),b([0,.55,-3.15],[0,.78,-3.15],.05,.04,6,[.12,.1,.09],j),T([0,.56,2.75],[1.6,.06,.35],[.26,.21,.16],f0);const J=new t.BufferGeometry;J.setAttribute("position",new t.Float32BufferAttribute(v.p,3)),J.setAttribute("normal",new t.Float32BufferAttribute(v.n,3)),J.setAttribute("aCol",new t.Float32BufferAttribute(v.c,3)),J.setAttribute("aMat",new t.Float32BufferAttribute(v.m,4)),J.setIndex(v.i),J.computeBoundingSphere(),v.i.length/3;const N0=le(t,o,{uniforms:{uWtSnow:{value:new t.Vector3(...O0.floeSnow)}},vertexShader:Tn,fragmentShader:Bn+Vt+"}",side:t.DoubleSide}),S0=new t.Group;S0.name="floes-boat";const E0=new t.Mesh(J,N0);E0.name="floes-studio-boat",E0.userData.ltCaster=!0,S0.add(E0);let d0=null;o.glow&&o.glow.isTexture&&(d0=new t.Sprite(new t.SpriteMaterial({map:o.glow,color:new t.Color(1,.72,.42),transparent:!0,opacity:.2,depthWrite:!1,blending:t.AdditiveBlending})),d0.position.set(0,1.68,3.25),d0.scale.set(.8,.8,1),d0.name="floes-boat-lamp",d0.renderOrder=7,S0.add(d0)),l.add(S0);const G0=new t.Vector3(...e.ROPE.a),et=new t.Vector3(...e.ROPE.b),lt=[];for(let n=0;n<=12;n++){const i=n/12;lt.push(new t.Vector3().lerpVectors(G0,et,i).add(new t.Vector3(0,-.35*4*i*(1-i),0)))}const Bt=new t.TubeGeometry(new t.CatmullRomCurve3(lt),20,.018,5,!1),Zt=le(t,o,{uniforms:{uWtAlb:{value:new t.Vector3(.3,.26,.2)}},vertexShader:Cn,fragmentShader:Pn+Vt+"}",side:t.DoubleSide}),Q0=new t.Mesh(Bt,Zt);Q0.name="floes-rope",l.add(Q0),await o.yieldFrame();const O={x:e.BOAT_HOME.x,z:e.BOAT_HOME.z,h:e.BOAT_HOME.heading,v:0,mode:"home",trail:[]},ut=()=>{const n=Math.sin(h*1.25)*.035;S0.position.set(O.x,n,O.z),S0.rotation.set(Math.sin(h*.9)*.012,O.h,Math.sin(h*1.1+1)*.02-O.v*.004,"YXZ"),Q0.visible=O.mode==="home";const i=-Math.sin(O.h),x=-Math.cos(O.h);Gt[0].x=O.x+i*2.2,Gt[0].z=O.z+x*2.2,Gt[1].x=O.x-i*2,Gt[1].z=O.z-x*2,F.uWtBoat.value.set(O.x,O.z,O.h,O.mode==="return"?1.8:O.mode==="ride"?O.v:0),c.anchors.boat=[O.x,O.z,O.h]};ut();const Lt=n=>{if(O.mode!=="return")return;const i=O.trail.length?O.trail[O.trail.length-1]:[e.BOAT_HOME.x,e.BOAT_HOME.z],x=i[0]-O.x,M=i[1]-O.z,z=Math.hypot(x,M),q=1.8*n;if(z<=q+.05)O.x=i[0],O.z=i[1],O.trail.length?O.trail.pop():(O.mode="home",O.v=0);else{O.x+=x/z*q,O.z+=M/z*q;let V=Math.atan2(-x,-M)-O.h;V=Math.atan2(Math.sin(V),Math.cos(V)),O.h+=V*Math.min(1,n*1.5)}O.mode==="home"&&(O.h=e.BOAT_HOME.heading)},wt=e.INTERACT["ice-studio-boat"],rt=e.INTERACT["ice-knock"],V0=e.KNOCK,mt={id:"ice-studio-boat",label:wt.label,position:wt.position.slice(),radius:wt.radius,use(){O.mode="ride",O.trail=[[O.x,O.z]],Q0.visible=!1;let n=0;return{hint:wt.hint,update(i,x){const M=Math.min(.1,Math.max(0,e.fin(i,0))),z=Math.max(-1,Math.min(1,e.fin(x&&x.forward,0))),q=Math.max(-1,Math.min(1,e.fin(x&&x.strafe,0))),m=!!(x&&x.run);O.v+=z*(m?2.3:1.4)*M,O.v*=Math.exp(-.5*M),O.v=Math.max(-1.4,Math.min(m?4:2.8,O.v)),O.h-=q*.75*M*(.35+Math.min(1,Math.abs(O.v)/2.5));const V=O.x-Math.sin(O.h)*O.v*M,a0=O.z-Math.cos(O.h)*O.v*M;e.boatOK(V,a0)?(O.x=V,O.z=a0):O.v*=-.25,n+=M;const $=O.trail[O.trail.length-1];n>.3&&(!$||Math.hypot(O.x-$[0],O.z-$[1])>1.5)&&(O.trail.push([O.x,O.z]),n=0,O.trail.length>600&&O.trail.splice(1,1)),Math.abs(O.v)>.8&&e.hash2(h,O.x)<M*.6&&B(O.x+Math.sin(O.h)*3.4,O.z+Math.cos(O.h)*3.4,.25),ut();const s0=Math.cos(O.h),B0=Math.sin(O.h),c0=2.75;return{eye:[O.x+B0*c0,2.05+S0.position.y,O.z+s0*c0],yaw:O.h,pitch:-.07}},exit(){const[i,x]=e.BOAT_LANDING;if(O.mode="return",O.v=0,Math.hypot(O.x-i,O.z-x)<6.5)return O.trail=[],{feet:[i,x]};const M=e.nearestLand(O.x,O.z);return M?{feet:M}:{}}}}},Qt=[],za=()=>{for(let n=0;n<j0.length;n++){const i=j0[n],x=(e.hash2(h+n,7.3)-.5)*2.4,M=-V0.nz,z=V0.nx;i.x=V0.wx+M*x-V0.nx*(.3+e.hash2(n,h)*.8),i.z=V0.wz+z*x-V0.nz*(.3+e.hash2(n,h)*.8),i.vx=-V0.nx*(.12+.1*e.hash2(n,3.1))+M*x*.03,i.vz=-V0.nz*(.12+.1*e.hash2(n,3.1))+z*x*.03,i.want=1,i.hide=Math.max(i.hide,.05),i.strand=0,i.spin=(e.hash2(n,9.7)-.5)*.4}},Aa=[mt,{id:"ice-knock",label:rt.label,position:rt.position.slice(),radius:rt.radius,use(){return c.events.knock=h,B(V0.wx,V0.wz,1),Qt.push({at:h+.5,fn:()=>B(V0.wx-V0.nx*3,V0.wz-V0.nz*3,.6)}),w(V0.wx,V0.wz,16,.7),za(),rt.text}}],ka=o.random(31),so=O0.dust,_o=new Float32Array(so*4);for(let n=0;n<so*4;n++)_o[n]=ka();const no=new t.BufferGeometry;no.setAttribute("position",new t.BufferAttribute(new Float32Array(so*3),3)),no.setAttribute("aSeed",new t.BufferAttribute(_o,4));const To={uWtSun:{value:new t.Vector3(...e.SUN_DIR)},uWtViewH:{value:900},uWtBox:{value:new t.Vector3(64,15,64)}},Wa=le(t,o,{uniforms:To,vertexShader:In,fragmentShader:On+Vt+"}",transparent:!0,depthWrite:!1,blending:t.AdditiveBlending}),xe=new t.Points(no,Wa);xe.name="floes-diamond-dust",xe.frustumCulled=!1,xe.renderOrder=8,xe.userData.noReflect=!0;const Bo=new t.Vector2;xe.onBeforeRender=n=>{n&&n.getDrawingBufferSize&&(n.getDrawingBufferSize(Bo),To.uWtViewH.value=Math.max(200,Bo.y))},l.add(xe);const io=e.ACTIONS["ice-diamond-dust"],Na=[{id:"ice-diamond-dust",label:io.label,position:io.position.slice(),focus:()=>e.dustFocus(c.state.clock-c.events.dust),run(){c.events.dust=e.dustRestart(c.state.clock,c.events.dust);for(const n of e.DUST_RIPPLES)c.ripple({...n});return io.text}}];let co=1;const Fa=()=>{for(let n=c.ripples.length-1;n>=0;n--){const i=c.ripples[n];if(!i||!(h>=i.at)){i&&!Number.isFinite(i.at)&&c.ripples.splice(n,1);continue}if(c.ripples.splice(n,1),i.snap){const x=a(i.x,i.z,i.snap.r,i.snap.n),M=i.snap.all?x:x[i.snap.k||0]?[x[i.snap.k||0]]:[];for(const z of M){const q=e.hash2(z.ph,h)*Ct,m=z.rc*.9;B(z.x+Math.cos(q)*m,z.z+Math.sin(q)*m,i.amp),z.vx+=Math.cos(q)*-.02,z.vz+=Math.sin(q)*-.02,z.spin+=.01}}else B(i.x,i.z,i.amp)}for(let n=Qt.length-1;n>=0;n--)h>=Qt[n].at&&Qt.splice(n,1)[0].fn()},_a=n=>n&&n.matrixWorld?n:c.state.camera&&c.state.camera.matrixWorld?c.state.camera:null;return{group:l,actions:Na,interactables:Aa,blockers:[],hazards:e.WATER_HAZARDS.map(n=>({...n,points:n.points.map(i=>i.slice())})),details:[],update(n,i,x){const M=La(i);h=Number.isFinite(n)?n:c.state.clock;const z=_a(x);z&&(k=z),Fa();const q=e.sunEnv(h-c.events.sun),m=e.dustEnv(h-c.events.dust);c.uniforms.uDust.value=(.22+.85*m)*co,F.uWtGlint.value=.05+.85*q+.1*m,O.mode==="return"?(Lt(M),ut()):O.mode==="home"&&M>0?ut():O.mode==="ride"&&(F.uWtBoat.value.w=O.v),c.anchors.boat=[O.x,O.z,O.h],mt.position[0]=O.x,mt.position[2]=O.z,d0&&(d0.material.opacity=.17+.03*Math.sin(h*7.3)*Math.sin(h*3.1));for(const V of j0){const a0=y?V.want:0;M>0&&(V.hide+=(a0-V.hide)*Math.min(1,M*(a0>V.hide?2.5:.8))),!y&&V.hide<.01&&(V.hide=0,V.want=0),de=!0}M>0&&Se(M),(M>0||de)&&r()},setEntrance(n){n=Number.isFinite(n)?Math.min(1,Math.max(0,n)):1,pe=e.floeShowAt(n),co=e.dustShowAt(n),c.uniforms.uDust.value=(.22+.85*e.dustEnv(h-c.events.dust))*co,de=!0,r()},setExploring(n){y=!!n,!y&&O.mode==="ride"&&(O.mode="return",O.v=0)},prepareExplore(){l0.cache=[]},dispose(){U.onBeforeRender=()=>{},xe.onBeforeRender=()=>{},d0&&(d0.material.map=null),Sa(l,I),l0.cache=[],me.clear()}}}const Vn={"ice-sun-veil":{duration:10,positions:[[.6,2.45,-3.2],[3.4,2.9,-15.5]],targets:[[-3,5,-60],[ge[0]*.7,ge[1]*.75,ge[2]]],fov:44,roll:.012},"ice-heron":{duration:11,positions:[[-3,1.95,-2.6],[-.6,1.85,-7]],targets:[[-5,1.2,-48],[4,2,-17]],fov:40,roll:-.025},"ice-diamond-dust":{duration:10,positions:[[.9,2.45,-1.6],[-1.3,1.95,-7.6]],targets:[[-4,3.6,-15],[-2.5,5.6,-21]],fov:38,roll:-.035}},Rn=["雾中白杨岛与远岸淡紫的树影","顺流漂移、互相推挤、在岸边搁浅的浮冰","按竖向笔触抹开的雾中倒影与青绿水线","莫奈的画舫、栈桥与没画完的画架","雪顶麦草垛、截顶柳与一排白杨","苍鹭、钻石尘与雾开见日"];async function Hn(o,t){const e=t&&typeof t.yieldFrame=="function"?t.yieldFrame:null,c=async()=>{e&&await e()};o&&o.isTexture&&(o.userData.keep=!0);const u=new Ba;u.name="ice-floes-morning-mist",await sa(c),await c();const l=qs(Po,Do),h={THREE:Po,layout:Do,shared:l,glow:o,root:u,yieldFrame:c,random:N=>Ca(N),light:null},y=await js(h);h.light=y,u.add(y.group),await c();const k=await Sn(h);u.add(k.group),await c();const I=await Dn(h);u.add(I.group),await c();const L=[y,k,I],D=new Map;for(const N of L)for(const H of N.actions||[])D.set(H.id,H);const K=wa.map(N=>D.get(N)).filter(Boolean).map(N=>{const H=N.shot||Vn[N.id];return H?Object.assign(N,{shot:H}):N}),B=(N,H)=>{let i0=k.heightAt?k.heightAt(N,H):Ao(N,H);return Number.isFinite(i0)||(i0=0),i0},C=()=>{const N=L.flatMap(i0=>i0.interactables||[]),H=i0=>{const p0=xa.indexOf(i0.id);return p0<0?99:p0};return N.map((i0,p0)=>[H(i0),p0,i0]).sort((i0,p0)=>i0[0]-p0[0]||i0[1]-p0[1]).map(i0=>i0[2])},F={spawn:[Ie[0],+(Ut(Ie[0],Ie[1])+Mo).toFixed(2),Ie[1]],spawnTarget:ua.slice(),eyeHeight:Mo,speed:va,flyCeiling:ha,heightAt:B,bounds:{type:go.type,points:go.points.map(N=>N.slice())},edge:{...ma},blockers:L.flatMap(N=>N.blockers||[]),hazards:L.flatMap(N=>N.hazards||[]),interactables:C()};let R=0,t0=!0,U=!1,r0=1,Z=!1;function w0(N){N=Math.min(1,Math.max(0,Number.isFinite(N)?N:1)),r0=N,l.uniforms.uEntrance.value=N;for(const H of L)H.setEntrance&&H.setEntrance(N)}function M0(N,H,i0){if(Z)return;const p0=t0?La(H):0;R+=p0,l.state.clock=R,l.state.dt=p0,l.state.camera=i0||null,l.state.motion=t0,l.uniforms.uTime.value=R;for(const L0 of L)L0.update&&L0.update(R,p0,i0)}function m0(N){if(N=!!N,N!==U){U=N,l.state.exploring=N,l.uniforms.uExplore.value=N?1:0;for(const H of L)H.setExploring&&H.setExploring(N);F.blockers=L.flatMap(H=>H.blockers||[]),F.hazards=L.flatMap(H=>H.hazards||[]),F.interactables=C()}}function _(){for(const N of L)N.prepareExplore&&N.prepareExplore()}function u0(){if(!Z){Z=!0;for(const N of[...L].reverse())try{N.dispose&&N.dispose()}catch(H){console.error(H)}l.dispose()}}return w0(1),M0(0,0),{group:u,view:{position:[...te],target:[...qo],fov:jo,...Xo,orbitScale:Yo,...y.view||{}},details:L.flatMap(N=>N.details||[]).concat(Rn).slice(0,8),actions:K,explore:F,get entranceValue(){return r0},setEntrance:w0,setMotion(N){t0=!!N},setExploring:m0,get exploring(){return U},prepareExplore:_,interact(N){const H=K[Math.abs(Math.floor(Number(N)||0))%K.length];return H?H.run():""},update:M0,dispose:u0}}const Un={subtitle:"The river breathes; the ice drifts on.",location:"GIVERNY · THE SEINE · WINTER 1894",caption:"雾把世界调成同一种颜色，只留下浮冰在慢慢地走。",poem:`冰在河上写下一行行白字，
雾替它，一行一行轻轻擦去。`,action:"等雾散开",response:"愿你也等得到，雾开的那一刻。",transition:"踏雪，走进塞纳河的晨雾。",features:["雾中白杨岛与顺流浮冰","雪岸画舫、画架与麦草垛","苍鹭掠雾与钻石尘"],chord:[50,57,64,69]};export{Hn as createScene,Un as story};
