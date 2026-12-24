const NS='http://www.w3.org/2000/svg';
const E=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,u)=>a+(b-a)*u,eo=u=>1-Math.pow(1-cl(u),3),eb=u=>{u=cl(u);const c=1.70158;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)};
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const svg=document.getElementById('s'),defs=E('defs',{},svg);
let gid=0;
function grad(stops,x2=0,y2=1){const id='g'+gid++;const g=E('linearGradient',{id,x1:0,y1:0,x2,y2},defs);stops.forEach((s,i)=>E('stop',{offset:i/(stops.length-1),'stop-color':s},g));return`url(#${id})`}
function rgrad(c,o=.9){const id='r'+gid++;const g=E('radialGradient',{id},defs);E('stop',{offset:0,'stop-color':c,'stop-opacity':o},g);E('stop',{offset:1,'stop-color':c,'stop-opacity':0},g);return`url(#${id})`}
const T=(g,s,x,y,sz,o={})=>{const t=E('text',{x,y,'font-size':sz,'font-family':'TE,sans-serif','font-weight':o.w||700,fill:o.f||'#fff','text-anchor':'middle',stroke:o.s||'#000','stroke-width':o.sw??sz/14,'paint-order':'stroke','stroke-linejoin':'round'},g);t.textContent=s;return t};
const FUR='#e8772e',FURD='#b4501a',FACE='#f3b886',GOLD='#f4c542',GOLDD='#a97a12',RED='#c4301f';
const tr=(e,x,y,r=0,s=1)=>e.setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${s})`);
// ---------- Hanuman ----------
function hanuman(p,o={}){
 const root=E('g',{},p),body=E('g',{},root);
 const tail=E('path',{fill:'none',stroke:FURD,'stroke-width':30,'stroke-linecap':'round'},body);
 const tail2=E('path',{fill:'none',stroke:FUR,'stroke-width':22,'stroke-linecap':'round'},body);
 const legs=[-1,1].map(s=>{const l=E('g',{},body);E('rect',{x:-24,y:20,width:48,height:150,rx:24,fill:FUR,stroke:FURD,'stroke-width':4},l);E('ellipse',{cx:s*4,cy:178,rx:36,ry:16,fill:FURD},l);tr(l,s*36,0);return l});
 E('path',{d:'M-84 -34 L84 -34 L96 60 Q60 110 0 80 Q-60 110 -96 60 Z',fill:RED,stroke:'#7a1a10','stroke-width':4},body);
 E('rect',{x:-86,y:-44,width:172,height:22,rx:10,fill:GOLD,stroke:GOLDD,'stroke-width':3},body);
 const torso=E('ellipse',{cx:0,cy:-110,rx:84,ry:100,fill:FUR,stroke:FURD,'stroke-width':4},body);
 E('ellipse',{cx:0,cy:-120,rx:56,ry:78,fill:'#f6a35f',opacity:.8},body);
 E('path',{d:'M-70 -190 Q0 -140 70 -190',fill:'none',stroke:GOLD,'stroke-width':9,'stroke-linecap':'round'},body);
 E('circle',{cx:0,cy:-150,r:12,fill:'#d4163c',stroke:GOLD,'stroke-width':4},body);
 function arm(s){const sh=E('g',{},body),up=E('g',{},sh),lo=E('g',{},up);
  E('rect',{x:-19,y:-8,width:38,height:100,rx:19,fill:FUR,stroke:FURD,'stroke-width':4},up);E('rect',{x:-21,y:58,width:42,height:12,rx:5,fill:GOLD,stroke:GOLDD,'stroke-width':2},up);
  tr(lo,0,86);E('rect',{x:-17,y:-6,width:34,height:92,rx:17,fill:FUR,stroke:FURD,'stroke-width':4},lo);E('rect',{x:-19,y:50,width:38,height:11,rx:5,fill:GOLD,stroke:GOLDD,'stroke-width':2},lo);
  const hand=E('g',{},lo);tr(hand,0,92);E('circle',{r:23,fill:FACE,stroke:FURD,'stroke-width':3},hand);return{sh,up,lo,hand,s}}
 const aL=arm(-1),aR=arm(1);tr(aL.sh,-80,-170);tr(aR.sh,80,-170);
 const head=E('g',{},body);
 [-1,1].forEach(s=>{E('ellipse',{cx:s*74,cy:-8,rx:30,ry:40,fill:FUR,stroke:FURD,'stroke-width':4,transform:`rotate(${s*-12} ${s*74} -8)`},head);E('ellipse',{cx:s*74,cy:-8,rx:15,ry:26,fill:'#f19d94'},head)});
 E('circle',{cy:0,r:76,fill:FUR,stroke:FURD,'stroke-width':4},head);
 E('path',{d:'M-52 -10 Q-58 -52 -22 -52 Q0 -40 22 -52 Q58 -52 52 -10 Q50 50 0 62 Q-50 50 -52 -10Z',fill:FACE},head);
 E('ellipse',{cx:0,cy:30,rx:34,ry:26,fill:'#f8cfa6'},head);
 const eyes=[-1,1].map(s=>{const e=E('g',{},head);tr(e,s*26,-12);E('ellipse',{rx:15,ry:11,fill:'#fff',stroke:'#3a2410','stroke-width':2},e);E('circle',{r:7.5,fill:'#c27a10'},e);E('circle',{r:3.5,fill:'#111'},e);E('circle',{cx:2,cy:-3,r:2,fill:'#fff'},e);E('path',{d:'M-18 -18 Q0 -26 18 -16',fill:'none',stroke:FURD,'stroke-width':5,'stroke-linecap':'round'},e);return e});
 E('ellipse',{cx:0,cy:14,rx:8,ry:5,fill:'#9a4a3a'},head);
 const mouth=E('path',{fill:'#8a2a2a',stroke:'#5a1818','stroke-width':3,'stroke-linecap':'round'},head);
 E('rect',{x:-3,y:-76,width:6,height:30,rx:3,fill:RED},head);
 E('path',{d:'M-62 -52 L-52 -128 L-26 -96 L0 -142 L26 -96 L52 -128 L62 -52 Z',fill:GOLD,stroke:GOLDD,'stroke-width':4},head);E('circle',{cy:-90,r:9,fill:'#d4163c'},head);E('circle',{cx:-30,cy:-74,r:5,fill:'#3aa0d6'},head);E('circle',{cx:30,cy:-74,r:5,fill:'#3aa0d6'},head);
 tr(head,0,-292);
 const H={root,body,head,eyes,aL,aR,legs,tail,tail2,mouth,
  set(q={}){const t=q.t||0,bob=Math.sin(t*3)*4;
   tr(root,q.x??0,(q.y??0)+bob,q.r||0,q.s??1);
   const ar=(a,v)=>{a.sh.setAttribute('transform',`translate(${a.s*80} -170)`);a.up.setAttribute('transform',`rotate(${v[0]})`);a.lo.setAttribute('transform',`translate(0 86) rotate(${v[1]})`)};
   ar(aL,q.aL||[8,-6]);ar(aR,q.aR||[-8,6]);
   const lg=q.legs||[0,0];legs.forEach((l,i)=>l.setAttribute('transform',`translate(${(i?1:-1)*36} 0) rotate(${lg[i]})`));
   const sw=Math.sin(t*2.6)*26;const d=`M40 -10 C${150+sw} 30 ${230+sw} -150 ${160+sw} -300 C${130+sw} -370 ${200+sw} -420 ${250+sw} -370`;tail.setAttribute('d',d);tail2.setAttribute('d',d);
   head.setAttribute('transform',`translate(0 -292) rotate(${q.hr||0})`);
   H.eyeBl((t%3.2)>3.05?.1:1);
   const m=q.mouth||0;mouth.setAttribute('d',m?`M-18 36 Q0 ${36+m*22} 18 36 Q0 ${40+m*8} -18 36Z`:'M-16 36 Q0 46 16 36');}};
 eyes.forEach((e,i)=>e.setAttribute('transform',`translate(${(i?1:-1)*26} -12)`));
 H.eyeBl=(bl)=>eyes.forEach((e,i)=>e.setAttribute('transform',`translate(${(i?1:-1)*26} -12) scale(1 ${bl})`));
 return H}
function gada(h,hand){const g=E('g',{},hand);E('rect',{x:-6,y:-130,width:12,height:160,rx:5,fill:'#7a4a22'},g);E('circle',{cy:-150,r:46,fill:GOLD,stroke:GOLDD,'stroke-width':5},g);E('circle',{cy:-150,r:20,fill:'#fbe28a'},g);for(let i=0;i<8;i++){const a=i/8*6.28;E('circle',{cx:Math.cos(a)*40,cy:-150+Math.sin(a)*40,r:6,fill:GOLDD},g)}return g}
// ---------- primitives ----------
function sky(g,c,h=1500){E('rect',{width:1080,height:1920,fill:grad(c)},g)}
function stars(g,n=40,seed=1){const s=[];for(let i=0;i<n;i++)s.push(E('circle',{cx:rnd(i+seed)*1080,cy:rnd(i+seed*7)*900,r:1.5+rnd(i+3)*2.5,fill:'#fff'},g));return l=>s.forEach((e,i)=>e.setAttribute('opacity',.35+.65*Math.abs(Math.sin(l*1.5+i))))}
function sun(g,x,y,r,c='#ffd25a'){E('circle',{cx:x,cy:y,r:r*2.4,fill:rgrad(c,.55)},g);const s=E('circle',{cx:x,cy:y,r,fill:c},g);return s}
function ridge(g,y,c,amp=90,seed=1,fq=.012){let d=`M0 1920 L0 ${y}`;for(let x=0;x<=1080;x+=20)d+=` L${x} ${y-amp*(0.5+0.5*Math.sin(x*fq+seed)*Math.cos(x*fq*2.3+seed*2))-amp*.4*rnd(x+seed)}`;d+=' L1080 1920Z';return E('path',{d,fill:c},g)}
function waves(g,y,c,n=6){const w=[];for(let i=0;i<n;i++)w.push(E('path',{fill:c,opacity:.9-i*.1},g));return l=>w.forEach((e,i)=>{let d=`M-40 1920 L-40 ${y+i*46}`;for(let x=-40;x<=1120;x+=30)d+=` L${x} ${y+i*46+Math.sin(x*.012+l*(1.4+i*.2)+i)*(12+i*2)}`;d+=' L1120 1920Z';e.setAttribute('d',d)})}
function cloud(g,x,y,s=1,c='#fff',o=.85){const k=E('g',{opacity:o},g);[[0,0,60],[60,-20,70],[130,0,60],[65,16,60]].forEach(([a,b,r])=>E('ellipse',{cx:a,cy:b,rx:r,ry:r*.6,fill:c},k));tr(k,x,y,0,s);return k}
function sparks(g,n,c='#ffd25a',w=1080,h=1000,y0=500){const s=[];for(let i=0;i<n;i++)s.push(E('circle',{r:3+rnd(i)*5,fill:c},g));return l=>s.forEach((e,i)=>{const u=((l*(.12+rnd(i+9)*.2)+rnd(i))%1);e.setAttribute('cx',rnd(i+2)*w+Math.sin(l+i)*30);e.setAttribute('cy',y0+h-u*h);e.setAttribute('opacity',Math.sin(u*3.14))})}
function tree(g,x,y,s=1,c='#2c6a34'){const k=E('g',{},g);E('rect',{x:-16,y:-220,width:32,height:230,fill:'#5a3a22'},k);[[0,-260,130],[-90,-200,90],[90,-200,90]].forEach(([a,b,r])=>E('circle',{cx:a,cy:b,r,fill:c},k));tr(k,x,y,0,s);return k}
function temple(g,x,y,s,c='#c9a24a'){const k=E('g',{},g);E('rect',{x:-110,y:-120,width:220,height:120,fill:c});[[-110,-120,110,110,0],[0,0,0,0,0]];let d='M-110 -120 L-80 -200 L-50 -250 L-20 -300 L0 -350 L20 -300 L50 -250 L80 -200 L110 -120Z';E('path',{d,fill:c,stroke:'#7a5a1a','stroke-width':3},k);E('rect',{x:-110,y:-120,width:220,height:120,fill:c,stroke:'#7a5a1a','stroke-width':3},k);E('rect',{x:-24,y:-90,width:48,height:90,fill:'#4a2a10'},k);E('path',{d:'M0 -350 L0 -390',stroke:'#7a5a1a','stroke-width':5},k);tr(k,x,y,0,s);return k}
function fireBlob(g,n=10){const f=[];for(let i=0;i<n;i++)f.push(E('path',{d:'M0 0 C-30 -30 -26 -70 0 -110 C26 -70 30 -30 0 0Z',fill:i%2?'#ffb02e':'#ff5a1f',opacity:.9},g));return(l,cx,cy,w)=>f.forEach((e,i)=>{const k=1+.25*Math.sin(l*8+i*2);const sx=(1.1+rnd(i)*.7)*k,sy=k*(1+rnd(i+4)*.8);e.setAttribute('transform',`translate(${cx+(i/(n-1)-.5)*w} ${cy}) scale(${sx} ${sy})`)})}
// ---------- scenes ----------
const NAMES=D.names,N=NAMES.length;
const SC=[];
function scene(fn){const g=E('g',{display:'none'},svg);const u=fn(g);SC.push({g,u})}
const HY=1170; // hips baseline
// 0 hook
scene(g=>{sky(g,['#0b0620','#2a0f3a','#6a1f2a']);const st=stars(g,60,5);E('circle',{cx:540,cy:1000,r:440,fill:rgrad('#ff8a2a',.55)},g);const h=hanuman(g);const mt=ridge(g,1500,'#1a0a18',120,3);
 return l=>{st(l);const k=eb(l/.8);h.set({x:540,y:HY+10,s:1.4*(.8+.2*k),t:l,aR:[-150+Math.sin(l*3)*5,-60],aL:[10,-6],legs:[-2,2],mouth:l>1.2?.6:0})}});
// 1 hanuman
scene(g=>{sky(g,['#2a1a5a','#c25a3a','#ffb86a']);const su=sun(g,540,760,150,'#ffe08a');cloud(g,120,500,1.3);cloud(g,720,420,1);ridge(g,1500,'#3a1a2a',100,2);const sp=sparks(g,16);const h=hanuman(g);const gd=gada(h,h.aR.hand);
 return l=>{sp(l);su.setAttribute('r',150+8*Math.sin(l*2));h.set({x:540,y:HY,s:1.4,t:l,aR:[-30,-30],aL:[22,-40],hr:Math.sin(l*2)*3})}});
// 2 anjaneya: mother's blessing
scene(g=>{sky(g,['#120f3a','#33295f','#6a5a9a']);const st=stars(g,50,2);E('circle',{cx:820,cy:620,r:90,fill:'#f4efd8'},g);E('circle',{cx:850,cy:600,r:84,fill:'#33295f'},g);ridge(g,1420,'#1a1440',130,4);ridge(g,1520,'#0c0a28',90,6);const h=hanuman(g);
 const m=E('g',{},g);E('path',{d:'M-90 0 Q-100 -140 -50 -240 Q0 -300 50 -240 Q100 -140 90 0Z',fill:'#d6407a'},m);E('circle',{cy:-300,r:52,fill:'#e8b890'},m);E('path',{d:'M-56 -310 Q0 -380 56 -310 Q40 -330 0 -332 Q-40 -330 -56 -310Z',fill:'#241020'},m);E('circle',{cx:0,cy:-330,r:7,fill:GOLD},m);E('rect',{x:-30,y:-210,width:60,height:90,rx:20,fill:'#f2d27a',opacity:.0},m);
 const hl=E('circle',{r:210,fill:rgrad('#ffdca0',.6)},g);
 return l=>{st(l);tr(m,250,1480,0,1.5);hl.setAttribute('cx',540);hl.setAttribute('cy',1000);h.set({x:700,y:1360,s:.95,t:l,aL:[40,-80],aR:[-30,-90],hr:-6})}});
// 3 vayuputra: wind
scene(g=>{sky(g,['#0a4a7a','#3aa0d0','#cfeeff']);const cs=[cloud(g,0,480,1.6),cloud(g,0,800,1.2),cloud(g,0,1400,1.8),cloud(g,0,1650,1.1)];const sw=[];for(let i=0;i<9;i++)sw.push(E('path',{fill:'none',stroke:'#fff','stroke-width':6,'stroke-linecap':'round',opacity:.7},g));const h=hanuman(g);
 return l=>{cs.forEach((c,i)=>tr(c,((l*(160+i*60)+i*400)%1500)*-1+1200,[480,800,1400,1650][i],0,[1.6,1.2,1.8,1.1][i]));sw.forEach((e,i)=>{const y=500+i*130,x=((l*500*(1+rnd(i))+i*200)%1500)*-1+1200;e.setAttribute('d',`M${x} ${y} q 90 -40 180 0 t 160 0 q 40 -30 80 0`)});h.set({x:540,y:1150+Math.sin(l*2)*18,s:1.3,t:l,r:-14,aR:[-170,-10],aL:[30,-20],legs:[18,-24]})}});
// 4 mahabala
scene(g=>{sky(g,['#3a0f0f','#8a2a1a','#e8883a']);ridge(g,1480,'#2a0e0a',120,1);const dust=sparks(g,20,'#f0c890',1080,500,1100);const h=hanuman(g);const rk=E('g',{},g);E('path',{d:'M-190 40 L-210 -80 L-120 -170 L40 -190 L170 -120 L210 -10 L140 70Z',fill:'#6a5a50',stroke:'#2a1e18','stroke-width':6},rk);E('path',{d:'M-100 -80 L20 -120 M-20 20 L120 -40',stroke:'#3a2c24','stroke-width':6,fill:'none'},rk);
 return l=>{dust(l);const lift=eo(l/1.4);h.set({x:540,y:HY+30,s:1.25,t:l*.5,aL:[-160-lift*10,-20],aR:[-160-lift*10,20],legs:[-6,6],mouth:.7});tr(rk,540,790-lift*30+Math.sin(l*8)*3,Math.sin(l*8)*.8,.95)}});
// 5 ramesta
scene(g=>{sky(g,['#3a1a6a','#d86a8a','#ffd7a0']);const hl=E('circle',{cx:540,cy:960,r:420,fill:rgrad('#fff0b0',.6)},g);const lot=E('g',{},g);for(let i=0;i<8;i++){E('ellipse',{cx:0,cy:-70,rx:34,ry:80,fill:i%2?'#ff9ab8':'#ffb7cc',transform:`rotate(${-70+i*20})`},lot)}tr(lot,540,1560,0,2.4);const sp=sparks(g,26,'#ffd25a',1080,1000,600);const h=hanuman(g);const rt=T(g,'శ్రీరామ',540,0,70,{f:'#ffd25a',s:'#7a1a10'});
 return l=>{sp(l);h.set({x:540,y:HY+10,s:1.4,t:l,aL:[-125,-125],aR:[125,125],hr:Math.sin(l)*2,legs:[-14,14]});const k=1+.06*Math.sin(l*4);rt.setAttribute('x',540);rt.setAttribute('y',930);rt.setAttribute('transform',`rotate(0) scale(1)`);rt.setAttribute('font-size',70*k)}});
// 6 phalgunasakha: Arjuna's chariot flag
scene(g=>{sky(g,['#7a2a10','#e07a2a','#ffd890']);const dust=sparks(g,26,'#f6d9a0',1080,500,1200);ridge(g,1450,'#4a2a14',70,4);const fl=E('g',{},g);E('rect',{x:-8,y:-520,width:16,height:640,fill:'#6a4a22'},fl);const flag=E('path',{fill:'#c4301f',stroke:GOLDD,'stroke-width':4},fl);const hm=E('g',{},fl);const h=hanuman(hm);
 const ch=E('g',{},g);E('rect',{x:-260,y:-120,width:520,height:130,rx:20,fill:'#8a5a22',stroke:GOLDD,'stroke-width':6},ch);E('rect',{x:-240,y:-200,width:480,height:90,fill:'#a56a2a',stroke:GOLDD,'stroke-width':5},ch);const wh=[-150,150].map(x=>{const w=E('g',{},ch);E('circle',{r:100,fill:'none',stroke:GOLD,'stroke-width':14},w);for(let i=0;i<8;i++)E('line',{x1:0,y1:0,x2:Math.cos(i/8*6.28)*98,y2:Math.sin(i/8*6.28)*98,stroke:GOLD,'stroke-width':6},w);E('circle',{r:16,fill:GOLD},w);w.__x=x;return w});
 return l=>{dust(l);const bump=Math.sin(l*9)*5;tr(ch,540,1400+bump);wh.forEach(w=>tr(w,w.__x,0,l*200));tr(fl,540,1130+bump,0,1);const wv=Math.sin(l*5)*14;flag.setAttribute('d',`M8 -520 Q${130+wv} -500 260 -520 Q${230+wv} -420 270 -330 Q${140+wv} -350 8 -330Z`);hm.setAttribute('transform','translate(120 -440) scale(.4)');h.set({t:l,aR:[-60,-100],aL:[-20,-40],mouth:.5});tr(h.root,0,0,0,1)}});
// 7 pingaksha: eyes
scene(g=>{sky(g,['#06040f','#1a0a24','#3a1030']);const gl=E('circle',{cx:540,cy:980,r:520,fill:rgrad('#ffa02a',.35)},g);const h=hanuman(g);const rays=E('g',{},g);for(let i=0;i<14;i++)E('path',{d:'M0 0 L-24 -420 L24 -420Z',fill:'#ffc04a',opacity:.16,transform:`rotate(${i*360/14})`},rays);
 return l=>{rays.setAttribute('transform',`translate(540 900) rotate(${l*8})`);const z=1+.05*Math.sin(l*2);h.set({x:540,y:1590,s:2.4*z,t:l,legs:[0,0],aL:[8,-6],aR:[-8,6],mouth:0});h.eyeBl(1+.08*Math.sin(l*5))}});
// 8 amitavikrama: growing
scene(g=>{sky(g,['#1a2a6a','#4a6ad0','#c8dcff']);for(let i=0;i<3;i++)ridge(g,1500-i*60,['#7a90c8','#5a70b0','#3a5090'][i],110,i+2);const cl2=cloud(g,0,500,1.6);
 const rule=E('g',{},g);for(let i=0;i<6;i++){E('line',{x1:70,x2:110,y1:300+i*230,y2:300+i*230,stroke:'#fff','stroke-width':5},rule)}E('line',{x1:110,x2:110,y1:300,y2:1450,stroke:'#fff','stroke-width':5},rule);const h=hanuman(g);const pu=sparks(g,16,'#ffffff',1080,600,800);
 return l=>{pu(l);tr(cl2,((l*60)%1400)-200,520,0,1.6);const k=eo(l/2.6);h.set({x:540,y:1500-194*lerp(.7,1.5,k),s:lerp(.7,1.5,k),t:l,aL:[40,-10],aR:[-40,10],legs:[-4,4],mouth:.5});rule.setAttribute('opacity',.8)}});
// 9 udadhikramana: crossing ocean
scene(g=>{sky(g,['#10205a','#3a4aa0','#f0a070']);const st=stars(g,30,9);E('circle',{cx:230,cy:520,r:80,fill:'#f4efd8'},g);const lanka=ridge(g,1000,'#1a1030',50,3);const wv=waves(g,1020,'#143a78',9);const h=hanuman(g);const lk=T(g,'లంక',860,880,56,{f:'#ffd25a'});
 return l=>{st(l);wv(l);const u=eo(l/3.4);h.set({x:lerp(180,700,u),y:lerp(1020,760,Math.sin(u*3.14))-80,s:1.25,t:l,r:75-15*u,aR:[-175,-5],aL:[170,-5],legs:[20,-30]});}});
// 10 sita shoka vinashana
scene(g=>{sky(g,['#0e2a1a','#24603a','#d8c870']);const sp=sparks(g,26,'#fff3a0',1080,1000,500);tree(g,230,1560,1.8,'#1f6a38');tree(g,860,1580,1.6,'#2a7a40');const gl=E('circle',{r:190,fill:rgrad('#ffffc0',.7)},g);const si=E('g',{},g);E('path',{d:'M-60 0 Q-70 -120 -30 -190 L30 -190 Q70 -120 60 0Z',fill:'#e8c030'},si);E('circle',{cy:-225,r:40,fill:'#e8b890'},si);E('path',{d:'M-44 -232 Q0 -290 44 -232 Q40 -200 36 -180 L-36 -180 Q-40 -200 -44 -232Z',fill:'#1a0a14'},si);const ring=E('g',{},g);E('circle',{r:24,fill:'none',stroke:GOLD,'stroke-width':11},ring);E('circle',{cy:-24,r:9,fill:'#e0304a'},ring);const h=hanuman(g);g.insertBefore(gl,si);
 return l=>{sp(l);tr(si,330,1560,0,1.7);h.set({x:760,y:1450,s:.95,t:l,aR:[-60,-110],aL:[-10,-20],legs:[-6,6],hr:-6,mouth:0});const u=eo((l-.8)/1.2);const hp=h.aR.hand.getBoundingClientRect?0:0;ring.setAttribute('transform',`translate(${lerp(640,420,u)} ${lerp(1170,1190,u)-Math.sin(u*3.14)*40}) scale(${1.2})`);gl.setAttribute('cx',330);gl.setAttribute('cy',1330);gl.setAttribute('opacity',.4+.6*u)}});
// 11 lakshmana pranadata: Sanjivani
scene(g=>{sky(g,['#04060f','#0e1a3a','#233a7a']);const st=stars(g,60,11);E('circle',{cx:900,cy:380,r:70,fill:'#f4efd8'},g);ridge(g,1700,'#08101e',100,8);const mt=E('g',{},g);E('path',{d:'M-300 0 L-200 -200 L-100 -300 L0 -420 L100 -300 L200 -200 L300 0Z',fill:'#3a4a38',stroke:'#1e2a1e','stroke-width':6},mt);const herbs=[];for(let i=0;i<14;i++){const e=E('circle',{r:9,fill:'#7dffa0'},mt);e.setAttribute('cx',-200+rnd(i)*400);e.setAttribute('cy',-300+rnd(i+3)*260*Math.abs(rnd(i)-.3)-30);herbs.push(e)}const glow=E('circle',{r:420,fill:rgrad('#7dffa0',.5)},g);const h=hanuman(g);
 return l=>{st(l);herbs.forEach((e,i)=>e.setAttribute('opacity',.4+.6*Math.abs(Math.sin(l*3+i))));const y=1060+Math.sin(l*2)*16;h.set({x:540,y:1330,s:1.1,t:l,r:-5,aL:[-70,-100],aR:[-170,-10],legs:[8,-10],mouth:.2});tr(mt,540,860+Math.sin(l*2)*10,0,.8);glow.setAttribute('cx',540);glow.setAttribute('cy',700);}});
// 12 dashagrivasya darpaha: Lanka burning
scene(g=>{sky(g,['#1a0404','#7a1608','#ff7a1a']);const fb=fireBlob(g,14);const city=E('g',{},g);for(let i=0;i<7;i++){const w=110+rnd(i)*40,hh=250+rnd(i+2)*300,x=i*160-20;E('rect',{x,y:1620-hh,width:w,height:hh,fill:'#2a0e0a'},city);E('path',{d:`M${x} ${1620-hh} L${x+w/2} ${1620-hh-90} L${x+w} ${1620-hh}Z`,fill:'#3a1410'},city)}const cr=E('g',{},g);E('path',{d:'M-100 0 L-90 -90 L-50 -40 L0 -120 L50 -40 L90 -90 L100 0Z',fill:GOLD,stroke:GOLDD,'stroke-width':5},cr);const ex=sparks(g,24,'#ffcf5a',1080,1100,500);const h=hanuman(g);
 return l=>{ex(l);fb(l,540,1640,1100);const f2=eo(l/1.2);h.set({x:540,y:1320,s:1.15,t:l*1.4,aR:[-40-f2*70,-90],aL:[15,-15],legs:[-10,10],mouth:.8,hr:Math.sin(l*3)*3});tr(cr,540+Math.sin(l*40)*(l<2.2?3:0)+(l>2.2?(l-2.2)*30:0),(l>2.2?760+(l-2.2)*250:760),(l>2.2?(l-2.2)*160:0),1.6);cr.setAttribute('opacity',l>3.4?Math.max(0,1-(l-3.4)*3):1)}});
// 13 outro (loops to hook)
scene(g=>{sky(g,['#0b0620','#2a0f3a','#6a1f2a']);const st=stars(g,60,5);E('circle',{cx:540,cy:1000,r:440,fill:rgrad('#ff8a2a',.55)},g);ridge(g,1500,'#1a0a18',120,3);const h=hanuman(g);
 return l=>{st(l);h.set({x:540,y:HY+10,s:1.4,t:l,aR:[-150,-60],aL:[10,-6],legs:[-2,2],mouth:0})}});
// ---------- overlays ----------
const ov=E('g',{},svg);
const topS=E('rect',{width:1080,height:520,fill:grad(['#000a','#0000'])},ov),botS=E('rect',{y:1380,width:1080,height:540,fill:grad(['#0000','#000c'])},ov);
const badge=E('g',{},ov),bc=E('circle',{r:48,fill:'#d4163c',stroke:GOLD,'stroke-width':6},badge),bt=T(badge,'',0,16,44,{sw:0});tr(badge,110,230);
const nameT=T(ov,'',540,420,130,{f:'#fff6d8',s:'#5a1408'}),engT=T(ov,'',540,520,50,{w:400,f:'#ffd25a'});
const telM=T(ov,'',540,1560,64,{f:'#fff'}),engM=T(ov,'',540,1636,40,{w:400,f:'#ffe7b0'});
const hookT=[T(ov,'',540,330,110,{f:'#fff6d8',s:'#5a1408'}),T(ov,'',540,470,110,{f:'#ffd25a',s:'#5a1408'}),T(ov,'',540,1540,60,{f:'#fff'}),T(ov,'',540,1620,40,{w:400,f:'#ffe7b0'})];
const outT=[T(ov,'',540,330,100,{f:'#ffd25a',s:'#5a1408'}),T(ov,'',540,1500,62,{f:'#fff'}),T(ov,'',540,1590,48,{w:400,f:'#ffe7b0'})];
const prog=E('rect',{y:1692,height:8,fill:GOLD,rx:4,x:60},ov);
const TL=D.T; // [{s,e}] per scene incl hook(0) and outro(13)
const XF=.4;
function show(t){let cur=0;for(let i=0;i<TL.length;i++)if(t>=TL[i].s)cur=i;return cur}
function render(t){const i=show(t),l=t-TL[i].s;
 SC.forEach((s,k)=>{const on=k===i||(k===i+1&&t>TL[i].e-XF)||(k===i-1&&l<XF&&0);s.g.setAttribute('display',on?'':'none')});
 SC[i].u(l);if(i+1<SC.length&&t>TL[i].e-XF)SC[i+1].u(0);
 const fadeIn=cl(l/XF);SC[i].g.setAttribute('opacity',i===0?1:fadeIn);if(i+1<SC.length)SC[i+1].g.setAttribute('opacity',t>TL[i].e-XF?(t-(TL[i].e-XF))/XF:0);
 const mid=i>=1&&i<=12;const o=mid?1:0;
 [nameT,engT,telM,engM,badge].forEach(e=>e.setAttribute('display',mid?'':'none'));hookT.forEach(e=>e.setAttribute('display',i===0?'':'none'));outT.forEach(e=>e.setAttribute('display',i===13?'':'none'));
 topS.setAttribute('display',mid?'':'none');botS.setAttribute('display',i===0||mid||i===13?'':'none');
 if(mid){const n=NAMES[i-1];bt.textContent=i+'';const pop=eb(l/.5);nameT.textContent=n.te;nameT.setAttribute('transform',`translate(540 420) scale(${.7+.3*pop}) translate(-540 -420)`);nameT.setAttribute('opacity',cl(l/.25));
  engT.textContent=n.en;engT.setAttribute('opacity',cl((l-.3)/.3));telM.textContent=n.mt;telM.setAttribute('opacity',cl((l-.7)/.4));engM.textContent=n.me;engM.setAttribute('opacity',cl((l-1)/.4));tr(badge,110,230,0,eb(l/.4))}
 if(i===0){const H=D.hook;hookT[0].textContent=H[0];hookT[1].textContent=H[1];hookT[2].textContent=H[2];hookT[3].textContent=H[3];hookT.forEach((e,k)=>{e.setAttribute('opacity',cl((l-[.2,.7,1.8,2.2][k])/.3))});hookT[0].setAttribute('transform',`translate(540 330) scale(${.6+.4*eb(l/.5)}) translate(-540 -330)`)}
 if(i===13){const H=D.outro;outT.forEach((e,k)=>{e.textContent=H[k];e.setAttribute('opacity',cl((l-k*.4)/.3))})}
 prog.setAttribute('width',(960)*cl(t/DUR))}
window.DUR=TL[TL.length-1].e;window.render=render;
document.fonts.ready.then(()=>{render(0);window.ready=true});
