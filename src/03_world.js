// ───────── грунт: поле расстояний 160×256×160 ячеек по 25 см ─────────
const CE=.25,NX=160,NY=256,NZ=160,OX=-20,OY=-62,OZ=-20,CH=16,CX=NX/CH,CY=NY/CH,CZ=NZ/CH,HALF=20,DEEP=60;
const F=new Int8Array(NX*NY*NZ),SHOP=[0,0,-27],VITR=[7.2,0,-24.5];
const flat=(x,z)=>{const d=Math.hypot(x,z+24)-7;return clamp(d/6)};
const HG=(x,z)=>{const r=Math.hypot(x,z);let h=(vn(x*.13+9,3,z*.13)-.5)*.7*flat(x,z);if(r>30)h+=sstep(30,95,r)*(5+15*vn(x*.03,7,z*.03));return h};
// таблица высот, чтобы не считать шум каждый раз
const HT=new Float32Array(97*97);for(let k=0;k<97;k++)for(let i=0;i<97;i++)HT[i+97*k]=HG(-24+i*.5,-24+k*.5);
function H(x,z){const u=(x+24)*2,v=(z+24)*2;if(u<0||v<0||u>=96||v>=96)return HG(x,z);const i=u|0,k=v|0,a=u-i,b=v-k,o=i+97*k;return lerp(lerp(HT[o],HT[o+1],a),lerp(HT[o+97],HT[o+98],a),b)}
const fi=(i,j,k)=>i+NX*(k+NZ*j);
// плотность в точке, метры до поверхности (+ внутри породы)
function D(x,y,z){const u=(x-OX)/CE,v=(y-OY)/CE,w=(z-OZ)/CE;if(u<0||w<0||v<0||u>=NX-1||w>=NZ-1)return clamp(H(x,z)-y,-1,1);if(v>=NY-1)return -1;
 const i=u|0,j=v|0,k=w|0,a=u-i,b=v-j,c=w-k,o=fi(i,j,k),p=NX,q=NX*NZ;
 const x0=F[o]+(F[o+1]-F[o])*a,x1=F[o+p]+(F[o+p+1]-F[o+p])*a,y0=F[o+q]+(F[o+q+1]-F[o+q])*a,y1=F[o+q+p]+(F[o+q+p+1]-F[o+q+p])*a,z0=x0+(x1-x0)*c,z1=y0+(y1-y0)*c;return(z0+(z1-z0)*b)/127}
function gradD(x,y,z){const e=.16;return norm([D(x-e,y,z)-D(x+e,y,z),D(x,y-e,z)-D(x,y+e,z),D(x,y,z-e)-D(x,y,z+e)])}
const LAYERS=[{y:0,n:'Дёрн',hard:.7,c:'#6d4a2a',p:[.42,.27,.15]},{y:1.2,n:'Глина',hard:1,c:'#b4532d',p:[.62,.33,.17]},{y:10,n:'Песчаник',hard:2.6,c:'#d9a04a',p:[.80,.60,.33]},{y:20,n:'Сланец',hard:5.5,c:'#56758f',p:[.32,.42,.50]},{y:32,n:'Гранит',hard:11,c:'#b89a96',p:[.60,.53,.51]},{y:45,n:'Базальт',hard:20,c:'#2d2934',p:[.20,.18,.22]}];
const layerAt=d=>{let r=LAYERS[0];for(const l of LAYERS)if(d>=l.y)r=l;return r};
// ───────── штольни, пещеры, Сердце ─────────
const HEART=[2,-56.2,-3];
const ADITS=[
 {n:'Первая штольня',y:-9.5,p:[[-13,5],[-6,1],[1,3.5],[7,8]],R:1.45},
 {n:'Вторая штольня',y:-24.5,p:[[12,-13],[6,-7],[8,1],[3,8]],R:1.5},
 {n:'Последняя штольня',y:-41,p:[[-14,-10],[-8,-5],[-9,3],[-3,8]],R:1.55}];
const CAVES=[{c:[11,-15,-9],r:2.7,col:[.35,.75,1]},{c:[-10,-19,11],r:3.1,col:[1,.55,.25]},{c:[-12,-30,-12],r:3.4,col:[.75,.4,1]},{c:[13,-34,11],r:3.3,col:[.3,1,.65]},{c:[9,-48,-13],r:3.7,col:[1,.35,.4]},{c:[-12,-52,9],r:3.5,col:[.45,.6,1]}];
function carveInit(f,x0,y0,z0,x1,y1,z1){const a=v=>clamp(Math.floor(v),0,1e9)|0;const i0=a((x0-OX)/CE),i1=Math.min(NX-1,Math.ceil((x1-OX)/CE)),j0=a((y0-OY)/CE),j1=Math.min(NY-1,Math.ceil((y1-OY)/CE)),k0=a((z0-OZ)/CE),k1=Math.min(NZ-1,Math.ceil((z1-OZ)/CE));
 for(let j=j0;j<=j1;j++)for(let k=k0;k<=k1;k++)for(let i=i0;i<=i1;i++){const v=f(OX+i*CE,OY+j*CE,OZ+k*CE)*127,o=fi(i,j,k);if(v<F[o])F[o]=v<-127?-127:v}}
