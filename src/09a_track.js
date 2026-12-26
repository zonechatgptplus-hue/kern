// ───────── дорожки роликов: голос, эффекты и музыка уже сведены в один файл на ролик ─────────
// Картинка держится за звук, а не наоборот: голос не заикается, даже если телефон не тянет кадры.
// Дорожка не успела загрузиться или её нет, тогда играет прежний синтезированный звук
const TKV='1',TRK={raw:{},buf:{},pd:{},cur:null,live:false,
 get(k){return this.raw[k]??=(window.KERN_ZV?.[k]?Promise.resolve().then(()=>{const s=atob(window.KERN_ZV[k]),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer}):fetch(`zvuk/${k}.mp3?${TKV}`).then(r=>r.ok?r.arrayBuffer():Promise.reject(r.status))).catch(()=>{setTimeout(()=>{delete this.raw[k]},5000);return null})},
 load(k){if(!k||this.buf[k]||this.pd[k]||!AU.c)return;this.pd[k]=1;const c=AU.c;this.get(k).then(a=>a&&new Promise((y,n)=>{const p=c.decodeAudioData(a.slice(0),y,n);p?.catch?.(n)})).then(b=>{if(b){this.buf[k]=b;delete this.raw[k]}}).catch(()=>{}).then(()=>{delete this.pd[k]})},
 keys:l=>[...new Set(l.map(q=>q.sn).filter(Boolean))],quiet:()=>!AU.c||!AU.on||!sVol('all')||!sVol('mus'),
 // перед началом ролика ждём дорожку, но не дольше двух с половиной секунд
 hold(l){const k=l[0]?.sn;if(!k||this.quiet())return 0;for(const x of this.keys(l))this.load(x);return this.buf[k]?0:performance.now()+2500},
 play(k,at){const c=AU.c,t=c.currentTime,s=c.createBufferSource(),g=c.createGain();this.drop(.06);s.buffer=this.buf[k];g.gain.setValueAtTime(at>.05?0:1,t);if(at>.05)g.gain.linearRampToValueAtTime(1,t+.04);s.connect(g);g.connect(AU.ch.mus.d);s.start(t,Math.max(0,at));this.cur={k,s,g,t0:t-at};if(!this.live){this.live=true;this.syn(0)}},
 drop(f){const q=this.cur;if(!q)return;this.cur=null;const t=AU.c.currentTime;q.g.gain.cancelScheduledValues(t);q.g.gain.setTargetAtTime(0,t,f);try{q.s.stop(t+f*6)}catch(e){}},
 syn(v){const t=AU.c.currentTime;for(const g of[AU.tb,AU.tb2])if(g){g.gain.cancelScheduledValues(t);v?g.gain.setTargetAtTime(v,t,.03):g.gain.setValueAtTime(0,t)}},
 shot(q){if(!AU.c||!AU.tr)return;if(!q.sn||!this.buf[q.sn]){if(q.sn)this.load(q.sn);this.drop(.08);if(this.live){this.live=false;this.syn(1)}return}
  if(this.cur?.k===q.sn&&Math.abs(AU.c.currentTime-this.cur.t0-q.so)<.6)return;this.play(q.sn,q.so)},
 sync(dt){const c=this.cur,q=CN.list[CN.i];if(!c||q.sn!==c.k||AU.c.state!=='running')return dt;const lag=AU.c.currentTime-c.t0-q.so-CN.t-dt;if(Math.abs(lag)>.6){this.play(c.k,q.so+CN.t+dt);return dt}return Math.max(dt*.4,dt+clamp(lag*.15,-.008,.05))},
 end(sk){if(this.cur)this.drop(sk?.10:.16);this.live=false;this.buf={}},pre(...k){if(!window.KERN_TEST)k.forEach(x=>this.get(x))}};
// sn: какая дорожка, so: с какой секунды в ней начинается сцена, A: когда показать подпись, чтобы она шла вместе с голосом
const snd=(k,l,A=[])=>{let s=0;l.forEach((q,i)=>{q.sn=k;q.so=s;s+=q.d;if(A[i]!=null)q.capAt=A[i]});return l};
// финал близко: дорожка подтягивается заранее
if(!window.KERN_TEST)setInterval(()=>{if(mode==='play'&&S&&(S.heart===1||SITE===3&&ESC))TRK.pre(...(SITE===1?['f2','f3']:SITE===2?['f5','f6']:['f8','f9']))},7000);
// все ролики по списку, для проверки
const FILMS=[['Трейлер первой главы',1,()=>SHOTS(),1,0],['Финал первой главы',1,()=>FINAL(),0,1],['Старший у ворот',1,()=>CONTRACT(),1,1],['Приезд на карьер',2,()=>QUARRY(),1,1],['Финал второй главы',2,()=>FINAL2().slice(0,2),0,1],['Карта на капоте',2,()=>{try{needHint()}catch(e){}return HINT()},0,1],['Приезд на Север-9',3,()=>NORTH(),1,1],['Финал третьей главы',3,()=>FINAL3().slice(0,3),0,1],['Трейлер четвёртой, «Тишина»',3,()=>{try{needMoon()}catch(e){console.error(e)}return HINT4()},0,1],['Приезд на Луну',3,()=>{try{needMoon(1,1)}catch(e){console.error(e)}return LAND4()},1,1]];
function playFilm(n,done){const[,s,f,m,w]=FILMS[n],end=()=>{view.beam=null;view.moon=0;(done||(()=>startPlay(true)))()};$('menu').hidden=true;if(!n)return playCine2(f,end,m,w);S.hs[1]=S.hs[2]=2;const go=()=>playCine(f(),end,m,w);SITE===s?go():black('',()=>travel(s),go)}
// трейлер первой главы снимается на нетронутом участке, мир игрока на это время откладывается
function playCine2(f,end,m,w){const keep={s:SAVE.obj(),log:digLog.join('')},cz={cz:S.cz,skT:0,skS:0};SAVE.local();mode='trailer';black('',()=>{loadWorld({s:{...newS(),...cz},log:''});S.pos=[0,H(0,6.5)+.05,6.5];return true},()=>playCine(f(),()=>{mode='boot';black('',()=>{loadWorld(keep);return true},end)},m,w))}
