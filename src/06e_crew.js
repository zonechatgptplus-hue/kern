// ───────── бригада: помощники сами ходят по участку и копают настоящие ходы ─────────
// lo и hi: сколько монет за 5 минут идёт игроку без снаряги и со всей. Снаряга стоит q базовых цен
const HP={m:{n:'Михалыч',s:'Сосед деда. Копает не спеша, зато каждый день.',p:1500,q:1,lo:150,hi:1500,say:['Глина нынче злая.','Дед твой тоже левой начинал.','Ты копай, копай. Я тут рядом.','Чай бы. Да ладно, потом.','Слышишь? Стучит. Или спина.']},
 r:{n:'Рита',s:'Геолог. Знает, где искать, и чаще приносит жеоды.',p:6000,q:3,lo:400,hi:2500,say:['Тут пласт уходит вниз, видишь?','Пишу полевой дневник. Ты в нём тоже есть.','Этот камень старше динозавров.','Не дыши пылью, маску надень.','Жеоды любят тишину.']},
 g:{n:'Гена',s:'Тридцать лет в шахте. Берёт твёрдую породу и не жалуется.',p:20000,q:6,lo:1000,hi:4000,say:['Гранит? Нормально, мягкий.','Без каски не лезь.','Я в девяностых и не такое копал.','Крепь ставь. А, тут без крепи? Ну ладно.','Меньше говоришь, больше камня.']}},HK=Object.keys(HP),
 CGR={pk:{n:'Кирка',p:[800,2500,8000,20000]},bg:{n:'Рюкзак',p:[500,1500,5000]},bt:{n:'Аккумулятор',p:[500,1500,5000]},hl:{n:'Каска с фонарём',p:[600]}},
 HD=[6,10,18,28,40],HSW=[10,8,6,5,4],HBAG=[8,14,22,32],HBAT=[70,110,160,220],HS5=200,HCAP=3,HDP={m:[2.5,-23.2],r:[3.5,-23.4],g:[-2.7,-23.3]};
// в карьере другие деньги: доля растёт вместе с твоим инструментом, люди и снаряга стоят в двадцать раз дороже
const CF2=[.25,.8,2,5,13,38],cwK=()=>SITE>1?CF2[S.t2]:1,cwP=()=>[0,1,20,80][SITE],hpHire=k=>HP[k].p*cwP(),hpMax=c=>SITE>1?Math.min(HD[c.pk],(LAYERS[T2[S.t2].rch+1]?.y??60)-1):HD[c.pk];
const crewN=()=>HK.filter(k=>S?.crew?.[k]).length,hpP=(k,g)=>CGR[g].p[S.crew[k][g]]*HP[k].q*cwP(),hpPay=k=>{const c=S.crew[k];return c.n>=HS5?50:40},
 // доход игроку за 5 минут: растёт со снарягой, доля 50% даёт ещё четверть
 hpRate=k=>{const c=S.crew[k],w=.55*Math.min(c.hl?4:1,c.pk)/4+.2*c.bg/3+.2*c.bt/3+.05*c.hl;return cwK()*HP[k].lo*Math.pow(HP[k].hi/(1.25*HP[k].lo),w)*(c.n>=HS5?1.25:1)},
 boxCap=()=>Math.round(HK.reduce((s,k)=>s+(S.crew[k]?hpRate(k):0),0)*HCAP);
