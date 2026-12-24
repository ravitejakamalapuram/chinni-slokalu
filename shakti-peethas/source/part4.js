// ---------- the 18 scenes
const MX=540,MY=790,MS=0.9;
const SC=[];
// 1 Shankari - Trincomalee, Koneswaram on Swami Rock, sunrise over the sea
SC[0]=()=>{sky(['#2a2a6a','#e8688a','#ffc27a']);orb(330,850,64,'#fff1b8','#ffcf8a');ridge(2,880,40,'#7a5a8a',.5);water(870,'#2a7f9a','#0b3a5b','#fff');glint(330,880,200,'#ffe9a8');
 const r=E('path',{d:'M560 1130L600 820L680 740L800 720L960 740L1100 800L1100 1130Z',fill:'#6a4a3a'});E('path',{d:'M600 820L680 740L800 720L960 740L1100 800L1100 840L900 820L700 840Z',fill:'#8a6a4a'});
 rise(gopuram(850,730,.8,6,{wall:'#f4efe4',trim:'#d62828',w:200}),.1);palm(640,800,.7);palm(1020,790,.8);palm(980,800,.55);
 birds(7,260,3,'#fff');maa(MX,MY,MS,{sari:'#0f8fa8',sari2:'#ffd27a',halo:'#9fe8ff',lotus:'#ffe3f0',crown:'moon',hands:['lotus','conch','boon','coins'],gem:'#2ec4b6'});
 boat(230,1000,.9,'#5a3a22');ground(1100,'#e8c88a','#b8884a');for(let i=0;i<5;i++){const w=E('path',{fill:'none',stroke:'#fff','stroke-width':4,opacity:.7});A().push(l=>{const y=1090+i*8;w.setAttribute('d',`M0 ${y}`+Array.from({length:28},(_,k)=>`L${k*40} ${y+Math.sin(k*.9+l*2+i)*5}`).join(''))})}
 palm(90,1150,.9);diyas(10,1)};
// 2 Kamakshi - Kanchipuram, silk and golden vimana, temple tank
SC[1]=()=>{sky(['#f09a5a','#f8c987','#fff0c8']);orb(840,330,70,'#fff6d0','#ffd890');ridge(4,930,50,'#c98a6a',.35);
 rise(gopuram(170,990,.85,8,{wall:'#b8472f',trim:'#ffe0a0'}),.05);water(990,'#6fbfd0','#2d7f95','#fff',4);
 rise(vimana(880,1000,1.0),.15);for(const x of[80,280])E('rect',{x,y:990,width:12,height:230,fill:'#8a5a2a'});
 const c=['#d6336c','#f2a900','#2a9d8f','#7b2cbf','#e63946','#1d8a4a'];const fl=[];for(let i=0;i<22;i++)fl.push(E('path',{fill:c[i%6]}));
 A().push(l=>fl.forEach((f,i)=>{const x=30+i*47,y=250+Math.sin(i*.9)*0+(i%2?0:0)+Math.sin(i/21*3.14)*60+130;const sw=Math.sin(l*2.5+i)*5;f.setAttribute('d',`M${x} ${y}L${x+34} ${y+8}L${x+17+sw} ${y+62}Z`)}));E('path',{d:'M0 380Q540 520 1080 380',stroke:'#fff','stroke-width':3,fill:'none',transform:'translate(0 -120)'});
 maa(MX,MY,MS,{sari:'#c1121f',sari2:'#ffd27a',blouse:'#2a9d8f',halo:'#ffcf6e',crown:'moon',hands:['bow','noose','goad','parrot'],gem:'#e0143c',lotus:'#ffd9e6'});
 ground(1090,'#d8a96a','#9a6a3a');banyan(70,1150,.7,'#2f7a2f');diyas(10,2)};
