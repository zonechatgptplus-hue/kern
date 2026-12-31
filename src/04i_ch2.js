// ───────── карьер: десять новых находок, термобур, канатная пила, резонатор ─────────
// сгусток базовой породы, из которого растёт руда
const rkB=(g,s,a,b,k=.80)=>g.blob([0,0,0],k,2,s,p=>mix3(a,b,vn(p[0]*2.4+s,p[1]*2.4,p[2]*2.4)),M.rock,.42,true);
const sph=(i,n)=>{const y=1-2*(i+.5)/n,a=i*2.39996,q=Math.sqrt(1-y*y);return[Math.cos(a)*q,y,Math.sin(a)*q]};
function hexPl(g,p,d,r,h,c){g.push(mAlong(p,d));for(const[y,s]of[[h,1],[0,-1]])for(let i=0;i<6;i++){const a=i/6*TAU,b=(i+1)/6*TAU,A=[Math.cos(a)*r,y,Math.sin(a)*r],B=[Math.cos(b)*r,y,Math.sin(b)*r];s>0?g.tri([0,y,0],B,A,c(i),M.metal):g.tri([0,y,0],A,B,c(i),M.metal)}for(let i=0;i<6;i++){const a=i/6*TAU,b=(i+1)/6*TAU;g.quad([Math.cos(a)*r,0,Math.sin(a)*r],[Math.cos(a)*r,h,Math.sin(a)*r],[Math.cos(b)*r,h,Math.sin(b)*r],[Math.cos(b)*r,0,Math.sin(b)*r],mul(c(i),.7),M.metal)}g.pop()}
function octa(g,p,d,s,c,mt=M.metal){g.push(mmm(mAlong(p,d),mS(s)));const T=[0,1.1,0],B=[0,-1.1,0],E=[0,1,2,3].map(i=>[Math.cos(i*Math.PI/2)*.85,0,Math.sin(i*Math.PI/2)*.85]);E.forEach((e,i)=>{const n=E[(i+1)%4];g.tri(e,T,n,mul(c,1.1-.14*(i%3)),mt);g.tri(n,B,e,mul(c,.72+.1*(i%2)),mt)});g.pop()}
function itemGeos2(){const o=[],dk=[.09,.075,.07],dk2=[.19,.15,.13];let g=new Geo();
 // титан: серо-синие пластины веером
 rkB(g,71,dk,dk2,.58);for(let i=0;i<13;i++){const d=sph(i,13),q=norm(add(d,[.45*Math.sin(i*3),.55*Math.cos(i*2),.3]));hexPl(g,mul(d,.52),q,.44+.10*Math.sin(i*1.7),.15,k=>mix3([.42,.50,.66],[.60,.56,.95],(k%3)/2))}o.push(g);
 // кобальт: гроздь синих шаров
 g=new Geo();rkB(g,72,[.05,.05,.07],[.12,.11,.14],.62);for(let i=0;i<20;i++){const d=sph(i,20),r=.24+.12*h3(i,2,5);g.blob(mul(d,.64),r,2,i*3,p=>mix3([.03,.10,.62],[.14,.34,1.05],clamp(.5+p[1]*.9)),M.metal,.10)}o.push(g);
 // вольфрам: пучок тёмных столбиков с золотистым краем
 g=new Geo();rkB(g,73,dk,dk2,.60);{const R=rngOf(9);for(let i=0;i<17;i++){const d=norm([rn1(R)*.9,.55+R()*.9-(i%4===0?1.6:0),rn1(R)*.9]);g.crystal(mul(d,.16),d,.11+.05*R(),.86+.28*R(),i%3?[.17,.165,.19]:[.78,.52,.18],M.metal,4)}}o.push(g);
 // уран: чёрная смола, из трещин светятся кубики
 g=new Geo();g.blob([0,0,0],.84,3,74,p=>mul([.028,.030,.026],.7+1.5*vn(p[0]*4,p[1]*4,p[2]*4)),M.plastic,.50);for(let i=0;i<15;i++){const d=sph(i,15),s=.15+.11*h3(i,7,1);g.box(...mul(d,.76),s,s,s,mul([.32,1.35,.10],.75+.5*h3(i,3,3)),M.glow,mmm(mRx(i*1.3),mRy(i*2.1),mRz(i)))}o.push(g);
 // литий: розовые прозрачные клинки
 g=new Geo();rkB(g,75,[.16,.13,.14],[.30,.25,.27],.58);{const R=rngOf(12);for(let i=0;i<12;i++){const d=norm([Math.cos(i*2.4)*(.4+R()*.8),.35+R()*.8-(i%3===0?1.3:0),Math.sin(i*2.4)*(.4+R()*.8)]);g.push(mmm(mAlong(mul(d,.20),d),mS(1,1,.38)));g.crystal([0,0,0],[0,1,0],.24+.07*R(),.95+.25*R(),mix3([1,.30,.62],[1,.62,.86],R()),M.crystal,6);g.pop()}}o.push(g);
 // платина: белый самородок, сросшиеся кубы с оплывшими гранями
 g=new Geo();for(const[x,y,z,s,r]of[[0,0,0,.50,.2],[.42,.22,.10,.34,1.1],[-.40,.12,.20,.36,2.1],[.05,.46,-.18,.32,.7],[.10,-.40,.26,.34,1.7],[-.22,-.24,-.40,.35,2.9],[.36,-.16,-.36,.29,.4],[-.18,.40,.34,.24,1.3]]){g.push(mmm(mT(x,y,z),mRy(r),mRx(r*1.7)));g.addNets(nets((a,b,c)=>-rbox(a,b,c,s,s,s,s*.40),[-s*1.3,-s*1.3,-s*1.3],[s*1.3,s*1.3,s*1.3],s*.20),M.metal,p=>mul([.58,.60,.65],.80+.45*vn(p[0]*7,p[1]*7,p[2]*7)));g.pop()}o.push(g);
 // палладий: ветвистое дерево
 g=new Geo();rkB(g,77,dk,dk2,.46);{const br=(p,d,l,k,s)=>{const q=add(p,mul(d,l));g.cyl(p,q,.050*k,.030*k,5,[.92,.70,.42],M.metal);g.crystal(q,d,.075*k,.20*k,[1.05,.86,.60],M.metal,4);if(k>.55)for(let i=0;i<4;i++){const t=.35+i*.17,a=s+i*2.4,u=norm(cross(d,[Math.sin(a),Math.cos(a)*.6,Math.cos(a)])),e=norm(add(mul(d,.55),u));br(add(p,mul(d,l*t)),e,l*.42,k*.62,a)}};for(let i=0;i<9;i++)br(mul(sph(i,9),.22),sph(i,9),.66,1,i*1.9)}o.push(g);
 // иридий: восьмигранники, каждый своего цвета
 g=new Geo();rkB(g,78,[.05,.055,.07],[.12,.13,.16],.50);for(let i=0;i<14;i++){const d=sph(i,14),h=i/14*TAU,c=[.55+.45*Math.cos(h),.55+.45*Math.cos(h-2.1),.55+.45*Math.cos(h+2.1)];octa(g,mul(d,.60),add(d,[.2,.3,0]),.25+.10*h3(i,5,5),mix3(c,[.9,.95,1],.25))}o.push(g);
 // осмий: синие ступенчатые кубы, как лестницы внутрь
 g=new Geo();rkB(g,79,[.04,.045,.07],[.10,.11,.16],.44);for(const[x,y,z,s,r]of[[0,.30,.22,.52,.3],[.48,-.10,.05,.40,1.2],[-.44,.02,.14,.42,2.3],[.05,-.42,.28,.38,.8],[-.10,.08,-.50,.44,1.8],[.30,.42,-.30,.30,2.7]]){g.push(mmm(mT(x,y,z),mRy(r),mRx(r*.8)));for(let k=0;k<4;k++){const q=s*(1-k*.21),t=s*(.5+k*.085)*1.02,c=mix3([.10,.20,.62],[.46,.72,1.15],k/3);for(let a=0;a<3;a++)for(const e of[-1,1]){const S_=[q,q,q];S_[a]=.05*s;const P=[0,0,0];P[a]=e*(s*.5+k*.045*s);g.box(...P,...S_,c,M.metal)}}g.box(0,0,0,s,s,s,[.07,.13,.42],M.metal);g.pop()}o.push(g);
 // кернит: светящееся сердце в тёмной корке
 g=new Geo();rkB(g,80,[.05,.02,.02],[.13,.05,.04],.52);{const R=rngOf(21);for(let i=0;i<15;i++){const d=norm([Math.cos(i*2.4)*(.3+R()),.3+R()*.9-(i%3===1?1.4:0),Math.sin(i*2.4)*(.3+R())]);g.crystal(mul(d,.22),d,.15+.08*R(),.74+.40*R(),mix3([1.5,.22,.06],[1.8,.85,.30],R()*R()),M.glow,6)}for(let i=0;i<8;i++){const d=sph(i,8);octa(g,mul(d,.52),d,.17,[1.9,1.2,.75],M.glow)}}o.push(g);
 o.push(geodeGeo());return o}
