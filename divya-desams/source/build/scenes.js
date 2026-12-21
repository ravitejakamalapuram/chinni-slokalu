// ---------- data
const PL=[
["Srikurmam","శ్రీకూర్మం","కూర్మనాథ స్వామి","Srikakulam · Andhra Pradesh","కూర్మావతారానికి అంకితమైన ఆలయం<br>శాసనాలు 11వ శతాబ్దం నాటివి",18.271,84.005,0],
["Simhachalam","సింహాచలం","వరాహ లక్ష్మీ నరసింహ స్వామి","Visakhapatnam · Andhra Pradesh","ఏడాదంతా చందనంతో కప్పబడిన స్వామి<br>అక్షయ తృతీయ నాడే అసలు రూపం",17.766,83.251,0],
["Annavaram","అన్నవరం","వీర వేంకట సత్యనారాయణ స్వామి","Kakinada · Andhra Pradesh","రత్నగిరి కొండపై సత్యనారాయణ వ్రతం<br>రథం ఆకారంలో ఆలయం",17.28,82.39,0],
["Dwaraka Tirumala","ద్వారకా తిరుమల","వేంకటేశ్వర స్వామి","Eluru · Andhra Pradesh","స్థానికులు 'చిన్న తిరుపతి' అంటారు<br>ఏలూరు జిల్లాలో ఉంది",16.57,81.15,0],
["Mangalagiri","మంగళగిరి","పానకాల లక్ష్మీ నరసింహ స్వామి","Guntur · Andhra Pradesh","పానకంలో సగమే తీసుకుంటారని నమ్మకం<br>కొండపై 3 నరసింహ ఆలయాలు",16.43,80.55,0,"కొన్ని జాబితాల్లో ఉంది · ప్రామాణిక జాబితాలో లేదు"],
["Bhadrachalam","భద్రాచలం","సీతారామచంద్ర స్వామి","Bhadradri Kothagudem · Telangana","17వ శతాబ్దంలో కంచర్ల గోపన్న కట్టించారు<br>గోదావరి తీరంలో ఉంది",17.668,80.893,0],
["Yadagirigutta","యాదగిరిగుట్ట","లక్ష్మీ నరసింహ స్వామి","Yadadri Bhuvanagiri · Telangana","తెలంగాణలోని ప్రసిద్ధ నరసింహ క్షేత్రం<br>'తెలంగాణ తిరుపతి' అని పేరు",17.589,78.945,0],
["Vontimitta","ఒంటిమిట్ట","కోదండరామ స్వామి","Kadapa · Andhra Pradesh","రాముడు, సీత, లక్ష్మణుడు ఒకే శిలలో<br>అందుకే 'ఏకశిలానగరం'",14.383,79.033,0],
["Ahobilam","అహోబిలం","ప్రహ్లాద వరద నరసింహ స్వామి","Nandyal district · Andhra Pradesh","తిరుమంగై ఆళ్వారు కీర్తించిన క్షేత్రం<br>తొమ్మిది నరసింహ రూపాలు",15.133,78.717,1],
["Tirumala","తిరుమల","శ్రీ వేంకటేశ్వర స్వామి","Tirupati · Andhra Pradesh","ఏడు శిఖరాలలో ఏడవది వేంకటాద్రి<br>ఏటా సుమారు 2.4 కోట్ల భక్తులు",13.683,79.347,1]];
const NINE=["జ్వాల","అహోబిల","మాలోల","వరాహ","కరంజ","భార్గవ","యోగానంద","ఛత్రవట","పావన"];
const N=PL.length;
// ---------- extra art
function tortoise(x,y,s){const g=G(null,{transform:`translate(${x} ${y}) scale(${s})`});E('circle',{r:190,fill:glow('#9fe8c0'),opacity:.55,style:'mix-blend-mode:screen'},g);const b=G(g);
 for(const[dx,dy]of[[-90,45],[90,45],[-55,62],[55,62]])E('ellipse',{cx:dx,cy:dy,rx:26,ry:15,fill:'#5a8a4a'},b);
 E('path',{d:'M105 8Q170 -14 178 24Q170 52 118 42Z',fill:'#6a9a54'},b);E('circle',{cx:160,cy:14,r:4.5,fill:'#111'},b);E('path',{d:'M-124 42Q-124 -92 0 -98Q124 -92 124 42Z',fill:'#2f6a3a',stroke:'#c8f0c0','stroke-width':3},b);
 E('path',{d:'M-62 -74L-34 40M0 -96L0 40M62 -74L34 40M-104 -22L104 -22',stroke:'#c8f0c0','stroke-width':3,fill:'none',opacity:.7},b);
 A().push(l=>b.setAttribute('transform',`translate(0 ${Math.sin(l*1.6)*9})`));return g}
