// ───────── графика: двенадцать эффектов, каждый со своим выключателем ─────────
// GX.v — сила эффекта сейчас (0…1, плавно), CFG.gx — что выбрал игрок, GX.lod — что игра пригасила сама, если телефон не успевает
const GXL=[['noi','Шум',5],['nrm','Нормали',5],['rgh','Шероховатость',5],['cao','Тени у предметов',4],['hdr','Небо HDRI',9],['sof','Мягкие тени',4],['ref','Отражения',4],['prt','Частицы',9],['sss','Свет в снегу',9],['vol','Объёмный свет',3],['mbl','Размытие',3],['grd','Цветокоррекция',9]];
// ступени экономии: [чёткость сцены, подробность эффектов]. Сначала сцена рисуется мельче, а резкость достраивается; сами эффекты гаснут только в самом конце
const GXK=[[1,1],[.90,1],[.82,2],[.74,2],[.66,2],[.60,3],[.54,4],[.46,5]];
const GX={v:Object.fromEntries(GXL.map(q=>[q[0],1])),lod:0,k:0,q:1,base:1,full:0,cmp:0,dead:0,fr:null,pm:null,pc:[0,0,0],cut:1,et:0,dt:.016,T:null,w:[],wt:0,rest:3,ok:0,hold:12,up:0,md:'',
 want(k){return !GX.dead&&!GX.cmp&&(CFG.gx?.[k]??1)?1:0},
 // третье число в списке: с какой подробности эффект выключается
 off(k){return CFG.gxa!==0&&GX.lod>=GXL.find(q=>q[0]===k)[2]},
 step(dt){for(const[k]of GXL){const t=GX.want(k)&&!GX.off(k)?1:0,v=GX.v[k];GX.v[k]=Math.abs(t-v)<.01?t:v+(t-v)*Math.min(1,dt*(GX.cmp?30:7))}},
 // доля точек, в которой рисуется сцена
 rs(){return GX.full?1:clamp(qual*GX.base*GX.q,.36,1)},
 set(k,init){GX.k=clamp(k,0,GXK.length-1);const[q,l]=GXK[GX.k],t=GX.touch;GX.q=q;GX.lod=CFG.gxa===0?(t?1:0):!t&&GX.k===0?0:l;GX.w.length=0;GX.wt=0;GX.rest=init?3:1;if(!init){CFG.gk=GX.k;cfg();resizeGL()}},
 // регулятор: смотрит на середину кадров за полторы секунды, случайные рывки не считает. Стало легко, пробует вернуть ступень назад
 tick(ms){if(GX.md!==mode){GX.md=mode;GX.rest=Math.max(GX.rest,1.5);GX.w.length=0;GX.wt=0}if(mode==='ident'||mode==='shop'||mode==='boot')return;const s=ms/1000;if(GX.rest>0){GX.rest-=s;return}GX.w.push(ms);GX.wt+=s;if(GX.wt<1.5)return;const a=GX.w.sort((x,y)=>x-y),m=a[a.length>>1];GX.w=[];GX.wt=0;GX.up+=1.5;
  if(m>21.5){GX.ok=0;if(GX.back){GX.hold=Math.min(240,GX.hold*2);GX.back=0}if(GX.k<GXK.length-1){GX.up=0;GX.set(GX.k+(m>36?2:1))}}
  else{if(GX.back&&GX.up>6)GX.back=0;GX.ok=m<17.8?GX.ok+1:0;if(GX.ok>=3&&GX.k>0&&GX.up>=GX.hold&&mode!=='trailer'){GX.up=0;GX.ok=0;GX.back=1;GX.set(GX.k-1)}}},
 init(){GX.touch=matchMedia('(pointer:coarse)').matches;GX.base=GX.touch?.84:(window.devicePixelRatio||1)>1.4?.88:1;if(CFG.q)qual=CFG.q;GX.set(Math.max(0,(CFG.gk||0)-1),1);if(!GX.dead)resizeGL()},
 sz(w,h){const T=GX.T;if(T)for(const k in T){gl.deleteFramebuffer(T[k].f);gl.deleteTexture(T[k].t)}GX.T={};const F=gl.getExtension('EXT_color_buffer_float');
  // лёгкие форматы: глубина одним числом, тень двумя, лучи без прозрачности
  const fm={z:[gl.R16F,gl.RED],a:[gl.RG16F,gl.RG],b:[gl.RG16F,gl.RG],v:F?[gl.R11F_G11F_B10F,gl.RGB]:[gl.RGBA16F,gl.RGBA],w:F?[gl.R11F_G11F_B10F,gl.RGB]:[gl.RGBA16F,gl.RGBA]};
  GX.mk=(k,s)=>{if(GX.T[k])return GX.T[k];const W=Math.max(2,w>>s),H=Math.max(2,h>>s),t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,fm[k][0],W,H,0,fm[k][1],gl.HALF_FLOAT,null);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return GX.T[k]={t,f,w:W,h:H}};GX.cut=1}};
