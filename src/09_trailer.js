// ───────── ролики на движке ─────────
let CN=null;
const pathAt=(A,t)=>{const p=A.p,L=[];let s=0;for(let i=0;i<3;i++){L.push(Math.hypot(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1]));s+=L[i]}t*=s;for(let i=0;i<3;i++){if(t<=L[i]||i===2){const k=t/L[i];return[lerp(p[i][0],p[i+1][0],k),A.y+1.35,lerp(p[i][1],p[i+1][1],k)]}t-=L[i]}};
const faceWall=(c,d,gap)=>{d=norm(d);let q=c.slice();for(let i=0;i<160&&D(...add(q,mul(d,gap)))<0;i++)q=add(q,mul(d,.08));return{e:q,l:add(q,d)}};
const digShot=(cap,d,tool,c,dir,gap,sway=.12)=>({cap,d,tool,on(q){q.f=faceWall(c(),dir,gap);q.n=0},fr(q,t,dt){const f=q.f,a=t*1.5,T={iv:CINE_T[tool][2]},e=f.e,l=add(f.l,[Math.sin(a)*sway+rn(.004),Math.sin(a*.7)*sway*.8,Math.cos(a)*sway]);view.m=lookAt(e,l);if(tool>=3)P.shake=.12;
  if(!sw){sw={t:0,d:T.iv,h:false}}sw.t+=dt;if(!sw.h&&sw.t>=sw.d*.42){sw.h=true;const r=norm(sub(l,e));let k=.2;while(k<4&&D(...add(e,mul(r,k)))<0)k+=.05;if(k<4){const p=add(e,mul(r,k)),n=gradD(...p);TG={k:'rock',p,n,d:r,t:k};bite(p,r,n,-99,tool,true);P.shake=.15}}if(sw.t>=sw.d)sw=null}});
const move=(a,b,la,lb,ease=true)=>(q,t)=>{let k=t/q.d;if(ease)k=k*k*(3-2*k);view.m=lookAt(mix3(a,b,k),mix3(la,lb,k))};
const SHOTS=()=>[
 {cap:'Дед всю жизнь искал одно место.',d:6.4,fov:52,fr:move([34,15,34],[13,7.5,15],[-6,5,-26],[-1,3,-26])},
 {cap:'Сердце горы. Пятьдесят восемь метров под нашим двором.',d:5.4,fov:46,fr:move([-6.5,1.3,-16.5],[4.5,2.1,-17.5],[-.5,2.6,-25],[1.8,2.2,-25])},
 {...digShot('Мне он оставил участок. И детскую лопатку.',5.4,0,()=>[.05,H(0,4)+1.45,4.9],[0,-1.05,-.72],1.35,.07),fov:60},
 {cap:'В его штольнях до сих пор горит свет.',d:5.6,fov:62,lr:9,head:.35,fr(q,t){const k=.10+t/q.d*.34;view.m=lookAt(pathAt(ADITS[0],k),pathAt(ADITS[0],k+.11))}},
 {cap:'Чем ниже, тем красивее. И дороже.',d:5,fov:64,lr:9,head:.4,fr(q,t){const c=CAVES[2].c,a=1.1+t*.17;view.m=lookAt(add(c,[Math.cos(a)*1.5,.5,Math.sin(a)*1.5]),add(c,[-Math.cos(a)*2.3,-.7+t*.10,-Math.sin(a)*2.3]))}},
 {...digShot('Копай.',2.6,2,()=>CAVES[0].c,[1,-.15,.55],1.5),fov:64,lr:14},
 {...digShot('Находи.',2.6,3,()=>CAVES[3].c,[-.5,.05,1],1.5),fov:64,lr:14},
 {...digShot('Спускайся глубже.',3.2,5,()=>CAVES[4].c,[.2,-.1,-1],1.7),fov:66,lr:16},
 {cap:'Дед остановился на пятьдесят втором метре.',d:4.6,fov:60,lr:9,head:.3,fr(q,t){const k=.52+t/q.d*.30;view.m=lookAt(pathAt(ADITS[2],k),pathAt(ADITS[2],Math.min(1,k+.14)))}},
 {cap:'Докопайся туда, куда не успел он.',d:6.4,fov:58,lr:9,head:.25,on(){this.b=0},fr(q,t){const h=HEART,a=2.2+t*.13,r=lerp(4.6,2.7,sstep(0,1,t/q.d));view.m=lookAt([h[0]+Math.cos(a)*r,h[1]+.5-t*.03,h[2]+Math.sin(a)*r],h);if(t>q.b){q.b=t+1.1;AU.beat(.9)}}}];
