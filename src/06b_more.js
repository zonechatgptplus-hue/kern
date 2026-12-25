// ───────── динамит ─────────
// цена растёт вместе с инструментом: заряд становится сильнее. Меньше трети ценности камней, что вскрывает взрыв, стоить не должен,
// иначе динамит печатает деньги (расчёт: eco.js)
const DYN_PR=[350,450,750,1500,3000,4000],dynP=()=>SITE>1?DYN2[S.t2]:DYN_PR[S.tool],DYN_MAX=3,FUSE=3.4,bombs=[],blasts=[];
const armed=()=>!!P.arm;
function armDyn(){if(P.arm){P.arm=0;AU.ui();return}if(!S.dyn){say('Динамит продаётся в мастерской по '+nf(dynP()));return AU.no()}P.arm=1;P.rg=0;sw=null;saOff();AU.via('boom',()=>{AU.noise(1700,2,.18,.09);AU.tone(300,.10,.14,'triangle')});if(!S.boom)say('Красная кнопка ставит заряд, а если стена далеко, бросает. Потом отбегай',4)}
function plantDyn(){// у стены заряд ложится под прицел, дальше его бросаешь
 const d=dirOf(P.yaw,P.pitch),far=!TG,n=far?[0,1,0]:TG.n||mul(TG.d||d,-1),p=far?add(eye(),mul(d,.55)):add(TG.p,mul(n,.05));if(far&&D(...p)>-.05)return;if(Math.max(Math.abs(p[0]),Math.abs(p[2]))>18.8||p[1]<-59.5){say('Взрывать можно только на своём участке');return AU.no()}
 S.dyn--;P.arm=0;WHP='dyn';const big=P.big;P.big=0;bombs.push({big,p,n,t:FUSE,k:0,a:Math.random()*6,v:far?add(mul(d,7.5),[0,2.2,0]):null});AU.via('boom',()=>{AU.noise(1400,2,.25,.1);AU.noise(5200,1.4,.16,FUSE,'highpass',0,.2)});say('Горит! Отойди',2);SAVE.local()}
// сила взрыва зависит от породы: шпур под заряд бьёт твой инструмент
// в карьере динамит рвёт в полную силу то, что берёт твой инструмент, и вполсилы на слой глубже
const blastL=i=>2.15*(SITE>1?i<=T2[S.t2].rch?1:i===T2[S.t2].rch+1?.52:.32:clamp(1.28*Math.sqrt(TOOLS[S.tool].pw/LAYERS[i].hard),.32,1)),blastR=dep=>blastL(lyI(Math.max(0,dep)));
// огонь, пыль, осколки и звук взрыва
function blastFx(c,R,L,near){blasts.push({p:c,t:0,R});const e=.45+.55*Math.max(P.sky*DAY.lum,.3),fire=(n,v,l,s,col,g)=>{for(let i=0;i<n;i++){const d=norm([rn(),rn()+.25,rn()]),u=v*(.35+Math.random());part(add(c,mul(d,R*.25)),mul(d,u),l*(.6+Math.random()*.7),s*(.7+Math.random()*.8),col,3,g,1,.5)}};
 fire(34,5,.42,.34,[3.4,1.5,.35],-.1);fire(26,9,.8,.045,[4,2.2,.6],.7);for(let i=0;i<46;i++){const d=norm([rn(),rn()+.2,rn()]);part(add(c,mul(d,R*(.3+Math.random()*.6))),mul(d,1.5+Math.random()*2.4),1.6+Math.random()*1.9,.30+Math.random()*.35,mul(mix3(L.p,[.30,.28,.27],.5),e*(.55+Math.random()*.5)),.34,-.05,0,.55)}
 for(let i=0;i<4;i++)chip(add(c,mul(norm([rn(),rn()+.4,rn()]),R*.7)),norm([rn(),1,rn()]),L.p,18,2.4);
 const q=sub(add(P.p,[0,.9,0]),c),d=near?4:len(q);AU.boom(clamp(1.5-d/30,.4,1.4));vib('boom');AU.via('boom',()=>{AU.noise(2600,.5,clamp(.9-d/24,.1,.8),.35,'lowpass',0,.6,180);for(let i=0;i<7;i++)AU.noise(700+Math.random()*1200,2,.10,.12,'bandpass',.35+Math.random()*1.1,.3)});P.shake=Math.max(P.shake,clamp(2.6-d*.13,.3,2.4));return{q,d}}
