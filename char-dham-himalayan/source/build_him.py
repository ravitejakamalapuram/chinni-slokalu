import json
S=open('/mnt/project-files/ram/source/index.html',encoding='utf8').read()
def cut(a,b,new):
    global S
    i=S.index(a);j=S.index(b,i);S=S[:i]+new+S[j:]
JL=[["Yamunotri","యమునోత్రి · యమునా దేవి","Uttarkashi · Source of the Yamuna","యమునా నది ఉద్భవించే చోట యమునా దేవి ఆలయం (సంప్రదాయం)","ఉత్తమ సమయం: మే–జూన్, సెప్–అక్టో","Opens ~Akshaya Tritiya (Apr/May)"],
["Gangotri","గంగోత్రి · గంగా దేవి","Uttarkashi · Bhagirathi river","గంగమ్మ భూమిపైకి దిగిన చోటు (సంప్రదాయం)","ఉత్తమ సమయం: మే–జూన్, సెప్–అక్టో","Open ~May to Nov"],
["Kedarnath","కేదార్‌నాథ్ · శివుడు","Rudraprayag · Mandakini · ~3,580 m","పన్నెండు జ్యోతిర్లింగాల్లో ఒకటి, హిమాలయాల్లో శివుడు","ఉత్తమ సమయం: మే–జూన్, సెప్–అక్టో","Trek or helicopter; monsoon landslide risk"],
["Badrinath","బద్రీనాథ్ · విష్ణు","Chamoli · Alaknanda · ~3,130 m","హిమాలయాల్లో విష్ణు క్షేత్రం (సంప్రదాయం)","ఉత్తమ సమయం: మే–జూన్, సెప్–అక్టో","Avoid Jul-Aug monsoon"]]
LL=[[31.01,78.45],[30.99,78.94],[30.74,79.07],[30.74,79.49]]
def line(pfx,new):
    global S
    i=S.index(pfx);j=S.index('\n',i);S=S[:i]+new+S[j:]
