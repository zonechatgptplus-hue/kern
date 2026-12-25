// ───────── рука: рукоять вдоль оси Y, глаз игрока со стороны +Z ─────────
// d — куда уходит предплечье, ps — поворот кулака вокруг рукояти
function handGeo(d,ps=.55,hr=.0185){d=norm(d);const g=new Geo(),PL=(r,a,y)=>[Math.cos(a)*r,y,Math.sin(a)*r],rad=v=>v*Math.PI/180,cs=Math.cos(ps),sn=Math.sin(ps),rot=p=>[p[0]*cs+p[2]*sn,p[1],-p[0]*sn+p[2]*cs];
 const w=hr-.0185,Fg=[[.0315,.0101,1],[.0115,.0106,1.06],[-.0085,.0102,1],[-.0275,.0090,.88]].map(([y,r,k],i)=>{const R0=hr+r+.0005,m=PL(.0385+w,rad(-16),y*1.04),p=PL(R0+.0055,rad(-16-74*k),y+.0005),e=PL(R0+.0018,rad(-16-74*k-52*k),y-.0002),t=PL(R0,rad(-16-74*k-52*k-50*k),y-.0012);return{r,P:[m,p,e,t].map(rot),i}});
 const Wr=rot([.041+w,-.014,.032]),Tb=[[.034+w,-.004,.034],[.019,.021,.0385+w],[-.009,.0385,.0375+w],[-.0315-w,.0425,.0215]].map(rot),mid=(a,b,t)=>mix3(a,b,t),C2=(q,a,b,r0,r1)=>{const ba=sub(b,a),pa=sub(q,a),h=clamp(dot(pa,ba)/dot(ba,ba));return len(sub(pa,mul(ba,h)))-lerp(r0,r1,h)};
 // голая кожа: пальцы от середины первой фаланги и большой палец
 const skin=q=>{let D=9,o=0;for(const f of Fg){const[m,p,e,t]=f.P,r=f.r;let a=C2(q,mid(m,p,.45),p,r*1.0,r*1.0);a=smin(a,C2(q,p,e,r*1.0,r*.93),.0055);a=smin(a,C2(q,e,t,r*.93,r*.80),.0055);if(a<D){D=a;o=f.i}}let a=C2(q,mid(Tb[1],Tb[2],.30),Tb[2],.0124,.0116);a=smin(a,C2(q,Tb[2],Tb[3],.0116,.0092),.006);if(a<D){D=a;o=4}return[D,o]};
 // перчатка без пальцев: ладонь, костяшки, манжета
 const hy=rot([.030+w,-.034,.004]),glove=q=>{let D=9;for(const f of Fg){const[m,p]=f.P,r=f.r;let a=C2(q,m,mid(m,p,.52),r*1.12,r*1.05);a=smin(a,len(sub(q,add(m,rot([.0015,0,-.0015]))))-r*1.20,.004);D=smin(D,a,.0022)}for(const f of Fg)D=smin(D,C2(q,add(Wr,[0,f.P[0][1]*.45+.006,0]),f.P[0],.0155,.0118),.010);
  D=smin(D,C2(q,Wr,hy,.0165,.0135),.010);D=smin(D,C2(q,Tb[0],Tb[1],.0170,.0142),.012);D=smin(D,C2(q,Tb[1],mid(Tb[1],Tb[2],.36),.0142,.0130),.006);D=smin(D,C2(q,Wr,add(Wr,mul(d,.052)),.0225,.0235),.014);return D-.0013};
 const fn=(x,y,z)=>{const q=[x,y,z];let v=Math.min(skin(q)[0],glove(q));return-Math.max(v,hr-Math.hypot(x,z)-.0006)};
 const nail=[...Fg.map(f=>{const[, ,e,t]=f.P,c=mid(e,t,.80),o=norm([c[0],0,c[2]]);return{c:add(c,mul(o,f.r*.90)),r:f.r*.66,o}}),(()=>{const c=mid(Tb[2],Tb[3],.76),a=norm(sub(Tb[3],Tb[2])),o0=norm([c[0],0,c[2]]),o=norm(sub(o0,mul(a,dot(o0,a))));return{c:add(c,mul(o,.0098)),r:.0076,o}})()];
 const sk=hex('#b07450'),sr=hex('#944f35'),nl=hex('#cf9c84'),lt=hex('#6b452a'),ld=hex('#3f2818');
 const mn=[9,9,9],mx=[-9,-9,-9];for(const p of[...Fg.flatMap(f=>f.P),...Tb,Wr,add(Wr,mul(d,.056))])for(let k=0;k<3;k++){mn[k]=Math.min(mn[k],p[k]-.030);mx[k]=Math.max(mx[k],p[k]+.030)}
 g.addNets(nets(fn,mn,mx,.0033),M.skin,p=>{const[s,o]=skin(p),gl=glove(p);if(gl<s-.0002){const e=vn(p[0]*90,p[1]*90,p[2]*90),k=.80+.35*e,hem=s-gl<.0012?1:0;return[...mul(hem?ld:mix3(lt,ld,clamp(e*.7)),k),M.cloth]}
  for(const n of nail)if(len(sub(p,n.c))<n.r&&dot(sub(p,n.c),n.o)>-.0035)return[...nl,M.skin];let j=0;if(o<4){const[,q,e,t]=Fg[o].P;j=Math.max(1-len(sub(p,q))/.0125,.8-len(sub(p,e))/.0105,.75-len(sub(p,t))/.012)}else j=Math.max(1-len(sub(p,Tb[2]))/.013,.8-len(sub(p,Tb[3]))/.013);return[...mul(mix3(sk,sr,clamp(j)*.75),.95+.10*vn(p[0]*120,p[1]*120,p[2]*120)),M.skin]});
 // ремешок с пряжкой
 const S0=add(Wr,mul(d,.036)),b0=norm(cross(d,[0,1,0])),b1=cross(b0,d);g.cyl(add(Wr,mul(d,.028)),add(Wr,mul(d,.044)),.0262,.0268,26,ld,M.cloth,false);{const o=norm(add(mul(b0,-.35),mul(b1,.95)));g.push(mAlong(add(S0,mul(o,.0262)),o));g.box(0,.001,0,.016,.004,.020,hex('#b98a3a'),M.metal);g.box(0,.0025,0,.009,.004,.012,ld,M.cloth);g.pop()}
 // рукав: труба со складками и подвёрнутым краем
 const N=30,K=34,L=.46,at=(t,a)=>{const s=t*L,roll=s<.040?.0075*Math.pow(Math.sin(clamp(s/.040)*Math.PI*.92+.12),.35):0,f=s>.04?(.0032*Math.sin(s*105+2.2*Math.sin(a+s*9))+.0024*Math.sin(s*61-a*2+1)+.0016*Math.sin(a*3+s*40))*clamp((s-.04)*30):0,r=.0315+s*.055+roll+f,c=add(Wr,mul(d,.050+s));return add(c,add(mul(b0,Math.cos(a)*r),mul(b1,Math.sin(a)*r)))},dn=hex('#3d5570'),dl=hex('#8399ae'),k0=g.n;
 for(let i=0;i<=K;i++)for(let j=0;j<=N;j++){const t=Math.pow(i/K,1.35),a=j/N*TAU,p=at(t,a),u=sub(at(t+.004,a),at(Math.max(0,t-.004),a)),v=sub(at(t,a+.05),at(t,a-.05)),n=cross(v,u),s=t*L,c=s<.040?dl:dn,seam=Math.abs(s-.042)<.0035?.55:Math.abs(((a+.4)%TAU)-2.0)<.10?.72:1;g.vt(p,n,mul(c,seam),M.cloth,t,a)}
 for(let i=0;i<K;i++)for(let j=0;j<N;j++){const a=k0+i*(N+1)+j,b=a+N+1;g.i.push(a,b,b+1,a,b+1,a+1)}{const c=at(0,0),q=g.vt(add(Wr,mul(d,.052)),mul(d,-1),mul(dn,.35),M.cloth),e=g.n;for(let j=0;j<=N;j++)g.vt(at(0,j/N*TAU),mul(d,-1),mul(dn,.5),M.cloth);for(let j=0;j<N;j++)g.i.push(q,e+j+1,e+j)}
 return g}
const GRIP=[0,-.012,-.082],HM2=()=>mmm(mT(...GRIP),mRx(1.327));
