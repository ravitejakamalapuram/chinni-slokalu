const NS='http://www.w3.org/2000/svg',S=document.getElementById('s');
const h=(p,t,a={},tx)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(tx!=null)e.textContent=tx;p.appendChild(e);return e};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=x=>x*x*(3-2*x),sm=(t,a,b)=>ease(clamp((t-a)/(b-a)));
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(7);
const TE='TE,sans-serif';
const defs=h(S,'defs');
const T0=D.hook,ST=[],DU=D.durs;{let a=T0;for(let i=0;i<8;i++){ST.push(a);a+=DU[i]}}const END8=ST[7]+DU[7],TOT=END8+D.outro;window.DUR=TOT;
const txt=(p,x,y,s,tx,a={})=>h(p,'text',Object.assign({x,y,'font-size':s,'text-anchor':'middle','font-family':TE,'font-weight':700,fill:'#fff'},a),tx);
const lotus=(p,x,y,sc,c1,c2,n=9)=>{const g=h(p,'g',{transform:`translate(${x} ${y}) scale(${sc})`});for(let i=0;i<n;i++){const a=(i-(n-1)/2)*(150/(n-1));h(g,'ellipse',{cx:0,cy:-60,rx:26,ry:68,fill:i%2?c1:c2,stroke:'#fff3',transform:`rotate(${a}) `})}return g};
function gradient(id,c1,c2,c3){const g=h(defs,'linearGradient',{id,x1:0,y1:0,x2:0,y2:1});h(g,'stop',{offset:0,'stop-color':c1});h(g,'stop',{offset:.55,'stop-color':c2});h(g,'stop',{offset:1,'stop-color':c3});}
const SK='#e9b27d',GOLD='#ffd54a';
// Lakshmi figure: o={sari,sari2,glow,hand:'coin'|'none'|'lotus'|'book'|...}
function lakshmi(p,o,anim){
 const g=h(p,'g'),cx=540;
 const glow=h(g,'circle',{cx,cy:800,r:260,fill:o.glow,opacity:.35});
 const halo=h(g,'circle',{cx,cy:780,r:150,fill:'none',stroke:GOLD,'stroke-width':8,opacity:.9});
 for(let i=0;i<16;i++){const a=i*Math.PI/8;h(g,'line',{x1:cx+170*Math.cos(a),y1:780+170*Math.sin(a),x2:cx+205*Math.cos(a),y2:780+205*Math.sin(a),stroke:GOLD,'stroke-width':6,'stroke-linecap':'round'})}
 lotus(g,cx,1290,3.1,'#ff9ec4','#ffd0e4',11);
 const body=h(g,'g');
 h(body,'ellipse',{cx,cy:1190,rx:290,ry:95,fill:o.sari2});                // lap/legs
 h(body,'path',{d:`M${cx-130} 930 Q${cx-190} 1100 ${cx-250} 1190 L${cx+250} 1190 Q${cx+190} 1100 ${cx+130} 930 Z`,fill:o.sari});
 h(body,'path',{d:`M${cx-130} 930 Q${cx-20} 1040 ${cx+150} 1160 L${cx+210} 1190 L${cx+100} 1190 Q${cx} 1060 ${cx-130} 930Z`,fill:o.sari2,opacity:.85}); // pallu sash
 h(body,'rect',{x:cx-140,y:1060,width:280,height:22,fill:GOLD,opacity:.9,rx:8}); // waist band
 // necklace
 h(body,'path',{d:`M${cx-60} 890 Q${cx} 990 ${cx+60} 890`,fill:'none',stroke:GOLD,'stroke-width':10});
 for(let i=0;i<5;i++)h(body,'circle',{cx:cx-45+i*22.5,cy:925+Math.sin(i*Math.PI/4)*28,r:8,fill:'#ff3b5c'});
 // arms (animated paths)
 const armU1=h(g,'path',{fill:'none',stroke:SK,'stroke-width':34,'stroke-linecap':'round'});
 const armU2=h(g,'path',{fill:'none',stroke:SK,'stroke-width':34,'stroke-linecap':'round'});
 const armL1=h(g,'path',{fill:'none',stroke:SK,'stroke-width':34,'stroke-linecap':'round'});
 const armL2=h(g,'path',{fill:'none',stroke:SK,'stroke-width':34,'stroke-linecap':'round'});
 for(const a of[armU1,armU2,armL1,armL2]){}
 const up1=h(g,'g'),up2=h(g,'g'),lo1=h(g,'g'),lo2=h(g,'g');
 const lotusHand=(q,s)=>{h(q,'circle',{r:34,fill:SK});const l=lotus(q,0,-10,.55,'#ff5fa0','#ff9ec4',7);return l};
 lotusHand(up1);lotusHand(up2);
 h(lo1,'circle',{r:30,fill:SK});h(lo2,'circle',{r:30,fill:SK});
 // head
 const head=h(g,'g');
 h(head,'circle',{cx,cy:720,r:105,fill:'#2a1208'});
 h(head,'rect',{x:cx-105,y:700,width:210,height:120,fill:'#2a1208',rx:50});
 h(head,'ellipse',{cx,cy:790,rx:78,ry:92,fill:SK});
 h(head,'path',{d:`M${cx-84} 730 Q${cx} 650 ${cx+84} 730 Q${cx} 700 ${cx-84} 730Z`,fill:'#2a1208'});
 // crown
 h(head,'path',{d:`M${cx-85} 700 L${cx-70} 590 L${cx-35} 660 L${cx} 560 L${cx+35} 660 L${cx+70} 590 L${cx+85} 700Z`,fill:GOLD,stroke:'#c58b00','stroke-width':4});
 for(const dx of[-60,0,60])h(head,'circle',{cx:cx+dx,cy:660,r:11,fill:dx?'#2ee6a8':'#ff3b5c'});
 const eyeL=h(head,'ellipse',{cx:cx-34,cy:790,rx:15,ry:9,fill:'#fff'}),eyeR=h(head,'ellipse',{cx:cx+34,cy:790,rx:15,ry:9,fill:'#fff'});
 const pl=h(head,'circle',{cx:cx-34,cy:790,r:6,fill:'#241008'}),pr=h(head,'circle',{cx:cx+34,cy:790,r:6,fill:'#241008'});
 h(head,'path',{d:`M${cx-52} 768 Q${cx-34} 756 ${cx-16} 768`,fill:'none',stroke:'#241008','stroke-width':5});
 h(head,'path',{d:`M${cx+16} 768 Q${cx+34} 756 ${cx+52} 768`,fill:'none',stroke:'#241008','stroke-width':5});
 h(head,'circle',{cx,cy:748,r:7,fill:'#e0143c'});
 h(head,'path',{d:`M${cx-24} 840 Q${cx} 862 ${cx+24} 840`,fill:'none',stroke:'#b0203a','stroke-width':7,'stroke-linecap':'round'});
 h(head,'circle',{cx:cx-80,cy:830,r:10,fill:GOLD});h(head,'circle',{cx:cx+80,cy:830,r:10,fill:GOLD});
 const hand={lo1,lo2,up1,up2};
 return {g,glow,halo,body,head,eyes:[eyeL,eyeR,pl,pr],arms:[armU1,armU2,armL1,armL2],hand,
  update(l,mode){
   const b=Math.sin(l*2.2)*5;body.setAttribute('transform',`translate(0 ${b})`);head.setAttribute('transform',`translate(0 ${b*1.2}) rotate(${Math.sin(l*1.3)*1.6} 540 800)`);
   const bl=(l%3.2)>3.08?.1:1;for(const e of[eyeL,eyeR])e.setAttribute('ry',9*bl);
   halo.setAttribute('transform',`rotate(${l*20} 540 780)`);glow.setAttribute('r',260+Math.sin(l*2)*14);
   const sw=Math.sin(l*2);
   const P=(s,end)=>`M${s[0]} ${s[1]} Q${(s[0]+end[0])/2+(end[0]<540?-45:45)} ${(s[1]+end[1])/2+25} ${end[0]} ${end[1]}`;
   const e1=[250+sw*10,770+sw*8],e2=[830-sw*10,770-sw*8],e3=[330,1020+sw*6],e4=[750,1020-sw*6];
   if(mode&&mode.low){e3[0]=mode.low[0][0];e3[1]=mode.low[0][1];e4[0]=mode.low[1][0];e4[1]=mode.low[1][1]}
   armU1.setAttribute('d',P([440,930],e1));armU2.setAttribute('d',P([640,930],e2));
   armL1.setAttribute('d',P([440,960],e3));armL2.setAttribute('d',P([640,960],e4));
   up1.setAttribute('transform',`translate(${e1[0]} ${e1[1]})`);up2.setAttribute('transform',`translate(${e2[0]} ${e2[1]})`);
   lo1.setAttribute('transform',`translate(${e3[0]} ${e3[1]})`);lo2.setAttribute('transform',`translate(${e4[0]} ${e4[1]})`);
   return{e1,e2,e3,e4};
  }};
}
const PAL={
 0:['#4a1500','#b3500a','#ffb347','#c9511a','#7a2200'],
 1:['#3d0010','#9b0f2a','#ff7a45','#d3122f','#7d0a1d'],
 2:['#0c3b1c','#2c8a3e','#d8e86a','#e8c53a','#2f7d2f'],
 3:['#06284d','#1b78b8','#9fe3f5','#1a9eb0','#0e5d73'],
 4:['#4b0f3a','#c9528f','#ffc4dc','#ec6ba6','#a8326f'],
 5:['#4a0a00','#d9360a','#ffb020','#e9570c','#9a2a05'],
 6:['#1f0b4d','#8e2de2','#ff8bd0','#a63cd6','#5a1f99'],
 7:['#08124a','#2e4fcf','#d8e4ff','#f2f4ff','#8aa1e6']};
