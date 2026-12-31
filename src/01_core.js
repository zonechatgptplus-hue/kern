// ───────── математика ─────────
const TAU=Math.PI*2,clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,sstep=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],
 dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(a[0],a[1],a[2]),
 norm=a=>{const l=len(a)||1;return[a[0]/l,a[1]/l,a[2]/l]},mix3=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
// направление вечернего солнца: от него отсчитываются часы
const SUN=norm([-.72,.44,.34]);
const I4=()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
function mm(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o}
const mT=(x,y,z)=>{const m=I4();m[12]=x;m[13]=y;m[14]=z;return m},mS=(x,y=x,z=x)=>{const m=I4();m[0]=x;m[5]=y;m[10]=z;return m},
 mRx=a=>{const m=I4(),c=Math.cos(a),s=Math.sin(a);m[5]=c;m[6]=s;m[9]=-s;m[10]=c;return m},mRy=a=>{const m=I4(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[2]=-s;m[8]=s;m[10]=c;return m},
 mRz=a=>{const m=I4(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[1]=s;m[4]=-s;m[5]=c;return m},mmm=(...a)=>a.reduce(mm);
const xf=(m,p)=>[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]],
 xd=(m,p)=>[m[0]*p[0]+m[4]*p[1]+m[8]*p[2],m[1]*p[0]+m[5]*p[1]+m[9]*p[2],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]];
// матрица, у которой ось Y смотрит вдоль d
function mAlong(p,d,s=1){d=norm(d);const a=Math.abs(d[1])>.95?[1,0,0]:[0,1,0],x=norm(cross(a,d)),z=cross(x,d);return new Float32Array([x[0]*s,x[1]*s,x[2]*s,0,d[0]*s,d[1]*s,d[2]*s,0,z[0]*s,z[1]*s,z[2]*s,0,p[0],p[1],p[2],1])}
function persp(f,a,n,z){const t=1/Math.tan(f/2),o=new Float32Array(16);o[0]=t/a;o[5]=t;o[10]=(z+n)/(n-z);o[11]=-1;o[14]=2*z*n/(n-z);return o}
function ortho(l,r,b,t,n,f){const o=I4();o[0]=2/(r-l);o[5]=2/(t-b);o[10]=-2/(f-n);o[12]=-(r+l)/(r-l);o[13]=-(t+b)/(t-b);o[14]=-(f+n)/(f-n);return o}
// обратная для поворот+перенос
function invR(m){const o=I4();for(let i=0;i<3;i++)for(let j=0;j<3;j++)o[i*4+j]=m[j*4+i];for(let j=0;j<3;j++)o[12+j]=-(m[j*4]*m[12]+m[j*4+1]*m[13]+m[j*4+2]*m[14]);return o}
function lookAt(e,t){const z=norm(sub(e,t)),x=norm(cross([0,1,0],z)),y=cross(z,x);return new Float32Array([x[0],x[1],x[2],0,y[0],y[1],y[2],0,z[0],z[1],z[2],0,e[0],e[1],e[2],1])}
const rngOf=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function h3(x,y,z){let h=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(z,2147483647-1274126177)|0;h=Math.imul(h^h>>>13,1274126177);h=Math.imul(h^h>>>16,2246822519);return((h^h>>>13)>>>0)/4294967296}
function vn(x,y,z){const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);x-=i;y-=j;z-=k;x=x*x*(3-2*x);y=y*y*(3-2*y);z=z*z*(3-2*z);
 const a=lerp(lerp(h3(i,j,k),h3(i+1,j,k),x),lerp(h3(i,j+1,k),h3(i+1,j+1,k),x),y),b=lerp(lerp(h3(i,j,k+1),h3(i+1,j,k+1),x),lerp(h3(i,j+1,k+1),h3(i+1,j+1,k+1),x),y);return lerp(a,b,z)}
const fbm=(x,y,z,o=4)=>{let s=0,a=.5,n=0;for(;o--;){s+=a*vn(x,y,z);n+=a;a*=.5;x*=2.03;y*=2.03;z*=2.03}return s/n};
const hex=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)/255,(n>>8&255)/255,(n&255)/255].map(c=>Math.pow(c,2.2))};

