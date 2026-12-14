// ---------- Ayyappa props
function keralaTemple(x,y,s=1,c={}){const g=G(null,{transform:`translate(${x} ${y}) scale(${s})`}),wall=c.wall||'#efe0c0',roof=c.roof||'#8a3a22';
 E('rect',{x:-110,y:-70,width:220,height:70,fill:wall,stroke:'#fff0c0','stroke-width':2},g);
 for(let i=-2;i<=2;i++)E('rect',{x:i*40-6,y:-66,width:12,height:66,fill:'#c9a56a'},g);
 E('path',{d:'M-150 -70L-100 -130L100 -130L150 -70Z',fill:roof,stroke:'#d9a05a','stroke-width':3},g);
 E('rect',{x:-70,y:-170,width:140,height:42,fill:wall},g);
 E('path',{d:'M-104 -128L-62 -196L62 -196L104 -128Z',fill:roof,stroke:'#d9a05a','stroke-width':3},g);
 E('path',{d:'M-30 -196L0 -250L30 -196Z',fill:roof,stroke:'#d9a05a','stroke-width':3},g);
 E('rect',{x:-3,y:-292,width:6,height:44,fill:'#ffd27a'},g);E('ellipse',{cx:0,cy:-296,rx:9,ry:14,fill:'#ffd27a'},g);
 E('rect',{x:-18,y:-52,width:36,height:52,rx:14,fill:'#2a1208'},g);
 const lm=E('circle',{cx:0,cy:-30,r:50,fill:glow('#ffcf6e'),opacity:.5,style:'mix-blend-mode:screen'},g);A().push(l=>lm.setAttribute('opacity',.4+.2*Math.sin(l*3)));return g}
function mosque(x,y,s=1){const g=G(null,{transform:`translate(${x} ${y}) scale(${s})`});
 E('rect',{x:-110,y:-110,width:220,height:110,fill:'#f4f1e6',stroke:'#cfc7a8','stroke-width':3},g);
 E('path',{d:'M-80 -110Q-80 -210 0 -214Q80 -210 80 -110Z',fill:'#e4efe0',stroke:'#7fb08a','stroke-width':4},g);
 E('rect',{x:-3,y:-250,width:6,height:40,fill:'#c9a14a'},g);E('path',{d:'M-10 -258A12 12 0 1 0 8 -258A9 9 0 1 1 -10 -258Z',fill:'#ffd27a'},g);
 for(const d of[-1,1]){E('rect',{x:d*128-14,y:-230,width:28,height:230,fill:'#f4f1e6',stroke:'#cfc7a8','stroke-width':3},g);E('path',{d:`M${d*128-18} -230Q${d*128} -290 ${d*128+18} -230Z`,fill:'#7fb08a'},g)}
 for(let i=-1;i<=1;i++)E('path',{d:`M${i*50-16} 0L${i*50-16} -50Q${i*50} -74 ${i*50+16} -50L${i*50+16} 0Z`,fill:'#2f6a4a'},g);
 const lm=E('circle',{cx:0,cy:-60,r:130,fill:glow('#bfffd0'),opacity:.3,style:'mix-blend-mode:screen'},g);A().push(l=>lm.setAttribute('opacity',.25+.1*Math.sin(l*2.5)));return g}
