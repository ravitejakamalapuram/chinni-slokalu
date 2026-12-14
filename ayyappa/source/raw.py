import torch,scipy.io.wavfile as w,numpy as np
from transformers import VitsModel, AutoTokenizer
tok=AutoTokenizer.from_pretrained("facebook/mms-tts-tel");m=VitsModel.from_pretrained("facebook/mms-tts-tel").eval()
torch.manual_seed(7)
with torch.no_grad(): o=m(**tok("స్వామియే శరణం అయ్యప్ప",return_tensors="pt")).waveform[0].numpy()
o=o/abs(o).max()*.9;w.write('/tmp/work/om_raw3.wav',m.config.sampling_rate,(o*32767).astype(np.int16));print(len(o)/m.config.sampling_rate)
