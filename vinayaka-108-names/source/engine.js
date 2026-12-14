const NS='http://www.w3.org/2000/svg';
const E=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,u)=>a+(b-a)*u,eo=u=>1-Math.pow(1-u,3),eb=u=>{const c=1.70158;u=cl(u);return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)};
const svg=document.getElementById('s'),defs=E('defs',{},svg);
const gl={};function glow(c){if(gl[c])return gl[c];const id='gg'+Object.keys(gl).length;const r=E('radialGradient',{id},defs);E('stop',{offset:0,'stop-color':c,'stop-opacity':.9},r);E('stop',{offset:1,'stop-color':c,'stop-opacity':0},r);return gl[c]=`url(#${id})`}
function shade(h,f){const n=parseInt(h.slice(1),16);return '#'+[(n>>16)&255,(n>>8)&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v*f))).toString(16).padStart(2,'0')).join('')}
let gid=0;function vgrad(stops){const id='vg'+(gid++);const g=E('linearGradient',{id,x1:0,y1:0,x2:0,y2:1},defs);stops.forEach((s,i)=>E('stop',{offset:i/(stops.length-1),'stop-color':s},g));return `url(#${id})`}
function rnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
const T=D.T;
// ---------- Ganesha ----------
function mkHead(p,c,o={}){const g=E('g',{},p);
 if(o.mane)for(let k=0;k<16;k++){const a=k/16*6.2832,x=Math.cos(a)*108,y=-70+Math.sin(a)*100;E('ellipse',{cx:x,cy:y,rx:36,ry:18,transform:`rotate(${a*57.3} ${x} ${y})`,fill:'#c9822b',stroke:'#7a4a12','stroke-width':3},g)}
 const earL=E('g',{},g),earR=E('g',{},g);
 [[earL,-1],[earR,1]].forEach(([e,s])=>{E('ellipse',{cx:s*98,cy:-70,rx:58,ry:78,fill:shade(c,.85),stroke:shade(c,.5),'stroke-width':4},e);E('ellipse',{cx:s*98,cy:-70,rx:36,ry:56,fill:'#f4a7a0',opacity:.55},e)});
 E('ellipse',{cx:0,cy:-70,rx:80,ry:74,fill:c,stroke:shade(c,.5),'stroke-width':4},g);
 E('rect',{x:-4,y:-128,width:8,height:34,rx:4,fill:'#c8102e'},g);E('path',{d:'M-26 -112 Q0 -136 26 -112',fill:'none',stroke:'#ffd27a','stroke-width':6,'stroke-linecap':'round'},g);
 const eyes=[-30,30].map(x=>{const e=E('g',{},g);E('ellipse',{cx:x,cy:-80,rx:14,ry:10,fill:'#fff',stroke:'#3a2410','stroke-width':2},e);E('circle',{cx:x,cy:-80,r:6,fill:'#222'},e);return e});
 E('path',{d:'M-54 -126 L-40 -192 L-18 -152 L0 -208 L18 -152 L40 -192 L54 -126 Z',fill:'#f2b632',stroke:'#a4701a','stroke-width':4},g);E('circle',{cx:0,cy:-160,r:8,fill:'#d4163c'},g);
 const tr=E('g',{},g);const d='M-20 -52 C-30 10 -64 40 -48 92 C-42 114 -12 112 -10 92';
 E('path',{d,fill:'none',stroke:shade(c,.5),'stroke-width':54,'stroke-linecap':'round'},tr);E('path',{d,fill:'none',stroke:c,'stroke-width':44,'stroke-linecap':'round'},tr);
 E('path',{d:'M36 -44 Q70 0 44 44',fill:'none',stroke:'#fff7e0','stroke-width':14,'stroke-linecap':'round'},g);
 return{g,earL,earR,eyes,tr}}