// ───────── WebGL2 ─────────
const cv=document.getElementById('c');
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:!!window.KERN_TEST});
const HDR=gl&&(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float'));if(gl)gl.getExtension('OES_texture_float_linear');
function prog(vs,fs){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\n'+GXH+'precision highp float;precision highp int;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error(gl.getShaderInfoLog(o)+'\n'+s.split('\n').map((l,i)=>i+2+': '+l).join('\n').slice(0,9000));gl.attachShader(p,o)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);let tu=0;gl.useProgram(p);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i),nm=a.name.replace('[0]','');u[nm]={l:gl.getUniformLocation(p,a.name),t:a.type,s:a.size};if(a.type===gl.SAMPLER_2D||a.type===gl.SAMPLER_2D_SHADOW){u[nm].unit=tu;gl.uniform1i(u[nm].l,tu++)}}
 return{p,u}}
function setU(P,o){for(const k in o){const u=P.u[k];if(!u)continue;const v=o[k];switch(u.t){case gl.FLOAT:u.s>1?gl.uniform1fv(u.l,v):gl.uniform1f(u.l,v);break;case gl.INT:gl.uniform1i(u.l,v);break;case gl.FLOAT_VEC2:gl.uniform2fv(u.l,v);break;case gl.FLOAT_VEC3:gl.uniform3fv(u.l,v);break;case gl.FLOAT_VEC4:gl.uniform4fv(u.l,v);break;case gl.FLOAT_MAT4:gl.uniformMatrix4fv(u.l,false,v);break;default:gl.activeTexture(gl.TEXTURE0+u.unit);gl.bindTexture(gl.TEXTURE_2D,v)}}}
const buf=(d,t=gl.ARRAY_BUFFER,h=gl.STATIC_DRAW)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,h);return b};

