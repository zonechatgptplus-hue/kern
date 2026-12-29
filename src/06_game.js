// ───────── баланс ─────────
const TOOLS=[
 {n:'Детская лопатка',s:'Подарок деда. Для глины сойдёт',price:0,r:.34,iv:.50,pw:1,e:2,o:.3},
 {n:'Сапёрная лопата',s:'Уверенно берёт глину и песчаник',price:260,r:.46,iv:.45,pw:2,e:3.4,o:.15},
 {n:'Стальная кирка',s:'Раскалывает сланец',price:1400,r:.58,iv:.42,pw:3.4,e:5,o:-.2},
 {n:'Отбойный молоток',s:'Бьёт без остановки, справится с гранитом',price:6200,r:.76,iv:.24,pw:5.8,e:3.8,o:-.45},
 {n:'Алмазный бур',s:'Режет гранит, входит в базальт',price:24000,r:1,iv:.22,pw:8.2,e:5,o:-.5,mot:1},
 {n:'Плазменный резак',s:'Плавит любую породу',price:78000,r:1.2,iv:.18,pw:10.4,e:6.4,o:-.45,mot:1}];
const UP={
 bag:{n:'Рюкзак',f:v=>v+' мест',v:[8,12,18,26,36,50,64,80],p:[90,420,1900,7500,26000,300000,2000000],n1:5},
 bat:{n:'Аккумулятор',f:v=>v+' ед.',v:[100,160,250,380,560,800,1100,1500],p:[110,520,2300,8800,30000,350000,2500000],n1:5},
 reach:{n:'Дальность копания',f:v=>v.toFixed(1).replace('.',',')+' м',v:[2.2,2.5,2.8,3.2,3.6,4],p:[150,650,2600,9000,26000]},
 light:{n:'Налобный фонарь',f:v=>v?'луч '+v+' м':'нет',v:[0,2,4,7,11,18],p:[220,900,3600,13000,36000]},
 scan:{n:'Сканер',f:v=>v?v[0].toString().replace('.',',')+' м · '+v[1]+' с':'нет',v:[0,[2,2],[3.2,3],[4.5,4],[6,5],[8,6.5]],p:[300,1300,5200,17000,42000]},
 jet:{n:'Джетпак',f:v=>v?v[0].toString().replace('.',',')+' с тяги':'нет',v:[0,[1.3,5],[2.2,5.8],[3.4,6.6],[5,7.6],[7,8.8],[10,10.5]],p:[750,2600,7800,18000,34000,55000]},
 drone:{n:'Дрон-носильщик',f:v=>v?'раз за спуск':'нет',v:[0,1],p:[150000]},
 chis:{n:'Стамеска',f:v=>v?'есть':'нет',v:[0,1],p:[400]},chain:{n:'Кирка на цепи',f:v=>v?'есть':'нет',v:[0,1],p:[2500]},fist:{n:'Паровой кулак',f:v=>v?'есть':'нет',v:[0,1],p:[14000]},suit:{n:'Охлаждающий костюм',f:v=>v?'есть':'нет',v:[0,1],p:[500000]},wet:{n:'Гидрокостюм',f:v=>v?'есть':'нет',v:[0,1],p:[2000000]}},upN=k=>SITE>1?UP[k].p.length:UP[k].n1??UP[k].p.length;// последние ступени рюкзака и аккумулятора продают только в карьере
// улучшения инструмента: база — половина радиуса, у двух лопат мягче (25 и 32 см), пятая ступень даёт полный размах из TOOLS
const TK={r:[25/34,32/46,.5,.5,.5,.5],e:[.65,.62,.42,.6,.7,.62],iv:[.7,.75,.65,.85,1,1],o:.5,p:.6},TL_N=[['Подточил о камень','Изолента на шейку','Жёсткие рёбра','Стальная кромка','Доводка'],['Заточка','Паракорд на рукоять','Закалка','Зубья по краю','Доводка'],['Заточка','Стальные накладки','Закалка','Обойма и клин','Доводка'],['Свежая смазка','Фара','Усиленный боёк','Выхлоп в две трубы','Доводка'],['Новый подшипник','Контур охлаждения','Алмаз крупнее','Лазерная наводка','Доводка'],['Чистая плазма','Радиаторы','Медная катушка','Кольцо фокуса','Доводка']],
 TL_M=5,tlR=(t,l)=>lerp(TK.r[t],1,l/TL_M),toolR=(t,l=S.tl[t]||0)=>TOOLS[t].r*tlR(t,l),tlM=(k,t,l)=>lerp(TK[k][t],1,Math.pow(l/TL_M,TK.p)),toolE=(t,l=S.tl[t]||0)=>TOOLS[t].e*tlM('e',t,l),toolIv=(t,l=S.tl[t]||0)=>TOOLS[t].iv*tlM('iv',t,l),// узкий удар ест меньше заряда, выходит быстрее и входит глубже
 
 TL_P=[[35,50,75,100,140],[110,170,240,340,460],[450,700,1000,1400,1900],[1800,2700,3900,5400,7500],[6500,9500,13500,19000,26000],[22000,32000,46000,64000,88000]],tlPrice=(t,l)=>TL_P[t][l];
