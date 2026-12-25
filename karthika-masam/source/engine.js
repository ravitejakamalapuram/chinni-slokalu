const NS='http://www.w3.org/2000/svg',svg=document.getElementById('s');
const $=(p,t,a={},txt)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;p.appendChild(e);return e};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>x*x*(3-2*x),sm=(l,a,b)=>ease(clamp((l-a)/(b-a)));
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(7);
const defs=$(svg,'defs');
const glow=$(defs,'radialGradient',{id:'gl'});$(glow,'stop',{offset:0,'stop-color':'#ffd27a','stop-opacity':.95});$(glow,'stop',{offset:.4,'stop-color':'#ff9a2e','stop-opacity':.35});$(glow,'stop',{offset:1,'stop-color':'#ff6a00','stop-opacity':0});
const fl=$(defs,'linearGradient',{id:'fl',x1:0,y1:1,x2:0,y2:0});$(fl,'stop',{offset:0,'stop-color':'#ff6a00'});$(fl,'stop',{offset:.5,'stop-color':'#ffb52e'});$(fl,'stop',{offset:1,'stop-color':'#fff3b0'});
const sky=(id,a,b)=>{const g=$(defs,'linearGradient',{id,x1:0,y1:0,x2:0,y2:1});$(g,'stop',{offset:0,'stop-color':a});$(g,'stop',{offset:1,'stop-color':b})};
sky('skyDark','#0a0715','#2a1030');sky('skyDawn','#2b2a5e','#ff9a5a');sky('skyDusk','#1c1038','#c2542f');sky('skyNight','#070b24','#1a2a5a');sky('skyDeep','#12081c','#3a1230');sky('skyGold','#2a1204','#b9561a');
const TXT="font-family:TE,sans-serif";
// Diya: base at (x,y), size s. returns update fn for flicker
function diya(p,x,y,s=1,ph=0){const g=$(p,'g',{transform:`translate(${x},${y}) scale(${s})`});
 const h=$(g,'circle',{cx:0,cy:-60,r:150,fill:'url(#gl)'});
 $(g,'path',{d:'M-70,0 Q-62,40 0,44 Q62,40 70,0 Z',fill:'#b5541c'});$(g,'path',{d:'M-78,-2 Q0,-18 78,-2 Q70,6 0,10 Q-70,6 -78,-2Z',fill:'#e08a3a'});
 $(g,'ellipse',{cx:0,cy:-4,rx:60,ry:8,fill:'#ffcf6a'});
 const f=$(g,'g');const fo=$(f,'path',{d:'M0,-12 C-30,-40 -22,-80 0,-120 C22,-80 30,-40 0,-12Z',fill:'url(#fl)'});$(f,'path',{d:'M0,-16 C-10,-34 -8,-56 0,-72 C8,-56 10,-34 0,-16Z',fill:'#fffbe0',opacity:.9});
 return t=>{const k=1+.08*Math.sin(t*9+ph)+.05*Math.sin(t*17+ph*2);const sk=6*Math.sin(t*6+ph);f.setAttribute('transform',`translate(0,-10) skewX(${sk}) scale(${1-.03*Math.sin(t*9+ph)},${k}) translate(0,10)`);h.setAttribute('r',150*(1+.06*Math.sin(t*8+ph)))}}
