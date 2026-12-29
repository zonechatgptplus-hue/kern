// ───────── главный цикл ─────────
let last=0,ftA=16,ftN=0;
function update(dt){if(mode==='trailer'&&CN){try{stepCine(dt)}catch(e){console.error(e);if(CN)endCine(true)}}// сбой в ролике ведёт дальше, а не в чёрный экран
 else if(mode==='play')stepGame(WH?.open?dt*.3:dt);if(mode==='photo')stepPhoto(dt);else
 if(mode==='menu'||mode==='boot'){const a=T0*.03,asp=W/HH;view.m=lookAt([9.5+Math.sin(a)*2,2.5+Math.sin(a*1.7)*.4,-9.5],[asp>1.2?-3.5:0,3.1,-25]);view.fov=(asp>1.2?52:70)*Math.PI/180;view.tool=-1;view.dim=1}
 else if(mode!=='trailer'){const e=eye(),s=P.shake*.011,q=T0*46;P.rl=(P.rl||0)+(-IN.mx*.010-(P.rl||0))*Math.min(1,dt*8);view.m=mmm(mT(...e),mRy(P.yaw+Math.sin(q)*s),mRx(P.pitch+Math.sin(q*1.31+1)*s),mRz(P.rl));view.tool=heldId();view.toolM=toolPose(view.tool,mode==='play'?dt:0,P.g&&Math.hypot(IN.mx,IN.my)>.1);view.dim=1;hud()}
 stepFx(dt);const pl=mode==='play'||mode==='photo';const pv=T0<SN.t?SN.k:'';AU.set(AU.wind||{},pv==='amb'?WNL[0]+WNL[1]:pl||mode==='menu'?WNL[0]+WNL[1]*skyS:TRK.live?0:WNL[2],pv?.12:.6);AU.set(AU.drone||{},pv==='cave'?.055:(1-skyS)*(pl||mode==='trailer'&&!TRK.live?.055:0),pv?.12:.8);AU.set(AU.jet||{},P.jet&&pl?.35:0,.06)}
AU.set=function(p,v,t=.15){if(this.c&&p.gain)p.gain.setTargetAtTime(v,this.c.currentTime,t)};
function frame(t){requestAnimationFrame(frame);if(document.hidden||gl.isContextLost()){last=t;return}const raw=t-last;last=t;if(raw<=0)return;const dt=Math.min(raw/1000,mode==='trailer'?.1:.05);if(mode==='ident'){const q=(performance.now()-ID.t0)/1000;if(q>=IEND)ID.done();else try{renderIdent(q,Math.min(raw/1000,.1))}catch(e){console.error(e);ID.done()}return}update(dt);mode==='shop'?renderShop(dt):render(dt);
 if(raw<500){GX.ms=(GX.ms||raw)*.94+raw*.06;ftA+=(raw-ftA)*.05;if(++ftN>(ftA>34?18:45)){ftN=0;if(ftA>23&&GX.slow(ftA))ftA=18;else if(ftA>23&&qual>.42){qual=Math.max(.42,qual*(ftA>34?.74:.87));ftA=18;resizeGL()}}}}