function genField(){let o=0;const hs=new Float32Array(NX*NZ);for(let k=0;k<NZ;k++)for(let i=0;i<NX;i++)hs[i+NX*k]=H(OX+i*CE,OZ+k*CE);
 for(let j=0;j<NY;j++){const y=OY+j*CE;for(let q=0;q<NX*NZ;q++){const d=(hs[q]-y)*127;F[o++]=d>127?127:d<-127?-127:d}}
 for(const A of ADITS){for(let s=0;s<A.p.length-1;s++){const[a,b]=[A.p[s],A.p[s+1]],dx=b[0]-a[0],dz=b[1]-a[1],L2=dx*dx+dz*dz,m=2.2;
  carveInit((x,y,z)=>{const t=clamp(((x-a[0])*dx+(z-a[1])*dz)/L2),h=Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz),v=y-(A.y+1.1),d=Math.hypot(h,v*.95)-A.R-(vn(x*.9,y*.9,z*.9)-.5)*.4;return Math.max(d,A.y-y+(vn(x*1.3,2,z*1.3)-.5)*.1)},Math.min(a[0],b[0])-m,A.y-.6,Math.min(a[1],b[1])-m,Math.max(a[0],b[0])+m,A.y+3.4,Math.max(a[1],b[1])+m)}}
 for(const C of CAVES){const[a,b,c]=C.c,r=C.r,e=r*1.9;carveInit((x,y,z)=>{const n=(fbm(x*.42+a,y*.42,z*.42,3)-.5)*3.2,d=Math.min(Math.hypot(x-a,(y-b)*1.25,z-c)-r,Math.hypot(x-a-r*.95,(y-b+.4)*1.2,z-c-r*.6)-r*.62)+n;return Math.max(d,b-r*.55-y+(vn(x*.8,1,z*.8)-.5)*.5)},a-e,b-e,c-e,a+e,b+e,c+e)}
 {const[a,b,c]=HEART,r=SITE===3?7:5,e=SITE===3?10.4:7.4;carveInit((x,y,z)=>{const d=Math.hypot(x-a,(y-b)*1.35,z-c)-r+(fbm(x*.4,y*.4,z*.4,3)-.5)*3;return Math.max(d,-59.1-y+(vn(x*.7,4,z*.7)-.5)*.6)},a-e,-60.4,c-e,a+e,b+e,c+e)}}
// ───────── копание ─────────
const dirty=new Set();let shDirty=true;
const ckey=(x,y,z)=>x+CX*(z+CZ*y);
function markDirty(i0,j0,k0,i1,j1,k1){const f=v=>Math.floor(v/CH);for(let y=Math.max(0,f(j0-2));y<=Math.min(CY-1,f(j1+2));y++)for(let z=Math.max(0,f(k0-2));z<=Math.min(CZ-1,f(k1+2));z++)for(let x=Math.max(0,f(i0-2));x<=Math.min(CX-1,f(i1+2));x++)dirty.add(ckey(x,y,z))}
// выемка: шар, срезанный снизу плоскостью clip (чтобы не портить пол). Возвращает, сколько породы убрано
function carve(x,y,z,r,clip=-1e9,mark=true){const m=r+.95,i0=Math.max(2,Math.ceil((x-m-OX)/CE)),i1=Math.min(NX-3,Math.floor((x+m-OX)/CE)),j0=Math.max(7,Math.ceil((y-m-OY)/CE)),j1=Math.min(NY-1,Math.floor((y+m-OY)/CE)),k0=Math.max(2,Math.ceil((z-m-OZ)/CE)),k1=Math.min(NZ-3,Math.floor((z+m-OZ)/CE));let n=0;
 for(let j=j0;j<=j1;j++){const Y=OY+j*CE,dy=Y-y,c=clip-Y;if(c>=1)continue;for(let k=k0;k<=k1;k++){const dz=OZ+k*CE-z,q=dy*dy+dz*dz;let o=fi(i0,j,k);for(let i=i0;i<=i1;i++,o++){const dx=OX+i*CE-x;let v=Math.sqrt(q+dx*dx)-r;if(c>v)v=c;if(v>=1)continue;v*=127;if(v<F[o]){if(F[o]>0)n+=(F[o]-Math.max(v,0))/127*(v<0?1:.3);F[o]=v<-127?-127:v}}}}
 if(mark&&n>0)markDirty(i0,j0,k0,i1,j1,k1);return n}
