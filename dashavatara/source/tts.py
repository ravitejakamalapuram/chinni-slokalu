import json,torch,scipy.io.wavfile as w,numpy as np
from transformers import VitsModel, AutoTokenizer
S={"hook":"విష్ణువు పది అవతారాలు. మీరు ఏ అవతారం?",
"s01":"మత్స్య అవతారం. వేదాలను, మనువును ప్రళయం నుండి కాపాడారు.",
"s02":"కూర్మ అవతారం. సముద్ర మథనంలో మందర పర్వతాన్ని మోశారు.",
"s03":"వరాహ అవతారం. సముద్రంలో మునిగిన భూమిని కోరలతో ఎత్తారు.",
"s04":"నృసింహ అవతారం. స్తంభం నుండి వచ్చి ప్రహ్లాదుని కాపాడారు.",
"s05":"వామన అవతారం. బలిని మూడు అడుగుల నేల అడిగారు.",
"s06":"పరశురామ అవతారం. గొడ్డలి ధరించిన చిరంజీవి.",
"s07":"శ్రీరామ అవతారం. అయోధ్య రాజు, రావణుని జయించిన ధర్మమూర్తి.",
"s08":"శ్రీకృష్ణ అవతారం. భగవద్గీత బోధించిన గోపాలుడు.",
"s09":"బుద్ధ అవతారం. కొన్ని పురాణాల్లో తొమ్మిదో అవతారం.",
"s10":"కల్కి అవతారం. కలియుగం చివరలో రానున్నారు.",
"outro":"మీరు ఏ అవతారం? కామెంట్‌లో చెప్పండి."}
json.dump(S,open('script.json','w'),ensure_ascii=False)
tok=AutoTokenizer.from_pretrained("facebook/mms-tts-tel");m=VitsModel.from_pretrained("facebook/mms-tts-tel").eval()
for k,v in S.items():
    torch.manual_seed(7)
    with torch.no_grad(): o=m(**tok(v,return_tensors="pt")).waveform[0].numpy()
    o=o/max(1e-6,abs(o).max())*.9
    w.write(f'clips/{k}.wav',m.config.sampling_rate,(o*32767).astype(np.int16)); print(k,round(len(o)/m.config.sampling_rate,2),flush=True)
