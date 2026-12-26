// ───────── намёк на четвёртую главу: «Тишина» ─────────
// Своя сцена: станция у (0,0,10), кратер с провалом у (0,-82), восемь цепочек следов между ними.
// Собирается кусками, пока идёт финал третьей главы, и удаляется сразу после ролика
let MN4=null,MNQ=null;
const mnL=norm([-.74,.255,-.50]),mnC=[0,-82],mnR=27,mnH=7.6,mnN=768,mnS=232,mnZ=-34;// солнце, кратер, провал, сетка высот
const mnFl=-6.4;// дно кратера
// ── высоты: пологие холмы, кратеры, ровная площадка у станции и коридор под следы ──
const mnBase=(x,z)=>{const r=Math.hypot(x-mnC[0],z-mnC[1])/mnR,flat=sstep(15,36,Math.hypot(x,z-10))*Math.max(sstep(8,22,Math.abs(x)),sstep(6,24,z),r<1?1:0);
 let h=3.4*(fbm(x*.017+5,z*.017,3,3)-.5)*2*flat+.55*(fbm(x*.10,z*.10,7,3)-.5)*Math.max(.18,flat);
 if(r<1)h=h*.3+lerp(mnFl,2.5,sstep(.46,1,r))+.5*(fbm(x*.22,z*.22,2,3)-.5);else h+=2.5*Math.exp(-(r-1)*3.6);return h},
 mnFar=(x,z)=>{const r=Math.hypot(x,z-mnZ),a=Math.atan2(z-mnZ,x),k=sstep(150,330,r)*(1-.5*sstep(380,520,r));return k*(16+58*Math.pow(fbm(Math.cos(a)*2.1+4,Math.sin(a)*2.1+r*.004,1.5,4),1.6))-r*r/16000};
let mnHT=null;
function mnHeights(){const N=mnN,A=mnHT=new Float32Array(N*N),n=257,B=new Float32Array(n*n);for(let j=0;j<n;j++)for(let i=0;i<n;i++)B[i+j*n]=mnBase((i/(n-1)-.5)*mnS,(j/(n-1)-.5)*mnS+mnZ);
 for(let j=0;j<N;j++){const v=(j+.5)/N*(n-1),b=Math.min(n-2,v|0),f=v-b;for(let i=0;i<N;i++){const u=(i+.5)/N*(n-1),a=Math.min(n-2,u|0),e=u-a,k=a+b*n;A[i+j*N]=lerp(lerp(B[k],B[k+1],e),lerp(B[k+n],B[k+n+1],e),f)}}
 // кратеры: чаша, острый край, пологий вал снаружи
 const R=rngOf(41),px=mnS/N;for(let q=0;q<260;q++){const t=R()*TAU,d=Math.sqrt(R())*106,r=.8+Math.pow(R(),3.4)*12,x=Math.cos(t)*d,z=mnZ+Math.sin(t)*d,age=.35+.65*R();if(Math.abs(x)<8.5+r*1.3&&z>mnC[1]&&z<4+r)continue;if(Math.hypot(x,z-10)<20+r*1.3)continue;if(Math.hypot(x-mnC[0],z-mnC[1])<mnR*1.12+r*1.2)continue;
  const w=r*1.9,i0=Math.max(0,((x-w)/mnS+.5)*N|0),i1=Math.min(N-1,((x+w)/mnS+.5)*N|0),j0=Math.max(0,((z-w-mnZ)/mnS+.5)*N|0),j1=Math.min(N-1,((z+w-mnZ)/mnS+.5)*N|0),D_=r*.36*age;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const X=((i+.5)/N-.5)*mnS-x,Z=((j+.5)/N-.5)*mnS+mnZ-z,s=Math.hypot(X,Z)/r;if(s<1.9)A[i+j*N]+=D_*(s<1?lerp(-1,.24,Math.pow(s,2.6)):.24*(Math.exp(-(s-1)*3.4)-.047))}}}
const mnY=(x,z)=>{const N=mnN,u=clamp((x/mnS+.5)*N-.5,0,N-1.01),v=clamp(((z-mnZ)/mnS+.5)*N-.5,0,N-1.01),a=u|0,b=v|0,e=u-a,f=v-b,k=a+b*N,A=mnHT;return lerp(lerp(A[k],A[k+1],e),lerp(A[k+N],A[k+N+1],e),f)};
function mnGround(){const n=232,V=new Float32Array((n+1)*(n+1)*6),I=new Uint32Array(n*n*6),w=u=>{const a=Math.abs(u);return Math.sign(u)*(78*a+400*Math.pow(a,3.6))},Y=(x,z)=>{const e=Math.max(Math.abs(x),Math.abs(z-mnZ));return e<mnS/2-1?mnY(x,z)+mnFar(x,z):mnBase(x,z)+mnFar(x,z)};
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const x=w(i/n*2-1),z=w(j/n*2-1)+mnZ-8,k=(i+j*(n+1))*6;V[k]=x;V[k+1]=Y(x,z);V[k+2]=z}
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const k=(i+j*(n+1))*6,a=(Math.max(0,i-1)+j*(n+1))*6,b=(Math.min(n,i+1)+j*(n+1))*6,c=(i+Math.max(0,j-1)*(n+1))*6,d=(i+Math.min(n,j+1)*(n+1))*6,q=norm(cross([V[d]-V[c],V[d+1]-V[c+1],V[d+2]-V[c+2]],[V[b]-V[a],V[b+1]-V[a+1],V[b+2]-V[a+2]]));V[k+3]=q[0];V[k+4]=q[1];V[k+5]=q[2]}
 let k=0;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=i+j*(n+1),b=a+n+1;I[k++]=a;I[k++]=b;I[k++]=b+1;I[k++]=a;I[k++]=b+1;I[k++]=a+1}
 gl.bindVertexArray(null);const vb=buf(V),ib=buf(I,gl.ELEMENT_ARRAY_BUFFER),va=gl.createVertexArray();gl.bindVertexArray(va);gl.bindBuffer(gl.ARRAY_BUFFER,vb);for(const[l,o]of[[0,0],[1,12]]){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,3,gl.FLOAT,false,24,o)}gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bindVertexArray(null);return{va,nb:vb,c:I.length}}
// восемь фигур стоят кругом у самого края провала, лицом внутрь
const mnFR=9.6,mnF8=i=>{const a=(i+.5)/8*TAU,x=mnC[0]+Math.sin(a)*mnFR,z=mnC[1]+Math.cos(a)*mnFR;return{a,p:[x,mnY(x,z)-.02,z],yaw:a+Math.PI}};

// ── шейдеры ──
const MNG=`uniform vec3 uCam,uL,uHc;uniform float uTime,uHp,uEr,uEp;uniform vec3 uEd,uEl;uniform sampler2D uN,uT;
const vec3 SC=vec3(6.6,6.35,6.0);
// Земля в небе: океан, облака, тонкая голубая кромка. На тёмной стороне три огня
vec4 earth(vec3 D){float c=dot(D,uEd);if(c<.5)return vec4(0.);vec3 r=normalize(cross(vec3(0,1,0),uEd)),u=cross(uEd,r);r=-r;vec2 q=vec2(dot(D,r),dot(D,u))/uEr;float l=length(q),px=fwidth(l);vec4 o=vec4(0.);
 vec3 Le=vec3(dot(uEl,r),dot(uEl,u),-dot(uEl,uEd));
 if(l<1.15){vec3 n=vec3(q,sqrt(max(1.-l*l,0.)));vec3 w=vec3(n.x*.92+n.y*.39,n.y*.92-n.x*.39,n.z);float lo=atan(w.x,w.z)/6.28318+.11+uTime*.0006,la=asin(clamp(w.y,-1.,1.))/3.14159;vec2 g=vec2(lo,la);
  float ld=texture(uN,g*vec2(1.,.9)+.13).r*.62+texture(uN,g*vec2(3.,2.6)+.4).r*.28+texture(uN,g*vec2(9.,8.)).r*.10,land=smoothstep(.515,.545,ld);
  vec2 wp=vec2(texture(uN,g*vec2(2.,2.2)+.7).r,texture(uN,g*vec2(2.,2.2)+.2).r)-.5;float cl=texture(uN,g*vec2(2.,3.6)+wp*.42).r*.6+texture(uN,g*vec2(6.,9.)+wp*.9).r*.28+texture(uN,g*vec2(19.,25.)+wp*1.6).r*.14;cl=smoothstep(.44,.80,cl+.08*sin(la*17.+wp.x*5.))*(.72+.5*texture(uN,g*vec2(31.,40.)+wp).r);
  vec3 s=mix(vec3(.010,.050,.150),mix(vec3(.10,.135,.050),vec3(.30,.215,.115),smoothstep(.05,.22,abs(la)*-1.+.30+.2*wp.y)),land);s=mix(s,vec3(.62),smoothstep(.36,.42,abs(la)+.05*wp.x));s=mix(s,vec3(.86,.89,.93),cl*.94);
  float d=dot(n,Le),k=smoothstep(-.06,.22,d)*(.12+.88*max(d,0.));o.rgb=s*k*2.5+vec3(.12,.34,.95)*pow(1.-n.z,2.6)*smoothstep(-.18,.35,d)*1.5;
  float nt=smoothstep(.06,-.10,d);for(int i=0;i<3;i++){vec2 e=i==0?vec2(.42,.30):i==1?vec2(.55,-.16):vec2(.17,.80);e=e*.86;float z=length(q-e);o.rgb+=vec3(1.,.86,.62)*uEp*(exp(-z*z*900.)*3.2+exp(-z*z*70.)*.22)*(.4+.6*nt);}
  o.a=clamp((1.-l)/max(px*1.6,1e-5),0.,1.);o.rgb*=o.a;}
 o.rgb+=vec3(.06,.20,.62)*exp(-max(l-1.,0.)*24.)*step(1.,l)*smoothstep(-.3,.5,dot(normalize(q),Le.xy))*.55;return o;}
vec3 bmp(vec3 P,vec3 N,float h,float k){vec3 dx=dFdx(P),dy=dFdy(P),a=cross(dy,N),b=cross(N,dx);float e=dot(dx,a);if(abs(e)<1e-14)return N;vec3 g=sign(e)*(dFdx(h)*a+dFdy(h)*b);return normalize(abs(e)*N-g*k);}
// лунный грунт: светит почти ровно, без блика, ярче всего против солнца
float reg(vec3 N,vec3 V){float a=max(dot(N,uL),0.),b=max(dot(N,V),0.),s=max(dot(V,uL),0.);return mix(a,a/(a+b+.10),.55)*(1.+.55*pow(s,14.));}
`,MNS=`uniform highp sampler2DShadow uSh;uniform mat4 uSM;
float shm(vec3 P,vec3 N,float b){vec4 q=uSM*vec4(P+N*b,1.);vec3 s=q.xyz*.5+.5;if(s.x<.004||s.y<.004||s.x>.996||s.y>.996||s.z>1.)return 1.;float t=1./${SH}.;s.z-=.0009;return .25*(texture(uSh,vec3(s.xy+t*vec2(-1.1,-.4),s.z))+texture(uSh,vec3(s.xy+t*vec2(.4,-1.1),s.z))+texture(uSh,vec3(s.xy+t*vec2(1.1,.4),s.z))+texture(uSh,vec3(s.xy+t*vec2(-.4,1.1),s.z)));}
const vec2 MC=vec2(${mnC[0]}.,${mnC[1]}.);
// свет Сердца снизу и из самого провала
vec3 hrt(vec3 P,vec3 N,float w){vec3 L=vec3(MC.x,${(mnFl-.9).toFixed(1)},MC.y)-P;float q=dot(L,L);return uHc*uHp*max((dot(N,normalize(L))+w)/(1.+w),0.)*(210./(26.+q));}
// тёплый свет из открытого шлюза
float dr(vec3 P){vec3 L=vec3(0.,2.05,3.9)-P;float z=max(L.z,0.),a=abs(P.x)/(.46+z*.20),b=(P.y-1.2)/(.95+z*.24)+0.;return step(.3,z)*smoothstep(1.12,.80,a)*7.5/(1.6+z*z*.34);}
`;
// повторяемая плитка кратеров: наклон, высота, светлые выбросы
const MNT_=`in vec2 vU;out vec4 o;uniform sampler2D uN;
vec3 h3_(vec2 p,float s){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)+s);q+=dot(q,q.yzx+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
float pr(float d){return d<1.?mix(-1.,.23,pow(d,2.4)):.23*exp(-(d-1.)*4.2);}
void main(){vec2 G=vec2(0.);float H=0.,A=0.;for(int s=0;s<6;s++){float m=s==0?3.:s==1?6.:s==2?12.:s==3?25.:s==4?51.:101.;vec2 x=vU*m,n=floor(x);for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 c=n+vec2(i,j);vec3 r=h3_(mod(c,m),float(s)*.137+.05),e=h3_(mod(c,m),float(s)*.211+.61);if(e.x>(s<2?.62:.80))continue;float R=.12+.34*r.z*r.z;vec2 v=x-(c+.18+.64*r.xy);float l=length(v),d=l/R;if(d>2.3)continue;float k=.34*(.28+.72*e.y);vec2 u=v/max(l,1e-4);float w=smoothstep(2.3,1.6,d);G+=u*(pr(d+.02)-pr(max(d-.02,0.)))/.04*k*w;H+=pr(d)*k*R/m*w;A+=step(.80,e.y)*exp(-max(d-1.,0.)*2.2)*(.4+.6*step(.5,fract(atan(v.y,v.x)*2.7+e.z)))*.5*step(s<4?0.:1.,1.);}}
 vec2 a=texture(uN,vU*2.).rg-.5;o=vec4(clamp(G*.42+.5,0.,1.),clamp(H*6.+.62,0.,1.),clamp(.42+A*.5+(texture(uN,vU*3.).r-.5)*.5,0.,1.));}`;
// запечённый свет: тени от рельефа и затенение в чашах
const MNLB=`in vec2 vU;out vec4 o;uniform sampler2D uHt;uniform vec3 uL;void main(){float h=texture(uHt,vU).r,s=1.,t=.35;vec2 d=uL.xz/length(uL.xz);float e=uL.y/length(uL.xz);for(int i=0;i<70;i++){vec2 u=vU+d*t/${mnS}.;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)break;float g=h+.04+t*e-texture(uHt,u).r;s=min(s,.5+g*14./(1.+t*.35));if(s<0.)break;t*=1.075;}
 float a=0.;for(int i=0;i<12;i++){float q=float(i)*.5236;vec2 k=vec2(cos(q),sin(q));float m=0.;for(int j=1;j<6;j++){float r=float(j*j)*.55;m=max(m,(texture(uHt,vU+k*r/${mnS}.).r-h)/r);}a+=m/sqrt(1.+m*m);}o=vec4(clamp(s,0.,1.),clamp(1.-a/12.*1.7,0.,1.),0.,1.);}`;
