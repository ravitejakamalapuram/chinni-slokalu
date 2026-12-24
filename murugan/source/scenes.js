// ---------- 6 Arupadai Veedu scenes
const SC=[];
const EL=['#ff8fb0','#4fd0ff','#ffb347','#d4a0ff','#7fe08a','#ffe066'];
function vel(x,y,s,o={}){const g=G(null,{transform:`translate(${x} ${y}) scale(${s})`});const gl=E('circle',{cx:0,cy:-300,r:300,fill:glow(o.glow||'#ffd27a'),style:'mix-blend-mode:screen'},g);
 E('rect',{x:-7,y:-330,width:14,height:330,rx:4,fill:'#d8b050'},g);E('path',{d:'M-30 -180L30 -180L18 -150L-18 -150Z',fill:'#b88a2a'},g);E('path',{d:'M-46 0Q0 -26 46 0L30 14L-30 14Z',fill:'#b88a2a'},g);
 E('path',{d:'M0 -320C-56 -380 -52 -460 0 -560C52 -460 56 -380 0 -320Z',fill:'#f6e08a',stroke:'#fff3b8','stroke-width':4},g);E('path',{d:'M0 -340L0 -540',stroke:'#c8982a','stroke-width':4},g);
 A().push(l=>gl.setAttribute('opacity',.7+.25*Math.sin(l*2.5)));return g}
function feathers(n,seed){const R=rng(seed),es=[];for(let i=0;i<n;i++){const g=G();E('ellipse',{rx:8,ry:16,fill:'#1aa890'},g);E('ellipse',{rx:4.5,ry:9,fill:'#1a4aa0'},g);E('circle',{r:3,fill:'#ffd27a'},g);es.push([g,R(),R(),R()])}
 A().push(l=>es.forEach(([g,a,b,c],i)=>{const u=((l*.06+a)%1);const x=((b*1200)+Math.sin(l*.8+i)*70)%1100,y=1250-u*1300;g.setAttribute('transform',`translate(${x} ${y}) rotate(${Math.sin(l+i)*40})`);g.setAttribute('opacity',Math.sin(u*Math.PI)*.8)}))}
function garland(y,sag,col1,col2){const p=E('path',{d:`M-20 ${y}Q540 ${y+sag} 1100 ${y}`,fill:'none',stroke:'#2a7a2a','stroke-width':6});for(let i=0;i<=24;i++){const u=i/24,x=-20+u*1120,yy=(1-u)*(1-u)*y+2*u*(1-u)*(y+sag)+u*u*y;E('circle',{cx:x,cy:yy+6,r:13,fill:i%2?col1:col2})}}
function ripples(x,y,rx,col,n=3,sp=.6){const rp=[];for(let i=0;i<n;i++)rp.push(E('ellipse',{cx:x,cy:y,fill:'none',stroke:col,'stroke-width':3}));A().push(l=>rp.forEach((e,i)=>{const u=((l*sp+i/n)%1);e.setAttribute('rx',20+u*rx);e.setAttribute('ry',(20+u*rx)*.18);e.setAttribute('opacity',(1-u)*.8)}))}
function climb(pts,col){E('path',{d:'M'+pts.map(p=>p.join(' ')).join('L'),fill:'none',stroke:col,'stroke-width':14,'stroke-linecap':'round','stroke-dasharray':'2 18',opacity:.9})}
function hill(d,col,cap){E('path',{d,fill:col});}
// 0 THIRUPARANKUNDRAM: dawn, rock hill, wedding garlands
SC[0]=function(){sky(['#2a1030','#c45a7a','#ffc890']);orb(250,640,70,'#fff0c0','#ff9a6a');ridge(3,980,110,'#8a4a5a',.8,1);
 hill('M-120 1130L180 880L360 800L470 690L540 650L620 700L760 800L960 880L1200 1130Z','#6a3a46');hill('M300 1130L470 840L600 780L760 860L900 1130Z','#7a4a54');
 gopuram(540,690,.55,5,{wall:'#e8b0a0',trim:'#fff0d0'});ground(1090,'#8a5a50','#3a2024');
 garland(300,90,'#ff9a2a','#ffd24a');garland(400,70,'#ff6a8a','#ffd24a');birds(5,420,3,'#4a2a3a');
 for(const[x,y] of [[110,1120],[980,1130]])banyan(x,y+40,1.1,'#4a6a3a');feathers(10,2);ripples(540,1270,380,'#ff8fb0',3,.5);vel(540,1262,.52,{glow:'#ff8fb0'})};
