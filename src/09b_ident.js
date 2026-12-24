// ───────── заставка студии: by PVRVDISE game ─────────
// Свой шрифт и знак: контуры против часовой стрелки, отверстия по часовой, высота букв 1
const GL_={P:[.74,[[0,0],[.28,0],[.28,.32],[.58,.32],[.74,.48],[.74,.84],[.58,1],[0,1]],[[.28,.54],[.28,.78],[.46,.78],[.46,.54]]],
 V:[.86,[[0,1],[.26,0],[.60,0],[.86,1],[.56,1],[.43,.40],[.30,1]]],
 R:[.80,[[0,0],[.28,0],[.28,.30],[.36,.30],[.48,0],[.80,0],[.64,.37],[.75,.48],[.75,.84],[.59,1],[0,1]],[[.28,.53],[.28,.78],[.47,.78],[.47,.53]]],
 D:[.77,[[0,0],[.55,0],[.77,.22],[.77,.78],[.55,1],[0,1]],[[.28,.24],[.28,.76],[.41,.76],[.49,.68],[.49,.32],[.41,.24]]],
 I:[.28,[[0,0],[.28,0],[.28,1],[0,1]]],
 S:[.73,[[0,.15],[.15,0],[.58,0],[.73,.15],[.73,.47],[.58,.62],[.28,.62],[.28,.77],[.46,.77],[.46,.69],[.73,.69],[.73,.85],[.58,1],[.15,1],[0,.85],[0,.53],[.15,.38],[.45,.38],[.45,.23],[.27,.23],[.27,.31],[0,.31]]],
 E:[.64,[[0,0],[.64,0],[.64,.24],[.28,.24],[.28,.385],[.58,.385],[.58,.615],[.28,.615],[.28,.76],[.64,.76],[.64,1],[0,1]]]};
const WORD='PVRVDISE',KERN_={PV:-.05,VR:.0,RV:-.03,VD:.0};
const wordX=(()=>{let x=0;const o=[];[...WORD].forEach((c,i)=>{o.push(x);x+=GL_[c][0]+.075+(KERN_[c+WORD[i+1]]||0)});o.w=x-.075;return o})();
const MARK={a:[[-1,1],[-.26,-1],[.26,-1],[.342,-.778],[-.42,1]],b:[[.026,.085],[.374,-.735],[1,1],[.42,1]],d:[...Array(56)].map((_,i)=>[Math.cos(i/56*TAU)*.235,.80+Math.sin(i/56*TAU)*.235])};
const loopPath=(l,f)=>'M'+l.map(p=>f(p).map(v=>+v.toFixed(2)).join(' ')).join('L')+'Z';
const wordSVG=()=>`<svg viewBox="0 0 ${(wordX.w*100).toFixed(0)} 100" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="${[...WORD].map((c,i)=>GL_[c].slice(1).map(l=>loopPath(l,p=>[(p[0]+wordX[i])*100,(1-p[1])*100])).join('')).join('')}"/></svg>`;
function insetL(l,d){const n=l.length;return l.map((p,i)=>{const a=l[(i+n-1)%n],b=l[(i+1)%n],u=[p[0]-a[0],p[1]-a[1]],v=[b[0]-p[0],b[1]-p[1]],k=Math.hypot(...u),m=Math.hypot(...v),n1=[-u[1]/k,u[0]/k],n2=[-v[1]/m,v[0]/m],q=1+n1[0]*n2[0]+n1[1]*n2[1];return[p[0]+(n1[0]+n2[0])/q*d,p[1]+(n1[1]+n2[1])/q*d]})}
// триангуляция контура с отверстием
function earcut(out,holes){let P=out.slice();const crs=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),X=(a,b,c,d)=>{const s=(p,q)=>Math.abs(p[0]-q[0])<1e-9&&Math.abs(p[1]-q[1])<1e-9;if(s(a,c)||s(a,d)||s(b,c)||s(b,d))return false;return crs(a,b,c)*crs(a,b,d)<0&&crs(c,d,a)*crs(c,d,b)<0};
 for(const h of holes){let bd=1e9,bi=0,bj=0;const E=[P,...holes];for(let i=0;i<P.length;i++)for(let j=0;j<h.length;j++){const d=Math.hypot(P[i][0]-h[j][0],P[i][1]-h[j][1]);if(d>=bd)continue;let ok=true;for(const l of E)for(let k=0;k<l.length&&ok;k++)if(X(P[i],h[j],l[k],l[(k+1)%l.length]))ok=false;if(ok){bd=d;bi=i;bj=j}}P=[...P.slice(0,bi+1),...h.slice(bj),...h.slice(0,bj+1),...P.slice(bi)]}
 const T=[],I=P.map((_,i)=>i);let g=0;while(I.length>3&&g++<4000){let cut=false;for(let i=0;i<I.length;i++){const a=P[I[(i+I.length-1)%I.length]],b=P[I[i]],c=P[I[(i+1)%I.length]];if(crs(a,b,c)<=1e-9)continue;let ok=true;for(const k of I){const p=P[k];if(p===a||p===b||p===c||[a,b,c].some(q=>Math.abs(q[0]-p[0])<1e-9&&Math.abs(q[1]-p[1])<1e-9))continue;if(crs(a,b,p)>=-1e-9&&crs(b,c,p)>=-1e-9&&crs(c,a,p)>=-1e-9){ok=false;break}}if(ok){T.push([a,b,c]);I.splice(i,1);cut=true;break}}if(!cut)I.splice(0,1)}if(I.length===3)T.push(I.map(i=>P[i]));return T}
