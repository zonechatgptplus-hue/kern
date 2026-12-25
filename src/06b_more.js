// ───────── динамит ─────────
// цена растёт вместе с инструментом: заряд становится сильнее. Меньше трети ценности камней, что вскрывает взрыв, стоить не должен,
// иначе динамит печатает деньги (расчёт: eco.js)
const DYN_PR=[350,450,750,1500,3000,4000],dynP=()=>DYN_PR[S.tool],DYN_MAX=3,FUSE=3.4,bombs=[],blasts=[];
const armed=()=>!!P.arm;
function armDyn(){if(P.arm){P.arm=0;AU.ui();return}if(!S.dyn){say('Динамит продаётся в мастерской по '+nf(dynP()));return AU.no()}P.arm=1;sw=null;AU.noise(1700,2,.18,.09);AU.tone(300,.10,.14,'triangle');if(!S.boom)say('Красная кнопка ставит заряд, а если стена далеко, бросает. Потом отбегай',4)}
function plantDyn(){// у стены заряд ложится под прицел, дальше его бросаешь
 const d=dirOf(P.yaw,P.pitch),far=!TG,n=far?[0,1,0]:TG.n||mul(TG.d||d,-1),p=far?add(eye(),mul(d,.55)):add(TG.p,mul(n,.05));if(far&&D(...p)>-.05)return;if(Math.max(Math.abs(p[0]),Math.abs(p[2]))>18.8||p[1]<-59.5){say('Взрывать можно только на своём участке');return AU.no()}
 S.dyn--;P.arm=0;bombs.push({p,n,t:FUSE,k:0,a:Math.random()*6,v:far?add(mul(d,7.5),[0,2.2,0]):null});AU.noise(1400,2,.25,.1);AU.noise(5200,1.4,.16,FUSE,'highpass',0,.2);say('Горит! Отойди',2);SAVE.local()}
// сила взрыва зависит от породы: шпур под заряд бьёт твой инструмент
const blastR=(dep)=>2.15*clamp(1.28*Math.sqrt(TOOLS[S.tool].pw/layerAt(dep).hard),.32,1);
function explode(b){const p=b.p,dep=Math.max(0,H(p[0],p[2])-p[1]),L=layerAt(dep),R=blastR(dep),c=add(p,mul(b.n,-.25*R));let got=0;
 if(R<=1.6)got=dig(...c,R,-1e9);else{got=dig(...c,1.6,-1e9);const m=R-1.35;for(let i=0;i<14;i++){const y=1-2*(i+.5)/14,a=i*2.399,q=Math.sqrt(1-y*y);got+=dig(c[0]+Math.cos(a)*q*m,Math.max(-60,c[1]+y*m),c[2]+Math.sin(a)*q*m,1.35,-1e9)}}
 for(const q of crumbs(...c,R))dig(...q,-1e9);refreshItems(...c,R+.8);if(dep<R+.6)cutGrass(p[0],p[2],R*1.05);S.boom++;S.digs++;
 let lost=0;S.lamps=S.lamps.filter(q=>len(sub(q,c))>R+.25||(lost++,0));if(lost){S.nl+=lost}
 blasts.push({p:c,t:0,R});const e=.45+.55*Math.max(P.sky,.3),fire=(n,v,l,s,col,g)=>{for(let i=0;i<n;i++){const d=norm([rn(),rn()+.25,rn()]),u=v*(.35+Math.random());part(add(c,mul(d,R*.25)),mul(d,u),l*(.6+Math.random()*.7),s*(.7+Math.random()*.8),col,3,g,1,.5)}};
 fire(34,5,.42,.34,[3.4,1.5,.35],-.1);fire(26,9,.8,.045,[4,2.2,.6],.7);for(let i=0;i<46;i++){const d=norm([rn(),rn()+.2,rn()]);part(add(c,mul(d,R*(.3+Math.random()*.6))),mul(d,1.5+Math.random()*2.4),1.6+Math.random()*1.9,.30+Math.random()*.35,mul(mix3(L.p,[.30,.28,.27],.5),e*(.55+Math.random()*.5)),.34,-.05,0,.55)}
 for(let i=0;i<4;i++)chip(add(c,mul(norm([rn(),rn()+.4,rn()]),R*.7)),norm([rn(),1,rn()]),L.p,18,2.4);
 const q=sub(add(P.p,[0,.9,0]),c),d=len(q);AU.boom(clamp(1.5-d/30,.4,1.4));AU.noise(2600,.5,clamp(.9-d/24,.1,.8),.35,'lowpass',0,.6,180);for(let i=0;i<7;i++)AU.noise(700+Math.random()*1200,2,.10,.12,'bandpass',.35+Math.random()*1.1,.3);P.shake=Math.max(P.shake,clamp(2.6-d*.13,.3,2.4));
 const f=clamp(1.15-d/(R+2.4));if(f>0){const u=norm(add(q,[0,.4,0]));P.v=[P.v[0]+u[0]*9*f,Math.max(P.v[1],Math.min(6.2,3+4*f)),P.v[2]+u[2]*9*f];P.air=true;P.g=false;P.sl=0;P.fl=Math.max(P.fl,.9*f);S.en=Math.max(0,S.en-14*f);if(f>.25)say('Задело взрывом. Отходи дальше трёх метров',3)}
 else if(R<1.1)say('Порода крепкая, взрыв вышел слабый. Нужен инструмент мощнее',3.2);if(lost)say('Лампу сорвало взрывом, она снова в запасе');P.sl=0;SAVE.local()}
