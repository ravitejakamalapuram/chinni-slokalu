import numpy as np,json,re,scipy.io.wavfile as w
SR=44100
T=json.loads(re.search(r'=(\{.*\})',open('/tmp/work/src/timing.js').read()).group(1))
N=int((T['total']+.5)*SR);t=np.arange(N)/SR
nar=np.zeros(N)
def put(k,at):
    sr,d=w.read(f'/tmp/work/clips/{k}.wav');d=d.astype(float)/32768
    i=int(at*SR);nar[i:i+len(d)]+=d[:N-i]
put('hook',.2)
for i,s in enumerate(T['starts']):put(f'r{i+1:02d}',s+.25)
put('outro',T['outro']+.3)
w.write('/tmp/work/narration_only.wav',SR,(nar*.9*32767).astype(np.int16))
Sa=146.83;mus=np.zeros(N)
for fr,g in[(Sa*.5,.07),(Sa,.06),(Sa*1.5,.035),(Sa*2,.025),(Sa*3,.012)]:
    mus+=g*np.sin(2*np.pi*fr*t)*(.8+.2*np.sin(2*np.pi*.11*t+fr))
for tm in np.arange(3,T['total']-3,6.0):  # soft sustained fifth pad swell
    i=int(tm*SR);n=min(int(4*SR),N-i);tt=np.arange(n)/SR;env=np.sin(np.pi*tt/4)**2
    mus[i:i+n]+=.03*env*(np.sin(2*np.pi*Sa*2*tt)+.5*np.sin(2*np.pi*Sa*3*tt))
rng=np.random.default_rng(5);mus+=rng.normal(0,.003,N)
rev=mus.copy()
for dly,g in[(.19,.35),(.37,.28),(.61,.2),(.97,.12)]:
    i=int(dly*SR);rev[i:]+=g*mus[:-i]
mus=rev/np.abs(rev).max()*.8
mus*=np.minimum(1,t/2.0)*np.minimum(1,(T['total']-t)/2.0).clip(0,1)
env=np.convolve(np.abs(nar),np.ones(int(.25*SR))/(.25*SR),mode='same');duck=1-.55*np.clip(env/.08,0,1)
mix=nar*.95+mus*duck*.4
pk=np.abs(mix).max();print('peak',pk)
mix=mix/max(1,pk/.89)
w.write('/tmp/work/mix.wav',SR,(mix*32767).astype(np.int16));w.write('/tmp/work/music_only.wav',SR,(mus*.4*32767).astype(np.int16))
