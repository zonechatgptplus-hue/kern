// ───────── бригада: помощники сами ходят по участку и копают настоящие ходы ─────────
// lo и hi: сколько монет за 5 минут идёт игроку без снаряги и со всей. Снаряга стоит q базовых цен
const HP={m:{n:'Михалыч',s:'Сосед деда. Копает не спеша, зато каждый день.',p:1500,q:1,lo:150,hi:1500,say:['Глина нынче злая.','Дед твой тоже левой начинал.','Ты копай, копай. Я тут рядом.','Чай бы. Да ладно, потом.','Слышишь? Стучит. Или спина.']},
 r:{n:'Рита',s:'Геолог. Знает, где искать, и чаще приносит жеоды.',p:6000,q:3,lo:400,hi:2500,say:['Тут пласт уходит вниз, видишь?','Пишу полевой дневник. Ты в нём тоже есть.','Этот камень старше динозавров.','Не дыши пылью, маску надень.','Жеоды любят тишину.']},
 g:{n:'Гена',s:'Тридцать лет в шахте. Берёт твёрдую породу и не жалуется.',p:20000,q:6,lo:1000,hi:4000,say:['Гранит? Нормально, мягкий.','Без каски не лезь.','Я в девяностых и не такое копал.','Крепь ставь. А, тут без крепи? Ну ладно.','Меньше говоришь, больше камня.']}},HK=Object.keys(HP),
 CGR={pk:{n:'Кирка',p:[800,2500,8000,20000]},bg:{n:'Рюкзак',p:[500,1500,5000]},bt:{n:'Аккумулятор',p:[500,1500,5000]},hl:{n:'Каска с фонарём',p:[600]}},
 HD=[6,10,18,28,40],HSW=[10,8,6,5,4],HBAG=[8,14,22,32],HBAT=[70,110,160,220],HS5=200,HCAP=3,HDP={m:[2.5,-23.2],r:[3.5,-23.4],g:[-2.7,-23.3]};
const crewN=()=>HK.filter(k=>S?.crew?.[k]).length,hpP=(k,g)=>CGR[g].p[S.crew[k][g]]*HP[k].q,hpPay=k=>{const c=S.crew[k];return c.n>=HS5?50:40},
 // доход игроку за 5 минут: растёт со снарягой, доля 50% даёт ещё четверть
 hpRate=k=>{const c=S.crew[k],w=.55*Math.min(c.hl?4:1,c.pk)/4+.2*c.bg/3+.2*c.bt/3+.05*c.hl;return HP[k].lo*Math.pow(HP[k].hi/(1.25*HP[k].lo),w)*(c.n>=HS5?1.25:1)},
 boxCap=()=>Math.round(HK.reduce((s,k)=>s+(S.crew[k]?hpRate(k):0),0)*HCAP);
