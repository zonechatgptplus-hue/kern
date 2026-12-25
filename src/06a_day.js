// ───────── сутки по часам игры: 15 минут день, 8 минут ночь ─────────
// ключи по высоте солнца. Строка .483 — тот самый вечерний свет, с которым игра жила раньше, ролики идут при нём
const KF=[
 {y:-.45,sun:[.34,.44,.66],sky:[.060,.082,.155],gnd:[.028,.031,.044],hz:[.055,.075,.14],md:[.020,.032,.080],zn:[.006,.011,.035],gl:[0,0,0],ca:[.012,.016,.030],cb:[.055,.070,.115],dk:[0,0,0],fog:[.036,.047,.080],nt:1,lum:.10},
 {y:-.17,sun:[.12,.15,.23],sky:[.075,.095,.18],gnd:[.032,.033,.048],hz:[.12,.12,.21],md:[.040,.055,.125],zn:[.011,.019,.058],gl:[.02,.01,.01],ca:[.030,.034,.060],cb:[.085,.090,.140],dk:[0,0,0],fog:[.060,.068,.112],nt:.7,lum:.14},
 {y:0,sun:[.35,.10,.03],sky:[.21,.22,.38],gnd:[.11,.08,.08],hz:[.86,.35,.20],md:[.27,.23,.39],zn:[.040,.070,.20],gl:[1.3,.36,.10],ca:[.22,.16,.24],cb:[1.10,.42,.28],dk:[7,2.2,.6],fog:[.34,.22,.24],nt:.12,lum:.40},
 {y:.14,sun:[2.3,1.02,.42],sky:[.37,.41,.63],gnd:[.23,.15,.10],hz:[1.12,.54,.28],md:[.45,.42,.56],zn:[.080,.14,.34],gl:[1.6,.54,.16],ca:[.42,.30,.40],cb:[1.70,.82,.50],dk:[9,4.6,1.7],fog:[.62,.42,.36],nt:0,lum:.75},
 {y:.483,sun:[2.9,1.82,.98],sky:[.46,.58,.86],gnd:[.30,.21,.13],hz:[1.05,.72,.47],md:[.42,.55,.74],zn:[.10,.22,.47],gl:[1.4,.62,.22],ca:[.55,.45,.52],cb:[1.65,1.18,.86],dk:[9,6.2,3.4],fog:[.74,.58,.50],nt:0,lum:1},
 {y:.86,sun:[3.0,2.50,1.95],sky:[.50,.67,.98],gnd:[.31,.26,.20],hz:[.74,.80,.88],md:[.34,.55,.85],zn:[.09,.23,.55],gl:[.85,.66,.45],ca:[.66,.70,.80],cb:[1.62,1.56,1.48],dk:[9,8,6.6],fog:[.62,.67,.74],nt:0,lum:1}];