const ITEMS=['#f08a24','#e6558a','#9aa3ad','#f4f0e0','#6bbf59'];
function mkItem(p,k){const g=E('g',{},p);const c=ITEMS[k%5];
 if(k%5===2){E('rect',{x:-4,y:-30,width:8,height:42,fill:'#6b4a2a'},g);E('path',{d:'M4 -30 L26 -20 L4 -8 Z',fill:c,stroke:'#555','stroke-width':2},g)}
 else if(k%5===1){for(let i=0;i<6;i++)E('ellipse',{cx:0,cy:-14,rx:7,ry:14,transform:`rotate(${i*60} 0 0)`,fill:c},g)}
 else if(k%5===4){for(let i=0;i<10;i++){const a=i/10*6.28;E('circle',{cx:Math.cos(a)*14,cy:-10+Math.sin(a)*14,r:4,fill:c},g)}}
 else E('circle',{cx:0,cy:-12,r:k%5===0?13:11,fill:c,stroke:shade(c,.6),'stroke-width':2},g);return g}
function mkGan(p,c,spec){const [arms,heads,vah,ex]=spec;const g=E('g',{},p);
 const aura=E('circle',{cx:0,cy:60,r:330,fill:glow(shade(c,1.1))},g);
 if(ex===3){E('rect',{x:-290,y:-120,width:24,height:420,fill:'#6b4a2a'},g);[[-278,-170,90],[-340,-120,70],[-220,-120,70]].forEach(([x,y,r])=>E('circle',{cx:x,cy:y,r,fill:'#2f8f4f',opacity:.9},g))}
 if(vah==='lion'){E('ellipse',{cx:0,cy:330,rx:250,ry:80,fill:'#d99a35',stroke:'#7a4a12','stroke-width':4},g);E('circle',{cx:-215,cy:290,r:62,fill:'#c9822b',stroke:'#7a4a12','stroke-width':4},g);E('circle',{cx:-232,cy:285,r:6,fill:'#222'},g);E('path',{d:'M235 320 Q300 260 280 210',fill:'none',stroke:'#c9822b','stroke-width':14,'stroke-linecap':'round'},g)}
 if(vah==='mouse'){E('ellipse',{cx:-240,cy:300,rx:62,ry:40,fill:'#8d8a96',stroke:'#444','stroke-width':3},g);E('circle',{cx:-290,cy:290,r:24,fill:'#8d8a96',stroke:'#444','stroke-width':3},g);E('circle',{cx:-280,cy:262,r:12,fill:'#e7a3b0'},g);E('circle',{cx:-298,cy:288,r:4,fill:'#111'},g);E('path',{d:'M-180 305 Q-130 340 -150 270',fill:'none',stroke:'#c98c97','stroke-width':6,'stroke-linecap':'round'},g)}
 // lotus seat
 const lot=E('g',{},g);for(let i=-4;i<=4;i++)E('ellipse',{cx:i*52,cy:330-Math.abs(i)*6,rx:34,ry:60,transform:`rotate(${i*14} ${i*52} 360)`,fill:i%2?'#f48fb1':'#f8bbd0',stroke:'#c2185b','stroke-width':2},lot);
 const body=E('g',{},g);
 const armEls=[];const pairs=Math.ceil(arms/2);
 for(let i=0;i<arms;i++){const s=i%2?1:-1,k=Math.floor(i/2);const a=lerp(-12,68,pairs>1?k/(pairs-1):.35)*Math.PI/180,L=150+(k%2)*22;const sx=s*72,sy=40,hx=sx+s*Math.cos(a)*L,hy=sy-Math.sin(a)*L;
  const ag=E('g',{},body);E('line',{x1:sx,y1:sy,x2:hx,y2:hy,stroke:shade(c,.5),'stroke-width':44,'stroke-linecap':'round'},ag);E('line',{x1:sx,y1:sy,x2:hx,y2:hy,stroke:c,'stroke-width':36,'stroke-linecap':'round'},ag);
  E('circle',{cx:hx,cy:hy,r:24,fill:shade(c,1.12),stroke:shade(c,.5),'stroke-width':3},ag);const it=mkItem(ag,i);it.setAttribute('transform',`translate(${hx} ${hy-16})`);armEls.push({ag,sx,sy,i})}
 E('ellipse',{cx:0,cy:140,rx:128,ry:150,fill:c,stroke:shade(c,.5),'stroke-width':4},body);E('ellipse',{cx:0,cy:160,rx:84,ry:100,fill:shade(c,1.15),opacity:.55},body);
 E('path',{d:'M-100 20 Q0 120 100 20',fill:'none',stroke:'#f2b632','stroke-width':10},body);
 E('path',{d:'M-170 300 Q-120 200 0 210 Q120 200 170 300 Q0 350 -170 300Z',fill:'#c62828',stroke:'#7f1414','stroke-width':4},body);E('path',{d:'M-150 290 Q0 330 150 290',fill:'none',stroke:'#f2b632','stroke-width':8},body);
 // goddess
 const gods=[];const mkG=(x)=>{const gg=E('g',{transform:`translate(${x} 150)`},g);E('ellipse',{cx:0,cy:90,rx:46,ry:92,fill:'#e2457a',stroke:'#8d1a45','stroke-width':3},gg);E('circle',{cx:0,cy:-20,r:34,fill:'#e9b88f'},gg);E('path',{d:'M-34 -24 Q0 -70 34 -24 Q20 -50 0 -52 Q-20 -50 -34 -24Z',fill:'#2a1608'},gg);E('path',{d:'M-18 -52 L-8 -74 L0 -56 L8 -74 L18 -52Z',fill:'#f2b632'},gg);gods.push(gg)};
 if(ex===1)mkG(250);if(ex===2){mkG(-250);mkG(250)}
 // heads
 const extra=[[-120,-100,.72],[120,-100,.72],[0,-190,.62],[-210,-20,.6]];const heads2=[];
 for(let h=1;h<heads;h++){const [x,y,s]=extra[h-1];const hg=E('g',{transform:`translate(${x} ${y+60}) scale(${s})`},body);heads2.push(mkHead(hg,shade(c,.92)))}
 const hd=mkHead(body,c,{mane:vah==='lionface'});
 const all=[hd,...heads2];
 return{g,upd(l){const sw=ex===3?Math.sin(l*5)*5:Math.sin(l*2)*1.2;body.setAttribute('transform',`rotate(${sw} 0 300) translate(0 ${Math.sin(l*2.2)*5-(ex===3?Math.abs(Math.sin(l*5))*14:0)})`);
  aura.setAttribute('r',320+14*Math.sin(l*2));lot.setAttribute('transform',`scale(${1+.015*Math.sin(l*2)})`);
  armEls.forEach(a=>a.ag.setAttribute('transform',`rotate(${Math.sin(l*2.4+a.i*.9)*(ex===3?9:5)} ${a.sx} ${a.sy})`));
  all.forEach((h,i)=>{h.earL.setAttribute('transform',`rotate(${Math.sin(l*3+i)*5} -60 -70)`);h.earR.setAttribute('transform',`rotate(${-Math.sin(l*3+i)*5} 60 -70)`);h.tr.setAttribute('transform',`rotate(${Math.sin(l*2.6+i)*5} 0 -50)`);const b=(l+i*.7)%3.4<.14?.1:1;h.eyes.forEach(e=>e.setAttribute('transform',`translate(0 -80) scale(1 ${b}) translate(0 80)`))});
  gods.forEach((gg,i)=>gg.setAttribute('transform',`translate(${gg.getAttribute('transform').match(/-?\d+/)[0]} ${150+Math.sin(l*2+i)*4})`))}}}