function chakra(x,y,r,col='#ffd98a',op=.3){const g=G(null,{opacity:op});const rot=G(g);E('circle',{r,fill:'none',stroke:col,'stroke-width':8},rot);E('circle',{r:r*.16,fill:col},rot);
 for(let i=0;i<12;i++)E('path',{d:`M0 ${-r*.2}L${-r*.07} ${-r*.92}L${r*.07} ${-r*.92}Z`,fill:col,transform:`rotate(${i*30})`},rot);for(let i=0;i<24;i++)E('path',{d:`M${-r*.045} ${-r}L0 ${-r*1.16}L${r*.045} ${-r}Z`,fill:col,transform:`rotate(${i*15})`},rot);
 A().push(l=>rot.setAttribute('transform',`translate(${x} ${y}) rotate(${l*10})`));return g}
function namam(x,y,s,op=1){const g=G(null,{transform:`translate(${x} ${y}) scale(${s})`,opacity:op});E('path',{d:'M-46 -90L-46 18Q-46 62 0 62Q46 62 46 18L46 -90',fill:'none',stroke:'#fff','stroke-width':14,'stroke-linecap':'round'},g);E('path',{d:'M0 -84L0 42',stroke:'#d62828','stroke-width':12,'stroke-linecap':'round'},g);return g}
function hill(cx,top,w,col){return E('path',{d:`M${cx-w} 1270C${cx-w*.6} ${top+130} ${cx-w*.25} ${top} ${cx} ${top}C${cx+w*.25} ${top} ${cx+w*.6} ${top+130} ${cx+w} 1270Z`,fill:col})}
function wheel(x,y,r){const g=G(null,{transform:`translate(${x} ${y})`});E('circle',{r,fill:'#5a3a22',stroke:'#ffd27a','stroke-width':4},g);E('circle',{r:r*.75,fill:'none',stroke:'#ffd27a','stroke-width':2},g);for(let i=0;i<8;i++)E('path',{d:`M0 0L0 ${-r*.75}`,stroke:'#ffd27a','stroke-width':3,transform:`rotate(${i*45})`},g);E('circle',{r:6,fill:'#ffd27a'},g);return g}
// ---------- the 10 scenes
const SC=[];
SC[0]=()=>{sky(['#35407a','#e87a8a','#ffd09a']);orb(300,850,64,'#fff1b8','#ffcf8a');ridge(2,900,30,'#7a5a8a',.5);water(900,'#2a7f9a','#0b3a5b','#fff');glint(300,910,200,'#ffe9a8');tortoise(360,640,.85);
 ground(1040,'#e8c88a','#b8884a');rise(gopuram(780,1070,.85,5,{wall:'#f4efe4',trim:'#c9553a'}),.1);palm(110,1130,.9);palm(980,1100,.8);birds(6,540,3,'#fff');diyas(8,1)};