function swami(x,y,s=1,o={}){const g=G(null,{transform:`translate(${x} ${y}) scale(${s})`}),body=G(g);
 const lg=[-1,1].map(d=>E('rect',{x:d*11-6,y:-118,width:12,height:118,rx:6,fill:'#c68a5a'},body));
 E('path',{d:'M-26 -112L26 -112L22 -40L-22 -40Z',fill:'#10121a'},body);E('path',{d:'M-26 -236L26 -236L24 -112L-24 -112Z',fill:'#15182a'},body);
 E('path',{d:'M-20 -230Q0 -170 20 -230',stroke:'#3a8a3a','stroke-width':5,fill:'none'},body);
 E('circle',{cx:0,cy:-262,r:25,fill:'#c68a5a'},body);E('path',{d:'M-26 -266Q0 -300 26 -266Q0 -280 -26 -266Z',fill:'#1a0f0a'},body);
 E('rect',{x:-4,y:-278,width:8,height:5,fill:'#f4f0e6'},body);E('circle',{cx:0,cy:-266,r:3,fill:'#c1121f'},body);
 const irm=G(body,{transform:'translate(0 -308)'});E('rect',{x:-26,y:-30,width:52,height:34,rx:8,fill:'#2a6a4a'},irm);E('rect',{x:-20,y:-44,width:40,height:20,rx:6,fill:'#e8c040'},irm);E('rect',{x:-26,y:-12,width:52,height:5,fill:'#f4f0e6'},irm);
 E('path',{d:'M-24 -230L-40 -170M24 -230L40 -170',stroke:'#c68a5a','stroke-width':12,'stroke-linecap':'round'},body);
 A().push(l=>{const w=o.walk?Math.abs(Math.sin(l*5+(o.ph||0)))*10:Math.abs(Math.sin(l*1.5+(o.ph||0)))*2;const dx=(o.vx||0)*l,dy=(o.vy||0)*l;g.setAttribute('transform',`translate(${x+dx} ${y+dy-w}) scale(${s})`);lg.forEach((e,i)=>e.setAttribute('transform',o.walk?`rotate(${Math.sin(l*5+(o.ph||0)+i*3.14)*14} ${(i?1:-1)*11} -118)`:''))});return g}
function ayyappa(x,y,s=1,o={}){const g=G(null,{transform:`translate(${x} ${y}) scale(${s})`});
 const halo=E('circle',{cx:0,cy:-230,r:o.halo||250,fill:glow('#ffd27a'),opacity:.8,style:'mix-blend-mode:screen'},g);
 const body=G(g);
 E('ellipse',{cx:0,cy:-30,rx:140,ry:40,fill:'#1d1a40'},body);E('path',{d:'M-130 -30Q0 -80 130 -30Q0 10 -130 -30Z',fill:'#e8b83a',stroke:'#fff0a0','stroke-width':3},body);
 E('path',{d:'M-50 -40L-44 -230Q0 -250 44 -230L50 -40Z',fill:'#3a4a98'},body);
 E('path',{d:'M-40 -230L40 -230L34 -150L-34 -150Z',fill:'#e8b83a',opacity:.0},body);
 for(let i=0;i<3;i++)E('path',{d:`M-34 ${-215+i*18}Q0 ${-195+i*18} 34 ${-215+i*18}`,stroke:'#ffd27a','stroke-width':5,fill:'none'},body);
 E('circle',{cx:0,cy:-165,r:11,fill:'#ffe27a',stroke:'#fff',"stroke-width":2},body);E('rect',{x:-3,y:-192,width:6,height:14,fill:'#ffe27a'},body);
 E('path',{d:'M-46 -226L-98 -140Q-96 -84 -62 -78M46 -226L98 -140Q96 -84 62 -78',stroke:'#3a4a98','stroke-width':20,fill:'none','stroke-linecap':'round'},body);
 E('circle',{cx:-64,cy:-80,r:11,fill:'#3a4a98'},body);E('circle',{cx:64,cy:-80,r:11,fill:'#3a4a98'},body);
 const hd=G(body);E('circle',{cx:0,cy:-268,r:36,fill:'#3a4a98'},hd);
 E('path',{d:'M-34 -286L-30 -352L-12 -326L0 -366L12 -326L30 -352L34 -286Z',fill:'#f2c230',stroke:'#fff0a0','stroke-width':2},hd);
 E('path',{d:'M-9 -288L9 -288L0 -278Z',fill:'#f4f0e6'},hd);E('circle',{cx:0,cy:-286,r:3.5,fill:'#c1121f'},hd);
 const eyes=[-13,13].map(ex=>E('ellipse',{cx:ex,cy:-268,rx:6,ry:3.4,fill:'#f4f0e6'},hd));[-13,13].forEach(ex=>E('circle',{cx:ex,cy:-268,r:2,fill:'#1a1a1a'},hd));
 E('path',{d:'M-9 -250Q0 -243 9 -250',stroke:'#f4f0e6','stroke-width':2.5,fill:'none','stroke-linecap':'round'},hd);
 E('circle',{cx:-38,cy:-262,r:8,fill:'#e8b83a'},hd);E('circle',{cx:38,cy:-262,r:8,fill:'#e8b83a'},hd);
 A().push(l=>{halo.setAttribute('opacity',.65+.2*Math.sin(l*2.2));body.setAttribute('transform',`translate(0 ${Math.sin(l*1.4)*3})`);eyes.forEach(e=>e.setAttribute('ry',Math.sin(l*1.3)>.97?.6:3.4));hd.setAttribute('transform',`rotate(${Math.sin(l*.9)*1.5} 0 -240)`)});return g}