// насколько полно инструмент берёт породу: k — сила инструмента к твёрдости слоя
// в роликах инструменты копают со своим размахом, баланс игры на них не влияет: [радиус, сила, шаг]
const CINE_T=[[.44,1,.5],[.55,2.4,.45],[.62,5.5,.42],[.70,10,.2],[.88,18,.17],[1.12,34,.13]];
const digK=k=>clamp(Math.pow(k,.5)*(k<.39?.8:1),.2,1.25);
const SCAN_E=5,LAMP_P=35,LIGHT_E=[0,1.2,.95,.75,.6,.5];// расход фонаря, единиц заряда в секунду
let S;
const newS=()=>({site:1,tod:.60,days:0,hs:{},nt:[],rec:{},nk:0,wk:0,prt:[],pks:null,v:2,lon:1,gen:2,keep:[],seed:58,t:0,money:0,tool:0,up:{bag:0,bat:0,reach:0,light:0,scan:0,jet:0,drone:0,chis:0,chain:0,fist:0,suit:0,wet:0},c2:1,t2:0,l2:[0,0,0,0,0,0],gs:0,exc:0,rigs:[],dr:0,prk:{},pkN:0,ord:[],ordN:0,bst:{},x2t:null,rodN:0,cell:0,dbl:[],spt:'',crew:{},box:0,dyn:0,stash:[],drU:0,yard:{},skT:0,skS:0,sk:[],skNew:0,cz:{glv:0,skn:1,scn:0,lmp:0,spk:0},cs:{},cst:0,stv:[],nst:2,crk:[],melt:{},lens:0,let:[],bat:0,tamT:null,tl:[0,0,0,0,0,0],geo:[0,0,0,0,0,0],boom:0,tc:{},en:100,bag:[],vit:{},finds:[],ch:[],lamps:[],nl:3,pos:[0,0,6.5],yaw:0,pitch:-.98,maxD:0,heart:0,era:0,sold:0,earn:0,digs:0,tips:0,ad:0});
const val=k=>UP[k].v[S.up[k]],bagMax=()=>ADM.bag&&ADM.on?999:val('bag')+2*pk('bag'),bagN=()=>SITE===3?S.bag.reduce((n,i)=>n+(typeof i==='number'&&IT.t[i]===0?2:1),0):S.bag.length,enMax=()=>val('bat'),vitN=()=>Object.keys(S.vit).length+(SITE>1?S.prt.length:S.finds.length),bonus=()=>1+.02*vitN()+(SITE>1?0:.01*yardN())+.03*pk('val'),price=i=>Math.round(info(i).v*bonus()*(DBL.has(i)?2:1)*(CRK.has(i)?.5:1));
// ───────── сохранение: браузер + личное облако страницы ─────────
const SAVE={key:'kern.save.v1',ready:false,db:null,doc:null,seg:0,
 takenStr(){const n=Math.ceil(IT.n/6);let s='';for(let i=0;i<n;i++){let v=0;for(let b=0;b<6;b++)if(IT.s[i*6+b]===T_GONE)v|=1<<b;s+=B64[v]}return s},
 obj(){return{...S,dyn:S.dyn+bombs.length,taken:this.takenStr(),moved:{...moved},n:IT.n}},
 local(){try{localStorage.setItem(this.key,JSON.stringify(this.obj()));localStorage.setItem(this.key+'.dig',digLog.join(''))}catch(e){}},
 readLocal(){try{const s=JSON.parse(localStorage.getItem(this.key));if(s&&s.v)return{s,log:localStorage.getItem(this.key+'.dig')||''}}catch(e){}return null},
 packs(){const o={};for(const n in S?.pks||{}){let t=null;try{t=localStorage.getItem(packKey(n))}catch(e){}if(t)o[n]=t}return o},
 async cloudInit(){try{const u=window.claude?.use&&await claude.use('user'),d=u&&await claude.use('db');if(!d)return null;const id=await u.id();if(!id)return null;this.db=d;this.base='data/users/'+id+'/';const q=await d.doc(this.base+'kern').get();if(!q.exists)return null;const s=JSON.parse(q.data().j);let log='';const n=q.data().segs||0;const parts=await Promise.all([...Array(n)].map((_,i)=>d.doc(this.base+'kern-dig-'+i).get()));for(const p of parts){if(!p.exists)return null;log+=p.data().d}this.saved=log.length;const pk={};for(const[k,m]of Object.entries(q.data().pk||{})){const w=await Promise.all([...Array(m)].map((_,i)=>d.doc(this.base+'kern-p'+k+'-'+i).get()));if(w.some(p=>!p.exists))return null;pk[k]=w.map(p=>p.data().d).join('')}return{s,log,pk}}catch(e){return null}},
 busy:false,async cloud(now){if(SY.on)return SY.push(now);if(!this.db||this.busy||!S||!playing())return;this.busy=true;try{const log=digLog.join(''),Z=16000,n=Math.ceil(log.length/Z),from=log.length>=(this.saved||0)?Math.floor((this.saved||0)/Z):0;for(let i=from;i<n;i++)await this.db.doc(this.base+'kern-dig-'+i).set({d:log.slice(i*Z,(i+1)*Z)});const pk={},ps=this.packs();this.pz??={};for(const k in ps){const t=ps[k],m=Math.ceil(t.length/Z);pk[k]=m;if(this.pz[k]===t)continue;for(let i=0;i<m;i++)await this.db.doc(this.base+'kern-p'+k+'-'+i).set({d:t.slice(i*Z,(i+1)*Z)});this.pz[k]=t}await this.db.doc(this.base+'kern').set({j:JSON.stringify(this.obj()),segs:n,pk});this.saved=log.length}catch(e){}this.busy=false},
 t:0,tick(dt){this.t+=dt;if(this.t>12){this.t=0;this.local();this.k=(this.k||0)+1;if(this.k%(SY.on?2:5)===0)this.cloud()}}};
function rebin(i,y){const b=bin(IT.x[i],IT.y[i],IT.z[i]);if(binH[b]===i)binH[b]=IT.nx[i];else for(let e=binH[b];e>=0;e=IT.nx[e])if(IT.nx[e]===i){IT.nx[e]=IT.nx[i];break}IT.y[i]=y;const c=bin(IT.x[i],y,IT.z[i]);IT.nx[i]=binH[c];binH[c]=i;moved[i]=+y.toFixed(2)}
// чистый мир под сохранение (или новый)
function loadWorld(sv){const st_=SITES[sv?.s?.site]?sv.s.site:1;ESC=RFQ=null;if(st_!==SITE||!ME.under)setSite(st_);const nb=builtSite!==st_;if(nb&&st_>1)needCamp();digLog=[];bombs.length=blasts.length=0;DR=null;P.arm=0;P.tr=[];seen.clear();falling.length=0;for(const k in moved)delete moved[k];genField();gasInit();if(nb)buildUnder();S=Object.assign(newS(),sv?.s||{});S.site=st_;S.l2=S.l2.slice();S.vit={...S.vit};if(sv&&sv.s.c2===undefined)c2Old(st_);csFix(st_);siteRes();for(const k of['hs','rec'])S[k]={...S[k]};for(const k of['nt','prt','dbl'])S[k]=S[k].slice();S.bst={...S.bst};DBL=new Set(S.dbl);RT=GEOL=null;saOff();if(S.heart===2)S.hs[st_]=2;S.up=Object.assign(newS().up,sv?.s?.up||{});if(S.v<2){if(S.up.light>0)S.up.light++;S.v=2}/* v2: у фонаря появился уровень «нет» */if(sv&&!sv.s.tl){S.tl=[0,0,0,0,0,0].map((_,i)=>i<=S.tool?TL_M:0)}/* купленное до улучшений сразу прокачано */S.tl=S.tl.slice();S.cz=Object.assign(newS().cz,S.cz);delete S.taken;delete S.moved;genItems(S.seed);const oldG=sv&&(sv.s.gen||1)<2;if(oldG){S.gen=2;IT.t2=IT.t.slice();IT.r2=IT.r.slice();IT.t.set(IT.t0);IT.r.set(IT.r0)}else if(sv)keepOld(S.keep);
 if(sv){replay(sv.log);c2Fix();const t=sv.s.taken||'';const N_=sv.s.n,okN=N_===IT.n||N_===IT.n1||N_===IT.n0;if(okN)for(let i=0;i<N_;i++)if(B64R[t[i/6|0]]>>(i%6)&1)IT.s[i]=T_GONE;for(const k in sv.s.moved||{})if(+k<IT.n)rebin(+k,sv.s.moved[k]);
  // старое сохранение без жеод: в уже выкопанных местах их не показываем, чтобы не висели в воздухе
  if(okN)for(let i=N_;i<IT.n;i++)if(exposed(i))IT.s[i]=T_GONE;
  if(oldG){// раскладка новая, но всё, что игрок уже нашёл, не меняется
   const k=new Set([...S.bag,...S.stash,...Object.values(S.vit).filter(v=>typeof v==='number')]);for(let i=0;i<Math.min(N_,IT.n1)&&k.size<1500;i++)if(IT.s[i]!==T_GONE&&exposed(i))k.add(i);S.keep=[...k].filter(i=>i!=null);const a=IT.t.slice(),b=IT.r.slice();IT.t.set(IT.t2);IT.r.set(IT.r2);for(const i of S.keep){IT.t[i]=a[i];IT.r[i]=b[i]}}}
 for(let i=0;i<IT.n;i++)if(IT.s[i]!==T_GONE&&exposed(i))seen.add(i);dirty.clear();for(let i=0;i<CX*CY*CZ;i++)dirty.add(i);flushChunks();plantGrass();
 if(!sv){S.pos[1]=H(S.pos[0],S.pos[2])+.05}yardApply();checkSkins(true);S.crew={...S.crew};S.prk={...S.prk};S.ord=(S.ord||[]).map(o=>({...o}));Object.assign(P,{p:S.pos.slice(),v:[0,0,0],yaw:S.yaw,pitch:S.pitch,fuel:1,g:true});crewReset();rigBoot();P.rg=0;shDirty=true;init3()}
