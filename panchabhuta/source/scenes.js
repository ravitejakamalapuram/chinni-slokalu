// ---------- 5 Panchabhuta scenes
const SC=[];
const EL=['#d8b070','#5ac8ff','#ff7a2a','#a8f0e0','#b48cff'];
function ripples(x,y,rx,col,n=3,sp=.6){const rp=[];for(let i=0;i<n;i++)rp.push(E('ellipse',{cx:x,cy:y,fill:'none',stroke:col,'stroke-width':3}));A().push(l=>rp.forEach((e,i)=>{const u=((l*sp+i/n)%1);e.setAttribute('rx',20+u*rx);e.setAttribute('ry',(20+u*rx)*.18);e.setAttribute('opacity',(1-u)*.8)}))}
function drift(n,seed,fill,fn){const R=rng(seed),es=[];for(let i=0;i<n;i++)es.push([R(),R(),R()]);const els=es.map(()=>E('ellipse',{rx:7,ry:3.5,fill}));A().push(l=>els.forEach((e,i)=>fn(e,i,es[i],l)))}
// 0 EARTH: Ekambareswarar, Kanchipuram
SC[0]=function(){sky(['#2a1a10','#a8602e','#f0b060','#ffe6b0']);orb(780,700,80,'#fff0b0','#ff9a3a');ridge(3,900,120,'#7a4a2a',.9,1);
 gopuram(540,1060,1.35,7,{wall:'#c9553a',trim:'#ffe0a0'});ground(1050,'#a07a44','#5a3a1a');paddy(1090,'#a8c04a','#6a8a2a');
 banyan(130,1150,1.3,'#3a6a22');banyan(950,1160,1.25,'#3a6a22');
 for(const[x,y] of [[90,1020],[160,1000],[930,1030],[1000,1010]])E('circle',{cx:x,cy:y,r:9,fill:'#f2a22a'});
 drift(26,5,'#8a5a2a',(e,i,r,l)=>{e.setAttribute('cx',(r[0]*1100+Math.sin(l+i)*30)%1100);e.setAttribute('cy',1250-((l*40+r[1]*800)%800));e.setAttribute('opacity',.6)});
 ripples(540,1270,420,'#d8b070',3,.5);lingam(540,1265,.95,{glow:'#d8b070'})};
// 1 WATER: Jambukeswarar, Thiruvanaikaval
SC[1]=function(){sky(['#06223c','#2a7aaa','#bfe8f8']);orb(220,520,60,'#f4f0e0','#9fe0ff','#2a7aaa');ridge(4,940,110,'#2a6a8a',.8,1);
 gopuram(300,990,1.05,7,{wall:'#6aa8c0',trim:'#e8ffff'});banyan(840,1040,1.2,'#2a6a5a');
 for(const[x,y] of [[800,950],[850,930],[890,960],[760,930]])E('circle',{cx:x,cy:y,r:9,fill:'#6a3a9a'});
 water(1030,'#3a9ac8','#0a2a5a','#e8ffff',7);lotus(150,1160,1,'#f48fb1');lotus(940,1190,1.1,'#ffffff');
 const rn=[];for(let i=0;i<60;i++)rn.push(E('path',{stroke:'#d8f4ff','stroke-width':2,opacity:.5}));A().push(l=>rn.forEach((c,i)=>{const x=(i*83)%1100,y=(l*900+i*57)%1300;c.setAttribute('d',`M${x} ${y}L${x-6} ${y+30}`)}));
 const dr=[];for(let i=0;i<14;i++)dr.push(E('circle',{r:5,fill:'#bfe8ff'}));A().push(l=>dr.forEach((c,i)=>{const u=((l*.7+i/14)%1);c.setAttribute('cx',540+Math.sin(i*5)*8);c.setAttribute('cy',700+u*u*480);c.setAttribute('opacity',1-u*.3)}));
 ripples(540,1270,420,'#9fe0ff',4,.55);lingam(540,1265,.95,{glow:'#7fd8ff'})};
// 2 FIRE: Arunachaleswarar, Tiruvannamalai
SC[2]=function(){sky(['#0a0208','#3a0a1a','#b83a1a','#ffa850']);stars(40,31);
 E('path',{d:'M-100 1100L300 760L480 560L540 470L600 560L780 760L1180 1100Z',fill:'#2a0f14'});E('path',{d:'M540 470L480 560L600 560Z',fill:'#5a1a1a'});
 E('path',{d:'M300 1100L420 800L540 520L640 800L800 1100Z',fill:'#3a1218',opacity:.8});
 const fg=G();E('circle',{cx:540,cy:430,r:260,fill:glow('#ff8a2a'),style:'mix-blend-mode:screen'},fg);const bf=flameShape(fg,540,500,3.6);
 A().push(l=>bf.setAttribute('transform',`translate(540 500) scale(${3.6*(1+.07*Math.sin(l*9))} ${3.6*(1+.12*Math.sin(l*7+1))})`));
 const sp=[];for(let i=0;i<40;i++)sp.push(E('circle',{r:3,fill:'#ffd27a',style:'mix-blend-mode:screen'}));A().push(l=>sp.forEach((c,i)=>{const u=((l*.35+i/40)%1);c.setAttribute('cx',540+Math.sin(i*3.1+l*2)*(30+u*140));c.setAttribute('cy',470-u*420);c.setAttribute('opacity',1-u)}));
 ground(1060,'#2a1010','#12060a');gopuram(780,1080,1.0,7,{wall:'#a8402a',trim:'#ffd27a'});gopuram(230,1090,.7,5,{wall:'#8a3220',trim:'#ffd27a'});
 flames(120,1170,5,.8,52);flames(960,1170,5,.8,52);diyas(24,12);ripples(540,1270,380,'#ff8a2a',3,.45);lingam(540,1265,.95,{glow:'#ff7a2a'})};