// кирка помощника всегда хотя бы на ступень слабее твоей, глубже 10 метров без каски нельзя
function hpWhy(k,g){const c=S.crew[k];if(c[g]>=CGR[g].p.length)return'Лучше нет';if(g==='pk'){if(c.pk+1>(SITE>1?S.t2+1:S.tool-1))return'Сначала купи себе мощнее';if(c.pk+1>1&&!c.hl)return'Сначала каску'}return''}
function crewHire(k){if(S.crew[k]||S.money<hpHire(k))return AU.no();S.money-=hpHire(k);S.crew[k]={pk:0,bg:0,bt:0,hl:0,n:0,acc:0,mine:null};needCrew();hrNew(k);AU.buy();vib('ok');SAVE.local()}
function crewGear(k,g){const p=hpP(k,g);if(hpWhy(k,g)||S.money<p)return AU.no();S.money-=p;S.crew[k][g]++;AU.buy();SAVE.local()}
function boxTake(){const m=Math.floor(S.box);if(m<1)return AU.no();S.box-=m;S.money+=m;S.earn+=m;BOXF=0;AU.coin(8);SAVE.local();return m}
let BOXF=0,HLOG=[];
const HR={};let hIdle=0;
function hrNew(k){const d=HDP[k];HR[k]={p:[d[0],H(...d),d[1]],yaw:Math.PI,md:'go',s:0,ph:0,bag:0,bat:HBAT[S.crew[k].bt],t:0,sw:0,hit:0,hop:null,cl:null,air:0,vy:0,v:0,det:0,ho:0,nt:0,thru:0,stk:0,q:0,o:null,via:null,ph0:0,gw:0,dw:0,fw:0,cw:0}}
function crewReset(){for(const k in HR)delete HR[k];HLOG=[];BOXF=0;hIdle=0;if(!S.crew)S.crew={};for(const k of HK)if(S.crew[k]){S.crew[k]={...S.crew[k]};if(S.crew[k].mine&&S.crew[k].mine.st!==SITE)S.crew[k].mine=null;needCrew();hrNew(k)}}
// путь хода хранится целыми числами, по пять сантиметров
const mP=(m,i)=>[m.p[i*3]/20,m.p[i*3+1]/20,m.p[i*3+2]/20],mN=m=>m.p.length/3,mAdd=(m,q)=>m.p.push(...q.map(v=>Math.round(v*20)));
const solid=(x,y,z)=>D(x,y,z)>.15;
// новое место: целая земля, подальше от игрока, от ворот и от других
function hpSpot(k){for(let i=0;i<90;i++){const e=i<45?1:i<70?.55:.2,x=(Math.random()-.5)*33,z=(Math.random()-.5)*33;if(inBox(x,z)||Math.hypot(x,z-7)<5.5||Math.abs(x)<3.6&&z<-10||Math.hypot(x-P.p[0],z-P.p[2])<6)continue;if(HK.some(q=>q!==k&&S.crew[q]?.mine&&len(sub(mP(S.crew[q].mine,0),[x,mP(S.crew[q].mine,0)[1],z]))<7*e))continue;const y=H(x,z);if(![.4,1.2,2.4].every(d=>solid(x,y-d,z)))continue;let ok=1;for(let a=0;a<8&&ok;a++)if(!solid(x+Math.cos(a*.785)*2.4*e,H(x+Math.cos(a*.785)*2.4*e,z+Math.sin(a*.785)*2.4*e)-.6,z+Math.sin(a*.785)*2.4*e))ok=0;if(!ok)continue;
  const m={st:SITE,p:[],h:Math.atan2(-x,-z)+rn(1),tr:(Math.random()<.5?-1:1)*(.05+Math.random()*.15),end:0};mAdd(m,[x,y,z]);return m}return null}
// куда вести ход дальше: вниз до своей глубины, потом ровно. Пустоты, игрока, тайники и Сердце обходит
function hpNext(k){const c=S.crew[k],m=c.mine,q=mP(m,mN(m)-1),dep=H(q[0],q[2])-q[1],mx=Math.min(hpMax(c),c.hl?99:10)-1;if(mN(m)>24+mx*3.3)return null;for(const da of[0,.35,-.35,.7,-.7,1.1,-1.1,1.6,-1.6,2.2,-2.2]){const h=m.h+m.tr+da,sx=Math.sin(h),sz=Math.cos(h),dy=dep<mx?-.32:rn(.05),n=[q[0]+sx*.72,q[1]+dy,q[2]+sz*.72];if(Math.max(Math.abs(n[0]),Math.abs(n[2]))>17.7||n[1]<-58)continue;const sh=dep<2.4;
   if(!solid(n[0],n[1]-.4,n[2])||!solid(n[0]+sx*.5,n[1]+(sh?.15:.8),n[2]+sz*.5)||!solid(n[0]+sx*1.1,n[1]+(sh?0:.8),n[2]+sz*1.1))continue;if(rigNear(...n,3))continue;if(len(sub(n,P.p))<2.6)return'wait';if(len(sub(n,HEART))<6||CHESTS.some(t=>len(sub(n,t.p))<2.4)||S.lamps.some(t=>len(sub(n,t))<1.8))continue;return{n,h}}return null}