function stars(p,n,y0,y1){const a=[];for(let i=0;i<n;i++){a.push([$(p,'circle',{cx:rnd()*1080,cy:y0+rnd()*(y1-y0),r:1.5+rnd()*2.5,fill:'#fff'}),rnd()*6])}return t=>a.forEach(([e,ph])=>e.setAttribute('opacity',.35+.65*Math.abs(Math.sin(t*2+ph))))}
function sparks(p,n,x0,x1,y){const a=[];for(let i=0;i<n;i++)a.push([$(p,'circle',{r:3+rnd()*4,fill:'#ffd27a'}),rnd()*8,x0+rnd()*(x1-x0)]);return t=>a.forEach(([e,ph,x])=>{const u=((t*.12+ph)%1);e.setAttribute('cx',x+30*Math.sin(t+ph));e.setAttribute('cy',y-u*600);e.setAttribute('opacity',(1-u)*.9)})}
function text(p,lines,y,size,fill='#fff',w=700,lh=1.3,stroke){const g=$(p,'g',{class:'ov'});const els=lines.map((s,i)=>{const e=$(g,'text',{x:540,y:y+i*size*lh,'text-anchor':'middle','font-size':size,'font-weight':w,fill,style:TXT+(stroke?`;paint-order:stroke;stroke:${stroke};stroke-width:10;stroke-linejoin:round`:'')},s);return e});return g}
function pill(p,s,y,fill='#00000088'){return $(p,'rect',{x:80,y:y,width:920,height:10,fill:'none'})}
function card(p,y,h){return $(p,'rect',{x:60,y,width:960,height:h,rx:40,fill:'#0b0616',opacity:.62,class:'ov'})}
function ground(p,y,c){$(p,'rect',{x:0,y,width:1080,height:1920-y,fill:c})}
function lingam(p,x,y,s=1){const g=$(p,'g',{transform:`translate(${x},${y}) scale(${s})`});$(g,'ellipse',{cx:0,cy:0,rx:150,ry:34,fill:'#5b5560'});$(g,'path',{d:'M-90,0 L-90,-10 Q0,-30 90,-10 L90,0Z',fill:'#7a7280'});$(g,'path',{d:'M-62,-8 L-62,-150 Q0,-200 62,-150 L62,-8Z',fill:'#2a2630'});
 for(let i=0;i<3;i++)$(g,'rect',{x:-56,y:-120+i*18,width:112,height:7,rx:3,fill:'#f2efe6',opacity:.9});$(g,'circle',{cx:0,cy:-92,r:9,fill:'#c8372d'});return g}
function bilva(p,x,y,r){const g=$(p,'g',{transform:`translate(${x},${y}) rotate(${r})`});for(let i=-1;i<=1;i++)$(g,'ellipse',{cx:i*34,cy:-Math.abs(i)*-8,rx:20,ry:48,transform:`rotate(${i*30} ${i*34} 40)`,fill:'#3f8a46'});return g}
function tulasi(p,x,y,s=1){const g=$(p,'g',{transform:`translate(${x},${y}) scale(${s})`});$(g,'path',{d:'M-130,0 L-110,-150 L110,-150 L130,0Z',fill:'#b4572d'});$(g,'rect',{x:-140,y:-170,width:280,height:30,rx:8,fill:'#d6733a'});
 $(g,'rect',{x:-8,y:-330,width:16,height:170,fill:'#3f7a3a'});const lv=[];for(let i=0;i<14;i++){const a=i/14*Math.PI*2,r=40+rnd()*60;lv.push($(g,'ellipse',{cx:Math.cos(a)*r,cy:-260+Math.sin(a)*r*.7,rx:22,ry:12,transform:`rotate(${a*57} ${Math.cos(a)*r} ${-260+Math.sin(a)*r*.7})`,fill:i%2?'#4f9a48':'#2f7a3a'}))}
 return t=>lv.forEach((e,i)=>e.setAttribute('opacity',.85+.15*Math.sin(t*2+i)))}
// ---------- scenes ----------
const S=[];
S.push(l=>{ // hook
 $(svg,'rect',{x:0,y:0,width:1080,height:1920,fill:'url(#skyDark)'});const g=svg.lastChild;const st=stars(svg,40,0,900);const d=diya(svg,540,860,3.2);
 const sp=sparks(svg,18,300,780,760);
 const hr=$(svg,'circle',{cx:540,cy:760,r:10,fill:'none',stroke:'#ffd27a','stroke-width':4,opacity:0});
 const t1=text(svg,['కార్తీక మాసంలో'],240,100,'#ffd27a',700,1.2,'#1a0a00');const t2=text(svg,['దీపం ఎందుకు','వెలిగిస్తాం?'],1250,118,'#fff',700,1.25,'#1a0a00');const t3=text(svg,['4 సులభమైన నియమాలు 🪔'.replace(' 🪔','')],1560,56,'#ffcf6a',400);
 return {g:[],u:t=>{st(t);d(t);sp(t);hr.setAttribute('r',100+((t*.5)%1)*500);hr.setAttribute('opacity',(1-((t*.5)%1))*.5);t1.setAttribute('opacity',sm(t,.1,.7));t2.setAttribute('transform',`translate(0,${(1-sm(t,.5,1.2))*60})`);t2.setAttribute('opacity',sm(t,.5,1.2));t3.setAttribute('opacity',sm(t,1.6,2.2))}}});