const SC=D.scenes,scenes=[];
function bg(p,i){const [a,b,c]=PAL[i];gradient('bg'+i,a,b,c);h(p,'rect',{width:1080,height:1920,fill:`url(#bg${i})`});
 const rays=h(p,'g',{opacity:.16});for(let k=0;k<14;k++){const a1=k*Math.PI/7;h(rays,'path',{d:`M540 800 L${540+1500*Math.cos(a1)} ${800+1500*Math.sin(a1)} L${540+1500*Math.cos(a1+.12)} ${800+1500*Math.sin(a1+.12)}Z`,fill:'#fff'})}
 const sp=[];const gs=h(p,'g');for(let k=0;k<26;k++){const c=h(gs,'circle',{r:3+rnd()*6,fill:'#fff',opacity:.6});sp.push([c,rnd()*1080,rnd()*1920,.2+rnd()*.5,rnd()*6])}
 return l=>{rays.setAttribute('transform',`rotate(${l*3} 540 800)`);for(const [c,x,y,s,ph] of sp){c.setAttribute('cx',x+Math.sin(l*s*3+ph)*30);c.setAttribute('cy',(y-l*s*70+1920*3)%1920);c.setAttribute('opacity',.25+.35*Math.abs(Math.sin(l*s*4+ph)))}}}