// кирка помощника всегда хотя бы на ступень слабее твоей, глубже 10 метров без каски нельзя
function hpWhy(k,g){const c=S.crew[k];if(c[g]>=CGR[g].p.length)return'Лучше нет';if(g==='pk'){if(c.pk+1>S.tool-1)return'Сначала купи себе мощнее';if(c.pk+1>1&&!c.hl)return'Сначала каску'}return''}
function crewHire(k){if(S.crew[k]||S.money<HP[k].p)return AU.no();S.money-=HP[k].p;S.crew[k]={pk:0,bg:0,bt:0,hl:0,n:0,acc:0,mine:null};needCrew();hrNew(k);AU.buy();vib('ok');SAVE.local()}
function crewGear(k,g){const p=hpP(k,g);if(hpWhy(k,g)||S.money<p)return AU.no();S.money-=p;S.crew[k][g]++;AU.buy();SAVE.local()}
function boxTake(){const m=Math.floor(S.box);if(m<1)return AU.no();S.box-=m;S.money+=m;S.earn+=m;BOXF=0;AU.coin(8);SAVE.local();return m}
let BOXF=0,HLOG=[];
const HR={};let hIdle=0;
function hrNew(k){const d=HDP[k];HR[k]={p:[d[0],H(...d),d[1]],yaw:Math.PI,md:'go',s:0,ph:0,bag:0,bat:HBAT[S.crew[k].bt],t:0,sw:0,hit:0,sd:Math.random()<.5?1:-1,hop:null,stk:0,lp:null,q:0,via:null,act:0}}
function crewReset(){for(const k in HR)delete HR[k];HLOG=[];BOXF=0;hIdle=0;if(!S.crew)S.crew={};for(const k of HK)if(S.crew[k]){S.crew[k]={...S.crew[k]};if(S.crew[k].mine&&S.crew[k].mine.st!==SITE)S.crew[k].mine=null;needCrew(1);hrNew(k)}}
// путь хода хранится целыми числами, по пять сантиметров
const mP=(m,i)=>[m.p[i*3]/20,m.p[i*3+1]/20,m.p[i*3+2]/20],mN=m=>m.p.length/3,mAdd=(m,q)=>m.p.push(...q.map(v=>Math.round(v*20)));
const solid=(x,y,z)=>D(x,y,z)>.15;
// новое место: целая земля, подальше от игрока, от ворот и от других
function hpSpot(k){for(let i=0;i<90;i++){const e=i<45?1:i<70?.55:.2,x=(Math.random()-.5)*33,z=(Math.random()-.5)*33;if(Math.hypot(x,z-7)<5.5||Math.abs(x)<3.6&&z<-10||Math.hypot(x-P.p[0],z-P.p[2])<6)continue;if(HK.some(q=>q!==k&&S.crew[q]?.mine&&len(sub(mP(S.crew[q].mine,0),[x,mP(S.crew[q].mine,0)[1],z]))<7*e))continue;const y=H(x,z);if(![.4,1.2,2.4].every(d=>solid(x,y-d,z)))continue;let ok=1;for(let a=0;a<8&&ok;a++)if(!solid(x+Math.cos(a*.785)*2.4*e,H(x+Math.cos(a*.785)*2.4*e,z+Math.sin(a*.785)*2.4*e)-.6,z+Math.sin(a*.785)*2.4*e))ok=0;if(!ok)continue;
  const m={st:SITE,p:[],h:Math.atan2(-x,-z)+rn(1),tr:(Math.random()<.5?-1:1)*(.05+Math.random()*.15),end:0};mAdd(m,[x,y,z]);return m}return null}
// куда вести ход дальше: вниз до своей глубины, потом ровно. Пустоты, игрока, тайники и Сердце обходит
function hpNext(k){const c=S.crew[k],m=c.mine,q=mP(m,mN(m)-1),dep=H(q[0],q[2])-q[1],mx=Math.min(HD[c.pk],c.hl?99:10)-1;if(mN(m)>24+mx*3.3)return null;for(const da of[0,.35,-.35,.7,-.7,1.1,-1.1,1.6,-1.6,2.2,-2.2]){const h=m.h+m.tr+da,sx=Math.sin(h),sz=Math.cos(h),dy=dep<mx?-.32:rn(.05),n=[q[0]+sx*.72,q[1]+dy,q[2]+sz*.72];if(Math.max(Math.abs(n[0]),Math.abs(n[2]))>17.7||n[1]<-58)continue;const sh=dep<2.4;
   if(!solid(n[0],n[1]-.4,n[2])||!solid(n[0]+sx*.5,n[1]+(sh?.15:.8),n[2]+sz*.5)||!solid(n[0]+sx*1.1,n[1]+(sh?0:.8),n[2]+sz*1.1))continue;if(len(sub(n,P.p))<2.6)return'wait';if(len(sub(n,HEART))<6||CHESTS.some(t=>len(sub(n,t.p))<2.4)||S.lamps.some(t=>len(sub(n,t))<1.8))continue;return{n,h}}return null}
