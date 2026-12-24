src=open('/mnt/project-files/ram/source/index.html',encoding='utf8').read().split('\n')
def find(p):
    for i,l in enumerate(src):
        if l.startswith(p):return i
    raise Exception(p)
iJL=find('const JL=[');iINP=find('const INP=');iSC=find('const SC=[];')
head=src[:iJL];mid=src[iINP:iSC]
h='\n'.join(head+mid+[open('/tmp/scripts/scenes.js',encoding='utf8').read()])
h=h.replace('SRI RAMA YATRA','SABARIMALA · AYYAPPA YATRA')
open('/tmp/work/src/index.html','w',encoding='utf8').write(h);print(len(h))
