// ───────── ларёк: бусты. Цена растёт с инструментом: шесть чисел, от детской лопатки до плазмы ─────────
const BST={
 x2:{n:'Счастливая монета',s:'Каждый камень, который поднимешь, стоит вдвое дороже. На жеоды не действует.',p:[60,150,400,1800,4000,9000],d:300,e:'Монета больше не везёт'},
 tea:{n:'Термос с чаем',s:'Заряда уходит вдвое меньше: и на копание, и на фонарь, и на сканер, и на полёт.',p:[40,100,270,1200,2700,6000],d:300,e:'Чай кончился'},
 pie:{n:'Горячий пирожок',s:'Копаешь в полтора раза быстрее любым инструментом.',p:[40,90,230,1000,2200,5000],d:300,e:'Пирожок съеден'},
 mag:{n:'Магнит',s:'Открытая руда рядом сама летит в рюкзак. Простой камень не трогает, чтобы не забивать место.',p:[30,60,150,600,1300,3000],d:300,e:'Магнит разрядился'},
 eye:{n:'Кошачий глаз',s:'Под землёй всё видно без фонаря, и заряд на это не тратится.',p:[30,50,120,400,900,2000],d:300,e:'Кошачий глаз погас'},
 rod:{n:'Лоза',s:'Стрелка наверху ведёт к трём жеодам, начиная с ближайшей. Работает, пока не найдёшь все три.',p:[100,150,300,800,1500,2500]},
 cell:{n:'Батарейка',s:'Возвращает половину заряда прямо в шахте. Когда заряд почти кончится, внизу появится кнопка.',p:[20,70,240,700,1900,4800]}};
const BK=Object.keys(BST),BMAX=3,CELLS=2,X2W=600;
const bOn=k=>(S?.bst?.[k]||0)>0,bN=()=>BK.filter(k=>BST[k].d&&bOn(k)).length,bP=k=>SITE>1?nz(BST[k].p[4]*F2[S.t2]):BST[k].p[S.tool],mmss=t=>Math.floor(Math.ceil(t)/60)+':'+String(Math.ceil(t)%60).padStart(2,'0'),
 eK=()=>(bOn('tea')?.5:1)*(1-.07*pk('en'))*(P.hot?2-.3*pk('heat'):1)*coldK(),pK=()=>(bOn('pie')?1.5:1)*(1+.08*pk('dig')),needE=()=>(SITE>1?e2():toolE(S.tool))*eK(),isOre=i=>SITE>1||IT.t[i]>0,tO=()=>SITE===3?40:SITE>1?20:0;
const plG=n=>n===1?'к одной жеоде':`к ${n===2?'двум':'трём'} жеодам`;
// почему сейчас нельзя купить: пусто значит можно
function bWhy(k){const B=BST[k];if(B.d){if(bOn(k))return'Работает ещё '+mmss(S.bst[k]);if(bN()>=BMAX)return'Больше трёх сразу нельзя';if(k==='x2'){const w=X2W-(S.t-(S.x2t??-1e9));if(w>0)return'Следующая через '+Math.ceil(w/60)+' мин'}return''}
 if(k==='rod')return S.rodN>0?'Ведёт ещё '+plG(S.rodN):'';return S.cell>=CELLS?SITE===3?'С собой только два':'С собой только две':''}
function bBuy(k){const p=bP(k);if(bWhy(k)||S.money<p)return AU.no();S.money-=p;if(BST[k].d){S.bst[k]=BST[k].d;if(k==='x2')S.x2t=S.t}else if(k==='rod'){S.rodN=3;RT=null}else S.cell++;AU.buy();vib('ok');SAVE.local()}
// камни, поднятые под монетой: номер запоминается, цена удваивается один раз
let DBL=new Set();
function dblTidy(){const q=new Set([...S.bag,...S.stash,...Object.values(S.vit)]);S.dbl=S.dbl.filter(i=>q.has(i));DBL=new Set(S.dbl)}
// лоза: ближайшая жеода, которую возьмёт твой инструмент
let RT=null,RTt=0,GEOL=null;
function rodAim(){if(!(S.rodN>0))return null;if(!GEOL){GEOL=[];for(let i=0;i<IT.n;i++)if(isGeo(i)&&Math.max(Math.abs(IT.x[i]),Math.abs(IT.z[i]))<18.4)GEOL.push(i)}
 if(RT!=null&&IT.s[RT]===T_GONE)RT=null;if(RT==null||T0>RTt){RTt=T0+1.5;let b=null,bd=1e9;for(const i of GEOL){if(IT.s[i]===T_GONE||!canL(lyI(-IT.y[i])))continue;const d=len(sub([IT.x[i],IT.y[i],IT.z[i]],P.p));if(d<bd){bd=d;b=i}}if(RT==null||b!=null&&bd<len(sub([IT.x[RT],IT.y[RT],IT.z[RT]],P.p))-4)RT=b}
 return RT}