// ───────── игрок ─────────
const P={wj:3,p:[0,0,6],v:[0,0,0],yaw:0,pitch:-.5,fuel:1,g:true,bob:0,cl:0,sky:1,shake:0,fl:0,dmg:0,land:0};
const IN={mx:0,my:0,jump:false,act:false,actT:0,up:0};
let mode='boot';// boot menu play pause shop vitr trailer
const playing=()=>mode==='play'||mode==='shop'||mode==='pause'||mode==='vitr'||mode==='photo';
const WJ=3,EYE=1.5,RAD=.33,SPH=[.34,.9,1.38];
const eye=()=>{const e=P.e||P.p;return[e[0],e[1]+EYE+Math.sin(P.bob*2)*.017*(P.bs||0)-P.land*.10,e[2]]};
function follow(dt){const e=P.e;if(!e||len(sub(e,P.p))>1.1){P.e=P.p.slice();return}const k=1-Math.exp(-dt*26),y=1-Math.exp(-dt*(P.g?13:Math.abs(P.v[1])>5?60:30));e[0]+=(P.p[0]-e[0])*k;e[2]+=(P.p[2]-e[2])*k;e[1]+=clamp((P.p[1]-e[1])*y,-9,9);if(Math.abs(P.p[1]-e[1])>.45)e[1]=P.p[1]-Math.sign(P.p[1]-e[1])*.45;const sp=Math.hypot(P.v[0],P.v[2]);P.bs=(P.bs||0)+((P.g?clamp(sp/4.5):0)-(P.bs||0))*Math.min(1,dt*7)}
const dirOf=(y,p)=>[-Math.sin(y)*Math.cos(p),Math.sin(p),-Math.cos(y)*Math.cos(p)];
const DIRS=[[0,-1,0],[0,1,0]];for(let i=0;i<8;i++){const a=i/8*TAU,c=Math.cos(a),q=Math.sin(a);DIRS.push([c,0,q],[c*.72,-.69,q*.72]);if(i%2)DIRS.push([c*.72,.69,q*.72])}
// столкновения: смотрим настоящую породу в точках на поверхности тела, поэтому над ямой опоры нет
// Давления со всех сторон складываются по осям, поэтому между двух стен героя не перекидывает, а мелкий зазор SLOP гасит дрожь.
const SLOP=.009;
function solve(){let gr=false,wall=null,wd=0;for(let it=0;it<5;it++){const hi=[0,0,0],lo=[0,0,0];let any=false;for(const h of SPH)for(const d of DIRS){if(d[1]<0&&h>.5||d[1]>.1&&h<1)continue;const x=P.p[0]+d[0]*RAD,y=P.p[1]+h+d[1]*RAD,z=P.p[2]+d[2]*RAD,v=D(x,y,z)-SLOP;if(v<=0)continue;
   let n;if(d[1]===-1)n=[0,1,0];else{n=gradD(x,y,z);if(len(n)<.5||dot(n,d)>-.15)n=mul(d,-1)}const k=Math.min(v,.22);any=true;for(let q=0;q<3;q++){hi[q]=Math.max(hi[q],n[q]*k);lo[q]=Math.min(lo[q],n[q]*k)}
   // крутая стенка без прыжка не подбрасывает вверх
   const vn_=!P.air&&n[1]>0&&n[1]<.36?norm([n[0],0,n[2]]):n,q=dot(P.v,vn_);if(q<0)P.v=sub(P.v,mul(vn_,q));if(n[1]>.38)gr=true;if(Math.abs(n[1])<.6&&v>wd){wd=v;wall=n}}
  if(!any)break;for(let q=0;q<3;q++)P.p[q]+=(hi[q]+lo[q])*(it<3?1:.6)}
 // постройки
 const box=(cx,cz,hx,hz)=>{const dx=P.p[0]-cx,dz=P.p[2]-cz;if(Math.abs(dx)<hx&&Math.abs(dz)<hz&&P.p[1]>-2){const a=hx-Math.abs(dx),b=hz-Math.abs(dz);if(a<b)P.p[0]+=Math.sign(dx)*a;else P.p[2]+=Math.sign(dz)*b}};
 box(SHOP[0],SHOP[2],3.95,2.75);box(VITR[0],VITR[2],1.95,1.0);box(KIOS[0],KIOS[1],1.62,1.18);box(MILL[0],MILL[1],1.8,1.8);if(SITE===1){for(const y of YARD)if(S.yard[y.id])for(const b of y.b)box(...b)}else for(const b of CAMP)box(...b);if(jeepOn())box(JEEP[0],JEEP[1],1.7,2.3);rigSolve();const r=Math.hypot(P.p[0],P.p[2]+8);if(r>44){P.p[0]*=44/r;P.p[2]=(P.p[2]+8)*44/r-8}
 return[gr,wall]}