function tiger(x,y,s=1,o={}){const fl=o.flip?-1:1;const g=G(null,{transform:`translate(${x} ${y}) scale(${fl*s} ${s})`});
 const legs=[-70,-40,45,75].map(lx=>E('rect',{x:lx-8,y:-80,width:16,height:82,rx:8,fill:'#d2791c'},g));
 E('ellipse',{cx:0,cy:-110,rx:105,ry:46,fill:'#e88a22'},g);E('path',{d:'M-104 -118Q-170 -150 -180 -90',stroke:'#e88a22','stroke-width':18,fill:'none','stroke-linecap':'round'},g);
 for(let i=0;i<6;i++)E('path',{d:`M${-70+i*25} -150Q${-60+i*25} -110 ${-72+i*25} -70`,stroke:'#2a1208','stroke-width':7,fill:'none','stroke-linecap':'round'},g);
 E('circle',{cx:112,cy:-132,r:36,fill:'#e88a22'},g);E('circle',{cx:98,cy:-162,r:10,fill:'#e88a22'},g);E('ellipse',{cx:134,cy:-122,rx:16,ry:12,fill:'#f4e2c0'},g);E('circle',{cx:122,cy:-140,r:4,fill:'#1a1a1a'},g);E('circle',{cx:140,cy:-124,r:3.5,fill:'#2a1208'},g);
 A().push(l=>{legs.forEach((e,i)=>e.setAttribute('transform',`rotate(${Math.sin(l*(o.run?9:5)+i*1.8)*20} ${[-70,-40,45,75][i]} -80)`))});return g}
function mahishi(x,y,s=1){const g=G(null,{transform:`translate(${x} ${y}) scale(${s})`});
 E('path',{d:'M-80 0L-60 -240Q0 -280 60 -240L80 0Z',fill:'#2a0f2e'},g);
 E('path',{d:'M-100 -190L-170 -270M100 -190L170 -270',stroke:'#2a0f2e','stroke-width':22,'stroke-linecap':'round'},g);
 const hd=G(g);E('ellipse',{cx:0,cy:-300,rx:52,ry:60,fill:'#3d1a42'},hd);
 E('path',{d:'M-44 -330Q-120 -340 -110 -420Q-80 -360 -36 -350Z',fill:'#e8d8b0'},hd);E('path',{d:'M44 -330Q120 -340 110 -420Q80 -360 36 -350Z',fill:'#e8d8b0'},hd);
 E('circle',{cx:-18,cy:-306,r:6,fill:'#ff4a2a'},hd);E('circle',{cx:18,cy:-306,r:6,fill:'#ff4a2a'},hd);E('ellipse',{cx:0,cy:-272,rx:26,ry:14,fill:'#5a2a5a'},hd);
 const aura=E('circle',{cx:0,cy:-200,r:200,fill:glow('#b03a8a'),opacity:.4,style:'mix-blend-mode:screen'},g);A().push(l=>{aura.setAttribute('opacity',.3+.15*Math.sin(l*4));hd.setAttribute('transform',`rotate(${Math.sin(l*3)*3} 0 -250)`)});return g}
function babyBundle(x,y,s=1){const g=G(null,{transform:`translate(${x} ${y}) scale(${s})`});
 const gl=E('circle',{cx:0,cy:-40,r:160,fill:glow('#fff0b0'),opacity:.8,style:'mix-blend-mode:screen'},g);
 E('ellipse',{cx:0,cy:-10,rx:70,ry:28,fill:'#e8b83a'},g);E('path',{d:'M-56 -14Q0 -70 56 -14Z',fill:'#f4e8c8'},g);E('circle',{cx:0,cy:-46,r:26,fill:'#3a4a98'},g);E('circle',{cx:0,cy:-26,r:8,fill:'#ffe27a'},g);E('circle',{cx:-9,cy:-48,r:2.5,fill:'#fff'},g);E('circle',{cx:9,cy:-48,r:2.5,fill:'#fff'},g);
 A().push(l=>gl.setAttribute('opacity',.6+.25*Math.sin(l*3)));return g}