function explode(b){const p=b.p,dep=Math.max(0,H(p[0],p[2])-p[1]),L=layerAt(dep),R=blastR(dep)*(1+.08*pk('dyn'))*(b.big?1.34:1),c=add(p,mul(b.n,-.25*R));let got=0;
 crkHit(c,R);if(R<=1.6)got=dig(...c,R,-1e9);else{got=dig(...c,1.6,-1e9);const m=R-1.35;for(let i=0;i<14;i++){const y=1-2*(i+.5)/14,a=i*2.399,q=Math.sqrt(1-y*y);got+=dig(c[0]+Math.cos(a)*q*m,Math.max(-60,c[1]+y*m),c[2]+Math.sin(a)*q*m,1.35,-1e9)}}
 for(const q of crumbs(...c,R))dig(...q,-1e9);refreshItems(...c,R+.8);if(dep<R+.6)cutGrass(p[0],p[2],R*1.05);S.boom++;S.digs++;
 let lost=0;S.lamps=S.lamps.filter(q=>len(sub(q,c))>R+.25||(lost++,0));if(lost){S.nl+=lost}
 const{q,d}=blastFx(c,R,L);
 const f=clamp(1.15-d/(R+2.4));if(f>0){const u=norm(add(q,[0,.4,0]));P.v=[P.v[0]+u[0]*9*f,Math.max(P.v[1],Math.min(6.2,3+4*f)),P.v[2]+u[2]*9*f];P.air=true;P.g=false;P.sl=0;P.fl=Math.max(P.fl,.9*f);S.en=Math.max(0,S.en-14*f);if(f>.25)say('Задело взрывом. Отходи дальше трёх метров',3)}
 else if(R<1.1)say('Порода крепкая, взрыв вышел слабый. Нужен инструмент мощнее',3.2);if(lost)say('Лампу сорвало взрывом, она снова в запасе');gasHit(c,R,1);P.sl=0;SAVE.local()}
const tipOf=b=>add(b.p,xd(mAlong([0,0,0],bombAx(b)),[0,.30,0])),bombAx=b=>b.n[1]>.7?norm([Math.cos(b.a),.35,Math.sin(b.a)]):norm(add(cross(b.n,[Math.cos(b.a),.2,Math.sin(b.a)]),[0,.6,0]));
function stepBombs(dt){for(let i=bombs.length-1;i>=0;i--){const b=bombs[i];b.t-=dt;b.k-=dt;if(!b.v&&D(...b.p)<-.12)b.v=[0,0,0];
  if(b.v){b.v[1]-=15*dt;b.a+=dt*len(b.v)*1.4;const q=add(b.p,mul(b.v,dt));if(D(...q)>-.05){const n=gradD(...q),u=dot(b.v,n);if(len(b.v)>1.5)AU.via('boom',()=>AU.noise(900,1.4,.14,.07));b.v=mul(sub(b.v,mul(n,1.35*u)),.55);if(n[1]>.5&&len(b.v)<1){b.v=null;b.n=n}else if(D(...add(b.p,mul(b.v,dt)))>-.02)b.v=[0,Math.min(0,b.v[1]),0]}else b.p=q;b.p[1]=Math.max(b.p[1],-60)}
  if(b.k<0){b.k=.03;const t=tipOf(b);part(t,[rn(.9),.6+Math.random(),rn(.9)],.25+Math.random()*.2,.014,[4,2.2,.6],3,.6,1);if(Math.random()<.3)part(t,[rn(.1),.35,rn(.1)],.9,.035,[.42,.40,.38],.18,-.04,0,.12)}
  const s=Math.ceil(b.t/.25);if(s!==b.s){b.s=s;if(b.t<1.6)AU.via('boom',()=>AU.tone(1250,.05,.05,'square'))}if(b.t<=0){bombs.splice(i,1);explode(b)}}
 for(let i=blasts.length-1;i>=0;i--){blasts[i].t+=dt;if(blasts[i].t>.6)blasts.splice(i,1)}}