const bodyFree=p=>{for(const h of SPH)for(const d of DIRS){if(d[1]<0&&h>.5||d[1]>.1&&h<1)continue;if(D(p[0]+d[0]*RAD,p[1]+h+d[1]*RAD,p[2]+d[2]*RAD)>.035)return false}return true};
function stepPlayer(dt){if(SITE===3&&swimOn(dt))return;let mx=IN.mx,my=IN.my;const l=Math.hypot(mx,my);if(l>1){mx/=l;my/=l}const s=Math.sin(P.yaw),c=Math.cos(P.yaw),wx=c*mx-s*my,wz=-s*mx-c*my,sp=4.5,ac=P.g?14:5;
 P.v[0]+=(wx*sp-P.v[0])*Math.min(1,ac*dt);P.v[2]+=(wz*sp-P.v[2])*Math.min(1,ac*dt);P.v[1]-=19*dt;
 const jl=val('jet');P.jet=false;
 P.jb=Math.max(0,(P.jb||0)-dt);P.co=P.g?.16:Math.max(0,(P.co||0)-dt);
 if(IN.jump){if(!P.jh){P.jh=true;P.ja=0;P.jb=.14;STK.j++}else if(jl&&(P.ja=(P.ja||0)+dt)>.16&&P.fuel>0&&S.en>.2){P.jet=true;P.fuel=Math.max(0,P.fuel-dt/jl[0]);S.en=Math.max(0,S.en-1.3*eK()*dt);P.v[1]=Math.min(jl[1],P.v[1]+(26+jl[1]*2)*dt)}}else{P.jh=false;P.ja=0}
 if(P.jb>0){if(P.co>0){P.v[1]=6.6*Math.sqrt(1+.13*pk('jmp'))*(ESC?1.72:1);P.g=false;P.air=true;P.mn=0;P.co=0;P.jb=0;P.wt=0;AU.via('step',()=>AU.noise(500,.8,.1,.1,'lowpass'))}
  else if(P.wt>0&&P.wj>0){const n=norm([P.wn[0],0,P.wn[2]]);P.v=[n[0]*2.5+P.v[0]*.3,5.5*Math.sqrt(1+.13*pk('jmp')),n[2]*2.5+P.v[2]*.3];P.wj--;P.jb=0;P.wt=0;P.air=true;P.mn=0;AU.via('step',()=>{AU.noise(900,1.2,.22,.1);AU.tone(150+60*(WJ-P.wj),.12,.1,'sine',0,.1)});puff([P.p[0]-n[0]*.3,P.p[1]+.3,P.p[2]-n[2]*.3],3,layerAt(H(P.p[0],P.p[2])-P.p[1]).p,.6)}
  else if(P.wt>0&&!P.wj&&!P.tw){P.tw=1;P.jb=0;say('Три отскока подряд, дальше нужен уступ. Выкопай ступеньку',3.5)}}
 const vy=P.v[1];P.v[1]=Math.max(P.v[1],-17);const st=Math.min(.16/Math.max(.1,len(P.v)),dt);
 let gr=false,wall=null;for(let q=dt;q>1e-5;q-=st){const e=Math.min(q,st);P.p=add(P.p,mul(P.v,e));const[g,w]=solve();gr=gr||g;wall=w||wall}
 // идёшь под уклон — ноги остаются на земле
 if(P.jet)P.air=true;P.at=P.air?0:(P.at||0)+dt;if(gr&&P.v[1]<=.15)P.air=false;if(P.co>0&&!P.air&&P.v[1]>0&&!gr&&!wall)P.v[1]=0;if(!gr&&P.co>0&&!P.air&&P.v[1]<=0){let q=0;while(q<.28&&D(P.p[0],P.p[1]-q,P.p[2])<=SLOP)q+=.02;if(q<.28){P.p[1]-=Math.min(Math.max(0,q-.02),4.2*dt);P.v[1]=0;gr=true}}
 if(gr&&!P.g&&vy<-5){P.land=clamp(-vy/14);AU.land();puff(P.p,8,P.sky>.3?LAYERS[0].p:layerAt(H(P.p[0],P.p[2])-P.p[1]).p)}P.g=gr;if(gr&&!P.jet)P.fuel=Math.min(1,P.fuel+dt*(.35+(P.sky>.6?.5:0)));
 if(wall){P.wn=wall;P.wt=.16}else P.wt=Math.max(0,(P.wt||0)-dt);
 // постоял на опоре — ноги отдохнули, снова есть три отскока
 // зажало так, что ноги не достают до дна: это тоже опора, можно прыгать
 const old=P.lp||P.p.slice(),mv=len(sub(P.p,old))/dt;P.lp=P.p.slice();P.wdg=(wall||gr)&&mv<.35&&P.v[1]<=.5?(P.wdg||0)+dt:0;if(P.wdg>.12&&!gr){gr=true;P.v[1]=0}
 // стоит без движения — замирает на месте, пока игрок не двинется или под ногами не выкопают
 P.sl=l<.05&&!IN.jump&&!P.jet&&(gr||wall)&&mv<.6?(P.sl||0)+dt:0;if(P.sl>.12){P.p=old;P.lp=old.slice();P.v=[0,0,0];gr=true}
 P.rest=gr&&P.v[1]<.6?(P.rest||0)+dt:0;if(P.rest>.07){P.wj=WJ;P.air=false}P.mc=Math.max(0,(P.mc||0)-dt);
 // допрыгнул до уступа: подтянуться через край
 P.ft=Math.max(0,(P.ft||0)-dt);if(P.wt>0&&!P.mc&&l>.4){const n=norm([P.wn[0],0,P.wn[2]]),up=(hs,f)=>{if(-(n[0]*wx+n[2]*wz)>.35*l)for(const h of hs)if(bodyFree([P.p[0]-n[0]*f,P.p[1]+h,P.p[2]-n[2]*f])){P.v[1]=Math.max(P.v[1],Math.sqrt(38*(h+.07)));return true}return false};
  if((P.air||P.at<.45)&&!P.g){if(P.mn<3&&up([.12,.24,.36,.46],.36)){P.mc=.3;P.mn++}}
  // невысокий бугор на ходу перешагивает сам; если не вышло, на том же месте не дёргается
  else if(P.g&&!IN.act&&(!P.ft||!P.fx||Math.hypot(P.p[0]-P.fx[0],P.p[2]-P.fx[2])>.35)&&up([.18,.32,.45,.56],.34)){P.mc=.4;P.fx=P.p.slice();P.ft=1.5;P.air=true;P.mn=2;P.co=0;P.g=gr=false}}
 const gs=Math.hypot(P.v[0],P.v[2]);if(P.g&&l>.1&&gs>.4){const b=P.bob;P.bob+=dt*gs*1.55;if(Math.floor(b/Math.PI)!==Math.floor(P.bob/Math.PI))AU.step(P.sky<.3),gxStep()}P.land*=Math.exp(-dt*9);
 if(P.p[1]<-61){P.p[1]=-59}}