SC[1]=()=>{sky(['#2b2a5a','#c45a6a','#f7b070']);orb(800,780,60,'#ffd9a0','#ff9a6a');ridge(5,900,60,'#4a3a6a',.6);hill(540,830,560,'#2f5a3a');hill(150,980,380,'#24482e');
 E('path',{d:'M505 1270L540 930L575 1270Z',fill:'#d8c8a8',opacity:.85});for(let i=0;i<8;i++)E('path',{d:`M${520-i*3} ${960+i*40}L${560+i*3} ${960+i*40}`,stroke:'#8a7a5a','stroke-width':3});
 rise(gopuram(540,930,.7,5,{wall:'#ece0c8',trim:'#d9a441'}),.1);mist(1060,'#fff',.25,3);diyas(10,2);birds(5,580,4,'#222');palm(980,1180,.8)};
SC[2]=()=>{sky(['#7ec8e8','#bfe6f0','#fff1c8']);orb(200,560,58,'#fff6d0','#fff0a0');ridge(7,930,40,'#8ab89a',.5);water(1010,'#4fb0c8','#1f6f8f','#fff',5);hill(560,800,340,'#5a8a4a');
 wheel(470,830,36);wheel(650,830,36);rise(vimana(560,830,.9,{wall:'#f2e6c8'}),.1);boat(240,1090,.8,'#6a4a2a');palm(90,1130,.9);palm(1000,1150,.8);birds(6,560,5,'#333');diyas(6,3)};
SC[3]=()=>{sky(['#4aa3df','#9fd5f0','#e8f6ff']);orb(170,560,56,'#fff6d0','#fff0a0');ridge(9,960,40,'#6aa07a',.5);paddy(1040,'#7bc043','#3f8a2a');rise(gopuram(540,1050,.95,7,{wall:'#d65a3a',trim:'#ffe0a0'}),.1);palm(100,1130,1);palm(970,1110,.9);banyan(900,1180,.6);birds(8,540,5,'#333')};
SC[4]=()=>{sky(['#7a2a4a','#ee6a4a','#ffc070']);orb(230,800,70,'#ffe0a0','#ff9a50');hill(540,880,570,'#6a3a3a');rise(gopuram(540,930,.85,8,{wall:'#e8c080',trim:'#fff0c0'}),.1);
 const p=G(null,{transform:'translate(180 1190) scale(1.3)'});E('path',{d:'M-50 -40Q-72 20 -30 52L30 52Q72 20 50 -40Z',fill:'#c97a3a',stroke:'#ffd9a0','stroke-width':3},p);E('ellipse',{cx:0,cy:-40,rx:50,ry:11,fill:'#8a4a1a',stroke:'#ffd9a0','stroke-width':3},p);E('ellipse',{cx:0,cy:-40,rx:38,ry:7,fill:'#e0a050'},p);
 const sp=[];for(let i=0;i<6;i++)sp.push(E('circle',{r:4,fill:'#ffe9a8',style:'mix-blend-mode:screen'},p));A().push(l=>sp.forEach((s,i)=>{const u=(l*.6+i/6)%1;s.setAttribute('cx',-30+i*12+Math.sin(l*3+i)*6);s.setAttribute('cy',-48-u*70);s.setAttribute('opacity',1-u)}));
 diyas(10,4);birds(6,600,6,'#222')};
SC[5]=()=>{sky(['#1b1a4a','#7a3a6a','#f09a6a']);stars(30,8);orb(820,700,50,'#fff1c8','#ffcf9a');ridge(11,960,45,'#3a2a4a',.7);water(965,'#3a4a8a','#0f1a3a','#ffd9a0',7);glint(820,985,170,'#ffe0a0');
 E('path',{d:'M0 990Q300 950 580 1030L580 1270L0 1270Z',fill:'#3a2a22'});for(let i=0;i<6;i++)E('rect',{x:300+i*38,y:1030+i*22,width:280-i*38,height:12,fill:'#6a5040',opacity:.9});
 rise(vimana(230,1000,.95,{wall:'#f0d27a'}),.1);boat(720,1110,1,'#2a1a12',true);boat(900,1190,.8,'#2a1a12',true);palm(90,1170,.9);diyas(12,5)};