const FINAL=()=>[{cap:'Сердце горы вернулось домой.',d:6.5,fov:52,fr(q,t){const a=.4+t*.16;view.heart=[0,H(0,-14)+2.6+Math.sin(t)*.1,-15];view.heartS=1.5;view.m=lookAt([Math.sin(a)*6.5,H(0,-9)+1.7+t*.15,-15+Math.cos(a)*6.5],[0,2.7,-15])}},{cap:'Дед, я дошёл.',d:6.5,fov:50,fr(q,t){view.m=lookAt(mix3([5,3.4,-9],[16,13,14],sstep(0,1,t/6.5)),[0,2.7,-16])}}];
function playCine(list,done,music){mode='trailer';stopIn();$('menu').hidden=$('hud').hidden=true;$('sheet').hidden=true;$('cine').hidden=false;$('toast').style.opacity=0;$('bigw').innerHTML='';
 const bk={F:F.slice(),log:digLog.slice(),s:IT.s.slice(),y:IT.y.slice(),nx:IT.nx.slice(),h:binH.slice(),seen:[...seen],mv:{...moved},tr:new Set()};CN={list,i:-1,t:0,T:0,done,bk,dim:0};if(music)AU.trailer();next()}
function next(){CN.i++;CN.t=0;sw=null;TG=null;chips.length=0;parts.length=0;const q=CN.list[CN.i];if(!q)return endCine();q.on?.(q);view.cut=true;view.fov=q.fov*Math.PI/180;view.lr=q.lr||0;view.head=q.head??1;view.tool=q.tool??-1;$('cap').innerHTML=`<span>${q.cap}</span>`;if(CN.i)AU.noise(160,.6,.25,.5,'lowpass',0,.5)}
function stepCine(dt){const q=CN.list[CN.i];CN.t+=dt;q.fr(q,CN.t,dt);for(const c of dirty)CN.bk.tr.add(c);if(q.tool!=null)view.toolM=toolPose(q.tool,dt,false);const k=Math.min(1,CN.t*2.6,(q.d-CN.t)*(CN.i===CN.list.length-1?.9:3.5));view.dim=clamp(k);if(CN.t>=q.d)next()}
function endCine(){if(!CN)return;const b=CN.bk,d=CN.done;F.set(b.F);IT.s.set(b.s);IT.y.set(b.y);IT.nx.set(b.nx);binH.set(b.h);digLog=b.log;seen.clear();b.seen.forEach(i=>seen.add(i));falling.length=0;for(const k in moved)delete moved[k];Object.assign(moved,b.mv);for(const c of b.tr)dirty.add(c);plantGrass();CN=null;sw=null;TG=null;chips.length=parts.length=0;P.shake=0;view.tool=-1;view.heart=null;view.lr=0;view.head=1;view.dim=0;$('cine').hidden=true;AU.stopTr();d()}
$('skip').onclick=()=>endCine();
function trailer(){fullscr();playCine(SHOTS(),toMenu,true)}
function finale(){S.heart=2;S.money+=100000;S.earn+=100000;SAVE.local();playCine(FINAL(),()=>{toMenu();startPlay();pan('Сердце дома',`<div class="scr"><p>Ты прошёл глубже деда. Мастерская платит 100 000 монет, участок остаётся твоим.</p><p>Время в шахте: ${Math.floor(S.t/3600)} ч ${Math.floor(S.t/60%60)} мин. Продано образцов: ${nf(S.sold)}. Заработано: ${nf(S.earn)}.</p><p>На витрине ${Object.keys(S.vit).length+S.finds.length} из 18.</p></div><div class="btns"><button class="act" data-a="close">Копать дальше</button></div>`,1);mode='pause'});AU.brand()}