// ───────── прицел ─────────
let TG=null;
function aim(R=val('reach')+.8){const e=eye(),d=dirOf(P.yaw,P.pitch);let t=.15,h=null;for(;t<R;t+=.07)if(D(e[0]+d[0]*t,e[1]+d[1]*t,e[2]+d[2]*t)>0){for(let k=0;k<5;k++)t-=.07/(2<<k)*(D(e[0]+d[0]*t,e[1]+d[1]*t,e[2]+d[2]*t)>0?1:-1);h=t;break}
 const lim=h??R;let best=null,bt=1e9;const hit=(p,r,ex)=>{const o=sub(p,e),b=dot(o,d);if(b<0||b-r>R)return;const q=dot(o,o)-b*b;if(q<r*r&&b<lim+ex&&b<bt){bt=b;return true}};
 const m=add(e,mul(d,R/2));for(const i of itemsNear(...m,R/2+.5))if(seen.has(i)&&hit([IT.x[i],IT.y[i],IT.z[i]],Math.max(IT.r[i]*1.12,.17),IT.r[i]*.85))best={k:'item',i};
 S.lamps.forEach((q,i)=>{if(hit(q,.2,.2))best={k:'lamp',i}});if(SITE===3)S.stv.forEach((q,i)=>{if(hit([q[0],q[1]+.4,q[2]],.36,.4))best={k:'stove',i}});if(SITE===1)for(let i=0;i<NOTES.length;i++)if(noteOn(i)&&hit(notePos(i).p,.20,.25))best={k:'note',i};CHESTS.forEach((c,i)=>{if(!S.ch.includes(i)&&hit([c.p[0],c.p[1]+.3,c.p[2]],.6,.5))best={k:'chest',i}});if(!S.heart&&hit(HEART,SITE===3?3.1:1.0,SITE===3?3:.5))best={k:'heart'};
 if(best){best.t=bt;best.p=add(e,mul(d,bt));return best}if(h!=null){const p=add(e,mul(d,h));return{k:'rock',t:h,p,n:gradD(...p),d}}return null}
// ───────── копание и сбор ─────────
const chips=[],parts=[],fly=[];
function part(p,v,life,s,c,a,g=0,add_=0,gr=0){if(parts.length<620)parts.push({p,v,l:life,L:life,s,c,a,g,ad:add_,gr})}
const rn=(a=1)=>(Math.random()-.5)*2*a;
function puff(p,n,c,k=1){const b=.30+.70*Math.max(P.sky*DAY.lum,.28);for(let i=0;i<n;i++)part([p[0]+rn(.12),p[1]+rn(.1)+.05,p[2]+rn(.12)],[rn(.8)*k,.5+Math.random()*.7,rn(.8)*k],.5+Math.random()*.6,.07+Math.random()*.10,mul(c,b*(.8+Math.random()*.4)),.20,-.08,0,.30)}
function chip(p,n,c,k,s=1){for(let i=0;i<k;i++){if(chips.length>=130)chips.shift();chips.push({p:add(p,mul(n,.05)),v:add(mul(n,1.6+Math.random()*2),[rn(1.4),1+Math.random()*1.8,rn(1.4)]),r:Math.random()*6,w:rn(9),a:norm([rn(),rn(),rn()]),s:(.012+Math.random()*Math.random()*.034)*s,c:mul(c,.7+Math.random()*.5),l:1.1+Math.random()*.9})}}
function bite(p,d,n,feet,tool=S.tool,free=false){if(SITE===3&&!free)crkHit(add(p,mul(d,.2)),R0_()*.8);const T=TOOLS[tool],dep=H(p[0],p[2])-p[1],L=layerAt(dep),I2=SITE>1&&!free?lyI(Math.max(0,dep)):-1,k=I2<0?T.pw/L.hard:I2<2?1:.1,CN_=free&&CINE_T[tool],sc=I2>=0?1:CN_?clamp(Math.pow(CN_[1]/L.hard,.68),.3,1):digK(k),r=I2>=0?R0_()*K0[I2]:(CN_?CN_[0]:toolR(tool))*sc;
 if(!free&&(Math.max(Math.abs(p[0]),Math.abs(p[2]))>19.2||p[1]<-60)){say('Дальше порода участка кончается');return 0}
 const c=add(p,mul(d,r*(I2>=0?.35:CN_?sc<.7?.15:.3:T.o+TK.o*(1-tlR(tool,S.tl[tool]||0))*2))),wallDig=d[1]>-.5&&p[1]>feet+.12,clip=wallDig?feet+.02:-1e9;const got=dig(c[0]+rn(.02),c[1],c[2]+rn(.02),CN_?r:r+rn(.025),clip);
 if(got>0){for(const q of crumbs(...c,r))dig(...q,-1e9);refreshItems(...c,r+.6);if(dep<1.5)cutGrass(p[0],p[2],r*.95);const nn=n||mul(d,-1);puff(p,3+tool,L.p);chip(p,nn,L.p,4+tool*2,.8+r*.6);gxHit(p,nn,L,tool);if(tool>=4)for(let i=0;i<5;i++)part(add(p,mul(nn,.05)),[nn[0]*2+rn(2),nn[1]*2+rn(2)+1,nn[2]*2+rn(2)],.25+Math.random()*.3,.012+Math.random()*.02,tool===5?[.4,1.1,2.2]:[2.4,1.1,.3],3.2,3,1);if(!free&&S.cz.spk){const q=SPARKS[S.cz.spk];for(let i=0;i<9;i++)part(add(p,mul(nn,.05)),[nn[0]*2.4+rn(2.4),nn[1]*2.4+rn(2.4)+1.3,nn[2]*2.4+rn(2.4)],.35+Math.random()*.45,.011+Math.random()*.016,q.rb?mul(SCOL[1+(Math.random()*9|0)],3.4):q.c,3.1,.9,1)}AU.dig(L.hard,P.sky<.35);if(!free)vibRock(L.hard);if(I2>(SITE===3?1:1))say(`${L.n}: «${T.n}» только царапает. ${canL(I2)?'Возьми '+T2[S.t2].n.toLowerCase():'Нужен новый инструмент'}`,3);else if(k<.39)say('Порода почти не поддаётся. Нужен инструмент мощнее',3);if(I2>=0)gasHit(c,r,0)}return got}