let PMt,PMl,PMg,PMo,PMs,PMb,PMd,PMp,PMc,PMv;
function*mnProgs1(){const FS=`out vec2 vU;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);vU=p*.5+.5;gl_Position=vec4(p,.99999,1.);}`;
PMt=prog(FS,MNT_);PMl=prog(FS,MNLB);
// небо: чернота, редкие звёзды, Земля
yield;PMs=prog(FS,`in vec2 vU;out vec4 o;uniform mat4 uCW;uniform vec2 uTan;uniform float uSt;${MNG}
void main(){vec3 D=normalize(mat3(uCW)*vec3((vU*2.-1.)*uTan,-1.));vec3 p=D*150.,g=floor(p),e=fract(p)-.5;float r=fract(sin(dot(g,vec3(12.99,78.23,37.72)))*43758.5),r2=fract(r*917.3);vec3 c=mix(vec3(1.,.82,.66),vec3(.72,.84,1.),r2)*smoothstep(.986,1.,r)*smoothstep(.30,.0,length(e))*uSt;
 float s=dot(D,uL);c+=SC*2.4*smoothstep(.99985,.99993,s)+SC*(exp(-(1.-s)*900.)*.30+exp(-(1.-s)*60.)*.030);vec4 E=earth(D);c=c*(1.-E.a)+E.rgb;o=vec4(c,0.);}`);
// настоящая Луна целиком: для встречи с нарисованной
yield;PMd=prog(FS,`in vec2 vU;out vec4 o;uniform float uAsp,uRr,uRt;${MNG}
vec4 tri(vec3 n,float s){vec3 w=pow(abs(n),vec3(6.));w/=w.x+w.y+w.z;return texture(uT,n.yz*s)*w.x+texture(uT,n.xz*s+.3)*w.y+texture(uT,n.xy*s+.6)*w.z;}
vec3 tg(vec3 n,float s){vec3 w=pow(abs(n),vec3(6.));w/=w.x+w.y+w.z;vec2 a=texture(uT,n.yz*s).rg-.5,b=texture(uT,n.xz*s+.3).rg-.5,c=texture(uT,n.xy*s+.6).rg-.5;return vec3(0.,a)*w.x+vec3(b.x,0.,b.y)*w.y+vec3(c,0.)*w.z;}
void main(){vec2 q=(vU-.5)*vec2(uAsp,1.)*2./uRr;float l=length(q),px=fwidth(l);vec3 c=vec3(0.);{vec3 p=vec3(floor(vU*vec2(uAsp,1.)*190.),3.);float r=fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5);vec2 e=fract(vU*vec2(uAsp,1.)*190.)-.5;c+=vec3(.8,.88,1.)*smoothstep(.988,1.,r)*smoothstep(.32,0.,length(e))*.35*step(1.,l);}
 {vec3 n=normalize(vec3(q,sqrt(max(1.-l*l,1e-3))));float a=uRt,ca=cos(a),sa=sin(a);vec3 m=vec3(n.x*ca+n.z*sa,n.y,n.z*ca-n.x*sa);vec4 t=tri(m,.55),t2=tri(m,1.7);float ma=smoothstep(.50,.60,texture(uN,m.xy*.33+m.z*.21+.27).r*.7+texture(uN,m.xy*1.1+.6).r*.3);
  vec3 g=tg(m,.55)*(1.-ma*.6)+tg(m,1.7)*(1.-ma*.35)*.9+tg(m,4.7)*.55;g=vec3(g.x*ca-g.z*sa,g.y,g.z*ca+g.x*sa);vec3 N=normalize(n-g*1.35);float al=.155*(.72+.75*t.a+.35*(t2.a-.42))*mix(1.,.50,ma);float d=dot(n,uL);
  float s=smoothstep(-.02,.10,d);float a0=max(dot(N,uL),0.),b0=max(n.z,0.);vec3 k=vec3(1.,.975,.93)*al*SC*mix(a0,a0/(a0+b0+.12),.5)*s*.72;k+=al*vec3(.012,.018,.030);c+=k*clamp((1.-l)/max(px*1.5,1e-5),0.,1.);}o=vec4(c,0.);}`);
// угол карты крупно: бумага, тёплая лампа, карандаш обводит рисунок сам
yield;PMp=prog(FS,`in vec2 vU;out vec4 o;uniform mat4 uCW;uniform vec2 uTan;uniform float uPg,uPf;uniform sampler2D uMp;${MNG}
float sg(vec2 p,vec2 a,vec2 b,float k){vec2 d=(b-a)*k;float h=clamp(dot(p-a,d)/max(dot(d,d),1e-7),0.,1.);return k<=0.?9.:length(p-a-d*h);}
void main(){vec3 D=normalize(mat3(uCW)*vec3((vU*2.-1.)*uTan,-1.));float t=-uCam.y/min(D.y,-1e-4);vec3 P=uCam+D*t;vec2 u=vec2(P.x/.300+.5,P.z/.200+.5);vec3 al=vec3(.0);float in_=step(0.,u.x)*step(0.,u.y)*step(u.x,1.)*step(u.y,1.);
 float w1=texture(uN,P.xz*3.1).r,w2=texture(uN,P.xz*21.).b,w3=texture(uN,P.xz*62.).b,f=exp(-pow((P.x+.040)*210.,2.));vec3 N=normalize(vec3((texture(uN,P.xz*2.3+.2).r-.5)*.30+(w2-.5)*.10+(w3-.5)*.10+sign(P.x+.040)*f*.55,1.,(texture(uN,P.zx*2.3+.6).r-.5)*.30+(w2-.5)*.08));
 al=texture(uMp,u).rgb*(.90+.14*w1+.10*(w3-.5));
 // красный карандаш: полтора оборота вокруг Луны, потом цифра
 vec2 q=P.xz-vec2(${(.62-.5)*.300},${(.46-.5)*.200});float an=atan(q.y,q.x),r=length(q),k=0.;for(int i=0;i<3;i++){float th=an+6.28318*float(i)+2.2;float pg=uPg*6.28318;if(th<0.||th>pg)continue;float rr=.0435+.0016*float(i)+.0013*sin(th*1.3+.7)+.0008*sin(th*3.1);float wd=.00066*(1.+.35*sin(th*5.+1.));k=max(k,smoothstep(wd*1.5,wd*.4,abs(r-rr*(1.+.06*cos(an*2.))))*(.50+.62*smoothstep(.25,.62,w3*.6+w2*.4)));}
 vec2 z=(P.xz-vec2(.1060,-.0290))/.0125;float g=min(sg(z,vec2(.10,-1.),vec2(-.62,.28),clamp(uPf*3.,0.,1.)),min(sg(z,vec2(-.62,.28),vec2(.62,.20),clamp(uPf*3.-1.,0.,1.)),sg(z,vec2(.28,-.34),vec2(.16,1.02),clamp(uPf*3.-2.,0.,1.))));k=max(k,smoothstep(.085,.030,g)*(.55+.6*smoothstep(.25,.62,w3*.6+w2*.4)));
 al=mix(al,vec3(.50,.022,.014),clamp(k,0.,1.)*.88);
 vec3 L=vec3(-.21,.17,-.13)-P;float d2=dot(L,L);vec3 li=vec3(3.6,2.05,.95)*(.96+.04*sin(uTime*11.)+.03*sin(uTime*23.))*max(dot(N,normalize(L)),0.)*.062/(.030+d2);vec3 c=al*(li+vec3(.030,.045,.075));o=vec4(c*in_+vec3(.012,.007,.004)*(1.-in_),1./(1.+.1*t*20.));}`)}