// ───────── жеоды: что внутри, решено заранее и от перезагрузки не меняется ─────────
const T_GEO=10,isGeo=i=>IT.t[i]===T_GEO;
const GEO=[{n:'Пустышка',s:'Серый кварц, и всё. Бывает.',w:.29,m:.3,c:[.62,.60,.58],r:0},
 {n:'Огненный агат',s:'Полосы, как годовые кольца.',w:.31,m:1.8,c:[1,.42,.16],r:1},
 {n:'Аметистовая щётка',s:'Полная чаша фиолетовых кристаллов.',w:.21,m:5,c:[.50,.16,1],r:2},
 {n:'Розовый турмалин',s:'За такими охотятся коллекционеры.',w:.12,m:11,c:[1,.14,.42],r:3},
 {n:'Звёздный сапфир',s:'Внутри будто ночное небо.',w:.055,m:27,c:[.07,.28,1],r:4},
 {n:'Чёрный опал',s:'Одна жеода из семидесяти. Дед о таком только писал.',w:.015,m:62,c:[.10,1,.72],r:5}];
function geoIn(i){const R=rngOf(IT.seed[i]^0x5bd1e995);R();let u=R(),k=0;while(k<5&&u>GEO[k].w){u-=GEO[k].w;k++}const d=clamp(-IT.y[i],2,60);return{k,G:GEO[k],v:Math.max(3,Math.round((SITE>1?(SITE===3?400:100)*Math.exp(.105*d):10*Math.exp(.067*d))*GEO[k].m*(.8+.45*R())*bonus()))}}
const loot=()=>[...S.bag,...S.stash];
function crack(i){const g=geoIn(i);S.bag=S.bag.filter(b=>b!==i);S.stash=S.stash.filter(b=>b!==i);S.money+=g.v;S.earn+=g.v;S.geo[g.k]++;SAVE.local();checkSkins();return g}
const geoN=()=>S.geo.reduce((a,b)=>a+b,0);
// ───────── дрон-носильщик: раз за спуск уносит рюкзак по пройденному пути ─────────
let DR=null;
const droneOk=()=>S.up.drone>0&&!S.drU&&S.bag.length>0&&H(P.p[0],P.p[2])-P.p[1]>2;
function callDrone(){if(!S.up.drone)return say('Дрон продаётся в мастерской');if(S.drU){say('Дрон уже летал. Вернётся, когда выйдешь наверх');return AU.no()}if(!droneOk()){say(S.bag.length?'Дрон нужен внизу, тут и самому недалеко':'Рюкзак пуст, нести нечего');return AU.no()}
 const e=eye(),d=dirOf(P.yaw,0);let p=add(e,mul(d,1.7));if(D(...p)>-.25)p=add(e,mul(d,.8));p=add(p,[0,-.12,0]);const n=S.bag.length;S.stash.push(...S.bag);S.bag=[];S.drU=1;const tr=(P.tr||[]).slice().reverse().map(q=>add(q,[0,1.25,0]));DR={t:0,p,y:P.yaw+Math.PI,path:tr,v:0};AU.via('step',()=>{AU.tone(120,.10,4.2,'sawtooth',0,.25,210,.5);AU.tone(243,.05,4,'triangle',0,.3,430,.5);AU.noise(900,.7,.10,4.2,'bandpass',0,.3,1700)});say(`Дрон понёс в мастерскую ${n} ${n%10===1&&n%100!==11?'камень':n%10>1&&n%10<5&&(n%100<10||n%100>20)?'камня':'камней'}`,3);SAVE.local()}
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
 if(!hideT)hideT=[...ME.trees,ME.rock].map(m=>m.d.slice(0,m.n*16));[...ME.trees,ME.rock].forEach((m,j)=>{const o=hideT[j];for(let i=0;i<m.n;i++){const k=i*16,x=o[k+12],z=o[k+14];m.d[k+13]=SITE===1&&YARD.some(y=>S.yard[y.id]&&(y.f.some(f=>Math.hypot(x-f[0],z-f[1])<f[2])||y.at.some(a=>Math.hypot(x-a[0],z-a[1])<1.6)))?-300:o[k+13];if(m===ME.rock){const t=SITE===3?[1.5,2.5,3.1]:SITE>1?[1.9,.85,.55]:[1,1,1];for(let c=0;c<3;c++)m.d[k+3+c*4]=o[k+3+c*4]*t[c]}}m.dirty=true});shDirty=true}