S.push(l=>{ // why lamp: darkness to light
 $(svg,'rect',{width:1080,height:1920,fill:'#050309'});const lt=$(svg,'circle',{cx:540,cy:760,r:10,fill:'url(#gl)'});const d=diya(svg,540,830,2.2);
 const dk=text(svg,['చీకటి'],450,120,'#6a5a80',700);const lg=text(svg,['జ్ఞాన వెలుగు'],450,120,'#ffd27a',700,1.2,'#1a0a00');
 const t=text(svg,['దీపం అంటే వెలుగు','చీకటిని పోగొట్టే','జ్ఞానానికి ప్రతీక'],1180,84,'#fff',700,1.35,'#0b0616');
 const ps=[];for(let i=0;i<10;i++)ps.push([$(svg,'path',{d:'M0,0 q10,-30 0,-50 q-10,20 0,50z',fill:'#ffb52e',opacity:0}),rnd()*6]);
 return {u:u=>{const k=sm(u,.2,2.2);lt.setAttribute('r',80+k*1100);lt.setAttribute('cx',540);dk.setAttribute('opacity',1-sm(u,1.2,2));lg.setAttribute('opacity',sm(u,1.4,2.2));d(u);t.setAttribute('opacity',sm(u,1,1.8));ps.forEach(([e,ph],i)=>{const a=i/10*6.28+u*.4,r=250+60*Math.sin(u*2+ph);e.setAttribute('transform',`translate(${540+Math.cos(a)*r},${830+Math.sin(a)*r*.6-100})`);e.setAttribute('opacity',k*.7)})}}});
S.push(l=>{ // shiva & vishnu
 $(svg,'rect',{width:1080,height:1920,fill:'url(#skyDeep)'});const st=stars(svg,30,0,1100);
 $(svg,'circle',{cx:540,cy:760,r:380,fill:'url(#gl)',opacity:.45});
 const L=$(svg,'g');lingam(L,300,1020,1.25);const tr=$(L,'g',{transform:'translate(300,640)',stroke:'#e8b92f','stroke-width':10,fill:'none'});$(tr,'path',{d:'M0,0 V-210 M-50,-130 Q-50,-200 -30,-210 M50,-130 Q50,-200 30,-210 M-50,-130 Q0,-90 50,-130'});
 const R=$(svg,'g',{transform:'translate(790,820)'});// chakra + shankha
 const ch=$(R,'g',{transform:'translate(0,-200)'});$(ch,'circle',{r:100,fill:'none',stroke:'#e8b92f','stroke-width':12});for(let i=0;i<12;i++)$(ch,'rect',{x:-5,y:-150,width:10,height:60,fill:'#e8b92f',transform:`rotate(${i*30})`});$(ch,'circle',{r:22,fill:'#e8b92f'});
 $(R,'path',{d:'M-90,100 C-110,0 -40,-40 30,-20 C90,0 110,80 40,130 C0,150 -60,150 -90,100Z',fill:'#f4ede0',stroke:'#c9b79a','stroke-width':6});$(R,'path',{d:'M-30,60 C0,20 50,40 40,90',fill:'none',stroke:'#c9b79a','stroke-width':6});
 const t=text(svg,['శివ కేశవులకు','ప్రీతికరమైన నెల'],1340,92,'#fff',700,1.3,'#0b0616');const t2=text(svg,['(సంప్రదాయ విశ్వాసం)'],1560,48,'#ffcf6a',400);
 const d=diya(svg,540,1120,1.1);
 return {u:u=>{st(u);d(u);L.setAttribute('opacity',sm(u,0,.7));R.setAttribute('opacity',sm(u,.3,1));ch.setAttribute('transform',`translate(0,-200) rotate(${u*40})`);t.setAttribute('opacity',sm(u,.8,1.5));t2.setAttribute('opacity',sm(u,1.6,2.2))}}});