// выдавленная сталь с фаской
function slab(loops,h,ch){const g=new Geo(),W1=[1,1,1],ins=loops.map(l=>insetL(l,ch));for(const t of earcut(ins[0],ins.slice(1))){const k=g.n;for(const p of t)g.vt([p[0],p[1],h],[0,0,1],W1,0,0,0);g.i.push(k,k+1,k+2)}
 loops.forEach((l,q)=>{const n=l.length,N=l.map((p,i)=>{const b=l[(i+1)%n],m=Math.hypot(b[0]-p[0],b[1]-p[1]);return[(b[1]-p[1])/m,-(b[0]-p[0])/m]});for(let i=0;i<n;i++){const j=(i+1)%n,pr=N[(i+n-1)%n],nx=N[j],c=N[i],sm=(a,b)=>a[0]*b[0]+a[1]*b[1]>.93?[(a[0]+b[0])/2,(a[1]+b[1])/2]:b,na=sm(pr,c),nb=sm(nx,c),Q=(p0,p1,p2,p3,z)=>{const k=g.n;g.vt(p0,[na[0],na[1],z],W1,1,0,0);g.vt(p1,[nb[0],nb[1],z],W1,1,0,0);g.vt(p2,[nb[0],nb[1],z],W1,1,0,0);g.vt(p3,[na[0],na[1],z],W1,1,0,0);g.i.push(k,k+1,k+2,k,k+2,k+3)},a=l[i],b=l[j],A=ins[q][i],B=ins[q][j];Q([...a,h-ch],[...b,h-ch],[...B,h],[...A,h],1);Q([...a,-h],[...b,-h],[...b,h-ch],[...a,h-ch],0)}});return g}