function extract(i){IT.s[i]=T_GONE;seen.delete(i);if(!(i in moved))dig(IT.x[i],IT.y[i],IT.z[i],IT.r[i]*.95,-1e9);refreshItems(IT.x[i],IT.y[i],IT.z[i],IT.r[i]+.7)}
// камень уходит в рюкзак: рукой, магнитом или цепью
function grab(i){const q=info(i);extract(i);S.bag.push(i);if(bOn('x2')&&!isGeo(i)){S.dbl.push(i);DBL.add(i)}{const t=q.t+tO();S.tc[t]=(S.tc[t]||0)+1;if(q.t<10&&q.w>(S.rec[t]?.[0]||0))S.rec[t]=[+q.w.toFixed(3),q.pu]}if(isNight())S.nk++;vib(q.T.rar>2?'ok':'light');if(SITE>1)ordSay(i);if(SITE===3)grab3(i);fly.push({i,t:0,p:[IT.x[i],IT.y[i],IT.z[i]]});AU.pick(q.T.rar);puff([IT.x[i],IT.y[i],IT.z[i]],4,layerAt(-IT.y[i]).p,.5);if(q.T.rar>1)for(let k=0;k<10;k++)part([IT.x[i],IT.y[i],IT.z[i]],[rn(1.4),rn(1.4)+.8,rn(1.4)],.6,.02,mul(hex(q.T.ui),2.2),3,1,1);pickNote(q,i);if(bagN()>=bagMax())say('Рюкзак полон. Пора в мастерскую',4);if(isGeo(i)&&S.rodN>0){S.rodN--;RT=null;say(S.rodN?'Лоза ведёт ещё '+plG(S.rodN):'Лоза довела до всех трёх жеод',2.6)}}
function take(){if(!TG)return false;if(TG.k==='item'){const i=TG.i;if(bagN()>=bagMax()){say('Рюкзак полон. Неси добычу в мастерскую');AU.no();IN.actT=.6;return true}grab(i);return true}
 if(TG.k==='lamp'){S.lamps.splice(TG.i,1);S.nl++;AU.ui();return true}
 if(TG.k==='note'){readNote(TG.i);return true}
 if(TG.k==='chest'&&SITE>1){const i=TG.i,C=CHESTS[i],q=PARTS[C.f];S.ch.push(i);C.o=0;AU.chest();vib('ok');if(!S.prt.includes(C.f))S.prt.push(C.f);S.money+=q.v;S.earn+=q.v;partCard(q,C.f);SAVE.local();return true}
 if(TG.k==='chest'){const i=TG.i,C=CHESTS[i];S.ch.push(i);C.o=0;AU.chest();vib('ok');if(!S.finds.includes(C.f))S.finds.push(C.f);const f=FINDS[C.f],m=f.v;S.money+=m;S.earn+=m;for(let k=0;k<26;k++)part([C.p[0]+rn(.3),C.p[1]+.4,C.p[2]+rn(.3)],[rn(.6),1+Math.random()*1.6,rn(.6)],1.3,.018,[2.4,1.5,.5],3,-.2,1);findCard(C.f,m);SAVE.local();return true}
 if(TG.k==='heart'&&SITE===3){IN.lk=1;rhyGo();return true}if(TG.k==='stove'){S.stv.splice(TG.i,1);S.nst++;AU.via('dig',()=>AU.clank(0,.25,300));return true}
 if(TG.k==='heart'){S.heart=1;P.fl=1.6;P.shake=1;AU.via('mus',()=>{AU.boom(1.2);AU.brand()});for(let k=0;k<90;k++)part([HEART[0]+rn(.6),HEART[1]+rn(.6),HEART[2]+rn(.6)],[rn(4),rn(4),rn(4)],1.8,.05,[3,.9,.3],3.4,0,1);PL.forEach(l=>{if(l.heart)l.c=mul(l.c,.36)});vib('boom');bigNote(SITE===3?'Третье Сердце у тебя':SITE>1?'Второе Сердце у тебя':'Сердце горы у тебя','Подними его наверх, к мастерской');SAVE.local();return true}return false}
// ───────── налобный фонарь: куплен, включён и есть заряд ─────────
const HL={k:0,out:0,warn:0};
function toggleLight(){if(!S.up.light){say('Фонарь продаётся в мастерской за '+UP.light.p[0]);return AU.no()}S.lon=S.lon?0:1;AU.noise(2600,3,.12,.04);AU.tone(S.lon?900:520,.05,.12);if(S.lon&&S.en<=0)say('Заряд кончился');SAVE.local()}
// тратит заряд только под землёй и только когда светит; на паузе, в меню и в мастерской stepGame не идёт
function stepLight(dt,d){const on=S.up.light>0&&S.lon;if(on&&S.en>0&&d>1&&P.sky<.62){S.en=Math.max(0,S.en-LIGHT_E[S.up.light]*eK()*dt);if(S.en<=0&&!HL.out){HL.out=1;say('Заряд кончился',3.5);AU.no()}else if(S.en<10&&!HL.warn){HL.warn=1;say('Фонарь садится. Осталось 10 единиц заряда',3)}}if(S.en>12)HL.warn=0;if(S.en>0)HL.out=0;
 let k=on&&S.en>0?1:0;if(k&&S.en<10){const e=S.en/10,q=Math.sin(T0*31)*Math.sin(T0*13.7)*Math.sin(T0*5.3);k=(.30+.55*e)*(q>.30-.18*(1-e)?.18:1-.10*Math.abs(Math.sin(T0*23)))}HL.k+=(k-HL.k)*Math.min(1,dt*(S.en<10?40:14))}
// ямка уже плеч: под ногами пусто, а держит край. Удар вниз сам ложится на этот край, иначе в узкой яме не провалиться
function rim(){if(IN.jump||P.jet||Math.abs(P.v[1])>1.5||P.pitch>-1.2||Math.max(D(P.p[0],P.p[1]-.12,P.p[2]),D(P.p[0],P.p[1]-.25,P.p[2]))>.08||TG&&(TG.k!=='rock'||TG.p[1]>P.p[1]-.12))return null;let b=null,bv=-.05;for(const h of SPH)for(const d of DIRS){if(d[1]<0&&h>.5||d[1]>.1)continue;const p=[P.p[0]+d[0]*RAD,P.p[1]+h+d[1]*RAD,P.p[2]+d[2]*RAD],v=D(...p)+Math.random()*.012;if(v>bv){bv=v;b={k:'rock',t:EYE-h,p,d:norm([d[0],-.75*Math.hypot(d[0],d[2])-.1,d[2]]),n:gradD(...p)}}}return b}
let sw=null,swAnim=0;
function stepAct(dt){const T=TOOLS[S.tool];IN.actT-=dt;if(!IN.act)IN.lk=0;if(RHY.on)return;if(P.rg){if(IN.act&&!IN.lk){IN.lk=1;rigPlace()}return}if(P.arm){if(IN.act&&!IN.lk){IN.lk=1;if(TG&&(TG.k==='heart'||TG.k==='chest'))take();else plantDyn()}return}if(IN.lk)return;const spc=heldSp(),mot=!spc&&S.tool>=3;AU.set(AU.drill||{gain:{setTargetAtTime(){}}},mot&&IN.act&&S.en>0&&mode==='play'?(.05+.03*(S.tool-3)):0,.05);if(AU.c&&AU.dro)AU.dro.frequency.setTargetAtTime([0,0,0,46,110,240][S.tool]*(TG?.k==='rock'?.8:1.1),AU.c.currentTime,.05);if(spc)return stepSpec(dt,spc);
 if(sw){sw.t+=dt;if(!sw.h&&sw.t>=sw.d*.42){sw.h=true;TG=rim()||TG;if(TG&&TG.k==='rock'){if(S.en<needE()){if(!sw.w){say('Заряд кончился. Подзарядись в мастерской',3);AU.no()}}else{const g=bite(TG.p,TG.d,TG.n,P.p[1]);if(g>0){S.en=Math.max(0,S.en-needE());S.digs++;P.shake=Math.max(P.shake,mot?.10:.2)}}}else{AU.via('dig',()=>AU.noise(1100,.6,.05,.12));if(!TG&&P.pitch<-.2)say('Далеко. Подойди ближе или опусти прицел')}}if(sw.t>=sw.d)sw=null}
 if(IN.act&&IN.actT<=0&&!sw){if(TG&&TG.k!=='rock'){if(take())IN.actT=.24}else{sw={t:0,d:(SITE>1?I0_():toolIv(S.tool))/pK(),h:false}}}}
