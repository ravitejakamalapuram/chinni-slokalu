import numpy as np,json,sys,subprocess,librosa,scipy.io.wavfile as w
from scipy.signal import resample_poly
SR=44100;E='/mnt/project-files/vinayaka/108_names/elevenlabs/'
def load(p):
    y,_=librosa.load(p,sr=SR,mono=True);return y
def rd(p):
    sr,d=w.read(p);d=d.astype(float)/32768
    return resample_poly(d,SR,sr) if sr!=SR else d
def span(y):
    rms=librosa.feature.rms(y=y,hop_length=1024)[0];t=librosa.frames_to_time(np.arange(len(rms)),sr=SR,hop_length=1024)
    on=np.where(rms>rms.max()*0.10)[0];return t[on[0]],min(t[on[-1]]+0.5,len(y)/SR)
part=int(sys.argv[1]);groups=range((part-1)*4+1,(part-1)*4+5)
hook=rd('clips108/hook.wav') if part==1 else np.zeros(1);outro=rd('clips108/outro.wav')
hookslot=(len(hook)/SR+1.0) if part==1 else 3.0
if part==1:hookslot=max(hookslot,5.0)
X=int(0.35*SR);song=np.zeros(0);starts=[];pos=0.0
for g in groups:
    y=load(E+f'g{g:02d}.mp3');a,b=span(y);a0=max(0,a-0.25);seg=y[int(a0*SR):int(b*SR)]
    vs=a-a0;ve=b-a0;n=9
    base=pos if len(song)==0 else pos-0.35  # overlap
    if len(song)==0:song=seg.copy();pos=0.0;base=0.0
    else:
        ov=min(X,len(seg),len(song));fade=np.linspace(0,1,ov)
        song[-ov:]=song[-ov:]*(1-fade)+seg[:ov]*fade;song=np.concatenate([song,seg[ov:]]);base=len(song)/SR-len(seg)/SR
    for i in range(n):starts.append(base+vs+i*(ve-vs)/n)
    pos=len(song)/SR
songdur=len(song)/SR
starts=[hookslot+s for s in starts]
outroStart=hookslot+songdur+0.2;total=outroStart+len(outro)/SR+1.6
N=int((total+.5)*SR);mix=np.zeros(N)
if part==1:mix[int(.2*SR):int(.2*SR)+len(hook)]+=hook*.9
i=int(hookslot*SR);sg=song.copy();f=int(1.5*SR);sg[-f:]*=np.linspace(1,0,f);mix[i:i+len(sg)]+=sg*.9
i=int(outroStart*SR);mix[i:i+len(outro)]+=outro*.9
pk=np.abs(mix).max();mix=mix/max(1,pk/.89)
w.write(f'mix_C{part}.wav',SR,(mix*32767).astype(np.int16))
json.dump({'hook':hookslot,'starts':[round(s,3) for s in starts],'outro':round(outroStart,3),'total':round(total,3)},open(f'timing_C{part}.json','w'))
print(part,'total',round(total,1),'names',len(starts))