let PIL,PIB,ID=null;
function identBuild(){
 PIB=prog(`out vec2 vU;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);vU=p;gl_Position=vec4(p,.99999,1.);}`,`in vec2 vU;out vec4 o;uniform float uFlat,uHz,uTime,uAsp;uniform vec2 uHc;uniform vec3 uHcol;uniform sampler2D uN;void main(){vec2 q=(vU-uHc)*vec2(uAsp,1.);float n=texture(uN,vU*vec2(uAsp,1.)*.16+uTime*vec2(.010,.004)).r*.6+texture(uN,vU*.37-uTime*.008).r*.4;float d=length(q*vec2(.55,1.));vec3 c=uHcol*uHz*exp(-d*d*1.6)*(.35+1.1*n*n);o=vec4(mix(c,vec3(.92),uFlat),1.);}`);
 PIL=prog(VO+`uniform mat4 uVP;out vec3 vP,vN,vO;out float vF;void main(){vec3 p=aP.x*i0.xyz+aP.y*i1.xyz+aP.z*i2.xyz+i3.xyz;vP=p;vO=aP;vN=aN.x*i0.xyz+aN.y*i1.xyz+aN.z*i2.xyz;vF=1.-aM.x;gl_Position=uVP*vec4(p,1.);}`,
 `in vec3 vP,vN,vO;in float vF;out vec4 o;uniform vec3 uCam;uniform float uFlat,uSt,uSi,uKey,uRed,uFr,uFill;uniform sampler2D uN;
 float bx(vec3 R,vec3 D,vec3 X,vec2 h,float s){D=normalize(D);float c=dot(R,D);if(c<.03)return 0.;X=normalize(X-D*dot(X,D));vec3 Y=cross(D,X);vec2 p=abs(vec2(dot(R,X),dot(R,Y))/c);vec2 m=smoothstep(h+s,h-s,p);return m.x*m.y;}
 void main(){if(uFlat>.5){o=vec4(.0,.0,.0,1.);return;}vec3 V=normalize(uCam-vP),N=normalize(vN);float nr=mix(1.,.22,smoothstep(3.,8.,distance(uCam,vP)));float br=(texture(uN,vec2(vO.x*.11,vO.y*3.1+vO.z)).b-.5)*nr,b2=(texture(uN,vec2(vO.x*.33+.4,vO.y*9.7)).b-.5)*nr,wv=texture(uN,vO.xy*.055).r-.5,sc=texture(uN,vO.xy*.31+.2).r;N=normalize(N+vec3(wv*.030,(br*.085+b2*.05)*(.35+.65*vF),0.));
  vec3 R=reflect(-V,N),c=vec3(0);float nv=max(dot(N,V),0.);
  c+=vec3(1.,.985,.96)*uKey*(3.0*bx(R,vec3(-.45,.85,.42),vec3(1,0,0),vec2(1.1,.30),.30));
  c+=vec3(1.,.99,.97)*uSi*bx(R,vec3(sin(uSt),.10,cos(uSt)),vec3(1,.16,0),vec2(.075,2.4),.085);
  c+=vec3(1.,.98,.95)*uFr*(smoothstep(-.85,.55,R.y+R.x*-.12)*smoothstep(-.1,.7,R.z));
  c+=vec3(3.6,.17,.045)*uRed*(bx(R,vec3(.97,-.08,-.10),vec3(0,1,0),vec2(1.5,.42),.35)+.55*bx(R,vec3(-.2,-.96,.12),vec3(1,0,0),vec2(1.4,.22),.3));
  c+=vec3(.30,.37,.46)*uFill*bx(R,vec3(-.96,.05,-.16),vec3(0,1,0),vec2(1.6,.45),.4);
  vec3 f0=vec3(.56,.57,.59)*(.80+.30*sc);vec3 F=f0+(1.-f0)*pow(1.-nv,5.);c=c*F+vec3(.0022,.0022,.0026);o=vec4(min(c,vec3(24.)),1.);}`);
 const mk=(l,h,c)=>mesh(slab(l,h,c),1);ID={a:mk([MARK.a],.26,.045),b:mk([MARK.b],.26,.045),d:mk([MARK.d],.26,.045),L:[...WORD].map(c=>mk(GL_[c].slice(1),.15,.028)),sp:[]}}