function ghat(y,n,c1,c2){for(let i=0;i<n;i++)E('rect',{x:0,y:y+i*26,width:1080,height:27,fill:i%2?c1:c2})}
// ---------- data
const JL=[["Pandalam","పందళం · అచన్కోవిల్ నది","Pathanamthitta district, Kerala","Palace of the king who raised Ayyappa (traditional)"],
["Pamba river","పంపా నది","Pathanamthitta district, Kerala","The baby Manikantha is found on its bank (traditional)"],
["Mahishi forest","మహిషి వధ","Forest near Sabarimala (traditional)","Manikantha defeats the demoness Mahishi (traditional)"],
["Erumely","ఎరుమేలి","Kottayam district, Kerala","Gateway to Sabarimala. Vavar Juma Masjid stands here"],
["Azhutha river","అళుతా నది","Forest route to Sabarimala","A stage of the traditional forest route (traditional)"],
["Karimala","కరిమల","Forest route to Sabarimala","Steep climb on the traditional route (traditional)"],
["Pamba","పంపా స్నానం","Pamba, Pathanamthitta district","Pilgrims bathe in the river before the climb"],
["18 Steps","పద్దెనిమిది మెట్లు","Sabarimala","Only pilgrims with the 41-day vratam and irumudi climb"],
["Sabarimala","శబరిమల","1,260 m · Periyar National Park, Kerala","Makaravilakku flame is lit by people (Devaswom Board, 2011)"]];
const LL=[[9.22,76.68],[9.37,77.07],[9.58,77.12],[9.48,76.87],[9.52,76.98],[9.46,77.04],[9.37,77.07],[9.435,77.082],[9.435,77.082]];
// ---------- scenes
const SC=[];
SC[0]=function(){sky(['#2a2050','#d86a6a','#ffb070','#ffe6b0']);orb(250,700,80,'#fff3c4','#ffb066');ridge(5,980,60,'#7a5a6a',.5,1);ground(1070,'#8ab050','#3a6a2a');
 keralaTemple(700,1090,1.8,{roof:'#9a3a22'});keralaTemple(990,1100,.8,{roof:'#7a3a22'});palm(90,1110,1.3);palm(180,1120,1);palm(1030,1130,.9);palm(430,1110,1.1);
 water(1170,'#e0807a','#2a2a5a','#ffd9a0',6);glint(260,1190,300,'#ffe0a0');boat(250,1270,1,'#3a2a1e',true);birds(7,300,11);diyas(12,5);person(470,1160,.6,{crown:true})};
SC[1]=function(){sky(['#10204a','#3a6a9a','#ffcf9a','#fff0c8']);orb(540,640,70,'#fff6d0','#ffe0a0');ridge(3,900,110,'#2a5a4a',.9,1);ridge(7,990,80,'#1d4a3a',1,1);
 ground(1090,'#5a9a3a','#244a1a');banyan(110,1110,1.5);palm(970,1120,1.2);palm(880,1130,.9);water(1170,'#6ab0c0','#1a4a6a','#e8ffff',6);glint(540,1200,320,'#fff');
 const b=babyBundle(540,1170,1.3);A().push(l=>b.setAttribute('transform',`translate(540 ${1170+Math.sin(l*1.5)*5}) scale(1.3)`));
 const k=person(190,1190,.66,{crown:true,walk:1,vx:62,ph:0});mist(950,'#ffffff',.25,3);birds(6,300,13);diyas(8,6)};
SC[2]=function(){sky(['#06140e','#14382a','#2a5a4a']);ridge(4,780,130,'#0a2a1e',.9,1);for(let i=0;i<9;i++)pine(i*140-20,1000+(i%3)*40,1.5+(i%2)*.4,'#0a2a1a');banyan(60,1100,1.6,'#124a22');banyan(1000,1100,1.5,'#124a22');
 ground(1090,'#2a4a2a','#0a1a0a');mist(1000,'#a8e8c0',.25,4);orb(840,520,50,'#e8f0d0','#a8e8c0');
 const t=tiger(0,1200,1.1,{run:1});A().push(l=>t.setAttribute('transform',`translate(${-200+l*300} 1200) scale(1.1)`));
 mahishi(860,1170,.9);stars(40,9);diyas(16,7)};