line('const JL=[','const JL='+json.dumps(JL,ensure_ascii=False)+';')
line('const LL=','const LL='+json.dumps(LL)+';')
cut('const SC=[];','// ---------- map, hook, outro',open('/tmp/scripts/scenes_him.js',encoding='utf8').read()+'\n')
HOOK='''const hookDots=[];
function hookScene(){sky(['#1a0f2a','#5a2a4a','#d8605a','#ffb066']);stars(50,21);const hp=indiaOutline(null,90,170,1.4,3,.9);A().push(l=>hp.setAttribute('opacity',.9*eo(cl((l-.2)/1.2))));
 const c=mp(30.4,79.0,90,170,1.4);const ringE=E('circle',{cx:c[0],cy:c[1],r:30,fill:'none',stroke:'#ffd27a','stroke-width':5});const hl=E('circle',{cx:c[0],cy:c[1],r:60,fill:glow('#ffb347'),style:'mix-blend-mode:screen'});
 const ux=690,uy=900,R=235;const zg=G(null,{});E('line',{x1:c[0],y1:c[1],x2:ux-60,y2:uy-R+30,stroke:'#ffd27a','stroke-width':3,'stroke-dasharray':'8 8',opacity:.7},zg);E('circle',{cx:ux,cy:uy,r:R,fill:'#120a22',opacity:.92,stroke:'#ffd27a','stroke-width':5},zg);
 const zt=E('text',{x:ux,y:uy-R+60,'font-size':34,fill:'#ffe3a8','text-anchor':'middle','font-family':'TE'},zg);zt.textContent='ఉత్తరాఖండ్ (zoom)';
 const Z=LL.map(p=>[ux+(p[1]-78.97)*230,uy+(30.87-p[0])*230+10]);const route=E('path',{d:'M'+Z.map(p=>p.join(' ')).join('L'),fill:'none',stroke:'#ffd27a','stroke-width':5,'stroke-linecap':'round','stroke-linejoin':'round','stroke-dasharray':'12 10',style:'filter:drop-shadow(0 0 8px #ffb347)'},zg);
 const lens=[0];for(let i=1;i<Z.length;i++)lens.push(lens[i-1]+Math.hypot(Z[i][0]-Z[i-1][0],Z[i][1]-Z[i-1][1]));
 const nm=[['యమునోత్రి',-20,-26],['గంగోత్రి',20,-30],['కేదార్‌నాథ్',-60,56],['బద్రీనాథ్',20,56]];
 Z.forEach((p,i)=>{const g=G(zg,{transform:`translate(${p[0]} ${p[1]})`});E('circle',{r:34,fill:glow('#ffb347'),style:'mix-blend-mode:screen'},g);E('circle',{r:8,fill:'#fff3c4'},g);hookDots.push({g,i,x:p[0],y:p[1]})});
 const labs=Z.map((p,i)=>{const e=E('text',{x:p[0]+nm[i][1],y:p[1]+nm[i][2],'font-size':34,'font-weight':700,fill:'#ffe3a8','text-anchor':'middle','font-family':'TE'},zg);e.textContent=nm[i][0];return e});
 A().push(l=>{ringE.setAttribute('r',30+((l*1.2)%1)*40);ringE.setAttribute('opacity',1-((l*1.2)%1));zg.setAttribute('opacity',eo(cl((l-.5)/.6)));hookDots.forEach(dd=>{const t0=.9+dd.i*.7;dd.g.setAttribute('opacity',cl((l-t0)/.2));labs[dd.i].setAttribute('opacity',cl((l-t0)/.3))});
  const prog=cl((l-1)/2.8);const tot=lens[3];route.setAttribute('stroke-dasharray',`${prog*tot} ${tot}`)})}
const ring=[];
function outroScene(){sky(['#05040c','#1a1240','#3a1a5a']);stars(80,22);snowpeaks(900,'#2a2a5a','#8a9ac0',12);const hl=E('circle',{cx:540,cy:700,r:330,fill:glow('#ffd27a'),opacity:.6,style:'mix-blend-mode:screen'});A().push(l=>hl.setAttribute('opacity',.45+.15*Math.sin(l*2)));
 for(let i=0;i<4;i++){const g=G();E('circle',{r:40,fill:glow('#ffb347'),style:'mix-blend-mode:screen'},g);flameShape(g,0,14,1.1);ring.push(g)}
 A().push(l=>ring.forEach((g,i)=>{const u=eb(cl((l-.3-i*.2)/.4)),a=-Math.PI/2+i/4*6.2832+l*.15;g.setAttribute('transform',`translate(${540+Math.cos(a)*400} ${720+Math.sin(a)*260}) scale(${u*(1+.08*Math.sin(l*7+i))})`)}));diyas(12,23)}
'''
cut('const hookDots=[];','mk(hookScene,0,T.hook);',HOOK)
S=S.replace('for(let i=0;i<9;i++){const st=S[i],en=i<8?S[i+1]:T.outro','for(let i=0;i<4;i++){const st=S[i],en=i<3?S[i+1]:T.outro').replace('for(let i=0;i<9;i++)if(t>=S[i])','for(let i=0;i<4;i++)if(t>=S[i])')
S=S.replace('SRI RAMA YATRA','CHAR DHAM').replace("hk.innerHTML='AYODHYA → LANKA'","hk.innerHTML='CHAR DHAM'")
S=S.replace('The path Rama walked.<br>How many have you seen?<br><span style="color:#ffd98a">ఎన్ని చోట్లు చూశారు?</span>','4 Himalayan Dhams, 1 sacred state.<br>When is the best time to go?<br><span style="color:#ffd98a">నాలుగు ధామాలు · సరైన సమయం ఏది?</span>')
S=S.replace('__ / 8','__ / 4').replace('Comment it · Save it for your next yatra<br>జై శ్రీరామ్','Also called Chota Char Dham.<br>Save it · Comment your dream Dham<br>జై బద్రీ విశాల్')
S=S.replace('Your score?<br>','Which Dham first?<br>').replace('<span style="color:#ffd98a">__ / 4</span>','<span style="color:#ffd98a;font-family:TE">ఏ ధామం ముందు?</span>').replace('/ 9</span>','/ 4</span>')
# panel layout + best-time line
S=S.replace('#panel{position:absolute;left:0;top:1280px','#panel{position:absolute;left:0;top:1200px')
for a,b in [('#num{top:1350px','#num{top:1250px'),('#nm{top:1392px','#nm{top:1292px'),('#te{top:1522px','#te{top:1420px'),('#pl{top:1590px','#pl{top:1488px'),('#fam{top:1646px','#fam{top:1546px')]:S=S.replace(a,b)
S=S.replace('#hk{top:1360px','#hk{top:1300px').replace("hk.style.top='1360px'","hk.style.top='1300px'").replace("hk2.style.top='1480px'","hk2.style.top='1430px'").replace("hk2.style.top='1600px'","hk2.style.top='1560px'")
S=S.replace('#fam{','#bt{top:1650px;font-size:40px;font-weight:700;color:#7fe0a8;padding:0 60px;box-sizing:border-box;width:1080px;line-height:1.25}\n#fam{')
S=S.replace('<div id="fam" class="abs"></div>','<div id="fam" class="abs"></div><div id="bt" class="abs"></div>')
S=S.replace("fam=$('fam');","fam=$('fam'),bt=$('bt');").replace('[hk,hk2,num,nm,te,pl,fam].forEach','[hk,hk2,num,nm,te,pl,fam,bt].forEach')
S=S.replace("fam.style.color=/traditional/.test(p[3])?'#ffd98a':'#f3e3d0'","fam.style.color='#f3e3d0';bt.innerHTML=p[4]+'<br><span style=\"font-size:30px;font-weight:400;color:#bfeacf\">'+p[5]+'</span>';bt.style.opacity=eo(cl((l-1.4)/.4))")
S=S.replace('#fam{top:1546px;font-size:36px','#fam{top:1546px;font-size:38px')
open('/tmp/work2/src/index.html','w',encoding='utf8').write(S)
open('/tmp/work2/src/timing.js','w').write('window.TIMING={hook:5,starts:[5,12.5,20,27.5],outro:35,total:41};')