function*mnProgs2(){const FS=`out vec2 vU;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);vU=p*.5+.5;gl_Position=vec4(p,.99999,1.);}`;
// грунт вокруг станции: рельеф, плитка мелких кратеров, следы ботинок, колея лунохода, бегущая волна
PMg=prog(`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;uniform mat4 uVP;out vec3 vP,vN;void main(){vP=aP;vN=aN;gl_Position=uVP*vec4(aP,1.);}`,
`in vec3 vP,vN;out vec4 o;uniform sampler2D uHt,uLb;uniform float uWv,uWa,uLd;${MNG}${MNS}
vec2 huv(vec2 p){return (p-vec2(0.,${mnZ}.))/${mnS}.+.5;}float hh(vec2 p){return texture(uHt,huv(p)).r;}
float spr(float z){return mix(.36,1.02,smoothstep(3.,-14.,z));}
// один отпечаток: подошва с поперечными рёбрами и валик выдавленной пыли
float sole(vec2 q,float k){float r=mix(.056,.069,smoothstep(.10,-.10,q.y)),d=length(vec2(q.x,q.y-clamp(q.y,-.094,.104)))-r;d+=.010*smoothstep(.06,.0,abs(q.y-.022));return -.034*smoothstep(.005,-.007,d)+.0125*exp(-max(d,0.)*max(d,0.)*900.)*step(0.,d)+k*.0065*sin(q.y*232.)*smoothstep(-.005,-.013,d);}
float lane(vec2 p,float i,float k){if(i<0.||i>7.)return 0.;float s=spr(p.y),x=s*((i-3.5)+.20*sin(p.y*.19+i*1.9)+.07*sin(p.y*.53+i*4.1)),u=p.y/.80+fract(i*.377),c=floor(u),e=mod(c,2.)*2.-1.;vec2 j=fract(sin(vec2(i*7.1+c*1.7,i*3.3+c*2.9))*43758.5);vec2 q=vec2(p.x-x-e*.145,(fract(u)-.5)*.80+(j.x-.5)*.16);float a=-e*.11+(j.y-.5)*.16;q=vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a));return sole(q,k);}
float ft(vec2 p,float k){float f=p.x/spr(p.y)+3.5,i=floor(f);return lane(p,i,k)+lane(p,i+1.,k);}
// колея: сорок лет по одному и тому же кругу
float rut(vec2 p,float k){vec2 q=p-vec2(0.,10.);float r=length(q)-19.6+.10*sin(atan(q.y,q.x)*5.),d=abs(abs(r)-.50)-.115;return -.055*smoothstep(.03,-.03,d)+.030*exp(-max(d,0.)*max(d,0.)*160.)*step(0.,d)+k*.010*sin(atan(q.y,q.x)*1500.+sign(r)*1.5+abs(d+.115)*26.)*smoothstep(-.01,-.05,d);}
float det(vec2 p,float k,float a,float b){return (a>.5?ft(p,k):0.)+(b>.5?rut(p,k):0.);}
void main(){vec2 p=vP.xz,m=p-MC;float d=length(uCam-vP),rc=length(m);vec3 V=(uCam-vP)/d;if(rc<${mnH}+(texture(uN,p*.045).r-.5)*1.9+(texture(uN,p*.21).r-.5)*.5)discard;
 vec2 hu=huv(p);bool in_=hu.x>.006&&hu.y>.006&&hu.x<.994&&hu.y<.994;vec2 g;if(in_&&d<120.){float e=.30;g=vec2(hh(p+vec2(e,0.))-hh(p-vec2(e,0.)),hh(p+vec2(0.,e))-hh(p-vec2(0.,e)))/(2.*e);}else g=-vN.xz/max(vN.y,.05);
 float near=smoothstep(26.,3.,d),cor=smoothstep(4.2,6.5,abs(p.x))+step(6.,p.y)+smoothstep(${mnR}.*.62,${mnR}.*.5,rc);cor=clamp(cor,0.,1.);
 vec2 u1=p/19.+vec2(.13,.41),u2=p.yx/5.3+.37,u3=p/1.55+.71;vec4 t1=texture(uT,u1),t2=texture(uT,u2),t3=texture(uT,u3);
 vec2 s1=(t1.rg-.5)/.42,s2=((t2.rg-.5)/.42).yx,s3=(t3.rg-.5)/.42;float k1=mix(.16,1.,cor),k2=mix(.20,.85,cor);g+=s1*k1*.80+s2*k2*.62+s3*.34*smoothstep(30.,8.,d);
 g+=((texture(uN,p*2.7).rg-.5)*.34+(texture(uN,p*9.1).rb-.5)*.30*near+(texture(uN,p*31.).rb-.5)*.24*smoothstep(7.,1.,d))*smoothstep(60.,6.,d);
 float el=uL.y/length(uL.xz),sh=1.;vec2 Ld=normalize(uL.xz),La=Ld*1.;
 // следы и колея: наклон берём из самой формы, тень от края короткая и чёрная
 float fa=step(abs(p.x),5.2)*step(p.y,2.2)*step(${mnFR}+.55,rc)*step(-73.,p.y),fb=step(abs(abs(length(p-vec2(0.,10.))-19.6)-.5),.34),dk=1.;
 if(fb>.5)fa=0.;if((fa>.5||fb>.5)&&d<46.){float K=smoothstep(11.,5.,d),e=max(.0028,d*.0009),h0=det(p,K,fa,fb);vec2 q=vec2(det(p+vec2(e,0.),K,fa,fb)-h0,det(p+vec2(0.,e),K,fa,fb)-h0)/e;g=g*mix(1.,.35,smoothstep(-.004,-.02,h0))+q*smoothstep(46.,20.,d)*.95;float z=1.;for(int i=1;i<6;i++){float t=.016*float(i)*float(i)*.62+.008;z=min(z,1.-smoothstep(.0,.0045,det(p+Ld*t,0.,fa,fb)-h0-t*el));}sh*=mix(1.,z,smoothstep(40.,16.,d));dk=1.-.30*smoothstep(-.006,-.026,h0);}
 vec3 N=normalize(vec3(-g.x,1.,-g.y));
 if(in_){vec2 l=texture(uLb,hu).rg;sh*=l.r;dk*=.25+.75*l.g;}
 // тени мелких кратеров: короткий шаг по плитке
 {float a=1.,h0=t1.b;if(sh>.01)for(int i=1;i<8;i++){if(a<.02)break;float t=.0045*float(i)*(1.+.28*float(i));a=min(a,1.-smoothstep(0.,.05,(texture(uT,u1+Ld*t).b-h0)-t*el*6./(.80*k1)));}sh*=mix(1.,a,smoothstep(150.,60.,d));
  if(d<48.){a=1.;h0=t2.b;vec2 q=Ld.yx;if(sh>.01)for(int i=1;i<6;i++){if(a<.02)break;float t=.006*float(i)*(1.+.35*float(i));a=min(a,1.-smoothstep(0.,.06,(texture(uT,u2+q*t).b-h0)-t*el*6./(.62*k2)));}sh*=mix(1.,a,smoothstep(48.,20.,d));}}
 sh*=shm(vP,vec3(0.,1.,0.),.03);
 float w1=texture(uN,p*.013).r,w2=texture(uN,p*.23).r;vec3 al=vec3(1.,.968,.915)*.135*(.62+.45*w1+.30*w2+.55*(t1.a-.42)+.35*(t2.a-.42)*near)*dk;
 vec3 c=al*SC*reg(N,V)*sh;c+=al*(vec3(.010,.016,.030)+vec3(.05,.047,.042)*(1.-sh)*.35);
 // шлюз, фонарь купола, сам круг света от Сердца с восемью тенями
 c+=al*vec3(1.,.60,.26)*uLd*dr(vP)*max(dot(N,normalize(vec3(0.,2.05,3.9)-vP)),0.)*2.6;{vec3 L=vec3(-10.5,1.25,17.5)-vP;float q=dot(L,L);c+=al*vec3(1.,.66,.32)*uLd*14.*max(dot(N,normalize(L)),0.)/(3.+q)*smoothstep(1.7,2.9,length(L.xz));}
 if(uHp>.001){float an=atan(m.x,m.y)/6.28318*8.,f=(fract(an)-.5)/8.*6.28318,lt=abs(sin(f))*rc,z=1.;if(rc>${mnFR})z=smoothstep(.15,.42,lt-.10*(rc/${mnFR}-1.));c+=al*hrt(vP,N,.55)*mix(.06,1.,z)*smoothstep(${mnR}.*1.35,${mnR}.*.4,rc)*2.;}
 // удар бежит кольцом: пыль на миг отрывается от земли
 {float q=(rc-uWv)/(1.1+uWv*.035);float w=exp(-q*q)*uWa,b=exp(-pow((rc-uWv+3.2+uWv*.05)/(2.6+uWv*.06),2.))*uWa;c*=1.+w*1.5*(.35+1.3*texture(uN,p*3.7).b)+b*.35;c+=vec3(.95,.93,.88)*.115*w*sh*(.35+w2);}
 o=vec4(c,1./(1.+.1*d));}`);
// вид с орбиты: та же плитка трёх размеров, поверхность загибается к горизонту
yield;PMw=prog(`layout(location=0)in vec3 aP;uniform mat4 uVP;uniform sampler2D uT;uniform vec2 uOf;out vec3 vP;out vec2 vQ;void main(){vec2 p=vec2(aP.x,aP.z+${-mnZ+8}.)*.86;p.y-=150.;vec2 q=p+uOf;float h=(textureLod(uT,q/310.+.2,1.).b-.62)*34.+(textureLod(uT,q.yx/92.+.6,1.).b-.62)*11.;vQ=q;vP=vec3(p.x,h-dot(p,p)/1500.,p.y);gl_Position=uVP*vec4(vP,1.);}`,
`in vec3 vP;in vec2 vQ;out vec4 o;${MNG}
void main(){float d=length(uCam-vP);vec3 V=(uCam-vP)/d;vec2 a=vQ/310.+.2,b=vQ.yx/92.+.6,c_=vQ/27.+.1,e=vQ.yx/8.3+.4;vec4 A=texture(uT,a),B=texture(uT,b),C=texture(uT,c_),E=texture(uT,e);vec2 g=(A.rg-.5)*2.05+((B.rg-.5)*1.75).yx+(C.rg-.5)*1.5+((E.rg-.5)*1.1).yx*smoothstep(260.,60.,d)+vP.xz/750.;vec3 N=normalize(vec3(-g.x,1.,-g.y));
 float el=uL.y/length(uL.xz),s=1.;vec2 L=normalize(uL.xz);for(int i=1;i<10;i++){if(s<.02)break;float t=1.6*float(i)*(1.+.22*float(i));float h=(texture(uT,a+L*t/310.).b-A.b)*34.+(texture(uT,b+(L*t/92.).yx).b-B.b)*11.;s=min(s,1.-smoothstep(0.,1.1,h-t*el));}
 if(s>.02&&d<260.){float z=1.;for(int i=1;i<6;i++){float t=.010*float(i)*(1.+.3*float(i));z=min(z,1.-smoothstep(0.,.05,(texture(uT,c_+L*t).b-C.b)-t*el*4.6));}s*=mix(.4,1.,z);}
 float ma=smoothstep(.48,.60,texture(uN,vQ*.0016).r);vec3 al=vec3(1.,.97,.92)*.150*(.66+.7*(A.a+B.a-.42)+.3*(C.a-.42))*mix(1.,.62,ma);vec3 c=al*SC*reg(N,V)*s+al*vec3(.012,.022,.044);o=vec4(c,0.);}`);
// предметы: станция, луноход, скафандры, рубка
const OV=`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aC;layout(location=3)in vec3 aM;layout(location=5)in vec4 i0;layout(location=6)in vec4 i1;layout(location=7)in vec4 i2;layout(location=8)in vec4 i3;uniform mat4 uVP;out vec3 vP,vN,vC,vM,vL;out vec4 vT;flat out float vMt;
void main(){vMt=aM.x;vec3 p=aP.x*i0.xyz+aP.y*i1.xyz+aP.z*i2.xyz+i3.xyz;vP=p;vL=aP;vN=aN.x*i0.xyz+aN.y*i1.xyz+aN.z*i2.xyz;vC=aC;vM=aM;vT=vec4(i0.w,i1.w,i2.w,i3.w);gl_Position=uVP*vec4(p,1.);}`;
yield;PMo=prog(OV,`in vec3 vP,vN,vC,vM,vL;in vec4 vT;flat in float vMt;out vec4 o;uniform sampler2D uSg;uniform float uIn,uLd,uGy,uDu;uniform vec4 uP1;uniform vec3 uK1,uK2;${MNG}${MNS}
float n3(vec3 p,vec3 w,int c){return c==0?texture(uN,p.yz).r*w.x+texture(uN,p.xz).r*w.y+texture(uN,p.xy).r*w.z:texture(uN,p.yz).b*w.x+texture(uN,p.xz).b*w.y+texture(uN,p.xy).b*w.z;}
void main(){float d=length(uCam-vP);vec3 V=(uCam-vP)/d,N=normalize(vN);if(dot(N,V)<0.)N=-N;vec3 G=N;int m=int(vMt+.5);vec3 al=vC*vT.rgb,em=vec3(0.),w=pow(abs(normalize(cross(dFdx(vL),dFdy(vL))+1e-12)),vec3(4.));w/=w.x+w.y+w.z;float g=n3(vL*.55,w,0),g1=n3(vL*2.3,w,0),g2=n3(vL*7.,w,1),ro=.75,me=0.,ao=1.,dst=1.;
 if(m==18){ao=vM.y;int t=int(vM.z+.5);if(t==0||t==6||t==2||t==3){al*=(.78+.42*g1)*(.86+.28*g2);N=bmp(vP,N,g2*.0006+g1*.0016,1.);ro=.95;}else if(t==5){me=.85;ro=.30+.25*g1;al*=.72+.5*g1;}else if(t==4){al*=.8+.4*g1;ro=.55;}else if(t==1){al*=.75+.5*g1;ro=.55;}else if(t==8){ro=.10;dst=.2;}else{// краска: сколы и потёки
   float ch=smoothstep(.665,.70,g1*.55+g2*.45+.10*(g-.5));al=mix(al*(.80+.30*g+.12*g2),vec3(.16,.155,.15),ch);me=ch*.5;ro=mix(.52,.38,ch);}}
 else if(m==2){me=.80;ro=.36+.2*g1;al*=.7+.5*g1;}
 else if(m==7){al=texture(uSg,vM.yz).rgb*(.72+.4*g1);ro=.6;}
 else if(m==5){em=al*vT.w*2.6;al*=.05;dst=0.;}
 else if(m==30){vec2 q=vL.xy*1.7+vL.z*1.3;vec3 c=vec3(texture(uN,q*1.4).r+texture(uN,q*4.1).r*.6,texture(uN,q.yx*1.4+.3).r+texture(uN,q.yx*4.3).r*.6,texture(uN,q*1.2+.7).r*1.6)-.8;N=normalize(N+c*1.25);me=1.;ro=.22;al*=.8+.4*g2;dst=.5;}
 else if(m==32){vec2 q=fract(vM.yz*vec2(1.,1.)),e=min(q,1.-q);float l=smoothstep(.045,.02,min(e.x,e.y));al=mix(vec3(.012,.020,.060)*(.7+.8*fract(sin(dot(floor(vM.yz),vec2(12.9,78.2)))*437.)),vec3(.34),l);ro=.18;me=.15;dst=.8;}
 else if(m==40){float r=length(vM.yz);float sf=smoothstep(.03,.0,abs(vM.z+.18))*.55+smoothstep(.05,.02,abs(length(vM.yz-vec2(.30,.02))-.13))*.0;float b=step(-.18,vM.z)*step(vM.z,.08+.10*sin(floor(vM.y*7.+3.)*2.7))*step(.25,fract(vM.y*7.));em=vec3(3.4,1.95,.78)*(1.05-.55*r*r)*(.75+.35*g)*(1.-.62*max(sf,b*.8))*uLd;al=vec3(.02);ro=.08;dst=0.;}
 else if(m==41){vec2 u=vM.yz;float x=abs(u.x),pn=max(smoothstep(.30,.27,x)*smoothstep(.93,.90,u.y)*smoothstep(.10,.13,u.y),0.);em=vec3(3.1,1.80,.76)*(.35+.65*smoothstep(1.2,.2,length(u-vec2(0.,.82))))*mix(.62,1.,pn)*(.80+.35*g)*uLd;float hk=step(.42,x)*step(x,.86)*step(.38,u.y)*step(u.y,.86)*step(.22,fract(x*9.));em*=1.-.72*hk;al=vec3(.02);dst=0.;}
 else if(m==33){float sm=smoothstep(.10,.0,abs(fract(vM.y*12.)-.5)-.0)*.0+smoothstep(.035,.012,abs(fract(vM.y*10.)-.5)*.1);al*=.85+.3*g1;float h=vM.z;em=vec3(1.9,1.02,.40)*(.20+.95*exp(-pow((h-.22)*2.2,2.)))*(.8+.3*g)*(1.-.55*sm)*uLd;N=bmp(vP,N,g1*.03,1.);ro=.45;}
 else if(m==34){em=vec3(3.6,.18,.05)*vT.w;al=vec3(.05,.01,.01);dst=0.;}
 else if(m==35){al=vec3(.135,.130,.123)*(.6+.8*g1);N=bmp(vP,N,g1*.05+g2*.012,1.);ro=1.;dst=0.;}
 else if(m==36){float y=vL.y;N=bmp(vP,N,n3(vL*.055,w,0)*2.4+n3(vL*.21,w,0)*.35,1.);float nn=n3(vL*.13,w,0),dp=smoothstep(-6.6,-19.,y);al=vec3(0.);em=vec3(.012,.013,.016)*(.4+.9*nn)*(1.-dp)+uHc*uHp*(.25+.75*nn)*(.004+2.4*pow(dp,2.)+(.04+1.4*dp)*max(.05-N.y,0.));ro=1.;dst=0.;}
 else if(m==42){em=al*vT.w;al*=.04;dst=0.;}
 else{al*=.78+.42*g1;}
 // лунная пыль: снизу вверх и на всём, что смотрит в небо
 {float h=vP.y-uGy,k=clamp(smoothstep(.95,.05,h+(g1-.5)*.7)*.85+smoothstep(.55,.95,G.y+(g1-.5)*.5)*.55,0.,1.)*dst*uDu;al=mix(al,vec3(.128,.123,.115)*(.8+.4*g2),k);me*=1.-k;ro=mix(ro,1.,k);}
 vec3 gr=vec3(.135,.130,.122)*SC*.30;float sh=uIn>.5?0.:shm(vP,G,.035),nl=max(dot(N,uL),0.),up=N.y*.5+.5;vec3 H=normalize(V+uL),F=mix(vec3(.04),al,me),df=al*(1.-me);
 vec3 c=vec3(0.);if(uIn<.5){c=df*SC*.40*nl*sh+df*gr*(1.-up)*ao*.85+df*vec3(.012,.018,.032)*ao;float a=ro*ro,q=max(dot(N,H),0.);q=q*q*(a*a-1.)+1.;c+=F*SC*.55*nl*sh*min(a*a/(3.14*q*q)*.25/max(.25,ro),14.);
  // что отражается: чёрное небо, светлый грунт, полоса горизонта
  vec3 R=reflect(-V,N);float hz=smoothstep(.10+ro*.5,-.10-ro*.5,R.y);vec3 en=gr*2.0*hz+vec3(.02,.05,.12)*pow(max(dot(R,uEd),0.),24.);float fr=pow(1.-max(dot(N,V),0.),5.);c+=en*(F+(1.-F)*fr*(1.-ro)*.8)*ao;
  vec3 h=hrt(vP,N,.12);c+=df*h*ao+F*h*pow(max(dot(N,normalize(V+normalize(vec3(MC.x,-7.,MC.y)-vP))),0.),mix(90.,8.,ro))*2.;c+=df*vec3(1.,.60,.26)*uLd*dr(vP)*.8*max(dot(N,normalize(vec3(0.,2.05,3.9)-vP)),0.);}
 else{vec3 L=uP1.xyz-vP;float q=dot(L,L);vec3 l=normalize(L);c=df*uK1*max(dot(N,l),0.)*uP1.w/(uP1.w+q)*ao;c+=F*uK1*pow(max(dot(N,normalize(V+l)),0.),mix(120.,10.,ro))*uP1.w/(uP1.w+q)*(1.-ro);vec3 l2=normalize(vec3(-.35,.55,-.75));c+=df*uK2*(max(dot(N,l2),0.)+.10)*ao+F*uK2*pow(max(dot(N,normalize(V+l2)),0.),mix(120.,10.,ro))*(1.-ro)*2.;}
 o=vec4(min(c+em,vec3(40.)),1./(1.+.1*d));}`);
// стекло: шлемы и глаз лунохода
yield;PMv=prog(OV,`in vec3 vP,vN,vC,vM,vL;in vec4 vT;flat in float vMt;out vec4 o;${MNG}${MNS}void main(){float d=length(uCam-vP);vec3 V=(uCam-vP)/d,N=normalize(vN);if(dot(N,V)<0.)discard;vec3 R=reflect(-V,N);float f=.05+.95*pow(1.-max(dot(N,V),0.),4.);vec3 gr=vec3(.135,.130,.122)*SC*.30;float hz=smoothstep(.06,-.10,R.y+.05*(texture(uN,R.xz*.4).r-.5));vec3 e=gr*2.2*hz*(.6+.8*texture(uN,R.xz*1.3).r)+SC*7.*smoothstep(.9965,.9990,dot(R,uL))+vec3(.10,.20,.42)*smoothstep(.985,.995,dot(R,uEd));vec3 L=vec3(MC.x,-5.,MC.y)-vP;float q=length(L.xz),lr=length(normalize(R.xz+1e-4)-normalize(L.xz));e+=uHc*uHp*3.2*exp(-lr*lr*26.)*smoothstep(-.55,.1,R.y)*smoothstep(1.1,.2,R.y);o=vec4(e*f*vC+vC*.004,clamp(.10+f*.55,0.,1.));}`);
// столб света и пыль
yield;PMb=prog(OV,`in vec3 vP,vN,vC,vM,vL;in vec4 vT;flat in float vMt;out vec4 o;${MNG}void main(){vec3 V=normalize(uCam-vP),N=normalize(vN);vec2 k=normalize(V.xz),n=normalize(N.xz);float f=pow(abs(dot(k,n)),2.6),h=(vP.y+7.)/70.;float a=atan(vL.z,vL.x);float r=.55+.9*texture(uN,vec2(a*.35+uTime*.006,h*.6-uTime*.05)).r;o=vec4(uHc*uHp*f*r*vT.w*(exp(-h*4.2)*.62+.05)*smoothstep(-7.6,-1.5,vP.y),0.);}`);
yield;PMc=prog(`uniform mat4 uVP;uniform vec3 uR,uU,uCn;uniform vec4 uB4;uniform float uX,uTime;uniform sampler2D uHt,uLb;out vec2 vQ;out vec4 vC;vec3 h31(float p){vec3 q=fract(vec3(p)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
void main(){float id=float(gl_InstanceID);vec3 h=h31(id+1.7),h2=h31(id*1.37+91.3);float a=h.x*6.28318,r=uX*pow(h.y,.72);vec2 p=uCn.xz+vec2(cos(a),sin(a))*r;vec2 hu=(p-vec2(0.,${mnZ}.))/${mnS}.+.5;float y0=textureLod(uHt,hu,0.).r,dc=length(p-vec2(${mnC[0]}.,${mnC[1]}.)),y=-1.,T=0.;vec2 dr=normalize(p-vec2(${mnC[0]}.,${mnC[1]}.));for(int k=0;k<4;k++){float t=uB4[k]-dc/34.;if(uB4[k]>0.&&t>0.){float v=(.22+1.25*h.z*h.z*h.z+.25*h2.x)*(k==0?.72:1.),z=v*t-.81*t*t;if(z>0.&&z>y){y=z;T=t;}}}
 vQ=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;if(y<0.||dc<${mnH}+1.){gl_Position=vec4(2.,2.,2.,1.);vC=vec4(0.);return;}p+=dr*T*(.10+.35*h2.y);vec3 P=vec3(p.x,y0+y+.004,p.y);float s=.0035+.0115*h2.z*h2.z;P+=(uR*vQ.x+uU*vQ.y)*s;gl_Position=uVP*vec4(P,1.);float l=textureLod(uLb,hu,0.).r;vC=vec4(vec3(1.,.97,.92)*(.10+1.15*l)*(.7+.7*h2.y),smoothstep(0.,.02,y)*.95);}`,
`in vec2 vQ;in vec4 vC;out vec4 o;void main(){float r=dot(vQ,vQ);if(r>1.)discard;float a=vC.a*smoothstep(1.,.35,r);o=vec4(vC.rgb*a,a);}`)}
let PMw;
// ── станция ──
const mnW=[.52,.51,.48],mnGr=[.115,.118,.122],mnOr=[.62,.150,.028],mnDk=[.030,.031,.034],mnYe=[.62,.36,.045],mnMe=[.42,.42,.43];
// круглое окно: рама, болты, стекло
function mnPort(g,p,n,r=.27,bl=8){lt_(g,p,add(p,n),[[r*1.42,-.05],[r*1.42,.035],[r*1.30,.060],[r*1.06,.060],[r*.99,.020],[r*.99,-.02]],mnMe,TY.mt,30);const u=norm(cross(Math.abs(n[1])>.9?[1,0,0]:[0,1,0],n)),v=cross(n,u),c=add(p,mul(n,.004));for(let i=0;i<bl;i++){const a=i/bl*TAU,q=add(p,add(mul(u,Math.cos(a)*r*1.24),add(mul(v,Math.sin(a)*r*1.24),mul(n,.055))));lt_(g,q,add(q,n),[[.026,0],[.026,.014],[0,.016]],mul(mnMe,.7),TY.mt,6)}
 const k=g.n,s=28;g.vt(c,n,[1,1,1],40,0,0);for(let i=0;i<=s;i++){const a=i/s*TAU;g.vt(add(c,add(mul(u,Math.cos(a)*r),mul(v,Math.sin(a)*r))),n,[1,1,1],40,Math.cos(a),Math.sin(a))}for(let i=0;i<s;i++)g.i.push(k,k+1+i,k+2+i)}
