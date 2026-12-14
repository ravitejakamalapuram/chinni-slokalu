// ---------- Rama characters and props
function person(x,y,s=1,o={}){
 const sk=o.skin||'#4f7fd0',cth=o.cloth||'#f2b632',fl=o.flip?-1:1;
 const g=G(null,{transform:`translate(${x} ${y}) scale(${fl*s} ${s})`});const body=G(g);
 if(o.bow){E('path',{d:'M-30 -330L-52 -250L-30 -170',stroke:'#7a4a1e','stroke-width':0,fill:'none'},body);E('rect',{x:-44,y:-300,width:14,height:110,rx:6,fill:'#7a4a1e',transform:'rotate(18 -37 -250)'},body)}
 E('rect',{x:-24,y:-120,width:19,height:120,rx:8,fill:o.female?'#e8b88a':sk},body);E('rect',{x:5,y:-120,width:19,height:120,rx:8,fill:o.female?'#e8b88a':sk},body);
 if(o.female)E('path',{d:'M-44 -250L44 -250L68 -8L-68 -8Z',fill:cth},body);else E('path',{d:'M-36 -178L36 -178L44 -64L0 -44L-44 -64Z',fill:cth},body);
 E('path',{d:'M-36 -178L-30 -292Q0 -308 30 -292L36 -178Z',fill:o.female?(o.top||'#e8607a'):sk},body);
 if(!o.female)E('path',{d:'M-26 -288Q0 -222 26 -288',stroke:'#f4f0e6','stroke-width':6,fill:'none'},body);
 else E('path',{d:'M-14 -290Q30 -240 60 -140',stroke:o.top||'#e8607a','stroke-width':10,fill:'none'},body);
 const hd=G(body);E('circle',{cx:0,cy:-330,r:32,fill:o.female?'#e8b88a':sk},hd);
 if(o.crown)E('path',{d:'M-30 -346L-28 -396L-13 -372L0 -406L13 -372L28 -396L30 -346Z',fill:'#f2c230',stroke:'#fff0a0','stroke-width':2},hd);
 else{E('path',{d:'M-34 -338Q0 -392 34 -338Q22 -362 0 -362Q-22 -362 -34 -338Z',fill:'#2a1a12'},hd);E('circle',{cx:0,cy:-384,r:15,fill:'#2a1a12'},hd)}
 E('path',{d:'M0 -352L0 -342',stroke:'#c1121f','stroke-width':4,'stroke-linecap':'round'},hd);
 const eyes=[-11,11].map(ex=>E('ellipse',{cx:ex,cy:-330,rx:5,ry:3.2,fill:'#fff'},hd));[-11,11].forEach(ex=>E('circle',{cx:ex+1,cy:-330,r:1.8,fill:'#1a1a1a'},hd));
 E('path',{d:'M-8 -316Q0 -310 8 -316',stroke:'#3a1a1a','stroke-width':2.5,fill:'none','stroke-linecap':'round'},hd);
 const arm=G(body);E('path',{d:'M28 -276Q76 -250 68 -330',stroke:o.female?'#e8b88a':sk,'stroke-width':16,fill:'none','stroke-linecap':'round'},arm);
 if(o.bow){E('path',{d:'M74 -450Q160 -290 74 -130',stroke:'#e8b83a','stroke-width':8,fill:'none','stroke-linecap':'round'},arm);E('path',{d:'M74 -450L74 -130',stroke:'#fff',opacity:.7,'stroke-width':2},arm)}
 A().push(l=>{const w=o.walk?Math.abs(Math.sin(l*5+(o.ph||0)))*12:Math.abs(Math.sin(l*1.6+(o.ph||0)))*3;const dx=o.vx?o.vx*l:0;g.setAttribute('transform',`translate(${x+dx} ${y-w}) scale(${fl*s*(1+.006*Math.sin(l*2))} ${s})`);if(o.walk)body.setAttribute('transform',`rotate(${Math.sin(l*5+(o.ph||0))*2.2} 0 0)`);hd.setAttribute('transform',`rotate(${Math.sin(l*1.1+(o.ph||0))*2} 0 -300)`);eyes.forEach(e=>e.setAttribute('ry',Math.sin(l*1.3+(o.ph||0)*3)>.97?.6:3.2));if(o.armUp)arm.setAttribute('transform',`rotate(${Math.sin(l*3)*8} 28 -276)`)});return g}