// куски, общие для всех шейдеров с освещением
const GXG=`
#ifdef GX
uniform vec4 uGA,uGB;uniform sampler2D uEn,uNm,uPv;uniform mat4 uPM;uniform vec3 uPQ;float gSh=0.,gHt=.5,gRo=.5;
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
// небо лежит в круге, как в рыбьем глазу: без тригонометрии. Ниже горизонта земля
vec3 envL(vec3 d,float l){vec3 c=textureLod(uEn,d.xz/(1.+max(d.y,0.))*.48+.5,l).rgb;return mix(uGndC*1.25,c,smoothstep(-.18,.03,d.y));}
// рельеф из карты нормалей: три плоскости мира
vec3 nmT(vec3 P,vec3 N,vec3 w,float s,float k){vec4 a=texture(uNm,P.zy*s),b=texture(uNm,P.xz*s+.37),c=texture(uNm,P.xy*s+.71);vec2 g=a.zw*w.x+b.zw*w.y+c.zw*w.z;gHt=g.x;gRo=g.y;a=a*2.-1.;b=b*2.-1.;c=c*2.-1.;return normalize(N+k*(w.x*vec3(0.,a.y,a.x)+w.y*vec3(b.x,0.,b.y)+w.z*vec3(c.x,c.y,0.)));}
// то же для предметов: оси берутся из развёртки
vec3 nmF(vec3 P,vec3 N,vec2 u,vec2 n,float k){vec3 p1=dFdx(P),p2=dFdy(P),a=cross(p2,N),b=cross(N,p1);vec2 u1=dFdx(u),u2=dFdy(u);vec3 T=a*u1.x+b*u2.x,B=a*u1.y+b*u2.y;float m=max(dot(T,T),dot(B,B));if(m<1e-24)return N;m=inversesqrt(m);n=n*2.-1.;return normalize(N+(T*n.x+B*n.y)*m*k);}
// отражение по прошлому кадру: луч идёт по миру, глубина лежит в альфе
vec4 ssr(vec3 P,vec3 R){float st=.16,t=.10+.16*ign(gl_FragCoord.xy),pt=0.;int n=uGB.w>.75?20:uGB.w>.4?11:8;for(int i=0;i<20;i++){if(i>=n)break;vec3 q=P+R*t;vec4 c=uPM*vec4(q,1.);if(c.w<.05)break;vec2 u=c.xy/c.w*.5+.5;if(u.x<.002||u.y<.002||u.x>.998||u.y>.998)break;
  float a=textureLod(uPv,u,0.).a,df=distance(q,uPQ)-(a<.004?900.:(1./a-1.)*10.);
  if(df>.015&&a<.93){if(df<st*1.7+.22){float lo=pt,hi=t;for(int j=0;j<(n>13?4:3);j++){float m=(lo+hi)*.5;c=uPM*vec4(P+R*m,1.);vec2 e=c.xy/c.w*.5+.5;float b=textureLod(uPv,e,0.).a;if(distance(P+R*m,uPQ)>(b<.004?900.:(1./b-1.)*10.)){hi=m;u=e;}else lo=m;}
    vec2 e=smoothstep(0.,.10,u)*smoothstep(1.,.90,u);return vec4(min(textureLod(uPv,u,0.).rgb,vec3(6.)),e.x*e.y*(1.-smoothstep(12.,26.,t)));}}
  pt=t;t+=st;st*=n>13?1.24:n>9?1.50:1.75;}return vec4(0.);}
#endif
`;
// мягкая тень: чем дальше то, что её бросает, тем шире размытый край
const GXS=`
#ifdef GX
float shS(vec3 P,vec3 N,float hard){float c=clamp(dot(N,uSun),.18,1.),tg=sqrt(1.-c*c)/c;vec4 q=uSM*vec4(P+N*.10,1.);vec3 s=q.xyz*.5+.5;float t=1./SHSZ.,r=ign(gl_FragCoord.xy)*6.2832;vec2 e=vec2(cos(r),sin(r))*6.*t,p=vec2(-e.y,e.x);float z=s.z-.0007-.0013*tg;
 float a=texture(uSh,vec3(s.xy+e,z))+texture(uSh,vec3(s.xy-e,z))+texture(uSh,vec3(s.xy+p,z))+texture(uSh,vec3(s.xy-p,z));if(a>3.99)return 1.;if(a<.01)return 0.;
 float f1=texture(uSh,vec3(s.xy+e*.8,z-.0055))+texture(uSh,vec3(s.xy-e*.8,z-.0055)),f2=texture(uSh,vec3(s.xy+p*.8,z-.028))+texture(uSh,vec3(s.xy-p*.8,z-.028)),k=clamp((1.-f1*.5)*.55+(1.-f2*.5)*.75,0.,1.),R=mix(1.1,7.5,k);int n=uGB.w>.75?12:uGB.w>.4?6:5;float w=0.;vec2 x=e/6.,y=p/6.;
 for(int i=0;i<12;i++){if(i>=n)break;float l=sqrt((float(i)+.5)/float(n))*R,g=float(i)*2.39996;w+=texture(uSh,vec3(s.xy+(x*cos(g)+y*sin(g))*l,s.z-.0006-.00022*tg*l));}return w/float(n);}
#endif
`;
const FS0=`out vec2 vU;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);vU=p*.5+.5;gl_Position=vec4(p,.99999,1.);}`;
let PNm,PZ,PAo,PAb,PVo;
function shadersGX(){if(!GXH)return;
// карта рельефа: сколы, трещины и зерно. Считается один раз на видеокарте. RG — нормаль, B — высота, A — шероховатость
PNm=prog(FS0,`in vec2 vU;out vec4 o;
uint hs(uvec2 p){p=p*uvec2(1597334673u,3812015801u);uint n=(p.x^p.y)*1597334673u;n^=n>>15;return n*2246822519u;}
vec3 h3(ivec2 p,int m,uint s){p=((p%m)+m)%m;uint n=hs(uvec2(p)+uvec2(s*71u,s*131u));return vec3(uvec3(n,n*16807u,n*48271u)>>8)/16777215.;}
float vn(vec2 u,int m,uint s){u*=float(m);ivec2 i=ivec2(floor(u));vec2 f=fract(u);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h3(i,m,s).x,h3(i+ivec2(1,0),m,s).x,f.x),mix(h3(i+ivec2(0,1),m,s).x,h3(i+ivec2(1,1),m,s).x,f.x),f.y);}
float fc(vec2 u,int m,uint s,out float ed){u*=float(m);ivec2 i=ivec2(floor(u));float a=9.,b=9.,h=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ivec2 c=i+ivec2(x,y);vec3 r=h3(c,m,s),q=h3(c,m,s+7u);vec2 d=u-vec2(c)-r.xy;float l=dot(d,d);if(l<a){b=a;a=l;h=r.z*.55+dot(d,q.xy-.5)*1.1;}else if(l<b)b=l;}ed=sqrt(b)-sqrt(a);return h;}
float H(vec2 u){float e1,e2,e3;vec2 w=u+(vec2(vn(u,9,3u),vn(u,9,4u))-.5)*.05;float a=fc(w,6,11u,e1),b=fc(w,15,23u,e2),c=fc(u,38,37u,e3);float f=vn(u,8,5u)*.5+vn(u,19,6u)*.27+vn(u,43,8u)*.15+vn(u,97,9u)*.08;return a*.34*smoothstep(0.,.16,e1)+b*.20*smoothstep(0.,.2,e2)+c*.075+f*.42+vn(u,180,10u)*.045;}
void main(){float e=1./512.,h=H(vU),x=H(vU+vec2(e,0.)),y=H(vU+vec2(0.,e));vec2 g=vec2(h-x,h-y)*11.;vec3 n=normalize(vec3(g,1.));float q;float bl=vn(vU,5,31u)*.5+vn(vU,13,32u)*.3+vn(vU,60,33u)*.2;o=vec4(n.xy*.5+.5,clamp(h,0.,1.),clamp((bl-.5)*1.9+.5,0.,1.));}`);
PZ=prog(FS0,`in vec2 vU;out vec4 o;uniform sampler2D uT;void main(){float a=textureLod(uT,vU,0.).a;o=vec4(a>.912?-1.:a<.004?600.:(1./a-1.)*10.,0.,0.,1.);}`);
// тени там, где предметы касаются друг друга: у колёс, под камнями, в углах
PAo=prog(FS0,`in vec2 vU;out vec4 o;uniform sampler2D uT;uniform vec2 uTan,uPx;uniform float uQ;
vec3 ry(vec2 u){return normalize(vec3((u*2.-1.)*uTan,-1.));}vec3 vp(vec2 u){return ry(u)*abs(textureLod(uT,u,0.).r);}
void main(){float a0=textureLod(uT,vU,0.).r;vec3 P=ry(vU)*a0;float d=-P.z;if(a0<0.||d>46.){o=vec4(1.,d,0.,1.);return;}
 vec2 e=uPx*clamp(.055/(d*2.*uTan.y*uPx.y),1.,12.);vec3 l=P-vp(vU-vec2(e.x,0.)),r=vp(vU+vec2(e.x,0.))-P,b=P-vp(vU-vec2(0.,e.y)),t=vp(vU+vec2(0.,e.y))-P,N=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));
 float R=.50+.028*d,rs=min(R/(d*2.*uTan.y),.16),j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,oc=0.;int n=uQ>.75?11:uQ>.4?6:5;
 for(int i=0;i<11;i++){if(i>=n)break;float k=(float(i)+.6)/float(n),g=float(i)*2.39996+j;vec2 u=vU+vec2(cos(g)*uTan.y/uTan.x,sin(g))*k*rs;float z=textureLod(uT,u,0.).r;if(z<0.)continue;vec3 v=ry(u)*z-P;float q=dot(v,v);oc+=max(dot(N,v)/sqrt(q+1e-5)-(.12+.004*d+.02/d),0.)*clamp(1.-q/(R*R*1.6),0.,1.);}
 float s=1.-oc*2.5/float(n);o=vec4(mix(clamp(s*s*(1.6-.6*s),.12,1.),1.,smoothstep(26.,46.,d)),d,0.,1.);}`);
PAb=prog(FS0,`in vec2 vU;out vec4 o;uniform sampler2D uT;uniform vec2 uPx;void main(){vec4 c=texture(uT,vU);float s=c.r,w=1.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){if(x==0&&y==0)continue;vec4 t=texture(uT,vU+vec2(x,y)*uPx);float k=max(0.,1.-abs(t.g-c.g)/(.04*c.g+.05));s+=t.r*k;w+=k;}o=vec4(s/w,c.g,0.,1.);}`);
// лучи: солнце сквозь проём, пыль в луче фонаря, ореолы ламп
PVo=prog(FS0,`in vec2 vU;out vec4 o;uniform sampler2D uT;uniform mat4 uCW;uniform vec2 uTan;uniform vec4 uDn;uniform float uQ;${LIGHT}
void main(){vec3 D=normalize(mat3(uCW)*vec3((vU*2.-1.)*uTan,-1.));float a=textureLod(uT,vU,0.).r,d=a<0.?4.:min(a,90.),j=ign(gl_FragCoord.xy);vec3 c=vec3(0.);int n=uQ>.75?14:uQ>.4?7:5;
 if(uDn.x>0.){float L=min(d,34.),s=0.;for(int i=0;i<14;i++){if(i>=n)break;float t=(float(i)+j)/float(n),k=t*t*L;vec3 P=uCam+D*k;vec3 q=(uSM*vec4(P,1.)).xyz*.5+.5;float v=q.x<.004||q.y<.004||q.x>.996||q.y>.996?1.:texture(uSh,vec3(q.xy,q.z-.0009));s+=v*2.*t*(.55+.9*texture(uN,P.xz*.05+vec2(P.y*.07+uTime*.006,uTime*.004)).r);}
  float m=max(dot(D,uSun),0.);c+=uSunC*s*L/float(n)*uDn.x*(.16+.42*m*m*m+1.1*pow(m,14.));}
 if(uDn.y>0.&&uHK.y>.01){float L=min(d,uHK.x*.8),s=0.;for(int i=0;i<14;i++){if(i>=n)break;float t=(float(i)+j)/float(n),k=.6+t*max(L-.6,0.);vec3 P=uCam+D*k,q=P-uHP;float l=length(q);float cn=smoothstep(uHK.w,uHK.z,dot(q/l,uHD)),f=max(1.-l/uHK.x,0.);float ds=texture(uN,vec2(P.x*.31+P.y*.23+uTime*.020,P.z*.31-P.y*.19-uTime*.013)).r*.75+texture(uN,vec2(P.x+P.z*.6,P.y-P.z*.5)*.9+uTime*.03).r*.4;s+=cn*f*f*smoothstep(.20,.75,ds)/(1.+l*.55);}c+=uHC*uHK.y*s*max(L-.6,0.)/float(n)*uDn.y;}
 if(uDn.z>0.)for(int i=0;i<8;i++){if(i>=uPN)break;vec3 q=uPL[i].xyz-uCam;if(dot(q,q)<1.6)continue;float b=dot(q,D),h2=max(dot(q,q)-b*b,0.),r=uPL[i].w;if(h2>r*r)continue;float h=sqrt(h2+.05),I=(atan((d-b)/h)+atan(b/h))/h,f=1.-h2/(r*r);c+=uPC[i]*max(I,0.)*f*f*uDn.z;}
 o=vec4(min(c,vec3(6.)),1.);}`);
}
// запасной ход: если видеокарта не приняла новые шейдеры, игра запускается с прежней картинкой
let GXH='#define GX 1\n';
function gxInit(){if(!GXH)return;try{const n=512,t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,n,n,0,gl.RGBA,gl.UNSIGNED_BYTE,null);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.viewport(0,0,n,n);gl.disable(gl.DEPTH_TEST);gl.useProgram(PNm.p);gl.bindVertexArray(vEmpty);gl.drawArrays(gl.TRIANGLES,0,3);gl.deleteFramebuffer(f);gl.bindTexture(gl.TEXTURE_2D,t);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);GX.nm=t;
 const e=gl.createTexture(),w=64;gl.bindTexture(gl.TEXTURE_2D,e);gl.texImage2D(gl.TEXTURE_2D,0,HDR?gl.RGBA16F:gl.RGBA8,w,w,0,gl.RGBA,HDR?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,null);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);const b=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,b);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,e,0);GX.en=e;GX.ef=b;GX.ew=w;gl.enable(gl.DEPTH_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,null);GX.init()}catch(e){console.error(e);GX.dead=1}}
