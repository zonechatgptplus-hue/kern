// ───────── переезды между участками ─────────
// у каждого участка свой мир, склад и сохранение; деньги, инструменты, стиль, витрина и двор общие
const PSF=['seed','gen','keep','ch','lamps','pos','yaw','pitch','heart','ad','stash','drU','lay','dbl'],packKey=n=>SAVE.key+'.p'+n;
function packNow(){const o={};for(const k of PSF)o[k]=S[k];o.taken=SAVE.takenStr();o.moved={...moved};o.n=IT.n;o.log=digLog.join('');return o}
function travel(n){S.stash.push(...S.bag);S.bag=[];for(const t in S.vit)if(typeof S.vit[t]==='number'){const q=info(S.vit[t]);S.vit[t]={t:q.t,w:q.w,pu:q.pu,sz:q.sz,v:q.v}}
 const a=SITE;try{localStorage.setItem(packKey(a),JSON.stringify(packNow()))}catch(e){SAVE.local();return false}
 let p=null;if(S.pks?.[n])try{p=JSON.parse(localStorage.getItem(packKey(n)))}catch(e){}
 const s={...S,site:n,pks:{...S.pks,[a]:1}};for(const k of[...PSF,'n','taken','moved'])delete s[k];if(p){const{log,...f}=p;loadWorld({s:{...s,...f},log})}else{loadWorld({s:{...s,seed:SITES[n].seed,gen:2,drU:0},log:''});S.pos=[0,H(0,6.5)+.05,6.5];S.yaw=0;S.pitch=0;P.p=S.pos.slice();P.yaw=P.pitch=0}
 SAVE.saved=0;SAVE.local();view.cut=true;return true}
// чёрный экран на время загрузки мира
function black(txt,work,after){const f=$('fd');$('fdt').textContent=txt;f.style.transition='opacity .4s';f.style.opacity=1;f.style.pointerEvents='auto';setTimeout(()=>{let ok;try{ok=work()}catch(e){console.error(e)}const go=()=>{after?.(ok);f.style.transition='opacity .8s';f.style.opacity=0;f.style.pointerEvents='none'};window.KERN_TEST?go():requestAnimationFrame(()=>requestAnimationFrame(go))},window.KERN_TEST?1:450)}
function openJeep(){mode='pause';stopIn();if(!S.pks)pan('«Девятый горизонт»',`<div class="scr"><p>У вездехода двое, сапоги чистые. Старший не здоровается.</p><p>— Сорок лет слушаем ваш участок. Неделю назад он замолчал. Мы сразу поняли: Сердце наверху. У него есть пара. Юг, красный карьер, пятьдесят семь метров вниз. Две бригады ушли оттуда сами. Нужен тот, кто уже доходил.</p><p class="mu">Участок деда останется твоим, вернуться можно в любой день. Мастерскую, инструменты и витрину перевезут. За руду в карьере платят на 40% больше, но порода там твёрже.</p></div><div class="btns c2"><button class="act" data-a="go">Подписать контракт</button><button class="act w" data-a="close">Подумать</button></div>`,1),$('sheet').firstElementChild.classList.add('wd');
 else pan('Вездеход',`<div class="scr"><p>${SITE===2?'До участка деда двое суток пути.':'До Красного карьера двое суток пути.'} Камни из рюкзака останутся здесь, на складе мастерской.</p></div><div class="btns c2"><button class="act" data-a="go">${SITE===2?'На участок деда':'В Красный карьер'}</button><button class="act w" data-a="close">Остаться</button></div>`,1)}
const arrive=()=>{$('sheet').hidden=true;$('sheet').innerHTML='';startPlay();bigNote(SITES[SITE].n,SITE===2?'Контракт с «Девятым горизонтом»':'Дома всё на своих местах')};
function jeepGo(){const n=SITE===2?1:2,first=!S.pks;$('sheet').hidden=true;$('sheet').innerHTML='';const no=()=>{startPlay();say('Телефон не дал места под второй участок. Освободи память и попробуй ещё раз',5)};
 if(!first)return black(n===2?'Дорога на юг':'Дорога домой',()=>travel(n),ok=>ok?arrive():no());
 playCine(CONTRACT(),sk=>{$('hud').hidden=true;mode='pause';black('Двое суток на юг',()=>travel(2),ok=>{if(!ok)return no();checkSkins();sk?arrive():playCine(QUARRY(),arrive,1,1)})},1,1)}
