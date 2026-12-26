// ───────── разработчик: панель видит только владелец, узнаём его по отпечатку Telegram ID ─────────
const ADM={on:false,en:false,bag:false};
const idPrint=v=>{let a=0x9e3779b9,b=0x243f6a88;const s='kern/'+v+'/pvrvdise';for(let k=0;k<4000;k++)for(let i=0;i<s.length;i++){const c=s.charCodeAt(i)+k;a=Math.imul(a^c,0x01000193)^(b>>>13);b=Math.imul(b^c,0x5bd1e995)^(a>>>15)}return(a>>>0).toString(36)+(b>>>0).toString(36)};
const DEV_ID='1fdojkj11kclq6';
function devLogin(id){ADM.on=!!id&&idPrint(id)===DEV_ID;if(ADM.on)try{Object.assign(ADM,JSON.parse(localStorage.getItem('kern.adm')||'{}'),{on:true})}catch(e){}$('dev').hidden=!ADM.on}
const devCfg=()=>{try{localStorage.setItem('kern.adm',JSON.stringify({en:ADM.en,bag:ADM.bag}))}catch(e){}};
// перед первым вмешательством честный прогресс откладывается, его можно вернуть
const devBak=()=>{try{return JSON.parse(localStorage.getItem(SAVE.key+'.bak'))}catch(e){return null}};
function devKeep(){if(devBak())return;try{localStorage.setItem(SAVE.key+'.bak',JSON.stringify({s:SAVE.obj(),log:digLog.join(''),pk:SAVE.packs(),at:Date.now()}))}catch(e){}}
const DEV_UP=[['t2','Инструмент главы',()=>5],['l2','Его улучшения',()=>5],['tool','Инструмент',()=>TOOLS.length-1],['tl','Улучшения инструмента',()=>TL_M],...Object.keys(UP).map(k=>[k,UP[k].n,()=>upN(k)])],devL=()=>DEV_UP.filter(q=>SITE>1?!['chain','fist'].includes(q[0]):!['t2','l2','suit','wet'].includes(q[0])),devV=k=>k==='t2'?S.t2:k==='l2'?S.l2[S.t2]:k==='tool'?S.tool:k==='tl'?S.tl[S.tool]:S.up[k];
const DEV_GO=[['Наверх',null],['10 м',()=>pathAt(ADITS[0],.4)],['15 м',()=>CAVES[0].c],['25 м',()=>pathAt(ADITS[1],.4)],['30 м',()=>CAVES[2].c],['41 м',()=>pathAt(ADITS[2],.4)],['48 м',()=>CAVES[4].c],['Сердце',()=>add(HEART,[0,0,3])]];
let devBack='pause';
function openDev(keep){const top=keep?$('sheet').querySelector('.scr')?.scrollTop||0:0,b=devBak(),lv=devV,B=(d,t,c='')=>`<button class="dv ${c}" data-d="${d}">${t}</button>`;
 pan('Разработчик',`<div class="scr dvs"><h3>Золото</h3><div class="dr">${[1000,10000,100000,1000000,10000000].map(n=>B('m:'+n,'+'+nf(n))).join('')}${B('m:0','Обнулить','w')}</div>
 <h3>Режимы</h3><div class="dr">${B('t:en','Бесконечный заряд',ADM.en?'on':'')}${B('t:bag','Бездонный рюкзак',ADM.bag?'on':'')}</div>
 <h3>Прокачка</h3>${devL().map(([k,n,mx])=>`<div class="dl"><span>${n}</span>${B('d:'+k,'−')}<b>${lv(k)} из ${mx()}</b>${B('u:'+k,'+')}</div>`).join('')}<div class="dr">${B('max','Всё на максимум')}${B('min','Всё с нуля','w')}</div>
 <h3>Выдать</h3><div class="dr">${B('g:dyn','3 динамита')}${B('g:lamp','10 ламп')}${B('g:geo','5 жеод на склад')}${B('g:heart',SITE===3?'Разбудить Сердце':SITE>1?'Второе Сердце':'Сердце горы')}${B('g:note','Все записки')}${B('g:part','Все детали')}${B('g:bst','Все бусты')}${B('g:crew','Вся бригада')}${B('g:crewx','Бригада со снарягой')}${SITE>1?B('g:rig',rigN()+' с собой')+B('g:rigf','Заполнить бункеры')+B('g:pk','Все очки перков')+B('g:ord','Новые заказы')+(SITE===3?B('g:stove','5 печек'):''):''}</div>
 <h3>Участок и время</h3><div class="dr">${B('w:1','Участок деда',SITE===1?'on':'')}${B('w:2','Красный карьер',SITE===2?'on':'')}${B('w:3','Подо льдом',SITE===3?'on':'')}${B('w:c','Сцена контракта')}${B('w:f','Финал карьера')}${B('w:n','Приезд на Север')}${B('w:i','Финал подо льдом')}${B('w:l','Трейлер Луны')}</div><h3>Ролики с озвучкой</h3><div class="dr">${FILMS.map((q,i)=>B('v:'+i,(i+1)+'. '+q[0])).join('')}</div><div class="dr" style="margin-top:7px">${[['Утро',.29],['День',.5],['Вечер',.70],['Ночь',.92]].map(q=>B('h:'+q[1],q[0])).join('')}</div>
 <h3>Прыгнуть</h3><div class="dr">${DEV_GO.map((q,i)=>B('j:'+i,q[0])).join('')}</div>
 <h3>Открыть</h3><div class="dr">${B('skins','Все скины')}${B('yard','Весь двор')}${B('noyard','Убрать двор','w')}</div>
 <h3>Честный прогресс</h3><p>${b?`Отложен ${new Date(b.at).toLocaleString('ru',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}. Монет было ${nf(b.s.money)}.`:'Отложится сам перед первым нажатием здесь, его можно будет вернуть.'}</p>${b?`<div class="dr">${B('restore','Вернуть его','w')}${B('forget','Забыть, играть с этим','w')}</div>`:''}</div>`,0,mon());
 const e=$('sheet').querySelector('.scr');if(e)e.scrollTop=top}
function devDo(d,el){if(!ADM.on)return;const[c,a]=d.split(':');if(c==='restore'||c==='min'||c==='forget'||c==='noyard'||d==='m:0'){if(!el.dataset.ok){el.dataset.ok=1;el.textContent='Точно?';el.classList.add('ask');return}}
 if(c!=='restore'&&c!=='forget'&&c!=='t')devKeep();
 if(c==='m')S.money=+a?Math.min(1e12,S.money+ +a):0;
 else if(c==='t'){ADM[a]=!ADM[a];devCfg()}
 else if(c==='u'||c==='d'){const mx=DEV_UP.find(q=>q[0]===a)[2](),v=clamp(devV(a)+(c==='u'?1:-1),0,mx);a==='t2'?S.t2=v:a==='l2'?S.l2[S.t2]=v:a==='tool'?S.tool=v:a==='tl'?S.tl[S.tool]=v:S.up[a]=v;S.en=Math.min(enMax(),a==='bat'?enMax():S.en)}
 else if(c==='max'||c==='min'){const f=c==='max';S.tool=f?TOOLS.length-1:0;S.tl=S.tl.map(()=>f?TL_M:0);if(SITE>1){S.t2=f?5:0;S.l2=S.l2.map(()=>f?5:0)}for(const k in UP)S.up[k]=f?upN(k):0;S.en=enMax()}
 else if(c==='g'){if(a==='dyn')S.dyn+=3;else if(a==='lamp')S.nl+=10;else if(a==='heart'){if(SITE===3){closeSheet();P.p=escSpot();P.v=[0,0,0];view.cut=true;startPlay();return heartWake()}S.heart=1}else if(a==='stove'){S.nst+=5}else if(a==='note')S.nt=NOTES.map((_,i)=>i);else if(a==='part')S.prt=PARTS.map((_,i)=>i);else if(a==='crew'||a==='crewx'){needCrew();for(const k of HK){if(!S.crew[k]){S.crew[k]={pk:0,bg:0,bt:0,hl:0,n:0,acc:0,mine:null};hrNew(k)}if(a==='crewx')Object.assign(S.crew[k],{pk:4,bg:3,bt:3,hl:1})}}else if(a==='rig'){needRig();const r=S.rigs.find(r=>r.on);if(S.rigs.length<3)S.rigs.push({on:0,s:SITE,x:0,y:0,z:0,a:0,y0:0,b:0,c:0,bt:3,hp:2,v:0,t:Date.now(),n:0});else if(rigFree()<0){r.on=0;r.v=0}}else if(a==='rigf'){for(const r of S.rigs)if(r.on){r.b=rigLim(r);r.v=rigCap(r)}}else if(a==='pk')S.px=11;else if(a==='ord')S.ord=[],ordTick();else if(a==='bst'){for(const k of BK)if(BST[k].d)S.bst[k]=BST[k].d;S.rodN=3;S.cell=CELLS;RT=null}else{let n=0;for(let i=IT.n-1;i>=0&&n<5;i--)if(isGeo(i)&&IT.s[i]!==T_GONE&&!seen.has(i)){IT.s[i]=T_GONE;S.stash.push(i);n++}}}
 else if(c==='h')S.tod=+a;
 else if(c==='w'){closeSheet();$('menu').hidden=true;if(a==='c'){S.hs[1]=2;S.pks=null;if(SITE>1)travel(1),S.pks=null;return jeepGo()}if(a==='f'){const go=()=>{try{needHint()}catch(e){console.error(e)}playCine(FINAL2(),()=>startPlay(true),0,1)};return SITE===2?go():black('',()=>{S.hs[1]=2;return travel(2)},go)}if(a==='l'){try{needMoon()}catch(e){console.error(e)}return playCine(HINT4(),()=>startPlay(true),0,1)}if(a==='n'||a==='i'){const go=()=>{if(a==='i')try{needMoon()}catch(e){console.error(e)}playCine(a==='n'?NORTH():FINAL3(),()=>startPlay(true),a==='n'?1:0,1)};S.hs[1]=S.hs[2]=2;return SITE===3?go():black('',()=>travel(3),go)}if(+a!==SITE)return black('',()=>{S.hs[1]=2;if(+a===3)S.hs[2]=2;return travel(+a)},arrive);return startPlay()}
 else if(c==='v'){closeSheet();return playFilm(+a)}
 else if(c==='j'){const q=DEV_GO[+a][1];let p=q?q().slice():[0,H(0,8)+.1,8];if(q){let k=0;while(k++<90&&D(p[0],p[1]-.06,p[2])<0)p[1]-=.06}P.p=p;P.v=[0,0,0];P.e=null;P.tr=[];P.sl=0;S.pos=p.map(v=>+v.toFixed(2));view.cut=true;SAVE.local();$('menu').hidden=true;closeSheet();if(mode!=='play')startPlay();return}
 else if(c==='skins'){S.sk=skAll().map(q=>q[0])}
 else if(c==='yard'||c==='noyard'){S.yard={};if(c==='yard')for(const y of YARD)S.yard[y.id]=y.p.length;yardApply();plantGrass()}
 else if(c==='forget'){try{localStorage.removeItem(SAVE.key+'.bak')}catch(e){}}
 else if(c==='restore'){const b=devBak();if(b){for(const n in b.pk||{})try{localStorage.setItem(packKey(n),b.pk[n])}catch(e){}loadWorld({s:b.s,log:b.log});S.era=Date.now();SAVE.saved=0;ADM.en=ADM.bag=false;devCfg();try{localStorage.removeItem(SAVE.key+'.bak')}catch(e){}view.cut=true}}
 AU.ui();SAVE.local();hud();openDev(true)}
$('sheet').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b)devDo(b.dataset.d,b)});
$('dev').onclick=()=>{AU.init();AU.ui();openDev()};