function hpDig(k,r,o){const c=S.crew[k],m=c.mine,n=o.n,cen=[n[0],n[1]+.86,n[2]],far=len(sub(cen,P.p)),sl=P.sl;dig(...cen,.95,n[1]);for(const q of crumbs(...cen,.95))dig(...q,-1e9);if(far>3.5)P.sl=sl;refreshItems(...cen,1.6);if(H(n[0],n[2])-n[1]<2.4)cutGrass(n[0],n[2],1.05);
 if(Math.random()<.42)r.bag++;
 // забирает то, что оказалось в самом ходу. Что торчит из стен, остаётся
 for(const i of itemsNear(...cen,1.3))if(IT.s[i]!==T_GONE&&Math.hypot(IT.x[i]-cen[0],IT.y[i]-cen[1],IT.z[i]-cen[2])<1.02&&D(IT.x[i],IT.y[i],IT.z[i])<IT.r[i]*.3){IT.s[i]=T_GONE;seen.delete(i);r.bag++}
 mAdd(m,n);m.h=o.h;if(Math.random()<.10)m.tr=(Math.random()<.5?-1:1)*(.05+Math.random()*.15);r.s=mN(m)-2}
function hpFx(k,r,o){const p=[r.p[0]+Math.sin(r.yaw)*.75,r.p[1]+.9,r.p[2]+Math.cos(r.yaw)*.75],d=len(sub(p,P.p));if(d>15)return;const L=layerAt(H(p[0],p[2])-p[1]),n=[-Math.sin(r.yaw),.3,-Math.cos(r.yaw)];chip(p,n,L.p,o?9:4,.9);puff(p,o?4:2,L.p,.7);const v=clamp(1-d/15);AU.via('dig',()=>{AU.noise(L.hard<2?420:L.hard<4?1500:2700,1.3,.26*v*v,.13,L.hard<2?'lowpass':'bandpass',0,.25);AU.tone(L.hard<4?130:700,.12*v*v,.12,'triangle',0,.2,L.hard<4?60:520)})}
// шаг по земле к точке: ямы обходит, а если никак, перепрыгивает
const gOk=(x,z)=>Math.max(Math.abs(x),Math.abs(z))>19.3||D(x,H(x,z)-.35,z)>0;
function hpWalk(r,T,dt,sp=2.1){const q=r.p;if(r.hop){const h=r.hop;h.t+=dt/h.d;const t=Math.min(1,h.t);r.p=[lerp(h.a[0],h.b[0],t),lerp(h.a[1],h.b[1],t)+Math.sin(t*Math.PI)*h.h,lerp(h.a[2],h.b[2],t)];r.act=2;if(t>=1)r.hop=null;return false}
 const dx=T[0]-q[0],dz=T[1]-q[2],l=Math.hypot(dx,dz);if(l<.35)return true;const a=Math.atan2(dx,dz),hopTo=()=>{let e=l;for(let t=.8;t<l;t+=.3){const x=q[0]+dx/l*t,z=q[2]+dz/l*t;if(gOk(x,z)&&gOk(x+dx/l*.5,z+dz/l*.5)){e=t+.3;break}}const b=[q[0]+dx/l*Math.min(e,l),0,q[2]+dz/l*Math.min(e,l)];b[1]=H(b[0],b[2]);r.hop={a:q.slice(),b,t:0,d:Math.max(.45,e/5),h:.5+e*.16};r.stk=0;r.yaw=a};
 r.stk+=dt;if(!r.lp||Math.hypot(q[0]-r.lp[0],q[2]-r.lp[2])>1){r.lp=q.slice();r.stk=0}if(r.stk>2.4){hopTo();return false}
 let go=null;for(const o of[0,.45,-.45,.9,-.9,1.35,-1.35,1.9,-1.9]){const b=a+o*r.sd;if(gOk(q[0]+Math.sin(b)*.5,q[2]+Math.cos(b)*.5)&&gOk(q[0]+Math.sin(b)*1.05,q[2]+Math.cos(b)*1.05)){go=b;break}}if(go==null){hopTo();return false}
 turnTo(r,go,dt);const s=Math.min(l,sp*dt);r.p=[q[0]+Math.sin(go)*s,0,q[2]+Math.cos(go)*s];r.p[1]=lerp(q[1],H(r.p[0],r.p[2]),Math.min(1,dt*12));r.ph+=dt*sp*3.1;r.act=1;return false}