const inYard=(x,z)=>SITE===1&&YARD.some(y=>S?.yard?.[y.id]&&(y.f.some(f=>Math.hypot(x-f[0],z-f[1])<f[2]*.86)||y.at.some(a=>Math.hypot(x-a[0],z-a[1])<.6)));
const yardM=(y,a)=>mmm(mT(a[0],H(a[0],a[1]),a[1]),mRy(a[2]));
function yardPush(){const o=[];for(const y of YARD){const l=S?.yard?.[y.id];if(!l||SITE!==1||mode==='trailer'&&!CN?.wx)continue;const m=ME.yard[y.id][l-1];m.n=0;for(const a of y.at)push(m,yardM(y,a),1,1,1,1);o.push(m)}return o}
function yardBuy(id){const y=YARD.find(q=>q.id===id),l=S.yard[id]||0,p=y.p[l];if(p==null||S.money<p)return AU.no();S.money-=p;S.yard[id]=l+1;yardApply();plantGrass();checkSkins();AU.buy();SAVE.local()}
// ───────── скины: за находки и рекорды ─────────
const SKT=[{n:'Заводской',s:'Как с прилавка.'},
 {n:'Золотой',s:'Заработай 50 000 монет.',g:()=>[S.earn,50000]},
 {n:'Раскалённый',s:'Спустись на 50 метров.',g:()=>[S.maxD,50]},
 {n:'Бронза деда',s:'Найди все восемь вещей деда.',g:()=>[S.finds.length,8]},
 {n:'Ледяной',s:'Подними пять алмазов.',g:()=>[S.tc[9]||0,5]},
 {n:'Неоновый',s:'Расколи 25 жеод.',g:()=>[geoN(),25]},
 {n:'Сердце горы',s:'Верни Сердце горы домой.',g:()=>[S.hs[1]===2?1:0,1]}],
 SKS=[{n:'Джинсовка',s:'Рабочая, на каждый день.'},
 {n:'Красная клетка',s:'Продай 100 камней.',g:()=>[S.sold,100]},
 {n:'Взрывник',s:'Взорви 10 зарядов динамита.',g:()=>[S.boom,10]},
 {n:'Куртка деда',s:'Открой тайники во всех трёх штольнях.',g:()=>[[0,1,2].filter(i=>S.ch.includes(i)).length,3]},
 {n:'PVRVDISE',s:'Поставь во дворе золотого деда.',g:()=>[S.yard.statue||0,1]}];