const rn1=R=>R()*2-1;
let SCOL1=null,SGAIN1=null;const SCOL2=['#8ea9ff','#2f55ff','#ffb03a','#8dff1f','#ff5fc0','#ffffff','#ffc27a','#2dffe0','#4a8cff','#ff3a12','#ff7ad9'].map(hex),SGAIN2=[.62,.55,.55,.55,.85,.42,.45,.60,.45,.40,.20];
// какие модели и миниатюры камней сейчас нужны
function siteRes(){siteData();if(SITE===3)return res3();const s2=SITE===2;if(TH.bst)bstSet(0);SCOL1??=SCOL.slice();SGAIN1??=SGAIN.slice();if(s2)needCh2();
 if(s2){ME.items=ME.items2;ME.sOre=ME.sOre2;TH.ore=TH.ore2||TH.ore}else if(ME.items1){ME.items=ME.items1;ME.sOre=ME.sOre1;TH.ore=TH.ore1}ME.reveal=ME.items;swap_(SCOL,s2?SCOL2:SCOL1);swap_(SGAIN,s2?SGAIN2:SGAIN1)}
// ── термобур: копьё с раскалённым концом, сбоку бак с водой ──
function thrGeo(){const g=new Geo(),or=hex('#b9461a'),z=.014;pistolG(g,or);
 sld(g,(x,y,Z)=>{let d=chb(x,y-.002,Z-.012,.0375,.0820,.0330,.012);d=Math.max(d,-chb(x,y+.094,Z-.050,.05,.020,.012,.004));for(const v of[.040,.054])d=Math.max(d,-Math.max(.0310-Math.abs(x),Math.abs(y-v)-.0042,Math.abs(Z-.014)-.0150));return d},[-.040,-.082,-.024],[.040,.086,.048],.0036,or,M.paint);
 sld(g,(x,y,Z)=>Math.min(chb(x,y+.088,Z-.012,.0345,.0125,.0305,.009),chb(x,y-.088,Z-.013,.0345,.0080,.0305,.008)),[-.037,-.103,-.020],[.037,.098,.045],.0036,SC.blk,M.rub);
 // смотровое окно печи
 sld(g,(x,y,Z)=>Math.max(chb(x,y-.016,Z-.050,.0270,.0360,.0090,.005),-chb(x,y-.016,Z-.060,.0190,.0270,.0100,.004)),[-.029,-.022,.040],[.029,.054,.061],.0030,SC.dark,M.metal);for(let i=0;i<5;i++)g.cyl([-.014+i*.007,-.008,.0535],[-.014+i*.007,.040,.0535],.0020,.0020,7,[1.5,.42,.06],M.glow);
 // два баллона: красный газ и синяя вода
 for(const[s,c]of[[-1,hex('#a3271b')],[1,hex('#1f6fa8')]]){lath(g,[s*.0500,-.052,-.004],[s*.0500,1,-.004],[[0,0],[.0125,.002],[.0170,.010],[.0170,.088],[.0135,.098],[.0070,.103],[.0070,.112],[0,.113]],c,M.paint,24);for(const y of[-.036,.018])lath(g,[s*.0500,y,-.004],[s*.0500,1,-.004],[[.0172,0],[.0186,.001],[.0186,.0060],[.0172,.007]],SC.steel,M.metal,24);hose(g,[[s*.050,.060,-.004],[s*.046,.082,.006],[s*.034,.100,.016],[s*.022,.112,.018]],.0046,s<0?SC.cop:SC.blk,s<0?M.metal:M.rub)}
 // копьё: керамика, тепловые диски, раскалённый наконечник
 lath(g,[0,.092,z],[0,1,z],[[.0310,0],[.0325,.003],[.0325,.014],[.0240,.020],[.0180,.030],[.0180,.190],[.0130,.200],[0,.200]],hex('#cfc8ba'),M.matte,30);for(let i=0;i<6;i++)lath(g,[0,.130+i*.0225,z],[0,1,z],[[.0180,0],[.0335-.0018*i,.0010],[.0340-.0018*i,.0036],[.0180,.0050]],i%2?SC.dark:SC.steel,M.metal,30);
 for(let q=0;q<2;q++)sweep(g,t=>{const a=t*TAU*4+q*Math.PI;return[Math.cos(a)*.0190,lerp(.262,.330,t),z+Math.sin(a)*.0190]},()=>.0026,()=>.0026,{n:70,k:7,up:[0,1,0],col:[1.6,.44,.06],mt:M.glow});lath(g,[0,.290,z],[0,1,z],[[.0125,0],[.0140,.020],[.0125,.052],[.0050,.074],[0,.076]],[1.9,.75,.18],M.glow,22);
 lath(g,[.0310,.118,.024],[.0335,.36,.018],[[.0065,0],[.0065,.130],[.0095,.134],[.0095,.142],[.0040,.158],[0,.158]],hex('#1f6fa8'),M.metal,16);
 sideGrip(g,.108,z,.0350,or);hose(g,[[.018,-.096,-.004],[.026,-.130,-.014],[.042,-.175,-.030],[.090,-.210,-.090],[.16,-.23,-.20]],.0085,SC.blk);decal(g,[0,-.034,.0454],[0,0,1],[1,0,0],.052,.0200,'warn');decal(g,[0,.076,.0466],[0,0,1],[1,0,0],.056,.0042,'stripe');decal(g,[0,-.1010,.020],[0,-1,0],[1,0,0],.054,.0084,'brand');for(const x of[-.028,.028])for(const y of[-.064])screw(g,[x,y,.0452],[0,0,1],.0036);return g}