const turnTo=(r,a,dt)=>{r.yaw+=Math.atan2(Math.sin(a-r.yaw),Math.cos(a-r.yaw))*Math.min(1,dt*8)};
// по своему ходу: s — номер точки, дробный
function hpRide(k,r,to,dt){const m=S.crew[k].mine,n=mN(m)-1,s0=r.s,v=1.75/.76*dt;r.s=to>r.s?Math.min(to,r.s+v):Math.max(to,r.s-v);const i=clamp(Math.floor(r.s),0,Math.max(0,n-1)),a=mP(m,i),b=mP(m,Math.min(n,i+1)),t=clamp(r.s-i),p=mix3(a,b,t);r.p=[p[0],lerp(r.p[1],p[1],Math.min(1,dt*10)),p[2]];if(r.s!==s0){const f=r.s>s0?1:-1;turnTo(r,Math.atan2((b[0]-a[0])*f,(b[2]-a[2])*f),dt);r.ph+=dt*5.4;r.act=1;return false}return true}
function hpHome(k,r){const c=S.crew[k];r.md='drop';r.t=3.2;const m=c.acc,room=boxCap()-S.box,add_=Math.max(0,Math.min(m,room));S.box+=add_;c.acc=0;c.n+=r.bag;const g=k==='r'?.35:.08,ge=r.bag>4&&Math.random()<g;if(m>=1)HLOG.unshift(`${HP[k].n}: ${r.bag} ${plSt(r.bag)}${ge?' и жеода':''}, тебе ${nf(add_)}`);HLOG.length=Math.min(4,HLOG.length);if(room<=m&&!BOXF){BOXF=1;say('Касса бригады полна. Забери деньги в мастерской',4)}r.bag=0;r.bat=HBAT[c.bt];SAVE.local()}
function stepCrew(dt){if(!crewN())return;if(Math.abs(IN.mx)+Math.abs(IN.my)>.05||IN.act||IN.jump||Math.abs(P.yaw-(HR.y??0))>.002)hIdle=0;else hIdle+=dt;HR.y=P.yaw;const off=hIdle>180;
 for(const k of HK){const c=S.crew[k],r=HR[k];if(!c||!r)continue;r.act=0;if(off)continue;c.acc+=hpRate(k)*dt/300;const gate=.7*(k==='m'?-1:k==='g'?1:0),out=r.p[2]<-21.3;
  if(r.md==='drop'){r.t-=dt;if(r.t<=0){if(c.mine?.end)c.mine=null;r.md='go';r.via=null}}
  else if(r.md==='go'){if(!c.mine){r.q-=dt;if(r.q>0)continue;c.mine=hpSpot(k);if(!c.mine){r.q=6;continue}}const m=c.mine,p0=mP(m,0);r.via??=out?[[gate,-22.7],[gate,-19.8]]:[];const T=r.via[0]||[p0[0],p0[2]];if(hpWalk(r,T,dt)){if(r.via.length)r.via.shift();else{r.md='down';r.s=0;r.via=null}}}
  else if(r.md==='down'){if(hpRide(k,r,mN(c.mine)-1,dt)){r.md='dig';r.sw=0;r.hit=0;r.o=null}}
  else if(r.md==='dig'){const m=c.mine;if(r.bag>=HBAG[c.bg]||r.bat<=0||m.end){r.md='up';continue}if(!r.o){r.q-=dt;if(r.q>0)continue;const o=hpNext(k);if(o==='wait'){r.q=1.5;continue}if(!o){m.end=1;continue}r.o=o;r.hit=0;r.sw=0}
   turnTo(r,r.o.h,dt);r.bat-=dt;r.act=3;const T_=c.pk>=3?.42:.95,pr=r.sw;r.sw+=dt/T_;if(pr<.62&&r.sw>=.62){r.hit++;const fin=r.hit>=HSW[c.pk]*(c.pk>=3?2:1);hpFx(k,r,fin);if(fin){hpDig(k,r,r.o);r.o=null;r.q=.25+(Math.random()<.22?2.6:0);r.step=1}}if(r.sw>=1)r.sw-=1;if(!r.o&&r.step){r.step=0}}
  else if(r.md==='up'){if(hpRide(k,r,0,dt)){r.md='home';r.via=[[gate,-19.8],[gate,-22.7],HDP[k]]}}
  else if(r.md==='home'){if(hpWalk(r,r.via[0],dt)){r.via.shift();if(!r.via.length)hpHome(k,r)}}
  // после удара подходит к новому забою
  if(r.md==='dig'&&!r.o&&c.mine)hpRide(k,r,mN(c.mine)-1,dt)}}