// небо снимается в маленькую панораму, и она освещает всё вокруг
function gxEnv(Q,U){if(GX.v.hdr<=0||!GX.en)return;GX.et-=GX.dt;const k=DAY.y+DAY.fall*.3+SITE;if(!GX.cut&&GX.et>0&&Math.abs(k-(GX.ek??9))<.02)return;GX.et=.7;GX.ek=k;GX.es=SITE;gl.bindFramebuffer(gl.FRAMEBUFFER,GX.ef);gl.viewport(0,0,GX.ew,GX.ew);gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.useProgram(PSky.p);setU(PSky,{...U,uEq:1,uDk:[0,0,0]});gl.bindVertexArray(vEmpty);gl.drawArrays(gl.TRIANGLES,0,3);setU(PSky,{uEq:0});gl.depthMask(true);gl.enable(gl.DEPTH_TEST);gl.bindTexture(gl.TEXTURE_2D,GX.en);gl.generateMipmap(gl.TEXTURE_2D)}
// общий набор значений. Без аргумента всё выключено: мастерская и заставка живут на своём свете
const gxU=on=>GX.dead||!GXH?{}:{uGA:on?[GX.v.noi,GX.v.nrm,GX.v.rgh,GX.v.sof]:[0,0,0,0],uGB:on?[GX.v.hdr,GX.v.ref,GX.v.sss,GX.lod>1?.3:GX.lod?.5:1]:[0,0,0,1],uEn:GX.en,uNm:GX.nm,uPv:FB.t,uPM:GX.pm||I4(),uPQ:GX.pc};
// цвет: у каждого участка свой тон, под землёй темнее и гуще. [тени, света, сочность, контраст]
const GRD={1:[[[-.006,.004,.026],[1.0,1.0,.995],.16,.20],[[-.006,.006,.020],[1.02,1.0,.955],.20,.22]],2:[[[.010,.000,.024],[1.03,1.0,.93],.08,.20],[[.004,-.002,.022],[1.08,.98,.90],.24,.24]],3:[[[-.012,.006,.034],[1.0,1.01,1.02],.20,.20],[[-.010,.008,.030],[.96,1.02,1.05],.24,.22]]};
// перед сборкой кадра: контактные тени и лучи в четверть размера
function gxPost(){const f=GX.fr,V=GX.v;GX.fr=null;if(!f||GX.dead||!GXH)return{uShp:0,uGx:[0,0,0,0],uAo:TN,uVo:TN};const q=GX.lod>1?.3:GX.lod?.5:1,cR=GX.rs(),o={uShp:GX.cmp?0:cR<.995?clamp(.40+(1-cR)*.9,0,.8):0,uPx:[1/FB.w,1/FB.h],uGx:[0,0,0,0],uAo:TN,uVo:TN},cine=mode==='trailer';
 const vo=V.vol>0&&HDR&&(f.dn[0]>0||f.dn[1]>0||f.dn[2]>0);let z;if(HDR&&(V.cao>0||vo)){z=GX.mk('z',1);blit(PZ,FB.t,z.f,z.w,z.h,{})}
 if(V.cao>0&&HDR){const a=GX.mk('a',1),b=GX.mk('b',1);blit(PAo,z.t,a.f,a.w,a.h,{uTan:f.tan,uPx:[1/a.w,1/a.h],uQ:q});blit(PAb,a.t,b.f,b.w,b.h,{uPx:[1/a.w,1/a.h]});o.uGx[0]=V.cao;o.uAo=b.t}
 if(vo){const a=GX.mk('v',2),b=GX.mk('w',2);blit(PVo,z.t,a.f,a.w,a.h,{...f.U,uCW:f.cw,uTan:f.tan,uDn:f.dn,uQ:q});blit(PUp,a.t,b.f,b.w,b.h,{uPx:[1.5/a.w,1.5/a.h]});o.uGx[1]=V.vol*(cine?.6:1);o.uVo=b.t}
 if(V.mbl>0&&HDR&&!cine&&!GX.cut){o.uGx[2]=V.mbl;Object.assign(o,{uPM:GX.pm,uCW:f.cw,uTan:f.tan,uCam:f.cam,uMk:Math.min(.95,.0095/Math.max(GX.dt,.004))})}
 if(V.grd>0&&!cine){const G=GRD[SITE]||GRD[1],k=sstep(.05,.5,skyS),n=1-.45*DAY.nt*k,m=(a,b)=>lerp(a,b,k);o.uGx[3]=V.grd;o.uLo=mix3(G[1][0],G[0][0],k);o.uHi=mix3([1,1,1],mix3(G[1][1],G[0][1],k),n);o.uVb=[m(G[1][2],G[0][2])*n,m(G[1][3],G[0][3])]}
 GX.pm=f.VP;GX.pc=f.cam;GX.cut=0;return o}
