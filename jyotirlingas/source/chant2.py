import numpy as np,parselmouth,scipy.io.wavfile as w,librosa
from parselmouth.praat import call
SR=44100
def voice(src,f0,stretch,vib=.012):
    s=parselmouth.Sound(src);s=call(s,'Resample',22050,50)
    man=call(s,'To Manipulation',0.01,75,600)
    dur=s.get_total_duration();pt=call('Create PitchTier','p',0,dur)
    for t in np.arange(0,dur,.02):
        call(pt,'Add point',t,f0*(1+vib*np.sin(2*np.pi*5*t)))
    call([man,pt],'Replace pitch tier')
    dt=call('Create DurationTier','d',0,dur);call(dt,'Add point',0,stretch);call(dt,'Add point',dur,stretch)
    call([man,dt],'Replace duration tier')
    out=call(man,'Get resynthesis (overlap-add)');y=out.values[0]
    y=librosa.resample(y,orig_sr=22050,target_sr=SR);return y/np.abs(y).max()
src='/tmp/work/om_raw3.wav'
vs=[voice(src,293.66,2.3),voice(src,146.83,2.3,.01),voice(src,295.5,2.3,.015)]
L=max(len(v) for v in vs);mix=np.zeros(L)
for v,g in zip(vs,[.6,.8,.35]):mix[:len(v)]+=v*g
# fade + reverb
n=len(mix);mix*=np.minimum(1,np.arange(n)/(.3*SR))*np.minimum(1,(n-np.arange(n))/(.6*SR))
rev=mix.copy()
for dly,g in[(.13,.5),(.29,.4),(.47,.3),(.8,.2),(1.3,.12)]:
    i=int(dly*SR);rev=np.concatenate([rev,np.zeros(i)]);rev[i:i+n]+=g*mix
rev/=np.abs(rev).max();w.write('/tmp/work/om_chant.wav',SR,(rev*.9*32767).astype(np.int16))
y=rev[:SR*4];f,vf,_=librosa.pyin(y.astype(np.float32),fmin=100,fmax=500,sr=SR);print('dur',len(rev)/SR,'median f0',np.nanmedian(f))
