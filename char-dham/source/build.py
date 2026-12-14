import json
S=open('/mnt/project-files/ram/source/index.html',encoding='utf8').read()
def cut(a,b,new):
    global S
    i=S.index(a);j=S.index(b,i);S=S[:i]+new+S[j:]
JL=[["Badrinath","బద్రీనాథ్ · ఉత్తరం · విష్ణు","Uttarakhand · North · Vishnu","హిమాలయాల్లో విష్ణు క్షేత్రం (సంప్రదాయం)","ఉత్తమ సమయం: మే–జూన్, సెప్–అక్టో","Open only ~Apr/May–Nov"],
["Dwarka","ద్వారక · పశ్చిమం · శ్రీకృష్ణుడు","Gujarat · West · Krishna","శ్రీకృష్ణుని రాజ్యం, పశ్చిమ సముద్ర తీరంలో (సంప్రదాయం)","ఉత్తమ సమయం: అక్టోబర్–మార్చి","Cool, dry months"],
["Puri","పూరి · తూర్పు · జగన్నాథుడు","Odisha · East · Jagannath","జగన్నాథుని క్షేత్రం, ప్రసిద్ధ రథయాత్ర (జూన్/జూలై)","ఉత్తమ సమయం: అక్టోబర్–మార్చి","Rath Yatra: Jun/Jul"],
["Rameswaram","రామేశ్వరం · దక్షిణం · శివుడు","Tamil Nadu · South · Shiva","శ్రీరాముడు శివుని పూజించిన క్షేత్రం (సంప్రదాయం)","ఉత్తమ సమయం: అక్టోబర్–ఏప్రిల్","Avoid peak summer heat"]]
LL=[[30.74,79.49],[22.24,68.97],[19.81,85.83],[9.29,79.31]]
def line(pfx,new):
    global S
    i=S.index(pfx);j=S.index('\n',i);S=S[:i]+new+S[j:]
line('const JL=[','const JL='+json.dumps(JL,ensure_ascii=False)+';')
line('const LL=','const LL='+json.dumps(LL)+';')
cut('const SC=[];','// ---------- map, hook, outro',open('/tmp/scripts/scenes.js',encoding='utf8').read()+'\n')
HOOK='''const hookDots=[];
function hookScene(){sky(['#1a0f2a','#5a2a4a','#d8605a','#ffb066']);stars(50,21);const hp=indiaOutline(null,90,170,1.4,3,.9);A().push(l=>hp.setAttribute('opacity',.9*eo(cl((l-.2)/1.2))));
 const P=LL.map(p=>mp(p[0],p[1],90,170,1.4));const ord=[0,2,3,1,0];let d='M'+ord.map(i=>P[i].join(' ')).join('L');const route=E('path',{d,fill:'none',stroke:'#ffd27a','stroke-width':6,'stroke-linecap':'round','stroke-linejoin':'round','stroke-dasharray':'14 12',style:'filter:drop-shadow(0 0 8px #ffb347)'});
 const lens=[0];for(let i=1;i<ord.length;i++)lens.push(lens[i-1]+Math.hypot(P[ord[i]][0]-P[ord[i-1]][0],P[ord[i]][1]-P[ord[i-1]][1]));
 P.forEach((p,i)=>{const[x,y]=p;const g=G(null,{transform:`translate(${x} ${y})`});E('circle',{r:46,fill:glow('#ffb347'),style:'mix-blend-mode:screen'},g);E('circle',{r:9,fill:'#fff3c4'},g);hookDots.push({g,i,x,y})});
 const names=[['బద్రీనాథ్',-20,-48,'middle'],['ద్వారక',34,46,'start'],['పూరి',34,16,'start'],['రామేశ్వరం',-34,52,'end']];
 const labs=names.map((n,i)=>{const e=E('text',{x:P[i][0]+n[1],y:P[i][1]+n[2],'font-size':44,'font-weight':700,fill:'#ffe3a8','text-anchor':n[3],'font-family':'TE'});e.textContent=n[0];return e});
 A().push(l=>{hookDots.forEach(dd=>{const t0=.6+dd.i*.7,u=eb(cl((l-t0)/.35));dd.g.setAttribute('opacity',cl((l-t0)/.2));dd.g.setAttribute('transform',`translate(${dd.x} ${dd.y}) scale(${lerp(.2,1,u)*(1+.08*Math.sin(l*6+dd.i))})`);labs[dd.i].setAttribute('opacity',cl((l-t0-.1)/.3))});
  const prog=cl((l-.8)/3.4);const tot=lens[4];route.setAttribute('stroke-dasharray',`${prog*tot} ${tot}`);route.setAttribute('opacity',prog>0?1:0)})}
const ring=[];
function outroScene(){sky(['#05040c','#1a1240','#3a1a5a']);stars(80,22);const hl=E('circle',{cx:540,cy:700,r:330,fill:glow('#ffd27a'),opacity:.6,style:'mix-blend-mode:screen'});A().push(l=>hl.setAttribute('opacity',.45+.15*Math.sin(l*2)));
 for(let i=0;i<4;i++){const g=G();E('circle',{r:40,fill:glow('#ffb347'),style:'mix-blend-mode:screen'},g);flameShape(g,0,14,1.1);ring.push(g)}
 A().push(l=>ring.forEach((g,i)=>{const u=eb(cl((l-.3-i*.2)/.4)),a=-Math.PI/2+i/4*6.2832+l*.15;g.setAttribute('transform',`translate(${540+Math.cos(a)*400} ${720+Math.sin(a)*260}) scale(${u*(1+.08*Math.sin(l*7+i))})`)}));diyas(12,23)}
'''
cut('const hookDots=[];','mk(hookScene,0,T.hook);',HOOK)
S=S.replace('for(let i=0;i<9;i++){const st=S[i],en=i<8?S[i+1]:T.outro','for(let i=0;i<4;i++){const st=S[i],en=i<3?S[i+1]:T.outro').replace('for(let i=0;i<9;i++)if(t>=S[i])','for(let i=0;i<4;i++)if(t>=S[i])')
S=S.replace('SRI RAMA YATRA','CHAR DHAM').replace("hk.innerHTML='AYODHYA → LANKA'","hk.innerHTML='CHAR DHAM'")
S=S.replace('The path Rama walked.<br>How many have you seen?<br><span style="color:#ffd98a">ఎన్ని చోట్లు చూశారు?</span>','4 corners of India, 4 sacred Dhams.<br>When is the best time to go?<br><span style="color:#ffd98a">నాలుగు ధామాలు · సరైన సమయం ఏది?</span>')
S=S.replace('__ / 8','__ / 4').replace('Comment it · Save it for your next yatra<br>జై శ్రీరామ్','Not the Himalayan Chota Char Dham.<br>Save it · Comment your dream Dham<br>హర హర మహాదేవ')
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
open('/tmp/work/src/index.html','w',encoding='utf8').write(S)
open('/tmp/work/src/timing.js','w').write('window.TIMING={hook:5,starts:[5,12.5,20,27.5],outro:35,total:41};')