// ── частицы сверх обычных: пыль в луче, позёмка, песок, искры от жара ──
function gxDust(cam,k,Q,fw,ls){const a=GX.v.prt,M=1400,md=(v,m)=>((v%m)+m)%m;if(a<=0)return k;const u=skyS,dp=H(cam[0],cam[2])-cam[1],put=(x,y,z,s,c,al)=>{pDat.set([x,y,z,s,c[0],c[1],c[2],al],k++*8)};
 if(u<.6&&dp>1.5){const L=7,h=4.4,hl=headS*HL.k*(mode==='photo'||mode==='play'||mode==='pause'?1:0),hc=BEAMS[S.cz.lmp].c,w=T0*.045,near=ls.filter(l=>l[0]>-9&&l[0]<9).slice(0,4),wt=SITE===3?[.8,.95,1.1]:SITE===2?[1.1,.85,.62]:[1,.9,.75],n=(GX.lod?70:120)*a|0;
  for(let i=0;i<n&&k<M;i++){const p=h3(i,5,3),q=h3(i,6,3),e=h3(i,7,3),x=cam[0]-L/2+md(p*L+w*(.5+e)+Math.sin(T0*.31+i)*.22-cam[0],L),z=cam[2]-L/2+md(e*L-w*.7+Math.cos(T0*.27+i*2)*.22-cam[2],L),y=cam[1]-h/2+md(q*h-T0*.035*(.4+p)+Math.sin(T0*.4+i*1.7)*.12-cam[1],h),r=[x-cam[0],y-cam[1],z-cam[2]],l=len(r);if(l<.35||l>3.5)continue;const cs=dot(r,fw)/l;let c=mul(hc,hl*1.5*sstep(.74,.95,cs)/(1+l*.5));for(const s of near){const d=len(sub(s[1],[x,y,z]));if(d<s[2])c=add(c,mul(s[3],.30*(1-d/s[2])**2))}const b=Math.max(...c);if(b<.02||D(x,y,z)>0)continue;const f=clamp((3.5-l)*1.4)*clamp((l-.35)*4)*(.55+.45*Math.sin(T0*2.1+i*3));put(x,y,z,.0035+.0065*q*q,[c[0]*wt[0],c[1]*wt[1],c[2]*wt[2]],1+Math.min(1.6,1.1*f)*a)}
  if(dp>44&&SITE<4){const c=SITE===3?[1.1,.6,2.8]:SITE===2?[.3,1.2,3]:[3.2,1.1,.22];for(let i=0;i<30&&k<M;i++){const p=h3(i,8,3),q=h3(i,9,3),e=h3(i,4,3),t=md(q+T0*(.045+.05*p),1),x=cam[0]-6+md(p*12+Math.sin(T0*.7+i)*.4-cam[0],12),z=cam[2]-6+md(e*12+Math.cos(T0*.6+i*2)*.4-cam[2],12),y=cam[1]-1.7+t*4.2;if(D(x,y,z)>-.05)continue;put(x,y,z,.006+.008*e,c,1+a*1.4*Math.sin(t*Math.PI)*(.6+.4*Math.sin(T0*9+i*5)))}}}
 // позёмка и песок по ветру
 if(u>.55&&dp<2.5&&SITE<4){const cold=SITE===3?1:SITE===1&&DAY.snow>0?.55:0,sand=SITE===2?1:0,g=Math.max(cold,sand)*a;if(g>0){const L=26,n=(GX.lod?34:60)*g|0,lit=add(mul(Q.sky,1.0),mul(Q.sun,.26)),c=sand?[lit[0]*.62,lit[1]*.40,lit[2]*.25]:mul(lit,.92),gu=.55+.45*Math.sin(T0*.23)*Math.sin(T0*.11+2);for(let i=0;i<n&&k<M;i++){const p=h3(i,11,3),q=h3(i,12,3),e=h3(i,13,3),v=(sand?1.7:2.1)*(.6+.8*q),x=cam[0]-L/2+md(p*L+T0*v-cam[0],L),z=cam[2]-L/2+md(e*L+T0*v*.42+Math.sin(T0*.5+i)*.5-cam[2],L),l=Math.hypot(x-cam[0],z-cam[2]);if(l<1.6||l>L/2)continue;if(Math.abs(x-SHOP[0])<4.6&&Math.abs(z-SHOP[2])<3.4)continue;const y=H(x,z)+.05+.16*q+.05*Math.sin(T0*1.3+i);if(D(x,y-.25,z)<-.1)continue;put(x,y,z,.22+.40*e,c,(sand?.075:.10)*gu*a*clamp((l-1.6)*.6)*clamp((L/2-l)*.5))}}}
 return k}