// ───────── построитель геометрии: pos3 nrm3 col3 mat uv ─────────
const M={matte:0,wood:1,metal:2,crystal:3,leaf:4,glow:5,rock:6,sign:7,plastic:8,mount:9,cloth:10,skin:11,slv:12,paint:13,glv:14,rub:15,scr:16};
class Geo{
 constructor(){this.v=[];this.i=[];this.m=I4();this.st=[]}
 push(m){this.st.push(this.m);this.m=mm(this.m,m);return this}pop(){this.m=this.st.pop();return this}
 get n(){return this.v.length/12}
 vt(p,n,c,mt,u=0,w=0){p=xf(this.m,p);n=norm(xd(this.m,n));this.v.push(p[0],p[1],p[2],n[0],n[1],n[2],c[0],c[1],c[2],mt,u,w);return this.n-1}
 tri(a,b,c,col,mt){const n=cross(sub(b,a),sub(c,a)),k=this.n;this.vt(a,n,col,mt,a[0],a[1]);this.vt(b,n,col,mt,b[0],b[1]);this.vt(c,n,col,mt,c[0],c[1]);this.i.push(k,k+1,k+2)}
 quad(a,b,c,d,col,mt,uv){const n=cross(sub(b,a),sub(c,a)),k=this.n;uv=uv||[[0,0],[1,0],[1,1],[0,1]];[a,b,c,d].forEach((p,q)=>this.vt(p,n,col,mt,uv[q][0],uv[q][1]));this.i.push(k,k+1,k+2,k,k+2,k+3)}
 // брус с фаской по цвету; волокно вдоль длинной стороны
 box(x,y,z,sx,sy,sz,col,mt=0,rot){const s=[sx/2,sy/2,sz/2],L=sx>=sy&&sx>=sz?0:sy>=sz?1:2,o=Math.random()*7,j=mt===M.wood?.85+Math.random()*.3:1,cc=col.map(c=>c*j);this.push(rot?mm(mT(x,y,z),rot):mT(x,y,z));
  for(let a=0;a<3;a++)for(const g of[-1,1]){const u=(a+1)%3,w=(a+2)%3,P=(p,q)=>{const r=[0,0,0];r[a]=s[a]*g;r[u]=s[u]*p;r[w]=s[w]*q;return r};
   const q=g>0?[P(-1,-1),P(1,-1),P(1,1),P(-1,1)]:[P(-1,1),P(1,1),P(1,-1),P(-1,-1)];
   this.quad(...q,cc,mt,q.map(p=>L===u?[p[u]+o,p[w]+o]:L===w?[p[w]+o,p[u]+o]:[p[u]*.4+o,p[w]+o]))}
  this.pop();return this}
 cyl(a,b,r0,r1,seg,col,mt=0,cap=true){const L=len(sub(b,a));this.push(mAlong(a,sub(b,a)));const k=this.n,sl=(r0-r1)/L,o=Math.random()*5;
  for(let i=0;i<=seg;i++){const t=i/seg*TAU,c=Math.cos(t),s=Math.sin(t);this.vt([c*r0,0,s*r0],[c,sl,s],col,mt,o,t*r0+o);this.vt([c*r1,L,s*r1],[c,sl,s],col,mt,o+L,t*r0+o)}
  for(let i=0;i<seg;i++){const q=k+i*2;this.i.push(q,q+1,q+3,q,q+3,q+2)}
  if(cap)for(const[y,r,g]of[[0,r0,-1],[L,r1,1]])if(r>.001){const c=this.vt([0,y,0],[0,g,0],col,mt,0,0),e=this.n;for(let i=0;i<=seg;i++){const t=i/seg*TAU;this.vt([Math.cos(t)*r,y,Math.sin(t)*r],[0,g,0],col,mt,Math.cos(t)*r,Math.sin(t)*r)}for(let i=0;i<seg;i++)g>0?this.i.push(c,e+i+1,e+i):this.i.push(c,e+i,e+i+1)}
  this.pop();return this}
 lathe(pts,seg,col,mt=0){const k=this.n,m=pts.length;for(let j=0;j<m;j++){const a=pts[Math.max(0,j-1)],b=pts[Math.min(m-1,j+1)],dx=b[0]-a[0],dy=b[1]-a[1];for(let i=0;i<=seg;i++){const t=i/seg*TAU;this.vt([Math.cos(t)*pts[j][0],pts[j][1],Math.sin(t)*pts[j][0]],[Math.cos(t)*dy,-dx,Math.sin(t)*dy],pts[j][2]||col,mt,pts[j][1],t)}}
  for(let j=0;j<m-1;j++)for(let i=0;i<seg;i++){const a=k+j*(seg+1)+i,b=a+seg+1;this.i.push(a,b,b+1,a,b+1,a+1)}return this}
 tube(pts,r,seg,col,mt=0){for(let i=0;i<pts.length-1;i++)this.cyl(pts[i],pts[i+1],r,r,seg,col,mt,i===0||i===pts.length-2);return this}
 // кристалл: шестигранная призма с остриём
 crystal(p,d,r,h,col,mt=M.crystal,seg=6){this.push(mAlong(p,d));const y1=h*.72;for(let i=0;i<seg;i++){const a=i/seg*TAU,b=(i+1)/seg*TAU,A=[Math.cos(a)*r,0,Math.sin(a)*r],B=[Math.cos(b)*r,0,Math.sin(b)*r],A1=[A[0]*.92,y1,A[2]*.92],B1=[B[0]*.92,y1,B[2]*.92],c=col.map(q=>q*(.75+.5*((i*7)%5)/5));this.quad(A,A1,B1,B,c,mt);this.tri(A1,[r*.12,h,0],B1,c.map(q=>q*1.15),mt)}this.pop();return this}
 // комок из икосферы с шумом
 blob(p,r,n,seed,colf,mt=M.rock,amp=.35,flat=false,sq=[1,1,1]){const g=ico(n),k=this.n,D=q=>{const d=1+amp*(fbm(q[0]*1.6+seed,q[1]*1.6+seed*1.7,q[2]*1.6,3)-.5)*2;return[p[0]+q[0]*r*d*sq[0],p[1]+q[1]*r*d*sq[1],p[2]+q[2]*r*d*sq[2]]},P=g.v.map(D);
  if(flat){for(const t of g.t){const c=mul(add(add(g.v[t[0]],g.v[t[1]]),g.v[t[2]]),1/3);this.tri(P[t[0]],P[t[1]],P[t[2]],colf(c),mt)}return this}
  const N=P.map(()=>[0,0,0]);for(const t of g.t){const n=cross(sub(P[t[1]],P[t[0]]),sub(P[t[2]],P[t[0]]));for(const q of t)N[q]=add(N[q],n)}P.forEach((q,i)=>this.vt(q,N[i],colf(g.v[i]),mt,q[0],q[1]));for(const t of g.t)this.i.push(k+t[0],k+t[1],k+t[2]);return this}
 addNets(o,mt,colf){const k=this.n;for(let i=0;i<o.p.length;i+=3){const p=[o.p[i],o.p[i+1],o.p[i+2]],c=colf(p);this.vt(p,[o.n[i],o.n[i+1],o.n[i+2]],c,c[3]??mt,p[0],p[1])}for(const t of o.i)this.i.push(k+t);return this}
}
const icoC={};function ico(n){if(icoC[n])return icoC[n];const t=(1+Math.sqrt(5))/2;let v=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].map(norm),f=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
 for(;n--;){const m={},g=[],e=(a,b)=>{const k=a<b?a+'_'+b:b+'_'+a;return m[k]??=(v.push(norm(add(v[a],v[b]))),v.length-1)};for(const[a,b,c]of f){const x=e(a,b),y=e(b,c),z=e(c,a);g.push([a,x,z],[b,y,x],[c,z,y],[x,y,z])}f=g}return icoC[arguments[0]]={v,t:f}}