// сцены: чужая машина у ворот, контракт, карьер
const jM=(x,y,z)=>add([JEEP[0],H(JEEP[0],JEEP[1]),JEEP[1]],xd(mRy(JEEP[2]),[x,y,z]));
const CONTRACT=()=>[
 {cap:'— Сорок лет слушаем этот участок. Неделю назад он замолчал.',d:5.6,fov:40,tod:.752,foc:8,ap:.5,on(){AU.pad([38,45,50,53],.05,12)},fr:move([14.6,1.0,-20.2],[12.6,1.5,-22.4],[7.7,1.2,-28.6],[7.6,1.3,-28.8])},
 {cap:'— Мы сразу поняли: Сердце наверху.',d:5,fov:38,tod:.757,ap:.7,fr(q,t){view.heart=[0,H(0,-24)+2.15+Math.sin(t)*.05,-23.7];view.heartS=.72;q.foc=len(sub(view.heart,[view.m[12],view.m[13],view.m[14]]));move([2.6,1.9,-20.2],[1.5,2.1,-20.9],[.1,2.1,-23.7],[0,2.15,-23.7])(q,t);if(t>(q.b||0)){q.b=t+1.1;AU.beat(.7)}}},
 {cap:'— У него есть пара.',d:5,fov:58,lr:9,head:.22,on(){view.heart=null;AU.boom(.7)},fr(q,t){const h=HEART,a=2.2+t*.10;view.m=lookAt([h[0]+Math.cos(a)*3.6,h[1]-.2,h[2]+Math.sin(a)*3.6],[h[0],h[1]-.4,h[2]])}},
 {cap:'«Девятый горизонт». Юг, красный карьер, пятьдесят семь метров вниз.',d:5.6,fov:36,tod:.766,foc:4.5,ap:.7,fr(q,t){const k=t/q.d;view.m=lookAt(jM(5.6-k*.7,1.35,-1.9+k*1.6),jM(.95,1.12,-.10+k*.25))}},
 {cap:'Участок деда подождёт. Он умеет.',d:5.4,fov:50,tod:.792,on(){AU.brand()},fr:move([-9,3.2,-15],[-14,7.5,-10],[1,2.6,-26],[2,2.4,-26])}];
const QUARRY=()=>[
 {cap:'Красный карьер. Двое суток пути.',d:6.4,fov:52,tod:.292,on(){AU.pad([38,45,50,57],.055,14);AU.boom(.6)},fr:move([48,15,42],[27,8.5,24],[-6,3,-26],[-4,2.4,-27])},
 {cap:'Мастерскую перевезли целиком. Даже банки на полках.',d:5,fov:44,tod:.302,foc:8,ap:.35,fr:move([8.4,1.4,-15.6],[4.2,1.9,-17.4],[.8,2.3,-26],[.2,2.3,-26])},
 {cap:'Машина есть. Восьми деталей в ней нет.',d:5,fov:46,tod:.312,fr:move([-6.2,.7,-17.6],[-8.2,1.2,-19],[-13.6,2.5,-26],[-13.8,2.7,-26.4])},
 {cap:'Порода тут злее. И платят за неё больше.',d:4.8,fov:64,lr:9,head:.4,fr(q,t){const c=CAVES[2].c,a=1.1+t*.16;view.m=lookAt(add(c,[Math.cos(a)*1.5,.5,Math.sin(a)*1.5]),add(c,[-Math.cos(a)*2.3,-.6+t*.08,-Math.sin(a)*2.3]))}},
 {cap:'А внизу стучит. Медленнее, чем первое.',d:6.6,fov:54,lr:9,head:0,ex:.75,ap:.5,on(q){q.b=.2},fr(q,t){const h=HEART,a=2.2+t*.11,r=lerp(4.4,2.7,sstep(0,1,t/q.d));q.foc=r;view.m=lookAt([h[0]+Math.cos(a)*r,h[1]+.4-t*.03,h[2]+Math.sin(a)*r],h);if(t>q.b){q.b=t+1.85;AU.beat(1)}}}];
const FINAL2=()=>[{cap:'Второе Сердце наверху.',d:6,fov:46,tod:.80,ap:.5,on(){AU.brand()},fr(q,t){const a=.4+t*.13;view.heart=[0,H(0,-14)+2.6+Math.sin(t*.7)*.1,-15];view.heartS=1.5;q.foc=6;view.m=lookAt([Math.sin(a)*6.2,H(0,-9)+1.7+t*.1,-15+Math.cos(a)*6.2],[0,2.7,-15])}},{cap:'Дальше работа для машин.',d:5.6,fov:42,tod:.815,on(){view.heart=null},fr:move([-5.6,.8,-16.8],[-7.4,1.6,-18.4],[-13.4,2.4,-26],[-13.8,2.9,-26.6])}];
function finale2(){S.heart=2;S.hs[2]=2;S.money+=250000;S.earn+=250000;SAVE.local();playCine(FINAL2(),()=>{startPlay(true);checkSkins();pan('Второе Сердце',`<div class="scr"><p>Компания платит 250 000 монет. Карьер и участок деда остаются открыты.</p><p>Технику для больших глубин ещё собирают. Она появится в следующих обновлениях.</p></div><div class="btns"><button class="act" data-a="close">Копать дальше</button></div>`,1);mode='pause'},0,1)}