const tipOf=b=>add(b.p,xd(mAlong([0,0,0],bombAx(b)),[0,.30,0])),bombAx=b=>b.n[1]>.7?norm([Math.cos(b.a),.35,Math.sin(b.a)]):norm(add(cross(b.n,[Math.cos(b.a),.2,Math.sin(b.a)]),[0,.6,0]));
function stepBombs(dt){for(let i=bombs.length-1;i>=0;i--){const b=bombs[i];b.t-=dt;b.k-=dt;if(!b.v&&D(...b.p)<-.12)b.v=[0,0,0];
  if(b.v){b.v[1]-=15*dt;b.a+=dt*len(b.v)*1.4;const q=add(b.p,mul(b.v,dt));if(D(...q)>-.05){const n=gradD(...q),u=dot(b.v,n);if(len(b.v)>1.5)AU.noise(900,1.4,.14,.07);b.v=mul(sub(b.v,mul(n,1.35*u)),.55);if(n[1]>.5&&len(b.v)<1){b.v=null;b.n=n}else if(D(...add(b.p,mul(b.v,dt)))>-.02)b.v=[0,Math.min(0,b.v[1]),0]}else b.p=q;b.p[1]=Math.max(b.p[1],-60)}
  if(b.k<0){b.k=.03;const t=tipOf(b);part(t,[rn(.9),.6+Math.random(),rn(.9)],.25+Math.random()*.2,.014,[4,2.2,.6],3,.6,1);if(Math.random()<.3)part(t,[rn(.1),.35,rn(.1)],.9,.035,[.42,.40,.38],.18,-.04,0,.12)}
  const s=Math.ceil(b.t/.25);if(s!==b.s){b.s=s;if(b.t<1.6)AU.tone(1250,.05,.05,'square')}if(b.t<=0){bombs.splice(i,1);explode(b)}}
 for(let i=blasts.length-1;i>=0;i--){blasts[i].t+=dt;if(blasts[i].t>.6)blasts.splice(i,1)}}
// ───────── жеоды: что внутри, решено заранее и от перезагрузки не меняется ─────────
const T_GEO=10,isGeo=i=>IT.t[i]===T_GEO;
const GEO=[{n:'Пустышка',s:'Серый кварц, и всё. Бывает.',w:.29,m:.3,c:[.62,.60,.58],r:0},
 {n:'Огненный агат',s:'Полосы, как годовые кольца.',w:.31,m:1.8,c:[1,.42,.16],r:1},
 {n:'Аметистовая щётка',s:'Полная чаша фиолетовых кристаллов.',w:.21,m:5,c:[.50,.16,1],r:2},
 {n:'Розовый турмалин',s:'За такими охотятся коллекционеры.',w:.12,m:11,c:[1,.14,.42],r:3},
 {n:'Звёздный сапфир',s:'Внутри будто ночное небо.',w:.055,m:27,c:[.07,.28,1],r:4},
 {n:'Чёрный опал',s:'Одна жеода из семидесяти. Дед о таком только писал.',w:.015,m:62,c:[.10,1,.72],r:5}];
