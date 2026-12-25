// ───────── намёк на третью главу: карта на капоте, лёд, то, что под ним ─────────
// Всё строится перед финалом карьера и удаляется сразу после него
let HN=null;
const HMAP={c:[.04,1.340,1.40],w:1.10,h:.778,a:.07},HP3=[.585,.205];// лист на капоте и третья точка на нём
const HHT=[0,-51,0],HHR=12.4;// третье Сердце
// ── сама карта: бумага, рельеф, сетка, девять точек, красный карандаш ──
function hmTex(){const W_=2048,H_=1448,c=document.createElement('canvas');c.width=W_;c.height=H_;const x=c.getContext('2d'),R=rngOf(58),X=u=>u*W_,Y=v=>v*H_;
 x.fillStyle='#ddd0ae';x.fillRect(0,0,W_,H_);
 // высоты: суша внизу, море полосой, у верхнего края лёд
 const cs=8,nx=W_/cs+1|0,ny=H_/cs+1|0,F_=new Float32Array(nx*ny);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const u=i/(nx-1),v=j/(ny-1);F_[i+j*nx]=fbm(u*4.2+3,v*3.1+7,1,5)-.5+(v-.44)*.85+.10*Math.sin(u*5+1)-(u>.8?(u-.8)*.5:0)}
 const im=x.createImageData(nx,ny);for(let k=0;k<nx*ny;k++){const h=F_[k],u=(k%nx)/nx,v=(k/nx|0)/ny,ice=sstep(.40,.31,v+(fbm(u*7,v*6,4,4)-.5)*.16);let q=h<0?[178,196,190]:[224-h*36,211-h*52,170-h*70];q=mix3(q,[240,243,240],ice*(h<0?1:.75));im.data[k*4]=q[0];im.data[k*4+1]=q[1];im.data[k*4+2]=q[2];im.data[k*4+3]=205}
 {const t=document.createElement('canvas');t.width=nx;t.height=ny;t.getContext('2d').putImageData(im,0,0);x.imageSmoothingQuality='high';x.drawImage(t,0,0,W_,H_)}
 const iso=(lv,st,w)=>{x.strokeStyle=st;x.lineWidth=w;x.lineCap='round';x.beginPath();for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=F_[i+j*nx]-lv,b=F_[i+1+j*nx]-lv,d=F_[i+1+(j+1)*nx]-lv,e=F_[i+(j+1)*nx]-lv,p=[];if(a>0!==b>0)p.push([i+a/(a-b),j]);if(b>0!==d>0)p.push([i+1,j+b/(b-d)]);if(d>0!==e>0)p.push([i+e/(e-d),j+1]);if(e>0!==a>0)p.push([i,j+a/(a-e)]);for(let q=0;q+1<p.length;q+=2){x.moveTo(p[q][0]*cs,p[q][1]*cs);x.lineTo(p[q+1][0]*cs,p[q+1][1]*cs)}}x.stroke()};
 for(let i=1;i<13;i++)iso(i*.045,i%4?'#8a653a55':'#7a532c99',i%4?1.6:2.6);for(let i=1;i<4;i++)iso(-i*.05,'#4d7d8260',1.5);iso(0,'#2f4a4ecc',4);
 // сетка: меридианы сходятся к полюсу за краем листа
 const px=X(.56),py=Y(-.75);x.strokeStyle='#3c4a4a48';x.lineWidth=1.8;for(let i=-9;i<=9;i++){const a=Math.PI/2+i*.105;x.beginPath();x.moveTo(px+Math.cos(a)*900,py+Math.sin(a)*900);x.lineTo(px+Math.cos(a)*3200,py+Math.sin(a)*3200);x.stroke()}for(let r=1180;r<2900;r+=215){x.beginPath();x.arc(px,py,r,.4,2.75);x.stroke()}
 // кромка льда и штриховка
 x.strokeStyle='#5d7f8a90';x.lineWidth=3;x.setLineDash([16,12]);x.beginPath();for(let i=0;i<=120;i++){const u=i/120,v=.355-(fbm(u*7,2.2,4,4)-.5)*.16;i?x.lineTo(X(u),Y(v)):x.moveTo(X(u),Y(v))}x.stroke();x.setLineDash([]);
 x.strokeStyle='#6f92a03c';x.lineWidth=2;for(let i=0;i<260;i++){const u=R(),v=.05+R()*.24,l=14+R()*46;x.beginPath();x.moveTo(X(u),Y(v));x.lineTo(X(u)+l,Y(v)-l*.22);x.stroke()}
 const T=(t,u,v,z,col,w=600,f='"Golos Text",Arial,sans-serif',al='left')=>{x.font=`${w} ${z}px ${f}`;x.textAlign=al;x.textBaseline='middle';x.fillStyle=col;x.fillText(t,X(u),Y(v))},UN='Unbounded,"Arial Black",sans-serif';
 x.save();x.globalAlpha=.55;x.letterSpacing='22px';T('МНОГОЛЕТНИЙ ЛЁД',.20,.145,30,'#3d5f6c',600);x.letterSpacing='14px';T('МОРЕ',.30,.395,26,'#2f5d66',600);x.restore();
 // угловая врезка: круг с кратерами и одна точка в нём. Пока никто не спросит, что это
 {const u=X(.905),v=Y(.165),r=112;x.fillStyle='#e6dcc0';x.fillRect(u-r-26,v-r-26,r*2+52,r*2+52);x.strokeStyle='#4b4a40aa';x.lineWidth=3;x.strokeRect(u-r-26,v-r-26,r*2+52,r*2+52);const g=x.createRadialGradient(u-34,v-34,10,u,v,r);g.addColorStop(0,'#d3cdb9');g.addColorStop(1,'#a39d8b');x.fillStyle=g;x.beginPath();x.arc(u,v,r,0,7);x.fill();x.stroke();x.save();x.clip();for(let i=0;i<34;i++){const a=R()*TAU,q=Math.sqrt(R())*r,s=4+R()*R()*30;x.fillStyle='#8a846f38';x.beginPath();x.arc(u+Math.cos(a)*q,v+Math.sin(a)*q,s,0,7);x.fill();x.strokeStyle='#5f5a4a40';x.lineWidth=1.6;x.stroke()}x.restore()}
 // рамка листа
 x.strokeStyle='#33393a';x.lineWidth=5;x.strokeRect(44,44,W_-88,H_-88);x.lineWidth=2;x.strokeRect(58,58,W_-116,H_-116);for(let i=0;i<24;i++){x.fillStyle=i%2?'#33393a':'#ddd0ae';x.fillRect(58+i*(W_-116)/24,46,(W_-116)/24,11);x.fillRect(58+i*(W_-116)/24,H_-57,(W_-116)/24,11)}
 // штамп компании
 {const u=X(.665),v=Y(.845);x.fillStyle='#e2d7b8';x.fillRect(u,v,X(.285),Y(.105));x.strokeStyle='#33393a';x.lineWidth=3;x.strokeRect(u,v,X(.285),Y(.105));x.fillStyle='#1b1f23';x.fillRect(u,v,150,Y(.105));x.font=`900 96px ${UN}`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#e8ecea';x.fillText('9',u+75,v+68);x.fillStyle='#b9e02f';x.fillRect(u+38,v+120,74,9);x.textAlign='left';x.fillStyle='#1b1f23';x.font=`800 32px ${UN}`;x.fillText('ДЕВЯТЫЙ ГОРИЗОНТ',u+172,v+42,392);x.font='600 27px "Golos Text",Arial,sans-serif';x.fillText('Карта объектов. Экземпляр 1',u+172,v+84,392);x.fillStyle='#1b1f23aa';x.fillText('С листа не копировать',u+172,v+120,392)}
 // девять точек
 const P9=[[.355,.640],[.470,.860],HP3,[.905,.165],[.018,.020],[.130,.505],[.215,.800],[.725,.560],[.868,.700]],dot_=(u,v,n,s=1)=>{const a=X(u),b=Y(v);x.fillStyle='#ddd0aed0';x.beginPath();x.arc(a,b,26*s,0,7);x.fill();x.strokeStyle='#17191a';x.lineWidth=4.5*s;x.beginPath();x.arc(a,b,20*s,0,7);x.stroke();x.fillStyle='#17191a';x.beginPath();x.arc(a,b,9.5*s,0,7);x.fill();if(n){x.font=`700 ${38*s}px "Golos Text",Arial,sans-serif`;x.textAlign='left';x.textBaseline='middle';x.lineWidth=8;x.strokeStyle='#ddd0aeb0';x.strokeText(n,a+31*s,b-20*s);x.fillText(n,a+31*s,b-20*s)}};
 P9.forEach(([u,v],i)=>dot_(u,v,i===3||i===4?'':String(i+1),i===4?.62:1));
 // карандаш: неровный нажим, несколько проходов
 const pen=(pts,w=7,al=.82)=>{for(let k=0;k<3;k++){x.strokeStyle=`rgba(${186+k*10},${30+k*8},${22+k*5},${al*(.42+.2*k)})`;x.lineWidth=w*(1-.24*k);x.lineCap=x.lineJoin='round';x.beginPath();pts.forEach((p,i)=>{const a=p[0]+(vn(i*.31+k*9,k,3)-.5)*5,b=p[1]+(vn(k,i*.31,8)-.5)*5;i?x.lineTo(a,b):x.moveTo(a,b)});x.stroke()}},sg=(a,b,n=16)=>[...Array(n+1)].map((_,i)=>[lerp(a[0],b[0],i/n)+Math.sin(i/n*Math.PI)*5,lerp(a[1],b[1],i/n)]);
 for(const i of[0,1]){const[a,b]=[X(P9[i][0]),Y(P9[i][1])];pen(sg([a-50,b-44],[a+52,b+47]),11);pen(sg([a+49,b-50],[a-46,b+45]),11)}
 pen(sg([X(P9[0][0])+38,Y(P9[0][1])+58],[X(P9[1][0])-48,Y(P9[1][1])-62],24),6,.7);
 {const a=[X(P9[1][0])+44,Y(P9[1][1])-58],b=[X(HP3[0])-6,Y(HP3[1])+112],L=[];for(let i=0;i<=80;i++){const t=i/80;L.push([lerp(a[0],b[0],t)+Math.sin(t*Math.PI)*118,lerp(a[1],b[1],t)])}pen(L,7,.78);pen(sg([b[0]-2,b[1]],[b[0]-19,b[1]+42],8),7,.8);pen(sg([b[0]-2,b[1]],[b[0]+34,b[1]+31],8),7,.8)}
 {const L=[],a=X(HP3[0]),b=Y(HP3[1]);for(let i=0;i<=150;i++){const t=i/150*TAU*2.55+.6,r=77+9*Math.sin(t*.5+1)+i*.045;L.push([a+Math.cos(t)*r*1.10,b+Math.sin(t)*r*.93])}pen(L,8,.85)}
 // тени от того, что лежит на листе
 x.save();x.filter='blur(13px)';x.fillStyle='#20140866';const co=HCP;x.beginPath();x.arc(X(co[0])+20,Y(co[1])+7,82,0,7);x.fill();x.strokeStyle='#2014087a';x.lineWidth=15;x.beginPath();x.moveTo(X(HPN[0])+6,Y(HPN[1])+7);x.lineTo(X(HPN[2])+10,Y(HPN[3])+11);x.stroke();x.restore();
 // сгибы, пятна, потёртые края
 for(const u of[.25,.5,.75]){const g=x.createLinearGradient(X(u)-26,0,X(u)+26,0);g.addColorStop(0,'#5a452200');g.addColorStop(.46,'#5a452238');g.addColorStop(.5,'#fff6dc90');g.addColorStop(.56,'#5a452240');g.addColorStop(1,'#5a452200');x.fillStyle=g;x.fillRect(X(u)-26,0,52,H_)}{const g=x.createLinearGradient(0,Y(.5)-26,0,Y(.5)+26);g.addColorStop(0,'#5a452200');g.addColorStop(.46,'#5a452238');g.addColorStop(.5,'#fff6dc90');g.addColorStop(.56,'#5a452240');g.addColorStop(1,'#5a452200');x.fillStyle=g;x.fillRect(0,Y(.5)-26,W_,52)}
 for(const[u,v,r]of[[.80,.42,84]]){x.strokeStyle='#6b431c40';x.lineWidth=11;x.beginPath();x.arc(X(u),Y(v),r,.3,5.6);x.stroke();x.lineWidth=4;x.strokeStyle='#6b431c55';x.beginPath();x.arc(X(u),Y(v),r+6,.1,5.9);x.stroke()}
 for(let i=0;i<2600;i++){x.fillStyle=R()<.5?'#4a37180d':'#fffbe812';x.fillRect(R()*W_,R()*H_,2+R()*9,1+R()*2)}{const g=x.createRadialGradient(W_/2,H_/2,H_*.42,W_/2,H_/2,W_*.62);g.addColorStop(0,'#6b4c1c00');g.addColorStop(1,'#6b4c1c66');x.fillStyle=g;x.fillRect(0,0,W_,H_)}
 const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.SRGB8_ALPHA8,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const q of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE);const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameterf(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,8);return t}
