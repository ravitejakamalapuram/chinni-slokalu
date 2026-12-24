// ---------- attributes (drawn around hand origin, pointing up)
const AT={
 lotus:g=>{E('path',{d:'M0 40L0 -8',stroke:'#3a8a3a','stroke-width':5},g);for(const a of[-50,-25,0,25,50])E('path',{d:'M0 0C-12 -14 -9 -36 0 -46C9 -36 12 -14 0 0Z',fill:'#f48fb1',stroke:'#fff','stroke-width':1,transform:`rotate(${a})`},g);E('circle',{cx:0,cy:-6,r:5,fill:'#ffd23f'},g)},
 trishul:g=>{E('rect',{x:-3,y:-120,width:6,height:200,fill:'#e0b84a'},g);E('path',{d:'M-24 -90Q-24 -120 -18 -140L-10 -120L0 -160L10 -120L18 -140Q24 -120 24 -90Q12 -102 0 -98Q-12 -102 -24 -90Z',fill:'#f3d27a',stroke:'#a07a20','stroke-width':1.5},g)},
 sword:g=>{E('path',{d:'M-8 20L-8 -100L0 -126L8 -100L8 20Z',fill:'#dfe6ee',stroke:'#8a96a3','stroke-width':1.5},g);E('rect',{x:-24,y:18,width:48,height:8,rx:3,fill:'#e0b84a'},g);E('rect',{x:-5,y:26,width:10,height:30,fill:'#7a3a1a'},g)},
 kalash:g=>{E('path',{d:'M-30 -20Q-40 20 -16 34L16 34Q40 20 30 -20Z',fill:'#e8b83a',stroke:'#a07a20','stroke-width':2},g);E('rect',{x:-16,y:-34,width:32,height:16,fill:'#e8b83a'},g);for(const a of[-40,0,40])E('path',{d:'M0 -34Q8 -60 0 -78Q-8 -60 0 -34Z',fill:'#3a9a3a',transform:`rotate(${a} 0 -34)`},g);E('circle',{cx:0,cy:-58,r:13,fill:'#8a5a2a'},g)},
 water:g=>{AT.kalash(g);for(let i=0;i<3;i++)E('path',{d:`M${-12+i*12} 34Q${-20+i*20} 80 ${-14+i*14} 130`,stroke:'#7fd1ff','stroke-width':4,fill:'none',opacity:.8},g)},
 bee:g=>{AT.lotus(g);const b=G(g,{transform:'translate(0 -52)'});E('ellipse',{cx:0,cy:0,rx:15,ry:10,fill:'#f2c200'},b);E('rect',{x:-4,y:-9,width:5,height:18,fill:'#222'},b);E('rect',{x:5,y:-8,width:5,height:16,fill:'#222'},b);E('ellipse',{cx:-4,cy:-14,rx:10,ry:6,fill:'#cfe8ff',opacity:.8},b)},
 veena:g=>{E('path',{d:'M-40 70L40 -110',stroke:'#7a4a1e','stroke-width':9,'stroke-linecap':'round'},g);E('ellipse',{cx:-40,cy:70,rx:26,ry:20,fill:'#a8661e',transform:'rotate(-30 -40 70)'},g);E('circle',{cx:44,cy:-116,r:14,fill:'#a8661e'},g);E('path',{d:'M-30 60L36 -100',stroke:'#fff3c4','stroke-width':1.5},g)},
 flame:g=>{flameShape(g,0,30,1.1);E('circle',{cx:0,cy:-20,r:60,fill:glow('#ff9a2a'),style:'mix-blend-mode:screen'},g)},
 chain:g=>{for(let i=0;i<10;i++)E('ellipse',{cx:Math.sin(i*.8)*24,cy:-40+i*14,rx:11,ry:7,fill:'none',stroke:'#cfd6de','stroke-width':4,transform:`rotate(${i%2?90:0} ${Math.sin(i*.8)*24} ${-40+i*14})`},g)},
 bow:g=>{E('path',{d:'M-8 70Q-60 -10 -8 -90',stroke:'#4caf50','stroke-width':9,fill:'none','stroke-linecap':'round'},g);E('path',{d:'M-8 70L-8 -90',stroke:'#fff','stroke-width':1.5},g);for(let i=0;i<5;i++)E('circle',{cx:-30+i*12,cy:-96-(i%2)*10,r:7,fill:['#ff4d8d','#ff9f43','#ffd23f','#ff6b6b','#f48fb1'][i]},g)},
 noose:g=>{E('circle',{cx:0,cy:0,r:24,fill:'none',stroke:'#e53935','stroke-width':6},g);E('circle',{cx:0,cy:0,r:12,fill:'none',stroke:'#e53935','stroke-width':5},g);E('path',{d:'M20 14Q40 50 20 70',stroke:'#e53935','stroke-width':5,fill:'none'},g)},
 goad:g=>{E('rect',{x:-3,y:-80,width:6,height:130,fill:'#e0b84a'},g);E('path',{d:'M0 -80Q34 -90 28 -50',stroke:'#e0b84a','stroke-width':7,fill:'none','stroke-linecap':'round'},g)},
 boon:g=>{E('circle',{cx:0,cy:-6,r:26,fill:'#e8b48a'},g);E('circle',{cx:0,cy:-6,r:9,fill:'#d62828'},g);for(let i=0;i<5;i++)E('rect',{x:-3,y:-62,width:6,height:30,rx:3,fill:'#e8b48a',transform:`rotate(${-40+i*20} 0 -6)`},g)},
 book:g=>{E('rect',{x:-30,y:-34,width:60,height:68,rx:4,fill:'#fff3c4',stroke:'#a07a20','stroke-width':3},g);for(let i=0;i<4;i++)E('rect',{x:-20,y:-22+i*12,width:40,height:3,fill:'#a07a20'},g)},
 mala:g=>{for(let i=0;i<14;i++)E('circle',{cx:Math.cos(i/14*6.28)*30,cy:Math.sin(i/14*6.28)*30,r:5,fill:'#f3d27a',stroke:'#a07a20'},g)},
 coins:g=>{E('path',{d:'M-34 -10Q-44 30 -18 44L18 44Q44 30 34 -10Z',fill:'#e8b83a',stroke:'#a07a20','stroke-width':2},g);for(let i=0;i<6;i++)E('circle',{cx:-24+i*10,cy:-18-(i%2)*8,r:9,fill:'#ffd23f',stroke:'#a07a20'},g)},
 parrot:g=>{E('ellipse',{cx:0,cy:0,rx:15,ry:26,fill:'#43a047'},g);E('circle',{cx:0,cy:-30,r:13,fill:'#43a047'},g);E('path',{d:'M8 -30L26 -24L10 -22Z',fill:'#e53935'},g);E('path',{d:'M-6 24L-10 64L4 26Z',fill:'#e53935'},g)},
 skull:g=>{E('circle',{cx:0,cy:-6,r:24,fill:'#eee6d6',stroke:'#999'},g);E('rect',{x:-12,y:12,width:24,height:12,fill:'#eee6d6',stroke:'#999'},g);E('circle',{cx:-9,cy:-6,r:6,fill:'#222'},g);E('circle',{cx:9,cy:-6,r:6,fill:'#222'},g)},
 lizard:g=>{E('path',{d:'M0 34Q-14 10 0 -10Q14 -30 0 -50',stroke:'#6a8f2a','stroke-width':11,fill:'none','stroke-linecap':'round'},g);E('circle',{cx:0,cy:-54,r:9,fill:'#6a8f2a'},g);for(const[dx,dy]of[[-14,-8],[14,-8],[-12,18],[12,18]])E('path',{d:`M0 ${dy}L${dx*1.8} ${dy+8}`,stroke:'#6a8f2a','stroke-width':4},g)},
 scorpion:g=>{E('ellipse',{cx:0,cy:10,rx:18,ry:12,fill:'#3a2a1e'},g);E('path',{d:'M12 8Q40 -10 22 -40Q16 -50 6 -44',stroke:'#3a2a1e','stroke-width':7,fill:'none'},g);E('path',{d:'M-14 0L-34 -18M-14 10L-36 8',stroke:'#3a2a1e','stroke-width':5},g)},
 vajra:g=>{E('rect',{x:-6,y:-20,width:12,height:40,fill:'#e0b84a'},g);for(const d of[-1,1]){E('path',{d:`M${d*18} -20Q${d*30} -60 0 -90M${d*18} 20Q${d*30} 60 0 90`,stroke:'#f3d27a','stroke-width':6,fill:'none'},g)}E('circle',{cx:0,cy:0,r:60,fill:glow('#7fc6ff'),style:'mix-blend-mode:screen'},g)},
 hibiscus:g=>{for(let i=0;i<5;i++)E('ellipse',{cx:0,cy:-20,rx:14,ry:26,fill:'#e61e2a',transform:`rotate(${i*72})`},g);E('path',{d:'M0 0L0 -50',stroke:'#ffd23f','stroke-width':4},g)},
 ruby:g=>{E('path',{d:'M0 -40L26 -10L0 36L-26 -10Z',fill:'#e0143c',stroke:'#ff8aa0','stroke-width':2},g);E('path',{d:'M0 -40L-8 -10L0 36M0 -40L8 -10',stroke:'#ff8aa0',fill:'none'},g);E('circle',{cx:0,cy:0,r:62,fill:glow('#ff3b5c'),style:'mix-blend-mode:screen'},g)},
 conch:g=>{E('path',{d:'M-20 30Q-34 -20 0 -40Q34 -20 18 30Q0 44 -20 30Z',fill:'#fff5e6',stroke:'#c9a86a','stroke-width':2},g);E('path',{d:'M-8 20Q-14 -10 4 -26',stroke:'#c9a86a',fill:'none','stroke-width':3},g)},
 damaru:g=>{E('path',{d:'M-26 -30L26 -30L6 0L26 30L-26 30L-6 0Z',fill:'#c98a3a',stroke:'#7a4a1e','stroke-width':2},g)},
 ladle:g=>{E('rect',{x:-3,y:-10,width:6,height:80,fill:'#c9983a'},g);E('path',{d:'M-24 -10Q0 -50 24 -10Z',fill:'#e8b83a'},g)},
 bowl:g=>{E('path',{d:'M-34 -10Q0 50 34 -10Z',fill:'#e8b83a',stroke:'#a07a20','stroke-width':2},g);E('ellipse',{cx:0,cy:-10,rx:34,ry:8,fill:'#fff3c4'},g)}
};
// ---------- deity (origin at lotus seat centre; ~560 tall)
function maa(x,y,s,o){
 const g=G(null,{transform:`translate(${x} ${y}) scale(${s})`}),skin=o.skin||'#e8b48a',sari=o.sari,sari2=o.sari2||'#ffd27a',halo=o.halo||'#ffd27a';
 const hg=G(g);E('circle',{cx:0,cy:-250,r:300,fill:glow(halo),opacity:.8,style:'mix-blend-mode:screen'},hg);const rays=G(hg,{});for(let i=0;i<28;i++)E('path',{d:'M-9 -250L0 -250L0 -250Z M-7 -392L7 -392L0 -500Z',fill:halo,opacity:.5,transform:`rotate(${i*360/28} 0 -250)`},rays);
 E('circle',{cx:0,cy:-250,r:176,fill:'none',stroke:halo,'stroke-width':4,opacity:.8},hg);E('circle',{cx:0,cy:-250,r:190,fill:'none',stroke:halo,'stroke-width':1.5,opacity:.6},hg);
 if(o.vah)VAH[o.vah](g,o);
 const lt=G(g);for(let i=0;i<9;i++)E('path',{d:'M0 0C-30 -10 -60 -30 -70 -50C-40 -42 -16 -28 0 0Z',fill:o.lotus||'#f9c6dd',stroke:'#fff','stroke-width':1.5,transform:`translate(0 6) rotate(${-80+i*20}) scale(1.1 1)`},lt);
 E('ellipse',{cx:0,cy:-6,rx:160,ry:26,fill:o.lotus||'#f9c6dd',opacity:.95},lt);
 // saree skirt
 E('path',{d:'M-56 -170Q-170 -120 -190 -10L190 -10Q170 -120 56 -170Z',fill:sari},g);E('path',{d:'M-190 -10Q-170 -40 -150 -48L150 -48Q170 -40 190 -10Z',fill:sari2},g);for(let i=-3;i<=3;i++)E('path',{d:`M${i*14} -168Q${i*34} -90 ${i*50} -14`,stroke:sari2,'stroke-width':2.5,fill:'none',opacity:.55},g);
 if(o.pattern==='flame')for(let i=-3;i<=3;i++)flameShape(g,i*48,-30,.6,'#ff6a1f','#ffd24a');
 // torso & blouse
 E('path',{d:'M-54 -292Q-60 -230 -56 -168L56 -168Q60 -230 54 -292Q0 -306 -54 -292Z',fill:o.blouse||sari2},g);
 E('path',{d:'M-54 -292Q-10 -230 70 -176L56 -164Q-20 -208 -62 -270Z',fill:sari,opacity:.96},g);E('path',{d:'M-54 -292Q-10 -230 70 -176',stroke:sari2,'stroke-width':6,fill:'none'},g);
 // necklace
 E('path',{d:'M-30 -300Q0 -250 30 -300',stroke:'#ffd27a','stroke-width':6,fill:'none'},g);for(let i=0;i<5;i++)E('circle',{cx:-20+i*10,cy:-278+Math.sin((i/4)*3.14)*22,r:4,fill:o.gem||'#e0143c'},g);
 if(o.garland){E('path',{d:'M-46 -296Q-70 -200 -30 -120M46 -296Q70 -200 30 -120',stroke:o.garland,'stroke-width':14,fill:'none','stroke-dasharray':'2 10','stroke-linecap':'round'},g)}
 // head
 E('rect',{x:-14,y:-326,width:28,height:36,fill:skin},g);
 const hd=G(g);if(o.crown==='hair'){E('path',{d:'M-62 -340Q-120 -300 -100 -180Q-70 -260 -46 -300Z M62 -340Q120 -300 100 -180Q70 -260 46 -300Z',fill:'#140a08'},hd)}
 E('ellipse',{cx:0,cy:-350,rx:44,ry:50,fill:skin},hd);
 E('path',{d:'M-48 -352Q-44 -410 0 -410Q44 -410 48 -352Q30 -384 0 -384Q-30 -384 -48 -352Z',fill:'#140a08'},hd);
 const ew=o.eye||1;for(const d of[-1,1]){E('path',{d:`M${d*10} -352Q${d*22} ${-362-4*ew} ${d*36} -352Q${d*22} ${-344+4*ew} ${d*10} -352Z`,fill:'#fff',stroke:'#140a08','stroke-width':2},hd);E('circle',{cx:d*22,cy:-352,r:3.4*ew,fill:'#140a08'},hd);E('path',{d:`M${d*8} ${-362-4*ew}Q${d*22} ${-372-4*ew} ${d*38} ${-360}`,stroke:'#140a08','stroke-width':3,fill:'none'},hd)}
 E('path',{d:'M-10 -330Q0 -322 10 -330',stroke:'#c0392b','stroke-width':4,fill:'none','stroke-linecap':'round'},hd);if(o.tongue)E('path',{d:'M-6 -328Q0 -296 6 -328Z',fill:'#e0143c'},hd);
 E('circle',{cx:0,cy:-376,r:5,fill:'#d62828'},hd);if(o.third)E('path',{d:'M-3 -390Q0 -400 3 -390Q0 -384 -3 -390Z',fill:'#222'},hd);
 for(const d of[-1,1])E('circle',{cx:d*46,cy:-336,r:7,fill:'#ffd27a'},hd);
 // crown
 const cr=G(g);const cw=o.crown;
 if(cw==='flame'){for(let i=-2;i<=2;i++)flameShape(cr,i*22,-398,1.2-Math.abs(i)*.2,'#ff6a1f','#ffe27a')}
 else if(cw==='hair'){E('path',{d:'M-30 -398L-24 -440L-10 -410L0 -450L10 -410L24 -440L30 -398Z',fill:'#e0b84a'},cr)}
 else if(cw==='pot'){E('path',{d:'M-34 -398L34 -398L26 -480Q0 -500 -26 -480Z',fill:'#b5651d',stroke:'#7a3e10','stroke-width':3},cr);E('rect',{x:-30,y:-484,width:60,height:12,fill:'#b5651d',stroke:'#7a3e10','stroke-width':2},cr);E('path',{d:'M-28 -440L28 -440',stroke:'#7a3e10','stroke-width':3},cr)}
 else if(cw==='cobra'){for(let i=-2;i<=2;i++)E('path',{d:`M${i*16} -398Q${i*26-8} -440 ${i*22} -470Q${i*22+16} -440 ${i*16+14} -398Z`,fill:'#3a8a5a',stroke:'#1f5a3a','stroke-width':2,opacity:1-Math.abs(i)*.1},cr);E('path',{d:'M-40 -398L-30 -430L-14 -410L0 -440L14 -410L30 -430L40 -398Z',fill:'#f3d27a'},cr)}
 else if(cw==='skull'){E('path',{d:'M-40 -398L-34 -432L-18 -410L0 -444L18 -410L34 -432L40 -398Z',fill:'#e0b84a'},cr);for(const d of[-1,0,1])E('circle',{cx:d*22,cy:-422,r:9,fill:'#eee6d6',stroke:'#888'},cr)}
 else{E('path',{d:'M-42 -398L-34 -450L-16 -424L0 -472L16 -424L34 -450L42 -398Z',fill:'#e8b83a',stroke:'#a07a20','stroke-width':2},cr);E('circle',{cx:0,cy:-430,r:7,fill:o.gem||'#e0143c'},cr);if(cw==='moon'){E('path',{d:'M-14 -482Q0 -500 14 -482Q4 -490 -14 -482Z',fill:'#fff'},cr);E('circle',{cx:0,cy:-490,r:12,fill:'#fff'},cr);E('circle',{cx:7,cy:-493,r:11,fill:'#08040e'},cr)}}
 if(o.lizardCrown){const lz=G(cr,{transform:'translate(32 -430) rotate(40) scale(.45)'});AT.lizard(lz)}
 // arms
 const arms=[];const H=o.hands||['lotus','trishul','boon','boon'];
 const base=[[-150,-420],[150,-420],[-168,-176],[168,-176]];
 H.forEach((h,i)=>{const sd=i%2?1:-1,sx=sd*50,sy=-282;const p=E('path',{fill:'none',stroke:skin,'stroke-width':17,'stroke-linecap':'round'},g);E('path',{d:`M${sx} ${sy}`,fill:'none'},g);const brc=E('circle',{r:10,fill:'none',stroke:'#ffd27a','stroke-width':5},g);const ag=G(g);if(h)AT[h](ag);arms.push({p,ag,brc,sd,i,sx,sy})});
 A().push(l=>arms.forEach(a=>{const[bx,by]=base[a.i],hx=bx+Math.sin(l*2.1+a.i*1.3)*8,hy=by+Math.cos(l*1.8+a.i)*8,ex=(a.sx+hx)/2+a.sd*(a.i<2?34:40),ey=(a.sy+hy)/2+(a.i<2?10:-6);
  a.p.setAttribute('d',`M${a.sx} ${a.sy}Q${ex} ${ey} ${hx} ${hy}`);a.ag.setAttribute('transform',`translate(${hx} ${hy-6})`);a.brc.setAttribute('cx',hx+a.sd*-1*0);a.brc.setAttribute('cy',hy+14);a.brc.setAttribute('cx',hx)}));
 A().push(l=>{rays.setAttribute('transform',`rotate(${l*6} 0 -250)`);const k=1+.03*Math.sin(l*2.4);hg.style.transformOrigin='0 -250px';g.style.opacity=1;});
 if(o.extra)o.extra(g);
 // appearance
 const w=G(g.parentNode);w.appendChild(g);
 A().push(l=>{const u=eb(cl((l-.15)/.8));w.setAttribute('opacity',cl(l/.4)*(o.dim||1));w.style.transform=`translateY(${(1-u)*60+Math.sin(l*1.6)*5}px)`});
 return g}