// 1 THIRUCHENDUR: seashore temple at sunrise
SC[1]=function(){sky(['#06223c','#1a6a9a','#ffd0a0']);orb(300,860,85,'#fff3c0','#ffb060');
 water(880,'#2a8ac0','#06284a','#fff4d0',8);boat(180,990,.9,'#3a2a1e',true);boat(900,940,.6,'#3a2a1e',true);
 ground(1070,'#e8cc90','#a08040');gopuram(700,1090,1.5,9,{wall:'#e8d8c0',trim:'#ffe8b0'});palm(960,1120,1.3);palm(430,1130,1);palm(60,1130,1.1);
 const wv=[];for(let i=0;i<5;i++)wv.push(E('path',{fill:'none',stroke:'#e8ffff','stroke-width':5,opacity:.7}));
 A().push(l=>wv.forEach((p,i)=>{const y=1010+((l*.5+i*.2)%1)*60;p.setAttribute('d',`M0 ${y}q70 -22 140 0t140 0t140 0t140 0t140 0t140 0t140 0t140 0`);p.setAttribute('transform',`translate(${-((l*60+i*90)%140)} 0)`)}));
 birds(7,500,4,'#1a2a3a');feathers(8,6);ripples(540,1270,380,'#4fd0ff',3,.5);vel(540,1262,.52,{glow:'#4fd0ff'})};
// 2 PALANI: tall hill, pilgrims climbing, sunset
SC[2]=function(){sky(['#2a1020','#c8602a','#ffc060']);orb(850,520,75,'#fff0c0','#ff9a3a');ridge(4,960,120,'#7a3a2a',.75,1);
 hill('M-100 1140L220 860L400 640L540 520L680 640L860 860L1180 1140Z','#5a3a2a');hill('M200 1140L420 800L540 600L700 800L900 1140Z','#6a4630');
 climb([[240,1120],[420,1010],[360,920],[500,840],[430,760],[540,680],[540,640]],'#ffd8a0');
 hillTemple(540,640,1.0,{wall:'#f0dcb0'});ground(1110,'#6a3a2a','#2a1410');palm(100,1130,1.2);palm(960,1140,1.3);
 const ys=[[300,1050],[450,970],[480,880]].map(p=>yatri(p[0],p[1],.7));A().push(l=>ys.forEach((g,i)=>g.setAttribute('transform',`translate(${[300,450,480][i]+Math.sin(l*2+i)*6} ${[1050,970,880][i]-Math.abs(Math.sin(l*3+i))*8}) scale(.7)`)));
 diyas(14,12);feathers(8,9);ripples(540,1270,380,'#ffb347',3,.5);vel(540,1262,.52,{glow:'#ffb347'})};
// 3 SWAMIMALAI: Kaveri delta dusk, glowing Om
SC[3]=function(){sky(['#101030','#5a3a8a','#ffb070']);stars(40,5);orb(900,820,60,'#ffe0b0','#ff9a6a');
 const oo=om(540,420,.8,'#ffd98a');
 gopuram(540,1060,1.4,7,{wall:'#d8a060',trim:'#fff0c0'});ground(1050,'#4a3a2a','#1a1420');paddy(1090,'#8ac04a','#3a7a2a');
 palm(110,1130,1.4);palm(980,1130,1.3);palm(260,1150,1);
 water(1180,'#5a4aa0','#1a1450','#ffe0b0',4);lotus(200,1210,1,'#f48fb1');lotus(880,1220,1.1,'#fff');
 diyas(20,13);feathers(6,3);ripples(540,1290,380,'#d4a0ff',3,.5);vel(540,1280,.45,{glow:'#d4a0ff'})};