let scanT=0,scanR=0,scanP=null,scanD=1,scanL=[];
// волна от точки p на r метров: общая для игры и ролика
function scanGo(p,r,d){scanD=scanT=d;scanR=r;scanP=p;scanL=itemsNear(...p,r).filter(isOre).map(i=>[Math.hypot(IT.x[i]-p[0],IT.y[i]-p[1],IT.z[i]-p[2]),i]).filter(q=>q[0]<r).sort((a,b)=>a[0]-b[0]).slice(0,1200).map(q=>q[1])}
function scan(){const l=val('scan');if(!l){say('Сканер продаётся в мастерской за 300');AU.no();return}if(scanT>0)return;const se=Math.round(SCAN_E*eK()*10)/10;if(S.en<se){say('Не хватает заряда: нужно '+se.toString().replace('.',','));AU.no();return}S.en-=se;scanD=scanT=l[1]+.5;scanR=l[0];scanP=add(eye(),[0,-.55,0]);AU.scan();const w=.45+scanR*.085;
 const near=itemsNear(...scanP,scanR).filter(isOre).map(i=>[Math.hypot(IT.x[i]-scanP[0],IT.y[i]-scanP[1],IT.z[i]-scanP[2]),i]).filter(q=>q[0]<scanR).sort((a,b)=>a[0]-b[0]);scanL=near.slice(0,1200).map(q=>q[1]);
 const first={};for(const[d,i]of near)first[IT.t[i]]??=d;const ty=Object.keys(first).map(Number).sort((a,b)=>(b===10?4.5:b)-(a===10?4.5:a));
 // каждый вид отзывается своей нотой, когда до него доходит волна
 AU.via('scan',()=>ty.slice(0,6).forEach(t=>AU.tone([294,330,392,440,523,587,659,784,880,1047,698][t],.09,.55,'sine',first[t]/scanR*w*.8,.6)));
 if(!ty.length)AU.via('scan',()=>AU.tone(220,.08,.4,'sine',w,.4,150))}
function placeLamp(){if(!S.nl){say('Лампы кончились. В мастерской по '+LAMP_P);AU.no();return}if(!TG||TG.k!=='rock'){say('Наведи прицел на стену или пол');return}S.nl--;S.lamps.push(add(TG.p,add(mul(TG.n,.13),[0,TG.n[1]>.5?.16:-.05,0])).map(v=>+v.toFixed(2)));AU.noise(1500,2,.2,.08);AU.tone(700,.08,.2)}
// ───────── продажа и покупки ─────────
let ORDL={m:0,n:0};// что добавили заказы в последней продаже
function sell(ids){ids=ids.filter(i=>!isGeo(i));let m=0;for(const i of ids)m+=price(i);ORDL=SITE>1?ordSell(ids):{m:0,n:0};m+=ORDL.m;S.bag=S.bag.filter(i=>!ids.includes(i));S.stash=S.stash.filter(i=>!ids.includes(i));if(S.dbl.length)dblTidy();S.money+=m;S.earn+=m;S.sold+=ids.length;if(m){AU.coin(3+ids.length);SAVE.local()}return m}
function buy(k){let p;if(k==='t2')return t2Buy();if(k.startsWith('l2:'))return l2Buy(+k.slice(3));if(k==='tool'){const T=TOOLS[S.tool+1];if(!T||S.money<T.price)return AU.no();S.money-=T.price;S.tool++;S.en=enMax()}else if(k==='tl'){const l=S.tl[S.tool],c=tlPrice(S.tool,l);if(l>=TL_M||S.money<c)return AU.no();S.money-=c;S.tl[S.tool]=l+1}else if(k==='stove'){if(S.money<STV_P)return AU.no();S.money-=STV_P;S.nst++}else if(k==='lamp'){if(S.money<LAMP_P)return AU.no();S.money-=LAMP_P;S.nl++}else if(k==='dyn'){if(S.money<dynP()||S.dyn>=DYN_MAX)return AU.no();S.money-=dynP();S.dyn++}else{p=S.up[k]<upN(k)?UP[k].p[S.up[k]]:null;if(p==null||S.money<p)return AU.no();S.money-=p;S.up[k]++;if(k==='bat')S.en=enMax()}AU.buy();SAVE.local()}
const chargeCost=()=>Math.ceil((enMax()-S.en)/12);
// резерв: монет нет совсем, заряда меньше двадцати. С монетами он не нужен: даже за одну заряжают полностью
const RES=20,resOk=()=>S.money<1&&S.en<RES;
function charge(){if(resOk()){S.en=RES;AU.buy();SAVE.local();return say('Резерв: '+RES+' заряда бесплатно',2.4)}const c=Math.min(S.money,chargeCost());S.money-=c;S.en=enMax();AU.buy()}
function toVit(i){const q=info(i),o=S.vit[q.t];if(typeof o==='object'&&o){S.money+=o.v;S.earn+=o.v;say('Прежний образец ушёл за '+nf(o.v))}S.bag=S.bag.filter(b=>b!==i);S.stash=S.stash.filter(b=>b!==i);if(typeof o==='number')S.stash.push(o);S.vit[q.t]=i;AU.pick(q.T.rar);SAVE.local()}
const nearShop=()=>Math.hypot(P.p[0]-SHOP[0],P.p[2]-SHOP[2]-2.6)<4.6&&P.p[1]>-1.5,nearKios=()=>Math.hypot(P.p[0]-KIOS[0]-.55,P.p[2]-KIOS[1]-1.5)<2.7&&P.p[1]>-1.5,nearVit=()=>Math.hypot(P.p[0]-VITR[0],P.p[2]-VITR[2]-1)<2.7&&P.p[1]>-1.5;
const nearJeep=()=>jeepOn()&&Math.hypot(P.p[0]-JEEP[0],P.p[2]-JEEP[1])<4.1&&P.p[1]>-1.5;
function goal(){const dry=SITE>1?S.en<e2('')*eK():S.en<needE();if(S.heart===1)return{t:'Отнеси Сердце в мастерскую',p:[SHOP[0],0,SHOP[2]+3]};if(bagN()>=bagMax()||(dry&&P.p[1]<1))return{t:bagN()>=bagMax()?'Рюкзак полон, пора наверх':'Заряд кончился, пора наверх',p:[SHOP[0],0,SHOP[2]+3]};{const g=S.rodN>0&&rodGoal();if(g)return g}if(SITE>1)return goal2();
 if(S.digs<3)return{t:'Копай землю под ногами'};if(!S.sold&&S.bag.length<3)return{t:'Найди три камня: '+S.bag.length+' из 3'};if(!S.sold)return{t:'Продай добычу в мастерской',p:[SHOP[0],0,SHOP[2]+3]};
 if(S.bag.some(isGeo)&&!geoN())return{t:'Расколи жеоду в мастерской',p:[SHOP[0],0,SHOP[2]+3]};if(!S.up.light&&(S.maxD>6||S.money>=UP.light.p[0]))return{t:'Купи фонарь, внизу темно · '+UP.light.p[0],p:[SHOP[0],0,SHOP[2]+3]};for(let i=0;i<3;i++)if(!S.ch.includes(i))return{t:ADITS[i].n,d:-ADITS[i].y-.5,p:[ADITS[i].p[2][0],ADITS[i].y,ADITS[i].p[2][1]]};if(!S.heart)return{t:'Сердце горы',d:58,p:HEART};if(SITE===1&&jeepOn()&&!S.pks)return{t:'Поговори с приезжими',p:[JEEP[0],0,JEEP[1]+2]};return{t:'Собери витрину: '+vitN()+' из 18'}}