// модуль: бочка с рёбрами, швами и днищами. Ось вдоль d
function mnHull(g,a,d,L,r,o={}){const n=o.n||Math.round(L/1.05),P=[[0,-.62],[r*.34,-.60],[r*.62,-.50],[r*.84,-.33],[r*.96,-.14],[r,0]],st=L/n,w=mnW,s=mul(mnW,.62);for(let i=0;i<n;i++){const y=i*st;P.push([r,y+.045,w],[r+.055,y+.055,s],[r+.055,y+.135,s],[r,y+.145,w],[r+.006,y+st*.5,w],[r,y+st*.5+.008,mul(w,.5)],[r,y+st*.5+.016,w])}P.push([r,L],[r*.96,L+.14],[r*.84,L+.33],[r*.62,L+.50],[r*.34,L+.60],[0,L+.62]);lt_(g,a,add(a,d),P,w,TY.pt,54,.95)}
const mnRail=(g,P,r=.022,c=mnYe)=>{for(let i=0;i<P.length-1;i++)g.cyl(P[i],P[i+1],r,r,8,c,18,false);for(const p of P)g.blob(p,r*1.15,1,1,()=>c,18,0)};
const mnFix=(g,k,ao=.9,ty=TY.pt)=>{for(let v=k;v<g.n;v++){g.v[v*12+9]=18;g.v[v*12+10]=ao;g.v[v*12+11]=ty}};
const mnRL=(g,P,r,c,ty=TY.pt,ao=.9)=>{const k=g.n;mnRail(g,P,r,c);mnFix(g,k,ao,ty)};
function*mnBase1(g){const R=rngOf(8);
 // главный модуль вдоль x, пол на 1.2
 mnHull(g,[-4.9,2.62,11],[1,0,0],9.4,1.62);
 yield; // тоннель к шлюзу и сам шлюз
 mnHull(g,[0,2.30,9.8],[0,0,-1],2.4,1.02,{n:2});lt_(g,[0,2.30,7.1],[0,2.3,6],[[0,-.1],[1.36,-.1],[1.42,0],[1.42,.10],[1.36,.12],[1.36,1.35],[1.42,1.37],[1.42,1.47],[1.36,1.5],[1.36,2.95],[1.43,2.98],[1.43,3.12],[1.36,3.16],[1.30,3.2]],mnW,TY.pt,54);
 yield; // торец шлюза: стена с проёмом и рамой
 {const z=3.92,n=[0,0,-1],o=(x,y)=>[x,y,z];const DW=.47,D0=1.26,D1=3.12,s=44;const rim=a=>[Math.cos(a)*1.32,2.30+Math.sin(a)*1.32];const inn=a=>{const c=Math.cos(a),q=Math.sin(a),k=Math.min(DW/Math.max(1e-4,Math.abs(c)),(q>0?(D1-2.3):(2.3-D0))/Math.max(1e-4,Math.abs(q)));return[c*k,2.3+q*k]};const k=g.n;for(let i=0;i<=s;i++){const a=i/s*TAU,p=rim(a),q=inn(a);g.vt(o(...p),n,mnW,18,.95,TY.pt);g.vt(o(...q),n,mnW,18,.75,TY.pt)}for(let i=0;i<s;i++){const a=k+i*2;g.i.push(a,a+1,a+3,a,a+3,a+2)}
  for(const x of[-1,1])bx(g,x*(DW+.05),(D0+D1)/2,z-.05,.10,D1-D0+.2,.16,mnOr,TY.pt);bx(g,0,D1+.05,z-.05,1.04,.10,.16,mnOr,TY.pt);bx(g,0,D0-.05,z-.10,1.04,.08,.26,mnGr,TY.mt);
  // внутри: откосы и светлая задняя стенка
  const E=(a,b,c,d,uv)=>g.quad(a,b,c,d,[1,1,1],41,uv);E([-DW,D0,z+1.5],[DW,D0,z+1.5],[DW,D1,z+1.5],[-DW,D1,z+1.5],[[-.6,0],[.6,0],[.6,1],[-.6,1]]);for(const x of[-1,1])E([x*DW,D0,z],[x*DW,D0,z+1.5],[x*DW,D1,z+1.5],[x*DW,D1,z],[[1.25,0],[.7,0],[.7,1],[1.25,1]]);E([-DW,D1,z],[DW,D1,z],[DW,D1,z+1.5],[-DW,D1,z+1.5],[[-.6,1.2],[.6,1.2],[.6,1],[-.6,1]]);E([-DW,D0,z+1.5],[DW,D0,z+1.5],[DW,D0,z],[-DW,D0,z],[[-.6,.1],[.6,.1],[.6,-.2],[-.6,-.2]]);
 yield;  // распахнутая дверь
  g.push(mmm(mT(-DW-.10,0,z-.06),mRy(-1.95)));cl(g,(x,y,zz)=>rbox(x-.50,y-(D0+D1)/2,zz,.46,(D1-D0)/2-.02,.055,.05),[-.02,D0-.02,-.09],[1.02,D1+.04,.09],.026,mnW,TY.pt);bx(g,.50,2.2,-.075,.60,.05,.05,mnYe,TY.pt);bx(g,.50,1.75,-.075,.60,.05,.05,mnYe,TY.pt);lt_(g,[.50,2.65,-.05],[.50,2.65,-1],[[.17,0],[.17,.05],[.12,.06],[.12,.01],[0,.01]],mnMe,TY.mt,22);decal(g,[.50,2.02,-.062],[0,0,-1],[-1,0,0],.40,.20,'nine');g.pop();
 yield;  // ступени и поручни
  for(let i=0;i<5;i++){bx(g,0,D0-.12-i*.235,z-.36-i*.27,.86,.045,.25,mnGr,TY.mt);for(const x of[-1,1])bx(g,x*.45,D0-.16-i*.235,z-.40-i*.27,.045,.10,.34,mnMe,TY.mt,mRx(-.72))}for(const x of[-1,1])mnRL(g,[[x*.56,D0+.9,z-.12],[x*.56,D0+.86,z-.40],[x*.56,D0-.30,z-1.62],[x*.56,D0-1.2,z-1.62]],.022,mnYe);
  bx(g,0,D1+.24,z-.10,.30,.10,.14,mnGr,TY.mt);bx(g,0,D1+.205,z-.13,.22,.02,.10,[3,1.7,.75],TY.mt);{const k0=g.n-24;for(let v=k0;v<g.n;v++)g.v[v*12+9]=5}}
 yield; // второй модуль уходит назад, третий короткий справа
 mnHull(g,[-3.2,2.45,12.3],[0,0,1],6.2,1.45);mnHull(g,[4.9,2.30,12.4],[.35,0,.94],3.6,1.28);
 // окна: по теневой стороне и на торцах
 for(const x of[-1.3,.15,1.6,3.05]){const a=.30;mnPort(g,[x,2.62+Math.sin(a)*1.63,11+Math.cos(a)*1.63],[0,Math.sin(a),Math.cos(a)],.26)}for(const x of[-3.6,-2.2,2.1,3.5]){const a=.22;mnPort(g,[x,2.62+Math.sin(a)*1.63,11-Math.cos(a)*1.63],[0,Math.sin(a),-Math.cos(a)],.25)}
 for(const z of[13.6,15.2,16.8]){const a=.26;mnPort(g,[-3.2+Math.cos(a)*1.46,2.45+Math.sin(a)*1.46,z],[Math.cos(a),Math.sin(a),0],.24);mnPort(g,[-3.2-Math.cos(a)*1.46,2.45+Math.sin(a)*1.46,z],[-Math.cos(a),Math.sin(a),0],.24)}mnPort(g,[-3.2,2.55,19.10],[0,.05,1],.40,12);mnPort(g,[5.14,2.72,11],[1,.04,0],.38,12);
 {const e=[4.9+.35*4.2,2.35,12.4+.94*4.2];mnPort(g,add(e,[.02,0,.03]),[.35,0,.94],.36,10)}
 yield; // смотровой купол сверху: шесть стёкол под наклоном
 {const c=[1.1,4.18,11];lt_(g,c,add(c,[0,1,0]),[[.95,-.12],[.98,.10],[.90,.16],[.88,.16]],mnMe,TY.mt,36);for(let i=0;i<6;i++){const a0=i/6*TAU,a1=(i+1)/6*TAU,p=(a,r,y)=>add(c,[Math.cos(a)*r,y,Math.sin(a)*r]);const A=p(a0+.05,.84,.18),B=p(a1-.05,.84,.18),C_=p(a1-.08,.50,.72),D_=p(a0+.08,.50,.72);g.quad(B,A,D_,C_,[1,1,1],40,[[.6,-.5],[-.6,-.5],[-.4,.6],[.4,.6]]);const q=(a,b)=>g.cyl(a,b,.045,.040,8,mnMe,2);q(p(a0,.87,.16),p(a0,.52,.74));q(p(a0,.52,.74),p(a1,.52,.74))}g.cyl(add(c,[0,.72,0]),add(c,[0,.80,0]),.54,.48,28,mnMe,2)}
 // опоры: ферма под каждым модулем, тарелки в пыли
 const leg=(x,z,y)=>{for(const[a,b]of[[-.55,0],[.55,0]])g.cyl([x+a*.5,y,z],[x+a,.10,z+b],.055,.055,10,mnMe,2);lt_(g,[x-.55,.0,z],[x-.55,1,z],[[.26,0],[.27,.05],[.12,.09],[.07,.16]],mnMe,TY.mt,20);lt_(g,[x+.55,.0,z],[x+.55,1,z],[[.26,0],[.27,.05],[.12,.09],[.07,.16]],mnMe,TY.mt,20);g.cyl([x-.5,.55,z],[x+.5,.55,z],.035,.035,8,mnMe,2)};
 for(const x of[-4.1,-1.6,1.9,3.9]){leg(x,10.3,1.25);leg(x,11.8,1.25)}for(const z of[14.2,16,17.8])leg(-3.2,z,1.2);leg(0,8.2,1.5);leg(0,5.2,1.1);leg(5.4,13.6,1.2);leg(5.9,15,1.2);
 yield; // коробки, трубы, поручни на корпусах
 for(let i=0;i<26;i++){const a=R()*2.4+.35,x=-4.6+R()*8.8,z=R()<.5?-1:1,r=1.63+.06,q=[x,2.62+Math.sin(a)*r,11+z*Math.cos(a)*r];if(Math.abs(x-1.1)<1.2&&a>1)continue;if(a<.62)continue;bx(g,...q,.22+R()*.5,.10+R()*.10,.18+R()*.34,R()<.25?mnOr:R()<.5?mnGr:mul(mnW,.8),TY.pt,mRx(z*(Math.PI/2-a)))}
 for(const[y,z]of[[3.55,12.36],[3.62,9.62]])mnRL(g,[[-4.6,y,z],[-2.4,y,z],[0,y,z],[2.4,y,z],[4.2,y,z]],.020,mnYe);for(const a of[2.55,2.75,2.95])mnRL(g,[[-4.7,2.62+Math.sin(a)*1.70,11-Math.cos(a)*1.70],[4.3,2.62+Math.sin(a)*1.70,11-Math.cos(a)*1.70]],.030,mul(mnMe,.8),TY.mt);
 mnRL(g,[[-4.3,1.12,12.0],[-4.3,.5,12.4],[-5.6,.12,13.4],[-8.2,.06,15.4],[-9.4,.06,16.6]],.05,mnDk,TY.rb);mnRL(g,[[3.6,1.1,9.8],[4.4,.3,9],[6.4,.06,7.2],[9.2,.05,4.6]],.045,mnDk,TY.rb);
 // шар-баки в золотой фольге
 for(const[x,y,z,r]of[[6.9,.95,10.4,.62],[8.1,.92,11.1,.60],[7.2,.90,12.0,.58],[7.55,1.95,11.2,.56]]){g.blob([x,y,z],r,4,x,()=>[1.0,.62,.20],30,.03);for(let i=0;i<4;i++){const a=i*TAU/4+.4;g.cyl([x+Math.cos(a)*r*.8,y-.1,z+Math.sin(a)*r*.8],[x+Math.cos(a)*r*1.15,.04,z+Math.sin(a)*r*1.15],.026,.026,6,mnMe,2)}lt_(g,[x,y+r-.03,z],[x,9,z],[[.10,0],[.10,.06],[.05,.07],[.05,.16],[.08,.17],[0,.20]],mnMe,TY.mt,14)}
 yield; // ящики и мешки с грунтом у стен
 for(const[x,z,a,s,c]of[[2.6,7.6,.2,.62,mnOr],[3.5,7.9,-.3,.55,mnW],[3.0,7.7,.6,.42,mnGr],[-2.4,7.8,.1,.60,mnW],[8.8,5.2,.4,.5,mnOr]]){const y=x===3.0?.62+.21:s/2;g.push(mmm(mT(x,y-.02,z),mRy(a)));cl(g,(X,Y,Z)=>rbox(X,Y,Z,s*.62-.03,s/2-.03,s/2-.03,.03),[-s*.66,-s*.54,-s*.54],[s*.66,s*.54,s*.54],s*.06,c,TY.pt);bx(g,0,s*.02,s/2+.005,s*1.1,.03,.02,mnGr,TY.mt);for(const q of[-1,1])bx(g,q*s*.32,s*.10,s/2+.02,.05,.09,.03,mnMe,TY.mt);g.pop()}
 for(let i=0;i<46;i++){const u=i/46,x=lerp(-5.8,-1.2,u)+R()*.2,z=9.05-.35*Math.sin(u*3)+R()*.14,y=(i%3)*.17+.09;g.push(mmm(mT(x,y,z),mRy(R()*.5-.2),mRz(R()*.2-.1)));g.blob([0,0,0],.24,2,i,()=>[1,1,1],35,.10,false,[1.15,.48,.72]);g.pop()}
 // знак компании на борту и девятка
 {const a=-.10,q=(x,w)=>decal(g,[x,2.62+Math.sin(a)*1.70,11+Math.cos(a)*1.70],[0,Math.sin(a),Math.cos(a)],[1,0,0],w,w*.19,'co');q(-1.6,2.4)}decal(g,[-1.46,2.72,5.45],[-1,.12,0],[0,0,1],.80,.44,'nine');}
// антенны, панели, купол, флаг
function mnBase2(){const g=new Geo(),R=rngOf(15);
 // мачта-ферма с тарелкой, смотрит на Землю
 {const x0=9.6,z0=13.2,h=6.3,q=[[-1,-1],[1,-1],[1,1],[-1,1]],r=y=>.42-.022*y;for(const[a,b]of q)g.cyl([x0+a*r(0),0,z0+b*r(0)],[x0+a*r(h),h,z0+b*r(h)],.036,.030,8,mnMe,2);for(let i=0;i<9;i++){const y=i*h/9,y1=y+h/9;for(let k=0;k<4;k++){const[a,b]=q[k],[c,d]=q[(k+1)%4];g.cyl([x0+a*r(y),y,z0+b*r(y)],[x0+c*r(y1),y1,z0+d*r(y1)],.017,.017,5,i%3===1?mnOr:mnMe,2,false);g.cyl([x0+a*r(y1),y1,z0+b*r(y1)],[x0+c*r(y1),y1,z0+d*r(y1)],.017,.017,5,mnMe,2,false)}}
  const c=[x0,h+.30,z0],d=norm([-.30,.52,-.80]);g.cyl([x0,h-.1,z0],c,.09,.07,12,mnGr,2);const P=[];for(let i=0;i<=16;i++){const u=i/16;P.push([1.75*u+.02,.62*u*u])}P.push([1.80,.60],[1.80,.56]);for(let i=15;i>=0;i--){const u=i/16;P.push([1.75*u+.02,.62*u*u-.045])}lt_(g,add(c,mul(d,.18)),add(c,mul(d,2)),P,mul(mnW,.95),TY.pt,48);const F=add(c,mul(d,1.35));for(let i=0;i<3;i++){const a=i/3*TAU,u=norm(cross(d,[0,1,0])),v=cross(u,d),e=add(c,add(mul(d,.62),add(mul(u,Math.cos(a)*1.45),mul(v,Math.sin(a)*1.45))));g.cyl(e,F,.018,.018,6,mnMe,2,false)}lt_(g,F,add(F,mul(d,-1)),[[0,-.06],[.10,-.05],[.13,.02],[.10,.12],[.04,.16]],mnGr,TY.mt,18);
  g.cyl([x0+.3,h,z0+.2],[x0+.3,h+2.3,z0+.2],.020,.010,6,mnMe,2);for(const[a,b]of[[12.6,10.2],[12.4,16.4],[6.9,16.2]])g.cyl([x0,h*.75,z0],[a,.05,b],.010,.010,4,mnMe,2,false)}
 // солнечные панели на поворотных стойках
 for(const[x,z,w]of[[-10.2,6.4,.12],[-13.0,9.6,-.05],[-14.8,13.6,.10]]){const y=2.1,t=Math.atan2(mnL[0],mnL[2])+w;g.cyl([x,0,z],[x,y,z],.075,.065,12,mnMe,2);lt_(g,[x,0,z],[x,1,z],[[.42,0],[.44,.05],[.16,.09],[.09,.2]],mnMe,TY.mt,20);for(let i=0;i<3;i++){const a=i/3*TAU;g.cyl([x,.9,z],[x+Math.cos(a)*.8,.03,z+Math.sin(a)*.8],.022,.022,6,mnMe,2)}g.push(mmm(mT(x,y,z),mRy(t),mRx(1.12)));g.cyl([-2.35,0,0],[2.35,0,0],.05,.05,10,mnGr,2);for(const s of[-1,1]){const a=s<0?-2.35:.16,b=s<0?-.16:2.35;g.quad([a,.07,.80],[b,.07,.80],[b,.07,-.80],[a,.07,-.80],[1,1,1],32,[[0,0],[9,0],[9,6],[0,6]]);bx(g,(a+b)/2,.045,0,b-a+.06,.035,1.66,mul(mnW,.6),TY.pt)}g.pop()}
 // надувной купол: дольки, шлюз-тамбур, свет изнутри
 {const c=[-10.5,0,17.5],r=2.35,n=20,m=16,seg=n*4,k=g.n;for(let j=0;j<=m;j++){const v=j/m,e=v*Math.PI*.5;for(let i=0;i<=seg;i++){const a=i/seg*TAU,pl=1+.045*Math.abs(Math.sin(a*n/2))*Math.cos(e*.8),q=[Math.cos(a)*Math.cos(e)*r*pl,Math.sin(e)*r*.80,Math.sin(a)*Math.cos(e)*r*pl],nn=norm([Math.cos(a)*Math.cos(e)+.35*-Math.sin(a)*Math.cos(a*n/2)*Math.sign(Math.sin(a*n/2)),Math.sin(e)*1.2,Math.sin(a)*Math.cos(e)+.35*Math.cos(a)*Math.cos(a*n/2)*Math.sign(Math.sin(a*n/2))]);g.vt(add(c,q),nn,[.60,.34,.12],33,a/TAU*n/10+.05,v)}}for(let j=0;j<m;j++)for(let i=0;i<seg;i++){const a=k+j*(seg+1)+i,b=a+seg+1;g.i.push(a,b,b+1,a,b+1,a+1)}
  lt_(g,c,add(c,[0,1,0]),[[r+.10,-.02],[r+.20,.05],[r+.16,.16],[r+.02,.18]],mnGr,TY.rb,60);lt_(g,add(c,[0,r*.79,0]),add(c,[0,9,0]),[[.34,-.03],[.34,.06],[.16,.10],[.14,.24],[0,.26]],mnGr,TY.mt,22);const d=norm([.80,0,-.60]);lt_(g,add(c,add(mul(d,r*.86),[0,.82,0])),add(c,add(mul(d,9),[0,.82,0])),[[.80,0],[.80,.62],[.88,.64],[.88,.78],[.74,.80],[.70,.74],[0,.74]],mnOr,TY.pt,34);for(let i=0;i<10;i++){const a=i/10*TAU+.2;g.cyl([c[0]+Math.cos(a)*(r+.12),.10,c[2]+Math.sin(a)*(r+.12)],[c[0]+Math.cos(a)*(r+.7),-.02,c[2]+Math.sin(a)*(r+.7)],.012,.012,5,mnYe,2,false)}}
 // флаг компании на жёсткой рейке, чуть смят
 {const x=6.4,z=2.6;g.cyl([x,0,z],[x,2.5,z],.022,.018,8,mnMe,2);g.cyl([x,2.46,z],[x+1.25,2.46,z],.012,.012,6,mnMe,2);const n=16,m=9,[u0,u1,v0,v1]=DEC.nine;for(const bs of[0,1]){const k=g.n;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/m,zz=.05*Math.sin(u*9+v*2.5)+.03*Math.sin(v*8+u*3)-bs*.012;g.vt([x+.03+u*1.2,2.44-v*.72,z+zz],[-.45*Math.cos(u*9+v*2.5),-.15*Math.cos(v*8+u*3),1],[1,1,1],7,bs?lerp(u1,u0,u):lerp(u0,u1,u),lerp(v0,v1,v))}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=k+j*(n+1)+i,b=a+n+1;g.i.push(a,b,b+1,a,b+1,a+1)}}}
 // прожектор на треноге и радиатор
 {const x=-5.6,z=3.4;for(let i=0;i<3;i++){const a=i/3*TAU+.3;g.cyl([x,1.7,z],[x+Math.cos(a)*.75,0,z+Math.sin(a)*.75],.024,.024,6,mnMe,2)}g.cyl([x,1.7,z],[x,2.6,z],.03,.03,8,mnMe,2);g.push(mmm(mT(x,2.7,z),mRy(2.6),mRx(.3)));bx(g,0,0,0,.62,.36,.12,mnGr,TY.mt);for(const q of[-.15,.15])lt_(g,[q,0,.05],[q,0,1],[[.12,0],[.13,.05],[.11,.05],[.09,.02],[0,.01]],mnMe,TY.mt,18);g.pop()}
 for(let i=0;i<5;i++){g.push(mmm(mT(-1.7+i*.62,5.1,11.9),mRx(-.5)));bx(g,0,0,0,.56,.02,1.25,mul(mnW,1.15),TY.pt);g.pop()}for(const x of[-1.7,.7])g.cyl([x,4.0,11.7],[x,5.05,11.9],.03,.03,8,mnMe,2);
 // битые камни вокруг
 for(let i=0;i<150;i++){const a=R()*TAU,q=8+R()*30,x=Math.cos(a)*q,z=10+Math.sin(a)*q,s=.03+Math.pow(R(),4)*.55;if(Math.abs(x)<4.6&&z<4&&s>.05||Math.abs(q-19.6)<1||Math.hypot(x-TNT[0],z-TNT[1]+1.2)<6.6||Math.hypot(x-LZ[0],z-LZ[1])<4.6)continue;g.blob([x,mnY(x,z)+s*.18,z],s,s>.16?2:1,i*3.1,()=>[1,1,1],35,.42,s<.2,[1,.72,1])}
 return g}