// ── канатная пила: большой шкив, алмазный трос ──
function sawGeo(){const g=new Geo(),gr=hex('#3f7a34'),z=.014;pistolG(g,gr);
 sld(g,(x,y,Z)=>{let d=chb(x,y-.002,Z-.012,.0380,.0820,.0330,.013);d=Math.max(d,-chb(x,y+.094,Z-.050,.05,.020,.012,.004));for(const v of[-.050,-.036,-.022,-.008])d=Math.max(d,-Math.max(.0318-Math.abs(x),Math.abs(y-v)-.0040,Math.abs(Z-.014)-.0150));return d},[-.040,-.082,-.024],[.040,.086,.048],.0036,gr,M.paint);
 sld(g,(x,y,Z)=>Math.min(chb(x,y+.088,Z-.012,.0345,.0125,.0305,.009),chb(x,y-.088,Z-.013,.0345,.0080,.0305,.008)),[-.037,-.103,-.020],[.037,.098,.045],.0036,SC.blk,M.rub);
 // вилка и шкив
 for(const s of[-1,1])sld(g,(x,y,Z)=>chb(x-s*.0165,y-.170,Z-z,.0030,.090,.0130,.003),[s*.0165-.005,.078,z-.016],[s*.0165+.005,.262,z+.016],.0030,SC.dark,M.paint);
 lath(g,[-.0110,.232,z],[1,.232,z],[[0,0],[.016,0],[.018,.003],[.056,.003],[.0600,.000],[.0610,.004],[.0555,.011],[.0610,.018],[.0600,.022],[.056,.019],[.018,.019],[.016,.022],[0,.022]],SC.steel,M.metal,46);for(let i=0;i<6;i++){const a=i/6*TAU;g.push(mmm(mT(0,.232+Math.cos(a)*.036,z+Math.sin(a)*.036),mRx(a)));for(const s of[-1,1])g.box(s*.0085,0,0,.0016,.022,.017,SC.blk,M.matte);g.pop()}lath(g,[-.0215,.232,z],[1,.232,z],[[0,0],[.010,0],[.0110,.002],[.0110,.041],[.010,.043],[0,.043]],SC.brs,M.metal,20);
 // алмазный трос в ручье шкива: бусины
 for(let i=0;i<30;i++){const a=i/30*TAU;g.push(mmm(mT(0,.232+Math.cos(a)*.0585,z+Math.sin(a)*.0585),mRx(a+Math.PI/2)));g.cyl([0,-.0042,0],[0,.0042,0],.0040,.0040,8,i%5?hex('#c9ced4'):[.35,.95,1.2],i%5?M.metal:M.glow);g.pop()}
 // запас троса на барабане под стволом
 lath(g,[-.026,.040,.066],[1,.040,.066],[[0,0],[.024,0],[.024,.004],[.013,.005],[.013,.047],[.024,.048],[.024,.052],[0,.052]],SC.gr,M.paint,26);for(let i=0;i<8;i++)lath(g,[-.0205+i*.0053,.040,.066],[1,.040,.066],[[.013,0],[.0190,.0012],[.0190,.0040],[.013,.0052]],hex('#aeb4ba'),M.metal,22);
 lath(g,[0,.092,z],[0,1,z],[[.0310,0],[.0325,.003],[.0325,.014],[.0230,.020],[.0230,.030],[0,.030]],SC.cast,M.metal,30);sideGrip(g,.108,z,.0350,gr);hose(g,[[.018,-.096,-.004],[.026,-.130,-.014],[.042,-.175,-.030],[.090,-.210,-.090],[.16,-.23,-.20]],.0085,SC.blk);decal(g,[-.0384,.034,.012],[-1,0,0],[0,-1,0],.060,.0088,'brand');decal(g,[.0384,.034,.012],[1,0,0],[0,1,0],.060,.0088,'brand');decal(g,[0,-.036,.0454],[0,0,1],[1,0,0],.052,.0200,'warn');for(const x of[-.028,.028])for(const y of[-.064])screw(g,[x,y,.0452],[0,0,1],.0036);return g}