// 3 AIR: Srikalahasteeswara, Srikalahasti
SC[3]=function(){sky(['#16323a','#4a8a98','#d0f4f0']);
 const cl=[];for(let i=0;i<5;i++)cl.push(E('ellipse',{cy:250+i*95,rx:210,ry:36,fill:'#fff',opacity:.35}));A().push(l=>cl.forEach((c,i)=>c.setAttribute('cx',((l*(40+i*14)+i*260)%1500)-200)));
 ridge(6,930,220,'#2a5a5a',.9,1);gopuram(330,1010,1.2,7,{wall:'#e4dccb',trim:'#fff'});hillTemple(800,1050,1.1,{wall:'#e9d9b8'});
 water(1060,'#5ab0b8','#10444a','#e8ffff',6);palm(980,1090,1.2);palm(80,1110,1);
 const wd=[];for(let i=0;i<16;i++)wd.push(E('path',{fill:'none',stroke:'#fff','stroke-width':4,'stroke-linecap':'round'}));
 A().push(l=>wd.forEach((p,i)=>{const y=330+i*52,u=((l*.6+i*.13)%1),x=u*1500-300;p.setAttribute('d',`M${x} ${y}q60 -26 120 0t120 0`);p.setAttribute('opacity',.45*Math.sin(u*Math.PI))}));
 drift(34,8,'#6fc060',(e,i,r,l)=>{const u=((l*.25+r[0])%1);e.setAttribute('cx',u*1300-100);e.setAttribute('cy',500+r[1]*700+Math.sin(l*3+i)*50);e.setAttribute('transform',`rotate(${l*120+i*40} ${u*1300-100} ${500+r[1]*700})`)});
 const bowl=G(null,{transform:'translate(820 1215)'});E('path',{d:'M-34 0Q0 34 34 0Z',fill:'#c8903a'},bowl);const lf=flameShape(bowl,0,-2,1.3);
 A().push(l=>lf.setAttribute('transform',`translate(0 -2) skewX(${Math.sin(l*8)*14+16}) scale(${1.3*(1+.1*Math.sin(l*11))} ${1.3*(1.1+.2*Math.sin(l*7))})`));
 ripples(540,1270,380,'#a8f0e0',3,.5);lingam(540,1265,.95,{glow:'#a8f0e0'})};
// 4 SPACE: Chidambaram (Akasha)
SC[4]=function(){sky(['#02020a','#0a0a2a','#2a1250']);stars(170,31);
 const rg=[];for(let i=0;i<4;i++)rg.push(E('ellipse',{cx:540,cy:600,rx:200+i*110,ry:70+i*28,fill:'none',stroke:'#b48cff','stroke-width':2,opacity:.35}));
 const pl=[];for(let i=0;i<4;i++)pl.push(E('circle',{r:9+i*2,fill:['#ffd27a','#8ad0ff','#ff9a7a','#e0c0ff'][i]}));
 A().push(l=>{rg.forEach((e,i)=>e.setAttribute('transform',`rotate(${l*(4+i*2)*(i%2?1:-1)} 540 600)`));pl.forEach((p,i)=>{const a=l*(.6-i*.1)+i*1.7;p.setAttribute('cx',540+Math.cos(a)*(200+i*110));p.setAttribute('cy',600+Math.sin(a)*(70+i*28))})});

 ground(1090,'#14102a','#0a0818');vimana(540,1100,1.4,{wall:'#e8c870',trim:'#fff3c4'});
 const v=G(null,{transform:'translate(540 1010)'});E('circle',{r:170,fill:glow('#e0d0ff'),style:'mix-blend-mode:screen'},v);const vo=E('circle',{r:60,fill:'#fff',opacity:.9,style:'mix-blend-mode:screen'},v);
 const gar=G(v);for(let i=0;i<13;i++){const a=Math.PI*(.12+i*.065);E('ellipse',{cx:Math.cos(a)*-110,cy:Math.sin(a)*80-30,rx:5,ry:11,fill:'#ffd27a',transform:`rotate(${i*14-80} ${Math.cos(a)*-110} ${Math.sin(a)*80-30})`},gar)}
 A().push(l=>{vo.setAttribute('opacity',.75+.2*Math.sin(l*2.4));gar.setAttribute('transform',`rotate(${Math.sin(l*1.5)*3})`)});diyas(20,13)};