// компас и карандаш на карте: центр компаса, начало и конец карандаша в долях листа
const HCP=[.672,.400],HPN=[.655,.255,.790,.130];
// точка листа над капотом: u вправо, v к бамперу, h над бумагой. Угол у ветра приподнят
const hmY=(u,v,t)=>{const f=k=>Math.exp(-Math.pow((u-k)*46,2))*.0032,q=clamp((u+(1-v)-1.52)/.48),c2=clamp((1-u+v-1.60)/.40);return .0015+f(.25)-f(.5)*.4+f(.75)+Math.exp(-Math.pow((v-.5)*36,2))*.0030+.0016*Math.sin(u*9+1)*Math.sin(v*7)+q*q*(.052+.020*Math.sin(t*5.1)+.012*Math.sin(t*8.7+u*5))+c2*c2*(.020+.007*Math.sin(t*4.3+1))};
const hmP=(u,v,h=0,t=null)=>{const x=(u-.5)*HMAP.w,z=(v-.5)*HMAP.h,c=Math.cos(HMAP.a),s=Math.sin(HMAP.a);return[HMAP.c[0]+x*c+z*s,HMAP.c[1]+h+(t==null?0:hmY(u,v,t)),HMAP.c[2]-x*s+z*c]};
const hmW=(u,v,h)=>jM(...hmP(u,v,h)),jMat=()=>mmm(mT(JEEP[0],H(JEEP[0],JEEP[1])-.02,JEEP[1]),mRy(JEEP[2]));
function hmGeo(t){const g=new Geo(),n=44,m=32,e=.004;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/m,p=hmP(u,v,0,t),a=sub(hmP(u+e,v,0,t),hmP(u-e,v,0,t)),b=sub(hmP(u,v+e,0,t),hmP(u,v-e,0,t));g.vt(p,cross(b,a),[1,1,1],M.sign,u,v)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;g.i.push(a,b,b+1,a,b+1,a+1)}return g}
function propGeo(){const g=new Geo(),q=(p,h)=>hmP(p[0],p[1],h);
 // фонарь держит угол листа
 {const p=q([.085,.10],0);lantern(g,p[0],p[1]+.125,p[2],.72)}
 // красный карандаш
 {const a=q([HPN[0],HPN[1]],.0046),b=q([HPN[2],HPN[3]],.0052),d=norm(sub(b,a)),L=len(sub(b,a));g.cyl(add(a,mul(d,.017)),b,.0042,.0042,6,hex('#b3261a'),M.plastic);g.cyl(add(a,mul(d,.005)),add(a,mul(d,.017)),.0015,.0042,10,hex('#d9b07a'),M.wood);g.cyl(a,add(a,mul(d,.005)),.0003,.0015,8,hex('#c22218'),M.plastic);g.cyl(add(a,mul(d,L-.010)),add(a,mul(d,L+.0004)),.0044,.0044,12,hex('#c9a24a'),M.metal)}
 // компас: корпус и лимб
 {const p=q(HCP,.0012);g.push(mT(...p));g.lathe([[0,0],[.0395,0],[.0415,.003],[.0415,.0125],[.0385,.0150],[.0362,.0150],[.0356,.0118]],48,hex('#c08a34'),M.metal);g.cyl([0,.0110,0],[0,.0114,0],.0360,.0360,40,hex('#efe6cf'),M.matte);for(let i=0;i<36;i++){const a=i/36*TAU,l=i%9?i%3?.0026:.0042:.0070;g.push(mRy(a));g.box(0,.0116,.0340-l/2,i%9?.0005:.0011,.0003,l,i===18?hex('#b3261a'):CO.r,M.matte);g.pop()}g.cyl([.043,.006,-.004],[.058,.006,-.006],.0052,.0044,12,hex('#c08a34'),M.metal);g.pop()}return g}
