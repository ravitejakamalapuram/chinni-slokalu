import json
src=open('/mnt/project-files/jyotirlingas/source/index.html',encoding='utf8').read().split('\n')
def find(p):
    for i,l in enumerate(src):
        if l.startswith(p):return i
    raise Exception(p)
iJL=find('const JL=[');iINP=find('const INP=');iK=find('function kanwar')
pre='\n'.join(src[:iJL]).replace('<div id="hk" class="abs serif"></div>','<div id="el" class="abs"></div><div id="el2" class="abs"></div><div id="hk" class="abs serif"></div>').replace('#hk{','#el{top:112px;text-align:left;padding-left:56px;box-sizing:border-box;font-size:68px;font-weight:700;letter-spacing:3px;text-shadow:0 4px 18px #000;font-family:Georgia,serif}#el2{top:196px;text-align:left;padding-left:60px;box-sizing:border-box;font-size:44px;font-weight:700;text-shadow:0 3px 14px #000}#hk{',1).replace('12 JYOTIRLINGAS','PANCHABHUTA LINGAS')
JL=[["Ekambareswarar","ఏకాంబరేశ్వరుడు · భూమి","Kanchipuram, Tamil Nadu","Earth lingam. Said to be shaped from sand by Parvati beneath a mango tree (traditional)","Earth","భూమి · పృథ్వీ","Kanchipuram"],
["Jambukeswarar","జంబుకేశ్వరుడు · నీరు","Thiruvanaikaval, Tiruchirappalli","Water lingam. Water keeps welling up around the lingam in the sanctum","Water","నీరు · ఆపస్","Tiruchirappalli"],
["Arunachaleswarar","అరుణాచలేశ్వరుడు · అగ్ని","Tiruvannamalai, Tamil Nadu","Fire lingam, worshipped as Arunachala hill. A great lamp is lit on the peak at Karthigai Deepam","Fire","అగ్ని · తేజస్","Tiruvannamalai"],
["Srikalahasteeswara","శ్రీకాళహస్తీశ్వరుడు · వాయువు","Srikalahasti, Andhra Pradesh","Air lingam. The lamp flame is said to sway in the sanctum with no wind (traditional)","Air","వాయువు","Srikalahasti"],
["Thillai Nataraja","నటరాజస్వామి · ఆకాశం","Chidambaram, Tamil Nadu","Space. The Chidambara Rahasyam shows an empty space behind a curtain, hung with a garland (traditional)","Space","ఆకాశం","Chidambaram"]]
LL=[[12.848,79.699],[10.853,78.704],[12.231,79.067],[13.750,79.698],[11.399,79.694]]
mapblock='\n'.join(src[iINP:iK])
out=[pre,'const JL='+json.dumps(JL,ensure_ascii=False)+';','const LL='+json.dumps(LL)+';',mapblock,open('/tmp/scripts/scenes.js',encoding='utf8').read(),open('/tmp/scripts/tail.js',encoding='utf8').read()]
open('/tmp/work/src/index.html','w',encoding='utf8').write('\n'.join(out))