SC[3]=function(){sky(['#2a2a5a','#b86a8a','#ffb070','#ffe2a0']);orb(540,760,70,'#fff0b0','#ff9a4a');ridge(2,980,70,'#6a5a6a',.5,1);ground(1070,'#caa66a','#7a5a32');
 keralaTemple(200,1090,1.3,{roof:'#9a3a22'});mosque(840,1090,1.3);palm(60,1120,1);palm(1040,1130,1);
 for(let i=0;i<5;i++){swami(380+i*60,1230+(i%2)*14,.52,{walk:1,ph:i,vx:0});}
 const cl2=['#ff4a8a','#4acaff','#ffd24a','#7aff6a','#ff8a2a'];const pf=cl2.map(c=>E('circle',{r:6,fill:c,opacity:.0}));A().push(l=>pf.forEach((e,i)=>{const u=(l*.8+i*.2)%1;e.setAttribute('cx',520+Math.sin(i*2+l*2)*150);e.setAttribute('cy',1120-u*160);e.setAttribute('opacity',(1-u)*.9)}));
 birds(5,300,17);diyas(12,8)};
SC[4]=function(){sky(['#0d2a3a','#2a6a7a','#9bd8c0','#e8f0c0']);ridge(3,820,160,'#1f5a4a',.9,1);ridge(7,920,130,'#12402e',1,1);for(let i=0;i<7;i++)banyan(i*180-30,1000+(i%2)*30,1.2+(i%3)*.2,'#14502a');
 water(1060,'#2aa0a0','#0a3a4a','#bff',8);glint(540,1090,300,'#cff');boulders(6,1120,8,'#6a8a8a',.9);mist(900,'#e8ffe8',.25,3);
 for(let i=0;i<3;i++)swami(180+i*120,1210+i*10,.62,{walk:1,vx:48,ph:i*1.3});diyas(14,9)};
SC[5]=function(){sky(['#1a2a4a','#6a7ab0','#ffd0a0','#fff0c8']);orb(800,560,60,'#fff3c4','#ffcf8a');ridge(2,720,200,'#5a6a8a',.7,1);ridge(6,830,220,'#3a5a4a',.9,1);ridge(9,960,160,'#244a34',1,1);
 const tr=E('path',{d:'M120 1200Q420 1160 300 1080Q650 1040 520 960Q820 920 700 850Q900 820 820 760',stroke:'#e8d0a0','stroke-width':12,fill:'none','stroke-dasharray':'18 14','stroke-linecap':'round',opacity:.8});
 ground(1100,'#3a5a2a','#14240e');mist(880,'#ffffff',.3,4);mist(1020,'#ffffff',.25,3);
 const sw=[];for(let i=0;i<4;i++)sw.push(swami(0,0,.34,{walk:1,ph:i}));
 const pts=[[120,1200],[300,1080],[520,960],[700,850],[820,760]];A().push(l=>sw.forEach((g,i)=>{const u=cl((l*.16)+i*.0-i*.07,0,1)*(pts.length-1.001),k=Math.floor(u),f=u-k;const x=lerp(pts[k][0],pts[k+1][0],f),y=lerp(pts[k][1],pts[k+1][1],f);g.setAttribute('transform',`translate(${x} ${y-Math.abs(Math.sin(l*5+i))*6}) scale(.34)`)}));birds(5,300,19);diyas(8,10)};
SC[6]=function(){sky(['#0a1030','#1a2a5a','#4a4a8a','#c88a9a']);stars(60,12);orb(240,520,50,'#f4f0e0','#c8d8ff');ridge(4,860,120,'#14243a',.95,1);ground(1100,'#1a3a3a','#0a1a1a');
 water(900,'#2a5a7a','#0a1a3a','#cde',9);ghat(1130,4,'#8a8a9a','#6a6a7a');
 for(let i=0;i<14;i++){const d=E('circle',{r:9,fill:'#ffb347',style:'mix-blend-mode:screen'});const gl2=E('circle',{r:30,fill:glow('#ffb347'),style:'mix-blend-mode:screen',opacity:.8});A().push(l=>{const x=(60+i*80+l*28)%1100-20,y=980+(i%4)*38+Math.sin(l*2+i)*5;d.setAttribute('cx',x);d.setAttribute('cy',y);gl2.setAttribute('cx',x);gl2.setAttribute('cy',y)})}
 swami(300,1160,.7,{});swami(480,1180,.66,{ph:1});swami(700,1170,.7,{ph:2});birds(0,300,3);diyas(14,11)};