function hpDig(k,r,o){const c=S.crew[k],m=c.mine,n=o.n,cen=[n[0],n[1]+.86,n[2]],far=len(sub(cen,P.p)),sl=P.sl;dig(...cen,.95,n[1]);for(const q of crumbs(...cen,.95))dig(...q,-1e9);if(far>3.5)P.sl=sl;refreshItems(...cen,1.6);gasVent(cen,1);if(H(n[0],n[2])-n[1]<2.4)cutGrass(n[0],n[2],1.05);
 if(Math.random()<.42)r.bag++;
 // забирает то, что оказалось в самом ходу. Что торчит из стен, остаётся
 for(const i of itemsNear(...cen,1.3))if(IT.s[i]!==T_GONE&&Math.hypot(IT.x[i]-cen[0],IT.y[i]-cen[1],IT.z[i]-cen[2])<1.02&&D(IT.x[i],IT.y[i],IT.z[i])<IT.r[i]*.3){IT.s[i]=T_GONE;seen.delete(i);r.bag++}
 mAdd(m,n);m.h=o.h;if(Math.random()<.10)m.tr=(Math.random()<.5?-1:1)*(.05+Math.random()*.15);r.s=mN(m)-2}
function hpFx(k,r,o){const p=[r.p[0]+Math.sin(r.yaw)*.75,r.p[1]+.9,r.p[2]+Math.cos(r.yaw)*.75],d=len(sub(p,P.p));if(d>15)return;const L=layerAt(H(p[0],p[2])-p[1]),n=[-Math.sin(r.yaw),.3,-Math.cos(r.yaw)];chip(p,n,L.p,o?9:4,.9);puff(p,o?4:2,L.p,.7);const v=clamp(1-d/15);AU.via('dig',()=>{AU.noise(L.hard<2?420:L.hard<4?1500:2700,1.3,.26*v*v,.13,L.hard<2?'lowpass':'bandpass',0,.25);AU.tone(L.hard<4?130:700,.12*v*v,.12,'triangle',0,.2,L.hard<4?60:520)})}
// ── ходьба: вес, плавный поворот и разгон, обход ям, построек, игрока и друг друга ──
const gOk=(x,z)=>Math.max(Math.abs(x),Math.abs(z))>19.3||D(x,H(x,z)-.35,z)>0,wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a)),
 turnTo=(r,a,dt)=>{r.yaw=wrapA(r.yaw+clamp(wrapA(a-r.yaw)*7,-4.6,4.6)*dt)},near0=(v,t,u,d)=>v+clamp(t-v,-d,u);
// пол под точкой: первая порода вниз от y. Если точка внутри породы, сначала ищет выход вверх
// Высоты берёт по общей сетке, поэтому тонкая корка не мигает между «есть» и «нет»
function flr(x,y,z){let a=Math.ceil(y*10)/10;if(D(x,a,z)>0){let i=0;while(i++<16&&D(x,a+=.1,z)>0);if(i>16)return y}let b=a;while(a>-62){b=a-.1;if(D(x,b,z)>0)break;a=b}for(let i=0;i<5;i++){const m=(a+b)/2;D(x,m,z)>0?b=m:a=m}return a}
const topF=(x,z)=>flr(x,H(x,z)+.4,z);
function inBox(x,z){const b=(cx,cz,hx,hz)=>Math.abs(x-cx)<hx&&Math.abs(z-cz)<hz;if(rigNear(x,H(x,z),z,2)||b(SHOP[0],SHOP[2],3.95,2.75)||b(VITR[0],VITR[2],1.95,1)||b(KIOS[0],KIOS[1],1.62,1.18)||b(MILL[0],MILL[1],1.8,1.8)||jeepOn()&&b(JEEP[0],JEEP[1],1.7,2.3))return true;if(SITE!==1)return CAMP.some(c=>b(...c));return YARD.some(y=>S.yard[y.id]&&y.b.some(c=>b(...c)))}
// вес: под ногами всегда должна быть порода. Выкопали землю из-под ног — падает
function hpGrav(r,dt){if(r.hop||r.cl)return false;const q=r.p,g=flr(q[0],q[1]+.5,q[2]);if(r.air||q[1]-g>.34){r.air=1;r.v*=Math.exp(-dt*4);r.vy=Math.max(r.vy-19*dt,-16);q[1]+=r.vy*dt;if(q[1]<=g){q[1]=g;r.air=0;if(r.vy<-3.5&&len(sub(q,P.p))<16)puff(q,5,layerAt(H(q[0],q[2])-q[1]).p,.7);r.vy=0;r.v=0}return true}
 r.vy=0;const s=Math.sin(r.yaw)*.17,c=Math.cos(r.yaw)*.17,k=v=>clamp(v,g-.2,g+.2),m=(g+k(flr(q[0]+s,q[1]+.5,q[2]+c))+k(flr(q[0]-s,q[1]+.5,q[2]-c)))/3;q[1]+=clamp((m-q[1])*(1-Math.exp(-dt*11)),-3*dt,2.6*dt);return false}