// 3 Chamundeshwari - Mysuru, Chamundi hill, Nandi, palace lights
SC[2]=()=>{sky(['#2b1b4f','#b4476b','#f7a35c']);stars(30,5);orb(820,820,60,'#ffd9a0','#ff9a6a');
 const pal=G();E('rect',{x:60,y:960,width:360,height:90,fill:'#e8d4a8'},pal);for(const[dx,h]of[[120,70],[240,110],[360,70]]){E('ellipse',{cx:dx,cy:960,rx:36,ry:h/1.6,fill:'#e8c070'},pal);E('rect',{x:dx-3,y:960-h-20,width:6,height:24,fill:'#ffd27a'},pal)}for(let i=0;i<22;i++)E('circle',{cx:70+i*16,cy:1000,r:3.5,fill:'#fff3a8'},pal);
 E('path',{d:'M380 1120C440 960 560 760 730 640C790 600 840 610 900 650C980 710 1060 900 1100 1120Z',fill:'#1f5a3a'});E('path',{d:'M730 640C790 600 840 610 900 650C960 700 1010 790 1060 900C960 820 860 760 730 640Z',fill:'#2b7a4a',opacity:.6});
 rise(gopuram(815,650,.62,7,{wall:'#c86a2a',trim:'#ffe0a0'}),.05);
 const n=G(null,{transform:'translate(1000 1000) scale(.8)'});E('ellipse',{cx:0,cy:-36,rx:90,ry:44,fill:'#18141c'},n);E('circle',{cx:-70,cy:-100,r:34,fill:'#18141c'},n);E('path',{d:'M-90 -122Q-120 -160 -100 -172M-52 -122Q-30 -170 -48 -176',stroke:'#cfc7b0','stroke-width':8,fill:'none'},n);E('ellipse',{cx:-10,cy:-82,rx:34,ry:28,fill:'#2a2430'},n);for(let i=0;i<10;i++)E('circle',{cx:560+i*38,cy:1020-i*26,r:3.6,fill:'#ffd27a',style:'mix-blend-mode:screen'});
 maa(MX,MY,MS,{sari:'#8c1c13',sari2:'#ffcf5a',halo:'#ff9a6a',crown:'flame',third:1,vah:'lion',hands:['trishul','sword','skull','damaru'],gem:'#ff4d4d',lotus:'#f9b3a0'});
 ground(1110,'#2a3a28','#10200f');diyas(12,3)};
// 4 Shrinkhala - misty river bank, old brick temple, great chain
SC[3]=()=>{sky(['#7bbfa8','#cfe8d8','#f4f1d0']);orb(260,380,60,'#fffbe0','#ffffcc');ridge(6,900,120,'#3a7a5a',.6);ridge(7,960,90,'#2a5a3f',.85);
 rise(nagara(850,1030,1.0,{wall:'#b8583a',trim:'#e8a878',h:300,flag:'#fff'}),.1);water(1030,'#6fb0a0','#2f6a5a','#fff',4);mist(940,'#fff',.35,3);
 maa(MX,MY,MS,{sari:'#2f8f5a',sari2:'#dfe6ee',halo:'#cfe8ff',crown:'tall',hands:['chain','lotus','boon','chain'],gem:'#cfd6de',lotus:'#e0f5e8'});
 const ch=[];for(let i=0;i<22;i++)ch.push(E('ellipse',{rx:13,ry:8,fill:'none',stroke:'#dfe6ee','stroke-width':5}));E('rect',{x:70,y:960,width:14,height:260,fill:'#5a3a22'});E('rect',{x:980,y:960,width:14,height:260,fill:'#5a3a22'});
 A().push(l=>ch.forEach((c,i)=>{const u=i/21,x=77+u*910,y=980+Math.sin(u*3.14)*160+Math.sin(l*1.2+i*.3)*5;c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('transform',`rotate(${i%2?90:20} ${x} ${y})`)}));
 palm(180,1180,.6,'#2a6a3a');diyas(8,4)};
