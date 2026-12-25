// ───────── одно сохранение на все устройства: облако Телеграма ─────────
// Облако привязано к аккаунту и боту, поэтому телефон и компьютер видят одно и то же. Сервер не нужен.
// Сохранение режется на куски, имя куска равно отпечатку его текста, поэтому уходит только то, что изменилось.
// Оглавления: m текущее, a предыдущее целое, b второе из двух, когда пришлось выбирать, d копия за прошлый день.
// Ничего не стирается без копии. Память самого устройства остаётся как была.
const SYZ=3800,SYT=90,SYN=['m','a','b','d'];
const syH=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return'c'+(4294967296*(2097151&b)+(a>>>0)).toString(36).padStart(11,'0')},
 syA=s=>s.replace(/[\u007f-\uffff]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0'));
const SY={cs:null,on:false,m:null,up:new Map(),full:false,busy:false,ask:null,wait:0,fail:0,last:0,seen:0,qk:0,n:0,dev:'',
 // ── вызовы Телеграма: ответ приходит в функцию, ждём не дольше 12 секунд ──
 call(f,...a){return new Promise((ok,no)=>{const t=setTimeout(()=>no(Error('нет ответа')),12000);try{this.cs[f](...a,(e,r)=>{clearTimeout(t);e?no(Error(String(e))):ok(r)})}catch(e){clearTimeout(t);no(e)}})},
 async put(k,v){for(let i=0;;i++)try{if(await this.call('setItem',k,v)===false)throw Error('не записалось');return}catch(e){if(i>2)throw e;await new Promise(r=>setTimeout(r,window.KERN_TEST?5:1500*(i+1)))}},
 open(){const t=window.Telegram?.WebApp;if(!t?.CloudStorage||!t.initDataUnsafe?.user?.id||t.isVersionAtLeast&&!t.isVersionAtLeast('6.9'))return false;this.cs=t.CloudStorage;this.dev=/android|ios/.test(t.platform)?'Телефон':/web/.test(t.platform)?'Браузер':'Компьютер';this.on=true;t.onEvent?.('activated',()=>this.check());return true},
 // отметка этого устройства: от какой облачной записи оно продолжалось
 meta(v){const k=SAVE.key+'.sy';try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){}return null},
 mark(m){this.meta({id:m.id,t:m.t,g:m.g,era:m.era,pend:this.meta()?.pend||[]})},
 // отправленное без ответа: запоминаем, вдруг всё-таки дошло
 sent(m){const w=this.meta()||{};this.meta({...w,pend:[{id:m.id,t:m.t,g:m.g,era:m.era},...(w.pend||[])].slice(0,12)})},
 own_:()=>{const w=SY.meta();return w?[...(w.id?[w]:[]),...(w.pend||[])]:[]},
 sum(s){return{t:Math.round(s.t||0),g:s.digs||0,e:Math.round(s.earn||0),w:s.site||1,y:Math.round(s.money||0),dp:Math.round(Math.max(0,s.maxD||0)),h:[1,2,3,4,5,6,7,8,9].filter(n=>s.hs?.[n]===2).length,era:s.era||0}},
 cur(){return{s:SAVE.obj(),log:digLog.join(''),pk:SAVE.packs()}},
 own(){const l=SAVE.readLocal();if(!l)return null;const pk={};for(const n in l.s.pks||{})try{const t=localStorage.getItem(packKey(n));if(t)pk[n]=t}catch(e){}return{...l,pk}},
 // сохранение в оглавление и куски
 pack(d){const{taken,moved:mv,...r}=d.s,p={s:syA(JSON.stringify(r)),tk:taken||'',mv:JSON.stringify(mv||{}),log:d.log||''},x={},C={},cut=t=>{const L=[];for(let i=0;i<t.length;i+=SYZ){const c=t.slice(i,i+SYZ),h=syH(c);C[h]=c;L.push(h)}return L};for(const n in d.pk||{})p['p'+n]=syA(d.pk[n]);for(const k in p)x[k]=cut(p[k]);
  const m={v:1,id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),at:Date.now(),anc:this.m?[this.m.id,...(this.m.anc||[])].slice(0,30):[],dev:this.dev,...this.sum(d.s),x};let j=JSON.stringify(m);if(j.length>4000){m.ix=cut(JSON.stringify(x));const{x:_,...z}=m;j=JSON.stringify(z)}m.j=j;return{m,C}},
 refs:m=>m?[...Object.values(m.x||{}).flat(),...(m.ix||[])]:[],
 async get(L){const o={};for(let i=0;i<L.length;i+=20)Object.assign(o,await this.call('getItems',L.slice(i,i+20)));for(const k of L)if(typeof o[k]!=='string'||syH(o[k])!==k)throw Object.assign(Error('кусок не сошёлся'),{bad:1});return o},
 async head(k){const j=await this.call('getItem',k);if(!j)return null;const m=JSON.parse(j);if(m.ix){const o=await this.get(m.ix);m.x=JSON.parse(m.ix.map(h=>o[h]).join(''))}m.j=j;return m},
 async load(m){const o=await this.get([...new Set(Object.values(m.x).flat())]),T=k=>(m.x[k]||[]).map(h=>o[h]).join(''),s=JSON.parse(T('s')),pk={};s.taken=T('tk');s.moved=JSON.parse(T('mv')||'{}');for(const k in m.x)if(/^p\d$/.test(k))pk[k[1]]=T(k);return{s,log:T('log'),pk}},
 // запись могла оборваться при закрытии: тогда берём предыдущую целую
 async read(m){try{return await this.load(m)}catch(e){if(!e.bad)throw e;const a=await this.head('a');if(!a)throw e;const d=await this.load(a);Object.assign(m,{t:a.t,g:a.g,y:a.y,era:a.era});this.full=true;return d}},
 // ── кто главнее. a своё, m облако. Ответ: cloud, local, same или ask ──
 tiny:q=>!q||q.h===0&&q.t<600&&q.g<80&&q.e<3000,
 mine(m){return this.own_().some(e=>e.id===m.id)},
 pick(a,m){if(!m)return a?'local':'same';if(!a)return'cloud';const E=this.own_(),w=E.filter(e=>m.anc?.includes(e.id)).sort((p,q)=>q.t-p.t)[0]||E.find(e=>e.id===this.meta().id);if(this.mine(m)||a.t===m.t&&a.g===m.g&&a.era===m.era&&a.y===m.y)return a.t===m.t&&a.g===m.g&&a.era===m.era?'same':'local';
  if(w){// оба продолжались от одной записи: смотрим, кто сколько успел после неё
   const few=q=>q.era===w.era&&(q.t-w.t<SYT||q.g-w.g<4);if(few(a))return'cloud';if(few(m))return'local'}
  if(this.tiny(a))return'cloud';if(this.tiny(m))return'local';return'ask'},
 // проигравшее облачное сохранение остаётся копией
 async lose(m){if(!(m.g>0))return;if(this.tiny(m)&&await this.head('b').catch(()=>1))return;await this.put('b',m.j)},
 // копия своего на этом же устройстве
 bak(d){if(!(d?.s?.digs>0))return;try{localStorage.setItem(SAVE.key+'.sb',JSON.stringify({...d,at:Date.now()}))}catch(e){}},
 // облачное сохранение ложится на устройство
 take(d,m){for(const n in d.pk||{})try{localStorage.setItem(packKey(n),d.pk[n])}catch(e){}try{localStorage.setItem(SAVE.key,JSON.stringify(d.s));localStorage.setItem(SAVE.key+'.dig',d.log)}catch(e){}this.m=m;this.ask=null;this.mark(m)},
 // ── запуск, до загрузки мира. Вернёт сохранение, с которым открыть игру ──
 async begin(txt){if(!this.open())return null;const own=this.own(),a=own&&this.sum(own.s);txt?.();
  const job=(async()=>{const m=await this.head('m');this.seen=Date.now();const r=this.pick(a,m);return{r,m,d:r==='cloud'?await this.read(m):null}})();
  const q=await Promise.race([job.catch(e=>(this.bad(e),null)),new Promise(r=>setTimeout(r,own?6000:15000,null))]);
  if(!q)return null;// связь медленная: игра откроется, а сверка догонит её в меню
  if(q.r==='cloud'){this.bak(own);this.take(q.d,q.m);return{s:q.d.s,log:q.d.log}}
  if(q.r==='ask')this.ask={m:q.m};else if(q.m){if(this.mine(q.m)||q.r==='same'){if(this.meta()?.id!==q.m.id)this.full=this.due=true;this.mark(q.m)}else{await this.lose(q.m).catch(()=>0);this.due=true}this.m=q.m}return null},
 bad(e){this.fail=Math.min(6,this.fail+1);this.wait=Date.now()+15000*2**(this.fail-1);console.warn('облако:',e?.message||e);if(this.fail===4)this.sweep(true)},
 can:()=>S&&(playing()||mode==='menu'),
 // ── отправка. now: игру закрывают, ждать ответа некогда. over: облако уже проверено ──
 async push(now,over){if(!this.on||this.ask||this.busy||!this.can())return;const T=Date.now();if(!over&&T<this.wait)return;if(now&&T-this.qk<3000)return;const d=this.cur(),q=this.sum(d.s),m0=this.m;if(!(q.g>0||q.h||q.e))return;if(!over&&!this.full&&m0&&m0.id===this.meta()?.id&&m0.t===q.t&&m0.g===q.g&&m0.y===q.y&&m0.era===q.era)return;
  const{m,C}=this.pack(d),ok=new Set(this.full?[]:this.refs(m0)),L=Object.keys(C).filter(h=>!ok.has(h)&&!(T-this.up.get(h)<3e5)),fin=()=>{this.m=m;this.full=false;this.last=this.seen=Date.now();this.fail=this.wait=0;this.mark(m)};
  if(now&&m0&&T-this.seen<180000){// всё уходит разом, оглавление последним. Дошло или нет, станет видно при следующем входе
   this.qk=T;this.sent(m);const go=(k,v)=>new Promise(r=>{try{this.cs.setItem(k,v,(e,o)=>r(!e&&o!==false))}catch(e){r(false)}}),W=[...L.map(h=>go(h,C[h])),go('a',m0.j),go('m',m.j)];Promise.all(W).then(o=>{if(o.every(Boolean)&&this.m===m0)fin()});return}
  this.busy=true;let c=null;try{
   if(!over){c=await this.head('m');this.seen=Date.now();if(c&&c.id===this.m?.id)c=null;else if(c&&this.mine(c)){this.m=c;c=null;this.full=true}}
   if(!c){for(let i=0;i<L.length;i+=4)await Promise.all(L.slice(i,i+4).map(async h=>{await this.put(h,C[h]);this.up.set(h,Date.now())}));
    if(this.m&&!over){const o=await this.head('d').catch(()=>0);if(o===null||o&&T-o.at>72e6)await this.put('d',this.m.j);if(this.full)this.m=null}
    if(this.m)await this.put('a',this.m.j);this.sent(m);await this.put('m',m.j);fin();if(this.n++%8===0)setTimeout(()=>this.sweep(),50)}
  }catch(e){c=null;this.bad(e)}this.busy=false;if(c)return this.meet(c)},
 // куски, на которые дольше десяти минут никто не ссылается
 async sweep(all){if(this.busy)return;this.busy=true;try{const K=await this.call('getKeys'),k=new Set;for(const n of SYN)if(K.includes(n))for(const h of this.refs(await this.head(n)))k.add(h);let o={};const sk=SAVE.key+'.sw',w={},x=[],T=Date.now();try{o=JSON.parse(localStorage.getItem(sk)||'{}')}catch(e){}for(const h of K)if(/^c[0-9a-z]{11}$/.test(h)&&!k.has(h)){if(all||T-(o[h]||T)>6e5)x.push(h);else w[h]=o[h]||T}for(let i=0;i<x.length;i+=30){const z=x.slice(i,i+30);z.forEach(h=>this.up.delete(h));await this.call('removeItems',z)}try{localStorage.setItem(sk,JSON.stringify(w))}catch(e){}}catch(e){}this.busy=false},
 // ── вернулся в игру: вдруг тем временем играл на другом устройстве ──
 async check(){if(!this.on||this.ask||this.busy||!this.can()||Date.now()-this.seen<4000)return;this.seen=Date.now();let m;try{m=await this.head('m')}catch(e){return this.bad(e)}if(!m||m.id===this.m?.id)return this.push();if(this.mine(m)){this.m=m;this.full=true;return this.push()}return this.meet(m)},
 // меню открылось: если выбор ещё не сделан, показать его, иначе отправить своё
 menu(){if(!this.on)return;if(this.ask){const m=this.ask.m;if(this.pick(this.sum(S),m)==='ask')return this.show();this.ask=null;return this.meet(m)}if(this.due||!this.m&&this.seen){this.due=false;return this.push(false,true)}return this.check()},
 // облако изменилось не отсюда
 async meet(m){if(this.ask||!S||!['play','pause','shop','vitr','menu'].includes(mode))return;const a=this.sum(S),r=this.pick(a.g>0||a.h?a:null,m);try{if(r==='cloud'){const d=await this.read(m);return this.swap(d,m,'Подтягиваю прогресс с другого устройства')}if(r==='ask'){this.ask={m};return this.show()}await this.lose(m);this.m=m;this.full=true;return this.push(false,true)}catch(e){this.bad(e)}},
 swap(d,m,txt){const was=mode;SAVE.local();this.bak(this.own());this.ask=null;$('shp').hidden=$('sheet').hidden=true;mode='pause';stopIn();black(txt,()=>{this.take(d,m);loadWorld({s:d.s,log:d.log});return true},()=>{view.cut=true;if(was==='menu'){mode='boot';toMenu()}else startPlay(true)})},
 // ── выбор из двух ──
 line(q){const h=Math.floor(q.t/3600),n=Math.floor(q.t/60%60);return`<b>Глава ${q.w}. ${CHAP[q.w-1]?.n||''}</b><small>${q.dp} м глубины, ${nf(q.y)} монет, в шахте ${h?h+' ч ':''}${n} мин</small>`},
 when(t){const d=new Date(t),z=v=>String(v).padStart(2,'0'),h=z(d.getHours())+':'+z(d.getMinutes());return d.toDateString()===new Date().toDateString()?'сегодня в '+h:z(d.getDate())+'.'+z(d.getMonth()+1)+' в '+h},
 show(){if(!this.ask||!this.can())return;$('shp').hidden=true;if(mode!=='menu')mode='pause';stopIn();const m=this.ask.m;pan('Два сохранения',`<div class="scr"><p>Ты играл на разных устройствах. С каким продолжить? Второе не пропадёт, его можно вернуть в настройках.</p><button class="nb sy" data-a="sy:me"><small>Это устройство</small>${this.line(this.sum(S))}</button><button class="nb sy" data-a="sy:cl"><small>${m.dev||'Другое устройство'}, ${this.when(m.at)}</small>${this.line(m)}</button></div>`,1);$('sheet').querySelector('.x').hidden=true},
 async act(k,b){const say_=t=>{const e=b.querySelector('small');if(e)e.textContent=t};
  if(k==='me'||k==='cl'){const m=this.ask?.m;if(!m)return closeSheet();say_('Секунду…');try{if(k==='me'){await this.put('b',m.j);this.m=m;this.full=true;this.ask=null;if(mode==='menu')$('sheet').hidden=true;else closeSheet();return this.push(false,true)}
    const d=await this.read(m),{m:q,C}=this.pack(this.cur());for(const h in C)await this.put(h,C[h]);await this.put('b',q.j);return this.swap(d,m,'Загружаю сохранение')}catch(e){this.bad(e);this.show();const p=$('sheet').querySelector('.scr p');if(p)p.textContent='Телеграм не ответил. Проверь интернет и попробуй ещё раз.'}return}
  // вернуть прошлое: нынешнее становится копией
  if(!b.dataset.ok){b.dataset.ok=1;return say_('Точно вернуть? Нынешнее станет копией')}say_('Загружаю…');try{const o=await this.head(k),d=await this.load(o);await this.push(false,true);await this.put('b',this.m.j);d.s.era=Date.now();this.swap(d,this.m,'Возвращаю сохранение')}catch(e){this.bad(e);say_('Не вышло, попробуй позже')}},
 // начал заново: прежнее остаётся копией
 async reset(){if(this.on&&this.m)try{await this.put('b',this.m.j)}catch(e){}},
 // раздел в настройках
 async box(el){if(!this.on){el.innerHTML='<p class="mu">Прогресс хранится на этом устройстве. Открой игру через бота в Телеграме, и он будет общим для телефона и компьютера.</p>';return}const t=this.last||this.m?.at;el.innerHTML=`<p class="mu">Прогресс хранится в твоём Телеграме и открывается на любом устройстве.${this.fail?' Сейчас облако не отвечает, игра попробует ещё раз сама.':t?' Записан '+this.when(t)+'.':''}</p>`;try{for(const[k,n]of[['b','Другое сохранение'],['d','Копия постарше']]){const m=await this.head(k);if(m&&m.id!==this.m?.id&&el.isConnected)el.insertAdjacentHTML('beforeend',`<button class="nb sy" data-a="sy:${k}"><small>${n}, ${this.when(m.at)}</small>${this.line(m)}</button>`)}}catch(e){}}};