// лезет по стенке: держится у породы, наверху переступает через край
function hpClimb(r,dt){const c=r.cl,q=r.p,dx=c.b[0]-q[0],dz=c.b[2]-q[2],l=Math.hypot(dx,dz)||1e-3,s=dx/l,k=dz/l;c.t+=dt;if(l>.12)turnTo(r,Math.atan2(dx,dz),dt);r.ph+=dt*5;r.v=0;
 if(!c.o&&q[1]<c.b[1]-.02){q[1]=Math.min(c.b[1],q[1]+dt*(1.35+.55*Math.sin(r.ph*2)));let f=0;while(f<l&&D(q[0]+s*f,q[1]+.25,q[2]+k*f)<=0&&D(q[0]+s*f,q[1]+1,q[2]+k*f)<=0)f+=.07;const m=clamp(Math.min(f,l)-.24,-.8*dt,1.2*dt);q[0]+=s*m;q[2]+=k*m}
 else{c.o=1;const m=Math.min(l,1.4*dt);q[0]+=s*m;q[2]+=k*m;if(l<.07){r.cl=null;r.v=.5}}
 if(c.t>40)r.cl=null}
function hpHop(r,dt){const h=r.hop;h.t+=dt/h.d;const t=Math.min(1,h.t);r.p=[lerp(h.a[0],h.b[0],t),lerp(h.a[1],h.b[1],t)+Math.sin(t*Math.PI)*h.h,lerp(h.a[2],h.b[2],t)];turnTo(r,Math.atan2(h.b[0]-h.a[0],h.b[2]-h.a[2]),dt);if(t>=1){r.hop=null;r.v=1.2}}
// свободно ли идти в сторону b на L метров
function hpFree(r,b,L){const q=r.p,s=Math.sin(b),c=Math.cos(b),in0=inBox(q[0],q[2]),ob=[P.p];for(const k of HK){if(HR[k]===r)break;if(HR[k])ob.push(HR[k].p)}for(let d=.35;d<=L+.01;d+=.35){const x=q[0]+s*d,z=q[2]+c*d;if(!gOk(x,z)||!in0&&inBox(x,z))return false;for(const o of ob){const e=Math.hypot(x-o[0],z-o[2]);if(e<.85&&e<Math.hypot(q[0]-o[0],q[2]-o[2])&&Math.abs(o[1]-q[1])<2){r.bp=1;return false}}}return true}
// направление выбирает раз в 0,18 с и держится выбранной стороны, пока прямой путь не откроется
function hpSteer(r,a,l,dt){r.nt-=dt;if(r.nt<=0){r.nt=.18;r.bp=0;if(hpFree(r,a,Math.min(l,r.det?2.1:1.4)))r.det=r.ho=0;else{const f=s=>{for(let o=.3;o<2.6;o+=.3)if(hpFree(r,a+o*s,1.05))return o;return 9};let o;if(r.det){o=f(r.det);if(o>8){r.det*=-1;o=f(r.det)}}else{const A=f(1),B=f(-1);r.det=A<=B?1:-1;o=Math.min(A,B)}if(o>8){r.det=0;return null}r.ho=o*r.det}}return a+r.ho}
function hpGo(r,a,sp,dt){turnTo(r,a,dt);r.v=near0(r.v,sp*clamp(1.2-Math.abs(wrapA(a-r.yaw))*.95),5*dt,8*dt);r.p[0]+=Math.sin(r.yaw)*r.v*dt;r.p[2]+=Math.cos(r.yaw)*r.v*dt}
function hpWalk(r,T,dt,sp=1.9){const q=r.p,dx=T[0]-q[0],dz=T[1]-q[2],l=Math.hypot(dx,dz);if(l<.42)return true;const a=Math.atan2(dx,dz),s=dx/l,c=dz/l,at=t=>[q[0]+s*t,q[2]+c*t];
 if(r.T!==T){r.T=T;r.bl=l;r.stk=0}r.stk+=dt;if(l<r.bl-.4){r.bl=l;r.stk=0}if(r.stk>9){r.stk=0;r.bl=l;r.thru=2}
 // в яме или напролом: идёт по дну, у стенки лезет наверх
 if(r.thru>0||H(q[0],q[2])-q[1]>.8){r.thru-=dt;if(topF(...at(.45))-q[1]>.65){let b=null;for(let t=.6;t<Math.max(1,Math.min(l,3.4));t+=.2){const g=topF(...at(t));if(g-q[1]>.65&&Math.abs(g-topF(...at(t+.3)))<.3){b=[at(t+.15)[0],g,at(t+.15)[1]];break}}if(!b){const e=at(.8);b=[e[0],topF(...e),e[1]]}r.cl={b,t:0};return false}hpGo(r,a,sp,dt);return false}
 const go=hpSteer(r,a,l,dt);if(go!=null){hpGo(r,go,sp*(l<1?.55+.45*l:1),dt);return false}
 r.v=near0(r.v,0,1,8*dt);r.nt=0;
 // дорогу загородил игрок: ждёт. Канаву перепрыгивает, широкую яму переходит по дну
 if(r.bp){r.stk+=dt*2;return false}for(let t=.9;t<=Math.min(l,3.1);t+=.2)if(gOk(...at(t))&&gOk(...at(Math.min(l,t+.4)))&&!inBox(...at(t))){const e=at(t+.15);r.hop={a:q.slice(),b:[e[0],topF(...e),e[1]],t:0,d:Math.max(.5,t/4.2),h:.35+t*.13};return false}
 r.thru=1.6;return false}
