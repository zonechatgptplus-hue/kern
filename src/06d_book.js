// ───────── вибрация: выключена, пока игрок сам не включит ─────────
let vibT=0;
function vib(k){if(!CFG.vib||mode==='trailer')return;const t=performance.now();if(t-vibT<95)return;vibT=t;try{const h=window.Telegram?.WebApp?.HapticFeedback;if(h?.impactOccurred&&window.TelegramWebviewProxy)k==='ok'?h.notificationOccurred('success'):h.impactOccurred(k==='boom'?'heavy':k);else navigator.vibrate?.({soft:9,light:14,medium:20,rigid:28,heavy:42,boom:[60,30,90],ok:[18,40,30]}[k])}catch(e){}}
const vibRock=h=>vib(h<2.1?'soft':h<6?'light':h<12?'medium':'rigid');
// ───────── записки деда: одиннадцать листков, последний ждёт там, где билось Сердце ─────────
const NOTES=[
 {w:'На воротах',t:'Внуку. Участок твой, бумаги у нотариуса. Лопатка в ящике, она детская, зато не ржавеет. Копай, где трава стоптана: там я уже начинал.'},
 {w:'Первая штольня',t:'Девять метров. Думал, гудит насос у соседей. Сходил, попросил выключить. Выключили. Гудит.'},
 {w:'Голубая пещера',t:'Кристаллы тёплые. В ноябре. Приложил ухо к стене: стучит раз в четыре секунды, ровно, хоть часы сверяй.'},
 {w:'Рыжая пещера',t:'Бабушка говорит, это у меня в ушах. Спустил её на верёвке. Послушала, поднялась, отряхнула юбку и сказала: копай.'},
 {w:'Вторая штольня',t:'Приезжали двое в чистых сапогах. Спросили про гул. Я про него никому не рассказывал. Сказал, что рою колодец.'},
 {w:'Лиловая пещера',t:'Если бить мимо такта, стук сбивается и ждёт. Как в разговоре, когда перебил и извинился. Теперь бью в такт.'},
 {w:'Зелёная пещера',t:'Сегодня не копал. Сидел и слушал. Это не машина. Машина не ждёт.'},
 {w:'Последняя штольня',t:'Те двое вернулись, с ними третий, с приборами. Предложили столько, что я пересчитал нули. На папке девятка, под ней черта. Участок в тот же день переписал на внука: с ребёнком они торговаться не станут.'},
 {w:'Розовая пещера',t:'Сорок восемь. Руки уже не те. Зато ночью, когда всё молчит, между ударами слышен второй. Слабый, с юга. Значит, оно не одно.'},
 {w:'Синяя пещера',t:'Пятьдесят два метра. Дальше базальт, кирка от него отскакивает. Часы оставляю здесь, пусть идут с ним в такт. Дойдёшь ты.'},
 {w:'Там, где билось Сердце',t:'Раз читаешь, значит, дошёл. Я знал. Теперь они приедут к тебе. Не бойся и не верь сразу. Второму там одному плохо. Если поедешь, то за ним, а не за деньгами.'}];
const noteAt=[];
// ищем, где висеть: ровная стена в штольне или пещере, на уровне глаз
function notesPlace(){noteAt.length=0;if(SITE!==1)return;const wall=(c,d,m=5)=>{let q=c.slice();for(let i=0;i<m/.04;i++){q=add(q,mul(d,.04));if(D(...q)>0)return{p:sub(q,mul(d,.05)),n:gradD(...q),l:i*.04}}return null},round=(c,l0,l1)=>{let b=null;for(let i=0;i<48;i++){const a=i/48*TAU,w=wall(c,[Math.cos(a),0,Math.sin(a)],6);if(!w||w.l<l0||w.l>l1)continue;const k=Math.abs(w.n[1])+Math.abs(w.l-(l0+l1)/2)*.05;if(!b||k<b.k)b={...w,k}}return b},shaft=(A,t)=>{const c=pathAt(A,t),e=pathAt(A,t+.02),d=norm([e[2]-c[2],0,c[0]-e[0]]);return wall(add(c,[0,.05,0]),d,3)||wall(add(c,[0,.05,0]),mul(d,-1),3)},cave=(i,h)=>round(add(CAVES[i].c,[0,h,0]),1.2,3.6)||round(add(CAVES[i].c,[0,h+.5,0]),.8,5);
 const gx=4.06,L=[{p:[gx,H(4.2,-21.4)+1.45,-21.23],n:[0,0,1],fix:1},shaft(ADITS[0],.31),cave(0,-.1),cave(1,-.1),shaft(ADITS[1],.57),cave(2,-.2),cave(3,-.2),shaft(ADITS[2],.36),cave(4,-.2),cave(5,-.2),round([HEART[0],-57.6,HEART[2]],2.5,5)];L.forEach((q,i)=>noteAt[i]=q)}