// мелкие оторванные куски вокруг выемки: [центр, радиус]
const qS=new Int32Array(40000),qM=new Uint8Array(40*40*40);
function crumbs(x,y,z,r){const m=Math.ceil((r+.9)/CE),ci=Math.round((x-OX)/CE),cj=Math.round((y-OY)/CE),ck=Math.round((z-OZ)/CE),n=Math.min(39,2*m+1),i0=ci-m,j0=cj-m,k0=ck-m,out=[];if(i0<1||k0<1||j0<1||i0+n>=NX||k0+n>=NZ||j0+n>=NY)return out;
 const S=n*n*n;for(let j=0,q=0;j<n;j++)for(let k=0;k<n;k++)for(let i=0;i<n;i++,q++)qM[q]=F[fi(i0+i,j0+j,k0+k)]>0?1:0;
 for(let s=0;s<S;s++){if(qM[s]!==1)continue;let h=0,t=0,edge=false;qS[t++]=s;qM[s]=2;let a=0,b=0,c=0;
  while(h<t){const q=qS[h++],i=q%n,k=(q/n|0)%n,j=q/(n*n)|0;a+=i;b+=j;c+=k;if(!i||!j||!k||i===n-1||j===n-1||k===n-1)edge=true;
   if(i&&qM[q-1]===1)qM[qS[t++]=q-1]=2;if(i<n-1&&qM[q+1]===1)qM[qS[t++]=q+1]=2;if(k&&qM[q-n]===1)qM[qS[t++]=q-n]=2;if(k<n-1&&qM[q+n]===1)qM[qS[t++]=q+n]=2;if(j&&qM[q-n*n]===1)qM[qS[t++]=q-n*n]=2;if(j<n-1&&qM[q+n*n]===1)qM[qS[t++]=q+n*n]=2}
  if(edge)continue;a/=t;b/=t;c/=t;let R=0;for(let e=0;e<t;e++){const q=qS[e];R=Math.max(R,Math.hypot(q%n-a,(q/(n*n)|0)-b,((q/n|0)%n)-c))}out.push([OX+(i0+a)*CE,OY+(j0+b)*CE,OZ+(k0+c)*CE,Math.min(1.5,(R+1)*CE)])}
 return out}
// журнал раскопок: 42 бита на удар → 7 символов
const B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',B64R=Object.fromEntries([...B64].map((c,i)=>[c,i]));
let digLog=[];
function digOp(x,y,z,r,clip){const a=clamp(Math.round((x+20)/40*1023),0,1023),b=clamp(Math.round((z+20)/40*1023),0,1023),c=clamp(Math.round((y+62)/64*2047),0,2047),e=clamp(Math.round((r-.05)/.05),1,31),Y=c/2047*64-62,R=e*.05+.05;let f=63;if(clip>-1e8){const t=(Y-clip)/R;f=t>=1?63:clamp(Math.round((t+1)/2*62),0,62)}
 return[a,b,c,e,f]}
// намёрзший лёд: шар породы, не выше прежней поверхности
function fillF(x,y,z,r,mark){const m=r+.95,i0=Math.max(2,Math.ceil((x-m-OX)/CE)),i1=Math.min(NX-3,Math.floor((x+m-OX)/CE)),j0=Math.max(7,Math.ceil((y-m-OY)/CE)),j1=Math.min(NY-1,Math.floor((y+m-OY)/CE)),k0=Math.max(2,Math.ceil((z-m-OZ)/CE)),k1=Math.min(NZ-3,Math.floor((z+m-OZ)/CE));let n=0;
 for(let j=j0;j<=j1;j++){const Y=OY+j*CE;for(let k=k0;k<=k1;k++)for(let i=i0;i<=i1;i++){const X=OX+i*CE,Z=OZ+k*CE,v=Math.min(1,r-Math.hypot(X-x,Y-y,Z-z),H(X,Z)-Y)*127,o=fi(i,j,k);if(v>F[o]&&v>-127){if(v>0)n+=(v-Math.max(F[o],0))/127;F[o]=v}}}
 if(mark&&n>0)markDirty(i0,j0,k0,i1,j1,k1);return n}