let lastL=null,drip=0;
// ───────── застрял без заряда: игра сама предлагает спасателей ─────────
// копать нечем, под землёй, и человек топчется на пятачке: 8 прыжков за 20 секунд, или 45 секунд без толку, или за 75 секунд не поднялся ни на шаг
const STK={a:null,t:0,j:0,b:0,tb:0,on:false};// выбрался выше на полтора метра, значит идёт, и кнопка уходит
function stuckOff(){STK.a=null;STK.t=STK.tb=STK.j=0;STK.on=false}
function stepStuck(dt,d){const K=STK;if(d<1.5||S.en>=(SITE>1?e2('')*eK():needE())||P.sky>.97&&d<2)return stuckOff();if(!K.a){K.a=P.p.slice();K.t=K.tb=K.j=0;K.b=P.p[1];return}
 K.t+=dt;K.tb+=dt;if(P.g){const y=P.p[1];if(K.t<2)K.b=Math.min(K.b,y);if(y>K.b+1.5){stuckOff();return}if(len(sub(P.p,K.a))>3.5){K.a=P.p.slice();K.t=K.j=0;if(y<K.b-3){K.b=y;K.tb=0}}}
 if(!K.on&&(K.t>20&&K.j>=8||K.t>45||K.tb>75)){K.on=true;say('Застрял без заряда? Спасатели поднимут наверх',4.5)}}
function stepGame(dt){S.t+=dt;stepDay(dt);const x0=P.p[0],z0=P.p[2];const n=Math.max(1,Math.ceil(dt/.02));for(let i=0;i<n;i++)stepPlayer(dt/n);if(P.g)S.wk+=Math.min(.3,Math.hypot(P.p[0]-x0,P.p[2]-z0));follow(dt);{const h_=P.arm||P.rg?'':heldSp(),ch=h_==='chain'||h_==='hyd'||h_==='hrp'||h_==='cry'||h_==='lns';TG=aim(P.rg?5:h_==='chain'?CHR:h_==='hyd'?HYR:h_==='hrp'?HPR:h_==='cry'||h_==='lns'?CYR:undefined);if((h_==='hyd'||h_==='cry'||h_==='lns')&&TG?.k==='item'&&TG.t>val('reach')+.8)TG={k:'rock',t:TG.t,p:TG.p,n:gradD(...TG.p),d:dirOf(P.yaw,P.pitch)};if(ch&&TG&&TG.k!=='rock'&&TG.k!=='item'&&TG.t>val('reach')+.8)TG=null}stepAct(dt);if(scanT>0)scanT-=dt;S.pos=P.p.map(v=>+v.toFixed(2));S.yaw=+P.yaw.toFixed(3);S.pitch=+P.pitch.toFixed(3);
 const d=Math.max(0,H(P.p[0],P.p[2])-P.p[1]);if(d>S.maxD){S.maxD=+d.toFixed(1)}const L=layerAt(d);if(d>.8&&L!==lastL&&L.y>(S.lay||0)){S.lay=L.y;bigNote(L.n,'Глубина '+L.y+' м');AU.via('cave',()=>AU.boom(.35))}lastL=L;
 ADITS.forEach((A,i)=>{if(!(S.ad>>i&1)&&Math.abs(P.p[1]-A.y)<1.2){for(let s=0;s<A.p.length;s++)if(Math.hypot(P.p[0]-A.p[s][0],P.p[2]-A.p[s][1])<4){S.ad|=1<<i;bigNote(A.n,A.s);break}}});
 if(ADM.on&&ADM.en){S.en=enMax();P.fuel=1}stepLight(dt,d);stepMore(dt,d);stepBoost(dt,d);stepCrew(dt);stepNew(dt);step2(dt,d);stepStuck(dt,d);if(S.heart===1&&nearShop()&&!ESC)finale();if(d<1)P.lw=0;else if(!P.lw&&!S.up.jet&&d>3&&S.en<enMax()*.25){P.lw=1;say('Заряда мало. Оставь на ступеньки наверх',3.5)}SAVE.tick(dt);drip-=dt;if(drip<0){drip=1.5+Math.random()*5;P.sky<.15?AU.drip():P.sky>.8&&(DAY.nt>.4?SITE===1&&Math.random()<.35&&AU.owl():DAY.fall<.4&&AU.bird())}
 if(d>49&&!S.heart){P.hb=(P.hb||0)-dt;const q=Math.hypot(P.p[0]-HEART[0],P.p[1]-HEART[1],P.p[2]-HEART[2]);if(P.hb<0){P.hb=SITE===3?3.4:SITE>1?1.85:1.15;AU.beat(clamp(1.1-q/18,.08,1))}}}
// частицы, осколки, падающие камни
function stepFx(dt){for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.l-=dt;if(q.l<=0){parts[i]=parts[parts.length-1];parts.pop();continue}q.v[1]-=q.g*dt*9;const k=Math.exp(-dt*(q.ad?.6:2.2));q.v=mul(q.v,k);q.p=add(q.p,mul(q.v,dt));q.s+=q.gr*dt}
 for(let i=chips.length-1;i>=0;i--){const q=chips[i];q.l-=dt;if(q.l<=0){chips.splice(i,1);continue}q.v[1]-=14*dt;const np=add(q.p,mul(q.v,dt));if(D(...np)>0){const n=gradD(...np),v=dot(q.v,n);q.v=mul(sub(q.v,mul(n,1.35*v)),.6);q.w*=.5}else q.p=np;q.r+=q.w*dt}
 for(let i=falling.length-1;i>=0;i--){const q=falling[i];q.v+=12*dt;const y=Math.max(q.to,IT.y[q.i]-q.v*dt);IT.s[q.i]===T_GONE?falling.splice(i,1):(rebin(q.i,y),y<=q.to&&falling.splice(i,1))}
 for(let i=fly.length-1;i>=0;i--){fly[i].t+=dt*3.2;if(fly[i].t>=1)fly.splice(i,1)}P.shake*=Math.exp(-dt*8);P.fl=Math.max(0,P.fl-dt*1.2);CHESTS.forEach((c,i)=>{c.o=S?.ch.includes(i)?Math.min(1,(c.o??1)+dt*1.6):0})}