SC[7]=function(){sky(['#1a0f2a','#6a2a4a','#ff9a5a','#ffd9a0']);orb(540,520,80,'#fff3c4','#ffb066');ridge(5,700,120,'#3a2a4a',.7,1);
 const n=18,rows=[];keralaTemple(540,850,1.0,{wall:'#f0d9a0',roof:'#c8921e'});
 for(let i=0;i<n;i++){const t=i/(n-1),y=1230-t*390,w=700-t*300,h=24+(1-t)*8;const g=G();E('rect',{x:540-w/2,y,width:w,height:h,fill:'#e8c078',stroke:'#7a4a1e','stroke-width':3},g);E('rect',{x:540-w/2,y:y+h-6,width:w,height:6,fill:'#a87a38'},g);const tx=E('text',{x:540,y:y+h-6,'font-size':18+(1-t)*8,fill:'#5a2a0e','text-anchor':'middle','font-family':'serif','font-weight':700},g);tx.textContent=i+1;const gl=E('rect',{x:540-w/2,y,width:w,height:h,fill:'#fff0a0',opacity:0,style:'mix-blend-mode:screen'},g);rows.push({g,gl,i})}
 const sw=swami(540,1250,.46,{walk:1});
 A().push(l=>{rows.forEach(r=>{const u=cl((l-.3-r.i*.13)/.25);r.gl.setAttribute('opacity',u*(1-cl((l-.3-r.i*.13-.3)/.5))*.9);r.g.setAttribute('opacity',cl((l-r.i*.03)/.2))});
  const p=cl((l-.3)/(18*.13)),y=1230-p*390;sw.setAttribute('transform',`translate(540 ${y+24}) scale(${.46-.18*p})`)});
 flames(300,1010,6,.4,40);flames(780,1010,6,.4,40);diyas(18,12)};
SC[8]=function(){sky(['#050514','#1a1a4a','#4a2a5a','#ff9a5a']);stars(90,25);orb(150,300,40,'#ffffff','#9ad8ff');ridge(4,860,140,'#1a1430',.9,1);ridge(8,960,110,'#0e0a1c',1,1);
 const fire=G();E('circle',{cx:860,cy:800,r:90,fill:glow('#ffb347'),style:'mix-blend-mode:screen'},fire);const ff=flameShape(fire,860,820,.9);A().push(l=>ff.setAttribute('transform',`translate(860 820) scale(.9 ${.9*(1+.18*Math.sin(l*8))})`));
 const sr=E('circle',{cx:860,cy:560,r:8,fill:'#e8f4ff',style:'mix-blend-mode:screen'});const sg=E('circle',{cx:860,cy:560,r:60,fill:glow('#cfe4ff'),style:'mix-blend-mode:screen'});A().push(l=>{const a=.7+.3*Math.sin(l*7);sr.setAttribute('opacity',a);sg.setAttribute('opacity',a*.8)});
 ground(1090,'#2a2438','#0a0810');keralaTemple(380,1100,1.9,{wall:'#e8d09a',roof:'#c8921e'});lampTower(120,1130,1.1);lampTower(960,1130,1.1);
 flames(380,1130,14,.45,56);for(let i=0;i<6;i++)swami(150+i*130,1280+(i%2)*14,.5,{ph:i});diyas(22,13)};

