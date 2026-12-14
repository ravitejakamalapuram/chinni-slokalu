import json,sys,torch,scipy.io.wavfile as w,numpy as np
from transformers import VitsModel, AutoTokenizer
S=json.load(open('/tmp/scripts/script.json'))
tok=AutoTokenizer.from_pretrained("facebook/mms-tts-tel");m=VitsModel.from_pretrained("facebook/mms-tts-tel").eval()
only=sys.argv[1:] 
for k,v in S.items():
    if only and k not in only: continue
    torch.manual_seed(7)
    with torch.no_grad(): o=m(**tok(v,return_tensors="pt")).waveform[0].numpy()
    o=o/max(1e-6,abs(o).max())*.9
    w.write(f'/tmp/work/clips/{k}.wav',m.config.sampling_rate,(o*32767).astype(np.int16)); print(k,len(o)/m.config.sampling_rate,flush=True)