function needleGeo(){const g=new Geo();for(const[s,c]of[[-1,hex('#c22218')],[1,hex('#26323c')]]){const T=[0,.0036,0],A=[.0036,.0016,0],B=[-.0036,.0016,0],E=[0,.0016,s*.0292];s<0?(g.tri(A,E,T,c,M.plastic),g.tri(E,B,T,mul(c,.7),M.plastic)):(g.tri(E,A,T,c,M.plastic),g.tri(B,E,T,mul(c,.7),M.plastic))}g.cyl([0,0,0],[0,.0052,0],.0022,.0016,12,hex('#d8a648'),M.metal);return g}
// ── лёд: своя текстура, фон и модели. Мир отдельный, начало координат у буровой вышки, лёд на y=0 ──
const ICL=`uniform vec3 uCam,uHt,uHc,uRd;uniform float uTime,uPls,uStm,uAur;uniform sampler2D uN,uI;
const vec3 ML=vec3(-.46,.52,-.72);
// сияние: четыре ленты, у каждой свой волнистый нижний край, вверх от него идут столбы света
vec3 aur(vec3 D,int n){if(D.y<-.02)return vec3(0.);vec3 c=vec3(0.);float a=atan(D.z,D.x)/6.28318+.013*sin(D.y*9.+uTime*.2),el=D.y;for(int i=0;i<4;i++){float f=float(i);vec2 q=vec2(a*(i==1?3.:2.)+f*.37+uTime*.0007,f*.23+uTime*.0016);float n1=texture(uN,q).r,e0=.045+.085*f+.42*(n1-.40);float b=a+.030*(texture(uN,vec2(a*4.+f*.19,f*.61+uTime*.002)).r-.5);
  float ry=.30+.70*smoothstep(.25,.75,texture(uN,vec2(b*13.+f*.4,.17*f+uTime*.0032)).r)*(.45+.9*texture(uN,vec2(b*47.+uTime*.004,.41*f+uTime*.003)).r);
  float h=el-e0,m=smoothstep(.40,.68,texture(uN,vec2(a*2.+.5+f*.27,.4*f+.2+uTime*.0015)).r),p=smoothstep(-.016,.010,h)*exp(-max(h,0.)*(7.6+3.*f*.4));
  c+=(mix(vec3(.05,1.,.46),vec3(.40,.13,.95),smoothstep(.03,.24,h))*p*ry+vec3(.55,.16,.42)*exp(-abs(h)*95.)*.16*ry)*m*(1.-.13*f);}
 return c*.36*smoothstep(-.005,.06,el)*uAur;}
vec3 skyc(vec3 D){float y=max(D.y,0.),a=atan(D.z,D.x);vec3 c=mix(vec3(.036,.072,.105),vec3(.005,.012,.032),smoothstep(0.,.42,y));c+=vec3(.050,.034,.052)*exp(-y*13.)*pow(max(dot(normalize(D.xz+1e-4),normalize(vec2(.55,-.84))),0.),5.);return c;}
// дальние ледяные горы: только силуэт и свет сверху
float hills(vec3 D){float a=atan(D.z,D.x)/6.28318;return .010+.075*pow(texture(uN,vec2(a*2.,.21)).r,1.6)+.022*texture(uN,vec2(a*9.,.62)).r;}
vec3 sky(vec3 D,int n){vec3 c=skyc(D);if(n>12){vec3 p=D*170.,g=floor(p),e=fract(p)-.5;float r=fract(sin(dot(g,vec3(12.99,78.23,37.72)))*43758.5);c+=vec3(.75,.85,1.)*smoothstep(.9935,1.,r)*smoothstep(.34,.0,length(e))*.85*smoothstep(.02,.3,D.y)*(.7+.3*sin(uTime*3.+r*900.));}
 c+=aur(D,n);float h=hills(D),k=smoothstep(h+.0016,h-.0016,D.y);if(k>0.){float a=atan(D.z,D.x)/6.28318,t=texture(uN,vec2(a*26.,D.y*7.)).r;c=mix(c,vec3(.022,.040,.062)*(.55+1.1*t)+vec3(.012,.040,.034)*uAur,k*.92);}return c;}
// толща льда по лучу: трещины и пузыри лежат слоями, свет сверху гаснет с глубиной, снизу светит Сердце
vec3 hl(vec3 P){vec3 d=uHt-P;float q=dot(d,d);return uHc*uPls*(150./(150.+q)*1.35*150./(150.+q*.35)+16./(420.+q));}
vec4 layer(vec3 C,vec3 D,float y,float s,vec2 o,float w){float t=(y-C.y)/(abs(D.y)<1e-4?1e-4:D.y);vec2 u=(C.xz+D.xz*t);vec4 q=texture(uI,u*s+o);float ok=step(.02,t)*smoothstep(150.,40.,t)*smoothstep(.02,.9,t+(C.y>-.03?9.:0.));float cr=smoothstep(w,0.,q.r)*.75+smoothstep(w*.7,0.,q.g)*(y<-4.?.11:.26)+pow(max(1.-q.r,0.),7.)*.16,b=smoothstep(.50,.56,q.b)*(.35+.65*smoothstep(.80,.55,q.b));return vec4(vec3(cr,b,q.a),ok*exp(-t*.030));}
vec3 ice(vec3 C,vec3 D,int n0){vec3 c=vec3(0.);float tr=1.;float y=.035;
 for(int i=n0;i<8;i++){y=-.05*pow(1.75,float(i));vec4 q=layer(C,D,y,.105,vec2(0.),.055);vec3 L=vec3(.20,.62,.74)*exp(y*.55)*.110*(1.+uAur*.7)+hl(vec3(C.x,y,C.z)+vec3(D.x,0.,D.z)*((y-C.y)/D.y))*.9;c+=tr*q.w*(q.x+q.y*.55)*L;tr*=1.-.05*q.w;}
 for(int i=0;i<11;i++){float f=float(i);y=-4.6-f*2.75;vec2 o=vec2(fract(f*.37),fract(f*.73));vec4 q=layer(C,D,y,i%2==0?.040:.061,o,.040);vec3 P=C+D*((y-C.y)/(abs(D.y)<1e-4?1e-4:D.y));vec3 L=vec3(.07,.30,.42)*exp(y*.085)*.22+hl(P)*.62;c+=tr*q.w*(q.x*.85+q.y*.40+.035*q.z)*L;tr*=1.-.04*q.w;}return c;}
// цвет воды и льда вдали, столбы света сверху, ореол Сердца
vec3 deep(vec3 C,vec3 D){float dn=exp(min(C.y,0.)*.052);vec3 c=mix(vec3(.0010,.0042,.0085),vec3(.010,.075,.105),pow(D.y*.5+.5,2.2))*dn;
 float a=atan(D.z,D.x);float sh=texture(uN,vec2(a*.55+.1,.3+uTime*.002)).r*texture(uN,vec2(a*1.7,.7)).r;c+=vec3(.05,.26,.32)*pow(sh*2.,3.)*smoothstep(-.75,.5,D.y)*dn*.30;
 vec3 q=uHt-C;float al=max(dot(q,D),0.),b=length(q-D*al);c+=uHc*uPls*(exp(-b*.13)*.30+exp(-b*.045)*.035)*exp(-length(q)*.010);return c;}
`;
let PIT,PIB_,PIM,PIO,PIS;
function hintProgs(){const FS=`out vec2 vU;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);vU=p*.5+.5;gl_Position=vec4(p,.99999,1.);}`;
PIT=prog(FS,`in vec2 vU;out vec4 o;uniform sampler2D uN;
vec2 h2(vec2 p,float m){p=mod(p,m);vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)+m*.013);q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float vor(vec2 x,float m){vec2 n=floor(x),f=fract(x),mg=vec2(0.),mr=vec2(0.);float md=8.;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 g=vec2(i,j),r=g+h2(n+g,m)-f;float d=dot(r,r);if(d<md){md=d;mr=r;mg=g;}}md=8.;for(int j=-2;j<3;j++)for(int i=-2;i<3;i++){vec2 g=mg+vec2(i,j),r=g+h2(n+g,m)-f;if(dot(mr-r,mr-r)>1e-5)md=min(md,dot(.5*(mr+r),normalize(r-mr)));}return md;}
void main(){vec4 a=texture(uN,vU),b=texture(uN,vU*3.);vec2 w=(vec2(a.r,texture(uN,vU+.37).r)-.5)*.10+(vec2(b.r,texture(uN,vU*3.+.21).r)-.5)*.022;
 float A=vor((vU+w)*4.,4.)/4.,B=vor((vU+w*1.3+.5)*7.,7.)/7.,F=vor((vU+w*.8)*19.,19.)/19.;float m1=smoothstep(.52,.40,texture(uN,vU*2.+.1).r),m2=smoothstep(.56,.42,texture(uN,vU*2.+.6).r);
 float R=min(A,B+m1*.05);
 float bb=0.;for(int k=0;k<2;k++){float m=k==0?17.:34.;vec2 x=vU*m+float(k)*.5,n=floor(x),f=fract(x);for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 g=vec2(i,j),h=h2(n+g,m),h1=h2(n+g+7.,m);float r=(.10+.34*h1.x*h1.x)*step(.45,h1.y+.5*(texture(uN,(n+g)/m).r-.5)*2.);float d=length(g+h-f);bb=max(bb,r>.11?.5+(r-d)*1.1:0.);}}
 o=vec4(clamp(R*14.,0.,1.),clamp((F+m2*.03)*32.,0.,1.),clamp(bb,0.,1.),a.r*.5+b.r*.3+texture(uN,vU*8.).r*.2);}`);
PIB_=prog(FS,`in vec2 vU;out vec4 o;uniform mat4 uCW;uniform vec2 uTan;${ICL}
void main(){vec3 D=normalize(mat3(uCW)*vec3((vU*2.-1.)*uTan,-1.)),C=uCam;
 if(C.y<0.){vec3 c=deep(C,D);if(D.y>.02){float t=-C.y/D.y;vec2 u=(C+D*t).xz;vec4 q=texture(uI,u*.05);c+=vec3(.10,.42,.48)*(.10+.5*pow(1.-q.r,5.)+.25*q.a*q.a)*exp(-t*.075)*smoothstep(.02,.3,D.y)*(1.+uAur*.5);}o=vec4(c,1./(1.+.1*60.));return;}
 if(D.y>-.0004){o=vec4(sky(D,26),0.);return;}
 float t=C.y/-D.y;vec3 P=C+D*t;float far=exp(-t*.011),near=smoothstep(26.,4.,t);
 vec4 a=texture(uN,P.xz*.011),b=texture(uN,P.xz*.065+.3),e=texture(uN,P.xz*.71);
 float sn=smoothstep(.56,.69,a.r*.62+b.r*.38+(e.r-.5)*.10*near-.12*smoothstep(26.,4.,length(P.xz-vec2(3.,8.))));
 vec3 N=normalize(vec3((b.r-.5)*.05+(e.r-.5)*.022*near,1.,(texture(uN,P.zx*.065+.8).r-.5)*.05+(e.b-.5)*.012*near));
 vec3 R=refract(D,vec3(0,1,0),.76),c=deep(P-vec3(0,.01,0),R)*.55+ice(P,R,0);
 vec3 RR=reflect(D,N);RR.y=abs(RR.y);float fr=.035+.965*pow(1.-max(dot(-D,N),0.),5.);c=c*(1.-fr)+sky(RR,10)*fr;
 // снежные наносы: свет сияния и луны, искры
 vec3 sc=vec3(.105,.150,.205)*(.62+.55*b.r+.25*e.b)*(1.+1.6*max(dot(N,ML),0.)-.4)+vec3(.012,.120,.075)*uAur*(.5+a.r);sc+=vec3(.6,.8,1.)*step(.985,texture(uN,P.xz*1.9).b)*near*smoothstep(2.5,6.,t)*.35;sc+=uHc*uPls*.05*exp(-length(P.xz-uHt.xz)*.05);
 c=mix(c,sc,sn);
 // позёмка бежит по льду
 float pz=smoothstep(.50,.86,texture(uN,vec2(P.x*.055+P.z*.02-uTime*.32,P.z*.24-P.x*.05)).r*.6+texture(uN,vec2(P.x*.16-uTime*.62,P.z*.55)).r*.5);c=mix(c,vec3(.17,.235,.30)+vec3(.0,.05,.03)*uAur,pz*(.55+.45*uStm)*smoothstep(1.,9.,t));
 // красный огонь вышки лежит на льду
 {vec3 L=uRd-vec3(P.x,0.,P.z);vec3 H=normalize(normalize(L)-D);c+=vec3(1.9,.10,.04)*uRd.z*0.;}
 c=mix(skyc(normalize(vec3(D.x,.012,D.z)))+vec3(.0,.03,.02)*uAur,c,far);o=vec4(c,1./(1.+.1*t));}`);
PIM=prog(`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aC;layout(location=3)in vec3 aM;layout(location=5)in vec4 i0;layout(location=6)in vec4 i1;layout(location=7)in vec4 i2;layout(location=8)in vec4 i3;uniform mat4 uVP;uniform float uMir;out vec3 vP,vN,vC,vM,vL;out vec4 vT;flat out float vMt;
void main(){vMt=aM.x;vec3 p=aP.x*i0.xyz+aP.y*i1.xyz+aP.z*i2.xyz+i3.xyz;vP=p;vL=aP;vN=aN.x*i0.xyz+aN.y*i1.xyz+aN.z*i2.xyz;vC=aC;vM=aM;vT=vec4(i0.w,i1.w,i2.w,i3.w);if(uMir>.5)p.y=-p.y;gl_Position=uVP*vec4(p,1.);}`,
`in vec3 vP,vN,vC,vM,vL;in vec4 vT;flat in float vMt;out vec4 o;uniform float uMir,uSnw,uLm;uniform sampler2D uSg;${ICL}
vec3 bmp(vec3 P,vec3 N,float h,float k){vec3 dx=dFdx(P),dy=dFdy(P),a=cross(dy,N),b=cross(N,dx);float e=dot(dx,a);if(abs(e)<1e-14)return N;vec3 g=sign(e)*(dFdx(h)*a+dFdy(h)*b);return normalize(abs(e)*N-g*k);}
void main(){if(uCam.y>0.&&vP.y<-.02)discard;if(uMir>.5&&vP.y<0.)discard;vec3 C=uCam,V=normalize(C-vP),N=normalize(vN);if(dot(N,V)<0.&&vMt<2.5)N=-N;float d=length(C-vP),wet=smoothstep(.6,-1.2,vP.y);int m=int(vMt+.5);
 if(m==0&&vP.y<.02+.16*texture(uN,vP.xz*.23).r*texture(uN,vP.xz*.9).r*1.6)discard;vec3 al=vC*vT.rgb,em=vec3(0.);vec3 w=pow(abs(N),vec3(4.));w/=w.x+w.y+w.z;float g=texture(uN,vP.yz*.31).r*w.x+texture(uN,vP.xz*.31).r*w.y+texture(uN,vP.xy*.31).r*w.z,g2=texture(uN,vP.yz*1.7).b*w.x+texture(uN,vP.xz*1.7).b*w.y+texture(uN,vP.xy*1.7).b*w.z;
 vec3 c;vec3 red=vec3(3.4,.16,.05)*uRd.z;
 if(m==17){ // Сердце: тёмный лёд, свет идёт изнутри к остриям и ловится гранями
  vec4 q=texture(uI,vP.yz*.055)*w.x+texture(uI,vP.xz*.055)*w.y+texture(uI,vP.xy*.055)*w.z;float r=length(vP-uHt)/${HHR.toFixed(1)},f=pow(1.-abs(dot(N,V)),2.2);float in_=exp(-r*1.75)*2.4,fc=fract(sin(dot(floor(N*9.+.5),vec3(12.9,78.2,37.7)))*437.5);
  float cr=smoothstep(.10,0.,q.r)+.4*smoothstep(.12,0.,q.g);c=vec3(.004,.014,.022)*(.6+.8*g)+vec3(.02,.11,.15)*f*exp(vP.y*.028);vec3 tc=mix(uHc,vec3(.10,.30,1.25),smoothstep(.35,1.05,r));c+=tc*uPls*(in_*(.05+.36*fc*fc+.16*g)+cr*(.42*in_+.05)+f*(.10+.32*in_));c+=vec3(1.,.90,1.)*uPls*uPls*exp(-r*4.6)*1.2;float bb=length(cross(uHt-C,-V))/${HHR.toFixed(1)};c+=mix(uHc,vec3(1.,.86,1.),exp(-bb*bb*40.))*uPls*exp(-bb*bb*13.)*(.35+.65*g);}
 else if(m==3){ // глыбы льда
  vec4 q=texture(uI,vP.yz*.21)*w.x+texture(uI,vP.xz*.21)*w.y+texture(uI,vP.xy*.21)*w.z;float cr=smoothstep(.16,0.,q.r)+.35*smoothstep(.14,0.,q.g);N=bmp(vP,N,g*.05+q.r*.03,.9);float nv=max(dot(N,V),0.),f=pow(1.-nv,4.),th=max(dot(-V,ML)*.5+.5,0.);
  c=mix(vec3(.006,.050,.075),vec3(.035,.185,.225),g*.7+.3*nv)*(.55+.9*th*th)+vec3(.05,.20,.22)*cr*.40+vec3(.004,.075,.050)*uAur*(.4+.6*N.y);vec3 R=reflect(-V,N);R.y=abs(R.y);c=c*(1.-f*.7)+(skyc(R)+aur(R,5))*(.05+f*.8);c+=vec3(.55,.70,.85)*pow(max(dot(normalize(V+ML),N),0.),48.)*.55;
  float s=smoothstep(.42,.72,normalize(vN).y+(g-.5)*.55);c=mix(c,vec3(.135,.185,.245)*(.7+.6*g2)*(.55+.75*max(dot(N,ML),0.))+vec3(.01,.10,.065)*uAur,s);}
 else{float ro=.6;if(m==7){al=texture(uSg,vM.yz).rgb*.9;}else if(m==5){em=al*2.2*vT.w;al*=.1;}else if(m==2)ro=.35;al*=.65+.7*g*(.6+.8*g2);
  // иней и снег на железе
  float s=smoothstep(.30,.70,normalize(vN).y+(g-.5)*.8)*uSnw*(1.-wet),fr=smoothstep(.55,.75,g*.6+g2*.4)*uSnw*.6;if(m==5)s=fr=0.;al=mix(al,vec3(.42,.52,.62),max(s,fr*.7));
  vec3 A=mix(vec3(.030,.048,.070),vec3(.060,.105,.140)+vec3(.01,.10,.065)*uAur,N.y*.5+.5);c=al*(A+vec3(.32,.42,.58)*max(dot(N,ML),0.));vec3 H=normalize(V+ML);c+=vec3(.4,.52,.7)*pow(max(dot(N,H),0.),mix(60.,14.,ro))*(1.-ro)*.9*(1.-s);
  // рабочая лампа у основания и красный огонь наверху
  {vec3 L=vec3(1.9,3.4,3.1)-vP;float q=dot(L,L);c+=al*vec3(2.1,1.62,1.02)*max(dot(N,normalize(L))*.8+.2,0.)/(1.+q*.22);}{vec3 L=vec3(uRd.x,uRd.y,0.)-vP;float q=dot(L,L);c+=al*red*(max(dot(N,normalize(L)),0.)*.8+.2)/(1.+q*.10);}
  c=mix(c,al*(vec3(.035,.17,.22)*exp(vP.y*.075)*(N.y*.4+.6)+hl(vP)*(.35+.65*max(dot(N,normalize(uHt-vP)),0.))*2.2),wet)+em;if(uCam.y<0.)for(int i=0;i<5;i++){vec3 L=vec3(.42,-4.-6.*float(i),.25)-vP;float q=dot(L,L);c+=al*vec3(1.,.82,.42)*uLm*(max(dot(N,normalize(L)),0.)*.6+.4)*1.5/(.35+q);}}
 if(uCam.y>0.){vec3 D=-V;float f=exp(-d*(.0065+uStm*.05));c=mix(skyc(normalize(vec3(D.x,max(D.y,.02),D.z)))*1.15+vec3(.0,.03,.02)*uAur,c,f);}
 else{vec3 ab=exp(-d*vec3(.052,.026,.021));if(m==17)ab=mix(ab,vec3(1.),.45);c=c*ab+deep(C,-V)*(1.-ab.g);}
 if(uMir>.5){vec3 D=normalize(vec3(vP.x,-vP.y,vP.z)-C);float t=-C.y/D.y;vec2 u=(C+D*t).xz;float sn=smoothstep(.56,.69,texture(uN,u*.011).r*.62+texture(uN,u*.065+.3).r*.38);float fr=.05+.95*pow(1.-max(-D.y,0.),5.);o=vec4(c,1.)*fr*(1.-sn)*.7;return;}
 o=vec4(min(c,vec3(40.)),1./(1.+.1*d));}`);
// слои льда между камерой и тем, что внизу
PIO=prog(FS,`in vec2 vU;out vec4 o;uniform mat4 uCW;uniform vec2 uTan;${ICL}void main(){vec3 D=normalize(mat3(uCW)*vec3((vU*2.-1.)*uTan,-1.));o=vec4(ice(uCam,D,3),0.);}`);
// метель: вихри по экрану и летящие штрихи
PIS=prog(FS,`in vec2 vU;out vec4 o;uniform float uTime,uStm,uAsp,uYw,uFl;uniform sampler2D uN;
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){vec2 p=(vU-.5)*vec2(uAsp,1.);float a=0.;vec3 c=vec3(.50,.60,.70);
 float f=texture(uN,vec2(p.x*.16+uYw*.5-uTime*.40,p.y*.50+uTime*.05)).r*.55+texture(uN,vec2(p.x*.40+uYw-uTime*.85,p.y*1.15+uTime*.16)).r*.45;float s1=clamp(uStm,0.,1.);a=clamp(s1*.95*smoothstep(.40-.40*s1,.95-.30*s1,f+.10*s1)*(1.15-.55*vU.y),0.,1.);a=max(a,smoothstep(.72,1.,s1));
 float k=0.;for(int i=0;i<5;i++){float z=3.2+float(i)*2.6,sp=1.9+.5*float(i);vec2 q=p;q=mat2(.978,.208,-.208,.978)*q;q=vec2(q.x*z*.42+uYw*z-uTime*sp*1.7,q.y*z+uTime*.35+float(i)*3.1);q.y+=sin(q.x*.8+float(i))*.12;vec2 g=floor(q),e=fract(q)-.5;float r=h1(g+float(i)*17.);vec2 o_=vec2(h1(g+3.1),h1(g+7.7))-.5;e-=o_*vec2(.5,.8);float w=.020+.035*r;k+=smoothstep(w,0.,abs(e.y))*smoothstep(.30,.0,abs(e.x))*step(.42,r)*(.30+.7*r)*(1.-float(i)*.12);}
 k*=(.13+.50*s1)*step(.001,uStm);vec3 q=c*a+vec3(.72,.82,.92)*k*(1.-a)+vec3(.62,.80,.90)*uFl;o=vec4(q,clamp(a+k*.7+uFl*.8,0.,1.));}`)}