// поверхность произвольной формы (внутри >0) — для перчатки, лопатки, самородков
function nets(fn,mn,mx,c){const n=[0,1,2].map(a=>Math.ceil((mx[a]-mn[a])/c)+1),[X,Y,Z]=n,S=new Float32Array(X*Y*Z),at=(i,j,k)=>i+X*(j+Y*k);
 for(let k=0;k<Z;k++)for(let j=0;j<Y;j++)for(let i=0;i<X;i++)S[at(i,j,k)]=fn(mn[0]+i*c,mn[1]+j*c,mn[2]+k*c);
 const id=new Int32Array(X*Y*Z).fill(-1),p=[],nn=[],ix=[];
 for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){let x=0,y=0,z=0,q=0;const E=(a,b,ox,oy,oz,ax)=>{const A=S[a],B=S[b];if(A>0!==B>0){const t=A/(A-B);x+=ox+(ax===0?t:0);y+=oy+(ax===1?t:0);z+=oz+(ax===2?t:0);q++}};
  for(let u=0;u<2;u++)for(let w=0;w<2;w++){E(at(i,j+u,k+w),at(i+1,j+u,k+w),0,u,w,0);E(at(i+u,j,k+w),at(i+u,j+1,k+w),u,0,w,1);E(at(i+u,j+w,k),at(i+u,j+w,k+1),u,w,0,2)}
  if(!q)continue;id[at(i,j,k)]=p.length/3;const P=[mn[0]+(i+x/q)*c,mn[1]+(j+y/q)*c,mn[2]+(k+z/q)*c],e=c*.6;p.push(...P);const g=norm([fn(P[0]-e,P[1],P[2])-fn(P[0]+e,P[1],P[2]),fn(P[0],P[1]-e,P[2])-fn(P[0],P[1]+e,P[2]),fn(P[0],P[1],P[2]-e)-fn(P[0],P[1],P[2]+e)]);nn.push(...g)}
 for(let k=1;k<Z-1;k++)for(let j=1;j<Y-1;j++)for(let i=1;i<X-1;i++){const a=S[at(i,j,k)]>0,Q=(b,v0,v1,v2,v3)=>{if(a===b)return;a?ix.push(v0,v1,v2,v0,v2,v3):ix.push(v0,v2,v1,v0,v3,v2)};
  Q(S[at(i+1,j,k)]>0,id[at(i,j-1,k-1)],id[at(i,j,k-1)],id[at(i,j,k)],id[at(i,j-1,k)]);Q(S[at(i,j+1,k)]>0,id[at(i-1,j,k-1)],id[at(i-1,j,k)],id[at(i,j,k)],id[at(i,j,k-1)]);Q(S[at(i,j,k+1)]>0,id[at(i-1,j-1,k)],id[at(i,j-1,k)],id[at(i,j,k)],id[at(i-1,j,k)])}
 return{p,n:nn,i:ix}}
