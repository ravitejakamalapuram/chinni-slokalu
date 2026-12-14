import re,json
src=open('/mnt/project-files/jyotirlingas/source/index.html',encoding='utf8').read().split('\n')
def find(prefix):
    for i,l in enumerate(src):
        if l.startswith(prefix):return i
    raise Exception(prefix)
iJL=find('const JL=[');iLL=find('const LL=');iINP=find('const INP=');iK=find('function kanwar');iSC=find('// ---------- 12 scenes');iMap=find('// ---------- map, hook, outro')
pre=src[:iJL];mapblock=src[iINP:iK];tail=src[iMap:]
JL=[["Ayodhya","అయోధ్య · సరయూ నది","Sarayu river, Uttar Pradesh","Rama's birthplace and capital. Where the journey begins (traditional)"],
["Chitrakoot","చిత్రకూటం","Chitrakoot, MP / UP border","Rama, Sita and Lakshmana lived here for part of the exile (traditional)"],
["Dandakaranya","దండకారణ్యం","Forests of Chhattisgarh to Maharashtra","The great forest on the road south; today mainly Bastar (traditional)"],
["Panchavati","పంచవటి","Nashik, Godavari river, Maharashtra","Five banyans. Where Sita was taken from the hut (traditional)"],
["Kishkindha","కిష్కింధ","Hampi region, Karnataka","Rama meets Hanuman. Hampi = Kishkindha is disputed (traditional)"],
["Rameswaram","రామేశ్వరం","Pamban Island, Tamil Nadu","Rama worshipped Shiva here before crossing (traditional)"],
["Ram Setu","రామసేతు","Dhanushkodi to Talaimannar","Limestone shoals about 48 km long. Tradition: built by the vanaras"],
["Lanka","లంక","Sri Lanka","Rama defeats Ravana and frees Sita (epic narrative)"],
["Back to Ayodhya","అయోధ్యకు తిరిగి","Ayodhya, Uttar Pradesh","Homecoming lit with lamps, the traditional origin of Deepavali (traditional)"]]
LL=[[26.80,82.20],[25.20,80.85],[19.10,81.95],[20.01,73.79],[15.34,76.46],[9.29,79.31],[9.17,79.43],[7.60,80.60],[26.80,82.20]]
out=pre+['const JL='+json.dumps(JL,ensure_ascii=False)+';','const LL='+json.dumps(LL)+';']+mapblock+[open('/tmp/scripts/scenes.js',encoding='utf8').read()]
t='\n'.join(tail)
hookStart=t.index('const hookDots=[];');ringEnd=t.index('mk(hookScene,0,T.hook);')
newhook='''const hookDots=[];
function hookScene(){sky(['#1a0f2a','#5a2a4a','#d8605a','#ffb066']);stars(50,21);const hp=indiaOutline(null,90,170,1.4,3,.9);A().push(l=>hp.setAttribute('opacity',.9*eo(cl((l-.2)/1.2))));
 const P=LL.slice(0,8).map(p=>mp(p[0],p[1],90,170,1.4));let d='M'+P.map(p=>p.join(' ')).join('L');const route=E('path',{d,fill:'none',stroke:'#ffd27a','stroke-width':6,'stroke-linecap':'round','stroke-linejoin':'round','stroke-dasharray':'14 12',style:'filter:drop-shadow(0 0 8px #ffb347)'});
 const lens=[0];for(let i=1;i<P.length;i++)lens.push(lens[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
 P.forEach((p,i)=>{const[x,y]=p;const g=G(null,{transform:`translate(${x} ${y})`});E('circle',{r:46,fill:glow('#ffb347'),style:'mix-blend-mode:screen'},g);E('circle',{r:9,fill:'#fff3c4'},g);hookDots.push({g,i,x,y})});
 const lab=(t,x,y)=>{const e=E('text',{x,y,'font-size':44,'font-weight':700,fill:'#ffe3a8','text-anchor':'middle','font-family':'TE'});e.textContent=t;return e};const la=lab('అయోధ్య',P[0][0]-110,P[0][1]-10),ll=lab('లంక',P[7][0]+10,P[7][1]+75);
 A().push(l=>{hookDots.forEach(dd=>{const t0=.8+dd.i*.45,u=eb(cl((l-t0)/.35));dd.g.setAttribute('opacity',cl((l-t0)/.2));dd.g.setAttribute('transform',`translate(${dd.x} ${dd.y}) scale(${lerp(.2,1,u)*(1+.08*Math.sin(l*6+dd.i))})`)});
  const prog=cl((l-.8)/(7*.45));const tot=lens[7];route.setAttribute('stroke-dasharray',`${prog*tot} ${tot}`);route.setAttribute('opacity',prog>0?1:0);la.setAttribute('opacity',cl((l-.9)/.3));ll.setAttribute('opacity',cl((l-3.7)/.3))})}
const ring=[];
function outroScene(){sky(['#05040c','#1a1240','#3a1a5a']);stars(80,22);const hl=E('circle',{cx:540,cy:760,r:330,fill:glow('#ffd27a'),opacity:.6,style:'mix-blend-mode:screen'});A().push(l=>hl.setAttribute('opacity',.45+.15*Math.sin(l*2)));person(540,1250,1.5,{crown:true,bow:true});
 for(let i=0;i<9;i++){const g=G();E('circle',{r:40,fill:glow('#ffb347'),style:'mix-blend-mode:screen'},g);flameShape(g,0,14,1.1);ring.push(g)}
 A().push(l=>ring.forEach((g,i)=>{const u=eb(cl((l-.3-i*.1)/.4))*(1-cl((l-(T.total-T.outro)+2.2)/1.2)),a=-Math.PI/2+i/9*6.2832+l*.12;g.setAttribute('transform',`translate(${540+Math.cos(a)*420} ${780+Math.sin(a)*260}) scale(${u*(1+.08*Math.sin(l*7+i))})`)}));diyas(12,23)}
'''
t=t[:hookStart]+newhook+t[ringEnd:]
t=t.replace('for(let i=0;i<12;i++){const st=S[i],en=i<11?S[i+1]:T.outro','for(let i=0;i<9;i++){const st=S[i],en=i<8?S[i+1]:T.outro').replace('for(let i=0;i<12;i++)if(t>=S[i])','for(let i=0;i<9;i++)if(t>=S[i])')
t=t.replace("hk.innerHTML='12 JYOTIRLINGAS'","hk.innerHTML='AYODHYA → LANKA'").replace("Shiva appeared as endless light.<br>How many have you visited?<br><span style=\"color:#ffd98a\">ఎన్ని దర్శించారు?</span>","The path Rama walked.<br>How many have you seen?<br><span style=\"color:#ffd98a\">ఎన్ని చోట్లు చూశారు?</span>")
t=t.replace('__ / 12','__ / 8').replace('హర హర మహాదేవ','జై శ్రీరామ్').replace('/ 12</span>','/ 9</span>').replace('const p=JL[k]','const p=JL[k]')
out+=[t]
h='\n'.join(out).replace('12 JYOTIRLINGAS','SRI RAMA YATRA').replace('(#st{|ONLY)','')
open('/tmp/work/src/index.html','w',encoding='utf8').write(h)
print(len(h))
