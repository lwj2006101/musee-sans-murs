import{G as lc,a8 as Cn}from"./three-WDu9lCLB.js";import{s as ic}from"./index-4nYvZeOU.js";const{sqrt:$n,floor:ko,ceil:pa,exp:Zn,abs:fc,min:T0,max:M0,sin:va,cos:Xo,atan2:Xn,hypot:le,pow:uc,PI:ya,imul:Ba}=Math,dc=ya*2,Ja=(c,t,o)=>c<t?t:c>o?o:c,ga=c=>Ja(c,0,1);function Lo(c,t,o){const p=ga((o-c)/(t-c));return p*p*(3-2*p)}const ha=(c,t,o)=>c+(t-c)*o,Wo=(c,t=0)=>Number.isFinite(c)?c:t,mc=c=>{const t=(+c).toFixed(4);return t.includes(".")?t:t+".0"},pc=c=>(c=ga(c),c*c*c*(c*(c*6-15)+10));function Vo(c,t){let o=Ba(c|0,374761393)+Ba(t|0,668265263)|0;return o=Ba(o^o>>>13,1274126177),o^=o>>>16,(o>>>0)/4294967296}function Fo(c,t){const o=ko(c),p=ko(t),y=c-o,h=t-p,g=y*y*(3-2*y),k=h*h*(3-2*h),T=Vo(o,p),W=Vo(o+1,p),b=Vo(o,p+1),M=Vo(o+1,p+1);return T+(W-T)*g+(b-T)*k+(T-W-b+M)*g*k}function jn(c,t,o=4){let p=0,y=.5,h=0;for(let g=0;g<o;g++){p+=y*Fo(c,t),h+=y;const k=c*1.62+t*1.18+17.3,T=-c*1.18+t*1.62-9.1;c=k,t=T,y*=.5}return p/h}function ua(c){return Fo(c,.5)}const Yn=[[-1050,2300],[-760,1700],[-560,1250],[-380,860],[-230,500],[-140,280],[-92,170],[-62,108],[-42,72],[-29,46],[-19,24],[-12.5,9],[-8.8,1.5],[-6.6,-5],[-5,-9.5],[-4.2,-13.5],[-4.8,-16.6],[-6.8,-18.6],[-11,-21],[-16,-23.6],[-19.6,-28],[-20.4,-34],[-17.4,-41],[-11,-48],[-2.5,-56],[9,-66],[22,-80],[36,-97],[52,-118],[72,-146],[100,-186],[138,-240],[190,-312],[262,-410],[350,-530],[460,-690],[600,-900],[780,-1180],[980,-1500],[1200,-1880],[1420,-2300]],Ra=.5,Da=[-6,-14];function tn(){const c=Yn,t=[];for(let z=0;z<c.length-1;z++){const N=c[M0(0,z-1)],B=c[z],X=c[z+1],ct=c[T0(c.length-1,z+2)],_=le(X[0]-B[0],X[1]-B[1]),S=M0(4,pa(_/.25));for(let i=0;i<S;i++){const L=i/S,st=L*L,at=st*L,U=(F,it,dt,nt)=>.5*(2*it+(-F+dt)*L+(2*F-5*it+4*dt-nt)*st+(-F+3*it-3*dt+nt)*at);t.push(U(N[0],B[0],X[0],ct[0]),U(N[1],B[1],X[1],ct[1]))}}t.push(c[c.length-1][0],c[c.length-1][1]);const o=[],p=[];let y=0,h=0;for(let z=0;z<t.length/2-1;z++){const N=t[z*2],B=t[z*2+1],X=t[z*2+2],ct=t[z*2+3],_=le(X-N,ct-B);for(;h<=y+_;){const S=_>1e-9?(h-y)/_:0;o.push(N+(X-N)*S),p.push(B+(ct-B)*S),h+=Ra}y+=_}const g=o.length,k=new Float32Array(g),T=new Float32Array(g),W=(z,N)=>{const B=M0(0,z-N),X=T0(g-1,z+N),ct=o[X]-o[B],_=p[X]-p[B],S=le(ct,_)||1;return[ct/S,_/S]};for(let z=0;z<g;z++){const N=W(z,2);k[z]=-N[1],T[z]=N[0]}const b=new Float32Array(g),M=new Float32Array(g),G=new Float32Array(g);for(let z=0;z<g;z++){const N=z*Ra,B=le(o[z]-Da[0],p[z]-Da[1]),ct=ha(.35,1,Lo(30,110,B))*ha(1,2.6,Lo(300,1400,B))*(2.2*(ua(N/34+3.1)-.5)*2+.9*(ua(N/11.5+7.7)-.5)*2+.3*(ua(N/3.7+1.3)-.5)*2);b[z]=o[z]+k[z]*ct,M[z]=p[z]+T[z]*ct,G[z]=N}const I=new Float32Array(g),E=new Float32Array(g);for(let z=0;z<g;z++){const N=M0(0,z-3),B=T0(g-1,z+3),X=b[B]-b[N],ct=M[B]-M[N],_=le(X,ct)||1;I[z]=-ct/_,E[z]=X/_}return{n:g,X:b,Z:M,S:G,NX:I,NZ:E}}function Yo(c,t,o,p,y,h,g,k){const T=p+1,W=y+1,b=new Float32Array(T*W).fill(NaN),M=g,G=t+p*h,I=o+y*h,{n:E,X:z,Z:N}=c;for(let B=0;B+k<E;B+=k){const X=z[B],ct=N[B],_=z[B+k],S=N[B+k];if(M0(X,_)<t-M||T0(X,_)>G+M||M0(ct,S)<o-M||T0(ct,S)>I+M)continue;const i=_-X,L=S-ct,st=i*i+L*L||1e-9,at=M0(0,ko((T0(X,_)-M-t)/h)),U=T0(p,pa((M0(X,_)+M-t)/h)),F=M0(0,ko((T0(ct,S)-M-o)/h)),it=T0(y,pa((M0(ct,S)+M-o)/h));for(let dt=F;dt<=it;dt++){const nt=o+dt*h,mt=dt*T;for(let rt=at;rt<=U;rt++){const x=t+rt*h;let yt=((x-X)*i+(nt-ct)*L)/st;yt=yt<0?0:yt>1?1:yt;const bt=X+i*yt-x,ft=ct+L*yt-nt,xt=$n(bt*bt+ft*ft);if(xt>M)continue;const Ct=mt+rt,zt=b[Ct];(zt!==zt||xt<fc(zt))&&(b[Ct]=i*(nt-ct)-L*(x-X)>=0?xt:-xt)}}}for(let B=0;B<W;B++){let X=-1;for(let ct=0;ct<T;ct++){const _=B*T+ct,S=b[_];S!==S?b[_]=X*M:X=S>=0?1:-1}}return{d:b,x0:t,z0:o,nx:p,nz:y,cell:h,W:T,r:M}}function Ia(c,t,o){const p=(t-c.x0)/c.cell,y=(o-c.z0)/c.cell;if(!(p>=0&&y>=0&&p<c.nx&&y<c.nz))return NaN;const h=ko(p),g=ko(y),k=p-h,T=y-g,W=g*c.W+h,b=c.d[W],M=c.d[W+1],G=c.d[W+c.W],I=c.d[W+c.W+1];return b+(M-b)*k+(G-b)*T+(b-M-G+I)*k*T}const xe={x0:-200,z0:-300,nx:500,nz:520,cell:1},we={x0:-1700,z0:-2200,nx:240,nz:270,cell:16},Ea=.75,xa=-1.8;function Ho(c,t,o,p,y,h){const g=((c-o)**2+(t-p)**2)/(y*y);return g>9?0:h*Zn(-g)}const Oa=[-4.2,-13.2],Uo=(()=>{const c=le(1,.5);return[1/c,.5/c]})();function Qn(c,t){const o=c-Oa[0],p=t-Oa[1],y=o*Uo[0]+p*Uo[1],h=-o*Uo[1]+p*Uo[0];if(y<-12||y>240)return 0;const g=4+y*.06;return 2.4*Lo(-12,4,y)*(1-Lo(60,240,y))*Zn(-(h*h)/(g*g))}function Jn(c,t,o){const p=Ja(o,0,240);let y=30;return y+=3.4*Lo(0,170,p)+.035*M0(0,p-170),y+=(jn(c/46+11.3,t/46-4.2,3)-.5)*3+(Fo(c/13+31,t/13-17)-.5)*.6,y+=Ho(c,t,7,7,16,1),y+=Ho(c,t,-.5,-19,7,.9),y+=Ho(c,t,-6.8,-20.2,4.6,1.35),y+=Ho(c,t,26,-48,30,.8),y-=Qn(c,t),y}function ts(c,t,o){const p=Jn(c,t,o);if(o>=0){const T=1-T0(o/3,1);return p-Ea*T*T}const y=5.6+2.2*(Fo(c/21+5,t/21+9)-.5)*2,h=p-Ea,g=T0(-o/y,1);let k=ha(h,xa,1-uc(1-g,2.4));return-o>y&&(k=xa-(-o-y)*.12),k}function vc(c,t){return 5.6+2.2*(Fo(c/21+5,t/21+9)-.5)*2}const Pe=[[-27.5,64],[-24,54],[-19,41],[-12.5,27],[-6,16],[-1,9],[3,2.5],[4.6,-4.5],[4.4,-11],[2.4,-16],[1.2,-21],[3.2,-28],[8.5,-36],[15.5,-44],[21.5,-52],[24.5,-60],[29,-70],[37.5,-82],[47.5,-97],[60,-115],[74,-137],[90,-162],[108,-190]];function es(){const c=[];for(let t=0;t<Pe.length-1;t++){const o=Pe[M0(0,t-1)],p=Pe[t],y=Pe[t+1],h=Pe[T0(Pe.length-1,t+2)],g=M0(2,pa(le(y[0]-p[0],y[1]-p[1])/.8));for(let k=0;k<g;k++){const T=k/g,W=T*T,b=W*T,M=(G,I,E,z)=>.5*(2*I+(-G+E)*T+(2*G-5*I+4*E-z)*W+(-G+3*I-3*E+z)*b);c.push([M(o[0],p[0],y[0],h[0]),M(o[1],p[1],y[1],h[1])])}}return c.push(Pe[Pe.length-1].slice()),c}function os(c,t,o,p){let y=p*p;for(let h=0;h<c.length-1;h++){const g=c[h],k=c[h+1];if(T0(g[0],k[0])-p>t||M0(g[0],k[0])+p<t||T0(g[1],k[1])-p>o||M0(g[1],k[1])+p<o)continue;const T=k[0]-g[0],W=k[1]-g[1],b=T*T+W*W||1e-9;let M=((t-g[0])*T+(o-g[1])*W)/b;M=ga(M);const G=g[0]+T*M-t,I=g[1]+W*M-o,E=G*G+I*I;E<y&&(y=E)}return $n(y)}const hc=[1.5,3],xc=1.9,Va=14*ya/180,da=-5.7*ya/180,as=42,ns=[0,-17.9],ss=[-.8,-16.9],wc=.72,yc=.86,gc=[2.75,4.45],bc=[2.95,5.4],zc=[4,5.05],Ac=[9.2,-58],Ha=[-22,60],qo=ya/2-.25,Sc={x0:-70,x1:190,z0:-170,z1:102},Ko=[.62,.78],$o=[.95,-.31],kc=[-12.5,-12.5],Lc=Xn(.7,.72),Wc=[ns,[-3.6,-21.6],[-6.6,-24.6],[-9.2,-26.6]],Nc=[ss,[-4.6,-20],[-8.4,-23.4],[-11.6,-25.6]],Fc=[Ha[0]-va(qo)*3.4+Xo(qo)*.9,Ha[1]-Xo(qo)*3.4-va(qo)*.9],Ua=[-6.2,-6.6],Cc=30.281,cs=[1.5,32.181,3],Mc=[-va(Va)*Xo(da),va(da),-Xo(Va)*Xo(da)],en=[-12.944,26.222,-54.93],Bc=(()=>{const p=le(-.7,.64,-.1);return[-.7/p,.64/p,-.1/p]})(),_c=[1,.93,.8],Pc=[.34,.4,.52],Tc=[.17,.16,.11],Gc=1/1150,Rc=.53,Dc=[.3,1.7],Ic=[-.0036,-.0045],rs=16,qa=(()=>{const c=le(Ko[0],Ko[1]);return[Ko[0]/c,Ko[1]/c]})(),Ec=(()=>{const c=le($o[0],$o[1]);return[$o[0]/c,$o[1]/c]})(),Oc=24,Vc=16,Hc=17,ls={zenith:"#557cb6",mid:"#7a9bbd",horizon:"#a1acbf",skySea:"#4f7c94",cloudLit:"#dcd0cd",cloudShade:"#a8a3a7",cloudDark:"#8b8d9c",sunGlow:"#e8d5b6",haze:"#a1acbf",hazeSun:"#c6bfb6",seaNear:"#8ea494",seaMid:"#5d998a",seaFar:"#4a7b94",seaHorizon:"#527d96",seaShallow:"#78ab97",foam:"#e0ddd0",skyRefl:"#98abc1",canvas:"#a9a08b",dirt:"#b09778",earth:"#7a6650",fields:["#bcab6c","#86904f","#9aa64b","#a3869a"],vegA:"#56744a",vegB:"#2e3a30",chalk:"#a3aab0",ochre:"#97704f",flint:"#475166",wet:"#2a3330",stem:"#566834"},Uc=["#8da23b","#93b26f","#517c35","#81864c","#a16e8d","#baae72","#6f8a4a","#a6b85e"],qc=["#9e7c94","#d1929b","#bc7f63","#6f6f77","#baae72","#d8caa5","#81864c","#93b26f"],Kc=["#4a5931","#3c6342","#585335"],$c=["#c2432e","#dcb046","#e6dfd1","#d58e9b","#7b5b90","#d8925a"],Zc=["#9caa89","#8292b3","#61a28e","#7b9363","#407996","#aacec4","#dabfb6","#94a19b"],Xc=["#41516a","#608154","#29322d","#a5755e","#74798c","#9aa6b4","#7d5c31","#bfaf74"],jc=["#5c412e","#70575a","#3e6167","#688978","#9e7e8d","#818643","#4d3a2f"];let Oe=null;function is(c,t,o){const p=(G,I)=>{let E=Ia(t,G,I);return E!==E&&(E=Ia(o,G,I)),E===E?E:-260},y=(G,I)=>Wo(ts(G,I,p(G,I)),30),h=(G,I,E=.5)=>{const z=p(G+E,I)-p(G-E,I),N=p(G,I+E)-p(G,I-E),B=le(z,N)||1;return[z/B,N/B]},g=(G,I,E)=>{for(let z=0;z<3;z++){const N=p(G,I);if(N>=0&&z>0)break;const B=h(G,I,E);G-=B[0]*N,I-=B[1]*N}return[G,I]},k=(G,I)=>{let E=0,z=1e18;for(let N=0;N<c.n;N+=4){const B=(c.X[N]-G)**2+(c.Z[N]-I)**2;B<z&&(z=B,E=N)}return E},T=(G,I)=>{const E=M0(0,G-I),z=T0(c.n-1,G+I),N=c.X[z]-c.X[E],B=c.Z[z]-c.Z[E],X=le(N,B)||1;return[-B/X,N/X]},W=(G,I)=>{let E=0,z=0,N=0;for(let B=M0(0,G-I);B<=T0(c.n-1,G+I);B+=2)E+=c.X[B],z+=c.Z[B],N++;return[E/N,z/N]},b=es();return{coast:c,fine:t,coarse:o,sdf:p,H:y,gradSdf:h,snapToLip:g,coastIndexNear:k,smoothNormal:T,smoothPoint:W,path:b,pathNear:(G,I,E)=>os(b,G,I,E)}}async function fs(c){if(Oe)return Oe;const t=typeof c=="function"?c:async()=>{},o=tn();await t();const p=Yo(o,xe.x0,xe.z0,xe.nx,xe.nz,xe.cell,40,4);await t();const y=Yo(o,we.x0,we.z0,we.nx,we.nz,we.cell,260,32);return await t(),Oe||(Oe=is(o,p,y)),Oe}function on(){if(!Oe){const c=tn();Oe=is(c,Yo(c,xe.x0,xe.z0,xe.nx,xe.nz,xe.cell,40,4),Yo(c,we.x0,we.z0,we.nx,we.nz,we.cell,260,32))}return Oe}function an(c,t){return on().H(Wo(Number(c)),Wo(Number(t)))}const us=0,ds=xa,Yc=(c,t)=>an(c,t)<us,Qc=(c,t)=>on().sdf(Wo(Number(c)),Wo(Number(t)))>=0,Ka=1.62,Zo=[1.4,2],ms=en.slice(),ps={style:"wind",width:8},vs=2.6,hs=45,Jc=1500;function tr(c){const{coast:t,sdf:o,smoothPoint:p,smoothNormal:y,coastIndexNear:h}=c,g=h(-42,80),k=h(92,-178),T=[];for(let W=g;W<=k;W+=8){const[b,M]=p(W,90),[G,I]=y(W,140);let E=10,z=b-G*E,N=M-I*E,B=0;for(;o(z,N)>-8&&B++<40;)E+=1.5,z=b-G*E,N=M-I*E;T.push([+z.toFixed(2),+N.toFixed(2)])}for(let W=k;W>=g;W-=16){const[b,M]=p(W,160),[G,I]=y(W,260);T.push([+(b+G*96).toFixed(2),+(M+I*96).toFixed(2)])}return T}function er(c){const{coast:t,smoothNormal:o,coastIndexNear:p}=c,y=p(-42,80),h=p(92,-178),g=[];for(let I=M0(0,y-60);I<=T0(t.n-1,h+60);I+=2)g.push([+(t.X[I]-t.NX[I]*.5).toFixed(2),+(t.Z[I]-t.NZ[I]*.5).toFixed(2)]);const k=T0(t.n-1,h+60),T=M0(0,y-60),[W,b]=o(k,200),[M,G]=o(T,200);return g.push([+(t.X[k]-W*600).toFixed(1),+(t.Z[k]-b*600).toFixed(1)]),g.push([+(t.X[T]-M*600).toFixed(1),+(t.Z[T]-G*600).toFixed(1)]),g}function or(c){const{coast:t,H:o,coastIndexNear:p}=c,y=p(Ua[0],Ua[1]),h={x:t.X[y],z:t.Z[y],nx:t.NX[y],nz:t.NZ[y]},g=[+(h.x+h.nx*1.6).toFixed(2),+(h.z+h.nz*1.6).toFixed(2)],k=[h.x+h.nx*.35,o(h.x+h.nx*.35,h.z+h.nz*.35)+.32,h.z+h.nz*.35],T=Xn(h.nx,h.nz)+.35;return{look:h,stand:g,eye:k,yaw:T}}const $a={type:"polygon",points:[[-54.45,72.56],[-52.59,69.03],[-50.76,65.52],[-48.88,61.97],[-47.04,58.45],[-45.23,54.97],[-43.43,51.46],[-41.66,47.95],[-39.91,44.47],[-38.23,41.11],[-36.6,37.82],[-35.02,34.52],[-33.49,31.23],[-31.95,27.88],[-30.42,24.45],[-28.97,20.93],[-27.72,17.41],[-26.69,13.87],[-25.88,10.34],[-25.26,6.82],[-24.79,3.31],[-24.42,-.24],[-24.07,-3.79],[-23.73,-7.35],[-23.35,-10.9],[-22.9,-14.45],[-22.4,-17.94],[-26.09,-22.89],[-28.29,-27.31],[-29.01,-31.19],[-29.63,-35.11],[-28.74,-38.53],[-27.84,-41.82],[-25.52,-44.46],[-24.51,-47.66],[-22.08,-50.18],[-19.62,-52.62],[-17.07,-54.98],[-14.35,-57.27],[-11.35,-59.61],[-9.42,-62.7],[-5.92,-65.1],[-3.5,-68.21],[-.88,-71.36],[1.94,-74.62],[4.84,-77.86],[7.77,-81.06],[10.66,-84.23],[13.54,-87.4],[16.35,-90.54],[19.08,-93.64],[21.73,-96.71],[24.31,-99.73],[26.84,-102.77],[29.33,-105.8],[31.81,-108.86],[34.26,-111.95],[36.71,-115.04],[39.11,-118.11],[41.49,-121.2],[43.86,-124.34],[46.2,-127.51],[48.53,-130.69],[50.87,-133.89],[53.2,-137.1],[55.51,-140.31],[57.79,-143.5],[60.08,-146.7],[62.38,-149.93],[64.66,-153.17],[66.96,-156.44],[69.27,-159.73],[71.59,-163.03],[73.91,-166.33],[76.2,-169.62],[78.47,-172.94],[80.73,-176.27],[82.99,-179.58],[85.26,-182.87],[171.12,-120.21],[166.15,-113.34],[161.14,-106.43],[156.06,-99.44],[150.88,-92.3],[145.82,-85.32],[140.73,-78.37],[136.69,-72.83],[133.46,-68.55],[130.38,-64.79],[127.35,-61.53],[123.23,-56.85],[118.76,-51.79],[113.88,-45.99],[109.21,-40.11],[105.12,-34.48],[101.53,-28.88],[98.44,-23.42],[95.32,-17.59],[92.57,-12.18],[89.71,-6.44],[86.8,-.44],[84.11,5.32],[81.45,11.22],[78.63,17.64],[76.13,23.68],[73.65,30.01],[71.34,36.25],[69.33,42.12],[67.19,48.58],[65.23,54.94],[63.42,61.14],[61.9,66.97],[60.22,73.19],[58.63,78.82],[56.56,84.68],[53.95,90.63],[50.86,96.77],[47.84,102.39],[44.31,109.26]]},ar=[{type:"polygon",points:[[-60.97,102.88],[-60.46,102.05],[-60,101.18],[-59.58,100.28],[-59.16,99.36],[-58.68,98.45],[-58.13,97.57],[-57.55,96.74],[-56.98,95.92],[-56.47,95.09],[-56.02,94.22],[-55.6,93.32],[-55.15,92.41],[-54.69,91.52],[-54.24,90.63],[-53.8,89.72],[-53.33,88.82],[-52.82,87.94],[-52.27,87.08],[-51.72,86.23],[-51.16,85.37],[-50.5,84.55],[-49.77,83.8],[-49.05,83.07],[-48.41,82.31],[-47.82,81.52],[-47.23,80.7],[-46.62,79.9],[-46,79.12],[-45.46,78.3],[-44.94,77.46],[-44.42,76.61],[-43.91,75.76],[-43.43,74.9],[-42.98,74.02],[-42.56,73.11],[-42.13,72.21],[-41.69,71.31],[-41.28,70.4],[-40.88,69.48],[-40.45,68.56],[-40.01,67.66],[-39.58,66.76],[-39.15,65.85],[-38.71,64.94],[-38.25,64.05],[-37.75,63.18],[-37.3,62.29],[-36.86,61.39],[-36.38,60.49],[-35.86,59.62],[-35.32,58.76],[-34.81,57.92],[-34.33,57.06],[-33.89,56.18],[-33.48,55.28],[-33.1,54.37],[-32.73,53.45],[-32.37,52.52],[-32.01,51.58],[-31.66,50.64],[-31.31,49.7],[-30.96,48.75],[-30.59,47.81],[-30.2,46.88],[-29.81,45.96],[-29.43,45.03],[-29.02,44.1],[-28.59,43.19],[-28.13,42.29],[-27.66,41.4],[-27.2,40.52],[-26.76,39.63],[-26.31,38.73],[-25.87,37.84],[-25.43,36.94],[-25,36.04],[-24.56,35.14],[-24.12,34.25],[-23.71,33.35],[-23.33,32.44],[-22.95,31.51],[-22.58,30.58],[-22.19,29.66],[-21.8,28.74],[-21.4,27.82],[-21.01,26.9],[-20.61,25.98],[-20.23,25.06],[-19.85,24.13],[-19.44,23.2],[-19.01,22.29],[-18.56,21.39],[-18.11,20.51],[-17.71,19.61],[-17.36,18.7],[-17.02,17.76],[-16.66,16.81],[-16.27,15.88],[-15.85,14.96],[-15.44,14.05],[-15.03,13.14],[-14.63,12.22],[-14.23,11.3],[-13.82,10.39],[-13.41,9.47],[-13,8.56],[-12.58,7.64],[-12.15,6.73],[-11.69,5.83],[-11.23,4.93],[-10.77,4.05],[-10.31,3.17],[-9.86,2.28],[-9.44,1.4],[-9.05,.51],[-8.7,-.4],[-8.41,-1.33],[-8.15,-2.29],[-7.89,-3.26],[-7.6,-4.23],[-7.28,-5.2],[-6.94,-6.15],[-6.58,-7.1],[-6.22,-8.03],[-5.86,-8.95],[-5.54,-9.87],[-5.25,-10.8],[-5,-11.74],[-4.82,-12.68],[-4.73,-13.62],[-4.74,-14.55],[-4.87,-15.47],[-5.15,-16.34],[-5.61,-17.11],[-6.29,-17.75],[-7.06,-18.31],[-7.88,-18.84],[-8.73,-19.34],[-9.6,-19.81],[-10.49,-20.24],[-11.38,-20.67],[-12.29,-21.09],[-13.2,-21.5],[-14.12,-21.93],[-15.03,-22.4],[-15.92,-22.94],[-16.74,-23.58],[-17.51,-24.27],[-18.24,-24.99],[-18.94,-25.77],[-19.57,-26.62],[-20.1,-27.54],[-20.54,-28.51],[-20.9,-29.51],[-21.19,-30.54],[-21.37,-31.61],[-21.43,-32.7],[-21.36,-33.8],[-21.17,-34.86],[-20.9,-35.89],[-20.59,-36.9],[-20.24,-37.89],[-19.83,-38.86],[-19.37,-39.81],[-18.86,-40.72],[-18.3,-41.62],[-17.7,-42.49],[-17.06,-43.32],[-16.37,-44.11],[-15.67,-44.86],[-14.96,-45.59],[-14.25,-46.32],[-13.52,-47.02],[-12.8,-47.71],[-12.1,-48.4],[-11.41,-49.12],[-10.73,-49.85],[-10.03,-50.59],[-9.31,-51.31],[-8.56,-52.01],[-7.8,-52.67],[-7.04,-53.33],[-6.29,-53.99],[-5.55,-54.66],[-4.8,-55.33],[-4.04,-56],[-3.27,-56.64],[-2.49,-57.29],[-1.71,-57.93],[-.92,-58.56],[-.13,-59.18],[.65,-59.79],[1.43,-60.41],[2.2,-61.04],[2.96,-61.68],[3.71,-62.34],[4.46,-62.99],[5.22,-63.64],[5.96,-64.29],[6.7,-64.95],[7.43,-65.62],[8.16,-66.3],[8.89,-66.97],[9.61,-67.65],[10.3,-68.35],[10.98,-69.07],[11.64,-69.81],[12.3,-70.56],[12.96,-71.31],[13.63,-72.05],[14.3,-72.79],[14.95,-73.53],[15.58,-74.29],[16.18,-75.08],[16.8,-75.89],[17.46,-76.66],[18.16,-77.4],[18.86,-78.12],[19.57,-78.84],[20.31,-79.55],[21.1,-80.21],[21.9,-80.84],[22.66,-81.48],[23.35,-82.16],[24.02,-82.88],[24.69,-83.62],[25.35,-84.36],[26,-85.12],[26.64,-85.88],[27.28,-86.65],[27.94,-87.42],[28.61,-88.17],[29.28,-88.91],[29.94,-89.65],[30.57,-90.41],[31.19,-91.19],[31.8,-91.98],[32.42,-92.77],[33.04,-93.55],[33.66,-94.33],[34.26,-95.12],[34.86,-95.92],[35.45,-96.72],[36.04,-97.53],[36.62,-98.34],[37.21,-99.15],[37.8,-99.96],[38.39,-100.77],[38.99,-101.58],[39.58,-102.38],[40.17,-103.19],[40.76,-104],[41.36,-104.81],[41.99,-105.6],[42.63,-106.37],[43.26,-107.14],[43.87,-107.94],[44.49,-108.72],[45.12,-109.5],[45.73,-110.27],[46.29,-111.07],[46.8,-111.91],[47.31,-112.78],[47.84,-113.65],[48.43,-114.49],[49.04,-115.28],[49.63,-116.08],[50.17,-116.9],[50.67,-117.75],[51.19,-118.62],[51.72,-119.48],[52.3,-120.32],[52.89,-121.14],[53.51,-121.94],[54.13,-122.72],[54.72,-123.51],[55.27,-124.34],[55.85,-125.18],[56.5,-125.98],[57.22,-126.73],[57.96,-127.43],[58.65,-128.13],[59.25,-128.88],[59.8,-129.69],[60.34,-130.53],[60.92,-131.37],[61.55,-132.17],[62.19,-132.95],[62.84,-133.72],[63.46,-134.5],[64.09,-135.28],[64.71,-136.06],[65.33,-136.84],[65.93,-137.63],[66.51,-138.43],[67.08,-139.25],[67.64,-140.08],[68.24,-140.9],[68.85,-141.69],[69.46,-142.48],[70.03,-143.28],[70.59,-144.11],[71.16,-144.93],[71.72,-145.75],[72.27,-146.57],[72.78,-147.42],[73.3,-148.29],[73.84,-149.15],[74.42,-149.98],[75.02,-150.79],[75.6,-151.59],[76.16,-152.4],[76.67,-153.24],[77.16,-154.11],[77.65,-155],[78.19,-155.86],[78.75,-156.7],[79.31,-157.54],[79.89,-158.37],[80.48,-159.19],[81.1,-159.98],[81.72,-160.77],[82.34,-161.56],[82.95,-162.36],[83.58,-163.14],[84.2,-163.91],[84.8,-164.7],[85.36,-165.51],[85.9,-166.34],[86.45,-167.17],[87,-167.99],[87.5,-168.84],[87.96,-169.73],[88.46,-170.63],[89.02,-171.49],[89.62,-172.31],[90.22,-173.1],[90.78,-173.93],[91.35,-174.76],[91.97,-175.56],[92.58,-176.34],[93.15,-177.15],[93.7,-177.97],[94.26,-178.81],[94.81,-179.63],[95.35,-180.45],[95.82,-181.32],[96.29,-182.22],[96.81,-183.11],[97.4,-183.95],[98,-184.75],[98.58,-185.55],[99.12,-186.38],[99.64,-187.23],[100.19,-188.07],[100.76,-188.91],[101.33,-189.74],[101.91,-190.56],[102.5,-191.36],[103.08,-192.17],[103.64,-192.98],[104.18,-193.82],[104.71,-194.66],[105.24,-195.5],[105.74,-196.36],[106.21,-197.24],[106.69,-198.13],[107.22,-199.01],[107.79,-199.85],[108.38,-200.67],[108.94,-201.48],[109.45,-202.32],[-379.1,-549.7],[-599.8,-160]]}],nr=Object.freeze(Object.defineProperty({__proto__:null,BENCH:Fc,CHILD0:ss,CHILD_YAW0:yc,CLOUD_COV:Rc,CLOUD_DRIFT:Ic,CLOUD_OFF0:Dc,COARSE:we,COAST_CP:Yn,COAST_DS:Ra,COVE_C:kc,CREST:$o,CREST_DIR:Ec,C_PATH_PTS:Nc,DESIGN_C:Da,EASEL:gc,EDGE:ps,EYE:Ka,FINE:xe,FLY_CEILING:hs,GND_AMB:Tc,GULL_DUR:Hc,GUST_LEN:rs,HAZE_K:Gc,HORIZON_R:Jc,HUT:Ha,HUT_YAW:qo,KNOLL:Ac,LIP_DROP:Ea,LOOKOUT_NEAR:Ua,NEAR_BOX:Sc,PAL:ls,PAL_BASE:Kc,PAL_CLIFF:Xc,PAL_FLOWER:$c,PAL_HEATH:qc,PAL_MEADOW:Uc,PAL_ROCK:jc,PAL_SEA:Zc,PARASOL_DUR:Vc,PATH:Pe,SEABED_Y:ds,SEA_FLOOR:xa,SEA_YAW:Lc,SKY_AMB:Pc,SPAWN:Zo,SPAWN_TARGET:ms,SPEED:vs,STOOL:bc,STROLL_DUR:Oc,SUN_COL:_c,SUN_DIR:Bc,TAU:dc,UMBRELLA:zc,VAL_A:Oa,VAL_DIR:Uo,VIEW_DIR:Mc,VIEW_EYE:xc,VIEW_FOV:as,VIEW_GROUND:Cc,VIEW_PITCH:da,VIEW_POS:cs,VIEW_TARGET:en,VIEW_XZ:hc,VIEW_YAW:Va,WALK_BOUNDS:$a,WATER_HAZARDS:ar,WATER_Y:us,WIND:Ko,WIND_DIR:qa,WOMAN0:ns,WOMAN_YAW0:wc,W_PATH_PTS:Wc,bakeSDF:Yo,buildCoast:tn,buildPath:es,buildTerrain:fs,bump:Ho,clamp:Ja,clamp01:ga,cliffHazardFrom:er,cliffWidth:vc,distToPolyline:os,fbm:jn,fin:Wo,fx:mc,groundH:an,hash2:Vo,heightFromD:ts,isLand:Qc,isWater:Yc,lookoutFrom:or,mix:ha,noise1:ua,plateauTop:Jn,s5:pc,sampleGrid:Ia,sstep:Lo,terrain:on,valley:Qn,vnoise:Fo,walkBoundsFrom:tr},Symbol.toStringTag,{value:"Module"}));function sr(c){return{uniforms:{uTime:{value:0},uEntrance:{value:1},uWind:{value:new c.Vector4(qa[0],qa[1],1,0)},uGust:{value:new c.Vector4(-1e4,0,rs,0)},uExplore:{value:0}},events:{stroll:-1e9,parasol:-1e9,gulls:-1e9,gust:-1e9},state:{clock:0,dt:0,camera:null,exploring:!1,motion:!0},anchors:{parasol:null,strollers:null,flock:null}}}const wa=`
uniform float uTime;
uniform float uEntrance;
uniform vec4 uWind;
uniform vec4 uGust;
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
float cmGustK() {
  float t = uTime - uGust.x;
  float len = max(uGust.z, 0.001);
  return uGust.y * smoothstep(0.0, 1.2, t) * (1.0 - smoothstep(len * 0.55, len, t));
}
vec3 cmSafe(vec3 c) {
  c = clamp(c, vec3(0.0), vec3(8.0));
  if (!(c.r == c.r) || !(c.g == c.g) || !(c.b == c.b)) c = vec3(0.0);
  return c;
}
`,ne=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function $0(c,t,{uniforms:o={},vertexShader:p,fragmentShader:y,light:h=!0,...g}){const k=h&&t.light?t.light:null;return new c.ShaderMaterial({uniforms:Object.assign({},t.shared.uniforms,k?k.uniforms:{},o),vertexShader:wa+p,fragmentShader:wa+(k?k.chunk:"")+y,...g})}function nn(c,t=[]){const o=new Set,p=new Set,y=new Set;c.traverse(h=>{h.geometry&&!o.has(h.geometry)&&(o.add(h.geometry),h.geometry.dispose());const g=h.material?Array.isArray(h.material)?h.material:[h.material]:[];for(const k of g)if(!p.has(k)){p.add(k);for(const T of Object.values(k.uniforms||{})){const W=T&&T.value;W&&W.isTexture&&!y.has(W)&&!(W.userData&&W.userData.keep)&&(y.add(W),W.dispose())}k.dispose()}});for(const h of t)h&&typeof h.dispose=="function"&&h.dispose()}const Ve=c=>Math.min(.1,Math.max(0,Number(c)||0)),oo=1024,Be=46,cr=40,rr=2,lr=4,_a=260,ir=2,fr=1.75,ia=5,ur=1,dr=.92,sn=512,No=7680,ma=1e3,cn=600,xs=1/150,mr=22,pr=.74,Mn=5.5,Bn=18823,vr=.5,hr=300,xr=.8,wr=1/5200,yr=26,gr=1/8e3,br=1,zr=1,Ar=.9,Sr=.22,kr=1,Lr=.16,Wr=.08,Nr=1,Fr=1.04,Cr=.82,Mr=[.08,.36,1.15],_n=1,Br=.62,Pa=[.24,.42],Ta=[34,64],Pn=-75,_r=24,Pr=5.5,Tr=`
uniform vec3 uLtSunDir;
uniform vec3 uLtSunCol;
uniform vec3 uLtSkyAmb;
uniform vec3 uLtGndAmb;
uniform vec3 uLtZenith;
uniform vec3 uLtMid;
uniform vec3 uLtHorizon;
uniform vec3 uLtHaze;
uniform vec3 uLtHazeSun;
uniform vec3 uLtSkySea;
uniform vec3 uLtSunGlow;
uniform vec3 uLtCloudLit;
uniform vec3 uLtCloudShade;
uniform vec3 uLtCloudDark;
uniform sampler2D uLtCloudMap;
uniform vec4 uLtCloud;
uniform vec4 uLtCloudH;
uniform vec4 uLtAir;
uniform vec4 uLtMist;
uniform vec4 uLtLight;
uniform sampler2DShadow uLtShadowMap;
uniform mat4 uLtShadowMat;
uniform vec4 uLtShadowInfo;
uniform vec4 uLtShadowParm;
uniform vec4 uLtSkyK;
uniform vec4 uLtShaft;
const vec2 LT_PD[8] = vec2[8](
  vec2(-0.7071, 0.1951), vec2(0.4258, 0.8253), vec2(0.9192, -0.2011), vec2(0.1349, -0.9318),
  vec2(-0.5547, -0.6421), vec2(-0.2275, 0.6012), vec2(0.4630, 0.1170), vec2(-0.0311, -0.2860));
const vec2 LT_PDO[4] = vec2[4](
  vec2(0.9808, 0.4105), vec2(-0.4512, 0.9263), vec2(-0.9601, -0.3410), vec2(0.4226, -0.9455));
vec3 ltSunDir() { return normalize(uLtSunDir); }
float ltIGN(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
vec4 ltCloudTex(vec2 xz, float lod) {
  return textureLod(uLtCloudMap, (xz + uLtCloud.xy) * uLtCloud.z, lod);
}
float ltCloudShadow(vec3 wp) {
  vec3 L = ltSunDir();
  float hb = uLtCloudH.x + 0.04 * uLtCloudH.y;
  vec2 p = wp.xz + L.xz * ((hb - wp.y) / max(L.y, 0.08));
  float g = ltCloudTex(p, 1.4).g;
  float gw = ltCloudTex(p, 3.3).g;
  float n = cmNoise((p + uLtCloud.xy) * 0.0055 + vec2(uTime * 0.004, -uTime * 0.0025)) - 0.5;
  float tr = smoothstep(0.02, 0.97, clamp(g + n * uLtShaft.z * 4.0 * g * (1.0 - g), 0.0, 1.0));
  tr = mix(tr, gw, 0.22);
  return clamp(1.0 - uLtCloudH.w * (1.0 - tr), 0.0, 1.0);
}
float ltShadowMap(vec3 wp, vec3 N) {
  if (uLtShadowInfo.x < 0.5) return 1.0;
  vec3 L = ltSunDir();
  vec3 n = normalize(N);
  float nl = dot(n, L);
  n *= nl >= 0.0 ? 1.0 : -1.0;
  float slope = sqrt(clamp(1.0 - nl * nl, 0.0, 1.0));
  float tw = uLtShadowInfo.w;
  vec3 p = wp + n * (tw * (0.9 + 1.7 * slope)) + L * (tw * 0.5);
  vec3 s = (uLtShadowMat * vec4(p, 1.0)).xyz;
  vec2 e2 = min(s.xy, 1.0 - s.xy);
  float edge = smoothstep(0.0, 0.07, min(e2.x, e2.y)) * step(0.0, s.z) * step(s.z, 1.0);
  if (edge <= 0.0) return 1.0;
  float bias = uLtShadowParm.x * (0.5 + 1.5 * slope);
  float ref = clamp(s.z + (uLtShadowInfo.z > 0.5 ? bias : -bias), 0.0, 1.0);
  float ang = ltIGN(gl_FragCoord.xy) * 6.2831853;
  float cs = cos(ang);
  float sn = sin(ang);
  mat2 R = mat2(cs, sn, -sn, cs);
  float rad = uLtShadowParm.y * uLtShadowInfo.y;
  float rado = rad * max(uLtShadowParm.z, 1.0);
  float acc = 0.0;
  for (int i = 0; i < 8; i++) {
    acc += texture(uLtShadowMap, vec3(s.xy + (R * LT_PD[i]) * rad, ref));
  }
  float acco = 0.0;
  for (int i = 0; i < 4; i++) {
    acco += texture(uLtShadowMap, vec3(s.xy + (R * LT_PDO[i]) * rado, ref));
  }
  float v = acc * 0.125 * 0.74 + acco * 0.25 * 0.26;
  return mix(1.0, v, edge);
}
float ltShadow(vec3 wp, vec3 N) {
  return clamp(ltShadowMap(wp, N) * ltCloudShadow(wp), 0.0, 1.0);
}
float ltGust(vec2 xz) {
  float k = cmGustK();
  if (k <= 0.0) return 0.0;
  float d = dot(xz, uWind.xy) - uGust.w;
  float front = 1.0 - smoothstep(-10.0, 28.0, d);
  float pch = 0.55 + 0.45 * cmNoise(xz * 0.035 - uWind.xy * uGust.w * 0.035);
  return clamp(k * front * pch, 0.0, 1.0);
}
float ltGustSheen(vec2 xz) {
  float k = cmGustK();
  if (k <= 0.0) return 0.0;
  float d = dot(xz, uWind.xy) - uGust.w - 12.0;
  float band = exp(-d * d / 260.0);
  float pch = 0.45 + 0.55 * cmNoise(xz * 0.07 - uWind.xy * uGust.w * 0.07 + 3.1);
  return clamp(k * (0.3 * ltGust(xz) + 0.7 * band * pch), 0.0, 1.0);
}
vec3 ltAOMulti(float ao, vec3 alb) {
  vec3 a = 2.0404 * alb - 0.3324;
  vec3 b = -4.7951 * alb + 0.6417;
  vec3 c = 2.7552 * alb + 0.6903;
  return max(vec3(ao), ((ao * a + b) * ao + c) * ao);
}
`,Gr=`
float ltHG(float mu, float g) {
  float g2 = g * g;
  return (1.0 - g2) / (12.566 * pow(max(1.0 + g2 - 2.0 * g * mu, 0.001), 1.5));
}
vec3 ltSkyBase(vec3 dir) {
  vec3 d = normalize(dir);
  vec3 L = ltSunDir();
  float y = d.y;
  float t = max(y, 0.0);
  float mu = dot(d, L);
  float m = max(mu, 0.0);
  float el = asin(clamp(t, 0.0, 1.0)) * 57.29578;
  float am = 1.0 / (t + 0.50572 * pow(el + 6.07995, -1.6364));
  float hz = 1.0 - exp(-(am - 1.0) * 0.11);
  vec3 c = mix(uLtZenith, uLtMid, smoothstep(0.0, 0.6, hz));
  c = mix(c, uLtHorizon, smoothstep(0.42, 1.0, hz));
  c *= 0.9 + 0.075 * (1.0 + mu * mu);
  c *= 1.0 - 0.05 * t * (1.0 - m);
  float ph = ltHG(mu, 0.72) * 12.566;
  float mieAm = 1.0 - exp(-am * 0.05);
  c = mix(c, uLtHazeSun, clamp(0.06 * ph * mieAm * uLtSkyK.y, 0.0, 0.55));
  c += uLtSunGlow * (uLtSkyK.y * (0.012 * ph + 0.2 * pow(m, 420.0)) * (0.6 + 0.4 * (1.0 - mieAm)));
  float band = exp(-abs(y) * 16.0) * 0.22 + exp(-abs(y) * 85.0) * 0.36;
  vec3 hzC = mix(uLtHaze, uLtHazeSun, 0.5 * m * m * m);
  c = mix(c, hzC, clamp(band * uLtSkyK.z, 0.0, 0.8));
  if (y < 0.0) c = mix(c, mix(uLtHaze, uLtSkySea, 0.55), smoothstep(0.0, -0.25, y));
  return c;
}
vec3 ltSunDisc(vec3 d) {
  float cd = dot(normalize(d), ltSunDir());
  float disc = smoothstep(0.999984, 0.999993, cd);
  float limb = sqrt(clamp((cd - 0.999984) / 0.000016, 0.0, 1.0));
  return uLtSunCol * (4.6 * disc * (0.62 + 0.38 * limb));
}
vec4 ltCloudMarch(vec3 ro, vec3 d, int steps, float hq) {
  vec4 res = vec4(0.0, 0.0, 0.0, 1.0);
  if (d.y < 0.012) return res;
  float hb = uLtCloudH.x;
  float hd = uLtCloudH.y;
  float t0 = max((hb - ro.y) / d.y, 0.0);
  float t1 = (hb + hd - ro.y) / d.y;
  if (t1 <= t0) return res;
  t1 = min(t1, t0 + 14000.0);
  float span = t1 - t0;
  float dt = span / float(steps);
  float jit = hq > 0.5 ? ltIGN(gl_FragCoord.xy) : 0.5;
  vec3 L = ltSunDir();
  float mu = dot(d, L);
  float ph = min((0.62 * ltHG(mu, 0.6) + 0.38 * ltHG(mu, -0.18)) / 0.046, 3.0);
  float lodBase = log2(max(dt * length(d.xz) * 0.3, 1.0) / uLtCloud.w);
  vec3 sunC = uLtCloudLit * uLtSunCol * 0.9;
  vec3 hzC = mix(uLtHaze, uLtHazeSun, 0.45 * pow(max(mu, 0.0), 4.0));
  vec3 skyTop = mix(uLtCloudShade, uLtZenith * 1.5, 0.28);
  vec3 skyBot = mix(uLtCloudDark, uLtSkySea * 1.15, 0.3);
  float silver = uLtSkyK.w * pow(max(mu, 0.0), 6.0);
  float pwK = clamp(0.5 - 0.5 * mu, 0.0, 1.0);
  for (int i = 0; i < 24; i++) {
    if (i >= steps) break;
    float u = (float(i) + jit) / float(steps);
    float t = t0 + span * pow(u, 1.3);
    float dts = span * 1.3 * pow(max(u, 0.03), 0.3) / float(steps);
    vec3 p = ro + d * t;
    float h = clamp((p.y - hb) / hd, 0.0, 1.0);
    float lod = clamp(max(lodBase, log2(t * 0.0009 / uLtCloud.w)), 0.0, 6.0);
    vec4 m = ltCloudTex(p.xz, lod);
    float th = m.r;
    float fadeN = 1.0 - smoothstep(7000.0, 18000.0, t);
    if (hq > 0.5 && th > 0.02) {
      vec2 q = p.xz + uLtCloud.xy;
      float n1 = cmNoise(q * 0.0042 + vec2(h * 0.9, uTime * 0.003));
      vec2 wq = q * 0.012 + (n1 - 0.5) * 2.2 + h * 1.7;
      float n2 = 1.0 - abs(2.0 * cmNoise(wq) - 1.0);
      float n3 = 1.0 - abs(2.0 * cmNoise(q * 0.036 - h * 2.3 + wq * 0.6) - 1.0);
      float n = n1 * 0.45 + n2 * 0.35 + n3 * 0.2;
      float edgeW = smoothstep(0.02, 0.2, th) * (0.55 + 0.45 * h);
      th += (n - 0.5) * 0.34 * fadeN * edgeW;
    }
    float bot = 0.03 + 0.3 * max(0.0, 0.32 - th);
    float dens = smoothstep(bot, bot + 0.08, h) * (1.0 - smoothstep(th - 0.2, th, h));
    dens *= mix(0.35, 1.0, smoothstep(0.06, 0.4, th)) * (1.0 - 0.8 * smoothstep(10000.0, 24000.0, t));
    if (dens <= 0.001) continue;
    float ts = h < 0.4 ? mix(m.g, m.b, smoothstep(0.04, 0.4, h)) : mix(m.b, m.a, smoothstep(0.4, 0.75, h));
    float depthIn = clamp(th - h, 0.0, 1.0);
    float rim = 1.0 - smoothstep(0.0, 0.16, depthIn);
    float msc = ts + 0.35 * sqrt(ts) * (1.0 - ts);
    float pw = mix(1.0, 0.68 + 0.32 * smoothstep(0.0, 0.1, depthIn), pwK);
    vec3 lum = sunC * (ph * msc * pw + silver * rim * ts * 2.5);
    float ambK = (0.42 + 0.5 * h) * (1.0 - 0.38 * depthIn);
    lum += mix(skyBot, skyTop, smoothstep(0.0, 0.85, h)) * ambK;
    float pk = max(lum.r, max(lum.g, lum.b));
    if (pk > 1.0) lum *= (1.0 + (pk - 1.0) / (1.0 + (pk - 1.0) * 2.5)) / pk;
    lum = mix(lum, hzC * 1.02, 0.9 * (1.0 - exp(-t / 13000.0)));
    float tr = exp(-uLtCloudH.z * dens * dts);
    res.rgb += res.a * (1.0 - tr) * lum;
    res.a *= tr;
    if (res.a < 0.03) break;
  }
  return res;
}
vec3 ltSky(vec3 dir) {
  vec3 d = normalize(dir);
  vec3 c = ltSkyBase(d);
  if (d.y > 0.012) {
    vec4 cl = ltCloudMarch(cameraPosition, d, 4, 0.0);
    c = c * cl.a + cl.rgb;
  }
  return c;
}
vec3 ltSurface(vec3 albedo, vec3 N, vec3 wp, float ao, float rough, float spec, float trans) {
  vec3 L = ltSunDir();
  float nlen = length(N);
  vec3 n = nlen > 1e-5 ? N / nlen : vec3(0.0, 1.0, 0.0);
  vec3 vv = cameraPosition - wp;
  vec3 V = dot(vv, vv) > 1e-8 ? normalize(vv) : n;
  vec3 alb = max(albedo, vec3(0.0));
  float a0 = clamp(ao, 0.0, 1.0);
  float r = clamp(rough, 0.05, 1.0);
  float tr = clamp(trans, 0.0, 1.0);
  float sp = clamp(spec, 0.0, 1.0);
  float nl = dot(n, L);
  float nv = max(dot(n, V), 0.001);
  float wrapK = 0.35 * tr;
  float diff = max((nl + wrapK) / (1.0 + wrapK), 0.0);
  float csh = ltCloudShadow(wp);
  float sh = clamp(ltShadowMap(wp, n) * csh, 0.0, 1.0);
  vec3 sun = uLtSunCol * uLtLight.x;
  vec3 Lh = normalize(vec3(L.x, 0.0, L.z) + vec3(1e-4, 0.0, 0.0));
  vec3 skyA = uLtSkyAmb * (1.0 + 0.16 * max(dot(n, Lh), 0.0));
  vec3 gndA = uLtGndAmb * (0.6 + 0.4 * csh);
  vec3 amb = mix(gndA, skyA, smoothstep(-0.6, 1.0, n.y));
  amb *= mix(1.0 - uLtShaft.w, 1.0, csh);
  amb *= uLtLight.y * ltAOMulti(a0, min(alb, vec3(1.0)));
  float Fv = 0.04 + 0.96 * pow(1.0 - nv, 5.0);
  float kd = 1.0 - sp * Fv;
  vec3 col = alb * (amb + sun * (diff * sh * mix(0.55, 1.0, a0))) * kd;
  float back = tr * (0.55 * pow(clamp(dot(-V, L), 0.0, 1.0), 3.0) + 0.3 * max(-nl, 0.0));
  col += alb * sun * (sh * back);
  if (tr > 0.05 && uLtShaft.y > 0.0) {
    float gs = ltGustSheen(wp.xz) * uLtShaft.y * tr;
    if (gs > 0.0) {
      vec3 silv = mix(vec3(dot(alb, vec3(0.3333))), alb, 0.45);
      col += (sun * (0.12 * (0.3 + 0.7 * sh)) + uLtSkyAmb * 0.1) * silv * (gs * 2.2);
    }
  }
  if (sp > 0.0) {
    vec3 H = normalize(L + V);
    float nh = max(dot(n, H), 0.0);
    float a2 = r * r * r * r;
    float dd = nh * nh * (a2 - 1.0) + 1.0;
    float D = a2 / (3.14159 * dd * dd);
    float F = 0.04 + 0.96 * pow(1.0 - max(dot(V, H), 0.0), 5.0);
    float k = (r + 1.0) * (r + 1.0) * 0.125;
    float nlp = max(nl, 0.0);
    float G = 1.0 / ((nlp * (1.0 - k) + k) * (nv * (1.0 - k) + k));
    float spv = min(D * F * G * 0.25 * nlp, 3.0);
    col += sun * (sh * sp * spv);
    vec3 R = reflect(-V, n);
    float so = clamp(pow(nv + a0, exp2(-16.0 * r - 1.0)) - 1.0 + a0, 0.0, 1.0);
    vec3 env = ltSkyBase(R) * mix(1.0, 0.55, smoothstep(0.0, -0.3, R.y));
    col += env * (sp * Fv * (1.0 - 0.75 * r) * so * 0.6 * mix(0.8, 1.0, csh));
  }
  return col;
}
vec3 ltAerial(vec3 col, vec3 wp) {
  vec3 v = wp - cameraPosition;
  float d = length(v);
  if (!(d > 0.5)) return col;
  vec3 dir = v / d;
  float y0 = max(cameraPosition.y, 0.0);
  float y1 = max(wp.y, 0.0);
  float dy = y1 - y0;
  bool tilt = abs(dy) > 0.5;
  float e0 = exp(-y0 / uLtAir.y);
  float e1 = exp(-y1 / uLtAir.y);
  float avg = tilt ? (e0 - e1) * uLtAir.y / dy : e0;
  float m0 = exp(-y0 / uLtMist.y);
  float m1 = exp(-y1 / uLtMist.y);
  float avgM = tilt ? (m0 - m1) * uLtMist.y / dy : m0;
  float r0 = exp(-y0 / 1400.0);
  float r1 = exp(-y1 / 1400.0);
  float avgR = tilt ? (r0 - r1) * 1400.0 / dy : r0;
  float odM = d * (uLtAir.x * max(avg, 0.0) + uLtMist.x * (1.0 + uLtMist.z) * max(avgM, 0.0));
  float odR = d * uLtSkyK.x * max(avgR, 0.0);
  vec3 tau = odM * vec3(0.9, 1.0, 1.12) + odR * vec3(0.42, 0.7, 1.0);
  vec3 f = min(1.0 - exp(-tau), vec3(uLtAir.z));
  vec3 L = ltSunDir();
  float mu = dot(dir, L);
  vec3 hz = ltSkyBase(vec3(dir.x, max(dir.y, 0.0) * 0.6 + 0.004, dir.z));
  vec3 rayC = mix(uLtHaze, uLtMid, 0.4);
  float wR = odR / max(odR + odM, 1e-5);
  vec3 ins = mix(hz, rayC, wR * 0.6);
  if (d > 60.0 && uLtShaft.x > 0.0) {
    float dm = min(d, 2600.0);
    float jt = ltIGN(gl_FragCoord.xy) - 0.5;
    float s = 0.0;
    for (int i = 0; i < 3; i++) {
      float fi = (float(i) + 0.5 + 0.5 * jt) / 3.0;
      s += ltCloudShadow(cameraPosition + dir * (dm * fi));
    }
    s *= 0.33333;
    float dark = clamp((1.0 - s) / max(uLtCloudH.w, 0.01), 0.0, 1.0);
    float sunK = 0.45 + 0.55 * pow(max(mu, 0.0), 3.0);
    ins *= 1.0 - uLtShaft.x * sunK * dark * smoothstep(60.0, 400.0, d);
  }
  return mix(col, ins, f);
}
vec3 ltFinish(vec3 col) {
  vec3 c = cmSafe(col);
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c += vec3(0.006, 0.002, 0.012) * (uLtLight.z * (1.0 - smoothstep(0.02, 0.2, l)));
  c = max(mix(vec3(l), c, uLtLight.w), vec3(0.0));
  float l2 = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c *= mix(vec3(0.992, 0.998, 1.012), vec3(1.012, 1.0, 0.984), smoothstep(0.35, 1.2, l2));
  float pk = max(c.r, max(c.g, c.b));
  if (pk > 2.2) c *= (2.2 + (pk - 2.2) / (1.0 + (pk - 2.2) * 0.35)) / pk;
  return cmSafe(c);
}
`,Tn=Tr+Gr,Rr=`
varying vec3 vLtDir;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vLtDir = w.xyz - cameraPosition;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,Dr=`
varying vec3 vLtDir;
void main() {
  vec3 d = normalize(vLtDir);
  vec3 c = ltSkyBase(d);
  if (d.y > -0.03) {
    vec2 sp = d.xz / (max(d.y, 0.0) + 0.22);
    vec2 q = vec2(dot(sp, vec2(0.8, 0.6)), dot(sp, vec2(-0.6, 0.8)));
    float s = cmNoise(vec2(q.x * 7.0, q.y * 30.0)) * 0.6 + cmNoise(vec2(q.x * 19.0, q.y * 74.0)) * 0.4;
    float k = smoothstep(-0.02, 0.12, d.y) * (1.0 - 0.6 * smoothstep(0.3, 0.9, d.y));
    c *= 1.0 + (s - 0.5) * 0.05 * k;
    c = mix(c, uLtMid, clamp((s - 0.5) * 0.12 * k, -0.06, 0.06));
  }
  c += ltSunDisc(d);
  vec4 cl = ltCloudMarch(cameraPosition, d, 24, 1.0);
  c = c * cl.a + cl.rgb;
  float dz = ltIGN(gl_FragCoord.xy + 17.0) - 0.5;
  c += vec3(dz * 0.0025);
  gl_FragColor = vec4(ltFinish(c), 1.0);
`+ne+`}
`,Ir=`
void main() {
  vec4 p = vec4(position, 1.0);
#ifdef USE_INSTANCING
  p = instanceMatrix * p;
#endif
  gl_Position = projectionMatrix * modelViewMatrix * p;
}
`,Er=`
void main() {
  gl_FragColor = vec4(1.0);
}
`,Or=c=>(c=Math.min(1,Math.max(0,c)),c*c*c*(c*(c*6-15)+10)),Gn=(c,t,o)=>{const p=Math.min(1,Math.max(0,(o-c)/(t-c)));return p*p*(3-2*p)},Vr=c=>Array.isArray(c)&&c.length>=3&&c.every(Number.isFinite),Rn=()=>{},Dn=c=>(c%=No,c<0?c+No:c);function In(c,t){const o=new Float32Array(c*c);for(let p=0;p<o.length;p++){let y=Math.imul(p,374761393)+Math.imul(t,1442695041)|0;y=Math.imul(y^y>>>13,1274126177),o[p]=((y^y>>>16)>>>0)/4294967296}return o}function En(c,t,o,p){const y=o*t,h=p*t,g=Math.floor(y),k=Math.floor(h),T=t-1,W=y-g,b=h-k,M=W*W*(3-2*W),G=b*b*(3-2*b),I=g&T,E=g+1&T,z=(k&T)*t,N=(k+1&T)*t;return(c[z+I]*(1-M)+c[z+E]*M)*(1-G)+(c[N+I]*(1-M)+c[N+E]*M)*G}async function Hr(c,t,o){const p=sn,y=No,h=y/p,g=cn,k=p-1,T=new Float32Array(p*p),W=c.WIND_DIR[0],b=c.WIND_DIR[1];let M=Date.now();const G=async()=>{Date.now()-M>20&&(await o(),M=Date.now())},I=(ft,xt,Ct,zt,gt,u0)=>{const Kt=Math.max(Ct,zt),o0=1/(Ct*Ct),Vt=1/(zt*zt),m0=Math.floor((ft-Kt)/h),w0=Math.ceil((ft+Kt)/h),H0=Math.floor((xt-Kt)/h),Wt=Math.ceil((xt+Kt)/h);for(let At=H0;At<=Wt;At++){const Bt=(At+.5)*h-xt,p0=(At&k)*p;for(let Ht=m0;Ht<=w0;Ht++){const W0=(Ht+.5)*h-ft,y0=W0*W+Bt*b,v0=Bt*W-W0*b,te=y0*y0*o0+v0*v0*Vt;if(te>=1)continue;const ke=gt*Math.pow(1-te,u0),Le=p0+(Ht&k);ke>T[Le]&&(T[Le]=ke)}}};for(let ft=0;ft<mr;ft++){const xt=t()*y,Ct=t()*y,zt=300+850*Math.pow(t(),1.4),gt=(.38+.52*Math.min(1,zt/900))*(.75+.25*t());I(xt,Ct,zt*.95,zt*.62,gt*.55,.35);const u0=Math.min(14,4+Math.floor(zt/85+t()*2));for(let Kt=0;Kt<u0;Kt++){const o0=(t()*2-1)*zt*.8,Vt=(t()*2-1)*zt*.48,m0=Math.hypot(o0/.8,Vt/.48)/zt,w0=zt*(.24+.32*t()),H0=xt+W*o0-b*Vt,Wt=Ct+b*o0+W*Vt,At=gt*(.6+.4*t())*(1-.45*m0);if(I(H0,Wt,w0*1.15,w0,At,.5),t()<.55){const Bt=t()*6.2832,p0=w0*(.42+.3*t());I(H0+Math.cos(Bt)*w0*.55,Wt+Math.sin(Bt)*w0*.55,p0*1.1,p0,Math.min(1,At*(.9+.16*t())),.62)}}await G()}const E=In(64,3),z=In(128,7);for(let ft=0;ft<p;ft++){for(let xt=0;xt<p;xt++){const Ct=ft*p+xt;let zt=T[Ct];zt<=0||(zt+=(En(E,64,xt/p,ft/p)-.5)*.14+(En(z,128,xt/p,ft/p)-.5)*.06,T[Ct]=zt<.035?0:Math.min(1,zt))}await G()}const N=p>>1,B=N-1,X=y/N,ct=new Float32Array(N*N);for(let ft=0;ft<N;ft++)for(let xt=0;xt<N;xt++){const Ct=2*ft*p+2*xt;ct[ft*N+xt]=.25*(T[Ct]+T[Ct+1]+T[Ct+p]+T[Ct+p+1])}const _=c.SUN_DIR,S=Math.hypot(_[0],_[2])||1,i=_[0]/S,L=_[2]/S,st=_[1]/S,at=[.04,.4,.75],U=X*Math.sqrt(1+st*st)*xs,F=Math.ceil((1-at[0])*g/st/X)+1,it=new Int32Array(F),dt=new Int32Array(F),nt=new Float32Array(F);for(let ft=0;ft<F;ft++){const xt=X*(ft+.5);nt[ft]=st*xt/g,it[ft]=Math.floor(.5+i*xt/X),dt[ft]=Math.floor(.5+L*xt/X)}const mt=[new Float32Array(N*N),new Float32Array(N*N),new Float32Array(N*N)];for(let ft=0;ft<N;ft++){for(let xt=0;xt<N;xt++)for(let Ct=0;Ct<3;Ct++){let zt=0;for(let gt=0;gt<F;gt++){const u0=at[Ct]+nt[gt];if(u0>=1||zt>6)break;const Kt=ct[(ft+dt[gt]&B)*N+(xt+it[gt]&B)];Kt>u0&&u0>.03+.3*Math.max(0,.32-Kt)&&(zt+=U*Math.min(1,(Kt-u0)/.09))}mt[Ct][ft*N+xt]=Math.exp(-zt)}await G()}const rt=new Uint8Array(p*p*4),x=mt[0],yt=mt[1],bt=mt[2];for(let ft=0;ft<p;ft++){const xt=(ft+.5)/2-.5,Ct=Math.floor(xt),zt=xt-Ct,gt=(Ct&B)*N,u0=(Ct+1&B)*N;for(let Kt=0;Kt<p;Kt++){const o0=(Kt+.5)/2-.5,Vt=Math.floor(o0),m0=o0-Vt,w0=Vt&B,H0=Vt+1&B,Wt=(ft*p+Kt)*4,At=(1-m0)*(1-zt),Bt=m0*(1-zt),p0=(1-m0)*zt,Ht=m0*zt,W0=gt+w0,y0=gt+H0,v0=u0+w0,te=u0+H0;rt[Wt]=T[ft*p+Kt]*255+.5|0,rt[Wt+1]=(x[W0]*At+x[y0]*Bt+x[v0]*p0+x[te]*Ht)*255+.5|0,rt[Wt+2]=(yt[W0]*At+yt[y0]*Bt+yt[v0]*p0+yt[te]*Ht)*255+.5|0,rt[Wt+3]=(bt[W0]*At+bt[y0]*Bt+bt[v0]*p0+bt[te]*Ht)*255+.5|0}await G()}return await o(),{data:rt,N:p,th:T,...Ur(c,t,rt,T)}}function Ur(c,t,o,p){const y=sn,h=No,g=h/y,k=y-1,T=cn,W=c.SUN_DIR,b=(_,S)=>(Math.floor(S/g)&k)*y+(Math.floor(_/g)&k),M=(_,S)=>o[b(_,S)*4+1]/255,G=(_,S)=>p[b(_,S)],I=ma+.04*T,E=(_,S,i,L,st)=>{const at=(I-S)/Math.max(W[1],.08);return M(_+W[0]*at+L,i+W[2]*at+st)},z=[c.WIND_DIR[0]*Mn,c.WIND_DIR[1]*Mn],N=[[c.WOMAN0[0],c.WOMAN0[1]],[c.VIEW_XZ[0],c.VIEW_XZ[1]-8],[-6,-22],[12,-34],[4,-52]],B=[],X=[];for(let _=0;_<8;_++){const S=(_+.5)/8*.8,i=-Math.sin(S),L=-Math.cos(S);for(const st of[120,180,260,360,480,620,800,1100]){const at=c.VIEW_XZ[0]+i*st,U=c.VIEW_XZ[1]+L*st;c.groundH(at,U)<0&&B.push([at,U])}}for(let _=0;_<12;_++)for(let S=0;S<7;S++){const i=c.VIEW_YAW+((_+.5)/12-.5)*1.15,L=(1.5+(S+.5)/7*13.5)*Math.PI/180,st=-Math.sin(i)*Math.cos(L),at=-Math.cos(i)*Math.cos(L),U=Math.sin(L),F=(ma-c.VIEW_POS[1])/U,it=(ma+.3*T-c.VIEW_POS[1])/U;X.push([c.VIEW_POS[0]+st*F,c.VIEW_POS[2]+at*F,c.VIEW_POS[0]+st*it,c.VIEW_POS[2]+at*it])}let ct=null;for(let _=0;_<96;_++){const S=t()*h,i=t()*h;let L=0,st=0,at=0,U=0;for(const nt of[0,12,24,36])for(const mt of N)L+=Math.max(0,.92-E(mt[0],31,mt[1],S-z[0]*nt,i-z[1]*nt));for(let nt=50;nt<=170;nt+=10)E(N[0][0],31,N[0][1],S-z[0]*nt,i-z[1]*nt)<.5&&(st=1);for(const nt of B)E(nt[0],0,nt[1],S,i)<.55&&at++;for(const nt of X)Math.max(G(nt[0]+S,nt[1]+i),G(nt[2]+S,nt[3]+i))>.12&&U++;const F=at/Math.max(1,B.length),it=U/X.length,dt=-6*L-2*Math.abs(F-.3)-2.5*Math.abs(it-.36)+.25*st;(!ct||dt>ct.score)&&(ct={score:+dt.toFixed(3),ox:S,oz:i,seaF:+F.toFixed(3),covF:+it.toFixed(3),pen:+L.toFixed(3),cross:st})}return{off:[ct.ox,ct.oz],vel:z,stats:ct,shadowAt:E}}async function qr(c){const{THREE:t,layout:o,shared:p}=c,y=typeof c.yieldFrame=="function"?c.yieldFrame:async()=>{},h=Y=>{const kt=new t.Color(Y);return t.ColorManagement&&t.ColorManagement.enabled===!1&&kt.convertSRGBToLinear(),kt},g=new t.Vector3(...o.SUN_DIR).normalize(),k=o.PAL,T=c.random(Bn),W=await Hr(o,T,y),b=new t.DataTexture(W.data,W.N,W.N,t.RGBAFormat,t.UnsignedByteType);b.wrapS=b.wrapT=t.RepeatWrapping,b.magFilter=t.LinearFilter,b.minFilter=t.LinearMipmapLinearFilter,b.generateMipmaps=!0,b.anisotropy=4,"colorSpace"in b&&(b.colorSpace=t.NoColorSpace||""),b.name="cliff-light-cumulus",b.needsUpdate=!0;const M=new t.Color(...o.SUN_COL),G={uLtSunDir:{value:g},uLtSunCol:{value:M},uLtSkyAmb:{value:new t.Color(...o.SKY_AMB)},uLtGndAmb:{value:new t.Color(...o.GND_AMB)},uLtZenith:{value:h(k.zenith)},uLtMid:{value:h(k.mid)},uLtHorizon:{value:h(k.horizon)},uLtHaze:{value:h(k.haze)},uLtHazeSun:{value:h(k.hazeSun)},uLtSkySea:{value:h(k.seaHorizon)},uLtSunGlow:{value:h(k.sunGlow)},uLtCloudLit:{value:h(k.cloudLit)},uLtCloudShade:{value:h(k.cloudShade)},uLtCloudDark:{value:h(k.cloudDark)},uLtCloudMap:{value:b},uLtCloud:{value:new t.Vector4(W.off[0],W.off[1],1/No,No/sn)},uLtCloudH:{value:new t.Vector4(ma,cn,xs,pr)},uLtAir:{value:new t.Vector4(o.HAZE_K*vr,hr,xr,0)},uLtMist:{value:new t.Vector4(wr,yr,0,0)},uLtLight:{value:new t.Vector4(ur,dr,Nr,Fr)},uLtShadowMap:{value:null},uLtShadowMat:{value:new t.Matrix4},uLtShadowInfo:{value:new t.Vector4(0,1/oo,0,2*Be/oo)},uLtShadowParm:{value:new t.Vector4(.05/(2*_a),ir,fr,0)},uLtSkyK:{value:new t.Vector4(gr,br,zr,Ar)},uLtShaft:{value:new t.Vector4(Sr,kr,Lr,Wr)}},I=G,E=Tn,z=new t.Group;z.name="cliff-light";const N=$0(t,c,{uniforms:I,vertexShader:Rr,fragmentShader:Tn+Dr,light:!1,side:t.BackSide,depthWrite:!1,depthTest:!1,fog:!1});N.name="cliff-light-sky";const B=new t.Mesh(new t.SphereGeometry(o.HORIZON_R*.97,64,32),N);B.name="cliff-light-sky",B.frustumCulled=!1,B.renderOrder=-10,B.userData.noReflect=!1,z.add(B),await y();const X=Y=>{const kt=new t.DepthTexture(Y,Y);return kt.type=t.UnsignedIntType,kt.minFilter=t.LinearFilter,kt.magFilter=t.LinearFilter,kt.compareFunction=t.LessEqualCompare,kt.generateMipmaps=!1,kt},ct=(Y,kt)=>{const Dt=new t.WebGLRenderTarget(Y,Y,{format:t.RedFormat,type:t.UnsignedByteType,depthBuffer:!0,stencilBuffer:!1,minFilter:t.NearestFilter,magFilter:t.NearestFilter,generateMipmaps:!1});return Dt.depthTexture=kt,Dt},_=X(oo),S=ct(oo,_),i=X(4),L=ct(4,i);S.texture.name="cliff-light-shadow-color",_.name="cliff-light-shadow-depth",I.uLtShadowMap.value=i;const st=$0(t,c,{vertexShader:Ir,fragmentShader:Er,light:!1,side:t.DoubleSide});st.name="cliff-light-depth";const at=new t.OrthographicCamera(-Be,Be,Be,-Be,1,_a*2);at.name="cliff-light-suncam",at.layers.set(ia),at.position.copy(g),at.lookAt(0,0,0),at.updateMatrixWorld(!0);const U=new t.Vector3().setFromMatrixColumn(at.matrixWorld,0).normalize(),F=new t.Vector3().setFromMatrixColumn(at.matrixWorld,1).normalize(),it=new t.Matrix4,dt=new t.Vector3,nt=new t.Vector3,mt=[],rt=[],x={want:!0,ready:!1,busy:!1,failed:0,half:Be,frame:0,lastFrame:-99,collectAt:-1,centre:new t.Vector3(1e9,0,0),reversed:!1,compareSet:!1,dummyDone:!1},yt=(Y,kt)=>{const Dt=o.groundH(Y,kt);return Number.isFinite(Dt)?Math.max(0,Dt):30},bt=(()=>{const Y=Math.hypot(o.VIEW_DIR[0],o.VIEW_DIR[2])||1,kt=o.VIEW_POS[0]+o.VIEW_DIR[0]/Y*34,Dt=o.VIEW_POS[2]+o.VIEW_DIR[2]/Y*34;return[kt,yt(kt,Dt),Dt]})();function ft(Y,kt,Dt,s0){const Nt=2*s0/oo;dt.set(Y,kt,Dt);const h0=dt.dot(U),G0=dt.dot(F);dt.addScaledVector(U,Math.round(h0/Nt)*Nt-h0).addScaledVector(F,Math.round(G0/Nt)*Nt-G0),(s0!==x.half||dt.distanceToSquared(x.centre)>1e-6)&&(x.half=s0,x.centre.copy(dt),at.left=-s0,at.right=s0,at.top=s0,at.bottom=-s0,at.updateProjectionMatrix(),at.position.copy(dt).addScaledVector(g,_a),at.updateMatrixWorld(!0),x.want=!0)}ft(bt[0],bt[1],bt[2],Be);function xt(){for(const Y of mt)try{Y.layers.disable(ia)}catch{}mt.length=0,c.root.traverse(Y=>{(Y.isMesh||Y.isInstancedMesh)&&Y.userData&&Y.userData.ltCaster&&Y!==B&&(mt.push(Y),Y.layers.enable(ia))})}function Ct(Y){if(!Y||typeof Y.setRenderTarget!="function"||typeof Y.render!="function")return;x.busy=!0;const kt=typeof Y.getRenderTarget=="function"?Y.getRenderTarget():null,Dt=Y.xr,s0=Dt?Dt.enabled:!1,Nt=Y.info,h0=Nt?Nt.autoReset:!0,G0=Y.autoClear,fe=I.uLtShadowInfo.value.x;let I0=!1;try{if(!x.compareSet){const It=Y.state&&Y.state.buffers&&Y.state.buffers.depth;x.reversed=!!(It&&typeof It.getReversed=="function"&&It.getReversed());const X0=x.reversed?t.GreaterEqualCompare:t.LessEqualCompare;_.compareFunction=X0,i.compareFunction=X0,x.compareSet=!0}Dt&&(Dt.enabled=!1),Nt&&(Nt.autoReset=!1),Y.autoClear=!1,I.uLtShadowMap.value=i,I.uLtShadowInfo.value.x=0,Y.state&&Y.state.buffers&&(Y.state.buffers.depth.setMask(!0),Y.state.buffers.color.setMask(!0)),x.dummyDone||(Y.setRenderTarget(L),Y.clear(!0,!0,!1),x.dummyDone=!0),rt.length=0;for(const It of mt){const X0=It.material;if(!(Array.isArray(X0)?X0.some(We=>We&&We.visible!==!1):X0&&X0.visible!==!1)||!It.parent)continue;const k0=It.userData.ltDepthMaterial||st;rt.push(It,X0,It.onBeforeRender),It.material=k0,It.onBeforeRender=Rn}Y.setRenderTarget(S),Y.clear(!0,!0,!1),Y.render(c.root,at),I0=!0}catch(It){x.failed++,x.failed===1&&console.warn("[cliff light] shadow pass failed",It)}finally{for(let It=0;It<rt.length;It+=3)rt[It].material=rt[It+1],rt[It].onBeforeRender=rt[It+2];rt.length=0,I.uLtShadowInfo.value.x=fe,Y.autoClear=G0,Nt&&(Nt.autoReset=h0),Dt&&(Dt.enabled=s0);try{Y.setRenderTarget(kt)}catch{}x.busy=!1}if(I0){const It=x.reversed||at.reversedDepth===!0;It?it.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):it.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),I.uLtShadowMat.value.multiplyMatrices(it,at.projectionMatrix).multiply(at.matrixWorldInverse),I.uLtShadowMap.value=_,I.uLtShadowInfo.value.set(1,1/oo,It?1:0,2*x.half/oo),x.ready=!0,x.want=!1,x.lastFrame=x.frame}else x.failed>3&&(I.uLtShadowInfo.value.x=0,I.uLtShadowMap.value=i,x.want=!1)}let zt=!1;B.onBeforeRender=(Y,kt,Dt)=>{if(!x.want||x.busy||zt||x.failed>3||!mt.length)return;const s0=p.state.camera;s0&&Dt!==s0&&x.frame-x.lastFrame<4||Ct(Y)};const gt=p.uniforms.uWind.value,u0=p.uniforms.uGust.value,Kt=o.GUST_LEN,o0={start:-1e4,str:0},Vt=Y=>{const kt=Y-o0.start;return!(kt>=0)||kt>Kt?0:o0.str*Gn(0,1.2,kt)*(1-Gn(Kt*.55,Kt,kt))},m0=c.random(Bn+77);let w0=26+m0()*18;function H0(Y,kt){o0.start=Y,o0.str=kt,u0.set(Y,kt,Kt,Pn),x.want=!0}function Wt(Y,kt,Dt){const s0=Y-o0.start,Nt=s0>=0&&s0<1.2?o0.str:Vt(Y);(Dt||kt>=Nt*.9)&&H0(Y,kt)}let At=p.events.parasol,Bt=p.events.gust,p0=1,Ht=!1,W0=0,y0=0;const v0=new t.Vector3(...o.VIEW_POS),te=[o.WOMAN0[0]+.2,yt(o.WOMAN0[0]+.2,o.WOMAN0[1]-.2)+1.9,o.WOMAN0[1]-.2],ke=[{id:"parasol-flight",label:"让海风借走红阳伞",position:[.2,+(yt(.2,-18.1)+3.2).toFixed(2),-18.1],focus:()=>{const Y=p.anchors.parasol;return Vr(Y)?Y.slice(0,3):te.slice()},run(){const Y=Number.isFinite(p.state.clock)?p.state.clock:y0;return p.events.parasol=Y,At=Y,Wt(Y,_n,!0),"一阵海风从海面推上崖顶，先压低了浪头，再掀起整片草浪，红阳伞脱手飞起，翻滚着掠过海湾的上空，又被回旋的风轻轻送回她手里。"}}],Le=["夏日的积云平底圆顶，被西边的太阳照出粉白的亮面和灰紫的底，云影缓缓从海上漂向崖顶"];function so(Y,kt,Dt){if(zt)return;const s0=Ve(kt),Nt=Number.isFinite(Y)?Y:Number.isFinite(p.state.clock)?p.state.clock:y0;y0=Nt,Dt&&Dt.matrixWorld&&v0.setFromMatrixPosition(Dt.matrixWorld),Number.isFinite(v0.x)&&Number.isFinite(v0.y)&&Number.isFinite(v0.z)&&B.position.copy(v0),p.events.parasol!==At&&(At=p.events.parasol,At>-1e8&&Wt(At,_n,!0)),p.events.gust!==Bt&&(Bt=p.events.gust,Bt>-1e8&&Wt(Bt,Br,!1)),Nt<w0-400&&(w0=Nt+20),s0>0&&p0>.95&&Nt>=w0&&(Vt(Nt)<.05&&Wt(Nt,Pa[0]+m0()*(Pa[1]-Pa[0]),!1),w0=Nt+Ta[0]+m0()*(Ta[1]-Ta[0]));const h0=Vt(Nt),G0=Nt-o0.start;u0.w=G0>=0&&G0<=Kt?Pn+_r*G0:-1e4;const fe=(.35+.65*Or(p0))*(1+.09*Math.sin(Nt*.23+.7)+.05*Math.sin(Nt*.61+2.1));if(gt.z=fe,W0+=s0*Pr*(fe+.9*h0),gt.w=W0,I.uLtMist.value.z=.6*h0,I.uLtCloud.value.x=Dn(W.off[0]-W.vel[0]*Nt),I.uLtCloud.value.y=Dn(W.off[1]-W.vel[1]*Nt),x.frame++,x.collectAt<0||x.frame-x.collectAt>(x.frame<40?4:240)){const Qt=mt.length;xt(),x.collectAt=x.frame,mt.length!==Qt&&(x.want=!0)}if(Ht&&Dt&&Dt.matrixWorld){Dt.getWorldDirection(nt),nt.y=0,nt.lengthSq()<1e-6&&nt.set(0,0,-1),nt.normalize();const Qt=v0.x+nt.x*22,k0=v0.z+nt.z*22;Number.isFinite(Qt)&&Number.isFinite(k0)&&ft(Qt,yt(Qt,k0),k0,cr)}else ft(bt[0],bt[1],bt[2],Be);const I0=Nt-(Number.isFinite(p.events.parasol)?p.events.parasol:-1e9),It=Nt-(Number.isFinite(p.events.stroll)?p.events.stroll:-1e9),X0=h0>.02||I0>=0&&I0<16||It>=0&&It<60||p0<.999||Ht;s0>0&&x.frame-x.lastFrame>=(X0?rr:lr)&&(x.want=!0)}function Z0(Y){p0=Math.min(1,Math.max(0,Number.isFinite(Y)?Y:1)),x.want=!0}function N0(Y){Y=!!Y,Y!==Ht&&(Ht=Y,x.collectAt=-1,x.want=!0,Y||ft(bt[0],bt[1],bt[2],Be))}function ie(){xt(),x.collectAt=x.frame,x.want=!0}function B0(){if(!zt){zt=!0,B.onBeforeRender=Rn;for(const Y of mt)try{Y.layers.disable(ia)}catch{}mt.length=0,nn(z,[st,S,L,_,i,b])}}return{group:z,uniforms:G,chunk:E,sunDir:g,view:{exposure:Cr,environment:0,bloom:Mr.slice(),background:k.haze},actions:ke,details:Le,interactables:[],cloudStats:W.stats,update:so,setEntrance:Z0,setExploring:N0,prepareExplore:ie,dispose:B0}}const{sqrt:Ga,floor:l0,ceil:bo,round:_e,exp:Io,abs:P0,min:i0,max:Et,sin:wt,cos:a0,atan2:Eo,hypot:Yt,pow:r0,PI:t0}=Math,Jt=t0*2,V0={grass:[{name:"cliff-grass-near",T:17,stride:.21,fin:[-1,-.5],fout:[6.4,8.2],blades:6,segs:4,stalks:1,w:1,h:1,seed:101},{name:"cliff-grass-mid",T:48,stride:.47,fin:[6.4,8.2],fout:[19.5,23.5],blades:4,segs:2,stalks:1,w:2,h:1,seed:102},{name:"cliff-grass-far",T:124,stride:1.14,fin:[19.5,23.5],fout:[50,58],blades:3,segs:1,stalks:0,w:4.4,h:.95,seed:103}],flowers:[{name:"cliff-flowers-near",T:17,stride:.42,fin:[-1,-.5],fout:[6.6,8.4],petals:8,h:1,head:1,seed:111},{name:"cliff-flowers-mid",T:48,stride:1,fin:[6.6,8.4],fout:[21,25],petals:4,h:1,head:2.1,seed:112}],fringe:2600,waves:1,sheen:.13,stain:.85,flutter:1,hedges:340,scree:170,meshTol:.012,chalkLum:.66,silver:1,trample:1,parallax:1,groundMax:.6};async function Kr(c){const{THREE:t,layout:o,shared:p}=c,y=await o.buildTerrain(c.yieldFrame),{sdf:h,coast:g}=y,k=y.H,{clamp:T,clamp01:W,sstep:b,mix:M,fin:G,fx:I,hash2:E,vnoise:z,fbm:N}=o,B=new t.Group;B.name="cliff-land";const X=[],ct=()=>typeof performance<"u"&&performance.now?performance.now():Date.now();let _=ct();const S=async e=>{ct()-_>10&&(await c.yieldFrame(),_=ct())},i=e=>new t.Color(e),L=e=>`vec3(${I(e.r)}, ${I(e.g)}, ${I(e.b)})`,st=(e,a)=>{let s=`vec3 ${e}(float i) {
`;return a.forEach((r,n)=>{s+=n<a.length-1?`  if (i < ${I(n+.5)}) return ${L(i(r))};
`:`  return ${L(i(r))};
`}),s+`}
`},at=(e,a,s)=>.5*(z(e+a*.37+11.1,s-a*.53)+z(a*1.07-3.3,e*.71+s*.61+7.7)),U=(e,a,s,r=3)=>{let n=0,l=.5,f=0;for(let m=0;m<r;m++)n+=l*at(e,a,s),f+=l,e*=2.03,a*=2.07,s*=1.97,l*=.5;return n/f},F={plain:0,cloth:1,wood:2,stone:3,rock:4,leaf:5,skin:6,straw:7,metal:8,tile:9},it=()=>{const e=[],a=[],s=[],r=[],n=[],l=[];let f=0;const m=new t.Color,v=new t.Vector3,u=new t.Vector3,C=new t.Matrix3;return{get count(){return f},add(w,P,A,D,O=0){const R=w.attributes.position;w.attributes.normal||w.computeVertexNormals();const K=w.attributes.normal,q=P?P.determinant()<0:!1;P&&C.getNormalMatrix(P);for(let ot=0;ot<R.count;ot++){const ht=R.getX(ot),Gt=R.getY(ot),H=R.getZ(ot);v.set(ht,Gt,H),u.set(K.getX(ot),K.getY(ot),K.getZ(ot)),P&&(v.applyMatrix4(P),u.applyMatrix3(C)),u.normalize(),e.push(G(v.x),G(v.y),G(v.z)),a.push(G(u.x),G(u.y,1),G(u.z)),typeof A=="function"?A(m,ht,Gt,H,ot,v,u):m.copy(A),s.push(m.r,m.g,m.b),r.push(D[0],D[1],D[2],D[3]),n.push(typeof O=="function"?O(ht,Gt,H,v):O)}const $=w.index?Array.from(w.index.array):Array.from({length:R.count},(ot,ht)=>ht);for(let ot=0;ot+2<$.length;ot+=3)q?l.push(f+$[ot],f+$[ot+2],f+$[ot+1]):l.push(f+$[ot],f+$[ot+1],f+$[ot+2]);return f+=R.count,w.dispose(),this},build(){const w=new t.BufferGeometry;return w.setAttribute("position",new t.Float32BufferAttribute(e,3)),w.setAttribute("normal",new t.Float32BufferAttribute(a,3)),w.setAttribute("aCol",new t.Float32BufferAttribute(s,3)),w.setAttribute("aMat",new t.Float32BufferAttribute(r,4)),w.setAttribute("aFlt",new t.Float32BufferAttribute(n,1)),w.setIndex(f>65535?new t.Uint32BufferAttribute(l,1):new t.Uint16BufferAttribute(l,1)),w.computeBoundingBox(),w.computeBoundingSphere(),w}}},dt=new t.Euler,nt=new t.Quaternion,mt=new t.Vector3,rt=new t.Vector3,x=(e=0,a=0,s=0,r=0,n=0,l=0,f=1,m=f,v=f)=>new t.Matrix4().compose(rt.set(e,a,s),nt.setFromEuler(dt.set(r,n,l,"YXZ")),mt.set(f,m,v)),yt=new t.Vector3(0,1,0),bt=(e,a,s,r,n,l,f,m=0,v=10,u=!0)=>{const C=new t.Vector3(s[0]-a[0],s[1]-a[1],s[2]-a[2]),w=C.length()||.001,P=new t.CylinderGeometry(n,r,w,v,2,!0);P.translate(0,w/2,0);const A=new t.Quaternion().setFromUnitVectors(yt,C.normalize()),D=new t.Matrix4().compose(new t.Vector3(a[0],a[1],a[2]),A,new t.Vector3(1,1,1));e.add(P,D,l,f,m),u&&e.add(new t.SphereGeometry(n,v,Et(4,v>>1)),x(s[0],s[1],s[2]),l,f,m)},ft=e=>{e.computeVertexNormals();const a=e.attributes.position,s=e.attributes.normal,r=new Map;for(let n=0;n<a.count;n++){const l=`${_e(a.getX(n)*1e3)},${_e(a.getY(n)*1e3)},${_e(a.getZ(n)*1e3)}`,f=r.get(l);f?f.push(n):r.set(l,[n])}for(const n of r.values()){if(n.length<2)continue;let l=0,f=0,m=0;for(const u of n)l+=s.getX(u),f+=s.getY(u),m+=s.getZ(u);const v=Yt(l,f,m)||1;for(const u of n)s.setXYZ(u,l/v,f/v,m/v)}return e},xt=(e,a,s,r,n,l,f=0)=>{const m=e.attributes.position;for(let v=0;v<m.count;v++){const u=m.getX(v),C=m.getY(v),w=m.getZ(v);let P=U(u*1.7+s,C*1.7-s*.7,w*1.7+s*1.3,4)-.5;const A=1+a*(P*2)+f*(P0(at(u*4.1+s,C*4.3,w*3.9))-.5)*.5,D=C<-.35?-.35+(C+.35)*.3:C;m.setXYZ(v,u*r*A,D*n*A,w*l*A)}return ft(e)},Ct=`
uniform sampler2D uLnData;
uniform vec4 uLnBox;
uniform vec4 uLnKnob;
vec4 lnData(vec2 xz) {
  vec2 uv = (xz - uLnBox.xy) * uLnBox.zw;
  vec4 d = texture2D(uLnData, clamp(uv, vec2(0.0), vec2(1.0)));
  float inb = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
  d.g *= inb;
  return d;
}
vec2 lnWindDir() { vec2 w = uWind.xy; return w / max(length(w), 1e-4); }
vec3 lnNoiseD(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  float a = cmHash12(i);
  float b = cmHash12(i + vec2(1.0, 0.0));
  float c = cmHash12(i + vec2(0.0, 1.0));
  float d = cmHash12(i + vec2(1.0, 1.0));
  float k1 = b - a;
  float k2 = c - a;
  float k3 = a - b - c + d;
  return vec3(a + k1 * u.x + k2 * u.y + k3 * u.x * u.y, du * (vec2(k1, k2) + k3 * u.yx));
}
float lnWave(vec2 xz) {
  vec2 wd = lnWindDir();
  float a = dot(xz, wd);
  float c = dot(xz, vec2(-wd.y, wd.x));
  float n = cmNoise(vec2(c * 0.045, a * 0.03 - uTime * 0.06));
  float w = sin(a * 0.26 - uTime * 1.9 + n * 5.0) * 0.62 + sin(a * 0.71 + c * 0.17 - uTime * 3.1) * 0.38;
  return clamp(0.5 + 0.5 * w, 0.0, 1.0);
}
float lnGustAt(vec2 xz) {
  float a = dot(xz, lnWindDir());
  float gf = -75.0 + 24.0 * (uTime - uGust.x);
  float front = smoothstep(0.0, 18.0, gf - a) * (1.0 - smoothstep(110.0, 240.0, gf - a));
  return clamp(cmGustK() * front * (0.55 + 0.9 * cmNoise(xz * 0.035 + vec2(uTime * 0.2, 0.0))), 0.0, 1.5);
}
uniform vec4 uLdKnob;
// four rotated octaves of value noise: x = value, yz = gradient with respect to p
vec3 ldFbmD(vec2 p) {
  vec3 s = vec3(0.0);
  vec2 q = p;
  mat2 J = mat2(1.0);
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    vec3 n = lnNoiseD(q);
    s.x += a * n.x;
    s.yz += a * (n.yz * J);
    q = mat2(1.6, 1.2, -1.2, 1.6) * q + vec2(17.3, -9.1);
    J = mat2(1.6, 1.2, -1.2, 1.6) * J;
    a *= 0.5;
  }
  return s / 0.9375;
}
// cellular noise: x = distance to the nearest feature, y = F2 - F1 (edge distance), z = feature id; rel = feature - p
vec3 ldCell(vec2 p, out vec2 rel) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float d1 = 8.0;
  float d2 = 8.0;
  float id = 0.0;
  rel = vec2(0.0);
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 o = vec2(cmHash12(i + g), cmHash12(i + g + 19.7));
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < d1) { d2 = d1; d1 = d; id = cmHash12(i + g + 7.3); rel = r; }
      else if (d < d2) { d2 = d; }
    }
  }
  float a = sqrt(d1);
  return vec3(a, sqrt(d2) - a, id);
}
`+st("lnMeadow",o.PAL_MEADOW)+st("lnHeath",o.PAL_HEATH)+st("lnBase",o.PAL_BASE)+st("lnFlower",o.PAL_FLOWER)+`
vec3 lnGrassCol(vec2 xz, float r, float heath, float gold) {
  float r2 = fract(r * 7.13 + 0.31);
  float r3 = fract(r * 13.7 + 0.77);
  float patchy = cmNoise(xz * 0.21 + 3.7);
  float hz = step(r2, clamp(heath + (patchy - 0.5) * 0.5, 0.0, 1.0));
  vec3 a = lnMeadow(floor(r * 7.999));
  vec3 b = lnHeath(floor(r3 * 7.999));
  vec3 c = mix(a, b, hz);
  c = mix(c, ${L(i("#baae72"))}, gold * step(r3, 0.65) * 0.75);
  return c * (0.86 + 0.26 * fract(r * 3.71));
}
`,zt=y.pathNear,gt=o.VIEW_YAW,u0=(e,a)=>{const s=e-o.VIEW_XZ[0],r=a-o.VIEW_XZ[1],n=-s*wt(gt)-r*a0(gt),l=s*a0(gt)-r*wt(gt);return n>-2&&n<95&&P0(l)<n*.78+3},Kt=[{x:o.KNOLL[0],z:o.KNOLL[1],r:8.4},{x:o.HUT[0],z:o.HUT[1],r:3.9},{x:o.EASEL[0],z:o.EASEL[1],r:.55},{x:o.STOOL[0],z:o.STOOL[1],r:.45},{x:o.UMBRELLA[0],z:o.UMBRELLA[1],r:.22},{x:o.BENCH[0],z:o.BENCH[1],r:.75}],o0=[],Vt=[];{const e=c.random(2377);let a=0;for(;o0.length<10&&a++<4e3;){const s=M(-45,125,e()),r=M(-165,92,e()),n=h(s,r),l=zt(s,r,7);if(n<5||n>85||l<1.7||l>7||u0(s,r)||Yt(s-o.KNOLL[0],r-o.KNOLL[1])<12||Yt(s-o.HUT[0],r-o.HUT[1])<8||o0.some(m=>Yt(m.x-s,m.z-r)<13))continue;const f=M(.5,1.15,e());o0.push({x:s,z:r,s:f,yaw:e()*Jt,seed:e()*50}),Kt.push({x:s,z:r,r:f*1.05})}for(a=0;Vt.length<24&&a++<5e3;){const s=M(-55,145,e()),r=M(-168,96,e()),n=h(s,r),l=zt(s,r,4);if(n<4||n>100||l<2.6||u0(s,r)||Yt(s-o.KNOLL[0],r-o.KNOLL[1])<10||Yt(s-o.HUT[0],r-o.HUT[1])<7||Yt(s-o.STOOL[0],r-o.STOOL[1])<6||Vt.some(m=>Yt(m.x-s,m.z-r)<8.5)||o0.some(m=>Yt(m.x-s,m.z-r)<4))continue;const f=M(.75,1.5,e());Vt.push({x:s,z:r,s:f,yaw:e()*Jt,y:0}),Kt.push({x:s,z:r,r:f*1.2})}}for(const e of o0)e.y=k(e.x,e.z);for(const e of Vt)e.y=k(e.x,e.z);const m0=(e,a,s,r)=>Yt(e-s,a-r),w0=(e,a)=>W(b(.35,.65,N(e/46+2.1,a/46-7.3,3))+.5*(1-b(6,26,m0(e,a,1.5,0)))+.25*(1-b(4,12,m0(e,a,0,-17)))-.6*(1-b(8,34,m0(e,a,18,-26)))-.45*(1-b(2,8,m0(e,a,-6.8,-20.2)))+.3*(z(e/7.5,a/7.5)-.5)),H0=(e,a)=>W(.85*(1-b(2.5,7.5,m0(e,a,-6.8,-20.2)))+.3*(1-b(5,14,m0(e,a,-2,-24)))+.35*b(.62,.82,N(e/30+9,a/30+1,2))-.3*(1-b(8,30,m0(e,a,18,-26)))),Wt={x0:o.NEAR_BOX.x0-2,x1:o.NEAR_BOX.x1+10,z0:o.NEAR_BOX.z0-42,z1:o.NEAR_BOX.z1+26},At={x0:Wt.x0,z0:Wt.z0,nx:Wt.x1-Wt.x0,nz:Wt.z1-Wt.z0},Bt=At.nx+1,p0=At.nz+1,Ht=new Float32Array(Bt*p0),W0=new Float32Array(Bt*p0).fill(1);{Ht.fill(9);const e=y.path,a=2.4;for(let s=0;s<e.length-1;s++){const r=e[s],n=e[s+1],l=n[0]-r[0],f=n[1]-r[1],m=l*l+f*f||1e-9,v=Et(0,l0(i0(r[0],n[0])-a-At.x0)),u=i0(At.nx,bo(Et(r[0],n[0])+a-At.x0)),C=Et(0,l0(i0(r[1],n[1])-a-At.z0)),w=i0(At.nz,bo(Et(r[1],n[1])+a-At.z0));for(let P=C;P<=w;P++)for(let A=v;A<=u;A++){const D=At.x0+A,O=At.z0+P,R=W(((D-r[0])*l+(O-r[1])*f)/m),K=Yt(r[0]+l*R-D,r[1]+f*R-O),q=P*Bt+A;K<Ht[q]&&(Ht[q]=K)}}for(const s of Kt){const r=s.r+.8;for(let n=Et(0,l0(s.z-r-At.z0));n<=i0(At.nz,bo(s.z+r-At.z0));n++)for(let l=Et(0,l0(s.x-r-At.x0));l<=i0(At.nx,bo(s.x+r-At.x0));l++){const f=n*Bt+l,m=Yt(At.x0+l-s.x,At.z0+n-s.z);W0[f]=i0(W0[f],b(s.r*.85,s.r+.7,m))}}}await S();const y0=(e,a,s)=>{const r=T(a-At.x0,0,At.nx-.001),n=T(s-At.z0,0,At.nz-.001),l=l0(r),f=l0(n),m=r-l,v=n-f,u=f*Bt+l;return M(M(e[u],e[u+1],m),M(e[u+Bt],e[u+Bt+1],m),v)},v0=(e,a,s)=>s<0||s>30?0:W(b(.64,.8,N(e/7+21,a/7-5,2)+.2*(1-b(.4,4.5,s)))*(1-b(10,30,s))),te=(e,a,s,r,n)=>W(b(.12,1,s)*(1-.92*(1-b(.18,.55,r))-.25*(1-b(.55,1.2,r)))*n*(.72+.28*z(e/3.1+7,a/3.1-2))*(1-.55*b(.74,.9,N(e/9+40,a/9-13,2)))*(1-.8*v0(e,a,s))),ke=new Float32Array(Bt*p0),Le=new Float32Array(Bt*p0),so=new Float32Array(Bt*p0);for(let e=0;e<p0;e++){for(let a=0;a<Bt;a++){const s=At.x0+a,r=At.z0+e,n=e*Bt+a,l=h(s,r);ke[n]=l<0?0:te(s,r,l,Ht[n],W0[n]),Le[n]=w0(s,r),so[n]=H0(s,r)}(e&15)===15&&await S()}const Z0=.1,N0=(e,a,s)=>{if(s>=0)return k(e,a);const r=o.cliffWidth(e,a);return-s<r+.6?o.SEA_FLOOR-.7:k(e,a)},ie=(e,a,s)=>{const r=e>=At.x0&&e<=At.x0+At.nx&&a>=At.z0&&a<=At.z0+At.nz?y0(Ht,e,a):9;return[s,r,w0(e,a),H0(e,a)]},B0=async(e,a,s,r)=>{const n=e.length,l=a.length,f=new Float32Array(n*l*3),m=new Float32Array(n*l*4),v=new Float32Array(n*l);for(let w=0;w<l;w++){for(let P=0;P<n;P++){const A=e[P],D=a[w],O=w*n+P,R=h(A,D);v[O]=R,f[O*3]=A,f[O*3+1]=G(s(A,D,R),o.SEA_FLOOR),f[O*3+2]=D;const K=ie(A,D,R);m.set(K,O*4)}(w&7)===7&&await S()}const u=[];for(let w=0;w<l-1;w++)for(let P=0;P<n-1;P++){const A=w*n+P,D=A+1,O=A+n,R=O+1;r(v[A],v[D],v[O],v[R],e[P],a[w],e[P+1],a[w+1])&&(P0(f[A*3+1]-f[R*3+1])<P0(f[D*3+1]-f[O*3+1])?u.push(A,O,R,A,R,D):u.push(A,O,D,D,O,R))}const C=new t.BufferGeometry;return C.setAttribute("position",new t.BufferAttribute(f,3)),C.setAttribute("aLn",new t.BufferAttribute(m,4)),C.setAttribute("aLo",new t.BufferAttribute(new Float32Array(n*l*2),2)),C.setIndex(n*l>65535?new t.Uint32BufferAttribute(u,1):new t.Uint16BufferAttribute(u,1)),C.computeVertexNormals(),C.computeBoundingBox(),C.computeBoundingSphere(),C},Y=4,kt=3,Dt=_e((Wt.x1-Wt.x0)/Y),s0=_e((Wt.z1-Wt.z0)/Y),Nt=Dt<<kt,h0=s0<<kt,G0={x0:-24,x1:36,z0:-66,z1:22},fe=V0.meshTol,I0=(e,a,s,r,n,l)=>P0(e-r)<P0(a-s)?l>=n?e+n*(r-s)+l*(s-e):e+n*(a-e)+l*(r-a):n+l<=1?e+n*(a-e)+l*(s-e):r+(1-n)*(s-r)+(1-l)*(a-r),It=[.5,0,0,.5,1,.5,.5,1,.5,.5,.25,.25,.75,.25,.25,.75,.75,.75],X0=(e,a,s)=>{if(e>=kt)return!1;const r=Y/(1<<e),n=Wt.x0+a*r,l=Wt.z0+s*r,f=n+r,m=l+r,v=h(n,l),u=h(f,l),C=h(n,m),w=h(f,m),P=h(n+r/2,l+r/2),A=Et(v,u,C,w,P),D=i0(v,u,C,w,P);if(A<-40)return!1;const O=A+.71*r>-1&&D-.71*r<3.6;if(A+.71*r<0&&!O)return!1;if(O)return!0;const R=n+r/2,K=l+r/2,q=Yt(R-o.VIEW_XZ[0],K-o.VIEW_XZ[1]),$=f>G0.x0&&n<G0.x1&&m>G0.z0&&l<G0.z1?fe/3:q<60?fe:q<120?2.1*fe:4.2*fe,ot=N0(n,l,v),ht=N0(f,l,u),Gt=N0(n,m,C),H=N0(f,m,w);for(let _t=0;_t<18;_t+=2){const d0=It[_t],qt=It[_t+1],L0=n+d0*r,U0=l+qt*r;if(!(h(L0,U0)<0)&&P0(k(L0,U0)-I0(ot,ht,Gt,H,d0,qt))>$)return!0}const ut=q<90?kt:kt-1;return e<ut&&zt(R,K,3+r)<1.8+.71*r};let Qt=[];{let e=[];for(let a=0;a<s0;a++)for(let s=0;s<Dt;s++)e.push(s,a);for(let a=0;a<=kt;a++){const s=[];for(let r=0;r<e.length;r+=2){const n=e[r],l=e[r+1];X0(a,n,l)?s.push(2*n,2*l,2*n+1,2*l,2*n,2*l+1,2*n+1,2*l+1):Qt.push(a,n,l),(r&255)===0&&await S()}e=s}}const k0=new Int8Array(Nt*h0),We=(e,a,s,r,n)=>{const l=1<<kt-s;for(let f=0;f<l;f++){const m=(n*l+f)*Nt+r*l;e.fill(a,m,m+l)}};for(let e=0;e<Qt.length;e+=3)We(k0,Qt[e],Qt[e],Qt[e+1],Qt[e+2]);for(let e=0;e<24;e++){let a=!1;const s=[];for(let r=0;r<Qt.length;r+=3){const n=Qt[r],l=Qt[r+1],f=Qt[r+2],m=1<<kt-n,v=l*m,u=f*m;let C=!1;if(n<kt-1)for(let w=0;w<m&&!C;w++)(u>0&&k0[(u-1)*Nt+v+w]>n+1||u+m<h0&&k0[(u+m)*Nt+v+w]>n+1||v>0&&k0[(u+w)*Nt+v-1]>n+1||v+m<Nt&&k0[(u+w)*Nt+v+m]>n+1)&&(C=!0);C?(a=!0,We(k0,n+1,n,l,f),s.push(n+1,2*l,2*f,n+1,2*l+1,2*f,n+1,2*l,2*f+1,n+1,2*l+1,2*f+1)):s.push(n,l,f)}if(Qt=s,await S(),!a)break}const ue=Qt.length/3,co=new Int32Array(Nt*h0);for(let e=0;e<ue;e++)We(co,e,Qt[e*3],Qt[e*3+1],Qt[e*3+2]);await S();const ye=Nt*2+1,Ne=new Int32Array(ye*(h0*2+1)).fill(-1),Xt=[],n0=[],c0=[],g0=[],Ut=(e,a)=>{const s=a*ye+e;let r=Ne[s];if(r<0){r=Ne[s]=Xt.length;const n=Wt.x0+e*.25,l=Wt.z0+a*.25,f=h(n,l);Xt.push(n),n0.push(l),c0.push(f),g0.push(N0(n,l,f))}return r},R0=new Map,Co=(e,a)=>{const s=e<a?e*4194304+a:a*4194304+e;let r=R0.get(s);if(r===void 0){const n=(c0[e]-Z0)/(c0[e]-c0[a]),l=Xt[e]+(Xt[a]-Xt[e])*n,f=n0[e]+(n0[a]-n0[e])*n,m=h(l,f);r=Xt.length,Xt.push(l),n0.push(f),c0.push(m),g0.push(G(o.heightFromD(l,f,Et(0,m)),30)),R0.set(s,r)}return r},se=[],ge=[],Jo=new Int32Array(ue),Mo=new Int32Array(ue),Bo=(e,a,s,r)=>{const n=(n0[a]-n0[e])*(Xt[s]-Xt[e])-(Xt[a]-Xt[e])*(n0[s]-n0[e]);P0(n)<1e-10||(n>0?se.push(e,a,s):se.push(e,s,a),ge.push(r))},ee=e=>c0[e]>=Z0?2:c0[e]<0&&-c0[e]>=o.cliffWidth(Xt[e],n0[e])+.6?1:0,He=(e,a,s)=>{const r=c0[e]>=Z0,n=c0[a]>=Z0,l=c0[s]>=Z0;if(r&&n&&l){Bo(e,a,s,1);return}if(!r&&!n&&!l){(ee(e)===1||ee(a)===1||ee(s)===1)&&Bo(e,a,s,0);return}const f=[e,a,s],m=[];for(let v=0;v<3;v++){const u=f[v],C=f[(v+1)%3],w=c0[u]>=Z0,P=c0[C]>=Z0;w&&m.push(u),w!==P&&m.push(Co(u,C))}for(let v=1;v<m.length-1;v++)Bo(m[0],m[v],m[v+1],1)};{const e=[];for(let a=0;a<ue;a++){const s=Qt[a*3],r=Qt[a*3+1],n=Qt[a*3+2],l=1<<kt-s,f=l*2,m=l,v=r*f,u=n*f,C=v+f,w=u+f,P=r*l,A=n*l;Jo[a]=ge.length;const D=Ut(v,u),O=Ut(C,u),R=Ut(v,w),K=Ut(C,w);if(Et(c0[D],c0[O],c0[R],c0[K])<=-40){Mo[a]=ge.length;continue}const q=A>0&&k0[(A-1)*Nt+P]>s,$=A+l<h0&&k0[(A+l)*Nt+P]>s,ot=P>0&&k0[A*Nt+P-1]>s,ht=P+l<Nt&&k0[A*Nt+P+l]>s;if(!(q||$||ot||ht))P0(g0[D]-g0[K])<P0(g0[O]-g0[R])?(He(D,R,K),He(D,K,O)):(He(D,R,O),He(O,R,K));else{e.length=0,e.push(D),q&&e.push(Ut(v+m,u)),e.push(O),ht&&e.push(Ut(C,u+m)),e.push(K),$&&e.push(Ut(v+m,w)),e.push(R),ot&&e.push(Ut(v,u+m));const Gt=Ut(v+m,u+m);for(let H=0;H<e.length;H++)He(Gt,e[H],e[(H+1)%e.length])}Mo[a]=ge.length,(a&1023)===1023&&await S()}}const ro=Xt.length,Ue=await(async()=>{const e=new Float32Array(ro*3),a=new Float32Array(ro*4),s=new Float32Array(ro*2);for(let n=0;n<ro;n++)e[n*3]=Xt[n],e[n*3+1]=G(g0[n],o.SEA_FLOOR),e[n*3+2]=n0[n],a.set(ie(Xt[n],n0[n],c0[n]),n*4),s[n*2]=v0(Xt[n],n0[n],c0[n]),s[n*2+1]=0,g0[n]=e[n*3+1],(n&2047)===2047&&await S();const r=new t.BufferGeometry;return r.setAttribute("position",new t.BufferAttribute(e,3)),r.setAttribute("aLn",new t.BufferAttribute(a,4)),r.setAttribute("aLo",new t.BufferAttribute(s,2)),r.setIndex(new t.Uint32BufferAttribute(se,1)),r.computeVertexNormals(),r.computeBoundingBox(),r.computeBoundingSphere(),r})();await S();const lo=(e,a,s=!0)=>{const r=T(l0((e-Wt.x0)*2),0,Nt-1),n=T(l0((a-Wt.z0)*2),0,h0-1),l=co[n*Nt+r];for(let f=Jo[l];f<Mo[l];f++){if(s&&!ge[f])continue;const m=se[f*3],v=se[f*3+1],u=se[f*3+2],C=Xt[m],w=n0[m],P=Xt[v],A=n0[v],D=Xt[u],O=n0[u],R=(A-O)*(C-D)+(D-P)*(w-O);if(P0(R)<1e-12)continue;const K=((A-O)*(e-D)+(D-P)*(a-O))/R,q=((O-w)*(e-D)+(C-D)*(a-O))/R,$=1-K-q;if(K>=-1e-7&&q>=-1e-7&&$>=-1e-7)return K*g0[m]+q*g0[v]+$*g0[u]}return NaN},d=Nt+1,Q=h0+1,V=new Float32Array(d*Q),j=new Uint8Array(d*Q);for(let e=0;e<2;e++)for(let a=0;a<ge.length;a++){if(ge[a]!==e)continue;const s=se[a*3],r=se[a*3+1],n=se[a*3+2],l=Xt[s],f=n0[s],m=Xt[r],v=n0[r],u=Xt[n],C=n0[n],w=(v-C)*(l-u)+(u-m)*(f-C);if(P0(w)<1e-12)continue;const P=Et(0,bo((i0(l,m,u)-Wt.x0)*2-1e-9)),A=i0(d-1,l0((Et(l,m,u)-Wt.x0)*2+1e-9)),D=Et(0,bo((i0(f,v,C)-Wt.z0)*2-1e-9)),O=i0(Q-1,l0((Et(f,v,C)-Wt.z0)*2+1e-9));for(let R=D;R<=O;R++){const K=Wt.z0+R*.5;for(let q=P;q<=A;q++){const $=Wt.x0+q*.5,ot=((v-C)*($-u)+(u-m)*(K-C))/w,ht=((C-f)*($-u)+(l-u)*(K-C))/w,Gt=1-ot-ht;if(ot<-1e-7||ht<-1e-7||Gt<-1e-7)continue;const H=R*d+q;V[H]=ot*g0[s]+ht*g0[r]+Gt*g0[n],j[H]=e}}(a&4095)===4095&&await S()}const et=t.DataUtils.toHalfFloat,tt=new Uint16Array(d*Q*4);for(let e=0;e<Q;e++){const a=Wt.z0+e*.5;for(let s=0;s<d;s++){const r=Wt.x0+s*.5,n=e*d+s;let l=j[n]===1&&s>2&&e>2&&s<d-3&&e<Q-3;for(let v=-1;v<=1&&l;v++)for(let u=-1;u<=1&&l;u++){const C=s+u,w=e+v;(C<0||w<0||C>=d||w>=Q||j[w*d+C]!==1)&&(l=!1)}let f,m=0;if(j[n]===1)f=V[n];else{const v=h(r,a);f=v>=0?k(r,a):v>-3?G(o.plateauTop(r,a,0),30)-o.LIP_DROP+.5*v:0,v<=-3&&(f=30)}if(l){const v=V[n+1]-V[n-1],u=V[n+d]-V[n-d];m=y0(ke,r,a)*(1-b(.75,1.1,Yt(v,u)))}tt[n*4]=et(G(f-30)),tt[n*4+1]=et(W(m)),tt[n*4+2]=et(y0(Le,r,a)),tt[n*4+3]=et(y0(so,r,a))}(e&31)===31&&await S()}const lt=new t.DataTexture(tt,d,Q,t.RGBAFormat,t.HalfFloatType);lt.magFilter=t.LinearFilter,lt.minFilter=t.LinearFilter,lt.wrapS=lt.wrapT=t.ClampToEdgeWrapping,lt.generateMipmaps=!1,lt.needsUpdate=!0,X.push(lt);const Z=new t.Vector4(Wt.x0-.25,Wt.z0-.25,1/(d*.5),1/(Q*.5)),J=new t.Vector4(V0.waves,V0.sheen,V0.stain,V0.flutter),Lt=new t.Vector4(V0.silver,V0.trample,V0.parallax,V0.groundMax),Tt=()=>({uLnData:{value:lt},uLnBox:{value:Z},uLnKnob:{value:J},uLdKnob:{value:Lt}});await S();const pt=(e,a,s=0)=>e>Wt.x0+s&&e<Wt.x1-s&&a>Wt.z0+s&&a<Wt.z1-s,Pt=o.COARSE,Mt=1750,vt=[],Ft=[];for(let e=Pt.x0;e<=Pt.x0+Pt.nx*Pt.cell+1e-6;e+=32)vt.push(e);for(let e=Pt.z0;e<=Pt.z0+Pt.nz*Pt.cell+1e-6;e+=32)Ft.push(e);const Rt=(e,a)=>k(e,a)-(pt(e,a)?2.2:0),x0=await B0(vt,Ft,(e,a)=>Rt(e,a),(e,a,s,r,n,l,f,m)=>i0(e,a,s,r)>=0&&!(pt(n,l,1)&&pt(f,m,1)&&pt(n,m,1)&&pt(f,l,1))&&Yt((n+f)/2-o.VIEW_XZ[0],(l+m)/2-o.VIEW_XZ[1])<Mt);await S();const Ot=(e,a)=>{const s=T(l0((e-Pt.x0)/32),0,vt.length-2),r=T(l0((a-Pt.z0)/32),0,Ft.length-2),n=vt[s],l=Ft[r],f=W((e-n)/32),m=W((a-l)/32),v=(u,C)=>Math.fround(G(Rt(u,C),o.SEA_FLOOR));return I0(v(n,l),v(n+32,l),v(n,l+32),v(n+32,l+32),f,m)},b0=(e,a)=>{const s=pt(e,a,.01)?lo(e,a):NaN;return Number.isFinite(s)?s:pt(e,a,.01)?k(e,a):Ot(e,a)},E0=(e,a)=>{const s=[];let r=null;for(let n=0;n<g.n;n+=e)a(g.X[n],g.Z[n],n)?(r||(r=[],s.push(r)),r.push(n)):r=null;return s.filter(n=>n.length>1)},j0=E0(16,(e,a)=>!pt(e,a,14)&&Yt(e-o.VIEW_XZ[0],a-o.VIEW_XZ[1])<Mt+40),Y0=[48,34,22,13,7,3.5,1.5,0],ce=(()=>{const e=[],a=[],s=[];let r=0;for(const m of j0){const v=r;for(const C of m){const[w,P]=y.smoothNormal(C,40);for(let A=0;A<Y0.length;A++){const D=Y0[A],O=g.X[C]+w*D,R=g.Z[C]+P*D,K=k(O,R)-(pt(O,R)?.6:0)-(A===0?1.2:0);e.push(O,G(K,30),R),a.push(...ie(O,R,D)),r++}}const u=Y0.length;for(let C=0;C<m.length-1;C++)for(let w=0;w<u-1;w++){const P=v+C*u+w,A=P+1,D=P+u,O=D+1;s.push(P,D,A,A,D,O)}}const n=new t.BufferGeometry;n.setAttribute("position",new t.Float32BufferAttribute(e,3)),n.setAttribute("aLn",new t.Float32BufferAttribute(a,4)),n.setAttribute("aLo",new t.Float32BufferAttribute(new Float32Array(r*2),2)),n.setIndex(s),n.computeVertexNormals();const l=n.attributes.normal;let f=0;for(let m=0;m<l.count;m++)f+=l.getY(m);if(f<0){const m=n.index.array;for(let v=0;v<m.length;v+=3){const u=m[v+1];m[v+1]=m[v+2],m[v+2]=u}n.computeVertexNormals()}return n.computeBoundingBox(),n.computeBoundingSphere(),n})();await S();const Fe=`
attribute vec4 aLn;
attribute vec2 aLo;
varying vec3 vW;
varying vec3 vN;
varying vec4 vLn;
varying vec2 vLo;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vLn = aLn;
  vLo = aLo;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,de=Ct+`
varying vec3 vW;
varying vec3 vN;
varying vec4 vLn;
varying vec2 vLo;
vec3 lnFields(vec2 xz, out float hedge) {
  vec2 q = mat2(0.94, 0.34, -0.34, 0.94) * xz;
  vec2 sz = vec2(92.0, 136.0);
  vec2 cell = q / sz;
  float row = floor(cell.y);
  cell.x += 0.5 * fract(row * 0.618);
  vec2 id = floor(cell);
  vec2 f = fract(cell);
  float e = min(min(f.x, 1.0 - f.x) * sz.x, min(f.y, 1.0 - f.y) * sz.y);
  hedge = 1.0 - smoothstep(1.2, 4.5, e + cmNoise(q * 0.2) * 2.0);
  float h = cmHash12(id + 3.0);
  vec3 c = ${L(i(o.PAL.fields[0]))};
  if (h > 0.28) c = ${L(i(o.PAL.fields[1]))};
  if (h > 0.52) c = ${L(i(o.PAL.fields[2]))};
  if (h > 0.74) c = ${L(i(o.PAL.fields[3]))};
  if (h > 0.9) c = ${L(i("#9a8262"))};
  float rows = sin((h > 0.5 ? q.x : q.y) * 1.7 + h * 20.0);
  c *= 0.9 + 0.08 * rows + 0.14 * (cmNoise(q * 0.05 + h * 9.0) - 0.5);
  return c;
}
void main() {
  vec3 N = normalize(vN);
  vec2 xz = vW.xz;
  vec3 V = normalize(cameraPosition - vW);
  float dcam = distance(cameraPosition, vW);
  float sd = vLn.x;
  float pd = vLn.y;
  float wear = (1.0 - smoothstep(0.2, 0.62, pd)) * 0.9 + 0.25 * (1.0 - smoothstep(0.62, 1.5, pd));
  float heath = vLn.z;
  float gold = vLn.w;
  float outc = vLo.x;
  float n1 = cmNoise(xz * 1.7);
  float n2 = cmNoise(xz * 6.3 + 4.1);
  float nf = cmNoise(xz * 0.07 + 2.3);
  float closeK = 1.0 - smoothstep(3.0, 16.0, dcam);
  float nearK = 1.0 - smoothstep(10.0, 45.0, dcam);
  float midK = 1.0 - smoothstep(25.0, 90.0, dcam);
  float farK = smoothstep(5.0, 38.0, dcam);
  // grass cover from the very data texture the blades read: bare where they are culled (path, props, steep, lip)
  vec4 Dd = lnData(xz);
  float cover = smoothstep(0.06, 0.45, Dd.g);
  // large, non-repeating colour fields: domain-warped noise at three scales
  vec2 wq = xz + 26.0 * vec2(cmNoise(xz * 0.008 + 1.7), cmNoise(xz * 0.008 - 5.3)) - 13.0;
  float mac1 = cmFbm(wq * 0.004);
  float mac2 = cmNoise(wq * 0.019 + 3.3);
  float mac3 = cmNoise(wq * 0.077 - 1.1);
  // canopy: the averaged colour of the blades (what the meadow becomes beyond the grass tiers)
  float r1 = cmHash12(floor(xz * 2.3));
  float r2 = cmHash12(floor(xz * 0.93 + 7.0));
  vec3 canopy = mix(lnGrassCol(xz, r1, heath, gold), lnGrassCol(xz + 13.1, r2, heath, gold), 0.5);
  vec2 wd = lnWindDir();
  float along = dot(xz, wd);
  float across = dot(xz, vec2(-wd.y, wd.x));
  float streak = cmNoise(vec2(along * 0.32, across * 1.5)) * 0.6 + cmNoise(vec2(along * 1.1, across * 4.7)) * 0.4;
  canopy *= 0.84 + 0.3 * streak;
  canopy *= 0.86 + 0.22 * mac2 + 0.1 * (mac3 - 0.5);
  // sun-scorched thin turf on the rises, lusher blue-green sward in the hollows
  canopy = mix(canopy, canopy * vec3(1.1, 1.02, 0.78), 0.5 * smoothstep(0.52, 0.74, mac1));
  canopy = mix(canopy, canopy * vec3(0.84, 0.97, 1.02), 0.45 * (1.0 - smoothstep(0.26, 0.48, mac1)));
  // the root layer: dark rendzina, dead thatch, moss cushions, crumbs of chalk
  vec3 soil = mix(lnBase(floor(n2 * 2.999)), ${L(i(o.PAL.earth))}, 0.3) * (0.62 + 0.38 * n1);
  vec3 thatch = mix(${L(i("#7f6f4b"))}, ${L(i("#a08d63"))}, cmNoise(xz * 14.0 + 2.0)) * (0.72 + 0.3 * n2);
  float thK = smoothstep(0.35, 0.7, cmNoise(xz * 3.3 - 7.0) * 0.6 + cover * 0.45);
  vec3 rootL = mix(soil, thatch, thK * 0.75);
  rootL = mix(rootL, ${L(i("#4b5631"))} * (0.8 + 0.4 * n2), 0.35 * smoothstep(0.58, 0.8, cmNoise(xz * 2.1 + 9.0)) * cover);
  rootL = mix(rootL, ${L(i("#b3ad9d"))}, 0.3 * step(0.8, cmNoise(xz * 19.0 + 3.3)));
  vec3 col = mix(mix(rootL, mix(rootL, canopy * 0.8, 0.5), cover), canopy, farK);
  // contact AO: the soil deep in the sward sits in the blades' shade; bare ground is open to the sky
  float ao = mix(mix(0.85, 0.5, cover), 1.0, farK);
  float trans = 0.3 * farK;
  // chalk outcrops where the soil is thin: cracked chalk, flint nodules, lichen (the grass thins out there too)
  float oc = smoothstep(0.2, 0.7, outc + (n1 - 0.5) * 0.35);
  vec3 chalkG = mix(${L(i("#a9a99f"))}, ${L(i("#c4c1b4"))}, n2) * (0.85 + 0.2 * n1);
  chalkG = mix(chalkG, ${L(i(o.PAL.flint))}, 0.55 * step(0.83, cmNoise(xz * 9.0 - 1.7)));
  chalkG = mix(chalkG, ${L(i("#8f8a70"))}, 0.35 * smoothstep(0.55, 0.8, cmNoise(xz * 2.3 + 6.0)));
  chalkG = mix(chalkG, ${L(i("#9a9a72"))}, 0.3 * smoothstep(0.62, 0.82, cmNoise(xz * 4.7 - 3.0)));
  vec2 crel = vec2(0.0);
  vec3 crk = vec3(1.0, 1.0, 0.0);
  if (oc * nearK > 0.01) crk = ldCell(xz * 3.1, crel);
  float crack = (1.0 - smoothstep(0.0, 0.06, crk.y)) * oc * nearK;
  chalkG *= 1.0 - 0.45 * crack;
  col = mix(col, chalkG, oc * mix(0.85, 0.45, farK));
  ao = mix(ao, 0.9 - 0.3 * crack, oc * 0.6);
  // the worn path: packed chalky earth, compacted dust on the trodden line, two wheel ruts with dried mud cracks
  float pw = clamp(wear + (n2 - 0.5) * 0.3 + (n1 - 0.5) * 0.2, 0.0, 1.0);
  float pk = smoothstep(0.32, 0.72, pw);
  vec3 dirt = mix(${L(i(o.PAL.dirt))}, ${L(i(o.PAL.earth))}, n1 * 0.55);
  dirt *= 0.9 + 0.2 * mac3;
  dirt = mix(dirt, ${L(i("#c9c3b3"))}, 0.5 * step(0.78, cmNoise(xz * 8.0 + 1.3)));
  float trod = 1.0 - smoothstep(0.05, 0.22, pd);
  dirt = mix(dirt, ${L(i("#b5ab92"))}, 0.3 * trod * (0.6 + 0.4 * n2));
  float rq = (pd - 0.46) / 0.07;
  float rut = exp(-rq * rq) * (0.6 + 0.4 * cmNoise(xz * 0.7 + 4.4));
  dirt *= 1.0 - 0.2 * rut;
  vec2 mrel = vec2(0.0);
  vec3 mud = vec3(1.0, 1.0, 0.0);
  if (pk * closeK > 0.01) mud = ldCell(xz * 5.5 + 3.1, mrel);
  dirt *= 1.0 - 0.3 * (1.0 - smoothstep(0.0, 0.05, mud.y)) * rut * closeK;
  // gravel: crushed flint and chalk pebbles worn out of the packed earth (single-step parallax close up)
  float gK = max(pk, oc * 0.6) * nearK;
  vec2 grel = vec2(0.0);
  vec3 gc = vec3(1.0, 0.0, 0.0);
  float peb = 0.0;
  float pon = 0.0;
  float prad = 0.3;
  if (gK > 0.01) {
    float hp = cmNoise(xz * 4.0 + 1.0);
    vec2 pOff = V.xz / max(V.y, 0.25) * (hp - 0.5) * 0.02 * uLdKnob.z * closeK;
    gc = ldCell((xz - pOff) * 8.5, grel);
    prad = 0.22 + 0.22 * fract(gc.z * 7.13);
    pon = step(0.3 + 0.45 * (1.0 - pw) + 0.3 * (1.0 - pk) * (1.0 - oc), fract(gc.z * 3.71)) * gK;
    peb = pon * (1.0 - smoothstep(prad * 0.7, prad, gc.x));
  }
  float pkind = fract(gc.z * 11.3);
  vec3 pebC = pkind < 0.55 ? ${L(i(o.PAL.flint))} * (0.75 + 0.5 * fract(gc.z * 5.1)) : (pkind < 0.85 ? ${L(i("#cdc7b6"))} : ${L(i(o.PAL.ochre))});
  pebC = mix(pebC, ${L(i("#d6d0c0"))}, 0.5 * step(pkind, 0.55) * smoothstep(prad * 0.55, prad * 0.8, gc.x));
  col = mix(col, dirt, pk);
  col = mix(col, ${L(i(o.PAL.earth))} * 0.8, rut * (1.0 - pk) * 0.45 * (1.0 - farK));
  col = mix(col, pebC, peb);
  ao = mix(ao, 0.95, pk);
  float pring = pon * smoothstep(prad * 0.9, prad * 1.1, gc.x) * (1.0 - smoothstep(prad * 1.1, prad * 1.7, gc.x));
  ao *= 1.0 - 0.35 * pring;
  trans *= 1.0 - pk;
  // trampled verge: blades pressed flat and bleached either side of the path, combed by the wind
  float tramp = smoothstep(0.3, 0.55, pd) * (1.0 - smoothstep(0.85, 1.5, pd)) * (1.0 - pk) * uLdKnob.y;
  float comb = cmNoise(vec2(along * 0.9, across * 7.0) + 5.0);
  col = mix(col, ${L(i("#a39563"))} * (0.8 + 0.35 * comb), tramp * 0.4 * (1.0 - 0.6 * farK));
  // rabbit scrapes: small bowls of bare dark earth with a fan of pale chalky spoil
  vec2 rc = floor(xz / 2.7);
  float rh = cmHash12(rc + 17.0);
  vec2 rcen = (rc + 0.25 + 0.5 * vec2(cmHash12(rc + 3.1), cmHash12(rc - 5.7))) * 2.7;
  float rrad = 0.2 + 0.22 * cmHash12(rc + 9.3);
  vec2 rv = xz - rcen;
  float rr = length(rv);
  float scrapeOn = step(rh, 0.06) * smoothstep(2.0, 3.0, sd) * smoothstep(1.2, 1.8, pd) * (1.0 - oc);
  float scrape = scrapeOn * (1.0 - smoothstep(rrad * 0.55, rrad, rr));
  vec2 sdir = normalize(vec2(cmHash12(rc + 1.3) - 0.5, cmHash12(rc + 2.9) - 0.5) + vec2(1e-4, 0.0));
  float spoil = scrapeOn * (1.0 - smoothstep(rrad * 0.4, rrad * 1.2, length(rv - sdir * rrad * 1.4))) * (1.0 - scrape);
  col = mix(col, ${L(i("#3f3326"))} * (0.8 + 0.4 * n2), scrape * (1.0 - 0.7 * farK));
  col = mix(col, ${L(i("#b8b19c"))} * (0.85 + 0.3 * n2), spoil * 0.8 * (1.0 - 0.7 * farK));
  ao = mix(ao, 0.6, scrape * 0.5);
  // the lip: crumbling turf, bare earth with dark root threads, and chalk
  float lip = (1.0 - smoothstep(0.1, 0.8 + n1 * 0.9, sd)) * step(-0.2, sd);
  vec3 lipc = mix(${L(i(o.PAL.earth))}, ${L(i(o.PAL.chalk))}, smoothstep(0.35, 0.75, n2));
  lipc *= 1.0 - 0.3 * smoothstep(0.62, 0.9, cmNoise(vec2(dot(xz, vec2(0.7, -0.7)) * 9.0, dot(xz, vec2(0.7, 0.7)) * 1.4)));
  col = mix(col, lipc, lip * 0.7);
  // inland: hay meadows, crops, hedgerows
  float fk = smoothstep(105.0, 170.0, sd + (nf - 0.5) * 60.0);
  if (fk > 0.001) {
    float hedge;
    vec3 fc = lnFields(xz, hedge);
    fc = mix(fc, ${L(i(o.PAL.vegB))} * (0.8 + 0.4 * n1), hedge * 0.85);
    col = mix(col, fc, fk);
    ao = mix(ao, mix(1.0, 0.75, hedge), fk);
  }
  // seabed below the cliff foot (shallow cove: shingle, wrack, chalk boulders)
  float sb = 1.0 - smoothstep(-0.9, -0.2, vW.y);
  vec3 bed = mix(${L(i("#6f6a58"))}, ${L(i(o.PAL_ROCK[2]))}, n1);
  bed = mix(bed, ${L(i("#a8a493"))}, 0.5 * step(0.7, n2));
  col = mix(col, bed * 0.8, sb);
  // travelling sheen of the bent blades (grass waves), visible on the far canopy
  float wv = lnWave(xz);
  float gs = lnGustAt(xz);
  col *= 1.0 + uLnKnob.y * (wv * wv * uWind.z + gs) * farK * (1.0 - pk) * (1.0 - sb) * (1.0 - oc);
  // micro relief from an analytic height field (tussocks, clods, crumbs, scrape bowls, pebbles, cracks): normal only
  vec3 h1 = ldFbmD(xz * 0.8 + 1.3);
  vec3 h2 = lnNoiseD(xz * 3.1 - 4.7);
  vec3 h3 = lnNoiseD(xz * 11.0 + 2.2);
  vec2 g = h1.yz * (0.8 * 0.06) * (1.0 - pk * 0.6) + h2.yz * (3.1 * 0.016) * midK + h3.yz * (11.0 * 0.004) * nearK * (1.0 + oc);
  float tb = clamp(rr / rrad, 0.0, 1.0);
  g += scrapeOn * 0.07 * (6.0 * tb * (1.0 - tb) / rrad) * rv / max(rr, 1e-4);
  g += peb * grel / max(prad, 0.05) * 0.9;
  vec3 Gt = vec3(g.x, 0.0, g.y);
  Gt -= N * dot(Gt, N);
  N = normalize(N - Gt * (1.0 - sb));
  vec3 Nc = normalize(mix(N, vec3(0.0, 1.0, 0.0), 0.35 * farK * (1.0 - pk) * (1.0 - oc)));
  // albedo ceilings: soil / thatch / gravel stay in the real range, the chalk outcrops at most 0.66
  col = clamp(col, vec3(0.0), vec3(mix(uLdKnob.w, 0.66, oc)));
  float flintK = peb * step(pkind, 0.55);
  vec3 c = ltSurface(col, Nc, vW, clamp(ao, 0.2, 1.0), mix(mix(0.92, 0.85, oc), 0.38, flintK), mix(0.03, 0.2, flintK), trans * (1.0 - oc));
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`+ne+"}",be=$0(t,c,{uniforms:Tt(),vertexShader:Fe,fragmentShader:de}),Q0=(e,a,s,r={})=>{const n=new t.Mesh(e,a);return n.name=s,r.caster&&(n.userData.ltCaster=!0),r.noReflect&&(n.userData.noReflect=!0),r.cull===!1&&(n.frustumCulled=!1),r.order!==void 0&&(n.renderOrder=r.order),B.add(n),n};Q0(Ue,be,"cliff-terrain-near"),Q0(x0,be,"cliff-terrain-far"),Q0(ce,be,"cliff-coast-band"),await S();const Ce=[.012,.022,.035,.05,.068];for(let e=.085;e<.87;e+=.018)Ce.push(+e.toFixed(4));Ce.push(.88,.9,.92,.94,.955,.97,.985,1,1.03,1.07,1.13);const me=[.012,.05,.1];for(let e=.15;e<.86;e+=.065)me.push(+e.toFixed(4));me.push(.9,.95,1,1.05,1.13);const _o=6,io=[],za=(e,a,s,r)=>{const n=l0(e/a),l=[];for(let f=n-1;f<=n+1;f++)E(f,s)<r&&l.push([f,(f+.5+.6*(E(f,s+1)-.5))*a,E(f,s+2),E(f,s+3)]);return l},bs=e=>{const a=l0(e/30);if(E(a,905)>=.4)return 0;const s=(a+.2+.6*E(a,906))*30,r=3+3*E(a,907);return 1-b(r*.55,r,P0(e-s))},ln=async(e,a)=>{const s=[],r=[],n=[],l=[];let f=0;const m=c.random(a.seed),v=a.rows,u=v.length+_o,C=a.amp,w=a.inset||0;for(const A of e){const D=f;for(let O=0;O<A.length;O++){const R=A[O],K=g.X[R],q=g.Z[R],[$,ot]=y.smoothNormal(R,a.nw),ht=Et(0,R-6),Gt=i0(g.n-1,R+6),H=g.X[Gt]-g.X[ht],ut=g.Z[Gt]-g.Z[ht],[_t,d0]=y.smoothNormal(ht,a.nw),[qt,L0]=y.smoothNormal(Gt,a.nw),U0=(H*(qt-_t)+ut*(L0-d0))/Et(1e-4,H*H+ut*ut);let q0=o.cliffWidth(K,q)+1;U0>0&&(q0=i0(q0,.8/U0)),q0=Et(q0,1.6);const Me=U0>0?.9/U0:1e9,jt=g.S[R],pe=k(K,q),Ze=o.SEA_FLOOR,la=bs(jt),Xe=(.15+.45*b(.35,.8,z(jt/3.3+a.seed,2.2)))*(1-la),je=(Ae,_0,ae,z0,re,Qe,xo,Je,F0)=>{const to=i0(Ae-w,Me);s.push(K-$*to,G(_0,0),q-ot*to),r.push(ae,z0,re,Qe),n.push(xo,Je,F0,E(R,f)-.5),f++};{const Ae=K+$*(.28+w),_0=q+ot*(.28+w);je(-.28,k(Ae,_0)-.09,jt,-.06,0,1,0,0,0)}je(0,pe+.03,jt,-.05,0,1,0,0,0),je(.55*Xe,pe+.03-.05*Xe,jt,-.04,0,1,0,0,0),je(Xe,pe-.06-.12*Xe,jt,-.03,.2,.85,0,0,0),je(.72*Xe,pe-.19-.14*Xe,jt,-.02,.6,.45,0,0,0),je(.12*Xe+.01,pe-.32,jt,-.01,.5,.22,la*.5,0,0);const ac=za(jt,14,911+a.seed,.55),nc=za(jt,24,931+a.seed,.45),sc=za(jt,26,951+a.seed,.55),cc=jt/8.7+.9*z(jt/21+a.seed,1.7),Ye=[];for(let Ae=0;Ae<v.length;Ae++){const _0=v[Ae];let ae,z0;_0<=1?(ae=(1-r0(1-_0,.4166666666666667))*q0,z0=M(pe,Ze,_0)):(ae=q0+(_0-1)*7,z0=Ze-(_0-1)*9);const re=b(0,.06,_0)*(_0>1?.5:1),Qe=pe-z0;let Je=(z0+.5*(z(jt/11+a.seed,.5)-.5)*2+.003*jt)/1.65%1;Je<0&&(Je+=1);let F0=(.12*r0(1-Je,1.5)-.05)*re;F0+=C*.55*(N(jt/9+3,z0/14-1,3)-.5)*2*re,F0+=C*.18*(z(jt/2.1+9,z0/2.7)-.5)*2*re;const to=cc+.15*z(jt/5,z0/11),Re=l0(to),wo=to-Re,Se=Io(-r0(i0(wo,1-wo)/.06,2));F0+=(.25+.45*E(Re,921+a.seed))*r0(wt(t0*wo),.7)*re*(_0>.9?.5:1),F0-=.45*Se*re;let De=0;for(const D0 of ac){const Ro=.8+1.6*D0[2],Do=.35+.75*D0[3],Ie=Io(-r0((jt-D0[1])/(Ro*(1+.4*_0)),2));De=Et(De,Ie),F0-=Do*Ie*(1-.5*_0)*re}let eo=0;for(const D0 of nc){const Ro=2.5+3*D0[2],Do=3+4*D0[3],Ie=Ze+(.35+.45*E(D0[0],941+a.seed))*(pe-Ze),Ma=1-r0((jt-D0[1])/Ro,2)-r0((z0-Ie)/Do,2);Ma>0&&(F0-=(.5+.6*D0[3])*r0(Ma,.6)*re,eo=Et(eo,r0(Ma,.4)))}if(la>0){const D0=la*Io(-r0((Qe-2.2)/1.8,2));F0-=.8*D0,eo=Et(eo,D0)}const yo=b(-.6,.6,z0)*(1-b(1.7,3.2,z0))*(.55+.45*z(jt/5,3.3));F0-=.95*yo;let go=0;for(const D0 of sc){const Ro=2.5+3.5*D0[2],Do=.4+2.6*D0[3],Ie=1-P0(jt-D0[1])/Ro-Et(0,z0-Ze)/(Do-Ze);Ie>0&&(F0+=1.4*r0(Ie,.8),go=Et(go,r0(Ie,.5)))}F0=i0(F0,.1+6*_0),F0=T(F0,-1.45,1.45);const rc=W(-F0*1.2+Se*.6+yo*.5),Fn=ae+F0;je(Fn,z0,jt,_0,rc,0,eo*(1-go),go,De),Ye.push(i0(Fn-w,Me),z0)}if(a.scree&&m()<a.scree){let Ae=Ye[0];for(let ae=0;ae<v.length;ae++)if(v[ae]>=.92){Ae=Ye[ae*2];break}const _0=1+l0(m()*3);for(let ae=0;ae<_0;ae++){const z0=Ae+M(-.4,2.2,m()),re=M(.25,1,r0(m(),2))*(m()<.06?2.4:1),Qe=K-$*z0+M(-.4,.4,m()),xo=q-ot*z0+M(-.4,.4,m()),Je=m()*Jt,F0=m(),to=m();let Re=-1e9;for(let Se=0;Se+1<v.length;Se++){const De=Ye[Se*2],eo=Ye[Se*2+1],yo=Ye[Se*2+2],go=Ye[Se*2+3];yo>De&&z0>=De&&z0<=yo&&v[Se]>.7&&(Re=Et(Re,M(eo,go,(z0-De)/Et(1e-6,yo-De))))}const wo=pt(Qe,xo)?lo(Qe,xo,!1):NaN;Re=Et(Re,Number.isFinite(wo)?wo:Ze-.1),io.push({x:Qe,z:xo,y:Re+.25*re,s:re,yaw:Je,tilt:F0,c:to})}}(O&15)===15&&await S()}for(let O=0;O<A.length-1;O++)for(let R=0;R<u-1;R++){const K=D+O*u+R,q=K+1,$=K+u,ot=$+1;l.push(K,q,$,q,ot,$)}}const P=new t.BufferGeometry;P.setAttribute("position",new t.Float32BufferAttribute(s,3)),P.setAttribute("aCf",new t.Float32BufferAttribute(r,4)),P.setAttribute("aCg",new t.Float32BufferAttribute(n,4)),P.setIndex(f>65535?new t.Uint32BufferAttribute(l,1):new t.Uint16BufferAttribute(l,1)),P.computeVertexNormals();{const A=P.attributes.normal,D=P.attributes.position;let O=0;for(let R=0;R<A.count;R+=13){const K=h(D.getX(R)+A.getX(R)*1.5,D.getZ(R)+A.getZ(R)*1.5)-h(D.getX(R),D.getZ(R));O+=K<0?1:-1}if(O<0){const R=P.index.array;for(let K=0;K<R.length;K+=3){const q=R[K+1];R[K+1]=R[K+2],R[K+2]=q}P.computeVertexNormals()}}return P.computeBoundingBox(),P.computeBoundingSphere(),P},zs=(()=>{const e=[];let a=null;for(let s=0;s<g.n;){const r=g.X[s],n=g.Z[s];pt(r,n,-6)?(a||(a=[],e.push(a)),a.push(s)):a=null;const l=Yt(r-o.DESIGN_C[0],n-o.DESIGN_C[1]);s+=l<75?1:l<160?2:4}return e.filter(s=>s.length>1)})(),As=await ln(zs,{seed:17,nw:3,amp:1,scree:.16,rows:Ce});await S();const Ss=E0(16,(e,a)=>!pt(e,a,0)&&Yt(e-o.VIEW_XZ[0],a-o.VIEW_XZ[1])<Mt+40),ks=await ln(Ss,{seed:29,nw:24,amp:2.2,inset:.3,rows:me});await S();const Ls=`
attribute vec4 aCf;
attribute vec4 aCg;
varying vec3 vW;
varying vec3 vN;
varying vec4 vCf;
varying vec4 vCg;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vCf = aCf;
  vCg = aCg;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Ws=Ct+`
varying vec3 vW;
varying vec3 vN;
varying vec4 vCf;
varying vec4 vCg;
// one triplanar projection of the multi-scale relief: (height, d/du, d/dv), finer octaves fade with distance
vec3 cfPlane(vec2 uv, float f1, float f2, float f3) {
  vec3 a = lnNoiseD(uv * 0.42 + 1.7);
  vec3 b = lnNoiseD(uv * 1.6 - 4.3);
  vec3 c = lnNoiseD(uv * 6.1 + 2.9);
  vec3 d = lnNoiseD(uv * 23.0 - 7.1);
  return vec3(a.x, a.yz * 0.42) * 0.22 + vec3(b.x, b.yz * 1.6) * (0.07 * f1)
       + vec3(c.x, c.yz * 6.1) * (0.02 * f2) + vec3(d.x, d.yz * 23.0) * (0.0045 * f3);
}
void main() {
  vec3 N0 = normalize(vN);
  float s = vCf.x;
  float v = vCf.y;
  float cav = vCf.z;
  float turf = vCf.w;
  float fresh = clamp(vCg.x, 0.0, 1.0);
  float talus = clamp(vCg.y, 0.0, 1.0);
  float gully = clamp(vCg.z, 0.0, 1.0);
  vec3 p = vW;
  float y = p.y;
  vec3 V = normalize(cameraPosition - p);
  float dcam = distance(cameraPosition, p);
  float kst = uLnKnob.z;
  float f1 = 1.0 - smoothstep(60.0, 260.0, dcam);
  float f2 = 1.0 - smoothstep(15.0, 80.0, dcam);
  float f3 = 1.0 - smoothstep(4.0, 22.0, dcam);
  float f4 = 1.0 - smoothstep(1.5, 9.0, dcam);
  // triplanar weights (continuous: the 2 % floor is subtracted, not cut off)
  vec3 an = abs(N0);
  vec3 bw = an * an * an * an;
  bw /= bw.x + bw.y + bw.z + 1e-5;
  bw = max(bw - 0.02, vec3(0.0));
  bw /= bw.x + bw.y + bw.z + 1e-5;
  vec3 G = vec3(0.0);
  float hgt = 0.0;
  if (bw.x > 0.0) { vec3 r = cfPlane(p.zy, f1, f2, f3); G += bw.x * vec3(0.0, r.z, r.y); hgt += bw.x * r.x; }
  if (bw.z > 0.0) { vec3 r = cfPlane(p.xy + 31.0, f1, f2, f3); G += bw.z * vec3(r.y, r.z, 0.0); hgt += bw.z * r.x; }
  if (bw.y > 0.0) { vec3 r = cfPlane(p.xz - 17.0, f1, f2, f3); G += bw.y * vec3(r.y, 0.0, r.z); hgt += bw.y * r.x; }
  float chalkK = (1.0 - smoothstep(0.15, 0.5, turf)) * (1.0 - talus);
  // single-step parallax on the bed coordinate: the ledges stand out of the face when the view grazes it
  float vn = max(dot(V, N0), 0.25);
  float yP = y + clamp(V.y / vn, -2.5, 2.5) * (hgt - 0.12) * 0.22 * uLdKnob.z * f2 * chalkK;
  // strata: bed coordinate, a smooth ledge profile per bed (no creases), per-bed tint
  float yb = yP + (cmNoise(vec2(s * 0.09, 0.5)) - 0.5) * 1.0 + 0.003 * s;
  float bed = yb / 1.65;
  float bi = floor(bed);
  float st = bed - bi;
  float hb = cmHash12(vec2(bi, 7.0));
  float t1 = clamp(st / 0.1, 0.0, 1.0);
  float S1 = t1 * t1 * (3.0 - 2.0 * t1);
  float dS1 = 6.0 * t1 * (1.0 - t1) / 0.1;
  float t2 = clamp((st - 0.1) / 0.9, 0.0, 1.0);
  float S2 = t2 * t2 * (3.0 - 2.0 * t2);
  float dS2 = 6.0 * t2 * (1.0 - t2) / 0.9;
  float dprof = dS1 * (1.0 - S2) - S1 * dS2;
  G += vec3(0.0, 0.08 * dprof / 1.65 * chalkK * f1, 0.0);
  // finest octave of grain right in front of the visitor
  vec2 pq = bw.x > bw.z ? p.zy : p.xy;
  vec3 gq = lnNoiseD(pq * 61.0 + 3.7);
  vec3 Ts = cross(vec3(0.0, 1.0, 0.0), N0);
  Ts = Ts / max(length(Ts), 1e-3);
  vec3 Ty = cross(N0, Ts);
  G += (Ts * gq.y + Ty * gq.z) * (61.0 * 0.0012) * f4 * chalkK;
  G -= N0 * dot(G, N0);
  vec3 N = normalize(N0 - G);
  // flint nodules strung along a line in every other bed (close up), a dark band from afar
  float flintBed = step(hb, 0.55);
  float fy = (st - 0.58) * 1.65;
  float u = s * 2.2 + bi * 7.3;
  float cu = floor(u);
  float fl = 0.0;
  for (int k = -1; k <= 1; k++) {
    float cc = cu + float(k);
    float q1 = cmHash12(vec2(cc, bi + 3.0));
    float q2 = cmHash12(vec2(cc + 5.0, bi));
    vec2 q = vec2((u - cc - 0.5 - (q1 - 0.5) * 0.5) / 2.2, fy - (q2 - 0.5) * 0.12);
    float rad = 0.07 + 0.11 * q2;
    fl = max(fl, (1.0 - smoothstep(rad * 0.7, rad, length(q * vec2(0.8, 1.25)))) * step(0.18, q1));
  }
  float flBand = exp(-fy * fy / 0.02) * 0.6;
  fl = mix(flBand, fl, f2) * flintBed * chalkK;
  // stains hanging below the flint lines: iron rust and black streaks; green algae in damp gullies
  float hb1 = cmHash12(vec2(bi + 1.0, 7.0));
  float below = 1e3;
  if (flintBed > 0.5 && st < 0.58) below = (0.58 - st) * 1.65;
  if (hb1 < 0.55) below = min(below, (1.58 - st) * 1.65);
  float colm = smoothstep(0.55, 0.85, cmNoise(vec2(s * 1.7, bi * 3.1)));
  float rust = colm * exp(-below / (1.6 + 2.5 * cmHash12(vec2(floor(s * 1.7), bi))));
  float runl = cmNoise(vec2(s * 0.75, y * 0.035 + cmNoise(vec2(s * 0.2, 3.0)) * 0.6));
  float blk = smoothstep(0.5, 0.78, runl) * (0.35 + 0.65 * gully);
  float grn = smoothstep(0.52, 0.76, cmNoise(vec2(s * 0.85 + 9.0, y * 0.05))) * (0.3 + 0.7 * gully);
  // colour: chalk with large-scale blotches (cream / bluish grey / mauve from the canvas)
  float macro = cmNoise(vec2(s * 0.03, y * 0.045) + 3.0) * 0.6 + cmNoise(vec2(s * 0.09, y * 0.12) - 7.0) * 0.4;
  vec3 chalk = mix(${L(i(o.PAL.chalk))}, ${L(i("#cbc8bc"))}, smoothstep(0.3, 0.75, macro));
  chalk = mix(chalk, ${L(i(o.PAL_CLIFF[5]))}, 0.3 * smoothstep(0.5, 0.8, cmNoise(vec2(s * 0.05 + 11.0, y * 0.2))));
  chalk = mix(chalk, ${L(i(o.PAL_CLIFF[4]))}, 0.18 * smoothstep(0.6, 0.85, cmNoise(vec2(s * 0.02 - 5.0, y * 0.03))));
  chalk = mix(chalk, chalk * vec3(1.03, 1.0, 0.93), 0.5 * smoothstep(0.45, 0.75, cmNoise(vec2(s * 0.006 + 2.0, 0.3))));
  chalk *= 0.92 + 0.16 * (hb - 0.5) + 0.7 * (hgt - 0.15);
  chalk = mix(chalk, ${L(i("#d3d2ca"))}, fresh * 0.75);
  // pores and dissolution pits close up
  float pores = smoothstep(0.6, 0.85, cmNoise(p.xy * 37.0 + p.zy * 23.0)) * f3;
  vec2 prel = vec2(0.0);
  vec3 pit = vec3(1.0, 1.0, 0.0);
  if (f4 * chalkK > 0.01) pit = ldCell(pq * 14.0, prel);
  float pitK = (1.0 - smoothstep(0.07, 0.19, pit.x)) * step(0.62, pit.z) * f4 * chalkK;
  chalk *= 1.0 - 0.2 * pores - 0.3 * pitK;
  chalk *= 1.0 - 0.22 * (1.0 - smoothstep(0.0, 0.05, st)) * chalkK * f1;
  vec3 col = chalk;
  float rim = fl * (1.0 - smoothstep(0.35, 0.75, fl)) * f2;
  col = mix(col, ${L(i("#bbb5a4"))}, rim * 0.6);
  col = mix(col, ${L(i(o.PAL.flint))} * (0.5 + 0.35 * cmNoise(p.xy * 9.0 + p.z * 5.0)), smoothstep(0.45, 0.9, fl));
  float clean = 1.0 - 0.7 * fresh;
  col = mix(col, ${L(i(o.PAL_CLIFF[3]))} * 0.85, rust * 0.6 * kst * clean * chalkK);
  col = mix(col, ${L(i(o.PAL_CLIFF[2]))}, blk * 0.5 * kst * clean * chalkK);
  col = mix(col, ${L(i(o.PAL_CLIFF[1]))} * (0.75 + 0.4 * cmNoise(p.xy * 3.0)), grn * 0.5 * kst * clean * chalkK);
  // ledges carry thrift, grasses and sea campion
  float ledge = smoothstep(0.5, 0.82, N.y) * chalkK * step(0.03, v) * step(v, 0.97);
  col = mix(col, mix(${L(i(o.PAL_CLIFF[1]))}, ${L(i(o.PAL_CLIFF[7]))}, cmNoise(p.xz * 4.0)), ledge * 0.8);
  col = mix(col, ${L(i("#c98a9a"))}, ledge * 0.35 * step(0.82, cmNoise(p.xz * 13.0 + 2.0)) * f2);
  // talus: chalk blocks and flint cobbles with dark gaps
  vec2 tq = p.xz * 2.1 + vec2(p.y * 1.3, -p.y * 0.7);
  vec2 tid = floor(tq);
  vec2 tf = fract(tq);
  float th = cmHash12(tid + 4.0);
  vec3 blockC = th < 0.55 ? ${L(i("#bdbab0"))} : (th < 0.8 ? ${L(i(o.PAL.flint))} : ${L(i("#8b7a66"))});
  float gap = smoothstep(0.02, 0.12, min(min(tf.x, 1.0 - tf.x), min(tf.y, 1.0 - tf.y)));
  col = mix(col, blockC * (0.8 + 0.3 * cmNoise(tq * 3.0)), talus * 0.85);
  // turf and the thin soil under it (dark root threads in the soil band)
  vec3 soilC = mix(${L(i(o.PAL.earth))}, ${L(i("#4a3b2c"))}, cmNoise(vec2(s * 4.0, y * 9.0)));
  soilC *= 1.0 - 0.35 * smoothstep(0.6, 0.85, cmNoise(vec2(s * 23.0, y * 2.5)));
  col = mix(col, soilC, smoothstep(0.12, 0.3, turf));
  col = mix(col, lnGrassCol(p.xz, cmHash12(floor(vec2(s * 3.0, y * 3.0))), 0.4, 0.3) * 0.85, smoothstep(0.55, 0.85, turf));
  // intertidal and splash zone: wet dark chalk, tide marks, a green Ulva band, brown wrack, barnacles
  float notTurf = 1.0 - smoothstep(0.3, 0.6, turf);
  float wetH = 2.2 + 1.2 * cmNoise(vec2(s * 0.13, 1.0));
  float wet = (1.0 - smoothstep(0.4, wetH, y)) * notTurf;
  float algae = smoothstep(0.25, 0.9, y) * (1.0 - smoothstep(wetH - 0.7, wetH + 0.2, y)) * smoothstep(0.35, 0.7, cmNoise(vec2(s * 0.6, y * 1.3)));
  float wrack = 1.0 - smoothstep(-0.2, 0.9, y);
  float tm1 = (y - wetH + 0.15) / 0.05;
  float tm2 = (y - 0.95 - 0.2 * cmNoise(vec2(s * 0.3, 2.0))) / 0.04;
  float tmark = (exp(-tm1 * tm1) * 0.5 + exp(-tm2 * tm2) * 0.35) * notTurf * f2;
  vec2 brel = vec2(0.0);
  vec3 bc = vec3(1.0, 1.0, 0.0);
  float barnZ = smoothstep(0.1, 0.4, y) * (1.0 - smoothstep(1.1, 1.6, y)) * f3 * notTurf * (1.0 - talus);
  if (barnZ > 0.01) bc = ldCell(vec2(s * 22.0, y * 22.0), brel);
  float barn = (1.0 - smoothstep(0.18, 0.3, bc.x)) * step(0.45, bc.z) * barnZ;
  col *= mix(1.0, 0.55, wet);
  col *= 1.0 - 0.25 * tmark;
  col = mix(col, ${L(i("#4f7a3a"))} * (0.7 + 0.5 * cmNoise(p.xy * 5.0 + p.z)), algae * 0.6 * wet);
  col = mix(col, mix(${L(i(o.PAL_ROCK[0]))}, ${L(i(o.PAL_ROCK[6]))}, cmNoise(p.xz * 6.0)), wrack * 0.7);
  col = mix(col, ${L(i("#a8a497"))} * (0.8 + 0.3 * bc.z), barn * 0.7);
  // barnacle domes and lumpy wrack in the normal
  vec3 wq = lnNoiseD(vec2(s * 6.0, y * 6.0) + 1.3);
  N = normalize(N - (Ts * brel.x + Ty * brel.y) * barn * 2.0 - (Ts * wq.y + Ty * wq.z) * 0.08 * wrack * f2);
  // albedo ceiling: chalk stays in its real range (no white-out)
  col = clamp(col, vec3(0.0), vec3(0.7));
  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col *= min(1.0, ${I(V0.chalkLum)} / max(lum, 1e-4));
  float flm = smoothstep(0.45, 0.9, fl);
  float ao = (1.0 - 0.6 * cav) * (0.85 + 0.6 * (hgt - 0.15)) * mix(1.0, 0.55 + 0.45 * gap, talus) * mix(1.0, 0.85, rim) * (1.0 - 0.45 * pitK);
  ao = clamp(ao, 0.2, 1.0);
  float rough = mix(mix(mix(0.9, 0.45, wet), 0.38, flm), 0.8, barn);
  float spec = mix(mix(mix(0.03, 0.16, wet), 0.14, flm), 0.05, barn);
  vec3 c = ltSurface(col, N, vW, ao, rough, spec, smoothstep(0.6, 0.9, turf) * 0.25);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`+ne+"}",fn=$0(t,c,{uniforms:Tt(),vertexShader:Ls,fragmentShader:Ws});Q0(As,fn,"cliff-chalk-face"),Q0(ks,fn,"cliff-chalk-face-far"),await S();const Aa=L(i("#d8caa5")),un=Ct+`
attribute vec4 aS;
attribute vec4 aP;
attribute vec4 aI;
uniform vec4 uTile;
uniform vec4 uFade;
varying vec3 vW;
varying vec3 vN;
varying vec3 vCol;
varying vec2 vT;
varying float vSh;
void main() {
  vec3 inst = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
  vec2 cam = cameraPosition.xz;
  vec2 base;
  float by;
  float dens;
  vec4 D;
  if (uTile.y > 0.5) {
    float Tt = uTile.x;
    base = cam + mod(inst.xz - cam + 0.5 * Tt, Tt) - 0.5 * Tt;
    D = lnData(base);
    by = D.r + 30.0;
    dens = D.g;
  } else {
    base = inst.xz;
    D = lnData(base);
    by = inst.y;
    dens = 1.0;
  }
  float dist = length(base - cam);
  float fade = smoothstep(uFade.x, uFade.y, dist) * (1.0 - smoothstep(uFade.z, uFade.w, dist));
  float thr = 0.03 + 0.92 * aI.x;
  float keep = smoothstep(thr - 0.03, thr + 0.03, dens);
  float sc = fade * keep * aI.w;
  float ent = smoothstep(0.0, 1.0, uEntrance);
  float ca = cos(aI.z);
  float sa = sin(aI.z);
  vec2 rootL = vec2(ca * position.x - sa * position.z, sa * position.x + ca * position.z) * uTile.w;
  vec2 root = base + rootL;
  if (uTile.y > 0.5) {
    vec4 Dq = lnData(root);
    if (Dq.g < 0.002) { rootL = vec2(0.0); root = base; Dq = D; }
    by = (abs(Dq.r - D.r) < 0.3 ? Dq.r : D.r) + 30.0;
  }
  float yaw = aS.z + aI.z;
  vec2 dir = vec2(cos(yaw), sin(yaw));
  float t = position.y;
  float kind = aS.y;
  // blade morphology: fine fescue (narrow, tall, curling), broad cock's-foot leaves (wide, short, splayed), the rest between
  float bty = fract(aP.z * 5.73 + aI.y * 2.31);
  float fineB = step(bty, 0.3) * step(kind, 0.5);
  float broadB = step(0.8, bty) * step(kind, 0.5);
  // trampled verges: where the drawn density falls off (path, bare patches) the blades lie outwards and flatter;
  // the direction is the density gradient of the same data texture (roots are untouched)
  float tr = 0.0;
  vec2 tdir = vec2(0.0);
  if (uTile.y > 0.5) {
    float gx = lnData(base + vec2(0.5, 0.0)).g - lnData(base - vec2(0.5, 0.0)).g;
    float gz = lnData(base + vec2(0.0, 0.5)).g - lnData(base - vec2(0.0, 0.5)).g;
    float gln = length(vec2(gx, gz));
    tdir = vec2(gx, gz) / max(gln, 1e-4);
    tr = uLdKnob.y * (1.0 - smoothstep(0.3, 0.75, dens)) * smoothstep(0.03, 0.25, gln);
  }
  float hz = mix(0.55, 1.0, cmNoise(base * 0.37 + 1.7)) * mix(0.8, 1.12, D.b) * mix(1.0, 0.86, D.a);
  float h = 0.8 * uTile.z * aP.x * hz * mix(0.5, 1.0, clamp(dens * 1.4, 0.0, 1.0)) * sc * mix(0.2, 1.0, ent);
  h *= mix(1.0, 1.16, fineB) * mix(1.0, 0.8, broadB) * (1.0 - 0.3 * tr);
  float wv = lnWave(base);
  float gs = lnGustAt(base);
  vec2 wd = lnWindDir();
  float flex = kind > 0.5 ? 0.8 : mix(1.0, 1.2, fineB);
  float wk = (uWind.z * (0.1 + 0.28 * wv * wv * uLnKnob.x) + gs * 0.75) * flex;
  vec2 flick = vec2(-wd.y, wd.x) * 0.06 * sin(uTime * (4.0 + 3.0 * aI.y) + aI.x * 40.0 + t * 2.0) + wd * 0.045 * sin(uTime * 6.3 + aI.y * 30.0 + aP.z * 9.0);
  vec2 bend = (dir * aS.w * mix(1.0, 1.5, broadB) + tdir * tr * 0.85 + wd * wk + flick * (0.5 + wv)) * h;
  float bl = length(bend);
  if (bl > 0.9 * h) { bend *= 0.9 * h / max(bl, 1e-5); bl = 0.9 * h; }
  float vy = sqrt(max(h * h - bl * bl, 0.0));
  vec3 P = vec3(root.x + bend.x * t * t, by - 0.05 + vy * t, root.y + bend.y * t * t);
  vec3 Tg = normalize(vec3(2.0 * bend.x * t, vy + 1e-4, 2.0 * bend.y * t));
  // blades twist along their length (ribbon-like), fine blades more
  float twist = step(kind, 0.5) * (0.5 + 1.6 * fineB) * (fract(aI.y * 9.1 + aP.z) - 0.5) * 2.0 * t;
  float wy = yaw + aP.w + twist;
  vec3 Sd = vec3(-sin(wy), 0.0, cos(wy));
  float wprof = kind < 0.5 ? (1.0 - pow(t, 1.5)) * (0.7 + 0.3 * smoothstep(0.0, 0.12, t)) : (kind < 1.5 ? 0.16 : sin(clamp((t - 0.7) / 0.3, 0.0, 1.0) * 3.14159));
  float w = 0.018 * aP.y * uTile.w * wprof * sc * mix(1.0, 0.5, fineB) * mix(1.0, 1.65, broadB);
  P += Sd * aS.x * w;
  vec3 Nb = normalize(cross(Sd, Tg));
  Nb = normalize(Nb + Sd * aS.x * 0.4);
  vN = normalize(mix(Nb, vec3(0.0, 1.0, 0.0), 0.32));
  vec3 c = lnGrassCol(base + rootL * 3.0, fract(aP.z + aI.y * 0.61), D.b, D.a);
  if (kind > 1.5) c = lnHeath(floor(fract(aI.y * 5.3 + aP.z * 2.7) * 7.999)) * 1.04;
  else if (kind > 0.5) c = mix(c, ${Aa}, 0.45);
  c = mix(c, c * vec3(0.9, 1.02, 1.06), 0.5 * fineB);
  c = mix(c * 0.45, c, smoothstep(0.0, 0.5, t));
  if (kind < 0.5) c = mix(c, ${Aa}, smoothstep(0.7, 1.0, t) * step(0.62, aP.z) * 0.5);
  c = mix(c, ${Aa}, tr * 0.3);
  c *= 1.0 + uLnKnob.y * 0.6 * (wv * wv * uWind.z + gs) * t;
  vCol = c;
  vT = vec2(t, kind);
  // silver sheen: how far the blade is pressed over by the wind wave / gust (pale waxy undersides turn up)
  vSh = clamp(bl / max(h, 1e-4), 0.0, 1.0) * clamp(0.2 + 0.8 * (wv * wv * uWind.z + gs), 0.0, 1.0) * t * (1.0 - tr);
  vec4 wp = modelMatrix * vec4(P, 1.0);
  vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,dn=Ct+`
varying vec3 vW;
varying vec3 vN;
varying vec3 vCol;
varying vec2 vT;
varying float vSh;
void main() {
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = normalize(vec3(-N.x, N.y, -N.z));
  float ao = mix(0.36, 1.0, smoothstep(0.0, 0.7, vT.x));
  vec3 V = normalize(cameraPosition - vW);
  float sh = clamp(vSh * uLdKnob.x, 0.0, 1.0);
  float graz = 1.0 - abs(dot(N, V));
  vec3 silver = vCol * 0.55 + vec3(0.17, 0.19, 0.18);
  vec3 alb = mix(vCol, silver, clamp(sh * (0.35 + 0.65 * graz), 0.0, 0.6));
  vec3 c = ltSurface(alb, N, vW, ao, mix(0.62, 0.42, sh), 0.07 + 0.1 * sh, 0.5);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`+ne+"}",mn=(e,a)=>{const s=[],r=[],n=[],l=[];let f=0;const m=(u,C,w,P,A,D,O,R,K,q)=>{const $=q===2?.7:0,ot=f;for(let Gt=0;Gt<K;Gt++){const H=Gt/K,ut=q===2?$+.3*H:r0(H,.85);for(const _t of[-1,1])s.push(u,ut,C),r.push(_t,q,w,P),n.push(A,D,O,R),f++}s.push(u,1,C),r.push(0,q,w,P),n.push(A,D,O,R),f++;for(let Gt=0;Gt<K-1;Gt++){const H=ot+Gt*2;l.push(H,H+1,H+2,H+1,H+3,H+2)}const ht=ot+(K-1)*2;l.push(ht,ht+1,f-1)};for(let u=0;u<e.blades;u++){const C=a()*Jt,w=.055*Ga(a());m(a0(C)*w,wt(C)*w,a()*Jt,M(.12,.55,a()),M(.55,1.12,a()),M(.75,1.35,a()),a(),0,e.segs,0)}for(let u=0;u<e.stalks;u++){const C=a()*Jt,w=.03*Ga(a()),P=a()*Jt,A=M(.08,.3,a()),D=M(1.2,1.55,a()),O=a();m(a0(C)*w,wt(C)*w,P,A,D,1,O,0,Et(1,e.segs-2),1);const R=e.segs>=4?2:1;for(let K=0;K<R;K++)m(a0(C)*w,wt(C)*w,P,A,D,M(.8,1.2,a()),O,K*t0/2+.3,2,2)}const v=new t.BufferGeometry;return v.setAttribute("position",new t.Float32BufferAttribute(s,3)),v.setAttribute("aS",new t.Float32BufferAttribute(r,4)),v.setAttribute("aP",new t.Float32BufferAttribute(n,4)),v.setIndex(l),v.boundingBox=new t.Box3(new t.Vector3(-.6,-.1,-.6),new t.Vector3(.6,1.6,.6)),v.boundingSphere=new t.Sphere(new t.Vector3(0,.7,0),1),v},ta=new t.Matrix4,Sa=(e,a,s,r)=>{const n=new t.InstancedMesh(e,a,Et(1,s.length)),l=new Float32Array(Et(1,s.length)*4);return s.forEach((f,m)=>{ta.makeTranslation(f[0],f[1],f[2]),n.setMatrixAt(m,ta),l.set(f[3],m*4)}),e.setAttribute("aI",new t.InstancedBufferAttribute(l,4)),n.count=s.length,n.instanceMatrix.needsUpdate=!0,n.name=r,n.userData.noReflect=!0,B.add(n),n};for(const e of V0.grass){const a=c.random(e.seed),s=mn(e,a),r=Et(1,_e(e.T/e.stride)),n=e.T/r,l=[];for(let v=0;v<r;v++)for(let u=0;u<r;u++){const C=-e.T/2+(u+.15+.7*a())*n,w=-e.T/2+(v+.15+.7*a())*n;l.push([C,0,w,[a(),a(),a()*Jt,M(.75,1.2,a())]])}const f=$0(t,c,{uniforms:Object.assign(Tt(),{uTile:{value:new t.Vector4(e.T,1,e.h,e.w)},uFade:{value:new t.Vector4(e.fin[0],e.fin[1],e.fout[0],e.fout[1])}}),vertexShader:un,fragmentShader:dn,side:t.DoubleSide}),m=Sa(s,f,l,e.name);m.frustumCulled=!1,await S()}{const e=c.random(131),s=mn({blades:5,segs:2,stalks:1},e),r=y.coastIndexNear(-10,6),n=y.coastIndexNear(26,-84),l=[];for(let v=0;v<V0.fringe;v++){const u=l0(M(r,n,e())),C=.2+1.2*r0(e(),1.6),w=g.X[u]+g.NX[u]*C+M(-.2,.2,e()),P=g.Z[u]+g.NZ[u]*C+M(-.2,.2,e());if(h(w,P)<Z0+.1||Yt(w-o.KNOLL[0],P-o.KNOLL[1])<7.6)continue;let A=lo(w,P);for(const[D,O]of[[.09,0],[-.09,0],[0,.09],[0,-.09]]){const R=lo(w+D,P+O);Number.isFinite(R)&&(A=i0(A,R))}Number.isFinite(A)&&l.push([w,A,P,[0,e(),e()*Jt,M(.9,1.35,e())]])}const f=$0(t,c,{uniforms:Object.assign(Tt(),{uTile:{value:new t.Vector4(0,0,1.05,1.6)},uFade:{value:new t.Vector4(-2,-1,70,86)}}),vertexShader:un,fragmentShader:dn,side:t.DoubleSide}),m=Sa(s,f,l,"cliff-grass-lip");m.computeBoundingSphere(),m.boundingSphere&&(m.boundingSphere.radius+=1.5)}await S();const Ns=Ct+`
attribute vec4 aF;
attribute vec4 aI;
uniform vec4 uTile;
uniform vec4 uFade;
varying vec3 vW;
varying vec3 vN;
varying vec3 vCol;
varying float vAo;
void main() {
  vec3 inst = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
  vec2 cam = cameraPosition.xz;
  float Tt = uTile.x;
  vec2 base = cam + mod(inst.xz - cam + 0.5 * Tt, Tt) - 0.5 * Tt;
  vec4 D = lnData(base);
  float by = D.r + 30.0;
  float dist = length(base - cam);
  float fade = smoothstep(uFade.x, uFade.y, dist) * (1.0 - smoothstep(uFade.z, uFade.w, dist));
  float clump = smoothstep(0.3, 0.6, cmNoise(base * 0.31 + 9.0) + 0.25 * D.b);
  float thr = 0.03 + 0.92 * aI.x;
  float keep = smoothstep(thr - 0.03, thr + 0.03, D.g * clump * 1.1);
  float sc = fade * keep * mix(0.2, 1.0, smoothstep(0.0, 1.0, uEntrance));
  float sel = fract(aI.y + 0.18 * (D.b - 0.5) - 0.2 * D.a);
  vec3 pc = lnFlower(3.0);
  vec3 cc = pc * 0.6;
  float hgt = 0.55; float R = 0.012; float cup = 0.25; float pw = 0.55; float np = 5.0;
  if (sel < 0.22) { pc = lnFlower(3.0); cc = pc * 0.55; hgt = 0.58; R = 0.013; cup = 0.2; pw = 0.6; np = 5.0; }
  else if (sel < 0.34) { pc = lnFlower(4.0); cc = pc * 0.7; hgt = 0.62; R = 0.014; cup = 1.3; pw = 0.28; np = 8.0; }
  else if (sel < 0.47) { pc = lnFlower(0.0); cc = vec3(0.03, 0.025, 0.03); hgt = 0.64; R = 0.034; cup = 0.75; pw = 0.9; np = 4.0; }
  else if (sel < 0.65) { pc = lnFlower(1.0); cc = pc * 0.8; hgt = 0.46; R = 0.012; cup = 0.65; pw = 0.75; np = 5.0; }
  else if (sel < 0.82) { pc = lnFlower(2.0); cc = lnFlower(1.0); hgt = 0.52; R = 0.022; cup = 0.06; pw = 0.2; np = 8.0; }
  else { pc = lnFlower(5.0); cc = pc * 0.75; hgt = 0.32; R = 0.011; cup = 0.5; pw = 0.65; np = 5.0; }
  np = min(np, uTile.w);
  hgt *= uTile.z * mix(0.75, 1.2, aI.w) * mix(0.75, 1.1, D.b) * sc;
  R *= uTile.y * sc * mix(0.85, 1.2, fract(aI.y * 7.7));
  // stem with the same wind as the grass
  float wv = lnWave(base);
  float gs = lnGustAt(base);
  vec2 wd = lnWindDir();
  float wk = uWind.z * (0.08 + 0.24 * wv * wv * uLnKnob.x) + gs * 0.7;
  vec2 lean = vec2(cos(aI.z), sin(aI.z)) * 0.12;
  vec2 bend = (lean + wd * wk + vec2(-wd.y, wd.x) * 0.05 * sin(uTime * 3.1 + aI.x * 50.0)) * hgt;
  float vy = sqrt(max(hgt * hgt - dot(bend, bend), 0.0));
  vec3 root = vec3(base.x, by - 0.04, base.y);
  vec3 head = root + vec3(bend.x, vy, bend.y);
  vec3 U = normalize(vec3(bend.x * 2.0, vy + 1e-4, bend.y * 2.0));
  U = normalize(U + vec3(-0.25, 0.25, -0.05));
  vec3 e1 = normalize(cross(U, vec3(0.0, 0.0, 1.0)) + vec3(1e-4, 0.0, 0.0));
  vec3 e2 = cross(U, e1);
  float part = aF.x;
  vec3 P;
  vec3 Nn;
  vec3 col;
  float ao = 1.0;
  if (part < 0.5) {
    float t = aF.y;
    P = root + vec3(bend.x * t * t, vy * t, bend.y * t * t);
    vec3 tg = normalize(vec3(2.0 * bend.x * t, vy + 1e-4, 2.0 * bend.y * t));
    vec3 sd = normalize(cross(tg, vec3(0.0, 1.0, 0.0) + vec3(0.3, 0.0, 0.0)));
    P += sd * aF.z * 0.0032 * uTile.y * sc;
    Nn = normalize(cross(sd, tg) + sd * aF.z * 0.4);
    col = ${L(i(o.PAL.stem))} * mix(0.5, 1.0, t);
    ao = mix(0.4, 1.0, t);
  } else if (part < 1.5) {
    float i = aF.w;
    float on = step(i + 0.5, np);
    float th = i / max(np, 1.0) * 6.28318 + aI.z;
    vec3 dr = e1 * cos(th) + e2 * sin(th);
    vec3 ac = -e1 * sin(th) + e2 * cos(th);
    float r = aF.y;
    float lift = cup * r;
    P = head + (dr * r * cos(lift) + U * r * sin(lift) * 0.9) * R * on + ac * aF.z * R * pw * 0.55 * on;
    Nn = normalize(U * cos(lift) - dr * sin(lift) * 0.8);
    col = pc * (0.9 + 0.2 * fract(aI.x * 13.0)) * mix(0.85, 1.05, r);
    ao = mix(0.75, 1.0, r);
  } else {
    P = head + (U * aF.y * 0.35 + (e1 * cos(aF.w) + e2 * sin(aF.w)) * aF.z * 0.32) * R;
    Nn = normalize(U + (e1 * cos(aF.w) + e2 * sin(aF.w)) * aF.z * 0.6);
    col = cc;
  }
  vN = Nn;
  vCol = col;
  vAo = ao;
  vec4 wp = modelMatrix * vec4(P, 1.0);
  vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,Fs=Ct+`
varying vec3 vW;
varying vec3 vN;
varying vec3 vCol;
varying float vAo;
void main() {
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 c = ltSurface(vCol, N, vW, vAo, 0.5, 0.06, 0.55);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`+ne+"}",Cs=e=>{const a=[],s=[],r=[];let n=0;const l=(A,D,O,R)=>(a.push(0,A===0?D*.5:.5,0),s.push(A,D,O,R),n++),f=l(0,0,-1,0),m=l(0,0,1,0),v=l(0,.55,-1,0),u=l(0,.55,1,0),C=l(0,1,-1,0),w=l(0,1,1,0);r.push(f,m,v,m,u,v,v,u,C,u,w,C);for(let A=0;A<e;A++){const D=l(1,0,0,A),O=l(1,.55,-1,A),R=l(1,.55,1,A),K=l(1,1,0,A);r.push(D,O,K,D,K,R)}if(e>=8){const A=l(2,1,0,0),D=[0,1,2,3].map(O=>l(2,.2,1,O*t0/2));for(let O=0;O<4;O++)r.push(A,D[O],D[(O+1)%4])}else{const A=l(2,1,0,0),D=l(2,.2,1,0),O=l(2,.2,1,2.1),R=l(2,.2,1,4.2);r.push(A,D,O,A,O,R)}const P=new t.BufferGeometry;return P.setAttribute("position",new t.Float32BufferAttribute(a,3)),P.setAttribute("aF",new t.Float32BufferAttribute(s,4)),P.setIndex(r),P.boundingSphere=new t.Sphere(new t.Vector3(0,.5,0),1),P};for(const e of V0.flowers){const a=c.random(e.seed),s=Cs(e.petals),r=Et(1,_e(e.T/e.stride)),n=e.T/r,l=[];for(let v=0;v<r;v++)for(let u=0;u<r;u++){const C=-e.T/2+(u+.1+.8*a())*n,w=-e.T/2+(v+.1+.8*a())*n;l.push([C,0,w,[a(),a(),a()*Jt,a()]])}const f=$0(t,c,{uniforms:Object.assign(Tt(),{uTile:{value:new t.Vector4(e.T,e.head,e.h,e.petals)},uFade:{value:new t.Vector4(e.fin[0],e.fin[1],e.fout[0],e.fout[1])}}),vertexShader:Ns,fragmentShader:Fs,side:t.DoubleSide}),m=Sa(s,f,l,e.name);m.frustumCulled=!1,await S()}const St=(e,a,s,r)=>[e,a,s,r],Ms=Ct+`
attribute vec3 aCol;
attribute vec4 aMat;
attribute float aFlt;
varying vec3 vW;
varying vec3 vN;
varying vec3 vCol;
varying vec4 vMat;
varying vec3 vL;
void main() {
  vec4 lp = vec4(position, 1.0);
  vec3 nrm = normal;
#ifdef USE_INSTANCING
  lp = instanceMatrix * lp;
  nrm = mat3(instanceMatrix) * nrm;
#endif
  vec4 w = modelMatrix * lp;
  vec3 col = aCol;
#ifdef USE_INSTANCING_COLOR
  col *= instanceColor;
#endif
  if (aFlt > 0.0) {
    vec2 wd = lnWindDir();
    float gs = lnGustAt(w.xz);
    float ph = uTime * 5.3 + dot(w.xyz, vec3(2.1, 3.3, 1.7));
    float a = aFlt * uLnKnob.w * 0.024 * (uWind.z + gs * 2.2);
    w.xz += wd * a * (1.3 + sin(ph) + 0.4 * sin(ph * 2.7 + 0.6));
    w.y += a * 0.5 * sin(ph * 1.3 + 1.0);
  }
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * nrm);
  vCol = col;
  vMat = aMat;
  vL = position;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Bs=Ct+`
varying vec3 vW;
varying vec3 vN;
varying vec3 vCol;
varying vec4 vMat;
varying vec3 vL;
void main() {
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 col = vCol;
  float k = vMat.w;
  float rough = vMat.x;
  float spec = vMat.y;
  float trans = vMat.z;
  vec3 p = vW;
  float ao = 1.0;
  if (k > 0.5 && k < 1.5) {
    float wv = 0.5 + 0.5 * sin(vL.x * 700.0) * sin(vL.y * 700.0 + vL.z * 700.0);
    col *= 0.94 + 0.06 * wv + 0.08 * (cmNoise(p.xy * 30.0 + p.z * 11.0) - 0.5);
  } else if (k > 1.5 && k < 2.5) {
    float g = cmNoise(vec2((vL.x + vL.z) * 38.0, vL.y * 2.5)) * 0.7 + cmNoise(vec2((vL.x - vL.z) * 120.0, vL.y * 9.0)) * 0.3;
    col *= 0.72 + 0.45 * g;
    col = mix(col, vec3(0.35, 0.36, 0.33) * 0.4, 0.25 * smoothstep(0.6, 0.85, cmNoise(p.xz * 3.0 + p.y)));
  } else if (k > 2.5 && k < 3.5) {
    vec2 q = vec2(p.x * 0.7 + p.z * 0.7, p.y) * vec2(4.6, 6.5);
    q.x += 0.5 * mod(floor(q.y), 2.0);
    vec2 id = floor(q);
    vec2 f = fract(q);
    float h = cmHash12(id);
    vec3 st = h < 0.45 ? ${L(i("#bdb8a8"))} : (h < 0.8 ? ${L(i(o.PAL.flint))} * 1.2 : ${L(i("#a58e72"))});
    float mortar = 1.0 - smoothstep(0.03, 0.1, min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)));
    col = mix(col * st * 1.6, ${L(i("#cfc8b5"))} * col * 1.3, mortar);
    col *= 0.85 + 0.3 * cmNoise(p.xy * 9.0 + p.z * 5.0);
    ao = 1.0 - 0.3 * mortar;
  } else if (k > 3.5 && k < 4.5) {
    float n = cmNoise(p.xz * 0.9 + p.y * 0.7) * 0.5 + cmNoise(p.xy * 3.1 + p.z * 2.3) * 0.3 + cmNoise(p.zy * 9.0) * 0.2;
    col *= 0.7 + 0.55 * n;
    float lich = smoothstep(0.62, 0.8, cmNoise(p.xz * 2.2 + p.y * 1.3 + 11.0)) * smoothstep(0.2, 0.7, N.y + 0.3);
    col = mix(col, ${L(i("#a7a27a"))}, lich * 0.55);
    float runl = smoothstep(0.55, 0.9, cmNoise(vec2((p.x + p.z) * 1.6, p.y * 0.15))) * (1.0 - abs(N.y));
    col *= 1.0 - 0.3 * runl;
    ao = 0.8 + 0.2 * n;
  } else if (k > 4.5 && k < 5.5) {
    float n = cmNoise(p.xz * 11.0 + p.y * 9.0);
    col *= 0.7 + 0.55 * n;
    ao = mix(0.55, 1.0, smoothstep(-0.2, 0.8, N.y));
  } else if (k > 6.5 && k < 7.5) {
    float s1 = 0.5 + 0.5 * sin((vL.x + vL.z) * 260.0 + vL.y * 90.0);
    col *= 0.85 + 0.2 * s1;
  } else if (k > 8.5 && k < 9.5) {
    float row = fract(p.y * 5.5 + 0.3 * cmNoise(p.xz * 0.8));
    float col2 = fract((p.x - p.z) * 3.2 + 0.5 * floor(p.y * 5.5));
    col *= 0.8 + 0.25 * smoothstep(0.0, 0.25, row) + 0.12 * (cmHash12(floor(vec2((p.x - p.z) * 3.2, p.y * 5.5))) - 0.5);
    col = mix(col, ${L(i("#6d7a52"))}, 0.35 * smoothstep(0.62, 0.85, cmNoise(p.xz * 1.7 + p.y)));
    ao = 0.75 + 0.25 * smoothstep(0.0, 0.2, row) * smoothstep(0.0, 0.08, col2);
  } else if (k > 9.5) {
    col *= 0.85 + 0.3 * cmNoise(p.xz * 4.0 + p.y * 3.0);
  }
  vec3 c = ltSurface(col, N, vW, ao, rough, spec, trans);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`+ne+"}",fo=$0(t,c,{uniforms:Tt(),vertexShader:Ms,fragmentShader:Bs,side:t.DoubleSide}),qe={n:0},ea=(e,a,s=!1,r=fo)=>{const n=Q0(e,r,a,{caster:s&&qe.n<11});return s&&qe.n<11&&qe.n++,n},Po=(e,a,s,r,n=!1)=>{const l=new t.InstancedMesh(e,fo,Et(1,a.length)),f=new t.Color;return a.forEach((m,v)=>{r(m,ta,f,v),l.setMatrixAt(v,ta),l.setColorAt(v,f)}),l.count=a.length,l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),l.computeBoundingSphere(),l.name=s,n&&qe.n<11&&(l.userData.ltCaster=!0,qe.n++),B.add(l),l},Ge=o.PAL_ROCK.map(i),oa=[];{const e=xt(new t.SphereGeometry(1,96,64),.28,5.1,7.6,12.5,6.8,.3);await S();const a=e.attributes.position;for(let u=0;u<a.count;u++){const C=a.getX(u),w=a.getY(u),P=a.getZ(u),A=Eo(P,C),D=r0(P0(wt(A*7+2*z(w/4,A))),8)*b(-2,4,w)*(1-b(7,10,w)),O=.18*((w+20)/1.9%1-.5),R=1-.07*D+O*.04;a.setXYZ(u,C*R,w<-4?-4-(w+4)*.2:w,P*R)}ft(e),await S();const s=e.attributes.normal,r=.7,n=k(o.KNOLL[0],o.KNOLL[1])-1.2,l=a0(r),f=wt(r);for(let u=0;u<a.count&&oa.length<14;u+=11){const C=a.getX(u),w=a.getY(u),P=a.getZ(u);if(s.getY(u)<.6||w<4.5||E(u,41)<.5)continue;const A=o.KNOLL[0]+C*l+P*f,D=o.KNOLL[1]-C*f+P*l;oa.some(O=>Yt(O.x-A,O.z-D)<2)||oa.push({x:A,z:D,y:n+w-.15,s:.4+.4*E(u,43),yaw:E(u,44)*Jt})}const m=it();m.add(e,null,(u,C,w,P,A)=>{const D=s.getY(A),O=s.getX(A)+s.getZ(A),R=N(C*.35+3,P*.35+w*.2,3);u.copy(Ge[0]).lerp(Ge[1],W(R*1.4)),E(A,3)<.25&&u.lerp(Ge[4],.45),O>.6&&u.lerp(Ge[2],.35),u.lerp(Ge[6],.35*b(.55,.85,z(C*.9+4,w*.22)));const K=b(.4,.78,D)*b(1.5,6.5,w);u.lerp(E(A,9)<.5?Ge[3]:Ge[5],K*.85),u.multiplyScalar(.9+.18*E(A,5))},St(.88,.04,0,F.rock));const v=ea(m.build(),"cliff-knoll",!0);v.position.set(o.KNOLL[0],n,o.KNOLL[1]),v.rotation.y=r}await S();{const e=xt(new t.SphereGeometry(1,24,16),.32,2.7,1,.72,.9,.5);Po(e,o0,"cliff-boulders",(n,l,f)=>{l.compose(rt.set(n.x,b0(n.x,n.z)+.18*n.s,n.z),nt.setFromEuler(dt.set(.1*wt(n.seed),n.yaw,.08*a0(n.seed),"YXZ")),mt.set(n.s*1.1,n.s*.85,n.s)),f.copy(i("#8f8a7c")).lerp(Ge[4],.3*(n.seed%1)).multiplyScalar(.95+.1*wt(n.seed*7))},!0);const a=new t.IcosahedronGeometry(1,1),s=a.attributes.position;for(let n=0;n<s.count;n++){const l=s.getX(n),f=s.getY(n),m=s.getZ(n),v=.75+.5*at(l*2+3,f*2,m*2-1);s.setXYZ(n,l*v,f*v*.7,m*v)}a.computeVertexNormals();const r=io.slice(0,V0.scree+40);Po(a,r,"cliff-scree",(n,l,f)=>{l.compose(rt.set(n.x,n.y,n.z),nt.setFromEuler(dt.set(n.tilt*.6,n.yaw,(n.tilt-.5)*.5,"YXZ")),mt.set(n.s*1.2,n.s,n.s*.9)),n.c<.5?f.copy(i(o.PAL.chalk)).multiplyScalar(.9+.2*n.c):n.c<.78?f.copy(i(o.PAL.flint)).multiplyScalar(1.1):f.copy(i(o.PAL_ROCK[3])),n.y<.6&&f.lerp(i(o.PAL_CLIFF[2]),.5)})}await S();{const e=c.random(141),a=it(),s=[];for(let n=0;n<6;n++){const l=e()*Jt,f=.42*Ga(e()),m=M(.4,.68,e());s.push([a0(l)*f,M(.28,.55,e()),wt(l)*f,m]);const v=xt(new t.SphereGeometry(1,10,7),.22,e()*40,m,m*.85,m,1.4);a.add(v,x(s[n][0],s[n][1],s[n][2]),(u,C,w,P,A,D)=>{u.copy(i(o.PAL.vegB)).lerp(i(o.PAL.vegA),W(.3+D.y*.7+.25*(E(A,n)-.5)))},St(.8,.05,.25,F.leaf))}for(let n=0;n<26;n++){const l=s[n%6],f=e()*Jt,m=M(-.2,1.2,e()),v=l[0]+a0(f)*a0(m)*l[3]*.95,u=l[1]+wt(m)*l[3]*.85,C=l[2]+wt(f)*a0(m)*l[3]*.95;a.add(new t.OctahedronGeometry(M(.03,.05,e()),0),x(v,u,C,e(),e(),0),i(e()<.7?"#e0b03a":"#d89a2c"),St(.6,.05,.45,F.plain))}for(const n of Vt)n.y=b0(n.x,n.z);const r=Vt.concat(oa);Po(a.build(),r,"cliff-gorse",(n,l,f)=>{l.compose(rt.set(n.x,n.y-.08,n.z),nt.setFromEuler(dt.set(0,n.yaw,0)),mt.set(n.s,n.s*.9,n.s)),f.setRGB(1,1,1).multiplyScalar(.9+.2*(n.yaw*7%1))},!0)}{const e=c.random(151),a=[];for(let r=0;r<y.path.length-1&&a.length<420;r++){const n=y.path[r],l=y.path[r+1];if(Yt(n[0]-o.VIEW_XZ[0],n[1]-o.VIEW_XZ[1])>75)continue;const f=l[0]-n[0],m=l[1]-n[1],v=Yt(f,m)||1;for(let u=0;u<4;u++){const C=e(),w=(e()-.5)*1.1,P=n[0]+f*C-m/v*w,A=n[1]+m*C+f/v*w;h(P,A)<.6||a.push({x:P,z:A,y:b0(P,A),s:M(.018,.075,r0(e(),2)),yaw:e()*Jt,c:e()})}}const s=new t.OctahedronGeometry(1,0);Po(s,a,"cliff-path-flints",(r,n,l)=>{n.compose(rt.set(r.x,r.y+r.s*.15,r.z),nt.setFromEuler(dt.set(.3,r.yaw,.2)),mt.set(r.s*1.3,r.s*.55,r.s)),l.copy(i(r.c<.55?o.PAL.flint:r.c<.85?"#cfc9ba":o.PAL.ochre))})}await S();const _s=(e,a,s,r,n)=>{const l=[],f=[],m=[];for(let u=0;u<=r;u++)for(let C=0;C<=n;C++){const w=u/r,P=C/n*Jt,A=P*s/Jt%1,D=wt(t0*A),O=e*w*(1-.05*D*w*w),R=a*(1-r0(w,1.7))-.06*e*D*D*w;l.push(a0(P)*O,R,wt(P)*O),f.push(w*w)}for(let u=0;u<r;u++)for(let C=0;C<n;C++){const w=u*(n+1)+C,P=w+1,A=w+n+1,D=A+1;m.push(w,A,P,P,A,D)}const v=new t.BufferGeometry;return v.setAttribute("position",new t.Float32BufferAttribute(l,3)),v.setIndex(m),ft(v),v.userData.flt=f,v},pn=(e,a,s,r,n,l,f,m)=>{const v=_s(a,s,r,7,r*6);v.userData.flt,e.add(v,f,n,l,(u,C,w)=>W(Yt(u,w)/a)**2);for(let u=0;u<r;u++){const C=u/r*Jt,w=[];for(let P=0;P<=4;P++){const A=P/4,D=a*A*.995;w.push(new t.Vector3(a0(C)*D,s*(1-r0(A,1.7))-.006,wt(C)*D).applyMatrix4(f))}for(let P=0;P<4;P++)bt(e,w[P].toArray(),w[P+1].toArray(),.0035,.0035,m,St(.4,.3,0,F.metal),0,4,!1)}};{const e=it(),a=St(.9,.04,0,F.stone),s=St(.7,.08,0,F.tile),r=St(.75,.05,0,F.wood),n=i0(k(o.HUT[0]-2.6,o.HUT[1]-2),k(o.HUT[0]+2.6,o.HUT[1]+2),k(o.HUT[0]-2.6,o.HUT[1]+2),k(o.HUT[0]+2.6,o.HUT[1]-2),k(o.HUT[0],o.HUT[1]))-.15,l=i("#c9c2b0"),f=i("#93583f"),m=i("#5b4a3a"),v=i("#4d5b52");e.add(new t.BoxGeometry(5,2.6,3.6,6,3,4),x(0,1.3,0),l,a);for(const R of[-1,1])for(const K of[-1,1])for(let q=0;q<9;q++){const $=q%2*.12;e.add(new t.BoxGeometry(.34+$,.14,.24+.12-$),x(R*(2.5-.15-$/2+.03),.12+q*.29,K*(1.8-.1+.03)),f.clone().multiplyScalar(.9+.2*E(q,R+K*3)),St(.85,.04,0,F.plain))}const u=new t.BufferGeometry;u.setAttribute("position",new t.Float32BufferAttribute([0,0,-1.8,0,0,1.8,0,1.45,0],3)),u.setIndex([0,1,2]),u.computeVertexNormals(),e.add(u.clone(),x(-2.5,2.6,0),l,a),e.add(u,x(2.5,2.6,0,0,t0,0),l,a);const C=Eo(1.45,1.8),w=Yt(1.45,1.8)+.35;for(const R of[-1,1])e.add(new t.BoxGeometry(5.5,.09,w,8,1,4),x(0,2.6+.72+.06,R*(.9+.02),-R*C,0,0),i("#8d5a45"),s);e.add(new t.CylinderGeometry(.11,.11,5.6,8,1),x(0,4.08,0,0,0,t0/2),i("#7a4b3a"),s),e.add(new t.BoxGeometry(.6,1.3,.55),x(1.7,3.9,.55),f,St(.85,.04,0,F.plain)),e.add(new t.BoxGeometry(.7,.1,.65),x(1.7,4.58,.55),i("#6b4a3a"),a),e.add(new t.BoxGeometry(.95,1.95,.08),x(-.6,.98,-1.83),v,r),e.add(new t.BoxGeometry(1.15,.1,.12),x(-.6,2,-1.85),m,r),e.add(new t.SphereGeometry(.035,6,4),x(-.25,1,-1.89),i("#2d2a26"),St(.4,.4,0,F.metal)),e.add(new t.BoxGeometry(.75,.7,.06),x(1.3,1.45,-1.82),i("#1d2224"),St(.15,.5,0,F.plain)),e.add(new t.BoxGeometry(.85,.08,.16),x(1.3,1.06,-1.86),i("#d0c9b8"),a);for(const R of[-1,1])e.add(new t.BoxGeometry(.4,.75,.05),x(1.3+R*.6,1.45,-1.86,0,R*.35,0),v,r);e.add(new t.BoxGeometry(1.3,.16,.5),x(-.6,.02,-2.05),i("#aaa596"),a);const P=.9,A=-3.4,D=k(o.BENCH[0],o.BENCH[1])-n;for(const R of[-.55,.55])e.add(new t.BoxGeometry(.16,.42+.3,.36),x(P+R,D+.2-.15,A),i("#a49e8f"),a);for(let R=0;R<3;R++)e.add(new t.BoxGeometry(1.5,.045,.13),x(P,D+.47,A-.15+R*.145,0,0,.004*(R-1)),i("#8b7b66").multiplyScalar(.9+.1*R),r);for(const R of[-.6,.6])e.add(new t.BoxGeometry(.05,.5,.05),x(P+R,D+.72,A+.2),i("#7d6e5c"),r);e.add(new t.BoxGeometry(1.5,.12,.04),x(P,D+.88,A+.22,.15,0,0),i("#8b7b66"),r);const O=ea(e.build(),"cliff-hut",!0);O.position.set(o.HUT[0],n,o.HUT[1]),O.rotation.y=o.HUT_YAW,O.updateMatrixWorld()}await S();let ka=null;{const e=it(),a=St(.7,.06,0,F.wood),s=i("#7a5a3c"),r=i("#5e4630"),n=(q,$,ot,ht=0)=>x(q,k(q,$)+ht,$,0,ot,0),l=(q,$,ot,ht,Gt,H=0)=>e.add($,q.clone().multiply(ot),ht,Gt,H),f=(q,$,ot,ht,Gt)=>{const H=new t.Vector3(...$).applyMatrix4(q),ut=new t.Vector3(...ot).applyMatrix4(q);bt(e,H.toArray(),ut.toArray(),ht,ht*.8,Gt,a,0,6,!1)},m=n(o.EASEL[0],o.EASEL[1],gt,-.02);for(const q of[-1,1])f(m,[q*.33,0,-.1],[q*.06,1.72,.02],.016,s);f(m,[0,0,.64],[0,1.68,.04],.015,r),f(m,[0,.86,.06],[0,1.62,-.03],.014,s),l(m,new t.BoxGeometry(.74,.03,.07),x(0,.97,.07),s,a),l(m,new t.BoxGeometry(.14,.04,.06),x(0,1.54,.05),r,a),l(m,new t.BoxGeometry(.03,.02,.5),x(0,.5,.27,.2,0,0),r,a);const v=x(0,1.25,.1,-.1,0,0);l(m,new t.BoxGeometry(.66,.53,.004),v.clone().multiply(x(0,0,-.012)),i("#b9ad92"),St(.95,.02,.1,F.cloth));for(const[q,$,ot,ht]of[[.66,.025,0,.252],[.66,.025,0,-.252],[.025,.53,.318,0],[.025,.53,-.318,0],[.02,.5,0,0]])l(m,new t.BoxGeometry(q,$,.02),v.clone().multiply(x(ot,ht,-.024)),i("#8a6f4f"),a);let u=null;try{const q=document.createElement("canvas");q.width=512,q.height=410;const $=q.getContext("2d"),ot=c.random(171);$.fillStyle="#b7ad96",$.fillRect(0,0,512,410);const ht=(Gt,H,ut,_t,d0,qt,L0,U0,q0=0,Me=.3)=>{for(let jt=0;jt<qt;jt++)$.save(),$.translate(M(H,ut,ot()),M(_t,d0,ot())),$.rotate(q0+(ot()-.5)*Me),$.globalAlpha=.55+.4*ot(),$.fillStyle=Gt[l0(ot()*Gt.length)],$.fillRect(-M(L0,U0,ot())/2,-1.6,M(L0,U0,ot()),M(2.2,4.5,ot())),$.restore()};ht([o.PAL.zenith,o.PAL.mid,"#6d93c4",o.PAL.horizon],0,512,0,180,900,10,26,-.4,.8),ht([o.PAL.cloudLit,o.PAL.cloudShade,"#e8ddd6"],40,470,30,150,260,8,18,-.2,1.6),ht([o.PAL.seaMid,o.PAL.seaNear,o.PAL.seaFar,o.PAL.seaShallow,"#7ab3a1"],0,330,186,330,900,12,30,0,.12),ht([o.PAL.foam],10,320,210,330,90,6,12,0,.2),ht(o.PAL_CLIFF.slice(0,3),205,250,210,330,260,4,10,1.5,.4),ht(o.PAL_MEADOW.concat(o.PAL_HEATH),230,512,200,300,700,5,12,-1.1,1),ht(o.PAL_HEATH.concat(o.PAL_MEADOW.slice(0,3)),120,512,300,400,600,5,14,-1.3,1.2),ht(o.PAL_ROCK,440,500,140,220,140,4,10,1.4,.5),$.globalAlpha=.9,$.fillStyle="#c2432e",$.beginPath(),$.ellipse(352,150,13,8,-.3,0,Jt),$.fill(),$.fillStyle="#e6dfd1",$.fillRect(347,160,9,34),$.fillStyle="#93b26f",$.fillRect(332,172,6,22),u=new t.CanvasTexture(q),u.colorSpace=t.SRGBColorSpace,u.anisotropy=4,X.push(u)}catch{u=null}if(u){const q=new t.PlaneGeometry(.64,.51),$=$0(t,c,{uniforms:Object.assign(Tt(),{uMap:{value:u}}),vertexShader:`varying vec2 vUv; varying vec3 vW; varying vec3 vN;
void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform sampler2D uMap; varying vec2 vUv; varying vec3 vW; varying vec3 vN;
void main() {
  vec3 alb = texture2D(uMap, vUv).rgb * 0.85;
  float impasto = cmNoise(vUv * vec2(260.0, 210.0));
  vec3 N = normalize(vN + vec3(impasto - 0.5) * 0.15);
  vec3 c = ltSurface(alb, N, vW, 1.0, 0.55, 0.12, 0.0);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vW)), 1.0);
`+ne+"}"});ka=Q0(q,$,"cliff-easel-study"),ka.matrixAutoUpdate=!1,ka.matrix.copy(m.clone().multiply(v))}const C=n(o.STOOL[0],o.STOOL[1],gt,-.02);for(const q of[-.17,.17])f(C,[q,0,-.18],[q,.455,.17],.013,s),f(C,[q,0,.18],[q,.455,-.17],.013,s);for(const q of[-.17,.17])f(C,[-.18,.455,q],[.18,.455,q],.012,r);l(C,new t.BoxGeometry(.36,.014,.33,4,1,4),x(0,.468,0),i("#7c5a3b"),St(.7,.12,0,F.cloth));const w=n(o.UMBRELLA[0],o.UMBRELLA[1],0,0),P=x(0,0,0,.12,0,.3),A=new t.Vector3(0,2.15,0).applyMatrix4(P),D=new t.Vector3(0,-.3,0).applyMatrix4(P);f(w,D.toArray(),A.toArray(),.016,i("#6b553f")),pn(e,.98,.3,8,i("#e3dccb"),St(.85,.04,.6,F.cloth),w.clone().multiply(x(A.x,A.y-.3,A.z,.12,0,.3)),i("#5a5249")),l(w,new t.SphereGeometry(.03,8,6),x(A.x,A.y+.01,A.z),i("#d9d2c2"),St(.6,.1,0,F.plain));const O=n(3.5,5.75,gt+.4,0);l(O,new t.BoxGeometry(.42,.075,.3),x(0,.04,0),s,a),l(O,new t.BoxGeometry(.42,.012,.3),x(0,.2,.17,-1.75,0,0),r,a);for(let q=0;q<9;q++)l(O,new t.CylinderGeometry(.009,.011,.1,6),x(-.17+q*.042,.088,-.05+.04*(q%2),t0/2,0,.2*(q%3-1)),i(["#d8d4c8","#c2432e","#dcb046","#4a7b94","#557cb6","#608154","#d58e9b","#7b5b90","#e6dfd1"][q]),St(.35,.35,0,F.metal));l(O,new t.CylinderGeometry(.16,.16,.006,20).scale(1.3,1,1),x(.08,.09,.03),i("#9c7a55"),a);const R=c.random(173);for(let q=0;q<14;q++){const $=q/14*Jt;l(O,new t.SphereGeometry(.012,6,4).scale(1,.4,1),x(.08+a0($)*.15,.095,.03+wt($)*.1),i(o.PAL_FLOWER.concat(o.PAL_SEA)[l0(R()*14)]),St(.3,.3,0,F.plain))}const K=n(2.45,5.85,.6,0);l(K,new t.CylinderGeometry(.2,.2,.01,22),x(0,.02,0,.08,0,.05),i("#d6c393"),St(.85,.05,.2,F.straw)),l(K,new t.CylinderGeometry(.105,.11,.09,18),x(.01,.07,0,.08,0,.05),i("#d6c393"),St(.85,.05,.2,F.straw)),l(K,new t.CylinderGeometry(.112,.112,.025,18,1,!0),x(.01,.045,0,.08,0,.05),i("#2e2c33"),St(.6,.1,0,F.cloth)),ea(e.build(),"cliff-painter",!0)}await S();const uo=(e,a,s)=>{const r=e/2,n=a/2,l=new t.BufferGeometry;l.setAttribute("position",new t.Float32BufferAttribute([-r,0,-n,r,0,-n,r,s,0,-r,s,0,-r,0,n,r,0,n,r,s,0,-r,s,0,-r,0,-n,-r,s,0,-r,0,n,r,0,-n,r,s,0,r,0,n],3)),l.setIndex([0,2,1,0,3,2,4,5,6,4,6,7,8,9,10,11,13,12]);const f=l.toNonIndexed();return l.dispose(),f.computeVertexNormals(),f};{const e=it(),a=St(.88,.05,0,F.stone),s=St(.55,.14,0,F.tile),r=St(.95,.02,.1,F.straw),n=St(.8,.04,0,F.wood),l=i("#525c6c"),f=i("#23272b"),m=i("#d0c8b4"),v=(A,D,O,R)=>{let K=1e9;for(const[q,$]of[[-1,-1],[1,-1],[-1,1],[1,1],[0,0]])K=i0(K,k(A+q*R,D+$*R));return x(A,K-.3,D,0,O,0)},u=(A,D,O,R,K)=>e.add(D,A.clone().multiply(O),R,K);{const A=y.coastIndexNear(330,-480),D=g.NX[A],O=g.NZ[A],R=g.X[A]+D*34,K=g.Z[A]+O*34,q=Eo(-D,-O)+t0/2,$=v(R,K,q,9);u($,new t.BoxGeometry(15,7,7.5),x(0,3.5,0),m,a),u($,uo(15.8,8.4,4.4),x(0,7,0),l,s),u($,new t.BoxGeometry(6,5.6,6),x(10.5,2.8,0),m,a),u($,uo(6.4,6.8,3.1),x(10.6,5.6,0),l,s),u($,new t.BoxGeometry(5.2,16,5.2),x(-10.1,8,0),m,a),u($,new t.BoxGeometry(5.7,.5,5.7),x(-10.1,16.1,0),i("#b3aa96"),a),u($,new t.ConeGeometry(3.9,9.5,4),x(-10.1,21.1,0,0,t0/4,0),l,s),u($,new t.BoxGeometry(.14,1.5,.14),x(-10.1,26.5,0),f,St(.4,.4,0,F.metal)),u($,new t.BoxGeometry(.8,.12,.12),x(-10.1,26.8,0),f,St(.4,.4,0,F.metal));for(let ot=0;ot<4;ot++)for(const ht of[-1,1])u($,new t.BoxGeometry(.9,6.8,.9),x(-5.6+ot*3.9,3,ht*4),i("#c4bba6"),a),u($,new t.BoxGeometry(1,2.8,.1),x(-3.7+ot*3.9-(ot===3?1.8:0),4,ht*3.78),f,St(.2,.4,0,F.plain));u($,new t.BoxGeometry(1.4,3.4,.1),x(-10.1,10.5,2.63),f,St(.2,.4,0,F.plain));for(let ot=0;ot<4;ot++){const ht=ot*t0/2,Gt=a0(ht)*2.62,H=wt(ht)*2.62,ut=-ht+t0/2;u($,new t.BoxGeometry(1.5,2.4,.12),x(-10.1+Gt,13.6,H,0,ut,0),f,St(.3,.2,0,F.plain));for(let _t=0;_t<3;_t++)u($,new t.BoxGeometry(1.5,.08,.3),x(-10.1+Gt*1.01,12.8+_t*.7,H*1.01,.5,ut,0),i("#4a4036"),St(.8,.04,0,F.wood));u($,new t.BoxGeometry(1.8,.22,.2),x(-10.1+Gt*1.02,15,H*1.02,0,ut,0),i("#bdb39c"),a)}for(const[ot,ht]of[[-1,-1],[1,-1],[-1,1],[1,1]])u($,new t.BoxGeometry(.9,6,.9),x(-10.1+ot*2.65,3,ht*2.65,0,t0/4,0),i("#c4bba6"),a);u($,new t.BoxGeometry(2.4,3.2,2.2),x(-13.7,1.6,0),m,a),u($,uo(2.4,2.8,1.4),x(-13.7,3.2,0,0,t0/2,0),l,s),u($,new t.BoxGeometry(.1,2.2,1.1),x(-14.92,1.1,0),f,St(.3,.2,0,F.wood)),u($,new t.BoxGeometry(3.2,3.8,3),x(-3,1.9,-5),m,a),u($,uo(3.2,3.4,1.6),x(-3,3.8,-5,0,t0/2,0),l,s);for(let ot=0;ot<4;ot++){const ht=ot*t0/2;u($,new t.BoxGeometry(ot%2?22:34,1.1,.5),x(a0(ht)*(ot%2?17:11),.55,wt(ht)*(ot%2?17:11),0,ot%2?t0/2:0,0),i("#bdb39c"),a)}for(const[ot,ht,Gt]of[[-15,8,1.1],[14,-8,.9],[-14,-9,1],[6,9.5,.8]])u($,new t.ConeGeometry(1.9*Gt,7*Gt,9),x(ot,3.4*Gt,ht),i("#2f3b2e"),St(.85,.03,.2,F.leaf))}const C=c.random(181),w=[];for(let A=0;w.length<6&&A<400;A++){const D=l0(M(y.coastIndexNear(-300,800),y.coastIndexNear(420,-640),C())),O=M(170,560,C()),R=g.X[D]+g.NX[D]*O,K=g.Z[D]+g.NZ[D]*O;h(R,K)<150||w.some(q=>Yt(q[0]-R,q[1]-K)<140)||w.push([R,K,C()*Jt,C()])}for(const[A,D,O,R]of w){const K=v(A,D,O,8);u(K,new t.BoxGeometry(10,4.2,6.2),x(0,2.1,0),m,St(.9,.03,0,F.plain));for(let q=0;q<9;q++)u(K,new t.BoxGeometry(.22,4,.05),x(-4.6+q*1.15,2.1,-3.13),i("#4a3a2e"),n);u(K,new t.BoxGeometry(10,.22,.05),x(0,2.2,-3.13),i("#4a3a2e"),n),u(K,uo(10.8,7.2,4),x(0,4.2,0),R<.5?i("#8a7a55"):i("#8d5a45"),R<.5?r:s),u(K,new t.BoxGeometry(.8,2.2,.8),x(3.4,6.6,.8),i("#93583f"),a),u(K,new t.BoxGeometry(15,5,8.5),x(4,2.5,14,0,.12,0),i("#9a8a72"),n),u(K,uo(15.6,9.2,4.4),x(4,5,14,0,.12,0),i("#5e6066"),s)}const P=ea(e.build(),"cliff-village");P.userData.noReflect=!0}await S();{const e=c.random(191),a=[],s=[92,136];for(let f=0;a.length<V0.hedges&&f<V0.hedges*12;f++){const m=l0(M(y.coastIndexNear(-420,1e3),y.coastIndexNear(560,-860),e())),v=M(110,900,r0(e(),1.4)),u=g.X[m]+g.NX[m]*v,C=g.Z[m]+g.NZ[m]*v;let w=.94*u-.34*C,P=.34*u+.94*C,A=w/s[0],D=P/s[1];const O=.5*((l0(D)*.618%1+1)%1);e()<.5?D=_e(D)+(e()-.5)*.02:A=_e(A+O)-O+(e()-.5)*.02,w=A*s[0],P=D*s[1];const R=.94*w+.34*P,K=-.34*w+.94*P;h(R,K)<108||Yt(R-o.VIEW_XZ[0],K-o.VIEW_XZ[1])>1500||a.push({x:R,z:K,y:b0(R,K),s:M(2.6,5.4,e()),yaw:e()*Jt,c:e(),sq:M(.7,1.1,e())})}const r=it();r.add(xt(new t.IcosahedronGeometry(1,1),.3,7.7,1,.82,1,.6),x(0,1.55,0),(f,m,v,u,C,w)=>{f.copy(i(o.PAL.vegB)).lerp(i(o.PAL.vegA),W(.35+(w.y-1.55)*.6+.2*E(C,3)))},St(.85,.03,.3,F.leaf)),r.add(new t.CylinderGeometry(.09,.14,1.2,5,1,!0),x(0,.55,0),i("#4a3d32"),St(.9,.02,0,F.wood));const n=r.build(),l=[[],[],[],[]];for(const f of a)l[(l0((Eo(f.z-o.VIEW_XZ[1],f.x-o.VIEW_XZ[0])+t0)/(t0/2))%4+4)%4].push(f);l.forEach((f,m)=>{if(!f.length)return;const v=Po(m?n.clone():n,f,"cliff-hedgerows-"+m,(u,C,w)=>{C.compose(rt.set(u.x,u.y-.2,u.z),nt.setFromEuler(dt.set(0,u.yaw,0)),mt.set(u.s,u.s*u.sq,u.s)),w.setRGB(1,1,1).multiplyScalar(.78+.35*u.c)});v.userData.noReflect=!0})}await S();const Ke=(e,a,s)=>{const r=[],n=[],l=e.length;for(let m=0;m<l;m++)for(let v=0;v<=a;v++){const u=v/a*Jt,[C,w]=e[m],[P,A,D]=s(u,w,C,m);r.push(P,D===void 0?w:D,A)}for(let m=0;m<l-1;m++)for(let v=0;v<a;v++){const u=m*(a+1)+v,C=u+1,w=u+a+1,P=w+1;n.push(u,C,w,C,P,w)}const f=new t.BufferGeometry;return f.setAttribute("position",new t.Float32BufferAttribute(r,3)),f.setIndex(n),ft(f)},$t=(e=.85,a=.3)=>St(e,.04,a,F.cloth),mo=St(.6,.08,.35,F.skin),po=i("#d9b49a"),To=e=>Et(0,wt(e)),Ps=()=>{const e=it(),a=i("#e4dcc3"),s=i("#d8cda6"),r=i("#b59563"),n=i("#3b2a20"),l=i("#4a3e34"),f=i("#efe9da"),m=i("#e6dfcf"),v=[[.375,.012],[.372,.05],[.362,.1],[.35,.16],[.336,.23],[.318,.31],[.298,.4],[.275,.49],[.25,.58],[.224,.67],[.2,.75],[.178,.83],[.16,.9],[.148,.95]],u=H=>{for(let ut=1;ut<v.length;ut++)if(H<=v[ut][1]){const _t=v[ut-1],d0=v[ut];return M(_t[0],d0[0],W((H-_t[1])/(d0[1]-_t[1])))}return v[v.length-1][0]},C=(H,ut)=>{const _t=r0(W(1-ut/.95),.8);return(.045*wt(H*13+.9*wt(H*3+1.1)+ut*2.2)+.018*wt(H*29+ut*5+.7)*_t)*_t},w=(H,ut)=>.14*b(.5,.86,ut)*(1-b(.88,.97,ut))*To(H)+.05*To(H)*(1-ut),P=[];e.add(Ke(v,72,(H,ut,_t)=>{const d0=C(H,ut),qt=_t*(1+d0);P.push(d0);const L0=ut<.02?ut+.008*wt(H*13):ut;return[a0(H)*qt,wt(H)*qt*.88+w(H,ut),L0]}),null,(H,ut,_t,d0,qt)=>H.copy(a).multiplyScalar(.9+1.6*(P[qt]||0)),$t(.85,.35),(H,ut)=>r0(W(1-ut/.95),1.5));for(const[H,ut]of[[.022,.085],[.12,.08],[.215,.075]]){const _t=[[u(H)+.016,H],[u(H+ut*.5)+.009,H+ut*.5],[u(H+ut)+.003,H+ut]],d0=[];e.add(Ke(_t,96,(qt,L0,U0,q0)=>{const Me=(q0===0?.02:q0===1?.008:.002)*wt(qt*41+H*30),jt=C(qt,L0);d0.push(jt+Me*2);const pe=(U0+Me)*(1+jt);return[a0(qt)*pe,wt(qt)*pe*.88+w(qt,L0),q0===0?L0-.006*P0(wt(qt*41+H*30)):L0]}),null,(qt,L0,U0,q0,Me)=>qt.copy(a).multiplyScalar(.92+1.4*(d0[Me]||0)),$t(.85,.4),(qt,L0)=>r0(W(1-L0/.95),1.4)*1.1)}const A=[[.3,.44],[.285,.51],[.27,.58],[.248,.66],[.225,.74],[.2,.8],[.18,.86],[.155,.95]],D=[];e.add(Ke(A,64,(H,ut,_t,d0)=>{const qt=.05*wt(H*9+.6*wt(H*2))*(1-ut)+.6*C(H,ut);D.push(qt);const L0=(_t+.018)*(1+qt),U0=.16*b(.5,.86,ut)*(1-b(.88,.97,ut))*To(H)+.04*To(H),q0=d0===0?ut+.06*wt(H*5)*wt(H*5)-.1*To(H):ut;return[a0(H)*L0,wt(H)*L0*.9+U0,q0]}),null,(H,ut,_t,d0,qt)=>H.copy(s).multiplyScalar(.9+1.5*(D[qt]||0)),$t(.8,.35),(H,ut)=>r0(W(1-ut/.95),1.3)*.8),e.add(new t.TorusGeometry(.15,.02,8,36).rotateX(t0/2).scale(1,1,.8),x(0,.95,.01),r,$t(.6,.1));for(const H of[-1,1])e.add(new t.SphereGeometry(.045,10,6).scale(1.3,.75,.45),x(H*.05,.955,.135,0,H*.5,H*.3),r,$t(.6,.2));for(const H of[-1,1])e.add(new t.BoxGeometry(.06,.32,.01,1,4,1),x(H*.04,.8,.17,.25,0,H*.12),r,$t(.6,.2),(ut,_t)=>W(.5-_t)*1.4);const O=[[.145,.93],[.135,.97],[.13,1],[.142,1.06],[.155,1.12],[.166,1.18],[.172,1.23],[.168,1.31],[.15,1.37],[.075,1.425],[.048,1.45]];e.add(Ke(O,40,(H,ut,_t)=>[a0(H)*_t,wt(H)*_t*.74+(ut>1.15&&ut<1.35?-.015*Et(0,-wt(H)):0),ut<.99?ut-.025*Et(0,-wt(H))*(1-P0(a0(H))):ut]),null,a,$t(.8,.25));for(let H=0;H<6;H++)e.add(new t.SphereGeometry(.006,5,3),x(0,1.04+H*.06,-.118-.008*wt(H)),i("#f2ede0"),St(.3,.3,0,F.plain));e.add(new t.CylinderGeometry(.052,.05,.06,18),x(0,1.455,0),f,$t(.7,.3)),e.add(Ke([[.058,1.478],[.068,1.49]],36,(H,ut,_t,d0)=>{const qt=_t+(d0?.006*wt(H*18):0);return[a0(H)*qt,wt(H)*qt,ut]}),null,f,$t(.7,.45)),bt(e,[0,1.43,0],[0,1.52,.005],.043,.04,po,mo,0,10,!1),e.add(new t.SphereGeometry(.1,24,16),x(0,1.6,0,0,0,0,.9,1.12,1),po,mo),e.add(new t.SphereGeometry(.104,20,12,0,Jt,0,t0*.62),x(0,1.612,.012,-.25,0,0,.94,1.1,1.04),n,St(.55,.15,.1,F.plain)),e.add(new t.SphereGeometry(.055,12,8),x(0,1.6,.1,0,0,0,1,.85,.8),n,St(.55,.15,.1,F.plain)),e.add(new t.CylinderGeometry(.15,.155,.012,32),x(0,1.69,-.015,-.22,0,0),l,St(.8,.05,.2,F.straw)),e.add(new t.CylinderGeometry(.078,.09,.075,24),x(0,1.73,0,-.22,0,0),l,St(.8,.05,.2,F.straw)),e.add(new t.CylinderGeometry(.092,.092,.025,24,1,!0),x(0,1.706,-.005,-.22,0,0),i("#b3413a"),$t(.5,.3)),e.add(new t.SphereGeometry(.03,8,6).scale(1.4,.7,.9),x(.07,1.72,.05,-.22,.4,0),i("#b3413a"),$t(.5,.3));for(const H of[-1,1])e.add(new t.BoxGeometry(.035,.26,.006,1,4,1),x(H*.03,1.57,.14,.5,0,H*.2),i("#b3413a"),$t(.5,.4),(ut,_t)=>W(.13-_t)*6);const R=[.165,1.355,0],K=[.215,1.12,-.07],q=[.11,1.27,-.2];bt(e,R,K,.046,.04,a,$t(.8,.3),0,12),bt(e,K,q,.04,.032,a,$t(.8,.3),0,12);const $=[-.165,1.355,0],ot=[-.215,1.1,.02],ht=[-.2,.86,-.07];bt(e,$,ot,.046,.04,a,$t(.8,.3),0,12),bt(e,ot,ht,.04,.032,a,$t(.8,.3),0,12);for(const H of[R,$])e.add(new t.SphereGeometry(.058,14,10).scale(1,.85,1),x(H[0]*1.02,H[1]-.01,H[2]),a,$t(.8,.3));const Gt=(H,ut)=>{const _t=new t.Vector3(ut[0]-H[0],ut[1]-H[1],ut[2]-H[2]).normalize(),d0=new t.Quaternion().setFromUnitVectors(yt,_t),qt=[ut[0]-_t.x*.03,ut[1]-_t.y*.03,ut[2]-_t.z*.03];e.add(new t.CylinderGeometry(.04,.036,.03,16,1,!0),new t.Matrix4().compose(new t.Vector3(...qt),d0,new t.Vector3(1,1,1)),f,$t(.7,.45))};return Gt(K,q),Gt(ot,ht),e.add(new t.SphereGeometry(.03,12,8),x(q[0],q[1]+.005,q[2],0,0,0,1,1.2,1),m,$t(.7,.2)),e.add(new t.SphereGeometry(.031,12,8),x(ht[0],ht[1]-.02,ht[2],0,0,0,1,1.25,1),m,$t(.7,.2)),e.add(new t.ConeGeometry(.045,.2,10,3,!0),x(ht[0]+.01,ht[1]-.12,ht[2]+.01,.15,0,.1),a,$t(.85,.35),.4),{geo:e.build(),hand:new t.Vector3(...q)}},Ts=()=>{const e=it(),a=i("#e5e3dc"),s=i("#7f9a5c"),r=i("#8a6a45"),n=i("#e0cf9a");e.add(Ke([[.2,.47],[.185,.55],[.16,.66],[.135,.76],[.12,.82]],28,(l,f,m)=>[a0(l)*m*(1+.04*wt(l*10)),wt(l)*m*.86]),null,a,$t(.85,.35),(l,f)=>r0(W((.82-f)/.35),1.4)),e.add(Ke([[.15,.66],[.135,.74],[.128,.82],[.14,.9],[.13,.95],[.06,.985],[.04,1]],26,(l,f,m)=>[a0(l)*m,wt(l)*m*.78]),null,s,$t(.85,.25),(l,f)=>f<.72?.4:0),e.add(new t.TorusGeometry(.135,.012,5,22).rotateX(t0/2),x(0,.745,0),i("#3e4f6d"),$t(.6,.2)),bt(e,[0,.98,0],[0,1.03,.004],.03,.028,po,mo,0,8,!1),e.add(new t.SphereGeometry(.085,18,12),x(0,1.09,0,0,0,0,.92,1.06,.98),po,mo),e.add(new t.SphereGeometry(.089,16,10,0,Jt,0,t0*.6),x(0,1.1,.012,-.3,0,0),r,St(.6,.12,.1,F.plain)),e.add(new t.CylinderGeometry(.2,.205,.012,28),x(0,1.155,0,-.08,0,.04),n,St(.85,.05,.3,F.straw),(l,f,m)=>W(Yt(l,m)/.2-.5)*.6),e.add(new t.CylinderGeometry(.085,.095,.07,20),x(0,1.19,0,-.08,0,.04),n,St(.85,.05,.3,F.straw)),e.add(new t.CylinderGeometry(.097,.097,.022,20,1,!0),x(0,1.168,0,-.08,0,.04),i("#3e4f6d"),$t(.5,.2));for(const l of[-1,1])e.add(new t.BoxGeometry(.028,.24,.005),x(l*.03,1.05,.2,.7,0,l*.15),i("#3e4f6d"),$t(.5,.4),(f,m)=>W(.12-m)*6);for(const l of[-1,1]){const f=[l*.12,.94,0],m=[l*.15,.78,-.02*l],v=[l*.13,.64,-.06];bt(e,f,m,.032,.028,s,$t(.85,.25)),bt(e,m,v,.028,.024,l>0?po:s,l>0?mo:$t(.85,.25)),e.add(new t.SphereGeometry(.022,8,6),x(v[0],v[1]-.01,v[2]),po,mo)}return e.build()},Gs=()=>{const e=it();return bt(e,[0,0,0],[0,-.26,-.01],.034,.028,i("#e8e2d8"),$t(.8,.2),0,8,!0),bt(e,[0,-.26,-.01],[0,-.47,0],.028,.024,i("#e8e2d8"),$t(.8,.2),0,8,!1),e.add(new t.SphereGeometry(.04,10,6),x(0,-.5,-.03,0,0,0,.8,.55,1.55),i("#2e2925"),St(.45,.25,0,F.plain)),e.build()},Rs=()=>{const e=it(),a=i("#c8452f"),s=i("#6a4a32"),r=i("#8b8579"),n=new t.TorusGeometry(.036,.009,6,14,t0*1.1);e.add(n,x(.036,-.01,0,0,0,t0*.95),s,St(.5,.2,0,F.wood)),bt(e,[0,-.01,0],[0,.99,0],.007,.0055,s,St(.5,.2,0,F.wood),0,6,!1),pn(e,.52,.17,8,a,St(.75,.05,.78,F.cloth),x(0,.79,0),r);for(let l=0;l<8;l++){const f=l/8*Jt;e.add(new t.SphereGeometry(.007,5,3),x(a0(f)*.52,.785-.005,wt(f)*.52),i("#e8e0cc"),St(.4,.2,0,F.plain))}return e.add(new t.ConeGeometry(.012,.07,8),x(0,1,0),i("#e8e0cc"),St(.4,.3,0,F.plain)),e.build()},vo=new t.Mesh(Ps().geo,fo),Ds=new t.Vector3(.11,1.27,-.2),aa=new t.Mesh(Ts(),fo),Is=Gs(),Es=[-1,1].map(e=>{const a=new t.Mesh(Is,fo);return a.position.set(e*.065,.52,0),a.name="cliff-child-leg",aa.add(a),a}),ze=new t.Mesh(Rs(),fo);vo.name="cliff-woman",aa.name="cliff-child",ze.name="cliff-parasol";for(const e of[vo,aa,ze])qe.n<11&&(e.userData.ltCaster=!0,qe.n++),B.add(e);await S();const vn=e=>{const a=[0];for(let s=1;s<e.length;s++)a.push(a[s-1]+Yt(e[s][0]-e[s-1][0],e[s][1]-e[s-1][1]));return{pts:e,cum:a,len:a[a.length-1]}},Os=(e,a)=>{const s=W(a)*e.len;let r=1;for(;r<e.pts.length-1&&e.cum[r]<s;)r++;const n=e.pts[r-1],l=e.pts[r],f=e.cum[r]-e.cum[r-1]||1,m=W((s-e.cum[r-1])/f);return[n[0]+(l[0]-n[0])*m,n[1]+(l[1]-n[1])*m]},Vs=vn(o.W_PATH_PTS),Hs=vn(o.C_PATH_PTS),Us=e=>e<0||e>o.STROLL_DUR?0:e<10.6?o.s5(e/10.6):e<14.5?1:1-o.s5((e-14.5)/8.6),O0={w:{mesh:vo,pl:Vs,x:o.WOMAN0[0],z:o.WOMAN0[1],yaw:o.WOMAN_YAW0,yaw0:o.WOMAN_YAW0,phase:0,stride:.62,bob:.011,swing:0},c:{mesh:aa,pl:Hs,x:o.CHILD0[0],z:o.CHILD0[1],yaw:o.CHILD_YAW0,yaw0:o.CHILD_YAW0,phase:1.3,stride:.44,bob:.02,swing:0}},qs=e=>{for(;e>t0;)e-=Jt;for(;e<-t0;)e+=Jt;return e};let oe=0;const hn=(e,a,s,r)=>{const[n,l]=Os(e.pl,a),f=n-e.x,m=l-e.z,v=Yt(f,m);e.x=n,e.z=l;const u=s>0?v/s>.08:!1,C=u?Eo(-f,-m):e.yaw0+(r?.18*wt(oe*.23)+.08*wt(oe*.61):.05*wt(oe*.17));e.yaw+=qs(C-e.yaw)*(1-Io(-s*(u?4:1.2))),e.phase+=v/e.stride*t0,e.swing+=((u?1:0)-e.swing)*(1-Io(-s*5));const w=e.bob*P0(wt(e.phase))*e.swing;if(e.mesh.position.set(n,k(n,l)-.02+w,l),e.mesh.rotation.set(0,e.yaw,(r?.02:.012)*wt(e.phase)*e.swing+.006*wt(oe*.8+(r?1:0)),"YXZ"),r)for(let P=0;P<2;P++)Es[P].rotation.x=.45*wt(e.phase)*e.swing*(P?1:-1)},xn=o.VIEW_GROUND,J0=new t.Vector3,na=new t.Vector3,Ks=new t.Quaternion().setFromUnitVectors(yt,new t.Vector3(-.28,1,.34).normalize()),wn=new t.Quaternion,sa=new t.Quaternion,yn=new t.Quaternion,gn=new t.Quaternion,bn=new t.Quaternion,$s=new t.Vector3(1,0,.4).normalize(),Zs=new t.Vector3(.6,.3,.75).normalize(),Xs=(e,a,s)=>{const r=e.length-1,n=T(a,0,1)*r,l=i0(r-1,l0(n)),f=n-l,m=e[Et(0,l-1)],v=e[l],u=e[l+1],C=e[i0(r,l+2)];for(let w=0;w<3;w++){const P=m[w],A=v[w],D=u[w],O=C[w];s[w]=.5*(2*A+(-P+D)*f+(2*P-5*A+4*D-O)*f*f+(-P+3*A-3*D+O)*f*f*f)}return s};let $e=null;const ca=[0,0,0],Go=[o.WOMAN0[0],xn+2.2,o.WOMAN0[1]],ho=[0,0,0];p.anchors.parasol=Go,p.anchors.strollers=ho;const js=()=>{vo.updateMatrixWorld(),J0.copy(Ds).applyMatrix4(vo.matrixWorld),wn.setFromAxisAngle($s,.07*wt(oe*2.3)+.04*wt(oe*3.7+1)+.12*(p.uniforms.uGust.value.y||0)*wt(oe*5.1)),bn.setFromAxisAngle(yt,.35*wt(oe*.37)+.15*wt(oe*1.1)),sa.copy(vo.quaternion).multiply(wn).multiply(Ks).multiply(bn);const e=oe-p.events.parasol;if(e>1.3&&e<14.3){if(!$e){const n=xn;$e=[[J0.x,J0.y,J0.z],[J0.x+1.2,J0.y+2.2,J0.z+2],[4.5,n+6.5,-8],[2,n+9.5,-1],[-8,n+8.5,-6],[-12,n+5.5,-16],[-5,n+4.6,-22],[0,0,0],[0,0,0]]}const a=$e.length;$e[a-2]=[J0.x+.4,J0.y+1.5,J0.z-.6],$e[a-1]=[J0.x,J0.y,J0.z];const s=o.s5((e-1.3)/13);Xs($e,s,ca),yn.setFromAxisAngle(Zs,3*Jt*s).multiply(sa);const r=b(0,.06,s)*(1-b(.88,1,s));gn.copy(sa).slerp(yn,r),ze.position.set(G(ca[0]),G(ca[1],33),G(ca[2])),ze.quaternion.copy(gn)}else $e=null,ze.position.copy(J0),ze.quaternion.copy(sa);na.set(0,.8,0).applyQuaternion(ze.quaternion),Go[0]=G(ze.position.x+na.x),Go[1]=G(ze.position.y+na.y,33),Go[2]=G(ze.position.z+na.z),p.anchors.parasol=Go},La={type:"circle",center:[o.WOMAN0[0],o.WOMAN0[1]],radius:.34},Wa={type:"circle",center:[o.CHILD0[0],o.CHILD0[1]],radius:.28},zn=e=>{const a=Us(oe-p.events.stroll);hn(O0.w,a,e,!1),hn(O0.c,a,e,!0),js(),ho[0]=(O0.w.x+O0.c.x)/2,ho[1]=k(O0.w.x,O0.w.z)+1.25,ho[2]=(O0.w.z+O0.c.z)/2,p.anchors.strollers=ho,La.center[0]=+O0.w.x.toFixed(3),La.center[1]=+O0.w.z.toFixed(3),Wa.center[0]=+O0.c.x.toFixed(3),Wa.center[1]=+O0.c.z.toFixed(3)},Ys=[{id:"stroll-to-edge",label:"随她们走到崖边",position:[-.4,32.81,-17.9],focus:()=>ho.slice(),run(){return p.events.stroll=p.state.clock,"撑伞的女士牵着孩子，沿着草坡走到崖边。风把裙摆吹向陆地，脚下三十米就是翻着白浪的海。"}}],Qs=e=>{const a=e&&e.player&&e.player.position,s=a&&a.length>=3?[Number(a[0]),Number(a[1]),Number(a[2])]:null;return s&&s.every(Number.isFinite)?s:null},Js=(e,a,s)=>e?[M(e[0],a[0],s),M(e[1],a[1],s),M(e[2],a[2],s)]:a,An=(e,a,s,r,n)=>l=>{const f=Qs(l);let m=0;return{hint:r,update(v){m+=Ve(v);const u=[e[0],e[1]+.006*wt(m*1.4),e[2]];return{eye:Js(f,u,o.s5(m/.9)),yaw:a,pitch:s}},exit(){return{feet:n}}}},Na=k(o.STOOL[0],o.STOOL[1]),Fa=k(o.BENCH[0],o.BENCH[1]),Sn=[-wt(o.HUT_YAW),-a0(o.HUT_YAW)],kn=["撑伞的女士朝你点点头：“风大，别走得太靠边。”","孩子指着海面：“那些帆船要去哪儿呀？”","她把伞往太阳那边侧了侧：“莫奈先生说，光一分钟就变一次。”","她们笑着说，明天还要来看潮水退下去的样子。"];let Ln=0;const Wn=[{id:"cliff-easel",label:"坐上画家的折凳",radius:1.9,position:[o.STOOL[0],+(Na+.6).toFixed(2),o.STOOL[1]],use:An([o.STOOL[0],Na+1.2,o.STOOL[1]-.05],o.VIEW_YAW,o.VIEW_PITCH*.9,"坐在莫奈的折凳上 · 眼前就是画里的那一眼 · F 起身",[+(o.STOOL[0]-.9).toFixed(2),+(o.STOOL[1]+.5).toFixed(2)])},{id:"cliff-strollers",label:"向撑伞的女士问好",radius:2.3,position:[o.WOMAN0[0],+(k(o.WOMAN0[0],o.WOMAN0[1])+1).toFixed(2),o.WOMAN0[1]],use(){const e=kn[Ln%kn.length];return Ln++,e}},{id:"cliff-bench",label:"在海关小屋前坐一会儿",radius:2,position:[+o.BENCH[0].toFixed(2),+(Fa+.6).toFixed(2),+o.BENCH[1].toFixed(2)],use:An([o.BENCH[0],Fa+1.15,o.BENCH[1]],o.HUT_YAW,-.08,"坐在海关小屋前的长椅上 · 看帆一点点移过海面 · F 起身",[+(o.BENCH[0]+Sn[0]*1.1).toFixed(2),+(o.BENCH[1]+Sn[1]*1.1).toFixed(2)])}],ra=[{type:"circle",center:[o.KNOLL[0],o.KNOLL[1]],radius:7},{type:"circle",center:[o.EASEL[0],o.EASEL[1]],radius:.42},{type:"circle",center:[o.STOOL[0],o.STOOL[1]],radius:.26,top:+(Na+.47).toFixed(2)},{type:"circle",center:[o.UMBRELLA[0],o.UMBRELLA[1]],radius:.14},La,Wa,{type:"circle",center:[o.BENCH[0],o.BENCH[1]],radius:.55,top:+(Fa+.5).toFixed(2)}];{const e=a0(o.HUT_YAW),a=-wt(o.HUT_YAW);for(const s of[-1.25,0,1.25])ra.push({type:"circle",center:[+(o.HUT[0]+e*s).toFixed(2),+(o.HUT[1]+a*s).toFixed(2)],radius:1.95})}for(const e of o0)ra.push({type:"circle",center:[+e.x.toFixed(2),+e.z.toFixed(2)],radius:+(e.s*.85).toFixed(2),top:+(e.y+e.s*.85).toFixed(2)});for(const e of Vt)ra.push({type:"circle",center:[+e.x.toFixed(2),+e.z.toFixed(2)],radius:+(e.s*.9).toFixed(2)});const tc=(e,a)=>{const s=k(G(Number(e)),G(Number(a)));return Number.isFinite(s)?s:o.SEABED_Y},ec=["崖顶的草有齐膝高，海风一阵阵推过来，草浪从崖边一路翻向内陆，穗头里夹着淡紫、麦秆黄和点点红罂粟","左边那道崖壁是层层白垩夹着黑色燧石带，上面挂满绿藻和锈色水痕，崖脚堆着崩落下来的白石块"];let Nn=1,Ca=!1;const oc=(e,a)=>{if(Ca)return;const s=Ve(a);oe=Number.isFinite(e)?e:oe+s,zn(s);const r=Wn[1].position;r[0]=+O0.w.x.toFixed(3),r[1]=+(k(O0.w.x,O0.w.z)+1).toFixed(3),r[2]=+O0.w.z.toFixed(3)};return zn(0),{group:B,heightAt:tc,actions:Ys,interactables:Wn,blockers:ra,hazards:[],details:ec,update:oc,setEntrance(e){Nn=W(Number.isFinite(e)?e:1)},setExploring(){},prepareExplore(){},get entranceValue(){return Nn},dispose(){Ca||(Ca=!0,nn(B,X))}}}const{sin:Zt,cos:f0,sqrt:ba,abs:So,min:zo,max:S0,floor:ve,hypot:K0,atan2:Te,log:Ao,PI:ao}=Math,e0=ao*2,A0={glint:.85,glintCap:1,sparkle:.2,skyCap:1.05,reflGain:.92,body:.9,wave:1,whitecap:1,foamLife:3.2,foamAlb:.72,surf:1,disp:1,tileRes:256,aniso:8,spray:2200,boats:[26,10],soar:10,flock:30},no=128,jo=11.3,On=2.9,Vn=2.3,Za=1.5,rn=1.6,Xa=1.2,ja=40,Ya=36,fa=4,Qa=512,ws=9;function Oo(c){const t=new Float32Array(1),o=new Int32Array(t.buffer);t[0]=c;const p=o[0],y=p>>16&32768,h=(p>>23&255)-112,g=p&8388607;return h<=0?y:h>=31?y|31743:y|h<<10|g>>13}const $r=(c,t)=>new c.Color(t),Ee=(c,t=0)=>Number.isFinite(c)?c:t,C0=(c,t,o)=>{const p=Math.min(1,Math.max(0,(o-c)/(t-c)));return p*p*(3-2*p)},Zr=c=>(c()+c()+c()-1.5)*2;function ys(c){const t=[-c.CREST_DIR[1],c.CREST_DIR[0]],o=t[1]<0?[-t[0],-t[1]]:t;return Te(o[1],o[0])}function Hn(c,t,o,p,y,h,g,k){const T=new Set,W=[],b=ba(2*h/o),M=g.reduce((E,z)=>E+z[1],0);let G=0;for(;W.length<o&&G++<6e3;){const E=W.length,z=p*Math.pow(y/p,(E+c())/o);let N=c()*M,B=g[0];for(const nt of g)if(N-=nt[1],N<=0){B=nt;break}const X=1-E/o,ct=B[0]+Zr(c)*B[2]*(.6+.8*X),_=e0/z,S=Math.round(f0(ct)*_*t/e0),i=Math.round(Zt(ct)*_*t/e0),L=S+","+i;if(S===0&&i===0||T.has(L))continue;T.add(L);const st=S*e0/t,at=i*e0/t,U=K0(st,at),F=e0/U,it=C0(k*.7,k*1.6,F)*(1-.35*C0(y*.7,y*1.2,F)),dt=b*(.7+.6*c())*it/U;W.push([st,at,dt,c()*e0])}for(;W.length<o;)W.push([e0/t,0,0,0]);let I=0;for(const E of W){const z=K0(E[0],E[1]);I+=(E[2]*z)**2/2}return{waves:W,slopeVar:I,lamMin:p,lamMax:y}}function Xr(c,t){const o=ys(c),p=Te(c.WIND_DIR[1],c.WIND_DIR[0]),y=Hn(t,no,ja,3,46,.0165,[[o,.55,.32],[p,.33,.42],[o+1.05,.12,.25]],3),h=Hn(t,jo,Ya,.17,2.9,.0125,[[p,.75,.6],[o,.25,.5]],.2),g=Math.min(2.6,.32/Math.max(.001,ba(y.slopeVar)));return{A:y,B:h,chop:g}}const jr=[[78,.3,6,.35],[57,.24,-11,.4],[44,.18,17,.45],[36,.12,-24,.5]];function Yr(c,t){const o=ys(c);return jr.map(([p,y,h,g])=>{const k=o+h*ao/180,T=e0/p;return{dx:f0(k),dz:Zt(k),k:T,amp:y,q:g,om:ba(9.81*T),ph:t()*e0}})}function Un(c,t,o,p){let y=0,h=0,g=0;for(const k of c){const T=k.k*(k.dx*t+k.dz*o)-k.om*p+k.ph;y+=k.amp*f0(T);const W=k.amp*k.k*Zt(T);h-=W*k.dx,g-=W*k.dz}return[y,h,g]}async function Qr(c,t){const o=Qa,p=new Uint8Array(o*o*4),y=_=>{const S=new Float32Array(_*_*3);for(let i=0;i<_*_;i++)S[i*3]=c(),S[i*3+1]=c(),S[i*3+2]=.55+.45*c();return S},h=11,g=27,k=62,T=17,W=8,b=y(h),M=y(g),G=y(k),I=y(T),E=new Float32Array(W*W);for(let _=0;_<W*W;_++)E[_]=c();const z=new Float32Array(W*2*W*2);for(let _=0;_<z.length;_++)z[_]=c();const N=[0,0],B=(_,S,i,L)=>{const st=_*i,at=S*i,U=ve(st),F=ve(at);let it=9,dt=9;for(let nt=-1;nt<=1;nt++)for(let mt=-1;mt<=1;mt++){const rt=U+mt,x=F+nt,yt=(rt%i+i)%i,bt=(x%i+i)%i,ft=(bt*i+yt)*3,xt=rt+L[ft]-st,Ct=x+L[ft+1]-at,zt=ba(xt*xt+Ct*Ct);zt<it?(dt=it,it=zt):zt<dt&&(dt=zt)}return N[0]=it,N[1]=dt,N},X=(_,S,i,L)=>{const st=_*i,at=S*i,U=ve(st),F=ve(at);let it=0;for(let dt=-1;dt<=1;dt++)for(let nt=-1;nt<=1;nt++){const mt=U+nt,rt=F+dt,x=(mt%i+i)%i,yt=(rt%i+i)%i,bt=(yt*i+x)*3,ft=K0(mt+L[bt]-st,rt+L[bt+1]-at),xt=L[bt+2]*.62;it=S0(it,1-C0(xt*.45,xt,ft))}return it},ct=(_,S,i,L)=>{const st=_*i,at=S*i,U=ve(st),F=ve(at),it=st-U,dt=at-F,nt=(x,yt)=>L[(yt%i+i)%i*i+(x%i+i)%i],mt=it*it*(3-2*it),rt=dt*dt*(3-2*dt);return(nt(U,F)*(1-mt)+nt(U+1,F)*mt)*(1-rt)+(nt(U,F+1)*(1-mt)+nt(U+1,F+1)*mt)*rt};for(let _=0;_<o;_++){const S=_/o;for(let i=0;i<o;i++){const L=i/o,st=(_*o+i)*4,at=ct(L,S,W,E)*.65+ct(L,S,W*2,z)*.35;B(L,S,h,b);const U=N[1]-N[0];B(L,S,g,M);const F=N[1]-N[0];B(L,S,T,I);const it=N[1]-N[0],dt=.05+.09*at,nt=.07+.08*at,mt=S0(1-C0(0,dt,U),.7*(1-C0(0,nt,F))),rt=X(L,S,k,G),x=1-C0(0,.06+.1*at,it);p[st]=Math.round(255*Math.min(1,mt*(.75+.25*rt))),p[st+1]=Math.round(255*rt),p[st+2]=Math.round(255*at),p[st+3]=Math.round(255*x)}(_&31)===31&&await t()}return p}const qn=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Jr=`
uniform vec4 uWtKA[${ja}];
uniform vec4 uWtAF;
uniform vec4 uWtFoamP;
uniform sampler2D uWtPrev;
varying vec2 vUv;
void main() {
  vec2 p = vUv * ${no.toFixed(1)};
  float h = 0.0;
  float sx = 0.0;
  float sz = 0.0;
  float jxx = 0.0;
  float jzz = 0.0;
  float jxz = 0.0;
  for (int i = 0; i < ${ja}; i++) {
    vec4 w = uWtKA[i];
    float k = max(length(w.xy), 1e-4);
    float om = sqrt(9.81 * k);
    float th = dot(w.xy, p) - om * uTime + w.w;
    float c = cos(th);
    float s = sin(th);
    h += w.z * c;
    sx -= w.z * w.x * s;
    sz -= w.z * w.y * s;
    float q = w.z * c / k;
    jxx += q * w.x * w.x;
    jzz += q * w.y * w.y;
    jxz += q * w.x * w.y;
  }
  // Gerstner Jacobian of the choppy displacement: J < threshold = the crest folds over and breaks
  float ch = uWtAF.x * (1.0 + 0.3 * cmGustK());
  float Jxx = 1.0 - ch * jxx;
  float Jzz = 1.0 - ch * jzz;
  float Jxz = -ch * jxz;
  float J = Jxx * Jzz - Jxz * Jxz;
  float born = 1.0 - smoothstep(uWtAF.y - 0.3, uWtAF.y, J);
  float old = texture(uWtPrev, vUv - uWtFoamP.xy).a;
  old = max(old * exp(-uWtAF.z * uWtAF.w) - uWtFoamP.z, 0.0);
  float f = clamp(max(born, old) + born * 0.08, 0.0, 1.0);
  vec4 o = vec4(0.5 + sx * ${(.5/Za).toFixed(5)}, 0.5 + sz * ${(.5/Za).toFixed(5)}, 0.5 + h * ${(.5/rn).toFixed(5)}, f);
  if (!(o.x == o.x) || !(o.y == o.y) || !(o.z == o.z) || !(o.w == o.w)) o = vec4(0.5, 0.5, 0.5, 0.0);
  gl_FragColor = clamp(o, 0.0, 1.0);
}
`,tl=`
uniform vec4 uWtKB[${Ya}];
varying vec2 vUv;
void main() {
  vec2 p = vUv * ${jo.toFixed(2)};
  float h = 0.0;
  float sx = 0.0;
  float sz = 0.0;
  float cv = 0.0;
  for (int i = 0; i < ${Ya}; i++) {
    vec4 w = uWtKB[i];
    float k2 = dot(w.xy, w.xy);
    float k = sqrt(max(k2, 1e-8));
    float om = sqrt(9.81 * k + 0.000074 * k2 * k);
    float th = dot(w.xy, p) - om * uTime + w.w;
    float c = cos(th);
    float s = sin(th);
    h += w.z * c;
    sx -= w.z * w.x * s;
    sz -= w.z * w.y * s;
    cv += w.z * k2 * c;
  }
  vec4 o = vec4(0.5 + sx * ${(.5/Xa).toFixed(5)}, 0.5 + sz * ${(.5/Xa).toFixed(5)}, 0.5 + h * 2.0, 0.5 + cv * 0.12);
  if (!(o.x == o.x) || !(o.y == o.y) || !(o.z == o.z) || !(o.w == o.w)) o = vec4(0.5);
  gl_FragColor = clamp(o, 0.0, 1.0);
}
`,Qo=`
uniform sampler2D uWtNear;
uniform vec4 uWtNearBox;
uniform sampler2D uWtFar;
uniform vec4 uWtFarBox;
uniform vec4 uWtSw[${fa}];
uniform vec4 uWtSwB[${fa}];
uniform vec4 uWtSurfP;
vec2 wtNearUv(vec2 xz) { return (xz - uWtNearBox.xy) * uWtNearBox.zw; }
float wtInNear(vec2 xz) {
  vec2 uv = wtNearUv(xz);
  vec2 e = min(uv, 1.0 - uv);
  return smoothstep(0.0, 0.03, min(e.x, e.y));
}
vec4 wtNearS(vec2 xz) { return texture(uWtNear, clamp(wtNearUv(xz), 0.0, 1.0)); }
float wtFarSdf(vec2 xz) { return texture(uWtFar, clamp((xz - uWtFarBox.xy) * uWtFarBox.zw, 0.0, 1.0)).r; }
float wtBedFromSdf(float d) {
  if (d > 0.0) return 30.0;
  float t = min(-d / 5.6, 1.0);
  float y = mix(29.3, -1.8, 1.0 - pow(1.0 - t, 2.4));
  if (-d > 5.6) y = -1.8 - (-d - 5.6) * 0.12;
  return max(y, -60.0);
}
// x = sdf, y = emergent rock distance, z = submerged rock distance, w = bed height
vec4 wtData(vec2 xz) {
  float k = wtInNear(xz);
  float fd = wtFarSdf(xz);
  vec4 far = vec4(fd, 12.0, 12.0, wtBedFromSdf(fd));
  if (k <= 0.0) return far;
  return mix(far, wtNearS(xz), k);
}
// analytic Gerstner swell: xy = horizontal displacement, z = height
vec3 wtSwellDisp(vec2 xz, float t) {
  vec3 o = vec3(0.0);
  for (int i = 0; i < ${fa}; i++) {
    vec4 a = uWtSw[i];
    vec4 b = uWtSwB[i];
    float th = a.z * dot(a.xy, xz) - b.x * t + b.y;
    o.xy -= b.z * a.w * a.xy * sin(th);
    o.z += a.w * cos(th);
  }
  return o;
}
// slope of the swell surface (dh/dx, dh/dz), z = crest sum
vec3 wtSwellSlope(vec2 xz, float t) {
  vec3 o = vec3(0.0);
  for (int i = 0; i < ${fa}; i++) {
    vec4 a = uWtSw[i];
    vec4 b = uWtSwB[i];
    float th = a.z * dot(a.xy, xz) - b.x * t + b.y;
    float s = a.w * a.z * sin(th);
    o.xy -= s * a.xy;
    o.z += a.w * a.z * cos(th);
  }
  return o;
}
// metres seaward of the still-water line at the cliff foot
float wtShoreS(float sdf) { return max(-sdf - 3.7, 0.0); }
// shoaling surf: phase of the breakers running in to the cliff foot (sea, rocks and spray share it)
// s = metres seaward of the water line; fract phase, 0 = the bore front, grows seaward
float wtSurfPhase(vec2 xz, float s, float t) {
  float n = cmNoise(xz * 0.045 + 3.7) * 1.6 + cmNoise(xz * 0.13 - 1.1) * 0.35;
  return fract(s * uWtSurfP.y + t * uWtSurfP.x + n);
}
// breaker profile: steep bore front at ph = 0, long trough; continuous across the wrap
float wtBoreProf(float ph) { return smoothstep(0.0, 0.035, ph) * exp(-ph * 5.0) - 0.25; }
// where the surf is: grows as the bed shoals, strongest in the last ~14 m before the wall
float wtSurfZone(vec2 xz, float s) {
  float along = 0.55 + 0.45 * cmNoise(xz * 0.09 + 11.0);
  return (1.0 - smoothstep(10.0, 34.0, s)) * along;
}
float wtDepthAtt(float depth) { return mix(0.32, 1.0, smoothstep(0.4, 6.5, depth)); }
`,el=Qo+`
attribute float aSkirt;
uniform sampler2D uWtTileA;
uniform vec4 uWtTA;
uniform vec4 uWtDisp;
varying vec3 vWtPos;
varying vec4 vWtAux;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vec2 xz = w.xz;
  float dc = length(xz - cameraPosition.xz);
  vec4 dat = wtData(xz);
  float depth = max(-dat.w, 0.0);
  float att = wtDepthAtt(depth) * (1.0 - smoothstep(650.0, 1300.0, dc)) * uWtDisp.x;
  if (dat.x > -3.0) att *= 0.25;
  vec3 sw = wtSwellDisp(xz, uTime);
  float sp = max(0.05, dc * 0.03);
  float lod = log2(max(sp * uWtTA.w, 1.0));
  vec4 tl = textureLod(uWtTileA, xz * uWtTA.x, lod);
  float th = (tl.b - 0.5) * ${(2*rn).toFixed(3)} * uWtTA.z;
  float h = (sw.z + th) * att;
  // shoaling breakers: the bore lifts the water as it runs in and surges up the wall
  float br = 0.0;
  float s = wtShoreS(dat.x);
  if (s < 40.0 && dat.x > -80.0 && dc < 700.0) {
    float ph = wtSurfPhase(xz, s, uTime);
    float prof = smoothstep(0.0, 0.08, ph) * exp(-ph * 4.5) - 0.24;
    float grow = mix(0.1, 0.38, 1.0 - smoothstep(1.0, 30.0, s));
    br = prof * wtSurfZone(xz, s) * grow * uWtDisp.x;
    h += br;
  }
  w.xz += sw.xy * att;
  w.y += h;
  if (aSkirt > 0.5) w.y = max(cameraPosition.y - 0.6, 0.0);
  vWtPos = w.xyz;
  vWtAux = vec4(depth, att, h, br);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,ol=Qo+`
uniform sampler2D uWtTileA;
uniform sampler2D uWtTileB;
uniform sampler2D uWtLace;
uniform vec4 uWtTA;
uniform vec4 uWtTB;
uniform vec4 uWtRotAB;
uniform vec4 uWtVarA;
uniform vec4 uWtVarB;
uniform vec4 uWtWave;
uniform vec3 uWtEmer;
uniform vec3 uWtBlue;
uniform vec3 uWtLav;
uniform vec3 uWtGreen;
uniform vec3 uWtMilk;
uniform vec3 uWtScat;
uniform vec3 uWtAtt;
uniform vec3 uWtSand;
uniform vec3 uWtChalkBed;
uniform vec3 uWtWeed;
uniform vec3 uWtReef;
uniform vec3 uWtFoamC;
uniform vec3 uWtCliffA;
uniform vec3 uWtCliffB;
uniform vec3 uWtCliffW;
uniform vec3 uWtCliffG;
uniform vec4 uWtSpec;
uniform vec4 uWtMisc;
uniform float uWtStir;
varying vec3 vWtPos;
varying vec4 vWtAux;
float wtLum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 wtCapL(vec3 c, float cap) { float l = wtLum(c); return c * min(1.0, cap / max(l, 1e-4)); }
vec2 wtRot(vec2 v, vec2 cs) { return vec2(cs.x * v.x - cs.y * v.y, cs.y * v.x + cs.x * v.y); }
vec2 wtRotInv(vec2 v, vec2 cs) { return vec2(cs.x * v.x + cs.y * v.y, -cs.y * v.x + cs.x * v.y); }
// A tile: xy = slope, z = height, w = persistent foam
vec4 wtTileA(vec2 uv) {
  vec4 t = texture(uWtTileA, uv);
  return vec4((t.xy - 0.5) * ${(2*Za).toFixed(3)}, (t.z - 0.5) * ${(2*rn).toFixed(3)}, t.w);
}
// B tile: xy = slope, z = height, w = crest curvature
vec4 wtTileB(vec2 uv) {
  vec4 t = texture(uWtTileB, uv);
  return vec4((t.xy - 0.5) * ${(2*Xa).toFixed(3)}, (t.z - 0.5) * 0.5, (t.w - 0.5) * 8.333);
}
// fraction of a saturation-range cascade lost to filtering at cutoff wavelength lamC
float wtLost(float lamC, float lnMin, float invSpan) { return clamp((log(max(lamC, 1e-3)) - lnMin) * invSpan, 0.0, 1.0); }
// reflected sky: capped, blurred towards the hemisphere average as the sea gets rougher
vec3 wtSkyR(vec3 R, float rough) {
  vec3 r = normalize(vec3(R.x, max(R.y, 0.0) + 0.012, R.z));
  vec3 c = ltSky(r);
  vec3 b = ltSkyBase(normalize(vec3(R.x, max(R.y, 0.0) + 0.12 + rough * 0.9, R.z)));
  c = mix(c, b, clamp(rough * 1.8, 0.0, 0.65));
  return wtCapL(c, uWtSpec.w);
}
float wtHash(vec2 p) { return cmHash12(p); }
// height-field march of the reflected ray against the baked terrain (cove walls, promontory, knoll lips)
// rgb = wall radiance, a = hit weight
vec4 wtWallRefl(vec3 P, vec3 R) {
  if (R.y <= 0.002 || wtInNear(P.xz) <= 0.0) return vec4(0.0);
  float tPrev = 0.0;
  float dPrev = P.y - wtNearS(P.xz).a;
  float t = 1.4;
  for (int i = 0; i < 7; i++) {
    vec3 Q = P + R * t;
    if (Q.y > 46.0) break;
    vec4 d = wtNearS(Q.xz);
    float dd = Q.y - d.a;
    if (dd < 0.0 && d.x > -9.0) {
      float th = mix(tPrev, t, clamp(dPrev / max(dPrev - dd, 1e-3), 0.0, 1.0));
      vec3 H = P + R * th;
      float s0 = wtNearS(H.xz).r;
      float gx = wtNearS(H.xz + vec2(0.9, 0.0)).r - s0;
      float gz = wtNearS(H.xz + vec2(0.0, 0.9)).r - s0;
      vec2 g = normalize(vec2(gx, gz) + 1e-4);
      vec3 Nw = normalize(vec3(-g.x, 0.22, -g.y));
      float top = smoothstep(26.5, 29.5, H.y);
      float band = cmNoise(vec2(H.y * 0.55, dot(H.xz, vec2(0.7, 0.7)) * 0.25));
      vec3 alb = mix(uWtCliffA, uWtCliffB, smoothstep(0.35, 0.75, band));
      alb = mix(alb, uWtCliffG, smoothstep(0.55, 0.8, cmNoise(H.xz * 0.3 + H.y * 0.2)) * 0.5);
      alb = mix(uWtCliffW, alb, smoothstep(0.5, 2.8, H.y));
      alb = mix(alb, uWtCliffG, top);
      vec3 Nn = normalize(mix(Nw, vec3(0.0, 1.0, 0.0), top));
      vec3 c = ltSurface(alb, Nn, H, 0.8, 0.9, 0.0, 0.0);
      return vec4(c, 1.0 - smoothstep(55.0, 85.0, th));
    }
    tPrev = t;
    dPrev = dd;
    t *= 1.75;
  }
  return vec4(0.0);
}
// sea-bed albedo: rippled sand in the cove, the chalk wave-cut platform with flint, wrack, reefs
vec3 wtBedAlb(vec2 xz, float sdf, float reef, vec2 cr) {
  float n1 = cmFbm(xz * 0.07 + 4.1);
  float n2 = cmNoise(xz * 0.55 - 2.3);
  float plat = smoothstep(-18.0, -6.0, sdf) * smoothstep(0.42, 0.6, n1 + 0.15 * n2);
  float rip = sin(dot(xz, cr) * 8.4 + n2 * 5.0 + cmNoise(xz * 0.21) * 7.0);
  vec3 c = uWtSand * (0.92 + 0.1 * rip * (1.0 - plat));
  c = mix(c, uWtChalkBed * (0.85 + 0.25 * n2), plat);
  float weed = smoothstep(0.55, 0.72, cmFbm(xz * 0.11 - 7.0) + 0.12 * n2) * smoothstep(-44.0, -8.0, sdf);
  c = mix(c, uWtWeed, weed * 0.85);
  float flint = smoothstep(0.7, 0.86, cmNoise(xz * 1.3 + 9.0)) * plat;
  c = mix(c, uWtWeed * 0.55, flint * 0.6);
  // reefs: kelp-dark tops, a lighter sandy ring round each
  float rk = 1.0 - smoothstep(-1.4, 0.4, reef);
  float ring = smoothstep(-0.2, 0.8, reef) * (1.0 - smoothstep(0.8, 3.0, reef));
  c = mix(c, uWtSand * 1.08, ring * 0.35);
  c = mix(c, uWtReef * (0.8 + 0.4 * n2), rk);
  return c;
}
// caustic web (two drifting ridged layers)
float wtCaustic(vec2 xz, float t) {
  vec2 p = xz * 0.62;
  float a = 1.0 - abs(cmNoise(p + vec2(t * 0.31, t * 0.17)) * 2.0 - 1.0);
  float b = 1.0 - abs(cmNoise(p * 1.37 - vec2(t * 0.23, -t * 0.29) + 5.2) * 2.0 - 1.0);
  return pow(a * b, 3.0) * 2.4;
}
// baked foam lace: r = lace network, g = bubble clumps, b = smooth patches, a = second lace net
vec4 wtLace(vec2 xz) { return texture(uWtLace, xz * ${(1/ws).toFixed(5)}); }
`,al=c=>{const t=[-c.CREST_DIR[1],c.CREST_DIR[0]];return ol+`
void main() {
  vec3 P = vWtPos;
  vec3 Vv = cameraPosition - P;
  float dist = max(length(Vv), 1e-3);
  vec3 V = Vv / dist;
  float dc = length(P.xz - cameraPosition.xz);
  vec4 dat = wtData(P.xz);
  float sdf = dat.x;
  float depth = max(-dat.w, 0.0);
  float datt = wtDepthAtt(depth);
  vec2 fwv = fwidth(P.xz);
  float fw = clamp(length(fwv), 1e-3, 80.0);
  float tileOn = uWtTA.z;
  float t = uTime;
  vec2 wd = uWind.xy;
  vec2 wq = vec2(dot(P.xz, wd), dot(P.xz, vec2(-wd.y, wd.x)));

  // ---- large-scale wind field: smooth slicks streaked along the wind, gust fronts, cat's paws
  float slick = cmFbm(wq * vec2(0.0024, 0.0085) + vec2(-t * 0.006, 0.0) + 3.0);
  float slickK = smoothstep(0.56, 0.7, slick);
  float gk = ltGust(P.xz);
  float paw = smoothstep(0.45, 0.8, cmNoise(P.xz * 0.018 - wd * t * 0.5 + 7.0)) * 0.35;
  float rgh = (1.0 - 0.62 * slickK) * (1.0 + 0.6 * gk + paw * (0.4 + cmGustK())) * mix(0.55, 1.0, datt) * uWtWave.x;
  float rA = mix(1.0, rgh, 0.45);

  // ---- slopes: analytic swell + cascade A (plus a rotated, stretched copy far away) + cascade B twice
  vec3 swS = wtSwellSlope(P.xz, t);
  vec2 csA = uWtRotAB.xy;
  vec2 csB = uWtRotAB.zw;
  vec4 a1 = wtTileA(P.xz * uWtTA.x);
  float farK = smoothstep(80.0, 260.0, dc);
  vec2 sA = a1.xy;
  float foamA = a1.w;
  // sampled in uniform control flow (mip-mapped: implicit derivatives must stay defined)
  vec4 a2 = wtTileA(wtRot(P.xz, csA) * uWtTA.y + vec2(0.37, 0.61));
  sA = mix(sA, sA * 0.72 + wtRotInv(a2.xy, csA) * 0.62, farK);
  foamA = mix(foamA, max(foamA * 0.8, a2.w * 0.7), farK);
  vec4 b1 = wtTileB(P.xz * uWtTB.x);
  vec4 b2 = wtTileB(wtRot(P.xz, csB) * uWtTB.y + vec2(0.21, 0.83));
  vec2 sB = b1.xy + wtRotInv(b2.xy, csB) * 0.6;
  vec2 slope = swS.xy + (sA * rA + sB * rgh) * tileOn;
  // slope variance the mip / anisotropic filter removed goes back into roughness (closed form for a
  // saturation-range spectrum), so the normal detail fades into a rougher sheen with distance, no moire
  float fwMin = min(fwv.x, fwv.y);
  float fwMax = max(fwv.x, fwv.y);
  float lamC = 2.5 * max(fwMin, fwMax * 0.16) + 1e-3;
  float lA = wtLost(lamC, uWtVarA.y, uWtVarA.z);
  float lB1 = wtLost(lamC, uWtVarB.y, uWtVarB.z);
  float lB2 = wtLost(lamC, uWtVarB.y + uWtVarB.w, uWtVarB.z);
  float svar = 0.0032 * rgh + uWtVarA.x * rA * rA * lA * (1.0 + 0.3 * farK) + uWtVarB.x * rgh * rgh * (lB1 + 0.36 * lB2);
  svar += (1.0 - tileOn) * 0.03;
  svar = clamp(svar, 0.0012, 0.12);
  float rough = sqrt(svar);
  vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));

  // ---- light at the surface: E = radiance of a white horizontal surface here (cloud shadow included)
  vec3 Ls = ltSunDir();
  vec3 E = ltSurface(vec3(1.0), vec3(0.0, 1.0, 0.0), P, 1.0, 1.0, 0.0, 0.0);
  float csh = ltCloudShadow(P);
  vec3 Esun = uLtSunCol * uLtLight.x * csh;

  // ---- Fresnel (Schlick, n = 1.333), capped at grazing for a rough sea
  float NV = max(dot(N, V), 1e-3);
  float F = 0.02 + 0.98 * pow(1.0 - NV, 5.0);
  F = min(F, mix(1.0, 0.45, clamp(svar * 20.0, 0.0, 1.0)));
  vec3 R0 = reflect(-V, N);
  float hide = 1.0 - smoothstep(-0.12, 0.0, R0.y);
  F *= 1.0 - 0.6 * hide;
  vec3 R = normalize(vec3(R0.x, abs(R0.y), R0.z));

  // ---- reflection: blurred, capped sky (clouds included), plus the cove walls near the cliff
  vec3 refl = wtSkyR(R, rough);
  if (dc < 360.0 && sdf > -75.0) {
    vec4 wr = wtWallRefl(P, R);
    refl = mix(refl, wr.rgb, wr.a * 0.92);
  }
  refl *= uWtMisc.x;

  // ---- water body: deep upwelling radiance in large emerald -> deep blue blocks, milky chalk water inshore
  float kd1 = smoothstep(60.0, 420.0, dc);
  float kd2 = smoothstep(420.0, 1250.0, dc);
  float blk = cmFbm(P.xz * 0.0042 + 2.0);
  float blk2 = cmFbm(P.xz * 0.0125 - 5.0);
  float deepK = clamp(kd1 * 0.55 + kd2 * 0.45 + (blk - 0.5) * 1.1 + smoothstep(8.0, 30.0, depth) * 0.25, 0.0, 1.0);
  vec3 deep = mix(uWtEmer, uWtBlue, deepK);
  deep = mix(deep, uWtLav, smoothstep(0.56, 0.76, blk2) * 0.32 * kd1);
  deep = mix(deep, uWtGreen, smoothstep(0.52, 0.74, cmFbm(P.xz * 0.02 + 9.0)) * 0.28 * (1.0 - kd2));
  float s = wtShoreS(sdf);
  float milk = (1.0 - smoothstep(4.0, 46.0, s)) * (0.55 + 0.45 * cmNoise(P.xz * 0.04 + t * 0.02));
  deep = mix(deep, uWtMilk, milk * 0.6);
  // wave crests are thinner: sunlight scattered through them glows green, strongest against the sun
  vec2 vh = normalize(-V.xz + 1e-4);
  vec2 lh = normalize(Ls.xz + 1e-4);
  float sss = clamp(vWtAux.z * 0.8 + 0.15, 0.0, 1.0) * (0.35 + 0.65 * pow(max(dot(vh, lh), 0.0), 2.0));
  vec3 Lw = deep * E * uWtMisc.y + uWtScat * E * (sss * 0.12 * uWtMisc.y);
  // ---- shallow water: the refracted ray finds the sea bed (sand ripples, chalk platform, wrack, reefs)
  vec3 under = Lw;
  if (depth < 26.0 && dc < 950.0) {
    vec3 Tr = refract(-V, N, 0.7519);
    float cosT = max(-Tr.y, 0.25);
    vec2 off = Tr.xz / cosT * depth;
    float ol = length(off);
    if (ol > 8.0) off *= 8.0 / ol;
    vec2 bxz = P.xz + off;
    vec4 d2 = wtData(bxz);
    float dep2 = clamp(-d2.w + vWtAux.z * 0.5, 0.0, 40.0);
    vec3 Tt = exp(-uWtAtt * dep2 * (1.0 + 1.0 / cosT));
    float caus = 1.0 + wtCaustic(bxz, t) * exp(-dep2 * 0.28) * csh;
    vec3 bedL = wtBedAlb(bxz, d2.x, d2.z, vec2(${t[0].toFixed(4)}, ${t[1].toFixed(4)})) * E * caus;
    under = bedL * Tt + Lw * (1.0 - Tt);
  }

  // ---- the sun: GGX on the total slope variance, sparse sparkles of unresolved facets, capped
  vec3 Hh = normalize(Ls + V);
  float NH = max(dot(N, Hh), 0.0);
  float NL = max(dot(N, Ls), 0.0);
  float VH = max(dot(V, Hh), 0.0);
  float aG2 = clamp(2.0 * svar, 0.0024, 0.25);
  float dd = NH * NH * (aG2 - 1.0) + 1.0;
  float D = aG2 / (3.14159 * dd * dd);
  float kg = sqrt(aG2) * 0.5;
  float G = (NL / (NL * (1.0 - kg) + kg)) * (NV / (NV * (1.0 - kg) + kg));
  float Fs = 0.02 + 0.98 * pow(1.0 - VH, 5.0);
  float spec = D * G * Fs / (4.0 * NV + 1e-3);
  vec3 glint = Esun * spec * uWtSpec.x;
  float a2w = aG2 * 3.0 + 0.02;
  float ddw = NH * NH * (a2w - 1.0) + 1.0;
  float Dw = a2w / (3.14159 * ddw * ddw);
  float crestK = smoothstep(0.0, 1.5, b1.w);
  float hs = wtHash(floor(P.xz * 2.3) + floor(t * 6.0) * vec2(17.13, 3.71));
  float spk = step(0.985 - 0.01 * crestK, hs) * Dw * Fs * (1.0 - smoothstep(0.12, 0.9, fw));
  glint += Esun * spk * uWtSpec.z;
  glint = wtCapL(glint, uWtSpec.y);

  // ---- foam: whitecaps (persistent Jacobian foam), wind-row streaks, surf at the cliff foot, backwash lace
  vec4 la = wtLace(P.xz + wd * t * 0.25);
  vec4 lb = wtLace(wtRot(P.xz, csB) * 3.1 - wd * t * 0.4);
  float lace = max(la.r, lb.a * 0.8);
  float bub = mix(la.g, lb.g, 0.5);
  float wcK = uWtWave.y * (0.7 + 0.6 * rgh) * mix(0.6, 1.0, datt);
  float wc = clamp(foamA * wcK, 0.0, 1.0) * tileOn;
  float streak = smoothstep(0.8, 0.95, cmNoise(wq * vec2(0.012, 0.3) + 4.0)) * (1.0 - slickK) * rgh;
  wc += streak * 0.3 * (1.0 - farK * 0.5);
  float surf = 0.0;
  if (s < 50.0 && sdf > -80.0) {
    float ph = wtSurfPhase(P.xz, s, t);
    float zone = wtSurfZone(P.xz, s);
    float roller = smoothstep(0.0, 0.012, ph) * exp(-ph * 22.0);
    float trail = smoothstep(0.0, 0.02, ph) * exp(-ph * 4.0);
    surf += (roller * 1.2 + trail * 0.55) * zone;
    float pulse = exp(-fract(t * uWtSurfP.x + cmNoise(P.xz * 0.045 + 3.7) * 1.6) * 2.6);
    surf += (1.0 - smoothstep(0.0, 4.5 + 2.0 * pulse, s)) * (0.45 + 0.55 * pulse);
    surf += lace * (1.0 - smoothstep(4.0, 38.0, s)) * (0.35 + 0.45 * exp(-ph * 2.0)) * 0.9;
    surf += (1.0 - smoothstep(0.0, 2.2 + pulse, dat.y)) * (0.45 + 0.55 * pulse);
    surf += (1.0 - smoothstep(0.6, 6.0, dat.y)) * lace * 0.6;
    surf += (1.0 - smoothstep(-1.6, 0.6, dat.z)) * pulse * 0.75;
  }
  vec2 cvc = vec2(${(c.COVE_C[0]-6).toFixed(2)}, ${(c.COVE_C[1]+2).toFixed(2)});
  surf += uWtStir * (1.0 - smoothstep(2.0, 16.0, length(P.xz - cvc))) * step(0.72, cmNoise(P.xz * 1.7 + t * 2.3));
  float cov = clamp(wc + surf * uWtMisc.w, 0.0, 1.0);
  float pat = mix(lace, max(lace, bub), cov) * (0.85 + 0.3 * la.b);
  float f = smoothstep(1.0 - cov, 1.0 - cov + 0.3, pat) * min(1.0, cov * 2.0);
  f = clamp(mix(f, cov * 0.6, smoothstep(0.35, 3.0, fw)), 0.0, 1.0);
  vec3 foamL = uWtFoamC * E * (0.86 + 0.14 * NL);

  vec3 col = under * (1.0 - F) + refl * F + glint * (1.0 - f);
  // the bubble cloud under fresh foam turns the water aquamarine
  col += uWtScat * E * (clamp(cov - f, 0.0, 1.0) * 0.08 * uWtMisc.y);
  col = mix(col, foamL, f);
  col = ltAerial(col, P);
  gl_FragColor = vec4(ltFinish(cmSafe(col)), 1.0);
`+ne+"}"},nl=`
attribute vec4 aRk;
varying vec3 vRkW;
varying vec3 vRkN;
varying vec4 vRk;
varying vec3 vRkL;
void main() {
  vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
  mat3 m = mat3(modelMatrix) * mat3(instanceMatrix);
  vRkN = normalize(m * normal);
  vRkW = w.xyz;
  vRk = aRk;
  vRkL = position;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,sl=Qo+`
uniform vec3 uRkChalk;
uniform vec3 uRkFlint;
uniform vec3 uRkWet;
uniform vec3 uRkWeed;
uniform vec3 uRkWrack;
uniform vec3 uWtUlva;
uniform vec3 uWtBarn;
varying vec3 vRkW;
varying vec3 vRkN;
varying vec4 vRk;
varying vec3 vRkL;
float rkN3(vec3 p) { return cmNoise(p.xz + p.y * 1.7) * 0.6 + cmNoise(p.zy * 2.1 + p.x) * 0.4; }
void main() {
  vec3 p = vRkL * 3.0 + vRk.y * 7.0;
  vec3 e = vec3(0.07, 0.0, 0.0);
  vec3 g = vec3(rkN3(p + e.xyy) - rkN3(p - e.xyy), rkN3(p + e.yxy) - rkN3(p - e.yxy), rkN3(p + e.yyx) - rkN3(p - e.yyx));
  vec3 N = normalize(vRkN + g * 2.2);
  float n = rkN3(p * 0.7);
  vec3 alb = mix(uRkChalk * (0.82 + 0.3 * n), uRkFlint * (0.8 + 0.4 * n), vRk.x);
  alb = mix(alb, uRkFlint * 0.85, smoothstep(0.62, 0.8, cmNoise(vRkW.xz * 2.7 + vRkW.y * 3.1)) * (1.0 - vRk.x) * 0.7);
  float ph = fract(uTime * uWtSurfP.x + cmNoise(vRkW.xz * 0.045 + 3.7) * 1.6);
  float pulse = exp(-ph * 2.6);
  float wl = 0.12 + 0.55 * pulse + 0.12 * cmNoise(vRkW.xz * 1.3 + uTime * 0.6);
  float y = vRkW.y + 0.2 * n;
  float wetTop = 1.15 + 0.5 * vRk.z;
  float wet = 1.0 - smoothstep(wetTop - 0.25, wetTop + 0.25, y);
  float weed = 1.0 - smoothstep(0.3, 0.8, vRkW.y + 0.3 * n);
  float ulva = smoothstep(0.1, 0.35, vRkW.y + 0.2 * n) * (1.0 - smoothstep(0.45, 0.85, vRkW.y + 0.25 * n)) * smoothstep(0.35, 0.6, cmNoise(vRkW.xz * 1.9 + 3.0));
  float barn = smoothstep(0.55, 0.95, y) * (1.0 - smoothstep(1.0, 1.5, y)) * step(0.8, cmNoise(vRkW.xz * 23.0 + vRkW.y * 19.0));
  vec3 wcol = mix(uRkWrack, uRkWeed, smoothstep(0.35, 0.65, cmNoise(vRkW.xz * 3.3)));
  alb = mix(alb, alb * 0.5 + uRkWet * 0.4, wet * 0.75);
  alb = mix(alb, uWtBarn, barn * 0.7);
  alb = mix(alb, uWtUlva, ulva * 0.7);
  alb = mix(alb, wcol, weed * 0.85);
  float film = (1.0 - smoothstep(wl - 0.05, wl + 0.08, vRkW.y)) * smoothstep(wl - 0.6, wl - 0.1, vRkW.y);
  float ao = 0.55 + 0.45 * smoothstep(-0.4, 0.8, N.y);
  vec3 c = ltSurface(alb, N, vRkW, ao, mix(0.85, 0.3, wet), mix(0.03, 0.4, wet), 0.0);
  c = mix(c, ltSurface(vec3(0.7), vec3(0.0, 1.0, 0.0), vRkW, 1.0, 1.0, 0.0, 0.0), film * 0.6);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vRkW)), 1.0);
`+ne+"}",cl=Qo+`
attribute vec4 aSp;
attribute vec4 aSpD;
uniform float uSpScale;
uniform float uSpOn;
varying float vSpA;
varying vec3 vSpW;
void main() {
  vec2 xz = aSp.xz;
  float ph = wtSurfPhase(xz, aSp.y, uTime);
  float seed = aSp.w;
  float age = ph / max(uWtSurfP.x, 0.01) - seed * 0.45;
  float life = 1.7 + 1.1 * fract(seed * 7.3);
  float k = age / life;
  float strength = smoothstep(0.25, 0.7, cmNoise(xz * 0.09 + 11.0) + 0.25 * cmNoise(xz * 0.5)) * uSpOn;
  vec3 dir = normalize(vec3(aSpD.x * 0.55, 1.0, aSpD.y * 0.55));
  float sp = aSpD.z * (0.6 + 0.8 * fract(seed * 13.1));
  float tt = max(age, 0.0);
  float drag = (1.0 - exp(-tt * 1.4)) / 1.4;
  vec3 p = vec3(xz.x, 0.15, xz.y) + dir * sp * drag + vec3(uWind.x, 0.0, uWind.y) * 1.6 * tt - vec3(0.0, 4.2 * tt * tt, 0.0);
  p.xz += vec2(fract(seed * 31.7) - 0.5, fract(seed * 17.9) - 0.5) * 1.2;
  p.y = max(p.y, 0.05);
  vec4 mv = viewMatrix * vec4(p, 1.0);
  float alive = step(0.0, age) * step(k, 1.0) * step(0.02, strength);
  vSpA = alive * strength * pow(clamp(1.0 - k, 0.0, 1.0), 1.6) * smoothstep(0.0, 0.08, k) * 0.5;
  vSpW = p;
  float size = aSpD.w * (0.3 + 1.6 * clamp(k, 0.0, 1.0));
  gl_PointSize = alive > 0.5 ? clamp(size * uSpScale / max(-mv.z, 0.5), 0.0, 48.0) : 0.0;
  gl_Position = projectionMatrix * mv;
  if (alive < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,rl=`
uniform vec3 uWtFoamC;
varying float vSpA;
varying vec3 vSpW;
void main() {
  vec2 q = gl_PointCoord - 0.5;
  float d = length(q);
  float a = (1.0 - smoothstep(0.12, 0.5, d)) * vSpA;
  if (a < 0.004) discard;
  vec3 c = uWtFoamC * ltSurface(vec3(1.0), vec3(0.0, 1.0, 0.0), vSpW, 1.0, 1.0, 0.0, 0.0);
  c = wtCapL2(c, 0.9);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vSpW)), clamp(a, 0.0, 1.0));
`+ne+"}",Kn=`
vec3 wtCapL2(vec3 c, float cap) { float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); return c * min(1.0, cap / max(l, 1e-4)); }
`,ll=Qo+`
attribute vec2 aWkUv;
attribute vec2 aWkI;
varying vec2 vWkUv;
varying vec3 vWkW;
varying vec2 vWkI;
void main() {
  vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
  // ride the analytic swell (same distance fade as the sea mesh), lifted clear of the wind-sea
  float fd = 1.0 - smoothstep(650.0, 1300.0, length(w.xz - cameraPosition.xz));
  w.y += wtSwellDisp(w.xz, uTime).z * fd + 0.22;
  vWkUv = aWkUv;
  vWkW = w.xyz;
  vWkI = aWkI;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,il=`
uniform sampler2D uWtLace;
uniform vec3 uWtFoamC;
varying vec2 vWkUv;
varying vec3 vWkW;
varying vec2 vWkI;
void main() {
  float u = abs(vWkUv.x * 2.0 - 1.0);
  float v = vWkUv.y;
  float arm = smoothstep(0.72, 0.94, u) * (1.0 - smoothstep(0.94, 1.0, u));
  float core = 1.0 - smoothstep(0.0, 0.28 + 0.25 * v, u);
  vec4 la = texture(uWtLace, vWkW.xz * ${(1.6/ws).toFixed(5)} + vWkI.y);
  float pat = mix(la.r, max(la.r, la.g), 0.6);
  float a = (arm * 0.55 + core * 0.9) * pat * pow(1.0 - v, 1.5) * smoothstep(0.0, 0.06, v) * vWkI.x;
  if (a < 0.01) discard;
  vec3 c = uWtFoamC * ltSurface(vec3(1.0), vec3(0.0, 1.0, 0.0), vWkW, 1.0, 1.0, 0.0, 0.0);
  c = wtCapL2(c, 0.85);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vWkW)), clamp(a * 0.75, 0.0, 1.0));
`+ne+"}",fl=`
attribute vec3 color;
attribute float aPart;
attribute vec3 aSl;
attribute vec4 aBt;
attribute vec4 aBs;
varying vec3 vBtW;
varying vec3 vBtN;
varying vec3 vBtC;
varying float vBtP;
void main() {
  vec3 p = position;
  vec3 n = normal;
  float sail = step(0.5, aPart) * step(aPart, 1.5);
  if (sail > 0.5) {
    float rigid = step(aSl.z, -0.5);
    float soft = 1.0 - rigid;
    float u = aSl.y * soft;
    float v = mix(aSl.z, aSl.y, rigid);
    float lee = aBs.y;
    float c = max(aSl.x - p.z, 0.0);
    float fill = 1.0 - 0.8 * aBs.z;
    float draft = (0.12 - 0.05 * v) * fill * (1.0 + 0.4 * cmGustK());
    p.x += soft * lee * draft * c * 4.0 * (1.0 - u) * (1.0 + 0.6 * (0.5 - u));
    p.x += soft * aBs.z * 0.12 * c * sin(uTime * 9.0 + u * 7.0 + v * 3.0 + aBt.z * 6.0) * u;
    float th = -lee * (aBs.x + 0.16 * v);
    float cs = cos(th);
    float sn = sin(th);
    vec3 q = vec3(p.x, p.y, p.z - aSl.x);
    p = vec3(q.x * cs + q.z * sn, q.y, -q.x * sn + q.z * cs + aSl.x);
    n = vec3(n.x * cs + n.z * sn, n.y, -n.x * sn + n.z * cs);
  }
  vec4 w = modelMatrix * instanceMatrix * vec4(p, 1.0);
  vBtN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * n);
  vBtW = w.xyz;
  vec3 sc = mix(vec3(1.0), aBt.xyw, sail);
  vBtC = color * sc;
  vBtP = aPart;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,ul=`
varying vec3 vBtW;
varying vec3 vBtN;
varying vec3 vBtC;
varying float vBtP;
void main() {
  vec3 N = normalize(vBtN);
  if (dot(N, cameraPosition - vBtW) < 0.0) N = -N;
  float sail = step(0.5, vBtP) * step(vBtP, 1.5);
  vec3 c = ltSurface(vBtC, N, vBtW, 0.9, mix(0.7, 0.95, sail), mix(0.08, 0.0, sail), sail * 0.5);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vBtW)), 1.0);
`+ne+"}",dl=`
attribute vec3 color;
attribute float aGw;
attribute vec4 aGl;
varying vec3 vGuW;
varying vec3 vGuN;
varying vec3 vGuC;
vec3 guRot(vec3 v, float a) { float c = cos(a), s = sin(a); return vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); }
vec3 guYaw(vec3 v, float a) { float c = cos(a), s = sin(a); return vec3(v.x * c + v.z * s, v.y, -v.x * s + v.z * c); }
void main() {
  vec3 p = position;
  vec3 n = normal;
  float side = p.x < 0.0 ? -1.0 : 1.0;
  if (aGw > 0.5 && aGw < 2.5) {
    float ph = aGl.x;
    float A = aGl.y;
    float gs = aGl.w;
    vec3 sh = vec3(0.05 * side, 0.02, 0.0);
    vec3 wr = vec3(0.31 * side, 0.02, 0.0);
    vec3 q = p;
    vec3 qn = n;
    if (aGw > 1.5) {
      float ramp = clamp((abs(position.x) - 0.31) / 0.12, 0.0, 1.0);
      float sweep = side * ramp * (0.34 * gs + A * 0.38 * (0.5 + 0.5 * cos(ph)));
      float th2 = side * (A * 0.95 * sin(ph - 0.7) - 0.3 * gs);
      q = guYaw(q - wr, sweep);
      qn = guYaw(qn, sweep);
      q = guRot(q, th2) + wr;
      qn = guRot(qn, th2);
    }
    float th = side * (0.08 + 0.14 * gs + A * sin(ph));
    q = guRot(q - sh, th) + sh;
    qn = guRot(qn, th);
    p = q;
    n = qn;
    float fo = aGl.z;
    p.x = mix(p.x, p.x * 0.16, fo);
    p.z -= fo * abs(position.x) * 0.62;
    p.y = mix(p.y, 0.045 + position.y * 0.3, fo);
  }
  if (aGw > 2.5) {
    float spread = 1.0 + 0.5 * aGl.w * (1.0 - aGl.z);
    p.x *= spread;
  }
  vec4 w = modelMatrix * instanceMatrix * vec4(p, 1.0);
  vGuN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * n);
  vGuW = w.xyz;
  vGuC = color;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,ml=`
varying vec3 vGuW;
varying vec3 vGuN;
varying vec3 vGuC;
void main() {
  vec3 N = normalize(vGuN);
  if (dot(N, cameraPosition - vGuW) < 0.0) N = -N;
  vec3 c = ltSurface(vGuC, N, vGuW, 0.92, 0.75, 0.04, 0.35);
  gl_FragColor = vec4(ltFinish(ltAerial(c, vGuW)), 1.0);
`+ne+"}";function gs(){const c=[],t=[],o=[],p=[],y=[],h=[0,0,0],g=(W,b,M,G,I=0,E=h,z=null)=>{c.push(...W,...b,...M);for(let N=0;N<3;N++)t.push(G[0],G[1],G[2]),o.push(I),p.push(E[N]),z?y.push(z[N][0],z[N][1],z[N][2]):y.push(0,0,0)};return{tri:g,quad:(W,b,M,G,I,E=0,z,N)=>{g(W,b,M,I,E,z?[z[0],z[1],z[2]]:h,N?[N[0],N[1],N[2]]:null),g(W,M,G,I,E,z?[z[0],z[2],z[3]]:h,N?[N[0],N[2],N[3]]:null)},done:(W,b,M)=>{const G=new W.BufferGeometry;return G.setAttribute("position",new W.Float32BufferAttribute(c,3)),G.setAttribute("color",new W.Float32BufferAttribute(t,3)),G.setAttribute(b||"aPart",new W.Float32BufferAttribute(b==="aGw"?p:o,1)),M&&G.setAttribute("aSl",new W.Float32BufferAttribute(y,3)),G.computeVertexNormals(),G.computeBoundingSphere(),G}}}const he=(c,t,o=1)=>{const p=new c.Color(t);return[p.r*o,p.g*o,p.b*o]};function pl(c,t){const o=gs(),p=t==="lugger"?10.5:9,y=t==="lugger"?3.3:2.9,h=.95,g=1.1,k=he(c,"#2b2a28"),T=he(c,"#6d5a43"),W=he(c,"#857560"),b=he(c,"#4f4134"),M=he(c,"#5a3a2a"),G=he(c,"#ddd6c8",.92),I=11,E=[];for(let _=0;_<I;_++){const S=_/(I-1),i=(S-.5)*p,L=i/(p/2),st=y/2*Math.pow(Math.max(0,1-Math.pow(Math.abs(L)*(L>0?1:.9),2)),L>0?.75:.4),at=h+.35*L*L+(L>0?.15*L:0),U=g*(1-.35*L*L);E.push([[0,-U,i],[st*.55,-U*.78,i],[st*.9,-.3,i],[st*.99,.08,i],[st,at*.55,i],[st*.96,at,i]])}for(const _ of[1,-1])for(let S=0;S<I-1;S++)for(let i=0;i<5;i++){const L=E[S][i],st=E[S][i+1],at=E[S+1][i+1],U=E[S+1][i],F=dt=>[dt[0]*_,dt[1],dt[2]],it=i>=4?T:i===2?M:k;_>0?o.quad(F(L),F(U),F(at),F(st),it):o.quad(F(L),F(st),F(at),F(U),it)}const z=E[0];for(let _=2;_<5;_++)o.quad([-z[_][0],z[_][1],z[_][2]],[-z[_+1][0],z[_+1][1],z[_+1][2]],[z[_+1][0],z[_+1][1],z[_+1][2]],[z[_][0],z[_][1],z[_][2]],k);for(let _=0;_<I-1;_++){const S=E[_][5],i=E[_+1][5];o.quad([-S[0],S[1]-.12,S[2]],[-i[0],i[1]-.12,i[2]],[i[0],i[1]-.12,i[2]],[S[0],S[1]-.12,S[2]],W)}const N=-p/2;o.quad([0,.7,N],[0,-.9,N-.05],[0,-.85,N-.75],[0,.6,N-.55],k);const B=(_,S,i,L,st,at,U,F=2,it=null,dt=null)=>{const nt=[L-_,st-S,at-i],mt=K0(...nt)||1,rt=nt.map(gt=>gt/mt),x=Math.abs(rt[1])>.9?[1,0,0]:[0,1,0];let yt=[rt[1]*x[2]-rt[2]*x[1],rt[2]*x[0]-rt[0]*x[2],rt[0]*x[1]-rt[1]*x[0]];const bt=K0(...yt)||1;yt=yt.map(gt=>gt/bt*U);const ft=[rt[1]*yt[2]-rt[2]*yt[1],rt[2]*yt[0]-rt[0]*yt[2],rt[0]*yt[1]-rt[1]*yt[0]],xt=gt=>[[gt[0]+yt[0],gt[1]+yt[1],gt[2]+yt[2]],[gt[0]+ft[0],gt[1]+ft[1],gt[2]+ft[2]],[gt[0]-yt[0],gt[1]-yt[1],gt[2]-yt[2]],[gt[0]-ft[0],gt[1]-ft[1],gt[2]-ft[2]]],Ct=xt([_,S,i]),zt=xt([L,st,at]);for(let gt=0;gt<4;gt++)o.quad(Ct[gt],Ct[(gt+1)%4],zt[(gt+1)%4],zt[gt],b,F,null,it?[it,it,dt,dt]:null)},X=(_,S)=>{const[i,L,st,at]=_,U=5,F=4,it=(mt,rt,x)=>mt.map((yt,bt)=>yt+(rt[bt]-yt)*x),dt=(mt,rt)=>it(it(i,at,mt),it(L,st,mt),rt),nt=(mt,rt)=>[i[2]+(L[2]-i[2])*rt,mt,rt];for(let mt=0;mt<U;mt++)for(let rt=0;rt<F;rt++){const x=mt/U,yt=(mt+1)/U,bt=rt/F,ft=(rt+1)/F;o.quad(dt(x,bt),dt(yt,bt),dt(yt,ft),dt(x,ft),S,1,null,[nt(x,bt),nt(yt,bt),nt(yt,ft),nt(x,ft)])}},ct=(_,S,i,L,st)=>B(_[0],_[1],_[2],S[0],S[1],S[2],.055,1,[i,L,-1],[i,st,-1]);return t==="lugger"?(B(0,.6,2.4,0,8.6,2.6,.08),B(0,.6,-1.4,0,7.6,-1.5,.07),X([[0,1.3,3.1],[0,7.4,3.3],[0,8.4,-.6],[0,1.4,-.4]],G),X([[0,1.2,-.9],[0,6.6,-.8],[0,7.3,-4.6],[0,1.3,-4.4]],G),ct([0,7.45,3.4],[0,8.45,-.7],3.3,1,1),B(0,1,-p/2+.2,0,1.2,-p/2-1.4,.05)):(B(0,.6,.9,0,10.2,.95,.08),B(0,1,p/2-.3,0,1.25,p/2+2,.05),X([[0,1.6,.9],[0,7.3,.95],[0,8.7,-3.5],[0,1.6,-4.5]],G),X([[0,7.5,.95],[0,10,.95],[0,10,.96],[0,8.6,-3.3]],G),X([[0,1.3,p/2+1.9],[0,8.6,1.05],[0,8.6,1.06],[0,1.4,2]],G),ct([0,1.5,.9],[0,1.5,-4.7],.9,0,0),ct([0,7.3,.95],[0,8.75,-3.6],.95,1,1)),o.done(c,null,!0)}function vl(c){const t=gs(),o=he(c,"#dcdad3",.92),p=he(c,"#9ea6ae"),y=he(c,"#222327"),h=he(c,"#cfa63c"),g=he(c,"#b8452e"),k=[[-.22,.02],[-.16,.05],[-.06,.072],[.04,.078],[.12,.066],[.17,.05],[.2,.045],[.235,.043],[.265,.03],[.285,.012]],T=8,W=(B,X,ct)=>{const _=ct/T*e0;return[f0(_)*X,Zt(_)*X*1.05+(B>.15?(B-.15)*.3:0),B]};for(let B=0;B<k.length-1;B++)for(let X=0;X<T;X++){const[ct,_]=k[B],[S,i]=k[B+1],L=ct<-.1&&Zt(X/T*e0)>.3?p:o;t.quad(W(ct,_,X),W(ct,_,X+1),W(S,i,X+1),W(S,i,X),L,0,[0,0,0,0])}const b=.285,M=.0405;for(let B=0;B<4;B++){const X=B/4*e0,ct=(B+1)/4*e0;t.tri([f0(X)*.012,M+Zt(X)*.01,b],[f0(ct)*.012,M+Zt(ct)*.01,b],[0,M-.008,b+.06],B===3?g:h,0,[0,0,0])}const G=[3,3,3];t.tri([-.05,.012,-.2],[.05,.012,-.2],[0,.014,-.36],o,0,G),t.tri([-.05,.012,-.2],[0,.014,-.36],[-.08,.014,-.34],o,0,G),t.tri([.05,.012,-.2],[.08,.014,-.34],[0,.014,-.36],o,0,G);const I=[[.05,.1,-.13],[.13,.102,-.135],[.22,.095,-.13],[.31,.085,-.12]],E=[[.31,.085,-.12],[.42,.06,-.115],[.53,.02,-.1],[.62,-.04,-.098],[.7,-.11,-.13]],z=B=>.014*(1-B/.75),N=(B,X,ct,_,S,i,L,st,at,U)=>{for(const F of[1,-1]){const it=.02+F*.003,dt=(gt,u0)=>it+z(gt)*(F>0?1-u0:.4*(1-u0)),nt=(B[1]-ct)/(B[1]-B[2]),mt=(B[1]-_)/(B[1]-B[2]),rt=(X[1]-S)/(X[1]-X[2]),x=(X[1]-i)/(X[1]-X[2]),yt=[B[0]*U,dt(B[0],nt),ct],bt=[B[0]*U,dt(B[0],mt),_],ft=[X[0]*U,dt(X[0],rt),S],xt=[X[0]*U,dt(X[0],x),i],Ct=F>0?st:at,zt=[L,L,L,L];U*F>0?t.quad(yt,ft,xt,bt,Ct,0,zt):t.quad(yt,bt,xt,ft,Ct,0,zt)}};for(const B of[1,-1]){for(let _=0;_<I.length-1;_++){const S=I[_],i=I[_+1],L=S[1]+(S[2]-S[1])*.84,st=i[1]+(i[2]-i[1])*.84;N(S,i,S[1],L,i[1],st,1,p,o,B),N(S,i,L,S[2],st,i[2],1,o,o,B)}for(let _=0;_<E.length-1;_++){const S=E[_],i=E[_+1],L=i[0]>.5;N(S,i,S[1],S[2],i[1],i[2],2,L?y:p,L?y:o,B)}const X=E[3],ct=E[4];t.tri([X[0]*B+.01*B,.026,-.06],[ct[0]*B-.02*B,.026,-.1],[X[0]*B+.03*B,.026,-.085],o,0,[2,2,2])}return t.done(c,"aGw")}function hl(c,t,o){const p=new c.IcosahedronGeometry(1,2),y=p.attributes.position,h=new Map,g=[],k=[];for(let M=0;M<y.count;M++){const G=y.getX(M),I=y.getY(M),E=y.getZ(M),z=`${G.toFixed(4)},${I.toFixed(4)},${E.toFixed(4)}`;let N=h.get(z);N===void 0&&(N=g.length/3,h.set(z,N),g.push(G,I,E)),k.push(N)}p.dispose();const T=o()*50,W=o()*50;for(let M=0;M<g.length;M+=3){let G=g[M],I=g[M+1],E=g[M+2];if(t===0){const N=S0(So(G),So(I)*1.25,So(E)),B=.55;G=G*(1-B)+G/N*B,I=I*(1-B)+I/N*B*.8,E=E*(1-B)+E/N*B,I+=.04*Zt(I*9+T)}const z=1+.22*(Math.sin(G*2.3+T)*Math.sin(E*2.1+W)+.5*Math.sin(I*4.1+G*3.3+W))*(t===0?.6:1);G*=z,E*=z,I*=z*(t===0?.75:.85),I<-.35&&(I=-.35+(I+.35)*.3),g[M]=G,g[M+1]=I,g[M+2]=E}const b=new c.BufferGeometry;return b.setAttribute("position",new c.Float32BufferAttribute(g,3)),b.setIndex(k),b.computeVertexNormals(),b.computeBoundingSphere(),b}function xl(c){const o=[],p=[],y=[];for(let g=0;g<=8;g++){const k=g/8,T=-4.5-40*k,W=1.3+.354*40*k;for(let b=0;b<=2;b++){const M=b/2;o.push((M*2-1)*W,0,T),p.push(M,k)}}for(let g=0;g<8;g++)for(let k=0;k<2;k++){const T=g*3+k,W=T+1,b=T+3,M=T+4;y.push(T,b,W,W,b,M)}const h=new c.BufferGeometry;return h.setAttribute("position",new c.Float32BufferAttribute(o,3)),h.setAttribute("aWkUv",new c.Float32BufferAttribute(p,2)),h.setIndex(y),h.computeBoundingSphere(),h}async function wl(c){const{THREE:t,layout:o,shared:p}=c,y=typeof c.yieldFrame=="function"?c.yieldFrame:async()=>{},h=await o.buildTerrain(y),g=new t.Group;g.name="cliff-water";const k=[],T=d=>$r(t,d),W=[];{const d=c.random(4401),Q=h.coastIndexNear(-46,74),V=h.coastIndexNear(70,-150),j=zo(Q,V),et=S0(Q,V);let tt=0;for(;W.length<64&&tt++<3e3;){const lt=ve(j+d()*(et-j)),Z=h.coast.NX[lt],J=h.coast.NZ[lt],Lt=d()<.18,Tt=Lt?9+d()*22:4.3+9*d()*d(),pt=(d()-.5)*3,Pt=h.coast.X[lt]-Z*Tt-J*pt,Mt=h.coast.Z[lt]-J*Tt+Z*pt,vt=h.sdf(Pt,Mt);if(!(vt<-4.2)||vt<-40||K0(Pt-o.VIEW_POS[0],Mt-o.VIEW_POS[2])>260&&d()<.6)continue;const Rt=h.H(Pt,Mt);if(Rt>-.5)continue;const x0=(Lt?.7:.6)+d()*d()*2,Ot=d()<(Lt?.45:.78),b0=Ot?.2+d()*(.4+x0*.6):-.25-d()*.9;W.push({x:Pt,z:Mt,r:x0,bed:Rt,top:b0,emergent:Ot,variant:d()<.6?0:1,sx:.8+d()*.6,sz:.8+d()*.6,yaw:d()*e0,seed:d()})}}await y();const b=h.fine,M=b.nx+1,G=b.nz+1,I=new Float32Array(M*G).fill(12),E=new Float32Array(M*G).fill(12);for(const d of W){const Q=d.r*S0(d.sx,d.sz)*.92,V=Q+9,j=d.emergent?I:E,et=S0(0,ve((d.x-V-b.x0)/b.cell)),tt=zo(b.nx,Math.ceil((d.x+V-b.x0)/b.cell)),lt=S0(0,ve((d.z-V-b.z0)/b.cell)),Z=zo(b.nz,Math.ceil((d.z+V-b.z0)/b.cell));for(let J=lt;J<=Z;J++)for(let Lt=et;Lt<=tt;Lt++){const Tt=J*M+Lt,pt=S0(-2,K0(b.x0+Lt*b.cell-d.x,b.z0+J*b.cell-d.z)-Q);pt<j[Tt]&&(j[Tt]=pt)}}await y();const z=new Uint16Array(M*G*4);for(let d=0;d<G;d++){const Q=b.z0+d*b.cell;for(let V=0;V<M;V++){const j=d*M+V,et=j*4,tt=b.d[j],lt=b.x0+V*b.cell,Z=Number.isFinite(tt)?o.clamp(tt,-60,60):-40;z[et]=Oo(Z),z[et+1]=Oo(I[j]),z[et+2]=Oo(E[j]),z[et+3]=Oo(o.clamp(Ee(Z<-45?o.heightFromD(lt,Q,Z):h.H(lt,Q),-2),-40,48))}(d&7)===7&&await y()}await y();const N=h.coarse,B=N.nx+1,X=N.nz+1,ct=new Uint16Array(B*X);for(let d=0;d<B*X;d++)ct[d]=Oo(Number.isFinite(N.d[d])?o.clamp(N.d[d],-260,260):-260);const _=new t.DataTexture(z,M,G,t.RGBAFormat,t.HalfFloatType),S=new t.DataTexture(ct,B,X,t.RedFormat,t.HalfFloatType);for(const d of[_,S])d.magFilter=t.LinearFilter,d.minFilter=t.LinearFilter,d.generateMipmaps=!1,d.wrapS=d.wrapT=t.ClampToEdgeWrapping,d.needsUpdate=!0,k.push(d);const i=new t.Vector4(b.x0-b.cell/2,b.z0-b.cell/2,1/(M*b.cell),1/(G*b.cell)),L=new t.Vector4(N.x0-N.cell/2,N.z0-N.cell/2,1/(B*N.cell),1/(X*N.cell));await y();const st=Xr(o,c.random(6101)),at=Yr(o,c.random(6102)),U=await Qr(c.random(6103),y),F=new t.DataTexture(U,Qa,Qa,t.RGBAFormat,t.UnsignedByteType);F.wrapS=F.wrapT=t.RepeatWrapping,F.magFilter=t.LinearFilter,F.minFilter=t.LinearMipmapLinearFilter,F.generateMipmaps=!0,F.anisotropy=A0.aniso,F.name="cliff-sea-lace",F.needsUpdate=!0,k.push(F),await y();const it=A0.tileRes,dt=d=>({type:d,format:t.RGBAFormat,wrapS:t.RepeatWrapping,wrapT:t.RepeatWrapping,magFilter:t.LinearFilter,minFilter:t.LinearMipmapLinearFilter,generateMipmaps:!0,depthBuffer:!1,stencilBuffer:!1}),nt=(d,Q)=>{const V=new t.WebGLRenderTarget(it,it,dt(d));return V.texture.name=Q,V.texture.anisotropy=A0.aniso,V};let mt=[nt(t.HalfFloatType,"cliff-sea-tileA0"),nt(t.HalfFloatType,"cliff-sea-tileA1")],rt=nt(t.HalfFloatType,"cliff-sea-tileB"),x=0;const yt={uTime:p.uniforms.uTime,uGust:p.uniforms.uGust,uWind:p.uniforms.uWind,uEntrance:p.uniforms.uEntrance,uExplore:p.uniforms.uExplore},bt=Object.assign({},yt,{uWtKA:{value:st.A.waves.map(d=>new t.Vector4(d[0],d[1],d[2],d[3]))},uWtAF:{value:new t.Vector4(st.chop,.64+(1-A0.whitecap)*.25,1/S0(.3,A0.foamLife),0)},uWtFoamP:{value:new t.Vector4(0,0,0,0)},uWtPrev:{value:mt[1].texture}}),ft=Object.assign({},yt,{uWtKB:{value:st.B.waves.map(d=>new t.Vector4(d[0],d[1],d[2],d[3]))}}),xt=new t.ShaderMaterial({uniforms:bt,vertexShader:qn,fragmentShader:wa+Jr,depthTest:!1,depthWrite:!1}),Ct=new t.ShaderMaterial({uniforms:ft,vertexShader:qn,fragmentShader:wa+tl,depthTest:!1,depthWrite:!1}),zt=new t.Scene,gt=new t.Mesh(new t.PlaneGeometry(2,2),xt);gt.frustumCulled=!1,zt.add(gt);const u0=new t.OrthographicCamera(-1,1,1,-1,0,1);k.push(gt.geometry,xt,Ct),await y();const Kt=1380,o0=1480,Vt=192,m0=(()=>{const d=[0];for(let tt=.9;tt<Kt;tt*=1.036)d.push(tt);d.push(Kt,o0);const Q=[0,0,0],V=[0],j=[];for(let tt=1;tt<d.length;tt++)for(let lt=0;lt<Vt;lt++){const Z=lt/Vt*e0+(tt&1)*ao/Vt;Q.push(f0(Z)*d[tt],0,Zt(Z)*d[tt]),V.push(tt===d.length-1?1:0)}for(let tt=0;tt<Vt;tt++)j.push(0,1+(tt+1)%Vt,1+tt);for(let tt=1;tt<d.length-1;tt++){const lt=1+(tt-1)*Vt,Z=1+tt*Vt;for(let J=0;J<Vt;J++){const Lt=(J+1)%Vt;j.push(lt+J,lt+Lt,Z+J,lt+Lt,Z+Lt,Z+J)}}const et=new t.BufferGeometry;return et.setAttribute("position",new t.Float32BufferAttribute(Q,3)),et.setAttribute("aSkirt",new t.Float32BufferAttribute(V,1)),et.setIndex(j),et.boundingSphere=new t.Sphere(new t.Vector3,o0),et})();await y();const w0=41*ao/180,H0=67*ao/180,Wt=st.A,At=st.B,Bt={uWtNear:{value:_},uWtNearBox:{value:i},uWtFar:{value:S},uWtFarBox:{value:L},uWtSw:{value:at.map(d=>new t.Vector4(d.dx,d.dz,d.k,d.amp))},uWtSwB:{value:at.map(d=>new t.Vector4(d.om,d.ph,d.q,0))},uWtSurfP:{value:new t.Vector4(1/5.6,1/9.5,0,0)},uWtTileA:{value:mt[0].texture},uWtTileB:{value:rt.texture},uWtLace:{value:F},uWtTA:{value:new t.Vector4(1/no,1/(no*Vn),0,it/no)},uWtTB:{value:new t.Vector4(1/jo,1/(jo*On),0,it/jo)},uWtRotAB:{value:new t.Vector4(f0(w0),Zt(w0),f0(H0),Zt(H0))},uWtVarA:{value:new t.Vector4(Wt.slopeVar,Ao(Wt.lamMin),1/Ao(Wt.lamMax/Wt.lamMin),Ao(Vn))},uWtVarB:{value:new t.Vector4(At.slopeVar,Ao(At.lamMin),1/Ao(At.lamMax/At.lamMin),Ao(On))},uWtWave:{value:new t.Vector4(A0.wave,A0.whitecap,0,0)},uWtDisp:{value:new t.Vector4(A0.disp,0,0,0)},uWtEmer:{value:T("#5e9c8b")},uWtBlue:{value:T("#6a84a6")},uWtLav:{value:T(o.PAL_SEA[1])},uWtGreen:{value:T(o.PAL_SEA[0])},uWtMilk:{value:T("#91b6a9")},uWtScat:{value:T("#6fb3a0")},uWtAtt:{value:new t.Vector3(.42,.085,.115)},uWtSand:{value:T("#c2b48e")},uWtChalkBed:{value:T("#b9bcae").multiplyScalar(.92)},uWtWeed:{value:T("#3f4a2a")},uWtReef:{value:T("#3c4530")},uWtFoamC:{value:T(o.PAL.foam).multiplyScalar(A0.foamAlb/.73)},uWtCliffA:{value:T(o.PAL_CLIFF[0])},uWtCliffB:{value:T("#5d5a4c")},uWtCliffW:{value:T(o.PAL.wet)},uWtCliffG:{value:T(o.PAL.vegA)},uWtSpec:{value:new t.Vector4(A0.glint,A0.glintCap,A0.sparkle,A0.skyCap)},uWtMisc:{value:new t.Vector4(A0.reflGain,A0.body,0,A0.surf)},uWtStir:{value:0}},p0=$0(t,c,{uniforms:Bt,vertexShader:el,fragmentShader:al(o)}),Ht=new t.Mesh(m0,p0);Ht.name="cliff-sea",Ht.frustumCulled=!1,Ht.renderOrder=-5,Ht.userData.noReflect=!0,Ht.position.set(o.VIEW_POS[0],o.WATER_Y,o.VIEW_POS[2]),g.add(Ht),await y();const W0=new t.Vector3(...o.VIEW_POS),y0=new t.Vector3;let v0=NaN,te=!1;const ke=bt.uWtFoamP.value,Le=bt.uWtAF.value,so=d=>{if(!d||typeof d.setRenderTarget!="function"||typeof d.render!="function")return;const Q=Ee(p.uniforms.uTime.value,0);if(Q===v0)return;const V=Number.isFinite(v0)?o.clamp(Q-v0,0,.1):0;if(v0=Q,!te){te=!0;const lt=d.extensions;if(!(lt&&typeof lt.has=="function"&&(lt.has("EXT_color_buffer_float")||lt.has("EXT_color_buffer_half_float")))){for(const J of mt)J.dispose();rt.dispose(),mt=[nt(t.UnsignedByteType,"cliff-sea-tileA0"),nt(t.UnsignedByteType,"cliff-sea-tileA1")],rt=nt(t.UnsignedByteType,"cliff-sea-tileB"),x=0,Bt.uWtTileB.value=rt.texture}}Le.w=V,ke.set(o.WIND_DIR[0]*.45*V/no,o.WIND_DIR[1]*.45*V/no,V*.02,0);const j=d.getRenderTarget(),et=d.xr&&d.xr.enabled;d.xr&&(d.xr.enabled=!1);const tt=1-x;bt.uWtPrev.value=mt[x].texture,gt.material=xt,d.setRenderTarget(mt[tt]),d.render(zt,u0),x=tt,gt.material=Ct,d.setRenderTarget(rt),d.render(zt,u0),d.setRenderTarget(j),d.xr&&(d.xr.enabled=et),Bt.uWtTileA.value=mt[x].texture,Bt.uWtTA.value.z=1};Ht.onBeforeRender=(d,Q,V)=>{try{so(d)}catch{Bt.uWtTA.value.z=0}!V||!V.matrixWorld||(y0.setFromMatrixPosition(V.matrixWorld),!(!Number.isFinite(y0.x)||!Number.isFinite(y0.z))&&(Ht.position.set(Math.round(y0.x/2)*2,o.WATER_Y,Math.round(y0.z/2)*2),Ht.updateMatrixWorld()))};const Z0={uWtNear:Bt.uWtNear,uWtNearBox:Bt.uWtNearBox,uWtFar:Bt.uWtFar,uWtFarBox:Bt.uWtFarBox,uWtSw:Bt.uWtSw,uWtSwB:Bt.uWtSwB,uWtSurfP:Bt.uWtSurfP};{const d=c.random(4402),Q=Object.assign({},Z0,{uRkChalk:{value:T("#b3b4a8")},uRkFlint:{value:T(o.PAL.flint).lerp(T("#3e4048"),.5)},uRkWet:{value:T(o.PAL.wet)},uRkWeed:{value:T("#5b6a2c")},uRkWrack:{value:T(o.PAL_ROCK[6])},uWtUlva:{value:T("#6c8a3c")},uWtBarn:{value:T("#9a978a")}}),V=$0(t,c,{uniforms:Q,vertexShader:nl,fragmentShader:sl}),j=new t.Matrix4,et=new t.Quaternion,tt=new t.Euler,lt=new t.Vector3,Z=new t.Vector3;for(const J of[0,1]){const Lt=W.filter(Mt=>Mt.emergent&&Mt.variant===J);if(!Lt.length)continue;const Tt=hl(t,J,d),pt=new t.InstancedMesh(Tt,V,Lt.length),Pt=new Float32Array(Lt.length*4);Lt.forEach((Mt,vt)=>{const Ft=Mt.r*(J===0?.75:.62)+.2;lt.set(Mt.r*Mt.sx,Ft,Mt.r*Mt.sz),Z.set(Mt.x,Mt.top-Ft*.95,Mt.z),tt.set((d()-.5)*.25,Mt.yaw,(d()-.5)*.25),et.setFromEuler(tt),j.compose(Z,et,lt),pt.setMatrixAt(vt,j),Pt.set([J,Mt.seed,d(),0],vt*4)}),Tt.setAttribute("aRk",new t.InstancedBufferAttribute(Pt,4)),pt.instanceMatrix.needsUpdate=!0,pt.name="cliff-rocks-"+(J?"flint":"chalk"),pt.frustumCulled=!1,g.add(pt)}}await y();let N0=null;{const d=c.random(4403),Q=[],V=h.coastIndexNear(-46,74),j=h.coastIndexNear(60,-130);for(let vt=zo(V,j);vt<=S0(V,j);vt+=7){const Ft=h.coast.NX[vt],Rt=h.coast.NZ[vt],x0=h.coast.X[vt]-Ft*3.9,Ot=h.coast.Z[vt]-Rt*3.9;K0(x0-o.VIEW_POS[0],Ot-o.VIEW_POS[2])>240||Q.push([x0,0,Ot,-Ft,-Rt,4.6,.9])}for(const vt of W)if(vt.emergent&&vt.r>.9){const Ft=h.gradSdf(vt.x,vt.z),Rt=S0(0,-h.sdf(vt.x,vt.z)-3.7);Q.push([vt.x-Ft[0]*vt.r,Rt,vt.z-Ft[1]*vt.r,-Ft[0],-Ft[1],3.4,.7])}const et=S0(4,ve(A0.spray/S0(1,Q.length))),tt=Q.length*et,lt=new Float32Array(tt*3),Z=new Float32Array(tt*4),J=new Float32Array(tt*4);let Lt=0;for(const vt of Q)for(let Ft=0;Ft<et;Ft++,Lt++)lt.set([vt[0],0,vt[2]],Lt*3),Z.set([vt[0],vt[1],vt[2],d()],Lt*4),J.set([vt[3],vt[4],vt[5],vt[6]*(.6+.8*d())],Lt*4);const Tt=new t.BufferGeometry;Tt.setAttribute("position",new t.Float32BufferAttribute(lt,3)),Tt.setAttribute("aSp",new t.Float32BufferAttribute(Z,4)),Tt.setAttribute("aSpD",new t.Float32BufferAttribute(J,4)),Tt.boundingSphere=new t.Sphere(new t.Vector3(o.VIEW_POS[0],0,o.VIEW_POS[2]),400);const pt=Object.assign({},Z0,{uSpScale:{value:700},uSpOn:{value:1},uWtFoamC:Bt.uWtFoamC}),Pt=$0(t,c,{uniforms:pt,vertexShader:cl,fragmentShader:Kn+rl,transparent:!0,depthWrite:!1,blending:t.NormalBlending});N0=new t.Points(Tt,Pt),N0.name="cliff-spray",N0.frustumCulled=!1,N0.renderOrder=4,N0.userData.noReflect=!0;const Mt=new t.Vector2;N0.onBeforeRender=(vt,Ft,Rt)=>{if(!vt||typeof vt.getDrawingBufferSize!="function"||!Rt||!Rt.isPerspectiveCamera)return;vt.getDrawingBufferSize(Mt);const x0=Mt.y/(2*Math.tan(Rt.fov*ao/180/2));Number.isFinite(x0)&&x0>0&&(pt.uSpScale.value=x0)},g.add(N0)}await y();const ie=[];{const d=c.random(81),Q=o.WIND_DIR,V=T("#ddd6c8").multiplyScalar(.92),j=lt=>{const Z=T(lt);return[Z.r/V.r,Z.g/V.g,Z.b/V.b]},et=[["cutter",A0.boats[0]],["lugger",A0.boats[1]]],tt=$0(t,c,{uniforms:{},vertexShader:fl,fragmentShader:ul,side:t.DoubleSide});for(const[lt,Z]of et){const J=pl(t,lt),Lt=new t.InstancedMesh(J,tt,Z),Tt=new Float32Array(Z*4),pt=[];for(let vt=0;vt<Z;vt++){let Ft=null;for(let x0=0;x0<60&&!Ft;x0++){const Ot=o.VIEW_YAW+o.mix(-1.05,.85,d()),b0=o.mix(230,1380,Math.pow(d(),.8)),E0=o.VIEW_POS[0]-Zt(Ot)*b0,j0=o.VIEW_POS[2]-f0(Ot)*b0,Y0=Te(Q[0],-Q[1])+(d()-.5)*.9,ce=f0(Y0),Fe=Zt(Y0),de=o.mix(90,260,d()),be=o.mix(22,60,d());let Q0=!0;for(let Ce=0;Ce<12&&Q0;Ce++){const me=Ce/12*e0,_o=E0+de*f0(me)*ce-be*Zt(me)*Fe,io=j0+de*f0(me)*Fe+be*Zt(me)*ce;(!(h.sdf(_o,io)<-45)||K0(_o-o.VIEW_POS[0],io-o.VIEW_POS[2])<160||K0(_o,io)>1430)&&(Q0=!1)}Q0&&(Ft={cx:E0,cz:j0,ux:ce,uz:Fe,A:de,B:be,ph:d()*e0,w:o.mix(1.1,2.4,d())/((de+be)/2)*(d()<.5?1:-1),sc:o.mix(.85,1.15,d()),side:1})}Ft||(Ft={cx:o.VIEW_POS[0]-400-vt*30,cz:o.VIEW_POS[2]-900,ux:1,uz:0,A:60,B:20,ph:0,w:.01,sc:1,side:1}),pt.push(Ft);let Rt=[1-d()*.05,1-d()*.06,1-d()*.1];lt==="lugger"?Rt=j(d()<.55?o.PAL_CLIFF[3]:o.PAL_CLIFF[6]):d()<.15&&(Rt=j("#c9b48f")),Tt.set([Rt[0],Rt[1],d(),Rt[2]],vt*4)}J.setAttribute("aBt",new t.InstancedBufferAttribute(Tt,4));const Pt=new Float32Array(Z*4);for(let vt=0;vt<Z;vt++)Pt.set([.3,1,0,0],vt*4);const Mt=new t.InstancedBufferAttribute(Pt,4);Mt.setUsage(t.DynamicDrawUsage),J.setAttribute("aBs",Mt),Lt.instanceMatrix.setUsage(t.DynamicDrawUsage),Lt.name="cliff-boats-"+lt,Lt.frustumCulled=!1,g.add(Lt),ie.push({im:Lt,boats:pt,bs:Pt,bsA:Mt})}}await y();let B0=null;{const d=ie.reduce((lt,Z)=>lt+Z.boats.length,0),Q=xl(t),V=new Float32Array(S0(1,d)*2);let j=0;for(const{boats:lt}of ie)for(const Z of lt){const J=So(Z.w)*(Z.A+Z.B)/2;Z.wk=j,V.set([o.clamp(J/2.4,.35,1),j*.6180339%1],j*2),j++}Q.setAttribute("aWkI",new t.InstancedBufferAttribute(V,2));const et=Object.assign({},Z0,{uWtLace:Bt.uWtLace,uWtFoamC:Bt.uWtFoamC}),tt=$0(t,c,{uniforms:et,vertexShader:ll,fragmentShader:Kn+il,transparent:!0,depthWrite:!1,blending:t.NormalBlending,side:t.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});B0=new t.InstancedMesh(Q,tt,S0(1,d)),B0.count=d,B0.instanceMatrix.setUsage(t.DynamicDrawUsage),B0.name="cliff-boat-wakes",B0.frustumCulled=!1,B0.renderOrder=-4,B0.userData.noReflect=!0,g.add(B0)}const Y=o.VIEW_GROUND,kt=A0.soar,Dt=A0.flock,s0=kt+Dt,Nt=vl(t),h0=new Float32Array(s0*4),G0=new t.InstancedBufferAttribute(h0,4);G0.setUsage(t.DynamicDrawUsage),Nt.setAttribute("aGl",G0);const fe=$0(t,c,{uniforms:{},vertexShader:dl,fragmentShader:ml,side:t.DoubleSide}),I0=new t.InstancedMesh(Nt,fe,s0);I0.name="cliff-gulls",I0.frustumCulled=!1,I0.instanceMatrix.setUsage(t.DynamicDrawUsage),g.add(I0);const It=[];{const d=h.coastIndexNear(-40,62),Q=h.coastIndexNear(46,-118);for(let V=zo(d,Q);V<=S0(d,Q);V+=4){const j=h.smoothPoint(V,50),et=h.smoothNormal(V,70);It.push([j[0],j[1],-et[0],-et[1]])}}const X0=d=>{const Q=o.clamp(d,0,It.length-1.001),V=ve(Q),j=Q-V,et=It[V],tt=It[V+1];return[et[0]+(tt[0]-et[0])*j,et[1]+(tt[1]-et[1])*j,et[2]+(tt[2]-et[2])*j,et[3]+(tt[3]-et[3])*j]},Qt=[];{const d=c.random(5501),Q=(()=>{let V=0,j=1e9;return It.forEach((et,tt)=>{const lt=K0(et[0]-o.VIEW_POS[0],et[1]-o.VIEW_POS[2]);lt<j&&(j=lt,V=tt)}),V})();for(let V=0;V<kt;V++){const j=8+d()*14,et=6.5+d()*3;Qt.push({uc:o.clamp(Q+(d()-.62)*70,j+2,It.length-j-3),A:j,om:et/(j*2),ph:d()*e0,o0:13+d()*11,oB:3+d()*5,y0:Y+5+d()*10,ph2:d()*e0,flapPh:d()*e0,burst:d()*e0,sc:.9+d()*.2})}}const k0=(d,Q,V)=>{const j=d.om*Q+d.ph,et=X0(d.uc+d.A*Zt(j)),tt=d.o0+d.oB*f0(j);return V[0]=et[0]+et[2]*tt,V[2]=et[1]+et[3]*tt,V[1]=d.y0+2.2*Zt(.37*Q+d.ph2)+1.2*f0(j)+.8*Zt(.13*Q+d.ph),V},We=[],ue=41;{const d=c.random(5502),Q=h.gradSdf(o.COVE_C[0],o.COVE_C[1],2),V=[o.COVE_C[0]-Q[0]*12,o.COVE_C[1]-Q[1]*12],j=[-Zt(o.VIEW_YAW-.1),-f0(o.VIEW_YAW-.1)],et=[j[1],-j[0]],tt=[-o.WIND_DIR[0],-o.WIND_DIR[1]];for(let lt=0;lt<Dt;lt++){let Z=V[0],J=V[1];for(let Ot=0;Ot<80;Ot++){const b0=d()*e0,E0=3+d()*17,j0=V[0]+f0(b0)*E0,Y0=V[1]+Zt(b0)*E0,ce=h.sdf(j0,Y0);if(ce<-9&&ce>-34){Z=j0,J=Y0;break}}const Lt=8+d()*5,Tt=d()*e0,pt=d()<.8?1:-1,Pt=(d()-.5)*4,Mt=(d()-.5)*24,vt=[],Ft=(Ot,b0,E0,j0)=>vt.push([Ot,b0,E0,j0]);Ft(0,Z,.04,J),Ft(1.6,Z+tt[0]*5,3.2,J+tt[1]*5);for(let Ot=0;Ot<5;Ot++){const b0=Tt+pt*Ot*ao/2;Ft(3+Ot*1.8,V[0]+f0(b0)*Lt,9+Ot*8+Pt,V[1]+Zt(b0)*Lt)}Ft(14,V[0]+j[0]*60+et[0]*Mt*.4,Y+12+Pt,V[1]+j[1]*60+et[1]*Mt*.4),Ft(18.5,V[0]+j[0]*118+et[0]*(20+Mt),Y+8+Pt,V[1]+j[1]*118+et[1]*(20+Mt)),Ft(23.5,V[0]+j[0]*128+et[0]*(72+Mt),Y+Pt,V[1]+j[1]*128+et[1]*(72+Mt)),Ft(29.5,V[0]+j[0]*58+et[0]*(62+Mt),Y-8+Pt,V[1]+j[1]*58+et[1]*(62+Mt)),Ft(35.5,Z-Q[0]*16+tt[0]*4,6+Pt*.3,J-Q[1]*16+tt[1]*4),Ft(39,Z-tt[0]*3,.9,J-tt[1]*3),Ft(ue,Z,.04,J),Ft(ue+30,Z,.04,J);const Rt=S0(0,-h.H(Z,J)),x0=o.mix(.32,1,C0(.4,6.5,Rt))*(h.sdf(Z,J)>-3?.25:1);We.push({rx:Z,rz:J,att:x0,W:vt,delay:d()*1.4,flapPh:d()*e0,yaw0:Te(tt[0],tt[1])+(d()-.5)*.8,sc:.9+d()*.2,bob:d()*e0})}}const co=(d,Q,V)=>{let j=0;for(;j<d.length-2&&d[j+1][0]<=Q;)j++;const et=d[S0(0,j-1)],tt=d[j],lt=d[j+1],Z=d[zo(d.length-1,j+2)],J=o.clamp01((Q-tt[0])/S0(.001,lt[0]-tt[0])),Lt=J*J,Tt=Lt*J;for(let pt=1;pt<=3;pt++)V[pt-1]=.5*(2*tt[pt]+(-et[pt]+lt[pt])*J+(2*et[pt]-5*tt[pt]+4*lt[pt]-Z[pt])*Lt+(-et[pt]+3*tt[pt]-3*lt[pt]+Z[pt])*Tt);return V},ye=[o.COVE_C[0],.3,o.COVE_C[1]];p.anchors.flock=ye.slice();const Ne=new t.Matrix4,Xt=new t.Quaternion,n0=new t.Euler(0,0,0,"YXZ"),c0=new t.Vector3,g0=new t.Vector3,Ut=[0,0,0],R0=[0,0,0],Co=(d,Q,V,j,et,tt,lt,Z,J,Lt,Tt,pt)=>{[Q,V,j,et,tt,lt].every(Number.isFinite)||(Q=o.COVE_C[0],V=.04,j=o.COVE_C[1],et=tt=lt=0),n0.set(tt,et,lt,"YXZ"),Xt.setFromEuler(n0),g0.set(Q,V,j),c0.set(Z,Z,Z),Ne.compose(g0,Xt,c0),I0.setMatrixAt(d,Ne),h0[d*4]=J,h0[d*4+1]=Lt,h0[d*4+2]=Tt,h0[d*4+3]=o.clamp01(Ee(pt,0))},se=(d,Q)=>{const V=o.WIND_DIR;for(const{im:j,boats:et,bs:tt,bsA:lt}of ie)et.forEach((Z,J)=>{const Lt=Z.ph+Z.w*d,Tt=-Z.uz,pt=Z.ux,Pt=Z.cx+Z.A*f0(Lt)*Z.ux+Z.B*Zt(Lt)*Tt,Mt=Z.cz+Z.A*f0(Lt)*Z.uz+Z.B*Zt(Lt)*pt,vt=Z.w>=0?1:-1;let Ft=(-Z.A*Zt(Lt)*Z.ux+Z.B*f0(Lt)*Tt)*vt,Rt=(-Z.A*Zt(Lt)*Z.uz+Z.B*f0(Lt)*pt)*vt;const x0=K0(Ft,Rt)||1;Ft/=x0,Rt/=x0;const Ot=V[0]*Rt-V[1]*Ft;Z.side+=o.clamp((Ot>=0?1:-1)-Z.side,-Q*.5,Q*.5);const b0=So(Z.side)<.15?Z.side<0?-.15:.15:Z.side,[E0,j0,Y0]=Un(at,Pt,Mt,d),ce=j0*Ft+Y0*Rt,Fe=j0*Rt-Y0*Ft,de=Math.acos(o.clamp(-(V[0]*Ft+V[1]*Rt),-1,1)),be=o.clamp(.1+.62*(de-.75),.1,1.3),Q0=o.clamp01(S0(1-So(Z.side)/.85,1-C0(.42,.8,de)));tt[J*4]=Ee(be,.3),tt[J*4+1]=o.clamp(Ee(Z.side,1),-1,1),tt[J*4+2]=Ee(Q0,0);const Ce=1-C0(650,1300,K0(Pt-o.VIEW_POS[0],Mt-o.VIEW_POS[2])),me=Te(Ft,Rt);n0.set(-Math.atan(ce)*.7,me,-.16*b0*(1-.6*Q0)+Math.atan(Fe)*.6,"YXZ"),Xt.setFromEuler(n0),g0.set(Pt,E0*Ce-.05,Mt),c0.set(Z.sc,Z.sc,Z.sc),Ne.compose(g0,Xt,c0),j.setMatrixAt(J,Ne),B0&&Z.wk!==void 0&&(n0.set(0,me,0,"YXZ"),Xt.setFromEuler(n0),g0.set(Pt,o.WATER_Y,Mt),Ne.compose(g0,Xt,c0),B0.setMatrixAt(Z.wk,Ne))}),j.instanceMatrix.needsUpdate=!0,lt.needsUpdate=!0;B0&&(B0.instanceMatrix.needsUpdate=!0)},ge=(d,Q)=>{Qt.forEach((J,Lt)=>{k0(J,d,Ut),k0(J,d+.1,R0);const Tt=R0[0]-Ut[0],pt=R0[1]-Ut[1],Pt=R0[2]-Ut[2],Mt=K0(Tt,Pt)||.001;k0(J,d+.2,R0);const vt=Te(Tt,Pt);let Rt=Te(R0[0]-Ut[0],R0[2]-Ut[2])-vt;Rt=Math.atan2(Zt(Rt),f0(Rt));const x0=o.clamp(-Rt*6,-.75,.75),Ot=C0(.82,.95,Zt(.19*d+J.burst));J.flapPh+=Ve(Q)*(2.2+1.6*Ot)*e0*(.35+.65*Ot),Co(Lt,Ut[0],Ut[1],Ut[2],vt,-Math.atan(pt/Mt)*.6,x0,J.sc,J.flapPh,.05+.5*Ot,0,1-Ot)});let V=0,j=0,et=0,tt=0;const lt=d-p.events.gulls;We.forEach((J,Lt)=>{const Tt=kt+Lt,pt=lt-J.delay;if(!(pt>0&&pt<ue)){const[Y0,ce,Fe]=Un(at,J.rx,J.rz,d),de=.03*Zt(d*.8+J.bob);Co(Tt,J.rx,Y0*J.att+.04+de,J.rz,J.yaw0+.15*Zt(d*.05+J.bob),-Math.atan(Fe)*.5,Math.atan(ce)*.5,J.sc,J.flapPh,0,1,0),V+=J.rx,j+=.3,et+=J.rz;return}tt++,co(J.W,pt,Ut),co(J.W,pt+.12,R0);const Pt=R0[0]-Ut[0],Mt=R0[1]-Ut[1],vt=R0[2]-Ut[2],Ft=K0(Pt,vt)||.001;co(J.W,pt+.3,R0);const Rt=Te(Pt,vt);let Ot=Te(R0[0]-Ut[0],R0[2]-Ut[2])-Rt;Ot=Math.atan2(Zt(Ot),f0(Ot));const b0=Mt/.12,E0=o.clamp01(1-C0(2.5,6,pt)+C0(34,37.5,pt)+.5*C0(1.5,4,b0)*(1-C0(9,11,pt)));J.flapPh+=Ve(Q)*(2.3+1.4*E0)*e0;const j0=1-C0(0,.45,pt)+C0(40,40.8,pt);Co(Tt,Ut[0],S0(.04,Ut[1]),Ut[2],Ft>.01?Rt:J.yaw0,-Math.atan(Mt/Ft)*.55,o.clamp(-Ot*4,-.8,.8),J.sc,J.flapPh,.12+.6*E0,o.clamp01(j0),o.clamp01(1-E0)),V+=Ut[0],j+=Ut[1],et+=Ut[2]}),ye[0]=V/Dt,ye[1]=j/Dt,ye[2]=et/Dt,p.anchors.flock=ye.every(Number.isFinite)?ye.slice():[o.COVE_C[0],.3,o.COVE_C[1]];const Z=(lt>0&&lt<3.5?1-C0(.5,3.5,lt):0)+(lt>37&&lt<ue+2?C0(37,39.5,lt)*(1-C0(40.5,ue+2,lt))*.7:0);return Bt.uWtStir.value=o.clamp01(Z),I0.instanceMatrix.needsUpdate=!0,G0.needsUpdate=!0,tt},Jo=[{id:"gull-updraft",label:"惊起崖下的海鸥",position:[+o.COVE_C[0].toFixed(2),.6,+o.COVE_C[1].toFixed(2)],focus:()=>(p.anchors.flock||ye).slice(),run(){const d=p.state.clock;return d-p.events.gulls<ue+2?"海鸥还在空中盘旋，等它们落回海湾再说。":(p.events.gulls=d,"海湾里歇着的海鸥扑棱棱一齐起飞，乘着崖壁的上升气流盘旋到崖顶之上，滑向远处的帆影，又绕一个大圈落回浪里。")}}],Mo=d=>{const Q=d&&d.player&&d.player.position,V=Q&&Q.length>=3?[Number(Q[0]),Number(Q[1]),Number(Q[2])]:null;return V&&V.every(Number.isFinite)?V:null},Bo=(d,Q,V)=>d?[o.mix(d[0],Q[0],V),o.mix(d[1],Q[1],V),o.mix(d[2],Q[2],V)]:Q,ee=o.lookoutFrom(h),He=[{id:"cliff-lookout",label:"趴在崖边往下看",radius:1.7,position:[ee.stand[0],+(h.H(ee.stand[0],ee.stand[1])+.4).toFixed(2),ee.stand[1]],use(d){const Q=Mo(d);let V=0;return{hint:"趴在崖边 · 三十米下是翻白的浪 · F 起身",update(j){V+=Ve(j);const et=[ee.eye[0],ee.eye[1]+.008*Math.sin(V*1.1),ee.eye[2]];return{eye:Bo(Q,et,o.s5(V/1.1)),yaw:ee.yaw,pitch:-.95*o.s5(V/1.4)}},exit(){return{feet:ee.stand}}}}}],ro="崖下是三十米的空气和海。风把你推回了草坡上。";let Ue=1;const lo=()=>{for(const{im:d}of ie)d.visible=Ue>.35;B0&&(B0.visible=Ue>.35),I0.visible=Ue>.5,N0&&(N0.visible=Ue>.2)};return se(0,0),ge(0,0),{group:g,actions:Jo,interactables:He,blockers:[],hazards:o.WATER_HAZARDS.map(d=>({...d,points:d.points.map(Q=>Q.slice()),kind:"cliff",message:ro})),details:[],update(d,Q,V){const j=Ee(d,0),et=Ve(Q);V&&V.matrixWorld&&(W0.setFromMatrixPosition(V.matrixWorld),Number.isFinite(W0.x)&&Number.isFinite(W0.z)&&Ht.position.set(Math.round(W0.x/2)*2,o.WATER_Y,Math.round(W0.z/2)*2)),se(j,et),ge(j,et)},setEntrance(d){Ue=o.clamp01(Ee(d,1)),lo()},setExploring(){},dispose(){Ht.onBeforeRender=()=>{},N0&&(N0.onBeforeRender=()=>{}),nn(g,k.concat(mt,[rt]))}}}const yl={"stroll-to-edge":{duration:14,positions:[[3.6,32.35,-13],[-4.4,35.6,-21.2]],targets:[[-.4,31.5,-17.6],[-14,29,-33]],fov:46,roll:0},"parasol-flight":{duration:15,positions:[[5.6,32.66,-17.8],[7.5,33.5,-7]],targets:[[.3,33,-17.2],[-6,38,-8]],fov:56,roll:-.025},"gull-updraft":{duration:15,positions:[[-4.6,32.82,-8.2],[-2.5,38.8,-5.5]],targets:[[-12.7,14,-13.8],[-30,43,-60]],fov:58,roll:.02}},gl=["普尔维尔西边的白垩悬崖顶上，一片被海风吹得起伏不停的草坡，几万道笔触一样的草叶里夹着淡紫、麦秆黄、玫瑰红和嫩绿","左边是一道窄窄的海湾，深色的崖壁直落三十米，崖脚的浪一圈圈翻白；右边远处立着一块赭褐色的岩丘","撑红阳伞的女士和戴草帽的孩子站在崖顶上看海，裙摆和伞沿随风轻轻抖动","海面用一道道横向的短笔触铺成：近处是鼠尾草绿和翡翠绿，远处渐深成蓝，白色的浪头像逗号一样一闪一闪","天空是铺着笔触的天蓝，大块的积云带着粉白的亮面和灰紫的暗面，云影在海面和草坡上缓缓移过","海上散落着几十张白帆和赭色帆，海鸥沿着崖壁的上升气流盘旋","画家的折凳、画架和白色遮阳伞就在你身后；沿着崖顶小路往回走，是海关小屋，远处的岬角上立着瓦朗日维尔的教堂"],bl=["stroll-to-edge","parasol-flight","gull-updraft"];async function Sl(c,t){const o=t&&typeof t.yieldFrame=="function"?t.yieldFrame:null,p=async()=>{o&&await o()};c&&c.isTexture&&(c.userData.keep=!0);const y=new lc;y.name="cliff-walk-pourville";const h=sr(Cn),g={THREE:Cn,layout:nr,shared:h,glow:c,root:y,yieldFrame:p,random:U=>ic(U),light:null};await fs(p),await p();const k=await qr(g);g.light=k,y.add(k.group),await p();const T=await Kr(g);y.add(T.group),await p();const W=await wl(g);y.add(W.group),await p();const b=[k,T,W],M=new Map;for(const U of b)for(const F of U.actions||[])M.set(F.id,F);const G=bl.map(U=>M.get(U)).filter(Boolean).map(U=>{const F=U.shot||yl[U.id];return F?Object.assign(U,{shot:F}):U}),I=(U,F)=>{let it=T.heightAt?T.heightAt(U,F):an(U,F);return Number.isFinite(it)||(it=ds),it},E=I(Zo[0],Zo[1])+Ka,z={spawn:[Zo[0],+E.toFixed(2),Zo[1]],eyeHeight:Ka,heightAt:I,spawnTarget:ms.slice(),speed:vs,flyCeiling:hs,bounds:{type:$a.type,points:$a.points.map(U=>U.slice())},edge:{...ps},blockers:b.flatMap(U=>U.blockers||[]),hazards:b.flatMap(U=>U.hazards||[]),interactables:b.flatMap(U=>U.interactables||[])};let N=0,B=!0,X=!1,ct=1,_=!1;function S(U){U=Math.min(1,Math.max(0,Number.isFinite(U)?U:1)),ct=U,h.uniforms.uEntrance.value=U;for(const F of b)F.setEntrance&&F.setEntrance(U)}function i(U,F,it){if(_)return;const dt=B?Ve(F):0;N+=dt,h.state.clock=N,h.state.dt=dt,h.state.camera=it||null,h.state.motion=B,h.uniforms.uTime.value=N;for(const nt of b)nt.update&&nt.update(N,dt,it)}function L(U){if(U=!!U,U!==X){X=U,h.state.exploring=U,h.uniforms.uExplore.value=U?1:0;for(const F of b)F.setExploring&&F.setExploring(U);z.blockers=b.flatMap(F=>F.blockers||[]),z.hazards=b.flatMap(F=>F.hazards||[]),z.interactables=b.flatMap(F=>F.interactables||[])}}function st(){for(const U of b)U.prepareExplore&&U.prepareExplore()}function at(){if(!_){_=!0;for(const U of[...b].reverse())try{U.dispose&&U.dispose()}catch(F){console.error(F)}}}return S(1),i(0,0),{group:y,view:{position:[...cs],target:[...en],fov:as,exposure:.8,environment:0,bloom:[.14,.45,1.05],background:ls.haze,orbitScale:5,...k.view||{}},details:b.flatMap(U=>U.details||[]).concat(gl).slice(0,8),actions:G,explore:z,get entranceValue(){return ct},setEntrance:S,setMotion(U){B=!!U},setExploring:L,prepareExplore:st,interact(U){const F=G[U];F&&typeof F.react=="function"&&F.react(),h.events.gust=N},update:i,dispose:at}}const kl={subtitle:"The wind walks with us along the cliff.",location:"POURVILLE · 1882",caption:"海风吹过崖顶，整片草坡像一幅还没干透的画。",poem:`撑一把红伞，走到风最大的地方，
让海、云和野花，一齐向你涌来。`,action:"随风走上崖顶",response:"愿你走到风最大的地方，也依然被温柔地托住。",transition:"走上，风与光的悬崖。",features:["万笔草浪与野花的普尔维尔崖顶","红阳伞、白帆与崖下盘旋的海鸥","缓缓移过海面与草坡的云影"],chord:[50,57,64,66]};export{Sl as createScene,kl as story};