// ── модели ледяной сцены ──
const HTW=mmm(mT(0,-.4,0),mRz(-.055),mRx(.03)),HTH=23;// вышка чуть просела
function derrickGeo(){const g=new Geo(),R=rngOf(12),st=hex('#8f979d'),rd=hex('#a5301d'),dk=hex('#2a2f34');g.push(HTW);
 const r=t=>lerp(2.55,.62,Math.pow(t,.92)),LV=9,y=i=>HTH*i/LV,cn=[[-1,-1],[1,-1],[1,1],[-1,1]];
 for(const[a,b]of cn)for(let i=0;i<LV;i++)g.cyl([a*r(i/LV),y(i),b*r(i/LV)],[a*r((i+1)/LV),y(i+1),b*r((i+1)/LV)],.115-.05*i/LV,.110-.05*i/LV,8,i%3===2?rd:st,M.metal,false);
 for(let i=0;i<LV;i++)for(let q=0;q<4;q++){const[a,b]=cn[q],[c,d]=cn[(q+1)%4],r0=r(i/LV),r1=r((i+1)/LV),k=i%3===2?rd:st;if(i===0&&q===2)continue;g.cyl([a*r0,y(i),b*r0],[c*r1,y(i+1),d*r1],.042,.042,6,k,M.metal,false);if(!(i===4&&q===1))g.cyl([c*r0,y(i),d*r0],[a*r1,y(i+1),b*r1],.042,.042,6,k,M.metal,false);g.cyl([a*r1,y(i+1),b*r1],[c*r1,y(i+1),d*r1],.052,.052,6,k,M.metal,false)}
 // пол, ограждение, лебёдка, блок наверху, лестница
 g.box(0,2.0,0,6.6,.20,6.2,dk,M.metal);for(const[a,b]of[[-3.1,-2.9],[3.1,-2.9],[3.1,2.9],[-3.1,2.9]])g.cyl([a,-.6,b],[a,2,b],.13,.13,8,st,M.metal);for(const[p,q]of[[[-3.2,-3],[3.2,-3]],[[3.2,-3],[3.2,3]],[[-3.2,3],[-3.2,-3]],[[-3.2,3],[-.9,3]]]){for(const h of[2.65,3.1])g.cyl([p[0],h,p[1]],[q[0],h,q[1]],.028,.028,5,hex('#6f7f3c'),M.metal,false);const n=5;for(let i=0;i<=n;i++){const x=lerp(p[0],q[0],i/n),z=lerp(p[1],q[1],i/n);g.cyl([x,2.05,z],[x,3.12,z],.028,.028,5,hex('#6f7f3c'),M.metal,false)}}
 g.box(-1.5,2.75,-1.6,1.5,1.2,1.1,dk,M.metal);g.cyl([-2.1,2.9,-.9],[-.9,2.9,-.9],.42,.42,18,st,M.metal);g.box(0,HTH,0,1.9,.22,1.9,dk,M.metal);g.cyl([-.5,HTH+.35,0],[.5,HTH+.35,0],.40,.40,18,st,M.metal);for(const s of[-.12,.12])g.cyl([s,HTH+.2,0],[s*1.4,9.2,0],.016,.016,4,dk,M.metal,false);g.box(0,8.7,0,.62,1.1,.42,rd,M.metal);g.cyl([0,8.2,0],[0,7.6,0],.09,.05,8,st,M.metal);
 for(let i=0;i<34;i++)g.cyl([2.62-.050*i,2.1+i*.58,2.75-.056*i-.1],[2.18-.050*i,2.1+i*.58,2.75-.056*i-.1],.020,.020,4,st,M.metal,false);
 g.cyl([0,HTH,0],[0,HTH+3.1,0],.035,.02,6,st,M.metal);g.cyl([1.0,3.0,2.55],[1.9,3.6,3.05],.03,.03,6,dk,M.metal);
 // щит компании
 g.box(0,5.35,2.22,3.0,1.10,.08,CO.g,M.metal);decal(g,[-.0,5.35,2.27],[0,0,1],[1,0,0],2.8,.53,'co');
 // колонна уходит в скважину
 g.cyl([0,8.0,0],[0,-1.5,0],.155,.155,12,mul(st,.8),M.metal);for(let i=0;i<4;i++)g.cyl([0,1.4+i*1.9,0],[0,1.75+i*1.9,0],.21,.21,12,mul(st,.6),M.metal);
 // растяжки
 for(const[a,b]of[[13,10],[-14,8],[-12,-12],[12,-13]])g.cyl([Math.sign(a)*.7,HTH*.86,Math.sign(b)*.7],[a,.3,b],.022,.022,4,dk,M.metal,false);g.pop();
 // бытовка и бочки, наполовину в снегу
 boxCar(g,-8.6,-.55,-5.4,.34,CO.w);g.push(mT(-8.6,-.55,-5.4));g.pop();for(const[x,z,t]of[[4.6,-3.7,0],[5.4,-3.2,.1],[4.9,-2.8,1.45]])g.push(mmm(mT(x,.1,z),mRx(t))).cyl([0,-.4,0],[0,.55,0],.30,.30,16,t>1?rd:CO.w,M.metal).pop();return g}