// по своему ходу: s — номер точки, дробный. Сам человек идёт следом за этой точкой, без скачков
function hpRide(k,r,to,dt){const m=S.crew[k].mine,n=mN(m)-1,q=r.p,pt=s=>{const i=clamp(Math.floor(s),0,Math.max(0,n-1));return mix3(mP(m,i),mP(m,Math.min(n,i+1)),clamp(s-i))},cs=s=>clamp(s,0,n);to=cs(to);r.s=cs(r.s);const f=to>=r.s?1:-1;let c=pt(r.s),off=Math.hypot(c[0]-q[0],c[2]-q[2]);
 if(r.s===to&&off<.06){r.v=0;return true}
 const w=pt(cs(r.s+f*1.2)),bl=Math.hypot(w[0]-P.p[0],w[2]-P.p[2])<.75&&Math.abs(q[1]-P.p[1])<1.8&&Math.hypot(q[0]-P.p[0],q[2]-P.p[2])>.45;if(bl&&(r.wt=(r.wt||0)+dt)<4){r.v=near0(r.v,0,1,7*dt);return false}if(!bl)r.wt=Math.max(0,(r.wt||0)-dt*.4);
 const g=e=>flr(e[0],Math.max(e[1],q[1])+.6,e[2]),A=pt(cs(r.s+f*.65));if(off<.5&&g(A)-q[1]>.65){let e=cs(r.s+f*1.2),b=pt(e);if(g(b)-q[1]<.4){e=cs(r.s+f*.65);b=A}r.cl={b:[b[0],g(b),b[2]],t:0};r.s=e;return false}
 r.v=near0(r.v,Math.min(1.55,.3+Math.abs(to-r.s)*1.8+off),5*dt,8*dt);if(off<.3)r.s=f>0?Math.min(to,r.s+r.v*dt/.72):Math.max(to,r.s-r.v*dt/.72);c=pt(r.s);const dx=c[0]-q[0],dz=c[2]-q[2],l=Math.hypot(dx,dz);if(l>1e-4){const e=Math.min(l,r.v*1.5*dt);q[0]+=dx/l*e;q[2]+=dz/l*e}
 const v=pt(cs(r.s+f*.8)),hx=v[0]-q[0],hz=v[2]-q[2];if(Math.hypot(hx,hz)>.2)turnTo(r,Math.atan2(hx,hz),dt);return false}