const mnBcn=()=>{const g=new Geo();g.blob([9.9,8.62,13.4],.085,2,1,()=>[1,1,1],34,0);g.blob([1.1,5.12,11.3],.05,1,1,()=>[1,1,1],34,0);return g};
// ── Малыш: корыто на шести колёсах, один большой глаз на шее ──
const mnWh=()=>{const g=new Geo(),r=.255,w=.17;// колесо из сетки: обод, грунтозацепы, спицы
 lt_(g,[-w/2,0,0],[1,0,0],[[r-.05,0],[r-.008,.004],[r,.014],[r,w-.014],[r-.008,w-.004],[r-.05,w]],mul(mnMe,.75),TY.mt,40);lt_(g,[-w/2,0,0],[1,0,0],[[r-.05,w],[r-.045,w*.5],[r-.05,0]],mul(mnMe,.45),TY.mt,40);for(let i=0;i<18;i++){const a=i/18*TAU;g.push(mRx(a));bx(g,0,r+.008,0,w*.96,.022,.020,mul(mnMe,.9),TY.mt,mRy(.22*(i%2?1:-1)));g.pop()}for(let i=0;i<9;i++){const a=i/9*TAU,b=a+.5;for(const s of[-1,1])g.cyl([s*.045,Math.cos(a)*.055,Math.sin(a)*.055],[s*.050,Math.cos(b)*(r-.04),Math.sin(b)*(r-.04)],.007,.007,5,mnMe,2,false)}lt_(g,[-w*.62,0,0],[1,0,0],[[0,0],[.045,.004],[.062,.02],[.066,.05],[.066,w*1.24-.05],[.062,w*1.24-.02],[.045,w*1.24-.004],[0,w*1.24]],mnOr,TY.pt,22);return g};
function mnRov(){const g=new Geo(),R=rngOf(3),f=(x,y,z)=>{let d=rbox(x,y-.66,z,.36-.10*clamp(.70-y,0,.3)*2,.155,.56-.10*clamp(.70-y,0,.3)*2,.13);d=Math.max(d,-(rbox(x,y-.86,z+.05,.27,.07,.42,.05)));return d};
 cl(g,f,[-.42,.46,-.64],[.42,.86,.64],.0165,(p,n,a)=>{const s=Math.abs(p[1]-.655)<.026;return mul(s?mnW:mnOr,.72+.35*a)},TY.pt);
 // борт с девяткой, лючки, заплата
 for(const s of[-1,1]){decal(g,[s*.366,.665,.20],[s,0,0],[0,0,-s],.22,.125,'nine');bx(g,s*.362,.67,-.20,.012,.15,.24,mul(mnOr,.7),TY.pt);for(const[a,b]of[[-.29,.60],[-.11,.60],[-.29,.74],[-.11,.74]])lt_(g,[s*.366,b,a],[s*9,b,a],[[.012,0],[.012,.006],[0,.008]],mnMe,TY.mt,6);mnRL(g,[[s*.40,.80,-.42],[s*.44,.80,-.38],[s*.44,.80,.38],[s*.40,.80,.42]],.013,mnYe)}
 // груз в кузове: камни, которые он собирал сорок лет
 for(let i=0;i<30;i++){const s=.045+R()*.055;g.blob([(R()-.5)*.42,.83+R()*.07,-.05+(R()-.5)*.70],s,2,i*2.3,()=>[1,1,1],35,.35,true,[1,.8,1])}
 // солнечная крышка назад, антенны, лампы
 g.push(mmm(mT(0,.86,-.60),mRx(-.82)));bx(g,0,.0,-.30,.70,.025,.60,mnGr,TY.mt);g.quad([-.33,.016,-.01],[.33,.016,-.01],[.33,.016,-.59],[-.33,.016,-.59],[1,1,1],32,[[0,0],[5,0],[5,4],[0,4]]);g.pop();
 {const P=[-.27,.82,-.44];g.cyl(P,add(P,[-.06,.95,-.05]),.008,.004,6,mnMe,2);g.blob(add(P,[-.06,.96,-.05]),.016,1,1,()=>mnOr,2,0);const e=[.28,.82,-.46];g.cyl(e,add(e,[0,.30,0]),.014,.012,8,mnMe,2);const d=norm([.10,.55,-.80]);lt_(g,add(e,[0,.30,0]),add(add(e,[0,.30,0]),d),[[.01,-.01],[.10,.015],[.155,.055],[.165,.058],[.155,.045],[.10,.0],[.01,-.03]],mnW,TY.pt,24)}
 for(const s of[-1,1]){lt_(g,[s*.245,.60,.545],[s*.245,.60,9],[[.058,0],[.062,.05],[.050,.052],[.044,.03],[0,.028]],mnMe,TY.mt,20)}bx(g,0,.545,.585,.40,.05,.05,mnGr,TY.mt);
 // рука с совком прижата к борту
 {const a=[.30,.60,.50],b=[.40,.50,.82],c=[.22,.36,.98];g.cyl(a,b,.026,.022,10,mnMe,2);g.blob(b,.034,2,1,()=>mnGr,2,0);g.cyl(b,c,.020,.018,10,mnMe,2);g.push(mAlong(c,sub(c,b)));cl(g,(x,y,z)=>smax(Math.abs(elp(x,y,z,[0,.06,0],[.062,.085,.040]))-.005,z-.012,.004),[-.07,-.04,-.05],[.07,.16,.03],.0075,mnMe,TY.mt);g.pop()}
 // подвеска
 for(const s of[-1,1]){g.cyl([s*.34,.52,.0],[s*.40,.40,.30],.022,.022,8,mnGr,2);g.cyl([s*.34,.52,.0],[s*.40,.40,-.22],.022,.022,8,mnGr,2);for(const z of[-.47,0,.47])g.cyl([s*.30,.44,z],[s*.44,.262,z],.030,.026,10,mnGr,2)}
 return g}
// голова: труба с линзой, козырёк-бровь. Поворачивается отдельно
function mnHead(){const g=new Geo();cl(g,(x,y,z)=>smin(rbox(x,y,z+.02,.105,.080,.125,.055),Math.max(Math.hypot(x,y)-.098,Math.abs(z-.015)-.095),.03),[-.15,-.13,-.18],[.15,.13,.20],.0088,(p,n,a)=>mul(p[2]<-.02&&p[1]>.03?mnOr:mnW,.75+.3*a),TY.pt);lt_(g,[0,0,.135],[0,0,9],[[.100,0],[.106,.012],[.106,.062],[.096,.070],[.086,.066],[.082,.030],[.082,-.02]],mnGr,TY.mt,40);lt_(g,[0,0,.140],[0,0,9],[[.084,.002],[.078,.008],[.072,.004],[.070,-.02],[0,-.02]],[.020,.022,.026],TY.gl,34);
 cl(g,(x,y,z)=>{const r=Math.hypot(x,y);return Math.max(Math.abs(r-.118)-.006,.052-y+.10*Math.abs(x),Math.abs(z-.175)-.062)},[-.13,.02,.10],[.13,.14,.25],.0068,mnOr,TY.pt);for(const s of[-1,1])lt_(g,[s*.105,0,-.01],[s*9,0,-.01],[[.030,0],[.030,.018],[.020,.022],[0,.022]],mnMe,TY.mt,16);rp(g,t=>[.03*Math.sin(t*3),lerp(-.075,-.20,t),lerp(-.10,-.13,t)],.010,.010,mnDk,TY.rb,{n:10,k:7});g.cyl([0,-.07,-.01],[0,-.24,-.03],.030,.036,14,mnMe,2);return g}