function hanuman(x,y,s=1,o={}){const fl=o.flip?-1:1;const g=G(null,{transform:`translate(${x} ${y}) scale(${fl*s} ${s})`});
 const tail=E('path',{d:'M-30 -70Q-170 -80 -150 -240Q-140 -330 -70 -310',stroke:'#d8782a','stroke-width':20,fill:'none','stroke-linecap':'round'},g);
 E('ellipse',{cx:0,cy:-40,rx:70,ry:34,fill:'#c8642a'},g);E('ellipse',{cx:6,cy:-160,rx:52,ry:92,fill:'#e0842e'},g);
 E('path',{d:'M-46 -120L46 -120L50 -80L-50 -80Z',fill:'#f2b632'},g);
 E('circle',{cx:14,cy:-285,r:40,fill:'#e0842e'},g);E('ellipse',{cx:26,cy:-278,rx:26,ry:25,fill:'#f0b070'},g);
 E('circle',{cx:-24,cy:-290,r:12,fill:'#e0842e'},g);E('path',{d:'M-8 -312L14 -352L36 -312Z',fill:'#f2c230'},g);
 E('circle',{cx:18,cy:-284,r:4,fill:'#1a1a1a'},g);E('circle',{cx:38,cy:-284,r:4,fill:'#1a1a1a'},g);E('path',{d:'M16 -266Q28 -258 40 -266',stroke:'#5a1a1a','stroke-width':3,fill:'none'},g);
 E('path',{d:'M-40 -190Q10 -150 40 -200',stroke:'#e0842e','stroke-width':18,fill:'none','stroke-linecap':'round'},g);E('circle',{cx:40,cy:-204,r:12,fill:'#f0b070'},g);
 const mace=G(g);E('rect',{x:-96,y:-250,width:10,height:200,rx:4,fill:'#7a4a1e'},mace);E('circle',{cx:-91,cy:-262,r:30,fill:'#e8b83a',stroke:'#fff0a0','stroke-width':3},mace);
 A().push(l=>{tail.setAttribute('d',`M-30 -70Q-170 -80 ${-150+Math.sin(l*2)*12} -240Q-140 -330 ${-70+Math.sin(l*2)*8} -310`);g.setAttribute('transform',`translate(${x} ${y+Math.sin(l*1.8)*3}) scale(${fl*s} ${s})`)});return g}
function deer(x,y,s=1,o={}){const g=G(null,{transform:`translate(${x} ${y}) scale(${s})`});const gold='#f2b81c';
 const legs=[-50,-26,30,54].map(lx=>E('rect',{x:lx-5,y:-70,width:10,height:72,rx:5,fill:'#d89a10'},g));
 E('ellipse',{cx:0,cy:-86,rx:72,ry:34,fill:gold},g);E('path',{d:'M44 -100Q70 -150 84 -150L110 -140L104 -120L80 -118Q66 -96 56 -82Z',fill:gold},g);
 E('circle',{cx:106,cy:-136,r:4,fill:'#222'},g);E('path',{d:'M92 -150L84 -190L104 -172L108 -202L116 -168',stroke:'#fff0a0','stroke-width':4,fill:'none'},g);
 for(let i=0;i<7;i++)E('circle',{cx:-50+i*17,cy:-90+(i%2)*14,r:4,fill:'#fff6c8'},g);
 const gl=E('circle',{cx:0,cy:-86,r:130,fill:glow('#ffe27a'),opacity:.5,style:'mix-blend-mode:screen'},g);
 A().push(l=>{legs.forEach((e,i)=>e.setAttribute('transform',`rotate(${Math.sin(l*9+i*1.6)*22} ${[-50,-26,30,54][i]} -70)`));gl.setAttribute('opacity',.35+.2*Math.sin(l*5))});return g}
