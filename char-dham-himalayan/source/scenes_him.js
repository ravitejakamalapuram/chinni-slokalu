const SC=[];
SC[0]=function(){sky(['#2a1a4a','#c0607a','#ffb080','#ffe8c0']);orb(820,640,60,'#fff3c4','#ffcf8a');snowpeaks(900,'#9a8ac0','#ffffff',15);snowpeaks(1000,'#6a5a90','#f0e8ff',16);
 ridge(8,1010,80,'#2a2a40',1,1);for(let i=0;i<8;i++)pine(i*150-10,1090+(i%3)*30,1.5+(i%2)*.4,'#0e2a22');ground(1120,'#5a4a4a','#1a1418');
 hillTemple(300,1130,1.05,{wall:'#d86a4a'});water(1180,'#8ab0c8','#2a4a60','#ffffff',6);mist(1000,'#ffe8e0',.3,3);
 for(let i=0;i<4;i++){const s=E('circle',{cx:560+i*60,cy:1140,r:12,fill:'#fff',opacity:.4});A().push(l=>{s.setAttribute('cy',1130-((l*.5+i*.25)%1)*90);s.setAttribute('opacity',.5*(1-((l*.5+i*.25)%1)))})}
 yatri(560,1230,.9);yatri(660,1240,.8);yatri(870,1215,.85);birds(5,320,51);diyas(8,61)};
SC[1]=function(){sky(['#0a1a4a','#3a6ab0','#a8d0f0','#f0f4ff']);orb(250,600,55,'#ffffff','#cfe8ff');snowpeaks(880,'#8aa0c8','#ffffff',21);snowpeaks(980,'#5a7098','#ffffff',22);
 ridge(3,1020,90,'#243246',1,1);for(let i=0;i<6;i++)pine(i*200+30,1100+(i%3)*30,1.6,'#0c2430');ground(1130,'#586068','#20242a');
 octa(700,1140,.9,{wall:'#f4f4f4',trim:'#ffd27a'});water(1200,'#7ab8d8','#1a4a70','#e8ffff',7);mist(960,'#ffffff',.35,3);
 yatri(300,1220,.9);yatri(400,1230,.8);yatri(480,1225,.85);birds(4,300,53);diyas(6,62)};
SC[2]=function(){sky(['#1a1a50','#8a5a90','#ffa070','#ffe8b8']);orb(540,560,70,'#fff0b0','#ffa060');snowpeaks(820,'#a898c8','#ffffff',31);snowpeaks(900,'#7a6aa0','#ffffff',32);
 ground(1080,'#7a7068','#3a3430');boulders(9,1120,8,'#6a6058',1);const t=G();E('rect',{x:360,y:950,width:360,height:150,fill:'#7a7068',stroke:'#b8a898','stroke-width':3},t);E('path',{d:'M380 950L540 800L700 950Z',fill:'#8a8078',stroke:'#c8b8a8','stroke-width':3},t);E('rect',{x:500,y:1010,width:80,height:90,fill:'#2a1a12'},t);E('rect',{x:528,y:780,width:24,height:30,fill:'#e8b838'},t);
 const fl=E('circle',{cx:540,cy:1050,r:120,fill:glow('#ffd27a'),opacity:.5,style:'mix-blend-mode:screen'});A().push(l=>fl.setAttribute('opacity',.4+.2*Math.sin(l*3)));
 water(1200,'#8aa8b8','#2a3a50','#ffffff',6);mist(900,'#ffffff',.3,3);yatri(300,1230,.9);yatri(780,1235,.85);yatri(860,1240,.75);birds(4,300,55);diyas(10,63)};
SC[3]=function(){sky(['#1a2a5a','#6a7ab0','#f0b0a0','#ffe4c0']);orb(200,620,60,'#fff3c4','#ffcf8a');snowpeaks(930,'#8a9ac0','#ffffff',5);snowpeaks(1010,'#5a6a90','#e8f0ff',9);
 ridge(6,1000,80,'#2a3a50',1,1);for(let i=0;i<7;i++)pine(i*170-10,1090+(i%3)*30,1.5+(i%2)*.4,'#0e2a22');ground(1120,'#4a5a50','#1a2420');
 hillTemple(640,1130,1.15,{wall:'#e8a040'});water(1190,'#6a9ab0','#1a3a50','#e0f4ff',5);mist(980,'#ffffff',.3,3);
 yatri(300,1200,.9);yatri(400,1215,.8);yatri(860,1205,.85);birds(5,320,31);diyas(8,41)};