function hpHome(k,r){const c=S.crew[k];r.md='drop';r.t=3.2;const m=c.acc,room=boxCap()-S.box,add_=Math.max(0,Math.min(m,room));S.box+=add_;c.acc=0;c.n+=r.bag;const g=k==='r'?.35:.08,ge=r.bag>4&&Math.random()<g;if(m>=1)HLOG.unshift(`${HP[k].n}: ${r.bag} ${plSt(r.bag)}${ge?' и жеода':''}, тебе ${nf(add_)}`);HLOG.length=Math.min(4,HLOG.length);if(room<=m&&!BOXF){BOXF=1;say('Касса бригады полна. Забери деньги в мастерской',4)}r.bag=0;r.bat=HBAT[c.bt];hpGift(k);SAVE.local()}
function stepCrew(dt){if(!crewN())return;if(Math.abs(IN.mx)+Math.abs(IN.my)>.05||IN.act||IN.jump||Math.abs(P.yaw-(HR.y??0))>.002)hIdle=0;else hIdle+=dt;HR.y=P.yaw;const off=hIdle>180;
 for(const k of HK){const c=S.crew[k],r=HR[k];if(!c||!r)continue;if(!off)c.acc+=hpRate(k)*dt/300;const x=r.p[0],z=r.p[2];r.dig=0;
  if(r.hop)hpHop(r,dt);else if(r.cl)hpClimb(r,dt);else if(hpGrav(r,dt)){r.o=null;r.hit=0;r.nt=0}else if(!off)hpWork(k,c,r,dt);else r.v=0;
  // ноги переступают ровно настолько, насколько он сдвинулся. Позы перетекают, а не переключаются
  const mv=Math.hypot(r.p[0]-x,r.p[2]-z);if(!r.cl)r.ph+=mv*3.1;const e=1-Math.exp(-dt*9),to=(n,v)=>{r[n]+=(v-r[n])*e};to('gw',!r.cl&&!r.hop&&!r.air?clamp(mv/dt/.9):0);to('dw',r.dig);to('fw',r.hop||r.air?1:0);to('cw',r.cl&&!r.cl.o?1:0)}}
function hpWork(k,c,r,dt){const gate=.7*(k==='m'?-1:k==='g'?1:0);
 if(r.md==='drop'){turnTo(r,Math.PI,dt);r.v=0;r.t-=dt;if(r.t<=0){if(c.mine?.end)c.mine=null;r.md='go';r.via=null}}
 else if(r.md==='go'){if(!c.mine){r.v=0;r.q-=dt;if(r.q>0)return;c.mine=hpSpot(k);if(!c.mine){r.q=6;return}}const p0=mP(c.mine,0);r.via??=[...(r.p[2]<-21.3?[[gate,-22.7],[gate,-19.8]]:[]),[p0[0],p0[2]]];if(hpWalk(r,r.via[0],dt)){r.via.shift();if(!r.via.length){r.md='down';r.s=0;r.via=null}}}
 else if(r.md==='down'){if(hpRide(k,r,mN(c.mine)-1,dt)){r.md='dig';r.sw=0;r.hit=0;r.o=null}}
 else if(r.md==='dig'){const m=c.mine;if(r.bag>=HBAG[c.bg]||r.bat<=0||m.end){r.o=null;r.md='up';return}
  if(!r.o){if(!hpRide(k,r,mN(m)-1,dt))return;// пол ушёл вниз: ход продолжается оттуда, где он теперь стоит
   if(Math.abs(mP(m,mN(m)-1)[1]-r.p[1])>.4){mAdd(m,r.p);r.s=mN(m)-1}r.q-=dt;if(r.q>0)return;const o=hpNext(k);if(o==='wait'){r.q=1.2;return}if(!o){m.end=1;return}r.o=o;r.hit=0;r.sw=0}
  turnTo(r,r.o.h,dt);r.v=0;r.bat-=dt;r.dig=1;const T_=c.pk>=3?.42:.95,pr=r.sw;r.sw+=dt/T_;if(pr<.62&&r.sw>=.62){r.hit++;const fin=r.hit>=HSW[c.pk]*(c.pk>=3?2:1);hpFx(k,r,fin);if(fin){hpDig(k,r,r.o);r.o=null;r.q=Math.random()<.22?2.4:.05}}if(r.sw>=1)r.sw-=1}
 else if(r.md==='up'){if(hpRide(k,r,0,dt)){r.md='home';r.via=[[gate,-19.8],[gate,-22.7],HDP[k]]}}
 else if(r.md==='home'){if(hpWalk(r,r.via[0],dt)){r.via.shift();if(!r.via.length)hpHome(k,r)}}}