function geoIn(i){const R=rngOf(IT.seed[i]^0x5bd1e995);R();let u=R(),k=0;while(k<5&&u>GEO[k].w){u-=GEO[k].w;k++}const d=clamp(-IT.y[i],2,60);return{k,G:GEO[k],v:Math.max(3,Math.round(10*Math.exp(.067*d)*GEO[k].m*(.8+.45*R())*bonus()))}}
const loot=()=>[...S.bag,...S.stash];
function crack(i){const g=geoIn(i);S.bag=S.bag.filter(b=>b!==i);S.stash=S.stash.filter(b=>b!==i);S.money+=g.v;S.earn+=g.v;S.geo[g.k]++;SAVE.local();checkSkins();return g}
const geoN=()=>S.geo.reduce((a,b)=>a+b,0);
// ───────── дрон-носильщик: раз за спуск уносит рюкзак по пройденному пути ─────────
let DR=null;
const droneOk=()=>S.up.drone>0&&!S.drU&&S.bag.length>0&&H(P.p[0],P.p[2])-P.p[1]>2;
function callDrone(){if(!S.up.drone)return say('Дрон продаётся в мастерской');if(S.drU){say('Дрон уже летал. Вернётся, когда выйдешь наверх');return AU.no()}if(!droneOk()){say(S.bag.length?'Дрон нужен внизу, тут и самому недалеко':'Рюкзак пуст, нести нечего');return AU.no()}
 const e=eye(),d=dirOf(P.yaw,0);let p=add(e,mul(d,1.7));if(D(...p)>-.25)p=add(e,mul(d,.8));p=add(p,[0,-.12,0]);const n=S.bag.length;S.stash.push(...S.bag);S.bag=[];S.drU=1;const tr=(P.tr||[]).slice().reverse().map(q=>add(q,[0,1.25,0]));DR={t:0,p,y:P.yaw+Math.PI,path:tr,v:0};AU.tone(120,.10,4.2,'sawtooth',0,.25,210,.5);AU.tone(243,.05,4,'triangle',0,.3,430,.5);AU.noise(900,.7,.10,4.2,'bandpass',0,.3,1700);say(`Дрон понёс в мастерскую ${n} ${n%10===1&&n%100!==11?'камень':n%10>1&&n%10<5&&(n%100<10||n%100>20)?'камня':'камней'}`,3);SAVE.local()}
function stepDrone(dt,d){const q=P.tr||(P.tr=[]);if(d<1){q.length=0;q.push(P.p.slice());if(S.drU&&P.sky>.5)S.drU=0}else if(!q.length||len(sub(P.p,q[q.length-1]))>.9){q.push(P.p.slice());if(q.length>700)q.splice(0,100)}
 if(!DR)return;DR.t+=dt;if(DR.t<.85){DR.p[1]+=Math.sin(DR.t*9)*.0015;return}DR.v=Math.min(9,DR.v+7*dt);let L=DR.v*dt;while(L>0){let t=DR.path[0];if(!t){DR.fade=(DR.fade||0)+dt;if(!DR.path.dn)DR.p=add(DR.p,[0,Math.min(L,.02),0]);break}
   // срезает петли: летит к самой дальней точке пути, что уже рядом
   for(let k=Math.min(DR.path.length-1,14);k>0;k--)if(len(sub(DR.path[k],DR.p))<1.4){DR.path.splice(0,k);t=DR.path[0];break}
   const u=sub(t,DR.p),l=len(u);if(l<=L){DR.p=t.slice();DR.path.shift();DR.path.dn=1;L-=l}else{DR.p=add(DR.p,mul(u,L/l));const a=Math.atan2(-u[0],-u[2]);if(Math.hypot(u[0],u[2])>.2)DR.y+=Math.atan2(Math.sin(a-DR.y),Math.cos(a-DR.y))*Math.min(1,dt*5);L=0}}
 if(DR.fade>.7||DR.t>14||len(sub(DR.p,P.p))>26)DR=null}
