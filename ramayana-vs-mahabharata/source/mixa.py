import numpy as np,json,scipy.io.wavfile as w
from scipy.signal import resample_poly
SR=44100;B=json.load(open('/tmp/work/bounds.json'));TOT=B[-1];N=int(TOT*SR);t=np.arange(N)/SR
nar=np.zeros(N)
for k,at in zip(['f2','hook','f1','f3','f4','f5','outro'],B[:-1]):
    sr,d=w.read(f'/tmp/work/clips/{k}.wav');d=d.astype(float)/32768
    d=resample_poly(d,SR,sr);i=int((at+.3)*SR);nar[i:i+len(d)]+=d[:N-i]
Sa=146.83;mus=np.zeros(N)
for fr,g in[(Sa*.5,.07),(Sa,.06),(Sa*1.5,.035),(Sa*2,.025)]:
    mus+=g*np.sin(2*np.pi*fr*t)*(.8+.2*np.sin(2*np.pi*.11*t+fr))
mus=mus/np.abs(mus).max()*.8*np.minimum(1,t/2)*np.minimum(1,(TOT-t)/2).clip(0,1)
env=np.convolve(np.abs(nar),np.ones(int(.25*SR))/(.25*SR),mode='same');duck=1-.5*np.clip(env/.08,0,1)
mix=nar*.95+mus*duck*.25
print('peak',np.abs(mix).max());mix=mix/max(1,np.abs(mix).max()/.89)
w.write('/tmp/work/mix.wav',SR,(mix*32767).astype(np.int16));w.write('/tmp/work/narration_only.wav',SR,(nar*.9*32767).astype(np.int16))