function rodGoal(){const i=rodAim();if(i==null)return null;const p=[IT.x[i],IT.y[i],IT.z[i]],q=sub(p,eye()),h=Math.round(Math.hypot(q[0],q[2])),v=Math.round(Math.abs(q[1]));return{t:`Жеода: ${h} м${v>0?(q[1]<0?', ниже на ':', выше на ')+v:''}`,p}}
const cellOk=(d)=>SITE===3?S.cell>0&&P.uw&&(P.o2??1)<.45:S.cell>0&&d>1&&S.en<enMax()*.15;
function useCell(){if(!(S.cell>0))return;S.cell--;if(SITE===3){P.o2=1;AU.buy();vib('ok');AU.via('cave',()=>AU.noise(1800,.8,.3,.9,'bandpass',0,.2));say('Полный баллон воздуха',2);return SAVE.local()}S.en=Math.min(enMax(),S.en+enMax()*.5);AU.buy();vib('ok');stuckOff();say('Батарейка: плюс половина заряда',2.2);SAVE.local()}
let magT=0;
function stepBoost(dt,d){if(d>1)for(const k of BK)if(BST[k].d&&bOn(k)){S.bst[k]=Math.max(0,S.bst[k]-dt);if(!S.bst[k]){say(BST[k].e,2.4);AU.tone(520,.10,.5,'triangle',0,.4,260)}}
 magT-=dt;if(magT<0&&bOn('mag')&&d>.4&&bagN()<bagMax()){magT=.17;const e=add(P.p,[0,.95,0]);let b=null,bd=2.5;for(const i of itemsNear(...e,2.6)){if(!seen.has(i)||!isOre(i))continue;const q=sub([IT.x[i],IT.y[i],IT.z[i]],e),l=len(q);if(l>=bd)continue;let ok=1;for(let t=.3;t<l-IT.r[i]*1.1;t+=.18)if(D(e[0]+q[0]*t/l,e[1]+q[1]*t/l,e[2]+q[2]*t/l)>.03){ok=0;break}if(ok){bd=l;b=i}}if(b!=null)grab(b)}}
