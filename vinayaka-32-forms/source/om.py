import torch,numpy as np,scipy.io.wavfile as w
exec(open('tts.py').read().split("which=")[0])
print(gen("ఓం గం గణపతయే నమః",'om_raw.wav',seed=11))