// Степаныч и Пингвин приносят настоящие камни на склад
function hpGift(k){if(SITE!==3||k==='r')return;const d1=LAYERS[Math.min(4,T2[S.t2].rch+1)].y,tt=k==='g'?[d1>=20?4:3]:d1>=30?[5,5,5,6,7]:d1>=20?[3,4]:[2,3],t=tt[Math.random()*tt.length|0];if(k==='g'&&Math.random()<.35)return;for(let q=0;q<900;q++){const i=Math.random()*IT.n|0;if(IT.s[i]===T_GONE||IT.t[i]!==t||seen.has(i)||-IT.y[i]>d1+(k==='m'?12:10))continue;extract(i);S.stash.push(i);HLOG.unshift(`${HP[k].n} положил на склад: ${TYPES[t].n.toLowerCase()}`);HLOG.length=Math.min(4,HLOG.length);if(len(sub(HR[k].p,P.p))<30)say(`${HP[k].n} принёс на склад ${TYPES[t].n.toLowerCase()}`,2.6);return}}
// заряд Тамары
const tamW=()=>Math.max(0,600-(S.t-(S.tamT??-1e9)));
function tamGo(){if(SITE!==2||!S.crew.r)return;if(tamW()>0){say('Тамара ещё готовит заряд: '+mmss(tamW()),2.4);return AU.no()}closeSheet();S.tamT=S.t;S.dyn++;armDyn();P.big=1;say('Тамара даёт свой заряд. Ставь его, куда надо',3.5)}
const petLk=r=>{const a=len(sub(r.p,P.p))<7?wrapA(Math.atan2(P.p[0]-r.p[0],P.p[2]-r.p[2])-r.yaw):9;return Math.abs(a)<1.6?clamp(a,-.9,.9):.3*Math.sin(T0*.7)};
const nearCrew=()=>{if(!S?.crew)return'';let b='',d=3.5;for(const k of HK)if(S.crew[k]&&HR[k]){const l=len(sub(HR[k].p,P.p));if(l<d){d=l;b=k}}return b};
// имя над головой: табличка всегда одна и та же, вблизи на неё можно нажать. Сквозь породу не показывается
function crewTags(){const near=nearCrew(),iv=crewN()?invR(view.m):null,ty=Math.tan(view.fov/2),asp=W/HH;for(const k of HK){const e=$('hT'+k),r=iv&&S.crew[k]&&HR[k];let on=false;if(r){const h=add(r.p,[0,HPL[k].h||(k==='g'?2.06:2.02),0]),c=xf(iv,h),l=len(c);if(c[2]<-.4&&l<17){const x=(.5+.5*c[0]/(-c[2]*ty*asp))*W,y=(.5-.5*c[1]/(-c[2]*ty))*HH;if(x>-60&&x<W+60&&y>-40&&y<HH+30){on=true;const a=eye(),d=sub(h,a),L=len(d);for(let t=.4;t<L-.35;t+=.3)if(D(a[0]+d[0]*t/L,a[1]+d[1]*t/L,a[2]+d[2]*t/L)>.05){on=false;break}
    if(on){const n=k===near;if(e._n!==n){e._n=n;e.className=n?'nr':'';e.textContent=HP[k].n}const yy=clamp(y,80,HH-20);e.style.transform=`translate(${x.toFixed(1)}px,${yy.toFixed(1)}px) translate(-50%,-100%) scale(${clamp(1.12-l*.035,.62,1).toFixed(2)})`;e.style.opacity=clamp((17-l)/4).toFixed(2)}}}}if(e.hidden===on)e.hidden=!on}}