// ───────── особые инструменты ─────────
const SPN={chis:'Стамеска',chain:'Кирка на цепи',fist:'Паровой кулак',wdg:'Клинья',hyd:'Гидропушка',thr:'Термобур',saw:'Канатная пила',res:'Резонатор'},CHR=7,SA={on:0,t:0,h:false,c:0,rel:0,beep:0,fly:null};
const heldSp=()=>S?.spt&&spL().includes(S.spt)&&spOwn(S.spt)?S.spt:'',heldId=()=>P.arm?6:P.rg?-1:heldSp()?7+SPM.indexOf(S.spt):S.tool;
const saOff=()=>{SA.on=SA.t=SA.c=SA.rel=0;SA.fly=null;HYD=null;WG.length=0;TR.pts=[];TR.q=0;TR.cur=null;swOff();RS.on=RS.fl=0};
// ── колесо выбора: зажал кнопку смены, повёл пальцем на предмет, отпустил. Короткое нажатие берёт прошлый предмет ──
let WH=null,WHP=null;
const curK=()=>P.arm?'dyn':P.rg?'rig':heldSp(),whAny=()=>spL().some(spOwn)||S.dyn>0||!!P.arm||SITE>1&&rigFree()>=0,
 whS=()=>[{k:'',n:TOOLS[S.tool].n,t:'Копает и собирает',img:TH.tool[S.tool],ok:1},...spL().map(k=>({k,n:SPN[k],t:{chis:'Режет ступеньки',chain:`Достаёт до ${CHR} м`,fist:'Держи и отпусти',wdg:'Три клина и удар',hyd:'Смывает мягкое',thr:'Раскали и отпусти',saw:'Два угла',res:'Поймай ноту',trc:'Топит фирн',aug:'Ход на 5 метров',cry:'Морозит лёд и воду',hrp:'Бьёт под водой',lns:'Света на '+Math.floor(S.lens||0)}[k],img:TH.gear[k],ok:spOwn(k)})),{k:'dyn',n:'Динамит',t:'Осталось '+S.dyn,img:TH.gear.dyn,ok:S.dyn>0||!!P.arm,c:S.dyn},...(SITE>1?[{k:'rig',n:rigN(),t:'Выбери место',w:S.rigs.length?'Уже стоит':'',img:TH.rig||'data:image/gif;base64,R0lGODlhAQABAAAAACw=',ok:rigFree()>=0,c:S.rigs.filter(r=>!r.on).length}]:[]),...(SITE===3?[{k:'stove',n:'Печка',t:'Осталось '+S.nst,w:'Печки кончились',img:TH.gear.stove,ok:S.nst>0,c:S.nst}]:[])];