// 5 Jogulamba - Alampur, Navabrahma temples on the Tungabhadra
SC[4]=()=>{sky(['#6b3a6b','#f0825a','#ffd08a']);orb(250,860,70,'#fff0c0','#ffb060');ridge(8,930,60,'#7a4a5a',.5);
 rise(nagara(180,1020,.8,{wall:'#c98a5a',trim:'#ffe0b0',h:250,noflag:1}),.05);rise(nagara(900,1010,1.0,{wall:'#c98a5a',trim:'#ffe0b0',h:300,noflag:1}),.12);rise(nagara(1020,1060,.6,{wall:'#b87a4a',trim:'#ffe0b0',h:200,noflag:1}),.2);
 water(1020,'#d9824a','#7a3f4a','#ffe0b0',5);glint(250,1040,160,'#ffe9a8');
 for(const[x,y,s]of[[90,1100,1],[420,1160,.7],[1000,1150,1.2]])E('ellipse',{cx:x,cy:y,rx:70*s,ry:30*s,fill:'#4a3030'});
 const cb=G(null);E('ellipse',{cx:0,cy:0,rx:54,ry:14,fill:'#8a5a2a'},cb);E('circle',{cx:0,cy:-24,r:14,fill:'#2a1a10'},cb);E('rect',{x:-8,y:-12,width:16,height:14,fill:'#d6336c'},cb);E('rect',{x:20,y:-40,width:4,height:44,fill:'#4a3020'},cb);A().push(l=>cb.setAttribute('transform',`translate(${420+Math.sin(l*.6)*20} ${1090+Math.sin(l*1.5)*3})`));
 maa(MX,MY,MS,{sari:'#b3201c',sari2:'#ffd27a',halo:'#ff9a5a',crown:'hair',lizardCrown:1,third:1,skin:'#e0a070',hands:['scorpion','skull','trishul','lizard'],gem:'#ff6a4a',lotus:'#f3b8a0'});birds(8,300,5,'#2a1a2a');diyas(8,5)};
// 6 Bhramaramba - Srisailam, dam, forest hills, bees
SC[5]=()=>{sky(['#17324a','#2f6f6a','#cfae6a']);orb(210,380,50,'#fff3c0','#ffd88a');ridge(10,900,170,'#1b4a3a',.9);ridge(11,960,120,'#103328',1);
 const h=E('path',{d:'M560 1000C640 880 740 760 830 700C920 760 1000 880 1100 1000Z',fill:'#0d2b20'});rise(gopuram(835,705,.55,6,{wall:'#e6d8b8',trim:'#d6a83a'}),.08);
 E('path',{d:'M-20 1000L1100 1000L1100 1010L-20 1010Z',fill:'#7a8088'});const dam=G();E('path',{d:'M0 960L1080 960L1080 1040L0 1040Z',fill:'#aeb4bb'},dam);for(let i=0;i<9;i++){E('rect',{x:30+i*118,y:972,width:70,height:66,fill:'#6a7078'},dam)}
 const wf=[];for(let i=0;i<9;i++)wf.push(E('rect',{x:48+i*118,y:1040,width:34,height:150,fill:'#eaf6ff',opacity:.8}));A().push(l=>wf.forEach((w,i)=>{w.setAttribute('opacity',.45+.4*Math.abs(Math.sin(l*7+i)));w.setAttribute('height',140+Math.sin(l*5+i)*18)}));
 water(1150,'#2f7fa0','#0b3a5b','#fff',2);mist(960,'#cfe8e0',.3,2);
 maa(MX,MY,MS,{sari:'#0b3d91',sari2:'#f2c200',halo:'#ffe27a',crown:'tall',vah:'bees',skin:'#d9a070',hands:['bee','lotus','boon','bee'],gem:'#2a7fff',lotus:'#fff0b0'});diyas(8,6)};