// 4 THIRUTHANI: green rain-hill, mist
SC[4]=function(){sky(['#0a2a2a','#2a6a5a','#bfe8c8']);ridge(5,900,160,'#2a6a4a',.7,1);ridge(6,980,120,'#1f5a3a',.85,1.4);
 hill('M-100 1150L240 900L420 720L540 600L660 720L840 900L1180 1150Z','#2a5a3a');hill('M250 1150L430 860L540 700L720 880L900 1150Z','#34704a');
 climb([[260,1120],[420,1020],[330,930],[480,850],[400,780],[540,720],[540,690]],'#d8f0c8');
 hillTemple(540,690,.95,{wall:'#f4f0d8'});ground(1130,'#1f5a3a','#0a2a1a');banyan(110,1170,1.4,'#2a7a3a');banyan(960,1180,1.3,'#2a7a3a');
 mist(760,'#fff',.3,3);mist(1000,'#fff',.22,3);
 const rn=[];for(let i=0;i<70;i++)rn.push(E('path',{stroke:'#e0fff0','stroke-width':2,opacity:.45}));A().push(l=>rn.forEach((c,i)=>{const x=(i*97)%1100,y=(l*1100+i*61)%1400;c.setAttribute('d',`M${x} ${y}L${x-8} ${y+34}`)}));
 feathers(10,7);ripples(540,1270,380,'#7fe08a',3,.5);vel(540,1262,.52,{glow:'#7fe08a'})};
// 5 PAZHAMUDIRCHOLAI: forest of fruit trees, stream
SC[5]=function(){sky(['#06180e','#1a5a2a','#a8e08a']);ridge(7,930,170,'#1a4a2a',.8,1);
 vimana(540,1060,.9,{wall:'#e8d8a0',trim:'#fff3c4'});ground(1070,'#2a5a2a','#0a2a12');
 for(const[x,y,s] of [[110,1150,1.7],[960,1150,1.6],[300,1170,1.2],[780,1170,1.2]]){banyan(x,y,s,'#1f6a2a');}
 const fr=[];for(let i=0;i<22;i++){const x=40+((i*131)%1000),y=700+((i*83)%320);fr.push([E('circle',{r:13,fill:i%3?'#ffb020':'#ff7a2a',style:'mix-blend-mode:screen'}),x,y])}
 A().push(l=>fr.forEach(([c,x,y],i)=>{c.setAttribute('cx',x+Math.sin(l*1.5+i)*6);c.setAttribute('cy',y+Math.sin(l*2+i)*4);c.setAttribute('opacity',.7+.3*Math.sin(l*3+i))}));
 const st=[];for(let i=0;i<14;i++)st.push(E('rect',{width:6,height:40,rx:3,fill:'#e8ffff'}));A().push(l=>st.forEach((r,i)=>{const u=((l*.8+i/14)%1);r.setAttribute('x',520+Math.sin(i*4)*20);r.setAttribute('y',1100+u*180);r.setAttribute('opacity',.8*(1-u))}));
 mist(800,'#d8ffd0',.25,3);const ff=[];for(let i=0;i<30;i++)ff.push(E('circle',{r:4,fill:'#ffff90',style:'mix-blend-mode:screen'}));A().push(l=>ff.forEach((c,i)=>{c.setAttribute('cx',(i*79+Math.sin(l+i)*40)%1080);c.setAttribute('cy',600+((i*53)%600)+Math.cos(l*1.3+i)*30);c.setAttribute('opacity',.4+.6*Math.abs(Math.sin(l*2+i)))}));
 feathers(8,11);ripples(540,1270,380,'#ffe066',3,.5);vel(540,1262,.52,{glow:'#ffe066'})};
