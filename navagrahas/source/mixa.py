import numpy as np,json,scipy.io.wavfile as w
from scipy.signal import resample_poly
T=json.load(open('/tmp/work/tim.json'));SR=44100;N=int((T['total']+.3)*SR);nar=np.zeros(N)
def put(k,at):
    sr,d=w.read(f'/tmp/work/clips/{k}.wav');d=d.astype(float)/32768;d=resample_poly(d,SR,sr);i=int(at*SR);nar[i:i+len(d)]+=d[:N-i]
put('hook',.3)
for i,s in enumerate(T['start']):put(f'n{i+1}',s+.35)
put('outro',T['start'][8]+T['dur'][8]+.4)
w.write('/tmp/work/narration_only.wav',SR,(nar*.9*32767).astype(np.int16))
t=np.arange(N)/SR;mus=np.zeros(N);Sa=146.83
for fr,g in[(Sa*.5,.07),(Sa,.06),(Sa*1.5,.03),(Sa*2,.025)]:mus+=g*np.sin(2*np.pi*fr*t)*(.8+.2*np.sin(2*np.pi*.11*t+fr))
mus=mus/np.abs(mus).max()*.8*np.minimum(1,t/2)*np.minimum(1,(T['total']-t)/2).clip(0,1)
env=np.convolve(np.abs(nar),np.ones(int(.25*SR))/(.25*SR),mode='same');duck=1-.5*np.clip(env/.08,0,1)
mix=nar*.95+mus*duck*.35;mix=mix/max(1,np.abs(mix).max()/.89)
print('peak',np.abs(mix).max())
w.write('/tmp/work/mix.wav',SR,(mix*32767).astype(np.int16))