function whPick(k){const c=curK();if(k===c)return;if(k==='dyn'){if(!S.dyn){say('Динамит кончился. Купи в мастерской',2);return AU.no()}WHP=c;armDyn();if(P.arm&&S.boom)say('Динамит',1.1)}else if(k==='stove')placeStove();else if(k==='rig'){if(rigFree()<0){say(S.rigs.length?rigN()+' уже стоит. Снять можно у самой машины':'Продаётся в мастерской',2.4);return AU.no()}WHP=c;P.arm=0;sw=null;saOff();needRig(1);P.rg=1;AU.noise(2100,2,.12,.06);say('Выбери ровное место и нажми красную кнопку',3)}else{if(k&&!spOwn(k)){say(SPN[k]+': купи в мастерской',2);return AU.no()}WHP=c;swapTool(k)}vib('light')}
function whTap(){const c=curK(),L=whS().filter(q=>q.ok).map(q=>q.k);if(L.length<2)return;const k=WHP!=null&&WHP!==c&&L.includes(WHP)?WHP:L[(L.indexOf(c)+1)%L.length];whPick(k);if(!CFG.wh){CFG.wh=1;cfg();say('Зажми кнопку, чтобы выбрать из всех',3)}}
function swapTool(k){const L=['',...spL().filter(spOwn)];if(k===undefined&&L.length<2)return;S.spt=k!==undefined?k:L[(L.indexOf(heldSp())+1)%L.length];saOff();sw=null;P.arm=P.rg=0;AU.noise(2100,2,.12,.06);AU.tone(S.spt?760:560,.06,.12);say(S.spt?SPN[S.spt]:TOOLS[S.tool].n,1.1)}
Object.assign(SPN,{trc:'Горелка',aug:'Шнек',cry:'Криопушка',hrp:'Гарпун',lns:'Линза сияния'});
const lowE=e=>{if(S.en>=e)return false;say(S.en<(SITE>1?e2('')*eK():needE())?'Заряд кончился. Подзарядись в мастерской':'На такой удар заряда не хватит',2.6);AU.no();IN.lk=1;return true},whiff=()=>AU.via('dig',()=>AU.noise(1100,.6,.05,.12));
const outside=p=>{if(Math.max(Math.abs(p[0]),Math.abs(p[2]))>19.2||p[1]<-60){say('Дальше порода участка кончается');return true}return false};
function stepSpec(dt,k){dt*=pK();const pickUp=()=>{if(TG&&TG.k!=='rock'&&TG.t<=val('reach')+.8){if(IN.actT<=0&&take())IN.actT=.24;return true}return false};
 if(k==='chis'){if(SA.on){SA.t+=dt;if(!SA.h&&SA.t>=.22){SA.h=true;chisHit()}if(SA.t>=.52)SA.on=0}else if(IN.act&&!pickUp()){SA.on=1;SA.t=0;SA.h=false}return}
 if(k==='wdg'){if(SA.on){SA.t+=dt;if(!SA.h&&SA.t>=.20){SA.h=true;wdgHit()}if(SA.t>=.46)SA.on=0}else if(IN.act&&!pickUp()){SA.on=1;SA.t=0;SA.h=false}return}
 if(k==='hyd')return hydStep(dt,pickUp);if(k==='thr')return thrStep(dt,pickUp);if(k==='saw')return sawStep(dt,pickUp);if(k==='res')return resStep(dt,pickUp);if(SITE===3&&ST3[k])return ST3[k](dt,pickUp);
 if(k==='chain'){const F_=SA.fly;if(F_){F_.t+=dt*(F_.back?21:25);if(F_.t>=F_.l){if(F_.back){SA.fly=null;SA.on=0;IN.actT=.10;AU.via('dig',()=>AU.tone(1500,.08,.10,'triangle',0,.1,900))}else{chainHit(F_);F_.back=true;F_.t=0}}return}
  if(SA.on){SA.t+=dt;if(SA.t>=.16){const T_=TG&&(TG.k==='rock'||TG.k==='item')?TG:null,e=eye(),d=dirOf(P.yaw,P.pitch);SA.fly={t:0,l:Math.max(.6,T_?T_.t:CHR),e,d,hit:T_,back:false};AU.via('dig',()=>{AU.noise(1500,1.2,.14,.22,'bandpass',0,.15,3400);for(let i=0;i<5;i++)AU.tone(2300+Math.random()*900,.018,.05,'square',i*.045,.1)})}return}
  if(IN.act&&IN.actT<=0&&!pickUp()){if(lowE(2*needE()))return;SA.on=1;SA.t=0}return}
 // кулак: держишь и копишь, отпускаешь и бьёшь
 if(SA.rel){SA.rel+=dt;if(!SA.h&&SA.rel>.07){SA.h=true;fistHit(SA.c)}if(SA.rel>.38)SA.rel=SA.c=0;return}
 if(IN.act){if(!SA.c&&pickUp())return;if(!SA.c&&lowE(1.5*needE()))return;const o=SA.c;SA.c=Math.min(1.5,SA.c+dt);SA.beep-=dt;if(SA.beep<0&&SA.c<1.5){SA.beep=.16;AU.via('dig',()=>{AU.noise(2600+900*SA.c,1.2,.05+.05*SA.c,.12,'bandpass',0,.1);AU.tone(120+170*SA.c,.05,.14,'triangle',0,.1)})}if(o<1.5&&SA.c>=1.5){AU.via('dig',()=>AU.clank(0,.35,300));vib('medium')}
  if(Math.random()<dt*(8+22*SA.c)){const m=mm(view.m,mT(.16,-.10,-.42));part(xf(m,[rn(.02),0,rn(.02)]),[rn(.25),.5+Math.random()*.5,rn(.25)],.5,.05,mul([.85,.85,.88],Math.max(.25,skyS)),.16,-.05,0,.35)}}
 else if(SA.c>0){SA.rel=1e-4;SA.h=false}}
