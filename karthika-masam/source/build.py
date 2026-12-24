import base64
f={w:base64.b64encode(open(f'fonts/noto-sans-telugu-telugu-{w}-normal.woff2','rb').read()).decode() for w in(400,700)}
js=open('engine.js').read()
h=f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:TE;font-weight:400;src:url(data:font/woff2;base64,{f[400]})}}
@font-face{{font-family:TE;font-weight:700;src:url(data:font/woff2;base64,{f[700]})}}
html,body{{margin:0;background:#000}}svg{{display:block}}</style></head><body>
<svg id="s" xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"></svg><script>{js}</script></body></html>'''
open('index.html','w',encoding='utf8').write(h)