addEventListener('resize',layout);addEventListener('orientationchange',()=>setTimeout(layout,250));
const bye=()=>{if(S&&playing()){SAVE.local();SAVE.cloud(true)}};document.addEventListener('visibilitychange',()=>{if(document.hidden){bye();if(mode==='play')openPause();AU.c?.suspend?.()}else{AU.c?.resume?.();SY.check()}});addEventListener('pagehide',bye);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();bye();$('bt').textContent='Видеопамять кончилась. Открой игру заново, прогресс сохранён';$('boot').hidden=false;$('boot').classList.remove('rdy','bye');$('pb').hidden=true;$('start').hidden=true});
const paint=()=>window.KERN_TEST?Promise.resolve():new Promise(r=>{let k=0;const f=()=>{if(!k++)r()};requestAnimationFrame(()=>setTimeout(f));setTimeout(f,120)});
// Telegram Mini App: свой сейв на каждого игрока, весь экран, без случайного закрытия свайпом
async function telegram(){if(!(window.TelegramWebviewProxy||/tgWebApp/.test(location.hash+location.search)))return;await new Promise(r=>{const s=document.createElement('script');s.src='https://telegram.org/js/telegram-web-app.js';s.onload=s.onerror=r;document.head.append(s);setTimeout(r,4000)});const t=window.Telegram?.WebApp;if(!t)return;try{t.ready();t.expand();t.setHeaderColor?.('#17131a');t.setBackgroundColor?.('#17131a');t.disableVerticalSwipes?.();t.enableClosingConfirmation?.();const id=t.initDataUnsafe?.user?.id;if(id){SAVE.key='kern.save.v1.'+id;devLogin(id)}for(const e of['viewportChanged','safeAreaChanged','contentSafeAreaChanged','fullscreenChanged'])t.onEvent?.(e,layout);layout()}catch(e){}}
async function start(hot){const bar=(p,t)=>{$('pb').lastElementChild.style.height=p+'%';if(t)$('bt').textContent=t;return paint()};
 if(!gl){$('bt').textContent='Этот браузер не умеет WebGL 2. Обнови его или открой игру в Chrome или Safari';$('pb').hidden=true;return}
 try{layout();await bar(6);await telegram();shaders();initGL();await bar(22);
  try{await Promise.race([document.fonts?.load('900 90px Unbounded','МАСТЕРСКАЯ'),new Promise(r=>setTimeout(r,window.KERN_TEST?1:1800))])}catch(e){}
  const cl=hot?.s?null:await SY.begin(()=>bar(24,'Ищу твоё сохранение'));if(cl||SY.on)await bar(30,'Загрузка');const loc=hot?.s?hot:cl||SAVE.readLocal();setSite(SITES[loc?.s?.site]?loc.s.site:1);loadWorldLite();await bar(48);buildMeshes();if(SITE>1)needCamp();SIGN=signTex();buildShop();identBuild();await bar(72);loadWorld(loc);await bar(96);
  const seenTr=trSeen();$('pb').lastElementChild.style.height='100%';$('pb').dataset.ok=1;$('sgw').innerHTML=wordSVG();$('bt').textContent='Нажми на экран';$('boot').classList.add('rdy');view.cut=true;if(!window.KERN_TEST)requestAnimationFrame(frame);
  // первый в жизни ролик идёт целиком. Если игру закрыли на середине, в следующий раз он покажется снова, но уже с кнопкой «Пропустить»
  if(!S.digs&&seenTr!=='1')TRK.pre('f1');
  const go=()=>{if(S.digs||seenTr==='1')return toMenu();trSeen('0');try{trailer(seenTr==null)}catch(e){console.error(e);CN?endCine(true):toMenu()}};
  SAVE.cloudInit().then(c=>{const ce=c?.s.era||0,le=S.era||0;if(c&&(ce>le||ce===le&&(c.s.t||0)>(S.t||0)+5)&&(mode==='menu'||mode==='boot')){for(const n in c.pk||{})try{localStorage.setItem(packKey(n),c.pk[n])}catch(e){}loadWorld(c);SAVE.local();if(mode==='menu')toMenu()}});
  $('start').hidden=false;$('start').focus({preventScroll:true});$('start').onclick=()=>{$('start').onclick=null;AU.init();fullscr();const b=$('bt');b.style.opacity=getComputedStyle(b).opacity;b.style.animation='none';b.offsetWidth;$('boot').classList.add('bye');b.style.opacity='';
   // чёрный фон держим, пока первый кадр заставки не нарисован: меню под ним мелькать не должно
   setTimeout(()=>{ident(go);requestAnimationFrame(()=>requestAnimationFrame(()=>{$('boot').hidden=true}))},300)}
 }catch(e){console.error(e);$('bt').hidden=false;$('bt').textContent='Не запустилось: '+String(e.message||e).slice(0,160)}}
// установленная игра открывается и без интернета. В Телеграме это не включаем: там всегда должна быть свежая версия
if('serviceWorker'in navigator&&/\.github\.io$/.test(location.hostname)&&!window.TelegramWebviewProxy&&!/tgWebApp/.test(location.hash+location.search))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
// штольни и пещеры нужны моделям подземелья до загрузки сейва
function loadWorldLite(){genField()}
window.claude?.hot?.snapshot?.(()=>S&&playing()?{s:SAVE.obj(),log:digLog.join('')}:{});
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
</script></body></html>