// ---------- shared scenery ----------
function backdrop(p,c){const g=E('g',{},p);{const n=parseInt(c.slice(1),16);if(((n>>16)&255)+((n>>8)&255)+(n&255)>560)c='#8a3a7a'}E('rect',{width:1080,height:1920,fill:vgrad([shade(c,.22),shade(c,.42),'#14061f'])},g);
 const man=E('g',{},g);for(let i=0;i<16;i++){const a=i/16*360;E('ellipse',{cx:540,cy:520,rx:26,ry:150,transform:`rotate(${a} 540 820) translate(0 -110)`,fill:'none',stroke:shade(c,1.4),'stroke-width':3,opacity:.35},man)}
 const parts=[];for(let i=0;i<26;i++){const pe=E('ellipse',{rx:7+rnd(i)*6,ry:4+rnd(i+9)*4,fill:i%2?'#ffd27a':'#f48fb1',opacity:.75},g);parts.push(pe)}
 return{g,upd(l){man.setAttribute('transform',`rotate(${l*6} 540 820)`);parts.forEach((pe,i)=>{const sp=60+rnd(i+3)*70,x=(rnd(i)*1080+Math.sin(l*1.3+i)*40),y=((rnd(i+5)*2000+l*sp)%2000)-40;pe.setAttribute('cx',x);pe.setAttribute('cy',y);pe.setAttribute('transform',`rotate(${l*90+i*30} ${x} ${y})`)})}}}