// ролик, на котором держится трос в стене
function pulGeo(){const g=new Geo();lath(g,[0,-.10,0],[0,1,0],[[.012,0],[.016,.10],[.016,.16],[.022,.165],[.022,.185],[0,.19]],SC.dark,M.metal,14);lath(g,[0,.085,0],[0,1,0],[[.022,0],[.070,.004],[.074,.008],[.058,.020],[.074,.032],[.070,.036],[.022,.040],[0,.042]],SC.steel,M.metal,30);for(let i=0;i<3;i++){const a=i/3*TAU;g.box(Math.cos(a)*.040,.010,Math.sin(a)*.040,.050,.016,.018,hex('#3f7a34'),M.paint,mRy(-a))}return g}
// ── резонатор: камертон с катушками ──
function resGeo(){const g=new Geo(),wh=hex('#c9c6bd'),vi=[.72,.28,1.5],z=.014;pistolG(g,hex('#5a3a8a'));
 sld(g,(x,y,Z)=>{let d=chb(x,y-.002,Z-.012,.0370,.0820,.0320,.016);d=Math.max(d,-chb(x,y+.094,Z-.050,.05,.020,.012,.004));return Math.max(d,-Math.max(.0425-Z,Math.hypot(x,y-.012)-.0235))},[-.039,-.082,-.024],[.039,.086,.046],.0034,wh,M.paint);
 sld(g,(x,y,Z)=>Math.min(chb(x,y+.088,Z-.012,.0345,.0125,.0305,.009),chb(x,y-.088,Z-.013,.0345,.0080,.0305,.008)),[-.037,-.103,-.020],[.037,.098,.045],.0036,SC.blk,M.rub);
 // мембрана
 lath(g,[0,.012,.0400],[0,.012,1],[[0,.0045],[.0070,.0040],[.0140,.0010],[.0200,.0032],[.0235,.0040]],SC.gr,M.matte,34);lath(g,[0,.012,.0405],[0,.012,1],[[.0220,0],[.0250,.001],[.0262,.0040],[.0240,.0062],[.0220,.0050]],SC.brs,M.metal,34);lath(g,[0,.012,.0445],[0,.012,1],[[0,0],[.0062,0],[.0050,.0032],[0,.0040]],vi,M.glow,16);
 // камертон
 lath(g,[0,.092,z],[0,1,z],[[.0310,0],[.0325,.003],[.0325,.014],[.0200,.022],[.0125,.030],[.0125,.056],[0,.056]],SC.brs,M.metal,30);sweep(g,t=>{const q=t*2-1,s=Math.sign(q)||1,a=Math.abs(q);if(a<.22){const h=a/.22*Math.PI/2;return[s*Math.sin(h)*.0290,.146+(1-Math.cos(h))*.0290,z]}return[s*.0290,lerp(.175,.372,(a-.22)/.78),z]},t=>.0072,t=>.0125,{n:80,k:16,e:()=>5,up:[0,0,1],col:t=>[...mul(hex('#d8dde4'),.92),M.metal],mt:M.metal});
 for(const s of[-1,1]){for(let i=0;i<9;i++)lath(g,[s*.0290,.196+i*.0072,z],[s*.0290,1,z],[[.0118,0],[.0172,.0010],[.0172,.0046],[.0118,.0058]],i%3===1?vi:SC.cop,i%3===1?M.glow:M.metal,20);lath(g,[s*.0290,.368,z],[s*.0290,1,z],[[.0080,0],[.0125,.003],[.0125,.010],[.0060,.020],[0,.021]],vi,M.glow,18);hose(g,[[s*.030,.085,.030],[s*.044,.120,.034],[s*.046,.160,.026],[s*.034,.194,.018]],.0042,SC.blk)}
 sideGrip(g,.108,z,.0350,hex('#5a3a8a'));hose(g,[[.018,-.096,-.004],[.026,-.130,-.014],[.042,-.175,-.030],[.090,-.210,-.090],[.16,-.23,-.20]],.0085,hex('#4a2f78'));decal(g,[-.0374,.034,.012],[-1,0,0],[0,-1,0],.058,.0086,'brand');decal(g,[.0374,.034,.012],[1,0,0],[0,1,0],.058,.0086,'brand');decal(g,[0,-.046,.0444],[0,0,1],[1,0,0],.044,.0200,'scr',M.scr);decal(g,[0,.066,.0444],[0,0,1],[1,0,0],.046,.0070,'k58');return g}