const mnIris=()=>{const g=new Geo();g.push(mT(0,0,.1235));const s=30,k=g.n;for(const[r0,r1,c]of[[.0,.017,[2.6,2.5,2.2]],[.017,.024,[.03,.05,.06]],[.024,.050,[.42,.95,1.10]],[.050,.056,[.02,.05,.06]],[.056,.066,[.12,.34,.42]]]){const q=g.n;for(let i=0;i<=s;i++){const a=i/s*TAU;g.vt([Math.cos(a)*r0,Math.sin(a)*r0,.001],[0,0,1],c,42);g.vt([Math.cos(a)*r1,Math.sin(a)*r1,.001],[0,0,1],c,42)}for(let i=0;i<s;i++){const a=q+i*2;g.i.push(a,a+1,a+3,a,a+3,a+2)}}g.pop();return g},mnLens=()=>{const g=new Geo();lt_(g,[0,0,.168],[0,0,9],[[.083,0],[.078,.014],[.062,.028],[.036,.038],[0,.042]],[1,1,1],TY.gl,34);return g},mnFar2=()=>{const g=new Geo();for(const s of[-1,1])g.cyl([s*.245,.60,.572],[s*.245,.60,.576],.043,.043,20,[1,.82,.52],42);return g};
// ── скафандр: стоит сам, внутри пусто ──
const mnSC=[.50,.485,.45];
function*mnSuit(g){const dst=(c,o={})=>(p,n,a)=>{let q=mul(c,.80+.34*nzp(p,8,o.s||0));q=mix3(q,[.125,.120,.112],clamp((.62-p[1])*1.9+.6*(nzp(p,15)-.5))*.92);return mul(q,.72+.34*a)};
 // корпус: жёсткая кираса, под ней мягкий пояс с гармошкой
 const bel=(y,c,f,w)=>.0095*Math.sin((y-c)*f)*Math.exp(-Math.pow((y-c)/w,4));
 const f=(x,y,z)=>{const a=Math.atan2(x,z),ax=Math.abs(x);let d=elp(x,y,z,[0,1.285,-.012],[.268,.245,.196]);d=smin(d,elp(x,y,z,[0,1.10,.0],[.232,.17,.184]),.07);d=smin(d,elp(x,y,z,[0,.915,-.004],[.226,.135,.188]),.06);d=smin(d,cap(ax,y,z,[.14,1.43,-.012],[.265,1.415,-.012],.096),.05);d-=bel(y,1.035,130,.075);d-=.010*fld(x,y,z,7,12,2)*sstep(1.12,.98,y);return Math.max(d,.80-y,y-1.555)};
 const leg=(x,y,z,s)=>{const X=s*x;let d=cap(X,y,z,[.118,.88,-.004],[.150,.50,.022],.112);d=smin(d,cap(X,y,z,[.150,.50,.022],[.160,.19,-.004],.093),.03);d-=bel(y,.52,120,.080);d-=.011*twl(Math.atan2(X-.14,z),y,36,2,s+3)*sstep(.62,.72,y);d-=.010*fld(X,y,z,10,16,s+7)*sstep(.44,.36,y);return Math.max(d,.17-y)};
 const EL=s=>[s*.402,1.125,.012],WR=s=>[s*.418,.872,.085],SH=s=>[s*.300,1.400,-.012];
 const arm=(x,y,z,s)=>{let d=cap(x,y,z,SH(s),EL(s),.088);d=smin(d,cap(x,y,z,EL(s),WR(s),.074),.022);const t=clamp((SH(s)[1]-y)/(SH(s)[1]-WR(s)[1]));d-=.0088*Math.sin(t*62)*Math.exp(-Math.pow((t-.50)/.17,4))+.0075*Math.sin(t*58)*Math.exp(-Math.pow((t-.07)/.10,4));d-=.007*fld(x,y,z,12,14,s+1);return d};
 const all=(x,y,z)=>Math.min(f(x,y,z),leg(x,y,z,1),leg(x,y,z,-1),arm(x,y,z,1),arm(x,y,z,-1));

 yield; cl(g,f,[-.40,.78,-.24],[.40,1.57,.24],.0125,dst(mnSC),TY.cl,all);

 yield; for(const s of[-1,1]){const st=(c,y0,w)=>(p,n,a)=>{const q=dst(c,{s:s+2})(p,n,a);return Math.abs(p[1]-y0+.0)<w?mul(mnOr,.62+.35*a):q};cl(g,(x,y,z)=>leg(x,y,z,s),[Math.min(s*.0,s*.27),.15,-.15],[Math.max(s*.0,s*.27),1.0,.16],.0125,st(mnSC,.745,.030),TY.cl,all);yield;cl(g,(x,y,z)=>arm(x,y,z,s),[Math.min(s*.19,s*.52),.80,-.12],[Math.max(s*.19,s*.52),1.51,.18],.0115,st(mnSC,1.255,.026),TY.cl,all);

 yield;  // манжета и перчатка с согнутыми пальцами
  const w=WR(s),d=norm(sub(w,EL(s)));lt_(g,add(w,mul(d,-.012)),add(w,d),[[.066,0],[.076,.004],[.078,.030],[.070,.036],[.062,.040]],mnMe,TY.mt,26);g.push(mmm(mAlong(add(w,mul(d,.05)),d),mRy(s*1.35)));cl(g,(x,y,z)=>{let q=elp(x,y,z,[0,.035,0],[.050,.056,.034]);for(let i=0;i<4;i++){const X=-.036+i*.024,L=.052+.010*Math.sin(i+.8);q=smin(q,cap(x,y,z,[X,.072,.004],[X*1.05,.072+L,.022],.0150),.010);q=smin(q,cap(x,y,z,[X*1.05,.072+L,.022],[X*.95,.070+L*1.25,.056],.0140),.008)}q=smin(q,cap(x,y,z,[.044,.030,.012],[.062,.078,.042],.0165),.012);return q},[-.08,-.03,-.05],[.09,.17,.09],.0072,(p,n,a)=>mul(p[1]>.115?mnDk:mul(mnGr,1.1),.7+.5*a),TY.rb);g.pop();

 yield;  // ботинок с толстой подошвой
  const bt=(x,y,z)=>{let q=rbox(x-s*.163,y-.098,z-.040,.076,.078,.158,.062);q=smin(q,cap(x,y,z,[s*.160,.12,-.015],[s*.160,.225,-.010],.088),.035);return Math.max(q,.030-y)};cl(g,bt,[s*.163-.10,.02,-.14],[s*.163+.10,.27,.22],.0105,dst(mul(mnSC,.9)),TY.cl);cl(g,(x,y,z)=>{const q=rbox(x-s*.163,y-.026,z-.042,.083,.030,.168,.028);return q-.004*Math.sin(z*150)},[s*.163-.10,-.01,-.15],[s*.163+.10,.065,.23],.0105,(p,n,a)=>mul(mnGr,.8+.5*a),TY.rb);lt_(g,[s*.160,.205,-.012],[s*.160,1,-.012],[[.098,0],[.104,.004],[.104,.022],[.096,.026]],mnMe,TY.mt,28)}

 yield; // ранец: короб с крышками, баллоны, антенна
 cl(g,(x,y,z)=>smin(rbox(x,y-1.245,z+.285,.215,.305,.100,.045),rbox(x,y-1.055,z+.300,.170,.13,.112,.04),.02)-.0,[-.24,.88,-.43],[.24,1.58,-.16],.0135,(p,n,a)=>mul(mix3(mnSC,[.125,.120,.112],clamp((1.05-p[1])*2)*.6),.66+.42*a),TY.pt,(x,y,z)=>Math.min(9,-(z+.17)+.10));for(const[x,y,a,b,c]of[[0,1.42,.26,.13,mnOr],[-.10,1.24,.15,.16,mnSC],[.10,1.24,.15,.16,mnSC],[0,1.02,.22,.10,mnGr]])bx(g,x,y,-.392,a,b,.022,mul(c,.85),TY.pt);decal(g,[0,1.42,-.4045],[0,0,-1],[-1,0,0],.20,.105,'nine');for(const s of[-1,1])lt_(g,[s*.232,.98,-.285],[s*.232,9,-.285],[[0,-.03],[.030,-.02],[.038,.01],[.038,.33],[.030,.36],[.014,.37],[.014,.40],[0,.40]],mnMe,TY.mt,18);g.cyl([.15,1.54,-.30],[.16,1.98,-.33],.006,.003,6,mnMe,2);

 yield; // пульт на груди, шланги к ранцу
 bx(g,0,1.215,.212,.215,.135,.066,mul(mnGr,1.2),TY.pt);bx(g,-.045,1.238,.248,.085,.045,.008,mnDk,TY.gl);for(let i=0;i<3;i++)lt_(g,[.030+i*.030,1.240,.244],[.030+i*.030,1.240,9],[[.010,0],[.010,.012],[0,.013]],i?mnMe:mnOr,TY.mt,12);for(let i=0;i<4;i++)bx(g,-.070+i*.046,1.180,.250,.018,.024,.012,i===3?mnOr:mnMe,TY.mt);
 for(const s of[-1,1])rp(g,t=>{const u=t*Math.PI;return[s*(.085+.205*Math.sin(u*.62)),1.165-.055*Math.sin(u)+.13*t,.232-.46*t+.060*Math.sin(u)]},.0165,.0165,(t)=>mul(s>0?mnOr:mnGr,.62+.45*Math.pow(Math.sin(t*150),2)),TY.rb,{n:64,k:9});
 // лямки ранца и шов на груди
 for(const s of[-1,1])rp(g,t=>onF(f,s*lerp(.36,.60,t),lerp(1.232,1.500,t),.007),.017,.0045,(t)=>mul([.075,.078,.085],.8+.3*Math.sin(t*90)),TY.cl,{n:26,k:8,up:[0,0,1]});for(const s of[-1,1]){const p=onF(f,s*.47,1.36,.013);bx(g,...p,.046,.026,.012,mnMe,TY.mt,mRy(s*.47))}rp(g,t=>onF(f,lerp(-1.4,1.4,t),1.135,.003),.0045,.0035,mul(mnSC,.62),TY.cl,{n:44,k:6});

 yield; // кольцо шеи
 lt_(g,[0,1.520,-.008],[0,9,-.008],[[.150,0],[.178,.004],[.184,.014],[.184,.034],[.176,.042],[.176,.054],[.158,.058],[.150,.03]],mnMe,TY.mt,48);for(let i=0;i<8;i++){const a=i/8*TAU;bx(g,Math.sin(a)*.184,1.545,-.008+Math.cos(a)*.184,.030,.018,.012,mul(mnMe,.75),TY.mt,mRy(a))}

 yield; // шлем: скорлупа с открытым лицом, изнутри серая обивка. Головы нет
 {const c=[0,1.735,-.006],r=.190,h=(x,y,z)=>{const X=x-c[0],Y=(y-c[1])*.96,Z=z-c[2],q=Math.hypot(X,Y,Z);let d=Math.abs(q-r)-.0085;const w=elp(X,Y,Z,[0,.004,r*.92],[.148,.128,.150]);d=smax(d,-w,.008);return Math.max(d,-(y-1.560))};cl(g,h,[-.21,1.55,-.21],[.21,1.945,.20],.0088,(p,n,a)=>{const q=sub(p,c),in_=dot(norm(q),n)<0;return in_?mul([.20,.195,.185],.75+.3*nzp(p,30)):mul(mnSC,.78+.36*a)},TY.pt);

 yield;  // валик по краю окна и защёлки
  rp(g,t=>{const a=t*TAU,x=Math.cos(a)*.128,y=.004+Math.sin(a)*.112;return[x,c[1]+y,c[2]+Math.sqrt(Math.max(.0,(r+.004)*(r+.004)-x*x-y*y))]},.0095,.0095,mnGr,TY.rb,{n:60,k:9,cap:false});for(const s of[-1,1]){lt_(g,[s*.186,c[1]+.006,.010],[s*9,c[1]+.006,.010],[[.034,0],[.034,.012],[.022,.018],[0,.018]],mnMe,TY.mt,20);{const p=[s*.150,c[1]+.112,.030];lt_(g,add(p,[0,0,-.045]),add(p,[0,0,9]),[[0,0],[.019,.002],[.024,.012],[.024,.078],[.027,.082],[.027,.094],[.021,.096],[.018,.086],[0,.086]],mnGr,TY.pt,20);bx(g,s*.143,c[1]+.098,.030,.020,.026,.050,mnMe,TY.mt,mRz(s*.6))}}

 yield;  // то, что видно внутри: воротник, подголовник, болтающийся наушник
  lt_(g,[0,1.500,-.008],[0,9,-.008],[[0,.0],[.110,.004],[.146,.03],[.150,.06]],[.030,.029,.028],TY.cl,36);cl(g,(x,y,z)=>rbox(x,y-1.72,z+.150,.075,.055,.022,.02),[-.09,1.65,-.19],[.09,1.79,-.12],.010,[.10,.045,.022],TY.lt);rp(g,t=>[.09-.05*t+.02*Math.sin(t*5),1.86-.17*t,-.05+.10*t],.0042,.0042,mnDk,TY.rb,{n:18,k:6});g.blob([.045,1.683,.052],.021,2,1,()=>mnGr,18,0);mnFix(g,g.n-ico(2).v.length,.9,TY.rb)}
}
const mnGlass=()=>{const g=new Geo(),c=[0,1.735,-.006],r=.186,n=26,m=20,k=g.n;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=(i/n-.5)*2,v=(j/m-.5)*2,q=1/Math.max(1,Math.hypot(u,v)/Math.max(Math.abs(u),Math.abs(v),1e-4)),x=u*q*.128,y=.004+v*q*.112,z=Math.sqrt(r*r-x*x-y*y)+.006;g.vt([x,c[1]+y,c[2]+z],[x,y,z],[1,.90,.72],0)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=k+j*(n+1)+i,b=a+n+1;g.i.push(a,a+1,b+1,a,b+1,b)}return g};
// ствол провала и столб света
const mnShaft=()=>{const g=new Geo(),n=96,m=44,k=g.n,P=(i,j)=>{const a=i/n*TAU,y=mnFl-.38-j*1.12,s=.86*(fbm(Math.cos(a)*2.4+3,y*.16,Math.sin(a)*2.4,3)-.5)*2+.8*Math.pow(rdg(vn(Math.cos(a)*5,y*.10,Math.sin(a)*5)),2),r=j<2?mnH+2.1-j*1.0-s*.3:mnH+.25-s;return[Math.cos(a)*r,y,Math.sin(a)*r]};for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const p=P(i%n,j),a=sub(P((i+1)%n,j),P((i+n-1)%n,j)),b=sub(P(i%n,j+1),P(i%n,Math.max(0,j-1)));let q=cross(a,b);if(q[0]*p[0]+q[2]*p[2]>0)q=mul(q,-1);g.vt(p,q,[1,1,1],36)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=k+j*(n+1)+i,b=a+n+1;g.i.push(a,b,b+1,a,b+1,a+1)}{const c=g.vt([0,-52,0],[0,1,0],[7,7,7],42),q=g.n;for(let i=0;i<=n;i++){const a=i/n*TAU;g.vt([Math.cos(a)*11,-52,Math.sin(a)*11],[0,1,0],[7,7,7],42)}for(let i=0;i<n;i++)g.i.push(c,q+i,q+i+1)}return g},
 mnBeam=()=>{const g=new Geo(),n=60;for(const[r0,r1]of[[mnH*.92,mnH*1.35],[mnH*.62,mnH*.80],[mnH*.30,mnH*.36]]){const k=g.n;for(const[y,r]of[[mnFl-1.5,r0],[70,r1]])for(let i=0;i<=n;i++){const a=i/n*TAU;g.vt([Math.cos(a)*r,y,Math.sin(a)*r],[Math.cos(a),0,Math.sin(a)],[1,1,1],0)}for(let i=0;i<n;i++)g.i.push(k+i,k+i+n+1,k+i+n+2,k+i,k+i+n+2,k+i+1)}return g};
// ── рубка: стол, рация, девять кружек, окно ──
function mnRoom(){const g=new Geo(),R=rngOf(21),W=[.20,.205,.20];
 bx(g,0,-.03,0,2.4,.06,.80,[.16,.075,.030],TY.pt);bx(g,0,-.055,.41,2.4,.10,.03,mnMe,TY.mt);
 // стена со швами, стеллаж, окно
 bx(g,-1.02,.75,-.50,.94,1.7,.06,W,TY.pt);bx(g,1.12,.75,-.50,.74,1.7,.06,W,TY.pt);bx(g,.10,.10,-.50,1.32,.34,.06,W,TY.pt);bx(g,.10,1.28,-.50,1.32,.60,.06,W,TY.pt);lt_(g,[.10,.62,-.50],[.10,.62,9],[[.345,-.05],[.345,.10],[.375,.115],[.440,.10],[.455,.05],[.455,.0]],mul(mnMe,.9),TY.mt,56);{// заполняем углы вокруг круглого окна
  const k=g.n,s=56;for(let i=0;i<=s;i++){const a=i/s*TAU,c=Math.cos(a),q=Math.sin(a),h=Math.min(.66/Math.max(1e-4,Math.abs(c)),.40/Math.max(1e-4,Math.abs(q)));g.vt([.10+c*.44,.62+q*.44,-.47],[0,0,1],W,18,.8,TY.pt);g.vt([.10+c*Math.max(h,.44),.62+q*Math.max(h,.44),-.47],[0,0,1],W,18,.9,TY.pt)}for(let i=0;i<s;i++){const a=k+i*2;g.i.push(a,a+1,a+3,a,a+3,a+2)}}for(let i=0;i<10;i++){const a=i/10*TAU;lt_(g,[.10+Math.cos(a)*.412,.62+Math.sin(a)*.412,-.392],[.10+Math.cos(a)*.412,.62+Math.sin(a)*.412,9],[[.015,0],[.015,.010],[0,.012]],mnMe,TY.mt,6)}
 // рация: корпус, шкала, ручки, решётка динамика
 cl(g,(x,y,z)=>rbox(x+.46,y-.20,z+.12,.40,.195,.17,.03),[-.90,-.01,-.32],[-.02,.42,.08],.0125,(p,n,a)=>mul([.085,.105,.085],.8+.35*a),TY.pt);bx(g,-.46,.205,.052,.74,.335,.012,mul(mnMe,.55),TY.mt);{const x0=-.73,x1=-.33,y0=.245,y1=.335,z=.062;g.quad([x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z],[1.0,.62,.22],42);for(let i=0;i<=20;i++){const x=lerp(x0+.02,x1-.02,i/20);bx(g,x,y0+(i%5?.018:.028),z+.002,.0022,i%5?.018:.036,.002,mnDk,TY.pt)}for(const[y,h]of[[y0-.008,.016],[y1+.008,.016]])bx(g,(x0+x1)/2,y,z,.43,h,.014,mnMe,TY.mt);for(const x of[x0-.008,x1+.008])bx(g,x,(y0+y1)/2,z,.016,.106,.014,mnMe,TY.mt)}
 const kn=(x,y,r,c=mnDk)=>{lt_(g,[x,y,.058],[x,y,9],[[r*1.25,0],[r*1.25,.004],[r,.006],[r*.94,.034],[r*.8,.038],[0,.038]],c,TY.rb,26);bx(g,x,y+r*.55,.098,.004,r*.7,.004,mnW,TY.pt)};kn(-.66,.135,.038);kn(-.53,.135,.028);kn(-.42,.135,.028);kn(-.335,.120,.018,mnOr);for(let i=0;i<9;i++)bx(g,-.195,.085+i*.030,.060,.17,.012,.012,mnDk,TY.mt);g.blob([-.29,.300,.066],.009,2,1,()=>[1,1,1],34,0);
 // микрофон на витом шнуре
 g.push(mmm(mT(.04,.022,.20),mRy(.55)));cl(g,(x,y,z)=>smin(rbox(x,y,z,.034,.021,.058,.018),elp(x,y,z,[0,.004,-.05],[.036,.020,.030]),.012),[-.05,-.03,-.10],[.05,.04,.08],.0062,mnDk,TY.rb);bx(g,.036,.004,.0,.006,.016,.040,mnOr,TY.rb);for(let i=0;i<5;i++)bx(g,0,.0225,-.062+i*.010,.040,.002,.004,mnMe,TY.mt);g.pop();rp(g,t=>{const a=t*TAU*17;return[lerp(-.10,.03,t)+.010*Math.cos(a),.014+.010*Math.sin(a)+.02*Math.sin(t*3),lerp(.075,.150,t)+.012*Math.sin(t*6)]},.0036,.0036,mnDk,TY.rb,{n:230,k:5});
 // девять кружек: восемь ровно в ряд, девятая перевёрнута
 for(let i=0;i<9;i++){const x=.285+i%5*.150+(i>4?.075:0),z=i>4?.13:-.06+.01*R(),c=[[.42,.40,.36],[.44,.11,.035],[.085,.16,.21],[.42,.40,.36],[.40,.27,.07],[.42,.40,.36],[.10,.17,.10],[.44,.11,.035],[.42,.40,.36]][i];g.push(i===8?mmm(mT(x,.098,z),mRx(Math.PI),mRy(.7)):mmm(mT(x,0,z),mRy(R()*TAU)));lt_(g,[0,0,0],[0,1,0],[[0,.006],[.034,.0],[.038,.004],[.040,.092],[.0385,.096],[.0365,.092],[.034,.014],[0,.010]],c,TY.pt,30);rp(g,t=>{const a=lerp(-1.25,1.25,t);return[.036+.030*Math.cos(a),.050+.030*Math.sin(a),0]},.0052,.0044,c,TY.pt,{n:18,k:8,up:[0,0,1]});g.pop()}
 // тетрадь, карандаш, кассета
 g.push(mmm(mT(-.02,.006,.33),mRy(-.18)));bx(g,0,0,0,.21,.010,.145,[.40,.37,.29],TY.cl);for(let i=0;i<9;i++)bx(g,-.004,.0056,-.055+i*.013,.165,.0006,.0013,[.10,.13,.24],TY.cl);g.pop();bx(g,-.62,.012,.24,.104,.016,.066,mnDk,TY.pt,mRy(.3));bx(g,-.62,.0205,.24,.080,.001,.030,[.44,.40,.30],TY.cl,mRy(.3));
 return g}