function lampGeo(){const g=new Geo();g.blob([0,0,0],.22,2,1,()=>[1,.10,.04],M.glow,0);return g}
function driftGeo(){const g=new Geo(),R=rngOf(5),w=[.60,.68,.78];const put_=(x,z,r,h,a)=>{const n=26,m=9,k=g.n,hh=(u,v)=>h*Math.pow(Math.max(0,1-u*u-v*v),1.5)*(.75+.5*vn(x+u*2.2,z+v*2.2,3)),P_=(u,v)=>{const p=[u*r*1.7,hh(u,v)-.03,v*r],c=Math.cos(a),s=Math.sin(a);return[x+p[0]*c+p[2]*s,p[1],z-p[0]*s+p[2]*c]};for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const t=i/n*TAU,q=j/m,u=Math.cos(t)*q,v=Math.sin(t)*q,e=.03,p=P_(u,v),nn=cross(sub(P_(u,v+e),P_(u,v-e)),sub(P_(u+e,v),P_(u-e,v)));g.vt(p,nn[1]<0?mul(nn,-1):nn,w,M.matte)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a0=k+j*(n+1)+i,b=a0+n+1;g.i.push(a0,b,b+1,a0,b+1,a0+1)}};
 put_(-8.9,-3.6,3.4,1.25,.3);put_(-11.6,-6.4,2.6,1.5,.8);put_(-5.6,-6.9,2.4,.9,.1);put_(-3.2,2.6,1.7,.75,.5);put_(3.1,-3.1,2.4,.95,.2);put_(5.2,-3.0,1.8,.62,.4);put_(-2.6,-3.2,2.2,.85,.7);for(let i=0;i<26;i++){const a=R()*TAU,r=15+R()*46;put_(Math.cos(a)*r,Math.sin(a)*r,1.6+R()*3.4,.25+R()*.65,.35+R()*.3)}return g}
