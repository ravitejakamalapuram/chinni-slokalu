import numpy as np,json,sys,subprocess,glob,scipy.io.wavfile as w
from scipy.signal import resample_poly
SR=44100
def rd(p):
    sr,d=w.read(p);d=d.astype(float)/32768
    return resample_poly(d,SR,sr) if sr!=SR else d
def tempo(p,o,r):subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p,'-filter:a',f'atempo={r}',o],check=True)
def timeline(reel):
    d='clips32' if reel=='A' else 'clips108'
    outro=rd(f'{d}/outro.wav')
    if reel=='A':
        hs_=[rd(f'{d}/h{i}.wav') for i in(1,2,3)];hk=[];hook=np.zeros(int(12*SR));p=.2
        for c in hs_:
            hk.append(round(p,3));hook[int(p*SR):int(p*SR)+len(c)]+=c;p+=len(c)/SR+.3
        hook=hook[:int(p*SR)];hkend=p
        hookslot=p+.4
    else:
        hook=rd(f'{d}/hook.wav');hkend=0;hk=[];hookslot=max(4.8,len(hook)/SR+1.0)
    items=[];t=hookslot
    if reel=='A':
        for i in range(32):
            c=rd(f'{d}/f{i+1:02d}.wav');dc=rd(f'{d}/d{i+1:02d}.wav');off=len(c)/SR+.25;cc=np.zeros(int((off+len(dc)/SR)*SR+1));cc[:len(c)]=c;cc[int(off*SR):int(off*SR)+len(dc)]+=dc;items.append((t,cc));t+=max(3.0,len(cc)/SR+.8)
    else:
        for i in range(108):
            c=rd(f'{d}/n{i+1:03d}.wav');items.append((t,c));t+=len(c)/SR+0.12
    outroStart=t+0.3;total=outroStart+len(outro)/SR+1.8
    return hook,outro,hookslot,items,outroStart,total,hk
for reel in 'AB':
    hook,outro,hs,items,os_,total,hk=timeline(reel);N=int((total+.5)*SR);t=np.arange(N)/SR
    nar=np.zeros(N)
    def put(c,at):
        i=int(at*SR);nar[i:i+len(c)]+=c[:N-i]
    put(hook,0)
    for s,c in items:put(c,s+.1)
    put(outro,os_+.2)
    json.dump({'hook':hs,'hk':hk,'starts':[round(s,3) for s,_ in items],'outro':round(os_,3),'total':round(total,3)},open(f'timing_{reel}.json','w'))
    w.write(f'narration_{reel}.wav',SR,(nar*.9*32767).astype(np.int16))
    rng=np.random.default_rng(5);Sa=146.83;mus=np.zeros(N)
    for fr,g in[(Sa*.5,.07),(Sa,.06),(Sa*1.5,.03),(Sa*2,.025)]:
        mus+=g*np.sin(2*np.pi*fr*t)*(.8+.2*np.sin(2*np.pi*.11*t+fr))
    ch=rd('om_chant.wav');tm=1.0
    while tm<total-3:
        i=int(tm*SR);n=min(len(ch),N-i);mus[i:i+n]+=.5*ch[:n];tm+=8.0
    mus+=rng.normal(0,.004,N)
    rev=mus.copy()
    for dly,g in[(.19,.35),(.37,.28),(.61,.2),(.97,.12)]:
        i=int(dly*SR);rev[i:]+=g*mus[:-i]
    mus=rev/np.abs(rev).max()*.8;mus*=np.minimum(1,t/2)*np.clip((total-t)/2,0,1)
    env=np.convolve(np.abs(nar),np.ones(int(.25*SR))/(.25*SR),mode='same');duck=1-.55*np.clip(env/.08,0,1)
    mix=nar*.95+mus*duck*.5;pk=np.abs(mix).max();mix=mix/max(1,pk/.89)
    w.write(f'mix_{reel}.wav',SR,(mix*32767).astype(np.int16));w.write(f'music_{reel}.wav',SR,(mus*.5*32767).astype(np.int16))
    print(reel,'total',round(total,1),'peak dB',round(20*np.log10(np.abs(mix).max()),1))