const mnNdl=()=>{const g=new Geo();bx(g,0,0,0,.0032,.084,.0030,[.60,.03,.01],TY.pt);return g};
// ── угол карты: тот же лист, что лежал на капоте, только совсем близко ──
function mnMapTx(){const W_=2048,H_=1365,c=document.createElement('canvas');c.width=W_;c.height=H_;const x=c.getContext('2d'),R=rngOf(94);x.fillStyle='#ddd0ae';x.fillRect(0,0,W_,H_);
 const cs=9,nx=W_/cs+2|0,ny=H_/cs+2|0,F_=new Float32Array(nx*ny);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)F_[i+j*nx]=fbm(i*.022+3,j*.022+9,2,5);const iso=(lv,st,w)=>{x.strokeStyle=st;x.lineWidth=w;x.lineCap='round';x.beginPath();for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=F_[i+j*nx]-lv,b=F_[i+1+j*nx]-lv,d=F_[i+1+(j+1)*nx]-lv,e=F_[i+(j+1)*nx]-lv,p=[];if(a>0!==b>0)p.push([i+a/(a-b),j]);if(b>0!==d>0)p.push([i+1,j+b/(b-d)]);if(d>0!==e>0)p.push([i+e/(e-d),j+1]);if(e>0!==a>0)p.push([i,j+a/(a-e)]);for(let q=0;q+1<p.length;q+=2){x.moveTo(p[q][0]*cs,p[q][1]*cs);x.lineTo(p[q+1][0]*cs,p[q+1][1]*cs)}}x.stroke()};
 for(let i=0;i<13;i++)iso(.30+i*.034,i%4?'#6f92a066':'#4d7d82aa',i%4?2.4:4);
 x.strokeStyle='#3c4a4a50';x.lineWidth=2.6;for(let i=0;i<9;i++){const a=1.25+i*.085;x.beginPath();x.moveTo(900+Math.cos(a)*600,-2600+Math.sin(a)*600);x.lineTo(900+Math.cos(a)*4600,-2600+Math.sin(a)*4600);x.stroke()}for(const r of[2840,3300,3760]){x.beginPath();x.arc(900,-2600,r,.9,2.3);x.stroke()}
 // врезка: рамка и гравированная Луна
 const u=.62*W_,v=.46*H_,r=226;x.fillStyle='#e6dcc0';x.fillRect(u-330,v-330,660,660);x.strokeStyle='#33393acc';x.lineWidth=5;x.strokeRect(u-330,v-330,660,660);x.lineWidth=2;x.strokeRect(u-316,v-316,632,632);
 {const g=x.createRadialGradient(u-90,v-80,20,u,v,r);g.addColorStop(0,'#d9d2bd');g.addColorStop(.7,'#b5ae9a');g.addColorStop(1,'#8d8776');x.fillStyle=g;x.beginPath();x.arc(u,v,r,0,7);x.fill();x.save();x.clip();
  for(const[a,b,s]of[[-70,-60,96],[40,-96,70],[66,0,84],[-20,40,60],[-120,50,58]]){x.fillStyle='#6e695a50';x.beginPath();for(let i=0;i<=40;i++){const t=i/40*TAU,q=s*(.75+.5*vn(Math.cos(t)*1.5+a,Math.sin(t)*1.5+b,2));x.lineTo(u+a+Math.cos(t)*q,v+b+Math.sin(t)*q*.9)}x.fill()}
  for(let i=0;i<420;i++){const a=R()*TAU,q=Math.sqrt(R())*r*.97,s=1.8+Math.pow(R(),6)*40,k=Math.sqrt(Math.max(.08,1-(q/r)**2)),X=u+Math.cos(a)*q,Y=v+Math.sin(a)*q;x.save();x.translate(X,Y);x.rotate(a);x.scale(k,1);x.rotate(-a);x.lineCap='round';x.strokeStyle='#4b4a40c8';for(let h=0;h<Math.max(2,s*.42);h++){const f=h/Math.max(2,s*.42);x.lineWidth=Math.max(1,1.7-f);x.beginPath();x.arc(s*.10*f,s*.10*f,s*(1-f*.42),2.75+f*.55,4.95-f*.55);x.stroke()}x.strokeStyle='#4b4a4060';x.lineWidth=1.2;x.beginPath();x.arc(0,0,s,5.3,8.6);x.stroke();if(s>9){x.strokeStyle='#f3ecd690';x.lineWidth=2;x.beginPath();x.arc(0,0,s*1.04,-.2,1.6);x.stroke()}x.restore()}
  x.strokeStyle='#4b4a4048';x.lineWidth=1.7;for(let i=0;i<150;i++){const t=.1+i/150*1.7,q=r-4,l=26+46*Math.sin((t-.1)/1.7*Math.PI)*(.7+.6*R());x.beginPath();x.moveTo(u+Math.cos(t-.35)*q,v+Math.sin(t-.35)*q);x.lineTo(u+Math.cos(t-.35)*(q-l),v+Math.sin(t-.35)*(q-l));x.stroke()}x.restore();x.strokeStyle='#33393a';x.lineWidth=4;x.beginPath();x.arc(u,v,r,0,7);x.stroke()}
 // та самая точка
 {const X=u+88,Y=v+62;x.fillStyle='#e6dcc0d8';x.beginPath();x.arc(X,Y,27,0,7);x.fill();x.strokeStyle='#17191a';x.lineWidth=5;x.beginPath();x.arc(X,Y,20,0,7);x.stroke();x.fillStyle='#17191a';x.beginPath();x.arc(X,Y,9.5,0,7);x.fill()}
 // рамка листа по верхнему и правому краю
 x.strokeStyle='#33393a';x.lineWidth=9;x.beginPath();x.moveTo(0,64);x.lineTo(W_-64,64);x.lineTo(W_-64,H_);x.stroke();x.lineWidth=3.5;x.beginPath();x.moveTo(0,92);x.lineTo(W_-92,92);x.lineTo(W_-92,H_);x.stroke();for(let i=0;i<12;i++){x.fillStyle=i%2?'#33393a':'#ddd0ae';x.fillRect(W_-92-(i+1)*170,68,170,20);x.fillRect(W_-88,92+i*170,20,170)}
 x.fillStyle='#3d5f6c90';x.font='600 34px "Golos Text",Arial,sans-serif';x.letterSpacing='26px';x.fillText('МНОГОЛЕТНИЙ ЛЁД',120,250);x.letterSpacing='3px';x.fillStyle='#33393ad0';x.font='600 25px "Golos Text",Arial,sans-serif';x.fillText('Девятый горизонт. Экземпляр 1',120,44);x.letterSpacing='0px';
 {const g=x.createLinearGradient(.367*W_-34,0,.367*W_+34,0);g.addColorStop(0,'#5a452200');g.addColorStop(.46,'#5a45223c');g.addColorStop(.5,'#fff6dca0');g.addColorStop(.56,'#5a452248');g.addColorStop(1,'#5a452200');x.fillStyle=g;x.fillRect(.367*W_-34,0,68,H_)}
 x.strokeStyle='#6b431c3a';x.lineWidth=17;x.beginPath();x.arc(330,1010,190,.3,5.7);x.stroke();for(let i=0;i<4200;i++){x.fillStyle=R()<.5?'#4a37180f':'#fffbe814';x.fillRect(R()*W_,R()*H_,3+R()*14,1+R()*2.4)}
 const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.SRGB8_ALPHA8,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const q of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE);return t}
function mnLight(){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.R16F,mnN,mnN,0,gl.RED,gl.FLOAT,mnHT);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);MN4.ht=t;
 const n=1024,l=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,l);gl.texStorage2D(gl.TEXTURE_2D,11,gl.RGBA8,n,n);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,l,0);gl.viewport(0,0,n,n);gl.disable(gl.DEPTH_TEST);gl.useProgram(PMl.p);setU(PMl,{uHt:t,uL:mnL});gl.bindVertexArray(vEmpty);gl.drawArrays(gl.TRIANGLES,0,3);gl.enable(gl.DEPTH_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(f);gl.bindTexture(gl.TEXTURE_2D,l);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const q of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE);MN4.lb=l;gl.bindVertexArray(null)}
// сборка кусками: каждый кадр ролика по одному делу. now: доделать всё сразу
function needMoon(now,land){const gn=(f,end,q=1)=>{let it=null;const j=()=>{const h=HQ;HQ=q;try{it??=f();if(it.next().done)end?.();else MNQ.unshift(j)}finally{HQ=h}};return j},
  m=(k,f,n=1,q=1)=>{const g=new Geo();MNQ.push(gn(function*(){const r=f(g);if(r?.next)yield*r;else if(r)g.o=r},()=>{MN4[k]=mesh(g.o||g,n)},q))};
 if(!MN4&&!MNQ){MN4={ok:0};MNQ=[gn(mnProgs1),gn(mnProgs2),()=>{MN4.tx=mnMapTx()},mnHeights,()=>{MN4.t=iceMake(PMt,1024)},mnLight,()=>{MN4.gr=mnGround()}];m('s1',mnBase1);m('s2',mnBase2);m('bc',mnBcn);m('su',mnSuit,8);m('s8',mnSuit,8,2.1);m('gs',mnGlass,8);m('sh',mnShaft);m('bm',mnBeam);m('rv',mnRov);m('wh',mnWh,6);m('hd',mnHead);m('ir',mnIris);m('ln',mnLens);m('fl',mnFar2);m('rm',mnRoom);m('nd',mnNdl)}
 if(land&&MN4&&!MN4.lnd){MN4.lnd=1;MN4.ok=0;MNQ=MNQ||[];for(const[k,f,n]of LND)m(k,f,n);for(const[k,a]of[['j1',.34],['j2',.70],['j3',1]])m(k,g=>mnJump(g,a),1);MNQ.push(()=>{LSU=null},gn(lnProgs))}
 const one=()=>{const j=MNQ.shift();try{j()}catch(e){console.error(e);MN4.bad=1}gl.bindVertexArray(null);if(!MNQ.length){MNQ=null;MN4.ok=1}};if(now)while(MNQ)one();else if(MNQ)one()}
function freeMoon(){MNQ=null;mnHT=null;const h=MN4;MN4=null;view.moo=null;if(!h)return;for(const k in h)if(h[k]?.va){gl.deleteVertexArray(h[k].va);gl.deleteBuffer(h[k].nb)}for(const k of['tx','t','ht','lb'])if(h[k])gl.deleteTexture(h[k]);for(const p of[PMt,PMl,PMg,PMw,PMo,PMs,PMb,PMd,PMp,PMc,PMv,PMf,PMk])if(p)gl.deleteProgram(p.p);PMf=PMk=null;PMt=PMl=PMg=PMw=PMo=PMs=PMb=PMd=PMp=PMc=PMv=null}
// ── кадр ──
const mnEd=norm([.20,.33,-.92]);
function renderMoon(dt){T0+=dt;if(!MN4?.ok)needMoon(1);const I=view.moo,cam=[view.m[12],view.m[13],view.m[14]],asp=W/HH,far=I.k==='orb'?900:640,VP=mm(persp(view.fov,asp,I.near||.05,far),invR(view.m)),ty=Math.tan(view.fov/2),L=I.L||mnL,U={uCam:cam,uL:L,uHc:[.80,.94,1.18],uHp:I.hp||0,uTime:I.t||0,uN:TN,uT:MN4.t,uEd:I.ed||mnEd,uEr:I.er||.072,uEl:I.el||norm([-.70,.36,.62]),uEp:I.ep??.35,uCW:view.m,uTan:[ty*asp,ty],uVP:VP,uSt:I.st??.55,uHt:MN4.ht,uLb:MN4.lb,uSg:SIGN,uLd:I.ld??1,uGy:0,uDu:1,uIn:0,uP1:[0,0,0,1],uK1:[0,0,0],uK2:[0,0,0],uSh:shTex,uSM:SM};
 const full=(P_,o)=>{gl.depthMask(false);gl.useProgram(P_.p);setU(P_,{...U,...o});gl.bindVertexArray(vEmpty);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthMask(true)},one=(m,...X)=>{m.n=0;for(const x of X)push(m,x.m||x,...(x.c||[1,1,1]),x.w??1);draw(m)};
 const land=I.k==='land',O=[];
 if(land){// что стоит в кадре
  if(I.base!==0)O.push([0,MN4.s1,[I4()]],[0,MN4.s2,[I4()]],[0,MN4.bc,[{m:I4(),w:Math.pow(Math.max(0,Math.sin((I.t||0)*2.3)),6)*1.6+.05}]]);
  if(I.rv){const r=I.rv,y=mnY(r.p[0],r.p[1])-.045,B=mmm(mT(r.p[0],y,r.p[1]),mRy(r.y),mRx(r.b||0)),H_=mmm(B,mT(0,1.14,.40),mRy(r.hy||0),mRx(r.hx||0)),w=[];for(const s of[-1,1])for(const z of[-.47,0,.47])w.push(mmm(B,mT(s*.50,.255,z),mRx(r.w||0),s<0?mRy(Math.PI):I4()));O.push([y,MN4.rv,[B]],[y,MN4.wh,w],[y-2,MN4.hd,[H_]],[y-9,MN4.ir,[{m:H_,w:(r.e??1)}]],[y-9,MN4.fl,[{m:B,w:(r.f??1)*2.6}]]);I.lens=H_}
  if(I.su){const A=[...Array(8)].map((_,i)=>mnF8(i)).filter((_,i)=>!I.hide?.includes(i)).map(q=>mmm(mT(...q.p),mRy(q.yaw)));const nr=X=>len(sub([X[12],X[13],X[14]],cam))<6,a=A.filter(nr),b=A.filter(X=>!nr(X));if(a.length)O.push([mnFl,MN4.su,a]);if(b.length)O.push([mnFl,MN4.s8,b]);I.gl=A}}
 if(I.ob)for(const q of I.ob)O.push([q[0],MN4[q[1]],q[2]]);
 if(land||I.ob){// тени от солнца
  const c=I.sh||[0,2,10,17],V=invR(lookAt(add(c,mul(L,90)),c));U.uSM=SM=mm(ortho(-c[3],c[3],-c[3],c[3],1,230),V);gl.bindFramebuffer(gl.FRAMEBUFFER,shFB);gl.viewport(0,0,SH,SH);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.6,3);gl.useProgram(PS.p);setU(PS,{uSM:U.uSM,uTime:0,uCam:cam});for(const[,m,X]of O)one(m,...X);gl.disable(gl.POLYGON_OFFSET_FILL)}
 gl.bindFramebuffer(gl.FRAMEBUFFER,FB.ms);gl.viewport(0,0,FB.w,FB.h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 if(I.k==='map')full(PMp,{uMp:MN4.tx,uPg:I.pg,uPf:I.pf});
 else if(I.k==='disc')full(PMd,{uAsp:asp,uRr:I.r,uRt:I.rt||0});
 else if(I.k==='orb'){full(PMs);gl.useProgram(PMw.p);setU(PMw,{...U,uOf:I.of});gl.bindVertexArray(MN4.gr.va);gl.drawElements(gl.TRIANGLES,MN4.gr.c,gl.UNSIGNED_INT,0);if(O.length){gl.useProgram(PMo.p);setU(PMo,U);for(const[,m,X]of O)one(m,...X)}}
 else if(I.k==='room'){full(PMs,{uSt:.8});gl.useProgram(PMo.p);setU(PMo,{...U,uIn:1,uDu:.0,uP1:I.p1||[-.53,.30,.20,.05],uK1:I.k1,uK2:I.k2});if(I.rk)for(const[k,M_]of I.rk)one(MN4[k],M_);else{one(MN4.rm,I4());one(MN4.nd,mT(I.nx,.29,.0665))}}
 else{full(PMs);gl.useProgram(PMg.p);setU(PMg,{...U,uWv:I.wv||0,uWa:I.wa||0});gl.bindVertexArray(MN4.gr.va);gl.drawElements(gl.TRIANGLES,MN4.gr.c,gl.UNSIGNED_INT,0);
  gl.useProgram(PMo.p);setU(PMo,U);const hx=mT(mnC[0],0,mnC[1]);one(MN4.sh,hx);for(const[y,m,X]of O){setU(PMo,{uGy:y});one(m,...X)}
  gl.enable(gl.BLEND);gl.depthMask(false);if(I.hp>.002){gl.blendFuncSeparate(gl.ONE,gl.ONE,gl.ZERO,gl.ONE);gl.useProgram(PMb.p);setU(PMb,U);one(MN4.bm,{m:hx,w:I.bk??.5})}
  gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);gl.useProgram(PMv.p);setU(PMv,U);if(I.gl)one(MN4.gs,...I.gl);if(I.lens)one(MN4.ln,I.lens);
  if(I.b4){gl.useProgram(PMc.p);setU(PMc,{...U,uR:xd(view.m,[1,0,0]),uU:xd(view.m,[0,1,0]),uCn:I.cn||cam,uB4:I.b4,uX:I.dx||16});gl.bindVertexArray(vEmpty);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,I.dn||9000)}
  if(I.ds){gl.useProgram(PMk.p);setU(PMk,{...U,uCn:I.dc,uE:[I.ds[0],I.ds[1],I.ds[2],I.dk||1],uX:I.dx||16});gl.bindVertexArray(vEmpty);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,I.dn||9000)}
  if(I.pl){gl.blendFuncSeparate(gl.ONE,gl.ONE,gl.ZERO,gl.ONE);gl.useProgram(PMf.p);setU(PMf,U);one(MN4.pm,I.pl)}
  gl.depthMask(true);gl.disable(gl.BLEND)}
 LENS.sun=null;const nt=DAY.nt;DAY.nt=0;post();DAY.nt=nt}