// удар по породе: больше крошки, медленная пыль и искры на твёрдом
function gxHit(p,n,L,tool){const a=GX.v.prt;if(a<.5)return;const b=.30+.70*Math.max(P.sky*DAY.lum,.28);for(let i=0;i<4;i++)part([p[0]+rn(.10),p[1]+rn(.10),p[2]+rn(.10)],[n[0]*.5+rn(.45),n[1]*.4+.12+rn(.25),n[2]*.5+rn(.45)],1.1+Math.random()*.9,.10+Math.random()*.10,mul(L.p,b*(.75+Math.random()*.3)),.10,-.015,0,.28);chip(p,n,L.p,5+tool,.55);
 if(L.hard>=2.6&&tool>=1&&tool<4)for(let i=0;i<7;i++)part(add(p,mul(n,.04)),[n[0]*2.2+rn(2.2),n[1]*2.2+rn(1.8)+.9,n[2]*2.2+rn(2.2)],.18+Math.random()*.28,.005+Math.random()*.008,[3.4,1.7,.5],2.8,2.2,1)}
// шаг: под ногами поднимается то, по чему идёшь
function gxStep(){if(GX.v.prt<.5||mode!=='play')return;const d=H(P.p[0],P.p[2])-P.p[1],sn=SITE===3&&d<10||SITE===1&&DAY.snow>0&&d<.3,c=sn?[.80,.86,.95]:layerAt(Math.max(0,d)).p,b=.30+.70*Math.max(P.sky*DAY.lum,.22);for(let i=0;i<(sn?5:3);i++)part([P.p[0]+rn(.14),P.p[1]+.05,P.p[2]+rn(.14)],[rn(.35)-P.v[0]*.06,.22+Math.random()*.4,rn(.35)-P.v[2]*.06],.45+Math.random()*.45,.04+Math.random()*.06,mul(c,b),sn?.22:.13,.06,0,.22)}