function txt(p,s,x,y,sz,fill,wt=700,extra={}){const t=E('text',{x,y,'font-size':sz,'font-weight':wt,fill,'text-anchor':'middle','font-family':'TE, sans-serif',stroke:'#12051e','stroke-width':sz/9,'paint-order':'stroke','stroke-linejoin':'round',...extra},p);t.textContent=s;return t}
// ---------- scenes ----------
const scenes=[];const root=E('g',{},svg);
function addScene(s,e,upd,g){g.setAttribute('opacity',0);scenes.push({s,e,upd,g})}
const mode=D.mode;let hud=null;
if(mode==='A'){
 const dots=E('g',{},svg);
 // hook
 {const g=E('g',{},root),bd=backdrop(g,'#7a2a5a');
  const FM=[5,28,23,10,31],cols=['#f2efe6','#f2efe6','#d63b30','#4b3a5a','#d63b30'];
  const gs=FM.map((f,i)=>{const w=E('g',{transform:'translate(540 840) scale(1.2)'},g);return{w,gn:mkGan(w,cols[i],D.A[f])}});
  const mk=(s,y,sz,f)=>txt(g,s,540,y,sz,f);
  const L1=mk('ఇది కూడా వినాయకుడే!',1430,88,'#fff'),L2a=mk('4 తలలు',1430,130,'#fff'),L2b=mk('సింహం ముఖం',1430,120,'#ffd27a'),L2c=mk('12 చేతులు',1430,130,'#7dffb0'),L3=mk('32 రూపాలు!',1430,140,'#7dffb0'),sub=mk('32 FORMS OF GANESHA',1520,58,'#ffd27a'),cnt=txt(g,'',540,420,200,'rgba(255,255,255,.3)',700,{stroke:'none'});
  const [p1,p2,p3]=T.hk,H=T.hook,all=[L1,L2a,L2b,L2c,L3];
  addScene(0,H+.4,t=>{bd.upd(t);let fi,te,lb;
   if(t<p2){const seg=(p2-p1)/3,j=cl(Math.floor((t-p1)/seg),0,2);fi=[3,0,2][j];te=L1;lb=t-(p1+j*seg)}
   else if(t<p3){const seg=(p3-p2)/3,j=cl(Math.floor((t-p2)/seg),0,2);fi=j;te=[L2a,L2b,L2c][j];lb=t-(p2+j*seg)}
   else{fi=4;te=L3;lb=t-p3}
   lb=Math.max(0,lb);gs.forEach((x,i)=>{x.w.setAttribute('opacity',i===fi?1:0);if(i===fi){x.gn.upd(t);const pu=Math.max(0,1-lb/.2);x.w.setAttribute('transform',`translate(${540+Math.sin(t*60)*8*pu} 840) scale(${1.2*(1+.22*pu)})`)}});
   all.forEach(x=>x.setAttribute('opacity',x===te?1:0));const u=eb(lb/.2),y=te.getAttribute('y');te.setAttribute('transform',`translate(540 ${y}) scale(${lerp(1.5,1,u)}) translate(-540 -${y})`);
   sub.setAttribute('opacity',1);cnt.textContent=t>=p3?String(Math.min(32,1+Math.floor((t-p3)/(H-p3)*32))):'';cnt.setAttribute('opacity',t>=p3?1:0)},g)}
 // forms
 for(let i=0;i<32;i++){const [en,te,c]=D.F32[i];const g=E('g',{},root),bd=backdrop(g,c),gw=E('g',{transform:'translate(540 840) scale(1.15)'},g);const gn=mkGan(gw,c,D.A[i]);
  const num=txt(g,String(i+1).padStart(2,'0'),540,420,170,'rgba(255,255,255,.28)',700,{stroke:'none'});
  const nm=txt(g,te+' గణపతి',540,1420,i===19||i===26?96:112,'#fff'),en2=txt(g,(en+' GANAPATI').toUpperCase(),540,1495,56,'#ffd27a'),at=txt(g,D.DESC[i],540,1570,D.DESC[i].length>28?46:52,'#fff',700),at2=txt(g,D.A[i][4],540,1635,34,'#f6eaff',400),top=txt(g,'32 FORMS OF GANESHA',540,250,44,'#ffd27a');
  const s=i===0?T.hook:T.starts[i],e=i<31?T.starts[i+1]:T.outro;
  addScene(s,e+.4,l=>{bd.upd(l);gn.upd(l);const u=eb(l/.35);gw.setAttribute('transform',`translate(540 840) scale(${1.15*lerp(.8,1,u)*(1+l*.012)})`);const p=eb((l-.05)/.3);[nm,en2,at,at2].forEach(x=>{x.setAttribute('opacity',cl(p));const y=x.getAttribute('y');x.setAttribute('transform',`translate(540 ${y}) scale(${lerp(.8,1,p)}) translate(-540 -${y})`)});num.setAttribute('opacity',cl(l/.3))},g)}
 // fix: first form starts at T.starts[0]
 scenes[1].s=T.starts[0];
 // outro
 {const g=E('g',{},root),bd=backdrop(g,'#d63b30'),gw=E('g',{transform:'translate(540 760) scale(.8)'},g),gn=mkGan(gw,'#d63b30',D.A[31]);const ring=E('g',{},g);D.F32.forEach((f,i)=>{const a=i/32*6.2832;E('circle',{cx:540+Math.cos(a)*440,cy:790+Math.sin(a)*440,r:16,fill:f[2],stroke:'#fff','stroke-width':3},ring)});
  const t1=txt(g,'జై గణేశా!',540,1330,130,'#fff'),t2=txt(g,'Which form is your favourite?',540,1430,52,'#ffd27a'),t3=txt(g,'మీకు ఇష్టమైన రూపం ఏది? కామెంట్ చేయండి',540,1510,42,'#f6eaff',400);
  addScene(T.outro,T.total+1,l=>{bd.upd(l);gn.upd(l);ring.setAttribute('transform',`rotate(${l*12} 540 790)`);const p=eb(l/.4);[t1,t2,t3].forEach(x=>x.setAttribute('opacity',cl(p)));g.setAttribute('data-l',l)},g)}
 const dg=D.F32.map((f,i)=>E('circle',{cx:54+i*30.3,cy:1690,r:7,fill:f[2],stroke:'#fff','stroke-width':2,opacity:.25},dots));
 hud=t=>{let k=-1;for(let i=0;i<32;i++)if(t>=T.starts[i])k=i;dg.forEach((d,i)=>d.setAttribute('opacity',i<k?.9:i===k?1:.25));dg.forEach((d,i)=>d.setAttribute('r',i===k?10:7));dots.setAttribute('opacity',t<T.hook||t>=T.outro?0:1)}
}else{
 const hues=Array.from({length:12},(_,k)=>k*30);
 const g=E('g',{},root);const bgr=E('rect',{width:1080,height:1920,fill:'#14061f'},g);const bgg=E('rect',{width:1080,height:1920,fill:'#14061f'},g);
 const bd={parts:[]};const part=E('g',{},g);const pp=[];for(let i=0;i<30;i++)pp.push(E('ellipse',{rx:7+rnd(i)*6,ry:4+rnd(i+9)*4,fill:i%2?'#ffd27a':'#f48fb1',opacity:.6},part));
 const gw=E('g',{transform:'translate(540 840) scale(.95)'},g),gn=mkGan(gw,'#e8903a',D.A[0]);
 const CX=540,CY=830,R=440;const beads=[];for(let i=0;i<108;i++){const a=-Math.PI/2+i/108*6.2832;const x=CX+Math.cos(a)*R,y=CY+Math.sin(a)*R;const b=E('circle',{cx:x,cy:y,r:(i%9===8)?15:10,fill:'#3a2a52',stroke:'#7a5aa0','stroke-width':2},g);beads.push({b,x,y,i})}
 const halo=E('circle',{r:60,fill:glow('#ffd27a')},g);
 const top=txt(g,'గణేశ 108 నామాలు',540,260,64,'#ffd27a'),sub=txt(g,'ASHTOTTARA SHATANAMAVALI',540,330,40,'#f6eaff',400);
 const pv=txt(g,'',540,1325,56,'rgba(255,255,255,.4)'),nx=txt(g,'',540,1635,56,'rgba(255,255,255,.45)'),nm=txt(g,'',540,1425,120,'#fff'),en=txt(g,'',540,1495,52,'#ffd27a'),meaning=txt(g,'',540,1560,40,'#f6eaff',400),num=txt(g,'',540,1700,36,'#fff',400),grp=txt(g,'',540,1730,36,'#ffd27a',400);
 // hook texts
 const hk=[0,1,2].map(i=>txt(g,D.N[[0,3,7][i]],540,1420,120,'#fff')),hk2=txt(g,'ఇవి మాత్రమేనా?',540,1420,110,'#ffd27a'),hk3=txt(g,'108 పేర్లు!',540,1420,130,'#7dffb0');
 const ring2=E('g',{},g);
 const K=i=>i;const upd=t=>{
  const O0=D.off||0;const inHook=t<T.hook,inOut=t>=T.outro;let k=-1;for(let i=0;i<T.starts.length;i++)if(t>=T.starts[i])k=i;
  const hue=hues[Math.floor((O0+Math.max(k,0))/9)%12];bgg.setAttribute('fill',vgrad([`hsl(${hue},45%,13%)`,`hsl(${hue},50%,22%)`,'#14061f']));
  pp.forEach((pe,i)=>{const sp=50+rnd(i+3)*60,x=rnd(i)*1080+Math.sin(t*1.3+i)*40,y=((rnd(i+5)*2000+t*sp)%2000)-40;pe.setAttribute('cx',x);pe.setAttribute('cy',y)});
  gn.upd(t);gw.setAttribute('transform',`translate(540 840) scale(${.95*(1+.01*Math.sin(t*1.5))})`);
  const O=D.off||0;const lit=inOut?108:(inHook?O:O+k+1);
  beads.forEach(({b,i})=>{const on=i<lit;const cur=!inHook&&!inOut&&i===O+k;b.setAttribute('fill',on?`hsl(${hues[Math.floor(i/9)%12]},90%,${cur?85:62}%)`:'#3a2a52');b.setAttribute('r',((i%9===8)?15:10)*(cur?1.9:1)*(inOut?1+.12*Math.sin(t*5+i*.3):1))});
  if(k>=0&&!inOut&&!inHook){const bb=beads[O+k];halo.setAttribute('cx',bb.x);halo.setAttribute('cy',bb.y);halo.setAttribute('opacity',1)}else halo.setAttribute('opacity',inHook?0:.0);
  [nm,en,meaning,num,grp,pv,nx,...hk,hk2,hk3].forEach(x=>{x.setAttribute('opacity',0);x.removeAttribute('transform')});
  const pop=(x,l)=>{const u=eb(l/.2);const y=x.getAttribute('y');x.setAttribute('opacity',cl(l/.08));x.setAttribute('transform',`translate(540 ${y}) scale(${lerp(1.35,1,u)}) translate(-540 -${y})`)};
  if(inHook&&(D.part||1)>1){hk3.textContent='భాగం '+D.part+' / 3';pop(hk3,t);hk2.setAttribute('opacity',0)}
  else if(inHook){const f=t/T.hook;const idx=f<.2?0:f<.38?1:f<.56?2:f<.76?3:4;if(idx<3)pop(hk[idx],t-[0,.2,.38][idx]*T.hook);else if(idx===3)pop(hk2,t-.56*T.hook);else pop(hk3,t-.76*T.hook);
   const nb=Math.floor(cl(t/T.hook)*108);beads.forEach(({b,i})=>{if(i<nb){b.setAttribute('fill',`hsl(${hues[Math.floor(i/9)%12]},90%,62%)`)}})}
  else if(inOut){const l=t-T.outro;[['జై గణేశా!',1330,130],['',0,0]];nm.textContent='జై గణేశా!';nm.setAttribute('font-size',130);pop(nm,l);en.textContent='Which name is your favourite?';en.setAttribute('font-size',52);pop(en,l-.15);meaning.textContent='మీకు ఇష్టమైన పేరు ఏది? కామెంట్ చేయండి';pop(meaning,l-.3)}
  else if(k>=0){const l=t-T.starts[k];const fi=cl(l/.22);const g=O+k;const L=D.N[g].length;nm.textContent=D.N[g];nm.setAttribute('font-size',Math.min(130,Math.round(950/(L*.55))));en.textContent=D.E[g];en.setAttribute('font-size',Math.min(54,Math.round(950/(D.E[g].length*.58))));
   nm.setAttribute('opacity',fi);en.setAttribute('opacity',fi);
   pv.textContent=g>0?D.N[g-1]:'';pv.setAttribute('opacity',g>0?.5*fi:0);nx.textContent=g<107?D.N[g+1]:'';nx.setAttribute('opacity',g<107?.6:0);
   pv.setAttribute('font-size',Math.min(56,Math.round(900/(Math.max(1,D.N[g-1]?D.N[g-1].length:1)*.55))));nx.setAttribute('font-size',Math.min(60,Math.round(900/(D.N[g+1]?D.N[g+1].length:1)/.55)));
   if(D.MEAN[g+1]){meaning.textContent=D.MEAN[g+1];meaning.setAttribute('opacity',fi)}num.textContent=(g+1)+' / 108';num.setAttribute('opacity',1)}
  top.setAttribute('opacity',inHook&&t<.3?0:1)};
 window.upd=upd;
 // fix text anchors reset when transform used
}
window.DUR=T.total;
function render(t,cover){
 if(mode==='A'){scenes.forEach((sc,i)=>{let v=0;if(t>=sc.s&&t<sc.e){const l=t-sc.s;v=cl(l/.35);if(i===0)v=1;sc.upd(l);}sc.g.setAttribute('opacity',v);if(v>0&&scenes[i].s>0)sc.g.style.display='';});if(hud)hud(t)}
 else upd(t)}
window.render=render;
document.fonts.ready.then(()=>{window.ready=true});
