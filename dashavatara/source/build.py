import json,base64
SC=[("మత్స్య","Matsya · the Fish",["ముందే ప్రమాదం పసిగట్టి","అందరినీ కాపాడేవారా?"],"వేదాలను, మనువును ప్రళయం నుండి కాపాడారు"),
("కూర్మ","Kurma · the Tortoise",["అందరి బరువు మోసే","మౌన బలం మీదేనా?"],"సముద్ర మథనంలో మందర పర్వతాన్ని మోశారు"),
("వరాహ","Varaha · the Boar",["కష్టాల సముద్రం నుండి","అందరినీ పైకెత్తేవారా?"],"సముద్రంలో మునిగిన భూమిని కోరలతో ఎత్తారు"),
("నృసింహ","Narasimha · Man-Lion",["అన్యాయం చూస్తే","ఉగ్రరూపం దాల్చేవారా?"],"స్తంభం నుండి వచ్చి భక్త ప్రహ్లాదుని కాపాడారు"),
("వామన","Vamana · the Dwarf",["చిన్నగా కనిపించినా","పెద్ద పని చేసేవారా?"],"బలిని మూడు అడుగుల నేల అడిగారు"),
("పరశురామ","Parashurama · Rama with the Axe",["నియమం కోసం","గొడ్డలి పట్టేవారా?"],"గొడ్డలి ధరించిన చిరంజీవి (సంప్రదాయం)"),
("శ్రీరామ","Rama · the Prince of Ayodhya",["ఎన్ని కష్టాలొచ్చినా","మాట తప్పనివారా?"],"అయోధ్య రాజు, రావణుని జయించిన ధర్మమూర్తి"),
("శ్రీకృష్ణ","Krishna · the Cowherd",["నవ్వుతూ, తెలివితో","గెలిచేవారా?"],"భగవద్గీత బోధించిన గోపాలుడు"),
("బుద్ధ","Buddha · the Sage",["ప్రశాంతతనే","బలంగా భావించేవారా?"],"కొన్ని పురాణ జాబితాలలో తొమ్మిదో అవతారం"),
("కల్కి","Kalki · the Rider to Come",["కొత్త యుగానికి","సిద్ధంగా ఉన్నారా?"],"కలియుగాంతంలో రానున్న అవతారం (సంప్రదాయం)")]
SC=[dict(te=a,en=b,q=c,f=d) for a,b,c,d in SC]
S0,SL,TR=6.0,5.0,0.4
import wave
def L(k):
    w=wave.open(f'/tmp/dva/clips/{k}.wav');return w.getnframes()/w.getframerate()
keys=['hook']+[f's{i:02d}' for i in range(1,11)]+['outro']
ST=[0.0];
for k in keys[:-1]:ST.append(round(ST[-1]+max(5.0 if k!='hook' else 6.0,L(k)+1.0),3))
DUR=round(ST[-1]+max(6.0,L('outro')+1.5),3)
json.dump(dict(ST=ST[:-1],keys=keys,DUR=DUR),open('timing.json','w'))
D=dict(SC=SC,S0=S0,SL=SL,TR=TR,DUR=DUR,ST=ST+[DUR])
f={w:base64.b64encode(open(f'fonts/noto-sans-telugu-telugu-{w}-normal.woff2','rb').read()).decode() for w in(400,700)}
js=open('engine.js').read()
html=f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:TE;font-weight:400;src:url(data:font/woff2;base64,{f[400]})}}
@font-face{{font-family:TE;font-weight:700;src:url(data:font/woff2;base64,{f[700]})}}
html,body{{margin:0;background:#000}}svg{{display:block}}</style></head><body>
<svg id="s" xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"></svg>
<script>const D={json.dumps(D,ensure_ascii=False)};{js}</script></body></html>'''
open('index.html','w',encoding='utf8').write(html);print(len(html))
