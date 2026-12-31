// ───────── мир по кускам: рядом с игроком и только там, куда ведёт проход ─────────
// RC: 1 — в кусок ведёт воздух от камеры, 2 — его сосед (стенки), 0 — туда не заглянуть. AIR: с каких сторон кусок открыт
const NCH=CX*CY*CZ,RC=new Uint8Array(NCH),AIR=new Uint8Array(NCH),RL=[],RQ=new Int32Array(NCH),RD=new Uint8Array(NCH),FARC=44;
const STR={on:1,px:.003,ver:0,key:-9,kv:-1,sky:true,last:null,un:0,hz:new Float32Array(24).fill(-9),hon:false,ht:0,hp:[0,0,0],hv:-1,pl:null,cam:null,tri:0};
function airOf(c){let a=AIR[c];if(a)return a;a=64;const x0=c%CX*CH,z0=(c/CX|0)%CZ*CH,y0=(c/(CX*CZ)|0)*CH,e=CH-1,XY=NX*NZ;let o=fi(x0,y0,z0);
 for(let u=0;u<CH;u++)for(let v=0;v<CH;v++){if(F[o+NX*u+XY*v]<=0)a|=129;if(F[o+e+NX*u+XY*v]<=0)a|=130;if(F[o+u+XY*v]<=0)a|=132;if(F[o+u+NX*e+XY*v]<=0)a|=136;if(F[o+u+NX*v]<=0)a|=144;if(F[o+u+NX*v+XY*e]<=0)a|=160}
 if(!(a&128))for(let y=1;y<e&&!(a&128);y++)for(let z=1;z<e;z++){const q=o+NX*z+XY*y;for(let x=1;x<e;x++)if(F[q+x]<=0){a|=128;break}}
 return AIR[c]=a}
const chOf=p=>{const x=Math.floor((p[0]-OX)/4),y=Math.floor((p[1]-OY)/4),z=Math.floor((p[2]-OZ)/4);return x<0||y<0||z<0||x>=CX||y>=CY||z>=CZ?-1:ckey(x,y,z)};
const chC=c=>[OX+(c%CX+.5)*4,OY+((c/(CX*CZ)|0)+.5)*4,OZ+((c/CX|0)%CZ+.5)*4];
// виден ли кусок, в котором лежит точка
const rch=p=>{if(!STR.on)return true;const c=chOf(p);return c<0||RC[c]>0};
// обход по воздуху от камеры, как вода по трубам
function reach(cam){const c0=chOf(cam);if(c0===STR.key&&STR.ver===STR.kv&&c0>=0)return;const far0=c0<0?`${cam[0]>>3},${cam[1]>>3},${cam[2]>>3}`:c0;if(far0===STR.key&&STR.ver===STR.kv)return;STR.key=far0;STR.kv=STR.ver;RC.fill(0);RL.length=0;STR.sky=false;let h=0,t=0;const o=c0<0?cam:chC(c0),near=c=>{if(c>=(CY-2)*CX*CZ)return true;const p=chC(c);return (p[0]-o[0])**2+(p[1]-o[1])**2+(p[2]-o[2])**2<(FARC+4)**2};
 const put=(c,d)=>{if(RC[c]||d>22||!(airOf(c)&128)||!near(c))return;RC[c]=1;RQ[t]=c;RD[t++]=d},sky=d=>{if(STR.sky)return;STR.sky=true;for(let q=(CY-1)*CX*CZ;q<NCH;q++)put(q,d+1)};
 if(c0<0)sky(0);else{RC[c0]=1;RQ[t]=c0;RD[t++]=0}
 while(h<t){const c=RQ[h],d=RD[h++]+1,a=airOf(c),x=c%CX,z=(c/CX|0)%CZ,y=c/(CX*CZ)|0;if(a&1&&x&&airOf(c-1)&2)put(c-1,d);if(a&2&&x<CX-1&&airOf(c+1)&1)put(c+1,d);if(a&4&&z&&airOf(c-CX)&8)put(c-CX,d);if(a&8&&z<CZ-1&&airOf(c+CX)&4)put(c+CX,d);if(a&16&&y&&airOf(c-CX*CZ)&32)put(c-CX*CZ,d);if(a&32){if(y===CY-1)sky(d);else if(airOf(c+CX*CZ)&16)put(c+CX*CZ,d)}}
 for(let i=0;i<t;i++)RL.push(RQ[i]);for(let i=0;i<t;i++){const c=RQ[i],x=c%CX,z=(c/CX|0)%CZ,y=c/(CX*CZ)|0;for(let j=y?-1:0;j<=(y<CY-1?1:0);j++)for(let k=z?-1:0;k<=(z<CZ-1?1:0);k++)for(let i=x?-1:0;i<=(x<CX-1?1:0);i++){const q=c+i+CX*(k+CZ*j);if(!RC[q]){RC[q]=2;RL.push(q)}}}}