function coin(p,x,y,r){const g=h(p,'g');h(g,'ellipse',{rx:r,ry:r,fill:GOLD,stroke:'#b8860b','stroke-width':4});h(g,'text',{'text-anchor':'middle',y:r*.35,'font-size':r*1.1,fill:'#b8860b','font-weight':700,'font-family':'sans-serif'},'₹');return g}
const BUILD=[
 // 0 Adi: gate + conch, path to Vaikuntha
 (p,F)=>{const g=h(p,'g');const gate=h(g,'g');h(gate,'path',{d:'M380 700 L380 480 Q540 330 700 480 L700 700Z',fill:'#fff6',stroke:GOLD,'stroke-width':8});h(gate,'path',{d:'M420 690 L420 500 Q540 390 660 500 L660 690Z',fill:'#ffe9a8',opacity:.7});
  for(let k=0;k<7;k++)h(g,'rect',{x:300-k*14,y:1330+k*8-70,width:480+k*28,height:14,fill:'#ffe6a0',opacity:.55-k*.05,rx:6});
  const sh=h(g,'g');h(sh,'path',{d:'M-50 0 Q-60 -70 0 -90 Q70 -70 50 10 Q0 50 -50 0Z',fill:'#fff3d6',stroke:'#c58b00','stroke-width':5});h(sh,'path',{d:'M-30 -10 Q0 -60 30 -10',fill:'none',stroke:'#c58b00','stroke-width':5});
  return(l)=>{sh.setAttribute('transform',`translate(150 1180) rotate(${Math.sin(l*2)*6}) scale(1.4)`);gate.setAttribute('opacity',.7+.3*Math.sin(l*3));return{}}},
 // 1 Dhana: kalasha + coins
 (p,F)=>{const g=h(p,'g');const pot=h(g,'g',{transform:'translate(860 1180)'});h(pot,'path',{d:'M-80 -90 Q-110 0 -70 60 L70 60 Q110 0 80 -90Z',fill:'#e0a010',stroke:'#8a5a00','stroke-width':6});h(pot,'rect',{x:-95,y:-110,width:190,height:28,rx:12,fill:'#f4c430'});
  const cs=[];for(let k=0;k<22;k++){cs.push([coin(g,0,0,18+rnd()*14),rnd()*1000+40,rnd()*5,.5+rnd()*.6,rnd()*6])}
  for(let k=0;k<7;k++){const c=coin(pot,-60+k*20,-118-(k%2)*10,22);c.setAttribute('transform',`translate(${-60+k*20} ${-118-(k%2)*10})`)}
  return(l)=>{for(const [c,x,ph,s,r] of cs){const y=((l*s*260+ph*400)%2000)-120;c.setAttribute('transform',`translate(${x} ${y}) scale(${Math.cos(l*4+r)},1)`)}return{}}},
 // 2 Dhanya: paddy
 (p,F)=>{const g=h(p,'g');const st=[];for(let k=0;k<9;k++){const x=40+k*125+(k%2)*30,gg=h(g,'g');h(gg,'path',{d:`M0 0 Q${20} -140 ${-10} -300`,fill:'none',stroke:'#6ba43a','stroke-width':8});for(let j=0;j<9;j++)h(gg,'ellipse',{cx:j%2?10:-18,cy:-300+j*22,rx:9,ry:20,fill:'#f2cf4a',transform:`rotate(${j%2?25:-25} 0 ${-300+j*22})`});st.push([gg,x,1450+(k%3)*40,rnd()*6])}
  const sack=h(g,'g',{transform:'translate(190 1170)'});h(sack,'path',{d:'M-80 60 Q-110 -40 -50 -90 L50 -90 Q110 -40 80 60Z',fill:'#caa56a',stroke:'#7a5a2a','stroke-width':5});h(sack,'rect',{x:-55,y:-100,width:110,height:18,fill:'#7a5a2a'});
  const gr=[];for(let k=0;k<26;k++)gr.push([h(g,'ellipse',{rx:6,ry:12,fill:'#fff3b0'}),rnd()*1000+40,rnd()*6,.4+rnd()*.6]);
  return(l)=>{for(const [gg,x,y,ph] of st)gg.setAttribute('transform',`translate(${x} ${y}) rotate(${Math.sin(l*1.6+ph)*5})`);for(const [e,x,ph,s] of gr){e.setAttribute('transform',`translate(${x} ${((l*s*220+ph*300)%1700)+120}) rotate(${l*90})`)}return{}}},
 // 3 Gaja: two elephants
 (p,F)=>{const g=h(p,'g');const mk=(x,dir)=>{const e=h(g,'g');const b=h(e,'g');h(b,'ellipse',{cx:0,cy:0,rx:150,ry:105,fill:'#9aa5b1'});h(b,'rect',{x:-110,y:60,width:48,height:110,rx:20,fill:'#8b95a1'});h(b,'rect',{x:50,y:60,width:48,height:110,rx:20,fill:'#8b95a1'});
   h(b,'circle',{cx:dir*140,cy:-50,r:80,fill:'#9aa5b1'});h(b,'ellipse',{cx:dir*95,cy:-40,rx:50,ry:80,fill:'#7f8995'});
   const tr=h(b,'path',{fill:'none',stroke:'#9aa5b1','stroke-width':44,'stroke-linecap':'round'});
   h(b,'circle',{cx:dir*165,cy:-70,r:9,fill:'#222'});h(b,'path',{d:`M${dir*190} -10 q${dir*40} 30 ${dir*20} 60`,stroke:'#fff8e0','stroke-width':16,fill:'none','stroke-linecap':'round'});
   h(b,'path',{d:`M${dir*90} -120 Q${dir*140} -190 ${dir*190} -120`,fill:'#d4143c',opacity:.9});
   const pot=h(b,'g');h(pot,'path',{d:'M-30 -20 Q-45 25 -25 40 L25 40 Q45 25 30 -20Z',fill:GOLD,stroke:'#8a5a00','stroke-width':4});
   return{e,tr,pot,dir,x}};
  const E=[mk(0,1),mk(0,-1)];const dr=[];for(let k=0;k<40;k++)dr.push([h(g,'ellipse',{rx:6,ry:11,fill:'#bfefff',opacity:.85}),rnd()]);
  return(l)=>{E.forEach((q,i)=>{const x=i?950:130;q.e.setAttribute('transform',`translate(${x} 800) scale(.72)`);const sw=Math.sin(l*2+i);q.tr.setAttribute('d',`M${q.dir*210} -50 Q${q.dir*290} -220 ${q.dir*(130)} ${-340+sw*10-0}`);q.pot.setAttribute('transform',`translate(${q.dir*130} ${-360+sw*10}) rotate(${q.dir*(-50+sw*6)})`);});
   dr.forEach(([d,r],k)=>{const side=k%2?1:-1,t=(l*.9+r*5)%1.4,x0=side>0?770:310,x=x0+(540-x0)*Math.min(1,t/1.0)+Math.sin(k)*14,y=700+(1-Math.pow(1-t/1.4,2))*450*0+ (t*t)*180-Math.sin(Math.min(1,t)*Math.PI)*0;d.setAttribute('cx',x);d.setAttribute('cy',y+Math.min(1,t)*40);d.setAttribute('opacity',t<1.0?.85:Math.max(0,(1.4-t)*2))});return{}}},
 // 4 Santana: baby
 (p,F)=>{const g=h(p,'g');const baby=h(g,'g');h(baby,'ellipse',{cx:0,cy:30,rx:62,ry:80,fill:'#fff3e6',stroke:'#e8a0c0','stroke-width':4});h(baby,'circle',{cy:-62,r:44,fill:SK});h(baby,'circle',{cx:-15,cy:-66,r:4,fill:'#222'});h(baby,'circle',{cx:15,cy:-66,r:4,fill:'#222'});h(baby,'path',{d:'M-12 -45 Q0 -33 12 -45',fill:'none',stroke:'#b0203a','stroke-width':4});h(baby,'path',{d:'M-20 -100 Q0 -118 20 -100',fill:'none',stroke:'#2a1208','stroke-width':6});
  const hs=[];for(let k=0;k<16;k++){const hh=h(g,'path',{d:'M0 10 C-30 -20 -20 -45 0 -28 C20 -45 30 -20 0 10Z',fill:'#ff6f9f',opacity:.8});hs.push([hh,rnd()*1000+40,rnd()*6,.3+rnd()*.5,.5+rnd()*.8])}
  return(l)=>{baby.setAttribute('transform',`translate(540 1075) rotate(${Math.sin(l*1.8)*7}) scale(.95)`);for(const [hh,x,ph,s,sc] of hs){hh.setAttribute('transform',`translate(${x+Math.sin(l+ph)*30} ${1750-((l*s*160+ph*200)%1650)}) scale(${sc})`)}return{low:[[420,1090],[660,1090]]}}},
 // 5 Dhairya: lion + sword
 (p,F)=>{const g=h(p,'g');const li=h(g,'g');h(li,'circle',{r:120,fill:'#b8620a'});for(let k=0;k<16;k++)h(li,'ellipse',{cx:0,cy:-120,rx:26,ry:60,fill:'#8a4308',transform:`rotate(${k*22.5})`});h(li,'circle',{r:92,fill:'#e8a24a'});h(li,'circle',{cx:-32,cy:-18,r:11,fill:'#222'});h(li,'circle',{cx:32,cy:-18,r:11,fill:'#222'});h(li,'path',{d:'M-18 18 L18 18 L0 38Z',fill:'#5a1c10'});h(li,'path',{d:'M-34 50 Q0 80 34 50',fill:'none',stroke:'#5a1c10','stroke-width':8});
  const sw=h(g,'g');h(sw,'path',{d:'M-9 -260 L9 -260 L12 40 L-12 40Z',fill:'#e8eef5',stroke:'#9aa7b5','stroke-width':3});h(sw,'rect',{x:-45,y:36,width:90,height:16,fill:GOLD,rx:6});h(sw,'rect',{x:-8,y:52,width:16,height:60,fill:'#7a3a10'});
  const fl=[];for(let k=0;k<20;k++)fl.push([h(g,'path',{d:'M0 0 Q-20 -40 0 -80 Q20 -40 0 0Z',fill:k%2?'#ffd54a':'#ff7a1a',opacity:.8}),rnd()*1080,rnd(),.6+rnd()]);
  return(l)=>{li.setAttribute('transform',`translate(165 1010) scale(${1+Math.sin(l*3)*.03})`);sw.setAttribute('transform',`translate(920 1060) scale(1.15) rotate(${-8+Math.sin(l*2)*4})`);for(const [f,x,ph,s] of fl){f.setAttribute('transform',`translate(${x} ${1500-((l*s*120+ph*300)%700)}) scale(${.8+Math.sin(l*8+ph*9)*.2})`)}return{}}},
 // 6 Vijaya: flag, sun, chakra
 (p,F)=>{const g=h(p,'g');const sun=h(g,'circle',{cx:540,cy:1500,r:220,fill:'#ffcf6b',opacity:.5});const pole=h(g,'rect',{x:140,y:420,width:12,height:780,fill:'#d7b25a'});const flag=h(g,'path',{fill:'#ff9a2e',stroke:'#fff','stroke-width':4});
  const ch=h(g,'g');h(ch,'circle',{r:70,fill:'none',stroke:'#fff','stroke-width':8});for(let k=0;k<12;k++)h(ch,'line',{x2:0,y2:-70,stroke:'#fff','stroke-width':5,transform:`rotate(${k*30})`});h(ch,'circle',{r:12,fill:'#fff'});
  const cf=[];const cols=['#ffd54a','#ff6fa8','#6fe3ff','#fff','#7dff9a'];for(let k=0;k<40;k++)cf.push([h(g,'rect',{width:14,height:22,fill:cols[k%5]}),rnd()*1080,rnd(),.4+rnd()]);
  return(l)=>{sun.setAttribute('cy',1560-sm(l,0,2)*80);let d='M152 440';const pts=[];for(let k=0;k<=12;k++){const x=152+k*40,y=440+Math.sin(l*5-k*.5)*14*(k/12);pts.push([x,y])}d='M'+pts.map(q=>q.join(' ')).join(' L')+' L'+pts[12][0]+' '+(pts[12][1]+200)+' '+pts.slice().reverse().map(q=>'L'+q[0]+' '+(q[1]+200)).join(' ')+'Z';flag.setAttribute('d',d);ch.setAttribute('transform',`translate(${152+260} ${540}) rotate(${l*40})`);
   for(const [c,x,ph,s] of cf)c.setAttribute('transform',`translate(${x} ${((l*s*300+ph*2000)%2100)-100}) rotate(${l*200+ph*99})`);return{}}},
 // 7 Vidya: book, letters
 (p,F)=>{const g=h(p,'g');const bk=h(g,'g');h(bk,'path',{d:'M-170 0 Q-85 -40 0 0 L0 130 Q-85 90 -170 130Z',fill:'#fffdf5',stroke:'#c9a45a','stroke-width':6});h(bk,'path',{d:'M170 0 Q85 -40 0 0 L0 130 Q85 90 170 130Z',fill:'#fffdf5',stroke:'#c9a45a','stroke-width':6});for(let k=0;k<5;k++){h(bk,'line',{x1:-150,x2:-25,y1:20+k*18,y2:20+k*18,stroke:'#b9b9d9','stroke-width':4});h(bk,'line',{x1:25,x2:150,y1:20+k*18,y2:20+k*18,stroke:'#b9b9d9','stroke-width':4})}
  const gl=h(g,'circle',{r:230,fill:'#fff',opacity:.18});
  const L=['అ','ఆ','ఇ','క','గ','π','A','ॐ','∑','ఖ'];const lt=[];for(let k=0;k<18;k++)lt.push([h(g,'text',{'font-size':60+rnd()*40,fill:'#fff','font-family':TE,'font-weight':700,'text-anchor':'middle',opacity:.8},L[k%L.length]),rnd()*1000+40,rnd(),.3+rnd()*.5]);
  return(l)=>{bk.setAttribute('transform',`translate(540 1060) scale(.95) `);gl.setAttribute('transform',`translate(540 1100)`);for(const [t,x,ph,s] of lt){t.setAttribute('transform',`translate(${x+Math.sin(l*s*3+ph*8)*30} ${1650-((l*s*150+ph*900)%1500)}) rotate(${Math.sin(l+ph*9)*12})`);}return{low:[[400,1090],[680,1090]]}}}
];
const sceneG=[];
for(let i=0;i<8;i++){const p=h(S,'g',{opacity:0});const bgu=bg(p,i);const [,,,sari,sari2]=PAL[i];
 const props=h(p,'g');const fig=lakshmi(p,{sari:PAL[i][3],sari2:PAL[i][4],glow:PAL[i][2]});if(i==4)p.appendChild(props);
 const pu=BUILD[i](props,fig);
 // front props / text
 const tg=h(p,'g');
 h(tg,'rect',{x:60,y:110,width:250,height:84,rx:42,fill:'#0007'});txt(tg,185,168,44,`${i+1} / 8`,{fill:GOLD});
 txt(tg,540,200+0,0,'');
 const nm=txt(tg,540,1425,120,SC[i].te,{fill:'#fff',stroke:'#0008','stroke-width':10,'paint-order':'stroke'});
 const en=txt(tg,540,1550,46,SC[i].en,{fill:GOLD,'font-weight':400,'letter-spacing':4});
 h(tg,'rect',{x:80,y:1575,width:920,height:104,rx:52,fill:'#000a',stroke:GOLD,'stroke-width':3});
 const gv=txt(tg,540,1647,56,SC[i].gives,{fill:'#fff'});
 const dots=h(tg,'g');for(let k=0;k<8;k++)h(dots,'circle',{cx:540+(k-3.5)*46,cy:1714,r:k===i?11:7,fill:k<=i?GOLD:'#fff5'});
 txt(tg,540,125,38,'అష్ట లక్ష్మి',{fill:'#fff','font-weight':400,opacity:0}); 
 scenes.push({p,bgu,fig,pu,nm,en,gv,tg,i});}