function fillOp(x,y,z,r){const o=digOp(x,y,z,r,-1e9);o[4]=0;const n=applyOp(o,true);if(n>.02)digLog.push(encOp(o));const R=o[3]*.05+.05;for(const i of itemsNear(x,y,z,R+.5))if(seen.has(i)&&!exposed(i))seen.delete(i);return n}
const applyOp=(o,mark)=>{const R=o[3]*.05+.05,Y=o[2]/2047*64-62;if(o[4]===0&&SITE===3)return fillF(o[0]/1023*40-20,Y,o[1]/1023*40-20,R,mark);return carve(o[0]/1023*40-20,Y,o[1]/1023*40-20,R,o[4]===63?-1e9:Y-(o[4]/62*2-1)*R,mark)};
const encOp=o=>{const hi=o[0]*2048+o[1]*2+(o[2]>>10),lo=((o[2]&1023)<<11)|(o[3]<<6)|o[4];let s='';for(let i=3;i>=0;i--)s+=B64[Math.floor(hi/64**i)%64];return s.slice(0,4)+B64[lo>>18&7|0]+B64[lo>>12&63]+B64[lo>>6&63]+B64[lo&63]};
const decOp=s=>{let hi=0;for(let i=0;i<4;i++)hi=hi*64+B64R[s[i]];const lo=B64R[s[4]]*262144+B64R[s[5]]*4096+B64R[s[6]]*64+B64R[s[7]];return[Math.floor(hi/2048),Math.floor(hi/2)%1024,((hi&1)<<10)|(lo>>11),lo>>6&31,lo&63]};
// выемка-ящик: два кода подряд с нулевым радиусом. Первый и второй угол, поворот вокруг вертикали
function carveBox(A,B,f,mark){const c=Math.cos(f),s=Math.sin(f),fr=p=>[p[0]*c-p[2]*s,p[1],p[0]*s+p[2]*c],a=fr(A),b=fr(B),m=[0,1,2].map(i=>(a[i]+b[i])/2),h=[0,1,2].map(i=>Math.abs(a[i]-b[i])/2),X=m[0]*c+m[2]*s,Z=-m[0]*s+m[2]*c,ex=Math.abs(h[0]*c)+Math.abs(h[2]*s)+.95,ez=Math.abs(h[0]*s)+Math.abs(h[2]*c)+.95,ey=h[1]+.95,i0=Math.max(2,Math.ceil((X-ex-OX)/CE)),i1=Math.min(NX-3,Math.floor((X+ex-OX)/CE)),j0=Math.max(7,Math.ceil((m[1]-ey-OY)/CE)),j1=Math.min(NY-1,Math.floor((m[1]+ey-OY)/CE)),k0=Math.max(2,Math.ceil((Z-ez-OZ)/CE)),k1=Math.min(NZ-3,Math.floor((Z+ez-OZ)/CE));let n=0;
 for(let j=j0;j<=j1;j++){const dy=Math.abs(OY+j*CE-m[1])-h[1];if(dy>=1)continue;for(let k=k0;k<=k1;k++){const z=OZ+k*CE;let o=fi(i0,j,k);for(let i=i0;i<=i1;i++,o++){const x=OX+i*CE,dx=Math.abs(x*c-z*s-m[0])-h[0],dz=Math.abs(x*s+z*c-m[2])-h[2];if(dx>=1||dz>=1)continue;let v=Math.hypot(Math.max(dx,0),Math.max(dy,0),Math.max(dz,0))+Math.min(Math.max(dx,dy,dz),0);if(v>=1)continue;v*=127;if(v<F[o]){if(F[o]>0)n+=(F[o]-Math.max(v,0))/127*(v<0?1:.3);F[o]=v<-127?-127:v}}}}
 if(mark&&n>0)markDirty(i0,j0,k0,i1,j1,k1);return n}