// ── охлаждающий костюм: жилет с трубками и баком ──
function suitGeo(){const g=new Geo(),w=hex('#cfd6da'),b=hex('#2f8fc0'),d=hex('#2a2f36');const tor=(x,y,z)=>{const t=clamp((y+.42)/.84),W=lerp(.27,.345,sstep(.1,.85,t)),D_=lerp(.165,.200,t);let v=(Math.hypot(x/W,z/D_)-1)*.17;v=Math.max(v,Math.abs(y)-.42);v=Math.max(v,-(Math.hypot(x*.95,(y-.47)*1.1,z)-.17));for(const s of[-1,1])v=Math.max(v,-(Math.hypot((y-.20)*.80,z*.95)-.135)-Math.max(0,.205-s*x)*4);return Math.max(v,-((Math.hypot(x/(W-.035),z/(D_-.035))-1)*.17))};
 sld(g,tor,[-.38,-.44,-.24],[.38,.44,.24],.020,p=>[...mul(w,.84+.24*vn(p[0]*16,p[1]*16,p[2]*16)),M.cloth],M.cloth);
 const sf=(a,y)=>{const u=[Math.sin(a),0,Math.cos(a)];let r=.5;for(let i=0;i<60;i++){const v=tor(u[0]*r,y,u[2]*r);if(v<.002)break;r-=Math.max(.002,v*.7)}return[u[0]*(r+.008),y,u[2]*(r+.008)]};
 for(let k=0;k<4;k++)for(const s of[-1,1])hose(g,[...Array(7)].map((_,i)=>sf(s*(.14+k*.20),-.34+i*.095)),.0115,k%2?b:mul(b,1.35),M.plastic);for(const y of[-.36,-.02])hose(g,[...Array(9)].map((_,i)=>sf(-1.25+i*.3125,y)),.020,d,M.cloth);g.box(0,.03,.205,.012,.70,.012,d,M.metal);
 sld(g,(x,y,z)=>chb(x,y+.13,z-.215,.085,.065,.024,.014),[-.09,-.20,.185],[.09,-.06,.245],.010,d,M.plastic);decal(g,[0,-.13,.2405],[0,0,1],[1,0,0],.13,.060,'scr',M.scr);decal(g,[-.135,.17,.170],[-.35,.1,1],[1,0,.2],.13,.020,'brand');
 for(const s of[-1,1]){lath(g,[s*.105,-.30,-.245],[s*.105,1,-.245],[[0,0],[.050,.004],[.075,.03],[.075,.42],[.050,.46],[.022,.47],[.022,.50],[0,.50]],s<0?b:w,M.paint,28);for(const y of[-.20,.04])lath(g,[s*.105,y,-.245],[s*.105,1,-.245],[[.0755,0],[.0795,.002],[.0795,.022],[.0755,.024]],SC.steel,M.metal,28);hose(g,[[s*.105,.20,-.245],[s*.15,.33,-.20],[s*.20,.36,-.05],[s*.19,.27,.10],sf(s*.62,.17)],.013,SC.blk)}return g}