// строит сетки: после прыжка камеры сразу всё ближнее, на ходу понемногу, чтобы кадр не дёргался
function stream(cam,cut,all){reach(cam);const L=STR.last,jump=cut||!L||len(sub(L,cam))>6;STR.last=cam.slice();if(!dirty.size)return;const W=[],t=performance.now();for(const c of RL)if(dirty.has(c)){const d=len(sub(chC(c),cam));if(d<FARC+4||c>=(CY-2)*CX*CZ)W.push([d,c])}
 if(W.length){W.sort((a,b)=>a[0]-b[0]);for(const[d,c]of W){if(!all&&!(jump&&(d<26||cut))&&!(d<9)&&performance.now()-t>4)return;meshChunk(c);dirty.delete(c)}}
 // в роликах камера прыгает по всему миру: пока идёт один кадр, места для следующих строятся заранее
 if(mode==='trailer'&&!all&&!jump)for(const c of dirty){if(performance.now()-t>4)return;meshChunk(c);dirty.delete(c)}}
// далёкие куски выгружаются из видеопамяти и построятся заново, когда к ним подойдут
function unload(cam,dt){STR.un-=dt;if(STR.un>0||!STR.on||mode==='trailer')return;STR.un=1.5;let n=0;for(let c=0;c<NCH&&n<40;c++){const k=chunks[c];if(!k||RC[c]||len(sub(k.c,cam))<FARC+14)continue;gl.deleteBuffer(k.vb);gl.deleteBuffer(k.ib);gl.deleteVertexArray(k.va);chunks[c]=null;dirty.add(c);n++}}
// новый мир: старые сетки долой, строится только место, где стоит игрок, и двор под меню
function freshWorld(){for(let c=0;c<NCH;c++){const k=chunks[c];if(k){gl.deleteBuffer(k.vb);gl.deleteBuffer(k.ib);gl.deleteVertexArray(k.va);chunks[c]=null}dirty.add(c)}AIR.fill(0);STR.ver++;STR.last=null;stream([9.5,2.5,-9.5],1,1);stream([S.pos[0],S.pos[1]+1.5,S.pos[2]],1,1);STR.last=null}
// ── край ямы: ниже какого угла по каждому направлению неба не видно ──
const HZT=[.06,.15,.3,.5,.75,1.1,1.6,2.4,4,8];
function horizon(cam,depth,dt,cut){if(!STR.on||depth<1.2||!STR.sky){STR.hon=false;return}STR.ht-=dt;if(STR.hon&&!cut&&STR.ht>0&&STR.hv===STR.ver&&len(sub(cam,STR.hp))<.3)return;STR.hon=true;STR.ht=.4;STR.hp=cam.slice();STR.hv=STR.ver;
 for(let a=0;a<24;a++){const cx=Math.cos(a/24*TAU),cz=Math.sin(a/24*TAU);let r=99;for(let q=0;q<HZT.length;q++){const t=HZT[q];let ok=0;for(let s=.35;s<60;s+=.28+s*.03){const x=cam[0]+cx*s,y=cam[1]+t*s,z=cam[2]+cz*s;if(y>H(x,z)+.2){ok=1;break}if(D(x,y,z)>.05)break}if(ok){r=q?HZT[q-1]:-9;break}}STR.hz[a]=r}}
// может ли из ямы быть видно то, что стоит на земле: центр, радиус по земле, верхушка
function hz(x,z,r,top){if(!STR.hon)return true;const c=STR.cam,dx=x-c[0],dz=z-c[2],d=Math.hypot(dx,dz);if(d<r+2)return true;const t=(top-c[1])/(d-r);if(t<0)return true;const a=Math.atan2(dz,dx)/TAU*24,w=Math.ceil(Math.asin(Math.min(1,r/d))/TAU*24)+1;for(let k=-w;k<=w;k++)if(STR.hz[((Math.round(a)+k)%24+24)%24]<=t)return true;return false}
// ── большие модели режутся на части, наборы (трава, лес) на клетки ──
function split(g,s){const B=new Map(),n=g.i.length;for(let i=0;i<n;i+=3){let x=0,y=0,z=0;for(let k=0;k<3;k++){const o=g.i[i+k]*12;x+=g.v[o];y+=g.v[o+1];z+=g.v[o+2]}const k=`${Math.floor(x/3/s)},${Math.floor(y/3/s)},${Math.floor(z/3/s)}`;let b=B.get(k);if(!b)B.set(k,b=[]);b.push(i)}
 return[...B.values()].map(T=>{const m=new Map(),q={v:[],i:[],n:0};for(const t of T)for(let k=0;k<3;k++){const o=g.i[t+k];let j=m.get(o);if(j===undefined){j=q.n++;m.set(o,j);for(let e=0;e<12;e++)q.v.push(g.v[o*12+e])}q.i.push(j)}return mesh(q)})}
