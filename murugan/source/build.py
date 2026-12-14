import json
src=open('/mnt/project-files/jyotirlingas/source/index.html',encoding='utf8').read().split('\n')
def find(p):
    for i,l in enumerate(src):
        if l.startswith(p):return i
    raise Exception(p)
iJL=find('const JL=[');iINP=find('const INP=');iK=find('function kanwar')
pre='\n'.join(src[:iJL]).replace('<div id="hk" class="abs serif"></div>','<div id="el" class="abs"></div><div id="el2" class="abs"></div><div id="hk" class="abs serif"></div>').replace('#hk{','#el{top:112px;text-align:left;padding-left:56px;box-sizing:border-box;font-size:68px;font-weight:700;letter-spacing:3px;text-shadow:0 4px 18px #000;font-family:Georgia,serif}#el2{top:196px;text-align:left;padding-left:60px;box-sizing:border-box;font-size:44px;font-weight:700;text-shadow:0 3px 14px #000}#hk{',1).replace('12 JYOTIRLINGAS','6 ABODES OF MURUGAN')
JL=[["Thiruparankundram","తిరుపరంకుండ్రం","Madurai, Tamil Nadu","Murugan's wedding with Deivanai took place on this hill (traditional).","Wedding","వివాహం","తిరుపరంకుండ్రం"],
["Thiruchendur","తిరుచెందూరు","Thoothukudi, Tamil Nadu","On the seashore. Murugan is said to have won over the demon Surapadman here (traditional)","Victory","విజయం","తిరుచెందూరు"],
["Palani","పళని","Dindigul, Tamil Nadu","Hill shrine of Murugan as the ascetic Dandayudhapani (traditional)","Renunciation","వైరాగ్యం","పళని"],
["Swamimalai","స్వామిమలై","Thanjavur, Tamil Nadu","Murugan is said to have taught his father Shiva the meaning of Om here (traditional)","The Teacher","గురువు","స్వామిమలై"],
["Thiruthani","తిరుత్తణి","Tiruvallur, Tamil Nadu","Hill shrine where Murugan is said to have found peace after the war (traditional)","Peace","శాంతి","తిరుత్తణి"],
["Pazhamudircholai","పళముదిర్చోలై","Madurai, Tamil Nadu","Forest hill shrine in the Alagar hills. Home of Avvaiyar's fruit tale (traditional)","Fruit grove","పండ్ల తోట","పళముదిర్చోలై"]]
LL=[[9.879,78.071],[8.495,78.120],[10.449,77.520],[10.959,79.329],[13.182,79.611],[10.087,78.214]]
mapblock='\n'.join(src[iINP:iK])
out=[pre,'const JL='+json.dumps(JL,ensure_ascii=False)+';','const LL='+json.dumps(LL)+';',mapblock,open('/tmp/scripts/scenes.js',encoding='utf8').read(),open('/tmp/scripts/tail.js',encoding='utf8').read()]
open('/tmp/work/src/index.html','w',encoding='utf8').write('\n'.join(out))
