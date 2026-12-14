import json,base64,sys
names=[("హనుమాన్","Hanuman","హనువు (దవడ) గలవాడు","The one with the (broken) jaw — traditional"),
("అంజనాసూను","Anjanasunu","అంజనాదేవి కుమారుడు","Son of Anjana"),
("వాయుపుత్ర","Vayuputra","వాయుదేవుని పుత్రుడు","Son of the Wind God"),
("మహాబల","Mahabala","అపార బలశాలి","The very strong"),
("రామేష్ట","Rameshta","శ్రీరామునికి ప్రియుడు","Beloved of Rama"),
("ఫల్గుణసఖ","Phalgunasakha","అర్జునుని మిత్రుడు","Friend of Arjuna"),
("పింగాక్ష","Pingaksha","బంగారు వన్నె కన్నులవాడు","The amber-eyed"),
("అమితవిక్రమ","Amitavikrama","అపరిమిత పరాక్రమశాలి","Of immeasurable valour"),
("ఉదధిక్రమణ","Udadhikramana","సముద్రాన్ని దాటినవాడు","Who crossed the ocean"),
("సీతాశోకవినాశన","Sitashokavinashana","సీతమ్మ శోకం తీర్చినవాడు","Remover of Sita's sorrow"),
("లక్ష్మణప్రాణదాత","Lakshmana-pranadata","లక్ష్మణునికి ప్రాణదాత","Giver of life to Lakshmana"),
("దశగ్రీవదర్పహా","Dashagrivasya-darpaha","రావణుని గర్వం అణచినవాడు","Crusher of Ravana's pride")]
T=json.load(open('timing.json'))
#json.dump(T,open('timing.json','w'))
data=dict(T=T,names=[dict(te=a,en=b,mt=c,me=d) for a,b,c,d in names],
 hook=["ఈ 12 పేర్లు","భయాన్ని తరిమేస్తాయి","హనుమాన్ ద్వాదశ నామాలు","(సంప్రదాయ నమ్మకం)"],
 outro=["జై హనుమాన్!","సేవ్ చేయండి · షేర్ చేయండి","మీ ఇష్ట నామం కామెంట్ చేయండి"])
f={w:base64.b64encode(open(f'src/fonts/noto-sans-telugu-telugu-{w}-normal.woff2','rb').read()).decode() for w in(400,700)}
js=open('engine.js').read()
html=f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:TE;font-weight:400;src:url(data:font/woff2;base64,{f[400]})}}
@font-face{{font-family:TE;font-weight:700;src:url(data:font/woff2;base64,{f[700]})}}
html,body{{margin:0;background:#000}}svg{{display:block}}</style></head><body>
<svg id="s" xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"></svg>
<script>const D={json.dumps(data,ensure_ascii=False)};{js}</script></body></html>'''
open('src/index.html','w',encoding='utf8').write(html);print(T[-1])