const opP=o=>[o[0]/1023*40-20,o[2]/2047*64-62,o[1]/1023*40-20],opB=(p,f)=>{const o=digOp(...p,.1,-1e9);o[3]=0;o[4]=f;return o};
function digBox(A,B,f=0){P.sl=0;const q=clamp(Math.round(f/Math.PI*63),0,63),a=opB(A,q),b=opB(B,q),n=carveBox(opP(a),opP(b),q/63*Math.PI,true);if(n>.02)digLog.push(encOp(a),encOp(b));return n}
// повтор раскопок из сохранения
function replay(L){let a=null;for(let i=0;i+8<=L.length;i+=8){const s=L.slice(i,i+8),o=decOp(s);digLog.push(s);if(o[3])applyOp(o,false);else if(a){carveBox(opP(a),opP(o),o[4]/63*Math.PI,false);a=null}else a=o}}
function dig(x,y,z,r,clip){P.sl=0;const o=digOp(x,y,z,r,clip),n=applyOp(o,true);if(n>.02)digLog.push(encOp(o));if(SITE===3&&n>.02)wWake([x,y,z],r);return n}
// ───────── сетка чанка ─────────
const chunks=new Array(CX*CY*CZ).fill(null),SS=new Int8Array(18*18*18),VI=new Int32Array(17*17*17),VB=new Float32Array(4913*12),IB=new Uint16Array(4096*18);
function skyV(x,y,z){const h=H(x,z),d=h-y;if(d<.25)return 1;let o=0;for(const[a,b]of[[0,0],[.45,.2],[-.35,.4],[-.1,-.5]]){let ok=1;for(let t=.5;t<Math.min(d,26);t+=.55)if(D(x+a*t*.35,y+t,z+b*t*.35)>0){ok=0;break}o+=ok}o/=4;return o*Math.exp(-d*.115)+(1-o)*Math.exp(-d*.95)*.45}
function meshChunk(ci){const cx=ci%CX,cz=(ci/CX|0)%CZ,cy=ci/(CX*CZ)|0,X=cx*CH-1,Y=cy*CH-1,Z=cz*CH-1;let q=0,p0=0,p1=0;
 for(let j=0;j<18;j++){const J=clamp(Y+j,0,NY-1);for(let k=0;k<18;k++){const K=clamp(Z+k,0,NZ-1),row=NX*(K+NZ*J);for(let i=0;i<18;i++){const v=F[row+clamp(X+i,0,NX-1)];SS[q++]=v;v>0?p0++:p1++}}}
 const old=chunks[ci];if(!p0||!p1){if(old){gl.deleteBuffer(old.vb);gl.deleteBuffer(old.ib);gl.deleteVertexArray(old.va);chunks[ci]=null}return}
 let nv=0,ni=0;const a1=1,a2=18,a3=324,near=itemsNear(OX+(X+9)*CE,OY+(Y+9)*CE,OZ+(Z+9)*CE,4.6);
 for(let j=0;j<17;j++)for(let k=0;k<17;k++)for(let i=0;i<17;i++){const o=i+18*(k+18*j),vi=i+17*(k+17*j),c0=SS[o],c1=SS[o+1],c2=SS[o+18],c3=SS[o+19],c4=SS[o+324],c5=SS[o+325],c6=SS[o+342],c7=SS[o+343];
  const s=(c0>0)+(c1>0)+(c2>0)+(c3>0)+(c4>0)+(c5>0)+(c6>0)+(c7>0);if(s===0||s===8){VI[vi]=-1;continue}
  let x=0,y=0,z=0,n=0;
  if(c0>0!==c1>0){x+=c0/(c0-c1);n++}if(c2>0!==c3>0){x+=c2/(c2-c3);z+=1;n++}if(c4>0!==c5>0){x+=c4/(c4-c5);y+=1;n++}if(c6>0!==c7>0){x+=c6/(c6-c7);y+=1;z+=1;n++}
  if(c0>0!==c2>0){z+=c0/(c0-c2);n++}if(c1>0!==c3>0){z+=c1/(c1-c3);x+=1;n++}if(c4>0!==c6>0){z+=c4/(c4-c6);y+=1;n++}if(c5>0!==c7>0){z+=c5/(c5-c7);x+=1;y+=1;n++}
  if(c0>0!==c4>0){y+=c0/(c0-c4);n++}if(c1>0!==c5>0){y+=c1/(c1-c5);x+=1;n++}if(c2>0!==c6>0){y+=c2/(c2-c6);z+=1;n++}if(c3>0!==c7>0){y+=c3/(c3-c7);x+=1;z+=1;n++}
  x/=n;y/=n;z/=n;const px=OX+(X+i+x)*CE,py=OY+(Y+j+y)*CE,pz=OZ+(Z+k+z)*CE;
  let gx=(c0-c1)*(1-y)*(1-z)+(c2-c3)*(1-y)*z+(c4-c5)*y*(1-z)+(c6-c7)*y*z,gy=(c0-c4)*(1-x)*(1-z)+(c1-c5)*x*(1-z)+(c2-c6)*(1-x)*z+(c3-c7)*x*z,gz=(c0-c2)*(1-x)*(1-y)+(c1-c3)*x*(1-y)+(c4-c6)*(1-x)*y+(c5-c7)*x*y;
  const g=norm(add(mul(norm([gx,gy,gz]),1),mul(gradD(px,py,pz),1.2)));
  const t1=norm(Math.abs(g[1])>.8?cross(g,[1,0,0]):cross(g,[0,1,0])),t2=cross(g,t1);let oc=0;for(let q=0;q<4;q++){const t=q<2?t1:t2,e=q&1?1:-1;for(const[a,b,w]of[[.32,.36,.15],[.75,.85,.10]])oc+=w*clamp((D(px+g[0]*a+t[0]*b*e,py+g[1]*a+t[1]*b*e,pz+g[2]*a+t[2]*b*e)+.06)/.22)}const ao=1-oc,d=H(px,pz)-py;
  let r=0,gg=0,b=0;for(const it of near){const dx=IT.x[it]-px,dy=IT.y[it]-py,dz=IT.z[it]-pz,e=dx*dx+dy*dy+dz*dz;if(e<1.1){const k=1-e/1.1,c=TYPES[IT.t[it]].tint;r+=c[0]*k;gg+=c[1]*k;b+=c[2]*k}}
  const w=nv*12;VB[w]=px;VB[w+1]=py;VB[w+2]=pz;VB[w+3]=g[0];VB[w+4]=g[1];VB[w+5]=g[2];VB[w+6]=.18+.82*ao;VB[w+7]=skyV(px+g[0]*.4,py+g[1]*.4+.05,pz+g[2]*.4);VB[w+8]=d;VB[w+9]=r;VB[w+10]=gg;VB[w+11]=b;VI[vi]=nv++}
 const Q=(a,v0,v1,v2,v3)=>{if(v0<0||v1<0||v2<0||v3<0)return;if(a){IB[ni++]=v0;IB[ni++]=v1;IB[ni++]=v2;IB[ni++]=v0;IB[ni++]=v2;IB[ni++]=v3}else{IB[ni++]=v0;IB[ni++]=v2;IB[ni++]=v1;IB[ni++]=v0;IB[ni++]=v3;IB[ni++]=v2}},id=(i,j,k)=>VI[i+17*(k+17*j)];
 for(let j=1;j<17;j++)for(let k=1;k<17;k++)for(let i=1;i<17;i++){const o=i+18*(k+18*j),a=SS[o]>0;
  if(a!==SS[o+a1]>0)Q(a,id(i,j-1,k-1),id(i,j,k-1),id(i,j,k),id(i,j-1,k));if(a!==SS[o+a3]>0)Q(a,id(i-1,j,k-1),id(i-1,j,k),id(i,j,k),id(i,j,k-1));if(a!==SS[o+a2]>0)Q(a,id(i-1,j-1,k),id(i,j-1,k),id(i,j,k),id(i-1,j,k))}
 let c=old;if(!c){c=chunks[ci]={va:gl.createVertexArray(),vb:gl.createBuffer(),ib:gl.createBuffer(),n:0,c:[OX+(cx+.5)*4,OY+(cy+.5)*4,OZ+(cz+.5)*4]};gl.bindVertexArray(c.va);gl.bindBuffer(gl.ARRAY_BUFFER,c.vb);for(let l=0;l<4;l++){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,3,gl.FLOAT,false,48,l*12)}gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,c.ib)}
 gl.bindVertexArray(c.va);gl.bindBuffer(gl.ARRAY_BUFFER,c.vb);gl.bufferData(gl.ARRAY_BUFFER,VB.subarray(0,nv*12),gl.DYNAMIC_DRAW);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,IB.subarray(0,ni),gl.DYNAMIC_DRAW);gl.bindVertexArray(null);c.n=ni;if(c.c[1]>-22)shDirty=true}
