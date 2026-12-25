import numpy as np,json,scipy.io.wavfile as w
SR=44100
T=json.load(open('timing.json'));N=int((T['total']+.5)*SR);t=np.arange(N)/SR
o=w.read('orig.wav')[1].astype(float)/32768;o=np.pad(o,(0,max(0,N-len(o))))[:N]
print('peak',np.abs(o).max())
PK=[None]
def music(nar,chant=True,seed=5):
    rng=np.random.default_rng(seed);mus=np.zeros(N)
    Sa=146.83
    def tone(freq,start,dur,amp,harm):
        i=int(start*SR);n=min(int(dur*SR),N-i)
        if n<=0:return
        tt=np.arange(n)/SR;ph=2*np.pi*freq*tt
        y=sum(a*np.sin((k+1)*ph) for k,a in enumerate(harm))
        env=np.minimum(1,tt/.35);env*=np.minimum(1,(dur-tt)/.6).clip(0,1);mus[i:i+n]+=amp*y*env
    for fr,g in[(Sa*.5,.07),(Sa,.06),(Sa*1.5,.03),(Sa*2,.025)]:
        mus[:]+=g*np.sin(2*np.pi*fr*t)*(.8+.2*np.sin(2*np.pi*.11*t+fr))
    if chant:
        ch=w.read('om_chant.wav')[1].astype(float)/32768;tm=1.0
        while tm<T['total']-3:
            i=int(tm*SR);n=min(len(ch),N-i);mus[i:i+n]+=.5*ch[:n];tm+=8.0
    for tm in np.arange(4.5,T['total'],8.0):tone(Sa*4,tm,2.6,.03,(1,.5,.3,.2))
    mus+=rng.normal(0,.004,N)
    rev=mus.copy()
    for d,g in[(.19,.35),(.37,.28),(.61,.2),(.97,.12)]:
        i=int(d*SR);rev[i:]+=g*mus[:-i]
    if chant:PK[0]=np.abs(rev).max()
    mus=rev/PK[0]*.8
    mus*=np.minimum(1,t/2.0)*np.minimum(1,(T['total']-t)/2.0).clip(0,1)
    env=np.convolve(np.abs(nar),np.ones(int(.25*SR))/(.25*SR),mode='same');duck=1-.55*np.clip(env/.08,0,1)
    return mus*duck
nar=o/.95
for k in range(8):
    m=music(nar)*.5;new=(o-m)/.95
    print(k,'delta',np.abs(new-nar).max());nar=new
# rebuild without chant
m2=music(nar,chant=False)*.5
mix=nar*.95+m2;mix/=max(1,np.abs(mix).max()/.95)
w.write('narration_only.wav',SR,(nar*.95*32767).astype(np.int16));w.write('mix_nochant.wav',SR,(mix*32767).astype(np.int16))
# diagnostic: energy of nar in the first 0.9s (no narration expected before .25)
print('nar rms 0-1s',np.sqrt((nar[:SR]**2).mean()),'gap rms',[float(np.sqrt((nar[int(s*SR)-int(.5*SR):int(s*SR)]**2).mean())) for s in T['starts'][1:]])