// торосы: битые плиты, вздыбленные гряды
function slab_(g,p,rot,w,l,t,R){const n=5+(R()*3|0),P=[...Array(n)].map((_,i)=>{const a=(i+.15+R()*.7)/n*TAU,q=.72+R()*.42;return[Math.cos(a)*w*q,Math.sin(a)*l*q]});g.push(mmm(mT(...p),rot));const c=[1,1,1],top=P.map(q=>[q[0]*(.86+.1*R()),t/2+(R()-.5)*t*.3,q[1]*(.86+.1*R())]),bot=P.map(q=>[q[0],-t/2,q[1]]),ct=[0,t*.62,0],cb=[0,-t/2,0];for(let i=0;i<n;i++){const j=(i+1)%n;g.tri(top[j],top[i],ct,c,M.crystal);g.tri(bot[i],bot[j],cb,c,M.crystal);g.quad(bot[j],bot[i],top[i],top[j],c,M.crystal)}g.pop()}
function ridgeGeo(){const g=new Geo(),R=rngOf(77),pile=(x,z,s,n,dir)=>{for(let i=0;i<n;i++){const u=(R()-.5)*2,q=1-Math.abs(u),px=x+Math.cos(dir)*u*s*2.3+(R()-.5)*s*.9,pz=z+Math.sin(dir)*u*s*2.3+(R()-.5)*s*.9,k=s*(.30+.62*R()*(.4+q));slab_(g,[px,k*(.10+.42*R()*q),pz],mmm(mRy(R()*TAU),mRx(.35+R()*1.05),mRz((R()-.5)*.9)),k*(.65+.5*R()),k*(.8+.6*R()),k*(.20+.16*R()),R)}};
 // рядом с камерой и дальше к горизонту
 pile(-35,27,1.3,14,.5);pile(-20,13.5,1.1,13,-.2);pile(13,12,1.6,18,1.1);pile(-22,2,2.1,20,1.35);pile(19,-9,2.6,22,.3);pile(-15,-24,3.2,22,-.2);pile(6,-30,3.6,24,.15);pile(36,8,3.4,20,1.2);pile(-40,-12,3.8,22,.9);pile(-44,20,3.0,18,1.3);for(let i=0;i<20;i++){const a=-2.6+i*.27+R()*.2,r=62+R()*60;pile(Math.cos(a)*r,Math.sin(a)*r,3+R()*3.6,9,a+1.57+(R()-.5)*.6)}
 for(let i=0;i<70;i++){const a=R()*TAU,r=8+R()*30,k=.10+R()*R()*.42;slab_(g,[Math.cos(a)*r,k*.2,Math.sin(a)*r],mmm(mRy(R()*TAU),mRx((R()-.5)*1.1)),k,k*1.25,k*.45,R)}return g}
// труба подо льдом: лампы через каждые семь метров, внизу обломана
function pipeGeo(){const g=new Geo(),st=hex('#7f8a92');let p=[0,-1,0];const pt=y=>[Math.sin(y*.05)*.35,y,Math.cos(y*.06)*.3-.3];for(let y=-1;y>-31;y-=1.5){const a=pt(y),b=pt(y-1.5);g.cyl(a,b,.30,.30,14,st,M.metal,false);g.cyl(add(b,[0,.22,0]),add(b,[0,-.22,0]),.40,.40,14,mul(st,.7),M.metal);p=b}for(let i=0;i<7;i++){const a=i/7*TAU,L=.35+.5*h3(i,2,5);g.tri(add(p,[Math.cos(a)*.31,0,Math.sin(a)*.31]),add(p,[Math.cos(a+.9)*.31,0,Math.sin(a+.9)*.31]),add(p,[Math.cos(a+.45)*.55,-L*1.5,Math.sin(a+.45)*.55]),mul(st,1.3),M.metal)}g.tube([[.40,-1,.2],...[...Array(12)].map((_,i)=>add(pt(-3-i*2.3),[.42,0,.22]))],.022,5,CO.r,M.metal);return g}
const HPLM=[...Array(5)].map((_,i)=>{const y=-4-i*6;return[Math.sin(y*.05)*.35+.52,y,Math.cos(y*.06)*.3+.02]});
function pipeLampGeo(){const g=new Geo();for(const p of HPLM){g.push(mmm(mT(...p),mS(1.5)));g.cyl([0,-.16,0],[0,.16,0],.075,.075,10,[1,.93,.55],M.glow);g.cyl([0,.16,0],[0,.24,0],.10,.10,10,CO.r,M.metal);g.cyl([0,-.24,0],[0,-.16,0],.10,.10,10,CO.r,M.metal);g.pop()}return g}
function heart3Geo(){const g=new Geo(),R=rngOf(33),c=[1,1,1],m=17,ray=(d,r,h,tw)=>{g.push(mmm(mAlong(mul(d,HHR*.10),d),mRy(tw)));const n=6,y0=0,y1=h*.60,y2=h,A=[...Array(n)].map((_,i)=>{const a=i/n*TAU,q=r*(.82+.36*R());return[Math.cos(a)*q,Math.sin(a)*q]}),tp=[(R()-.5)*r*.5,y2,(R()-.5)*r*.5];for(let i=0;i<n;i++){const j=(i+1)%n,a=[A[i][0]*.62,y0,A[i][1]*.62],b=[A[j][0]*.62,y0,A[j][1]*.62],a1=[A[i][0],y1*(.86+.2*(i%2)),A[i][1]],b1=[A[j][0],y1*(.86+.2*(j%2)),A[j][1]];g.quad(a,a1,b1,b,c,m);g.tri(a1,tp,b1,c,m)}g.pop()};
 for(let i=0;i<34;i++){const y=1-2*(i+.5)/34,a=i*2.39996,q=Math.sqrt(1-y*y),d=norm([Math.cos(a)*q+(R()-.5)*.25,y+(R()-.5)*.2,Math.sin(a)*q+(R()-.5)*.25]),big=i%4===1;ray(d,HHR*(big?.185:.125)*(.8+.4*R()),HHR*(big?1.02:.66)*(.8+.35*R()),R()*6)}return g}