const TOD0=.6472,DAY={y:.483,lum:1,nt:0,dir:SUN.slice(),snow:0,fall:0};
// солнце ходит по кругу, наклонённому так, чтобы в TOD0 встать ровно туда, где стояло всегда
const DU=norm([0,.88,.475]),DS=dot(SUN,DU),DE=norm(sub(mul(DU,DS),SUN)),DA0=Math.PI-Math.asin(DS);
const sunAt=t=>{const a=DA0+(t-TOD0)*TAU;return add(mul(DE,Math.cos(a)),mul(DU,Math.sin(a)))};
const isNight=()=>S&&sunAt(S.tod)[1]<-.03;
function stepDay(dt){S.tod+=dt*.5/(sunAt(S.tod)[1]>0?SITE===3?600:900:SITE===3?720:480);if(S.tod>=1){S.tod-=1;S.days++}}
const winter=()=>window.KERN_SNOW??[11,0,1].includes(new Date().getMonth());
function dayU(){const tr=mode==='trailer'&&CN?CN.list[CN.i]:null,pure=mode==='trailer'&&!CN?.wx,t=PH.on&&PH.tod!=null?PH.tod:tr?tr.tod??TOD0:S?S.tod:TOD0,s=sunAt(t),y=s[1];let i=0;while(i<KF.length-2&&y>KF[i+1].y)i++;const a=KF[i],b=KF[i+1],k=clamp((y-a.y)/(b.y-a.y)),q={};for(const n of['sun','sky','gnd','hz','md','zn','gl','ca','cb','dk','fog'])q[n]=mix3(a[n],b[n],k);DAY.nt=lerp(a.nt,b.nt,k);DAY.lum=lerp(a.lum,b.lum,k);DAY.y=y;
 // ночью светит луна, она всегда напротив солнца. Пока оба у горизонта, прямого света почти нет
 const mn=y<-.02;q.sun=mul(q.sun,mn?sstep(.02,.24,-y):sstep(-.02,.08,y));DAY.dir=mn?mul(s,-1):s;
 const sn=SITE===1&&!pure&&winter()?1:0;DAY.snow=sn*.27;if(tr?.snow!=null)DAY.snow=tr.snow;DAY.fall=sn&&S?sstep(-.45,.35,Math.sin(S.t*.0131+1.1)):0;const f=DAY.fall;q.sun=mul(q.sun,1-.42*f);if(sn){q.gnd=mix3(q.gnd,q.sky,.16);q.fog=mix3(q.fog,mul(q.sky,.82),.55*f);for(const n of['cb','gl'])q[n]=mul(mix3(q[n],mul(q.sky,1.25),.55*f),1-.30*f);q.hz=mix3(q.hz,mul(q.sky,.98),.45*f)}
 if(SITE===3)polar(q);if(SITE===2){q.hz=[q.hz[0]*1.12,q.hz[1]*.94,q.hz[2]*.80];q.md=[q.md[0]*1.08,q.md[1],q.md[2]*.92];q.fog=[q.fog[0]*.98,q.fog[1]*.76,q.fog[2]*.60];q.sun=mul(q.sun,.86);q.cb=mul(q.cb,.80);q.dk=mul(q.dk,.8);q.gnd=[q.gnd[0]*1.35,q.gnd[1]*1.0,q.gnd[2]*.8]}
 q.cv=.50*f+.10*sn;q.mn=mul(s,-1);DAY.q=q;return q}
// свет в глубине ямы зависит и от часа: P.lit вместо прежнего P.sky там, где речь о яркости
const litK=()=>skyS*DAY.lum;
const sunNow=()=>DAY.nt>0&&DAY.y<-.02?mul(DAY.dir,-1):DAY.dir;
// снег: редкие мелкие хлопья в коробке вокруг камеры. Коробка скользит за героем, хлопья остаются на своих местах в мире
function snowParts(cam,k,Q){const L=15,h=9,n=150*DAY.fall|0,c=add(add(mul(Q.sky,1.35),mul(Q.sun,.22)),[.03,.034,.045]),w=T0*.55,md=(v,m)=>((v%m)+m)%m;for(let i=0;i<n&&k<620;i++){const a=h3(i,1,7),b=h3(i,2,7),e=h3(i,3,7),v=.75+.5*b,x=cam[0]-L/2+md(a*L+w*(.6+.5*e)+Math.sin(T0*.9+i)*.25-cam[0],L),z=cam[2]-L/2+md(e*L+w*.35+Math.cos(T0*.7+i*2)*.25-cam[2],L),y=cam[1]-h/2+md(b*h-T0*v-cam[1],h),g=H(x,z);if(y<g+.02&&D(x,y,z)>-.05)continue;if(y<g-.4&&skyS<.25)continue;if(Math.abs(x-SHOP[0])<4&&Math.abs(z-SHOP[2])<2.9&&y<5)continue;pDat.set([x,y,z,.015+.017*a,...c,.92],k++*8)}return k}