// ───────── двор ─────────
const yardN=()=>YARD.reduce((s,y)=>s+(S.yard[y.id]||0),0);
let hideT=null;
function yardApply(){// прячем деревья и камни там, где теперь постройки
 if(!hideT)hideT=[...ME.trees,ME.rock].map(m=>m.d.slice(0,m.n*16));[...ME.trees,ME.rock].forEach((m,j)=>{const o=hideT[j];for(let i=0;i<m.n;i++){const k=i*16,x=o[k+12],z=o[k+14];m.d[k+13]=YARD.some(y=>S.yard[y.id]&&(y.f.some(f=>Math.hypot(x-f[0],z-f[1])<f[2])||y.at.some(a=>Math.hypot(x-a[0],z-a[1])<1.6)))?-300:o[k+13]}m.dirty=true});shDirty=true}
const inYard=(x,z)=>YARD.some(y=>S?.yard?.[y.id]&&(y.f.some(f=>Math.hypot(x-f[0],z-f[1])<f[2]*.86)||y.at.some(a=>Math.hypot(x-a[0],z-a[1])<.6)));
const yardM=(y,a)=>mmm(mT(a[0],H(a[0],a[1]),a[1]),mRy(a[2]));
function yardPush(){const o=[];for(const y of YARD){const l=S?.yard?.[y.id];if(!l||mode==='trailer')continue;const m=ME.yard[y.id][l-1];m.n=0;for(const a of y.at)push(m,yardM(y,a),1,1,1,1);o.push(m)}return o}
function yardBuy(id){const y=YARD.find(q=>q.id===id),l=S.yard[id]||0,p=y.p[l];if(p==null||S.money<p)return AU.no();S.money-=p;S.yard[id]=l+1;yardApply();plantGrass();checkSkins();AU.buy();SAVE.local()}
// ───────── скины: за находки и рекорды ─────────
const SKT=[{n:'Заводской',s:'Как с прилавка.'},
 {n:'Золотой',s:'Заработай 50 000 монет.',g:()=>[S.earn,50000]},
 {n:'Раскалённый',s:'Спустись на 50 метров.',g:()=>[S.maxD,50]},
 {n:'Бронза деда',s:'Найди все восемь вещей деда.',g:()=>[S.finds.length,8]},
 {n:'Ледяной',s:'Подними пять алмазов.',g:()=>[S.tc[9]||0,5]},
 {n:'Неоновый',s:'Расколи 25 жеод.',g:()=>[geoN(),25]},
 {n:'Сердце горы',s:'Верни Сердце горы домой.',g:()=>[S.heart===2?1:0,1]}],
 SKS=[{n:'Джинсовка',s:'Рабочая, на каждый день.'},
 {n:'Красная клетка',s:'Продай 100 камней.',g:()=>[S.sold,100]},
 {n:'Взрывник',s:'Взорви 10 зарядов динамита.',g:()=>[S.boom,10]},
 {n:'Куртка деда',s:'Открой тайники во всех трёх штольнях.',g:()=>[[0,1,2].filter(i=>S.ch.includes(i)).length,3]},
 {n:'PVRVDISE',s:'Поставь во дворе золотого деда.',g:()=>[S.yard.statue||0,1]}];
const skAll=()=>[...SKT.map((q,i)=>['t'+i,q]),...SKS.map((q,i)=>['s'+i,q])],skOpen=k=>k[1]==='0'||S.sk.includes(k);
function checkSkins(quiet){let nw=null;for(const[k,q]of skAll()){if(!q.g||S.sk.includes(k))continue;const[a,b]=q.g();if(a>=b){S.sk.push(k);nw=q}}if(nw&&!quiet){S.skNew=1;if(mode==='play'){bigNote('Новый скин: '+nw.n,'Надень в мастерской, вкладка «Стиль»');AU.chest()}else say('Новый скин: '+nw.n+'. Он во вкладке «Стиль»',3.5)}return nw}
let skT_=0;
function stepMore(dt,d){stepBombs(dt);stepDrone(dt,d);if((skT_-=dt)<0){skT_=1.5;checkSkins()}}