function ravana(x,y,s=1){const g=G(null,{transform:`translate(${x} ${y}) scale(${s})`});
 E('path',{d:'M-90 0L-70 -230Q0 -270 70 -230L90 0Z',fill:'#241638'},g);E('rect',{x:-130,y:-210,width:50,height:14,rx:7,fill:'#241638',transform:'rotate(-30 -90 -200)'},g);E('rect',{x:80,y:-210,width:50,height:14,rx:7,fill:'#241638',transform:'rotate(30 90 -200)'},g);
 E('path',{d:'M-84 -180L-170 -250M84 -180L170 -250M-80 -140L-180 -160M80 -140L180 -160',stroke:'#241638','stroke-width':16,fill:'none','stroke-linecap':'round'},g);
 const hs=[];const pos=[[0,-330],[-50,-310],[50,-310],[-95,-290],[95,-290],[-30,-385],[30,-385],[-75,-365],[75,-365],[0,-440]];
 pos.forEach((p,i)=>{const h=G(g);E('circle',{cx:p[0],cy:p[1],r:26,fill:'#3a2352'},h);E('path',{d:`M${p[0]-22} ${p[1]-14}L${p[0]-14} ${p[1]-50}L${p[0]}${p[1]-26}L${p[0]+14} ${p[1]-50}L${p[0]+22} ${p[1]-14}Z`,fill:'#e8b838'},h);E('circle',{cx:p[0]-9,cy:p[1]+2,r:3.5,fill:'#ff4a2a'},h);E('circle',{cx:p[0]+9,cy:p[1]+2,r:3.5,fill:'#ff4a2a'},h);hs.push(h)});
 return{g,hs}}
function hut(x,y,s=1){const g=G(null,{transform:`translate(${x} ${y}) scale(${s})`});E('rect',{x:-70,y:-90,width:140,height:90,fill:'#8a6a3a'},g);E('path',{d:'M-110 -80L0 -200L110 -80Z',fill:'#b89a50',stroke:'#7a5a2a','stroke-width':3},g);E('rect',{x:-18,y:-60,width:36,height:60,fill:'#2a1608'},g);const lm=E('circle',{cx:0,cy:-30,r:60,fill:glow('#ffcf6e'),opacity:.5,style:'mix-blend-mode:screen'},g);A().push(l=>lm.setAttribute('opacity',.4+.2*Math.sin(l*3)));return g}
function boulders(seed,y,n,col,sc=1){const R=rng(seed);for(let i=0;i<n;i++){const x=R()*1160-40,w=(70+R()*130)*sc,h=w*(.55+R()*.35);const g=G();E('ellipse',{cx:x,cy:y-h*.4+R()*30,rx:w,ry:h,fill:col},g);E('ellipse',{cx:x-w*.25,cy:y-h*.75+R()*30,rx:w*.5,ry:h*.35,fill:'#fff',opacity:.1},g)}}
function fireworks(n,seed){const R=rng(seed);const bs=[];for(let b=0;b<n;b++){const cx=120+R()*840,cy=250+R()*350,t0=.3+b*.55,col=['#ffd27a','#ff7a7a','#9ad8ff','#c8ff9a'][b%4];const ps=[];for(let i=0;i<18;i++)ps.push(E('circle',{r:3.5,fill:col,opacity:0,style:'mix-blend-mode:screen'}));bs.push({cx,cy,t0,ps})}
 A().push(l=>bs.forEach(b=>{const u=cl((l-b.t0)/1.3);b.ps.forEach((p,i)=>{const a=i/18*6.283,r=eo(u)*(110+(i%3)*25);p.setAttribute('cx',b.cx+Math.cos(a)*r);p.setAttribute('cy',b.cy+Math.sin(a)*r+u*u*40);p.setAttribute('opacity',u>0&&u<1?1-u:0)})}))}