// 7 Mahalakshmi - Kolhapur Ambabai temple, deepmala towers
SC[6]=()=>{sky(['#e07a3a','#f4b860','#ffe6a8']);orb(250,420,80,'#fff6d0','#ffd890');ridge(12,950,60,'#c4743a',.4);
 rise(nagara(850,1060,1.05,{wall:'#d9b27a',trim:'#fff0c0',h:310,flag:'#ff6a00'}),.05);const t1=lampTower(110,1120,.9),t2=lampTower(990,1130,.8);
 const ld=CUR.g.querySelectorAll('.lampd');A().push(l=>ld.forEach((d,i)=>d.setAttribute('opacity',cl(.4+.6*Math.sin(l*6+i*.9)+(l>.5?.4:0),.25,1))));
 const gl=[];for(let i=0;i<26;i++)gl.push(E('circle',{r:9,fill:i%2?'#ff9f1c':'#ffbf00'}));A().push(l=>gl.forEach((c,i)=>{const x=20+i*42,y=220+Math.sin(i/25*3.14)*110+Math.sin(l*2+i)*3;c.setAttribute('cx',x);c.setAttribute('cy',y)}));
 maa(MX,MY,MS,{sari:'#f2a900',sari2:'#e0143c',halo:'#ffe27a',crown:'cobra',vah:'elephants',hands:['lotus','lotus','coins','boon'],gem:'#ff4d6d',lotus:'#fff0c0',blouse:'#e0143c'});
 ground(1130,'#d9b27a','#a07a3a');for(let i=0;i<12;i++)E('path',{d:`M${i*100} 1180L${i*100+50} 1150L${i*100+100} 1180Z`,fill:'#ff9f1c',opacity:.6});diyas(14,7)};
// 8 Ekaveerika - Mahur hill shrine, stairway, flags, mist
SC[7]=()=>{sky(['#355a6a','#e7b48a','#ffe2b0']);orb(200,520,60,'#fff0c0','#ffd890');ridge(13,860,140,'#4a7a6a',.55);ridge(14,930,120,'#2f6a4f',.8);
 E('path',{d:'M480 1120C560 900 680 700 800 600C900 660 1000 860 1100 1120Z',fill:'#1f5a3a'});rise(hillTemple(800,610,1.25,{flag:'#d62828'}),.1);
 for(let i=0;i<26;i++){const t=i/25;E('rect',{x:600+t*10-Math.sin(t*3.1)*60,y:1100-t*480,width:70-t*34,height:9,rx:3,fill:'#e8d8b8'});}
 for(let i=0;i<7;i++){const f=E('path',{fill:'#d62828'});const x=640+i*10+i*8,y=1040-i*60;E('rect',{x,y:y-60,width:3,height:60,fill:'#5a3a22'});A().push(l=>f.setAttribute('d',`M${x+3} ${y-60}L${x+34+Math.sin(l*6+i)*5} ${y-50}L${x+3} ${y-38}Z`))}
 for(const x of[80,230,380])pine(x,1130,1.3,'#0f3a26');mist(980,'#fff',.35,3);
 maa(MX,MY,MS,{sari:'#d62828',sari2:'#2f9a4a',halo:'#ffb347',crown:'pot',third:1,hands:['sword','trishul','boon','kalash'],gem:'#ffd23f',lotus:'#ffd9a0'});diyas(8,8)};
// 9 Mahakali - Ujjain at night, Mahakal shikhara, Shipra ghat aarti
SC[8]=()=>{sky(['#07061a','#1a1240','#3a2060']);stars(70,9);orb(160,300,46,'#f4f0e0','#c8d0ff','#07061a');
 rise(nagara(860,1000,1.2,{wall:'#c9b79a',trim:'#fff0c0',h:330,flag:'#ff6a00'}),.05);E('circle',{cx:860,cy:700,r:260,fill:glow('#ffb347'),opacity:.35,style:'mix-blend-mode:screen'});
 steps(1000,6,'#2a2440','#3a3258',0,560);water(1050,'#1a1a3a','#0a0a20','#8a8ad0',4);
 flames(120,1010,4,1.4,60);flames(520,1010,3,1.2,60);flames(860,1010,5,1.1,50);
 const fd=[];for(let i=0;i<16;i++)fd.push(E('ellipse',{rx:12,ry:5,fill:'#ff9f1c'}));A().push(l=>fd.forEach((d,i)=>{d.setAttribute('cx',(60+i*72+l*14)%1100);d.setAttribute('cy',1090+(i%4)*32+Math.sin(l+i)*3);d.setAttribute('opacity',.6+.4*Math.sin(l*4+i))}));
 maa(MX,MY,MS,{sari:'#1b1f6a',sari2:'#c0c8e8',halo:'#7f8aff',skin:'#3a4aa8',crown:'skull',tongue:1,third:1,garland:'#eee6d6',pattern:'flame',eye:1.4,hands:['sword','skull','trishul','flame'],gem:'#e0143c',lotus:'#a8b0e8',blouse:'#0f1240'});diyas(14,9)};
