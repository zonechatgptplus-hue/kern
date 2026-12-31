// ───────── шейдеры ─────────
const SH=2048;
const LIGHT=`
uniform vec3 uCam,uSun,uSunC,uSkyC,uGndC,uHP,uHD,uHC;uniform vec4 uHK;uniform vec2 uHF;uniform vec4 uPL[8];uniform vec3 uPC[8];uniform int uPN;
uniform highp sampler2DShadow uSh;uniform mat4 uSM;uniform vec4 uFog;uniform float uTime;uniform sampler2D uN;
// волна сканера: шар растёт от игрока и бежит по породе. uSc — центр и фронт, uSp — радиус, сила, просвечивание
uniform vec4 uSc,uSp;uniform vec3 uScC;${GXG}
vec4 scn(vec3 P,vec3 N){if(uSp.y<=0.)return vec4(0.);float d=distance(P,uSc.xyz),f=uSc.w-d,R=uSp.x;if(d>R*1.35)return vec4(0.);
 float in_=1.-smoothstep(R*.93,R,d),ps=smoothstep(-.03,.08,f),hi=max(f,0.);
 vec3 a=abs(N),q=P*3.,g=abs(fract(q)-.5),w=fwidth(q)*1.1+.018,l=smoothstep(vec3(.5)-w,vec3(.5),g);float gr=max(max(l.x*(1.-a.x*a.x),l.y*(1.-a.y*a.y)),l.z*(1.-a.z*a.z));
 float fr=exp(-f*f*150.),tl=ps*exp(-hi*2.6),pt=ps*(.5+.5*sin(d*26.-uTime*7.))*exp(-hi*1.5),far=1.-smoothstep(R,R*1.3,d);
 float rim=exp(-(d-R)*(d-R)*220.)*ps;
 vec3 c=(uSp.w>.5?.55+.55*cos(d*2.1-uTime*2.4+vec3(0.,2.1,4.2)):uScC)*(fr*(1.5+1.6*gr)+tl*(.20+.85*gr)+pt*.10+rim*.55+ps*in_*gr*.055)*far*uSp.y;
 return vec4(c,ps*in_*uSp.z);}
${GXS.replace(/SHSZ/g,SH)}float shd(vec3 P,vec3 N){vec4 q=uSM*vec4(P+N*.09,1.);vec3 s=q.xyz*.5+.5;if(s.x<.004||s.y<.004||s.x>.996||s.y>.996||s.z>1.)return 1.;float t=1./${SH}.;s.z-=.0007;
#ifdef GX
 if(uGA.w>.99)return shS(P,N,1.);
#endif
 float h=.25*(texture(uSh,vec3(s.xy+t*vec2(-1.1,-.4),s.z))+texture(uSh,vec3(s.xy+t*vec2(.4,-1.1),s.z))+texture(uSh,vec3(s.xy+t*vec2(1.1,.4),s.z))+texture(uSh,vec3(s.xy+t*vec2(-.4,1.1),s.z)));
#ifdef GX
 if(uGA.w>0.)h=mix(h,shS(P,N,1.),uGA.w);
#endif
 return h;}
vec3 spc(vec3 N,vec3 V,vec3 L,float ro,vec3 f0){vec3 H=normalize(V+L);float a=ro*ro,nh=max(dot(N,H),0.),d=nh*nh*(a*a-1.)+1.;float D=a*a/(3.14*d*d+1e-4);float k=.25/mix(1.,max(dot(L,H),.1)*max(dot(L,H),.1),.9);return (f0+(1.-f0)*pow(max(1.-max(dot(V,H),0.),0.),5.))*min(D*k*.35,14.);}
vec3 lit(vec3 P,vec3 N,vec3 al,float ro,float me,float ao,float sk){
 vec3 V=normalize(uCam-P),f0=mix(vec3(.04),al,me),df=al*(1.-me*.85),c=vec3(0);float nl=dot(N,uSun);
 if(nl>0.&&sk>.004){float sh_=shd(P,N);
#ifdef GX
  gSh=sh_;
#endif
  c+=uSunC*(sh_*nl)*(df+spc(N,V,uSun,ro,f0));}
 vec3 R=reflect(-V,N);float fr=pow(1.-max(dot(N,V),0.),5.);vec3 am=mix(uGndC,uSkyC,N.y*.5+.5),rf=mix(uGndC,uSkyC*1.5,smoothstep(-.3,.6,R.y))*(f0+(1.-ro)*fr*.7)*(1.-ro*.7);
#ifdef GX
 // панорама неба: рассеянный свет со всех сторон и отражение по шероховатости
 if(uGB.x>0.&&sk>.004){vec3 e=envL(N,3.6),q=envL(R,min(ro*5.,4.4));am=mix(am,e*.86+uSkyC*.10,uGB.x);rf=mix(rf,q*(f0+max(vec3(1.-ro)-f0,0.)*fr)*(1.15-ro*.55),uGB.x);}
#endif
 c+=am*ao*sk*df;c+=rf*sk*ao;
 c+=df*vec3(.024,.024,.031)*(.4+.6*ao);
 if(uHK.y>0.){vec3 L=uHP-P;float d=length(L);L/=d;float s=smoothstep(uHK.w,uHK.z,dot(-L,uHD));float t=max(1.-d/uHK.x,0.);t=t*t/(1.+d*d*uHF.x)*min(d*uHF.y,1.);c+=uHC*(uHK.y*t*(s*1.+.10))*(max(dot(N,L),0.)*(df+spc(N,V,L,ro,f0))*(.35+.65*ao)+df*.02);}
 for(int i=0;i<8;i++){if(i>=uPN)break;vec3 L=uPL[i].xyz-P;float d2=dot(L,L),r=uPL[i].w;if(d2>r*r)continue;float d=sqrt(d2);L/=max(d,.001);float t=1.-d2/(r*r);t=t*t/(1.+d2*.35);c+=uPC[i]*t*((max(dot(N,L),0.)*.85+.15)*df+max(dot(N,L),0.)*spc(N,V,L,ro,f0))*(.3+.7*ao);}
 return c;}
vec3 fog(vec3 c,vec3 P){vec3 D=P-uCam;float d=length(D);D/=d;float f=1.-exp(-d*uFog.w);vec3 fc=uFog.rgb;float s=max(dot(D,uSun),0.);fc+=uSunC*.09*pow(s,6.)*step(.05,uFog.r);return mix(c,fc,f);}
vec3 bmp(vec3 P,vec3 N,float h,float k){vec3 dx=dFdx(P),dy=dFdy(P),a=cross(dy,N),b=cross(N,dx);float e=dot(dx,a);if(abs(e)<1e-14)return N;vec3 g=sign(e)*(dFdx(h)*a+dFdy(h)*b);return normalize(abs(e)*N-g*k);}
`;
const VO=`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aC;layout(location=3)in vec3 aM;layout(location=5)in vec4 i0;layout(location=6)in vec4 i1;layout(location=7)in vec4 i2;layout(location=8)in vec4 i3;`;
const WIND=`vec3 wp(){vec3 p=aP.x*i0.xyz+aP.y*i1.xyz+aP.z*i2.xyz+i3.xyz;if(aM.x>3.5&&aM.x<4.5){float w=aM.y;p.x+=w*(sin(uTime*1.6+p.x*.35+p.z*.5)*.09+sin(uTime*4.1+p.x*2.+p.z)*.025);p.z+=w*cos(uTime*1.3+p.z*.4)*.05;float d=distance(p.xz,uCam.xz);if(aM.z>.5){float k=(1.-smoothstep(30.,42.,d))*smoothstep(.55,1.5,distance(i3.xyz,uCam));p=mix(i3.xyz-vec3(0,.2,0),p,k);}}return p;}`;
let PT,PO,PS,PSo,PZo,PZt,PSky,PPart,PBr,PDn,PUp,PCo,PGl,PDf;
function shaders(){try{shaders_()}catch(e){if(!GXH)throw e;console.error(e);GXH='';GX.dead=1;shaders_()}}
function shaders_(){
PO=prog(VO+`uniform mat4 uVP;uniform float uTime;uniform vec3 uCam;out vec3 vP,vN,vC,vM,vL;out vec4 vT;flat out float vMt;invariant gl_Position;${WIND}
void main(){vMt=aM.x;vec3 p=wp();vP=p;vL=aP;vN=aN.x*i0.xyz+aN.y*i1.xyz+aN.z*i2.xyz;vC=aC;vM=aM;vT=vec4(i0.w,i1.w,i2.w,i3.w);gl_Position=uVP*vec4(p,1.);}`,
`in vec3 vP,vN,vC,vM,vL;in vec4 vT;flat in float vMt;out vec4 o;uniform sampler2D uSg;uniform float uGlow;uniform int uSk,uSl,uSt;uniform float uHd,uSn;uniform vec3 uGc[4],uSkn;${LIGHT}
void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 al=vC*vT.rgb,em=vec3(0);float ro=.88,me=0.,ao=1.,sk=vT.w;int m=int(vMt+.5);
 if(m==1){float g=texture(uN,vec2(vM.y*.11,vM.z*1.3)).r,l=texture(uN,vec2(vM.y*.5,vM.z*4.5)).b;al*=.45+.85*g+.4*(l-.5);N=bmp(vP,N,g*.02+l*.006,.7);ro=.8;}
 else if(m==2){float g=texture(uN,vL.xy*1.7+vL.zz*1.1).b;ro=.32+.3*g;me=.68;al*=.8+.4*g;}
 else if(m==3){vec3 V=normalize(uCam-vP);float f=pow(1.-abs(dot(N,V)),2.);float g=texture(uN,vL.xy*2.+vL.z).r;ro=.12;em=al*(.07+.26*f+.12*g)*uGlow;al*=.55+.7*g;}
 else if(m==4){float b=max(dot(normalize(vP-uCam),uSun),0.);float s=shd(vP,vec3(0,1,0));em=al*uSunC*(.08+.40*pow(b,3.))*s*sk;ao=.45+.55*clamp(vM.y,0.,1.);ro=1.;N=normalize(N+vec3(0,.6,0));}
 else if(m==5){em=al*(1.7+.2*sin(uTime*9.+vP.x*3.)*vM.y);al*=.2;}
 else if(m==6){vec3 w=abs(cross(dFdx(vL),dFdy(vL)))+1e-9;w/=w.x+w.y+w.z;float g=texture(uN,vL.yz*1.3).r*w.x+texture(uN,vL.xz*1.3).r*w.y+texture(uN,vL.xy*1.3).r*w.z;float l=texture(uN,vL.xy*4.+vL.z*3.).b;al*=.5+.85*g+.35*(l-.5);N=bmp(vP,N,g*.05,.8);ro=.75;}
 else if(m==7){vec4 t=texture(uSg,vM.yz);al=t.rgb;ro=.7;}
 else if(m==8){ro=uHd>0.?.64:.28;float g=texture(uN,vL.xy*3.+vL.z).b;al*=.9+.2*g;}
 else if(m==17){vec3 V=normalize(uCam-vP);float f=pow(1.-abs(dot(N,V)),2.2),r=length(vL)/12.4,g=texture(uN,vL.xy*.045+vL.z*.031).r,in_=exp(-r*1.75)*2.4,fc=fract(sin(dot(floor(N*9.+.5),vec3(12.9,78.2,37.7)))*437.5),cr=smoothstep(.07,0.,texture(uN,vL.yz*.055+vL.x*.03).g);vec3 tc=mix(vec3(.62,.34,1.55),vec3(.10,.30,1.25),smoothstep(.35,1.05,r)),a=al;em=tc*a*(in_*(.05+.36*fc*fc+.16*g)+cr*(.30*in_+.05)+f*(.12+.34*in_))+vec3(1.,.9,1.)*a*a*exp(-r*4.6)*.9;al=vec3(.02,.05,.08);ro=.08;}
 else if(m==18){float ao_=vM.y;int ty=int(vM.z+.5);vec3 n0=abs(normalize(cross(dFdx(vL),dFdy(vL))+1e-12));vec2 q=n0.x>n0.y&&n0.x>n0.z?vL.zy:n0.y>n0.z?vL.xz:vL.xy;float g=texture(uN,q*6.3).b,g2=texture(uN,q*1.9).r,cr=texture(uN,q*3.3).g,fw=length(fwidth(q)),h=0.;vec3 V=normalize(uCam-vP);float rm=pow(1.-max(dot(N,V),0.),3.);
  if(ty==0){float k=clamp(1.6-fw*900.,0.,1.),wv=.5+.5*sin(q.x*1500.)*sin(q.y*1500.);al*=(.90+.20*(wv-.5)*k*2.)*(.80+.40*g2)*(.88+.24*g);h=wv*.0004*k+g*.0004+g2*.0012;ro=.94;em=al*rm*.10*sk;}
  else if(ty==1){al*=(.74+.52*g2)*(1.-.16*smoothstep(.09,0.,cr));h=g*.0007-smoothstep(.10,0.,cr)*.00035;ro=.44+.22*g;}
  else if(ty==2){float f=texture(uN,q*vec2(13.,4.5)).b,f2=texture(uN,q*vec2(27.,9.)+.3).b;al*=.40+.55*f+.40*f2;h=(f+f2*.3)*.0011;ro=1.;em=al*rm*.16*sk;}
  else if(ty==3){al*=.94+.12*g;h=g*.00012;ro=.46;em=al*vec3(.10,.026,.012)*(sk*.7+uHK.y*.05)*(1.-max(dot(N,V),0.)*.6);}
  else if(ty==4){al*=.82+.36*g;ro=.40+.15*g;h=g*.0004;}
  else if(ty==5){me=.86;ro=.26+.30*g2;al*=.80+.30*g2+.14*g;h=g2*.0012;}
  else if(ty==6){float k=clamp(1.5-fw*420.,0.,1.),z=abs(fract(q.x*95.)-.5),v=.5+.5*sin(q.y*600.+z*7.);al*=mix(.85,.55+.65*v,k)*(.85+.3*g);h=v*.0016*k;ro=.97;em=al*rm*.12*sk;}
  else if(ty==7){al*=.86+.28*g2;ro=.42+.2*g;h=g*.0003;}
  else{ro=.12;}
  N=bmp(vP,N,h,.85*smoothstep(9.,1.5,distance(uCam,vP)));al*=mix(.42,1.,ao_);ao=ao_;}
 else if(m==9){vec3 fq=cross(dFdx(vP),dFdy(vP));N=normalize(vN);if(dot(fq,fq)>1e-12){fq=normalize(fq);if(dot(fq,uCam-vP)<0.)fq=-fq;N=normalize(fq*.55+N*.45+vec3(0,1e-4,0));}float g=texture(uN,vP.xz*.012).r;float s=smoothstep(.42,.6,N.y+ (vP.y-62.)*.010+(g-.5)*1.1);al=mix(al*(.6+.7*g),vec3(.78,.83,.9),uSt==2?0.:uSt==3?smoothstep(-.25,.30,N.y+(g-.5)*.9):max(s*step(8.,vP.y),uSn*.8*smoothstep(.30,.62,N.y+(g-.5)*.7)));sk=1.;}
 else if(m==11){float g=texture(uN,vL.xy*7.+vL.zz*5.).b;al*=.90+.20*g;ro=.62;vec3 V=normalize(uCam-vP);em=al*vec3(.05,.014,.007)*(sk*.8+uHK.y*.04)*(1.-max(dot(N,V),0.)*.6);}
 else if(m==10){float g=texture(uN,vL.xy*9.+vL.zz*7.).b;al*=.7+.6*g;ro=.95;}
 else if(m==13){float g=texture(uN,vL.xy*7.+vL.zz*5.).b,c=texture(uN,vL.xy*2.6+vL.zz*2.1).r,e=vM.y;float wr=smoothstep(.50,.72,e*1.25+(g-.5)*.55+(c-.5)*.45);al*=.80+.30*c;al=mix(al,al*vec3(.42,.38,.34),smoothstep(.52,.80,1.-c)*.55);al=mix(al,vec3(.42,.43,.45)*(.8+.4*g),wr);me=wr*.9;ro=mix(.40+.18*g,.30,wr);N=bmp(vP,N,g*.00022-wr*.0004,.6);}
 else if(m==14){int rg=int(vM.z+.5);float ao_=vC.r,g=texture(uN,vL.xy*9.+vL.zz*7.).b;vec3 n0=abs(normalize(cross(dFdx(vL),dFdy(vL))+1e-12));vec2 q=n0.x>n0.y&&n0.x>n0.z?vL.yz:n0.y>n0.z?vL.xz:vL.xy;float fw=length(fwidth(q))*2100.,wv=mix(.5+.5*sin(q.x*2100.)*sin(q.y*2100.),.5,clamp(fw*.5,0.,1.)),u=vM.y*1000.,cr=0.;for(float i=-1.;i<2.;i++){float x=(u+i*2.3)/.62;cr+=exp(-x*x);}
  float lf=vC.g,lw=max(fwidth(lf),.02),ld=smoothstep(.5-lw,.5+lw,lf),pd=smoothstep(.45,.62,vC.b),st=1.-smoothstep(.035,.055,abs(lf-.44));
  if(rg<4&&rg!=2){vec3 tx=uGc[0]*(.62+.62*wv)*(.85+.3*g),le=uGc[3]*(.72+.5*g);float dash=step(.35,fract((vL.x+vL.y*1.3+vL.z*.7)*260.));al=mix(tx,le,ld);al=mix(al,uGc[2],st*dash*.85*(1.-pd));al=mix(al,uGc[1]*(.82+.32*g),pd);ro=mix(mix(.92,.62,ld),.46+.2*g,pd);N=bmp(vP,N,mix(mix(wv*.0007,g*.0010,ld)-smoothstep(.12,.0,abs(lf-.5))*.0006,g*.0004,pd)-cr*.0011*(1.-pd),.8);al*=1.-.42*min(cr,1.)*(1.-pd);}
  else if(rg==2){al=uGc[2]*(.85+.3*g);ro=.7;}
  else{float f=texture(uN,vL.xy*3.+vL.zz*2.).r;al=uSkn*mix(vec3(1.06,.90,.86),vec3(.95,1.02,1.),f)*(.9+.2*g);al*=1.-vec3(.16,.26,.28)*min(cr,1.);N=bmp(vP,N,g*.0004-cr*.0008,.7);ro=.50;vec3 V=normalize(uCam-vP);em=al*vec3(.09,.024,.012)*(sk*.8+uHK.y*.05)*(1.-max(dot(N,V),0.)*.6);if(rg==5){al=mix(al,vec3(.72,.50,.43),.45);ro=.26;}}
  al*=ao_;em*=ao_;ao=ao_;}
 else if(m==15){float g=texture(uN,vL.xy*8.+vL.zz*6.).b;al*=.72+.55*g;ro=.68+.2*g;N=bmp(vP,N,g*.0009,.7);}
 else if(m==16){vec4 t=texture(uSg,vM.yz);al=t.rgb*.2;em=t.rgb*(1.15+.12*sin(uTime*13.+vL.x*400.));ro=.15;}
 else if(m==12){float g=texture(uN,vL.xy*9.+vL.zz*7.).b,s=vM.y*.46,cf=step(.27,al.b),k=al.b/mix(.162,.43,cf),an=vM.z/6.2832;ro=.95;
  if(uSl==1){float a=step(.5,fract(s*22.)),b=step(.5,fract(an*8.));al=mix(vec3(.62,.035,.03),vec3(.030,.018,.022),(a+b)*.46);al=mix(al,vec3(.75,.62,.42),max(step(.93,fract(s*22.+.28)),step(.94,fract(an*8.+.28)))*.55);al*=k;}
  else if(uSl==2){float b=max(step(abs(s-.115),.018),step(abs(s-.215),.018));al=mix(vec3(1.,.30,.015),vec3(.82,.86,.88),b)*k;ro=mix(.9,.25,b);em=vec3(.55,.60,.62)*b*(.10+.9*pow(max(dot(N,normalize(uCam-vP)),0.),3.))*(sk*.4+uHK.y*.06);}
  else if(uSl==3){float w=texture(uN,vec2(an*2.,s*5.)).r;al=mix(vec3(.20,.125,.06),vec3(.34,.24,.13),w)*k;vec2 q=vec2((an-.62)*8.,(s-.14)*13.);float p=step(max(abs(q.x),abs(q.y)),.62),e=step(max(abs(q.x),abs(q.y)),.55);al=mix(al,vec3(.42,.12,.06)*(.8+.4*g),p);al=mix(al,vec3(.85,.72,.45),(p-e)*step(.5,fract((q.x+q.y)*4.)));if(cf>.5)al=vec3(.72,.60,.42)*(.7+.6*g);}
  else if(uSl==4){float v=abs(fract(an*4.)-.5),l=smoothstep(.075,.05,abs(fract(s*13.+v*1.3)-.5));al=vec3(.014,.014,.018);if(cf>.5||l>.5){al=vec3(1.,.62,.16);me=.95;ro=.28;}}
  else if(uSl==5){vec2 q=vec2(an*2.,s*3.2);float a=texture(uN,q*.8).r,b=texture(uN,q*1.3+.4).r;al=(a>.55?vec3(.075,.10,.038):b>.54?vec3(.19,.15,.075):a+b>.84?vec3(.12,.15,.06):vec3(.035,.04,.028))*k*1.2;}
  else if(uSl==6){float b=1.-smoothstep(.022,.030,abs(an-.62));al=mix(vec3(.020,.021,.026),vec3(.72,.73,.75),b)*k;if(cf>.5)al=vec3(.028,.029,.034)*(.8+.4*step(.5,fract(an*70.)));ro=.6;}
  else if(uSl==7){float b=step(.5,fract(s*34.)),kn=.72+.42*abs(sin(an*430.))*(.6+.4*sin(s*1500.));al=mix(vec3(.70,.69,.64),vec3(.020,.035,.10),b)*k*kn;}
  else if(uSl==8){al=vec3(.13,.125,.065)*k*(.85+.3*g);if(cf>.5)al=vec3(.10,.055,.030)*(.75+.5*step(.45,fract(an*60.)));vec2 q=vec2((an-.62)*8.,(s-.15)*12.);float d=length(q);al=mix(al,vec3(.75,.24,.03),step(d,.62));al=mix(al,vec3(.015),step(d,.54));al=mix(al,vec3(.80,.78,.70),step(abs(q.x)+abs(q.y)*.6,.26));}
  else if(uSl==9){al=vec3(.30,.165,.075)*(.70+.55*texture(uN,vec2(an*2.,s*4.)).r)*k;if(cf>.5)al=vec3(.60,.56,.48)*(.45+.85*texture(uN,vL.xy*21.+vL.zz*17.).b);ro=.98;}
  else if(uSl==10){float b=max(step(abs(s-.118),.012),step(abs(s-.150),.006));al=mix(vec3(.050,.056,.064),vec3(.42,.70,.02),b)*k;em=vec3(.30,.50,.02)*b*(.06+.7*pow(max(dot(N,normalize(uCam-vP)),0.),3.))*(sk*.4+uHK.y*.06);ro=mix(.92,.35,b);if(cf>.5)al=vec3(.020,.022,.026);}
  al*=.7+.6*g;}
#ifdef GX
 // предметы: рельеф, потёртости и пятна грязи из общей карты
 if(uGA.x+uGA.y+uGA.z>0.&&(m<=2||m==6||m==8||m==13||m==15)&&distance(uCam,vP)<30.){vec3 g0=abs(normalize(cross(dFdx(vL),dFdy(vL))+1e-12));vec2 q=(g0.x>g0.y&&g0.x>g0.z?vL.zy:g0.y>g0.z?vL.xz:vL.xy)*(uHd>0.?7.:m==6?1.1:.9);if(m==1)q=vec2(vM.y*.55,vM.z*2.2)*(uHd>0.?2.5:1.);
  float nr=uHd>0.?1.:smoothstep(20.,4.,distance(uCam,vP));vec4 t=texture(uNm,q);if(uGA.x>0.){float n1=texture(uN,q*.31+.17).r,n2=texture(uN,q*.09+.6).r;al*=mix(1.,(.70+.36*n1+.26*n2)*(.90+.20*t.b*nr),uGA.x*(uHd>0.||m==2?.6:1.));al=mix(al,al*vec3(1.06,.98,.88),uGA.x*smoothstep(.55,.8,n2)*.6);}
  if(uGA.y>0.&&nr>0.)N=nmF(vP,N,q,t.xy,uGA.y*nr*(m==6?.75:m==1?.38:m==0?.42:m==2?.26:.18));
  if(uGA.z>0.){float rr=t.a,sc=m==2?smoothstep(.10,.0,texture(uN,q*vec2(1.3,.35)).g):0.;ro=clamp(ro+(rr-.52)*(m==2||m==13||m==8?.62:.34)*uGA.z-(m==2?.10*sc*uGA.z:0.),.09,1.);}}
 if(uGB.z>0.&&(m==3||m==17)){vec3 V=normalize(uCam-vP);float b=max(dot(-V,uSun),0.);em+=vC*vT.rgb*uGB.z*(uSunC*(b*b*b*.34+.05)*sk+uHC*uHK.y*.05/(1.+.12*dot(uHP-vP,uHP-vP)));for(int i=0;i<8;i++){if(i>=uPN)break;vec3 L=uPL[i].xyz-vP;float d2=dot(L,L),r=uPL[i].w;if(d2>r*r)continue;float k=1.-d2/(r*r);em+=vC*vT.rgb*uPC[i]*k*k/(1.+d2*.7)*.07*uGB.z*(.35+.65*pow(max(dot(-V,L/sqrt(d2+1e-4)),0.),2.));}}
#endif
 if(uSl==4&&m==10)al*=vec3(.16,.17,.22);if(uSl==2&&m==10)al*=vec3(1.7,.95,.5);
 // снег ложится сверху пятнами: крыши, ветки, камни; на вещи в руках и под землёй не ложится
 if(uSn>0.&&uHd<=0.&&m!=5&&m!=3&&m!=7&&m!=9&&m!=16&&sk>.55&&normalize(vN).y>(m==4?.15:.30)){float g=texture(uN,vP.xz*.31+vP.y*.05).r,q=texture(uN,vP.xz*1.7).b,k=smoothstep(.30,.72,normalize(vN).y+(m==4?.15:0.))*smoothstep(.62-.42*uSn,.80-.42*uSn,g*.7+q*.3+(m==4?.06:.0))*smoothstep(.55,.9,sk);al=mix(al,vec3(.50,.56,.66),k*.85);em*=1.-k*.8;ro=mix(ro,.72,k);me*=1.-k;
#ifdef GX
  if(uGB.z>0.){float w=clamp((dot(N,uSun)+.6)/1.6,0.,1.);em+=vec3(.50,.56,.66)*k*.85*uGB.z*(uSunC*vec3(.06,.13,.25)*w*w+uSkyC*vec3(.02,.05,.11))*sk;}
#endif
 }
 // отделка инструмента: дерево и ткань остаются, меняются металл и пластик
 if(uSk>0&&(m==2||m==8||m==0||m==3||m==13)){float g=texture(uN,vL.xy*6.+vL.zz*5.).b,lu=dot(al,vec3(.33));vec2 q=vL.xy+vec2(vL.z*.7,vL.z*.5);vec3 V=normalize(uCam-vP);float f=pow(1.-abs(dot(N,V)),2.);
  if(uSk==1){al=mix(vec3(.72,.36,.05),vec3(1.,.72,.24),clamp(lu*2.+.25,0.,1.))*(.85+.3*g);em=al*vec3(.10,.07,.02)*(sk+uHK.y*.05);me=.92;ro=.20+.14*g;}
  else if(uSk==2){float c=texture(uN,q*2.6).g,k=smoothstep(.17,.01,c);al=vec3(.050,.034,.034);me=.2;ro=.55;em=mix(vec3(.30,.025,.0),vec3(4.2,1.15,.12),k)*(.25+.75*k)*(.82+.18*sin(uTime*3.+q.x*20.));}
  else if(uSk==3){float p=smoothstep(.46,.70,texture(uN,q*2.1).r);al=mix(vec3(.46,.24,.09),vec3(.12,.36,.28),p)*(.7+.5*g);me=mix(.85,.1,p);ro=.34+.4*p;}
  else if(uSk==4){float c=texture(uN,q*3.).g;al=vec3(.50,.80,1.)*(.55+.5*g);ro=.08;me=.1;em=vec3(.22,.60,.95)*(f*1.1+.07+.35*smoothstep(.10,.0,c));}
  else if(uSk==5){float l=smoothstep(.10,.03,abs(fract((q.x+q.y)*13.-uTime*.35)-.5));al=vec3(.014,.014,.024);me=.3;ro=.25;em=mix(vec3(.08,1.7,2.1),vec3(2.1,.12,1.6),.5+.5*sin(q.y*15.+uTime))*(l*1.5+f*.35);}
  else if(uSk==7){float a=texture(uN,q*1.3).r,b=texture(uN,q*1.9+.4).r;al=a>.56?vec3(.055,.075,.030):b>.55?vec3(.16,.13,.065):a+b>.84?vec3(.105,.125,.05):vec3(.030,.034,.024);al*=.85+.3*g;me=.05;ro=.8;}
  else if(uSk==8){al=vec3(.80,.82,.85);me=1.;ro=.05+.05*g;}
  else if(uSk==9){vec2 w=q*150.;float t=step(.5,fract(w.x*.5+floor(w.y)*.5)),s=abs(fract(t>.5?w.x:w.y)-.5);al=mix(vec3(.012,.013,.016),vec3(.085,.09,.10),(1.-s*2.)*(t>.5?1.:.45));me=.35;ro=.22;}
  else if(uSk==10){float a=texture(uN,q*.9).r,b=.5+.5*sin(a*46.+texture(uN,q*2.3).r*5.);al=mix(vec3(.004,.10,.055),vec3(.05,.46,.27),b*b)*(.85+.3*g);me=.05;ro=.16;}
  else if(uSk==11){float a=texture(uN,q*1.1+uTime*.004).r,b=texture(uN,q*2.4-uTime*.006).r,st=smoothstep(.86,.93,texture(uN,q*7.).b)*step(.55,texture(uN,q*3.1).g);al=vec3(.006,.006,.018);me=.2;ro=.18;em=(vec3(.42,.05,.75)*smoothstep(.45,.85,a)+vec3(.03,.32,.85)*smoothstep(.5,.85,b)+vec3(.9,.25,.35)*smoothstep(.62,.9,a*b*1.9))*.75+vec3(3.)*st*(.6+.4*sin(uTime*4.+q.x*90.))+vec3(.12,.2,.5)*f;}
  else if(uSk==12){vec2 w=q*17.,g0=floor(w),e=fract(w)-.5;float rn=fract(sin(dot(g0,vec2(12.9,78.2)))*437.5),r=length(e),an=atan(e.y,e.x)+rn*6.28,pt=smoothstep(.05,.0,r-.20-.17*abs(cos(an*2.5))),st=smoothstep(.09,.03,abs(sin(w.x*1.57+sin(w.y*1.9)*.9))),k=max(pt*(.40+.60*smoothstep(.04,.34,r)),st*.8*(1.-pt));al=mix(vec3(.74,.77,.80),vec3(.012,.045,.34),k);al=mix(al,vec3(.74,.77,.80),smoothstep(.075,.055,r));me=0.;ro=.09;}
  else if(uSk==13){vec2 w=q*14.,e=fract(w*.8)-.5;float s1=sin(w.x*1.7+sin(w.y*1.4)*1.6),s2=sin(w.y*2.1+sin(w.x*1.2+1.)*1.8),v=clamp(smoothstep(.17,.07,abs(s1))+smoothstep(.15,.06,abs(s2)),0.,1.),lf=smoothstep(.30,.22,length(e*vec2(1.,1.9)+vec2(.12,.35)*sin(w.x)))*.9,be=smoothstep(.17,.145,length(e)),hi=smoothstep(.055,.03,length(e-vec2(-.05,.06)));al=mix(vec3(.010,.007,.007),vec3(.80,.45,.08),max(v,lf));al=mix(al,vec3(.56,.018,.012),be);al=mix(al,vec3(1.,.72,.30),hi);me=.35*max(v,lf)*(1.-be);ro=.12;}
  else if(uSk==14){float n=texture(uN,q*2.6).r,a1=abs(fract(q.x*34.)-.5),a2=abs(fract((q.x*.5+q.y*.866)*34.)-.5),a3=abs(fract((q.x*.5-q.y*.866)*34.)-.5),k=n>.56?a1:n>.44?a2:a3;al=mix(vec3(.15,.15,.17),vec3(.60,.60,.63),smoothstep(.10,.26,k))*(.85+.3*g);me=.95;ro=mix(.45,.22,smoothstep(.10,.26,k));}
  else if(uSk==15){float a=texture(uN,q*1.7).r,b=smoothstep(.83,.93,texture(uN,q*7.).a);al=mix(vec3(.55,.17,.010),vec3(.95,.50,.07),a);al=mix(al,vec3(1.,.82,.45),b*.6);me=.05;ro=.07;em=vec3(.62,.21,.012)*(.10+.55*f+.40*a*a);}
  else if(uSk==16){al=vec3(.015,.16,.62);ro=.10;me=.1;float b=pow(max(0.,sin(uTime*1.7)),6.);em=vec3(.06,.62,2.1)*(.10+.75*f+.25*texture(uN,q*2.).r)*(.7+.5*b);}
  else if(uSk==17){float a=texture(uN,q*2.2).g,k=smoothstep(.16,.02,a),n=texture(uN,q*5.).b;al=mix(vec3(.30,.42,.52),vec3(.86,.94,1.),smoothstep(.35,.7,texture(uN,q*1.4).r)*.7+k*.5)*(.8+.35*n);me=.05;ro=.34-.2*k;em=vec3(.10,.26,.36)*f+vec3(.9,1.,1.1)*step(.93,texture(uN,q*9.).b)*pow(max(dot(N,V),0.),3.)*.5;}
  else if(uSk==18){float a=texture(uN,q*vec2(1.2,3.)).r,b=.5+.5*sin(a*30.+q.y*60.);al=mix(vec3(.62,.54,.40),vec3(.90,.85,.72),a)*(.86+.2*b);float l=smoothstep(.05,.02,abs(fract(q.y*9.)-.5)-.0)*smoothstep(.10,.0,abs(fract(q.x*22.+sin(q.y*40.)*.6)-.5)-.22);al=mix(al,vec3(.10,.07,.05),l*.75);me=0.;ro=.28;}
  else if(uSk==19){float a=texture(uN,vec2(q.x*1.4+uTime*.02,q.y*.4)).r,b=smoothstep(.30,.75,texture(uN,vec2(q.x*5.+a,q.y*.7-uTime*.03)).r);al=vec3(.008,.012,.026);me=.2;ro=.12;em=(mix(vec3(.04,1.3,.62),vec3(.55,.16,1.5),smoothstep(.35,.65,a))*b*1.05+vec3(.1,.5,.4)*f*.5)*(.8+.2*sin(uTime*1.3+q.y*8.));}
  else{al=vec3(.62,.015,.05);ro=.10;me=.1;float b=pow(max(0.,sin(uTime*2.7)),6.);em=vec3(1.9,.12,.08)*(.10+.75*f+.25*texture(uN,q*2.).r)*(.7+.5*b);}}
 vec3 c=lit(vP,N,al,ro,me,ao,sk)+em;
 // предмет в руках и на прилавке отражает небо, горизонт и лампы, поэтому металл читается металлом
 if(uHd>0.){vec3 V=normalize(uCam-vP),R=reflect(-V,N);float y=R.y,e=mix(.06,.80,smoothstep(-.20,.45,y))+.85*exp(-y*y*30.)+.45*smoothstep(.80,.98,sin(atan(R.z,R.x)*3.+.8))*smoothstep(-.3,.2,y);float fr=pow(1.-max(dot(N,V),0.),4.);c+=(al*me*(1.-ro*.8)*e*1.25+vec3(.03+.16*fr)*(1.-me)*(1.-ro)*(1.-ro)*e)*uHd*ao;}
 vec4 sc=scn(vP,N);c=fog(c*(1.-sc.a)+sc.rgb,vP);o=vec4(c.r>=0.&&c.r<60.?min(c,vec3(40.)):al*.2,1./(1.+.1*distance(uCam,vP)));}`);
PT=prog(`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aA;layout(location=3)in vec3 aO;uniform mat4 uVP;out vec3 vP,vN,vA,vO;invariant gl_Position;void main(){vP=aP;vN=aN;vA=aA;vO=aO;gl_Position=uVP*vec4(aP,1.);}`,
`in vec3 vP,vN,vA,vO;out vec4 o;uniform int uSt;uniform float uSn,uWl;uniform sampler2D uI;${LIGHT}
vec4 tri(vec3 p,vec3 w,float s){return texture(uN,p.zy*s)*w.x+texture(uN,p.xz*s+.37)*w.y+texture(uN,p.xy*s+.71)*w.z;}
vec4 trI(vec3 p,vec3 w,float s){return texture(uI,p.zy*s)*w.x+texture(uI,p.xz*s+.37)*w.y+texture(uI,p.xy*s+.71)*w.z;}
void main(){vec3 N=normalize(vN),w=pow(abs(N),vec3(4.));w/=w.x+w.y+w.z;vec4 a=tri(vP,w,.085),b=tri(vP,w,.42);float gr=tri(vP,w,1.9).b;
 float d=vA.z+(a.r-.5)*2.6*smoothstep(.6,2.5,vA.z),st=vA.z+(a.r-.5)*.9;vec3 em=vec3(0),c;float ro=.95,h=0.,tu=0.,bn,m,snw=0.,icm=0.,pz=9.;
 if(uSt==2){
  // песок, рябь от ветра
  float rp=.5+.5*sin((vP.x*.8+vP.z*.5+a.r*5.)*6.3+b.r*3.);c=mix(vec3(.27,.105,.042),vec3(.43,.195,.085),b.r*.7+.3*rp)*(.80+.35*gr);h=rp*.012+gr*.004+b.r*.02;c=mix(c,vec3(.17,.075,.048)*(.6+.7*b.g),smoothstep(.80,.9,b.a)*.75);
  // терракота
  bn=.5+.5*sin(st*4.2+a.g*2.5);m=smoothstep(.9,1.7,d);c=mix(c,mix(vec3(.34,.085,.036),vec3(.58,.21,.095),bn*.6+b.r*.4)*(.7+.45*gr),m);h=mix(h,b.r*.05+gr*.006,m);
  // красный песчаник со светлыми прослойками
  bn=smoothstep(.2,.8,.5+.5*sin(st*6.+sin(st*1.7)*2.4));vec3 q=mix(vec3(.48,.115,.045),vec3(.78,.33,.15),bn);q=mix(q,vec3(.80,.64,.50),smoothstep(.90,.98,sin(st*2.1+a.r*2.)));m=smoothstep(9.4,10.6,d);c=mix(c,q*(.62+.5*b.r)*(.85+.3*gr),m);h=mix(h,b.r*.03+bn*.018+gr*.005,m);
  // каменная соль
  q=mix(vec3(.27,.125,.115),vec3(.44,.31,.285),b.r);q=mix(q,vec3(.50,.44,.42),smoothstep(.50,.75,a.b));q*=.50+.52*smoothstep(0.,.22,b.g);m=smoothstep(19.4,20.6,d);c=mix(c,q,m);em+=q*m*.012*(1.-smoothstep(31.4,32.6,d));h=mix(h,smoothstep(0.,.30,b.g)*.055,m);ro=mix(ro,.30,m);icm=m*(1.-smoothstep(31.4,32.6,d))*.6;pz=mix(9.,.64,smoothstep(19.8,22.,d));
  // яшма: разводы
  bn=.5+.5*sin(a.r*15.+b.r*4.+st*1.1);q=mix(vec3(.15,.022,.016),vec3(.42,.085,.036),b.r);q=mix(q,vec3(.050,.095,.060),smoothstep(.50,.85,bn)*.85);q=mix(q,vec3(.34,.19,.085),smoothstep(.93,1.,bn)*.8);m=smoothstep(31.4,32.6,d);c=mix(c,q*(.75+.4*gr),m);h=mix(h,b.r*.04+bn*.012,m);ro=mix(ro,.40,m);
  // обсидиан: чёрное стекло, в трещинах холодный свет
  q=mix(vec3(.007,.008,.013),vec3(.036,.037,.058),b.r);m=smoothstep(44.4,45.6,d);float ck=smoothstep(.075,.0,b.g)*smoothstep(.45,.62,a.r+(vA.z-52.)*.012);c=mix(c,q,m);em+=vec3(.05,.72,1.9)*ck*m*smoothstep(46.,53.,vA.z)*(.75+.25*sin(uTime*.9+vP.x+vP.y));h=mix(h,smoothstep(0.,.25,b.g)*.07,m);ro=mix(ro,.17,m);
 }else if(uSt==3){
  // снег: наст и искры
  float rp=.5+.5*sin((vP.x*.6+vP.z*.7+a.r*6.)*4.+b.r*3.);c=mix(vec3(.215,.275,.375),vec3(.385,.445,.535),b.r*.55+.25*rp+.25*gr);h=rp*.010+gr*.004+b.r*.03;ro=.72;
  // фирн: зернистый, полосами по годам
  bn=.5+.5*sin(st*7.+a.g*2.2);m=smoothstep(1.3,2.5,d);c=mix(c,mix(vec3(.17,.27,.42),vec3(.40,.51,.63),bn*.55+b.r*.45)*(.72+.45*gr),m);h=mix(h,gr*.012+b.r*.03+bn*.010,m);ro=mix(ro,.55,m);tu=1.-m;
  float ic=smoothstep(9.2,10.8,d);snw=1.-ic;icm=ic;pz=mix(.69,.44,ic);
  if(ic>0.){vec3 V=normalize(uCam-vP),q=refract(-V,N,.76);float f1=smoothstep(19.4,20.6,d),f2=smoothstep(29.4,30.6,d),f3=smoothstep(41.4,42.6,d);
   vec4 k0=trI(vP,w,.17),k1=trI(vP+q*.55,w,.125);float c0=smoothstep(.075,0.,k0.r)*.85+smoothstep(.060,0.,k0.g)*.22,c1=smoothstep(.10,0.,k1.r)*.75+smoothstep(.08,0.,k1.g)*.20,b0=smoothstep(.50,.57,k0.b)*(.35+.65*smoothstep(.82,.56,k0.b)),b1=smoothstep(.50,.60,k1.b);
   vec3 bs=mix(vec3(.055,.27,.46),vec3(.13,.42,.50),f1);bs=mix(bs,vec3(.018,.17,.20),f2);bs=mix(bs,vec3(.010,.010,.028),f3);
   vec3 e=bs*(.50+.75*a.r+.35*k1.a*(1.-f3));float bb=mix(.10,1.,f1*(1.-f2))*(1.-f3*.8);
   e+=mix(vec3(.45,.66,.74),vec3(.10,.09,.20),f3)*(c0*.62+c1*.34)+vec3(.48,.70,.74)*(b0*.55+b1*.24)*bb;
   c=mix(c,e,ic);h=mix(h,smoothstep(0.,.10,k0.r)*.022+a.r*.10+b.r*.03,ic);ro=mix(ro,.13+.35*c0,ic);
   em+=bs*.030*ic*(1.-f3)*(.5+k1.a);em+=vec3(.36,.17,1.15)*(smoothstep(.13,0.,k1.r)*.9+smoothstep(.07,0.,k0.r)*.5)*f3*smoothstep(43.,53.,vA.z)*(.62+.38*sin(uTime*1.85+vP.x*.5+vP.y*.4));
   if(vP.y<uWl){float k=texture(uN,vP.xz*.33+vP.y*.07+uTime*.018).g,k2=texture(uN,vP.xz*.47-vP.y*.05-uTime*.022).g;em+=vec3(.05,.24,.25)*pow(1.-min(k,k2),7.)*.55;c*=vec3(.55,.90,.90);}
  }
 }else{
 // почва
 c=mix(vec3(.17,.088,.042),vec3(.29,.16,.08),b.r);c*=.75+.5*gr;h=b.r*.05+gr*.006;float peb=smoothstep(.80,.9,b.a)*step(.2,vA.z);c=mix(c,vec3(.30,.26,.22)*(.6+.6*b.g),peb*.8);
 // глина
 bn=.5+.5*sin(st*5.2+a.g*2.);vec3 cl=mix(vec3(.34,.115,.05),vec3(.50,.215,.095),b.r*.7+.3*bn);cl*=.72+.45*gr;c=mix(c,cl,smoothstep(.9,1.7,d));
 // песчаник
 bn=smoothstep(.2,.8,.5+.5*sin(st*7.5+sin(st*2.3)*2.));vec3 sd=mix(vec3(.50,.29,.11),vec3(.72,.50,.24),bn)*(.62+.5*b.r)*(.85+.3*gr);m=smoothstep(9.4,10.6,d);c=mix(c,sd,m);h=mix(h,b.r*.03+bn*.018+gr*.005,m);
 // сланец
 bn=.5+.5*sin(st*21.+b.r*5.);vec3 sl=mix(vec3(.055,.085,.12),vec3(.16,.22,.28),bn*.6+b.r*.4);sl*=mix(.4,1.,smoothstep(.02,.14,b.g));m=smoothstep(19.4,20.6,d);c=mix(c,sl,m);h=mix(h,bn*.018+smoothstep(0.,.2,b.g)*.03,m);ro=mix(ro,.55,m);
 // гранит
 float sp=smoothstep(.56,.62,gr),dk=smoothstep(.40,.34,gr);vec3 gn=mix(vec3(.31,.21,.20),vec3(.40,.35,.34),b.r);gn=mix(gn,vec3(.62,.56,.54),sp*.34);gn=mix(gn,vec3(.10,.085,.095),dk*.5);m=smoothstep(31.4,32.6,d);c=mix(c,gn,m);h=mix(h,b.r*.05+gr*.006,m);ro=mix(ro,.62,m);
 // базальт с жаром в трещинах
 vec3 bs=mix(vec3(.018,.017,.024),vec3(.07,.062,.075),b.r)*(.7+.6*gr);m=smoothstep(44.4,45.6,d);float ck=smoothstep(.085,.0,b.g)*smoothstep(.45,.62,a.r+(vA.z-52.)*.012);c=mix(c,bs,m);em+=vec3(2.1,.42,.05)*ck*m*smoothstep(46.,53.,vA.z)*(.75+.25*sin(uTime*1.3+vP.x+vP.y));h=mix(h,smoothstep(0.,.25,b.g)*.06+b.r*.02,m);ro=mix(ro,.45,m);
 // дёрн и тропа
 tu=smoothstep(.30,.12,vA.z+(b.r-.5)*.25)*smoothstep(.25,.6,N.y);vec2 q=vP.xz;float pth=min(length(q-vec2(0,2.))-5.5,max(abs(q.x+sin(q.y*.3)*.7)-1.1,max(q.y-2.,-q.y-22.)));float wn=smoothstep(1.4,-.8,pth+(a.r-.5)*6.+(b.r-.5)*2.5);pz=vA.z<1.?mix(9.,.548,smoothstep(.55,.95,wn)*smoothstep(.55,.95,vA.y)):mix(.64,.575,smoothstep(3.,16.,vA.z));
 vec3 gs=mix(vec3(.045,.10,.014),vec3(.125,.185,.030),a.r*.8+b.r*.4);gs=mix(gs,vec3(.25,.22,.055),smoothstep(.55,.8,a.b+a.r*.4-.2));gs*=.7+.55*gr;vec3 dr=mix(vec3(.17,.095,.048),vec3(.32,.20,.105),b.r)*(.86+.26*gr);gs=mix(gs,dr,wn);c=mix(c,gs,tu);h=mix(h,b.r*.05+gr*.007,tu);
 if(uSn>0.&&tu>0.){float k=tu*smoothstep(.45,.85,vA.y)*smoothstep(.66-.44*uSn,.84-.44*uSn,a.r*.55+b.r*.35+gr*.12-wn*.10);c=mix(c,vec3(.48,.54,.64)*(.85+.22*gr),k*.90);h=mix(h,b.r*.03+k*.03,k);ro=mix(ro,.7,k);snw=k;}
 }
 // след руды в породе
 float os=max(vO.r,max(vO.g,vO.b));if(os>.01){float k=smoothstep(.45,.75,b.a*.5+gr*.6)*clamp(os*1.6,0.,1.)*(1.-tu)*(uSt==3?1.-.80*smoothstep(9.,11.,vA.z):1.);c=mix(c,vO/os*.55,k*.6);ro=mix(ro,.3,k);em+=vO*k*.018;}
 float dst=distance(uCam,vP),far=smoothstep(15.,2.5,dst);N=bmp(vP,N,h,.62*far);
#ifdef GX
 float hrd=(uSt==3?mix(.30,.34,icm):mix(.50,1.,smoothstep(7.,14.,d)))*(1.-.55*tu)*(1.-.45*snw),nr=smoothstep(uGB.w>.75?24.:14.,uGB.w>.75?5.:4.,dst),pud=0.;
 if(uGA.x+uGA.y+uGA.z>0.){float n1=texture(uN,vP.xz*.021+vP.y*.013).r,n2=texture(uN,vP.xz*.061+vP.y*.043).r,r2=n2;
  c*=mix(1.,mix((.66+.38*n1+.30*n2)*(1.+(gr-.5)*.55*nr),1.,snw*.62),uGA.x);c=mix(c,c*mix(vec3(1.14,1.,.82),vec3(.84,.98,1.14),n1),uGA.x*.75*(1.-snw*.7));
  if(nr>0.){float k1=uGA.y*hrd*nr;N=nmT(vP,N,w,.36,1.35*k1);r2=mix(n2,gRo,nr);c*=1.+(smoothstep(.12,.62,gHt)-.62)*.75*k1;float n4=smoothstep(uGB.w>.4?7.:4.5,uGB.w>.4?2.:1.5,dst);if(n4>0.&&k1>0.){N=nmT(vP,N,w,1.55,.95*k1*n4);c*=1.+(smoothstep(.12,.62,gHt)-.62)*.55*k1*n4;}}
  if(uGA.z>0.){float wt=smoothstep(.44,.68,n2*.62+r2*.38+(uSt==2?-.10:.0)+.05*smoothstep(8.,30.,vA.z))*(1.-tu)*(1.-snw)*smoothstep(1.2,4.,vA.z);ro=mix(ro,clamp(ro+(r2-.5)*.45-.60*wt,.11,1.),uGA.z);c*=1.-.30*wt*uGA.z;}}
 // лужи и гладкий лёд на полу
 float fl=smoothstep(.80,.93,normalize(vN).y);if(uGB.y>0.&&fl>0.&&pz<2.){float pn=texture(uN,vP.xz*.093+.13).r*.62+texture(uN,vP.xz*.31+.4).r*.38,wr=smoothstep(pz-.07,pz,pn)*fl*uGB.y;pud=smoothstep(pz,pz+.035,pn)*fl*uGB.y;bool icy=uSt==3||snw>.0&&uSt==1&&vA.z<1.;c*=1.-(icy?.16:.42)*wr;if(uSt==3&&icm<.5)c=mix(c,vec3(.16,.30,.42),pud*.8);snw*=1.-pud;ro=mix(mix(ro,min(ro,.42),wr),.06,pud);vec2 rp=(texture(uN,vP.xz*(icy?.7:.9)+(icy?0.:uTime*.021)).rb-.5)+(texture(uN,vP.zx*1.7-(icy?0.:uTime*.017)).rb-.5)*.5;N=normalize(mix(N,vec3(rp.x*(icy?.05:.035),1.,rp.y*(icy?.05:.035)),pud));tu*=1.-pud;}
#else
 #define pud 0.
#endif
float cv=.55+.45*smoothstep(.0,.35,b.g*.6+b.r*.4);
 vec3 r=lit(vP,N,c*mix(cv,1.,max(tu,pud)),ro,0.,vA.x,vA.y)+em;
#ifdef GX
 if(pud>.01){vec3 V=normalize(uCam-vP),R=reflect(-V,N);R.y=abs(R.y);float F=(.09+.91*pow(1.-max(dot(N,V),0.),4.))*pud*.92;if(F>.10){vec4 s=ssr(vP+N*.02,R);r=mix(r,s.rgb,F*s.a*smoothstep(.10,.15,F));}}
 // снег и лёд пропускают свет: холодная толща, светлые кромки, искры
 if(uGB.z>0.){vec3 V=normalize(uCam-vP);if(snw>.01&&vA.y>.004){float nl=dot(N,uSun),wp=clamp((nl+.5)/1.5,0.,1.),s1=nl>0.?gSh:0.,bk=pow(max(dot(-V,uSun),0.),4.);r+=c*vA.y*snw*uGB.z*(uSunC*vec3(.055,.15,.32)*wp*wp*(1.-.55*s1)+uSunC*vec3(.05,.09,.13)*bk*(1.-max(nl,0.))+uSkyC*vec3(.015,.045,.11));
   if(dst<9.){vec3 q=vP*58.;vec3 ce=floor(q);float hs=fract(sin(dot(ce,vec3(12.9898,78.233,37.719)))*43758.5453);if(hs>.965){float glt=pow(.5+.5*sin(hs*9100.+dot(V,vec3(37.,23.,41.))*7.),24.)*smoothstep(.5,.12,length(q-ce-.5));r+=vec3(1.,1.05,1.15)*glt*snw*uGB.z*(uSunC*s1*max(nl,0.)*2.2+uSkyC*.5*vA.y+uHC*uHK.y*.35/(1.+dst*dst*.3))*smoothstep(9.,4.,dst);}}}
  if(icm>.01){vec3 tn=uSt==3?vec3(.10,.42,.60):vec3(.62,.26,.20),g=vec3(0.);vec3 L=uHP-vP;float l2=dot(L,L);g+=uHC*uHK.y*(.10+.30*smoothstep(uHK.w-.18,uHK.z,dot(-L/sqrt(l2+1e-4),uHD)))/(1.+l2*.16);for(int i=0;i<8;i++){if(i>=uPN)break;vec3 e=uPL[i].xyz-vP;float d2=dot(e,e),ra=uPL[i].w;if(d2>ra*ra)continue;float k=1.-d2/(ra*ra);g+=uPC[i]*k*k*.26/(1.+d2*.35);}r+=(c*.55+tn*.10)*tn*g*icm*uGB.z*(1.-pud*.7)*(.55+.6*b.r);r+=c*uSunC*vec3(.06,.12,.17)*vA.y*icm*uGB.z;}}
#endif
vec4 sc=scn(vP,normalize(vN));r=mix(r,vec3(dot(r,vec3(.33)))*vec3(.30,.55,.60)+vec3(.0015,.004,.005),sc.a)+sc.rgb;o=vec4(fog(r,vP),1./(1.+.1*distance(uCam,vP)));}`);
PS=prog(VO+`uniform mat4 uSM;uniform float uTime;uniform vec3 uCam;${WIND}void main(){gl_Position=uSM*vec4(wp(),1.);}`,`void main(){}`);
// одна глубина, без цвета: точки должны лечь туда же, куда и при закраске
PZo=prog(VO+`uniform mat4 uVP;uniform float uTime;uniform vec3 uCam;invariant gl_Position;${WIND}
void main(){vec3 p=wp();gl_Position=uVP*vec4(p,1.);}`,`void main(){}`);
PZt=prog(`layout(location=0)in vec3 aP;uniform mat4 uVP;invariant gl_Position;void main(){gl_Position=uVP*vec4(aP,1.);}`,`void main(){}`);
PSo=prog(`layout(location=0)in vec3 aP;uniform mat4 uSM;void main(){gl_Position=uSM*vec4(aP,1.);}`,`void main(){}`);
const FS=`out vec2 vU;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);vU=p*.5+.5;gl_Position=vec4(p,.99999,1.);}`;
PSky=prog(FS,`in vec2 vU;out vec4 o;uniform mat4 uCW;uniform vec2 uTan;uniform vec3 uSun,uMn,uHz,uMd,uZn,uGl,uCa,uCb,uDk;uniform float uTime,uK,uNt,uCv,uAu,uMp,uEq,uHq;uniform sampler2D uN;
vec3 aur(vec3 D){vec3 c=vec3(0.);float a=atan(D.z,D.x)/6.28318+.013*sin(D.y*9.+uTime*.2),el=D.y;for(int i=0;i<3;i++){float f=float(i);vec2 q=vec2(a*(i==1?3.:2.)+f*.37+uTime*.0009,f*.23+uTime*.002);float e0=.09+.12*f+.46*(texture(uN,q).r-.40),b=a+.030*(texture(uN,vec2(a*4.+f*.19,f*.61+uTime*.002)).r-.5),
  ry=.30+.70*smoothstep(.25,.75,texture(uN,vec2(b*13.+f*.4,.17*f+uTime*.004)).r)*(.45+.9*texture(uN,vec2(b*47.+uTime*.005,.41*f+uTime*.003)).r),h=el-e0,m=smoothstep(.38,.66,texture(uN,vec2(a*2.+.5+f*.27,.4*f+.2+uTime*.0018)).r),p=smoothstep(-.018,.012,h)*exp(-max(h,0.)*(5.6+1.2*f));
  c+=(mix(vec3(.05,1.,.46),vec3(.42,.13,.95),smoothstep(.04,.30,h))*p*ry+vec3(.55,.16,.42)*exp(-abs(h)*80.)*.16*ry)*m*(1.-.12*f);}return c*.62*smoothstep(0.,.09,el);}
void main(){vec2 n=vU*2.-1.;vec3 D=normalize(mat3(uCW)*vec3(n*uTan,-1.));if(uEq>.5){vec2 p=(vU-.5)/.48;float r=dot(p,p);D=r<1.?vec3(2.*p.x,1.-r,2.*p.y)/(1.+r):vec3(normalize(p).x,0.,normalize(p).y);}float y=max(D.y,0.),s=max(dot(D,uSun),0.);
 vec3 c=mix(uHz,uMd,smoothstep(0.,.22,y));c=mix(c,uZn,smoothstep(.12,.75,y));c+=uGl*(pow(s,5.)*.45*(1.-y))+uDk*(vec3(.178,.161,.147)*pow(s,60.)*.8);
 if(uNt>0.){vec3 p=D*150.,g=floor(p),e=fract(p)-.5;float r=fract(sin(dot(g,vec3(12.99,78.23,37.72)))*43758.5),b=smoothstep(.9925,1.,r)*smoothstep(.45,.0,length(e));c+=vec3(.75,.82,1.)*b*2.6*uNt*smoothstep(.02,.25,D.y)*(.75+.25*sin(uTime*3.+r*900.));
  float mn=dot(D,uMn);if(mn>.9990){float k=texture(uN,(D.xy-uMn.xy)*9.+.3).r;c=mix(c,vec3(1.75,1.80,1.95)*(.55+.6*k),smoothstep(.99915,.99935,mn)*uNt);if(uMp>0.)c+=vec3(1.5,.9,3.2)*uMp*smoothstep(.99915,.99935,mn)*(.4+.6*smoothstep(.9998,.99995,dot(D,normalize(uMn+vec3(.006,.004,-.004)))));}c+=vec3(.30,.36,.52)*pow(max(mn,0.),220.)*.55*uNt+vec3(.62,.36,1.6)*uMp*(pow(max(mn,0.),90.)*.8+pow(max(mn,0.),900.));}if(uAu>0.&&D.y>0.)c+=aur(D)*uAu;
 vec2 q=D.xz/(D.y+.16);float t=uTime*.004;float f=texture(uN,q*.085+t).r*.62+texture(uN,q*.23+t*1.7).r*.28+texture(uN,q*.6-t).b*.12;float g=texture(uN,(q+uSun.xz*.35)*.085+t).r;float cl=smoothstep(.52-.20*uCv,.74-.16*uCv,f)*smoothstep(.015,.14,D.y);
 vec3 cc=mix(uCa,uCb,clamp((g-f)*2.4+.62,0.,1.))+uGl*pow(s,8.)*.8;if(uHq>0.){
  // облака как на панораме: рваные края, тень со стороны, обратной солнцу, и высокая перистая дымка
  vec2 so=normalize(uSun.xz+1e-4)*.10;float e1=texture(uN,q*1.35-t*2.).r,e2=texture(uN,q*3.1+t*2.).b,b0=.52-.20*uCv,fd=f+(e1-.5)*.17+(e2-.5)*.07,hz=smoothstep(.015,.16,D.y),dn=smoothstep(b0-.02,b0+.24,fd)*hz,sd=0.;
  for(int i=1;i<4;i++){vec2 p=q+so*float(i)*1.5;sd+=max(texture(uN,p*.085+t).r*.66+texture(uN,p*.23+t*1.7).r*.30-b0+.02,0.);}
  float li=exp(-sd*6.2),pw=1.-exp(-dn*5.);vec3 cn=mix(uCa*mix(.92,.70,dn),uCb*1.12,clamp(li*.95+.05,0.,1.)*mix(.75,1.,pw));cn+=uGl*pow(s,6.)*(1.-dn)*1.5+uCb*.16*pow(1.-dn,3.);
  float ci=texture(uN,vec2(q.x*.30+q.y*.12,q.y*1.15-q.x*.35)*.42+t*.6).r*texture(uN,q*.55+vec2(t,0.)).r;c=mix(c,mix(uCb,vec3(dot(uCb,vec3(.33))),.4),smoothstep(.27,.62,ci)*.34*hz*uHq*(1.-uNt*.7));
  c=mix(mix(c,cc,cl*.88),mix(c,cn,dn*.95),uHq);c+=uGl*(pow(s,34.)*.34+pow(s,240.)*.9)*uHq*(1.-dn*.8);cl=mix(cl,dn,uHq);
 }else c=mix(c,cc,cl*.88);
 c+=uDk*smoothstep(.99935,.9997,s)*(1.-cl*.8);o=vec4(c*uK,0.);}`);
PPart=prog(`layout(location=0)in vec4 aA;layout(location=1)in vec4 aB;uniform mat4 uVP;uniform vec3 uR,uU;out vec2 vU;out vec4 vC;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vU=q;vC=aB;gl_Position=uVP*vec4(aA.xyz+(uR*q.x+uU*q.y)*aA.w,1.);}`,
`in vec2 vU;in vec4 vC;out vec4 o;void main(){float r=dot(vU,vU);if(r>1.)discard;float a=(1.-r);a*=a;if(vC.a>1.){o=vec4(vC.rgb*a*(vC.a-1.),0.);}else o=vec4(vC.rgb,1.)*(a*vC.a);}`);
PGl=prog(VO+`uniform mat4 uVP;out vec3 vP,vN,vT;out vec4 vC;void main(){vec3 p=aP.x*i0.xyz+aP.y*i1.xyz+aP.z*i2.xyz+i3.xyz;vP=p;vT=vec3(i0.w,i1.w,i2.w);vN=aN.x*i0.xyz+aN.y*i1.xyz+aN.z*i2.xyz;vC=vec4(aC*vec3(i0.w,i1.w,i2.w),i3.w);gl_Position=uVP*vec4(p,1.);}`,
`in vec3 vP,vN,vT;in vec4 vC;out vec4 o;uniform vec3 uCam,uSun;uniform float uMode,uTime;void main(){vec3 V=normalize(uCam-vP),N=normalize(vN);float f=pow(1.-abs(dot(N,V)),3.);
 // руда сквозь породу: светится цветом вида, форма читается по граням
 if(uMode>2.5){float n=max(dot(N,V),0.),s=pow(max(dot(reflect(-V,N),normalize(vec3(.3,.8,.5))),0.),30.);vec3 c=vC.rgb*(.22+.85*n)+vec3(.35,.45,.5)*s*.5*vT.r;c=mix(c,vec3(.10,.42,.55)*vT.r,.34*(1.-vC.a));o=vec4(c*vC.a,vC.a);return;}if(uMode>1.5){float k=abs(dot(N,V)),ln=.80+.20*sin(vP.y*55.-uTime*8.);o=vec4(vT*(.13+.30*k*k*max(N.y*.6+.5,0.)+1.25*pow(1.-k,2.5))*ln*vC.a,0.);return;}if(uMode>.5){o=vec4(vC.rgb*(.35+1.3*f)*vC.a,0.);return;}vec3 R=reflect(-V,N);float s=pow(max(dot(R,uSun),0.),60.);o=vec4(vec3(.5,.6,.7)*(.04+f*.5)+vec3(1.4,1.,.7)*s,.05+f*.3);}`);
PBr=prog(FS,`in vec2 vU;out vec4 o;uniform sampler2D uT;uniform vec2 uPx;void main(){vec3 c=vec3(0);for(int i=0;i<4;i++){vec2 d=vec2(i&1,i>>1)*2.-1.;c+=min(texture(uT,vU+d*uPx).rgb,vec3(12.));}c*=.25;float l=max(c.r,max(c.g,c.b));o=vec4(c*max(l-.95,0.)/max(l,.001),1.);}`);
PDn=prog(FS,`in vec2 vU;out vec4 o;uniform sampler2D uT;uniform vec2 uPx;void main(){vec3 c=texture(uT,vU).rgb*4.;for(int i=0;i<4;i++){vec2 d=vec2(i&1,i>>1)*2.-1.;c+=texture(uT,vU+d*uPx).rgb;}o=vec4(c/8.,1.);}`);
PUp=prog(FS,`in vec2 vU;out vec4 o;uniform sampler2D uT;uniform vec2 uPx;void main(){vec3 c=vec3(0);for(int i=0;i<4;i++){vec2 d=vec2(i&1,i>>1)*2.-1.;c+=texture(uT,vU+d*uPx*.5).rgb*2.+texture(uT,vU+vec2(d.x*float(i<2),d.y*float(i>1))*uPx).rgb;}o=vec4(c/12.,1.);}`);
// размытие по кругу нерезкости: половинный размер, спираль из 26 отсчётов
PDf=prog(FS,`in vec2 vU;out vec4 o;uniform sampler2D uT;uniform vec2 uPx;uniform vec3 uFo;float dst(float a){return a<.004?400.:(1./a-1.)*10.;}float coc(float d){return clamp((d-uFo.x)/d*uFo.y*(d<uFo.x?.85:1.),-1.,1.);}
void main(){vec4 s=texture(uT,vU);float c0=abs(coc(dst(s.a)));vec3 c=min(s.rgb,vec3(14.));float w=1.,m=c0;for(int i=1;i<27;i++){float r=sqrt(float(i)/26.),a=float(i)*2.39996;vec2 q=vU+vec2(cos(a),sin(a))*r*uPx*uFo.z;vec4 t=texture(uT,q);float k=coc(dst(t.a)),b=k<0.?-k:min(k,max(c0,.02)*1.6),e=smoothstep(r-.12,r+.02,b);c+=min(t.rgb,vec3(14.))*e;w+=e;m=max(m,k<0.?-k*e:0.);}o=vec4(c/w,m);}`);
PCo=prog(FS,`in vec2 vU;out vec4 o;uniform sampler2D uT,uB,uD,uL;uniform float uTime,uVig,uDim,uDmg,uEx,uSat,uCi,uDo,uZb,uFr,uUw;uniform sampler2D uNz;uniform vec3 uFl,uGa,uGb;uniform vec4 uRy;
#ifdef GX
uniform vec4 uGx;uniform sampler2D uAo,uVo;uniform mat4 uPM,uCW;uniform vec2 uTan,uVb;uniform vec3 uCam,uLo,uHi;uniform float uMk,uShp;uniform vec2 uPx;
vec3 gpx(vec2 u){vec3 c=texture(uT,u).rgb;if(uGx.x>0.)c*=mix(1.,texture(uAo,u).r,uGx.x*(1.-smoothstep(1.1,3.2,max(c.r,max(c.g,c.b)))));return c;}
#else
#define gpx(u) texture(uT,u).rgb
#endif
vec3 smp(vec2 u){vec3 c=gpx(u);if(uDo>0.){vec4 d=texture(uD,u);c=mix(c,d.rgb,smoothstep(.06,.30,d.a));}return c;}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 q=vU-.5;vec3 c;
#ifdef GX
 vec4 c0=texture(uT,vU);float sp=uCi>0.&&(uDo>0.||uZb>0.)?0.:uShp;
#endif
 if(uCi>0.){vec2 e=q*dot(q,q)*.020*uCi;if(uZb>0.){c=vec3(0);for(int i=0;i<10;i++)c+=smp(vU-q*uZb*float(i)/10.);c*=.1;}else c=vec3(smp(vU-e).r,smp(vU).g,smp(vU+e).b);
  // анаморфный блик: яркое тянется по горизонтали холодной полосой
  vec3 l=vec3(0);for(float i=-5.;i<5.5;i+=1.){vec3 t=texture(uL,vU+vec2(i*.034,0.)).rgb;l+=max(t-.30,0.)*(1.-abs(i)/6.);}c+=l*vec3(.25,.45,1.)*.075*uCi;
  // лучи: свет солнца сочится между деревьями
  if(uRy.z>0.){vec2 dl=(uRy.xy-vU)/16.,p=vU;float w=1.;vec3 g=vec3(0);for(int i=0;i<16;i++){p+=dl;g+=min(texture(uL,p).rgb,vec3(3.))*w;w*=.93;}c+=g*uRy.z*.045;}
 }else{c=smp(vU);
#ifdef GX
  // размытие от поворота камеры. Руки и инструмент остаются резкими
  if(uGx.z>0.){float a=c0.a;if(a<.915){float d=a<.004?400.:(1./a-1.)*10.;vec4 e=uPM*vec4(uCam+normalize(mat3(uCW)*vec3((vU*2.-1.)*uTan,-1.))*d,1.);if(e.w>.02){vec2 v=(vU-(e.xy/e.w*.5+.5))*uMk*uGx.z;float l=length(v);if(l>.0022){v*=min(1.,.030/l);float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5,w=0.;vec3 s=vec3(0.);for(int i=0;i<6;i++){vec4 k=texture(uT,vU+v*((float(i)+.5+j)/6.-.5));if(k.a>.915)continue;s+=min(k.rgb,vec3(14.));w+=1.;}if(w>0.){c=s/w*(uGx.x>0.?mix(1.,texture(uAo,vU).r,uGx.x*(1.-smoothstep(1.1,3.2,max(c.r,max(c.g,c.b))))):1.);sp=0.;}}}}}
#endif
 }
#ifdef GX
  // резкость: сцена нарисована мельче экрана, края восстанавливаются по соседним точкам
  if(sp>0.){vec3 m=c0.rgb/(1.+c0.rgb),n=texture(uT,vU+vec2(0.,uPx.y)).rgb,e=texture(uT,vU+vec2(uPx.x,0.)).rgb,w=texture(uT,vU-vec2(uPx.x,0.)).rgb,z=texture(uT,vU-vec2(0.,uPx.y)).rgb;n/=1.+n;e/=1.+e;w/=1.+w;z/=1.+z;vec3 lo=min(m,min(min(n,e),min(w,z))),hi=max(m,max(max(n,e),max(w,z))),k=-sqrt(clamp(min(lo,1.-hi)/max(hi,1e-3),0.,1.))*mix(.125,.2,sp),q=clamp((m+(n+e+w+z)*k)/(1.+4.*k),0.,.985);c*=clamp((q/(1.-q)+.002)/(c0.rgb+.002),.6,1.7);}
 if(uGx.y>0.)c+=texture(uVo,vU).rgb*uGx.y*smoothstep(.93,.90,texture(uT,vU).a);
#endif
 c+=texture(uB,vU).rgb*.55;c*=1.-dot(q,q)*uVig;c+=uFl;c=aces(c*.92*uEx);c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l)*mix(vec3(.80,.94,1.25),vec3(1.),clamp(uSat,0.,1.)),c,uSat);c=mix(c,c*c*(3.-2.*c),.22+.16*uCi);if(uCi>0.)c=clamp(c*mix(uGa,uGb,smoothstep(.08,.75,l)),0.,1.);
#ifdef GX
 if(uGx.w>0.){float k=dot(c,vec3(.3,.59,.11));vec3 g=c+uLo*(1.-k)*(1.-k)*smoothstep(0.,.10,k+.03);g*=mix(vec3(1.),uHi,smoothstep(.25,.95,k));g=clamp(g,0.,1.);float mx=max(g.r,max(g.g,g.b)),mn=min(g.r,min(g.g,g.b));k=dot(g,vec3(.3,.59,.11));g=mix(vec3(k),g,1.+uVb.x*(1.-(mx-mn)));g=clamp(g,0.,1.);g=mix(g,g*g*(3.-2.*g),uVb.y);c=mix(c,g,uGx.w);}
#endif
 if(uFr>0.){vec2 w=vU*vec2(2.1,1.2);float e=max(abs(q.x),abs(q.y)*.94)*2.,r0=texture(uNz,w*.9).r,r1=texture(uNz,w*2.7+.3).r;vec2 u=w*1.7+vec2(r0,r1)*.16;float g0=1.-texture(uNz,u).g,g1=1.-texture(uNz,u*2.9+.2).g,fn=pow(g0,5.)*.8+pow(g1,6.)*.6,m=smoothstep(1.02-.46*uFr,1.30-.14*uFr,e+(r0-.5)*.55+(r1-.5)*.25+fn*.16);c=mix(c,vec3(.60,.76,.88)*(.42+.30*r1+.65*fn),m*(.45+.55*min(fn*1.6+m*.5,1.))*min(uFr*1.7,1.)*(.30+.70*clamp(l*2.+.2,0.,1.)));}if(uUw>0.){c=mix(c,c*vec3(.72,1.06,1.10)+vec3(0.,.012,.016),uUw);}c=mix(c,vec3(.75,.05,.02),uDmg*smoothstep(.2,.75,length(q)));float n=fract(sin(dot(gl_FragCoord.xy+fract(uTime)*61.,vec2(12.9898,78.233)))*43758.5453);o=vec4(c*uDim+(n-.5)*(.018+.030*uCi*uDim),1.);}`);
shadersGX()}
// бесшовная текстура: R — облачный шум, G — расстояние до трещины, B — зерно, A — камешки
function noiseTex(){const n=256,d=new Uint8Array(n*n*4),r=rngOf(77),W=(a,m)=>((a%m)+m)%m;
 const lat=(m,s)=>{const q=rngOf(s),a=new Float32Array(m*m).map(()=>q());return(x,y)=>{x*=m;y*=m;const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a0=u*u*(3-2*u),b0=v*v*(3-2*v),A=(p,q)=>a[W(p,m)+m*W(q,m)];return lerp(lerp(A(i,j),A(i+1,j),a0),lerp(A(i,j+1),A(i+1,j+1),a0),b0)}};
 const o=[4,8,16,32,64].map((m,i)=>lat(m,i+1)),g=[lat(64,9),lat(128,10)],m=9,pt=[];for(let i=0;i<m*m;i++)pt.push([r(),r(),r()]);
 const m2=22,p2=[];for(let i=0;i<m2*m2;i++)p2.push([r(),r(),r()]);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n,v=y/n;let f=0,a=.5;for(const q of o){f+=a*q(u,v);a*=.55}f=clamp((f/1.03-.5)*1.7+.5);
  const uu=u+(o[2](u,v)-.5)*.06,vv=v+(o[2](v,u)-.5)*.06,vor=(U,V,m,pt)=>{let a=9,b=9,id=0;const i=Math.floor(U*m),j=Math.floor(V*m);for(let q=-1;q<2;q++)for(let w=-1;w<2;w++){const k=pt[W(i+q,m)+m*W(j+w,m)],dx=i+q+k[0]-U*m,dy=j+w+k[1]-V*m,e=Math.hypot(dx,dy);if(e<a){b=a;a=e;id=k[2]}else if(e<b)b=e}return[a,b,id]};
  const c=vor(uu,vv,m,pt),e=vor(u,v,m2,p2),k=(x+y*n)*4;d[k]=f*255;d[k+1]=clamp((c[1]-c[0])*1.15)*255;d[k+2]=clamp((g[0](u,v)*.45+g[1](u,v)*.55-.5)*1.5+.5)*255;d[k+3]=clamp(e[2]>.55?1.15-e[0]*1.5:.45-e[0]*.5)*255}
 const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,n,n,0,gl.RGBA,gl.UNSIGNED_BYTE,d);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameterf(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,4);return t}