function flushChunks(max=1e9,cam){let L=dirty;if(cam&&dirty.size>max)L=[...dirty].map(c=>[Math.hypot(OX+(c%CX+.5)*4-cam[0],OY+((c/(CX*CZ)|0)+.5)*4-cam[1],OZ+(((c/CX|0)%CZ)+.5)*4-cam[2]),c]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]);for(const c of L){meshChunk(c);dirty.delete(c);if(--max<=0)break}}
// ───────── полезные ископаемые ─────────
const RARE=['обычная','частая','необычная','редкая','очень редкая','легендарная'];
// обычный камень — ×2,5, остальные породы — ×1,5 от исходного баланса
const K_STONE=2.5,K_ORE=1.5;
const TYPES=[
 {id:'stone',n:'Камень',d:[.4,60],pk:20,cnt:5200,p:5,r:[.13,.27],q:2600,rar:0,ui:'#a7a29a',tint:[0,0,0]},
 {id:'coal',n:'Уголь',d:[.5,20],pk:4,cnt:2300,p:9,r:[.15,.27],q:1400,rar:0,ui:'#4a4650',tint:[.02,.02,.025]},
 {id:'copper',n:'Медь',d:[.7,24],pk:7,cnt:2700,p:16,r:[.14,.26],q:8900,rar:1,ui:'#e07b45',tint:[.75,.28,.10]},
 {id:'iron',n:'Железо',d:[6,32],pk:15,cnt:2300,p:28,r:[.15,.27],q:7800,rar:1,ui:'#b0634a',tint:[.42,.14,.08]},
 {id:'silver',n:'Серебро',d:[12,38],pk:23,cnt:1900,p:46,r:[.13,.24],q:10400,rar:2,ui:'#d4dde4',tint:[.75,.82,.9]},
 {id:'amethyst',n:'Аметист',d:[16,44],pk:29,cnt:1500,p:75,r:[.15,.27],q:2650,rar:2,ui:'#a866e8',tint:[.48,.16,.9]},
 {id:'gold',n:'Золото',d:[22,50],pk:36,cnt:1400,p:120,r:[.12,.22],q:19300,rar:3,ui:'#ffc93c',tint:[1,.62,.10]},
 {id:'emerald',n:'Изумруд',d:[30,56],pk:43,cnt:1050,p:190,r:[.13,.23],q:2760,rar:3,ui:'#2fd58a',tint:[.06,.85,.38]},
 {id:'ruby',n:'Рубин',d:[38,60],pk:50,cnt:850,p:310,r:[.12,.22],q:4000,rar:4,ui:'#ff3b5c',tint:[1,.07,.14]},
 {id:'diamond',n:'Алмаз',d:[45,60],pk:56,cnt:560,p:520,r:[.11,.19],q:3510,rar:5,ui:'#9fe8ff',tint:[.55,.9,1]},
 // жеоды дописаны в конец списка находок, чтобы номера старых камней в сохранениях не сдвинулись
 {id:'geode',n:'Жеода',d:[2,60],pk:30,cnt:0,p:0,r:[.19,.29],q:2300,rar:3,ui:'#ff9de2',tint:[.30,.12,.22]}];
// что лежит на какой глубине: [от, до, камней на м³, доли по видам: камень уголь медь железо серебро аметист золото изумруд рубин алмаз]
const DEPTH=[
 [0,2,.46,[76,19,5]],
 [2,5,.62,[62,26,12]],
 [5,10,.60,[24,30,36,10]],
 [10,15,.62,[18,12,24,36,10]],
 [15,20,.62,[15,6,13,32,28,6]],
 [20,26,.58,[14,0,3,16,33,27,7]],
 [26,32,.55,[13,0,0,5,20,35,23,4]],
 [32,38,.52,[12,0,0,0,9,17,39,21,2]],
 [38,45,.49,[11,0,0,0,0,6,23,37,20,3]],
 [45,52,.46,[11,0,0,0,0,0,9,23,38,19]],
 [52,60,.43,[11,0,0,0,0,0,0,15,37,37]]],GEO_EVERY=50;