// ── простые версии модели: точки, что ближе заданного шага, сливаются в одну. Вершины те же, меняется только список треугольников
// L — [сдвиг, сколько, шаг в метрах]. Издали треугольник мельче точки экрана, и подробность там только мешает
const LSTEP=[110,55,26,13];
function lods(g,r){const n=g.n,I=g.i,V=g.v,out=[];let pc=I.length;if(pc<7500||!(r>0))return out;const hs=1<<Math.ceil(Math.log2(n*2)),T=new Int32Array(hs),rp=new Int32Array(n),X=new Int32Array(n),Y=new Int32Array(n),Z=new Int32Array(n),W=new Int32Array(n),B=new Uint32Array(pc),s=v=>v>.45?2:v<-.45?1:0;
 for(let i=0,o=0;i<n;i++,o+=12)W[i]=s(V[o+3])+3*s(V[o+4])+9*s(V[o+5])+27*(V[o+9]|0)+800*((V[o+6]*5|0)+7*(V[o+7]*5|0)+49*(V[o+8]*5|0));
 for(const k of LSTEP){const e=r/k,q=1/e;T.fill(-1);for(let i=0,o=0;i<n;i++,o+=12){const x=X[i]=Math.floor(V[o]*q),y=Y[i]=Math.floor(V[o+1]*q),z=Z[i]=Math.floor(V[o+2]*q),w=W[i];let h=Math.imul(x,73856093)^Math.imul(y,19349663)^Math.imul(z,83492791)^Math.imul(w,2654435761);h=(h^h>>>15)&(hs-1);for(;;){const j=T[h];if(j<0){T[h]=rp[i]=i;break}if(X[j]===x&&Y[j]===y&&Z[j]===z&&W[j]===w){rp[i]=j;break}h=(h+1)&(hs-1)}}
  let m=0;for(let t=0;t<I.length;t+=3){const a=rp[I[t]],b=rp[I[t+1]],c=rp[I[t+2]];if(a!==b&&b!==c&&a!==c){B[m]=a;B[m+1]=b;B[m+2]=c;m+=3}}
  if(m&&m<pc*.8){out.push([B.slice(0,m),e]);pc=m}}
 return out}
// меш + экземпляры (матрица 3×4 + оттенок и доля дневного света)
function mesh(g,max=1,nl=0){gl.bindVertexArray(null);const bb=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let o=0;o<g.v.length;o+=12)for(let k=0;k<3;k++){const q=g.v[o+k];if(q<bb[k])bb[k]=q;if(q>bb[k+3])bb[k+3]=q}
 const bs=g.v.length?[(bb[0]+bb[3])/2,(bb[1]+bb[4])/2,(bb[2]+bb[5])/2,Math.hypot(bb[3]-bb[0],bb[4]-bb[1],bb[5]-bb[2])/2]:null,W4=g.n>65535,LD=nl?[]:lods(g,bs?bs[3]:0),IX=new(W4?Uint32Array:Uint16Array)(LD.reduce((s,q)=>s+q[0].length,g.i.length)),L=[[0,g.i.length,0]];IX.set(g.i);{let o=g.i.length;for(const[b,e]of LD){IX.set(b,o);L.push([o*(W4?4:2),b.length,e]);o+=b.length}}
 const vb=buf(new Float32Array(g.v)),ib=buf(IX,gl.ELEMENT_ARRAY_BUFFER),va=gl.createVertexArray();gl.bindVertexArray(va);gl.bindBuffer(gl.ARRAY_BUFFER,vb);
 [[0,3,0],[1,3,12],[2,3,24],[3,3,36]].forEach(([l,n,o])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,48,o)});gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);
 const d=new Float32Array(max*16),nb=buf(d,gl.ARRAY_BUFFER,gl.DYNAMIC_DRAW);for(let i=0;i<4;i++){gl.enableVertexAttribArray(5+i);gl.vertexAttribPointer(5+i,4,gl.FLOAT,false,64,i*16);gl.vertexAttribDivisor(5+i,1)}gl.bindVertexArray(null);
 return{bb,bs,L,lv:0,va,nb,d,max,c:g.i.length,t:g.n>65535?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT,n:0,dirty:true}}
function put(m,i,x,r=1,g=1,b=1,w=1){const d=m.d,o=i*16;d[o]=x[0];d[o+1]=x[1];d[o+2]=x[2];d[o+3]=r;d[o+4]=x[4];d[o+5]=x[5];d[o+6]=x[6];d[o+7]=g;d[o+8]=x[8];d[o+9]=x[9];d[o+10]=x[10];d[o+11]=b;d[o+12]=x[12];d[o+13]=x[13];d[o+14]=x[14];d[o+15]=w;m.dirty=true}
const push=(m,x,r,g,b,w)=>{if(m.n<m.max)put(m,m.n++,x,r,g,b,w)};
function draw(m){if(!m.n)return;if(m.dirty){gl.bindBuffer(gl.ARRAY_BUFFER,m.nb);gl.bufferSubData(gl.ARRAY_BUFFER,0,m.d,0,m.n*16);m.dirty=false}gl.bindVertexArray(m.va);const l=m.lv?m.L[m.lv]:null;gl.drawElementsInstanced(gl.TRIANGLES,l?l[1]:m.c,m.t,l?l[0]:0,m.n)}