// 10 Puruhutika - Pithapuram, Kukkuteswara temple, Pada Gaya pond, coconut grove
SC[9]=()=>{sky(['#8fd0e8','#d6f0f0','#fff6d6']);orb(860,300,64,'#fffbe0','#ffffcc');ridge(15,940,50,'#6aa86a',.5);paddy(960);
 rise(gopuram(190,1010,.82,5,{wall:'#f2e6d0',trim:'#c9553a'}),.05);palm(60,1010,1);palm(330,1000,.85);palm(1030,1000,1);
 E('rect',{x:600,y:1030,width:480,height:210,fill:'#6f4a2a'});water(1050,'#5fc0c8','#2f8a98','#fff',3);E('rect',{x:600,y:1030,width:480,height:20,fill:'#d6c8a8'});E('rect',{x:600,y:1030,width:20,height:200,fill:'#d6c8a8'});
 lotus(700,1110,1.1);lotus(860,1140,1.3);lotus(990,1100,1);lotus(780,1180,.9);
 const rs=G(null,{transform:'translate(820 1040)'});E('rect',{x:-8,y:-130,width:16,height:130,fill:'#8a8f98'},rs);const rb=G(rs,{transform:'translate(0 -130)'});E('ellipse',{cx:0,cy:-22,rx:26,ry:20,fill:'#d6451a'},rb);E('circle',{cx:20,cy:-48,r:13,fill:'#d6451a'},rb);E('path',{d:'M16 -62L22 -76L28 -62L34 -74L32 -56Z',fill:'#e61e2a'},rb);E('path',{d:'M-22 -28L-44 -62L-30 -22Z',fill:'#7a2a10'},rb);E('path',{d:'M32 -46L48 -42L32 -38Z',fill:'#ffb300'},rb);
 maa(MX,MY,MS,{sari:'#2f6fd6',sari2:'#ffd23f',halo:'#bfe0ff',crown:'tall',hands:['vajra','lotus','conch','boon'],gem:'#7fc6ff',lotus:'#fff'});birds(6,300,10,'#fff');diyas(8,10)};
// 11 Girija - Odisha, Kalinga rekha deul at sunset, Konark wheel
SC[10]=()=>{sky(['#4a1f4a','#d9534f','#ffb45e']);orb(220,780,100,'#fff0c0','#ff8a4a');ridge(16,930,40,'#6a2a4a',.5);
 rise(rekha(830,1040,.66,{wall:'#d9a064',trim:'#ffe6b0'}),.05);water(1040,'#c9604a','#4a2a4a','#ffd9a8',4);boat(300,1110,.8,'#2a1a10',true);palm(1030,1060,.9);palm(640,1050,.7);
 ground(1150,'#a8452a','#6a2a1a');const kw=G(null,{transform:'translate(120 1190)'});E('circle',{r:118,fill:'#c98a5a',stroke:'#ffe6b0','stroke-width':6},kw);E('circle',{r:100,fill:'none',stroke:'#7a4a2a','stroke-width':4},kw);E('circle',{r:22,fill:'#ffe6b0'},kw);for(let i=0;i<8;i++)E('rect',{x:-4,y:-100,width:8,height:200,fill:'#7a4a2a',transform:`rotate(${i*22.5})`},kw);
 maa(MX,MY,MS,{sari:'#e63a1c',sari2:'#ffd27a',halo:'#ff8a4a',crown:'flame',third:1,vah:'buffalo',hands:['trishul','sword','conch','boon'],gem:'#ffd23f',lotus:'#ffb8a0'});diyas(8,11)};