function tip(n,sk,line1,line2,scene){return l=>{const o=scene();const num=$(svg,'g',{class:'ov'});$(num,'circle',{cx:150,cy:230,r:80,fill:'#ffb52e'});$(num,'text',{x:150,y:262,'text-anchor':'middle','font-size':96,'font-weight':700,fill:'#2a1204',style:TXT},n);
 const c=card(svg,1330,360);const t=text(svg,line1,1440,84,'#fff',700,1.2);const t2=text(svg,line2,1440+line1.length*84*1.2+10,50,'#ffd27a',400,1.3);
 return {u:u=>{o(u);num.setAttribute('transform',`translate(0,${(1-sm(u,0,.5))*-60})`);num.setAttribute('opacity',sm(u,0,.5));[c,t,t2].forEach(e=>{e.setAttribute('opacity',e===c?.62*sm(u,.5,1.2):sm(u,.5,1.2))})}}}}
S.push(tip('1','dawn',['ఉదయాన్నే స్నానం'],['కార్తీక స్నానం','సూర్యోదయానికి ముందు'],()=>{ // dawn river
 $(svg,'rect',{width:1080,height:1920,fill:'url(#skyDawn)'});const sun=$(svg,'circle',{cx:540,cy:760,r:150,fill:'#ffe08a'});$(svg,'circle',{cx:540,cy:760,r:340,fill:'url(#gl)',opacity:.7});
 ground(svg,900,'#1f3a57');const w=[];for(let i=0;i<16;i++)w.push([$(svg,'path',{d:'M-90,0 Q-45,-14 0,0 T90,0',fill:'none',stroke:'#cfe8ff','stroke-width':4,opacity:.55}),i%4*270+rnd()*60,930+Math.floor(i/4)*110+rnd()*20,rnd()*5]);
 $(svg,'path',{d:'M0,900 L0,820 Q200,760 340,900Z',fill:'#17302a'});$(svg,'path',{d:'M1080,900 L1080,800 Q900,740 700,900Z',fill:'#17302a'});
 const rf=$(svg,'rect',{x:0,y:900,width:1080,height:30,fill:'#ffe08a',opacity:.25});
 const m=$(svg,'g');$(m,'ellipse',{cx:0,cy:0,rx:90,ry:70,fill:'#7a4a2a'});// shown as bobbing diya on leaf boat
 const dd=diya(svg,540,1100,1);
 return u=>{sun.setAttribute('cy',900-sm(u,0,3)*150);w.forEach(([e,x,y,ph])=>{e.setAttribute('transform',`translate(${x+20*Math.sin(u+ph)},${y})`)});dd(u)}}));
S.push(tip('2','tulasi',['తులసి వద్ద దీపం'],['ప్రతి సాయంత్రం','తులసి మొక్క ముందు'],()=>{
 $(svg,'rect',{width:1080,height:1920,fill:'url(#skyDusk)'});const st=stars(svg,22,0,500);$(svg,'circle',{cx:860,cy:380,r:60,fill:'#ffe9b0'});$(svg,'circle',{cx:860,cy:380,r:150,fill:'url(#gl)',opacity:.3});
 ground(svg,1050,'#2a1420');$(svg,'rect',{x:60,y:600,width:150,height:450,fill:'#3a1c24'});$(svg,'rect',{x:880,y:640,width:140,height:410,fill:'#3a1c24'});
 $(svg,'circle',{cx:540,cy:880,r:300,fill:'url(#gl)',opacity:.5});const tu=tulasi(svg,540,1050,1.5);const d=diya(svg,540,1100,1.3);const d2=diya(svg,300,1140,.6,2);const d3=diya(svg,780,1140,.6,4);
 return u=>{st(u);tu(u);d(u);d2(u);d3(u)}}));
