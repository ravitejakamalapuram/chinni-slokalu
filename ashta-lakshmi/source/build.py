import json,base64
D=dict(hook=6.0,durs=[5.5,5.0,5.7,6.0,5.1,5.1,5.0,5.1],outro=5.4,scenes=[
 dict(te="ఆది లక్ష్మి",en="ADI LAKSHMI",gives="మూల శక్తి · మోక్ష మార్గం"),
 dict(te="ధన లక్ష్మి",en="DHANA LAKSHMI",gives="సంపద · ఐశ్వర్యం"),
 dict(te="ధాన్య లక్ష్మి",en="DHANYA LAKSHMI",gives="అన్నం · పంట · సమృద్ధి"),
 dict(te="గజ లక్ష్మి",en="GAJA LAKSHMI",gives="రాజసం · బలం · సిరి"),
 dict(te="సంతాన లక్ష్మి",en="SANTANA LAKSHMI",gives="సంతానం · వంశ వృద్ధి"),
 dict(te="ధైర్య లక్ష్మి",en="DHAIRYA LAKSHMI",gives="ధైర్యం · ఆత్మవిశ్వాసం"),
 dict(te="విజయ లక్ష్మి",en="VIJAYA LAKSHMI",gives="విజయం · గెలుపు"),
 dict(te="విద్యా లక్ష్మి",en="VIDYA LAKSHMI",gives="విద్య · జ్ఞానం")])
f={w:base64.b64encode(open(f'src/fonts/noto-sans-telugu-telugu-{w}-normal.woff2','rb').read()).decode() for w in(400,700)}
js=open('engine.js').read()
open('src/index.html','w',encoding='utf8').write(f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:TE;font-weight:400;src:url(data:font/woff2;base64,{f[400]})}}
@font-face{{font-family:TE;font-weight:700;src:url(data:font/woff2;base64,{f[700]})}}
html,body{{margin:0;background:#000}}svg{{display:block}}</style></head><body>
<svg id="s" xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"></svg>
<script>const D={json.dumps(D,ensure_ascii=False)};{js}</script></body></html>''')