// карточка помощника: что делает и сколько несёт. Нанимать, забирать деньги и покупать можно только в мастерской
const hpNow=(k,r)=>{const d=H(r.p[0],r.p[2])-r.p[1];return hIdle>180?'Отдыхает, ждёт тебя':r.cl?'Выбирается из ямы':{go:S.crew[k].mine?'Идёт к своей яме':'Выбирает новое место',down:'Спускается в яму',dig:d>.7?`Копает на глубине ${d.toFixed(1).replace('.',',')} м`:'Копает у поверхности',up:'Поднимается наверх',home:'Несёт камни в мастерскую',drop:'Сдаёт камни в мастерской'}[r.md]};
function openHelper(k){const c=S.crew[k],r=HR[k],h=HP[k];if(!c||!r)return;needCrewTh();mode='vitr';stopIn();const sh=hpPay(k),me=r.bag?Math.floor(c.acc):0,q=h.say[Math.random()*h.say.length|0],lv=g=>`<div class="rw"><span>${cgN(k,g)}</span><div class="pip">${CGR[g].p.map((_,i)=>`<i class="${i<c[g]?'on':''}"></i>`).join('')}</div></div>`;
 pan(h.n,`<div class="scr hc"><div class="hc1">${TH.crew?.[k+'f']?`<img alt="" src="${TH.crew[k+'f']}">`:''}<div><b>${hpNow(k,r)}</b><p>«${q}»</p></div></div><div class="hc2"><div><small>В рюкзаке</small><b>${r.bag}<s>из ${HBAG[c.bg]}</s></b></div><div><small>Камней на сумму</small><b>${ic('coin')}${nf(Math.floor(me*100/sh))}</b></div><div><small>Твоя доля ${sh}%</small><b>${ic('coin')}${nf(me)}</b></div></div><div class="rws"><div class="rw"><span>Аккумулятор</span><b>${Math.round(clamp(r.bat/HBAT[c.bt])*100)}%</b></div><div class="rw"><span>Всего продал камней</span><b>${nf(c.n)}</b></div>${lv('pk')}${lv('bg')}<div class="rw"><span>${cgN(k,'hl')}</span><b>${c.hl?'Есть':'Нет'}</b></div><div class="rw"><span>В кассе бригады</span><b>${nf(S.box)} из ${nf(boxCap())}</b></div></div><p class="mu">Донесёт камни, и деньги упадут в кассу в мастерской.</p></div>${SITE===2&&k==='r'?`<div class="btns"><button class="act" data-a="tam">${tamW()>0?'Заряд будет через '+mmss(tamW()):'Взять заряд'}</button></div>`:''}`,1)}
// ───────── отрисовка ─────────
let LODH=4.6;function crewPush(cam){if(mode==='trailer'||!crewN()||!ME.crewOK)return[];const O=[ME.hpSack,...ME.hpTool];for(const m of O)m.n=0;for(const k of HK){const M_=ME.crew[k],c=S.crew[k],r=HR[k],L=Object.values(M_);for(const m of L)m.n=0;if(!c||!r||len(sub(r.p,cam))>70)continue;O.push(...L);const s=Math.max(.03,skyV(r.p[0],r.p[1]+1.2,r.p[2]));if(HPL[k].pet){const B=mmm(mT(...r.p),mRy(r.yaw));for(const[m,x]of PET[HPL[k].pet].parts({ph:r.ph,gw:r.gw,dw:r.dw,fw:r.fw,cw:r.cw,sw:r.sw,bg:c.bg,hl:c.hl,ly:r.ly=(r.ly||0)+(petLk(r)-(r.ly||0))*.10,far:len(sub(r.p,cam))>LODH}))push(m,mm(B,x),1,1,1,s);continue}const lk=len(sub(r.p,P.p))<7&&mode!=='trailer'?wrapA(Math.atan2(P.p[0]-r.p[0],P.p[2]-r.p[2])-r.yaw):9;r.ly=(r.ly||0)+((Math.abs(lk)<1.5?clamp(lk,-.95,.95):.22*Math.sin(T0*.31))-(r.ly||0))*.10;const R=hpPose(k,{ly:r.ly,ph:r.ph,gw:r.gw,dw:r.dw,fw:r.fw,cw:r.cw,sw:r.sw,drill:c.pk>=3}),B=mmm(mT(...r.p),mRy(r.yaw)),p=(m,x)=>push(m,mm(B,x),1,1,1,s);
  for(const[m,x]of hpParts(k,R,c.pk,c.hl,len(sub(r.p,cam))>LODH))p(m,x);if(r.bag>0){const f=clamp(r.bag/HBAG[c.bg]),e=(.62+.45*f)*(k==='r'?.8:1);p(ME.hpSack,mmm(R.body,mT(0,1.08,-(LOOK[lkI(k)].fig?.back||.20)-.115*e),mRz(.08),mS(e)))}}return O}
function crewLights(cam){const o=[];if(mode==='trailer'||!crewN())return o;for(const k of HK){const c=S.crew[k],r=HR[k];if(!c||!r)continue;const d=len(sub(r.p,cam)),dep=H(r.p[0],r.p[2])-r.p[1];if(d>24||dep<1.2&&DAY.lum>.4)continue;const f=[Math.sin(r.yaw),0,Math.cos(r.yaw)];o.push([d-4,add(r.p,add([0,1.55,0],mul(f,.7))),c.hl?7:4,c.hl?[3,2.5,1.8]:[1.5,.9,.45]])}return o}
