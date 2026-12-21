# usage: python3 mk_timing.py CLIPDIR OUT  (estimates a clip's length from its text when no wav exists)
import json,sys,os,wave
clipdir,out=sys.argv[1],sys.argv[2]
script=json.load(open(os.path.join(os.path.dirname(__file__),'script.json'),encoding='utf8'))
def dur(k):
    p=os.path.join(clipdir,k+'.wav')
    if os.path.exists(p):
        w=wave.open(p);return w.getnframes()/w.getframerate()
    return len(script[k])/11.0   # rough Telugu speech: ~11 characters per second
slot=lambda k,mn:max(mn,dur(k)+.9)
T={}
T['hook']=round(max(5.5,dur('hook')+.5),2)
t=T['hook'];T['intro']=t;t+=slot('intro',4.5)
starts=[]
for i in range(1,11):
    k=f'p{i:02d}'
    starts.append(round(t,2));
    if i==9:
        t+=slot(k,4.5);T['nine']=round(t,2);nd=dur('p09b');T['nStep']=round((slot('p09b',6)-1.0)/9,3);t+=slot('p09b',6)
    else:t+=slot(k,3.1)
T['starts']=starts;T['outro']=round(t,2);t+=slot('outro',6);T['total']=round(t,2)
open(out,'w').write('window.TIMING='+json.dumps(T)+';')
json.dump(T,open(out+'.json','w'))
print(T)