const IT={n:0,x:null,y:null,z:null,r:null,t:null,s:null,seed:null,nx:null},BN=[20,31,20];let binH;
const T_GONE=1,T_LOOSE=2;
const bin=(x,y,z)=>clamp((x+20)/2|0,0,19)+20*(clamp((z+20)/2|0,0,19)+20*clamp((y+62)/2|0,0,30));
// Вторая раскладка руды. Номера старых камней менять нельзя: по ним записаны сохранения.
// Поэтому лишнее в каждом слое меняет вид на месте, а недостающее дописывается жилами в конец списка.
let TY1=TYPES.slice(),DP1=null;// виды и слои, по которым считается раскладка
function layOre(L,seed,free){const DEPTH=DP1,R=rngOf(seed+4242),V=38*38,sz=(t,k)=>lerp(TY1[t].r[0],TY1[t].r[1],k*k*.75+k*.25),turn=(l,t)=>{if(l[4]===t)return;l[6]=l[3];l[7]=l[4];l[4]=t;l[3]=sz(t,R())};
 const by=DEPTH.map(()=>[]);L.forEach((l,i)=>{const d=-l[1],b=DEPTH.findIndex(q=>d<q[1]);by[b<0?DEPTH.length-1:b].push(i)});
 DEPTH.forEach(([a,c,dn,sh],b)=>{const tot=Math.round(V*(c-a)*dn),geo=a<2?0:Math.round(tot/GEO_EVERY),sum=sh.reduce((x,y)=>x+y,0),q=[...Array(10)].map((_,t)=>Math.round((tot-geo)*(sh[t]||0)/sum));q.push(geo);
  const ix=by[b];for(let i=ix.length-1;i>0;i--){const j=R()*(i+1)|0;[ix[i],ix[j]]=[ix[j],ix[i]]}
  const over=[];for(const i of ix){const l=L[i],first=Math.hypot(l[0],l[2]-5.4)<1.1&&l[1]>-2.1;if(first&&l[4]!==10)continue;if(q[l[4]]>0)q[l[4]]--;else over.push(i)}
  const pick=()=>{let s=0;for(const v of q)s+=v;if(s<=0)return 0;let u=R()*s;for(let t=0;t<q.length;t++){if(u<q[t]){return t}u-=q[t]}return 0};
  for(const i of over){const t=pick();if(q[t]>0)q[t]--;turn(L[i],t)}
  for(let t=0;t<q.length;t++){let g=0;while(q[t]>0&&g++<9000){let x=R()*37-18.5,y=-lerp(a,c,R()),z=R()*37-18.5,d=norm([R()-.5,(R()-.5)*.7,R()-.5]);const m=t===0||t===10?1:R()<.3?1:3+(R()*5|0);for(let i=0;i<m&&q[t]>0;i++){const h=H(x,z);let Y=Math.min(y,h-.35);if(Math.abs(x)<18.6&&Math.abs(z)<18.6&&Y>-59.6&&-Y>=a&&-Y<c&&free(x,Y,z)){L.push([x,Y,z,sz(t,R()),t,R()*1e6|0]);q[t]--}const s=.5+R()*.55;x+=d[0]*s;y+=d[1]*s;z+=d[2]*s;d=norm(add(d,[(R()-.5)*.8,(R()-.5)*.6,(R()-.5)*.8]))}}}})}