// ── звук. На Луне его нет: слышно дыхание, помпу скафандра и то, что пришло через ботинки ──
const mnNz=(P_,F_,G_,q=.8,type='bandpass',at=0,wet=0)=>{const c=AU.c;if(!c)return;const t=c.currentTime+at,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain(),e=P_[P_.length-1];s.buffer=AU.n;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(F_[0],t);g.gain.setValueAtTime(Math.max(.0001,G_[0]),t);for(let i=1;i<P_.length;i++){b.frequency.linearRampToValueAtTime(F_[i],t+P_[i]);g.gain.linearRampToValueAtTime(Math.max(.0001,G_[i]),t+P_[i])}s.connect(b);b.connect(g);g.connect(AU.m);if(wet){const w=c.createGain();w.gain.value=wet;g.connect(w);w.connect(AU.rv)}s.start(t,Math.random()*1.2);s.stop(t+e+.05)};
// вдох, щелчок клапана, выдох
const mnBr=(at,v=1,k=1)=>{mnNz([0,.25*k,.95*k,1.15*k],[620,980,1350,1200],[0,.16*v,.13*v,0],1.1,'bandpass',at);mnNz([0,.3*k,1.0*k,1.15*k],[2300,3000,3600,3300],[0,.035*v,.030*v,0],1.4,'bandpass',at);AU.tone(1450,.020*v,.03,'square',at+1.30*k,0,900);AU.noise(2400,3,.05*v,.03,'bandpass',at+1.30*k);mnNz([0,.18*k,.8*k,1.55*k],[900,760,520,380],[0,.19*v,.10*v,0],.8,'bandpass',at+1.42*k);mnNz([0,.2*k,1.4*k],[300,260,180],[0,.10*v,0],.7,'lowpass',at+1.42*k)},
 mnHum=(d,v=.03)=>{for(const[f,k]of[[116,1],[233,.35],[351,.16]])AU.tone(f,v*k,d*2.6,'triangle',0,0,f,.3)},
 // удар через подошвы: низ, глухой толчок и чуть-чуть того, что слышно из телефона
 mnTh=(v=1)=>{AU.tone(54,.62*v,.55,'sine',0,0,30,.006);AU.tone(108,.34*v,.22,'triangle',0,0,56,.004);AU.tone(196,.13*v,.11,'triangle',0,0,92,.003);AU.noise(210,.7,.55*v,.20,'lowpass');AU.tone(50,.42*v,.60,'sine',.27,0,28,.006);AU.tone(98,.22*v,.22,'triangle',.27,0,52,.004);AU.noise(180,.7,.36*v,.22,'lowpass',.27)},
 mnRt=(d,v=.10)=>{const n=Math.round(d/.09),P_=[],F_=[],G_=[];for(let i=0;i<=n;i++){P_.push(i*.09);F_.push(1500+900*Math.random());G_.push(i===0||i===n?0:v*(.45+.9*Math.random()*Math.random()))}mnNz(P_,F_,G_,.55);mnNz([0,.05,d-.05,d],[2700,2700,2700,2700],[0,v*.30,v*.30,0],.5,'highpass');for(let i=0;i<d*5;i++)AU.noise(1800+2600*Math.random(),4,v*1.4*Math.random(),.02,'bandpass',Math.random()*d)};
// обрыв: всё, что ещё звучало, гаснет разом
const mnCut=()=>{const c=AU.c;if(c&&AU.tr)for(const g of AU.tr){g.gain.cancelScheduledValues(c.currentTime);g.gain.setTargetAtTime(0,c.currentTime,.05)}};
// голос из рации: гул связок через три форманты, поверх него треск. Слова те же, что в подписи
function mnVoice(at,v=.5){const c=AU.c;if(!c)return;const t=c.currentTime+at,o=c.createOscillator(),nz=c.createBufferSource(),ng=c.createGain(),sg=c.createGain(),bus=c.createGain(),hp=c.createBiquadFilter(),lp=c.createBiquadFilter(),ws=c.createWaveShaper(),E=1.62;o.type='sawtooth';nz.buffer=AU.n;nz.loop=true;const cu=new Float32Array(257);for(let i=0;i<257;i++){const x=i/128-1;cu[i]=Math.tanh(x*2.4)}ws.curve=cu;hp.type='highpass';hp.frequency.value=380;lp.type='lowpass';lp.frequency.value=2900;
 // «Пётр»: п’-о-т-р, «приём»: пр’-и-й-о-м. Время, высота, голос, шум, F1, F2, F3
 const K=[[0,214,0,0,300,1900,2700],[.03,218,0,.5,300,1900,2700],[.05,222,.7,.05,330,1800,2600],[.12,232,1,0,540,1150,2450],[.24,226,.95,0,560,980,2450],[.29,214,.1,0,420,1300,2500],[.33,208,0,0,400,1600,2600],[.36,206,0,.6,400,1700,2700],[.40,204,.55,.12,430,1350,1900],[.44,202,.2,.05,430,1350,1900],[.47,200,.5,.08,420,1350,1950],[.52,198,.0,0,400,1300,2100],[.74,196,0,0,300,1700,2600],[.77,198,0,.5,300,1700,2600],[.80,202,.45,.10,380,1500,2000],[.84,206,.25,.05,340,1700,2300],[.88,212,.9,0,300,2250,2950],[1.00,218,.95,0,290,2300,3000],[1.08,222,.8,0,330,2000,2700],[1.17,226,1,0,540,1150,2450],[1.32,214,.95,0,560,960,2400],[1.40,204,.6,0,300,1050,2200],[1.54,192,.45,0,270,1000,2150],[1.62,186,0,0,270,1000,2150]];
 const ln=(p,i,s=1)=>{p.setValueAtTime(K[0][i]*s,t);for(let q=1;q<K.length;q++)p.linearRampToValueAtTime(K[q][i]*s,t+K[q][0])};ln(o.frequency,1);ln(sg.gain,2);ln(ng.gain,3);o.connect(sg);nz.connect(ng);for(const[i,q,g]of[[4,7,1],[5,11,.75],[6,13,.42]]){const b=c.createBiquadFilter(),w=c.createGain();b.type='bandpass';b.Q.value=q;ln(b.frequency,i);w.gain.value=g;sg.connect(b);ng.connect(b);b.connect(w);w.connect(bus)}bus.gain.value=2.6;bus.connect(ws);ws.connect(hp);hp.connect(lp);const g=c.createGain();g.gain.value=v;lp.connect(g);g.connect(AU.m);const w=c.createGain();w.gain.value=.12;g.connect(w);w.connect(AU.rv);o.start(t);nz.start(t);o.stop(t+E+.05);nz.stop(t+E+.05)}
// ── планы ──
const mnSm=t=>t*t*t*(t*(t*6-15)+10),mnPul=(t,B)=>{let p=0;for(const[b,a]of B){const u=t-b;if(u>0)p+=a*((1-Math.exp(-u*22))*Math.exp(-u*2.0)+(u>.27?.55*(1-Math.exp(-(u-.27)*22))*Math.exp(-(u-.27)*2.6):0))}return p};
const mnMapS=(o,T0_,on)=>({pre:1,fov:30,hh:.26,ap:1.1,ga:[.95,1,1.06],gb:[1.08,1,.88],fi:0,fo:0,...o,on(q){on?.(q)},fr(q,t){const T=T0_+t,k=mnSm(clamp(T/6.7)),e=[lerp(-.030,.036,k),lerp(.150,.2195,k),lerp(.150,-.0035,k)],l=[lerp(.004,.036,k),0,lerp(.010,-.008,k)];view.m=lookAt(e,l);view.moo={k:'map',t:T,pg:1.62*sstep(2.55,5.0,T)+.0001,pf:sstep(5.05,5.85,T)};q.foc=len(sub(e,l))*20}});
// где едет Малыш: a угол на круге, v скорость колёс
const mnRv=(a,o={})=>({p:[Math.sin(a)*19.6,10+Math.cos(a)*19.6],y:a+Math.PI/2,w:a*19.6/.255,...o});
const HINT4=()=>snd('f9',[
 mnMapS({cap:'В углу карты была точка, про которую никто не спросил.',capAt:.5,d:3.6,fi:.5},0,()=>{AU.pad([38,45,50,53],.050,7.4);AU.paper()}),
 mnMapS({cap:'Старший карту не забыл. Он её оставил.',capAt:.25,d:3.3},3.6,()=>{for(let i=0;i<9;i++)AU.noise(2600+900*(i%2),1.6,.045,.16,'bandpass',i*.155,.05)}),
 {pre:1,d:2.5,fov:40,fi:0,fo:0,hh:.1,on(){AU.boom(1);AU.pad([26,38,45,52,57],.055,8);hBeat(.8)},fr(q,t){const k=t/q.d;view.m=lookAt([0,0,0],[0,0,-1]);view.moo={k:'disc',t,r:lerp(.56,1.02,k*k*.75+k*.25),rt:-.05*t,L:norm([-.66,.42,.62])}}},
 {pre:1,cap:'Сорок лет назад там работали девять человек.',capAt:.5,d:4.5,fov:36,fi:0,hh:.15,fr(q,t){const k=t/q.d,e=[lerp(-6,5,k),lerp(25,19,k),0];view.m=lookAt(e,[lerp(-2,9,k),lerp(-1.5,.5,k),-100]);view.moo={k:'orb',near:.5,t:t+3,of:[lerp(20,34,k),-t*7+40],L:norm([-.86,.20,-.30]),ed:norm([.13,lerp(-.268,-.100,k*.7+.3*mnSm(k)),-1]),er:.066,el:norm([-.80,.32,.46]),ep:.5,st:.6}}},
 {pre:1,cap:'Свет на станции горит до сих пор.',capAt:.5,d:4.7,fov:42,fi:.25,fo:0,hh:.25,on(){AU.pad([33,45,52,57],.045,6);mnHum(5,.02)},fr(q,t){const k=t/q.d,e=k*k*(3-2*k)*.6+k*.4,a=.04+t*.040;view.m=lookAt([lerp(13.5,10,e),lerp(1.8,2.4,e),lerp(37,34.5,e)],[lerp(.6,-.6,e),3.0,8]);view.moo={k:'land',t:t+2,sh:[0,2,10,17],rv:mnRv(a,{hy:.25*Math.sin(t*.9),f:1})}}},
 {pre:1,cap:'Луноход до сих пор ездит по кругу и ждёт своих.',capAt:.4,d:4.7,fov:32,fi:.2,fo:0,hh:.22,ap:.5,on(){mnHum(5,.022);AU.tone(310,.05,.5,'sine',2.1,.5,250,.05);AU.tone(250,.05,.7,'sine',2.75,.5,196,.06)},fr(q,t){const k=t/q.d,st=sstep(1.9,1.2,t),a=-.10+(t<1.9?t*.050-.0357*Math.max(0,t-1.2)**2:.0777),h=sstep(2.0,3.0,t),p=mnRv(a).p,yaw=a+Math.PI/2,f=[Math.sin(yaw),0,Math.cos(yaw)],s=[f[2],0,-f[0]],y=mnY(...p),e=add([p[0],y,p[1]],add(mul(f,lerp(4.0,3.3,k)),add(mul(s,lerp(-1.95,-1.6,k)),[0,lerp(.86,1.0,k),0])));view.m=lookAt(e,[p[0]+f[0]*.1-s[0]*-.45,y+.70,p[1]+f[2]*.1-s[2]*-.45]);q.foc=len(sub(e,[p[0],y+.9,p[1]]));
   view.moo={k:'land',t:t+8,sh:[p[0],1,p[1],4.2],rv:{...mnRv(a),hy:lerp(-.35+.06*Math.sin(t*2),.62,h),hx:lerp(.06,-.36,h),b:.012*Math.sin(t*9)*st,e:t>3.55&&t<3.68?.1:1},ed:norm([-.52,.44,-.72])}}},
 {pre:1,cap:'Вернулся один. Это следы остальных.',capAt:.6,d:4.8,fov:46,fi:.2,fo:0,hh:.25,on(){AU.pad([31,43,50,55],.045,5.6)},fr(q,t){const k=t/q.d,e=k*.55+.45*mnSm(k);view.m=lookAt([lerp(1.5,.3,e),lerp(.95,2.4,e),lerp(-3.4,-16,e)],[lerp(-.3,0,e),lerp(-.5,-.3,e),lerp(-9,-44,e)]);view.moo={k:'land',t:t+12,sh:[0,1,-4,11],ed:norm([.17,.115,-1]),er:.058,ep:.6}}},
 {pre:1,cap:'Воздуха нет. Стука не услышишь.',capAt:.8,d:4.2,fov:40,fi:.12,fo:0,hh:.55,ap:.5,on(){mnCut();mnBr(.25,1);mnBr(3.05,.9,.9)},fr(q,t){const e=[.55-.02*t,.34,-24.5-.05*t];view.m=lookAt(e,[.0,.18,-40]);q.foc=2.9;view.moo={k:'land',t:t+16,base:0,sh:[0,0,-28,7],ed:norm([.125,.150,-1]),er:.052,ep:.5}}},
 {pre:1,cap:'Его чувствуешь ногами.',capAt:.9,d:5.6,fov:40,fi:0,fo:0,hh:.55,ap:.45,on(q){q.i=0;mnBr(1.55,.6,.5)},fr(q,t){const B=[[-1.05,.8],[1.95,1.25]],e=[.46-.02*t,.34,-24.73-.05*t];view.m=lookAt(e,[.0,.22+.03*t,-40]);q.foc=2.9;const hit=B.map(v=>v[0]+48/34);while(q.i<2&&t>=hit[q.i]){mnTh(.75+.5*q.i);P.shake=.9+.9*q.i;q.i++;if(q.i===2)mnBr(1.1,.5,.55)}
   const c=t<B[1][0]+.02?0:1,w=(t-B[c][0])*34;view.moo={k:'land',t:t+20,base:0,sh:[0,0,-28,7],hp:mnPul(t,B)*.8,bk:.30,wv:w,wa:B[c][1]*Math.exp(-w*.010),b4:[t-B[0][0],t-B[1][0],0,0],cn:[0,0,-31],dx:13,ed:norm([.125,.150,-1]),er:.052,ep:.5+mnPul(t,B)*2}}},
 {pre:1,d:4.6,fov:36,fi:0,fo:0,hh:.35,on(q){q.i=0;AU.pad([26,33,38,45],.05,5)},fr(q,t){const B=[[.25,1.1],[2.55,1.7]],k=t/q.d;while(q.i<2&&t>=B[q.i][0]){mnTh(1.05+.3*q.i);P.shake=1.4+q.i;q.i++}{const x=lerp(7.5,3.4,k),z=lerp(-62.5,-65.2,k);view.m=lookAt([x,mnY(x,z)+lerp(2.3,1.35,k),z],[lerp(.8,.2,k),lerp(-5.0,-4.3,k),-82])}const c=t<B[1][0]?0:1,w=Math.max(0,t-B[c][0])*34;view.moo={k:'land',t:t+26,base:0,su:1,sh:[0,-6,-82,13],hp:.05+mnPul(t,B)*.85,bk:.42,wv:w+8,wa:B[c][1]*.7,b4:[t-B[0][0]+.2,t-B[1][0]+.2,0,0],cn:[2,0,-64],dx:15,ed:norm([.10,.42,-1]),ep:.4+mnPul(t,B)*2}}},
 {pre:1,cap:'Скафандры застёгнуты. Внутри никого.',capAt:1.1,d:4.9,fov:32,fi:0,fo:0,hh:.4,ap:.6,on(q){q.i=0;AU.pad([25,32,37],.06,5.4)},fr(q,t){const B=[[.55,.75],[2.75,1.35]],k=mnSm(t/q.d);while(q.i<2&&t>=B[q.i][0]){mnTh(.9+.4*q.i);P.shake=.6+.7*q.i;q.i++}const F=mnF8(3),f=[Math.sin(F.yaw),0,Math.cos(F.yaw)],s=[f[2],0,-f[0]],h=add(F.p,[0,1.735,0]),e=add(h,add(mul(f,lerp(1.9,.78,k)),add(mul(s,lerp(.55,.10,k)),[0,lerp(.10,.055,k),0])));view.m=lookAt(e,add(h,[0,lerp(-.12,.0,k),0]));q.foc=len(sub(e,h));view.moo={k:'land',near:.04,t:t+30,base:0,su:1,sh:[...F.p,3.4],hp:.08+mnPul(t,B)*.38,bk:.2,wv:0,wa:0,b4:[t-B[0][0]+.2,t-B[1][0]+.2,0,0],cn:F.p,dx:5,dn:3500}}},
 {pre:1,d:3.7,dark:1,fi:0,fov:50,cs:'t',cap:'<em style="letter-spacing:.32em;text-transform:uppercase">Глава четвёртая</em><b style="font-size:clamp(30px,17cqh,150px);letter-spacing:.06em">ТИШИНА</b>',on(){view.dim=0;AU.hit(1.1);AU.pad([26,38,45,50,57],.055,3.6)},fr(){}},
 {pre:1,cap:'— Пётр, приём.',capAt:1.75,d:5.4,fov:30,fi:.5,fo:.9,hh:.3,ap:.55,ga:[.94,1,1.10],on(){mnRt(4.6,.085);AU.tone(2525,.05,.24,'sine',1.15,0,2525,.004);mnVoice(1.75,.34);AU.tone(2475,.05,.24,'sine',3.75,0,2475,.004)},fr(q,t){const k=t/q.d,e=[lerp(.55,.36,k),lerp(.50,.46,k),lerp(1.72,1.52,k)],l=[lerp(.02,-.06,k),.335,-.05],v=t>1.75&&t<3.3?.5+.5*Math.sin(t*31)*Math.sin(t*13+1):0;view.m=lookAt(e,l);q.foc=len(sub(e,[-.46,.25,.05]));const g=.62+.05*Math.sin(t*17)*Math.sin(t*5)+.6*v;view.moo={k:'room',t:t+40,nx:-.60+.16*sstep(.6,1.4,t)+.030*v+.004*Math.sin(t*9),k1:mul([9.5,5.0,1.7],g),k2:[.16,.23,.36],ed:norm([-.22,.115,-1]),er:.13,el:norm([-.75,.35,.42]),ep:.25}}}],[.1,.1,,.55,.6,.35,.65,.8,1.0,,.95,,1.6]);