S.push(tip('3','door',['గుమ్మం వద్ద దీపం'],['ఇంటి ముఖద్వారం దగ్గర','వరుసగా వెలిగించండి'],()=>{
 $(svg,'rect',{width:1080,height:1920,fill:'url(#skyNight)'});const st=stars(svg,40,0,600);
 $(svg,'rect',{x:140,y:360,width:800,height:760,fill:'#5a2f22'});$(svg,'path',{d:'M100,380 L540,180 L980,380Z',fill:'#7a3a26'});
 $(svg,'path',{d:'M340,1120 L340,640 Q540,520 740,640 L740,1120Z',fill:'#241008'});$(svg,'path',{d:'M370,1120 L370,660 Q540,560 710,660 L710,1120Z',fill:'#3a1c10'});
 ground(svg,1120,'#2b1a14');
 const bw=[];for(let i=0;i<6;i++)$(svg,'circle',{cx:160+i*152,cy:420,r:12,fill:'#ffd27a'});
 // rangoli
 const rg=$(svg,'g',{transform:'translate(540,1260)'});for(let i=0;i<12;i++)$(rg,'ellipse',{cx:0,cy:-70,rx:26,ry:70,fill:['#e8344a','#ffb52e','#3aa0e0'][i%3],transform:`rotate(${i*30})`,opacity:.9});$(rg,'circle',{r:24,fill:'#fff'});
 const ds=[diya(svg,250,1180,.7,0),diya(svg,400,1180,.7,1),diya(svg,680,1180,.7,2),diya(svg,830,1180,.7,3)];
 return u=>{st(u);ds.forEach((f,i)=>{f(u)});rg.setAttribute('transform',`translate(540,1300) scale(1,.4) rotate(${u*8})`)}}));
S.push(tip('4','monday',['సోమవారం శివ పూజ'],['కార్తీక సోమవారం','బిల్వ దళాలతో · ఉపవాసం ఐచ్ఛికం'],()=>{
 $(svg,'rect',{width:1080,height:1920,fill:'url(#skyDeep)'});const st=stars(svg,50,0,1000);$(svg,'circle',{cx:820,cy:300,r:120,fill:'#f4ecd0'});$(svg,'circle',{cx:870,cy:270,r:110,fill:'#12081c'});
 $(svg,'circle',{cx:540,cy:760,r:360,fill:'url(#gl)',opacity:.35});ground(svg,1120,'#1a0f1e');
 const L=lingam(svg,540,1100,1.9);const b1=bilva(svg,380,1130,-10),b2=bilva(svg,700,1130,10);const d=diya(svg,540,1210,.9);
 const rp=[];for(let i=0;i<8;i++)rp.push([$(svg,'ellipse',{rx:10,ry:16,fill:'#ff9ac0'}),rnd()*6,200+rnd()*680]);
 return u=>{st(u);d(u);rp.forEach(([e,ph,x])=>{const q=((u*.2+ph)%1);e.setAttribute('cx',x+40*Math.sin(u*2+ph));e.setAttribute('cy',300+q*750);e.setAttribute('opacity',1-q)});}}));