const noteOn=i=>SITE===1&&!!noteAt[i]&&!S.nt.includes(i)&&(i<10||S.hs[1]===2);
// стену под листком выкопали — он упал на пол
function notePos(i){const q=noteAt[i];if(q.fix||D(...sub(q.p,mul(q.n,.14)))>-.03)return q;if(q.f&&D(q.f[0],q.f[1]-.12,q.f[2])>0)return{p:q.f,n:[0,1,0]};let p=(q.f||add(q.p,mul(q.n,.12))).slice();for(let k=0;k<400&&p[1]>-60&&D(p[0],p[1]-.05,p[2])<0;k++)p[1]-=.05;q.f=p;return{p,n:[0,1,0]}}
function notePush(cam){const m=ME.note;m.n=0;if(SITE===1&&(mode!=='trailer'||CN?.wx||CN?.list[CN.i]?.nt))for(let i=0;i<NOTES.length;i++)if(noteOn(i)){const q=notePos(i);if(len(sub(q.p,cam))>22)continue;const n=q.n,flat=n[1]>.8,b=Math.atan2(n[0],n[2]);push(m,flat?mmm(mT(...q.p),mRy(i),mRx(-Math.PI/2),mS(1.15)):mmm(mT(...q.p),mRy(b),mS(1.15)),1,1,1,Math.max(.03,skyV(...q.p)))}return[m]}
function noteLights(cam){const o=[];if(SITE===1&&(mode!=='trailer'||CN?.wx))for(let i=1;i<NOTES.length;i++)if(noteOn(i)){const q=notePos(i),d=len(sub(q.p,cam));if(d<12)o.push([d-2,add(q.p,mul(q.n,.45)),1.9,mul([1.25,.86,.42],.9+.1*Math.sin(T0*2+i))])}return o}
function readNote(i){S.nt.push(i);AU.paper();vib('light');SAVE.local();showNote(i,true)}
function showNote(i,nw){mode='pause';stopIn();pan('Записка деда',`<div class="scr"><div class="nt"><small>${NOTES[i].w}</small><p>${NOTES[i].t}</p></div><p class="mu">Записок ${S.nt.length} из ${NOTES.length}. ${nw?'Все лежат в книге шахтёра, она в паузе.':''}</p></div><div class="btns"><button class="act" data-a="${nw?'close':'bk:n'}">${nw?'Забрать':'К запискам'}</button></div>`,1)}
// ───────── детали экскаватора: тайники карьера ─────────
const PARTS=[{n:'Палец ковша',s:'Лежал в ящике с сухарями. Без него ковш держится на честном слове.',v:40000},{n:'Топливный насос',s:'Завёрнут в газету. Дата на газете: тот день, когда бригада ушла.',v:80000},{n:'Звено гусеницы',s:'Двадцать кило. Кто-то тащил его вниз на себе, непонятно зачем.',v:250000},{n:'Рычаг хода',s:'Рукоять стёрта до металла. Машина работала много и давно.',v:130000},{n:'Масляный фильтр',s:'Чистый. Менять его начали и не закончили.',v:1000000},{n:'Реле стартера',s:'На корпусе ногтем выцарапана девятка.',v:500000},{n:'Датчик глубины',s:'Показывает 57 и не сбрасывается.',v:1500000},{n:'Ключ зажигания',s:'На брелоке надпись: «Не заводить, пока стучит».',v:1500000}];
// ───────── книга шахтёра ─────────
// цели — это скины, которые нельзя купить: сделал дело, получил вещь
const bestW=t=>S.rec[t]?.[0]||0,ty10=()=>[...Array(10)].filter((_,t)=>(S.tc[t]||0)>0).length;
SKT.push({n:'Гжель',s:'Подними по камню каждого из десяти видов.',g:()=>[ty10(),10]},
 {n:'Хохлома',s:'Заполни витрину целиком.',g:()=>[vitN(),18]},
 {n:'Метеорит',s:'Сделай 5000 ударов.',g:()=>[S.digs,5000]},
 {n:'Янтарь',s:'Найди в жеодах все шесть начинок.',g:()=>[S.geo.filter(v=>v>0).length,6]},
 {n:'Второе Сердце',s:'Подними Сердце Красного карьера.',g:()=>[S.hs[2]===2?1:0,1]});
SKS.push({n:'Тулуп',s:'Прочитай все одиннадцать записок деда.',g:()=>[S.nt.length,NOTES.length]},
 {n:'Роба «Горизонта»',s:'Подпиши контракт с компанией.',g:()=>[S.pks||SITE===2?1:0,1]});