// ---------- vahanas / companions
const VAH={
 lion:(g,o)=>{const v=G(g,{transform:'translate(-10 -4)'});E('ellipse',{cx:0,cy:-30,rx:230,ry:50,fill:'#e0a030'},v);for(const x of[-170,-110,110,170])E('rect',{x:x-14,y:-40,width:28,height:70,rx:12,fill:x%2?'#b9791c':'#e0a030'},v);const h=G(v,{transform:'translate(220 -60)'});E('circle',{cx:0,cy:0,r:62,fill:'#a85d14'},h);for(let i=0;i<14;i++)E('circle',{cx:Math.cos(i/14*6.28)*60,cy:Math.sin(i/14*6.28)*60,r:17,fill:'#a85d14'},h);E('circle',{cx:4,cy:6,r:42,fill:'#f0b84a'},h);E('circle',{cx:18,cy:-6,r:6,fill:'#222'},h);E('ellipse',{cx:36,cy:16,rx:12,ry:8,fill:'#5a2a10'},h);E('path',{d:'M-210 -50Q-290 -60 -280 -150',stroke:'#c98a24','stroke-width':16,fill:'none','stroke-linecap':'round'},v)},
 tiger:(g,o)=>{VAH.lion(g,o);const v=G(g);for(let i=0;i<9;i++)E('path',{d:`M${-160+i*40} -70L${-150+i*40} -10`,stroke:'#3a1a08','stroke-width':8,'stroke-linecap':'round'},v)},
 buffalo:(g,o)=>{const v=G(g,{transform:'translate(-30 0)'});E('ellipse',{cx:0,cy:-34,rx:230,ry:50,fill:'#2a2630'},v);for(const x of[-170,-110,110,170])E('rect',{x:x-14,y:-40,width:28,height:70,rx:12,fill:'#201c26'},v);E('circle',{cx:240,cy:-70,r:42,fill:'#2a2630'},v);E('path',{d:'M222 -100Q180 -150 150 -120M262 -100Q320 -150 340 -110',stroke:'#cfc7b0','stroke-width':12,fill:'none','stroke-linecap':'round'},v);E('circle',{cx:250,cy:-78,r:5,fill:'#e53935'},v)},
 swan:(g,o)=>{const v=G(g,{transform:'translate(-250 0)'});E('ellipse',{cx:0,cy:-30,rx:90,ry:44,fill:'#fff'},v);E('path',{d:'M60 -50Q100 -120 70 -160Q60 -170 84 -168L110 -150',stroke:'#fff','stroke-width':22,fill:'none','stroke-linecap':'round'},v);E('path',{d:'M104 -156L134 -150L106 -142Z',fill:'#ff9a2a'},v);E('path',{d:'M-90 -40Q-150 -90 -140 -20Z',fill:'#eef3f8'},v)},
 elephants:(g,o)=>{for(const d of[-1,1]){const v=G(g,{transform:`translate(${d*280} -40) scale(${-d} 1)`});E('ellipse',{cx:0,cy:-50,rx:90,ry:60,fill:'#d8dde3'},v);E('circle',{cx:80,cy:-80,r:40,fill:'#d8dde3'},v);E('path',{d:'M104 -66Q140 -50 130 -110Q124 -140 104 -120',stroke:'#d8dde3','stroke-width':22,fill:'none','stroke-linecap':'round'},v);E('ellipse',{cx:70,cy:-90,rx:22,ry:32,fill:'#c3c9d0'},v);E('circle',{cx:86,cy:-92,r:4,fill:'#222'},v);for(const x of[-50,-10,30,60])E('rect',{x:x-12,y:-30,width:24,height:50,rx:8,fill:'#d8dde3'},v);E('path',{d:'M122 -128L134 -160',stroke:'#7fd1ff','stroke-width':4,'stroke-linecap':'round'},v)}},
 bees:(g,o)=>{const bs=[];for(let i=0;i<14;i++)bs.push(E('ellipse',{rx:9,ry:6,fill:'#f2c200',stroke:'#222','stroke-width':2},g));A().push(l=>bs.forEach((b,i)=>{const a=l*(1.6+i*.07)+i,r=240+30*Math.sin(i*2+l);b.setAttribute('cx',Math.cos(a)*r);b.setAttribute('cy',-250+Math.sin(a*1.3)*r*.7)}))}
};