const nearCrew=()=>{if(!S?.crew)return'';let b='',d=3;for(const k of HK)if(S.crew[k]&&HR[k]){const l=len(sub(HR[k].p,P.p));if(l<d){d=l;b=k}}return b};
// имя над головой: видно издалека, вблизи это кнопка. Сквозь породу не показывается
function crewTags(){const near=nearCrew(),iv=crewN()?invR(view.m):null,ty=Math.tan(view.fov/2),asp=W/HH;for(const k of HK){const e=$('hT'+k),r=iv&&S.crew[k]&&HR[k];let on=false;if(r){const h=add(r.p,[0,k==='g'?2.06:2.02,0]),c=xf(iv,h),l=len(c);if(c[2]<-.4&&l<17){const x=(.5+.5*c[0]/(-c[2]*ty*asp))*W,y=(.5-.5*c[1]/(-c[2]*ty))*HH;if(x>-60&&x<W+60&&y>-40&&y<HH+30){on=true;const a=eye(),d=sub(h,a),L=len(d);for(let t=.4;t<L-.35;t+=.3)if(D(a[0]+d[0]*t/L,a[1]+d[1]*t/L,a[2]+d[2]*t/L)>.05){on=false;break}
    if(on){const n=k===near;if(e._n!==n){e._n=n;e.className=n?'nr':'';e.textContent=HP[k].n}const yy=clamp(y,n?98:80,HH-20);e.style.transform=`translate(${x.toFixed(1)}px,${yy.toFixed(1)}px) translate(-50%,-100%) scale(${n?1:clamp(1.12-l*.035,.62,1).toFixed(2)})`;e.style.opacity=clamp((17-l)/4).toFixed(2)}}}}if(e.hidden===on)e.hidden=!on}}
function openCrew(k=nearCrew()){openShop('crew');if(k){SHV.k=k;drawShop();const q=HP[k].say;say(HP[k].n+': «'+q[Math.random()*q.length|0]+'»',3.5)}}
// ───────── отрисовка ─────────
function crewPush(cam){if(mode==='trailer'||!crewN()||!ME.crewOK)return[];const O=[ME.hpHelm,ME.hpSack,...ME.hpTool];for(const m of O)m.n=0;for(const k of HK){const M_=ME.crew[k],c=S.crew[k],r=HR[k],L=Object.values(M_);for(const m of L)m.n=0;if(!c||!r||len(sub(r.p,cam))>70)continue;O.push(...L);const s=Math.max(.03,skyV(r.p[0],r.p[1]+1.2,r.p[2])),R=hpPose(k,{ph:r.ph,go:r.act===1,dg:r.act===3,sw:r.sw,drill:c.pk>=3,fly:r.act===2}),B=mmm(mT(...r.p),mRy(r.yaw)),p=(m,x)=>push(m,mm(B,x),1,1,1,s);
  for(const[m,x]of hpParts(k,R,c.pk,c.hl,len(sub(r.p,cam))>6.5))p(m,x);if(r.bag>1){const f=clamp(r.bag/HBAG[c.bg]);p(ME.hpSack,mmm(R.body,mT(k==='r'?-.02:0,k==='r'?.985:1.10,k==='r'?-.335:-.255),mRz(.10),mS((.62+.45*f)*(k==='r'?.8:1))))}}return O}
function crewLights(cam){const o=[];if(mode==='trailer'||!crewN())return o;for(const k of HK){const c=S.crew[k],r=HR[k];if(!c||!r)continue;const d=len(sub(r.p,cam)),dep=H(r.p[0],r.p[2])-r.p[1];if(d>24||dep<1.2&&DAY.lum>.4)continue;const f=[Math.sin(r.yaw),0,Math.cos(r.yaw)];o.push([d-4,add(r.p,add([0,1.55,0],mul(f,.7))),c.hl?7:4,c.hl?[3,2.5,1.8]:[1.5,.9,.45]])}return o}