S.push(l=>{ // pournami
 $(svg,'rect',{width:1080,height:1920,fill:'url(#skyNight)'});const st=stars(svg,50,0,900);
 $(svg,'circle',{cx:540,cy:330,r:200,fill:'url(#gl)',opacity:.3});$(svg,'circle',{cx:540,cy:330,r:120,fill:'#fff4cf'});
 $(svg,'path',{d:'M0,1150 Q300,1000 540,1100 Q800,980 1080,1120 V1920 H0Z',fill:'#0d1430'});ground(svg,1150,'#0d1430');
 // temple + flagstaff
 const T=$(svg,'g',{transform:'translate(300,1150)'});$(T,'rect',{x:-190,y:-300,width:380,height:300,fill:'#8a5a3a'});for(let i=0;i<5;i++)$(T,'path',{d:`M${-170+i*0},${-300-i*70} h${340-i*0} `,stroke:'none'});
 [[-190,380,-300],[-150,300,-390],[-110,220,-470],[-70,140,-540]].forEach(([x,w,y],i)=>$(T,'rect',{x,y,width:w,height:80,fill:['#a8704a','#9a6540','#8a5a3a','#7a4e32'][i]}));$(T,'path',{d:'M-30,-540 L0,-610 L30,-540Z',fill:'#e8b92f'});
 $(T,'rect',{x:-40,y:-130,width:80,height:130,rx:40,fill:'#241008'});
 const pole=$(svg,'rect',{x:752,y:620,width:16,height:530,fill:'#6a3f26'});$(svg,'path',{d:'M730,630 h60 l-8,24 h-44Z',fill:'#e8b92f'});
 const ad=diya(svg,760,620,.55);
 const lan=[];for(let i=0;i<9;i++)lan.push([diya(svg,100+i*115,1500+(i%3)*120,.35,i),i]);
 const t=text(svg,['కార్తీక పౌర్ణమి'],1320,100,'#ffd27a',700,1.2,'#0b0616');const t2=text(svg,['ఆకాశ దీపం · త్రిపురాసుర సంహారం','(సంప్రదాయ కథనం)'],1440,52,'#fff',400,1.45,'#0b0616');
 const rise=[];for(let i=0;i<8;i++)rise.push([$(svg,'path',{d:'M0,0 l-16,40 h32Z',fill:'#ffb52e'}),rnd()*8,100+rnd()*880]);
 return {u:u=>{st(u);ad(u);lan.forEach(([f])=>f(u));rise.forEach(([e,ph,x])=>{const q=((u*.15+ph)%1);e.setAttribute('transform',`translate(${x+20*Math.sin(u+ph)},${1100-q*900})`);e.setAttribute('opacity',.8*(1-q))});t.setAttribute('opacity',sm(u,.2,1));t2.setAttribute('opacity',sm(u,.8,1.6))}}});
S.push(l=>{ // outro
 $(svg,'rect',{x:0,y:0,width:1080,height:1920,fill:'url(#skyDark)'});const st=stars(svg,40,0,900);const d=diya(svg,540,860,3.2);const sp=sparks(svg,18,300,780,760);
 const t1=text(svg,['ఈ కార్తీకంలో'],240,100,'#ffd27a',700,1.2,'#1a0a00');const t2=text(svg,['ఒక్క దీపం','వెలిగించండి'],1250,118,'#fff',700,1.25,'#1a0a00');const t3=text(svg,['సేవ్ చేయండి · షేర్ చేయండి'],1560,56,'#ffcf6a',400);
 return {u:u=>{st(u);d(u);sp(u);[t1,t2,t3].forEach((t,i)=>t.setAttribute('opacity',sm(u,.1+i*.4,.8+i*.4)))}}});
const DUR=[5.03, 5.76, 6.22, 4.46, 5.62, 4.14, 6.22, 5.21, 6.15];const X=.4;const starts=[];let acc=0;DUR.forEach(d=>{starts.push(acc);acc+=d});const TOTAL=acc;
const built=[],groups=[];
S.forEach((fn,i)=>{const before=svg.childNodes.length;let r=fn(0);const kids=[...svg.childNodes].slice(before);const g=$(svg,'g');kids.forEach(k=>g.appendChild(k));groups.push(g);built.push(typeof r==='function'?{u:r}:r)});
const prog=$(svg,'rect',{x:0,y:1884,width:0,height:8,fill:'#ffb52e',opacity:.9});
window.DUR=TOTAL;
window.render=t=>{t=clamp(t,0,TOTAL-.001);S.forEach((_,i)=>{const end=starts[i]+DUR[i];const vis=(t>=starts[i]-X&&t<end+.001)||(i===0&&t<end);groups[i].style.display=vis?'':'none';if(!vis)return;const o=i===0?1:clamp((t-(starts[i]-X))/X);groups[i].setAttribute('opacity',o);built[i].u(Math.max(t-starts[i],0));if(i+1<S.length){const f=clamp(1-(t-(starts[i+1]-X))/.12);if(f<1)groups[i].querySelectorAll('.ov').forEach(e=>{e.setAttribute('opacity',(+e.getAttribute('opacity')||0)*f)})}});prog.setAttribute('width',1080*t/TOTAL)};
document.fonts.ready.then(()=>{window.ready=true});
