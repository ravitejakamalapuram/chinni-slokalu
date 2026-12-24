import numpy as np,json,scipy.io.wavfile as w,wave,re
from scipy.signal import resample_poly
SR=44100
html=open('index.html',encoding='utf8').read();ST=json.loads(re.search(r'"ST": (\[[^\]]*\])',html).group(1));DUR=json.loads(re.search(r'"DUR": ([\d.]+)',html).group(1)) if False else float(re.search(r'"DUR": ([\d.]+)',html).group(1))
keys=['hook']+[f's{i:02d}' for i in range(1,11)]+['outro']
N=int(DUR*SR);t=np.arange(N)/SR;nar=np.zeros(N)
for k,st in zip(keys,ST):
    sr,d=w.read(f'/tmp/dva/clips/{k}.wav');d=d.astype(float)/32768
    d=resample_poly(d,SR,sr);i=int((st+.25)*SR);nar[i:i+len(d)]+=d[:N-i]
w.write('narration_only.wav',SR,(nar*.9*32767).astype(np.int16))
Sa=146.83;mus=np.zeros(N)
for fr,g in[(Sa*.5,.07),(Sa,.06),(Sa*1.5,.03),(Sa*2,.025)]:mus+=g*np.sin(2*np.pi*fr*t)*(.8+.2*np.sin(2*np.pi*.11*t+fr))
mus+=np.random.default_rng(5).normal(0,.003,N)
mus=mus/np.abs(mus).max()*.8;mus*=np.minimum(1,t/2)*np.minimum(1,(DUR-t)/2).clip(0,1)
env=np.convolve(np.abs(nar),np.ones(int(.25*SR))/(.25*SR),mode='same');mus*=1-.5*np.clip(env/.08,0,1)
mix=nar*.95+mus*.45;mix/=max(1,np.abs(mix).max()/.9)
w.write('mix.wav',SR,(mix*32767).astype(np.int16));print(DUR,np.abs(mix).max())