SC[6]=()=>{sky(['#050518','#14123a','#2a1a5a']);stars(90,12);orb(190,600,40,'#fff6d0','#cfd8ff');hill(540,840,620,'#2a2438');
 E('circle',{cx:540,cy:790,r:320,fill:glow('#ffb347'),opacity:.6,style:'mix-blend-mode:screen'});rise(gopuram(540,900,.85,7,{wall:'#f2c864',trim:'#fff0c0'}),.1);
 const R=rng(12);for(let i=0;i<46;i++)E('circle',{cx:30+R()*1020,cy:1130+R()*110,r:2+R()*3,fill:'#ffd27a',opacity:.4+R()*.6});diyas(14,13);birds(3,620,7,'#8890b0')};
SC[7]=()=>{sky(['#0e3a4a','#3a8a8a','#f2d89a']);orb(800,660,56,'#fff6d0','#fff0b0');ridge(14,940,35,'#2a5a5a',.6);water(1020,'#2a7a8a','#0e3a4a','#fff',5);
 E('rect',{x:180,y:990,width:720,height:34,fill:'#8a6a4a'});rise(gopuram(540,990,.95,5,{wall:'#caa078',trim:'#fff0c0'}),.1);lotus(150,1110,1.1);lotus(330,1170,.9);lotus(860,1130,1.2);lotus(690,1200,1);birds(6,580,8,'#223');palm(80,1000,.8)};
SC[8]=()=>{sky(['#2a0f1a','#8a2a2a','#e87a4a']);hill(200,720,430,'#5a1f1a');hill(900,760,430,'#4a1818');ridge(15,1000,80,'#6a2a22',.8);
 E('circle',{cx:540,cy:960,r:420,fill:glow('#ffb347'),opacity:.7,style:'mix-blend-mode:screen'});
 E('path',{d:'M370 1270L370 930Q370 780 540 780Q710 780 710 930L710 1270Z',fill:'#1a0808',stroke:'#ffd27a','stroke-width':3});
 E('rect',{x:508,y:830,width:64,height:440,fill:'#8a6a50',stroke:'#ffd27a','stroke-width':3});const cr=E('path',{d:'M540 830L524 930L556 1030L530 1130L548 1270',stroke:'#ffe9a8','stroke-width':9,fill:'none'});A().push(l=>cr.setAttribute('opacity',.6+.4*Math.sin(l*5)));
 const lamps=[];for(let i=0;i<9;i++){const a=Math.PI+i/8*Math.PI,x=540+Math.cos(a)*300,y=830+Math.sin(a)*190;const g=G(null);E('circle',{cx:x,cy:y,r:34,fill:glow('#ffb347'),style:'mix-blend-mode:screen'},g);flameShape(g,x,y+14,.8);lamps.push(g)}
 A().push(l=>lamps.forEach((g,i)=>g.setAttribute('opacity',cl((l-.2)/.3)*(.22+.78*cl((l-(T.nine+.25+T.nFirst+i*T.nStep-S[8]+.4))/.25)))));banyan(70,1230,.8,'#2a3a1a');banyan(1010,1240,.8,'#2a3a1a');diyas(8,15)};
SC[9]=()=>{sky(['#101a4a','#4a5a9a','#ffd890']);stars(40,16);chakra(540,640,230,'#ffd98a',.22);orb(850,640,46,'#fff1c8','#ffe3a8');
 const cols=['#6a7aaa','#58689a','#465888','#364a78','#2a3c68','#1f3a50','#15402e'];for(let i=0;i<7;i++)ridge(30+i,880+i*52,70,cols[i],.95);
 E('circle',{cx:540,cy:850,r:260,fill:glow('#ffd27a'),opacity:.55,style:'mix-blend-mode:screen'});rise(vimana(540,900,.8,{wall:'#ffd24a',trim:'#fff3c4'}),.1);namam(190,700,.8,.6);mist(1020,'#fff',.35,4);birds(6,520,9,'#222');diyas(10,17)};