// 12 Manikyamba - Draksharamam, white Bhimeswara gopura, paddy and coconut
SC[11]=()=>{sky(['#9ad1e8','#f2f0d0','#fff3c8']);orb(200,300,64,'#fffbe0','#ffffcc');ridge(17,950,40,'#7fbf6a',.4);paddy(985,'#8bd24a','#4a9a2a');
 rise(gopuram(850,1040,.95,6,{wall:'#f4f1e8',trim:'#d9a441',w:210}),.05);rise(gopuram(190,1060,.55,4,{wall:'#f4f1e8',trim:'#d9a441'}),.15);palm(430,1050,.9);palm(1040,1060,1);palm(20,1050,.8);
 E('rect',{x:0,y:1130,width:1080,height:70,fill:'#4fa8c0'});for(let i=0;i<7;i++){E('path',{d:`M${i*160+20} 1160Q${i*160+60} 1150 ${i*160+100} 1160`,stroke:'#fff','stroke-width':3,fill:'none',opacity:.6})}
 maa(MX,MY,MS,{sari:'#b0123a',sari2:'#ffd27a',halo:'#ff6a8a',crown:'tall',gem:'#e0143c',hands:['ruby','lotus','noose','ruby'],lotus:'#ffc6d6',blouse:'#ffe08a'});birds(6,300,12,'#fff');diyas(8,12)};
// 13 Kamarupa - Guwahati, Kamakha beehive domes on Nilachal, Brahmaputra
SC[12]=()=>{sky(['#6a3a6a','#e88a7a','#ffd6a8']);orb(250,560,80,'#fff0c0','#ffb888');ridge(18,880,130,'#6a8a8a',.5);
 E('path',{d:'M440 1000C520 880 640 780 780 740C920 780 1030 880 1100 1000Z',fill:'#2f6a3a'});rise(beehive(780,760,.72),.05);
 water(1000,'#8aa8c0','#3a5a80','#fff',4);mist(960,'#fff',.4,3);boat(220,1080,.9,'#3a2a1e');
 for(let r=0;r<4;r++)for(let i=0;i<9;i++)E('ellipse',{cx:50+i*48+r*20,cy:1140+r*16,rx:22,ry:10,fill:r%2?'#2f8a3a':'#3fa04a'});
 const rh=G(null,{transform:'translate(960 1130) scale(.9)'});E('ellipse',{cx:0,cy:-40,rx:80,ry:40,fill:'#4a4a52'},rh);E('circle',{cx:-76,cy:-34,r:28,fill:'#4a4a52'},rh);E('path',{d:'M-96 -50L-118 -74L-86 -62Z',fill:'#d8d0b8'},rh);for(const x of[-40,40])E('rect',{x:x-10,y:-30,width:20,height:36,fill:'#3a3a42'},rh);
 maa(MX,MY,MS,{sari:'#d90429',sari2:'#ffd27a',halo:'#ff6a5a',crown:'tall',third:1,hands:['hibiscus','trishul','sword','boon'],gem:'#ffd23f',lotus:'#ffb0b0',blouse:'#7a0a1a'});birds(6,320,13,'#2a1a2a');diyas(10,13)};
