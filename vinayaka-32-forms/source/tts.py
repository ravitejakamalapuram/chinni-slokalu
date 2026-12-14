import sys,torch,numpy as np,scipy.io.wavfile as w
from data import *
from transformers import VitsModel, AutoTokenizer
tok=AutoTokenizer.from_pretrained("facebook/mms-tts-tel");m=VitsModel.from_pretrained("facebook/mms-tts-tel").eval()
def gen(txt,path,seed=7):
    torch.manual_seed(seed)
    with torch.no_grad(): o=m(**tok(txt,return_tensors="pt")).waveform[0].numpy()
    o=o/max(1e-6,abs(o).max())*.9
    # trim silence
    idx=np.where(abs(o)>.02)[0]; o=o[max(0,idx[0]-300):idx[-1]+800]
    w.write(path,m.config.sampling_rate,(o*32767).astype(np.int16))
    return len(o)/m.config.sampling_rate
which=sys.argv[1]
if which=='32':
    gen("నాలుగు తలల వినాయకుడు? సింహం ముఖం వినాయకుడు? నిజమే!",'clips32/hook.wav')
    gen("మీకు ఇష్టమైన రూపం ఏది? కామెంట్ చేయండి. జై గణేశా!",'clips32/outro.wav')
    for i,f in enumerate(F32): print(i+1,gen(f[1]+" గణపతి",f'clips32/f{i+1:02d}.wav'),flush=True)
else:
    gen("గజాననుడు, వినాయకుడు, సుముఖుడు... ఇవి మాత్రమేనా? నూట ఎనిమిది పేర్లు ఉన్నాయి!",'clips108/hook.wav')
    gen("మీకు ఇష్టమైన పేరు ఏది? కామెంట్ చేయండి. జై గణేశా!",'clips108/outro.wav')
    for i,n in enumerate(N108): print(i+1,gen(n,f'clips108/n{i+1:03d}.wav'),flush=True)