// камни из старых сохранений (в рюкзаке, на витрине, уже откопанные) остаются тем, чем были
function keepOld(ids){for(const i of ids)if(i<IT.n1){IT.t[i]=IT.t0[i];IT.r[i]=IT.r0[i]}}
function genItems(seed){DP1=SITES[SITE].depth0||DEPTH;const TYPES=TY1,R=rngOf(seed),L=[];const free=(x,y,z)=>D(x,y,z)>.0;
 const put1=(t,x,y,z)=>{const T=TYPES[t];if(Math.abs(x)>18.6||Math.abs(z)>18.6)return;const h=H(x,z);if(y>h-.35)y=h-.35-R()*.5;if(y<-59.6)return;if(!free(x,y,z))return;const k=R();L.push([x,y,z,lerp(T.r[0],T.r[1],k*k*.75+k*.25),t,R()*1e6|0])};
 const dep=T=>{const a=R();const[lo,hi]=T.d;return R()<.75?T.pk+(a+R()-1)*(a<.5?T.pk-lo:hi-T.pk):lerp(lo,hi,R())};
 TYPES.forEach((T,t)=>{if(!t){for(let i=0;i<T.cnt*K_STONE;i++)put1(0,R()*38-19,-lerp(.3,59.5,Math.pow(R(),.85)),R()*38-19);return}
  let n=T.cnt*K_ORE|0;while(n>0){const m=R()<.3?1:3+(R()*6|0);let x=R()*37-18.5,y=-clamp(dep(T),T.d[0],T.d[1]),z=R()*37-18.5,d=norm([R()-.5,(R()-.5)*.7,R()-.5]);for(let i=0;i<m;i++,n--){put1(t,x,y,z);const s=.5+R()*.55;x+=d[0]*s;y+=d[1]*s;z+=d[2]*s;d=norm(add(d,[(R()-.5)*.8,(R()-.5)*.6,(R()-.5)*.8]))}}});
 // щедрое начало рядом с точкой старта
 for(let i=0;i<170;i++){const a=R()*TAU,q=Math.sqrt(R())*9;put1(R()<.38?1:R()<.72?2:0,Math.cos(a)*q,-.45-R()*5.4,3+Math.sin(a)*q)}
 for(const[t,x,y,z]of[[2,.05,-.55,5.4],[1,.42,-.95,5.15],[2,-.38,-1.2,5.3],[1,.1,-1.7,5.5],[2,.5,-1.95,5.7],[0,-.5,-.6,5.8]])put1(t,x,y,z);
 for(const C of CAVES)for(let i=0;i<26;i++){const d=norm([R()-.5,R()-.5,R()-.5]);let q=C.c.slice();for(let s=0;s<40&&D(...q)<.06;s++)q=add(q,mul(d,.15));const dd=-q[1],op=TYPES.map((T,t)=>t).filter(t=>t>1&&t<10&&dd>=TYPES[t].d[0]-2&&dd<=TYPES[t].d[1]);if(op.length)put1(op[R()*op.length|0],...q)}
 IT.n0=L.length;put1(10,.75,-2.35,4.5);put1(10,-2.1,-4.2,6.4);for(let i=0;i<760;i++)put1(10,R()*37-18.5,-lerp(3,59.4,R()),R()*37-18.5);
 IT.n1=L.length;layOre(L,seed,free);
 const n=IT.n=L.length;for(const k of['x','y','z','r'])IT[k]=new Float32Array(n);IT.t=new Uint8Array(n);IT.s=new Uint8Array(n);IT.sk=new Float32Array(n).fill(-1);IT.seed=new Uint32Array(n);IT.nx=new Int32Array(n);binH=new Int32Array(BN[0]*BN[1]*BN[2]).fill(-1);IT.t0=new Uint8Array(n);IT.r0=new Float32Array(n);
 L.forEach((l,i)=>{IT.x[i]=l[0];IT.y[i]=l[1];IT.z[i]=l[2];IT.r[i]=l[3];IT.t[i]=l[4];IT.seed[i]=l[5];IT.r0[i]=l[6]??l[3];IT.t0[i]=l[7]??l[4];const b=bin(l[0],l[1],l[2]);IT.nx[i]=binH[b];binH[b]=i});IT.o1=IT.t.slice();if(SITE>1)ore2()}
function itemsNear(x,y,z,r,all){const o=[],f=(v,a,m)=>clamp((v-a)/2|0,0,m-1);for(let j=f(y-r,-62,31);j<=f(y+r,-62,31);j++)for(let k=f(z-r,-20,20);k<=f(z+r,-20,20);k++)for(let i=f(x-r,-20,20);i<=f(x+r,-20,20);i++)for(let e=binH[i+20*(k+20*j)];e>=0;e=IT.nx[e])if(all||IT.s[e]!==T_GONE)o.push(e);return o}
// вес, чистота и цена образца
// i — номер камня или готовая карточка образца, привезённого с другого участка
function info(i){if(typeof i==='object')return{...i,T:TYPES[i.t]};const T=TYPES[IT.t[i]],R=rngOf(IT.seed[i]),r=IT.r[i],w=T.q*Math.pow(r*.34,3)*4.19,pu=T.rar?Math.round(38+61*Math.pow(R(),.8)):Math.round(20+60*R()),rm=(T.r[0]+T.r[1])/2;return{t:IT.t[i],T,w,pu,sz:r*200,v:T.p?Math.max(1,Math.round(T.p*SITES[SITE].k*Math.pow(r/rm,1.9)*(.5+pu/100)*(SITE===3&&IT.t[i]===1&&IT.seed[i]%6===0?3:1))):0,bug:SITE===3&&IT.t[i]===1&&IT.seed[i]%6===0}}
// открытые образцы: видны, их можно взять
const seen=new Set();
function exposed(i){return D(IT.x[i],IT.y[i],IT.z[i])<IT.r[i]*.72}
function refreshItems(x,y,z,r){for(const i of itemsNear(x,y,z,r+.7)){IT.sk[i]=-1;const dx=IT.x[i]-x,dy=IT.y[i]-y,dz=IT.z[i]-z;if(dx*dx+dy*dy+dz*dz>(r+.6)**2&&!seen.has(i))continue;if(exposed(i)){seen.add(i);const cy=IT.y[i];if(D(IT.x[i],cy,IT.z[i])<-IT.r[i]*.45){let Y=cy;while(Y>-59&&D(IT.x[i],Y-IT.r[i]*.7,IT.z[i])<0)Y-=.05;if(cy-Y>.08&&!falling.some(q=>q.i===i))falling.push({i,to:Y,v:0})}}}}
const falling=[],moved={};