// ступенька: ровный пол, ниша в рост. Всегда выше ног, поэтому вниз ею не прокопаться
function chisHit(){if(!TG||TG.k!=='rock')return whiff();const n=[TG.n[0],0,TG.n[2]],l=len(n);if(l<.55){say('Стамеска режет ступеньки в стене. Наведи прицел на стену перед собой',3);return AU.no()}
 const p=TG.p;if(outside(p))return;const L=layerAt(H(p[0],p[2])-p[1]);if(SITE>1?!canL(lyI(Math.max(0,H(p[0],p[2])-p[1]))):TOOLS[S.tool].pw/L.hard<.36){say('Твёрдо. Сначала нужен основной инструмент мощнее',3);return AU.no()}if(lowE(2*needE()))return;
 const u=mul(n,-1/l),ft=P.p[1],fy=clamp(p[1]-.35,ft+.45,ft+1.0),at=(t,y)=>[P.p[0]+u[0]*t,y,P.p[2]+u[2]*t];let t0=9;for(const h of[.40,.90,1.34]){let t=0;for(;t<2.6;t+=.05)if(D(...at(t,fy+h))>0)break;t0=Math.min(t0,t)}
 if(t0>.84){say(t0<1.5?'Ступенька уже есть, запрыгивай. Или подойди к стене вплотную':'Далеко. Подойди к стене вплотную',2.4);IN.lk=1;return AU.no()}
 let got=0;for(const h of[.40,.90,1.34])got+=dig(...at(t0+.12,fy+h),.45,fy);
 // над головой и по пути к ступеньке тоже свободно, иначе не запрыгнуть
 for(const t of[0,(t0+.12)*.5])for(const h of[.85,1.32])got+=dig(...at(t,fy+h),.42,ft+1.05);
 const c=at(t0+.1,fy+.8);if(got>0){for(const q of crumbs(...c,.9))dig(...q,-1e9);refreshItems(...c,1.6);puff(p,8,L.p);chip(p,TG.n,L.p,14,1);S.en=Math.max(0,S.en-2*needE());S.digs++;IN.lk=1;P.shake=Math.max(P.shake,.25);AU.dig(L.hard,P.sky<.35);AU.via('dig',()=>AU.tone(1900,.07,.16,'triangle',0,.25,1500));vibRock(L.hard)}else whiff()}
function chainHit(F_){const T_=F_.hit;if(!T_)return whiff();if(T_.k==='item'){if(IT.s[T_.i]===T_GONE||!seen.has(T_.i))return;if(bagN()>=bagMax()){say('Рюкзак полон. Неси добычу в мастерскую');AU.no();IN.lk=1;return}S.en=Math.max(0,S.en-2*needE());AU.via('dig',()=>AU.tone(1700,.10,.2,'triangle',0,.3,1200));return grab(T_.i)}
 const g=bite(T_.p,T_.d,T_.n,P.p[1]);AU.via('dig',()=>AU.clank(0,.16,420));if(g>0){S.en=Math.max(0,S.en-2*needE());S.digs++;P.shake=Math.max(P.shake,.12)}}
function digBig(c,R,clip){if(R<=1.6)return dig(...c,R,clip);let got=dig(...c,1.6,clip);const m=R-1.35;for(let i=0;i<14;i++){const y=1-2*(i+.5)/14,a=i*2.399,q=Math.sqrt(1-y*y);got+=dig(c[0]+Math.cos(a)*q*m,Math.max(-60,c[1]+y*m),c[2]+Math.sin(a)*q*m,1.35,clip)}return got}
function fistHit(c){let k=clamp(c/1.5);const T_=rim()||TG,n1=needE();k=Math.min(k,clamp((S.en/n1-1.5)/4.5));AU.via('dig',()=>AU.noise(700,.7,.22+.2*k,.35,'lowpass',0,.2,180));for(let i=0;i<10+20*k;i++){const m=mm(view.m,mT(.16+rn(.03),-.10+rn(.03),-.5));part(xf(m,[0,0,0]),[rn(1.2),.3+Math.random(),rn(1.2)],.6+Math.random()*.4,.07,mul([.85,.85,.88],Math.max(.25,skyS)),.18,-.05,0,.5)}
 if(!T_||T_.k!=='rock')return whiff();const p=T_.p,d=T_.d;if(outside(p))return;const dep=H(p[0],p[2])-p[1],L=layerAt(dep),q=TOOLS[S.tool].pw/L.hard,R=Math.min(2.2,toolR(S.tool)*digK(q)*lerp(1.15,2,k)),feet=P.p[1],wall=d[1]>-.5&&p[1]>feet+.12,o=add(p,mul(d,R*.45)),got=digBig(o,R,wall?feet+.02:-1e9);
 if(got>0){for(const q of crumbs(...o,R))dig(...q,-1e9);refreshItems(...o,R+.8);if(dep<R+.6)cutGrass(p[0],p[2],R*1.05);S.en=Math.max(0,S.en-lerp(1.5,6,k)*n1);S.digs++;puff(p,8+14*k,L.p,1+k);chip(p,T_.n||mul(d,-1),L.p,14+34*k,1+k);P.shake=Math.max(P.shake,.35+.75*k);AU.dig(L.hard,P.sky<.35);AU.via('dig',()=>AU.boom(.30+.55*k));vib(k>.6?'heavy':'medium');if(q<.39)say('Порода почти не поддаётся. Нужен инструмент мощнее',3)}}