// модели второй главы собираются, когда впервые попал в карьер
function needCh2(){if(ME.items2)return;keep1();const G=itemGeos2(),mk=(g,n=2)=>{const m=mesh(g,n,1);m.bb=bbox(g);return m};ME.items2=G.map((g,i)=>mesh(g,i?420:500));ME.sOre2=G.map(g=>mk(g,60));TH.ore2=ME.sOre2.map((m,i)=>SNAP(m,mmm(mRx(.3),mRy(.6)),[.34,.62,.62,.50,.30,.42,.50,.34,.42,.20,.45][i]));
 [wdgGeo,hydGeo,thrGeo,sawGeo,resGeo].forEach((f,i)=>ME.tools[10+i]=toolMesh(f(),10+i));ME.wedge=mesh(wedgeGeo(),3);{const g=new Geo();g.cyl([0,0,0],[0,1,0],.55,1,12,[.78,.92,1],M.plastic,false);ME.jet=mesh(g,2)}ME.pul=mk(pulGeo(),2);{const g=new Geo();g.cyl([0,0,0],[0,1,0],1,1,8,hex('#c4cad0'),M.metal,false);ME.wire=mesh(g,6)}
 const S_=ME.sGear;S_.wdg=mk(wdgSet());S_.hyd=ME.tools[11];S_.thr=ME.tools[12];S_.saw=ME.tools[13];S_.res=ME.tools[14];S_.suit=mk(suitGeo());const pw=mmm(mRy(-.75),mRx(.5),mRz(-1.0),mS(1.45));for(const k of['hyd','thr','saw','res'])TH.gear[k]=SNAP(S_[k],pw);TH.gear.wdg=SNAP(S_.wdg,mmm(mRx(.1),mRy(.35)));TH.gear.suit=SNAP(S_.suit,mmm(mRx(.10),mRy(.45)))}