// ---------- scenes
const SC=[];
SC[0]=function(){sky(['#3a2a5a','#d8607a','#ffa860','#ffe2a0']);orb(280,760,80,'#fff3c4','#ffb066');ridge(5,980,60,'#8a5a4a',.5,1);
 ground(1040,'#d8b47a','#8a6a3a');nagara(720,1050,1.7,{wall:'#ecd09a',trim:'#fff3c4',flag:'#ff8a1f'});nagara(980,1060,.8,{wall:'#e0c08a',flag:'#ff8a1f'});palm(90,1090,1.1);palm(1010,1120,.8);
 water(1160,'#e0807a','#3a2a5a','#ffd9a0',6);glint(300,1180,300,'#ffe0a0');boat(230,1250,1,'#3a2a1e',true);birds(7,300,11);diyas(14,5);
 person(430,1140,.62,{crown:true,bow:true})};
SC[1]=function(){sky(['#0d2a1e','#2f6a4a','#9bd08a','#e8f0b0']);ridge(3,820,200,'#2a6a4a',.9,1);ridge(7,930,170,'#1d5a3a',1,1);banyan(120,1090,1.5);banyan(960,1100,1.4);
 ground(1080,'#4a8a3a','#1d4a1d');hut(800,1100,1.4);water(1200,'#2a8a8a','#0a3a3a','#bff',5);mist(900,'#e8ffe0',.2,3);
 person(260,1150,.62,{skin:'#d8a070',cloth:'#6aa05a',bow:true,ph:1});person(420,1140,.66,{cloth:'#c8a060',bow:true});person(560,1150,.6,{female:true,cloth:'#c8a060',top:'#6a9a5a',ph:2});
 const b=E('ellipse',{rx:12,ry:8,fill:'#f2c200'});A().push(l=>{b.setAttribute('cx',540+Math.cos(l*2)*260);b.setAttribute('cy',500+Math.sin(l*3)*60);b.setAttribute('rx',12+Math.sin(l*14)*5)});diyas(10,6)};
SC[2]=function(){sky(['#06140e','#14382a','#3a6a4a']);ridge(4,780,130,'#0a2a1e',.9,1);for(let i=0;i<9;i++)pine(i*140-20,1000+(i%3)*40,1.5+(i%2)*.4,'#0a2a1a');for(let i=0;i<5;i++)banyan(80+i*250,1100,1.4+(i%2)*.3,'#124a22');
 ground(1090,'#2a4a2a','#0a1a0a');mist(1000,'#a8e8c0',.25,4);
 person(160,1190,.6,{skin:'#d8a070',cloth:'#6aa05a',bow:true,walk:1,vx:44,ph:0});person(330,1180,.66,{cloth:'#c8a060',bow:true,walk:1,vx:44,ph:1});person(460,1190,.58,{female:true,cloth:'#c8a060',top:'#6a9a5a',walk:1,vx:44,ph:2});diyas(28,7)};
SC[3]=function(){sky(['#2a1a3a','#8a3a5a','#ff9a5a','#ffd9a0']);orb(850,780,60,'#ffe0a0','#ff8a3a');ridge(2,950,120,'#3a2040',.8,1);ground(1060,'#6a8a3a','#2a4a1a');
 [90,300,780,980].forEach((x,i)=>banyan(x,1090,1.1+(i%2)*.25,'#2a6a2a'));banyan(540,1090,1.5,'#2a6a2a');hut(540,1110,.8);
 water(1200,'#e0807a','#3a2a5a','#ffd9a0',5);birds(6,300,15);
 const d=deer(0,1150,.9);A().push(l=>d.setAttribute('transform',`translate(${-160+l*300} ${1150-Math.abs(Math.sin(l*4.5))*40}) scale(.9)`));diyas(10,8)};
SC[4]=function(){sky(['#16224a','#5a7ab0','#ffd9b0','#ffe9c8']);orb(820,620,60,'#fff3c4','#ffcf8a');boulders(3,900,10,'#a8704a',1.1);boulders(5,1010,12,'#c08a5a',1);
 gopuram(800,1030,.95,5,{wall:'#b8906a',trim:'#e8d0a0'});ground(1080,'#b89060','#6a4a2a');boulders(8,1130,6,'#9a6a40',.8);water(1220,'#3a8aa0','#0a3a5a','#cff',5);
 hanuman(330,1170,.78);person(620,1160,.7,{crown:true,bow:true,flip:true});birds(5,300,17)};