// поза в руке
function specPose(id){let px=.205,py=-.175,pz=-.42,rx=-.95,ry=.14,rz=.22;
 if(id===7){const t=SA.on?SA.t/.52:-1;if(t>=0){const a=t<.36?sstep(0,.36,t):0,b=t>=.36?(t<.46?sstep(.36,.46,t):1-sstep(.46,1,t)):0;pz+=a*.10-b*.20;rx-=b*.22;py+=b*.05;px-=b*.05}}
 else if(id===8){px=.215;py=-.185;pz=-.47;rx=-.52;ry=.16;rz=.30;const f=SA.fly,a=SA.on&&!f?sstep(0,.16,SA.t):0,b=f?(f.back?1-sstep(.5,1,f.t/f.l):Math.min(1,.4+f.t*.6)):0;rx+=a*.75-b*.62;py+=a*.08-b*.01;pz+=a*.05-b*.10}
 else if(id===10){const t=SA.on?SA.t/.46:-1;if(t>=0){const a=t<.36?sstep(0,.36,t):0,b=t>=.36?(t<.5?sstep(.36,.5,t):1-sstep(.5,1,t)):0;rx+=.33+a*.95-b*.62;pz+=a*.05-b*.13;py+=a*.07-b*.03;px-=b*.05}else rx+=.33}
 else if(id>=11){px=.165;py=-.122;pz=-.42;rx=-1.24;ry=.15;rz=.05;const k=id===13?(SW.box?1:0):id===14?(RS.on?.6:RS.fl>0&&RS.hit?-2.2*RS.fl:0):SA.c;pz+=.045*k;px+=rn(.0016*k);py+=rn(.0016*k)}
 else{px=.150;py=-.128;pz=-.47;rx=-1.10;ry=.22;rz=-.04;const k=SA.c/1.5,r=SA.rel?SA.rel/.38:0,b=r?(r<.2?sstep(0,.2,r):1-sstep(.2,1,r)):0;if(!r){pz+=.085*sstep(0,1,k);py-=.012*k;px+=rn(.0028*k);py+=rn(.0028*k)}else{pz+=.085*(1-sstep(0,.12,r))-.24*b;py+=.035*b;px-=.05*b}}
 return[px,py,pz,rx,ry,rz]}
// голова кирки в полёте и звенья за ней. Рука рисуется своей перспективой, поэтому конец цепи пересчитан под неё
function chainPush(cam){const f=SA.fly;ME.xhead.n=ME.link.n=0;if(!f||heldSp()!=='chain')return[];const m=view.toolM||I4(),h0=xf(m,[0,.34,0]),q=Math.tan(view.fov/2)/Math.tan(.43),a=xf(view.m,[h0[0]*q,h0[1]*q,h0[2]]),b=add(f.e,mul(f.d,f.back?f.l:f.l)),k=clamp(f.t/f.l),p=f.back?mix3(b,a,k):mix3(a,b,k),d=sub(p,a),l=len(d),s=Math.max(.02,skyV(...p));if(l<.08)return[];
 push(ME.xhead,mmm(mAlong(p,f.d),mRx(f.back?.4:f.t*3.2),mS(1.55),mT(0,-.345,0)),1.15,1.15,1.15,s);const n=Math.min(108,Math.ceil(l/.062));for(let i=0;i<n;i++){const t=(i+.5)/n,w=Math.sin(t*Math.PI)*(f.back?.10:.05)*Math.min(1,l/3);push(ME.link,mmm(mAlong(add(add(a,mul(d,t)),[0,-w+Math.sin(t*22+T0*20)*.012,0]),d),mRy(i%2?1.57:0),mS(1.05)),1.1,1.1,1.1,s)}return[ME.xhead,ME.link]}