// hook + outro
const HK=h(S,'g'),OT=h(S,'g');
function ring(p,pop,labels){const g=h(p,'g');const cols=['#ffb347','#ff5a5f','#6ec24e','#4fc3e8','#ff7fb5','#ff8a2a','#b25bf0','#7f98ff'];const items=[];
 for(let k=0;k<8;k++){const a=-Math.PI/2+k*Math.PI/4;const q=h(g,'g');lotus(q,0,0,.62,cols[k],'#fff8',7);h(q,'circle',{cy:-20,r:22,fill:GOLD});if(labels)txt(q,0,70,40,SC[k].te,{fill:'#fff',stroke:'#0009','stroke-width':8,'paint-order':'stroke'});items.push([q,540+Math.cos(a)*350,960+Math.sin(a)*350])}
 return(l,s)=>{items.forEach(([q,x,y],k)=>{const t=pop?sm(l,.15+k*.25,.55+k*.25):1;q.setAttribute('transform',`translate(${x} ${y}) scale(${t*(1+Math.sin(l*3+k)*.04)})`)})}}
const hb=h(HK,'rect',{width:1080,height:1920,fill:'#2a0710'});gradient('hg','#2a0710','#7a1230','#e08a1a');h(HK,'rect',{width:1080,height:1920,fill:'url(#hg)'});
const hRay=h(HK,'g',{opacity:.14});for(let k=0;k<14;k++){const a1=k*Math.PI/7;h(hRay,'path',{d:`M540 960 L${540+1500*Math.cos(a1)} ${960+1500*Math.sin(a1)} L${540+1500*Math.cos(a1+.12)} ${960+1500*Math.sin(a1+.12)}Z`,fill:'#fff'})}
const hr=ring(HK,true,false);
const hm=lotus(HK,540,1080,1.5,'#ff5fa0','#ffc4dc',11);h(HK,'circle',{cx:540,cy:880,r:20,fill:GOLD});
const h1=txt(HK,540,330,92,'లక్ష్మి అంటే కేవలం',{fill:'#fff'}),h2=txt(HK,540,450,92,'డబ్బు కాదు…',{fill:'#fff'}),h3=txt(HK,540,1500,170,'8 రూపాలు!',{fill:GOLD,stroke:'#0008','stroke-width':12,'paint-order':'stroke'}),h4=txt(HK,540,1630,56,'అష్ట లక్ష్మి · చూస్తూ ఉండండి',{fill:'#fff','font-weight':400});
const og=h(OT,'rect',{width:1080,height:1920,fill:'url(#hg)'});const oRay=h(OT,'g',{opacity:.14});for(let k=0;k<14;k++){const a1=k*Math.PI/7;h(oRay,'path',{d:`M540 960 L${540+1500*Math.cos(a1)} ${960+1500*Math.sin(a1)} L${540+1500*Math.cos(a1+.12)} ${960+1500*Math.sin(a1+.12)}Z`,fill:'#fff'})}
const or=ring(OT,false,true);lotus(OT,540,1080,1.5,'#ff5fa0','#ffc4dc',11);h(OT,'circle',{cx:540,cy:880,r:20,fill:GOLD});
const o1=txt(OT,540,330,84,'మీకు ఏ లక్ష్మి',{}),o2=txt(OT,540,440,84,'కావాలి?',{}),o3=txt(OT,540,1500,64,'కామెంట్‌లో చెప్పండి',{fill:GOLD}),o4=txt(OT,540,1600,52,'సేవ్ చేయండి · ఫాలో అవ్వండి',{fill:'#fff','font-weight':400});
function render(t){
 t=clamp(t,0,TOT-.001);const hk=t<T0,out=t>=END8;
 HK.setAttribute('display',hk?'':'none');OT.setAttribute('display',out?'':'none');
 if(hk){hRay.setAttribute('transform',`rotate(${t*3} 540 960)`);hr(t);const a=sm(t,0,.5);h1.setAttribute('opacity',a);h2.setAttribute('opacity',sm(t,.4,.9));h3.setAttribute('opacity',sm(t,1.6,2.2));h3.setAttribute('transform',`translate(540 1500) scale(${.7+.3*sm(t,1.6,2.3)}) translate(-540 -1500)`);h4.setAttribute('opacity',sm(t,2.6,3.2));}
 if(out){const l=t-END8;oRay.setAttribute('transform',`rotate(${t*3} 540 960)`);or(l);const f=1-sm(l,D.outro-.5,D.outro);for(const e of[o1,o2,o3,o4])e.setAttribute('opacity',f*sm(l,0,.5))}
 for(const s of scenes){const SL=DU[s.i],l=t-ST[s.i],on=l>=-.4&&l<SL+.4&&!hk&&!out;s.p.setAttribute('display',on?'':'none');if(!on)continue;
  const lc=Math.max(0,l);const op=Math.min(sm(l,-.4,0),1-sm(l,SL,SL+.4));s.p.setAttribute('opacity',Math.max(op,l>=0&&l<=SL?1:0));
  s.bgu(lc);const r=s.pu(lc);const lo=r&&r.low?{low:r.low}:null;s.fig.update(lc,lo);
  const cam=1+lc*.008;s.p.setAttribute('transform',`translate(540 960) scale(${cam}) translate(-540 -960)`);
  const inn=sm(lc,.1,.7);s.nm.setAttribute('opacity',inn);s.nm.setAttribute('transform',`translate(0 ${(1-inn)*40})`);s.en.setAttribute('opacity',sm(lc,.3,.9));s.gv.parentNode.setAttribute('opacity',1);s.gv.setAttribute('opacity',sm(lc,.7,1.3));}
}
window.render=render;document.fonts.ready.then(()=>{render(0);window.ready=true});