function needHint(){if(HN)return;const m=(f,n)=>mesh(f,n);hintProgs();HN={tx:hmTex(),map:m(hmGeo(0)),pr:m(propGeo()),nd:m(needleGeo()),dr:m(derrickGeo()),rl:m(lampGeo()),sn:m(driftGeo()),rg:m(ridgeGeo()),pi:m(pipeGeo()),pl:m(pipeLampGeo()),h3:m(heart3Geo())};
 // лист дрожит на ветру, поэтому его вершины обновляются каждый кадр
 gl.bindVertexArray(HN.map.va);HN.mvb=gl.getVertexAttrib(0,gl.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING);gl.bindVertexArray(null);
 const n=1024,t=HN.ice=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,11,gl.RGBA8,n,n);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.viewport(0,0,n,n);gl.disable(gl.DEPTH_TEST);gl.useProgram(PIT.p);setU(PIT,{uN:TN});gl.bindVertexArray(vEmpty);gl.drawArrays(gl.TRIANGLES,0,3);gl.enable(gl.DEPTH_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(f);gl.bindTexture(gl.TEXTURE_2D,t);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameterf(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,4)}
function freeHint(){if(!HN)return;const h=HN;HN=null;for(const k in h)if(h[k]?.va){gl.deleteVertexArray(h[k].va);gl.deleteBuffer(h[k].nb)}gl.deleteTexture(h.tx);gl.deleteTexture(h.ice);for(const p of[PIT,PIB_,PIM,PIO,PIS])gl.deleteProgram(p.p);view.ice=view.map=null}
// карта рисуется обычным шейдером предметов: тот же свет, что у вездехода
function hmDraw(){const J=jMat(),t=view.map.t,g=hmGeo(t);gl.bindBuffer(gl.ARRAY_BUFFER,HN.mvb);gl.bufferSubData(gl.ARRAY_BUFFER,0,new Float32Array(g.v));HN.map.n=HN.pr.n=HN.nd.n=0;push(HN.map,J,1,1,1,1);push(HN.pr,J,1,1,1,1);push(HN.nd,mmm(J,mT(...hmP(...HCP,.0132)),mRy(view.map.a)),1,1,1,1);setU(PO,{uSg:HN.tx});draw(HN.map);setU(PO,{uSg:SIGN});draw(HN.pr);draw(HN.nd)}
// ── кадр во льдах. a: сияние, p: удар Сердца, s: метель, f: осколки у самого объектива ──
function renderIce(dt){const I=view.ice,cam=[view.m[12],view.m[13],view.m[14]],asp=W/HH,VP=mm(persp(view.fov,asp,.08,420),invR(view.m)),ty=Math.tan(view.fov/2),fw=xd(view.m,[0,0,-1]),und=cam[1]<0;T0+=dt;
 const tl=xf(HTW,[0,HTH+3.2,0]),bk=Math.pow(Math.max(0,Math.sin(I.t*2.1+.9)),3),U={uCam:cam,uHt:HHT,uHc:[.62,.34,1.55],uRd:[tl[0],tl[1],bk],uTime:I.t+40,uPls:I.p,uStm:I.s,uAur:I.a,uN:TN,uI:HN.ice,uCW:view.m,uTan:[ty*asp,ty],uVP:VP,uSg:SIGN,uSnw:1,uMir:0,uLm:I.l??1};
 gl.bindFramebuffer(gl.FRAMEBUFFER,FB.ms);gl.viewport(0,0,FB.w,FB.h);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.depthMask(false);gl.useProgram(PIB_.p);setU(PIB_,U);gl.bindVertexArray(vEmpty);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthMask(true);
 const L=und?[HN.pi,HN.pl,HN.h3]:[HN.dr,HN.sn,HN.rg,HN.rl];for(const m of L)m.n=0;if(und){push(HN.pi,I4());push(HN.pl,I4(),1,1,1,I.l??1);const b=1+.035*I.p;push(HN.h3,mmm(mT(...HHT),mRz(.35),mRy(.6),mS(b)))}else{push(HN.dr,I4());push(HN.sn,I4());push(HN.rg,I4());push(HN.rl,mT(...tl),1,1,1,.12+2.6*bk)}
 gl.useProgram(PIM.p);if(!und&&cam[1]<60){gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_COLOR,gl.ZERO,gl.ONE);setU(PIM,{...U,uMir:1});for(const m of[HN.dr,HN.rg,HN.rl])draw(m);gl.disable(gl.BLEND);gl.clear(gl.DEPTH_BUFFER_BIT)}
 setU(PIM,{...U,uMir:0});for(const m of L)draw(m);
 gl.enable(gl.BLEND);gl.depthMask(false);gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(vEmpty);if(und){gl.blendFuncSeparate(gl.ONE,gl.ONE,gl.ZERO,gl.ONE);gl.useProgram(PIO.p);setU(PIO,U);gl.drawArrays(gl.TRIANGLES,0,3);if((I.l??1)>.02){let k=0;for(const p of HPLM){const f=Math.exp(-len(sub(p,cam))*.035)*(I.l??1);pDat.set([...p,1.05,...mul([.34,.27,.13],f),2],k++*8);pDat.set([...p,3.6,...mul([.038,.040,.030],f),2],k++*8)}gl.useProgram(PPart.p);setU(PPart,{uVP:VP,uR:xd(view.m,[1,0,0]),uU:xd(view.m,[0,1,0])});gl.bindBuffer(gl.ARRAY_BUFFER,pBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,pDat,0,k*8);gl.bindVertexArray(pVA);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,k);gl.bindVertexArray(vEmpty)}}
 // ореол красного огня
 if(!und){let k=0;const ri=xd(view.m,[1,0,0]),up=xd(view.m,[0,1,0]);pDat.set([...tl,1.7,...mul([2.4,.12,.03],bk),1.55],k++*8);pDat.set([...xf(HTW,[1.9,3.65,3.05]),1.15,...[1.5,.95,.42],1.35],k++*8);gl.enable(gl.DEPTH_TEST);gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);gl.useProgram(PPart.p);setU(PPart,{uVP:VP,uR:ri,uU:up});gl.bindBuffer(gl.ARRAY_BUFFER,pBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,pDat,0,k*8);gl.bindVertexArray(pVA);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,k);gl.bindVertexArray(vEmpty);gl.disable(gl.DEPTH_TEST)}
 if(I.s>0||I.f>0){gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);gl.useProgram(PIS.p);setU(PIS,{uN:TN,uTime:I.t+3,uStm:und?0:I.s,uAsp:asp,uYw:Math.atan2(fw[0],-fw[2])*1.6,uFl:I.f||0});gl.drawArrays(gl.TRIANGLES,0,3)}
 gl.depthMask(true);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);LENS.sun=null;const nt=DAY.nt;DAY.nt=0;post();DAY.nt=nt}