// что можно менять: p — цена, g — рекорд, без них сразу открыто
SKT.push({n:'Камуфляж',s:'Лесной, матовый.',p:8000},{n:'Хром',s:'Зеркало на рукояти.',p:25000},{n:'Карбон',s:'Чёрное плетение под лаком.',p:40000},{n:'Малахит',s:'Уральский камень с разводами.',p:60000},{n:'Космос',s:'Туманность и звёзды внутри.',p:150000});
SKS.push({n:'Лесной камуфляж',s:'Чтобы олени не пугались.',p:3000},{n:'Чёрная спортивка',s:'С белым кантом.',p:5000},{n:'Тельняшка',s:'Вязаная, тёплая.',p:9000},{n:'Лётная куртка',s:'Хаки, оранжевая подкладка, нашивка.',p:20000});
const GLOVES=[{n:'Рабочая',s:'Плотная ткань, накладки на костяшках.',c:['#33373e','#141518','#c8541f','#4d3522']},
 {n:'Без пальцев',s:'Пальцы голые, породу чувствуешь сам.',bare:1,c:['#4a3524','#1c1713','#b98a3a','#3b2717']},
 {n:'Песочная',s:'Под карьерную пыль.',p:800,c:['#8a734c','#3b3226','#24272c','#5b4327']},
 {n:'Красная',s:'Видно издалека.',p:2500,c:['#7d1f17','#17181b','#cfcabf','#2a1a16']},
 {n:'Полярная',s:'Утеплённая, с синей строчкой.',p:6000,c:['#a3a8ae','#343941','#2f8fd0','#6a6f77']},
 {n:'Сварщика',s:'Толстая замша.',p:15000,c:['#a06a1a','#4c3010','#24272c','#8a5a1a']},
 {n:'Чёрная без пальцев',s:'Строгая, с красной строчкой.',bare:1,p:22000,c:['#17181c','#0f1012','#c22a1c','#1b1a1a']},
 {n:'Неоновая',s:'Строчка светится в темноте.',p:45000,neon:1,c:['#101116','#0b0c10','#14f0c8','#17181f']},
 {n:'Чёрная с золотом',s:'Для тех, кто дошёл.',p:90000,c:['#111215','#8a5e14','#e0a838','#17140f']}],
 SKINS=[['Светлая','#d9a07c'],['Тёплая','#b07450'],['Смуглая','#8a5636'],['Тёмная','#5a3422'],['Очень тёмная','#38201a'],['Бледная','#e2b8a0']].map(([n,c])=>({n,s:'Видно в перчатках без пальцев.',c})),
 WAVES=[{n:'Бирюза',s:'Как из мастерской.',c:'#59ffe0'},{n:'Янтарь',s:'Тёплая волна.',p:1200,c:'#ffb02e'},{n:'Лазурь',s:'Холодная волна.',p:1200,c:'#3aa0ff'},{n:'Фиолет',s:'Густая волна.',p:4000,c:'#a64dff'},{n:'Алая',s:'Тревожная волна.',p:4000,c:'#ff3a3a'},{n:'Кислота',s:'Ядовитая волна.',p:9000,c:'#a8ff2e'},{n:'Радуга',s:'Все цвета сразу.',p:60000,c:'#ffffff',rb:1}],
 BEAMS=[{n:'Тёплый',s:'Обычная лампа.',c:[1,.88,.68]},{n:'Белый',s:'Как днём.',p:600,c:[.90,.95,1]},{n:'Янтарный',s:'Как у старых шахтёров.',p:600,c:[1.15,.68,.26]},{n:'Голубой',s:'Ледяной луч.',p:3000,c:[.42,.86,1.35]},{n:'Зелёный',s:'Ночное видение.',p:3000,c:[.45,1.18,.50]},{n:'Красный',s:'Тихий, не слепит.',p:3000,c:[1.45,.46,.36]},{n:'Фиолетовый',s:'Клубный.',p:12000,c:[.98,.52,1.45]}],
 SPARKS=[{n:'Без искр',s:'Только каменная крошка.'},{n:'Золотые',s:'Сноп искр с каждого удара.',p:5000,c:[4,1.9,.45]},{n:'Голубые',s:'Холодные искры.',p:5000,c:[.5,1.8,4]},{n:'Розовые',s:'Яркие и дерзкие.',p:12000,c:[4,.6,2.2]},{n:'Зелёные',s:'Как бенгальский огонь.',p:12000,c:[.7,4,1]},{n:'Все цвета',s:'Салют под землёй.',p:50000,rb:1}],
 CZL=[['t','Инструмент',SKT,'Отделка инструмента'],['s','Рукав',SKS,'Рукав'],['g','Перчатка',GLOVES,'Перчатка'],['k','Кожа',SKINS,'Цвет кожи'],['w','Волна',WAVES,'Волна сканера'],['l','Луч',BEAMS,'Свет фонаря'],['p','Искры',SPARKS,'Искры от ударов']],
 czK={g:'glv',k:'skn',w:'scn',l:'lmp',p:'spk'},czI=k=>CZL.find(q=>q[0]===k[0])[2][+k.slice(1)],czGet=c=>c==='t'?S.skT:c==='s'?S.skS:S.cz[czK[c]],czSet=(c,i)=>{c==='t'?S.skT=i:c==='s'?S.skS=i:S.cz[czK[c]]=i},
 gloveU=(gi,ki)=>{const tr=mode==='trailer',G=GLOVES[gi??(tr?0:S?.cz?.glv||0)]||GLOVES[0];return{uGc:G.c.flatMap((h,i)=>mul(hex(h),G.neon&&i===2?3.2:1)),uSkn:hex(SKINS[ki??(tr?1:S?.cz?.skn??1)].c)}};
const skAll=()=>CZL.flatMap(([c,,l])=>l.map((q,i)=>[c+i,q])),skOpen=k=>{const q=czI(k);return!q.g&&!q.p||S.sk.includes(k)};
function czBuy(k){const q=czI(k);if(!q.p||skOpen(k)||S.money<q.p)return AU.no();S.money-=q.p;S.sk.push(k);czSet(k[0],+k.slice(1));AU.buy();SAVE.local()}
function checkSkins(quiet){let nw=null;for(const[k,q]of skAll()){if(!q.g||S.sk.includes(k))continue;const[a,b]=q.g();if(a>=b){S.sk.push(k);nw=q}}if(nw&&!quiet){S.skNew=1;if(mode==='play'){bigNote('Новый скин: '+nw.n,'Надень в мастерской, вкладка «Стиль»');AU.chest()}else say('Новый скин: '+nw.n+'. Он во вкладке «Стиль»',3.5)}return nw}
let skT_=0;
function stepMore(dt,d){stepBombs(dt);stepDrone(dt,d);if((skT_-=dt)<0){skT_=1.5;checkSkins()}}
