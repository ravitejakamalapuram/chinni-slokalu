import torch,numpy as np,scipy.io.wavfile as w,parselmouth,librosa
from parselmouth.praat import call
from transformers import VitsModel, AutoTokenizer
tok=AutoTokenizer.from_pretrained("facebook/mms-tts-tel");m=VitsModel.from_pretrained("facebook/mms-tts-tel").eval()
best=None
for seed in range(1,7):
    torch.manual_seed(seed)
    with torch.no_grad():o=m(**tok("ఓం నమః శివాయ",return_tensors="pt")).waveform[0].numpy()
    d=len(o)/16000;print(seed,d)
    w.write(f'/tmp/work/om_raw{seed}.wav',16000,(o/abs(o).max()*.9*32767).astype(np.int16))
