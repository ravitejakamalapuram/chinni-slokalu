const NS='http://www.w3.org/2000/svg';
const E=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,u)=>a+(b-a)*u,eo=u=>1-Math.pow(1-cl(u),3),eio=u=>{u=cl(u);return u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2},eb=u=>{const c=1.70158;u=cl(u);return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)};
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const svg=document.getElementById('s'),defs=E('defs',{},svg);
let gid=0;function vgrad(stops){const id='vg'+(gid++);const g=E('linearGradient',{id,x1:0,y1:0,x2:0,y2:1},defs);stops.forEach((s,i)=>E('stop',{offset:i/(stops.length-1),'stop-color':s},g));return `url(#${id})`}
const gl={};function glow(c){if(gl[c])return gl[c];const id='gg'+Object.keys(gl).length;const r=E('radialGradient',{id},defs);E('stop',{offset:0,'stop-color':c,'stop-opacity':.9},r);E('stop',{offset:1,'stop-color':c,'stop-opacity':0},r);return gl[c]=`url(#${id})`}
function shade(h,f){const n=parseInt(h.slice(1),16);return '#'+[(n>>16)&255,(n>>8)&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v*f))).toString(16).padStart(2,'0')).join('')}
const tf=(g,x=0,y=0,r=0,s=1,sy)=>g.setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${s} ${sy===undefined?s:sy})`);
function TX(p,x,y,str,size,fill,w=700,maxW=0){const t=E('text',{x,y,'font-family':'TE','font-size':size,'font-weight':w,fill,'text-anchor':'middle','paint-order':'stroke',stroke:'rgba(0,0,0,.6)','stroke-width':size/8,'stroke-linejoin':'round'},p);t.textContent=str;if(maxW){const L=t.getComputedTextLength();if(L>maxW)t.setAttribute('font-size',size*maxW/L)}return t}
const GOLD='#f4c542',BLUE='#3b6fd0';
// ----- shared parts -----
function sky(g,cols){E('rect',{x:0,y:0,width:1080,height:1920,fill:vgrad(cols)},g)}
function parts(g,n,col,seed,vy=-60,sz=5){const a=[];for(let i=0;i<n;i++)a.push({e:E('circle',{r:sz*(.5+rnd(i+seed)),fill:col,opacity:.7},g),x:rnd(i*3+seed)*1080,y:rnd(i*7+seed)*1920,v:vy*(.5+rnd(i+seed+5)),ph:rnd(i+9)*6});
 return l=>a.forEach(o=>{o.e.setAttribute('cx',o.x+Math.sin(l*1.5+o.ph)*18);o.e.setAttribute('cy',((o.y+o.v*l)%1920+1920)%1920)})}
function arm(p,sx,sy,col,w=34){const up=E('g',{},p);E('line',{x1:0,y1:0,x2:0,y2:120,stroke:col,'stroke-width':w,'stroke-linecap':'round'},up);const fo=E('g',{},up);E('line',{x1:0,y1:0,x2:0,y2:110,stroke:col,'stroke-width':w-4,'stroke-linecap':'round'},fo);E('circle',{cx:0,cy:112,r:w*.6,fill:col},fo);
 const o={up,fo,hand:fo,set(a,b){tf(up,sx,sy,a,1);tf(fo,0,120,b,1)}};o.set(0,0);return o}
function face(h,skin,o={}){E('circle',{r:68,fill:skin,stroke:shade(skin,.6),'stroke-width':3},h);
 const eyes=[-26,26].map(x=>{const e=E('g',{},h);E('ellipse',{cx:x,cy:-4,rx:13,ry:8,fill:'#fff'},e);E('circle',{cx:x,cy:-4,r:5,fill:'#222'},e);return e});
 E('path',{d:'M-34 -22 Q-26 -30 -16 -22 M16 -22 Q26 -30 34 -22',stroke:'#2a1a10','stroke-width':4,fill:'none','stroke-linecap':'round'},h);
 E('path',{d:'M0 0 L-5 22 L5 22',stroke:shade(skin,.6),'stroke-width':3,fill:'none'},h);
 const mouth=E('path',{d:'M-18 38 Q0 52 18 38',stroke:'#7a2a2a','stroke-width':4,fill:'none','stroke-linecap':'round'},h);
 E('path',{d:'M0 -42 L0 -30',stroke:o.tilak||'#c8102e','stroke-width':6,'stroke-linecap':'round'},h);return{eyes,mouth}}
function crown(h,c=GOLD){E('path',{d:'M-52 -48 L-46 -130 L-22 -92 L0 -150 L22 -92 L46 -130 L52 -48 Z',fill:c,stroke:'#a4701a','stroke-width':4},h);E('circle',{cx:0,cy:-100,r:9,fill:'#d4163c'},h);E('circle',{cx:-30,cy:-80,r:6,fill:'#2fa38a'},h);E('circle',{cx:30,cy:-80,r:6,fill:'#2fa38a'},h)}
function figure(p,o){const g=E('g',{},p);const skin=o.skin||BLUE,cloth=o.cloth||'#f2c230';
 E('path',{d:'M-82 90 L-98 345 L98 345 L82 90Z',fill:cloth,stroke:shade(cloth,.6),'stroke-width':4},g);E('path',{d:'M0 100 L0 345',stroke:shade(cloth,.7),'stroke-width':3},g);
 E('ellipse',{cx:-48,cy:350,rx:44,ry:16,fill:skin},g);E('ellipse',{cx:48,cy:350,rx:44,ry:16,fill:skin},g);
 E('path',{d:'M-100 -150 Q-114 0 -76 100 L76 100 Q114 0 100 -150 Q0 -120 -100 -150Z',fill:skin,stroke:shade(skin,.6),'stroke-width':4},g);
 E('rect',{x:-24,y:-190,width:48,height:60,fill:skin},g);
 E('path',{d:'M-96 -146 Q0 -60 96 -146',fill:'none',stroke:o.garland||'#f08aa8','stroke-width':16,'stroke-linecap':'round'},g);
 E('path',{d:'M-76 96 Q0 130 76 96',fill:'none',stroke:GOLD,'stroke-width':12},g);
 const L=arm(g,-96,-140,skin),R=arm(g,96,-140,skin);
 const head=E('g',{},g);const f=face(head,skin,o);if(o.crown!==false)crown(head,o.crownC);
 const r={g,head,L,R,face:f,pose(hx,hy,hr){tf(head,hx,-235+hy,hr)}};r.pose(0,0,0);return r}
function tree(g,x,y,w,h,c,leaf){E('rect',{x:x-w/2,y,width:w,height:h,fill:c},g);if(leaf)E('circle',{cx:x,cy:y,r:w*2.2,fill:leaf},g)}
function wave(g,y,col,amp,seed){const p=E('path',{fill:col},g);return l=>{let d=`M-60 1920 L-60 ${y}`;for(let x=-60;x<=1160;x+=40)d+=` L${x} ${y+Math.sin(x*.012+l*1.6+seed)*amp}`;d+=' L1160 1920Z';p.setAttribute('d',d)}}
// ----- scene art (a = group at 540,900; bg = full-screen group); returns update(l) -----
const ART=[];
ART[0]=(bg,a)=>{sky(bg,['#0b4a7a','#0a2f63','#04152f']);
 const rays=[0,1,2,3,4].map(i=>E('polygon',{points:`${100+i*220},0 ${150+i*220},0 ${i*220-140},1500 ${i*220-240},1500`,fill:'#9fe2ff',opacity:.1},bg));
 const pt=parts(bg,30,'#bfeaff',1,-110,7);
 const boat=E('g',{},bg);E('path',{d:'M-90 0 L90 0 L60 40 L-60 40Z',fill:'#7a4a22'},boat);E('rect',{x:-3,y:-70,width:6,height:70,fill:'#5a3a1a'},boat);E('path',{d:'M3 -70 L50 -20 L3 -20Z',fill:'#f2e3b8'},boat);
 const fish=E('g',{},a);E('ellipse',{cx:0,cy:300,rx:300,ry:300,fill:glow('#ffd86b')},fish);
 const tail=E('g',{},fish);E('path',{d:'M-200 0 Q-330 -130 -380 -150 Q-340 0 -380 150 Q-330 130 -200 0Z',fill:'#e9a400',stroke:'#8a5a00','stroke-width':5},tail);
 E('path',{d:'M-230 0 C-130 -190 150 -190 260 -20 C150 170 -130 190 -230 0Z',fill:'#f6b930',stroke:'#8a5a00','stroke-width':6},fish);
 for(let r=0;r<3;r++)for(let c=0;c<5;c++)E('path',{d:`M${-100+c*60+r*18} ${-60+r*55} q20 28 0 55`,fill:'none',stroke:'#c98a00','stroke-width':4},fish);
 E('path',{d:'M-60 -125 Q0 -230 90 -150Z',fill:'#e9a400',stroke:'#8a5a00','stroke-width':5},fish);E('path',{d:'M-30 110 Q40 220 80 120Z',fill:'#e9a400',stroke:'#8a5a00','stroke-width':5},fish);
 E('path',{d:'M262 -22 L360 -90 L290 -10Z',fill:'#fff3c4',stroke:'#8a5a00','stroke-width':3},fish);
 E('circle',{cx:195,cy:-40,r:22,fill:'#fff'},fish);E('circle',{cx:200,cy:-40,r:11,fill:'#111'},fish);
 const veda=E('g',{},a);E('ellipse',{cx:0,cy:0,rx:90,ry:90,fill:glow('#fff3b0')},veda);E('rect',{x:-40,y:-28,width:80,height:56,rx:6,fill:'#c8102e',stroke:GOLD,'stroke-width':4},veda);TX(veda,0,12,'వేద',34,'#fff3c4');
 return l=>{pt(l);rays.forEach((r,i)=>r.setAttribute('opacity',.08+.07*Math.sin(l*1.4+i)));tf(boat,540+Math.sin(l*1.5)*20,300+Math.sin(l*2)*6,Math.sin(l*1.5)*3);
  const p=eo(l/1.2);tf(fish,lerp(-700,-20,p)+Math.sin(l*2)*15,Math.sin(l*1.8)*25-20,Math.sin(l*2)*3,.95);tail.setAttribute('transform',`translate(-200 0) rotate(${Math.sin(l*7)*14}) translate(200 0)`);
  tf(veda,200,-330+Math.sin(l*2)*12,0,eb((l-1)/1)*1)}};
ART[1]=(bg,a)=>{sky(bg,['#f08a3c','#d4546a','#3a2a6a','#14305e']);E('circle',{cx:540,cy:560,r:200,fill:'#ffd27a',opacity:.8},bg);
 const w1=wave(bg,1280,'#1a4b88',14,0),w2=wave(bg,1360,'#13396b',18,2);
 const pt=parts(bg,20,'#ffe9a8',4,-40,5);
 const sh=E('g',{},a);E('ellipse',{cx:0,cy:290,rx:340,ry:50,fill:'#2f5a2a'},sh);E('path',{d:'M-330 280 C-330 80 330 80 330 280Z',fill:'#4a8a3a',stroke:'#1f4a1a','stroke-width':6},sh);
 [[-190,230],[-70,150],[70,150],[190,230]].forEach(([x,y])=>E('path',{d:`M${x-60} ${y+30} L${x} ${y-40} L${x+60} ${y+30} L${x+30} ${y+60} L${x-30} ${y+60}Z`,fill:'#3a7030',opacity:.7},sh));
 const hd=E('g',{},sh);E('ellipse',{cx:-390,cy:250,rx:90,ry:70,fill:'#4a8a3a',stroke:'#1f4a1a','stroke-width':5},hd);E('circle',{cx:-420,cy:235,r:10,fill:'#fff'},hd);E('circle',{cx:-423,cy:235,r:5,fill:'#111'},hd);
 const mt=E('g',{},a);E('path',{d:'M-170 90 L-60 -330 L-10 -250 L50 -420 L170 90Z',fill:'#8a5a3a',stroke:'#4a2a18','stroke-width':6},mt);E('path',{d:'M-60 -330 L-30 -290 L-80 -250Z M50 -420 L90 -300 L20 -320Z',fill:'#5ea04a'},mt);
 const rope=E('path',{fill:'none',stroke:'#3a2a1a','stroke-width':26,'stroke-linecap':'round'},a),rope2=E('path',{fill:'none',stroke:'#d8c26a','stroke-width':26,'stroke-dasharray':'18 22','stroke-linecap':'butt'},a);
 const side=(s,col)=>{const g=E('g',{},a);for(let i=0;i<3;i++){const p=E('g',{},g);E('rect',{x:-16,y:0,width:32,height:76,rx:10,fill:col},p);E('circle',{cx:0,cy:-14,r:24,fill:s<0?'#e8b88a':'#7a3a6a'},p);if(s>0)E('path',{d:'M-16 -34 L-10 -58 M16 -34 L10 -58',stroke:'#e8e0c0','stroke-width':5},p);p.i=i;g[i]=p}return g};
 const dv=side(-1,'#e8b92f'),as=side(1,'#a02a2a');
 const pot=E('g',{},a);E('ellipse',{cx:0,cy:0,rx:140,ry:140,fill:glow('#fff3b0')},pot);E('path',{d:'M-34 -30 Q-52 30 -20 50 L20 50 Q52 30 34 -30Z',fill:GOLD,stroke:'#8a5a00','stroke-width':4},pot);E('rect',{x:-24,y:-42,width:48,height:14,rx:4,fill:'#e0a020'},pot);TX(pot,0,110,'అమృతం',34,'#fff3c4');
 return l=>{pt(l);w1(l);w2(l);const sw=Math.sin(l*3)*30;tf(mt,0,-20+Math.sin(l*3)*8,sw/6);tf(sh,0,Math.sin(l*1.3)*8);tf(hd,Math.sin(l*1.2)*8,0);
  const d=`M-600 20 Q-300 -10 0 -30 Q300 -10 600 20`;rope.setAttribute('d',d);rope2.setAttribute('d',d);rope2.setAttribute('stroke-dashoffset',-sw*2);
  for(let i=0;i<3;i++){tf(dv[i],-380-i*70-sw*.6,-110-(i%2)*8);tf(as[i],380+i*70-sw*.6*-1,-110-(i%2)*8)}
  const k=eo((l-3)/1.3);pot.setAttribute('opacity',k);tf(pot,-300,-300-k*40+Math.sin(l*3)*8,0,k*1.0)}};
ART[2]=(bg,a)=>{sky(bg,['#e6b76a','#e9805a','#6a3a6a','#102a5a']);const w1=wave(bg,1180,'#1b4f8f',16,1),w2=wave(bg,1300,'#143f78',20,3),w3=wave(bg,1420,'#0f2f60',24,5);const pt=parts(bg,18,'#ffe9a8',8,-50,5);
 const earth=E('g',{},a);E('ellipse',{cx:0,cy:0,rx:300,ry:300,fill:glow('#8fe0ff')},earth);E('circle',{r:170,fill:'#2f78c8',stroke:'#fff','stroke-width':4},earth);[[-50,-60,70,40],[60,20,60,50],[-70,70,50,34]].forEach(([x,y,rx,ry])=>E('ellipse',{cx:x,cy:y,rx,ry,fill:'#4fae5a'},earth));
 const f=figure(a,{skin:'#3b6fd0',cloth:'#f2c230'});const hd=f.head;
 // boar head overlay
 const bh=E('g',{},hd);E('rect',{x:-80,y:-80,width:160,height:150,fill:'none'},bh);E('ellipse',{cx:0,cy:12,rx:66,ry:58,fill:'#5a4a5a',stroke:'#2a1a2a','stroke-width':4},bh);E('path',{d:'M-62 -40 L-90 -92 L-34 -62Z M62 -40 L90 -92 L34 -62Z',fill:'#5a4a5a',stroke:'#2a1a2a','stroke-width':4},bh);
 E('ellipse',{cx:0,cy:34,rx:46,ry:30,fill:'#a98a96',stroke:'#2a1a2a','stroke-width':4},bh);E('circle',{cx:-14,cy:34,r:6,fill:'#222'},bh);E('circle',{cx:14,cy:34,r:6,fill:'#222'},bh);
 E('path',{d:'M-44 44 Q-84 20 -70 -22 M44 44 Q84 20 70 -22',fill:'none',stroke:'#fff7e0','stroke-width':14,'stroke-linecap':'round'},bh);E('circle',{cx:-26,cy:-14,r:7,fill:'#fff'},bh);E('circle',{cx:26,cy:-14,r:7,fill:'#fff'},bh);
 return l=>{pt(l);w1(l);w2(l);w3(l);const p=eio((l-0.8)/2.6);tf(earth,0,lerp(330,-250,p)+Math.sin(l*2)*6,l*8);
  f.g.setAttribute('transform',`translate(0 ${70+Math.sin(l*2)*8}) scale(1.05)`);f.L.set(lerp(30,150,p),lerp(0,-30,p));f.R.set(lerp(-30,-150,p),lerp(0,30,p));f.pose(0,Math.sin(l*2)*3,Math.sin(l*2)*2)}};
ART[3]=(bg,a)=>{sky(bg,['#2a1020','#8a2a28','#f08a3c']);E('rect',{x:0,y:1450,width:1080,height:470,fill:'#3a1a18'},bg);
 for(const x of[90,990])E('rect',{x:x-60,y:200,width:120,height:1300,fill:'#6a2a22',stroke:'#2a0a08','stroke-width':6},bg);E('path',{d:'M30 430 Q540 180 1050 430 L1050 520 Q540 280 30 520Z',fill:'#8a3a2a',stroke:'#2a0a08','stroke-width':6},bg);
 const pt=parts(bg,24,'#ffcf7a',12,-70,5);const rays=E('g',{},a);for(let i=0;i<14;i++)E('polygon',{points:`0,0 ${-40},-700 ${40},-700`,fill:'#ffd27a',opacity:.22,transform:`rotate(${i*25.7})`},rays);
 const pil=E('g',{},a);E('rect',{x:-130,y:-460,width:260,height:880,fill:'#8a4a30',stroke:'#2a0a08','stroke-width':6},pil);const crack=E('path',{d:'M0 -460 L-30 -300 L24 -200 L-34 -80 L30 40 L-26 180 L12 420',fill:'none',stroke:'#ffe9a0','stroke-width':12},pil);
 const n=E('g',{},a);const mane=E('g',{},n);for(let k=0;k<18;k++){const an=k/18*6.2832,x=Math.cos(an)*118,y=-250+Math.sin(an)*118;E('ellipse',{cx:x,cy:y,rx:46,ry:22,transform:`rotate(${an*57.3} ${x} ${y})`,fill:'#d99a35',stroke:'#7a4a12','stroke-width':3},mane)}
 const body=E('g',{},n);E('path',{d:'M-110 -150 Q-130 60 -80 200 L80 200 Q130 60 110 -150Z',fill:'#e8b04a',stroke:'#7a4a12','stroke-width':4},body);E('path',{d:'M-90 190 L-110 420 L110 420 L90 190Z',fill:'#f2c230',stroke:'#7a5a12','stroke-width':4},body);
 const L=arm(body,-100,-130,'#e8b04a',40),R=arm(body,100,-130,'#e8b04a',40);[L,R].forEach(o=>{for(const x of[-10,0,10])E('path',{d:`M${x} 122 L${x*1.6} 168`,stroke:'#fff',...{'stroke-width':6,'stroke-linecap':'round'}},o.fo)});
 const fh=E('g',{transform:'translate(0 -250)'},n);E('circle',{r:100,fill:'#e0a030',stroke:'#7a4a12','stroke-width':4},fh);E('ellipse',{cx:0,cy:40,rx:50,ry:42,fill:'#f4d890',stroke:'#7a4a12','stroke-width':3},fh);E('ellipse',{cx:0,cy:12,rx:18,ry:12,fill:'#7a2a2a'},fh);
 E('path',{d:'M-22 58 Q0 100 22 58Z',fill:'#7a1a1a'},fh);E('path',{d:'M-18 60 L-14 78 L-8 62 M18 60 L14 78 L8 62',fill:'#fff'},fh);[-44,44].forEach(x=>{E('ellipse',{cx:x,cy:-18,rx:22,ry:14,fill:'#fff3c4',stroke:'#7a2a2a','stroke-width':3},fh);E('circle',{cx:x,cy:-18,r:7,fill:'#c8102e'},fh)});E('path',{d:'M-70 -48 L-22 -26 M70 -48 L22 -26',stroke:'#4a2a10','stroke-width':9,'stroke-linecap':'round'},fh);
 const pr=E('g',{},a);E('ellipse',{cx:0,cy:60,rx:30,ry:44,fill:'#f0c8a0'},pr);E('circle',{cx:0,cy:0,r:26,fill:'#f0c8a0'},pr);E('path',{d:'M-14 70 L14 70 L10 56 L-10 56Z',fill:'#fff'},pr);E('path',{d:'M-8 40 L8 40',stroke:'#c8102e','stroke-width':4},pr);
 return l=>{pt(l);const b=eb((l-1.1)/.5);tf(pil,0,0,0,1);crack.setAttribute('opacity',cl(l/.8));pil.setAttribute('opacity',1-cl((l-1.1)/.3)*.8);rays.setAttribute('opacity',cl((l-1)/.4));tf(rays,0,-250,l*6);
  n.setAttribute('opacity',cl((l-1)/.2));tf(n,0,60,0,b*1.05);const a1=Math.sin(l*5)*14;L.set(150+a1,-30);R.set(-150-a1,30);tf(fh,0,-250,Math.sin(l*6)*2);tf(mane,0,0,0,1+Math.sin(l*8)*.02);tf(pr,-330,420+Math.sin(l*3)*3,0,1);}};
ART[4]=(bg,a)=>{sky(bg,['#9fd8ff','#f9e7b0','#7ec27a']);E('rect',{x:0,y:1380,width:1080,height:540,fill:'#5aa04a'},bg);E('circle',{cx:860,cy:420,r:90,fill:'#fff3b0'},bg);const pt=parts(bg,16,'#ffffff',16,-40,6);
 const fire=E('g',{},bg);E('rect',{x:150,y:1280,width:200,height:30,fill:'#6a4a2a'},fire);const fl=[0,1,2].map(i=>E('path',{d:`M${200+i*50} 1280 Q${190+i*50} 1200 ${220+i*50} 1130 Q${250+i*50} 1200 ${240+i*50} 1280Z`,fill:i==1?'#ffb020':'#ff6a20'},fire));
 const ring=E('g',{},a);for(let i=0;i<3;i++)E('ellipse',{cx:0,cy:330,rx:90+i*40,ry:20+i*8,fill:'none',stroke:'#f4c542',opacity:.5,'stroke-width':4},ring);
 const v=E('g',{},a);const f=figure(v,{skin:'#d9a070',cloth:'#f6efe0',crown:false,garland:'#fff',tilak:'#c8102e'});E('path',{d:'M-64 -270 Q0 -330 64 -270 Q40 -300 0 -300 Q-40 -300 -64 -270Z',fill:'#2a1a10'},f.head);E('circle',{cx:0,cy:-292,r:20,fill:'#2a1a10'},f.head);
 const um=E('g',{transform:'translate(0 112)'},f.R.fo);E('path',{d:'M-130 -80 Q0 -240 130 -80Z',fill:'#e8b92f',stroke:'#7a4a12','stroke-width':4},um);E('line',{x1:0,y1:-80,x2:0,y2:110,stroke:'#6a4a2a','stroke-width':8},um);E('line',{x1:0,y1:-80,x2:0,y2:-200,stroke:'#6a4a2a','stroke-width':6},um);
 const stp=[0,1,2].map(i=>{const e=E('g',{},a);E('ellipse',{rx:60,ry:100,fill:glow('#ffd27a')},e);E('path',{d:'M-18 40 Q-30 -40 -4 -70 Q20 -60 24 -10 Q20 40 -18 40Z',fill:'#f4c542',stroke:'#8a5a00','stroke-width':3},e);return e});
 return l=>{pt(l);fl.forEach((f2,i)=>f2.setAttribute('transform',`translate(0 ${Math.sin(l*9+i)*6}) scale(1 ${1+Math.sin(l*11+i)*.12})`));
  const g1=eio((l-1.6)/1.6);const sc=lerp(.42,1.85,g1);const x=lerp(-280,0,eo(l/1.2));v.setAttribute('transform',`translate(${x} ${lerp(560,470,g1)}) scale(${sc})`);
  f.L.set(10,Math.sin(l*3)*4);f.R.set(-10,-100+Math.sin(l*3)*3);f.pose(0,0,Math.sin(l*2)*2);
  const st=[2.8,3.5,4.2];stp.forEach((e,i)=>{const k=eb((l-st[i])/.4);e.setAttribute('opacity',cl((l-st[i])*4));tf(e,300-0*i,-500+i*-0+[180,-130,-420][i],0,k*.8)});tf(ring,0,0)}};
ART[5]=(bg,a)=>{sky(bg,['#3a0f10','#a82a1a','#f08a3c']);const pt=parts(bg,30,'#ffb060',20,-90,5);
 [60,230,430,640,850,1010].forEach((x,i)=>{E('rect',{x:x-30,y:300,width:60,height:1300,fill:'#1a0a0a'},bg);E('ellipse',{cx:x,cy:340,rx:110,ry:90,fill:'#2a1010'},bg)});E('rect',{x:0,y:1450,width:1080,height:470,fill:'#1a0a0a'},bg);
 const f=figure(a,{skin:'#c98860',cloth:'#7a5a2a',crown:false,garland:'#6a3a1a',tilak:'#f4c542'});
 E('path',{d:'M-68 -250 Q0 -330 68 -250 Q60 -290 0 -300 Q-60 -290 -68 -250Z',fill:'#3a2010'},f.head);E('circle',{cx:0,cy:-302,r:26,fill:'#3a2010'},f.head);E('path',{d:'M-50 20 Q0 120 50 20 Q0 70 -50 20Z',fill:'#3a2010'},f.head);
 const axe=E('g',{transform:'translate(0 112)'},f.R.fo);E('rect',{x:-6,y:-260,width:12,height:420,fill:'#6a4a2a'},axe);E('path',{d:'M6 -250 Q150 -230 150 -130 Q140 -60 6 -70Z',fill:'#cfd5dc',stroke:'#4a4f58','stroke-width':5},axe);E('path',{d:'M30 -230 Q130 -200 130 -130',stroke:'#fff','stroke-width':6,fill:'none'},axe);
 const flash=E('circle',{r:200,fill:glow('#ffe9a0')},a);
 return l=>{pt(l);const sw=Math.sin(l*2.5);f.R.set(-70-Math.max(0,sw)*50,-30+sw*20);f.L.set(20,10);f.pose(0,0,Math.sin(l*2)*2);f.g.setAttribute('transform',`translate(0 ${Math.sin(l*2)*6})`);const k=cl(1-Math.abs(l%2.51-2.1)*4);flash.setAttribute('opacity',k);tf(flash,230,-300,0,1)}};
ART[6]=(bg,a)=>{sky(bg,['#f9c97a','#f09a6a','#e86a7a','#4a3a7a']);E('circle',{cx:540,cy:680,r:150,fill:'#fff0b0'},bg);const w=wave(bg,1260,'#2a4a8a',10,1),w2=wave(bg,1360,'#1c3a70',14,4);
 E('path',{d:'M0 1260 L0 1100 L90 1100 L90 1040 L140 1040 L140 1100 L230 1100 L230 1000 L260 960 L290 1000 L290 1100 L1080 1100 L1080 1260Z',fill:'#2a1830'},bg);const fl=E('ellipse',{cx:260,cy:960,rx:60,ry:80,fill:glow('#ff8a30')},bg);const pt=parts(bg,18,'#ffd27a',24,-40,5);
 const f=figure(a,{skin:'#3b6fd0',cloth:'#f2c230'});const q=E('g',{},f.g);E('rect',{x:70,y:-300,width:40,height:240,rx:8,fill:'#8a4a22',transform:'rotate(18)'},q);[0,1,2].forEach(i=>E('line',{x1:92+i*10,y1:-300,x2:98+i*10,y2:-340,stroke:'#e8e0c0','stroke-width':4},q));
 const bow=E('g',{transform:'translate(0 112)'},f.L.fo);E('path',{d:'M0 -260 Q-150 0 0 260',fill:'none',stroke:'#6a3a1a','stroke-width':12,'stroke-linecap':'round'},bow);const str=E('path',{fill:'none',stroke:'#fff','stroke-width':3},bow);
 const arw=E('g',{},a);E('line',{x1:-90,y1:0,x2:90,y2:0,stroke:'#e8d8a0','stroke-width':8},arw);E('path',{d:'M90 -14 L130 0 L90 14Z',fill:'#cfd5dc'},arw);E('ellipse',{cx:0,cy:0,rx:200,ry:60,fill:glow('#ffe080')},arw);
 return l=>{pt(l);w(l);w2(l);fl.setAttribute('opacity',.6+.4*Math.sin(l*9));const dr=cl((l-1.2)/1.2),sh=cl((l-2.6)/.4);f.L.set(-90,-15);f.R.set(lerp(-90,-110,dr),lerp(-20,-10,dr));f.pose(0,0,Math.sin(l*2)*1.5);
  f.g.setAttribute('transform',`translate(-80 ${Math.sin(l*2)*5})`);str.setAttribute('d',`M0 -260 L${-sh*0+lerp(0,-120,dr*(1-sh))} 0 L0 260`);
  arw.setAttribute('opacity',cl(dr*3)-cl((l-3.4)*2));const ax=lerp(110,330,eio(dr))+eo((l-2.6)/.9)*620;tf(arw,ax,-45,0,1)}};
ART[7]=(bg,a)=>{sky(bg,['#06102e','#14285a','#2a3f7a']);E('circle',{cx:760,cy:480,r:170,fill:glow('#fff3c4')},bg);E('circle',{cx:760,cy:480,r:100,fill:'#fff6d8'},bg);
 for(let i=0;i<40;i++)E('circle',{cx:rnd(i)*1080,cy:rnd(i+50)*900,r:1+rnd(i+9)*3,fill:'#fff',opacity:.7},bg);
 E('rect',{x:0,y:1350,width:1080,height:570,fill:'#0e2a3e'},bg);const w=wave(bg,1360,'#1a4a6e',8,2);
 tree(bg,160,500,60,900,'#2a1a10','#1f5a3a');[[60,420],[260,520],[100,640]].forEach(([x,y])=>E('circle',{cx:x,cy:y,r:90,fill:'#2a7a4a',opacity:.9},bg));
 const cow=E('g',{transform:'translate(900 1300)'},bg);E('ellipse',{cx:0,cy:0,rx:80,ry:44,fill:'#f2efe6'},cow);E('circle',{cx:-84,cy:-26,r:26,fill:'#f2efe6'},cow);E('rect',{x:-50,y:30,width:14,height:50,fill:'#f2efe6'},cow);E('rect',{x:30,y:30,width:14,height:50,fill:'#f2efe6'},cow);
 const f=figure(a,{skin:'#3b6fd0',cloth:'#f2c230',crown:false,garland:'#f08aa8'});const fe=E('g',{},f.head);E('path',{d:'M-56 -50 Q0 -130 56 -50Z',fill:'#2a1a10'},fe);E('path',{d:'M0 -112 Q-50 -190 0 -250 Q50 -190 0 -112Z',fill:'#2fa38a',stroke:'#0a4a3a','stroke-width':3},fe);E('ellipse',{cx:0,cy:-190,rx:16,ry:26,fill:'#2a4aa0'},fe);E('circle',{cx:0,cy:-190,r:7,fill:'#f4c542'},fe);
 const fl=E('g',{},f.g);E('rect',{x:-190,y:-8,width:340,height:16,rx:8,fill:'#d9a040',stroke:'#7a4a12','stroke-width':3,transform:'translate(0 -205) rotate(-12)'},fl);
 const notes=[0,1,2,3,4].map(i=>TX(a,0,0,['♪','♫','♪','♫','♪'][i],64,'#ffe9a0',700));
 return l=>{w(l);const sw=Math.sin(l*2);f.g.setAttribute('transform',`translate(${sw*14} ${70+Math.sin(l*3)*4}) rotate(${sw*2})`);f.pose(-20,0,-8+sw*4);f.L.set(70,-120+Math.sin(l*8)*3);f.R.set(-60,-125);
  notes.forEach((n,i)=>{const k=((l*.6+i*.2)%1);n.setAttribute('transform',`translate(${-300+k*-90+Math.sin(l*3+i)*30} ${-250-k*420})`);n.setAttribute('opacity',Math.sin(k*3.14))});cow.setAttribute('transform',`translate(900 ${1300+Math.sin(l*2)*3})`)}};
ART[8]=(bg,a)=>{sky(bg,['#ffe7b0','#f2c27a','#e89a6a']);E('circle',{cx:540,cy:560,r:260,fill:glow('#fff6d0')},bg);E('rect',{x:0,y:1450,width:1080,height:470,fill:'#7a5a3a'},bg);
 E('path',{d:'M-60 160 Q540 60 1140 160 L1140 250 Q540 180 -60 250Z',fill:'#2f6a3a'},bg);[0,1,2,3,4,5,6,7,8].forEach(i=>E('circle',{cx:i*140,cy:210+rnd(i)*80,r:110,fill:'#3a8a4a',opacity:.95},bg));
 const lv=[...Array(24)].map((_,i)=>({e:E('path',{d:'M0 0 Q14 10 0 28 Q-14 10 0 0Z',fill:'#6ab04a'},bg),x:rnd(i)*1080,y:rnd(i+3)*1000,v:50+rnd(i)*60}));
 const halo=E('circle',{cx:0,cy:-190,r:230,fill:glow('#ffe9a0')},a);const lot=E('g',{},a);for(let i=-3;i<=3;i++)E('ellipse',{cx:i*80,cy:372-Math.abs(i)*8,rx:50,ry:34,fill:i%2?'#f48fb1':'#f8bbd0',stroke:'#c2185b','stroke-width':3,transform:`rotate(${i*8} ${i*80} 380)`},lot);
 const b=E('g',{},a);E('path',{d:'M-260 350 Q-250 150 -110 90 L110 90 Q250 150 260 350Z',fill:'#f08a24',stroke:'#8a4a10','stroke-width':5},b);E('path',{d:'M-100 90 Q0 220 120 90',fill:'none',stroke:'#c8641a','stroke-width':8},b);
 E('path',{d:'M-130 340 Q0 270 130 340 Q0 380 -130 340Z',fill:'#d9a070',stroke:'#7a4a12','stroke-width':3},b);
 const hd=E('g',{transform:'translate(0 -110)'},b);E('rect',{x:-24,y:40,width:48,height:60,fill:'#e0aa70'},hd);E('circle',{r:78,fill:'#e0aa70',stroke:'#7a4a12','stroke-width':3},hd);E('path',{d:'M-76 -20 Q0 -100 76 -20 Q70 -60 0 -80 Q-70 -60 -76 -20Z',fill:'#2a2a50'},hd);E('circle',{cx:0,cy:-96,r:30,fill:'#2a2a50'},hd);E('circle',{cx:0,cy:-124,r:12,fill:'#f4c542'},hd);E('path',{d:'M-42 -4 Q-28 8 -14 -4 M14 -4 Q28 8 42 -4',fill:'none',stroke:'#3a2010','stroke-width':5,'stroke-linecap':'round'},hd);E('path',{d:'M-18 34 Q0 46 18 34',fill:'none',stroke:'#7a2a2a','stroke-width':4},hd);E('circle',{cx:0,cy:-34,r:6,fill:'#c8102e'},hd);
 [-1,1].forEach(s=>E('ellipse',{cx:s*84,cy:6,rx:14,ry:30,fill:'#e0aa70',stroke:'#7a4a12','stroke-width':3},hd));
 return l=>{lv.forEach(o=>{o.e.setAttribute('transform',`translate(${o.x+Math.sin(l*1.5+o.v)*30} ${(o.y+o.v*l)%1100}) rotate(${Math.sin(l+o.v)*60})`)});halo.setAttribute('r',230+Math.sin(l*2)*16);tf(b,0,Math.sin(l*1.4)*6)}};
ART[9]=(bg,a)=>{sky(bg,['#10122a','#3a2a6a','#c8641a','#f4b45a']);const pt=parts(bg,24,'#ffd27a',32,-30,5);
 const cl1=[0,1,2,3].map(i=>E('ellipse',{cx:i*300,cy:200+i%2*120,rx:240,ry:70,fill:'#1a1a3a',opacity:.8},bg));const lt=E('path',{d:'M300 80 L260 260 L310 260 L240 480',fill:'none',stroke:'#fff7c0','stroke-width':8},bg);
 E('rect',{x:0,y:1400,width:1080,height:520,fill:'#2a1a2a'},bg);E('path',{d:'M0 1400 Q300 1330 540 1400 T1080 1380 L1080 1450 L0 1450Z',fill:'#3a2a3a'},bg);
 const hs=E('g',{},a);const rear=E('g',{},hs);
 E('ellipse',{cx:0,cy:60,rx:240,ry:340,fill:glow('#fff3c4')},rear);
 E('path',{d:'M-140 40 Q-200 -80 -80 -150 L140 160 Q-20 280 -140 40Z',fill:'#f4f4f4',stroke:'#9aa3ad','stroke-width':5},rear);
 E('path',{d:'M-90 -140 Q-100 -330 20 -380 Q60 -330 40 -250 L-40 -120Z',fill:'#f4f4f4',stroke:'#9aa3ad','stroke-width':5},rear);E('path',{d:'M20 -380 L150 -330 L130 -280 L40 -300Z',fill:'#f4f4f4',stroke:'#9aa3ad','stroke-width':5},rear);E('circle',{cx:50,cy:-335,r:9,fill:'#111'},rear);E('path',{d:'M-70 -330 Q-150 -280 -130 -150 Q-110 -260 -70 -290Z',fill:'#cfd5dc'},rear);
 E('path',{d:'M-140 40 Q-290 40 -320 180 Q-230 80 -130 120Z',fill:'#cfd5dc'},rear);
 E('path',{d:'M-40 140 L-150 400 L-100 410 L10 190Z M70 170 L130 420 L180 400 L130 150Z',fill:'#f4f4f4',stroke:'#9aa3ad','stroke-width':5},rear);E('path',{d:'M-60 -140 L-130 -40 L-100 -20 L-20 -100Z M30 -80 L120 -180 L150 -160 L70 -40Z',fill:'#f4f4f4',stroke:'#9aa3ad','stroke-width':5},rear);
 const rd=E('g',{transform:'translate(-20 -150) scale(.7)'},rear);const f=figure(rd,{skin:'#3b6fd0',cloth:'#f2c230'});
 const sw=E('g',{transform:'translate(0 112)'},f.R.fo);E('rect',{x:-8,y:-40,width:16,height:60,fill:'#6a4a2a'},sw);E('rect',{x:-30,y:-50,width:60,height:12,fill:GOLD},sw);E('path',{d:'M-10 -50 L0 -420 L10 -50Z',fill:'#e8f4ff',stroke:'#fff','stroke-width':3},sw);const fire=E('ellipse',{cx:0,cy:-260,rx:70,ry:240,fill:glow('#ffb040')},sw);
 return l=>{pt(l);const fl=Math.max(0,Math.sin(l*2.2-.5));cl1.forEach((c,i)=>c.setAttribute('cx',((i*300+l*30)%1500)-200));lt.setAttribute('opacity',fl>.9?1:0);
  tf(hs,0,60+Math.sin(l*2.2)*14,lerp(-4,6,fl),1);rear.setAttribute('transform',`rotate(${Math.sin(l*2.2)*-4} 0 300)`);f.R.set(-160,-20);f.L.set(70,40);fire.setAttribute('opacity',.7+.3*Math.sin(l*10))}};
// ----- scene shell -----
const SC=D.SC,DUR=D.DUR,S0=D.S0,SL=D.SL,TR=D.TR;
const scenes=[];
function dots(g,k){for(let i=0;i<10;i++)E('circle',{cx:290+i*55,cy:150,r:i<=k?13:8,fill:i<=k?GOLD:'#ffffff',opacity:i<=k?1:.35},g)}
SC.forEach((s,i)=>{const g=E('g',{},svg);const bg=E('g',{},g),a=E('g',{transform:'translate(540 900)'},g);const u=ART[i](bg,a);const ov=E('g',{},g);
 const sh=E('rect',{x:0,y:1380,width:1080,height:540,fill:vgrad(['rgba(0,0,0,0)','rgba(0,0,0,.65)'])},ov);E('rect',{x:0,y:0,width:1080,height:420,fill:vgrad(['rgba(0,0,0,.55)','rgba(0,0,0,0)'])},ov);
 dots(ov,i);TX(ov,540,230,`${i+1} / 10`,40,'#fff',700);
 const nm=TX(ov,540,350,s.te,150,GOLD,700,900);const en=TX(ov,540,415,s.en,44,'#fff',700,900);
 const q1=TX(ov,540,1500,s.q[0],66,'#fff',700,980),q2=TX(ov,540,1580,s.q[1],66,'#fff',700,980),ft=TX(ov,540,1665,s.f,38,'#ffd9a0',400,980);
 scenes.push({g,u,nm,en,q1,q2,ft})});
// hook / outro
function ringScene(kind){const g=E('g',{},svg);E('rect',{width:1080,height:1920,fill:vgrad(['#1a0a3a','#4a1a6a','#a8326a','#1a0a3a'])},g);const pt=parts(g,30,'#ffd27a',kind?60:40,-50,6);
 const c=E('g',{transform:'translate(540 880)'},g);E('circle',{r:420,fill:glow('#ffc0e0')},c);const ch=E('g',{},c);
 for(let i=0;i<12;i++)E('path',{d:'M-18 -120 L0 -260 L18 -120Z',fill:GOLD,transform:`rotate(${i*30})`},ch);E('circle',{r:130,fill:'none',stroke:GOLD,'stroke-width':14},ch);E('circle',{r:80,fill:'#3b6fd0',stroke:GOLD,'stroke-width':6},ch);
 const ring=E('g',{},c);const disks=D.SC.map((s,i)=>{const d=E('g',{},ring);E('circle',{r:78,fill:'#2a1048',stroke:GOLD,'stroke-width':5},d);const t=TX(d,0,12,s.te,s.te.length>5?30:38,'#fff',700,130);return d});
 const o=E('g',{},g);TX(o,540,330,'విష్ణు దశావతారాలు',70,GOLD,700,960);const t1=TX(o,540,1470,'మీరు ఏ అవతారం?',120,'#fff',700,980);
 const t2=TX(o,540,1590,kind?'కామెంట్‌లో చెప్పండి':'చివరి వరకు చూడండి',60,'#ffd9a0',700,980);const t3=kind?TX(o,540,1660,'ఫాలో చేయండి',44,'#fff',400,900):null;
 return{g,u:l=>{pt(l);ch.setAttribute('transform',`rotate(${l*20})`);const lit=kind?10:cl((l-.6)/.45,0,10);disks.forEach((d,i)=>{const ang=(i/10)*6.2832-1.5708+l*(kind?.15:.25),R=330;const k=kind?1:eb((l-.2-i*.12)/.4);tf(d,Math.cos(ang)*R,Math.sin(ang)*R,0,.9*k*(1+.08*Math.sin(l*4+i)))});tf(t1,0,0,0,1);t1.setAttribute('transform',`scale(${1+Math.sin(l*3)*.015}) `);t1.setAttribute('transform-origin','540 1440')}}}
const HOOK=ringScene(0),OUT=ringScene(1);
const order=[HOOK,...scenes,OUT];
window.DUR=DUR;window.ready=true;
window.render=t=>{order.forEach((s,k)=>{const st=D.ST[k];const en=k===order.length-1?DUR+1:D.ST[k+1];const vis=t>=st&&t<en+TR;s.g.setAttribute('display',vis?'':'none');if(!vis)return;const l=t-st;s.g.setAttribute('opacity',k===0?1:cl(l/TR));
  s.u(l);if(s.q1){const f=(d,y)=>{const e=eo((l-d)/.5);return[e,y+(1-e)*30]};
   [['nm',0,350],['en',.25,415],['q1',.7,1500],['q2',1,1580],['ft',1.5,1665]].forEach(([n,d,y])=>{const[e,yy]=f(d,y);s[n].setAttribute('opacity',e);s[n].setAttribute('y',yy)})}})};
render(0);