// ── планы ──
const HKEY=[[-1,[-37,2.6,50],[-8,8.6,2],50],[0,[-32,2.5,44],[-6,8.6,1],50],[2.5,[-19.5,2.6,30.5],[-3,8.0,0],50],[4.6,[-7.2,3.3,18],[-.2,3.6,1],52],[5.8,[-1.2,4.1,11.4],[1.6,-1.0,4.6],55],[7.05,[2.2,2.1,6.2],[2.7,-5,3.3],58],[7.6,[2.7,-.1,5.0],[2.6,-9.5,2.5],62],[9.0,[4.7,-9.5,9.4],[1.6,-27,1.2],58],[12.2,[8.6,-19,17],[.4,-45,0],54],[13.4,[9.6,-21,18.6],[.2,-46,0],53]];
const hkAt=t=>{let i=1;while(i<HKEY.length-3&&t>HKEY[i+1][0])i++;const a=HKEY[i-1],b=HKEY[i],c=HKEY[i+1],d=HKEY[i+2],u=clamp((t-b[0])/(c[0]-b[0])),h=c[0]-b[0],H_=(p0,p1,p2,p3)=>{const m1=(p2-p0)/(c[0]-a[0])*h,m2=(p3-p1)/(d[0]-b[0])*h,q=u*u,w=q*u;return(2*w-3*q+1)*p1+(w-2*q+u)*m1+(-2*w+3*q)*p2+(w-q)*m2},V=k=>[0,1,2].map(j=>H_(a[k][j],b[k][j],c[k][j],d[k][j]));return{e:V(1),l:V(2),f:H_(a[3],b[3],c[3],d[3])}};
const HBT=[[6.05,.85],[8.75,.95],[11.35,1.55]],hPls=t=>{let p=t>8.7?.05:0;for(const[b,a]of HBT){const u=t-b;if(u>0)p+=a*(1-Math.exp(-u*16))*Math.exp(-u*1.7)+a*.42*(u>.26?(1-Math.exp(-(u-.26)*18))*Math.exp(-(u-.26)*3.2):0)}return p};
// звук: вьюга, треск льда, гул под водой
function hWind(v,d,f0=380,q=.8,at=1.2){const c=AU.c;if(!c)return;const t=c.currentTime,s=c.createBufferSource(),b=c.createBiquadFilter(),b2=c.createBiquadFilter(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain(),w=c.createGain();s.buffer=AU.n;s.loop=true;b.type='bandpass';b.frequency.value=f0;b.Q.value=q;b2.type='bandpass';b2.frequency.value=f0*2.3;b2.Q.value=7;l.frequency.value=.31;lg.gain.value=f0*.42;l.connect(lg);lg.connect(b.frequency);lg.connect(b2.frequency);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.setValueAtTime(v,t+Math.max(at,d-1.1));g.gain.linearRampToValueAtTime(.0001,t+d);const k=c.createGain();k.gain.value=.30;s.connect(b);s.connect(b2);b2.connect(k);b.connect(g);k.connect(g);g.connect(AU.m);w.gain.value=.35;g.connect(w);w.connect(AU.rv);s.start(t);l.start(t);s.stop(t+d+.1);l.stop(t+d+.1)}
// стук, который слышно и из динамика телефона: к низу добавлен глухой удар по дереву
const hBeat=v=>{AU.beat(v);for(const[t,k]of[[0,1],[.24,.7]]){AU.tone(188,.20*v*k,.15,'triangle',t,.7,88,.002);AU.noise(330,1.1,.42*v*k,.10,'bandpass',t,.6)}};
const hCrack=(v=1,at=0)=>{if(v>1)for(let i=0;i<16;i++)AU.tone(1900+3600*h3(i,2,9),.020*v,.10+.25*h3(i,4,9),'sine',at+.02+i*.031+h3(i,6,9)*.05,1);AU.tone(4200,.050*v,.42,'sine',at,1.2,170,.001);AU.tone(2600,.035*v,.30,'triangle',at+.05,1.1,120,.001);AU.noise(3800,1.2,.22*v,.05,'bandpass',at,.8);for(let i=0;i<5;i++)AU.noise(2200+i*700,2,.12*v*(1-i*.15),.035,'bandpass',at+.03+i*.047+(i%2)*.02,.7)};
const iceShot=(o,T0_,on)=>({pre:1,fi:0,fo:0,hh:.42,ga:[.90,1.0,1.10],gb:[1.02,1,1.0],fov:50,...o,on(q){on?.(q);q.e0=0},fr(q,t){const T=T0_+t,k=hkAt(T),s=T<1.35?lerp(1.2,.30,sstep(.1,1.35,T)):lerp(.30,.10,sstep(1.35,3,T));view.fov=k.f*Math.PI/180;view.m=lookAt(k.e,k.l);const p=hPls(T);view.ice={t:T,p,s:s*(T>6.6?1-sstep(6.6,7.4,T):1),a:.95-.3*sstep(5,7,T),f:T>7.56?Math.exp(-(T-7.56)*13)*1.05:sstep(7.44,7.56,T)*1.05,l:T<11.42?1:T<11.9?(Math.sin(T*61)>.1?.7:.05):0};q.ex=(o.ex||1)*(1+(1-sstep(0,.9,T))*2.6);q.ap=T<6.8?.24:0;q.foc=lerp(34,9,sstep(2.5,5.2,T));q.zb=T>7.3&&T<8.2?.045*Math.sin((T-7.3)/.9*Math.PI):.004;
  while(q.e0<HBT.length&&T>=HBT[q.e0][0]){const[b,a]=HBT[q.e0++];if(T-b<.2){hBeat(.55+a*.55);AU.boom(.35+.45*a);if(a>.9)P.shake=.5+a*.6;if(a<.9)hCrack(.7,.35)}}}});
const HINT=()=>[
 {pre:1,cap:'Старший забыл на капоте карту.',capAt:.5,d:4.6,fov:33,tod:.832,ap:.62,hh:.35,ga:[.95,1,1.06],gb:[1.08,1,.88],on(q){AU.pad([38,45,50,53],.050,9.6);hWind(.085,10,300,.6);AU.paper()},fr(q,t){const k=t/q.d,e=k*k*(3-2*k)*.5+k*.5;view.map={t,a:HMAP.a+.03*Math.sin(t*2.3),l:HLT()};const E=jM(...mix3([1.85,2.06,3.20],[.86,2.10,2.52],e)),L=jM(...mix3([.02,1.38,1.30],[.06,1.34,1.38],e));view.m=lookAt(E,L);q.foc=len(sub(E,L))}},
 {pre:1,cap:'Девять точек. Две перечёркнуты.',capAt:.4,d:5.6,fov:30,tod:.832,ap:1.5,fi:.15,fo:0,hh:.22,ga:[.96,1,1.05],gb:[1.08,1,.90],on(q){q.n=0;q.k=-9},fr(q,t){const u=clamp(t/q.d),e=u*u*u*(u*(u*6-15)+10)*.86+u*.14,B=[[.35,.9],[1.05,.45],[2.55,.9],[3.25,.45],[4.55,1]];while(q.n<B.length&&t>=B[q.n][0]){hBeat(B[q.n][1]);q.k=t;q.n++}
   const w=t-q.k,A=[[.412,.862],[.445,.74],[.565,.46],[.588,.285],[.586,.232]],a=crm(A.map(v=>[...v,0]),e),z=sstep(.80,1,u);view.map={t:t+4.6,a:HMAP.a+.03*Math.sin(t*2.3)+.55*Math.exp(-w*3.4)*Math.sin(w*19),g:lerp(.62,.50,e),r:1.9,far:3};view.map.l=HLT();
   const hgt=lerp(lerp(.315,.165,sstep(0,.72,u)),.105,z),bk=lerp(lerp(.32,.17,e),.07,z);const E=jM(...hmP(a[0]+lerp(.055,.0,e),a[1]+bk/HMAP.h,hgt)),L=jM(...hmP(a[0],a[1],.004));view.m=lookAt(E,L);q.foc=len(sub(E,L));const bn=Math.pow(sstep(.84,1,u),2);q.ex=1+15*bn;q.gb=[lerp(1.08,1.02,bn),1,lerp(.90,1.06,bn)]}},
 iceShot({cap:'Следующая далеко на севере.',capAt:1.5,d:4.9},0,()=>{hWind(.62,8.4,430,.8,.05);AU.noise(700,.7,.42,1.6,'bandpass',0,.5,240);AU.pad([26,38,45,52],.05,8)}),
 iceShot({d:2.66},4.9,()=>{AU.rise(2.6,.16,140,2600)}),
 iceShot({cap:'Третье ещё спит.',capAt:2.0,d:4.62,ga:[.92,1,1.12]},7.56,()=>{AU.boom(1.2);hCrack(1.4);AU.noise(900,.7,.55,1.1,'lowpass',0,.7,90);AU.pad([26,33,38],.085,5.4);hWind(.10,5,95,.7,.1)}),
 {pre:1,d:3.7,dark:1,fi:0,fov:50,cs:'t',cap:'<em style="letter-spacing:.32em;text-transform:uppercase">Глава третья</em><b style="font-size:clamp(30px,13.5cqh,120px);letter-spacing:.01em">ПОДО ЛЬДОМ</b>',on(){view.dim=0;AU.hit(1.1);AU.pad([26,38,45,50,57],.06,3.7);hCrack(.6,1.5)},fr(){}}];
// фонарь у угла листа и слабый отсвет неба
const HLT=()=>[[jM(...hmP(.12,.13,.17)),view.map?.r||3.4,mul(mul([3.5,2.05,.95],view.map?.g||1),.96+.04*Math.sin(T0*11)+.03*Math.sin(T0*23))],[jM(.9,2.6,2.6),4.5,[.16,.22,.36]]];
