import numpy as np,wave,json,re,scipy.io.wavfile as w
from scipy.signal import resample_poly
SR=44100
T=json.loads(re.search(r'=(\{.*\})',open('/tmp/work/src/timing.js').read()).group(1).replace('hook','"hook"').replace('starts','"starts"').replace('outro','"outro"').replace('total','"total"'))
N=int((T['total']+.5)*SR);t=np.arange(N)/SR
rng=np.random.default_rng(5)
# narration
nar=np.zeros(N)
def put(k,at):
    sr,d=w.read(f'/tmp/work/clips/{k}.wav');d=d.astype(float)/32768
    if sr!=SR:d=resample_poly(d,SR,sr)
    i=int(at*SR);nar[i:i+len(d)]+=d[:N-i]
put('hook',.2)
for i,s in enumerate(T['starts']):put(f'p{i+1:02d}',s+.25)
put('outro',T['outro']+.3)
w.write('/tmp/work/narration_only.wav',SR,(nar*.9*32767).astype(np.int16))
# music: D Mohanam
Sa=146.83
def f(r):return Sa*r
mus=np.zeros(N)
def tone(freq,start,dur,amp,vib=0,harm=(1,.4,.15)):
    i=int(start*SR);n=int(dur*SR)
    if i>=N:return
    n=min(n,N-i);tt=np.arange(n)/SR
    ph=2*np.pi*freq*tt+(vib*np.sin(2*np.pi*5.2*tt)*(tt>.4) if vib else 0)
    y=sum(a*np.sin((k+1)*ph) for k,a in enumerate(harm))
    env=np.minimum(1,tt/.35)*np.exp(-0*tt);env*=np.minimum(1,(dur-tt)/.6).clip(0,1)
    mus[i:i+n]+=amp*y*env
# soft drone pad (no plucks, no flute)
for fr,g in[(f(.5),.07),(f(1),.06),(f(1.5),.03),(f(2),.025)]:
    mus+=g*np.sin(2*np.pi*fr*t)*(.8+.2*np.sin(2*np.pi*.11*t+fr))
import scipy.io.wavfile as sw
sr_,ch=sw.read('/tmp/work/om_chant.wav');ch=ch.astype(float)/32768
tm=1.0
while tm<T['total']-3:
    i=int(tm*SR);n=min(len(ch),N-i);mus[i:i+n]+=.5*ch[:n];tm+=8.0
for tm in np.arange(4.5,T['total'],8.0):
    tone(f(4),tm,2.6,.03,harm=(1,.5,.3,.2))
# breath noise
mus+=rng.normal(0,.004,N)
# reverb (simple multi-tap)
rev=mus.copy()
for dly,g in[(.19,.35),(.37,.28),(.61,.2),(.97,.12)]:
    i=int(dly*SR);rev[i:]+=g*mus[:-i]
mus=rev/np.abs(rev).max()*.8
mus*=np.minimum(1,t/2.0)*np.minimum(1,(T['total']-t)/2.0).clip(0,1)
# duck under narration
env=np.convolve(np.abs(nar),np.ones(int(.25*SR))/(.25*SR),mode='same');duck=1-.55*np.clip(env/.08,0,1)
musd=mus*duck
mix=nar*.95+musd*.5
mix=mix/max(1,np.abs(mix).max()/.95)
w.write('/tmp/work/mix.wav',SR,(mix*32767).astype(np.int16));w.write('/tmp/work/music_only.wav',SR,(mus*.5*32767).astype(np.int16))
print('ok',T['total'])