// 14 Madhaveshwari - Prayagraj, Triveni Sangam, fort, boats
SC[13]=()=>{sky(['#5a7ab8','#f2b48a','#ffe6b0']);orb(540,860,70,'#fff0c0','#ffcf8a');
 const f=G();E('rect',{x:680,y:900,width:400,height:120,fill:'#6a4a4a'},f);for(let i=0;i<14;i++)E('rect',{x:684+i*28,y:888,width:16,height:14,fill:'#6a4a4a'},f);E('ellipse',{cx:800,cy:900,rx:34,ry:44,fill:'#7a5a5a'},f);E('ellipse',{cx:950,cy:900,rx:30,ry:38,fill:'#7a5a5a'},f);
 E('path',{d:'M0 1010L1080 1010L1080 1260L0 1260Z',fill:'#4a8aa8'});E('path',{d:'M0 1010L540 1090L400 1260L0 1260Z',fill:'#2d7a6a'});E('path',{d:'M1080 1010L540 1090L700 1260L1080 1260Z',fill:'#bfe0f0'});E('path',{d:'M540 1090L400 1260L700 1260Z',fill:'#7fb0c8'});
 for(let i=0;i<7;i++){const w=E('path',{fill:'none',stroke:'#fff','stroke-width':3,opacity:.4});A().push(l=>{const y=1030+i*30;w.setAttribute('d',`M0 ${y}`+Array.from({length:28},(_,k)=>`L${k*40} ${y+Math.sin(k*.7+l*2+i)*4}`).join(''))})}
 boat(200,1120,1.0,'#6a3a1e');boat(860,1150,1.1,'#5a3a22');boat(520,1190,.9,'#4a2a16');
 for(const x of[60,300,980]){E('rect',{x,y:900,width:6,height:210,fill:'#6a4a2a'});const fl=E('path',{fill:'#ff7a00'});A().push(l=>fl.setAttribute('d',`M${x+6} 904L${x+66+Math.sin(l*5+x)*5} 920L${x+6} 944Z`))}
 maa(MX,MY,MS,{sari:'#1d6fd6',sari2:'#e8fbff',halo:'#9fe8ff',crown:'tall',hands:['water','lotus','boon','water'],gem:'#00b4d8',lotus:'#d8f5ff',blouse:'#2d9a8a'});birds(12,250,14,'#fff');diyas(8,14)};
// 15 Jwala - Jwalamukhi, flames from the rock, Dhauladhar
SC[14]=()=>{sky(['#1b1f4a','#6a4a8a','#f2a46a']);stars(25,15);snowpeaks(930,'#4a5a8a','#fff');pine(90,1060,1.3);pine(180,1090,1.6);pine(980,1070,1.4);
 E('path',{d:'M-20 1260L-20 1040L120 1000L320 1030L520 1010L720 1040L900 1020L1100 1050L1100 1260Z',fill:'#3a2a2a'});
 rise(vimana(840,1040,.78,{wall:'#f0c060'}),.1);flames(220,1050,6,1.5,44);flames(560,1075,5,1.3,50);flames(960,1060,4,1.1,40);
 for(let i=0;i<5;i++){const f=flameShape(null,330+i*60,1100,1.6,'#2a7fff','#d8f0ff');A().push(l=>f.setAttribute('transform',`translate(${330+i*60} 1100) scale(1.5 ${1.6*(1+.2*Math.sin(l*8+i))})`))}
 maa(MX,MY,MS,{sari:'#ff7a00',sari2:'#ffd23f',halo:'#ffb347',crown:'flame',pattern:'flame',skin:'#f4b06a',hands:['flame','flame','boon','trishul'],gem:'#ffe27a',lotus:'#ffd9a0',blouse:'#e0381a'});diyas(14,16)};
// 16 Sarvamangala - Gaya, Vishnupad temple, Akshayavat, Phalgu
SC[15]=()=>{sky(['#3a2a5a','#c4605a','#f2b87a']);orb(800,420,60,'#ffd9a0','#ff9a6a');ridge(19,900,150,'#5a3a4a',.7);ridge(20,960,80,'#3a2a3a',.9);
 rise(octa(250,1050,.78),.05);rise(banyan(850,1070,1.3,'#1f5a2a'),.12);ground(1070,'#d8b87a','#a87a4a');
 E('path',{d:'M0 1150Q540 1110 1080 1160L1080 1260L0 1260Z',fill:'#8ac0c8',opacity:.85});
 for(let i=0;i<9;i++){E('circle',{cx:300+i*50,cy:1110+(i%2)*14,r:13,fill:'#fff6e8',stroke:'#c9b890'});}
 E('path',{d:'M290 1130L330 1118M360 1110L410 1130',stroke:'#4a8a3a','stroke-width':6});const y1=yatri(120,1200,.55);
 maa(MX,MY,MS,{sari:'#f2a900',sari2:'#c1121f',halo:'#ffd27a',crown:'tall',hands:['kalash','lotus','boon','coins'],gem:'#e0143c',lotus:'#ffe6a0',garland:'#ff9f1c'});diyas(10,17)};