GLOVES.push({n:'Лунная',s:'Подними 50 камней ночью.',neon:1,g:()=>[S.nk,50],c:['#23272f','#14171d','#8fb8ff','#2a3140']});
SKT.push({n:'Иней',s:'Разбуди Сердце подо льдом.',g:()=>[S.hs[3]===2?1:0,1]},{n:'Китовая кость',s:'Собери батискаф на станции.',g:()=>[S.bat||S.cs?.[3]?.prt?.length>=8?1:0,1]},{n:'Сияние',s:'Найди звёздный лёд.',g:()=>[S.tc[49]>0?1:0,1]});
function showLet(i){mode='pause';stopIn();pan('Письмо полярника',`<div class="scr"><div class="nt"><small>${LETR[i].w}</small><p>${LETR[i].t}</p></div></div><div class="btns"><button class="act" data-a="bk:k">К письмам</button></div>`,1)}
const hm=t=>`${Math.floor(t/3600)} ч ${Math.floor(t/60%60)} мин`,m1=v=>v.toFixed(1).replace('.',',');
function openBook(tab='r'){const T=[['r','Рекорды'],['g','Цели'],['n','Записки']];if(SITE>1||S.pks)T.push(['k',SITE===3?'Письма':'Карьер']);let b='';
 if(tab==='r'){const c=Object.values(S.tc).reduce((a,b)=>a+b,0),row=(n,v)=>`<div class="rw"><span>${n}</span><b>${v}</b></div>`;
  b=`<div class="rws">${row('Самое глубокое место',m1(S.maxD)+' м')}${row('Поднято камней',nf(c))}${row('Ночью',nf(S.nk))}${row('Ударов',nf(S.digs))}${row('Пройдено пешком',S.wk>=1000?m1(S.wk/1000)+' км':Math.round(S.wk)+' м')}${row('Расколото жеод',nf(geoN()))}${row('Взорвано зарядов',nf(S.boom))}${row('Заработано',nf(S.earn))}${row('Время в игре',hm(S.t))}${row('Прожито суток',nf(S.days))}</div><h3>Самые тяжёлые камни</h3><div class="vg">${TYPES.slice(0,10).map((T,t)=>{const r=S.rec[t+tO()];return`<div class="${r?'':'no'}"><img alt="" src="${TH.ore[t]}"><b>${T.n}</b>${r?`${kg(r[0])}, ${r[1]}%`:'ещё не попался'}</div>`}).join('')}</div>`}
 else if(tab==='g'){const L=skAll().filter(q=>q[1].g).map(([k,q])=>{const[a,b]=q.g(),op=S.sk.includes(k);return{k,q,a:Math.min(a,b),b,op,f:op?2:a/b}}).sort((x,y)=>(x.op-y.op)||y.f-x.f);
  b=`<p>За каждую цель даётся вещь, которой нет в продаже. Готово ${L.filter(q=>q.op).length} из ${L.length}.</p>`+L.map(q=>`<div class="gl ${q.op?'ok':''}"><div><b>${q.q.s.replace(/\.$/,'')}</b><small>${CZL.find(z=>z[0]===q.k[0])[3]} «${q.q.n.replace(/[«»]/g,'')}»</small></div><span>${q.op?ic('star'):q.b>1?nf(q.a)+' из '+nf(q.b):''}</span>${q.op||q.b<2?'':`<i><u style="width:${(100*q.a/q.b).toFixed(0)}%"></u></i>`}</div>`).join('')}
 else if(tab==='n')b=`<p>Дед писал на чём придётся и оставлял там, где работал. Найдено ${S.nt.length} из ${NOTES.length}.</p>`+NOTES.map((q,i)=>S.nt.includes(i)?`<button class="nb" data-a="nt:${i}"><b>${q.w}</b><small>${q.t.slice(0,64).replace(/\s\S*$/,'')}…</small></button>`:`<div class="nb no"><b>${i<10?'Не найдена':S.hs[1]===2?'Внизу, где билось Сердце':'Появится, когда поднимешь Сердце'}</b></div>`).join('');
 else if(SITE===3)b=`<p>Восемь деталей батискафа лежат в ящиках станции, рядом с каждой письмо. Найдено ${S.prt.length} из ${PARTS.length}. Соберёшь все, и батискаф будет возить тебя между станцией и нижним залом.</p>`+LETR.map((q,i)=>S.let.includes(i)?`<button class="nb" data-a="lt:${i}"><b>${q.w}</b><small>${q.t.slice(0,64).replace(/\s\S*$/,'')}…</small></button>`:`<div class="nb no"><b>Не найдено</b><small>${i<5&&i%2<1?SITES[3].adits[i/2].n:i===5||i===6?'В затопленной пещере':'В одной из пещер'}</small></div>`).join('')+`<h3>Детали</h3>`+PARTS.map((q,i)=>S.prt.includes(i)?`<div class="nb"><b>${q.n}</b><small>${q.s}</small></div>`:'').join('');
 else b=`<p>Экскаватор в лагере разобрали на части и спрятали. Найдено ${S.prt.length} из ${PARTS.length}. ${S.exc?'Он уже отработал: ствол на 30 метров пробит.':'Соберёшь все, и он пробьёт ствол на 30 метров.'}</p>`+PARTS.map((q,i)=>S.prt.includes(i)?`<div class="nb"><b>${q.n}</b><small>${q.s}</small></div>`:`<div class="nb no"><b>Не найдено</b><small>${i%2<1&&i<5?SITES[2].adits[i/2].n:'В одной из пещер карьера'}</small></div>`).join('');
 pan('Книга шахтёра',`<div class="bt">${T.map(([k,n])=>`<button class="${k===tab?'on':''}" data-a="bk:${k}">${n}</button>`).join('')}</div><div class="scr">${b}</div>`)}