SC[5]=function(){sky(['#1a2a5a','#e0607a','#ffb066','#ffe2a0']);orb(540,830,70,'#fff0b0','#ff9a4a');water(850,'#e0907a','#2a3a6a','#ffd9a0',7);glint(540,880,360,'#ffe0a0');
 ground(1120,'#e8d0a0','#a08a5a');gopuram(250,1130,1.15,7,{wall:'#c9553a',trim:'#ffe0a0'});palm(900,1140,1.1);palm(990,1150,.8);lingam(660,1210,.7,{glow:'#ffcf8a'});person(820,1210,.62,{crown:true,flip:true});birds(6,300,19);diyas(14,9)};
SC[6]=function(){sky(['#1a1240','#6a2a6a','#e0607a','#ffb066']);orb(540,700,70,'#fff3c4','#ffb066');water(740,'#e0807a','#1a2a5a','#ffd9a0',8);glint(540,780,320,'#ffe0a0');
 const st=[];for(let i=0;i<40;i++){const t=i/39,y=790+Math.pow(t,1.7)*520,sz=14+t*70,x=780-Math.pow(t,.9)*460+Math.sin(t*9)*8;const e=G();E('ellipse',{cx:x,cy:y,rx:sz*(1.1+(i%3)*.15),ry:sz*.42,fill:i%3?'#c8b090':'#a89070',stroke:'#6a5a40','stroke-width':2},e);E('ellipse',{cx:x-sz*.25,cy:y-sz*.12,rx:sz*.5,ry:sz*.15,fill:'#fff',opacity:.2},e);st.push(e)}
 A().push(l=>st.forEach((e,i)=>{const u=cl((l-i*.07)/.3);e.setAttribute('opacity',u);e.style.transform=`translateY(${(1-eo(u))*-40}px)`}));
 hanuman(130,1290,.6,{});hanuman(930,1180,.4,{flip:true});birds(6,300,23);diyas(12,10)};
SC[7]=function(){sky(['#1a0508','#6a0f1a','#d8402a','#ff9a4a']);ridge(4,900,100,'#2a0a12',1,1);gopuram(180,1030,.85,6,{wall:'#e8b838',trim:'#fff0b0'});gopuram(900,1040,.9,6,{wall:'#e8b838',trim:'#fff0b0'});ground(1070,'#4a1018','#1a0408');
 const rv=ravana(540,1110,1.2);person(160,1190,.78,{crown:true,bow:true});
 const ar=E('rect',{x:0,y:0,width:140,height:8,rx:4,fill:'#fff6c0',style:'mix-blend-mode:screen'});const fl=E('circle',{cx:540,cy:800,r:200,fill:glow('#fff6c0'),opacity:0,style:'mix-blend-mode:screen'});
 A().push(l=>{const u=cl((l-1.2)/.7);ar.setAttribute('x',330+u*190);ar.setAttribute('y',868);ar.setAttribute('opacity',u>0&&u<1?1:0);const hit=cl((l-1.9)/.3);fl.setAttribute('opacity',hit*(1-cl((l-2.3)/.8))*1);rv.hs.forEach((h,i)=>h.setAttribute('opacity',1-cl((l-2.0-i*.05)/.5)));rv.g.setAttribute('opacity',1-.5*cl((l-2.4)/1))});
 diyas(22,11)};
SC[8]=function(){sky(['#050514','#1a1a4a','#4a2a5a']);stars(90,25);fireworks(7,3);ground(1060,'#2a2438','#0a0810');nagara(540,1070,1.9,{wall:'#ecd09a',trim:'#fff3c4',flag:'#ff8a1f'});nagara(150,1080,.9,{wall:'#e0c08a',flag:'#ff8a1f'});nagara(930,1080,.9,{wall:'#e0c08a',flag:'#ff8a1f'});
 flames(540,1110,16,.5,60);flames(540,1260,16,.5,60);person(300,1210,.66,{skin:'#d8a070',cloth:'#6aa05a'});person(430,1200,.7,{crown:true,bow:true});person(560,1210,.62,{female:true,cloth:'#4aa06a',top:'#e8607a',crown:true});hanuman(790,1220,.7,{flip:true});diyas(18,12)};
