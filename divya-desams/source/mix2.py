import numpy as np,json,re,scipy.io.wavfile as w
from scipy.signal import resample_poly
SR=44100
T=json.loads(re.search(r'=(\{.*\})',open('/tmp/work/src/timing.js').read()).group(1))
N=int((T['total']+.3)*SR);t=np.arange(N)/SR
nar=np.zeros(N)
def put(k,at):
    sr,d=w.read(f'/tmp/work/clips_el/{k}.wav');d=d.astype(float)/32768
    if sr!=SR:d=resample_poly(d,SR,sr)
    i=int(at*SR);nar[i:i+len(d)]+=d[:N-i]
put('hook',.2);put('intro',T['intro']+.25)
for i,s in enumerate(T['starts']):put(f'p{i+1:02d}',s+.25)
put('p09b',T['nine']+.25)
put('outro',T['outro']+.3)
w.write('/tmp/work/narration_only.wav',SR,(nar*.9*32767).astype(np.int16))
Sa=146.83;mus=np.zeros(N)
for fr,g in[(Sa*.5,.07),(Sa,.06),(Sa*1.5,.03),(Sa*2,.025)]:
    mus+=g*np.sin(2*np.pi*fr*t)*(.8+.2*np.sin(2*np.pi*.11*t+fr))
mus+=np.random.default_rng(5).normal(0,.003,N)
mus=mus/np.abs(mus).max()*.8*np.minimum(1,t/2)*np.minimum(1,(T['total']-t)/2).clip(0,1)
env=np.convolve(np.abs(nar),np.ones(int(.25*SR))/(.25*SR),mode='same');duck=1-.55*np.clip(env/.08,0,1)
mix=nar*.95+mus*duck*.5;mix=mix/max(1,np.abs(mix).max()/.95)
w.write('/tmp/work/mix.wav',SR,(mix*32767).astype(np.int16));print('peak',np.abs(mix).max())