// 17 Vishalakshi - Varanasi, ghats, golden spire, boats with diyas
SC[16]=()=>{sky(['#f08a5a','#ffc98a','#ffe9c0']);orb(540,880,110,'#fff6d0','#ffc880');
 const gh=G();for(let i=0;i<14;i++){const h=60+((i*37)%90),w=80;E('rect',{x:i*78-10,y:980-h,width:w,height:h+40,fill:['#c98a6a','#d9a07a','#b87a5a','#e0b08a'][i%4]},gh);for(let k=0;k<3;k++)E('path',{d:`M${i*78+4+k*22} ${1000} v-26 a8 8 0 0 1 16 0 v26Z`,fill:'#5a3a2a'},gh);E('ellipse',{cx:i*78+30,cy:980-h,rx:26,ry:16,fill:'#e8c8a0'},gh)}
 rise(nagara(900,1000,.62,{wall:'#f0c060',trim:'#fff0c0',h:300,flag:'#ff6a00'}),.05);rise(nagara(110,1000,.5,{wall:'#d9a066',trim:'#fff0c0',h:260,flag:'#ff6a00'}),.12);
 steps(1010,5,'#d8b890','#c9a070',0,1080);water(1110,'#d9824a','#7a3f4a','#ffe0b0',3);
 flames(180,1040,3,1,50);flames(900,1040,3,1,50);boat(300,1150,1.0,'#5a3a22',true);boat(760,1180,1.1,'#4a2a16',true);boat(560,1215,.8,'#3a2a1e',true);
 maa(MX,MY,MS,{sari:'#0e8a4a',sari2:'#ffd27a',halo:'#ffe8a0',crown:'tall',eye:2.1,hands:['lotus','bowl','ladle','boon'],gem:'#e0143c',lotus:'#fff0c0',blouse:'#e0143c'});birds(8,260,18,'#2a1a10');diyas(12,18)};
// 18 Saraswati - Kashmir, Sharada Peeth, Dal lake, chinar, snow
SC[17]=()=>{sky(['#6aa0d8','#bfe0f0','#fff3dc']);orb(850,300,54,'#fffbe8','#ffffff');snowpeaks(930,'#8aa4c8','#fff',7);snowpeaks(980,'#6a86b0','#f4f8ff',11);
 water(990,'#7fb7d0','#3d7f9a','#fff',4);rise(kashmiri(860,1000,1.05),.08);chinar(110,1080,1.0,'#c8561a');chinar(300,1060,.7,'#e08a30');chinar(1010,1100,.8,'#b8421a');
 const sh=G(null,{transform:'translate(330 1150)'});E('path',{d:'M-110 0Q0 34 110 0L90 -22L-90 -22Z',fill:'#e63946'},sh);E('path',{d:'M-70 -22L-50 -70L50 -70L70 -22Z',fill:'#ffd23f'},sh);E('rect',{x:-60,y:-70,width:120,height:6,fill:'#e63946'},sh);A().push(l=>sh.setAttribute('transform',`translate(${330+Math.sin(l*.5)*16} ${1150+Math.sin(l*1.5)*3})`));
 lotus(700,1150,1,'#fff');lotus(900,1190,.9,'#ffc6e0');
 maa(MX,MY,MS,{sari:'#fdfdfd',sari2:'#bfe0ff',halo:'#dff1ff',crown:'moon',vah:'swan',hands:['veena','book','mala','boon'],gem:'#7fc6ff',lotus:'#fff',blouse:'#dff1ff'});
 const sn=[];for(let i=0;i<50;i++)sn.push(E('circle',{r:2+(i%3),fill:'#fff'}));A().push(l=>sn.forEach((s,i)=>{s.setAttribute('cx',(i*97+Math.sin(l+i)*30)%1080);s.setAttribute('cy',((l*60+i*83)%1200));s.setAttribute('opacity',.8)}));birds(5,300,19,'#2a2a3a')};