// ---------- map, hook, outro
const scenes=[];
function mk(fn,st,en){const root=G(sv),cam=G(root);CUR={g:cam,A:[],root,cam,st,en};scenes.push(CUR);fn();return CUR}
const hookParts={};
function hookScene(){sky(['#0f0a24','#4a2a5a','#d8605a','#ffb066']);stars(50,21);const hp=indiaOutline(null,90,230,1.4,3,.9);A().push(l=>hp.setAttribute('opacity',.9*eo(cl((l-.2)/1.2))));
 const [kx,ky]=mp(9.9,76.7,90,230,1.4);const pin=G(null,{transform:`translate(${kx} ${ky})`});const r1=E('circle',{r:30,fill:'none',stroke:'#ffd27a','stroke-width':4},pin),r2=E('circle',{r:30,fill:'none',stroke:'#ffd27a','stroke-width':4},pin);E('circle',{r:46,fill:glow('#ffb347'),style:'mix-blend-mode:screen'},pin);E('circle',{r:10,fill:'#fff3c4'},pin);
 const lab=E('text',{x:kx+60,y:ky+14,'font-size':50,'font-weight':700,fill:'#ffe3a8','font-family':'TE'});lab.textContent='కేరళ';
 const dayT=E('text',{x:830,y:400,'font-size':130,'font-weight':700,fill:'#ffd98a','text-anchor':'middle','font-family':'Georgia,serif'});const dayS=E('text',{x:830,y:450,'font-size':30,fill:'#ffe3a8','text-anchor':'middle','font-family':'Georgia,serif','letter-spacing':8});dayS.textContent='DAYS OF VRATAM';
 A().push(l=>{const u=cl((l-.4)/.6);pin.setAttribute('transform',`translate(${kx} ${ky}) scale(${lerp(.2,1,eb(u))})`);pin.setAttribute('opacity',u);[r1,r2].forEach((r,i)=>{const q=((l*.8+i*.5)%1);r.setAttribute('r',20+q*60);r.setAttribute('opacity',(1-q)*.8*u)});lab.setAttribute('opacity',cl((l-.9)/.3));
  const n=Math.min(41,Math.floor(cl((l-.6)/4.2)*41)+1);dayT.textContent=n;dayT.setAttribute('opacity',cl((l-.4)/.3));dayS.setAttribute('opacity',cl((l-.6)/.3))})}
const ring=[];
function outroScene(){sky(['#05040c','#1a1240','#3a1a5a']);stars(80,22);ayyappa(540,1180,1.5,{halo:330});
 for(let i=0;i<9;i++){const g=G();E('circle',{r:40,fill:glow('#ffb347'),style:'mix-blend-mode:screen'},g);flameShape(g,0,14,1.1);ring.push(g)}
 A().push(l=>ring.forEach((g,i)=>{const u=eb(cl((l-.3-i*.1)/.4))*(1-cl((l-(T.total-T.outro)+2.2)/1.2)),a=-Math.PI/2+i/9*6.2832+l*.12;g.setAttribute('transform',`translate(${540+Math.cos(a)*420} ${780+Math.sin(a)*260}) scale(${u*(1+.08*Math.sin(l*7+i))})`)}));diyas(12,23)}