// тайминг: щелчок створок, замок, тишина, удар
const IT1=1.62,IT2=2.42,ITC=2.74,ITB=2.90,IEND=5.75;
const LK={m:.92,my:.98,w:4.7/wordX.w,wy:-1.02};
function renderIdent(t,dt){T0+=dt;const I=ID,asp=W/HH,cut=t<.95?0:t<1.80?1:t<ITC?2:3,black=t>=ITC&&t<ITB||t>IEND-.16;
 let e,l,f,off=0,dz=0,U={uFlat:0,uSi:7,uSt:0,uKey:0,uRed:0,uFr:0,uFill:0};const q=(a,b)=>clamp((t-a)/(b-a));
 const hit=(h,k)=>t>=h?Math.exp(-(t-h)*k):0,sh=(hit(IT1,16)*.030+hit(IT2,15)*.045)*(cut<3?1:0)+hit(ITB,9)*.018*(cut===3?1:0),J=()=>rn(sh);
 off=t<IT1?Math.pow(1-q(.2,IT1),2.2)*.62+.10*(1-q(1.40,IT1)**4):0;dz=t<IT2?1.9*Math.pow(1-q(1.80,IT2),1.6)*(1-q(1.8,IT2)**5):0;
 if(cut===0){const k=q(0,1.1);e=mix3([-1.55,1.02,.92],[-1.10,.72,.80],k);l=mix3([-.35,.70,.18],[-.10,.28,.15],k);f=.50;U={...U,uSt:lerp(-1.75,.35,k),uKey:.30*k,uRed:.55,uFill:.7}}
 else if(cut===1){const k=q(.95,1.8);e=mix3([.92,-1.62,1.02],[.62,-1.50,1.12],k);l=mix3([.10,-.30,.0],[.05,-.18,.05],k);f=.62;U={...U,uSt:lerp(1.5,-.6,k),uKey:.55,uRed:1.15,uFill:.5}}
 else if(cut===2){const k=q(1.8,ITC);e=mix3([.72,1.42,1.75],[.50,1.28,1.55],k);l=[0,.66,.12];f=.50;U={...U,uSt:lerp(-.9,.8,k),uKey:.75+.6*hit(IT2,7),uRed:.9,uFill:.6}}
 else{const k=t-ITB,fit=Math.max(4.7/.66/2/(Math.tan(.21)*asp),3.0/.80/2/Math.tan(.21));f=.42;e=[0,.42,fit*(1.035-.020*Math.max(0,k))];l=[0,.42,0];U={...U,uSi:2.3,uSt:lerp(-1.15,1.25,sstep(.10,1.65,k)),uKey:.8,uRed:.34,uFr:1.05+1.1*Math.exp(-Math.max(0,k)*5),uFill:.5,uFlat:k>=0&&k<.085?1:0}}
 e=add(e,[J(),J(),0]);l=add(l,[J(),J(),0]);const cm=lookAt(e,l),VP=mm(persp(f,asp,.05,60),invR(cm)),lk=cut===3,M0=lk?mmm(mT(0,LK.my,0),mS(LK.m)):I4();
 const objs=[I.a,I.b,I.d];objs.forEach(m=>m.n=0);push(I.a,mmm(M0,mT(-off*.42,-off*.2,0)),1,1,1,1);push(I.b,mmm(M0,mT(off*.74,off*.55,0)),1,1,1,1);if(cut>1)push(I.d,mmm(M0,mT(0,dz*.18,dz)),1,1,1,1);
 if(lk)I.L.forEach((m,i)=>{m.n=0;push(m,mmm(mT(-4.7/2+wordX[i]*LK.w,LK.wy,0),mS(LK.w)),1,1,1,1);objs.push(m)});
 gl.bindFramebuffer(gl.FRAMEBUFFER,FB.ms);gl.viewport(0,0,FB.w,FB.h);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 if(!black){gl.useProgram(PIL.p);setU(PIL,{uVP:VP,uCam:e,uN:TN,...U});for(const m of objs)draw(m);gl.useProgram(PIB.p);gl.depthMask(false);setU(PIB,{uFlat:U.uFlat,uTime:T0,uAsp:asp,uN:TN,uHz:lk?.050+.10*hit(ITB,3):.10,uHc:lk?[0,.02]:[cut===1?.5:-.3,cut===1?-.4:.3],uHcol:lk?[.55,.50,.52]:cut===1?[1.1,.13,.05]:[.42,.46,.55]});gl.bindVertexArray(vEmpty);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthMask(true);
  // искры на стыках и пыль после удара
  if(t>=IT1&&!I.s1){I.s1=1;for(let j=0;j<46;j++){const k=Math.random();I.sp.push({p:[lerp(.02,.35,k),lerp(.05,-.75,k),.27],v:[rn(1.5)+.5,rn(1.4),.4+Math.random()*2.2],l:.16+Math.random()*.42,s:.0028+Math.random()*.0040,g:3.4,c:[3.2,1.35,.35]})}}
  if(t>=IT2&&!I.s2){I.s2=1;for(let j=0;j<60;j++){const a=Math.random()*TAU;I.sp.push({p:[Math.cos(a)*.25,.80+Math.sin(a)*.25,.24],v:[Math.cos(a)*(.6+Math.random()*2),Math.sin(a)*(.6+Math.random()*2),.3+Math.random()*1.6],l:.14+Math.random()*.40,s:.0028+Math.random()*.0040,g:3.4,c:[3.4,1.6,.5]})}}
  if(lk&&!I.s3){I.s3=1;I.sp=[];for(let j=0;j<12;j++)I.sp.push({p:[rn(3.4),.4+rn(1.7),.2+Math.random()*1.6],v:[rn(.35),rn(.22)+.05,rn(.3)],l:1.6+Math.random()*2.6,s:.004+Math.random()*.005,g:0,c:[.26,.25,.25]})}
  let n=0;for(let i=I.sp.length-1;i>=0;i--){const s=I.sp[i];s.l-=dt;if(s.l<=0){I.sp.splice(i,1);continue}s.v[1]-=s.g*dt;s.p=add(s.p,mul(s.v,dt));if(n<600&&!U.uFlat)pDat.set([...s.p,s.s,...s.c,1+1.8*clamp(s.l*3)],n++*8)}
  if(n){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.useProgram(PPart.p);setU(PPart,{uVP:VP,uR:xd(cm,[1,0,0]),uU:xd(cm,[0,1,0])});gl.bindBuffer(gl.ARRAY_BUFFER,pBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,pDat,0,n*8);gl.bindVertexArray(pVA);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n);gl.depthMask(true);gl.disable(gl.BLEND)}}
 const fl=P.fl,v=view.vig,d0=view.dim;P.fl=0;view.vig=U.uFlat?0:lk?.7:1.5;view.dim=clamp(t*3.5);post();P.fl=fl;view.vig=v;view.dim=d0;
 const pj=(el,p,sx,sy)=>{const x=VP[0]*p[0]+VP[4]*p[1]+VP[8]*p[2]+VP[12],y=VP[1]*p[0]+VP[5]*p[1]+VP[9]*p[2]+VP[13],w=VP[3]*p[0]+VP[7]*p[1]+VP[11]*p[2]+VP[15];el.style.transform=`translate(${((x/w*.5+.5)*W).toFixed(1)}px,${((.5-y/w*.5)*HH).toFixed(1)}px) translate(${sx},${sy})`};
 pj($('iby'),[-2.35,LK.wy+LK.w+.13,.15],'0','-100%');pj($('igm'),[2.35,LK.wy-.13,.15],'-100%','0');const o=lk&&!black&&!U.uFlat?1:0;$('iby').style.opacity=$('igm').style.opacity=o;$('ident').style.color=U.uFlat?'#000':''}
function ident(done){mode='ident';let e=false;ID.done=()=>{if(e)return;e=true;$('ident').hidden=true;$('fd').style.transition='none';$('fd').style.opacity=1;requestAnimationFrame(()=>requestAnimationFrame(()=>{$('fd').style.transition='';$('fd').style.opacity=0}));AU.stopId();const I=ID;for(const m of[I.a,I.b,I.d,...I.L]){gl.deleteVertexArray(m.va);gl.deleteBuffer(m.nb)}for(const p of[PIL,PIB])gl.deleteProgram(p.p);ID=null;done()};ID.t0=performance.now();$('ident').hidden=false;AU.ident();setTimeout(()=>{if(!e)$('ident').onclick=()=>ID?.done()},700)}