function cellify(m,s,ref){const n=m.n;m.cells=null;if(!n)return;const d=m.d,I=[...Array(n).keys()],K=I.map(i=>{const x=Math.floor(d[i*16+12]/s),z=Math.floor(d[i*16+14]/s);return z*1000+(z&1?-x:x)});I.sort((a,b)=>K[a]-K[b]||a-b);const c=d.slice(0,n*16),P_=new Int32Array(n);m.cells=[];let cur=null,lk=null;
 I.forEach((i,j)=>{P_[i]=j;d.set(c.subarray(i*16,i*16+16),j*16);const x=c[i*16+12],y=c[i*16+13],z=c[i*16+14],e=Math.hypot(c[i*16],c[i*16+1],c[i*16+2]),r=m.bs[3]*e,t=y+m.bb[4]*Math.hypot(c[i*16+4],c[i*16+5],c[i*16+6]);if(K[i]!==lk){lk=K[i];m.cells.push(cur={o:j,n:0,a:[1e9,1e9,1e9],b:[-1e9,-1e9,-1e9]})}cur.n++;[x-r,y-r,z-r].forEach((q,k)=>cur.a[k]=Math.min(cur.a[k],q));[x+r,Math.max(t,y),z+r].forEach((q,k)=>cur.b[k]=Math.max(cur.b[k],q))});
 for(const q of m.cells){q.c=q.a.map((v,k)=>(v+q.b[k])/2);q.r=Math.hypot(...q.b.map((v,k)=>(v-q.a[k])/2));q.h=Math.hypot(q.b[0]-q.a[0],q.b[2]-q.a[2])/2}
 if(ref)for(const q of ref)if(q[2]===m)q[3]=P_[q[3]];m.dirty=true}
// какая версия модели нужна: e — сколько метров занимает точка экрана на этом расстоянии
const lvOf=(m,e)=>{if(!STR.on||!m.L)return 0;let k=0;while(k+1<m.L.length&&m.L[k+1][2]<=e)k++;return k};
// метров в точке экрана на расстоянии d
const ptM=d=>Math.max(d,.05)*STR.px;
const instAt=(m,o)=>{for(let i=0;i<4;i++)gl.vertexAttribPointer(5+i,4,gl.FLOAT,false,64,i*16+o*64)};
// клетки, которые видны. sh — для теней: всё, что попадает в карту тени
function drawCells(m,far,sh){if(!STR.on||!m.cells)return draw(m);if(!m.n)return;const R=[];let e=null;for(const c of m.cells){let n=c.n,lv=0;if(sh){if(Math.hypot(c.c[0],c.c[2])-c.h>58)continue;lv=lvOf(m,.06)}else{const d=Math.hypot(c.c[0]-STR.cam[0],c.c[2]-STR.cam[2])-c.h;if(d>far||!vis(STR.pl,c.c,c.r)||!hz(c.c[0],c.c[2],c.h,c.b[1]))continue;lv=lvOf(m,ptM(d)*1.2)}if(e&&e[0]+e[1]===c.o&&e[2]===lv)e[1]+=n;else R.push(e=[c.o,n,lv])}
 if(!R.length)return;gl.bindVertexArray(m.va);gl.bindBuffer(gl.ARRAY_BUFFER,m.nb);if(m.dirty){gl.bufferSubData(gl.ARRAY_BUFFER,0,m.d,0,m.n*16);m.dirty=false}for(const[o,n,k]of R){const l=m.L[k];instAt(m,o);gl.drawElementsInstanced(gl.TRIANGLES,l[1],m.t,l[0],n)}instAt(m,0)}
// видна ли модель хоть одним экземпляром
function seenM(m){m.lv=0;if(!m.n)return false;if(!STR.on||!m.bs||m.n>24)return true;const d=m.d,[x,y,z,r]=m.bs,c=STR.cam,many=m.L.length>1;let ok=false,e=1e9;for(let i=0,o=0;i<m.n;i++,o+=16){const s=Math.max(Math.hypot(d[o],d[o+1],d[o+2]),Math.hypot(d[o+4],d[o+5],d[o+6]),Math.hypot(d[o+8],d[o+9],d[o+10])),R=r*s+.4,X=d[o]*x+d[o+4]*y+d[o+8]*z+d[o+12],Y=d[o+1]*x+d[o+5]*y+d[o+9]*z+d[o+13],Z=d[o+2]*x+d[o+6]*y+d[o+10]*z+d[o+14];if(!vis(STR.pl,[X,Y,Z],R))continue;if(m.ug?!boxR(m.bb):Y>-2.5&&!hz(X,Z,R,Y+R))continue;ok=true;if(!many)return true;e=Math.min(e,ptM(Math.hypot(X-c[0],Y-c[1],Z-c[2])-R)/s)}if(ok)m.lv=lvOf(m,e*1.2);return ok}
const drawV=m=>{if(m.cells)drawCells(m,m===ME.grass?44:400);else if(seenM(m)){draw(m);m.lv=0}};
// ведёт ли проход хоть в один кусок, который задевает эта часть крепи
function boxR(b){const f=(v,o,n)=>Math.max(0,Math.min(n-1,Math.floor((v-o)/4)));for(let y=f(b[1],OY,CY);y<=f(b[4],OY,CY);y++)for(let z=f(b[2],OZ,CZ);z<=f(b[5],OZ,CZ);z++)for(let x=f(b[0],OX,CX);x<=f(b[3],OX,CX);x++)if(RC[ckey(x,y,z)])return true;return false}