mk(hookScene,0,T.hook);
for(let i=0;i<9;i++){const st=S[i],en=i<8?S[i+1]:T.outro;mk(SC[i],st,en)}
mk(outroScene,T.outro,T.total);
// mini-map: Kerala close-up with whole-India inset
const ui=G(sv),UIM=[775,150,226,257],MS=4.5,MC=[9.45,76.9];
const mm=G(ui);E('rect',{x:UIM[0]-24,y:UIM[1]-26,width:UIM[2]+48,height:UIM[3]+52,rx:26,fill:'#05040c',opacity:.55},mm);
const cp=E('clipPath',{id:'mmclip'},defs);E('rect',{x:UIM[0],y:UIM[1],width:UIM[2],height:UIM[3],rx:14},cp);
const mz=G(mm,{'clip-path':'url(#mmclip)'});
const cx0=UIM[0]+UIM[2]/2,cy0=UIM[1]+UIM[3]/2,c0=mp(MC[0],MC[1],0,0,MS),MX=cx0-c0[0],MY=cy0-c0[1];
indiaOutline(mz,MX,MY,MS,2,.9);
const dots=LL.map((p,i)=>{const[x,y]=mp(p[0],p[1],MX,MY,MS);const c=E('circle',{cx:x,cy:y,r:5,fill:'#ffffff',opacity:.25},mz);const gl2=E('circle',{cx:x,cy:y,r:18,fill:glow('#ffb347'),opacity:0,style:'mix-blend-mode:screen'},mz);return{c,gl2,x,y}});
const ping=E('circle',{r:10,fill:'none',stroke:'#ffd98a','stroke-width':3,opacity:0},mz);
E('rect',{x:UIM[0]-196,y:UIM[1]-10,width:150,height:170,rx:16,fill:'#05040c',opacity:.55},mm);indiaOutline(mm,UIM[0]-186,UIM[1]+4,.22,1.2,.9);{const q=mp(9.6,76.9,UIM[0]-186,UIM[1]+4,.22);E('circle',{cx:q[0],cy:q[1],r:5,fill:'#ffb347'},mm);E('circle',{cx:q[0],cy:q[1],r:12,fill:'none',stroke:'#ffd98a','stroke-width':2},mm)}
const idxAt=t=>{let k=-1;for(let i=0;i<9;i++)if(t>=S[i])k=i;return k};
function render(t,cover){
 const inHook=cover||t<T.hook,inOutro=!cover&&t>=T.outro,k=cover?-1:idxAt(t);
 scenes.forEach((sc,ix)=>{let vis=false,l=0,op=1;
  if(cover){vis=ix===0;l=4.6}else{const st=sc.st-(ix?.4:0);if(t>=st&&t<sc.en+.02){vis=true;l=t-st;op=ix?cl((t-st)/.4):1}}
  sc.root.style.display=vis?'':'none';if(!vis)return;sc.root.setAttribute('opacity',op);
  const dur=sc.en-sc.st+.4;const z=1+.09*cl(l/dur);sc.cam.setAttribute('transform',`translate(0 100) translate(540 640) scale(${z}) translate(-540 -640)`);sc.A.forEach(f=>f(l))});
 const showMap=!inHook&&!inOutro;mm.setAttribute('opacity',showMap?1:0);
 dots.forEach((d,i)=>{const lit=k>=i;d.c.setAttribute('fill',lit?'#ffb347':'#fff');d.c.setAttribute('opacity',lit?1:.25);d.c.setAttribute('r',k===i?8:5);d.gl2.setAttribute('opacity',lit?.9:0)});
 if(k>=0&&showMap){ping.setAttribute('cx',dots[k].x);ping.setAttribute('cy',dots[k].y);const u=((t-S[k])*1.2)%1;ping.setAttribute('r',10+u*26);ping.setAttribute('opacity',(1-u)*.9)}else ping.setAttribute('opacity',0);
 const hk=$('hk'),hk2=$('hk2'),num=$('num'),nm=$('nm'),te=$('te'),pl=$('pl'),fam=$('fam');
 [hk,hk2,num,nm,te,pl,fam].forEach(e=>{e.style.opacity=0;e.innerHTML=''});$('title').style.opacity=inHook&&!cover?0:.9;hk.style.top='1360px';
 if(inHook){const l=cover?9:t;hk.innerHTML='41 DAYS → 18 STEPS';hk.style.fontSize='80px';hk.style.opacity=eo(cl((l-.2)/.5));hk.style.transform=`scale(${lerp(.85,1,eb(cl((l-.2)/.5)))})`;hk2.innerHTML='Only those who keep the vratam may climb.<br><span style="color:#ffd98a">శబరిమల అయ్యప్ప యాత్ర</span>';hk2.style.top='1490px';hk2.style.opacity=eo(cl((l-1.6)/.5))}
 else if(inOutro){const l=t-T.outro,fade=1-cl((l-(T.total-T.outro)+2)/1);hk.style.fontSize='88px';hk.innerHTML=`Swamiye<br><span style="color:#ffd98a">Saranam Ayyappa</span>`;hk.style.opacity=eo(cl((l-.3)/.4))*fade;hk.style.transform=`scale(${lerp(.85,1,eb(cl((l-.3)/.5)))})`;hk2.style.top='1600px';hk2.innerHTML='Comment it · Save it for your yatra<br>స్వామియే శరణం అయ్యప్ప';hk2.style.opacity=eo(cl((l-2)/.5))*fade}
 else if(k>=0){const p=JL[k],l=t-S[k];
  num.innerHTML=`${String(k+1).padStart(2,'0')} <span style="font-size:24px;opacity:.7">/ 9</span>`;num.style.opacity=cl(l/.2);
  nm.textContent=p[0];nm.style.fontSize=p[0].length>13?'92px':'112px';nm.style.opacity=cl(l/.2);nm.style.transform=`translateY(${(1-eb(cl(l/.5)))*50}px) scale(${lerp(.85,1,eb(cl(l/.5)))})`;
  te.textContent=p[1];te.style.opacity=eo(cl((l-.35)/.3));pl.textContent=p[2];pl.style.opacity=eo(cl((l-.5)/.3));pl.style.fontSize=p[2].length>34?'38px':'46px';
  fam.textContent=p[3];fam.style.opacity=eo(cl((l-.9)/.4));fam.style.color=/traditional/.test(p[3])?'#ffd98a':'#f3e3d0'}}
window.render=render;window.DUR=T.total;window.ready=true;render(0);
</script></body></html>
